import assert from 'node:assert/strict'
import { registerHooks } from 'node:module'
import { after, test } from 'node:test'

// Render the actual connector components without the desktop React bundle.
const hooks = registerHooks({
  resolve(specifier, context, next) {
    if (context.parentURL?.endsWith('/team-ui/connectors.js') || specifier === 'mock:mail') {
      return { url: 'mock:mail', shortCircuit: true }
    }
    return next(specifier, context)
  },
  load(url, context, next) {
    if (url !== 'mock:mail') return next(url, context)
    return { format: 'module', shortCircuit: true, source: `
      const empty = () => {}
      export { empty as CardOrigin, empty as MaskedInput, empty as Switch, empty as Segmented,
        empty as useMorph, empty as openPage, empty as contentText, empty as currentPart,
        empty as useDockHold, empty as heldCardKey, empty as CellEmpty, empty as hostText,
        empty as CheckIcon, empty as ChevronDownIcon, empty as ViewCard, empty as GitHubMark,
        empty as MARKS, empty as useEffect, empty as useSyncExternalStore }
      export const SwitchRow = 'switch'
      export const createElement = (type, props, ...children) => ({ type, props, children: children.flat() })
      export const useRef = current => ({ current })
      export const t = (key, args) => key.replace(/[{](\\w+)[}]/g, (_, k) => args[k])
      export const reserveWindow = () => ({ close: empty, go: empty })
      let index, values
      export const render = (fn, props, fresh = false) => {
        index = 0
        if (fresh) values = []
        return fn(props)
      }
      export const useState = initial => {
        const at = index++
        if (!(at in values)) values[at] = initial
        return [values[at], v => { values[at] = typeof v === 'function' ? v(values[at]) : v }]
      }
    ` }
  },
})
after(() => hooks.deregister())
const { MailCatalogRow, MailSendCard } = await import('../../src/client/team-ui/connectors.js')
const { render } = await import('mock:mail')
const find = (tree, match) => !tree?.children ? undefined : match(tree) ? tree : tree.children.map(n => find(n, match)).find(Boolean)
const button = (tree, label) => find(tree, n => n.type === 'button' && n.children[0] === label)

test('Gmail changes require an explicit choice on a capable host', async () => {
  for (const [available, choose, change] of [[false, false, false], [true, false, false], [true, true, false], [true, true, true]]) {
    let request
    const props = { mail: { google: true, googleWriteAvailable: available }, actions: { mailAccountAdd: async payload => { request = payload } } }
    button(render(MailCatalogRow, props, true), 'Connect').props.onClick()
    const form = find(render(MailCatalogRow, props), node => node.type?.name === 'MailForm')
    const draw = fresh => render(form.type, form.props, fresh)
    const address = (tree, value) => find(tree, n => n.props?.type === 'email').props.onChange({ target: { value } })
    address(draw(true), 'owner@gmail.com')
    const toggle = find(draw(), n => n.type === 'switch')
    assert.equal(toggle?.props.on, available ? false : undefined)
    if (choose) toggle.props.onChange(true)
    if (change) address(draw(), 'new@gmail.com')
    button(draw(), 'Sign in with Google').props.onClick()
    await new Promise(resolve => setImmediate(resolve))
    assert.equal(request.google, true)
    assert.equal(request.googleWrite, choose && !change ? true : undefined)
  }
})

test('mail approval identifies the reply target and attachment as literal text', () => {
  const request = { replyTo: '42', replySubject: '*Subject*', attachmentDetails: [{ name: 'plan.txt', size: 20 }] }
  const { view } = render(MailSendCard, { request, roster: {}, bot: {} }, true).props
  const notes = view.children.filter(item => item.type === 'text').map(item => item.text)
  assert.deepEqual(notes, [String.raw`Reply to \*Subject\* \(UID 42\)`, String.raw`Attachments\: plan\.txt \(20 B\)`])
})
