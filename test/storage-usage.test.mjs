import assert from 'node:assert/strict'
import test from 'node:test'
import { mkdtemp, mkdir, readFile, readdir, realpath, rm, symlink, writeFile } from 'node:fs/promises'
import os from 'node:os'
import path from 'node:path'
import { storageUsage } from '../src/storage-usage.mjs'
import { createVulfinderHttpHandler } from '../src/http.mjs'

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
