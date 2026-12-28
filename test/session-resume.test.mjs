import assert from 'node:assert/strict'
import { createServer } from 'node:http'
import { mkdir, mkdtemp, rm, writeFile } from 'node:fs/promises'
import os from 'node:os'
import path from 'node:path'
import test from 'node:test'
import { VulfinderService } from '../src/service.mjs'
import { DshSubagentRuntime } from '../src/subagent.mjs'
import { attachRoleChildAgent } from '../src/plugin.mjs'
import { createVulfinderHttpHandler } from '../src/http.mjs'
import { resolveService } from '../src/registry.mjs'
import { TaskStore } from '../src/store.mjs'

/**
 * Realistic persistent DSH host harness supporting:
 * - `subagents.startActivation` + `subagents.rootOf` (rejecting delegated agents that are not resident in SubagentManager)
 * - `agents.get` / `agents.list` / `agents.resume` backed by a durable `persistedSessions` map
 * - `agent/created` dynamic `roleBinding` (`attachRoleChildAgent`) on BOTH fresh start and `agents.resume`
 * - `agent.model.select` / `agent.model.current`
 */
function createPersistentDshHarness({ onTurn }) {
  const liveAgents = new Map()
  const residentSubagents = new Map()
  const persistedSessions = new Map()
  const startCalls = []
  const resumeCalls = []
  let seq = 0

  const mainAgent = {
    id: 'session-main-root',
    options: { provider: 'deepseek', model: 'deepseek-chat' },
    session: {
      id: 'session-main-root',
      header: { id: 'session-main-root' },
      requestHeader: () => ({ config: { provider: 'deepseek', model: 'deepseek-chat' } }),
    },
    ctx: { get: () => undefined },
    followup() {},
    cancel() {},
    async whenIdle() {},
  }
  liveAgents.set(mainAgent.id, mainAgent)

  function buildLiveAgent(sessionRecord, { agentOptions = {} } = {}) {
    const listeners = new Map()
    const roleTools = new Map()
    const turnController = new AbortController()
    let status = 'idle'
    let activityPromise = Promise.resolve()
    const inbox = {
      nextTurn: [],
      nextStep: [],
      clear() {
        this.nextTurn.length = 0
        this.nextStep.length = 0
      },
    }

    const emit = async (event, payload) => {
      const fns = [...(listeners.get(event) ?? [])]
      for (const fn of fns) await fn(payload)
    }

    const agent = {
      id: sessionRecord.id,
      options: { ...sessionRecord.options, ...agentOptions },
      get status() {
        return status
      },
      inbox,
      model: {
        current() {
          return sessionRecord.modelSelection ?? null
        },
        select(sel) {
          sessionRecord.modelSelection = { ...sel }
        },
      },
      session: {
        id: sessionRecord.id,
        header: sessionRecord.header,
        events: sessionRecord.events,
        get seq() {
          return sessionRecord.events.length
        },
      },
      ctx: {
        tools: {
          restrict() {
            roleTools.clear()
            return () => {}
          },
          register(def) {
            roleTools.set(def.name, def)
            return () => roleTools.delete(def.name)
          },
        },
        systemPrompt: {
          getSectionOrder() { return 0 },
          section() { return () => {} },
          getContextOrder() { return 0 },
          context() { return () => {} },
        },
        sessions: {
          async flush() {
            sessionRecord.flushedCount = (sessionRecord.flushedCount ?? 0) + 1
          },
        },
        get(serviceName) {
          if (serviceName === 'tools') return this.tools
          if (serviceName === 'systemPrompt') return this.systemPrompt
          if (serviceName === 'subagents') return subagents
          return undefined
        },
        on(event, fn) {
          if (!listeners.has(event)) listeners.set(event, new Set())
          listeners.get(event).add(fn)
          return () => listeners.get(event)?.delete(fn)
        },
      },
      roleTools,
      followup(msg) {
        inbox.nextTurn.push(msg)
        drive()
      },
      steer(msg) {
        inbox.nextStep.push(msg)
        if (status === 'idle') drive()
      },
      cancel() {
        inbox.clear()
        turnController.abort(Object.assign(new Error('cancelled'), { name: 'AbortError' }))
      },
      async whenIdle() {
        await activityPromise.catch(() => {})
      },
      _abortTurn(reason) {
        turnController.abort(reason ?? Object.assign(new Error('disposed'), { name: 'AbortError' }))
      },
    }

    function drive() {
      if (status === 'running') return
      status = 'running'
      activityPromise = (async () => {
        let lastText = ''
        try {
          while (!turnController.signal.aborted && (inbox.nextStep.length > 0 || inbox.nextTurn.length > 0)) {
            const msg = inbox.nextStep.shift() ?? inbox.nextTurn.shift()
            const promptText = msg?.content?.[0]?.text ?? ''
            sessionRecord.history.push({ role: 'user', text: promptText })
            sessionRecord.events.push({ seq: sessionRecord.events.length + 1, type: 'user/message', payload: { text: promptText } })

            await emit('agent/assistant-stream', { frame: { type: 'start' } })
            const turnOutcome = await onTurn({
              sessionId: sessionRecord.id,
              sessionRecord,
              prompt: promptText,
              history: [...sessionRecord.history],
              agent,
              roleTools,
              subagents,
              signal: turnController.signal,
            })
            if (turnController.signal.aborted) break
            if (turnOutcome && typeof turnOutcome === 'object' && turnOutcome.stopReason === 'error') {
              const diag = turnOutcome.diagnostic ?? 'simulated model error'
              await emit('agent/assistant-stream', { frame: { type: 'end', outcome: { kind: 'abandoned' } } })
              const endEvent = {
                seq: sessionRecord.events.length + 1,
                type: 'turn/end',
                data: { reason: { kind: 'error', message: diag } },
              }
              sessionRecord.events.push(endEvent)
              await emit('session/event', agent.session, endEvent)
              return { text: '', stopReason: 'error', diagnostic: diag }
            }
            lastText = typeof turnOutcome === 'string' ? turnOutcome : String(turnOutcome?.text ?? '')
            sessionRecord.history.push({ role: 'assistant', text: lastText })
            sessionRecord.events.push({
              seq: sessionRecord.events.length + 1,
              type: 'assistant/message',
              payload: { text: lastText },
            })
            await emit('agent/assistant-stream', { frame: { type: 'chunk', chunk: { text: lastText } } })
            await emit('agent/assistant-stream', { frame: { type: 'end', outcome: { kind: 'committed' } } })
            if (turnController.signal.aborted) break
            if (inbox.nextStep.length === 0 && inbox.nextTurn.length === 0) {
              await emit('agent/turn-stopping', { turn: sessionRecord.history.length, signal: turnController.signal })
            }
          }
          const endReason = turnController.signal.aborted ? { kind: 'aborted' } : { kind: 'completed' }
          const endEvent = { seq: sessionRecord.events.length + 1, type: 'turn/end', data: { reason: endReason } }
          sessionRecord.events.push(endEvent)
          await emit('session/event', agent.session, endEvent)
          return { text: lastText, stopReason: turnController.signal.aborted ? 'aborted' : 'completed' }
        } finally {
          status = 'idle'
        }
      })()
    }

    return {
      agent,
      getActivityResult: () => activityPromise,
    }
  }

  const agents = {
    get(id) {
      return liveAgents.get(id)
    },
    list() {
      return [...liveAgents.values()]
    },
    async resume({ resumeSessionId, agentOptions = {}, signal, setup }) {
      signal?.throwIfAborted?.()
      resumeCalls.push({ resumeSessionId, agentOptions })
      const record = persistedSessions.get(resumeSessionId)
      if (!record) {
        throw new Error(`SessionPersistenceNotFoundError: session "${resumeSessionId}" not found`)
      }
      if (liveAgents.has(resumeSessionId)) {
        throw new Error(`agent "${resumeSessionId}" is already registered`)
      }
      const { agent } = buildLiveAgent(record, { agentOptions })
      await setup?.(agent.ctx, agent)
      liveAgents.set(resumeSessionId, agent)
      attachRoleChildAgent(agent, { subagents })
      let disposed = false
      return {
        agent,
        async dispose() {
          if (disposed) return
          disposed = true
          agent._abortTurn()
          await agent.whenIdle()
          liveAgents.delete(resumeSessionId)
        },
      }
    },
  }

  const subagents = {
    rootOf(caller) {
      if (liveAgents.get(caller?.id) !== caller) {
        throw new Error('subagent tree access requires the exact live caller')
      }
      if (caller?.session?.header?.origin === 'subagent') {
        const root = residentSubagents.get(caller.id)
        if (!root || liveAgents.get(root.id) !== root) {
          throw new Error('agent has no active runtime owner')
        }
        return root
      }
      return caller
    },
    async startActivation(request) {
      request.signal?.throwIfAborted?.()
      const root = this.rootOf(request.parent)
      seq += 1
      const childId = request.childId ?? `session-sub-${seq}`
      startCalls.push({ childId, label: request.label, parentId: request.parent?.id, agentOptions: request.agentOptions })
      const record = {
        id: childId,
        label: request.label,
        header: {
          id: childId,
          origin: 'subagent',
          parentSession: request.parent?.id ?? null,
          ...(request.agentPreset ? { agentPreset: request.agentPreset } : {}),
        },
        options: { ...(request.agentOptions ?? {}) },
        modelSelection: request.agentOptions?.provider && request.agentOptions?.model
          ? { provider: request.agentOptions.provider, model: request.agentOptions.model }
          : null,
        history: [],
        events: [],
      }
      persistedSessions.set(childId, record)
      const { agent, getActivityResult } = buildLiveAgent(record, { agentOptions: request.agentOptions })
      liveAgents.set(childId, agent)
      residentSubagents.set(childId, root)
      attachRoleChildAgent(agent, { subagents })

      const onReqAbort = () => agent._abortTurn(request.signal.reason)
      request.signal?.addEventListener?.('abort', onReqAbort, { once: true })

      const resultPromise = (async () => {
        await new Promise((resolve) => setTimeout(resolve, 10))
        if (request.signal?.aborted) {
          residentSubagents.delete(childId)
          liveAgents.delete(childId)
          return { text: '', stopReason: 'aborted' }
        }
        agent.followup({
          id: `msg-init-${seq}`,
          role: 'user',
          content: request.prompt,
          source: { kind: 'user' },
        })
        const res = await getActivityResult()
        request.signal?.removeEventListener?.('abort', onReqAbort)
        residentSubagents.delete(childId)
        liveAgents.delete(childId)
        return res
      })()

      return {
        childId,
        name: request.label ?? childId,
        result: resultPromise,
        async dispose() {
          agent._abortTurn()
          await resultPromise.catch(() => {})
          residentSubagents.delete(childId)
          liveAgents.delete(childId)
        },
      }
    },
  }

  const makeRuntime = () => new DshSubagentRuntime({
    subagents,
    agents,
    parent: mainAgent,
    roleBinding: true,
    getDefaultModel: () => ({ provider: 'deepseek', model: 'deepseek-chat' }),
  })

  return {
    mainAgent,
    agents,
    subagents,
    persistedSessions,
    startCalls,
    resumeCalls,
    makeRuntime,
  }
}

test('pause -> resume directly reuses original Planner session and unfinished Worker sessions while skipping completed Workers', async (t) => {
  const dir = await mkdtemp(path.join(os.tmpdir(), 'vulfinder-resume-reuse-'))
  const repoDir = path.join(dir, 'repo')
  await mkdir(repoDir, { recursive: true })
  await writeFile(path.join(repoDir, 'routes.py'), 'def public_ping(): return "ok"\ndef upload_plugin(): pass\n')

  let service
  let releaseSlowWorker
  let slowWorkerBlockedOnce = false
  const workerPromptsBySession = new Map()
  const plannerPrompts = []

  const harness = createPersistentDshHarness({
    async onTurn({ sessionId, prompt, history, agent, roleTools, signal }) {
      const taskId = /TASK_ID: (\S+)/.exec(prompt)?.[1]
      const svc = resolveService(taskId)

      if (roleTools.has('add_intent')) {
        plannerPrompts.push({ sessionId, prompt, historyLen: history.length })
        const intents = Object.values(svc.store.state.intents)
        if (intents.length === 0) {
          await roleTools.get('update_notes').execute({
            task_id: taskId,
            notes: 'PLANNER_NOTE_ROUND_1',
          }, { agent })
          await roleTools.get('add_intent').execute({
            task_id: taskId,
            intents: [
              { summary: 'Fast public_ping check', priority: 9 },
              { summary: 'Deep upload_plugin trace', priority: 8 },
            ],
          }, { agent })
          return 'Round 1 dispatched fast and deep intents.'
        }
        const deepDone = intents.find((i) => i.summary === 'Deep upload_plugin trace' && i.status === 'done')
        const followup = intents.find((i) => i.summary === 'Follow-up RCE proof on upload_plugin')
        if (deepDone && !followup) {
          // Verify resumed Planner did NOT receive the giant initial system prompt again
          assert.doesNotMatch(prompt, /You are the Planner of dsh-vulfinder/, 'resumed Planner must reuse prior session context without resending system prompt')
          assert.ok(history.length >= 3, 'resumed Planner must retain its earlier turn history')
          // Spawn a brand-new Worker from the resumed Planner to verify resolveDelegationParent works with rootOf!
          await roleTools.get('add_intent').execute({
            task_id: taskId,
            intents: [{ summary: 'Follow-up RCE proof on upload_plugin', priority: 10 }],
          }, { agent })
          return 'Dispatched follow-up RCE proof.'
        }
        if (followup?.status === 'done') {
          const ev = Object.values(svc.store.state.evidence)[0]
          await roleTools.get('prove_goal').execute({
            task_id: taskId,
            goal_id: svc.store.state.goals[0].id,
            evidence_id: ev.id,
            reason: 'Completed seamlessly across pause and session-reused resume',
          }, { agent })
          return 'Goal proved.'
        }
        return 'Waiting for remaining work.'
      }

      // Worker role
      const intentId = /INTENT_ID: (\S+)/.exec(prompt)?.[1]
      const intent = svc.store.state.intents[intentId]
      const list = workerPromptsBySession.get(sessionId) ?? []
      list.push(prompt)
      workerPromptsBySession.set(sessionId, list)

      if (intent.summary === 'Fast public_ping check') {
        await roleTools.get('add_fact').execute({
          task_id: taskId,
          intent_id: intentId,
          category: 'attack_surface',
          summary: 'GET /ping is unauthenticated health check',
        }, { agent })
        await roleTools.get('finish').execute({
          task_id: taskId,
          intent_id: intentId,
          status: 'done',
          summary: 'Fast check finished before pause',
        }, { agent })
        return 'fast worker done'
      }

      if (intent.summary === 'Deep upload_plugin trace') {
        if (!slowWorkerBlockedOnce) {
          slowWorkerBlockedOnce = true
          await roleTools.get('read_task_file').execute({
            task_id: taskId,
            intent_id: intentId,
            path: 'routes.py',
          }, { agent })
          await roleTools.get('add_fact').execute({
            task_id: taskId,
            intent_id: intentId,
            category: 'candidate_sink',
            summary: 'PRE_PAUSE_FACT_UPLOAD_SINK',
          }, { agent })
          await new Promise((resolve) => {
            releaseSlowWorker = resolve
            if (signal.aborted) return resolve()
            signal.addEventListener('abort', resolve, { once: true })
          })
          return 'interrupted by pause'
        }
        // Resumed turn in the SAME Worker session!
        assert.match(prompt, /## Task resumed \(reusing existing Worker session\)/)
        assert.match(prompt, /PRE_PAUSE_FACT_UPLOAD_SINK/, 'resumed Worker prompt must list facts already committed before pause')
        assert.doesNotMatch(prompt, /You are the Worker of dsh-vulfinder/, 'resumed Worker must not resend full initial system prompt')
        assert.ok(history.length >= 2, 'resumed Worker session must retain pre-pause conversation history')
        await roleTools.get('finish').execute({
          task_id: taskId,
          intent_id: intentId,
          status: 'done',
          summary: 'Deep trace completed in reused Worker session',
        }, { agent })
        return 'resumed worker finished'
      }

      // Follow-up Worker spawned by the resumed Planner
      const ev = await roleTools.get('record_evidence').execute({
        task_id: taskId,
        intent_id: intentId,
        summary: 'RCE PoC evidence',
        content: { rce: true },
      }, { agent })
      assert.ok(ev.id)
      await roleTools.get('finish').execute({
        task_id: taskId,
        intent_id: intentId,
        status: 'done',
        summary: 'Confirmed RCE',
      }, { agent })
      return 'followup worker done'
    },
  })

  t.after(async () => {
    releaseSlowWorker?.()
    if (service) await service.close()
    await rm(dir, { recursive: true, force: true, maxRetries: 8, retryDelay: 50 })
  })

  service = await VulfinderService.start({
    dir,
    taskDir: repoDir,
    goal: 'Audit upload_plugin for pre-auth RCE',
    scope: ['127.0.0.1'],
    runtime: harness.makeRuntime(),
    mainAgent: harness.mainAgent,
    config: { maxWorkers: 2 },
  })

  // Wait until fast worker is done AND slow worker has recorded its pre-pause fact and is still running
  await service.store.waitFor((s) => {
    const intents = Object.values(s.intents)
    const fast = intents.find((i) => i.summary === 'Fast public_ping check')
    const slow = intents.find((i) => i.summary === 'Deep upload_plugin trace')
    return fast?.status === 'done'
      && slow?.status === 'running'
      && Boolean(slow?.workerSessionId)
      && Object.values(s.facts).some((f) => f.summary === 'PRE_PAUSE_FACT_UPLOAD_SINK')
  }, { timeoutMs: 5000 })

  const originalPlannerSessionId = service.store.state.plannerSessionId
  const fastIntent = Object.values(service.store.state.intents).find((i) => i.summary === 'Fast public_ping check')
  const slowIntent = Object.values(service.store.state.intents).find((i) => i.summary === 'Deep upload_plugin trace')
  const originalSlowWorkerSessionId = slowIntent.workerSessionId
  const fastSessionId = fastIntent.workerSessionId
  assert.ok(originalPlannerSessionId)
  assert.ok(originalSlowWorkerSessionId)

  const paused = await service.pause()
  assert.equal(paused.status, 'paused')
  assert.equal(service.store.state.plannerSessionId, originalPlannerSessionId)
  assert.equal(service.store.state.intents[slowIntent.id].status, 'pending')
  assert.equal(service.store.state.intents[slowIntent.id].workerSessionId, originalSlowWorkerSessionId)
  assert.equal(service.store.state.intents[fastIntent.id].status, 'done')

  await service.resume()
  await service.store.waitFor((s) => s.status === 'done', { timeoutMs: 6000 })
  await service.waitForIdle()

  // 1. Planner created only 1 session initially and reused it across pause/resume!
  const plannerStarts = harness.startCalls.filter((c) => c.label === 'vulfinder-planner')
  assert.equal(plannerStarts.length, 1, 'Planner must not create a new session on resume')
  assert.equal(service.store.state.plannerSessionId, originalPlannerSessionId)
  assert.ok(harness.resumeCalls.some((c) => c.resumeSessionId === originalPlannerSessionId), 'Planner session must be resumed via agents.resume')

  // 2. Unfinished slow Worker reused its exact original session!
  assert.ok(harness.resumeCalls.some((c) => c.resumeSessionId === originalSlowWorkerSessionId), 'Unfinished Worker must be resumed via agents.resume')
  assert.equal(workerPromptsBySession.get(originalSlowWorkerSessionId)?.length, 2, 'Slow Worker session received initial prompt + resume prompt')

  // 3. Already completed fast Worker was NEVER resumed or re-run!
  assert.equal(harness.resumeCalls.some((c) => c.resumeSessionId === fastSessionId), false, 'Completed Worker must never be re-run')
  assert.equal(workerPromptsBySession.get(fastSessionId)?.length, 1)

  // 4. Milestones record session reuse
  assert.ok(service.store.state.milestones.some((m) => m.name === 'agent_resumed'))
})

test('host crash / restart recovery projects stale running task as paused and HTTP /api/resume reuses persisted sessions and step budget', async (t) => {
  const dir = await mkdtemp(path.join(os.tmpdir(), 'vulfinder-crash-resume-'))
  const repoDir = path.join(dir, 'repo')
  await mkdir(repoDir, { recursive: true })
  await writeFile(path.join(repoDir, 'app.py'), 'line1\nline2\nline3\n')

  let crashedOnce = false
  let releaseBeforeCrash
  let sawWrapupOnResumedStep = false

  const harness = createPersistentDshHarness({
    async onTurn({ prompt, agent, roleTools, signal }) {
      const taskId = /TASK_ID: (\S+)/.exec(prompt)?.[1]
      const svc = resolveService(taskId)
      if (roleTools.has('add_intent')) {
        if (Object.keys(svc.store.state.intents).length === 0) {
          await roleTools.get('add_intent').execute({
            task_id: taskId,
            intents: [{ summary: 'Trace app.py across simulated host crash' }],
          }, { agent })
          return 'Dispatched intent before crash.'
        }
        const ev = Object.values(svc.store.state.evidence)[0]
        if (ev) {
          await roleTools.get('prove_goal').execute({
            task_id: taskId,
            goal_id: svc.store.state.goals[0].id,
            evidence_id: ev.id,
            reason: 'Recovered after host restart',
          }, { agent })
          return 'Proved after crash recovery.'
        }
        return 'Waiting.'
      }

      const intentId = /INTENT_ID: (\S+)/.exec(prompt)?.[1]
      if (!crashedOnce) {
        crashedOnce = true
        // Perform 3 exploration tool calls before "crash" (budget is 5)
        for (let i = 0; i < 3; i += 1) {
          await roleTools.get('read_task_file').execute({
            task_id: taskId,
            intent_id: intentId,
            path: 'app.py',
          }, { agent })
        }
        await new Promise((resolve) => {
          releaseBeforeCrash = resolve
          if (signal.aborted) return resolve()
          signal.addEventListener('abort', resolve, { once: true })
        })
        return 'aborted'
      }

      // After crash & HTTP /api/resume: verify step budget continued from 3/5!
      assert.match(prompt, /Exploration step budget: 3\/5 tool calls used \(2 exploration calls remaining/)
      await roleTools.get('read_task_file').execute({ task_id: taskId, intent_id: intentId, path: 'app.py' }, { agent })
      const fifth = await roleTools.get('read_task_file').execute({ task_id: taskId, intent_id: intentId, path: 'app.py' }, { agent })
      if (fifth?._wrapup_required) sawWrapupOnResumedStep = true
      await roleTools.get('record_evidence').execute({
        task_id: taskId,
        intent_id: intentId,
        summary: 'Post-crash salvaged proof',
        content: { ok: true },
      }, { agent })
      await roleTools.get('finish').execute({
        task_id: taskId,
        intent_id: intentId,
        status: 'done',
        summary: 'Finished after crash recovery',
      }, { agent })
      return 'done'
    },
  })

  const managed = []
  const server = createServer(createVulfinderHttpHandler({
    dir,
    resolveExecution: async () => ({
      runtime: harness.makeRuntime(),
      gateway: null,
      mainAgent: harness.mainAgent,
      trackService: (svc) => managed.push(svc),
    }),
  }))
  await new Promise((resolve) => server.listen(0, '127.0.0.1', resolve))
  const baseUrl = `http://127.0.0.1:${server.address().port}/vulfinder/api`

  let firstService = await VulfinderService.start({
    dir,
    taskDir: repoDir,
    goal: 'Survive host crash and resume via Console API',
    scope: ['127.0.0.1'],
    runtimePolicy: { maxWorkerExploreSteps: 5, workerWrapupGraceSeconds: 30, coldDebounceRounds: 3 },
    runtime: harness.makeRuntime(),
    mainAgent: harness.mainAgent,
  })

  t.after(async () => {
    releaseBeforeCrash?.()
    if (firstService) await firstService.close().catch(() => {})
    for (const svc of managed) await svc.close().catch(() => {})
    await new Promise((resolve) => { server.closeAllConnections(); server.close(resolve) })
    await rm(dir, { recursive: true, force: true, maxRetries: 8, retryDelay: 50 })
  })

  await firstService.store.waitFor((s) => {
    const intent = Object.values(s.intents)[0]
    return s.plannerSessionMeta?.parked === true
      && intent?.status === 'running'
      && Boolean(intent?.workerSessionId)
      && (s.stats?.workerToolCalls?.[intent.id] ?? 0) === 3
  }, { timeoutMs: 5000 })

  const taskId = firstService.store.taskId
  const savedPlannerId = firstService.store.state.plannerSessionId
  const savedIntent = Object.values(firstService.store.state.intents)[0]
  const savedWorkerId = savedIntent.workerSessionId

  // Close firstService cleanly to stop in-memory fibers, then overwrite disk state to simulate an ungraceful process crash!
  await firstService.close()
  firstService = null
  const crashStore = await new TaskStore(dir, taskId).open()
  await crashStore.patchTask({
    status: 'running',
    reason: null,
    owner: { pid: 999_999_999, instanceId: 'crashed-process', token: 'dead-lease', startedAt: new Date().toISOString() },
  })
  await crashStore.append({
    type: 'intent_patch',
    payload: { id: savedIntent.id, patch: { status: 'running' } },
  })
  await crashStore.close()

  // Read-only GET /api/tasks and /api/state immediately project the dead-owner running task as paused!
  const tasksJson = await (await fetch(`${baseUrl}/tasks`)).json()
  assert.equal(tasksJson.tasks[0].status, 'paused')
  assert.equal(tasksJson.tasks[0].reason, 'recovered_stale_owner')

  const stateJson = await (await fetch(`${baseUrl}/state?taskId=${taskId}`)).json()
  assert.equal(stateJson.status, 'paused')
  assert.equal(stateJson.intents[0].status, 'pending')
  assert.equal(stateJson.intents[0].workerSessionId, savedWorkerId)
  assert.equal(stateJson.plannerSessionId, savedPlannerId)

  // Now click "恢复" via POST /vulfinder/api/resume!
  const resumeRes = await fetch(`${baseUrl}/resume`, {
    method: 'POST',
    headers: { 'content-type': 'application/json' },
    body: JSON.stringify({ taskId }),
  })
  assert.equal(resumeRes.status, 200)
  assert.equal((await resumeRes.json()).status, 'running')

  const resumedService = resolveService(taskId)
  await resumedService.store.waitFor((s) => s.status === 'done', { timeoutMs: 6000 })
  await resumedService.waitForIdle()

  assert.equal(sawWrapupOnResumedStep, true, 'cumulative 3 + 2 = 5 tool calls across crash recovery must trigger 5-step wrap-up')
  assert.ok(harness.resumeCalls.some((c) => c.resumeSessionId === savedWorkerId))
  assert.ok(harness.resumeCalls.some((c) => c.resumeSessionId === savedPlannerId))
})

test('mid-turn Round 1 error + model switch, cancel -> resume unfinished Workers, and missing session log graceful fallback', async (t) => {
  const dir = await mkdtemp(path.join(os.tmpdir(), 'vulfinder-cancel-and-fallback-'))
  let failPlannerFirstTurn = true
  let blockWorkerOnce = true
  let workerEnteredOnce = false
  let releaseWorker

  const harness = createPersistentDshHarness({
    async onTurn({ prompt, agent, roleTools, signal }) {
      const taskId = /TASK_ID: (\S+)/.exec(prompt)?.[1]
      const svc = resolveService(taskId)
      if (roleTools.has('add_intent')) {
        if (failPlannerFirstTurn) {
          failPlannerFirstTurn = false
          await roleTools.get('update_notes').execute({ task_id: taskId, notes: 'SAVED_BEFORE_ROUND1_CRASH' }, { agent })
          return { stopReason: 'error', diagnostic: 'upstream 503 during Planner round 1' }
        }
        if (Object.keys(svc.store.state.intents).length === 0) {
          assert.match(prompt, /Your previous planning turn was interrupted/)
          await roleTools.get('add_intent').execute({
            task_id: taskId,
            intents: [{ summary: 'Intent surviving cancel and missing-log fallback' }],
          }, { agent })
          return 'Added intent on resumed Round 1.'
        }
        const ev = Object.values(svc.store.state.evidence)[0]
        if (ev) {
          await roleTools.get('prove_goal').execute({
            task_id: taskId,
            goal_id: svc.store.state.goals[0].id,
            evidence_id: ev.id,
            reason: 'Completed after cancel->resume and missing-log fallback',
          }, { agent })
          return 'Goal proved.'
        }
        return 'Waiting.'
      }

      const intentId = /INTENT_ID: (\S+)/.exec(prompt)?.[1]
      if (blockWorkerOnce) {
        blockWorkerOnce = false
        workerEnteredOnce = true
        await new Promise((resolve) => {
          releaseWorker = resolve
          if (signal.aborted) return resolve()
          signal.addEventListener('abort', resolve, { once: true })
        })
        return 'cancelled'
      }
      // On resume after we deleted the Worker's persisted session log, fallback must supply full workerAgentPrompt!
      assert.match(prompt, /You are the Worker of dsh-vulfinder/, 'missing persisted Worker session must gracefully fall back to full initial prompt')
      await roleTools.get('record_evidence').execute({
        task_id: taskId,
        intent_id: intentId,
        summary: 'Fallback worker evidence',
        content: { ok: true },
      }, { agent })
      await roleTools.get('finish').execute({
        task_id: taskId,
        intent_id: intentId,
        status: 'done',
        summary: 'Fallback worker completed',
      }, { agent })
      return 'done'
    },
  })

  let service = await VulfinderService.start({
    dir,
    goal: 'Test mid-turn Planner error, model switch, cancel->resume, and fallback',
    scope: ['127.0.0.1'],
    runtime: harness.makeRuntime(),
    mainAgent: harness.mainAgent,
  })
  t.after(async () => {
    releaseWorker?.()
    if (service) await service.close()
    await rm(dir, { recursive: true, force: true, maxRetries: 8, retryDelay: 50 })
  })

  // 1. Planner fails mid-Round-1 -> plannerSessionId MUST still be persisted!
  await service.store.waitFor((s) => s.status === 'paused_error', { timeoutMs: 4000 })
  await service.waitForIdle()
  const round1PlannerId = service.store.state.plannerSessionId
  assert.ok(round1PlannerId, 'plannerSessionId must be persisted immediately even when Round 1 errors mid-turn')
  assert.equal(service.store.state.plannerSessionMeta?.parked, false)

  // Switch Planner model while paused -> resume must STILL reuse round1PlannerId and update its model selection!
  await service.setRoleModels({ planner: 'openai/gpt-5.4' })
  await service.resume()

  // 2. Wait until Worker is actively executing inside onTurn, then cancel the task!
  await service.store.waitFor((s) => Object.values(s.intents).some((i) => i.status === 'running' && i.workerSessionId), { timeoutMs: 4000 })
  for (let i = 0; i < 100 && !workerEnteredOnce; i += 1) {
    await new Promise((resolve) => setTimeout(resolve, 10))
  }
  assert.equal(workerEnteredOnce, true)
  assert.deepEqual(harness.persistedSessions.get(round1PlannerId)?.modelSelection, {
    provider: 'openai',
    model: 'gpt-5.4',
  })
  const intent = Object.values(service.store.state.intents)[0]
  const cancelledWorkerId = intent.workerSessionId

  await service.cancel()
  assert.equal(service.store.state.status, 'cancelled')
  assert.equal(service.store.state.intents[intent.id].status, 'cancelled')
  assert.equal(service.store.state.intents[intent.id].workerSessionId, cancelledWorkerId)

  // Delete ONLY the Worker's session file to test graceful fallback when a persisted session is purged,
  // while keeping Planner's session file to verify Planner still reuses round1PlannerId after cancel!
  harness.persistedSessions.delete(cancelledWorkerId)

  await service.resume()
  await service.store.waitFor((s) => s.status === 'done', { timeoutMs: 6000 })
  await service.waitForIdle()

  assert.equal(service.store.state.plannerSessionId, round1PlannerId, 'Planner session reused across mid-turn error AND cancel->resume')
  assert.notEqual(service.store.state.intents[intent.id].workerSessionId, cancelledWorkerId, 'Purged Worker session gracefully fell back to a fresh session ID')
  assert.equal(service.store.state.intents[intent.id].status, 'done')
})
