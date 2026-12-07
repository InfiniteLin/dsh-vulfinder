import { loadPrompt } from './prompts.mjs'
import { isAbortError, throwIfAborted, truncate } from './util.mjs'
import { ToolRuntime } from './tools/runtime.mjs'

const TERMINAL_VERDICTS = new Set(['verified', 'rejected', 'inconclusive'])

export function verifierContext(state, finding) {
  const citedEvidence = (finding.evidenceIds ?? [])
    .map((id) => state.evidence[id])
    .filter(Boolean)
  const citedFacts = (finding.factIds ?? [])
    .map((id) => state.facts[id])
    .filter(Boolean)
  return [
    '## Finding to verify',
    JSON.stringify({
      id: finding.id,
      title: finding.title,
      summary: finding.summary,
      severity: finding.severity,
      status: finding.status,
      repro: finding.repro ?? '',
      report: finding.report ?? {},
      intentId: finding.intentId ?? null,
    }, null, 2),
    '',
    '## Cited facts & evidence',
    JSON.stringify({ facts: citedFacts, evidence: citedEvidence }, null, 2),
    '',
    '## Task context',
    `Goal: ${state.goal}`,
    `Task directory (read-only): ${state.taskDir ?? '(none supplied)'}`,
    `Authorized scope: ${JSON.stringify(state.scope ?? [])}`,
    `Constraints: ${JSON.stringify(state.constraints ?? [])}`,
    ...(state.environment && state.environment.status !== 'idle'
      ? [
          '',
          '## Target environment (Docker)',
          JSON.stringify({
            status: state.environment.status,
            endpoints: state.environment.endpoints ?? [],
            ...(state.environment.credentials?.length ? { credentials: state.environment.credentials } : {}),
            ...(state.environment.composeProject ? { composeProject: state.environment.composeProject } : {}),
            ...(state.environment.containers?.length ? { containers: state.environment.containers } : {}),
            ...(state.environment.notes ? { notes: state.environment.notes } : {}),
          }, null, 2),
        ]
      : []),
  ].join('\n')
}

export async function verifierAgentPrompt(state, finding) {
  const system = await loadPrompt('verifier')
  return [
    system,
    '',
    '---',
    '',
    verifierContext(state, finding),
    '',
    `TASK_ID: ${state.taskId}`,
    `FINDING_ID: ${finding.id}`,
    'Every vulfinder verifier tool requires task_id and finding_id.',
  ].join('\n')
}

export async function runVerifierAgent({ service, findingId, signal }) {
  const store = service.store
  throwIfAborted(signal)
  const finding = store.state.findings[findingId]
  if (!finding) throw new Error(`finding not found: ${findingId}`)
  const prompt = await verifierAgentPrompt(store.state, finding)
  const onTurnStopping = typeof service.makeVerifierTurnStoppingGuard === 'function'
    ? service.makeVerifierTurnStoppingGuard(findingId)
    : null
  await service.runAgent('verifier', { prompt, signal, intentId: findingId, onTurnStopping })
  const current = store.state.findings[findingId]
  const status = current?.verification?.status ?? 'unverified'
  return { findingId, verificationStatus: status }
}

export async function runVerifier({ service, findingId, signal }) {
  const store = service.store
  throwIfAborted(signal)
  const finding = store.state.findings[findingId]
  if (!finding) throw new Error(`finding not found: ${findingId}`)
  const runtime = new ToolRuntime({ store, service, role: 'verifier', findingId, signal })
  const system = await loadPrompt('verifier')
  const messages = [
    { role: 'system', content: system },
    { role: 'user', content: verifierContext(store.state, finding) },
  ]
  let violations = 0
  const maxTurns = service.config.maxWorkerTurns ?? Infinity
  for (let turn = 1; turn <= maxTurns; turn += 1) {
    throwIfAborted(signal)
    service.assertBudget('model')
    const response = await service.modelCall({
      role: 'verifier',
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
      const status = store.state.findings[findingId]?.verification?.status ?? 'unverified'
      if (TERMINAL_VERDICTS.has(status)) break
      violations += 1
      if (violations >= 2) break
      messages.push({
        role: 'user',
        content: 'Protocol reminder: call `submit_verification` with your verdict (`verified`, `rejected`, or `inconclusive`) to settle this verification.',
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
      const status = store.state.findings[findingId]?.verification?.status ?? 'unverified'
      if (TERMINAL_VERDICTS.has(status)) {
        return { findingId, verificationStatus: status, text: truncate(lastText, 400) }
      }
    }
  }
  return {
    findingId,
    verificationStatus: store.state.findings[findingId]?.verification?.status ?? 'unverified',
  }
}
