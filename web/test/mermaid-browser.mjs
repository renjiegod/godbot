import assert from 'node:assert/strict'
import { fileURLToPath } from 'node:url'
import { build } from 'esbuild'
import { openBrowser } from '../../test/e2e/host.mjs'

const dir = fileURLToPath(new URL('..', import.meta.url))
const { outputFiles: [fixture] } = await build({
  absWorkingDir: dir, bundle: true, write: false, minify: true,
  alias: { react: 'react', 'react-dom': 'react-dom' },
  loader: { '.css': 'text' },
  stdin: { resolveDir: dir, contents: `
    import { createElement as h } from 'react'
    import { flushSync } from 'react-dom'
    import { createRoot } from 'react-dom/client'
    import { MarkdownText } from './src/primitives.js'
    const root = createRoot(document.querySelector('main'))
    window.show = text => flushSync(() => root.render(h(MarkdownText, { text, streaming: true })))
  ` },
})

const { browser } = await openBrowser()
try {
  const page = await browser.newPage()
  const unexpected = []
  const origin = 'http://127.0.0.1'
  const asset = file => fileURLToPath(new URL('../../internal/httpapi/web/assets/' + file, import.meta.url))
  await page.route('**/*', route => {
    const url = route.request().url()
    if (url === origin + '/') return route.fulfill({ contentType: 'text/html', body: '<main></main>' })
    if (url === origin + '/assets/mermaid-worker.js') return route.fulfill({ path: asset('mermaid-worker.js') })
    unexpected.push(url)
    return route.abort()
  })
  await page.goto(origin)
  await page.addScriptTag({ content: fixture.text })
  const show = value => page.evaluate(text => window.show(text), value)
  const source = 'flowchart TD\n A[开始] --> B{继续}\n B -->|是| C[完成]'
  const partial = '```mermaid\n' + source
  await show(partial)
  await page.locator('.gb-md-pre').waitFor()
  assert.equal(await page.locator('.gb-mermaid-toolbar').count(), 0)
  await show(partial + '\n```')
  const preview = page.locator('.gb-mermaid-image img')
  await preview.evaluate(img => img.decode())
  assert.ok(await preview.evaluate(img => decodeURIComponent(img.src).includes('完成')))
  await preview.click()
  await page.locator('.gb-mermaid-zoom button').last().click()
  assert.ok(await page.locator('.gb-mermaid-full').evaluate(img => img.width) > await preview.evaluate(img => img.width))
  await page.keyboard.press('Escape')
  await page.locator('.gb-mermaid-toggle').click()
  assert.equal(await page.locator('code').textContent(), source)
  await page.locator('.gb-mermaid-toggle').click()
  await preview.waitFor()
  await show('~~~mermaid\nflowchart TD\nA-->\n~~~\n\n~~~MERMAID\nsequenceDiagram\n A->>B: OK\n~~~')
  await preview.evaluate(img => img.decode())
  assert.ok(await preview.evaluate(img => decodeURIComponent(img.src).includes('sequence')))
  assert.equal(await page.locator('code').textContent(), 'flowchart TD\nA-->')
  await show('~~~mermaid\nflowchart LR\n A["<img src=https://example.invalid/x>"] --> B\n~~~')
  await preview.evaluate(img => img.decode())
  assert.equal(await page.locator('main svg, main script, main iframe').count(), 0)
  assert.deepEqual(unexpected, [])
} finally {
  await browser.close()
}
