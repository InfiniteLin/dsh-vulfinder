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

const SUBAGENT_DELEGATION_CONTEXT =
  'You are a delegated subagent: your permission scope was fixed when you were started and cannot be '
  + 'widened from inside this session — operations that require approval are rejected automatically. '
  + 'When the task needs access beyond that scope, do not retry the denied operation; state the '
  + 'limitation in your reply so the delegating agent can handle it.'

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

  canResumeSession() {
    return typeof this.agents?.resume === 'function'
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

  async resumeActivation({ resumeSessionId, role, prompt, signal, label = null, model = null }) {
    if (!this.canResumeSession()) {
      throw Object.assign(new SubagentRuntimeError('DSH agents.resume is unavailable'), { code: 'NOT_RESUMABLE' })
    }
    throwIfAborted(signal)
    const cleanId = String(resumeSessionId ?? '').trim()
    if (!cleanId) {
      throw Object.assign(new SubagentRuntimeError('resumeSessionId is empty'), { code: 'NOT_RESUMABLE' })
    }
    const name = label ?? `vulfinder-${role}`
    const agentOptions = this.resolveModelOptions(model)
    const preset = this.presets[role]
    let boundChildId = null
    if (!preset && this.roleBinding) {
      boundChildId = cleanId
      bindRoleChild(boundChildId, {
        role,
        subagents: this.subagents,
        presets: this.presets,
        logger: this.logger,
      })
    }

    const setup = async (childCtx, child) => {
      const presetsService = childCtx?.get?.('agentPresets') ?? childCtx?.agentPresets ?? null
      const savedPreset = preset ?? child?.session?.header?.agentPreset ?? null
      if (savedPreset && typeof presetsService?.mount === 'function') {
        await presetsService.mount(childCtx, savedPreset)
      } else if (this.parent?.ctx && typeof presetsService?.composeFrom === 'function') {
        presetsService.composeFrom(childCtx, this.parent.ctx)
      }
      const sysPrompt = childCtx?.systemPrompt ?? childCtx?.get?.('systemPrompt') ?? null
      if (sysPrompt?.context && typeof sysPrompt.getContextOrder === 'function') {
        sysPrompt.context({
          name: 'subagent:delegation',
          order: sysPrompt.getContextOrder('SUBAGENT_DELEGATION'),
          text: SUBAGENT_DELEGATION_CONTEXT,
        })
      }
    }

    let handle
    try {
      handle = await this.agents.resume({
        resumeSessionId: cleanId,
        ...(agentOptions ? { agentOptions } : {}),
        signal,
        setup,
      })
    } catch (error) {
      if (boundChildId) releaseRoleChild(boundChildId)
      throw error
    }

    const agent = handle?.agent
    const childId = agent?.id ?? cleanId
    if (agentOptions?.provider && agentOptions?.model && typeof agent?.model?.select === 'function') {
      try {
        const cur = agent.model.current?.()
        const nextEffort = agentOptions.reasoningEffort
        if (!cur || cur.provider !== agentOptions.provider || cur.model !== agentOptions.model || cur.reasoningEffort !== nextEffort) {
          agent.model.select({
            provider: agentOptions.provider,
            model: agentOptions.model,
            ...(nextEffort !== undefined ? { reasoningEffort: nextEffort } : {}),
          })
        }
      } catch (err) {
        this.logger?.warn?.(`[vulfinder] failed to update model selection on resumed ${name}: ${err?.message ?? err}`)
      }
    }
    try { agent?.inbox?.clear?.() } catch { /* ignore crash-remnant inbox clear failure */ }

    let disposedByCaller = false
    let disposePromise = null
    const disposeHandle = ({ fromCaller = false } = {}) => {
      if (fromCaller) disposedByCaller = true
      disposePromise ??= (async () => {
        try {
          await handle?.dispose?.()
        } finally {
          if (boundChildId) {
            releaseRoleChild(boundChildId)
            boundChildId = null
          }
        }
      })()
      return disposePromise
    }

    const internalListeners = []
    const addInternalListener = (event, fn) => {
      if (typeof agent?.ctx?.on !== 'function') return
      const off = agent.ctx.on(event, fn)
      if (typeof off === 'function') internalListeners.push(off)
    }
    const cleanupInternalListeners = () => {
      while (internalListeners.length > 0) {
        try { internalListeners.pop()?.() } catch { /* ignore */ }
      }
    }

    const outputStart = agent?.session?.seq ?? 0
    const textTracker = createAssistantTextTracker()
    let lastStreamText = ''
    let failureAt = null
    let failureError = null
    let lastTurnEnd = null

    addInternalListener('agent/assistant-stream', ({ frame } = {}) => {
      if (!frame) return
      if (frame.type === 'start') {
        textTracker.reset()
      } else if (frame.type === 'chunk' && frame.chunk?.type !== 'usage') {
        textTracker.push(frame.chunk)
      } else if (frame.type === 'end') {
        const flushed = textTracker.flush()
        if (flushed) lastStreamText = flushed
      }
    })
    addInternalListener('agent/error', (payload = {}) => {
      if (payload?.agent && payload.agent !== agent) return
      failureAt = agent?.session?.seq ?? 0
      failureError = payload?.error ?? payload?.diagnostic ?? null
    })
    addInternalListener('session/event', (_sess, event) => {
      if (event?.type === 'turn/end') {
        lastTurnEnd = event?.data?.reason ?? null
        if (failureAt !== null && (event.seq ?? 0) >= failureAt) {
          failureAt = null
          failureError = null
        }
      }
    })

    const resultPromise = (async () => {
      try {
        // Yield once so run()/openSession() attaches onUsage & onTurnStopping before the turn starts.
        await Promise.resolve()
        if (disposedByCaller || signal?.aborted) {
          return { text: '', stopReason: 'aborted' }
        }
        if (typeof agent?.followup === 'function') {
          agent.followup({
            id: newId('message'),
            role: 'user',
            content: [{ type: 'text', text: String(prompt ?? '') }],
            source: { kind: 'user' },
          })
        } else if (typeof agent?.steer === 'function') {
          agent.steer({
            id: newId('message'),
            role: 'user',
            content: [{ type: 'text', text: String(prompt ?? '') }],
            source: { kind: 'user' },
          })
        }
        while (!disposedByCaller && !signal?.aborted) {
          await agent?.whenIdle?.()
          if (disposedByCaller || signal?.aborted) break
          const nextTurnLen = agent?.inbox?.nextTurn?.length ?? 0
          const nextStepLen = agent?.inbox?.nextStep?.length ?? 0
          if (failureAt !== null || (nextTurnLen === 0 && nextStepLen === 0)) break
          await new Promise((resolve) => setTimeout(resolve, 5))
        }
        const text = lastStreamText || extractAgentLastText(agent, outputStart)
        let stopReason = 'completed'
        let diagnostic = ''
        if (disposedByCaller || signal?.aborted) {
          stopReason = 'aborted'
        } else if (failureAt !== null) {
          stopReason = 'error'
          diagnostic = typeof failureError === 'string' ? failureError : (failureError?.message ?? '')
        } else if (lastTurnEnd?.kind) {
          switch (lastTurnEnd.kind) {
            case 'error':
              stopReason = 'error'
              diagnostic = String(lastTurnEnd.message ?? lastTurnEnd.diagnostic ?? '').trim()
              break
            case 'max-tokens':
              stopReason = 'max-tokens'
              break
            case 'blocked':
              stopReason = 'refusal'
              break
            case 'aborted':
            case 'interrupted':
              stopReason = 'aborted'
              break
            default:
              stopReason = 'completed'
              break
          }
        }
        try { await agent?.ctx?.sessions?.flush?.(agent.session) } catch { /* best-effort flush */ }
        return {
          text,
          stopReason,
          ...(diagnostic ? { diagnostic } : {}),
        }
      } finally {
        cleanupInternalListeners()
        if (!disposedByCaller) {
          await disposeHandle({ fromCaller: false }).catch(() => {})
        }
      }
    })()

    return {
      childId,
      name,
      resumed: true,
      result: resultPromise,
      dispose: () => disposeHandle({ fromCaller: true }),
    }
  }

  async startOrResumeActivation({ role, prompt, fallbackPrompt = null, resumeSessionId = null, signal, label = null, model = null, persistent = false }) {
    const cleanResumeId = typeof resumeSessionId === 'string' ? resumeSessionId.trim() : ''
    if (cleanResumeId && this.canResumeSession()) {
      try {
        this.logger?.info?.(`[vulfinder] resuming ${persistent ? 'persistent ' : ''}${label ?? `vulfinder-${role}`} session=${cleanResumeId}`)
        const started = await this.resumeActivation({
          resumeSessionId: cleanResumeId,
          role,
          prompt,
          signal,
          label,
          model,
        })
        return {
          name: started.name,
          started,
          reservedChildId: null,
        }
      } catch (error) {
        if (signal?.aborted || isAbortError(error)) throw error
        this.logger?.warn?.(`[vulfinder] could not resume ${role} session ${cleanResumeId}, falling back to fresh session: ${error?.message ?? error}`)
      }
    }
    const effectivePrompt = cleanResumeId && fallbackPrompt != null
      ? (typeof fallbackPrompt === 'function' ? await fallbackPrompt() : fallbackPrompt)
      : prompt
    const { name, preset, request, reservedChildId } = this.prepareActivationRequest({
      role,
      prompt: effectivePrompt,
      signal,
      label,
      model,
    })
    this.logger?.info?.(`[vulfinder] starting ${persistent ? 'persistent ' : ''}${name} subagent${preset ? ` preset=${preset}` : ''}`)
    try {
      throwIfAborted(signal)
      const started = await this.subagents.startActivation(request)
      return { name, started, reservedChildId }
    } catch (error) {
      if (reservedChildId) releaseRoleChild(reservedChildId)
      throw error
    }
  }

  async run({ role, prompt, fallbackPrompt = null, resumeSessionId = null, onSessionStarted = null, signal, label = null, model = null, onTurnStopping = null, onUsage = null }) {
    throwIfAborted(signal)
    let reservedChildId = null
    const startup = Promise.resolve().then(async () => {
      throwIfAborted(signal)
      const activated = await this.startOrResumeActivation({
        role,
        prompt,
        fallbackPrompt,
        resumeSessionId,
        signal,
        label,
        model,
        persistent: false,
      })
      reservedChildId = activated.reservedChildId
      const { name, started } = activated
      if (started.childId) this.sessions.add(started.childId)
      // Observe rejection even if cancellation wins before we await the result.
      Promise.resolve(started.result).catch(() => {})
      const record = { role, name, started, disposing: null }
      this.active.add(record)
      return record
    })
    this.pending.add(startup)
    let record
    try { record = await startup } finally { this.pending.delete(startup) }
    const { name, started } = record
    const childId = started.childId ?? started.name ?? null
    if (childId && typeof onSessionStarted === 'function') {
      await Promise.resolve(onSessionStarted(childId, { resumed: Boolean(started.resumed) })).catch(() => {})
    }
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
        resumed: Boolean(started.resumed),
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
  async openSession({ role, prompt, fallbackPrompt = null, resumeSessionId = null, onSessionStarted = null, signal, label = null, model = null, onUsage = null }) {
    throwIfAborted(signal)
    let reservedChildId = null
    const startup = Promise.resolve().then(async () => {
      throwIfAborted(signal)
      const activated = await this.startOrResumeActivation({
        role,
        prompt,
        fallbackPrompt,
        resumeSessionId,
        signal,
        label,
        model,
        persistent: true,
      })
      reservedChildId = activated.reservedChildId
      const { name, started } = activated
      if (started.childId) this.sessions.add(started.childId)
      Promise.resolve(started.result).catch(() => {})
      const record = { role, name, started, disposing: null }
      this.active.add(record)
      return record
    })
    this.pending.add(startup)
    let record
    try { record = await startup } finally { this.pending.delete(startup) }
    const { name, started } = record
    const childId = started.childId ?? started.name ?? null
    const resumed = Boolean(started.resumed)
    if (childId && typeof onSessionStarted === 'function') {
      await Promise.resolve(onSessionStarted(childId, { resumed })).catch(() => {})
    }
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
          resumed,
          reusable: false,
          closed: true,
          firstRound: { role, text: textFromAgentResult(result), childId, resumed, raw: result },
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
      waiter?.resolve({ role, text, childId, reused: true, resumed })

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
        waiter?.resolve({ role, text: textFromAgentResult(result) || latestText, childId, resumed, raw: result })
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
      resumed,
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

function extractAgentLastText(agent, minSeq = 0) {
  const events = agent?.session?.events
  if (!Array.isArray(events)) return ''
  for (let index = events.length - 1; index >= 0; index -= 1) {
    const event = events[index]
    if (minSeq > 0 && typeof event?.seq === 'number' && event.seq <= minSeq) break
    if (event?.type === 'assistant/message') {
      const text = textFromAgentResult(event.payload ?? event.message ?? event?.data ?? event)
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

  async run({ role, prompt, fallbackPrompt = null, resumeSessionId = null, onSessionStarted = null, signal, label = null }) {
    throwIfAborted(signal)
    this.calls.push({ role, prompt, label, resumeSessionId })
    const handler = this.handlers[role]
    if (!handler) throw new SubagentRuntimeError(`no fake subagent handler for role ${role}`)
    return handler({ role, prompt, fallbackPrompt, resumeSessionId, onSessionStarted, signal, label, runtime: this })
  }

  async disposeAll() {
    this.disposed += 1
  }
}
