import assert from 'node:assert/strict'
import { randomUUID } from 'node:crypto'
import { readdir, readFile, writeFile } from 'node:fs/promises'
import { join } from 'node:path'
import { openBotChat, openFullTeam } from '../native-ui.mjs'
import { greeted, idle, replied, send } from './g2.mjs'

export default async function privateSecrets({ makeHost, candidate, note }) {
  const host = await makeHost()
  const fixture = new URL('../../external/fixtures/fake-codex.mjs', import.meta.url)
  await writeFile(join(host.bin, 'codex'), `#!/usr/bin/env node
process.env.GODBOT_E2E_GATE_DIR = ${JSON.stringify(host.workspace)}
process.env.GODBOT_E2E_SECRET = '1'
if (process.argv.includes('--version')) console.log('codex-cli 0.173.0 fixture')
else if (process.argv.includes('status')) console.log('Logged in using ChatGPT')
else await import(${JSON.stringify(fixture.href)})
`, { mode: 0o700 })
  await host.install(candidate)
  await host.start()
  await openFullTeam(host)
  const make = async name => {
    const bot = await host.bot('create-bot', { name, model: 'local-codex-cli/gpt-5.1-codex', workDir: host.workspace })
    await greeted(host, bot)
    await host.bot('update-bot', { id: bot.id, permission: 'danger-full-access' })
    return bot
  }
  const a = await make('Requester')
  const b = await make('Observer')
  const ask = async bot => {
    await openBotChat(host, bot)
    await send(host, bot.sessionId ?? bot.id, 'GODBOT-SECRET ask')
    await replied(host, bot, 'Requested key')
    await idle(host, bot.sessionId ?? bot.id)
  }
  const { page } = host
  await ask(a)
  const card = page.locator('.bt-secret[data-kind=fill]')
  const input = card.locator('input')
  await input.waitFor({ timeout: 10000 })
  assert.ok(await input.evaluate(el => el.type === 'password' || getComputedStyle(el).webkitTextSecurity === 'disc'))
  assert.equal(await card.locator('[role=radio]').last().getAttribute('aria-checked'), 'true')
  const marker = randomUUID() + '/fixture+value'
  const second = randomUUID()
  const rotated = 'rotated-' + randomUUID()
  const privateValues = [marker, second, rotated].flatMap(value => [value, Buffer.from(value).toString('base64'), encodeURIComponent(value)])
  const clean = text => !privateValues.some(value => text.includes(value))
  const hint = await card.locator('.bt-secret-note').innerText()
  assert.match(hint, /FIXTURE_ACCESS/)
  assert.match(hint, /CLI/)
  assert.doesNotMatch(hint, /DSH_SECRET_/)
  await input.fill(marker)
  await card.locator('.bt-q-submit').click()
  await replied(host, a, 'Verified key [REDACTED] [REDACTED] [REDACTED]')
  await idle(host, a.sessionId ?? a.id)
  const check = async (bot, action, expected) => {
    await send(host, bot.sessionId ?? bot.id, 'GODBOT-SECRET ' + action)
    await replied(host, bot, expected)
    await idle(host, bot.sessionId ?? bot.id)
  }
  await host.bot('secret-set', { name: 'FIXTURE_SK', value: second, scope: [a.id] })
  await check(a, 'pair', 'Received pair')
  await check(b, 'deny', 'Access denied')
  await host.bot('secret-set', { name: 'FIXTURE_ACCESS', value: rotated, scope: [a.id] })
  await check(a, 'rotate', 'Rotated keys')
  await host.restart()
  await openFullTeam(host)
  await openBotChat(host, a)
  await send(host, a.sessionId ?? a.id, 'GODBOT-SECRET reuse')
  await replied(host, a, 'Reused key')
  await host.bot('secret-update', { name: 'FIXTURE_ACCESS', scope: [] })
  await host.bot('secret-delete', { name: 'FIXTURE_SK' })
  await check(a, 'revoke', 'Access revoked')
  await ask(b)
  await page.locator('.bt-secret[data-kind=allow] .bt-q-x').click()
  await replied(host, b, 'Canceled key')
  await idle(host, b.sessionId ?? b.id)
  await host.bot('secret-delete', { name: 'FIXTURE_ACCESS' })
  await ask(a)
  await card.locator('[role=radio]').first().click()
  await input.fill(marker)
  // The fixture host has no keyring. Keep the same request open across
  // a failed vault write and a retry with the original encrypted file.
  const vault = join(host.godbotHome, 'vault.json')
  const original = await readFile(vault)
  try {
    await writeFile(vault, JSON.stringify({ ...JSON.parse(original), key: 'keyring' }))
    await card.locator('.bt-q-submit').click()
    assert.match(await card.locator('[role=alert]').innerText(), /vault is locked|密钥库已锁定/)
    assert.equal(await card.locator('[role=radio]').first().getAttribute('aria-checked'), 'true')
    assert.equal((await host.bot('state')).secretRequests[a.id].at(-1).status, 'pending')
  } finally {
    await writeFile(vault, original)
  }
  await card.locator('.bt-q-submit').click()
  await card.waitFor({ state: 'hidden' })
  await idle(host, a.sessionId ?? a.id)
  await check(b, 'reuse', 'Reused key')
  const state = await host.bot('state')
  assert.deepEqual(state.secretRequests[a.id].map(r => r.status), ['saved', 'saved'])
  assert.equal(state.secretRequests[a.id].at(-1).scope, 'all')
  assert.deepEqual(state.secretRequests[b.id].map(r => r.status), ['canceled'])
  for (const bot of [a, b]) {
    const chat = await host.bot('chat', { botId: bot.id })
    assert.ok(clean(JSON.stringify([state, chat])), 'credential leaked to state or history')
  }
  assert.ok(clean(host.diagnostics()), 'credential leaked to diagnostics')
  await host.stop()
  for (const entry of await readdir(host.root, { recursive: true, withFileTypes: true })) {
    if (entry.isFile()) assert.ok(clean((await readFile(join(entry.parentPath, entry.name))).toString('latin1')), 'credential persisted in ' + entry.name)
  }
  note('private-secrets', { save: true, allBotsAfterRetry: true, nativePair: true, rotation: true, revocation: true, reuseAfterRestart: true, denied: true, canceled: true, plaintextMatches: 0 })
}
