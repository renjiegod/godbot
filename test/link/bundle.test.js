import assert from 'node:assert/strict'
import { readFileSync } from 'node:fs'
import { test } from 'node:test'
import { LINK_BUNDLE, bundleLink } from '../../scripts/build-link.mjs'
import { createControlFrame, createMessage, decodeControlFrame, decodeMessage, encodeControlFrame, encodeMessage } from '../../src/host/team-runtime/mobile-link.js'

test('mobile-link.js is the build of src/link', async () => {
  assert.equal(await bundleLink(), readFileSync(LINK_BUNDLE, 'utf8'), 'mobile-link.js is stale: run `npm run build` and commit it')
})

test('a rejected control frame leaves subsequent UTF-8 messages independent', () => {
  const encoder = new TextEncoder()
  const control = createControlFrame('hello', { text: '声' }, 'control')
  const encoded = encoder.encode(encodeControlFrame(control))
  assert.deepEqual(decodeControlFrame(encoded), control)
  const corrupt = data => data.map(byte => byte === 0xe5 ? 0xff : byte)
  assert.throws(() => decodeControlFrame(corrupt(encoded)), TypeError)
  assert.deepEqual(decodeControlFrame(encoded), control)

  const message = createMessage('rpc.response', { text: '声' }, 'message')
  assert.match(decodeMessage(corrupt(encodeMessage(message))).payload.text, /�/)
  assert.deepEqual(decodeMessage(encodeMessage(message)), message)
})
