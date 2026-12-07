import assert from 'node:assert/strict'
import { mkdir, mkdtemp, readFile, rm, writeFile } from 'node:fs/promises'
import os from 'node:os'
import path from 'node:path'
import test from 'node:test'
import { fileURLToPath } from 'node:url'
import { addEvidence, addFact, addFinding, addGoal, addIntent, graphOverview } from '../src/graph.mjs'
import { reportPath } from '../src/finding-reports.mjs'
import { attachRoleChildAgent } from '../src/plugin.mjs'
import { registerRoleTools } from '../src/role-tools.mjs'
import { registerService, unregisterService } from '../src/registry.mjs'
import { VulfinderService } from '../src/service.mjs'
import { TaskStore } from '../src/store.mjs'
import { DshSubagentRuntime, FakeSubagentRuntime } from '../src/subagent.mjs'
import { ToolRuntime } from '../src/tools/runtime.mjs'
import { workerAgentPrompt } from '../src/worker.mjs'
import { newId } from '../src/util.mjs'
import { workerReport } from './helpers/finding-report.mjs'

const rootDir = path.dirname(path.dirname(fileURLToPath(import.meta.url)))

test('Planner working memory persists across rounds and compactIntent retains Worker result', async (t) => {
  const dir = await mkdtemp(path.join(os.tmpdir(), 'vulfinder-memory-'))
  const prompts = []
  let round = 0
  let service
  t.after(async () => {
    if (service) await service.close()
    await rm(dir, { recursive: true, force: true, maxRetries: 8, retryDelay: 50 })
  })
  const runtime = new FakeSubagentRuntime({
    handlers: {
      async planner({ prompt }) {
        round += 1
        prompts.push(prompt)
        const tools = new ToolRuntime({ store: service.store, service, role: 'planner' })
        if (round === 1) {
          await tools.execute('update_notes', { notes: 'Hypothesis A: check auth middleware bypass next.' })
          await tools.execute('add_intent', {
            intents: [{ summary: 'Check auth middleware response', priority: 9 }],
          })
          return { text: 'Round 1 dispatched auth check and saved Hypothesis A.' }
        }
        const evidence = Object.values(service.store.state.evidence)[0]
        await tools.execute('prove_goal', {
          goal_id: service.store.state.goals[0].id,
          evidence_id: evidence.id,
          reason: 'Worker completed and Planner observed result and working memory.',
        })
        return { text: 'Goal proved on round 2.' }
      },
      async worker({ prompt }) {
        const intent = Object.values(service.store.state.intents).find((item) => item.status === 'running')
        assert.ok(intent)
        const tools = new ToolRuntime({ store: service.store, service, role: 'worker', intentId: intent.id })
        await tools.execute('record_evidence', { summary: 'auth probe', content: { status: 403 } })
        await tools.execute('finish', { status: 'done', summary: 'Observed strict 403 on /admin; pivot to token endpoint.' })
        return { text: 'done' }
      },
    },
  })
  service = await VulfinderService.start({
    dir,
    goal: 'Verify planner memory and auto-dispatch',
    scope: ['127.0.0.1'],
    runtime,
    config: { maxWorkers: 2, maxPlannerRounds: 4, maxSeconds: 20 },
  })

  await service.store.waitFor((state) => state.status === 'done', { timeoutMs: 5000 })
  assert.equal(round, 2)
  assert.match(prompts[1], /Hypothesis A: check auth middleware bypass next\./)
  assert.match(prompts[1], /Round 1 dispatched auth check and saved Hypothesis A\./)
  assert.match(prompts[1], /Observed strict 403 on \/admin; pivot to token endpoint\./)
  const overview = graphOverview(service.store.state)
  assert.equal(overview.recent_done[0].result, 'Observed strict 403 on /admin; pivot to token endpoint.')
  assert.equal(overview.evidence[0].path, Object.values(service.store.state.evidence)[0].path)
})

test('add_intent automatically queues runnable Workers under Planner parent and spawn_worker is idempotent', async (t) => {
  const dir = await mkdtemp(path.join(os.tmpdir(), 'vulfinder-autoenqueue-'))
  const taskId = newId('task')
  const store = await TaskStore.create(dir, { taskId, goal: 'Auto-enqueue test', scope: ['127.0.0.1'] })
  await addGoal(store, 'Auto-enqueue test')
  const gates = []
  const subagents = {
    startActivation(request) {
      const result = new Promise((resolve) => gates.push({ request, resolve }))
      return { childId: `child-${gates.length}`, name: 'worker', result, dispose() {} }
    },
  }
  const service = new VulfinderService({
    store,
    runtime: { async run() { return { text: '' } }, async disposeAll() {} },
    config: { maxWorkers: 2 },
  })
  registerService(service)
  const registered = []
  const dispose = registerRoleTools({
    tools: { register(def) { registered.push(def); return () => {} } },
    role: 'planner',
    getSubagents: () => subagents,
    workerPreset: 'vulfinder-worker',
  })
  t.after(async () => {
    await dispose()
    unregisterService(service)
    await service.close()
    await rm(dir, { recursive: true, force: true })
  })

  const parent = { id: 'planner-agent' }
  const addIntentTool = registered.find((tool) => tool.name === 'add_intent')
  const spawnTool = registered.find((tool) => tool.name === 'spawn_worker')
  const added = await addIntentTool.execute(
    { task_id: taskId, intents: [{ summary: 'Inspect endpoint A' }] },
    { agent: parent, signal: null },
  )
  assert.equal(added.intents.length, 1)
  assert.equal(added.queued.length, 1)
  assert.equal(added.queued[0].queued, false)
  assert.equal(service.status().workers.active, 1)

  // Calling spawn_worker again on the same intent is idempotent (no crash).
  const dup = await spawnTool.execute(
    { task_id: taskId, intent_id: added.intents[0].id },
    { agent: parent, signal: null },
  )
  assert.equal(dup.alreadyQueued, true)

  for (let i = 0; i < 50 && gates.length < 1; i += 1) await new Promise((r) => setTimeout(r, 10))
  assert.equal(gates.length, 1)
  assert.equal(gates[0].request.parent, parent)
  assert.equal(gates[0].request.agentPreset, 'vulfinder-worker')
  gates[0].resolve({ text: 'done' })
  await service.waitForWorkerDrain()
})

test('orchestrator wakes incrementally when a fast Worker finishes or a hint arrives without waiting for slow Workers', async (t) => {
  const dir = await mkdtemp(path.join(os.tmpdir(), 'vulfinder-incremental-'))
  let slowRelease
  let plannerRound = 0
  let secondRoundSawSlowStillRunning = false
  let service
  t.after(async () => {
    if (service) await service.close()
    await rm(dir, { recursive: true, force: true, maxRetries: 8, retryDelay: 50 })
  })

  const runtime = new FakeSubagentRuntime({
    handlers: {
      async planner() {
        plannerRound += 1
        const tools = new ToolRuntime({ store: service.store, service, role: 'planner' })
        if (plannerRound === 1) {
          await tools.execute('add_intent', {
            intents: [
              { summary: 'fast-branch', priority: 9 },
              { summary: 'slow-branch', priority: 8 },
            ],
          })
          return { text: 'launched fast and slow branches' }
        }
        const intents = Object.values(service.store.state.intents)
        const slow = intents.find((i) => i.summary === 'slow-branch')
        if (slow?.status === 'running') secondRoundSawSlowStillRunning = true
        slowRelease?.()
        const evidence = Object.values(service.store.state.evidence)[0]
        if (evidence) {
          await tools.execute('prove_goal', {
            goal_id: service.store.state.goals[0].id,
            evidence_id: evidence.id,
            reason: 'reacted immediately to fast branch',
          })
        }
        return { text: 'reacted incrementally' }
      },
      async worker({ prompt }) {
        const intentId = /INTENT_ID: (\S+)/.exec(prompt)?.[1]
        const intent = service.store.state.intents[intentId]
        const tools = new ToolRuntime({ store: service.store, service, role: 'worker', intentId })
        if (intent.summary === 'slow-branch') {
          await new Promise((resolve) => { slowRelease = resolve })
        } else {
          await tools.execute('record_evidence', { summary: 'fast lead', content: { hit: true } })
        }
        await tools.execute('finish', { status: 'done', summary: `${intent.summary} settled` })
        return { text: 'worker done' }
      },
    },
  })

  service = await VulfinderService.start({
    dir,
    goal: 'Incremental planner wakeup',
    scope: ['127.0.0.1'],
    runtime,
    config: { maxWorkers: 2, maxPlannerRounds: 5, maxSeconds: 20 },
  })

  await service.store.waitFor((state) => state.status === 'done', { timeoutMs: 5000 })
  assert.equal(secondRoundSawSlowStillRunning, true, 'Planner round 2 must wake before slow-branch drains')
})

test('Worker can list, slice-read, and grep task_dir safely and sees taskDir in prompt and get_intent', async (t) => {
  const dir = await mkdtemp(path.join(os.tmpdir(), 'vulfinder-worker-taskdir-'))
  const taskDir = path.join(dir, 'repo')
  await mkdir(path.join(taskDir, 'src'), { recursive: true })
  await mkdir(path.join(taskDir, 'node_modules', 'pkg'), { recursive: true })
  await writeFile(path.join(taskDir, 'src', 'auth.js'), 'line1\nfunction verifyToken(t) {\n  return t === "secret"\n}\nline5\n')
  await writeFile(path.join(taskDir, 'node_modules', 'pkg', 'ignored.js'), 'verifyToken ignored\n')
  await writeFile(path.join(dir, 'outside.txt'), 'verifyToken outside\n')
  const store = await TaskStore.create(path.join(dir, 'store'), {
    taskId: newId('task'),
    goal: 'Audit local source code',
    taskDir,
    scope: ['127.0.0.1'],
  })
  const { intent } = await addIntent(store, { summary: 'Audit auth.js' }, 'planner')
  t.after(async () => {
    await store.close()
    await rm(dir, { recursive: true, force: true })
  })

  const prompt = await workerAgentPrompt(store.state, intent)
  assert.ok(prompt.includes(taskDir))

  const runtime = new ToolRuntime({ store, service: { config: {}, assertBudget() {} }, role: 'worker', intentId: intent.id })
  const info = await runtime.execute('get_intent', {})
  assert.equal(info.task.taskDir, taskDir)

  const list = await runtime.execute('list_task_dir', { path: 'src' })
  assert.deepEqual(list.entries.map((e) => e.name), ['auth.js'])

  const slice = await runtime.execute('read_task_file', { path: 'src/auth.js', start_line: 2, end_line: 4 })
  assert.equal(slice.start_line, 2)
  assert.equal(slice.end_line, 4)
  assert.equal(slice.total_lines, 6)
  assert.match(slice.content, /function verifyToken/)
  assert.doesNotMatch(slice.content, /line1/)

  const grep = await runtime.execute('grep_task_dir', { pattern: 'verifyToken' })
  assert.equal(grep.matches.length, 1)
  assert.equal(grep.matches[0].file, 'src/auth.js')
  assert.equal(grep.matches[0].line, 2)

  const escaped = await runtime.execute('grep_task_dir', { pattern: 'outside', path: '..' })
  assert.match(escaped.error, /escapes task_dir/)
})

test('lightweight report_finding deduplicates findings and Verifier upgrades draft to verified CVE report without overwriting human edits', async (t) => {
  const dir = await mkdtemp(path.join(os.tmpdir(), 'vulfinder-verify-'))
  const store = await TaskStore.create(dir, { taskId: newId('task'), goal: 'Verify finding lifecycle', scope: ['127.0.0.1'] })
  t.after(async () => {
    await store.close()
    await rm(dir, { recursive: true, force: true })
  })

  const worker = new ToolRuntime({ store, service: { config: {}, assertBudget() {} }, role: 'worker', intentId: 'intent-1' })
  const ev1 = await worker.execute('record_evidence', { summary: 'initial probe', content: { status: 200 } })
  const ev2 = await worker.execute('record_evidence', { summary: 'second worker probe', content: { status: 200, leaked: true } })
  const fact1 = await addFact(store, { summary: 'IDOR observed on /api/order/2', evidence_ids: [ev1.id] }, 'intent-1')

  // Discovery Worker omits report_markdown -> succeeds with draft report
  const first = await worker.execute('report_finding', {
    title: 'IDOR in /api/order/:id',
    severity: 'high',
    evidence_ids: [ev1.id],
    fact_ids: [fact1.id],
    repro: 'GET /api/order/2 with user A token returns user B order.',
    report: { component: 'GET /api/order/:id', cwe: 'CWE-639' },
  })
  assert.equal(first.error, undefined)
  assert.equal(first.deduped, false)
  assert.equal(first.status, 'suspected')
  assert.equal(first.reportArtifact.origin, 'draft')
  assert.equal(first.reportArtifact.verificationStatus, 'unverified')

  // Duplicate finding from another Worker merges into existing finding
  const dup = await worker.execute('report_finding', {
    title: '  idor in /api/order/:id  ',
    evidence_ids: [ev2.id],
  })
  assert.equal(dup.deduped, true)
  assert.equal(dup.id, first.id)
  assert.equal(Object.keys(store.state.findings).length, 1)
  assert.deepEqual(store.state.findings[first.id].evidenceIds, [ev1.id, ev2.id])

  // Independent Verifier reproduces and upgrades the draft report to verified CVE report
  const verifier = new ToolRuntime({ store, service: { config: {}, assertBudget() {} }, role: 'verifier', findingId: first.id })
  const ev3 = await verifier.execute('record_evidence', { summary: 'independent repro', content: { leakedUserB: true } })
  const verifiedMarkdown = workerReport({
    title: 'Verified IDOR in /api/order/:id',
    cwe: 'CWE-639',
    status: 'Independently verified',
    evidence: `${ev3.id} ${ev3.sha256}`,
  })
  const verified = await verifier.execute('submit_verification', {
    verdict: 'verified',
    cvss_vector: 'CVSS:3.1/AV:N/AC:L/PR:L/UI:N/S:U/C:H/I:N/A:N',
    notes: 'Independently reproduced cross-user order read.',
    evidence_ids: [ev3.id],
    repro: 'Verified curl repro against /api/order/2',
    report_markdown: verifiedMarkdown,
  })
  assert.equal(verified.error, undefined)
  assert.equal(verified.status, 'confirmed')
  assert.equal(verified.verification.status, 'verified')
  assert.equal(verified.reportArtifact.origin, 'verifier')
  const fileText = await readFile(path.join(store.dir, reportPath(first.id)), 'utf8')
  assert.match(fileText, /Verified IDOR in \/api\/order\/:id/)

  // Second finding: human edits draft before Verifier runs -> human edit is preserved
  const second = await worker.execute('report_finding', {
    title: 'False positive candidate',
    evidence_ids: [ev1.id],
  })
  const secondPath = path.join(store.dir, reportPath(second.id))
  await writeFile(secondPath, 'Human reviewed note — do not overwrite')
  const verifier2 = new ToolRuntime({ store, service: { config: {}, assertBudget() {} }, role: 'verifier', findingId: second.id })
  const rejected = await verifier2.execute('submit_verification', {
    verdict: 'rejected',
    notes: 'Endpoint requires admin role; not exploitable.',
  })
  assert.equal(rejected.status, 'rejected')
  assert.equal(rejected.verification.status, 'rejected')
  assert.equal(await readFile(secondPath, 'utf8'), 'Human reviewed note — do not overwrite')
})

test('role children bind dynamically via agent/created without exposing internal presets in cordis.patch.yml', async () => {
  const yml = await readFile(path.join(rootDir, 'cordis.patch.yml'), 'utf8')
  const start = yml.indexOf('- id: preset-vulfinder')
  assert.notEqual(start, -1, 'missing preset-vulfinder')
  const slice = yml.slice(start)
  assert.match(slice, /@deepseek-ai\/dsh-compaction-basic/, 'parent preset should mount compaction-basic for inheritance')
  assert.match(slice, /@deepseek-ai\/dsh-compaction-tool-result-pruner/, 'parent preset should mount tool-result-pruner for inheritance')
  for (const hidden of ['vulfinder-planner', 'vulfinder-worker', 'vulfinder-verifier']) {
    assert.equal(yml.includes(`id: ${hidden}`), false, `${hidden} must not be declared as a public preset`)
  }

  // Verify dynamic role binding on agent/created masks inherited tools, registers scoped role tools, and overrides persona
  const requests = []
  const restrictions = []
  const registeredTools = []
  const promptSections = []
  const subagents = {
    async startActivation(request) {
      requests.push(request)
      assert.ok(request.childId, 'roleBinding must reserve childId')
      assert.equal(request.agentPreset, undefined, 'roleBinding must not require a public agentPreset')
      const bound = attachRoleChildAgent({
        id: request.childId,
        ctx: {
          tools: {
            restrict(filter) { restrictions.push(filter); return () => {} },
            register(def) { registeredTools.push(def); return () => {} },
          },
          systemPrompt: {
            getSectionOrder() { return 0 },
            section(sec) { promptSections.push(sec); return () => {} },
          },
        },
      })
      assert.equal(bound, true)
      return { childId: request.childId, name: request.label, result: Promise.resolve({ text: 'ok' }), async dispose() {} }
    },
  }
  const rt = new DshSubagentRuntime({ subagents, parent: { id: 'main' }, roleBinding: true })
  await rt.run({ role: 'worker', prompt: 'run check', signal: new AbortController().signal })
  assert.equal(requests.length, 1)
  assert.deepEqual(restrictions, [{ allow: [] }])
  assert.ok(registeredTools.some((t) => t.name === 'run_command'))
  assert.ok(registeredTools.some((t) => t.name === 'grep_task_dir'))
  assert.equal(registeredTools.some((t) => t.name === 'add_intent'), false)
  assert.equal(promptSections[0]?.name, 'deployment:persona-prefix')
  assert.match(promptSections[0]?.text ?? '', /Vulfinder Worker/)

  const workerDefs = []
  const disposeWorker = registerRoleTools({
    tools: { register(def) { workerDefs.push(def); return () => {} } },
    role: 'worker',
  })
  const verifierDefs = []
  const disposeVerifier = registerRoleTools({
    tools: { register(def) { verifierDefs.push(def); return () => {} } },
    role: 'verifier',
  })
  try {
    assert.ok(workerDefs.every((def) => def.signal === true), 'all role tools must request signal propagation')
    const runCmd = workerDefs.find((def) => def.name === 'run_command')
    assert.ok(runCmd.timeoutMs >= 120_000, 'run_command host timeout must allow up to 120s')
    assert.ok(workerDefs.some((def) => def.name === 'grep_task_dir'))
    assert.ok(verifierDefs.some((def) => def.name === 'submit_verification'))
    assert.ok(verifierDefs.every((def) => def.parameters.required.includes('finding_id')))
  } finally {
    await disposeWorker()
    await disposeVerifier()
  }
})
