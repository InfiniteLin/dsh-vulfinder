import { scoreCvss31 } from './finding-rating.mjs'

// Minimum estimated CVSS 3.1 base score a finding needs before an independent
// Verifier is automatically spent on it. 0 means "verify everything".
export const DEFAULT_VERIFY_MIN_SCORE = 4.0

export function normalizeVerifyMinScore(value = DEFAULT_VERIFY_MIN_SCORE) {
  if (typeof value !== 'number' || !Number.isFinite(value) || value < 0 || value > 10) {
    throw new Error('复核阈值必须是 0 到 10 之间的数字（0 表示全部复核）')
  }
  return Math.round(value * 10) / 10
}

// Worker-supplied estimate: an unrated, cheap CVSS vector. The server computes
// the score so the model never has to do the arithmetic.
export function normalizeCvssEstimate(vector) {
  if (vector === undefined || vector === null || vector === '') return null
  const { score, vector: canonical } = scoreCvss31(vector)
  return { score, vector: canonical }
}

export function parseCvss31Metrics(vector) {
  if (typeof vector !== 'string' || !vector.trim()) return null
  const [version, ...entries] = vector.trim().toUpperCase().split('/')
  if (version !== 'CVSS:3.1') return null
  const metrics = {}
  for (const entry of entries) {
    const match = /^([A-Z]+):([A-Z])$/.exec(entry)
    if (!match) continue
    metrics[match[1]] = match[2]
  }
  return Object.keys(metrics).length ? metrics : null
}

/**
 * Decide whether a freshly reported finding is worth an automatic Verifier.
 * Missing or unusable estimates always verify: the gate may only save
 * resources, never silently drop a finding.
 *
 * When auto-triage is active (threshold > 0), findings requiring High / Admin
 * privileges (PR:H) are skipped automatically even if their CVSS total score
 * exceeds the score floor — while Local (AV:L), Low-privilege (PR:L), and
 * Unauthenticated (PR:N) findings are still verified as long as they meet the
 * score threshold. Explicit Planner `verify_finding` or console "仍要复核"
 * always bypasses this gate.
 */
export function triageFinding(finding, minScore) {
  const threshold = typeof minScore === 'number' ? minScore : DEFAULT_VERIFY_MIN_SCORE
  const estimate = finding?.estimate
  if (threshold <= 0) return { verify: true, reason: 'threshold_disabled', threshold }
  if (!estimate || typeof estimate.score !== 'number') return { verify: true, reason: 'no_estimate', threshold }
  const metrics = parseCvss31Metrics(estimate.vector)
  if (metrics?.PR === 'H') {
    return {
      verify: false,
      reason: 'high_privileges',
      threshold,
      score: estimate.score,
      vector: estimate.vector ?? null,
      privilege: 'H',
    }
  }
  if (estimate.score >= threshold) return { verify: true, reason: 'above_threshold', threshold }
  return { verify: false, reason: 'below_threshold', threshold, score: estimate.score, vector: estimate.vector ?? null }
}
