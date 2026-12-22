import { rpc } from './ticket-client.mjs'

export async function exercise(bridge, text) {
  const { tools } = await rpc(bridge, 'tools/list', {})
  const names = tools.map(t => t.name).filter(n => n.startsWith('phone_'))
  const session = text.match(/GODBOT-WORKBENCH-TEST diagnose ([a-zA-Z0-9_-]+)/u)?.[1]
  if (session) {
    const inspect = async name => {
      if (!tools.some(t => t.name === name)) throw new Error('Missing ' + name)
      const result = await rpc(bridge, 'tools/call', { name, arguments: { session_id: session } })
      if (result.isError) throw new Error('Diagnostics refused')
      const response = JSON.parse(result.content[0].text)
      if (response.status !== 'found' || response.matches.length !== 1) throw new Error('Session not resolved')
      return response.matches[0]
    }
    const match = await inspect('godbot_doctor')
    const page = await inspect('godbot_debug')
    if (match.items || match.target === 'local' || match.target !== page.target || !page.workspace.startsWith('phone-') ||
      !page.items.some(row => row.text === 'GODBOT-WORKBENCH-TEST off Birch') ||
      !page.items.some(row => row.text === 'Phone status only')) throw new Error('Wrong remote evidence')
    return 'Verified remote phone history by session ID'
  }
  const call = name => rpc(bridge, 'tools/call', { name, arguments: {} })
  const probe = [...text.matchAll(/GODBOT-WORKBENCH-TEST off (\w+)/gu)].at(-1)?.[1]
  if (probe) {
    if (text.includes('打开小红书')) throw new Error('Phone request replayed to the CLI')
    const context = JSON.parse(text.match(/<godbot_workbench>\s*(.+)\s*<\/godbot_workbench>/u)?.[1] ?? '{}')
    const source = probe === 'Desktop' ? 'web' : 'phone'
    if (context.workbench !== 'android' || context.input !== source || !context.executionHost || !context.online ||
      context.active !== false || JSON.stringify(context.tools) !== JSON.stringify(names)) throw new Error('Incomplete workbench context')
    if (names.join() !== 'phone_status') throw new Error('Expected status only')
    const reply = await call('phone_status')
    if (reply.isError) throw new Error('Status rejected')
    const status = JSON.parse(reply.content[0].text)
    if (status.active || !status.online || !status.next || status.mode !== 'off' || status.deviceId || status.grantId || status.apps ||
        status.granted !== context.granted || (probe === 'Granted' && !status.granted) ||
        status.registered !== context.registered || (probe === 'Unregistered' && status.registered) || (probe === 'Registered' && !status.registered)) {
      throw new Error('Wrong status or leaked authority')
    }
    return 'Phone status only'
  }
  if (text.includes('GODBOT-PHONE-TEST off')) return 'Phone tools off ' + names.length
  if (names.length !== 11) throw new Error('Wrong tool list: ' + names.join(','))
  const page = await call('phone_screen')
  const image = await call('phone_screenshot')
  if (page.isError || !image.content.some(b => b.type === 'image' && b.mimeType === 'image/png' && b.data)) {
    throw new Error('Missing phone text or image')
  }
  return 'Phone result ' + JSON.parse(page.content[0].text).marker
}
