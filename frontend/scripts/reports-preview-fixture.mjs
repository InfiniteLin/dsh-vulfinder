import http from 'node:http'
import path from 'node:path'
import { mkdir, mkdtemp, writeFile, rm } from 'node:fs/promises'
import { fileURLToPath } from 'node:url'
import { TaskStore } from '../../src/store.mjs'
import { ToolRuntime } from '../../src/tools/runtime.mjs'
import { createVulfinderHttpHandler } from '../../src/http.mjs'
import { workerReport } from '../../test/helpers/finding-report.mjs'

const output = fileURLToPath(new URL('../output/playwright/', import.meta.url))
await mkdir(output, { recursive: true })
const root = await mkdtemp(path.join(output, 'report-fixture-'))
const store = await TaskStore.create(root, { taskId: 'report-fixture', goal: '漏洞报告端到端验收', scope: ['127.0.0.1'] })
const runtime = new ToolRuntime({ store, service: { config: {}, assertBudget() {} }, role: 'worker', intentId: 'intent-fixture' })
const evidence = await runtime.execute('record_evidence', { summary: 'Local fixture observation', content: { expected: 403, actual: 200 } })
const fact = await runtime.execute('add_fact', { summary: '测试接口未校验资源所有者', evidence_ids: [evidence.id] })
const finding = await runtime.execute('report_finding', {
  title: '测试接口存在对象访问控制缺失', evidence_ids: [evidence.id], fact_ids: [fact.id],
  repro: '1. 使用账户 A 登录本地测试服务。\n2. 请求账户 B 的测试资源。\n3. 测试接口返回 B 的资源；安全预期为拒绝访问。',
  report_markdown: workerReport({ title: 'CVE Submission Draft: 测试接口存在对象访问控制缺失', product: 'Fixture Org / Fixture App / test-commit-abc123', cwe: 'CWE-639', repro: '1. 使用账户 A 登录本地测试服务。\n2. 请求账户 B 的测试资源。\n3. 接口返回 B 的资源；安全预期是拒绝访问。', evidence: `${fact.id}\n${evidence.id}\n${evidence.path}\nSHA-256: ${evidence.sha256}` }),
  report: { vendor: 'Fixture Org', product: 'Fixture App', affected_versions: ['test-commit-abc123'],
    description_en: 'An authorization issue in the test fixture allows authenticated users to read a different account record.',
    cwe: 'CWE-639', impact: '测试账户间数据暴露', remediation: '读取资源前校验所有者。' },
})
await store.close()
const handler = createVulfinderHttpHandler({ dir: root })
let closing = false
const server = http.createServer((req, res) => {
  if (req.method === 'POST' && req.url === '/__fixture_shutdown') {
    res.end('stopping'); setImmediate(() => void close()); return
  }
  void handler(req, res)
})
await new Promise(resolve => server.listen(0, '127.0.0.1', resolve))
const info = { url: `http://127.0.0.1:${server.address().port}/vulfinder/app`, root, findingId: finding.id }
await writeFile(path.join(output, 'report-fixture.json'), JSON.stringify(info))
console.log(JSON.stringify(info))
async function close() {
  if (closing) return
  closing = true
  server.closeAllConnections()
  await new Promise(resolve => server.close(resolve))
  if (path.dirname(path.resolve(root)) !== path.resolve(output)) throw new Error('Unexpected cleanup target')
  await rm(root, { recursive: true, force: true })
}
process.on('SIGINT', () => void close())
