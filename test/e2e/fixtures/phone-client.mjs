import { rpc } from './ticket-client.mjs'

export async function exercise(bridge, text) {
  const { tools } = await rpc(bridge, 'tools/list', {})
  const names = tools.map(t => t.name).filter(n => n.startsWith('phone_'))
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
