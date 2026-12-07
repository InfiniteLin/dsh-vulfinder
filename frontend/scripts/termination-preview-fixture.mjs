import http from 'node:http'
import path from 'node:path'
import { mkdir, mkdtemp, writeFile, rm } from 'node:fs/promises'
import { fileURLToPath } from 'node:url'
import { TaskStore } from '../../src/store.mjs'
import { addIntent } from '../../src/graph.mjs'
import { VulfinderService } from '../../src/service.mjs'
import { DshSubagentRuntime } from '../../src/subagent.mjs'
import { registerService } from '../../src/registry.mjs'
import { createVulfinderHttpHandler } from '../../src/http.mjs'

const output = fileURLToPath(new URL('../output/playwright/', import.meta.url))
await mkdir(output, { recursive: true })
const root = await mkdtemp(path.join(output, 'termination-fixture-'))
const store = await TaskStore.create(root, { taskId: 'task-stop-fixture', goal: '终止任务与所有 Agent 会话验收', workerLimit: 1 })
const state = { disposed: 0, mainCancelled: 0, childCancelled: 0, cancelRequests: 0 }
const agents = new Map()
let resolveMain
const mainIdle = new Promise(resolve => { resolveMain = resolve })
const main = { id: 'fixture-main', cancel() { state.mainCancelled++; setTimeout(resolveMain, 250) }, whenIdle: () => mainIdle }
const subagents = { startActivation(request) {
  let settle
  const id = `fixture-child-${agents.size}`
  agents.set(id, { cancel() { state.childCancelled++ }, async whenIdle() {} })
  return { childId: id, result: new Promise(resolve => { settle = resolve }), async dispose() { state.disposed++; await new Promise(resolve => setTimeout(resolve, 250)); settle({ text: 'stopped' }) } }
} }
const runtime = new DshSubagentRuntime({ parent: main, agents, subagents })
const service = new VulfinderService({ store, runtime, mainAgent: main })
service.abortController = new AbortController()
registerService(service)
const planner = service.runAgent('planner', { prompt: 'fixture', signal: service.abortController.signal }).catch(() => {})
for (let index = 0; index < 2; index++) {
  const { intent } = await addIntent(store, { summary: index ? '排队中的 Worker' : '正在探索的 Worker' })
  await service.enqueueWorker({ intentId: intent.id, parent: { id: 'fixture-planner' }, subagents })
}
const handler = createVulfinderHttpHandler({ dir: root })
let closing = false
const server = http.createServer((req, res) => {
  if (req.method === 'POST' && req.url === '/__fixture_shutdown') {
    res.end('stopping'); setImmediate(() => void close()); return
  }
  if (req.url === '/__fixture_status') {
    res.setHeader('content-type', 'application/json'); res.end(JSON.stringify({ ...state, activeAgents: service.activeAgents.size, workers: service.workerJobs.size, queued: service.workerQueue.length, status: store.state.status })); return
  }
  if (req.method === 'POST' && req.url === '/vulfinder/api/cancel') state.cancelRequests++
  void handler(req, res)
})
await new Promise(resolve => server.listen(0, '127.0.0.1', resolve))
const info = { url: `http://127.0.0.1:${server.address().port}/vulfinder/app`, root }
await writeFile(path.join(output, 'termination-fixture.json'), JSON.stringify(info))
console.log(JSON.stringify(info))
async function close() {
  if (closing) return
  closing = true
  await service.terminate()
  await planner
  await service.close()
  server.closeAllConnections()
  await new Promise(resolve => server.close(resolve))
  if (path.dirname(path.resolve(root)) !== path.resolve(output)) throw new Error('Unexpected cleanup target')
  await rm(root, { recursive: true, force: true })
}
process.on('SIGINT', () => void close())
