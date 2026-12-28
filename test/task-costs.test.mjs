import assert from 'node:assert/strict'
import fs from 'node:fs/promises'
import os from 'node:os'
import path from 'node:path'
import test from 'node:test'
import { buildTaskCostReport } from '../src/task-costs.mjs'
import { createVulfinderHttpHandler } from '../src/http.mjs'
import { TaskStore } from '../src/store.mjs'

async function makeTempDir(prefix) {
  return await fs.mkdtemp(path.join(os.tmpdir(), prefix))
}

async function writeLedger(dir, payload) {
  const ledgerPath = path.join(dir, 'storages', 'cost-meter', 'ledger.json')
  await fs.mkdir(path.dirname(ledgerPath), { recursive: true })
  await fs.writeFile(ledgerPath, JSON.stringify(payload), 'utf8')
  return ledgerPath
}

test('buildTaskCostReport aggregates multi-day cost-meter ledger across full session tree without double counting', async () => {
  const tmp = await makeTempDir('vulfinder-costs-')
  try {
    const ledgerPath = await writeLedger(tmp, {
      version: 2,
      config: {
        currency: 'CNY',
        symbol: '¥',
        fxRates: { USD: 1, CNY: 7.0 },
        showTotalWithPlan: true,
      },
      days: {
        '2026-12-25': {
          sessions: [
            {
              id: 'sess-main',
              title: 'Dify 漏洞挖掘',
              at: 1798100000000,
              input: 10_000,
              output: 2_000,
              cacheRead: 80_000,
              cacheWrite: 0,
              reasoning: 500,
              calls: 4,
              cost: 0.006,
              apiCost: 0.006,
              costCny: 0.042,
              apiCostCny: 0.042,
              byProviderModel: {
                'deepseek-official:deepseek-flash': {
                  input: 10_000, output: 2_000, cacheRead: 80_000, cacheWrite: 0, reasoning: 500, calls: 4,
                  cost: 0.006, apiCost: 0.006, costCny: 0.042, apiCostCny: 0.042,
                },
              },
            },
            {
              id: 'sess-planner',
              title: 'vulfinder-planner',
              at: 1798100050000,
              input: 200_000,
              output: 40_000,
              cacheRead: 2_000_000,
              cacheWrite: 0,
              reasoning: 10_000,
              calls: 12,
              cost: 0.1,
              apiCost: 0.1,
              costCny: 0.7,
              apiCostCny: 0.7,
              byProviderModel: {
                'deepseek-official:deepseek-flash': {
                  input: 200_000, output: 40_000, cacheRead: 2_000_000, cacheWrite: 0, reasoning: 10_000, calls: 12,
                  cost: 0.1, apiCost: 0.1, costCny: 0.7, apiCostCny: 0.7,
                },
              },
            },
          ],
        },
        '2026-12-26': {
          sessions: [
            {
              id: 'sess-planner',
              title: 'vulfinder-planner',
              at: 1798180000000,
              input: 100_000,
              output: 20_000,
              cacheRead: 1_000_000,
              cacheWrite: 0,
              reasoning: 5_000,
              calls: 6,
              cost: 0.05,
              apiCost: 0.05,
              costCny: 0.35,
              apiCostCny: 0.35,
              byProviderModel: {
                'deepseek-official:deepseek-flash': {
                  input: 100_000, output: 20_000, cacheRead: 1_000_000, cacheWrite: 0, reasoning: 5_000, calls: 6,
                  cost: 0.05, apiCost: 0.05, costCny: 0.35, apiCostCny: 0.35,
                },
              },
            },
            {
              id: 'sess-worker-1',
              title: 'vulfinder-worker-intent-01',
              at: 1798180100000,
              input: 500_000,
              output: 100_000,
              cacheRead: 5_000_000,
              cacheWrite: 0,
              reasoning: 0,
              calls: 25,
              cost: 0.3,
              apiCost: 0.3,
              costCny: 2.1,
              apiCostCny: 2.1,
              byProviderModel: {
                'clawnode-claude:claude-sonnet-5': {
                  input: 500_000, output: 100_000, cacheRead: 5_000_000, cacheWrite: 0, reasoning: 0, calls: 25,
                  cost: 0.3, apiCost: 0.3, costCny: 2.1, apiCostCny: 2.1,
                },
              },
            },
            {
              id: 'sess-worker-free',
              title: 'vulfinder-worker-intent-02',
              at: 1798180200000,
              input: 120_000,
              output: 30_000,
              cacheRead: 400_000,
              cacheWrite: 0,
              reasoning: 0,
              calls: 8,
              cost: 0,
              apiCost: 0,
              costCny: 0,
              apiCostCny: 0,
              byProviderModel: {
                'freebuff:MopMonk-DS-1.0-Preview': {
                  input: 120_000, output: 30_000, cacheRead: 400_000, cacheWrite: 0, reasoning: 0, calls: 8,
                  cost: 0, apiCost: 0, costCny: 0, apiCostCny: 0,
                },
              },
            },
          ],
        },
      },
    })

    const trace = {
      complete: true,
      root: {
        header: { id: 'sess-main', createdAt: 1798100000000, title: 'Dify 漏洞挖掘' },
        live: false,
      },
      target: {
        header: { id: 'sess-main', createdAt: 1798100000000, title: 'Dify 漏洞挖掘' },
        live: false,
      },
      ancestors: [],
      descendants: [
        {
          session: {
            header: {
              id: 'sess-planner',
              origin: 'subagent',
              parentSession: 'sess-main',
              label: 'vulfinder-planner',
              createdAt: 1798100050000,
            },
            live: false,
          },
          descendants: [
            {
              session: {
                header: {
                  id: 'sess-worker-1',
                  origin: 'subagent',
                  parentSession: 'sess-planner',
                  label: 'vulfinder-worker-intent-01',
                  createdAt: 1798180100000,
                },
                live: false,
              },
              descendants: [],
            },
            {
              session: {
                header: {
                  id: 'sess-worker-free',
                  origin: 'subagent',
                  parentSession: 'sess-planner',
                  label: 'vulfinder-worker-intent-02',
                  createdAt: 1798180200000,
                },
                live: false,
              },
              descendants: [],
            },
          ],
        },
      ],
    }

    const report = await buildTaskCostReport({
      state: {
        taskId: 'task-dify-1',
        title: 'Dify 漏洞挖掘',
        goal: 'Find auth bypass',
        status: 'done',
        mainSessionId: 'sess-main',
        plannerSessionId: 'sess-planner',
        intents: {
          'intent-01': { id: 'intent-01', summary: '审计登录接口', status: 'done', workerSessionId: 'sess-worker-1' },
          'intent-02': { id: 'intent-02', summary: '审计文件上传', status: 'done', workerSessionId: 'sess-worker-free' },
        },
      },
      sessionQuery: {
        async traceSession(id) {
          assert.equal(id, 'sess-main')
          return trace
        },
      },
      ledgerPath,
    })

    assert.equal(report.currency, 'CNY')
    assert.equal(report.symbol, '¥')
    assert.equal(report.meterAvailable, true)
    assert.equal(report.sessions.length, 4)

    // Total cost = 0.042 + (0.7 + 0.35) + 2.1 + 0 = 3.192
    assert.ok(Math.abs(report.totals.cost - 3.192) < 1e-6)
    assert.equal(report.totals.pricedSessionCount, 3)
    assert.equal(report.totals.unpricedSessionCount, 1)

    const planner = report.sessions.find((s) => s.id === 'sess-planner')
    assert.equal(planner.badge, 'VP')
    assert.ok(Math.abs(planner.cost - 1.05) < 1e-6)
    assert.equal(planner.calls, 18)
    assert.equal(planner.descendantCount, 2)
    assert.ok(Math.abs(planner.subtreeCost - 3.15) < 1e-6)

    const worker1 = report.sessions.find((s) => s.id === 'sess-worker-1')
    assert.equal(worker1.badge, 'VW1')
    assert.equal(worker1.subtitle, '审计登录接口')
    assert.equal(worker1.priced, true)

    const workerFree = report.sessions.find((s) => s.id === 'sess-worker-free')
    assert.equal(workerFree.badge, 'VW2')
    assert.equal(workerFree.priced, false)
    assert.equal(workerFree.totalTokens, 550_000)

    assert.equal(report.byModel.length, 3)
    assert.equal(report.byModel[0].model, 'claude-sonnet-5')
  } finally {
    await fs.rm(tmp, { recursive: true, force: true })
  }
})

test('buildTaskCostReport prefers live costMeter.getSessionCost().own for running sessions', async () => {
  const tmp = await makeTempDir('vulfinder-costs-live-')
  try {
    const ledgerPath = await writeLedger(tmp, {
      version: 2,
      config: { currency: 'CNY', symbol: '¥', fxRates: { USD: 1, CNY: 7.0 } },
      days: {
        '2026-12-26': {
          sessions: [
            {
              id: 'sess-live-worker',
              title: 'vulfinder-worker-intent-01',
              input: 1000, output: 200, cacheRead: 0, cacheWrite: 0, calls: 1,
              cost: 0.001, apiCost: 0.001, costCny: 0.007, apiCostCny: 0.007,
            },
          ],
        },
      },
    })

    const report = await buildTaskCostReport({
      state: {
        taskId: 'task-live-1',
        title: 'Live Task',
        goal: 'Live audit',
        status: 'running',
        activeAgents: [
          { key: 'worker-1', role: 'worker', label: 'vulfinder-worker-intent-01', sessionId: 'sess-live-worker', startedAt: new Date().toISOString() },
        ],
        intents: {},
      },
      costMeter: {
        async getSessionCost(id) {
          assert.equal(id, 'sess-live-worker')
          return {
            found: true,
            own: {
              id,
              input: 50_000, output: 10_000, cacheRead: 200_000, cacheWrite: 0, calls: 5,
              cost: 0.05, apiCost: 0.05, costCny: 0.35, apiCostCny: 0.35,
              byProviderModel: {
                'deepseek-official:deepseek-flash': {
                  input: 50_000, output: 10_000, cacheRead: 200_000, cacheWrite: 0, calls: 5,
                  cost: 0.05, apiCost: 0.05, costCny: 0.35, apiCostCny: 0.35,
                },
              },
            },
            subagents: { cost: 999 },
          }
        },
      },
      ledgerPath,
    })

    assert.equal(report.sessions.length, 1)
    assert.equal(report.sessions[0].calls, 5)
    assert.ok(Math.abs(report.totals.cost - 0.35) < 1e-6)
  } finally {
    await fs.rm(tmp, { recursive: true, force: true })
  }
})

test('HTTP GET /vulfinder/api/costs returns task cost report', async () => {
  const tmp = await makeTempDir('vulfinder-http-costs-')
  try {
    const store = await TaskStore.create(tmp, {
      taskId: 'task-cost-http-1',
      goal: 'HTTP costs test',
      scope: ['http://127.0.0.1:8080'],
      title: 'Cost API Test',
    })
    const taskId = store.state.taskId

    const handler = createVulfinderHttpHandler({
      dir: tmp,
      resolveTaskCosts: async (rawState) => ({
        taskId: rawState.taskId,
        title: rawState.title,
        rootSessionId: 'sess-root',
        currency: 'CNY',
        symbol: '¥',
        showTotalWithPlan: true,
        meterAvailable: true,
        generatedAt: new Date().toISOString(),
        totals: {
          input: 1000, output: 500, cacheRead: 8500, cacheWrite: 0, reasoning: 0,
          totalTokens: 10000, cacheHitRate: 0.89, calls: 2,
          cost: 0.12, totalCostWithPlan: 0.12, apiCost: 0.12, costUsd: 0.017,
          sessionCount: 1, pricedSessionCount: 1, unpricedSessionCount: 0, durationMs: 12000,
        },
        byRole: [],
        byModel: [],
        sessions: [],
      }),
    })

    let bodyText = ''
    const res = {
      statusCode: 0,
      headersSent: false,
      setHeader() {},
      writeHead(code) { this.statusCode = code },
      end(chunk) { bodyText = String(chunk ?? ''); this.headersSent = true },
    }
    await handler({ method: 'GET', url: `/vulfinder/api/costs?taskId=${encodeURIComponent(taskId)}`, headers: {} }, res)
    assert.equal(res.statusCode, 200)
    const parsed = JSON.parse(bodyText)
    assert.equal(parsed.taskId, taskId)
    assert.equal(parsed.symbol, '¥')
    assert.equal(parsed.totals.cost, 0.12)
  } finally {
    await fs.rm(tmp, { recursive: true, force: true })
  }
})

test('buildTaskCostReport recovers real subagent labels and settledMs timing from sessionProjectionCache', async () => {
  const tmp = await makeTempDir('vulfinder-costs-proj-')
  try {
    const ledgerPath = await writeLedger(tmp, {
      version: 2,
      config: { currency: 'CNY', symbol: '¥', fxRates: { USD: 1, CNY: 7.0 } },
      days: {
        '2026-12-26': {
          sessions: [
            { id: 's-main', input: 1000, output: 200, cacheRead: 0, cacheWrite: 0, calls: 2, cost: 0.01, costCny: 0.07 },
            { id: 's-plan', input: 20000, output: 4000, cacheRead: 100000, cacheWrite: 0, calls: 10, cost: 0.1, costCny: 0.7 },
            { id: 's-build', input: 10000, output: 2000, cacheRead: 50000, cacheWrite: 0, calls: 6, cost: 0.05, costCny: 0.35 },
            { id: 's-verify', input: 8000, output: 1500, cacheRead: 40000, cacheWrite: 0, calls: 4, cost: 0.04, costCny: 0.28 },
          ],
        },
      },
    })

    // Realistic DSH SessionHeaders have NO label/title fields; those come from projections!
    const trace = {
      complete: true,
      root: { header: { id: 's-main', version: 4, createdAt: 1798100000000, isSeeded: false }, live: false },
      target: { header: { id: 's-main', version: 4, createdAt: 1798100000000, isSeeded: false }, live: false },
      ancestors: [],
      descendants: [
        {
          session: { header: { id: 's-plan', version: 4, origin: 'subagent', parentSession: 's-main', createdAt: 1798100010000, isSeeded: false }, live: false },
          descendants: [
            { session: { header: { id: 's-build', version: 4, origin: 'subagent', parentSession: 's-plan', createdAt: 1798100020000, isSeeded: false }, live: false }, descendants: [] },
            { session: { header: { id: 's-verify', version: 4, origin: 'subagent', parentSession: 's-plan', createdAt: 1798100030000, isSeeded: false }, live: false }, descendants: [] },
          ],
        },
      ],
    }

    const projectionsById = {
      's-main': {
        title: { title: 'Dify 源码漏洞挖掘' },
        subagentCatalog: [{ id: 's-plan', mode: 'continuable', label: 'vulfinder-planner', createdAt: 1798100010000 }],
      },
      's-plan': {
        subagent: { mode: 'continuable', label: 'vulfinder-planner' },
        subagentTiming: { settledMs: 1_534_000 },
        subagentCatalog: [
          { id: 's-build', mode: 'one-shot', label: 'vulfinder-builder', createdAt: 1798100020000 },
          { id: 's-verify', mode: 'one-shot', label: 'vulfinder-verifier-finding-01', createdAt: 1798100030000 },
        ],
      },
      's-build': { subagentTiming: { settledMs: 748_000 } },
      's-verify': { subagentTiming: { settledMs: 136_000 } },
    }

    const report = await buildTaskCostReport({
      state: { taskId: 'task-proj-1', title: 'Dify 审计', goal: 'Audit', status: 'paused', mainSessionId: 's-main', intents: {} },
      sessionQuery: { async traceSession() { return trace } },
      sessionProjectionCache: {
        cachedSnapshot(header) {
          const values = projectionsById[header.id]
          return values ? { asOfSeq: 1, values } : undefined
        },
      },
      ledgerPath,
    })

    const byId = Object.fromEntries(report.sessions.map((s) => [s.id, s]))
    assert.equal(byId['s-main'].role, 'main')
    assert.equal(byId['s-main'].badge, '项目')
    assert.equal(byId['s-main'].title, 'Dify 源码漏洞挖掘')

    assert.equal(byId['s-plan'].role, 'planner')
    assert.equal(byId['s-plan'].badge, 'VP')
    assert.equal(byId['s-plan'].title, 'vulfinder-planner')
    assert.equal(byId['s-plan'].durationMs, 1_534_000)

    assert.equal(byId['s-build'].role, 'builder')
    assert.equal(byId['s-build'].badge, 'VB')
    assert.equal(byId['s-build'].title, 'vulfinder-builder')
    assert.equal(byId['s-build'].durationMs, 748_000)

    assert.equal(byId['s-verify'].role, 'verifier')
    assert.equal(byId['s-verify'].badge, 'VV1')
    assert.equal(byId['s-verify'].title, 'vulfinder-verifier-finding-01')
    assert.equal(byId['s-verify'].durationMs, 136_000)
  } finally {
    await fs.rm(tmp, { recursive: true, force: true })
  }
})
