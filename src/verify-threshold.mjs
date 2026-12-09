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

/**
 * Decide whether a freshly reported finding is worth an automatic Verifier.
 * Missing or unusable estimates always verify: the gate may only save
 * resources, never silently drop a finding.
 */
export function triageFinding(finding, minScore) {
  const threshold = typeof minScore === 'number' ? minScore : DEFAULT_VERIFY_MIN_SCORE
  const estimate = finding?.estimate
  if (threshold <= 0) return { verify: true, reason: 'threshold_disabled', threshold }
  if (!estimate || typeof estimate.score !== 'number') return { verify: true, reason: 'no_estimate', threshold }
  if (estimate.score >= threshold) return { verify: true, reason: 'above_threshold', threshold }
  return { verify: false, reason: 'below_threshold', threshold, score: estimate.score }
}
