import assert from 'node:assert/strict'
import { mkdtemp, rm } from 'node:fs/promises'
import os from 'node:os'
import path from 'node:path'
import test from 'node:test'
import { addGoal, addIntent, patchIntent } from '../src/graph.mjs'
import { FakeModelGateway, toolCall } from '../src/model.mjs'
import { VulfinderService } from '../src/service.mjs'
import { TaskStore } from '../src/store.mjs'

test('pause aborts a running command, resume restarts, cancel settles once', async (t) => {
  const dir = await mkdtemp(path.join(os.tmpdir(), 'vulfinder-control-'))
  const gateway = new FakeModelGateway((request) => {
    if (isPlanner(request)) {
      const already = request.messages.some((message) =>
        message.role === 'assistant' && message.tool_calls?.some((call) => call.function?.name === 'add_intent'),
      )
      if (already) return { content: 'waiting' }
      return { toolCalls: [toolCall('add_intent', { intents: [{ summary: 'Run a long cancellable command.' }] })] }
    }
    return {
      toolCalls: [toolCall('run_command', {
        args: [process.execPath, '-e', 'setTimeout(() => {}, 10000)'],
        timeout_ms: 10_000,
      })],
    }
  })
  const service = await VulfinderService.start({
    dir,
    goal: 'Exercise pause, resume and cancel.',
    scope: ['127.0.0.1'],
    gateway,
    config: { maxSeconds: 30, maxModelCalls: 20, maxWorkers: 1, modelRetries: 0, commandTimeoutMs: 10_000 },
  })
  t.after(async () => {
    await service.close()
    await rm(dir, { recursive: true, force: true })
  })
  await service.store.waitFor((state) => Object.values(state.intents).some((intent) => intent.status === 'running'), { timeoutMs: 5000 })
  const paused = await service.pause()
  assert.equal(paused.status, 'paused')
  assert.equal(Object.values(service.store.state.intents)[0].status, 'pending')
  assert.equal(service.store.state.milestones.some((item) => item.name === 'pause_requested'), true)

  const resumed = await service.resume()
  assert.equal(resumed.status, 'running')
  const running = await service.store.waitFor(
    (state) => Object.values(state.intents).find((intent) => intent.status === 'running') ?? null,
    { timeoutMs: 5000 },
  )
  const runningIntent = Object.values(running.intents).find((intent) => intent.status === 'running')
  const cancelled = await service.cancel()
  assert.equal(cancelled.status, 'cancelled')
  assert.equal(service.store.state.intents[runningIntent.id].status, 'cancelled')
  await assert.rejects(() => service.cancel(), /terminal|cancelled/)
  assert.equal(service.store.state.seq > 0, true)
})

test('model failure is retried a bounded number of times and pauses without a fake plan', async (t) => {
  const dir = await mkdtemp(path.join(os.tmpdir(), 'vulfinder-model-error-'))
  const gateway = new FakeModelGateway(() => new Error('provider unavailable'))
  const service = await VulfinderService.start({
    dir,
    goal: 'This goal must not be faked.',
    scope: ['127.0.0.1'],
    gateway,
    config: { maxSeconds: 10, maxModelCalls: 10, modelRetries: 1, modelRetryDelayMs: 1 },
  })
  t.after(async () => {
    await service.close()
    await rm(dir, { recursive: true, force: true })
  })
  const state = await service.store.waitFor((value) => value.status === 'paused_model', { timeoutMs: 5000 })
  assert.equal(state.status, 'paused_model')
  assert.equal(state.lastModelError.attempts, 2)
  assert.equal(gateway.calls.length, 2)
  assert.equal(Object.keys(state.intents).length, 0)
  assert.equal(state.goalMet, false)
})

test('cancel accepts paused_model and settles every unfinished intent once', async (t) => {
  const dir = await mkdtemp(path.join(os.tmpdir(), 'vulfinder-cancel-paused-'))
  const store = await TaskStore.create(dir, {
    taskId: `task-${Date.now()}`,
    goal: 'cancel a paused task',
    scope: ['127.0.0.1'],
    constraints: [],
  })
  await addGoal(store, 'cancel a paused task')
  const pending = await addIntent(store, { summary: 'still pending work' })
  const blocked = await addIntent(store, { summary: 'running work' })
  await patchIntent(store, pending.intent.id, { status: 'pending' })
  await patchIntent(store, blocked.intent.id, {
    status: 'running',
  })
  await store.patchTask({ status: 'paused_model', reason: 'controlled model failure' })
  await store.close()
  const service = await VulfinderService.attach({ dir, taskId: store.taskId, gateway: new FakeModelGateway(() => ({ content: 'unused' })) })
  t.after(async () => {
    await service.close()
    await rm(dir, { recursive: true, force: true })
  })
  const cancelled = await service.cancel()
  assert.equal(cancelled.status, 'cancelled')
  assert.equal(service.store.state.intents[pending.intent.id].status, 'cancelled')
  assert.equal(service.store.state.intents[blocked.intent.id].status, 'cancelled')
  await assert.rejects(() => service.cancel(), /finished|cancelled/)
})

function isPlanner(request) {
  return (request.messages.find((message) => message.role === 'system')?.content ?? '').includes('You are the Planner')
}

function latestUser(request) {
  return request.messages.filter((message) => message.role === 'user').at(-1)?.content ?? ''
}
