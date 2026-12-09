import http from 'node:http'
import path from 'node:path'
import { mkdir, mkdtemp, writeFile, rm, readdir } from 'node:fs/promises'
import { fileURLToPath } from 'node:url'
import { TaskStore } from '../../src/store.mjs'
import { VulfinderService } from '../../src/service.mjs'
import { registerService } from '../../src/registry.mjs'
import { createVulfinderHttpHandler } from '../../src/http.mjs'

const output = fileURLToPath(new URL('../output/playwright/', import.meta.url))
await mkdir(output, { recursive: true })
const root = await mkdtemp(path.join(output, 'task-lifecycle-fixture-'))
const history = await TaskStore.create(root, { taskId: 'task-history-fixture', title: '已完成的历史任务', goal: 'Keep historical evidence' })
await history.patchTask({ status: 'done' }); await history.close()
const store = await TaskStore.create(root, { taskId: 'task-paused-fixture', title: 'mailcow 漏洞挖掘', goal: 'Isolated paused-task lifecycle fixture' })
await store.patchTask({ status: 'paused_error', reason: 'fixture' })
await writeFile(path.join(store.dir, 'artifacts', 'evidence.txt'), 'retained evidence')
const state = { mainCancelled: 0, childCancelled: 0, cancelRequests: 0, deleteRequests: 0 }
const mainIdle = Promise.withResolvers(), disposed = Promise.withResolvers()
const runtime = {
  async run() {},
  async disposeAll() { await mainIdle.promise; disposed.resolve() },
  async terminateSessions() { state.childCancelled++ },
}
const main = { cancel() { state.mainCancelled++; mainIdle.resolve() }, whenIdle: () => mainIdle.promise }
const service = new VulfinderService({ store, runtime, mainAgent: main })
service.plannerSession = { handle: { close: () => disposed.promise } }
let failCleanup = true
service.teardownEnvironment = async () => {
  await new Promise(resolve => setTimeout(resolve, 350))
  if (failCleanup) { failCleanup = false; throw new Error('fixture environment cleanup failed') }
}
registerService(service)
const handler = createVulfinderHttpHandler({ dir: root })
let closing = false
const server = http.createServer((req, res) => {
  if (req.method === 'POST' && req.url === '/__fixture_shutdown') { res.end('stopping'); setImmediate(() => void close()); return }
  if (req.url === '/__fixture_status') {
    void readdir(path.join(root, '.trash')).catch(() => []).then(trash => {
      res.setHeader('content-type', 'application/json'); res.end(JSON.stringify({ ...state, trash }))
    }); return
  }
  if (req.method === 'POST' && req.url === '/vulfinder/api/cancel') state.cancelRequests++
  if (req.method === 'POST' && req.url === '/vulfinder/api/delete') state.deleteRequests++
  void handler(req, res)
})
await new Promise(resolve => server.listen(0, '127.0.0.1', resolve))
const info = { url: `http://127.0.0.1:${server.address().port}/vulfinder/app?taskId=${store.taskId}`, root }
await writeFile(path.join(output, 'task-lifecycle-fixture.json'), JSON.stringify(info))
console.log(JSON.stringify(info))
async function close() {
  if (closing) return
  closing = true
  failCleanup = false; mainIdle.resolve(); disposed.resolve()
  await service.close()
  server.closeAllConnections()
  await new Promise(resolve => server.close(resolve))
  if (path.dirname(path.resolve(root)) !== path.resolve(output)) throw new Error('Unexpected cleanup target')
  await rm(root, { recursive: true, force: true })
}
process.on('SIGINT', () => void close())
