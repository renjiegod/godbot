import assert from 'node:assert/strict'
import test from 'node:test'
import { createLocalNavigation } from '../src/shell/local-navigation.js'
import { indexRoster, createSource } from '../../src/client/team-ui/sources.js'
import { parseWorkspaceHash, settingsPageHash, workBoardPageHash, workspaceChatHash } from '../../src/team/workspace-routes.js'

test('round-trips archived first conversations, named board views, and automation locations', () => {
  assert.deepEqual(parseWorkspaceHash(workspaceChatHash('bot/a', 'bot/a')), { chat: { sessionId: 'bot/a', partId: 'bot/a' } })
  const viewId = '2d84153b-121e-4e4b-98e1-c6a22ada14c6'
  const comment = '3091a886-2798-4048-89da-0b2abcd587ed'
  const board = { id: 'GB-123', comment, viewId, filters: { tab: 'history', owner: 'bot/a' } }
  assert.deepEqual(parseWorkspaceHash(workBoardPageHash(board)), { workBoard: board })
  assert.deepEqual(parseWorkspaceHash(workBoardPageHash({ taskId: 'task/one' })), { workBoard: { taskId: 'task/one' } })
  const automation = { scope: 'bot/a', tab: 'message', item: 'message/one', history: '1' }
  assert.deepEqual(parseWorkspaceHash(settingsPageHash('automation', automation)), { settings: { page: 'automation', id: automation } })
  assert.deepEqual(parseWorkspaceHash('#/godbot/teams'), { settings: { page: 'tasks', id: null } })
  assert.deepEqual(parseWorkspaceHash('#/godbot/chat/%'), {})
})

test('restores the latest location after boot and skips replay of user navigation', async () => {
  const roster = createSource({ ready: false })
  const ui = createSource({})
  const activeTarget = createSource({ sessionId: 'new', partId: null })
  const setTarget = (sessionId, partId = null) => activeTarget.set({ sessionId, partId })
  let openedSettings = 0
  const actions = {
    openSettings(page, id) { ++openedSettings; ui.set({ settings: { page, id } }) },
    closeSettings() { ui.set(state => ({ ...state, settings: null })) },
    openWorkBoard(workBoard) { ui.set({ workBoard }) },
    closeWorkBoard() { ui.set(state => ({ ...state, workBoard: null })) },
  }
  const entry = { inject: () => ({ actions, hooks: { roster, ui } }) }
  const ctx = {
    sessions: { activeTarget, setMainSession: setTarget, setViewedPart: setTarget },
    slots: { subscribe: () => () => {}, entries: () => [entry] },
    uiWorkspace: { openSession: setTarget },
  }
  const written = []
  const routes = createLocalNavigation(ctx, (hash, options) => written.push({ hash, options }))
  const stop = routes.bind()
  routes.receive('#/godbot/settings/phone')
  routes.receive('#/godbot/chat/bot/part/bot')
  roster.set(indexRoster({ mainBotId: 'bot', bots: [{ id: 'bot', sessionId: 'new', parts: ['bot'] }], rooms: [{ id: 'room' }] }))
  await Promise.resolve()
  assert.deepEqual(activeTarget.getSnapshot(), { sessionId: 'bot', partId: 'bot' })
  assert.equal(openedSettings, 0)
  assert.deepEqual(written, [])

  routes.navigate('#/godbot/settings/automation')
  actions.openSettings('automation', null)
  routes.receive('#/godbot/settings/automation')
  await Promise.resolve()
  assert.equal(openedSettings, 1)
  assert.equal(written.length, 1)

  routes.receive('#/godbot/work/GB-12')
  await Promise.resolve()
  assert.deepEqual(ui.getSnapshot(), { workBoard: { id: 'GB-12' } })
  routes.receive('#/godbot/chat/bot/part/new')
  await Promise.resolve()
  assert.deepEqual(activeTarget.getSnapshot(), { sessionId: 'new', partId: null })
  assert.equal(ui.getSnapshot().workBoard, null)
  assert.equal(written.length, 1)

  setTarget('room')
  await Promise.resolve()
  assert.equal(written.at(-1).hash, '#/godbot/chat/room/part/room')
  routes.receive('#/godbot/chat/toString')
  await Promise.resolve()
  assert.equal(activeTarget.getSnapshot().sessionId, 'room')
  assert.deepEqual(written.at(-1), { hash: '#/godbot/chat/room/part/room', options: { replace: true } })
  stop()
  routes.navigate('#/godbot/work')
  assert.equal(written.at(-1).hash, '#/godbot/chat/room/part/room')
})
