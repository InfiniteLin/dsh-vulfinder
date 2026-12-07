import assert from 'node:assert/strict'
import { mkdtemp, rm } from 'node:fs/promises'
import os from 'node:os'
import path from 'node:path'
import test from 'node:test'
import { addGoal, addIntent } from '../src/graph.mjs'
import { VulfinderService } from '../src/service.mjs'
import { TaskStore } from '../src/store.mjs'

function fakeSubagents(gates) {
  return {
    startActivation(request) {
      const result = new Promise((resolve) => gates.push({ request, resolve }))
      return { childId: `child-${gates.length}`, name: 'worker', result, dispose() {} }
    },
  }
}

test('worker queue respects the limit and starts the next intent after a worker settles', async (t) => {
  const dir = await mkdtemp(path.join(os.tmpdir(), 'vulfinder-queue-'))
  const store = await TaskStore.create(dir, { taskId: 'task-queue', goal: 'Queue three workers.', workerLimit: 2 })
  await addGoal(store, 'Queue three workers.')
  const intents = []
  for (let index = 0; index < 3; index += 1) {
    intents.push((await addIntent(store, { summary: `Queued intent ${index + 1}.` }, 'planner')).intent)
  }
  const gates = []
  const subagents = fakeSubagents(gates)
  const service = new VulfinderService({
    store,
    runtime: { async run() { return { text: '' } }, async disposeAll() {} },
    config: { maxWorkers: 2 },
  })
  t.after(async () => {
    await service.close()
    await rm(dir, { recursive: true, force: true })
  })

  const parent = { name: 'planner' }
  const first = await service.enqueueWorker({ intentId: intents[0].id, parent, subagents })
  const second = await service.enqueueWorker({ intentId: intents[1].id, parent, subagents })
  const third = await service.enqueueWorker({ intentId: intents[2].id, parent, subagents })

  assert.equal(first.queued, false)
  assert.equal(second.queued, false)
  assert.equal(third.queued, true)
  assert.equal(third.position, 1)
  assert.equal(service.status().workers.active, 2)
  assert.equal(service.status().workers.queued, 1)
  assert.equal(store.state.intents[intents[0].id].status, 'running')
  assert.equal(store.state.intents[intents[1].id].status, 'running')
  assert.equal(store.state.intents[intents[2].id].status, 'pending')

  for (let attempt = 0; attempt < 50 && gates.length < 2; attempt += 1) {
    await new Promise((resolve) => setTimeout(resolve, 10))
  }
  assert.equal(gates.length, 2)
  gates[0].resolve({ text: 'finished' })
  for (let attempt = 0; attempt < 100 && gates.length < 3; attempt += 1) {
    await new Promise((resolve) => setTimeout(resolve, 10))
  }
  assert.equal(gates.length, 3)
  assert.equal(store.state.intents[intents[2].id].status, 'running')
  gates[1].resolve({ text: 'finished' })
  gates[2].resolve({ text: 'finished' })
  await service.waitForWorkerDrain()
  assert.equal(service.status().workers.active, 0)
  assert.equal(service.status().workers.queued, 0)

  await service.setWorkerLimit(3)
  assert.equal(service.status().workerLimit, 3)
  assert.equal(store.state.workerLimit, 3)
})

test('main notifications are deduplicated and only terminal states wake it', async (t) => {
  const dir = await mkdtemp(path.join(os.tmpdir(), 'vulfinder-notify-'))
  const store = await TaskStore.create(dir, { taskId: 'task-notify', goal: 'Notify main.' })
  const delivered = []
  const service = new VulfinderService({
    store,
    runtime: { async run() { return { text: '' } }, async disposeAll() {} },
    mainAgent: { followup(message) { delivered.push(message) } },
  })
  t.after(async () => {
    await service.close()
    await rm(dir, { recursive: true, force: true })
  })

  assert.equal(service.notifyMain('same-key', 'k'), true)
  assert.equal(service.notifyMain('same-key', 'k'), false)
  assert.equal(delivered.length, 1)
  assert.equal(delivered[0].role, 'user')
  assert.equal(delivered[0].content[0].text, 'same-key')

  await service.complete('all goals met')
  assert.equal(delivered.length, 2)
  assert.match(delivered[1].content[0].text, /completed/)
  await service.complete('again')
  assert.equal(delivered.length, 2)
})
