import { graphOverview, patchIntent } from './graph.mjs'
import { loadPrompt } from './prompts.mjs'
import { isAbortError, throwIfAborted, truncate } from './util.mjs'
import { ToolRuntime } from './tools/runtime.mjs'

/**
 * Execute one intent with a real DSH Worker subagent. The child agent settles
 * the intent exclusively through the `finish` tool; a plain-text return is a
 * protocol failure, never success.
 */
export async function runWorkerAgent({ service, intentId, signal }) {
  const store = service.store
  throwIfAborted(signal)
  const intent = store.state.intents[intentId]
  if (!intent) throw new Error(`intent not found: ${intentId}`)
  const prompt = await workerAgentPrompt(store.state, intent)
  const onTurnStopping = typeof service.makeWorkerTurnStoppingGuard === 'function'
    ? service.makeWorkerTurnStoppingGuard(intentId)
    : null
  await service.runAgent('worker', { prompt, signal, intentId, onTurnStopping })
  const current = store.state.intents[intentId]
  if (!current) throw new Error(`intent disappeared: ${intentId}`)
  if (!['done', 'failed', 'cancelled'].includes(current.status)) {
    const budget = service.budgetExhausted()
    await patchIntent(store, intentId, {
      status: 'failed',
      result: budget
        ? `worker stopped because ${budget}; resume will not repeat this intent automatically`
        : 'worker subagent returned without calling finish',
      settledBy: 'runtime',
    })
    return { status: 'failed', reason: budget ? 'budget' : 'no_finish' }
  }
  return { status: current.status, reason: 'settled' }
}

/**
 * Execute one intent with a real model/tool loop. Settlement is controlled only
 * by the `finish` tool and by runtime failures; prose is never treated as success.
 */
export async function runWorker({ service, intentId, signal }) {
  const store = service.store
  throwIfAborted(signal)
  const intent = store.state.intents[intentId]
  if (!intent) throw new Error(`intent not found: ${intentId}`)
  const runtime = new ToolRuntime({ store, service, role: 'worker', intentId, signal })
  const system = await loadPrompt('worker')
  const messages = [
    { role: 'system', content: system },
    { role: 'user', content: workerContext(store.state, intent) },
  ]
  let lastText = ''
  let violations = 0
  const maxTurns = service.config.maxWorkerTurns ?? Infinity

  for (let turn = 1; turn <= maxTurns; turn += 1) {
    throwIfAborted(signal)
    service.assertBudget('model')
    const response = await service.modelCall({
      role: 'worker',
      messages,
      tools: runtime.definitions(),
      signal,
    })
    lastText = response.content ?? ''
    const calls = response.toolCalls ?? []
    messages.push(assistantMessage(lastText, calls))
    if (calls.length === 0) {
      violations += 1
      messages.push({
        role: 'user',
        content: 'Protocol violation: a plain-text answer cannot settle an intent. Call `finish` now, or continue with tools.',
      })
      if (violations >= 2) {
        await patchIntent(store, intentId, {
          status: 'failed',
          result: `worker did not call finish (last text: ${truncate(lastText, 300)})`,
          settledBy: 'runtime',
        })
        return { status: 'failed', reason: 'no_finish' }
      }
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
      messages.push(toolMessage(call.id, result))
      const current = store.state.intents[intentId]
      if (current && ['done', 'failed', 'cancelled'].includes(current.status)) {
        return { status: current.status, reason: 'settled' }
      }
    }
  }

  await patchIntent(store, intentId, {
    status: 'failed',
    result: `worker exceeded ${maxTurns} turns without finish`,
    settledBy: 'runtime',
  })
  return { status: 'failed', reason: 'max_turns' }
}

export async function workerAgentPrompt(state, intent) {
  const system = await loadPrompt('worker')
  return [
    system,
    '',
    '---',
    '',
    workerContext(state, intent),
    '',
    `TASK_ID: ${state.taskId}`,
    `INTENT_ID: ${intent.id}`,
    'Every vulfinder role tool requires task_id; worker tools also require intent_id.',
  ].join('\n')
}

export function workerContext(state, intent) {
  const { checkpoint: _checkpoint, ...intentSummary } = intent
  const assetIds = new Set(intent.assetIds ?? [])
  const assets = Object.values(state.assets).filter((asset) => assetIds.has(asset.id))
  const parentIdSet = new Set(intent.parentIds ?? [])
  const parentFacts = (intent.parentIds ?? [])
    .map((id) => state.facts[id])
    .filter(Boolean)
    .map((fact) => ({
      id: fact.id,
      summary: fact.summary,
      ...(fact.detail ? { detail: fact.detail } : {}),
      confidence: fact.confidence,
      evidenceIds: fact.evidenceIds ?? [],
    }))
  const parentFindings = (intent.parentIds ?? [])
    .map((id) => state.findings[id])
    .filter(Boolean)
    .map((finding) => ({
      id: finding.id,
      title: finding.title,
      summary: finding.summary,
      severity: finding.severity,
      rating: finding.rating ?? null,
      status: finding.status,
      repro: finding.repro ?? '',
      report: finding.report ?? {},
      evidenceIds: finding.evidenceIds ?? [],
      verificationStatus: finding.verification?.status ?? 'unverified',
    }))
  const recentFacts = Object.values(state.facts)
    .filter((fact) => !parentIdSet.has(fact.id))
    .slice(-8)
    .map((fact) => ({
      id: fact.id,
      summary: fact.summary,
      confidence: fact.confidence,
    }))
  const findingIndex = Object.values(state.findings)
    .filter((finding) => finding.status !== 'rejected' && finding.verification?.status !== 'rejected')
    .map((finding) => ({
      id: finding.id,
      title: finding.title,
      severity: finding.severity,
      status: finding.status,
      verificationStatus: finding.verification?.status ?? 'unverified',
      ...(finding.report?.component ? { component: finding.report.component } : {}),
      ...(finding.report?.cwe ? { cwe: finding.report.cwe } : {}),
    }))

  const sections = [
    '## Intent',
    JSON.stringify(intentSummary, null, 2),
    '',
    '## Task',
    `Goal: ${state.goal}`,
    `Task directory (read-only): ${state.taskDir ?? '(none supplied)'}`,
    `Authorized scope: ${JSON.stringify(state.scope ?? [])}`,
    `Constraints: ${JSON.stringify(state.constraints ?? [])}`,
    ...(assets.length ? [`Referenced assets: ${JSON.stringify(assets)}`] : []),
    ...(state.environment && state.environment.status !== 'idle'
      ? [
          '',
          '## Target environment (Docker)',
          JSON.stringify({
            status: state.environment.status,
            endpoints: state.environment.endpoints ?? [],
            ...(state.environment.credentials?.length ? { credentials: state.environment.credentials } : {}),
            ...(state.environment.notes ? { notes: state.environment.notes } : {}),
          }, null, 2),
        ]
      : []),
    ...(parentFacts.length || parentFindings.length
      ? [
          '',
          '## Upstream context (parentIds)',
          JSON.stringify({
            ...(parentFacts.length ? { facts: parentFacts } : {}),
            ...(parentFindings.length ? { findings: parentFindings } : {}),
          }, null, 2),
        ]
      : []),
    '',
    '## Shared graph index (compact)',
    JSON.stringify({
      counts: graphOverview(state).counts,
      ...(recentFacts.length ? { recent_facts: recentFacts } : {}),
      ...(findingIndex.length ? { existing_findings: findingIndex } : {}),
    }, null, 2),
  ]
  return sections.join('\n')
}

function assistantMessage(content, calls) {
  return {
    role: 'assistant',
    content: content ?? '',
    ...(calls.length
      ? {
          tool_calls: calls.map((call) => ({
            id: call.id,
            type: 'function',
            function: { name: call.name, arguments: call.arguments },
          })),
        }
      : {}),
  }
}

function toolMessage(id, result) {
  return {
    role: 'tool',
    tool_call_id: id,
    content: JSON.stringify(result ?? null),
  }
}
