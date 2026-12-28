import { normalizeHumanReview } from './human-review.mjs'
import { summarizeTaskTitle } from './util.mjs'

const HUMAN_REVIEW_LABELS = {
  pending: '待人工复核',
  confirmed: '人工确认',
  false_positive: '误报',
  duplicate: '重复',
  insufficient_evidence: '证据不足',
  fixed: '已修复',
  submitted: '已提交',
}

const ENV_STATUS_META = {
  building: { kind: 'env_building', title: '开始初始化环境', severity: 'info' },
  ready: { kind: 'env_ready', title: '环境初始化完成', severity: 'success' },
  blocked: { kind: 'env_blocked', title: '环境初始化阻塞', severity: 'error' },
  failed: { kind: 'env_failed', title: '环境初始化失败', severity: 'error' },
}

function parseMs(iso) {
  if (!iso || typeof iso !== 'string') return null
  const ms = Date.parse(iso)
  return Number.isNaN(ms) ? null : ms
}

function buildCostEstimator(costReport) {
  const symbol = costReport?.symbol ?? '¥'
  const currency = costReport?.currency ?? 'CNY'
  const sessions = Array.isArray(costReport?.sessions) ? costReport.sessions : []
  const priced = Boolean(costReport?.meterAvailable && (costReport?.totals?.cost > 0 || costReport?.totals?.pricedSessionCount > 0))
  const intervals = sessions
    .map((s) => {
      const start = parseMs(s.startedAt)
      const end = parseMs(s.endedAt)
      if (start === null && end === null) return null
      const sMs = start ?? end
      const eMs = end ?? start
      return {
        start: Math.min(sMs, eMs),
        end: Math.max(sMs, eMs),
        cost: Number(s.cost) || 0,
        tokens: Number(s.totalTokens) || 0,
      }
    })
    .filter(Boolean)

  return {
    currency,
    symbol,
    meterAvailable: Boolean(costReport?.meterAvailable),
    priced,
    estimateAt(iso, fallbackTokens) {
      const tMs = parseMs(iso)
      if (!intervals.length || tMs === null) {
        return {
          cumulativeCost: null,
          cumulativeTokens: fallbackTokens,
          symbol,
          priced: false,
          source: 'usage',
        }
      }
      let cost = 0
      let tokens = 0
      for (const iv of intervals) {
        if (tMs < iv.start) continue
        if (tMs >= iv.end || iv.end === iv.start) {
          cost += iv.cost
          tokens += iv.tokens
        } else {
          const ratio = (tMs - iv.start) / (iv.end - iv.start)
          cost += iv.cost * ratio
          tokens += Math.round(iv.tokens * ratio)
        }
      }
      return {
        cumulativeCost: priced ? Number(cost.toFixed(6)) : null,
        cumulativeTokens: Math.max(tokens, fallbackTokens),
        symbol,
        priced,
        source: priced ? 'meter' : 'usage',
      }
    },
  }
}

function conciseText(value, max = 220) {
  if (value == null) return ''
  const raw = typeof value === 'string' ? value : JSON.stringify(value)
  const clean = raw.replace(/\s+/g, ' ').trim()
  return clean.length <= max ? clean : `${clean.slice(0, max - 1)}…`
}

/**
 * Build a structured chronological task timeline from `events.jsonl` plus
 * optional `dsh-cost-meter` cost report.
 */
export function buildTaskTimeline({ state, events = [], costReport = null }) {
  const effectiveCostReport = costReport ?? state?.archiveMeta?.costSnapshot ?? null
  const costEst = buildCostEstimator(effectiveCostReport)

  const acc = {
    status: state?.status ?? 'running',
    envStatus: 'idle',
    intents: new Map(),
    factsCount: 0,
    findings: new Map(),
    toolCalls: 0,
    modelCalls: 0,
    inputTokens: 0,
    outputTokens: 0,
  }

  let runStartedEmitted = false
  let lastStatus = null
  let lastStatusMilestoneSeq = -10
  const items = []

  const snapshotNow = () => {
    let intentsDone = 0
    let intentsRunning = 0
    let intentsFailed = 0
    for (const st of acc.intents.values()) {
      if (st === 'done') intentsDone += 1
      else if (st === 'running') intentsRunning += 1
      else if (st === 'failed') intentsFailed += 1
    }
    let verifiedTotal = 0
    for (const f of acc.findings.values()) {
      if (f.verificationStatus === 'verified') verifiedTotal += 1
    }
    return {
      status: acc.status,
      envStatus: acc.envStatus,
      intentsTotal: acc.intents.size,
      intentsDone,
      intentsRunning,
      intentsFailed,
      factsTotal: acc.factsCount,
      findingsTotal: acc.findings.size,
      verifiedTotal,
      toolCalls: acc.toolCalls,
      modelCalls: acc.modelCalls,
      inputTokens: acc.inputTokens,
      outputTokens: acc.outputTokens,
    }
  }

  const pushItem = (event, entry) => {
    const fallbackTokens = acc.inputTokens + acc.outputTokens
    const costPoint = costEst.estimateAt(event.at, fallbackTokens)
    items.push({
      id: `tl-${event.seq}-${items.length}`,
      seq: event.seq,
      at: event.at,
      category: entry.category,
      severity: entry.severity ?? 'info',
      kind: entry.kind,
      title: entry.title,
      summary: entry.summary ?? '',
      error: entry.error ?? null,
      important: entry.important !== false,
      refs: entry.refs ?? null,
      snapshot: snapshotNow(),
      cost: {
        ...costPoint,
        deltaCost: null,
        deltaTokens: 0,
      },
      detail: entry.detail ?? null,
    })
  }

  for (const event of events) {
    if (!event || typeof event !== 'object') continue
    const payload = event.payload ?? {}

    switch (event.type) {
      case 'task_created': {
        const task = payload.task ?? {}
        acc.status = task.status ?? 'running'
        lastStatus = acc.status
        acc.envStatus = task.environment?.status ?? 'idle'
        pushItem(event, {
          category: 'lifecycle',
          severity: 'info',
          kind: 'task_created',
          title: '任务创建',
          summary: summarizeTaskTitle(task.title, task.goal) || '已创建漏洞挖掘任务',
          detail: {
            goal: task.goal ?? '',
            scope: task.scope ?? [],
            workerLimit: task.workerLimit ?? null,
          },
        })
        break
      }

      case 'intent_added': {
        const intent = payload.intent
        if (intent?.id) acc.intents.set(intent.id, intent.status ?? 'pending')
        break
      }

      case 'intent_patch': {
        if (payload.id && payload.patch?.status) {
          acc.intents.set(payload.id, payload.patch.status)
        }
        break
      }

      case 'fact_added': {
        acc.factsCount += 1
        break
      }

      case 'tool_call': {
        acc.toolCalls += 1
        break
      }

      case 'model_used': {
        acc.modelCalls += 1
        acc.inputTokens += Number(payload.usage?.inputTokens ?? 0) || 0
        acc.outputTokens += Number(payload.usage?.outputTokens ?? 0) || 0
        break
      }

      case 'environment_updated': {
        const patch = payload.patch ?? {}
        const prevEnv = acc.envStatus
        if (patch.status) acc.envStatus = patch.status
        if (patch.status && patch.status !== prevEnv && ENV_STATUS_META[patch.status]) {
          const meta = ENV_STATUS_META[patch.status]
          const endpoints = Array.isArray(patch.endpoints) && patch.endpoints.length
            ? `端点：${patch.endpoints.join('、')}`
            : ''
          const summary = conciseText(patch.blocker || patch.notes || endpoints || `环境状态变为 ${patch.status}`)
          pushItem(event, {
            category: 'environment',
            severity: meta.severity,
            kind: meta.kind,
            title: meta.title,
            summary,
            error: (patch.status === 'blocked' || patch.status === 'failed')
              ? conciseText(patch.blocker || patch.notes || '环境初始化异常', 600)
              : null,
            detail: patch,
          })
        }
        break
      }

      case 'model_failed': {
        const msg = conciseText(payload.message || '模型调用失败', 600)
        pushItem(event, {
          category: 'error',
          severity: 'error',
          kind: 'model_error',
          title: '模型服务异常',
          summary: `${payload.role ? `[${payload.role}] ` : ''}${conciseText(msg, 140)}`,
          error: msg,
          detail: {
            role: payload.role ?? null,
            attempts: payload.attempts ?? null,
            message: payload.message ?? null,
          },
        })
        break
      }

      case 'finding_added': {
        const finding = payload.finding
        if (finding?.id) {
          const hr = normalizeHumanReview(finding)
          acc.findings.set(finding.id, {
            title: finding.title ?? finding.id,
            verificationStatus: finding.verification?.status ?? 'unverified',
            humanStatus: hr.status,
          })
          pushItem(event, {
            category: 'finding',
            severity: 'warning',
            kind: 'finding_discovered',
            title: '发现候选漏洞',
            summary: conciseText(finding.title || finding.id, 140),
            refs: { findingId: finding.id, intentId: finding.intentId ?? null },
            detail: {
              findingId: finding.id,
              title: finding.title,
              severity: finding.severity ?? null,
              estimate: finding.estimate ?? null,
            },
          })
        }
        break
      }

      case 'finding_updated': {
        const id = payload.id
        const patch = payload.patch ?? {}
        const prev = acc.findings.get(id) ?? {
          title: state?.findings?.[id]?.title ?? id,
          verificationStatus: 'unverified',
          humanStatus: 'pending',
        }
        const nextVer = patch.verification?.status
        if (nextVer && nextVer !== prev.verificationStatus) {
          prev.verificationStatus = nextVer
          acc.findings.set(id, prev)
          if (nextVer === 'verified' || nextVer === 'rejected' || nextVer === 'inconclusive') {
            const title = nextVer === 'verified'
              ? '自动复核通过'
              : nextVer === 'rejected'
                ? '自动复核未通过'
                : '自动复核结论不确定'
            const score = patch.rating && typeof patch.rating.score === 'number'
              ? ` · CVSS ${patch.rating.score.toFixed(1)}`
              : ''
            pushItem(event, {
              category: 'finding',
              severity: nextVer === 'verified' ? 'success' : nextVer === 'rejected' ? 'info' : 'warning',
              kind: `finding_${nextVer}`,
              title,
              summary: `${conciseText(prev.title, 100)}${score}`,
              refs: { findingId: id },
              detail: {
                findingId: id,
                verdict: nextVer,
                rating: patch.rating ?? null,
                notes: patch.verification?.notes ?? null,
              },
            })
          }
        }
        if (patch.humanReview || Object.hasOwn(patch, 'humanVerified')) {
          const hr = normalizeHumanReview(patch)
          if (hr.status !== prev.humanStatus || patch.humanReview?.note) {
            const fromLabel = HUMAN_REVIEW_LABELS[prev.humanStatus] ?? prev.humanStatus
            const toLabel = HUMAN_REVIEW_LABELS[hr.status] ?? hr.status
            prev.humanStatus = hr.status
            acc.findings.set(id, prev)
            pushItem(event, {
              category: 'review',
              severity: hr.status === 'confirmed' || hr.status === 'fixed' || hr.status === 'submitted'
                ? 'success'
                : hr.status === 'false_positive'
                  ? 'warning'
                  : 'info',
              kind: 'human_review',
              title: `人工审核：${toLabel}`,
              summary: `${conciseText(prev.title, 80)}（${fromLabel} → ${toLabel}）${hr.note ? ` · ${conciseText(hr.note, 60)}` : ''}`,
              refs: { findingId: id },
              detail: {
                findingId: id,
                status: hr.status,
                note: hr.note,
                reviewedAt: hr.reviewedAt,
              },
            })
          }
        }
        break
      }

      case 'goal_met': {
        pushItem(event, {
          category: 'lifecycle',
          severity: 'success',
          kind: 'goal_met',
          title: '达成审计目标',
          summary: conciseText(payload.reason || '目标已标记达成', 140),
          detail: payload,
        })
        break
      }

      case 'task_patch': {
        const patch = payload.patch ?? {}
        const prevStatus = acc.status
        if (patch.status) acc.status = patch.status
        if (patch.terminationError) {
          pushItem(event, {
            category: 'error',
            severity: 'error',
            kind: 'termination_error',
            title: '任务终止未完全成功',
            summary: conciseText(patch.terminationError, 160),
            error: String(patch.terminationError),
            detail: patch,
          })
        } else if (patch.status && patch.status !== prevStatus && event.seq - lastStatusMilestoneSeq > 2) {
          lastStatus = patch.status
          // Only synthesize a lifecycle event if no milestone will immediately accompany it
          // (we dedupe against subsequent milestone in post-pass too)
          if (patch.status === 'cancelled') {
            pushItem(event, {
              category: 'lifecycle',
              severity: 'warning',
              kind: 'task_cancelled_patch',
              title: '任务已终止',
              summary: conciseText(patch.reason || '用户终止任务', 140),
              detail: patch,
            })
          } else if (patch.status === 'paused' && patch.reason === 'paused_by_user') {
            // Covered by pause_requested milestone
          } else if (patch.status.startsWith('paused_')) {
            // Covered by task_paused milestone
          }
        }
        break
      }

      case 'milestone': {
        const kind = payload.kind ?? payload.name ?? ''
        if (!runStartedEmitted && (kind === 'agent_started' || kind === 'intent_started')) {
          runStartedEmitted = true
          pushItem(event, {
            category: 'lifecycle',
            severity: 'info',
            kind: 'task_started',
            title: '开始运行',
            summary: payload.role === 'planner' ? 'Planner 已启动并开始规划探索方向' : '调度器已启动并派发探索任务',
            detail: payload,
          })
          if (kind === 'agent_started') break
        }
        if (kind === 'budget_warning') {
          const pct = payload.percent != null ? `${payload.percent}%` : '80%'
          pushItem(event, {
            category: 'budget',
            severity: 'warning',
            kind: 'budget_warning',
            title: '达到预算预警线',
            summary: `本轮运行时间已达预算 ${pct}（${payload.elapsedSeconds ?? '?'}s / ${payload.maxSeconds ?? '?'}s）`,
            detail: payload,
          })
        } else if (kind === 'pause_requested') {
          lastStatusMilestoneSeq = event.seq
          pushItem(event, {
            category: 'lifecycle',
            severity: 'warning',
            kind: 'user_paused',
            title: '用户暂停',
            summary: '已请求暂停任务并保留会话上下文',
            detail: payload,
          })
        } else if (kind === 'task_paused') {
          lastStatusMilestoneSeq = event.seq
          const st = payload.status ?? acc.status
          const isBudget = st === 'paused_budget'
          const isModel = st === 'paused_model'
          const isEnv = st === 'paused_env'
          const title = isBudget
            ? '达到预算上限暂停'
            : isModel
              ? '模型异常导致暂停'
              : isEnv
                ? '环境阻塞暂停'
                : '运行异常暂停'
          const reason = conciseText(payload.reason || st, 600)
          pushItem(event, {
            category: isBudget ? 'budget' : isEnv ? 'environment' : 'error',
            severity: isBudget ? 'warning' : 'error',
            kind: st || 'task_paused',
            title,
            summary: conciseText(reason, 160),
            error: isBudget ? null : reason,
            detail: payload,
          })
        } else if (kind === 'environment_blocked') {
          lastStatusMilestoneSeq = event.seq
          const reason = conciseText(payload.blocker || '目标环境构建阻塞', 600)
          pushItem(event, {
            category: 'environment',
            severity: 'error',
            kind: 'env_blocked',
            title: '环境阻塞暂停',
            summary: conciseText(reason, 160),
            error: reason,
            detail: payload,
          })
        } else if (kind === 'recovered_stale_owner') {
          lastStatusMilestoneSeq = event.seq
          const count = Array.isArray(payload.intents) ? payload.intents.length : 0
          pushItem(event, {
            category: 'error',
            severity: 'warning',
            kind: 'recovered_stale_owner',
            title: '异常中断后恢复状态',
            summary: count > 0 ? `检测到进程意外退出，已重置 ${count} 个进行中意图为待执行` : '检测到前一次运行意外中断，已恢复为暂停状态',
            error: payload.cause ? `恢复原因：${payload.cause}` : null,
            detail: payload,
          })
        } else if (kind === 'resumed') {
          lastStatusMilestoneSeq = event.seq
          pushItem(event, {
            category: 'lifecycle',
            severity: 'success',
            kind: 'user_resumed',
            title: '用户恢复',
            summary: '恢复后台调度并尝试复用原 Planner / Worker 会话',
            detail: payload,
          })
        } else if (kind === 'reopened') {
          lastStatusMilestoneSeq = event.seq
          pushItem(event, {
            category: 'lifecycle',
            severity: 'success',
            kind: 'task_reopened',
            title: '重新开启任务',
            summary: conciseText(payload.detail || '从已完成/已终止状态重新开启继续挖掘', 140),
            detail: payload,
          })
        } else if (kind === 'task_completed') {
          lastStatusMilestoneSeq = event.seq
          pushItem(event, {
            category: 'lifecycle',
            severity: 'success',
            kind: 'task_completed',
            title: '任务结束',
            summary: payload.reason === 'goal_met' ? '已达成审计目标并完成收尾' : conciseText(payload.reason || '任务正常结束', 140),
            detail: payload,
          })
        } else if (kind === 'cancelled') {
          lastStatusMilestoneSeq = event.seq
          pushItem(event, {
            category: 'lifecycle',
            severity: 'warning',
            kind: 'task_cancelled',
            title: '任务终止',
            summary: Array.isArray(payload.intents) && payload.intents.length
              ? `用户终止任务，已结算 ${payload.intents.length} 个未完成意图`
              : '用户终止任务',
            detail: payload,
          })
        } else if (kind === 'task_archived' || kind === 'task_unarchived') {
          pushItem(event, {
            category: 'lifecycle',
            severity: 'info',
            kind,
            title: kind === 'task_archived' ? '任务已归档（只读）' : '解除归档保护',
            summary: kind === 'task_archived' ? '已锁定为归档只读状态' : '已解除只读归档保护',
            detail: payload,
          })
        } else if (kind === 'hint') {
          pushItem(event, {
            category: 'lifecycle',
            severity: 'info',
            kind: 'user_hint',
            title: '用户补充指令',
            summary: conciseText(payload.text || '', 140),
            detail: payload,
          })
        } else if (kind === 'worker_wrapup_started') {
          pushItem(event, {
            category: 'execution',
            severity: 'warning',
            kind: 'worker_wrapup',
            title: 'Worker 进入临终写回',
            summary: `意图 ${payload.intentId ?? ''} 达到 ${payload.steps ?? ''} 步上限，切入只写回阶段`,
            important: false,
            refs: payload.intentId ? { intentId: payload.intentId } : null,
            detail: payload,
          })
        } else if (kind === 'agent_resumed') {
          pushItem(event, {
            category: 'execution',
            severity: 'info',
            kind: 'agent_resumed',
            title: '复用会话恢复 Agent',
            summary: `${payload.role ?? 'agent'}${payload.intentId ? ` (${payload.intentId})` : ''} 已复用原会话`,
            important: false,
            refs: payload.intentId ? { intentId: payload.intentId } : null,
            detail: payload,
          })
        } else if (kind === 'verification_skipped') {
          pushItem(event, {
            category: 'finding',
            severity: 'info',
            kind: 'verification_skipped',
            title: '跳过低价值自动复核',
            summary: conciseText(payload.reason || `发现 ${payload.findingId ?? ''} 未达复核阈值`, 140),
            important: false,
            refs: payload.findingId ? { findingId: payload.findingId } : null,
            detail: payload,
          })
        } else if (kind === 'intent_started' || kind === 'intent_settled' || kind === 'intent_done') {
          const intentObj = payload.intentId ? state?.intents?.[payload.intentId] : null
          const label = intentObj?.summary ? conciseText(intentObj.summary, 90) : (payload.intentId ?? '')
          pushItem(event, {
            category: 'execution',
            severity: kind === 'intent_settled' && payload.status === 'failed' ? 'warning' : 'info',
            kind,
            title: kind === 'intent_started' ? '开始探索意图' : '意图探索结算',
            summary: label || conciseText(payload.detail || payload.status || '', 120),
            important: false,
            refs: payload.intentId ? { intentId: payload.intentId } : null,
            detail: payload,
          })
        }
        break
      }

      default:
        break
    }
  }

  // Dedupe synthesized task_cancelled_patch if an actual task_cancelled milestone exists right beside it
  const filteredItems = items.filter((item, index) => {
    if (item.kind !== 'task_cancelled_patch') return true
    const nearby = items.slice(Math.max(0, index - 2), index + 3)
    return !nearby.some((other) => other.kind === 'task_cancelled')
  })

  // Compute cost/token deltas across consecutive timeline items
  let prevCost = 0
  let prevTokens = 0
  for (const item of filteredItems) {
    if (item.cost.cumulativeCost !== null) {
      item.cost.deltaCost = Number(Math.max(0, item.cost.cumulativeCost - prevCost).toFixed(6))
      prevCost = item.cost.cumulativeCost
    } else {
      item.cost.deltaCost = null
    }
    item.cost.deltaTokens = Math.max(0, item.cost.cumulativeTokens - prevTokens)
    prevTokens = item.cost.cumulativeTokens
  }

  const startMs = parseMs(state?.createdAt) ?? parseMs(filteredItems[0]?.at)
  const endMs = parseMs(filteredItems[filteredItems.length - 1]?.at) ?? parseMs(state?.updatedAt)
  const durationMs = startMs !== null && endMs !== null ? Math.max(0, endMs - startMs) : null

  return {
    taskId: state?.taskId ?? '',
    title: summarizeTaskTitle(state?.title, state?.goal),
    status: state?.status ?? 'unknown',
    createdAt: state?.createdAt ?? null,
    updatedAt: state?.updatedAt ?? null,
    durationMs,
    currency: costEst.currency,
    symbol: costEst.symbol,
    meterAvailable: costEst.meterAvailable,
    totalEventsRead: events.length,
    summary: {
      totalItems: filteredItems.length,
      importantCount: filteredItems.filter((i) => i.important).length,
      errorCount: filteredItems.filter((i) => i.severity === 'error').length,
      pauseCount: filteredItems.filter((i) => i.kind.includes('pause') || i.kind === 'recovered_stale_owner').length,
      findingCount: filteredItems.filter((i) => i.kind === 'finding_discovered').length,
      totalCost: effectiveCostReport?.totals?.cost ?? null,
      totalTokens: effectiveCostReport?.totals?.totalTokens ?? (acc.inputTokens + acc.outputTokens),
    },
    items: filteredItems,
  }
}
