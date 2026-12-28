import path from 'node:path'
import { readFile, mkdir, writeFile, unlink, access } from 'node:fs/promises'
import { randomUUID } from 'node:crypto'
import { atomicWriteJson } from './util.mjs'
import { normalizeWorkerLimit } from './worker-limits.mjs'
import { normalizeRoleModels } from './role-models.mjs'
import { normalizeVerifyMinScore } from './verify-threshold.mjs'
import { normalizeRuntimePolicy } from './runtime-policy.mjs'

const managers = new Map()
const key = value => process.platform === 'win32' ? path.resolve(value).toLowerCase() : path.resolve(value)
const unique = paths => [...new Map(paths.map(value => [key(value), path.resolve(value)])).values()]
const VALID_CONSOLE_PLACEMENTS = new Set(['both', 'center', 'sidebar'])

export function normalizeConsolePlacement(input, { strict = false } = {}) {
  if (input === undefined || input === null || input === '') {
    if (strict) throw new Error('consolePlacement must be one of: both, center, sidebar')
    return 'both'
  }
  const value = typeof input === 'string' ? input.trim().toLowerCase() : ''
  if (!VALID_CONSOLE_PLACEMENTS.has(value)) {
    if (strict) throw new Error('consolePlacement must be one of: both, center, sidebar')
    return 'both'
  }
  return value
}

export function storageSettingsFor(defaultDir = process.cwd()) {
  const id = key(defaultDir)
  if (!managers.has(id)) managers.set(id, new StorageSettings(defaultDir))
  return managers.get(id)
}

// This file stays at the original plugin root so a restart can locate the
// selected storage root. Existing tasks keep their own immutable store.root.
export class StorageSettings {
  constructor(defaultDir = process.cwd()) {
    this.defaultDir = path.resolve(defaultDir)
    this.file = path.join(this.defaultDir, 'console-settings.json')
    this.writes = Promise.resolve()
  }

  async get() {
    let config = {}
    try { config = JSON.parse(await readFile(this.file, 'utf8')) }
    catch (error) { if (error.code !== 'ENOENT') throw new Error(`无法读取存储设置：${error.message}`) }
    const storageDir = this.validate(config.storageDir ?? this.defaultDir)
    const hasSavedRoots = Array.isArray(config.storageRoots) && config.storageRoots.length > 0
    const history = hasSavedRoots ? config.storageRoots.map(value => this.validate(value)) : []
    const storageRoots = hasSavedRoots
      ? unique([storageDir, ...history])
      : unique([storageDir, this.defaultDir])
    return {
      storageDir,
      tasksDir: path.join(storageDir, 'tasks'),
      defaultDir: this.defaultDir,
      settingsFile: this.file,
      storageRoots,
      defaultWorkerLimit: normalizeWorkerLimit(config.defaultWorkerLimit),
      defaultRoleModels: normalizeRoleModels(config.defaultRoleModels),
      defaultVerifyMinScore: normalizeVerifyMinScore(config.defaultVerifyMinScore),
      defaultRuntimePolicy: normalizeRuntimePolicy(config.defaultRuntimePolicy),
      consolePlacement: normalizeConsolePlacement(config.consolePlacement),
    }
  }

  _serialize(previous, overrides = {}) {
    return {
      version: 1,
      storageDir: overrides.storageDir ?? previous.storageDir,
      storageRoots: overrides.storageRoots ?? previous.storageRoots,
      defaultWorkerLimit: Object.hasOwn(overrides, 'defaultWorkerLimit') ? overrides.defaultWorkerLimit : previous.defaultWorkerLimit,
      defaultRoleModels: overrides.defaultRoleModels ?? previous.defaultRoleModels,
      defaultVerifyMinScore: Object.hasOwn(overrides, 'defaultVerifyMinScore') ? overrides.defaultVerifyMinScore : previous.defaultVerifyMinScore,
      defaultRuntimePolicy: overrides.defaultRuntimePolicy ?? previous.defaultRuntimePolicy,
      consolePlacement: overrides.consolePlacement ?? previous.consolePlacement ?? 'both',
    }
  }

  validate(input) {
    if (typeof input !== 'string' || !input.trim() || /[\x00-\x1f]/.test(input)) throw new Error('请输入有效的绝对目录路径')
    const value = input.trim()
    if (!path.isAbsolute(value) || (process.platform === 'win32' && path.parse(value).root === path.sep)) {
      throw new Error('保存目录必须是绝对路径，例如 D:\\Vulfinder')
    }
    return path.resolve(value)
  }

  save(input) {
    const operation = this.writes.then(async () => {
      const storageDir = this.validate(input)
      const previous = await this.get()
      const probe = path.join(storageDir, `.vulfinder-write-check-${randomUUID()}`)
      let created = false
      try {
        await mkdir(storageDir, { recursive: true })
        await writeFile(probe, '', { flag: 'wx' })
        created = true
      } catch (error) { throw new Error(`目录无法创建或写入：${error.message}`) }
      finally { if (created) await unlink(probe) }
      await atomicWriteJson(this.file, this._serialize(previous, {
        storageDir,
        storageRoots: unique([...previous.storageRoots, storageDir]),
      }))
      return this.get()
    })
    this.writes = operation.catch(() => {})
    return operation
  }

  async findTaskRoot(taskId) {
    if (!/^[A-Za-z0-9_-]+$/.test(taskId)) throw new Error('invalid taskId')
    const { storageRoots } = await this.get()
    for (const root of storageRoots) {
      for (const name of ['state.json', 'events.jsonl']) {
        try { await access(path.join(root, 'tasks', taskId, name)); return root }
        catch (error) { if (error.code !== 'ENOENT') throw error }
      }
    }
    throw new Error(`task not found: ${taskId}`)
  }

  removeStorageRoot(input) {
    const operation = this.writes.then(async () => {
      const target = this.validate(input)
      const previous = await this.get()
      if (key(target) === key(previous.storageDir)) {
        throw new Error('不能移除当前正在使用的存储根目录')
      }
      const nextRoots = previous.storageRoots.filter(dir => key(dir) !== key(target))
      await atomicWriteJson(this.file, this._serialize(previous, {
        storageRoots: unique([previous.storageDir, ...nextRoots]),
      }))
      return this.get()
    })
    this.writes = operation.catch(() => {})
    return operation
  }

  saveDefaultWorkerLimit(input) {
    const limit = normalizeWorkerLimit(input)
    const operation = this.writes.then(async () => {
      const previous = await this.get()
      await atomicWriteJson(this.file, this._serialize(previous, { defaultWorkerLimit: limit }))
      return this.get()
    })
    this.writes = operation.catch(() => {})
    return operation
  }

  saveDefaultRoleModels(input) {
    const roleModels = normalizeRoleModels(input)
    const operation = this.writes.then(async () => {
      const previous = await this.get()
      await atomicWriteJson(this.file, this._serialize(previous, { defaultRoleModels: roleModels }))
      return this.get()
    })
    this.writes = operation.catch(() => {})
    return operation
  }

  saveDefaultVerifyMinScore(input) {
    const score = normalizeVerifyMinScore(input)
    const operation = this.writes.then(async () => {
      const previous = await this.get()
      await atomicWriteJson(this.file, this._serialize(previous, { defaultVerifyMinScore: score }))
      return this.get()
    })
    this.writes = operation.catch(() => {})
    return operation
  }

  saveDefaultRuntimePolicy(input) {
    const runtimePolicy = normalizeRuntimePolicy(input)
    const operation = this.writes.then(async () => {
      const previous = await this.get()
      await atomicWriteJson(this.file, this._serialize(previous, { defaultRuntimePolicy: runtimePolicy }))
      return this.get()
    })
    this.writes = operation.catch(() => {})
    return operation
  }

  saveConsolePlacement(input) {
    const consolePlacement = normalizeConsolePlacement(input, { strict: true })
    const operation = this.writes.then(async () => {
      const previous = await this.get()
      await atomicWriteJson(this.file, this._serialize(previous, { consolePlacement }))
      return this.get()
    })
    this.writes = operation.catch(() => {})
    return operation
  }
}
