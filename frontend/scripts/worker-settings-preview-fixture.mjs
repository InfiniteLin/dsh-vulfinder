import http from 'node:http'
import path from 'node:path'
import { mkdir, mkdtemp, writeFile, rm } from 'node:fs/promises'
import { fileURLToPath } from 'node:url'
import { TaskStore } from '../../src/store.mjs'
import { addIntent } from '../../src/graph.mjs'
import { VulfinderService } from '../../src/service.mjs'
import { registerService } from '../../src/registry.mjs'
import { storageSettingsFor } from '../../src/storage-settings.mjs'
import { createVulfinderHttpHandler } from '../../src/http.mjs'

const output = fileURLToPath(new URL('../output/playwright/', import.meta.url))
await mkdir(output, { recursive: true })
const root = await mkdtemp(path.join(output, 'worker-settings-fixture-'))
const store = await TaskStore.create(root, { taskId: 'worker-settings-fixture', goal: 'Worker 并发设置验收' })
const service = new VulfinderService({ store, runtime: { async run() {}, async disposeAll() {} } })
const subagents = { startActivation() {
  let settle
  return { childId: `fixture-child-${Date.now()}-${Math.random()}`, result: new Promise(resolve => { settle = resolve }), async dispose() { settle({ text: 'stopped' }) } }
} }
registerService(service)
for (let i = 0; i < 9; i++) {
  const { intent } = await addIntent(store, { summary: `测试 Worker ${i + 1}` })
  await service.enqueueWorker({ intentId: intent.id, parent: {}, subagents })
}
const handler = createVulfinderHttpHandler({ dir: root })
let closing = false
const server = http.createServer((req, res) => {
  if (req.method === 'POST' && req.url === '/__fixture_shutdown') {
    res.end('stopping'); setImmediate(() => void close()); return
  }
  if (req.url === '/__fixture_state') {
    void storageSettingsFor(root).get().then(settings => {
      res.setHeader('content-type', 'application/json')
      res.end(JSON.stringify({ workerLimit: service.workerLimit, defaultWorkerLimit: settings.defaultWorkerLimit,
        active: service.workerJobs.size, queued: service.workerQueue.length }))
    }); return
  }
  void handler(req, res)
})
await new Promise(resolve => server.listen(0, '127.0.0.1', resolve))
const info = { url: `http://127.0.0.1:${server.address().port}/vulfinder/app`, root }
await writeFile(path.join(output, 'worker-settings-fixture.json'), JSON.stringify(info))
console.log(JSON.stringify(info))
async function close() {
  if (closing) return
  closing = true
  await service.terminate(); await service.close()
  server.closeAllConnections(); await new Promise(resolve => server.close(resolve))
  if (path.dirname(path.resolve(root)) !== path.resolve(output)) throw new Error('Unexpected cleanup target')
  await rm(root, { recursive: true, force: true })
}
process.on('SIGINT', () => void close())
