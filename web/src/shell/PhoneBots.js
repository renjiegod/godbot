import { createElement as h, Fragment, useEffect, useMemo, useState } from 'react'
import { GodbotModal } from '../../../src/client/modal.js'
import { routeOf } from '../../../src/client/team-ui/agent-routes.js'
import { ChatsIcon, ChevronRightIcon, PhoneControlIcon } from '../../../src/client/team-ui/icons.js'
import { hostText, language, t } from '../../../src/client/team-ui/i18n.js'
import { agentName } from '../../../src/client/team-ui/local-sign-in-model.js'
import { toTraditional } from '../../../src/client/team-ui/locales/zh-tw.js'
import { BotMark } from '../../../src/client/team-ui/mark.js'
import { effortName } from '../../../src/client/team-ui/model-options.js'
import { presetDanger, presetName } from '../../../src/client/team-ui/permission-picker.js'
import { callRpc, callTeam, TeamHttpError } from '../transport/http-client.js'

const label = (en, zh) => language() === 'zh-TW' ? toTraditional(zh) : language().startsWith('zh') ? zh : en
export { label as phoneLabel }
const title = () => label('Phone Bots', '手机 Bot')
export const workspaceName = bot => label('Phone workspace', '手机工作台') + ' · ' + bot.workspace.slice(0, 8)
const field = (caption, control) => h('label', { className: 'bt-field' }, h('span', { className: 'bt-field-label' }, caption), control)
const option = (value, text, disabled = false) => h('option', { key: value, value, disabled }, text)
const permissions = ['read-only', 'workspace-write', 'danger-full-access']
const modelName = id => id === 'default' ? t('CLI default') : id
const modelId = (ref = '') => ref.slice(ref.indexOf('/') + 1)

// Bind the destination when the surface mounts. A failed remote call must
// never be retried on the controlling computer's team or phone workspace.
export function remotePhoneCall(peerId) {
  return async (endpoint, payload = null, signal) => {
    if (!peerId) throw new TeamHttpError('bot/invalid', t('Connection unavailable'))
    const reply = await callRpc('workbench', { action: 'phone', id: peerId, endpoint, payload }, signal)
    if (!reply?.ok) throw new TeamHttpError(reply?.error?.code, reply?.error?.message)
    return reply.value
  }
}

export function phoneError(error, remote = false) {
  if (error.code === 'bot/conflict') {
    return label('This Bot changed elsewhere. Refresh to discard this draft and load the latest settings.', '此 Bot 已在其他地方修改。刷新会放弃当前草稿并读取最新配置。')
  }
  if (error.code === 'bot/read-only') return t('This host is read-only.')
  if (remote && error.code === 'bot/unsupported') return label('Update Godbot on the remote computer to manage phone Bots.', '请更新远程电脑上的 Godbot 后再管理手机 Bot。')
  if (remote && error.code === 'bot/forbidden') return label(
    'On the execution computer, open Phone Bots → Remote access and allow this workbench. Then refresh.',
    '请在执行电脑的「手机 Bot → 远程访问」中允许这个工作台，然后刷新。')
  if (error.message === 'Could not verify phone workbench access.') return label(
    'Could not verify access. Check the relay connection and refresh.', '暂时无法核对访问权限，请检查中继连接并刷新。')
  if (error.code === 'bot/forbidden') return label('Open the workbench directly on this computer.', '请在这台电脑的本机工作台管理手机 Bot。')
  if (error.message?.startsWith('This Godbot host does not run phone-')) {
    return label('Update Godbot on this computer to manage phone Bots.', '请更新这台电脑上的 Godbot 后再管理手机 Bot。')
  }
  if (error.message?.startsWith('This Agent cannot disable native memory.')) {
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
export function PhoneBotList({ bots, unavailable, onEdit, onOpen, remote }) {
  return h(Fragment, null,
    unavailable > 0 && h('p', { role: 'alert' },
      label('Some phone workspaces could not be read. Refresh to retry.', '部分手机工作台暂时无法读取，请刷新重试。')),
    bots.length === 0 && !unavailable && h('p', { className: 'gb-modal-note' }, remote
      ? label('No shared phone Bots here. Choose this computer when creating a Bot on your phone, or check Phone Bots → Remote access on that computer.',
        '没有可访问的手机 Bot。在手机上创建 Bot 时选择这台远程电脑，或在那台电脑的「手机 Bot → 远程访问」中检查授权。')
      : label('No phone Bots here yet. When creating a Bot on your phone, choose an Agent on this computer.',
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

function usePhoneRead(call, endpoint, { route, refresh, workspace } = {}) {
  const [result, setResult] = useState(null)
  useEffect(() => {
    if (!endpoint) return
    const controller = new AbortController()
    const accept = value => {
      if (!controller.signal.aborted) setResult({ call, endpoint, route, refresh, workspace, ...value })
    }
    void call(endpoint, route || workspace ? { route, workspace } : null, controller.signal)
      .then(data => accept({ data }), error => accept({ error }))
    return () => controller.abort()
  }, [call, endpoint, route, refresh, workspace])
  if (result?.call === call && result.endpoint === endpoint && result.route === route && result.refresh === refresh && result.workspace === workspace) return result
  return { loading: !!endpoint }
}

export function PhoneBotsDialog({ close, onOpen, target, onSaved, remote }) {
  const call = useMemo(() => remote ? remotePhoneCall(remote.id) : callTeam, [remote?.id])
  const [refresh, setRefresh] = useState(0)
  const [editing, setEditing] = useState(null)
  const [access, setAccess] = useState(false)
  const [saved, setSaved] = useState('')
  const [saving, setSaving] = useState(false)
  const { data, error, loading } = usePhoneRead(call, 'phone-bots', { refresh })
  const selected = target ? data?.bots.find(bot => bot.workspace === target.workspace && bot.id === target.id) : editing
  const reload = () => {
    setEditing(null)
    setRefresh(value => value + 1)
  }
  return h(GodbotModal, {
    title: access ? label('Phone Bots · Remote access', '手机 Bot · 远程访问') : target || editing ? t('Edit Bot') : title(),
    close: () => { if (!saving) close() }, closeLabel: t('Close'),
    headerAside: !selected && !access && h('button', {
      type: 'button', className: 'bt-soft bt-soft-sm', 'data-phone-bots-refresh': '',
      disabled: loading, onClick: () => { setSaved(''); reload() },
    }, t('Refresh')),
  }, remote && h('p', { className: 'gb-phone-bot-heading' }, t('Remote workbench') + ' · ' + (remote.name || remote.id)),
  access && !remote ? h(PhoneBotAccess, { bots: data.bots, saving, setSaving, back: () => setAccess(false) })
    : selected ? h(PhoneBotEditor, {
    bot: selected, call, saving, setSaving, cancel: target ? close : () => setEditing(null), reload,
    onSaved: bot => {
      onSaved?.()
      if (target) close()
      else { setSaved(bot.name); reload() }
    },
  }) : h(Fragment, null,
    saved && h('p', { role: 'status' }, t('Saved {name}', { name: saved })),
    loading && h('p', { role: 'status' }, t('Loading…')),
    error && h('p', { role: 'alert' }, phoneError(error, remote)),
    data && (target
      ? h('p', { role: 'alert' }, label('This phone Bot is unavailable.', '这个手机 Bot 暂不可用。'))
      : h(PhoneBotList, { ...data, remote, onOpen, onEdit: bot => { setSaved(''); setEditing(bot) } })),
    !remote && !target && data?.bots.length > 0 && h('div', { className: 'gb-modal-actions' },
      h('button', { type: 'button', className: 'bt-soft bt-soft-sm', 'data-phone-bot-access': '', onClick: () => setAccess(true) },
        label('Remote access', '远程访问')))))
}

function PhoneBotAccess({ bots, saving, setSaving, back }) {
  const [workspace, setWorkspace] = useState(bots[0].workspace)
  const [refresh, setRefresh] = useState(0)
  const [confirm, setConfirm] = useState('')
  const [failure, setFailure] = useState(null)
  const workspaces = [...new Set(bots.map(bot => bot.workspace))]
  const { data, loading, error } = usePhoneRead(callTeam, 'phone-bot-access', { workspace, refresh })
  const name = key => bots.filter(bot => bot.workspace === key).map(bot => bot.name).join(', ')
  const save = async (target, allow) => {
    if (saving) return
    setSaving(true)
    setFailure(null)
    try {
      const result = await callTeam('phone-bot-access', { workspace, target, allow })
      if (result.workspace !== workspace || result.targets.find(t => t.id === target)?.allowed !== allow) {
        throw new Error(label('Could not verify access. Refresh to check.', '未能核对权限，请刷新查看。'))
      }
      setConfirm('')
      setRefresh(value => value + 1)
    } catch (error) { setFailure(error) }
    finally { setSaving(false) }
  }
  const action = (title, onClick, extra) => h('button', {
    type: 'button', className: 'bt-soft bt-soft-sm', disabled: saving, onClick, ...extra,
  }, title)
  return h('div', { className: 'gb-phone-access' },
    field(label('Phone workspace', '手机工作台'), h('select', {
      className: 'bt-select', value: workspace, disabled: saving, onChange: event => {
        setConfirm(''); setFailure(null); setWorkspace(event.target.value)
      },
    }, workspaces.map(key => option(key, key.slice(0, 8) + ' · ' + name(key))))),
    h('p', { className: 'bt-set-hint' }, label(
      'Allowed computers can read all chats and files in this workspace, send messages, and change Bot settings and execution permissions. App control still needs approval on the phone.',
      '获准的电脑可查看此工作台所有 Bot 的会话和文件、发送消息、修改配置和执行权限。操控手机应用仍需在手机上确认。')),
    loading && h('p', { role: 'status' }, t('Loading…')),
    (failure || error) && h('p', { role: 'alert' }, phoneError(failure || error)),
    data?.targets.length === 0 && h('p', { className: 'gb-modal-note' }, label(
      'Sign in to a relay account or pair a remote workbench first.', '请先登录中继账号或配对远程工作台。')),
    data?.targets.map(target => h('div', { key: target.id, className: 'bt-set-row', 'data-phone-access-target': target.account ? 'account' : 'invite' },
      h('div', { className: 'bt-set-copy' },
        h('strong', null, target.account ? label('Computers on my account', '同账号电脑') : target.name || target.peer),
        h('div', { className: 'bt-set-hint' }, [target.account ? target.name : target.peer,
          !target.unavailable && (target.allowed ? label('Allowed', '已允许') : label('Not allowed', '未允许'))].filter(Boolean).join(' · ')),
        target.unavailable && h('p', { role: 'alert' }, label('Account directory unavailable.', '账号设备目录不可用。'))),
      target.allowed || target.unavailable ? action(label('Revoke', '撤销'), () => save(target.id, false), { 'data-phone-revoke': '' })
        : confirm === target.id ? h(Fragment, null, action(t('Cancel'), () => setConfirm('')),
          action(label('Confirm access', '确认授权'), () => save(target.id, true), { 'data-phone-confirm': '' }))
          : action(label('Allow', '允许'), () => setConfirm(target.id), { 'data-phone-allow': '' }))),
    h('div', { className: 'gb-modal-actions' }, action(t('Back'), back),
      action(t('Refresh'), () => { setConfirm(''); setFailure(null); setRefresh(value => value + 1) })))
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

export function PhoneBotEditor({ bot, call = callTeam, saving, setSaving, cancel, reload, onSaved }) {
  const [draft, setDraft] = useState(() => phoneBotDraft(bot))
  const [confirmed, setConfirmed] = useState(false)
  const [failure, setFailure] = useState(null)
  const route = routeOf(draft.model)
  const changedAgent = route !== routeOf(bot.model)
  const catalog = usePhoneRead(call, 'local-agents', { workspace: bot.workspace })
  const agents = phoneAgents(catalog.data)
  const available = agents.some(agent => agent.route === route)
  const models = usePhoneRead(call, available ? 'local-agent-models' : null, { route, workspace: bot.workspace })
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
      const updated = await call('phone-bot-update', request)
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
      (catalog.error || models.error) && h('p', { role: 'alert' }, phoneError(catalog.error || models.error, call !== callTeam)),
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
    failure && h('p', { role: 'alert' }, phoneError(failure, call !== callTeam)),
    h('div', { className: 'gb-modal-actions' },
      h('button', { type: 'button', className: 'bt-soft', disabled: saving, onClick: cancel }, t('Cancel')),
      conflict ? h('button', { type: 'button', className: 'bt-btn bt-btn-primary', onClick: reload }, t('Refresh'))
        : h('button', { type: 'submit', className: 'bt-btn bt-btn-primary', disabled: saving || !request }, t(saving ? 'Saving…' : 'Save changes'))))
}
