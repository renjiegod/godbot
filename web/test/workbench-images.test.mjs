import assert from 'node:assert/strict'
import test from 'node:test'
import { createElement as h } from 'react'
import { renderToStaticMarkup } from 'react-dom/server'
import { MarkdownText } from '../src/primitives.js'
import { readWorkbenchImage, WorkbenchMarkdownImages } from '../src/workbench-images.js'

test('paired Markdown keeps temporary image references off the local workbench origin', () => {
  const markdown = h(MarkdownText, { text: [
    '> **![Snapshot](/tmp/remote%20snapshot.png)**',
    '[Open snapshot](/tmp/remote%20snapshot.png)',
    '![External](https://example.test/screenshot.png)',
  ].join('\n\n') })
  const local = renderToStaticMarkup(markdown)
  assert.match(local, /src="\/tmp\/remote%20snapshot.png"/)
  assert.match(local, /href="\/tmp\/remote%20snapshot.png"/)
  for (const read of [null, () => assert.fail('render must not call the remote host')]) {
    const paired = renderToStaticMarkup(h(WorkbenchMarkdownImages.Provider, { value: { read } }, markdown))
    assert.doesNotMatch(paired, /\/tmp\//)
    assert.match(paired, /Snapshot/)
    assert.match(paired, /Open snapshot/)
    assert.match(paired, /src="https:\/\/example.test\/screenshot.png"/)
  }
})

test('paired Markdown reads a published snapshot in version-bound chunks', async () => {
  const controller = new AbortController()
  const calls = []
  const call = async (endpoint, request, signal) => {
    assert.equal(signal, controller.signal)
    calls.push({ endpoint, ...request })
    const first = request.offset === 0
    return {
      mime: 'image/png', size: 5, version: 'image-version',
      bytes: btoa(first ? 'abc' : 'de'), nextOffset: first ? 3 : 5, done: !first,
    }
  }
  const path = '/tmp/remote%20snapshot.png'
  const blob = await readWorkbenchImage(call, 'part-a', path, controller.signal)
  assert.equal(blob.type, 'image/png')
  assert.equal(await blob.text(), 'abcde')
  assert.deepEqual(calls, [
    { endpoint: 'markdown-image', sessionId: 'part-a', path, offset: 0 },
    { endpoint: 'markdown-image', sessionId: 'part-a', path, offset: 3, version: 'image-version' },
  ])
})

test('paired Markdown rejects incomplete and aborted reads', async () => {
  const controller = new AbortController()
  const chunk = { mime: 'image/png', size: 2, version: 'image-version', bytes: btoa('a'), nextOffset: 1 }
  await assert.rejects(readWorkbenchImage(async () => ({ ...chunk, done: true }), 'part-a', '/tmp/a.png', controller.signal))
  await assert.rejects(readWorkbenchImage(async () => {
    controller.abort()
    return { ...chunk, done: false }
  }, 'part-a', '/tmp/a.png', controller.signal), { name: 'AbortError' })
})
