import test from 'node:test'
import assert from 'node:assert/strict'
import { acceptable, phonePump, type ControlCommand, type ControlReply, type PhoneOptions } from './phone-control.ts'

const options: PhoneOptions = { botId: 'bot', mode: 'control', apps: ['test.notes'], visual: false }
const command: ControlCommand = { id: 'one', action: 'tap', args: { target: 'Note' }, ttlMs: 1200 }

test('local ceiling rejects writes, unselected apps, images, privileged and recursive actions', () => {
  const check = (action: string, args = {}, prefs = options) => acceptable({ ...command, action, args }, prefs)
  assert.equal(check('open', { package: 'test.notes' }), true)
  assert.equal(check('open', { package: 'test.other' }), false)
  assert.equal(check('type', { text: 'a' }), false)
  assert.equal(check('type', { target: 'Note', text: 'a' }), true)
  assert.equal(check('screen', { ocr: true }), false)
  assert.equal(check('screenshot'), false)
  assert.equal(check('screenshot', {}, { ...options, visual: true }), true)
  for (const op of ['tap', 'open', 'swipe', 'type', 'back', 'run', 'shell', 'launchUri']) {
    assert.equal(check(op, { package: 'test.notes', direction: 'up', target: 'Note', text: 'a' }, { ...options, mode: 'view' }), false)
  }
  assert.equal(acceptable({ ...command, ttlMs: 0 }, options), false)
  assert.equal(check('run'), false)
})

function fixture(replies: ControlCommand[], check: () => Promise<boolean> = async () => true, now = () => 1,
  native?: { answer: ControlReply, supportsPausedResult?: boolean, onResult?: () => Promise<void> }) {
  let active = true
  const events: string[] = []
  const results: ControlReply[] = []
  const pump = phonePump(options, 'grant', 600_000, {
    now,
    supportsPausedResult: native?.supportsPausedResult,
    active: () => active,
    local: async op => { events.push('local.' + op); return true },
    state: (v, reason) => { if (!v) events.push('ended.' + reason) },
    rpc: async <T>(method: string, payload: unknown) => {
      events.push(method)
      assert.equal((payload as { grantId: string }).grantId, 'grant')
      if (method === 'control.next') {
        const cmd = replies.shift()
        if (!cmd) throw new Error('disconnect')
        return { paused: false, command: cmd } as T
      }
      if (method === 'control.check') return { ok: await check(), ttlMs: 950 } as T
      if (method === 'control.result') {
        results.push(payload as ControlReply)
        await native?.onResult?.()
      }
      return { ok: true } as T
    },
    execute: async cmd => { events.push('exec.' + cmd.id); return native?.answer ?? { ok: true, result: {} } },
  })
  return { pump, events, results, disconnect() { active = false } }
}

test('only the requested package verified in the foreground counts as opened', async () => {
  const open = { ...command, action: 'open', args: { package: 'test.notes' } }
  for (const result of [
    { opened: 'test.notes' }, { opened: 'other.app', foreground: true },
    { opened: 'test.notes', foreground: false }, { opened: 'test.notes', foreground: true },
  ]) {
    const { pump, events, results } = fixture([open, open], undefined, undefined, { answer: { ok: true, result } })
    await pump.run()
    assert.equal(events.filter(e => e === 'exec.one').length, 1)
    assert.equal(results.length, 1)
    assert.equal(results[0]!.ok, result.foreground === true && result.opened === 'test.notes')
    if (!results[0]!.ok) assert.match(results[0]!.error!, /not confirmed/)
  }
})

test('sensitive takeover delivers one refusal and serializes a quick resume after it', async () => {
  for (const supportsPausedResult of [true, false]) {
    const sent = Promise.withResolvers<void>()
    const receipt = Promise.withResolvers<void>()
    const { pump, events, results } = fixture([command], undefined, undefined, {
      supportsPausedResult,
      answer: { ok: false, error: 'Private field.', result: { paused: true } },
      onResult: () => { sent.resolve(); return receipt.promise },
    })
    const done = pump.run()
    await sent.promise
    pump.change('resume', true)
    await Promise.resolve()
    assert.ok(!events.includes('control.resume'))
    receipt.resolve()
    await done
    assert.equal(results.length, 1)
    assert.equal(results[0]!.ok, false)
    assert.deepEqual(results[0]!.result, { paused: true })
    const expected = supportsPausedResult ? ['control.result', 'control.resume'] : ['control.result', 'control.pause', 'control.resume']
    assert.deepEqual(events.filter(e => expected.includes(e) || e === 'control.pause'), expected)
  }
})

test('loss of a takeover receipt stops control without replaying the action', async () => {
  const { pump, events, results } = fixture([command, { ...command, id: 'two' }], undefined, undefined, {
    answer: { ok: false, error: 'Sensitive screen.', result: { paused: true } },
    onResult: async () => { throw Error('connection lost') },
  })
  await pump.run()
  assert.equal(results.length, 1)
  assert.ok(events.includes('ended.disconnected'))
  assert.ok(!events.includes('exec.two'))
  assert.ok(!events.includes('control.pause'))
})

test('command IDs are single-use, with no re-execution on duplicated delivery', async () => {
  const { pump, events } = fixture([command, command])
  await pump.run()
  assert.equal(events.filter(e => e === 'exec.one').length, 1)
  assert.equal(events.filter(e => e === 'control.result').length, 1)
  assert.ok(events.indexOf('local.stop') < events.indexOf('control.stop'))
})

test('an in-flight action is dropped after the phone stops or changes computers', async () => {
  for (const reason of ['stop', 'disconnect', 'expired']) {
    const barrier = Promise.withResolvers<boolean>()
    const ready = Promise.withResolvers<void>()
    const { pump, events, disconnect } = fixture([command], () => { ready.resolve(); return barrier.promise })
    const done = pump.run()
    await ready.promise
    if (reason === 'stop') pump.stop()
    if (reason === 'disconnect') disconnect()
    barrier.resolve(reason !== 'expired')
    await done
    assert.ok(events.includes('local.stop'))
    assert.ok(!events.includes('exec.one'))
    assert.ok(!events.includes('control.result'))
  }
})

test('even a successful receipt is rejected if delayed longer than the remaining command lifetime', async () => {
  let now = 1
  const { pump, events } = fixture([command], async () => { now += 951; return true }, () => now)
  await pump.run()
  assert.ok(events.includes('ended.interrupted'))
  assert.ok(!events.includes('exec.one'))
})
