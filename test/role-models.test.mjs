import assert from 'node:assert/strict'
import { createServer } from 'node:http'
import { mkdtemp, rm } from 'node:fs/promises'
import os from 'node:os'
import path from 'node:path'
import test from 'node:test'
import { normalizeRoleModels } from '../src/role-models.mjs'
import { StorageSettings } from '../src/storage-settings.mjs'
import { createVulfinderHttpHandler } from '../src/http.mjs'
import { DshModelGateway, FakeModelGateway } from '../src/model.mjs'
import { VulfinderService } from '../src/service.mjs'
import { DshSubagentRuntime } from '../src/subagent.mjs'
import { TaskStore } from '../src/store.mjs'
import { addEvidence, addFinding, addIntent } from '../src/graph.mjs'

test('normalizeRoleModels validates role keys and preserves defaults across StorageSettings writes', async (t) => {
  assert.deepEqual(normalizeRoleModels(null), {
    planner: null,
    worker: null,
    verifier: null,
    builder: null,
  })
  assert.deepEqual(normalizeRoleModels({ planner: 'deepseek/deepseek-reasoner', worker: '' }), {
    planner: 'deepseek/deepseek-reasoner',
    worker: null,
    verifier: null,
    builder: null,
  })
  assert.throws(() => normalizeRoleModels({ main: 'deepseek/deepseek-chat' }), /unknown role/)
  assert.throws(() => normalizeRoleModels({ planner: 123 }), /string or null/)

  const root = await mkdtemp(path.join(os.tmpdir(), 'vulfinder-role-models-'))
  t.after(() => rm(root, { recursive: true, force: true }))
  const settings = new StorageSettings(root)

  await settings.saveDefaultRoleModels({
    planner: 'deepseek/deepseek-reasoner',
    worker: 'openai/gpt-5.4',
    verifier: 'anthropic/claude-sonnet-4',
    builder: null,
  })
  await settings.saveDefaultWorkerLimit(5)
  const loaded = await settings.get()
  assert.equal(loaded.defaultWorkerLimit, 5)
  assert.deepEqual(loaded.defaultRoleModels, {
    planner: 'deepseek/deepseek-reasoner',
    worker: 'openai/gpt-5.4',
    verifier: 'anthropic/claude-sonnet-4',
    builder: null,
  })
})

test('HTTP /api/models lists host models and /api/role-models updates defaults and task roleModels', async (t) => {
  const root = await mkdtemp(path.join(os.tmpdir(), 'vulfinder-role-models-http-'))
  t.after(() => rm(root, { recursive: true, force: true }))

  const gateway = new FakeModelGateway([
    () => ({ content: 'done', toolCalls: [] }),
  ])
  const service = await VulfinderService.start({
    dir: root,
    goal: 'Test role model assignment',
    scope: ['127.0.0.1'],
    model: 'deepseek/deepseek-chat',
    roleModels: { planner: 'deepseek/deepseek-reasoner' },
    gateway,
  })
  await service.pause().catch(() => {})
  t.after(() => service.close().catch(() => {}))

  assert.equal(service.modelForRole('planner'), 'deepseek/deepseek-reasoner')
  assert.equal(service.modelForRole('worker'), 'deepseek/deepseek-chat')

  const handler = createVulfinderHttpHandler({
    dir: root,
    models: async () => ({
      available: true,
      defaultModel: 'deepseek/deepseek-chat',
      models: [
        { value: 'deepseek/deepseek-chat', provider: 'deepseek', providerName: 'DeepSeek', id: 'deepseek-chat', name: 'DeepSeek Chat' },
        { value: 'deepseek/deepseek-reasoner', provider: 'deepseek', providerName: 'DeepSeek', id: 'deepseek-reasoner', name: 'DeepSeek Reasoner' },
      ],
    }),
  })
  const server = createServer(handler)
  await new Promise((resolve) => server.listen(0, '127.0.0.1', resolve))
  t.after(() => new Promise((resolve) => server.close(resolve)))
  const base = `http://127.0.0.1:${server.address().port}/vulfinder/api`

  const modelsRes = await (await fetch(`${base}/models`)).json()
  assert.equal(modelsRes.available, true)
  assert.equal(modelsRes.defaultModel, 'deepseek/deepseek-chat')
  assert.equal(modelsRes.models.length, 2)

  const badOrigin = await fetch(`${base}/role-models`, {
    method: 'POST',
    headers: { 'content-type': 'application/json', origin: 'https://evil.example' },
    body: JSON.stringify({ saveDefault: true, roleModels: { planner: 'deepseek/deepseek-reasoner' } }),
  })
  assert.equal(badOrigin.status, 403)

  const updateRes = await fetch(`${base}/role-models`, {
    method: 'POST',
    headers: { 'content-type': 'application/json' },
    body: JSON.stringify({
      taskId: service.store.taskId,
      saveDefault: true,
      roleModels: {
        planner: 'deepseek/deepseek-reasoner',
        worker: 'deepseek/deepseek-chat',
        verifier: 'deepseek/deepseek-reasoner',
        builder: null,
      },
    }),
  })
  assert.equal(updateRes.status, 200)
  const updated = await updateRes.json()
  assert.equal(updated.appliedToTask, true)
  assert.equal(updated.roleModels.verifier, 'deepseek/deepseek-reasoner')
  assert.equal(service.modelForRole('verifier'), 'deepseek/deepseek-reasoner')
  assert.equal(service.modelForRole('builder'), 'deepseek/deepseek-chat')

  const stateRes = await (await fetch(`${base}/state?taskId=${service.store.taskId}`)).json()
  assert.equal(stateRes.roleModels.verifier, 'deepseek/deepseek-reasoner')
})

test('DshSubagentRuntime and DshModelGateway apply per-role provider/model overrides', async () => {
  const runtime = new DshSubagentRuntime({
    subagents: { async startActivation() { throw new Error('unused') } },
    parent: { id: 'main-agent' },
  })
  const prepared = runtime.prepareActivationRequest({
    role: 'verifier',
    prompt: 'verify',
    model: 'anthropic/claude-sonnet-4',
  })
  assert.deepEqual(prepared.request.agentOptions, {
    provider: 'anthropic',
    model: 'claude-sonnet-4',
  })

  const gateway = new DshModelGateway({
    llm: { stream() { throw new Error('unused') } },
    agentDefaultModel: { currentSelection: () => ({ provider: 'deepseek', model: 'deepseek-chat' }) },
  })
  assert.deepEqual(await gateway.selection('openai/gpt-5.4'), {
    provider: 'openai',
    model: 'gpt-5.4',
  })
  assert.deepEqual(await gateway.selection(null), {
    provider: 'deepseek',
    model: 'deepseek-chat',
    reasoningEffort: undefined,
  })
})

test('Planner-only Claude override does not propagate to its Worker, Verifier or Builder children', async t => {
  const root = await mkdtemp(path.join(os.tmpdir(), 'vulfinder-role-inheritance-'))
  const store = await TaskStore.create(root, {
    taskId: 'task-role-inheritance', goal: 'Keep role model routes independent',
    roleModels: { planner: 'anthropic/claude-sonnet' },
  })
  let selection = { provider: 'deepseek', model: 'deepseek-chat', reasoningEffort: 'high' }
  const calls = []
  const subagents = { startActivation(request) {
    // DSH merges explicit agentOptions over the delegating parent's route.
    const options = { ...request.parent.options, ...request.agentOptions }
    const child = { id: `child-${calls.length}`, options }
    calls.push({ request, child })
    return { childId: child.id, result: Promise.resolve({ text: 'fixture finished' }), async dispose() {} }
  } }
  const runtime = new DshSubagentRuntime({
    subagents, parent: { id: 'main', options: { provider: 'deepseek', model: 'deepseek-chat' } },
    getDefaultModel: () => selection,
  })
  const service = new VulfinderService({ store, runtime })
  t.after(async () => { await service.close(); await rm(root, { recursive: true, force: true }) })
  await service.runAgent('planner', { prompt: 'Plan' })
  const planner = calls[0].child
  assert.equal(planner.options.provider, 'anthropic')
  assert.equal(planner.options.model, 'claude-sonnet')
  const { intent } = await addIntent(store, { summary: 'Explore one route' })
  await service.runWorkerAsPlanner({ intentId: intent.id, parent: planner, subagents })
  const evidence = await addEvidence(store, { summary: 'fixture evidence', content: 'fixture' })
  const finding = await addFinding(store, { title: 'Candidate fixture finding', evidence_ids: [evidence.id] }, intent.id)
  await service.runVerifierJob({ findingId: finding.id, parent: planner, subagents })
  await service.runBuilderJob({ targetPath: '.', instructions: 'fixture only', parent: planner, subagents })
  assert.equal(calls.length, 4)
  for (const { request, child } of calls.slice(1)) {
    assert.equal(request.parent.id, planner.id, 'preserve actual delegation lineage')
    assert.deepEqual(request.agentOptions, selection, 'pass a complete host-default route instead of omitting options')
    assert.equal(child.options.provider, 'deepseek')
    assert.equal(child.options.model, 'deepseek-chat')
  }

  await service.setRoleModels({ planner: 'anthropic/claude-sonnet', worker: 'openai/worker-model' })
  const explicit = (await addIntent(store, { summary: 'Use explicit Worker model' })).intent
  await service.runWorkerAsPlanner({ intentId: explicit.id, parent: planner, subagents })
  assert.deepEqual(calls.at(-1).request.agentOptions, { provider: 'openai', model: 'worker-model' })

  await service.setRoleModels({ planner: 'anthropic/claude-sonnet' })
  selection = { provider: 'deepseek-next', model: 'next-default', reasoningEffort: 'low' }
  const follow = (await addIntent(store, { summary: 'Clear override and follow changed host default' })).intent
  await service.runWorkerAsPlanner({ intentId: follow.id, parent: planner, subagents })
  assert.deepEqual(calls.at(-1).request.agentOptions, selection)

  await store.patchTask({ model: 'task-provider/task-base' })
  const taskOverride = (await addIntent(store, { summary: 'Task-wide explicit model remains the fallback' })).intent
  await service.runWorkerAsPlanner({ intentId: taskOverride.id, parent: planner, subagents })
  assert.deepEqual(calls.at(-1).request.agentOptions, { provider: 'task-provider', model: 'task-base' })
})

test('default model selection clears inherited reasoning and bare model ids use the default provider', () => {
  const runtime = new DshSubagentRuntime({
    subagents: { startActivation() {} }, parent: { id: 'claude-planner' },
    getDefaultModel: () => ({ provider: 'deepseek', model: 'default-model' }),
  })
  const options = runtime.prepareActivationRequest({ role: 'worker', prompt: 'Explore' }).request.agentOptions
  assert.equal(options.provider, 'deepseek')
  assert.equal(options.model, 'default-model')
  assert.ok(Object.hasOwn(options, 'reasoningEffort'))
  assert.equal(options.reasoningEffort, undefined)
  assert.deepEqual(runtime.resolveModelOptions('some-model'), { provider: 'deepseek', model: 'some-model' })
  runtime.getDefaultModel = () => null
  assert.throws(() => runtime.resolveModelOptions(null), /默认模型/)
  assert.deepEqual(runtime.resolveModelOptions('explicit/model'), { provider: 'explicit', model: 'model' })
})

test('persistent Planner rotates when its default route changes but keeps an explicit role override', async t => {
  const root = await mkdtemp(path.join(os.tmpdir(), 'vulfinder-default-rotation-'))
  const store = await TaskStore.create(root, { taskId: 'task-default-rotation', goal: 'Track default model changes' })
  let selection = { provider: 'deepseek', model: 'default-a', reasoningEffort: 'high' }
  const opened = []
  const runtime = new DshSubagentRuntime({ subagents: { startActivation() {} }, parent: {}, getDefaultModel: () => selection })
  runtime.openSession = async request => {
    opened.push(runtime.resolveModelOptions(request.model))
    return { childId: `planner-${opened.length}`, reusable: true, closed: false, firstRound: {},
      async send() { return {} }, async close() {} }
  }
  const service = new VulfinderService({ store, runtime })
  t.after(async () => { await service.close(); await rm(root, { recursive: true, force: true }) })
  const args = { buildInitialPrompt: async () => 'initial', buildDeltaPrompt: () => 'delta', captureWatermark: () => ({}) }
  await service.runPlannerSessionRound(args)
  await service.runPlannerSessionRound(args)
  assert.equal(opened.length, 1)
  selection = { provider: 'deepseek', model: 'default-b', reasoningEffort: 'low' }
  await service.runPlannerSessionRound(args)
  assert.equal(opened.length, 2)
  assert.deepEqual(opened.at(-1), selection)
  await service.setRoleModels({ planner: 'anthropic/claude-sonnet' })
  await service.runPlannerSessionRound(args)
  selection = { provider: 'deepseek', model: 'default-c' }
  await service.runPlannerSessionRound(args)
  assert.equal(opened.length, 3, 'changing host default does not replace an explicitly pinned Planner')
  assert.deepEqual(opened.at(-1), { provider: 'anthropic', model: 'claude-sonnet' })
})
