import assert from 'node:assert/strict'
import { test } from 'node:test'
import { waitForRelayCapacity, MAX_RELAY_FRAME_BYTES } from '../../src/host/team-runtime/mobile-link.js'

test('a background client can provide a native clock for backpressure and frame pacing', async t => {
  t.mock.timers.enable({ apis: ['Date'], now: 1_000 })
  const delays = []
  const socket = { readyState: 1, bufferedAmount: MAX_RELAY_FRAME_BYTES }
  const delay = async ms => { delays.push(ms); socket.bufferedAmount = 0; t.mock.timers.tick(ms) }
  await waitForRelayCapacity(socket, MAX_RELAY_FRAME_BYTES, delay)
  await waitForRelayCapacity(socket, MAX_RELAY_FRAME_BYTES, delay)
  assert.equal(delays[0], 10)
  assert.ok(delays[1] > 0 && delays[1] <= 143)
  await assert.rejects(waitForRelayCapacity(socket, MAX_RELAY_FRAME_BYTES, async () => { socket.readyState = 3 }), /transport closed/)
})
