import { ANCHOR_FACT_CATEGORIES, graphOverview, patchIntent } from './graph.mjs'
import { loadPrompt } from './prompts.mjs'
import { abortError, isAbortError, throwIfAborted, truncate } from './util.mjs'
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
  const existingSessionId = typeof intent.workerSessionId === 'string' && intent.workerSessionId.trim()
    ? intent.workerSessionId.trim()
    : null
  const canResume = Boolean(
    existingSessionId
    && (typeof service.runtime?.canResumeSession === 'function'
      ? service.runtime.canResumeSession()
      : typeof service.runtime?.agents?.resume === 'function'),
  )
  const priorSteps = canResume ? (Number(store.state.stats?.workerToolCalls?.[intentId] ?? 0) || 0) : 0
  const maxSteps = service.maxWorkerExploreSteps
  const resumeAtStepCeiling = Boolean(canResume && typeof maxSteps === 'number' && Number.isFinite(maxSteps) && maxSteps > 0 && priorSteps >= maxSteps)
  const initialSteps = resumeAtStepCeiling ? maxSteps : priorSteps

  const runState = typeof service.beginWorkerRun === 'function'
    ? service.beginWorkerRun(intentId, signal, null, { initialSteps })
    : null
  let wrapupNotice = null
  if (resumeAtStepCeiling && typeof service.enterWorkerWrapup === 'function') {
    wrapupNotice = service.enterWorkerWrapup(intentId)
  }
  const prompt = canResume
    ? workerResumePrompt(store.state, intent, { usedSteps: priorSteps, maxSteps, wrapupNotice })
    : await workerAgentPrompt(store.state, intent)
  const fallbackPrompt = canResume ? () => workerAgentPrompt(store.state, store.state.intents[intentId] ?? intent) : null
  const onTurnStopping = typeof service.makeWorkerTurnStoppingGuard === 'function'
    ? service.makeWorkerTurnStoppingGuard(intentId)
    : null
  const workerSignal = runState?.signal ?? signal
  try {
    await service.runAgent('worker', {
      prompt,
      fallbackPrompt,
      resumeSessionId: canResume ? existingSessionId : null,
      onSessionStarted: async (childId, { resumed } = {}) => {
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
      signal: workerSignal,
      intentId,
      onTurnStopping,
    })
  } catch (error) {
    if (isAbortError(error) && runState?.graceTimedOut && !signal?.aborted) {
      await service.settleWorkerGraceTimeout?.(intentId)
      const settled = store.state.intents[intentId]
      return { status: settled?.status ?? 'failed', reason: 'wrapup_timeout' }
    }
    throw error
  } finally {
    service.endWorkerRun?.(intentId)
  }
  const current = store.state.intents[intentId]
  if (!current) throw new Error(`intent disappeared: ${intentId}`)
  if (!['done', 'failed', 'cancelled'].includes(current.status)) {
    if (service.stopReason || (signal?.aborted && !runState?.graceTimedOut)) {
      throw abortError()
    }
    if (runState?.wrappingUp) {
      await service.settleWorkerGraceTimeout?.(intentId)
      const after = store.state.intents[intentId]
      return { status: after?.status ?? 'failed', reason: 'wrapup_no_finish' }
    }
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
  const runState = typeof service.beginWorkerRun === 'function'
    ? service.beginWorkerRun(intentId, signal)
    : null
  const workerSignal = runState?.signal ?? signal
  const runtime = new ToolRuntime({ store, service, role: 'worker', intentId, signal: workerSignal })
  const system = await loadPrompt('worker')
  const messages = [
    { role: 'system', content: system },
    { role: 'user', content: workerContext(store.state, intent) },
  ]
  let lastText = ''
  let violations = 0
  const maxTurns = service.config.maxWorkerTurns ?? Infinity

  try {
    for (let turn = 1; turn <= maxTurns; turn += 1) {
      throwIfAborted(workerSignal)
      service.assertBudget('model')
      const response = await service.modelCall({
        role: 'worker',
        messages,
        tools: runtime.definitions(),
        signal: workerSignal,
      })
      lastText = response.content ?? ''
      const calls = response.toolCalls ?? []
      messages.push(assistantMessage(lastText, calls))
      if (calls.length === 0) {
        violations += 1
        const wrapupPrompt = service.isWorkerWrappingUp?.(intentId)
          ? service.workerWrapupNotice?.(intentId)
          : null
        messages.push({
          role: 'user',
          content: wrapupPrompt || 'Protocol violation: a plain-text answer cannot settle an intent. Call `finish` now, or continue with tools.',
        })
        if (violations >= 2) {
          if (runState?.wrappingUp && typeof service.settleWorkerGraceTimeout === 'function') {
            await service.settleWorkerGraceTimeout(intentId)
            return { status: store.state.intents[intentId]?.status ?? 'failed', reason: 'wrapup_no_finish' }
          }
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
        throwIfAborted(workerSignal)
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
  } catch (error) {
    if (isAbortError(error) && runState?.graceTimedOut && !signal?.aborted) {
      await service.settleWorkerGraceTimeout?.(intentId)
      return { status: store.state.intents[intentId]?.status ?? 'failed', reason: 'wrapup_timeout' }
    }
    throw error
  } finally {
    service.endWorkerRun?.(intentId)
  }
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

export function workerResumePrompt(state, intent, { usedSteps = 0, maxSteps = null, wrapupNotice = null } = {}) {
  const recordedFacts = Object.values(state.facts ?? {})
    .filter((fact) => fact.intentId === intent.id)
    .map((fact) => ({
      id: fact.id,
      ...(fact.category && fact.category !== 'general' ? { category: fact.category } : {}),
      summary: fact.summary,
    }))
  const recordedFindings = Object.values(state.findings ?? {})
    .filter((finding) => finding.intentId === intent.id)
    .map((finding) => ({
      id: finding.id,
      title: finding.title,
      status: finding.status,
      verificationStatus: finding.verification?.status ?? 'unverified',
    }))
  const sections = [
    '## Task resumed (reusing existing Worker session)',
    `Your investigation of intent \`${intent.id}\` ("${intent.summary}") was interrupted before calling \`finish\` and is now resumed in this same session.`,
    'Continue directly from where your previous step stopped — do NOT re-read files or repeat probes that are already in your conversation history above, and do NOT re-report facts or findings already committed below.',
  ]
  if (typeof maxSteps === 'number' && Number.isFinite(maxSteps) && maxSteps > 0) {
    const remaining = Math.max(0, maxSteps - usedSteps)
    sections.push(`Exploration step budget: ${usedSteps}/${maxSteps} tool calls used (${remaining} exploration calls remaining before wrap-up).`)
  }
  if (wrapupNotice) {
    sections.push('', wrapupNotice)
  }
  if (state.environment) {
    sections.push(
      '',
      '## Current target environment (Docker)',
      JSON.stringify({
        status: state.environment.status ?? 'idle',
        endpoints: state.environment.endpoints ?? [],
        ...(state.environment.containers?.length
          ? {
              containers: state.environment.containers.map((c) => ({
                name: c.name,
                ...(c.service ? { service: c.service } : {}),
                ...(c.status ? { status: c.status } : {}),
              })),
            }
          : {}),
        ...(state.environment.notes ? { notes: state.environment.notes } : {}),
      }, null, 2),
    )
  }
  if (recordedFacts.length || recordedFindings.length) {
    sections.push(
      '',
      '## Already committed to graph by this intent',
      JSON.stringify({
        ...(recordedFacts.length ? { facts: recordedFacts } : {}),
        ...(recordedFindings.length ? { findings: recordedFindings } : {}),
      }, null, 2),
    )
  }
  sections.push(
    '',
    `TASK_ID: ${state.taskId}`,
    `INTENT_ID: ${intent.id}`,
    'Conclude with `finish(status, summary)` once this intent is settled.',
  )
  return sections.join('\n')
}

export function workerContext(state, intent) {
  const {
    checkpoint: _checkpoint,
    assetIds: _assetIds,
    workerSessionId: _workerSessionId,
    filesRead: _filesRead,
    filesReadCount: _filesReadCount,
    trace: _trace,
    ...intentSummary
  } = intent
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
  const anchorFacts = Object.values(state.facts)
    .filter((fact) => !parentIdSet.has(fact.id) && ANCHOR_FACT_CATEGORIES.has(fact.category))
    .slice(-12)
    .map((fact) => ({
      id: fact.id,
      category: fact.category,
      summary: fact.summary,
      confidence: fact.confidence,
    }))
  const anchorIdSet = new Set(anchorFacts.map((fact) => fact.id))
  const recentFacts = Object.values(state.facts)
    .filter((fact) => !parentIdSet.has(fact.id) && !anchorIdSet.has(fact.id))
    .slice(-8)
    .map((fact) => ({
      id: fact.id,
      ...(fact.category && fact.category !== 'general' ? { category: fact.category } : {}),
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
  const knownFalsePositives = Object.values(state.findings)
    .filter((finding) => finding.status === 'rejected' || finding.verification?.status === 'rejected')
    .slice(-15)
    .map((finding) => ({
      id: finding.id,
      title: finding.title,
      ...(finding.report?.component ? { component: finding.report.component } : {}),
      ...(finding.report?.cwe ? { cwe: finding.report.cwe } : {}),
      ...(finding.rating?.exclusion ? { exclusion: finding.rating.exclusion } : {}),
      ...(finding.verification?.notes ? { reason: truncate(finding.verification.notes, 240) } : {}),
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
    ...(state.environment && state.environment.status !== 'idle'
      ? [
          '',
          '## Target environment (Docker)',
          JSON.stringify({
            status: state.environment.status,
            endpoints: state.environment.endpoints ?? [],
            ...(state.environment.containers?.length
              ? {
                  containers: state.environment.containers.map((c) => ({
                    name: c.name,
                    ...(c.service ? { service: c.service } : {}),
                    ...(c.status ? { status: c.status } : {}),
                  })),
                }
              : {}),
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
      ...(anchorFacts.length ? { anchor_facts: anchorFacts } : {}),
      ...(recentFacts.length ? { recent_facts: recentFacts } : {}),
      ...(findingIndex.length ? { existing_findings: findingIndex } : {}),
      ...(knownFalsePositives.length ? { known_false_positives: knownFalsePositives } : {}),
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
