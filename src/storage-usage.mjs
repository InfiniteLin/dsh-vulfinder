import { randomUUID } from 'node:crypto'
import { access, cp, lstat, mkdir, opendir, readdir, rename, rm, rmdir } from 'node:fs/promises'
import path from 'node:path'

// Read only file metadata. The caller supplies a saved storage root, never a
// path from the browser. Do not follow links or traverse unrelated siblings.
const archived = /^([A-Za-z0-9_-]+)-deleted-[0-9a-f]{8}-(?:[0-9a-f]{4}-){3}[0-9a-f]{12}$/i
const active = /^[A-Za-z0-9][A-Za-z0-9_-]*$/
const normalizeRootKey = (value) => (process.platform === 'win32' ? path.resolve(value).toLowerCase() : path.resolve(value))

async function hasTaskMarker(folder) {
  for (const name of ['state.json', 'events.jsonl']) {
    const marker = await lstat(path.join(folder, name)).catch((error) => {
      if (error.code !== 'ENOENT') throw error
      return null
    })
    if (marker?.isFile()) return true
  }
  return false
}

async function measurePlainTree(dir, signal, limit) {
  const total = { bytes: 0, count: 0, partial: false }
  let remaining = limit
  const deadline = Date.now() + 6_000
  const exhausted = () => signal?.aborted || remaining <= 0 || Date.now() >= deadline

  async function visit(folder, depth) {
    if (depth > 32 || exhausted()) { total.partial = true; return }
    try {
      const current = await lstat(folder)
      if (!current.isDirectory() || current.isSymbolicLink()) { total.partial = true; return }
      for await (const entry of await opendir(folder)) {
        if (exhausted()) { total.partial = true; break }
        remaining--
        const child = path.join(folder, entry.name)
        if (entry.isSymbolicLink()) { total.partial = true; continue }
        if (entry.isDirectory()) {
          await visit(child, depth + 1)
        } else if (entry.isFile()) {
          try {
            const info = await lstat(child)
            if (!info.isFile()) { total.partial = true; continue }
            total.bytes += info.size
            total.count++
          } catch { total.partial = true }
        }
      }
    } catch (error) {
      if (depth !== 0 || error.code !== 'ENOENT') total.partial = true
    }
  }
  await visit(dir, 0)
  return total
}

async function measureArea(dir, isTrash, signal, limit) {
  const total = { bytes: 0, count: 0, partial: false }
  const records = []
  let remaining = limit
  const deadline = Date.now() + 6_000
  const exhausted = () => signal?.aborted || remaining <= 0 || Date.now() >= deadline
  async function visit(folder, depth, item) {
    if (depth > 32 || exhausted()) { item.partial = true; return }
    try {
      const current = await lstat(folder)
      if (!current.isDirectory() || current.isSymbolicLink()) { item.partial = true; return }
      if (depth === 1) {
        // Task markers identify our folders without reading snapshots or event text.
        for (const name of ['state.json', 'events.jsonl']) {
          const marker = await lstat(path.join(folder, name)).catch(error => {
            if (error.code !== 'ENOENT') item.partial = true
            return null
          })
          if (marker?.isFile()) { item.recognized = true; break }
        }
        if (!item.recognized) return
        item.modifiedAt = current.mtimeMs
      }
      for await (const entry of await opendir(folder)) {
        if (exhausted()) { item.partial = true; break }
        remaining--
        const child = path.join(folder, entry.name)
        if (entry.isSymbolicLink()) { item.partial = true; continue }
        if (depth === 0) {
          const match = (isTrash ? archived : active).exec(entry.name)
          if (!match || !entry.isDirectory()) continue
          const record = { bytes: 0, partial: false }
          await visit(child, 1, record)
          if (!record.recognized) {
            if (record.partial) total.partial = true
            continue
          }
          total.bytes += record.bytes
          total.count++
          if (record.partial) total.partial = true
          if (isTrash) records.push({ taskId: match[1], bytes: record.bytes, partial: record.partial, modifiedAt: record.modifiedAt })
        } else if (entry.isDirectory()) {
          await visit(child, depth + 1, item)
        } else if (entry.isFile()) {
          try {
            const info = await lstat(child)
            if (!info.isFile()) { item.partial = true; continue }
            item.bytes += info.size
          } catch { item.partial = true }
        }
      }
    } catch (error) {
      if (depth !== 0 || error.code !== 'ENOENT') item.partial = true
    }
  }
  await visit(dir, 0, total)
  if (isTrash) total.records = records.sort((a, b) => b.modifiedAt - a.modifiedAt).slice(0, 100)
  return total
}

export async function storageUsage(root, { signal, entryLimit = 20_000 } = {}) {
  const info = await lstat(root).catch(() => null)
  if (!info?.isDirectory() || info.isSymbolicLink()) throw new Error('无法统计这个存储目录')
  const trash = await measureArea(path.join(root, '.trash'), true, signal, entryLimit)
  const tasks = await measureArea(path.join(root, 'tasks'), false, signal, entryLimit)
  const cache = await measurePlainTree(path.join(root, '.vulfinder-cache'), signal, entryLimit)
  return { root, tasks, trash, cache, measuredAt: Date.now() }
}

/**
 * Permanently delete recognized archived task folders inside `<root>/.trash`.
 * Never follows symlinks and never removes unrecognized files/directories.
 */
export async function emptyTrash(root) {
  const resolvedRoot = path.resolve(root)
  const rootInfo = await lstat(resolvedRoot).catch(() => null)
  if (!rootInfo?.isDirectory() || rootInfo.isSymbolicLink()) {
    throw new Error('无法访问这个存储目录')
  }
  const trashDir = path.join(resolvedRoot, '.trash')
  const trashInfo = await lstat(trashDir).catch((error) => {
    if (error.code === 'ENOENT') return null
    throw error
  })
  if (!trashInfo) {
    return { root: resolvedRoot, removedCount: 0, freedBytes: 0, remainingCount: 0 }
  }
  if (!trashInfo.isDirectory() || trashInfo.isSymbolicLink()) {
    throw new Error('拒绝清理软链接或非目录回收站')
  }

  let removedCount = 0
  let freedBytes = 0
  let remainingCount = 0
  const entries = await readdir(trashDir, { withFileTypes: true })
  for (const entry of entries) {
    const child = path.join(trashDir, entry.name)
    if (entry.isSymbolicLink() || !entry.isDirectory() || !archived.test(entry.name)) {
      remainingCount++
      continue
    }
    const recognized = await hasTaskMarker(child).catch(() => false)
    if (!recognized) {
      remainingCount++
      continue
    }
    const size = await measurePlainTree(child, null, 50_000).catch(() => ({ bytes: 0 }))
    await rm(child, { recursive: true, force: true })
    removedCount++
    freedBytes += size.bytes ?? 0
  }
  await rmdir(trashDir).catch(() => {})
  return { root: resolvedRoot, removedCount, freedBytes, remainingCount }
}

/**
 * Permanently clear `<root>/.vulfinder-cache` (tool/package caches stored under the root).
 */
export async function clearStorageCache(root) {
  const resolvedRoot = path.resolve(root)
  const rootInfo = await lstat(resolvedRoot).catch(() => null)
  if (!rootInfo?.isDirectory() || rootInfo.isSymbolicLink()) {
    throw new Error('无法访问这个存储目录')
  }
  const cacheDir = path.join(resolvedRoot, '.vulfinder-cache')
  const cacheInfo = await lstat(cacheDir).catch((error) => {
    if (error.code === 'ENOENT') return null
    throw error
  })
  if (!cacheInfo) return { root: resolvedRoot, freedBytes: 0 }
  if (!cacheInfo.isDirectory() || cacheInfo.isSymbolicLink()) {
    throw new Error('拒绝清理软链接缓存目录')
  }
  const size = await measurePlainTree(cacheDir, null, 50_000).catch(() => ({ bytes: 0 }))
  await rm(cacheDir, { recursive: true, force: true })
  return { root: resolvedRoot, freedBytes: size.bytes ?? 0 }
}

/**
 * Move inactive recognized task folders from `sourceRoot` into `targetRoot`,
 * optionally empty `sourceRoot/.trash` and clear `sourceRoot/.vulfinder-cache`.
 * Cross-drive safe (uses copy + atomic rename + remove).
 */
export async function migrateStorageRoot({
  sourceRoot,
  targetRoot,
  activeTaskIds = new Set(),
  isTaskLocked = null,
  removeSourceTrash = true,
} = {}) {
  const source = path.resolve(sourceRoot)
  const target = path.resolve(targetRoot)
  if (normalizeRootKey(source) === normalizeRootKey(target)) {
    throw new Error('源目录与当前存储根目录相同，无需迁移')
  }
  const sourceInfo = await lstat(source).catch(() => null)
  if (!sourceInfo?.isDirectory() || sourceInfo.isSymbolicLink()) {
    throw new Error('无法访问待迁移的源目录')
  }
  await mkdir(target, { recursive: true })
  const targetInfo = await lstat(target).catch(() => null)
  if (!targetInfo?.isDirectory() || targetInfo.isSymbolicLink()) {
    throw new Error('当前存储根目录无效或为软链接')
  }

  const sourceTasksDir = path.join(source, 'tasks')
  const targetTasksDir = path.join(target, 'tasks')
  const migratedTasks = []
  const skippedTasks = []
  let freedBytes = 0

  const sourceTasksInfo = await lstat(sourceTasksDir).catch((error) => {
    if (error.code === 'ENOENT') return null
    throw error
  })
  if (sourceTasksInfo && sourceTasksInfo.isDirectory() && !sourceTasksInfo.isSymbolicLink()) {
    await mkdir(targetTasksDir, { recursive: true })
    const targetTasksInfo = await lstat(targetTasksDir)
    if (!targetTasksInfo.isDirectory() || targetTasksInfo.isSymbolicLink()) {
      throw new Error('目标任务目录为软链接，已中止迁移')
    }
    const entries = await readdir(sourceTasksDir, { withFileTypes: true })
    for (const entry of entries) {
      const taskId = entry.name
      const srcTask = path.join(sourceTasksDir, taskId)
      if (entry.isSymbolicLink() || !entry.isDirectory()) continue
      if (taskId === 'tmp') {
        await rmdir(srcTask).catch(() => {})
        continue
      }
      if (!active.test(taskId)) continue
      const recognized = await hasTaskMarker(srcTask).catch(() => false)
      if (!recognized) continue
      if (activeTaskIds.has(taskId)) {
        skippedTasks.push({ taskId, reason: '任务正在运行，请先暂停后再迁移' })
        continue
      }
      if (typeof isTaskLocked === 'function' && await isTaskLocked(srcTask, taskId)) {
        skippedTasks.push({ taskId, reason: '任务由其他进程占用' })
        continue
      }
      const destTask = path.join(targetTasksDir, taskId)
      const destExists = await access(destTask).then(() => true, () => false)
      if (destExists) {
        skippedTasks.push({ taskId, reason: '目标根目录已存在同名任务' })
        continue
      }
      const staging = path.join(targetTasksDir, `.migrating-${taskId}-${randomUUID()}`)
      try {
        await cp(srcTask, staging, { recursive: true, verbatimSymlinks: true, errorOnExist: true })
        await rename(staging, destTask)
        await rm(srcTask, { recursive: true, force: true })
        migratedTasks.push(taskId)
      } catch (error) {
        await rm(staging, { recursive: true, force: true }).catch(() => {})
        skippedTasks.push({ taskId, reason: error?.message ?? '迁移失败' })
      }
    }
    await rmdir(sourceTasksDir).catch(() => {})
  }

  let removedTrashCount = 0
  if (removeSourceTrash) {
    const trashRes = await emptyTrash(source).catch(() => ({ removedCount: 0, freedBytes: 0 }))
    removedTrashCount = trashRes.removedCount
    freedBytes += trashRes.freedBytes
  }
  const tasksGone = !sourceTasksInfo || (sourceTasksInfo.isDirectory() && !sourceTasksInfo.isSymbolicLink()
    && await lstat(sourceTasksDir).then(() => false, error => error.code === 'ENOENT'))
  if (!skippedTasks.length && tasksGone) {
    freedBytes += (await clearStorageCache(source)).freedBytes
  }

  const remaining = await storageUsage(source).catch(() => null)
  const sourceEmpty = Boolean(
    remaining
    && remaining.cache.bytes === 0 && !remaining.cache.partial
    && remaining.tasks.count === 0
    && remaining.trash.count === 0
    && !remaining.tasks.partial
    && !remaining.trash.partial,
  )
  return {
    sourceRoot: source,
    targetRoot: target,
    migratedTasks,
    skippedTasks,
    removedTrashCount,
    freedBytes,
    sourceEmpty,
  }
}
