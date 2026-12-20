// Modified for Godbot. See THIRD_PARTY_NOTICES.
import { createElement as h, useEffect, useMemo, useRef, useState } from 'react'
import { BotMark } from './mark.js'
import { CharacterGrid, SwitchRow } from './bot-settings.js'
import { requiresNativeMemory } from '../provider-agents-model.js'
import { AvatarLibraryPanel, avatarImage } from './avatar-library.js'
import { DEFAULT_SHAPES, DEFAULT_COLORS } from './characters.js'
import { ChevronLeftIcon, CloseIcon } from './icons.js'
import { useEscape } from './overlay-hooks.js'
import { createPayload, freshBotName, startModel } from './bot-draft.js'
import { ModelMenu, useAgentModels, useDraftModelTraits } from './model-menu.js'
import { CliList, ReadingModels, RunModeSwitch, useLocalAgents } from './agent-cards.js'
import { agentAvatar, BUILTIN_AGENT, modelsFor, routeOf } from './agent-routes.js'
import { hostText, t } from './i18n.js'
import { nameProblem } from '../../team/mentions.js'
import { standaloneHost } from '#godbot-client-platform'
import { ProvidersPage } from './providers-page.js'

const pick = list => list[Math.floor(Math.random() * list.length)]
const randomLook = (avoid = {}) => {
  const shapes = DEFAULT_SHAPES.filter(shape => shape !== avoid.shape)
  const colors = DEFAULT_COLORS.filter(color => color !== avoid.color)
  return { shape: pick(shapes), color: pick(colors) }
}

// The new-Bot form: what it runs on, then look, name and model. Nothing exists until Create.
// `inline` drops the pane's header for a form shown inside Settings.
export function CreateBot({ roster, actions, start, brief = '', onBack, canGoBack, onCreated, inline = false }) {
  const [look, setLook] = useState(() => randomLook())
  const [image, setImage] = useState(null)
  const [library, setLibrary] = useState(false)
  const [name, setName] = useState(start?.name ?? '')
  const [mode, setMode] = useState('model')
  const [model, setModel] = useState(() => startModel(roster))
  const [agentModel, setAgentModel] = useState('')
  const [allowMemory, setAllowMemory] = useState(false)
  const [ownLook, setOwnLook] = useState(false)
  const { traits, reset: resetTraits, onPickEffort, onPickOption } = useDraftModelTraits()
  const [busy, setBusy] = useState(false)
  const [error, setError] = useState('')
  const [providerSetup, setProviderSetup] = useState(false)
  const fileRef = useRef(null)
  const frame = useRef(null)
  const localAgents = useLocalAgents(standaloneHost || mode === 'local', actions)
  const [reading, readModels] = useAgentModels(actions)
  const local = mode === 'local'
  const chosen = local ? agentModel : model || (standaloneHost ? startModel(roster) : '')
  useEscape(onBack)
  // Inside Settings the form opens below other sections, so it scrolls itself into view.
  useEffect(() => { if (inline) frame.current?.scrollIntoView({ block: 'start', behavior: 'smooth' }) }, [])
  const fallbackName = freshBotName(roster, t('New Bot'))
  const finalName = name.trim() || fallbackName
  const clash = roster.bots.some(bot => bot.name.toLowerCase() === finalName.toLowerCase())
  const problem = nameProblem(finalName)
  const chosenAgent = local && localAgents.agents.find(agent => agent.route === routeOf(chosen))
  const needsMemory = standaloneHost && requiresNativeMemory(chosenAgent)
  const blocked = busy || clash || Boolean(problem) || (local && (!chosenAgent || chosenAgent.disabled || localAgents.scanning))
    || (needsMemory && !allowMemory)
  const inlineProviders = standaloneHost && !local && actions.providers !== undefined
  const providerActions = useMemo(() => ({ ...actions, openModels: () => setProviderSetup(true) }), [actions])
  const modelActions = inlineProviders ? providerActions : actions
  const saveProvider = (promise) => Promise.resolve(promise)
    .then(() => { setError(''); return true })
    .catch(failure => { setError(hostText(failure?.message ?? String(failure))); return false })
  const create = async () => {
    if (blocked) return
    setError('')
    setBusy(true)
    try {
      const payload = createPayload({ name: finalName, look, image, model: chosen, ...traits, brief, ownLook, sectionId: start?.sectionId })
      if (chosenAgent?.cwd) payload.workDir = chosenAgent.cwd
      if (needsMemory && allowMemory) payload.memoryMode = 'auto'
      const bot = await actions.createBot(payload)
      onCreated(bot)
    } catch (failure) {
      setError(hostText(failure?.message ?? String(failure)))
      setBusy(false)
    }
  }
  const upload = (file) => {
    if (!file) return
    setError('')
    avatarImage(file).then(setImage, failure => setError(failure?.message ?? String(failure)))
  }
  const changeMode = (next) => {
    if (mode !== next) resetTraits()
    setMode(next)
  }
  const pickAgent = (agent) => {
    if (agent.route !== chosenAgent?.route) setAllowMemory(false)
    if (agent.route === BUILTIN_AGENT.route) {
      changeMode('model')
      return
    }
    const next = `${agent.route}/default`
    if (next !== chosen) resetTraits()
    setMode('local')
    setProviderSetup(false)
    setAgentModel(next)
    readModels(agent.route)
  }
  const worn = local && chosen !== '' && !ownLook ? agentAvatar(routeOf(chosen))?.image : undefined
  const previewLook = image ? { ...look, image } : worn ? { ...look, image: worn } : look
  const card = h('div', { className: 'bt-create-card' },
    standaloneHost ? null : h(RunModeSwitch, { mode, setMode: changeMode }),
    h('div', { className: 'bt-create-preview' },
      // The key remounts the mark, so every new pick plays the pop.
      h('span', { key: `${look.shape}:${look.color}:${previewLook.image ? 'photo' : ''}`, className: 'bt-create-pop' },
        h(BotMark, { look: previewLook, bot: { id: 'new-bot' }, size: 88, live: true, gaze: true, pokeable: true })),
      h('span', { className: 'bt-create-name' }, finalName)),
    h('div', { className: 'bt-create-step' }, t('Look')),
    h('div', { className: 'bt-create-looks' },
      h(CharacterGrid, {
        look, hasPhoto: Boolean(image),
        onShape: (shape) => { setImage(null); setOwnLook(true); setLook(current => ({ ...current, shape })) },
        onColor: (color) => { setImage(null); setOwnLook(true); setLook(current => ({ ...current, color })) },
      }),
      h('div', { className: 'bt-actions bt-create-lookbar' },
        h('button', { type: 'button', className: 'bt-soft bt-soft-sm', onClick: () => { setImage(null); setOwnLook(true); setLook(current => randomLook(current)) } }, t('Shuffle')),
        h('button', { type: 'button', className: 'bt-soft bt-soft-sm', onClick: () => fileRef.current?.click() }, image ? t('Replace photo') : t('Upload photo')),
        h('button', { type: 'button', className: 'bt-soft bt-soft-sm', 'aria-expanded': library, onClick: () => setLibrary(value => !value) }, t('Library')),
        image ? h('button', { type: 'button', className: 'bt-soft bt-soft-sm', onClick: () => setImage(null) }, t('Remove photo')) : null,
        h('input', { ref: fileRef, type: 'file', accept: 'image/png,image/jpeg,image/webp,image/gif', hidden: true, onChange: (event) => { const file = event.target.files?.[0]; event.target.value = ''; upload(file) } }))),
    // The library is a block of its own under the look, not a part of the button row.
    library ? h(AvatarLibraryPanel, { actions, onPick: entry => { setImage(entry.image); setLibrary(false) } }) : null,
    h('label', { className: 'bt-field' },
      h('span', { className: 'bt-field-label' }, t('Name')),
      h('input', {
        className: 'bt-input', autoFocus: !inline, value: name, placeholder: fallbackName, maxLength: 40, 'aria-label': t('Name'),
        onChange: event => setName(event.target.value),
        onKeyDown: (event) => { if (event.key === 'Enter' && !event.nativeEvent.isComposing) { event.preventDefault(); void create() } },
      }),
      problem ? h('span', { className: 'bt-note bt-danger' }, hostText(problem))
        : clash ? h('span', { className: 'bt-note bt-danger' }, t('A Bot named {name} already exists', { name: finalName })) : null),
    standaloneHost || local ? h('div', { className: 'bt-field' },
      h('span', { className: 'bt-field-label' }, t('Local agent')),
      h(CliList, { ...localAgents, includeBuiltin: standaloneHost, selected: local ? routeOf(chosen) : BUILTIN_AGENT.route, onPick: pickAgent, actions })) : null,
    !local || chosen !== '' ? h('div', { className: 'bt-field' },
      h('span', { className: 'bt-field-label' }, t('Model'), local && reading ? h(ReadingModels) : null),
      h(ModelMenu, {
        bot: { id: 'new-bot', name: finalName, model: chosen || undefined, ...traits },
        roster, actions: modelActions, wide: true,
        onPick: (ref) => {
          if (ref !== chosen) resetTraits()
          if (local) setAgentModel(ref)
          else setModel(ref)
        },
        onPickEffort, onPickOption,
      }),
      inlineProviders ? h('div', { className: 'bt-actions' },
        h('button', { type: 'button', className: 'bt-soft bt-soft-sm', 'aria-expanded': providerSetup, onClick: () => setProviderSetup(value => !value) }, t('Configure providers'))) : null,
      h('span', { className: 'bt-note' }, chosen
        ? t('The Bot runs on this model. You can change it later in its details.')
        : modelsFor(roster.models).length > 0
          ? t('Pick a model here, or the Bot asks for one in its chat.')
          : standaloneHost ? null : t('Add a provider and a model in DeepSeek Harness first, or pick one in the Bot\'s chat later.'))) : null,
    inlineProviders && providerSetup ? h(ProvidersPage, { actions, run: saveProvider, roster }) : null,
    needsMemory ? h('div', { className: 'bt-set-card' }, h(SwitchRow, {
      label: t('Use automatic memory selection'),
      hint: t('This Agent cannot turn off its own memory. Local memory may also be used in shared tasks.'),
      on: allowMemory, onChange: setAllowMemory, disabled: busy,
    })) : null,
    error ? h('div', { className: 'bt-error', role: 'alert', style: { padding: 0 } }, error) : null,
    h('div', { className: 'bt-create-foot' },
      h('button', { type: 'button', className: 'bt-soft', onClick: onBack }, canGoBack ? t('Back') : t('Cancel')),
      h('button', { type: 'button', className: 'bt-send bt-create-go', disabled: blocked, onClick: () => void create() }, busy ? t('Creating…') : t('Create'))))
  if (inline) return h('div', { ref: frame, className: 'bt-create-inline', role: 'group', 'aria-label': t('Create Bot') }, card)
  return h('div', { className: 'bt-create', role: 'dialog', 'aria-label': t('Create Bot') },
    h('div', { className: 'bt-create-head' },
      canGoBack ? h('button', { type: 'button', className: 'bt-icon-btn', 'aria-label': t('Back to new chat'), onClick: onBack }, h(ChevronLeftIcon)) : h('span', { className: 'bt-create-gap' }),
      h('span', { className: 'bt-create-title' }, t('Create Bot')),
      h('button', { type: 'button', className: 'bt-icon-btn', 'aria-label': t('Close'), onClick: () => actions.closeOverlay() }, h(CloseIcon))),
    h('div', { className: 'bt-create-body' }, card))
}
