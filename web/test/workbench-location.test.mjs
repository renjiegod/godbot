import assert from 'node:assert/strict'
import test from 'node:test'
import { navigateWorkbench, parseWorkbenchChat, parseWorkbenchLocation, phoneParentHash, phoneWorkbenchHash, remoteWorkbenchHash, workbenchChatHash, workbenchChatTarget, workbenchHref } from '../src/shell/workbench-location.js'

const origin = 'http://127.0.0.1:3090'
const peer = 'd-0123456789abcdefghijkl'
const location = path => parseWorkbenchLocation(origin + path)

test('a remote route preserves its destination and inner query', () => {
  const hash = '#/godbot/work/GB-5?phase=history'
  assert.deepEqual(location('/?panel=remote-session' + remoteWorkbenchHash(peer, hash)), {
    isRemote: true, peerId: peer, hash, panel: 'remote-session', cluster: 'workers', clusterCard: '', device: '',
  })
  assert.equal(location('/#/godbot/remote/unknown').peerId, '')
  assert.equal(location('/#/godbot/remote').isRemote, true)
  assert.equal(location('/#/godbot/remote-help').isRemote, false)
})

test('control panels keep the underlying chat or board URL', () => {
  const hash = '#/godbot/chat/name%2Fvalue/part/chat%3F1'
  const current = origin + '/?lang=en' + hash
  const cluster = workbenchHref(current, { panel: 'cluster', cluster: 'dispatch' })
  assert.equal(cluster, '/?lang=en&panel=cluster&cluster=dispatch' + hash)
  assert.equal(location(cluster).cluster, 'dispatch')
  const desktop = workbenchHref(origin + cluster, { panel: 'desktop', device: peer })
  assert.equal(desktop, '/?lang=en&panel=desktop&device=' + peer + hash)
  assert.equal(location(desktop).device, peer)
  assert.equal(workbenchHref(origin + desktop, { panel: '' }), '/?lang=en' + hash)
  assert.equal(location('/?panel=remote-session' + hash).panel, '')
  assert.equal(location('/?panel=inbox' + remoteWorkbenchHash(peer)).panel, '')
  assert.equal(location('/?panel=desktop&device=local' + hash).device, 'local')
  assert.equal(location('/?panel=cluster&cluster=dispatch&clusterCard=GB-5#/godbot/work/GB-5').clusterCard, 'GB-5')
})

test('phone chat URLs scope a Bot and conversation to a workspace, never a desktop or peer', () => {
  const hash = workbenchChatHash('same/id', 'first part')
  const workspace = 'abcdef01'.repeat(8)
  const route = location('/?panel=desktop' + phoneWorkbenchHash(workspace, hash))
  assert.equal(route.isPhone, true)
  assert.equal(route.isRemote, false)
  assert.equal(route.peerId, '')
  assert.equal(route.workspace, workspace)
  assert.equal(route.panel, '')
  assert.equal(route.hash, hash)
  assert.deepEqual(parseWorkbenchChat(route.hash), { sessionId: 'same/id', partId: null, conversationId: 'first part' })
  for (const invalid of ['', '..', peer, 'a'.repeat(65), 'abc%2Ffoo']) {
    const bad = location('/#/godbot/phone/' + invalid + '/chat/same')
    assert.equal(bad.isPhone, true)
    assert.equal(bad.workspace, '')
    assert.equal(bad.peerId, '')
  }
  assert.equal(location('/#/godbot/chat/phone').isPhone, undefined)
})

test('a remote phone route keeps both identities and returns to the correct workbench', () => {
  const workspace = 'ac'.repeat(32)
  const chat = workbenchChatHash('same/name', 'a+b')
  const url = phoneWorkbenchHash(workspace, chat, peer)
  const route = location('/?panel=desktop' + url)
  assert.equal(url, remoteWorkbenchHash(peer, phoneWorkbenchHash(workspace, chat)))
  assert.equal(route.isRemote, true)
  assert.equal(route.isPhone, true)
  assert.equal(route.peerId, peer)
  assert.equal(route.workspace, workspace)
  assert.equal(route.panel, '')
  assert.equal(route.hash, chat)
  const parent = '#/godbot/work/GB-1?phase=history'
  const state = { godbotLocalHash: chat, godbotPhoneParent: { peerId: peer, hash: parent } }
  assert.equal(phoneParentHash(route, state), remoteWorkbenchHash(peer, parent))
  assert.equal(phoneParentHash(route, null), remoteWorkbenchHash(peer))
  assert.equal(phoneParentHash(location('/' + phoneWorkbenchHash(workspace, chat)), state), chat)
  state.godbotPhoneParent.peerId = 'another'
  assert.equal(phoneParentHash(route, state), remoteWorkbenchHash(peer))
  for (const invalid of ['', 'missing', 'a'.repeat(65)]) {
    const bad = location('/' + phoneWorkbenchHash(invalid, chat, peer))
    assert.equal(bad.isRemote && bad.isPhone, true)
    assert.equal(bad.workspace, '')
    assert.equal(bad.peerId, peer)
    const noPeer = location('/' + phoneWorkbenchHash(workspace, chat, invalid))
    assert.equal(noPeer.isRemote && noPeer.isPhone, true)
    assert.equal(noPeer.peerId, '')
  }
})

test('an opened panel can return through browser history and a direct link closes in place', () => {
  const browser = new EventTarget()
  browser.location = { href: origin + '/#/godbot/agents' }
  const calls = []
  browser.history = {
    state: null,
    pushState(state, _, href) {
      this.state = state
      browser.location.href = origin + href
      calls.push(['push', href])
    },
    replaceState(state, _, href) {
      this.state = state
      browser.location.href = origin + href
      calls.push(['replace', href])
    },
    back() { calls.push(['back']) },
  }
  let notifications = 0
  browser.addEventListener('godbot:location', () => { notifications += 1 })

  navigateWorkbench({ panel: 'workbenches' }, {}, browser)
  navigateWorkbench({ panel: '' }, { replace: true, backToPanelParent: true }, browser)
  assert.deepEqual(calls, [['push', '/?panel=workbenches#/godbot/agents'], ['back']])

  browser.history.state = null
  navigateWorkbench({ panel: '' }, { replace: true, backToPanelParent: true }, browser)
  assert.deepEqual(calls.at(-1), ['replace', '/#/godbot/agents'])
  navigateWorkbench({ panel: '' }, {}, browser)
  assert.equal(notifications, 2)
})


test('a paired active chat follows its conversation through a part change and becoming background', () => {
  const id = 'bot-1'
  const hash = workbenchChatHash(id, 'first part')
  const route = () => parseWorkbenchChat(location('/' + remoteWorkbenchHash(peer, hash)).hash)
  assert.equal(hash, '#/godbot/chat/bot-1?conversation=first+part')
  const first = { id, sessionId: 'old', conversations: [{ id: 'first part', head: 'old', parts: ['old'] }] }
  assert.equal(workbenchChatTarget(first, false, route()).sessionId, 'old')
  const next = { id, sessionId: 'other', conversations: [
    { id: 'other', head: 'other', parts: ['other'] },
    { id: 'first part', head: 'new', parts: ['old', 'new'], background: true },
  ] }
  assert.deepEqual(workbenchChatTarget(next, false, route()), {
    sessionId: 'new', activePartId: 'other', isArchivedPart: false, conversationId: 'first part', threadHead: 'new',
  })
  const history = parseWorkbenchChat('#/godbot/chat/bot-1/part/old?conversation=first+part')
  assert.deepEqual(workbenchChatTarget(next, false, history), {
    sessionId: 'old', activePartId: 'other', isArchivedPart: true, conversationId: 'first part', threadHead: undefined,
  })
  const legacy = parseWorkbenchChat(workbenchChatHash(id))
  assert.equal(workbenchChatTarget({ id, sessionId: 'legacy-head' }, false, legacy).sessionId, 'legacy-head')
  assert.equal(workbenchChatTarget({ id, sessionId: 'legacy-head' }, false, route()), null)
})
