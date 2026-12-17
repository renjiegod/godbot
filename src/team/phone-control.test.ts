import test from 'node:test'
import assert from 'node:assert/strict'
import { acceptable, phonePump, type ControlCommand, type PhoneOptions } from './phone-control.ts'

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

function fixture(replies: ControlCommand[], check: () => Promise<boolean> = async () => true, now = () => 1) {
  let active = true
  const events: string[] = []
  const pump = phonePump(options, 'grant', 600_000, {
    now,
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
      return { ok: true } as T
    },
    execute: async cmd => { events.push('exec.' + cmd.id); return { ok: true, result: {} } },
  })
  return { pump, events, disconnect() { active = false } }
}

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
