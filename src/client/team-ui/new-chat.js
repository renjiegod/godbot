// Modified for Godbot. See THIRD_PARTY_NOTICES.
import { createElement as h, useRef, useState } from 'react'
import { WorkspaceMark } from './workspace-mark.js'
import { PlusIcon, PeopleIcon, ArrowUpIcon } from './icons.js'
import { AdminStar, BotMark } from './mark.js'
import { useEscape } from './overlay-hooks.js'
import { CreateBot } from './create-bot.js'
import { GroupDirectoryNote, newGroup, useGroupDirectory } from './group-directory.js'
import { QUICK_EDGES, useFlip, useGlide, useMorph } from './motion.js'
import { t } from './i18n.js'
import { sendsOnEnter } from './enter-key.js'
import { PasteCard, foldPastedText } from './paste-card.js'

export function NewChat({ mode, sectionId = null, paneLeft, roster, actions }) {
  const [query, setQuery] = useState('')
  const [picked, setPicked] = useState([])
  const [group, setGroup] = useState(mode === 'group')
  // A new group chat picks its admin first, then the other members.
  const [admin, setAdmin] = useState(null)
  const [message, setMessage] = useState('')
  // A long paste waits here as a card; it goes with the message whole.
  const [pasted, setPasted] = useState(null)
  const [busy, setBusy] = useState(false)
  const [error, setError] = useState('')
  const [cursor, setCursor] = useState(0)
  // The Create Bot form, opened straight from 'create' mode or from the list.
  const [draft, setDraft] = useState(mode === 'create' ? { name: '', fromList: false, sectionId } : null)
  const inputRef = useRef(null)
  const messageRef = useRef(null)
  const draftText = () => `${message}${pasted?.text ?? ''}`
  const close = () => actions.closeOverlay()
  useEscape(close)
  const wanted = query.trim().toLowerCase()
  const choosingAdmin = group && admin === null
  const directory = useGroupDirectory(actions.groupBotDirectory, group && (!choosingAdmin || picked.length > 0))
  const candidates = choosingAdmin ? roster.bots : [...roster.bots, ...directory.bots]
  const matches = candidates.filter(bot => (!group || !bot.private) && !picked.includes(bot.id) && bot.id !== admin &&
    (wanted === '' || bot.name.toLowerCase().includes(wanted) || (bot.role ?? '').toLowerCase().includes(wanted) ||
      (bot.phone === true && t('Phone Bots').toLowerCase().includes(wanted))))
  const exact = candidates.some(bot => bot.name.toLowerCase() === wanted)
  const pickedBots = picked.map(id => roster.byId[id] ?? directory.bots.find(bot => bot.id === id)).filter(Boolean)
  const ready = newGroup(admin, picked, !draftText().trim())
  const full = picked.length + (admin ? 1 : 0) >= 12
  const run = async (task) => {
    if (busy) return
    setError('')
    setBusy(true)
    try { await task() } catch (failure) { setError(failure?.message ?? String(failure)) } finally { setBusy(false) }
  }
  const pick = (bot) => {
    if (full) return
    setPicked(current => [...current, bot.id])
    setQuery('')
    setCursor(0)
    inputRef.current?.focus()
  }
  const chooseAdmin = (id) => {
    setAdmin(id)
    setQuery('')
    setCursor(0)
    inputRef.current?.focus()
  }
  const openBot = bot => run(async () => {
    if (choosingAdmin) { chooseAdmin(bot.id); return }
    if (group || picked.length > 0) { pick(bot); return }
    if (bot.hidden || (sectionId && bot.sectionId !== sectionId)) {
      await actions.setFlags(bot.id, { ...(bot.hidden ? { hidden: false } : {}), ...(sectionId ? { sectionId } : {}) })
    }
    if (draftText().trim()) await actions.send(bot.id, draftText().trim())
    actions.openSession(bot.id)
    close()
  })
  const createBot = () => {
    if (busy) return
    setError('')
    setDraft({ name: query.trim() !== '' && !exact ? query.trim() : '', fromList: true, sectionId })
  }
  // Close first: closing the new-chat pane keeps the details panel, while closing
  // nothing would clear it.
  const created = (bot) => {
    close()
    actions.openSession(bot.id)
    actions.openBotDetails(bot.id)
  }
  // A first message goes to the new room. Otherwise an admin, if chosen, opens it.
  const makeGroup = async () => {
    if (!ready) return
    const text = draftText().trim()
    const room = await actions.createRoom(ready.ids, { ...ready.options, ...(sectionId ? { sectionId } : {}) })
    if (text) await actions.send(room.id, text)
    actions.openSession(room.id)
    close()
  }
  const createGroup = () => run(makeGroup)
  const sendMessage = () => run(async () => {
    const text = draftText().trim()
    if (group) { await makeGroup(); return }
    if (text === '' || picked.length === 0) return
    if (picked.length === 1) {
      if (sectionId) await actions.setFlags(picked[0], { sectionId })
      await actions.send(picked[0], text)
      actions.openSession(picked[0])
      close()
      return
    }
    const room = await actions.createRoom(picked, sectionId ? { sectionId } : {})
    await actions.send(room.id, text)
    actions.openSession(room.id)
    close()
  })
  const options = []
  if (!group && picked.length === 0 && mode !== 'search' && wanted === '') {
    options.push({ key: 'new', icon: h(PlusIcon), label: t('Create new Bot'), run: createBot })
    options.push({ key: 'group', icon: h(PeopleIcon), label: t('Create group chat'), run: () => { setGroup(true); setCursor(0); inputRef.current?.focus() } })
    // A team holds at most one DSH Agent; the entry exists only while there is none.
    if ((roster.agents ?? []).length === 0 && actions.addAgent) {
      options.push({ key: 'agent', icon: h(WorkspaceMark, { size: 16 }), label: t('Add DSH Agent'), run: () => run(async () => { await actions.addAgent(); close() }) })
    }
  }
  for (const bot of full ? [] : matches) {
    options.push({ key: bot.id, bot, label: bot.name, hint: choosingAdmin ? t('Make admin') : group || picked.length > 0 ? t('Add to group chat') : undefined, run: () => openBot(bot) })
  }
  if (choosingAdmin && actions.groupBotDirectory) {
    options.push({ key: 'no-admin', icon: h(PeopleIcon), label: t('No admin'), hint: t('Everyone'), run: () => chooseAdmin('') })
  }
  if (wanted !== '' && !exact && mode !== 'search' && !full) options.push({ key: 'create', icon: h(PlusIcon), label: t('Create new Bot “{name}”', { name: query.trim() }), run: createBot })
  const active = Math.min(cursor, Math.max(options.length - 1, 0))
  const listed = options.map(option => option.key).join('\n')
  const glide = useGlide(`${active}\n${listed}`, { axis: 'y', ...QUICK_EDGES })
  useFlip(glide.box, listed, '[data-flip]')
  const drop = useRef(null)
  useMorph(drop, listed)
  if (draft) {
    return h('div', { className: 'bt-pane', style: { left: paneLeft } },
      h(CreateBot, {
        roster, actions, start: draft, brief: draftText().trim(), canGoBack: draft.fromList,
        onBack: draft.fromList ? () => { setDraft(null); setTimeout(() => inputRef.current?.focus()) } : close,
        onCreated: created,
      }))
  }
  const adminBot = admin === null ? undefined : roster.byId[admin]
  const recipients = adminBot ? [adminBot, ...pickedBots] : pickedBots
  const placeholder = recipients.length > 0 ? t('Message {name}', { name: recipients.map(bot => bot.name).join(t(' and ')) }) : t('Message Bot')
  const unpick = () => {
    if (picked.length > 0) setPicked(current => current.slice(0, -1))
    else if (admin !== null) setAdmin(null)
  }
  return h('div', { className: 'bt-pane', style: { left: paneLeft } },
    h('div', { className: 'bt-newchat', role: 'dialog', 'aria-label': mode === 'search' ? t('Search') : t('New chat') },
      h('div', { className: 'bt-to' },
        h('span', { className: 'bt-to-label' }, t('To:')),
        adminBot ? h('span', { key: adminBot.id, className: 'bt-token bt-token-admin', title: t('Admin') },
          h(BotMark, { bot: adminBot, size: 16 }), adminBot.name, h(AdminStar),
          h('button', { type: 'button', 'aria-label': t('Remove {name}', { name: adminBot.name }), onClick: () => setAdmin(null) }, '×')) : null,
        admin === '' ? h('span', { className: 'bt-token' }, t('No admin'),
          h('button', { type: 'button', 'aria-label': t('Choose the group admin'), onClick: () => setAdmin(null) }, '×')) : null,
        choosingAdmin ? h('span', { className: 'bt-to-star', 'aria-hidden': true }, h(AdminStar)) : null,
        pickedBots.map(bot => h('span', { key: bot.id, className: 'bt-token' },
          h(BotMark, { bot, size: 16 }), h('span', { title: bot.name }, bot.name),
          h('button', { type: 'button', 'aria-label': t('Remove {name}', { name: bot.name }), onClick: () => setPicked(current => current.filter(id => id !== bot.id)) }, '×'))),
        h('input', {
          ref: inputRef, autoFocus: true, value: query, 'aria-label': t('Recipient'),
          placeholder: mode === 'search' ? t('Search Bots…') : choosingAdmin ? t('Choose the group admin') : group ? t('Who to chat with…') : t('Start a chat with…'),
          onChange: (event) => { setQuery(event.target.value); setCursor(0) },
          onKeyDown: (event) => {
            if (event.nativeEvent.isComposing) return
            if (event.key === 'ArrowDown') { event.preventDefault(); setCursor(Math.min(active + 1, options.length - 1)) }
            else if (event.key === 'ArrowUp') { event.preventDefault(); setCursor(Math.max(active - 1, 0)) }
            else if (event.key === 'Enter' && options[active]) { event.preventDefault(); options[active].run() }
            else if (event.key === 'Backspace' && query === '') unpick()
          },
        }),
        group && admin !== null ? h('button', {
          type: 'button', className: 'bt-send bt-to-create', disabled: busy || !ready,
          title: !ready ? t('A group chat needs at least two Bots') : undefined, onClick: createGroup,
        }, t('Create group chat')) : null,
        h('button', { type: 'button', className: 'bt-x', 'aria-label': t('Close new chat'), onClick: close }, '×')),
      h('div', { ref: drop, className: 'bt-drop' },
        choosingAdmin && actions.groupBotDirectory
          ? h('div', { className: 'bt-set-hint bt-gs-directory' }, t('Choose a local admin or select No admin, then add phone Bots or Bots from other computers.'))
          : h(GroupDirectoryNote, { directory }),
        h('div', { ref: glide.box, role: 'listbox', 'aria-label': t('Recipients'), className: 'bt-drop-list' },
        h('span', { ref: glide.thumb, className: 'bt-thumb', 'aria-hidden': true }),
        options.length === 0 && !full ? h('div', { className: 'bt-hint' }, group || mode === 'search' ? t('No Bots match') : t('Type a name to create a Bot'))
          : options.map((option, index) => h('button', {
              key: option.key, type: 'button', title: option.label, role: 'option', className: 'bt-option', 'aria-selected': index === active, 'data-flip': option.key,
              onMouseEnter: () => setCursor(index), onClick: option.run,
            },
            option.bot ? h(BotMark, { bot: option.bot, size: 22 }) : h('span', { className: 'bt-option-icon' }, option.icon),
            h('span', { className: 'bt-option-label' }, option.label),
            option.hint && index === active ? h('span', { className: 'bt-option-hint' }, option.hint) : null)))),
      h('div', { className: 'bt-nc-spacer' }),
      error ? h('div', { className: 'bt-error' }, error) : null,
      h('div', { className: 'bt-nc-compose' },
        pasted === null ? null : h('div', { className: 'bt-paste-dock' }, h(PasteCard, {
          text: pasted.text,
          onPutBack: () => { setMessage(current => `${current}${pasted.text}`); setPasted(null); messageRef.current?.focus() },
          onRemove: () => setPasted(null),
        })),
        h('div', { className: 'bt-nc-card' },
          h('span', { className: 'bt-nc-plus', 'aria-hidden': true }, h(PlusIcon)),
          h('textarea', {
            ref: messageRef, rows: 1, value: message, placeholder, 'aria-label': placeholder,
            onChange: event => setMessage(event.target.value),
            onPaste: (event) => {
              if ((event.clipboardData?.files?.length ?? 0) > 0) return
              const kept = foldPastedText(event.clipboardData?.getData('text/plain') ?? '')
              if (kept === null) return
              event.preventDefault()
              setPasted({ text: kept })
            },
            onKeyDown: (event) => {
              if (event.key === 'Enter' && sendsOnEnter(roster.prefs) && !event.shiftKey && !event.nativeEvent.isComposing) { event.preventDefault(); sendMessage() }
            },
          }),
          h('button', { type: 'button', className: 'bt-nc-send', 'aria-label': t('Send message'), disabled: busy || draftText().trim() === '' || (group ? !ready : picked.length === 0), onClick: sendMessage }, h(ArrowUpIcon))))))
}
