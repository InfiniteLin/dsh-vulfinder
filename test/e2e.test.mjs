import assert from 'node:assert/strict'
import http from 'node:http'
import { mkdtemp, readFile, rm } from 'node:fs/promises'
import os from 'node:os'
import path from 'node:path'
import test from 'node:test'
import { FakeModelGateway, toolCall } from '../src/model.mjs'
import { VulfinderService } from '../src/service.mjs'
import { workerReport } from './helpers/finding-report.mjs'

test('scripted model drives real HTTP tool, evidence, finding and planner proof', async (t) => {
  const dir = await mkdtemp(path.join(os.tmpdir(), 'vulfinder-e2e-'))
  const server = await fixture()
  t.after(() => server.close())

  const gateway = new FakeModelGateway((request) => {
    if (isPlanner(request)) return plannerStep(request)
    return workerStep(request, server.url)
  })
  const service = await VulfinderService.start({
    dir,
    goal: 'Prove the fixture health endpoint is reachable with saved evidence.',
    scope: ['127.0.0.1'],
    gateway,
    config: { maxSeconds: 30, maxModelCalls: 20, maxWorkers: 1, modelRetries: 0 },
  })
  t.after(async () => {
    await service.close()
    await rm(dir, { recursive: true, force: true })
  })
  const finished = await service.store.waitFor((state) => state.status === 'done', { timeoutMs: 15_000 })
  assert.equal(finished.status, 'done')
  assert.equal(finished.goalMet, true)
  assert.equal(Object.keys(finished.findings).length, 1)
  assert.equal(Object.keys(finished.evidence).length, 1)
  const finding = Object.values(finished.findings)[0]
  assert.equal(finding.evidenceIds.length, 1)
  assert.ok(finding.intentId)
  assert.equal(service.dashboard().findings[0].intentId, finding.intentId)
  assert.equal(finding.status, 'suspected', 'a health-check 200 must not become a confirmed vulnerability')
  const evidence = Object.values(finished.evidence)[0]
  const artifact = await readFile(path.join(service.store.dir, evidence.path), 'utf8')
  assert.match(artifact, /vulfinder-fixture/)
  assert.equal(gateway.calls.length >= 3, true)
})

function isPlanner(request) {
  const system = request.messages.find((message) => message.role === 'system')?.content ?? ''
  return system.includes('You are the Planner')
}

function plannerStep(request) {
  const context = request.messages.filter((message) => message.role === 'user').at(-1)?.content ?? ''
  const evidence = context.match(/evidence-[0-9a-f-]{36}/)?.[0]
  const goal = context.match(/goal-[0-9a-f-]{36}/)?.[0]
  if (evidence && goal) {
    return { toolCalls: [toolCall('prove_goal', { goal_id: goal, evidence_id: evidence, reason: 'HTTP 200 and saved fixture evidence.' })] }
  }
  const alreadyAdded = request.messages.some((message) =>
    message.role === 'assistant' && message.tool_calls?.some((call) => call.function?.name === 'add_intent'),
  )
  if (!alreadyAdded) {
    return {
      toolCalls: [toolCall('add_intent', {
        intents: [{ summary: 'Request http://127.0.0.1 fixture /health and save the response as evidence.', priority: 5 }],
      })],
    }
  }
  return { content: 'Intent queued; waiting for the worker.' }
}

function workerStep(request, baseUrl) {
  const calls = request.messages
    .filter((message) => message.role === 'assistant')
    .flatMap((message) => (message.tool_calls ?? []).map((call) => call.function?.name))
  if (!calls.includes('http_request')) {
    return { toolCalls: [toolCall('http_request', { url: `${baseUrl}/health`, method: 'GET' })] }
  }
  if (!calls.includes('record_evidence')) {
    const httpResult = toolResults(request).at(-1)
    return {
      toolCalls: [toolCall('record_evidence', {
        summary: 'Fixture /health returned HTTP 200 with service marker.',
        kind: 'http-response',
        content: { status: httpResult?.status ?? null, body: httpResult?.body ?? null },
      })],
    }
  }
  if (!calls.includes('finish')) {
    const evidence = toolResults(request).map((result) => result?.id).find((id) => String(id).startsWith('evidence-'))
    const report = toolCall('report_finding', {
      title: 'Fixture health endpoint is reachable',
      severity: 'info',
      status: 'suspected',
      evidence_ids: [evidence],
      repro: `curl ${baseUrl}/health`,
      report_markdown: workerReport({ description: 'Scripted Worker observed a reachable health endpoint. No security impact has been established.', repro: `curl ${baseUrl}/health`, evidence }),
    })
    const finish = toolCall('finish', { status: 'done', summary: 'Observed HTTP 200 and saved evidence.' })
    return { toolCalls: [report, finish] }
  }
  return { content: 'settled' }
}

function toolResults(request) {
  const results = []
  for (let index = 0; index < request.messages.length; index += 1) {
    const message = request.messages[index]
    if (message.role !== 'assistant') continue
    for (const call of message.tool_calls ?? []) {
      const next = request.messages.slice(index + 1).find((item) => item.role === 'tool' && item.tool_call_id === call.id)
      if (next) {
        try {
          results.push(JSON.parse(next.content))
        } catch {
          results.push(null)
        }
      }
    }
  }
  return results
}

async function fixture() {
  const server = http.createServer((request, response) => {
    if (request.url === '/health') {
      response.writeHead(200, { 'content-type': 'application/json' })
      response.end(JSON.stringify({ status: 'ok', service: 'vulfinder-fixture' }))
      return
    }
    response.writeHead(404)
    response.end('not found')
  })
  await new Promise((resolve) => server.listen(0, '127.0.0.1', resolve))
  const address = server.address()
  return { server, url: `http://127.0.0.1:${address.port}`, close: () => server.close() }
}
