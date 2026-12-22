// Codex sends these references in the assistant's Markdown, including when a
// conversation is replayed. Only the ID is data. Never run a payload or treat
// other JSON as instructions for the client.
const automation = /^\{\s*"display_automation"\s*:\s*\{\s*"automation_id"\s*:\s*"(Automation_[A-Za-z0-9_-]{1,128})"\s*\}\s*\}$/
const marker = /\ue200genui\ue202([^\ue200\ue201]{1,1024})\ue201/g
const start = '\ue200genui\ue202'
const end = '\ue201'

function reference(raw, payload) {
  const id = payload.length <= 1024 && automation.exec(payload.trim())?.[1]
  return id ? { type: 'genuiAutomation', raw, id } : undefined
}

// Work on top-level marked tokens only. Code samples, links, quotes and user
// messages must stay literal. Don't mutate the shared Markdown token cache.
export function genuiBlocks(blocks, streaming = false) {
  return blocks.flatMap((block, index) => {
    if (block.type === 'code' && block.lang === 'genui') {
      const open = /^ {0,3}(\x60{3,}|~{3,})/.exec(block.raw)?.[1]
      const close = /\n {0,3}(\x60{3,}|~{3,})[ \t]*\n*$/.exec(block.raw)?.[1]
      if (open && close?.startsWith(open)) return reference(block.raw, block.text) ?? block
    }
    if (block.type !== 'paragraph' || !block.text?.includes('genui')) return block
    const body = block.text.trim()
    // Some transcripts have lost the private-use delimiters. Only accept a
    // whole paragraph in that form, never a mention in ordinary prose.
    if (body.startsWith('genui')) {
      const bare = reference(block.raw, body.slice('genui'.length))
      if (bare) return bare
    }
    if (!body.includes(start)) return block
    const live = streaming && index === blocks.length - 1
    // Web lexes line breaks inside a formatted payload as separate br tokens.
    if (body.startsWith(start)) {
      if (body.endsWith(end)) {
        const card = reference(block.raw, body.slice(start.length, -1))
        if (card) return card
      } else if (live && body.length <= 1024 && !body.includes(end)) return []
    }

    const parts = []
    let run = []
    const flush = () => {
      if (run.at(-1)?.type === 'br') run.pop()
      if (run.length) parts.push({ ...block, tokens: run })
      run = []
    }
    for (const token of block.tokens ?? []) {
      if (token.type !== 'text' || token.escaped || !token.text?.includes(start) || token.tokens) {
        if (token.type !== 'br' || run.length || !parts.length) run.push(token)
        continue
      }
      const text = token.text
      let offset = 0
      const append = slice => {
        if (slice) run.push({ ...token, raw: slice, text: slice })
      }
      for (const match of text.matchAll(marker)) {
        const card = reference(match[0], match[1])
        if (!card) continue
        append(text.slice(offset, match.index).replace(/\n$/, ''))
        flush()
        parts.push(card)
        offset = match.index + match[0].length
        if (text[offset] === '\n') offset++
      }
      // Hold the unfinished trailing envelope while deltas arrive. A malformed
      // final message is still readable when the stream ends.
      if (live && token === block.tokens.at(-1)) {
        const pending = text.lastIndexOf(start)
        if (pending >= offset && text.length - pending <= 1024 && !text.includes(end, pending)) {
          append(text.slice(offset, pending))
          flush()
          return parts
        }
      }
      append(text.slice(offset))
    }
    if (!parts.length) return block
    flush()
    return parts
  })
}
