import { promises as fs } from 'node:fs'
import path from 'node:path'
import { ensureFindingReport, ensureVerificationReport, hasVerificationReport } from './finding-reports.mjs'
import { composeProjectFor } from './env-docker.mjs'
import { normalizeWorkerLimit } from './worker-limits.mjs'
import { normalizeRoleModels } from './role-models.mjs'
import { normalizeVerifyMinScore } from './verify-threshold.mjs'
import { normalizeRuntimePolicy } from './runtime-policy.mjs'
import {
  abortError,
  atomicWriteJson,
  ensureDir,
  isAbortError,
  newId,
  nowIso,
  parseJson,
  sleep,
  throwIfAborted,
} from './util.mjs'

function baseState(task) {
  return {
    version: 1,
    taskId: task.taskId,
    title: task.title ?? null,
    goal: task.goal,
    taskDir: task.taskDir ?? null,
    workerLimit: normalizeWorkerLimit(task.workerLimit),
    scope: task.scope,
    constraints: task.constraints ?? [],
    model: task.model ?? null,
    roleModels: normalizeRoleModels(task.roleModels),
    verifyMinScore: normalizeVerifyMinScore(task.verifyMinScore),
    runtimePolicy: normalizeRuntimePolicy(task.runtimePolicy),
    status: 'running',
    reason: null,
    owner: null,
    createdAt: task.createdAt ?? nowIso(),
    updatedAt: nowIso(),
    seq: 0,
    goalMet: false,
    goals: [],
    intents: {},
    facts: {},
    findings: {},
    evidence: {},
    environment: {
      status: 'idle',
      composeProject: composeProjectFor(task.taskId),
      targetSubdir: null,
      instructions: null,
      endpoints: [],
      containers: [],
      credentials: [],
      notes: '',
      blocker: null,
      updatedAt: null,
    },
    edges: [],
    milestones: [],
    hints: [],
    plannerNotes: '',
    plannerNotesUpdatedAt: null,
    lastPlannerSummary: '',
    mainSessionId: task.mainSessionId ?? null,
    plannerSessionId: null,
    plannerSessionMeta: null,
    archived: Boolean(task.archived),
    archivedAt: task.archivedAt ?? null,
    archiveMeta: task.archiveMeta ?? null,
    usage: { calls: 0, inputTokens: 0, outputTokens: 0 },
    stats: { plannerRounds: 0, workerRuns: 0, toolCalls: 0, plannerToolCalls: 0, workerToolCalls: {} },
  }
}

const DEFERRED_SNAPSHOT_EVENTS = new Set(['tool_call', 'stats_added', 'model_used'])
const META_EVENTS = new Set(['task_created', 'task_patch', 'goal_met', 'goal_added'])

function addEdge(state, src, dst, rel) {
  if (!src || !dst || src === dst) return
  if (!Array.isArray(state.edges)) state.edges = []
  if (state.edges.some((edge) => edge.src === src && edge.dst === dst && edge.rel === rel)) return
  state.edges.push({ src, dst, rel })
}

function serializeSnapshot(state) {
  const findings = {}
  for (const [id, finding] of Object.entries(state.findings ?? {})) {
    if (!finding || typeof finding !== 'object') continue
    const { reportMarkdown, ...rest } = finding
    findings[id] = reportMarkdown
      ? { ...rest, hasAgentReport: true }
      : { ...rest }
  }
  return JSON.parse(JSON.stringify({ ...state, findings }))
}

function taskMetaFromState(state) {
  return {
    taskId: state.taskId,
    title: state.title ?? null,
    mainSessionId: state.mainSessionId ?? null,
    status: state.status,
    reason: state.reason ?? null,
    goal: state.goal,
    goalMet: Boolean(state.goalMet),
    archived: Boolean(state.archived),
    archivedAt: state.archivedAt ?? null,
    updatedAt: state.updatedAt,
  }
}

export function applyEvent(state, event) {
  const payload = event.payload ?? {}
  state.seq = event.seq
  state.updatedAt = event.at
  switch (event.type) {
    case 'task_created': {
      const { seq: _seq, ...task } = payload.task ?? {}
      Object.assign(state, task)
      state.createdAt = task.createdAt ?? state.createdAt
      break
    }
    case 'goal_added':
      state.goals.push(payload.goal)
      break
    case 'goal_met': {
      const goal = state.goals.find((item) => item.id === payload.goalId)
      if (goal) {
        goal.status = 'met'
        goal.evidenceId = payload.evidenceId
        goal.reason = payload.reason
        goal.metAt = event.at
      }
      state.goalMet = state.goals.every((item) => item.status === 'met')
      if (payload.evidenceId) addEdge(state, payload.evidenceId, `task:${state.taskId}`, 'proves')
      break
    }
    case 'goal_reopened': {
      for (const goal of state.goals) {
        if (goal.status === 'met') {
          goal.status = 'open'
          goal.reopenedAt = event.at
        }
      }
      state.goalMet = false
      break
    }
    case 'intent_added': {
      const intent = payload.intent
      state.intents[intent.id] = intent
      if (Array.isArray(intent.parentIds) && intent.parentIds.length > 0) {
        for (const parentId of intent.parentIds) addEdge(state, parentId, intent.id, 'derived_from')
      } else {
        addEdge(state, `task:${state.taskId}`, intent.id, 'spawns')
      }
      break
    }
    case 'intent_patch': {
      const intent = state.intents[payload.id]
      if (intent) {
        const wasSettled = ['done', 'failed', 'cancelled'].includes(intent.status)
        Object.assign(intent, payload.patch, { updatedAt: event.at })
        if (!wasSettled && ['done', 'failed'].includes(intent.status) && intent.settledRound === undefined) {
          intent.settledRound = state.stats?.plannerRounds ?? 0
        } else if (intent.status === 'pending' || intent.status === 'running') {
          delete intent.settledRound
        }
      }
      break
    }
    case 'fact_added': {
      const fact = payload.fact
      state.facts[fact.id] = fact
      if (fact.intentId) addEdge(state, fact.intentId, fact.id, 'yields')
      break
    }
    case 'finding_added': {
      const finding = payload.finding
      state.findings[finding.id] = finding
      if (finding.intentId) addEdge(state, finding.intentId, finding.id, 'yields')
      for (const factId of finding.factIds ?? []) addEdge(state, factId, finding.id, 'supports')
      break
    }
    case 'finding_updated': {
      const finding = state.findings[payload.id]
      if (finding) {
        Object.assign(finding, payload.patch, { updatedAt: event.at })
        for (const factId of finding.factIds ?? []) addEdge(state, factId, finding.id, 'supports')
      }
      break
    }
    case 'planner_notes_updated':
      state.plannerNotes = String(payload.notes ?? '')
      state.plannerNotesUpdatedAt = event.at
      break
    case 'planner_round_summary':
      state.lastPlannerSummary = String(payload.summary ?? '')
      break
    case 'evidence_added':
      state.evidence[payload.evidence.id] = payload.evidence
      break
    case 'environment_updated':
      state.environment = {
        ...(state.environment ?? { status: 'idle', composeProject: composeProjectFor(state.taskId), endpoints: [], containers: [], credentials: [] }),
        ...(payload.patch ?? {}),
        updatedAt: event.at,
      }
      break
    case 'task_patch':
      Object.assign(state, payload.patch)
      break
    case 'milestone':
      state.milestones.push({
        seq: event.seq,
        at: event.at,
        name: payload.name ?? payload.kind,
        detail: payload.detail ?? null,
        data: payload.data ?? null,
      })
      break
    case 'hint':
      state.hints.push({ seq: event.seq, at: event.at, text: payload.text })
      break
    case 'model_failed':
      state.lastModelError = {
        at: event.at,
        role: payload.role,
        message: payload.message,
        attempts: payload.attempts,
      }
      break
    case 'tool_call':
      state.stats.toolCalls = (state.stats.toolCalls ?? 0) + 1
      if (payload.role === 'planner') {
        state.stats.plannerToolCalls = (state.stats.plannerToolCalls ?? 0) + 1
      } else if (payload.role === 'worker' && payload.intentId) {
        const byIntent = (state.stats.workerToolCalls ??= {})
        byIntent[payload.intentId] = (byIntent[payload.intentId] ?? 0) + 1
        const intent = state.intents[payload.intentId]
        if (intent) {
          if (payload.ok && payload.name === 'read_task_file' && payload.argsSummary && typeof payload.argsSummary === 'object' && payload.argsSummary.path) {
            const cleanPath = String(payload.argsSummary.path).trim().replace(/\\/g, '/').replace(/^\.\//, '')
            if (cleanPath) {
              const list = (intent.filesRead ??= [])
              if (!list.includes(cleanPath)) {
                intent.filesReadCount = (intent.filesReadCount ?? list.length) + 1
                if (list.length < 100) list.push(cleanPath)
              }
            }
          }
          const trace = (intent.trace ??= [])
          trace.push({
            at: event.at,
            tool: payload.name,
            ok: Boolean(payload.ok),
            args: payload.argsSummary ?? null,
            ...(payload.error ? { error: payload.error } : {}),
          })
          if (trace.length > 30) trace.splice(0, trace.length - 30)
        }
      }
      break
    case 'model_used':
      state.usage = {
        calls: (state.usage?.calls ?? 0) + 1,
        inputTokens: (state.usage?.inputTokens ?? 0) + (payload.usage?.inputTokens ?? 0),
        outputTokens: (state.usage?.outputTokens ?? 0) + (payload.usage?.outputTokens ?? 0),
      }
      break
    case 'stats_added':
      Object.assign(state.stats, payload.patch ?? {})
      break
    default:
      break
  }
}

export class TaskStore {
  constructor(root, taskId) {
    this.root = root
    this.taskId = taskId
    this.dir = path.join(root, 'tasks', taskId)
    this.stateFile = path.join(this.dir, 'state.json')
    this.metaFile = path.join(this.dir, 'meta.json')
    this.eventsFile = path.join(this.dir, 'events.jsonl')
    this.state = null
    this.waiters = new Set()
    this.writeChain = Promise.resolve()
    this.metaDirty = false
    this.snapshotDirty = false
    this.snapshotTimer = null
    this.snapshotDelayMs = 250
  }

  static async create(root, task) {
    const store = new TaskStore(root, task.taskId)
    await ensureDir(store.dir)
    await ensureDir(path.join(store.dir, 'artifacts'))
    await ensureDir(path.join(store.dir, 'env'))
    await ensureDir(path.join(store.dir, 'runs'))
    store.state = baseState(task)
    await store.append({
      type: 'task_created',
      payload: { task: { ...store.state } },
    })
    return store
  }

  open() {
    // Lease changes may reload a store while final writes are queued.
    return this.enqueueWrite(() => this.loadPersistedState())
  }

  async loadPersistedState() {
    if (this.retired) throw new Error('task has been deleted')
    const snapshot = await readSnapshot(this.stateFile)
    if (snapshot) {
      this.state = snapshot
      const events = await this.readSnapshotTail(snapshot.seq)
      for (const event of events) {
        if (event.seq > this.state.seq) applyEvent(this.state, event)
      }
    } else {
      const events = await this.readEvents()
      if (events.length === 0) throw new Error(`task not found: ${this.taskId}`)
      const base = events.find((event) => event.type === 'task_created')
      if (!base) throw new Error(`task has no task_created event: ${this.taskId}`)
      this.state = baseState({
        taskId: this.taskId,
        title: base.payload.task.title ?? null,
        goal: base.payload.task.goal ?? '',
        taskDir: base.payload.task.taskDir ?? null,
        workerLimit: normalizeWorkerLimit(base.payload.task.workerLimit),
        scope: base.payload.task.scope ?? {},
        constraints: base.payload.task.constraints ?? [],
        model: base.payload.task.model ?? null,
        createdAt: base.payload.task.createdAt,
      })
      for (const event of events) applyEvent(this.state, event)
    }
    // Reports are derived artifacts: backfill older findings without changing
    // task events, verification status, ownership or scheduler lifecycle.
    for (const finding of Object.values(this.state.findings)) {
      await ensureFindingReport(this, finding)
      if (hasVerificationReport(finding)) await ensureVerificationReport(this, finding)
    }
    return this
  }

  enqueueWrite(write) {
    const operation = this.writeChain.then(write)
    // Surface the failure to its caller, but allow the next independent write.
    this.writeChain = operation.catch(() => {})
    return operation
  }

  async append(event) {
    throwIfAborted(event.signal)
    return this.enqueueWrite(async () => {
      if (this.retired) throw new Error('task has been deleted')
      if (!this.state) throw new Error('store not initialized')
      throwIfAborted(event.signal)
      const full = {
        seq: this.state.seq + 1,
        at: nowIso(),
        type: event.type,
        taskId: this.taskId,
        payload: event.payload ?? {},
      }
      // Commit the journal first. Only committed events advance the sequence.
      await fs.appendFile(this.eventsFile, JSON.stringify(full) + '\n', 'utf8')
      applyEvent(this.state, full)
      this.snapshotDirty = true
      this.metaDirty ||= META_EVENTS.has(event.type)
      if (DEFERRED_SNAPSHOT_EVENTS.has(event.type)) {
        this.scheduleSnapshotFlush()
      } else {
        this.clearSnapshotTimer()
        await this.writeSnapshot()
      }
      this.notify()
      return full
    })
  }

  async writeSnapshot() {
    await atomicWriteJson(this.stateFile, serializeSnapshot(this.state))
    if (this.metaDirty) await atomicWriteJson(this.metaFile, taskMetaFromState(this.state))
    this.metaDirty = false
    this.snapshotDirty = false
  }

  clearSnapshotTimer() {
    if (this.snapshotTimer) {
      clearTimeout(this.snapshotTimer)
      this.snapshotTimer = null
    }
  }

  scheduleSnapshotFlush() {
    if (this.snapshotTimer || !this.snapshotDirty) return
    this.snapshotTimer = setTimeout(() => {
      this.snapshotTimer = null
      void this.flush().catch(() => {})
    }, this.snapshotDelayMs)
    this.snapshotTimer.unref?.()
  }

  async flush() {
    return this.enqueueWrite(async () => {
      this.clearSnapshotTimer()
      if (this.retired || !this.state || !this.snapshotDirty) return
      this.metaDirty = true
      await this.writeSnapshot()
    })
  }

  async findPersistedReportMarkdown(findingId) {
    const events = await this.readEvents()
    let markdown = null
    for (const event of events) {
      if (event.type === 'finding_added' && event.payload?.finding?.id === findingId && event.payload.finding.reportMarkdown) {
        markdown = event.payload.finding.reportMarkdown
      } else if (event.type === 'finding_updated' && event.payload?.id === findingId && event.payload?.patch?.reportMarkdown) {
        markdown = event.payload.patch.reportMarkdown
      }
    }
    return markdown
  }

  notify() {
    for (const waiter of this.waiters) waiter()
  }

  // Journal entries are ordered by sequence. Grow the read window backwards
  // until it includes the snapshot boundary, even for older snapshots without
  // byte offsets. Skip the first partial line before decoding UTF-8.
  async readSnapshotTail(seq) {
    if (!Number.isSafeInteger(seq) || seq < 1) return this.readEvents()
    const file = await fs.open(this.eventsFile, 'r').catch(error => {
      if (error.code !== 'ENOENT') throw error
      return null
    })
    if (!file) return []
    try {
      const { size } = await file.stat()
      for (let window = 8192; ; window *= 2) {
        const start = Math.max(0, size - window)
        const bytes = Buffer.allocUnsafe(size - start)
        const { bytesRead } = await file.read(bytes, 0, bytes.length, start)
        if (bytesRead !== bytes.length) return this.readEvents()
        const offset = start ? bytes.indexOf(10) + 1 : 0
        if (start && !offset) continue
        const lines = bytes.toString('utf8', offset).split('\n')
        const tail = []
        for (let i = lines.length - 1; i >= 0; i--) {
          if (!lines[i]) continue
          const event = parseJson(lines[i])
          if (!event) continue
          if (event.seq <= seq) return tail.reverse()
          tail.push(event)
        }
        if (!start || tail.at(-1)?.seq === seq + 1) return tail.reverse()
      }
    } finally {
      await file.close()
    }
  }

  async readEvents() {
    try {
      const text = await fs.readFile(this.eventsFile, 'utf8')
      return text
        .split('\n')
        .filter(Boolean)
        .map((line) => parseJson(line))
        .filter(Boolean)
    } catch (error) {
      if (error?.code === 'ENOENT') return []
      throw error
    }
  }

  async eventsSince(seq = 0) {
    return (await this.readEvents()).filter((event) => event.seq > seq)
  }

  async waitFor(predicate, { timeoutMs = 30_000, signal } = {}) {
    if (predicate(this.state)) return this.state
    return new Promise((resolve, reject) => {
      const started = Date.now()
      let timer
      const finish = (error) => {
        clearTimeout(timer)
        clearInterval(interval)
        this.waiters.delete(check)
        signal?.removeEventListener('abort', onAbort)
        if (error) reject(error)
        else resolve(this.state)
      }
      const check = () => {
        if (signal?.aborted) return finish(abortError())
        if (predicate(this.state)) return finish()
        if (Date.now() - started >= timeoutMs) {
          return finish(Object.assign(new Error(`wait timeout after ${timeoutMs}ms`), { code: 'WAIT_TIMEOUT' }))
        }
      }
      const onAbort = () => finish(abortError())
      const interval = setInterval(check, 40)
      timer = setTimeout(check, timeoutMs + 20)
      this.waiters.add(check)
      signal?.addEventListener('abort', onAbort, { once: true })
      check()
    })
  }

  async patchTask(patch) {
    return this.append({ type: 'task_patch', payload: { patch } })
  }

  snapshot() {
    return JSON.parse(JSON.stringify(this.state))
  }

  async close() {
    try { await this.flush() } finally { this.waiters.clear() }
  }

  async assertDirectDirectory() {
    // Reject linked directories BEFORE any lifecycle write as well as before
    // moving, so a forged task directory cannot mutate another task.
    const tasksDir = path.resolve(this.root, 'tasks')
    const source = path.resolve(this.dir)
    if (!/^[a-zA-Z0-9][a-zA-Z0-9_-]*$/.test(this.taskId) || path.dirname(source) !== tasksDir) {
      throw new Error('invalid task directory')
    }
    const actualTasks = await fs.realpath(tasksDir)
    const actualSource = await fs.realpath(source)
    if ((await fs.lstat(source)).isSymbolicLink() || path.dirname(actualSource) !== actualTasks) {
      throw new Error('refusing to delete a linked task directory')
    }
    return source
  }

  async moveToTrash() {
    // The caller holds the owner lease and has drained all Agents.
    const source = await this.assertDirectDirectory()
    if (this.state.owner) await this.patchTask({ owner: null })
    await this.flush()
    const trashRoot = path.join(path.resolve(this.root), '.trash')
    await fs.mkdir(trashRoot, { recursive: true })
    if ((await fs.lstat(trashRoot)).isSymbolicLink()) throw new Error('refusing to use a linked trash directory')
    const destination = path.join(trashRoot, `${this.taskId}-${newId('deleted')}`)
    this.retired = true
    try { await fs.rename(source, destination) }
    catch (error) { this.retired = false; throw error }
    this.clearSnapshotTimer()
    this.waiters.clear()
    // The lock no longer guards a visible task. A manually restored task must
    // not inherit a stale lease from the still-running desktop process.
    await fs.unlink(path.join(destination, 'owner.lock')).catch(() => {})
    return destination
  }
}

async function readSnapshot(file) {
  try {
    return JSON.parse(await fs.readFile(file, 'utf8'))
  } catch (error) {
    if (error?.code === 'ENOENT') return null
    if (error instanceof SyntaxError) return null
    throw error
  }
}

export async function listTaskIds(root) {
  try {
    const entries = await fs.readdir(path.join(root, 'tasks'), { withFileTypes: true })
    return entries.filter((entry) => entry.isDirectory()).map((entry) => entry.name).sort()
  } catch (error) {
    if (error?.code === 'ENOENT') return []
    throw error
  }
}

export { baseState, sleep, isAbortError }
