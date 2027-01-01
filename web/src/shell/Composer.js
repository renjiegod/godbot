import { createElement as h, useCallback, useEffect, useId, useLayoutEffect, useMemo, useRef, useState, useSyncExternalStore } from 'react'
import { call as callTeam, stageFileStream } from '../../../src/client/team-ui/api.js'
import { GroupRecipients } from './GroupRecipients.js'
import { useGroupRecipients } from '../../../src/team/group-routing.js'
import { roomMembers } from '../../../src/client/team-ui/sources.js'
import { mentionRows } from '../../../src/client/team-ui/at-menu.js'
import { ApprovalCard } from '../../../src/client/team-ui/member-status.js'
import { WidgetDock } from '../../../src/client/team-ui/widget-cell.js'
import { LearningDock } from '../../../src/client/team-ui/learning-card.js'
import { SecretDock } from '../../../src/client/team-ui/secret-card.js'
import { QuestionDock } from '../../../src/client/team-ui/questions.js'
import { QueueDock } from '../../../src/client/team-ui/queue-dock.js'
import { InboxBlockDock } from '../../../src/client/team-ui/inbox-block.js'
import { enterSteers, steerQueued } from '../../../src/client/team-ui/enter-steer.js'
import { ArrowUpIcon, CloseIcon, PaperclipIcon, PlusIcon, SkillIcon } from '../../../src/client/team-ui/icons.js'
import { ComposerPlus, quoteLine } from '../../../src/client/team-ui/composer.js'
import { BotMark } from '../../../src/client/team-ui/mark.js'
import { BotGoalChip } from '../../../src/client/team-ui/bot-goal.js'
import { hostText, language, t } from '../../../src/client/team-ui/i18n.js'
import { GodbotModal } from '../../../src/client/modal.js'
import { SideChatView } from '../../../src/client/team-ui/side-chat.js'
import { sideChatsOf, submitSide } from '../../../src/client/team-ui/side-model.js'
import { ConversationPicker, DraftReferences, MentionModes, referenceCommandNote } from './ConversationReferences.js'
import {
  acceptsImage,
  approvalsFor,
  bytesToBase64,
  chatFileLimit,
  clipboardFiles,
  draftCanSteer,
  draftEmpty,
  enterQueues,
  enterSends,
  goalInvocation,
  goalNote,
  goalSurface,
  MAX_CHAT_FILE_BYTES,
  MAX_CONVERSATION_REFS,
  MAX_DRAFT_ATTACHMENTS,
  MAX_DRAFT_SKILLS,
  MAX_STAGE_BYTES,
  mentionGroups,
  mentionPattern,
  mentionRuns,
  menuKey,
  missingSlashCatalog,
  newRequestId,
  normalizeSlashCatalog,
  referenceKey,
  remoteMentionRuns,
  scaledSize,
  sendPayload,
  skillKey,
  slashCatalogKey,
  slashGroups,
  stageChatFile,
  STAGED_TYPES,
  slashMenu,
  submission,
  triggerAt,
} from './composer-model.js'

const keepFocus = event => event.preventDefault()

const remoteDeliveryLabels = {
  accepted: 'Message accepted. Waiting for progress…',
  queued: 'Waiting for the current turn',
  moving: 'Organizing the conversation…',
  running: 'Message is being processed…',
  completed: 'Message processed. Syncing the conversation…',
  failed: 'The message could not be processed.',
  checking: 'Checking whether the message arrived…',
  unknown: 'Waiting to confirm delivery…',
  reconnecting: 'Reconnecting to check delivery…',
}

function sendResultUncertain(error) {
  return !error?.code || error.code === 'bot/transport-uncertain'
}

// The send button reads as the DSH composer's does ("发送消息" in Chinese), not as
// the team's shorter "Send" of other surfaces.
const sendLabel = () => (language().toLowerCase().startsWith('zh') ? '发送消息' : 'Send message')
const sendModeLabels = {
  steer: ['Steer', 'Send to current turn'],
  queue: ['Queue', 'Queue message'],
}

function StopIcon() {
  return h('svg', { width: 14, height: 14, viewBox: '0 0 14 14', 'aria-hidden': true },
    h('rect', { x: 2, y: 2, width: 10, height: 10, rx: 2, fill: 'currentColor' }))
}

// --- the editable box ----------------------------------------------------------------------

// The box's text as the user sees it: line breaks from <br> and from the blocks a
// browser makes on Enter.
function nodeText(node, serialize = false) {
  let out = ''
  const walk = (current) => {
    for (const child of current.childNodes) {
      if (serialize && child.nodeType === 1 && child.hasAttribute(REMOTE_REF)) out += child.getAttribute(REMOTE_REF)
      else if (child.nodeType === 3) out += child.nodeValue
      else if (child.nodeName === 'BR') out += '\n'
      else if (child.nodeType === 1) {
        const block = child.nodeName === 'DIV' || child.nodeName === 'P'
        if (block && out !== '' && !out.endsWith('\n')) out += '\n'
        walk(child)
      }
    }
  }
  walk(node)
  return out
}

function readBox(box) {
  if (!box) return ''
  const text = nodeText(box, true)
  // A lone trailing <br> is the browser's placeholder for an empty last line.
  return box.lastChild?.nodeName === 'BR' && text.endsWith('\n') ? text.slice(0, -1) : text
}

function writeBox(box, text) {
  if (!box) return
  box.textContent = ''
  const lines = String(text ?? '').split('\n')
  lines.forEach((line, index) => {
    if (index > 0) box.appendChild(document.createElement('br'))
    for (const run of remoteMentionRuns(line)) {
      box.appendChild(run.label ? botChip(run.label, run.text) : document.createTextNode(run.text))
    }
  })
  if (text && text.endsWith('\n')) box.appendChild(document.createElement('br'))
}

function textBeforeCaret(box) {
  const selection = window.getSelection?.()
  if (!box || !selection || selection.rangeCount === 0) return null
  const range = selection.getRangeAt(0)
  if (!box.contains(range.endContainer)) return null
  const before = document.createRange()
  before.selectNodeContents(box)
  before.setEnd(range.endContainer, range.endOffset)
  const holder = document.createElement('div')
  holder.appendChild(before.cloneContents())
  return nodeText(holder)
}

function placeCaretAtEnd(box) {
  const selection = window.getSelection?.()
  if (!box || !selection) return
  const range = document.createRange()
  range.selectNodeContents(box)
  range.collapse(false)
  selection.removeAllRanges()
  selection.addRange(range)
}

// The caret as a point in a text node: a browser can leave it on the box between
// two children, after the text just typed.
function caretInText(range) {
  let node = range.endContainer
  let offset = range.endOffset
  if (node.nodeType === 1) {
    const before = node.childNodes[offset - 1]
    if (before?.nodeType !== 3) return { node, offset }
    node = before
    offset = before.nodeValue.length
  }
  return { node, offset }
}

// Replace the `length` characters before the caret (the "@query" being typed) with
// `text`, as typing would, so undo and the input event behave.
function replaceBeforeCaret(box, length, text) {
  const selection = window.getSelection?.()
  if (selection && selection.rangeCount > 0) {
    const { node, offset } = caretInText(selection.getRangeAt(0))
    if (box.contains(node) && node.nodeType === 3 && offset >= length) {
      const replace = document.createRange()
      replace.setStart(node, offset - length)
      replace.setEnd(node, offset)
      selection.removeAllRanges()
      selection.addRange(replace)
    }
  }
  if (!document.execCommand?.('insertText', false, text)) {
    writeBox(box, readBox(box) + text)
    placeCaretAtEnd(box)
    box.dispatchEvent(new Event('input', { bubbles: true }))
  }
}

// --- mentions ------------------------------------------------------------------------------

// A Bot picked from the menu stands as a chip; a name typed out in full is marked as
// a reference. Local chips serialize as "@Name" and remote chips carry the tool target.
const CHIP = 'data-composer-chip'
const TEXT_REF = 'data-composer-text-ref'
const REMOTE_REF = 'data-remote-bot-mention'
function isChip(node) {
  return node?.nodeType === 1 && node.hasAttribute(CHIP)
}

// The box as segments: chips as they are, everything else as text with its line breaks.
function boxSegments(box) {
  const segments = []
  const pushText = (text) => {
    const last = segments.at(-1)
    if (last && last.chip === undefined) last.text += text
    else segments.push({ text })
  }
  function collect(parent) {
    for (const child of parent.childNodes) {
      if (isChip(child)) segments.push({ chip: child, text: child.textContent })
      else if (child.nodeType === 3) pushText(child.nodeValue)
      else if (child.nodeName === 'BR') pushText('\n')
      else if (child.nodeType === 1) {
        const block = child.nodeName === 'DIV' || child.nodeName === 'P'
        const before = segments.at(-1)
        if (block && before && before.text !== '' && !before.text.endsWith('\n')) pushText('\n')
        collect(child)
      }
    }
  }
  collect(box)
  return segments
}

function caretOffset(box) {
  const before = textBeforeCaret(box)
  return before === null ? null : remoteMentionRuns(before).reduce((n, run) => n + (run.label ? 1 + run.label.length : run.text.length), 0)
}

function placeCaretAt(box, offset) {
  const selection = window.getSelection?.()
  if (!selection) return
  let left = offset
  const range = document.createRange()
  for (const child of box.childNodes) {
    const text = child.nodeName === 'BR' ? '\n' : child.textContent
    if (left <= text.length && !(child.nodeName === 'BR' && left === 1)) {
      if (child.nodeType === 3) range.setStart(child, left)
      else if (isChip(child) || child.nodeName === 'BR') {
        if (left === 0) range.setStartBefore(child)
        else range.setStartAfter(child)
      } else if (child.firstChild?.nodeType === 3) range.setStart(child.firstChild, left)
      else range.setStartAfter(child)
      range.collapse(true)
      selection.removeAllRanges()
      selection.addRange(range)
      return
    }
    left -= text.length
  }
  placeCaretAtEnd(box)
}

// Marks the names typed out in full; the caret stays where it was. Nothing changes
// while the text already shows as it should.
function markMentions(box, pattern) {
  if (!box) return
  const desired = []
  for (const segment of boxSegments(box)) {
    if (segment.chip) { desired.push(segment); continue }
    segment.text.split('\n').forEach((line, index) => {
      if (index > 0) desired.push({ br: true })
      for (const part of remoteMentionRuns(line)) {
        if (part.label) desired.push({ chip: botChip(part.label, part.text) })
        else desired.push(...mentionRuns(part.text, pattern))
      }
    })
  }
  const nodes = [...box.childNodes].filter(node => node.nodeType !== 3 || node.nodeValue !== '')
  const same = nodes.length === desired.length && nodes.every((node, index) => {
    const want = desired[index]
    if (want.chip) return node === want.chip
    if (want.br) return node.nodeName === 'BR'
    if (want.ref) return node.nodeType === 1 && node.hasAttribute(TEXT_REF) && node.textContent === want.text
    return node.nodeType === 3 && node.nodeValue === want.text
  })
  if (same) return
  const offset = box.contains(window.getSelection?.()?.anchorNode ?? null) ? caretOffset(box) : null
  box.textContent = ''
  for (const want of desired) {
    if (want.chip) box.appendChild(want.chip)
    else if (want.br) box.appendChild(document.createElement('br'))
    else if (want.ref) {
      const ref = document.createElement('span')
      ref.setAttribute(TEXT_REF, '')
      ref.className = 'gb-cmp-ref'
      ref.textContent = want.text
      box.appendChild(ref)
    } else if (want.text !== '') box.appendChild(document.createTextNode(want.text))
  }
  if (box.lastChild?.nodeName === 'BR') box.appendChild(document.createElement('br'))
  if (offset !== null) placeCaretAt(box, offset)
}

function botChip(name, token) {
  const chip = document.createElement('span')
  chip.setAttribute(CHIP, 'godbot')
  if (token) chip.setAttribute(REMOTE_REF, token)
  chip.setAttribute('contenteditable', 'false')
  chip.className = 'gb-cmp-chip-wrap'
  const label = document.createElement('span')
  label.className = 'gb-cmp-chip'
  label.title = name
  label.textContent = '@' + name
  chip.appendChild(label)
  return chip
}

// Save the trigger before giving the conversation search field focus.
function mentionRange(box, length) {
  const selection = window.getSelection?.()
  if (!selection || selection.rangeCount === 0) return null
  const { node, offset } = caretInText(selection.getRangeAt(0))
  if (!box.contains(node) || node.nodeType !== 3 || offset < length) return null
  const target = document.createRange()
  target.setStart(node, offset - length)
  target.setEnd(node, offset)
  return target
}

// Replaces the "@query" before the caret with a chip for the Bot picked.
function insertChip(box, length, name, token) {
  const target = mentionRange(box, length)
  if (!target) return false
  const selection = window.getSelection()
  target.deleteContents()
  const space = document.createTextNode(' ')
  target.insertNode(space)
  target.insertNode(botChip(name, token))
  const after = document.createRange()
  after.setStart(space, 1)
  after.collapse(true)
  selection.removeAllRanges()
  selection.addRange(after)
  box.dispatchEvent(new Event('input', { bubbles: true }))
  return true
}

// Copy the stable address along with the user's selection, including multiline drafts.
function copyRemoteMention(event, box) {
  const selection = window.getSelection?.()
  if (!event.clipboardData || !selection?.rangeCount || selection.isCollapsed) return
  const range = selection.getRangeAt(0)
  if (!box.contains(range.commonAncestorContainer)) return
  const fragment = range.cloneContents()
  if (!fragment.querySelector(`[${REMOTE_REF}]`)) return
  event.preventDefault()
  event.clipboardData.setData('text/plain', nodeText(fragment, true))
  if (event.type === 'cut' && !document.execCommand?.('delete')) {
    range.deleteContents()
    box.dispatchEvent(new Event('input', { bubbles: true }))
  }
}

function replaceAll(box, text) {
  box.focus()
  const selection = window.getSelection?.()
  if (selection) {
    const range = document.createRange()
    range.selectNodeContents(box)
    selection.removeAllRanges()
    selection.addRange(range)
  }
  if (!document.execCommand?.('insertText', false, text)) {
    writeBox(box, text)
    placeCaretAtEnd(box)
    box.dispatchEvent(new Event('input', { bubbles: true }))
  }
}

// --- photos ---------------------------------------------------------------------------------

function blobOf(canvas, type, quality) {
  return new Promise((resolve, reject) => canvas.toBlob(blob => (blob ? resolve(blob) : reject(new Error('encode'))), type, quality))
}

// A photo the host can stage: under the request limit, scaled down as JPEG when it is not.
async function preparePhoto(file) {
  if (!acceptsImage(file)) throw new Error('只能发送 JPEG、PNG、WebP 或 GIF 照片。')
  let blob = file
  let mediaType = file.type
  if (file.size > MAX_STAGE_BYTES) {
    if (file.type === 'image/gif') throw new Error('这张照片太大，无法发送。')
    const bitmap = await createImageBitmap(file)
    let { width, height } = scaledSize(bitmap.width, bitmap.height, file.size)
    let quality = 0.86
    for (let attempt = 0; attempt < 6; attempt += 1) {
      const canvas = document.createElement('canvas')
      canvas.width = width
      canvas.height = height
      canvas.getContext('2d').drawImage(bitmap, 0, 0, width, height)
      blob = await blobOf(canvas, 'image/jpeg', quality)
      if (blob.size <= MAX_STAGE_BYTES) break
      width = Math.max(1, Math.round(width * 0.8))
      height = Math.max(1, Math.round(height * 0.8))
      quality = Math.max(0.6, quality - 0.08)
    }
    bitmap.close?.()
    mediaType = 'image/jpeg'
    if (blob.size > MAX_STAGE_BYTES) throw new Error('这张照片太大，无法发送。')
  }
  const bytes = new Uint8Array(await blob.arrayBuffer())
  return {
    type: 'image',
    key: newRequestId(),
    name: file.name || 'image',
    mediaType,
    data: bytesToBase64(bytes),
    bytes: bytes.length,
    blob,
  }
}

const photoPreview = photo => ({ ...photo, previewUrl: URL.createObjectURL(photo.blob) })
const withPreview = attachment => attachment.type === 'image' ? photoPreview(attachment) : attachment

function prepareFile(file, maxBytes = MAX_CHAT_FILE_BYTES) {
  if (file.size > maxBytes) {
    throw new Error(maxBytes === MAX_STAGE_BYTES
      ? t('Files can be up to 1.45 MB each.')
      : t('Files can be up to 256 MB each.'))
  }
  return { type: 'file', key: newRequestId(), name: file.name, bytes: file.size, file }
}

function DraftAttachment({ attachment, remove }) {
  const photo = attachment.type === 'image'
  const label = photo ? t('Remove photo') : t('Remove {name}', { name: attachment.name })
  return h('div', { className: photo ? 'gb-cmp-tile' : 'gb-cmp-file', title: attachment.name },
    photo ? h('img', { src: attachment.previewUrl, alt: attachment.name }) : h('span', null, attachment.name),
    h('button', {
      type: 'button', className: photo ? 'gb-cmp-tile-x' : 'gb-cmp-file-x', 'aria-label': label, title: label,
      onMouseDown: keepFocus, onClick: () => remove(attachment.key),
    }, h(CloseIcon)))
}

// --- docks above the card ------------------------------------------------------------------

function ApprovalDock({ approvals, roster, actions }) {
  if (approvals.length === 0) return null
  return h('div', { className: 'gb-cmp-approvals', 'data-approval-dock': '' },
    approvals.map(approval => h(ApprovalCard, {
      key: approval.id,
      approval,
      bot: roster.byId?.[approval.botId] ?? { id: approval.botId, name: t('A Bot') },
      actions,
      answerHere: true,
    })))
}

const SLASH_CACHE_TTL_MS = 30_000
const slashCatalogCache = new Map()

function MenuRow({ id, row, active, onPick, onHover }) {
  return h('div', {
    id, role: 'option',
    className: 'gb-cmp-option',
    'aria-selected': active,
    'data-active': active || undefined,
    onMouseDown: keepFocus,
    onMouseEnter: onHover,
    onClick: onPick,
  },
  row.bot ? h('span', { className: 'gb-cmp-option-mark', 'aria-hidden': true }, h(BotMark, { bot: row.bot, size: 18 }))
    : row.skill ? h('span', { className: 'gb-cmp-option-mark gb-cmp-option-skill', 'aria-hidden': true }, h(SkillIcon)) : null,
  h('span', { className: 'gb-cmp-option-label' }, row.label),
  row.badge ? h('span', { className: 'gb-cmp-option-badge' }, row.badge) : null,
  row.description ? h('span', { className: 'gb-cmp-option-desc' }, row.description) : null)
}

// --- the composer ---------------------------------------------------------------------------

export function WritableComposer({ target, draftId = target.sessionId, roster, rosterStore, actions, useRoster, useUi, useWork, useCards, useHeldCards, drafts, live, onSending, onSent, call = callTeam, canAttachFiles = true, canChunkFiles = false, disabled = false, connectionError, trackDelivery = false }) {
  const sessionId = target.sessionId
  const localStream = call === callTeam
  const maxFileBytes = chatFileLimit({ local: localStream, canChunkFiles })
  const phoneWorkspace = actions.godbot?.phoneWorkspace
  const localCommands = localStream || phoneWorkspace
  const [sideId, setSideId] = useState(null)
  const [schedulePanel, setSchedulePanel] = useState(null)
  const boxRef = useRef(null)
  const fileRef = useRef(null)
  const composingRef = useRef(false)
  const [menu, setMenu] = useState(null)
  const [directory, setDirectory] = useState(null)
  const [slashCatalog, setSlashCatalog] = useState(null)
  const [slashProbing, setSlashProbing] = useState(false)
  const openSkillsPicker = useCallback(() => {
    const box = boxRef.current
    if (!box || disabled) return
    box.focus({ preventScroll: true })
    placeCaretAtEnd(box)
    setMenu({ trigger: '/', query: '', length: 0, skillsOnly: true, manual: true, index: 0 })
  }, [disabled])
  // Both the slash command and “+” open the same mounted schedule panel and skills menu.
  const plusActions = useMemo(() => {
    const next = { ...actions }
    if (target.kind === 'bot') next.openSkills = openSkillsPicker
    if (schedulePanel) {
      next.godbot = { ...actions.godbot, conversationSchedules: props => actions.godbot.conversationSchedules({
        ...props, panel: schedulePanel, close: () => { setSchedulePanel(null); props.close() },
      }) }
    }
    return next
  }, [actions, openSkillsPicker, schedulePanel, target.kind])
  const menuId = useId()
  const panelRef = useRef(null)
  const menuRef = useRef(null)
  const [busy, setBusyState] = useState(false)
  // A send still on its way holds the next one: Enter pressed before its answer is
  // back submits once it is (a busy host answers a send after the model already
  // has it). The refs see the latest state from any closure.
  const busyRef = useRef(false)
  const queuedRef = useRef(null)
  const submitRef = useRef(null)
  const sendAttempt = useRef(null)
  const setBusy = (value) => {
    busyRef.current = value
    setBusyState(value)
    if (!value && queuedRef.current) {
      const queued = queuedRef.current
      queuedRef.current = null
      setTimeout(queued, 0)
    }
  }
  const [stopping, setStopping] = useState(false)
  const [note, setNote] = useState('')
  const [uploadNote, setUploadNote] = useState('')
  const [preparing, setPreparing] = useState(0)
  // A command picked from the "/" menu (the Bot's goal): what is typed is its input.
  const [command, setCommand] = useState(null)
  const draft = useSyncExternalStore(drafts.subscribe, () => drafts.get(draftId), () => drafts.get(draftId))
  const selected = draft.conversationRefs ?? []
  const draftSkills = draft.skills ?? []
  const draftSlashCommand = draft.slashCommand ?? null
  const quote = useUi?.(state => state.quote?.sessionId === sessionId ? state.quote : null)
  const { running, steerTurn, inbox: queue, pendingSubmissions } = useSyncExternalStore(live.store.subscribe, live.store.getSnapshot, live.store.getSnapshot)
  const work = useWork(value => value)
  const approvals = useMemo(() => approvalsFor(work, target), [work, target])
  const owner = target.kind === 'room' ? roster.roomsById?.[target.roomId] : roster.byId?.[target.botId]
  const catalogKey = useMemo(() => slashCatalogKey(roster, target, sessionId), [roster, target, sessionId])

  useEffect(() => {
    if (!catalogKey || target.kind !== 'bot' || disabled) {
      setSlashCatalog(null)
      setSlashProbing(false)
      return undefined
    }
    const cached = slashCatalogCache.get(catalogKey)
    if (cached && cached.expires > Date.now()) {
      setSlashCatalog(cached.value)
      if (!cached.value.probePending) {
        setSlashProbing(false)
        return undefined
      }
    }
    const controller = new AbortController()
    let active = true
    const load = async () => {
      try {
        const fast = normalizeSlashCatalog(
          await call('slash-catalog', { botId: target.botId, sessionId, probe: false }, controller.signal, { quiet: true }),
        )
        if (!active || controller.signal.aborted) return
        slashCatalogCache.set(catalogKey, { value: fast, expires: Date.now() + SLASH_CACHE_TTL_MS })
        setSlashCatalog(fast)
        if (!fast.probePending) {
          setSlashProbing(false)
          return
        }
        setSlashProbing(true)
        const probed = normalizeSlashCatalog(
          await call('slash-catalog', { botId: target.botId, sessionId, probe: true }, controller.signal, { quiet: true }),
        )
        if (!active || controller.signal.aborted) return
        slashCatalogCache.set(catalogKey, { value: probed, expires: Date.now() + SLASH_CACHE_TTL_MS })
        setSlashCatalog(probed)
      } catch (error) {
        if (!active || controller.signal.aborted) return
        if (missingSlashCatalog(error)) setSlashCatalog(null)
      } finally {
        if (active && !controller.signal.aborted) setSlashProbing(false)
      }
    }
    void load()
    return () => { active = false; controller.abort() }
  }, [call, catalogKey, disabled, sessionId, target.botId, target.kind])

  const group = target.kind === 'room' ? owner : undefined
  const members = group?.members ? roomMembers(roster, group) : []
  const recipients = useGroupRecipients(group, members, (draft.text ?? '').trimEnd(), call, t)

  // Each conversation keeps its own draft in the box.
  useLayoutEffect(() => {
    const box = boxRef.current
    const saved = drafts.get(draftId)
    writeBox(box, saved.text)
    // Restore the editing position when returning to an unfinished draft.
    if (box && !draftEmpty(saved) && matchMedia('(pointer: fine)').matches) {
      box.focus({ preventScroll: true })
      placeCaretAtEnd(box)
    }
    markNames()
    setMenu(null)
    setNote('')
    setCommand(null)
  }, [draftId])

  useEffect(() => {
    const box = boxRef.current
    if (!quote || disabled || !box) return
    actions.clearQuote(quote.token)
    const prefix = quote.groupSeq && group?.mode === 'smart' ? '↪ #' + quote.groupSeq + '\n' : ''
    const text = prefix + quoteLine(quote.text) + drafts.get(draftId).text
    drafts.set(draftId, { text })
    writeBox(box, text)
    box.focus()
    placeCaretAtEnd(box)
  }, [quote, disabled, actions, drafts, draftId, group?.mode])

  useEffect(() => {
    if (!note) return undefined
    const timer = setTimeout(() => setNote(''), 4000)
    return () => clearTimeout(timer)
  }, [note])

  const closeMenu = () => setMenu(null)

  const allowInlineSkills = target.kind === 'bot' && !command && !draftSlashCommand
  const refreshMenu = useCallback(() => {
    const box = boxRef.current
    if (!box || composingRef.current) return
    const text = readBox(box)
    const before = textBeforeCaret(box)
    const hit = before === null ? null : triggerAt(before, text, { inlineSkills: allowInlineSkills })
    if (!hit) { setMenu(null); return }
    setMenu(prev => ({
      ...hit,
      index: prev?.trigger === hit.trigger && prev.query === hit.query && Boolean(prev.skillsOnly) === Boolean(hit.skillsOnly) ? prev.index : 0,
    }))
  }, [allowInlineSkills])

  const botMention = menu?.trigger === '@' && target.kind === 'bot'
  const canReference = botMention && localCommands && !command && !disabled
  const browsing = canReference && Boolean(menu.referenceRange)
  const discover = botMention && !browsing
  useEffect(() => {
    if (!discover) { setDirectory(null); return undefined }
    const controller = new AbortController()
    setDirectory({ loading: true })
    void call('bot-directory', { sessionId }, controller.signal, { quiet: true }).then(result => {
      if (!controller.signal.aborted) setDirectory(result ?? {})
    }).catch(error => {
      if (!controller.signal.aborted) setDirectory({ error: hostText(error.message) })
    })
    return () => controller.abort()
  }, [call, discover, sessionId])

  const isSlashTrigger = menu?.trigger === '/' || menu?.trigger === '$'
  const groups = useMemo(() => menu?.trigger === '@' && !browsing ? mentionGroups(roster, sessionId, menu.query, directory) : [],
    [menu?.trigger, menu?.query, browsing, roster, sessionId, directory])
  const slashSections = useMemo(() => {
    if (!isSlashTrigger || command || draftSlashCommand) return []
    const canCommands = localCommands && !menu?.skillsOnly
    if (!canCommands && !slashCatalog) return []
    return slashGroups({
      roster: rosterStore,
      actions,
      sessionId,
      botId: target.botId,
      query: menu.query,
      catalog: slashCatalog ?? { items: [] },
      skillsOnly: Boolean(menu.skillsOnly || !localCommands),
      selectedSkills: draftSkills,
      hasAttachments: draft.attachments.length > 0,
      hasReferences: selected.length > 0,
    })
  }, [isSlashTrigger, command, draftSlashCommand, localCommands, menu?.skillsOnly, menu?.query, slashCatalog, rosterStore, actions, sessionId, target.botId, draftSkills, draft.attachments.length, selected.length])
  const rows = useMemo(() => isSlashTrigger ? slashSections.flatMap(section => section.rows)
    : groups.flatMap(group => group.rows), [isSlashTrigger, slashSections, groups])
  const activeIndex = Math.min(menu?.index ?? 0, rows.length - 1)
  useLayoutEffect(() => {
    const list = menuRef.current
    const option = list?.querySelector('[aria-selected="true"]')
    if (!option) return
    const bounds = list.getBoundingClientRect()
    const active = option.getBoundingClientRect()
    if (active.bottom > bounds.bottom) list.scrollTop += active.bottom - bounds.bottom
    else if (active.top < bounds.top) list.scrollTop -= bounds.top - active.top
  }, [activeIndex, groups])

  const markNames = useCallback(() => {
    if (composingRef.current) return
    const names = (mentionRows(rosterStore.getSnapshot(), sessionId) ?? []).filter(row => row.bot).map(row => row.bot.name)
    markMentions(boxRef.current, mentionPattern(names))
  }, [rosterStore, sessionId])

  const onInput = () => {
    markNames()
    drafts.set(draftId, { text: readBox(boxRef.current) })
    refreshMenu()
  }

  const browseConversations = () => {
    if (browsing) return
    const referenceRange = mentionRange(boxRef.current, menu.length)
    if (referenceRange) setMenu({ ...menu, referenceRange })
  }

  // Only a confirmed choice consumes the original @query. Escape and switching
  // back to Bots restore the caret without touching the rest of the draft.
  const leaveConversations = (row, backToBots = false) => {
    const box = boxRef.current
    const range = menu.referenceRange
    if (!box?.contains(range.commonAncestorContainer) || range.toString() !== '@' + menu.query) {
      closeMenu()
      return
    }
    if (row && selected.length < MAX_CONVERSATION_REFS && !selected.some(item => referenceKey(item) === referenceKey(row))) {
      range.deleteContents()
      drafts.set(draftId, { text: readBox(box), conversationRefs: [...selected, row] })
    }
    range.collapse(false)
    box.focus({ preventScroll: true })
    const selection = window.getSelection()
    selection.removeAllRanges()
    selection.addRange(range)
    if (backToBots) refreshMenu()
    else closeMenu()
  }

  const pick = (row) => {
    const box = boxRef.current
    if (!box || !menu || !row) return
    if (menu.trigger === '@') {
      if (!row.bot || !insertChip(box, menu.length, row.chipLabel || row.bot.name, row.token)) replaceBeforeCaret(box, menu.length, row.insert)
    } else if (row.skill) {
      if (!menu.manual) {
        if (menu.length) replaceBeforeCaret(box, menu.length, '')
        else replaceAll(box, '')
      }
      const nextText = readBox(box)
      if (draftSkills.length >= MAX_DRAFT_SKILLS) {
        setNote(t('A message can activate up to {count} skills.', { count: MAX_DRAFT_SKILLS }))
      } else if (!draftSkills.some(item => skillKey(item) === skillKey(row.skill))) {
        drafts.set(draftId, { text: nextText, skills: [...draftSkills, row.skill] })
      } else {
        drafts.set(draftId, { text: nextText })
      }
      box.focus()
    } else if (row.slashCommand) {
      replaceAll(box, '')
      drafts.set(draftId, { text: '', slashCommand: row.slashCommand })
      box.focus()
    } else if (row.command) {
      replaceAll(box, '')
      drafts.set(draftId, { text: '' })
      setCommand(row.command)
      box.focus()
    } else if (row.run) {
      replaceAll(box, '')
      drafts.set(draftId, { text: '' })
      if (phoneWorkspace && row.key === 'scheduled-task') setSchedulePanel({ sessionId, create: false })
      else row.run()
    } else if (row.insert) {
      replaceAll(box, row.insert)
    }
    setMenu(null)
  }

  const addAttachments = async (files) => {
    if (disabled) return
    const list = [...(files ?? [])]
    if (list.length === 0) return
    const full = () => drafts.get(draftId).attachments.length >= MAX_DRAFT_ATTACHMENTS
    const limit = () => setNote(t('A message can have up to {count} attachments.', { count: MAX_DRAFT_ATTACHMENTS }))
    setPreparing(count => count + 1)
    try {
      for (const file of list) {
        if (full()) { limit(); return }
        try {
          const photo = acceptsImage(file)
          if (!photo && !canAttachFiles) {
            setNote(t('Update Godbot on the remote computer to attach files.'))
            continue
          }
          const attachment = photo ? await preparePhoto(file) : prepareFile(file, maxFileBytes)
          if (full()) { limit(); return }
          drafts.set(draftId, previous => ({ attachments: [...previous.attachments, withPreview(attachment)] }))
        } catch (error) {
          setNote(hostText(error?.message ?? 'Could not read the attachment.'))
        }
      }
    } finally {
      setPreparing(count => count - 1)
    }
  }

  const removeAttachment = key => {
    drafts.set(draftId, prev => ({ attachments: prev.attachments.filter(attachment => attachment.key !== key) }))
  }

  const steerSession = useMemo(() => ({
    projections: { faceOf: () => ({ getSnapshot: () => live.store.getSnapshot().inbox }) },
    updateQueue: live.updateQueue,
  }), [live])

  const steer = async () => {
    if (await steerQueued(steerSession) === 'failed') {
      actions.reportError(new Error(t('Couldn’t steer the queued messages. Try again.')), 'steer-queue')
    }
    live.refresh()
  }

  // `/goal …` runs the Bot conversation's goal command instead of sending a message.
  const runGoal = async (input, current) => {
    setBusy(true)
    drafts.clear(draftId)
    writeBox(boxRef.current, '')
    setCommand(null)
    setMenu(null)
    try {
      const goal = await call('bot-goal-command', { botId: target.botId, sessionId, input, requestId: newRequestId() })
      setNote(goalNote(input, goal))
      if (phoneWorkspace) onSent?.()
    } catch (error) {
      if (draftEmpty(drafts.get(draftId))) {
        drafts.set(draftId, current)
        writeBox(boxRef.current, current.text)
      }
      actions.reportError(error, 'goal')
    } finally {
      setUploadNote('')
      setBusy(false)
    }
  }

  const send = async (request, current) => {
    const { requestId, attachments } = request
    setBusy(true)
    let sending = false
    try {
      const imageIds = []
      const fileIds = []
      const fileTotal = attachments.reduce((sum, item) => sum + (item.type === 'file' ? (item.bytes ?? item.file?.size ?? 0) : 0), 0)
      let fileDone = 0
      if (fileTotal > MAX_STAGE_BYTES) setUploadNote(t('Uploading…'))
      for (const attachment of attachments) {
        if (attachment.type === 'image') {
          const { mediaType, data } = attachment
          const staged = await call('stage-image', { mediaType, data })
          imageIds.push(staged.id)
        } else {
          const base = fileDone
          const staged = await stageChatFile(attachment, {
            local: localStream,
            call,
            canChunkFiles,
            uploadLocalFile: stageFileStream,
            onProgress: (done) => {
              if (fileTotal > MAX_STAGE_BYTES) {
                const pct = Math.min(100, Math.round(((base + done) / fileTotal) * 100))
                setUploadNote(`${t('Uploading…')} ${pct}%`)
              }
            },
          })
          fileDone += attachment.bytes ?? attachment.file?.size ?? 0
          fileIds.push(staged.id)
        }
      }
      setUploadNote('')
      sending = true
      const sendPart = request.mode === 'steer' || request.conversationRefs?.length ? request.sessionId : live.store.getSnapshot().sessionId
      await call(request.conversationRefs?.length ? 'send-with-references' : 'send',
        sendPayload({ ...request, sessionId: sendPart }, imageIds, fileIds))
      if (sendAttempt.current?.requestId === requestId) sendAttempt.current = null
      live.markSent(requestId)
      if (request.mode === 'steer') void live.refresh()
      onSent?.()
    } catch (error) {
      if (trackDelivery && sending && sendResultUncertain(error)) {
        if (sendAttempt.current?.requestId === requestId) sendAttempt.current = null
        live.markUncertain(requestId, () => send(request, current))
        onSent?.()
        return
      }
      live.dropPending(requestId)
      // Restore the draft unless the user already started another one.
      if (draftEmpty(drafts.get(draftId))) {
        drafts.set(draftId, { ...current, attachments: current.attachments.map(withPreview) })
        if (request.groupRecipients) recipients.select(request.groupRecipients)
        writeBox(boxRef.current, current.text)
      }
      actions.reportError(error, 'send')
    } finally {
      setUploadNote('')
      setBusy(false)
    }
  }

  const submit = async (mode, expectedTurn) => {
    if (disabled || preparing || recipients.busy || recipients.invalid) return
    if (busyRef.current) {
      queuedRef.current = () => { void submitRef.current?.(mode, expectedTurn) }
      return
    }
    const current = drafts.get(draftId)
    if (!current.conversationRefs?.length && !current.skills?.length && !current.slashCommand && localCommands && target.kind === 'bot' && goalSurface(rosterStore.getSnapshot(), sessionId)) {
      const typed = command === 'goal' ? String(current.text ?? '').trim() : goalInvocation(current.text)
      if (typed !== null && current.attachments.length === 0) {
        await runGoal(typed, current)
        return
      }
    }
    const state = live.store.getSnapshot()
    const boundTurn = mode === 'steer' && state.sessionId === sessionId && state.steerTurn === expectedTurn ? expectedTurn : null
    const plan = submission(current, { sessionId: state.sessionId, running: state.running, steerTurn: boundTurn, mode, allowSide: localCommands })
    if (plan.kind === 'empty') return
    if (plan.kind === 'reference-command') {
      setNote(referenceCommandNote())
      return
    }
    if (plan.kind === 'command-attachments') {
      setNote(t('Send native slash commands separately from skills, attachments and references.'))
      return
    }
    if (plan.kind === 'side') {
      setBusy(true)
      try {
        await submitSide({
          call, roster: rosterStore.getSnapshot(), sessionId, args: plan.args, attachments: plan.attachments,
          open: chatId => {
            if (phoneWorkspace) {
              setSideId(chatId)
              onSent?.()
            } else actions.openSideChat?.(sessionId, chatId)
          },
        })
        drafts.clear(draftId)
        writeBox(boxRef.current, '')
      } catch (error) {
        actions.reportError(error, 'side')
      } finally {
        setBusy(false)
      }
      return
    }
    const groupRecipients = recipients.selected
    const signature = JSON.stringify([draftId, plan.text, plan.attachments.map(attachment => attachment.key), plan.conversationRefs, plan.skills, plan.slashCommand, groupRecipients])
    if (sendAttempt.current?.signature !== signature) sendAttempt.current = { signature, requestId: newRequestId() }
    const { requestId } = sendAttempt.current
    const slashHeader = plan.slashCommand
      ? ['/' + plan.slashCommand.name, plan.text].filter(Boolean).join(' ')
      : plan.skills?.length
        ? [plan.skills.map(s => '/' + s.name).join(' '), plan.text].filter(Boolean).join('\n')
        : plan.text
    const entry = {
      requestId,
      sessionId: plan.sessionId,
      ...(trackDelivery ? { trackDelivery: true } : {}),
      text: [slashHeader, ...(current.conversationRefs ?? []).map(row => '↳ ' + row.botName + ' · ' + row.title)].filter(Boolean).join('\n'),
      placement: plan.placement,
      mode: plan.mode,
      at: Date.now(),
      sent: false,
      // The pending projection owns its URLs. Clearing or restoring a draft cannot invalidate it.
      attachments: plan.attachments.map(attachment => attachment.type === 'image'
        ? { type: 'image', value: { previewUrl: URL.createObjectURL(attachment.blob) } }
        : { type: 'file', value: { attachmentId: attachment.key, name: attachment.name, bytes: attachment.bytes } }),
    }
    onSending?.()
    live.addPending(entry)
    drafts.clear(draftId)
    writeBox(boxRef.current, '')
    setMenu(null)
    recipients.clear()
    await send({ ...plan, requestId, groupRecipients }, current)
  }

  submitRef.current = submit

  const stop = async () => {
    if (disabled || stopping) return
    setStopping(true)
    try {
      if (target.kind === 'room') await actions.stopRoomWork(target.roomId)
      else await actions.stopChat(target.botId, sessionId)
    } catch (error) {
      actions.reportError(error, 'stop')
    } finally {
      setStopping(false)
      live.refresh()
    }
  }

  const onKeyDown = (event) => {
    // React does not forward isComposing to its synthetic keyboard event.
    // The IME owns Enter, arrows and Escape even when a command menu is open.
    if (composingRef.current || event.nativeEvent.isComposing || event.keyCode === 229) return
    if (menu) {
      if (canReference && event.key === 'Tab' && event.shiftKey) {
        event.preventDefault()
        browseConversations()
        return
      }
      const intent = menuKey(event, rows.length)
      if (intent === 'dismiss') { event.preventDefault(); closeMenu(); return }
      if (intent === 'next' || intent === 'previous') {
        event.preventDefault()
        const step = intent === 'next' ? 1 : -1
        setMenu(prev => prev && ({ ...prev, index: (activeIndex + step + rows.length) % rows.length }))
        return
      }
      if (intent === 'pick') {
        event.preventDefault()
        pick(rows[activeIndex])
        return
      }
    }
    if (event.key === 'Backspace' && readBox(boxRef.current) === '') {
      if (command) {
        event.preventDefault()
        setCommand(null)
        return
      }
      if (draftSlashCommand) {
        event.preventDefault()
        drafts.set(draftId, { slashCommand: null })
        return
      }
      if (draftSkills.length > 0) {
        event.preventDefault()
        drafts.set(draftId, { skills: draftSkills.slice(0, -1) })
        return
      }
    }
    if (event.key !== 'Enter') return
    if (canSteerDraft && enterQueues(event)) {
      event.preventDefault()
      void submit('queue')
      return
    }
    if (!enterSends(event, roster.prefs)) {
      if (!event.ctrlKey && !event.metaKey && !event.altKey) {
        event.preventDefault()
        document.execCommand?.('insertLineBreak')
      }
      return
    }
    event.preventDefault()
    if (preparing) return
    const current = drafts.get(draftId)
    const input = { phase: 'plain', draft: current.text, attachmentIds: current.attachments.map(attachment => attachment.key), queue: queue?.['next-turn'] ?? [] }
    if (waitingForTurn && !current.conversationRefs?.length && enterSteers(event, input)) {
      void steer()
      return
    }
    void submit(primaryMode, steerTurn)
  }

  const onPaste = (event) => {
    if (disabled || event.defaultPrevented) return
    const files = clipboardFiles(event.clipboardData)
    if (files.length > 0) {
      event.preventDefault()
      void addAttachments(files)
      return
    }
    const text = event.clipboardData?.getData('text/plain')
    if (typeof text === 'string') {
      event.preventDefault()
      if (!document.execCommand?.('insertText', false, text)) {
        writeBox(boxRef.current, readBox(boxRef.current) + text)
        onInput()
      }
    }
  }

  const onDrop = (event) => {
    const files = [...(event.dataTransfer?.files ?? [])]
    if (files.length === 0) return
    event.preventDefault()
    void addAttachments(files)
  }

  const empty = draftEmpty(draft) && !command
  const canSteerDraft = !command && !draftSlashCommand && draftCanSteer(draft, { running, steerTurn })
  const primaryMode = !running || command || draftSlashCommand || empty ? undefined : canSteerDraft ? 'steer' : 'queue'
  const sendDisabled = disabled || empty || busy || preparing > 0 || browsing || recipients.busy || recipients.invalid
  const name = owner?.name ?? ''
  const placeholder = name ? t('Message {name}', { name }) : t('Send message')
  // Once input is in the transcript its turn status distinguishes a stop
  // from a failure. Do not show a second, conflicting receipt below it.
  const pending = phoneWorkspace ? pendingSubmissions.filter(entry => !entry.inTranscript || entry.delivery !== 'failed') : pendingSubmissions
  const inChat = pending.filter(entry => entry.placement === 'transcript')
  const waitingForTurn = running && (queue?.['next-turn'] ?? []).some(row => row?.source?.kind === 'user' &&
    !inChat.some(entry => entry.requestId === row.source.rpcId))
  const steerReady = empty && waitingForTurn
  const delivery = pending.findLast(entry => entry.trackDelivery && entry.delivery)
  const deliveryStatus = delivery && (connectionError ? 'reconnecting' : delivery.delivery)
  const steerWaiting = deliveryStatus
    ? deliveryStatus === 'accepted' && delivery.mode === 'steer' && !delivery.inTranscript
    : inChat.some(entry => entry.mode === 'steer' && entry.sent)
  const sendStatus = steerWaiting ? t('Waiting for the Bot to read this message')
    : deliveryStatus ? t(remoteDeliveryLabels[deliveryStatus])
    : waitingForTurn ? t('Waiting for the current turn')
      : inChat.some(entry => entry.sent) ? t(localCommands ? 'Message accepted. Starting…' : remoteDeliveryLabels.accepted)
        : inChat.length > 0 ? t('Sending…') : null
  const retrySend = deliveryStatus === 'unknown' && delivery.retry

  const menuNote = discover
    ? (directory?.loading ? t('Searching…') : directory?.error ? t('Remote Bots unavailable') : '')
    : isSlashTrigger && slashProbing
      ? t('Loading Agent skills…')
      : isSlashTrigger && menu?.manual && rows.length === 0
        ? t('No matching skills or commands')
        : ''
  const showMenu = Boolean(menu && (canReference || groups.length || rows.length || menuNote))
  let optionIndex = 0
  function renderOption(row) {
    const index = optionIndex++
    return h(MenuRow, { key: row.key, id: `${menuId}-${index}`, row, active: index === activeIndex,
      onHover: () => setMenu(prev => prev && ({ ...prev, index })), onPick: () => pick(row) })
  }

  return h('div', { className: 'gb-cmp-stack' },
    !disabled && h(ApprovalDock, { approvals, roster, actions }),
    !disabled && h(QuestionDock, { sessionId, useRoster, useCards, useHeldCards, actions }),
    !disabled && target.kind === 'bot' && h(InboxBlockDock, { sessionId, useRoster, actions }),
    phoneWorkspace && sideId && h(GodbotModal, {
      title: t('Side chat'), close: () => setSideId(null), closeLabel: t('Close'),
    }, h(SideChatView, { subject: sessionId, chat: sideChatsOf(roster, target.botId).find(item => item.id === sideId), roster, actions })),
    !disabled && target.kind === 'bot' && (call === callTeam || (actions.secretSet && actions.secretAllow && actions.secretCancel)) && h(SecretDock, { sessionId, useRoster, useCards, useHeldCards, actions }),
    !disabled && h(WidgetDock, { sessionId, useRoster, useCards, useHeldCards, actions }),
    !disabled && h(LearningDock, { sessionId, useRoster, actions }),
    !disabled && h(QueueDock, {
      useSession: live.useSession,
      useProjection: live.useProjection,
      updateQueue: live.updateQueue,
      loadImage: () => Promise.reject(new Error('unavailable')),
      actions,
    }),
    h(ComposerCard, {
      running,
      'aria-disabled': disabled || undefined,
      onDragOver: (event) => { if ([...(event.dataTransfer?.types ?? [])].includes('Files')) event.preventDefault() },
      onDrop,
    },
    showMenu ? h('div', {
      ref: panelRef, className: 'gb-cmp-menu',
      'data-trigger': menu.trigger,
      'data-browsing': browsing || undefined,
      onBlur: event => {
        if (!event.currentTarget.contains(event.relatedTarget) && event.relatedTarget !== boxRef.current) closeMenu()
      },
    },
    canReference && h(MentionModes, { browsing, onBots: () => { if (browsing) leaveConversations(null, true) }, onConversations: browseConversations }),
    browsing ? h(ConversationPicker, {
      key: sessionId, sessionId, menuId, call, roster, selected, initialQuery: menu.query,
      onPick: leaveConversations, onDismiss: () => leaveConversations(null),
    }) : h('div', {
      ref: menuRef, id: menuId, className: 'gb-cmp-options', role: 'listbox',
      'aria-label': menu.trigger === '@' ? t('Bots') : t('Skills'),
    }, menu.trigger === '@' ? groups.map(group => h('div', {
      key: group.key, role: 'group', 'aria-label': [group.machine, group.section].filter(Boolean).join(' · '),
    }, h('div', { className: 'gb-cmp-option-group', 'aria-hidden': true },
      h('strong', null, group.machine), group.section ? ' · ' + group.section : null),
    group.status ? h('div', { className: 'gb-cmp-menu-note', role: 'status', title: group.error && hostText(group.error) }, group.status) : group.rows.map(renderOption)))
      : slashSections.length > 1 || (slashSections.length === 1 && slashCatalog)
        ? slashSections.map(section => h('div', {
          key: section.key, role: 'group', 'aria-label': section.title,
        }, h('div', { className: 'gb-cmp-option-group', 'aria-hidden': true }, h('strong', null, section.title)),
        section.rows.map(renderOption)))
        : rows.map(renderOption),
    menuNote ? h('div', { className: 'gb-cmp-menu-note', role: 'status', title: directory?.error }, menuNote)
      : canReference && !groups.length ? h('div', { className: 'gb-cmp-menu-note', role: 'status' }, t('No Bots match')) : null)) : null,
    selected.length > 0 && h(DraftReferences, {
      selected,
      onRemove: row => {
        drafts.set(draftId, { conversationRefs: selected.filter(item => item !== row) })
        boxRef.current?.focus()
      },
    }),
    draft.attachments.length > 0 ? h('div', { className: 'gb-cmp-attachments', 'data-slot': 'conversation.input.attachments' },
      h('div', { role: 'group', 'aria-label': t('Add files'), className: 'gb-cmp-tiles' },
        draft.attachments.map(attachment => h(DraftAttachment, { key: attachment.key, attachment, remove: removeAttachment })))) : null,
    (command || draftSlashCommand || draftSkills.length > 0) ? h('div', { className: 'gb-cmp-commandline' },
      command ? h('span', { className: 'gb-cmp-command', 'data-composer-command': command },
        '/' + command,
        h('button', {
          type: 'button', className: 'gb-cmp-command-x', 'aria-label': t('Remove'), title: t('Remove'),
          onMouseDown: keepFocus, onClick: () => { setCommand(null); boxRef.current?.focus() },
        }, h(CloseIcon))) : null,
      draftSlashCommand ? h('span', { className: 'gb-cmp-command', 'data-composer-command': draftSlashCommand.name, title: draftSlashCommand.description || undefined },
        '/' + draftSlashCommand.name,
        h('button', {
          type: 'button', className: 'gb-cmp-command-x', 'aria-label': t('Remove'), title: t('Remove'),
          onMouseDown: keepFocus, onClick: () => { drafts.set(draftId, { slashCommand: null }); boxRef.current?.focus() },
        }, h(CloseIcon))) : null,
      draftSkills.map(skill => h('span', {
        key: skillKey(skill),
        className: 'gb-cmp-command gb-cmp-skill',
        'data-composer-skill': skill.id,
        title: skill.description || skill.name,
      },
      h(SkillIcon),
      '/' + skill.name,
      h('button', {
        type: 'button',
        className: 'gb-cmp-command-x',
        'aria-label': t('Remove {name}', { name: skill.name }),
        title: t('Remove {name}', { name: skill.name }),
        onMouseDown: keepFocus,
        onClick: () => {
          drafts.set(draftId, { skills: draftSkills.filter(item => skillKey(item) !== skillKey(skill)) })
          boxRef.current?.focus()
        },
      }, h(CloseIcon))))) : null,
    h('div', {
      ref: boxRef,
      className: 'gb-cmp-box',
      contentEditable: !disabled,
      suppressContentEditableWarning: true,
      role: 'textbox',
      'aria-multiline': true,
      'aria-label': placeholder,
      'aria-autocomplete': 'list',
      'aria-expanded': showMenu && !browsing,
      'aria-controls': showMenu && !browsing ? menuId : undefined,
      'aria-activedescendant': showMenu && !browsing && activeIndex >= 0 ? `${menuId}-${activeIndex}` : undefined,
      spellCheck: true,
      'data-placeholder': command === 'goal'
        ? t('Describe the goal. The Bot keeps working until it is done')
        : draftSlashCommand
          ? (draftSlashCommand.inputHint || draftSlashCommand.description || placeholder)
          : draftSkills.length > 0
            ? t('Add instructions, or press Enter to run selected skills')
            : steerReady
              ? t('Press Enter to steer queued messages')
              : placeholder,
      'data-empty': draft.text === '' ? '' : undefined,
      onInput,
      onKeyDown,
      onKeyUp: (event) => { if (event.key.startsWith('Arrow') && !menu) refreshMenu() },
      onClick: refreshMenu,
      onBlur: event => { if (!panelRef.current?.contains(event.relatedTarget)) closeMenu() },
      onPaste,
      onCopy: event => copyRemoteMention(event, boxRef.current),
      onCut: event => copyRemoteMention(event, boxRef.current),
      onCompositionStart: (event) => { composingRef.current = true; event.currentTarget.setAttribute('data-composer-composing', '') },
      onCompositionEnd: (event) => { composingRef.current = false; event.currentTarget.removeAttribute('data-composer-composing'); onInput() },
    }),
    recipients.enabled && h(GroupRecipients, { members, recipients, text: draft.text ?? '', disabled: disabled || busy }),
    (note || preparing || uploadNote || sendStatus || retrySend) && h('div', { className: 'gb-cmp-feedback' },
      note ? h('span', { className: 'gb-cmp-note', role: 'status' }, note)
        : preparing ? h('span', { className: 'gb-cmp-send-status', role: 'status' }, t('Preparing upload'))
          : uploadNote ? h('span', { className: 'gb-cmp-send-status', role: 'status' }, uploadNote)
            : sendStatus ? h('span', { className: 'gb-cmp-send-status', role: 'status', 'data-delivery-status': deliveryStatus,
              title: sendStatus }, sendStatus) : null,
      retrySend ? h('button', { type: 'button', className: 'gb-soft gb-soft-sm', disabled: disabled || busy,
        onClick: () => { if (!busyRef.current) void retrySend() } }, t('Retry delivery')) : null),
    h('div', { className: 'gb-cmp-row' },
      h('div', { className: 'gb-cmp-left' },
        // The team's "+" (files, a goal, this chat's scheduled tasks) and the chip
        // that opens the conversation's schedules, as in the DSH shell's composer.
        !disabled && actions.godbot?.conversationSchedules ? h(ComposerPlus, { sessionId, useRoster, actions: plusActions }) : null,
        localCommands && target.kind === 'bot' && useUi ? h(BotGoalChip, { sessionId, useRoster, useUi, actions }) : null,
        h('button', {
          type: 'button', className: 'gb-cmp-icon', 'aria-label': t('Add files'), title: t('Add files'),
          disabled, onMouseDown: keepFocus, onClick: () => fileRef.current?.click(),
        }, h(PaperclipIcon)),
        h('input', {
          ref: fileRef, type: 'file', accept: canAttachFiles ? undefined : [...STAGED_TYPES].join(','), multiple: true, hidden: true,
          onChange: (event) => { void addAttachments(event.target.files); event.target.value = '' },
        })),
      h('div', { className: 'gb-cmp-right' },
        running ? h('button', {
          type: 'button', className: 'gb-cmp-stop', 'aria-label': t('Stop'), title: t('Stop'), disabled: disabled || stopping,
          'data-gb-stop': '', onMouseDown: keepFocus, onClick: () => { void stop() },
        }, h(StopIcon)) : null,
        canSteerDraft ? h('button', {
          type: 'button', className: 'gb-soft gb-soft-sm gb-cmp-queue', 'aria-label': t('Queue message'),
          'aria-keyshortcuts': 'Meta+Enter Control+Enter', title: t('Queue message'), disabled: sendDisabled,
          onMouseDown: keepFocus, onClick: () => { void submit('queue') },
        }, t('Queue')) : null,
        !running || !empty ? h(SendButton, { mode: primaryMode, disabled: sendDisabled, onSend: () => { void submit(primaryMode, steerTurn) } }) : null))))
}

function ComposerCard({ running, children, ...props }) {
  return h('div', {
    className: 'gb_card gb-sv-composer-card gb-cmp-card',
    'data-composer-card': '',
    'data-writable': '',
    'data-running': running || undefined,
    ...props,
  }, children)
}

function SendButton({ disabled, onSend, mode, type = 'button' }) {
  const labels = sendModeLabels[mode]
  const label = labels ? t(labels[1]) : sendLabel()
  return h('button', {
    type, className: 'gb-cmp-send', 'data-send-mode': mode, 'aria-label': label, title: label, disabled,
    onMouseDown: keepFocus, onClick: onSend,
  }, labels ? t(labels[0]) : h(ArrowUpIcon))
}

// The workbench grant sends text. Reuse the editor and send affordance with
// the remote request callback, without binding the local queue or attachments.
export function TextComposer({ name, prefs, disabled, send, onSending, onSent, running, disabledReason }) {
  const [text, setText] = useState('')
  const [busy, setBusy] = useState(false)
  const [error, setError] = useState('')
  const writing = useRef(false)
  const attempt = useRef(null)
  const label = name ? t('Message {name}', { name }) : t('Send message')
  const submit = async event => {
    event.preventDefault()
    const value = text.trim()
    if (disabled || writing.current || !value) return
    if (attempt.current?.text !== value) attempt.current = { text: value, id: newRequestId() }
    writing.current = true
    setBusy(true)
    setError('')
    try {
      onSending?.()
      await send(value, attempt.current.id)
      attempt.current = null
      setText('')
      onSent()
    } catch (err) {
      setError(hostText(err?.message || String(err)))
    } finally {
      writing.current = false
      setBusy(false)
    }
  }
  return h('div', { className: 'gb-cmp-stack' }, h(ComposerCard, { 'data-text-composer': '', running },
    h('form', { className: 'gb-cmp-textform', onSubmit: submit },
      h('textarea', {
        className: 'gb-cmp-box', rows: 1, 'aria-label': label, placeholder: label,
        value: text, disabled: disabled || busy, onChange: event => setText(event.target.value),
        onKeyDown: event => { if (enterSends(event.nativeEvent, prefs)) void submit(event) },
      }),
      error ? h('span', { className: 'gb-cmp-note', role: 'alert' }, error)
        : busy ? h('span', { className: 'gb-cmp-send-status', role: 'status' }, t('Sending…')) : null,
      h('div', { className: 'gb-cmp-row' },
        h('div', { className: 'gb-cmp-left' },
          disabledReason && h('button', { type: 'button', disabled: true, className: 'bt-plus', 'aria-label': t('Add'), title: disabledReason }, h(PlusIcon)),
          disabledReason && h('button', { type: 'button', disabled: true, className: 'gb-cmp-icon', 'aria-label': t('Add files'), title: disabledReason }, h(PaperclipIcon))),
        h('div', { className: 'gb-cmp-right' },
          running && h('button', { type: 'button', disabled: true, className: 'gb-cmp-stop', 'aria-label': t('Stop'), title: disabledReason }, h(StopIcon)),
          (!running || text.trim()) && h(SendButton, { type: 'submit', disabled: disabled || busy || !text.trim() }))))))
}

// The read-only seat: a read-only host, an earlier part (its banner leads back to the
// current one), or an imported DSH Agent session.
export function ReadOnlyComposer({ mode, roster }) {
  const note = mode === 'read-only'
    ? (roster.readOnly ? hostText(roster.readOnly) : '当前工作台仅支持查看消息。')
    : mode === 'archived'
      ? '这是较早的会话片段，回到当前会话后可以继续发送消息。'
      : '导入的 DSH Agent 会话只能查看。'
  return h('div', { className: 'gb_card gb-sv-composer-card', 'data-composer-card': '', 'data-readonly': mode },
    h('div', { className: 'gb-sv-readonly-row' },
      h('span', { className: 'gb-sv-readonly-badge' }, '只读模式'),
      h('span', { className: 'gb-sv-readonly-note' }, note)))
}

export function ComposerSeat({ mode, children }) {
  return h('div', { className: 'gb_root gb-sv-composer-wrap', 'data-composer-seat': '', 'data-composer-mode': mode }, children)
}

