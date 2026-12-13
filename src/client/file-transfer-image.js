import { Fragment, createElement as h, useEffect, useLayoutEffect, useRef, useState } from 'react'
import { GodbotModal } from './modal.js'
import { t } from './team-ui/i18n.js'
import { stepMenuFocus } from './team-ui/motion.js'

export function copyTransferImage(image) {
  // Start the clipboard write in the user gesture, even when encoding finishes later.
  const png = new Promise((resolve, reject) => {
    const canvas = document.createElement('canvas')
    canvas.width = image.naturalWidth
    canvas.height = image.naturalHeight
    canvas.getContext('2d').drawImage(image, 0, 0)
    canvas.toBlob(blob => blob ? resolve(blob) : reject(new Error('Image encoding failed')), 'image/png')
  })
  return navigator.clipboard.write([new ClipboardItem({ 'image/png': png })])
}

export async function saveTransferImage(url, name) {
  if (!window.showSaveFilePicker) {
    const link = document.createElement('a')
    link.href = url
    link.download = name
    link.click()
    return
  }
  const handle = await window.showSaveFilePicker({ suggestedName: name })
  const response = await fetch(url, { credentials: 'same-origin', cache: 'no-store' })
  if (!response.ok || !response.body) throw new Error('Image download failed')
  await response.body.pipeTo(await handle.createWritable())
}

export function TransferImage({ src, downloadUrl, name, onError, onLoad }) {
  const image = useRef(null)
  const menu = useRef(null)
  const [expanded, setExpanded] = useState(false)
  const [point, setPoint] = useState(null)
  const [failure, setFailure] = useState('')
  const [copyStatus, setCopyStatus] = useState('')
  const statusTimer = useRef()
  useEffect(() => () => clearTimeout(statusTimer.current), [])
  const copyFailed = failure === 'Could not copy the image. Right-click again to use the browser menu.'

  useLayoutEffect(() => {
    const element = menu.current
    if (!element) return
    element.showPopover()
    const box = element.getBoundingClientRect()
    element.style.left = Math.max(0, Math.min(point.x, window.innerWidth - box.width)) + 'px'
    element.style.top = Math.max(0, Math.min(point.y, window.innerHeight - box.height)) + 'px'
    element.querySelector('button').focus({ preventScroll: true })
    return () => element.hidePopover()
  }, [point])

  function openPreview() {
    if (image.current?.naturalWidth) {
      setPoint(null)
      setExpanded(true)
    }
  }

  function closePreview() {
    setPoint(null)
    setExpanded(false)
  }

  function openMenu(event) {
    if (!image.current?.naturalWidth || copyFailed || !window.ClipboardItem ||
        !navigator.clipboard?.write || !HTMLElement.prototype.showPopover) return
    event.preventDefault()
    const target = event.currentTarget
    const rect = target.getBoundingClientRect()
    const keyboard = event.type === 'keydown' || (!event.clientX && !event.clientY)
    setPoint({ target, x: keyboard ? rect.left : event.clientX, y: keyboard ? rect.bottom : event.clientY })
  }

  function closeMenu() {
    setPoint(null)
    point?.target.focus({ preventScroll: true })
  }

  function menuKeyDown(event) {
    if (event.key === 'ContextMenu' || (event.shiftKey && event.key === 'F10')) openMenu(event)
  }

  async function copy() {
    closeMenu()
    clearTimeout(statusTimer.current)
    setCopyStatus('Copying image…')
    try {
      await copyTransferImage(image.current)
      setFailure('')
      setCopyStatus('Image copied')
      statusTimer.current = setTimeout(() => setCopyStatus(''), 2000)
    } catch {
      setCopyStatus('')
      setFailure('Could not copy the image. Right-click again to use the browser menu.')
    }
  }

  async function save() {
    closeMenu()
    try {
      await saveTransferImage(downloadUrl, name)
      setFailure('')
    } catch (error) {
      if (error.name !== 'AbortError') setFailure('Could not save this file')
    }
  }

  const actions = h(Fragment, null,
    point && h('div', {
      ref: menu, className: 'gb-transfer-image-menu', popover: 'auto', role: 'menu',
      'aria-label': t('{name} actions', { name }),
      onToggle: event => { if (event.newState === 'closed') setPoint(null) },
      onBlur: event => { if (event.relatedTarget && !event.currentTarget.contains(event.relatedTarget)) setPoint(null) },
      onKeyDown: event => {
        if (event.key === 'Escape') {
          event.preventDefault()
          event.stopPropagation()
          closeMenu()
        } else stepMenuFocus(menu.current, event, point.target)
      },
    },
    h('button', { type: 'button', role: 'menuitem', onClick: copy }, t('Copy image')),
    h('button', { type: 'button', role: 'menuitem', onClick: save }, t('Save image as…'))),
    copyStatus && h('small', { className: 'gb-transfer-muted', role: 'status' }, t(copyStatus)),
    failure && h('small', { className: 'gb-modal-note', role: 'alert' }, t(failure)))

  return h(Fragment, null,
    h('button', {
      type: 'button', className: 'gb-transfer-image-trigger',
      'aria-label': t('Enlarge {name}', { name }), 'aria-haspopup': 'dialog',
      title: t('Double-click to enlarge'),
      onClick: event => { if (event.detail === 0) openPreview() },
      onDoubleClick: openPreview, onContextMenu: openMenu, onKeyDown: menuKeyDown,
    }, h('img', {
      ref: image, className: 'gb-transfer-image', src, alt: name, loading: 'lazy', decoding: 'async',
      draggable: false, onError, onLoad,
    })),
    expanded
      ? h(GodbotModal, { title: name, close: closePreview, closeLabel: t('Close'), dismissOnBackdrop: true },
        h('img', {
          className: 'gb-transfer-image-full', src, alt: name, tabIndex: 0,
          'aria-haspopup': 'menu', onContextMenu: openMenu, onKeyDown: menuKeyDown, onError,
        }),
        actions)
      : actions)
}
