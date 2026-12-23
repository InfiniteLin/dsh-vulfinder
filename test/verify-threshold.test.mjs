import assert from 'node:assert/strict'
import { createServer } from 'node:http'
import { mkdtemp, readFile, rm } from 'node:fs/promises'
import os from 'node:os'
import path from 'node:path'
import test from 'node:test'
import { DEFAULT_VERIFY_MIN_SCORE, normalizeCvssEstimate, normalizeVerifyMinScore, triageFinding } from '../src/verify-threshold.mjs'
import { StorageSettings, storageSettingsFor } from '../src/storage-settings.mjs'
import { TaskStore } from '../src/store.mjs'
import { VulfinderService, dashboardFromState } from '../src/service.mjs'
import { DshSubagentRuntime } from '../src/subagent.mjs'
import { registerRoleTools } from '../src/role-tools.mjs'
import { registerService, resolveService, unregisterService } from '../src/registry.mjs'
import { createVulfinderHttpHandler } from '../src/http.mjs'
import { workerReport } from './helpers/finding-report.mjs'

const LOW_VECTOR = 'CVSS:3.1/AV:N/AC:H/PR:L/UI:N/S:U/C:L/I:N/A:N' // 3.1 Low
const MED_VECTOR = 'CVSS:3.1/AV:N/AC:L/PR:L/UI:N/S:U/C:L/I:N/A:N' // 4.3 Medium
const ADMIN_HIGH_VECTOR = 'CVSS:3.1/AV:N/AC:L/PR:H/UI:N/S:U/C:H/I:H/A:H' // 7.2 High (requires PR:H admin)
const LOCAL_USER_VECTOR = 'CVSS:3.1/AV:L/AC:L/PR:L/UI:N/S:U/C:H/I:H/A:H' // 7.8 High (local AV:L + PR:L, allowed)

test('verify-threshold normalization and triage rules default to 4.0 and fail-open on missing estimates', () => {
  assert.equal(DEFAULT_VERIFY_MIN_SCORE, 4.0)
  assert.equal(normalizeVerifyMinScore(), 4.0)
  assert.equal(normalizeVerifyMinScore(0), 0)
  assert.equal(normalizeVerifyMinScore(7.0), 7.0)
  assert.equal(normalizeVerifyMinScore(4.24), 4.2)
  for (const bad of [-0.1, 10.1, NaN, Infinity, '4.0', null, {}]) {
    assert.throws(() => normalizeVerifyMinScore(bad))
  }

  const low = normalizeCvssEstimate(LOW_VECTOR)
  assert.equal(low.score, 3.1)
  const med = normalizeCvssEstimate(MED_VECTOR)
  assert.equal(med.score, 4.3)
  assert.equal(normalizeCvssEstimate(null), null)

  assert.equal(triageFinding({ estimate: low }, 4.0).verify, false)
  assert.equal(triageFinding({ estimate: med }, 4.0).verify, true)
  assert.equal(triageFinding({ estimate: low }, 0).verify, true, 'threshold 0 verifies everything')
  assert.equal(triageFinding({ estimate: null }, 4.0).verify, true, 'missing estimate verifies conservatively')
  assert.equal(triageFinding({ estimate: low }, 3.1).verify, true, 'boundary score >= threshold verifies')

  // Admin-only (PR:H) findings are skipped automatically even with high CVSS scores,
  // whereas local-vector (AV:L) findings with PR:N/PR:L remain eligible for auto-verification.
  const adminHigh = normalizeCvssEstimate(ADMIN_HIGH_VECTOR)
  assert.equal(adminHigh.score, 7.2)
  const adminTriage = triageFinding({ estimate: adminHigh }, 4.0)
  assert.equal(adminTriage.verify, false)
  assert.equal(adminTriage.reason, 'high_privileges')
  assert.equal(triageFinding({ estimate: adminHigh }, 0).verify, true, 'threshold 0 disables auto-triage including PR:H')

  const localUser = normalizeCvssEstimate(LOCAL_USER_VECTOR)
  assert.equal(localUser.score, 7.8)
  const localTriage = triageFinding({ estimate: localUser }, 4.0)
  assert.equal(localTriage.verify, true, 'local AV:L findings must NOT be filtered out')
  assert.equal(localTriage.reason, 'above_threshold')
})

test('defaultVerifyMinScore persists in console-settings.json and survives other setting writes', async (t) => {
  const root = await mkdtemp(path.join(os.tmpdir(), 'vulfinder-threshold-settings-'))
  t.after(() => rm(root, { recursive: true, force: true, maxRetries: 8, retryDelay: 50 }))

  const settings = storageSettingsFor(root)
  assert.equal((await settings.get()).defaultVerifyMinScore, 4.0)

  await settings.saveDefaultVerifyMinScore(7.0)
  assert.equal((await new StorageSettings(root).get()).defaultVerifyMinScore, 7.0)

  await settings.saveDefaultWorkerLimit(5)
  await settings.saveDefaultRoleModels({ planner: 'deepseek/deepseek-reasoner' })
  await settings.save(path.join(root, 'tasks-root'))

  const after = await new StorageSettings(root).get()
  assert.equal(after.defaultVerifyMinScore, 7.0)
  assert.equal(after.defaultWorkerLimit, 5)
  assert.equal(after.defaultRoleModels.planner, 'deepseek/deepseek-reasoner')
})

test('HTTP /api/verify-threshold updates defaults and tasks; /api/verify manually queues a skipped finding', async (t) => {
  const root = await mkdtemp(path.join(os.tmpdir(), 'vulfinder-threshold-http-'))
  const store = await TaskStore.create(root, { taskId: 'task-threshold-http', goal: 'Test HTTP threshold' })
  await store.patchTask({ status: 'paused' })
  await store.close()

  const server = createServer(createVulfinderHttpHandler({ dir: root }))
  await new Promise((resolve) => server.listen(0, '127.0.0.1', resolve))
  t.after(async () => {
    await new Promise((resolve) => server.close(resolve))
    await rm(root, { recursive: true, force: true, maxRetries: 8, retryDelay: 50 })
  })
  const base = `http://127.0.0.1:${server.address().port}/vulfinder/api`

  // Invalid values rejected
  const badRes = await fetch(`${base}/verify-threshold`, {
    method: 'POST',
    headers: { 'content-type': 'application/json' },
    body: JSON.stringify({ taskId: store.taskId, verifyMinScore: 12, saveDefault: true }),
  })
  assert.equal(badRes.status, 400)

  // Valid update persists default and updates paused historical task without resuming it
  const okRes = await fetch(`${base}/verify-threshold`, {
    method: 'POST',
    headers: { 'content-type': 'application/json' },
    body: JSON.stringify({ taskId: store.taskId, verifyMinScore: 7.0, saveDefault: true }),
  })
  assert.equal(okRes.status, 200)
  const okBody = await okRes.json()
  assert.equal(okBody.verifyMinScore, 7.0)
  assert.equal(okBody.defaultVerifyMinScore, 7.0)
  assert.equal(okBody.appliedToTask, true)

  const stateRes = await (await fetch(`${base}/state?taskId=${store.taskId}`)).json()
  assert.equal(stateRes.verifyMinScore, 7.0)
  assert.equal(stateRes.status, 'paused')

  // /api/verify rejects inactive/paused task cleanly with 409
  const verifyOffline = await fetch(`${base}/verify`, {
    method: 'POST',
    headers: { 'content-type': 'application/json' },
    body: JSON.stringify({ taskId: store.taskId, findingId: 'finding-x' }),
  })
  assert.equal(verifyOffline.status, 409)

  // Register a live running service with a skipped finding and trigger manual /api/verify
  let queuedId = null
  const liveStore = await TaskStore.create(root, { taskId: 'task-live-verify', goal: 'Live manual verify' })
  await liveStore.append({
    type: 'finding_added',
    payload: {
      finding: {
        id: 'finding-low-1',
        kind: 'finding',
        title: 'Low-value header issue',
        summary: 'Low-value header issue',
        status: 'suspected',
        severity: null,
        estimate: { score: 3.1, vector: LOW_VECTOR },
        evidenceIds: [],
        factIds: [],
        verification: { status: 'skipped', notes: 'below threshold' },
      },
    },
  })
  const liveService = {
    store: liveStore,
    ownedElsewhere: false,
    dashboard: () => dashboardFromState(liveStore.state),
    async enqueueVerifier({ findingId }) {
      queuedId = findingId
      return { findingId, queued: false, status: 'verifying' }
    },
  }
  registerService(liveService)
  t.after(async () => {
    unregisterService(liveService)
    await liveStore.close()
  })

  const manualRes = await fetch(`${base}/verify`, {
    method: 'POST',
    headers: { 'content-type': 'application/json' },
    body: JSON.stringify({ taskId: liveStore.taskId, findingId: 'finding-low-1' }),
  })
  assert.equal(manualRes.status, 200)
  const manualBody = await manualRes.json()
  assert.equal(manualBody.status, 'verifying')
  assert.equal(queuedId, 'finding-low-1')
})

test('auto-verification skips low-estimate findings without blocking prove_goal, while explicit verify_finding still verifies skipped items', async (t) => {
  const dir = await mkdtemp(path.join(os.tmpdir(), 'vulfinder-threshold-e2e-'))
  let service
  t.after(async () => {
    if (service) await service.close()
    await rm(dir, { recursive: true, force: true, maxRetries: 8, retryDelay: 50 })
  })

  const verifiedFindingIds = []
  const agents = new Map()
  let seq = 0

  const subagents = {
    async startActivation(request) {
      seq += 1
      const childId = request.childId ?? `child-${seq}`
      const label = String(request.label ?? '')
      const listeners = new Map()
      const inbox = []
      const emit = async (ev, payload) => {
        for (const fn of [...(listeners.get(ev) ?? [])]) await fn(payload)
      }
      const agent = {
        id: childId,
        ctx: {
          tools: { restrict() { return () => {} }, register() { return () => {} } },
          systemPrompt: { getSectionOrder() { return 0 }, section() { return () => {} } },
          on(ev, fn) {
            if (!listeners.has(ev)) listeners.set(ev, new Set())
            listeners.get(ev).add(fn)
            return () => listeners.get(ev)?.delete(fn)
          },
        },
        steer(msg) { inbox.push(msg) },
        cancel() {},
        async whenIdle() {},
      }
      agents.set(childId, agent)

      const role = label === 'vulfinder-planner' ? 'planner' : label.startsWith('vulfinder-verifier-') ? 'verifier' : 'worker'
      const roleTools = new Map()
      registerRoleTools({
        tools: { register(def) { roleTools.set(def.name, def); return () => {} } },
        role,
        getSubagents: () => subagents,
      })

      const resultPromise = (async () => {
        await new Promise((resolve) => setTimeout(resolve, 10))
        let prompt = request.prompt?.[0]?.text ?? ''
        const taskId = /TASK_ID: (\S+)/.exec(prompt)?.[1]
        const svc = resolveService(taskId)

        if (role === 'planner') {
          let round = 0
          let forcedChained = false
          while (true) {
            round += 1
            if (round === 1) {
              await roleTools.get('add_intent').execute({
                task_id: taskId,
                intents: [{ summary: 'Report low, chained-low, and medium findings' }],
              }, { agent })
            } else {
              const findings = Object.values(svc.store.state.findings)
              const chained = findings.find((f) => f.title === 'Chained low finding')
              const med = findings.find((f) => f.title === 'Medium finding')
              const localPriv = findings.find((f) => f.title === 'Local AV:L privilege escalation')
              if (chained?.verification?.status === 'skipped' && !forcedChained) {
                forcedChained = true
                // Explicit Planner call must bypass threshold on the chained finding
                await roleTools.get('verify_finding').execute({
                  task_id: taskId,
                  finding_id: chained.id,
                }, { agent })
              } else if (med?.verification?.status === 'verified' && localPriv?.verification?.status === 'verified' && chained?.verification?.status === 'verified') {
                // Ordinary low and PR:H findings are still 'skipped' — prove_goal must succeed without verifying them!
                const ev = Object.values(svc.store.state.evidence)[0]
                await roleTools.get('prove_goal').execute({
                  task_id: taskId,
                  goal_id: svc.store.state.goals[0].id,
                  evidence_id: ev.id,
                  reason: 'Medium and chained findings verified; low-value finding cleanly skipped',
                }, { agent })
              }
            }
            if (inbox.length === 0) await emit('agent/turn-stopping', { turn: round, signal: request.signal })
            if (inbox.length === 0) break
            prompt = inbox.shift().content[0].text
          }
          agents.delete(childId)
          return { text: 'planner done', stopReason: 'completed' }
        }

        if (role === 'worker') {
          const intentId = /INTENT_ID: (\S+)/.exec(prompt)?.[1]
          const ev = await roleTools.get('record_evidence').execute({
            task_id: taskId,
            intent_id: intentId,
            summary: 'Observed responses',
            content: { ok: true },
          }, { agent })
          await roleTools.get('report_finding').execute({
            task_id: taskId,
            intent_id: intentId,
            title: 'Low-value standalone finding',
            cvss_estimate: LOW_VECTOR,
            evidence_ids: [ev.id],
          }, { agent })
          await roleTools.get('report_finding').execute({
            task_id: taskId,
            intent_id: intentId,
            title: 'Chained low finding',
            cvss_estimate: LOW_VECTOR,
            evidence_ids: [ev.id],
          }, { agent })
          await roleTools.get('report_finding').execute({
            task_id: taskId,
            intent_id: intentId,
            title: 'Admin-only PR:H RCE',
            cvss_estimate: ADMIN_HIGH_VECTOR,
            evidence_ids: [ev.id],
          }, { agent })
          await roleTools.get('report_finding').execute({
            task_id: taskId,
            intent_id: intentId,
            title: 'Local AV:L privilege escalation',
            cvss_estimate: LOCAL_USER_VECTOR,
            evidence_ids: [ev.id],
          }, { agent })
          await roleTools.get('report_finding').execute({
            task_id: taskId,
            intent_id: intentId,
            title: 'Medium finding',
            cvss_estimate: MED_VECTOR,
            evidence_ids: [ev.id],
          }, { agent })
          await roleTools.get('finish').execute({
            task_id: taskId,
            intent_id: intentId,
            status: 'done',
            summary: 'Reported 3 findings with CVSS estimates',
          }, { agent })
          agents.delete(childId)
          return { text: 'worker done', stopReason: 'completed' }
        }

        if (role === 'verifier') {
          const findingId = /FINDING_ID: (\S+)/.exec(prompt)?.[1]
          verifiedFindingIds.push(findingId)
          const finding = svc.store.state.findings[findingId]
          const ev = await roleTools.get('record_evidence').execute({
            task_id: taskId,
            finding_id: findingId,
            summary: 'Independent proof',
            content: { reproduced: true },
          }, { agent })
          await roleTools.get('submit_verification').execute({
            task_id: taskId,
            finding_id: findingId,
            verdict: 'verified',
            cvss_vector: MED_VECTOR,
            notes: '复测确认有效。',
            repro: '1. 重放请求确认影响。',
            evidence_ids: [ev.id],
            report_markdown: workerReport({ title: finding.title }),
          }, { agent })
          agents.delete(childId)
          return { text: 'verifier done', stopReason: 'completed' }
        }
        return { text: '', stopReason: 'completed' }
      })()

      return { childId, result: resultPromise, dispose: async () => { agents.delete(childId) } }
    },
  }

  const runtime = new DshSubagentRuntime({
    subagents,
    parent: { id: 'main' },
    agents,
    roleBinding: true,
  })

  service = await VulfinderService.start({
    dir,
    goal: 'Triage low-value findings against default 4.0 threshold',
    scope: ['127.0.0.1'],
    runtime,
    config: { maxWorkers: 3, maxSeconds: 20 },
  })

  await service.store.waitFor((s) => s.status === 'done', { timeoutMs: 8000 })
  await service.waitForIdle()

  const findings = Object.values(service.store.state.findings)
  const standaloneLow = findings.find((f) => f.title === 'Low-value standalone finding')
  const adminPrH = findings.find((f) => f.title === 'Admin-only PR:H RCE')
  const localPriv = findings.find((f) => f.title === 'Local AV:L privilege escalation')
  const chainedLow = findings.find((f) => f.title === 'Chained low finding')
  const medium = findings.find((f) => f.title === 'Medium finding')

  assert.equal(standaloneLow.verification.status, 'skipped')
  assert.equal(standaloneLow.estimate.score, 3.1)
  assert.equal(standaloneLow.rating ?? null, null)
  assert.ok(!verifiedFindingIds.includes(standaloneLow.id), 'standalone low-value finding must not consume a Verifier')

  assert.equal(adminPrH.verification.status, 'skipped')
  assert.equal(adminPrH.verification.triageReason, 'high_privileges')
  assert.equal(adminPrH.estimate.score, 7.2)
  assert.ok(!verifiedFindingIds.includes(adminPrH.id), 'PR:H admin finding must not auto-consume a Verifier')
  const adminDraft = await readFile(path.join(service.store.dir, 'artifacts/reports', `${adminPrH.id}.md`), 'utf8')
  assert.match(adminDraft, /高权限前提·未复核/)
  assert.match(adminDraft, /PR:H/)

  const skippedDraft = await readFile(path.join(service.store.dir, 'artifacts/reports', `${standaloneLow.id}.md`), 'utf8')
  assert.match(skippedDraft, /低价值·未复核/)
  assert.match(skippedDraft, /预估 CVSS 3\.1/)

  assert.equal(localPriv.verification.status, 'verified', 'AV:L finding must auto-verify')
  assert.equal(chainedLow.verification.status, 'verified')
  assert.equal(medium.verification.status, 'verified')
  assert.equal(verifiedFindingIds.length, 3)
})
