// Two writable hosts, separate model fixtures and one loopback account relay.
// Use --browser for the Web @ picker, or --attachments for bidirectional files.
import assert from 'node:assert/strict'
import { spawn } from 'node:child_process'
import { randomUUID } from 'node:crypto'
import { mkdir, mkdtemp, readFile, realpath, rm, stat, writeFile } from 'node:fs/promises'
import { tmpdir } from 'node:os'
import { join, resolve, sep } from 'node:path'
import { openBrowser, until } from '../../test/e2e/host.mjs'
import { startModel } from '../../test/e2e/model.mjs'
import { startRelay } from '../../test/e2e/phone-relay.mjs'

const [hostPath, relayPath, ...flags] = process.argv.slice(2)
const attachments = flags.includes('--attachments')
const legacyFlag = flags.find(flag => flag.startsWith('--legacy-host='))
const legacyPath = legacyFlag?.slice('--legacy-host='.length)
if (!hostPath || !relayPath || flags.some(flag => !['--browser', '--attachments', legacyFlag].includes(flag)) || (legacyFlag && (!legacyPath || !attachments))) {
  throw new Error('Usage: smoke-cross-machine-bots.mjs GODBOT_BIN RELAY_BIN [--browser] [--attachments [--legacy-host=GODBOT_BIN]]')
}
const bin = resolve(hostPath)
process.env.GODBOT_RELAY_BIN = resolve(relayPath)
const scratch = await mkdtemp(join(tmpdir(), 'godbot-cross-machine-'))
const cleanup = []
const modelName = 'deepseek-official/deepseek-flash'

async function startHost(name, relay, executable = bin) {
  const home = join(scratch, name)
  const workDir = join(scratch, name + '-workspace')
  await mkdir(home, { mode: 0o700 })
  await mkdir(workDir, { mode: 0o700 })
  const model = await startModel()
  cleanup.push(() => model.close())
  const child = spawn(executable, ['serve', '--writable', '--listen', '127.0.0.1:0', '--no-open', '--phone-relay', relay.url], {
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
  return { model, origin, cookie, home, workDir,
    account: (action, args) => post('rpc/account', { action, ...args }),
    team: (endpoint, payload = {}) => post('team', { endpoint, payload }) }
}

const tool = (id, name, input) => [{ type: 'tool_use', id, name, input }]
const textOf = value => typeof value === 'string' ? value : JSON.stringify(value ?? '')
const lastInput = body => body.messages.findLast(message => message.role === 'user')?.content
const createBot = (host, name) => host.team('create-bot', { name, model: modelName, workDir: host.workDir })

async function readPromptFile(host, input, name, expected) {
  const block = input.find(block => block.text?.startsWith(`[File ${JSON.stringify(name)} (`))
  const path = block?.text.match(/verbatim read-only copy saved at ("(?:[^"\\]|\\.)*")\./)?.[1]
  assert.ok(path, `the receiving Bot got a readable handle for ${name}`)
  const received = await realpath(JSON.parse(path))
  assert.ok(received.startsWith((await realpath(host.home)) + sep + 'files' + sep), 'the file is in the receiving host attachment store')
  assert.equal((await stat(received)).mode & 0o777, 0o400, 'the attachment is immutable')
  const bytes = await readFile(received)
  assert.deepEqual(bytes, expected, `${name} arrived byte-for-byte`)
  return bytes
}

async function verifyLegacyReceiver(a, relay, credentials, sourceSession, args) {
  const old = await startHost('Legacy', relay, resolve(legacyPath))
  await old.account('login', { ...credentials, name: 'Legacy' })
  const recipient = await createBot(old, 'Legacy Review Bot')
  const remote = await until(async () => {
    const directory = await a.team('bot-directory', { sessionId: sourceSession })
    return directory.machines.find(machine => machine.name === 'Legacy')?.bots?.find(bot => bot.id === recipient.id)
  }, 'legacy Bot directory')
  const task = 'Check the legacy host ' + randomUUID()
  const blocked = 'Reject the legacy attachment ' + randomUUID()
  const plain = 'Accept the legacy plain message ' + randomUUID()
  const answer = 'Legacy plain message accepted ' + randomUUID()
  let rejected = false
  let replied = false
  let arrivals = 0
  old.model.reply = body => {
    const input = textOf(lastInput(body))
    assert.ok(!input.includes(blocked), 'an older host never receives the attachment request as plain text')
    if (input.includes(plain)) {
      arrivals++
      return answer
    }
    return 'Ready.'
  }
  a.model.reply = (body, call) => {
    if (call.sessionId !== sourceSession) return 'Ready.'
    const input = textOf(lastInput(body))
    if (input.includes('toolu_legacy_file') && !rejected) {
      assert.match(input, /Bot attachments require compatible workbenches/)
      rejected = true
      return tool('toolu_legacy_text', 'message_bot', { to: remote.target, message: plain, request_id: randomUUID() })
    }
    if (input.includes(answer)) replied = true
    if (input.includes(task)) {
      return tool('toolu_legacy_file', 'message_bot', { ...args, to: remote.target, message: blocked, request_id: randomUUID() })
    }
    return 'Ready.'
  }
  await a.team('send', { sessionId: sourceSession, requestId: randomUUID(), text: task })
  await until(() => {
    if (a.model.error || old.model.error) throw a.model.error || old.model.error
    return replied
  }, 'attachment rejection and plain reply on the older host', 75_000)
  assert.ok(rejected)
  assert.equal(arrivals, 1)
  console.log('PASS an older host rejects attached messages and still exchanges plain messages')
}

// The first attempt fails before any output. A later owner turn must be
// able to answer it even if the sender has switched to a different chat.
async function verifyBlockedReply(a, b, sender, recipient, target) {
  const newChat = async previous => {
    await until(async () => !(await a.team('state')).partsRunning?.[previous], 'the sending turn finished')
    assert.equal(await a.team('bot-new-part', { botId: sender.id }), true)
    return until(async () => {
      const current = (await a.team('state')).bots.find(bot => bot.id === sender.id).sessionId
      return current && current !== previous && current
    }, 'the sender switched to a different chat')
  }
  const original = await newChat(sender.sessionId || sender.id)
  assert.notEqual(original, sender.id)
  const reverse = await until(async () => {
    const directory = await b.team('bot-directory', { sessionId: recipient.sessionId || recipient.id })
    return directory.machines.find(m => m.name === 'Office')?.bots?.find(bot => bot.id === sender.id)?.target
  }, 'the original sender in the signed account directory')
  const task = 'Recover the failed exchange ' + randomUUID()
  const request = 'Reply to this inventory request ' + randomUUID()
  const answer = 'Inventory recovered ' + randomUUID()
  const completed = 'Source received the recovered answer ' + randomUUID()
  let destination, recorded = false, received = false
  a.model.reply = (body, call) => {
    const input = textOf(lastInput(body))
    if (input.includes(task)) return tool('toolu_dispatch', 'message_bot', { to: target, message: request })
    if (input.includes(answer)) {
      assert.equal(call.sessionId, original)
      assert.ok(input.includes('[Reply from') && input.includes('sender conversation ' + destination))
      received = true
      return completed
    }
    return 'Ready.'
  }
  b.model.reply = (body, call) => {
    const input = textOf(lastInput(body))
    if (input.includes('toolu_pending')) {
      const result = lastInput(body).find(block => block.tool_use_id === 'toolu_pending')
      const { tasks } = JSON.parse(result.content[0].text)
      assert.equal(tasks.length, 1)
      const [pending] = tasks
      assert.equal(pending.senderConversation, original)
      assert.equal(pending.state, 'blocked')
      assert.match(pending.replyTarget, /^godbot:\/\/reply\/remote-in\//)
      return tool('toolu_recover', 'message_bot', { to: pending.replyTarget, message: answer })
    }
    if (input.includes('toolu_recover')) {
      assert.ok(input.includes('Reply recorded') && input.includes(original))
      recorded = true
      return 'The answer is recorded.'
    }
    if (input.includes('toolu_history')) {
      assert.ok(input.includes(request) && input.includes('sender conversation ' + original))
      return tool('toolu_reverse', 'message_bot', { to: reverse, message: 'This would start another exchange' })
    }
    if (input.includes('toolu_reverse')) {
      assert.ok(input.includes('blocked request') && input.includes('replyTarget'))
      return tool('toolu_pending', 'list_pending_tasks', {})
    }
    if (input.includes(request)) {
      assert.ok(input.includes('sender conversation ' + original))
      destination = call.sessionId
      return { failure: { status: 400, message: 'Fixture rejected the first attempt' } }
    }
    if (input.includes('continue')) {
      assert.equal(call.sessionId, destination)
      return tool('toolu_history', 'read_own_chat', { conversation: destination })
    }
    return 'Ready.'
  }
  await a.team('send', { sessionId: original, requestId: randomUUID(), text: task })
  const deliveries = () => b.team('bot-deliveries', { botId: recipient.id, sessionId: destination })
  const blocked = await until(async () => destination && !(await b.team('state')).partsRunning?.[destination] &&
    (await deliveries()).find(row => row.text === request && row.reason === 'ENGINE_RECEIPT_UNKNOWN'), 'the failed request was blocked')
  const unrelated = await newChat(original)
  await b.team('send', { sessionId: destination, requestId: randomUUID(), text: 'continue' })
  await until(() => {
    if (a.model.error || b.model.error) throw a.model.error || b.model.error
    return recorded && received
  }, 'one recovered answer in the originating conversation')
  await until(async () => (await a.team('chat', { botId: sender.id, partId: original })).items.some(item => item.text?.includes(completed)), 'saved answer in the original history')
  const resolved = (await deliveries()).find(row => row.id === blocked.id)
  assert.equal(resolved.state, 'replied')
  assert.equal(resolved.resolution.action, 'reply')
  assert.ok(resolved.repliedAt && !resolved.acceptedAt, 'the failed delivery was never marked accepted')
  assert.equal(a.model.calls.filter(c => textOf(lastInput(c.body)).includes(answer)).length, 1)
  assert.equal(a.model.calls.filter(c => c.sessionId === unrelated).length, 0)
  console.log('PASS blocked remote request recovered in the sender’s original chat after a session switch')
}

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
  const followUp = 'Verify the inventory signature ' + randomUUID()
  const followUpAnswer = 'Inventory signature verified ' + randomUUID()
  const final = 'Received remote inventory ' + randomUUID()
  const requestId = randomUUID()
  const message = { to: remote.target, message: childTask, request_id: requestId }
  const csv = Buffer.from('part,quantity\nneedle,9\n')
  const binary = Buffer.alloc(2 * 1024 * 1024 + 13, Buffer.from([0, 255, 7, 13]))
  const result = Buffer.concat([csv, binary])
  if (attachments) {
    message.attachments = ['inventory.csv', 'sample.bin']
    await writeFile(join(a.workDir, 'inventory.csv'), csv)
    await writeFile(join(a.workDir, 'sample.bin'), binary)
  }
  const observed = { listed: false, sent: false, retried: false, arrived: 0, staged: false, replied: false }
  let remoteSession
  let followUpArrivals = 0

  b.model.reply = async (body, call) => {
    const input = textOf(lastInput(body))
    if (input.includes(followUp)) {
      assert.equal(call.sessionId, remoteSession, 'the follow-up continued the original recipient conversation')
      followUpArrivals++
      return followUpAnswer
    }
    if (attachments && input.includes('toolu_remote_attachment_reply')) {
      assert.match(input, /Files staged/)
      observed.staged = true
      return answer
    }
    if (input.includes(childTask)) {
      assert.ok(input.includes('sender conversation ' + sourceSession))
      observed.arrived++
      remoteSession = call.sessionId
      if (attachments) {
        assert.ok(body.tools?.some(entry => entry.name === 'attach_bot_reply'), 'the originating request can accept files')
        const receivedCSV = await readPromptFile(b, lastInput(body), 'inventory.csv', csv)
        const receivedBinary = await readPromptFile(b, lastInput(body), 'sample.bin', binary)
        await writeFile(join(b.workDir, 'review.bin'), Buffer.concat([receivedCSV, receivedBinary]))
        return tool('toolu_remote_attachment_reply', 'attach_bot_reply', { attachments: ['review.bin'] })
      }
      return answer
    }
    return 'Ready.'
  }
  a.model.reply = async (body, call) => {
    if (call.sessionId !== sourceSession) return 'Ready.'
    const input = textOf(lastInput(body))
    if (input.includes(followUpAnswer)) {
      assert.ok(input.includes('[Reply from'), 'the follow-up result started another reply turn')
      observed.replied = true
      return final
    }
    if (input.includes('toolu_remote_followup')) {
      assert.match(input, /Accepted by|Queued on this computer/)
      return 'Waiting for the signature verification.'
    }
    if (input.includes(answer)) {
      assert.ok(input.includes('[Reply from'), 'a delegated reply started the source bot again')
      assert.ok(input.includes('sender conversation ' + remoteSession))
      if (attachments) await readPromptFile(a, lastInput(body), 'review.bin', result)
      return tool('toolu_remote_followup', 'message_bot', {
        to: remote.target, message: followUp, request_id: requestId + '-follow-up',
      })
    }
    if (attachments && input.includes('toolu_remote_send') && !observed.retried) {
      assert.match(input, /Queued on this computer|Accepted by|already being processed/)
      observed.retried = true
      return tool('toolu_remote_retry', 'message_bot', message)
    }
    if (attachments && input.includes('toolu_remote_retry')) {
      assert.match(input, /Queued on this computer|Accepted by|was delivered to the originating conversation/)
      return 'The request ID returned its existing delivery.'
    }
    if (input.includes('toolu_remote_directory') && !observed.sent) {
      assert.ok(input.includes(remote.target), 'list_bots returned the qualified tool target')
      assert.ok(input.includes('Studio') && input.includes('Remote reviewers'), 'list_bots described the machine and section')
      observed.sent = true
      return tool('toolu_remote_send', 'message_bot', message)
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
  assert.deepEqual(observed, { listed: true, sent: true, retried: attachments, arrived: 1, staged: attachments, replied: true })
  await until(async () => (await a.team('chat', { botId: sender.id, partId: sourceSession })).items.some(item => item.kind === 'bot' && item.text?.includes(final)), 'source reply persisted')
  const destination = await b.team('chat', { botId: recipient.id, partId: remoteSession, includeDelegated: true })
  assert.ok(destination.items.some(item => item.kind === 'bot' && item.text?.includes(answer)), 'recipient reply persisted on the intended bot')
  assert.ok(destination.items.some(item => item.kind === 'bot' && item.text?.includes(followUpAnswer)), 'follow-up reply persisted in the original recipient conversation')
  assert.equal(followUpArrivals, 1)
  const twin = (await a.team('state')).bots.find(bot => bot.id === localTwin.id)
  const twinSessions = new Set([twin.id, twin.sessionId, ...(twin.conversations ?? []).flatMap(conversation => conversation.parts ?? [])])
  assert.ok(!a.model.calls.some(call => twinSessions.has(call.sessionId) && textOf(lastInput(call.body)).includes(childTask)), 'the local namesake did not receive the remote delivery')
  assert.equal(a.model.calls.filter(call => call.sessionId === sourceSession && textOf(lastInput(call.body)).includes(answer)).length, 1, 'the requester received exactly one reply')
  console.log('PASS cross-machine bot discovery, qualified recipient, durable reply and same-conversation follow-up' + (flags.includes('--browser') ? ', Web @ picker' : ''))
  if (attachments) console.log('PASS CSV and multi-chunk binary requests, local attachment bytes, idempotent message retry and binary reply')
  if (legacyPath) await verifyLegacyReceiver(a, relay, credentials, sourceSession, message)
  await verifyBlockedReply(a, b, sender, recipient, remote.target)
} finally {
  try { for (const close of cleanup.reverse()) await close() } finally { await rm(scratch, { recursive: true, force: true }) }
}
