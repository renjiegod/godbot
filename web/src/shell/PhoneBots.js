import { createElement as h, Fragment, useEffect, useState } from 'react'
import { GodbotModal } from '../../../src/client/modal.js'
import { routeOf } from '../../../src/client/team-ui/agent-routes.js'
import { ChatsIcon, ChevronRightIcon, PhoneControlIcon } from '../../../src/client/team-ui/icons.js'
import { hostText, language, t } from '../../../src/client/team-ui/i18n.js'
import { agentName } from '../../../src/client/team-ui/local-sign-in-model.js'
import { toTraditional } from '../../../src/client/team-ui/locales/zh-tw.js'
import { BotMark } from '../../../src/client/team-ui/mark.js'
import { effortName } from '../../../src/client/team-ui/model-options.js'
import { presetDanger, presetName } from '../../../src/client/team-ui/permission-picker.js'
import { callTeam } from '../transport/http-client.js'

const label = (en, zh) => language() === 'zh-TW' ? toTraditional(zh) : language().startsWith('zh') ? zh : en
export { label as phoneLabel }
const title = () => label('Phone Bots', '手机 Bot')
export const workspaceName = bot => label('Phone workspace', '手机工作台') + ' · ' + bot.workspace.slice(0, 8)
const field = (caption, control) => h('label', { className: 'bt-field' }, h('span', { className: 'bt-field-label' }, caption), control)
const option = (value, text, disabled = false) => h('option', { key: value, value, disabled }, text)
const permissions = ['read-only', 'workspace-write', 'danger-full-access']
const modelName = id => id === 'default' ? t('CLI default') : id
const modelId = (ref = '') => ref.slice(ref.indexOf('/') + 1)

export function phoneError(error) {
  if (error.code === 'bot/conflict') {
    return label('This Bot changed elsewhere. Refresh to discard this draft and load the latest settings.', '此 Bot 已在其他地方修改。刷新会放弃当前草稿并读取最新配置。')
  }
  if (error.code === 'bot/read-only') return t('This host is read-only.')
  if (error.code === 'bot/forbidden') return label('Open the workbench directly on this computer.', '请在这台电脑的本机工作台管理手机 Bot。')
  if (error.message.startsWith('This Godbot host does not run phone-')) {
    return label('Update Godbot on this computer to manage phone Bots.', '请更新这台电脑上的 Godbot 后再管理手机 Bot。')
  }
  if (error.message.startsWith('This Agent cannot disable native memory.')) {
    return label('In Memory, choose Automatic selection or Inherit local memory, or switch to Codex or Claude Code.',
      '这个 Agent 无法关闭原生记忆。请在「记忆」中选择「自动选择」或「沿用本机记忆」，也可以改用 Codex 或 Claude Code。')
  }
  if (error.message === 'Choose an available local Agent on this computer.') {
    return label('Choose an available local Agent on this computer.', '请选择这台电脑上可用的本地 Agent。')
  }
  if (error.code === 'bot/unavailable') return label('Could not read the phone workspace. Refresh to retry.', '暂时无法读取手机工作台，请刷新重试。')
  return hostText(error.message)
}

export function PhoneBotsButton({ wide, onOpen }) {
  return h('button', {
    type: 'button', className: 'gb-workspace-action', 'data-phone-bots': '',
    title: title(), 'aria-label': title(), 'aria-haspopup': 'dialog', onClick: onOpen,
  }, h(PhoneControlIcon), wide && h(Fragment, null, h('span', null, title()), h(ChevronRightIcon)))
}

// A Bot ID is only unique within a phone workspace. Pass both to the shell.
export function PhoneBotList({ bots, unavailable, onEdit, onOpen }) {
  return h(Fragment, null,
    unavailable > 0 && h('p', { role: 'alert' },
      label('Some phone workspaces could not be read. Refresh to retry.', '部分手机工作台暂时无法读取，请刷新重试。')),
    bots.length === 0 && !unavailable && h('p', { className: 'gb-modal-note' },
      label('No phone Bots here yet. When creating a Bot on your phone, choose an Agent on this computer.',
        '这台电脑上还没有手机 Bot。在手机工作台创建 Bot 时，选择这台电脑上的 Agent 即可。')),
    bots.length > 0 && h('p', { className: 'bt-set-hint' },
      label('Choose a Bot to open its chats. Messages and settings sync with your phone.',
        '选择 Bot 打开会话。消息和配置都会同步到手机。')),
    bots.map(bot => {
      const route = routeOf(bot.model)
      const name = bot.name + ' · ' + workspaceName(bot)
      return h('div', { key: bot.workspace + '/' + bot.id, className: 'gb-phone-bot-entry', 'data-phone-workspace': bot.workspace },
        h('button', {
          'data-phone-bot-id': bot.id, 'aria-label': label('Open chats', '打开会话') + ' · ' + name,
          className: 'gb-phone-bot-row bt-btn', type: 'button', onClick: () => onOpen(bot),
        }, h(BotMark, { bot, size: 36 }),
        h('span', { className: 'bt-set-copy' },
          h('strong', null, bot.name),
          h('span', { className: 'bt-set-hint' }, [agentName(route) || route, modelName(modelId(bot.model)), presetName(bot.permission)].filter(Boolean).join(' · ')),
          h('span', { className: 'bt-set-hint' }, workspaceName(bot))),
        h(ChatsIcon, { size: 18 })),
        h('button', {
          type: 'button', className: 'bt-soft bt-soft-sm', 'data-phone-bot-edit-id': bot.id,
          'aria-label': t('Edit Bot') + ' · ' + name, onClick: () => onEdit(bot),
        }, t('Edit')))
    }))
}

function usePhoneRead(endpoint, route, refresh = 0) {
  const [result, setResult] = useState(null)
  useEffect(() => {
    if (!endpoint) return
    const controller = new AbortController()
    const accept = value => {
      if (!controller.signal.aborted) setResult({ endpoint, route, refresh, ...value })
    }
    void callTeam(endpoint, route ? { route } : null, controller.signal)
      .then(data => accept({ data }), error => accept({ error }))
    return () => controller.abort()
  }, [endpoint, route, refresh])
  if (result?.endpoint === endpoint && result?.route === route && result?.refresh === refresh) return result
  return { loading: !!endpoint }
}

export function PhoneBotsDialog({ close, onOpen, target, onSaved }) {
  const [refresh, setRefresh] = useState(0)
  const [editing, setEditing] = useState(null)
  const [saved, setSaved] = useState('')
  const [saving, setSaving] = useState(false)
  const { data, error, loading } = usePhoneRead('phone-bots', null, refresh)
  const selected = target ? data?.bots.find(bot => bot.workspace === target.workspace && bot.id === target.id) : editing
  const reload = () => {
    setEditing(null)
    setRefresh(value => value + 1)
  }
  return h(GodbotModal, {
    title: target || editing ? t('Edit Bot') : title(), close: () => { if (!saving) close() }, closeLabel: t('Close'),
    headerAside: !selected && h('button', {
      type: 'button', className: 'bt-soft bt-soft-sm', 'data-phone-bots-refresh': '',
      disabled: loading, onClick: () => { setSaved(''); reload() },
    }, t('Refresh')),
  }, selected ? h(PhoneBotEditor, {
    bot: selected, saving, setSaving, cancel: target ? close : () => setEditing(null), reload,
    onSaved: bot => {
      onSaved?.()
      if (target) close()
      else { setSaved(bot.name); reload() }
    },
  }) : h(Fragment, null,
    saved && h('p', { role: 'status' }, t('Saved {name}', { name: saved })),
    loading && h('p', { role: 'status' }, t('Loading…')),
    error && h('p', { role: 'alert' }, phoneError(error)),
    data && (target
      ? h('p', { role: 'alert' }, label('This phone Bot is unavailable.', '这个手机 Bot 暂不可用。'))
      : h(PhoneBotList, { ...data, onOpen, onEdit: bot => { setSaved(''); setEditing(bot) } }))))
}

export function phoneAgents(view) {
  return [...(view?.detected ?? []), ...(view?.custom ?? [])]
    .filter(agent => /^local-[^/\s]+$/.test(agent.route) && !agent.sandbox && !agent.accountProfileId &&
      !agent.route.startsWith('local-sandbox-') && agent.signedIn !== false)
}

export function phoneBotDraft(bot) {
  return {
    name: bot.name, role: bot.role ?? '', instructions: bot.instructions ?? '',
    permission: bot.permission ?? '', model: bot.model, effort: bot.effort ?? '',
    memoryMode: bot.memoryMode || 'godbot', memoryOff: !!bot.memoryOff, memoryUpkeepOff: !!bot.memoryUpkeepOff,
  }
}

// Only submit edited fields. The host checks the version against the same
// workspace and Bot under its write lock.
export function phoneBotUpdate(bot, draft, confirmed) {
  const original = phoneBotDraft(bot)
  const changes = {}
  for (const key of Object.keys(original)) {
    if (draft[key] === original[key]) continue
    const value = typeof draft[key] === 'string' ? draft[key].trim() : draft[key]
    if (value !== original[key]) changes[key] = value
  }
  if (routeOf(draft.model) !== routeOf(bot.model)) {
    if (!confirmed) return null
    changes.changeEngine = true
  }
  if (!draft.name.trim() || !Object.keys(changes).length) return null
  return { workspace: bot.workspace, id: bot.id, version: bot.version, changes }
}

export function PhoneBotEditor({ bot, saving, setSaving, cancel, reload, onSaved }) {
  const [draft, setDraft] = useState(() => phoneBotDraft(bot))
  const [confirmed, setConfirmed] = useState(false)
  const [failure, setFailure] = useState(null)
  const route = routeOf(draft.model)
  const changedAgent = route !== routeOf(bot.model)
  const catalog = usePhoneRead('local-agents')
  const agents = phoneAgents(catalog.data)
  const available = agents.some(agent => agent.route === route)
  const models = usePhoneRead(available ? 'local-agent-models' : null, route)
  const choices = models.data ?? []
  const selected = choices.find(model => model.id === modelId(draft.model))
  const efforts = selected?.reasoning?.efforts ?? []
  const conflict = failure?.code === 'bot/conflict'
  const request = phoneBotUpdate(bot, draft, confirmed)
  const save = async event => {
    event.preventDefault()
    if (!request || saving || conflict) return
    setSaving(true)
    setFailure(null)
    try {
      const updated = await callTeam('phone-bot-update', request)
      if (updated?.workspace !== bot.workspace || updated.id !== bot.id || !updated.version) {
        throw new Error(label('Could not verify the save. Refresh to check.', '无法确认保存结果，请刷新查看。'))
      }
      onSaved(updated)
    } catch (error) { setFailure(error) }
    finally { setSaving(false) }
  }
  const change = patch => setDraft(current => ({ ...current, ...patch }))
  const choose = model => change({ model, effort: model === bot.model ? bot.effort ?? '' : '' })
  const control = (name, extra) => ({ name, value: draft[name], onChange: e => change({ [name]: e.target.value }), ...extra })
  const select = (name, options, extra) => h('select', control(name, { className: 'bt-select', ...extra }), options)
  const memoryFlag = (key, text, disabled) => h('label', { className: 'gb-phone-toggle' },
    h('input', { name: key, type: 'checkbox', checked: !draft[key], disabled, onChange: e => change({ [key]: !e.target.checked }) }), text)

  return h('form', { 'data-phone-bot-edit': '', onSubmit: save },
    h('div', { className: 'gb-phone-bot-heading' }, h(BotMark, { bot, size: 32 }), workspaceName(bot)),
    h('fieldset', { disabled: saving },
      h('div', { className: 'gb-phone-fields' },
        field(t('Bot name'), h('input', control('name', { className: 'bt-input', required: true, maxLength: 40, autoFocus: true }))),
        field(t('Label'), h('input', control('role', { className: 'bt-input', maxLength: 24 })))),
      field(t('Instructions'), h('textarea', control('instructions', { className: 'bt-input bt-input-area', placeholder: t('What this Bot is responsible for…') }))),
      h('div', { className: 'gb-phone-fields' },
        field(t('Local agent'), select('agent', [
          !available && option(route, agentName(route) || route, true),
          ...agents.map(agent => option(agent.route, agent.name)),
        ], { value: route, disabled: !agents.length, onChange: event => {
          const next = event.target.value
          setConfirmed(false)
          choose(next === routeOf(bot.model) ? bot.model : next + '/default')
        } })),
        field(t('Model'), select('model', [
          !selected && option(draft.model, modelName(modelId(draft.model)), true),
          ...choices.map(model => option(route + '/' + model.id, model.id === 'default' ? t('CLI default') : model.name || model.id)),
        ], { disabled: !choices.length, onChange: event => choose(event.target.value) }))),
      (catalog.error || models.error) && h('p', { role: 'alert' }, hostText((catalog.error || models.error).message)),
      (catalog.loading || models.loading) && h('p', { className: 'bt-set-hint', role: 'status' }, t('Loading…')),
      !available && catalog.data && h('p', { className: 'bt-set-hint' },
        label('This Agent is unavailable. You can still edit other settings.', '这个 Agent 暂不可用，仍可修改其他配置。')),
      changedAgent && h('label', { className: 'gb-phone-toggle' },
        h('input', { type: 'checkbox', checked: confirmed, onChange: e => setConfirmed(e.target.checked) }),
        label('Switch Agents and use the new Agent for future messages.', '确认切换 Agent，后续消息交给新的 Agent 处理。')),
      h('div', { className: 'gb-phone-fields' },
        field(t('Permissions'), select('permission', [
          !permissions.includes(draft.permission) && option(draft.permission, draft.permission || t('Default'), true),
          ...permissions.map(value => option(value, presetName(value))),
        ])),
        (efforts.length > 0 || draft.effort) && field(t('Thinking level'), select('effort', [
          option('', t('Default')),
          draft.effort && !efforts.some(item => item.id === draft.effort) && option(draft.effort, draft.effort),
          ...efforts.map(item => option(item.id, effortName(item))),
        ]))),
      presetDanger(draft.permission) && h('p', { className: 'gb-phone-warning' },
        label('Full access lets this Agent change files outside the workspace without asking.', '完全权限允许 Agent 直接修改工作区以外的文件。')),
      h('details', null,
        h('summary', null, t('Memory')),
        field(t('Memory mode'), select('memoryMode', [
          option('godbot', t('Godbot only')), option('auto', t('Automatic selection')), option('inherit', t('Inherit local memory')),
        ])),
        h('p', { className: 'bt-set-hint' }, t(draft.memoryMode === 'godbot'
          ? 'Disable native memory. Unsupported local Agents cannot start in this mode.'
          : draft.memoryMode === 'auto' ? 'Private chats inherit local memory. Shared tasks request native memory off when supported.'
            : 'Use the Agent’s own memory settings, including on shared tasks.')),
        memoryFlag('memoryOff', t('Use Godbot memory')),
        memoryFlag('memoryUpkeepOff', t('Memory upkeep'), draft.memoryOff))),
    request && h('p', { className: 'bt-set-hint' },
      label('Saving ends any active phone control for this Bot. Grant access again on your phone if needed.',
        '保存后，这个 Bot 正在进行的手机操控会结束。如需继续，请在手机上重新授权。')),
    failure && h('p', { role: 'alert' }, phoneError(failure)),
    h('div', { className: 'gb-modal-actions' },
      h('button', { type: 'button', className: 'bt-soft', disabled: saving, onClick: cancel }, t('Cancel')),
      conflict ? h('button', { type: 'button', className: 'bt-btn bt-btn-primary', onClick: reload }, t('Refresh'))
        : h('button', { type: 'submit', className: 'bt-btn bt-btn-primary', disabled: saving || !request }, t(saving ? 'Saving…' : 'Save changes'))))
}
