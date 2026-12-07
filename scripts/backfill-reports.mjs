#!/usr/bin/env node
import path from 'node:path'
import { stat } from 'node:fs/promises'
import { TaskStore, listTaskIds } from '../src/store.mjs'
import { storageSettingsFor } from '../src/storage-settings.mjs'
import { readJson } from '../src/util.mjs'
import { reportPath } from '../src/finding-reports.mjs'

const args = process.argv.slice(2)
const index = args.indexOf('--dir')
if (index >= 0 && !args[index + 1]) throw new Error('--dir requires the original storage root')
const originalRoot = path.resolve(index >= 0 ? args[index + 1] : path.join(process.cwd(), '.vulfinder'))
const result = { tasks: 0, findings: 0, created: 0, errors: [] }
for (const root of (await storageSettingsFor(originalRoot).get()).storageRoots) {
  for (const id of await listTaskIds(root)) {
    let store
    try {
      const dir = path.join(root, 'tasks', id)
      const state = await readJson(path.join(dir, 'state.json'), null)
      let missing = 0
      for (const finding of Object.values(state?.findings ?? {})) {
        try { await stat(path.join(dir, reportPath(finding.id))) }
        catch (error) { if (error.code === 'ENOENT') missing++; else throw error }
      }
      store = await new TaskStore(root, id).open()
      result.tasks++
      result.findings += Object.keys(store.state.findings).length
      result.created += missing
    } catch (error) {
      result.errors.push({ taskId: id, error: error.message })
    } finally { await store?.close() }
  }
}
console.log(JSON.stringify(result, null, 2))
if (result.errors.length) process.exitCode = 1
