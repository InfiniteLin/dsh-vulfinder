import assert from 'node:assert/strict'
import { readFile } from 'node:fs/promises'
import path from 'node:path'
import test from 'node:test'
import { fileURLToPath } from 'node:url'

const root = path.dirname(path.dirname(fileURLToPath(import.meta.url)))

test('the vulfinder chat preset is a control surface and internal role agents are not exposed in the mode picker', async () => {
  const text = await readFile(path.join(root, 'cordis.patch.yml'), 'utf8')
  const presetMatches = text.match(/name:\s*['"]@deepseek-ai\/dsh-agent-preset['"]/g) ?? []
  assert.equal(presetMatches.length, 1, 'only the user-facing 漏洞挖掘模式 preset should be declared in cordis.patch.yml')
  for (const internal of ['vulfinder-planner', 'vulfinder-worker', 'vulfinder-verifier']) {
    assert.equal(text.includes(`id: ${internal}`), false, `internal role ${internal} must not appear in the mode selector`)
  }
  const start = text.indexOf('- id: preset-vulfinder')
  assert.notEqual(start, -1)
  const block = text.slice(start)
  assert.match(block, /name: 漏洞挖掘模式/)
  for (const required of ['@deepseek-ai/dsh-persona', '@deepseek-ai/dsh-tool-todo', '@deepseek-ai/dsh-tool-ask-user', '@deepseek-ai/dsh-tool-present', '@deepseek-ai/dsh-compaction-basic']) {
    assert.match(block, new RegExp(required.replace(/[.*+?^${}()|[\]\\]/g, '\\$&')))
  }
  for (const forbidden of ['@deepseek-ai/dsh-tool-pwsh', '@deepseek-ai/dsh-tool-bash', '@deepseek-ai/dsh-tool-fs', '@deepseek-ai/dsh-tool-fs-search', '@deepseek-ai/dsh-tool-web', '@deepseek-ai/dsh-tool-subagent', '@deepseek-ai/dsh-tool-skill']) {
    assert.equal(block.includes(forbidden), false, `Main preset must not expose ${forbidden}`)
  }
})
