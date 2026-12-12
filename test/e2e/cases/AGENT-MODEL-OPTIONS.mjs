import assert from 'node:assert/strict'
import { readFile, rm, writeFile } from 'node:fs/promises'
import { join } from 'node:path'
import { until } from '../host.mjs'
import { openBotChat, openFullTeam, openSettingsPage } from '../native-ui.mjs'

// A local agent's model options end to end: the Codex catalog's service tiers reach
// the Bot's details as a Speed control, a pick saves on the Bot, shows as a bolt in
// the header, and reaches the CLI on the next turn; Default hands the thread back to
// the user's own Codex config.
export default async function agentModelOptions({ makeHost, candidate, note }) {
  const host = await makeHost()
  const fixture = new URL('../../external/fixtures/fake-codex.mjs', import.meta.url)
  const requests = join(host.root, 'codex-requests.jsonl')
  const pagedModels = join(host.root, 'codex-paged-models')
  await writeFile(join(host.bin, 'codex'), `#!/usr/bin/env node
if (process.argv.includes('--version')) console.log('codex-cli 0.172.0 fixture');
else if (process.argv.includes('status')) console.log('Logged in using ChatGPT');
else {
  process.argv.push('--record', ${JSON.stringify(requests)});
  if (require('node:fs').existsSync(${JSON.stringify(pagedModels)})) process.argv.push('--paged-models');
  import(${JSON.stringify(fixture.href)}).catch(error => { console.error(error); process.exitCode = 1; });
}
`, { mode: 0o700 })
  await host.install(candidate)
  await host.start()
  await openFullTeam(host)
  if (candidate.kind === 'go') {
    const { page } = host
    const name = 'New Codex model controls'
    await openSettingsPage(host, /^(Bot|Bots|机器人)$/u)
    await page.getByRole('button', { name: /^(新 Bot|New Bot|新建 Bot)$/u }).click()
    const form = page.locator('.bt-create-inline')
    await form.locator('.bt-field input.bt-input').fill(name)
    await form.locator('button.bt-cli-pick').filter({ hasText: 'Codex' }).click()
    const trigger = form.locator('button.bt-model-trigger')
    const picker = page.locator('.bt-model-menu[role=menu]:not([data-leaving])')
    await trigger.click()
    await picker.locator('[title="local-codex-cli/gpt-5.1-codex"]').click()
    await trigger.click()
    await picker.getByRole('slider').press('End')
    await picker.locator('.bt-mo[data-option=speed]').getByRole('radio', { name: '快速' }).click()
    await form.locator('button.bt-create-go').click()
    const created = await until(async () => (await host.bot('state')).bots.find(bot => bot.name === name), 'the Web form created a Codex Bot')
    assert.equal(created.model, 'local-codex-cli/gpt-5.1-codex')
    assert.equal(created.effort, 'high')
    assert.equal(created.modelOptions?.speed, 'fast')
    note('created-agent-traits', { model: created.model, effort: created.effort, speed: created.modelOptions.speed })
    await openFullTeam(host)
  }
  const bot = await host.bot('create-bot', { name: 'Speed tester', model: 'local-codex-cli/gpt-5.1-codex' })
  const chat = () => host.bot('chat', { botId: bot.id })
  const sessionId = await until(async () => {
    const current = await chat()
    return current.items.some(item => item.kind === 'bot') && current.sessionId
  }, 'the Codex Bot greeted the user')
  const turns = async () => (await readFile(requests, 'utf8').catch(() => '')).split('\n').filter(Boolean)
    .map(line => JSON.parse(line)).filter(entry => entry.method === 'turn/start').map(entry => entry.params)

  // The model's catalog offers three speeds; the Bot has no pick yet.
  const { page } = host
  await openBotChat(host, bot)
  await page.locator('[data-gb-bot-model]').click()
  const speed = page.locator('.bt-drawer-model .bt-mo[data-option=speed]')
  await speed.waitFor()
  assert.deepEqual(await speed.getByRole('radio').allInnerTexts(), ['标准', '快速', '超快'])
  assert.equal(await speed.getByRole('radio', { name: '标准' }).getAttribute('aria-checked'), 'true')
  assert.equal(await speed.locator('.bt-mo-tag').innerText(), '默认')
  await host.capture('agent-model-options-default')

  if (candidate.kind === 'go') await verifyLatestModelList(page, pagedModels, note)

  await speed.getByRole('radio', { name: '快速' }).click()
  await until(async () => (await host.bot('state')).bots.find(entry => entry.id === bot.id)?.modelOptions?.speed === 'fast', 'the pick saved on the Bot')
  await speed.getByText('2 倍速度，用量增加').waitFor()
  await page.locator('.gb-bot-model .bt-speed-mark').waitFor()
  await host.capture('agent-model-options-fast')

  if (candidate.kind === 'go') {
    await host.restart()
    const reloaded = (await host.bot('state')).bots.find(entry => entry.id === bot.id)
    assert.equal(reloaded?.modelOptions?.speed, 'fast')
  }
  const before = (await turns()).length
  await host.bot('send', { sessionId, text: 'Run at the picked speed' })
  const fast = await until(async () => (await turns()).slice(before).find(params => params.input?.some(item => item.text?.includes('Run at the picked speed'))), 'the turn reached Codex')
  assert.equal(fast.serviceTier, 'priority', 'Fast reaches Codex as its priority tier')

  if (candidate.kind === 'go') {
    await openFullTeam(host)
    await openBotChat(host, bot)
    await page.locator('[data-gb-bot-model]').click()
    await speed.waitFor()
  }
  // A value the model does not offer is refused, and the Bot keeps its pick.
  await assert.rejects(host.bot('update-bot', { id: bot.id, modelOptions: { speed: 'warp' } }), /not available/)

  // Default clears the pick: the thread follows the user's Codex config again.
  await speed.locator('.bt-mo-reset').click()
  await until(async () => (await host.bot('state')).bots.find(entry => entry.id === bot.id)?.modelOptions === undefined, 'the pick cleared')
  await until(async () => !(await page.locator('.gb-bot-model .bt-speed-mark').count()), 'the header dropped its bolt')
  await until(async () => (await chat()).items.filter(item => item.kind === 'bot').length >= 2, 'the fast turn finished')
  const middle = (await turns()).length
  await host.bot('send', { sessionId, text: 'Back to my own speed' })
  const standard = await until(async () => (await turns()).slice(middle).find(params => params.input?.some(item => item.text?.includes('Back to my own speed'))), 'the next turn reached Codex')
  assert.equal(standard.serviceTier, null, 'a cleared pick hands the tier back to the Codex config')
  note('agent-model-options', { offered: ['standard', 'fast', 'ultrafast'], fastTier: fast.serviceTier, clearedTier: standard.serviceTier })
}

async function verifyLatestModelList(page, pagedModels, note) {
  const teamURL = '**/api/godbot/team'
  const agentRoute = 'local-codex-cli'
  const trigger = page.locator('.bt-drawer-model .bt-model-inline > .bt-model-trigger')
  const menu = page.locator('.bt-drawer-model .bt-model-inline-menu')
  const reading = menu.getByText('正在读取模型…', { exact: true })
  const rows = menu.getByRole('menuitemradio')
  const modelRow = id => menu.locator(`[title="${agentRoute}/${id}"]`)
  const codex = modelRow('gpt-5.1-codex')

  // Switching catalog modes changes the running fixture without touching Godbot's cache.
  const readCurrentName = async name => {
    await trigger.click()
    await codex.getByText(name, { exact: true }).waitFor()
    await trigger.click()
  }
  await readCurrentName('GPT-5.1 Codex')
  await writeFile(pagedModels, '')
  await readCurrentName('gpt-5.1-codex')
  await rm(pagedModels)
  await readCurrentName('GPT-5.1 Codex')

  const requests = []
  const handle = route => {
    const body = route.request().postDataJSON()
    if (body?.endpoint !== 'local-agent-models') return route.fallback()
    requests.push({ route, payload: body.payload })
  }
  const open = async () => {
    await trigger.click()
    const request = await until(() => requests.shift(), 'the Details model picker requests its local agent catalog')
    assert.deepEqual(request.payload, { route: agentRoute, fresh: true })
    await reading.waitFor()
    assert.equal(await rows.count(), 0, 'no cached model rows are offered while a new list is loading')
    return request.route
  }
  const answer = async (route, json) => {
    const completed = page.waitForEvent('requestfinished', request => request === route.request())
    await route.fulfill({ json })
    await completed
    // Let the browser handle the JSON and commit any updates before checking for stale rows.
    await page.evaluate(() => new Promise(resolve => requestAnimationFrame(() => requestAnimationFrame(resolve))))
  }
  const listed = id => ({ ok: true, value: [{ provider: agentRoute, id, name: id }] })

  await page.route(teamURL, handle)
  try {
    const first = await open()
    await trigger.click()
    const second = await open()
    await trigger.click()
    const latest = await open()

    await answer(second, listed('superseded-model'))
    assert.equal(await reading.isVisible(), true, 'an earlier response must keep the latest loading indicator visible')
    assert.equal(await rows.count(), 0, 'an earlier response must not supply rows while the latest request is pending')

    await answer(latest, listed('latest-model'))
    await modelRow('latest-model').waitFor()
    await reading.waitFor({ state: 'hidden' })

    await answer(first, listed('late-model'))
    assert.equal(await modelRow('latest-model').isVisible(), true)
    assert.equal(await rows.count(), 1, 'a late response must leave the latest model list intact')

    await trigger.click()
    const failed = await open()
    await answer(failed, { ok: false, error: { code: 'bot/error', message: 'Fixture model catalog failed' } })
    await reading.waitFor({ state: 'hidden' })
    const error = menu.getByRole('alert')
    await error.waitFor()
    assert.equal(await error.textContent(), 'Fixture model catalog failed')
    assert.equal(await rows.count(), 0, 'a failed refresh must not offer an earlier list')
    await trigger.click()
    note('latest-details-model-list', { freshCLIModels: true, staleWhilePending: false, lateOverwrite: false, failureShown: true })
  } finally {
    await page.unroute(teamURL, handle)
  }
}
