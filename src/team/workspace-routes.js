export const workspaceHash = '#/godbot'
export const workBoardHash = '#/godbot/work'
const workBoardPath = /^#\/godbot\/work(?:\/(?:GB-[1-9]\d*(?:\/comment\/[a-f0-9-]{36})?|view\/[a-f0-9-]{36}|task\/[^/]+))?$/
export const isWorkBoardHash = hash => typeof hash === 'string' && workBoardPath.test(hash.split('?')[0])
export const managementHash = '#/godbot/teams'
export const legacyAgentsHash = '#/godbot/agents'
export const providerSettingsHash = '#/godbot/settings/local-agents'
export const sandboxSettingsHash = '#/godbot/settings/sandboxes'

// Both the initial document and the client router recognize these deep links.
export const workspaceHashes = [workspaceHash, managementHash, legacyAgentsHash, providerSettingsHash, sandboxSettingsHash]

const settingsFocus = {
  automation: ['scope', 'kind', 'id', 'item', 'tab', 'history'],
  'local-agents': ['section', 'route'],
  sandboxes: ['instance'],
  tasks: ['workflowId', 'workflowRunId'],
}
const workTabs = ['all', 'mine', 'history']
const workFilters = ['owner', 'room', 'source', 'section']

export function workBoardPageHash({ id, comment, taskId, viewId, filters } = {}) {
  const query = new URLSearchParams()
  if (viewId && (id || taskId)) query.set('view', viewId)
  if (filters?.tab && workTabs.includes(filters.tab)) query.set('tab', filters.tab)
  for (const key of workFilters) {
    if (typeof filters?.[key] === 'string' && filters[key]) query.set(key, filters[key])
  }
  const path = id ? `/${id}${comment ? `/comment/${comment}` : ''}`
    : taskId ? `/task/${encodeURIComponent(taskId)}` : viewId ? `/view/${viewId}` : ''
  return `${workBoardHash}${path}${query.size ? `?${query}` : ''}`
}

export function settingsPageHash(page = 'general', id = null) {
  const query = new URLSearchParams()
  if (id && typeof id === 'object') {
    for (const key of Object.hasOwn(settingsFocus, page) ? settingsFocus[page] : []) {
      if (typeof id[key] === 'string' && id[key]) query.set(key, id[key])
    }
  }
  const detail = typeof id === 'string' && id ? `/${encodeURIComponent(id)}` : ''
  return `${workspaceHash}/settings/${page}${detail}${query.size ? `?${query}` : ''}`
}

export function workspaceChatHash(sessionId, partId) {
  if (!sessionId) return workspaceHash
  const part = partId ? `/part/${encodeURIComponent(partId)}` : ''
  return `${workspaceHash}/chat/${encodeURIComponent(sessionId)}${part}`
}

export function parseWorkspaceHash(hash = '') {
  const queryAt = hash.indexOf('?')
  const path = queryAt < 0 ? hash : hash.slice(0, queryAt)
  const query = new URLSearchParams(queryAt < 0 ? '' : hash.slice(queryAt + 1))
  const parts = path.split('/')
  try {
    if (isWorkBoardHash(path)) {
      const [, , , id, detail, comment] = parts
      const view = query.get('view')
      const tab = query.get('tab')
      const filters = Object.fromEntries(workFilters.filter(key => query.get(key)).map(key => [key, query.get(key)]))
      if (workTabs.includes(tab)) filters.tab = tab
      const filter = Object.keys(filters).length ? { filters } : {}
      if (id === 'view') return { workBoard: { viewId: detail, ...filter } }
      const focus = id === 'task' ? { taskId: decodeURIComponent(detail) } : id ? { id, ...(comment ? { comment } : {}) } : {}
      const savedView = view && /^[a-f0-9-]{36}$/.test(view) ? { viewId: view } : {}
      return { workBoard: { ...focus, ...savedView, ...filter } }
    }
    if (path === managementHash) return { settings: { page: 'tasks', id: null } }
    if (path === `${workspaceHash}/settings`) return { settings: { page: 'general', id: null } }
    const settings = /^#\/godbot\/settings\/([a-z][a-z0-9-]*)(?:\/([^/]+))?$/.exec(path)
    if (settings) {
      const [, page, id] = settings
      const fields = (Object.hasOwn(settingsFocus, page) ? settingsFocus[page] : []).filter(key => query.get(key)).map(key => [key, query.get(key)])
      return { settings: { page, id: id ? decodeURIComponent(id) : fields.length ? Object.fromEntries(fields) : null } }
    }
    const chat = /^#\/godbot\/chat\/([^/]+)(?:\/part\/([^/]+))?$/.exec(path)
    if (chat) return { chat: { sessionId: decodeURIComponent(chat[1]), partId: chat[2] ? decodeURIComponent(chat[2]) : null } }
    if (path === workspaceHash || path === legacyAgentsHash || !path) return {}
    if (/^#[^/]+$/.test(path)) return { legacySession: decodeURIComponent(path.slice(1)) }
  } catch { /* Invalid escape in a hand-edited link. */ }
  return {}
}
