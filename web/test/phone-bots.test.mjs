import assert from 'node:assert/strict'
import { test } from 'node:test'
import { createElement as h } from 'react'
import { renderToStaticMarkup as render } from 'react-dom/server'
import { createLocaleService } from '../src/shell/cordis-shim.js'
import { installLocale } from '../../src/client/team-ui/i18n.js'
import { PhoneBotEditor, PhoneBotList, PhoneBotsButton, phoneAgents, phoneBotDraft, phoneBotUpdate } from '../src/shell/PhoneBots.js'

const bot = {
  workspace: '1'.repeat(64), id: 'same-id', version: 'v1', name: 'Orbit',
  model: 'local-codex-cli/default', permission: 'workspace-write', instructions: 'Private instructions',
}

test('phone Bots stay separate from chat navigation even with duplicate names and IDs', () => {
  assert.match(render(h(PhoneBotsButton, { wide: true })), />Phone Bots</)
  assert.match(render(h(PhoneBotsButton, { wide: false })), /aria-label="Phone Bots"/)
  const second = { ...bot, workspace: '2'.repeat(64) }
  const html = render(h(PhoneBotList, { bots: [bot, second], unavailable: 1 }))
  assert.equal((html.match(/data-phone-bot-id="same-id"/g) ?? []).length, 2)
  assert.match(html, /11111111/)
  assert.match(html, /22222222/)
  assert.match(html, /Codex CLI · CLI default · Workspace/)
  assert.match(html, /could not be read/)
  assert.doesNotMatch(html, /data-bot-id|data-session-id|href=|Private instructions/)
  assert.match(render(h(PhoneBotList, { bots: [] })), /choose an Agent on this computer/)
  assert.doesNotMatch(render(h(PhoneBotList, { bots: [], unavailable: 1 })), /No phone Bots/)
})

test('the phone editor uses the original workspace and preserves settings if the Agent is missing', () => {
  const locale = createLocaleService()
  locale.setLanguage('zh')
  const dispose = installLocale(locale)
  try {
    assert.match(render(h(PhoneBotsButton, { wide: true })), />手机 Bot</)
    const html = render(h(PhoneBotEditor, { bot }))
    assert.match(html, /手机工作台 · 11111111/)
    assert.match(html, /Private instructions/)
    assert.match(html, /value="workspace-write" selected=""/)
    assert.match(html, /value="local-codex-cli\/default" disabled="" selected=""/)
    assert.match(html, /type="submit"[^>]*disabled/)
    assert.doesNotMatch(html, /name="workDir"|name="phoneControl"|name="accountProfileId"/)
  } finally { dispose() }
})

test('phone updates are scoped, versioned deltas and never copy the entire Bot', () => {
  const initial = { ...bot, instructions: 'Keep trailing whitespace  ', phoneControl: { enabled: true } }
  const draft = phoneBotDraft(initial)
  assert.equal(phoneBotUpdate(initial, draft), null)
  assert.equal(phoneBotUpdate(initial, { ...draft, name: '   ' }), null)
  const changes = { name: 'New', role: 'Field', permission: 'read-only', memoryOff: true }
  assert.deepEqual(phoneBotUpdate(initial, { ...draft, ...changes, name: ' New ', workDir: '/tmp' }), {
    workspace: bot.workspace, id: bot.id, version: bot.version, changes,
  })
  assert.deepEqual(phoneBotUpdate(bot, { ...phoneBotDraft(bot), instructions: '' }).changes, { instructions: '' })
})

test('only local, non-sandbox Agents are selectable and changing Agent requires confirmation', () => {
  const routes = phoneAgents({
    detected: [
      { route: 'local-codex-cli', signedIn: true }, { route: 'local-claude-code', signedIn: false },
      { route: 'local-sandbox-codex' }, { route: 'local-opencode', sandbox: true },
      { route: 'local-opencode', accountProfileId: 'profile' }, { route: 'openai' },
    ],
    custom: [{ route: 'local-acp-custom' }],
  })
  assert.deepEqual(routes.map(agent => agent.route), ['local-codex-cli', 'local-acp-custom'])
  const draft = { ...phoneBotDraft(bot), model: 'local-acp-custom/default', memoryMode: 'auto' }
  assert.equal(phoneBotUpdate(bot, draft, false), null)
  assert.deepEqual(phoneBotUpdate(bot, draft, true).changes, {
    model: draft.model, memoryMode: 'auto', changeEngine: true,
  })
  const sameAgent = { model: 'local-codex-cli/alternate', effort: 'high' }
  assert.deepEqual(phoneBotUpdate(bot, { ...phoneBotDraft(bot), ...sameAgent }, false).changes, sameAgent)
})
