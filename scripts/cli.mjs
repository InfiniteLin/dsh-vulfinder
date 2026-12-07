#!/usr/bin/env node
import { readFile } from 'node:fs/promises'
import path from 'node:path'
import { BridgeModelGateway } from '../src/model.mjs'
import { VulfinderService } from '../src/service.mjs'
import { TaskStore, listTaskIds } from '../src/store.mjs'

const dirIndex = process.argv.indexOf('--dir')
const dir = path.resolve(dirIndex >= 0 ? process.argv[dirIndex + 1] : path.join(process.cwd(), '.vulfinder'))
const args = process.argv.slice(2)
const command = args[0] && !args[0].startsWith('--') ? args[0] : 'status'
const flags = parseFlags(args.slice(command === 'status' && !args[0]?.startsWith('--') ? 0 : 1))
const taskId = flags.task_id ?? flags.task ?? flags['task-id']
const asJson = Boolean(flags.json)

try {
  switch (command) {
    case 'start':
      await start()
      break
    case 'status':
      await status()
      break
    case 'list':
      await list()
      break
    case 'run':
      await observe()
      break
    case 'pause':
    case 'resume':
    case 'cancel':
      throw new Error(`${command} is process-local: use it through the DSH tools or the service API while the scheduler process is alive`)
    default:
      usage()
      process.exitCode = 2
  }
} catch (error) {
  console.error(`error: ${error?.message ?? error}`)
  process.exitCode = 1
}

async function start() {
  const goal = flags.goal
  const scope = collect(flags.scope)
  if (!goal) throw new Error('--goal is required')
  if (scope.length === 0) throw new Error('at least one --scope is required')
  const gateway = await bridgeGateway()
  const service = await VulfinderService.start({
    dir,
    goal,
    scope,
    constraints: collect(flags.constraint),
    model: flags.model ?? null,
    gateway,
  })
  print(service.status())
  console.error(`task ${service.store.state.taskId} started; scheduler runs in this process until completion or Ctrl-C`)
  const onInterrupt = async () => {
    console.error('\ninterrupt: closing task (status remains persisted)')
    await service.close()
    process.exit(0)
  }
  process.once('SIGINT', onInterrupt)
  process.once('SIGTERM', onInterrupt)
  await service.waitForIdle()
  print({ ...service.status(), events: service.store.state.seq })
}

async function status() {
  if (!taskId) {
    const ids = await listTaskIds(dir)
    print({ dir, tasks: ids })
    return
  }
  const store = await new TaskStore(dir, taskId).open()
  print(summary(store.state))
}

async function list() {
  print({ dir, tasks: await listTaskIds(dir) })
}

async function observe() {
  if (!taskId) throw new Error('--task is required')
  const store = await new TaskStore(dir, taskId).open()
  print({ ...summary(store.state), milestones: store.state.milestones.slice(-20) })
}

async function bridgeGateway() {
  const endpoint = flags.bridge ?? process.env.VULFINDER_BRIDGE_ENDPOINT
  const token = flags['bridge-token'] ?? process.env.VULFINDER_BRIDGE_TOKEN
  if (!endpoint) {
    throw new Error('standalone needs --bridge http://127.0.0.1:<port> (and --bridge-token); DSH mode uses ctx.llm.stream')
  }
  return new BridgeModelGateway({ endpoint, token, model: flags.model ?? null })
}

function summary(state) {
  return {
    taskId: state.taskId,
    status: state.status,
    reason: state.reason,
    goal: state.goal,
    goalMet: state.goalMet,
    counts: {
      intents: Object.keys(state.intents).length,
      pending: Object.values(state.intents).filter((intent) => intent.status === 'pending').length,
      running: Object.values(state.intents).filter((intent) => intent.status === 'running').length,
      done: Object.values(state.intents).filter((intent) => intent.status === 'done').length,
      facts: Object.keys(state.facts).length,
      findings: Object.keys(state.findings).length,
      evidence: Object.keys(state.evidence).length,
    },
    usage: state.usage,
    milestones: state.milestones.slice(-8),
  }
}

function parseFlags(tokens) {
  const result = {}
  for (let index = 0; index < tokens.length; index += 1) {
    const token = tokens[index]
    if (!token.startsWith('--')) continue
    const key = token.slice(2)
    const next = tokens[index + 1]
    const value = next === undefined || next.startsWith('--') ? true : next
    if (value !== true) index += 1
    if (Object.prototype.hasOwnProperty.call(result, key)) {
      result[key] = Array.isArray(result[key]) ? [...result[key], value] : [result[key], value]
    } else {
      result[key] = value
    }
  }
  return result
}

function collect(value) {
  if (value === undefined || value === true) return []
  return Array.isArray(value) ? value : [String(value)]
}

function print(value) {
  if (asJson) console.log(JSON.stringify(value, null, 2))
  else console.log(JSON.stringify(value, null, 2))
}

function usage() {
  console.error(`usage:
  node scripts/cli.mjs start --goal <text> --scope <host-or-url> [--scope ...] --bridge <url> [--bridge-token <token>] [--model provider/model] [--dir <dir>]
  node scripts/cli.mjs status [--task <id>] [--dir <dir>]
  node scripts/cli.mjs list [--dir <dir>]
  node scripts/cli.mjs run --task <id> [--dir <dir>]`)
}
