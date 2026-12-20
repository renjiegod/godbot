import assert from 'node:assert/strict'
import { registerHooks } from 'node:module'
import { test } from 'node:test'

test('the Bot details search mode follows the host and saves one edit at a time', async () => {
  const hooks = registerHooks({
    resolve(specifier, context, next) {
      if (specifier === 'react' || specifier === 'react-dom') return { url: 'mock:' + specifier, shortCircuit: true }
      return next(specifier, context)
    },
    load(url, context, next) {
      if (!url.startsWith('mock:')) return next(url, context)
      return {
        format: 'module', shortCircuit: true,
        source: `
          export const createElement = (type, props, ...children) => ({ type, props: props ?? {}, children })
          export const Fragment = 'fragment', createPortal = el => el, flushSync = f => f()
          export const useState = v => [v, () => {}], useRef = current => ({ current })
          export const useEffect = () => {}, useLayoutEffect = useEffect, useCallback = f => f
          export const useMemo = f => f(), useId = () => 'id', useSyncExternalStore = (_, get) => get()
          export const useContext = () => undefined, createContext = v => ({ Provider: 'Provider' })
          export const memo = c => c, forwardRef = c => c
          export default { createElement }
        `,
      }
    },
  })
  try {
    const { BotRuntimeSettings } = await import('../../src/client/team-ui/bot-settings.js')
    const calls = []
    const gate = Promise.withResolvers()
    const actions = {
      godbot: { sandboxBinding: () => null },
      updateBot: (id, patch) => { calls.push([id, patch]); return gate.promise },
    }
    const select = (webSearchMode, readOnly = false) => {
      const cards = BotRuntimeSettings({ bot: { id: 'alpha', webSearchMode }, actions, roster: { readOnly }, run: p => p })
      const card = cards.find(c => c?.props.key === 'web-search-alpha')
      return card?.type(card.props).children[0].children[0]
    }
    assert.equal(select(undefined), undefined)
    assert.equal(select('unknown'), undefined)
    const disabled = select('off', true)
    assert.equal(disabled.props.disabled, true)
    await disabled.props.onChange({ target: { value: 'auto' } })
    const mode = select('auto')
    assert.equal(mode.props.value, 'auto')
    assert.deepEqual(mode.children[0].map(o => o.props.value), ['auto', 'on', 'off'])
    const pick = value => mode.props.onChange({ target: { value } })
    await pick('auto')
    const saving = pick('on')
    await pick('off')
    assert.deepEqual(calls, [['alpha', { webSearchMode: 'on' }]])
    gate.resolve(false)
    await saving
    assert.equal(select('auto').props.value, 'auto')
    await pick('off')
    assert.equal(select('off').props.value, 'off')
    assert.deepEqual(calls[1], ['alpha', { webSearchMode: 'off' }])
  } finally { hooks.deregister() }
})
