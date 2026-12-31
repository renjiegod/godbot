import assert from 'node:assert/strict'
import { execFileSync, spawn } from 'node:child_process'
import { existsSync, mkdirSync, mkdtempSync, rmSync } from 'node:fs'
import os from 'node:os'
import path from 'node:path'
import readline from 'node:readline'
import { fileURLToPath } from 'node:url'
import { createRequire } from 'node:module'

const __dirname = path.dirname(fileURLToPath(import.meta.url))
const webDir = path.resolve(__dirname, '..')
const repoRoot = path.resolve(webDir, '..')
const builtWebDir = path.join(repoRoot, 'internal', 'httpapi', 'web')
const e2eHostDir = path.join(__dirname, 'e2e-host')

const rootRequire = createRequire(path.join(repoRoot, 'package.json'))
const { chromium } = rootRequire('playwright-core')

function resolveChromiumExe() {
  const override = process.env.GODBOT_E2E_CHROMIUM
  if (override && existsSync(override)) return override
  const bundled = chromium.executablePath()
  if (bundled && existsSync(bundled)) return bundled
  return undefined
}

async function startGoHarness(tempRoot, godbotHome) {
  const binPath = path.join(tempRoot, 'e2e-host-bin')
  execFileSync('go', ['build', '-o', binPath, '.'], { cwd: e2eHostDir, stdio: 'pipe' })
  const child = spawn(
    binPath,
    ['--web-dir', builtWebDir, '--godbot-home', godbotHome, '--version', '1.0.0-p1.6-e2e', '--build-id', 'go-p1-6-verify'],
    { cwd: e2eHostDir, stdio: ['ignore', 'pipe', 'pipe'] },
  )
  let stderr = ''
  child.stderr.on('data', (chunk) => {
    stderr += chunk.toString()
  })
  const rl = readline.createInterface({ input: child.stdout })
  const info = await new Promise((resolve, reject) => {
    const timer = setTimeout(() => {
      reject(new Error(`Timed out waiting for Go harness. stderr=${stderr}`))
    }, 30000)
    rl.once('line', (line) => {
      clearTimeout(timer)
      try {
        resolve(JSON.parse(line))
      } catch (err) {
        reject(new Error(`Invalid JSON from Go harness (${line}): ${err.message}; stderr=${stderr}`))
      }
    })
    child.once('exit', (code) => {
      clearTimeout(timer)
      reject(new Error(`Go harness exited early (${code}): ${stderr}`))
    })
  })
  const stop = () => new Promise((resolve) => {
    if (child.killed || child.exitCode !== null) {
      resolve()
      return
    }
    child.once('exit', () => resolve())
    child.kill('SIGTERM')
    setTimeout(() => {
      try { child.kill('SIGKILL') } catch { /* ignore */ }
      resolve()
    }, 3000)
  })
  return { info, stop }
}

// Use an independent page so scrolling to a code block cannot trigger
// pagination in the transcript under test.
async function checkResizeAndCopy(context, origin) {
  const page = await context.newPage()
  try {
    await page.goto(origin)
    await page.locator('.gb-turn-attempt').waitFor()
    const scroller = page.locator('.gb-sv-scroll')
    const distanceFromEnd = () => scroller.evaluate(el => el.scrollHeight - el.clientHeight - el.scrollTop)
    await page.waitForFunction(() => {
      const el = document.querySelector('.gb-sv-scroll')
      return el.scrollHeight - el.clientHeight - el.scrollTop <= 1
    })
    await page.setViewportSize({ width: 350, height: 680 })
    await page.waitForFunction(() => {
      const el = document.querySelector('.gb-sv-scroll')
      return el.clientWidth < 350 && el.scrollHeight - el.clientHeight - el.scrollTop <= 1
    })
    await scroller.evaluate(el => { el.scrollTop -= 250 })
    await page.locator('.gb_toBottomSlot button').waitFor()
    await page.setViewportSize({ width: 350, height: 610 })
    await page.waitForFunction(() => document.querySelector('.gb-sv-scroll').clientHeight < 500)
    assert.ok(await distanceFromEnd() > 100, 'resizing while reading earlier messages must not jump to the end')
    await page.setViewportSize({ width: 1440, height: 900 })

    const copy = page.locator('.gb-md-copy').first()
    await page.evaluate(() => {
      Object.defineProperty(navigator, 'clipboard', { configurable: true, value: undefined })
      document.execCommand = () => false
    })
    await copy.click()
    await page.locator('.gb-md-copy-error[role="alert"]').waitFor()
    await page.evaluate(() => {
      delete navigator.clipboard
      delete document.execCommand
    })
    await page.evaluate(() => {
      Object.defineProperty(navigator, 'clipboard', { value: { writeText: async text => { window.copiedText = text } } })
    })
    await copy.click()
    await page.locator('.gb-md-copy[data-copied]').waitFor()
    assert.equal(await page.evaluate(() => window.copiedText), await page.locator('.gb-md-pre code').first().textContent())
    assert.equal(await page.locator('.gb-md-copy-error').count(), 0)
  } finally {
    await page.close()
  }
}

async function waitForTranscriptEnd(page) {
  // Let off-screen content-visibility placeholders acquire their measured height.
  await page.evaluate(() => new Promise(resolve => requestAnimationFrame(() => requestAnimationFrame(resolve))))
  await page.waitForFunction(() => {
    const el = document.querySelector('.gb-sv-scroll')
    return el.scrollHeight - el.clientHeight - el.scrollTop <= 1
  }, null, { timeout: 3000 })
}

async function checkTranscriptWheel(context, origin) {
  const page = await context.newPage()
  try {
    // Keep the long replies and expanded thinking local to this page.
    await page.route('**/api/godbot/team', async route => {
      const { endpoint } = route.request().postDataJSON()
      if (endpoint !== 'chat' && endpoint !== 'state') return route.continue()
      const response = await route.fetch()
      const json = await response.json()
      if (endpoint === 'state') json.value.prefs.thinking = true
      else {
        json.value.cursor = null
        json.value.items.push(
          { kind: 'bot', timelineId: 'first', seq: 24, turn: 3, text: 'Earlier paragraph.\n\n'.repeat(180) },
          { kind: 'reasoning', timelineId: 'thought', seq: 25, turn: 4, text: 'Checking the result.\n'.repeat(30) },
          { kind: 'bot', timelineId: 'last', seq: 26, turn: 4, text: 'Final paragraph.\n\n'.repeat(80) + 'End of reply.' },
        )
      }
      await route.fulfill({ response, json })
    })
    await page.goto(origin)
    const scroller = page.locator('.gb-sv-scroll')
    const end = page.getByText('End of reply.', { exact: true })
    await end.waitFor()
    await waitForTranscriptEnd(page)
    await scroller.hover()
    await page.locator('.bt-astack:hover').filter({ has: end }).waitFor()
    await page.mouse.wheel(0, -5000)
    await page.locator('.gb_toBottomSlot button').waitFor()
    await page.mouse.wheel(0, 20000)
    await page.locator('.gb_toBottomSlot button').waitFor({ state: 'detached' })
    await waitForTranscriptEnd(page)
    assert.ok(await end.evaluate(el => {
      const box = el.getBoundingClientRect()
      const viewport = el.closest('.gb-sv-scroll').getBoundingClientRect()
      return box.top >= viewport.top && box.bottom <= viewport.bottom
    }), 'a single large wheel movement should reveal the final line')

    await page.locator('.bt-think summary').click()
    const thought = page.locator('.bt-think-text')
    await thought.hover()
    await page.mouse.wheel(0, -100)
    await page.waitForFunction(() => document.querySelector('.bt-think-text').dataset.fade === 'both')
    await page.mouse.wheel(0, 200)
    await page.waitForFunction(() => document.querySelector('.bt-think-text').dataset.fade === 'top')
    // Keep scrolling over the inner region after it reaches its own limit.
    await page.mouse.wheel(0, 120)
    await page.mouse.wheel(0, 20000)
    await waitForTranscriptEnd(page)
  } finally {
    await page.close()
  }
}

async function main() {
  const tempRoot = mkdtempSync(path.join(os.tmpdir(), 'godbot-p1-6-e2e-'))
  const godbotHome = path.join(tempRoot, 'godbot-home')
  const screenshotDir = process.env.GODBOT_E2E_SCREENSHOTS || path.join(tempRoot, 'screenshots')
  mkdirSync(godbotHome, { recursive: true })
  mkdirSync(screenshotDir, { recursive: true })

  const { info: host, stop } = await startGoHarness(tempRoot, godbotHome)
  let browser
  const pageErrors = []
  const consoleErrors = []
  const serverErrors = []

  let page
  try {
    const executablePath = resolveChromiumExe()
    browser = await chromium.launch({
      ...(executablePath ? { executablePath } : { channel: 'chrome' }),
      headless: true,
      args: ['--no-proxy-server', '--proxy-bypass-list=*'],
    })

    const context = await browser.newContext({ viewport: { width: 1440, height: 900 }, colorScheme: 'light', locale: 'zh-CN' })
    page = await context.newPage()
    page.on('pageerror', (err) => pageErrors.push(String(err?.stack || err)))
    page.on('console', (msg) => {
      if (msg.type() === 'error') {
        const text = msg.text()
        // Ignore intentional 401 probe error log during invalid-token / unauthenticated session checks.
        if (!text.includes('401')) consoleErrors.push(text)
      }
    })
    page.on('response', (res) => {
      if (res.status() >= 500 || (res.status() === 404 && !res.url().includes('favicon'))) {
        serverErrors.push(`${res.status()} ${res.url()}`)
      }
    })

    // 1. Unauthenticated access shows LoginView & session returns 401
    await page.goto(host.origin + '/', { waitUntil: 'domcontentloaded' })
    await page.locator('[data-godbot-login]').waitFor({ state: 'visible', timeout: 10000 })
    const unauthedStatus = await page.evaluate(async () => (await fetch('/api/godbot/session')).status)
    assert.equal(unauthedStatus, 401, 'unauthenticated session probe must return 401')

    // Invalid token shows inline alert without navigating away
    await page.getByText('使用本机登录链接', { exact: true }).click()
    await page.getByLabel('一次性登录链接或令牌').fill('invalid-token-value')
    await page.getByRole('button', { name: '进入工作台' }).click()
    await page.locator('.gb-login-error[role="alert"]').waitFor({ state: 'visible', timeout: 5000 })
    const errText = await page.locator('.gb-login-error[role="alert"]').textContent()
    assert.match(errText, /登录链接无效/)
    const linkField = page.getByLabel('一次性登录链接或令牌')
    await page.waitForFunction(() => document.activeElement?.getAttribute('aria-invalid') === 'true')
    assert.equal(await linkField.getAttribute('aria-describedby'), 'gb-link-error')
    await linkField.fill('new-input')
    assert.equal(await page.locator('#gb-link-error').count(), 0)

    // 2. Redeem one-time token via login link form (exercises GET /?token=... -> 303 / -> HttpOnly cookie)
    await page.getByLabel('一次性登录链接或令牌').fill(host.loginUrl)
    await page.getByRole('button', { name: '进入工作台' }).click()
    await page.locator('.gb-sv-root').waitFor({ state: 'visible', timeout: 15000 })
    await page.locator('.bt-side').waitFor({ state: 'visible', timeout: 10000 })
    await page.locator('text=Inspect the Go host contract').waitFor({ state: 'visible', timeout: 10000 })

    // Verify HttpOnly session cookie exists (hidden from document.cookie) and session probe is 204
    const cookies = await context.cookies()
    const sessionCookie = cookies.find(c => c.name.startsWith('godbot_session_'))
    assert.ok(sessionCookie && sessionCookie.httpOnly, 'session cookie must be HttpOnly')
    assert.equal(await page.evaluate(() => document.cookie.includes('godbot_session_')), false)
    assert.equal(await page.evaluate(async () => (await fetch('/api/godbot/session')).status), 204)

    // Reusing one-time token must fail with 401
    const replayStatus = await page.evaluate(async (tok) => (await fetch(`/?token=${encodeURIComponent(tok)}`)).status, host.token)
    assert.equal(replayStatus, 401, 'one-time token must not be reusable')

    // Check host identity exposed in client matches Go host values
    const clientIdentity = await page.evaluate(() => window.__GODBOT_HOST_IDENTITY__)
    assert.equal(clientIdentity.version, host.version)
    assert.equal(clientIdentity.buildId, host.buildId)
    assert.equal(clientIdentity.clientSha256, host.clientSha256)
    assert.equal(clientIdentity.mode, 'standalone')

    // 3. Read-only state, Markdown sanitization and tool disclosures.
    await page.locator('.gb-sv-readonly-badge').waitFor({ state: 'visible' })
    const safeLinkCount = await page.locator('a[href="https://example.com"]').count()
    assert.equal(safeLinkCount, 1)
    const unsafeLinks = await page.locator('a[href^="javascript:"]').count()
    assert.equal(unsafeLinks, 0, 'unsafe javascript: links must be sanitized')

    await checkResizeAndCopy(context, host.origin)
    await checkTranscriptWheel(context, host.origin)

    const toolGroup = page.locator('.gb-execution-inline .gb-tool-group')
    await toolGroup.waitFor()
    assert.equal(await toolGroup.getAttribute('aria-expanded'), 'false')
    assert.match(await toolGroup.textContent(), /2 (?:次工具调用|tool calls)/u)
    assert.ok(await toolGroup.evaluate(button => button.offsetWidth < button.parentElement.offsetWidth))
    const groupedTool = page.locator('[data-gb-execution-tool="tool-list-1"] > summary')
    const loneTool = page.locator('[data-gb-execution-tool="tool-read-1"] > summary')
    assert.equal(await groupedTool.isVisible(), false)
    await loneTool.waitFor()
    await toolGroup.click()
    await groupedTool.waitFor()
    assert.ok(await groupedTool.evaluate(summary => {
      const card = summary.closest('.gb-execution-list')
      const column = summary.closest('.gb-sv-column')
      return card.offsetWidth < column.offsetWidth
    }), 'expanded tool list should be narrower than the desktop transcript')
    await toolGroup.click()
    await groupedTool.waitFor({ state: 'hidden' })
    await loneTool.click()
    await page.getByText('Full tool output from Go chat-tool endpoint', { exact: true }).waitFor()
    assert.equal(await page.locator('.gb-sv-process-btn, .gb-sv-turnprocess-toggle').count(), 0)

    const attempt = page.locator('.gb-turn-attempt')
    const collapsedWidth = await attempt.evaluate(card => card.offsetWidth)
    await attempt.locator(':scope > summary').click()
    await attempt.locator('.gb-execution-process').waitFor()
    const expandedAttemptFits = await attempt.evaluate((card, closedWidth) => {
      const column = card.closest('.gb-sv-column')
      return closedWidth < card.offsetWidth && card.offsetWidth < column.offsetWidth
    }, collapsedWidth)
    assert.ok(expandedAttemptFits, 'interrupted work should grow from its label to a bounded desktop card')

    const collapseSidebar = page.getByRole('button', { name: '收起侧边栏', exact: true })
    const expandSidebar = page.getByRole('button', { name: '展开侧边栏', exact: true })
    const checkExpandButton = async () => {
      await page.locator('.bt-leftcol').waitFor({ state: 'detached' })
      await expandSidebar.waitFor()
      const button = await expandSidebar.boundingBox()
      const heading = await page.locator('.gb-chat-heading').boundingBox()
      assert.ok(button.x >= 0 && button.y >= 0 && button.x + button.width <= heading.x,
        'the expand button should have its own space before the Bot avatar')
    }
    await collapseSidebar.click()
    await checkExpandButton()
    assert.equal(await expandSidebar.innerText(), '展开侧边栏')
    await page.setViewportSize({ width: 390, height: 844 })
    await page.waitForFunction(() => document.querySelector('.gb-sv-column')?.clientWidth > 200)
    const cardsFit = await page.locator('.gb-sv-column :is(.gb-execution-list, .gb-turn-attempt):visible')
      .evaluateAll(cards => cards.length > 0 && cards.every(card => {
        const bounds = card.getBoundingClientRect()
        const column = card.closest('.gb-sv-column').getBoundingClientRect()
        return bounds.left >= column.left && bounds.right <= column.right
      }))
    assert.ok(cardsFit, 'tool and work cards should fit the narrow transcript')
    await checkExpandButton()
    await expandSidebar.click()
    await collapseSidebar.waitFor()
    await page.setViewportSize({ width: 1440, height: 900 })
    await page.locator('.bt-leftcol[data-left="open"]').waitFor()
    await collapseSidebar.click()
    await checkExpandButton()
    await expandSidebar.click()
    await page.locator('.bt-leftcol[data-left="open"]').waitFor()

    // 4. Pagination: current part (chat beforeSeq) -> earlier part (earlier endpoint)
    const loadEarlierBtn = page.getByRole('button', { name: /Load earlier|加载更早/ })
    await loadEarlierBtn.click()
    await page.locator('text=Earlier user prompt in current part').waitFor({ state: 'visible', timeout: 5000 })
    // If top-sentinel IntersectionObserver didn't already trigger cross-part loading, click again.
    if (await loadEarlierBtn.isVisible().catch(() => false)) {
      await loadEarlierBtn.click()
    }
    await page.locator('text=Cross-part message from earlier endpoint').waitFor({ state: 'visible', timeout: 5000 })
    // Verify Back-to-bottom floating button works when scrolled up.
    const toBottomBtn = page.locator('.gb_toBottomSlot > button')
    if (await toBottomBtn.isVisible().catch(() => false)) {
      await toBottomBtn.click()
    }

    // 5. Archived part switching via bot-open-part read-only bridge + return to active part
    const archResult = await page.evaluate(async () => {
      const res = await fetch('/api/godbot/team', {
        method: 'POST',
        headers: { 'content-type': 'application/json' },
        body: JSON.stringify({ endpoint: 'bot-open-part', payload: { botId: 'bot-main', sessionId: 'part-main-1' } }),
      })
      return res.json()
    })
    assert.equal(archResult.ok, true)
    await page.locator('.gb-sv-archive-banner').waitFor({ state: 'visible', timeout: 5000 })
    await page.locator('text=Archived prompt from part 1').waitFor({ state: 'visible', timeout: 5000 })
    await page.getByRole('button', { name: '返回当前会话' }).click()
    await page.locator('text=Inspect the Go host contract').waitFor({ state: 'visible', timeout: 5000 })
    assert.equal(await page.locator('.gb-sv-archive-banner').count(), 0)

    // 6. SSE live push update on Main Bot session
    const sseResp = await page.evaluate(async () => {
      const res = await fetch('/__test/emit-sse', {
        method: 'POST',
        headers: { 'content-type': 'application/json' },
        body: JSON.stringify({ text: 'New paragraph.\n\n'.repeat(12) + 'Live pushed message via Go SSE' }),
      })
      return res.status
    })
    assert.equal(sseResp, 200)
    await page.locator('text=Live pushed message via Go SSE').waitFor({ state: 'visible', timeout: 8000 })
    await waitForTranscriptEnd(page)

    // The group's first row is in a separate transcript segment. Its collapsed
    // header follows the running call across the group even when the count stays put.
    const setToolStatus = status => page.evaluate(async status => {
      const res = await fetch('/__test/live-tools', {
        method: 'POST',
        headers: { 'content-type': 'application/json' },
        body: JSON.stringify({ status }),
      })
      if (!res.ok) throw new Error(`Fixture update failed: ${res.status}`)
    }, status)
    await setToolStatus('running')
    const liveTool = page.locator('[data-gb-execution-tool="tool-live-1"]')
    const liveRun = page.locator('.gb-execution-inline').filter({ has: liveTool })
    const groupStart = page.locator('.gb-execution-inline').filter({ has: page.locator('[data-gb-execution-tool="tool-live-0"]') })
    const liveGroup = groupStart.locator('[data-gb-tool-group]')
    const preview = liveGroup.locator('.gb-tool-group-preview')
    await preview.filter({ hasText: 'web/src/main.js' }).waitFor()
    assert.equal(await liveGroup.getAttribute('aria-expanded'), 'false')
    assert.match(await liveGroup.textContent(), /3 (?:次工具调用|tool calls).*1 (?:项进行中|running)/u)
    assert.match(await preview.textContent(), /ReadFile/u)
    assert.equal(await liveTool.isVisible(), false)
    assert.equal(await groupStart.getAttribute('data-gb-tool-running'), '0')

    await page.setViewportSize({ width: 390, height: 844 })
    assert.ok(await liveGroup.evaluate(button => {
      const card = button.getBoundingClientRect()
      const column = button.closest('.gb-sv-column').getBoundingClientRect()
      return card.left >= column.left && card.right <= column.right
    }), 'collapsed live tool card should fit the narrow transcript')
    await page.setViewportSize({ width: 1440, height: 900 })

    await liveGroup.click()
    await preview.waitFor({ state: 'hidden' })
    await liveTool.and(page.locator('[data-status="running"]')).waitFor()
    await liveGroup.click()
    await preview.filter({ hasText: 'web/src/main.js' }).waitFor()

    await setToolStatus('second-running')
    await preview.filter({ hasText: 'ListFiles' }).waitFor()
    assert.match(await liveGroup.textContent(), /1 (?:项进行中|running)/u)
    assert.equal(await liveGroup.getAttribute('aria-expanded'), 'false')

    await setToolStatus('completed')
    await preview.waitFor({ state: 'hidden' })
    await liveGroup.click()
    await liveRun.and(page.locator('[data-gb-tool-running="0"]')).waitFor()
    await liveTool.and(page.locator('[data-status="completed"]')).waitFor()

    const setReplyStatus = status => page.evaluate(async status => {
      const res = await fetch('/__test/reply-status', {
        method: 'POST',
        headers: { 'content-type': 'application/json' },
        body: JSON.stringify({ status }),
      })
      if (!res.ok) throw new Error(`Fixture update failed: ${res.status}`)
    }, status)
    await setReplyStatus('waiting')
    await page.getByRole('status').filter({ hasText: '回复时间比平时更长。' }).waitFor()
    await setReplyStatus('retrying')
    await page.getByRole('status').filter({ hasText: '正在重试回复…' }).waitFor()
    await setReplyStatus('failed')
    await page.getByText('Agent 回复超时。', { exact: true }).waitFor()
    await page.locator('[data-reply-wait]').waitFor({ state: 'hidden' })
    await setReplyStatus('')

    const setActiveTool = active => page.evaluate(async active => {
      const res = await fetch('/__test/active-tool', {
        method: 'POST',
        headers: { 'content-type': 'application/json' },
        body: JSON.stringify({ active }),
      })
      if (!res.ok) throw new Error(`Fixture update failed: ${res.status}`)
    }, active)
    await setActiveTool(true)
    await setReplyStatus('waiting')
    const activeTool = page.locator('[data-active-tool="run_command"]')
    await activeTool.getByText('Deploy to HK').waitFor()
    assert.match(await activeTool.textContent(), /等待 run_command 完成/u)
    await page.locator('[data-reply-wait="waiting"]').waitFor({ state: 'hidden' })
    await page.reload()
    await activeTool.waitFor()
    await setReplyStatus('retrying')
    await page.locator('[data-reply-wait="retrying"]').waitFor()
    await activeTool.waitFor()
    await setActiveTool(false)
    await activeTool.waitFor({ state: 'hidden' })
    await setReplyStatus('')

    const setStreamStage = stage => page.evaluate(async stage => {
      const res = await fetch('/__test/stream-reply', {
        method: 'POST',
        headers: { 'content-type': 'application/json' },
        body: JSON.stringify({ stage }),
      })
      if (!res.ok) throw new Error(`Streaming fixture update failed: ${res.status}`)
    }, stage)
    await setStreamStage('joined')
    // A fresh browser view sees the live chat snapshot and misses the SSE start.
    await Promise.all([
      page.waitForResponse(res => new URL(res.url()).pathname === '/api/godbot/team/feed' && res.ok()),
      page.reload(),
    ])
    const chat = page.locator('[data-chat-flow]')
    const commentary = chat.getByText('Earlier commentary in the same turn.', { exact: true })
    const answer = chat.locator('.bt-bubble').filter({ hasText: 'Streaming answer with' })
    const link = answer.getByRole('link', { name: 'the reference', exact: true })
    const secondLink = answer.getByRole('link', { name: 'a second reference', exact: true })
    const liveMarkdown = answer.locator('.gb-markdown[data-streaming]')
    await commentary.waitFor()
    await answer.waitFor()
    assert.equal(await link.count(), 0, 'the Markdown link starts incomplete')

    await setStreamStage('overlap')
    await link.waitFor({ timeout: 5000 })
    assert.equal(await link.getAttribute('href'), 'https://example.com/stream-guide')
    assert.equal(await commentary.count(), 1)
    assert.equal(await answer.count(), 1, 'the overlapping fragment must not create a second answer')
    assert.equal(await liveMarkdown.count(), 1)
    assert.equal(await secondLink.count(), 0, 'the second link is still incomplete')

    await setStreamStage('continued')
    await secondLink.waitFor({ timeout: 5000 })
    assert.equal(await secondLink.getAttribute('href'), 'https://example.com/second-guide')
    assert.equal(await chat.locator('.gb-sv-streaming').count(), 0, 'the delta must render in the same reply')
    assert.equal(await commentary.count(), 1)
    assert.equal(await answer.count(), 1)
    assert.equal(await link.count(), 1)
    assert.equal(await liveMarkdown.count(), 1)

    await setStreamStage('saved')
    await answer.filter({ hasText: 'Reply saved.' }).waitFor()
    assert.equal(await liveMarkdown.count(), 0)
    assert.equal(await link.count(), 1)
    assert.equal(await secondLink.count(), 1)
    assert.equal(await commentary.count(), 1)
    assert.equal(await answer.count(), 1)

    // Desktop light screenshot
    await page.screenshot({ path: path.join(screenshotDir, 'desktop-light.png') })

    // 7. Group Chat switching (`room-chat`)
    await page.locator('.bt-side').getByText('Go Rewrite Group').first().click()
    await page.locator('text=Group reply synced via Go HTTP room-chat').waitFor({ state: 'visible', timeout: 8000 })

    // 8. Settings Modal: Appearance Dark/Light, Language switch, Host Build Identity
    await page.getByRole('button', { name: /Settings|设置/ }).first().click()
    await page.locator(`text=${host.buildId}`).waitFor({ state: 'visible', timeout: 5000 })
    await page.locator(`text=${host.clientSha256.slice(0, 12)}`).waitFor({ state: 'visible', timeout: 5000 })

    const settingsPages = page.locator('.bt-settings-nav .bt-settings-item')
    const selectedPage = page.locator('.bt-settings-item[aria-current="page"]')
    assert.equal(await selectedPage.evaluate(node => node === document.activeElement), true)
    await page.keyboard.press('Shift+Tab')
    assert.equal(await page.locator('.bt-settings-close:focus').count(), 1)
    await page.keyboard.press('Tab')
    await page.keyboard.press('End')
    assert.equal(await settingsPages.last().evaluate(node => node === document.activeElement), true)
    await page.keyboard.press('Home')
    assert.equal(await settingsPages.first().evaluate(node => node === document.activeElement), true)

    const schemeSelect = page.locator('[data-standalone-appearance] select')
    assert.equal(await schemeSelect.getAttribute('aria-label'), '显示模式')
    assert.equal(await schemeSelect.locator('option[value=light]').textContent(), '浅色')
    assert.equal(await page.locator('.bt-set-section').first().locator('.bt-set-card select').first().inputValue(), 'system')

    const assertScheme = async (scheme, token, surface) => {
      await page.waitForFunction(mode => document.body.hasAttribute('data-ds-dark-theme') === (mode === 'dark'), scheme)
      const actual = await page.evaluate(() => ({
        scheme: getComputedStyle(document.documentElement).colorScheme,
        rootToken: getComputedStyle(document.documentElement).getPropertyValue('--dsw-alias-bg-base').trim(),
        bodyToken: getComputedStyle(document.body).getPropertyValue('--dsw-alias-bg-base').trim(),
        surface: getComputedStyle(document.querySelector('.gb_centerCol')).backgroundColor,
      }))
      assert.deepEqual(actual, { scheme, rootToken: token, bodyToken: token, surface })
    }

    await schemeSelect.selectOption('dark')
    await assertScheme('dark', '#101923', 'rgb(16, 25, 35)')
    await page.screenshot({ path: path.join(screenshotDir, 'desktop-dark-settings.png') })

    await page.getByLabel('界面语言').selectOption('en')
    await page.getByRole('button', { name: /General/ }).first().waitFor({ state: 'visible', timeout: 5000 })
    await page.getByLabel('Color scheme').waitFor({ state: 'visible' })
    assert.equal(await schemeSelect.locator('option[value=light]').textContent(), 'Light')

    // On phones the navigation runs horizontally. A vertical glider would paint
    // the entire strip, and a stacked chevron would add a blank line per Bot.
    await page.setViewportSize({ width: 320, height: 720 })
    assert.equal(await page.locator('.bt-settings-nav > .bt-thumb').isVisible(), false)
    assert.ok(await page.locator('.bt-look-seg button').evaluateAll(nodes =>
      nodes.length > 0 && nodes.every(node => node.scrollWidth <= node.clientWidth + 1)))
    await settingsPages.filter({ hasText: /^Bots$/ }).click()
    const botRow = page.locator('.bt-settings button.bt-set-row:has(.bt-set-bot)').first()
    assert.equal(await botRow.evaluate(row => getComputedStyle(row).flexDirection), 'row')
    await settingsPages.filter({ hasText: 'Phone' }).click()
    assert.ok(await page.locator('.bt-phone-server input').evaluate(input => input.clientHeight >= 32))
    await settingsPages.filter({ hasText: /^Usage$/ }).click()
    await page.locator('.bt-us-empty').waitFor({ state: 'visible' })
    await page.keyboard.press('Home')
    await page.keyboard.press('Enter')
    await schemeSelect.waitFor({ state: 'visible' })
    await page.setViewportSize({ width: 1440, height: 900 })

    await page.emulateMedia({ colorScheme: 'dark' })
    await schemeSelect.selectOption('light')
    await assertScheme('light', '#fbfcfd', 'rgb(251, 252, 253)')
    await page.getByLabel('界面语言').selectOption('zh')
    await page.reload()
    await schemeSelect.waitFor({ state: 'visible' })
    assert.equal(await schemeSelect.inputValue(), 'light')
    await assertScheme('light', '#fbfcfd', 'rgb(251, 252, 253)')

    await schemeSelect.selectOption('system')
    await assertScheme('dark', '#101923', 'rgb(16, 25, 35)')
    await page.emulateMedia({ colorScheme: 'light' })
    await assertScheme('light', '#fbfcfd', 'rgb(251, 252, 253)')
    await page.keyboard.press('Escape')

    // 9. Narrow / Mobile viewport check (390x844) + Login view mobile check
    await page.setViewportSize({ width: 390, height: 844 })
    await page.waitForTimeout(200)
    const overflow = await page.evaluate(() => document.documentElement.scrollWidth - document.documentElement.clientWidth)
    assert.ok(overflow <= 2, `Narrow viewport horizontal overflow too large: ${overflow}px`)
    await page.screenshot({ path: path.join(screenshotDir, 'mobile-workspace.png') })

    const mobileGuest = await browser.newContext({ viewport: { width: 390, height: 844 }, colorScheme: 'light' })
    const guestPage = await mobileGuest.newPage()
    await guestPage.goto(host.origin + '/login', { waitUntil: 'domcontentloaded' })
    await guestPage.locator('[data-godbot-login]').waitFor({ state: 'visible', timeout: 8000 })
    const loginCard = guestPage.locator('.gb-login-card')
    assert.equal(await loginCard.evaluate(card => getComputedStyle(card).backgroundColor), 'rgb(255, 255, 255)')
    await guestPage.emulateMedia({ colorScheme: 'dark' })
    await guestPage.waitForFunction(() => document.body.hasAttribute('data-ds-dark-theme'))
    assert.equal(await loginCard.evaluate(card => getComputedStyle(card).backgroundColor), 'rgb(31, 31, 31)')
    await guestPage.emulateMedia({ colorScheme: 'light' })
    await guestPage.waitForFunction(() => !document.body.hasAttribute('data-ds-dark-theme'))
    await guestPage.screenshot({ path: path.join(screenshotDir, 'mobile-login.png') })
    // A late invalid-link response should not take focus back from account login.
    await guestPage.route('**/login/account', route => route.fulfill({ json: { ok: true, value: { provider: 'password' } } }))
    const pendingLogin = Promise.withResolvers()
    await guestPage.route('**/?token=*', route => pendingLogin.resolve(route))
    await guestPage.reload()
    await guestPage.locator('.gb-login-recovery summary').click()
    await guestPage.getByLabel('一次性登录链接或令牌').fill('invalid')
    await guestPage.getByRole('button', { name: '进入工作台' }).click()
    const request = await pendingLogin.promise
    await guestPage.locator('input[name=username]').focus()
    await request.fulfill({ status: 401 })
    await guestPage.locator('#gb-link-error').waitFor()
    assert.equal(await guestPage.evaluate(() => document.activeElement.name), 'username')
    await mobileGuest.close()

    assert.deepEqual(pageErrors, [], `Unexpected page errors: ${pageErrors.join('\n')}`)
    assert.deepEqual(consoleErrors, [], `Unexpected console errors: ${consoleErrors.join('\n')}`)
    assert.deepEqual(serverErrors, [], `Unexpected server errors: ${serverErrors.join('\n')}`)

    console.log(JSON.stringify({
      ok: true,
      host: {
        version: host.version,
        buildId: host.buildId,
        clientSha256: host.clientSha256,
        mode: clientIdentity.mode,
      },
      checks: [
        'login-401-and-invalid-token-alert',
        'one-time-token-redemption-and-replay-rejection',
        'httponly-cookie-and-session-204',
        'readonly-mode-and-markdown-sanitization',
        'resize-pinned-and-reading-history',
        'wheel-to-end-after-reflow-and-over-thinking',
        'code-copy-failure-and-retry',
        'compact-inline-tools-and-interrupted-process',
        'pagination-chat-beforeSeq-and-earlier-part',
        'archived-partId-switch-and-return',
        'sse-live-message-push',
        'sse-live-tool-count-and-settlement',
        'sse-reply-wait-retry-and-timeout',
        'sse-unanchored-tool-wait-reload-and-settlement',
        'sse-stream-reconciles-with-chat-markdown-and-saved-reply',
        'group-room-chat-view',
        'settings-build-identity-theme-and-locale',
        'mobile-390x844-layout',
      ],
      screenshots: ['desktop-light.png', 'desktop-dark-settings.png', 'mobile-workspace.png', 'mobile-login.png']
        .map(f => path.join(screenshotDir, f)),
    }, null, 2))
  } catch (err) {
    let domSnippet = ''
    try {
      if (page) domSnippet = (await page.locator('#root').innerHTML()).slice(0, 1200)
    } catch { /* ignore */ }
    console.error('E2E diagnostics:', JSON.stringify({ pageErrors, consoleErrors, serverErrors, domSnippet }, null, 2))
    throw err
  } finally {
    if (browser) await browser.close()
    await stop()
    if (!process.env.GODBOT_E2E_SCREENSHOTS) {
      rmSync(tempRoot, { recursive: true, force: true })
    }
  }
}

await main()
