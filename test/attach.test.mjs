import assert from 'node:assert/strict'
import { spawn } from 'node:child_process'
import { once } from 'node:events'
import { mkdtemp, open, readFile, rm } from 'node:fs/promises'
import os from 'node:os'
import path from 'node:path'
import { pathToFileURL } from 'node:url'
import { fileURLToPath } from 'node:url'
import test from 'node:test'
import { setTimeout as sleep } from 'node:timers/promises'
import { FakeModelGateway } from '../src/model.mjs'
import { VulfinderService } from '../src/service.mjs'

const pluginRoot = path.resolve(path.dirname(fileURLToPath(import.meta.url)), '..')

test('attach respects a live owner and recovers only after that process exits', async (t) => {
  const dir = await mkdtemp(path.join(os.tmpdir(), 'vulfinder-owner-'))
  const taskId = 'task-child-owner'
  const logPath = path.join(dir, 'child.log')
  const storeUrl = pathToFileURL(path.join(pluginRoot, 'src/store.mjs')).href
  const graphUrl = pathToFileURL(path.join(pluginRoot, 'src/graph.mjs')).href
  const script = `
    import { TaskStore } from ${JSON.stringify(storeUrl)};
    import { addGoal, addIntent, patchIntent } from ${JSON.stringify(graphUrl)};
    const store = await TaskStore.create(${JSON.stringify(path.join(dir))}, {
      taskId: ${JSON.stringify(taskId)},
      goal: 'child-owned task',
      scope: ['127.0.0.1'],
    });
    await addGoal(store, 'child-owned task');
    const { intent } = await addIntent(store, { summary: 'child-owned running intent' });
    await patchIntent(store, intent.id, { status: 'running' });
    await store.patchTask({ owner: {
      pid: process.pid,
      instanceId: 'child-owner',
      startedAt: new Date().toISOString(),
    } });
    console.log(JSON.stringify({ ready: true, intentId: intent.id }));
    setInterval(() => {}, 1000);
  `
  const logHandle = await open(logPath, 'w')
  const child = spawn(process.execPath, ['--input-type=module', '-e', script], {
    cwd: pluginRoot,
    stdio: ['ignore', logHandle.fd, logHandle.fd],
  })
  await logHandle.close()
  let childExited = false
  child.on('exit', () => { childExited = true })
  t.after(async () => {
    if (!childExited) {
      child.kill()
      await Promise.race([once(child, 'exit'), sleep(2000)])
    }
    await rm(dir, { recursive: true, force: true })
  })

  const ready = await waitForReady(logPath, 5000)
  const live = await VulfinderService.attach({
    dir,
    taskId,
    gateway: new FakeModelGateway(() => ({ content: 'unused' })),
  })
  try {
    assert.equal(live.ownedElsewhere, true)
    assert.equal(live.status().status, 'running')
    assert.equal(live.snapshot().intents[ready.intentId].status, 'running')
    await assert.rejects(() => live.resume(), /owned|live process|running/)
  } finally {
    await live.close()
  }

  child.kill()
  await Promise.race([once(child, 'exit'), sleep(5000)])
  assert.equal(childExited, true)

  // The gateway intentionally never completes until aborted, so resume proves
  // ownership was acquired and cancel still tears the loop down cleanly.
  const recovered = await VulfinderService.attach({
    dir,
    taskId,
    gateway: new FakeModelGateway((request) => new Promise((resolve, reject) => {
      request.signal.addEventListener('abort', () => reject(new Error('aborted by test')), { once: true })
    })),
  })
  try {
    assert.equal(recovered.status().status, 'paused')
    assert.equal(recovered.status().reason, 'recovered_stale_owner')
    assert.equal(recovered.snapshot().intents[ready.intentId].status, 'pending')
    const resumed = await recovered.resume()
    assert.equal(resumed.status, 'running')
    const cancelled = await recovered.cancel()
    assert.equal(cancelled.status, 'cancelled')
  } finally {
    await recovered.close()
  }
})

async function waitForReady(file, timeoutMs) {
  const deadline = Date.now() + timeoutMs
  let last = ''
  while (Date.now() < deadline) {
    last = await readFile(file, 'utf8').catch(() => '')
    const line = last.split(/\r?\n/).find((item) => item.includes('"ready"'))
    if (line) return JSON.parse(line)
    await sleep(50)
  }
  throw new Error(`child did not become ready: ${last}`)
}
