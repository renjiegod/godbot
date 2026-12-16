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
  const marker = randomUUID()
  await input.fill(marker)
  await card.locator('.bt-q-submit').click()
  await replied(host, a, 'Verified key')
  await idle(host, a.sessionId ?? a.id)
  await host.restart()
  await openFullTeam(host)
  await openBotChat(host, a)
  await send(host, a.sessionId ?? a.id, 'GODBOT-SECRET reuse')
  await replied(host, a, 'Reused key')
  await send(host, b.sessionId ?? b.id, 'GODBOT-SECRET deny')
  await replied(host, b, 'Access denied')
  await ask(b)
  await page.locator('.bt-secret[data-kind=allow] .bt-q-x').click()
  await replied(host, b, 'Canceled key')
  const state = await host.bot('state')
  assert.deepEqual(state.secretRequests[a.id].map(r => r.status), ['saved'])
  assert.deepEqual(state.secretRequests[b.id].map(r => r.status), ['canceled'])
  for (const bot of [a, b]) {
    const chat = await host.bot('chat', { botId: bot.id })
    assert.ok(!JSON.stringify([state, chat]).includes(marker), 'credential leaked to state or history')
  }
  assert.ok(!host.diagnostics().includes(marker), 'credential leaked to diagnostics')
  await host.stop()
  for (const entry of await readdir(host.root, { recursive: true, withFileTypes: true })) {
    if (entry.isFile()) assert.ok(!(await readFile(join(entry.parentPath, entry.name))).includes(marker), 'credential persisted in ' + entry.name)
  }
  note('private-secrets', { save: true, reuseAfterRestart: true, denied: true, canceled: true, plaintextMatches: 0 })
}
