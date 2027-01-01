import assert from 'node:assert/strict'
import test from 'node:test'
import type { BotGoal } from '../../connection.ts'
import { canStartBotGoal, composerPlusActions, goalPhase, usesComposerToolbarRow } from './composer-toolbar.ts'

const makeGoal = (overrides: Partial<BotGoal> = {}): BotGoal => ({
  id: 'goal-1',
  objective: 'Ship the mobile toolbar',
  acceptance: '',
  status: 'active',
  activity: null,
  revision: 1,
  turns: 1,
  ...overrides,
})

test('goalPhase maps status and activity like the desktop goal chip', () => {
  assert.equal(goalPhase(makeGoal({ status: 'active', activity: 'running' })), 'running')
  assert.equal(goalPhase(makeGoal({ status: 'active', activity: 'waiting' })), 'waiting')
  assert.equal(goalPhase(makeGoal({ status: 'active', activity: 'queued' })), 'queued')
  assert.equal(goalPhase(makeGoal({ status: 'active', activity: null })), 'queued')
  assert.equal(goalPhase(makeGoal({ status: 'paused', activity: 'running' })), 'pausing')
  assert.equal(goalPhase(makeGoal({ status: 'paused', activity: null })), 'paused')
  assert.equal(goalPhase(makeGoal({ status: 'blocked' })), 'blocked')
  assert.equal(goalPhase(makeGoal({ status: 'completed' })), 'completed')
  assert.equal(goalPhase(makeGoal({ status: 'stopped', activity: 'running' })), 'stopping')
  assert.equal(goalPhase(makeGoal({ status: 'stopped', activity: null })), 'stopped')
})

test('canStartBotGoal allows starting only when writable and no unfinished goal is active', () => {
  assert.equal(canStartBotGoal(undefined, true), true)
  assert.equal(canStartBotGoal(undefined, false), false)
  assert.equal(canStartBotGoal(makeGoal({ status: 'active' }), true), false)
  assert.equal(canStartBotGoal(makeGoal({ status: 'paused' }), true), false)
  assert.equal(canStartBotGoal(makeGoal({ status: 'blocked' }), true), false)
  assert.equal(canStartBotGoal(makeGoal({ status: 'completed' }), true), true)
  assert.equal(canStartBotGoal(makeGoal({ status: 'stopped' }), true), true)
  assert.equal(canStartBotGoal(makeGoal({ status: 'stopped', activity: 'running' }), true), false)
})

test('composerPlusActions keeps photo, goal and schedule entries in desktop order', () => {
  assert.deepEqual(composerPlusActions({ canAttach: true, canSetGoal: true, canSchedule: true }), ['photos', 'goal', 'schedules'])
  assert.deepEqual(composerPlusActions({ canAttach: true, canUseSkills: true, canSetGoal: true, canSchedule: true }), ['photos', 'skills', 'goal', 'schedules'])
  assert.deepEqual(composerPlusActions({ canAttach: true, canSetGoal: false, canSchedule: false }), ['photos'])
  assert.deepEqual(composerPlusActions({ canAttach: false, canSetGoal: true, canSchedule: true }), ['goal', 'schedules'])
  assert.deepEqual(composerPlusActions({ canAttach: false, canSetGoal: false, canSchedule: false }), [])
})

test('usesComposerToolbarRow uses two-row toolbar for conversation layout or active chips', () => {
  assert.equal(usesComposerToolbarRow(true, false), true)
  assert.equal(usesComposerToolbarRow(true, true), true)
  assert.equal(usesComposerToolbarRow(false, true), true)
  assert.equal(usesComposerToolbarRow(false, false), false)
})
