import assert from 'node:assert/strict'
import test from 'node:test'
import { createBotBrowsers } from '../../src/client/team-ui/bot-browsers.js'
import { createSource } from '../../src/client/team-ui/sources.js'

const bounds = { left: 0, top: 0, width: 360, height: 640 }

test('disposing the renderer before native create finishes leaves the tab hidden', async () => {
  const started = Promise.withResolvers()
  const created = Promise.withResolvers()
  const placements = []
  const browsers = createBotBrowsers({
    createSource,
    bridge: { views: {
      create() { started.resolve(); return created.promise },
      async place(...args) { placements.push(args) },
      async sync() { throw new Error('The discarded renderer must not sync') },
    } },
  })
  const tabId = browsers.openTab('helper')
  const showing = browsers.show(tabId, bounds)
  await started.promise
  browsers.dispose()
  const before = browsers.pages.getSnapshot()
  created.resolve()
  await showing

  assert.deepEqual(placements, [[tabId, bounds, false]])
  assert.equal(browsers.pages.getSnapshot(), before)
  assert.deepEqual(browsers.openPages(), {})
})

test('a native sync response cannot show a tab again after disposal', async () => {
  const started = Promise.withResolvers()
  const synced = Promise.withResolvers()
  const placements = []
  const browsers = createBotBrowsers({
    createSource,
    bridge: { views: {
      async create() {},
      async place(...args) { placements.push(args) },
      sync() { started.resolve(); return synced.promise },
    } },
  })
  const tabId = browsers.openTab('helper')
  const showing = browsers.show(tabId, bounds)
  await started.promise
  browsers.dispose()
  const before = browsers.pages.getSnapshot()
  synced.resolve([{ tabId, url: 'https://example.com/', title: 'Page', loading: false }])
  await showing

  assert.deepEqual(placements, [[tabId, bounds, true], [tabId, bounds, false]])
  assert.equal(browsers.pages.getSnapshot(), before)
  assert.deepEqual(browsers.openPages(), {})
})
