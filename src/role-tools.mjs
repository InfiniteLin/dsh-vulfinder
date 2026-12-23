import { ToolRuntime } from './tools/runtime.mjs'
import { resolveService } from './registry.mjs'
import { isPlainObject } from './util.mjs'

const VALID_ROLES = new Set(['planner', 'worker', 'verifier', 'builder'])
const BUILD_TIMEOUT_TOOLS = new Set(['docker_command', 'ensure_docker'])
const LONG_TIMEOUT_TOOLS = new Set(['run_command', 'http_request', 'grep_task_dir', 'stage_env_files', 'docker_logs', 'docker_exec_inspect'])

/**
 * Register the Planner/Worker/Verifier/Builder tool surface for a child preset.
 * The parent task id is explicit in every schema: child agents are separate
 * plugin scopes and cannot close over the Main plugin's service object.
 */
export function registerRoleTools({
  tools,
  role,
  logger = null,
  getSubagents = () => null,
  workerPreset = 'vulfinder-worker',
  verifierPreset = 'vulfinder-verifier',
  builderPreset = 'vulfinder-builder',
}) {
  if (!tools?.register) throw new Error('DSH tools service is unavailable')
  if (!VALID_ROLES.has(role)) throw new Error(`unknown vulfinder role: ${role}`)
  const specs = new ToolRuntime({
    store: { dir: process.cwd() },
    service: {},
    role,
  }).definitions()
  const disposers = specs.map((spec) => tools.register(roleTool(spec, role, { getSubagents, workerPreset, verifierPreset, builderPreset })))
  if (role === 'planner') {
    disposers.push(tools.register(spawnWorkerTool({ getSubagents, workerPreset })))
  }
  logger?.info?.(`[vulfinder] mounted ${disposers.length} ${role} tools`)
  return async () => {
    for (const dispose of disposers) await dispose?.()
  }
}

function spawnWorkerTool({ getSubagents, workerPreset }) {
  return {
    name: 'spawn_worker',
    description: 'Optional explicit Worker dispatch for a pending intent (add_intent already queues runnable intents automatically). Idempotent if the intent is already queued or running.',
    parameters: {
      type: 'object',
      properties: {
        task_id: { type: 'string', description: 'Vulfinder task id from the prompt (TASK_ID).' },
        intent_id: { type: 'string', description: 'Pending intent id to execute.' },
      },
      required: ['task_id', 'intent_id'],
    },
    timeoutMs: 30_000,
    signal: true,
    output: {
      schema: { type: 'object', additionalProperties: true },
      render(_args, value) {
        return [{ type: 'text', text: JSON.stringify(value ?? null, null, 2) }]
      },
    },
    async execute(args, exec) {
      const input = isPlainObject(args) ? args : {}
      const service = resolveService(input.task_id)
      if (service.closed) throw new Error(`vulfinder task ${input.task_id} is closed`)
      if (service.ownedElsewhere) throw new Error(`vulfinder task ${input.task_id} is owned by another live process`)
      if (!exec?.agent) throw new Error('spawn_worker requires the calling Planner agent (exec.agent was undefined)')
      return service.enqueueWorker({
        intentId: String(input.intent_id),
        parent: exec.agent,
        subagents: getSubagents(),
        preset: workerPreset,
        signal: exec.signal ?? null,
      })
    },
  }
}

function roleTool(spec, role, { getSubagents, workerPreset, verifierPreset, builderPreset }) {
  const parameters = addTaskParameters(spec.parameters, role)
  const timeoutMs = BUILD_TIMEOUT_TOOLS.has(spec.name)
    ? 610_000
    : (LONG_TIMEOUT_TOOLS.has(spec.name) ? 125_000 : 30_000)
  return {
    name: spec.name,
    description: spec.description,
    parameters,
    timeoutMs,
    signal: true,
    output: {
      schema: { type: 'object', additionalProperties: true },
      render(_args, value) {
        return [{ type: 'text', text: JSON.stringify(value ?? null, null, 2) }]
      },
    },
    async execute(args, exec) {
      const input = isPlainObject(args) ? args : {}
      const service = resolveService(input.task_id)
      if (service.closed) throw new Error(`vulfinder task ${input.task_id} is closed`)
      if (service.ownedElsewhere) throw new Error(`vulfinder task ${input.task_id} is owned by another live process`)
      const subagents = getSubagents?.() ?? null
      if (role === 'planner') {
        service.rememberPlannerContext?.({
          parent: exec?.agent ?? null,
          subagents,
          preset: workerPreset,
          verifierPreset,
          builderPreset,
        })
      }
      const intentId = role === 'worker' ? String(input.intent_id ?? '').trim() : null
      if (role === 'worker' && !intentId) throw new Error('intent_id is required for worker tools')
      const findingId = role === 'verifier' ? String(input.finding_id ?? '').trim() : null
      if (role === 'verifier' && !findingId) throw new Error('finding_id is required for verifier tools')
      const runtime = new ToolRuntime({
        store: service.store,
        service,
        role,
        intentId,
        findingId,
        signal: exec?.signal ?? null,
      })
      let value = await runtime.execute(spec.name, input)
      if (
        role === 'planner'
        && spec.name === 'add_intent'
        && Array.isArray(value?.intents)
        && exec?.agent
        && subagents?.startActivation
        && typeof service.enqueueWorker === 'function'
        && service.store?.state?.status === 'running'
      ) {
        const queued = []
        const pendingItems = value.intents
          .filter((item) => item.status === 'pending')
          .map((item, idx) => ({
            item,
            idx,
            priority: Number(service.store?.state?.intents?.[item.id]?.priority ?? 5),
          }))
          .sort((a, b) => b.priority - a.priority || a.idx - b.idx)
        for (const { item } of pendingItems) {
          queued.push(await service.enqueueWorker({
            intentId: item.id,
            parent: exec.agent,
            subagents,
            preset: workerPreset,
            signal: exec?.signal ?? null,
          }))
        }
        value = { ...value, queued }
      }
      if (
        role === 'worker'
        && spec.name === 'report_finding'
        && value?.id
        && !value?.error
        && !value?.deduped
        && typeof service.enqueueVerifier === 'function'
        && service.store?.state?.status === 'running'
      ) {
        const verificationQueue = await service.enqueueVerifier({
          findingId: value.id,
          preset: verifierPreset,
          auto: true,
          signal: exec?.signal ?? null,
        })
        value = {
          ...value,
          verification: {
            ...(value.verification ?? {}),
            status: verificationQueue.status ?? 'verifying',
            queued: Boolean(verificationQueue.queued),
            ...(verificationQueue.skipped ? { skipped: true } : {}),
          },
        }
      }
      // DSH validates every tool result against the object schema below. Keep
      // future array/scalar tools from breaking the role surface silently.
      return isPlainObject(value) ? value : { result: value ?? null }
    },
  }
}

function addTaskParameters(parameters, role) {
  const clone = structuredClone(parameters ?? { type: 'object', properties: {} })
  clone.type = 'object'
  clone.properties = { ...(clone.properties ?? {}) }
  clone.properties.task_id = { type: 'string', description: 'Vulfinder task id from the prompt (TASK_ID).' }
  const required = new Set(Array.isArray(clone.required) ? clone.required : [])
  required.add('task_id')
  if (role === 'worker') {
    clone.properties.intent_id = { type: 'string', description: 'Intent id from the prompt (INTENT_ID).' }
    required.add('intent_id')
  } else if (role === 'verifier') {
    clone.properties.finding_id = { type: 'string', description: 'Finding id from the prompt (FINDING_ID).' }
    required.add('finding_id')
  }
  clone.required = [...required]
  return clone
}
