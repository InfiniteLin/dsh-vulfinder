import path from 'node:path'
import { readJson, summarizeTaskTitle } from './util.mjs'
import { TaskStore, listTaskIds } from './store.mjs'
import { dashboardFromState, isTaskOwnerAlive, VulfinderService } from './service.mjs'
import { activeTaskIds, resolveService } from './registry.mjs'
import { APP_CSS, APP_JS, renderAppPage } from './console-app.mjs'
import { storageSettingsFor } from './storage-settings.mjs'
import { storageUsage } from './storage-usage.mjs'
import { readFindingReport, readVerificationReport } from './finding-reports.mjs'
import { normalizeWorkerLimit } from './worker-limits.mjs'
import { normalizeRoleModels } from './role-models.mjs'
import { normalizeVerifyMinScore } from './verify-threshold.mjs'
import { normalizeRuntimePolicy } from './runtime-policy.mjs'

/**
 * Same-origin console API. Reads never start, pause or resume a task; the only
 * lifecycle writes are task cancellation/deletion, concurrency, role models and storage settings. Reading older
 * tasks may backfill missing report artifacts; it never changes their events.
 */
export function createVulfinderHttpHandler({ dir, logger = null, presets = null, models = null, resolveExecution = null }) {
  const storage = storageSettingsFor(path.resolve(dir))
  const operations = new Map()
  const reads = new Map()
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

      if (req.method !== 'GET' && req.method !== 'HEAD') {
        return json(res, 405, { error: 'method not allowed' })
      }
      if (suffix === '/api/tasks') {
        return json(res, 200, { tasks: await taskSummaries(storage) })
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
        return json(res, 200, await readTask(taskId, (store, service) => ({
          ...(service ? service.dashboard() : dashboardFromState(projectPersistedState(store.state, taskId))),
          artifactDir: store.dir,
        })))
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

async function taskSummaries(storage) {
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
      if (!fromLive && status === 'running') {
        const owner = meta.owner !== undefined
          ? meta.owner
          : (await readJson(path.join(root, 'tasks', taskId, 'state.json'), null))?.owner ?? null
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
        active: active.has(taskId),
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
