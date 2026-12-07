import assert from 'node:assert/strict'
import { createHash } from 'node:crypto'
import { readFile, mkdtemp, rm } from 'node:fs/promises'
import os from 'node:os'
import path from 'node:path'
import test from 'node:test'
import { TaskStore } from '../src/store.mjs'
import { ToolRuntime } from '../src/tools/runtime.mjs'
import { newId } from '../src/util.mjs'
import { graphOverview } from '../src/graph.mjs'
import { workerReport } from './helpers/finding-report.mjs'

test('argv command executes with bounded output and observes AbortSignal', async (t) => {
  const dir = await mkdtemp(path.join(os.tmpdir(), 'vulfinder-runtime-'))
  t.after(() => rm(dir, { recursive: true, force: true }))
  const store = await TaskStore.create(dir, {
    taskId: newId('task'),
    goal: 'exercise runtime tools',
    scope: ['127.0.0.1'],
    constraints: [],
  })
  const service = {
    config: { commandTimeoutMs: 5000 },
    assertBudget() {},
  }
  const runtime = new ToolRuntime({ store, service, role: 'worker' })
  const result = await runtime.execute('run_command', {
    args: [process.execPath, '-e', 'process.stdout.write("hello-command")'],
  })
  assert.equal(result.error, undefined)
  assert.equal(result.code, 0)
  assert.match(result.stdout, /hello-command/)

  const controller = new AbortController()
  const aborted = new ToolRuntime({ store, service, role: 'worker', signal: controller.signal })
  const pending = aborted.execute('run_command', {
    args: [process.execPath, '-e', 'setTimeout(() => {}, 10000)'],
    timeout_ms: 10_000,
  })
  await new Promise((resolve) => setTimeout(resolve, 150))
  controller.abort()
  await assert.rejects(() => pending, /aborted|AbortError/i)
  await store.close()
})

test('tool results validate as objects for DSH output schemas', async (t) => {
  const dir = await mkdtemp(path.join(os.tmpdir(), 'vulfinder-output-'))
  const store = await TaskStore.create(dir, { taskId: newId('task'), goal: 'output shape', scope: ['127.0.0.1'] })
  t.after(async () => {
    await store.close()
    await rm(dir, { recursive: true, force: true })
  })
  const service = {
    config: {},
    assertBudget() {},
  }
  const planner = new ToolRuntime({ store, service, role: 'planner' })
  const findings = await planner.execute('list_findings', {})
  assert.equal(Array.isArray(findings), false)
  assert.deepEqual(findings.findings, [])
  const added = await planner.execute('add_intent', {
    intents: [{ summary: 'validate the tool output contract', priority: 7 }],
  })
  assert.equal(Array.isArray(added), false)
  assert.equal(added.intents.length, 1)
  assert.equal(added.intents[0].status, 'pending')
})

test('role enforcement happens at execute time, not only in definitions', async (t) => {
  const dir = await mkdtemp(path.join(os.tmpdir(), 'vulfinder-role-'))
  const store = await TaskStore.create(dir, { taskId: newId('task'), goal: 'role check', scope: ['127.0.0.1'] })
  t.after(async () => {
    await store.close()
    await rm(dir, { recursive: true, force: true })
  })
  const service = { config: { commandTimeoutMs: 2000 }, assertBudget() {} }
  const planner = new ToolRuntime({ store, service, role: 'planner' })
  assert.equal(planner.definitions().some((definition) => definition.name === 'run_command'), false)
  await assert.rejects(
    () => planner.execute('run_command', { args: [process.execPath, '-e', 'process.stdout.write("HIDDEN_TOOL_EXECUTED")'] }),
    /not available to planner/,
  )
  assert.equal(store.state.stats.toolCalls, 0)
})

test('evidence uses content-addressed unique artifacts and preserves both hashes', async (t) => {
  const dir = await mkdtemp(path.join(os.tmpdir(), 'vulfinder-evidence-'))
  const store = await TaskStore.create(dir, { taskId: newId('task'), goal: 'evidence check', scope: ['127.0.0.1'] })
  t.after(async () => {
    await store.close()
    await rm(dir, { recursive: true, force: true })
  })
  const service = { config: {}, assertBudget() {} }
  const runtime = new ToolRuntime({ store, service, role: 'worker', intentId: 'intent-review' })
  const first = await runtime.execute('record_evidence', { summary: 'first', filename: 'same.json', content: { value: 1 } })
  const second = await runtime.execute('record_evidence', { summary: 'second', filename: 'same.json', content: { value: 2 } })
  assert.notEqual(first.path, second.path)
  for (const record of [first, second]) {
    const bytes = await readFile(path.join(store.dir, record.path))
    assert.equal(createHash('sha256').update(bytes).digest('hex'), record.sha256)
  }
  assert.equal(Object.keys(store.state.evidence).length, 2)
})

test('report_finding defaults to suspected and confirmed requires an explicit repro', async (t) => {
  const dir = await mkdtemp(path.join(os.tmpdir(), 'vulfinder-finding-'))
  const store = await TaskStore.create(dir, { taskId: newId('task'), goal: 'finding check', scope: ['127.0.0.1'] })
  t.after(async () => {
    await store.close()
    await rm(dir, { recursive: true, force: true })
  })
  const runtime = new ToolRuntime({ store, service: { config: {}, assertBudget() {} }, role: 'worker', intentId: 'intent-finding' })
  const evidence = await runtime.execute('record_evidence', {
    summary: 'health endpoint responds 200',
    content: { status: 'ok' },
  })
  const suspected = await runtime.execute('report_finding', {
    title: 'health endpoint reachable',
    report_markdown: workerReport(),
    evidence_ids: [evidence.id],
  })
  assert.equal(suspected.status, 'suspected')
  const rejected = await runtime.execute('report_finding', {
    title: 'over-claimed finding',
    status: 'confirmed',
    evidence_ids: [evidence.id],
  })
  assert.match(rejected.error ?? '', /non-empty repro/)
  assert.equal(Object.keys(store.state.findings).length, 1)
  const confirmed = await runtime.execute('report_finding', {
    title: 'verified injection',
    report_markdown: workerReport(),
    status: 'confirmed',
    evidence_ids: [evidence.id],
    repro: 'curl -s http://127.0.0.1/health --data ... returns the injected marker',
  })
  assert.equal(confirmed.status, 'confirmed')
})

test('report_finding stores explicit supporting facts and rejects invalid references', async (t) => {
  const dir = await mkdtemp(path.join(os.tmpdir(), 'vulfinder-support-'))
  const store = await TaskStore.create(dir, { taskId: newId('task'), goal: 'support links', scope: ['127.0.0.1'] })
  t.after(async () => { await store.close(); await rm(dir, { recursive: true, force: true }) })
  const runtime = new ToolRuntime({ store, service: { config: {}, assertBudget() {} }, role: 'worker', intentId: 'intent-support' })
  const evidence = await runtime.execute('record_evidence', { summary: 'response comparison', content: { before: 200, after: 200 } })
  const supporting = await runtime.execute('add_fact', { summary: 'Old session accepted after logout', evidence_ids: [evidence.id] })
  const unrelated = await runtime.execute('add_fact', { summary: 'Health endpoint reachable', evidence_ids: [evidence.id] })
  const base = { title: 'Session invalidation issue', evidence_ids: [evidence.id], report_markdown: workerReport() }
  for (const fact_ids of [['not-a-fact'], [evidence.id], 'invalid', ['']]) {
    const rejected = await runtime.execute('report_finding', { ...base, fact_ids })
    assert.ok(rejected.error)
  }
  assert.equal(Object.keys(store.state.findings).length, 0)
  const finding = await runtime.execute('report_finding', { ...base, fact_ids: [supporting.id, supporting.id] })
  assert.deepEqual(finding.factIds, [supporting.id])
  assert.equal(finding.factIds.includes(unrelated.id), false, 'same intent and evidence do not imply support')
  assert.equal(finding.status, 'suspected', 'support links do not confirm a vulnerability')
  assert.deepEqual(graphOverview(store.state).findings[0].fact_ids, [supporting.id])
  const legacy = await runtime.execute('report_finding', { ...base, title: 'Legacy session finding without fact_ids' })
  assert.deepEqual(legacy.factIds, [], 'older callers remain compatible without guessed support')
})
