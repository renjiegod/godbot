import { Fragment, createElement as h, useCallback, useEffect, useId, useLayoutEffect, useMemo, useRef, useState } from 'react'
import { GodbotModal } from './modal.js'
import { Icon } from './chat-ui.js'
import { m } from './machine-copy.js'
import { call as localTeam } from './team-ui/api.js'
import { writeClipboard } from '#godbot-client-primitives'
import { t } from './team-ui/i18n.js'
import { hasRelayAccountUI, RelayAccountPanel } from './relay-account.js'
import { createWorkbenchSyncReader, observeWorkbench, workbenchSyncCapability } from './workbench-sync.js'
import style from './remote-workbenches.css'

const button = (label, action, props) => h('button', { type: 'button', onClick: action, ...props }, label)
const choice = (id, name) => h('option', { key: id, value: id }, name || id)
const problem = error => error?.message || String(error)

async function request(body, signal, keepalive = false) {
  const res = await fetch('/api/godbot/rpc/workbench', {
    method: 'POST', credentials: 'same-origin', cache: 'no-store', signal, keepalive,
    headers: { 'content-type': 'application/json' }, body: JSON.stringify(body),
  })
  const reply = await res.json()
  if (!res.ok || !reply.ok) throw Object.assign(new Error(reply.error?.message || 'HTTP ' + res.status), { code: reply.error?.code })
  return reply.value
}

// A view owns its request and timer. Replacing the peer or conversation unmounts
// that view, so an old peer's late reply cannot appear under a new peer's name.
function useRemoteRead(read, revision, interval = 0) {
  const [result, setResult] = useState({ value: null, error: '' })
  useEffect(() => {
    if (!read) return
    const controller = new AbortController()
    let timer
    async function load() {
      try {
        const value = await read(controller.signal)
        if (!controller.signal.aborted) setResult({ value, error: '' })
      } catch (error) {
        if (!controller.signal.aborted) setResult(prev => ({ ...prev, error: problem(error) }))
      }
      if (!controller.signal.aborted && interval) timer = setTimeout(load, interval)
    }
    void load()
    return () => { controller.abort(); clearTimeout(timer) }
  }, [read, revision, interval])
  return result
}

function Status({ result }) {
  if (result.error) return h('p', { role: 'alert', className: 'gb-error' }, result.error)
  if (result.value == null) return h('p', { role: 'status' }, t('Connecting…'))
  return null
}

function WriteForm({ label, submit, disabled, single = false }) {
  const [text, setText] = useState('')
  const [busy, setBusy] = useState(false)
  const [error, setError] = useState('')
  const attempt = useRef(null)
  const writing = useRef(false)
  const onSubmit = async e => {
    e.preventDefault()
    if (writing.current || !text.trim() || disabled) return
    const value = text.trim()
    if (attempt.current?.value !== value) attempt.current = { value, id: crypto.randomUUID() }
    writing.current = true
    setBusy(true)
    setError('')
    try {
      await submit(value, attempt.current.id)
      attempt.current = null
      setText('')
    } catch (error) { setError(problem(error)) }
    finally { writing.current = false; setBusy(false) }
  }
  return h('form', { className: 'gb-wb-form', onSubmit },
    h('label', null, label, h(single ? 'input' : 'textarea', {
      value: text, disabled: busy || disabled, onChange: e => setText(e.target.value),
    })),
    h('button', { type: 'submit', disabled: busy || disabled || !text.trim() }, label),
    error && h('p', { role: 'alert', className: 'gb-error' }, error))
}

function Chat({ remote, entity, room, part, writable, revision }) {
  const [refresh, setRefresh] = useState(0)
  const [cursor, setCursor] = useState(null)
  const read = useCallback(signal => remote(room ? 'room-chat' : 'chat',
    room ? { roomId: entity.id, cursor } : { botId: entity.id, partId: part, cursor }, signal), [remote, room, entity.id, part, cursor])
  const result = useRemoteRead(read, revision + refresh, 4000)
  const items = (result.value?.items || []).filter(item => typeof item.text === 'string' && item.text)
  const canSend = room || part === entity.sessionId || entity.conversations?.some(c => c.head === part && c.background)
  return h('section', { className: 'gb-wb-chat-content' },
    h(Status, { result }),
    result.value && (items.length ? h('ol', { className: 'gb-wb-messages' }, items.map((item, index) =>
      h('li', { key: item.timelineId || index, 'data-user': item.kind === 'user' || undefined },
        h('strong', null, item.kind === 'user' ? t('You') : (item.name || entity.name)), h('p', null, item.text)))) :
      h('p', { className: 'gb-wb-chat-empty' }, t('No messages yet.'))),
    h('div', { className: 'gb-wb-nav' },
      result.value?.cursor && button(t('Older messages'), () => setCursor(result.value.cursor)),
      cursor && button(t('Latest messages'), () => setCursor(null))),
    !cursor && canSend && h(WriteForm, { label: t('Send message'), disabled: !writable || !result.value || !!result.error, submit: async (text, requestId) => {
      await remote('send', { sessionId: room ? entity.sessionId || entity.id : part, text, requestId })
      setRefresh(n => n + 1)
    } }))
}

function Conversations({ remote, state, writable, revision }) {
  const [selected, setSelected] = useState('')
  const [session, setSession] = useState('')
  const roster = [
    ...(state.bots || []).map(bot => ({ key: 'bot/' + bot.id, entity: bot })),
    ...(state.rooms || []).map(group => ({ key: 'room/' + group.id, entity: group, room: true })),
  ]
  const current = roster.find(item => item.key === selected) ||
    roster.find(item => item.entity.id === state.mainBotId) || roster[0]
  if (!current) return h('p', null, t('No Bots or group chats in this workbench.'))
  const { entity, room } = current
  const conversations = entity.conversations || []
  const part = conversations.some(c => c.head === session) ? session : entity.sessionId
  const choose = key => { setSelected(key); setSession('') }
  const parts = !room && conversations.length > 0 && h('label', null, t('Conversation'), h('select', {
    value: part, onChange: e => setSession(e.target.value),
  }, conversations.map(c => choice(c.head, state.partTitles?.[c.head] || (c.current ? t('Current conversation') : c.head)))))
  const chat = h(Chat, { key: current.key + '/' + part, remote, entity, room, part, writable, revision })
  return h('section', null,
    h('label', null, t('Bot or group chat'), h('select', {
      value: current.key, onChange: e => choose(e.target.value),
    }, roster.map(item => choice(item.key, item.entity.name)))),
    parts, chat)
}

function Discussion({ remote, id, writable, revision }) {
  const [refresh, setRefresh] = useState(0)
  const read = useCallback(signal => remote('board-discussion', { id }, signal), [remote, id])
  const result = useRemoteRead(read, revision + refresh, 6000)
  return h('section', null, h('h4', null, id), h(Status, { result }),
    result.value?.entries?.map(entry => h('p', { key: entry.id }, entry.body)),
    h(WriteForm, { label: t('Post comment'), disabled: !writable || !result.value || !!result.error,
      submit: async (body, requestId) => {
        await remote('board-comment', { op: 'post', id, body, requestId }); setRefresh(n => n + 1)
      } }))
}

const phaseTitles = { todo: 'To do', doing: 'In progress', attention: 'Needs attention', review: 'In review', done: 'Done', history: 'History' }

function Board({ remote, writable, revision }) {
  const [refresh, setRefresh] = useState(0)
  const [item, setItem] = useState('')
  const [phase, setPhase] = useState('')
  const [after, setAfter] = useState(null)
  const read = useCallback(signal => remote('board-view', { limit: 30, phase, after }, signal), [remote, phase, after])
  const result = useRemoteRead(read, revision + refresh, 6000)
  const columns = result.value?.columns || []
  return h('section', null, h(Status, { result }),
    result.value && h(WriteForm, { label: t('Create work item'), single: true, disabled: !writable || !!result.error,
      submit: async (title, requestId) => {
        await remote('board-action', { op: 'create', title, requestId })
        setRefresh(n => n + 1)
      } }),
    h('label', null, t('Status'), h('select', { value: phase, onChange: e => {
      setPhase(e.target.value); setAfter(null); setItem('')
    } }, choice('', t('All')), ...['todo','doing','attention','review','done','history'].map(value => choice(value, t(phaseTitles[value]))))),
    after && button(t('First page'), () => setAfter(null)),
    columns.map(col => col.items?.length > 0 && h('section', { key: col.phase }, h('h4', null, t(phaseTitles[col.phase] || col.phase)),
      h('ul', { className: 'gb-wb-cards' }, col.items.map(card => h('li', { key: card.id },
        button(card.id + ' · ' + card.title, () => setItem(card.id), { 'aria-pressed': item === card.id })))),
      col.next && button(t('Next page'), () => { setPhase(col.phase); setAfter({ [col.phase]: col.next }); setItem('') }))),
    result.value && columns.every(col => !col.items?.length) && h('p', null, t('No work items yet.')),
    item && h(Discussion, { key: item, remote, id: item, writable, revision }))
}

export function useRemoteWorkbench(peerId, liveStatus = false) {
  const [revision, setRevision] = useState(0)
  const call = useCallback((endpoint, payload, signal) =>
    request({ action: 'call', id: peerId, endpoint, payload }, signal), [peerId])
  const read = useCallback(signal => call('state', {}, signal), [call])
  const legacy = useRemoteRead(liveStatus ? null : read, revision, 10000)
  const [live, setLive] = useState({ value: null, error: '' })
  const observer = useRef(null)
  const reader = useMemo(() => createWorkbenchSyncReader({
    supported: value => value?.capabilities?.includes(workbenchSyncCapability) === true,
  }), [call])
  const refresh = useCallback(() => {
    setRevision(value => value + 1)
    observer.current?.refresh()
  }, [])
  useEffect(() => {
    if (!liveStatus) return undefined
    const readState = (sync, signal) => call('state', {
      liveStatus: true, display: true, controls: true, ...(sync ? { sync } : {}),
    }, signal)
    const loop = observeWorkbench(async (signal, wait) => {
      try {
        const value = await reader.read(readState, { signal, wait })
        if (!signal.aborted) setLive(prev => prev.value === value && !prev.error ? prev : { value, error: '' })
      } catch (error) {
        if (!signal.aborted) setLive(prev => ({ ...prev, error: problem(error) }))
      }
    }, () => reader.delay(2000), reconnect => {
      if (reconnect) reader.reset()
      setRevision(value => value + 1)
    })
    observer.current = loop
    return () => {
      loop.close()
      observer.current = null
    }
  }, [call, reader, liveStatus])
  return { call, result: liveStatus ? live : legacy, revision, refresh }
}

export function WorkbenchChoices({ peers }) {
  return peers.map(peer => {
    const duplicate = peer.name && peers.some(other => other.id !== peer.id && other.name === peer.name)
    return choice(peer.id, duplicate ? `${peer.name} · ${(peer.fingerprint || peer.id).slice(-6)}` : peer.name)
  })
}

function Target({ peer, peers, tab, setTab, manage, local, opening, open, error, launchSessions }) {
  const { call: remote, result, revision, refresh } = useRemoteWorkbench(peer.id)
  const heading = useRef(null)
  const writable = !!result.value && !result.error && !result.value.readOnly && !opening
  const name = peer.name || peer.id
  useEffect(() => { heading.current?.focus() }, [])
  const conversation = result.value && h(Conversations, { remote, state: result.value, writable, revision })
  const board = result.value && h(Board, { remote, writable, revision })
  return h('section', { className: 'gb-wb-target' },
    h('header', { className: 'gb-wb-active' },
      h('div', { className: 'gb-wb-identity' },
        h('span', { className: 'gb-wb-device-icon' }, h(Icon, { name: 'monitor', size: 20 })),
        h('div', null, h('span', { className: 'gb-wb-muted' }, t('Remote workbench')),
          h('h3', { ref: heading, tabIndex: -1 }, name),
          h('code', null, peer.fingerprint))),
      h('p', { role: 'status', className: 'gb-wb-connection', 'data-state': result.error ? 'error' : result.value ? 'connected' : 'pending' },
        t(result.error ? 'Connection unavailable' : result.value ? 'Connected' : 'Connecting…'))),
    h('div', { className: 'gb-wb-switch' },
      peers.length > 1 && h('label', null, t('Switch workbench'), h('select', {
        value: peer.id, disabled: !!opening, onChange: e => open(e.target.value),
      }, h(WorkbenchChoices, { peers }))),
      h('div', { className: 'gb-wb-nav' },
        launchSessions && button(h(Fragment, null, h(Icon, { name: 'terminal', size: 16 }), m('Terminal & desktop')), launchSessions, { disabled: !!opening }),
        button(t('Manage access'), manage),
        button(h(Fragment, null, h(Icon, { name: 'back', size: 16 }), m('This device')), local))),
    opening && h('p', { role: 'status' }, t('Connecting to {name}…', { name: opening.name || opening.id })),
    error && h('p', { role: 'alert', className: 'gb-wb-notice' }, error),
    result.error && h('p', { role: 'alert', className: 'gb-wb-notice' }, result.error),
    result.value?.readOnly && h('p', { role: 'status' }, String(result.value.readOnly)),
    h('div', { className: 'gb-wb-target-body' },
      h('nav', { className: 'gb-wb-nav gb-wb-tabs', 'aria-label': t('Remote workbench') },
        button(t('Conversations'), () => setTab('team'), { 'aria-pressed': tab === 'team' }),
        button(t('Work board'), () => setTab('board'), { 'aria-pressed': tab === 'board' }),
        button(t('Refresh'), refresh, { className: 'gb-wb-refresh' })),
      tab === 'team' ? conversation : board))
}

function WorkbenchPeers({ peers, opening, open, refreshPeers, activePeer, close, disabled, accountUI, forget, confirmForget }) {
  return h(Fragment, null,
    (peers.error || peers.value == null) && h('div', { className: 'gb-wb-peers-status' },
      h(Status, { result: peers }),
      peers.error && button(t('Refresh'), refreshPeers, { className: 'gb-wb-btn-xs' })),
    peers.value?.length === 0 && h('div', { className: 'gb-wb-empty-wrap' },
      h('span', { className: 'gb-wb-device-icon' }, h(Icon, { name: 'monitor', size: 18 })),
      h('p', { className: 'gb-wb-empty' },
        m(accountUI ? 'Workbenches on the same relay account appear here.' : 'No paired workbenches yet.'))),
    peers.value?.length > 0 && h('ul', { className: 'gb-wb-peer-list' }, peers.value.map(peer => {
      const name = peer.name || peer.id
      const current = peer.id === activePeer?.id
      const online = peer.account ? !!peer.online : true
      const actionable = current || online
      return h('li', { key: peer.id, 'aria-current': current || undefined },
        h('div', { className: 'gb-wb-peer-row' },
          h('div', { className: 'gb-wb-identity' },
            h('span', { className: 'gb-wb-device-icon', 'data-online': actionable || undefined },
              h(Icon, { name: 'monitor', size: 18 })),
            h('div', { className: 'gb-wb-peer-meta' },
              h('strong', { title: name }, name),
              peer.account
                ? h('span', { className: 'gb-wb-muted gb-wb-availability', 'data-online': !!peer.online },
                  t(peer.online ? 'On your account · online' : 'On your account · offline'))
                : h('code', null, peer.fingerprint))),
          h('div', { className: 'gb-wb-nav' },
            button(t(opening?.id === peer.id ? 'Connecting…' : current ? 'Return to workbench' : 'Open workbench'), current ? close : () => open(peer.id), {
              className: actionable ? 'gb-wb-peer-open gb-wb-primary gb-wb-btn-sm' : 'gb-wb-peer-open gb-wb-btn-sm',
              disabled: disabled || !current && peer.account && !peer.online,
              'aria-label': current ? undefined : t('Open workbench: {name}', { name }),
            }),
            !peer.account && button(t('Forget'), () => forget(peer), {
              className: 'gb-wb-subtle gb-wb-btn-xs',
              disabled,
              'aria-label': t('Forget {name}', { name }),
            }))),
        confirmForget(peer))
    })))
}

function Pairing({ peers, opening, open, connectionError, refreshPeers, paired, close, launchDesktop, launchCluster, localSessions, activePeer, goLocal }) {
  const savedHeading = useId()
  const localHeading = useId()
  const [refresh, setRefresh] = useState(0)
  const [offer, setOffer] = useState('')
  const [review, setReview] = useState(null)
  const [invitation, setInvitation] = useState(null)
  const [busy, setBusy] = useState(false)
  const [error, setError] = useState('')
  const [copied, setCopied] = useState(false)
  const phone = useCallback(async signal => (await localTeam('state', { avatars: 'ref' }, signal)).phone, [])
  const inbound = useRemoteRead(phone, refresh)
  const [confirm, setConfirm] = useState(null)
  const busyRef = useRef(false)
  const run = async action => {
    if (busyRef.current) return
    busyRef.current = true
    setError(''); setBusy(true)
    try { await action() } catch (error) { setError(problem(error)) }
    finally { busyRef.current = false; setBusy(false) }
  }
  useEffect(() => {
    if (!invitation) return
    const timer = setTimeout(() => setInvitation(null), Math.max(0, invitation.expiresAt - Date.now()))
    return () => clearTimeout(timer)
  }, [invitation])
  const disabled = busy || !!opening
  const confirmation = peer => confirm?.peer.id === peer.id && h('div', { className: 'gb-wb-confirm' },
    h('p', null, t(confirm.management
      ? peer.botManagement ? 'Stop {name} from managing Bots?' : 'Allow {name} to manage Bots, including folders, permissions, memory and deletion?'
      : confirm.incoming ? 'Revoke access for {name}?' : 'Forget {name}?', { name: peer.name || peer.id })),
    confirm.management && h('code', null, peer.id),
    h('div', { className: 'gb-wb-nav' }, button(t('Cancel'), () => setConfirm(null), { className: 'gb-wb-btn-xs', disabled }),
      button(t('Confirm'), () => run(async () => {
        if (confirm.management) {
          await localTeam('phone-workbench-management', { id: peer.id, pairedAt: confirm.peer.pairedAt, allow: !confirm.peer.botManagement })
          setRefresh(n => n + 1)
        } else if (confirm.incoming) {
          await localTeam('phone-remove', { id: peer.id })
          setRefresh(n => n + 1)
        } else {
          await request({ action: 'forget', id: peer.id })
          refreshPeers()
        }
        setConfirm(null)
      }), { className: 'gb-wb-destructive gb-wb-btn-xs', disabled })))
  const submitOffer = e => {
    e.preventDefault()
    if (disabled || !offer.trim()) return
    void run(async () => {
      if (review) paired(await request({ action: 'pair', offer }))
      else setReview(await request({ action: 'inspect', offer }))
    })
  }
  const incoming = inbound.value?.phones?.filter(peer => peer.scope === 'workbench') || []
  const accountUI = hasRelayAccountUI()
  const accountPeers = accountUI ? { ...peers, value: peers.value?.filter(peer => peer.account) } : peers
  const invitedPeers = accountUI ? peers.value?.filter(peer => !peer.account) : []
  const peerList = {
    opening, open, refreshPeers, activePeer, close, disabled,
    forget: peer => setConfirm({ peer, incoming: false }),
    confirmForget: peer => !confirm?.incoming && confirmation(peer),
  }
  const showInboundAccess = !accountUI || incoming.length > 0
  const showLocalSection = Boolean(localSessions || showInboundAccess || activePeer)

  return h(Fragment, null,
    (error || connectionError) && h('p', { role: 'alert', className: 'gb-wb-notice' }, error || connectionError),
    h('div', { className: 'gb-wb-home' },
      h('div', { className: 'gb-wb-col-main' },
        h('section', { className: 'gb-wb-saved gb-wb-section', 'aria-labelledby': savedHeading },
          h('div', { className: 'gb-wb-sec-head' },
            h('h3', { id: savedHeading }, accountUI ? m('Workbenches') : t('Paired workbenches')),
            accountPeers.value?.length > 0 && h('span', { className: 'gb-wb-count', 'aria-hidden': true }, accountPeers.value.length)),
          h('div', { className: 'gb-wb-card' },
            h(WorkbenchPeers, { ...peerList, peers: accountPeers, accountUI })),
          invitedPeers?.length > 0 && h('details', { className: 'gb-wb-disclosure' },
            h('summary', null, h('span', null, m('Workbenches added by invitation'))),
            h('div', { className: 'gb-wb-access gb-wb-invited-wrap' },
              h(WorkbenchPeers, { ...peerList, peers: { value: invitedPeers } }))),
          !accountUI && h('details', { className: 'gb-wb-disclosure gb-wb-pair' },
            h('summary', null, h(Icon, { name: 'add', size: 16 }), t('Pair another workbench')),
            h('form', { onSubmit: submitOffer },
              h('label', null, t('Workbench invitation'), h('input', { type: 'password', autoComplete: 'off', spellCheck: false,
                value: offer, disabled, onChange: e => { setOffer(e.target.value); setReview(null) } })),
              review && h('div', { className: 'gb-wb-review' },
                h('p', null, t('Compare this fingerprint in the remote workbench.')),
                h('strong', null, review.name || review.id), h('code', null, review.fingerprint)),
              h('button', { type: 'submit', className: 'gb-wb-primary gb-wb-btn-sm', disabled: disabled || !offer.trim() },
                t(review ? 'Confirm pairing' : 'Check invitation'))))),
        accountUI && h(RelayAccountPanel, { initialServer: inbound.value?.server, onChanged: refreshPeers })),
      h('aside', { className: 'gb-wb-actions', 'aria-labelledby': localHeading },
        showLocalSection && h('div', { className: 'gb-wb-section' },
          h('div', { className: 'gb-wb-sec-head' },
            h('h3', { id: localHeading }, m('This device')),
            activePeer && button(t('Return to workbench'), goLocal || close, { className: 'gb-wb-btn-xs', disabled })),
          (localSessions || showInboundAccess) && h('div', { className: 'gb-wb-card' },
            localSessions,
            showInboundAccess && h('details', { className: localSessions ? 'gb-wb-disclosure gb-wb-card-disclosure' : 'gb-wb-disclosure gb-wb-card-disclosure gb-wb-card-disclosure-only' },
              h('summary', null, h(Icon, { name: 'sliders', size: 15 }),
                h('span', null, m(accountUI ? 'Access granted by invitation' : 'Access to this workbench'))),
              h('div', { className: 'gb-wb-access' }, h(Status, { result: inbound }),
                h('p', { className: 'gb-wb-muted' }, t('Paired workbenches can read conversations, send messages, and create or comment on work items.')),
                !accountUI && inbound.value && (inbound.value.on ? button(t('Create workbench invitation'), () => run(async () => {
                  const result = await localTeam('phone-pair', { scope: 'workbench' })
                  setCopied(false); setInvitation(result.pairing)
                }), { className: 'gb-wb-btn-sm', disabled }) : button(t('Enable team link'), () => run(async () => {
                  await localTeam('phone-set', { on: true }); setRefresh(n => n + 1)
                }), { className: 'gb-wb-btn-sm', disabled })),
                invitation && h('div', { className: 'gb-wb-review' },
                  h('label', null, t('One-time invitation'), h('input', {
                    type: 'password', value: invitation.uri, readOnly: true, autoComplete: 'off', onFocus: e => e.target.select(),
                  })), h('code', null, invitation.fingerprint),
                  button(copied ? t('Copied') : t('Copy'), () => run(async () => {
                    if (!await writeClipboard(invitation.uri)) throw new Error(t('Could not copy the invitation. Select and copy the field instead.'))
                    setCopied(true)
                  }), { className: 'gb-wb-btn-xs', disabled })),
                incoming.length > 0 && h('ul', { className: 'gb-wb-incoming-list' }, incoming.map(peer => h('li', { key: peer.id },
                  h('div', { className: 'gb-wb-peer-row' }, h('strong', null, peer.name || peer.id),
                    button(t('Revoke access'), () => setConfirm({ peer, incoming: true }), { className: 'gb-wb-btn-xs', disabled })),
                  typeof peer.botManagement === 'boolean' && button(t(peer.botManagement ? 'Revoke Bot management' : 'Allow Bot management'),
                    () => setConfirm({ peer, incoming: true, management: true }), { className: 'gb-wb-btn-xs', disabled }),
                  confirm?.incoming && confirmation(peer)))))))),
        (launchDesktop || launchCluster) && h('div', { className: 'gb-wb-section' },
          h('div', { className: 'gb-wb-sec-head' },
            h('h3', { id: showLocalSection ? undefined : localHeading }, m('More connections'))),
          h('div', { className: 'gb-wb-card gb-wb-tools' },
            launchDesktop && button(
              h(Fragment, null,
                h('span', { className: 'gb-wb-device-icon gb-wb-tool-icon' }, h(Icon, { name: 'terminal', size: 16 })),
                h('span', { className: 'gb-wb-tool-copy' },
                  h('strong', null, m('Standalone devices')),
                  h('span', { className: 'gb-wb-tool-desc' }, m('Connect to standalone Computer Host desktops and terminals'))),
                h('span', { className: 'gb-wb-tool-chevron' }, h(Icon, { name: 'right', size: 15 }))),
              launchDesktop,
              { className: 'gb-wb-tool-row', 'aria-label': m('Standalone devices'), disabled },
            ),
            launchCluster && button(
              h(Fragment, null,
                h('span', { className: 'gb-wb-device-icon gb-wb-tool-icon' }, h(Icon, { name: 'board', size: 16 })),
                h('span', { className: 'gb-wb-tool-copy' },
                  h('strong', null, m('Worker cluster')),
                  h('span', { className: 'gb-wb-tool-desc' }, m('Manage remote worker nodes and dispatch board tasks'))),
                h('span', { className: 'gb-wb-tool-chevron' }, h(Icon, { name: 'right', size: 15 }))),
              launchCluster,
              { className: 'gb-wb-tool-row', 'aria-label': m('Worker cluster'), disabled },
            ))))))
}

export function useWorkbenchSelection(listEnabled = true, route) {
  const [peer, setPeer] = useState(null)
  const [refresh, setRefresh] = useState(0)
  const [reconnect, setReconnect] = useState(0)
  const [opening, setOpening] = useState(null)
  const [error, setError] = useState('')
  const [restoreError, setRestoreError] = useState('')
  const pending = useRef(null)
  const restoring = useRef(null)
  const routed = !!route
  const requestedId = route?.peerId
  const location = route?.location
  const list = useCallback(signal => request({ action: 'list' }, signal), [])
  const currentPeer = !routed || peer?.id === requestedId ? peer : null
  const activeId = currentPeer?.id
  const callMachine = useCallback((method, payload, viewId, signal) =>
    request({ action: 'machine', id: activeId, method, payload, viewId }, signal, method === 'session.close'), [activeId])
  const peers = useRemoteRead(listEnabled || currentPeer || requestedId ? list : null, refresh, hasRelayAccountUI() ? 8000 : 0)
  useLayoutEffect(() => () => pending.current?.abort(), [])
  const refreshPeers = () => setRefresh(n => n + 1)
  const cancelOpening = useCallback(() => {
    pending.current?.abort()
    pending.current = null
    setOpening(null)
    setError('')
  }, [])
  const clear = () => {
    cancelOpening()
    setPeer(null)
    refreshPeers()
  }
  const open = async id => {
    const selected = peers.value?.find(item => item.id === id)
    if (!selected || id === activeId || pending.current) return
    const controller = new AbortController()
    const isCurrent = () => !controller.signal.aborted && (!routed || window.location.href === location)
    pending.current = controller
    setError('')
    setOpening(selected)
    try {
      const target = await request({ action: 'open', id }, controller.signal)
      if (isCurrent()) {
        restoring.current?.abort()
        setPeer(target)
        route?.onSelected(target)
        return target
      }
    } catch (error) {
      if (isCurrent()) setError(problem(error))
    } finally {
      if (pending.current === controller) {
        pending.current = null
        setOpening(null)
      }
    }
  }
  // Restoring the addressed workbench and trying a different one in the picker
  // can overlap. Only a successful switch supersedes the addressed workbench.
  useLayoutEffect(() => {
    if (!routed) return
    setRestoreError('')
    if (!requestedId) {
      setPeer(null)
      return
    }
    if (requestedId === peer?.id) return
    const controller = new AbortController()
    restoring.current = controller
    void request({ action: 'open', id: requestedId }, controller.signal).then(
      target => { if (!controller.signal.aborted) setPeer(target) },
      error => { if (!controller.signal.aborted) setRestoreError(problem(error)) },
    )
    return () => {
      controller.abort()
      restoring.current = null
    }
  }, [routed, requestedId, peer?.id, reconnect])
  useLayoutEffect(() => {
    if (routed) cancelOpening()
  }, [routed, location, cancelOpening])
  const paired = target => {
    if (routed && window.location.href !== location) return
    cancelOpening()
    restoring.current?.abort()
    setPeer(target)
    route?.onSelected(target)
    refreshPeers()
  }
  const choices = [...(peers.value || [])]
  if (currentPeer && !choices.some(item => item.id === activeId)) choices.push(currentPeer)
  const selectedPeer = currentPeer && choices.find(item => item.id === activeId)

  return { selectedPeer, choices, peers, opening, error, restoreError, open, paired, cancelOpening, clear, refreshPeers, callMachine,
    retry: () => setReconnect(value => value + 1) }
}

export function WorkbenchPicker({ selection, close, onSelected, ...props }) {
  const { peers, opening, open, error, refreshPeers, paired, selectedPeer } = selection
  const mounted = useRef(false)
  useEffect(() => {
    mounted.current = true
    return () => { mounted.current = false }
  }, [])
  return h(GodbotModal, { title: m('Remote Access'), close, closeLabel: t('Close'), wide: true },
    h('style', null, style), h('div', { className: 'gb-workbenches' },
      h(Pairing, {
        ...props, peers, opening, connectionError: error, refreshPeers, close,
        activePeer: selectedPeer,
        open: async id => { if (await open(id)) onSelected?.() },
        paired: target => {
          if (!mounted.current) return
          paired(target)
          onSelected?.()
        },
      })))
}

export function RemoteWorkbenches({ close, launchDesktop, launchCluster, renderSessions, localSessions }) {
  const selection = useWorkbenchSelection()
  const [sessions, showSessions] = useState(false)
  const [tab, setTab] = useState('team')
  const { selectedPeer, choices, opening, error, open, clear, callMachine } = selection
  if (sessions && selectedPeer && renderSessions)
    return renderSessions({ workbench: selectedPeer, callWorkbench: callMachine, close, back: () => showSessions(false) })
  if (!selectedPeer)
    return h(WorkbenchPicker, { selection, close, launchDesktop, launchCluster, localSessions })
  return h(GodbotModal, { title: m('Remote Workbench'), close, closeLabel: t('Close'), wide: true },
    h('style', null, style), h('div', { className: 'gb-workbenches' },
      h(Target, { key: selectedPeer.id, peer: selectedPeer, peers: choices, tab, setTab, manage: clear, local: close, opening, open, error,
        launchSessions: renderSessions && (() => showSessions(true)) })))
}
