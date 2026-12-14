import assert from 'node:assert/strict'
import test from 'node:test'
import { createElement as h } from 'react'
import { renderToStaticMarkup } from 'react-dom/server'
import { MarkdownText } from '../src/primitives.js'
import { readWorkbenchFile, renderFileRow, WorkbenchMarkdownImages } from '../src/workbench-images.js'

test('paired Markdown keeps temporary image references off the local workbench origin', () => {
  const markdown = h(MarkdownText, { text: [
    '> **![Snapshot](/tmp/remote%20snapshot.png)**',
    '[Open snapshot](/tmp/remote%20snapshot.png)',
    '![External](https://example.test/screenshot.png)',
  ].join('\n\n') })
  const local = renderToStaticMarkup(markdown)
  assert.match(local, /src="\/tmp\/remote%20snapshot.png"/)
  assert.match(local, /href="\/tmp\/remote%20snapshot.png"/)
  for (const markdownImages of [false, true]) {
    const paired = renderToStaticMarkup(h(WorkbenchMarkdownImages.Provider, { value: { markdownImages } }, markdown))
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
  const { blob } = await readWorkbenchFile(call, { sessionId: 'part-a', path }, controller.signal, true)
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
  await assert.rejects(readWorkbenchFile(async () => ({ ...chunk, done: true }), { sessionId: 'part-a', path: '/tmp/a.png' }, controller.signal, true))
  await assert.rejects(readWorkbenchFile(async () => {
    controller.abort()
    return { ...chunk, done: false }
  }, { sessionId: 'part-a', path: '/tmp/a.png' }, controller.signal, true), { name: 'AbortError' })
})

test('only paired chats intercept local paths, including older targets without file support', () => {
  const markdown = h(MarkdownText, { text: [
    '[Plan](./plan.md)', '[Code](/home/team/plan.go#L2)', '[Bare](report.pdf)',
    '[File URI](file:///home/team/file.md)', '![Result](图.png)', '![Escaped](./a%20b.jpg)',
    '[Reference][doc]', '[Web](https://example.test/page)', '[Bot](https://godbot.invalid/bot)',
    '[Anchor](#end)', '[Invalid](javascript:bad)', '[doc]: docs/manual.md',
  ].join('\n\n') })
  const local = renderToStaticMarkup(markdown)
  assert.match(local, /href=".\/plan.md"/)
  assert.match(local, /src=".\/a%20b.jpg"/)
  for (const chatFiles of [true, false]) {
    const paired = renderToStaticMarkup(h(WorkbenchMarkdownImages.Provider, { value: { chatFiles } },
      renderFileRow({ kind: 'bot', filePart: 'earlier', seq: 7 }, 'key', () => markdown)))
    assert.doesNotMatch(paired, /plan\.md|plan\.go|report\.pdf|file:\/|href="docs\/manual\.md|a%20b|javascript:|<img/)
    assert.match(paired, /<button[^>]*>Plan<\/button>/)
    assert.match(paired, /href="https:\/\/example.test\/page"/)
    assert.match(paired, /href="https:\/\/godbot.invalid\/bot"/)
    assert.match(paired, /href="#end"/)
    assert.equal((paired.match(/<button/g) ?? []).length, 7)
  }
})

test('chat files are scoped to the message, sanitize filenames and never create an active document', async () => {
  const target = { sessionId: 'old', seq: 9, path: './report.html' }
  const signal = new AbortController().signal
  const call = async (endpoint, request, passedSignal) => {
    assert.equal(endpoint, 'workbench-chat-file')
    assert.equal(signal, passedSignal)
    assert.deepEqual(request, { ...target, offset: 0 })
    return { mime: 'text/html', name: '../report.html', bytes: btoa('<b>test</b>'), size: 11, nextOffset: 11, version: 'abc', done: true }
  }
  const { name, blob } = await readWorkbenchFile(call, target, signal)
  assert.equal(blob.type, 'application/octet-stream')
  assert.equal(name, 'report.html')
  assert.equal(await blob.text(), '<b>test</b>')
})

test('chat file reader rejects oversized, inconsistent and empty non-final chunks', async () => {
  const target = { sessionId: 'old', seq: 0, attachmentId: 'attachment' }
  const signal = new AbortController().signal
  const chunk = { mime: 'text/plain', name: 'a.txt', bytes: btoa('a'), size: 2, nextOffset: 1, version: 'abc', done: false }
  for (const fault of [{ version: 'def' }, { mime: 'image/png' }, { name: 'b.txt' }, { size: 3, done: false },
    { bytes: '', done: false, nextOffset: 1 }, { size: 17 * 1024 * 1024, done: false }]) {
    await assert.rejects(readWorkbenchFile(async (_, fields) => {
      assert.equal(fields.sessionId, 'old')
      assert.equal(fields.attachmentId, 'attachment')
      return !fields.offset ? chunk : { ...chunk, nextOffset: 2, done: true, ...fault }
    }, target, signal))
  }
})
