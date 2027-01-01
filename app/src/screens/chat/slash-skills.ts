import { editMentionDraft } from '../../team/mention-directory.ts'
import type { ChatDraft } from './conversation-references.ts'

export const SLASH_SKILLS_CAPABILITY = 'slash-skills-v1'
export const MAX_SLASH_SKILLS = 6

export type SlashSource = 'cli-skill' | 'bot-skill' | 'team-skill' | 'cli-command'

export interface SlashCatalogItem {
  id: string
  name: string
  kind: 'skill' | 'command'
  source: SlashSource
  sourceLabel: string
  description: string
  inputHint: string
  acceptsAttachments: boolean
}

export interface SlashCatalog {
  route: string
  agentName: string
  probePending: boolean
  items: SlashCatalogItem[]
}

export interface SlashWireSkill {
  source: 'cli-skill' | 'bot-skill' | 'team-skill'
  name: string
}

export interface SlashWireCommand {
  source: 'cli-command'
  name: string
}

export interface SlashDraft {
  skills: SlashCatalogItem[]
  slashCommand: SlashCatalogItem | null
}

export interface SlashTrigger {
  trigger: '/' | '$'
  query: string
  start: number
  end: number
  skillsOnly: boolean
}

export interface SlashOptionRow {
  key: string
  matchName: string
  label: string
  description: string
  badge?: string
  skill?: SlashCatalogItem
  slashCommand?: SlashCatalogItem
  localAction?: 'goal' | 'schedules'
}

export interface SlashOptionSection {
  key: string
  title: string
  rows: SlashOptionRow[]
}

export const slashSkillKey = (item: Pick<SlashCatalogItem, 'source' | 'name'>): string =>
  `${item.source}:${item.name.toLowerCase()}`

export function parseSlashCatalog(value: unknown): SlashCatalog {
  if (!value || typeof value !== 'object') {
    return { route: '', agentName: '', probePending: false, items: [] }
  }
  const record = value as Record<string, unknown>
  const rawItems = Array.isArray(record.items) ? record.items : []
  const items: SlashCatalogItem[] = []
  const seen = new Set<string>()
  for (const raw of rawItems) {
    if (!raw || typeof raw !== 'object') continue
    const entry = raw as Record<string, unknown>
    const name = typeof entry.name === 'string' ? entry.name.trim() : ''
    const source = typeof entry.source === 'string' ? entry.source.trim() : ''
    const kind = entry.kind === 'skill' ? 'skill' : entry.kind === 'command' ? 'command' : null
    if (!name || !kind || !['cli-skill', 'bot-skill', 'team-skill', 'cli-command'].includes(source)) continue
    const typedSource = source as SlashSource
    const dedup = `${typedSource}:${name.toLowerCase()}`
    if (seen.has(dedup)) continue
    seen.add(dedup)
    items.push({
      id: typeof entry.id === 'string' && entry.id ? entry.id : `${typedSource}:${name}`,
      name,
      kind,
      source: typedSource,
      sourceLabel: typeof entry.sourceLabel === 'string' ? entry.sourceLabel : '',
      description: typeof entry.description === 'string' ? entry.description : '',
      inputHint: typeof entry.inputHint === 'string' ? entry.inputHint : '',
      acceptsAttachments: entry.acceptsAttachments === true,
    })
  }
  return {
    route: typeof record.route === 'string' ? record.route : '',
    agentName: typeof record.agentName === 'string' ? record.agentName : '',
    probePending: record.probePending === true,
    items,
  }
}

export function missingSlashCatalog(failure: unknown): boolean {
  if (!failure || typeof failure !== 'object' || !('code' in failure)) return false
  const code = (failure as { code?: unknown }).code
  return code === 'bot/unavailable' || code === 'bot/not-found' || code === 'bot/forbidden' || code === 'bot/read-only'
}

export function slashQueryAt(text: string, cursor: number, allowInlineSkills: boolean): SlashTrigger | null {
  const leading = /^\/([^\s/]*)$/u.exec(text)
  if (leading && cursor >= 1 && cursor <= text.length) {
    return { trigger: '/', query: leading[1], start: 0, end: text.length, skillsOnly: false }
  }
  if (!allowInlineSkills || cursor < 1 || cursor > text.length) return null
  const before = text.slice(0, cursor)
  const dollar = /(^|\s)\$([^\s$/]*)$/u.exec(before)
  if (dollar) {
    const query = dollar[2]
    return { trigger: '$', query, start: cursor - query.length - 1, end: cursor, skillsOnly: true }
  }
  const inlineSlash = /\s\/([^\s/]*)$/u.exec(before)
  if (inlineSlash) {
    const query = inlineSlash[1]
    return { trigger: '/', query, start: cursor - query.length - 1, end: cursor, skillsOnly: true }
  }
  return null
}

function matchRank(row: SlashOptionRow, needle: string): number {
  if (!needle) return 0
  const name = row.matchName.toLowerCase()
  if (name === needle) return 0
  if (name.startsWith(needle)) return 1
  if (name.includes(needle)) return 2
  const desc = `${row.description} ${row.badge ?? ''}`.toLowerCase()
  if (desc.includes(needle)) return 3
  return -1
}

function rankRows(rows: SlashOptionRow[], needle: string): SlashOptionRow[] {
  if (!needle) return rows
  return rows
    .map(row => ({ row, rank: matchRank(row, needle) }))
    .filter(item => item.rank >= 0)
    .sort((a, b) => a.rank - b.rank)
    .map(item => item.row)
}

export function buildSlashSections(options: {
  query: string
  catalog: SlashCatalog | null
  selectedSkills: SlashCatalogItem[]
  skillsOnly?: boolean
  hasPhotos?: boolean
  hasReferences?: boolean
  canSetGoal?: boolean
  canSchedule?: boolean
  translate: (key: string) => string
}): SlashOptionSection[] {
  const {
    query,
    catalog,
    selectedSkills,
    skillsOnly = false,
    hasPhotos = false,
    hasReferences = false,
    canSetGoal = false,
    canSchedule = false,
    translate: tr,
  } = options
  const needle = query.trim().toLowerCase()
  const picked = new Set(selectedSkills.map(slashSkillKey))
  const items = catalog?.items ?? []
  const sections: SlashOptionSection[] = []

  const cliSkills = rankRows(
    items
      .filter(item => item.source === 'cli-skill' && !picked.has(slashSkillKey(item)))
      .map(item => ({
        key: item.id,
        matchName: item.name,
        label: '/' + item.name,
        description: item.description,
        badge: item.sourceLabel || catalog?.agentName || undefined,
        skill: item,
      })),
    needle,
  )
  if (cliSkills.length > 0) {
    sections.push({
      key: 'cli-skills',
      title: catalog?.agentName ? `${catalog.agentName} · ${tr('Skills')}` : tr('Agent skills'),
      rows: cliSkills,
    })
  }

  const godbotSkills = rankRows(
    items
      .filter(item => (item.source === 'bot-skill' || item.source === 'team-skill') && !picked.has(slashSkillKey(item)))
      .map(item => ({
        key: item.id,
        matchName: item.name,
        label: '/' + item.name,
        description: item.description,
        badge: tr(item.source === 'bot-skill' ? 'Bot skill' : 'Team skill'),
        skill: item,
      })),
    needle,
  )
  if (godbotSkills.length > 0) {
    sections.push({
      key: 'godbot-skills',
      title: tr('Bot & team skills'),
      rows: godbotSkills,
    })
  }

  if (!skillsOnly && selectedSkills.length === 0 && !hasReferences && !hasPhotos) {
    const commandRows: SlashOptionRow[] = []
    const seen = new Set<string>()
    if (canSetGoal) {
      seen.add('goal')
      commandRows.push({
        key: 'local:goal',
        matchName: 'goal',
        label: '/goal',
        description: tr('Set a goal'),
        localAction: 'goal',
      })
    }
    if (canSchedule) {
      seen.add('scheduled-task')
      commandRows.push({
        key: 'local:scheduled-task',
        matchName: 'scheduled-task',
        label: '/scheduled-task',
        description: tr('Scheduled task'),
        localAction: 'schedules',
      })
    }
    for (const item of items) {
      if (item.source !== 'cli-command') continue
      const lower = item.name.toLowerCase()
      if (seen.has(lower)) continue
      seen.add(lower)
      commandRows.push({
        key: item.id,
        matchName: item.name,
        label: '/' + item.name,
        description: item.description || item.inputHint,
        badge: item.sourceLabel || catalog?.agentName || undefined,
        slashCommand: item,
      })
    }
    const rankedCommands = rankRows(commandRows, needle)
    if (rankedCommands.length > 0) {
      sections.push({
        key: 'commands',
        title: tr('Session commands'),
        rows: rankedCommands,
      })
    }
  }

  return sections
}

export function consumeSlashRange(draft: ChatDraft, range: { start: number; end: number }): ChatDraft {
  if (range.end <= range.start) return draft
  const nextText = draft.text.slice(0, range.start) + draft.text.slice(range.end)
  return { ...editMentionDraft(draft, nextText), references: draft.references }
}

export function slashPreviewText(
  text: string,
  skills?: SlashWireSkill[],
  slashCommand?: SlashWireCommand | null,
): string {
  if (slashCommand) {
    return ['/' + slashCommand.name, text].filter(Boolean).join(' ')
  }
  if (skills && skills.length > 0) {
    return [skills.map(skill => '/' + skill.name).join(' '), text].filter(Boolean).join('\n')
  }
  return text
}

const slashDrafts = new Map<string, SlashDraft>()
const EMPTY_SLASH_DRAFT: SlashDraft = { skills: [], slashCommand: null }

export function slashDraft(key: string): SlashDraft {
  return slashDrafts.get(key) ?? EMPTY_SLASH_DRAFT
}

export function keepSlashDraft(key: string, draft: SlashDraft): void {
  slashDrafts.delete(key)
  if (draft.skills.length > 0 || draft.slashCommand !== null) {
    slashDrafts.set(key, draft)
  }
  if (slashDrafts.size > 32) {
    const first = slashDrafts.keys().next().value
    if (first !== undefined) slashDrafts.delete(first)
  }
}
