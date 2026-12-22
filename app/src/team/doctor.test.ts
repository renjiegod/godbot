import { test } from 'node:test'
import assert from 'node:assert/strict'
import { doctorHistory, phoneReport, sharePhoneReport } from './doctor.ts'
import type { RpcClient } from '../../godbot/link/index.ts'
import { doctorText, sessionText } from '../../godbot/shared/doctor.js'

const facts = {
  version: '2.0.20', sdk: 36, online: true, mobile: true, foreground: true, keepWanted: true, keepRunning: false,
  batteryFree: false, notifications: false, push: 'off', frames: 42, stats: { bytesSent: 1040, bytesReceived: 166 },
}
const plain = (s: string) => s

test('only the bounded, classified phone data goes into a report or a clipboard copy', () => {
  const history = doctorHistory(() => 100)
  for (let i = 0; i < 50; i++) history.note('api', 'error', 'secret ' + i)
  history.note('link', 'error', 'HOST_OFFLINE')
  history.note('link', 'info', 'CONNECTED', 51)
  assert.equal(history.snapshot().events.length, 30)
  const data = phoneReport({ ...facts, version: 'secret', push: 'secret' }, history.snapshot(), 2, 101)
  assert.equal(data.checks.find(c => c.name === 'battery')?.state, 'warn')
  assert.equal(data.checks.find(c => c.name === 'connectMs')?.value, 51)
  assert.equal(data.events[0].code, 'HOST_OFFLINE')
  assert.doesNotMatch(JSON.stringify(data), /secret/)
  assert.match(doctorText(data, plain), /HOST_OFFLINE/)
  assert.deepEqual(phoneReport(facts, history.snapshot(), 0).events, [])
  history.reset()
  assert.deepEqual(history.snapshot(), { events: [], retries: 0, connectMs: undefined })
})

test('a probe needs a current tunnel and live grant when the async read finishes', async () => {
  let now = 12345
  const target = 'phone-' + '0'.repeat(36)
  const q = { target, id: '1'.repeat(36), limit: 2 }
  const calls: string[] = []
  let emit: ((event: unknown) => void) | undefined
  const client = {
    rpc: async (name: string) => { calls.push(name); return { target, ttlMs: 900000 } },
    onEvent: (fn: (event: unknown) => void) => { emit = fn; return () => { emit = undefined } },
    onClose: () => () => {},
  } as unknown as RpcClient
  let current: RpcClient | undefined = client
  const grant = sharePhoneReport(() => current, async limit => phoneReport(facts, doctorHistory().snapshot(), limit), () => now)
  await grant.start(client)
  try {
    for (const data of [{ ...q, target: 'wrong' }, { ...q, limit: 31 }, { ...q, id: 'arbitrary' }]) emit?.({ event: 'doctor.probe', data })
    await Promise.resolve()
    assert.deepEqual(calls, ['doctor.share'])
    const probe = () => emit?.({ event: 'doctor.probe', data: q })
    probe()
    await Promise.resolve()
    assert.deepEqual(calls, ['doctor.share', 'doctor.result'])
    probe()
    current = undefined
    await Promise.resolve()
    current = client
    now += 600001
    probe()
    await Promise.resolve()
    assert.equal(calls.length, 2)
    grant.stop()
    assert.deepEqual(calls, ['doctor.share', 'doctor.result', 'doctor.stop'])
    assert.equal(emit, undefined)
  } finally { grant.stop() }
})

test('session report never includes hidden data or treats partial coverage as not found', () => {
  assert.doesNotMatch(sessionText({ partial: true, status: 'incomplete', matches: [] }, plain), /No matching/)
  const match = { sessionId: 'sample', name: 'Desk', target: 'local', workspace: 'desktop', items: [{ kind: 'tool', name: 'echo', output: 'hidden' }] }
  const output = sessionText({ matches: [match] }, plain)
  assert.match(output, /echo/)
  assert.doesNotMatch(output, /hidden/)
  assert.doesNotMatch(sessionText({ matches: [match, match], status: 'ambiguous' }, plain), /echo/)
})
