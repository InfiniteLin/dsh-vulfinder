export const DEFAULT_WORKER_LIMIT = 3

// null is the persisted/wire value for unlimited; Infinity is used only when
// calculating scheduling capacity and is never serialized as a task setting.
export function normalizeWorkerLimit(value = DEFAULT_WORKER_LIMIT) {
  if (value === null) return null
  if (typeof value !== 'number' || !Number.isSafeInteger(value) || value < 1) {
    throw new Error('Worker 并发上限必须为正整数，或使用 null 表示不设上限')
  }
  return value
}

export function workerCapacity(value) {
  return value === null ? Infinity : normalizeWorkerLimit(value)
}
