import assert from 'node:assert/strict'
import { fileURLToPath } from 'node:url'
import { build } from 'esbuild'
import manifest from '../package.json' with { type: 'json' }
import { openBrowser } from '../../test/e2e/host.mjs'

const webDir = fileURLToPath(new URL('..', import.meta.url))
const { outputFiles: [fixture] } = await build({
  absWorkingDir: webDir,
  stdin: { resolveDir: webDir, contents: `
    import { createElement as h } from 'react'
    import { flushSync } from 'react-dom'
    import { createRoot } from 'react-dom/client'
    import { ContextMenu } from '../src/client/team-ui/context-menu.js'
    import { createSource, EMPTY_ROSTER, indexRoster } from '../src/client/team-ui/sources.js'
    import { createStoreHook } from './src/shell/cordis-shim.js'

    const menu = { kind: 'bot', id: 'worker', x: 30, y: 40 }
    const bot = { id: 'worker', name: 'Worker' }
    const roster = createSource(indexRoster({ ...EMPTY_ROSTER, bots: [bot] }))
    const work = createSource({ waiting: {} })
    const useRoster = createStoreHook(roster)
    const useWork = createStoreHook(work)
    const actions = { closeMenu() {}, abandonWork(id) { window.abandonedWork = id } }

    function Fixture() {
      const snapshot = useRoster()
      return h('main', null, h('span', null, 'Sidebar stays mounted'),
        h(ContextMenu, { menu, roster: snapshot, actions, useWork }))
    }

    createRoot(document.querySelector('#root')).render(h(Fixture))
    window.startWaiting = () => work.set({ waiting: { worker: { waits: [{ id: 'wait-1', name: 'Reviewer' }] } } })
    // A state update can remove the Bot before the already-open menu unmounts.
    window.removeBot = () => flushSync(() => roster.set(indexRoster(EMPTY_ROSTER)))
  ` },
  bundle: true,
  write: false,
  minify: true,
  conditions: ['godbot-standalone'],
  alias: Object.fromEntries(Object.keys(manifest.dependencies).map(name => [name, name])),
  loader: { '.css': 'text' },
  define: { 'process.env.NODE_ENV': '"production"' },
})

const { browser } = await openBrowser()
try {
  const page = await browser.newPage()
  const errors = []
  page.on('pageerror', error => errors.push(error.message))
  const url = 'http://127.0.0.1/context-menu-test'
  await page.route(url, route => route.fulfill({ contentType: 'text/html', body: '<div id="root"></div>' }))
  await page.goto(url)
  await page.addScriptTag({ content: fixture.text })

  const menu = page.getByRole('menu')
  await menu.waitFor()
  const stopWaiting = menu.getByRole('menuitem', { name: /Reviewer/ })
  assert.equal(await stopWaiting.count(), 0)
  await page.evaluate(() => window.startWaiting())
  await stopWaiting.click()
  assert.equal(await page.evaluate(() => window.abandonedWork), 'wait-1')
  await page.evaluate(() => window.removeBot())
  await menu.waitFor({ state: 'hidden' })
  assert.deepEqual(errors, [], 'removing the Bot while its menu is open must not cause a render error')
  assert.equal(await page.getByText('Sidebar stays mounted').count(), 1)
} finally {
  await browser.close()
}
