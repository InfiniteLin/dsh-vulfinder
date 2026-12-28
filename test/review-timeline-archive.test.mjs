import assert from 'node:assert/strict'
import { mkdtemp, rm } from 'node:fs/promises'
import os from 'node:os'
import path from 'node:path'
import test from 'node:test'
import { addEvidence, addFact, addFinding, addIntent, updateEnvironment } from '../src/graph.mjs'
import { createVulfinderHttpHandler } from '../src/http.mjs'
import { HUMAN_REVIEW_STATUSES, normalizeHumanReview } from '../src/human-review.mjs'
import { TaskStore } from '../src/store.mjs'
import { createZipBuffer, readZipBuffer } from '../src/zip.mjs'
import { workerReport } from './helpers/finding-report.mjs'

function mockResponse() {
  const headers = {}
  const chunks = []
  return {
    statusCode: 0,
    headersSent: false,
    setHeader(name, value) {
      headers[name.toLowerCase()] = value
    },
    write(chunk) {
      chunks.push(Buffer.isBuffer(chunk) ? chunk : Buffer.from(chunk))
      return true
    },
    once() {},
    off() {},
    end(value) {
      if (value !== undefined && value !== '') {
        chunks.push(Buffer.isBuffer(value) ? value : Buffer.from(value))
      }
      this.headersSent = true
    },
    get buffer() {
      return Buffer.concat(chunks)
    },
    get body() {
      return this.buffer.toString('utf8')
    },
    get headers() {
      return headers
    },
    json() {
      return JSON.parse(this.body)
    },
  }
}

async function postJson(handler, url, payload) {
  const res = mockResponse()
  await handler({
    method: 'POST',
    url,
    headers: { 'content-type': 'application/json' },
    [Symbol.asyncIterator]: async function* () {
      yield Buffer.from(JSON.stringify(payload))
    },
  }, res)
  return res
}

async function postBinary(handler, url, buf) {
  const res = mockResponse()
  await handler({
    method: 'POST',
    url,
    headers: { 'content-type': 'application/zip' },
    [Symbol.asyncIterator]: async function* () {
      yield buf
    },
  }, res)
  return res
}

test('human review supports all 7 statuses, notes, timestamps, modification history and legacy compatibility', async (t) => {
  const root = await mkdtemp(path.join(os.tmpdir(), 'vulfinder-review-'))
  t.after(() => rm(root, { recursive: true, force: true }))

  // Legacy compatibility check
  const legacy = normalizeHumanReview({ humanVerified: true, humanVerifiedAt: '2026-12-01T00:00:00Z' })
  assert.equal(legacy.status, 'confirmed')
  assert.equal(legacy.reviewedAt, '2026-12-01T00:00:00Z')
  assert.equal(legacy.history.length, 1)

  const store = await TaskStore.create(root, {
    taskId: 'task-review-1',
    goal: 'Audit authentication flow',
    scope: ['http://127.0.0.1:8080'],
  })
  const { intent } = await addIntent(store, { summary: 'Check login bypass' })
  const ev = await addEvidence(store, { summary: 'HTTP trace' })
  const finding = await addFinding(store, {
    title: 'Auth bypass on /admin',
    evidence_ids: [ev.id],
    report_markdown: workerReport(),
  }, intent.id)
  await store.patchTask({ status: 'paused' })
  await store.close()

  const handler = createVulfinderHttpHandler({ dir: root })

  // Walk through multiple statuses and verify history accumulates
  for (const status of HUMAN_REVIEW_STATUSES.slice(1)) {
    const res = await postJson(handler, '/vulfinder/api/finding-human-review', {
      taskId: 'task-review-1',
      findingId: finding.id,
      status,
      note: `Reviewed as ${status}`,
    })
    assert.equal(res.statusCode, 200)
    assert.equal(res.json().humanReview.status, status)
    assert.equal(res.json().humanReview.note, `Reviewed as ${status}`)
    assert.ok(res.json().humanReview.reviewedAt)
  }

  const stateRes = mockResponse()
  await handler({ method: 'GET', url: '/vulfinder/api/state?taskId=task-review-1' }, stateRes)
  assert.equal(stateRes.statusCode, 200)
  const persisted = stateRes.json().findings.find((f) => f.id === finding.id)
  assert.equal(persisted.humanReview.status, 'submitted')
  assert.equal(persisted.humanReview.note, 'Reviewed as submitted')
  assert.equal(persisted.humanReview.history.length, HUMAN_REVIEW_STATUSES.length - 1)
  assert.equal(persisted.humanVerified, true)

  // Invalid status rejected with 400
  const badRes = await postJson(handler, '/vulfinder/api/finding-human-review', {
    taskId: 'task-review-1',
    findingId: finding.id,
    status: 'not_a_status',
  })
  assert.equal(badRes.statusCode, 400)
})

test('task timeline API aggregates lifecycle, environment, errors, budget, findings, reviews and cost deltas', async (t) => {
  const root = await mkdtemp(path.join(os.tmpdir(), 'vulfinder-timeline-'))
  t.after(() => rm(root, { recursive: true, force: true }))

  const store = await TaskStore.create(root, {
    taskId: 'task-tl-1',
    title: 'Timeline Demo',
    goal: 'Verify timeline synthesis',
    scope: ['http://127.0.0.1:9000'],
  })
  await updateEnvironment(store, { status: 'building', notes: 'Pulling image' })
  await updateEnvironment(store, { status: 'ready', endpoints: ['http://127.0.0.1:9000'] })
  await store.append({ type: 'milestone', payload: { kind: 'agent_started', role: 'planner' } })
  await store.append({ type: 'model_used', payload: { role: 'planner', usage: { inputTokens: 1000, outputTokens: 200 } } })
  await store.append({ type: 'model_failed', payload: { role: 'worker', message: 'HTTP 502 upstream error', attempts: 2 } })
  await store.append({ type: 'milestone', payload: { kind: 'budget_warning', elapsedSeconds: 80, maxSeconds: 100, percent: 80 } })
  await store.append({ type: 'milestone', payload: { kind: 'pause_requested' } })
  await store.patchTask({ status: 'paused', reason: 'paused_by_user' })
  await store.append({ type: 'milestone', payload: { kind: 'resumed' } })
  await store.patchTask({ status: 'running', reason: null })
  const { intent } = await addIntent(store, { summary: 'Audit /api' })
  const ev = await addEvidence(store, { summary: 'Trace' })
  const finding = await addFinding(store, {
    title: 'SSRF in webhook',
    evidence_ids: [ev.id],
    report_markdown: workerReport(),
  }, intent.id)
  await store.append({
    type: 'finding_updated',
    payload: {
      id: finding.id,
      patch: {
        status: 'confirmed',
        rating: { score: 8.6, vector: 'CVSS:3.1/AV:N/AC:L/PR:N/UI:N/S:C/C:H/I:N/A:N' },
        verification: { status: 'verified', notes: 'Reproduced cleanly' },
      },
    },
  })
  await store.patchTask({ status: 'done', reason: 'goal_met' })
  await store.append({ type: 'milestone', payload: { kind: 'task_completed', reason: 'goal_met' } })
  await store.close()

  const handler = createVulfinderHttpHandler({
    dir: root,
    resolveTaskCosts: async () => ({
      taskId: 'task-tl-1',
      title: 'Timeline Demo',
      rootSessionId: 'main-1',
      currency: 'CNY',
      symbol: '¥',
      showTotalWithPlan: true,
      meterAvailable: true,
      generatedAt: new Date().toISOString(),
      totals: { cost: 1.5, totalTokens: 50000, pricedSessionCount: 1 },
      byRole: [],
      byModel: [],
      sessions: [
        {
          id: 'main-1',
          startedAt: new Date(Date.now() - 60_000).toISOString(),
          endedAt: new Date(Date.now() + 60_000).toISOString(),
          cost: 1.5,
          totalTokens: 50000,
        },
      ],
    }),
  })

  const res = mockResponse()
  await handler({ method: 'GET', url: '/vulfinder/api/timeline?taskId=task-tl-1' }, res)
  assert.equal(res.statusCode, 200)
  const tl = res.json()
  assert.equal(tl.taskId, 'task-tl-1')
  assert.equal(tl.meterAvailable, true)
  const kinds = tl.items.map((i) => i.kind)
  assert.ok(kinds.includes('task_created'))
  assert.ok(kinds.includes('env_ready'))
  assert.ok(kinds.includes('task_started'))
  assert.ok(kinds.includes('model_error'))
  assert.ok(kinds.includes('budget_warning'))
  assert.ok(kinds.includes('user_paused'))
  assert.ok(kinds.includes('user_resumed'))
  assert.ok(kinds.includes('finding_discovered'))
  assert.ok(kinds.includes('finding_verified'))
  assert.ok(kinds.includes('task_completed'))
  const modelErr = tl.items.find((i) => i.kind === 'model_error')
  assert.match(modelErr.error, /502/)
  assert.ok(tl.summary.errorCount >= 1)
})

test('ZIP codec roundtrips UTF-8 files and rejects zip-slip paths', async () => {
  const buf = await createZipBuffer([
    { name: '中文目录/报告.md', data: '# 漏洞报告\n内容测试' },
    { name: 'data/state.json', data: JSON.stringify({ ok: true, repeated: 'a'.repeat(500) }) },
  ])
  const entries = readZipBuffer(buf)
  assert.equal(entries.length, 2)
  assert.equal(entries[0].name, '中文目录/报告.md')
  assert.match(entries[0].data.toString('utf8'), /漏洞报告/)
  assert.equal(JSON.parse(entries[1].data.toString('utf8')).ok, true)

  await assert.rejects(() => createZipBuffer([{ name: '../escape.txt', data: 'nope' }]), /非法/)
})

test('archive check, ZIP export (full & reports), import, conflict rename, and read-only enforcement work end-to-end', async (t) => {
  const srcRoot = await mkdtemp(path.join(os.tmpdir(), 'vulfinder-archive-src-'))
  const dstRoot = await mkdtemp(path.join(os.tmpdir(), 'vulfinder-archive-dst-'))
  t.after(async () => {
    await rm(srcRoot, { recursive: true, force: true })
    await rm(dstRoot, { recursive: true, force: true })
  })

  const store = await TaskStore.create(srcRoot, {
    taskId: 'task-exp-1',
    title: 'Export Test Task',
    goal: 'Test full and reports-only ZIP archive',
    scope: ['http://127.0.0.1:8000'],
  })
  const { intent } = await addIntent(store, { summary: 'Check endpoint' })
  const ev = await addEvidence(store, { summary: 'PoC output' })
  const fact = await addFact(store, { summary: 'Endpoint unauthenticated', evidence_ids: [ev.id] }, intent.id)
  const finding = await addFinding(store, {
    title: 'Unauthenticated RCE',
    evidence_ids: [ev.id],
    fact_ids: [fact.id],
    report_markdown: workerReport(),
  }, intent.id)
  await store.patchTask({ status: 'done', reason: 'goal_met' })
  await store.close()

  const srcHandler = createVulfinderHttpHandler({
    dir: srcRoot,
    resolveTaskCosts: async () => ({
      taskId: 'task-exp-1',
      title: 'Export Test Task',
      rootSessionId: 'main-exp',
      currency: 'CNY',
      symbol: '¥',
      showTotalWithPlan: true,
      meterAvailable: true,
      generatedAt: new Date().toISOString(),
      totals: { cost: 2.75, totalTokens: 120000, pricedSessionCount: 1, sessionCount: 1, input: 100000, output: 20000, cacheRead: 0, cacheWrite: 0, reasoning: 0, cacheHitRate: 0, calls: 5, totalCostWithPlan: 2.75, apiCost: 2.75, costUsd: 0.38, unpricedSessionCount: 0, durationMs: 1000 },
      byRole: [],
      byModel: [],
      sessions: [],
    }),
  })

  // Record a human review before exporting
  const reviewRes = await postJson(srcHandler, '/vulfinder/api/finding-human-review', {
    taskId: 'task-exp-1',
    findingId: finding.id,
    status: 'confirmed',
    note: 'Verified manually on Docker container',
  })
  assert.equal(reviewRes.statusCode, 200)

  // 1. Pre-export integrity check
  const checkRes = mockResponse()
  await srcHandler({ method: 'GET', url: '/vulfinder/api/archive/check?taskId=task-exp-1&mode=full' }, checkRes)
  assert.equal(checkRes.statusCode, 200)
  assert.equal(checkRes.json().ok, true)
  assert.ok(checkRes.json().summary.fileCount >= 4)

  // 2. Export reports-only ZIP
  const reportsExportRes = mockResponse()
  await srcHandler({ method: 'GET', url: '/vulfinder/api/archive/export?taskId=task-exp-1&mode=reports' }, reportsExportRes)
  assert.equal(reportsExportRes.statusCode, 200)
  assert.equal(reportsExportRes.headers['content-type'], 'application/zip')
  const reportEntries = readZipBuffer(reportsExportRes.buffer)
  const reportNames = reportEntries.map((e) => e.name)
  assert.ok(reportNames.includes('archive-manifest.json'))
  assert.ok(reportNames.includes('SUMMARY.md'))
  assert.ok(reportNames.includes('findings.json'))
  assert.ok(reportNames.includes('timeline.json'))
  assert.ok(reportNames.includes(`reports/${finding.id}.md`))

  // 3. Export full ZIP
  const fullExportRes = mockResponse()
  await srcHandler({ method: 'GET', url: '/vulfinder/api/archive/export?taskId=task-exp-1&mode=full' }, fullExportRes)
  assert.equal(fullExportRes.statusCode, 200)
  const fullEntries = readZipBuffer(fullExportRes.buffer)
  assert.ok(fullEntries.some((e) => e.name === 'state.json'))
  assert.ok(fullEntries.some((e) => e.name === 'events.jsonl'))

  // 4. Import into a fresh storage root
  const dstHandler = createVulfinderHttpHandler({ dir: dstRoot })

  // Reports-only ZIP must be rejected for task import
  const rejectReports = await postBinary(dstHandler, '/vulfinder/api/archive/import?readOnly=1', reportsExportRes.buffer)
  assert.equal(rejectReports.statusCode, 400)
  assert.match(rejectReports.json().error, /仅报告导出包/)

  // Full ZIP imports cleanly as archived read-only task
  const imported = await postBinary(dstHandler, '/vulfinder/api/archive/import?readOnly=1', fullExportRes.buffer)
  assert.equal(imported.statusCode, 200)
  assert.equal(imported.json().taskId, 'task-exp-1')
  assert.equal(imported.json().archived, true)
  assert.equal(imported.json().renamed, false)

  // Verify imported state preserves human review & cost snapshot on new machine
  const dstState = mockResponse()
  await dstHandler({ method: 'GET', url: '/vulfinder/api/state?taskId=task-exp-1' }, dstState)
  assert.equal(dstState.statusCode, 200)
  assert.equal(dstState.json().archived, true)
  const dstFinding = dstState.json().findings.find((f) => f.id === finding.id)
  assert.equal(dstFinding.humanReview.status, 'confirmed')
  assert.equal(dstFinding.humanReview.note, 'Verified manually on Docker container')

  const dstCosts = mockResponse()
  await dstHandler({ method: 'GET', url: '/vulfinder/api/costs?taskId=task-exp-1' }, dstCosts)
  assert.equal(dstCosts.statusCode, 200)
  assert.equal(dstCosts.json().totals.cost, 2.75)

  // 5. Read-only protection blocks mutations while archived
  const blockedReview = await postJson(dstHandler, '/vulfinder/api/finding-human-review', {
    taskId: 'task-exp-1',
    findingId: finding.id,
    status: 'false_positive',
  })
  assert.equal(blockedReview.statusCode, 409)
  assert.match(blockedReview.json().error, /归档只读/)

  const blockedCancel = await postJson(dstHandler, '/vulfinder/api/cancel', { taskId: 'task-exp-1' })
  assert.equal(blockedCancel.statusCode, 409)

  // 6. Unarchiving unlocks edits
  const unarchive = await postJson(dstHandler, '/vulfinder/api/archive/toggle', {
    taskId: 'task-exp-1',
    archived: false,
  })
  assert.equal(unarchive.statusCode, 200)
  assert.equal(unarchive.json().archived, false)

  const allowedReview = await postJson(dstHandler, '/vulfinder/api/finding-human-review', {
    taskId: 'task-exp-1',
    findingId: finding.id,
    status: 'submitted',
    note: 'Submitted to vendor',
  })
  assert.equal(allowedReview.statusCode, 200)
  assert.equal(allowedReview.json().humanReview.status, 'submitted')

  // 7. Re-importing same ZIP with conflict=rename assigns a unique ID cleanly
  const renamedImport = await postBinary(dstHandler, '/vulfinder/api/archive/import?readOnly=1&conflict=rename', fullExportRes.buffer)
  assert.equal(renamedImport.statusCode, 200)
  assert.equal(renamedImport.json().renamed, true)
  assert.notEqual(renamedImport.json().taskId, 'task-exp-1')
})
