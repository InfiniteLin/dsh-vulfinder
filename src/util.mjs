import { createHash, randomUUID } from 'node:crypto'
import { promises as fs } from 'node:fs'
import path from 'node:path'

export const PLUGIN_NAME = 'dsh-vulfinder'

export function nowIso() {
  return new Date().toISOString()
}

export function newId(prefix) {
  return `${prefix}-${randomUUID()}`
}

export function sha256(value) {
  return createHash('sha256').update(String(value)).digest('hex')
}

export function canonical(value) {
  if (Array.isArray(value)) return `[${value.map(canonical).join(',')}]`
  if (value && typeof value === 'object') {
    return `{${Object.keys(value).sort().map((key) => `${JSON.stringify(key)}:${canonical(value[key])}`).join(',')}}`
  }
  return JSON.stringify(value)
}

export function isPlainObject(value) {
  return typeof value === 'object' && value !== null && !Array.isArray(value)
}

export function parseJson(text, fallback = undefined) {
  if (typeof text !== 'string' || text.trim() === '') return fallback
  try {
    return JSON.parse(text)
  } catch {
    return fallback
  }
}

export function sleep(ms, signal) {
  if (ms <= 0) return Promise.resolve()
  return new Promise((resolve, reject) => {
    if (signal?.aborted) return reject(abortError())
    const timer = setTimeout(resolve, ms)
    const onAbort = () => {
      clearTimeout(timer)
      reject(abortError())
    }
    signal?.addEventListener('abort', onAbort, { once: true })
  })
}

export function abortError(message = 'aborted') {
  const error = new Error(message)
  error.name = 'AbortError'
  return error
}

export function isAbortError(error) {
  return error?.name === 'AbortError' || error?.code === 'ABORT_ERR'
}

export function throwIfAborted(signal) {
  if (signal?.aborted) throw abortError()
}

export function truncate(text, max = 4096) {
  const value = String(text ?? '')
  if (value.length <= max) return value
  return `${value.slice(0, Math.max(0, max - 40))}\n...[truncated ${value.length - max} chars]`
}

export function summarizeTaskTitle(title, goal = '', maxChars = 32) {
  const cleanTitle = String(title ?? '').replace(/\s+/g, ' ').trim().replace(/[。；;,.，:：]+$/, '')
  if (cleanTitle) {
    return cleanTitle.length <= 48 ? cleanTitle : `${cleanTitle.slice(0, 47).trimEnd()}…`
  }
  const cleanGoal = String(goal ?? '').replace(/\s+/g, ' ').trim()
  if (!cleanGoal) return '未命名任务'
  const firstClause = cleanGoal.split(/[。\n；;]|(?:\.\s+)/)[0]?.trim() || cleanGoal
  const candidate = firstClause.length >= 6 ? firstClause : cleanGoal
  const trimmed = candidate.replace(/[。；;,.，:：]+$/, '')
  return trimmed.length <= maxChars ? trimmed : `${trimmed.slice(0, Math.max(1, maxChars - 1)).trimEnd()}…`
}

const SECRET_PATTERNS = [
  /(api[_-]?key\s*[:=]\s*)[^\s,;"']+/gi,
  /(authorization\s*[:=]\s*bearer\s+)[^\s,;"']+/gi,
  /(token\s*[:=]\s*)[^\s,;"']+/gi,
  /(?<![A-Za-z0-9])(sk-[A-Za-z0-9_-]{12,})/g,
]

export function redactSecrets(text) {
  let value = String(text ?? '')
  for (const pattern of SECRET_PATTERNS) {
    value = value.replace(pattern, (match, prefix) => (prefix && prefix.length < match.length ? `${prefix}<redacted>` : '<redacted>'))
  }
  return value
}

export function tail(text, maxBytes = 4096) {
  const value = redactSecrets(text)
  if (Buffer.byteLength(value, 'utf8') <= maxBytes) return value
  return Buffer.from(value, 'utf8').subarray(-maxBytes).toString('utf8')
}

export async function ensureDir(dir) {
  await fs.mkdir(dir, { recursive: true })
}

export async function atomicWriteJson(file, value) {
  await ensureDir(path.dirname(file))
  const tmp = `${file}.${process.pid}.${randomUUID()}.tmp`
  await fs.writeFile(tmp, `${JSON.stringify(value, null, 2)}\n`, 'utf8')
  // Windows can transiently reject rename-over-existing (EPERM/EBUSY) when a
  // reader or another writer has the destination open. Retry briefly instead
  // of surfacing a spurious task failure; the temp filename is unique per write.
  let lastError = null
  for (let attempt = 0; attempt < 10; attempt += 1) {
    try {
      await fs.rename(tmp, file)
      return
    } catch (error) {
      if (!['EPERM', 'EACCES', 'EBUSY'].includes(error?.code)) {
        await fs.unlink(tmp).catch(() => {})
        throw error
      }
      lastError = error
      await sleep(10 * (attempt + 1))
    }
  }
  await fs.unlink(tmp).catch(() => {})
  throw lastError
}

export async function readJson(file, fallback = undefined) {
  try {
    return JSON.parse(await fs.readFile(file, 'utf8'))
  } catch (error) {
    if (error?.code === 'ENOENT') return fallback
    throw error
  }
}

export function resolveInside(root, candidate) {
  const absoluteRoot = path.resolve(root)
  const target = path.isAbsolute(candidate) ? path.resolve(candidate) : path.resolve(absoluteRoot, candidate)
  const relative = path.relative(absoluteRoot, target)
  if (relative === '' || (!relative.startsWith('..') && !path.isAbsolute(relative))) return target
  throw new Error(`path escapes allowed root: ${candidate}`)
}

export function normalizeScope(input = {}) {
  const targets = []
  const raw = input.targets ?? input.target ?? input.scope ?? []
  for (const entry of Array.isArray(raw) ? raw : [raw]) {
    if (typeof entry === 'string' && entry.trim() !== '') targets.push(entry.trim())
  }
  const hosts = []
  for (const target of targets) {
    try {
      const url = new URL(target)
      if (url.protocol === 'http:' || url.protocol === 'https:') hosts.push(url.hostname.toLowerCase())
    } catch {
      // A bare host is accepted for host-only scope checks.
      if (/^[a-z0-9.:[\]-]+$/i.test(target)) hosts.push(target.toLowerCase())
    }
  }
  return { targets, hosts, notes: typeof input.notes === 'string' ? input.notes : '' }
}

export function usageAdd(total, usage) {
  return {
    calls: (total.calls ?? 0) + 1,
    inputTokens: (total.inputTokens ?? 0) + (usage?.inputTokens ?? 0),
    outputTokens: (total.outputTokens ?? 0) + (usage?.outputTokens ?? 0),
  }
}
