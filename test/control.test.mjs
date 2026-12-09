import assert from 'node:assert/strict'
import { mkdtemp, rm } from 'node:fs/promises'
import os from 'node:os'
import path from 'node:path'
import test from 'node:test'
import { addEvidence, addGoal, addIntent, patchIntent, updateEnvironment } from '../src/graph.mjs'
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

test('resume reopens a done task with goal/env reset and notifies Main again on second completion', async (t) => {
  const dir = await mkdtemp(path.join(os.tmpdir(), 'vulfinder-reopen-done-'))
  const followups = []
  const mainAgent = { followup(msg) { followups.push(msg) } }
  let plannerRound = 0
  let workerCalls = 0
  const gateway = new FakeModelGateway((request) => {
    const userText = latestUser(request)
    if (isPlanner(request)) {
      const addedThisTurn = request.messages.some((m) =>
        m.role === 'assistant' && m.tool_calls?.some((c) => c.function?.name === 'add_intent'),
      )
      if (addedThisTurn) return { content: 'waiting for worker' }
      plannerRound += 1
      const goalMatch = /"id": "(goal-[^"]+)"/.exec(userText)
      const goalId = goalMatch?.[1]
      const evidenceIds = [...userText.matchAll(/"id": "(evidence-[^"]+)"/g)].map((m) => m[1])
      if (plannerRound === 1) {
        return { toolCalls: [toolCall('add_intent', { intents: [{ summary: 'First-pass RCE audit' }] })] }
      }
      if (plannerRound === 2) {
        return { toolCalls: [toolCall('prove_goal', { goal_id: goalId, evidence_id: evidenceIds.at(-1), reason: 'First pass complete.' })] }
      }
      if (plannerRound === 3) {
        assert.match(userText, /Reopened task:/)
        assert.match(userText, /Deepen plugin upload chain/)
        return { toolCalls: [toolCall('add_intent', { intents: [{ summary: 'Second-pass plugin upload audit' }] })] }
      }
      return { toolCalls: [toolCall('prove_goal', { goal_id: goalId, evidence_id: evidenceIds.at(-1), reason: 'Second pass complete.' })] }
    }
    workerCalls += 1
    const recorded = request.messages.some((m) => m.role === 'assistant' && m.tool_calls?.some((c) => c.function?.name === 'record_evidence'))
    if (!recorded) {
      return {
        toolCalls: [toolCall('record_evidence', { summary: `pass-${workerCalls} proof`, content: { pass: workerCalls } })],
      }
    }
    return { toolCalls: [toolCall('finish', { status: 'done', summary: `pass-${workerCalls} finished` })] }
  })

  const service = await VulfinderService.start({
    dir,
    goal: 'Audit target for RCE.',
    scope: ['127.0.0.1'],
    gateway,
    mainAgent,
    config: { maxWorkers: 1, modelRetries: 0, dockerRunner: async () => ({ code: 0, stdout: '', stderr: '' }) },
  })
  t.after(async () => {
    await service.close()
    await rm(dir, { recursive: true, force: true, maxRetries: 8, retryDelay: 50 })
  })

  await service.store.waitFor((state) => state.status === 'done', { timeoutMs: 5000 })
  await service.waitForIdle()
  assert.equal(service.store.state.goalMet, true)
  assert.equal(followups.length, 1)

  // Simulate a previously ready Docker environment whose containers were torn down on completion.
  await updateEnvironment(service.store, {
    status: 'ready',
    endpoints: ['http://127.0.0.1:18080'],
    containers: [{ id: 'c1', name: 'old-app', service: 'app', image: 'img', status: 'Up', ports: '' }],
  })

  const reopened = await service.resume({ hint: 'Deepen plugin upload chain' })
  assert.equal(reopened.status, 'running')
  assert.equal(reopened.goalMet, false)
  assert.equal(service.store.state.goals[0].status, 'open')
  assert.ok(service.store.state.goals[0].reopenedAt)
  assert.equal(service.store.state.environment.status, 'idle')
  assert.deepEqual(service.store.state.environment.endpoints, [])
  assert.ok(service.store.state.hints.some((h) => h.text === 'Deepen plugin upload chain'))
  assert.ok(service.store.state.milestones.some((m) => m.name === 'reopened'))

  await service.store.waitFor((state) => state.status === 'done' && Object.keys(state.intents).length === 2, { timeoutMs: 5000 })
  await service.waitForIdle()
  assert.equal(service.store.state.goalMet, true)
  assert.equal(followups.length, 2, 'second completion must notify Main again')

  // Verify replay reproduces the reopened + re-completed state cleanly.
  const replayed = await new TaskStore(dir, service.store.taskId).open()
  t.after(() => replayed.close())
  assert.equal(replayed.state.status, 'done')
  assert.equal(replayed.state.goalMet, true)
  assert.equal(Object.keys(replayed.state.intents).length, 2)
  assert.ok(replayed.state.goals[0].reopenedAt)
})

test('resume can also reopen a cancelled task', async (t) => {
  const dir = await mkdtemp(path.join(os.tmpdir(), 'vulfinder-reopen-cancelled-'))
  const store = await TaskStore.create(dir, {
    taskId: `task-${Date.now()}`,
    goal: 'Resume after cancel.',
    scope: ['127.0.0.1'],
    constraints: [],
  })
  const goal = await addGoal(store, 'Resume after cancel.')
  const ev = await addEvidence(store, { type: 'note', summary: 'prior evidence' })
  await store.patchTask({ status: 'cancelled', reason: 'cancelled_by_user' })
  await store.close()

  const gateway = new FakeModelGateway(() => ({
    toolCalls: [toolCall('prove_goal', { goal_id: goal.id, evidence_id: ev.id, reason: 'Resumed and completed.' })],
  }))
  const service = await VulfinderService.attach({ dir, taskId: store.taskId, gateway })
  t.after(async () => {
    await service.close()
    await rm(dir, { recursive: true, force: true, maxRetries: 8, retryDelay: 50 })
  })

  const resumed = await service.resume({ hint: 'Continue from where we cancelled' })
  assert.equal(resumed.status, 'running')
  await service.store.waitFor((state) => state.status === 'done', { timeoutMs: 5000 })
  await service.waitForIdle()
  assert.equal(service.store.state.goalMet, true)
})

function isPlanner(request) {
  return (request.messages.find((message) => message.role === 'system')?.content ?? '').includes('You are the Planner')
}

function latestUser(request) {
  return request.messages.filter((message) => message.role === 'user').at(-1)?.content ?? ''
}
