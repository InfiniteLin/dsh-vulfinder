import path from 'node:path'
import { createVulfinderHttpHandler } from './http.mjs'
import { DshModelGateway } from './model.mjs'
import { getRoleChild, resolveService } from './registry.mjs'
import { registerRoleTools } from './role-tools.mjs'
import { VulfinderService } from './service.mjs'
import { DshSubagentRuntime } from './subagent.mjs'
import { isPlainObject } from './util.mjs'
import { storageSettingsFor } from './storage-settings.mjs'

const PLUGIN_DIR = '.vulfinder'

const ROLE_PERSONAS = {
  planner: 'You are the Vulfinder Planner subagent. You own the intent graph and strategy; never assume Main\'s persona. Follow the role instructions in your user message strictly.',
  worker: 'You are the Vulfinder Worker subagent. Execute your assigned investigation intent thoroughly using only your scoped tools, and conclude with finish. Never assume Main\'s persona.',
  verifier: 'You are the Vulfinder Verifier subagent. Independently reproduce the reported finding from a skeptical, clean perspective and conclude with submit_verification. Never assume Main\'s persona.',
  builder: 'You are the Vulfinder Environment Builder subagent. Build and start the target inside isolated Docker containers bound to 127.0.0.1, verify real HTTP readiness, and conclude with submit_environment. Never assume Main\'s persona.',
}

export function attachRoleChildAgent(agent, { subagents = null, logger = null } = {}) {
  const spec = getRoleChild(agent?.id)
  if (!spec || !agent?.ctx) return false
  const tools = agent.ctx.tools ?? agent.ctx.get?.('tools')
  if (tools?.restrict) {
    tools.restrict({ allow: [] })
  }
  if (tools?.register) {
    registerRoleTools({
      tools,
      role: spec.role,
      logger: spec.logger ?? logger,
      getSubagents: () => agent.ctx.get?.('subagents') ?? spec.subagents ?? subagents,
      workerPreset: spec.presets?.worker ?? null,
      verifierPreset: spec.presets?.verifier ?? null,
      builderPreset: spec.presets?.builder ?? null,
    })
  }
  const systemPrompt = agent.ctx.systemPrompt ?? agent.ctx.get?.('systemPrompt')
  if (systemPrompt?.section) {
    const order = typeof systemPrompt.getSectionOrder === 'function'
      ? systemPrompt.getSectionOrder('DEPLOYMENT_PERSONA_PREFIX')
      : 0
    systemPrompt.section({
      name: 'deployment:persona-prefix',
      order,
      text: ROLE_PERSONAS[spec.role] ?? ROLE_PERSONAS.worker,
    })
  }
  return true
}

/**
 * Register the seven Main-facing tools. `tools.register` is the real DSH tool
 * registry; this function does not assume any other host service.
 */
export function registerVulfinderTools({ tools, gatewayFactory, makeRuntime = null, dir, logger = null }) {
  if (!tools?.register) throw new Error('DSH tools service is unavailable')
  const services = new Map()
  const disposers = []
  const storage = storageSettingsFor(dir)

  const register = (definition) => {
    disposers.push(tools.register(definition))
  }

  const serviceFor = async (taskId, exec = null) => {
    let existing = services.get(taskId) ?? null
    if (!existing || existing.closed) {
      try {
        const registered = resolveService(taskId)
        if (registered && !registered.closed && !registered.controlOnly) {
          existing = registered
          services.set(taskId, existing)
        }
      } catch {
        // Not registered in memory yet.
      }
    }
    if (existing && !existing.closed) {
      if (exec?.agent) {
        existing.mainAgent = exec.agent
        if (!existing.doing && makeRuntime) {
          const nextRuntime = makeRuntime(exec.agent)
          if (nextRuntime) existing.runtime = nextRuntime
        }
      }
      return existing
    }
    const runtime = makeRuntime?.(exec?.agent ?? null) ?? null
    const gateway = runtime ? null : await gatewayFactory()
    const taskRoot = await storage.findTaskRoot(taskId)
    const service = await VulfinderService.attach({ dir: taskRoot, taskId, gateway, runtime, mainAgent: exec?.agent ?? null, logger })
    services.set(taskId, service)
    return service
  }

  register(tool('vulfinder_start', 'Start an authorized vulnerability-finding task. Always provide a concise human-readable `title` (6-24 chars) summarizing the target and focus for the console list, while keeping detailed instructions in `goal`. Returns immediately; end your turn and report the task id.', {
    type: 'object',
    properties: {
      title: { type: 'string', maxLength: 60, description: 'Short display title summarized by Main (6-24 chars, e.g. "benchmark_big 第2仓库审计" or "Langflow 未授权访问排查") for the console task switcher.' },
      goal: { type: 'string', description: 'Detailed task objective and success criteria for Planner/Workers.' },
      scope: { type: 'array', items: { type: 'string' } },
      constraints: { type: 'array', items: { type: 'string' } },
      task_dir: { type: 'string', description: 'Optional read-only local task directory. Planner reads README.md and task rules from here; Main never gets filesystem access.' },
      model: { type: 'string' },
    },
    required: ['goal', 'scope'],
  }, async (args, exec) => {
    const runtime = makeRuntime?.(exec?.agent ?? null) ?? null
    const gateway = runtime ? null : await gatewayFactory()
    const settings = await storage.get()
    const service = await VulfinderService.start({
      dir: settings.storageDir,
      config: { maxWorkers: settings.defaultWorkerLimit },
      taskDir: args.task_dir ?? null,
      title: args.title ?? null,
      goal: args.goal,
      scope: args.scope,
      constraints: args.constraints ?? [],
      model: args.model ?? null,
      roleModels: settings.defaultRoleModels,
      verifyMinScore: settings.defaultVerifyMinScore,
      runtimePolicy: settings.defaultRuntimePolicy,
      gateway,
      runtime,
      mainAgent: exec?.agent ?? null,
      logger,
    })
    services.set(service.store.state.taskId, service)
    logger?.info?.(`vulfinder task started: ${service.store.state.taskId}`)
    return {
      ...service.status(),
      next: 'The scheduler runs in the background. End your turn now; do not call vulfinder_status in a loop. The service will notify you when the task completes or stops with an error.',
    }
  }, { timeoutMs: 30_000 }))

  register(tool('vulfinder_status', 'Observe a task: status, counts and recent milestones.', {
    type: 'object',
    properties: { task_id: { type: 'string' } },
    required: ['task_id'],
  }, async (args, exec) => {
    const service = await serviceFor(String(args.task_id), exec)
    return service.status()
  }))

  register(tool('vulfinder_config', 'Read or change the per-task Worker concurrency limit. Use a positive integer, or null for unlimited. New tasks default to the saved console setting (3 initially). Lowering the limit never aborts running Workers; queued intents wait for a free slot.', {
    type: 'object',
    properties: {
      task_id: { type: 'string' },
      worker_limit: { anyOf: [{ type: 'integer', minimum: 1 }, { type: 'null' }] },
    },
    required: ['task_id'],
  }, async (args, exec) => {
    const service = await serviceFor(String(args.task_id), exec)
    if (Object.hasOwn(args, 'worker_limit')) return service.setWorkerLimit(args.worker_limit)
    return service.status()
  }))

  register(tool('vulfinder_hint', 'Add a constraint or hint for the next Planner turn.', {
    type: 'object',
    properties: { task_id: { type: 'string' }, text: { type: 'string' } },
    required: ['task_id', 'text'],
  }, async (args, exec) => {
    const service = await serviceFor(String(args.task_id), exec)
    return service.hint(args.text)
  }))

  register(tool('vulfinder_pause', 'Pause a running task. Aborts in-flight model/worker/tool work.', {
    type: 'object',
    properties: { task_id: { type: 'string' } },
    required: ['task_id'],
  }, async (args, exec) => {
    const service = await serviceFor(String(args.task_id), exec)
    return service.pause()
  }, { timeoutMs: 15_000 }))

  register(tool('vulfinder_resume', 'Resume a paused task or reopen a completed (done) or cancelled task to continue investigating, and restart the background scheduler. Optionally pass `hint` with the follow-up direction.', {
    type: 'object',
    properties: {
      task_id: { type: 'string' },
      hint: { type: 'string', description: 'Optional follow-up instruction or new direction when resuming or reopening a task.' },
    },
    required: ['task_id'],
  }, async (args, exec) => {
    const service = await serviceFor(String(args.task_id), exec)
    return service.resume({ hint: args.hint ?? null })
  }, { timeoutMs: 15_000 }))

  register(tool('vulfinder_cancel', 'Cancel a task and abort in-flight work.', {
    type: 'object',
    properties: { task_id: { type: 'string' } },
    required: ['task_id'],
  }, async (args, exec) => {
    const service = await serviceFor(String(args.task_id), exec)
    return service.cancel()
  }, { timeoutMs: 15_000 }))

  return async () => {
    for (const dispose of disposers) {
      try {
        await dispose?.()
      } catch {
        // Best-effort unregistration.
      }
    }
    for (const service of services.values()) {
      await service.close().catch(() => {})
    }
    services.clear()
  }
}

/**
 * Bundle entry. Cordis `ctx.inject` mounts the tools only when the tools service
 * exists, and `ctx.effect` disposes registrations and running tasks.
 */
export async function apply(ctx, config = {}) {
  if (!ctx || typeof ctx !== 'object') throw new Error('DSH plugin context is required')
  const role = String(config.role ?? 'main')
  const dir = path.resolve(config.dir ?? path.join(process.cwd(), PLUGIN_DIR))
  const logger = ctx.logger ?? null

  if (role !== 'main') {
    let disposeRole = null
    let roleSubagents = null
    const mountRole = (toolsCtx) => {
      const tools = toolsCtx?.tools ?? ctx.tools
      disposeRole = registerRoleTools({
        tools,
        role,
        logger,
        getSubagents: () => roleSubagents,
        workerPreset: config.workerPreset ?? 'vulfinder-worker',
        verifierPreset: config.verifierPreset ?? 'vulfinder-verifier',
        builderPreset: config.builderPreset ?? 'vulfinder-builder',
      })
    }
    if (typeof ctx.inject === 'function') {
      ctx.inject(['subagents'], (subagentsCtx) => {
        roleSubagents = subagentsCtx?.subagents ?? null
        return () => { roleSubagents = null }
      })
      ctx.inject(['tools'], mountRole)
    } else if (ctx.tools) mountRole(ctx)
    else throw new Error('DSH tools service is unavailable (no ctx.inject/ctx.tools)')
    const dispose = async () => {
      await disposeRole?.()
      disposeRole = null
    }
    if (typeof ctx.effect === 'function') ctx.effect(() => dispose)
    return dispose
  }

  // Resolve `subagents` through a scoped inject: reading ctx.subagents directly
  // is rejected by Cordis unless the service is declared as an injection.
  // The callback stays dormant on hosts without a subagent service, so the
  // standalone model loop remains available there.
  let subagents = null
  let agents = null
  let agentPresetsRegistry = null
  let llmService = null
  let defaultModelService = null
  if (typeof ctx.inject === 'function') {
    ctx.inject(['agents'], (agentCtx) => {
      agents = agentCtx?.agents ?? null
      return () => { agents = null }
    })
    ctx.inject(['subagents'], (subagentsCtx) => {
      subagents = subagentsCtx?.subagents ?? null
      return () => { subagents = null }
    })
    ctx.inject(['agentPresets'], (presetsCtx) => {
      agentPresetsRegistry = presetsCtx?.agentPresets ?? null
      return () => { agentPresetsRegistry = null }
    })
    ctx.inject(['llm'], (llmCtx) => {
      llmService = llmCtx?.llm ?? null
      return () => { llmService = null }
    })
    ctx.inject(['agentDefaultModel'], (defaultModelCtx) => {
      defaultModelService = defaultModelCtx?.agentDefaultModel ?? null
      return () => { defaultModelService = null }
    })
  } else {
    if (ctx.subagents?.startActivation) subagents = ctx.subagents
    if (ctx.llm?.listProviders) llmService = ctx.llm
    if (ctx.agentDefaultModel?.currentSelection) defaultModelService = ctx.agentDefaultModel
  }

  const listHostModels = async () => {
    if (!llmService?.listProviders) {
      return { available: false, defaultModel: null, models: [] }
    }
    const providers = await llmService.listProviders()
    const models = []
    for (const provider of providers ?? []) {
      if (!provider?.id) continue
      let list = []
      try {
        list = await llmService.listModels(provider.id)
      } catch (error) {
        logger?.warn?.(`[vulfinder] failed to list models for provider ${provider.id}: ${error?.message ?? error}`)
        continue
      }
      for (const item of list ?? []) {
        if (!item?.id) continue
        models.push({
          value: `${provider.id}/${item.id}`,
          provider: provider.id,
          providerName: provider.name || provider.id,
          id: item.id,
          name: item.name || item.id,
          ...(item.description ? { description: item.description } : {}),
        })
      }
    }
    let defaultModel = null
    try {
      const sel = await defaultModelService?.currentSelection?.()
      if (sel?.provider && sel?.model) defaultModel = `${sel.provider}/${sel.model}`
    } catch {
      // Optional default model service.
    }
    return { available: true, defaultModel, models }
  }
  const explicitPresets = config.presets ?? {
    ...(config.plannerPreset ?? config.agentPresets?.planner ? { planner: config.plannerPreset ?? config.agentPresets?.planner } : {}),
    ...(config.workerPreset ?? config.agentPresets?.worker ? { worker: config.workerPreset ?? config.agentPresets?.worker } : {}),
    ...(config.verifierPreset ?? config.agentPresets?.verifier ? { verifier: config.verifierPreset ?? config.agentPresets?.verifier } : {}),
    ...(config.builderPreset ?? config.agentPresets?.builder ? { builder: config.builderPreset ?? config.agentPresets?.builder } : {}),
  }
  const gatewayFactory = config.gatewayFactory ?? (() => new DshModelGateway(ctx, {
    model: config.model ?? null,
    provider: config.provider ?? null,
    maxTokens: config.maxTokens ?? 4096,
  }))
  const makeRuntime = (agent) => {
    // The optional inject above may complete after tools mount; read the
    // latest local value at call time rather than resolving ctx.subagents.
    if (!subagents || !agent) return null
    return new DshSubagentRuntime({
      subagents,
      parent: agent,
      agents,
      presets: explicitPresets,
      roleBinding: true,
      getDefaultModel: () => {
        const selected = defaultModelService?.currentSelection?.()
        if (selected?.provider && selected?.model) return selected
        // Older hosts may lack the default-selection service. Use Main's
        // route as the common fallback for ALL roles, never a child Planner.
        return agent.session?.requestHeader?.()?.config ?? agent.options ?? null
      },
      logger,
    })
  }

  let disposeAgentCreated = null
  if (typeof ctx.on === 'function') {
    disposeAgentCreated = ctx.on('agent/created', ({ agent } = {}) => {
      attachRoleChildAgent(agent, { subagents, logger })
    })
  }

  if (!subagents) {
    logger?.warn?.('[vulfinder] subagents service unavailable; using the standalone model loop')
  }

  const httpManagedServices = new Set()
  const resolveExecution = async (taskState = null) => {
    let liveMain = null
    if (taskState?.mainSessionId && typeof agents?.get === 'function') {
      liveMain = agents.get(taskState.mainSessionId) ?? null
    }
    if (!liveMain && typeof agents?.list === 'function') {
      const all = agents.list() ?? []
      for (let i = all.length - 1; i >= 0; i -= 1) {
        const candidate = all[i]
        if (candidate?.session?.header?.origin !== 'subagent') {
          liveMain = candidate
          break
        }
      }
    }
    const runtime = liveMain ? makeRuntime(liveMain) : null
    if (runtime) {
      return { runtime, gateway: null, mainAgent: liveMain, trackService: (svc) => httpManagedServices.add(svc) }
    }
    if (!subagents) {
      return { runtime: null, gateway: await gatewayFactory(), mainAgent: liveMain, trackService: (svc) => httpManagedServices.add(svc) }
    }
    return null
  }

  let disposeTools = null
  let disposeHttp = null
  const mount = (toolsCtx) => {
    const tools = toolsCtx?.tools ?? ctx.tools
    if (!tools?.register) throw new Error('DSH tools service is unavailable')
    disposeTools = registerVulfinderTools({
      tools,
      gatewayFactory,
      makeRuntime,
      dir,
      logger,
    })
  }

  if (typeof ctx.inject === 'function') {
    ctx.inject(['tools'], mount)
    // The sidebar console reads this API on the same origin as the GUI. The
    // route is read-only for GETs and exposes task controls on POSTs.
    ctx.inject(['webServer'], (webCtx) => {
      const server = webCtx?.webServer
      if (!server?.register) return undefined
      disposeHttp = server.register({
        kind: 'prefix',
        path: '/vulfinder',
        handler: createVulfinderHttpHandler({
          dir,
          logger,
          presets: () => agentPresetsRegistry?.list?.(),
          models: listHostModels,
          resolveExecution,
        }),
      })
      return () => {
        disposeHttp?.()
        disposeHttp = null
      }
    })
  } else if (ctx.tools) {
    await mount(ctx)
  } else {
    throw new Error('DSH tools service is unavailable (no ctx.inject/ctx.tools)')
  }

  const dispose = async () => {
    disposeAgentCreated?.()
    disposeAgentCreated = null
    disposeHttp?.()
    disposeHttp = null
    for (const svc of [...httpManagedServices]) {
      await svc.close().catch(() => {})
    }
    httpManagedServices.clear()
    await disposeTools?.()
    disposeTools = null
  }
  if (typeof ctx.effect === 'function') ctx.effect(() => dispose)
  return dispose
}

export function isVulfinderConfig(value) {
  return isPlainObject(value)
}

function tool(name, description, parameters, execute, { timeoutMs = 10_000, signal = false } = {}) {
  return {
    name,
    description,
    parameters,
    timeoutMs,
    output: {
      schema: { type: 'object', additionalProperties: true },
      render(_args, value) {
        return [{ type: 'text', text: JSON.stringify(value ?? null, null, 2) }]
      },
    },
    async execute(args, exec) {
      return execute(isPlainObject(args) ? args : {}, exec ?? null)
    },
  }
}
