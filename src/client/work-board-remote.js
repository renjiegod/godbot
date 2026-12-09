import { createElement as h, useCallback, useEffect, useRef, useState } from 'react'
import { phaseNames, sourceNames, useWorkBoard } from '../shared/work-board.js'
import { useWorkBoardDiscussion } from '../shared/work-board-discussion.js'
import { hostText, t } from './team-ui/i18n.js'
import { CommentTextarea, DiscussionComment } from './work-board-discussion.js'
import { BoardDrawer, BoardEmpty, BoardHeading, BoardLoading, BoardShell } from './work-board-frame.js'
import { BoardLists, WorkCard } from './work-board-lists.js'
import { OwnerMark, PriorityBadge, StatusPill, statusLabel } from './work-board-ui.js'

const newId = () => crypto.randomUUID()
const button = (label, onClick, props) => h('button', { type: 'button', onClick, ...props }, t(label))
const tabs = { all: 'All work', history: 'History' }
const phases = Object.keys(phaseNames).filter(phase => phase !== 'history')

function RemoteDiscussion({ call, roster, id, readOnly, subscribe }) {
  const comments = useWorkBoardDiscussion({ call, id, subscribe, active: true, online: true, requestId: newId })
  const [body, setBody] = useState('')
  const disabled = readOnly || comments.busy || !comments.reachable || !comments.roots || comments.roots.readOnly
  const entries = comments.roots?.entries ?? []
  const error = comments.writeError || comments.readError
  async function post(event) {
    event.preventDefault()
    if (disabled || !body.trim()) return
    if (await comments.write({ op: 'post', body: body.trim() })) setBody('')
  }

  return h('section', { className: 'wb-discussion', 'aria-label': t('Discussion') },
    error ? h('p', { className: 'wb-discussion-error', role: 'alert' },
      hostText(error), ' ', button('Refresh', comments.load)) : null,
    !comments.roots && !error ? h('p', { role: 'status' }, t('Loading…')) : null,
    comments.roots && !entries.length ? h('p', { className: 'wb-discussion-empty' }, t('No comments yet.')) : null,
    h('div', { className: 'wb-comment-tools' },
      comments.rootBefore && button('Latest comments', () => comments.setRootBefore(null)),
      comments.roots?.next && button('Earlier comments', () => comments.setRootBefore(comments.roots.next))),
    ...entries.map(entry => h('div', { className: 'wb-thread', key: entry.id },
      h(DiscussionComment, { entry, roster }))),
    h('form', { className: 'wb-comment-composer', onSubmit: post },
      h('div', { className: 'wb-comment-address' },
        h(CommentTextarea, { value: body, disabled, onChange: event => setBody(event.target.value) })),
      h('div', { className: 'wb-comment-tools' },
        h('button', { className: 'wb-primary', type: 'submit', disabled: disabled || !body.trim() }, t('Post comment')))))
}

function RemoteCreate({ busy, readOnly, error, onCreate, onClose }) {
  const [title, setTitle] = useState('')
  return h('form', { className: 'wb-editor', onSubmit: event => {
    event.preventDefault()
    if (!readOnly && !busy && title.trim()) void onCreate(title.trim())
  } },
  h('h2', null, t('New work item')),
  error ? h('p', { className: 'wb-discussion-error', role: 'alert' }, hostText(error)) : null,
  h('label', { className: 'wb-field' }, t('Title'),
    h('input', { value: title, required: true, maxLength: 160, disabled: busy || readOnly,
      onChange: event => setTitle(event.target.value) })),
  h('footer', null,
    button('Back', onClose, { className: 'wb-btn' }),
    h('button', { type: 'submit', className: 'wb-primary', disabled: busy || readOnly || !title.trim() }, t('Create work item'))))
}

// The workbench grant supports phase browsing, title-only creation, and top-level comments.
export function RemoteWorkBoard({ call, writable, revision, roster }) {
  const [tab, setTab] = useState('all')
  const [phase, setPhase] = useState('')
  const [collapsed, setCollapsed] = useState({})
  const [card, setCard] = useState(null)
  const [creating, setCreating] = useState(false)
  const panel = useRef(null)
  const opener = useRef(null)
  const listeners = useRef(new Set())
  const subscribe = useCallback(listener => {
    listeners.current.add(listener)
    return () => listeners.current.delete(listener)
  }, [])
  useEffect(() => {
    for (const listener of listeners.current) listener('revision')
  }, [revision])
  const subscribeDiscussion = useCallback(listener => {
    const unsubscribe = subscribe(listener)
    const poll = setInterval(() => listener('revision'), 6000)
    return () => {
      unsubscribe()
      clearInterval(poll)
    }
  }, [subscribe])
  const filters = { phase: tab === 'history' ? 'history' : phase }
  const { view, error, busy, reachable, refresh, more, act } = useWorkBoard({ call, filters, subscribe })
  const columns = view?.columns.filter(column => filters.phase ? column.phase === filters.phase : column.phase !== 'history') ?? []
  const selected = columns.flatMap(column => column.items).find(item => item.id === card?.id) ?? card
  const readOnly = !writable || !reachable || !!view?.readOnly
  const drawerOpen = creating || !!selected
  const close = useCallback(() => {
    setCreating(false)
    setCard(null)
    const source = opener.current
    requestAnimationFrame(() => source?.focus())
  }, [])
  useEffect(() => {
    if (!drawerOpen) return
    const node = panel.current
    node?.focus({ preventScroll: true })
    const key = event => {
      if (event.key !== 'Escape' || event.defaultPrevented || !node?.contains(event.target)) return
      event.stopPropagation()
      close()
    }
    window.addEventListener('keydown', key)
    return () => window.removeEventListener('keydown', key)
  }, [close, drawerOpen])
  const open = next => {
    opener.current = document.activeElement
    setCreating(!next)
    setCard(next)
  }
  const chooseTab = next => {
    setTab(next)
    setPhase('')
    setCard(null)
    setCreating(false)
  }
  const create = async title => {
    if (await act({ op: 'create', title }, newId)) {
      setTab('all')
      setPhase('')
      close()
    }
  }

  return h(BoardShell, { embedded: true, 'data-drawer': drawerOpen || undefined },
    h('div', { className: 'wb-main', 'data-fill': true },
      h(BoardHeading, { tabs, counts: view?.counts, selected: tab,
        onSelect: chooseTab, onCreate: () => open(null), readOnly }),
      tab !== 'history' ? h('div', { className: 'wb-toolbar' },
        h('select', { className: 'wb-pill-select', value: phase, 'aria-label': t('Status'),
          onChange: event => { setCard(null); setCreating(false); setPhase(event.target.value) } },
        h('option', { value: '' }, t('All statuses')),
        ...phases.map(phase => h('option', { key: phase, value: phase }, t(phaseNames[phase]))))) : null,
      roster?.readOnly || view?.readOnly ? h('p', { className: 'wb-callout', role: 'status', 'data-tone': 'info' }, t('Read only')) : null,
      !view && !error ? h(BoardLoading) : null,
      view && columns.length > 0 && columns.every(column => !column.total)
        ? h(BoardEmpty, { fresh: tab === 'all' && !phase, readOnly, onCreate: () => open(null), onClear: () => chooseTab('all') }) : null,
      view ? h(BoardLists, {
        columns, layout: 'board', collapsed, readOnly: true, more,
        toggle: phase => setCollapsed(old => ({ ...old, [phase]: !old[phase] })),
        renderCard: card => h(WorkCard, { key: card.id, card, view, roster, catalog: view.catalog,
          selected: card.id === selected?.id, readOnly: true, onOpen: () => open(card) }),
      }) : null),
    drawerOpen ? h(BoardDrawer, {
      panel, id: selected?.id, onClose: close,
      meta: selected ? [
        h('span', { key: 'id', className: 'wb-card-id' }, selected.id),
        h('span', { key: 'source', className: 'wb-chip' }, t(sourceNames[selected.source] ?? selected.source ?? 'Unknown')),
      ] : h('span', { className: 'wb-card-id' }, t('Work item')),
    }, creating ? h(RemoteCreate, { busy, readOnly, error, onCreate: create, onClose: close })
      : h('div', { className: 'wb-detail-body' },
        h('div', { className: 'wb-detail-hero' },
          h('div', { className: 'wb-detail-state' },
            h(StatusPill, { phase: selected.phase, label: statusLabel(selected, view?.catalog) }),
            h(PriorityBadge, { priority: selected.priority }),
            h(OwnerMark, { target: selected, view, roster })),
          h('div', { className: 'wb-detail-titlerow' }, h('h2', null, selected.title))),
        h('h3', null, t('Discussion')),
        h(RemoteDiscussion, { key: selected.id, call, roster, id: selected.id, readOnly, subscribe: subscribeDiscussion }))) : null,
    error && !creating ? h('div', { className: 'wb-error', role: 'alert' }, h('span', null, hostText(error)),
      button('Refresh', refresh, { className: 'wb-btn' })) : null)
}
