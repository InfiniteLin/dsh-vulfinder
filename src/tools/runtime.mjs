import { spawn } from 'node:child_process'
import { closeSync, mkdirSync, openSync, readFileSync, unlinkSync } from 'node:fs'
import { mkdir, readdir, readFile, realpath, stat, writeFile } from 'node:fs/promises'
import os from 'node:os'
import path from 'node:path'
import { findingReportSchema, reportDescriptor, reportMarkdownDescription } from '../finding-reports.mjs'
import { ratingExclusions } from '../finding-rating.mjs'
import {
  assertTaskContainer,
  composeProjectFor,
  ensureDockerReady,
  injectDockerLabels,
  listTaskContainers,
  stageTaskSubdir,
  taskDockerLabel,
  validateLoopbackEndpoints,
} from '../env-docker.mjs'
import {
  abortError,
  ensureDir,
  isAbortError,
  isPlainObject,
  newId,
  parseJson,
  redactSecrets,
  resolveInside,
  sha256,
  throwIfAborted,
  truncate,
} from '../util.mjs'
import {
  FACT_CATEGORIES,
  addEvidence,
  addFact,
  addFinding,
  addIntent,
  compactFactForPlanner,
  computeColdGraph,
  graphOverview,
  patchIntent,
  proveGoal,
  updateEnvironment,
  updateFindingVerification,
  updatePlannerNotes,
} from '../graph.mjs'

export const WRAPUP_ALLOWED_WORKER_TOOLS = new Set([
  'get_intent',
  'write_file',
  'record_evidence',
  'add_fact',
  'report_finding',
  'finish',
])

const MAX_READ_BYTES = 200_000
const MAX_WRITE_BYTES = 256_000
const MAX_HTTP_BYTES = 200_000
const MAX_OUTPUT_BYTES = 100_000
const MAX_GREP_FILE_BYTES = 512_000
const MAX_GREP_FILES = 2000
const GREP_SKIP_DIRS = new Set(['.git', 'node_modules', '.venv', '__pycache__', 'dist', 'build', '.next', '.cache'])

export class BudgetError extends Error {
  constructor(message) {
    super(message)
    this.name = 'BudgetError'
    this.code = 'BUDGET_EXCEEDED'
  }
}

export class ToolRuntime {
  constructor({ store, service, role, intentId = null, findingId = null, signal = null }) {
    this.store = store
    this.service = service
    this.role = role
    this.intentId = intentId
    this.findingId = findingId
    this.signal = signal
    this.handlers = buildHandlers(this)
  }

  roleToolNames() {
    if (this.role === 'planner') return PLANNER_TOOL_NAMES
    if (this.role === 'verifier') return VERIFIER_TOOL_NAMES
    if (this.role === 'builder') return BUILDER_TOOL_NAMES
    return WORKER_TOOL_NAMES
  }

  definitions() {
    const names = this.roleToolNames()
    return names.map((name) => {
      const entry = this.handlers[name]
      if (!entry) throw new Error(`missing tool handler: ${name}`)
      return {
        name,
        description: entry.description,
        parameters: entry.parameters,
      }
    })
  }

  async execute(name, rawArguments) {
    throwIfAborted(this.signal)
    const allowed = this.roleToolNames()
    if (!allowed.includes(name)) {
      throw new Error(`tool ${name} is not available to ${this.role}`)
    }
    const entry = this.handlers[name]
    if (!entry) throw new Error(`unknown tool: ${name}`)
    const args = parseToolArgs(rawArguments)
    if (
      this.role === 'worker'
      && this.intentId
      && this.service?.isWorkerWrappingUp?.(this.intentId)
      && !WRAPUP_ALLOWED_WORKER_TOOLS.has(name)
    ) {
      const notice = this.service.workerWrapupNotice?.(this.intentId)
        ?? 'Worker exploration budget reached; probing tools are disabled. Persist your findings/facts and call finish immediately.'
      return {
        error: notice,
        wrapup: true,
        allowed_tools: [...WRAPUP_ALLOWED_WORKER_TOOLS],
      }
    }
    // Finalisation tools must still run when the budget is exhausted. Otherwise a
    // Worker/Verifier that hits the limit cannot settle and its evidence is lost.
    const finalizers = new Set(['finish', 'record_evidence', 'add_fact', 'report_finding', 'prove_goal', 'submit_verification', 'submit_environment', 'update_notes'])
    if (!finalizers.has(name)) {
      this.service.assertBudget('tool', { role: this.role, intentId: this.intentId ?? this.findingId })
    }
    try {
      const result = await entry.run(args)
      await this.store.append({
        type: 'tool_call',
        payload: {
          role: this.role,
          intentId: this.intentId,
          name,
          ok: true,
          argsSummary: summarizeArgs(name, args),
        },
      })
      if (this.role === 'worker' && this.intentId) {
        const wrapupNotice = this.service?.recordWorkerToolStep?.(this.intentId, name)
        if (wrapupNotice) {
          return isPlainObject(result)
            ? { ...result, _wrapup_required: wrapupNotice }
            : { result, _wrapup_required: wrapupNotice }
        }
      }
      return result
    } catch (error) {
      if (isAbortError(error)) throw error
      if (error instanceof BudgetError) throw error
      await this.store.append({
        type: 'tool_call',
        payload: {
          role: this.role,
          intentId: this.intentId,
          name,
          ok: false,
          error: truncate(error?.message ?? String(error), 500),
          argsSummary: summarizeArgs(name, args),
        },
      })
      const payload = { error: truncate(error?.message ?? String(error), 1000) }
      if (this.role === 'worker' && this.intentId) {
        const wrapupNotice = this.service?.recordWorkerToolStep?.(this.intentId, name)
        if (wrapupNotice) payload._wrapup_required = wrapupNotice
      }
      return payload
    }
  }
}

const PLANNER_TOOL_NAMES = [
  'graph_overview',
  'node_detail',
  'list_facts',
  'update_notes',
  'list_findings',
  'verify_finding',
  'build_environment',
  'list_task_dir',
  'read_task_file',
  'grep_task_dir',
  'add_intent',
  'prove_goal',
]
const WORKER_TOOL_NAMES = [
  'get_intent',
  'list_task_dir',
  'read_task_file',
  'grep_task_dir',
  'read_file',
  'write_file',
  'run_command',
  'http_request',
  'docker_logs',
  'record_evidence',
  'add_fact',
  'report_finding',
  'finish',
]
const VERIFIER_TOOL_NAMES = [
  'list_task_dir',
  'read_task_file',
  'grep_task_dir',
  'read_file',
  'write_file',
  'run_command',
  'http_request',
  'docker_logs',
  'docker_exec_inspect',
  'record_evidence',
  'submit_verification',
]
const BUILDER_TOOL_NAMES = [
  'ensure_docker',
  'list_task_dir',
  'read_task_file',
  'grep_task_dir',
  'stage_env_files',
  'read_env_file',
  'write_env_file',
  'docker_command',
  'http_request',
  'record_evidence',
  'submit_environment',
]

function buildHandlers(runtime) {
  const store = runtime.store
  const service = runtime.service
  const workspaceRoot = path.join(store.dir, 'workspace')
  const envRoot = path.join(store.dir, 'env')
  const taskRoot = store.state?.taskDir ? path.resolve(store.state.taskDir) : null
  const intentId = runtime.intentId
  const findingId = runtime.findingId
  const composeProject = store.state?.environment?.composeProject ?? composeProjectFor(store.state?.taskId)

  const runDocker = async ({ argv, cwd = envRoot, timeoutMs = 60_000, env = {}, signal = runtime.signal }) => {
    await ensureDir(cwd)
    const storageProc = taskStorageEnv(store)
    const mergedEnv = {
      ...storageProc.env,
      COMPOSE_PROJECT_NAME: composeProject,
      VULFINDER_TASK: store.state?.taskId ?? '',
      DOCKER_SCAN_SUGGEST: 'false',
      ...env,
    }
    if (typeof service?.dockerRunner === 'function') {
      return service.dockerRunner({ argv, cwd, timeoutMs, env: mergedEnv, signal })
    }
    return runArgv({
      argv,
      cwd,
      signal,
      timeoutMs,
      env: mergedEnv,
      tmpDir: storageProc.tmpDir,
    })
  }

  async function safeTaskPath(candidate) {
    if (!taskRoot) throw new Error('this task has no task_dir; vulfinder_start must supply one')
    if (typeof candidate !== 'string' || candidate.trim() === '') {
      throw new Error('path is required')
    }
    if (path.isAbsolute(candidate)) throw new Error('task_dir reads require a relative path')
    let absolute
    try {
      absolute = resolveInside(taskRoot, candidate)
    } catch {
      throw new Error(`path escapes task_dir: ${candidate}`)
    }
    const [realRoot, realTarget] = await Promise.all([realpath(taskRoot), realpath(absolute)])
    const relative = path.relative(realRoot, realTarget)
    if (relative.startsWith('..') || path.isAbsolute(relative)) {
      throw new Error(`path escapes task_dir: ${candidate}`)
    }
    return { absolute, relative: path.relative(realRoot, realTarget) }
  }

  return {
    graph_overview: {
      description: 'Return the persisted task graph: goals, open/running/recent_done intents, folded cold_branches (settled dead-end branches), pinned anchor_facts (attack_surface & candidate_sink), hot recent facts, findings (with verification status), counts, hints and planner notes.',
      parameters: { type: 'object', properties: {}, additionalProperties: false },
      run: async () => graphOverview(store.state, {
        coldDebounceRounds: service?.coldDebounceRounds !== undefined ? service.coldDebounceRounds : service?.config?.coldDebounceRounds,
      }),
    },
    node_detail: {
      description: 'Inspect full details of one or more graph nodes by id (fact-*, evidence-*, intent-*, finding-*, goal-*). For facts, returns the full un-truncated detail and cited evidence metadata; for evidence, reads the saved artifact payload; for intents, returns full Worker result, files_read list, yielded nodes, and step-by-step tool trace to check whether exploration was thorough.',
      parameters: {
        type: 'object',
        properties: {
          id: { type: 'string', description: 'Single node id to inspect.' },
          ids: { type: 'array', maxItems: 20, items: { type: 'string' }, description: 'Optional batch of up to 20 node ids to inspect.' },
        },
        additionalProperties: false,
      },
      run: async (args = {}) => {
        const rawIds = [
          ...(typeof args.id === 'string' && args.id.trim() ? [args.id.trim()] : []),
          ...(Array.isArray(args.ids) ? args.ids.map((x) => String(x ?? '').trim()).filter(Boolean) : []),
        ]
        const uniqueIds = [...new Set(rawIds)].slice(0, 20)
        if (uniqueIds.length === 0) throw new Error('id or ids is required')

        const nodes = []
        for (const nodeId of uniqueIds) {
          if (Object.hasOwn(store.state.facts ?? {}, nodeId)) {
            const fact = store.state.facts[nodeId]
            nodes.push({
              id: fact.id,
              kind: 'fact',
              category: fact.category ?? 'general',
              summary: fact.summary,
              detail: truncate(String(fact.detail ?? ''), 32_000),
              confidence: fact.confidence,
              intent_id: fact.intentId ?? null,
              created_at: fact.createdAt ?? null,
              evidence: (fact.evidenceIds ?? [])
                .map((eid) => store.state.evidence?.[eid])
                .filter(Boolean)
                .map((ev) => ({ id: ev.id, summary: ev.summary, type: ev.type, path: ev.path, sha256: ev.sha256 })),
            })
            continue
          }
          if (Object.hasOwn(store.state.evidence ?? {}, nodeId)) {
            const ev = store.state.evidence[nodeId]
            let payloadText = null
            if (ev.path) {
              try {
                const raw = await readFile(resolveInside(store.dir, ev.path), 'utf8')
                const parsed = parseJson(raw)
                payloadText = truncate(redactSecrets(JSON.stringify(parsed?.payload ?? parsed, null, 2)), 32_000)
              } catch {
                payloadText = null
              }
            }
            nodes.push({
              id: ev.id,
              kind: 'evidence',
              summary: ev.summary,
              type: ev.type,
              intent_id: ev.intentId ?? null,
              path: ev.path ?? null,
              sha256: ev.sha256 ?? null,
              payload: payloadText,
            })
            continue
          }
          if (Object.hasOwn(store.state.intents ?? {}, nodeId)) {
            const intent = store.state.intents[nodeId]
            const yieldedFactIds = Object.values(store.state.facts ?? {})
              .filter((f) => f.intentId === nodeId)
              .map((f) => f.id)
            const yieldedFindingIds = Object.values(store.state.findings ?? {})
              .filter((f) => f.intentId === nodeId)
              .map((f) => f.id)
            nodes.push({
              id: intent.id,
              kind: 'intent',
              summary: intent.summary,
              status: intent.status,
              priority: intent.priority,
              parent_ids: intent.parentIds ?? [],
              attempts: intent.attempts ?? 0,
              result: intent.result ?? null,
              files_read_count: intent.filesReadCount ?? (intent.filesRead?.length ?? 0),
              files_read: intent.filesRead ?? [],
              tool_calls: store.state.stats?.workerToolCalls?.[nodeId] ?? 0,
              yielded_fact_ids: yieldedFactIds,
              yielded_finding_ids: yieldedFindingIds,
              trace: intent.trace ?? [],
            })
            continue
          }
          if (Object.hasOwn(store.state.findings ?? {}, nodeId)) {
            const finding = store.state.findings[nodeId]
            nodes.push({
              id: finding.id,
              kind: 'finding',
              title: finding.title,
              summary: finding.summary,
              status: finding.status,
              severity: finding.severity,
              rating: finding.rating ?? null,
              estimate: finding.estimate ?? null,
              repro: finding.repro ?? '',
              report: finding.report ?? {},
              verification: finding.verification ?? { status: 'unverified' },
              evidence_ids: finding.evidenceIds ?? [],
              fact_ids: finding.factIds ?? [],
              intent_id: finding.intentId ?? null,
              report_artifact: reportDescriptor(finding),
            })
            continue
          }
          const goal = (store.state.goals ?? []).find((g) => g.id === nodeId)
          if (goal) {
            nodes.push({ ...goal, kind: 'goal' })
            continue
          }
          nodes.push({ id: nodeId, kind: 'not_found', error: `node not found: ${nodeId}` })
        }
        return uniqueIds.length === 1 ? { node: nodes[0], nodes } : { nodes }
      },
    },
    list_facts: {
      description: 'Search and paginate all recorded facts (including pinned anchor_facts and facts inside folded cold_branches, newest first) with detail previews. Use node_detail(id) to read a fact\'s full un-truncated detail or underlying evidence payload.',
      parameters: {
        type: 'object',
        properties: {
          q: { type: 'string', description: 'Optional case-insensitive keyword filter matching summary or detail.' },
          intent_id: { type: 'string', description: 'Optional filter by producing intent id.' },
          category: { type: 'string', enum: FACT_CATEGORIES, description: 'Optional filter by fact category (attack_surface, candidate_sink, dead_end, general).' },
          limit: { type: 'integer', minimum: 1, maximum: 100, description: 'Page size (default 20, max 100).' },
          offset: { type: 'integer', minimum: 0, description: 'Zero-based pagination offset (default 0).' },
        },
        additionalProperties: false,
      },
      run: async (args = {}) => {
        const query = String(args.q ?? '').trim().toLowerCase()
        const filterIntent = String(args.intent_id ?? '').trim()
        const filterCategory = typeof args.category === 'string' && args.category.trim() ? args.category.trim().toLowerCase() : ''
        const limit = Math.min(100, Math.max(1, Math.trunc(Number(args.limit ?? 20)) || 20))
        const offset = Math.max(0, Math.trunc(Number(args.offset ?? 0)) || 0)
        const { foldedFactIds } = computeColdGraph(
          store.state,
          service?.coldDebounceRounds !== undefined ? service.coldDebounceRounds : service?.config?.coldDebounceRounds,
        )
        const matched = Object.values(store.state.facts ?? {})
          .filter((fact) => {
            if (filterIntent && fact.intentId !== filterIntent) return false
            if (filterCategory && (fact.category ?? 'general') !== filterCategory) return false
            if (!query) return true
            const hay = `${fact.summary ?? ''}\n${fact.detail ?? ''}`.toLowerCase()
            return hay.includes(query)
          })
          .reverse()
        const slice = matched.slice(offset, offset + limit).map((fact) => ({
          ...compactFactForPlanner(fact, 800),
          ...(foldedFactIds.has(fact.id) ? { folded: true } : {}),
        }))
        return {
          total: matched.length,
          offset,
          limit,
          has_more: offset + slice.length < matched.length,
          facts: slice,
        }
      },
    },
    update_notes: {
      description: 'Persist Planner working memory across rounds (active hypotheses, multi-step chains, dead-ends). Replaces the previous notes.',
      parameters: {
        type: 'object',
        properties: {
          notes: { type: 'string', description: 'Concise Markdown/text notes to retain for subsequent Planner rounds (max 16 KB).' },
        },
        required: ['notes'],
        additionalProperties: false,
      },
      run: async (args) => updatePlannerNotes(store, args.notes),
    },
    list_findings: {
      description: 'List findings with evidence ids, status and independent verification status.',
      parameters: { type: 'object', properties: {}, additionalProperties: false },
      run: async () => ({
        findings: Object.values(store.state.findings).map((finding) => ({
          id: finding.id,
          title: finding.title,
          severity: finding.severity,
          rating: finding.rating ?? null,
          estimate: finding.estimate ?? null,
          status: finding.status,
          verification: finding.verification ?? { status: 'unverified' },
          evidence_ids: finding.evidenceIds,
          fact_ids: finding.factIds ?? [],
          intent_id: finding.intentId,
          report: reportDescriptor(finding),
        })),
      }),
    },
    verify_finding: {
      description: 'Queue an independent clean-context Verifier subagent to reproduce a reported finding, filter false positives, and author the final verified vulnerability report. Findings are verified automatically when reported unless their estimated CVSS is below the console verification threshold (verification status "skipped"); call this explicitly to verify a skipped low-value finding that is a link in a higher-impact chain.',
      parameters: {
        type: 'object',
        properties: {
          finding_id: { type: 'string', description: 'Finding id to independently verify.' },
        },
        required: ['finding_id'],
        additionalProperties: false,
      },
      run: async (args) => service.enqueueVerifier({
        findingId: String(args.finding_id ?? '').trim(),
        signal: runtime.signal,
      }),
    },
    build_environment: {
      description: 'Queue an isolated Docker Environment Builder subagent asynchronously to build and start the target application on 127.0.0.1. Workers can audit source code in parallel while the environment builds.',
      parameters: {
        type: 'object',
        properties: {
          target_path: { type: 'string', description: 'Optional relative subdirectory inside task_dir containing the target project (defaults to ".").' },
          instructions: { type: 'string', description: 'Optional startup hints extracted from README.md (ports, services, env vars, seed steps).' },
        },
        additionalProperties: false,
      },
      run: async (args = {}) => service.enqueueBuilder({
        targetPath: String(args.target_path ?? '.').trim() || '.',
        instructions: String(args.instructions ?? '').trim(),
        signal: runtime.signal,
      }),
    },
    ensure_docker: {
      description: 'Verify that Docker CLI and daemon are running on the host. If the daemon is stopped, attempts to start Docker Desktop/daemon automatically and waits until ready.',
      parameters: { type: 'object', properties: {}, additionalProperties: false },
      run: async () => {
        const status = await ensureDockerReady({
          runCmd: runDocker,
          launchDocker: service?.launchDocker,
          signal: runtime.signal,
          maxWaitMs: service?.config?.dockerStartTimeoutMs ?? 45_000,
          pollMs: service?.config?.dockerPollMs ?? 2000,
        })
        return {
          ...status,
          composeProject,
          taskLabel: taskDockerLabel(store.state.taskId),
        }
      },
    },
    stage_env_files: {
      description: 'Copy files or a project subdirectory from the read-only task_dir into the writable env/ build directory (skips .git/node_modules/.venv).',
      parameters: {
        type: 'object',
        properties: {
          source_path: { type: 'string', description: 'Relative path inside task_dir to copy (defaults to ".").' },
          dest_path: { type: 'string', description: 'Relative destination inside env/ (defaults to "app").' },
        },
        additionalProperties: false,
      },
      run: async (args = {}) => stageTaskSubdir({
        taskRoot,
        envRoot,
        sourceSubdir: args.source_path ?? '.',
        destSubdir: args.dest_path ?? 'app',
        signal: runtime.signal,
      }),
    },
    read_env_file: {
      description: 'Read a UTF-8 file inside the writable env/ build directory. Relative paths only.',
      parameters: {
        type: 'object',
        properties: { path: { type: 'string' } },
        required: ['path'],
        additionalProperties: false,
      },
      run: async (args) => {
        const absolute = resolveInside(envRoot, args.path)
        const buffer = await readFile(absolute)
        if (buffer.length > MAX_READ_BYTES) throw new Error(`file too large (${buffer.length} bytes; max ${MAX_READ_BYTES})`)
        if (buffer.includes(0)) throw new Error('binary file is not readable as text')
        return { path: path.relative(envRoot, absolute), absolutePath: absolute, content: redactSecrets(buffer.toString('utf8')) }
      },
    },
    write_env_file: {
      description: 'Write a UTF-8 file (Dockerfile, docker-compose.yml, .env, init script) inside the writable env/ build directory. Relative paths only.',
      parameters: {
        type: 'object',
        properties: { path: { type: 'string' }, content: { type: 'string' } },
        required: ['path', 'content'],
        additionalProperties: false,
      },
      run: async (args) => {
        if (typeof args.content !== 'string') throw new Error('content must be a string')
        const buffer = Buffer.from(args.content, 'utf8')
        if (buffer.length > MAX_WRITE_BYTES) throw new Error(`content too large (${buffer.length} bytes; max ${MAX_WRITE_BYTES})`)
        const absolute = resolveInside(envRoot, args.path)
        await ensureDir(path.dirname(absolute))
        await writeFile(absolute, buffer)
        return { path: path.relative(envRoot, absolute), absolutePath: absolute, bytes: buffer.length }
      },
    },
    docker_command: {
      description: 'Run a `docker` CLI command (argv without shell) inside env/ with COMPOSE_PROJECT_NAME pre-set to this task\'s isolated project. Supports long image builds up to 600000 ms.',
      parameters: {
        type: 'object',
        properties: {
          args: { type: 'array', minItems: 1, items: { type: 'string' }, description: 'Docker subcommand arguments, e.g. ["compose", "up", "-d", "--build"] or ["compose", "ps"].' },
          cwd: { type: 'string', description: 'Optional relative subdirectory inside env/.' },
          timeout_ms: { type: 'integer', description: 'Optional timeout in ms (default 300000, max 600000).' },
        },
        required: ['args'],
        additionalProperties: false,
      },
      run: async (args) => {
        if (!Array.isArray(args.args) || args.args.length === 0) throw new Error('args must be a non-empty array of docker subcommand arguments')
        if (args.args.some((item) => typeof item !== 'string' || item.length === 0)) throw new Error('docker arguments must be non-empty strings')
        const subArgs = args.args[0] === 'docker' ? args.args.slice(1) : args.args
        if (subArgs.length === 0) throw new Error('docker subcommand is required')
        const cwd = args.cwd ? resolveInside(envRoot, args.cwd) : envRoot
        const timeoutMs = clampBuildTimeout(args.timeout_ms, service?.config?.buildTimeoutMs ?? 300_000)
        await service?.ensureDockerBaseline?.()
        const { argv } = injectDockerLabels(['docker', ...subArgs], { taskId: store.state.taskId })
        service?.markDockerUsed?.()
        return runDocker({ argv, cwd, timeoutMs })
      },
    },
    docker_logs: {
      description: 'Read recent stdout/stderr logs of a Docker container belonging to this task (for verifying blind vulnerability triggers or diagnosing app behavior).',
      parameters: {
        type: 'object',
        properties: {
          container: { type: 'string', description: 'Container name, compose service name (e.g. "web"), or container id from Target environment.' },
          tail: { type: 'integer', minimum: 1, maximum: 1000, description: 'Number of trailing log lines to read (default 200).' },
        },
        required: ['container'],
        additionalProperties: false,
      },
      run: async (args) => {
        const matched = await assertTaskContainer({
          container: args.container,
          taskId: store.state.taskId,
          composeProject,
          runCmd: runDocker,
          signal: runtime.signal,
        })
        const tail = Math.min(1000, Math.max(1, Math.trunc(Number(args.tail ?? 200)) || 200))
        const res = await runDocker({
          argv: ['docker', 'logs', '--tail', String(tail), matched.fullId ?? matched.id],
          timeoutMs: 20_000,
        })
        return {
          container: matched.name,
          service: matched.service,
          code: res.code,
          stdout: redactSecrets(String(res.stdout ?? '')),
          stderr: redactSecrets(String(res.stderr ?? '')),
        }
      },
    },
    docker_exec_inspect: {
      description: 'Run a non-interactive argv inspection command inside a Docker container belonging to this task to verify non-echo side effects (e.g. file creation/deletion or DB state). Never use this to plant fake exploit markers.',
      parameters: {
        type: 'object',
        properties: {
          container: { type: 'string', description: 'Container name, compose service name, or container id belonging to this task.' },
          args: { type: 'array', minItems: 1, items: { type: 'string' }, description: 'Command argv to execute inside the container, e.g. ["ls", "-la", "/tmp"].' },
          workdir: { type: 'string', description: 'Optional working directory inside the container.' },
          timeout_ms: { type: 'integer' },
        },
        required: ['container', 'args'],
        additionalProperties: false,
      },
      run: async (args) => {
        if (!Array.isArray(args.args) || args.args.length === 0 || args.args.some((item) => typeof item !== 'string' || !item)) {
          throw new Error('args must be a non-empty array of strings')
        }
        const matched = await assertTaskContainer({
          container: args.container,
          taskId: store.state.taskId,
          composeProject,
          runCmd: runDocker,
          signal: runtime.signal,
        })
        const execArgv = [
          'docker',
          'exec',
          ...(args.workdir ? ['-w', String(args.workdir)] : []),
          matched.fullId ?? matched.id,
          ...args.args,
        ]
        const res = await runDocker({
          argv: execArgv,
          timeoutMs: clampTimeout(args.timeout_ms, service?.config?.commandTimeoutMs ?? 15_000),
        })
        return {
          container: matched.name,
          service: matched.service,
          ...res,
        }
      },
    },
    submit_environment: {
      description: 'Settle Docker environment provisioning. status="ready" publishes verified 127.0.0.1 endpoints to Planner/Workers/Verifiers; status="blocked" pauses the task and wakes Main when host network/proxy/registry errors or missing Docker prevent pulling/starting; status="failed" records a non-network target build failure.',
      parameters: {
        type: 'object',
        properties: {
          status: { type: 'string', enum: ['ready', 'failed', 'blocked'] },
          endpoints: { type: 'array', items: { type: 'string' }, description: 'Verified loopback URLs (e.g. ["http://127.0.0.1:18080"]), required when status is "ready".' },
          credentials: { type: 'array', items: { type: 'string' }, description: 'Optional default or seeded accounts/tokens for testing.' },
          notes: { type: 'string', description: 'Summary of deployed stack, mapped ports, routes, or failure details.' },
          blocker: { type: 'string', description: 'Host/network blocker description (required when status is "blocked", e.g. image pull failed due to network/proxy).' },
        },
        required: ['status'],
        additionalProperties: false,
      },
      run: async (args) => {
        const status = String(args.status ?? '').trim()
        if (!['ready', 'failed', 'blocked'].includes(status)) {
          throw new Error('status must be ready, failed, or blocked')
        }
        const notes = String(args.notes ?? '').trim()
        if (status === 'ready') {
          const endpoints = validateLoopbackEndpoints(args.endpoints)
          const credentials = Array.isArray(args.credentials)
            ? args.credentials.map((item) => String(item).trim()).filter(Boolean)
            : []
          const containers = await listTaskContainers({
            taskId: store.state.taskId,
            composeProject,
            runCmd: runDocker,
            signal: runtime.signal,
          })
          const envState = await updateEnvironment(store, {
            status: 'ready',
            composeProject,
            endpoints,
            containers: containers.map(({ id, name, service: svc, image, status: cStatus, ports }) => ({
              id,
              name,
              service: svc,
              image,
              status: cStatus,
              ports,
            })),
            credentials,
            notes,
            blocker: null,
          })
          await store.append({ type: 'milestone', payload: { kind: 'environment_ready', endpoints } })
          service.notifyProgress?.()
          return {
            status: envState.status,
            composeProject,
            endpoints: envState.endpoints,
            containersCount: envState.containers.length,
          }
        }
        if (status === 'blocked') {
          const blocker = String(args.blocker ?? notes).trim()
          if (!blocker) throw new Error('blocker is required when status is "blocked"')
          const envState = await updateEnvironment(store, {
            status: 'blocked',
            composeProject,
            blocker,
            notes: notes || blocker,
          })
          await store.append({ type: 'milestone', payload: { kind: 'environment_blocked', blocker } })
          await service.pauseForEnvironment?.(blocker)
          return { status: envState.status, blocker }
        }
        if (!notes) throw new Error('notes are required when status is "failed"')
        const envState = await updateEnvironment(store, {
          status: 'failed',
          composeProject,
          notes,
          blocker: null,
        })
        await store.append({ type: 'milestone', payload: { kind: 'environment_failed', notes } })
        service.notifyProgress?.()
        return { status: envState.status, notes }
      },
    },
    list_task_dir: {
      description: 'List files under the read-only task directory supplied at vulfinder_start. Use this first to locate README.md and task rules. Relative paths only; no execution.',
      parameters: {
        type: 'object',
        properties: { path: { type: 'string', description: 'Directory relative to task_dir; defaults to "."' } },
        additionalProperties: false,
      },
      run: async (args = {}) => {
        const requested = String(args.path ?? '.').trim() || '.'
        const { absolute } = await safeTaskPath(requested)
        const info = await stat(absolute)
        if (!info.isDirectory()) throw new Error(`not a directory: ${requested}`)
        const entries = await readdir(absolute, { withFileTypes: true })
        entries.sort((a, b) => a.name.localeCompare(b.name))
        const limited = entries.slice(0, 200).map((entry) => ({
          name: entry.name,
          type: entry.isDirectory() ? 'dir' : entry.isFile() ? 'file' : entry.isSymbolicLink() ? 'symlink' : 'other',
        }))
        return { path: requested, entries: limited, truncated: entries.length > limited.length }
      },
    },
    read_task_file: {
      description: 'Read a UTF-8 file under the read-only task directory supplied at vulfinder_start. Relative paths only; supports optional 1-indexed start_line/end_line slicing for large source files.',
      parameters: {
        type: 'object',
        properties: {
          path: { type: 'string', description: 'File relative to task_dir' },
          start_line: { type: 'integer', minimum: 1, description: 'Optional 1-indexed starting line (inclusive)' },
          end_line: { type: 'integer', minimum: 1, description: 'Optional 1-indexed ending line (inclusive)' },
          max_bytes: { type: 'integer', description: 'Optional cap; defaults to 200000 bytes' },
        },
        required: ['path'],
        additionalProperties: false,
      },
      run: async (args = {}) => {
        const { absolute, relative } = await safeTaskPath(String(args.path ?? ''))
        const cap = Math.max(1, Math.min(Number(args.max_bytes ?? MAX_READ_BYTES) || MAX_READ_BYTES, MAX_READ_BYTES))
        const hasRange = args.start_line != null || args.end_line != null
        const buffer = await readFile(absolute)
        if (buffer.includes(0)) throw new Error('binary file is not readable as text')
        if (!hasRange) {
          if (buffer.length > cap) throw new Error(`file too large (${buffer.length} bytes; max ${cap}); pass start_line/end_line`)
          return { path: relative, content: redactSecrets(buffer.toString('utf8')), bytes: buffer.length }
        }
        const lines = buffer.toString('utf8').split(/\r?\n/)
        const start = Math.max(1, Math.trunc(Number(args.start_line ?? 1)) || 1)
        const end = Math.min(lines.length, Math.max(start, Math.trunc(Number(args.end_line ?? lines.length)) || lines.length))
        const sliced = lines.slice(start - 1, end).join('\n')
        const slicedBytes = Buffer.byteLength(sliced, 'utf8')
        if (slicedBytes > cap) throw new Error(`selected line range too large (${slicedBytes} bytes; max ${cap})`)
        return {
          path: relative,
          start_line: start,
          end_line: end,
          total_lines: lines.length,
          content: redactSecrets(sliced),
          bytes: slicedBytes,
        }
      },
    },
    grep_task_dir: {
      description: 'Search UTF-8 text files inside the read-only task directory for a substring or regular expression. Skips .git/node_modules/.venv/binary files.',
      parameters: {
        type: 'object',
        properties: {
          pattern: { type: 'string', description: 'Search string or regex pattern' },
          path: { type: 'string', description: 'Optional relative file or subdirectory under task_dir; defaults to "."' },
          regex: { type: 'boolean', description: 'Interpret pattern as a JavaScript regular expression (default false)' },
          ignore_case: { type: 'boolean', description: 'Case-insensitive match (default true)' },
          max_matches: { type: 'integer', minimum: 1, maximum: 200, description: 'Maximum matching lines to return (default 50)' },
        },
        required: ['pattern'],
        additionalProperties: false,
      },
      run: async (args = {}) => {
        const pattern = String(args.pattern ?? '')
        if (!pattern) throw new Error('pattern is required')
        const requested = String(args.path ?? '.').trim() || '.'
        const { absolute } = await safeTaskPath(requested)
        const realRoot = await realpath(taskRoot)
        const ignoreCase = args.ignore_case !== false
        const useRegex = Boolean(args.regex)
        const maxMatches = Math.min(200, Math.max(1, Math.trunc(Number(args.max_matches ?? 50)) || 50))
        let matcher
        if (useRegex) {
          matcher = new RegExp(pattern, ignoreCase ? 'i' : '')
        } else {
          const needle = ignoreCase ? pattern.toLowerCase() : pattern
          matcher = { test: (line) => (ignoreCase ? line.toLowerCase() : line).includes(needle) }
        }
        const matches = []
        let filesSearched = 0
        let truncated = false
        const queue = [absolute]
        while (queue.length > 0 && matches.length < maxMatches && filesSearched < MAX_GREP_FILES) {
          throwIfAborted(runtime.signal)
          const current = queue.shift()
          let currentReal
          try { currentReal = await realpath(current) } catch { continue }
          const relFromRoot = path.relative(realRoot, currentReal)
          if (relFromRoot.startsWith('..') || path.isAbsolute(relFromRoot)) continue
          let info
          try { info = await stat(currentReal) } catch { continue }
          if (info.isDirectory()) {
            let entries
            try { entries = await readdir(currentReal, { withFileTypes: true }) } catch { continue }
            entries.sort((a, b) => a.name.localeCompare(b.name))
            for (const entry of entries) {
              if (entry.isDirectory() && GREP_SKIP_DIRS.has(entry.name)) continue
              queue.push(path.join(currentReal, entry.name))
            }
            continue
          }
          if (!info.isFile() || info.size > MAX_GREP_FILE_BYTES) continue
          filesSearched += 1
          let buf
          try { buf = await readFile(currentReal) } catch { continue }
          if (buf.includes(0)) continue
          const lines = buf.toString('utf8').split(/\r?\n/)
          const displayFile = relFromRoot.split(path.sep).join('/')
          for (let index = 0; index < lines.length; index += 1) {
            if (!matcher.test(lines[index])) continue
            matches.push({
              file: displayFile,
              line: index + 1,
              text: truncate(redactSecrets(lines[index]), 300),
            })
            if (matches.length >= maxMatches) {
              truncated = true
              break
            }
          }
        }
        if (queue.length > 0 && filesSearched >= MAX_GREP_FILES) truncated = true
        return { path: requested, pattern, matches, truncated, filesSearched }
      },
    },
    add_intent: {
      description: 'Add one or more concrete intents. Each intent needs summary, optional parent_ids (facts/findings only), and priority. Workers can install and use tools directly via run_command.',
      parameters: {
        type: 'object',
        properties: {
          intents: {
            type: 'array',
            minItems: 1,
            items: {
              type: 'object',
              properties: {
                summary: { type: 'string' },
                parent_ids: { type: 'array', items: { type: 'string' } },
                priority: { type: 'integer' },
              },
              required: ['summary'],
            },
          },
        },
        required: ['intents'],
      },
      run: async (args) => {
        const intents = Array.isArray(args.intents) ? args.intents : []
        if (intents.length === 0) throw new Error('intents must contain at least one item')
        const results = []
        for (const item of intents) {
          const result = await addIntent(store, item, 'planner')
          results.push({ id: result.intent.id, status: result.intent.status, deduped: result.deduped })
        }
        await store.append({ type: 'milestone', payload: { kind: 'plan_ready', intents: results } })
        return { intents: results }
      },
    },
    prove_goal: {
      description: 'Mark a goal met and end the task. Call only after all verifications settle AND either the specific narrow target requested by the user is proven or you have synthesized cross-intent clues across completed intents/facts/findings, traced all external/unauthenticated entrypoints thoroughly, and genuinely exhausted high-value attack surfaces and chains. Do not call merely because the current wave of intents finished.',
      parameters: {
        type: 'object',
        properties: {
          goal_id: { type: 'string' },
          evidence_id: { type: 'string' },
          reason: { type: 'string' },
        },
        required: ['goal_id', 'evidence_id', 'reason'],
      },
      run: async (args) => {
        const findings = Object.values(store.state.findings ?? {})
        const unverified = findings.filter((f) => (f.verification?.status ?? 'unverified') === 'unverified')
        if (unverified.length > 0 && service?.runtime && typeof service.enqueueVerifier === 'function') {
          for (const item of unverified) {
            await service.enqueueVerifier({ findingId: item.id, auto: true, signal: runtime.signal })
          }
        }
        const verifying = Object.values(store.state.findings ?? {}).filter((f) => f.verification?.status === 'verifying')
        if (verifying.length > 0) {
          const ids = verifying.map((f) => f.id)
          throw new Error(
            `cannot prove_goal while ${ids.length} finding(s) are still awaiting independent Verifier rating (${ids.join(', ')}); wait for all Verifiers to settle before calling prove_goal`,
          )
        }
        return proveGoal(store, {
          goalId: args.goal_id,
          evidenceId: args.evidence_id,
          reason: args.reason,
        })
      },
    },
    get_intent: {
      description: 'Return the current intent, task context, and upstream parent facts/findings.',
      parameters: { type: 'object', properties: {}, additionalProperties: false },
      run: async () => {
        const intent = store.state.intents[intentId]
        if (!intent) throw new Error(`intent not found: ${intentId}`)
        const parents = (intent.parentIds ?? [])
          .map((id) => {
            if (store.state.facts[id]) return store.state.facts[id]
            const finding = store.state.findings[id]
            if (!finding) return null
            const { reportMarkdown: _omitted, ...rest } = finding
            return rest
          })
          .filter(Boolean)
        return {
          intent,
          parents,
          task: {
            goal: store.state.goal,
            taskDir: store.state.taskDir ?? null,
            scope: store.state.scope,
            constraints: store.state.constraints,
          },
        }
      },
    },
    read_file: {
      description: 'Read a UTF-8 file under this task workspace. Relative paths only.',
      parameters: {
        type: 'object',
        properties: { path: { type: 'string' } },
        required: ['path'],
      },
      run: async (args) => {
        const absolute = resolveInside(workspaceRoot, args.path)
        const buffer = await readFile(absolute)
        if (buffer.length > MAX_READ_BYTES) throw new Error(`file too large (${buffer.length} bytes; max ${MAX_READ_BYTES})`)
        if (buffer.includes(0)) throw new Error('binary file is not readable as text')
        return { path: path.relative(store.dir, absolute), absolutePath: absolute, content: redactSecrets(buffer.toString('utf8')) }
      },
    },
    write_file: {
      description: 'Write a UTF-8 file (e.g. helper or PoC script) under this task workspace. Relative paths only; parent directories are created. Returns both relative `path` and `absolutePath`.',
      parameters: {
        type: 'object',
        properties: { path: { type: 'string' }, content: { type: 'string' } },
        required: ['path', 'content'],
      },
      run: async (args) => {
        if (typeof args.content !== 'string') throw new Error('content must be a string')
        const buffer = Buffer.from(args.content, 'utf8')
        if (buffer.length > MAX_WRITE_BYTES) throw new Error(`content too large (${buffer.length} bytes; max ${MAX_WRITE_BYTES})`)
        const absolute = resolveInside(workspaceRoot, args.path)
        await ensureDir(path.dirname(absolute))
        await writeFile(absolute, buffer)
        return { path: path.relative(store.dir, absolute), absolutePath: absolute, bytes: buffer.length }
      },
    },
    run_command: {
      description: 'Run an argv command (no shell) with a workspace cwd, timeout, output cap and cancellation. Executable names are not allowlisted.',
      parameters: {
        type: 'object',
        properties: {
          args: { type: 'array', minItems: 1, items: { type: 'string' } },
          cwd: { type: 'string' },
          timeout_ms: { type: 'integer' },
        },
        required: ['args'],
      },
      run: async (args) => {
        if (!Array.isArray(args.args) || args.args.length === 0) throw new Error('args must be a non-empty argv array')
        if (args.args.some((item) => typeof item !== 'string' || item.length === 0)) throw new Error('argv entries must be non-empty strings')
        const cwd = args.cwd ? resolveInside(workspaceRoot, args.cwd) : workspaceRoot
        await ensureDir(cwd)
        await service?.ensureDockerBaseline?.()
        service?.markCommandUsed?.()
        const ownerId = runtime.role === 'worker' ? intentId : runtime.role === 'verifier' ? findingId : null
        const { argv, touchedDocker } = injectDockerLabels(args.args, { taskId: store.state.taskId, ownerId })
        const timeoutMs = clampTimeout(args.timeout_ms, service.config.commandTimeoutMs)
        const storageProc = taskStorageEnv(store)
        const env = {
          ...storageProc.env,
          VULFINDER_TASK: store.state.taskId,
          VULFINDER_INTENT: String(intentId ?? ''),
          VULFINDER_OWNER: String(ownerId ?? ''),
          VULFINDER_SCOPE: JSON.stringify(store.state.scope ?? []),
          VULFINDER_WORKSPACE: cwd,
          COMPOSE_PROJECT_NAME: composeProject,
          DOCKER_SCAN_SUGGEST: 'false',
        }
        if (touchedDocker) {
          service?.markDockerUsed?.(ownerId)
          if (typeof service?.dockerRunner === 'function') {
            return service.dockerRunner({ argv, cwd, timeoutMs, env, signal: runtime.signal })
          }
        }
        return runArgv({
          argv,
          cwd,
          signal: runtime.signal,
          timeoutMs,
          env,
          tmpDir: storageProc.tmpDir,
        })
      },
    },
    http_request: {
      description: 'HTTP(S) request to an in-scope host. Redirects are checked against scope on every hop; set follow_redirects=false to inspect 3xx Location/Set-Cookie headers directly, or pass body_base64 for binary payloads.',
      parameters: {
        type: 'object',
        properties: {
          url: { type: 'string' },
          method: { type: 'string' },
          headers: { type: 'object', additionalProperties: { type: 'string' } },
          body: { type: 'string' },
          body_base64: { type: 'string', description: 'Optional base64-encoded binary request body (mutually exclusive with body).' },
          follow_redirects: { type: 'boolean', description: 'Whether to follow 3xx redirects up to 5 hops (default true). Set false to stop at the first 3xx response.' },
          timeout_ms: { type: 'integer' },
        },
        required: ['url'],
      },
      run: async (args) => {
        const baseScope = Array.isArray(store.state.scope) ? store.state.scope : []
        const allowLoopback = runtime.role === 'builder'
          || (store.state.environment?.status === 'ready' && (store.state.environment.endpoints?.length ?? 0) > 0)
        const scope = allowLoopback ? [...new Set([...baseScope, '127.0.0.1', 'localhost'])] : baseScope
        return httpRequest({
          url: args.url,
          method: args.method ?? 'GET',
          headers: isPlainObject(args.headers) ? args.headers : {},
          body: args.body,
          bodyBase64: args.body_base64,
          followRedirects: args.follow_redirects !== false,
          scope,
          signal: runtime.signal,
          timeoutMs: clampTimeout(args.timeout_ms, service.config.httpTimeoutMs),
        })
      },
    },
    record_evidence: {
      description: 'Persist a JSON evidence artifact in this task and return its evidence id and sha256.',
      parameters: {
        type: 'object',
        properties: {
          summary: { type: 'string' },
          kind: { type: 'string' },
          content: {},
          filename: { type: 'string' },
        },
        required: ['summary', 'content'],
      },
      run: async (args) => {
        const summary = String(args.summary ?? '').trim()
        if (!summary) throw new Error('summary is required')
        const id = newId('evidence')
        const payload = isPlainObject(args.content) || Array.isArray(args.content)
          ? args.content
          : { value: String(args.content) }
        const record = {
          id,
          summary,
          kind: String(args.kind ?? 'observation'),
          taskId: store.state.taskId,
          intentId,
          capturedAt: new Date().toISOString(),
          filename: sanitizeFilename(args.filename),
          payload,
        }
        const text = redactSecrets(JSON.stringify(record, null, 2))
        const digest = sha256(text)
        // Content-addressed path: a later record can never overwrite an earlier
        // artifact, and the path itself is verifiable against the recorded hash.
        let relative = path.join('artifacts', 'evidence', `${digest}.json`)
        let absolute = resolveInside(store.dir, relative)
        await ensureDir(path.dirname(absolute))
        try {
          await writeFile(absolute, text, { encoding: 'utf8', flag: 'wx' })
        } catch (error) {
          if (error?.code !== 'EEXIST') throw error
          relative = path.join('artifacts', 'evidence', `${digest}-${id}.json`)
          absolute = resolveInside(store.dir, relative)
          await writeFile(absolute, text, { encoding: 'utf8', flag: 'wx' })
        }
        const node = await addEvidence(store, {
          id,
          summary,
          type: record.kind,
          path: relative,
          sha256: digest,
          intentId,
        })
        return { id: node.id, path: node.path, absolutePath: absolute, sha256: node.sha256 }
      },
    },
    add_fact: {
      description: 'Record an observed fact incrementally as soon as you establish it. Tag global route tables/auth middleware rules as category="attack_surface" and un-unlocked high-impact sinks/primitives as category="candidate_sink" so they stay permanently pinned across Planner rounds; tag confirmed closed paths as category="dead_end".',
      parameters: {
        type: 'object',
        properties: {
          summary: { type: 'string' },
          detail: { type: 'string' },
          category: {
            type: 'string',
            enum: FACT_CATEGORIES,
            description: 'Optional semantic role: "attack_surface" (pinned route/auth boundary map), "candidate_sink" (pinned high-impact sink or primitive awaiting an auth-bypass/chain), "dead_end" (confirmed closed avenue eligible for cold folding), or "general" (default).',
          },
          confidence: { type: 'string', enum: ['observed', 'inferred'] },
          evidence_ids: { type: 'array', items: { type: 'string' } },
        },
        required: ['summary'],
      },
      run: async (args) => addFact(store, args, intentId),
    },
    report_finding: {
      description: 'Report a candidate or confirmed vulnerability finding with supporting evidence_ids, fact_ids, repro steps, and optional structured metadata in report (including poc_path if a PoC file was saved). Automatically deduplicates matching findings. report_markdown is optional during discovery (an independent Verifier authors the final verified report); if provided inline, it is strictly validated.',
      parameters: {
        type: 'object',
        properties: {
          title: { type: 'string' },
          summary: { type: 'string' },
          status: { type: 'string', enum: ['confirmed', 'suspected'] },
          evidence_ids: { type: 'array', items: { type: 'string' } },
          fact_ids: { type: 'array', items: { type: 'string' }, description: 'Existing facts that support this finding. Record them with add_fact first.' },
          repro: { type: 'string' },
          cvss_estimate: { type: 'string', description: 'Your quick, unverified CVSS:3.1 base vector estimate for this finding (all eight metrics, e.g. CVSS:3.1/AV:N/AC:L/PR:L/UI:N/S:U/C:H/I:N/A:N). The server computes the score only to decide whether an independent Verifier is worth spending; it is NOT the final rating. Estimate honestly from the realistic prerequisites and impact — never inflate to force verification or deflate to hide a real issue.' },
          report: findingReportSchema,
          report_markdown: { type: 'string', description: reportMarkdownDescription('optional') },
        },
        required: ['title', 'evidence_ids'],
      },
      run: async (args) => {
        const finding = await addFinding(store, args, intentId)
        if (!finding.deduped) {
          await store.append({ type: 'milestone', payload: { kind: 'finding', findingId: finding.id, title: finding.title } })
          service.notifyProgress?.()
        }
        return findingReceipt(finding)
      },
    },
    submit_verification: {
      description: 'Settle independent verification for a finding. verdict="verified" requires verification evidence_ids, non-empty repro, and the complete 7-section vulnerability report in report_markdown (unless an agent-authored report already exists); verdict="rejected" or "inconclusive" requires notes.',
      parameters: {
        type: 'object',
        properties: {
          verdict: { type: 'string', enum: ['verified', 'rejected', 'inconclusive'] },
          cvss_vector: { type: 'string', description: 'CVSS:3.1 base vector (AV, AC, PR, UI, S, C, I, A). Required for verdict="verified" unless exclusion_reason="public_poc" is set. The server computes the score and severity.' },
          exclusion_reason: { type: 'string', enum: ratingExclusions, description: 'Mark as not counted and explain the basis in notes. Mutually exclusive with cvss_vector. For verdict="verified", only public_poc is allowed (only when backed by task evidence, never memory); disallowed for verdict="inconclusive".' },
          notes: { type: 'string', description: 'Chinese verification summary: for verified, summarize confirmed impact and CVSS rationale; for rejected, state clear rejection reasons and observed disconfirming behavior; for inconclusive, state the blocker.' },
          assessment: { type: 'string', description: 'Independent Chinese evaluation of exploit prerequisites and overall practical risk (rendered under ## 利用前提与综合评价 in # 验证报告): explicitly judge whether the prerequisites are harsh (unauthenticated vs. low/high privilege, default vs. non-default config, remote vs. local, user interaction, pre-existing secrets) and weigh them together with actual vulnerability impact.' },
          evidence_ids: { type: 'array', items: { type: 'string' }, description: 'Fresh evidence ids recorded during verification (required when verdict is "verified").' },
          repro: { type: 'string', description: 'Step-by-step Chinese reproduction procedure with commands/requests and observed output (required when verdict is "verified"; rendered in # 验证报告).' },
          report: findingReportSchema,
          report_markdown: { type: 'string', description: reportMarkdownDescription('verified') },
        },
        required: ['verdict', 'notes'],
      },
      run: async (args) => {
        const targetFindingId = findingId ?? String(args.finding_id ?? '').trim()
        if (!targetFindingId) throw new Error('finding_id is required for submit_verification')
        const updated = await updateFindingVerification(store, targetFindingId, args)
        await store.append({
          type: 'milestone',
          payload: { kind: 'finding_verified', findingId: updated.id, verdict: updated.verification?.status },
        })
        if (!service?.verifierJobs?.has?.(updated.id)) {
          service?.notifyProgress?.()
        }
        return findingReceipt(updated)
      },
    },
    finish: {
      description: 'Settle this intent. status=done requires a concrete summary; status=failed requires the blocker.',
      parameters: {
        type: 'object',
        properties: {
          status: { type: 'string', enum: ['done', 'failed'] },
          summary: { type: 'string' },
        },
        required: ['status', 'summary'],
      },
      run: async (args) => {
        const status = args.status === 'failed' ? 'failed' : 'done'
        const summary = String(args.summary ?? '').trim()
        if (!summary) throw new Error('finish summary is required')
        const current = store.state.intents[intentId]
        if (!current) throw new Error(`intent not found: ${intentId}`)
        if (['done', 'failed', 'cancelled'].includes(current.status)) {
          throw new Error(`intent already settled as ${current.status}`)
        }
        await patchIntent(store, intentId, {
          status,
          result: summary,
          settledBy: 'worker',
        })
        await store.append({ type: 'milestone', payload: { kind: 'intent_settled', intentId, status } })
        return { intentId, status }
      },
    },
  }
}

/**
 * Keep child-process temp files and package caches under the active Vulfinder
 * storage root (instead of the OS system drive / %TEMP% / AppData).
 */
export function taskStorageEnv(store) {
  if (!store?.dir) return { tmpDir: null, cacheRoot: null, env: {} }
  const taskDir = path.resolve(store.dir)
  const tmpDir = path.join(taskDir, 'artifacts', 'tmp')
  const cacheRoot = store.root
    ? path.join(path.resolve(store.root), '.vulfinder-cache')
    : path.join(taskDir, 'artifacts', 'cache')
  mkdirSync(tmpDir, { recursive: true })
  mkdirSync(cacheRoot, { recursive: true })
  return {
    tmpDir,
    cacheRoot,
    env: {
      TMP: tmpDir,
      TEMP: tmpDir,
      TMPDIR: tmpDir,
      XDG_CACHE_HOME: path.join(cacheRoot, 'xdg'),
      npm_config_cache: path.join(cacheRoot, 'npm'),
      PIP_CACHE_DIR: path.join(cacheRoot, 'pip'),
      UV_CACHE_DIR: path.join(cacheRoot, 'uv'),
      GOCACHE: path.join(cacheRoot, 'go-build'),
      GOMODCACHE: path.join(cacheRoot, 'go-mod'),
      PYTHONDONTWRITEBYTECODE: '1',
    },
  }
}

function defaultScratchDir(cwd) {
  const resolvedCwd = path.resolve(cwd)
  const resolvedTmp = path.resolve(os.tmpdir())
  const relToTmp = path.relative(resolvedTmp, resolvedCwd)
  if (relToTmp === '' || (!relToTmp.startsWith('..') && !path.isAbsolute(relToTmp))) {
    return path.join(resolvedTmp, 'vulfinder-tmp')
  }
  return path.join(path.dirname(resolvedCwd), 'artifacts', 'tmp')
}

function mergeProcessEnv(baseEnv, overrides) {
  if (!overrides || typeof overrides !== 'object') return { ...baseEnv }
  if (process.platform !== 'win32') return { ...baseEnv, ...overrides }
  const merged = { ...baseEnv }
  const lowerToKey = new Map()
  for (const key of Object.keys(merged)) {
    lowerToKey.set(key.toLowerCase(), key)
  }
  for (const [key, value] of Object.entries(overrides)) {
    const existing = lowerToKey.get(key.toLowerCase())
    if (existing && existing !== key) delete merged[existing]
    merged[key] = value
    lowerToKey.set(key.toLowerCase(), key)
  }
  return merged
}

export async function runArgv({ argv, cwd, signal, timeoutMs, env, tmpDir = null }) {
  if (signal?.aborted) throw abortError('run_command aborted')
  const scratch = tmpDir ?? defaultScratchDir(cwd)
  mkdirSync(scratch, { recursive: true })
  const token = `${process.pid}-${Date.now()}-${Math.random().toString(16).slice(2)}`
  const outPath = path.join(scratch, `cmd-${token}.out`)
  const errPath = path.join(scratch, `cmd-${token}.err`)
  let outFd
  let errFd
  try {
    outFd = openSync(outPath, 'w')
    errFd = openSync(errPath, 'w')
  } catch (error) {
    closeFd(outFd)
    closeFd(errFd)
    throw error
  }

  return new Promise((resolve, reject) => {
    let child
    try {
      child = spawn(argv[0], argv.slice(1), {
        cwd,
        env: mergeProcessEnv(process.env, env),
        // File descriptors (not pipes) keep stdout capture working in confined
        // runtimes that reject piped child stdio.
        stdio: ['ignore', outFd, errFd],
        windowsHide: true,
      })
    } catch (error) {
      cleanup()
      reject(error)
      return
    }
    let timedOut = false
    let settled = false
    let abortErrorValue = null
    let abortFallback = null
    const timer = setTimeout(() => {
      timedOut = true
      terminate(child)
    }, timeoutMs)
    const onAbort = () => {
      abortErrorValue = abortError('run_command aborted')
      terminate(child)
      // Wait briefly for the process to release its cwd/file handles; rejecting
      // immediately leaves rmdir/cleanup races on Windows.
      abortFallback = setTimeout(() => fail(abortErrorValue), 3000)
      abortFallback.unref?.()
    }
    signal?.addEventListener('abort', onAbort, { once: true })
    if (signal?.aborted) onAbort()
    child.on('error', (error) => fail(error))

    function cleanup() {
      clearTimeout(timer)
      if (abortFallback) clearTimeout(abortFallback)
      signal?.removeEventListener('abort', onAbort)
      closeFd(outFd)
      closeFd(errFd)
    }
    function finish(code, killSignal) {
      if (settled) return
      settled = true
      cleanup()
      const stdout = readCapped(outPath)
      const stderr = readCapped(errPath)
      removeQuietly(outPath)
      removeQuietly(errPath)
      resolve({
        code: code ?? null,
        signal: timedOut ? 'timeout' : killSignal !== null ? 'killed' : null,
        stdout: truncate(redactSecrets(stdout.text), MAX_OUTPUT_BYTES),
        stderr: truncate(redactSecrets(stderr.text), MAX_OUTPUT_BYTES),
        truncated: stdout.truncated || stderr.truncated,
        timedOut,
      })
    }
    function fail(error) {
      if (settled) return
      settled = true
      cleanup()
      removeQuietly(outPath)
      removeQuietly(errPath)
      reject(error)
    }
    child.on('close', (code, killSignal) => {
      if (abortErrorValue) {
        fail(abortErrorValue)
        return
      }
      finish(code, killSignal)
    })
  })
}

function readCapped(file) {
  try {
    const buffer = readFileSync(file)
    return {
      text: buffer.subarray(0, MAX_OUTPUT_BYTES).toString('utf8'),
      truncated: buffer.length > MAX_OUTPUT_BYTES,
    }
  } catch {
    return { text: '', truncated: false }
  }
}

function closeFd(fd) {
  if (fd === undefined) return
  try {
    closeSync(fd)
  } catch {
    // Already closed.
  }
}

function removeQuietly(file) {
  try {
    unlinkSync(file)
  } catch {
    // Best-effort cleanup.
  }
}

function terminate(child) {
  if (!child) return
  try {
    child.kill('SIGTERM')
  } catch {
    // Already gone.
  }
  try {
    if (process.platform === 'win32' && child.pid) {
      spawn('taskkill', ['/PID', String(child.pid), '/T', '/F'], { stdio: 'ignore', windowsHide: true })
    } else {
      setTimeout(() => child.kill('SIGKILL'), 1000).unref?.()
    }
  } catch {
    // Best-effort termination; the timeout/abort path still rejects.
  }
}

async function httpRequest({ url, method, headers, body, bodyBase64, followRedirects = true, scope, signal, timeoutMs }) {
  if (body !== undefined && bodyBase64 !== undefined) {
    throw new Error('http_request accepts either body or body_base64, not both')
  }
  let requestBody
  if (bodyBase64 !== undefined) {
    if (typeof bodyBase64 !== 'string') throw new Error('body_base64 must be a base64 string')
    const cleaned = bodyBase64.replace(/\s+/g, '')
    if (cleaned.length > 0 && !/^(?:[A-Za-z0-9+/]{4})*(?:[A-Za-z0-9+/]{2}==|[A-Za-z0-9+/]{3}=)?$/.test(cleaned)) {
      throw new Error('body_base64 is not valid base64')
    }
    const decoded = Buffer.from(cleaned, 'base64')
    if (decoded.length > MAX_WRITE_BYTES) {
      throw new Error(`decoded body_base64 too large (${decoded.length} bytes; max ${MAX_WRITE_BYTES})`)
    }
    requestBody = decoded
  } else if (body !== undefined) {
    requestBody = String(body)
  }

  let current = new URL(url)
  assertInScope(current, scope)
  const controller = new AbortController()
  const onAbort = () => controller.abort()
  signal?.addEventListener('abort', onAbort, { once: true })
  const timer = setTimeout(() => controller.abort(), timeoutMs)
  const redirects = []
  try {
    for (let hop = 0; hop <= 5; hop += 1) {
      throwIfAborted(signal)
      const response = await fetch(current, {
        method: String(method).toUpperCase(),
        headers,
        body: requestBody,
        redirect: 'manual',
        signal: controller.signal,
      })
      const setCookie = typeof response.headers.getSetCookie === 'function'
        ? response.headers.getSetCookie().map((item) => redactSecrets(item))
        : []
      if (response.status >= 300 && response.status < 400 && followRedirects) {
        const location = response.headers.get('location')
        if (!location) throw new Error(`redirect ${response.status} without location`)
        redirects.push({
          status: response.status,
          url: current.toString(),
          location,
          ...(setCookie.length ? { set_cookie: setCookie } : {}),
        })
        current = new URL(location, current)
        assertInScope(current, scope)
        continue
      }
      const raw = Buffer.from(await response.arrayBuffer())
      const text = raw.subarray(0, MAX_HTTP_BYTES).toString('utf8')
      return {
        status: response.status,
        url: current.toString(),
        headers: Object.fromEntries(response.headers.entries()),
        ...(setCookie.length ? { set_cookie: setCookie } : {}),
        ...(redirects.length ? { redirects } : {}),
        body: redactSecrets(text),
        truncated: raw.length > MAX_HTTP_BYTES,
      }
    }
    throw new Error('too many redirects')
  } catch (error) {
    if (isAbortError(error) && signal?.aborted) throw abortError('http_request aborted')
    if (isAbortError(error)) throw new Error(`http_request timed out after ${timeoutMs}ms`)
    throw error
  } finally {
    clearTimeout(timer)
    signal?.removeEventListener('abort', onAbort)
  }
}

export function assertInScope(url, scope) {
  if (!Array.isArray(scope) || scope.length === 0) throw new Error('task has no scope')
  const host = url.hostname.toLowerCase()
  const allowed = scope.some((target) => {
    const raw = String(target).toLowerCase().trim()
    if (!raw) return false
    let value = raw
    try {
      const parsed = new URL(raw)
      value = parsed.hostname.toLowerCase()
    } catch {
      // A bare host or suffix is also accepted for host-level scope checks.
    }
    if (value === host) return true
    if (value.startsWith('*.')) return host.endsWith(value.slice(1))
    return host.endsWith(`.${value}`)
  })
  if (!allowed) throw new Error(`out of scope host: ${host}`)
}

function parseToolArgs(raw) {
  if (isPlainObject(raw)) return raw
  if (typeof raw !== 'string' || raw.trim() === '') return {}
  const parsed = parseJson(raw)
  if (!isPlainObject(parsed)) throw new Error('tool arguments must be a JSON object')
  return parsed
}

function summarizeArgs(name, args) {
  if (name === 'read_task_file') return { path: args.path, ...(args.start_line != null ? { start_line: args.start_line } : {}), ...(args.end_line != null ? { end_line: args.end_line } : {}) }
  if (name === 'list_task_dir') return { path: args.path ?? '.' }
  if (name === 'grep_task_dir') return { pattern: truncate(String(args.pattern ?? ''), 80), path: args.path ?? '.' }
  if (name === 'write_file') return { path: args.path, bytes: String(args.content ?? '').length }
  if (name === 'record_evidence') return { summary: truncate(String(args.summary ?? ''), 120), kind: args.kind }
  if (name === 'run_command') return { argv: (args.args ?? []).slice(0, 8) }
  if (name === 'http_request') return { method: args.method, url: truncate(String(args.url ?? ''), 200), ...(args.follow_redirects === false ? { follow_redirects: false } : {}) }
  if (name === 'docker_logs') return { container: args.container, ...(args.tail != null ? { tail: args.tail } : {}) }
  if (name === 'add_intent') return { count: Array.isArray(args.intents) ? args.intents.length : 0 }
  return truncate(JSON.stringify(args), 300)
}

function clampTimeout(value, fallback) {
  const number = Number(value)
  if (!Number.isFinite(number) || number <= 0) return fallback
  return Math.min(Math.max(1000, Math.floor(number)), 120_000)
}

function clampBuildTimeout(value, fallback) {
  const number = Number(value)
  if (!Number.isFinite(number) || number <= 0) return fallback
  return Math.min(Math.max(5000, Math.floor(number)), 600_000)
}

function findingReceipt(finding) {
  const reportArtifact = reportDescriptor(finding)
  return {
    id: finding.id,
    title: finding.title,
    severity: finding.severity,
    rating: finding.rating ?? null,
    estimate: finding.estimate ?? null,
    status: finding.status,
    deduped: Boolean(finding.deduped),
    evidenceIds: finding.evidenceIds ?? [],
    factIds: finding.factIds ?? [],
    verification: {
      status: finding.verification?.status ?? 'unverified',
      verifiedAt: finding.verification?.verifiedAt ?? null,
    },
    reportPath: reportArtifact.path,
    reportArtifact,
  }
}

function sanitizeFilename(value) {
  if (typeof value !== 'string' || value.trim() === '') return null
  const base = path.basename(value).replace(/[^a-zA-Z0-9._-]/g, '_')
  return base.endsWith('.json') ? base : `${base}.json`
}
