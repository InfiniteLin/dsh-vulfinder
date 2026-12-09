import assert from 'node:assert/strict'
import { mkdtemp, rm } from 'node:fs/promises'
import os from 'node:os'
import path from 'node:path'
import test from 'node:test'
import { VulfinderService } from '../src/service.mjs'
import { DshSubagentRuntime } from '../src/subagent.mjs'
import { ToolRuntime } from '../src/tools/runtime.mjs'
import { resolveService } from '../src/registry.mjs'
import { TaskStore } from '../src/store.mjs'
import { addIntent, patchIntent, addFact } from '../src/graph.mjs'
import { capturePlannerWatermark, plannerDeltaPrompt, plannerAgentPrompt } from '../src/planner.mjs'

test('unchanged state never sends an update; default persistent session survives more than twelve actual events', async t => {
  const dir = await mkdtemp(path.join(os.tmpdir(), 'vulfinder-no-empty-updates-'))
  const store = await TaskStore.create(dir, { taskId: 'task-no-empty', goal: 'LONG_GOAL_MARKER must only be sent initially' })
  const sent = []
  let opened = 0
  const runtime = {
    async run() {}, async disposeAll() {},
    async openSession() {
      opened++
      return { childId: 'fixture-planner', reusable: true, closed: false, firstRound: { text: 'initial' },
        async send(prompt) { sent.push(prompt); return { text: 'processed event' } },
        async close() { this.closed = true; this.reusable = false },
      }
    },
  }
  const service = new VulfinderService({ store, runtime })
  t.after(async () => { await service.close(); await rm(dir, { recursive: true, force: true }) })
  const args = { buildInitialPrompt: () => plannerAgentPrompt(store.state),
    buildDeltaPrompt: (watermark, meta) => plannerDeltaPrompt(store.state, watermark, meta),
    captureWatermark: () => capturePlannerWatermark(store.state) }
  await service.runPlannerSessionRound(args)
  for (let i = 0; i < 5; i++) assert.equal((await service.runPlannerSessionRound(args)).skipped, true)
  assert.equal(sent.length, 0)
  assert.equal(service.plannerSession.rounds, 1)
  for (let i = 0; i < 15; i++) {
    await service.hint(`new hint ${i}`)
    await service.runPlannerSessionRound(args)
    assert.equal((await service.runPlannerSessionRound(args)).skipped, true)
  }
  assert.equal(opened, 1)
  assert.equal(sent.length, 15)
  assert.ok(sent.every(prompt => !prompt.includes('LONG_GOAL_MARKER')))
  assert.ok(sent.every(prompt => !prompt.includes('Continue planning in this same session')))
})

test('results and hints arriving while Planner is thinking are delivered on its next round', async t => {
  const dir = await mkdtemp(path.join(os.tmpdir(), 'vulfinder-inference-events-'))
  let service
  t.after(async () => { if (service) await service.close(); await rm(dir, { recursive: true, force: true }) })
  const host = createDshHostHarness({
    async onStep({ preset, prompt, agent, subagents }) {
      const taskId = /TASK_ID: (\S+)/.exec(prompt)?.[1]
      const svc = resolveService(taskId)
      if (preset === 'vulfinder-planner') {
        const tools = new ToolRuntime({ store: svc.store, service: svc, role: 'planner' })
        if (prompt.includes('## Current graph snapshot')) {
          const added = await tools.execute('add_intent', { intents: [{ summary: 'Complete during initial Planner inference' }] })
          await svc.enqueueWorker({ intentId: added.intents[0].id, parent: agent, subagents })
          await svc.store.waitFor(s => Object.values(s.intents).some(i => i.status === 'done'), { timeoutMs: 2000 })
          await svc.hint('HINT_DURING_INFERENCE')
          return 'The Worker has already returned.'
        }
        assert.match(prompt, /RESULT_DURING_INFERENCE/)
        assert.match(prompt, /FACT_DURING_INFERENCE/)
        assert.match(prompt, /HINT_DURING_INFERENCE/)
        assert.doesNotMatch(prompt, /TASK_GOAL_NOT_REPEATED/)
        const evidence = Object.values(svc.store.state.evidence)[0]
        await tools.execute('prove_goal', { goal_id: svc.store.state.goals[0].id, evidence_id: evidence.id, reason: 'Delivered actual result' })
        return 'Goal proved.'
      }
      const intentId = /INTENT_ID: (\S+)/.exec(prompt)?.[1]
      const tools = new ToolRuntime({ store: svc.store, service: svc, role: 'worker', intentId })
      await tools.execute('record_evidence', { summary: 'Actual output', content: { ok: true } })
      await tools.execute('add_fact', { summary: 'FACT_DURING_INFERENCE' })
      await tools.execute('finish', { status: 'done', summary: 'RESULT_DURING_INFERENCE' })
      return 'Worker done'
    },
  })
  const runtime = new DshSubagentRuntime({ subagents: host.subagents, agents: host.agents, parent: { id: 'main' },
    presets: { planner: 'vulfinder-planner', worker: 'vulfinder-worker' } })
  service = await VulfinderService.start({ dir, goal: 'TASK_GOAL_NOT_REPEATED', runtime, config: { maxSeconds: 10 } })
  await service.store.waitFor(s => s.status === 'done', { timeoutMs: 3000 })
  await service.waitForIdle()
  assert.equal(service.store.state.stats.plannerRounds, 2)
  assert.equal(host.activations.filter(a => a.request.agentPreset === 'vulfinder-planner').length, 1)
})

test('delivery watermark preserves updates arriving during later inference and does not drop batches over twenty facts', async t => {
  const dir = await mkdtemp(path.join(os.tmpdir(), 'vulfinder-watermark-'))
  const store = await TaskStore.create(dir, { taskId: 'task-watermark', goal: 'Read all observed facts' })
  let service
  const sent = []
  const runtime = { async run() {}, async disposeAll() {}, async openSession() {
    return { childId: 'watermark-planner', reusable: true, closed: false, firstRound: {}, async close() {},
      async send(prompt) {
        sent.push(prompt)
        if (sent.length === 1) {
          for (let i = 0; i < 25; i++) await addFact(store, { summary: `FACT_BATCH_${i}` })
          await service.hint('HINT_DURING_SECOND_ROUND')
        }
        return {}
      } }
  } }
  service = new VulfinderService({ store, runtime })
  t.after(async () => { await service.close(); await rm(dir, { recursive: true, force: true }) })
  const args = { buildInitialPrompt: () => plannerAgentPrompt(store.state),
    buildDeltaPrompt: (watermark, meta) => plannerDeltaPrompt(store.state, watermark, meta),
    captureWatermark: () => capturePlannerWatermark(store.state) }
  await service.runPlannerSessionRound(args)
  await service.hint('WAKE_SECOND_ROUND')
  await service.runPlannerSessionRound(args)
  await service.runPlannerSessionRound(args)
  assert.equal(sent.length, 2)
  for (let i = 0; i < 25; i++) assert.ok(sent[1].includes(`FACT_BATCH_${i}"`))
  assert.match(sent[1], /HINT_DURING_SECOND_ROUND/)
  assert.doesNotMatch(sent[1], /WAKE_SECOND_ROUND/)
  assert.equal((await service.runPlannerSessionRound(args)).skipped, true)
})

test('orphaned running intents pause once instead of repeatedly waking Planner', async t => {
  const dir = await mkdtemp(path.join(os.tmpdir(), 'vulfinder-orphaned-worker-'))
  let rounds = 0
  const runtime = { async disposeAll() {}, async run({ prompt }) {
    rounds++
    const svc = resolveService(/TASK_ID: (\S+)/.exec(prompt)[1])
    const { intent } = await addIntent(svc.store, { summary: 'Ghost worker without a tracked job' })
    await patchIntent(svc.store, intent.id, { status: 'running' })
    return { text: 'Waiting for the ghost worker' }
  } }
  const service = await VulfinderService.start({ dir, goal: 'Detect inconsistent dispatch', runtime })
  t.after(async () => { await service.close(); await rm(dir, { recursive: true, force: true }) })
  await service.store.waitFor(s => s.status === 'paused_error', { timeoutMs: 2000 })
  await service.waitForIdle()
  assert.equal(rounds, 1)
  assert.match(service.store.state.reason, /running intents have no active Workers/)
  assert.equal(service.store.state.stats.plannerRounds, 1)
})

test('Worker prompt startup failure is recorded, releases its slot and never remains running', async t => {
  const dir = await mkdtemp(path.join(os.tmpdir(), 'vulfinder-worker-start-fail-'))
  const store = await TaskStore.create(dir, { taskId: 'task-start-fail', goal: 'Settle all startup failures' })
  let activations = 0
  const service = new VulfinderService({ store, runtime: { async run() {}, async disposeAll() {} } })
  t.after(async () => { await service.close(); await rm(dir, { recursive: true, force: true }) })
  const { intent } = await addIntent(store, { summary: 'Fail before creating the child agent' })
  // Deterministically trigger an exception during workerContext construction.
  await patchIntent(store, intent.id, { parentIds: {} })
  await service.enqueueWorker({ intentId: intent.id, parent: {}, subagents: { startActivation() { activations++; throw new Error('must not run') } } })
  await service.waitForWorkerDrain()
  assert.equal(activations, 0)
  assert.equal(store.state.intents[intent.id].status, 'failed')
  assert.match(store.state.intents[intent.id].result, /worker startup\/execution failed/)
  assert.equal(service.workerJobs.size, 0)
  assert.equal(service.workerQueue.length, 0)
})

test('Planner stays parked during Worker tool calls and wakes only for a hint or completion', async t => {
  const dir = await mkdtemp(path.join(os.tmpdir(), 'vulfinder-parked-planner-'))
  let service, releaseWorker
  const workerGate = new Promise(resolve => { releaseWorker = resolve })
  let plannerCalls = 0
  t.after(async () => { releaseWorker(); if (service) await service.close(); await rm(dir, { recursive: true, force: true }) })
  const host = createDshHostHarness({ async onStep({ preset, prompt }) {
    const svc = resolveService(/TASK_ID: (\S+)/.exec(prompt)[1])
    if (preset === 'vulfinder-planner') {
      plannerCalls++
      const tools = new ToolRuntime({ store: svc.store, service: svc, role: 'planner' })
      if (plannerCalls === 1) {
        await tools.execute('add_intent', { intents: [{ summary: 'Do several tools then wait for completion' }] })
        return 'Dispatched work'
      }
      if (plannerCalls === 2) {
        assert.match(prompt, /USER_REQUESTS_STRICTER_CHECK/)
        assert.doesNotMatch(prompt, /GOAL_ONLY_AT_START/)
        return 'The Worker is still working'
      }
      assert.match(prompt, /WORKER_FINISHED/)
      await tools.execute('prove_goal', { goal_id: svc.store.state.goals[0].id,
        evidence_id: Object.values(svc.store.state.evidence)[0].id, reason: 'New completion event received' })
      return 'Goal proved'
    }
    const intentId = /INTENT_ID: (\S+)/.exec(prompt)[1]
    const tools = new ToolRuntime({ store: svc.store, service: svc, role: 'worker', intentId })
    await tools.execute('record_evidence', { summary: 'Worker is doing real work', content: { ok: true } })
    await tools.execute('add_fact', { summary: 'Partial observed fact' })
    await workerGate
    await tools.execute('finish', { status: 'done', summary: 'WORKER_FINISHED' })
    return 'done'
  } })
  const runtime = new DshSubagentRuntime({ subagents: host.subagents, agents: host.agents, parent: { id: 'main' },
    presets: { planner: 'vulfinder-planner', worker: 'vulfinder-worker' } })
  service = await VulfinderService.start({ dir, goal: 'GOAL_ONLY_AT_START', runtime, config: { maxSeconds: 10 } })
  await service.store.waitFor(s => s.stats.plannerRounds === 1 && Object.keys(s.facts).length === 1, { timeoutMs: 2000 })
  await new Promise(resolve => setTimeout(resolve, 150))
  assert.equal(plannerCalls, 1)
  assert.equal(service.store.state.stats.plannerRounds, 1)
  await service.hint('USER_REQUESTS_STRICTER_CHECK')
  await service.store.waitFor(s => s.stats.plannerRounds === 2, { timeoutMs: 2000 })
  await new Promise(resolve => setTimeout(resolve, 150))
  assert.equal(plannerCalls, 2)
  releaseWorker()
  await service.store.waitFor(s => s.status === 'done', { timeoutMs: 2000 })
  await service.waitForIdle()
  assert.equal(plannerCalls, 3)
})

/**
 * Simulates DSH's real `SubagentManager` + `AgentLoop` (`agent/turn-stopping`
 * + `steer()`) so we test the exact persistent Planner session protocol.
 */
function createDshHostHarness({ onStep }) {
  const agents = new Map()
  const activations = []
  let seq = 0

  const subagents = {
    async startActivation(request) {
      seq += 1
      const childId = `session-child-${seq}`
      const listeners = new Map()
      const inbox = []
      const turnController = new AbortController()
      let stepIndex = 0
      const receivedPrompts = []

      const emit = async (event, payload) => {
        const list = [...(listeners.get(event) ?? [])]
        for (const fn of list) await fn(payload)
      }

      const agent = {
        id: childId,
        ctx: {
          on(event, fn) {
            if (!listeners.has(event)) listeners.set(event, new Set())
            listeners.get(event).add(fn)
            return () => listeners.get(event)?.delete(fn)
          },
        },
        steer(message) {
          inbox.push(message)
        },
        cancel() {
          turnController.abort(Object.assign(new Error('cancelled'), { name: 'AbortError' }))
        },
        async whenIdle() {
          await resultPromise.catch(() => {})
        },
      }
      agents.set(childId, agent)

      const onOuterAbort = () => turnController.abort(request.signal.reason)
      request.signal?.addEventListener?.('abort', onOuterAbort, { once: true })

      const runLoop = async () => {
        // Yield once so openSession attaches `agent/turn-stopping` before step 1 finishes
        // (matching real DSH where LLM inference is async after startActivation resolves).
        await new Promise((resolve) => setTimeout(resolve, 10))
        let currentPrompt = request.prompt?.[0]?.text ?? ''
        let lastOutput = ''
        while (!turnController.signal.aborted) {
          stepIndex += 1
          receivedPrompts.push(currentPrompt)
          await emit('agent/assistant-stream', { frame: { type: 'start' } })
          const text = await onStep({
            childId,
            preset: request.agentPreset,
            step: stepIndex,
            prompt: currentPrompt,
            agent,
            subagents,
            signal: turnController.signal,
          })
          lastOutput = String(text ?? '')
          await emit('agent/assistant-stream', { frame: { type: 'chunk', chunk: { text: lastOutput } } })
          await emit('agent/assistant-stream', { frame: { type: 'end' } })
          if (turnController.signal.aborted) break
          if (inbox.length === 0) {
            await emit('agent/turn-stopping', { turn: 1, signal: turnController.signal })
          }
          if (turnController.signal.aborted || inbox.length === 0) break
          const next = inbox.shift()
          currentPrompt = next?.content?.[0]?.text ?? ''
        }
        agents.delete(childId)
        request.signal?.removeEventListener?.('abort', onOuterAbort)
        return { text: lastOutput, stopReason: turnController.signal.aborted ? 'aborted' : 'completed' }
      }

      const resultPromise = runLoop()
      activations.push({ childId, request, receivedPrompts, resultPromise })
      return {
        childId,
        name: request.label,
        result: resultPromise,
        async dispose() {
          turnController.abort(Object.assign(new Error('disposed'), { name: 'AbortError' }))
          await resultPromise.catch(() => {})
        },
      }
    },
  }

  return { agents, subagents, activations }
}

test('Planner reuses a single persistent DSH session with compact incremental delta prompts across rounds', async (t) => {
  const dir = await mkdtemp(path.join(os.tmpdir(), 'vulfinder-persistent-planner-'))
  let service
  t.after(async () => {
    if (service) await service.close()
    await rm(dir, { recursive: true, force: true, maxRetries: 8, retryDelay: 50 })
  })

  const host = createDshHostHarness({
    async onStep({ preset, step, prompt }) {
      const taskId = /TASK_ID: (\S+)/.exec(prompt)?.[1]
      const svc = resolveService(taskId)
      if (preset === 'vulfinder-planner') {
        const tools = new ToolRuntime({ store: svc.store, service: svc, role: 'planner' })
        if (step === 1) {
          assert.match(prompt, /## Current graph/, 'round 1 must receive full initial graph')
          await tools.execute('update_notes', { notes: 'Track auth bypass chain.' })
          await tools.execute('add_intent', { intents: [{ summary: 'Probe /api/profile', priority: 9 }] })
          return 'Dispatched /api/profile probe.'
        }
        if (step === 2) {
          assert.match(prompt, /## Incremental update \(session round 2\)/, 'round 2 must receive compact incremental delta')
          assert.doesNotMatch(prompt, /## Current graph/, 'reused session must not resend full graph')
          assert.match(prompt, /Profile endpoint leaked internal role/, 'delta must carry settled Worker result')
          await tools.execute('add_intent', { intents: [{ summary: 'Confirm role escalation', priority: 10 }] })
          return 'Dispatched escalation confirmation.'
        }
        assert.match(prompt, /## Incremental update \(session round 3\)/)
        const evidence = Object.values(svc.store.state.evidence)[0]
        await tools.execute('prove_goal', {
          goal_id: svc.store.state.goals[0].id,
          evidence_id: evidence.id,
          reason: 'Confirmed in single reused Planner session',
        })
        return 'Goal proved.'
      }
      if (preset === 'vulfinder-worker') {
        const intentId = /INTENT_ID: (\S+)/.exec(prompt)?.[1]
        const intent = svc.store.state.intents[intentId]
        const tools = new ToolRuntime({ store: svc.store, service: svc, role: 'worker', intentId })
        if (intent.summary === 'Probe /api/profile') {
          await tools.execute('add_fact', { summary: 'Profile exposes internal role field' })
          await tools.execute('finish', { status: 'done', summary: 'Profile endpoint leaked internal role' })
        } else {
          await tools.execute('record_evidence', { summary: 'Escalation PoC', content: { escalated: true } })
          await tools.execute('finish', { status: 'done', summary: 'Confirmed escalation with evidence' })
        }
        return 'worker done'
      }
      return ''
    },
  })

  const runtime = new DshSubagentRuntime({
    subagents: host.subagents,
    parent: { id: 'main-agent' },
    agents: host.agents,
    presets: { planner: 'vulfinder-planner', worker: 'vulfinder-worker', verifier: 'vulfinder-verifier' },
  })
  service = await VulfinderService.start({
    dir,
    goal: 'Test single persistent Planner session',
    scope: ['127.0.0.1'],
    runtime,
    config: { maxWorkers: 2, maxPlannerRounds: 6, maxPlannerRoundsPerSession: 12, maxSeconds: 20 },
  })

  await service.store.waitFor((state) => state.status === 'done', { timeoutMs: 5000 })
  await service.waitForIdle()
  const plannerActivations = host.activations.filter((a) => a.request.agentPreset === 'vulfinder-planner')
  assert.equal(plannerActivations.length, 1, 'all 3 Planner rounds must reuse exactly 1 DSH subagent activation')
  assert.equal(plannerActivations[0].receivedPrompts.length, 3)
  assert.equal(service.store.state.plannerSessionId, plannerActivations[0].childId)
  assert.equal(service.store.state.stats.plannerRounds, 3)
  assert.equal(service.plannerSession, null, 'persistent Planner session must close cleanly on task completion')
})

test('Planner automatically rotates to a fresh session after maxPlannerRoundsPerSession without losing working memory', async (t) => {
  const dir = await mkdtemp(path.join(os.tmpdir(), 'vulfinder-rotate-planner-'))
  let service
  t.after(async () => {
    if (service) await service.close()
    await rm(dir, { recursive: true, force: true, maxRetries: 8, retryDelay: 50 })
  })

  let totalPlannerRounds = 0
  const host = createDshHostHarness({
    async onStep({ preset, prompt }) {
      const taskId = /TASK_ID: (\S+)/.exec(prompt)?.[1]
      const svc = resolveService(taskId)
      if (preset === 'vulfinder-planner') {
        totalPlannerRounds += 1
        const tools = new ToolRuntime({ store: svc.store, service: svc, role: 'planner' })
        if (totalPlannerRounds === 1) {
          await tools.execute('update_notes', { notes: 'CRITICAL_MEMORY_NOTE_42' })
          await tools.execute('add_intent', { intents: [{ summary: 'Step 1 check' }] })
          return 'Round 1 done.'
        }
        if (totalPlannerRounds === 2) {
          assert.match(prompt, /## Incremental update \(session round 2\)/)
          await tools.execute('add_intent', { intents: [{ summary: 'Step 2 check' }] })
          return 'Round 2 done.'
        }
        // Round 3 must have rotated into a brand-new session carrying the full graph + persisted notes!
        assert.match(prompt, /## Current graph/, 'rotated session must receive fresh full context')
        assert.match(prompt, /CRITICAL_MEMORY_NOTE_42/, 'rotated session must retain plannerNotes')
        const evidence = Object.values(svc.store.state.evidence)[0]
        await tools.execute('prove_goal', {
          goal_id: svc.store.state.goals[0].id,
          evidence_id: evidence.id,
          reason: 'Proved after clean session rotation',
        })
        return 'Round 3 proved goal.'
      }
      const intentId = /INTENT_ID: (\S+)/.exec(prompt)?.[1]
      const tools = new ToolRuntime({ store: svc.store, service: svc, role: 'worker', intentId })
      await tools.execute('record_evidence', { summary: 'step evidence', content: { ok: true } })
      await tools.execute('finish', { status: 'done', summary: 'completed step' })
      return 'worker done'
    },
  })

  const runtime = new DshSubagentRuntime({
    subagents: host.subagents,
    parent: { id: 'main-agent' },
    agents: host.agents,
    presets: { planner: 'vulfinder-planner', worker: 'vulfinder-worker' },
  })
  service = await VulfinderService.start({
    dir,
    goal: 'Test Planner session rotation',
    scope: ['127.0.0.1'],
    runtime,
    config: { maxWorkers: 1, maxPlannerRounds: 6, maxPlannerRoundsPerSession: 2, maxSeconds: 20 },
  })

  await service.store.waitFor((state) => state.status === 'done', { timeoutMs: 5000 })
  await service.waitForIdle()
  const plannerActivations = host.activations.filter((a) => a.request.agentPreset === 'vulfinder-planner')
  assert.equal(plannerActivations.length, 2, 'must rotate into a 2nd session after 2 rounds')
  assert.equal(plannerActivations[0].receivedPrompts.length, 2)
  assert.equal(plannerActivations[1].receivedPrompts.length, 1)
})

test('pause cleanly closes a parked persistent Planner session without deadlock and resume cold-starts cleanly', async (t) => {
  const dir = await mkdtemp(path.join(os.tmpdir(), 'vulfinder-pause-persistent-'))
  let service
  let workerGate
  t.after(async () => {
    workerGate?.()
    if (service) await service.close()
    await rm(dir, { recursive: true, force: true, maxRetries: 8, retryDelay: 50 })
  })

  const host = createDshHostHarness({
    async onStep({ preset, prompt, signal }) {
      const taskId = /TASK_ID: (\S+)/.exec(prompt)?.[1]
      const svc = resolveService(taskId)
      if (preset === 'vulfinder-planner') {
        const tools = new ToolRuntime({ store: svc.store, service: svc, role: 'planner' })
        if (Object.keys(svc.store.state.intents).length === 0) {
          await tools.execute('add_intent', { intents: [{ summary: 'Long running check' }] })
          return 'Started long running check.'
        }
        const evidence = Object.values(svc.store.state.evidence)[0]
        if (evidence) {
          await tools.execute('prove_goal', {
            goal_id: svc.store.state.goals[0].id,
            evidence_id: evidence.id,
            reason: 'Completed after pause/resume',
          })
          return 'Proved after resume.'
        }
        return 'Continuing existing pending intent.'
      }
      const intentId = /INTENT_ID: (\S+)/.exec(prompt)?.[1]
      const intent = svc.store.state.intents[intentId]
      const tools = new ToolRuntime({ store: svc.store, service: svc, role: 'worker', intentId })
      if ((intent.attempts ?? 1) === 1) {
        await new Promise((resolve) => {
          workerGate = resolve
          signal.addEventListener('abort', resolve, { once: true })
        })
        return 'aborted'
      }
      await tools.execute('record_evidence', { summary: 'resumed evidence', content: { resumed: true } })
      await tools.execute('finish', { status: 'done', summary: 'finished on resume' })
      return 'done'
    },
  })

  const runtime = new DshSubagentRuntime({
    subagents: host.subagents,
    parent: { id: 'main-agent' },
    agents: host.agents,
    presets: { planner: 'vulfinder-planner', worker: 'vulfinder-worker' },
  })
  service = await VulfinderService.start({
    dir,
    goal: 'Pause while persistent Planner is parked',
    scope: ['127.0.0.1'],
    runtime,
    config: { maxWorkers: 1, maxPlannerRounds: 6, maxSeconds: 20 },
  })

  // Wait until Planner round 1 has parked and Worker attempt 1 is running
  await service.store.waitFor(
    (state) => state.stats.plannerRounds >= 1 && Object.values(state.intents).some((i) => i.status === 'running'),
    { timeoutMs: 4000 },
  )
  assert.ok(service.plannerSession?.handle?.reusable, 'Planner session should be parked and reusable')

  await service.pause()
  assert.equal(service.store.state.status, 'paused')
  assert.equal(service.plannerSession, null, 'pause must release the parked Planner session')

  await service.resume()
  await service.store.waitFor((state) => state.status === 'done', { timeoutMs: 5000 })
  assert.equal(service.store.state.goalMet, true)
})

test('planner-spawned Worker completion notifies once after releasing slot and never self-triggers Planner on its own dispatch', async (t) => {
  const dir = await mkdtemp(path.join(os.tmpdir(), 'vulfinder-no-self-trigger-'))
  let service
  let releaseSecondWorker
  const secondWorkerGate = new Promise((resolve) => { releaseSecondWorker = resolve })
  let plannerCalls = 0
  let round2ActiveWorkers = null
  t.after(async () => {
    releaseSecondWorker()
    if (service) await service.close()
    await rm(dir, { recursive: true, force: true, maxRetries: 8, retryDelay: 50 })
  })

  const host = createDshHostHarness({
    async onStep({ preset, prompt, agent, subagents }) {
      const taskId = /TASK_ID: (\S+)/.exec(prompt)?.[1]
      const svc = resolveService(taskId)
      if (preset === 'vulfinder-planner') {
        plannerCalls += 1
        const tools = new ToolRuntime({ store: svc.store, service: svc, role: 'planner' })
        if (plannerCalls === 1) {
          const added = await tools.execute('add_intent', { intents: [{ summary: 'First planner-spawned worker' }] })
          await svc.enqueueWorker({ intentId: added.intents[0].id, parent: agent, subagents, preset: 'vulfinder-worker' })
          return 'Dispatched first worker'
        }
        if (plannerCalls === 2) {
          const match = /"active_workers":\s*(\d+)/.exec(prompt)
          round2ActiveWorkers = match ? Number(match[1]) : null
          assert.match(prompt, /FIRST_WORKER_DONE/)
          const added = await tools.execute('add_intent', { intents: [{ summary: 'Second planner-spawned worker' }] })
          await svc.enqueueWorker({ intentId: added.intents[0].id, parent: agent, subagents, preset: 'vulfinder-worker' })
          return 'Dispatched second worker'
        }
        assert.match(prompt, /SECOND_WORKER_DONE/)
        const evidence = Object.values(svc.store.state.evidence)[0]
        await tools.execute('prove_goal', {
          goal_id: svc.store.state.goals[0].id,
          evidence_id: evidence.id,
          reason: 'Settled cleanly with zero spurious self-triggers',
        })
        return 'Goal proved'
      }
      const intentId = /INTENT_ID: (\S+)/.exec(prompt)?.[1]
      const intent = svc.store.state.intents[intentId]
      const tools = new ToolRuntime({ store: svc.store, service: svc, role: 'worker', intentId })
      if (intent.summary === 'First planner-spawned worker') {
        await tools.execute('finish', { status: 'done', summary: 'FIRST_WORKER_DONE' })
        return 'first done'
      }
      await secondWorkerGate
      await tools.execute('record_evidence', { summary: 'Second worker output', content: { ok: true } })
      await tools.execute('finish', { status: 'done', summary: 'SECOND_WORKER_DONE' })
      return 'second done'
    },
  })

  const runtime = new DshSubagentRuntime({
    subagents: host.subagents,
    parent: { id: 'main-agent' },
    agents: host.agents,
    presets: { planner: 'vulfinder-planner', worker: 'vulfinder-worker' },
  })
  service = await VulfinderService.start({
    dir,
    goal: 'No double notify or self-trigger',
    scope: ['127.0.0.1'],
    runtime,
    config: { maxWorkers: 2, maxPlannerRounds: 5, maxSeconds: 20 },
  })

  await service.store.waitFor(
    (s) => s.stats.plannerRounds === 2 && Object.values(s.intents).some((i) => i.summary === 'Second planner-spawned worker' && i.status === 'running'),
    { timeoutMs: 4000 },
  )
  // Wait briefly while Worker 2 is still running: Planner must NOT self-trigger a 3rd round!
  await new Promise((resolve) => setTimeout(resolve, 180))
  assert.equal(round2ActiveWorkers, 0, 'Worker 1 slot must already be released before Round 2 delta is built')
  assert.equal(plannerCalls, 2, 'Planner must stay parked while Worker 2 runs without self-triggering on its own add_intent')

  releaseSecondWorker()
  await service.store.waitFor((s) => s.status === 'done', { timeoutMs: 4000 })
  await service.waitForIdle()
  assert.equal(plannerCalls, 3)
  assert.equal(service.store.state.stats.plannerRounds, 3)
})

test('plannerDeltaPrompt emits synthesis checkpoint only when all intents settle with an open goal', async (t) => {
  const dir = await mkdtemp(path.join(os.tmpdir(), 'vulfinder-synthesis-checkpoint-'))
  const store = await TaskStore.create(dir, {
    taskId: 'task-synthesis',
    goal: 'Audit target application for high-impact vulnerabilities',
    scope: ['127.0.0.1'],
  })
  t.after(async () => {
    await store.close()
    await rm(dir, { recursive: true, force: true })
  })

  const { intent: i1 } = await addIntent(store, { summary: 'Map unauthenticated routes' }, 'planner')
  const { intent: i2 } = await addIntent(store, { summary: 'Inspect upload handlers' }, 'planner')
  await patchIntent(store, i1.id, { status: 'running' })
  await patchIntent(store, i2.id, { status: 'running' })
  const watermark1 = capturePlannerWatermark(store.state)

  // Worker 1 finishes while Worker 2 is still running -> no drain-time synthesis checkpoint yet
  await addFact(store, { summary: 'Found /api/internal proxy route' }, i1.id)
  await patchIntent(store, i1.id, { status: 'done', result: 'Mapped routes' })
  const midWaveDelta = plannerDeltaPrompt(store.state, watermark1, { activeWorkers: 1, queuedWorkers: 0, verifyingCount: 0 })
  assert.ok(midWaveDelta)
  assert.doesNotMatch(midWaveDelta, /## Synthesis checkpoint/)
  assert.match(midWaveDelta, /"completed_intents": 1/)
  assert.match(midWaveDelta, /"total_facts": 1/)

  // Worker 2 finishes -> all intents settled while goal is still open -> synthesis checkpoint appears
  const watermark2 = capturePlannerWatermark(store.state)
  await patchIntent(store, i2.id, { status: 'done', result: 'Checked uploads' })
  const drainedDelta = plannerDeltaPrompt(store.state, watermark2, { activeWorkers: 0, queuedWorkers: 0, verifyingCount: 0 })
  assert.ok(drainedDelta)
  assert.match(drainedDelta, /## Synthesis checkpoint \(all current intents settled\)/)
  assert.match(drainedDelta, /Do not default to `prove_goal`/)
  assert.match(drainedDelta, /"completed_intents": 2/)

  // Verify Planner system prompt and prove_goal tool schema reinforce cross-intent synthesis
  const initialPrompt = await plannerAgentPrompt(store.state)
  assert.match(initialPrompt, /Clue synthesis & multi-wave deepening/)
  assert.match(initialPrompt, /Do not end broad audits prematurely/)
  const plannerRuntime = new ToolRuntime({ store, service: { config: {}, assertBudget() {} }, role: 'planner' })
  const proveTool = plannerRuntime.definitions().find((d) => (d.name ?? d.function?.name) === 'prove_goal')
  assert.ok(proveTool)
  assert.match(proveTool.description ?? proveTool.function?.description, /synthesized cross-intent clues/)
})
