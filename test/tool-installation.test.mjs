import assert from 'node:assert/strict'
import { mkdtemp, mkdir, writeFile, readFile, rm } from 'node:fs/promises'
import os from 'node:os'
import path from 'node:path'
import test from 'node:test'
import { addIntent, frontier, patchIntent, graphOverview } from '../src/graph.mjs'
import { TaskStore } from '../src/store.mjs'
import { VulfinderService } from '../src/service.mjs'
import { ToolRuntime } from '../src/tools/runtime.mjs'
import { registerRoleTools } from '../src/role-tools.mjs'

test('role tools expose direct execution without registration or intent prerequisites', async t => {
  const root = await mkdtemp(path.join(os.tmpdir(), 'vulfinder-direct-tools-'))
  const store = await TaskStore.create(root, { taskId: 'task-direct', goal: 'Analyze source' })
  const service = new VulfinderService({ store, controlOnly: true })
  t.after(async () => { await service.close(); await rm(root, { recursive: true, force: true }) })
  // Even an extra property sent by an old model cannot introduce a scheduler gate.
  const { intent } = await addIntent(store, { summary: 'Use a useful analyzer', requires: ['invented-tool'] })
  assert.equal(intent.status, 'pending')
  assert.equal(Object.hasOwn(intent, 'requires'), false)
  assert.deepEqual(frontier(store.state).map(i => i.id), [intent.id])
  await assert.rejects(() => patchIntent(store, intent.id, { status: 'blocked_capability' }), /invalid intent status/)
  for (const role of ['planner', 'worker', 'verifier']) {
    const registered = []
    const dispose = registerRoleTools({ role, tools: { register(spec) { registered.push(spec); return () => {} } } })
    const names = registered.map(spec => spec.name)
    for (const name of ['list_capabilities', 'request_capability', 'invoke_capability']) {
      assert.equal(names.includes(name), false)
      const runtime = new ToolRuntime({ store, service, role, intentId: intent.id })
      await assert.rejects(() => runtime.execute(name, {}), /not available/)
    }
    assert.equal(names.includes('run_command'), role !== 'planner')
    const add = registered.find(spec => spec.name === 'add_intent')
    if (add) assert.equal(Object.hasOwn(add.parameters.properties.intents.items.properties, 'requires'), false)
    await dispose()
  }
  for (const projection of [store.state, service.status(), service.dashboard(), graphOverview(store.state)]) {
    for (const key of ['capabilities', 'requests', 'catalogVersion', 'blocked_intents']) assert.equal(Object.hasOwn(projection, key), false)
  }
  assert.equal('broker' in service, false)
})

test('Worker installs a local analyzer with npm and Verifier reuses it through ordinary commands', async t => {
  const root = await mkdtemp(path.join(os.tmpdir(), 'vulfinder-install-tools-'))
  const store = await TaskStore.create(root, { taskId: 'task-install', goal: 'Install and use a source analyzer' })
  const service = new VulfinderService({ store, controlOnly: true })
  t.after(async () => { await service.close(); await rm(root, { recursive: true, force: true }) })
  const { intent } = await addIntent(store, { summary: 'Prepare an analyzer and inspect a source file' })
  await patchIntent(store, intent.id, { status: 'running' })
  const worker = new ToolRuntime({ store, service, role: 'worker', intentId: intent.id })
  const fixture = path.join(root, 'analyzer-package')
  await mkdir(fixture)
  await writeFile(path.join(fixture, 'package.json'), JSON.stringify({ name: 'fixture-source-analyzer', version: '1.0.0', type: 'module' }))
  await writeFile(path.join(fixture, 'cli.mjs'), `import fs from 'node:fs'; const source = fs.readFileSync(process.argv[2], 'utf8'); console.log(JSON.stringify({ tool: 'fixture-source-analyzer', matches: (source.match(/eval\\(/g) ?? []).length }));`)
  const workspace = path.join(store.dir, 'workspace')
  await worker.execute('write_file', { path: 'package.json', content: JSON.stringify({ name: 'analysis-workspace', version: '1.0.0', private: true }) })
  await worker.execute('write_file', { path: 'target.js', content: 'eval(input)' })
  const npmCli = process.env.npm_execpath || path.join(path.dirname(process.execPath), 'node_modules', 'npm', 'bin', 'npm-cli.js')
  const installed = await worker.execute('run_command', {
    args: [process.execPath, npmCli, 'install', '--offline', '--ignore-scripts', '--no-audit', '--no-fund', '--no-package-lock', '--install-links', '--cache', path.join(workspace, '.npm-cache'), fixture],
    timeout_ms: 120_000,
  })
  assert.equal(installed.error, undefined, JSON.stringify(installed))
  assert.equal(installed.code, 0, installed.stderr)
  const analyzer = path.join('node_modules', 'fixture-source-analyzer', 'cli.mjs')
  const analyzed = await worker.execute('run_command', { args: [process.execPath, analyzer, 'target.js'] })
  assert.equal(analyzed.code, 0, analyzed.stderr)
  assert.deepEqual(JSON.parse(analyzed.stdout), { tool: 'fixture-source-analyzer', matches: 1 })
  const verifier = new ToolRuntime({ store, service, role: 'verifier', findingId: 'fixture-finding' })
  const reproduced = await verifier.execute('run_command', { args: [process.execPath, analyzer, 'target.js'] })
  assert.equal(reproduced.code, 0, reproduced.stderr)
  assert.equal(JSON.parse(reproduced.stdout).matches, 1)
  const evidence = await worker.execute('record_evidence', { summary: 'Analyzer executed successfully; this is tool output, not a confirmed vulnerability', content: { command: analyzer, stdout: analyzed.stdout } })
  assert.equal(evidence.error, undefined)
  await worker.execute('finish', { status: 'done', summary: 'Installed and ran the analyzer; further impact verification is required.' })
  assert.equal(store.state.intents[intent.id].status, 'done')
  const manifest = JSON.parse(await readFile(path.join(workspace, 'package.json'), 'utf8'))
  assert.ok(manifest.dependencies['fixture-source-analyzer'])
})

test('failed tool installation returns output and does not block subsequent execution', async t => {
  const root = await mkdtemp(path.join(os.tmpdir(), 'vulfinder-install-fail-'))
  const store = await TaskStore.create(root, { taskId: 'task-install-fail', goal: 'Handle an installation failure' })
  const service = new VulfinderService({ store, controlOnly: true })
  t.after(async () => { await service.close(); await rm(root, { recursive: true, force: true }) })
  const { intent } = await addIntent(store, { summary: 'Attempt a tool and use a fallback' })
  await patchIntent(store, intent.id, { status: 'running' })
  const worker = new ToolRuntime({ store, service, role: 'worker', intentId: intent.id })
  const failed = await worker.execute('run_command', { args: [process.execPath, '-e', 'console.error("install failed"); process.exit(1)'] })
  assert.equal(failed.code, 1)
  assert.match(failed.stderr, /install failed/)
  assert.equal(store.state.intents[intent.id].status, 'running')
  const fallback = await worker.execute('run_command', { args: [process.execPath, '-e', 'console.log("fallback analysis")'] })
  assert.equal(fallback.code, 0)
  await worker.execute('finish', { status: 'done', summary: 'Used fallback analysis after the tool failed to install.' })
  assert.equal(store.state.intents[intent.id].status, 'done')
})
