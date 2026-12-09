// Scripted Worker/Verifier output for tests, independent of backend report generation.
export function workerReport({
  title = 'Fixture finding',
  impactCategory = '越权操作与账号接管',
  versions = '待补充',
  prerequisites = '待补充',
  impact = '待验证',
  rootCause = '待补充',
  pocPath = 'D:/tmp/fixture-poc.py',
  product = null,
  cwe = null,
  repro = null,
  evidence = null,
  status = null,
} = {}) {
  const versionText = product ? `${product}${versions && versions !== '待补充' ? ` (${versions})` : ''}` : versions
  const causeText = [cwe ? `CWE: ${cwe}` : null, rootCause, evidence ? `Evidence: ${evidence}` : null].filter(Boolean).join('\n')
  const effectText = [impact, status ? `状态: ${status}` : null].filter(Boolean).join('\n')
  const pocText = [pocPath, repro ? `复现说明:\n${repro}` : null].filter(Boolean).join('\n')
  return `# ${title}

## 漏洞名称
${title}

## 危害分类
${impactCategory}

## 影响版本范围
${versionText}

## 利用前置条件
${prerequisites}

## 使用效果
${effectText}

## 漏洞成因
${causeText}

## PoC绝对路径
${pocText}
`
}
