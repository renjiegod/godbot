// Both clients lex with marked. It also emits code tokens for an unfinished
// stream, which must not be parsed as a (possibly valid but partial) diagram.
export const mermaidConfig = {
  startOnLoad: false,
  securityLevel: 'stricter',
  linkSchemes: [],
  deterministic: true,
  limits: { maxSourceLength: 50000, maxNodes: 500, maxEdges: 500, maxDepth: 30, maxOutputLength: 1000000 },
}

/** @param {{ lang?: string, raw: string, text: string }} token */
export function isMermaidBlock({ lang, raw, text }) {
  if (!/^mermaid(?:\s|$)/i.test(lang?.trim() ?? '') ||
      !text || text.length > mermaidConfig.limits.maxSourceLength || !text.trim()) return false
  const open = /^ {0,3}(\x60{3,}|~{3,})/.exec(raw)?.[1]
  const close = /\n {0,3}(\x60{3,}|~{3,})[ \t]*\n*$/.exec(raw)?.[1]
  return !!open && !!close && open[0] === close[0] && close.length >= open.length
}

// A transcript can contain many blocks. Only one worker or Android WebView
// needs to be alive at a time. Unmounting a pending block cancels its turn.
/** @type {Set<() => void>} */
const waiting = new Set()
/** @param {() => void} start */
export function queueMermaid(start) {
  waiting.add(start)
  if (waiting.size === 1) start()
  return () => {
    const active = waiting.values().next().value === start
    waiting.delete(start)
    if (active) waiting.values().next().value?.()
  }
}
