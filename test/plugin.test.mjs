import assert from 'node:assert/strict'
import { mkdtemp, rm } from 'node:fs/promises'
import os from 'node:os'
import path from 'node:path'
import test from 'node:test'
import { FakeModelGateway } from '../src/model.mjs'
import { apply, registerVulfinderTools } from '../src/plugin.mjs'
import { TaskStore } from '../src/store.mjs'
import { resolveService } from '../src/registry.mjs'

const EXPECTED = [
  'vulfinder_start',
  'vulfinder_status',
  'vulfinder_config',
  'vulfinder_hint',
  'vulfinder_pause',
  'vulfinder_resume',
  'vulfinder_cancel',
]

test('real DSH tools.register receives the seven Main tools', async (t) => {
  const dir = await mkdtemp(path.join(os.tmpdir(), 'vulfinder-plugin-'))
  t.after(() => rm(dir, { recursive: true, force: true }))
  const definitions = []
  const tools = {
    register(definition) {
      assert.equal(typeof definition.execute, 'function')
      assert.equal(typeof definition.output.render, 'function')
      assert.equal(definition.output.schema.type, 'object')
      definitions.push(definition)
      return () => {}
    },
  }
  const dispose = registerVulfinderTools({
    tools,
    dir,
    gatewayFactory: () => new FakeModelGateway(() => ({ content: 'unused' })),
  })
  const names = definitions.map((definition) => definition.name)
  assert.deepEqual(names.sort(), [...EXPECTED].sort())
  assert.equal(new Set(names).size, 7)
  assert.equal(names.includes('run_code'), false)
  const start = definitions.find((definition) => definition.name === 'vulfinder_start')
  assert.equal(start.parameters.properties.task_dir.type, 'string')
  assert.equal(start.parameters.required.includes('task_dir'), false)
  const status = definitions.find((definition) => definition.name === 'vulfinder_status')
  assert.equal(status.parameters.required.includes('task_id'), true)
  assert.match(status.output.render({}, { status: 'running' })[0].text, /running/)
  await dispose()
})

test('apply mounts through ctx.inject and exposes a disposer', async (t) => {
  const dir = await mkdtemp(path.join(os.tmpdir(), 'vulfinder-apply-'))
  t.after(() => rm(dir, { recursive: true, force: true }))
  const definitions = []
  let disposed = false
  const ctx = {
    tools: {
      register(definition) {
        definitions.push(definition)
        return () => {}
      },
    },
    inject(services, callback) {
      if (services.includes('agents') || services.includes('sessions') || services.includes('sessionQuery')) return
      assert.equal(Array.isArray(services), true)
      if (services.includes('subagents')) return
      if (services.includes('agentPresets')) {
        callback({ agentPresets: { list: async () => [] } })
        return
      }
      if (services.includes('llm')) {
        callback({ llm: { listProviders: () => [], listModels: async () => [] } })
        return
      }
      if (services.includes('agentDefaultModel')) {
        callback({ agentDefaultModel: { currentSelection: () => null } })
        return
      }
      if (services.includes('webServer')) {
        callback({
          webServer: {
            register(options) {
              assert.equal(options.kind, 'prefix')
              assert.equal(options.path, '/vulfinder')
              assert.equal(typeof options.handler, 'function')
              return () => {}
            },
          },
        })
        return
      }
      assert.deepEqual(services, ['tools'])
      callback({ tools: ctx.tools, logger: null })
    },
    effect(factory) {
      const disposer = factory()
      assert.equal(typeof disposer, 'function')
    },
    logger: null,
  }
  const dispose = await apply(ctx, {
    dir,
    gatewayFactory: () => new FakeModelGateway(() => ({ content: 'unused' })),
  })
  assert.equal(definitions.length, 7)
  assert.equal(typeof dispose, 'function')
  disposed = true
  await dispose()
  assert.equal(disposed, true)
})

test('plugin injects the live Harness default selection independently of Main and Planner routes', async t => {
  const dir = await mkdtemp(path.join(os.tmpdir(), 'vulfinder-plugin-models-'))
  const store = await TaskStore.create(dir, {
    taskId: 'task-plugin-model-selection', goal: 'Resolve defaults from host service',
    roleModels: { planner: 'anthropic/claude-planner' },
  })
  await store.patchTask({ status: 'paused_error' })
  await store.close()
  const definitions = new Map()
  let selection = { provider: 'deepseek', model: 'host-default', reasoningEffort: 'high' }
  let mainRoute = { provider: 'anthropic', model: 'main-override' }
  const main = { id: 'main', options: { provider: 'anthropic', model: 'old-main-route' },
    session: { requestHeader: () => ({ config: mainRoute }) } }
  const services = {
    tools: { register(definition) { definitions.set(definition.name, definition); return () => {} } },
    subagents: { startActivation() { throw new Error('No model requests in this test') } },
    agentDefaultModel: { currentSelection: () => selection },
  }
  const dispose = await apply({ inject(names, callback) {
    const name = names[0]
    if (services[name]) callback({ [name]: services[name] })
  } }, { dir })
  t.after(async () => { await dispose(); await rm(dir, { recursive: true, force: true }) })
  await definitions.get('vulfinder_status').execute({ task_id: store.taskId }, { agent: main })
  const service = resolveService(store.taskId)
  assert.deepEqual(service.runtime.resolveModelOptions(service.modelForRole('worker')), selection)
  assert.deepEqual(service.runtime.resolveModelOptions(service.modelForRole('planner')), { provider: 'anthropic', model: 'claude-planner' })
  selection = { provider: 'deepseek', model: 'new-default' }
  assert.equal(service.runtime.resolveModelOptions(null).model, 'new-default')
  selection = null
  mainRoute = { provider: 'main-provider', model: 'current-main-route' }
  const fallback = service.runtime.resolveModelOptions(null)
  assert.equal(fallback.provider, 'main-provider')
  assert.equal(fallback.model, 'current-main-route', 'older-host fallback uses Main request header, never a child Planner')
})
