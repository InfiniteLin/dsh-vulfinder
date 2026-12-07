import assert from 'node:assert/strict'
import { mkdtemp, rm, readFile, writeFile, readdir } from 'node:fs/promises'
import os from 'node:os'
import path from 'node:path'
import test from 'node:test'
import { StorageSettings, storageSettingsFor } from '../src/storage-settings.mjs'
import { TaskStore } from '../src/store.mjs'
import { createVulfinderHttpHandler } from '../src/http.mjs'
import { registerVulfinderTools } from '../src/plugin.mjs'
import { resolveService } from '../src/registry.mjs'
import { FakeModelGateway } from '../src/model.mjs'

async function fixture(t) {
  const root = await mkdtemp(path.join(os.tmpdir(), 'vulfinder-storage-'))
  t.after(() => rm(root, { recursive: true, force: true }))
  return { root, base: path.join(root, 'profile', '.vulfinder'), next: path.join(root, '新任务产物') }
}

async function request(handler, method, url, body, extraHeaders = {}) {
  const headers = { 'content-type': 'application/json', ...extraHeaders }
  const req = { method, url, headers, async *[Symbol.asyncIterator]() { if (body !== undefined) yield Buffer.from(typeof body === 'string' ? body : JSON.stringify(body)) } }
  let content = ''; let status = 0
  const res = { set statusCode(value) { status = value }, get statusCode() { return status }, setHeader() {}, end(value = '') { content += value } }
  await handler(req, res)
  return { status, body: JSON.parse(content) }
}

test('storage settings persist, retain history and reject invalid or unwritable targets', async t => {
  const {root, base, next} = await fixture(t)
  const settings = new StorageSettings(base)
  assert.equal((await settings.get()).storageDir, base)
  assert.equal((await settings.get()).tasksDir, path.join(base, 'tasks'))
  for (const bad of ['', 'relative/path', 12, 'bad\0path']) await assert.rejects(settings.save(bad))
  const saved = await settings.save(next)
  assert.equal(saved.tasksDir, path.join(next, 'tasks'))
  assert.deepEqual(await readdir(next), [], 'write probe leaves no artifact')
  const reopened = await new StorageSettings(base).get()
  assert.equal(reopened.storageDir, next)
  assert.ok(reopened.storageRoots.includes(base))
  const notDirectory = path.join(root, 'file.txt')
  await writeFile(notDirectory, 'keep')
  const bytes = await readFile(settings.file, 'utf8')
  await assert.rejects(settings.save(notDirectory), /无法创建或写入/)
  assert.equal(await readFile(settings.file, 'utf8'), bytes, 'failed save preserves the previous config')
  await settings.save(base)
  assert.equal((await settings.get()).storageDir, base)
  assert.ok((await settings.get()).storageRoots.includes(next))
})

test('settings HTTP saves roots without hiding or moving existing tasks', async t => {
  const {base, next} = await fixture(t)
  const old = await TaskStore.create(base, {taskId:'old-task',goal:'Old task',scope:[]})
  const before = await readFile(old.stateFile, 'utf8'); await old.close()
  const handler = createVulfinderHttpHandler({dir:base})
  assert.equal((await request(handler,'GET','/vulfinder/api/settings')).body.storageDir, base)
  const save = await request(handler,'POST','/vulfinder/api/settings',{storageDir:next})
  assert.equal(save.status,200)
  const fresh = await TaskStore.create(next,{taskId:'new-task',goal:'New task',scope:[]}); await fresh.close()
  const tasks = (await request(handler,'GET','/vulfinder/api/tasks')).body.tasks
  assert.deepEqual(tasks.map(t=>t.taskId).sort(), ['new-task','old-task'])
  const snapshot = (await request(handler,'GET','/vulfinder/api/state?taskId=old-task')).body
  assert.equal(snapshot.artifactDir,path.join(base,'tasks','old-task'))
  assert.equal(await readFile(old.stateFile,'utf8'),before,'settings and snapshot reads do not rewrite old task state')
  assert.equal((await request(handler,'POST','/vulfinder/api/settings','{')).status,400)
  assert.equal((await request(handler,'POST','/vulfinder/api/settings',{storageDir:'relative'})).status,400)
  assert.equal((await request(handler,'POST','/vulfinder/api/settings',{storageDir:base},{'content-type':'text/plain'})).status,415)
  assert.equal((await request(handler,'POST','/vulfinder/api/settings',{storageDir:base},{origin:'http://elsewhere.test',host:'localhost'})).status,403)
  assert.equal((await request(handler,'DELETE','/vulfinder/api/settings')).status,405)
  assert.equal((await storageSettingsFor(base).get()).storageDir,next)
})

test('Main start uses the saved root, active tasks stay put and old roots can be reattached', async t => {
  const {base, next, root} = await fixture(t)
  const archive = await TaskStore.create(base,{taskId:'archived-before-switch',goal:'archive',scope:[]}); await archive.close()
  const settings = storageSettingsFor(base)
  let tools = new Map()
  const register = () => registerVulfinderTools({dir:base,tools:{register(def) {tools.set(def.name,def);return()=>{}}},gatewayFactory:()=>new FakeModelGateway(()=>{throw new Error('fixture model unavailable')})})
  let dispose = register()
  try {
    await settings.save(next)
    const started = await tools.get('vulfinder_start').execute({goal:'storage fixture',scope:[]},{})
    const id = started.taskId
    assert.ok(id)
    const service = resolveService(id)
    assert.equal(service.store.root,next)
    await tools.get('vulfinder_pause').execute({task_id:id},{})
    await settings.save(path.join(root,'third-root'))
    assert.equal(service.store.root,next,'changing the default does not relocate an active store')
    await dispose(); tools = new Map(); dispose = register()
    const status = await tools.get('vulfinder_status').execute({task_id:id},{})
    assert.equal(status.taskId,id)
    assert.equal(resolveService(id).store.root,next)
    await tools.get('vulfinder_status').execute({task_id:'archived-before-switch'},{})
    assert.equal(resolveService('archived-before-switch').store.root,base)
  } finally { await dispose() }
})
