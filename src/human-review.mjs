import { nowIso } from './util.mjs'

export const HUMAN_REVIEW_STATUSES = Object.freeze([
  'pending',
  'confirmed',
  'false_positive',
  'duplicate',
  'insufficient_evidence',
  'fixed',
  'submitted',
])

const VALID_STATUS_SET = new Set(HUMAN_REVIEW_STATUSES)
const VERIFIED_EQUIVALENT_SET = new Set(['confirmed', 'fixed', 'submitted'])
const MAX_HISTORY_ENTRIES = 50
const MAX_NOTE_LENGTH = 4000

export function isValidHumanReviewStatus(status) {
  return typeof status === 'string' && VALID_STATUS_SET.has(status)
}

export function isHumanVerifiedStatus(status) {
  return VERIFIED_EQUIVALENT_SET.has(status)
}

export function normalizeHumanReviewStatus(status, { strict = false } = {}) {
  const clean = typeof status === 'string' ? status.trim() : ''
  if (VALID_STATUS_SET.has(clean)) return clean
  if (strict) {
    throw new Error(`humanReview status must be one of: ${HUMAN_REVIEW_STATUSES.join(', ')}`)
  }
  return 'pending'
}

function normalizeHistoryEntry(entry) {
  if (!entry || typeof entry !== 'object') return null
  const at = typeof entry.at === 'string' && entry.at ? entry.at : null
  if (!at) return null
  return {
    at,
    fromStatus: normalizeHumanReviewStatus(entry.fromStatus),
    toStatus: normalizeHumanReviewStatus(entry.toStatus),
    note: typeof entry.note === 'string' ? entry.note.slice(0, MAX_NOTE_LENGTH) : '',
    ...(typeof entry.previousNote === 'string' ? { previousNote: entry.previousNote.slice(0, MAX_NOTE_LENGTH) } : {}),
  }
}

/**
 * Normalize a finding's human review state while staying backward-compatible
 * with legacy boolean `humanVerified` / `humanVerifiedAt` fields.
 */
export function normalizeHumanReview(finding) {
  const raw = finding?.humanReview
  if (raw && typeof raw === 'object') {
    const status = normalizeHumanReviewStatus(raw.status)
    const note = typeof raw.note === 'string' ? raw.note.slice(0, MAX_NOTE_LENGTH) : ''
    const reviewedAt = typeof raw.reviewedAt === 'string' && raw.reviewedAt
      ? raw.reviewedAt
      : (status !== 'pending' ? (finding?.humanVerifiedAt ?? null) : null)
    const history = Array.isArray(raw.history)
      ? raw.history.map(normalizeHistoryEntry).filter(Boolean).slice(-MAX_HISTORY_ENTRIES)
      : []
    return { status, note, reviewedAt, history }
  }
  if (finding?.humanVerified) {
    const at = typeof finding.humanVerifiedAt === 'string' && finding.humanVerifiedAt
      ? finding.humanVerifiedAt
      : null
    return {
      status: 'confirmed',
      note: '',
      reviewedAt: at,
      history: at
        ? [{ at, fromStatus: 'pending', toStatus: 'confirmed', note: '' }]
        : [],
    }
  }
  return {
    status: 'pending',
    note: '',
    reviewedAt: null,
    history: [],
  }
}

export function buildHumanReviewPatch(finding, { status, note, at = nowIso() }) {
  const current = normalizeHumanReview(finding)
  const nextStatus = status !== undefined
    ? normalizeHumanReviewStatus(status, { strict: true })
    : current.status
  const nextNote = note !== undefined
    ? String(note ?? '').trim().slice(0, MAX_NOTE_LENGTH)
    : current.note

  const changed = nextStatus !== current.status || nextNote !== current.note
  const nextReviewedAt = nextStatus === 'pending' && !nextNote
    ? null
    : (changed ? at : (current.reviewedAt ?? at))

  const history = [...current.history]
  if (changed) {
    history.push({
      at,
      fromStatus: current.status,
      toStatus: nextStatus,
      note: nextNote,
      ...(current.note !== nextNote ? { previousNote: current.note } : {}),
    })
    if (history.length > MAX_HISTORY_ENTRIES) {
      history.splice(0, history.length - MAX_HISTORY_ENTRIES)
    }
  }

  const humanReview = {
    status: nextStatus,
    note: nextNote,
    reviewedAt: nextReviewedAt,
    history,
  }
  const humanVerified = isHumanVerifiedStatus(nextStatus)
  const humanVerifiedAt = humanVerified ? (nextReviewedAt ?? at) : null

  return {
    humanReview,
    humanVerified,
    humanVerifiedAt,
  }
}
