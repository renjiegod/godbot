import { createContext, createElement as h, useEffect, useRef, useState } from 'react'
import { fileChunks } from '../../src/shared/file-chunks.js'

export const workbenchMarkdownImages = 'workbench-markdown-images-v1'
export const WorkbenchMarkdownImages = createContext(null)

const imageTypes = new Set(['image/png', 'image/jpeg', 'image/gif', 'image/webp'])
const imageLimit = 8 * 1024 * 1024

export async function readWorkbenchImage(call, sessionId, path, signal) {
  const parts = []
  let size, mime
  const read = async (_, request) => {
    signal.throwIfAborted()
    const part = await call('markdown-image', request, signal)
    signal.throwIfAborted()
    if (!imageTypes.has(part?.mime) || !Number.isSafeInteger(part.size) || part.size < 1 || part.size > imageLimit ||
        typeof part.version !== 'string' || part.version === '' || !Number.isSafeInteger(part.nextOffset) ||
        part.nextOffset > part.size || part.done !== (part.nextOffset === part.size)) {
      throw new Error('This image is no longer available')
    }
    if (size !== undefined && (size !== part.size || mime !== part.mime)) throw new Error('This image is no longer available')
    size = part.size
    mime = part.mime
    return part
  }
  for await (const part of fileChunks(read, { sessionId, path })) parts.push(part.data)
  return new Blob(parts, { type: mime })
}

export function WorkbenchMarkdownImage({ source, href, image = false, title, alt, children }) {
  const placeholder = useRef(null)
  const [result, setResult] = useState(null)
  const url = result?.source === source && result?.href === href ? result.url : null

  useEffect(() => {
    if (!source.read) return
    const controller = new AbortController()
    let url
    const load = async () => {
      try {
        const blob = await source.read(href, controller.signal)
        if (controller.signal.aborted) return
        url = URL.createObjectURL(blob)
        setResult({ source, href, url })
      } catch {
        // Keep the image label or link text when the target no longer has it.
      }
    }
    const node = placeholder.current
    let observer
    if (node && typeof IntersectionObserver === 'function') {
      observer = new IntersectionObserver(entries => {
        if (!entries.some(entry => entry.isIntersecting)) return
        observer.disconnect()
        void load()
      }, { rootMargin: '200px' })
      observer.observe(node)
    } else {
      void load()
    }
    return () => {
      controller.abort()
      observer?.disconnect()
      if (url) URL.revokeObjectURL(url)
    }
  }, [source, href])

  if (!url) return h('span', { ref: placeholder, title }, image ? alt : children)
  return image ? h('img', { src: url, alt, title }) : h('a', { href: url, title, target: '_blank', rel: 'noopener noreferrer' }, children)
}
