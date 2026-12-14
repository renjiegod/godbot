import { createContext, createElement as h, Fragment, useContext, useEffect, useMemo, useRef, useState } from 'react'
import { createPortal } from 'react-dom'
import { GodbotModal } from '../../src/client/modal.js'
import { t } from '../../src/client/team-ui/i18n.js'
import { fileChunks } from '../../src/shared/file-chunks.js'

export const workbenchMarkdownImages = 'workbench-markdown-images-v1'
export const workbenchChatFile = 'workbench-chat-file-v1'
export const WorkbenchMarkdownImages = createContext(null)

const imageTypes = new Set(['image/png', 'image/jpeg', 'image/gif', 'image/webp'])
const imageLimit = 8 * 1024 * 1024
const fileLimit = 16 * 1024 * 1024

export function isWorkbenchPath(raw) {
  const path = raw?.trim()
  return !!path && !path.startsWith('#') && !path.startsWith('//') &&
    (!/^[a-z][a-z0-9+.-]*:/i.test(path) || /^file:\//i.test(path))
}

// Both operations use the encrypted link's bounded, version-pinned chunks.
// Never pass a remote MIME type through to a navigable same-origin Blob.
export async function readWorkbenchFile(call, target, signal, published = false) {
  const parts = []
  let size, mime, name
  const read = async (_, request) => {
    signal.throwIfAborted()
    const part = await call(published ? 'markdown-image' : 'workbench-chat-file', request, signal)
    signal.throwIfAborted()
    if (typeof part?.mime !== 'string' || !Number.isSafeInteger(part.size) || part.size < 0 ||
        (published && (!imageTypes.has(part.mime) || part.size === 0 || part.size > imageLimit)) ||
        part.size > fileLimit || typeof part.bytes !== 'string' ||
        typeof part.version !== 'string' || !part.version || !Number.isSafeInteger(part.nextOffset) ||
        part.nextOffset > part.size || part.done !== (part.nextOffset === part.size) ||
        (size !== undefined && (size !== part.size || mime !== part.mime || name !== part.name))) {
      throw new Error('Invalid remote file chunk')
    }
    size = part.size
    mime = part.mime
    name = part.name
    return part
  }
  for await (const part of fileChunks(read, target)) parts.push(part.data)
  const type = imageTypes.has(mime) ? mime : 'application/octet-stream'
  const filename = typeof name === 'string' && name.split(/[\\/]/).pop()?.replace(/[\u0000-\u001f\u202a-\u202e]/g, '')
  return { blob: new Blob(parts, { type }), name: filename || 'file' }
}

export function renderFileRow(row, key, render) {
  const images = Math.max(0, (row.images ?? 0) - (row.imageRefs?.length ?? 0))
  return h(FileRow, { key, row }, render(row.kind === 'user' ? { ...row, files: undefined, images } : row))
}

function FileRow({ row, children }) {
  const parent = useContext(WorkbenchMarkdownImages)
  const source = useMemo(() => ({ ...parent, sessionId: row.filePart, seq: row.seq }), [parent, row.filePart, row.seq])
  const user = row.kind === 'user'
  const attachments = (row.files?.length || row.imageRefs?.length) ? h('div', { className: 'gb-chat-files', 'data-user': user || undefined },
    row.imageRefs?.map(({ attachmentId }, i) => h(WorkbenchFile, {
      key: 'image-' + i, source, attachmentId, image: true, alt: t('1 image'),
    })),
    row.files?.map(({ attachmentId, presentedSeq, index, name }, i) => h(WorkbenchFile, {
      key: 'file-' + i, source, attachmentId, presentedSeq, index,
    }, name))) : null
  return h(WorkbenchMarkdownImages.Provider, { value: source }, user && attachments, children, !user && attachments)
}

async function previewText(blob) {
  if (blob.size > 2 * 1024 * 1024) return null
  const data = new Uint8Array(await blob.arrayBuffer())
  if (data.includes(0)) return null
  try { return new TextDecoder('utf-8', { fatal: true }).decode(data) } catch { return null }
}

function FileDialog({ result, error, retry, close, onImageError }) {
  const download = result && h('a', { className: 'bt-soft', href: result.url, download: result.name }, t('Download'))
  return createPortal(h(GodbotModal, {
    title: result?.name ?? t('Preview'), wide: !!result, close, closeLabel: t('Close'), headerAside: download, dismissOnBackdrop: true,
  }, error ? h(Fragment, null, h('p', { role: 'alert' }, error),
    retry && h('button', { type: 'button', className: 'bt-soft', onClick: retry }, t('Retry')))
    : !result ? h('p', { role: 'status' }, t('Loading…'))
      : result.image ? h('img', { className: 'gb-chat-file-preview', src: result.url, alt: result.name, onError: onImageError })
        : result.text != null ? h('pre', { className: 'gb-chat-file-text' }, result.text)
          : h('p', null, t('Download to view this file.'))), document.body)
}

export function WorkbenchFile({ source, href, attachmentId, presentedSeq, index, image, inLink, title, alt, children }) {
  const placeholder = useRef(null)
  const [open, setOpen] = useState(false)
  const [attempt, setAttempt] = useState(0)
  const [state, setState] = useState(null)
  const published = href?.startsWith('/tmp/') === true
  const supported = published ? source.markdownImages : source.chatFiles
  const target = useMemo(() => {
    const { sessionId, seq } = source
    if (published) return { sessionId, path: href }
    if (!Number.isSafeInteger(seq)) return null
    if (href) return { sessionId, seq, path: href }
    return attachmentId ? { sessionId, seq, attachmentId } : { sessionId, seq, presentedSeq, index }
  }, [source, href, published, attachmentId, presentedSeq, index])
  const active = image || open
  const current = state?.target === target && state?.attempt === attempt ? state : null
  const result = current?.result
  const error = !supported ? t(source.readOnly ? 'This host is read-only.' : 'Update Godbot on the remote computer to open chat files.')
    : !target ? t('This file is unavailable in the remote conversation.') : current?.error
  const retry = supported && target ? () => setAttempt(n => n + 1) : undefined

  useEffect(() => {
    if (!active || !supported || !target) return
    const controller = new AbortController()
    const { signal } = controller
    let url, observer
    async function load() {
      try {
        const { blob, name } = await readWorkbenchFile(source.call, target, signal, published)
        const raster = imageTypes.has(blob.type)
        const text = raster ? null : await previewText(blob)
        if (signal.aborted) return
        url = URL.createObjectURL(blob)
        setState({ target, attempt, result: { name, url, image: raster, text } })
      } catch (failure) {
        if (!signal.aborted) setState({ target, attempt,
          error: t(failure?.message?.includes('over 16 MB') ? 'Remote chat files can be up to 16 MB.'
            : 'This file is unavailable in the remote conversation.') })
      }
    }
    if (image && placeholder.current && typeof IntersectionObserver === 'function') {
      observer = new IntersectionObserver(entries => {
        if (!entries.some(entry => entry.isIntersecting)) return
        observer.disconnect()
        void load()
      }, { rootMargin: '200px' })
      observer.observe(placeholder.current)
    } else {
      void load()
    }
    return () => {
      controller.abort()
      observer?.disconnect()
      if (url) URL.revokeObjectURL(url)
    }
  }, [source, active, image, published, target, attempt, supported])

  const onImageError = () => setState(previous => previous?.result === result
    ? { ...previous, result: { ...result, image: false } } : previous)
  const content = image ? (result?.image ? h('img', { src: result.url, alt, title, onError: onImageError })
    : alt || t('1 image')) : children
  if (inLink) return h('span', { ref: placeholder, title: error || title }, content)
  const close = () => {
    setOpen(false)
    if (!image) setState(null)
  }
  return h(Fragment, null,
    h('button', {
      ref: placeholder, type: 'button', className: 'gb-chat-file', title: error || title, 'data-image': result?.image && image || undefined,
      onClick: () => setOpen(true),
    }, content, image && error && h('span', { className: 'gb-chat-file-error' }, error)),
    open && h(FileDialog, { result, error, retry, close, onImageError }))
}
