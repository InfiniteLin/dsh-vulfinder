const impactValues = { H: 0.56, L: 0.22, N: 0 }
const baseMetrics = {
  AV: { N: 0.85, A: 0.62, L: 0.55, P: 0.2 },
  AC: { L: 0.77, H: 0.44 },
  PR: { N: 0.85, L: 0.62, H: 0.27 },
  UI: { N: 0.85, R: 0.62 },
  S: { U: 1, C: 1.08 },
  C: impactValues,
  I: impactValues,
  A: impactValues,
}

export const ratingExclusionLabels = {
  not_exploitable: '不可利用',
  public_poc: '已有公开 PoC',
  theoretical: '纯理论',
  not_reproducible: '不可复现',
  rejected: '独立复核未通过',
}

export const ratingExclusions = ['not_exploitable', 'public_poc', 'theoretical', 'not_reproducible']

const severityLabels = { low: '低危', medium: '中危', high: '高危', critical: '危急' }

export function cvssSeverity(score) {
  if (score === 0) return 'not_counted'
  if (score < 4) return 'low'
  if (score < 7) return 'medium'
  if (score < 9) return 'high'
  return 'critical'
}

// FIRST CVSS v3.1 specification, section 7.1 and Appendix A.
export function scoreCvss31(vector) {
  if (typeof vector !== 'string') throw new Error('cvss_vector must be a CVSS:3.1 base vector')
  const [version, ...entries] = vector.trim().toUpperCase().split('/')
  const metricNames = Object.keys(baseMetrics)
  if (version !== 'CVSS:3.1' || entries.length !== metricNames.length) {
    throw new Error('cvss_vector must contain CVSS:3.1 and all eight base metrics')
  }
  const metrics = new Map()
  for (const entry of entries) {
    const match = /^([A-Z]+):([A-Z])$/.exec(entry)
    const [, name, value] = match ?? []
    if (!Object.hasOwn(baseMetrics, name) || !Object.hasOwn(baseMetrics[name], value) || metrics.has(name)) {
      throw new Error(`invalid or duplicate CVSS 3.1 base metric: ${entry}`)
    }
    metrics.set(name, value)
  }
  const value = name => baseMetrics[name][metrics.get(name)]
  const changedScope = metrics.get('S') === 'C'
  const impactSubscore = 1 - (1 - value('C')) * (1 - value('I')) * (1 - value('A'))
  const impact = changedScope
    ? 7.52 * (impactSubscore - 0.029) - 3.25 * (impactSubscore - 0.02) ** 15
    : 6.42 * impactSubscore
  const privileges = changedScope ? { N: 0.85, L: 0.68, H: 0.5 }[metrics.get('PR')] : value('PR')
  const exploitability = 8.22 * value('AV') * value('AC') * privileges * value('UI')
  const rawScore = Math.min(value('S') * (impact + exploitability), 10)
  const score = impact <= 0 ? 0 : Math.ceil(Math.round(rawScore * 100000) / 10000) / 10
  return { score, vector: `CVSS:3.1/${metricNames.map(name => `${name}:${metrics.get(name)}`).join('/')}` }
}

export function verificationRating(verdict, { cvss_vector: vector, exclusion_reason: exclusion }, existing = null) {
  if (exclusion !== undefined && !ratingExclusions.includes(exclusion)) {
    throw new Error('invalid exclusion_reason')
  }
  if (vector !== undefined) {
    if (exclusion !== undefined || verdict !== 'verified') {
      throw new Error('cvss_vector requires a verified verdict with no exclusion_reason')
    }
    const rating = scoreCvss31(vector)
    if (rating.score === 0) throw new Error('a verified, scored finding requires a positive CVSS 3.1 base score')
    return { severity: cvssSeverity(rating.score), rating }
  }
  if (verdict === 'verified') {
    if (exclusion === undefined) {
      throw new Error('a verified finding requires cvss_vector or exclusion_reason="public_poc"')
    }
    if (exclusion !== 'public_poc') {
      throw new Error('a verified finding can only be excluded for an existing public PoC')
    }
    return { severity: 'not_counted', rating: { exclusion: 'public_poc' } }
  }
  if (verdict === 'inconclusive') {
    if (exclusion !== undefined) {
      throw new Error('an inconclusive finding cannot set exclusion_reason; use verdict="rejected" for excluded findings')
    }
    return existing?.rating
      ? { severity: existing.severity ?? null, rating: existing.rating }
      : { severity: null, rating: null }
  }
  const reason = exclusion ?? 'rejected'
  return { severity: 'not_counted', rating: { exclusion: reason } }
}

export function findingRatingMarkdown(finding) {
  if (finding.rating?.exclusion) {
    return `> 漏洞评级：不计 · ${ratingExclusionLabels[finding.rating.exclusion]}\n\n`
  }
  if (finding.rating?.vector) {
    const { score, vector } = finding.rating
    return `> 漏洞评级：${severityLabels[finding.severity]} · CVSS 3.1 ${score.toFixed(1)}\n> ${vector}\n\n`
  }
  return ''
}

export function injectFindingRatingMarkdown(body, finding) {
  const block = findingRatingMarkdown(finding).trim()
  if (!block) return body
  const match = /^([ \t]*# [^\r\n]+)(?:\r?\n|$)/.exec(body)
  if (!match) return `${block}\n\n${body}`
  const heading = match[1]
  const rest = body.slice(match[0].length).replace(/^(?:\r?\n)+/, '')
  return rest ? `${heading}\n\n${block}\n\n${rest}` : `${heading}\n\n${block}\n`
}
