import assert from 'node:assert/strict'
import { mkdtemp, readFile, rm, writeFile } from 'node:fs/promises'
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
