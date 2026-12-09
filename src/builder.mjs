import path from 'node:path'
import { composeProjectFor, taskDockerLabel } from './env-docker.mjs'
import { loadPrompt } from './prompts.mjs'
import { isAbortError, throwIfAborted, truncate } from './util.mjs'
import { ToolRuntime } from './tools/runtime.mjs'

export const TERMINAL_ENV_STATUSES = new Set(['ready', 'failed', 'blocked'])

export function builderContext(state, request = {}, storeDir = null) {
  const composeProject = state.environment?.composeProject ?? composeProjectFor(state.taskId)
  const label = taskDockerLabel(state.taskId)
  const envDir = storeDir ? path.join(storeDir, 'env') : 'env/'
  return [
    '## Environment build assignment',
    `Target subdirectory in task_dir: ${request.targetPath ?? state.environment?.targetSubdir ?? '.'}`,
    `Planner instructions: ${request.instructions || state.environment?.instructions || '(inspect task_dir, prefer an official version-matched Docker image if available, otherwise build and run the target in Docker)'}`,
    `Writable staging & build directory: ${envDir}`,
    `Assigned Docker Compose project name: ${composeProject}`,
    `Assigned Docker container/network label: ${label}`,
    '',
    '## Task context',
    `Goal: ${state.goal}`,
    `Task directory (read-only): ${state.taskDir ?? '(none supplied)'}`,
    `Authorized scope: ${JSON.stringify(state.scope ?? [])}`,
    `Constraints: ${JSON.stringify(state.constraints ?? [])}`,
    ...(state.environment && state.environment.status !== 'idle'
      ? ['', '## Previous environment state', JSON.stringify(state.environment, null, 2)]
      : []),
  ].join('\n')
}

export async function builderAgentPrompt(state, request = {}, storeDir = null) {
  const system = await loadPrompt('builder')
  return [
    system,
    '',
    '---',
    '',
    builderContext(state, request, storeDir),
    '',
    `TASK_ID: ${state.taskId}`,
    'Every vulfinder builder tool requires task_id.',
  ].join('\n')
}

export async function runBuilderAgent({ service, request = {}, signal }) {
  const store = service.store
  throwIfAborted(signal)
  const prompt = await builderAgentPrompt(store.state, request, store.dir)
  const onTurnStopping = typeof service.makeBuilderTurnStoppingGuard === 'function'
    ? service.makeBuilderTurnStoppingGuard()
    : null
  await service.runAgent('builder', { prompt, signal, intentId: null, onTurnStopping })
  const status = store.state.environment?.status ?? 'idle'
  return { status }
}

export async function runBuilder({ service, request = {}, signal }) {
  const store = service.store
  throwIfAborted(signal)
  const runtime = new ToolRuntime({ store, service, role: 'builder', signal })
  const system = await loadPrompt('builder')
  const messages = [
    { role: 'system', content: system },
    { role: 'user', content: builderContext(store.state, request, store.dir) },
  ]
  let violations = 0
  const maxTurns = service.config.maxWorkerTurns ?? Infinity
  for (let turn = 1; turn <= maxTurns; turn += 1) {
    throwIfAborted(signal)
    service.assertBudget('model')
    const response = await service.modelCall({
      role: 'builder',
      messages,
      tools: runtime.definitions(),
      signal,
    })
    const lastText = response.content ?? ''
    const calls = response.toolCalls ?? []
    messages.push({
      role: 'assistant',
      content: lastText,
      ...(calls.length
        ? {
            tool_calls: calls.map((call) => ({
              id: call.id,
              type: 'function',
              function: { name: call.name, arguments: call.arguments },
            })),
          }
        : {}),
    })
    if (calls.length === 0) {
      const status = store.state.environment?.status ?? 'idle'
      if (TERMINAL_ENV_STATUSES.has(status)) break
      violations += 1
      if (violations >= 2) break
      messages.push({
        role: 'user',
        content: 'Protocol reminder: call `submit_environment` with status `ready`, `failed`, or `blocked` to settle environment setup.',
      })
      continue
    }
    violations = 0
    for (const call of calls) {
      throwIfAborted(signal)
      let result
      try {
        result = await runtime.execute(call.name, call.arguments)
      } catch (error) {
        if (isAbortError(error) || error?.name === 'BudgetError') throw error
        result = { error: error?.message ?? String(error) }
      }
      messages.push({
        role: 'tool',
        tool_call_id: call.id,
        content: JSON.stringify(result ?? null),
      })
      const status = store.state.environment?.status ?? 'idle'
      if (TERMINAL_ENV_STATUSES.has(status)) {
        return { status, text: truncate(lastText, 400) }
      }
    }
  }
  return { status: store.state.environment?.status ?? 'idle' }
}
