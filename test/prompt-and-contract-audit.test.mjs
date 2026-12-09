import assert from 'node:assert/strict'
import { mkdir, mkdtemp, readFile, rm, writeFile } from 'node:fs/promises'
import os from 'node:os'
import path from 'node:path'
import test from 'node:test'
import { REQUIRED_REPORT_SECTIONS, reportPath } from '../src/finding-reports.mjs'
import { addAsset, addFact, addFinding, addGoal, addIntent, patchIntent, updatePlannerNotes } from '../src/graph.mjs'
import { capturePlannerWatermark, plannerContext, plannerDeltaPrompt } from '../src/planner.mjs'
import { loadPrompt } from '../src/prompts.mjs'
import { TaskStore } from '../src/store.mjs'
import { ToolRuntime } from '../src/tools/runtime.mjs'
import { runVerifier, verifierAgentPrompt, verifierContext } from '../src/verifier.mjs'
import { workerAgentPrompt, workerContext } from '../src/worker.mjs'
import { newId } from '../src/util.mjs'
import { workerReport } from './helpers/finding-report.mjs'

test('Worker context preserves older parentIds facts, strips reportMarkdown from findings, and deduplicates checkpoint', async (t) => {
  const dir = await mkdtemp(path.join(os.tmpdir(), 'vulfinder-worker-ctx-'))
  const store = await TaskStore.create(dir, {
    taskId: newId('task'),
    goal: 'Verify Worker context slimming',
    scope: ['127.0.0.1'],
  })
  t.after(async () => {
    await store.close()
    await rm(dir, { recursive: true, force: true })
  })

  const workerTools = new ToolRuntime({ store, service: { config: {}, assertBudget() {} }, role: 'worker', intentId: 'seed' })
  const ev = await workerTools.execute('record_evidence', { summary: 'seed evidence', content: { ok: true } })

  // Create an early upstream fact followed by 25 newer facts with bulky details
  const rootFact = await addFact(store, {
    summary: 'Early auth bypass prerequisite',
    detail: 'ROOT_FACT_DETAIL_MARKER_001',
    evidence_ids: [ev.id],
  }, 'seed')
  for (let i = 1; i <= 25; i += 1) {
    await addFact(store, {
      summary: `Recon fact ${i}`,
      detail: `BULKY_RECON_DETAIL_${i}`,
      evidence_ids: [ev.id],
    }, 'seed')
  }

  const heavyReport = workerReport({
    title: 'Heavy existing finding',
    impact: 'HEAVY_REPORT_MARKDOWN_SECRET_MARKER_XYZ',
  })
  const existingFinding = await addFinding(store, {
    title: 'Already discovered SSRF',
    severity: 'high',
    status: 'confirmed',
    repro: 'SECRET_UNRELATED_REPRO_TEXT',
    evidence_ids: [ev.id],
    report: { component: 'POST /webhook', cwe: 'CWE-918' },
    report_markdown: heavyReport,
  }, 'seed')
  const asset = await addAsset(store, { type: 'url', value: 'http://127.0.0.1:8080/api' })

  const { intent } = await addIntent(store, {
    summary: 'Chain auth prerequisite into admin endpoint',
    parent_ids: [rootFact.id],
    asset_ids: [asset.id],
  }, 'planner')

  const ctxNoCheckpoint = workerContext(store.state, store.state.intents[intent.id])
  assert.ok(ctxNoCheckpoint.includes('ROOT_FACT_DETAIL_MARKER_001'), 'older parentId fact detail must be preserved')
  assert.equal(ctxNoCheckpoint.includes('BULKY_RECON_DETAIL_25'), false, 'non-parent recent facts must omit bulky detail')
  assert.equal(ctxNoCheckpoint.includes('HEAVY_REPORT_MARKDOWN_SECRET_MARKER_XYZ'), false, 'Worker context must never leak reportMarkdown')
  assert.equal(ctxNoCheckpoint.includes('SECRET_UNRELATED_REPRO_TEXT'), false, 'unrelated findings must only expose compact dedup index')
  assert.ok(ctxNoCheckpoint.includes('Already discovered SSRF'), 'Worker context must include compact dedup index')
  assert.ok(ctxNoCheckpoint.includes('CWE-918'))

  // Legacy checkpoint fields on historical intents are omitted from Worker prompt
  await patchIntent(store, intent.id, {
    checkpoint: { at: '2026-12-06T12:00:00Z', steps: [{ tool: 'http_request', ok: true, summary: 'LEGACY_CP_MARKER' }] },
  })
  const fullPrompt = await workerAgentPrompt(store.state, store.state.intents[intent.id])
  assert.equal(fullPrompt.includes('LEGACY_CP_MARKER'), false, 'dead checkpoint field should not bloat Worker prompt')

  // get_intent returns referenced assets and parents without reportMarkdown
  const { intent: childOfFinding } = await addIntent(store, {
    summary: 'Follow up on SSRF',
    parent_ids: [existingFinding.id],
    asset_ids: [asset.id],
  }, 'planner')
  const childRuntime = new ToolRuntime({ store, service: { config: {}, assertBudget() {} }, role: 'worker', intentId: childOfFinding.id })
  const fetched = await childRuntime.execute('get_intent', {})
  assert.equal(fetched.assets.length, 1)
  assert.equal(fetched.parents.length, 1)
  assert.equal(fetched.parents[0].id, existingFinding.id)
  assert.equal(fetched.parents[0].reportMarkdown, undefined)
})

test('report_finding and submit_verification return compact receipts without echoing reportMarkdown, and enforce verified contract', async (t) => {
  const dir = await mkdtemp(path.join(os.tmpdir(), 'vulfinder-receipts-'))
  const store = await TaskStore.create(dir, {
    taskId: newId('task'),
    goal: 'Test receipts and verification contract',
    scope: ['127.0.0.1'],
  })
  t.after(async () => {
    await store.close()
    await rm(dir, { recursive: true, force: true })
  })

  const worker = new ToolRuntime({ store, service: { config: {}, assertBudget() {} }, role: 'worker', intentId: 'intent-1' })
  const ev1 = await worker.execute('record_evidence', { summary: 'probe 1', content: { code: 200 } })
  const md1 = workerReport({ impact: 'NO_ECHO_WORKER_REPORT_BODY_111' })
  const created = await worker.execute('report_finding', {
    title: 'SQLi in /search',
    status: 'confirmed',
    repro: 'NO_ECHO_REPRO_111',
    evidence_ids: [ev1.id],
    report_markdown: md1,
  })
  assert.equal(created.error, undefined)
  assert.equal(created.reportMarkdown, undefined, 'report_finding must not echo reportMarkdown')
  assert.equal(created.repro, undefined, 'report_finding must not echo repro')
  assert.equal(created.reportPath, reportPath(created.id))
  assert.equal(JSON.stringify(created).includes('NO_ECHO_WORKER_REPORT_BODY_111'), false)

  // Candidate draft without report_markdown
  const candidate = await worker.execute('report_finding', {
    title: 'Auth bypass candidate',
    evidence_ids: [ev1.id],
  })
  const verifier = new ToolRuntime({ store, service: { config: {}, assertBudget() {} }, role: 'verifier', findingId: candidate.id })
  const evVerify = await verifier.execute('record_evidence', { summary: 'verified output', content: { admin: true } })

  // Missing evidence_ids on verified -> error
  const noEv = await verifier.execute('submit_verification', {
    verdict: 'verified',
    notes: 'Reproduced',
    repro: 'curl ...',
    report_markdown: workerReport(),
  })
  assert.match(noEv.error ?? '', /verification evidence_id/)

  // Missing repro on verified -> error
  const noRepro = await verifier.execute('submit_verification', {
    verdict: 'verified',
    notes: 'Reproduced',
    evidence_ids: [evVerify.id],
    report_markdown: workerReport(),
  })
  assert.match(noRepro.error ?? '', /non-empty repro/)

  // Missing report_markdown on verified when candidate only has system draft -> error
  const noMd = await verifier.execute('submit_verification', {
    verdict: 'verified',
    notes: 'Reproduced',
    evidence_ids: [evVerify.id],
    repro: 'curl http://127.0.0.1/admin',
  })
  assert.match(noMd.error ?? '', /requires report_markdown/)

  // Valid verified submission succeeds and does not echo reportMarkdown or notes
  const verifiedMd = workerReport({ impact: 'NO_ECHO_VERIFIER_BODY_222' })
  const settled = await verifier.execute('submit_verification', {
    verdict: 'verified',
    cvss_vector: 'CVSS:3.1/AV:N/AC:L/PR:N/UI:N/S:U/C:H/I:H/A:N',
    notes: 'NO_ECHO_LONG_VERIFIER_NOTES_222',
    evidence_ids: [evVerify.id],
    repro: 'curl http://127.0.0.1/admin',
    report_markdown: verifiedMd,
  })
  assert.equal(settled.error, undefined)
  assert.equal(settled.verification.status, 'verified')
  assert.equal(settled.reportMarkdown, undefined)
  assert.equal(JSON.stringify(settled).includes('NO_ECHO_VERIFIER_BODY_222'), false)
  assert.equal(JSON.stringify(settled).includes('NO_ECHO_LONG_VERIFIER_NOTES_222'), false)

  // Unedited draft refreshes on rejected verdict
  const fp = await worker.execute('report_finding', {
    title: 'Benign 200 endpoint',
    evidence_ids: [ev1.id],
  })
  const fpVerifier = new ToolRuntime({ store, service: { config: {}, assertBudget() {} }, role: 'verifier', findingId: fp.id })
  await fpVerifier.execute('submit_verification', {
    verdict: 'rejected',
    notes: 'Public health check by design.',
  })
  const fpDisk = await readFile(path.join(store.dir, reportPath(fp.id)), 'utf8')
  assert.match(fpDisk, /Rejected by independent verifier/)
})

test('standalone runVerifier avoids double system prompt and nudges when status is verifying', async (t) => {
  const dir = await mkdtemp(path.join(os.tmpdir(), 'vulfinder-verifier-loop-'))
  const store = await TaskStore.create(dir, {
    taskId: newId('task'),
    goal: 'Standalone verifier test',
    scope: ['127.0.0.1'],
  })
  t.after(async () => {
    await store.close()
    await rm(dir, { recursive: true, force: true })
  })

  const worker = new ToolRuntime({ store, service: { config: {}, assertBudget() {} }, role: 'worker', intentId: 'intent-v' })
  const ev = await worker.execute('record_evidence', { summary: 'initial', content: { x: 1 } })
  const created = await worker.execute('report_finding', { title: 'Test candidate', evidence_ids: [ev.id] })

  // Simulate service.enqueueVerifier setting verification.status = 'verifying' before runVerifier starts
  await store.append({
    type: 'finding_updated',
    payload: {
      id: created.id,
      patch: { verification: { status: 'verifying', startedAt: new Date().toISOString() } },
    },
  })

  const seenMessages = []
  let callCount = 0
  const fakeService = {
    store,
    config: { maxWorkerTurns: 5 },
    assertBudget() {},
    notifyProgress() {},
    async modelCall({ messages }) {
      callCount += 1
      seenMessages.push(structuredClone(messages))
      if (callCount === 1) {
        // Plain-text reply while status === 'verifying' -> must trigger protocol reminder, NOT premature exit!
        return { content: 'I checked the code and think it is false.', toolCalls: [] }
      }
      return {
        content: '',
        toolCalls: [
          {
            id: 'call-1',
            name: 'submit_verification',
            arguments: { verdict: 'rejected', notes: 'Confirmed false positive after reminder.' },
          },
        ],
      }
    },
  }

  const result = await runVerifier({ service: fakeService, findingId: created.id, signal: new AbortController().signal })
  assert.equal(callCount, 2, 'runVerifier must not exit early on plain text while status is verifying')
  assert.equal(result.verificationStatus, 'rejected')

  const firstTurn = seenMessages[0]
  assert.equal(firstTurn[0].role, 'system')
  assert.equal(firstTurn[1].role, 'user')
  assert.equal(firstTurn[1].content.includes('You are the Verifier of dsh-vulfinder'), false, 'user message must not duplicate verifier.md')
  assert.equal(firstTurn[1].content.includes('requires task_id and finding_id'), false, 'standalone user context must not require DSH role parameters')

  // DSH subagent prompt still contains role prompt + context + TASK_ID/FINDING_ID once
  const agentPrompt = await verifierAgentPrompt(store.state, store.state.findings[created.id])
  assert.ok(agentPrompt.includes(verifierContext(store.state, store.state.findings[created.id])))
  assert.match(agentPrompt, /TASK_ID:/)
  assert.match(agentPrompt, /FINDING_ID:/)
})

test('Planner context deduplicates notes/summary and role prompts omit redundant tool catalogs', async (t) => {
  const dir = await mkdtemp(path.join(os.tmpdir(), 'vulfinder-planner-ctx-'))
  const store = await TaskStore.create(dir, {
    taskId: newId('task'),
    goal: 'UNIQUE_GOAL_STRING_777',
    scope: ['127.0.0.1'],
    constraints: ['UNIQUE_CONSTRAINT_777'],
  })
  t.after(async () => {
    await store.close()
    await rm(dir, { recursive: true, force: true })
  })

  await updatePlannerNotes(store, 'UNIQUE_PLANNER_NOTES_777')
  await store.append({ type: 'planner_round_summary', payload: { summary: 'UNIQUE_ROUND_SUMMARY_777' } })

  const ctx = plannerContext(store.state, 1)
  assert.equal(ctx.split('UNIQUE_PLANNER_NOTES_777').length - 1, 1, 'plannerNotes must appear only once in plannerContext')
  assert.equal(ctx.split('UNIQUE_ROUND_SUMMARY_777').length - 1, 1, 'lastPlannerSummary must appear only once in plannerContext')
  assert.equal(ctx.split('UNIQUE_CONSTRAINT_777').length - 1, 1, 'constraints must appear only once in plannerContext')

  for (const role of ['planner', 'worker', 'verifier']) {
    const promptText = await loadPrompt(role)
    assert.equal(promptText.includes('## Available tools'), false, `${role}.md should rely on tool schemas instead of a duplicate Available tools section`)
  }

  const workerDefs = new ToolRuntime({ store, service: { config: {}, assertBudget() {} }, role: 'worker', intentId: 'i1' }).definitions()
  const verifierDefs = new ToolRuntime({ store, service: { config: {}, assertBudget() {} }, role: 'verifier', findingId: 'f1' }).definitions()
  const reportFindingDesc = workerDefs.find((d) => d.name === 'report_finding').parameters.properties.report_markdown.description
  const submitVerifDesc = verifierDefs.find((d) => d.name === 'submit_verification').parameters.properties.report_markdown.description
  for (const section of REQUIRED_REPORT_SECTIONS) {
    assert.ok(reportFindingDesc.includes(section))
    assert.ok(submitVerifDesc.includes(section))
  }

  const submitVerifProps = verifierDefs.find((d) => d.name === 'submit_verification').parameters.properties
  assert.ok(submitVerifProps.assessment, 'submit_verification must expose assessment field for prerequisite & impact evaluation')

  const builderPrompt = await loadPrompt('builder')
  assert.match(builderPrompt, /official.*image/i)
  assert.match(builderPrompt, /Fallback to local build/i)

  const plannerPrompt = await loadPrompt('planner')
  assert.match(plannerPrompt, /Pre-Auth \/ Entry-Point-First/i)
  assert.match(plannerPrompt, /Map the unauthenticated attack surface first/i)
  assert.match(plannerPrompt, /Opening read-only architecture reconnaissance/i)
  assert.match(plannerPrompt, /Hard hands-off boundary once exploration starts/i)

  const workerPrompt = await loadPrompt('worker')
  assert.match(workerPrompt, /zero-credential external attacker/i)

  const verifierPrompt = await loadPrompt('verifier')
  assert.match(verifierPrompt, /Scrutinize exploit prerequisites strictly/i)
  assert.match(verifierPrompt, /assessment/)
})

test('Planner detail tools (node_detail, list_facts, list_untested_assets), Worker files_read tracking, and prove_goal external entrypoint guard', async (t) => {
  const dir = await mkdtemp(path.join(os.tmpdir(), 'vulfinder-entrypoint-coverage-'))
  const repoDir = path.join(dir, 'repo')
  await mkdir(path.join(repoDir, 'app', 'routers'), { recursive: true })
  await mkdir(path.join(repoDir, 'app', 'utils'), { recursive: true })
  await writeFile(path.join(repoDir, 'app', 'main.py'), 'from routers import public_upload, webhook\n')
  await writeFile(path.join(repoDir, 'app', 'routers', 'public_upload.py'), 'def upload(): pass\n')
  await writeFile(path.join(repoDir, 'app', 'routers', 'webhook.py'), 'def hook(): pass\n')
  await writeFile(path.join(repoDir, 'app', 'utils', 'strings.py'), 'def slugify(): pass\n')

  const store = await TaskStore.create(path.join(dir, 'store'), {
    taskId: newId('task'),
    goal: 'Audit all external unauthenticated entrypoints thoroughly',
    taskDir: repoDir,
    scope: ['127.0.0.1'],
  })
  const goal = await addGoal(store, 'Complete unauthenticated security audit')
  t.after(async () => {
    await store.close()
    await rm(dir, { recursive: true, force: true, maxRetries: 8, retryDelay: 50 })
  })

  const service = { config: {}, assertBudget() {} }
  const planner = new ToolRuntime({ store, service, role: 'planner' })

  // 1. Planner can perform opening read-only architecture reconnaissance on task_dir
  const rootListing = await planner.execute('list_task_dir', { path: 'app' })
  assert.ok(rootListing.entries.some((e) => e.name === 'main.py'))
  const mainRead = await planner.execute('read_task_file', { path: 'app/main.py' })
  assert.match(mainRead.content, /public_upload/)

  // 2. Recon Worker maps entrypoints, reads files, records long fact detail & registers external vs admin assets
  const { intent: reconIntent } = await addIntent(store, { summary: 'Map public & webhook entrypoints' }, 'planner')
  await patchIntent(store, reconIntent.id, { status: 'running' })
  const watermark = capturePlannerWatermark(store.state)

  const reconWorker = new ToolRuntime({ store, service, role: 'worker', intentId: reconIntent.id })
  await reconWorker.execute('read_task_file', { path: 'app/main.py' })
  await reconWorker.execute('read_task_file', { path: 'app/routers/public_upload.py' })
  const ev = await reconWorker.execute('record_evidence', {
    summary: 'Route table snapshot',
    content: { routes: ['POST /api/public/upload', 'POST /api/webhook/github', 'POST /api/admin/reindex'] },
  })
  const longDetail = `FULL_ROUTE_TABLE_HEADER\n${'route-entry-line\n'.repeat(60)}TAIL_MARKER_999`
  const routeFact = await reconWorker.execute('add_fact', {
    summary: 'Discovered 2 unauthenticated entrypoints and 1 admin route',
    detail: longDetail,
    confidence: 'observed',
    evidence_ids: [ev.id],
  })

  const uploadAsset = await reconWorker.execute('add_asset', {
    type: 'entrypoint',
    value: 'POST /api/public/upload',
    auth: 'unauth',
    source_file: 'app/routers/public_upload.py',
    note: 'Multipart upload without session middleware',
  })
  const webhookAsset = await reconWorker.execute('add_asset', {
    type: 'entrypoint',
    value: 'POST /api/webhook/github',
    auth: 'partial',
    source_file: 'app/routers/webhook.py',
    note: 'Optional HMAC signature header',
  })
  // Admin-only endpoint and Builder target service must NOT block prove_goal
  await reconWorker.execute('add_asset', {
    type: 'entrypoint',
    value: 'POST /api/admin/reindex',
    auth: 'admin',
    source_file: 'app/routers/admin.py',
  })
  await addAsset(store, { type: 'service', value: 'http://127.0.0.1:18080', note: 'Docker target environment' })
  await reconWorker.execute('finish', { status: 'done', summary: 'Mapped external entrypoints' })

  // 3. Delta prompt surfaces truncated fact detail preview, Worker files_read, and untested entrypoint alert
  const delta = plannerDeltaPrompt(store.state, watermark, { activeWorkers: 0, queuedWorkers: 0, verifyingCount: 0 })
  assert.match(delta, /FULL_ROUTE_TABLE_HEADER/, 'Planner delta must surface fact.detail preview')
  assert.match(delta, /"detail_truncated": true/)
  assert.match(delta, /app\/routers\/public_upload\.py/, 'Planner delta must surface Worker files_read')
  assert.match(delta, /"untested_entrypoints": 2/)
  assert.match(delta, /Untested registered external\/unauthenticated entrypoints \(2 remaining/)

  // 4. Planner inspects full un-truncated fact detail, evidence payload, and Worker trace via node_detail & list_facts
  const factDetail = await planner.execute('node_detail', { id: routeFact.id })
  assert.equal(factDetail.node.kind, 'fact')
  assert.match(factDetail.node.detail, /TAIL_MARKER_999/, 'node_detail must return full un-truncated fact detail')

  const evDetail = await planner.execute('node_detail', { id: ev.id })
  assert.equal(evDetail.node.kind, 'evidence')
  assert.match(evDetail.node.payload, /\/api\/webhook\/github/)

  const intentDetail = await planner.execute('node_detail', { id: reconIntent.id })
  assert.equal(intentDetail.node.kind, 'intent')
  assert.deepEqual(intentDetail.node.files_read, ['app/main.py', 'app/routers/public_upload.py'])
  assert.ok(intentDetail.node.trace.some((step) => step.tool === 'read_task_file'))

  const searchedFacts = await planner.execute('list_facts', { q: 'TAIL_MARKER_999' })
  assert.equal(searchedFacts.total, 1)
  assert.equal(searchedFacts.facts[0].id, routeFact.id)

  const untestedBefore = await planner.execute('list_untested_assets', {})
  assert.equal(untestedBefore.tracked_total, 2, 'only external/unauth/partial entrypoints count toward default denominator')
  assert.equal(untestedBefore.untested_count, 2)
  assert.equal(untestedBefore.authenticated_deprioritized, 1)

  // 5. Premature prove_goal is blocked while external/unauthenticated entrypoints remain untested
  const blockedProve = await planner.execute('prove_goal', {
    goal_id: goal.id,
    evidence_id: ev.id,
    reason: 'Try finishing early before auditing registered public/webhook entrypoints',
  })
  assert.match(blockedProve.error ?? '', /2 registered external\/unauthenticated entrypoint\(s\) have not been covered/)
  assert.equal(store.state.goalMet, false)

  // 6. Audit uploadAsset via asset_ids -> 1 untested remains; confirm_untested=true or auditing webhookAsset allows completion
  const { intent: auditUpload } = await addIntent(store, {
    summary: 'Deep-audit POST /api/public/upload for arbitrary file write -> RCE',
    asset_ids: [uploadAsset.id],
    parent_ids: [routeFact.id],
    priority: 10,
  }, 'planner')
  await patchIntent(store, auditUpload.id, { status: 'done', result: 'Audited public_upload.py thoroughly' })

  const untestedMid = await planner.execute('list_untested_assets', {})
  assert.equal(untestedMid.audited, 1)
  assert.equal(untestedMid.untested_count, 1)
  assert.equal(untestedMid.untested[0].id, webhookAsset.id)

  const { intent: auditWebhook } = await addIntent(store, {
    summary: 'Deep-audit POST /api/webhook/github signature check & payload deserialization',
    asset_ids: [webhookAsset.id],
    parent_ids: [routeFact.id],
    priority: 9,
  }, 'planner')
  await patchIntent(store, auditWebhook.id, { status: 'done', result: 'Audited webhook.py thoroughly' })

  // Verify event replay preserves filesRead and asset metadata without touching internal utils/strings.py
  await store.close()
  const reopened = await new TaskStore(path.join(dir, 'store'), store.taskId).open()
  t.after(async () => { await reopened.close() })
  assert.deepEqual(reopened.state.intents[reconIntent.id].filesRead, ['app/main.py', 'app/routers/public_upload.py'])
  assert.equal(reopened.state.assets[uploadAsset.id].auth, 'unauth')
  assert.equal(reopened.state.assets[uploadAsset.id].sourceFile, 'app/routers/public_upload.py')

  const plannerReopened = new ToolRuntime({ store: reopened, service, role: 'planner' })
  const proven = await plannerReopened.execute('prove_goal', {
    goal_id: goal.id,
    evidence_id: ev.id,
    reason: 'All external/unauthenticated entrypoints traced end-to-end; internal utils not required.',
  })
  assert.equal(proven.error, undefined)
  assert.equal(proven.status, 'met')
  assert.equal(reopened.state.goalMet, true)
})
