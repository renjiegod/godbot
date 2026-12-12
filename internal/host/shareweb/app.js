const byId = id => document.getElementById(id)
const status = text => { byId('status').textContent = text }
const element = (tag, text, className) => {
  const node = document.createElement(tag)
  if (text != null) node.textContent = text
  if (className) node.className = className
  return node
}
const anchor = (label, href) => {
  const node = element('a', label)
  node.href = href
  return node
}
const access = { view: '查看', chat: '聊天', manage: '管理' }
const stages = {
  waiting:'等待中', assigned:'已分配', reported:'待验收', completed:'已完成',
  failed:'失败', blocked:'已阻塞', cancelled:'已取消', skipped:'已跳过',
}
let resources = []
let events
let generation = 0
let previous = ''
let searchVersion = 0

async function api(path, body) {
  const response = await fetch('/share/api/' + path, body === undefined ? { cache: 'no-store' } : {
    method:'POST', headers:{ 'content-type':'application/json' }, body:JSON.stringify(body),
  })
  const result = await response.json()
  if (!response.ok) throw new Error(result.error || '请求失败')
  return result
}

function clearSearch() {
  searchVersion++
  byId('results').replaceChildren()
}
function replaceAccess(items) {
  const changed = JSON.stringify(resources) !== JSON.stringify(items)
  resources = items
  if (changed) {
    clearSearch()
    byId('resources').replaceChildren(...items.map(resource => {
      const li = element('li')
      const link = anchor(null, '#resource=' + encodeURIComponent(resource.id))
      link.setAttribute('aria-label', resource.name + ' · ' + access[resource.role])
      link.append(element('span',resource.name),element('small',access[resource.role]))
      li.append(link)
      return li
    }))
  }
}

const currentKey = () => new URLSearchParams(location.hash.slice(1)).get('resource')
const actionButton = (label, fn, className) => {
  const button = element('button',label,className)
  button.type = 'button'
  button.onclick = async () => {
    const key = currentKey()
    button.disabled = true
    button.setAttribute('aria-busy','true')
    button.textContent = label.length > 2 ? '正在提交' : '提交中'
    try {
      await fn()
      if (key === currentKey()) { status(''); await refresh() }
    } catch (error) {
      if (key === currentKey()) {
        status(error.message)
        byId('status').scrollIntoView({block:'nearest'})
      }
    } finally {
      button.textContent = label
      button.removeAttribute('aria-busy')
      button.disabled = false
    }
  }
  return button
}
function composer(path) {
  const section = element('section')
  section.dataset.composer = path
  const box = element('textarea')
  box.setAttribute('aria-label','消息')
  box.placeholder = '输入消息'
  const send = actionButton('发送',async () => {
    const text = box.value
    if (!text.trim()) { box.focus(); throw new Error('请输入消息') }
    await api(path + '/chat',{ text,requestId:crypto.randomUUID() })
    if (box.value === text) box.value = ''
  },'primary')
  const file = element('input')
  file.type = 'file'
  file.setAttribute('aria-label','选择附件')
  const attachments = element('div',null,'attachments')
  const limit = element('small','单个附件最大 2 MiB')
  limit.id = 'size-limit'
  file.setAttribute('aria-describedby',limit.id)
  attachments.append(file, actionButton('上传附件',async () => {
    const selected = file.files?.[0]
    if (!selected) { file.focus(); throw new Error('请选择文件') }
    if (selected.size > 2*1024*1024) throw new Error('附件超过 2 MiB')
    const reader = new FileReader()
    const encoded = await new Promise((resolve,reject) => {
      reader.onload = () => resolve(reader.result.split(',')[1])
      reader.onerror = () => reject(new Error('无法读取附件'))
      reader.readAsDataURL(selected)
    })
    await api(path + '/files',{name:selected.name,data:encoded})
    if (file.files?.[0] === selected) file.value = ''
  }), limit)
  section.append(box,send,attachments)
  return section
}

function messageView(data, path) {
  const title = element('div',null,'resource-title')
  const exportLink = anchor('导出会话证据','/share/api/' + path + '/export')
  exportLink.download = 'godbot-export.json'
  title.append(element('h1',data.name),exportLink)
  const messages = element('section',null,'messages')
  messages.append(element('h2','会话'))
  if (!data.messages?.length) messages.append(element('p','暂无消息'))
  for (const msg of data.messages ?? []) {
    const row = element('article',null,msg.kind)
    row.append(element('small',msg.kind === 'user' ? '用户' : msg.kind === 'post' ? '群聊' : 'Bot'),element('div',msg.text))
    messages.append(row)
  }
  const parts = [title,messages]
  const drafts = new Map(Array.from(document.querySelectorAll('[data-review]'), input => [input.dataset.review,input.value]))
  const tasks = element('section')
  if (data.tasks.length) { tasks.append(element('h2','任务')); parts.push(tasks) }
  for (const task of data.tasks) {
    const card = element('article',null,'task')
    const title = element('h3',task.title)
    title.append(element('small',stages[task.status] ?? task.status))
    card.append(title,element('div',task.evidence || task.criteria))
    if (data.role === 'manage' && task.status === 'reported') {
      const reason = element('input')
      reason.setAttribute('aria-label','退回原因')
      reason.placeholder = '退回原因'
      reason.dataset.review = JSON.stringify([task.id,task.revision,task.evidenceRevision])
      reason.value = drafts.get(reason.dataset.review) ?? ''
      const review = approve => {
        if (!approve && !reason.value.trim()) { reason.focus(); throw new Error('请填写退回原因') }
        return api(path + '/review', { id:task.id, revision:task.revision, evidenceRevision:task.evidenceRevision,
          approve, reason:reason.value })
      }
      const actions = element('div',null,'actions')
      const back = element('div',null,'return')
      back.append(reason,actionButton('退回任务',() => review(false)))
      actions.append(actionButton('验收通过',() => review(true)),back)
      card.append(actions)
    }
    tasks.append(card)
  }
  const pending = element('section')
  if (data.approvals.length) { pending.append(element('h2','待审批')); parts.push(pending) }
  for (const request of data.approvals) {
    const item = element('article',request.text || request.tool)
    if (data.role === 'manage') {
      const actions = element('div',null,'actions')
      for (const [choice,label] of [['allow','允许'],['reject','拒绝']]) {
        actions.append(actionButton(label, () => api(path + '/approve',{id:request.id,choice})))
      }
      item.append(actions)
    }
    pending.append(item)
  }
  const files = element('section',null,'files')
  if (data.files.length) { files.append(element('h2','附件')); parts.push(files) }
  for (const item of data.files) files.append(anchor(item.name, '/share/api/' + path + '/files/' + encodeURIComponent(item.id)))
  return parts
}

async function refresh() {
  const key = currentKey()
  for (const link of byId('resources').querySelectorAll('a')) {
    if (key && link.hash === '#resource=' + encodeURIComponent(key)) link.setAttribute('aria-current', 'page')
    else link.removeAttribute('aria-current')
  }
  const ticket = ++generation
  const root = byId('detail')
  const editor = document.querySelector('[data-composer]')
  if (root.dataset.key !== (key ?? '')) {
    editor?.remove()
    status('')
    previous = ''
    root.dataset.key = key ?? ''
    root.replaceChildren(element('p','正在加载…'))
  }
  if (!key || !resources.some(r => r.id === key)) {
    editor?.remove()
    previous = ''
    const title = element('h1',key ? '此资源不可用' : '共享工作区')
    const hint = resources.length ? '选择一个已授权的资源，查看会话和任务。' : '当前账号还没有获授权的资源。'
    root.replaceChildren(title, element('p',hint))
    return
  }
  try {
    const path = 'resources/' + encodeURIComponent(key)
    const data = await api(path)
    const fingerprint = JSON.stringify(data)
    if (ticket !== generation || fingerprint === previous) return
    const focused = document.activeElement
    root.replaceChildren(...messageView(data,path))
    if (focused.dataset.review) {
      const next = Array.from(root.querySelectorAll('[data-review]')).find(input => input.dataset.review === focused.dataset.review)
      next?.focus({preventScroll:true})
      next?.setSelectionRange(focused.selectionStart,focused.selectionEnd)
    }
    previous = fingerprint
    // Live updates must not detach the focused editor or reset a pending upload.
    if (data.role === 'view') editor?.remove()
    else if (!editor?.isConnected) byId('status').before(composer(path))
  } catch (error) {
    if (ticket === generation) { previous = ''; editor?.remove(); root.replaceChildren(element('h1',error.message)) }
  }
}

async function join() {
  const invitation = new URLSearchParams(location.hash.slice(1)).get('invite')
  if (invitation) {
    history.replaceState(null,'',location.pathname)
    await api('join',{invite:invitation})
  }
  const signIn = await api('sign-in').catch(() => ({}))
  byId('single-sign-on').hidden = signIn.sso !== true
  const person = await api('me')
  byId('single-sign-on').hidden = true
  byId('person').textContent = person.name
  replaceAccess(person.resources)
  await refresh()
  events = new EventSource('/share/api/events')
  events.addEventListener('refresh',async event => {
    replaceAccess(JSON.parse(event.data).resources)
    await refresh()
  })
  events.addEventListener('revoked',() => {
    events.close()
    replaceAccess([])
    void refresh()
    status('当前身份授权已撤销')
  })
}
window.addEventListener('hashchange',refresh)
byId('query').oninput = clearSearch
byId('search').onsubmit = async e => {
  e.preventDefault()
  const query = byId('query').value.trim()
  if (!query) { clearSearch(); byId('query').focus(); return }
  const ticket = ++searchVersion
  const results = byId('results')
  results.textContent = '正在搜索…'
  try {
    const matches = await api('search?q=' + encodeURIComponent(query))
    if (ticket !== searchVersion) return
    if (!matches.length) { results.textContent = '没有匹配的消息或任务'; return }
    results.replaceChildren(...matches.map(hit => {
      const link = anchor(null,'#resource=' + encodeURIComponent(hit.resource))
      link.append(element('strong',resources.find(r => r.id === hit.resource)?.name),element('span',hit.text))
      return link
    }))
  } catch(error) { if (ticket === searchVersion) results.textContent = error.message }
}
join().catch(error => {
  byId('detail').replaceChildren(element('h1','无法打开共享工作区'))
  status(error.message)
})
