import { lstat, opendir } from 'node:fs/promises'
import path from 'node:path'

// Read only file metadata. The caller supplies a saved storage root, never a
// path from the browser. Do not follow links or traverse unrelated siblings.
const archived = /^([A-Za-z0-9_-]+)-deleted-[0-9a-f]{8}-(?:[0-9a-f]{4}-){3}[0-9a-f]{12}$/i
const active = /^[A-Za-z0-9][A-Za-z0-9_-]*$/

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
  return { root, tasks, trash, measuredAt: Date.now() }
}
