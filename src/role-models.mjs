import { isPlainObject } from './util.mjs'

export const CONFIGURABLE_ROLES = ['planner', 'worker', 'verifier', 'builder']

export function emptyRoleModels() {
  return {
    planner: null,
    worker: null,
    verifier: null,
    builder: null,
  }
}

export function normalizeModelValue(value, role = 'role') {
  if (value === undefined || value === null || value === '') return null
  if (typeof value !== 'string') {
    throw new Error(`${role} model must be a string or null`)
  }
  const trimmed = value.trim()
  if (!trimmed) return null
  if (/[\x00-\x1f]/.test(trimmed) || trimmed.length > 256) {
    throw new Error(`invalid model identifier for ${role}`)
  }
  return trimmed
}

export function normalizeRoleModels(input) {
  if (input === undefined || input === null) return emptyRoleModels()
  if (!isPlainObject(input)) throw new Error('roleModels must be an object')
  for (const key of Object.keys(input)) {
    if (!CONFIGURABLE_ROLES.includes(key)) {
      throw new Error(`unknown role in roleModels: ${key}`)
    }
  }
  const result = emptyRoleModels()
  for (const role of CONFIGURABLE_ROLES) {
    if (Object.hasOwn(input, role)) {
      result[role] = normalizeModelValue(input[role], role)
    }
  }
  return result
}
