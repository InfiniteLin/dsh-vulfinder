import assert from 'node:assert/strict'
import { createServer } from 'node:http'
import { mkdtemp, readFile, rm } from 'node:fs/promises'
import os from 'node:os'
import path from 'node:path'
import test from 'node:test'
import { addEvidence, addFact, addFinding, addGoal, addIntent, proveGoal } from '../src/graph.mjs'
import { createVulfinderHttpHandler } from '../src/http.mjs'
import { registerService, unregisterService } from '../src/registry.mjs'
import { VulfinderService } from '../src/service.mjs'
import { TaskStore } from '../src/store.mjs'
import { DshSubagentRuntime } from '../src/subagent.mjs'
import { ToolRuntime } from '../src/tools/runtime.mjs'
import { newId } from '../src/util.mjs'
import { workerReport } from './helpers/finding-report.mjs'

test('DSH subagent path nudges missing finish, records usage, and forwards model', async (t) => {
  const dir = await mkdtemp(path.join(os.tmpdir(), 'vulfinder-parity-'))
  let service
  t.after(async () => {
    if (service) await service.close()
    await rm(dir, { recursive: true, force: true, maxRetries: 8, retryDelay: 50 })
  })

  const agents = new Map()
  const startRequests = []
  let seq = 0
  let workerSteeredCount = 0

  const subagents = {
    async startActivation(request) {
      startRequests.push(request)
      seq += 1
      const childId = `child-${seq}`
      const listeners = new Map()
      const inbox = []
      const emit = async (event, payload) => {
        for (const fn of [...(listeners.get(event) ?? [])]) await fn(payload)
      }
      const agent = {
        id: childId,
        ctx: {
          on(event, fn) {
            if (!listeners.has(event)) listeners.set(event, new Set())
            listeners.get(event).add(fn)
            return () => listeners.get(event)?.delete(fn)
          },
        },
        steer(message) {
          inbox.push(message)
        },
        cancel() {},
        async whenIdle() {},
      }
      agents.set(childId, agent)

      const resultPromise = (async () => {
        await new Promise((resolve) => setTimeout(resolve, 10))
        const prompt = request.prompt?.[0]?.text ?? ''
        const taskId = /TASK_ID: (\S+)/.exec(prompt)?.[1]
        const svc = resolveServiceSafe(service, taskId)
        if (request.agentPreset === 'vulfinder-planner') {
          const tools = new ToolRuntime({ store: svc.store, service: svc, role: 'planner' })
          await emit('agent/assistant-stream', { frame: { type: 'start' } })
          await emit('agent/assistant-stream', { frame: { type: 'chunk', chunk: { type: 'usage', usage: { inputTokens: 120, outputTokens: 30 } } } })
          await emit('agent/assistant-stream', { frame: { type: 'end', outcome: { kind: 'committed' } } })
          if (Object.keys(svc.store.state.intents).length === 0) {
            await tools.execute('add_intent', { intents: [{ summary: 'Run probe then forget finish first time' }] })
          } else {
            const ev = Object.values(svc.store.state.evidence)[0]
            await tools.execute('prove_goal', { goal_id: svc.store.state.goals[0].id, evidence_id: ev.id, reason: 'done' })
          }
          agents.delete(childId)
          return { text: 'planner step done' }
        }
        // Worker: step 1 records evidence, forgets finish -> receives steer nudge -> step 2 calls finish!
        const intentId = /INTENT_ID: (\S+)/.exec(prompt)?.[1]
        const tools = new ToolRuntime({ store: svc.store, service: svc, role: 'worker', intentId })
        await emit('agent/assistant-stream', { frame: { type: 'start' } })
        await tools.execute('record_evidence', { summary: 'worker observation', content: { ok: true } })
        await emit('agent/assistant-stream', { frame: { type: 'chunk', chunk: { type: 'usage', usage: { inputTokens: 80, outputTokens: 20 } } } })
        await emit('agent/assistant-stream', { frame: { type: 'end', outcome: { kind: 'committed' } } })

        // First attempt to close turn without calling finish -> should trigger nudge via agent/turn-stopping!
        await emit('agent/turn-stopping', { turn: 1, signal: request.signal })
        if (inbox.length > 0) {
          workerSteeredCount += 1
          assert.match(inbox.shift().content[0].text, /finish/)
          await tools.execute('finish', { status: 'done', summary: 'Settled after protocol nudge' })
        }
        agents.delete(childId)
        return { text: 'worker done' }
      })()

      return { childId, name: request.label, result: resultPromise, async dispose() {} }
    },
  }

  const runtime = new DshSubagentRuntime({
    subagents,
    parent: { id: 'main' },
    agents,
    presets: { planner: 'vulfinder-planner', worker: 'vulfinder-worker' },
  })
  service = await VulfinderService.start({
    dir,
    goal: 'Test DSH parity',
    scope: ['127.0.0.1'],
    model: 'deepseek/deepseek-reasoner',
    runtime,
    config: { maxWorkers: 1, maxPlannerRounds: 5, maxSeconds: 20 },
  })

  await service.store.waitFor((state) => state.status === 'done', { timeoutMs: 5000 })
  await service.waitForIdle()

  assert.equal(workerSteeredCount, 1, 'Worker missing finish must receive a steer nudge instead of failing immediately')
  const intent = Object.values(service.store.state.intents)[0]
  assert.equal(intent.status, 'done')
  assert.equal(intent.result, 'Settled after protocol nudge')

  assert.ok(startRequests.every((req) => req.agentOptions?.provider === 'deepseek' && req.agentOptions?.model === 'deepseek-reasoner'))
  assert.ok(service.store.state.usage.calls >= 2, 'DSH subagent model calls must be tracked in state.usage')
  assert.ok(service.store.state.usage.inputTokens >= 200)
  assert.ok(service.store.state.usage.outputTokens >= 50)

})

function resolveServiceSafe(service, taskId) {
  return service?.store?.taskId === taskId ? service : null
}

test('resume clears pause notification dedup keys so repeated pauses still wake Main', async (t) => {
  const dir = await mkdtemp(path.join(os.tmpdir(), 'vulfinder-renotify-'))
  const store = await TaskStore.create(dir, { taskId: 'task-renotify', goal: 'Repeated pause notify' })
  const delivered = []
  const service = new VulfinderService({
    store,
    runtime: { async run() { return { text: '' } }, async disposeAll() {} },
    mainAgent: { followup(msg) { delivered.push(msg) } },
    config: { maxSeconds: 60 },
  })
  t.after(async () => {
    await service.close()
    await rm(dir, { recursive: true, force: true })
  })

  await service.fail('paused_budget', 'first budget hit')
  assert.equal(delivered.length, 1)
  // Duplicate before resume is still deduplicated
  await service.fail('paused_budget', 'duplicate before resume')
  assert.equal(delivered.length, 1)

  // Resume clears the pause key, so a second budget pause notifies Main again
  await service.resume()
  await service.fail('paused_budget', 'second budget hit')
  assert.equal(delivered.length, 2)
})

test('state.edges are populated, state.json omits heavy reportMarkdown while preserving recovery, and /api/config enforces Origin and Content-Type', async (t) => {
  const dir = await mkdtemp(path.join(os.tmpdir(), 'vulfinder-store-http-'))
  t.after(() => rm(dir, { recursive: true, force: true }))
  const store = await TaskStore.create(dir, { taskId: 'task-edges', goal: 'Verify edges and lean snapshot', scope: ['127.0.0.1'] })
  const goal = await addGoal(store, 'Verify edges and lean snapshot')
  const { intent: i1 } = await addIntent(store, { summary: 'Initial intent' }, 'planner')
  const ev = await addEvidence(store, { summary: 'Proof artifact', path: 'artifacts/evidence/test.json', intentId: i1.id })
  const fact = await addFact(store, { summary: 'Observed weakness', evidence_ids: [ev.id] }, i1.id)
  const { intent: i2 } = await addIntent(store, { summary: 'Follow-up intent', parent_ids: [fact.id] }, 'planner')
  const finding = await addFinding(store, {
    title: 'Lean snapshot finding',
    evidence_ids: [ev.id],
    fact_ids: [fact.id],
    report_markdown: workerReport({ title: 'UNIQUE_MARKDOWN_MARKER_999' }),
  }, i1.id)
  await proveGoal(store, { goalId: goal.id, evidenceId: finding.id, reason: 'Verified' })
  await store.close()

  // Verify causal edges
  const edges = store.state.edges
  assert.ok(edges.some((e) => e.src === 'task:task-edges' && e.dst === i1.id && e.rel === 'spawns'))
  assert.ok(edges.some((e) => e.src === i1.id && e.dst === fact.id && e.rel === 'yields'))
  assert.ok(edges.some((e) => e.src === fact.id && e.dst === i2.id && e.rel === 'derived_from'))
  assert.ok(edges.some((e) => e.src === fact.id && e.dst === finding.id && e.rel === 'supports'))
  assert.ok(edges.some((e) => e.src === finding.id && e.dst === 'task:task-edges' && e.rel === 'proves'))

  // state.json must omit heavy reportMarkdown, while meta.json exists for fast listing
  const rawState = await readFile(store.stateFile, 'utf8')
  assert.equal(rawState.includes('UNIQUE_MARKDOWN_MARKER_999'), false, 'state.json must not inline full reportMarkdown')
  const meta = JSON.parse(await readFile(store.metaFile, 'utf8'))
  assert.equal(meta.taskId, 'task-edges')
  assert.equal(meta.goalMet, true)

  // Deleting report file and reopening restores exact Worker markdown from events.jsonl
  const reportFile = path.join(store.dir, 'artifacts', 'reports', `${finding.id}.md`)
  await rm(reportFile)
  const reopened = await new TaskStore(dir, 'task-edges').open()
  const restored = await readFile(reportFile, 'utf8')
  assert.match(restored, /UNIQUE_MARKDOWN_MARKER_999/)
  await reopened.close()

  // Verify /api/config enforces Content-Type and Origin
  const service = new VulfinderService({ store: await new TaskStore(dir, 'task-edges').open(), runtime: { async run() { return { text: '' } }, async disposeAll() {} } })
  registerService(service)
  t.after(async () => {
    unregisterService(service)
    await service.close()
  })
  const handler = createVulfinderHttpHandler({ dir })
  const server = createServer(handler)
  await new Promise((resolve) => server.listen(0, '127.0.0.1', resolve))
  t.after(() => new Promise((resolve) => server.close(resolve)))
  const base = `http://127.0.0.1:${server.address().port}/vulfinder`

  const badType = await fetch(`${base}/api/config`, { method: 'POST', body: JSON.stringify({ taskId: 'task-edges', workerLimit: 4 }) })
  assert.equal(badType.status, 415)

  const badOrigin = await fetch(`${base}/api/config`, {
    method: 'POST',
    headers: { 'content-type': 'application/json', origin: 'http://evil.example.com' },
    body: JSON.stringify({ taskId: 'task-edges', workerLimit: 4 }),
  })
  assert.equal(badOrigin.status, 403)

  const okCfg = await fetch(`${base}/api/config`, {
    method: 'POST',
    headers: { 'content-type': 'application/json' },
    body: JSON.stringify({ taskId: 'task-edges', workerLimit: 5 }),
  })
  assert.equal(okCfg.status, 200)
  assert.equal((await okCfg.json()).workerLimit, 5)

  const tasksRes = await fetch(`${base}/api/tasks`)
  assert.equal(tasksRes.status, 200)
  const tasksJson = await tasksRes.json()
  const taskEntry = tasksJson.tasks.find((item) => item.taskId === 'task-edges')
  assert.ok(taskEntry)
  assert.equal(taskEntry.title, 'Verify edges and lean snapshot')

  // Verify explicit Main-summarized title and concise fallback for verbose legacy goals
  const titledStore = await TaskStore.create(dir, {
    taskId: 'task-titled',
    title: 'benchmark_big 第2仓库审计',
    goal: '对 benchmark_big_-main 中列出的第二个目标仓库执行授权漏洞挖掘任务，严格按照该 benchmark 的 README.md 与任务规则进行。',
    scope: ['127.0.0.1'],
  })
  const verboseLegacyStore = await TaskStore.create(dir, {
    taskId: 'task-verbose-legacy',
    goal: '在本地授权测试包 benchmark_big_-main 中，先阅读 README.md 与任务规则，确定其中第一个仓库，然后仅针对该仓库完成一次授权漏洞挖掘。',
    scope: ['127.0.0.1'],
  })
  await titledStore.close()
  await verboseLegacyStore.close()
  const listAfter = await (await fetch(`${base}/api/tasks`)).json()
  assert.equal(listAfter.tasks.find((item) => item.taskId === 'task-titled')?.title, 'benchmark_big 第2仓库审计')
  const legacyTitle = listAfter.tasks.find((item) => item.taskId === 'task-verbose-legacy')?.title ?? ''
  assert.ok(legacyTitle.length > 0 && legacyTitle.length <= 32, `legacy fallback title should be concise: ${legacyTitle}`)
})
