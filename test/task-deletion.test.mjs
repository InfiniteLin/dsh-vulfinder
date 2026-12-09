import assert from 'node:assert/strict'
import { createServer } from 'node:http'
import { access, mkdtemp, readFile, readdir, rm, symlink, writeFile } from 'node:fs/promises'
import os from 'node:os'
import path from 'node:path'
import test from 'node:test'
import { TaskStore } from '../src/store.mjs'
import { VulfinderService } from '../src/service.mjs'
import { registerService, resolveService, unregisterService } from '../src/registry.mjs'
import { createVulfinderHttpHandler } from '../src/http.mjs'

async function fixture(t) {
  const root = await mkdtemp(path.join(os.tmpdir(), 'vulfinder-delete-'))
  t.after(() => rm(root, { recursive: true, force: true }))
  const server = createServer(createVulfinderHttpHandler({ dir: root }))
  await new Promise(resolve => server.listen(0, '127.0.0.1', resolve))
  t.after(() => new Promise(resolve => { server.closeAllConnections(); server.close(resolve) }))
  const base = `http://127.0.0.1:${server.address().port}/vulfinder/api`
  return { root, base, post: (taskId, options = {}) => fetch(`${base}/delete`, {
    method: 'POST', headers: { 'content-type': 'application/json' }, body: JSON.stringify({ taskId }), ...options,
  }) }
}

test('deleting history removes it from all console reads and preserves artifacts in trash', async t => {
  const { root, base, post } = await fixture(t)
  const store = await TaskStore.create(root, { taskId: 'task-delete-history', goal: 'Delete history', taskDir: root })
  await store.patchTask({ status: 'paused_error' })
  await writeFile(path.join(store.dir, 'artifacts', 'evidence.txt'), 'preserve me')
  await writeFile(path.join(root, 'source.txt'), 'target workspace')
  await store.close()
  const other = await TaskStore.create(root, { taskId: 'task-keep', goal: 'Keep other task' })
  await other.close()
  const responses = await Promise.all([post(store.taskId), post(store.taskId)])
  assert.ok(responses.every(response => response.status === 200))
  const [first, second] = await Promise.all(responses.map(response => response.json()))
  assert.equal(first.deleted, true)
  assert.equal(first.trashDir, second.trashDir, 'duplicate requests share one move')
  assert.equal(await readFile(path.join(first.trashDir, 'artifacts', 'evidence.txt'), 'utf8'), 'preserve me')
  assert.equal(await readFile(path.join(root, 'source.txt'), 'utf8'), 'target workspace')
  await assert.rejects(access(store.dir), { code: 'ENOENT' })
  assert.throws(() => resolveService(store.taskId), /not active/)
  const list = await (await fetch(`${base}/tasks`)).json()
  assert.deepEqual(list.tasks.map(task => task.taskId), ['task-keep'])
  assert.equal((await fetch(`${base}/state?taskId=${store.taskId}`)).status, 404)
  assert.equal((await post(store.taskId)).status, 404)
})

test('delete stops running sessions, refuses partial cleanup, and succeeds on retry', async t => {
  const { root, post } = await fixture(t)
  const store = await TaskStore.create(root, { taskId: 'task-delete-running', goal: 'Stop before delete' })
  let fail = true, interrupted = 0, mainStopped = 0
  const runtime = { async run() {}, async disposeAll() { if (fail) throw new Error('cleanup failed') }, async terminateSessions() { interrupted++ } }
  const service = new VulfinderService({ store, runtime, mainAgent: { cancel() { mainStopped++ }, async whenIdle() {} } })
  registerService(service)
  t.after(async () => { fail = false; await service.close() })
  const first = await post(store.taskId)
  assert.equal(first.status, 500)
  assert.match((await first.json()).error, /cleanup failed/)
  await access(store.dir)
  assert.equal(store.state.terminationStatus, 'failed')
  fail = false
  const second = await post(store.taskId)
  assert.equal(second.status, 200)
  assert.equal((await second.json()).deleted, true)
  assert.equal(mainStopped, 2)
  assert.equal(interrupted, 2)
  await assert.rejects(service.resume(), /closed/)
  await assert.rejects(store.patchTask({ status: 'running' }), /deleted/)
  await assert.rejects(access(store.dir), { code: 'ENOENT' })
})

test('deleting a completed task stops its child sessions without interrupting Main again', async t => {
  const { root, post } = await fixture(t)
  const store = await TaskStore.create(root, { taskId: 'task-delete-complete', goal: 'Completed task' })
  await store.patchTask({ status: 'done' })
  let children = 0, main = 0
  const runtime = { async run() {}, async disposeAll() {}, async terminateSessions() { children++ } }
  const service = new VulfinderService({ store, runtime, mainAgent: { cancel() { main++ } } })
  registerService(service)
  t.after(() => service.close())
  assert.equal((await post(store.taskId)).status, 200)
  assert.equal(children, 1)
  assert.equal(main, 0)
})

test('delete validates requests and refuses other owners or linked task directories', async t => {
  const { root, post } = await fixture(t)
  for (const [options, expected] of [
    [{ method: 'GET', body: undefined }, 405], [{ headers: { 'content-type': 'text/plain' } }, 415],
    [{ headers: { 'content-type': 'application/json', origin: 'https://unrelated.example' } }, 403],
    [{ body: '{' }, 400], [{ body: '{}' }, 400], [{ body: '{"taskId":"../escape"}' }, 400],
  ]) assert.equal((await post('task-id', options)).status, expected)
  const other = { store: { taskId: 'task-other' }, ownedElsewhere: true }
  registerService(other)
  t.after(() => unregisterService(other))
  assert.equal((await post('task-other')).status, 409)
  const store = await TaskStore.create(root, { taskId: 'task-source', goal: 'Do not follow links' })
  await store.close()
  await symlink(store.dir, path.join(root, 'tasks', 'task-linked'), process.platform === 'win32' ? 'junction' : 'dir')
  const linked = await new TaskStore(root, 'task-linked').open()
  await assert.rejects(linked.moveToTrash(), /linked/)
  await access(store.dir)
  assert.equal((await readdir(path.join(root, 'tasks'))).length, 2)
})
