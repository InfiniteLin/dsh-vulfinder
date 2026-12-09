import assert from 'node:assert/strict'
import { mkdtemp, rm } from 'node:fs/promises'
import os from 'node:os'
import path from 'node:path'
import test from 'node:test'
import { TaskStore } from '../src/store.mjs'
import { addIntent, addEvidence, addFinding, addFact, graphOverview } from '../src/graph.mjs'
import { createVulfinderHttpHandler } from '../src/http.mjs'
import { workerReport } from './helpers/finding-report.mjs'

function response() {
  const headers = {}
  let body = ''
  return {
    statusCode: 0,
    headersSent: false,
    setHeader(name, value) {
      headers[name.toLowerCase()] = value
    },
    end(value = '') {
      body += value
      this.headersSent = true
    },
    get body() {
      return body
    },
    get headers() {
      return headers
    },
    json() {
      return JSON.parse(body)
    },
  }
}

test('dashboard API lists persisted tasks and serves a read-only snapshot', async (t) => {
  const root = await mkdtemp(path.join(os.tmpdir(), 'vulfinder-http-'))
  t.after(() => rm(root, { recursive: true, force: true }))
  const store = await TaskStore.create(root, {
    taskId: 'task-console-1',
    goal: 'Verify the fixture health endpoint',
    scope: { targets: ['http://127.0.0.1:8080'], hosts: ['127.0.0.1'], notes: [] },
    constraints: ['stay in scope'],
    model: 'fake/model',
  })
  await store.close()

  const handler = createVulfinderHttpHandler({ dir: root })

  const list = response()
  await handler({ method: 'GET', url: '/vulfinder/api/tasks' }, list)
  assert.equal(list.statusCode, 200)
  assert.equal(list.json().tasks.length, 1)
  assert.equal(list.json().tasks[0].taskId, 'task-console-1')
  assert.equal(list.json().tasks[0].active, false)

  const state = response()
  await handler({ method: 'GET', url: '/vulfinder/api/state?taskId=task-console-1' }, state)
  assert.equal(state.statusCode, 200)
  const snapshot = state.json()
  assert.equal(snapshot.goal, 'Verify the fixture health endpoint')
  assert.equal(snapshot.status, 'running')
  assert.equal(snapshot.counts.intents, 0)
  assert.equal(snapshot.edges.length, 0)

  const health = response()
  await handler({ method: 'GET', url: '/vulfinder/health' }, health)
  assert.equal(health.statusCode, 200)
  assert.equal(health.json().ok, true)
})

test('dashboard API preserves finding origins in persisted task snapshots', async (t) => {
  const root = await mkdtemp(path.join(os.tmpdir(), 'vulfinder-http-findings-'))
  t.after(() => rm(root, { recursive: true, force: true }))
  const store = await TaskStore.create(root, {
    taskId: 'task-finding-origin',
    goal: 'Check the fixture authorization boundary',
    scope: { targets: ['http://127.0.0.1'], hosts: ['127.0.0.1'], notes: [] },
    constraints: [],
  })
  const { intent } = await addIntent(store, { summary: 'Verify session invalidation' })
  const evidence = await addEvidence(store, { summary: 'Saved response comparison' })
  const supporting = await addFact(store, { summary: 'Old session remains valid', evidence_ids: [evidence.id] }, intent.id)
  const finding = await addFinding(store, {
    title: 'Session invalidation requires verification', evidence_ids: [evidence.id], fact_ids: [supporting.id],
    report_markdown: workerReport(),
  }, intent.id)
  const unlinked = await addFinding(store, {
    title: 'Legacy finding without an origin', evidence_ids: [evidence.id],
    report_markdown: workerReport(),
  })
  for (let index = 0; index < 65; index++) await addFact(store, { summary: `Unrelated fact ${index}` }, intent.id)
  assert.ok(graphOverview(store.state).facts.some(f => f.id === supporting.id), 'planner retains cited facts outside the recent window')
  await store.close()

  const handler = createVulfinderHttpHandler({ dir: root })
  const state = response()
  await handler({ method: 'GET', url: '/vulfinder/api/state?taskId=task-finding-origin' }, state)
  assert.equal(state.statusCode, 200)
  const snapshot = state.json()
  assert.equal(snapshot.findings.find(f => f.id === finding.id).intentId, intent.id)
  assert.deepEqual(snapshot.findings.find(f => f.id === finding.id).evidenceIds, [evidence.id])
  assert.deepEqual(snapshot.findings.find(f => f.id === finding.id).factIds, [supporting.id])
  assert.deepEqual(snapshot.facts.find(f => f.id === supporting.id).evidenceIds, [evidence.id])
  assert.equal(snapshot.facts.length, 61, 'snapshot retains old supporting facts alongside recent facts')
  assert.deepEqual(snapshot.findings.find(f => f.id === unlinked.id).factIds, [])
  assert.equal(snapshot.findings.find(f => f.id === unlinked.id).intentId, null)
  assert.equal(snapshot.intents.some(i => i.id === intent.id), true)
})

test('dashboard API exposes preset diagnostics for the mode picker API', async (t) => {
  const root = await mkdtemp(path.join(os.tmpdir(), 'vulfinder-http-presets-'))
  t.after(() => rm(root, { recursive: true, force: true }))
  const handler = createVulfinderHttpHandler({
    dir: root,
    presets: async () => [{ id: 'vulfinder', name: '漏洞挖掘模式', order: 5 }],
  })

  const presets = response()
  await handler({ method: 'GET', url: '/vulfinder/api/presets' }, presets)
  assert.equal(presets.statusCode, 200)
  assert.equal(presets.json().presets[0].id, 'vulfinder')
  assert.equal(presets.json().presets[0].name, '漏洞挖掘模式')
})

test('dashboard API rejects missing parameters, bad methods and unknown routes', async (t) => {
  const root = await mkdtemp(path.join(os.tmpdir(), 'vulfinder-http-errors-'))
  t.after(() => rm(root, { recursive: true, force: true }))
  const handler = createVulfinderHttpHandler({ dir: root })

  const missing = response()
  await handler({ method: 'GET', url: '/vulfinder/api/state' }, missing)
  assert.equal(missing.statusCode, 400)

  const method = response()
  await handler({ method: 'POST', url: '/vulfinder/api/tasks' }, method)
  assert.equal(method.statusCode, 405)

  const unknown = response()
  await handler({ method: 'GET', url: '/vulfinder/nope' }, unknown)
  assert.equal(unknown.statusCode, 404)

  const absent = response()
  await handler({ method: 'GET', url: '/vulfinder/api/state?taskId=not-there' }, absent)
  assert.equal(absent.statusCode, 404)
  assert.match(absent.json().error, /not found/i)
})
