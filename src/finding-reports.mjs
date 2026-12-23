import { link, readFile, rename, stat, unlink, writeFile } from 'node:fs/promises'
import { randomUUID } from 'node:crypto'
import path from 'node:path'
import { injectFindingRatingMarkdown, ratingExclusionLabels } from './finding-rating.mjs'
import { ensureDir, isPlainObject, redactSecrets, resolveInside, sha256 } from './util.mjs'

const TEXT_FIELDS = {
  vendor: 'Affected vendor / 厂商', product: 'Affected product / 产品',
  component: 'Affected component / 组件、文件、函数或接口',
  description_en: 'Optional concise vulnerability description',
  cwe: 'Known CWE identifier, e.g. CWE-79; omit if undetermined',
  attack_vector: 'Attack vector and entry point',
  prerequisites: '利用前置条件（认证、权限、配置或依赖前提）',
  impact_category: '危害分类（按实际危害归类，例如：RCE、权限提升、身份认证绕过、越权操作与账号接管、数据/配置篡改与破坏、敏感信息泄露、SSRF、拒绝服务等）',
  impact: '使用效果（实际可达到的安全影响）',
  root_cause: '漏洞成因（根因与源码位置）',
  poc_path: 'PoC绝对路径（通过 write_file 保存的 PoC 文件绝对路径）',
  expected_result: 'Expected safe behavior', actual_result: 'Observed behavior from the reproduction',
  remediation: 'Fix or mitigation recommendation', credit: 'Reporter attribution, only if known',
}
export const findingReportSchema = {
  type: 'object', additionalProperties: false,
  description: 'Structured vulnerability report details. Supply evidence-backed values; omit unknowns.',
  properties: {
    ...Object.fromEntries(Object.entries(TEXT_FIELDS).map(([key, description]) => [key, { type: 'string', maxLength: 20000, description }])),
    affected_versions: { type: 'array', maxItems: 100, items: { type: 'string', maxLength: 2000 }, description: '影响版本范围（实际验证受影响的版本或提交，不得凭空推断全部版本）' },
    references: { type: 'array', maxItems: 100, items: { type: 'string', maxLength: 2000 }, description: 'Known HTTP(S) advisory, source, issue or fix URLs; do not fabricate a public reference' },
  },
}

export function normalizeFindingReport(value) {
  if (value == null) return {}
  if (!isPlainObject(value)) throw new Error('report must be an object')
  const result = {}
  for (const key of Object.keys(TEXT_FIELDS)) {
    if (value[key] == null) continue
    if (typeof value[key] !== 'string' || value[key].length > 20000) throw new Error(`report.${key} must be a string of at most 20000 characters`)
    if (value[key].trim()) result[key] = value[key].trim()
  }
  if (result.cwe && !/^CWE-[1-9]\d*$/.test(result.cwe)) throw new Error('report.cwe must be a CWE identifier, or omitted if unknown')
  for (const key of ['affected_versions', 'references']) {
    if (value[key] == null) continue
    if (!Array.isArray(value[key]) || value[key].length > 100 || value[key].some(item => typeof item !== 'string' || !item.trim() || item.length > 2000)) {
      throw new Error(`report.${key} must contain at most 100 non-empty strings`)
    }
    result[key] = [...new Set(value[key].map(item => item.trim()))]
  }
  for (const reference of result.references ?? []) {
    let url
    try { url = new URL(reference) } catch { throw new Error('report.references must contain HTTP(S) URLs') }
    if (!['http:', 'https:'].includes(url.protocol) || url.username || url.password) throw new Error('report.references must contain HTTP(S) URLs without credentials')
  }
  return result
}

export const REQUIRED_REPORT_SECTIONS = [
  '漏洞名称',
  '危害分类',
  '影响版本范围',
  '利用前置条件',
  '使用效果',
  '漏洞成因',
  'PoC绝对路径',
]

export const REQUIRED_CVE_SECTIONS = REQUIRED_REPORT_SECTIONS

export function reportMarkdownDescription(mode = 'optional') {
  const sections = REQUIRED_REPORT_SECTIONS.join('、')
  if (mode === 'verified') {
    return `完整的漏洞报告 Markdown 正文（verdict="verified" 时必填，除非已存在 Agent 撰写的报告）。必须包含以下 7 个非空二级标题章节：${sections}。其中“危害分类”按实际危害归类（如 RCE、权限提升、身份认证绕过、越权操作与账号接管、数据/配置篡改与破坏、敏感信息泄露、SSRF、拒绝服务等）；“PoC绝对路径”应填写通过 write_file 保存的 PoC 脚本绝对路径（取返回的 absolutePath）。`
  }
  return `可选的漏洞报告 Markdown 正文（探索阶段 Worker 可省略，留待 Verifier 输出最终报告）。若提供，必须包含以下 7 个非空二级标题章节：${sections}。`
}

export function validateAgentReport(value) {
  if (typeof value !== 'string' || !value.trim()) throw new Error('report_markdown is required when supplied and must be a non-empty vulnerability report')
  if (Buffer.byteLength(value, 'utf8') > 512000) throw new Error('report_markdown exceeds 512000 bytes')
  const lines = value.split('\n')
  const headings = lines.flatMap((line, index) => /^#{1,3}\s/.test(line)
    ? [{ text: line.replace(/^#{1,3}\s+(?:\d+[.)、]\s*)?/, '').trim().toLowerCase(), index }]
    : [])
  const match = (heading, section) => heading.text === section.toLowerCase() || heading.text.startsWith(`${section.toLowerCase()} /`)
  const missing = REQUIRED_REPORT_SECTIONS.filter(section => !headings.some(heading => match(heading, section)))
  if (missing.length) throw new Error(`report_markdown is missing required sections: ${missing.join(', ')}. Include all 7 sections; use "待补充" for unknowns.`)
  const empty = REQUIRED_REPORT_SECTIONS.filter(section => {
    const position = headings.findIndex(heading => match(heading, section))
    return !lines.slice(headings[position].index + 1, headings[position + 1]?.index ?? lines.length)
      .some(line => line.trim() && !/^`{3,}\w*$/.test(line.trim()))
  })
  if (empty.length) throw new Error(`report_markdown has empty sections: ${empty.join(', ')}. Supply your analysis or explicitly mark unknowns as "待补充".`)
  return redactSecrets(value)
}

export function reportPath(findingId) {
  if (!/^[a-zA-Z0-9][a-zA-Z0-9_-]*$/.test(findingId)) throw new Error('invalid finding id')
  return `artifacts/reports/${findingId}.md`
}

export function verificationReportPath(findingId) {
  if (!/^[a-zA-Z0-9][a-zA-Z0-9_-]*$/.test(findingId)) throw new Error('invalid finding id')
  return `artifacts/verifications/${findingId}.md`
}

export function hasVerificationReport(finding) {
  return ['verified', 'rejected', 'inconclusive'].includes(finding?.verification?.status)
}

export function reportDescriptor(finding) {
  const report = finding.report ?? {}
  const missingFields = []
  if (!report.impact_category) missingFields.push('危害分类')
  if (!report.affected_versions?.length) missingFields.push('影响版本范围')
  if (!report.prerequisites) missingFields.push('利用前置条件')
  if (!report.impact) missingFields.push('使用效果')
  if (!report.root_cause) missingFields.push('漏洞成因')
  if (!report.poc_path) missingFields.push('PoC绝对路径')
  const verificationStatus = finding.verification?.status ?? 'unverified'
  if (finding.status !== 'confirmed' && verificationStatus !== 'verified') missingFields.push('影响验证')
  const origin = finding.reportOrigin ?? ((finding.reportMarkdown || finding.hasAgentReport) ? 'worker' : 'legacy-template')
  return {
    path: reportPath(finding.id),
    verificationReportPath: hasVerificationReport(finding) ? verificationReportPath(finding.id) : null,
    impactCategory: report.impact_category ?? null,
    format: 'markdown',
    kind: 'vulnerability-report',
    origin,
    verificationStatus,
    missingFields,
  }
}

const text = value => value == null || value === '' ? '待补充' : String(value)

export function renderFindingReport(state, finding, storeDir = null) {
  const r = finding.report ?? {}
  const verStatus = finding.verification?.status ?? 'unverified'
  const isHighPrivilegeSkip = verStatus === 'skipped'
    && (finding.verification?.triageReason === 'high_privileges' || /PR:H/.test(String(finding.verification?.notes ?? '')))
  const banner = verStatus === 'rejected'
    ? '> 该候选发现经独立复核（Verifier）判定未通过，未通过理由详见验证报告。'
    : verStatus === 'verified'
      ? '> 该漏洞已经独立复核（Verifier）验证确认，复现步骤详见验证报告。'
      : verStatus === 'skipped'
        ? (isHighPrivilegeSkip
            ? `> 该候选发现需要高权限/管理员权限（PR:H${finding.estimate ? `，预估 CVSS ${finding.estimate.score.toFixed(1)}` : ''}），未自动进行独立复核；报告内容为 Worker 探索阶段所得，未经验证。`
            : `> 该候选发现预估价值低于复核阈值${finding.estimate ? `（预估 CVSS ${finding.estimate.score.toFixed(1)}）` : ''}，未自动进行独立复核；报告内容为 Worker 探索阶段所得，未经验证。`)
        : finding.reportOrigin === 'draft'
          ? '> 此文件为探索阶段根据已收集证据生成的初始草稿，等待独立复核（Verifier）验证并补全。未知信息保持待补充。'
          : '> 此文件由系统根据历史记录补生成，并非 Agent 原始报告。未知信息保持待补充。'
  const verificationLabel = finding.verification?.status === 'verified'
    ? '已独立复核确认 / Independently verified'
    : finding.verification?.status === 'rejected'
      ? '独立复核未通过 / Rejected by independent verifier'
      : finding.verification?.status === 'skipped'
        ? (isHighPrivilegeSkip
            ? '高权限前提·未复核 / Skipped: requires high/admin privileges (PR:H)'
            : '低价值·未复核 / Skipped: below verification threshold')
        : finding.status === 'confirmed'
          ? '已确认（Worker 报告；未独立复核） / Worker-reported confirmed; not independently reviewed'
          : '待验证 / Suspected'

  const versionLines = []
  if (r.vendor || r.product) versionLines.push([r.vendor, r.product].filter(Boolean).join(' / '))
  if (r.affected_versions?.length) versionLines.push(r.affected_versions.join(', '))
  const versionText = versionLines.join('\n') || '待补充'

  const effectText = r.impact || (finding.summary && finding.summary !== finding.title ? finding.summary : '') || '待补充'

  const causeLines = []
  if (r.component) causeLines.push(`组件 / 位置：${r.component}`)
  if (r.cwe) causeLines.push(`漏洞类型：${r.cwe}`)
  if (r.root_cause) causeLines.push(r.root_cause)
  const causeText = causeLines.join('\n') || '待补充'

  let pocText = r.poc_path || ''
  if (!pocText && storeDir && finding.evidenceIds?.length) {
    const firstEv = state.evidence?.[finding.evidenceIds[0]]
    if (firstEv?.path) pocText = path.resolve(storeDir, firstEv.path)
  }
  if (!pocText && finding.repro) {
    pocText = `待保存 PoC 脚本（当前复现步骤：${finding.repro}）`
  }

  const sections = [
    '# 漏洞报告',
    `${banner}\n> 状态：${verificationLabel} · Finding ID: ${finding.id}`,
    `## 漏洞名称\n\n${text(finding.title)}`,
    `## 危害分类\n\n${text(r.impact_category)}`,
    `## 影响版本范围\n\n${versionText}`,
    `## 利用前置条件\n\n${text(r.prerequisites)}`,
    `## 使用效果\n\n${effectText}`,
    `## 漏洞成因\n\n${causeText}`,
    `## PoC绝对路径\n\n${text(pocText)}`,
  ]
  return redactSecrets(`${sections.join('\n\n')}\n`)
}

/**
 * Write via an atomic, no-overwrite link, preserving any human edits.
 * A replacement is allowed only when the file still matches the last generated
 * content. Older discovery drafts use draftSha256 for the same check.
 */
export async function ensureFindingReport(store, finding, { replaceDraft = false } = {}) {
  const relative = reportPath(finding.id)
  const absolute = resolveInside(store.dir, relative)
  let exists = false
  try {
    if (!(await stat(absolute)).isFile()) throw new Error(`report path is not a file: ${relative}`)
    exists = true
  } catch (error) { if (error.code !== 'ENOENT') throw error }

  if (exists && !replaceDraft) return reportDescriptor(finding)
  if (!finding.reportMarkdown && (finding.hasAgentReport || finding.reportOrigin === 'worker' || finding.reportOrigin === 'verifier')) {
    const recovered = await store.findPersistedReportMarkdown?.(finding.id)
    if (recovered) finding.reportMarkdown = recovered
    else if (exists) return reportDescriptor(finding)
  }
  const body = finding.reportMarkdown ?? renderFindingReport(store.state, finding, store.dir)
  const content = injectFindingRatingMarkdown(body, finding)

  if (exists) {
    const current = await readFile(absolute, 'utf8')
    const currentHash = sha256(current)
    if (current === content) {
      finding.reportFileSha256 = currentHash
      return reportDescriptor(finding)
    }
    if (currentHash !== (finding.reportFileSha256 ?? finding.draftSha256)) {
      return reportDescriptor(finding)
    }
    const temporary = `${absolute}.${randomUUID()}.tmp`
    try {
      await writeFile(temporary, content, { encoding: 'utf8', flag: 'wx' })
      await rename(temporary, absolute)
    } catch (error) {
      await unlink(temporary).catch(() => {})
      throw error
    }
    finding.reportFileSha256 = sha256(content)
    return reportDescriptor(finding)
  }

  await ensureDir(path.dirname(absolute))
  const temporary = `${absolute}.${randomUUID()}.tmp`
  try {
    // New findings carry the Worker/Verifier narrative when provided, or a
    // lightweight structured draft until independent verification completes.
    await writeFile(temporary, content, { encoding: 'utf8', flag: 'wx' })
    try {
      await link(temporary, absolute)
      finding.reportFileSha256 = sha256(content)
    } catch (error) { if (error.code !== 'EEXIST') throw error }
  } finally { await unlink(temporary).catch(error => { if (error.code !== 'ENOENT') throw error }) }
  return reportDescriptor(finding)
}

export async function readFindingReport(store, findingId) {
  const finding = Object.hasOwn(store.state.findings, findingId) ? store.state.findings[findingId] : null
  if (!finding) throw Object.assign(new Error('finding not found'), { statusCode: 404 })
  await ensureFindingReport(store, finding)
  return readFile(resolveInside(store.dir, reportPath(finding.id)), 'utf8')
}

export function renderVerificationReport(state, finding, storeDir = null) {
  const ver = finding.verification ?? {}
  const verdict = ver.status ?? 'unverified'
  const exclusionKey = finding.rating?.exclusion ?? null
  const exclusionLabel = exclusionKey ? (ratingExclusionLabels[exclusionKey] ?? exclusionKey) : null
  const verdictLabel = verdict === 'verified'
    ? '验证通过（独立复现确认）'
    : verdict === 'rejected'
      ? `验证未通过${exclusionLabel ? `（${exclusionLabel}）` : ''}`
      : '复测受阻（待补充前置条件）'
  const stamp = ver.verifiedAt ? ` · 复测时间：${ver.verifiedAt}` : ''

  const sections = [
    '# 验证报告',
    `> 复测结论：${verdictLabel} · Finding ID: ${finding.id}${stamp}`,
    `## 候选漏洞\n\n${text(finding.title)}`,
  ]

  if (verdict === 'verified') {
    sections.push(`## 复测结论\n\n${text(ver.notes)}`)
    if (ver.assessment) {
      sections.push(`## 利用前提与综合评价\n\n${ver.assessment}`)
    }
    sections.push(`## 复现步骤\n\n${text(ver.repro || finding.repro)}`)
  } else if (verdict === 'rejected') {
    sections.push(`## 未通过理由\n\n${text(ver.notes)}`)
    if (ver.assessment) {
      sections.push(`## 利用前提与综合评价\n\n${ver.assessment}`)
    }
    if (ver.repro) {
      sections.push(`## 复测过程记录\n\n${ver.repro}`)
    }
  } else {
    sections.push(`## 受阻原因\n\n${text(ver.notes)}`)
    if (ver.assessment) {
      sections.push(`## 利用前提与综合评价\n\n${ver.assessment}`)
    }
  }

  const evidenceLines = []
  if (finding.report?.poc_path) {
    evidenceLines.push(`- PoC 脚本：\`${finding.report.poc_path}\``)
  }
  const evIds = ver.evidenceIds?.length ? ver.evidenceIds : []
  for (const id of evIds) {
    const ev = state?.evidence?.[id]
    if (ev) {
      const fullPath = storeDir && ev.path ? path.resolve(storeDir, ev.path) : (ev.path ?? '')
      evidenceLines.push(`- \`${id}\`：${ev.summary || '复测证据'}${fullPath ? `（\`${fullPath}\`）` : ''}`)
    } else {
      evidenceLines.push(`- \`${id}\``)
    }
  }
  if (evidenceLines.length > 0) {
    sections.push(`## 验证证据\n\n${evidenceLines.join('\n')}`)
  }

  const body = redactSecrets(`${sections.join('\n\n')}\n`)
  return injectFindingRatingMarkdown(body, finding)
}

export async function ensureVerificationReport(store, finding, { replace = false } = {}) {
  if (!hasVerificationReport(finding)) return null
  const relative = verificationReportPath(finding.id)
  const absolute = resolveInside(store.dir, relative)
  let exists = false
  try {
    if (!(await stat(absolute)).isFile()) throw new Error(`verification report path is not a file: ${relative}`)
    exists = true
  } catch (error) {
    if (error.code !== 'ENOENT') throw error
  }
  if (exists && !replace) return relative

  const content = renderVerificationReport(store.state, finding, store.dir)
  await ensureDir(path.dirname(absolute))
  const temporary = `${absolute}.${randomUUID()}.tmp`
  try {
    await writeFile(temporary, content, { encoding: 'utf8', flag: 'wx' })
    if (exists) {
      await rename(temporary, absolute)
    } else {
      try {
        await link(temporary, absolute)
      } catch (error) {
        if (error.code !== 'EEXIST') throw error
      }
    }
  } finally {
    await unlink(temporary).catch(error => { if (error.code !== 'ENOENT') throw error })
  }
  return relative
}

export async function readVerificationReport(store, findingId) {
  const finding = Object.hasOwn(store.state.findings, findingId) ? store.state.findings[findingId] : null
  if (!finding) throw Object.assign(new Error('finding not found'), { statusCode: 404 })
  if (!hasVerificationReport(finding)) {
    throw Object.assign(new Error('该发现尚未完成独立复测，暂无验证报告'), { statusCode: 404 })
  }
  await ensureVerificationReport(store, finding)
  return readFile(resolveInside(store.dir, verificationReportPath(finding.id)), 'utf8')
}
