import { randomUUID } from 'node:crypto'
import { bindRoleChild, releaseRoleChild } from './registry.mjs'
import { isAbortError, newId, throwIfAborted } from './util.mjs'

export class SubagentRuntimeError extends Error {
  constructor(message, options = {}) {
    super(message, options)
    this.name = 'SubagentRuntimeError'
    this.code = 'SUBAGENT_RUNTIME'
    if (options.stopReason !== undefined) this.stopReason = options.stopReason
    if (options.diagnostic !== undefined) this.diagnostic = options.diagnostic
  }
}

export function agentResultError(result, name = 'subagent') {
  if (!result || typeof result !== 'object') return null
  const stopReason = typeof result.stopReason === 'string' ? result.stopReason.trim() : ''
  const rawDiag = typeof result.diagnostic === 'string'
    ? result.diagnostic
    : (typeof result.error === 'string'
        ? result.error
        : (typeof result.error?.message === 'string' ? result.error.message : ''))
  const diagnostic = rawDiag.trim()
  if (!stopReason || stopReason === 'completed' || stopReason === 'end_turn' || stopReason === 'stop' || stopReason === 'aborted' || stopReason === 'cancelled') {
    return null
  }
  const message = diagnostic
    ? `subagent ${name} stopped (${stopReason}): ${diagnostic}`
    : `subagent ${name} stopped with ${stopReason}`
  return new SubagentRuntimeError(message, {
    stopReason,
    diagnostic: diagnostic || null,
  })
}

const NON_TEXT_CHUNK_TYPES = new Set([
  'reasoning',
  'reasoning-delta',
  'reasoning_delta',
  'thinking',
  'thinking-delta',
  'thinking_delta',
  'tool-call',
  'tool_call',
  'tool-call-start',
  'tool-call-delta',
  'tool-call-end',
  'tool-input-delta',
  'input_json_delta',
  'signature',
  'signature-delta',
  'redacted-thinking',
])

function createAssistantTextTracker() {
  let stepChunks = []
  let blockTypes = new Map()
  let currentBlockType = null
  return {
    reset() {
      stepChunks = []
      blockTypes = new Map()
      currentBlockType = null
    },
    push(chunk) {
      if (!chunk || typeof chunk !== 'object') return
      if (chunk.type === 'block-start') {
        const blockType = typeof chunk.blockType === 'string'
          ? chunk.blockType
          : (typeof chunk.block?.type === 'string' ? chunk.block.type : null)
        if (chunk.index != null) blockTypes.set(chunk.index, blockType)
        currentBlockType = blockType
        return
      }
      if (chunk.type === 'block-end') {
        if (chunk.index != null) blockTypes.delete(chunk.index)
        currentBlockType = null
        return
      }
      const chunkType = typeof chunk.type === 'string' ? chunk.type : ''
      if (chunkType && NON_TEXT_CHUNK_TYPES.has(chunkType)) return
      if (typeof chunk.blockType === 'string' && chunk.blockType !== 'text') return
      const activeBlock = chunk.index != null ? blockTypes.get(chunk.index) : currentBlockType
      if (activeBlock && activeBlock !== 'text') return
      if (
        chunkType === 'text'
        || chunkType === 'text-delta'
        || chunkType === 'text_delta'
        || activeBlock === 'text'
        || (!chunkType && !activeBlock)
      ) {
        if (typeof chunk.text === 'string') stepChunks.push(chunk.text)
        else if (typeof chunk.delta === 'string') stepChunks.push(chunk.delta)
      }
    },
    flush() {
      const joined = stepChunks.join('')
      this.reset()
      return joined
    },
  }
}

function textFromAgentResult(result) {
  if (result == null) return ''
  if (typeof result === 'string') return result
  if (typeof result.text === 'string') return result.text
  if (typeof result.finalText === 'string') return result.finalText
  if (typeof result.content === 'string') return result.content
  if (Array.isArray(result.content)) {
    return result.content
      .filter((block) => block?.type === 'text' && typeof block.text === 'string')
      .map((block) => block.text)
      .join('\n')
  }
  if (Array.isArray(result.output)) {
    return result.output
      .filter((block) => block?.type === 'text' && typeof block.text === 'string')
      .map((block) => block.text)
      .join('\n')
  }
  if (Array.isArray(result.messages)) {
    const last = [...result.messages].reverse().find((message) => message?.role === 'assistant')
    if (last) return textFromAgentResult(last)
  }
  return ''
}

function normalizeUsage(raw) {
  if (!raw || typeof raw !== 'object') return null
  const inputTokens = Number(raw.inputTokens ?? raw.input_tokens ?? raw.prompt_tokens ?? raw.input ?? 0) || 0
  const outputTokens = Number(raw.outputTokens ?? raw.output_tokens ?? raw.completion_tokens ?? raw.output ?? 0) || 0
  if (inputTokens === 0 && outputTokens === 0) return null
  return { inputTokens, outputTokens }
}

export function agentOptionsFromModel(model) {
  const clean = String(model ?? '').trim()
  if (!clean) return null
  const slash = clean.indexOf('/')
  if (slash > 0 && slash < clean.length - 1) {
    return { provider: clean.slice(0, slash), model: clean.slice(slash + 1) }
  }
  return { model: clean }
}

/**
 * Runtime adapter over the real DSH subagent service.
 *
 * The service keeps the task state machine and single-writer lock; this adapter
 * only starts child agents and awaits their completion. `delivery: 'caller'`
 * keeps control in the orchestrator, so pause/cancel can still abort the whole
 * task before the next graph mutation.
 */
export class DshSubagentRuntime {
  constructor({ subagents, parent, agents = null, presets = {}, provider = 'spawn', delivery = 'caller', maxDepth = null, roleBinding = false, getDefaultModel = null, logger = null }) {
    if (!subagents?.startActivation) throw new SubagentRuntimeError('DSH subagents service is unavailable')
    if (!parent) throw new SubagentRuntimeError('a parent DSH agent is required to start Planner/Worker subagents')
    this.subagents = subagents
    this.parent = parent
    this.agents = agents
    this.sessions = new Set()
    this.presets = { ...presets }
    this.provider = provider
    this.delivery = delivery
    this.maxDepth = maxDepth
    this.roleBinding = Boolean(roleBinding)
    this.getDefaultModel = getDefaultModel
    this.logger = logger
    this.active = new Set()
    this.pending = new Set()
    this.failedDisposals = new Set()
    this.openSessions = new Set()
  }

  resolveModelOptions(model = null) {
    const requested = agentOptionsFromModel(model)
    if (requested?.provider || !this.getDefaultModel) return requested
    // DSH inherits the delegating Agent's route when agentOptions is omitted.
    // A default-role Worker must use the host default, not Planner's override.
    const selected = this.getDefaultModel()
    if (!selected?.provider || !selected?.model) {
      throw new SubagentRuntimeError('无法确定 Harness 默认模型，请检查默认模型配置')
    }
    if (requested) return { provider: selected.provider, ...requested }
    return {
      provider: selected.provider,
      model: selected.model,
      // Explicit undefined clears a parent's effort even on the same route.
      reasoningEffort: selected.reasoningEffort,
    }
  }

  prepareActivationRequest({ role, prompt, signal, label = null, model = null }) {
    const name = label ?? `vulfinder-${role}`
    const agentOptions = this.resolveModelOptions(model)
    const request = {
      provider: this.provider,
      label: name,
      prompt: [{ type: 'text', text: String(prompt ?? '') }],
      parent: this.parent,
      signal,
      delivery: this.delivery,
    }
    const preset = this.presets[role]
    let reservedChildId = null
    if (preset) {
      request.agentPreset = preset
    } else if (this.roleBinding) {
      reservedChildId = randomUUID()
      request.childId = reservedChildId
      bindRoleChild(reservedChildId, {
        role,
        subagents: this.subagents,
        presets: this.presets,
        logger: this.logger,
      })
    }
    if (this.maxDepth != null) request.maxDepth = this.maxDepth
    if (agentOptions) request.agentOptions = agentOptions
    return { name, preset, request, reservedChildId }
  }

  async run({ role, prompt, signal, label = null, model = null, onTurnStopping = null, onUsage = null }) {
    throwIfAborted(signal)
    const { name, preset, request, reservedChildId } = this.prepareActivationRequest({ role, prompt, signal, label, model })
    this.logger?.info?.(`[vulfinder] starting ${name} subagent${preset ? ` preset=${preset}` : ''}`)
    const startup = Promise.resolve().then(() => {
      throwIfAborted(signal)
      return this.subagents.startActivation(request)
    }).then(started => {
      if (started.childId) this.sessions.add(started.childId)
      // Observe rejection even if cancellation wins before we await the result.
      Promise.resolve(started.result).catch(() => {})
      const record = { role, name, started, disposing: null }
      this.active.add(record)
      return record
    }, (error) => {
      if (reservedChildId) releaseRoleChild(reservedChildId)
      throw error
    })
    this.pending.add(startup)
    let record
    try { record = await startup } finally { this.pending.delete(startup) }
    const { started } = record
    const childId = started.childId ?? started.name ?? null
    const agent = childId ? this.agents?.get?.(childId) : null
    const listeners = []
    if (agent && typeof agent.ctx?.on === 'function') {
      if (typeof onUsage === 'function') {
        let stepUsage = null
        const disposeStream = agent.ctx.on('agent/assistant-stream', ({ frame } = {}) => {
          if (!frame) return
          if (frame.type === 'start') {
            stepUsage = null
          } else if (frame.type === 'chunk' && frame.chunk?.type === 'usage') {
            stepUsage = normalizeUsage(frame.chunk.usage) ?? stepUsage
          } else if (frame.type === 'end' && frame.outcome?.kind === 'committed') {
            const usage = stepUsage ?? normalizeUsage(frame.usage)
            if (usage) {
              void Promise.resolve(onUsage({ role, usage, model: model ?? null })).catch(() => {})
            }
            stepUsage = null
          }
        })
        if (typeof disposeStream === 'function') listeners.push(disposeStream)
      }
      if (typeof onTurnStopping === 'function' && typeof agent.steer === 'function') {
        const disposeStop = agent.ctx.on('agent/turn-stopping', async ({ turn, signal: turnSignal } = {}) => {
          if (signal?.aborted || turnSignal?.aborted) return
          const reminder = await onTurnStopping({ role, childId, turn, signal: turnSignal ?? signal })
          if (typeof reminder === 'string' && reminder.trim() && !signal?.aborted && !turnSignal?.aborted) {
            agent.steer({
              id: newId('message'),
              role: 'user',
              content: [{ type: 'text', text: reminder }],
              source: { kind: 'user' },
            })
          }
        })
        if (typeof disposeStop === 'function') listeners.push(disposeStop)
      }
    }
    const cleanupListeners = () => {
      while (listeners.length > 0) {
        try { listeners.pop()?.() } catch { /* ignore */ }
      }
    }
    const dispose = async () => {
      return this.disposeRecord(record)
    }
    const onAbort = () => { void dispose().catch(error => this.logger?.warn?.(`[vulfinder] subagent dispose failed: ${error?.message ?? error}`)) }
    signal?.addEventListener?.('abort', onAbort, { once: true })
    try {
      if (signal?.aborted) { await dispose(); throwIfAborted(signal) }
      const result = started.result === undefined ? null : await started.result
      throwIfAborted(signal)
      const failure = agentResultError(result, name)
      if (failure) throw failure
      return {
        role,
        text: textFromAgentResult(result),
        childId,
        raw: result,
      }
    } catch (error) {
      if (signal?.aborted || isAbortError(error)) throw error
      if (error instanceof SubagentRuntimeError) throw error
      throw new SubagentRuntimeError(`subagent ${name} failed: ${error?.message ?? error}`, { cause: error })
    } finally {
      cleanupListeners()
      if (reservedChildId) releaseRoleChild(reservedChildId)
      signal?.removeEventListener?.('abort', onAbort)
      try { if (signal?.aborted) await dispose() } finally { this.active.delete(record) }
    }
  }

  /**
   * Open a reusable child session (used by Planner) that stays resident across
   * planning rounds via DSH's native `agent/turn-stopping` hook + `steer()`.
   *
   * Because the activation stays in `delivery: 'caller'`, intermediate rounds
   * never wake Main, `SubagentManager.rootOf(planner)` stays valid for spawning
   * Workers, and step-boundary compaction runs normally on every round.
   *
   * When the host does not expose a live `Agent` with `ctx.on` + `steer`, this
   * transparently degrades to a single-round handle (`reusable: false`).
   */
  async openSession({ role, prompt, signal, label = null, model = null, onUsage = null }) {
    throwIfAborted(signal)
    const { name, preset, request, reservedChildId } = this.prepareActivationRequest({ role, prompt, signal, label, model })
    this.logger?.info?.(`[vulfinder] starting persistent ${name} subagent${preset ? ` preset=${preset}` : ''}`)

    const startup = Promise.resolve().then(() => {
      throwIfAborted(signal)
      return this.subagents.startActivation(request)
    }).then((started) => {
      if (started.childId) this.sessions.add(started.childId)
      Promise.resolve(started.result).catch(() => {})
      const record = { role, name, started, disposing: null }
      this.active.add(record)
      return record
    }, (error) => {
      if (reservedChildId) releaseRoleChild(reservedChildId)
      throw error
    })
    this.pending.add(startup)
    let record
    try { record = await startup } finally { this.pending.delete(startup) }
    const { started } = record
    const childId = started.childId ?? started.name ?? null
    const agent = childId ? this.agents?.get?.(childId) : null
    const canSteer = Boolean(
      agent
      && typeof agent.steer === 'function'
      && typeof agent.ctx?.on === 'function',
    )

    if (!canSteer) {
      // Fallback: single-round execution when host does not expose live agent hooks.
      const onAbort = () => { void this.disposeRecord(record).catch(() => {}) }
      signal?.addEventListener?.('abort', onAbort, { once: true })
      try {
        if (signal?.aborted) { await this.disposeRecord(record); throwIfAborted(signal) }
        const result = started.result === undefined ? null : await started.result
        throwIfAborted(signal)
        const failure = agentResultError(result, name)
        if (failure) throw failure
        return {
          childId,
          reusable: false,
          closed: true,
          firstRound: { role, text: textFromAgentResult(result), childId, raw: result },
          async send() { throw new SubagentRuntimeError('session is not reusable') },
          async close() {},
        }
      } catch (error) {
        if (signal?.aborted || isAbortError(error)) throw error
        if (error instanceof SubagentRuntimeError) throw error
        throw new SubagentRuntimeError(`subagent ${name} failed: ${error?.message ?? error}`, { cause: error })
      } finally {
        if (reservedChildId) releaseRoleChild(reservedChildId)
        signal?.removeEventListener?.('abort', onAbort)
        try { if (signal?.aborted) await this.disposeRecord(record) } finally { this.active.delete(record) }
      }
    }

    let closed = false
    let latestText = ''
    const textTracker = createAssistantTextTracker()
    let roundWaiter = Promise.withResolvers()
    let nextAction = null
    const listeners = []

    const addListener = (event, fn) => {
      const dispose = agent.ctx.on(event, fn)
      if (typeof dispose === 'function') listeners.push(dispose)
    }

    let stepUsage = null
    addListener('agent/assistant-stream', ({ frame } = {}) => {
      if (!frame) return
      if (frame.type === 'start') {
        textTracker.reset()
        stepUsage = null
      } else if (frame.type === 'chunk') {
        const chunk = frame.chunk
        if (chunk?.type === 'usage') {
          stepUsage = normalizeUsage(chunk.usage) ?? stepUsage
        } else {
          textTracker.push(chunk)
        }
      } else if (frame.type === 'end') {
        const flushed = textTracker.flush()
        if (flushed) latestText = flushed
        if (typeof onUsage === 'function' && frame.outcome?.kind === 'committed') {
          const usage = stepUsage ?? normalizeUsage(frame.usage)
          if (usage) void Promise.resolve(onUsage({ role, usage, model: model ?? null })).catch(() => {})
        }
        stepUsage = null
      }
    })

    const releasePause = (command) => {
      const pending = nextAction
      nextAction = null
      pending?.resolve(command)
    }

    const cleanupListeners = () => {
      while (listeners.length > 0) {
        try { listeners.pop()?.() } catch { /* ignore */ }
      }
    }

    addListener('agent/turn-stopping', async ({ signal: turnSignal } = {}) => {
      if (closed || signal?.aborted || turnSignal?.aborted) return
      const text = latestText || extractAgentLastText(agent)
      latestText = ''
      textTracker.reset()
      const waiter = roundWaiter
      roundWaiter = null
      nextAction = Promise.withResolvers()
      waiter?.resolve({ role, text, childId, reused: true })

      const abort = () => releasePause({ action: 'close' })
      signal?.addEventListener?.('abort', abort, { once: true })
      turnSignal?.addEventListener?.('abort', abort, { once: true })
      try {
        const command = await nextAction.promise
        if (!command || command.action !== 'steer' || closed || signal?.aborted || turnSignal?.aborted) return
        agent.steer({
          id: newId('message'),
          role: 'user',
          content: [{ type: 'text', text: String(command.prompt ?? '') }],
          source: { kind: 'user' },
        })
      } finally {
        signal?.removeEventListener?.('abort', abort)
        turnSignal?.removeEventListener?.('abort', abort)
      }
    })

    const onAbort = () => {
      closed = true
      releasePause({ action: 'close' })
      const waiter = roundWaiter
      roundWaiter = null
      waiter?.reject(Object.assign(new Error('aborted'), { name: 'AbortError' }))
      void this.disposeRecord(record).catch((error) => this.logger?.warn?.(`[vulfinder] subagent dispose failed: ${error?.message ?? error}`))
    }
    signal?.addEventListener?.('abort', onAbort, { once: true })

    const settled = Promise.resolve(started.result).then((result) => {
      closed = true
      cleanupListeners()
      if (reservedChildId) releaseRoleChild(reservedChildId)
      signal?.removeEventListener?.('abort', onAbort)
      this.active.delete(record)
      const waiter = roundWaiter
      roundWaiter = null
      const failure = agentResultError(result, name)
      if (failure) {
        waiter?.reject(failure)
      } else {
        waiter?.resolve({ role, text: textFromAgentResult(result) || latestText, childId, raw: result })
      }
      return result
    }, (error) => {
      closed = true
      cleanupListeners()
      if (reservedChildId) releaseRoleChild(reservedChildId)
      signal?.removeEventListener?.('abort', onAbort)
      this.active.delete(record)
      const waiter = roundWaiter
      roundWaiter = null
      const wrapped = (signal?.aborted || isAbortError(error))
        ? error
        : new SubagentRuntimeError(`subagent ${name} failed: ${error?.message ?? error}`, { cause: error })
      waiter?.reject(wrapped)
      return null
    })

    if (signal?.aborted) {
      onAbort()
      await settled
      throwIfAborted(signal)
    }

    const firstRound = await roundWaiter.promise
    throwIfAborted(signal)

    const openSessions = this.openSessions
    const session = {
      childId,
      get reusable() { return !closed && nextAction !== null },
      get closed() { return closed },
      firstRound,
      async send(nextPrompt, roundSignal = signal) {
        throwIfAborted(roundSignal)
        if (closed || !nextAction) {
          throw new SubagentRuntimeError(`persistent ${name} session is closed`)
        }
        roundWaiter = Promise.withResolvers()
        const onRoundAbort = () => {
          const waiter = roundWaiter
          roundWaiter = null
          waiter?.reject(Object.assign(new Error('aborted'), { name: 'AbortError' }))
          releasePause({ action: 'close' })
        }
        roundSignal?.addEventListener?.('abort', onRoundAbort, { once: true })
        try {
          releasePause({ action: 'steer', prompt: nextPrompt })
          const result = await roundWaiter.promise
          throwIfAborted(roundSignal)
          return result
        } finally {
          roundSignal?.removeEventListener?.('abort', onRoundAbort)
        }
      },
      async close() {
        openSessions.delete(session)
        if (!closed) {
          closed = true
          releasePause({ action: 'close' })
        }
        cleanupListeners()
        signal?.removeEventListener?.('abort', onAbort)
        await settled
      },
      _releaseForTeardown() {
        if (!closed) {
          closed = true
          releasePause({ action: 'close' })
        }
      },
    }
    openSessions.add(session)
    settled.finally(() => { openSessions.delete(session) })
    return session
  }

  async disposeAll() {
    for (const session of [...this.openSessions]) {
      session._releaseForTeardown?.()
    }
    // Startup may publish a child after the abort signal. Wait for registration
    // before collecting handles, then await the SAME teardown promise as run().
    await Promise.allSettled([...this.pending])
    const records = [...new Set([...this.active, ...this.failedDisposals])]
    const settled = await Promise.allSettled(records.map(async (record) => {
      await this.disposeRecord(record)
    }))
    const failures = settled.filter(result => result.status === 'rejected').map(result => result.reason)
    if (failures.length) throw new AggregateError(failures, 'subagent cleanup failed')
  }

  async terminateSessions() {
    // Include children whose activation was still starting when Stop was
    // clicked; disposeAll alone cannot stop a resumed native session.
    await Promise.allSettled([...this.pending])
    const settled = await Promise.allSettled([...this.sessions].map(async id => {
      const agent = this.agents?.get?.(id)
      if (agent?.cancel) {
        agent.cancel({ kind: 'user' })
        await agent.whenIdle?.()
      } else {
        // Hosts without an Agent registry can still interrupt continuable
        // children after their original activation result has settled.
        await this.subagents.interrupt?.(id, { kind: 'user' })
      }
    }))
    const failures = settled.filter(result => result.status === 'rejected').map(result => result.reason)
    if (failures.length) throw new AggregateError(failures, 'task session cleanup failed')
  }

  async disposeRecord(record) {
    record.disposing ??= Promise.resolve().then(() => record.started.dispose?.()).catch(error => {
      this.failedDisposals.add(record)
      record.disposing = null
      throw error
    })
    await record.disposing
    this.failedDisposals.delete(record)
  }
}

function extractAgentLastText(agent) {
  const events = agent?.session?.events
  if (!Array.isArray(events)) return ''
  for (let index = events.length - 1; index >= 0; index -= 1) {
    const event = events[index]
    if (event?.type === 'assistant/message') {
      const text = textFromAgentResult(event.payload ?? event.message ?? event)
      if (text) return text
    }
  }
  return ''
}

/**
 * Deterministic test runtime. The handler owns the fake agent behavior; tests
 * use it to exercise the production orchestrator/service path without a host.
 */
export class FakeSubagentRuntime {
  constructor({ handlers = {}, name = 'fake-subagent' } = {}) {
    this.handlers = handlers
    this.name = name
    this.calls = []
    this.disposed = 0
  }

  async run({ role, prompt, signal, label = null }) {
    throwIfAborted(signal)
    this.calls.push({ role, prompt, label })
    const handler = this.handlers[role]
    if (!handler) throw new SubagentRuntimeError(`no fake subagent handler for role ${role}`)
    return handler({ role, prompt, signal, label, runtime: this })
  }

  async disposeAll() {
    this.disposed += 1
  }
}
