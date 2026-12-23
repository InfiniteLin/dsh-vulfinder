import { newId, nowIso, sha256, truncate } from './util.mjs'
import { ensureFindingReport, ensureVerificationReport, normalizeFindingReport, reportDescriptor, validateAgentReport } from './finding-reports.mjs'
import { verificationRating } from './finding-rating.mjs'
import { normalizeCvssEstimate } from './verify-threshold.mjs'

export const INTENT_STATUSES = new Set([
  'pending',
  'running',
  'done',
  'failed',
  'cancelled',
])

export const FACT_CATEGORIES = ['general', 'attack_surface', 'candidate_sink', 'dead_end']
export const ANCHOR_FACT_CATEGORIES = new Set(['attack_surface', 'candidate_sink'])
export const DEFAULT_COLD_DEBOUNCE_ROUNDS = 3

export function normalizeSummary(summary) {
  return String(summary ?? '').trim().replace(/\s+/g, ' ').toLowerCase()
}

export async function addGoal(store, text) {
  const goal = {
    id: newId('goal'),
    kind: 'goal',
    text: String(text ?? '').trim(),
    status: 'open',
    createdAt: nowIso(),
  }
  if (!goal.text) throw new Error('goal text is required')
  await store.append({ type: 'goal_added', payload: { goal } })
  return goal
}

export function findIntentBySummary(state, summary, statuses = ['pending', 'running']) {
  const normalized = normalizeSummary(summary)
  return Object.values(state.intents).find(
    (intent) => statuses.includes(intent.status) && normalizeSummary(intent.summary) === normalized,
  )
}

export async function addIntent(store, input = {}, origin = 'planner') {
  const summary = String(input.summary ?? '').trim()
  if (!summary) throw new Error('summary is required')
  const state = store.state
  const parentIds = Array.isArray(input.parent_ids ?? input.parentIds) ? (input.parent_ids ?? input.parentIds) : []
  const seen = new Set()
  for (const parentId of parentIds) {
    if (seen.has(parentId)) throw new Error(`duplicate parent_id: ${parentId}`)
    seen.add(parentId)
    const parent = state.facts[parentId] ?? state.findings[parentId]
    if (!parent) throw new Error(`parent_id ${parentId} is not an existing fact/finding`)
  }
  const duplicate = findIntentBySummary(state, summary)
  if (duplicate) return { intent: duplicate, deduped: true }

  const intent = {
    id: newId('intent'),
    kind: 'intent',
    summary,
    status: 'pending',
    priority: Number.isInteger(input.priority) && input.priority > 0 ? input.priority : 5,
    parentIds,
    origin,
    attempts: 0,
    createdAt: nowIso(),
    updatedAt: nowIso(),
  }
  await store.append({ type: 'intent_added', payload: { intent } })
  return { intent, deduped: false }
}

export async function addFact(store, input = {}, intentId = null) {
  const summary = String(input.summary ?? '').trim()
  if (!summary) throw new Error('fact summary is required')
  const evidenceIds = normalizeIds(input.evidence_ids ?? input.evidenceIds)
  for (const id of evidenceIds) assertEvidence(store.state, id)
  const rawCategory = typeof input.category === 'string' ? input.category.trim().toLowerCase() : 'general'
  const category = FACT_CATEGORIES.includes(rawCategory) ? rawCategory : 'general'
  const fact = {
    id: newId('fact'),
    kind: 'fact',
    summary,
    detail: String(input.detail ?? ''),
    category,
    confidence: input.confidence === 'inferred' ? 'inferred' : 'observed',
    evidenceIds,
    intentId,
    createdAt: nowIso(),
  }
  await store.append({ type: 'fact_added', payload: { fact } })
  return fact
}

export function findDuplicateFinding(state, { title, report = {} }) {
  const normTitle = normalizeSummary(title)
  const normComponent = report?.component ? normalizeSummary(report.component) : ''
  const normCwe = report?.cwe ? String(report.cwe).trim().toUpperCase() : ''
  return Object.values(state.findings).find((existing) => {
    if (existing.verification?.status === 'rejected' || existing.status === 'rejected') return false
    if (normalizeSummary(existing.title) === normTitle) return true
    if (normComponent && normCwe) {
      const existingComp = existing.report?.component ? normalizeSummary(existing.report.component) : ''
      const existingCwe = existing.report?.cwe ? String(existing.report.cwe).trim().toUpperCase() : ''
      if (existingComp === normComponent && existingCwe === normCwe) return true
    }
    return false
  }) ?? null
}

export async function addFinding(store, input = {}, intentId = null) {
  const title = String(input.title ?? input.summary ?? '').trim()
  if (!title) throw new Error('finding title is required')
  const evidenceIds = normalizeIds(input.evidence_ids ?? input.evidenceIds)
  if (evidenceIds.length === 0) throw new Error('report_finding requires at least one evidence id')
  for (const id of evidenceIds) assertEvidence(store.state, id)
  // A report defaults to "suspected": reachability, a 200 response, or a
  // version string is not a confirmed vulnerability. Callers must opt in to
  // "confirmed" with an explicit, non-empty reproduction.
  const status = input.status === 'confirmed' ? 'confirmed' : 'suspected'
  const repro = String(input.repro ?? '').trim()
  if (status === 'confirmed' && !repro) {
    throw new Error('a confirmed finding requires a non-empty repro')
  }
  const references = input.fact_ids ?? input.factIds ?? []
  if (!Array.isArray(references) || references.some(id => typeof id !== 'string' || !id.trim())) {
    throw new Error('fact_ids must be an array of non-empty fact ids')
  }
  const factIds = [...new Set(references.map(id => id.trim()))]
  for (const id of factIds) {
    if (!store.state.facts[id]) throw new Error(`supporting fact not found: ${id}`)
  }
  const report = normalizeFindingReport(input.report)
  // Optional, unrated Worker estimate used only to decide whether an automatic
  // Verifier is worth its cost. The Verifier's own CVSS vector is the real rating.
  const estimate = normalizeCvssEstimate(input.cvss_estimate ?? input.cvssEstimate)
  // report_markdown is optional during discovery so Workers can stay focused on
  // exploration and evidence; if supplied, it is still strictly validated.
  const hasAgentReport = input.report_markdown !== undefined
  const reportMarkdown = hasAgentReport ? validateAgentReport(input.report_markdown) : null
  const reportOrigin = hasAgentReport ? 'worker' : 'draft'

  const duplicate = findDuplicateFinding(store.state, { title, report })
  if (duplicate) {
    const mergedEvidence = [...new Set([...(duplicate.evidenceIds ?? []), ...evidenceIds])]
    const mergedFacts = [...new Set([...(duplicate.factIds ?? []), ...factIds])]
    const mergedReport = { ...report, ...(duplicate.report ?? {}) }
    const patch = {
      evidenceIds: mergedEvidence,
      factIds: mergedFacts,
      report: mergedReport,
      repro: duplicate.repro || repro,
    }
    if (duplicate.status !== 'confirmed' && status === 'confirmed' && patch.repro) {
      patch.status = 'confirmed'
    }
    if (!duplicate.reportMarkdown && reportMarkdown) {
      patch.reportMarkdown = reportMarkdown
      patch.reportOrigin = 'worker'
    }
    if (estimate && estimate.score > (duplicate.estimate?.score ?? -1)) patch.estimate = estimate
    const candidate = { ...duplicate, ...patch }
    await ensureFindingReport(store, candidate, { replaceDraft: true })
    if (candidate.reportFileSha256 !== duplicate.reportFileSha256) {
      patch.reportFileSha256 = candidate.reportFileSha256
    }
    await store.append({ type: 'finding_updated', payload: { id: duplicate.id, patch } })
    return { ...store.state.findings[duplicate.id], deduped: true }
  }

  const finding = {
    id: newId('finding'),
    kind: 'finding',
    title,
    summary: String(input.summary ?? title),
    severity: null,
    status,
    estimate,
    evidenceIds,
    factIds,
    repro,
    report,
    reportMarkdown,
    reportOrigin,
    verification: {
      status: 'unverified',
      notes: null,
      evidenceIds: [],
      verifiedAt: null,
    },
    intentId,
    createdAt: nowIso(),
  }
  // Do not persist a finding successfully without its corresponding report.
  await ensureFindingReport(store, finding)
  await store.append({ type: 'finding_added', payload: { finding } })
  return { ...finding, deduped: false }
}

export async function updateFindingVerification(store, findingId, input = {}) {
  const existing = store.state.findings[findingId]
  if (!existing) throw new Error(`finding not found: ${findingId}`)
  const verdict = String(input.verdict ?? '').trim().toLowerCase()
  if (!['verified', 'rejected', 'inconclusive'].includes(verdict)) {
    throw new Error('verdict must be one of: verified, rejected, inconclusive')
  }
  const notes = String(input.notes ?? input.verification_notes ?? '').trim()
  if (!notes) throw new Error('verification notes are required')
  const assessment = String(input.assessment ?? '').trim() || null
  const evidenceIds = normalizeIds(input.evidence_ids ?? input.evidenceIds)
  for (const id of evidenceIds) assertEvidence(store.state, id)
  if (verdict === 'verified' && evidenceIds.length === 0) {
    throw new Error('a verified finding requires at least one verification evidence_id')
  }
  const explicitRepro = String(input.repro ?? '').trim()
  const repro = explicitRepro || existing.repro || ''
  if (verdict === 'verified' && !repro) {
    throw new Error('a verified finding requires a non-empty repro')
  }
  const extraReport = input.report !== undefined ? normalizeFindingReport(input.report) : {}
  const mergedReport = { ...(existing.report ?? {}), ...extraReport }
  const hasMarkdown = input.report_markdown !== undefined
  if (verdict === 'verified' && !hasMarkdown && !existing.reportMarkdown) {
    throw new Error('a verified finding requires report_markdown containing the full vulnerability report')
  }
  const reportMarkdown = hasMarkdown ? validateAgentReport(input.report_markdown) : existing.reportMarkdown ?? null
  const mergedEvidence = [...new Set([...(existing.evidenceIds ?? []), ...evidenceIds])]
  const patch = {
    status: verdict === 'verified' ? 'confirmed' : verdict === 'rejected' ? 'rejected' : existing.status,
    ...verificationRating(verdict, input, existing),
    repro,
    evidenceIds: mergedEvidence,
    report: mergedReport,
    verification: {
      status: verdict,
      notes,
      ...(assessment ? { assessment } : {}),
      repro: verdict === 'verified' ? repro : (explicitRepro || null),
      evidenceIds,
      verifiedAt: nowIso(),
    },
  }
  if (hasMarkdown) {
    patch.reportMarkdown = reportMarkdown
    patch.reportOrigin = 'verifier'
  }
  const candidate = { ...existing, ...patch }
  await ensureFindingReport(store, candidate, { replaceDraft: true })
  await ensureVerificationReport(store, candidate, { replace: true })
  if (candidate.reportFileSha256 !== existing.reportFileSha256) {
    patch.reportFileSha256 = candidate.reportFileSha256
  }
  await store.append({ type: 'finding_updated', payload: { id: findingId, patch } })
  return store.state.findings[findingId]
}

export async function markFindingSkipped(store, findingId, { reason, threshold, triageReason = null }) {
  const existing = store.state.findings[findingId]
  if (!existing) throw new Error(`finding not found: ${findingId}`)
  const patch = {
    verification: {
      ...(existing.verification ?? {}),
      status: 'skipped',
      notes: reason,
      threshold,
      ...(triageReason ? { triageReason } : {}),
      skippedAt: nowIso(),
    },
  }
  const candidate = { ...existing, ...patch }
  await ensureFindingReport(store, candidate, { replaceDraft: true })
  if (candidate.reportFileSha256 !== existing.reportFileSha256) patch.reportFileSha256 = candidate.reportFileSha256
  await store.append({ type: 'finding_updated', payload: { id: findingId, patch } })
  return store.state.findings[findingId]
}

export async function updatePlannerNotes(store, notes) {
  const text = String(notes ?? '')
  if (Buffer.byteLength(text, 'utf8') > 16_384) {
    throw new Error('planner notes exceed 16384 bytes')
  }
  await store.append({ type: 'planner_notes_updated', payload: { notes: text } })
  return { bytes: Buffer.byteLength(text, 'utf8'), updatedAt: store.state.plannerNotesUpdatedAt }
}

export async function updateEnvironment(store, patch = {}) {
  await store.append({ type: 'environment_updated', payload: { patch } })
  return store.state.environment
}

export async function addEvidence(store, evidence) {
  const node = {
    id: evidence.id ?? newId('evidence'),
    kind: 'evidence',
    type: evidence.type ?? 'artifact',
    summary: String(evidence.summary ?? ''),
    path: evidence.path ?? null,
    sha256: evidence.sha256 ?? sha256(evidence.summary ?? ''),
    intentId: evidence.intentId ?? null,
    createdAt: nowIso(),
  }
  await store.append({ type: 'evidence_added', payload: { evidence: node } })
  return node
}

export async function proveGoal(store, { goalId, evidenceId, reason }) {
  const state = store.state
  const goal = state.goals.find((item) => item.id === goalId)
  if (!goal) throw new Error(`goal not found: ${goalId}`)
  if (goal.status === 'met') throw new Error(`goal already met: ${goalId}`)
  const evidence = state.evidence[evidenceId] ?? state.facts[evidenceId] ?? state.findings[evidenceId]
  if (!evidence) throw new Error(`prove_goal evidence not found: ${evidenceId}`)
  const text = String(reason ?? '').trim()
  if (!text) throw new Error('prove_goal reason is required')
  await store.append({
    type: 'goal_met',
    payload: { goalId, evidenceId, reason: text },
  })
  return state.goals.find((item) => item.id === goalId)
}

export async function patchIntent(store, intentId, patch) {
  const intent = store.state.intents[intentId]
  if (!intent) throw new Error(`intent not found: ${intentId}`)
  if (patch.status && !INTENT_STATUSES.has(patch.status)) {
    throw new Error(`invalid intent status: ${patch.status}`)
  }
  await store.append({ type: 'intent_patch', payload: { id: intentId, patch } })
  return store.state.intents[intentId]
}

export function frontier(state) {
  return Object.values(state.intents)
    .filter((intent) => intent.status === 'pending')
    .sort((left, right) => (right.priority ?? 5) - (left.priority ?? 5) || left.createdAt.localeCompare(right.createdAt))
}

export function compactFactForPlanner(fact, detailCap = 500) {
  const detail = String(fact.detail ?? '').trim()
  const truncated = detail.length > detailCap
  return {
    id: fact.id,
    summary: fact.summary,
    ...(fact.category && fact.category !== 'general' ? { category: fact.category } : {}),
    ...(detail ? { detail: truncate(detail, detailCap) } : {}),
    ...(truncated ? { detail_truncated: true } : {}),
    confidence: fact.confidence,
    evidence_ids: fact.evidenceIds,
    intent_id: fact.intentId,
  }
}

/**
 * Pure structural hot/cold partition (inspired by ARTEX coldgraph.go, zero LLM cost).
 *
 * - Every live intent (`pending` / `running`) and every non-rejected finding keeps
 *   its full upstream ancestor chain (`parentIds`, yielding `intentId`, supporting
 *   `factIds`) in the hot set. Referencing a cold fact in a new intent's `parent_ids`
 *   immediately revives that fact and its producing intent back into the hot region.
 * - `attack_surface` and `candidate_sink` facts stay permanently pinned in `anchorFacts`.
 * - Settled (`done` / `failed`) intents that are not hot and have been settled for at
 *   least `coldDebounceRounds` Planner rounds fold into compact `coldBranches`, hiding
 *   their non-anchor, unreferenced `general` / `dead_end` facts from the hot fact window
 *   while keeping all underlying nodes 100% intact for `node_detail` and `list_facts`.
 */
export function computeColdGraph(state, coldDebounceRounds = undefined) {
  const intents = Object.values(state.intents ?? {})
  const facts = Object.values(state.facts ?? {})
  const findings = Object.values(state.findings ?? {})
  const currentRound = Number(state.stats?.plannerRounds ?? 0)
  const rawDebounce = coldDebounceRounds !== undefined
    ? coldDebounceRounds
    : (state.runtimePolicy && Object.hasOwn(state.runtimePolicy, 'coldDebounceRounds')
        ? state.runtimePolicy.coldDebounceRounds
        : DEFAULT_COLD_DEBOUNCE_ROUNDS)
  const foldingDisabled = rawDebounce === null
  const debounce = foldingDisabled
    ? Infinity
    : Math.max(1, Number.isFinite(Number(rawDebounce)) ? Math.trunc(Number(rawDebounce)) : DEFAULT_COLD_DEBOUNCE_ROUNDS)

  const referencedFacts = new Set(findings.flatMap((f) => f.factIds ?? []))
  const anchorFacts = facts.filter((f) => ANCHOR_FACT_CATEGORIES.has(f.category))
  const anchorFactIds = new Set(anchorFacts.map((f) => f.id))

  const upstream = new Map()
  const linkParent = (parentId, childId) => {
    if (!parentId || !childId || parentId === childId) return
    let set = upstream.get(childId)
    if (!set) {
      set = new Set()
      upstream.set(childId, set)
    }
    set.add(parentId)
  }

  for (const intent of intents) {
    for (const pid of intent.parentIds ?? []) linkParent(pid, intent.id)
  }
  for (const fact of facts) {
    if (fact.intentId && state.intents?.[fact.intentId]) linkParent(fact.intentId, fact.id)
  }
  for (const finding of findings) {
    if (finding.intentId && state.intents?.[finding.intentId]) linkParent(finding.intentId, finding.id)
    for (const fid of finding.factIds ?? []) {
      if (state.facts?.[fid]) linkParent(fid, finding.id)
    }
  }

  const hotNodes = new Set()
  const stack = []
  for (const intent of intents) {
    if (intent.status === 'pending' || intent.status === 'running') stack.push(intent.id)
  }
  for (const finding of findings) {
    if (finding.status !== 'rejected' && finding.verification?.status !== 'rejected') {
      stack.push(finding.id)
    }
  }
  while (stack.length > 0) {
    const id = stack.pop()
    if (!id || hotNodes.has(id)) continue
    hotNodes.add(id)
    const parents = upstream.get(id)
    if (parents) {
      for (const pid of parents) {
        if (!hotNodes.has(pid)) stack.push(pid)
      }
    }
  }
  for (const fact of facts) {
    const parentIntent = fact.intentId ? state.intents?.[fact.intentId] : null
    if (parentIntent && (parentIntent.status === 'pending' || parentIntent.status === 'running')) {
      hotNodes.add(fact.id)
    }
  }

  const factsByIntent = new Map()
  for (const fact of facts) {
    if (!fact.intentId) continue
    let list = factsByIntent.get(fact.intentId)
    if (!list) {
      list = []
      factsByIntent.set(fact.intentId, list)
    }
    list.push(fact)
  }

  const coldIntentIds = new Set()
  const foldedFactIds = new Set()
  const coldBranches = []

  if (!foldingDisabled) {
    const settledCandidates = intents
      .filter((intent) => ['done', 'failed'].includes(intent.status))
      .sort((a, b) => (b.settledRound ?? 0) - (a.settledRound ?? 0) || (b.updatedAt ?? '').localeCompare(a.updatedAt ?? ''))

    for (const intent of settledCandidates) {
      if (hotNodes.has(intent.id)) continue
      if (typeof intent.settledRound !== 'number') continue
      if (currentRound - intent.settledRound < debounce) continue
      coldIntentIds.add(intent.id)
      const yielded = factsByIntent.get(intent.id) ?? []
      const folded = yielded.filter((f) => !anchorFactIds.has(f.id) && !referencedFacts.has(f.id) && !hotNodes.has(f.id))
      for (const f of folded) foldedFactIds.add(f.id)
      coldBranches.push({
        intent_id: intent.id,
        summary: intent.summary,
        status: intent.status,
        settled_round: intent.settledRound,
        outcome: truncate(String(intent.result ?? ''), 200),
        folded_fact_count: folded.length,
        ...(folded.length ? { folded_fact_ids: folded.slice(0, 12).map((f) => f.id) } : {}),
      })
    }
  }

  return {
    hotNodes,
    anchorFacts,
    anchorFactIds,
    referencedFacts,
    coldIntentIds,
    foldedFactIds,
    coldBranches,
  }
}

export function graphOverview(state, options = {}) {
  const intents = Object.values(state.intents)
  const facts = Object.values(state.facts)
  const {
    anchorFacts,
    anchorFactIds,
    referencedFacts,
    coldIntentIds,
    foldedFactIds,
    coldBranches,
  } = computeColdGraph(state, options.coldDebounceRounds)

  const recent = intents
    .filter((intent) => ['done', 'failed'].includes(intent.status) && !coldIntentIds.has(intent.id))
    .sort((left, right) => (right.updatedAt ?? '').localeCompare(left.updatedAt ?? ''))
    .slice(0, 10)
  const hotFactPool = facts.filter((fact) => !foldedFactIds.has(fact.id) && !anchorFactIds.has(fact.id))
  const COLD_BRANCHES_CAP = 20
  const shownColdBranches = coldBranches.slice(0, COLD_BRANCHES_CAP)
  const overflowColdIntentIds = coldBranches.slice(COLD_BRANCHES_CAP).map((b) => b.intent_id)

  return {
    task_id: state.taskId,
    goal: state.goal,
    scope: state.scope,
    constraints: state.constraints,
    goals: state.goals,
    open_intents: intents.filter((intent) => intent.status === 'pending').map(compactIntent),
    running_intents: intents.filter((intent) => intent.status === 'running').map(compactIntent),
    recent_done: recent.map(compactIntent),
    ...(shownColdBranches.length ? { cold_branches: shownColdBranches } : {}),
    ...(overflowColdIntentIds.length ? { cold_branches_more_ids: overflowColdIntentIds } : {}),
    counts: {
      intents: intents.length,
      pending: intents.filter((intent) => intent.status === 'pending').length,
      running: intents.filter((intent) => intent.status === 'running').length,
      done: intents.filter((intent) => intent.status === 'done').length,
      failed: intents.filter((intent) => intent.status === 'failed').length,
      facts: facts.length,
      anchor_facts: anchorFacts.length,
      folded_facts: foldedFactIds.size,
      cold_branches: coldBranches.length,
      findings: Object.keys(state.findings).length,
      evidence: Object.keys(state.evidence).length,
    },
    findings: Object.values(state.findings).map((finding) => ({
      id: finding.id,
      title: finding.title,
      severity: finding.severity,
      rating: finding.rating ?? null,
      estimate: finding.estimate ?? null,
      status: finding.status,
      verification: finding.verification ?? { status: 'unverified' },
      evidence_ids: finding.evidenceIds,
      fact_ids: finding.factIds ?? [],
      intent_id: finding.intentId,
      report: reportDescriptor(finding),
    })),
    ...(anchorFacts.length ? { anchor_facts: anchorFacts.map((fact) => compactFactForPlanner(fact)) } : {}),
    facts: hotFactPool
      .filter((fact, index) => index >= hotFactPool.length - 30 || referencedFacts.has(fact.id))
      .map((fact) => compactFactForPlanner(fact)),
    evidence: Object.values(state.evidence).slice(-30).map((item) => ({
      id: item.id,
      summary: item.summary,
      intent_id: item.intentId,
      path: item.path ?? null,
      artifact: item.path ?? null,
      sha256: item.sha256 ?? null,
    })),
    planner_notes: state.plannerNotes || null,
    last_planner_summary: state.lastPlannerSummary || null,
    environment: state.environment ?? { status: 'idle', endpoints: [] },
    hints: state.hints.slice(-5),
  }
}

function compactIntent(intent) {
  const filesRead = intent.filesRead ?? []
  return {
    id: intent.id,
    summary: intent.summary,
    status: intent.status,
    priority: intent.priority,
    attempts: intent.attempts ?? 0,
    ...(filesRead.length ? { files_read_count: intent.filesReadCount ?? filesRead.length, files_read: filesRead.slice(0, 12) } : {}),
    result: intent.result ?? null,
  }
}

function normalizeIds(value) {
  if (!Array.isArray(value)) return []
  return value.map((item) => String(item)).filter(Boolean)
}

function assertEvidence(state, id) {
  if (!state.evidence[id]) throw new Error(`evidence not found: ${id}`)
}

