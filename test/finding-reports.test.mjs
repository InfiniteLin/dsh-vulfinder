import assert from 'node:assert/strict'
import { createServer } from 'node:http'
import { mkdtemp, readFile, readdir, rm, writeFile } from 'node:fs/promises'
import os from 'node:os'
import path from 'node:path'
import test from 'node:test'
import { TaskStore } from '../src/store.mjs'
import { ToolRuntime } from '../src/tools/runtime.mjs'
import { addEvidence, addFact, addFinding } from '../src/graph.mjs'
import { reportPath, verificationReportPath } from '../src/finding-reports.mjs'
import { cvssSeverity, scoreCvss31 } from '../src/finding-rating.mjs'
import { createVulfinderHttpHandler } from '../src/http.mjs'
import { registerService, unregisterService } from '../src/registry.mjs'
import { workerReport } from './helpers/finding-report.mjs'
import { redactSecrets } from '../src/util.mjs'

async function fixture(t) {
  const root = await mkdtemp(path.join(os.tmpdir(), 'vulfinder-report-'))
  const store = await TaskStore.create(root, { taskId: 'task-reports', goal: 'Authorized fixture audit', scope: ['127.0.0.1'] })
  t.after(async () => { await store.close(); await rm(root, { recursive: true, force: true }) })
  const runtime = new ToolRuntime({ store, service: { config: {}, assertBudget() {} }, role: 'worker', intentId: 'intent-fixture' })
  const evidence = await runtime.execute('record_evidence', { summary: 'Cross-account comparison', content: { expected: 403, actual: 200 } })
  const fact = await addFact(store, { summary: 'Fixture returns another account record', evidence_ids: [evidence.id] }, 'intent-fixture')
  return { root, store, runtime, evidence, fact }
}

test('CVSS 3.1 base vectors and the requested severity boundaries', () => {
  for (const [score, severity] of [
    [0, 'not_counted'], [0.1, 'low'], [3.9, 'low'], [4, 'medium'], [6.9, 'medium'],
    [7, 'high'], [8.9, 'high'], [9, 'critical'], [10, 'critical'],
  ]) assert.equal(cvssSeverity(score), severity)

  const base = 'CVSS:3.1/AV:N/AC:L/PR:N/UI:N/S:U/C:H/I:H/A:H'
  assert.equal(scoreCvss31(base).score, 9.8)
  assert.equal(scoreCvss31(base.replace('S:U', 'S:C')).score, 10)
  assert.equal(scoreCvss31('CVSS:3.1/S:C/AV:N/AC:L/PR:L/UI:N/C:L/I:L/A:N').score, 6.4)
  assert.equal(scoreCvss31('cvss:3.1/av:n/ac:l/pr:n/ui:n/s:u/c:h/i:h/a:h').vector, base)
  assert.equal(scoreCvss31('CVSS:3.1/AV:N/AC:L/PR:N/UI:N/S:U/C:N/I:N/A:N').score, 0)
  assert.throws(() => scoreCvss31(base.replace('3.1', '3.0')), /CVSS:3.1/)
  assert.throws(() => scoreCvss31(base.replace('A:H', 'I:H')), /duplicate/)
})

test('Verifier scores an existing report, can exclude a known finding, and preserves human edits', async t => {
  const { store, runtime, evidence } = await fixture(t)
  const body = workerReport({ title: 'Fixture rating example' })
  const finding = await runtime.execute('report_finding', {
    title: 'Fixture rating example', severity: 'high', evidence_ids: [evidence.id], report_markdown: body,
  })
  assert.equal(finding.severity, null)
  const service = { config: {}, assertBudget() {} }
  const verifier = new ToolRuntime({ store, service, role: 'verifier', findingId: finding.id })
  const observed = await verifier.execute('record_evidence', { summary: 'Review evidence', content: 'Fixture review result' })
  const verified = { verdict: 'verified', notes: 'Reviewed impact', repro: 'Fixture result', evidence_ids: [observed.id] }
  const missingRating = await verifier.execute('submit_verification', verified)
  assert.match(missingRating.error, /requires cvss_vector or exclusion_reason/)
  const inconclusiveExcluded = await verifier.execute('submit_verification', { verdict: 'inconclusive', notes: 'Env issue', exclusion_reason: 'not_reproducible' })
  assert.match(inconclusiveExcluded.error, /inconclusive finding cannot set exclusion_reason/)
  const unratedPending = await verifier.execute('submit_verification', { verdict: 'inconclusive', notes: 'Initial env unavailable' })
  assert.equal(unratedPending.rating, null)
  assert.equal(unratedPending.severity, null)

  const cvss_vector = 'CVSS:3.1/AV:N/AC:L/PR:L/UI:N/S:U/C:L/I:N/A:N'
  const settled = await verifier.execute('submit_verification', { ...verified, cvss_vector })
  assert.equal(settled.error, undefined)
  assert.equal(settled.severity, 'medium')
  assert.deepEqual(settled.rating, { score: 4.3, vector: cvss_vector })
  const file = path.join(store.dir, finding.reportPath)
  const ratedMarkdown = await readFile(file, 'utf8')
  assert.match(ratedMarkdown, /^# Fixture rating example\n\n> 漏洞评级：中危 · CVSS 3\.1 4\.3\n> CVSS:3\.1\//)

  const invalid = await verifier.execute('submit_verification', { ...verified, cvss_vector, exclusion_reason: 'public_poc' })
  assert.match(invalid.error, /no exclusion_reason/)
  const excluded = await verifier.execute('submit_verification', { ...verified, exclusion_reason: 'public_poc', notes: 'A previously published reproduction is documented in the review evidence.' })
  assert.equal(excluded.status, 'confirmed')
  assert.deepEqual(excluded.rating, { exclusion: 'public_poc' })
  assert.match(await readFile(file, 'utf8'), /^# Fixture rating example\n\n> 漏洞评级：不计 · 已有公开 PoC/)

  await writeFile(file, 'Human review notes')
  const pending = await verifier.execute('submit_verification', { verdict: 'inconclusive', notes: 'Fixture environment unavailable' })
  assert.deepEqual(pending.rating, { exclusion: 'public_poc' })
  assert.equal(pending.severity, 'not_counted')
  const rejected = await verifier.execute('submit_verification', { verdict: 'rejected', notes: 'No observed impact', exclusion_reason: 'not_reproducible' })
  assert.equal(rejected.severity, 'not_counted')
  assert.deepEqual(rejected.rating, { exclusion: 'not_reproducible' })
  assert.equal(await readFile(file, 'utf8'), 'Human review notes')
})

test('each successful finding has its own 7-section vulnerability report containing impact category, verifiable details and PoC absolute path', async t => {
  const { store, runtime, evidence, fact } = await fixture(t)
  const pocFile = await runtime.execute('write_file', { path: 'pocs/fixture_idor.py', content: 'print("poc")\n' })
  assert.ok(path.isAbsolute(pocFile.absolutePath), 'write_file must return absolutePath for PoC scripts')
  const input = {
    title: 'Fixture access control issue', status: 'confirmed', evidence_ids: [evidence.id], fact_ids: [fact.id],
    repro: '1. Sign in as account A.\n2. Request account B record.\n3. Observe response 200 with record B.\n```\nAuthorization: Bearer fixture-secret-value',
    report: {
      vendor: 'Fixture Org', product: 'Fixture App', affected_versions: ['1.2.3'],
      component: 'GET /records/:id',
      cwe: 'CWE-639', impact_category: '越权操作与账号接管', impact: 'Cross-account record disclosure', attack_vector: 'HTTP record identifier',
      prerequisites: 'Authenticated ordinary account', root_cause: 'Missing owner check in getRecord',
      poc_path: pocFile.absolutePath,
      expected_result: '403', actual_result: '200 with another account record', remediation: 'Enforce record ownership',
      references: ['https://example.org/advisory'], credit: 'Fixture researcher',
    },
  }
  input.report_markdown = workerReport({
    title: 'Fixture access control issue',
    product: 'Fixture Org / Fixture App / 1.2.3',
    prerequisites: input.report.prerequisites,
    impact: input.report.impact,
    rootCause: input.report.root_cause,
    cwe: 'CWE-639',
    pocPath: pocFile.absolutePath,
    repro: input.repro,
    status: 'Worker-reported confirmed; not independently reviewed',
    evidence: `${evidence.id}\n${evidence.path}\nSHA-256: ${evidence.sha256}\n${fact.id}`,
  })
  const first = await runtime.execute('report_finding', input)
  const second = await runtime.execute('report_finding', { title: 'Separate suspected issue', evidence_ids: [evidence.id], report_markdown: workerReport({ status: 'suspected' }) })
  assert.equal(first.error, undefined)
  assert.notEqual(first.reportArtifact.path, second.reportArtifact.path)
  assert.deepEqual(first.reportArtifact.missingFields, [])
  assert.ok(second.reportArtifact.missingFields.includes('危害分类'))
  assert.ok(second.reportArtifact.missingFields.includes('影响版本范围'))
  assert.ok(second.reportArtifact.missingFields.includes('PoC绝对路径'))
  assert.equal(first.reportArtifact.impactCategory, '越权操作与账号接管')
  const body = await readFile(path.join(store.dir, first.reportArtifact.path), 'utf8')
  for (const expected of ['## 漏洞名称', '## 危害分类', '越权操作与账号接管', '## 影响版本范围', '## 利用前置条件', '## 使用效果', '## 漏洞成因', '## PoC绝对路径', 'Fixture App', '1.2.3', 'CWE-639', 'Sign in as account A', 'Cross-account record disclosure', pocFile.absolutePath, evidence.sha256, fact.id]) assert.ok(body.includes(expected), expected)
  assert.equal(first.reportArtifact.origin, 'worker')
  assert.equal(store.state.findings[first.id].intentId, 'intent-fixture')
  assert.equal(store.state.findings[first.id].reportMarkdown, redactSecrets(input.report_markdown))
  assert.ok(body.includes('Authorization: Bearer <redacted>'))
  assert.ok(!body.includes('fixture-secret-value'))
  assert.equal(body, redactSecrets(input.report_markdown), 'runtime saves the Worker narrative without writing a template')
  assert.equal((await readdir(path.join(store.dir, 'artifacts/reports'))).length, 2)
  const legacy = await readFile(path.join(store.dir, second.reportArtifact.path), 'utf8')
  assert.ok(legacy.includes('suspected'))
  assert.ok(legacy.includes('待补充'))
  assert.ok(!legacy.includes('Fixture App'), 'unknown product is not inferred from another finding')
  await store.close()
  await rm(path.join(store.dir, first.reportArtifact.path))
  const reopened = await new TaskStore(store.root, store.taskId).open()
  assert.equal(await readFile(path.join(store.dir, first.reportArtifact.path), 'utf8'), body, 'missing file restored from persisted Worker text')
  await reopened.close()
})

test('invalid CVE metadata and report write failures do not persist a finding', async t => {
  const { store, runtime, evidence } = await fixture(t)
  for (const report of [[], { cwe: 'injection' }, { references: ['file:///secret'] }, { vendor: {} }, { affected_versions: 'all' }]) {
    const result = await runtime.execute('report_finding', { title: 'Invalid metadata', evidence_ids: [evidence.id], report, report_markdown: workerReport() })
    assert.ok(result.error)
  }
  await writeFile(path.join(store.dir, 'artifacts/reports'), 'blocking file')
  const failed = await runtime.execute('report_finding', { title: 'Cannot save report', evidence_ids: [evidence.id], report_markdown: workerReport() })
  assert.ok(failed.error)
  assert.equal(Object.keys(store.state.findings).length, 0)
})

test('supplied report_markdown is strictly validated while omitting it creates a lightweight discovery draft', async t => {
  const { store, runtime, evidence } = await fixture(t)
  const headingsOnly = ['漏洞名称', '危害分类', '影响版本范围', '利用前置条件', '使用效果', '漏洞成因', 'PoC绝对路径'].map(title => `## ${title}`).join('\n\n')
  for (const [report_markdown, expected] of [[' ', /report_markdown is required/], ['# Only a title', /missing required sections/], [headingsOnly, /empty sections/]]) {
    const result = await runtime.execute('report_finding', { title: 'Worker must write valid report if supplied', evidence_ids: [evidence.id], report_markdown })
    assert.match(result.error, expected)
  }
  assert.equal(Object.keys(store.state.findings).length, 0)
  const draft = await runtime.execute('report_finding', { title: 'Lightweight discovery candidate', evidence_ids: [evidence.id] })
  assert.equal(draft.error, undefined)
  assert.equal(draft.reportArtifact.origin, 'draft')
  assert.equal(runtime.definitions().find(tool => tool.name === 'report_finding').parameters.required.includes('report_markdown'), false)
})

test('opening a legacy task backfills reports without editing events or overwriting human reports', async t => {
  const { root, store, evidence } = await fixture(t)
  const finding = { id: 'finding-old', title: 'Legacy candidate', summary: 'Old observation', status: 'suspected', evidenceIds: [evidence.id], factIds: [], repro: 'Legacy steps' }
  await store.append({ type: 'finding_added', payload: { finding } })
  await store.close()
  const events = await readFile(store.eventsFile, 'utf8')
  const snapshot = await readFile(store.stateFile, 'utf8')
  const reopened = await new TaskStore(root, store.taskId).open()
  const report = path.join(store.dir, reportPath(finding.id))
  const legacyBody = await readFile(report, 'utf8')
  assert.match(legacyBody, /Legacy candidate/)
  assert.match(legacyBody, /## 危害分类/)
  assert.match(legacyBody, /## PoC绝对路径/)
  assert.match(legacyBody, /并非 Agent 原始报告/)
  assert.equal(await readFile(store.eventsFile, 'utf8'), events)
  assert.equal(await readFile(store.stateFile, 'utf8'), snapshot)
  await writeFile(report, 'Human reviewed draft')
  await reopened.close()
  const again = await new TaskStore(root, store.taskId).open()
  assert.equal(await readFile(report, 'utf8'), 'Human reviewed draft')
  await again.close()
})

test('concurrent findings create complete independent files and leave no temporary artifacts', async t => {
  const { store, evidence } = await fixture(t)
  const results = await Promise.all(Array.from({ length: 6 }, (_, index) => addFinding(store, { title: `Concurrent ${index}`, evidence_ids: [evidence.id], report_markdown: workerReport({ title: `Concurrent ${index}` }) })))
  const files = await readdir(path.join(store.dir, 'artifacts/reports'))
  assert.equal(files.length, 6)
  assert.ok(files.every(name => name.endsWith('.md')))
  for (const finding of results) assert.ok((await readFile(path.join(store.dir, reportPath(finding.id)), 'utf8')).includes(finding.title))
})

test('real HTTP report endpoint previews, downloads, validates identifiers and returns the persisted report', async t => {
  const { root, store, evidence } = await fixture(t)
  const finding = await addFinding(store, { title: '<script>untrusted title</script>', evidence_ids: [evidence.id], report_markdown: workerReport() })
  const handler = createVulfinderHttpHandler({ dir: root })
  const server = createServer(handler)
  await new Promise(resolve => server.listen(0, '127.0.0.1', resolve))
  t.after(() => new Promise(resolve => server.close(resolve)))
  const base = `http://127.0.0.1:${server.address().port}/vulfinder/api`
  const query = new URLSearchParams({ taskId: store.taskId, findingId: finding.id })
  const response = await fetch(`${base}/report?${query}`)
  assert.equal(response.status, 200)
  assert.match(response.headers.get('content-type'), /^text\/plain/)
  assert.equal(response.headers.get('x-content-type-options'), 'nosniff')
  assert.equal(await response.text(), await readFile(path.join(store.dir, reportPath(finding.id)), 'utf8'))
  const download = await fetch(`${base}/report?${query}&download=1`)
  assert.equal(download.headers.get('content-disposition'), `attachment; filename="${finding.id}.md"`)
  await download.text()
  const head = await fetch(`${base}/report?${query}`, { method: 'HEAD' })
  assert.equal(await head.text(), '')
  for (const [query, status] of [['', 400], [`taskId=${store.taskId}&findingId=../state`, 400], [`taskId=${store.taskId}&findingId=__proto__`, 400], [`taskId=${store.taskId}&findingId=finding-unknown`, 404]]) {
    const invalid = await fetch(`${base}/report?${query}`)
    assert.equal(invalid.status, status)
    await invalid.text()
  }
  const state = await (await fetch(`${base}/state?taskId=${store.taskId}`)).json()
  assert.equal(state.findings[0].report.path, reportPath(finding.id))
  const active = { store, dashboard: () => ({ activeAgents: [{ key: 'running-worker' }], workerLimit: 7, workerQueueDepth: 2 }) }
  registerService(active)
  t.after(() => unregisterService(active))
  const activeState = await (await fetch(`${base}/state?taskId=${store.taskId}`)).json()
  assert.equal(activeState.activeAgents[0].key, 'running-worker')
  assert.equal(activeState.workerLimit, 7)
  assert.equal(activeState.workerQueueDepth, 2)
})

test('Verifier assessment renders under 利用前提与综合评价 in verification reports for verified and rejected findings', async t => {
  const { store, runtime, evidence } = await fixture(t)
  const service = { config: {}, assertBudget() {} }

  const verifiedFinding = await runtime.execute('report_finding', {
    title: 'Admin-only command execution',
    evidence_ids: [evidence.id],
    report_markdown: workerReport({ title: 'Admin-only command execution' }),
  })
  const v1 = new ToolRuntime({ store, service, role: 'verifier', findingId: verifiedFinding.id })
  const ev1 = await v1.execute('record_evidence', { summary: 'admin exec', content: { uid: '0' } })
  const res1 = await v1.execute('submit_verification', {
    verdict: 'verified',
    cvss_vector: 'CVSS:3.1/AV:N/AC:L/PR:H/UI:N/S:U/C:H/I:H/A:H',
    notes: '独立复现确认命令执行，但必须持有管理员 Cookie。',
    assessment: '利用前提较苛刻（需管理员高权限账号 PR:H），虽可造成 RCE，但在未授权外部攻击场景下实战价值有限。',
    evidence_ids: [ev1.id],
    repro: '1. 登录管理员账号\n2. 调用 /admin/exec',
  })
  assert.equal(res1.error, undefined)
  assert.equal(store.state.findings[verifiedFinding.id].verification.assessment, '利用前提较苛刻（需管理员高权限账号 PR:H），虽可造成 RCE，但在未授权外部攻击场景下实战价值有限。')
  const verReport1 = await readFile(path.join(store.dir, verificationReportPath(verifiedFinding.id)), 'utf8')
  assert.match(verReport1, /## 利用前提与综合评价\n\n利用前提较苛刻/)
  assert.ok(verReport1.indexOf('## 利用前提与综合评价') > verReport1.indexOf('## 复测结论'))
  assert.ok(verReport1.indexOf('## 利用前提与综合评价') < verReport1.indexOf('## 复现步骤'))

  const rejectedFinding = await runtime.execute('report_finding', {
    title: 'Claimed pre-auth RCE requiring non-default debug flag',
    evidence_ids: [evidence.id],
  })
  const v2 = new ToolRuntime({ store, service, role: 'verifier', findingId: rejectedFinding.id })
  const res2 = await v2.execute('submit_verification', {
    verdict: 'rejected',
    exclusion_reason: 'not_exploitable',
    notes: '默认配置下接口返回 403，无法复现。',
    assessment: '依赖非默认调试开关且需管理员开启，默认部署不可利用，综合风险极低。',
  })
  assert.equal(res2.error, undefined)
  const verReport2 = await readFile(path.join(store.dir, verificationReportPath(rejectedFinding.id)), 'utf8')
  assert.match(verReport2, /## 未通过理由/)
  assert.match(verReport2, /## 利用前提与综合评价\n\n依赖非默认调试开关/)
})
