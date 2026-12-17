import { createElement as h, useEffect, useRef, useState } from 'react'
import { createPortal } from 'react-dom'
import { GodbotModal } from '../../src/client/modal.js'
import { t } from '../../src/client/team-ui/i18n.js'
import { queueMermaid } from '../../src/shared/mermaid.js'

export function MermaidPreview({ text, children }) {
  const root = useRef(null)
  const [result, setResult] = useState()
  const [source, setSource] = useState(false)
  const [open, setOpen] = useState(false)
  const [zoom, setZoom] = useState(1)
  useEffect(() => {
    let observer, worker, timer, release
    let stopped = false
    function stop() {
      stopped = true
      observer?.disconnect()
      clearTimeout(timer)
      worker?.terminate()
      release?.()
    }
    function finish(image) {
      if (stopped) return
      stop()
      setResult(image)
    }
    function start() {
      if (stopped || release) return
      observer?.disconnect()
      release = queueMermaid(() => {
        try {
          worker = new Worker('/assets/mermaid-worker.js')
          worker.onmessage = event => finish(event.data)
          worker.onerror = () => finish(null)
          timer = setTimeout(() => finish(null), 15000)
          worker.postMessage(text)
        } catch {
          // Let queueMermaid return its cleanup before releasing the slot.
          queueMicrotask(() => finish(null))
        }
      })
    }
    if (typeof IntersectionObserver === 'function') {
      observer = new IntersectionObserver(entries => {
        if (entries.some(entry => entry.isIntersecting)) start()
      }, { rootMargin: '400px' })
      observer.observe(root.current.closest('.gb-md-codewrap') ?? root.current)
    } else start()
    return stop
  }, [text])

  // Keep untrusted SVG in image decoding mode, including in the zoomed view.
  const label = t('Enlarge {name}', { name: 'Mermaid' })
  const toolbar = h('span', { ref: root, className: 'gb-mermaid-toolbar' },
    result ? h('button', {
      type: 'button', className: 'gb-md-copy gb-mermaid-toggle', onClick: () => setSource(!source),
    }, t(source ? 'Preview' : 'Source code')) : result === null ? t('{name} · Unavailable', { name: t('Preview') }) : t('Loading…'))
  if (!result || source) return children(toolbar)
  return children(toolbar, h('div', { className: 'gb-mermaid' },
    h('button', { type: 'button', className: 'gb-mermaid-image', title: label, 'aria-label': label,
      onClick: () => { setZoom(1); setOpen(true) } },
      h('img', { src: result.src, width: result.width, alt: 'Mermaid', onError: () => setResult(null) })),
    open && createPortal(h(GodbotModal, {
      title: 'Mermaid', wide: true, dismissOnBackdrop: true, close: () => setOpen(false), closeLabel: t('Close'),
      headerAside: h('div', { className: 'gb-mermaid-zoom' },
        h('button', { type: 'button', className: 'gb-md-copy', disabled: zoom <= 0.25, onClick: () => setZoom(zoom - 0.25) }, '−'),
        h('button', { type: 'button', className: 'gb-md-copy', onClick: () => setZoom(1) }, Math.round(zoom * 100) + '%'),
        h('button', { type: 'button', className: 'gb-md-copy', disabled: zoom >= 3, onClick: () => setZoom(zoom + 0.25) }, '+')),
    }, h('img', { className: 'gb-mermaid-full', src: result.src, width: Math.ceil(result.width * zoom), alt: 'Mermaid' })), document.body)))
}
