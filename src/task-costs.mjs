import fs from 'node:fs'
import os from 'node:os'
import path from 'node:path'
import { summarizeTaskTitle } from './util.mjs'

const CURRENCY_SYMBOLS = {
  CNY: '¥',
  USD: '$',
  EUR: '€',
  GBP: '£',
  JPY: '¥',
  HKD: 'HK$',
  TWD: 'NT$',
  KRW: '₩',
  SGD: 'S$',
  AUD: 'A$',
  CAD: 'C$',
}

const DEFAULT_FX_RATES = {
  USD: 1,
  CNY: 7.2,
  EUR: 0.92,
}

const ROLE_ORDER = {
  main: 0,
  planner: 1,
  builder: 2,
  worker: 3,
  verifier: 4,
  subagent: 5,
}

const num = (v) => (typeof v === 'number' && Number.isFinite(v) && v >= 0 ? v : 0)

function resolveDshHomeDir(explicitHome = null) {
  if (typeof explicitHome === 'string' && explicitHome.trim()) return explicitHome.trim()
  if (typeof process.env.DSH_HOME === 'string' && process.env.DSH_HOME.trim()) {
    return process.env.DSH_HOME.trim()
  }
  return path.join(os.homedir(), '.dsh')
}

export function defaultCostMeterLedgerPath(dshHome = null) {
  return path.join(resolveDshHomeDir(dshHome), 'storages', 'cost-meter', 'ledger.json')
}

const ledgerCache = new Map()

function emptyUsageBucket() {
  return {
    input: 0,
    output: 0,
    cacheRead: 0,
    cacheWrite: 0,
    reasoning: 0,
    calls: 0,
    costUsd: 0,
    apiCostUsd: 0,
    costCny: 0,
    apiCostCny: 0,
    costEur: 0,
    apiCostEur: 0,
    hasFrozenCny: true,
    hasFrozenEur: true,
    rowCount: 0,
  }
}

function accumulateBucket(target, src) {
  if (!src || typeof src !== 'object') return
  target.input += num(src.input)
  target.output += num(src.output)
  target.cacheRead += num(src.cacheRead)
  target.cacheWrite += num(src.cacheWrite)
  target.reasoning += num(src.reasoning)
  target.calls += num(src.calls)
  const costUsd = num(src.cost)
  const apiCostUsd = src.apiCost !== undefined ? num(src.apiCost) : costUsd
  target.costUsd += costUsd
  target.apiCostUsd += apiCostUsd

  if (typeof src.costCny === 'number' && Number.isFinite(src.costCny)) {
    target.costCny += Math.max(0, src.costCny)
    target.apiCostCny += typeof src.apiCostCny === 'number' && Number.isFinite(src.apiCostCny)
      ? Math.max(0, src.apiCostCny)
      : Math.max(0, src.costCny)
  } else {
    target.hasFrozenCny = false
  }

  if (typeof src.costEur === 'number' && Number.isFinite(src.costEur)) {
    target.costEur += Math.max(0, src.costEur)
    target.apiCostEur += typeof src.apiCostEur === 'number' && Number.isFinite(src.apiCostEur)
      ? Math.max(0, src.apiCostEur)
      : Math.max(0, src.costEur)
  } else {
    target.hasFrozenEur = false
  }

  target.rowCount += 1
}

function toDisplayMoney(bucket, currency, fxRates) {
  const code = String(currency || 'CNY').toUpperCase()
  const rate = num(fxRates?.[code]) || num(DEFAULT_FX_RATES[code]) || 1
  let cost
  let apiCost
  if (code === 'USD') {
    cost = bucket.costUsd
    apiCost = bucket.apiCostUsd
  } else if (code === 'CNY' && bucket.rowCount > 0 && bucket.hasFrozenCny) {
    cost = bucket.costCny
    apiCost = bucket.apiCostCny
  } else if (code === 'EUR' && bucket.rowCount > 0 && bucket.hasFrozenEur) {
    cost = bucket.costEur
    apiCost = bucket.apiCostEur
  } else {
    cost = bucket.costUsd * rate
    apiCost = bucket.apiCostUsd * rate
  }
  return { cost, apiCost }
}

/**
 * Load and index dsh-cost-meter's ledger.json by sessionId, cached by mtime+size
 * so polling costs stays sub-millisecond.
 */
export function readCostMeterLedger(ledgerPath = null) {
  const filePath = ledgerPath || defaultCostMeterLedgerPath()
  let stat
  try {
    stat = fs.statSync(filePath)
  } catch {
    return null
  }
  const key = path.resolve(filePath)
  const cached = ledgerCache.get(key)
  if (cached && cached.mtimeMs === stat.mtimeMs && cached.size === stat.size) {
    return cached.index
  }
  let raw
  try {
    raw = JSON.parse(fs.readFileSync(filePath, 'utf8'))
  } catch {
    return null
  }
  const config = raw && typeof raw.config === 'object' && raw.config !== null ? raw.config : {}
  const currency = typeof config.currency === 'string' && config.currency.trim()
    ? config.currency.trim().toUpperCase()
    : 'CNY'
  const symbol = typeof config.symbol === 'string' && config.symbol.trim()
    ? config.symbol.trim()
    : (CURRENCY_SYMBOLS[currency] ?? `${currency} `)
  const fxRates = {
    ...DEFAULT_FX_RATES,
    ...(config.fxRates && typeof config.fxRates === 'object' ? config.fxRates : {}),
  }
  if (typeof config.exchangeRate === 'number' && Number.isFinite(config.exchangeRate) && config.exchangeRate > 0) {
    if (!fxRates[currency]) fxRates[currency] = config.exchangeRate
  }
  const showTotalWithPlan = config.showTotalWithPlan !== false

  const sessions = new Map()
  for (const day of Object.values(raw?.days ?? {})) {
    if (!Array.isArray(day?.sessions)) continue
    for (const row of day.sessions) {
      if (!row || typeof row !== 'object' || typeof row.id !== 'string' || !row.id) continue
      let agg = sessions.get(row.id)
      if (!agg) {
        agg = {
          id: row.id,
          title: '',
          firstAt: null,
          lastAt: null,
          usage: emptyUsageBucket(),
          byModel: new Map(),
        }
        sessions.set(row.id, agg)
      }
      if (typeof row.title === 'string' && row.title.trim()) agg.title = row.title.trim()
      if (typeof row.at === 'number' && Number.isFinite(row.at) && row.at > 0) {
        agg.firstAt = agg.firstAt == null ? row.at : Math.min(agg.firstAt, row.at)
        agg.lastAt = agg.lastAt == null ? row.at : Math.max(agg.lastAt, row.at)
      }
      accumulateBucket(agg.usage, row)
      if (row.byProviderModel && typeof row.byProviderModel === 'object') {
        for (const [modelKey, modelRow] of Object.entries(row.byProviderModel)) {
          if (!modelKey || !modelRow || typeof modelRow !== 'object') continue
          let m = agg.byModel.get(modelKey)
          if (!m) {
            m = emptyUsageBucket()
            agg.byModel.set(modelKey, m)
          }
          accumulateBucket(m, modelRow)
        }
      }
    }
  }

  const index = {
    path: filePath,
    currency,
    symbol,
    fxRates,
    showTotalWithPlan,
    sessions,
  }
  ledgerCache.set(key, { mtimeMs: stat.mtimeMs, size: stat.size, index })
  return index
}

function splitProviderModel(key) {
  const str = String(key || '')
  const sep = str.includes(':') ? ':' : str.includes('/') ? '/' : ''
  if (!sep) return { provider: '', model: str || 'unknown' }
  const idx = str.indexOf(sep)
  return {
    provider: str.slice(0, idx),
    model: str.slice(idx + 1) || str,
  }
}

function classifyRole(id, label, state, isRoot) {
  const lower = String(label || '').toLowerCase()
  if (lower.includes('vulfinder-planner') || (id && id === state?.plannerSessionId && id !== state?.mainSessionId)) return 'planner'
  if (lower.includes('vulfinder-builder')) return 'builder'
  if (lower.includes('vulfinder-verifier')) return 'verifier'
  if (lower.includes('vulfinder-worker')) return 'worker'
  if (isRoot) return 'main'
  for (const agent of state?.activeAgents ?? []) {
    if (agent?.sessionId === id && typeof agent.role === 'string') {
      const r = agent.role.toLowerCase()
      if (r === 'planner' || r === 'builder' || r === 'worker' || r === 'verifier') return r
    }
  }
  for (const intent of Object.values(state?.intents ?? {})) {
    if (intent?.workerSessionId === id) return 'worker'
  }
  if (lower.includes('planner')) return 'planner'
  if (lower.includes('builder')) return 'builder'
  if (lower.includes('verifier')) return 'verifier'
  if (lower.includes('worker')) return 'worker'
  return isRoot ? 'main' : 'subagent'
}

function matchIntentForSession(id, label, state) {
  const intents = Object.values(state?.intents ?? {})
  for (const intent of intents) {
    if (intent?.workerSessionId === id) return intent
  }
  const text = String(label || '')
  const m = text.match(/vulfinder-worker-(intent-[a-zA-Z0-9_-]+)/i)
    ?? text.match(/\b(intent-[a-zA-Z0-9_-]+)/i)
  if (m) {
    const found = state?.intents?.[m[1]] ?? intents.find((it) => it?.id === m[1])
    if (found) return found
  }
  return null
}

function parseTimestampMs(value) {
  if (typeof value === 'number' && Number.isFinite(value) && value > 0) return value
  if (typeof value === 'string' && value.trim()) {
    const parsed = Date.parse(value)
    if (!Number.isNaN(parsed) && parsed > 0) return parsed
  }
  return null
}

function extractLiveEventStats(liveSession) {
  if (!liveSession || typeof liveSession.snapshotEvents !== 'function') return null
  let events
  try {
    events = liveSession.snapshotEvents()
  } catch {
    return null
  }
  if (!Array.isArray(events) || events.length === 0) return null
  let firstTime = null
  let lastTime = null
  let turns = 0
  let steps = 0
  let input = 0
  let output = 0
  let cacheRead = 0
  let cacheWrite = 0
  let reasoning = 0
  let usageCalls = 0
  let lastModelKey = ''
  for (const ev of events) {
    if (!ev || typeof ev !== 'object') continue
    const t = parseTimestampMs(ev.time)
    if (t !== null) {
      firstTime = firstTime === null ? t : Math.min(firstTime, t)
      lastTime = lastTime === null ? t : Math.max(lastTime, t)
    }
    if (ev.type === 'turn/start') turns += 1
    else if (ev.type === 'step/start') steps += 1
    const data = ev.data ?? {}
    const provider = data.provider ?? data.message?.source?.provider ?? data.header?.config?.provider
    const model = data.model ?? data.message?.source?.model ?? data.header?.config?.model
    if (provider && model) lastModelKey = `${provider}:${model}`
    else if (model) lastModelKey = String(model)
    const u = data.usage ?? data.chunk?.usage
    if (u && typeof u === 'object' && (ev.type === 'assistant/message' || (ev.type === 'assistant/chunk' && data.chunk?.type === 'usage'))) {
      input += num(u.inputTokens ?? u.input ?? u.promptTokens)
      output += num(u.outputTokens ?? u.output ?? u.completionTokens)
      cacheRead += num(u.cacheReadTokens ?? u.cacheRead ?? u.cachedInputTokens)
      cacheWrite += num(u.cacheWriteTokens ?? u.cacheWrite)
      reasoning += num(u.reasoningTokens ?? u.reasoning)
      usageCalls += 1
    }
  }
  return {
    firstTime,
    lastTime,
    turns,
    steps,
    input,
    output,
    cacheRead,
    cacheWrite,
    reasoning,
    usageCalls,
    lastModelKey,
  }
}

function formatRoleBadge(role, counters) {
  if (role === 'main') return '项目'
  if (role === 'planner') {
    counters.planner += 1
    return counters.planner === 1 ? 'VP' : `VP${counters.planner}`
  }
  if (role === 'builder') {
    counters.builder += 1
    return counters.builder === 1 ? 'VB' : `VB${counters.builder}`
  }
  if (role === 'worker') {
    counters.worker += 1
    return `VW${counters.worker}`
  }
  if (role === 'verifier') {
    counters.verifier += 1
    return `VV${counters.verifier}`
  }
  counters.subagent += 1
  return `SA${counters.subagent}`
}

function collectTaskSessionHints(state) {
  const out = []
  const seen = new Set()
  const add = (id, meta = {}) => {
    const trimmed = typeof id === 'string' ? id.trim() : ''
    if (!trimmed || seen.has(trimmed)) return
    seen.add(trimmed)
    out.push({ id: trimmed, ...meta })
  }
  if (state?.mainSessionId) add(state.mainSessionId, { hintRole: 'main' })
  if (state?.plannerSessionId) add(state.plannerSessionId, { hintRole: 'planner', hintParent: state?.mainSessionId ?? null })
  for (const agent of state?.activeAgents ?? []) {
    if (agent?.sessionId) {
      add(agent.sessionId, {
        hintRole: agent.role,
        hintLabel: agent.label,
        hintParent: agent.role === 'planner' ? (state?.mainSessionId ?? null) : (state?.plannerSessionId ?? state?.mainSessionId ?? null),
        hintStartedAt: parseTimestampMs(agent.startedAt),
        hintRunning: true,
      })
    }
  }
  for (const intent of Object.values(state?.intents ?? {})) {
    if (intent?.workerSessionId) {
      add(intent.workerSessionId, {
        hintRole: 'worker',
        hintLabel: `vulfinder-worker-${intent.id}`,
        hintParent: state?.plannerSessionId ?? state?.mainSessionId ?? null,
        hintStartedAt: parseTimestampMs(intent.createdAt),
        hintEndedAt: parseTimestampMs(intent.updatedAt),
      })
    }
  }
  return out
}

function readProjectionValues({ id, header, liveSession, sessionProjections, sessionProjectionCache }) {
  const keys = ['subagent', 'subagentCatalog', 'subagentTiming', 'title']
  if (liveSession && sessionProjections) {
    try {
      const snap = typeof sessionProjections.getProjections === 'function'
        ? sessionProjections.getProjections(liveSession, keys)
        : sessionProjections.snapshot?.(liveSession, keys)
      if (snap?.values && typeof snap.values === 'object') return snap.values
    } catch {
      // Fall back to cached snapshot.
    }
  }
  if (header && sessionProjectionCache && typeof sessionProjectionCache.cachedSnapshot === 'function') {
    try {
      const snap = sessionProjectionCache.cachedSnapshot(header, keys)
      if (snap?.values && typeof snap.values === 'object') return snap.values
    } catch {
      // Cache may not have a row for this session yet.
    }
  }
  return null
}

function timingDurationMs(timing) {
  if (!timing || typeof timing !== 'object') return null
  const settled = typeof timing.settledMs === 'number' && Number.isFinite(timing.settledMs) && timing.settledMs >= 0
    ? timing.settledMs
    : 0
  let activeMs = 0
  if (timing.active && typeof timing.active === 'object') {
    const since = parseTimestampMs(timing.active.since)
    const through = parseTimestampMs(timing.active.through)
    if (since !== null && through !== null && through >= since) {
      activeMs = through - since
    }
  }
  const total = settled + activeMs
  return total > 0 ? total : null
}

function titleTextOf(titleVal) {
  if (typeof titleVal === 'string') return titleVal.trim()
  if (titleVal && typeof titleVal === 'object') {
    if (typeof titleVal.title === 'string' && titleVal.title.trim()) return titleVal.title.trim()
    if (typeof titleVal.text === 'string' && titleVal.text.trim()) return titleVal.text.trim()
    if (typeof titleVal.displayTitle === 'string' && titleVal.displayTitle.trim()) return titleVal.displayTitle.trim()
  }
  return ''
}

function collectFromLineageTrace(trace, nodeMap) {
  if (!trace || typeof trace !== 'object') return null
  const addRecord = (record, parentIdOverride = undefined) => {
    const hdr = record?.header ?? record
    if (!hdr || typeof hdr.id !== 'string' || !hdr.id) return null
    const existing = nodeMap.get(hdr.id)
    const parentId = parentIdOverride !== undefined
      ? parentIdOverride
      : (typeof hdr.parentSession === 'string' && hdr.parentSession ? hdr.parentSession : null)
    const next = {
      id: hdr.id,
      header: record?.header ?? existing?.header ?? null,
      parentId: existing?.parentId ?? parentId,
      origin: hdr.origin ?? existing?.origin ?? null,
      label: (typeof hdr.label === 'string' && hdr.label.trim())
        ? hdr.label.trim()
        : (typeof hdr.title === 'string' && hdr.title.trim())
          ? hdr.title.trim()
          : (existing?.label ?? ''),
      createdAt: parseTimestampMs(hdr.createdAt) ?? existing?.createdAt ?? null,
      updatedAt: parseTimestampMs(hdr.updatedAt) ?? existing?.updatedAt ?? null,
      live: Boolean(record?.live ?? existing?.live),
      delegationDepth: typeof hdr.delegationDepth === 'number' ? hdr.delegationDepth : (existing?.delegationDepth ?? null),
    }
    nodeMap.set(hdr.id, next)
    return hdr.id
  }

  const rootRecord = trace.complete && trace.root ? trace.root : (trace.ancestors?.at(-1) ?? trace.target)
  const rootId = addRecord(rootRecord, null)

  // Add ancestors chain if target was a child
  const chain = [...(trace.ancestors ?? [])].reverse()
  let prevId = rootId
  for (const anc of chain) {
    const id = addRecord(anc, anc?.header?.id === rootId ? null : prevId)
    if (id) prevId = id
  }
  const targetId = addRecord(trace.target)

  const walk = (nodes, fallbackParentId) => {
    if (!Array.isArray(nodes)) return
    for (const item of nodes) {
      const id = addRecord(item?.session, item?.session?.header?.parentSession ?? fallbackParentId)
      if (id && Array.isArray(item?.descendants) && item.descendants.length > 0) {
        walk(item.descendants, id)
      }
    }
  }
  walk(trace.descendants, targetId ?? rootId)
  return rootId ?? targetId
}

/**
 * Build a complete per-session and project-wide cost breakdown for one vulfinder task.
 * Mirrors dsh-cost-meter's billing numbers by reading its ledger.json (plus live
 * costMeter.getSessionCost for active sessions when mounted in the host).
 */
export async function buildTaskCostReport({
  state,
  resolveMainSessionId = null,
  sessionQuery = null,
  sessions = null,
  sessionProjections = null,
  sessionProjectionCache = null,
  costMeter = null,
  ledgerPath = null,
  dshHome = null,
} = {}) {
  const taskId = String(state?.taskId ?? '')
  const taskTitle = summarizeTaskTitle(state?.title, state?.goal) || taskId

  const ledger = readCostMeterLedger(ledgerPath || defaultCostMeterLedgerPath(dshHome))
  const currency = ledger?.currency ?? 'CNY'
  const symbol = ledger?.symbol ?? (CURRENCY_SYMBOLS[currency] ?? `${currency} `)
  const fxRates = ledger?.fxRates ?? DEFAULT_FX_RATES
  const showTotalWithPlan = ledger?.showTotalWithPlan ?? true

  let mainSessionId = typeof state?.mainSessionId === 'string' && state.mainSessionId.trim()
    ? state.mainSessionId.trim()
    : null
  if (!mainSessionId && typeof resolveMainSessionId === 'function') {
    try {
      const resolved = await resolveMainSessionId(state)
      if (resolved) mainSessionId = resolved
    } catch {
      // Best-effort lineage resolution.
    }
  }

  const nodeMap = new Map()
  let rootSessionId = mainSessionId

  // 1. Discover full lineage tree from host sessionQuery
  const traceSeed = mainSessionId ?? state?.plannerSessionId ?? collectTaskSessionHints(state)[0]?.id ?? null
  if (traceSeed && typeof sessionQuery?.traceSession === 'function') {
    try {
      const trace = await sessionQuery.traceSession(traceSeed)
      const tracedRoot = collectFromLineageTrace(trace, nodeMap)
      if (tracedRoot) rootSessionId = tracedRoot
      // If traceSeed was a child (e.g. plannerSessionId), also trace from the root so sibling planners/children are included!
      if (tracedRoot && tracedRoot !== traceSeed) {
        const fullTrace = await sessionQuery.traceSession(tracedRoot).catch(() => null)
        if (fullTrace) collectFromLineageTrace(fullTrace, nodeMap)
      }
    } catch {
      // Session query trace may fail on pruned sessions.
    }
  }

  // 2. Also inspect sessionQuery.listSessions() if traceSession wasn't available or missed children
  if (rootSessionId && nodeMap.size <= 1 && typeof sessionQuery?.listSessions === 'function') {
    try {
      const listed = await sessionQuery.listSessions()
      if (Array.isArray(listed)) {
        const byId = new Map()
        for (const rec of listed) {
          const hdr = rec?.header ?? rec
          if (hdr && typeof hdr.id === 'string' && hdr.id) byId.set(hdr.id, rec)
        }
        const rootRec = byId.get(rootSessionId)
        if (rootRec) {
          const hdr = rootRec.header ?? rootRec
          nodeMap.set(rootSessionId, {
            id: rootSessionId,
            header: rootRec.header ?? null,
            parentId: null,
            origin: hdr.origin ?? null,
            label: hdr.label ?? hdr.title ?? '',
            createdAt: parseTimestampMs(hdr.createdAt),
            updatedAt: parseTimestampMs(hdr.updatedAt),
            live: Boolean(rootRec.live),
          })
        }
        for (const rec of listed) {
          const hdr = rec?.header ?? rec
          if (!hdr || typeof hdr.id !== 'string' || hdr.id === rootSessionId) continue
          if (hdr.origin !== 'subagent') continue
          let cur = hdr
          const seen = new Set([hdr.id])
          let underRoot = false
          while (cur?.origin === 'subagent' && typeof cur.parentSession === 'string' && cur.parentSession) {
            if (cur.parentSession === rootSessionId) {
              underRoot = true
              break
            }
            if (seen.has(cur.parentSession)) break
            seen.add(cur.parentSession)
            const parentRec = byId.get(cur.parentSession)
            cur = parentRec?.header ?? parentRec ?? null
          }
          if (underRoot) {
            nodeMap.set(hdr.id, {
              id: hdr.id,
              header: rec.header ?? null,
              parentId: hdr.parentSession ?? rootSessionId,
              origin: 'subagent',
              label: hdr.label ?? hdr.title ?? '',
              createdAt: parseTimestampMs(hdr.createdAt),
              updatedAt: parseTimestampMs(hdr.updatedAt),
              live: Boolean(rec.live),
            })
          }
        }
      }
    } catch {
      // Best-effort directory scan.
    }
  }

  // 3. Merge task-state hints (mainSessionId, plannerSessionId, intents, activeAgents)
  const activeAgentIds = new Set()
  for (const agent of state?.activeAgents ?? []) {
    if (agent?.sessionId) activeAgentIds.add(agent.sessionId)
  }
  for (const hint of collectTaskSessionHints(state)) {
    if (!rootSessionId) rootSessionId = hint.id
    const existing = nodeMap.get(hint.id)
    if (!existing) {
      nodeMap.set(hint.id, {
        id: hint.id,
        parentId: hint.id === rootSessionId ? null : (hint.hintParent ?? rootSessionId),
        origin: hint.id === rootSessionId && hint.hintRole === 'main' ? null : 'subagent',
        label: hint.hintLabel ?? '',
        createdAt: hint.hintStartedAt ?? null,
        updatedAt: hint.hintEndedAt ?? null,
        live: Boolean(hint.hintRunning),
      })
    } else {
      if (!existing.label && hint.hintLabel) existing.label = hint.hintLabel
      if (!existing.createdAt && hint.hintStartedAt) existing.createdAt = hint.hintStartedAt
      if (!existing.updatedAt && hint.hintEndedAt) existing.updatedAt = hint.hintEndedAt
      if (hint.hintRunning) existing.live = true
    }
  }

  // Ensure every node's parentId either exists in nodeMap or attaches to rootSessionId
  if (rootSessionId && nodeMap.has(rootSessionId)) {
    nodeMap.get(rootSessionId).parentId = null
  }
  for (const node of nodeMap.values()) {
    if (node.id === rootSessionId) continue
    if (!node.parentId || node.parentId === node.id || !nodeMap.has(node.parentId)) {
      node.parentId = rootSessionId && rootSessionId !== node.id ? rootSessionId : null
    }
  }

  // 3.5. Enrich metadata from DSH session projections (subagentCatalog, subagent, subagentTiming, title)
  // This is zero-I/O on the host and recovers the real subagent names (vulfinder-planner,
  // vulfinder-builder, vulfinder-worker-intent-*, vulfinder-verifier-*) and active-turn durations.
  const catalogLabels = new Map()
  const catalogCreatedAt = new Map()
  const timingBySession = new Map()
  const titleBySession = new Map()
  if (sessionProjections || sessionProjectionCache) {
    for (const meta of nodeMap.values()) {
      const liveSession = sessions?.get?.(meta.id) ?? null
      const header = meta.header ?? liveSession?.header ?? null
      const values = readProjectionValues({
        id: meta.id,
        header,
        liveSession,
        sessionProjections,
        sessionProjectionCache,
      })
      if (!values) continue
      const sub = values.subagent
      if (sub && typeof sub === 'object' && typeof sub.label === 'string' && sub.label.trim()) {
        if (!meta.label) meta.label = sub.label.trim()
      }
      const titleText = titleTextOf(values.title)
      if (titleText) titleBySession.set(meta.id, titleText)
      const dur = timingDurationMs(values.subagentTiming)
      if (dur !== null) timingBySession.set(meta.id, dur)
      if (Array.isArray(values.subagentCatalog)) {
        for (const entry of values.subagentCatalog) {
          if (!entry || typeof entry.id !== 'string' || !entry.id) continue
          const lbl = typeof entry.label === 'string' && entry.label.trim()
            ? entry.label.trim()
            : (typeof entry.name === 'string' && entry.name.trim() ? entry.name.trim() : '')
          if (lbl && !catalogLabels.has(entry.id)) catalogLabels.set(entry.id, lbl)
          const ca = parseTimestampMs(entry.createdAt)
          if (ca !== null && !catalogCreatedAt.has(entry.id)) catalogCreatedAt.set(entry.id, ca)
        }
      }
    }
    for (const meta of nodeMap.values()) {
      if (!meta.label && catalogLabels.has(meta.id)) meta.label = catalogLabels.get(meta.id)
      if (!meta.createdAt && catalogCreatedAt.has(meta.id)) meta.createdAt = catalogCreatedAt.get(meta.id)
    }
  }

  // 4. Enrich each node with cost-meter data (+ live own cost for active sessions)
  const rawNodes = []
  for (const meta of nodeMap.values()) {
    const isRoot = meta.id === rootSessionId
    const ledgerRow = ledger?.sessions.get(meta.id) ?? null
    const liveSession = sessions?.get?.(meta.id) ?? null
    const liveStats = extractLiveEventStats(liveSession)
    const isRunning = activeAgentIds.has(meta.id) || Boolean(liveSession?.running)

    // For live/running sessions, query live costMeter.getSessionCost(id).own if available
    // so in-flight turns show up before ledger.json's periodic disk flush.
    let liveCostRow = null
    if (isRunning && typeof costMeter?.getSessionCost === 'function') {
      try {
        const res = await costMeter.getSessionCost(meta.id)
        if (res?.found && res.own) liveCostRow = res.own
      } catch {
        // Fall back to disk ledger.
      }
    }

    const usage = emptyUsageBucket()
    const modelBuckets = new Map()

    const useLiveCost = liveCostRow && (
      !ledgerRow
      || num(liveCostRow.calls) >= ledgerRow.usage.calls
      || (num(liveCostRow.input) + num(liveCostRow.output) + num(liveCostRow.cacheRead))
        >= (ledgerRow.usage.input + ledgerRow.usage.output + ledgerRow.usage.cacheRead)
    )

    if (useLiveCost) {
      accumulateBucket(usage, liveCostRow)
      for (const [mk, mv] of Object.entries(liveCostRow.byProviderModel ?? {})) {
        const b = emptyUsageBucket()
        accumulateBucket(b, mv)
        modelBuckets.set(mk, b)
      }
    } else if (ledgerRow) {
      Object.assign(usage, { ...ledgerRow.usage })
      for (const [mk, mv] of ledgerRow.byModel.entries()) {
        modelBuckets.set(mk, { ...mv })
      }
    } else if (liveStats && (liveStats.input + liveStats.output + liveStats.cacheRead > 0)) {
      usage.input = liveStats.input
      usage.output = liveStats.output
      usage.cacheRead = liveStats.cacheRead
      usage.cacheWrite = liveStats.cacheWrite
      usage.reasoning = liveStats.reasoning
      usage.calls = liveStats.usageCalls || liveStats.steps || liveStats.turns
      if (liveStats.lastModelKey) {
        modelBuckets.set(liveStats.lastModelKey, { ...usage })
      }
    }

    const { cost: rawCost, apiCost: rawApiCost } = toDisplayMoney(usage, currency, fxRates)
    const displayCost = showTotalWithPlan ? rawCost : rawApiCost
    const totalTokens = usage.input + usage.output + usage.cacheRead + usage.cacheWrite
    const cacheDenominator = usage.input + usage.cacheRead
    const cacheHitRate = cacheDenominator > 0 ? usage.cacheRead / cacheDenominator : 0

    const byModel = []
    for (const [modelKey, mb] of modelBuckets.entries()) {
      const { provider, model } = splitProviderModel(modelKey)
      const { cost: mRawCost, apiCost: mApiCost } = toDisplayMoney(mb, currency, fxRates)
      const mDisplayCost = showTotalWithPlan ? mRawCost : mApiCost
      const mTotalTokens = mb.input + mb.output + mb.cacheRead + mb.cacheWrite
      byModel.push({
        key: modelKey,
        provider,
        model,
        input: mb.input,
        output: mb.output,
        cacheRead: mb.cacheRead,
        cacheWrite: mb.cacheWrite,
        reasoning: mb.reasoning,
        totalTokens: mTotalTokens,
        calls: mb.calls,
        cost: mDisplayCost,
        apiCost: mApiCost,
        costUsd: mb.costUsd,
        priced: mDisplayCost > 0 || mRawCost > 0,
      })
    }
    byModel.sort((a, b) => (b.cost - a.cost) || (b.totalTokens - a.totalTokens))

    const rawLabel = meta.label || catalogLabels.get(meta.id) || titleBySession.get(meta.id) || ledgerRow?.title || (isRoot ? taskTitle : '')
    const role = classifyRole(meta.id, rawLabel, state, isRoot)
    const matchedIntent = role === 'worker' ? matchIntentForSession(meta.id, rawLabel, state) : null

    const startedAt = meta.createdAt ?? liveStats?.firstTime ?? ledgerRow?.firstAt ?? null
    const endedAt = isRunning
      ? Date.now()
      : (liveStats?.lastTime ?? meta.updatedAt ?? ledgerRow?.lastAt ?? null)
    const projectedDuration = timingBySession.get(meta.id) ?? null
    // Prefer exact active-turn subagentTiming; otherwise compute span only when
    // start & end are genuinely distinct and bounded (< 24h for a single session).
    let durationMs = projectedDuration
    if (durationMs === null && startedAt !== null && endedAt !== null && endedAt > startedAt) {
      const span = endedAt - startedAt
      if (span <= 24 * 60 * 60 * 1000) durationMs = span
    }

    let status = 'done'
    if (isRunning) status = 'running'
    else if (matchedIntent?.status) status = matchedIntent.status
    else if (isRoot && state?.status) status = state.status

    const defaultRoleTitle = {
      main: taskTitle,
      planner: 'vulfinder-planner',
      builder: 'vulfinder-builder',
      worker: matchedIntent ? `vulfinder-worker-${matchedIntent.id}` : 'vulfinder-worker',
      verifier: 'vulfinder-verifier',
      subagent: 'subagent',
    }[role]

    const displayTitle = isRoot
      ? (titleBySession.get(meta.id) || meta.label || taskTitle)
      : (meta.label || catalogLabels.get(meta.id) || defaultRoleTitle)

    rawNodes.push({
      id: meta.id,
      parentId: meta.parentId,
      isRoot,
      role,
      title: displayTitle,
      subtitle: matchedIntent?.summary ?? null,
      intentId: matchedIntent?.id ?? null,
      status,
      live: isRunning,
      startedAt: startedAt ? new Date(startedAt).toISOString() : null,
      endedAt: endedAt ? new Date(endedAt).toISOString() : null,
      durationMs,
      steps: liveStats?.steps || usage.calls,
      turns: liveStats?.turns || 0,
      calls: usage.calls,
      input: usage.input,
      output: usage.output,
      cacheRead: usage.cacheRead,
      cacheWrite: usage.cacheWrite,
      reasoning: usage.reasoning,
      totalTokens,
      cacheHitRate,
      cost: displayCost,
      totalCostWithPlan: rawCost,
      apiCost: rawApiCost,
      costUsd: usage.costUsd,
      priced: displayCost > 0 || rawCost > 0,
      hasLedger: Boolean(ledgerRow || useLiveCost),
      byModel,
      _sortAt: startedAt ?? 0,
    })
  }

  // Sort deterministically: root first, then role order, then start time, then id
  rawNodes.sort((a, b) => {
    if (a.isRoot !== b.isRoot) return a.isRoot ? -1 : 1
    const ro = (ROLE_ORDER[a.role] ?? 9) - (ROLE_ORDER[b.role] ?? 9)
    if (ro !== 0) return ro
    if (a._sortAt !== b._sortAt) return a._sortAt - b._sortAt
    return a.id.localeCompare(b.id)
  })

  // Assign concise badges (项目, VP, VB, VW1..VWn, VV1..VVn)
  const badgeCounters = { planner: 0, builder: 0, worker: 0, verifier: 0, subagent: 0 }
  for (const node of rawNodes) {
    node.badge = formatRoleBadge(node.role, badgeCounters)
  }

  // Fallback synthetic project node when no session lineage exists (e.g. CLI/standalone task with state.usage)
  if (rawNodes.length === 0 && state?.usage) {
    const u = state.usage
    const input = num(u.inputTokens)
    const output = num(u.outputTokens)
    const totalTokens = input + output
    const startedAt = parseTimestampMs(state.createdAt)
    const endedAt = parseTimestampMs(state.updatedAt)
    rawNodes.push({
      id: `task:${taskId}`,
      parentId: null,
      isRoot: true,
      role: 'main',
      badge: '项目',
      title: taskTitle,
      subtitle: null,
      intentId: null,
      status: state.status ?? 'done',
      live: state.status === 'running',
      startedAt: startedAt ? new Date(startedAt).toISOString() : null,
      endedAt: endedAt ? new Date(endedAt).toISOString() : null,
      durationMs: startedAt && endedAt && endedAt >= startedAt ? endedAt - startedAt : null,
      steps: num(u.calls),
      turns: 0,
      calls: num(u.calls),
      input,
      output,
      cacheRead: 0,
      cacheWrite: 0,
      reasoning: 0,
      totalTokens,
      cacheHitRate: 0,
      cost: 0,
      totalCostWithPlan: 0,
      apiCost: 0,
      costUsd: 0,
      priced: false,
      hasLedger: false,
      byModel: [],
      _sortAt: startedAt ?? 0,
    })
  }

  // Compute project-wide totals, role breakdown, model breakdown, and subtree rollups
  const totals = {
    input: 0,
    output: 0,
    cacheRead: 0,
    cacheWrite: 0,
    reasoning: 0,
    totalTokens: 0,
    cacheHitRate: 0,
    calls: 0,
    cost: 0,
    totalCostWithPlan: 0,
    apiCost: 0,
    costUsd: 0,
    sessionCount: rawNodes.length,
    pricedSessionCount: 0,
    unpricedSessionCount: 0,
    durationMs: null,
  }

  const roleMap = new Map()
  const modelMap = new Map()
  let minStart = null
  let maxEnd = null

  for (const node of rawNodes) {
    totals.input += node.input
    totals.output += node.output
    totals.cacheRead += node.cacheRead
    totals.cacheWrite += node.cacheWrite
    totals.reasoning += node.reasoning
    totals.totalTokens += node.totalTokens
    totals.calls += node.calls
    totals.cost += node.cost
    totals.totalCostWithPlan += node.totalCostWithPlan
    totals.apiCost += node.apiCost
    totals.costUsd += node.costUsd
    if (node.priced) totals.pricedSessionCount += 1
    else if (node.totalTokens > 0 || node.calls > 0) totals.unpricedSessionCount += 1

    const st = parseTimestampMs(node.startedAt)
    const et = parseTimestampMs(node.endedAt)
    if (st !== null) minStart = minStart === null ? st : Math.min(minStart, st)
    if (et !== null) maxEnd = maxEnd === null ? et : Math.max(maxEnd, et)

    let rb = roleMap.get(node.role)
    if (!rb) {
      rb = { role: node.role, count: 0, totalTokens: 0, input: 0, output: 0, cacheRead: 0, calls: 0, cost: 0, apiCost: 0 }
      roleMap.set(node.role, rb)
    }
    rb.count += 1
    rb.totalTokens += node.totalTokens
    rb.input += node.input
    rb.output += node.output
    rb.cacheRead += node.cacheRead
    rb.calls += node.calls
    rb.cost += node.cost
    rb.apiCost += node.apiCost

    for (const m of node.byModel) {
      let mb = modelMap.get(m.key)
      if (!mb) {
        mb = {
          key: m.key,
          provider: m.provider,
          model: m.model,
          input: 0,
          output: 0,
          cacheRead: 0,
          cacheWrite: 0,
          reasoning: 0,
          totalTokens: 0,
          calls: 0,
          cost: 0,
          apiCost: 0,
          costUsd: 0,
          priced: false,
          sessionCount: 0,
        }
        modelMap.set(m.key, mb)
      }
      mb.input += m.input
      mb.output += m.output
      mb.cacheRead += m.cacheRead
      mb.cacheWrite += m.cacheWrite
      mb.reasoning += m.reasoning
      mb.totalTokens += m.totalTokens
      mb.calls += m.calls
      mb.cost += m.cost
      mb.apiCost += m.apiCost
      mb.costUsd += m.costUsd
      mb.priced = mb.priced || m.priced
      mb.sessionCount += 1
    }
  }

  const totalCacheDenom = totals.input + totals.cacheRead
  totals.cacheHitRate = totalCacheDenom > 0 ? totals.cacheRead / totalCacheDenom : 0
  if (minStart !== null && maxEnd !== null && maxEnd >= minStart) {
    totals.durationMs = maxEnd - minStart
  }

  // Compute children lists and subtree totals
  const childrenByParent = new Map()
  const byId = new Map()
  for (const node of rawNodes) {
    byId.set(node.id, node)
    if (node.parentId) {
      const list = childrenByParent.get(node.parentId) ?? []
      list.push(node.id)
      childrenByParent.set(node.parentId, list)
    }
  }

  const subtreeCache = new Map()
  const computeSubtree = (id, stack = new Set()) => {
    if (subtreeCache.has(id)) return subtreeCache.get(id)
    if (stack.has(id)) return { tokens: 0, cost: 0, descendants: 0 }
    stack.add(id)
    const node = byId.get(id)
    let tokens = node?.totalTokens ?? 0
    let cost = node?.cost ?? 0
    let descendants = 0
    for (const childId of childrenByParent.get(id) ?? []) {
      const child = computeSubtree(childId, stack)
      tokens += child.tokens
      cost += child.cost
      descendants += 1 + child.descendants
    }
    stack.delete(id)
    const out = { tokens, cost, descendants }
    subtreeCache.set(id, out)
    return out
  }

  const sessionsOut = rawNodes.map((node) => {
    const sub = computeSubtree(node.id)
    const { _sortAt, ...clean } = node
    return {
      ...clean,
      tokenShare: totals.totalTokens > 0 ? node.totalTokens / totals.totalTokens : 0,
      costShare: totals.cost > 0 ? node.cost / totals.cost : 0,
      subtreeTokens: sub.tokens,
      subtreeCost: sub.cost,
      descendantCount: sub.descendants,
    }
  })

  const byRole = [...roleMap.values()]
    .sort((a, b) => (ROLE_ORDER[a.role] ?? 9) - (ROLE_ORDER[b.role] ?? 9))
    .map((r) => ({
      ...r,
      tokenShare: totals.totalTokens > 0 ? r.totalTokens / totals.totalTokens : 0,
      costShare: totals.cost > 0 ? r.cost / totals.cost : 0,
    }))

  const byModel = [...modelMap.values()]
    .sort((a, b) => (b.cost - a.cost) || (b.totalTokens - a.totalTokens))
    .map((m) => ({
      ...m,
      tokenShare: totals.totalTokens > 0 ? m.totalTokens / totals.totalTokens : 0,
      costShare: totals.cost > 0 ? m.cost / totals.cost : 0,
    }))

  return {
    taskId,
    title: taskTitle,
    rootSessionId: rootSessionId ?? null,
    currency,
    symbol,
    showTotalWithPlan,
    meterAvailable: Boolean(ledger || costMeter),
    generatedAt: new Date().toISOString(),
    totals,
    byRole,
    byModel,
    sessions: sessionsOut,
  }
}
