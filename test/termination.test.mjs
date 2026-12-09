import assert from 'node:assert/strict'
import { createServer } from 'node:http'
import { mkdtemp, rm } from 'node:fs/promises'
import os from 'node:os'
import path from 'node:path'
import test from 'node:test'
import { TaskStore } from '../src/store.mjs'
import { addIntent } from '../src/graph.mjs'
import { VulfinderService } from '../src/service.mjs'
import { DshSubagentRuntime } from '../src/subagent.mjs'
import { registerService, unregisterService } from '../src/registry.mjs'
import { createVulfinderHttpHandler } from '../src/http.mjs'

const deferred = () => Promise.withResolvers()
async function until(predicate) {
  const end = Date.now() + 3000
  while (!predicate()) {
    if (Date.now() > end) throw new Error('condition timed out')
    await new Promise(resolve => setTimeout(resolve, 5))
  }
}
async function serverFor(t, root) {
  const server = createServer(createVulfinderHttpHandler({ dir: root }))
  await new Promise(resolve => server.listen(0, '127.0.0.1', resolve))
  t.after(() => new Promise(resolve => { server.closeAllConnections(); server.close(resolve) }))
  return `http://127.0.0.1:${server.address().port}`
}
const post = (base, taskId, extra = {}) => fetch(`${base}/vulfinder/api/cancel`, {
  method: 'POST', headers: { 'content-type': 'application/json' }, body: JSON.stringify({ taskId }), ...extra,
})

test('runtime cancellation waits for late startup and async teardown exactly once', async () => {
  const startup = deferred(), teardown = deferred(), result = deferred()
  let entered = false, disposed = 0, drained = false
  const controller = new AbortController()
  const runtime = new DshSubagentRuntime({ parent: {}, subagents: { startActivation() { entered = true; return startup.promise } } })
  const run = runtime.run({ role: 'worker', prompt: 'test', signal: controller.signal }).catch(error => error)
  await until(() => entered)
  controller.abort()
  const draining = runtime.disposeAll().then(() => { drained = true })
  startup.resolve({ childId: 'late-child', result: result.promise, async dispose() { disposed++; await teardown.promise; result.resolve({ text: 'stopped' }) } })
  await until(() => disposed === 1)
  assert.equal(drained, false, 'must wait for teardown, not merely set a disposed flag')
  teardown.resolve()
  await draining
  assert.equal((await run).name, 'AbortError')
  assert.equal(disposed, 1)
  assert.equal(runtime.active.size, 0)
})

test('UI termination drains Planner, independently spawned Workers, queued work and Main', async t => {
  const root = await mkdtemp(path.join(os.tmpdir(), 'vulfinder-terminate-'))
  const store = await TaskStore.create(root, { taskId: 'task-stop-tree', goal: 'Stop one whole task', workerLimit: 2 })
  const handles = [], agents = new Map(), mainIdle = deferred()
  let mainCancelled = 0
  const main = { id: 'main', cancel(cause) { assert.equal(cause.kind, 'user'); mainCancelled++ }, whenIdle() { return mainIdle.promise } }
  const subagents = { startActivation(request) {
    const finish = deferred(), teardown = deferred()
    const id = `child-${handles.length}`
    const entry = { id, request, teardown, disposed: 0, cancelled: 0 }
    handles.push(entry)
    agents.set(id, { cancel() { entry.cancelled++ }, async whenIdle() {} })
    return { childId: id, result: finish.promise, async dispose() { entry.disposed++; await teardown.promise; finish.resolve({ text: 'stopped' }) } }
  } }
  const runtime = new DshSubagentRuntime({ parent: main, subagents, agents })
  const service = new VulfinderService({ store, runtime, mainAgent: main })
  service.abortController = new AbortController()
  registerService(service)
  t.after(async () => { mainIdle.resolve(); handles.forEach(h => h.teardown.resolve()); await service.close(); await rm(root, { recursive: true, force: true }) })
  const intents = []
  for (let i = 0; i < 3; i++) intents.push((await addIntent(store, { summary: `Work ${i}` })).intent)
  const plannerRun = service.runAgent('planner', { prompt: 'plan', signal: service.abortController.signal }).catch(error => error)
  await service.enqueueWorker({ intentId: intents[0].id, parent: { id: 'planner' }, subagents })
  await service.enqueueWorker({ intentId: intents[1].id, parent: { id: 'planner' }, subagents })
  await service.enqueueWorker({ intentId: intents[2].id, parent: { id: 'planner' }, subagents })
  await until(() => handles.length === 3)
  const base = await serverFor(t, root)
  let responded = false
  const first = post(base, store.taskId).then(response => { responded = true; return response })
  const duplicate = post(base, store.taskId)
  await until(() => handles.every(handle => handle.disposed === 1))
  assert.equal(responded, false)
  assert.equal(store.state.status, 'cancelled')
  handles.forEach(handle => handle.teardown.resolve())
  await until(() => mainCancelled === 1)
  assert.equal(responded, false, 'must await Main as well as child activations')
  mainIdle.resolve()
  const responses = await Promise.all([first, duplicate])
  for (const response of responses) { assert.equal(response.status, 200); assert.equal((await response.json()).status, 'cancelled') }
  await plannerRun
  assert.equal(handles.length, 3, 'queued Worker must never be started')
  assert.ok(handles.every(handle => handle.disposed === 1 && handle.cancelled === 1))
  assert.equal(mainCancelled, 1, 'duplicate requests share one operation')
  assert.equal(service.workerJobs.size, 0)
  assert.equal(service.workerQueue.length, 0)
  assert.equal(service.activeAgents.size, 0)
  assert.ok(Object.values(store.state.intents).every(intent => intent.status === 'cancelled'))
})

test('termination also stops previously settled continuable sessions and leaves unrelated sessions alone', async t => {
  const root = await mkdtemp(path.join(os.tmpdir(), 'vulfinder-stop-session-'))
  const store = await TaskStore.create(root, { taskId: 'task-old-session', goal: 'Stop a continued child' })
  await store.patchTask({ status: 'paused' })
  let childStopped = 0, unrelatedStopped = 0
  const registry = new Map([
    ['task-child', { cancel() { childStopped++ }, async whenIdle() {} }],
    ['unrelated', { cancel() { unrelatedStopped++ } }],
  ])
  const runtime = new DshSubagentRuntime({ parent: {}, agents: registry, subagents: { async startActivation() { return { childId: 'task-child', result: Promise.resolve({ text: 'finished initial turn' }), async dispose() {} } } } })
  await runtime.run({ role: 'planner', prompt: 'test' })
  assert.equal(runtime.active.size, 0)
  const service = new VulfinderService({ store, runtime })
  t.after(async () => { await service.close(); await rm(root, { recursive: true, force: true }) })
  await service.terminate()
  assert.equal(childStopped, 1)
  assert.equal(unrelatedStopped, 0)
})

test('HTTP can terminate an inactive historical task with no model or scheduler, preserving completed intents', async t => {
  const root = await mkdtemp(path.join(os.tmpdir(), 'vulfinder-stop-history-'))
  t.after(() => rm(root, { recursive: true, force: true }))
  const store = await TaskStore.create(root, { taskId: 'task-history-stop', goal: 'Historical task' })
  const { intent } = await addIntent(store, { summary: 'unfinished' })
  const completed = (await addIntent(store, { summary: 'already complete' })).intent
  await store.append({ type: 'intent_patch', payload: { id: completed.id, patch: { status: 'done' } } })
  await store.patchTask({ status: 'paused_model' })
  await store.close()
  const base = await serverFor(t, root)
  for (let i = 0; i < 2; i++) {
    const response = await post(base, store.taskId)
    assert.equal(response.status, 200)
    assert.equal((await response.json()).status, 'cancelled')
  }
  const read = await new TaskStore(root, store.taskId).open()
  assert.equal(read.state.intents[intent.id].status, 'cancelled')
  assert.equal(read.state.usage.calls, 0)
  assert.equal(read.state.intents[completed.id].status, 'done')
  assert.equal(read.state.milestones.filter(event => event.name === 'cancelled').length, 1)
  await read.close()
})

test('partial cleanup failure is reported and can be retried after task status becomes cancelled', async t => {
  const root = await mkdtemp(path.join(os.tmpdir(), 'vulfinder-stop-retry-'))
  const store = await TaskStore.create(root, { taskId: 'task-retry-stop', goal: 'Retry cleanup' })
  const { intent } = await addIntent(store, { summary: 'unfinished' })
  let fail = true
  const runtime = { async run() {}, async disposeAll() { if (fail) throw new Error('fixture teardown failed') } }
  const service = new VulfinderService({ store, runtime })
  registerService(service)
  t.after(async () => { fail = false; await service.close(); await rm(root, { recursive: true, force: true }) })
  const base = await serverFor(t, root)
  const first = await post(base, store.taskId)
  assert.equal(first.status, 500)
  assert.match((await first.json()).error, /未全部完成/)
  assert.equal(store.state.status, 'cancelled')
  assert.equal(store.state.terminationStatus, 'failed')
  assert.match(store.state.terminationError, /fixture teardown failed/)
  fail = false
  const second = await post(base, store.taskId)
  assert.equal(second.status, 200)
  assert.equal((await second.json()).status, 'cancelled')
  assert.equal(store.state.intents[intent.id].status, 'cancelled')
  assert.equal(store.state.terminationStatus, 'complete')
})

test('paused persistent Planner close must not block teardown or Main interruption', { timeout: 5000 }, async t => {
  const root = await mkdtemp(path.join(os.tmpdir(), 'vulfinder-stop-deadlock-'))
  const store = await TaskStore.create(root, { taskId: 'task-stop-deadlock', goal: 'Stop paused Planner' })
  await store.patchTask({ status: 'paused_error' })
  const mainStopped = deferred(), disposed = deferred()
  let mainCancelled = 0
  const runtime = { async run() {}, async disposeAll() { await mainStopped.promise; disposed.resolve() } }
  const mainAgent = { cancel() { mainCancelled++; mainStopped.resolve() }, async whenIdle() {} }
  const service = new VulfinderService({ store, runtime, mainAgent })
  // No task abort signal remains after a pause. close() needs host disposal.
  service.plannerSession = { handle: { async close() { await disposed.promise } } }
  t.after(async () => { mainStopped.resolve(); disposed.resolve(); await service.close(); await rm(root, { recursive: true, force: true }) })
  await service.terminate()
  assert.equal(mainCancelled, 1)
  assert.equal(store.state.terminationStatus, 'complete')
})

test('session interruption includes an activation that registers after Stop', async () => {
  const startup = deferred()
  let entered = false, cancelled = 0
  const registry = new Map([['late-session', { cancel() { cancelled++ }, async whenIdle() {} }]])
  const runtime = new DshSubagentRuntime({ parent: {}, agents: registry, subagents: { startActivation() { entered = true; return startup.promise } } })
  const running = runtime.run({ role: 'worker', prompt: 'test' })
  await until(() => entered)
  const stop = runtime.terminateSessions()
  startup.resolve({ childId: 'late-session', result: Promise.resolve({ text: 'done' }), async dispose() {} })
  await Promise.all([running, stop])
  assert.equal(cancelled, 1)
})

test('cancel endpoint validates writes and refuses ownership in another process', async t => {
  const root = await mkdtemp(path.join(os.tmpdir(), 'vulfinder-stop-errors-'))
  t.after(() => rm(root, { recursive: true, force: true }))
  const base = await serverFor(t, root)
  const bad = [
    [{ method: 'GET', body: undefined }, 405],
    [{ headers: { 'content-type': 'text/plain' } }, 415],
    [{ headers: { 'content-type': 'application/json', origin: 'https://other.example' } }, 403],
    [{ body: '{' }, 400], [{ body: '{}' }, 400], [{ body: '{"taskId":"../escape"}' }, 400],
  ]
  for (const [options, expected] of bad) { const response = await post(base, 'task-id', options); assert.equal(response.status, expected); await response.text() }
  const missing = await post(base, 'task-not-there'); assert.equal(missing.status, 404); await missing.text()
  const other = { store: { taskId: 'task-other-owner' }, ownedElsewhere: true }
  registerService(other)
  t.after(() => unregisterService(other))
  const response = await post(base, 'task-other-owner')
  assert.equal(response.status, 409)
  assert.match((await response.json()).error, /其他进程/)
})
