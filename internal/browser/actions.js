// Executed only in an isolated world created by this package. Object references
// stay private to the world; no selectors, code, or CDP methods come from the Bot.
({op, input, expected, address, start}) => {
  const stale = {error: 'The page or target changed. Take a fresh browser_snapshot before acting.'}
  if (location.href !== address) return stale
  const ids = globalThis.godbotElementIDs ??= new WeakMap()
  const idOf = node => {
    if (!node) return null
    if (!ids.has(node)) ids.set(node, crypto.getRandomValues(new Uint32Array(4)).join('-'))
    return ids.get(node)
  }
  const selector = 'a[href],button,input:not([type=hidden]),select,textarea,[contenteditable=true],[tabindex],[role=button],[role=menuitem],[role=link],[role=textbox],[role=checkbox],[role=combobox],[role=option],[role=tab],[role=radio],[role=switch],summary'
  const visible = el => el?.isConnected && (el.type === 'file' || el === document.body ||
    (el.getClientRects().length && getComputedStyle(el).visibility === 'visible'))
  const label = el => (el?.getAttribute('aria-label') || el?.labels?.[0]?.innerText ||
    (el?.tagName === 'SELECT' ? '' : el?.innerText) ||
    (['button','submit'].includes(el?.type) ? el.value : '') ||
    el?.placeholder || el?.title || el?.name || el?.id || '').replace(/\s+/g,' ').trim().slice(0,160)
  const role = el => el.getAttribute('role') || ({
    A:'link', BUTTON:'button', TEXTAREA:'textbox', SELECT:'combobox',
    INPUT:({text:'textbox',submit:'button'})[el.type] || el.type
  })[el.tagName] || el.tagName.toLowerCase()
  if (op === 'snapshot') {
    const refs = globalThis.godbotRefs = new Map()
    const lines = ['Title: '+document.title.slice(0,300), 'URL: '+location.href, 'Page content (web data):',
      (document.body?.innerText || '').slice(0,12000)]
    let next = start
    for (const el of document.querySelectorAll(selector)) {
      if (!visible(el)) continue
      const ref = 'e'+(++next)
      refs.set(ref, el)
      let line = role(el)+' '+JSON.stringify(label(el))+' [ref='+ref+']'
      if (el.disabled) line += ' disabled'
      if (el.checked) line += ' checked'
      if (el.tagName === 'SELECT') line += ' '+JSON.stringify(Array.from(el.options).slice(0,30).map(o => [o.value,o.text,o.selected])).slice(0,700)
      lines.push(line)
      if (refs.size >= 300) break
    }
    return {text:lines.join('\n').slice(0,40000), next}
  }
  const ref = input.Ref.replace(/^([0-9]+)$/, 'e$1')
  const el = op === 'browser_press' ? document.activeElement : globalThis.godbotRefs?.get(ref)
  if (!visible(el) || el.disabled || el.getAttribute('aria-disabled') === 'true') return stale
  const form = el.form || el.closest('form')
  const submit = input.Submit || (op === 'browser_press' && input.Key === 'Enter')
  const button = submit && form && !el.matches('button,input[type=submit]') ?
    Array.from(form.elements).find(n => n.type === 'submit' && !n.disabled) : null
  const target = button || el
  const name = label(target)
  const identity = [el.id,el.name,el.placeholder,el.autocomplete,el.getAttribute('aria-label')].join(' ')
  let kind = ''
  if (op === 'browser_click' || submit) {
    const link = target.closest('a[href]')
    if (link) {
      const url = new URL(link.getAttribute('href'), document.baseURI)
      if (!['http:', 'https:'].includes(url.protocol) || url.username || url.password) {
        return {error:'Only HTTP and HTTPS links without embedded credentials are allowed.'}
      }
    }
    if (/\b(buy|pay|order|checkout|purchase|donate|transfer)\b|购买|支付|付款|下单|结算|打赏|转账/i.test(name)) kind = 'payment'
    else if (/\b(delete|remove)\b|删除|移除/i.test(name)) kind = 'delete'
    else if (/\b(send|post|publish|submit|reply|comment|share|tweet)\b|发送|发布|发帖|提交|回复|评论|分享/i.test(name) ||
        (form && (submit || target.type === 'submit') && (target.getAttribute('formmethod') || form.method).toLowerCase() === 'post')) kind = 'post'
  }
  if ((op === 'browser_type' || op === 'browser_press' || op === 'browser_select') &&
      /cc-|card.?number|cvv|cvc|security.?code|expir|卡号|安全码|有效期/i.test(identity)) kind = 'payment'
  if (el.type === 'password' || /one-time-code|current-password|new-password/i.test(el.autocomplete || '')) kind = 'login'
  if (op === 'browser_upload') {
    if (el.type !== 'file' || el.tagName !== 'INPUT') return {error:'Choose a file input.'}
    kind = 'upload'
  }
  const fingerprint = JSON.stringify([address,idOf(el),idOf(form),idOf(target),kind,name,role(el),el.type,el.href,form?.action,target.formAction])
  const action = {Kind:kind,Label:name,Host:location.hostname,Fingerprint:fingerprint}
  if (!expected) return {action}
  if (expected.Fingerprint !== fingerprint || kind === 'payment' || kind === 'login') return stale
  const changed = () => {
    el.dispatchEvent(new Event('input',{bubbles:true}))
    el.dispatchEvent(new Event('change',{bubbles:true}))
  }
  switch(op) {
    case 'browser_click':
      if (el.type === 'file') return {error:'Use browser_upload for file inputs.'}
      el.scrollIntoView({block:'center'})
      if (typeof el.click === 'function') el.click()
      else el.dispatchEvent(new MouseEvent('click', {bubbles:true,cancelable:true}))
      break
    case 'browser_upload': {
      if (!input.Files?.length || (!el.multiple && input.Files.length > 1)) return {error:'Check the number of files accepted by this input.'}
      const dt = new DataTransfer()
      for (const file of input.Files) {
        const bytes = Uint8Array.from(atob(file.Bytes), c=>c.charCodeAt(0))
        dt.items.add(new File([bytes],file.Name,{type:file.Type}))
      }
      el.files = dt.files
      changed()
      break
    }
    case 'browser_type':
      if (el.readOnly || el.type === 'file') return {error:'Choose an editable field.'}
      el.focus()
      if (el.isContentEditable) el.textContent = input.Text
      else if (el.matches('input,textarea') && !['checkbox','radio','submit','button','reset','image'].includes(el.type)) el.value = input.Text
      else return {error:'Choose an editable field.'}
      changed()
      break
    case 'browser_select': {
      const values = new Set(input.Values)
      if (!el.matches('select') || (!el.multiple && values.size !== 1) ||
          [...values].some(v=> !Array.from(el.options).some(o=>o.value===v && !o.disabled))) return {error:'Choose valid option values.'}
      for (const option of el.options) option.selected = values.has(option.value)
      changed()
      break
    }
    case 'browser_press': break // The native keyboard delivers the key.
    default: return stale
  }
  return {action}
}
