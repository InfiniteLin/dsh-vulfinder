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
