// Godbot Server admin page: plain DOM, no build step, nothing loaded from
// elsewhere. Every request goes to api/ next to this page; POSTs carry the
// X-Godbot-Admin header the server requires. The CSP forbids inline styles,
// so dynamic sizes go through element.style (CSSOM), never a style attribute.

const REFRESH_MS = 5000
const MAX_EVENTS = 1000
const HISTORY = 180 // samples kept for the charts: 15 minutes at one per 5 s
const ROW_LIMIT = 300

const PAGES = [
  { id: 'overview', label: '概览', icon: 'grid', title: '概览', desc: '服务器的实时状态、流量和容量' },
  { id: 'devices', label: '设备', icon: 'monitor', title: '设备', desc: '登记过的电脑和手机。点一行查看详情、设置备注或执行操作' },
  { id: 'links', label: '连接', icon: 'link', title: '连接', desc: '手机与电脑之间经中继转发的连接。内容端到端加密，中继只看得到流量大小' },
  { id: 'events', label: '事件', icon: 'activity', title: '事件', desc: '服务器最近的运行事件，只保存在内存里，重启后清空' },
]

const ROLE = { host: '电脑', client: '手机' }

const STAGE = {
  pending: ['等待电脑接受', 1],
  accepted: ['电脑已接受', 2],
  handshake: ['加密握手中', 3],
  ready: ['已就绪', 4],
}

const CODES = {
  AUTH_REQUIRED: '未先登录',
  AUTH_INVALID: '身份校验失败',
  UNSUPPORTED_VERSION: '协议版本不支持',
  RATE_LIMITED: '超出频率限制',
  SERVER_FULL: '设备表已满',
  INVALID_MESSAGE: '消息无效',
  CONNECTION_NOT_FOUND: '连接不存在',
  CONNECTION_FAILED: '连接中断',
  CONNECTION_REPLACED: '被新连接替换',
  CAPABILITY_NOT_SUPPORTED: '能力不支持',
  HOST_OFFLINE: '电脑不在线',
  SLOW_CONSUMER: '接收太慢',
  PUSH_NOT_ALLOWED: '不允许推送',
  PUSH_TOKEN_UNKNOWN: '推送令牌无效',
  PUSH_UNAVAILABLE: '推送服务不可用',
  ok: '成功',
}

const UPGRADES = { 101: '已接受', 403: '被拒绝（来源不符或连接数已满）', 429: '被拒绝（同一地址连接过多）', 503: '被拒绝（服务器正在停止）' }

const FRAMES = {
  relay: '加密消息',
  'secure.handshake': '加密握手',
  'connect.accepted': '接受连接',
  'connect.rejected': '拒绝连接',
}

const EVENTS = {
  'godbot-relay started': ['服务器启动', 'server'],
  'godbot-relay stopped': ['服务器停止', 'server'],
  'device registered': ['新设备登记', 'plus'],
  'device online': ['设备上线', 'power'],
  'device offline': ['设备下线', 'power-off'],
  'hello refused': ['拒绝设备登录', 'ban'],
  'connection refused': ['拒绝连接请求', 'ban'],
  'computer offline': ['要连的电脑不在线', 'monitor'],
  'link opened': ['手机发起连接', 'link'],
  'link ready': ['连接就绪', 'link'],
  'link closed': ['连接结束', 'unlink'],
  'link rejected': ['电脑拒绝连接', 'unlink'],
  'push sent': ['转发推送', 'bell'],
  'FCM push failed': ['FCM 推送失败', 'bell'],
  'forgot devices not seen within the TTL': ['清理过期设备', 'trash'],
  'store flush failed': ['写入数据库失败', 'alert'],
  'admin login': ['管理员登录', 'shield'],
  'admin login failed': ['管理口令错误', 'shield'],
  'admin login refused': ['管理登录被限制', 'shield'],
  'admin logout': ['管理员退出', 'shield'],
  'admin disconnected device': ['管理员断开设备', 'shield'],
  'admin blocked device': ['管理员禁用设备', 'shield'],
  'admin unblocked device': ['管理员启用设备', 'shield'],
  'admin deleted device': ['管理员删除设备', 'shield'],
  'admin closed link': ['管理员断开连接', 'shield'],
}

const ATTRS = {
  device: '设备', role: '类型', addr: '地址', code: '代码', reason: '原因', link: '连接',
  phone: '手机', computer: '电脑', push: '推送', status: '状态码', result: '结果', changed: '生效',
  version: '版本', address: '监听', err: '错误', count: '数量', persistent: '持久化',
  app_downloads: 'App 下载', admin: '管理页面',
}

const REASONS = {
  blocked: '设备已被禁用',
  'too many new devices from this address': '该地址新设备过多',
  'role, key or token does not match the record': '类型、公钥或令牌与登记不符',
  'too many failures': '失败次数过多',
}

const LEVELS = { debug: '动态', info: '信息', warn: '警告', error: '错误' }
const LEVEL_RANK = { debug: 0, info: 1, warn: 2, error: 3 }
const ATTR_ORDER = ['device', 'phone', 'computer', 'role', 'link', 'code', 'result', 'reason', 'status', 'addr', 'count', 'err']
const DEVICE_ATTRS = ['device', 'phone', 'computer']

const APP_PROBLEMS = {
  'no-manifest': '没有 latest.json',
  'bad-manifest': 'latest.json 不是有效的 JSON 对象',
  'no-url': 'latest.json 里没有 url',
  'missing-file': 'latest.json 指向的文件不存在',
  'size-mismatch': '文件大小与 latest.json 不一致',
}

const THEMES = [['auto', '跟随系统', 'contrast'], ['light', '浅色', 'sun'], ['dark', '深色', 'moon']]

// Stroke icons drawn on a 24 × 24 grid.
const ICONS = {
  grid: '<rect x="3" y="3" width="7" height="7" rx="1.5"/><rect x="14" y="3" width="7" height="7" rx="1.5"/><rect x="3" y="14" width="7" height="7" rx="1.5"/><rect x="14" y="14" width="7" height="7" rx="1.5"/>',
  monitor: '<rect x="2" y="3" width="20" height="14" rx="2"/><path d="M8 21h8M12 17v4"/>',
  phone: '<rect x="6" y="2" width="12" height="20" rx="2.5"/><path d="M11 18h2"/>',
  link: '<path d="M10 13a5 5 0 0 0 7.54.54l3-3a5 5 0 0 0-7.07-7.07l-1.72 1.71"/><path d="M14 11a5 5 0 0 0-7.54-.54l-3 3a5 5 0 0 0 7.07 7.07l1.71-1.71"/>',
  unlink: '<path d="M18.84 12.25l1.72-1.71a5 5 0 0 0-7.07-7.07l-1.72 1.71M5.17 11.75l-1.71 1.71a5 5 0 0 0 7.07 7.07l1.71-1.71M8 2v3M2 8h3M16 22v-3M22 16h-3"/>',
  activity: '<path d="M22 12h-4l-3 9L9 3l-3 9H2"/>',
  refresh: '<path d="M21 12a9 9 0 1 1-2.64-6.36L21 8"/><path d="M21 3v5h-5"/>',
  logout: '<path d="M9 21H5a2 2 0 0 1-2-2V5a2 2 0 0 1 2-2h4"/><path d="M16 17l5-5-5-5M21 12H9"/>',
  search: '<circle cx="11" cy="11" r="7.5"/><path d="M21 21l-4.35-4.35"/>',
  sun: '<circle cx="12" cy="12" r="4"/><path d="M12 2v2M12 20v2M4.93 4.93l1.41 1.41M17.66 17.66l1.41 1.41M2 12h2M20 12h2M6.34 17.66l-1.41 1.41M19.07 4.93l-1.41 1.41"/>',
  moon: '<path d="M21 12.79A9 9 0 1 1 11.21 3 7 7 0 0 0 21 12.79z"/>',
  contrast: '<circle cx="12" cy="12" r="9"/><path d="M12 3a9 9 0 0 1 0 18z" fill="currentColor"/>',
  copy: '<rect x="9" y="9" width="13" height="13" rx="2"/><path d="M5 15H4a2 2 0 0 1-2-2V4a2 2 0 0 1 2-2h9a2 2 0 0 1 2 2v1"/>',
  x: '<path d="M18 6L6 18M6 6l12 12"/>',
  ban: '<circle cx="12" cy="12" r="9"/><path d="M5.64 5.64l12.72 12.72"/>',
  power: '<path d="M18.36 6.64a9 9 0 1 1-12.73 0M12 2v10"/>',
  'power-off': '<path d="M18.36 6.64A9 9 0 0 1 20.77 15M6.16 6.16a9 9 0 1 0 12.68 12.68M12 2v4M2 2l20 20"/>',
  unplug: '<path d="M19 5l3-3M2 22l3-3M6.3 20.3a2.4 2.4 0 0 0 3.4 0L12 18l-6-6-2.3 2.3a2.4 2.4 0 0 0 0 3.4zM7.5 13.5L10 11M10.5 16.5L13 14M12 6l6 6 2.3-2.3a2.4 2.4 0 0 0 0-3.4l-2.6-2.6a2.4 2.4 0 0 0-3.4 0z"/>',
  trash: '<path d="M3 6h18M19 6l-1 14a2 2 0 0 1-2 2H8a2 2 0 0 1-2-2L5 6M10 11v6M14 11v6M9 6V4a1 1 0 0 1 1-1h4a1 1 0 0 1 1 1v2"/>',
  check: '<path d="M20 6L9 17l-5-5"/>',
  'check-circle': '<path d="M22 11.08V12a10 10 0 1 1-5.93-9.14"/><path d="M22 4L12 14.01l-3-3"/>',
  pause: '<rect x="6" y="4" width="4" height="16" rx="1"/><rect x="14" y="4" width="4" height="16" rx="1"/>',
  play: '<path d="M6 3l14 9-14 9z"/>',
  download: '<path d="M21 15v4a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2v-4M7 10l5 5 5-5M12 15V3"/>',
  arrow: '<path d="M5 12h14M13 6l6 6-6 6"/>',
  chevron: '<path d="M9 18l6-6-6-6"/>',
  server: '<rect x="2" y="3" width="20" height="8" rx="2"/><rect x="2" y="13" width="20" height="8" rx="2"/><path d="M6 7h.01M6 17h.01"/>',
  package: '<path d="M21 16V8a2 2 0 0 0-1-1.73l-7-4a2 2 0 0 0-2 0l-7 4A2 2 0 0 0 3 8v8a2 2 0 0 0 1 1.73l7 4a2 2 0 0 0 2 0l7-4A2 2 0 0 0 21 16z"/><path d="M3.27 6.96L12 12.01l8.73-5.05M12 22.08V12"/>',
  alert: '<path d="M10.29 3.86L1.82 18a2 2 0 0 0 1.71 3h16.94a2 2 0 0 0 1.71-3L13.71 3.86a2 2 0 0 0-3.42 0z"/><path d="M12 9v4M12 17h.01"/>',
  gauge: '<path d="M12 14l4-4"/><path d="M3.34 19a10 10 0 1 1 17.32 0"/>',
  chart: '<path d="M3 3v18h18"/><path d="M7 15l4-4 3 3 5-6"/>',
  sliders: '<path d="M4 21v-7M4 10V3M12 21v-9M12 8V3M20 21v-5M20 12V3M1 14h6M9 8h6M17 16h6"/>',
  keyboard: '<rect x="2" y="5" width="20" height="14" rx="2"/><path d="M6 9h.01M10 9h.01M14 9h.01M18 9h.01M7 15h10"/>',
  eye: '<path d="M1 12s4-8 11-8 11 8 11 8-4 8-11 8-11-8-11-8z"/><circle cx="12" cy="12" r="3"/>',
  'eye-off': '<path d="M17.94 17.94A10.07 10.07 0 0 1 12 20c-7 0-11-8-11-8a18.45 18.45 0 0 1 5.06-5.94M9.9 4.24A9.12 9.12 0 0 1 12 4c7 0 11 8 11 8a18.5 18.5 0 0 1-2.16 3.19M14.12 14.12a3 3 0 1 1-4.24-4.24M1 1l22 22"/>',
  pencil: '<path d="M17 3a2.85 2.83 0 1 1 4 4L7.5 20.5 2 22l1.5-5.5z"/>',
  bell: '<path d="M18 8A6 6 0 0 0 6 8c0 7-3 9-3 9h18s-3-2-3-9M13.73 21a2 2 0 0 1-3.46 0"/>',
  zap: '<path d="M13 2L3 14h9l-1 8 10-12h-9l1-8z"/>',
  lock: '<rect x="3" y="11" width="18" height="11" rx="2"/><path d="M7 11V7a5 5 0 0 1 10 0v4"/>',
  shield: '<path d="M12 22s8-4 8-10V5l-8-3-8 3v7c0 6 8 10 8 10z"/>',
  plus: '<path d="M12 5v14M5 12h14"/>',
  clock: '<circle cx="12" cy="12" r="9"/><path d="M12 7v5l3 2"/>',
  list: '<path d="M8 6h13M8 12h13M8 18h13M3 6h.01M3 12h.01M3 18h.01"/>',
  hash: '<path d="M4 9h16M4 15h16M10 3L8 21M16 3l-2 18"/>',
}

const store = makeStore(() => window.localStorage)
const sessionStore = makeStore(() => window.sessionStorage)

const state = {
  page: pageFromHash(),
  version: '',
  expires: 0,
  overview: null,
  devices: null,
  links: null,
  events: [],
  lastSeq: 0,
  seenAlertSeq: 0,
  history: [],
  linkPrev: {},
  linkRate: {},
  filter: { q: '', role: 'all', status: 'all', sort: '', dir: 1, showAll: false },
  eventFilter: { q: '', level: 'debug', paused: false },
  chart: 'traffic',
  drawer: '',
  updatedAt: 0,
  error: '',
  loading: false,
  again: false,
  modal: false,
  live: store.get('live', true),
  theme: store.get('theme', 'auto'),
  aliases: store.get('aliases', {}),
  skew: 0,
  timer: 0,
}

applyTheme()

class LoginRequired extends Error {}

// ---------- storage ----------

function makeStore(get) {
  const prefix = 'godbot-admin:'
  return {
    get(key, fallback) {
      try {
        const raw = get().getItem(prefix + key)
        return raw == null ? fallback : JSON.parse(raw)
      } catch {
        return fallback
      }
    },
    set(key, value) {
      try {
        get().setItem(prefix + key, JSON.stringify(value))
      } catch {
        // Private windows and blocked storage: the setting lasts this visit.
      }
    },
  }
}

// ---------- DOM helpers ----------

function h(tag, props, ...children) {
  const el = document.createElement(tag)
  setProps(el, props)
  append(el, children)
  return el
}

const SVG_NS = 'http://www.w3.org/2000/svg'

function s(tag, props, ...children) {
  const el = document.createElementNS(SVG_NS, tag)
  setProps(el, props)
  append(el, children)
  return el
}

function setProps(el, props) {
  for (const [key, value] of Object.entries(props || {})) {
    if (value == null || value === false) continue
    if (key === 'class') el.setAttribute('class', value)
    else if (key === 'style') Object.assign(el.style, value)
    else if (key.startsWith('on') && typeof value === 'function') el.addEventListener(key.slice(2), value)
    else if (key === 'value') el.value = value
    else if (['checked', 'selected', 'disabled', 'hidden', 'readOnly'].includes(key)) el[key] = Boolean(value)
    else el.setAttribute(key, value === true ? '' : String(value))
  }
}

// replaceChildren that skips null and false, like h().
function fill(el, ...children) {
  el.replaceChildren()
  append(el, children)
}

function append(el, children) {
  for (const child of children.flat(Infinity)) {
    if (child == null || child === false) continue
    el.append(child instanceof Node ? child : String(child))
  }
}

function icon(name, cls = '') {
  const t = document.createElement('template')
  t.innerHTML = `<svg class="icon ${cls}" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">${ICONS[name] || ''}</svg>`
  return t.content.firstChild
}

function render(node) {
  document.getElementById('app').replaceChildren(node)
}

let toastBox = null

function toast(text, kind = 'ok') {
  if (!toastBox || !toastBox.isConnected) {
    toastBox = h('div', { class: 'toasts', role: 'status', 'aria-live': 'polite' })
    document.body.append(toastBox)
  }
  const el = h('div', { class: `toast ${kind}` }, icon(kind === 'error' ? 'alert' : 'check', 'sm'), text)
  toastBox.append(el)
  requestAnimationFrame(() => el.classList.add('show'))
  setTimeout(() => {
    el.classList.remove('show')
    setTimeout(() => el.remove(), 300)
  }, 2600)
}

// A modal layer with focus return and Escape. build(close) returns the panel.
function layer(cls, build, onClose) {
  state.modal = true
  const previous = document.activeElement
  let closed = false
  const close = (value) => {
    if (closed) return
    closed = true
    state.modal = false
    overlay.remove()
    document.removeEventListener('keydown', onKey, true)
    if (previous && previous.focus && previous.isConnected) previous.focus()
    if (onClose) onClose(value)
  }
  const onKey = (event) => {
    if (event.key === 'Escape') {
      event.stopPropagation()
      close(false)
    }
  }
  const overlay = h('div', { class: `overlay ${cls}`, onclick: (event) => { if (event.target === overlay) close(false) } })
  overlay.append(build(close))
  document.body.append(overlay)
  document.addEventListener('keydown', onKey, true)
  return { overlay, close }
}

function confirmDialog({ title, body, confirm, danger, iconName }) {
  return new Promise((resolve) => {
    let ok
    layer('', (close) => {
      ok = h('button', { class: `btn ${danger ? 'danger solid' : 'primary'}`, type: 'button', onclick: () => close(true) }, confirm)
      return h('div', { class: 'modal', role: 'dialog', 'aria-modal': 'true', 'aria-labelledby': 'dialog-title' },
        h('div', { class: 'modal-top' },
          h('div', { class: `modal-icon${danger ? ' danger' : ''}` }, icon(iconName || (danger ? 'alert' : 'check-circle'), 'lg')),
          h('div', {},
            h('h2', { id: 'dialog-title' }, title),
            [].concat(body).map((line) => (line && line.mono ? h('p', { class: 'mono' }, line.mono) : h('p', {}, line))))),
        h('div', { class: 'modal-actions' },
          h('button', { class: 'btn', type: 'button', onclick: () => close(false) }, '取消'),
          ok))
    }, resolve)
    ok.focus()
  })
}

function copy(text, what) {
  if (!navigator.clipboard) {
    toast('浏览器不允许复制', 'error')
    return
  }
  navigator.clipboard.writeText(text).then(() => toast(`已复制${what}`), () => toast('复制失败', 'error'))
}

function shortId(id) {
  return id && id.length > 16 ? `${id.slice(0, 9)}…${id.slice(-5)}` : id || ''
}

function idChip(id, what = '设备 ID') {
  if (!id) return h('span', { class: 'faint' }, '—')
  return h('button', { class: 'id-chip', type: 'button', title: `${id}\n点击复制`, onclick: (e) => { e.stopPropagation(); copy(id, what) } }, shortId(id))
}

function pill(text, kind = '') {
  return h('span', { class: `pill ${kind}` }, text)
}

function emptyState(iconName, title, sub) {
  return h('div', { class: 'empty' },
    h('div', { class: 'empty-icon' }, icon(iconName, 'lg')),
    h('div', { class: 'empty-title' }, title),
    sub ? h('div', { class: 'empty-sub' }, sub) : null)
}

// ---------- formatting ----------

const now = () => Date.now() + state.skew

function fmtBytes(n) {
  if (!n) return '0 B'
  const units = ['B', 'KB', 'MB', 'GB', 'TB']
  let i = 0
  while (n >= 1024 && i < units.length - 1) {
    n /= 1024
    i++
  }
  return `${i === 0 ? Math.round(n) : n.toFixed(n < 10 ? 2 : 1)} ${units[i]}`
}

const fmtRate = (n) => `${fmtBytes(n)}/s`

function fmtCount(n) {
  return Number(n || 0).toLocaleString('zh-CN')
}

function fmtDuration(ms) {
  const sec = Math.max(0, Math.floor(ms / 1000))
  const d = Math.floor(sec / 86400)
  const hr = Math.floor((sec % 86400) / 3600)
  const m = Math.floor((sec % 3600) / 60)
  if (d > 0) return `${d} 天 ${hr} 小时`
  if (hr > 0) return `${hr} 小时 ${m} 分`
  if (m > 0) return `${m} 分 ${sec % 60} 秒`
  return `${sec} 秒`
}

function fmtAgo(ms) {
  if (!ms) return '—'
  const diff = now() - ms
  if (diff < 60_000) return '刚刚'
  if (diff < 3_600_000) return `${Math.floor(diff / 60_000)} 分钟前`
  if (diff < 86_400_000) return `${Math.floor(diff / 3_600_000)} 小时前`
  if (diff < 30 * 86_400_000) return `${Math.floor(diff / 86_400_000)} 天前`
  return fmtDate(ms)
}

function fmtDate(ms) {
  if (!ms) return '—'
  return new Date(ms).toLocaleString('zh-CN', { hour12: false })
}

function fmtClock(ms) {
  return new Date(ms).toLocaleTimeString('zh-CN', { hour12: false })
}

function fmtHM(ms) {
  return new Date(ms).toLocaleTimeString('zh-CN', { hour12: false, hour: '2-digit', minute: '2-digit' })
}

function fmtDay(ms) {
  const d = new Date(ms)
  const today = new Date(now())
  const yesterday = new Date(now() - 86_400_000)
  if (d.toDateString() === today.toDateString()) return '今天'
  if (d.toDateString() === yesterday.toDateString()) return '昨天'
  return d.toLocaleDateString('zh-CN', { month: 'long', day: 'numeric', weekday: 'short' })
}

function codeText(code) {
  return CODES[code] ? `${code}（${CODES[code]}）` : code
}

function timeCell(ms) {
  return ms ? h('span', { title: fmtDate(ms) }, fmtAgo(ms)) : h('span', { class: 'faint' }, '—')
}

// ---------- devices: lookup, names, references ----------

function findDevice(id) {
  return state.devices ? state.devices.devices.find((d) => d.id === id) : null
}

function aliasOf(id) {
  return state.aliases[id] || ''
}

function setAlias(id, name) {
  const value = name.trim().slice(0, 40)
  if (value) state.aliases[id] = value
  else delete state.aliases[id]
  store.set('aliases', state.aliases)
}

function roleOf(id) {
  const d = findDevice(id)
  return d ? d.role : ''
}

function avatar(role, { size = '', online = false } = {}) {
  return h('span', { class: `avatar ${role || ''} ${size}${online ? ' online' : ''}` }, icon(role === 'host' ? 'monitor' : role === 'client' ? 'phone' : 'hash'))
}

// A clickable device: avatar plus the viewer's name for it, or the short id.
function devRef(id, roleHint) {
  if (!id) return h('span', { class: 'faint' }, '—')
  const d = findDevice(id)
  const role = (d && d.role) || roleHint || ''
  const alias = aliasOf(id)
  return h('button', {
    class: 'dev-ref', type: 'button', title: `${alias ? `${alias}\n` : ''}${id}\n点击查看详情`,
    onclick: (e) => { e.stopPropagation(); openDevice(id) },
  },
  avatar(role, { size: 'sm', online: d && d.online }),
  h('span', { class: `name${alias ? '' : ' mono'}` }, alias || shortId(id)))
}

function deviceStatus(d) {
  if (d.blockedAt) return 'blocked'
  return d.online ? 'online' : 'offline'
}

function statusPill(d) {
  if (d.blockedAt) return h('span', { title: `禁用于 ${fmtDate(d.blockedAt)}` }, pill('已禁用', 'danger'))
  if (d.online) return h('span', { title: `上线于 ${fmtDate(d.since)}` }, pill(`在线 ${fmtDuration(now() - d.since)}`, 'ok'))
  return pill('离线')
}

// ---------- API ----------

async function api(path, { method = 'GET', body, login = false } = {}) {
  const headers = { 'X-Godbot-Admin': '1' }
  if (body !== undefined) headers['Content-Type'] = 'application/json'
  let res
  try {
    res = await fetch(`api/${path}`, {
      method,
      headers,
      body: body === undefined ? undefined : JSON.stringify(body),
      credentials: 'same-origin',
      cache: 'no-store',
    })
  } catch {
    throw new Error('连不上服务器')
  }
  const data = await res.json().catch(() => ({}))
  if (res.status === 401 && !login) {
    showLogin('登录已过期，请重新登录。')
    throw new LoginRequired()
  }
  if (!res.ok) {
    const error = new Error(data.error || `HTTP ${res.status}`)
    error.status = res.status
    throw error
  }
  if (typeof data.now === 'number') state.skew = data.now - Date.now()
  return data
}

// ---------- theme ----------

function applyTheme() {
  const root = document.documentElement
  if (state.theme === 'light' || state.theme === 'dark') root.dataset.theme = state.theme
  else delete root.dataset.theme
}

function setTheme(theme) {
  state.theme = theme
  store.set('theme', theme)
  applyTheme()
  renderSideFoot()
}

function cycleTheme() {
  const i = THEMES.findIndex(([id]) => id === state.theme)
  const next = THEMES[(i + 1) % THEMES.length]
  setTheme(next[0])
  toast(`主题：${next[1]}`)
}

// ---------- login ----------

function showLogin(message = '') {
  stopTimer()
  shell.active = false
  closeDrawer()
  if (shell.palette) shell.palette.close(false)
  const field = h('input', {
    class: 'field', id: 'token', name: 'password', type: 'password', required: true,
    autocomplete: 'current-password', spellcheck: 'false', placeholder: '粘贴管理口令',
  })
  const reveal = h('button', {
    class: 'btn ghost small icon-only', type: 'button', title: '显示口令', 'aria-label': '显示口令',
    onclick: () => {
      const show = field.type === 'password'
      field.type = show ? 'text' : 'password'
      fill(reveal, icon(show ? 'eye-off' : 'eye'))
      reveal.title = show ? '隐藏口令' : '显示口令'
      field.focus()
    },
  }, icon('eye'))
  const error = h('p', { class: 'form-error', role: 'alert' }, message)
  const submit = h('button', { class: 'btn primary block', type: 'submit' }, '登录')
  const form = h('form', {
    class: 'login-card',
    onsubmit: async (event) => {
      event.preventDefault()
      const token = field.value.trim()
      if (!token) return
      submit.disabled = true
      submit.textContent = '正在登录…'
      error.textContent = ''
      try {
        await api('login', { method: 'POST', body: { token }, login: true })
        field.value = ''
        await showApp()
      } catch (e) {
        error.textContent = e.status === 401 ? '口令不对。' : e.status === 429 ? '失败次数太多，请 15 分钟后再试。' : `登录失败：${e.message}`
        submit.disabled = false
        submit.textContent = '登录'
        field.select()
      }
    },
  },
  h('img', { class: 'login-logo', src: 'assets/icon.svg', alt: '' }),
  h('h1', {}, 'Godbot Server'),
  h('p', { class: 'hint' }, '用部署时生成的管理口令登录'),
  window.isSecureContext ? null : h('p', { class: 'notice error' }, icon('alert', 'sm'), '当前不是 HTTPS 连接，浏览器不会保存登录状态。请用 https:// 地址打开。'),
  h('input', { type: 'text', name: 'username', autocomplete: 'username', value: 'admin', hidden: true, readOnly: true }),
  h('label', { for: 'token' }, '管理口令'),
  h('div', { class: 'pw' }, field, reveal),
  error,
  submit,
  h('p', { class: 'login-foot' }, icon('lock', 'sm'), '转发的消息端到端加密，管理页面看不到内容'))
  render(h('main', { class: 'login' }, form))
  field.focus()
}

// ---------- shell ----------

const shell = {}

async function showApp() {
  shell.nav = h('nav', { class: 'nav', 'aria-label': '页面' })
  shell.sideFoot = h('div', { class: 'side-foot' })
  shell.loadbar = h('div', { class: 'loadbar', 'aria-hidden': 'true' })
  shell.head = h('header', { class: 'pagehead' })
  shell.main = h('main', { class: 'content', id: 'main' })
  shell.versionTag = h('span', { class: 'brand-sub' }, '管理页面')
  const side = h('aside', { class: 'sidebar' },
    h('div', { class: 'brand' },
      h('img', { src: 'assets/icon.svg', alt: '' }),
      h('div', { class: 'brand-text' }, h('span', { class: 'brand-name' }, 'Godbot Server'), shell.versionTag)),
    h('div', { class: 'nav-label' }, '导航'),
    shell.nav,
    shell.sideFoot)
  render(h('div', { class: 'app' }, side, h('div', { class: 'main' }, shell.loadbar, shell.head, shell.main)))
  shell.active = true
  try {
    const session = await api('session')
    state.version = session.version || ''
    state.expires = session.expires || 0
  } catch (e) {
    if (e instanceof LoginRequired) return
  }
  shell.versionTag.textContent = state.version ? `v${state.version} · 管理页面` : '管理页面'
  restoreHistory()
  renderSideFoot()
  mountPage()
  startTimer()
}

function renderNav() {
  if (!shell.nav) return
  const o = state.overview
  const alerts = state.events.filter((e) => e.seq > state.seenAlertSeq && LEVEL_RANK[e.level] >= 2).length
  fill(shell.nav, ...PAGES.map((page, i) => {
    let badge = null
    if (o && page.id === 'devices') badge = h('span', { class: 'badge', title: '在线设备' }, o.live.computers + o.live.phones)
    if (o && page.id === 'links') badge = h('span', { class: 'badge', title: '当前连接' }, o.live.links)
    if (page.id === 'events' && alerts) badge = h('span', { class: 'badge alert', title: '新的警告和错误' }, alerts > 99 ? '99+' : alerts)
    return h('button', {
      class: 'nav-item', type: 'button',
      'aria-current': state.page === page.id ? 'page' : null,
      title: `${page.label}（${i + 1}）`,
      onclick: () => go(page.id),
    }, icon(page.icon), h('span', { class: 'label' }, page.label), badge)
  }))
}

function renderSideFoot() {
  if (!shell.sideFoot) return
  const liveCls = state.error ? 'live error' : state.live ? 'live' : 'live paused'
  const title = state.error ? '刷新失败' : state.live ? '实时更新' : '已暂停更新'
  const sub = state.error ? state.error : state.updatedAt ? `${state.live ? '每 5 秒 · ' : ''}更新于 ${fmtClock(state.updatedAt)}` : '加载中…'
  const themeIcon = (THEMES.find(([id]) => id === state.theme) || THEMES[0])[2]
  fill(shell.sideFoot,
    h('button', {
      class: liveCls, type: 'button', title: state.live ? '暂停自动刷新（L）' : '恢复自动刷新（L）', onclick: toggleLive,
    }, h('span', { class: 'pulse' }), h('span', { class: 'live-text' }, h('span', { class: 'live-title' }, title), h('span', { class: 'live-sub' }, sub)),
    icon(state.live ? 'pause' : 'play', 'sm')),
    h('div', { class: 'side-row' },
      h('div', { class: 'segmented theme-seg', role: 'group', 'aria-label': '主题' }, THEMES.map(([id, label, ic]) => h('button', {
        type: 'button', title: label, 'aria-label': label, 'aria-pressed': state.theme === id ? 'true' : 'false', onclick: () => setTheme(id),
      }, icon(ic, 'sm')))),
      h('button', { class: 'btn ghost small icon-only theme-cycle', type: 'button', title: '切换主题（T）', 'aria-label': '切换主题', onclick: cycleTheme }, icon(themeIcon)),
      h('span', { class: 'spacer' }),
      h('button', { class: 'btn ghost small icon-only', type: 'button', title: '键盘快捷键（?）', 'aria-label': '键盘快捷键', onclick: showShortcuts }, icon('keyboard')),
      h('button', { class: 'btn ghost small icon-only', type: 'button', title: '退出登录', 'aria-label': '退出登录', onclick: logout }, icon('logout'))))
}

function renderHead() {
  const page = PAGES.find((p) => p.id === state.page)
  shell.refreshBtn = h('button', { class: 'btn icon-only', type: 'button', title: '立即刷新（R）', 'aria-label': '立即刷新', onclick: () => refresh(true) },
    icon('refresh', state.loading ? 'spin' : ''))
  fill(shell.head,
    h('div', {}, h('h1', {}, page.title), h('p', {}, page.desc)),
    h('div', { class: 'actions' },
      h('button', { class: 'search-trigger', type: 'button', onclick: openPalette, 'aria-label': '搜索设备或跳转' },
        icon('search'), h('span', { class: 'label' }, '搜索设备、跳转页面…'), h('kbd', {}, navigator.platform.includes('Mac') ? '⌘K' : 'Ctrl K')),
      shell.refreshBtn))
}

function setLoading(on) {
  state.loading = on
  if (shell.loadbar) shell.loadbar.classList.toggle('active', on)
  const ic = shell.refreshBtn && shell.refreshBtn.querySelector('.icon')
  if (ic) ic.classList.toggle('spin', on)
}

async function logout() {
  try {
    await api('logout', { method: 'POST', body: {} })
  } catch {
    // The session is gone either way once the cookie is cleared.
  }
  state.overview = state.devices = state.links = null
  state.events = []
  state.lastSeq = 0
  showLogin('已退出。')
}

function pageFromHash() {
  const id = location.hash.slice(1)
  return PAGES.some((page) => page.id === id) ? id : 'overview'
}

function go(id) {
  if (location.hash.slice(1) === id && state.page === id) return
  location.hash = id
}

window.addEventListener('hashchange', () => {
  const page = pageFromHash()
  if (page === state.page || !shell.active) return
  state.page = page
  mountPage()
})

function mountPage() {
  renderNav()
  renderHead()
  fill(shell.main)
  views[state.page].mount(shell.main)
  views[state.page].update()
  if (state.page === 'events') markAlertsSeen()
  window.scrollTo(0, 0)
  refresh(true)
}

function markAlertsSeen() {
  state.seenAlertSeq = state.lastSeq
}

function startTimer() {
  stopTimer()
  if (state.live) state.timer = setInterval(() => refresh(false), REFRESH_MS)
}

function stopTimer() {
  if (state.timer) clearInterval(state.timer)
  state.timer = 0
}

function toggleLive() {
  state.live = !state.live
  store.set('live', state.live)
  if (state.live) {
    startTimer()
    refresh(true)
  } else {
    stopTimer()
  }
  renderSideFoot()
}

document.addEventListener('visibilitychange', () => {
  if (!document.hidden && state.timer) refresh(false)
})

// ---------- loading ----------

async function loadEvents() {
  const page = await api(`events?after=${state.lastSeq}`)
  if (page.last < state.lastSeq) {
    // The relay restarted and numbers events from 1 again.
    state.events = []
    state.lastSeq = 0
    state.seenAlertSeq = 0
    return loadEvents()
  }
  if (page.events.length) {
    state.events = page.events.slice().reverse().concat(state.events).slice(0, MAX_EVENTS)
  }
  state.lastSeq = page.last
}

async function loadAll() {
  const [overview, devices, links] = await Promise.all([api('overview'), api('devices'), api('links'), loadEvents()])
  state.overview = overview
  state.devices = devices
  state.links = links
  recordSample(overview)
  linkRates(links)
}

async function refresh(force) {
  if (!shell.active) return
  if (state.loading) {
    // A page switch or an action while a request is out: load again after it.
    if (force) state.again = true
    return
  }
  if (!force && (document.hidden || state.modal)) return
  setLoading(true)
  try {
    await loadAll()
    state.error = ''
    state.updatedAt = Date.now()
  } catch (e) {
    if (e instanceof LoginRequired) {
      setLoading(false)
      return
    }
    state.error = e.message
  }
  setLoading(false)
  if (!shell.active) return
  if (state.page === 'events') markAlertsSeen()
  renderSideFoot()
  renderNav()
  views[state.page].update()
  renderDrawer()
  if (state.again) {
    state.again = false
    refresh(true)
  }
}

// ---------- history for the charts ----------

function restoreHistory() {
  const saved = sessionStore.get('history', null)
  if (saved && Array.isArray(saved.samples)) {
    state.history = saved.samples.slice(-HISTORY)
    state.historyStart = saved.startedAt
  }
}

function recordSample(o) {
  const sample = {
    t: o.now || Date.now(),
    bytes: o.totals.bytes,
    frames: o.totals.frames,
    computers: o.live.computers,
    phones: o.live.phones,
    links: o.live.readyLinks,
  }
  const last = state.history[state.history.length - 1]
  if (state.historyStart !== o.startedAt || (last && sample.bytes < last.bytes)) {
    // A different relay run: its counters started over.
    state.history = []
    state.historyStart = o.startedAt
  }
  const prev = state.history[state.history.length - 1]
  if (prev && sample.t - prev.t < 1000) return
  state.history.push(sample)
  if (state.history.length > HISTORY) state.history.splice(0, state.history.length - HISTORY)
  sessionStore.set('history', { startedAt: state.historyStart, samples: state.history })
}

function rates() {
  const hs = state.history
  const out = []
  for (let i = 1; i < hs.length; i++) {
    const dt = (hs[i].t - hs[i - 1].t) / 1000
    out.push({ t: hs[i].t, bytes: dt > 0 ? Math.max(0, hs[i].bytes - hs[i - 1].bytes) / dt : 0, frames: dt > 0 ? Math.max(0, hs[i].frames - hs[i - 1].frames) / dt : 0 })
  }
  return out
}

function currentRate() {
  const r = rates()
  return r.length ? r[r.length - 1].bytes : 0
}

function linkRates(data) {
  const t = data.now || Date.now()
  const next = {}
  const rate = {}
  for (const l of data.links) {
    const prev = state.linkPrev[l.id]
    next[l.id] = { bytes: l.bytes, t }
    if (prev && t > prev.t) rate[l.id] = Math.max(0, l.bytes - prev.bytes) * 1000 / (t - prev.t)
    else if (state.linkRate[l.id] != null) rate[l.id] = state.linkRate[l.id]
  }
  state.linkPrev = next
  state.linkRate = rate
}

// ---------- charts ----------

function sparkline(values, color) {
  const w = 120
  const ht = 40
  const svg = s('svg', { class: `spark ${color}`, viewBox: `0 0 ${w} ${ht}`, preserveAspectRatio: 'none', 'aria-hidden': 'true' })
  if (values.length < 2) return svg
  // From zero, so 3 → 4 devices does not look like a cliff.
  const span = Math.max(...values) || 1
  const pts = values.map((v, i) => [(i / (values.length - 1)) * w, ht - 3 - (v / span) * (ht - 8)])
  const line = pts.map(([x, y], i) => `${i ? 'L' : 'M'}${x.toFixed(1)},${y.toFixed(1)}`).join('')
  svg.append(s('path', { class: 'area', d: `${line}L${w},${ht}L0,${ht}Z` }), s('path', { class: 'line', d: line }))
  return svg
}

// niceMax in binary units, so a bytes axis reads 100 KB rather than 97.7 KB.
function niceBytes(v) {
  let unit = 1
  while (v >= unit * 1024) unit *= 1024
  return niceMax(v / unit) * unit
}

function niceMax(v) {
  if (v <= 0) return 1
  const p = Math.pow(10, Math.floor(Math.log10(v)))
  const n = v / p
  return (n <= 1 ? 1 : n <= 2 ? 2 : n <= 4 ? 4 : n <= 8 ? 8 : 10) * p
}

// A line chart that keeps its hover position across redraws.
function lineChart() {
  const wrap = h('div', { class: 'chart' })
  const tip = h('div', { class: 'tooltip', hidden: true })
  let data = null
  let hoverX = null
  let geo = null
  let overlay = null

  function draw() {
    const width = wrap.clientWidth
    if (!data || !wrap.isConnected) return
    if (!width) {
      requestAnimationFrame(draw)
      return
    }
    const height = wrap.clientHeight || 230
    const { times, series, format, area } = data
    if (times.length < 2) {
      fill(wrap, h('div', { class: 'chart-empty' }, '正在收集数据，每 5 秒记录一次。保持页面打开，图表会逐渐填满。'))
      geo = null
      return
    }
    const padL = 64
    const padR = 12
    const padT = 10
    const padB = 26
    const top = Math.max(...series.flatMap((sr) => sr.values), data.minMax || 0)
    // Counts get a whole-number scale in thirds; rates a round one.
    const max = data.integer ? Math.max(3, Math.ceil((top + 1) / 3) * 3) : data.bytes ? niceBytes(top) : niceMax(top)
    const plotW = width - padL - padR
    const plotH = height - padT - padB
    const t0 = times[0]
    const t1 = times[times.length - 1]
    const x = (t) => padL + ((t - t0) / (t1 - t0 || 1)) * plotW
    const y = (v) => padT + plotH - (v / max) * plotH
    geo = { x, y, padL, plotW, width }
    const svg = s('svg', { viewBox: `0 0 ${width} ${height}`, role: 'img', 'aria-label': data.label })
    svg.append(s('defs', {}, s('linearGradient', { id: 'fill-accent', x1: 0, y1: 0, x2: 0, y2: 1 },
      s('stop', { offset: '0%', class: 'stop-accent', 'stop-opacity': 0.28 }),
      s('stop', { offset: '100%', class: 'stop-accent', 'stop-opacity': 0 }))))
    const steps = data.integer ? 3 : 4
    for (let i = 0; i <= steps; i++) {
      const v = (max * i) / steps
      const yy = y(v)
      svg.append(s('line', { class: 'grid-line', x1: padL, x2: width - padR, y1: yy, y2: yy }))
      svg.append(s('text', { class: 'axis-label', x: padL - 8, y: yy + 4, 'text-anchor': 'end' }, format(v, true)))
    }
    const ticks = [t0, t0 + (t1 - t0) / 2, t1]
    ticks.forEach((t, i) => svg.append(s('text', {
      class: 'axis-label', x: x(t), y: height - 6, 'text-anchor': i === 0 ? 'start' : i === 2 ? 'end' : 'middle',
    }, fmtHM(t))))
    series.forEach((sr, si) => {
      const d = sr.values.map((v, i) => `${i ? 'L' : 'M'}${x(times[i]).toFixed(1)},${y(v).toFixed(1)}`).join('')
      if (area && si === 0) svg.append(s('path', { class: `fill ${sr.cls}`, d: `${d}L${x(t1)},${y(0)}L${x(t0)},${y(0)}Z` }))
      svg.append(s('path', { class: `series ${sr.cls}`, d }))
    })
    overlay = s('g')
    svg.append(overlay)
    fill(wrap, svg, tip)
    if (hoverX != null) showAt(hoverX)
  }

  function showAt(px) {
    if (!geo || !data || !overlay) return
    const { times, series, format } = data
    const n = times.length
    const i = Math.max(0, Math.min(n - 1, Math.round(((px - geo.padL) / geo.plotW) * (n - 1))))
    const xx = geo.x(times[i])
    fill(overlay,
      s('line', { class: 'cursor', x1: xx, x2: xx, y1: geo.y(0), y2: 10 }),
      ...series.map((sr) => s('circle', { class: `dot ${sr.cls}`, cx: xx, cy: geo.y(sr.values[i]), r: 4 })))
    fill(tip,
      h('div', { class: 't-time' }, fmtClock(times[i])),
      series.map((sr) => h('div', { class: 't-row' }, h('span', { class: `swatch ${sr.cls}` }), sr.name, h('b', {}, format(sr.values[i])))))
    tip.hidden = false
    const tw = tip.offsetWidth
    const left = xx + 14 + tw > geo.width ? xx - 14 - tw : xx + 14
    tip.style.left = `${Math.max(0, left)}px`
  }

  wrap.addEventListener('pointermove', (e) => {
    hoverX = e.clientX - wrap.getBoundingClientRect().left
    showAt(hoverX)
  })
  wrap.addEventListener('pointerleave', () => {
    hoverX = null
    tip.hidden = true
    if (overlay) fill(overlay)
  })
  if (window.ResizeObserver) {
    let lastW = 0
    new ResizeObserver(() => {
      if (wrap.clientWidth !== lastW) {
        lastW = wrap.clientWidth
        draw()
      }
    }).observe(wrap)
  }
  return { el: wrap, set(next) { data = next; draw() } }
}

// ---------- device and link actions ----------

const DEVICE_ACTIONS = {
  kick: {
    label: '断开',
    icon: 'unplug',
    title: '断开这台设备？',
    body: ['服务器会关闭它的连接，它正在用的连接也会结束。', '设备一般会马上自动重连；要让它连不上，请用「禁用」。'],
    done: '已断开',
  },
  block: {
    label: '禁用',
    icon: 'ban',
    danger: true,
    title: '禁用这台设备？',
    body: ['服务器会立即断开它，之后它每次连接都会被拒绝，直到你重新启用。'],
    done: '已禁用',
  },
  unblock: {
    label: '启用',
    icon: 'check',
    title: '启用这台设备？',
    body: ['它下次连接时可以正常登录。'],
    done: '已启用',
  },
  forget: {
    label: '删除',
    icon: 'trash',
    danger: true,
    title: '删除这台设备的登记？',
    body: ['登记记录和推送登记会被清除。设备以后再连接时，会被当作新设备重新登记。', '要让它连不上，请用「禁用」。'],
    done: '已删除',
  },
}

function actionsFor(d) {
  if (d.blockedAt) return ['unblock', 'forget']
  return d.online ? ['kick', 'block'] : ['block', 'forget']
}

async function deviceAction(device, action) {
  const spec = DEVICE_ACTIONS[action]
  const role = ROLE[device.role] || '设备'
  const alias = aliasOf(device.id)
  const ok = await confirmDialog({
    title: spec.title,
    body: [`${role}${alias ? `「${alias}」` : ''}`, { mono: device.id }, ...spec.body],
    confirm: spec.label,
    danger: spec.danger,
    iconName: spec.icon,
  })
  if (!ok) return
  try {
    const result = await api(`devices/${encodeURIComponent(device.id)}/${action}`, { method: 'POST', body: {} })
    toast(result.changed ? spec.done : '没有变化，状态已是最新')
    if (action === 'forget' && result.changed && state.drawer === device.id) closeDrawer()
  } catch (e) {
    if (!(e instanceof LoginRequired)) toast(`操作失败：${e.message}`, 'error')
  }
  refresh(true)
}

async function closeLink(link) {
  const ok = await confirmDialog({
    title: '断开这条连接？',
    body: [{ mono: link.id }, '手机和电脑都会保持在线，手机通常会自动重新连接。'],
    confirm: '断开',
    iconName: 'unlink',
  })
  if (!ok) return
  try {
    const result = await api(`links/${encodeURIComponent(link.id)}/close`, { method: 'POST', body: {} })
    toast(result.changed ? '已断开' : '连接已经结束')
  } catch (e) {
    if (!(e instanceof LoginRequired)) toast(`操作失败：${e.message}`, 'error')
  }
  refresh(true)
}

function actionButtons(d, { small = true, labels = false } = {}) {
  return actionsFor(d).map((action) => {
    const spec = DEVICE_ACTIONS[action]
    return h('button', {
      class: `btn${small ? ' small' : ''}${labels ? '' : ' icon-only'}${spec.danger ? ' danger' : ''}`, type: 'button',
      title: spec.label, 'aria-label': spec.label,
      onclick: (e) => { e.stopPropagation(); deviceAction(d, action) },
    }, icon(spec.icon, small ? 'sm' : ''), labels ? spec.label : null)
  })
}

// ---------- shared view pieces ----------

function card(title, body, { iconName, extra, sub, foot, flush } = {}) {
  return h('section', { class: 'card' },
    h('div', { class: 'card-head' },
      h('h2', {}, iconName ? icon(iconName) : null, title),
      sub ? h('span', { class: 'sub' }, sub) : null,
      extra ? h('div', { class: 'head-actions' }, extra) : null),
    h('div', { class: `card-body${flush ? ' flush' : ''}` }, body),
    foot ? h('div', { class: 'card-foot' }, foot) : null)
}

function kv(rows) {
  return h('dl', { class: 'kv' }, rows.filter(Boolean).map(([k, v]) => [h('dt', {}, k), h('dd', {}, v)]))
}

function countTable(map, labels, empty, kind = '') {
  const entries = Object.entries(map || {}).filter(([, n]) => n > 0).sort((a, b) => b[1] - a[1])
  if (!entries.length) return h('p', { class: 'muted' }, empty)
  const top = entries[0][1]
  return h('table', { class: 'compact' },
    h('tbody', {}, entries.map(([key, n]) => h('tr', {},
      h('td', {},
        labels && labels[key] ? labels[key] : key,
        labels && labels[key] ? h('span', { class: 'faint mono' }, `  ${key}`) : null,
        h('span', { class: `count-bar ${kind}` }, h('span', { style: { width: `${Math.max(2, (n / top) * 100)}%` } }))),
      h('td', { class: 'num' }, fmtCount(n))))))
}

function loading(container) {
  fill(container, state.error
    ? emptyState('alert', '加载失败', state.error)
    : h('div', { class: 'empty' }, h('div', { class: 'empty-sub' }, '加载中…')))
}

function stepper(stage) {
  const [text, step] = STAGE[stage] || [stage, 0]
  const done = step >= 4
  return h('span', { class: `stepper${done ? ' done' : ''}`, title: text },
    h('span', { class: `steps${done ? ' done' : ''}` }, [1, 2, 3, 4].map((i) => h('i', { class: i <= step ? 'on' : null }))),
    h('span', { class: 'label' }, text))
}

function eventMatchesDevice(e, id) {
  const a = e.attrs || {}
  return DEVICE_ATTRS.some((key) => a[key] === id)
}

function eventRow(e, { compact = false, fresh = false } = {}) {
  const [label, ic] = EVENTS[e.msg] || [e.msg, 'activity']
  return h('li', { class: `event${compact ? ' compact' : ''}${fresh ? ' fresh' : ''}` },
    h('time', { datetime: new Date(e.time).toISOString(), title: fmtDate(e.time) }, fmtClock(e.time)),
    compact ? null : h('span', { class: `level ${e.level}` }, LEVELS[e.level] || e.level),
    h('div', {},
      h('span', { class: `msg ${e.level}`, title: e.msg }, icon(ic, 'sm'), label),
      h('span', { class: 'attrs' }, attrEntries(e.attrs).map(([key, value]) => attr(key, value)))))
}

function attrEntries(attrs) {
  const rank = (key) => {
    const i = ATTR_ORDER.indexOf(key)
    return i < 0 ? ATTR_ORDER.length : i
  }
  return Object.entries(attrs || {})
    // push=false and changed=true say nothing worth a chip.
    .filter(([key, value]) => !(key === 'push' && value === false) && !(key === 'changed' && value === true))
    .sort(([a], [b]) => rank(a) - rank(b) || a.localeCompare(b))
}

function attr(key, value) {
  let shown = value
  if (key === 'role') shown = ROLE[value] || value
  else if (key === 'code' || key === 'result') shown = codeText(String(value))
  else if (key === 'reason') shown = REASONS[value] || value
  else if (key === 'changed') shown = value ? '是' : '无变化'
  else if (typeof value === 'boolean') shown = value ? '是' : '否'
  const text = String(shown)
  let content = text
  if (DEVICE_ATTRS.includes(key) && text.length > 16) {
    const alias = aliasOf(text)
    content = h('button', {
      class: 'ref', type: 'button', title: `${text}\n点击查看设备`,
      onclick: (e) => { e.stopPropagation(); openDevice(text) },
    }, alias || shortId(text))
  } else if (key === 'link' && text.length > 16) {
    content = idChip(text, '连接 ID')
  }
  return h('span', { class: 'attr' }, h('b', {}, ATTRS[key] || key), content)
}

// ---------- views ----------

const views = {
  overview: {
    mount(main) {
      this.health = h('div')
      this.kpis = h('div', { class: 'grid kpis' })
      this.chart = lineChart()
      this.chartSeg = h('div', { class: 'segmented', role: 'group', 'aria-label': '图表' })
      this.legend = h('div', { class: 'legend' })
      this.capacity = h('div')
      this.recent = h('div')
      this.active = h('div')
      this.activeSub = h('span', { class: 'sub' })
      this.cols = h('div', { class: 'cols' })
      main.append(
        this.health,
        this.kpis,
        h('div', { class: 'grid row-2-1' },
          card('最近 15 分钟', h('div', {}, this.chart.el, h('div', { class: 'card-foot-inline' }, this.legend)), { iconName: 'chart', extra: this.chartSeg }),
          card('容量', this.capacity, { iconName: 'gauge' })),
        h('div', { class: 'grid row-2-1' },
          card('最近事件', this.recent, { iconName: 'activity', flush: true, extra: h('button', { class: 'link-btn', type: 'button', onclick: () => go('events') }, '全部事件', icon('chevron', 'sm')) }),
          card('活跃连接', this.active, { iconName: 'link', flush: true, extra: h('button', { class: 'link-btn', type: 'button', onclick: () => go('links') }, '全部', icon('chevron', 'sm')) })),
        this.cols)
    },
    update() {
      const o = state.overview
      if (!o) {
        loading(this.health)
        return
      }
      const info = o.info
      const uptime = now() - o.startedAt
      const hs = state.history
      const rateNow = currentRate()

      // Health banner.
      const issues = []
      if (state.error) issues.push(['danger', `刷新失败：${state.error}`])
      if (o.app.enabled && o.app.problem) issues.push(['warn', `App 发布：${APP_PROBLEMS[o.app.problem] || o.app.problem}`])
      const since = now() - 15 * 60_000
      const recentBad = state.events.filter((e) => e.time >= since && LEVEL_RANK[e.level] >= 2)
      const recentErrors = recentBad.filter((e) => e.level === 'error').length
      if (recentBad.length) issues.push([recentErrors ? 'danger' : 'warn', `最近 15 分钟有 ${recentBad.length} 条${recentErrors ? '错误或' : ''}警告`])
      const sockets = o.live.sockets || 0
      if (info.maxSockets && sockets / info.maxSockets >= 0.8) issues.push(['warn', `连接数已用 ${Math.round((sockets / info.maxSockets) * 100)}%`])
      const level = issues.some(([k]) => k === 'danger') ? 'danger' : issues.length ? 'warn' : ''
      fill(this.health, h('section', { class: `health ${level}` },
        h('div', { class: 'health-icon' }, icon(level ? 'alert' : 'check-circle', 'lg')),
        h('div', { class: 'health-text' },
          h('div', { class: 'health-title' }, level ? '有需要留意的情况' : '服务器运行正常'),
          issues.length
            ? h('ul', { class: 'health-issues' }, issues.map(([, text]) => h('li', {}, text)))
            : h('p', { class: 'health-issues' }, `${fmtCount(o.live.computers + o.live.phones)} 台设备在线，${fmtCount(o.live.readyLinks)} 条加密连接正在转发`)),
        h('dl', { class: 'health-meta' },
          h('div', {}, h('dt', {}, '版本'), h('dd', {}, info.version || '—')),
          h('div', { title: `启动于 ${fmtDate(o.startedAt)}` }, h('dt', {}, '已运行'), h('dd', {}, fmtDuration(uptime))),
          h('div', { class: 'hide-small' }, h('dt', {}, '累计转发'), h('dd', {}, fmtBytes(o.totals.bytes))))))

      // KPI cards.
      const kpi = (label, iconName, color, value, unit, sub, values, onclick) => h('div', {
        class: 'card kpi', role: onclick ? 'button' : null, tabindex: onclick ? 0 : null,
        onclick, onkeydown: onclick ? (e) => { if (e.key === 'Enter') onclick() } : null,
      },
      h('div', { class: 'kpi-top' }, h('span', { class: `kpi-icon ${color}` }, icon(iconName)), h('span', { class: 'kpi-label' }, label), sparkline(values, color)),
      h('div', { class: 'kpi-value' }, value, unit ? h('small', {}, unit) : null),
      h('div', { class: 'kpi-sub' }, sub))
      const toDevices = (role) => () => {
        Object.assign(state.filter, { role, status: 'online' })
        go('devices')
      }
      const rateSeries = rates()
      fill(this.kpis,
        kpi('在线电脑', 'monitor', 'blue', fmtCount(o.live.computers), '台', `已登记 ${fmtCount(o.devices.computers)} 台`, hs.map((x) => x.computers), toDevices('host')),
        kpi('在线手机', 'phone', 'violet', fmtCount(o.live.phones), '部', `已登记 ${fmtCount(o.devices.phones)} 部`, hs.map((x) => x.phones), toDevices('client')),
        kpi('活跃连接', 'link', 'teal', fmtCount(o.live.readyLinks), '条',
          o.live.links > o.live.readyLinks ? `另有 ${o.live.links - o.live.readyLinks} 条正在建立` : '手机与电脑间的加密连接', hs.map((x) => x.links), () => go('links')),
        kpi('实时吞吐', 'zap', 'accent', fmtBytes(rateNow), '/s', `累计 ${fmtCount(o.totals.frames)} 帧`, rateSeries.map((x) => x.bytes)))

      // Chart.
      const charts = [['traffic', '流量'], ['online', '在线']]
      fill(this.chartSeg, ...charts.map(([id, label]) => h('button', {
        type: 'button', 'aria-pressed': state.chart === id ? 'true' : 'false',
        onclick: () => { state.chart = id; this.update() },
      }, label)))
      if (state.chart === 'traffic') {
        this.chart.set({
          label: '转发速率', area: true, bytes: true, minMax: 1024,
          times: rateSeries.map((x) => x.t),
          series: [{ name: '转发速率', cls: 'accent', values: rateSeries.map((x) => x.bytes) }],
          format: (v, axis) => (axis ? fmtBytes(v) : fmtRate(v)),
        })
        fill(this.legend, h('span', {}, h('i', { class: 'swatch accent' }), '每秒转发的密文字节'))
      } else {
        this.chart.set({
          label: '在线设备和连接', integer: true,
          times: hs.map((x) => x.t),
          series: [
            { name: '电脑', cls: 'blue', values: hs.map((x) => x.computers) },
            { name: '手机', cls: 'violet', values: hs.map((x) => x.phones) },
            { name: '连接', cls: 'teal', values: hs.map((x) => x.links) },
          ],
          format: (v) => fmtCount(Math.round(v)),
        })
        fill(this.legend,
          h('span', {}, h('i', { class: 'swatch blue' }), '在线电脑'),
          h('span', {}, h('i', { class: 'swatch violet' }), '在线手机'),
          h('span', {}, h('i', { class: 'swatch teal' }), '活跃连接'))
      }

      // Capacity.
      const meter = (label, used, max, note) => {
        const ratio = max ? used / max : 0
        return h('div', {},
          h('div', { class: 'meter-top' }, h('span', { class: 'label' }, label),
            h('span', { class: 'value' }, fmtCount(used), h('small', {}, ` / ${fmtCount(max)}`))),
          h('div', { class: `bar${ratio >= 0.9 ? ' danger' : ratio >= 0.7 ? ' warn' : ''}` }, h('span', { style: { width: `${Math.min(100, ratio * 100)}%` } })),
          note ? h('div', { class: 'meter-note' }, note) : null)
      }
      fill(this.capacity, h('div', { class: 'meters' },
        meter('同时在线的连接', sockets, info.maxSockets, `每个地址最多 ${fmtCount(info.maxSocketsPerAddress)} 条`),
        meter('手机到电脑的连接', o.live.links, info.maxLinks),
        kv([
          ['已登记设备', `${fmtCount(o.devices.total)}（电脑 ${fmtCount(o.devices.computers)} · 手机 ${fmtCount(o.devices.phones)}）`],
          ['已禁用', o.devices.blocked ? h('button', { class: 'link-btn', type: 'button', onclick: () => { Object.assign(state.filter, { role: 'all', status: 'blocked' }); go('devices') } }, `${fmtCount(o.devices.blocked)} 台`) : '没有'],
          ['推送登记', info.push ? `${fmtCount(o.devices.push)} 部手机` : '未配置 FCM'],
        ])))

      // Recent events and active links.
      const recent = state.events.slice(0, 7)
      fill(this.recent, recent.length
        ? h('ol', { class: 'events' }, recent.map((e) => eventRow(e, { compact: true })))
        : emptyState('activity', '还没有事件', '设备上下线、连接建立和管理操作会出现在这里'))
      const links = state.links ? state.links.links.slice().sort((a, b) => (state.linkRate[b.id] || 0) - (state.linkRate[a.id] || 0)).slice(0, 6) : []
      fill(this.active, links.length
        ? h('ul', { class: 'mini-list' }, links.map((l) => h('li', {},
          h('div', { class: 'grow who' }, devRef(l.phone, 'client'), icon('arrow', 'sm faint'), devRef(l.computer, 'host')),
          l.stage === 'ready'
            ? h('span', { class: 'meta', title: `${fmtCount(l.frames)} 帧 · ${fmtBytes(l.bytes)}` }, fmtRate(state.linkRate[l.id] || 0))
            : stepper(l.stage))))
        : emptyState('link', '现在没有连接', '手机打开 Godbot 后会通过中继连到电脑'))

      // Configuration, app and totals.
      const app = o.app
      let appBody
      if (!app.enabled) {
        appBody = h('p', { class: 'muted' }, '没有配置 GODBOT_RELAY_APP_DIR，服务器不提供 App 下载。')
      } else {
        const m = app.manifest || {}
        const canDownload = app.present || (app.file && app.file.startsWith('http'))
        appBody = h('div', {},
          app.problem ? h('p', { class: 'notice error' }, icon('alert', 'sm'), APP_PROBLEMS[app.problem] || app.problem) : null,
          kv([
            ['版本', m.versionName ? [h('b', {}, String(m.versionName)), m.versionCode ? h('span', { class: 'faint' }, `（${m.versionCode}）`) : null] : '—'],
            ['文件', app.file ? [h('span', { class: 'mono' }, app.file), app.present ? h('span', { class: 'faint' }, ` · ${fmtBytes(app.size)}`) : null] : '—'],
            m.sha256 ? ['SHA-256', idChip(String(m.sha256), ' SHA-256')] : null,
            m.notes ? ['说明', String(m.notes)] : null,
          ]),
          canDownload ? h('div', { class: 'card-actions' }, h('a', { class: 'btn small', href: '../download/latest' }, icon('download', 'sm'), '下载最新 APK')) : null)
      }
      const rejected = Object.entries(o.totals.upgrades || {}).filter(([code]) => code !== '101').reduce((sum, [, n]) => sum + n, 0)
      fill(this.cols,
        card('服务器配置', kv([
          ['推送', info.push ? [pill('已开启（FCM）', 'ok'), h('span', { class: 'faint' }, ` ${fmtCount(o.devices.push)} 部手机已登记`)] : pill('未配置 FCM')],
          ['设备登记', info.persistent ? '写入 SQLite，重启后保留' : '只在内存里，重启后清空'],
          ['设备保留', info.deviceTtlDays ? `${info.deviceTtlDays} 天未出现就清除` : '一直保留'],
          ['客户端地址', info.trustProxy ? '取反向代理加的 X-Forwarded-For' : '取 TCP 对端地址'],
          ['/metrics', info.metrics ? pill('开启', 'ok') : pill('关闭')],
          ['每地址每小时新设备', fmtCount(info.maxNewDevicesPerHour)],
          ['每地址每小时流量', fmtBytes(info.maxBytesPerHour)],
        ]), { iconName: 'sliders' }),
        card('App 发布', appBody, { iconName: 'package' }),
        card('累计统计', h('div', {},
          kv([
            ['接受的连接', fmtCount(o.totals.connections)],
            ['拒绝的连接请求', fmtCount(rejected)],
            ['转发', `${fmtCount(o.totals.frames)} 帧 · ${fmtBytes(o.totals.bytes)}`],
          ]),
          h('div', { class: 'gap' }),
          countTable(o.totals.forwarded, FRAMES, '还没有转发过消息'),
          info.push ? countTable(o.totals.pushes, CODES, '还没有推送') : null), { iconName: 'chart' }),
        card('错误代码', countTable(o.totals.errors, CODES, '没有出现过错误', 'danger'), { iconName: 'alert' }),
        rejected ? card('连接请求', countTable(o.totals.upgrades, UPGRADES, ''), { iconName: 'ban' }) : null)
    },
  },

  devices: {
    mount(main) {
      const f = state.filter
      this.summary = h('span', { class: 'summary' })
      this.statusSeg = h('div', { class: 'segmented', role: 'group', 'aria-label': '状态' })
      this.roleSeg = h('div', { class: 'segmented', role: 'group', 'aria-label': '类型' })
      this.body = h('div', { class: 'card' })
      this.search = h('input', {
        type: 'search', placeholder: '搜索 ID、地址或备注', value: f.q, 'aria-label': '搜索设备', 'data-page-search': '',
        oninput: (event) => { f.q = event.target.value; f.showAll = false; this.update() },
      })
      main.append(
        h('div', { class: 'toolbar' },
          h('label', { class: 'search' }, icon('search'), this.search, h('kbd', {}, '/')),
          this.statusSeg, this.roleSeg, this.summary),
        this.body)
    },
    update() {
      const data = state.devices
      if (!data) return loading(this.body)
      const f = state.filter
      const all = data.devices
      const byRole = all.filter((d) => f.role === 'all' || d.role === f.role)
      const counts = { all: byRole.length, online: 0, offline: 0, blocked: 0 }
      for (const d of byRole) counts[deviceStatus(d)]++
      const seg = (el, key, options) => fill(el, ...options.map(([value, label, count]) => h('button', {
        type: 'button', 'aria-pressed': f[key] === value ? 'true' : 'false',
        onclick: () => { f[key] = value; f.showAll = false; this.update() },
      }, label, count == null ? null : h('span', { class: 'count' }, fmtCount(count)))))
      seg(this.statusSeg, 'status', [['all', '全部', counts.all], ['online', '在线', counts.online], ['offline', '离线', counts.offline], ['blocked', '已禁用', counts.blocked]])
      seg(this.roleSeg, 'role', [['all', '全部类型'], ['host', '电脑'], ['client', '手机']])

      const q = f.q.trim().toLowerCase()
      let rows = byRole.filter((d) => {
        if (f.status !== 'all' && deviceStatus(d) !== f.status) return false
        return !q || d.id.toLowerCase().includes(q) || (d.address || '').toLowerCase().includes(q) || aliasOf(d.id).toLowerCase().includes(q)
      })
      if (f.sort) {
        const statusRank = { online: 0, offline: 1, blocked: 2 }
        const key = {
          name: (d) => (aliasOf(d.id) || `~${d.id}`).toLowerCase(),
          status: (d) => statusRank[deviceStatus(d)],
          lastSeen: (d) => -(d.online ? now() : d.lastSeen || 0),
          firstSeen: (d) => -(d.firstSeen || 0),
          links: (d) => -d.links,
          address: (d) => d.address || '~',
        }[f.sort]
        rows = rows.slice().sort((a, b) => {
          const x = key(a)
          const y = key(b)
          return (x < y ? -1 : x > y ? 1 : 0) * f.dir
        })
      }
      const online = all.filter((d) => d.online).length
      this.summary.textContent = `共 ${fmtCount(data.total)} 台 · 在线 ${online}` + (data.total > all.length ? ` · 只列出前 ${all.length} 台` : '')
      if (!rows.length) {
        fill(this.body, all.length
          ? emptyState('search', '没有符合条件的设备', '换个关键词，或者清除上面的筛选条件')
          : emptyState('monitor', '还没有设备登记过', '在 Godbot 的 设置 → 手机 里生成二维码，手机扫码配对后，电脑和手机都会出现在这里'))
        return
      }
      const shown = f.showAll ? rows : rows.slice(0, ROW_LIMIT)
      const th = (label, key, cls) => h('th', { class: cls || null, 'aria-sort': f.sort === key ? (f.dir > 0 ? 'ascending' : 'descending') : null },
        key ? h('button', {
          class: `sort${f.sort === key ? ' active' : ''}`, type: 'button',
          onclick: () => {
            if (f.sort === key) {
              if (f.dir > 0) f.dir = -1
              else f.sort = ''
            } else {
              f.sort = key
              f.dir = 1
            }
            this.update()
          },
        }, label, h('span', { class: 'arrow' }, f.sort === key && f.dir < 0 ? '▼' : '▲')) : label)
      fill(this.body,
        h('div', { class: 'table-wrap' }, h('table', { class: 'data' },
          h('thead', {}, h('tr', {},
            th('设备', 'name'), th('类型', null, 'hide-small'), th('状态', 'status'), th('地址', 'address', 'hide-narrow'),
            th('最后在线', 'lastSeen'), th('首次登记', 'firstSeen', 'hide-narrow'), th('推送', null, 'hide-narrow'), th('连接', 'links'), h('th', {}, h('span', { class: 'sr-only' }, '操作')))),
          h('tbody', {}, shown.map((d) => {
            const alias = aliasOf(d.id)
            return h('tr', {
              class: `clickable${d.online || d.blockedAt ? '' : ' dim'}${state.drawer === d.id ? ' selected' : ''}`,
              onclick: () => openDevice(d.id),
            },
            h('td', {}, h('div', { class: 'who' },
              avatar(d.role, { online: d.online }),
              h('div', { class: 'who-text' },
                h('span', { class: `who-name${alias ? '' : ' mono'}`, title: d.id }, alias || shortId(d.id)),
                alias ? h('span', { class: 'who-sub' }, shortId(d.id)) : (d.known ? null : h('span', { class: 'who-sub' }, '未登记'))))),
            h('td', { class: 'nowrap hide-small' }, ROLE[d.role] || h('span', { class: 'faint' }, '未知')),
            h('td', {}, statusPill(d)),
            h('td', { class: 'mono nowrap hide-narrow' }, d.address || h('span', { class: 'faint' }, '—')),
            h('td', { class: 'nowrap' }, d.online ? '现在' : timeCell(d.lastSeen)),
            h('td', { class: 'nowrap hide-narrow' }, timeCell(d.firstSeen)),
            h('td', { class: 'nowrap hide-narrow' }, d.push
              ? h('span', { title: `更新于 ${fmtDate(d.pushUpdatedAt)}` }, pill(`${(d.pushHosts || []).length} 台电脑`, 'accent'))
              : h('span', { class: 'faint' }, '—')),
            h('td', { class: 'num' }, d.links || h('span', { class: 'faint' }, '0')),
            h('td', { class: 'actions' }, actionButtons(d)))
          })))),
        rows.length > shown.length
          ? h('div', { class: 'more-row' }, h('button', { class: 'btn small', type: 'button', onclick: () => { f.showAll = true; this.update() } }, `显示全部 ${fmtCount(rows.length)} 台`))
          : null)
    },
  },

  links: {
    mount(main) {
      this.summary = h('div', { class: 'toolbar' })
      this.body = h('div', { class: 'card' })
      main.append(this.summary, this.body)
    },
    update() {
      const data = state.links
      if (!data) return loading(this.body)
      const ready = data.links.filter((l) => l.stage === 'ready').length
      const total = data.links.reduce((sum, l) => sum + (state.linkRate[l.id] || 0), 0)
      fill(this.summary,
        pill(`已就绪 ${ready}`, 'ok'),
        data.links.length > ready ? pill(`正在建立 ${data.links.length - ready}`, 'warn') : null,
        pill(`合计 ${fmtRate(total)}`, 'accent'),
        h('span', { class: 'summary' }, '速率按相邻两次刷新的差值计算'))
      if (!data.links.length) {
        fill(this.body, emptyState('link', '现在没有连接', '手机打开 Godbot 后会经中继连到配对的电脑，连接会出现在这里'))
        return
      }
      fill(this.body, h('div', { class: 'table-wrap' }, h('table', { class: 'data' },
        h('thead', {}, h('tr', {}, ['手机', '', '电脑', '阶段', '建立于', '时长', '已转发', '速率', ''].map((label, i) =>
          h('th', { class: i === 4 || i === 6 ? 'hide-narrow' : null }, label)))),
        h('tbody', {}, data.links.map((l) => h('tr', {},
          h('td', {}, devRef(l.phone, 'client')),
          h('td', { class: 'arrow-cell', 'aria-hidden': 'true' }, icon('arrow', 'sm')),
          h('td', {}, devRef(l.computer, 'host')),
          h('td', {}, stepper(l.stage)),
          h('td', { class: 'nowrap hide-narrow' }, h('span', { title: fmtDate(l.created) }, fmtClock(l.created))),
          h('td', { class: 'nowrap' }, fmtDuration(now() - l.created)),
          h('td', { class: 'nowrap num hide-narrow' }, `${fmtCount(l.frames)} 帧 · ${fmtBytes(l.bytes)}`),
          h('td', { class: 'nowrap num' }, state.linkRate[l.id] != null ? fmtRate(state.linkRate[l.id]) : h('span', { class: 'faint' }, '—')),
          h('td', { class: 'actions' }, h('button', { class: 'btn small', type: 'button', title: '断开这条连接', onclick: () => closeLink(l) }, icon('unlink', 'sm'), '断开'))))))))
    },
  },

  events: {
    mount(main) {
      const f = state.eventFilter
      this.summary = h('span', { class: 'summary' })
      this.levelSeg = h('div', { class: 'segmented', role: 'group', 'aria-label': '级别' })
      this.pauseBtn = h('button', { class: 'btn small', type: 'button', onclick: () => this.togglePause() })
      this.body = h('div', { class: 'card' })
      this.rendered = state.lastSeq
      this.frozen = null
      main.append(
        h('div', { class: 'toolbar' },
          h('label', { class: 'search' }, icon('search'), h('input', {
            type: 'search', placeholder: '搜索事件、设备 ID、备注或地址', value: f.q, 'aria-label': '搜索事件', 'data-page-search': '',
            oninput: (event) => { f.q = event.target.value; this.update() },
          }), h('kbd', {}, '/')),
          this.levelSeg,
          this.pauseBtn,
          h('button', { class: 'btn small', type: 'button', title: '把筛选后的事件下载为 JSON', onclick: () => this.export() }, icon('download', 'sm'), '导出'),
          this.summary),
        this.body)
      if (f.paused) this.frozen = state.events.slice()
    },
    togglePause() {
      const f = state.eventFilter
      f.paused = !f.paused
      this.frozen = f.paused ? state.events.slice() : null
      this.update()
    },
    filtered() {
      const f = state.eventFilter
      const q = f.q.trim().toLowerCase()
      const min = LEVEL_RANK[f.level] || 0
      return (this.frozen || state.events).filter((e) => {
        if ((LEVEL_RANK[e.level] || 0) < min) return false
        if (!q) return true
        const values = Object.values(e.attrs || {}).map(String)
        const text = [e.msg, (EVENTS[e.msg] || [''])[0], ...values, ...values.map(aliasOf)].join(' ').toLowerCase()
        return text.includes(q)
      })
    },
    export() {
      const rows = this.filtered()
      const blob = new Blob([JSON.stringify(rows, null, 2)], { type: 'application/json' })
      const url = URL.createObjectURL(blob)
      const stamp = new Date().toISOString().slice(0, 19).replace(/[-:T]/g, '')
      const a = h('a', { href: url, download: `godbot-relay-events-${stamp}.json` })
      document.body.append(a)
      a.click()
      a.remove()
      setTimeout(() => URL.revokeObjectURL(url), 1000)
      toast(`已导出 ${rows.length} 条事件`)
    },
    update() {
      const f = state.eventFilter
      const source = this.frozen || state.events
      const counts = [0, 0, 0, 0]
      for (const e of source) {
        const r = LEVEL_RANK[e.level] || 0
        for (let i = 0; i <= r; i++) counts[i]++
      }
      fill(this.levelSeg, ...[['debug', '全部', 0], ['info', '信息以上', 1], ['warn', '警告', 2], ['error', '错误', 3]].map(([value, label, i]) => h('button', {
        type: 'button', 'aria-pressed': f.level === value ? 'true' : 'false',
        onclick: () => { f.level = value; this.update() },
      }, label, h('span', { class: 'count' }, fmtCount(counts[i])))))
      const pending = this.frozen ? state.events.filter((e) => e.seq > (this.frozen[0] ? this.frozen[0].seq : 0)).length : 0
      fill(this.pauseBtn, icon(f.paused ? 'play' : 'pause', 'sm'), f.paused ? `继续${pending ? `（${pending} 条新）` : ''}` : '暂停')
      this.pauseBtn.title = f.paused ? '恢复实时滚动' : '暂停滚动，方便查看'
      const rows = this.filtered()
      this.summary.textContent = `最近 ${source.length} 条${f.paused ? ' · 已暂停' : ''}`
      if (!rows.length) {
        fill(this.body, source.length
          ? emptyState('search', '没有符合条件的事件', '换个关键词或级别试试')
          : emptyState('activity', '还没有事件', '设备上下线、连接建立和管理操作会出现在这里'))
        return
      }
      const list = h('ol', { class: 'events' })
      let day = ''
      for (const e of rows.slice(0, 500)) {
        const d = fmtDay(e.time)
        if (d !== day) {
          day = d
          list.append(h('li', { class: 'day' }, d))
        }
        list.append(eventRow(e, { fresh: !this.frozen && e.seq > this.rendered }))
      }
      if (!this.frozen) this.rendered = state.lastSeq
      fill(this.body, list)
    },
  },
}

// ---------- device drawer ----------

function openDevice(id) {
  if (state.drawer === id && shell.drawer) return
  state.drawer = id
  renderDrawer(true)
  if (state.page === 'devices') views.devices.update()
}

function closeDrawer() {
  if (!state.drawer && !shell.drawer) return
  state.drawer = ''
  if (shell.drawer) {
    document.removeEventListener('keydown', shell.drawer.onKey, true)
    shell.drawer.el.remove()
    const back = shell.drawer.previous
    shell.drawer = null
    if (back && back.isConnected && back.focus) back.focus()
  }
  if (shell.active && state.page === 'devices') views.devices.update()
}

function renderDrawer(full = false) {
  if (!state.drawer) return
  const id = state.drawer
  if (!shell.drawer || full) {
    if (shell.drawer) {
      document.removeEventListener('keydown', shell.drawer.onKey, true)
      shell.drawer.el.remove()
    }
    const head = h('div', { class: 'drawer-head' })
    const body = h('div', { class: 'drawer-body' })
    const foot = h('div', { class: 'drawer-foot' })
    const panel = h('aside', { class: 'drawer', role: 'dialog', 'aria-modal': 'true', 'aria-label': '设备详情' }, head, body, foot)
    const el = h('div', { class: 'drawer-layer', onclick: (e) => { if (e.target === el) closeDrawer() } }, panel)
    const onKey = (e) => {
      if (e.key === 'Escape' && !state.modal && !shell.palette) {
        e.stopPropagation()
        if (e.target.tagName === 'INPUT' && e.target.value) return
        closeDrawer()
      }
    }
    shell.drawer = { el, head, body, foot, onKey, previous: shell.drawer ? shell.drawer.previous : document.activeElement, editing: false }
    document.body.append(el)
    document.addEventListener('keydown', onKey, true)
    renderDrawerHead()
    const close = head.querySelector('[data-close]')
    if (close) close.focus()
  }
  const { body, foot, head } = shell.drawer
  if (!full && !shell.drawer.editing && !head.contains(document.activeElement)) renderDrawerHead()
  const d = findDevice(id)
  const scroll = body.scrollTop
  if (!d) {
    fill(body, emptyState('search', '找不到这台设备', state.devices ? '它可能刚被删除，或者不在列出的前 1000 台里。' : '加载中…'))
    fill(foot, h('button', { class: 'btn', type: 'button', onclick: closeDrawer }, '关闭'))
    return
  }
  const links = state.links ? state.links.links.filter((l) => l.phone === id || l.computer === id) : []
  const evts = state.events.filter((e) => eventMatchesDevice(e, id)).slice(0, 12)
  const pushHosts = d.pushHosts || []
  fill(body,
    h('div', { class: 'section' },
      h('h3', {}, '状态'),
      kv([
        ['状态', statusPill(d)],
        d.online ? ['上线于', fmtDate(d.since)] : ['最后在线', d.lastSeen ? [fmtAgo(d.lastSeen), h('span', { class: 'faint' }, ` · ${fmtDate(d.lastSeen)}`)] : '—'],
        ['地址', d.address ? h('span', { class: 'mono' }, d.address) : h('span', { class: 'faint' }, d.online ? '—' : '离线时不记录')],
        ['首次登记', d.firstSeen ? fmtDate(d.firstSeen) : '—'],
        ['登记', d.known ? '已登记' : '只有禁用记录'],
        d.blockedAt ? ['禁用于', fmtDate(d.blockedAt)] : null,
      ])),
    h('div', { class: 'section' },
      h('h3', {}, `当前连接 · ${links.length}`),
      links.length
        ? h('ul', { class: 'mini-list' }, links.map((l) => {
          const other = l.phone === id ? l.computer : l.phone
          return h('li', {},
            h('div', { class: 'grow' }, devRef(other, l.phone === id ? 'host' : 'client')),
            stepper(l.stage),
            h('span', { class: 'meta', title: `${fmtCount(l.frames)} 帧 · ${fmtBytes(l.bytes)}` }, fmtDuration(now() - l.created)),
            h('button', { class: 'btn small ghost icon-only', type: 'button', title: '断开这条连接', 'aria-label': '断开这条连接', onclick: () => closeLink(l) }, icon('unlink', 'sm')))
        }))
        : h('p', { class: 'muted' }, d.online ? '没有正在进行的连接' : '设备离线')),
    d.role === 'client' || d.push ? h('div', { class: 'section' },
      h('h3', {}, '推送'),
      d.push
        ? h('div', {},
          h('p', { class: 'muted' }, `已登记推送 · 更新于 ${fmtAgo(d.pushUpdatedAt)}，可以收到这些电脑的通知：`),
          pushHosts.length ? h('ul', { class: 'mini-list' }, pushHosts.map((hid) => h('li', {}, devRef(hid, 'host')))) : h('p', { class: 'faint' }, '没有允许推送的电脑'))
        : h('p', { class: 'muted' }, '没有登记推送')) : null,
    h('div', { class: 'section' },
      h('h3', {}, '最近事件'),
      evts.length
        ? h('ol', { class: 'events' }, evts.map((e) => eventRow(e, { compact: true })))
        : h('p', { class: 'muted' }, '服务器内存里没有它的事件'),
      h('p', {}, h('button', {
        class: 'link-btn', type: 'button',
        onclick: () => { state.eventFilter.q = id; state.eventFilter.level = 'debug'; closeDrawer(); if (state.page === 'events') mountPage(); else go('events') },
      }, '在事件页查看', icon('chevron', 'sm')))))
  body.scrollTop = scroll
  fill(foot, ...actionButtons(d, { small: false, labels: true }), h('span', { class: 'spacer' }), h('button', { class: 'btn ghost', type: 'button', onclick: closeDrawer }, '关闭'))
}

function renderDrawerHead() {
  if (!shell.drawer) return
  const id = state.drawer
  const d = findDevice(id) || { id, role: '' }
  const alias = aliasOf(id)
  const roleText = ROLE[d.role] || '设备'
  const editing = shell.drawer.editing
  let form = null
  if (editing) {
    const input = h('input', { class: 'field', value: alias, placeholder: `给这台${roleText}起个名字`, maxlength: 40, 'aria-label': '备注名' })
    const save = () => {
      setAlias(id, input.value)
      shell.drawer.editing = false
      renderDrawerHead()
      views[state.page].update()
      toast(input.value.trim() ? '已保存备注' : '已清除备注')
    }
    input.addEventListener('keydown', (e) => {
      if (e.key === 'Enter') save()
      if (e.key === 'Escape' && !input.value) { shell.drawer.editing = false; renderDrawerHead() }
    })
    form = h('div', {},
      h('div', { class: 'alias-form' }, input,
        h('button', { class: 'btn primary small', type: 'button', onclick: save }, '保存'),
        h('button', { class: 'btn small', type: 'button', onclick: () => { shell.drawer.editing = false; renderDrawerHead() } }, '取消')),
      h('p', { class: 'meter-note' }, '备注只保存在这个浏览器里。'))
    requestAnimationFrame(() => { input.focus(); input.select() })
  }
  fill(shell.drawer.head,
    h('div', { class: 'drawer-title' },
      avatar(d.role, { size: 'lg', online: d.online }),
      h('div', { class: 'who-text' },
        h('span', { class: 'who-name' }, alias || `未命名的${roleText}`),
        h('span', { class: 'faint' }, alias ? roleText : '点铅笔可以设置备注名')),
      h('button', { class: 'btn ghost icon-only', type: 'button', title: '设置备注', 'aria-label': '设置备注', onclick: () => { shell.drawer.editing = !editing; renderDrawerHead() } }, icon('pencil')),
      h('button', { class: 'btn ghost icon-only', type: 'button', title: '关闭（Esc）', 'aria-label': '关闭', 'data-close': '', onclick: closeDrawer }, icon('x'))),
    h('div', { class: 'drawer-id' }, h('code', {}, id),
      h('button', { class: 'btn ghost small icon-only', type: 'button', title: '复制设备 ID', 'aria-label': '复制设备 ID', onclick: () => copy(id, '设备 ID') }, icon('copy', 'sm'))),
    form)
}

// ---------- command palette ----------

function openPalette() {
  if (shell.palette || !shell.active) return
  let query = ''
  let selected = 0
  let items = []
  const input = h('input', { type: 'text', placeholder: '搜索设备（ID、备注、地址）或输入命令…', 'aria-label': '搜索', autocomplete: 'off', spellcheck: 'false' })
  const list = h('ul', { class: 'palette-list', role: 'listbox' })
  let closeFn = null

  const commands = () => [
    ...PAGES.map((p, i) => ({ group: '页面', icon: p.icon, label: `前往${p.label}`, keys: p.id, hint: String(i + 1), run: () => go(p.id) })),
    { group: '操作', icon: 'refresh', label: '立即刷新', keys: 'refresh reload', hint: 'R', run: () => refresh(true) },
    { group: '操作', icon: state.live ? 'pause' : 'play', label: state.live ? '暂停自动刷新' : '恢复自动刷新', keys: 'live pause auto', hint: 'L', run: toggleLive },
    ...THEMES.map(([id, label, ic]) => ({ group: '操作', icon: ic, label: `主题：${label}`, keys: `theme ${id}`, hint: state.theme === id ? '当前' : '', run: () => setTheme(id) })),
    { group: '操作', icon: 'ban', label: '查看已禁用的设备', keys: 'blocked', run: () => { Object.assign(state.filter, { status: 'blocked', role: 'all' }); if (state.page === 'devices') mountPage(); else go('devices') } },
    { group: '操作', icon: 'alert', label: '查看警告和错误', keys: 'warn error', run: () => { Object.assign(state.eventFilter, { level: 'warn', q: '' }); if (state.page === 'events') mountPage(); else go('events') } },
    { group: '操作', icon: 'keyboard', label: '键盘快捷键', keys: 'shortcuts help', hint: '?', run: showShortcuts },
    { group: '操作', icon: 'logout', label: '退出登录', keys: 'logout', run: logout },
  ]

  const deviceItems = (q) => {
    const devices = state.devices ? state.devices.devices : []
    const matches = q
      ? devices.filter((d) => d.id.toLowerCase().includes(q) || aliasOf(d.id).toLowerCase().includes(q) || (d.address || '').toLowerCase().includes(q))
      : devices.filter((d) => d.online)
    return matches.slice(0, q ? 8 : 5).map((d) => {
      const alias = aliasOf(d.id)
      return {
        group: q ? '设备' : '在线设备',
        node: avatar(d.role, { size: 'sm', online: d.online }),
        label: alias ? `${alias} · ${shortId(d.id)}` : d.id,
        hint: `${ROLE[d.role] || '设备'} · ${d.blockedAt ? '已禁用' : d.online ? '在线' : '离线'}`,
        run: () => openDevice(d.id),
      }
    })
  }

  const build = () => {
    const q = query.trim().toLowerCase()
    const cmds = commands().filter((c) => !q || c.label.toLowerCase().includes(q) || c.keys.includes(q))
    items = [...deviceItems(q), ...cmds]
    if (q.length >= 2) items.push({ group: '搜索', icon: 'activity', label: `在事件中搜索「${query.trim()}」`, run: () => { Object.assign(state.eventFilter, { q: query.trim(), level: 'debug' }); if (state.page === 'events') mountPage(); else go('events') } })
    selected = Math.min(selected, Math.max(0, items.length - 1))
    draw()
  }

  const draw = () => {
    if (!items.length) {
      fill(list, h('li', { class: 'palette-empty' }, '没有匹配的设备或命令'))
      return
    }
    const nodes = []
    let group = ''
    items.forEach((item, i) => {
      if (item.group !== group) {
        group = item.group
        nodes.push(h('li', { class: 'palette-group', role: 'presentation' }, group))
      }
      nodes.push(h('li', {
        class: 'palette-item', role: 'option', id: `pal-${i}`, 'aria-selected': i === selected ? 'true' : 'false',
        onmousemove: () => { if (selected !== i) { selected = i; draw() } },
        onclick: () => runItem(i),
      }, item.node || icon(item.icon), h('span', { class: 'label' }, item.label), item.hint ? h('span', { class: 'hint' }, item.hint) : null))
    })
    fill(list, ...nodes)
    input.setAttribute('aria-activedescendant', `pal-${selected}`)
    const el = list.querySelector('[aria-selected="true"]')
    if (el && el.scrollIntoView) el.scrollIntoView({ block: 'nearest' })
  }

  const runItem = (i) => {
    const item = items[i]
    if (!item) return
    closeFn(false)
    item.run()
  }

  input.addEventListener('input', () => { query = input.value; selected = 0; build() })
  input.addEventListener('keydown', (e) => {
    if (e.key === 'ArrowDown') { e.preventDefault(); selected = (selected + 1) % Math.max(1, items.length); draw() }
    else if (e.key === 'ArrowUp') { e.preventDefault(); selected = (selected - 1 + items.length) % Math.max(1, items.length); draw() }
    else if (e.key === 'Enter') { e.preventDefault(); runItem(selected) }
  })

  const { close } = layer('palette-layer', (close) => {
    closeFn = close
    return h('div', { class: 'palette', role: 'dialog', 'aria-modal': 'true', 'aria-label': '快速跳转' },
      h('div', { class: 'palette-input' }, icon('search', 'lg'), input, h('kbd', {}, 'Esc')),
      list,
      h('div', { class: 'palette-foot' },
        h('span', {}, h('kbd', {}, '↑'), h('kbd', {}, '↓'), '选择'),
        h('span', {}, h('kbd', {}, '↵'), '打开'),
        h('span', {}, h('kbd', {}, 'Esc'), '关闭')))
  }, () => { shell.palette = null })
  // The palette is not a confirmation: let the page keep refreshing under it.
  state.modal = false
  shell.palette = { close }
  build()
  input.focus()
}

function showShortcuts() {
  const mod = navigator.platform.includes('Mac') ? '⌘' : 'Ctrl'
  const rows = [
    ['快速跳转、搜索设备', [mod, 'K']],
    ['切换到 概览 / 设备 / 连接 / 事件', ['1', '–', '4']],
    ['聚焦当前页的搜索框', ['/']],
    ['立即刷新', ['R']],
    ['暂停或恢复自动刷新', ['L']],
    ['切换主题', ['T']],
    ['关闭详情或对话框', ['Esc']],
  ]
  layer('', (close) => h('div', { class: 'modal', role: 'dialog', 'aria-modal': 'true', 'aria-labelledby': 'keys-title' },
    h('div', { class: 'modal-top' },
      h('div', { class: 'modal-icon' }, icon('keyboard', 'lg')),
      h('div', { class: 'spacer' },
        h('h2', { id: 'keys-title' }, '键盘快捷键'),
        h('dl', { class: 'shortcuts' }, rows.map(([label, keys]) => [h('dt', {}, label), h('dd', {}, keys.map((k) => (k === '–' ? h('span', { class: 'faint' }, '–') : h('kbd', {}, k))))])))),
    h('div', { class: 'modal-actions' }, h('button', { class: 'btn primary', type: 'button', onclick: () => close(true) }, '知道了'))))
}

document.addEventListener('keydown', (e) => {
  if (!shell.active) return
  if ((e.metaKey || e.ctrlKey) && !e.altKey && e.key.toLowerCase() === 'k') {
    e.preventDefault()
    if (shell.palette) shell.palette.close(false)
    else if (!state.modal) openPalette()
    return
  }
  if (state.modal || shell.palette) return
  const t = e.target
  const typing = t && (t.tagName === 'INPUT' || t.tagName === 'TEXTAREA' || t.tagName === 'SELECT' || t.isContentEditable)
  if (e.key === 'Escape' && typing) {
    if (t.type === 'search' && t.value) return
    t.blur()
    return
  }
  if (typing || e.metaKey || e.ctrlKey || e.altKey) return
  if (/^[1-4]$/.test(e.key)) {
    closeDrawer()
    go(PAGES[Number(e.key) - 1].id)
  } else if (e.key === '/') {
    const search = shell.main.querySelector('[data-page-search]')
    e.preventDefault()
    if (search && !shell.drawer) search.focus()
    else openPalette()
  } else if (e.key === 'r' || e.key === 'R') {
    refresh(true)
  } else if (e.key === 'l' || e.key === 'L') {
    toggleLive()
  } else if (e.key === 't' || e.key === 'T') {
    cycleTheme()
  } else if (e.key === '?') {
    showShortcuts()
  }
})

// ---------- start ----------

async function start() {
  try {
    await api('session', { login: true })
    await showApp()
  } catch (e) {
    if (e.status === 401) showLogin()
    else render(h('p', { class: 'booting' }, `打不开管理页面：${e.message}`))
  }
}

start()
