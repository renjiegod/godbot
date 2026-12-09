import assert from 'node:assert/strict'
import test from 'node:test'
import { navigateWorkbench, parseWorkbenchLocation, remoteWorkbenchHash, workbenchHref } from '../src/shell/workbench-location.js'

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
