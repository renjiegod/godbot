import assert from 'node:assert/strict'
import test from 'node:test'
import { lexer, type Token } from 'marked'
import { genuiBlocks } from '../../../godbot/shared/genui.js'

const id = 'Automation_0123456789abcdef0123456789abcdef'
const json = JSON.stringify({ display_automation: { automation_id: id } })
const marker = '\ue200genui\ue202' + json + '\ue201'
const parse = (text: string, live = false): Token[] => genuiBlocks(lexer(text), live)
const kinds = (text: string, live = false) => parse(text, live).map(part => part.type)

test('assistant task cards preserve Markdown, neighbouring links and the cached tokens', () => {
  const body = '**计划**\n\n1. 核对报告\n2. 跟进\n\n[报告](https://example.test/report)\n' + marker + '\n结束'
  const tokens = lexer(body)
  const saved = JSON.stringify(tokens)
  const blocks = genuiBlocks(tokens)
  assert.deepEqual(blocks.map((block: Token) => block.type), ['paragraph', 'space', 'list', 'space', 'paragraph', 'genuiAutomation', 'paragraph'])
  assert.equal(blocks[4].tokens[0].href, 'https://example.test/report')
  assert.equal(blocks[5].id, id)
  assert.equal(blocks[6].tokens[0].text, '结束')
  assert.equal(JSON.stringify(tokens), saved)
  assert.deepEqual(kinds(marker + marker), ['genuiAutomation', 'genuiAutomation'])
  assert.deepEqual(kinds('genui ' + json), ['genuiAutomation'])
  assert.deepEqual(kinds('~~~genui\n' + json + '\n~~~'), ['genuiAutomation'])
})

test('streamed task references only become cards once complete', () => {
  const partial = marker.slice(0, -1)
  assert.deepEqual(kinds(partial, true), [])
  assert.deepEqual(kinds(marker, true), ['genuiAutomation'])
  assert.deepEqual(kinds(marker), ['genuiAutomation'])
  assert.deepEqual(kinds(partial), ['paragraph'])
  assert.deepEqual(kinds('~~~genui\n' + json, true), ['code'])
  assert.deepEqual(kinds('before ' + marker + ' next ' + partial, true), ['paragraph', 'genuiAutomation', 'paragraph'])
})

test('ordinary Markdown, unknown payloads and invalid IDs stay literal', () => {
  for (const sample of ['genui', 'example genui ' + json, '    genui ' + json, '> ' + marker,
    '\x60' + marker + '\x60', '~~~json\n' + marker + '\n~~~', '[' + marker + '](https://example.test)',
    'sample <code>' + marker + '</code>',
    marker.replace('display_automation', 'other'), marker.replace(id, '../task'), marker.replace(id, ''),
    marker.replace(id, id + 'x'.repeat(150)), marker.replace('}}', ',"url":"https://example.test"}}'),
    marker.replace('}}', '}'), 'genui {"display_automation":null}']) {
    assert.deepEqual(parse(sample), Array.from(lexer(sample)), sample)
  }
})
