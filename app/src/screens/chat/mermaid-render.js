// Render only into an image, never attach message-derived SVG to the document.
// Send one bounded raster back to React Native, then dispose of this WebView.
document.addEventListener('message', async event => {
  try {
    const { text, config } = JSON.parse(event.data)
    const { svg, width, height } = await mermaid.render('diagram', text, { config })
    if (!(width > 0 && height > 0)) throw new Error('Empty diagram')
    const scale = Math.min(2.5, 4096 / Math.max(width, height), Math.sqrt(4000000 / (width * height)))
    const canvas = document.createElement('canvas')
    canvas.width = Math.ceil(width * scale)
    canvas.height = Math.ceil(height * scale)
    const img = new Image()
    img.src = 'data:image/svg+xml;charset=utf-8,' + encodeURIComponent(svg)
    await img.decode()
    const ctx = canvas.getContext('2d')
    ctx.fillStyle = 'white'
    ctx.fillRect(0, 0, canvas.width, canvas.height)
    ctx.drawImage(img, 0, 0, canvas.width, canvas.height)
    window.ReactNativeWebView.postMessage(JSON.stringify({ uri: canvas.toDataURL(), width, height }))
  } catch {
    window.ReactNativeWebView.postMessage('null')
  }
}, { once: true })
