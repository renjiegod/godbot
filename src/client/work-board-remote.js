import { createElement as h, useCallback, useEffect, useLayoutEffect, useRef, useState } from 'react'
import { phaseNames, sourceNames, useWorkBoard } from '../shared/work-board.js'
import { useWorkBoardDiscussion } from '../shared/work-board-discussion.js'
import { hostText, t } from './team-ui/i18n.js'
import { CommentTextarea, DiscussionComment } from './work-board-discussion.js'
import { BoardDrawer, BoardEmpty, BoardHeading, BoardLoading, BoardShell } from './work-board-frame.js'
import { BoardLists, WorkCard } from './work-board-lists.js'
import { OwnerMark, PriorityBadge, StatusPill, statusLabel } from './work-board-ui.js'
import { readRemoteBoardCard } from './remote-board-routes.js'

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
export function RemoteWorkBoard({ call, writable, revision, roster, id, phase, filters: scope, onNavigate: navigate }) {
  const onNavigate = useCallback(next => navigate({ ...next, filters: scope }), [navigate, scope])
  const filterName = roster.byId?.[scope?.owner]?.name ?? roster.sections?.find(item => item.id === scope?.section)?.name
  const tab = phase === 'history' ? 'history' : 'all'
  const [collapsed, setCollapsed] = useState({})
  const [lookup, setLookup] = useState(null)
  const [creationPhase, setCreationPhase] = useState(null)
  const creating = !id && creationPhase === phase
  const panel = useRef(null)
  const opener = useRef(null)
  const creation = useRef(null)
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
  const filters = { ...scope, phase }
  const { view, error, busy, reachable, refresh, more, act } = useWorkBoard({ call, filters, subscribe })
  const columns = view?.columns.filter(column => filters.phase ? column.phase === filters.phase : column.phase !== 'history') ?? []
  const listedCard = id && columns.flatMap(column => column.items).find(item => item.id === id)
  const listed = !!listedCard
  const details = lookup?.id === id ? lookup : null
  const selected = listedCard || details?.card
  useEffect(() => {
    setCreationPhase(current => !id && current === phase ? current : null)
  }, [id, phase])
  useLayoutEffect(() => {
    if (!creating) return
    creation.current = {}
    return () => { creation.current = null }
  }, [creating, phase])
  useEffect(() => {
    if (!id || listed) return
    const controller = new AbortController()
    readRemoteBoardCard(call, id, controller.signal).then(card => {
      if (!controller.signal.aborted) setLookup({ id, card })
    }, cause => {
      if (!controller.signal.aborted) setLookup({ id, error: cause.message || String(cause) })
    })
    return () => controller.abort()
  }, [call, id, listed, revision, view?.revision])
  const readOnly = !writable || !reachable || !!view?.readOnly
  const drawerOpen = creating || !!id
  const close = useCallback(() => {
    setCreationPhase(null)
    if (id) onNavigate({ phase })
    const source = opener.current
    requestAnimationFrame(() => source?.focus())
  }, [id, onNavigate, phase])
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
    setCreationPhase(next ? null : phase)
    if (next) onNavigate({ id: next.id, phase })
    else if (id) onNavigate({ phase })
  }
  const choosePhase = next => {
    setCreationPhase(null)
    onNavigate({ phase: next })
  }
  const create = async title => {
    const editor = creation.current
    if (editor && await act({ op: 'create', title }, newId) && editor === creation.current) {
      onNavigate({})
      close()
    }
  }

  return h(BoardShell, { embedded: true, 'data-drawer': drawerOpen || undefined },
    h('div', { className: 'wb-main', 'data-fill': true },
      h(BoardHeading, { tabs, counts: view?.counts, selected: tab,
        onSelect: next => choosePhase(next === 'history' ? 'history' : ''), onCreate: () => open(null), readOnly }),
      tab !== 'history' ? h('div', { className: 'wb-toolbar' },
        h('select', { className: 'wb-pill-select', value: phase, 'aria-label': t('Status'),
          onChange: event => choosePhase(event.target.value) },
        h('option', { value: '' }, t('All statuses')),
        ...phases.map(phase => h('option', { key: phase, value: phase }, t(phaseNames[phase]))))) : null,
      scope && h('div', { className: 'wb-toolbar' },
        h('span', null, filterName || scope.owner || scope.section),
        button('Clear filters', () => navigate({ phase }), { className: 'wb-btn' })),
      roster?.readOnly || view?.readOnly ? h('p', { className: 'wb-callout', role: 'status', 'data-tone': 'info' }, t('Read only')) : null,
      !columns.length && !error ? h(BoardLoading) : null,
      view && columns.length > 0 && columns.every(column => !column.total)
        ? h(BoardEmpty, { fresh: tab === 'all' && !phase && !scope, readOnly, onCreate: () => open(null), onClear: () => navigate({}) }) : null,
      view ? h(BoardLists, {
        columns, layout: 'board', collapsed, readOnly: true, more,
        toggle: phase => setCollapsed(old => ({ ...old, [phase]: !old[phase] })),
        renderCard: card => h(WorkCard, { key: card.id, card, view, roster, catalog: view.catalog,
          selected: card.id === id, readOnly: true, onOpen: () => open(card) }),
      }) : null),
    drawerOpen ? h(BoardDrawer, {
      panel, id, onClose: close,
      meta: selected ? [
        h('span', { key: 'id', className: 'wb-card-id' }, selected.id),
        h('span', { key: 'source', className: 'wb-chip' }, t(sourceNames[selected.source] ?? selected.source ?? 'Unknown')),
      ] : h('span', { className: 'wb-card-id' }, t('Work item')),
    }, creating && !id ? h(RemoteCreate, { busy, readOnly, error, onCreate: create, onClose: close })
      : selected ? h('div', { className: 'wb-detail-body' },
        h('div', { className: 'wb-detail-hero' },
          h('div', { className: 'wb-detail-state' },
            h(StatusPill, { phase: selected.phase, label: statusLabel(selected, view?.catalog) }),
            h(PriorityBadge, { priority: selected.priority }),
            h(OwnerMark, { target: selected, view, roster })),
          h('div', { className: 'wb-detail-titlerow' }, h('h2', null, selected.title))),
        h('h3', null, t('Discussion')),
        h(RemoteDiscussion, { key: selected.id, call, roster, id: selected.id, readOnly, subscribe: subscribeDiscussion }))
        : details ? h('p', { className: 'wb-detail-body', role: 'alert' },
          details.error ? hostText(details.error) : t('This work item was not found or is not accessible.'))
          : h(BoardLoading)) : null,
    error && !creating ? h('div', { className: 'wb-error', role: 'alert' }, h('span', null, hostText(error)),
      button('Refresh', refresh, { className: 'wb-btn' })) : null)
}
