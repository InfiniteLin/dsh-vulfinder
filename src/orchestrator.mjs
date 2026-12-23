import { frontier, patchIntent } from './graph.mjs'
import { isAbortError, nowIso, sleep, throwIfAborted } from './util.mjs'

const TERMINAL = new Set(['done', 'cancelled', 'paused_model', 'paused_error', 'paused_budget', 'paused_env'])

export class Orchestrator {
  constructor(service) {
    this.service = service
    this.store = service.store
  }

  async run(signal) {
    let plannerRounds = 0
    let planNeeded = true
    const maxPlannerRounds = this.service.config.maxPlannerRounds

    if (this.service.runtime && this.store.state.status === 'running' && !this.store.state.goalMet) {
      const progressBeforeBoot = this.service.progressSeq
      await this.service.enqueueInterruptedVerifications?.(signal)
      await this.service.enqueuePendingIntents(signal)
      if (
        this.service.hasActiveWork()
        && typeof this.service.needsImmediatePlannerOnStart === 'function'
        && !this.service.needsImmediatePlannerOnStart()
      ) {
        await this.service.waitForWorkerProgress(progressBeforeBoot, signal)
      }
    }

    while (!signal.aborted) {
      throwIfAborted(signal)
      const state = this.store.state
      if (TERMINAL.has(state.status) && state.status !== 'running') {
        return
      }
      if (state.goalMet) {
        await this.service.complete('goal_met')
        return
      }
      if (state.status !== 'running') return
      const exhausted = this.service.budgetExhausted()
      if (exhausted) {
        await this.service.fail('paused_budget', exhausted)
        return
      }

      if (planNeeded) {
        planNeeded = false
        if (Number.isFinite(maxPlannerRounds) && plannerRounds >= maxPlannerRounds) {
          await this.service.fail('paused_error', `planner exceeded ${maxPlannerRounds} rounds without settling`)
          return
        }
        const progressBeforePlan = this.service.progressSeq
        const planResult = await this.service.plan(signal)
        if (!planResult?.skipped) {
          plannerRounds += 1
        }
        if (this.store.state.goalMet) {
          await this.service.complete('goal_met')
          return
        }
        // A Planner that hits a budget while calling tools ends its turn cleanly.
        const planBudget = this.service.budgetExhausted()
        if (planBudget) {
          await this.service.fail('paused_budget', planBudget)
          return
        }
        if (this.service.runtime) {
          // Automatically queue any runnable pending intents that were not
          // already dispatched (e.g. newly added or resumed intents) instead of failing the
          // task with a rigid protocol error.
          await this.service.enqueuePendingIntents(signal)
          // Wake Planner incrementally as soon as any Worker/Verifier settles
          // or a user hint arrives, rather than waiting for every queued branch
          // to drain before reacting to high-value leads.
          await this.service.waitForWorkerProgress(progressBeforePlan, signal)
          if (this.store.state.goalMet) {
            await this.service.complete('goal_met')
            return
          }
          planNeeded = true
          continue
        }
      }

      const pending = frontier(this.store.state)
      if (pending.length === 0) {
        const running = Object.values(this.store.state.intents).filter((intent) => intent.status === 'running')
        if (running.length > 0 || this.service.hasActiveWork()) {
          await sleep(20, signal)
          continue
        }
        planNeeded = true
        continue
      }

      const batch = pending.slice(0, this.service.workerCapacity)
      await Promise.all(batch.map((intent) => this.runOne(intent.id, signal)))
      planNeeded = true
    }
  }

  async runOne(intentId, signal) {
    throwIfAborted(signal)
    const state = this.store.state
    if (state.status !== 'running') return
    const intent = state.intents[intentId]
    if (!intent || intent.status !== 'pending') return
    await patchIntent(this.store, intentId, {
      status: 'running',
      attempts: (intent.attempts ?? 0) + 1,
      startedAt: nowIso(),
      settledBy: null,
    })
    await this.store.append({ type: 'milestone', payload: { kind: 'intent_started', intentId } })
    await this.store.append({
      type: 'stats_added',
      payload: { patch: { workerRuns: (this.store.state.stats.workerRuns ?? 0) + 1 } },
    })
    try {
      await this.service.work(intentId, signal)
    } catch (error) {
      if (isAbortError(error)) {
        const current = this.store.state.intents[intentId]
        if (current && !['done', 'failed', 'cancelled'].includes(current.status)) {
          if (this.service.stopReason === 'pause') {
            await patchIntent(this.store, intentId, { status: 'pending', pausedAt: nowIso() })
          } else if (this.service.stopReason === 'cancel') {
            await patchIntent(this.store, intentId, { status: 'cancelled', result: 'task cancelled' })
          }
        }
        return
      }
      throw error
    } finally {
      await this.service.cleanupOwnerDocker?.(intentId)
    }
  }
}
