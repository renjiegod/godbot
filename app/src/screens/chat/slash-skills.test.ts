import assert from 'node:assert/strict'
import test from 'node:test'
import { mentionWireText } from '../../team/mention-directory.ts'
import {
  buildSlashSections,
  consumeSlashRange,
  keepSlashDraft,
  missingSlashCatalog,
  parseSlashCatalog,
  slashDraft,
  slashPreviewText,
  slashQueryAt,
} from './slash-skills.ts'

test('slashQueryAt matches leading slash, inline slash after whitespace, and $skill without matching URLs or paths', () => {
  assert.deepEqual(slashQueryAt('/off', 4, true), {
    trigger: '/',
    query: 'off',
    start: 0,
    end: 4,
    skillsOnly: false,
  })
  assert.deepEqual(slashQueryAt('Check $dyt', 10, true), {
    trigger: '$',
    query: 'dyt',
    start: 6,
    end: 10,
    skillsOnly: true,
  })
  assert.deepEqual(slashQueryAt('Check /office now', 13, true), {
    trigger: '/',
    query: 'office',
    start: 6,
    end: 13,
    skillsOnly: true,
  })
  assert.equal(slashQueryAt('https://example.com/test', 24, true), null)
  assert.equal(slashQueryAt('app/src/screens', 15, true), null)
  assert.equal(slashQueryAt('Check /office', 13, false), null)
})

test('parseSlashCatalog and buildSlashSections group Agent skills, Godbot skills, and commands with description search', () => {
  const catalog = parseSlashCatalog({
    route: 'local-codex-cli',
    agentName: 'Codex CLI',
    probePending: true,
    items: [
      { id: 'cli-skill:dyt-ashare', name: 'dyt-ashare', kind: 'skill', source: 'cli-skill', sourceLabel: 'Codex CLI', description: '中国 A股 股票行情分析', acceptsAttachments: true },
      { id: 'bot-skill:pr-gate', name: 'pr-gate', kind: 'skill', source: 'bot-skill', sourceLabel: 'Bot', description: 'PR checklist', acceptsAttachments: true },
      { id: 'team-skill:office', name: 'office', kind: 'skill', source: 'team-skill', sourceLabel: 'Team', description: 'Inspect DOCX and XLSX', acceptsAttachments: true },
      { id: 'cli-command:review', name: 'review', kind: 'command', source: 'cli-command', sourceLabel: 'Codex CLI', description: 'Review uncommitted changes', inputHint: 'Focus' },
    ],
  })
  assert.equal(catalog.probePending, true)
  assert.equal(catalog.items.length, 4)

  const sections = buildSlashSections({
    query: '',
    catalog,
    selectedSkills: [],
    canSetGoal: true,
    canSchedule: true,
    translate: text => text,
  })
  assert.deepEqual(sections.map(section => section.key), ['cli-skills', 'godbot-skills', 'commands'])
  assert.deepEqual(sections[0].rows.map(row => row.label), ['/dyt-ashare'])
  assert.deepEqual(sections[1].rows.map(row => row.label), ['/pr-gate', '/office'])
  assert.deepEqual(sections[2].rows.map(row => row.label), ['/goal', '/scheduled-task', '/review'])

  const filtered = buildSlashSections({
    query: '股票',
    catalog,
    selectedSkills: [],
    translate: text => text,
  })
  assert.deepEqual(filtered.flatMap(section => section.rows.map(row => row.label)), ['/dyt-ashare'])

  const afterSkillPicked = buildSlashSections({
    query: '',
    catalog,
    selectedSkills: [catalog.items[0]],
    canSetGoal: true,
    translate: text => text,
  })
  assert.deepEqual(afterSkillPicked.map(section => section.key), ['godbot-skills'])
})

test('consumeSlashRange preserves remote mention spans and slashDraft persists per chat key', () => {
  const target = 'godbot://bot/host-1/helper'
  const draft = {
    text: '/off @Helper review',
    selections: [{ start: 5, end: 12, label: 'Helper', target }],
    references: [],
  }
  const updated = consumeSlashRange(draft, { start: 0, end: 5 })
  assert.equal(mentionWireText(updated), '@[Helper](' + target + ') review')

  const catalog = parseSlashCatalog({
    items: [{ name: 'office', kind: 'skill', source: 'team-skill', description: 'Office' }],
  })
  keepSlashDraft('host:bot:lead', { skills: [catalog.items[0]], slashCommand: null })
  assert.equal(slashDraft('host:bot:lead').skills[0].name, 'office')
  assert.equal(slashDraft('host:bot:other').skills.length, 0)
  keepSlashDraft('host:bot:lead', { skills: [], slashCommand: null })
  assert.equal(slashDraft('host:bot:lead').skills.length, 0)

  assert.equal(
    slashPreviewText('Analyze Q4', [{ source: 'cli-skill', name: 'dyt-ashare' }, { source: 'team-skill', name: 'office' }]),
    '/dyt-ashare /office\nAnalyze Q4',
  )
  assert.equal(slashPreviewText('', [{ source: 'team-skill', name: 'office' }]), '/office')
  assert.equal(slashPreviewText('focus on auth', [], { source: 'cli-command', name: 'review' }), '/review focus on auth')
  assert.equal(missingSlashCatalog({ code: 'bot/unavailable' }), true)
  assert.equal(missingSlashCatalog({ code: 'link/offline' }), false)
})
