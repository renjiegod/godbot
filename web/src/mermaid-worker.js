import mermaid from 'mermaid'
import { mermaidConfig } from '../../src/shared/mermaid.js'

// Layout stays off the chat thread. Only the image is returned, never
// executable handlers, HTML or parser errors containing conversation text.
self.onmessage = async ({ data }) => {
  try {
    const { svg, width, height } = await mermaid.render('diagram', data, { config: mermaidConfig })
    if (!(width > 0 && height > 0)) throw new Error('Empty diagram')
    self.postMessage({ src: 'data:image/svg+xml;charset=utf-8,' + encodeURIComponent(svg), width, height })
  } catch {
    self.postMessage(null)
  }
}
