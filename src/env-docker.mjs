import { spawn } from 'node:child_process'
import { existsSync } from 'node:fs'
import { copyFile, lstat, mkdir, readdir, realpath } from 'node:fs/promises'
import os from 'node:os'
import path from 'node:path'
import { ensureDir, resolveInside, sleep, throwIfAborted } from './util.mjs'

const STAGE_SKIP_DIRS = new Set(['.git', 'node_modules', '.venv', 'venv', '__pycache__', '.pytest_cache', '.mypy_cache', '.next', '.cache'])
const LOOPBACK_HOSTS = new Set(['127.0.0.1', 'localhost', '::1', '[::1]'])
const MAX_STAGED_FILES = 5000

export function composeProjectFor(taskId) {
  const slug = String(taskId ?? 'task')
    .toLowerCase()
    .replace(/^task[-_]?/, '')
    .replace(/[^a-z0-9]/g, '')
    .slice(0, 20) || 'task'
  return `vf-${slug}`
}

export function taskDockerLabel(taskId) {
  return `vulfinder.task=${String(taskId ?? '').trim()}`
}

export function ownerDockerLabel(ownerId) {
  return `vulfinder.owner=${String(ownerId ?? '').trim()}`
}

const DOCKER_GLOBAL_FLAGS_WITH_VALUE = new Set([
  '-H', '--host',
  '-l', '--log-level',
  '-c', '--context',
  '--config',
  '--tlscacert', '--tlscert', '--tlskey',
])

export function isDockerBinary(bin) {
  const base = path.basename(String(bin ?? '').trim()).toLowerCase()
  return base === 'docker' || base === 'docker.exe'
}

function isPosixShellBinary(bin) {
  const base = path.basename(String(bin ?? '').trim()).toLowerCase()
  return base === 'bash' || base === 'bash.exe' || base === 'sh' || base === 'sh.exe'
}

function buildPosixDockerWrapper({ taskId, ownerId = null }) {
  const taskLbl = taskDockerLabel(taskId)
  const ownerPart = ownerId ? ` --label "${ownerDockerLabel(ownerId)}"` : ''
  const containerExtra = `--label "${taskLbl}"${ownerPart}${ownerId ? ' --label "vulfinder.ephemeral=true"' : ''}`
  const resourceExtra = `--label "${taskLbl}"${ownerPart}`
  return [
    'docker() {',
    '  if [ "$1" = "run" ] || [ "$1" = "create" ]; then',
    '    _vf_sub="$1"; shift',
    `    command docker "$_vf_sub" ${containerExtra} "$@"`,
    '  elif [ "$1" = "container" ] && { [ "$2" = "run" ] || [ "$2" = "create" ]; }; then',
    '    _vf_sub="$2"; shift 2',
    `    command docker container "$_vf_sub" ${containerExtra} "$@"`,
    '  elif { [ "$1" = "network" ] || [ "$1" = "volume" ]; } && [ "$2" = "create" ]; then',
    '    _vf_obj="$1"; shift 2',
    `    command docker "$_vf_obj" create ${resourceExtra} "$@"`,
    '  else',
    '    command docker "$@"',
    '  fi',
    '}',
  ].join('\n')
}

/**
 * Transparently inject `vulfinder.task` (and optional `vulfinder.owner` +
 * `vulfinder.ephemeral=true`) labels into `docker run/create` and
 * `docker network/volume create` commands (including POSIX `bash`/`sh -c|-lc`
 * scripts) so subagents do not leak untracked containers, networks, or volumes.
 */
export function injectDockerLabels(argv, { taskId, ownerId = null } = {}) {
  if (!Array.isArray(argv) || argv.length === 0) {
    return { argv, touchedDocker: false }
  }
  const cleanTaskId = String(taskId ?? '').trim()
  const cleanOwnerId = ownerId ? String(ownerId).trim() : null

  if (isPosixShellBinary(argv[0])) {
    const flagIdx = argv.findIndex((token, i) => i > 0 && /^-[a-zA-Z]*c$/.test(String(token ?? '')))
    const scriptIdx = flagIdx > 0 ? flagIdx + 1 : -1
    if (scriptIdx > 0 && scriptIdx < argv.length && /\bdocker\b/.test(String(argv[scriptIdx] ?? ''))) {
      if (!cleanTaskId) return { argv: [...argv], touchedDocker: true }
      const wrapped = `${buildPosixDockerWrapper({ taskId: cleanTaskId, ownerId: cleanOwnerId })}\n${argv[scriptIdx]}`
      const nextArgv = [...argv]
      nextArgv[scriptIdx] = wrapped
      return { argv: nextArgv, touchedDocker: true }
    }
    return { argv, touchedDocker: false }
  }

  if (!isDockerBinary(argv[0])) {
    return { argv, touchedDocker: false }
  }
  if (!cleanTaskId) return { argv: [...argv], touchedDocker: true }

  let idx = 1
  while (idx < argv.length && argv[idx].startsWith('-')) {
    const token = argv[idx]
    if (DOCKER_GLOBAL_FLAGS_WITH_VALUE.has(token)) {
      idx += 2
    } else {
      idx += 1
    }
  }
  if (idx >= argv.length) return { argv: [...argv], touchedDocker: true }

  const cmd = argv[idx]
  const next = argv[idx + 1]
  let insertAt = -1
  let isContainerCreate = false

  if (cmd === 'run' || cmd === 'create') {
    insertAt = idx + 1
    isContainerCreate = true
  } else if (cmd === 'container' && (next === 'run' || next === 'create')) {
    insertAt = idx + 2
    isContainerCreate = true
  } else if ((cmd === 'network' || cmd === 'volume') && next === 'create') {
    insertAt = idx + 2
  }

  if (insertAt === -1) {
    return { argv: [...argv], touchedDocker: true }
  }

  const extra = ['--label', taskDockerLabel(cleanTaskId)]
  if (cleanOwnerId) {
    extra.push('--label', ownerDockerLabel(cleanOwnerId))
    if (isContainerCreate) {
      extra.push('--label', 'vulfinder.ephemeral=true')
    }
  }
  return {
    argv: [...argv.slice(0, insertAt), ...extra, ...argv.slice(insertAt)],
    touchedDocker: true,
  }
}

export function validateLoopbackEndpoints(endpoints) {
  if (!Array.isArray(endpoints) || endpoints.length === 0) {
    throw new Error('endpoints must be a non-empty array of http(s)://127.0.0.1:<port> or localhost URLs when status is "ready"')
  }
  const normalized = []
  for (const raw of endpoints) {
    const text = String(raw ?? '').trim()
    if (!text) continue
    let parsed
    try {
      parsed = new URL(text)
    } catch {
      throw new Error(`invalid endpoint URL: ${text}`)
    }
    if (!['http:', 'https:'].includes(parsed.protocol)) {
      throw new Error(`endpoint must use http or https: ${text}`)
    }
    if (parsed.username || parsed.password) {
      throw new Error(`endpoint must not embed credentials: ${text}`)
    }
    const host = parsed.hostname.toLowerCase()
    if (!LOOPBACK_HOSTS.has(host)) {
      throw new Error(`endpoint host must be 127.0.0.1 or localhost (got ${parsed.hostname}); never bind or expose external hosts`)
    }
    normalized.push(parsed.toString().replace(/\/$/, parsed.pathname === '/' && !text.endsWith('/') ? '' : '/'))
  }
  const unique = [...new Set(normalized.map((u) => {
    try {
      const parsed = new URL(u)
      return parsed.pathname === '/' && !parsed.search && !parsed.hash ? `${parsed.protocol}//${parsed.host}` : parsed.toString()
    } catch {
      return u
    }
  }))]
  if (unique.length === 0) {
    throw new Error('at least one valid loopback endpoint URL is required')
  }
  return unique
}

export function defaultLaunchDocker({ platform = process.platform } = {}) {
  try {
    if (platform === 'win32') {
      const candidates = [
        path.join(process.env.ProgramFiles ?? 'C:\\Program Files', 'Docker', 'Docker', 'Docker Desktop.exe'),
        'C:\\Program Files\\Docker\\Docker\\Docker Desktop.exe',
      ]
      const exe = candidates.find((candidate) => existsSync(candidate))
      if (!exe) return { launched: false, reason: 'Docker Desktop executable not found in Program Files' }
      const child = spawn(exe, [], { detached: true, stdio: 'ignore', windowsHide: true })
      child.unref?.()
      return { launched: true, method: exe }
    }
    if (platform === 'darwin') {
      const child = spawn('open', ['-a', 'Docker'], { detached: true, stdio: 'ignore' })
      child.unref?.()
      return { launched: true, method: 'open -a Docker' }
    }
    const child = spawn('systemctl', ['--user', 'start', 'docker-desktop'], { detached: true, stdio: 'ignore' })
    child.unref?.()
    return { launched: true, method: 'systemctl --user start docker-desktop' }
  } catch (error) {
    return { launched: false, reason: error?.message ?? String(error) }
  }
}

export async function ensureDockerReady({
  runCmd,
  platform = process.platform,
  launchDocker = defaultLaunchDocker,
  signal = null,
  maxWaitMs = 45_000,
  pollMs = 2000,
}) {
  throwIfAborted(signal)
  const probe = async () => {
    try {
      return await runCmd({
        argv: ['docker', 'info', '--format', '{{.ServerVersion}}'],
        timeoutMs: 10_000,
        signal,
      })
    } catch (error) {
      if (error?.name === 'AbortError' || signal?.aborted) throw error
      return { code: -1, stdout: '', stderr: error?.message ?? String(error), spawnError: error?.code ?? null }
    }
  }

  const initial = await probe()
  if (initial.code === 0 && initial.stdout.trim()) {
    return { ready: true, startedDaemon: false, serverVersion: initial.stdout.trim() }
  }
  if (initial.spawnError === 'ENOENT' || /not recognized|ENOENT|not found/i.test(initial.stderr ?? '')) {
    return {
      ready: false,
      startedDaemon: false,
      missingCli: true,
      diagnostic: initial.stderr?.trim() || 'docker CLI not found in PATH',
    }
  }

  const launch = await Promise.resolve(launchDocker({ platform }))
  if (!launch?.launched) {
    return {
      ready: false,
      startedDaemon: false,
      diagnostic: initial.stderr?.trim() || launch?.reason || 'Docker daemon is not running and could not be started automatically',
    }
  }

  const deadline = Date.now() + Math.max(pollMs, maxWaitMs)
  let lastErr = initial.stderr ?? ''
  while (Date.now() < deadline) {
    await sleep(pollMs, signal)
    const check = await probe()
    if (check.code === 0 && check.stdout.trim()) {
      return { ready: true, startedDaemon: true, serverVersion: check.stdout.trim() }
    }
    if (check.stderr) lastErr = check.stderr
  }

  return {
    ready: false,
    startedDaemon: true,
    diagnostic: lastErr.trim() || 'Timed out waiting for Docker daemon to become ready',
  }
}

export async function listTaskNetworks({ taskId, composeProject, runCmd, signal = null }) {
  const filters = [
    composeProject ? `label=com.docker.compose.project=${composeProject}` : null,
    taskId ? `label=${taskDockerLabel(taskId)}` : null,
  ].filter(Boolean)
  const byId = new Map()
  for (const filter of filters) {
    let res
    try {
      res = await runCmd({
        argv: ['docker', 'network', 'ls', '--no-trunc', '--filter', filter, '--format', '{{json .}}'],
        timeoutMs: 10_000,
        signal,
      })
    } catch {
      continue
    }
    if (res.code !== 0 || !res.stdout) continue
    for (const line of res.stdout.split(/\r?\n/)) {
      const trimmed = line.trim()
      if (!trimmed) continue
      let row
      try { row = JSON.parse(trimmed) } catch { continue }
      const id = String(row.ID ?? row.Id ?? '').trim()
      const name = String(row.Name ?? '').trim()
      if (!id || !name || byId.has(id)) continue
      byId.set(id, { id, name })
    }
  }
  return [...byId.values()]
}

export async function captureDockerBaseline({ runCmd, cwd = null, signal = null }) {
  const workdir = cwd || os.tmpdir()
  const containers = new Set()
  const networks = new Set()
  try {
    const cRes = await runCmd({
      argv: ['docker', 'ps', '-a', '--no-trunc', '--format', '{{json .}}'],
      cwd: workdir,
      timeoutMs: 10_000,
      signal,
    })
    if (cRes.code === 0 && cRes.stdout) {
      for (const line of cRes.stdout.split(/\r?\n/)) {
        const trimmed = line.trim()
        if (!trimmed) continue
        try {
          const row = JSON.parse(trimmed)
          const id = String(row.ID ?? row.Id ?? '').trim()
          if (id) containers.add(id)
        } catch { /* ignore non-JSON */ }
      }
    }
  } catch { /* Docker may not be running yet */ }
  try {
    const nRes = await runCmd({
      argv: ['docker', 'network', 'ls', '--no-trunc', '--format', '{{json .}}'],
      cwd: workdir,
      timeoutMs: 10_000,
      signal,
    })
    if (nRes.code === 0 && nRes.stdout) {
      for (const line of nRes.stdout.split(/\r?\n/)) {
        const trimmed = line.trim()
        if (!trimmed) continue
        try {
          const row = JSON.parse(trimmed)
          const id = String(row.ID ?? row.Id ?? '').trim()
          if (id) networks.add(id)
        } catch { /* ignore non-JSON */ }
      }
    }
  } catch { /* Docker may not be running yet */ }
  return { containers: [...containers], networks: [...networks] }
}

export async function listTaskContainers({ taskId, composeProject, runCmd, signal = null }) {
  const taskNetworks = await listTaskNetworks({ taskId, composeProject, runCmd, signal })
  const networkNames = new Set(taskNetworks.map((n) => n.name))
  if (composeProject) networkNames.add(`${composeProject}_default`)

  const filters = [
    composeProject ? `label=com.docker.compose.project=${composeProject}` : null,
    taskId ? `label=${taskDockerLabel(taskId)}` : null,
    ...[...networkNames].map((net) => `network=${net}`),
  ].filter(Boolean)
  const byId = new Map()
  for (const filter of filters) {
    let res
    try {
      res = await runCmd({
        argv: ['docker', 'ps', '-a', '--no-trunc', '--filter', filter, '--format', '{{json .}}'],
        timeoutMs: 15_000,
        signal,
      })
    } catch {
      continue
    }
    if (res.code !== 0 || !res.stdout) continue
    for (const line of res.stdout.split(/\r?\n/)) {
      const trimmed = line.trim()
      if (!trimmed) continue
      let row
      try { row = JSON.parse(trimmed) } catch { continue }
      const id = String(row.ID ?? row.Id ?? '').trim()
      if (!id || byId.has(id)) continue
      const labels = String(row.Labels ?? '')
      const serviceMatch = /(?:^|,)com\.docker\.compose\.service=([^,]+)/.exec(labels)
      byId.set(id, {
        id: id.slice(0, 12),
        fullId: id,
        name: String(row.Names ?? '').trim(),
        service: serviceMatch ? serviceMatch[1].trim() : null,
        image: String(row.Image ?? '').trim(),
        status: String(row.Status ?? row.State ?? '').trim(),
        ports: String(row.Ports ?? '').trim(),
      })
    }
  }
  return [...byId.values()]
}

export async function assertTaskContainer({ container, taskId, composeProject, runCmd, signal = null }) {
  const target = String(container ?? '').trim()
  if (!target) throw new Error('container name, service, or id is required')
  const owned = await listTaskContainers({ taskId, composeProject, runCmd, signal })
  if (owned.length === 0) {
    throw new Error(`no active Docker containers belong to this task (project ${composeProject})`)
  }
  const matched = owned.find((item) =>
    item.name === target
    || item.service === target
    || item.id === target
    || item.fullId === target
    || (target.length >= 6 && item.fullId.startsWith(target)),
  )
  if (!matched) {
    const names = owned.map((c) => c.service ? `${c.name} (service: ${c.service})` : c.name).join(', ')
    throw new Error(`container "${target}" does not belong to this task; owned containers: ${names}`)
  }
  return matched
}

export async function stageTaskSubdir({ taskRoot, envRoot, sourceSubdir = '.', destSubdir = 'app', signal = null }) {
  if (!taskRoot) throw new Error('this task has no task_dir; cannot stage source files')
  const relSource = String(sourceSubdir ?? '.').trim() || '.'
  const relDest = String(destSubdir ?? 'app').trim() || 'app'
  if (path.isAbsolute(relSource)) throw new Error('source_path must be relative to task_dir')
  if (path.isAbsolute(relDest)) throw new Error('dest_path must be relative to env directory')

  const absSource = resolveInside(taskRoot, relSource)
  const [realTaskRoot, realSource] = await Promise.all([realpath(taskRoot), realpath(absSource)])
  const checkRel = path.relative(realTaskRoot, realSource)
  if (checkRel.startsWith('..') || path.isAbsolute(checkRel)) {
    throw new Error(`source_path escapes task_dir: ${relSource}`)
  }

  await ensureDir(envRoot)
  const absDest = resolveInside(envRoot, relDest)
  let filesCopied = 0

  async function copyTree(src, dst) {
    throwIfAborted(signal)
    if (filesCopied >= MAX_STAGED_FILES) {
      throw new Error(`staged file count exceeded limit (${MAX_STAGED_FILES}); specify a narrower source_path subdirectory`)
    }
    const info = await lstat(src)
    if (info.isSymbolicLink()) {
      let targetReal
      try { targetReal = await realpath(src) } catch { return }
      const targetRel = path.relative(realTaskRoot, targetReal)
      if (targetRel.startsWith('..') || path.isAbsolute(targetRel)) return
      const targetInfo = await lstat(targetReal)
      if (targetInfo.isDirectory()) return
      await ensureDir(path.dirname(dst))
      await copyFile(targetReal, dst)
      filesCopied += 1
      return
    }
    if (info.isDirectory()) {
      await mkdir(dst, { recursive: true })
      const entries = await readdir(src, { withFileTypes: true })
      for (const entry of entries) {
        if (entry.isDirectory() && STAGE_SKIP_DIRS.has(entry.name)) continue
        await copyTree(path.join(src, entry.name), path.join(dst, entry.name))
      }
      return
    }
    if (info.isFile()) {
      await ensureDir(path.dirname(dst))
      await copyFile(src, dst)
      filesCopied += 1
    }
  }

  await copyTree(realSource, absDest)
  return {
    sourcePath: relSource,
    destPath: relDest,
    absoluteDestPath: absDest,
    filesCopied,
  }
}

export async function cleanupOwnerContainers({ taskId, ownerId, runCmd, cwd = null, logger = null }) {
  if (!taskId || !ownerId) return { removedContainers: [], removedNetworks: [] }
  const workdir = cwd || os.tmpdir()
  const removedContainers = []
  const removedNetworks = []
  try {
    const res = await runCmd({
      argv: [
        'docker', 'ps', '-aq',
        '--filter', `label=${taskDockerLabel(taskId)}`,
        '--filter', `label=${ownerDockerLabel(ownerId)}`,
      ],
      cwd: workdir,
      timeoutMs: 15_000,
    })
    const ids = (res.stdout ?? '').split(/\r?\n/).map((s) => s.trim()).filter(Boolean)
    if (ids.length > 0) {
      await runCmd({ argv: ['docker', 'rm', '-f', '-v', ...ids], cwd: workdir, timeoutMs: 20_000 })
      removedContainers.push(...ids)
    }
  } catch (error) {
    logger?.warn?.(`[vulfinder] ephemeral container cleanup failed for ${ownerId}: ${error?.message ?? error}`)
  }
  try {
    const nets = await runCmd({
      argv: [
        'docker', 'network', 'ls', '-q',
        '--filter', `label=${taskDockerLabel(taskId)}`,
        '--filter', `label=${ownerDockerLabel(ownerId)}`,
      ],
      cwd: workdir,
      timeoutMs: 10_000,
    })
    const netIds = (nets.stdout ?? '').split(/\r?\n/).map((s) => s.trim()).filter(Boolean)
    if (netIds.length > 0) {
      await runCmd({ argv: ['docker', 'network', 'rm', ...netIds], cwd: workdir, timeoutMs: 10_000 })
      removedNetworks.push(...netIds)
    }
  } catch {
    // Best-effort network cleanup.
  }
  return { removedContainers, removedNetworks }
}

function toPosixMountVariant(winOrPosixPath) {
  const clean = String(winOrPosixPath ?? '').trim()
  if (!clean) return null
  const match = /^([A-Za-z]):[\\/](.*)$/.exec(clean)
  if (!match) return clean.replace(/\\/g, '/')
  return `/mnt/${match[1].toLowerCase()}/${match[2].replace(/\\/g, '/')}`
}

async function findPostBaselineLeaks({
  taskId,
  composeProject,
  baseline,
  storeDir = null,
  taskDir = null,
  knownImages = [],
  otherTaskIds = new Set(),
  otherComposeProjects = new Set(),
  runCmd,
}) {
  const leakedContainerIds = []
  const leakedNetworkIds = []
  if (!baseline) return { leakedContainerIds, leakedNetworkIds }

  const baseContainers = new Set(baseline.containers ?? [])
  const baseNetworks = new Set(baseline.networks ?? [])
  const imageSet = new Set((knownImages ?? []).map((s) => String(s ?? '').trim()).filter(Boolean))
  const mountPrefixes = [
    storeDir,
    toPosixMountVariant(storeDir),
    taskDir,
    toPosixMountVariant(taskDir),
  ].filter(Boolean).map((p) => p.toLowerCase())

  const workdir = storeDir && existsSync(storeDir) ? storeDir : os.tmpdir()
  try {
    const res = await runCmd({
      argv: ['docker', 'ps', '-a', '--no-trunc', '--format', '{{json .}}'],
      cwd: workdir,
      timeoutMs: 15_000,
    })
    if (res.code === 0 && res.stdout) {
      for (const line of res.stdout.split(/\r?\n/)) {
        const trimmed = line.trim()
        if (!trimmed) continue
        let row
        try { row = JSON.parse(trimmed) } catch { continue }
        const id = String(row.ID ?? row.Id ?? '').trim()
        if (!id || baseContainers.has(id)) continue
        const labels = String(row.Labels ?? '')
        const taskMatch = /(?:^|,)vulfinder\.task=([^,]+)/.exec(labels)
        if (taskMatch && taskMatch[1] !== taskId && otherTaskIds.has(taskMatch[1])) continue
        const projMatch = /(?:^|,)com\.docker\.compose\.project=([^,]+)/.exec(labels)
        if (projMatch && projMatch[1] !== composeProject && otherComposeProjects.has(projMatch[1])) continue

        const name = String(row.Names ?? '').trim().replace(/^\//, '')
        const networks = String(row.Networks ?? '')
        const mounts = String(row.Mounts ?? '').toLowerCase()
        const image = String(row.Image ?? '').trim()
        const ownedByHeuristic = (
          (taskMatch && taskMatch[1] === taskId)
          || (projMatch && projMatch[1] === composeProject)
          || /^vf[-_]/i.test(name)
          || (composeProject && (name.includes(composeProject) || networks.includes(composeProject)))
          || /(?:^|,)vf[-_]/i.test(networks)
          || imageSet.has(image)
          || mountPrefixes.some((prefix) => mounts.includes(prefix))
        )
        if (ownedByHeuristic) leakedContainerIds.push(id)
      }
    }
  } catch { /* best-effort */ }

  try {
    const nRes = await runCmd({
      argv: ['docker', 'network', 'ls', '--no-trunc', '--format', '{{json .}}'],
      cwd: workdir,
      timeoutMs: 10_000,
    })
    if (nRes.code === 0 && nRes.stdout) {
      for (const line of nRes.stdout.split(/\r?\n/)) {
        const trimmed = line.trim()
        if (!trimmed) continue
        let row
        try { row = JSON.parse(trimmed) } catch { continue }
        const id = String(row.ID ?? row.Id ?? '').trim()
        const name = String(row.Name ?? '').trim()
        if (!id || !name || baseNetworks.has(id) || ['bridge', 'host', 'none'].includes(name)) continue
        const labels = String(row.Labels ?? '')
        const taskMatch = /(?:^|,)vulfinder\.task=([^,]+)/.exec(labels)
        if (taskMatch && taskMatch[1] !== taskId && otherTaskIds.has(taskMatch[1])) continue
        const projMatch = /(?:^|,)com\.docker\.compose\.project=([^,]+)/.exec(labels)
        if (projMatch && projMatch[1] !== composeProject && otherComposeProjects.has(projMatch[1])) continue
        if (
          (taskMatch && taskMatch[1] === taskId)
          || (projMatch && projMatch[1] === composeProject)
          || /^vf[-_]/i.test(name)
          || (composeProject && name.includes(composeProject))
        ) {
          leakedNetworkIds.push(id)
        }
      }
    }
  } catch { /* best-effort */ }

  return { leakedContainerIds, leakedNetworkIds }
}

export async function teardownDockerEnvironment({
  taskId,
  composeProject,
  envDir = null,
  baseline = null,
  storeDir = null,
  taskDir = null,
  knownImages = [],
  otherTaskIds = new Set(),
  otherComposeProjects = new Set(),
  runCmd,
  logger = null,
}) {
  const cwd = envDir && existsSync(envDir)
    ? envDir
    : (storeDir && existsSync(storeDir) ? storeDir : os.tmpdir())
  // 1. Remove any non-compose containers attached to task networks FIRST so
  //    `docker compose down` does not fail with "network has active endpoints".
  try {
    const preAttached = await listTaskContainers({ taskId, composeProject, runCmd })
    const nonCompose = preAttached.filter((c) => !c.service)
    if (nonCompose.length > 0) {
      await runCmd({
        argv: ['docker', 'rm', '-f', '-v', ...nonCompose.map((c) => c.fullId)],
        cwd,
        timeoutMs: 20_000,
      })
    }
  } catch {
    // Best-effort pre-sweep before compose down.
  }

  // 2. Tear down the compose project stack, anonymous volumes, and default network.
  if (composeProject) {
    try {
      await runCmd({
        argv: ['docker', 'compose', '-p', composeProject, 'down', '-v', '--remove-orphans'],
        cwd,
        timeoutMs: 30_000,
      })
    } catch (error) {
      logger?.warn?.(`[vulfinder] docker compose down failed for ${composeProject}: ${error?.message ?? error}`)
    }
  }

  // 3. Remove any remaining labeled, network-attached, or post-baseline task containers.
  try {
    const remaining = await listTaskContainers({ taskId, composeProject, runCmd })
    const { leakedContainerIds, leakedNetworkIds } = await findPostBaselineLeaks({
      taskId,
      composeProject,
      baseline,
      storeDir,
      taskDir,
      knownImages,
      otherTaskIds,
      otherComposeProjects,
      runCmd,
    })
    const containerIds = [...new Set([...remaining.map((c) => c.fullId), ...leakedContainerIds])]
    if (containerIds.length > 0) {
      await runCmd({
        argv: ['docker', 'rm', '-f', '-v', ...containerIds],
        cwd,
        timeoutMs: 20_000,
      })
    }
    if (leakedNetworkIds.length > 0) {
      await runCmd({
        argv: ['docker', 'network', 'rm', ...leakedNetworkIds],
        cwd,
        timeoutMs: 10_000,
      }).catch(() => {})
    }
  } catch (error) {
    logger?.warn?.(`[vulfinder] container cleanup failed for ${taskId}: ${error?.message ?? error}`)
  }

  // 4. Remove any remaining labeled/compose networks and volumes.
  try {
    const taskNets = await listTaskNetworks({ taskId, composeProject, runCmd })
    if (taskNets.length > 0) {
      await runCmd({ argv: ['docker', 'network', 'rm', ...taskNets.map((n) => n.id)], cwd, timeoutMs: 10_000 })
    }
  } catch {
    // Best-effort network cleanup.
  }
  if (taskId) {
    try {
      const vols = await runCmd({
        argv: ['docker', 'volume', 'ls', '-q', '--filter', `label=${taskDockerLabel(taskId)}`],
        cwd,
        timeoutMs: 10_000,
      })
      const volNames = (vols.stdout ?? '').split(/\r?\n/).map((s) => s.trim()).filter(Boolean)
      if (volNames.length > 0) {
        await runCmd({ argv: ['docker', 'volume', 'rm', '-f', ...volNames], cwd, timeoutMs: 10_000 })
      }
    } catch {
      // Best-effort volume cleanup.
    }
  }
}
