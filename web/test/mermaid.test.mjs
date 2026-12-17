import assert from 'node:assert/strict'
import test from 'node:test'
import { createElement as h } from 'react'
import { renderToStaticMarkup } from 'react-dom/server'
import { MarkdownText } from '../src/primitives.js'
import { queueMermaid } from '../../src/shared/mermaid.js'

const render = text => renderToStaticMarkup(h(MarkdownText, { text, streaming: true }))

test('only complete Mermaid fences opt into a preview, including nested and tilde blocks', () => {
  for (const text of [
    '```mermaid\nflowchart LR\nA-->B\n```\n\nMore text',
    '> ~~~ Mermaid title\n> flowchart LR\n> A-->B\n> ~~~~',
    '- sample\n\n  ````MERMAID\n  flowchart LR\n  A-->B\n  ````',
  ]) {
    assert.match(render(text), /gb-mermaid-toolbar/)
    assert.match(render(text), /A--&gt;B/)
  }
  for (const body of ['js\nA-->B\n```', 'mermaid2\nA-->B\n```', 'mermaid\nA-->B', 'mermaid\nA-->B\n~~~',
    '`mermaid\nA-->B\n```', 'mermaid\n\n```', 'mermaid\n' + 'a'.repeat(50001) + '\n```']) {
    const html = render('```' + body)
    assert.doesNotMatch(html, /gb-mermaid/)
    assert.match(html, /gb-md-pre/)
  }
})

test('leaving a chat cancels queued diagrams and releases the active renderer only once', () => {
  const starts = []
  const first = queueMermaid(() => starts.push(1))
  const second = queueMermaid(() => starts.push(2))
  const third = queueMermaid(() => starts.push(3))
  assert.deepEqual(starts, [1])
  second()
  first()
  first()
  assert.deepEqual(starts, [1, 3])
  third()
})
