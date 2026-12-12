import { Fragment, createElement as h, useCallback, useEffect, useLayoutEffect, useRef, useState } from 'react'
import { Icon } from './chat-ui.js'
import { RelayAccountPanel } from './relay-account.js'
import { GodbotModal } from './modal.js'
import { writeText } from './team-ui/copy-id.js'
import { dateLocale, hostText, t } from './team-ui/i18n.js'
import { TransferImage } from './file-transfer-image.js'
import imageMenuStyle from './file-transfer-image.css'
import style from './file-transfer.css'

const endpoint = '/api/godbot/transfers'
const chunkBytes = 1 << 20
const pollMs = 4500

function itemPath(id) {
  return '/items/' + encodeURIComponent(id)
}

function uploadPath(id) {
  return '/uploads/' + encodeURIComponent(id)
}

async function request(path, { method = 'GET', data, body, signal } = {}) {
  const response = await fetch(endpoint + path, {
    method, credentials: 'same-origin', cache: 'no-store', signal,
    headers: data === undefined
      ? body === undefined ? undefined : { 'content-type': 'application/octet-stream' }
      : { 'content-type': 'application/json' },
    body: data === undefined ? body : JSON.stringify(data),
  })
  const reply = await response.json().catch(() => null)
  if (!response.ok) {
    let message
    if (response.status === 401) message = t('Sign in to your Godbot account to use file transfer.')
    else if (response.status === 404 && path === '/state') message = t('This relay does not support file transfer yet.')
    else message = typeof reply?.error === 'string' ? hostText(reply.error) : t('Could not reach file transfer.')
    const failure = new Error(message)
    failure.status = response.status
    // 403 is also used for a revoked device. Offer sign-in only for the
    // host's signed-out reply, keeping other failures visible.
    failure.signedOut = response.status === 403 && reply?.error === 'Sign in to your Godbot account to use File Transfer.'
    throw failure
  }
  return reply
}

function deviceName(state, id) {
  if (id === state.deviceId) return t('This device')
  const device = state.devices.find(row => row.deviceId === id)
  const name = device?.name
  if (!name) return t('Device {id}', { id: id?.slice(-6) ?? '' })
  return state.devices.some(row => row.deviceId !== id && row.name === name)
    ? name + ' · ' + id.slice(-6)
    : name
}

function byteLabel(bytes) {
  let value = bytes
  const units = ['B', 'KiB', 'MiB', 'GiB', 'TiB', 'PiB']
  let unit = 0
  while (value >= 1024 && unit < units.length - 1) {
    value /= 1024
    unit++
  }
  return new Intl.NumberFormat(dateLocale(), { maximumFractionDigits: unit ? 1 : 0 }).format(value) + ' ' + units[unit]
}

function timeLabel(milliseconds) {
  const date = new Date(milliseconds)
  if (!Number.isFinite(date.getTime())) return ''
  return new Intl.DateTimeFormat(dateLocale(), { dateStyle: 'medium', timeStyle: 'short' }).format(date)
}

function action(label, onClick, props = {}) {
  return h('button', { type: 'button', onClick, ...props }, label)
}

function note(text, alert = false) {
  return h('p', { className: 'gb-modal-note', role: alert ? 'alert' : 'status' }, text)
}

function Copy({ value }) {
  const [status, setStatus] = useState('')
  const timer = useRef()
  useEffect(() => () => clearTimeout(timer.current), [])
  async function copy() {
    let next = 'Copied'
    try { await writeText(value) }
    catch { next = 'Copy failed. Select the text to copy it.' }
    setStatus(next)
    clearTimeout(timer.current)
    timer.current = setTimeout(() => setStatus(''), 1800)
  }
  return h(Fragment, null,
    action(t(status === 'Copied' ? 'Copied' : 'Copy'), copy),
    h('span', { className: 'gb-transfer-visually-hidden', role: 'status' }, status ? t(status) : ''))
}

function Settings({ state, busy, save }) {
  const [retention, setRetention] = useState(null)
  const days = retention === null ? state.retentionDays : Number(retention)
  const valid = Number.isSafeInteger(days) && days > 0
  return h('details', { className: 'gb-transfer-settings' },
    h('summary', { title: t('Transfer settings'), 'aria-label': t('Transfer settings') }, h(Icon, { name: 'sliders', size: 18 })),
    h('div', { className: 'gb-transfer-settings-body' },
      h('form', {
        className: 'gb-transfer-inline-form gb-transfer-retention',
        onSubmit: async event => {
          event.preventDefault()
          if (valid && await save(days)) setRetention(null)
        },
      },
      h('label', null, t('Retention (days)'), h('input', {
        type: 'number', min: 1, step: 1,
        value: retention ?? state.retentionDays,
        onChange: event => setRetention(event.target.value),
      })),
      h('button', { type: 'submit', disabled: busy || !valid || days === state.retentionDays }, t('Save'))),
      h('p', { className: 'gb-transfer-muted' }, t('The retention period starts when an upload completes. Changes apply to uploads completed after you save.'))))
}

function DevicePicker({ state, devices, choice, setChoice, busy }) {
  return h('label', { className: 'gb-transfer-targets' }, t('Send to'), h('select', {
    value: choice,
    disabled: busy,
    onChange: event => setChoice(event.target.value),
  },
  h('option', { value: '' }, t('All devices')),
  choice && !devices.some(device => device.deviceId === choice)
    && h('option', { value: choice, disabled: true }, t('Selected device is unavailable')),
  devices.map(device => {
    const name = deviceName(state, device.deviceId)
    return h('option', { key: device.deviceId, value: device.deviceId, disabled: !device.trusted },
      device.trusted ? name : t('{name} · Unavailable', { name }))
  })))
}

function Receipts({ item, state }) {
  if (!item.targets.length) return null
  const received = item.targets.filter(id => item.receivedBy?.[id]).length
  return h('details', { className: 'gb-transfer-receipts' },
    h('summary', null, t('Received by {count}/{total}', { count: received, total: item.targets.length })),
    h('ul', null, item.targets.map(id =>
      h('li', { key: id },
        h('span', null, deviceName(state, id)),
        h('small', null, item.receivedBy?.[id] ? t('Received') : t('Awaiting receipt'))))))
}

function TransferItem({ item, state, allDevices, onReceive, busy, showTime, onImageLoad }) {
  const [imageFailed, setImageFailed] = useState(false)
  const expired = item.expiresAt > 0 && item.expiresAt <= Date.now()
  const ready = item.localStatus === 'received'
  const receiving = item.localStatus === 'receiving'
  const own = item.senderId === state.deviceId
  const sender = deviceName(state, item.senderId)
  const delivered = item.targets.length > 0 && item.targets.every(id => item.receivedBy?.[id])
  const downloadUrl = endpoint + itemPath(item.id) + '/download'
  const fileName = item.name || t('File')
  const image = ready && item.previewable && !imageFailed
  const text = item.kind === 'text' && typeof item.text === 'string'
  return h('li', { className: 'gb-transfer-item', 'data-own': own || undefined },
    showTime && h('time', { className: 'gb-transfer-time', dateTime: new Date(item.committedAt).toISOString() },
      timeLabel(item.committedAt)),
    h('div', { className: 'gb-transfer-message' },
      h('span', { className: 'gb-transfer-avatar', title: sender, 'aria-label': sender },
        own ? h(Icon, { name: 'monitor', size: 18 }) : Array.from(sender)[0]),
      h('div', { className: 'gb-transfer-content' },
        !own && h('small', { className: 'gb-transfer-sender' }, sender),
        text && h('p', { className: 'gb-transfer-text', dir: 'auto' }, item.text),
        item.kind === 'text' && receiving && h('span', { className: 'gb-transfer-muted', role: 'status' }, t('Receiving…')),
        item.kind === 'file' && (image
          ? h(TransferImage, { src: endpoint + itemPath(item.id) + '/preview', downloadUrl, name: fileName,
            onLoad: onImageLoad, onError: () => setImageFailed(true) })
          : h('div', { className: 'gb-transfer-file' },
            h('span', { className: 'gb-transfer-file-icon' }, h(Icon, { name: 'folder', size: 22 })),
            h('div', null, h('strong', { dir: 'auto' }, fileName), h('small', null, byteLabel(item.size))),
            ready ? h('a', { className: 'gb-transfer-save', href: downloadUrl, download: fileName }, t('Save file'))
              : !expired && action(t(receiving ? 'Receiving…' : item.localStatus === 'error' ? 'Retry' : 'Receive file'),
                () => onReceive(item.id), { disabled: busy || receiving }))),
        item.error && note(hostText(item.error), true),
        item.kind === 'text' && item.localStatus === 'error' && !expired
          && action(t('Retry'), () => onReceive(item.id), { disabled: busy }),
        h('details', { className: 'gb-transfer-details' },
          h('summary', { title: t('Details'), 'aria-label': t('Details') }, h(Icon, { name: 'more', size: 15 })),
          h('div', { className: 'gb-transfer-meta' },
            h('time', null, timeLabel(item.committedAt)),
            own && h('small', null, t(delivered ? 'Received' : 'Sent')),
            item.expiresAt > 0 && h('small', null, expired ? t('Expired')
              : t('Available until {time}', { time: timeLabel(item.expiresAt) })),
            text && h(Copy, { value: item.text }),
            (allDevices || item.targets.length > 1) && h(Receipts, { item, state }))))))
}

function startsTimeGroup(item, previous) {
  if (!item.committedAt) return false
  if (!previous?.committedAt || item.committedAt - previous.committedAt >= 5 * 60_000) return true
  return new Date(item.committedAt).toDateString() !== new Date(previous.committedAt).toDateString()
}

function UploadRow({ upload, state, busy, canResume, resume, reselect, retry, cancel, progress }) {
  const staging = upload.status === 'staging'
  const uploading = upload.status === 'uploading'
  const total = Math.ceil(upload.size / chunkBytes)
  const staged = progress?.id === upload.id ? progress.nextChunk : upload.nextChunk
  return h('li', { className: 'gb-transfer-item gb-transfer-pending', 'data-own': true },
    h('div', { className: 'gb-transfer-row' },
      h('strong', null, upload.kind === 'text' ? t('Text') : upload.name || t('File')),
      h('small', null, byteLabel(upload.size))),
    h('p', { className: 'gb-transfer-muted' },
      (upload.targets ?? []).map(id => deviceName(state, id)).join(' · ')),
    h('div', { className: 'gb-transfer-row' },
      h('small', null, t(uploading ? 'Uploading…' : staging ? 'Waiting to upload' : 'Upload paused')),
      staging && progress?.id === upload.id && total > 0 && h('progress', {
        max: total, value: staged, 'aria-label': t('Preparing upload'),
      }),
      h('div', { className: 'gb-transfer-actions' },
        staging && staged >= total && action(t('Send'), () => resume(upload), { disabled: busy }),
        staging && staged < total && canResume && action(t('Resume'), () => resume(upload), { disabled: busy }),
        staging && staged < total && !canResume && upload.kind === 'file'
          && action(t('Choose original file'), () => reselect(upload), { disabled: busy }),
        !staging && !uploading && action(t('Retry'), () => retry(upload.id), { disabled: busy }),
        !uploading && action(t('Cancel'), () => cancel(upload.id), { disabled: busy }))),
    staging && staged < total && !canResume && upload.kind === 'text'
      && h('p', { className: 'gb-transfer-muted' }, t('Enter the original text below to resume.')),
    upload.error && note(hostText(upload.error), true))
}

function Composer({ canSend, text, setText, files, addFiles, removeFile, busy, send }) {
  const pick = useRef(null)
  const [dragging, setDragging] = useState(false)
  return h('form', {
    className: 'gb-transfer-composer',
    'data-dragging': dragging || undefined,
    onSubmit: event => { event.preventDefault(); send() },
    onDragOver: event => {
      if (!Array.from(event.dataTransfer.types).includes('Files')) return
      event.preventDefault()
      if (!busy && canSend) setDragging(true)
    },
    onDragLeave: event => { if (!event.currentTarget.contains(event.relatedTarget)) setDragging(false) },
    onDrop: event => {
      event.preventDefault()
      setDragging(false)
      if (!busy && canSend) addFiles(event.dataTransfer.files)
    },
  },
  h('textarea', {
    value: text, rows: 2, readOnly: busy || !canSend, placeholder: t('Type or paste text, a link, or a screenshot'),
    'aria-label': t('Transfer message'), enterKeyHint: 'send',
    onChange: event => setText(event.target.value),
    onKeyDown: event => {
      if (event.key !== 'Enter' || event.shiftKey || event.nativeEvent.isComposing || event.keyCode === 229) return
      event.preventDefault()
      if (!busy && canSend) event.currentTarget.form.requestSubmit()
    },
    onPaste: event => {
      const files = Array.from(event.clipboardData.files)
      if (files.length && !busy && canSend) {
        if (!event.clipboardData.getData('text/plain')) event.preventDefault()
        addFiles(files)
      }
    },
  }),
  files.length > 0 && h('ul', { className: 'gb-transfer-attachments' }, files.map(entry =>
    h('li', { key: entry.key },
      h('span', null, entry.file.name || t('File')),
      h('small', null, byteLabel(entry.file.size)),
      action(t('Remove'), () => removeFile(entry.key), {
        disabled: busy, 'aria-label': t('Remove {name}', { name: entry.file.name || t('File') }),
      })))),
  h('div', { className: 'gb-transfer-row' },
    h('div', { className: 'gb-transfer-actions' },
      h('input', {
        ref: pick, type: 'file', multiple: true, hidden: true,
        onChange: event => { addFiles(event.currentTarget.files); event.currentTarget.value = '' },
      }),
      action(h(Icon, { name: 'folder', size: 20 }), () => pick.current?.click(), {
        disabled: busy || !canSend, className: 'gb-transfer-attach', title: t('Attach files'), 'aria-label': t('Attach files'),
      })),
    h('button', {
      type: 'submit', className: 'gb-modal-primary',
      disabled: busy || !canSend || (!text.trim() && files.length === 0),
    }, t('Send'))))
}

function TransferWorkspace({ state, feed, refresh }) {
  const [chosenDevice, setChosenDevice] = useState(null)
  const [text, setText] = useState('')
  const [files, setFiles] = useState([])
  const [busy, setBusy] = useState(false)
  const [error, setError] = useState('')
  const [progress, setProgress] = useState(null)
  const [older, setOlder] = useState([])
  const operation = useRef(null)
  const localFiles = useRef(new Map())
  const reselect = useRef(null)
  const reselectUpload = useRef(null)
  const fileKey = useRef(0)
  const history = useRef(null)
  const scrolledTarget = useRef(null)
  const followNewest = useRef(true)
  const prependHeight = useRef(null)
  const devices = state.devices.filter(device => device.deviceId !== state.deviceId)
  const peers = devices.filter(device => device.trusted)
  const firstPeer = peers[0]?.deviceId
  const targetChoice = chosenDevice ?? firstPeer ?? ''
  const selected = peers.find(device => device.deviceId === targetChoice)
  const targets = selected ? [selected.deviceId] : targetChoice ? [] : peers.map(device => device.deviceId)
  const currentItems = feed?.items ?? []
  const known = new Set(currentItems.map(item => item.id))
  const olderItems = older.flatMap(page => page.items).filter(item => !known.has(item.id) && item.expiresAt > Date.now())
  const items = [...currentItems, ...olderItems].reverse().filter(item =>
    !targetChoice || (item.senderId === state.deviceId ? item.targets.includes(targetChoice) : item.senderId === targetChoice))
  const uploads = (feed?.uploads ?? []).filter(upload => !targetChoice || upload.targets?.includes(targetChoice))
  const nextCursor = older.length ? older[older.length - 1].nextCursor : feed?.nextCursor

  // The head poll doesn't revisit history pages with an active receive.
  useEffect(() => {
    const pending = older.filter(page => page.items.some(item =>
      item.localStatus === 'receiving' && item.expiresAt > Date.now()))
    if (!pending.length) return
    const controller = new AbortController()
    let timer
    async function poll() {
      const refreshed = new Map()
      for (const page of pending) {
        if (controller.signal.aborted) return
        try {
          const update = await request('/items?before=' + encodeURIComponent(page.before), { signal: controller.signal })
          for (const item of update.items) refreshed.set(item.id, item)
        } catch {
          // Retry temporary relay errors on the next poll.
        }
      }
      if (controller.signal.aborted) return
      if (refreshed.size) {
        setOlder(pages => pages.map(page => ({
          ...page, items: page.items.map(item => refreshed.get(item.id) ?? item),
        })))
      } else {
        timer = setTimeout(poll, pollMs)
      }
    }
    timer = setTimeout(poll, pollMs)
    return () => { controller.abort(); clearTimeout(timer) }
  }, [older])

  useEffect(() => () => operation.current?.abort(), [])
  useEffect(() => {
    if (firstPeer) setChosenDevice(current => current ?? firstPeer)
  }, [firstPeer])

  useLayoutEffect(() => {
    const panel = history.current
    if (scrolledTarget.current !== targetChoice || followNewest.current) {
      panel.scrollTop = panel.scrollHeight
      scrolledTarget.current = targetChoice
      followNewest.current = true
    } else if (prependHeight.current !== null) {
      panel.scrollTop += panel.scrollHeight - prependHeight.current
    }
    prependHeight.current = null
  }, [targetChoice, feed, older])

  async function perform(task, { reload = true } = {}) {
    if (operation.current) return false
    const controller = new AbortController()
    operation.current = controller
    setBusy(true)
    setError('')
    let success = false
    try {
      await task(controller.signal)
      success = true
    } catch (failure) {
      if (!controller.signal.aborted) setError(failure.message)
    } finally {
      if (!controller.signal.aborted) {
        if (reload) await refresh()
        setBusy(false)
        setProgress(null)
      }
      operation.current = null
    }
    return success
  }

  function receive(id) {
    void perform(async signal => {
      await request(itemPath(id) + '/receive', { method: 'POST', signal })
      if (older.some(page => page.items.some(item => item.id === id))) {
        setOlder(pages => pages.map(page => ({
          ...page, items: page.items.map(item => item.id === id ? { ...item, localStatus: 'receiving', error: '' } : item),
        })))
      }
    })
  }

  function followImageLoad() {
    if (history.current && followNewest.current) history.current.scrollTop = history.current.scrollHeight
  }

  function appendFiles(list) {
    const entries = Array.from(list, file => ({ file, key: ++fileKey.current }))
    if (entries.length) setFiles(current => [...current, ...entries])
  }

  async function stage(upload, source, signal) {
    const count = Math.ceil(upload.size / chunkBytes)
    if (source && source.size !== upload.size) throw new Error(t('Choose the original file or text to resume.'))
    if (upload.nextChunk < count && !source) throw new Error(t('Choose the original file or text to resume.'))
    // Replay existing chunks when reselecting a file so the host can check the bytes.
    for (let index = 0; source && index < count; index++) {
      const offset = index * chunkBytes
      await request(uploadPath(upload.id) + '/chunks/' + index, {
        method: 'PUT', body: source.slice(offset, offset + chunkBytes), signal,
      })
      setProgress({ id: upload.id, nextChunk: index + 1 })
    }
    await request(uploadPath(upload.id) + '/commit', { method: 'POST', signal })
    localFiles.current.delete(upload.id)
  }

  async function createAndStage(kind, source, name, mime, consume, signal) {
    const upload = await request('/uploads', { method: 'POST', data: { kind, name, mime, size: source.size, targets }, signal })
    localFiles.current.set(upload.id, source)
    consume()
    await stage(upload, source, signal)
  }

  function send() {
    if (!targets.length || (!text.trim() && !files.length)) return
    followNewest.current = true
    void perform(async signal => {
      if (text.trim()) {
        const source = new Blob([new TextEncoder().encode(text)])
        await createAndStage('text', source, '', 'text/plain', () => setText(''), signal)
      }
      for (const entry of files) {
        const file = entry.file
        await createAndStage('file', file, file.name || t('File'), file.type, () => {
          setFiles(current => current.filter(value => value.key !== entry.key))
        }, signal)
      }
    })
  }

  function resume(upload) {
    const complete = upload.nextChunk >= Math.ceil(upload.size / chunkBytes)
    const source = complete ? null : localFiles.current.get(upload.id)
      ?? (upload.kind === 'text' && text.trim() ? new Blob([new TextEncoder().encode(text)]) : null)
    const usingDraft = source && !localFiles.current.has(upload.id)
    void perform(async signal => {
      await stage(upload, source, signal)
      if (usingDraft) setText('')
    })
  }

  function chooseOriginal(upload) {
    reselectUpload.current = upload
    reselect.current?.click()
  }

  return h('div', { className: 'gb-transfer-panel' },
    h('div', { className: 'gb-transfer-toolbar' },
      h(DevicePicker, { state, devices, choice: targetChoice, setChoice: setChosenDevice, busy }),
      h(Settings, {
        state, busy,
        save: retentionDays => perform(signal => request('/settings', { method: 'PATCH', data: { retentionDays }, signal })),
      })),
    !devices.length && note(t('Sign in to the same account on another device to send messages and files.')),
    (targetChoice && !selected || devices.length > 0 && peers.length === 0)
      && note(t(targetChoice ? 'Selected device is unavailable' : 'No account devices are available.')),
    error && note(error, true),
    h('div', {
      ref: history, className: 'gb-transfer-history', role: 'region', 'aria-label': t('Transfer history'), tabIndex: 0,
      onScroll: event => {
        const panel = event.currentTarget
        followNewest.current = panel.scrollHeight - panel.scrollTop - panel.clientHeight < 40
      },
    },
      nextCursor && action(t('Load older transfers'), () => void perform(async signal => {
        const page = await request('/items?before=' + encodeURIComponent(nextCursor), { signal })
        prependHeight.current = history.current?.scrollHeight ?? null
        setOlder(current => [...current, { ...page, before: nextCursor }])
      }, { reload: false }), { disabled: busy, className: 'gb-transfer-more' }),
      !feed && note(t('Loading…')),
      feed && !items.length && !uploads.length && note(t('No messages yet.')),
      h('ul', { className: 'gb-transfer-list' },
        items.map((item, index) => h(TransferItem, {
          showTime: startsTimeGroup(item, items[index - 1]),
          onImageLoad: followImageLoad,
          key: item.id, item, state, allDevices: !targetChoice, busy,
          onReceive: receive,
        })),
        uploads.map(upload => h(UploadRow, {
          key: upload.id, upload, state, busy, progress, resume, reselect: chooseOriginal,
          canResume: localFiles.current.has(upload.id) || upload.kind === 'text' && !!text.trim(),
          retry: id => void perform(signal => request(uploadPath(id) + '/retry', { method: 'POST', signal })),
          cancel: id => void perform(async signal => {
            await request(uploadPath(id), { method: 'DELETE', signal })
            localFiles.current.delete(id)
          }),
        })))),
    h('input', {
      ref: reselect, type: 'file', hidden: true,
      onChange: event => {
        const file = event.currentTarget.files?.[0]
        const upload = reselectUpload.current
        event.currentTarget.value = ''
        reselectUpload.current = null
        if (file && upload) void perform(signal => stage(upload, file, signal))
      },
    }),
    h(Composer, {
      canSend: targets.length > 0, text, setText, files, busy, send,
      addFiles: appendFiles, removeFile: key => setFiles(current => current.filter(entry => entry.key !== key)),
    }))
}

function TransferSignIn({ refresh }) {
  const [open, setOpen] = useState(false)
  if (open) return h(RelayAccountPanel, { onChanged: refresh })
  return h('div', { className: 'gb-transfer-sign-in' },
    h(Icon, { name: 'transfer', size: 26 }),
    h('p', { role: 'status' }, t('Sign in to your Godbot account to use file transfer.')),
    action(t('Sign in'), () => setOpen(true), { className: 'gb-modal-primary' }))
}

export function TransferDialog({ close }) {
  const [state, setState] = useState(null)
  const [signedOut, setSignedOut] = useState(false)
  const [feed, setFeed] = useState(null)
  const [error, setError] = useState('')
  const lifetime = useRef(null)
  const sequence = useRef(0)
  const refresh = useCallback(async () => {
    const signal = lifetime.current?.signal
    if (!signal || signal.aborted) return
    const version = ++sequence.current
    let next
    try {
      next = await request('/state', { signal })
      if (signal.aborted || version !== sequence.current) return
      if (!next?.deviceId) {
        setState(null)
        setFeed(null)
        setSignedOut(true)
        setError('')
        return
      }
      setSignedOut(false)
      const key = next.accountId + '/' + next.deviceId
      setState(next)
      const latest = await request('/items', { signal })
      if (signal.aborted || version !== sequence.current) return
      setFeed({ key, value: latest })
      setError('')
    } catch (failure) {
      if (signal.aborted || version !== sequence.current) return
      if (failure.status === 401 || failure.status === 403 || !next && failure.status === 404) {
        setState(null)
        setFeed(null)
      }
      setSignedOut(!!failure.signedOut)
      setError(failure.signedOut ? '' : failure.message)
    }
  }, [])

  useEffect(() => {
    const controller = new AbortController()
    lifetime.current = controller
    let timer
    async function poll() {
      await refresh()
      if (!controller.signal.aborted) timer = setTimeout(poll, pollMs)
    }
    void poll()
    return () => { controller.abort(); clearTimeout(timer) }
  }, [refresh])

  const key = state ? state.accountId + '/' + state.deviceId : ''
  return h(GodbotModal, { title: t('File Transfer Assistant'), close, closeLabel: t('Close') },
    h('style', null, style + imageMenuStyle),
    error && note(error, true),
    signedOut && h(TransferSignIn, { refresh }),
    !state && !error && !signedOut && note(t('Loading…')),
    state && h(TransferWorkspace, { key, state, feed: feed?.key === key ? feed.value : null, refresh }))
}

export function FileTransferButton({ onOpen, disabledReason } = {}) {
  const [open, setOpen] = useState(false)
  const title = t('File Transfer Assistant')
  return h(Fragment, null,
    h('button', {
      type: 'button', className: 'gb-workspace-action', title: disabledReason ?? title, 'aria-label': title, disabled: Boolean(disabledReason), 'aria-description': disabledReason,
      'aria-haspopup': 'dialog', 'aria-expanded': onOpen ? undefined : open, onClick: onOpen ?? (() => setOpen(true)),
    }, h(Icon, { name: 'transfer', size: 17 })),
    open && h(TransferDialog, { close: () => setOpen(false) }))
}
