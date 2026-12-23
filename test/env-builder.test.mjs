import assert from 'node:assert/strict'
import { createServer } from 'node:http'
import { mkdir, mkdtemp, readFile, rm, stat, writeFile } from 'node:fs/promises'
import os from 'node:os'
import path from 'node:path'
import test from 'node:test'
import { composeProjectFor, injectDockerLabels } from '../src/env-docker.mjs'
import { attachRoleChildAgent } from '../src/plugin.mjs'
import { resolveService } from '../src/registry.mjs'
import { VulfinderService } from '../src/service.mjs'
import { TaskStore } from '../src/store.mjs'
import { DshSubagentRuntime } from '../src/subagent.mjs'
import { ToolRuntime } from '../src/tools/runtime.mjs'
import { verifierContext } from '../src/verifier.mjs'
import { workerContext } from '../src/worker.mjs'
import { newId } from '../src/util.mjs'
import { workerReport } from './helpers/finding-report.mjs'

test('Builder auto-starts stopped Docker daemon, stages repo without Dockerfile, rejects non-loopback endpoints, and isolates Verifier container inspection', async (t) => {
  const dir = await mkdtemp(path.join(os.tmpdir(), 'vulfinder-env-unit-'))
  const repoDir = path.join(dir, 'repo')
  await mkdir(path.join(repoDir, 'app', 'node_modules', 'ignored'), { recursive: true })
  await writeFile(path.join(repoDir, 'app', 'server.py'), 'print("hello")\n')
  await writeFile(path.join(repoDir, 'app', 'node_modules', 'ignored', 'big.js'), 'ignored\n')

  const server = createServer((_req, res) => {
    res.writeHead(200, { 'content-type': 'application/json' })
    res.end(JSON.stringify({ ok: true, blindTriggered: true }))
  })
  await new Promise((resolve) => server.listen(0, '127.0.0.1', resolve))
  const port = server.address().port

  const taskId = newId('task')
  const composeProject = composeProjectFor(taskId)
  let daemonRunning = false
  let launchCalls = 0
  const dockerCalls = []

  const fakeContainerLine = JSON.stringify({
    ID: 'abcdef1234567890abcdef1234567890',
    Names: `${composeProject}-web-1`,
    Image: `${composeProject}-web:latest`,
    Status: 'Up 5 seconds',
    Ports: `127.0.0.1:${port}->8000/tcp`,
    Labels: `com.docker.compose.project=${composeProject},com.docker.compose.service=web`,
  })

  const fakeDockerRunner = async ({ argv }) => {
    dockerCalls.push(argv)
    if (argv[0] === 'docker' && argv[1] === 'info') {
      if (!daemonRunning) return { code: 1, stdout: '', stderr: 'Cannot connect to the Docker daemon' }
      return { code: 0, stdout: '27.4.0\n', stderr: '' }
    }
    if (argv[0] === 'docker' && argv[1] === 'ps') {
      const filterArg = argv[argv.indexOf('--filter') + 1] ?? ''
      if (filterArg.includes(composeProject)) {
        return { code: 0, stdout: `${fakeContainerLine}\n`, stderr: '' }
      }
      return { code: 0, stdout: '', stderr: '' }
    }
    if (argv[0] === 'docker' && argv[1] === 'logs') {
      return { code: 0, stdout: 'BLIND_RCE_LOG_ENTRY_99\n', stderr: '' }
    }
    if (argv[0] === 'docker' && argv[1] === 'exec') {
      return { code: 0, stdout: '/tmp/blind_marker_created\n', stderr: '' }
    }
    return { code: 0, stdout: 'built and started\n', stderr: '' }
  }

  const store = await TaskStore.create(path.join(dir, 'store'), {
    taskId,
    goal: 'Audit local repo in Docker',
    taskDir: repoDir,
    scope: ['target.internal'],
  })
  const service = new VulfinderService({
    store,
    controlOnly: true,
    config: {
      dockerRunner: fakeDockerRunner,
      launchDocker: () => {
        launchCalls += 1
        daemonRunning = true
        return { launched: true, method: 'mock-docker-desktop' }
      },
      dockerPollMs: 10,
      dockerStartTimeoutMs: 500,
    },
  })
  t.after(async () => {
    await service.close()
    await new Promise((resolve) => server.close(resolve))
    await rm(dir, { recursive: true, force: true })
  })

  const builder = new ToolRuntime({ store, service, role: 'builder' })

  // 1. Stopped Docker daemon is started automatically
  const ensured = await builder.execute('ensure_docker', {})
  assert.equal(ensured.ready, true)
  assert.equal(ensured.startedDaemon, true)
  assert.equal(launchCalls, 1)
  assert.equal(ensured.composeProject, composeProject)

  // 2. Stage source files without touching task_dir and author custom Dockerfile
  const staged = await builder.execute('stage_env_files', { source_path: 'app', dest_path: 'target' })
  assert.equal(staged.filesCopied, 1, 'node_modules must be skipped when staging')
  const dockerfile = await builder.execute('write_env_file', {
    path: 'Dockerfile',
    content: 'FROM python:3.11-slim\nCOPY target /app\nCMD ["python", "/app/server.py"]\n',
  })
  assert.ok(dockerfile.absolutePath.endsWith('Dockerfile'))
  await assert.rejects(() => stat(path.join(repoDir, 'Dockerfile')), /ENOENT/, 'read-only task_dir must stay clean')

  const up = await builder.execute('docker_command', { args: ['compose', 'up', '-d', '--build'] })
  assert.equal(up.code, 0)

  // Builder can probe 127.0.0.1 via http_request even before submit_environment
  const probe = await builder.execute('http_request', { url: `http://127.0.0.1:${port}/health` })
  assert.equal(probe.status, 200)

  // 3. Reject 0.0.0.0 or external endpoints; accept 127.0.0.1
  const badZero = await builder.execute('submit_environment', { status: 'ready', endpoints: [`http://0.0.0.0:${port}`] })
  assert.match(badZero.error ?? '', /127\.0\.0\.1 or localhost/)
  const badExt = await builder.execute('submit_environment', { status: 'ready', endpoints: ['http://evil.example.com:8080'] })
  assert.match(badExt.error ?? '', /127\.0\.0\.1 or localhost/)

  const settled = await builder.execute('submit_environment', {
    status: 'ready',
    endpoints: [`http://127.0.0.1:${port}`],
    credentials: ['admin / admin123'],
    notes: 'Python app running in isolated container.',
  })
  assert.equal(settled.error, undefined)
  assert.equal(settled.status, 'ready')
  assert.equal(settled.containersCount, 1)

  // 4. Worker sees endpoint, credentials & service/container names (NOT raw container IDs),
  // can read own task container logs (read-only), and cannot exec/mutate Docker containers
  const workerCtx = workerContext(store.state, { id: 'i-1', summary: 'test', parentIds: [] })
  assert.ok(workerCtx.includes(`http://127.0.0.1:${port}`))
  assert.ok(workerCtx.includes('admin / admin123'))
  assert.equal(workerCtx.includes('abcdef123456'), false, 'Worker prompt should not expose container internals')

  const worker = new ToolRuntime({ store, service, role: 'worker', intentId: 'i-1' })
  for (const forbidden of ['docker_command', 'docker_exec_inspect', 'submit_environment']) {
    await assert.rejects(() => worker.execute(forbidden, {}), /not available to worker/)
  }
  const workerLogs = await worker.execute('docker_logs', { container: 'web', tail: 50 })
  assert.equal(workerLogs.error, undefined)
  assert.match(workerLogs.stdout, /BLIND_RCE_LOG_ENTRY_99/)
  const workerForeignLogs = await worker.execute('docker_logs', { container: 'unrelated-prod-db' })
  assert.match(workerForeignLogs.error ?? '', /does not belong to this task/)
  // Worker CAN reach the ready 127.0.0.1 endpoint via http_request, while external hosts stay blocked
  const workerHttp = await worker.execute('http_request', { url: `http://127.0.0.1:${port}/api` })
  assert.equal(workerHttp.status, 200)
  const workerOutScope = await worker.execute('http_request', { url: 'http://evil.example.com/api' })
  assert.match(workerOutScope.error ?? '', /out of scope/)

  // 5. Verifier sees container metadata and can inspect owned containers (by service or name), but NEVER foreign containers
  const verifCtx = verifierContext(store.state, { id: 'f-1', title: 'Blind RCE', evidenceIds: [], factIds: [] })
  assert.ok(verifCtx.includes(`${composeProject}-web-1`))

  const verifier = new ToolRuntime({ store, service, role: 'verifier', findingId: 'f-1' })
  const logs = await verifier.execute('docker_logs', { container: 'web', tail: 50 })
  assert.equal(logs.error, undefined)
  assert.match(logs.stdout, /BLIND_RCE_LOG_ENTRY_99/)

  const execInspect = await verifier.execute('docker_exec_inspect', { container: 'web', args: ['ls', '/tmp/blind_marker_created'] })
  assert.equal(execInspect.error, undefined)
  assert.match(execInspect.stdout, /blind_marker_created/)

  const foreign = await verifier.execute('docker_exec_inspect', { container: 'other-user-postgres', args: ['id'] })
  assert.match(foreign.error ?? '', /does not belong to this task/)
})

test('Planner dispatches Builder asynchronously, wakes on ready environment, verifies blind finding, and tears down Docker on completion', async (t) => {
  const dir = await mkdtemp(path.join(os.tmpdir(), 'vulfinder-env-e2e-'))
  const server = createServer((_req, res) => {
    res.writeHead(200, { 'content-type': 'text/plain' })
    res.end('ok')
  })
  await new Promise((resolve) => server.listen(0, '127.0.0.1', resolve))
  const port = server.address().port

  let service
  const dockerCommands = []
  t.after(async () => {
    if (service) await service.close()
    await new Promise((resolve) => server.close(resolve))
    await rm(dir, { recursive: true, force: true, maxRetries: 8, retryDelay: 50 })
  })

  const fakeDockerRunner = async ({ argv }) => {
    dockerCommands.push(argv)
    const project = service ? composeProjectFor(service.store.taskId) : 'vf-test'
    if (argv[0] === 'docker' && argv[1] === 'info') {
      return { code: 0, stdout: '27.4.0\n', stderr: '' }
    }
    if (argv[0] === 'docker' && argv[1] === 'ps') {
      const filterArg = argv[argv.indexOf('--filter') + 1] ?? ''
      if (filterArg.includes(project)) {
        return {
          code: 0,
          stdout: `${JSON.stringify({
            ID: '11223344556677889900aabbccddeeff',
            Names: `${project}-app-1`,
            Image: 'python:3.11-slim',
            Status: 'Up 3 seconds',
            Ports: `127.0.0.1:${port}->8080/tcp`,
            Labels: `com.docker.compose.project=${project},com.docker.compose.service=app`,
          })}\n`,
          stderr: '',
        }
      }
      return { code: 0, stdout: '', stderr: '' }
    }
    if (argv[0] === 'docker' && argv[1] === 'exec') {
      return { code: 0, stdout: 'pwned_file_verified\n', stderr: '' }
    }
    return { code: 0, stdout: 'ok\n', stderr: '' }
  }

  let plannerStep = 0
  const agents = new Map()
  let seq = 0
  const subagents = {
    async startActivation(request) {
      seq += 1
      const childId = request.childId ?? `child-${seq}`
      const listeners = new Map()
      const inbox = []
      const emit = async (ev, payload) => {
        for (const fn of [...(listeners.get(ev) ?? [])]) await fn(payload)
      }
      const agent = {
        id: childId,
        ctx: {
          tools: { restrict() { return () => {} }, register() { return () => {} } },
          systemPrompt: { getSectionOrder() { return 0 }, section() { return () => {} } },
          on(ev, fn) {
            if (!listeners.has(ev)) listeners.set(ev, new Set())
            listeners.get(ev).add(fn)
            return () => listeners.get(ev)?.delete(fn)
          },
        },
        steer(msg) { inbox.push(msg) },
        cancel() {},
        async whenIdle() {},
      }
      attachRoleChildAgent(agent)
      agents.set(childId, agent)

      const resultPromise = (async () => {
        await new Promise((resolve) => setTimeout(resolve, 10))
        let currentPrompt = request.prompt?.[0]?.text ?? ''
        const label = String(request.label ?? '')

        if (label === 'vulfinder-planner') {
          while (true) {
            plannerStep += 1
            const taskId = /TASK_ID: (\S+)/.exec(currentPrompt)?.[1]
            const svc = resolveService(taskId)
            svc.rememberPlannerContext({ parent: agent, subagents, preset: null, verifierPreset: null, builderPreset: null })
            const tools = new ToolRuntime({ store: svc.store, service: svc, role: 'planner' })
            const envStatus = svc.store.state.environment?.status ?? 'idle'
            const findings = Object.values(svc.store.state.findings)
            const verified = findings.find((f) => f.verification?.status === 'verified')
            const unverified = findings.find((f) => (f.verification?.status ?? 'unverified') === 'unverified')

            if (envStatus === 'idle') {
              // Round 1: ONLY dispatches build_environment (no intents yet!) — must NOT fail PlannerProtocolError!
              await tools.execute('build_environment', { target_path: '.', instructions: 'Start web service' })
            } else if (envStatus === 'ready' && Object.keys(svc.store.state.intents).length === 0) {
              assert.match(currentPrompt, /"environment_update"/)
              assert.ok(currentPrompt.includes(`http://127.0.0.1:${port}`))
              await tools.execute('add_intent', { intents: [{ summary: 'Test blind file-write endpoint' }] })
            } else if (unverified) {
              await tools.execute('verify_finding', { finding_id: unverified.id })
            } else if (verified) {
              await tools.execute('prove_goal', {
                goal_id: svc.store.state.goals[0].id,
                evidence_id: verified.id,
                reason: 'Independently verified inside Docker environment',
              })
            }
            await emit('agent/assistant-stream', { frame: { type: 'start' } })
            await emit('agent/assistant-stream', { frame: { type: 'chunk', chunk: { text: `planner round ${plannerStep}` } } })
            await emit('agent/assistant-stream', { frame: { type: 'end' } })
            if (inbox.length === 0) await emit('agent/turn-stopping', { turn: 1, signal: request.signal })
            if (inbox.length === 0) break
            currentPrompt = inbox.shift().content[0].text
          }
          agents.delete(childId)
          return { text: 'planner finished', stopReason: 'completed' }
        }

        const taskId = /TASK_ID: (\S+)/.exec(currentPrompt)?.[1]
        const svc = resolveService(taskId)
        if (label === 'vulfinder-builder') {
          const tools = new ToolRuntime({ store: svc.store, service: svc, role: 'builder' })
          await tools.execute('ensure_docker', {})
          await tools.execute('submit_environment', {
            status: 'ready',
            endpoints: [`http://127.0.0.1:${port}`],
            notes: 'App live',
          })
          agents.delete(childId)
          return { text: 'builder done', stopReason: 'completed' }
        }
        if (label.startsWith('vulfinder-worker-')) {
          const intentId = /INTENT_ID: (\S+)/.exec(currentPrompt)?.[1]
          const tools = new ToolRuntime({ store: svc.store, service: svc, role: 'worker', intentId })
          const res = await tools.execute('http_request', { url: `http://127.0.0.1:${port}/trigger` })
          const ev = await tools.execute('record_evidence', { summary: 'Triggered endpoint', content: res })
          await tools.execute('report_finding', {
            title: 'Blind arbitrary file write',
            evidence_ids: [ev.id],
          })
          await tools.execute('finish', { status: 'done', summary: 'Candidate blind file write reported' })
          agents.delete(childId)
          return { text: 'worker done', stopReason: 'completed' }
        }
        if (label.startsWith('vulfinder-verifier-')) {
          const findingId = /FINDING_ID: (\S+)/.exec(currentPrompt)?.[1]
          const tools = new ToolRuntime({ store: svc.store, service: svc, role: 'verifier', findingId })
          await tools.execute('http_request', { url: `http://127.0.0.1:${port}/trigger` })
          const check = await tools.execute('docker_exec_inspect', { container: 'app', args: ['cat', '/tmp/pwn'] })
          const poc = await tools.execute('write_file', { path: 'poc_blind.py', content: 'import urllib.request\n' })
          const ev = await tools.execute('record_evidence', { summary: 'Verified file creation in container', content: check })
          await tools.execute('submit_verification', {
            verdict: 'verified',
            cvss_vector: 'CVSS:3.1/AV:N/AC:L/PR:N/UI:N/S:U/C:N/I:H/A:N',
            notes: 'Confirmed blind file write via container inspection.',
            evidence_ids: [ev.id],
            repro: `curl http://127.0.0.1:${port}/trigger`,
            report: { poc_path: poc.absolutePath },
            report_markdown: workerReport({ title: 'Blind arbitrary file write', pocPath: poc.absolutePath }),
          })
          agents.delete(childId)
          return { text: 'verifier done', stopReason: 'completed' }
        }
        agents.delete(childId)
        return { text: '', stopReason: 'completed' }
      })()

      return { childId, name: request.label, result: resultPromise, async dispose() {} }
    },
  }

  const runtime = new DshSubagentRuntime({
    subagents,
    parent: { id: 'main' },
    agents,
    roleBinding: true,
  })
  service = await VulfinderService.start({
    dir,
    goal: 'Build Docker environment and verify blind vulnerability',
    scope: ['target.internal'],
    runtime,
    config: { dockerRunner: fakeDockerRunner, maxSeconds: 20 },
  })

  await service.store.waitFor((s) => s.status === 'done', { timeoutMs: 5000 })
  await service.waitForIdle()

  assert.equal(service.store.state.goalMet, true)
  const composeDown = dockerCommands.some(
    (argv) => argv[0] === 'docker' && argv[1] === 'compose' && argv.includes('down') && argv.includes('-v'),
  )
  assert.equal(composeDown, true, 'task completion must tear down Docker Compose environment automatically')
})

test('Builder network image-pull blocker pauses task as paused_env, notifies Main, and allows resume', async (t) => {
  const dir = await mkdtemp(path.join(os.tmpdir(), 'vulfinder-env-blocked-'))
  let service
  const notifications = []
  let networkFixed = false
  t.after(async () => {
    if (service) await service.close()
    await rm(dir, { recursive: true, force: true, maxRetries: 8, retryDelay: 50 })
  })

  const runtime = {
    async disposeAll() {},
    async run({ role, prompt }) {
      const taskId = /TASK_ID: (\S+)/.exec(prompt)?.[1]
      const svc = resolveService(taskId)
      if (role === 'planner') {
        const tools = new ToolRuntime({ store: svc.store, service: svc, role: 'planner' })
        if (!networkFixed) {
          await tools.execute('build_environment', { target_path: '.' })
          return { text: 'Building Docker target' }
        }
        const toolsWorker = new ToolRuntime({ store: svc.store, service: svc, role: 'worker', intentId: 'direct' })
        const ev = await toolsWorker.execute('record_evidence', { summary: 'after network fix', content: { ok: true } })
        await tools.execute('prove_goal', {
          goal_id: svc.store.state.goals[0].id,
          evidence_id: ev.id,
          reason: 'Completed after user resolved network blocker',
        })
        return { text: 'Done after resume' }
      }
      if (role === 'builder') {
        const tools = new ToolRuntime({ store: svc.store, service: svc, role: 'builder' })
        await tools.execute('submit_environment', {
          status: 'blocked',
          blocker: 'docker pull python:3.11-slim failed: proxy connection timed out',
        })
        return { text: 'Blocked on image pull' }
      }
      return { text: '' }
    },
  }

  service = await VulfinderService.start({
    dir,
    goal: 'Handle Docker network pull failure cleanly',
    scope: ['127.0.0.1'],
    runtime,
    mainAgent: { followup(msg) { notifications.push(msg.content[0].text) } },
    config: { dockerRunner: async () => ({ code: 0, stdout: '', stderr: '' }), maxSeconds: 20 },
  })

  await service.store.waitFor((s) => s.status === 'paused_env', { timeoutMs: 4000 })
  await service.waitForIdle()

  assert.equal(service.store.state.environment.status, 'blocked')
  assert.match(service.store.state.reason ?? '', /proxy connection timed out/)
  assert.equal(notifications.length, 1)
  assert.match(notifications[0], /paused_env/)
  assert.match(notifications[0], /proxy connection timed out/)

  networkFixed = true
  await service.resume()
  await service.store.waitFor((s) => s.status === 'done', { timeoutMs: 4000 })
  await service.waitForIdle()
  assert.equal(service.store.state.goalMet, true)
})

test('run_command transparently auto-labels Docker containers and immediately cleans up ephemeral Worker/Verifier containers on finish', async (t) => {
  // 1. Unit-verify injectDockerLabels across subcommand variants
  const runLabeled = injectDockerLabels(['docker', '--context', 'desktop-linux', 'run', '-d', '--name', 'vf-work', 'golang:1.24', 'sleep', '30'], {
    taskId: 'task-abc',
    ownerId: 'intent-9',
  })
  assert.equal(runLabeled.touchedDocker, true)
  assert.deepEqual(runLabeled.argv, [
    'docker', '--context', 'desktop-linux', 'run',
    '--label', 'vulfinder.task=task-abc',
    '--label', 'vulfinder.owner=intent-9',
    '--label', 'vulfinder.ephemeral=true',
    '-d', '--name', 'vf-work', 'golang:1.24', 'sleep', '30',
  ])

  const netLabeled = injectDockerLabels(['docker', 'network', 'create', 'tmpnet'], { taskId: 'task-abc', ownerId: 'intent-9' })
  assert.deepEqual(netLabeled.argv, ['docker', 'network', 'create', '--label', 'vulfinder.task=task-abc', '--label', 'vulfinder.owner=intent-9', 'tmpnet'])

  const nonDocker = injectDockerLabels(['python', '-c', 'print(1)'], { taskId: 'task-abc', ownerId: 'intent-9' })
  assert.equal(nonDocker.touchedDocker, false)

  // 2. End-to-end: Worker spawns an ad-hoc container via run_command without Builder ever running ->
  //    auto-labeled on launch, immediately rm -f -v when Worker finishes, and task teardown still runs on complete()
  const dir = await mkdtemp(path.join(os.tmpdir(), 'vulfinder-ephemeral-docker-'))
  const dockerCalls = []
  let service
  t.after(async () => {
    if (service) await service.close()
    await rm(dir, { recursive: true, force: true, maxRetries: 8, retryDelay: 50 })
  })

  const fakeDockerRunner = async ({ argv }) => {
    dockerCalls.push(argv)
    if (argv[0] === 'docker' && argv[1] === 'ps' && argv.includes('-aq')) {
      const hasOwnerFilter = argv.some((item) => item.startsWith('label=vulfinder.owner='))
      return { code: 0, stdout: hasOwnerFilter ? 'ephemeral-cid-123\n' : '', stderr: '' }
    }
    return { code: 0, stdout: '', stderr: '' }
  }

  let workerFinished = false
  const runtime = {
    async disposeAll() {},
    async run({ role, prompt }) {
      const taskId = /TASK_ID: (\S+)/.exec(prompt)?.[1]
      const svc = resolveService(taskId)
      if (role === 'planner') {
        const tools = new ToolRuntime({ store: svc.store, service: svc, role: 'planner' })
        if (!workerFinished) {
          await tools.execute('add_intent', { intents: [{ summary: 'Run ad-hoc golang container' }] })
          return { text: 'dispatched worker' }
        }
        const ev = Object.values(svc.store.state.evidence)[0]
        await tools.execute('prove_goal', { goal_id: svc.store.state.goals[0].id, evidence_id: ev.id, reason: 'done' })
        return { text: 'proved' }
      }
      if (role === 'worker') {
        const intentId = /INTENT_ID: (\S+)/.exec(prompt)?.[1]
        const tools = new ToolRuntime({ store: svc.store, service: svc, role: 'worker', intentId })
        await tools.execute('run_command', { args: ['docker', 'run', '-d', '--name', 'vf-work', 'golang:1.24-bookworm', 'sleep', '300'] })
        await tools.execute('record_evidence', { summary: 'ran check', content: { ok: true } })
        await tools.execute('finish', { status: 'done', summary: 'checked in scratch container' })
        workerFinished = true
        return { text: 'worker done' }
      }
      return { text: '' }
    },
  }

  service = await VulfinderService.start({
    dir,
    goal: 'Verify ephemeral Worker container cleanup',
    scope: ['127.0.0.1'],
    runtime,
    config: { dockerRunner: fakeDockerRunner, maxSeconds: 20 },
  })

  await service.store.waitFor((s) => s.status === 'done', { timeoutMs: 4000 })
  await service.waitForIdle()

  const runCall = dockerCalls.find((argv) => argv[0] === 'docker' && argv[1] === 'run')
  assert.ok(runCall, 'Worker docker run must have been invoked')
  assert.ok(runCall.includes(`vulfinder.task=${service.store.taskId}`), 'run_command must inject vulfinder.task label')
  assert.ok(runCall.some((arg) => arg.startsWith('vulfinder.owner=intent-')), 'run_command must inject vulfinder.owner label')
  assert.ok(runCall.includes('vulfinder.ephemeral=true'), 'run_command must mark Worker container ephemeral')

  const ownerRm = dockerCalls.find((argv) => argv[0] === 'docker' && argv[1] === 'rm' && argv.includes('ephemeral-cid-123'))
  assert.ok(ownerRm, 'ephemeral Worker container must be immediately removed when Worker settles')

  const taskDown = dockerCalls.find((argv) => argv[0] === 'docker' && argv[1] === 'compose' && argv.includes('down'))
  assert.ok(taskDown, 'task teardown must still run when dockerUsed is true even if environment.status remained idle')
})
