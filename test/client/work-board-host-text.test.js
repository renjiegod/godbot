import assert from 'node:assert/strict'
import { readFileSync } from 'node:fs'
import { registerHooks } from 'node:module'
import { after, before, test } from 'node:test'
import { DICTIONARY, hostPattern, hostText, installLocale } from '../../src/client/team-ui/i18n.js'
import { commentText } from '../../src/team/work-board-discussion-format.js'

const cjk = /[㐀-鿿]/

let active = 'zh'
let vocabulary
let hooks
let uninstall

before(async () => {
  hooks = registerHooks({
    resolve(specifier, context, nextResolve) {
      if (specifier === 'react') return { url: 'mock:react', shortCircuit: true }
      return nextResolve(specifier, context)
    },
    load(url, context, nextLoad) {
      if (url !== 'mock:react') return nextLoad(url, context)
      return {
        format: 'module',
        shortCircuit: true,
        source: `
          export const useCallback = (fn) => fn;
          export const useEffect = () => {};
          export const useRef = (v) => ({ current: v });
          export const useState = (v) => [v, () => {}];
        `,
      }
    },
  })
  vocabulary = await import('../../src/shared/work-board.js')
  uninstall = installLocale({
    register() {},
    getLocale: () => ({ active }),
    bind: () => key => DICTIONARY[active]?.[key] ?? key,
  })
})

after(() => {
  uninstall?.()
  hooks?.deregister()
})

test('hostText translates host messages only, in the interface language', () => {
  active = 'zh'
  assert.equal(hostText('Waiting for the successor turn.'), '等待接续的回合。')
  assert.equal(hostText('A comment can be at most 20000 characters long.'), '评论最多 20000 个字符。')
  assert.equal(hostText('Deliveries waiting for review: 3'), '3 项交付等待验收')
  assert.equal(hostText('Automatic failover from Codex.'), '已从 Codex 自动切换。')
  assert.equal(hostText('Automatic failover from the previous Bot.'), '已从上一个 Bot 自动切换。')
  // A Bot's own progress passes through untouched.
  assert.equal(hostText('Waiting for the successor turn. Then I ship it.'), 'Waiting for the successor turn. Then I ship it.')
  assert.equal(hostText('SOL 空单止损规则正常'), 'SOL 空单止损规则正常')
  // The Android client translates numbers and names with the same patterns.
  assert.equal(hostPattern('Deliveries waiting for review: 2', 'zh'), '2 项交付等待验收')
  assert.equal(hostPattern('Waiting for the successor turn.', 'zh'), null)
  active = 'zh-TW'
  assert.equal(hostText('The goal is paused.'), '目標已暫停。')
  active = 'en'
  assert.equal(hostText('Waiting for the successor turn.'), 'Waiting for the successor turn.')
  active = 'zh'
})

test('activity comments the host files show its words in the interface language', () => {
  active = 'zh'
  for (const body of [
    'The host restarted. Waiting for an attributable continuation or delivery receipt.',
    'Failover delivery needs checking before this work can be retried.',
    'The queued input was withdrawn.',
  ]) {
    assert.match(commentText({ activity: 'blocked', body }, hostText), cjk, `Expected Chinese translation for: ${body}`)
  }
  assert.equal(commentText({ activity: 'blocked', body: 'The queued input was withdrawn.' }, hostText), '排队中的消息已撤回。')
  // A Bot's own words, and every comment a person or Bot posts, read as written.
  assert.equal(commentText({ activity: 'progress', body: 'Waiting for the successor turn. Then I ship it.' }, hostText),
    'Waiting for the successor turn. Then I ship it.')
  assert.equal(commentText({ body: 'Waiting for the successor turn.' }, hostText), 'Waiting for the successor turn.')
  assert.equal(commentText({ activity: 'started', body: '' }, hostText), '')
  active = 'en'
  assert.equal(commentText({ activity: 'blocked', body: 'The queued input was withdrawn.' }, hostText), 'The queued input was withdrawn.')
  active = 'zh'
  // The activity stream shows each comment through commentText(), never the raw body.
  const discussion = readFileSync(new URL('../../src/client/work-board-discussion.js', import.meta.url), 'utf8')
  assert.match(discussion, /MarkdownText, \{ text: commentText\(entry, hostText\)/)
  assert.doesNotMatch(discussion, /MarkdownText, \{ text: entry\.body\b/)
})

test('board names and history phrases have Chinese in both clients', () => {
  const { phaseNames, sourceNames, markNames, actionNames, eventPhrases, lifecycleNames, auditFields, otherEventPhrase } = vocabulary
  const maps = { phaseNames, sourceNames, markNames, actionNames, eventPhrases, lifecycleNames, auditFields, other: { otherEventPhrase } }
  const missing = []
  for (const [name, map] of Object.entries(maps)) {
    for (const [key, text] of Object.entries(map)) {
      if (!Object.hasOwn(DICTIONARY.zh, text)) missing.push(`${name}.${key}: ${text}`)
    }
  }
  assert.deepEqual(missing, [])
})

test('history event phrases format standard and fallback moves', () => {
  const { eventPhrase } = vocabulary
  // A blocked move records its failure code as the kind; it reads by where the work went.
  assert.equal(eventPhrase({ kind: 'stopped', from: 'running', state: 'blocked' }), 'marked the work blocked')
  assert.equal(eventPhrase({ kind: 'restart', from: 'queued', state: 'blocked' }), 'marked the work blocked')
  assert.equal(eventPhrase({ kind: 'dependency', state: 'waiting' }), 'updated the subtask status')
  assert.equal(eventPhrase({ kind: 'something-new', state: 'running' }), 'updated the work')
})
