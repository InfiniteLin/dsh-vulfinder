import assert from 'node:assert/strict'
import { appendFile, mkdtemp, readFile, rm, writeFile } from 'node:fs/promises'
import os from 'node:os'
import path from 'node:path'
import test from 'node:test'
import { addGoal, addIntent } from '../src/graph.mjs'
import { TaskStore } from '../src/store.mjs'
import { newId } from '../src/util.mjs'

test('event replay reconstructs a task when the snapshot is damaged', async (t) => {
  const dir = await mkdtemp(path.join(os.tmpdir(), 'vulfinder-replay-'))
  t.after(() => rm(dir, { recursive: true, force: true }))
  const taskId = newId('task')
  const store = await TaskStore.create(dir, {
    taskId,
    goal: 'Replay this graph.',
    scope: ['127.0.0.1'],
    constraints: ['local only'],
    model: 'fake/model',
  })
  await addGoal(store, 'Replay this graph.')
  const { intent } = await addIntent(store, { summary: 'survives replay', priority: 7 }, 'planner')
  await addIntent(store, { summary: 'second intent' }, 'planner')
  const expectedSeq = store.state.seq
  await store.close()

  await writeFile(store.stateFile, '{ damaged json', 'utf8')
  const reopened = await new TaskStore(dir, taskId).open()
  assert.equal(reopened.state.taskId, taskId)
  assert.equal(reopened.state.goal, 'Replay this graph.')
  assert.equal(reopened.state.seq, expectedSeq)
  assert.equal(Object.keys(reopened.state.intents).length, 2)
  assert.equal(reopened.state.intents[intent.id].summary, 'survives replay')
  assert.equal(reopened.state.goals.length, 1)
  assert.deepEqual(reopened.state.constraints, ['local only'])
  await reopened.close()

  const events = (await readFile(store.eventsFile, 'utf8')).trim().split('\n').map((line) => JSON.parse(line))
  assert.equal(events.length, expectedSeq)
  assert.deepEqual(events.map((event) => event.seq), Array.from({ length: expectedSeq }, (_, index) => index + 1))
})

test('journal errors do not advance state or poison subsequent concurrent writes', async t => {
  const dir = await mkdtemp(path.join(os.tmpdir(), 'vf-write-'))
  t.after(() => rm(dir, {recursive:true, force:true}))
  const s = await TaskStore.create(dir, {taskId:'sample',goal:'fixture',scope:[]})
  const file = s.eventsFile
  s.eventsFile = path.join(s.dir, 'missing', 'events.jsonl')
  await assert.rejects(s.patchTask({title:'failed'}), {code:'ENOENT'})
  assert.equal(s.state.seq, 1)
  assert.equal(s.state.title, null)
  s.eventsFile = file
  await Promise.all([s.patchTask({title:'saved'}),s.patchTask({status:'paused'})])
  assert.deepEqual((await s.readEvents()).map(e=>e.seq), [1,2,3])
  await s.close()
  const opened = await new TaskStore(dir,'sample').open()
  assert.equal(opened.state.title,'saved')
  assert.equal(opened.state.status,'paused')
  await opened.close()
})

test('snapshot retry does not duplicate committed events', async t => {
  const dir = await mkdtemp(path.join(os.tmpdir(), 'vf-flush-'))
  t.after(() => rm(dir, {recursive:true, force:true}))
  const s = await TaskStore.create(dir, {taskId:'sample',goal:'fixture',scope:[]})
  const file = s.stateFile
  s.stateFile = path.join(s.eventsFile,'invalid')
  await assert.rejects(s.patchTask({title:'saved'}))
  s.stateFile = file
  await s.flush()
  assert.equal(JSON.parse(await readFile(file,'utf8')).title,'saved')
  assert.equal((await s.readEvents()).length,2)
  await s.close()
})

test('ownership reload waits for outstanding journal writes and preserves event order', async t => {
  const dir = await mkdtemp(path.join(os.tmpdir(), 'vf-reload-'))
  t.after(() => rm(dir, { recursive: true, force: true }))
  const store = await TaskStore.create(dir, { taskId: 'sample', goal: 'fixture', scope: [] })
  await Promise.all([
    store.patchTask({ title: 'saved' }),
    store.append({ type: 'stats_added', payload: { patch: { toolCalls: 3 } } }),
    store.open(),
    store.patchTask({ status: 'paused' }),
  ])
  assert.equal(store.state.title, 'saved')
  assert.equal(store.state.stats.toolCalls, 3)
  assert.equal(store.state.status, 'paused')
  assert.deepEqual((await store.readEvents()).map(e => e.seq), [1, 2, 3, 4])
  await store.close()
})

test('opening a current or slightly stale snapshot only reads the journal tail', async t => {
  const dir = await mkdtemp(path.join(os.tmpdir(), 'vf-tail-'))
  t.after(() => rm(dir, { recursive: true, force: true }))
  const store = await TaskStore.create(dir, { taskId: 'sample', goal: 'fixture', scope: [] })
  await store.append({ type: 'tool_call', payload: { argsSummary: '测试'.repeat(40000) } })
  await store.patchTask({ title: '旧标题' })
  await store.close()
  const reader = new TaskStore(dir, 'sample')
  reader.readEvents = () => assert.fail('unexpected full journal scan')
  await reader.open()
  assert.equal(reader.state.seq, 3)
  const line = (seq, title) => JSON.stringify({ seq, type: 'task_patch', payload: { patch: { title } } })
  await appendFile(store.eventsFile, line(4, '新标题') + '\n' + '{"seq":5')
  await reader.open()
  assert.equal(reader.state.title, '新标题')
  assert.equal(reader.state.seq, 4)
  await appendFile(store.eventsFile, line(5, '长'.repeat(50000)).slice(8) + '\n')
  await reader.open()
  assert.equal(reader.state.title.length, 50000)
  assert.equal(reader.state.seq, 5)
  await reader.close()
})
