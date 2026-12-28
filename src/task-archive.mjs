import crypto from 'node:crypto'
import { promises as fs } from 'node:fs'
import path from 'node:path'
import { ensureFindingReport, ensureVerificationReport, hasVerificationReport, readFindingReport, readVerificationReport, reportPath, verificationReportPath } from './finding-reports.mjs'
import { HUMAN_REVIEW_STATUSES, normalizeHumanReview } from './human-review.mjs'
import { listTaskIds, TaskStore } from './store.mjs'
import { buildTaskTimeline } from './task-timeline.mjs'
import { ensureDir, newId, nowIso, readJson, summarizeTaskTitle } from './util.mjs'
import { readZipBuffer, writeZipStream } from './zip.mjs'

export const ARCHIVE_FORMAT_VERSION = 1

const HUMAN_REVIEW_LABELS = {
  pending: '待人工复核',
  confirmed: '人工确认',
  false_positive: '误报',
  duplicate: '重复',
  insufficient_evidence: '证据不足',
  fixed: '已修复',
  submitted: '已提交',
}

const EXCLUDED_DIR_NAMES = new Set(['tmp'])
const EXCLUDED_TOP_FILES = new Set(['owner.lock'])
const INCLUDED_SUBDIRS = ['artifacts', 'env', 'runs', 'workspace']

function sha256(buf) {
  return crypto.createHash('sha256').update(buf).digest('hex')
}

function safeFileSlug(name) {
  return String(name ?? 'task').replace(/[^a-zA-Z0-9._-]+/g, '_').replace(/^_+|_+$/g, '') || 'task'
}

async function collectFilesRecursive(dir, relPrefix, out = []) {
  let entries
  try {
    entries = await fs.readdir(dir, { withFileTypes: true })
  } catch (error) {
    if (error?.code === 'ENOENT') return out
    throw error
  }
  for (const entry of entries) {
    const abs = path.join(dir, entry.name)
    const rel = relPrefix ? `${relPrefix}/${entry.name}` : entry.name
    if (entry.isSymbolicLink()) continue
    if (entry.isDirectory()) {
      // Skip ephemeral artifacts/tmp scratch files so archives stay clean and small
      if (rel === 'artifacts/tmp' || (relPrefix === 'artifacts' && EXCLUDED_DIR_NAMES.has(entry.name))) {
        continue
      }
      await collectFilesRecursive(abs, rel, out)
    } else if (entry.isFile()) {
      const stat = await fs.stat(abs).catch(() => null)
      if (stat) out.push({ rel, abs, size: stat.size, mtime: stat.mtime })
    }
  }
  return out
}

async function inspectEventsFile(eventsFile) {
  let raw
  try {
    raw = await fs.readFile(eventsFile, 'utf8')
  } catch (error) {
    if (error?.code === 'ENOENT') return { exists: false, count: 0, invalidLines: [], bytes: 0 }
    throw error
  }
  const lines = raw.split('\n').filter((line) => line.trim().length > 0)
  const invalidLines = []
  for (let i = 0; i < lines.length; i += 1) {
    try {
      JSON.parse(lines[i])
    } catch {
      invalidLines.push(i + 1)
    }
  }
  return {
    exists: true,
    count: lines.length,
    invalidLines,
    bytes: Buffer.byteLength(raw, 'utf8'),
  }
}

/**
 * Inspect task files before exporting to report integrity status, warnings,
 * missing artifacts, and estimated archive size.
 */
export async function checkTaskIntegrity(store, { mode = 'full', isLiveRunning = false } = {}) {
  const cleanMode = mode === 'reports' ? 'reports' : 'full'
  const state = store.state
  const checks = []
  const warnings = []
  const errors = []
  const missingFiles = []

  // 1. state.json check
  const stateStat = await fs.stat(store.stateFile).catch(() => null)
  const persistedState = stateStat ? await readJson(store.stateFile, null) : null
  if (!stateStat || !persistedState || persistedState.taskId !== state.taskId) {
    errors.push('state.json 缺失或内容与当前任务不一致')
    checks.push({ key: 'state', label: '任务状态快照 (state.json)', status: 'fail', detail: '缺失或无法解析' })
  } else {
    checks.push({ key: 'state', label: '任务状态快照 (state.json)', status: 'pass', detail: `有效 (${stateStat.size.toLocaleString('zh-CN')} B)` })
  }

  // 2. events.jsonl check
  const eventsInfo = await inspectEventsFile(store.eventsFile)
  if (!eventsInfo.exists) {
    if (cleanMode === 'full') {
      errors.push('events.jsonl 缺失，完整归档将无法完整回放事件日志')
      checks.push({ key: 'events', label: '事件日志 (events.jsonl)', status: 'fail', detail: '文件缺失' })
    } else {
      warnings.push('events.jsonl 缺失，仅报告模式的时间线汇总可能不完整')
      checks.push({ key: 'events', label: '事件日志 (events.jsonl)', status: 'warn', detail: '文件缺失' })
    }
  } else if (eventsInfo.invalidLines.length > 0) {
    warnings.push(`events.jsonl 存在 ${eventsInfo.invalidLines.length} 行无法解析的记录（第 ${eventsInfo.invalidLines.slice(0, 5).join(', ')} 行）`)
    checks.push({
      key: 'events',
      label: '事件日志 (events.jsonl)',
      status: 'warn',
      detail: `${eventsInfo.count} 条事件，${eventsInfo.invalidLines.length} 行格式异常`,
    })
  } else {
    checks.push({
      key: 'events',
      label: '事件日志 (events.jsonl)',
      status: 'pass',
      detail: `${eventsInfo.count.toLocaleString('zh-CN')} 条事件完整`,
    })
  }

  // 3. meta.json check
  const metaStat = await fs.stat(store.metaFile).catch(() => null)
  if (!metaStat) {
    warnings.push('meta.json 缺失，导出时将自动重新生成')
    checks.push({ key: 'meta', label: '任务元数据 (meta.json)', status: 'warn', detail: '缺失（导出时自动补全）' })
  } else {
    checks.push({ key: 'meta', label: '任务元数据 (meta.json)', status: 'pass', detail: '有效' })
  }

  // 4. Live task state warning
  if (isLiveRunning || state.status === 'running') {
    warnings.push('任务当前处于运行中状态，导出的是此刻瞬时快照；建议先暂停或等待完成后再归档。')
    checks.push({ key: 'runtime', label: '运行状态检查', status: 'warn', detail: '任务正在运行，快照可能继续变化' })
  } else {
    checks.push({ key: 'runtime', label: '运行状态检查', status: 'pass', detail: `任务处于静止状态 (${state.status})` })
  }

  // 5. Findings & verification reports check
  const findings = Object.values(state.findings ?? {})
  let reportsPresent = 0
  let verReportsExpected = 0
  let verReportsPresent = 0
  for (const finding of findings) {
    const rPath = path.join(store.dir, reportPath(finding.id))
    const rStat = await fs.stat(rPath).catch(() => null)
    if (rStat && rStat.size > 0) {
      reportsPresent += 1
    } else {
      missingFiles.push(reportPath(finding.id))
    }
    if (hasVerificationReport(finding)) {
      verReportsExpected += 1
      const vPath = path.join(store.dir, verificationReportPath(finding.id))
      const vStat = await fs.stat(vPath).catch(() => null)
      if (vStat && vStat.size > 0) {
        verReportsPresent += 1
      } else {
        missingFiles.push(verificationReportPath(finding.id))
      }
    }
  }
  if (findings.length === 0) {
    checks.push({ key: 'reports', label: '漏洞与验证报告', status: 'pass', detail: '当前无漏洞发现' })
  } else if (reportsPresent === findings.length && verReportsPresent === verReportsExpected) {
    checks.push({
      key: 'reports',
      label: '漏洞与验证报告',
      status: 'pass',
      detail: `${reportsPresent}/${findings.length} 份漏洞报告，${verReportsPresent}/${verReportsExpected} 份验证报告`,
    })
  } else {
    warnings.push(`部分报告文件尚未落盘（漏洞报告 ${reportsPresent}/${findings.length}，验证报告 ${verReportsPresent}/${verReportsExpected}），导出时将自动生成补齐`)
    checks.push({
      key: 'reports',
      label: '漏洞与验证报告',
      status: 'warn',
      detail: `漏洞报告 ${reportsPresent}/${findings.length}，验证报告 ${verReportsPresent}/${verReportsExpected}`,
    })
  }

  // 6. Evidence file references check (for full mode)
  const evidenceEntries = Object.values(state.evidence ?? {})
  let evidenceMissing = 0
  for (const ev of evidenceEntries) {
    const refPath = ev?.path || ev?.file
    if (!refPath || typeof refPath !== 'string') continue
    const candidate = path.isAbsolute(refPath) ? refPath : path.join(store.dir, refPath)
    const st = await fs.stat(candidate).catch(() => null)
    if (!st) {
      evidenceMissing += 1
      missingFiles.push(String(refPath))
    }
  }
  if (evidenceMissing > 0) {
    warnings.push(`有 ${evidenceMissing} 条证据引用的磁盘文件已不存在`)
    checks.push({ key: 'evidence', label: '证据文件引用', status: 'warn', detail: `${evidenceMissing} 份引用文件缺失` })
  } else {
    checks.push({ key: 'evidence', label: '证据文件引用', status: 'pass', detail: `${evidenceEntries.length} 条证据记录均有效` })
  }

  // Compute total export files & bytes
  let fileCount = 0
  let totalBytes = 0
  if (cleanMode === 'full') {
    if (stateStat) { fileCount += 1; totalBytes += stateStat.size }
    if (metaStat) { fileCount += 1; totalBytes += metaStat.size }
    if (eventsInfo.exists) { fileCount += 1; totalBytes += eventsInfo.bytes }
    for (const sub of INCLUDED_SUBDIRS) {
      const files = await collectFilesRecursive(path.join(store.dir, sub), sub)
      fileCount += files.length
      for (const f of files) totalBytes += f.size
    }
    // + archive-manifest.json & SUMMARY.md
    fileCount += 2
  } else {
    // reports mode: manifest + SUMMARY.md + findings.json + timeline.json + report files
    fileCount = 4 + findings.length + verReportsExpected
    totalBytes = 8192 // approximate metadata/summary
    for (const finding of findings) {
      const rStat = await fs.stat(path.join(store.dir, reportPath(finding.id))).catch(() => null)
      if (rStat) totalBytes += rStat.size
      if (hasVerificationReport(finding)) {
        const vStat = await fs.stat(path.join(store.dir, verificationReportPath(finding.id))).catch(() => null)
        if (vStat) totalBytes += vStat.size
      }
    }
  }

  return {
    taskId: state.taskId,
    mode: cleanMode,
    ok: errors.length === 0,
    checkedAt: nowIso(),
    warnings,
    errors,
    checks,
    summary: {
      fileCount,
      totalBytes,
      findingsCount: findings.length,
      reportsCount: reportsPresent,
      verificationReportsCount: verReportsPresent,
      eventsCount: eventsInfo.count,
      missingFiles: missingFiles.slice(0, 30),
    },
  }
}

export function buildTaskSummaryMarkdown({ state, timeline = null, costReport = null }) {
  const title = summarizeTaskTitle(state.title, state.goal)
  const findings = Object.values(state.findings ?? {})
  const reviewCounts = Object.fromEntries(HUMAN_REVIEW_STATUSES.map((s) => [s, 0]))
  for (const f of findings) {
    const hr = normalizeHumanReview(f)
    reviewCounts[hr.status] = (reviewCounts[hr.status] ?? 0) + 1
  }
  const reviewedTotal = findings.length - reviewCounts.pending
  const falsePositiveRate = reviewedTotal > 0
    ? `${((reviewCounts.false_positive / reviewedTotal) * 100).toFixed(1)}%`
    : '—'
  const confirmedTotal = reviewCounts.confirmed + reviewCounts.fixed + reviewCounts.submitted

  const lines = [
    `# 漏洞挖掘任务归档报告：${title}`,
    '',
    `- **任务 ID**：\`${state.taskId}\``,
    `- **任务状态**：\`${state.status}\``,
    `- **创建时间**：${state.createdAt ?? '未知'}`,
    `- **更新时间**：${state.updatedAt ?? '未知'}`,
    `- **导出时间**：${nowIso()}`,
    `- **审计目标**：${state.goal}`,
    '',
    '## 统计概览',
    '',
    `| 指标 | 数值 |`,
    `| --- | --- |`,
    `| 探索意图数 | ${Object.keys(state.intents ?? {}).length} |`,
    `| 已知事实数 | ${Object.keys(state.facts ?? {}).length} |`,
    `| 漏洞发现总数 | ${findings.length} |`,
    `| 证据条数 | ${Object.keys(state.evidence ?? {}).length} |`,
    `| 人工确认 / 已修复 / 已提交 | ${confirmedTotal}（确认 ${reviewCounts.confirmed} / 已修复 ${reviewCounts.fixed} / 已提交 ${reviewCounts.submitted}） |`,
    `| 误报 / 重复 / 证据不足 | ${reviewCounts.false_positive} / ${reviewCounts.duplicate} / ${reviewCounts.insufficient_evidence} |`,
    `| 待人工复核 | ${reviewCounts.pending} |`,
    `| 误报率（占已复核） | ${falsePositiveRate} |`,
  ]

  if (costReport?.totals) {
    const sym = costReport.symbol ?? '¥'
    lines.push(`| 总计费用 | ${costReport.totals.cost > 0 ? `${sym}${costReport.totals.cost.toFixed(4)}` : '未计费'} |`)
    lines.push(`| 总计 Token | ${(costReport.totals.totalTokens ?? 0).toLocaleString('zh-CN')} |`)
  }

  lines.push('', '## 漏洞发现与人工审核清单', '')
  if (!findings.length) {
    lines.push('_当前任务没有记录漏洞发现。_')
  } else {
    lines.push('| ID | 标题 | CVSS | 自动复核 | 人工审核状态 | 审核时间 | 人工备注 |')
    lines.push('| --- | --- | --- | --- | --- | --- | --- |')
    for (const f of findings) {
      const hr = normalizeHumanReview(f)
      const score = f.rating && typeof f.rating.score === 'number'
        ? f.rating.score.toFixed(1)
        : f.estimate && typeof f.estimate.score === 'number'
          ? `~${f.estimate.score.toFixed(1)}`
          : '—'
      const esc = (s) => String(s ?? '').replace(/\|/g, '\\|').replace(/\r?\n/g, ' ')
      lines.push(`| \`${f.id}\` | ${esc(f.title)} | ${score} | ${f.verification?.status ?? f.status} | ${HUMAN_REVIEW_LABELS[hr.status] ?? hr.status} | ${hr.reviewedAt ?? '—'} | ${esc(hr.note || '—')} |`)
    }
  }

  if (timeline?.items?.length) {
    lines.push('', '## 关键运行时间线', '')
    lines.push('| 时间 | 事件 | 说明 | 累计费用 |')
    lines.push('| --- | --- | --- | --- |')
    for (const item of timeline.items.filter((i) => i.important)) {
      const esc = (s) => String(s ?? '').replace(/\|/g, '\\|').replace(/\r?\n/g, ' ')
      const costStr = item.cost?.cumulativeCost != null
        ? `${item.cost.symbol}${item.cost.cumulativeCost.toFixed(4)}`
        : '—'
      lines.push(`| ${item.at} | ${esc(item.title)} | ${esc(item.summary)} | ${costStr} |`)
    }
  }

  lines.push('')
  return lines.join('\n')
}

export async function exportTaskArchiveStream(store, writable, {
  mode = 'full',
  costReport = null,
  isLiveRunning = false,
} = {}) {
  const cleanMode = mode === 'reports' ? 'reports' : 'full'
  const state = store.state
  const events = await store.readEvents().catch(() => [])
  const timeline = buildTaskTimeline({ state, events, costReport })
  const integrity = await checkTaskIntegrity(store, { mode: cleanMode, isLiveRunning })

  // Backfill any missing finding/verification markdown files in memory/disk before exporting
  const findings = Object.values(state.findings ?? {})
  for (const finding of findings) {
    await ensureFindingReport(store, finding).catch(() => {})
    if (hasVerificationReport(finding)) {
      await ensureVerificationReport(store, finding).catch(() => {})
    }
  }

  const summaryMd = buildTaskSummaryMarkdown({ state, timeline, costReport })
  const entries = []

  if (cleanMode === 'reports') {
    const findingsPayload = findings.map((f) => ({
      id: f.id,
      title: f.title,
      status: f.status,
      severity: f.severity ?? null,
      rating: f.rating ?? null,
      estimate: f.estimate ?? null,
      verification: f.verification ?? { status: 'unverified' },
      humanReview: normalizeHumanReview(f),
      evidenceIds: f.evidenceIds ?? [],
      intentId: f.intentId ?? null,
      factIds: f.factIds ?? [],
      createdAt: f.createdAt ?? null,
      updatedAt: f.updatedAt ?? null,
    }))
    const findingsBuf = Buffer.from(JSON.stringify(findingsPayload, null, 2), 'utf8')
    const timelineBuf = Buffer.from(JSON.stringify(timeline, null, 2), 'utf8')
    const summaryBuf = Buffer.from(summaryMd, 'utf8')
    const manifest = {
      format: 'dsh-vulfinder-archive',
      version: ARCHIVE_FORMAT_VERSION,
      mode: 'reports',
      exportedAt: nowIso(),
      taskId: state.taskId,
      title: summarizeTaskTitle(state.title, state.goal),
      goal: state.goal,
      status: state.status,
      integrity,
      checksums: {
        'SUMMARY.md': sha256(summaryBuf),
        'findings.json': sha256(findingsBuf),
        'timeline.json': sha256(timelineBuf),
      },
    }
    entries.push({ name: 'archive-manifest.json', data: Buffer.from(JSON.stringify(manifest, null, 2), 'utf8') })
    entries.push({ name: 'SUMMARY.md', data: summaryBuf })
    entries.push({ name: 'findings.json', data: findingsBuf })
    entries.push({ name: 'timeline.json', data: timelineBuf })

    for (const f of findings) {
      const vulnMd = await readFindingReport(store, f.id).catch(() => null)
      if (vulnMd != null) {
        entries.push({ name: `reports/${safeFileSlug(f.id)}.md`, data: Buffer.from(vulnMd, 'utf8') })
      }
      if (hasVerificationReport(f)) {
        const verMd = await readVerificationReport(store, f.id).catch(() => null)
        if (verMd != null) {
          entries.push({ name: `reports/${safeFileSlug(f.id)}-verification.md`, data: Buffer.from(verMd, 'utf8') })
        }
      }
    }
  } else {
    // Full task data archive (importable!)
    const sanitizedState = JSON.parse(JSON.stringify(state))
    sanitizedState.owner = null
    const stateBuf = Buffer.from(JSON.stringify(sanitizedState, null, 2), 'utf8')
    const metaPayload = {
      taskId: state.taskId,
      title: state.title ?? null,
      mainSessionId: state.mainSessionId ?? null,
      status: state.status,
      reason: state.reason ?? null,
      goal: state.goal,
      goalMet: Boolean(state.goalMet),
      archived: Boolean(state.archived),
      archivedAt: state.archivedAt ?? null,
      updatedAt: state.updatedAt,
    }
    const metaBuf = Buffer.from(JSON.stringify(metaPayload, null, 2), 'utf8')
    const eventsBuf = await fs.readFile(store.eventsFile).catch(() => Buffer.alloc(0))
    const summaryBuf = Buffer.from(summaryMd, 'utf8')

    const manifest = {
      format: 'dsh-vulfinder-archive',
      version: ARCHIVE_FORMAT_VERSION,
      mode: 'full',
      exportedAt: nowIso(),
      taskId: state.taskId,
      title: summarizeTaskTitle(state.title, state.goal),
      goal: state.goal,
      status: state.status,
      integrity,
      checksums: {
        'state.json': sha256(stateBuf),
        'events.jsonl': sha256(eventsBuf),
        'meta.json': sha256(metaBuf),
      },
      ...(costReport ? { costSnapshot: costReport } : {}),
    }

    entries.push({ name: 'archive-manifest.json', data: Buffer.from(JSON.stringify(manifest, null, 2), 'utf8') })
    entries.push({ name: 'SUMMARY.md', data: summaryBuf })
    entries.push({ name: 'state.json', data: stateBuf })
    entries.push({ name: 'meta.json', data: metaBuf })
    entries.push({ name: 'events.jsonl', data: eventsBuf })

    for (const sub of INCLUDED_SUBDIRS) {
      const files = await collectFilesRecursive(path.join(store.dir, sub), sub)
      for (const file of files) {
        if (EXCLUDED_TOP_FILES.has(file.rel)) continue
        entries.push({ name: file.rel, filePath: file.abs, mtime: file.mtime })
      }
    }
  }

  return writeZipStream(writable, entries)
}

function detectArchivePrefix(entries) {
  const names = entries.map((e) => e.name)
  if (names.includes('state.json') || names.includes('events.jsonl') || names.includes('archive-manifest.json')) {
    return ''
  }
  const topDirs = new Set(names.map((n) => n.split('/')[0]).filter(Boolean))
  if (topDirs.size === 1) {
    const prefix = `${[...topDirs][0]}/`
    const stripped = names.map((n) => (n.startsWith(prefix) ? n.slice(prefix.length) : n))
    if (stripped.includes('state.json') || stripped.includes('events.jsonl') || stripped.includes('archive-manifest.json')) {
      return prefix
    }
  }
  return ''
}

function rewriteTaskIdInEvents(rawEventsText, oldId, newIdValue) {
  if (!rawEventsText || oldId === newIdValue) return rawEventsText
  const lines = rawEventsText.split('\n')
  const rewritten = []
  for (const line of lines) {
    if (!line.trim()) continue
    try {
      const ev = JSON.parse(line)
      if (ev.taskId === oldId) ev.taskId = newIdValue
      if (ev.type === 'task_created' && ev.payload?.task?.taskId === oldId) {
        ev.payload.task.taskId = newIdValue
      }
      rewritten.push(JSON.stringify(ev))
    } catch {
      rewritten.push(line)
    }
  }
  return rewritten.join('\n') + (rewritten.length ? '\n' : '')
}

/**
 * Import a task ZIP archive into the current storageDir.
 * Extracts through `<storageDir>/.cache/import-<uuid>` (never touches C: drive)
 * and atomically moves into `<storageDir>/tasks/<finalTaskId>`.
 */
export async function importTaskArchive({
  zipBuffer,
  storage,
  readOnly = true,
  conflict = 'rename',
}) {
  const rawEntries = readZipBuffer(zipBuffer)
  if (!rawEntries.length) {
    throw Object.assign(new Error('ZIP 归档为空，不包含任务文件'), { statusCode: 400 })
  }

  const prefix = detectArchivePrefix(rawEntries)
  const entries = rawEntries
    .map((e) => ({
      name: prefix && e.name.startsWith(prefix) ? e.name.slice(prefix.length) : e.name,
      data: e.data,
    }))
    .filter((e) => e.name && !EXCLUDED_TOP_FILES.has(e.name))

  const byName = new Map(entries.map((e) => [e.name, e.data]))

  let manifest = null
  if (byName.has('archive-manifest.json')) {
    try {
      manifest = JSON.parse(byName.get('archive-manifest.json').toString('utf8'))
    } catch {
      throw Object.assign(new Error('archive-manifest.json 格式损坏，无法导入'), { statusCode: 400 })
    }
    if (manifest?.mode === 'reports') {
      throw Object.assign(
        new Error('该 ZIP 为「仅报告导出包」，不包含完整任务状态与事件日志，无法作为任务导入；如需导入请使用「完整任务数据」导出包。'),
        { statusCode: 400 },
      )
    }
  }

  let stateObj = null
  if (byName.has('state.json')) {
    try {
      stateObj = JSON.parse(byName.get('state.json').toString('utf8'))
    } catch {
      throw Object.assign(new Error('归档中的 state.json 格式损坏，无法导入'), { statusCode: 400 })
    }
  }
  if (!stateObj && !byName.has('events.jsonl')) {
    throw Object.assign(new Error('ZIP 中未找到 state.json 或 events.jsonl，无法识别为漏洞挖掘任务归档'), { statusCode: 400 })
  }

  // Verify manifest checksums when present
  if (manifest?.checksums && typeof manifest.checksums === 'object') {
    for (const [file, expectedHash] of Object.entries(manifest.checksums)) {
      if (!byName.has(file) || typeof expectedHash !== 'string') continue
      const actual = sha256(byName.get(file))
      if (actual !== expectedHash) {
        throw Object.assign(new Error(`归档完整性校验失败：${file} 哈希值不匹配，文件可能已损坏或被篡改`), { statusCode: 400 })
      }
    }
  }

  let originalTaskId = String(stateObj?.taskId || manifest?.taskId || '').trim()
  if (!originalTaskId && byName.has('events.jsonl')) {
    const firstLine = byName.get('events.jsonl').toString('utf8').split('\n').find((l) => l.trim())
    if (firstLine) {
      try {
        originalTaskId = String(JSON.parse(firstLine).taskId ?? '').trim()
      } catch { /* ignore */ }
    }
  }
  if (!/^[a-zA-Z0-9][a-zA-Z0-9_-]*$/.test(originalTaskId)) {
    originalTaskId = newId('task')
  }

  const settings = await storage.get()
  const existingIds = new Set()
  for (const root of settings.storageRoots) {
    for (const id of await listTaskIds(root)) existingIds.add(id)
  }

  let finalTaskId = originalTaskId
  let renamed = false
  if (existingIds.has(finalTaskId)) {
    if (conflict === 'reject') {
      throw Object.assign(new Error(`任务 ID「${finalTaskId}」已存在，请启用冲突自动重命名或先移除已有任务。`), { statusCode: 409 })
    }
    const suffix = newId('imp').slice(-8)
    finalTaskId = `${originalTaskId.slice(0, 48)}-imp-${suffix}`
    renamed = true
  }

  const importedAt = nowIso()
  const stagingRoot = path.join(settings.storageDir, '.cache', `import-${newId('stage')}`)
  const tasksDir = path.join(settings.storageDir, 'tasks')
  const targetDir = path.join(tasksDir, finalTaskId)

  await ensureDir(stagingRoot)
  await ensureDir(tasksDir)

  try {
    for (const entry of entries) {
      if (entry.name === 'owner.lock') continue
      const destPath = path.resolve(stagingRoot, entry.name)
      const rel = path.relative(stagingRoot, destPath)
      if (rel.startsWith('..') || path.isAbsolute(rel)) {
        throw Object.assign(new Error(`非法归档路径：${entry.name}`), { statusCode: 400 })
      }
      await ensureDir(path.dirname(destPath))
      await fs.writeFile(destPath, entry.data)
    }

    // Rewrite events.jsonl taskId if renamed
    if (renamed && byName.has('events.jsonl')) {
      const rewritten = rewriteTaskIdInEvents(byName.get('events.jsonl').toString('utf8'), originalTaskId, finalTaskId)
      await fs.writeFile(path.join(stagingRoot, 'events.jsonl'), rewritten, 'utf8')
    }

    // Sanitize & enrich state.json (or build via TaskStore if state.json was absent)
    if (stateObj) {
      stateObj.taskId = finalTaskId
      stateObj.owner = null
      if (stateObj.status === 'running') {
        stateObj.status = 'paused'
        stateObj.reason = stateObj.reason || 'imported_archive'
        for (const intent of Object.values(stateObj.intents ?? {})) {
          if (intent && intent.status === 'running') intent.status = 'pending'
        }
      }
      if (renamed && Array.isArray(stateObj.edges)) {
        const oldNode = `task:${originalTaskId}`
        const newNode = `task:${finalTaskId}`
        stateObj.edges = stateObj.edges.map((e) => ({
          ...e,
          src: e.src === oldNode ? newNode : e.src,
          dst: e.dst === oldNode ? newNode : e.dst,
        }))
      }
      stateObj.archived = Boolean(readOnly)
      stateObj.archivedAt = readOnly ? importedAt : null
      stateObj.archiveMeta = {
        ...(stateObj.archiveMeta && typeof stateObj.archiveMeta === 'object' ? stateObj.archiveMeta : {}),
        source: 'imported',
        importedAt,
        originalTaskId,
        renamed,
        exportedAt: manifest?.exportedAt ?? null,
        ...(manifest?.costSnapshot ? { costSnapshot: manifest.costSnapshot } : {}),
      }
      await fs.writeFile(path.join(stagingRoot, 'state.json'), JSON.stringify(stateObj, null, 2), 'utf8')
      const meta = {
        taskId: finalTaskId,
        title: stateObj.title ?? null,
        mainSessionId: stateObj.mainSessionId ?? null,
        status: stateObj.status,
        reason: stateObj.reason ?? null,
        goal: stateObj.goal ?? '',
        goalMet: Boolean(stateObj.goalMet),
        archived: Boolean(readOnly),
        archivedAt: readOnly ? importedAt : null,
        updatedAt: stateObj.updatedAt ?? importedAt,
      }
      await fs.writeFile(path.join(stagingRoot, 'meta.json'), JSON.stringify(meta, null, 2), 'utf8')
    }

    await fs.rename(stagingRoot, targetDir)

    // Verify the imported task opens cleanly with TaskStore
    const store = await new TaskStore(settings.storageDir, finalTaskId).open()
    try {
      if (!stateObj) {
        await store.patchTask({
          owner: null,
          archived: Boolean(readOnly),
          archivedAt: readOnly ? importedAt : null,
          ...(store.state.status === 'running' ? { status: 'paused', reason: 'imported_archive' } : {}),
          archiveMeta: {
            source: 'imported',
            importedAt,
            originalTaskId,
            renamed,
            exportedAt: manifest?.exportedAt ?? null,
            ...(manifest?.costSnapshot ? { costSnapshot: manifest.costSnapshot } : {}),
          },
        })
        await store.flush()
      }
      return {
        taskId: finalTaskId,
        originalTaskId,
        renamed,
        archived: Boolean(store.state.archived),
        title: summarizeTaskTitle(store.state.title, store.state.goal),
        status: store.state.status,
        findingsCount: Object.keys(store.state.findings ?? {}).length,
        intentsCount: Object.keys(store.state.intents ?? {}).length,
        importedAt,
      }
    } finally {
      await store.close()
    }
  } catch (error) {
    await fs.rm(stagingRoot, { recursive: true, force: true }).catch(() => {})
    throw error
  }
}
