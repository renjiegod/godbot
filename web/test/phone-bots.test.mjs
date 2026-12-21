import assert from 'node:assert/strict'
import { test } from 'node:test'
import { createElement as h } from 'react'
import { renderToStaticMarkup as render } from 'react-dom/server'
import { createLocaleService } from '../src/shell/cordis-shim.js'
import { installLocale } from '../../src/client/team-ui/i18n.js'
import { PhoneBotEditor, PhoneBotList, PhoneBotsButton, phoneAgents, phoneBotDraft, phoneBotUpdate, phoneError, remotePhoneCall } from '../src/shell/PhoneBots.js'
import { phoneTargetText, PhoneWorkbenchFooter, phoneWorkbenchCall } from '../src/shell/phone-workbench.js'
import { WorkbenchHeader } from '../src/shell/WorkbenchControls.js'

const bot = {
  workspace: '1'.repeat(64), id: 'same-id', version: 'v1', name: 'Orbit',
  model: 'local-codex-cli/default', permission: 'workspace-write', instructions: 'Private instructions',
}

test('phone Bots have separate chat and edit actions even with duplicate names and IDs', () => {
  assert.match(render(h(PhoneBotsButton, { wide: true })), />Phone Bots</)
  assert.match(render(h(PhoneBotsButton, { wide: false })), /aria-label="Phone Bots"/)
  const second = { ...bot, workspace: '2'.repeat(64) }
  const html = render(h(PhoneBotList, { bots: [bot, second], unavailable: 1 }))
  assert.equal((html.match(/data-phone-bot-id="same-id"/g) ?? []).length, 2)
  assert.equal((html.match(/data-phone-bot-edit-id="same-id"/g) ?? []).length, 2)
  assert.match(html, /Open chats · Orbit · Phone workspace · 11111111/)
  assert.match(html, /Edit Bot · Orbit · Phone workspace · 22222222/)
  assert.match(html, /11111111/)
  assert.match(html, /22222222/)
  assert.match(html, /Codex CLI · CLI default · Workspace/)
  assert.match(html, /could not be read/)
  assert.doesNotMatch(html, /data-bot-id|data-session-id|href=|Private instructions/)
  assert.match(render(h(PhoneBotList, { bots: [] })), /choose an Agent on this computer/)
  assert.doesNotMatch(render(h(PhoneBotList, { bots: [], unavailable: 1 })), /No phone Bots/)
})

test('all phone chat reads and actions keep their original workspace, even if a request fails', async t => {
  const requests = []
  t.mock.method(globalThis, 'fetch', async (_url, { body, signal }) => {
    const request = JSON.parse(body)
    requests.push({ request, signal })
    return Response.json(request.payload.endpoint === 'send'
      ? { ok: false, error: { code: 'bot/forbidden', message: 'Denied' } }
      : { ok: true, value: true })
  })
  const first = phoneWorkbenchCall(bot.workspace)
  const second = phoneWorkbenchCall('2'.repeat(64))
  const payload = { sessionId: bot.id }
  const { signal } = new AbortController()
  assert.equal(await second('chat', payload, signal), true)
  await assert.rejects(first('send', payload), { code: 'bot/forbidden' })
  await assert.rejects(phoneWorkbenchCall('')('state', {}), /Invalid phone workspace/)
  assert.deepEqual(requests.map(row => row.request), [
    { endpoint: 'phone-workbench', payload: { workspace: '2'.repeat(64), endpoint: 'chat', payload } },
    { endpoint: 'phone-workbench', payload: { workspace: bot.workspace, endpoint: 'send', payload } },
  ])
  assert.equal(requests[0].signal, signal)
})

test('remote lookup, editing and chat stay on their addressed peer across refusals and aborts', async t => {
  const calls = []
  const peer = 'd-0123456789abcdefghijkl'
  const other = 'd-abcdefghijkl0123456789'
  const { signal } = new AbortController()
  t.mock.method(globalThis, 'fetch', async (url, { body, signal }) => {
    calls.push({ url, ...JSON.parse(body), signal })
    if (JSON.parse(body).payload?.endpoint === 'send') {
      return Response.json({ ok: false, error: { code: 'bot/forbidden', message: 'No access' } })
    }
    return Response.json({ ok: true, value: 'accepted' })
  })
  const edit = remotePhoneCall(peer)
  const send = phoneWorkbenchCall(bot.workspace, peer)
  const read = phoneWorkbenchCall(bot.workspace, other)
  const target = { workspace: bot.workspace }
  const msg = { sessionId: 'same-id', requestId: 'retry', text: 'test' }
  const changes = phoneBotUpdate(bot, { ...phoneBotDraft(bot), name: 'Updated' })
  await edit('phone-bots')
  await edit('local-agents', target)
  await edit('local-agent-models', { ...target, route: 'local-codex-cli' })
  await edit('phone-bot-update', changes)
  await read('state', {}, signal)
  await assert.rejects(send('send', msg), { code: 'bot/forbidden' })
  await assert.rejects(phoneWorkbenchCall(bot.workspace, '')('state', {}))
  assert.ok(calls.every(c => c.url === '/api/godbot/rpc/workbench' && c.action === 'phone'))
  assert.deepEqual(calls.map(c => [c.id, c.endpoint, c.payload]), [
    [peer, 'phone-bots', null], [peer, 'local-agents', target],
    [peer, 'local-agent-models', { ...target, route: 'local-codex-cli' }],
    [peer, 'phone-bot-update', changes],
    [other, 'phone-workbench', { ...target, endpoint: 'state', payload: {} }],
    [peer, 'phone-workbench', { ...target, endpoint: 'send', payload: msg }],
  ])
  assert.equal(calls.at(-2).signal, signal)
  assert.match(phoneError({ code: 'bot/unsupported' }, true), /Update Godbot on the remote computer/)
  assert.match(phoneError({ code: 'bot/forbidden' }, true), /Remote access/)
  assert.match(render(h(PhoneBotList, { bots: [], remote: true })), /No shared phone Bots/)
  assert.match(render(h(PhoneWorkbenchFooter, { wide: true, remote: true })), /Back to remote workbench/)
})

test('phone chat reuses the session toolbar without remote computer controls', () => {
  const current = { ...bot, sessionId: bot.id, nativeAgent: 'local-codex-cli',
    conversations: [{ id: bot.id, head: bot.id, parts: [bot.id] }] }
  const props = { bot: current, sessionId: bot.id, roster: {
    capabilities: ['workbench-session-v1', 'workbench-browser-v1', 'workbench-native-terminal-v1'],
    sessionForks: { [bot.id]: true },
  }, useSessions: select => select({ byId: {} }), callMachine: null, canOperate: true }
  const header = render(h(WorkbenchHeader, { ...props, actions: { forkPart() {} } }))
  assert.match(header, /New session/)
  assert.match(header, /Switch session/)
  assert.doesNotMatch(header, /原生 Agent|打开网页浏览器|Terminal &amp; desktop/)
  for (const wide of [false, true]) {
    const footer = render(h(PhoneWorkbenchFooter, { wide }))
    assert.match(footer, /data-phone-back=""/)
    assert.match(footer, /aria-label="Back to computer"/)
    assert.match(footer, /aria-label="Refresh"/)
  }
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

test('phone target distinguishes connection, grant and pause without granting browser access', () => {
  assert.equal(phoneTargetText(null), 'Status unavailable')
  assert.equal(phoneTargetText({ online: false, active: true }), 'Disconnected')
  assert.equal(phoneTargetText({ online: true, active: false }), 'No grant')
  assert.equal(phoneTargetText({ online: true, active: true, mode: 'view' }), 'View only')
  assert.equal(phoneTargetText({ online: true, active: true, mode: 'control' }), 'Control active')
  assert.equal(phoneTargetText({ online: true, active: true, paused: true }), 'Paused')
})
