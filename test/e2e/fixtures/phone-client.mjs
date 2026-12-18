import { rpc } from './ticket-client.mjs'

export async function exercise(bridge, text) {
  const { tools } = await rpc(bridge, 'tools/list', {})
  const names = tools.map(t => t.name).filter(n => n.startsWith('phone_'))
  if (text.lastIndexOf('GODBOT-PHONE-TEST notebook') > text.lastIndexOf('GODBOT-PHONE-TEST off')) {
    const invoke = (name, args = {}) => rpc(bridge, 'tools/call', { name, arguments: args })
    const opened = await invoke('phone_open', { package: 'test.godbot.notebook' })
    if (opened.isError) throw new Error('Notebook open was rejected')
    await new Promise(resolve => setTimeout(resolve, 1400))
    const page = await invoke('phone_screen')
    if (page.isError || !JSON.stringify(page.content).includes('Ready')) throw new Error('Missing notebook text')
    const takeover = await invoke('phone_handoff')
    if (takeover.isError) throw new Error('Handoff was rejected')
    return 'Mobile notebook ready'
  }
  if (text.includes('GODBOT-PHONE-TEST off')) return 'Phone tools off ' + names.length
  if (names.length !== 11) throw new Error('Wrong tool list: ' + names.join(','))
  const call = name => rpc(bridge, 'tools/call', { name, arguments: {} })
  const page = await call('phone_screen')
  const image = await call('phone_screenshot')
  if (page.isError || !image.content.some(b => b.type === 'image' && b.mimeType === 'image/png' && b.data)) {
    throw new Error('Missing phone text or image')
  }
  return 'Phone result ' + JSON.parse(page.content[0].text).marker
}
