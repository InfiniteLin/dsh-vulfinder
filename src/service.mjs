import { promises as fs } from 'node:fs'
import path from 'node:path'
import { reportDescriptor } from './finding-reports.mjs'
import { Orchestrator } from './orchestrator.mjs'
import { graphOverview, addGoal, frontier, patchIntent, updateEnvironment, markFindingSkipped } from './graph.mjs'
import { BridgeModelGateway, DshModelGateway, ModelError, callModel } from './model.mjs'
import { PlannerProtocolError, runPlannerAgent, runPlannerTurn } from './planner.mjs'
import { TaskStore, listTaskIds } from './store.mjs'
import { registerService, unregisterService, activeTaskIds } from './registry.mjs'
import { runWorker, runWorkerAgent, workerAgentPrompt } from './worker.mjs'
import { runVerifier, runVerifierAgent, verifierAgentPrompt } from './verifier.mjs'
import { builderAgentPrompt, runBuilder, runBuilderAgent, TERMINAL_ENV_STATUSES } from './builder.mjs'
import { captureDockerBaseline, cleanupOwnerContainers, composeProjectFor, teardownDockerEnvironment } from './env-docker.mjs'
import { DshSubagentRuntime } from './subagent.mjs'
import { BudgetError, runArgv } from './tools/runtime.mjs'
import { DEFAULT_WORKER_LIMIT, normalizeWorkerLimit, workerCapacity } from './worker-limits.mjs'
import { normalizeRoleModels } from './role-models.mjs'
import { DEFAULT_VERIFY_MIN_SCORE, normalizeVerifyMinScore, triageFinding } from './verify-threshold.mjs'
import {
  abortError,
  atomicWriteJson,
  isAbortError,
  newId,
  normalizeScope,
  nowIso,
  readJson,
  sleep,
  summarizeTaskTitle,
  throwIfAborted,
} from './util.mjs'

export const DEFAULT_CONFIG = {
  maxWorkers: DEFAULT_WORKER_LIMIT,
  maxPlannerTurns: null,
  maxWorkerTurns: null,
  maxPlannerRounds: null,
  maxPlannerRoundsPerSession: null,
  maxSeconds: null,
  modelRetries: 1,
  modelRetryDelayMs: 30,
  commandTimeoutMs: 15_000,
  buildTimeoutMs: 300_000,
  httpTimeoutMs: 10_000,
}

const FINISHED = new Set(['done', 'cancelled'])
const PAUSED = new Set(['paused', 'paused_model', 'paused_error', 'paused_budget', 'paused_env'])
const RESUMABLE = new Set([...PAUSED, 'done', 'cancelled'])
const TERMINAL = new Set(['done', 'cancelled', 'paused_model', 'paused_error', 'paused_budget', 'paused_env'])

// In-process ownership table. A pid alone is not enough: after a crash the OS
// may reuse the pid, and a second service in the same process must not both
// write the same task.
const ACTIVE_OWNERS = new Map()
// A synchronous reservation closes the gap between two local callers that both
// observed "no owner" before either reached the file system.
const CLAIMING = new Set()
const LOCK_ATTEMPTS = 200
const LOCK_RETRY_MS = 10

function lockFileFor(dir) {
  return path.join(dir, 'owner.lock')
}

function cleanupErrorMessage(error) {
  if (Array.isArray(error?.errors)) return error.errors.map(cleanupErrorMessage).join('；')
  return String(error?.message ?? error)
}

async function readOwnerLock(file) {
  try {
    const parsed = JSON.parse(await fs.readFile(file, 'utf8'))
    return parsed && typeof parsed === 'object' ? parsed : null
  } catch (error) {
    if (error?.code === 'ENOENT') return null
    if (error instanceof SyntaxError) return null
    throw error
  }
}

function pidAlive(pid) {
  if (!Number.isInteger(pid) || pid <= 0) return false
  try {
    process.kill(pid, 0)
    return true
  } catch (error) {
    return error?.code === 'EPERM'
  }
}

function ownerAlive(owner, taskId, selfInstanceId = null) {
  if (!owner || !Number.isInteger(owner.pid)) return false
  if (owner.pid === process.pid) {
    const local = ACTIVE_OWNERS.get(taskId)
    if (local) return local.instanceId === owner.instanceId
    // A different service instance in this process may have written the lock or
    // owner record but not yet registered it in ACTIVE_OWNERS.  Treat it as
    // live; only an instance's own unregistered record is stale to itself.
    return Boolean(selfInstanceId && owner.instanceId !== selfInstanceId)
  }
  return pidAlive(owner.pid)
}

export class VulfinderService {
  constructor({ store, gateway = null, runtime = null, mainAgent = null, config = {}, logger = null, controlOnly = false }) {
    if (!store) throw new Error('store is required')
    if (!gateway?.complete && !runtime?.run && !controlOnly) {
      throw new Error('a model gateway or a DSH subagent runtime is required')
    }
    this.store = store
    this.gateway = gateway
    this.runtime = runtime
    this.mainAgent = mainAgent
    this.controlOnly = controlOnly
    this.childRuntimes = new Set()
    this.sessionRuntimes = new Set(runtime ? [runtime] : [])
    this.termination = null
    this.config = { ...DEFAULT_CONFIG, ...config }
    this.logger = logger
    this.abortController = null
    this.doing = null
    this.idleResolve = null
    this.stopReason = null
    this.startedAt = null
    this.workerLimit = normalizeWorkerLimit(store.state.workerLimit !== undefined ? store.state.workerLimit : this.config.maxWorkers)
    this.workerLimitChanges = Promise.resolve()
    this.workerQueue = []
    this.workerJobs = new Map()
    this.workerWaiters = []
    this.verifierQueue = []
    this.verifierJobs = new Map()
    this.builderJob = null
    this.hostSlotBlocked = false
    this.dockerUsed = false
    this.commandUsed = false
    this.dockerBaseline = null
    this.dockerBaselinePromise = null
    this.dockerOwners = new Set()
    this.dockerRunner = config.dockerRunner ?? null
    this.launchDocker = config.launchDocker ?? undefined
    this.progressSeq = 0
    this.progressWaiters = []
    this.lastPlannerContext = null
    this.plannerSession = null
    this.notified = new Set()
    this.instanceId = newId('owner')
    this.lockFile = lockFileFor(store.dir)
    this.owner = null
    this.lockToken = null
    this.ownedElsewhere = false
    this.orchestrator = new Orchestrator(this)
    this.closed = false
    this.closePromise = null
    // Live role-agent runs, shown by the sidebar console. Entries are removed
    // in `runAgent`'s finally so a crashed/aborted child cannot stay "running".
    this.activeAgents = new Map()
  }

  static async start({ dir = process.cwd(), taskDir = null, title = null, goal, scope = [], constraints = [], model = null, roleModels = null, verifyMinScore = undefined, gateway = null, runtime = null, mainAgent = null, config = {}, logger = null }) {
    if (!String(goal ?? '').trim()) throw new Error('goal is required')
    if (!gateway?.complete && !runtime?.run) {
      throw new Error('a model gateway or a DSH subagent runtime is required')
    }
    let normalizedTaskDir = null
    if (taskDir != null && String(taskDir).trim() !== '') {
      normalizedTaskDir = path.resolve(String(taskDir).trim())
      const stat = await fs.stat(normalizedTaskDir).catch(() => null)
      if (!stat?.isDirectory()) throw new Error(`task_dir is not a readable directory: ${normalizedTaskDir}`)
    }
    const normalized = normalizeScope({ target: scope })
    const taskId = newId('task')
    const cleanGoal = String(goal).trim()
    const task = {
      taskId,
      title: summarizeTaskTitle(title, cleanGoal),
      goal: cleanGoal,
      taskDir: normalizedTaskDir,
      // Keep the operator's original targets (including ports) in the prompt;
      // scope checks still compare hosts, so an explicit URL does not become a
      // bare hostname that loses the port the model needs.
      scope: normalized.targets,
      scopeInputs: normalized.targets,
      constraints: Array.isArray(constraints) ? constraints.map(String) : [],
      model,
      roleModels: normalizeRoleModels(roleModels),
      verifyMinScore: normalizeVerifyMinScore(verifyMinScore),
      workerLimit: normalizeWorkerLimit(config.maxWorkers),
      createdAt: nowIso(),
    }
    const store = await TaskStore.create(path.resolve(dir), task)
    await addGoal(store, task.goal)
    const service = new VulfinderService({ store, gateway, runtime, mainAgent, config, logger })
    registerService(service)
    try {
      await service.begin()
    } catch (error) {
      unregisterService(service)
      await store.close().catch(() => {})
      throw error
    }
    return service
  }

  static async attach({ dir, taskId, gateway = null, runtime = null, mainAgent = null, config = {}, logger = null, controlOnly = false }) {
    const store = await new TaskStore(path.resolve(dir), taskId).open()
    const service = new VulfinderService({ store, gateway, runtime, mainAgent, config, logger, controlOnly })
    const owner = store.state.owner
    if (owner && ownerAlive(owner, taskId, service.instanceId)) {
      service.ownedElsewhere = true
      return service
    }
    // A running task with a dead owner is a crash remnant, not a task that is
    // still executing. Recovery itself mutates the intent graph, so it must be
    // done under the same cross-process lock as resume. Otherwise two attaches
    // after a crash can append two recoveries and both hand out schedulers.
    const hasRunningIntent = Object.values(store.state.intents).some((intent) => intent.status === 'running')
    const needsRecovery = store.state.status === 'running' || hasRunningIntent || Boolean(owner)
    if (!needsRecovery) {
      registerService(service)
      return service
    }
    let claimed = false
    try {
      await service.acquireOwnership()
      claimed = true
      await service.recoverStale('owner_missing')
    } catch (error) {
      if (/owned by live process|ownership claim is already in progress/.test(error?.message ?? '')) {
        service.ownedElsewhere = true
        return service
      }
      throw error
    } finally {
      if (claimed) await service.releaseOwnership()
    }
    if (!service.ownedElsewhere) registerService(service)
    return service
  }

  static async list(dir) {
    return listTaskIds(path.resolve(dir))
  }

  async acquireOwnership() {
    if (this.closed) throw new Error('task handle is closed')
    if (this.ownedElsewhere) {
      throw new Error(`task ${this.store.taskId} is owned by another live process`)
    }
    if (this.owner && this.lockToken && await this.verifyOwnership()) return this.owner
    if (this.owner) this.clearLocalOwner()
    const local = ACTIVE_OWNERS.get(this.store.taskId)
    if (local && local.service !== this) {
      this.ownedElsewhere = true
      throw new Error(`task ${this.store.taskId} is owned by another live process in this process`)
    }
    if (CLAIMING.has(this.store.taskId)) {
      throw new Error(`task ${this.store.taskId} ownership claim is already in progress`)
    }
    CLAIMING.add(this.store.taskId)
    let lock = null
    try {
      lock = await this.claimFileLock()
      // The lock is now ours. Read events written between attach/open and the
      // claim before deciding whether this task is still resumable. The state
      // observed before the await must never be used as the decision basis.
      await this.store.open()
      const observed = this.store.state.owner
      if (observed && observed.instanceId !== this.instanceId && ownerAlive(observed, this.store.taskId, this.instanceId)) {
        this.ownedElsewhere = true
        throw new Error(`task ${this.store.taskId} is owned by live process ${observed.pid}`)
      }
      const owner = {
        pid: process.pid,
        instanceId: this.instanceId,
        token: lock.token,
        startedAt: nowIso(),
      }
      this.owner = owner
      this.lockToken = lock.token
      ACTIVE_OWNERS.set(this.store.taskId, { instanceId: this.instanceId, service: this })
      await this.store.patchTask({ owner })
      return owner
    } catch (error) {
      if (lock) await this.unlinkLockIfToken(lock.token).catch(() => {})
      this.clearLocalOwner()
      throw error
    } finally {
      CLAIMING.delete(this.store.taskId)
    }
  }

  clearLocalOwner() {
    const local = ACTIVE_OWNERS.get(this.store.taskId)
    if (local?.service === this) ACTIVE_OWNERS.delete(this.store.taskId)
    this.owner = null
    this.lockToken = null
  }

  async verifyOwnership() {
    if (!this.lockToken) return false
    const current = await readOwnerLock(this.lockFile)
    return current?.token === this.lockToken
  }

  async claimFileLock() {
    for (let attempt = 0; attempt < LOCK_ATTEMPTS; attempt += 1) {
      const owner = {
        token: newId('lease'),
        pid: process.pid,
        instanceId: this.instanceId,
        startedAt: nowIso(),
      }
      let handle
      try {
        handle = await fs.open(this.lockFile, 'wx')
      } catch (error) {
        if (error?.code !== 'EEXIST') throw error
        const current = await readOwnerLock(this.lockFile)
        if (!current?.token) {
          // Another process created the lock and has not finished writing its
          // owner yet. Never delete that file: wait for it to become readable.
          await sleep(LOCK_RETRY_MS)
          continue
        }
        if (ownerAlive(current, this.store.taskId, this.instanceId)) {
          this.ownedElsewhere = true
          throw new Error(`task ${this.store.taskId} is owned by live process ${current.pid}`)
        }
        await this.breakStaleLock(current)
        await sleep(LOCK_RETRY_MS)
        continue
      }
      try {
        await handle.writeFile(`${JSON.stringify(owner)}\n`, 'utf8')
        await handle.sync()
      } catch (error) {
        await handle.close().catch(() => {})
        await fs.unlink(this.lockFile).catch(() => {})
        throw error
      }
      await handle.close()
      const check = await readOwnerLock(this.lockFile)
      if (check?.token === owner.token) return owner
      await this.unlinkLockIfToken(owner.token)
      await sleep(LOCK_RETRY_MS)
    }
    throw new Error(`timed out acquiring ownership of task ${this.store.taskId}`)
  }

  async breakStaleLock(stale) {
    const quarantine = `${this.lockFile}.stale-${newId('lease')}`
    try {
      await fs.rename(this.lockFile, quarantine)
    } catch (error) {
      if (error?.code === 'ENOENT') return false
      throw error
    }
    const moved = await readOwnerLock(quarantine)
    const same = stale?.token ? moved?.token === stale.token : !moved?.token
    if (!same) {
      // A newer owner replaced the stale lock between our read and rename.
      // Put it back if possible and let the caller retry instead of stealing it.
      try {
        await fs.rename(quarantine, this.lockFile)
      } catch {
        await fs.unlink(quarantine).catch(() => {})
      }
      return false
    }
    await fs.unlink(quarantine).catch(() => {})
    return true
  }

  async unlinkLockIfToken(token) {
    const current = await readOwnerLock(this.lockFile)
    if (current?.token === token) await fs.unlink(this.lockFile)
  }

  async releaseOwnership() {
    const local = ACTIVE_OWNERS.get(this.store.taskId)
    if (local?.service === this) ACTIVE_OWNERS.delete(this.store.taskId)
    const token = this.lockToken
    const instanceId = this.instanceId
    this.lockToken = null
    this.owner = null
    if (!token) return
    // Clear the persisted owner while the file lock still excludes competing
    // writers.  Unlinking first would let a new owner claim the lock and then
    // have its owner field overwritten by this stale release.
    try {
      await this.store.open()
      if (this.store.state.owner?.instanceId === instanceId) {
        await this.store.patchTask({ owner: null })
      }
    } catch {
      // The store may already be closed during a hard shutdown.
    }
    await this.unlinkLockIfToken(token).catch(() => {})
  }

  async recoverStale(cause = 'owner_missing') {
    const recovered = []
    for (const intent of Object.values(this.store.state.intents)) {
      if (intent.status !== 'running') continue
      await this.store.append({
        type: 'intent_patch',
        payload: { id: intent.id, patch: { status: 'pending', recoveredFrom: 'running', recoveredAt: nowIso() } },
      })
      recovered.push(intent.id)
    }
    if (this.store.state.environment?.status === 'building') {
      await updateEnvironment(this.store, { status: 'idle', notes: 'reset stale building state after crash' })
    }
    const shouldPause = this.store.state.status === 'running'
    if (shouldPause) {
      await this.store.patchTask({ status: 'paused', reason: 'recovered_stale_owner', owner: null })
      await this.store.append({
        type: 'milestone',
        payload: { kind: 'recovered_stale_owner', cause, intents: recovered },
      })
    } else if (this.store.state.owner) {
      await this.store.patchTask({ owner: null })
    }
    return recovered
  }

  async begin() {
    if (this.controlOnly) throw new Error('control-only task handle cannot start a scheduler')
    if (this.doing) return this.status()
    if (this.store.state.status !== 'running') return this.status()
    if (!this.owner) {
      await this.acquireOwnership()
    } else if (!(await this.verifyOwnership())) {
      this.clearLocalOwner()
      throw new Error(`lost ownership of task ${this.store.taskId}`)
    }
    if (this.store.state.status !== 'running') {
      await this.releaseOwnership()
      return this.status()
    }
    this.startedAt = Date.now()
    this.stopReason = null
    this.abortController = new AbortController()
    this.idleResolve = null
    const idle = new Promise((resolve) => {
      this.idleResolve = resolve
    })
    const loop = this._loop(this.abortController.signal).finally(async () => {
      this.doing = null
      this.abortController = null
      await this.releaseOwnership()
      this.idleResolve?.()
      this.idleResolve = null
    })
    this.doing = loop
    void idle
    return this.status()
  }

  async _loop(signal) {
    try {
      await this.orchestrator.run(signal)
    } catch (error) {
      if (isAbortError(error) || signal.aborted) {
        return
      }
      if (error instanceof BudgetError) {
        await this.fail('paused_budget', error.message)
        return
      }
      if (error instanceof ModelError) {
        await this.fail('paused_model', error.message, error)
        return
      }
      if (error instanceof PlannerProtocolError) {
        await this.fail('paused_error', error.message)
        return
      }
      this.logger?.error?.('[vulfinder] scheduler failed', error)
      await this.fail('paused_error', error?.message ?? String(error))
    } finally {
      await this.closePlannerSession()
    }
  }

  async plan(signal) {
    return this.runtime ? runPlannerAgent({ service: this, signal }) : runPlannerTurn({ service: this, signal })
  }

  async work(intentId, signal) {
    return this.runtime ? runWorkerAgent({ service: this, intentId, signal }) : runWorker({ service: this, intentId, signal })
  }

  async recordAgentUsage({ role, usage, model = null }) {
    if (!usage) return
    await this.store.append({
      type: 'model_used',
      payload: {
        role,
        model: model ?? this.store.state.model ?? null,
        usage: {
          inputTokens: Number(usage.inputTokens ?? 0) || 0,
          outputTokens: Number(usage.outputTokens ?? 0) || 0,
        },
      },
    }).catch(() => {})
  }

  makeWorkerTurnStoppingGuard(intentId) {
    let nudges = 0
    return () => {
      const current = this.store.state.intents[intentId]
      if (!current || ['done', 'failed', 'cancelled'].includes(current.status)) return null
      if (this.budgetExhausted()) return null
      if (nudges >= 2) return null
      nudges += 1
      return 'Protocol reminder: a plain-text reply cannot settle an intent. Call `finish(status, summary)` now with what you observed, or continue with tools.'
    }
  }

  makeVerifierTurnStoppingGuard(findingId) {
    let nudges = 0
    return () => {
      const status = this.store.state.findings[findingId]?.verification?.status
      if (['verified', 'rejected', 'inconclusive'].includes(status)) return null
      if (this.budgetExhausted()) return null
      if (nudges >= 1) return null
      nudges += 1
      return 'Protocol reminder: call `submit_verification(verdict, notes, ...)` to settle this verification.'
    }
  }

  makeBuilderTurnStoppingGuard() {
    let nudges = 0
    return () => {
      const status = this.store.state.environment?.status ?? 'idle'
      if (TERMINAL_ENV_STATUSES.has(status)) return null
      if (this.budgetExhausted()) return null
      if (nudges >= 1) return null
      nudges += 1
      return 'Protocol reminder: call `submit_environment(status, ...)` (`ready`, `failed`, or `blocked`) to settle environment setup.'
    }
  }

  rememberPlannerContext({ parent = null, subagents = null, preset = undefined, verifierPreset = undefined, builderPreset = undefined } = {}) {
    if (parent && subagents?.startActivation) {
      this.lastPlannerContext = {
        parent,
        subagents,
        preset: preset !== undefined ? preset : (this.runtime?.presets?.worker ?? (this.runtime?.roleBinding ? null : 'vulfinder-worker')),
        verifierPreset: verifierPreset !== undefined ? verifierPreset : (this.runtime?.presets?.verifier ?? (this.runtime?.roleBinding ? null : 'vulfinder-verifier')),
        builderPreset: builderPreset !== undefined ? builderPreset : (this.runtime?.presets?.builder ?? (this.runtime?.roleBinding ? null : 'vulfinder-builder')),
      }
    }
  }

  hasActiveWork() {
    return this.workerJobs.size > 0
      || this.workerQueue.length > 0
      || this.verifierJobs.size > 0
      || this.verifierQueue.length > 0
      || this.builderJob !== null
  }

  notifyProgress() {
    this.progressSeq += 1
    const waiters = this.progressWaiters.splice(0)
    for (const waiter of waiters) waiter.resolve()
  }

  waitForWorkerProgress(sinceSeq = this.progressSeq, signal = null) {
    // A changed sequence is a real completion or user hint. An empty job map
    // by itself is not progress: detect inconsistent state instead of spinning.
    if (this.progressSeq > sinceSeq) return Promise.resolve()
    if (!this.hasActiveWork()) {
      const orphaned = Object.values(this.store.state.intents).filter(intent => intent.status === 'running')
      if (orphaned.length) throw new PlannerProtocolError(`running intents have no active Workers: ${orphaned.map(intent => intent.id).join(', ')}`)
      throw new PlannerProtocolError('Planner has no runnable work or new results; waiting cannot advance the task')
    }
    return new Promise((resolve, reject) => {
      const waiter = { resolve, reject, signal, onAbort: null }
      if (signal) {
        waiter.onAbort = () => {
          const index = this.progressWaiters.indexOf(waiter)
          if (index >= 0) this.progressWaiters.splice(index, 1)
          reject(abortError())
        }
        if (signal.aborted) {
          waiter.onAbort()
          return
        }
        signal.addEventListener('abort', waiter.onAbort, { once: true })
      }
      waiter.resolve = () => {
        if (waiter.onAbort) signal?.removeEventListener('abort', waiter.onAbort)
        resolve()
      }
      this.progressWaiters.push(waiter)
    })
  }

  /**
   * Queue a Worker for the Planner. This returns immediately and is idempotent
   * when an intent is already queued or running. At most `workerLimit` Workers
   * run concurrently; the rest wait in FIFO order.
   */
  async enqueueWorker({ intentId, parent = null, subagents = null, preset = undefined, signal = null }) {
    const resolvedPreset = preset !== undefined ? preset : (this.runtime?.presets?.worker ?? (this.runtime?.roleBinding ? null : 'vulfinder-worker'))
    const intent = this.store.state.intents[intentId]
    if (!intent) throw new Error(`intent not found: ${intentId}`)
    if (this.store.state.status !== 'running') throw new Error(`task is not running: ${this.store.state.status}`)
    if (this.isWorkerQueued(intentId) || intent.status === 'running') {
      return {
        queued: this.workerQueue.some((job) => job.intentId === intentId),
        alreadyQueued: true,
        intentId,
        activeWorkers: this.workerJobs.size,
        workerLimit: this.workerLimit,
        queueDepth: this.workerQueue.length,
      }
    }
    if (intent.status !== 'pending') throw new Error(`intent ${intentId} is ${intent.status}, not pending`)
    const usePlannerSpawn = Boolean(parent && subagents?.startActivation)
    if (!usePlannerSpawn && !this.runtime) {
      if (!parent) throw new Error('spawn_worker requires the calling Planner agent')
      throw new Error('DSH subagents service is unavailable')
    }
    const job = { intentId, parent, subagents, preset: resolvedPreset, signal, usePlannerSpawn }
    if (this.canStartWorker()) {
      this.startWorkerJob(job)
      return { queued: false, intentId, activeWorkers: this.workerJobs.size, workerLimit: this.workerLimit, queueDepth: this.workerQueue.length }
    }
    this.workerQueue.push(job)
    return {
      queued: true,
      intentId,
      position: this.workerQueue.length,
      activeWorkers: this.workerJobs.size,
      workerLimit: this.workerLimit,
      queueDepth: this.workerQueue.length,
    }
  }

  async enqueuePendingIntents(signal = null) {
    const runnable = frontier(this.store.state)
    const results = []
    for (const intent of runnable) {
      if (this.isWorkerQueued(intent.id)) continue
      const ctx = this.lastPlannerContext
      results.push(await this.enqueueWorker({
        intentId: intent.id,
        parent: ctx?.parent ?? null,
        subagents: ctx?.subagents ?? null,
        preset: ctx ? ctx.preset : undefined,
        signal,
      }))
    }
    return results
  }

  isSubagentLimitError(error) {
    return /subagent limit reached|active child limit/i.test(String(error?.message ?? error ?? ''))
  }

  activeSubagentCount() {
    return this.workerJobs.size + this.verifierJobs.size
  }

  canStartWorker() {
    if (this.hostSlotBlocked) return false
    return this.activeSubagentCount() < this.workerCapacity
  }

  canStartVerifier() {
    if (this.hostSlotBlocked) return false
    if (this.builderJob || this.store.state?.environment?.status === 'building') return false
    return this.activeSubagentCount() < this.workerCapacity
  }

  startWorkerJob(job) {
    if (this.workerJobs.has(job.intentId)) return
    // Reserve the slot synchronously, before the first await,
    // so a parallel Planner tool call cannot exceed workerLimit.
    const entry = { ...job, startedAt: nowIso(), promise: null }
    this.workerJobs.set(job.intentId, entry)
    let requeuedForCapacity = false
    const runner = job.usePlannerSpawn
      ? this.runWorkerAsPlanner(job)
      : this.runWorkerViaRuntime(job)
    entry.promise = runner
      .then((result) => {
        if (result?.requeuedForCapacity) {
          requeuedForCapacity = true
        }
        return result
      })
      .catch(async (error) => {
        if (this.isSubagentLimitError(error) && this.store.state.status === 'running' && !this.stopReason) {
          requeuedForCapacity = true
          this.hostSlotBlocked = true
          const current = this.store.state.intents[job.intentId]
          if (current?.status === 'running') {
            await patchIntent(this.store, job.intentId, {
              status: 'pending',
              attempts: Math.max(0, (current.attempts ?? 1) - 1),
            }).catch(() => {})
          }
          if (!this.workerQueue.some((item) => item.intentId === job.intentId)) {
            this.workerQueue.unshift(job)
          }
          return { intentId: job.intentId, status: 'pending', requeuedForCapacity: true }
        }
        // Includes failures before runWorkerAsPlanner enters its own try block
        // (prompt construction, state writes, etc.). Never leave a ghost running.
        const current = this.store.state.intents[job.intentId]
        if (current && ['pending', 'running'].includes(current.status)) {
          const aborted = isAbortError(error) || this.abortController?.signal.aborted
          await patchIntent(this.store, job.intentId, aborted
            ? (this.stopReason === 'cancel'
                ? { status: 'cancelled', result: 'task cancelled' }
                : { status: 'pending', pausedAt: nowIso() })
            : { status: 'failed', result: `worker startup/execution failed: ${error?.message ?? error}`, settledBy: 'runtime' })
        }
        return { intentId: job.intentId, status: this.store.state.intents[job.intentId]?.status ?? 'failed', error: error?.message ?? String(error) }
      })
      .finally(async () => {
        await this.cleanupOwnerDocker(job.intentId)
        this.workerJobs.delete(job.intentId)
        if (!requeuedForCapacity) {
          this.hostSlotBlocked = false
          this.drainVerifierQueue()
          this.drainWorkerQueue()
          this.notifyProgress()
        }
        this.resolveWorkerWaiters()
      })
  }

  async runWorkerViaRuntime({ intentId, signal = null }) {
    const store = this.store
    const intent = store.state.intents[intentId]
    if (!intent || intent.status !== 'pending' || store.state.status !== 'running') {
      return { intentId, status: intent?.status ?? 'skipped' }
    }
    const taskSignal = this.abortController?.signal ?? signal
    await patchIntent(store, intentId, {
      status: 'running',
      attempts: (intent.attempts ?? 0) + 1,
      startedAt: nowIso(),
      settledBy: null,
    })
    await store.append({ type: 'milestone', payload: { kind: 'intent_started', intentId } })
    await store.append({
      type: 'stats_added',
      payload: { patch: { workerRuns: (store.state.stats.workerRuns ?? 0) + 1 } },
    })
    try {
      return await runWorkerAgent({ service: this, intentId, signal: taskSignal })
    } catch (error) {
      const current = store.state.intents[intentId]
      if (isAbortError(error)) {
        if (current && !['done', 'failed', 'cancelled'].includes(current.status)) {
          if (this.stopReason === 'cancel') {
            await patchIntent(store, intentId, { status: 'cancelled', result: 'task cancelled' })
          } else {
            await patchIntent(store, intentId, { status: 'pending', pausedAt: nowIso() })
          }
        }
        return { intentId, status: store.state.intents[intentId]?.status ?? 'aborted' }
      }
      if (this.isSubagentLimitError(error) && store.state.status === 'running' && !this.stopReason) {
        this.hostSlotBlocked = true
        if (current?.status === 'running') {
          await patchIntent(store, intentId, {
            status: 'pending',
            attempts: Math.max(0, (current.attempts ?? 1) - 1),
          })
        }
        const job = this.workerJobs.get(intentId)
        if (job && !this.workerQueue.some((item) => item.intentId === intentId)) {
          this.workerQueue.unshift({
            intentId: job.intentId,
            parent: job.parent,
            subagents: job.subagents,
            preset: job.preset,
            signal: job.signal,
            usePlannerSpawn: job.usePlannerSpawn,
          })
        }
        return { intentId, status: 'pending', requeuedForCapacity: true }
      }
      if (current?.status === 'running') {
        await patchIntent(store, intentId, {
          status: 'failed',
          result: `worker failed: ${error?.message ?? error}`,
          settledBy: 'runtime',
        })
      }
      return { intentId, status: 'failed', error: error?.message ?? String(error) }
    }
  }

  async enqueueVerifier({ findingId, parent = null, subagents = null, preset = undefined, force = false, auto = false, signal = null }) {
    const finding = this.store.state.findings[findingId]
    if (!finding) throw new Error(`finding not found: ${findingId}`)
    if (this.store.state.status !== 'running') throw new Error(`task is not running: ${this.store.state.status}`)
    const existingStatus = finding.verification?.status ?? 'unverified'
    if (!force && (existingStatus === 'verified' || existingStatus === 'rejected')) {
      return {
        findingId,
        queued: false,
        alreadySettled: true,
        status: existingStatus,
      }
    }
    if (this.verifierJobs.has(findingId) || this.verifierQueue.some((job) => job.findingId === findingId)) {
      return {
        findingId,
        queued: this.verifierQueue.some((job) => job.findingId === findingId),
        alreadyQueued: true,
        status: finding.verification?.status ?? 'verifying',
      }
    }
    if (auto && existingStatus === 'unverified') {
      // Automatic dispatch only: an explicit Planner/user request always verifies.
      const triage = triageFinding(finding, this.verifyMinScore)
      if (!triage.verify) {
        const reason = `预估 CVSS ${triage.score.toFixed(1)} 低于复核阈值 ${triage.threshold.toFixed(1)}，判定为低价值，未自动复核；如需复核可在控制台点击“仍要复核”，或由 Planner 调用 verify_finding。`
        await markFindingSkipped(this.store, findingId, { reason, threshold: triage.threshold })
        await this.store.append({ type: 'milestone', payload: { kind: 'verification_skipped', findingId, score: triage.score, threshold: triage.threshold } })
        this.notifyProgress()
        return { findingId, queued: false, skipped: true, status: 'skipped', estimateScore: triage.score, threshold: triage.threshold }
      }
    }
    const ctx = this.lastPlannerContext
    const effectiveParent = parent ?? ctx?.parent ?? null
    const effectiveSubagents = subagents ?? ctx?.subagents ?? null
    const effectivePreset = preset !== undefined
      ? preset
      : (ctx ? ctx.verifierPreset : (this.runtime?.presets?.verifier ?? (this.runtime?.roleBinding ? null : 'vulfinder-verifier')))
    await this.store.append({
      type: 'finding_updated',
      payload: {
        id: findingId,
        patch: {
          verification: {
            ...(finding.verification ?? {}),
            status: 'verifying',
            startedAt: nowIso(),
          },
        },
      },
    })
    const job = {
      findingId,
      parent: effectiveParent,
      subagents: effectiveSubagents,
      preset: effectivePreset,
      signal,
    }
    if (this.canStartVerifier()) {
      this.startVerifierJob(job)
      return { findingId, queued: false, status: 'verifying' }
    }
    this.verifierQueue.push(job)
    return { findingId, queued: true, position: this.verifierQueue.length, status: 'verifying' }
  }

  startVerifierJob(job) {
    if (this.verifierJobs.has(job.findingId)) return
    const entry = { ...job, startedAt: nowIso(), promise: null }
    this.verifierJobs.set(job.findingId, entry)
    let requeuedForCapacity = false
    entry.promise = this.runVerifierJob(job)
      .then((result) => {
        if (result?.requeuedForCapacity) {
          requeuedForCapacity = true
        }
        return result
      })
      .catch((error) => ({ findingId: job.findingId, error: error?.message ?? String(error) }))
      .finally(() => {
        this.verifierJobs.delete(job.findingId)
        if (!requeuedForCapacity) {
          this.hostSlotBlocked = false
          this.drainVerifierQueue()
          this.drainWorkerQueue()
          this.notifyProgress()
        }
        this.resolveWorkerWaiters()
      })
  }

  drainVerifierQueue() {
    if (this.closed || this.store.state.status !== 'running' || this.stopReason) return
    while (this.canStartVerifier() && this.verifierQueue.length > 0) {
      const job = this.verifierQueue.shift()
      if (!job) break
      if (!this.store.state.findings[job.findingId]) continue
      this.startVerifierJob(job)
    }
  }

  async runVerifierJob({ findingId, parent = null, subagents = null, preset = 'vulfinder-verifier', signal = null }) {
    const store = this.store
    const finding = store.state.findings[findingId]
    if (!finding || store.state.status !== 'running') return { findingId, status: 'skipped' }
    const taskSignal = this.abortController?.signal ?? signal
    const key = `verifier:${findingId}:${newId('agent')}`
    const label = `vulfinder-verifier-${findingId}`
    this.activeAgents.set(key, { key, role: 'verifier', label, intentId: findingId, startedAt: nowIso() })
    let runtime = null
    try {
      await store.append({
        type: 'milestone',
        payload: { kind: 'verification_started', findingId },
      })
      if (parent && subagents?.startActivation) {
        const prompt = await verifierAgentPrompt(store.state, finding)
        await store.append({
          type: 'stats_added',
          payload: { patch: { agentRuns: (store.state.stats.agentRuns ?? 0) + 1 } },
        })
        runtime = new DshSubagentRuntime({
          subagents,
          parent,
          agents: this.runtime?.agents ?? null,
          presets: preset ? { verifier: preset } : {},
          roleBinding: Boolean(this.runtime?.roleBinding),
          getDefaultModel: this.runtime?.getDefaultModel ?? null,
          delivery: 'caller',
          maxDepth: 2,
          logger: this.logger,
        })
        this.childRuntimes.add(runtime)
        this.sessionRuntimes.add(runtime)
        await runtime.run({
          role: 'verifier',
          prompt,
          signal: taskSignal,
          label,
          model: this.modelForRole('verifier'),
          onTurnStopping: this.makeVerifierTurnStoppingGuard(findingId),
          onUsage: (info) => this.recordAgentUsage(info),
        })
      } else if (this.runtime) {
        await runVerifierAgent({ service: this, findingId, signal: taskSignal })
      } else if (this.gateway?.complete) {
        await runVerifier({ service: this, findingId, signal: taskSignal })
      }
      const current = store.state.findings[findingId]
      if (current?.verification?.status === 'verifying') {
        await store.append({
          type: 'finding_updated',
          payload: {
            id: findingId,
            patch: {
              verification: {
                ...(current.verification ?? {}),
                status: 'inconclusive',
                notes: 'verifier ended without calling submit_verification',
                verifiedAt: nowIso(),
              },
            },
          },
        })
      }
      return { findingId, status: store.state.findings[findingId]?.verification?.status ?? 'inconclusive' }
    } catch (error) {
      if (isAbortError(error)) {
        const current = store.state.findings[findingId]
        if (current?.verification?.status === 'verifying') {
          await store.append({
            type: 'finding_updated',
            payload: {
              id: findingId,
              patch: {
                verification: {
                  ...(current.verification ?? {}),
                  status: 'unverified',
                },
              },
            },
          }).catch(() => {})
        }
        return { findingId, status: 'aborted' }
      }
      if (this.isSubagentLimitError(error) && store.state.status === 'running' && !this.stopReason) {
        this.hostSlotBlocked = true
        if (!this.verifierQueue.some((item) => item.findingId === findingId)) {
          this.verifierQueue.unshift({ findingId, parent, subagents, preset, signal })
        }
        return { findingId, status: 'verifying', requeuedForCapacity: true }
      }
      const current = store.state.findings[findingId]
      if (current?.verification?.status === 'verifying') {
        await store.append({
          type: 'finding_updated',
          payload: {
            id: findingId,
            patch: {
              verification: {
                ...(current.verification ?? {}),
                status: 'inconclusive',
                notes: `verifier failed: ${error?.message ?? error}`,
                verifiedAt: nowIso(),
              },
            },
          },
        }).catch(() => {})
      }
      return { findingId, status: 'failed', error: error?.message ?? String(error) }
    } finally {
      await this.cleanupOwnerDocker(findingId)
      if (runtime) this.childRuntimes.delete(runtime)
      this.activeAgents.delete(key)
    }
  }

  async enqueueBuilder({ targetPath = '.', instructions = '', parent = null, subagents = null, preset = undefined, signal = null } = {}) {
    if (this.store.state.status !== 'running') throw new Error(`task is not running: ${this.store.state.status}`)
    if (this.builderJob) {
      return {
        queued: false,
        alreadyBuilding: true,
        status: 'building',
        composeProject: this.store.state.environment?.composeProject ?? composeProjectFor(this.store.taskId),
      }
    }
    const ctx = this.lastPlannerContext
    const effectiveParent = parent ?? ctx?.parent ?? null
    const effectiveSubagents = subagents ?? ctx?.subagents ?? null
    const effectivePreset = preset !== undefined
      ? preset
      : (ctx ? ctx.builderPreset : (this.runtime?.presets?.builder ?? (this.runtime?.roleBinding ? null : 'vulfinder-builder')))
    const composeProject = this.store.state.environment?.composeProject ?? composeProjectFor(this.store.taskId)
    await updateEnvironment(this.store, {
      status: 'building',
      composeProject,
      targetSubdir: targetPath,
      instructions,
      blocker: null,
    })
    const job = {
      targetPath,
      instructions,
      parent: effectiveParent,
      subagents: effectiveSubagents,
      preset: effectivePreset,
      signal,
      promise: null,
    }
    this.builderJob = job
    job.promise = this.runBuilderJob(job)
      .catch((error) => ({ status: 'failed', error: error?.message ?? String(error) }))
      .finally(() => {
        if (this.builderJob === job) this.builderJob = null
        this.hostSlotBlocked = false
        this.drainVerifierQueue()
        this.drainWorkerQueue()
        this.notifyProgress()
        this.resolveWorkerWaiters()
      })
    return {
      queued: false,
      status: 'building',
      composeProject,
      targetPath,
    }
  }

  async runBuilderJob({ targetPath, instructions, parent = null, subagents = null, preset = 'vulfinder-builder', signal = null }) {
    const store = this.store
    if (store.state.status !== 'running') return { status: 'skipped' }
    const taskSignal = this.abortController?.signal ?? signal
    const key = `builder:env:${newId('agent')}`
    const label = 'vulfinder-builder'
    this.activeAgents.set(key, { key, role: 'builder', label, intentId: null, startedAt: nowIso() })
    let runtime = null
    const request = { targetPath, instructions }
    try {
      await store.append({
        type: 'milestone',
        payload: { kind: 'environment_build_started', targetPath },
      })
      if (parent && subagents?.startActivation) {
        const prompt = await builderAgentPrompt(store.state, request, store.dir)
        await store.append({
          type: 'stats_added',
          payload: { patch: { agentRuns: (store.state.stats.agentRuns ?? 0) + 1 } },
        })
        runtime = new DshSubagentRuntime({
          subagents,
          parent,
          agents: this.runtime?.agents ?? null,
          presets: preset ? { builder: preset } : {},
          roleBinding: Boolean(this.runtime?.roleBinding),
          getDefaultModel: this.runtime?.getDefaultModel ?? null,
          delivery: 'caller',
          maxDepth: 2,
          logger: this.logger,
        })
        this.childRuntimes.add(runtime)
        this.sessionRuntimes.add(runtime)
        await runtime.run({
          role: 'builder',
          prompt,
          signal: taskSignal,
          label,
          model: this.modelForRole('builder'),
          onTurnStopping: this.makeBuilderTurnStoppingGuard(),
          onUsage: (info) => this.recordAgentUsage(info),
        })
      } else if (this.runtime) {
        await runBuilderAgent({ service: this, request, signal: taskSignal })
      } else if (this.gateway?.complete) {
        await runBuilder({ service: this, request, signal: taskSignal })
      }
      if (store.state.environment?.status === 'building') {
        await updateEnvironment(store, {
          status: 'failed',
          notes: 'builder ended without calling submit_environment',
        })
      }
      return { status: store.state.environment?.status ?? 'failed' }
    } catch (error) {
      if (isAbortError(error)) {
        if (store.state.environment?.status === 'building') {
          await updateEnvironment(store, { status: 'idle' }).catch(() => {})
        }
        return { status: 'aborted' }
      }
      if (store.state.environment?.status === 'building') {
        await updateEnvironment(store, {
          status: 'failed',
          notes: `builder failed: ${error?.message ?? error}`,
        }).catch(() => {})
      }
      return { status: 'failed', error: error?.message ?? String(error) }
    } finally {
      if (runtime) this.childRuntimes.delete(runtime)
      this.activeAgents.delete(key)
    }
  }

  async pauseForEnvironment(blocker) {
    if (FINISHED.has(this.store.state.status) || this.store.state.status === 'paused_env') return
    await this.store.patchTask({ status: 'paused_env', reason: blocker })
    await this.store.append({
      type: 'milestone',
      payload: { kind: 'task_paused', status: 'paused_env', reason: blocker },
    })
    this.stopReason = 'paused_env'
    this.workerQueue = []
    this.verifierQueue = []
    this.notifyMain(
      `[vulfinder] Task ${this.store.taskId} paused in paused_env because Docker environment setup encountered a host/network blocker: ${blocker}. Inform the user so they can fix network/proxy/Docker access, and wait for their explicit instruction before calling vulfinder_resume.`,
      `fail:${this.store.taskId}:paused_env`,
    )
    queueMicrotask(() => {
      this.abortController?.abort()
      void this.disposeAgents().catch(() => {})
      this.notifyProgress()
      this.resolveWorkerWaiters()
    })
  }

  markDockerUsed(ownerId = null) {
    this.dockerUsed = true
    const clean = ownerId ? String(ownerId).trim() : ''
    if (clean) this.dockerOwners.add(clean)
  }

  markCommandUsed() {
    this.commandUsed = true
  }

  async ensureDockerBaseline() {
    if (this.dockerBaseline) return this.dockerBaseline
    const baselineFile = path.join(this.store.dir, 'env', '.docker-baseline.json')
    if (!this.dockerBaselinePromise) {
      this.dockerBaselinePromise = (async () => {
        const persisted = await readJson(baselineFile, null).catch(() => null)
        if (persisted && Array.isArray(persisted.containers)) {
          this.dockerBaseline = persisted
          return persisted
        }
        const envDir = path.join(this.store.dir, 'env')
        const runCmd = async ({ argv, cwd = envDir, timeoutMs = 10_000 }) => {
          if (typeof this.dockerRunner === 'function') {
            return this.dockerRunner({ argv, cwd, timeoutMs, env: {} })
          }
          return runArgv({ argv, cwd, timeoutMs, env: {} })
        }
        const baseline = await captureDockerBaseline({ runCmd })
        this.dockerBaseline = baseline
        await atomicWriteJson(baselineFile, baseline).catch(() => {})
        return baseline
      })().catch(() => null)
    }
    return this.dockerBaselinePromise
  }

  async cleanupOwnerDocker(ownerId) {
    const clean = ownerId ? String(ownerId).trim() : ''
    if (!clean || !this.dockerOwners.has(clean)) return
    this.dockerOwners.delete(clean)
    const envDir = path.join(this.store.dir, 'env')
    const runCmd = async ({ argv, cwd = envDir, timeoutMs = 20_000 }) => {
      if (typeof this.dockerRunner === 'function') {
        return this.dockerRunner({ argv, cwd, timeoutMs, env: {} })
      }
      return runArgv({ argv, cwd, timeoutMs, env: {} })
    }
    await cleanupOwnerContainers({
      taskId: this.store.taskId,
      ownerId: clean,
      runCmd,
      logger: this.logger,
    }).catch(() => {})
  }

  async teardownEnvironment() {
    const env = this.store?.state?.environment
    const baselineFile = path.join(this.store.dir, 'env', '.docker-baseline.json')
    const persistedBaseline = this.dockerBaseline ?? await readJson(baselineFile, null).catch(() => null)
    const envActive = env && (env.status !== 'idle' || (env.containers && env.containers.length > 0))
    if (!this.dockerUsed && !this.commandUsed && !envActive && !persistedBaseline) return
    this.dockerOwners.clear()
    const envDir = path.join(this.store.dir, 'env')
    const runCmd = async ({ argv, cwd = envDir, timeoutMs = 30_000 }) => {
      if (typeof this.dockerRunner === 'function') {
        return this.dockerRunner({ argv, cwd, timeoutMs, env: {} })
      }
      return runArgv({ argv, cwd, timeoutMs, env: { COMPOSE_PROJECT_NAME: env?.composeProject ?? '' } })
    }
    const otherTaskIds = new Set(activeTaskIds().filter((id) => id !== this.store.taskId))
    const otherComposeProjects = new Set([...otherTaskIds].map((id) => composeProjectFor(id)))
    const knownImages = (env?.containers ?? []).map((c) => c.image).filter(Boolean)
    await teardownDockerEnvironment({
      taskId: this.store.taskId,
      composeProject: env?.composeProject ?? composeProjectFor(this.store.taskId),
      envDir,
      baseline: persistedBaseline,
      storeDir: this.store.dir,
      taskDir: this.store.state?.taskDir ?? null,
      knownImages,
      otherTaskIds,
      otherComposeProjects,
      runCmd,
      logger: this.logger,
    })
  }

  drainWorkerQueue() {
    if (this.closed || this.store.state.status !== 'running' || this.stopReason) return
    while (this.canStartWorker() && this.workerQueue.length > 0) {
      const job = this.workerQueue.shift()
      if (!job) break
      const intent = this.store.state.intents[job.intentId]
      if (!intent || intent.status !== 'pending') continue
      this.startWorkerJob(job)
    }
  }

  modelForRole(role) {
    const selected = this.store.state.roleModels?.[role]
    if (typeof selected === 'string' && selected.trim()) return selected.trim()
    return this.store.state.model ?? null
  }

  get verifyMinScore() {
    const stored = this.store.state.verifyMinScore
    return typeof stored === 'number' ? stored : DEFAULT_VERIFY_MIN_SCORE
  }

  async setVerifyMinScore(score) {
    const next = normalizeVerifyMinScore(score)
    const operation = this.workerLimitChanges.then(() => this.applyVerifyMinScore(next))
    this.workerLimitChanges = operation.catch(() => {})
    return operation
  }

  async applyVerifyMinScore(next) {
    const acquired = !this.owner
    await this.acquireOwnership()
    try {
      await this.store.append({ type: 'task_patch', payload: { patch: { verifyMinScore: next } } })
      return this.status()
    } finally { if (acquired && !this.doing) await this.releaseOwnership() }
  }

  async setRoleModels(roleModels) {
    const next = normalizeRoleModels(roleModels)
    const operation = this.workerLimitChanges.then(() => this.applyRoleModels(next))
    this.workerLimitChanges = operation.catch(() => {})
    return operation
  }

  async applyRoleModels(next) {
    const acquired = !this.owner
    await this.acquireOwnership()
    try {
      await this.store.append({ type: 'task_patch', payload: { patch: { roleModels: next } } })
      return this.status()
    } finally { if (acquired && !this.doing) await this.releaseOwnership() }
  }

  async setWorkerLimit(limit) {
    const next = normalizeWorkerLimit(limit)
    const operation = this.workerLimitChanges.then(() => this.applyWorkerLimit(next))
    this.workerLimitChanges = operation.catch(() => {})
    return operation
  }

  async applyWorkerLimit(next) {
    const acquired = !this.owner
    await this.acquireOwnership()
    try {
      await this.store.append({ type: 'task_patch', payload: { patch: { workerLimit: next } } })
      this.workerLimit = next
      this.drainVerifierQueue()
      this.drainWorkerQueue()
      return this.status()
    } finally { if (acquired && !this.doing) await this.releaseOwnership() }
  }

  get workerCapacity() { return workerCapacity(this.workerLimit) }

  isWorkerQueued(intentId) {
    return this.workerJobs.has(intentId) || this.workerQueue.some((job) => job.intentId === intentId)
  }

  resolveWorkerWaiters() {
    if (this.hasActiveWork()) return
    const waiters = this.workerWaiters.splice(0)
    for (const waiter of waiters) waiter.resolve()
  }

  waitForWorkerDrain(signal = null) {
    if (!this.hasActiveWork()) return Promise.resolve()
    return new Promise((resolve, reject) => {
      const waiter = { resolve, reject, signal, onAbort: null }
      if (signal) {
        waiter.onAbort = () => {
          const index = this.workerWaiters.indexOf(waiter)
          if (index >= 0) this.workerWaiters.splice(index, 1)
          reject(abortError())
        }
        if (signal.aborted) {
          waiter.onAbort()
          return
        }
        signal.addEventListener('abort', waiter.onAbort, { once: true })
      }
      waiter.resolve = () => {
        if (waiter.onAbort) signal?.removeEventListener('abort', waiter.onAbort)
        resolve()
      }
      this.workerWaiters.push(waiter)
    })
  }

  async clearWorkerQueue(reason) {
    const queued = this.workerQueue.splice(0)
    for (const job of queued) {
      const intent = this.store.state.intents[job.intentId]
      if (!intent || !['pending', 'running'].includes(intent.status)) continue
      const status = reason === 'cancel' ? 'cancelled' : 'pending'
      await patchIntent(this.store, job.intentId, status === 'cancelled'
        ? { status, result: 'task cancelled' }
        : { status, pausedAt: nowIso() })
    }
    const queuedVerifiers = this.verifierQueue.splice(0)
    for (const job of queuedVerifiers) {
      const finding = this.store.state.findings[job.findingId]
      if (finding?.verification?.status === 'verifying') {
        await this.store.append({
          type: 'finding_updated',
          payload: { id: job.findingId, patch: { verification: { ...(finding.verification ?? {}), status: 'unverified' } } },
        }).catch(() => {})
      }
    }
    await Promise.allSettled([
      ...[...this.workerJobs.values()].map((job) => job.promise).filter(Boolean),
      ...[...this.verifierJobs.values()].map((job) => job.promise).filter(Boolean),
      ...(this.builderJob?.promise ? [this.builderJob.promise] : []),
    ])
    this.notifyProgress()
    this.resolveWorkerWaiters()
  }

  /**
   * Start a Worker as a direct child of the Planner agent. The Planner tool
   * does not await this; queueing is handled by `enqueueWorker`.
   */
  async runWorkerAsPlanner({ intentId, parent, subagents, preset = 'vulfinder-worker', signal = null }) {
    if (!parent) throw new Error('spawn_worker requires the calling Planner agent')
    if (!subagents?.startActivation) throw new Error('DSH subagents service is unavailable')
    const store = this.store
    const intent = store.state.intents[intentId]
    if (!intent) throw new Error(`intent not found: ${intentId}`)
    if (store.state.status !== 'running') throw new Error(`task is not running: ${store.state.status}`)
    if (intent.status !== 'pending') throw new Error(`intent ${intentId} is ${intent.status}, not pending`)
    this.assertBudget('agent')
    const taskSignal = this.abortController?.signal ?? signal
    await patchIntent(store, intentId, {
      status: 'running',
      attempts: (intent.attempts ?? 0) + 1,
      startedAt: nowIso(),
      settledBy: null,
    })
    await store.append({ type: 'milestone', payload: { kind: 'intent_started', intentId } })
    await store.append({
      type: 'stats_added',
      payload: { patch: { workerRuns: (store.state.stats.workerRuns ?? 0) + 1 } },
    })
    const prompt = await workerAgentPrompt(store.state, store.state.intents[intentId])
    const key = `worker:${intentId}:${newId('agent')}`
    const label = `vulfinder-worker-${intentId}`
    this.activeAgents.set(key, { key, role: 'worker', label, intentId, startedAt: nowIso() })
    let runtime
    try {
      await store.append({
        type: 'stats_added',
        payload: { patch: { agentRuns: (store.state.stats.agentRuns ?? 0) + 1 } },
      })
      await store.append({
        type: 'milestone',
        payload: { kind: 'agent_started', role: 'worker', intentId, parent: 'planner' },
      })
      throwIfAborted(taskSignal)
      if (store.state.status !== 'running') throw abortError()
      runtime = new DshSubagentRuntime({
        subagents,
        parent,
        agents: this.runtime?.agents ?? null,
        presets: preset ? { worker: preset } : {},
        roleBinding: Boolean(this.runtime?.roleBinding),
        getDefaultModel: this.runtime?.getDefaultModel ?? null,
        delivery: 'caller',
        maxDepth: 2,
        logger: this.logger,
      })
      this.childRuntimes.add(runtime)
      this.sessionRuntimes.add(runtime)
      const result = await runtime.run({
        role: 'worker',
        prompt,
        signal: taskSignal,
        label,
        model: this.modelForRole('worker'),
        onTurnStopping: this.makeWorkerTurnStoppingGuard(intentId),
        onUsage: (info) => this.recordAgentUsage(info),
      })
      const current = store.state.intents[intentId]
      if (current && !['done', 'failed', 'cancelled'].includes(current.status)) {
        await patchIntent(store, intentId, {
          status: 'failed',
          result: 'worker subagent returned without calling finish',
          settledBy: 'runtime',
        })
      }
      return { intentId, status: store.state.intents[intentId]?.status ?? 'unknown', childId: result.childId ?? null }
    } catch (error) {
      const current = store.state.intents[intentId]
      if (isAbortError(error)) {
        if (current && !['done', 'failed', 'cancelled'].includes(current.status)) {
          if (this.stopReason === 'cancel') {
            await patchIntent(store, intentId, { status: 'cancelled', result: 'task cancelled' })
          } else {
            await patchIntent(store, intentId, { status: 'pending', pausedAt: nowIso() })
          }
        }
        return { intentId, status: store.state.intents[intentId]?.status ?? 'aborted' }
      }
      if (this.isSubagentLimitError(error) && store.state.status === 'running' && !this.stopReason) {
        this.hostSlotBlocked = true
        if (current?.status === 'running') {
          await patchIntent(store, intentId, {
            status: 'pending',
            attempts: Math.max(0, (current.attempts ?? 1) - 1),
          })
        }
        const job = this.workerJobs.get(intentId)
        if (job && !this.workerQueue.some((item) => item.intentId === intentId)) {
          this.workerQueue.unshift({
            intentId: job.intentId,
            parent: job.parent,
            subagents: job.subagents,
            preset: job.preset,
            signal: job.signal,
            usePlannerSpawn: job.usePlannerSpawn,
          })
        }
        return { intentId, status: 'pending', requeuedForCapacity: true }
      }
      if (current?.status === 'running') {
        await patchIntent(store, intentId, {
          status: 'failed',
          result: `planner-spawned worker failed: ${error?.message ?? error}`,
          settledBy: 'runtime',
        })
      }
      return { intentId, status: 'failed', error: error?.message ?? String(error) }
    } finally {
      if (runtime) this.childRuntimes.delete(runtime)
      this.activeAgents.delete(key)
      // When dispatched via startWorkerJob, its `.finally()` deletes the job
      // and drains the queue before calling notifyProgress() once. Only notify
      // directly when runWorkerAsPlanner was invoked outside the queue wrapper.
      if (!this.workerJobs.has(intentId)) {
        this.notifyProgress()
      }
    }
  }

  async closePlannerSession() {
    const session = this.plannerSession
    this.plannerSession = null
    if (session?.handle) {
      await session.handle.close().catch(() => {})
    }
  }

  /**
   * Run one Planner round, reusing the live persistent Planner session with a
   * compact incremental delta prompt whenever possible. Automatically rotates
   * after `maxPlannerRoundsPerSession` or falls back to a fresh session if the
   * host runtime does not support persistent sessions.
   */
  async runPlannerSessionRound({ buildInitialPrompt, buildDeltaPrompt, captureWatermark, mergeOwnDispatches = null, signal }) {
    if (!this.runtime) throw new Error('this task was started without a DSH subagent runtime')
    throwIfAborted(signal)
    if (typeof this.runtime.openSession !== 'function') {
      const prompt = await buildInitialPrompt()
      return this.runAgent('planner', { prompt, signal })
    }

    const maxPerSession = this.config.maxPlannerRoundsPerSession
    const plannerModel = this.modelForRole('planner')
    const modelKey = JSON.stringify(this.runtime.resolveModelOptions?.(plannerModel) ?? plannerModel)
    if (this.plannerSession) {
      const expired = Number.isFinite(maxPerSession) && maxPerSession > 0 && this.plannerSession.rounds >= maxPerSession
      const modelChanged = (this.plannerSession.modelKey ?? JSON.stringify(this.plannerSession.model ?? null)) !== modelKey
      if (!this.plannerSession.handle.reusable || this.plannerSession.handle.closed || expired || modelChanged) {
        await this.closePlannerSession()
      }
    }

    if (this.plannerSession?.handle?.reusable) {
      const session = this.plannerSession
      const nextRound = session.rounds + 1
      const deliveredWatermark = captureWatermark()
      const deltaPrompt = buildDeltaPrompt(session.watermark, {
        sessionRound: nextRound,
        workerLimit: this.workerLimit,
        activeWorkers: this.workerJobs.size,
        queuedWorkers: this.workerQueue.length,
        verifyingCount: this.verifierJobs.size + this.verifierQueue.length,
      })
      if (!deltaPrompt) return { skipped: true, reason: 'no_new_updates' }
      const key = `planner:main:${newId('agent')}`
      const label = 'vulfinder-planner'
      this.activeAgents.set(key, { key, role: 'planner', label, intentId: null, startedAt: nowIso() })
      try {
        const result = await session.handle.send(deltaPrompt, signal)
        session.rounds = nextRound
        session.watermark = mergeOwnDispatches ? mergeOwnDispatches(deliveredWatermark) : deliveredWatermark
        if (!session.handle.reusable) this.plannerSession = null
        return result
      } catch (error) {
        if (isAbortError(error) || signal?.aborted) {
          await this.closePlannerSession()
          throw error
        }
        await this.closePlannerSession()
        if (!/session is closed/i.test(error?.message ?? '')) throw error
      } finally {
        this.activeAgents.delete(key)
      }
    }

    throwIfAborted(signal)
    this.assertBudget('agent')
    const deliveredWatermark = captureWatermark()
    const prompt = await buildInitialPrompt()
    const key = `planner:main:${newId('agent')}`
    const label = 'vulfinder-planner'
    this.activeAgents.set(key, { key, role: 'planner', label, intentId: null, startedAt: nowIso() })
    try {
      await this.store.append({
        type: 'stats_added',
        payload: { patch: { agentRuns: (this.store.state.stats.agentRuns ?? 0) + 1 } },
      })
      await this.store.append({
        type: 'milestone',
        payload: { kind: 'agent_started', role: 'planner', intentId: null },
      })
      const handle = await this.runtime.openSession({
        role: 'planner',
        prompt,
        signal,
        label,
        model: plannerModel,
        onUsage: (info) => this.recordAgentUsage(info),
      })
      if (handle.childId && this.store.state.plannerSessionId !== handle.childId) {
        await this.store.patchTask({ plannerSessionId: handle.childId })
      }
      if (handle.reusable) {
        this.plannerSession = {
          handle,
          watermark: mergeOwnDispatches ? mergeOwnDispatches(deliveredWatermark) : deliveredWatermark,
          rounds: 1,
          childId: handle.childId ?? null,
          model: plannerModel,
          modelKey,
        }
      }
      return handle.firstRound
    } finally {
      this.activeAgents.delete(key)
    }
  }

  async runAgent(role, { prompt, signal, intentId = null, onTurnStopping = null }) {
    if (!this.runtime) throw new Error('this task was started without a DSH subagent runtime')
    throwIfAborted(signal)
    this.assertBudget('agent')
    const key = `${role}:${intentId ?? 'main'}:${newId('agent')}`
    const label = `vulfinder-${role}${intentId ? `-${intentId}` : ''}`
    this.activeAgents.set(key, {
      key,
      role,
      label,
      intentId,
      startedAt: nowIso(),
    })
    try {
      await this.store.append({
        type: 'stats_added',
        payload: { patch: { agentRuns: (this.store.state.stats.agentRuns ?? 0) + 1 } },
      })
      await this.store.append({
        type: 'milestone',
        payload: { kind: 'agent_started', role, intentId },
      })
      return await this.runtime.run({
        role,
        prompt,
        signal,
        label,
        model: this.modelForRole(role),
        onTurnStopping,
        onUsage: (info) => this.recordAgentUsage(info),
      })
    } finally {
      this.activeAgents.delete(key)
    }
  }

  async waitForIdle() {
    if (this.doing) await this.doing
  }

  async disposeAgents() {
    const runtimes = [...new Set([this.runtime, ...this.childRuntimes, ...this.sessionRuntimes].filter(Boolean))]
    // A persistent Planner can be waiting for host teardown to settle its
    // activation. Start teardown before awaiting the session's close promise.
    const settled = await Promise.allSettled([
      ...runtimes.map(runtime => Promise.resolve().then(() => runtime.disposeAll?.())),
      this.closePlannerSession(),
    ])
    const failures = settled.filter(result => result.status === 'rejected').map(result => result.reason)
    if (failures.length) throw new AggregateError(failures, 'task Agent cleanup failed')
  }

  // Host/UI operation: unlike the Main-facing cancel tool this can await Main
  // itself, since the HTTP request is not executing inside Main's current turn.
  async terminate() {
    if (this.termination) return this.termination
    this.termination = (async () => {
      await this.acquireOwnership()
      try {
        const completed = this.store.state.status === 'done'
        this.stopReason = completed ? 'complete' : 'cancel'
        await this.store.patchTask({
          ...(!completed ? { status: 'cancelled', reason: 'cancelled_by_user' } : {}),
          terminationStatus: 'stopping', terminationError: null,
        })
        this.abortController?.abort()
        // Interrupt ALL sessions before waiting for any cleanup. Main may be
        // awaiting a child, and a child teardown may need Main to become idle.
        const sessions = [
          ...[...this.sessionRuntimes].map(runtime => Promise.resolve().then(() => runtime.terminateSessions?.())),
          ...(!completed ? [Promise.resolve().then(async () => {
            this.mainAgent?.cancel?.({ kind: 'user' })
            await this.mainAgent?.whenIdle?.()
          })] : []),
        ]
        const settled = await Promise.allSettled([this.drainCancelledTask(), ...sessions])
        // The scheduler can release its lease while draining.
        await this.acquireOwnership()
        if (!completed) await this.settleCancelledIntents()
        const failures = settled.filter(result => result.status === 'rejected').map(result => result.reason)
        if (failures.length) {
          const detail = failures.map(error => cleanupErrorMessage(error)).join('；')
          await this.store.patchTask({ terminationStatus: 'failed', terminationError: detail })
          throw new Error(`任务终止未全部完成，请重试：${detail}`)
        }
        await this.store.patchTask({ terminationStatus: 'complete', terminationError: null })
        return this.status()
      } finally { await this.releaseOwnership() }
    })().finally(() => { this.termination = null })
    return this.termination
  }

  async deleteTask() {
    if (this.deletion) return this.deletion
    this.deletion = (async () => {
      await this.store.assertDirectDirectory()
      await this.terminate()
      await this.acquireOwnership()
      try {
        const trashDir = await this.store.moveToTrash()
        this.closed = true
        this.stopReason = 'delete'
        unregisterService(this)
        // The owner lock moved with the task. Never write to its old path again.
        this.clearLocalOwner()
        this.closePromise = Promise.resolve()
        return { taskId: this.store.taskId, deleted: true, trashDir }
      } catch (error) { await this.releaseOwnership(); throw error }
    })().finally(() => { this.deletion = null })
    return this.deletion
  }

  async drainCancelledTask() {
    const settled = await Promise.allSettled([
      this.disposeAgents(), this.clearWorkerQueue('cancel'),
      this.waitForIdle(),
    ])
    await this.teardownEnvironment()
    const failures = settled.filter(result => result.status === 'rejected').map(result => result.reason)
    if (failures.length) throw new AggregateError(failures, 'task cleanup failed')
  }

  async settleCancelledIntents() {
    const cancelled = []
    for (const intent of Object.values(this.store.state.intents)) {
      if (!['pending', 'running'].includes(intent.status)) continue
      await this.store.append({ type: 'intent_patch', payload: { id: intent.id, patch: { status: 'cancelled', cancelledAt: nowIso() } } })
      cancelled.push(intent.id)
    }
    if (cancelled.length || !this.store.state.milestones.some(item => item.name === 'cancelled')) {
      await this.store.append({ type: 'milestone', payload: { kind: 'cancelled', intents: cancelled } })
    }
  }

  async modelCall({ role, messages, tools, signal }) {
    if (!this.gateway?.complete) throw new ModelError('this task has no model gateway; it uses DSH subagents')
    throwIfAborted(signal)
    this.assertBudget('model')
    let response
    try {
      response = await callModel(
        this.gateway,
        { messages, tools, signal, model: this.modelForRole(role) },
        { retries: this.config.modelRetries, baseDelayMs: this.config.modelRetryDelayMs },
      )
    } catch (error) {
      if (isAbortError(error)) throw error
      await this.store.append({
        type: 'model_failed',
        payload: {
          role,
          message: String(error?.message ?? error),
          attempts: this.config.modelRetries + 1,
        },
      })
      const wrapped = error instanceof ModelError
        ? error
        : new ModelError(error?.message ?? String(error), { retryable: false, cause: error })
      wrapped.attempts = this.config.modelRetries + 1
      throw wrapped
    }
    await this.store.append({
      type: 'model_used',
      payload: {
        role,
        model: response.model ?? null,
        usage: response.usage ?? { inputTokens: 0, outputTokens: 0 },
      },
    })
    return response
  }

  assertBudget() {
    const exhausted = this.budgetExhausted()
    if (exhausted) throw new BudgetError(exhausted)
  }

  /**
   * A single place to explain why the scheduler must stop. The Planner can see
   * a tool error and end its turn without calling spawn_worker, so checking the
   * budget before the "orphaned intent" protocol error avoids misreporting
   * budget exhaustion as a Planner bug.
   */
  budgetExhausted() {
    if (
      this.startedAt
      && typeof this.config.maxSeconds === 'number'
      && Number.isFinite(this.config.maxSeconds)
      && Date.now() - this.startedAt > this.config.maxSeconds * 1000
    ) {
      return `task exceeded ${this.config.maxSeconds}s wall-clock budget`
    }
    return null
  }

  /**
   * Wake Main only for events that need a human decision or a final report.
   * The message is a synthetic user turn; Main sees it on its next step and can
   * answer the user in its own voice. Ordinary progress never wakes the model.
   */
  notifyMain(text, key = null) {
    const clean = String(text ?? '').trim()
    if (!clean || !this.mainAgent || typeof this.mainAgent.followup !== 'function') return false
    if (key && this.notified.has(key)) return false
    if (key) this.notified.add(key)
    try {
      this.mainAgent.followup({
        id: newId('message'),
        role: 'user',
        content: [{ type: 'text', text: clean }],
        source: { kind: 'user' },
      })
      return true
    } catch (error) {
      this.logger?.warn?.(`[vulfinder] could not notify Main: ${error?.message ?? error}`)
      return false
    }
  }

  async hint(text) {
    const clean = String(text ?? '').trim()
    if (!clean) throw new Error('hint text is required')
    await this.store.append({ type: 'hint', payload: { text: clean } })
    await this.store.append({ type: 'milestone', payload: { kind: 'hint', text: clean } })
    this.notifyProgress()
    return { hint: clean, seq: this.store.state.seq }
  }

  async pause() {
    if (this.ownedElsewhere) throw new Error(`task ${this.store.taskId} is owned by another live process`)
    if (this.store.state.status !== 'running') throw new Error(`cannot pause task in status ${this.store.state.status}`)
    let acquired = false
    if (!this.owner) {
      await this.acquireOwnership()
      acquired = true
    } else if (!(await this.verifyOwnership())) {
      this.clearLocalOwner()
      throw new Error(`lost ownership of task ${this.store.taskId}`)
    }
    if (this.store.state.status !== 'running') {
      if (acquired) await this.releaseOwnership()
      throw new Error(`cannot pause task in status ${this.store.state.status}`)
    }
    await this.store.append({
      type: 'milestone',
      payload: { kind: 'pause_requested', detail: 'abort signal sent' },
    })
    this.stopReason = 'pause'
    await this.store.patchTask({ status: 'paused', reason: 'paused_by_user' })
    this.abortController?.abort()
    await this.disposeAgents()
    await this.clearWorkerQueue('pause')
    await this.waitForIdle()
    if (acquired) await this.releaseOwnership()
    return this.status()
  }

  async resume({ hint = null } = {}) {
    if (this.controlOnly) throw new Error('control-only task handle cannot resume a scheduler')
    if (this.ownedElsewhere) throw new Error(`task ${this.store.taskId} is owned by another live process`)
    if (this.doing) throw new Error('cannot resume task while its scheduler is running; pause it first')
    await this.acquireOwnership()
    let changed = false
    try {
      const status = this.store.state.status
      if (status === 'running') {
        throw new Error('cannot resume task while it is running; pause it first or attach after the owner exits')
      }
      if (!RESUMABLE.has(status)) {
        throw new Error(`cannot resume task in status ${status}`)
      }
      const reopening = FINISHED.has(status) || Boolean(this.store.state.goalMet)
      this.lastPlannerContext = null
      this.hostSlotBlocked = false
      if (reopening && (this.store.state.goalMet || this.store.state.goals.some((goal) => goal.status === 'met'))) {
        await this.store.append({ type: 'goal_reopened', payload: { from: status } })
      }
      if (reopening && ['ready', 'building'].includes(this.store.state.environment?.status)) {
        this.dockerUsed = false
        this.dockerOwners.clear()
        await updateEnvironment(this.store, {
          status: 'idle',
          endpoints: [],
          containers: [],
          notes: 'Previous Docker environment was torn down when the task ended; call build_environment if a live target is needed again.',
          blocker: null,
        })
      }
      const cleanHint = typeof hint === 'string' ? hint.trim() : ''
      if (cleanHint) {
        await this.store.append({ type: 'hint', payload: { text: cleanHint } })
        await this.store.append({ type: 'milestone', payload: { kind: 'hint', text: cleanHint } })
      }
      await this.store.patchTask({
        status: 'running',
        reason: null,
        terminationStatus: null,
        terminationError: null,
      })
      changed = true
      for (const key of [...this.notified]) {
        if (key.startsWith(`fail:${this.store.taskId}:`) || key === `complete:${this.store.taskId}`) {
          this.notified.delete(key)
        }
      }
      await this.store.append({
        type: 'milestone',
        payload: reopening
          ? { kind: 'reopened', detail: `reopened from ${status}` }
          : { kind: 'resumed' },
      })
      await this.begin()
    } catch (error) {
      if (!this.doing) {
        if (changed && await this.verifyOwnership()) {
          await this.store.patchTask({ status: 'paused', reason: `resume_failed: ${error.message}` }).catch(() => {})
        }
        await this.releaseOwnership()
      }
      throw error
    }
    return this.status()
  }

  async cancel() {
    const status = this.store.state.status
    if (FINISHED.has(status)) throw new Error(`task already finished: ${status}`)
    if (this.ownedElsewhere) throw new Error(`task ${this.store.taskId} is owned by another live process`)
    if (!this.owner) {
      await this.acquireOwnership()
    } else if (!(await this.verifyOwnership())) {
      this.clearLocalOwner()
      throw new Error(`lost ownership of task ${this.store.taskId}`)
    }
    try {
      const current = this.store.state.status
      if (FINISHED.has(current)) throw new Error(`task already finished: ${current}`)
      this.stopReason = 'cancel'
      await this.store.patchTask({ status: 'cancelled', reason: 'cancelled_by_user' })
      this.abortController?.abort()
      await this.drainCancelledTask()
      // Aborted worker/planner turns may have returned intents to pending. Settle
      // every unfinished intent exactly once so nothing is left dangling.
      // The scheduler's finally may have released its original owner lease.
      await this.acquireOwnership()
      await this.settleCancelledIntents()
    } finally {
      await this.releaseOwnership()
    }
    return this.status()
  }

  async complete(reason = 'goal_met') {
    if (this.store.state.status === 'done') return this.status()
    await this.store.patchTask({ status: 'done', reason })
    await this.store.append({ type: 'milestone', payload: { kind: 'task_completed', reason } })
    this.stopReason = 'complete'
    this.abortController?.abort()
    this.workerQueue = []
    this.verifierQueue = []
    await this.disposeAgents()
    await Promise.allSettled([
      ...[...this.workerJobs.values()].map((job) => job.promise).filter(Boolean),
      ...[...this.verifierJobs.values()].map((job) => job.promise).filter(Boolean),
      ...(this.builderJob?.promise ? [this.builderJob.promise] : []),
    ])
    await this.teardownEnvironment()
    this.notifyProgress()
    this.resolveWorkerWaiters()
    this.notifyMain(
      `[vulfinder] Task ${this.store.taskId} completed: ${reason}. Report the result to the user, including evidence and any remaining limitations.`,
      `complete:${this.store.taskId}`,
    )
    return this.status()
  }

  async fail(status, reason, error = null) {
    if (this.store.state.status === 'done' || this.store.state.status === 'cancelled') return
    await this.store.patchTask({ status, reason })
    await this.store.append({
      type: 'milestone',
      payload: { kind: 'task_paused', status, reason, attempts: error?.attempts ?? null },
    })
    this.stopReason = status
    this.abortController?.abort()
    this.workerQueue = []
    this.verifierQueue = []
    await this.disposeAgents()
    await Promise.allSettled([
      ...[...this.workerJobs.values()].map((job) => job.promise).filter(Boolean),
      ...[...this.verifierJobs.values()].map((job) => job.promise).filter(Boolean),
      ...(this.builderJob?.promise ? [this.builderJob.promise] : []),
    ])
    this.notifyProgress()
    this.resolveWorkerWaiters()
    this.notifyMain(
      status === 'paused_budget'
        ? `[vulfinder] Task ${this.store.taskId} paused because ${reason}. Report this to the user and wait for an explicit instruction. Do NOT call vulfinder_resume automatically.`
        : `[vulfinder] Task ${this.store.taskId} stopped in ${status}: ${reason}. Tell the user what happened and what input is needed, if any. Do not resume automatically unless the user explicitly asks.`,
      `fail:${this.store.taskId}:${status}`,
    )
    return this.status()
  }

  async run({ sinceSeq = 0, timeoutMs = 20_000, signal = null } = {}) {
    try {
      await this.store.waitFor(
        (state) => TERMINAL.has(state.status) || state.milestones.some((milestone) => milestone.seq > sinceSeq),
        { timeoutMs, signal },
      )
    } catch (error) {
      if (error?.code === 'WAIT_TIMEOUT') return { ...this.status(), timedOut: true }
      if (isAbortError(error)) return { ...this.status(), aborted: true }
      throw error
    }
    const milestone = [...this.store.state.milestones].reverse().find((item) => item.seq > sinceSeq) ?? null
    return { ...this.status(), milestone, timedOut: false }
  }

  status() {
    const state = this.store.state
    return {
      taskId: state.taskId,
      title: summarizeTaskTitle(state.title, state.goal),
      status: state.status,
      terminationStatus: state.terminationStatus ?? null,
      terminationError: state.terminationError ?? null,
      reason: state.reason,
      goal: state.goal,
      goalMet: state.goalMet,
      scope: state.scope,
      workerLimit: this.workerLimit,
      workers: {
        active: this.workerJobs.size,
        queued: this.workerQueue.length,
      },
      counts: graphOverview(state).counts,
      environment: state.environment ?? { status: 'idle', endpoints: [] },
      milestones: state.milestones.slice(-8),
      usage: state.usage,
      model: state.model,
      roleModels: normalizeRoleModels(state.roleModels),
      verifyMinScore: typeof state.verifyMinScore === 'number' ? state.verifyMinScore : DEFAULT_VERIFY_MIN_SCORE,
      updatedAt: state.updatedAt,
    }
  }

  snapshot() {
    return this.store.snapshot()
  }

  /**
   * Read-only projection for the sidebar console. It intentionally avoids the
   * full event log: a 2s browser poll must stay small even for a long task.
   */
  dashboard() {
    return dashboardFromState(this.store.state, [...this.activeAgents.values()], this.workerLimit, this.workerQueue.length)
  }

  async close() {
    if (!this.closePromise) this.closePromise = this._close()
    return this.closePromise
  }

  async _close() {
    if (this.ownedElsewhere) {
      await this.store.close()
      return
    }
    this.stopReason = 'close'
    this.closed = true
    this.abortController?.abort()
    await this.disposeAgents()
    await this.clearWorkerQueue('pause')
    await this.waitForIdle()
    unregisterService(this)
    await this.releaseOwnership()
    await this.store.close()
  }
}

export function dashboardFromState(state, activeAgents = [], workerLimit = undefined, queueDepth = 0) {
  const count = (value) => (value && typeof value === 'object' ? Object.keys(value).length : 0)
  const facts = Object.values(state.facts)
  const referencedFacts = new Set(Object.values(state.findings).flatMap(f => f.factIds ?? []))
  return {
    taskId: state.taskId,
    title: summarizeTaskTitle(state.title, state.goal),
    status: state.status,
    terminationStatus: state.terminationStatus ?? null,
    terminationError: state.terminationError ?? null,
    reason: state.reason ?? null,
    goal: state.goal,
    taskDir: state.taskDir ?? null,
    goalMet: Boolean(state.goalMet),
    scope: state.scope ?? [],
    constraints: state.constraints ?? [],
    counts: graphOverview(state).counts,
    workerLimit: workerLimit !== undefined ? workerLimit : normalizeWorkerLimit(state.workerLimit),
    workerQueueDepth: queueDepth,
    roleModels: normalizeRoleModels(state.roleModels),
    verifyMinScore: typeof state.verifyMinScore === 'number' ? state.verifyMinScore : DEFAULT_VERIFY_MIN_SCORE,
    activeAgents,
    stats: state.stats,
    usage: state.usage,
    intents: Object.values(state.intents).map((intent) => ({
      id: intent.id,
      summary: intent.summary,
      status: intent.status,
      origin: intent.origin,
      priority: intent.priority,
      attempts: intent.attempts ?? 0,
      parentIds: intent.parentIds ?? [],
      result: intent.result ?? null,
      checkpoint: intent.checkpoint ?? null,
      createdAt: intent.createdAt,
      updatedAt: intent.updatedAt,
    })),
    edges: Array.isArray(state.edges) ? state.edges.slice(-400) : [],
    facts: facts.filter((fact, index) => index >= facts.length - 60 || referencedFacts.has(fact.id)).map((fact) => ({
      id: fact.id,
      summary: fact.summary,
      confidence: fact.confidence,
      intentId: fact.intentId ?? null,
      evidenceIds: fact.evidenceIds ?? [],
    })),
    findings: Object.values(state.findings).map((finding) => ({
      id: finding.id,
      title: finding.title,
      status: finding.status,
      severity: finding.severity ?? null,
      rating: finding.rating ?? null,
      estimate: finding.estimate ?? null,
      verification: finding.verification ?? { status: 'unverified' },
      evidenceIds: finding.evidenceIds ?? [],
      intentId: finding.intentId ?? null,
      factIds: finding.factIds ?? [],
      report: reportDescriptor(finding),
    })),
    plannerNotes: state.plannerNotes || '',
    lastPlannerSummary: state.lastPlannerSummary || '',
    environment: state.environment ?? { status: 'idle', endpoints: [] },
    milestones: state.milestones.slice(-40),
    createdAt: state.createdAt,
    updatedAt: state.updatedAt,
    totals: {
      intents: count(state.intents),
      facts: count(state.facts),
      findings: count(state.findings),
      evidence: count(state.evidence),
    },
  }
}

export function createDshGateway(ctx, options = {}) {
  return new DshModelGateway(ctx, options)
}

export function createBridgeGateway(options) {
  return new BridgeModelGateway(options)
}
