import { createElement as h, useEffect, useLayoutEffect, useRef, useState } from 'react'
import { ChatsIcon, CloseIcon, PeopleIcon, SearchIcon } from '../../../src/client/team-ui/icons.js'
import { hostText, language, t } from '../../../src/client/team-ui/i18n.js'
import { toTraditional } from '../../../src/client/team-ui/locales/zh-tw.js'
import { BotMark } from '../../../src/client/team-ui/mark.js'
import { relativeShort } from '../../../src/client/team-ui/text.js'
import { MAX_CONVERSATION_REFS, menuKey, referenceKey, referenceOptions } from './composer-model.js'

const keepFocus = event => event.preventDefault()
const label = (en, zh) => language() === 'zh-TW' ? toTraditional(zh) : language().startsWith('zh') ? zh : en
const boundedQuery = value => Array.from(value).slice(0, 128).join('')
const nameOf = row => row.botName + ' · ' + row.title
export const referenceCommandNote = () => label('Remove the conversation references to use a command.', '请先移除会话引用，再使用斜杠命令。')

export function MentionModes({ browsing, onBots, onConversations }) {
  return h('div', { className: 'gb-cmp-modes' },
    h('button', { type: 'button', 'aria-pressed': !browsing, onMouseDown: keepFocus, onClick: onBots },
      h(PeopleIcon), t('Bots')),
    h('button', { type: 'button', 'aria-pressed': browsing, onMouseDown: keepFocus, onClick: onConversations,
      'aria-keyshortcuts': 'Shift+Tab', title: t('Reference a chat') + ' (Shift+Tab)' },
      h(ChatsIcon, { size: 15 }), label('Conversations', '会话')))
}

// A slow response to a prior query (or an earlier draft) must never become
// selectable. Cancel both the debounce and the in-flight request on cleanup.
export function searchConversations(call, sessionId, query, update, before) {
  const controller = new AbortController()
  const { signal } = controller
  const timer = setTimeout(async () => {
    try {
      const body = { sessionId, query, ...(before ? { before } : {}) }
      const result = await call('conversation-references', body, signal, { quiet: true })
      if (!Array.isArray(result?.items)) throw new Error('Invalid conversation list')
      if (!signal.aborted) update({ items: result.items, more: result.more })
    } catch (error) {
      if (!signal.aborted) update({ error: hostText(error.message || 'Request failed'), unavailable: error.code === 'bot/unavailable' })
    }
  }, query && !before ? 160 : 0)
  return () => {
    clearTimeout(timer)
    controller.abort()
  }
}

// The host orders by time and breaks ties by conversation ID. An already
// attached (and therefore hidden) last option is still the cursor for its page.
export function nextReferencePage(result) {
  const last = result?.more && result.items.at(-1)
  if (!last?.conversationId || !Number.isFinite(last.updatedAt)) return null
  return { updatedAt: last.updatedAt, conversationId: last.conversationId }
}

export function ConversationPicker({ initialQuery, call, roster, sessionId, selected, menuId, onPick, onDismiss }) {
  const [query, setQuery] = useState(() => boundedQuery(initialQuery))
  const [result, setResult] = useState(null)
  const [pages, setPages] = useState([])
  const [retry, setRetry] = useState(0)
  const [active, setActive] = useState(0)
  const input = useRef(null)
  const list = useRef(null)
  const full = selected.length >= MAX_CONVERSATION_REFS
  const rows = referenceOptions(result?.items, selected)
  const before = pages.at(-1)
  const next = nextReferencePage(result)
  const showPage = cursors => {
    setPages(cursors)
    setActive(0)
    setResult(null)
    list.current.scrollTop = 0
    input.current.focus()
  }
  const change = value => {
    const next = boundedQuery(value)
    if (next === query) return
    setQuery(next)
    showPage([])
  }
  useEffect(() => {
    if (!full) return searchConversations(call, sessionId, query, setResult, before)
  }, [call, sessionId, query, retry, full, before])
  useLayoutEffect(() => {
    list.current?.querySelector('[aria-selected="true"]')?.scrollIntoView({ block: 'nearest' })
  }, [active, result])

  const keyDown = event => {
    if (event.nativeEvent.isComposing || event.keyCode === 229) return
    if (event.key === 'PageDown' || event.key === 'PageUp') {
      event.preventDefault()
      if (event.key === 'PageDown' && next) showPage([...pages, next])
      if (event.key === 'PageUp' && before) showPage(pages.slice(0, -1))
      return
    }
    const intent = menuKey(event, rows.length)
    if (!intent) return
    event.preventDefault()
    event.stopPropagation()
    if (intent === 'dismiss') onDismiss()
    else if (intent === 'pick') onPick(rows[active])
    else setActive((active + (intent === 'next' ? 1 : -1) + rows.length) % rows.length)
  }
  const search = label('Search by Bot or conversation title', '搜索 Bot 名称或会话标题')
  const notice = full ? label('Remove a reference to add another.', '已达上限，移除一条引用后可继续添加。')
    : !result ? t('Searching…')
    : result.unavailable ? label('Update Godbot on this computer to reference conversations.', '请更新这台电脑上的 Godbot，再引用会话。')
    : result.error ? label('Could not load conversations.', '无法加载会话。')
    : !rows.length && result.items?.length ? label('Already selected', '匹配的会话已选中')
    : !rows.length ? query ? t('No results') : label('No conversations available', '暂无可引用的会话') : ''
  return h('div', { className: 'gb-cmp-ref-picker' },
    h('div', { className: 'gb-cmp-ref-search' }, h(SearchIcon),
      h('input', {
        ref: input, autoFocus: true, role: 'combobox', 'aria-label': search, placeholder: search,
        'aria-expanded': true, 'aria-controls': menuId, 'aria-autocomplete': 'list',
        'aria-activedescendant': rows.length ? menuId + '-' + active : undefined,
        autoComplete: 'off', readOnly: full, value: query,
        onChange: event => change(event.target.value), onKeyDown: keyDown,
      }),
      query && h('button', { type: 'button', 'aria-label': t('Clear search'), onMouseDown: keepFocus,
        onClick: () => { change(''); input.current.focus() } }, h(CloseIcon))),
    h('div', { className: 'gb-cmp-menu-note gb-cmp-ref-hint' },
      h('span', null, label('Shares recent visible messages only', '仅分享最近可见的对话内容')),
      h('span', null, selected.length + '/' + MAX_CONVERSATION_REFS)),
    h('div', { ref: list, id: menuId, className: 'gb-cmp-options', role: 'listbox', 'aria-label': t('Reference a chat') },
      rows.map((row, index) => h('div', {
        key: referenceKey(row), id: menuId + '-' + index, role: 'option', className: 'gb-cmp-option gb-cmp-conversation',
        title: nameOf(row) + ' · ' + row.conversationId, 'aria-selected': index === active,
        'data-active': index === active || undefined, onMouseDown: keepFocus,
        onMouseMove: () => setActive(index), onClick: () => onPick(row),
      }, h(BotMark, { size: 24, bot: roster.byId?.[row.botId] ?? { id: row.botId, name: row.botName } }),
      h('span', { className: 'gb-cmp-conversation-copy' },
        h('span', { className: 'gb-cmp-option-label' }, row.title),
        h('span', { className: 'gb-cmp-option-desc' }, row.botName, ' · ', row.conversationId.slice(-6))),
      row.updatedAt > 0 && h('span', { className: 'gb-cmp-ref-time' }, relativeShort(row.updatedAt)))),
      notice && h('div', { className: 'gb-cmp-menu-note', role: 'status', title: result?.error },
        notice, result?.error && h('button', { type: 'button', className: 'gb-soft gb-soft-sm', onMouseDown: keepFocus,
          onClick: () => { input.current.focus(); setResult(null); setRetry(n => n + 1) } }, t('Retry')))),
    (before || next) && h('div', { className: 'gb-cmp-ref-pages' },
      h('button', { type: 'button', disabled: !before, 'aria-keyshortcuts': 'PageUp', onMouseDown: keepFocus,
        onClick: () => showPage(pages.slice(0, -1)) }, label('Previous page', '上一页')),
      h('span', { 'aria-live': 'polite' }, pages.length + 1),
      h('button', { type: 'button', disabled: !next, 'aria-keyshortcuts': 'PageDown', onMouseDown: keepFocus,
        onClick: () => showPage([...pages, next]) }, t('Next page'))))
}

export function DraftReferences({ selected, onRemove }) {
  const chipName = row => selected.some(other => other !== row && nameOf(other) === nameOf(row))
    ? row.conversationId.slice(-6) + ' · ' + nameOf(row) : nameOf(row)
  return h('div', { className: 'gb-cmp-refs', role: 'group', 'aria-label': t('Reference a chat') },
    selected.map(row => h('span', {
      className: 'gb-cmp-command', key: referenceKey(row), title: nameOf(row) + ' · ' + row.conversationId,
    }, h(ChatsIcon, { size: 14 }), h('span', null, chipName(row)),
    h('button', { type: 'button', className: 'gb-cmp-command-x',
      'aria-label': t('Remove {name}', { name: chipName(row) }), onMouseDown: keepFocus, onClick: () => onRemove(row),
    }, h(CloseIcon)))))
}
