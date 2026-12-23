import assert from 'node:assert/strict'
import { mkdtemp, rm, readFile } from 'node:fs/promises'
import os from 'node:os'
import path from 'node:path'
import test from 'node:test'
import { TaskStore } from '../src/store.mjs'
import { VulfinderService, DEFAULT_CONFIG, dashboardFromState } from '../src/service.mjs'
import { normalizeWorkerLimit } from '../src/worker-limits.mjs'
import { StorageSettings, storageSettingsFor } from '../src/storage-settings.mjs'
import { addIntent, addGoal, addEvidence } from '../src/graph.mjs'
import { plannerDeltaPrompt, capturePlannerWatermark } from '../src/planner.mjs'
import { registerVulfinderTools } from '../src/plugin.mjs'
import { FakeModelGateway, toolCall } from '../src/model.mjs'
import { resolveService } from '../src/registry.mjs'
import { createVulfinderHttpHandler } from '../src/http.mjs'

async function rootFor(t) {
  const root = await mkdtemp(path.join(os.tmpdir(), 'vulfinder-worker-limit-'))
  t.after(() => rm(root, { recursive: true, force: true, maxRetries: 8, retryDelay: 50 }))
  return root
}
async function until(predicate) {
  const end = Date.now() + 3000
  while (!predicate()) {
    if (Date.now() > end) throw new Error('condition timed out')
    await new Promise(resolve => setTimeout(resolve, 5))
  }
}
async function request(handler, body) {
  let status, text = ''
  await handler({ method: 'POST', url: '/vulfinder/api/config', headers: { 'content-type': 'application/json' }, async *[Symbol.asyncIterator]() { yield Buffer.from(JSON.stringify(body)) } },
    { set statusCode(value) { status = value }, setHeader() {}, end(value = '') { text += value } })
  return { status, body: JSON.parse(text) }
}

test('default is 3, unlimited survives persistence, and invalid limits are rejected', async t => {
  const root = await rootFor(t)
  assert.equal(DEFAULT_CONFIG.maxWorkers, 3)
  assert.equal(normalizeWorkerLimit(), 3)
  assert.equal(normalizeWorkerLimit(null), null)
  assert.equal(normalizeWorkerLimit(12), 12)
  for (const bad of [0, -1, 1.5, Infinity, NaN, '3', 'unlimited', {}, Number.MAX_SAFE_INTEGER + 1]) assert.throws(() => normalizeWorkerLimit(bad))
  const store = await TaskStore.create(root, { taskId: 'task-default', goal: 'default' })
  assert.equal(store.state.workerLimit, 3)
  await store.patchTask({ workerLimit: null })
  await store.close()
  const reopened = await new TaskStore(root, store.taskId).open()
  assert.equal(reopened.state.workerLimit, null)
  assert.equal(dashboardFromState(reopened.state).workerLimit, null)
  const watermark = capturePlannerWatermark(reopened.state)
  await addIntent(reopened, { summary: 'New work under unlimited concurrency' })
  const prompt = plannerDeltaPrompt(reopened.state, watermark, { workerLimit: null })
  assert.match(prompt, /"worker_limit": null/)
  assert.match(prompt, /"worker_limit_unlimited": true/)
  await reopened.close()
})

test('saved default survives path changes and new Main tasks use it; explicit null is accepted by the Main tool', async t => {
  const root = await rootFor(t)
  const settings = storageSettingsFor(root)
  assert.equal((await settings.get()).defaultWorkerLimit, 3)
  await Promise.all([settings.saveDefaultWorkerLimit(null), settings.save(path.join(root, 'new-root'))])
  assert.equal((await new StorageSettings(root).get()).defaultWorkerLimit, null)
  const tools = new Map()
  const dispose = registerVulfinderTools({ dir: root, tools: { register(tool) { tools.set(tool.name, tool); return () => {} } }, gatewayFactory: () => new FakeModelGateway(() => { throw new Error('fixture unavailable') }) })
  t.after(dispose)
  const first = await tools.get('vulfinder_start').execute({ goal: 'unlimited default', scope: [] }, {})
  const service = resolveService(first.taskId)
  assert.equal(service.workerLimit, null)
  await service.pause()
  await tools.get('vulfinder_config').execute({ task_id: first.taskId, worker_limit: 12 }, {})
  assert.equal(service.workerLimit, 12)
  await tools.get('vulfinder_config').execute({ task_id: first.taskId, worker_limit: null }, {})
  assert.equal(service.workerLimit, null)
  await settings.saveDefaultWorkerLimit(3)
  const next = await tools.get('vulfinder_start').execute({ goal: 'finite default', scope: [] }, {})
  assert.equal(resolveService(next.taskId).workerLimit, 3)
  assert.equal(service.workerLimit, null, 'default changes do not alter existing tasks')
})

test('unlimited releases more than eight queued Workers; lowering the cap keeps active Workers and queues later work', async t => {
  const root = await rootFor(t)
  const store = await TaskStore.create(root, { taskId: 'task-slots', goal: 'slots' })
  const gates = []
  const subagents = { startActivation(request) {
    const gate = { request, resolve: null }
    const result = new Promise(resolve => { gate.resolve = resolve })
    gates.push(gate)
    return { childId: `child-${gates.length}`, result, dispose() { gate.resolve({ text: 'stopped' }) } }
  } }
  const service = new VulfinderService({ store, runtime: { async run() {}, async disposeAll() {} } })
  t.after(async () => { gates.forEach(gate => gate.resolve({ text: 'done' })); await service.close(); await store.close() })
  const intents = []
  for (let i = 0; i < 14; i++) intents.push((await addIntent(store, { summary: `Worker ${i}` })).intent)
  for (const intent of intents.slice(0, 12)) await service.enqueueWorker({ intentId: intent.id, parent: {}, subagents })
  await until(() => gates.length === 3)
  assert.equal(service.workerQueue.length, 9)
  await service.setWorkerLimit(null)
  await until(() => gates.length === 12)
  assert.equal(service.workerJobs.size, 12)
  assert.equal(service.workerCapacity, Infinity)
  assert.equal(JSON.parse(JSON.stringify(service.status())).workerLimit, null)
  await service.setWorkerLimit(2)
  assert.equal(service.workerJobs.size, 12, 'lowering cap does not abort active work')
  for (const intent of intents.slice(12)) await service.enqueueWorker({ intentId: intent.id, parent: {}, subagents })
  assert.equal(service.workerQueue.length, 2)
  gates.slice(0, 11).forEach(gate => gate.resolve({ text: 'done' }))
  await until(() => gates.length === 13)
  assert.equal(service.workerQueue.length, 1)
  gates[11].resolve({ text: 'done' })
  await until(() => gates.length === 14)
  gates.slice(12).forEach(gate => gate.resolve({ text: 'done' }))
  await service.waitForWorkerDrain()
})

test('console config persists defaults, updates paused historical tasks, and rejects invalid writes without changing state', async t => {
  const root = await rootFor(t)
  const store = await TaskStore.create(root, { taskId: 'task-config', goal: 'historical config', workerLimit: 2 })
  await store.patchTask({ status: 'paused' }); await store.close()
  const handler = createVulfinderHttpHandler({ dir: root })
  const before = await readFile(store.stateFile, 'utf8')
  for (const workerLimit of [0, -2, 1.2, 'unlimited', {}]) {
    const response = await request(handler, { taskId: store.taskId, workerLimit, saveDefault: true })
    assert.equal(response.status, 400)
  }
  assert.equal((await request(handler, { taskId: store.taskId })).status, 400)
  assert.equal(await readFile(store.stateFile, 'utf8'), before)
  const unlimited = await request(handler, { taskId: store.taskId, workerLimit: null, saveDefault: true })
  assert.equal(unlimited.status, 200)
  assert.equal(unlimited.body.workerLimit, null)
  assert.equal(unlimited.body.defaultWorkerLimit, null)
  assert.equal(unlimited.body.appliedToTask, true)
  assert.equal((await new StorageSettings(root).get()).defaultWorkerLimit, null)
  const reopened = await new TaskStore(root, store.taskId).open()
  assert.equal(reopened.state.workerLimit, null)
  assert.equal(reopened.state.status, 'paused', 'configuration never resumes the task')
  await reopened.close()
  const defaultsOnly = await request(handler, { workerLimit: 3, saveDefault: true })
  assert.equal(defaultsOnly.status, 200)
  assert.equal(defaultsOnly.body.appliedToTask, false)
  assert.equal(JSON.parse(await readFile(store.stateFile, 'utf8')).workerLimit, null)
})

test('standalone model loop honors unlimited instead of silently limiting a batch', async t => {
  const root = await rootFor(t)
  const store = await TaskStore.create(root, { taskId: 'task-model-unlimited', goal: 'all workers', workerLimit: null })
  await addGoal(store, 'all workers')
  const evidence = await addEvidence(store, { summary: 'fixture proof' })
  for (let i = 0; i < 10; i++) await addIntent(store, { summary: `Intent ${i}` })
  const gates = []
  const gateway = new FakeModelGateway(request => {
    const system = request.messages.find(message => message.role === 'system')?.content ?? ''
    if (system.startsWith('You are the Planner')) {
      if (Object.values(store.state.intents).every(intent => intent.status === 'done')) return { toolCalls: [toolCall('prove_goal', { goal_id: store.state.goals[0].id, evidence_id: evidence.id, reason: 'fixture complete' })] }
      return { content: 'The pending work is already planned.' }
    }
    return new Promise(resolve => gates.push(resolve))
  })
  const service = new VulfinderService({ store, gateway, config: { maxWorkers: 1, maxSeconds: 10 } })
  t.after(async () => { gates.forEach(resolve => resolve({ toolCalls: [toolCall('finish', { status: 'done', summary: 'done' })] })); await service.close() })
  await service.begin()
  await until(() => gates.length === 10)
  gates.forEach(resolve => resolve({ toolCalls: [toolCall('finish', { status: 'done', summary: 'done' })] }))
  await store.waitFor(state => state.status === 'done', { timeoutMs: 3000 })
})

test('worker queue dispatches higher-priority intents first while preserving FIFO on equal priority', async (t) => {
  const root = await rootFor(t)
  const store = await TaskStore.create(root, { taskId: 'task-prio-queue', goal: 'priority queue', workerLimit: 1 })
  const startedOrder = []
  const gates = []
  const subagents = {
    startActivation(request) {
      const prompt = request.prompt?.[0]?.text ?? ''
      const intentId = /INTENT_ID: (\S+)/.exec(prompt)?.[1] ?? null
      startedOrder.push(intentId)
      const gate = { intentId, resolve: null }
      const result = new Promise((resolve) => { gate.resolve = resolve })
      gates.push(gate)
      return { childId: `child-${gates.length}`, result, dispose() { gate.resolve({ text: 'stopped' }) } }
    },
  }
  const service = new VulfinderService({ store, runtime: { async run() {}, async disposeAll() {} }, config: { maxWorkers: 1 } })
  t.after(async () => {
    gates.forEach((gate) => gate.resolve({ text: 'done' }))
    await service.close()
    await store.close()
  })

  const first = (await addIntent(store, { summary: 'Occupies slot', priority: 5 })).intent
  const lowA = (await addIntent(store, { summary: 'Low A', priority: 3 })).intent
  const medA = (await addIntent(store, { summary: 'Med A', priority: 6 })).intent
  const medB = (await addIntent(store, { summary: 'Med B', priority: 6 })).intent
  const urgent = (await addIntent(store, { summary: 'Urgent pre-auth RCE lead', priority: 10 })).intent

  await service.enqueueWorker({ intentId: first.id, parent: {}, subagents })
  await until(() => gates.length === 1)

  const qLow = await service.enqueueWorker({ intentId: lowA.id, parent: {}, subagents })
  assert.equal(qLow.queued, true)
  assert.equal(qLow.position, 1)

  const qMedA = await service.enqueueWorker({ intentId: medA.id, parent: {}, subagents })
  assert.equal(qMedA.position, 1)

  const qMedB = await service.enqueueWorker({ intentId: medB.id, parent: {}, subagents })
  assert.equal(qMedB.position, 2)

  const qUrgent = await service.enqueueWorker({ intentId: urgent.id, parent: {}, subagents })
  assert.equal(qUrgent.position, 1, 'urgent priority=10 intent must jump to front of queue')

  for (let i = 0; i < 5; i += 1) {
    await until(() => gates.length > i)
    gates[i].resolve({ text: 'done' })
  }
  await service.waitForWorkerDrain()
  assert.deepEqual(startedOrder, [first.id, urgent.id, medA.id, medB.id, lowA.id])
})
