import { promises as fs } from 'node:fs'
import path from 'node:path'
import { reportDescriptor } from './finding-reports.mjs'
import { Orchestrator } from './orchestrator.mjs'
import { graphOverview, addGoal, frontier, patchIntent, updateEnvironment, markFindingSkipped } from './graph.mjs'
import { BridgeModelGateway, DshModelGateway, ModelError, callModel } from './model.mjs'
import { PlannerProtocolError, deserializePlannerWatermark, runPlannerAgent, runPlannerTurn } from './planner.mjs'
import { TaskStore, listTaskIds } from './store.mjs'
import { registerService, unregisterService, activeTaskIds } from './registry.mjs'
import { runWorker, runWorkerAgent, workerAgentPrompt, workerResumePrompt } from './worker.mjs'
import { runVerifier, runVerifierAgent, verifierAgentPrompt } from './verifier.mjs'
import { builderAgentPrompt, runBuilder, runBuilderAgent, TERMINAL_ENV_STATUSES } from './builder.mjs'
import { captureDockerBaseline, cleanupOwnerContainers, composeProjectFor, teardownDockerEnvironment } from './env-docker.mjs'
import { DshSubagentRuntime } from './subagent.mjs'
import { BudgetError, runArgv, taskStorageEnv } from './tools/runtime.mjs'
import { DEFAULT_WORKER_LIMIT, normalizeWorkerLimit, workerCapacity } from './worker-limits.mjs'
import { normalizeRoleModels } from './role-models.mjs'
import { DEFAULT_VERIFY_MIN_SCORE, normalizeVerifyMinScore, triageFinding } from './verify-threshold.mjs'
import { normalizeRuntimePolicy } from './runtime-policy.mjs'
import { buildHumanReviewPatch, normalizeHumanReview } from './human-review.mjs'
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
  maxWorkerExploreSteps: 200,
  workerWrapupGraceMs: 120_000,
  coldDebounceRounds: 3,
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

export function isTaskOwnerAlive(owner, taskId, selfInstanceId = null) {
  return ownerAlive(owner, taskId, selfInstanceId)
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
    this.rawConfig = { ...config }
    this.runtimePolicyUpdated = false
    this.config = { ...DEFAULT_CONFIG, ...config }
    this.logger = logger
    this.abortController = null
    this.doing = null
    this.idleResolve = null
    this.stopReason = null
    this.startedAt = null
    this.budgetWarningEmitted = false
    this.workerLimit = normalizeWorkerLimit(store.state.workerLimit !== undefined ? store.state.workerLimit : this.config.maxWorkers)
    this.workerLimitChanges = Promise.resolve()
    this.workerQueue = []
    this.workerJobs = new Map()
    this.workerRunStates = new Map()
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

  static async start({ dir = process.cwd(), taskDir = null, title = null, goal, scope = [], constraints = [], model = null, roleModels = null, verifyMinScore = undefined, runtimePolicy = undefined, gateway = null, runtime = null, mainAgent = null, config = {}, logger = null }) {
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
      mainSessionId: mainAgent?.id ?? null,
      roleModels: normalizeRoleModels(roleModels),
      verifyMinScore: normalizeVerifyMinScore(verifyMinScore),
      runtimePolicy: normalizeRuntimePolicy(runtimePolicy),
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
    const hasVerifyingFinding = Object.values(store.state.findings ?? {}).some((finding) => finding?.verification?.status === 'verifying')
    const needsRecovery = store.state.status === 'running' || hasRunningIntent || hasVerifyingFinding || Boolean(owner)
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
    for (const finding of Object.values(this.store.state.findings ?? {})) {
      if (finding?.verification?.status !== 'verifying') continue
      await this.store.append({
        type: 'finding_updated',
        payload: {
          id: finding.id,
          patch: {
            verification: {
              ...(finding.verification ?? {}),
              status: 'unverified',
              interrupted: true,
            },
          },
        },
      })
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
    if (this.mainAgent?.id && !this.store.state.mainSessionId) {
      await this.store.patchTask({ mainSessionId: this.mainAgent.id }).catch(() => {})
    }
    this.startedAt = Date.now()
    this.budgetWarningEmitted = false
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
    let wrapupNudges = 0
    return () => {
      const current = this.store.state.intents[intentId]
      if (!current || ['done', 'failed', 'cancelled'].includes(current.status)) return null
      if (this.budgetExhausted()) return null
      if (this.isWorkerWrappingUp(intentId)) {
        if (wrapupNudges >= 2) return null
        wrapupNudges += 1
        return this.workerWrapupNotice(intentId)
      }
      if (nudges >= 2) return null
      nudges += 1
      return 'Protocol reminder: a plain-text reply cannot settle an intent. Call `finish(status, summary)` now with what you observed, or continue with tools.'
    }
  }

  workerWrapupNotice(intentId = null) {
    const maxSteps = this.maxWorkerExploreSteps ?? 200
    const graceMs = this.workerWrapupGraceMs ?? 120_000
    const graceSec = Math.max(1, Math.round(graceMs / 1000))
    const runState = intentId ? this.workerRunStates.get(intentId) : null
    const remainingSec = runState?.wrapupStartedAt && Number.isFinite(graceMs)
      ? Math.max(1, Math.ceil((graceMs - (Date.now() - runState.wrapupStartedAt)) / 1000))
      : graceSec
    return `单意图探索已满 ${maxSteps} 次工具调用，现已进入「禁探测、只写回」临终抢救阶段（剩余宽限约 ${remainingSec} 秒）。所有探测工具（list_task_dir / read_task_file / grep_task_dir / run_command / http_request / docker_logs）已禁用。请勿再尝试探测，立即：(1) 用 record_evidence / add_fact 将已确认的攻击面路由（category="attack_surface"）、未解锁高危 Sink（category="candidate_sink"）、已证伪死胡同（category="dead_end"）及尚未测完的待续派子方向写回图谱；(2) 若已实锤漏洞则调 report_finding；(3) 最后调用 finish(status="done", summary=...) 总结成果与剩余方向。`
  }

  beginWorkerRun(intentId, parentSignal = null, onGraceAbort = null, { initialSteps = 0 } = {}) {
    this.endWorkerRun(intentId)
    const controller = new AbortController()
    const onParentAbort = () => controller.abort(parentSignal?.reason ?? abortError())
    if (parentSignal) {
      if (parentSignal.aborted) controller.abort(parentSignal.reason ?? abortError())
      else parentSignal.addEventListener('abort', onParentAbort, { once: true })
    }
    const runState = {
      intentId,
      steps: Math.max(0, Number(initialSteps) || 0),
      wrappingUp: false,
      wrapupStartedAt: null,
      graceTimedOut: false,
      graceTimer: null,
      controller,
      signal: controller.signal,
      onGraceAbort,
      cleanupParentAbort: parentSignal ? () => parentSignal.removeEventListener('abort', onParentAbort) : null,
    }
    this.workerRunStates.set(intentId, runState)
    return runState
  }

  endWorkerRun(intentId) {
    const existing = this.workerRunStates.get(intentId)
    if (!existing) return
    if (existing.graceTimer) {
      clearTimeout(existing.graceTimer)
      existing.graceTimer = null
    }
    existing.cleanupParentAbort?.()
    this.workerRunStates.delete(intentId)
  }

  clearAllWorkerRuns() {
    for (const id of [...this.workerRunStates.keys()]) {
      this.endWorkerRun(id)
    }
  }

  isWorkerWrappingUp(intentId) {
    return Boolean(this.workerRunStates.get(intentId)?.wrappingUp)
  }

  enterWorkerWrapup(intentId) {
    let runState = this.workerRunStates.get(intentId)
    if (!runState) {
      runState = this.beginWorkerRun(intentId, null)
    }
    if (!runState.wrappingUp) {
      runState.wrappingUp = true
      runState.wrapupStartedAt = Date.now()
      const graceMs = this.workerWrapupGraceMs
      void this.store.append({
        type: 'milestone',
        payload: {
          kind: 'worker_wrapup_started',
          intentId,
          steps: runState.steps,
          graceMs: Number.isFinite(graceMs) ? graceMs : null,
        },
      }).catch(() => {})
      if (typeof graceMs === 'number' && Number.isFinite(graceMs) && graceMs > 0) {
        runState.graceTimer = setTimeout(() => {
          const current = this.store.state.intents[intentId]
          if (!current || ['done', 'failed', 'cancelled'].includes(current.status)) return
          if (this.closed || this.store.state.status !== 'running' || this.stopReason) return
          runState.graceTimedOut = true
          runState.controller.abort(abortError('worker wrap-up grace period expired'))
          void Promise.resolve(runState.onGraceAbort?.()).catch(() => {})
        }, graceMs)
        runState.graceTimer.unref?.()
      }
    }
    return this.workerWrapupNotice(intentId)
  }

  recordWorkerToolStep(intentId, toolName) {
    if (!intentId || toolName === 'finish') return null
    const maxSteps = this.maxWorkerExploreSteps
    if (typeof maxSteps !== 'number' || !Number.isFinite(maxSteps) || maxSteps <= 0) return null
    let runState = this.workerRunStates.get(intentId)
    if (!runState) {
      runState = this.beginWorkerRun(intentId, null)
    }
    if (runState.wrappingUp) return null
    runState.steps += 1
    if (runState.steps < maxSteps) return null
    const current = this.store.state.intents[intentId]
    if (current && ['done', 'failed', 'cancelled'].includes(current.status)) return null
    return this.enterWorkerWrapup(intentId)
  }

  async settleWorkerGraceTimeout(intentId) {
    const current = this.store.state.intents[intentId]
    if (!current || ['done', 'failed', 'cancelled'].includes(current.status)) return current
    const runState = this.workerRunStates.get(intentId)
    const salvagedFacts = Object.values(this.store.state.facts ?? {}).filter((f) => f.intentId === intentId).length
    const salvagedFindings = Object.values(this.store.state.findings ?? {}).filter((f) => f.intentId === intentId).length
    const salvaged = salvagedFacts > 0 || salvagedFindings > 0
    const status = salvaged ? 'done' : 'failed'
    const maxSteps = this.maxWorkerExploreSteps ?? 200
    const graceSec = Math.max(1, Math.round((this.workerWrapupGraceMs ?? 120_000) / 1000))
    const result = runState?.graceTimedOut
      ? `Worker reached ${maxSteps}-step exploration budget and ${graceSec}s wrap-up grace timeout before calling finish (salvaged ${salvagedFacts} fact(s), ${salvagedFindings} finding(s)). Inspect yielded facts and dispatch focused follow-up intents for remaining avenues.`
      : `Worker reached ${maxSteps}-step exploration budget and ended wrap-up without calling finish (salvaged ${salvagedFacts} fact(s), ${salvagedFindings} finding(s)).`
    await patchIntent(this.store, intentId, {
      status,
      result,
      settledBy: 'wrapup_timeout',
    })
    await this.store.append({
      type: 'milestone',
      payload: {
        kind: 'intent_settled',
        intentId,
        status,
        settledBy: 'wrapup_timeout',
        salvagedFacts,
        salvagedFindings,
      },
    })
    return this.store.state.intents[intentId]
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

  resolveDelegationParent(candidateParent = null, subagents = null) {
    const activeSubagents = subagents ?? this.runtime?.subagents ?? null
    const fallbackParent = this.runtime?.parent ?? this.mainAgent ?? null
    if (!candidateParent) return fallbackParent
    if (typeof activeSubagents?.rootOf === 'function') {
      try {
        activeSubagents.rootOf(candidateParent)
        return candidateParent
      } catch {
        if (fallbackParent && fallbackParent !== candidateParent) {
          try {
            activeSubagents.rootOf(fallbackParent)
            return fallbackParent
          } catch {
            // Fall through to candidateParent
          }
        }
      }
    }
    return candidateParent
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
   * run concurrently; queued intents are ordered by priority DESC (FIFO on ties).
   */
  intentPriority(intentId) {
    const raw = this.store.state.intents[intentId]?.priority
    return Number.isFinite(raw) ? raw : 5
  }

  insertWorkerQueue(job, { front = false } = {}) {
    const prio = this.intentPriority(job.intentId)
    let index = this.workerQueue.length
    for (let i = 0; i < this.workerQueue.length; i += 1) {
      const existingPrio = this.intentPriority(this.workerQueue[i].intentId)
      if (front ? prio >= existingPrio : prio > existingPrio) {
        index = i
        break
      }
    }
    this.workerQueue.splice(index, 0, job)
    return index + 1
  }

  shiftNextWorkerJob() {
    if (this.workerQueue.length === 0) return null
    let bestIndex = 0
    let bestPrio = this.intentPriority(this.workerQueue[0].intentId)
    for (let i = 1; i < this.workerQueue.length; i += 1) {
      const prio = this.intentPriority(this.workerQueue[i].intentId)
      if (prio > bestPrio) {
        bestPrio = prio
        bestIndex = i
      }
    }
    return this.workerQueue.splice(bestIndex, 1)[0] ?? null
  }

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
      // Wait for the initial status write, not for the job to finish.
      await this.store.writeChain
      return { queued: false, intentId, activeWorkers: this.workerJobs.size, workerLimit: this.workerLimit, queueDepth: this.workerQueue.length }
    }
    const position = this.insertWorkerQueue(job)
    return {
      queued: true,
      intentId,
      position,
      activeWorkers: this.workerJobs.size,
      workerLimit: this.workerLimit,
      queueDepth: this.workerQueue.length,
    }
  }

  async enqueueInterruptedVerifications(signal = null) {
    const results = []
    for (const finding of Object.values(this.store.state.findings ?? {})) {
      const ver = finding?.verification
      if (!ver) continue
      if (ver.status === 'verifying' || (ver.status === 'unverified' && ver.interrupted)) {
        if (this.verifierJobs.has(finding.id) || this.verifierQueue.some((job) => job.findingId === finding.id)) continue
        results.push(await this.enqueueVerifier({ findingId: finding.id, auto: false, signal }))
      }
    }
    return results
  }

  needsImmediatePlannerOnStart() {
    const state = this.store.state
    const plannerSessionId = typeof state.plannerSessionId === 'string' ? state.plannerSessionId.trim() : ''
    if (!plannerSessionId) return true
    const canResume = typeof this.runtime?.canResumeSession === 'function'
      ? this.runtime.canResumeSession()
      : typeof this.runtime?.agents?.resume === 'function'
    if (!canResume) return true
    if (!this.hasActiveWork()) return true
    const meta = state.plannerSessionMeta
    if (!meta || meta.sessionId !== plannerSessionId || meta.parked !== true) return true
    if ((state.goals ?? []).some((goal) => goal.status === 'open' && goal.reopenedAt)) return true
    const watermark = deserializePlannerWatermark(meta.watermark)
    if (!watermark) return true
    if ((state.hints?.length ?? 0) > watermark.hintCount) return true
    for (const factId of Object.keys(state.facts ?? {})) {
      if (!watermark.factIds.has(factId)) return true
    }
    for (const finding of Object.values(state.findings ?? {})) {
      const prev = watermark.findingSnapshots.get(finding.id)
      if (!prev) return true
      const curVer = finding.verification?.status ?? 'unverified'
      if (prev.status !== finding.status) return true
      if (prev.verificationStatus !== curVer && curVer !== 'verifying') return true
    }
    const env = state.environment ?? { status: 'idle', endpoints: [] }
    const prevEnv = watermark.envSnapshot
    if (
      prevEnv
      && (
        prevEnv.status !== (env.status ?? 'idle')
        || prevEnv.endpointsKey !== JSON.stringify(env.endpoints ?? [])
        || prevEnv.notes !== (env.notes ?? '')
        || prevEnv.blocker !== (env.blocker ?? null)
      )
    ) {
      return true
    }
    for (const intent of Object.values(state.intents ?? {})) {
      const prev = watermark.intentSnapshots.get(intent.id)
      if (!prev) return true
      if (['done', 'failed'].includes(intent.status) && (prev.status !== intent.status || prev.result !== (intent.result ?? null))) {
        return true
      }
    }
    return false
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
            this.insertWorkerQueue(job, { front: true })
          }
          return { intentId: job.intentId, status: 'pending', requeuedForCapacity: true }
        }
        // Includes failures before runWorkerAsPlanner enters its own try block
        // (prompt construction, state writes, etc.). Never leave a ghost running.
        const current = this.store.state.intents[job.intentId]
        if (current && ['pending', 'running'].includes(current.status)) {
          const aborted = isAbortError(error) || this.abortController?.signal.aborted || Boolean(this.stopReason)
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
      if (isAbortError(error) || taskSignal?.aborted || this.stopReason) {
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
          this.insertWorkerQueue({
            intentId: job.intentId,
            parent: job.parent,
            subagents: job.subagents,
            preset: job.preset,
            signal: job.signal,
            usePlannerSpawn: job.usePlannerSpawn,
          }, { front: true })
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
        const reason = triage.reason === 'high_privileges'
          ? `预估利用前置条件需要高权限/管理员权限（PR:H，预估 CVSS ${triage.score.toFixed(1)}），未自动复核；如需复核（例如属于攻击链环节）可在控制台点击“仍要复核”，或由 Planner 调用 verify_finding。`
          : `预估 CVSS ${triage.score.toFixed(1)} 低于复核阈值 ${triage.threshold.toFixed(1)}，判定为低价值，未自动复核；如需复核可在控制台点击“仍要复核”，或由 Planner 调用 verify_finding。`
        await markFindingSkipped(this.store, findingId, { reason, threshold: triage.threshold, triageReason: triage.reason })
        await this.store.append({ type: 'milestone', payload: { kind: 'verification_skipped', findingId, score: triage.score, threshold: triage.threshold, reason: triage.reason } })
        this.notifyProgress()
        return { findingId, queued: false, skipped: true, status: 'skipped', triageReason: triage.reason, estimateScore: triage.score, threshold: triage.threshold }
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
        const effectiveParent = this.resolveDelegationParent(parent, subagents)
        runtime = new DshSubagentRuntime({
          subagents,
          parent: effectiveParent,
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
      if (isAbortError(error) || taskSignal?.aborted || this.stopReason) {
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
                  interrupted: true,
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
        const effectiveParent = this.resolveDelegationParent(parent, subagents)
        runtime = new DshSubagentRuntime({
          subagents,
          parent: effectiveParent,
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
        const storageProc = taskStorageEnv(this.store)
        const fallbackCwd = storageProc.tmpDir ?? envDir
        const runCmd = async ({ argv, cwd = fallbackCwd, timeoutMs = 10_000 }) => {
          if (typeof this.dockerRunner === 'function') {
            return this.dockerRunner({ argv, cwd, timeoutMs, env: storageProc.env })
          }
          return runArgv({ argv, cwd, timeoutMs, env: storageProc.env, tmpDir: storageProc.tmpDir })
        }
        const baseline = await captureDockerBaseline({ runCmd, cwd: fallbackCwd })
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
    const storageProc = taskStorageEnv(this.store)
    const fallbackCwd = storageProc.tmpDir ?? envDir
    const runCmd = async ({ argv, cwd = fallbackCwd, timeoutMs = 20_000 }) => {
      if (typeof this.dockerRunner === 'function') {
        return this.dockerRunner({ argv, cwd, timeoutMs, env: storageProc.env })
      }
      return runArgv({ argv, cwd, timeoutMs, env: storageProc.env, tmpDir: storageProc.tmpDir })
    }
    await cleanupOwnerContainers({
      taskId: this.store.taskId,
      ownerId: clean,
      runCmd,
      cwd: fallbackCwd,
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
    const storageProc = taskStorageEnv(this.store)
    const fallbackCwd = storageProc.tmpDir ?? envDir
    const runCmd = async ({ argv, cwd = fallbackCwd, timeoutMs = 30_000 }) => {
      if (typeof this.dockerRunner === 'function') {
        return this.dockerRunner({ argv, cwd, timeoutMs, env: storageProc.env })
      }
      return runArgv({
        argv,
        cwd,
        timeoutMs,
        env: { ...storageProc.env, COMPOSE_PROJECT_NAME: env?.composeProject ?? '' },
        tmpDir: storageProc.tmpDir,
      })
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
      const job = this.shiftNextWorkerJob()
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

  get runtimePolicy() {
    return normalizeRuntimePolicy(this.store.state.runtimePolicy)
  }

  get maxWorkerExploreSteps() {
    if (!this.runtimePolicyUpdated && Object.hasOwn(this.rawConfig, 'maxWorkerExploreSteps')) {
      return this.rawConfig.maxWorkerExploreSteps
    }
    return this.runtimePolicy.maxWorkerExploreSteps
  }

  get workerWrapupGraceMs() {
    if (!this.runtimePolicyUpdated && Object.hasOwn(this.rawConfig, 'workerWrapupGraceMs')) {
      return this.rawConfig.workerWrapupGraceMs
    }
    return this.runtimePolicy.workerWrapupGraceSeconds * 1000
  }

  get coldDebounceRounds() {
    if (!this.runtimePolicyUpdated && Object.hasOwn(this.rawConfig, 'coldDebounceRounds')) {
      return this.rawConfig.coldDebounceRounds
    }
    return this.runtimePolicy.coldDebounceRounds
  }

  async setRuntimePolicy(policy) {
    const next = normalizeRuntimePolicy(policy)
    const operation = this.workerLimitChanges.then(() => this.applyRuntimePolicy(next))
    this.workerLimitChanges = operation.catch(() => {})
    return operation
  }

  async applyRuntimePolicy(next) {
    this.assertNotArchived('修改运行策略')
    const acquired = !this.owner
    await this.acquireOwnership()
    try {
      await this.store.append({ type: 'task_patch', payload: { patch: { runtimePolicy: next } } })
      this.runtimePolicyUpdated = true
      return this.status()
    } finally { if (acquired && !this.doing) await this.releaseOwnership() }
  }

  async setVerifyMinScore(score) {
    const next = normalizeVerifyMinScore(score)
    const operation = this.workerLimitChanges.then(() => this.applyVerifyMinScore(next))
    this.workerLimitChanges = operation.catch(() => {})
    return operation
  }

  async applyVerifyMinScore(next) {
    this.assertNotArchived('修改复核阈值')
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
    this.assertNotArchived('修改角色模型')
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
    this.assertNotArchived('修改并发上限')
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
    const existingSessionId = typeof intent.workerSessionId === 'string' && intent.workerSessionId.trim()
      ? intent.workerSessionId.trim()
      : null
    const effectiveParent = this.resolveDelegationParent(parent, subagents)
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
    const canResume = Boolean(existingSessionId && typeof this.runtime?.agents?.resume === 'function')
    const priorSteps = canResume ? (Number(store.state.stats?.workerToolCalls?.[intentId] ?? 0) || 0) : 0
    const maxSteps = this.maxWorkerExploreSteps
    const resumeAtStepCeiling = Boolean(canResume && typeof maxSteps === 'number' && Number.isFinite(maxSteps) && maxSteps > 0 && priorSteps >= maxSteps)
    const initialSteps = resumeAtStepCeiling ? maxSteps : priorSteps
    let runtime
    const runState = this.beginWorkerRun(intentId, taskSignal, () => runtime?.terminateSessions?.(), { initialSteps })
    let wrapupNotice = null
    if (resumeAtStepCeiling) {
      wrapupNotice = this.enterWorkerWrapup(intentId)
    }
    const prompt = canResume
      ? workerResumePrompt(store.state, store.state.intents[intentId], { usedSteps: priorSteps, maxSteps, wrapupNotice })
      : await workerAgentPrompt(store.state, store.state.intents[intentId])
    const fallbackPrompt = canResume ? () => workerAgentPrompt(store.state, store.state.intents[intentId]) : null
    const key = `worker:${intentId}:${newId('agent')}`
    const label = `vulfinder-worker-${intentId}`
    this.activeAgents.set(key, { key, role: 'worker', label, intentId, startedAt: nowIso() })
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
        parent: effectiveParent,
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
        fallbackPrompt,
        resumeSessionId: canResume ? existingSessionId : null,
        onSessionStarted: async (childId, { resumed } = {}) => {
          const activeEntry = this.activeAgents.get(key)
          if (activeEntry) activeEntry.sessionId = childId
          if (childId && store.state.intents[intentId]?.workerSessionId !== childId) {
            await patchIntent(store, intentId, { workerSessionId: childId })
          }
          if (resumed) {
            await store.append({
              type: 'milestone',
              payload: { kind: 'agent_resumed', role: 'worker', intentId, sessionId: childId },
            }).catch(() => {})
          }
        },
        signal: runState.signal,
        label,
        model: this.modelForRole('worker'),
        onTurnStopping: this.makeWorkerTurnStoppingGuard(intentId),
        onUsage: (info) => this.recordAgentUsage(info),
      })
      const current = store.state.intents[intentId]
      if (current && !['done', 'failed', 'cancelled'].includes(current.status)) {
        if (this.stopReason || (taskSignal?.aborted && !runState.graceTimedOut)) {
          throw abortError()
        }
        if (runState.wrappingUp) {
          await this.settleWorkerGraceTimeout(intentId)
        } else {
          await patchIntent(store, intentId, {
            status: 'failed',
            result: 'worker subagent returned without calling finish',
            settledBy: 'runtime',
          })
        }
      }
      return { intentId, status: store.state.intents[intentId]?.status ?? 'unknown', childId: result.childId ?? null, resumed: Boolean(result.resumed) }
    } catch (error) {
      const current = store.state.intents[intentId]
      if (isAbortError(error) || ((taskSignal?.aborted || this.stopReason) && !runState.graceTimedOut)) {
        if (runState.graceTimedOut && !taskSignal?.aborted && !this.stopReason) {
          await this.settleWorkerGraceTimeout(intentId)
          return { intentId, status: store.state.intents[intentId]?.status ?? 'failed', reason: 'wrapup_timeout' }
        }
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
          this.insertWorkerQueue({
            intentId: job.intentId,
            parent: job.parent,
            subagents: job.subagents,
            preset: job.preset,
            signal: job.signal,
            usePlannerSpawn: job.usePlannerSpawn,
          }, { front: true })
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
      this.endWorkerRun(intentId)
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

  async closePlannerSession({ rotate = false } = {}) {
    const session = this.plannerSession
    this.plannerSession = null
    if (rotate && (this.store?.state?.plannerSessionId || this.store?.state?.plannerSessionMeta)) {
      await this.store.patchTask({ plannerSessionId: null, plannerSessionMeta: null }).catch(() => {})
    }
    if (session?.handle) {
      await session.handle.close().catch(() => {})
    }
  }

  /**
   * Run one Planner round, reusing the live persistent Planner session with a
   * compact incremental delta prompt whenever possible, or resuming the
   * persisted `plannerSessionId` across task interruptions. Automatically
   * rotates after `maxPlannerRoundsPerSession` or falls back to a fresh session
   * if the host runtime does not support persistent/resumable sessions.
   */
  async runPlannerSessionRound({
    buildInitialPrompt,
    buildDeltaPrompt,
    buildResumePrompt = null,
    captureWatermark,
    serializeWatermark = null,
    mergeOwnDispatches = null,
    signal,
  }) {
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
        await this.closePlannerSession({ rotate: expired || modelChanged })
      }
    }

    const liveMeta = {
      workerLimit: this.workerLimit,
      activeWorkers: this.workerJobs.size,
      queuedWorkers: this.workerQueue.length,
      verifyingCount: this.verifierJobs.size + this.verifierQueue.length,
    }

    if (this.plannerSession?.handle?.reusable) {
      const session = this.plannerSession
      const nextRound = session.rounds + 1
      const deliveredWatermark = captureWatermark()
      const deltaPrompt = buildDeltaPrompt(session.watermark, {
        ...liveMeta,
        sessionRound: nextRound,
      })
      if (!deltaPrompt) return { skipped: true, reason: 'no_new_updates' }
      const key = `planner:main:${newId('agent')}`
      const label = 'vulfinder-planner'
      this.activeAgents.set(key, { key, role: 'planner', label, intentId: null, sessionId: session.childId ?? null, startedAt: nowIso() })
      if (session.childId && serializeWatermark) {
        await this.store.patchTask({
          plannerSessionMeta: {
            sessionId: session.childId,
            rounds: session.rounds,
            parked: false,
            watermark: serializeWatermark(session.watermark),
          },
        }).catch(() => {})
      }
      try {
        const result = await session.handle.send(deltaPrompt, signal)
        session.rounds = nextRound
        session.watermark = mergeOwnDispatches ? mergeOwnDispatches(deliveredWatermark) : deliveredWatermark
        if (session.childId) {
          await this.store.patchTask({
            plannerSessionMeta: {
              sessionId: session.childId,
              rounds: nextRound,
              parked: Boolean(session.handle.reusable),
              watermark: serializeWatermark ? serializeWatermark(session.watermark) : null,
            },
          }).catch(() => {})
        }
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
    const persistedSessionId = typeof this.store.state.plannerSessionId === 'string' && this.store.state.plannerSessionId.trim()
      ? this.store.state.plannerSessionId.trim()
      : null
    const persistedMeta = persistedSessionId && this.store.state.plannerSessionMeta?.sessionId === persistedSessionId
      ? this.store.state.plannerSessionMeta
      : null
    const persistedRounds = Number(persistedMeta?.rounds ?? 1) || 1
    const persistedExpired = Number.isFinite(maxPerSession) && maxPerSession > 0 && persistedRounds >= maxPerSession
    const runtimeCanResume = typeof this.runtime.canResumeSession === 'function'
      ? this.runtime.canResumeSession()
      : typeof this.runtime.agents?.resume === 'function'
    const shouldResumePlanner = Boolean(persistedSessionId && !persistedExpired && runtimeCanResume)

    const deliveredWatermark = captureWatermark()
    const nextResumeRound = persistedRounds + 1
    const prompt = shouldResumePlanner && typeof buildResumePrompt === 'function'
      ? buildResumePrompt(persistedMeta, { ...liveMeta, sessionRound: nextResumeRound })
      : await buildInitialPrompt()
    const fallbackPrompt = shouldResumePlanner ? buildInitialPrompt : null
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
        fallbackPrompt,
        resumeSessionId: shouldResumePlanner ? persistedSessionId : null,
        onSessionStarted: async (childId, { resumed } = {}) => {
          const activeEntry = this.activeAgents.get(key)
          if (activeEntry) activeEntry.sessionId = childId
          if (childId) {
            await this.store.patchTask({
              plannerSessionId: childId,
              plannerSessionMeta: {
                sessionId: childId,
                rounds: resumed ? persistedRounds : 0,
                parked: false,
                watermark: resumed ? (persistedMeta?.watermark ?? null) : null,
              },
            }).catch(() => {})
          }
          if (resumed) {
            await this.store.append({
              type: 'milestone',
              payload: { kind: 'agent_resumed', role: 'planner', intentId: null, sessionId: childId },
            }).catch(() => {})
          }
        },
        signal,
        label,
        model: plannerModel,
        onUsage: (info) => this.recordAgentUsage(info),
      })
      const completedRounds = handle.resumed ? nextResumeRound : 1
      const mergedWatermark = mergeOwnDispatches ? mergeOwnDispatches(deliveredWatermark) : deliveredWatermark
      if (handle.childId) {
        await this.store.patchTask({
          plannerSessionId: handle.childId,
          plannerSessionMeta: {
            sessionId: handle.childId,
            rounds: completedRounds,
            parked: Boolean(handle.reusable),
            watermark: serializeWatermark ? serializeWatermark(mergedWatermark) : null,
          },
        })
      }
      if (handle.reusable) {
        this.plannerSession = {
          handle,
          watermark: mergedWatermark,
          rounds: completedRounds,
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

  async runAgent(role, { prompt, fallbackPrompt = null, resumeSessionId = null, onSessionStarted = null, signal, intentId = null, onTurnStopping = null }) {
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
        fallbackPrompt,
        resumeSessionId,
        onSessionStarted: async (childId, meta) => {
          const activeEntry = this.activeAgents.get(key)
          if (activeEntry) activeEntry.sessionId = childId
          if (typeof onSessionStarted === 'function') {
            await onSessionStarted(childId, meta)
          }
        },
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
  assertNotArchived(action = '执行该操作') {
    if (this.store?.state?.archived) {
      throw Object.assign(
        new Error(`该任务处于归档只读模式，无法${action}；请先解除归档后再操作。`),
        { statusCode: 409 },
      )
    }
  }

  budgetExhausted() {
    if (
      this.startedAt
      && typeof this.config.maxSeconds === 'number'
      && Number.isFinite(this.config.maxSeconds)
    ) {
      const elapsedMs = Date.now() - this.startedAt
      const limitMs = this.config.maxSeconds * 1000
      if (limitMs > 0 && !this.budgetWarningEmitted && elapsedMs >= limitMs * 0.8 && elapsedMs <= limitMs) {
        this.budgetWarningEmitted = true
        void this.store.append({
          type: 'milestone',
          payload: {
            kind: 'budget_warning',
            elapsedSeconds: Math.floor(elapsedMs / 1000),
            maxSeconds: this.config.maxSeconds,
            percent: Math.min(100, Math.round((elapsedMs / limitMs) * 100)),
          },
        }).catch(() => {})
      }
      if (elapsedMs > limitMs) {
        return `task exceeded ${this.config.maxSeconds}s wall-clock budget`
      }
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
    this.assertNotArchived('暂停任务')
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
    // Persist final cancellation callbacks before returning the paused state.
    await this.store.flush()
    if (acquired) await this.releaseOwnership()
    return this.status()
  }

  async resume({ hint = null } = {}) {
    this.assertNotArchived('恢复任务')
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
      if (status === 'cancelled') {
        for (const intent of Object.values(this.store.state.intents ?? {})) {
          if (intent.status !== 'cancelled') continue
          await patchIntent(this.store, intent.id, {
            status: 'pending',
            recoveredFrom: 'cancelled',
            recoveredAt: nowIso(),
            cancelledAt: null,
            ...(intent.result === 'task cancelled' ? { result: null } : {}),
          })
        }
      }
      for (const finding of Object.values(this.store.state.findings ?? {})) {
        if (finding?.verification?.status === 'verifying') {
          await this.store.append({
            type: 'finding_updated',
            payload: {
              id: finding.id,
              patch: {
                verification: {
                  ...(finding.verification ?? {}),
                  status: 'unverified',
                  interrupted: true,
                },
              },
            },
          })
        }
      }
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
    this.assertNotArchived('终止任务')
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
      runtimePolicy: normalizeRuntimePolicy(state.runtimePolicy),
      updatedAt: state.updatedAt,
    }
  }

  snapshot() {
    return this.store.snapshot()
  }

  async setFindingHumanReview(findingId, { status, note } = {}) {
    this.assertNotArchived('修改人工审核状态')
    const id = String(findingId ?? '').trim()
    if (!id || !Object.hasOwn(this.store.state.findings ?? {}, id)) {
      throw Object.assign(new Error('finding not found'), { statusCode: 404 })
    }
    const existing = this.store.state.findings[id]
    const patch = buildHumanReviewPatch(existing, { status, note })
    await this.store.append({
      type: 'finding_updated',
      payload: {
        id,
        patch,
      },
    })
    await this.store.flush()
    return {
      taskId: this.store.state.taskId,
      findingId: id,
      humanReview: patch.humanReview,
      humanVerified: patch.humanVerified,
      humanVerifiedAt: patch.humanVerifiedAt,
    }
  }

  async setFindingHumanVerified(findingId, verified) {
    return this.setFindingHumanReview(findingId, {
      status: Boolean(verified) ? 'confirmed' : 'pending',
    })
  }

  async setArchived(archived) {
    if (this.ownedElsewhere) throw Object.assign(new Error('任务由其他进程运行，无法更改归档状态'), { statusCode: 409 })
    const next = Boolean(archived)
    if (next && (this.doing || this.store.state.status === 'running')) {
      throw Object.assign(new Error('运行中的任务无法设为归档只读，请先暂停或等待任务结束。'), { statusCode: 409 })
    }
    const archivedAt = next ? nowIso() : null
    const patch = {
      archived: next,
      archivedAt,
      ...(next && !this.store.state.archiveMeta ? { archiveMeta: { source: 'local', archivedAt } } : {}),
    }
    await this.store.patchTask(patch)
    await this.store.append({
      type: 'milestone',
      payload: { kind: next ? 'task_archived' : 'task_unarchived' },
    })
    await this.store.flush()
    return {
      taskId: this.store.state.taskId,
      archived: next,
      archivedAt,
    }
  }

  /**
   * Read-only projection for the sidebar console. It intentionally avoids the
   * full event log: a 2s browser poll must stay small even for a long task.
   */
  dashboard() {
    const view = dashboardFromState(this.store.state, [...this.activeAgents.values()], this.workerLimit, this.workerQueue.length)
    // The wall-clock limit is per run. File-only history has no reliable run timer.
    if (this.startedAt != null && (view.status === 'running' || view.status === 'paused_budget')) {
      view.timeBudget = {
        maxSeconds: this.config.maxSeconds,
        elapsedSeconds: view.status === 'running' ? Math.max(0, Math.floor((Date.now() - this.startedAt) / 1000)) : null,
      }
    }
    return view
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
    this.clearAllWorkerRuns()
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
    runtimePolicy: normalizeRuntimePolicy(state.runtimePolicy),
    mainSessionId: state.mainSessionId ?? null,
    plannerSessionId: state.plannerSessionId ?? null,
    archived: Boolean(state.archived),
    archivedAt: state.archivedAt ?? null,
    archiveMeta: state.archiveMeta ?? null,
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
      workerSessionId: intent.workerSessionId ?? null,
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
    findings: Object.values(state.findings).map((finding) => {
      const humanReview = normalizeHumanReview(finding)
      return {
        id: finding.id,
        title: finding.title,
        status: finding.status,
        severity: finding.severity ?? null,
        rating: finding.rating ?? null,
        estimate: finding.estimate ?? null,
        verification: finding.verification ?? { status: 'unverified' },
        humanReview,
        humanVerified: Boolean(finding.humanVerified ?? (humanReview.status === 'confirmed' || humanReview.status === 'fixed' || humanReview.status === 'submitted')),
        humanVerifiedAt: finding.humanVerifiedAt ?? (humanReview.status === 'confirmed' || humanReview.status === 'fixed' || humanReview.status === 'submitted' ? humanReview.reviewedAt : null),
        createdAt: finding.createdAt ?? null,
        updatedAt: finding.updatedAt ?? null,
        evidenceIds: finding.evidenceIds ?? [],
        intentId: finding.intentId ?? null,
        factIds: finding.factIds ?? [],
        report: reportDescriptor(finding),
      }
    }),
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
