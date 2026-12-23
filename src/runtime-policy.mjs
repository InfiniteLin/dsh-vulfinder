import { isPlainObject } from './util.mjs'

export const DEFAULT_MAX_WORKER_EXPLORE_STEPS = 200
export const DEFAULT_WORKER_WRAPUP_GRACE_SECONDS = 120
export const DEFAULT_COLD_DEBOUNCE_ROUNDS = 3

export const DEFAULT_RUNTIME_POLICY = Object.freeze({
  maxWorkerExploreSteps: DEFAULT_MAX_WORKER_EXPLORE_STEPS,
  workerWrapupGraceSeconds: DEFAULT_WORKER_WRAPUP_GRACE_SECONDS,
  coldDebounceRounds: DEFAULT_COLD_DEBOUNCE_ROUNDS,
})

export function normalizeMaxWorkerExploreSteps(value = DEFAULT_MAX_WORKER_EXPLORE_STEPS) {
  if (value === undefined) return DEFAULT_MAX_WORKER_EXPLORE_STEPS
  if (value === null) return null
  if (typeof value !== 'number' || !Number.isInteger(value) || value < 1 || value > 100_000) {
    throw new Error('单意图探索步数上限必须是 1 到 100000 之间的整数，或设为 null（不设上限）')
  }
  return value
}

export function normalizeWorkerWrapupGraceSeconds(value = DEFAULT_WORKER_WRAPUP_GRACE_SECONDS) {
  if (value === undefined) return DEFAULT_WORKER_WRAPUP_GRACE_SECONDS
  if (typeof value !== 'number' || !Number.isInteger(value) || value < 5 || value > 3600) {
    throw new Error('临终抢救宽限时长必须是 5 到 3600 秒之间的整数')
  }
  return value
}

export function normalizeColdDebounceRounds(value = DEFAULT_COLD_DEBOUNCE_ROUNDS) {
  if (value === undefined) return DEFAULT_COLD_DEBOUNCE_ROUNDS
  if (value === null) return null
  if (typeof value !== 'number' || !Number.isInteger(value) || value < 1 || value > 100) {
    throw new Error('冷分支折叠轮次必须是 1 到 100 之间的整数，或设为 null（不自动折叠）')
  }
  return value
}

export function normalizeRuntimePolicy(input = {}) {
  if (input === undefined || input === null) {
    return { ...DEFAULT_RUNTIME_POLICY }
  }
  if (!isPlainObject(input)) {
    throw new Error('运行策略配置必须是对象')
  }
  return {
    maxWorkerExploreSteps: normalizeMaxWorkerExploreSteps(input.maxWorkerExploreSteps),
    workerWrapupGraceSeconds: normalizeWorkerWrapupGraceSeconds(input.workerWrapupGraceSeconds),
    coldDebounceRounds: normalizeColdDebounceRounds(input.coldDebounceRounds),
  }
}
