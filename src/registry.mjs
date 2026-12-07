// Shared in-process registry for the role plugins mounted inside vulfinder
// child agents. DSH subagents run in the same process, but each preset has its
// own plugin scope; they cannot close over the Main plugin's service object.
const byTask = new Map()
const byService = new WeakMap()
const roleChildren = new Map()

export function bindRoleChild(childId, spec) {
  const id = String(childId ?? '').trim()
  if (!id) throw new Error('childId is required')
  roleChildren.set(id, spec)
}

export function getRoleChild(childId) {
  return roleChildren.get(String(childId ?? '').trim()) ?? null
}

export function releaseRoleChild(childId) {
  roleChildren.delete(String(childId ?? '').trim())
}

export function registerService(service) {
  if (!service?.store?.taskId) throw new Error('service.store.taskId is required')
  byTask.set(service.store.taskId, service)
  byService.set(service, service.store.taskId)
}

export function unregisterService(service) {
  if (!service?.store?.taskId) return
  if (byTask.get(service.store.taskId) === service) byTask.delete(service.store.taskId)
  byService.delete(service)
}

export function resolveService(taskId) {
  const id = String(taskId ?? '').trim()
  if (!id) throw new Error('task_id is required for a vulfinder role tool')
  const service = byTask.get(id)
  if (!service) throw new Error(`vulfinder task ${id} is not active in this process`)
  return service
}

export function activeTaskIds() {
  return [...byTask.keys()]
}
