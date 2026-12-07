import assert from 'node:assert/strict'
import { spawn } from 'node:child_process'
import { once } from 'node:events'
import { appendFile, mkdtemp, open, readFile, rm, writeFile } from 'node:fs/promises'
import os from 'node:os'
import path from 'node:path'
import { pathToFileURL } from 'node:url'
import test from 'node:test'
import { setTimeout as sleep } from 'node:timers/promises'
import { fileURLToPath } from 'node:url'
import { addGoal } from '../src/graph.mjs'
import { VulfinderService } from '../src/service.mjs'
import { TaskStore } from '../src/store.mjs'

const pluginRoot = path.resolve(path.dirname(fileURLToPath(import.meta.url)), '..')
const serviceUrl = pathToFileURL(path.join(pluginRoot, 'src/service.mjs')).href

class BlockingGateway {
  constructor(label) {
    this.label = label
    this.calls = 0
    this.name = `blocking-${label}`
  }

  async complete({ signal }) {
    this.calls += 1
    await new Promise((resolve, reject) => {
      signal?.addEventListener('abort', () => reject(Object.assign(new Error('aborted'), { name: 'AbortError' })), {
        once: true,
      })
    })
  }
}

test('two local services racing resume produce one scheduler and one model caller', async (t) => {
  const dir = await mkdtemp(path.join(os.tmpdir(), 'vulfinder-local-race-'))
  const taskId = 'task-local-race'
  await createPausedTask(dir, taskId, 'Prove local resume is a single-writer operation.')
  const first = await VulfinderService.attach({
    dir,
    taskId,
    gateway: new BlockingGateway('first'),
    config: { maxModelCalls: 5, modelRetries: 0 },
  })
  const second = await VulfinderService.attach({
    dir,
    taskId,
    gateway: new BlockingGateway('second'),
    config: { maxModelCalls: 5, modelRetries: 0 },
  })
  t.after(async () => {
    await first.close().catch(() => {})
    await second.close().catch(() => {})
    await rm(dir, { recursive: true, force: true })
  })

  const results = await Promise.allSettled([first.resume(), second.resume()])
  const fulfilled = results.map((result, index) => (result.status === 'fulfilled' ? index : -1)).filter((index) => index >= 0)
  const rejected = results.map((result, index) => (result.status === 'rejected' ? index : -1)).filter((index) => index >= 0)
  assert.equal(fulfilled.length, 1)
  assert.equal(rejected.length, 1)
  assert.match(results[rejected[0]].reason.message, /owned|live process|claim is already in progress/)

  const winner = fulfilled[0] === 0 ? first : second
  const loser = fulfilled[0] === 0 ? second : first
  assert.equal(winner.status().status, 'running')
  // The loser keeps its local snapshot; what matters is that it never starts a scheduler.
  assert.notEqual(loser.status().status, 'running')
  await waitFor(() => winner.gateway.calls > 0, 3000)
  assert.equal(winner.gateway.calls, 1)
  assert.equal(loser.gateway.calls, 0)

  // A live owner may not be paused, cancelled, or released by another
  // instance either; only the owner may mutate the task.  Attach after the
  // winner is running so this observer sees the established owner.
  const observer = await VulfinderService.attach({
    dir,
    taskId,
    gateway: new BlockingGateway('observer'),
    config: { maxModelCalls: 5, modelRetries: 0 },
  })
  const ownerBefore = winner.store.state.owner
  assert.equal(observer.ownedElsewhere, true)
  await assert.rejects(() => observer.pause(), /owned by another live process/)
  await assert.rejects(() => observer.cancel(), /owned by another live process/)
  await observer.close()
  assert.equal(winner.status().status, 'running')
  assert.deepEqual(winner.store.state.owner, ownerBefore)
  await loser.close()

  const cancelled = await winner.cancel()
  assert.equal(cancelled.status, 'cancelled')
  await first.close()
  await second.close()
})

test('two real child processes racing resume produce one model execution', async (t) => {
  const dir = await mkdtemp(path.join(os.tmpdir(), 'vulfinder-child-race-'))
  const taskId = 'task-child-race'
  const marker = path.join(dir, 'model-calls.log')
  const results = [0, 1].map((index) => path.join(dir, `child-${index}.json`))
  await createPausedTask(dir, taskId, 'Prove cross-process resume has one execution owner.')
  const children = []
  const logs = []
  t.after(async () => {
    for (const child of children) {
      if (!child.killed) {
        child.kill()
        await Promise.race([once(child, 'exit'), sleep(2000)])
      }
    }
    for (const log of logs) await log.close().catch(() => {})
    await rm(dir, { recursive: true, force: true })
  })

  for (let index = 0; index < 2; index += 1) {
    const logPath = path.join(dir, `child-${index}.log`)
    const log = await open(logPath, 'w')
    logs.push(log)
    const script = `
      import { appendFileSync, writeFileSync } from 'node:fs';
      import { VulfinderService } from ${JSON.stringify(serviceUrl)};
      const dir = process.env.VF_DIR;
      const taskId = process.env.VF_TASK_ID;
      const label = process.env.VF_LABEL;
      const marker = process.env.VF_MARKER;
      const result = process.env.VF_RESULT;
      const gateway = {
        async complete({ signal }) {
          appendFileSync(marker, label + '\\n');
          await new Promise((resolve, reject) => {
            signal.addEventListener('abort', () => reject(Object.assign(new Error('aborted'), { name: 'AbortError' })), { once: true });
          });
        },
      };
      try {
        const service = await VulfinderService.attach({ dir, taskId, gateway, config: { maxModelCalls: 5, modelRetries: 0 } });
        await service.resume();
        writeFileSync(result, JSON.stringify({ ok: true, label }));
        setInterval(() => {}, 1000);
      } catch (error) {
        writeFileSync(result, JSON.stringify({ ok: false, label, error: error.message }));
        process.exit(0);
      }
    `
    const child = spawn(process.execPath, ['--input-type=module', '-e', script], {
      cwd: pluginRoot,
      stdio: ['ignore', log.fd, log.fd],
      env: {
        ...process.env,
        VF_DIR: dir,
        VF_TASK_ID: taskId,
        VF_LABEL: `child${index}`,
        VF_MARKER: marker,
        VF_RESULT: results[index],
      },
    })
    children.push(child)
  }

  const outcomes = []
  for (const file of results) outcomes.push(await waitForJson(file, 10_000))
  const winners = outcomes.filter((item) => item.ok)
  const losers = outcomes.filter((item) => !item.ok)
  assert.equal(winners.length, 1)
  assert.equal(losers.length, 1)
  assert.match(losers[0].error, /owned|live process|claim is already in progress|running/)

  await waitFor(async () => (await readFile(marker, 'utf8').catch(() => '')).trim().length > 0, 5000)
  const calls = (await readFile(marker, 'utf8')).trim().split(/\r?\n/).filter(Boolean)
  assert.deepEqual(calls, [winners[0].label])
  for (const child of children) child.kill()
  await Promise.all(children.map((child) => Promise.race([once(child, 'exit'), sleep(2000)])))
})

async function createPausedTask(dir, taskId, goal) {
  const store = await TaskStore.create(dir, {
    taskId,
    goal,
    scope: ['127.0.0.1'],
  })
  await addGoal(store, goal)
  await store.patchTask({ status: 'paused', reason: 'test setup' })
  await store.close()
}

async function waitFor(predicate, timeoutMs) {
  const deadline = Date.now() + timeoutMs
  while (Date.now() < deadline) {
    if (await predicate()) return
    await sleep(25)
  }
  throw new Error(`condition not met within ${timeoutMs}ms`)
}

async function waitForJson(file, timeoutMs) {
  let last = ''
  try {
    await waitFor(async () => {
      last = await readFile(file, 'utf8').catch(() => '')
      return last.trim().length > 0
    }, timeoutMs)
    return JSON.parse(last)
  } catch (error) {
    throw new Error(`child result missing (${file}): ${last || error.message}`)
  }
}
