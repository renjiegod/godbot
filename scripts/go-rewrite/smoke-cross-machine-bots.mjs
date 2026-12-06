// Two writable hosts, separate model fixtures and one loopback account relay.
// Supply --browser to compose the source message using the actual Web @ picker.
import assert from 'node:assert/strict'
import { spawn } from 'node:child_process'
import { randomUUID } from 'node:crypto'
import { mkdir, mkdtemp, rm } from 'node:fs/promises'
import { tmpdir } from 'node:os'
import { join, resolve } from 'node:path'
import { openBrowser, until } from '../../test/e2e/host.mjs'
import { startModel } from '../../test/e2e/model.mjs'
import { startRelay } from '../../test/e2e/phone-relay.mjs'

const [hostPath, relayPath, ...flags] = process.argv.slice(2)
if (!hostPath || !relayPath || flags.some(flag => flag !== '--browser')) {
  throw new Error('Usage: smoke-cross-machine-bots.mjs GODBOT_BIN RELAY_BIN [--browser]')
}
const bin = resolve(hostPath)
process.env.GODBOT_RELAY_BIN = resolve(relayPath)
const scratch = await mkdtemp(join(tmpdir(), 'godbot-cross-machine-'))
const cleanup = []
const modelName = 'deepseek-official/deepseek-flash'

async function startHost(name, relay) {
  const home = join(scratch, name)
  await mkdir(home, { mode: 0o700 })
  const model = await startModel()
  cleanup.push(() => model.close())
  const child = spawn(bin, ['serve', '--writable', '--listen', '127.0.0.1:0', '--no-open', '--phone-relay', relay.url], {
    cwd: home, stdio: ['ignore', 'pipe', 'pipe'], env: {
      HOME: home, GODBOT_HOME: home, TMPDIR: scratch, LANG: 'en_US.UTF-8', SHELL: '/bin/sh', PATH: '/usr/bin:/bin',
      GODBOT_UPDATE_CHECK: '0', GODBOT_TEST: '1', GODBOT_VAULT_FILE: join(home, 'vault.json'),
      GODBOT_SECRETS_PASSPHRASE: 'disposable-smoke', DEEPSEEK_API_KEY: 'fixture-key', DEEPSEEK_BASE_URL: model.url,
    },
  })
  const closed = new Promise(resolve => { child.once('error', resolve); child.once('close', resolve) })
  cleanup.push(async () => {
    if (child.exitCode == null && child.signalCode == null) {
      child.kill('SIGTERM')
      const timer = setTimeout(() => child.kill('SIGKILL'), 3000)
      try { await closed } finally { clearTimeout(timer) }
    }
  })
  let output = ''
  child.stdout.setEncoding('utf8').on('data', data => { output = (output + data).slice(-4096) })
  child.stderr.resume()
  const login = await until(() => output.match(/http:\/\/127\.0\.0\.1:\d+\/\?token=[\w-]+/)?.[0], name + ' owner login')
  const origin = new URL(login).origin
  const auth = await fetch(login, { redirect: 'manual' })
  assert.equal(auth.status, 303)
  const cookie = auth.headers.getSetCookie()[0].split(';')[0]
  const post = async (path, data) => {
    const res = await fetch(origin + '/api/godbot/' + path, { method: 'POST',
      headers: { origin, cookie, 'content-type': 'application/json' }, body: JSON.stringify(data), signal: AbortSignal.timeout(45_000) })
    const reply = await res.json()
    if (!res.ok || !reply.ok) throw new Error(`${name} ${path}: ${reply.error?.message || res.status}`)
    return reply.value
  }
  return { model, origin, cookie,
    account: (action, args) => post('rpc/account', { action, ...args }),
    team: (endpoint, payload = {}) => post('team', { endpoint, payload }) }
}

const tool = (id, name, input) => [{ type: 'tool_use', id, name, input }]
const textOf = value => typeof value === 'string' ? value : JSON.stringify(value ?? '')
const lastInput = body => body.messages.findLast(message => message.role === 'user')?.content
const createBot = (host, name) => host.team('create-bot', { name, model: modelName })

async function sendFromPicker(host, sender, recipient, machine, target, task) {
  const { browser } = await openBrowser()
  cleanup.push(() => browser.close())
  const context = await browser.newContext({ viewport: { width: 1280, height: 900 }, locale: 'en-US' })
  const [name, value] = host.cookie.split('=')
  await context.addCookies([{ url: host.origin, name, value, httpOnly: true }])
  const page = await context.newPage()
  await page.goto(host.origin + '/', { waitUntil: 'domcontentloaded' })
  await page.locator(`[data-bot-id="${sender.id}"]`).click()
  const editor = page.locator('[role=textbox][contenteditable=true]')
  await editor.click()
  await page.keyboard.insertText('@' + recipient.name.split(' ')[0])
  const menu = page.getByRole('listbox')
  const remote = menu.getByRole('group', { name: `${machine.name} · Remote reviewers`, exact: true })
  const local = menu.getByRole('group', { name: /Local reviewers$/ })
  await local.getByRole('option').filter({ hasText: recipient.name }).waitFor()
  await remote.getByRole('option').filter({ hasText: recipient.name }).click()
  const raw = await editor.locator('[data-remote-bot-mention]').getAttribute('data-remote-bot-mention')
  assert.ok(raw.endsWith(`](${target})`))
  await page.keyboard.insertText(task)
  await page.locator('[data-composer-card] .gb-cmp-send').click()
  return raw
}

try {
  const relay = await startRelay(scratch, () => {})
  cleanup.push(() => relay.close())
  const a = await startHost('Sender', relay)
  const b = await startHost('Receiver', relay)
  const credentials = { server: relay.url, username: 'smoke-' + randomUUID(), password: randomUUID() }
  await a.account('register', { ...credentials, name: 'Office' })
  await b.account('login', { ...credentials, name: 'Studio' })
  const sameName = 'Review Bot'
  const sender = await createBot(a, 'Dispatch Bot')
  const localTwin = await createBot(a, sameName)
  const recipient = await createBot(b, sameName)
  await a.team('section-save', { name: 'Local reviewers', items: [localTwin.id] })
  await b.team('section-save', { name: 'Remote reviewers', items: [recipient.id] })
  const sourceSession = sender.sessionId || sender.id
  const peer = await until(async () => {
    const directory = await a.team('bot-directory', { sessionId: sourceSession })
    return directory.machines.find(machine => machine.name === 'Studio' && machine.bots?.some(bot => bot.id === recipient.id))
  }, 'remote account machine and its bot directory')
  const remote = peer.bots.find(bot => bot.id === recipient.id)
  assert.equal(remote.sectionName, 'Remote reviewers')
  assert.equal(remote.target, `godbot://bot/${peer.id}/${encodeURIComponent(recipient.id)}`)
  const task = 'Verify cross-machine handoff ' + randomUUID()
  const childTask = 'Check remote inventory ' + randomUUID()
  const answer = 'Inventory verified ' + randomUUID()
  const final = 'Received remote inventory ' + randomUUID()
  const requestId = randomUUID()
  const observed = { listed: false, sent: false, arrived: 0, replied: false }
  let remoteSession

  b.model.reply = (body, call) => {
    const input = textOf(lastInput(body))
    if (input.includes(childTask)) {
      observed.arrived++
      remoteSession = call.sessionId
      return answer
    }
    return 'Ready.'
  }
  a.model.reply = (body, call) => {
    if (call.sessionId !== sourceSession) return 'Ready.'
    const input = textOf(lastInput(body))
    if (input.includes(answer)) {
      assert.ok(input.includes('[Reply from'), 'a delegated reply started the source bot again')
      observed.replied = true
      return final
    }
    if (input.includes('toolu_remote_directory') && !observed.sent) {
      assert.ok(input.includes(remote.target), 'list_bots returned the qualified tool target')
      assert.ok(input.includes('Studio') && input.includes('Remote reviewers'), 'list_bots described the machine and section')
      observed.sent = true
      return tool('toolu_remote_send', 'message_bot', { to: remote.target, message: childTask, request_id: requestId })
    }
    if (input.includes(task) && !observed.listed) {
      assert.ok(input.includes(remote.target), 'the source model received the selected recipient')
      assert.ok(body.tools?.some(entry => entry.name === 'list_bots') && body.tools.some(entry => entry.name === 'message_bot'))
      observed.listed = true
      return tool('toolu_remote_directory', 'list_bots', {})
    }
    return 'Ready.'
  }
  if (flags.includes('--browser')) {
    await sendFromPicker(a, sender, recipient, peer, remote.target, task)
  } else {
    await a.team('send', { sessionId: sourceSession, requestId: randomUUID(), text: `@[${recipient.name} · ${peer.name}](${remote.target}) ${task}` })
  }
  await until(() => {
    if (a.model.error || b.model.error) throw a.model.error || b.model.error
    return observed.replied
  }, 'message_bot delivery and reply to the source conversation', 75_000)
  assert.deepEqual(observed, { listed: true, sent: true, arrived: 1, replied: true })
  await until(async () => (await a.team('chat', { botId: sender.id, partId: sourceSession })).items.some(item => item.kind === 'bot' && item.text?.includes(final)), 'source reply persisted')
  const destination = await b.team('chat', { botId: recipient.id, partId: remoteSession, includeDelegated: true })
  assert.ok(destination.items.some(item => item.kind === 'bot' && item.text?.includes(answer)), 'recipient reply persisted on the intended bot')
  const twin = (await a.team('state')).bots.find(bot => bot.id === localTwin.id)
  const twinSessions = new Set([twin.id, twin.sessionId, ...(twin.conversations ?? []).flatMap(conversation => conversation.parts ?? [])])
  assert.ok(!a.model.calls.some(call => twinSessions.has(call.sessionId) && textOf(lastInput(call.body)).includes(childTask)), 'the local namesake did not receive the remote delivery')
  console.log('PASS cross-machine bot discovery, qualified recipient, model tool execution, recipient turn and durable reply' + (flags.includes('--browser') ? ', Web @ picker' : ''))
} finally {
  try { for (const close of cleanup.reverse()) await close() } finally { await rm(scratch, { recursive: true, force: true }) }
}
