import assert from 'node:assert/strict'
import test from 'node:test'
import { mkdtemp, mkdir, readFile, readdir, realpath, rm, symlink, writeFile } from 'node:fs/promises'
import os from 'node:os'
import path from 'node:path'
import { clearStorageCache, emptyTrash, migrateStorageRoot, storageUsage } from '../src/storage-usage.mjs'
import { StorageSettings } from '../src/storage-settings.mjs'
import { createVulfinderHttpHandler } from '../src/http.mjs'
import { TaskStore } from '../src/store.mjs'
import { runArgv, taskStorageEnv } from '../src/tools/runtime.mjs'

async function fixture(t) {
  const parent = await realpath(os.tmpdir())
  const root = await mkdtemp(path.join(parent, 'storage-summary-test-'))
  t.after(async () => {
    assert.equal(await realpath(root), root)
    assert.equal(path.dirname(root), parent)
    assert.ok(path.basename(root).startsWith('storage-summary-test-'))
    await rm(root, { recursive: true })
  })
  return root
}

test('empty storage is read-only and does not create directories', async t => {
  const root = await fixture(t)
  const { tasks, trash } = await storageUsage(root)
  assert.deepEqual(tasks, { bytes: 0, count: 0, partial: false })
  assert.deepEqual(trash, { bytes: 0, count: 0, partial: false, records: [] })
  assert.deepEqual(await readdir(root), [])
  await assert.rejects(storageUsage(path.join(root, 'missing')), /无法统计/)
})

test('summary separates recognized data from other files without returning filenames or contents', async t => {
  const root = await fixture(t)
  const item = path.join(root, 'tasks', 'sample')
  const archived = path.join(root, '.trash', 'old-task-deleted-12345678-abcd-1234-abcd-123456789abc')
  await mkdir(path.join(item, '示例'), { recursive: true })
  await mkdir(archived, { recursive: true })
  await mkdir(path.join(root, 'tasks', 'other'))
  await mkdir(path.join(root, '.trash', 'other'))
  await writeFile(path.join(item, 'state.json'), '{}')
  await writeFile(path.join(item, '示例', 'private-name.txt'), 'PRIVATE')
  await writeFile(path.join(root, 'tasks', 'other', 'unrelated'), 'ignore')
  await writeFile(path.join(root, '.trash', 'other', 'state.json'), 'ignore')
  await writeFile(path.join(archived, 'events.jsonl'), 'private log')
  const result = await storageUsage(root)
  assert.deepEqual(result.tasks, { bytes: 9, count: 1, partial: false })
  assert.equal(result.trash.count, 1)
  assert.equal(result.trash.bytes, 11)
  assert.equal(result.trash.records[0].taskId, 'old-task')
  assert.equal(result.trash.records[0].bytes, 11)
  assert.ok(result.trash.records[0].modifiedAt > 0)
  assert.doesNotMatch(JSON.stringify(result), /private-name|PRIVATE|private log/)
  assert.equal(await readFile(path.join(archived, 'events.jsonl'), 'utf8'), 'private log')
  assert.equal((await storageUsage(root, { entryLimit: 1 })).tasks.partial, true)
  assert.equal((await storageUsage(root, { signal: AbortSignal.abort() })).trash.partial, true)
})

test('links are skipped, totals are marked incomplete and the linked data remains untouched', async t => {
  const root = await fixture(t)
  const other = path.join(root, 'other')
  const item = path.join(root, 'tasks', 'one')
  await mkdir(item, { recursive: true })
  await mkdir(other)
  await writeFile(path.join(item, 'state.json'), '{}')
  await writeFile(path.join(other, 'untouched'), 'keep')
  const linkType = process.platform === 'win32' ? 'junction' : 'dir'
  await symlink(other, path.join(item, 'linked'), linkType)
  await symlink(other, path.join(root, '.trash'), linkType)
  const result = await storageUsage(root)
  assert.equal(result.tasks.bytes, 2)
  assert.equal(result.tasks.partial, true)
  assert.equal(result.trash.count, 0)
  assert.equal(result.trash.partial, true)
  assert.equal(await readFile(path.join(other, 'untouched'), 'utf8'), 'keep')
})

test('only saved storage locations can be selected through the read-only summary', async t => {
  const dir = await fixture(t)
  const previous = path.join(dir, 'previous')
  await mkdir(previous)
  await writeFile(path.join(dir, 'console-settings.json'), JSON.stringify({ storageRoots: [previous] }))
  const handler = createVulfinderHttpHandler({ dir })
  async function request(index, method = 'GET', site = 'same-origin') {
    const res = { setHeader() {}, end(body) { this.body = JSON.parse(body) } }
    const headers = { 'x-storage-summary': '1', 'sec-fetch-site': site }
    await handler({ url: '/vulfinder/api/storage-usage?index=' + index, method, headers }, res)
    return res
  }
  assert.equal((await request('0')).body.root, dir)
  assert.equal((await request('1')).body.root, previous)
  assert.equal((await request('2')).statusCode, 404)
  assert.equal((await request('not-an-index')).statusCode, 400)
  assert.equal((await request('0', 'POST')).statusCode, 405)
  assert.equal((await request('0', 'GET', 'cross-site')).statusCode, 403)
  assert.deepEqual(await readdir(previous), [])
})

test('taskStorageEnv and runArgv redirect TEMP/TMP and package caches into storage root without polluting os.tmpdir parent', async t => {
  const root = await fixture(t)
  const store = await TaskStore.create(root, { taskId: 'task-env-check', goal: 'Check env', scope: [] })
  t.after(() => store.close())

  const { tmpDir, cacheRoot, env } = taskStorageEnv(store)
  assert.equal(tmpDir, path.join(store.dir, 'artifacts', 'tmp'))
  assert.equal(cacheRoot, path.join(root, '.vulfinder-cache'))
  assert.equal(env.TMP, tmpDir)
  assert.equal(env.TEMP, tmpDir)
  assert.equal(env.TMPDIR, tmpDir)
  assert.equal(env.npm_config_cache, path.join(root, '.vulfinder-cache', 'npm'))
  assert.equal(env.PIP_CACHE_DIR, path.join(root, '.vulfinder-cache', 'pip'))
  assert.equal(env.UV_CACHE_DIR, path.join(root, '.vulfinder-cache', 'uv'))
  assert.equal(env.GOCACHE, path.join(root, '.vulfinder-cache', 'go-build'))

  const probe = await runArgv({
    argv: [process.execPath, '-e', 'console.log(JSON.stringify({ tmp: process.env.TMP, temp: process.env.TEMP, npm: process.env.npm_config_cache }))'],
    cwd: store.dir,
    timeoutMs: 10_000,
    env,
    tmpDir,
  })
  assert.equal(probe.code, 0)
  const parsed = JSON.parse(probe.stdout.trim())
  assert.equal(parsed.tmp, tmpDir)
  assert.equal(parsed.temp, tmpDir)
  assert.equal(parsed.npm, path.join(root, '.vulfinder-cache', 'npm'))
})

test('emptyTrash, clearStorageCache, and migrateStorageRoot clean old roots and unregister them via HTTP', async t => {
  const parent = await fixture(t)
  const oldRoot = path.join(parent, 'old-c-root')
  const newRoot = path.join(parent, 'new-d-root')
  await mkdir(oldRoot, { recursive: true })
  await mkdir(newRoot, { recursive: true })

  const settings = new StorageSettings(oldRoot)
  await settings.save(newRoot)

  // Seed a historical task, a recognized trash item, an unrecognized sibling, and a cache file in oldRoot
  const oldTask = await TaskStore.create(oldRoot, { taskId: 'task-legacy-move', goal: 'Migrate me', scope: [] })
  await oldTask.patchTask({ status: 'paused' })
  await oldTask.close()
  const trashTask = path.join(oldRoot, '.trash', 'task-gone-deleted-12345678-abcd-1234-abcd-123456789abc')
  await mkdir(trashTask, { recursive: true })
  await writeFile(path.join(trashTask, 'state.json'), '{"taskId":"task-gone"}')
  await mkdir(path.join(oldRoot, '.vulfinder-cache', 'npm'), { recursive: true })
  await writeFile(path.join(oldRoot, '.vulfinder-cache', 'npm', 'pkg.tgz'), 'cached-bytes')

  const beforeUsage = await storageUsage(oldRoot)
  assert.equal(beforeUsage.tasks.count, 1)
  assert.equal(beforeUsage.trash.count, 1)
  assert.equal(beforeUsage.cache.bytes, 12)

  // Also test emptyTrash + clearStorageCache directly on a separate temp root
  const scratchRoot = path.join(parent, 'scratch-root')
  const scratchTrash = path.join(scratchRoot, '.trash', 'task-del-deleted-12345678-abcd-1234-abcd-123456789abc')
  await mkdir(scratchTrash, { recursive: true })
  await writeFile(path.join(scratchTrash, 'events.jsonl'), '12345')
  await writeFile(path.join(scratchRoot, '.trash', 'keep-me.txt'), 'unrecognized')
  await mkdir(path.join(scratchRoot, '.vulfinder-cache', 'pip'), { recursive: true })
  await writeFile(path.join(scratchRoot, '.vulfinder-cache', 'pip', 'wheel'), 'abcdef')
  const emptyRes = await emptyTrash(scratchRoot)
  assert.equal(emptyRes.removedCount, 1)
  assert.equal(emptyRes.freedBytes, 5)
  assert.equal(emptyRes.remainingCount, 1)
  assert.equal(await readFile(path.join(scratchRoot, '.trash', 'keep-me.txt'), 'utf8'), 'unrecognized')
  const cacheRes = await clearStorageCache(scratchRoot)
  assert.equal(cacheRes.freedBytes, 6)

  // Now migrate oldRoot -> newRoot through HTTP API
  const handler = createVulfinderHttpHandler({ dir: oldRoot })
  const current = await settings.get()
  const oldIndex = current.storageRoots.indexOf(oldRoot)
  assert.ok(oldIndex >= 0)

  let status = 0
  let bodyText = ''
  const res = {
    set statusCode(v) { status = v },
    get statusCode() { return status },
    setHeader() {},
    end(v = '') { bodyText += v },
  }
  await handler({
    method: 'POST',
    url: '/vulfinder/api/storage-migrate-root',
    headers: { 'content-type': 'application/json' },
    [Symbol.asyncIterator]: async function* () {
      yield Buffer.from(JSON.stringify({ index: oldIndex, expectedRoot: oldRoot, expectedTarget: newRoot, removeSourceTrash: true }))
    },
  }, res)
  assert.equal(status, 200)
  const body = JSON.parse(bodyText)
  assert.deepEqual(body.migratedTasks, ['task-legacy-move'])
  assert.equal(body.removedTrashCount, 1)
  assert.equal(body.sourceEmpty, true)
  assert.equal(body.unregistered, true)
  assert.deepEqual(body.settings.storageRoots, [newRoot])

  // Verify the migrated task is now readable from newRoot
  const reopened = await new StorageSettings(oldRoot).get()
  assert.deepEqual(reopened.storageRoots, [newRoot])
  assert.equal(await settings.findTaskRoot('task-legacy-move'), newRoot)
})

async function storagePost(dir, action, data) {
  const handler = createVulfinderHttpHandler({ dir })
  const response = { setHeader() {}, end(text) { this.body = JSON.parse(text) } }
  await handler({
    method: 'POST', url: '/vulfinder/api/storage-' + action,
    headers: { 'content-type': 'application/json' },
    async *[Symbol.asyncIterator]() { yield Buffer.from(JSON.stringify(data)) },
  }, response)
  return response
}

test('storage writes reject stale selections, changed migration targets and missing identity', async t => {
  const root = await fixture(t)
  const next = path.join(root, 'new')
  await new StorageSettings(root).save(next)
  const trash = path.join(next, '.trash', 'old-deleted-12345678-abcd-1234-abcd-123456789abc')
  await mkdir(trash, {recursive:true})
  await writeFile(path.join(trash, 'state.json'), '{}')
  for (const action of ['empty-trash', 'clear-cache', 'migrate-root']) {
    for (const body of [{index:0}, {index:0, expectedRoot:root}]) {
      assert.equal((await storagePost(root, action, body)).statusCode, 409)
    }
  }
  assert.equal((await storagePost(root, 'migrate-root', {index:1, expectedRoot:root, expectedTarget:root})).statusCode, 409)
  assert.equal(await readFile(path.join(trash, 'state.json'), 'utf8'), '{}')
  assert.equal((await storagePost(root, 'empty-trash', {index:0, expectedRoot:next})).body.removedCount, 1)
})

test('shared cache survives cleanup and skipped tasks keep plugin cache', async t => {
  const root = await fixture(t)
  const store = await TaskStore.create(root, {taskId:'busy',goal:'fixture',scope:[]})
  for (const dir of ['.cache','.vulfinder-cache']) {
    await mkdir(path.join(root, dir))
    await writeFile(path.join(root, dir, 'sample'), 'abc')
  }
  const result = await migrateStorageRoot({sourceRoot:root,targetRoot:path.join(root,'new'),activeTaskIds:new Set(['busy'])})
  assert.equal(result.skippedTasks.length, 1)
  assert.equal(await readFile(path.join(root,'.vulfinder-cache','sample'),'utf8'), 'abc')
  assert.equal((await storagePost(root,'clear-cache',{index:0,expectedRoot:root})).statusCode,409)
  await store.patchTask({status:'paused'})
  await store.close()
  assert.equal((await storagePost(root,'clear-cache',{index:0,expectedRoot:root})).body.freedBytes,3)
  assert.equal(await readFile(path.join(root,'.cache','sample'),'utf8'), 'abc')
})
