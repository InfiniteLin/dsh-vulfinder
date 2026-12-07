import assert from 'node:assert/strict'
import { mkdtemp, mkdir, rm, writeFile } from 'node:fs/promises'
import os from 'node:os'
import path from 'node:path'
import test from 'node:test'
import { VulfinderService } from '../src/service.mjs'
import { TaskStore } from '../src/store.mjs'
import { ToolRuntime } from '../src/tools/runtime.mjs'
import { newId } from '../src/util.mjs'

async function fixture(t) {
  const dir = await mkdtemp(path.join(os.tmpdir(), 'vulfinder-taskdir-'))
  const taskDir = path.join(dir, 'benchmark')
  await mkdir(taskDir)
  await writeFile(path.join(taskDir, 'README.md'), '# Benchmark\n\nTarget: http://127.0.0.1:8080\nRule: one repo at a time.\n')
  await writeFile(path.join(taskDir, 'rules.txt'), 'do not leave scope\n')
  await writeFile(path.join(dir, 'outside.txt'), 'outside secret\n')
  t.after(() => rm(dir, { recursive: true, force: true }))
  return { dir, taskDir, storeDir: path.join(dir, 'tasks') }
}

function plannerRuntime(store) {
  return new ToolRuntime({
    store,
    service: { config: {}, assertBudget() {} },
    role: 'planner',
  })
}

test('Planner can list and read only inside task_dir', async (t) => {
  const { taskDir, storeDir } = await fixture(t)
  const store = await TaskStore.create(storeDir, {
    taskId: newId('task'),
    goal: 'read the benchmark brief',
    taskDir,
    scope: ['127.0.0.1'],
    constraints: [],
  })
  t.after(() => store.close())
  const runtime = plannerRuntime(store)

  const list = await runtime.execute('list_task_dir', {})
  assert.equal(list.error, undefined)
  assert.deepEqual(list.entries.map((entry) => entry.name), ['README.md', 'rules.txt'])

  const readme = await runtime.execute('read_task_file', { path: 'README.md' })
  assert.equal(readme.error, undefined)
  assert.match(readme.content, /Target: http:\/\/127\.0\.0\.1:8080/)
  assert.equal(readme.path, 'README.md')

  const nested = await runtime.execute('list_task_dir', { path: '.' })
  assert.equal(nested.truncated, false)

  const absolute = await runtime.execute('read_task_file', { path: path.join(taskDir, 'README.md') })
  assert.match(absolute.error, /relative path/)

  const traversal = await runtime.execute('read_task_file', { path: '../outside.txt' })
  assert.match(traversal.error, /escapes task_dir/)
})

test('task_dir reads fail clearly when no task directory was supplied', async (t) => {
  const { storeDir } = await fixture(t)
  const store = await TaskStore.create(storeDir, {
    taskId: newId('task'),
    goal: 'no task dir',
    scope: ['127.0.0.1'],
    constraints: [],
  })
  t.after(() => store.close())
  const runtime = plannerRuntime(store)
  const result = await runtime.execute('read_task_file', { path: 'README.md' })
  assert.match(result.error, /no task_dir/)
})

test('service start rejects a task_dir that is not a readable directory', async (t) => {
  const { dir } = await fixture(t)
  await assert.rejects(
    () => VulfinderService.start({
      dir: path.join(dir, 'tasks'),
      taskDir: path.join(dir, 'missing-task-dir'),
      goal: 'reject bad task dir',
      scope: ['127.0.0.1'],
      runtime: { run: async () => ({ text: 'unused' }) },
    }),
    /task_dir is not a readable directory/,
  )
})

test('task_dir is persisted in the graph snapshot', async (t) => {
  const { taskDir, storeDir } = await fixture(t)
  const taskId = newId('task')
  const store = await TaskStore.create(storeDir, {
    taskId,
    goal: 'persist task dir',
    taskDir,
    scope: ['127.0.0.1'],
    constraints: [],
  })
  await store.close()

  const reopened = new TaskStore(storeDir, taskId)
  await reopened.open()
  t.after(() => reopened.close())
  assert.equal(reopened.state.taskDir, taskDir)
})
