import { compactFactForPlanner, graphOverview, frontier } from './graph.mjs'
import { loadPrompt } from './prompts.mjs'
import { isAbortError, throwIfAborted, truncate } from './util.mjs'
import { ToolRuntime } from './tools/runtime.mjs'

/**
 * Run one Planner round as a real DSH subagent. When the runtime supports
 * persistent sessions, subsequent rounds reuse the same Planner session with a
 * compact incremental delta prompt; otherwise a fresh subagent runs with the
 * full graph and persisted working notes.
 */
export async function runPlannerAgent({ service, signal }) {
  const store = service.store
  throwIfAborted(signal)
  if (store.state.status !== 'running') return { stopped: true }
  const before = new Set(Object.keys(store.state.intents))
  const openBefore = new Set(
    Object.values(store.state.intents)
      .filter((intent) => ['pending', 'running'].includes(intent.status))
      .map((intent) => intent.id),
  )
  const hintsBefore = store.state.hints.length
  const response = typeof service.runPlannerSessionRound === 'function'
    ? await service.runPlannerSessionRound({
        buildInitialPrompt: () => plannerAgentPrompt(store.state),
        buildDeltaPrompt: (watermark, meta) => plannerDeltaPrompt(store.state, watermark, meta),
        buildResumePrompt: (persistedMeta, meta) => plannerResumePrompt(store.state, persistedMeta, meta),
        captureWatermark: () => capturePlannerWatermark(store.state),
        serializeWatermark: (watermark) => serializePlannerWatermark(watermark),
        deserializeWatermark: (raw) => deserializePlannerWatermark(raw),
        mergeOwnDispatches: (watermark) => mergePlannerOwnDispatches(watermark, store.state),
        signal,
      })
    : await service.runAgent('planner', { prompt: await plannerAgentPrompt(store.state), signal })
  if (response?.skipped) return response
  return finishPlannerRound({ service, before, openBefore, hintsBefore, lastText: response?.text ?? '' })
}

export class PlannerProtocolError extends Error {
  constructor(message) {
    super(message)
    this.name = 'PlannerProtocolError'
    this.code = 'PLANNER_PROTOCOL'
  }
}

/**
 * A real tool loop. The model must choose intents or prove the goal; when the
 * model returns neither, the task is paused instead of fabricating a plan.
 */
export async function runPlannerTurn({ service, signal }) {
  const store = service.store
  throwIfAborted(signal)
  if (store.state.status !== 'running') return { stopped: true }
  const runtime = new ToolRuntime({ store, service, role: 'planner', signal })
  const system = await loadPrompt('planner')
  const before = new Set(Object.keys(store.state.intents))
  const openBefore = new Set(
    Object.values(store.state.intents)
      .filter((intent) => ['pending', 'running'].includes(intent.status))
      .map((intent) => intent.id),
  )
  const hintsBefore = store.state.hints.length
  const messages = [
    { role: 'system', content: system },
    { role: 'user', content: plannerContext(store.state) },
  ]
  let lastText = ''
  const maxTurns = service.config.maxPlannerTurns ?? Infinity

  for (let turn = 1; turn <= maxTurns; turn += 1) {
    throwIfAborted(signal)
    service.assertBudget('model')
    const tools = runtime.definitions()
    const response = await service.modelCall({
      role: 'planner',
      messages,
      tools,
      signal,
    })
    lastText = response.content ?? ''
    const calls = response.toolCalls ?? []
    messages.push(assistantMessage(lastText, calls))
    if (calls.length === 0) break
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
      if (store.state.goalMet) break
    }
    if (store.state.goalMet) break
  }

  return finishPlannerRound({ service, before, openBefore, hintsBefore, lastText })
}

async function finishPlannerRound({ service, before, openBefore = null, hintsBefore = null, lastText }) {
  const store = service.store
  await store.append({ type: 'stats_added', payload: { patch: { plannerRounds: (store.state.stats.plannerRounds ?? 0) + 1 } } })
  const trimmed = String(lastText ?? '').trim()
  if (trimmed) {
    await store.append({ type: 'planner_round_summary', payload: { summary: truncate(trimmed, 1500) } })
  }
  const state = store.state
  const added = Object.keys(state.intents).filter((id) => !before.has(id)).length
  if (state.goalMet) return { goalMet: true, added, text: truncate(lastText, 500) }

  const pending = frontier(state)
  const open = Object.values(state.intents).filter((intent) => ['pending', 'running'].includes(intent.status))
  const verifying = (service.verifierJobs?.size ?? 0) > 0 || (service.verifierQueue?.length ?? 0) > 0
  const building = Boolean(service.builderJob) || state.environment?.status === 'building'
  const settledDuringRound = openBefore
    ? [...openBefore].some((id) => ['done', 'failed'].includes(state.intents[id]?.status))
    : false
  const newHintDuringRound = typeof hintsBefore === 'number' && state.hints.length > hintsBefore
  if (added === 0 && pending.length === 0 && open.length === 0 && !verifying && !building && !settledDuringRound && !newHintDuringRound) {
    throw new PlannerProtocolError(
      `planner returned no intents while the goal is open (planning text: ${truncate(lastText, 300) || '<empty>'})`,
    )
  }
  return { goalMet: false, added, pending: pending.length, text: truncate(lastText, 500) }
}

export function capturePlannerWatermark(state) {
  return {
    intentSnapshots: new Map(
      Object.values(state.intents).map((intent) => [
        intent.id,
        { status: intent.status, result: intent.result ?? null, attempts: intent.attempts ?? 0 },
      ]),
    ),
    factIds: new Set(Object.keys(state.facts)),
    findingSnapshots: new Map(
      Object.values(state.findings).map((finding) => [
        finding.id,
        {
          status: finding.status,
          severity: finding.severity ?? null,
          ratingKey: JSON.stringify(finding.rating ?? null),
          verificationStatus: finding.verification?.status ?? 'unverified',
          evidenceCount: finding.evidenceIds?.length ?? 0,
        },
      ]),
    ),
    goalSnapshots: new Map(state.goals.map(goal => [goal.id, goal.status])),
    envSnapshot: {
      status: state.environment?.status ?? 'idle',
      endpointsKey: JSON.stringify(state.environment?.endpoints ?? []),
      notes: state.environment?.notes ?? '',
      blocker: state.environment?.blocker ?? null,
    },
    hintCount: state.hints.length,
  }
}

export function serializePlannerWatermark(watermark) {
  if (!watermark || typeof watermark !== 'object') return null
  return {
    intents: watermark.intentSnapshots instanceof Map ? [...watermark.intentSnapshots.entries()] : [],
    factIds: watermark.factIds instanceof Set ? [...watermark.factIds] : [],
    findings: watermark.findingSnapshots instanceof Map ? [...watermark.findingSnapshots.entries()] : [],
    goals: watermark.goalSnapshots instanceof Map ? [...watermark.goalSnapshots.entries()] : [],
    envSnapshot: watermark.envSnapshot ? { ...watermark.envSnapshot } : null,
    hintCount: Number(watermark.hintCount ?? 0) || 0,
  }
}

export function deserializePlannerWatermark(raw) {
  if (!raw || typeof raw !== 'object') return null
  return {
    intentSnapshots: new Map(Array.isArray(raw.intents) ? raw.intents : []),
    factIds: new Set(Array.isArray(raw.factIds) ? raw.factIds : []),
    findingSnapshots: new Map(Array.isArray(raw.findings) ? raw.findings : []),
    goalSnapshots: new Map(Array.isArray(raw.goals) ? raw.goals : []),
    envSnapshot: raw.envSnapshot && typeof raw.envSnapshot === 'object' ? { ...raw.envSnapshot } : null,
    hintCount: Number(raw.hintCount ?? 0) || 0,
  }
}

/**
 * Absorb Planner's own non-terminal dispatches (newly added pending/running
 * intents and newly started finding verifications) into the delivery watermark
 * so Planner does not wake up on its own tool mutations, while preserving any
 * Worker/Verifier completions, new facts, findings, or hints that arrived
 * concurrently during Planner inference.
 */
export function mergePlannerOwnDispatches(watermark, state) {
  if (!watermark || !state) return watermark
  for (const intent of Object.values(state.intents ?? {})) {
    if (watermark.intentSnapshots.has(intent.id)) continue
    if (intent.status === 'pending' || intent.status === 'running') {
      watermark.intentSnapshots.set(intent.id, {
        status: intent.status,
        result: intent.result ?? null,
        attempts: intent.attempts ?? 0,
      })
    }
  }
  for (const finding of Object.values(state.findings ?? {})) {
    const prev = watermark.findingSnapshots.get(finding.id)
    if (!prev) continue
    const currentStatus = finding.verification?.status ?? 'unverified'
    if (prev.verificationStatus !== 'verifying' && currentStatus === 'verifying') {
      prev.verificationStatus = 'verifying'
    }
  }
  if (watermark.envSnapshot && watermark.envSnapshot.status !== 'building' && state.environment?.status === 'building') {
    watermark.envSnapshot.status = 'building'
  }
  return watermark
}

export function plannerDeltaPrompt(state, watermark, meta = {}) {
  const intents = Object.values(state.intents)
  const intentUpdates = intents
    .filter((intent) => {
      const prev = watermark?.intentSnapshots?.get(intent.id)
      if (!prev) return true
      return prev.status !== intent.status || prev.result !== (intent.result ?? null) || prev.attempts !== (intent.attempts ?? 0)
    })
    .map((intent) => {
      const filesRead = intent.filesRead ?? []
      return {
        id: intent.id,
        summary: intent.summary,
        status: intent.status,
        attempts: intent.attempts ?? 0,
        ...(filesRead.length ? { files_read_count: intent.filesReadCount ?? filesRead.length, files_read: filesRead.slice(0, 10) } : {}),
        result: intent.result ?? null,
      }
    })

  const newFacts = Object.values(state.facts)
    .filter((fact) => !watermark?.factIds?.has(fact.id))
    .map((fact) => compactFactForPlanner(fact, 500))

  const findingUpdates = Object.values(state.findings)
    .filter((finding) => {
      const prev = watermark?.findingSnapshots?.get(finding.id)
      if (!prev) return true
      return prev.status !== finding.status
        || prev.severity !== (finding.severity ?? null)
        || prev.ratingKey !== JSON.stringify(finding.rating ?? null)
        || prev.verificationStatus !== (finding.verification?.status ?? 'unverified')
        || prev.evidenceCount !== (finding.evidenceIds?.length ?? 0)
    })
    .map((finding) => ({
      id: finding.id,
      title: finding.title,
      severity: finding.severity,
      rating: finding.rating ?? null,
      estimate: finding.estimate ?? null,
      status: finding.status,
      verification: finding.verification ?? { status: 'unverified' },
      evidence_ids: finding.evidenceIds,
    }))

  const newHints = state.hints.slice(watermark?.hintCount ?? 0)
  const goalUpdates = state.goals
    .filter(goal => watermark?.goalSnapshots?.get(goal.id) !== goal.status)
    .map(goal => ({ id: goal.id, status: goal.status }))
  const env = state.environment ?? { status: 'idle', endpoints: [] }
  const prevEnv = watermark?.envSnapshot
  const environmentChanged = Boolean(
    prevEnv
    && (
      prevEnv.status !== (env.status ?? 'idle')
      || prevEnv.endpointsKey !== JSON.stringify(env.endpoints ?? [])
      || prevEnv.notes !== (env.notes ?? '')
      || prevEnv.blocker !== (env.blocker ?? null)
    ),
  )
  if (!meta.forceNonEmpty && !intentUpdates.length && !newFacts.length && !findingUpdates.length && !newHints.length && !goalUpdates.length && !environmentChanged) return null
  const workerLimit = meta.workerLimit !== undefined ? meta.workerLimit : state.workerLimit !== undefined ? state.workerLimit : 3
  const activeWorkers = meta.activeWorkers ?? intents.filter((i) => i.status === 'running').length
  const queuedWorkers = meta.queuedWorkers ?? 0
  const openIntents = intents.filter((i) => i.status === 'pending').length
  const runningIntents = intents.filter((i) => i.status === 'running').length
  const completedIntents = intents.filter((i) => i.status === 'done' || i.status === 'failed').length
  const verifyingFindings = meta.verifyingCount ?? Object.values(state.findings).filter((f) => f.verification?.status === 'verifying').length
  const envStatus = env.status ?? 'idle'
  const hasOpenGoal = !state.goalMet && ((state.goals ?? []).length === 0 || (state.goals ?? []).some((goal) => goal.status === 'open'))
  const workDrained = activeWorkers === 0
    && queuedWorkers === 0
    && openIntents === 0
    && runningIntents === 0
    && verifyingFindings === 0
    && envStatus !== 'building'
    && hasOpenGoal
  const delta = {
    live_status: {
      active_workers: activeWorkers,
      queued_workers: queuedWorkers,
      worker_limit: workerLimit,
      worker_limit_unlimited: workerLimit === null,
      available_slots: workerLimit === null ? null : Math.max(0, workerLimit - activeWorkers),
      open_intents: openIntents,
      running_intents: runningIntents,
      completed_intents: completedIntents,
      verifying_findings: verifyingFindings,
      total_facts: Object.keys(state.facts ?? {}).length,
      total_findings: Object.keys(state.findings ?? {}).length,
      environment_status: envStatus,
    },
    ...(intentUpdates.length ? { intent_updates: intentUpdates } : {}),
    ...(newFacts.length ? { new_facts: newFacts } : {}),
    ...(findingUpdates.length ? { finding_updates: findingUpdates } : {}),
    ...(environmentChanged ? { environment_update: env } : {}),
    ...(newHints.length ? { new_hints: newHints } : {}),
    ...(goalUpdates.length ? { goal_updates: goalUpdates } : {}),
  }

  const sections = [
    `## Incremental update (session round ${meta.sessionRound ?? 2})`,
    JSON.stringify(delta, null, 2),
  ]
  if (workDrained) {
    sections.push(
      '',
      '## Synthesis checkpoint (all current intents settled)',
      'Do not default to `prove_goal` merely because the current wave of intents finished.',
      'Before deciding whether to finish, synthesize clues across completed intents, facts, and findings (call `graph_overview`, `list_facts`, or `node_detail` if needed and update `update_notes`):',
      '1. Can facts or partial leads from different branches (including rejected/skipped items) be chained via `parent_ids` into higher-impact attack paths?',
      '2. Are there newly ready live Docker endpoints or static-only hypotheses that should now be tested dynamically?',
      '3. Are there unexplored external/unauthenticated entrypoints, routes, parsers, or roles in your `update_notes` checklist worth a follow-up wave?',
      'If promising hypotheses or unexplored high-value surfaces remain, dispatch concrete follow-up intents via `add_intent`. Call `prove_goal` only if the goal\'s specific narrow target is satisfied or high-value avenues are genuinely exhausted.',
    )
  }
  sections.push('', `TASK_ID: ${state.taskId}`)
  return sections.join('\n')
}

export function plannerResumePrompt(state, persistedMeta = null, meta = {}) {
  const watermark = deserializePlannerWatermark(persistedMeta?.watermark)
  const resumedWorkers = Object.values(state.intents ?? {})
    .filter((intent) => ['pending', 'running'].includes(intent.status))
    .map((intent) => ({
      id: intent.id,
      summary: intent.summary,
      status: intent.status,
      priority: intent.priority ?? 5,
      reusing_worker_session: Boolean(intent.workerSessionId),
    }))
  const reopenedGoal = (state.goals ?? []).some((goal) => goal.status === 'open' && goal.reopenedAt)
  const interruptedMidTurn = persistedMeta ? persistedMeta.parked === false : true

  const headerLines = [
    `## Task resumed (reusing Planner session, round ${meta.sessionRound ?? ((persistedMeta?.rounds ?? 1) + 1)})`,
    'This task was interrupted and has now been resumed in your existing Planner conversation session.',
  ]
  if (interruptedMidTurn) {
    headerLines.push('Your previous planning turn was interrupted before settling. Review the current status below (call `graph_overview`, `list_facts`, or `node_detail` only if you need details not already in your context) and complete your planning action.')
  }
  if (reopenedGoal) {
    headerLines.push('Reopened task: the user reopened this task after a previous completion to continue investigating. Follow the latest user hints (if any) or explore deeper/unexplored surfaces instead of immediately re-proving the goal solely with prior evidence.')
  }
  if (resumedWorkers.length > 0) {
    headerLines.push(
      'Unfinished intents already resumed or queued automatically (do NOT create duplicate intents for these):',
      JSON.stringify(resumedWorkers, null, 2),
    )
  }

  if (watermark) {
    const deltaText = plannerDeltaPrompt(state, watermark, { ...meta, forceNonEmpty: true })
    return [...headerLines, '', deltaText].join('\n')
  }

  const recentSettled = Object.values(state.intents ?? {})
    .filter((intent) => intent.status === 'done' || intent.status === 'failed')
    .slice(-10)
    .map((intent) => ({
      id: intent.id,
      summary: intent.summary,
      status: intent.status,
      result: intent.result ?? null,
    }))
  const latestHints = (state.hints ?? []).slice(-5)
  const fallbackPayload = {
    counts: graphOverview(state).counts,
    environment: {
      status: state.environment?.status ?? 'idle',
      endpoints: state.environment?.endpoints ?? [],
      ...(state.environment?.notes ? { notes: state.environment.notes } : {}),
    },
    ...(recentSettled.length ? { recent_settled_intents: recentSettled } : {}),
    ...(latestHints.length ? { recent_hints: latestHints } : {}),
  }
  return [
    ...headerLines,
    '',
    '## Current checkpoint summary',
    JSON.stringify(fallbackPayload, null, 2),
    '',
    `TASK_ID: ${state.taskId}`,
  ].join('\n')
}

export async function plannerAgentPrompt(state) {
  const system = await loadPrompt('planner')
  return [
    system,
    '',
    '---',
    '',
    plannerContext(state),
    '',
    `TASK_ID: ${state.taskId}`,
    'Every vulfinder role tool requires this task_id. Stay inside the authorized scope.',
  ].join('\n')
}

export function plannerContext(state) {
  const notesBlock = [
    state.plannerNotes ? `### Persisted notes\n${state.plannerNotes}` : null,
    state.lastPlannerSummary ? `### Last round summary\n${state.lastPlannerSummary}` : null,
  ].filter(Boolean)
  const {
    task_id: _taskId,
    goal: _goal,
    scope: _scope,
    constraints: _constraints,
    planner_notes: _plannerNotes,
    last_planner_summary: _lastSummary,
    ...graphSnapshot
  } = graphOverview(state)
  const reopenedGoal = (state.goals ?? []).some((goal) => goal.status === 'open' && goal.reopenedAt)
  return [
    '## Mission',
    `Goal: ${state.goal}`,
    `Task directory (read-only): ${state.taskDir ?? '(none supplied)'}`,
    `Authorized scope: ${JSON.stringify(state.scope ?? [])}`,
    `Constraints: ${JSON.stringify(state.constraints ?? [])}`,
    ...(reopenedGoal
      ? ['Reopened task: the user reopened this task after a previous completion to continue investigating. Follow the latest user hints (if any) or explore deeper/unexplored surfaces instead of immediately re-proving the goal solely with prior evidence.']
      : []),
    ...(notesBlock.length ? ['', '## Working memory', ...notesBlock] : []),
    '',
    '## Current graph snapshot',
    JSON.stringify(graphSnapshot, null, 2),
    '',
    'Runnable intents added via `add_intent` are queued automatically for Workers.',
  ].join('\n')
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
