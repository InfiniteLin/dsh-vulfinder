import path from 'node:path'
import { readJson, summarizeTaskTitle } from './util.mjs'
import { TaskStore, listTaskIds } from './store.mjs'
import { dashboardFromState, VulfinderService } from './service.mjs'
import { activeTaskIds, resolveService } from './registry.mjs'
import { APP_CSS, APP_JS, renderAppPage } from './console-app.mjs'
import { storageSettingsFor } from './storage-settings.mjs'
import { readFindingReport } from './finding-reports.mjs'
import { normalizeWorkerLimit } from './worker-limits.mjs'
import { normalizeRoleModels } from './role-models.mjs'

/**
 * Same-origin console API. Reads never start, pause or resume a task; the only
 * lifecycle writes are task cancellation, concurrency, role models and storage settings. Reading older
 * tasks may backfill missing report artifacts; it never changes their events.
 */
export function createVulfinderHttpHandler({ dir, logger = null, presets = null, models = null }) {
  const storage = storageSettingsFor(path.resolve(dir))
  const cancellations = new Map()

  return async function handler(req, res) {
    try {
      const url = new URL(String(req.url ?? '/'), 'http://vulfinder.local')
      const suffix = url.pathname.replace(/^\/vulfinder/, '') || '/'

      if (suffix === '/api/cancel') {
        if (req.method !== 'POST') return json(res, 405, { error: 'method not allowed' })
        if (!/^application\/json\b/i.test(req.headers?.['content-type'] ?? '')) return json(res, 415, { error: 'content-type must be application/json' })
        if (req.headers?.origin) {
          try {
            if (new URL(req.headers.origin).host !== req.headers.host) return json(res, 403, { error: 'cross-origin task cancellation is not allowed' })
          } catch { return json(res, 403, { error: 'invalid origin' }) }
        }
        let input
        try { input = JSON.parse(await readBody(req) || '{}') } catch { return json(res, 400, { error: 'invalid JSON body' }) }
        const taskId = typeof input?.taskId === 'string' ? input.taskId.trim() : ''
        if (!/^[a-zA-Z0-9][a-zA-Z0-9_-]*$/.test(taskId)) return json(res, 400, { error: 'valid taskId is required' })
        if (!cancellations.has(taskId)) {
          const operation = terminateTask(storage, taskId, logger).finally(() => cancellations.delete(taskId))
          cancellations.set(taskId, operation)
        }
        return json(res, 200, await cancellations.get(taskId))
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

      if (req.method !== 'GET' && req.method !== 'HEAD') {
        return json(res, 405, { error: 'method not allowed' })
      }
      if (suffix === '/api/tasks') {
        return json(res, 200, { tasks: await taskSummaries(storage) })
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
        return json(res, 200, await taskState(storage, taskId))
      }
      if (suffix === '/api/report') {
        const taskId = String(url.searchParams.get('taskId') ?? '').trim()
        const findingId = String(url.searchParams.get('findingId') ?? '').trim()
        if (!taskId || !findingId) return json(res, 400, { error: 'taskId and findingId are required' })
        if (!/^[a-zA-Z0-9][a-zA-Z0-9_-]*$/.test(findingId)) return json(res, 400, { error: 'invalid finding id' })
        const body = await withTaskStore(storage, taskId, store => readFindingReport(store, findingId))
        res.setHeader('x-content-type-options', 'nosniff')
        if (url.searchParams.get('download') === '1') res.setHeader('content-disposition', `attachment; filename="${findingId}.md"`)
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
      if (!res.headersSent) json(res, error?.statusCode ?? 500, { error: String(error?.message ?? error) })
      else res.end()
    }
  }
}

async function taskSummaries(storage) {
  const active = new Set(activeTaskIds())
  const tasks = []
  const seen = new Set()
  for (const root of (await storage.get()).storageRoots) {
    const ids = await listTaskIds(root)
    for (const taskId of ids) {
      if (seen.has(taskId)) continue
      let meta = null
      if (active.has(taskId)) {
        try {
          const live = resolveService(taskId).store.state
          if (live) meta = live
        } catch { /* fall back to disk */ }
      }
      if (!meta) {
        meta = await readJson(path.join(root, 'tasks', taskId, 'meta.json'), null)
          ?? await readJson(path.join(root, 'tasks', taskId, 'state.json'), null)
      }
      if (!meta) continue
      seen.add(taskId)
      tasks.push({
        taskId,
        title: summarizeTaskTitle(meta.title, meta.goal),
        status: meta.status,
        reason: meta.reason ?? null,
        goal: meta.goal,
        goalMet: Boolean(meta.goalMet),
        active: active.has(taskId),
        updatedAt: meta.updatedAt,
        artifactDir: path.join(root, 'tasks', taskId),
      })
    }
  }
  return tasks.sort((a, b) => String(b.updatedAt ?? '').localeCompare(String(a.updatedAt ?? '')))
}

async function taskState(storage, taskId) {
  return withTaskStore(storage, taskId, (store, service) => ({ ... (service ? service.dashboard() : dashboardFromState(store.state)), artifactDir: store.dir }))
}

async function terminateTask(storage, taskId, logger) {
  let service
  let attached = false
  try { service = resolveService(taskId) } catch {
    let root
    try { root = await storage.findTaskRoot(taskId) }
    catch (error) { throw Object.assign(error, { statusCode: /task not found/.test(error.message) ? 404 : 409 }) }
    // A control handle can cancel a paused/crash-remnant task without loading a
    // model or starting a scheduler. It never claims another process's work.
    service = await VulfinderService.attach({ dir: root, taskId, controlOnly: true, logger })
    attached = true
  }
  try {
    if (service.ownedElsewhere) throw Object.assign(new Error('任务由其他进程运行，无法在当前控制台终止'), { statusCode: 409 })
    return await service.terminate()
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
  let size = 0
  const chunks = []
  for await (const chunk of req) {
    size += chunk.length
    if (size > limit) throw new Error('request body is too large')
    chunks.push(chunk)
  }
  return Buffer.concat(chunks).toString('utf8')
}
