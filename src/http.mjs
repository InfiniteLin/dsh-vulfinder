import path from 'node:path'
import { readJson, summarizeTaskTitle } from './util.mjs'
import { TaskStore, listTaskIds } from './store.mjs'
import { dashboardFromState, isTaskOwnerAlive, VulfinderService } from './service.mjs'
import { activeTaskIds, resolveService } from './registry.mjs'
import { APP_CSS, APP_JS, renderAppPage } from './console-app.mjs'
import { storageSettingsFor, normalizeConsolePlacement } from './storage-settings.mjs'
import { clearStorageCache, emptyTrash, migrateStorageRoot, storageUsage } from './storage-usage.mjs'
import { readFindingReport, readVerificationReport } from './finding-reports.mjs'
import { normalizeWorkerLimit } from './worker-limits.mjs'
import { normalizeRoleModels } from './role-models.mjs'
import { normalizeVerifyMinScore } from './verify-threshold.mjs'
import { normalizeRuntimePolicy } from './runtime-policy.mjs'
import { buildTaskCostReport } from './task-costs.mjs'
import { buildTaskTimeline } from './task-timeline.mjs'
import { checkTaskIntegrity, exportTaskArchiveStream, importTaskArchive } from './task-archive.mjs'
import { isValidHumanReviewStatus } from './human-review.mjs'

/**
 * Same-origin console API. Reads never start, pause or resume a task; the only
 * lifecycle writes are task cancellation/deletion, concurrency, role models and storage settings. Reading older
 * tasks may backfill missing report artifacts; it never changes their events.
 */
export function createVulfinderHttpHandler({ dir, logger = null, presets = null, models = null, resolveExecution = null, resolveMainSessionId = null, resolveTaskCosts = null }) {
  const storage = storageSettingsFor(path.resolve(dir))
  const operations = new Map()
  const reads = new Map()
  const legacySessions = new Map()
  let measuringStorage = false
  const readTask = async (taskId, action) => {
    if (operations.get(taskId)?.kind === 'delete') throw Object.assign(new Error('任务正在删除'), { statusCode: 409 })
    const pending = withTaskStore(storage, taskId, action)
    const set = reads.get(taskId) ?? new Set()
    reads.set(taskId, set)
    set.add(pending)
    try { return await pending } finally { set.delete(pending); if (!set.size) reads.delete(taskId) }
  }

  return async function handler(req, res) {
    try {
      const url = new URL(String(req.url ?? '/'), 'http://vulfinder.local')
      const suffix = url.pathname.replace(/^\/vulfinder/, '') || '/'

      if (suffix === '/api/cancel' || suffix === '/api/delete' || suffix === '/api/pause' || suffix === '/api/resume') {
        const kind = suffix === '/api/delete'
          ? 'delete'
          : suffix === '/api/pause'
            ? 'pause'
            : suffix === '/api/resume'
              ? 'resume'
              : 'cancel'
        if (req.method !== 'POST') return json(res, 405, { error: 'method not allowed' })
        if (!/^application\/json\b/i.test(req.headers?.['content-type'] ?? '')) return json(res, 415, { error: 'content-type must be application/json' })
        if (req.headers?.origin) {
          try {
            if (new URL(req.headers.origin).host !== req.headers.host) return json(res, 403, { error: 'cross-origin task control is not allowed' })
          } catch { return json(res, 403, { error: 'invalid origin' }) }
        }
        let input
        try { input = JSON.parse(await readBody(req) || '{}') } catch { return json(res, 400, { error: 'invalid JSON body' }) }
        const taskId = typeof input?.taskId === 'string' ? input.taskId.trim() : ''
        if (!/^[a-zA-Z0-9][a-zA-Z0-9_-]*$/.test(taskId)) return json(res, 400, { error: 'valid taskId is required' })
        const hint = typeof input?.hint === 'string' ? input.hint.trim() : null
        if (operations.has(taskId) && operations.get(taskId).kind !== kind) {
          return json(res, 409, { error: '任务正在执行其他操作，请稍后重试' })
        }
        if (!operations.has(taskId)) {
          const promise = Promise.resolve().then(async () => {
            if (kind === 'delete') await Promise.allSettled([...(reads.get(taskId) ?? [])])
            return controlTask(storage, taskId, logger, kind, { hint, resolveExecution })
          }).finally(() => operations.delete(taskId))
          operations.set(taskId, { kind, promise })
        }
        return json(res, 200, await operations.get(taskId).promise)
      }

      if (suffix === '/api/placement') {
        if (req.method !== 'POST') return json(res, 405, { error: 'method not allowed' })
        if (!/^application\/json\b/i.test(req.headers?.['content-type'] ?? '')) {
          return json(res, 415, { error: 'content-type must be application/json' })
        }
        if (req.headers?.origin) {
          try {
            if (new URL(req.headers.origin).host !== req.headers.host) {
              return json(res, 403, { error: 'cross-origin placement writes are not allowed' })
            }
          } catch { return json(res, 403, { error: 'invalid origin' }) }
        }
        let input = null
        try { input = JSON.parse(await readBody(req) || '{}') } catch { return json(res, 400, { error: 'invalid JSON body' }) }
        let consolePlacement
        try {
          consolePlacement = normalizeConsolePlacement(input?.consolePlacement, { strict: true })
        } catch (error) { return json(res, 400, { error: error.message }) }
        const saved = await storage.saveConsolePlacement(consolePlacement)
        return json(res, 200, { consolePlacement: saved.consolePlacement })
      }

      if (suffix === '/api/settings') {
        if (req.method === 'GET' || req.method === 'HEAD') return json(res, 200, await storage.get())
        if (req.method !== 'POST') return json(res, 405, { error: 'method not allowed' })
        if (!/^application\/json\b/i.test(req.headers?.['content-type'] ?? '')) {
          return json(res, 415, { error: 'content-type must be application/json' })
        }
        if (req.headers?.origin) {
          try {
            if (new URL(req.headers.origin).host !== req.headers.host) return json(res, 403, { error: 'cross-origin settings writes are not allowed' })
          } catch { return json(res, 403, { error: 'invalid origin' }) }
        }
        try {
          const input = JSON.parse(await readBody(req) || '{}')
          return json(res, 200, await storage.save(input?.storageDir))
        } catch (error) { return json(res, 400, { error: String(error?.message ?? error) }) }
      }

      // Standalone console. It is intentionally served by the host plugin so a
      // window can be opened with window.open() even when the sidebar client
      // bundle has not been hot-reloaded yet.
      if (suffix === '/app' || suffix.startsWith('/app/')) {
        if (req.method !== 'GET' && req.method !== 'HEAD') {
          return json(res, 405, { error: 'method not allowed' })
        }
        const rawTask = suffix === '/app' ? '' : decodeURIComponent(suffix.slice('/app/'.length))
        return html(res, 200, renderAppPage(rawTask), req.method === 'HEAD')
      }
      if (suffix === '/app.js') {
        if (req.method !== 'GET' && req.method !== 'HEAD') {
          return json(res, 405, { error: 'method not allowed' })
        }
        return asset(res, 200, 'text/javascript; charset=utf-8', APP_JS, req.method === 'HEAD')
      }
      if (suffix === '/app.css') {
        if (req.method !== 'GET' && req.method !== 'HEAD') {
          return json(res, 405, { error: 'method not allowed' })
        }
        return asset(res, 200, 'text/css; charset=utf-8', APP_CSS, req.method === 'HEAD')
      }

      if (suffix === '/api/config') {
        if (req.method !== 'POST') return json(res, 405, { error: 'method not allowed' })
        if (!/^application\/json\b/i.test(req.headers?.['content-type'] ?? '')) {
          return json(res, 415, { error: 'content-type must be application/json' })
        }
        if (req.headers?.origin) {
          try {
            if (new URL(req.headers.origin).host !== req.headers.host) {
              return json(res, 403, { error: 'cross-origin config writes are not allowed' })
            }
          } catch { return json(res, 403, { error: 'invalid origin' }) }
        }
        const body = await readBody(req)
        let input = null
        try {
          input = JSON.parse(body || '{}')
        } catch {
          return json(res, 400, { error: 'invalid JSON body' })
        }
        const taskId = typeof input?.taskId === 'string' ? input.taskId.trim() : ''
        const saveDefault = input?.saveDefault === true
        if ((!taskId && !saveDefault) || (taskId && !/^[a-zA-Z0-9][a-zA-Z0-9_-]*$/.test(taskId))) return json(res, 400, { error: 'valid taskId is required' })
        let limit
        try {
          if (!input || !Object.hasOwn(input, 'workerLimit')) throw new Error('workerLimit is required; use null for unlimited')
          limit = normalizeWorkerLimit(input.workerLimit)
        } catch (error) { return json(res, 400, { error: error.message }) }
        return json(res, 200, await configureWorkers(storage, { taskId, limit, saveDefault, logger }))
      }

      if (suffix === '/api/role-models') {
        if (req.method !== 'POST') return json(res, 405, { error: 'method not allowed' })
        if (!/^application\/json\b/i.test(req.headers?.['content-type'] ?? '')) {
          return json(res, 415, { error: 'content-type must be application/json' })
        }
        if (req.headers?.origin) {
          try {
            if (new URL(req.headers.origin).host !== req.headers.host) {
              return json(res, 403, { error: 'cross-origin role-model writes are not allowed' })
            }
          } catch { return json(res, 403, { error: 'invalid origin' }) }
        }
        const body = await readBody(req)
        let input = null
        try { input = JSON.parse(body || '{}') } catch { return json(res, 400, { error: 'invalid JSON body' }) }
        const taskId = typeof input?.taskId === 'string' ? input.taskId.trim() : ''
        const saveDefault = input?.saveDefault === true
        if ((!taskId && !saveDefault) || (taskId && !/^[a-zA-Z0-9][a-zA-Z0-9_-]*$/.test(taskId))) {
          return json(res, 400, { error: 'valid taskId is required' })
        }
        let roleModels
        try {
          if (!input || !Object.hasOwn(input, 'roleModels')) throw new Error('roleModels is required')
          roleModels = normalizeRoleModels(input.roleModels)
        } catch (error) { return json(res, 400, { error: error.message }) }
        return json(res, 200, await configureRoleModels(storage, { taskId, roleModels, saveDefault, logger }))
      }

      if (suffix === '/api/verify-threshold') {
        if (req.method !== 'POST') return json(res, 405, { error: 'method not allowed' })
        if (!/^application\/json\b/i.test(req.headers?.['content-type'] ?? '')) {
          return json(res, 415, { error: 'content-type must be application/json' })
        }
        if (req.headers?.origin) {
          try {
            if (new URL(req.headers.origin).host !== req.headers.host) {
              return json(res, 403, { error: 'cross-origin threshold writes are not allowed' })
            }
          } catch { return json(res, 403, { error: 'invalid origin' }) }
        }
        let input = null
        try { input = JSON.parse(await readBody(req) || '{}') } catch { return json(res, 400, { error: 'invalid JSON body' }) }
        const taskId = typeof input?.taskId === 'string' ? input.taskId.trim() : ''
        const saveDefault = input?.saveDefault === true
        if ((!taskId && !saveDefault) || (taskId && !/^[a-zA-Z0-9][a-zA-Z0-9_-]*$/.test(taskId))) {
          return json(res, 400, { error: 'valid taskId is required' })
        }
        let verifyMinScore
        try {
          if (!input || !Object.hasOwn(input, 'verifyMinScore')) throw new Error('verifyMinScore is required')
          verifyMinScore = normalizeVerifyMinScore(input.verifyMinScore)
        } catch (error) { return json(res, 400, { error: error.message }) }
        return json(res, 200, await configureVerifyThreshold(storage, { taskId, verifyMinScore, saveDefault, logger }))
      }

      if (suffix === '/api/runtime-policy') {
        if (req.method !== 'POST') return json(res, 405, { error: 'method not allowed' })
        if (!/^application\/json\b/i.test(req.headers?.['content-type'] ?? '')) {
          return json(res, 415, { error: 'content-type must be application/json' })
        }
        if (req.headers?.origin) {
          try {
            if (new URL(req.headers.origin).host !== req.headers.host) {
              return json(res, 403, { error: 'cross-origin runtime-policy writes are not allowed' })
            }
          } catch { return json(res, 403, { error: 'invalid origin' }) }
        }
        let input = null
        try { input = JSON.parse(await readBody(req) || '{}') } catch { return json(res, 400, { error: 'invalid JSON body' }) }
        const taskId = typeof input?.taskId === 'string' ? input.taskId.trim() : ''
        const saveDefault = input?.saveDefault === true
        if ((!taskId && !saveDefault) || (taskId && !/^[a-zA-Z0-9][a-zA-Z0-9_-]*$/.test(taskId))) {
          return json(res, 400, { error: 'valid taskId is required' })
        }
        let runtimePolicy
        try {
          if (!input || !Object.hasOwn(input, 'runtimePolicy')) throw new Error('runtimePolicy is required')
          runtimePolicy = normalizeRuntimePolicy(input.runtimePolicy)
        } catch (error) { return json(res, 400, { error: error.message }) }
        return json(res, 200, await configureRuntimePolicy(storage, { taskId, runtimePolicy, saveDefault, logger }))
      }

      if (suffix === '/api/verify') {
        if (req.method !== 'POST') return json(res, 405, { error: 'method not allowed' })
        if (!/^application\/json\b/i.test(req.headers?.['content-type'] ?? '')) {
          return json(res, 415, { error: 'content-type must be application/json' })
        }
        if (req.headers?.origin) {
          try {
            if (new URL(req.headers.origin).host !== req.headers.host) {
              return json(res, 403, { error: 'cross-origin verification requests are not allowed' })
            }
          } catch { return json(res, 403, { error: 'invalid origin' }) }
        }
        let input = null
        try { input = JSON.parse(await readBody(req) || '{}') } catch { return json(res, 400, { error: 'invalid JSON body' }) }
        const taskId = typeof input?.taskId === 'string' ? input.taskId.trim() : ''
        const findingId = typeof input?.findingId === 'string' ? input.findingId.trim() : ''
        if (!/^[a-zA-Z0-9][a-zA-Z0-9_-]*$/.test(taskId) || !/^[a-zA-Z0-9][a-zA-Z0-9_-]*$/.test(findingId)) {
          return json(res, 400, { error: 'valid taskId and findingId are required' })
        }
        return json(res, 200, await verifyFinding({ taskId, findingId }))
      }

      if (suffix === '/api/finding-human-verify') {
        if (req.method !== 'POST') return json(res, 405, { error: 'method not allowed' })
        if (!/^application\/json\b/i.test(req.headers?.['content-type'] ?? '')) {
          return json(res, 415, { error: 'content-type must be application/json' })
        }
        if (req.headers?.origin) {
          try {
            if (new URL(req.headers.origin).host !== req.headers.host) {
              return json(res, 403, { error: 'cross-origin human verification writes are not allowed' })
            }
          } catch { return json(res, 403, { error: 'invalid origin' }) }
        }
        let input = null
        try { input = JSON.parse(await readBody(req) || '{}') } catch { return json(res, 400, { error: 'invalid JSON body' }) }
        const taskId = typeof input?.taskId === 'string' ? input.taskId.trim() : ''
        const findingId = typeof input?.findingId === 'string' ? input.findingId.trim() : ''
        if (!/^[a-zA-Z0-9][a-zA-Z0-9_-]*$/.test(taskId) || !/^[a-zA-Z0-9][a-zA-Z0-9_-]*$/.test(findingId)) {
          return json(res, 400, { error: 'valid taskId and findingId are required' })
        }
        if (typeof input?.verified !== 'boolean') {
          return json(res, 400, { error: 'verified must be a boolean' })
        }
        return json(res, 200, await setFindingHumanVerified(storage, {
          taskId,
          findingId,
          verified: input.verified,
          logger,
        }))
      }

      if (suffix === '/api/finding-human-review') {
        if (req.method !== 'POST') return json(res, 405, { error: 'method not allowed' })
        if (!/^application\/json\b/i.test(req.headers?.['content-type'] ?? '')) {
          return json(res, 415, { error: 'content-type must be application/json' })
        }
        if (req.headers?.origin) {
          try {
            if (new URL(req.headers.origin).host !== req.headers.host) {
              return json(res, 403, { error: 'cross-origin human review writes are not allowed' })
            }
          } catch { return json(res, 403, { error: 'invalid origin' }) }
        }
        let input = null
        try { input = JSON.parse(await readBody(req) || '{}') } catch { return json(res, 400, { error: 'invalid JSON body' }) }
        const taskId = typeof input?.taskId === 'string' ? input.taskId.trim() : ''
        const findingId = typeof input?.findingId === 'string' ? input.findingId.trim() : ''
        if (!/^[a-zA-Z0-9][a-zA-Z0-9_-]*$/.test(taskId) || !/^[a-zA-Z0-9][a-zA-Z0-9_-]*$/.test(findingId)) {
          return json(res, 400, { error: 'valid taskId and findingId are required' })
        }
        if (input?.status !== undefined && !isValidHumanReviewStatus(input.status)) {
          return json(res, 400, { error: 'invalid human review status' })
        }
        if (input?.note !== undefined && typeof input.note !== 'string') {
          return json(res, 400, { error: 'note must be a string' })
        }
        if (input?.status === undefined && input?.note === undefined) {
          return json(res, 400, { error: 'status or note is required' })
        }
        return json(res, 200, await setFindingHumanReview(storage, {
          taskId,
          findingId,
          status: input.status,
          note: input.note,
          logger,
        }))
      }

      if (suffix === '/api/archive/toggle') {
        if (req.method !== 'POST') return json(res, 405, { error: 'method not allowed' })
        if (!/^application\/json\b/i.test(req.headers?.['content-type'] ?? '')) {
          return json(res, 415, { error: 'content-type must be application/json' })
        }
        if (req.headers?.origin) {
          try {
            if (new URL(req.headers.origin).host !== req.headers.host) {
              return json(res, 403, { error: 'cross-origin archive writes are not allowed' })
            }
          } catch { return json(res, 403, { error: 'invalid origin' }) }
        }
        let input = null
        try { input = JSON.parse(await readBody(req) || '{}') } catch { return json(res, 400, { error: 'invalid JSON body' }) }
        const taskId = typeof input?.taskId === 'string' ? input.taskId.trim() : ''
        if (!/^[a-zA-Z0-9][a-zA-Z0-9_-]*$/.test(taskId)) {
          return json(res, 400, { error: 'valid taskId is required' })
        }
        if (typeof input?.archived !== 'boolean') {
          return json(res, 400, { error: 'archived must be a boolean' })
        }
        return json(res, 200, await setTaskArchived(storage, {
          taskId,
          archived: input.archived,
          logger,
        }))
      }

      if (suffix === '/api/archive/import') {
        if (req.method !== 'POST') return json(res, 405, { error: 'method not allowed' })
        if (req.headers?.origin) {
          try {
            if (new URL(req.headers.origin).host !== req.headers.host) {
              return json(res, 403, { error: 'cross-origin archive import is not allowed' })
            }
          } catch { return json(res, 403, { error: 'invalid origin' }) }
        }
        const readOnly = url.searchParams.get('readOnly') !== '0'
        const conflict = url.searchParams.get('conflict') === 'reject' ? 'reject' : 'rename'
        let zipBuffer
        try {
          zipBuffer = await readRawBody(req, 256 * 1024 * 1024)
        } catch (error) {
          return json(res, 413, { error: String(error?.message ?? error) })
        }
        const imported = await importTaskArchive({ zipBuffer, storage, readOnly, conflict })
        return json(res, 200, imported)
      }

      if (suffix === '/api/storage-empty-trash' || suffix === '/api/storage-clear-cache' || suffix === '/api/storage-migrate-root') {
        if (req.method !== 'POST') return json(res, 405, { error: 'method not allowed' })
        if (!/^application\/json\b/i.test(req.headers?.['content-type'] ?? '')) {
          return json(res, 415, { error: 'content-type must be application/json' })
        }
        if (req.headers?.origin) {
          try {
            if (new URL(req.headers.origin).host !== req.headers.host) {
              return json(res, 403, { error: 'cross-origin storage writes are not allowed' })
            }
          } catch { return json(res, 403, { error: 'invalid origin' }) }
        }
        let input = null
        try { input = JSON.parse(await readBody(req) || '{}') } catch { return json(res, 400, { error: 'invalid JSON body' }) }
        const index = input?.index
        if (!Number.isInteger(index) || index < 0) return json(res, 400, { error: '请选择已保存的目录' })
        const currentSettings = await storage.get()
        const root = currentSettings.storageRoots[index]
        if (!root || root !== input.expectedRoot ||
            (suffix === '/api/storage-migrate-root' && input.expectedTarget !== currentSettings.storageDir)) {
          return json(res, 409, { error: '目录列表已变更，请刷新控制台并重新确认目录' })
        }

        if (suffix === '/api/storage-empty-trash') {
          try {
            return json(res, 200, await emptyTrash(root))
          } catch (error) {
            return json(res, 400, { error: String(error?.message ?? error) })
          }
        }
        if (suffix === '/api/storage-clear-cache') {
          try {
            const active = new Set(activeTaskIds())
            for (const id of await listTaskIds(root)) {
              const dir = path.join(root, 'tasks', id)
              const lock = await readJson(path.join(dir, 'owner.lock'), null)
              const state = await readJson(path.join(dir, 'state.json'), null)
              if (active.has(id) || (lock && isTaskOwnerAlive(lock, id)) || state?.status === 'running') {
                return json(res, 409, { error: '该目录仍有任务在运行或被占用，请停止后再清理缓存' })
              }
            }
            return json(res, 200, await clearStorageCache(root))
          } catch (error) {
            return json(res, 400, { error: String(error?.message ?? error) })
          }
        }
        // /api/storage-migrate-root
        try {
          const result = await migrateStorageRoot({
            sourceRoot: root,
            targetRoot: currentSettings.storageDir,
            activeTaskIds: new Set(activeTaskIds()),
            isTaskLocked: async (taskDir, taskId) => {
              const lock = await readJson(path.join(taskDir, 'owner.lock'), null)
              if (lock && isTaskOwnerAlive(lock, taskId)) return true
              const state = await readJson(path.join(taskDir, 'state.json'), null)
              if (state?.status === 'running' && (!state.owner || isTaskOwnerAlive(state.owner, taskId))) return true
              return false
            },
            removeSourceTrash: input?.removeSourceTrash !== false,
          })
          let updatedSettings = currentSettings
          let unregistered = false
          if (result.sourceEmpty) {
            updatedSettings = await storage.removeStorageRoot(root)
            unregistered = true
          }
          return json(res, 200, { ...result, unregistered, settings: updatedSettings })
        } catch (error) {
          return json(res, 400, { error: String(error?.message ?? error) })
        }
      }

      if (req.method !== 'GET' && req.method !== 'HEAD') {
        return json(res, 405, { error: 'method not allowed' })
      }
      if (suffix === '/api/tasks') {
        return json(res, 200, { tasks: await taskSummaries(storage, resolveMainSessionId, legacySessions) })
      }
      if (suffix === '/api/storage-usage') {
        if (req.method !== 'GET') return json(res, 405, { error: 'method not allowed' })
        const site = req.headers?.['sec-fetch-site']
        if ((site && site !== 'same-origin') || req.headers?.['x-storage-summary'] !== '1') {
          return json(res, 403, { error: '请在本机控制台查看存储统计' })
        }
        if (measuringStorage) return json(res, 409, { error: '正在统计存储用量，请稍后重试' })
        const index = url.searchParams.get('index')
        if (!/^(0|[1-9]\d{0,5})$/.test(index ?? '')) return json(res, 400, { error: '请选择已保存的目录' })
        const controller = new AbortController()
        const onClose = () => controller.abort()
        res.once?.('close', onClose)
        measuringStorage = true
        try {
          const root = (await storage.get()).storageRoots[Number(index)]
          if (!root) return json(res, 404, { error: '目录列表已变更，请重新打开设置' })
          const summary = await storageUsage(root, { signal: controller.signal })
          if (!controller.signal.aborted) return json(res, 200, summary)
        } catch {
          if (!controller.signal.aborted) return json(res, 503, { error: '无法统计该目录，请检查目录是否仍可用' })
        } finally {
          measuringStorage = false
          res.off?.('close', onClose)
        }
        return
      }
      if (suffix === '/api/models') {
        if (typeof models !== 'function') {
          return json(res, 200, { available: false, defaultModel: null, models: [] })
        }
        try {
          const catalog = await models()
          return json(res, 200, {
            available: Boolean(catalog?.available),
            defaultModel: catalog?.defaultModel ?? null,
            models: Array.isArray(catalog?.models) ? catalog.models : [],
          })
        } catch (error) {
          return json(res, 503, { error: String(error?.message ?? error) })
        }
      }
      if (suffix === '/api/presets') {
        if (typeof presets !== 'function') return json(res, 503, { error: 'preset registry unavailable' })
        try {
          return json(res, 200, { presets: await presets() })
        } catch (error) {
          return json(res, 503, { error: String(error?.message ?? error) })
        }
      }
      if (suffix === '/api/state') {
        const taskId = String(url.searchParams.get('taskId') ?? '').trim()
        if (!taskId) return json(res, 400, { error: 'taskId is required' })
        return json(res, 200, await readTask(taskId, async (store, service) => {
          const rawState = service ? service.store.state : store.state
          const view = service
            ? service.dashboard()
            : dashboardFromState(projectPersistedState(store.state, taskId))
          if (!view.mainSessionId && typeof resolveMainSessionId === 'function') {
            try {
              const resolved = await resolveMainSessionId(rawState)
              if (resolved) view.mainSessionId = resolved
            } catch {
              // Best-effort historical lineage lookup; never block /api/state.
            }
          }
          return {
            ...view,
            artifactDir: store.dir,
          }
        }))
      }
      if (suffix === '/api/costs') {
        const taskId = String(url.searchParams.get('taskId') ?? '').trim()
        if (!taskId) return json(res, 400, { error: 'taskId is required' })
        return json(res, 200, await readTask(taskId, async (store, service) => {
          const rawState = service ? service.store.state : projectPersistedState(store.state, taskId)
          const report = typeof resolveTaskCosts === 'function'
            ? await resolveTaskCosts(rawState)
            : await buildTaskCostReport({ state: rawState, resolveMainSessionId })
          if ((!report?.meterAvailable || (report?.totals?.cost ?? 0) === 0) && rawState?.archiveMeta?.costSnapshot) {
            return { ...rawState.archiveMeta.costSnapshot, taskId: rawState.taskId }
          }
          return report
        }))
      }
      if (suffix === '/api/timeline') {
        const taskId = String(url.searchParams.get('taskId') ?? '').trim()
        if (!taskId) return json(res, 400, { error: 'taskId is required' })
        return json(res, 200, await readTask(taskId, async (store, service) => {
          const rawState = service ? service.store.state : projectPersistedState(store.state, taskId)
          const events = await store.readEvents()
          let costReport = null
          try {
            const liveCost = typeof resolveTaskCosts === 'function'
              ? await resolveTaskCosts(rawState)
              : await buildTaskCostReport({ state: rawState, resolveMainSessionId })
            costReport = ((!liveCost?.meterAvailable || (liveCost?.totals?.cost ?? 0) === 0) && rawState?.archiveMeta?.costSnapshot)
              ? rawState.archiveMeta.costSnapshot
              : liveCost
          } catch {
            costReport = rawState?.archiveMeta?.costSnapshot ?? null
          }
          return buildTaskTimeline({ state: rawState, events, costReport })
        }))
      }
      if (suffix === '/api/archive/check') {
        const taskId = String(url.searchParams.get('taskId') ?? '').trim()
        if (!taskId) return json(res, 400, { error: 'taskId is required' })
        const mode = url.searchParams.get('mode') === 'reports' ? 'reports' : 'full'
        return json(res, 200, await readTask(taskId, async (store, service) => {
          return checkTaskIntegrity(store, {
            mode,
            isLiveRunning: Boolean(service?.doing),
          })
        }))
      }
      if (suffix === '/api/archive/export') {
        const taskId = String(url.searchParams.get('taskId') ?? '').trim()
        if (!taskId) return json(res, 400, { error: 'taskId is required' })
        const mode = url.searchParams.get('mode') === 'reports' ? 'reports' : 'full'
        const safeName = `${taskId.replace(/[^a-zA-Z0-9._-]+/g, '_')}-${mode}.zip`
        await readTask(taskId, async (store, service) => {
          const rawState = service ? service.store.state : projectPersistedState(store.state, taskId)
          let costReport = null
          try {
            const liveCost = typeof resolveTaskCosts === 'function'
              ? await resolveTaskCosts(rawState)
              : await buildTaskCostReport({ state: rawState, resolveMainSessionId })
            costReport = ((!liveCost?.meterAvailable || (liveCost?.totals?.cost ?? 0) === 0) && rawState?.archiveMeta?.costSnapshot)
              ? rawState.archiveMeta.costSnapshot
              : liveCost
          } catch {
            costReport = rawState?.archiveMeta?.costSnapshot ?? null
          }
          res.statusCode = 200
          res.setHeader('content-type', 'application/zip')
          res.setHeader('content-disposition', `attachment; filename="${safeName}"`)
          res.setHeader('cache-control', 'no-store')
          res.setHeader('x-content-type-options', 'nosniff')
          if (req.method === 'HEAD') {
            res.end()
            return
          }
          await exportTaskArchiveStream(store, res, {
            mode,
            costReport,
            isLiveRunning: Boolean(service?.doing),
          })
          res.end()
        })
        return
      }
      if (suffix === '/api/report') {
        const taskId = String(url.searchParams.get('taskId') ?? '').trim()
        const findingId = String(url.searchParams.get('findingId') ?? '').trim()
        if (!taskId || !findingId) return json(res, 400, { error: 'taskId and findingId are required' })
        if (!/^[a-zA-Z0-9][a-zA-Z0-9_-]*$/.test(findingId)) return json(res, 400, { error: 'invalid finding id' })
        const body = await readTask(taskId, store => readFindingReport(store, findingId))
        res.setHeader('x-content-type-options', 'nosniff')
        if (url.searchParams.get('download') === '1') res.setHeader('content-disposition', `attachment; filename="${findingId}.md"`)
        return asset(res, 200, 'text/plain; charset=utf-8', body, req.method === 'HEAD')
      }
      if (suffix === '/api/verification-report') {
        const taskId = String(url.searchParams.get('taskId') ?? '').trim()
        const findingId = String(url.searchParams.get('findingId') ?? '').trim()
        if (!taskId || !findingId) return json(res, 400, { error: 'taskId and findingId are required' })
        if (!/^[a-zA-Z0-9][a-zA-Z0-9_-]*$/.test(findingId)) return json(res, 400, { error: 'invalid finding id' })
        const body = await readTask(taskId, store => readVerificationReport(store, findingId))
        res.setHeader('x-content-type-options', 'nosniff')
        if (url.searchParams.get('download') === '1') res.setHeader('content-disposition', `attachment; filename="${findingId}-verification.md"`)
        return asset(res, 200, 'text/plain; charset=utf-8', body, req.method === 'HEAD')
      }
      if (suffix === '/' || suffix === '/health') {
        return json(res, 200, {
          ok: true,
          tasks: activeTaskIds().length,
          updatedAt: new Date().toISOString(),
        })
      }
      return json(res, 404, { error: 'not found' })
    } catch (error) {
      logger?.warn?.(`[vulfinder] dashboard request failed: ${error?.message ?? error}`)
      if (!res.headersSent) json(res, error?.statusCode ?? (/task not found/.test(error?.message) ? 404 : 500), { error: String(error?.message ?? error) })
      else res.end()
    }
  }
}

function projectPersistedState(state, taskId) {
  if (!state || state.status !== 'running' || !state.owner) return state
  if (isTaskOwnerAlive(state.owner, taskId)) return state
  const projectedIntents = {}
  for (const [id, intent] of Object.entries(state.intents ?? {})) {
    projectedIntents[id] = intent?.status === 'running' ? { ...intent, status: 'pending' } : intent
  }
  return {
    ...state,
    status: 'paused',
    reason: state.reason || 'recovered_stale_owner',
    intents: projectedIntents,
  }
}

async function taskSummaries(storage, resolveMainSessionId, legacySessions) {
  const active = new Set(activeTaskIds())
  const tasks = []
  const seen = new Set()
  for (const root of (await storage.get()).storageRoots) {
    const ids = await listTaskIds(root)
    for (const taskId of ids) {
      if (seen.has(taskId)) continue
      let meta = null
      let fromLive = false
      if (active.has(taskId)) {
        try {
          const live = resolveService(taskId).store.state
          if (live) {
            meta = live
            fromLive = true
          }
        } catch { /* fall back to disk */ }
      }
      if (!meta) {
        meta = await readJson(path.join(root, 'tasks', taskId, 'meta.json'), null)
          ?? await readJson(path.join(root, 'tasks', taskId, 'state.json'), null)
      }
      if (!meta) continue
      let status = meta.status
      let reason = meta.reason ?? null
      let mainSessionId = meta.mainSessionId ?? null
      const stateFile = path.join(root, 'tasks', taskId, 'state.json')
      const cached = legacySessions.get(stateFile)
      const cacheHit = !fromLive && cached && cached.updatedAt === meta.updatedAt
        && (cached.sessionId || Date.now() - cached.checkedAt < 30_000)
      if (!mainSessionId && cacheHit) mainSessionId = cached.sessionId
      let persisted = null
      if (!mainSessionId && !cacheHit && (!Object.hasOwn(meta, 'mainSessionId') || resolveMainSessionId)) {
        try {
          persisted = fromLive ? meta : await readJson(stateFile, null)
          mainSessionId = persisted?.mainSessionId || await resolveMainSessionId?.(persisted) || null
          if (!fromLive) {
            if (legacySessions.size >= 1000) legacySessions.delete(legacySessions.keys().next().value)
            legacySessions.set(stateFile, { updatedAt: meta.updatedAt, sessionId: mainSessionId, checkedAt: Date.now() })
          }
        } catch { /* A missing session or damaged snapshot must not hide other tasks. */ }
      }
      if (!fromLive && status === 'running') {
        const owner = meta.owner !== undefined
          ? meta.owner
          : (persisted ?? await readJson(stateFile, null))?.owner ?? null
        if (owner && !isTaskOwnerAlive(owner, taskId)) {
          status = 'paused'
          reason = reason || 'recovered_stale_owner'
        }
      }
      seen.add(taskId)
      tasks.push({
        taskId,
        title: summarizeTaskTitle(meta.title, meta.goal),
        status,
        reason,
        goal: meta.goal,
        goalMet: Boolean(meta.goalMet),
        mainSessionId,
        active: active.has(taskId),
        archived: Boolean(meta.archived),
        archivedAt: meta.archivedAt ?? null,
        updatedAt: meta.updatedAt,
        artifactDir: path.join(root, 'tasks', taskId),
      })
    }
  }
  return tasks.sort((a, b) => String(b.updatedAt ?? '').localeCompare(String(a.updatedAt ?? '')))
}

async function controlTask(storage, taskId, logger, kind, { hint = null, resolveExecution = null } = {}) {
  if (kind === 'resume') {
    let service = null
    try {
      const existing = resolveService(taskId)
      if (existing && !existing.closed && !existing.controlOnly) service = existing
    } catch { /* not active in memory */ }
    if (service) {
      if (service.ownedElsewhere) throw Object.assign(new Error('任务由其他进程运行，无法在当前控制台恢复'), { statusCode: 409 })
      if (typeof resolveExecution === 'function' && !service.doing) {
        const parentDead = service.runtime?.parent && typeof service.runtime?.agents?.get === 'function'
          && !service.runtime.agents.get(service.runtime.parent.id)
        if ((!service.runtime && !service.gateway) || parentDead) {
          const execEnv = await resolveExecution(service.store.state)
          if (execEnv?.runtime) service.runtime = execEnv.runtime
          else if (execEnv?.gateway) service.gateway = execEnv.gateway
          if (execEnv?.mainAgent) service.mainAgent = execEnv.mainAgent
          if (execEnv?.originalMainSessionId && !service.store.state.mainSessionId) {
            await service.store.patchTask({ mainSessionId: execEnv.originalMainSessionId }).catch(() => {})
          }
        }
      }
      if (!service.runtime && !service.gateway) {
        throw Object.assign(new Error('当前未检测到活跃的宿主会话，请先在 DSH 中打开一个对话窗口，或在对话中让助手恢复任务。'), { statusCode: 409 })
      }
      return service.resume({ hint })
    }
    let root
    try { root = await storage.findTaskRoot(taskId) }
    catch (error) { throw Object.assign(error, { statusCode: /task not found/.test(error.message) ? 404 : 409 }) }
    const persistedState = await readJson(path.join(root, 'tasks', taskId, 'state.json'), null)
    const execEnv = typeof resolveExecution === 'function' ? await resolveExecution(persistedState) : null
    if (!execEnv || (!execEnv.runtime && !execEnv.gateway)) {
      throw Object.assign(new Error('当前未检测到活跃的宿主会话，请先在 DSH 中打开一个对话窗口，或在对话中让助手恢复任务。'), { statusCode: 409 })
    }
    service = await VulfinderService.attach({
      dir: root,
      taskId,
      runtime: execEnv.runtime ?? null,
      gateway: execEnv.gateway ?? null,
      mainAgent: execEnv.mainAgent ?? null,
      logger,
    })
    if (service.ownedElsewhere) {
      await service.close()
      throw Object.assign(new Error('任务由其他进程运行，无法在当前控制台恢复'), { statusCode: 409 })
    }
    if (execEnv.originalMainSessionId && !service.store.state.mainSessionId) {
      await service.store.patchTask({ mainSessionId: execEnv.originalMainSessionId }).catch(() => {})
    }
    execEnv.trackService?.(service)
    return service.resume({ hint })
  }

  let service
  let attached = false
  try { service = resolveService(taskId) } catch {
    let root
    try { root = await storage.findTaskRoot(taskId) }
    catch (error) { throw Object.assign(error, { statusCode: /task not found/.test(error.message) ? 404 : 409 }) }
    if (kind === 'delete') await new TaskStore(root, taskId).assertDirectDirectory()
    // A control handle can cancel or recover a paused/crash-remnant task without loading a
    // model or starting a scheduler. It never claims another process's work.
    service = await VulfinderService.attach({ dir: root, taskId, controlOnly: true, logger })
    attached = true
  }
  try {
    if (service.ownedElsewhere) {
      const verb = kind === 'pause' ? '暂停' : kind === 'delete' ? '删除' : '终止'
      throw Object.assign(new Error(`任务由其他进程运行，无法在当前控制台${verb}`), { statusCode: 409 })
    }
    if (kind === 'pause') {
      if (attached) {
        if (service.store.state.status === 'paused') return service.status()
        throw Object.assign(new Error(`任务当前状态为 ${service.store.state.status}，无法暂停`), { statusCode: 409 })
      }
      return await service.pause()
    }
    if (kind === 'cancel') {
      service.assertNotArchived('终止任务')
    }
    return kind === 'delete' ? await service.deleteTask() : await service.terminate()
  } finally { if (attached) await service.close() }
}

async function configureWorkers(storage, { taskId, limit, saveDefault, logger }) {
  let service
  let attached = false
  let savedDefault = false
  try {
    if (taskId) {
      try { service = resolveService(taskId) } catch {
        let root
        try { root = await storage.findTaskRoot(taskId) }
        catch (error) { throw Object.assign(error, { statusCode: /task not found/.test(error.message) ? 404 : 409 }) }
        service = await VulfinderService.attach({ dir: root, taskId, controlOnly: true, logger })
        attached = true
      }
      if (service.ownedElsewhere) throw Object.assign(new Error('任务由其他进程运行，无法修改并发上限'), { statusCode: 409 })
    }
    if (saveDefault) {
      await storage.saveDefaultWorkerLimit(limit)
      savedDefault = true
    }
    const result = service ? await service.setWorkerLimit(limit) : { workerLimit: limit }
    return { ...result, appliedToTask: Boolean(service), ...(saveDefault ? { defaultWorkerLimit: limit } : {}) }
  } catch (error) {
    if (savedDefault) error.message = `默认并发上限已保存，但当前任务未能更新：${error.message}`
    throw error
  } finally { if (attached) await service.close() }
}

async function configureVerifyThreshold(storage, { taskId, verifyMinScore, saveDefault, logger }) {
  let service
  let attached = false
  let savedDefault = false
  try {
    if (taskId) {
      try { service = resolveService(taskId) } catch {
        let root
        try { root = await storage.findTaskRoot(taskId) }
        catch (error) { throw Object.assign(error, { statusCode: /task not found/.test(error.message) ? 404 : 409 }) }
        service = await VulfinderService.attach({ dir: root, taskId, controlOnly: true, logger })
        attached = true
      }
      if (service.ownedElsewhere) throw Object.assign(new Error('任务由其他进程运行，无法修改复核阈值'), { statusCode: 409 })
    }
    if (saveDefault) {
      await storage.saveDefaultVerifyMinScore(verifyMinScore)
      savedDefault = true
    }
    const result = service ? await service.setVerifyMinScore(verifyMinScore) : { verifyMinScore }
    return {
      verifyMinScore: result.verifyMinScore ?? verifyMinScore,
      appliedToTask: Boolean(service),
      ...(saveDefault ? { defaultVerifyMinScore: verifyMinScore } : {}),
    }
  } catch (error) {
    if (savedDefault) error.message = `默认复核阈值已保存，但当前任务未能更新：${error.message}`
    throw error
  } finally { if (attached) await service.close() }
}

async function configureRuntimePolicy(storage, { taskId, runtimePolicy, saveDefault, logger }) {
  let service
  let attached = false
  let savedDefault = false
  try {
    if (taskId) {
      try { service = resolveService(taskId) } catch {
        let root
        try { root = await storage.findTaskRoot(taskId) }
        catch (error) { throw Object.assign(error, { statusCode: /task not found/.test(error.message) ? 404 : 409 }) }
        service = await VulfinderService.attach({ dir: root, taskId, controlOnly: true, logger })
        attached = true
      }
      if (service.ownedElsewhere) throw Object.assign(new Error('任务由其他进程运行，无法修改运行策略'), { statusCode: 409 })
    }
    if (saveDefault) {
      await storage.saveDefaultRuntimePolicy(runtimePolicy)
      savedDefault = true
    }
    const result = service ? await service.setRuntimePolicy(runtimePolicy) : { runtimePolicy }
    return {
      runtimePolicy: result.runtimePolicy ?? runtimePolicy,
      appliedToTask: Boolean(service),
      ...(saveDefault ? { defaultRuntimePolicy: runtimePolicy } : {}),
    }
  } catch (error) {
    if (savedDefault) error.message = `默认运行策略已保存，但当前任务未能更新：${error.message}`
    throw error
  } finally { if (attached) await service.close() }
}

// Manual "verify anyway" for a finding that the threshold skipped. Verification
// needs the live scheduler's runtime, so only a running task in this process can do it.
async function verifyFinding({ taskId, findingId }) {
  let service
  try { service = resolveService(taskId) } catch {
    throw Object.assign(new Error('任务当前未在本进程运行，请先恢复任务后再复核'), { statusCode: 409 })
  }
  if (service.ownedElsewhere) throw Object.assign(new Error('任务由其他进程运行，无法在当前控制台发起复核'), { statusCode: 409 })
  if (!Object.hasOwn(service.store.state.findings, findingId)) throw Object.assign(new Error('finding not found'), { statusCode: 404 })
  if (service.store.state.status !== 'running') {
    throw Object.assign(new Error(`任务当前状态为 ${service.store.state.status}，请恢复任务后再复核`), { statusCode: 409 })
  }
  return service.enqueueVerifier({ findingId })
}

async function setFindingHumanVerified(storage, { taskId, findingId, verified, logger }) {
  return setFindingHumanReview(storage, {
    taskId,
    findingId,
    status: verified ? 'confirmed' : 'pending',
    logger,
  })
}

async function setFindingHumanReview(storage, { taskId, findingId, status, note, logger }) {
  let service
  let attached = false
  try {
    try { service = resolveService(taskId) } catch {
      let root
      try { root = await storage.findTaskRoot(taskId) }
      catch (error) { throw Object.assign(error, { statusCode: /task not found/.test(error.message) ? 404 : 409 }) }
      service = await VulfinderService.attach({ dir: root, taskId, controlOnly: true, logger })
      attached = true
    }
    if (service.ownedElsewhere) {
      throw Object.assign(new Error('任务由其他进程运行，无法在当前控制台更新人工审核状态'), { statusCode: 409 })
    }
    return await service.setFindingHumanReview(findingId, { status, note })
  } finally {
    if (attached) await service.close()
  }
}

async function setTaskArchived(storage, { taskId, archived, logger }) {
  let service
  let attached = false
  try {
    try { service = resolveService(taskId) } catch {
      let root
      try { root = await storage.findTaskRoot(taskId) }
      catch (error) { throw Object.assign(error, { statusCode: /task not found/.test(error.message) ? 404 : 409 }) }
      service = await VulfinderService.attach({ dir: root, taskId, controlOnly: true, logger })
      attached = true
    }
    if (service.ownedElsewhere) {
      throw Object.assign(new Error('任务由其他进程运行，无法更改归档状态'), { statusCode: 409 })
    }
    return await service.setArchived(archived)
  } finally {
    if (attached) await service.close()
  }
}

async function configureRoleModels(storage, { taskId, roleModels, saveDefault, logger }) {
  let service
  let attached = false
  let savedDefault = false
  try {
    if (taskId) {
      try { service = resolveService(taskId) } catch {
        let root
        try { root = await storage.findTaskRoot(taskId) }
        catch (error) { throw Object.assign(error, { statusCode: /task not found/.test(error.message) ? 404 : 409 }) }
        service = await VulfinderService.attach({ dir: root, taskId, controlOnly: true, logger })
        attached = true
      }
      if (service.ownedElsewhere) throw Object.assign(new Error('任务由其他进程运行，无法修改角色模型'), { statusCode: 409 })
    }
    if (saveDefault) {
      await storage.saveDefaultRoleModels(roleModels)
      savedDefault = true
    }
    const result = service ? await service.setRoleModels(roleModels) : { roleModels }
    return {
      roleModels: result.roleModels ?? roleModels,
      appliedToTask: Boolean(service),
      ...(saveDefault ? { defaultRoleModels: roleModels } : {}),
    }
  } catch (error) {
    if (savedDefault) error.message = `默认角色模型已保存，但当前任务未能更新：${error.message}`
    throw error
  } finally { if (attached) await service.close() }
}

async function withTaskStore(storage, taskId, action) {
  let service
  try { service = resolveService(taskId) } catch { /* persisted task */ }
  if (service) return action(service.store, service)
  const store = await new TaskStore(await storage.findTaskRoot(taskId), taskId).open()
  try { return await action(store) } finally { await store.close() }
}

function asset(res, status, contentType, body, head = false) {
  res.statusCode = status
  res.setHeader('content-type', contentType)
  res.setHeader('cache-control', 'no-store')
  res.end(head ? undefined : body)
}

function html(res, status, body, head = false) {
  asset(res, status, 'text/html; charset=utf-8', body, head)
}

function json(res, status, value) {
  const body = JSON.stringify(value)
  res.statusCode = status
  res.setHeader('content-type', 'application/json; charset=utf-8')
  res.setHeader('cache-control', 'no-store')
  res.end(body)
}

async function readBody(req, limit = 64 * 1024) {
  return (await readRawBody(req, limit)).toString('utf8')
}

async function readRawBody(req, limit = 64 * 1024) {
  let size = 0
  const chunks = []
  for await (const chunk of req) {
    const buf = Buffer.isBuffer(chunk) ? chunk : Buffer.from(chunk)
    size += buf.length
    if (size > limit) throw new Error('request body is too large')
    chunks.push(buf)
  }
  return Buffer.concat(chunks)
}
