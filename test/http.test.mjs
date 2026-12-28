import assert from 'node:assert/strict'
import { mkdtemp, readFile, rm, writeFile } from 'node:fs/promises'
import os from 'node:os'
import path from 'node:path'
import test from 'node:test'
import { TaskStore } from '../src/store.mjs'
import { addIntent, addEvidence, addFinding, addFact, graphOverview } from '../src/graph.mjs'
import { createVulfinderHttpHandler } from '../src/http.mjs'
import { apply } from '../src/plugin.mjs'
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

test('dashboard API resolves mainSessionId for historical tasks via sessionQuery lineage trace and caches result', async (t) => {
  const root = await mkdtemp(path.join(os.tmpdir(), 'vulfinder-http-historical-session-'))
  t.after(() => rm(root, { recursive: true, force: true }))

  const legacyStore = await TaskStore.create(root, {
    taskId: 'task-legacy-old',
    goal: 'Audit legacy repository',
    scope: ['example.local'],
  })
  await legacyStore.patchTask({
    status: 'done',
    plannerSessionId: 'planner-legacy-child-1',
  })
  await legacyStore.close()

  let traceCalls = 0
  let webRoute = null
  const mockCtx = {
    inject(deps, cb) {
      if (deps[0] === 'tools') cb({ tools: { register: () => () => {} } })
      else if (deps[0] === 'sessionQuery') {
        cb({
          sessionQuery: {
            async traceSession(sessionId) {
              traceCalls += 1
              assert.equal(sessionId, 'planner-legacy-child-1')
              return {
                complete: true,
                root: { header: { id: 'session-historical-main-root' } },
                target: {
                  header: {
                    id: 'planner-legacy-child-1',
                    origin: 'subagent',
                    delegationDepth: 1,
                    parentSession: 'session-historical-main-root',
                  },
                },
                ancestors: [{ header: { id: 'session-historical-main-root' } }],
                descendants: [],
              }
            },
          },
        })
      } else if (deps[0] === 'webServer') {
        cb({
          webServer: {
            register(route) {
              webRoute = route
              return () => {}
            },
          },
        })
      }
    },
  }
  const dispose = await apply(mockCtx, { dir: root })
  t.after(() => dispose?.())
  assert.ok(webRoute?.handler, 'plugin should register /vulfinder web route')
  const list = response()
  await webRoute.handler({ method: 'GET', url: '/vulfinder/api/tasks' }, list)
  assert.equal(list.json().tasks[0].mainSessionId, 'session-historical-main-root')

  const first = response()
  await webRoute.handler({ method: 'GET', url: '/vulfinder/api/state?taskId=task-legacy-old' }, first)
  assert.equal(first.statusCode, 200)
  assert.equal(first.json().mainSessionId, 'session-historical-main-root')
  assert.equal(first.json().plannerSessionId, 'planner-legacy-child-1')
  assert.equal(traceCalls, 1)

  // Second poll hits the in-memory lineage cache without touching sessionQuery again.
  const second = response()
  await webRoute.handler({ method: 'GET', url: '/vulfinder/api/state?taskId=task-legacy-old' }, second)
  assert.equal(second.statusCode, 200)
  assert.equal(second.json().mainSessionId, 'session-historical-main-root')
  assert.equal(traceCalls, 1)
})

test('dashboard API persists consolePlacement (both / center / sidebar) and validates writes', async (t) => {
  const root = await mkdtemp(path.join(os.tmpdir(), 'vulfinder-http-placement-'))
  t.after(() => rm(root, { recursive: true, force: true }))
  const handler = createVulfinderHttpHandler({ dir: root })

  const initial = response()
  await handler({ method: 'GET', url: '/vulfinder/api/settings' }, initial)
  assert.equal(initial.statusCode, 200)
  assert.equal(initial.json().consolePlacement, 'both')

  const setCenter = response()
  await handler({
    method: 'POST',
    url: '/vulfinder/api/placement',
    headers: { 'content-type': 'application/json' },
    [Symbol.asyncIterator]: async function* () {
      yield Buffer.from(JSON.stringify({ consolePlacement: 'center' }))
    },
  }, setCenter)
  assert.equal(setCenter.statusCode, 200)
  assert.equal(setCenter.json().consolePlacement, 'center')

  const afterCenter = response()
  await handler({ method: 'GET', url: '/vulfinder/api/settings' }, afterCenter)
  assert.equal(afterCenter.statusCode, 200)
  assert.equal(afterCenter.json().consolePlacement, 'center')

  const invalid = response()
  await handler({
    method: 'POST',
    url: '/vulfinder/api/placement',
    headers: { 'content-type': 'application/json' },
    [Symbol.asyncIterator]: async function* () {
      yield Buffer.from(JSON.stringify({ consolePlacement: 'floating-window' }))
    },
  }, invalid)
  assert.equal(invalid.statusCode, 400)
  assert.match(invalid.json().error, /consolePlacement/)
})

test('dashboard API persists finding human verification status on persisted tasks', async (t) => {
  const root = await mkdtemp(path.join(os.tmpdir(), 'vulfinder-http-human-verify-'))
  t.after(() => rm(root, { recursive: true, force: true }))
  const store = await TaskStore.create(root, {
    taskId: 'task-human-verify-1',
    goal: 'Check auth boundary',
    scope: { targets: ['http://127.0.0.1'], hosts: ['127.0.0.1'], notes: [] },
    constraints: [],
  })
  const { intent } = await addIntent(store, { summary: 'Audit passport route' })
  const evidence = await addEvidence(store, { summary: 'HTTP trace' })
  const finding = await addFinding(store, {
    title: 'Unauthenticated passport takeover',
    evidence_ids: [evidence.id],
    report_markdown: workerReport(),
  }, intent.id)
  await store.patchTask({ status: 'paused' })
  await store.close()

  const handler = createVulfinderHttpHandler({ dir: root })
  const postJson = async (url, payload) => {
    const res = response()
    await handler({
      method: 'POST',
      url,
      headers: { 'content-type': 'application/json' },
      [Symbol.asyncIterator]: async function* () {
        yield Buffer.from(JSON.stringify(payload))
      },
    }, res)
    return res
  }

  const markTrue = await postJson('/vulfinder/api/finding-human-verify', {
    taskId: 'task-human-verify-1',
    findingId: finding.id,
    verified: true,
  })
  assert.equal(markTrue.statusCode, 200)
  assert.equal(markTrue.json().humanVerified, true)
  assert.equal(typeof markTrue.json().humanVerifiedAt, 'string')

  const afterTrue = response()
  await handler({ method: 'GET', url: '/vulfinder/api/state?taskId=task-human-verify-1' }, afterTrue)
  assert.equal(afterTrue.statusCode, 200)
  const verifiedFinding = afterTrue.json().findings.find(f => f.id === finding.id)
  assert.equal(verifiedFinding.humanVerified, true)
  assert.equal(verifiedFinding.humanVerifiedAt, markTrue.json().humanVerifiedAt)

  const markFalse = await postJson('/vulfinder/api/finding-human-verify', {
    taskId: 'task-human-verify-1',
    findingId: finding.id,
    verified: false,
  })
  assert.equal(markFalse.statusCode, 200)
  assert.equal(markFalse.json().humanVerified, false)
  assert.equal(markFalse.json().humanVerifiedAt, null)

  const afterFalse = response()
  await handler({ method: 'GET', url: '/vulfinder/api/state?taskId=task-human-verify-1' }, afterFalse)
  assert.equal(afterFalse.statusCode, 200)
  const unverifiedFinding = afterFalse.json().findings.find(f => f.id === finding.id)
  assert.equal(unverifiedFinding.humanVerified, false)
  assert.equal(unverifiedFinding.humanVerifiedAt, null)

  const badType = await postJson('/vulfinder/api/finding-human-verify', {
    taskId: 'task-human-verify-1',
    findingId: finding.id,
    verified: 'yes',
  })
  assert.equal(badType.statusCode, 400)

  const missingFinding = await postJson('/vulfinder/api/finding-human-verify', {
    taskId: 'task-human-verify-1',
    findingId: 'finding-does-not-exist',
    verified: true,
  })
  assert.equal(missingFinding.statusCode, 404)
})

test('session IDs agree in task lists and snapshots with both legacy and current metadata', async t => {
  const root = await mkdtemp(path.join(os.tmpdir(), 'vf-session-meta-'))
  t.after(() => rm(root, { recursive: true, force: true }))
  const store = await TaskStore.create(root, { taskId: 'saved', goal: 'fixture', mainSessionId: 'main-A' })
  await store.patchTask({ status: 'done' })
  await store.close()
  const handler = createVulfinderHttpHandler({ dir: root })
  const meta = JSON.parse(await readFile(store.metaFile, 'utf8'))
  assert.equal(meta.mainSessionId, 'main-A')
  for (const legacy of [false, true]) {
    if (legacy) {
      delete meta.mainSessionId
      await writeFile(store.metaFile, JSON.stringify(meta))
    }
    const list = response()
    await handler({ method: 'GET', url: '/vulfinder/api/tasks' }, list)
    assert.equal(list.json().tasks[0].mainSessionId, 'main-A')
    const state = response()
    await handler({ method: 'GET', url: '/vulfinder/api/state?taskId=saved' }, state)
    assert.equal(state.json().mainSessionId, 'main-A')
  }
})
