import assert from 'node:assert/strict'
import { createServer } from 'node:http'
import { mkdtemp, readFile, rm } from 'node:fs/promises'
import os from 'node:os'
import path from 'node:path'
import test from 'node:test'
import { TaskStore } from '../src/store.mjs'
import { VulfinderService } from '../src/service.mjs'
import { DshSubagentRuntime } from '../src/subagent.mjs'
import { registerRoleTools } from '../src/role-tools.mjs'
import { registerService, resolveService, unregisterService } from '../src/registry.mjs'
import { createVulfinderHttpHandler } from '../src/http.mjs'
import { composeProjectFor, injectDockerLabels, teardownDockerEnvironment } from '../src/env-docker.mjs'
import { redactSecrets } from '../src/util.mjs'
import { workerReport } from './helpers/finding-report.mjs'

test('redactSecrets preserves task-<uuid> paths while redacting real sk- API keys', () => {
  const pocPath = 'D:\\Documents\\dsh-vulfinder\\tasks\\task-a6093319-19d2-4759-9545-7c91058222eb\\workspace\\poc\\exploit.py'
  const sample = `PoC: ${pocPath}\nHeader: sk-proj-1234567890abcdef`
  const redacted = redactSecrets(sample)
  assert.ok(redacted.includes(pocPath), 'task-<uuid> must never be corrupted into ta<redacted>')
  assert.ok(!redacted.includes('sk-proj-1234567890abcdef'), 'real sk-* secret must be redacted')
  assert.ok(redacted.includes('<redacted>'))
})

test('Verifier generates standalone # 验证报告 with reproduction steps when verified and rejection reason when rejected', async (t) => {
  const root = await mkdtemp(path.join(os.tmpdir(), 'vulfinder-ver-report-'))
  const store = await TaskStore.create(root, {
    taskId: 'task-a6093319-19d2-4759-9545-7c91058222eb',
    goal: 'Verify standalone verification reports',
    scope: ['127.0.0.1'],
  })
  const service = { store, closed: false, ownedElsewhere: false, config: {}, assertBudget() {} }
  registerService(service)

  const workerTools = new Map()
  const verifierTools = new Map()
  registerRoleTools({ tools: { register(def) { workerTools.set(def.name, def); return () => {} } }, role: 'worker' })
  registerRoleTools({ tools: { register(def) { verifierTools.set(def.name, def); return () => {} } }, role: 'verifier' })

  const server = createServer(createVulfinderHttpHandler({ dir: root }))
  await new Promise((resolve) => server.listen(0, '127.0.0.1', resolve))
  t.after(async () => {
    unregisterService(service)
    await new Promise((resolve) => server.close(resolve))
    await store.close()
    await rm(root, { recursive: true, force: true })
  })
  const base = `http://127.0.0.1:${server.address().port}/vulfinder/api`

  const ev1 = await workerTools.get('record_evidence').execute({
    task_id: store.taskId,
    intent_id: 'intent-1',
    summary: 'Worker initial probe',
    content: { status: 200 },
  }, {})
  const passFinding = await workerTools.get('report_finding').execute({
    task_id: store.taskId,
    intent_id: 'intent-1',
    title: 'RBAC 绕过导致越权签发令牌',
    evidence_ids: [ev1.id],
  }, {})
  const failFinding = await workerTools.get('report_finding').execute({
    task_id: store.taskId,
    intent_id: 'intent-1',
    title: '沙箱读取 /proc/1/environ 泄露凭据',
    evidence_ids: [ev1.id],
  }, {})

  // Unverified finding has no verification report yet -> 404
  const unverifiedRes = await fetch(`${base}/verification-report?taskId=${store.taskId}&findingId=${passFinding.id}`)
  assert.equal(unverifiedRes.status, 404)
  await unverifiedRes.text()

  // Settle verified finding with reproduction steps
  const verEv = await verifierTools.get('record_evidence').execute({
    task_id: store.taskId,
    finding_id: passFinding.id,
    summary: '独立复测抓包记录',
    content: { status: 201, token: 'minted' },
  }, {})
  const pocSaved = await verifierTools.get('write_file').execute({
    task_id: store.taskId,
    finding_id: passFinding.id,
    path: 'poc/rbac_bypass.py',
    content: 'print("reproduced")\n',
  }, {})
  await verifierTools.get('submit_verification').execute({
    task_id: store.taskId,
    finding_id: passFinding.id,
    verdict: 'verified',
    cvss_vector: 'CVSS:3.1/AV:N/AC:L/PR:L/UI:N/S:U/C:H/I:H/A:N',
    notes: '在独立隔离容器中以普通成员账号成功越权签发 owner 应用的访问令牌。',
    repro: '1. 登录普通成员账号获取 Cookie。\n2. 请求 POST /console/api/resource-access-tokens 返回 201。\n3. 使用返回令牌读取目标应用详情返回 200。',
    evidence_ids: [verEv.id],
    report: { poc_path: pocSaved.absolutePath },
    report_markdown: workerReport({ title: 'RBAC 绕过导致越权签发令牌', pocPath: pocSaved.absolutePath }),
  }, {})

  // Settle rejected finding with rejection reason
  await verifierTools.get('submit_verification').execute({
    task_id: store.taskId,
    finding_id: failFinding.id,
    verdict: 'rejected',
    exclusion_reason: 'not_reproducible',
    notes: '默认 Landlock 策略下读取 /proc/1/environ 返回 EACCES，接口实际返回 HTTP 400 invalid_binding_path，原结论依赖关闭隔离的非默认测试脚手架。',
  }, {})

  const passReport = await (await fetch(`${base}/verification-report?taskId=${store.taskId}&findingId=${passFinding.id}`)).text()
  assert.match(passReport, /^# 验证报告\n\n> 漏洞评级：高危 · CVSS 3\.1 8\.1/)
  assert.match(passReport, /## 复测结论[\s\S]*越权签发 owner 应用/)
  assert.match(passReport, /## 复现步骤[\s\S]*POST \/console\/api\/resource-access-tokens/)
  assert.ok(passReport.includes(pocSaved.absolutePath), 'PoC path with task-<uuid> must stay intact without ta<redacted>')

  const failVerReport = await (await fetch(`${base}/verification-report?taskId=${store.taskId}&findingId=${failFinding.id}`)).text()
  assert.match(failVerReport, /^# 验证报告\n\n> 漏洞评级：不计 · 不可复现/)
  assert.match(failVerReport, /## 未通过理由[\s\S]*默认 Landlock 策略下读取 \/proc\/1\/environ 返回 EACCES/)

  const failVulnDraft = await (await fetch(`${base}/report?taskId=${store.taskId}&findingId=${failFinding.id}`)).text()
  assert.match(failVulnDraft, /判定未通过，未通过理由详见验证报告/)
})

test('report_finding auto-enqueues Verifier, host child-limit errors seamlessly re-queue instead of inconclusive, and prove_goal waits for ratings', async (t) => {
  const dir = await mkdtemp(path.join(os.tmpdir(), 'vulfinder-autoverify-'))
  let service
  t.after(async () => {
    if (service) await service.close()
    await rm(dir, { recursive: true, force: true, maxRetries: 8, retryDelay: 50 })
  })

  let verifierStartAttempts = 0
  let prematureProveBlocked = false
  const agents = new Map()
  let seq = 0

  const subagents = {
    async startActivation(request) {
      const label = String(request.label ?? '')
      if (label.startsWith('vulfinder-verifier-')) {
        verifierStartAttempts += 1
        if (verifierStartAttempts === 1) {
          throw new Error('subagent limit reached (active child limit: 8); wait for an existing child to finish')
        }
      }
      seq += 1
      const childId = request.childId ?? `child-${seq}`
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

      const roleTools = new Map()
      const role = label === 'vulfinder-planner' ? 'planner' : label.startsWith('vulfinder-verifier-') ? 'verifier' : 'worker'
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
          while (true) {
            round += 1
            if (round === 1) {
              await roleTools.get('add_intent').execute({
                task_id: taskId,
                intents: [
                  { summary: 'Audit auth bypass' },
                  { summary: 'Companion worker freeing slot' },
                ],
              }, { agent })
            } else {
              const findings = Object.values(svc.store.state.findings)
              const ev = Object.values(svc.store.state.evidence)[0]
              if (findings.length > 0 && findings.some((f) => f.verification?.status === 'verifying')) {
                const blocked = await roleTools.get('prove_goal').execute({
                  task_id: taskId,
                  goal_id: svc.store.state.goals[0].id,
                  evidence_id: ev.id,
                  reason: 'Attempt premature prove_goal while verifier is still queued/running',
                }, { agent })
                if (blocked?.error) prematureProveBlocked = true
              } else if (findings.length > 0 && findings.every((f) => f.verification?.status === 'verified')) {
                await roleTools.get('prove_goal').execute({
                  task_id: taskId,
                  goal_id: svc.store.state.goals[0].id,
                  evidence_id: ev.id,
                  reason: 'All findings verified and rated',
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
          const intent = svc.store.state.intents[intentId]
          if (intent.summary === 'Audit auth bypass') {
            const ev = await roleTools.get('record_evidence').execute({
              task_id: taskId,
              intent_id: intentId,
              summary: 'Observed bypass',
              content: { status: 200 },
            }, { agent })
            // Worker reports finding -> role-tools must auto-enqueue Verifier!
            await roleTools.get('report_finding').execute({
              task_id: taskId,
              intent_id: intentId,
              title: 'Auth bypass candidate',
              status: 'confirmed',
              repro: 'GET /admin',
              evidence_ids: [ev.id],
            }, { agent })
          } else {
            await new Promise((resolve) => setTimeout(resolve, 35))
          }
          await roleTools.get('finish').execute({
            task_id: taskId,
            intent_id: intentId,
            status: 'done',
            summary: 'worker finished',
          }, { agent })
          agents.delete(childId)
          return { text: 'worker done', stopReason: 'completed' }
        }

        if (role === 'verifier') {
          const findingId = /FINDING_ID: (\S+)/.exec(prompt)?.[1]
          const ev = await roleTools.get('record_evidence').execute({
            task_id: taskId,
            finding_id: findingId,
            summary: 'Verifier independent proof',
            content: { verified: true },
          }, { agent })
          await roleTools.get('submit_verification').execute({
            task_id: taskId,
            finding_id: findingId,
            verdict: 'verified',
            cvss_vector: 'CVSS:3.1/AV:N/AC:L/PR:N/UI:N/S:U/C:H/I:H/A:N',
            notes: '独立复现确认越权访问。',
            repro: '1. 发送未授权请求。\n2. 返回敏感数据。',
            evidence_ids: [ev.id],
            report_markdown: workerReport({ title: 'Auth bypass candidate' }),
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
    goal: 'Ensure every finding is automatically verified and rated before goal completion',
    scope: ['127.0.0.1'],
    runtime,
    config: { maxWorkers: 4, maxSeconds: 20 },
  })

  await service.store.waitFor((s) => s.status === 'done', { timeoutMs: 8000 })
  await service.waitForIdle()

  assert.equal(verifierStartAttempts, 2, 'Verifier must retry automatically after transient active child limit error')
  assert.equal(prematureProveBlocked, true, 'prove_goal must reject premature completion while findings are still verifying')
  const findings = Object.values(service.store.state.findings)
  assert.equal(findings.length, 1)
  assert.equal(findings[0].verification.status, 'verified')
  assert.equal(findings[0].severity, 'critical')
  assert.equal(findings[0].rating.score, 9.1)
})

test('POSIX bash/sh wrapper injects Docker labels and teardown cleans compose-network and post-baseline vf-* leaks while sparing pre-existing containers', async () => {
  const bashWrapped = injectDockerLabels(
    ['bash', '-lc', 'cid=$(docker create golang:1.24-bookworm sleep 900); docker start "$cid"'],
    { taskId: 'task-xyz', ownerId: 'intent-42' },
  )
  assert.equal(bashWrapped.touchedDocker, true)
  assert.match(bashWrapped.argv[2], /docker\(\) \{/)
  assert.match(bashWrapped.argv[2], /vulfinder\.task=task-xyz/)
  assert.match(bashWrapped.argv[2], /vulfinder\.owner=intent-42/)
  assert.match(bashWrapped.argv[2], /vulfinder\.ephemeral=true/)

  const taskId = 'task-a6093319-19d2-4759-9545-7c91058222eb'
  const composeProject = composeProjectFor(taskId)
  const calls = []
  const removedContainers = new Set()
  const removedNetworks = new Set()

  const runCmd = async ({ argv }) => {
    calls.push(argv)
    if (argv[0] === 'docker' && argv[1] === 'rm') {
      for (const id of argv.slice(4)) removedContainers.add(id)
      return { code: 0, stdout: '', stderr: '' }
    }
    if (argv[0] === 'docker' && argv[1] === 'network' && argv[2] === 'rm') {
      for (const id of argv.slice(3)) removedNetworks.add(id)
      return { code: 0, stdout: '', stderr: '' }
    }
    if (argv[0] === 'docker' && argv[1] === 'ps') {
      const filterIdx = argv.indexOf('--filter')
      const filter = filterIdx >= 0 ? argv[filterIdx + 1] : null
      const allRows = [
        {
          ID: 'preexisting-user-container-0001',
          Names: 'loving_kare',
          Image: 'ubuntu:20.04',
          Networks: 'bridge',
          Mounts: '',
          Labels: '',
        },
        {
          ID: 'python-spawned-on-compose-net-0002',
          Names: 'vf-rbac-verifier-community',
          Image: 'langgenius/dify-api:1.20.0',
          Networks: `${composeProject}_default`,
          Mounts: '',
          Labels: '',
        },
        {
          ID: 'unlabeled-mounted-container-0003',
          Names: 'amazing_lehmann',
          Image: 'golang:1.24-bookworm',
          Networks: 'bridge',
          Mounts: '/mnt/e/挖漏比赛/Dify/dify-1.20.0',
          Labels: '',
        },
      ].filter((r) => !removedContainers.has(r.ID))

      if (filter === `network=${composeProject}_default`) {
        const rows = allRows.filter((r) => r.Networks.includes(`${composeProject}_default`))
        return { code: 0, stdout: rows.map((r) => JSON.stringify(r)).join('\n'), stderr: '' }
      }
      if (!filter) {
        return { code: 0, stdout: allRows.map((r) => JSON.stringify(r)).join('\n'), stderr: '' }
      }
      return { code: 0, stdout: '', stderr: '' }
    }
    if (argv[0] === 'docker' && argv[1] === 'network' && argv[2] === 'ls') {
      const filterIdx = argv.indexOf('--filter')
      if (filterIdx < 0) {
        const nets = [
          { ID: 'net-bridge', Name: 'bridge', Labels: '' },
          { ID: 'net-leaked-vf', Name: 'vf-dify-net', Labels: '' },
        ].filter((n) => !removedNetworks.has(n.ID))
        return { code: 0, stdout: nets.map((n) => JSON.stringify(n)).join('\n'), stderr: '' }
      }
      return { code: 0, stdout: '', stderr: '' }
    }
    return { code: 0, stdout: '', stderr: '' }
  }

  await teardownDockerEnvironment({
    taskId,
    composeProject,
    baseline: { containers: ['preexisting-user-container-0001'], networks: ['net-bridge'] },
    taskDir: 'E:\\挖漏比赛\\Dify',
    knownImages: ['langgenius/dify-api:1.20.0'],
    runCmd,
  })

  // Pre-attached container must be removed BEFORE `docker compose down` so network removal succeeds
  const firstRmIdx = calls.findIndex((c) => c[0] === 'docker' && c[1] === 'rm' && c.includes('python-spawned-on-compose-net-0002'))
  const composeDownIdx = calls.findIndex((c) => c[0] === 'docker' && c[1] === 'compose' && c.includes('down'))
  assert.ok(firstRmIdx >= 0 && firstRmIdx < composeDownIdx, 'containers attached to compose network must be removed before compose down')
  assert.equal(removedContainers.has('python-spawned-on-compose-net-0002'), true)
  assert.equal(removedContainers.has('unlabeled-mounted-container-0003'), true)
  assert.equal(removedContainers.has('preexisting-user-container-0001'), false, 'pre-existing user containers must never be removed')
  assert.equal(removedNetworks.has('net-leaked-vf'), true, 'post-baseline vf-* network must be cleaned up')
})
