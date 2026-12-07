import assert from 'node:assert/strict'
import { mkdtemp, rm } from 'node:fs/promises'
import os from 'node:os'
import path from 'node:path'
import test from 'node:test'
import { TaskStore } from '../src/store.mjs'
import { createVulfinderHttpHandler } from '../src/http.mjs'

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

async function fixture(t, taskId = 'task-app-1') {
  const root = await mkdtemp(path.join(os.tmpdir(), 'vulfinder-app-'))
  t.after(() => rm(root, { recursive: true, force: true }))
  const store = await TaskStore.create(root, {
    taskId,
    goal: 'Find the vulnerable route in the fixture',
    scope: { targets: ['http://127.0.0.1:8080'], hosts: ['127.0.0.1'], notes: [] },
    constraints: ['stay in scope'],
    model: 'fake/model',
  })
  await store.close()
  return { root, handler: createVulfinderHttpHandler({ dir: root }) }
}

test('standalone console page is served without the client bundle', async (t) => {
  const { handler } = await fixture(t)
  const page = response()
  await handler({ method: 'GET', url: '/vulfinder/app/task-app-1' }, page)
  assert.equal(page.statusCode, 200)
  assert.match(page.headers['content-type'], /text\/html/)
  assert.match(page.body, /漏洞控制台/)
  assert.match(page.body, /id="root"/)
  assert.match(page.body, /\/vulfinder\/app\.js/)
  assert.match(page.body, /\/vulfinder\/app\.css/)
})

test('standalone console exposes its JavaScript and CSS assets', async (t) => {
  const { handler } = await fixture(t)
  const js = response()
  await handler({ method: 'GET', url: '/vulfinder/app.js' }, js)
  assert.equal(js.statusCode, 200)
  assert.match(js.headers['content-type'], /javascript/)
  assert.match(js.body, /vulfinder\/api\/tasks/)
  assert.match(js.body, /vulfinder\/api\/state/)
  assert.ok(js.body.includes('vf-task-switcher'), 'includes the searchable task switcher')
  assert.ok(js.body.includes('vulfinder/api/report'), 'includes the finding report API')

  const css = response()
  await handler({ method: 'GET', url: '/vulfinder/app.css' }, css)
  assert.equal(css.statusCode, 200)
  assert.match(css.headers['content-type'], /text\/css/)
  assert.match(css.body, /#root/)
})

test('standalone console reads the same dashboard snapshot as the sidebar', async (t) => {
  const { handler } = await fixture(t)
  const state = response()
  await handler({ method: 'GET', url: '/vulfinder/api/state?taskId=task-app-1' }, state)
  assert.equal(state.statusCode, 200)
  const snapshot = state.json()
  assert.equal(snapshot.taskId, 'task-app-1')
  assert.equal(snapshot.goal, 'Find the vulnerable route in the fixture')
  assert.ok(Array.isArray(snapshot.intents))
  assert.equal(snapshot.workerLimit, 3)
})

test('standalone console routes reject writes and missing pages', async (t) => {
  const { handler } = await fixture(t)
  const post = response()
  await handler({ method: 'POST', url: '/vulfinder/app/task-app-1' }, post)
  assert.equal(post.statusCode, 405)

  const missing = response()
  await handler({ method: 'GET', url: '/vulfinder/app%2F' }, missing)
  assert.equal(missing.statusCode, 404)
})

