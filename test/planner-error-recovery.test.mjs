import test from 'node:test'
import assert from 'node:assert/strict'
import { mkdtemp, rm } from 'node:fs/promises'
import os from 'node:os'
import path from 'node:path'
import { TaskStore } from '../src/store.mjs'
import { VulfinderService } from '../src/service.mjs'
import { DshSubagentRuntime, SubagentRuntimeError } from '../src/subagent.mjs'

function createFakeHost(runChild) {
  const agents = new Map()
  let counter = 0
  const subagents = {
    startActivation(request) {
      counter += 1
      const childId = request.childId ?? `child-${counter}`
      const listeners = new Map()
      const emit = async (event, payload) => {
        for (const fn of [...(listeners.get(event) ?? [])]) {
          await fn(payload)
        }
      }
      const steered = []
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
          steered.push(message)
        },
        cancel() {},
        async whenIdle() {},
      }
      agents.set(childId, agent)
      const result = (async () => {
        await new Promise((resolve) => setTimeout(resolve, 5))
        try {
          return await runChild({ request, childId, emit, steered, agent })
        } finally {
          agents.delete(childId)
        }
      })()
      return {
        childId,
        name: request.label ?? childId,
        result,
        async dispose() {},
      }
    },
  }
  return { subagents, agents }
}

test('DshSubagentRuntime.openSession ignores reasoning/tool-call chunks and captures only text blocks', async () => {
  const { subagents, agents } = createFakeHost(async ({ emit }) => {
    await emit('agent/assistant-stream', { frame: { type: 'start' } })
    await emit('agent/assistant-stream', { frame: { type: 'chunk', chunk: { type: 'block-start', index: 0, blockType: 'reasoning' } } })
    await emit('agent/assistant-stream', { frame: { type: 'chunk', chunk: { type: 'block-delta', index: 0, delta: 'SECRET REASONING DRAFT' } } })
    await emit('agent/assistant-stream', { frame: { type: 'chunk', chunk: { type: 'reasoning-delta', delta: 'MORE REASONING' } } })
    await emit('agent/assistant-stream', { frame: { type: 'chunk', chunk: { type: 'block-end', index: 0 } } })
    await emit('agent/assistant-stream', { frame: { type: 'chunk', chunk: { type: 'block-start', index: 1, blockType: 'tool-call' } } })
    await emit('agent/assistant-stream', { frame: { type: 'chunk', chunk: { type: 'block-delta', index: 1, delta: '{"intents":[]}' } } })
    await emit('agent/assistant-stream', { frame: { type: 'chunk', chunk: { type: 'block-end', index: 1 } } })
    await emit('agent/assistant-stream', { frame: { type: 'chunk', chunk: { type: 'block-start', index: 2, blockType: 'text' } } })
    await emit('agent/assistant-stream', { frame: { type: 'chunk', chunk: { type: 'block-delta', index: 2, delta: 'Clean planner summary.' } } })
    await emit('agent/assistant-stream', { frame: { type: 'chunk', chunk: { type: 'block-end', index: 2 } } })
    await emit('agent/assistant-stream', { frame: { type: 'end', outcome: { kind: 'committed' } } })
    await emit('agent/turn-stopping', {})
    return { stopReason: 'completed' }
  })

  const runtime = new DshSubagentRuntime({ subagents, parent: { id: 'main' }, agents })
  const session = await runtime.openSession({ role: 'planner', prompt: 'start' })
  assert.equal(session.firstRound.text, 'Clean planner summary.')
  assert.doesNotMatch(session.firstRound.text, /SECRET REASONING|MORE REASONING|\{"intents"/)
  await session.close()
})

test('DshSubagentRuntime propagates stopReason=error diagnostic directly to paused_error and Main', async (t) => {
  const dir = await mkdtemp(path.join(os.tmpdir(), 'vulfinder-stop-error-'))
  const diagnostic = 'Tool call "add_intent": Expected \',\' or \'}\' after property value in JSON at position 3459'
  const { subagents, agents } = createFakeHost(async ({ emit }) => {
    await emit('agent/assistant-stream', { frame: { type: 'start' } })
    await emit('agent/assistant-stream', { frame: { type: 'chunk', chunk: { type: 'block-start', index: 0, blockType: 'reasoning' } } })
    await emit('agent/assistant-stream', { frame: { type: 'chunk', chunk: { type: 'block-delta', index: 0, delta: 'Long internal chain of thought' } } })
    await emit('agent/assistant-stream', { frame: { type: 'end', outcome: { kind: 'errored' } } })
    return { stopReason: 'error', diagnostic }
  })

  const runtime = new DshSubagentRuntime({ subagents, parent: { id: 'main' }, agents })
  await assert.rejects(
    () => runtime.run({ role: 'worker', prompt: 'work' }),
    (error) => error instanceof SubagentRuntimeError
      && error.stopReason === 'error'
      && error.diagnostic === diagnostic
      && /Tool call "add_intent"/.test(error.message),
  )

  const mainMessages = []
  const mainAgent = {
    followup(msg) {
      mainMessages.push(msg.content?.[0]?.text ?? '')
    },
  }
  const store = await TaskStore.create(dir, { taskId: 'task-stop-err', goal: 'Audit R06.' })
  const service = new VulfinderService({ store, runtime, mainAgent })
  t.after(async () => {
    await service.close()
    await rm(dir, { recursive: true, force: true })
  })

  await service.begin()
  await store.waitFor((state) => state.status === 'paused_error', { timeoutMs: 3000 })
  await service.waitForIdle()

  assert.equal(store.state.status, 'paused_error')
  assert.match(store.state.reason, /Tool call "add_intent"/)
  assert.doesNotMatch(store.state.reason, /planner returned no intents|Long internal chain of thought/)
  assert.equal(mainMessages.length, 1)
  assert.match(mainMessages[0], /Tool call "add_intent"/)
  assert.doesNotMatch(mainMessages[0], /Long internal chain of thought/)
})
