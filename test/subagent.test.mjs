import assert from 'node:assert/strict'
import test from 'node:test'
import { mkdir, mkdtemp, rm, writeFile } from 'node:fs/promises'
import os from 'node:os'
import path from 'node:path'
import { VulfinderService } from '../src/service.mjs'
import { DshSubagentRuntime, FakeSubagentRuntime } from '../src/subagent.mjs'
import { ToolRuntime } from '../src/tools/runtime.mjs'
import { registerRoleTools } from '../src/role-tools.mjs'
import { resolveService, registerService, unregisterService } from '../src/registry.mjs'

test('production path runs Planner/Worker as subagents and settles the graph', async (t) => {
  const dir = await mkdtemp(path.join(os.tmpdir(), 'vulfinder-subagent-'))
  const taskDir = path.join(dir, 'task-package')
  await mkdir(taskDir)
  await writeFile(path.join(taskDir, 'README.md'), '# Task package\n\nTarget: http://127.0.0.1:9999\nRule: use the fixture.\n')
  let service
  t.after(async () => {
    if (service) await service.close()
    await rm(dir, { recursive: true, force: true, maxRetries: 8, retryDelay: 50 })
  })
  let plannerTurns = 0
  const plannerParent = { id: 'fake-planner-agent' }
  const spawnCalls = []
  const fakeSubagents = {
    async startActivation(request) {
      spawnCalls.push(request)
      return {
        childId: 'fake-worker-child',
        result: Promise.resolve().then(() => runtime.handlers.worker({
          prompt: request.prompt[0].text,
          signal: request.signal,
          runtime,
        })),
        dispose: async () => {},
      }
    },
  }
  const runtime = new FakeSubagentRuntime({
    handlers: {
      async planner({ prompt }) {
        plannerTurns += 1
        const service = resolveService(/TASK_ID: (\S+)/.exec(prompt)?.[1])
        const tools = new ToolRuntime({ store: service.store, service, role: 'planner' })
        const state = service.store.state
        assert.match(prompt, new RegExp(taskDir.replace(/[.*+?^${}()|[\]\\]/g, '\\$&')))
        const readme = await tools.execute('read_task_file', { path: 'README.md' })
        assert.match(readme.content, /Target: http:\/\/127\.0\.0\.1:9999/)
        if (Object.keys(state.intents).length === 0) {
          await tools.execute('add_intent', {
            intents: [{ summary: 'capture a fixture response as evidence', priority: 9 }],
          })
          const intent = Object.values(state.intents)[0]
          await service.runWorkerAsPlanner({
            intentId: intent.id,
            parent: plannerParent,
            subagents: fakeSubagents,
            preset: 'vulfinder-worker',
          })
          return { text: 'intent queued and worker settled' }
        }
        const evidence = Object.values(state.evidence)[0]
        if (evidence) {
          await tools.execute('prove_goal', {
            goal_id: state.goals.find((goal) => goal.status === 'open').id,
            evidence_id: evidence.id,
            reason: 'the worker subagent captured a reproducible artifact',
          })
          return { text: 'goal proved' }
        }
        return { text: 'waiting' }
      },
      async worker({ prompt }) {
        const service = resolveService(/TASK_ID: (\S+)/.exec(prompt)?.[1])
        const intent = Object.values(service.store.state.intents).find((item) => item.status === 'running')
        const tools = new ToolRuntime({ store: service.store, service, role: 'worker', intentId: intent.id })
        await tools.execute('record_evidence', {
          summary: 'fixture subagent response',
          kind: 'http-response',
          filename: 'subagent.txt',
          content: { status: 200, body: 'subagent-ok' },
        })
        await tools.execute('finish', { status: 'done', summary: 'captured evidence' })
        return { text: 'worker done' }
      },
    },
  })
  service = await VulfinderService.start({
    dir,
    taskDir,
    goal: 'prove subagent execution',
    scope: ['127.0.0.1'],
    runtime,
    config: { maxWorkers: 1, maxPlannerRounds: 4, maxAgentRuns: 10, maxSeconds: 20 },
  })
  try {
    const deadline = Date.now() + 10_000
    while (Date.now() < deadline && service.store.state.status !== 'done') {
      await new Promise((resolve) => setTimeout(resolve, 25))
    }
    const state = service.store.state
    assert.equal(state.status, 'done', JSON.stringify({ status: state.status, reason: state.reason }))
    assert.equal(state.goalMet, true)
    assert.equal(Object.keys(state.evidence).length, 1)
    assert.equal(state.stats.agentRuns, 3)
    assert.deepEqual(runtime.calls.map((call) => call.role), ['planner', 'planner'])
    assert.equal(spawnCalls.length, 1)
    assert.equal(spawnCalls[0].parent, plannerParent)
    assert.equal(spawnCalls[0].agentPreset, 'vulfinder-worker')
    assert.equal(spawnCalls[0].maxDepth, 2)
    assert.equal(plannerTurns, 2)
  } finally {
    await service.close()
  }
})

test('DshSubagentRuntime passes the role preset, parent and caller delivery', async () => {
  const calls = []
  let disposed = 0
  const subagents = {
    startActivation(request) {
      calls.push(request)
      return {
        childId: 'child-1',
        name: 'vulfinder-planner',
        result: Promise.resolve({ text: 'planned' }),
        dispose: () => { disposed += 1 },
      }
    },
  }
  const parent = { id: 'main-agent' }
  const runtime = new DshSubagentRuntime({
    subagents,
    parent,
    presets: { planner: 'vulfinder-planner', worker: 'vulfinder-worker' },
  })
  const result = await runtime.run({ role: 'planner', prompt: 'plan it', signal: new AbortController().signal })
  assert.equal(calls.length, 1)
  assert.equal(calls[0].agentPreset, 'vulfinder-planner')
  assert.equal(calls[0].parent, parent)
  assert.equal(calls[0].provider, 'spawn')
  assert.equal(calls[0].delivery, 'caller')
  assert.equal(calls[0].prompt[0].text, 'plan it')
  assert.equal(result.text, 'planned')
  assert.equal(result.childId, 'child-1')
  assert.equal(disposed, 0)
})

test('role plugins register only their role tools and require task_id', async () => {
  const definitions = []
  const tools = {
    register(definition) {
      definitions.push(definition)
      return () => {}
    },
  }
  const dispose = registerRoleTools({ tools, role: 'planner' })
  const names = definitions.map((definition) => definition.name)
  assert.equal(names.includes('run_command'), false)
  assert.equal(names.includes('add_intent'), true)
  assert.equal(names.includes('spawn_worker'), true)
  assert.equal(definitions.every((definition) => definition.parameters.required.includes('task_id')), true)
  await dispose()
})

test('spawn_worker passes the calling Planner agent as the Worker parent', async () => {
  const taskId = 'task-spawn-worker-tool'
  const parent = { id: 'planner-agent' }
  const subagents = { name: 'planner-scope-subagents' }
  const calls = []
  const service = {
    store: { taskId },
    closed: false,
    ownedElsewhere: false,
    async enqueueWorker(request) {
      calls.push(request)
      return { queued: false, status: 'queued', intentId: request.intentId }
    },
  }
  registerService(service)
  const definitions = []
  const dispose = registerRoleTools({
    tools: {
      register(definition) {
        definitions.push(definition)
        return () => {}
      },
    },
    role: 'planner',
    getSubagents: () => subagents,
    workerPreset: 'vulfinder-worker',
  })
  try {
    const spawn = definitions.find((definition) => definition.name === 'spawn_worker')
    const result = await spawn.execute(
      { task_id: taskId, intent_id: 'intent-1' },
      { agent: parent, signal: null },
    )
    assert.deepEqual(result, { queued: false, status: 'queued', intentId: 'intent-1' })
    assert.equal(calls.length, 1)
    assert.equal(calls[0].parent, parent)
    assert.equal(calls[0].subagents, subagents)
    assert.equal(calls[0].preset, 'vulfinder-worker')
  } finally {
    await dispose()
    unregisterService(service)
  }
})
