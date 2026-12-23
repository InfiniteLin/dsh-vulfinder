import assert from 'node:assert/strict'
import { createServer } from 'node:http'
import { mkdir, mkdtemp, readFile, rm, writeFile } from 'node:fs/promises'
import os from 'node:os'
import path from 'node:path'
import test from 'node:test'
import { REQUIRED_REPORT_SECTIONS, reportPath } from '../src/finding-reports.mjs'
import { addFact, addFinding, addGoal, addIntent, patchIntent, updatePlannerNotes } from '../src/graph.mjs'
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
  const { intent } = await addIntent(store, {
    summary: 'Chain auth prerequisite into admin endpoint',
    parent_ids: [rootFact.id],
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

  // get_intent returns parents without reportMarkdown
  const { intent: childOfFinding } = await addIntent(store, {
    summary: 'Follow up on SSRF',
    parent_ids: [existingFinding.id],
  }, 'planner')
  const childRuntime = new ToolRuntime({ store, service: { config: {}, assertBudget() {} }, role: 'worker', intentId: childOfFinding.id })
  const fetched = await childRuntime.execute('get_intent', {})
  assert.equal(fetched.assets, undefined)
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

test('Planner detail tools (node_detail, list_facts), Worker files_read tracking, and complete removal of Asset layer', async (t) => {
  const dir = await mkdtemp(path.join(os.tmpdir(), 'vulfinder-detail-tools-'))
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

  // Asset tools are completely removed from Planner and Worker tool surfaces
  const plannerToolNames = planner.definitions().map((d) => d.name)
  assert.equal(plannerToolNames.includes('list_untested_assets'), false)
  assert.equal(plannerToolNames.includes('node_detail'), true)
  assert.equal(plannerToolNames.includes('list_facts'), true)
  const addIntentProps = planner.definitions().find((d) => d.name === 'add_intent').parameters.properties.intents.items.properties
  assert.equal(addIntentProps.asset_ids, undefined)

  // 1. Planner can perform opening read-only architecture reconnaissance on task_dir
  const rootListing = await planner.execute('list_task_dir', { path: 'app' })
  assert.ok(rootListing.entries.some((e) => e.name === 'main.py'))
  const mainRead = await planner.execute('read_task_file', { path: 'app/main.py' })
  assert.match(mainRead.content, /public_upload/)

  // 2. Recon Worker maps entrypoints, reads files, records long fact detail
  const { intent: reconIntent } = await addIntent(store, { summary: 'Map public & webhook entrypoints' }, 'planner')
  await patchIntent(store, reconIntent.id, { status: 'running' })
  const watermark = capturePlannerWatermark(store.state)

  const reconWorker = new ToolRuntime({ store, service, role: 'worker', intentId: reconIntent.id })
  assert.equal(reconWorker.definitions().some((d) => d.name === 'add_asset'), false)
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
  await reconWorker.execute('finish', { status: 'done', summary: 'Mapped external entrypoints' })

  // 3. Delta prompt surfaces truncated fact detail preview and Worker files_read without Asset noise
  const delta = plannerDeltaPrompt(store.state, watermark, { activeWorkers: 0, queuedWorkers: 0, verifyingCount: 0 })
  assert.match(delta, /FULL_ROUTE_TABLE_HEADER/, 'Planner delta must surface fact.detail preview')
  assert.match(delta, /"detail_truncated": true/)
  assert.match(delta, /app\/routers\/public_upload\.py/, 'Planner delta must surface Worker files_read')
  assert.equal(delta.includes('total_assets'), false)
  assert.equal(delta.includes('untested_entrypoints'), false)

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

  // 5. Legacy asset_added events in historical event logs replay safely without crashing
  await store.append({ type: 'asset_added', payload: { asset: { id: 'asset-legacy', value: 'http://127.0.0.1/old' } } })
  await store.close()
  const reopened = await new TaskStore(path.join(dir, 'store'), store.taskId).open()
  t.after(async () => { await reopened.close() })
  assert.deepEqual(reopened.state.intents[reconIntent.id].filesRead, ['app/main.py', 'app/routers/public_upload.py'])
  assert.equal(reopened.state.assets, undefined)

  const plannerReopened = new ToolRuntime({ store: reopened, service, role: 'planner' })
  const proven = await plannerReopened.execute('prove_goal', {
    goal_id: goal.id,
    evidence_id: ev.id,
    reason: 'All external/unauthenticated entrypoints traced end-to-end.',
  })
  assert.equal(proven.error, undefined)
  assert.equal(proven.status, 'met')
  assert.equal(reopened.state.goalMet, true)
})

test('Worker exposes docker_logs (redacted, read-only), known_false_positives, and enhanced http_request', async (t) => {
  const dir = await mkdtemp(path.join(os.tmpdir(), 'vulfinder-worker-enhancements-'))
  const store = await TaskStore.create(dir, {
    taskId: newId('task'),
    goal: 'Test Worker logs, HTTP enhancements, and FP memory',
    scope: ['127.0.0.1'],
  })
  t.after(async () => {
    await store.close()
    await rm(dir, { recursive: true, force: true, maxRetries: 8, retryDelay: 50 })
  })

  // Mock HTTP server testing redirects, multiple Set-Cookie headers, and binary body_base64
  const receivedBodies = []
  const server = createServer(async (req, res) => {
    const chunks = []
    for await (const chunk of req) chunks.push(chunk)
    const rawBody = Buffer.concat(chunks)
    if (req.url === '/login') {
      res.statusCode = 302
      res.setHeader('Location', '/dashboard')
      res.setHeader('Set-Cookie', ['sid=abc123; HttpOnly', 'csrf=xyz789; Path=/'])
      res.end('redirecting')
      return
    }
    if (req.url === '/dashboard') {
      res.statusCode = 200
      res.setHeader('Set-Cookie', ['visited=1; Path=/'])
      res.end('welcome dashboard')
      return
    }
    if (req.url === '/binary') {
      receivedBodies.push(rawBody)
      res.statusCode = 200
      res.end(`hex:${rawBody.toString('hex')}`)
      return
    }
    res.statusCode = 404
    res.end('not found')
  })
  await new Promise((resolve) => server.listen(0, '127.0.0.1', resolve))
  t.after(() => new Promise((resolve) => server.close(resolve)))
  const baseUrl = `http://127.0.0.1:${server.address().port}`

  const fakeService = {
    config: { httpTimeoutMs: 5000 },
    assertBudget() {},
    async dockerRunner({ argv }) {
      if (argv[1] === 'ps') {
        return {
          code: 0,
          stdout: JSON.stringify({
            ID: 'abcdef123456',
            Names: 'app-web-1',
            Image: 'app:1.0',
            Status: 'Up 1m',
            Ports: '127.0.0.1:8080->8080/tcp',
            Labels: `com.docker.compose.service=web,vulfinder.task=${store.state.taskId}`,
          }) + '\n',
          stderr: '',
        }
      }
      if (argv[1] === 'logs') {
        return {
          code: 0,
          stdout: 'Traceback: ValueError on /api/eval\n',
          stderr: 'OPENAI_API_KEY=sk-secretvalue1234567890\n',
        }
      }
      return { code: 0, stdout: '', stderr: '' }
    },
  }

  const worker = new ToolRuntime({ store, service: fakeService, role: 'worker', intentId: 'intent-1' })
  const workerToolNames = worker.definitions().map((d) => d.name)
  assert.equal(workerToolNames.includes('docker_logs'), true, 'Worker must have read-only docker_logs')
  assert.equal(workerToolNames.includes('docker_exec_inspect'), false, 'Worker must NOT have docker_exec_inspect')

  // 1. Worker reads redacted docker_logs
  const logs = await worker.execute('docker_logs', { container: 'web', tail: 50 })
  assert.equal(logs.error, undefined)
  assert.equal(logs.container, 'app-web-1')
  assert.match(logs.stdout, /ValueError/)
  assert.equal(logs.stderr.includes('sk-secretvalue1234567890'), false, 'docker_logs must redact secrets')
  assert.match(logs.stderr, /<redacted>/)

  // 2. http_request with follow_redirects=false preserves 302 Location and all Set-Cookie headers
  const noRedirect = await worker.execute('http_request', {
    url: `${baseUrl}/login`,
    follow_redirects: false,
  })
  assert.equal(noRedirect.status, 302)
  assert.equal(noRedirect.headers.location, '/dashboard')
  assert.deepEqual(noRedirect.set_cookie, ['sid=abc123; HttpOnly', 'csrf=xyz789; Path=/'])
  assert.equal(noRedirect.redirects, undefined)

  // 3. http_request default follow_redirects=true returns full redirect chain with intermediate Set-Cookie
  const followed = await worker.execute('http_request', { url: `${baseUrl}/login` })
  assert.equal(followed.status, 200)
  assert.equal(followed.body, 'welcome dashboard')
  assert.equal(followed.redirects.length, 1)
  assert.equal(followed.redirects[0].status, 302)
  assert.equal(followed.redirects[0].location, '/dashboard')
  assert.deepEqual(followed.redirects[0].set_cookie, ['sid=abc123; HttpOnly', 'csrf=xyz789; Path=/'])
  assert.deepEqual(followed.set_cookie, ['visited=1; Path=/'])

  // 4. http_request supports binary body_base64 and rejects mutually exclusive body + body_base64
  const binaryBytes = Buffer.from([0xac, 0xed, 0x00, 0x05, 0x73, 0x72])
  const binRes = await worker.execute('http_request', {
    url: `${baseUrl}/binary`,
    method: 'POST',
    body_base64: binaryBytes.toString('base64'),
  })
  assert.equal(binRes.status, 200)
  assert.equal(binRes.body, 'hex:aced00057372')
  assert.deepEqual(receivedBodies[0], binaryBytes)

  const bothErr = await worker.execute('http_request', {
    url: `${baseUrl}/binary`,
    method: 'POST',
    body: 'abc',
    body_base64: binaryBytes.toString('base64'),
  })
  assert.match(bothErr.error ?? '', /either body or body_base64/)

  // 5. workerContext exposes rejected findings as known_false_positives and Target environment containers
  await store.append({
    type: 'environment_updated',
    payload: {
      patch: {
        status: 'ready',
        endpoints: [baseUrl],
        containers: [{ id: 'abcdef123456', name: 'app-web-1', service: 'web', status: 'Up 1m' }],
      },
    },
  })
  const ev = await worker.execute('record_evidence', { summary: 'probe', content: { status: 200 } })
  const fp = await worker.execute('report_finding', {
    title: 'False positive template preview',
    evidence_ids: [ev.id],
    report: { component: 'POST /preview', cwe: 'CWE-1336' },
  })
  const verifier = new ToolRuntime({ store, service: fakeService, role: 'verifier', findingId: fp.id })
  await verifier.execute('submit_verification', {
    verdict: 'rejected',
    exclusion_reason: 'not_exploitable',
    notes: 'Sandbox strictly blocks builtins; confirmed not exploitable.',
  })
  const { intent } = await addIntent(store, { summary: 'Audit remaining public routes' }, 'planner')
  const ctx = workerContext(store.state, store.state.intents[intent.id])
  assert.match(ctx, /known_false_positives/)
  assert.match(ctx, /False positive template preview/)
  assert.match(ctx, /Sandbox strictly blocks builtins/)
  assert.match(ctx, /"name": "app-web-1"/)
})
