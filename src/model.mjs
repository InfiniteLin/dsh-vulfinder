import { isAbortError, isPlainObject, newId, sleep, throwIfAborted } from './util.mjs'

export class ModelError extends Error {
  constructor(message, { attempts = 1, retryable = false, cause = null } = {}) {
    super(message)
    this.name = 'ModelError'
    this.attempts = attempts
    this.retryable = retryable
    this.cause = cause
  }
}

export function toolCall(name, args, id = newId('call')) {
  return { id, name, arguments: JSON.stringify(args ?? {}) }
}

export function collectDshStream(stream) {
  return (async () => {
    const texts = new Map()
    const calls = new Map()
    const warnings = []
    let usage
    let finishReason
    for await (const chunk of stream) {
      if (!isPlainObject(chunk)) continue
      if (chunk.type === 'text-delta') {
        texts.set(chunk.index, (texts.get(chunk.index) ?? '') + String(chunk.text ?? ''))
      } else if (chunk.type === 'tool-call-delta') {
        const current = calls.get(chunk.index) ?? { id: '', name: '', arguments: '' }
        if (typeof chunk.id === 'string' && chunk.id) current.id = chunk.id
        if (!current.name && typeof chunk.name === 'string') current.name = chunk.name
        current.arguments += String(chunk.argumentsDelta ?? '')
        calls.set(chunk.index, current)
      } else if (chunk.type === 'block-end' && isPlainObject(chunk.block)) {
        if (chunk.block.type === 'text') {
          texts.set(chunk.index, String(chunk.block.text ?? ''))
        } else if (chunk.block.type === 'tool-call') {
          calls.set(chunk.index, {
            id: typeof chunk.block.id === 'string' ? chunk.block.id : '',
            name: typeof chunk.block.name === 'string' ? chunk.block.name : '',
            arguments: typeof chunk.block.arguments === 'string' ? chunk.block.arguments : '',
          })
        }
      } else if (chunk.type === 'usage') {
        usage = chunk.usage
      } else if (chunk.type === 'finish') {
        finishReason = chunk.reason
      }
    }
    const content = [...texts.entries()].sort((a, b) => a[0] - b[0]).map(([, text]) => text).join('')
    const toolCalls = [...calls.entries()]
      .sort((a, b) => a[0] - b[0])
      .map(([index, call]) => ({
        id: call.id || newId(`call${index}`),
        name: call.name,
        arguments: normalizeArguments(call.arguments, warnings),
      }))
      .filter((call) => call.name)
    const kind = typeof finishReason === 'string' ? finishReason : finishReason?.kind
    const mapped = kind === 'aborted' ? 'aborted'
      : kind === 'error' ? 'error'
        : toolCalls.length > 0 ? 'tool_calls'
          : kind === 'max-tokens' ? 'length' : 'stop'
    return { content, toolCalls, usage, finishReason: mapped, warnings }
  })()
}

function normalizeArguments(raw, warnings) {
  if (isPlainObject(raw)) return JSON.stringify(raw)
  if (typeof raw !== 'string' || raw.trim() === '') return '{}'
  try {
    const parsed = JSON.parse(raw)
    return JSON.stringify(isPlainObject(parsed) ? parsed : {})
  } catch {
    warnings.push('tool call arguments were not JSON; replaced with {}')
    return '{}'
  }
}

export function toDshMessages(messages) {
  const systemParts = []
  const out = []
  for (const message of messages) {
    const text = String(message.content ?? '')
    if (message.role === 'system' || message.role === 'developer') {
      if (text) systemParts.push(text)
      continue
    }
    if (message.role === 'user') {
      out.push({ role: 'user', content: [{ type: 'text', text }] })
      continue
    }
    if (message.role === 'assistant') {
      const blocks = []
      if (text) blocks.push({ type: 'text', text })
      for (const call of message.tool_calls ?? message.toolCalls ?? []) {
        const fn = call.function ?? call
        if (!fn.name) continue
        blocks.push({
          type: 'tool-call',
          id: call.id ?? newId('call'),
          name: fn.name,
          arguments: normalizeArguments(fn.arguments, []),
        })
      }
      if (blocks.length > 0) {
        out.push({
          role: 'assistant',
          id: newId('msg'),
          source: { kind: 'model', provider: 'dsh', model: 'dsh' },
          content: blocks,
        })
      }
      continue
    }
    if (message.role === 'tool') {
      const toolCallId = message.tool_call_id ?? message.toolCallId
      if (!toolCallId) throw new Error('tool message missing tool_call_id')
      out.push({
        role: 'tool',
        id: newId('msg'),
        toolCallId,
        source: { kind: 'tool', callId: toolCallId },
        content: [{ type: 'text', text }],
      })
    }
  }
  return { messages: out, system: systemParts.length ? systemParts.join('\n\n') : undefined }
}

export function toDshTools(tools = []) {
  return tools.map((tool) => ({
    name: tool.name,
    description: tool.description ?? '',
    parameters: tool.parameters ?? { type: 'object', properties: {} },
  }))
}

export function toOpenAiMessages(messages) {
  return messages.map((message) => {
    if (message.role === 'assistant') {
      const calls = (message.tool_calls ?? []).map((call) => {
        const fn = call.function ?? call
        return {
          id: call.id,
          type: 'function',
          function: { name: call.name ?? fn.name, arguments: call.arguments ?? fn.arguments },
        }
      })
      return { role: 'assistant', content: message.content ?? '', ...(calls.length ? { tool_calls: calls } : {}) }
    }
    if (message.role === 'tool') {
      return { role: 'tool', tool_call_id: message.tool_call_id, content: message.content ?? '' }
    }
    return { role: message.role, content: message.content ?? '' }
  })
}

export function toOpenAiTools(tools = []) {
  return tools.map((tool) => ({
    type: 'function',
    function: {
      name: tool.name,
      description: tool.description ?? '',
      parameters: tool.parameters ?? { type: 'object', properties: {} },
    },
  }))
}

export class DshModelGateway {
  constructor(ctx, { model = null, provider = null, maxTokens = 4096 } = {}) {
    if (!ctx?.llm?.stream) throw new Error('DSH llm service is unavailable')
    this.ctx = ctx
    this.model = model
    this.provider = provider
    this.maxTokens = maxTokens
    this.name = 'dsh'
  }

  async selection(overrideModel = null) {
    const requested = typeof overrideModel === 'string' && overrideModel.trim() ? overrideModel.trim() : this.model
    if (requested && requested.includes('/')) {
      const index = requested.indexOf('/')
      return { provider: requested.slice(0, index), model: requested.slice(index + 1) }
    }
    if (this.provider && requested) return { provider: this.provider, model: requested }
    const current = await this.ctx.agentDefaultModel?.currentSelection?.()
    if (!current?.provider || !current?.model) throw new Error('no default DSH model selection')
    return { provider: current.provider, model: requested ?? current.model, reasoningEffort: current.reasoningEffort }
  }

  async complete({ messages, tools = [], signal, model = null }) {
    throwIfAborted(signal)
    const selection = await this.selection(model)
    const converted = toDshMessages(messages)
    const options = {
      provider: selection.provider,
      model: selection.model,
      messages: converted.messages,
      ...(converted.system ? { system: converted.system } : {}),
      ...(tools.length ? { tools: toDshTools(tools) } : {}),
      ...(selection.reasoningEffort ? { reasoningEffort: selection.reasoningEffort } : {}),
      maxTokens: this.maxTokens,
      signal,
    }
    const collected = await collectDshStream(this.ctx.llm.stream(options))
    return { ...collected, model: `${selection.provider}/${selection.model}` }
  }
}

export class BridgeModelGateway {
  constructor({ endpoint, token, model = null, fetchImpl = globalThis.fetch, timeoutMs = 120_000 } = {}) {
    if (!endpoint) throw new Error('bridge endpoint is required')
    this.endpoint = String(endpoint).replace(/\/+$/, '')
    this.token = token ?? null
    this.model = model
    this.fetchImpl = fetchImpl
    this.timeoutMs = timeoutMs
    this.name = 'bridge'
  }

  async complete({ messages, tools = [], signal }) {
    throwIfAborted(signal)
    const controller = new AbortController()
    const onAbort = () => controller.abort()
    signal?.addEventListener('abort', onAbort, { once: true })
    const timer = setTimeout(() => controller.abort(), this.timeoutMs)
    try {
      const response = await this.fetchImpl(`${this.endpoint}/complete`, {
        method: 'POST',
        headers: {
          'content-type': 'application/json',
          ...(this.token ? { authorization: `Bearer ${this.token}` } : {}),
        },
        body: JSON.stringify({
          schema: 'leaklab.llm.v1',
          ...(this.model ? { model: this.model } : {}),
          messages: toOpenAiMessages(messages),
          tools: tools.length ? toOpenAiTools(tools) : undefined,
        }),
        signal: controller.signal,
      })
      const text = await response.text()
      if (!response.ok) {
        throw new ModelError(`bridge HTTP ${response.status}: ${text.slice(0, 500)}`, {
          retryable: response.status === 429 || response.status >= 500,
        })
      }
      const body = JSON.parse(text)
      return {
        content: String(body.content ?? ''),
        toolCalls: (body.tool_calls ?? []).map((call) => ({
          id: call.id,
          name: call.function?.name ?? call.name,
          arguments: call.function?.arguments ?? call.arguments ?? '{}',
        })),
        usage: {
          inputTokens: body.usage?.prompt_tokens ?? body.usage?.inputTokens ?? 0,
          outputTokens: body.usage?.completion_tokens ?? body.usage?.outputTokens ?? 0,
        },
        finishReason: body.finish_reason ?? 'stop',
        warnings: body.warnings ?? [],
        model: body.model ?? this.model,
      }
    } catch (error) {
      if (isAbortError(error) && signal?.aborted) throw error
      if (error instanceof ModelError) throw error
      throw new ModelError(error?.message ?? String(error), { retryable: true, cause: error })
    } finally {
      clearTimeout(timer)
      signal?.removeEventListener('abort', onAbort)
    }
  }
}

export class FakeModelGateway {
  constructor(handler, { name = 'fake' } = {}) {
    this.handler = handler
    this.name = name
    this.calls = []
  }

  async complete(request) {
    this.calls.push(request)
    const response = await this.handler(request, this)
    if (response instanceof Error) throw response
    if (!isPlainObject(response)) throw new Error('FakeModel must return an object or Error')
    return {
      content: String(response.content ?? ''),
      toolCalls: (response.toolCalls ?? response.tool_calls ?? []).map((call) => ({
        id: call.id ?? newId('call'),
        name: call.name ?? call.function?.name,
        arguments: typeof call.arguments === 'string' ? call.arguments : JSON.stringify(call.arguments ?? {}),
      })),
      usage: response.usage ?? { inputTokens: 1, outputTokens: 1 },
      finishReason: response.finishReason ?? (response.toolCalls?.length ? 'tool_calls' : 'stop'),
      warnings: response.warnings ?? [],
      model: 'fake',
    }
  }
}

export async function callModel(gateway, request, { retries = 2, baseDelayMs = 25, onRetry = null } = {}) {
  let lastError
  for (let attempt = 1; attempt <= retries + 1; attempt += 1) {
    throwIfAborted(request.signal)
    try {
      return await gateway.complete(request)
    } catch (error) {
      if (isAbortError(error)) throw error
      lastError = error
      const retryable = error?.retryable !== false
      if (!retryable || attempt > retries) break
      if (onRetry) onRetry({ attempt, error })
      await sleep(baseDelayMs * 2 ** (attempt - 1), request.signal)
    }
  }
  throw lastError instanceof ModelError
    ? lastError
    : new ModelError(lastError?.message ?? String(lastError), { retryable: false, cause: lastError })
}
