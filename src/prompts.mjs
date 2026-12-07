import { readFile } from 'node:fs/promises'

const cache = new Map()

export async function loadPrompt(name) {
  if (cache.has(name)) return cache.get(name)
  const text = await readFile(new URL(`../prompts/${name}.md`, import.meta.url), 'utf8')
  cache.set(name, text)
  return text
}
