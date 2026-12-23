import assert from 'node:assert/strict'
import { mkdtemp, rm } from 'node:fs/promises'
import os from 'node:os'
import path from 'node:path'
import test from 'node:test'
import { addIntent } from '../src/graph.mjs'
import { DEFAULT_CONFIG, VulfinderService } from '../src/service.mjs'
import { TaskStore } from '../src/store.mjs'
import { ToolRuntime } from '../src/tools/runtime.mjs'

test('tool calls are unlimited by default', async (t) => {
  const dir = await mkdtemp(path.join(os.tmpdir(), 'vulfinder-budget-'))
  const service = new VulfinderService({
    store: await TaskStore.create(dir, { taskId: 'task-budget', goal: 'Unlimited tool calls.' }),
    runtime: { async run() { return { text: '' } }, async disposeAll() {} },
    config: { maxSeconds: 60 },
  })
  t.after(async () => {
    await service.close()
    await rm(dir, { recursive: true, force: true })
  })

  assert.equal(DEFAULT_CONFIG.maxToolCalls, undefined)
  assert.equal(DEFAULT_CONFIG.maxWorkerToolCalls, undefined)
  assert.equal(DEFAULT_CONFIG.maxModelCalls, undefined)
  assert.equal(DEFAULT_CONFIG.maxAgentRuns, undefined)
  assert.equal(DEFAULT_CONFIG.maxPlannerRounds, null)
  assert.equal(DEFAULT_CONFIG.maxPlannerTurns, null)
  assert.equal(DEFAULT_CONFIG.maxWorkerTurns, null)
  assert.equal(DEFAULT_CONFIG.maxSeconds, null)
  assert.equal(service.config.maxToolCalls, undefined)
  assert.equal(service.config.maxWorkerToolCalls, undefined)
  assert.doesNotThrow(() => service.assertBudget('tool', { role: 'worker', intentId: 'anything' }))

  const unbounded = new VulfinderService({
    store: await TaskStore.create(dir, { taskId: 'task-default-budget', goal: 'Local budget check.' }),
    runtime: { async run() { return { text: '' } }, async disposeAll() {} },
  })
  t.after(async () => { await unbounded.close() })
  assert.equal(unbounded.dashboard().timeBudget, undefined)
  unbounded.startedAt = Date.now() - 86400 * 1000
  assert.equal(unbounded.dashboard().timeBudget.maxSeconds, null)
  assert.ok(unbounded.dashboard().timeBudget.elapsedSeconds >= 86400)
  assert.doesNotThrow(() => unbounded.assertBudget())
  service.startedAt = Date.now() - 61 * 1000
  assert.equal(service.dashboard().timeBudget.maxSeconds, 60)
  assert.throws(() => service.assertBudget(), /60s wall-clock budget/)
})

test('wall-clock budget exhaustion is paused_budget, not a planner protocol error', async (t) => {
  const dir = await mkdtemp(path.join(os.tmpdir(), 'vulfinder-time-budget-'))
  const runtime = {
    async run() {
      throw new Error('the scheduler must check the wall-clock budget before planning')
    },
    async disposeAll() {},
  }
  const service = new VulfinderService({
    store: await TaskStore.create(dir, { taskId: 'task-time-budget', goal: 'Time budget.' }),
    runtime,
    config: { maxSeconds: -1 },
  })
  t.after(async () => {
    await service.close()
    await rm(dir, { recursive: true, force: true })
  })

  await service.begin()
  await service.store.waitFor((state) => state.status === 'paused_budget', { timeoutMs: 3000 })
  assert.equal(service.store.state.status, 'paused_budget')
  assert.match(service.store.state.reason, /wall-clock budget/)
  assert.equal(
    service.store.state.milestones.some((item) => item.kind === 'task_paused' && item.status === 'paused_error'),
    false,
  )
})

test('finish still settles an intent after the wall-clock budget is exhausted', async (t) => {
  const dir = await mkdtemp(path.join(os.tmpdir(), 'vulfinder-finish-budget-'))
  const store = await TaskStore.create(dir, { taskId: 'task-finish-budget', goal: 'Finish after budget.' })
  const intent = (await addIntent(store, { summary: 'Finish me.' }, 'planner')).intent
  const service = new VulfinderService({
    store,
    runtime: { async run() { return { text: '' } }, async disposeAll() {} },
    config: { maxSeconds: -1 },
  })
  t.after(async () => {
    await service.close()
    await rm(dir, { recursive: true, force: true })
  })

  service.startedAt = Date.now() - 2000
  const runtime = new ToolRuntime({ store, service, role: 'worker', intentId: intent.id })
  await runtime.execute('finish', { status: 'done', summary: 'Nothing further; wall-clock budget reached.' })
  assert.equal(store.state.intents[intent.id].status, 'done')
})
