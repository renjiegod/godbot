import test from 'node:test'
import assert from 'node:assert/strict'
import { canPlan, phoneMatches, submitChatPlan, type ChatRoute, type PhoneApp, type PhonePlan } from './phone-plan.ts'

const notes = { name: '小红书', package: 'cn.notes.app' }
const second = { name: '小红书', package: 'cn.notes.alternate' }
const other = { name: 'Test Notebook', package: 'test.notes' }
const installed = [notes, other]
function fixture(fields: Partial<PhonePlan> = {}) {
  const log: unknown[] = []
  const plan: PhonePlan = { target: 'phone', action: 'open', planId: 'one', ttlMs: 90_000,
    active: false, mode: 'control', paused: false, query: notes.name, ...fields }
  const deps: Parameters<typeof submitChatPlan>[2] = {
    now: () => 1, current: () => true,
    plan: async () => plan,
    applications: async () => installed,
    choose: async (_plan, apps: PhoneApp[]) => { log.push(['choose', apps]); return apps[0].package },
    start: async (id, pkg, mode, valid) => { assert.ok(valid()); log.push(['start', id, pkg, mode]) },
    submit: async (route?: ChatRoute) => { log.push(route) },
  }
  return { log, deps, plan }
}

test('in-chat phone planning requires all three host capabilities', () => {
  const all = ['phone-control-v1', 'mobile-workbench-v1', 'phone-plan-v1']
  assert.ok(canPlan(all))
  for (const missing of all) assert.equal(canPlan(all.filter(name => name !== missing)), false)
  assert.equal(canPlan(undefined), false)
})

test('application search resolves Chinese names, package, case, spacing, fullwidth and ambiguous labels locally', () => {
  const apps = [notes, second, other, { name: '小红书助手', package: 'cn.assistant' }]
  assert.deepEqual(phoneMatches(apps, '小 红 书'), [notes, second])
  assert.deepEqual(phoneMatches(apps, '小红'), [notes, second, apps[3]])
  assert.deepEqual(phoneMatches(apps, 'ＣＮ.notes.app'), [notes])
  assert.deepEqual(phoneMatches(apps, 'testnoteBOOK'), [other])
  assert.deepEqual(phoneMatches(apps, 'not-installed'), [])
})

test('new open grants one selected package and submits once with no app list', async () => {
  const { deps, log } = fixture()
  await submitChatPlan('auto', false, deps)
  assert.deepEqual(log, [['choose', [notes]], ['start', 'one', notes.package, 'control'], { phonePlanId: 'one', phonePackage: notes.package }])
})

test('active open requires an approved package, exact match and no ambiguity to skip selection', async () => {
  const { deps, log, plan } = fixture({ active: true, apps: [notes.package] })
  const route = { phonePlanId: 'one', phonePackage: notes.package }
  await submitChatPlan('phone', false, deps)
  assert.deepEqual(log.splice(0), [route])
  deps.applications = async () => [notes, second]
  await submitChatPlan('phone', false, deps)
  assert.deepEqual(log.splice(0), [['choose', [notes]], route])
  plan.query = '小红'
  deps.applications = async () => installed
  await submitChatPlan('phone', false, deps)
  assert.deepEqual(log.splice(0), [['choose', [notes]], route])
  plan.query = other.name
  await assert.rejects(submitChatPlan('phone', false, deps))
  assert.deepEqual(log, [])
})

test('explicit computer, ordinary computer and ambiguous requests never use the phone', async () => {
  const { deps, log } = fixture()
  deps.plan = async () => ({ target: 'computer' })
  await submitChatPlan('computer', false, deps)
  await submitChatPlan('auto', true, deps)
  assert.deepEqual(log.splice(0), [{ phoneTarget: 'computer' }, undefined])
  await assert.rejects(submitChatPlan('phone', false, deps))
  deps.plan = async () => ({ target: 'choose' })
  await assert.rejects(submitChatPlan('auto', false, deps))
  assert.deepEqual(log, [])
})

test('decline, wrong package, expired, stale scope, cancelled unlock or lost receipt never fall back or replay', async () => {
  for (const state of ['decline', 'wrong', 'expired', 'stale', 'cancelled', 'lost', 'started']) {
    const { deps, log } = fixture()
    deps.choose = async () => {
      if (state === 'decline') return
      if (state === 'wrong') return other.package
      if (state === 'expired') deps.now = () => 90_001
      if (state === 'stale') deps.current = () => false
      return notes.package
    }
    deps.start = async () => {
      if (state === 'cancelled') throw Error('cancelled')
      if (state === 'started') deps.current = () => false
    }
    deps.submit = async route => { log.push(route); throw Error('lost') }
    if (state === 'decline') await submitChatPlan('auto', false, deps)
    else await assert.rejects(submitChatPlan('auto', false, deps))
    assert.deepEqual(log, state === 'lost' ? [{ phonePlanId: 'one', phonePackage: notes.package }] : [], state)
  }
})

test('paused, view-only writes, uninstalled apps, attachments and stale plans fail before confirmation', async () => {
  for (const fields of [{ active: true, paused: true, apps: [notes.package] }, { active: true }, { query: '' }, { mode: 'view' }, { query: 'missing' },
    { mode: 'view', action: 'screen', write: true }, { ttlMs: 120_001 }, { ttlMs: 0 }, { planId: '' }] as Partial<PhonePlan>[]) {
    const { deps, log } = fixture(fields)
    await assert.rejects(submitChatPlan('auto', false, deps))
    assert.deepEqual(log, [])
  }
  const { deps, log } = fixture()
  await assert.rejects(submitChatPlan('auto', true, deps))
  assert.deepEqual(log, [])
})

test('new screen requests grant view only, active screen and handoff requests require no app listing', async () => {
  const { deps, log, plan } = fixture({ mode: 'view', action: 'screen' })
  await submitChatPlan('auto', false, deps)
  assert.deepEqual(log.splice(0), [['choose', installed], ['start', 'one', notes.package, 'view'], { phonePlanId: 'one' }])
  deps.applications = async () => { throw Error('unexpected query') }
  plan.active = true
  plan.apps = [notes.package]
  await submitChatPlan('auto', false, deps)
  plan.active = false
  plan.action = 'handoff'
  await submitChatPlan('auto', false, deps)
  assert.deepEqual(log, [{ phonePlanId: 'one' }, { phonePlanId: 'one' }])
})

test('an adaptive task and its follow-up stay in the one approved app', async () => {
  const { log, deps, plan } = fixture({ action: 'agent', write: true })
  const send = { phonePlanId: 'one', phonePackage: notes.package }
  await submitChatPlan('auto', false, deps)
  assert.deepEqual(log.splice(0), [['choose', [notes]], ['start', 'one', notes.package, 'control'], send])
  plan.active = true
  plan.apps = [notes.package]
  plan.query = ''
  plan.followUp = true
  await submitChatPlan('auto', false, deps)
  assert.deepEqual(log.splice(0), [send])
  plan.query = other.name
  await assert.rejects(submitChatPlan('phone', false, deps))
  plan.apps.push(other.package)
  await assert.rejects(submitChatPlan('phone', false, deps))
  plan.apps = [other.package]
  plan.mode = 'view'
  await assert.rejects(submitChatPlan('phone', false, deps))
  plan.mode = 'control'
  plan.write = false
  await assert.rejects(submitChatPlan('phone', false, deps))
  assert.deepEqual(log, [])
})

test('a launcher name joined to a goal replaces only an unsubmitted plan', async () => {
  const { log, deps, plan } = fixture({ query: '小红书挑几篇文章' })
  deps.agentText = '打开小红书挑几篇文章'
  deps.plan = async (_, asGoal) => asGoal ? { ...plan, planId: 'two', action: 'agent', write: true } : plan
  await submitChatPlan('auto', false, deps)
  assert.deepEqual(log, [['choose', [notes]], ['start', 'two', notes.package, 'control'], { phonePlanId: 'two', phonePackage: notes.package }])
})

test('a newly mentioned app cannot silently borrow the last app, ambiguous goals require a choice', async () => {
  const { log, deps, plan } = fixture({ action: 'agent', query: '', followUp: true, active: true, write: true, apps: [other.package] })
  deps.agentText = '在小红书搜 AI'
  await assert.rejects(submitChatPlan('auto', false, deps))
  assert.deepEqual(log, [])
  deps.agentText = '看看这里的文章'
  plan.followUp = false
  await submitChatPlan('phone', false, deps)
  assert.deepEqual(log, [['choose', [other]], { phonePlanId: 'one', phonePackage: other.package }])
})
