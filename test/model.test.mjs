import test from 'node:test'
import assert from 'node:assert/strict'
import { toOpenAiMessages } from '../src/model.mjs'
import { assertInScope } from '../src/tools/runtime.mjs'

test('bridge conversion preserves OpenAI nested function names', () => {
  const [message] = toOpenAiMessages([
    {
      role: 'assistant',
      content: '',
      tool_calls: [
        {
          id: 'call-1',
          type: 'function',
          function: { name: 'http_request', arguments: '{"url":"http://127.0.0.1:12249/health"}' },
        },
      ],
    },
  ])
  assert.equal(message.tool_calls[0].function.name, 'http_request')
  assert.equal(message.tool_calls[0].function.arguments, '{"url":"http://127.0.0.1:12249/health"}')
})

test('scope targets may be full URLs and still match by host', () => {
  const scope = ['http://127.0.0.1:12249']
  assert.doesNotThrow(() => assertInScope(new URL('http://127.0.0.1:80/health'), scope))
  assert.throws(() => assertInScope(new URL('http://evil.example/health'), scope), /out of scope host/)
})

test('scope keeps the operator port in the stored target', async () => {
  const { normalizeScope } = await import('../src/util.mjs')
  const normalized = normalizeScope({ target: ['http://127.0.0.1:12249'] })
  assert.deepEqual(normalized.targets, ['http://127.0.0.1:12249'])
  assert.deepEqual(normalized.hosts, ['127.0.0.1'])
})
