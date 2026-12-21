import { parseWorkspaceHash, workspaceChatHash, workspaceHash } from '../../../src/team/workspace-routes.js'

const locationEvent = 'godbot:location'
const remotePrefix = workspaceHash + '/remote'
const phonePrefix = workspaceHash + '/phone'
const phonePattern = /^[a-f0-9]{64}$/
const peerPattern = /^d-[A-Za-z0-9_-]{22}$/
const panels = new Set(['workbenches', 'desktop', 'cluster', 'remote-session', 'inbox', 'transfer'])
const localPanels = new Set(['inbox', 'transfer'])
const clusterTabs = new Set(['workers', 'dispatch', 'jobs'])

export function parseWorkbenchLocation(href) {
  const url = new URL(href)
  const hash = url.hash || workspaceHash
  const isRemote = hash === remotePrefix || hash.startsWith(remotePrefix + '/')
  const localPhone = hash === phonePrefix || hash.startsWith(phonePrefix + '/')
  const prefix = isRemote ? remotePrefix : localPhone ? phonePrefix : ''
  const [key, ...path] = prefix ? hash.slice(prefix.length + 1).split('/') : []
  const nestedPhone = isRemote && path[0] === 'phone'
  const isPhone = localPhone || nestedPhone
  const workspace = nestedPhone ? path[1] : key
  const segments = nestedPhone ? path.slice(2) : path
  const panel = url.searchParams.get('panel')
  const cluster = url.searchParams.get('cluster')
  const clusterCard = url.searchParams.get('clusterCard')
  const device = url.searchParams.get('device')

  return {
    isRemote,
    peerId: isRemote && peerPattern.test(key) ? key : '',
    // An invalid phone link stays on the phone surface. Never interpret its
    // inner Bot or conversation ID against the desktop roster.
    ...(isPhone ? { isPhone, workspace: phonePattern.test(workspace) ? workspace : '' } : {}),
    hash: prefix ? workspaceHash + (segments.length ? '/' + segments.join('/') : '') : hash,
    panel: !isPhone && panels.has(panel) && (isRemote ? !localPanels.has(panel) : panel !== 'remote-session') ? panel : '',
    cluster: panel === 'cluster' && clusterTabs.has(cluster) ? cluster : 'workers',
    clusterCard: panel === 'cluster' && !isRemote && /^GB-[1-9]\d*$/.test(clusterCard ?? '') ? clusterCard : '',
    device: panel === 'desktop' && (device === 'local' || peerPattern.test(device ?? '')) ? device : '',
  }
}

export function remoteWorkbenchHash(peerId, hash = workspaceHash) {
  return remotePrefix + '/' + peerId + hash.slice(workspaceHash.length)
}

export function phoneWorkbenchHash(workspace, hash = workspaceHash, peerId) {
  const phone = phonePattern.test(workspace) ? phonePrefix + '/' + workspace + hash.slice(workspaceHash.length) : phonePrefix
  return peerId === undefined ? phone : remoteWorkbenchHash(peerId, phone)
}

export function phoneParentHash(route, state) {
  if (route.isRemote) {
    const parent = state?.godbotPhoneParent
    return remoteWorkbenchHash(route.peerId, parent?.peerId === route.peerId ? parent.hash : undefined)
  }
  const hash = state?.godbotLocalHash
  return typeof hash === 'string' && hash.startsWith('#') ? hash : workspaceHash
}

// A conversation ID follows its changing head. An explicit part URL stays on that part.
export function workbenchChatHash(chatId, conversationId) {
  const hash = workspaceChatHash(chatId)
  return conversationId ? `${hash}?${new URLSearchParams({ conversation: conversationId })}` : hash
}

export function parseWorkbenchChat(hash) {
  const { chat } = parseWorkspaceHash(hash)
  if (!chat || chat.partId) return chat
  const queryAt = hash.indexOf('?')
  const conversationId = queryAt < 0 ? null : new URLSearchParams(hash.slice(queryAt + 1)).get('conversation')
  return conversationId ? { ...chat, conversationId } : chat
}

export function workbenchConversationOf(bot, part) {
  return bot?.conversations?.find(row => row.head === part || row.parts?.includes(part))
}

export function workbenchChatTarget(entity, room, chat) {
  if (!entity) return null
  const activePartId = entity.sessionId || entity.id
  const pinned = chat?.partId
  const conversationId = chat?.conversationId
  const conversation = conversationId ? entity.conversations?.find(row => row.id === conversationId)
    : workbenchConversationOf(entity, pinned || activePartId)
  if ((conversationId && !conversation) || (pinned && pinned !== activePartId && !conversation && !room)) return null
  const sessionId = pinned || conversation?.head || activePartId
  const isArchivedPart = sessionId !== activePartId && !(conversation?.background && conversation.head === sessionId)
  return { sessionId, activePartId, isArchivedPart, conversationId: conversation?.id,
    threadHead: conversation?.head === sessionId ? sessionId : undefined }
}

function relative(url) {
  return url.pathname + url.search + url.hash
}

export function workbenchHref(href, { hash, panel, cluster, clusterCard, device }) {
  const url = new URL(href)
  if (hash !== undefined) url.hash = hash
  if (panel !== undefined) {
    if (panels.has(panel)) url.searchParams.set('panel', panel)
    else url.searchParams.delete('panel')
    if (panel !== 'cluster') {
      url.searchParams.delete('cluster')
      url.searchParams.delete('clusterCard')
    }
    if (panel !== 'desktop') url.searchParams.delete('device')
  }
  if (cluster !== undefined) {
    if (clusterTabs.has(cluster)) url.searchParams.set('cluster', cluster)
    else url.searchParams.delete('cluster')
  }
  if (clusterCard !== undefined) {
    if (/^GB-[1-9]\d*$/.test(clusterCard)) url.searchParams.set('clusterCard', clusterCard)
    else url.searchParams.delete('clusterCard')
  }
  if (device !== undefined) {
    if (device === 'local' || peerPattern.test(device)) url.searchParams.set('device', device)
    else url.searchParams.delete('device')
  }
  return relative(url)
}

export function readWorkbenchLocation() {
  return window.location.href
}

export function subscribeWorkbenchLocation(listener) {
  const events = ['hashchange', 'popstate', locationEvent]
  for (const event of events) window.addEventListener(event, listener)
  return () => {
    for (const event of events) window.removeEventListener(event, listener)
  }
}

export function navigateWorkbench(next, { replace = false, backToPanelParent = false } = {}, browser = window) {
  const current = relative(new URL(browser.location.href))
  const href = workbenchHref(browser.location.href, next)
  if (current === href) return

  const state = { ...browser.history.state }
  if (backToPanelParent && state.godbotPanelEntry?.from === href && state.godbotPanelEntry?.to === current) {
    browser.history.back()
    return
  }
  if (next.localHash !== undefined) state.godbotLocalHash = next.localHash
  if (next.phoneParent !== undefined) state.godbotPhoneParent = next.phoneParent
  if (next.panel && !replace) state.godbotPanelEntry = { from: current, to: href }
  else if (!replace || next.panel !== undefined) delete state.godbotPanelEntry
  else if (state.godbotPanelEntry?.to === current) state.godbotPanelEntry = { ...state.godbotPanelEntry, to: href }

  browser.history[replace ? 'replaceState' : 'pushState'](state, '', href)
  browser.dispatchEvent(new Event(locationEvent))
}
