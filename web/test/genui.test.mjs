import assert from 'node:assert/strict'
import test from 'node:test'
import { createElement as h } from 'react'
import { renderToStaticMarkup } from 'react-dom/server'
import { ChatRows } from '../../src/client/team-ui/cells.js'
import { MarkdownText } from '../src/primitives.js'

const id = 'Automation_0123456789abcdef0123456789abcdef'
const marker = '\ue200genui\ue202{"display_automation":{"automation_id":"' + id + '"}}\ue201'
const render = (text, props = {}) => renderToStaticMarkup(h(MarkdownText, { text, ...props }))

test('Web chat renders a Codex card with matching receipt, in the original reply', () => {
  const roster = { byId: { part: { id: 'bot', name: 'Bot' } }, bots: [], prefs: {} }
  const automationReceipts = [{ id: 'other', title: 'unrelated' }, { id, title: '<Summary>', schedule: 'Friday 04:45' }]
  const items = [{ kind: 'bot', text: 'Before', time: 1 },
    { kind: 'bot', text: '[Report](https://example.test)\n' + marker + '\n**After**', time: 2, automationReceipts }]
  const html = renderToStaticMarkup(h(ChatRows, { roster, sessionId: 'part', actions: {}, items }))
  assert.match(html, /Before.*>Report<\/a>.*gb-genui-automation.*&lt;Summary&gt;.*Friday 04:45.*Automation_012345.*<strong>After<\/strong>/s)
  assert.doesNotMatch(html, /unrelated|display_automation|<Summary>/)
})

test('an ID-only card needs no live tool and never changes the cached user message', () => {
  const raw = render(marker)
  assert.match(raw, /display_automation/)
  assert.match(render(marker, { botReply: true }), /gb-genui-automation.*Automation_012345/s)
  assert.equal(render(marker), raw)
  const formatted = marker.replace(':{', ':\n{')
  assert.match(render(formatted, { botReply: true }), /gb-genui-automation/)
  assert.doesNotMatch(render(formatted.slice(0, -1), { botReply: true, streaming: true }), /display_automation/)
  assert.doesNotMatch(render(marker.slice(0, -1), { botReply: true, streaming: true }), /display_automation|gb-genui-automation/)
  assert.match(render(marker.slice(0, -1), { botReply: true }), /display_automation/)
  assert.match(render('~~~json\n' + marker + '\n~~~', { botReply: true }), /<code>.*display_automation/)
})
