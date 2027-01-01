// The standalone shell's writable composer, without React: which composer a
// conversation gets, the per-chat drafts, the "@" and "/" menus, what a send
// carries, and the queue the host reports. The DSH shell draws its own composer;
// this one speaks the team channel (`send`, `stage-image`, `stage-file`, `stop-chat`) and the
// session controller methods (`session/state`, `session/updateQueue`) directly.
import { mentionRows } from '../../../src/client/team-ui/at-menu.js'
import { commandEntries } from '../../../src/client/team-ui/command-actions.js'
import { sendsOnEnter } from '../../../src/client/team-ui/enter-key.js'
import { t } from '../../../src/client/team-ui/i18n.js'
import { parseSideLine, sideQueryMatches, sideSurface, SIDE_TOKEN } from '../../../src/client/team-ui/side-model.js'
import { slashQuery } from '../../../src/client/slash-input.js'

// The photo types `stage-image` keeps (internal/host stagedTypes, core/channel.js).
export const STAGED_TYPES = new Set(['image/jpeg', 'image/png', 'image/webp', 'image/gif'])
// A team request body is capped at 2 MiB (internal/httpapi maxBody); its base64
// grows an attachment by a third, so a larger photo is scaled down before staging
// and legacy single-shot `stage-file` calls stay within this bound.
export const MAX_STAGE_BYTES = 1_450_000
// Streaming HTTP (`POST /api/godbot/stage-file`) and chunked workbench uploads
// (`stage-file-upload`) stream to disk without the 2 MiB JSON body limit.
export const MAX_CHAT_FILE_BYTES = 256 * 1024 * 1024
export const UPLOAD_CHUNK_BYTES = 512 * 1024
export const MAX_DRAFT_ATTACHMENTS = 8
export const MAX_CONVERSATION_REFS = 3
export const MAX_DRAFT_SKILLS = 6
export const SLASH_SKILLS_CAPABILITY = 'slash-skills-v1'
export const WORKBENCH_CHAT_FILES = 'workbench-chat-files-v1'
export const WORKBENCH_CHAT_FILE_CHUNKS = 'workbench-chat-file-chunks-v1'

export function chatFileLimit({ local = true, canChunkFiles = false } = {}) {
  return local || canChunkFiles ? MAX_CHAT_FILE_BYTES : MAX_STAGE_BYTES
}

// Stages one chat file via direct binary streaming on the local host, single-shot
// `stage-file` for small remote files / legacy targets, or chunked `stage-file-upload`
// for larger files over a paired workbench.
export async function stageChatFile(attachment, { local = true, call, canChunkFiles = false, uploadLocalFile, onProgress } = {}) {
  const file = attachment.file
  const name = attachment.name || file?.name || 'file'
  if (local) {
    const staged = await uploadLocalFile(file, name)
    onProgress?.(file?.size ?? 0, file?.size ?? 0)
    return staged
  }
  const size = file?.size ?? 0
  if (!canChunkFiles || size <= MAX_STAGE_BYTES) {
    const data = bytesToBase64(new Uint8Array(await file.arrayBuffer()))
    const staged = await call('stage-file', { name, data })
    onProgress?.(size, size)
    return staged
  }
  const started = await call('stage-file-upload', { op: 'start', name, size })
  const uploadId = started?.uploadId
  if (!uploadId) throw new Error('Could not start the file upload.')
  const chunkBytes = Number.isSafeInteger(started?.chunkBytes) && started.chunkBytes > 0
    ? Math.min(started.chunkBytes, UPLOAD_CHUNK_BYTES)
    : UPLOAD_CHUNK_BYTES
  try {
    let offset = 0
    while (offset < size) {
      const end = Math.min(size, offset + chunkBytes)
      const slice = new Uint8Array(await file.slice(offset, end).arrayBuffer())
      const ack = await call('stage-file-upload', { op: 'chunk', uploadId, offset, data: bytesToBase64(slice) })
      offset = Number.isSafeInteger(ack?.offset) && ack.offset >= end ? ack.offset : end
      onProgress?.(offset, size)
    }
    return await call('stage-file-upload', { op: 'finish', uploadId })
  } catch (error) {
    void call('stage-file-upload', { op: 'abort', uploadId }).catch(() => {})
    throw error
  }
}

// Which composer a conversation shows: a host that names a read-only reason keeps the
// read-only badge; an earlier part, a DSH Agent session and a missing target read only.
export function composerMode(roster, target) {
  if (!roster?.ready || !target) return 'none'
  if (roster.readOnly) return 'read-only'
  if (target.kind === 'agent') return 'agent'
  if (target.isArchivedPart) return 'archived'
  return 'writable'
}

// The conversation the composer writes to and the ids its requests name.
export function composerTarget(target) {
  if (!target) return null
  if (target.kind === 'room') return { kind: 'room', sessionId: target.sessionId, roomId: target.roomId, ownerId: target.roomId }
  return { kind: 'bot', sessionId: target.sessionId, botId: target.botId, ownerId: target.botId }
}

// Whether a turn runs in the conversation: the host's partsRunning for a Bot's chat,
// its group work for a group.
export function isRunning(roster, work, target) {
  if (!target) return false
  if (roster?.partsRunning?.[target.sessionId] === true) return true
  if (target.kind === 'bot') return work?.turns?.[target.sessionId] !== undefined
  const here = work?.rooms?.[target.roomId]
  return Array.isArray(here) && here.length > 0
}

// The approval cards this conversation waits on.
export function approvalsFor(work, target) {
  if (!target) return []
  const all = Array.isArray(work?.approvals) ? work.approvals : []
  return target.kind === 'room'
    ? all.filter(entry => entry?.roomId === target.roomId)
    : all.filter(entry => entry?.roomId === undefined && (entry?.sessionId === target.sessionId || (entry?.sessionId === undefined && entry?.botId === target.botId)))
}

// --- drafts --------------------------------------------------------------------------

const EMPTY_DRAFT = Object.freeze({ text: '', attachments: Object.freeze([]) })

function revokeRemovedPreviews(previous, next) {
  for (const { previewUrl } of previous) {
    if (previewUrl && !next.some(file => file.previewUrl === previewUrl)) URL.revokeObjectURL(previewUrl)
  }
}

// One draft per conversation, kept while the window is open: text and attachments stay
// when the user opens another chat and comes back (DRAFT-ATTACHMENTS).
export function createDraftStore() {
  const drafts = new Map()
  const listeners = new Set()
  const notify = () => { for (const fn of [...listeners]) fn() }
  return {
    get: id => drafts.get(id) ?? EMPTY_DRAFT,
    set(id, patch) {
      if (!id) return
      const prev = drafts.get(id) ?? EMPTY_DRAFT
      const next = { ...prev, ...(typeof patch === 'function' ? patch(prev) : patch) }
      if (next.attachments !== prev.attachments) revokeRemovedPreviews(prev.attachments, next.attachments)
      if (next.text === '' && !next.attachments.length && !next.conversationRefs?.length && !next.skills?.length && !next.slashCommand) drafts.delete(id)
      else drafts.set(id, next)
      notify()
    },
    clear(id) {
      const prev = drafts.get(id)
      if (prev === undefined) return
      drafts.delete(id)
      revokeRemovedPreviews(prev.attachments, EMPTY_DRAFT.attachments)
      notify()
    },
    subscribe(fn) {
      listeners.add(fn)
      return () => listeners.delete(fn)
    },
  }
}

export const draftEmpty = draft =>
  !(draft?.text ?? '').trim() &&
  !draft?.attachments?.length &&
  !draft?.conversationRefs?.length &&
  !draft?.skills?.length &&
  !draft?.slashCommand

export const skillKey = skill => `${skill?.source ?? ''}:${String(skill?.name ?? '').toLowerCase()}`

export const referenceKey = ref => JSON.stringify([ref.botId, ref.conversationId])

// Results are already ordered by the host. Never expand the roster's entire
// conversation history into the menu, even for an unfiltered search.
export function referenceOptions(items, selected = []) {
  const seen = new Set(selected.map(referenceKey))
  const options = []
  for (const row of (items ?? []).slice(0, 12)) {
    if (typeof row?.botId !== 'string' || !row.botId || typeof row.conversationId !== 'string' || !row.conversationId ||
        typeof row.botName !== 'string' || typeof row.title !== 'string') continue
    const key = referenceKey(row)
    if (seen.has(key)) continue
    seen.add(key)
    options.push(row)
  }
  return options
}

// --- the "@" and "/" menus -------------------------------------------------------------

// The menu the caret is in: "@query" after a space or at the start, a draft that is
// only a leading "/command", or (when inlineSkills is enabled) "$skill" / " /skill".
export function triggerAt(beforeCaret, draft, options = {}) {
  const slash = slashQuery(draft)
  if (slash !== null) return { trigger: '/', query: slash }
  if (options?.inlineSkills) {
    const dollar = /(^|\s)\$([^\s$/]*)$/u.exec(beforeCaret ?? '')
    if (dollar) return { trigger: '$', query: dollar[2], length: dollar[2].length + 1, skillsOnly: true }
    const inlineSlash = /\s\/([^\s/]*)$/u.exec(beforeCaret ?? '')
    if (inlineSlash) return { trigger: '/', query: inlineSlash[1], length: inlineSlash[1].length + 1, skillsOnly: true }
  }
  const mention = /(^|\s)@([^\s@]*)$/u.exec(beforeCaret ?? '')
  if (mention) return { trigger: '@', query: mention[2], length: mention[2].length + 1 }
  return null
}

// Remote mentions keep a stable tool target when a draft is restored, copied or sent.
const REMOTE_TARGET = /^godbot:\/\/bot\/[^\s/()]+\/[^\s/()]+$/u
const REMOTE_TOKEN = /@\[((?:\\[\\[\]]|[^\\[\]\r\n])+)\]\((godbot:\/\/bot\/[^\s/()]+\/[^\s/()]+)\)/gu

export function remoteMentionRuns(text) {
  const runs = []
  let offset = 0
  for (const match of text.matchAll(REMOTE_TOKEN)) {
    if (match.index > offset) runs.push({ text: text.slice(offset, match.index) })
    runs.push({ text: match[0], label: match[1].replace(/\\([\\[\]])/gu, '$1') })
    offset = match.index + match[0].length
  }
  if (offset < text.length) runs.push({ text: text.slice(offset) })
  return runs
}

function addBotOption(groups, machine, sectionId, sectionName, row) {
  const key = JSON.stringify([machine.id, sectionId])
  if (!groups.has(key)) groups.set(key, { key, machine: machine.name, section: sectionName, rows: [] })
  groups.get(key).rows.push(row)
}

// Each option belongs to one machine and one roster section. A room keeps its
// existing membership and Everyone semantics, even when a directory is present.
export function mentionGroups(roster, sessionId, query = '', directory) {
  const local = mentionRows(roster, sessionId)
  if (!local) return []
  const groups = new Map()
  const needle = query.trim().toLowerCase()
  const matches = (...labels) => labels.some(label => String(label || '').toLowerCase().includes(needle))
  const localMachine = { id: '', name: directory?.machineName ? `${directory.machineName} · ${t('This device')}` : t('This device') }
  const sections = new Map((roster.sections ?? []).map(section => [section.id, section.name]))
  for (const row of local) {
    const machine = row.bot?.machineId ? { id: row.bot.machineId, name: row.bot.machineName || row.bot.machineId } : localMachine
    const section = row.bot?.machineId ? '' : sections.get(row.bot?.sectionId) || (row.room ? row.room.name : t('Ungrouped'))
    if (!matches(machine.name, section, row.bot?.name, row.bot?.role) &&
        !(row.room && mentionRows(roster, sessionId, needle)?.some(candidate => candidate.room))) continue
    addBotOption(groups, machine, row.room ? `room:${row.room.id}` : row.bot?.sectionId ?? '', section, {
      key: row.bot ? `bot:${row.bot.id}` : 'everyone',
      label: row.bot ? row.bot.name : t('Everyone'),
      description: row.bot?.role || (row.room ? t('{count} members', { count: row.room.members.length }) : ''),
      bot: row.bot, insert: row.text,
    })
  }
  if (roster.roomsById?.[sessionId]) return [...groups.values()]
  const machines = Array.isArray(directory?.machines) ? directory.machines : []
  const counts = new Map()
  for (const machine of machines) counts.set(machine.name, (counts.get(machine.name) ?? 0) + 1)
  for (const entry of machines) {
    const machine = { id: entry.id, name: counts.get(entry.name) > 1 ? `${entry.name} · ${entry.id.slice(-6)}` : entry.name }
    if (!entry.bots?.length || entry.error) {
      if (matches(machine.name)) {
        const key = JSON.stringify([entry.id])
        const unavailable = /\boffline\b/i.test(entry.error ?? '') ? t('Offline') : t('Bots unavailable')
        groups.set(key, { key, machine: machine.name, rows: [], status: entry.error ? unavailable : t('No Bots on this machine'), error: entry.error })
      }
      if (entry.error) continue
    }
    for (const bot of entry.bots ?? []) {
      const section = bot.sectionName || t('Ungrouped')
      if (!matches(machine.name, section, bot.name, bot.role) || !REMOTE_TARGET.test(bot.target)) continue
      const label = `${bot.name} · ${machine.name}`
      const escaped = label.replace(/[\\[\]]/gu, '\\$&')
      const token = `@[${escaped}](${bot.target})`
      addBotOption(groups, machine, bot.sectionId ?? '', section, {
        key: bot.target, label: bot.name, bot: { id: bot.id, name: bot.name }, description: bot.role || '', chipLabel: label, token, insert: token + ' ',
      })
    }
  }
  return [...groups.values()]
}

export function mentionMenu(roster, sessionId, query, directory) {
  return mentionGroups(roster, sessionId, query, directory).flatMap(group => group.rows)
}

export function slashCatalogKey(roster, target, sessionId) {
  if (!roster || roster.readOnly || !target || target.kind !== 'bot') return null
  const bot = roster.byId?.[target.botId] ?? roster.byId?.[sessionId]
  if (!bot) return null
  return JSON.stringify([
    bot.id,
    sessionId,
    bot.model ?? '',
    bot.appliedModel ?? '',
    bot.workDir ?? '',
    bot.accountProfileId ?? '',
    bot.disabledSkills ?? [],
    bot.capabilities ?? [],
    roster.defaultModel ?? '',
  ])
}

export function normalizeSlashCatalog(value) {
  if (!value || typeof value !== 'object') return { route: '', agentName: '', probePending: false, items: [] }
  const rawItems = Array.isArray(value.items) ? value.items : []
  const items = []
  const seen = new Set()
  for (const item of rawItems) {
    const name = typeof item?.name === 'string' ? item.name.trim() : ''
    const source = typeof item?.source === 'string' ? item.source.trim() : ''
    const kind = item?.kind === 'skill' ? 'skill' : item?.kind === 'command' ? 'command' : ''
    if (!name || !kind || !['cli-skill', 'bot-skill', 'team-skill', 'cli-command'].includes(source)) continue
    const id = `${source}:${name.toLowerCase()}`
    if (seen.has(id)) continue
    seen.add(id)
    items.push({
      id: typeof item.id === 'string' && item.id ? item.id : `${source}:${name}`,
      name,
      kind,
      source,
      sourceLabel: typeof item.sourceLabel === 'string' ? item.sourceLabel : '',
      description: typeof item.description === 'string' ? item.description : '',
      inputHint: typeof item.inputHint === 'string' ? item.inputHint : '',
      acceptsAttachments: Boolean(item.acceptsAttachments),
    })
  }
  return {
    route: typeof value.route === 'string' ? value.route : '',
    agentName: typeof value.agentName === 'string' ? value.agentName : '',
    probePending: value.probePending === true,
    items,
  }
}

export function missingSlashCatalog(error) {
  const code = error?.code
  return code === 'bot/unavailable' || code === 'bot/not-found' || code === 'bot/forbidden' || code === 'bot/read-only'
}

function slashMatchRank(row, needle) {
  if (!needle) return 0
  const name = String(row.matchName ?? row.label ?? '').replace(/^[/$]/u, '').toLowerCase()
  if (name === needle) return 0
  if (name.startsWith(needle)) return 1
  if (name.includes(needle)) return 2
  const desc = `${row.description ?? ''} ${row.badge ?? ''}`.toLowerCase()
  if (desc.includes(needle)) return 3
  return -1
}

function rankSlashRows(rows, needle) {
  if (!needle) return rows
  const matched = []
  for (const row of rows) {
    const rank = slashMatchRank(row, needle)
    if (rank >= 0) matched.push({ row, rank })
  }
  matched.sort((a, b) => a.rank - b.rank)
  return matched.map(entry => entry.row)
}

function builtinSlashRows({ roster, actions, sessionId, needle = '', matchDescription = false }) {
  const snapshot = roster.getSnapshot()
  const session = { sessionId }
  const rows = []
  const matches = (name, label, description) => {
    if (!needle) return true
    if (name.toLowerCase().startsWith(needle)) return true
    if (!matchDescription) return false
    return slashMatchRank({ matchName: name, label, description }, needle) >= 0
  }
  if (goalSurface(snapshot, sessionId) && matches('goal', t('Goal'), t('Set or view this Bot conversation’s goal'))) {
    rows.push({ key: 'goal', matchName: 'goal', label: t('Goal'), description: t('Set or view this Bot conversation’s goal'), command: 'goal' })
  }
  if (sideSurface(snapshot, sessionId) === 'bot' && (sideQueryMatches(needle) || (matchDescription && matches('side', '/side', t('Ask without interrupting'))))) {
    rows.push({ key: 'side', matchName: 'side', label: '/side', description: t('Ask without interrupting'), insert: SIDE_TOKEN, acceptsAttachments: true })
  }
  const entries = commandEntries({ roster, actions })
  for (const entry of entries.contributions) {
    const desc = entry.description()
    if (!entry.available(session) || !matches(entry.name, '/' + entry.name, desc)) continue
    rows.push({ key: entry.name, matchName: entry.name, label: '/' + entry.name, description: desc, run: () => entry.ui.run(session) })
  }
  for (const entry of entries.decorations) {
    const desc = t('Set a goal')
    if (!entry.available(session) || !matches(entry.name, '/' + entry.name, desc)) continue
    rows.push({ key: entry.name, matchName: entry.name, label: '/' + entry.name, description: desc, run: () => entry.ui.run(session) })
  }
  return rows
}

export function slashGroups({
  roster,
  actions,
  sessionId,
  botId,
  query,
  catalog,
  skillsOnly = false,
  selectedSkills = [],
  hasAttachments = false,
  hasReferences = false,
}) {
  const needle = String(query ?? '').trim().toLowerCase()
  const picked = new Set((selectedSkills ?? []).map(skillKey))
  const items = Array.isArray(catalog?.items) ? catalog.items : []
  const groups = []

  const agentSkills = rankSlashRows(
    items
      .filter(item => item.source === 'cli-skill' && !picked.has(skillKey(item)))
      .map(item => ({
        key: item.id,
        matchName: item.name,
        label: '/' + item.name,
        description: item.description,
        badge: item.sourceLabel || catalog?.agentName || '',
        skill: item,
      })),
    needle,
  )
  if (agentSkills.length > 0) {
    groups.push({
      key: 'cli-skills',
      title: catalog?.agentName ? `${catalog.agentName} · ${t('Skills')}` : t('Agent skills'),
      rows: agentSkills,
    })
  }

  const godbotSkills = rankSlashRows(
    items
      .filter(item => (item.source === 'bot-skill' || item.source === 'team-skill') && !picked.has(skillKey(item)))
      .map(item => ({
        key: item.id,
        matchName: item.name,
        label: '/' + item.name,
        description: item.description,
        badge: item.source === 'bot-skill' ? t('Bot skill') : t('Team skill'),
        skill: item,
      })),
    needle,
  )
  if (godbotSkills.length > 0) {
    groups.push({
      key: 'godbot-skills',
      title: t('Bot & team skills'),
      rows: godbotSkills,
    })
  }

  if (!skillsOnly && !selectedSkills?.length && !hasReferences) {
    const commandRows = []
    for (const row of builtinSlashRows({ roster, actions, sessionId, needle, matchDescription: true })) {
      if (hasAttachments && !row.acceptsAttachments) continue
      commandRows.push(row)
    }
    const seenCommands = new Set(commandRows.map(row => String(row.matchName ?? row.key).toLowerCase()))
    if (!hasAttachments) {
      for (const item of items) {
        if (item.source !== 'cli-command') continue
        const lower = item.name.toLowerCase()
        if (seenCommands.has(lower)) continue
        seenCommands.add(lower)
        commandRows.push({
          key: item.id,
          matchName: item.name,
          label: '/' + item.name,
          description: item.description || item.inputHint,
          badge: item.sourceLabel || catalog?.agentName || '',
          slashCommand: item,
        })
      }
      const openDetails = actions?.openBotDetails
        ? () => actions.openBotDetails(botId ?? sessionId)
        : actions?.showDetails
          ? () => actions.showDetails(sessionId, 'details')
          : null
      if (openDetails && typeof catalog?.route === 'string' && catalog.route.startsWith('local-')) {
        for (const shortcut of ['model', 'effort', 'permissions']) {
          if (seenCommands.has(shortcut)) continue
          seenCommands.add(shortcut)
          commandRows.push({
            key: `setting:${shortcut}`,
            matchName: shortcut,
            label: '/' + shortcut,
            description: t('Open Bot settings'),
            run: openDetails,
          })
        }
      }
    }
    const rankedCommands = rankSlashRows(commandRows, needle)
    if (rankedCommands.length > 0) {
      const commandGroup = {
        key: 'commands',
        title: t('Session commands'),
        rows: rankedCommands,
      }
      // A bare slash opens on the conversation's Goal, including when skills are available.
      if (!needle && rankedCommands[0].command === 'goal') groups.unshift(commandGroup)
      else groups.push(commandGroup)
    }
  }

  return groups
}

// "/" rows: Godbot's own actions in a Bot's chat or a group chat, plus optional
// catalog skills & CLI commands when `catalog` is supplied.
export function slashMenu({ roster, actions, sessionId, botId, query, catalog, skillsOnly, selectedSkills, hasAttachments, hasReferences }) {
  if (catalog === undefined && !skillsOnly && !selectedSkills?.length) {
    return builtinSlashRows({ roster, actions, sessionId, needle: String(query ?? '').toLowerCase(), matchDescription: false })
  }
  return slashGroups({
    roster, actions, sessionId, botId, query, catalog, skillsOnly, selectedSkills, hasAttachments, hasReferences,
  }).flatMap(group => group.rows)
}

// Whether a composer writes to a Bot's own conversation, where /goal is the Bot's.
export function goalSurface(snapshot, sessionId) {
  return Boolean(snapshot?.byId?.[sessionId]) && !snapshot?.roomsById?.[sessionId]
}

// A typed `/goal …` in a Bot's conversation: the command's input, or null.
export function goalInvocation(text) {
  const match = /^\/goal(?:\s+([\s\S]*))?$/u.exec(String(text ?? '').trim())
  return match ? (match[1] ?? '').trim() : null
}

// What `/goal` did, for the composer's note (agent-commands.js goalResult).
const GOAL_DONE = { start: 'Goal started', edit: 'Goal updated', pause: 'Goal paused', resume: 'Goal resumed', stop: 'Goal ended' }
export function goalNote(input, goal) {
  if (!goal) return t('No goal yet. Use /goal <objective> to start one.')
  const action = /^edit\s/iu.test(input) ? 'edit' : ['pause', 'resume', 'stop'].includes(input.trim().toLowerCase()) ? input.trim().toLowerCase() : input.trim() === '' ? '' : 'start'
  return t(GOAL_DONE[action] ?? 'Goal')
}

// Arrow keys move, Enter and Tab pick, Escape closes; a key the menu does not own goes
// to the composer.
export function menuKey(event, count) {
  if (event.isComposing || event.keyCode === 229 || event.altKey || event.ctrlKey || event.metaKey) return null
  if (event.key === 'Escape') return 'dismiss'
  if (count === 0) return null
  if (event.key === 'ArrowDown') return 'next'
  if (event.key === 'ArrowUp') return 'previous'
  if (event.key === 'Tab' || (event.key === 'Enter' && !event.shiftKey)) return 'pick'
  return null
}

// --- sending ---------------------------------------------------------------------------

// Plain Enter sends while the preference sends on Enter; Shift+Enter, IME confirmation
// and a modified Enter never do.
export function enterSends(event, prefs) {
  return event.key === 'Enter' && !event.shiftKey && !event.altKey && !event.ctrlKey && !event.metaKey &&
    !event.isComposing && event.keyCode !== 229 && sendsOnEnter(prefs)
}

export function enterQueues(event) {
  return event.key === 'Enter' && (event.metaKey || event.ctrlKey) && !event.altKey && !event.shiftKey &&
    !event.getModifierState?.('AltGraph') && !event.isComposing && event.keyCode !== 229 && !event.repeat
}

export function draftCanSteer(draft, { running, steerTurn }) {
  return running && Number.isSafeInteger(steerTurn) && steerTurn > 0 && !draftEmpty(draft) &&
    (draft.attachments?.length ?? 0) === 0 &&
    (draft.skills?.length ?? 0) === 0 &&
    !draft.slashCommand &&
    !/^\/[\p{L}\p{N}_:-]+(?:\s|$)/u.test(draft.text.trimStart())
}

// A steer follows the turn that was visible when the user sent the draft.
export function submission(draft, { sessionId, running, steerTurn, mode, allowSide = true }) {
  if (draftEmpty(draft)) return { kind: 'empty' }
  const text = String(draft?.text ?? '').replace(/\s+$/u, '')
  const attachments = draft?.attachments ?? []
  const refs = draft?.conversationRefs
  const skills = draft?.skills
  const slashCommand = draft?.slashCommand
  if (refs?.length && (slashCommand || (!skills?.length && /^\/[\p{L}\p{N}_:-]+(?:\s|$)/u.test(text.trimStart())))) {
    return { kind: 'reference-command' }
  }
  if (slashCommand && (skills?.length || attachments.length)) {
    return { kind: 'command-attachments' }
  }
  const side = allowSide && !skills?.length && !slashCommand && parseSideLine(text)
  if (side) return { kind: 'side', sessionId, args: side.args, attachments }
  const steer = mode !== 'queue' && draftCanSteer(draft, { running, steerTurn })
  return {
    kind: 'send',
    sessionId,
    text,
    attachments,
    placement: running && !steer ? 'queued' : 'transcript',
    ...(skills?.length ? { skills: skills.map(({ source, name }) => ({ source, name })) } : {}),
    ...(slashCommand ? { slashCommand: { source: slashCommand.source, name: slashCommand.name } } : {}),
    ...(refs?.length ? { conversationRefs: refs.map(({ botId, conversationId }) => ({ botId, conversationId })) } : {}),
    ...(steer ? { mode: 'steer', expectedTurn: steerTurn } : mode === 'queue' ? { mode } : {}),
  }
}

// The `send` payload once attachments are staged. The request id makes a retried send
// count once (SEM-REQ-006).
export function sendPayload({ sessionId, text, requestId, mode, expectedTurn, conversationRefs, groupRecipients, skills, slashCommand }, imageIds = [], fileIds = []) {
  return {
    sessionId,
    text,
    requestId,
    ...(groupRecipients !== undefined ? { groupRecipients } : {}),
    ...(conversationRefs?.length ? { conversationRefs } : {}),
    ...(skills?.length ? { skills } : {}),
    ...(slashCommand ? { slashCommand } : {}),
    ...(mode ? { mode } : {}),
    ...(mode === 'steer' ? { expectedTurn } : {}),
    ...(imageIds.length > 0 ? { images: imageIds } : {}),
    ...(fileIds.length > 0 ? { files: fileIds } : {}),
  }
}

// --- the queue ------------------------------------------------------------------------

// session/state's waiting inputs as the inbox projection the queue dock reads.
export function queueProjection(state) {
  const queue = state?.queue ?? {}
  const rows = [...(Array.isArray(queue.nextTurn) ? queue.nextTurn : [])]
  return { 'next-turn': rows.map(row => ({ ...row, content: Array.isArray(row?.content) ? row.content : [] })) }
}

// An idle inbox can briefly hold the first send before the turn claims it. The
// transcript preview stays until chat shows it or an active turn confirms a queue.
export function settleSubmissions(pending, { queue = [], items = [], turnRunning = true } = {}) {
  const queued = new Set(queue.flatMap(row => (row?.source?.rpcId ? [row.source.rpcId] : [])))
  const displayed = new Set(items.filter(item => item?.kind === 'user' && item.requestId).map(item => item.requestId))
  return pending.filter((entry) => {
    if (entry.trackDelivery) return entry.delivery !== 'completed' || !(entry.inTranscript || displayed.has(entry.requestId))
    if (!entry.sent) return true
    if (queued.has(entry.requestId) && (entry.placement === 'queued' || entry.mode === 'steer' || turnRunning)) return false
    const shown = items.some(item => {
      if (item?.kind !== 'user') return false
      if (item.requestId) return item.requestId === entry.requestId
      // Group chat and older hosts can report a transcript row without a request ID.
      return typeof item.text === 'string' && item.text.trim() === entry.text.trim() &&
        (!Number.isFinite(entry.at) || !Number.isFinite(item.time) || item.time >= entry.at - 5000)
    })
    return !shown
  })
}

// A new request id; crypto.randomUUID where the browser has it.
export function newRequestId() {
  const uuid = globalThis.crypto?.randomUUID?.()
  return uuid ?? `web-${Date.now().toString(36)}-${Math.random().toString(36).slice(2, 10)}`
}

// --- photos ------------------------------------------------------------------------------

export function acceptsImage(file) {
  return Boolean(file) && STAGED_TYPES.has(file.type)
}

export function clipboardFiles(clipboard) {
  const files = Array.from(clipboard?.files ?? [])
  if (files.length > 0) return files
  return Array.from(clipboard?.items ?? [])
    .filter(item => item.kind === 'file')
    .map(item => item.getAsFile())
    .filter(Boolean)
}

// Base64 of a byte array, in chunks so a large photo does not overflow the call stack.
export function bytesToBase64(bytes) {
  let binary = ''
  for (let i = 0; i < bytes.length; i += 0x8000) binary += String.fromCharCode(...bytes.subarray(i, i + 0x8000))
  return btoa(binary)
}

// The size a photo is drawn at so it fits under the stage limit: scaled by the
// square root of the byte ratio, never up, and to at most 2048 px on its long side.
export function scaledSize(width, height, bytes, limit = MAX_STAGE_BYTES) {
  const long = Math.max(width, height)
  let scale = Math.min(1, 2048 / Math.max(1, long))
  if (bytes > limit) scale = Math.min(scale, Math.sqrt(limit / bytes) * 0.9)
  return { width: Math.max(1, Math.round(width * scale)), height: Math.max(1, Math.round(height * scale)) }
}

// A name typed out in full after "@" is a mention the composer marks (the DSH
// composer's text reference); a run ends at a space or punctuation.
const MENTION_END = '(?=$|[\\s,.;:!?，。；：！？、)）\\]】])'

function escapeRegExp(text) {
  return text.replace(/[.*+?^${}()|[\]\\]/g, '\\$&')
}

// The pattern of a typed mention of one of these names, the longest first.
export function mentionPattern(names) {
  const list = [...new Set(names.filter(name => typeof name === 'string' && name.trim() !== ''))]
    .sort((a, b) => b.length - a.length)
  return list.length === 0 ? null : new RegExp('@(?:' + list.map(escapeRegExp).join('|') + ')' + MENTION_END, 'gu')
}

// Typed text split into plain runs and mention references.
export function mentionRuns(text, pattern) {
  if (!pattern || !text) return text ? [{ text }] : []
  const runs = []
  let last = 0
  pattern.lastIndex = 0
  for (const match of text.matchAll(pattern)) {
    if (match.index > last) runs.push({ text: text.slice(last, match.index) })
    runs.push({ text: match[0], ref: true })
    last = match.index + match[0].length
  }
  if (last < text.length) runs.push({ text: text.slice(last) })
  return runs
}
