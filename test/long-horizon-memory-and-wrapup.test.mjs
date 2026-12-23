import assert from 'node:assert/strict'
import { createServer } from 'node:http'
import { mkdir, mkdtemp, rm, writeFile } from 'node:fs/promises'
import os from 'node:os'
import path from 'node:path'
import test from 'node:test'
import { addEvidence, addFact, addFinding, addGoal, addIntent, graphOverview, patchIntent } from '../src/graph.mjs'
import { createVulfinderHttpHandler } from '../src/http.mjs'
import { FakeModelGateway } from '../src/model.mjs'
import { registerVulfinderTools } from '../src/plugin.mjs'
import { registerRoleTools } from '../src/role-tools.mjs'
import { resolveService } from '../src/registry.mjs'
import { DEFAULT_RUNTIME_POLICY, normalizeRuntimePolicy } from '../src/runtime-policy.mjs'
import { DEFAULT_CONFIG, VulfinderService } from '../src/service.mjs'
import { StorageSettings, storageSettingsFor } from '../src/storage-settings.mjs'
import { TaskStore } from '../src/store.mjs'
import { DshSubagentRuntime } from '../src/subagent.mjs'
import { ToolRuntime } from '../src/tools/runtime.mjs'
import { workerContext } from '../src/worker.mjs'
import { newId } from '../src/util.mjs'

test('anchor_facts stay pinned across >50 facts, dead-end branches fold after 3 rounds, and parent_ids revive cold branches', async (t) => {
  const dir = await mkdtemp(path.join(os.tmpdir(), 'vulfinder-coldgraph-'))
  const store = await TaskStore.create(dir, {
    taskId: newId('task'),
    goal: 'Test anchor pinning, 3-round cold folding, replay, and auto-revival',
    scope: ['127.0.0.1'],
  })
  t.after(async () => {
    await store.close()
    await rm(dir, { recursive: true, force: true, maxRetries: 8, retryDelay: 50 })
  })

  assert.equal(DEFAULT_CONFIG.maxWorkerExploreSteps, 200)
  assert.equal(DEFAULT_CONFIG.workerWrapupGraceMs, 120_000)
  assert.equal(DEFAULT_CONFIG.coldDebounceRounds, 3)

  const ev = await addEvidence(store, { summary: 'recon output' })

  // Round 0/1: Recon intent yields 1 attack_surface anchor fact + 2 dead_end/general facts
  const { intent: reconIntent } = await addIntent(store, { summary: 'Round 1 public route recon' }, 'planner')
  await patchIntent(store, reconIntent.id, { status: 'running' })
  const routeMapFact = await addFact(store, {
    summary: 'Unauthenticated route map: /api/public/upload, /api/webhook',
    detail: 'Complete router table from main.py',
    category: 'attack_surface',
    evidence_ids: [ev.id],
  }, reconIntent.id)
  const staticDeadEnd = await addFact(store, {
    summary: '/static serves immutable assets only',
    category: 'dead_end',
    evidence_ids: [ev.id],
  }, reconIntent.id)
  const healthGeneral = await addFact(store, {
    summary: '/healthz returns static JSON constant',
    category: 'general',
    evidence_ids: [ev.id],
  }, reconIntent.id)
  await patchIntent(store, reconIntent.id, { status: 'done', result: 'Mapped public routes; /static and /healthz closed.' })

  // Round 1: Second intent discovers a gated admin RCE sink (candidate_sink) and a real finding
  await store.append({ type: 'stats_added', payload: { patch: { plannerRounds: 1 } } })
  const { intent: sinkIntent } = await addIntent(store, { summary: 'Audit admin script runner' }, 'planner')
  await patchIntent(store, sinkIntent.id, { status: 'running' })
  const gatedSinkFact = await addFact(store, {
    summary: 'POST /api/admin/eval runs subprocess.Popen behind requireAdminJWT',
    category: 'candidate_sink',
    evidence_ids: [ev.id],
  }, sinkIntent.id)
  await patchIntent(store, sinkIntent.id, { status: 'done', result: 'Found gated RCE sink awaiting auth bypass.' })

  const { intent: findingIntent } = await addIntent(store, { summary: 'Audit webhook signature check' }, 'planner')
  await patchIntent(store, findingIntent.id, { status: 'running' })
  const findingFact = await addFact(store, {
    summary: 'Webhook HMAC check skipped when X-Signature header is empty',
    evidence_ids: [ev.id],
  }, findingIntent.id)
  await addFinding(store, {
    title: 'Unauthenticated webhook HMAC bypass',
    evidence_ids: [ev.id],
    fact_ids: [findingFact.id],
  }, findingIntent.id)
  await patchIntent(store, findingIntent.id, { status: 'done', result: 'Confirmed webhook signature bypass.' })

  // Before 3 rounds elapse (plannerRounds = 2; reconIntent settled at round 0 -> age 2 < 3): nothing folded yet
  await store.append({ type: 'stats_added', payload: { patch: { plannerRounds: 2 } } })
  const earlyView = graphOverview(store.state)
  assert.equal(earlyView.cold_branches, undefined, 'branches settled <3 rounds ago must remain hot')
  assert.equal(earlyView.anchor_facts.length, 2)
  assert.ok(earlyView.facts.some((f) => f.id === staticDeadEnd.id))

  // Flood 55 ordinary facts in later intents and advance plannerRounds to 5
  const { intent: floodIntent } = await addIntent(store, { summary: 'Broad handler sweep' }, 'planner')
  await patchIntent(store, floodIntent.id, { status: 'running' })
  for (let i = 1; i <= 55; i += 1) {
    await addFact(store, {
      summary: `Ordinary check ${i}`,
      evidence_ids: [ev.id],
    }, floodIntent.id)
  }
  await patchIntent(store, floodIntent.id, { status: 'done', result: 'Completed broad sweep' })
  await store.append({ type: 'stats_added', payload: { patch: { plannerRounds: 5 } } })

  // Reopen from disk to ensure settledRound & category survive event replay
  await store.close()
  const reopened = await new TaskStore(dir, store.taskId).open()
  t.after(async () => { await reopened.close() })

  const foldedView = graphOverview(reopened.state)
  // 1. Anchor facts remain permanently pinned despite 55+ newer facts!
  assert.deepEqual(
    foldedView.anchor_facts.map((f) => f.id),
    [routeMapFact.id, gatedSinkFact.id],
    'attack_surface and candidate_sink facts must never be evicted by the 30-fact window',
  )
  // 2. Worker compact index also receives pinned anchor_facts
  const { intent: probeIntent } = await addIntent(reopened, { summary: 'Probe token endpoints' }, 'planner')
  const wCtx = workerContext(reopened.state, reopened.state.intents[probeIntent.id])
  assert.match(wCtx, /"anchor_facts"/)
  assert.ok(wCtx.includes(gatedSinkFact.summary))

  // 3. reconIntent and sinkIntent (settled >=3 rounds ago, no active descendants/findings) folded into cold_branches,
  //    while findingIntent (produced an active finding) stays hot!
  const coldIds = (foldedView.cold_branches ?? []).map((b) => b.intent_id)
  assert.ok(coldIds.includes(reconIntent.id), 'settled dead-end recon branch must fold after >=3 rounds')
  assert.equal(coldIds.includes(findingIntent.id), false, 'branch yielding an active finding must NOT fold as cold')
  assert.equal(foldedView.facts.some((f) => f.id === staticDeadEnd.id), false, 'folded dead-end fact hidden from hot facts')
  assert.equal(foldedView.facts.some((f) => f.id === healthGeneral.id), false, 'folded general fact hidden from hot facts')
  assert.ok(foldedView.facts.some((f) => f.id === findingFact.id), 'fact supporting active finding stays in hot facts')

  // 4. Lossless inspection via node_detail & list_facts still works on folded nodes
  const plannerTools = new ToolRuntime({ store: reopened, service: { config: {}, assertBudget() {} }, role: 'planner' })
  const detailRes = await plannerTools.execute('node_detail', { id: staticDeadEnd.id })
  assert.equal(detailRes.node.category, 'dead_end')
  assert.match(detailRes.node.summary, /immutable assets/)

  const catList = await plannerTools.execute('list_facts', { category: 'candidate_sink' })
  assert.equal(catList.total, 1)
  assert.equal(catList.facts[0].id, gatedSinkFact.id)

  const deadList = await plannerTools.execute('list_facts', { category: 'dead_end' })
  assert.equal(deadList.total, 1)
  assert.equal(deadList.facts[0].folded, true)

  // 5. Auto-revival: referencing a folded fact in a new pending intent's parent_ids immediately revives the branch!
  await addIntent(reopened, {
    summary: 'Re-check /healthz header reflection chain',
    parent_ids: [healthGeneral.id],
  }, 'planner')
  const revivedView = graphOverview(reopened.state)
  const revivedColdIds = (revivedView.cold_branches ?? []).map((b) => b.intent_id)
  assert.equal(revivedColdIds.includes(reconIntent.id), false, 'referencing a cold fact in parent_ids must revive its branch')
})

test('Worker enters wrap-up after exactly 200 tool calls: blocks probing tools and allows write-back + finish', async (t) => {
  const dir = await mkdtemp(path.join(os.tmpdir(), 'vulfinder-wrapup-200-'))
  const repoDir = path.join(dir, 'repo')
  await mkdir(repoDir, { recursive: true })
  await writeFile(path.join(repoDir, 'app.py'), 'print("hello")\n')

  const store = await TaskStore.create(path.join(dir, 'store'), {
    taskId: newId('task'),
    goal: 'Test 200-step Worker wrap-up tool gate',
    taskDir: repoDir,
    scope: ['127.0.0.1'],
  })
  const service = new VulfinderService({
    store,
    runtime: { async run() { return { text: '' } }, async disposeAll() {} },
  })
  t.after(async () => {
    await service.close()
    await rm(dir, { recursive: true, force: true, maxRetries: 8, retryDelay: 50 })
  })

  const { intent } = await addIntent(store, { summary: 'Deep exploration hitting 200 steps' }, 'planner')
  await patchIntent(store, intent.id, { status: 'running' })
  service.beginWorkerRun(intent.id)
  const worker = new ToolRuntime({ store, service, role: 'worker', intentId: intent.id })

  // Steps 1..199 run normally without wrap-up
  for (let step = 1; step <= 199; step += 1) {
    const res = await worker.execute('list_task_dir', { path: '.' })
    assert.equal(res._wrapup_required, undefined)
    assert.equal(service.isWorkerWrappingUp(intent.id), false)
  }

  // Step 200 succeeds AND triggers wrap-up mode
  const step200 = await worker.execute('read_task_file', { path: 'app.py' })
  assert.match(step200.content, /hello/)
  assert.match(step200._wrapup_required ?? '', /200 次工具调用/)
  assert.match(step200._wrapup_required ?? '', /禁探测、只写回/)
  assert.equal(service.isWorkerWrappingUp(intent.id), true)

  // Step 201+: all probing tools are blocked immediately
  for (const [blockedTool, blockedArgs] of [
    ['list_task_dir', { path: '.' }],
    ['read_task_file', { path: 'app.py' }],
    ['grep_task_dir', { pattern: 'hello' }],
    ['run_command', { args: ['node', '-e', 'process.exit(0)'] }],
    ['http_request', { url: 'http://127.0.0.1:1/' }],
    ['docker_logs', { container: 'web' }],
  ]) {
    const blocked = await worker.execute(blockedTool, blockedArgs)
    assert.equal(blocked.wrapup, true, `${blockedTool} must be blocked during wrap-up`)
    assert.match(blocked.error ?? '', /禁探测、只写回/)
  }

  // Write-back & settlement tools remain fully operational during wrap-up
  const pocFile = await worker.execute('write_file', { path: 'poc.py', content: '# salvaged poc\n' })
  assert.ok(pocFile.absolutePath)
  const ev = await worker.execute('record_evidence', { summary: 'Salvaged evidence', content: { route: '/api/eval' } })
  assert.ok(ev.id)
  const salvagedFact = await worker.execute('add_fact', {
    summary: 'Salvaged candidate sink on /api/eval; sub-routes /api/v2/* still need follow-up',
    category: 'candidate_sink',
    evidence_ids: [ev.id],
  })
  assert.equal(salvagedFact.category, 'candidate_sink')
  const settled = await worker.execute('finish', {
    status: 'done',
    summary: 'Persisted candidate sink before 200-step wrap-up deadline; remaining /api/v2/* needs follow-up intent.',
  })
  assert.equal(settled.status, 'done')
  service.endWorkerRun(intent.id)
  assert.equal(store.state.intents[intent.id].status, 'done')
})

test('wrap-up grace timeout aborts only the hung Worker, preserves salvaged facts without pausing or infinite requeue, and wakes Planner', async (t) => {
  const dir = await mkdtemp(path.join(os.tmpdir(), 'vulfinder-wrapup-grace-e2e-'))
  let service
  t.after(async () => {
    if (service) await service.close()
    await rm(dir, { recursive: true, force: true, maxRetries: 8, retryDelay: 50 })
  })

  const agents = new Map()
  let seq = 0
  const subagents = {
    async startActivation(request) {
      seq += 1
      const childId = request.childId ?? `child-${seq}`
      const label = String(request.label ?? '')
      const listeners = new Map()
      const inbox = []
      let cancelled = false
      let cancelResolve = null
      const cancelPromise = new Promise((resolve) => { cancelResolve = resolve })
      const emit = async (ev, payload) => {
        for (const fn of [...(listeners.get(ev) ?? [])]) await fn(payload)
      }
      const agent = {
        id: childId,
        ctx: {
          tools: { restrict() { return () => {} }, register() { return () => {} } },
          systemPrompt: { getSectionOrder() { return 0 }, section() { return () => {} } },
          on(ev, fn) {
            if (!listeners.has(ev)) listeners.set(ev, new Set())
            listeners.get(ev).add(fn)
            return () => listeners.get(ev)?.delete(fn)
          },
        },
        steer(msg) { inbox.push(msg) },
        cancel() {
          cancelled = true
          cancelResolve?.()
        },
        async whenIdle() {},
      }
      agents.set(childId, agent)

      const role = label === 'vulfinder-planner' ? 'planner' : 'worker'
      const roleTools = new Map()
      registerRoleTools({
        tools: { register(def) { roleTools.set(def.name, def); return () => {} } },
        role,
        getSubagents: () => subagents,
      })

      const resultPromise = (async () => {
        await new Promise((resolve) => setTimeout(resolve, 5))
        let prompt = request.prompt?.[0]?.text ?? ''
        const taskId = /TASK_ID: (\S+)/.exec(prompt)?.[1]
        const svc = resolveService(taskId)

        if (role === 'planner') {
          let round = 0
          while (true) {
            round += 1
            if (round === 1) {
              await roleTools.get('add_intent').execute({
                task_id: taskId,
                intents: [{ summary: 'Heavy Worker that hangs in wrap-up after salvaging 1 fact' }],
              }, { agent })
            } else {
              const intents = Object.values(svc.store.state.intents)
              const heavy = intents[0]
              assert.equal(heavy.status, 'done', 'hung Worker with salvaged fact must settle as done, NOT pending')
              assert.equal(heavy.settledBy, 'wrapup_timeout')
              const facts = Object.values(svc.store.state.facts)
              assert.equal(facts.length, 1)
              await roleTools.get('prove_goal').execute({
                task_id: taskId,
                goal_id: svc.store.state.goals[0].id,
                evidence_id: facts[0].id,
                reason: 'Salvaged fact preserved across wrap-up grace timeout',
              }, { agent })
            }
            if (inbox.length === 0) await emit('agent/turn-stopping', { turn: round, signal: request.signal })
            if (inbox.length === 0) break
            prompt = inbox.shift().content[0].text
          }
          agents.delete(childId)
          return { text: 'planner done', stopReason: 'completed' }
        }

        // Worker: hit 3-step test exploration cap, salvage 1 fact during wrap-up, then hang until grace timer fires
        const intentId = /INTENT_ID: (\S+)/.exec(prompt)?.[1]
        for (let i = 0; i < 3; i += 1) {
          await roleTools.get('get_intent').execute({ task_id: taskId, intent_id: intentId }, { agent })
        }
        assert.equal(svc.isWorkerWrappingUp(intentId), true)
        await roleTools.get('add_fact').execute({
          task_id: taskId,
          intent_id: intentId,
          summary: 'Salvaged partial route table before grace deadline',
          category: 'attack_surface',
        }, { agent })
        // Simulate hung Worker that never calls finish
        await cancelPromise
        assert.equal(cancelled, true)
        agents.delete(childId)
        return { text: '', stopReason: 'cancelled' }
      })()

      return {
        childId,
        result: resultPromise,
        dispose: async () => {
          cancelled = true
          cancelResolve?.()
          agents.delete(childId)
        },
      }
    },
  }

  const runtime = new DshSubagentRuntime({
    subagents,
    parent: { id: 'main' },
    agents,
    roleBinding: true,
  })

  service = await VulfinderService.start({
    dir,
    goal: 'Verify wrap-up grace timeout salvages facts and keeps task running',
    scope: ['127.0.0.1'],
    runtime,
    config: {
      maxWorkers: 1,
      maxWorkerExploreSteps: 3,
      workerWrapupGraceMs: 80,
    },
  })

  await service.store.waitFor((s) => s.status === 'done', { timeoutMs: 5000 })
  await service.waitForIdle()
  assert.equal(service.store.state.goalMet, true)
  assert.ok(service.store.state.milestones.some((m) => m.name === 'worker_wrapup_started'))
})

test('runtimePolicy persists in console-settings.json, updates tasks via /api/runtime-policy, and applies to new Main tasks', async (t) => {
  const root = await mkdtemp(path.join(os.tmpdir(), 'vulfinder-runtime-policy-'))
  t.after(() => rm(root, { recursive: true, force: true, maxRetries: 8, retryDelay: 50 }))

  assert.deepEqual(normalizeRuntimePolicy(), DEFAULT_RUNTIME_POLICY)
  assert.deepEqual(normalizeRuntimePolicy({
    maxWorkerExploreSteps: null,
    workerWrapupGraceSeconds: 90,
    coldDebounceRounds: null,
  }), {
    maxWorkerExploreSteps: null,
    workerWrapupGraceSeconds: 90,
    coldDebounceRounds: null,
  })
  for (const invalid of [
    { maxWorkerExploreSteps: 0 },
    { maxWorkerExploreSteps: -5 },
    { maxWorkerExploreSteps: 1.5 },
    { workerWrapupGraceSeconds: 4 },
    { workerWrapupGraceSeconds: 3601 },
    { workerWrapupGraceSeconds: null },
    { coldDebounceRounds: 0 },
    { coldDebounceRounds: 101 },
    'invalid',
  ]) {
    assert.throws(() => normalizeRuntimePolicy(invalid))
  }

  // 1. StorageSettings persistence & survival across other setting saves
  const settings = storageSettingsFor(root)
  assert.deepEqual((await settings.get()).defaultRuntimePolicy, {
    maxWorkerExploreSteps: 200,
    workerWrapupGraceSeconds: 120,
    coldDebounceRounds: 3,
  })
  const customPolicy = {
    maxWorkerExploreSteps: 150,
    workerWrapupGraceSeconds: 180,
    coldDebounceRounds: 5,
  }
  await settings.saveDefaultRuntimePolicy(customPolicy)
  await settings.saveDefaultWorkerLimit(4)
  await settings.saveDefaultVerifyMinScore(6.0)
  await settings.saveDefaultRoleModels({ planner: 'deepseek/deepseek-reasoner' })
  assert.deepEqual((await new StorageSettings(root).get()).defaultRuntimePolicy, customPolicy)

  // 2. HTTP /api/runtime-policy updates defaults & paused task without resuming it, and coldDebounceRounds=null disables folding
  const store = await TaskStore.create(root, { taskId: 'task-policy-http', goal: 'Test runtime policy HTTP' })
  const ev = await addEvidence(store, { summary: 'ev' })
  const { intent } = await addIntent(store, { summary: 'Old settled branch' }, 'planner')
  await patchIntent(store, intent.id, { status: 'done', result: 'Nothing found' })
  await addFact(store, { summary: 'Old general fact', evidence_ids: [ev.id] }, intent.id)
  await store.append({ type: 'stats_added', payload: { patch: { plannerRounds: 6 } } })
  assert.equal((graphOverview(store.state).cold_branches ?? []).length, 1, 'folds by default at 3 rounds')
  await store.patchTask({ status: 'paused' })
  await store.close()

  const server = createServer(createVulfinderHttpHandler({ dir: root }))
  await new Promise((resolve) => server.listen(0, '127.0.0.1', resolve))
  t.after(() => new Promise((resolve) => server.close(resolve)))
  const base = `http://127.0.0.1:${server.address().port}/vulfinder/api`

  const badRes = await fetch(`${base}/runtime-policy`, {
    method: 'POST',
    headers: { 'content-type': 'application/json' },
    body: JSON.stringify({ taskId: store.taskId, runtimePolicy: { maxWorkerExploreSteps: 0 }, saveDefault: true }),
  })
  assert.equal(badRes.status, 400)

  const nextPolicy = {
    maxWorkerExploreSteps: null,
    workerWrapupGraceSeconds: 90,
    coldDebounceRounds: null,
  }
  const okRes = await fetch(`${base}/runtime-policy`, {
    method: 'POST',
    headers: { 'content-type': 'application/json' },
    body: JSON.stringify({ taskId: store.taskId, runtimePolicy: nextPolicy, saveDefault: true }),
  })
  assert.equal(okRes.status, 200)
  const okBody = await okRes.json()
  assert.deepEqual(okBody.runtimePolicy, nextPolicy)
  assert.deepEqual(okBody.defaultRuntimePolicy, nextPolicy)
  assert.equal(okBody.appliedToTask, true)

  const stateRes = await (await fetch(`${base}/state?taskId=${store.taskId}`)).json()
  assert.deepEqual(stateRes.runtimePolicy, nextPolicy)
  assert.equal(stateRes.status, 'paused')

  const reopened = await new TaskStore(root, store.taskId).open()
  assert.equal(graphOverview(reopened.state).cold_branches, undefined, 'coldDebounceRounds=null disables cold folding')
  await reopened.close()

  // 3. New tasks started via vulfinder_start inherit defaultRuntimePolicy
  const tools = new Map()
  const dispose = registerVulfinderTools({
    dir: root,
    tools: { register(tool) { tools.set(tool.name, tool); return () => {} } },
    gatewayFactory: () => new FakeModelGateway(() => { throw new Error('fixture unavailable') }),
  })
  t.after(dispose)
  const started = await tools.get('vulfinder_start').execute({ goal: 'Inherit policy', scope: ['127.0.0.1'] }, {})
  const liveSvc = resolveService(started.taskId)
  t.after(async () => { await liveSvc.close() })
  assert.deepEqual(liveSvc.runtimePolicy, nextPolicy)
  assert.equal(liveSvc.maxWorkerExploreSteps, null)
  assert.equal(liveSvc.workerWrapupGraceMs, 90_000)
  assert.equal(liveSvc.coldDebounceRounds, null)
})
