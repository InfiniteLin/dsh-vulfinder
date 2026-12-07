import assert from 'node:assert/strict'
import { mkdtemp, rm } from 'node:fs/promises'
import os from 'node:os'
import path from 'node:path'
import test from 'node:test'
import { registerRoleTools } from '../src/role-tools.mjs'
import { registerService, unregisterService } from '../src/registry.mjs'
import { TaskStore } from '../src/store.mjs'
import { newId } from '../src/util.mjs'

test('role tool output is always an object even when the runtime returns an array', async (t) => {
  const dir = await mkdtemp(path.join(os.tmpdir(), 'vulfinder-role-output-'))
  const taskId = newId('task')
  const store = await TaskStore.create(dir, { taskId, goal: 'role output shape', scope: ['127.0.0.1'] })
  const service = { store, closed: false, ownedElsewhere: false, config: {}, assertBudget() {} }
  registerService(service)
  const registered = []
  const tools = {
    register(definition) {
      registered.push(definition)
      return () => {}
    },
  }
  t.after(async () => {
    unregisterService(service)
    await store.close()
    await rm(dir, { recursive: true, force: true })
  })
  await registerRoleTools({ tools, role: 'planner' })
  const addIntent = registered.find((tool) => tool.name === 'add_intent')
  assert.ok(addIntent)
  const value = await addIntent.execute(
    { task_id: taskId, intents: [{ summary: 'role output contract', priority: 8 }] },
    { signal: new AbortController().signal },
  )
  assert.equal(Array.isArray(value), false)
  assert.equal(value.intents.length, 1)
  assert.equal(value.intents[0].status, 'pending')
  assert.equal(typeof addIntent.output.schema, 'object')
  assert.equal(addIntent.output.schema.type, 'object')
})
