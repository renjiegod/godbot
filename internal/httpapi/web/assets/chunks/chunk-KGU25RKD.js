import{a as We,e as Lt,f as Mt}from"./chunk-Q7ESSNCL.js";import{a as c}from"./chunk-3H2NMEGL.js";import{a as Ie,d as Xe,f as jt}from"./chunk-JTW4CIKP.js";import{Ga as zt,P as Ot,ma as Je,r as At}from"./chunk-CI5ZF2QK.js";import{a as Pt}from"./chunk-YMMHYWXR.js";import{f as Et,g as Rt}from"./chunk-3LYXZCD7.js";import{a as ie}from"./chunk-7UQZQJOS.js";import{b as Dt}from"./chunk-EQ4UPO3L.js";import{a as Te,d as g,e as Ue,g as ct}from"./chunk-3CKHRABP.js";import{b as Ne}from"./chunk-6DHFEWGX.js";var sr={dsh:"dsh",codex:"Codex",claude:"Claude Code",antigravity:"Antigravity"};function Se(e){return e==null?"":typeof e=="string"?e:Array.isArray(e)?e.map(Se).filter(Boolean).join(`
`):JSON.stringify(e,null,2)}function dt(e){return Array.isArray(e)?e.map(t=>{if(typeof t=="string")return{value:t,label:t};let n=t.optionId??t.id??t.value??t.key??t.label;return{value:n,label:t.name??t.label??t.title??String(n)}}).filter(t=>t.value!=null):[]}var vn={queued:"\u5DF2\u6392\u961F",pending:"\u5F85\u5904\u7406",dispatching:"\u6295\u9012\u4E2D",sent:"\u5DF2\u53D1\u9001",accepted:"\u5DF2\u63A5\u6536",delivered:"\u5DF2\u6295\u9012",starting:"\u542F\u52A8\u4E2D",preparing:"\u51C6\u5907\u5DE5\u4F5C\u76EE\u5F55","workspace-error":"\u5DE5\u4F5C\u76EE\u5F55\u51C6\u5907\u5931\u8D25",running:"\u8FD0\u884C\u4E2D",idle:"\u7A7A\u95F2",stopping:"\u6B63\u5728\u505C\u6B62",stopped:"\u5DF2\u505C\u6B62",interrupted:"\u5DF2\u6253\u65AD",cancelled:"\u5DF2\u53D6\u6D88",canceled:"\u5DF2\u53D6\u6D88",failed:"\u5931\u8D25",error:"\u51FA\u9519",completed:"\u5DF2\u5B8C\u6210",skipped:"\u5DF2\u8DF3\u8FC7",done:"\u5DF2\u5B8C\u6210",succeeded:"\u5DF2\u5B8C\u6210",blocked:"\u5DF2\u963B\u585E",disconnected:"\u5DF2\u65AD\u5F00",approved:"\u5DF2\u901A\u8FC7",rejected:"\u672A\u901A\u8FC7",unknown:"\u5F85\u6838\u5BF9",awaiting_review:"\u5F85\u9A8C\u6536",review:"\u5F85\u9A8C\u6536",assigned:"\u5DF2\u5206\u914D",submitted:"\u5F85\u9A8C\u6536",open:"\u5F85\u5904\u7406",waiting:"\u7B49\u5F85\u4E2D",answered:"\u5DF2\u56DE\u7B54",written:"\u5DF2\u5199\u5165",retained:"\u5DF2\u4FDD\u7559",withdrawn:"\u5DF2\u64A4\u56DE",reported:"\u5F85\u9A8C\u6536","awaiting-report":"\u7B49\u5F85\u6210\u5458\u62A5\u544A",transferring:"\u6B63\u5728\u79FB\u4EA4",settled:"\u672C\u8F6E\u5DF2\u7ED3\u675F","awaiting-stop":"\u7B49\u5F85\u505C\u6B62","awaiting-ack":"\u7B49\u5F85\u56DE\u6267",working:"\u6267\u884C\u4E2D",expired:"\u5DF2\u5931\u6548",connecting:"\u6B63\u5728\u8FDE\u63A5",answering:"\u63D0\u4EA4\u4E2D",writing:"\u5199\u5165\u4E2D",lost:"\u8FDE\u63A5\u4E22\u5931",closed:"\u5DF2\u5173\u95ED",resolved:"\u5DF2\u5904\u7406",requires_action:"\u7B49\u5F85\u5904\u7406"},ut=e=>vn[e]??e??"\u5F85\u5C31\u7EEA",Ft=e=>!e.status||["open","pending","waiting"].includes(e.status);function lr(e){async function t(n,r,...a){let i=await e.rpc.call("/api",`godbot/${n}`,{args:r},...a);if(!i.ok)throw new Error(`${i.error.code} \xB7 ${i.error.message}`);return i.value}return{machineHost:n=>n.action==="enable"||n.action==="disable"?t("machineHost",{request:n},AbortSignal.timeout(12e4)):t("machineHost",{request:n}),machine:(n,r)=>{let a=n.method==="desktop.requestControl"||n.method==="desktop.signal"&&n.params?.signal?.type==="offer";return t("machine",{request:n},r??(a?AbortSignal.timeout(12e4):void 0))},terminalStatus:n=>t("terminalStatus",{request:n}),terminalOpen:n=>t("terminalOpen",{request:n}),terminalRead:(n,r)=>t("terminalRead",{request:n},r),terminalWrite:n=>t("terminalWrite",{request:n}),terminalResize:n=>t("terminalResize",{request:n}),terminalClose:n=>t("terminalClose",{request:n}),snapshot:n=>t("snapshot",n??{}),dispatch:n=>t("dispatch",{request:n}),slashCommands:n=>t("slashCommands",{target:n}),claudeReportSession:n=>t("claudeReportSession",{target:n}),claudeStats:n=>t("claudeStats",{target:n}),runSlash:n=>t("dispatch",{request:{...n,action:"slash.run"}})}}function cr(e){let t=new Map;async function n(r){let a=JSON.stringify(r,(s,d)=>d&&typeof d=="object"&&!Array.isArray(d)?Object.fromEntries(Object.entries(d).sort(([x],[y])=>x.localeCompare(y))):d),i=await crypto.subtle.digest("SHA-256",new TextEncoder().encode(a));return"dsh.godbot.request.v1."+Array.from(new Uint8Array(i),s=>s.toString(16).padStart(2,"0")).join("")}return{async begin(r){let a=await n(r),i=t.get(a);try{i??=e?.getItem(a)}catch{}i??=crypto.randomUUID(),t.set(a,i);try{e?.setItem(a,i)}catch{}return{key:a,id:i}},complete({key:r,id:a}){t.get(r)===a&&t.delete(r);try{e?.getItem(r)===a&&e.removeItem(r)}catch{}}}}function Bt(e){return{taskId:e.id,expectedOwnerId:e.ownerId,expectedRevision:e.revision}}function Ht(e,t=95){let n=Se(e).trim(),r=n.replace(/\s+/gu," ");return{full:n,summary:r.length>t?r.slice(0,t).trimEnd()+"\u2026":r,expandable:r!==n||r.length>t}}var b=Ne(Te(),1);var we=Ne(Te(),1);var wn=1600;function mt(e){return navigator.clipboard?.writeText?navigator.clipboard.writeText(e):new Promise((t,n)=>{let r=document.createElement("textarea");r.value=e,r.setAttribute("readonly",""),r.style.cssText="position:fixed;top:0;left:0;opacity:0;pointer-events:none",document.body.append(r),r.select();let a=document.execCommand?.("copy")===!0;r.remove(),a?t():n(new Error("copy failed"))})}function yn({id:e,className:t}){let[n,r]=(0,we.useState)(!1),a=(0,we.useRef)(void 0);if((0,we.useEffect)(()=>()=>clearTimeout(a.current),[]),typeof e!="string"||e==="")return null;let i=d=>{d.stopPropagation(),mt(e).then(()=>{r(!0),clearTimeout(a.current),a.current=setTimeout(()=>r(!1),wn)},()=>{})},s=n?g("Session ID copied"):g("Copy session ID");return(0,we.createElement)("button",{type:"button",className:t?`bt-copy-id ${t}`:"bt-copy-id","data-copied":n||void 0,"aria-label":s,title:`${s}
${e}`,onClick:i},n?(0,we.createElement)(At,{key:"done"}):(0,we.createElement)(Ot,{key:"copy"}))}function pr({id:e,className:t}){return typeof e!="string"||e===""?null:(0,we.createElement)("div",{className:t?`bt-sid ${t}`:"bt-sid"},(0,we.createElement)("span",{className:"bt-sid-label"},"ID"),(0,we.createElement)("code",{className:"bt-sid-value",title:e},e),(0,we.createElement)(yn,{id:e}))}var gr=`
.bt-copy-id{flex:none;display:inline-grid;place-items:center;width:22px;height:22px;padding:0;border:0;border-radius:6px;background:none;color:var(--bt-ink-3);cursor:pointer;transition:color .12s,background-color .12s,opacity .12s}
.bt-copy-id svg{width:14px;height:14px;margin:0}
.bt-copy-id:hover{color:var(--bt-ink);background:var(--bt-hover)}
.bt-copy-id[data-copied]{color:var(--bt-green)}
.bt-copy-id:focus-visible{outline:2px solid var(--bt-accent);outline-offset:-2px}
.bt-sid{display:flex;align-items:center;gap:6px;max-width:100%;min-width:0;margin-top:6px;font-size:11px;line-height:16px;color:var(--bt-ink-3)}
.bt-sid-label{flex:none;font-weight:600;letter-spacing:.02em}
.bt-sid-value{min-width:0;overflow:hidden;text-overflow:ellipsis;white-space:nowrap;font-family:var(--bt-mono,ui-monospace,SFMono-Regular,Menlo,monospace);font-size:11px;color:var(--bt-ink-2);user-select:all}
.gb-chat-title>.bt-copy-id{margin-inline:4px}
.gb-chat-title>.gb-chat-title-text+.bt-copy-id{margin-inline:-6px 4px}
.bt-drawer-sid{justify-content:center;margin-top:8px}
@media (hover:hover){
  .bt-smenu-row:not(:hover):not(:focus-within)>.bt-copy-id:not([data-copied]){opacity:0}
}
`;var oe=Ne(Te(),1);function xn(e){let t=new Promise((n,r)=>{let a=document.createElement("canvas");a.width=e.naturalWidth,a.height=e.naturalHeight,a.getContext("2d").drawImage(e,0,0),a.toBlob(i=>i?n(i):r(new Error("Image encoding failed")),"image/png")});return navigator.clipboard.write([new ClipboardItem({"image/png":t})])}async function kn(e,t){if(!window.showSaveFilePicker){let a=document.createElement("a");a.href=e,a.download=t,a.click();return}let n=await window.showSaveFilePicker({suggestedName:t}),r=await fetch(e,{credentials:"same-origin",cache:"no-store"});if(!r.ok||!r.body)throw new Error("Image download failed");await r.body.pipeTo(await n.createWritable())}function qt({src:e,downloadUrl:t,name:n,onError:r,onLoad:a}){let i=(0,oe.useRef)(null),s=(0,oe.useRef)(null),[d,x]=(0,oe.useState)(!1),[y,u]=(0,oe.useState)(null),[l,w]=(0,oe.useState)(""),[m,p]=(0,oe.useState)(""),f=(0,oe.useRef)();(0,oe.useEffect)(()=>()=>clearTimeout(f.current),[]);let k=l==="Could not copy the image. Right-click again to use the browser menu.";(0,oe.useLayoutEffect)(()=>{let R=s.current;if(!R)return;R.showPopover();let P=R.getBoundingClientRect();return R.style.left=Math.max(0,Math.min(y.x,window.innerWidth-P.width))+"px",R.style.top=Math.max(0,Math.min(y.y,window.innerHeight-P.height))+"px",R.querySelector("button").focus({preventScroll:!0}),()=>R.hidePopover()},[y]);function I(){i.current?.naturalWidth&&(u(null),x(!0))}function B(){u(null),x(!1)}function S(R){if(!i.current?.naturalWidth||k||!window.ClipboardItem||!navigator.clipboard?.write||!HTMLElement.prototype.showPopover)return;R.preventDefault();let P=R.currentTarget,_=P.getBoundingClientRect(),X=R.type==="keydown"||!R.clientX&&!R.clientY;u({target:P,x:X?_.left:R.clientX,y:X?_.bottom:R.clientY})}function M(){u(null),y?.target.focus({preventScroll:!0})}function V(R){(R.key==="ContextMenu"||R.shiftKey&&R.key==="F10")&&S(R)}async function ae(){M(),clearTimeout(f.current),p("Copying image\u2026");try{await xn(i.current),w(""),p("Image copied"),f.current=setTimeout(()=>p(""),2e3)}catch{p(""),w("Could not copy the image. Right-click again to use the browser menu.")}}async function le(){M();try{await kn(t,n),w("")}catch(R){R.name!=="AbortError"&&w("Could not save this file")}}let q=(0,oe.createElement)(oe.Fragment,null,y&&(0,oe.createElement)("div",{ref:s,className:"gb-transfer-image-menu",popover:"auto",role:"menu","aria-label":g("{name} actions",{name:n}),onToggle:R=>{R.newState==="closed"&&u(null)},onBlur:R=>{R.relatedTarget&&!R.currentTarget.contains(R.relatedTarget)&&u(null)},onKeyDown:R=>{R.key==="Escape"?(R.preventDefault(),R.stopPropagation(),M()):zt(s.current,R,y.target)}},(0,oe.createElement)("button",{type:"button",role:"menuitem",onClick:ae},g("Copy image")),(0,oe.createElement)("button",{type:"button",role:"menuitem",onClick:le},g("Save image as\u2026"))),m&&(0,oe.createElement)("small",{className:"gb-transfer-muted",role:"status"},g(m)),l&&(0,oe.createElement)("small",{className:"gb-modal-note",role:"alert"},g(l)));return(0,oe.createElement)(oe.Fragment,null,(0,oe.createElement)("button",{type:"button",className:"gb-transfer-image-trigger","aria-label":g("Enlarge {name}",{name:n}),"aria-haspopup":"dialog",title:g("Double-click to enlarge"),onClick:R=>{R.detail===0&&I()},onDoubleClick:I,onContextMenu:S,onKeyDown:V},(0,oe.createElement)("img",{ref:i,className:"gb-transfer-image",src:e,alt:n,loading:"lazy",decoding:"async",draggable:!1,onError:r,onLoad:a})),d?(0,oe.createElement)(Ie,{title:n,close:B,closeLabel:g("Close"),dismissOnBackdrop:!0},(0,oe.createElement)("img",{className:"gb-transfer-image-full",src:e,alt:n,tabIndex:0,"aria-haspopup":"menu",onContextMenu:S,onKeyDown:V,onError:r}),q):q)}var Ut=`.gb-transfer-content .gb-transfer-image-trigger {
  display: block;
  min-height: 0;
  max-width: 100%;
  padding: 0;
  border: 0;
  border-radius: 7px;
  background: transparent;
  box-shadow: none;
  cursor: zoom-in;
  touch-action: manipulation;
}
.gb-modal:has(> .gb-modal-body > .gb-transfer-image-full) { --gb-modal-width: 80rem; }
.gb-transfer-image-full {
  display: block;
  width: 100%;
  height: min(78dvh, calc(100dvh - var(--gb-modal-top) - 2 * var(--gb-modal-gutter) - 96px));
  object-fit: contain;
}
.gb-transfer-image-menu:popover-open {
  position: fixed;
  inset: auto;
  display: grid;
  min-inline-size: 9rem;
  max-inline-size: 100vw;
  margin: 0;
  padding: 4px;
  border: 1px solid var(--bt-line-2);
  border-radius: 9px;
  background: var(--bt-card);
  color: var(--bt-ink);
  box-shadow: 0 5px 18px rgb(0 0 0 / 18%);
}
.gb-transfer-image-menu button {
  display: block;
  width: 100%;
  padding: 5px 10px;
  border: 0;
  border-radius: 5px;
  background: transparent;
  color: inherit;
  font: inherit;
  text-align: start;
}
.gb-transfer-image-menu button:is(:hover, :focus-visible) { background: var(--bt-hover); }
`;var Wt=`.gb-modal:has(.gb-transfer-panel) {
  --gb-modal-width: 51rem;
  --transfer-canvas: var(--bt-sidebar, var(--bt-hover));
  --transfer-outgoing: #80dfac;
  --transfer-outgoing-ink: #112d20;
}
body[data-ds-dark-theme] .gb-modal:has(.gb-transfer-panel) { --transfer-outgoing: #44c78c; }
.gb-modal:has(.gb-transfer-panel) > .gb-modal-body {
  display: flex;
  flex-direction: column;
  gap: 0;
  padding: 0;
}
.gb-transfer-panel {
  display: flex;
  flex-direction: column;
  min-width: 0;
  min-height: 0;
  height: min(42rem, 76dvh);
  background: var(--transfer-canvas);
}
.gb-transfer-toolbar {
  display: flex;
  flex-wrap: wrap;
  align-items: center;
  justify-content: space-between;
  gap: 6px 12px;
  padding: 6px var(--gb-modal-gutter);
  border-bottom: 1px solid var(--bt-line);
  background: var(--bt-card);
}
.gb-transfer-settings summary, .gb-transfer-details summary {
  display: grid;
  place-items: center;
  width: 30px;
  height: 30px;
  border-radius: 6px;
  list-style: none;
  color: var(--bt-ink-2);
  cursor: pointer;
}
.gb-transfer-settings summary::-webkit-details-marker, .gb-transfer-details summary::-webkit-details-marker { display: none; }
.gb-transfer-settings summary:hover, .gb-transfer-details summary:hover { background: var(--bt-hover); }
.gb-transfer-toolbar:has(.gb-transfer-settings[open]) { position: relative; }
.gb-transfer-settings[open] { flex: 0 0 100%; }
.gb-transfer-settings[open] summary { position: absolute; top: 6px; right: var(--gb-modal-gutter); }
.gb-transfer-settings-body { display: grid; gap: 8px; padding: 4px 0; }
.gb-transfer-inline-form {
  display: grid;
  grid-template-columns: minmax(8ch, 11rem) auto;
  align-items: end;
  justify-content: start;
  gap: 8px;
}
.gb-transfer-inline-form label { display: grid; gap: 4px; min-width: 0; }
.gb-transfer-panel .gb-transfer-inline-form input { width: 100%; }
.gb-transfer-actions, .gb-transfer-row {
  display: flex;
  align-items: center;
  flex-wrap: wrap;
  gap: 7px;
}
.gb-transfer-row { justify-content: space-between; }
.gb-transfer-muted, .gb-transfer-row small, .gb-transfer-file small {
  color: var(--bt-ink-2);
  font-size: 12px;
}
.gb-transfer-history {
  flex: 1 1 auto;
  min-height: 6rem;
  padding: 1rem var(--gb-modal-gutter);
  overflow: auto;
  overflow-anchor: none;
  overscroll-behavior: contain;
  scrollbar-gutter: stable both-edges;
}
.gb-transfer-history:focus-visible { outline: 2px solid var(--bt-accent); outline-offset: -2px; }
.gb-transfer-history > .gb-modal-note { justify-content: center; border: 0; background: transparent; }
.gb-transfer-list, .gb-transfer-attachments, .gb-transfer-receipts ul {
  display: grid;
  list-style: none;
  padding: 0;
  margin: 0;
}
.gb-transfer-list { gap: 14px; }
.gb-transfer-item { min-width: 0; overflow-wrap: anywhere; }
.gb-transfer-time {
  display: block;
  margin: 9px 0 18px;
  color: var(--bt-ink-2);
  font-size: 12px;
  text-align: center;
}
.gb-transfer-message { display: flex; align-items: start; gap: 10px; }
.gb-transfer-item[data-own] .gb-transfer-message { flex-direction: row-reverse; }
.gb-transfer-avatar, .gb-transfer-file-icon {
  display: grid;
  place-items: center;
  flex: none;
  border-radius: 9px;
}
.gb-transfer-avatar {
  width: 32px;
  height: 32px;
  background: var(--bt-accent-soft);
  color: var(--bt-accent);
  font-weight: 650;
}
.gb-transfer-item[data-own] .gb-transfer-avatar {
  color: #38674d;
  background: #d5e8dc;
}
.gb-transfer-content {
  position: relative;
  display: flex;
  flex-direction: column;
  align-items: start;
  min-width: 0;
  max-width: min(75%, 34rem);
  gap: 4px;
}
.gb-transfer-item[data-own] .gb-transfer-content { align-items: end; }
.gb-transfer-sender { font-size: 12px; color: var(--bt-ink-2); }
.gb-transfer-text, .gb-transfer-file, .gb-transfer-pending {
  position: relative;
  padding: 9px 13px;
  border-radius: 8px;
  background: var(--bt-card);
}
.gb-transfer-text {
  max-width: 100%;
  white-space: pre-wrap;
  user-select: text;
  text-align: start;
  font-size: 15px;
  line-height: 1.55;
}
.gb-transfer-item[data-own] .gb-transfer-text {
  background: var(--transfer-outgoing);
  color: var(--transfer-outgoing-ink);
}
.gb-transfer-text::before, .gb-transfer-file::before {
  position: absolute;
  content: '';
  top: 12px;
  left: -4px;
  width: 8px;
  height: 8px;
  transform: rotate(45deg);
  background: inherit;
}
.gb-transfer-item[data-own] :is(.gb-transfer-text, .gb-transfer-file)::before { left: auto; right: -4px; }
.gb-transfer-image {
  display: block;
  width: auto;
  height: auto;
  max-width: min(100%, 19rem);
  max-height: min(40dvh, 20rem);
  border-radius: 7px;
  object-fit: contain;
}
.gb-transfer-file { display: grid; grid-template-columns: auto minmax(0, 1fr); gap: 6px 10px; align-items: center; }
.gb-transfer-file-icon { width: 34px; height: 38px; color: var(--bt-accent); background: var(--bt-accent-soft); }
.gb-transfer-file small { display: block; }
.gb-transfer-file > :is(button, a) { grid-column: 2; justify-self: start; }
.gb-transfer-save { color: var(--bt-accent); font-weight: 550; }
.gb-transfer-details { font-size: 12px; color: var(--bt-ink-2); }
.gb-transfer-details summary { width: 24px; height: 24px; }
.gb-transfer-details:not([open]) { position: absolute; top: 4px; left: calc(100% + 4px); }
.gb-transfer-item[data-own] .gb-transfer-details:not([open]) { left: auto; right: calc(100% + 4px); }
.gb-transfer-item[data-own] .gb-transfer-details[open] > summary { margin-inline-start: auto; }
@media (hover: hover) {
  .gb-transfer-details:not([open]) { opacity: 0; }
  .gb-transfer-message:hover .gb-transfer-details, .gb-transfer-message:focus-within .gb-transfer-details { opacity: 1; }
}
.gb-transfer-meta {
  display: grid;
  gap: 4px;
  padding: 8px 10px;
  border: 1px solid var(--bt-line);
  border-radius: 8px;
  background: var(--bt-card);
}
.gb-transfer-meta > button { justify-self: start; }
.gb-transfer-receipts summary { cursor: pointer; }
.gb-transfer-receipts ul { gap: 5px; margin-top: 6px; }
.gb-transfer-receipts li { display: flex; align-items: baseline; justify-content: space-between; gap: 8px; }
.gb-transfer-receipts small { white-space: nowrap; }
.gb-transfer-history > .gb-transfer-more { display: block; margin: 0 auto 12px; }
.gb-transfer-pending {
  display: grid;
  gap: 6px;
  justify-self: end;
  max-width: min(85%, 30rem);
  margin-inline-end: 42px;
  border: 1px dashed var(--bt-line-2);
}
.gb-transfer-pending progress { width: 7rem; accent-color: var(--bt-accent); }
.gb-transfer-composer {
  display: grid;
  flex: none;
  gap: 6px;
  margin: 0 8px 8px;
  padding: 9px 12px;
  border: 1px solid var(--bt-line-2);
  border-radius: 10px;
  background: var(--bt-card);
}
.gb-transfer-composer:focus-within { border-color: var(--bt-accent); }
.gb-transfer-composer[data-dragging] { outline: 2px dashed var(--bt-accent); outline-offset: -2px; }
.gb-transfer-targets { display: flex; align-items: center; min-width: 0; max-width: calc(100% - 42px); gap: 8px; font-size: 13px; }
.gb-transfer-panel .gb-transfer-targets select { min-width: 0; max-width: 18rem; text-overflow: ellipsis; }
.gb-transfer-panel .gb-transfer-composer textarea {
  display: block;
  width: 100%;
  min-height: 3.5rem;
  padding: 3px 0;
  border: 0;
  border-radius: 0;
  background: transparent;
  box-shadow: none;
  resize: none;
}
.gb-transfer-panel .gb-transfer-composer textarea:focus { outline: none; box-shadow: none; }
.gb-transfer-panel .gb-transfer-attach {
  display: grid;
  place-items: center;
  width: 34px;
  min-height: 32px;
  padding: 0;
  border: 0;
  background: transparent;
  box-shadow: none;
  color: var(--bt-ink-2);
}
.gb-transfer-panel .gb-transfer-attach:hover { background: var(--bt-hover); color: var(--bt-ink); }
.gb-transfer-composer .gb-modal-primary { min-width: 4.5rem; }
.gb-transfer-attachments { gap: 4px; max-height: 6rem; overflow: auto; }
.gb-transfer-attachments li { display: grid; grid-template-columns: minmax(0, 1fr) auto auto; align-items: center; gap: 8px; }
.gb-transfer-attachments li > span { overflow-wrap: anywhere; }
.gb-transfer-visually-hidden { position: absolute; width: 1px; height: 1px; overflow: hidden; clip-path: inset(50%); white-space: nowrap; }
@media (max-width: 32rem) {
  .gb-modal:has(.gb-transfer-panel) { --gb-modal-gutter: 8px; }
  .gb-transfer-content { max-width: calc(100% - 68px); }
  .gb-transfer-history { scrollbar-gutter: auto; }
  .gb-transfer-panel .gb-transfer-targets select { max-width: 100%; }
}
`;var gt="/api/godbot/transfers",Ze=1<<20,bt=4500;function ft(e){return"/items/"+encodeURIComponent(e)}function nt(e){return"/uploads/"+encodeURIComponent(e)}async function Ee(e,{method:t="GET",data:n,body:r,signal:a}={}){let i=await fetch(gt+e,{method:t,credentials:"same-origin",cache:"no-store",signal:a,headers:n===void 0?r===void 0?void 0:{"content-type":"application/octet-stream"}:{"content-type":"application/json"},body:n===void 0?r:JSON.stringify(n)}),s=await i.json().catch(()=>null);if(!i.ok){let d;i.status===401?d=g("Sign in to your Godbot account to use file transfer."):i.status===404&&e==="/state"?d=g("This relay does not support file transfer yet."):d=typeof s?.error=="string"?Ue(s.error):g("Could not reach file transfer.");let x=new Error(d);throw x.status=i.status,x}return s}function rt(e,t){if(t===e.deviceId)return g("This device");let r=e.devices.find(a=>a.deviceId===t)?.name;return r?e.devices.some(a=>a.deviceId!==t&&a.name===r)?r+" \xB7 "+t.slice(-6):r:g("Device {id}",{id:t?.slice(-6)??""})}function ht(e){let t=e,n=["B","KiB","MiB","GiB","TiB","PiB"],r=0;for(;t>=1024&&r<n.length-1;)t/=1024,r++;return new Intl.NumberFormat(ct(),{maximumFractionDigits:r?1:0}).format(t)+" "+n[r]}function pt(e){let t=new Date(e);return Number.isFinite(t.getTime())?new Intl.DateTimeFormat(ct(),{dateStyle:"medium",timeStyle:"short"}).format(t):""}function Re(e,t,n={}){return(0,b.createElement)("button",{type:"button",onClick:t,...n},e)}function Pe(e,t=!1){return(0,b.createElement)("p",{className:"gb-modal-note",role:t?"alert":"status"},e)}function Tn({value:e}){let[t,n]=(0,b.useState)(""),r=(0,b.useRef)();(0,b.useEffect)(()=>()=>clearTimeout(r.current),[]);async function a(){let i="Copied";try{await mt(e)}catch{i="Copy failed. Select the text to copy it."}n(i),clearTimeout(r.current),r.current=setTimeout(()=>n(""),1800)}return(0,b.createElement)(b.Fragment,null,Re(g(t==="Copied"?"Copied":"Copy"),a),(0,b.createElement)("span",{className:"gb-transfer-visually-hidden",role:"status"},t?g(t):""))}function In({state:e,busy:t,save:n}){let[r,a]=(0,b.useState)(null),i=r===null?e.retentionDays:Number(r),s=Number.isSafeInteger(i)&&i>0;return(0,b.createElement)("details",{className:"gb-transfer-settings"},(0,b.createElement)("summary",{title:g("Transfer settings"),"aria-label":g("Transfer settings")},(0,b.createElement)(ie,{name:"sliders",size:18})),(0,b.createElement)("div",{className:"gb-transfer-settings-body"},(0,b.createElement)("form",{className:"gb-transfer-inline-form gb-transfer-retention",onSubmit:async d=>{d.preventDefault(),s&&await n(i)&&a(null)}},(0,b.createElement)("label",null,g("Retention (days)"),(0,b.createElement)("input",{type:"number",min:1,step:1,value:r??e.retentionDays,onChange:d=>a(d.target.value)})),(0,b.createElement)("button",{type:"submit",disabled:t||!s||i===e.retentionDays},g("Save"))),(0,b.createElement)("p",{className:"gb-transfer-muted"},g("The retention period starts when an upload completes. Changes apply to uploads completed after you save."))))}function Sn({state:e,devices:t,choice:n,setChoice:r,busy:a}){return(0,b.createElement)("label",{className:"gb-transfer-targets"},g("Send to"),(0,b.createElement)("select",{value:n,disabled:a,onChange:i=>r(i.target.value)},(0,b.createElement)("option",{value:""},g("All devices")),n&&!t.some(i=>i.deviceId===n)&&(0,b.createElement)("option",{value:n,disabled:!0},g("Selected device is unavailable")),t.map(i=>{let s=rt(e,i.deviceId);return(0,b.createElement)("option",{key:i.deviceId,value:i.deviceId,disabled:!i.trusted},i.trusted?s:g("{name} \xB7 Unavailable",{name:s}))})))}function En({item:e,state:t}){if(!e.targets.length)return null;let n=e.targets.filter(r=>e.receivedBy?.[r]).length;return(0,b.createElement)("details",{className:"gb-transfer-receipts"},(0,b.createElement)("summary",null,g("Received by {count}/{total}",{count:n,total:e.targets.length})),(0,b.createElement)("ul",null,e.targets.map(r=>(0,b.createElement)("li",{key:r},(0,b.createElement)("span",null,rt(t,r)),(0,b.createElement)("small",null,e.receivedBy?.[r]?g("Received"):g("Awaiting receipt"))))))}function Rn({item:e,state:t,allDevices:n,onReceive:r,busy:a,showTime:i,onImageLoad:s}){let[d,x]=(0,b.useState)(!1),y=e.expiresAt>0&&e.expiresAt<=Date.now(),u=e.localStatus==="received",l=e.localStatus==="receiving",w=e.senderId===t.deviceId,m=rt(t,e.senderId),p=e.targets.length>0&&e.targets.every(S=>e.receivedBy?.[S]),f=gt+ft(e.id)+"/download",k=e.name||g("File"),I=u&&e.previewable&&!d,B=e.kind==="text"&&typeof e.text=="string";return(0,b.createElement)("li",{className:"gb-transfer-item","data-own":w||void 0},i&&(0,b.createElement)("time",{className:"gb-transfer-time",dateTime:new Date(e.committedAt).toISOString()},pt(e.committedAt)),(0,b.createElement)("div",{className:"gb-transfer-message"},(0,b.createElement)("span",{className:"gb-transfer-avatar",title:m,"aria-label":m},w?(0,b.createElement)(ie,{name:"monitor",size:18}):Array.from(m)[0]),(0,b.createElement)("div",{className:"gb-transfer-content"},!w&&(0,b.createElement)("small",{className:"gb-transfer-sender"},m),B&&(0,b.createElement)("p",{className:"gb-transfer-text",dir:"auto"},e.text),e.kind==="text"&&l&&(0,b.createElement)("span",{className:"gb-transfer-muted",role:"status"},g("Receiving\u2026")),e.kind==="file"&&(I?(0,b.createElement)(qt,{src:gt+ft(e.id)+"/preview",downloadUrl:f,name:k,onLoad:s,onError:()=>x(!0)}):(0,b.createElement)("div",{className:"gb-transfer-file"},(0,b.createElement)("span",{className:"gb-transfer-file-icon"},(0,b.createElement)(ie,{name:"folder",size:22})),(0,b.createElement)("div",null,(0,b.createElement)("strong",{dir:"auto"},k),(0,b.createElement)("small",null,ht(e.size))),u?(0,b.createElement)("a",{className:"gb-transfer-save",href:f,download:k},g("Save file")):!y&&Re(g(l?"Receiving\u2026":e.localStatus==="error"?"Retry":"Receive file"),()=>r(e.id),{disabled:a||l}))),e.error&&Pe(Ue(e.error),!0),e.kind==="text"&&e.localStatus==="error"&&!y&&Re(g("Retry"),()=>r(e.id),{disabled:a}),(0,b.createElement)("details",{className:"gb-transfer-details"},(0,b.createElement)("summary",{title:g("Details"),"aria-label":g("Details")},(0,b.createElement)(ie,{name:"more",size:15})),(0,b.createElement)("div",{className:"gb-transfer-meta"},(0,b.createElement)("time",null,pt(e.committedAt)),w&&(0,b.createElement)("small",null,g(p?"Received":"Sent")),e.expiresAt>0&&(0,b.createElement)("small",null,y?g("Expired"):g("Available until {time}",{time:pt(e.expiresAt)})),B&&(0,b.createElement)(Tn,{value:e.text}),(n||e.targets.length>1)&&(0,b.createElement)(En,{item:e,state:t}))))))}function Pn(e,t){return e.committedAt?!t?.committedAt||e.committedAt-t.committedAt>=5*6e4?!0:new Date(e.committedAt).toDateString()!==new Date(t.committedAt).toDateString():!1}function Dn({upload:e,state:t,busy:n,canResume:r,resume:a,reselect:i,retry:s,cancel:d,progress:x}){let y=e.status==="staging",u=e.status==="uploading",l=Math.ceil(e.size/Ze),w=x?.id===e.id?x.nextChunk:e.nextChunk;return(0,b.createElement)("li",{className:"gb-transfer-item gb-transfer-pending","data-own":!0},(0,b.createElement)("div",{className:"gb-transfer-row"},(0,b.createElement)("strong",null,e.kind==="text"?g("Text"):e.name||g("File")),(0,b.createElement)("small",null,ht(e.size))),(0,b.createElement)("p",{className:"gb-transfer-muted"},(e.targets??[]).map(m=>rt(t,m)).join(" \xB7 ")),(0,b.createElement)("div",{className:"gb-transfer-row"},(0,b.createElement)("small",null,g(u?"Uploading\u2026":y?"Waiting to upload":"Upload paused")),y&&x?.id===e.id&&l>0&&(0,b.createElement)("progress",{max:l,value:w,"aria-label":g("Preparing upload")}),(0,b.createElement)("div",{className:"gb-transfer-actions"},y&&w>=l&&Re(g("Send"),()=>a(e),{disabled:n}),y&&w<l&&r&&Re(g("Resume"),()=>a(e),{disabled:n}),y&&w<l&&!r&&e.kind==="file"&&Re(g("Choose original file"),()=>i(e),{disabled:n}),!y&&!u&&Re(g("Retry"),()=>s(e.id),{disabled:n}),!u&&Re(g("Cancel"),()=>d(e.id),{disabled:n}))),y&&w<l&&!r&&e.kind==="text"&&(0,b.createElement)("p",{className:"gb-transfer-muted"},g("Enter the original text below to resume.")),e.error&&Pe(Ue(e.error),!0))}function An({canSend:e,text:t,setText:n,files:r,addFiles:a,removeFile:i,busy:s,send:d}){let x=(0,b.useRef)(null),[y,u]=(0,b.useState)(!1);return(0,b.createElement)("form",{className:"gb-transfer-composer","data-dragging":y||void 0,onSubmit:l=>{l.preventDefault(),d()},onDragOver:l=>{Array.from(l.dataTransfer.types).includes("Files")&&(l.preventDefault(),!s&&e&&u(!0))},onDragLeave:l=>{l.currentTarget.contains(l.relatedTarget)||u(!1)},onDrop:l=>{l.preventDefault(),u(!1),!s&&e&&a(l.dataTransfer.files)}},(0,b.createElement)("textarea",{value:t,rows:2,readOnly:s||!e,placeholder:g("Type or paste text, a link, or a screenshot"),"aria-label":g("Transfer message"),enterKeyHint:"send",onChange:l=>n(l.target.value),onKeyDown:l=>{l.key!=="Enter"||l.shiftKey||l.nativeEvent.isComposing||l.keyCode===229||(l.preventDefault(),!s&&e&&l.currentTarget.form.requestSubmit())},onPaste:l=>{let w=Array.from(l.clipboardData.files);w.length&&!s&&e&&(l.clipboardData.getData("text/plain")||l.preventDefault(),a(w))}}),r.length>0&&(0,b.createElement)("ul",{className:"gb-transfer-attachments"},r.map(l=>(0,b.createElement)("li",{key:l.key},(0,b.createElement)("span",null,l.file.name||g("File")),(0,b.createElement)("small",null,ht(l.file.size)),Re(g("Remove"),()=>i(l.key),{disabled:s,"aria-label":g("Remove {name}",{name:l.file.name||g("File")})})))),(0,b.createElement)("div",{className:"gb-transfer-row"},(0,b.createElement)("div",{className:"gb-transfer-actions"},(0,b.createElement)("input",{ref:x,type:"file",multiple:!0,hidden:!0,onChange:l=>{a(l.currentTarget.files),l.currentTarget.value=""}}),Re((0,b.createElement)(ie,{name:"folder",size:20}),()=>x.current?.click(),{disabled:s||!e,className:"gb-transfer-attach",title:g("Attach files"),"aria-label":g("Attach files")})),(0,b.createElement)("button",{type:"submit",className:"gb-modal-primary",disabled:s||!e||!t.trim()&&r.length===0},g("Send"))))}function On({state:e,feed:t,refresh:n}){let[r,a]=(0,b.useState)(null),[i,s]=(0,b.useState)(""),[d,x]=(0,b.useState)([]),[y,u]=(0,b.useState)(!1),[l,w]=(0,b.useState)(""),[m,p]=(0,b.useState)(null),[f,k]=(0,b.useState)([]),I=(0,b.useRef)(null),B=(0,b.useRef)(new Map),S=(0,b.useRef)(null),M=(0,b.useRef)(null),V=(0,b.useRef)(0),ae=(0,b.useRef)(null),le=(0,b.useRef)(null),q=(0,b.useRef)(!0),R=(0,b.useRef)(null),P=e.devices.filter(v=>v.deviceId!==e.deviceId),_=P.filter(v=>v.trusted),X=_[0]?.deviceId,G=r??X??"",Z=_.find(v=>v.deviceId===G),L=Z?[Z.deviceId]:G?[]:_.map(v=>v.deviceId),Q=t?.items??[],re=new Set(Q.map(v=>v.id)),z=f.flatMap(v=>v.items).filter(v=>!re.has(v.id)&&v.expiresAt>Date.now()),ce=[...Q,...z].reverse().filter(v=>!G||(v.senderId===e.deviceId?v.targets.includes(G):v.senderId===G)),me=(t?.uploads??[]).filter(v=>!G||v.targets?.includes(G)),se=f.length?f[f.length-1].nextCursor:t?.nextCursor;(0,b.useEffect)(()=>{let v=f.filter(U=>U.items.some(te=>te.localStatus==="receiving"&&te.expiresAt>Date.now()));if(!v.length)return;let N=new AbortController,E;async function H(){let U=new Map;for(let te of v){if(N.signal.aborted)return;try{let fe=await Ee("/items?before="+encodeURIComponent(te.before),{signal:N.signal});for(let ve of fe.items)U.set(ve.id,ve)}catch{}}N.signal.aborted||(U.size?k(te=>te.map(fe=>({...fe,items:fe.items.map(ve=>U.get(ve.id)??ve)}))):E=setTimeout(H,bt))}return E=setTimeout(H,bt),()=>{N.abort(),clearTimeout(E)}},[f]),(0,b.useEffect)(()=>()=>I.current?.abort(),[]),(0,b.useEffect)(()=>{X&&a(v=>v??X)},[X]),(0,b.useLayoutEffect)(()=>{let v=ae.current;le.current!==G||q.current?(v.scrollTop=v.scrollHeight,le.current=G,q.current=!0):R.current!==null&&(v.scrollTop+=v.scrollHeight-R.current),R.current=null},[G,t,f]);async function ee(v,{reload:N=!0}={}){if(I.current)return!1;let E=new AbortController;I.current=E,u(!0),w("");let H=!1;try{await v(E.signal),H=!0}catch(U){E.signal.aborted||w(U.message)}finally{E.signal.aborted||(N&&await n(),u(!1),p(null)),I.current=null}return H}function pe(v){ee(async N=>{await Ee(ft(v)+"/receive",{method:"POST",signal:N}),f.some(E=>E.items.some(H=>H.id===v))&&k(E=>E.map(H=>({...H,items:H.items.map(U=>U.id===v?{...U,localStatus:"receiving",error:""}:U)})))})}function be(){ae.current&&q.current&&(ae.current.scrollTop=ae.current.scrollHeight)}function de(v){let N=Array.from(v,E=>({file:E,key:++V.current}));N.length&&x(E=>[...E,...N])}async function j(v,N,E){let H=Math.ceil(v.size/Ze);if(N&&N.size!==v.size)throw new Error(g("Choose the original file or text to resume."));if(v.nextChunk<H&&!N)throw new Error(g("Choose the original file or text to resume."));for(let U=0;N&&U<H;U++){let te=U*Ze;await Ee(nt(v.id)+"/chunks/"+U,{method:"PUT",body:N.slice(te,te+Ze),signal:E}),p({id:v.id,nextChunk:U+1})}await Ee(nt(v.id)+"/commit",{method:"POST",signal:E}),B.current.delete(v.id)}async function xe(v,N,E,H,U,te){let fe=await Ee("/uploads",{method:"POST",data:{kind:v,name:E,mime:H,size:N.size,targets:L},signal:te});B.current.set(fe.id,N),U(),await j(fe,N,te)}function Fe(){!L.length||!i.trim()&&!d.length||(q.current=!0,ee(async v=>{if(i.trim()){let N=new Blob([new TextEncoder().encode(i)]);await xe("text",N,"","text/plain",()=>s(""),v)}for(let N of d){let E=N.file;await xe("file",E,E.name||g("File"),E.type,()=>{x(H=>H.filter(U=>U.key!==N.key))},v)}}))}function T(v){let E=v.nextChunk>=Math.ceil(v.size/Ze)?null:B.current.get(v.id)??(v.kind==="text"&&i.trim()?new Blob([new TextEncoder().encode(i)]):null),H=E&&!B.current.has(v.id);ee(async U=>{await j(v,E,U),H&&s("")})}function W(v){M.current=v,S.current?.click()}return(0,b.createElement)("div",{className:"gb-transfer-panel"},(0,b.createElement)("div",{className:"gb-transfer-toolbar"},(0,b.createElement)(Sn,{state:e,devices:P,choice:G,setChoice:a,busy:y}),(0,b.createElement)(In,{state:e,busy:y,save:v=>ee(N=>Ee("/settings",{method:"PATCH",data:{retentionDays:v},signal:N}))})),!P.length&&Pe(g("Sign in to the same account on another device to send messages and files.")),(G&&!Z||P.length>0&&_.length===0)&&Pe(g(G?"Selected device is unavailable":"No account devices are available.")),l&&Pe(l,!0),(0,b.createElement)("div",{ref:ae,className:"gb-transfer-history",role:"region","aria-label":g("Transfer history"),tabIndex:0,onScroll:v=>{let N=v.currentTarget;q.current=N.scrollHeight-N.scrollTop-N.clientHeight<40}},se&&Re(g("Load older transfers"),()=>{ee(async v=>{let N=await Ee("/items?before="+encodeURIComponent(se),{signal:v});R.current=ae.current?.scrollHeight??null,k(E=>[...E,{...N,before:se}])},{reload:!1})},{disabled:y,className:"gb-transfer-more"}),!t&&Pe(g("Loading\u2026")),t&&!ce.length&&!me.length&&Pe(g("No messages yet.")),(0,b.createElement)("ul",{className:"gb-transfer-list"},ce.map((v,N)=>(0,b.createElement)(Rn,{showTime:Pn(v,ce[N-1]),onImageLoad:be,key:v.id,item:v,state:e,allDevices:!G,busy:y,onReceive:pe})),me.map(v=>(0,b.createElement)(Dn,{key:v.id,upload:v,state:e,busy:y,progress:m,resume:T,reselect:W,canResume:B.current.has(v.id)||v.kind==="text"&&!!i.trim(),retry:N=>{ee(E=>Ee(nt(N)+"/retry",{method:"POST",signal:E}))},cancel:N=>{ee(async E=>{await Ee(nt(N),{method:"DELETE",signal:E}),B.current.delete(N)})}})))),(0,b.createElement)("input",{ref:S,type:"file",hidden:!0,onChange:v=>{let N=v.currentTarget.files?.[0],E=M.current;v.currentTarget.value="",M.current=null,N&&E&&ee(H=>j(E,N,H))}}),(0,b.createElement)(An,{canSend:L.length>0,text:i,setText:s,files:d,busy:y,send:Fe,addFiles:de,removeFile:v=>x(N=>N.filter(E=>E.key!==v))}))}function Ln({close:e}){let[t,n]=(0,b.useState)(null),[r,a]=(0,b.useState)(null),[i,s]=(0,b.useState)(""),d=(0,b.useRef)(null),x=(0,b.useRef)(0),y=(0,b.useCallback)(async()=>{let l=d.current?.signal;if(!l||l.aborted)return;let w=++x.current,m;try{if(m=await Ee("/state",{signal:l}),l.aborted||w!==x.current)return;if(!m?.deviceId)throw n(null),a(null),new Error(g("Sign in to your Godbot account to use file transfer."));let p=m.accountId+"/"+m.deviceId;n(m);let f=await Ee("/items",{signal:l});if(l.aborted||w!==x.current)return;a({key:p,value:f}),s("")}catch(p){if(l.aborted||w!==x.current)return;(p.status===401||p.status===403||!m&&p.status===404)&&(n(null),a(null)),s(p.message)}},[]);(0,b.useEffect)(()=>{let l=new AbortController;d.current=l;let w;async function m(){await y(),l.signal.aborted||(w=setTimeout(m,bt))}return m(),()=>{l.abort(),clearTimeout(w)}},[y]);let u=t?t.accountId+"/"+t.deviceId:"";return(0,b.createElement)(Ie,{title:g("File Transfer Assistant"),close:e,closeLabel:g("Close")},(0,b.createElement)("style",null,Wt+Ut),i&&Pe(i,!0),!t&&!i&&Pe(g("Loading\u2026")),t&&(0,b.createElement)(On,{key:u,state:t,feed:r?.key===u?r.value:null,refresh:y}))}function Rr({onOpen:e,disabledReason:t}={}){let[n,r]=(0,b.useState)(!1),a=g("File Transfer Assistant");return(0,b.createElement)(b.Fragment,null,(0,b.createElement)("button",{type:"button",className:"gb-workspace-action",title:t??a,"aria-label":a,disabled:!!t,"aria-description":t,"aria-haspopup":"dialog","aria-expanded":e?void 0:n,onClick:e??(()=>r(!0))},(0,b.createElement)(ie,{name:"transfer",size:17})),n&&(0,b.createElement)(Ln,{close:()=>r(!1)}))}var $t="workbench-sync-v1";var Mn=/^[A-Za-z0-9_-]{22}$/u;function _t(e){return typeof e=="string"&&Mn.test(e)}function Gt(e,t,n){let{sync:r,...a}=e;if(!_t(r?.token))return null;if(r.unchanged===!0)return t?.token===r.token?t:null;if(!n)return r.delta?null:{token:r.token,value:a};let i=r.rows;if(i!==void 0&&(!Array.isArray(i)||i.length>256||!i.every(_t))||!Array.isArray(a.items))return null;if(r.delta!==!0)return i&&i.length!==a.items.length?null:{token:r.token,rows:i,value:a};if(!t?.rows||!i||!Array.isArray(r.changed)||r.changed.length!==a.items.length)return null;let s=new Map;for(let[y,u]of r.changed.entries()){if(!Number.isSafeInteger(u)||u<0||u>=i.length||s.has(u))return null;s.set(u,a.items[y])}let d=new Map(t.rows.map((y,u)=>[y,t.value.items[u]])),x=i.map((y,u)=>s.has(u)?s.get(u):d.get(y));return x.some(y=>!y||typeof y!="object")?null:{token:r.token,rows:i,value:{...a,items:x}}}function Kt({chat:e=!1,supported:t=()=>!0}={}){let n=null,r=0,a=!0,i=!1;function s(){r+=1,n=null,a=!0,i=!1}return{reset:s,delay(d){return i?50:d},async read(d,{signal:x,wait:y=!1}={}){let u=++r,l=n,w=a&&y&&!!l,m=a?l?{token:l.token,...l.rows?.length?{rows:l.rows}:{},...w?{wait:!0}:{}}:{}:void 0;try{let p=await d(m,x);x?.throwIfAborted();let f=p?.sync?Gt(p,l,e):null;if(p?.sync&&!f&&(p=await d({},x),x?.throwIfAborted(),f=p?.sync?Gt(p,null,e):null,p?.sync&&!f))throw new Error("Could not synchronize the remote workbench.");return u===r&&(n=f,a=t(f?.value??p),i=a&&!!f&&(!w||f!==l||p.sync?.waited===!0)),f?.value??p}catch(p){throw u===r&&!x?.aborted&&s(),p}}}}function Vt(e,t,n=()=>{}){let r=null,a,i=!1,s=!1,d=()=>!globalThis.document?.hidden,x=(w,m)=>{clearTimeout(a),a=setTimeout(()=>{y(m)},w)},y=async w=>{if(s)return;let m=new AbortController,p=w&&d();r={controller:m,watching:p};try{await e(m.signal,p)}finally{if(r=null,s)return;i?(i=!1,x(0,!1)):d()?x(t(),!0):x(15e3,!1)}},u=()=>{s||(r?(i=!0,r.watching&&r.controller.abort()):x(0,!1))},l=w=>{if(!d()){r?.watching&&r.controller.abort(),r||x(15e3,!1);return}n(w.type==="online"),u()};return globalThis.document?.addEventListener("visibilitychange",l),globalThis.addEventListener?.("online",l),y(!1),{refresh:u,close(){s=!0,r?.controller.abort(),clearTimeout(a),globalThis.document?.removeEventListener("visibilitychange",l),globalThis.removeEventListener?.("online",l)}}}var o=Ne(Te(),1);var vt=`.gb-workbenches {
  min-width: 0;
  color: var(--bt-ink);
}
.gb-workbenches h3 { margin: 0; font-size: 16px; }
.gb-workbenches :is(button, input, select, textarea) {
  min-width: 0;
  min-height: 38px;
  padding: 7px 11px;
  border: 1px solid var(--bt-line-2);
  border-radius: 8px;
  background: var(--bt-card);
  color: inherit;
  font: inherit;
}
.gb-workbenches label { display: grid; gap: 5px; min-width: 0; }
.gb-workbenches button {
  display: inline-flex;
  align-items: center;
  justify-content: center;
  gap: 7px;
  cursor: pointer;
}
.gb-workbenches button:hover:not(:disabled) { background: var(--bt-hover); }
.gb-workbenches button:disabled { opacity: .55; cursor: default; }
.gb-workbenches button[aria-pressed="true"] {
  border-color: var(--bt-accent);
  background: var(--bt-accent-soft);
  font-weight: 650;
}
.gb-workbenches .gb-wb-primary {
  border-color: var(--bt-accent);
  background: var(--bt-accent);
  color: var(--bt-accent-ink);
  font-weight: 600;
}
.gb-workbenches .gb-wb-primary:hover:not(:disabled) {
  background: color-mix(in srgb, var(--bt-accent) 86%, var(--bt-ink));
}
.gb-workbenches .gb-wb-subtle { border-color: transparent; color: var(--bt-ink-2); }
.gb-workbenches .gb-wb-destructive { color: var(--bt-danger); }
.gb-wb-nav { display: flex; flex-wrap: wrap; align-items: center; gap: 8px; }
.gb-wb-home {
  display: grid;
  grid-template: 'saved device' auto 'account device' 1fr / minmax(0, 1.5fr) minmax(0, 1fr);
  gap: 16px;
  align-items: start;
}
.gb-wb-home:not(:has(> .gb-account)) { grid-template-rows: auto 0; row-gap: 0; }
.gb-wb-saved { grid-area: saved; }
.gb-wb-actions { grid-area: device; }
.gb-wb-home > .gb-account { grid-area: account; min-width: 0; }
.gb-wb-surface {
  display: grid;
  align-content: start;
  min-width: 0;
  gap: 12px;
  padding: 16px;
  border: 1px solid var(--bt-line);
  border-radius: 12px;
  background: var(--bt-main);
}
.gb-wb-local {
  display: flex;
  flex-wrap: wrap;
  align-items: center;
  justify-content: space-between;
  gap: 8px;
}
.gb-wb-active {
  display: flex;
  flex-wrap: wrap;
  justify-content: space-between;
  align-items: center;
  gap: 12px;
  padding: 12px;
  border: 1px solid color-mix(in srgb, var(--bt-accent) 25%, var(--bt-line));
  border-radius: 10px;
  background: color-mix(in srgb, var(--bt-accent) 7%, var(--bt-card));
}
.gb-wb-identity { display: flex; align-items: center; gap: 11px; min-width: 0; }
.gb-wb-identity h3 { font-size: 20px; }
.gb-wb-identity strong { display: block; }
.gb-wb-device-icon {
  display: grid;
  flex: none;
  place-items: center;
  width: 36px;
  height: 36px;
  border-radius: 8px;
  background: var(--bt-hover);
  color: var(--bt-ink-2);
}
.gb-wb-active .gb-wb-device-icon {
  background: var(--bt-accent-soft);
  color: var(--bt-accent);
}
.gb-wb-muted, .gb-workbenches code { color: var(--bt-ink-2); font-size: 12px; }
.gb-workbenches code { overflow-wrap: anywhere; }
.gb-workbenches .gb-wb-empty {
  padding: 14px 12px;
  border-radius: 8px;
  background: var(--bt-card);
  color: var(--bt-ink-2);
}
.gb-wb-peer-list, .gb-wb-incoming-list, .gb-wb-cards { margin: 0; padding: 0; list-style: none; }
.gb-wb-peer-list { display: grid; gap: 8px; }
.gb-wb-peer-list > li {
  min-width: 0;
  padding: 10px;
  border: 1px solid var(--bt-line);
  border-radius: 10px;
  background: var(--bt-card);
}
.gb-wb-peer-list > li[aria-current] { border-color: var(--bt-accent); }
.gb-wb-peer-row { display: flex; flex-wrap: wrap; align-items: center; justify-content: space-between; gap: 10px; }
.gb-wb-peer-row > .gb-wb-identity { flex: 1 1 12rem; }
.gb-wb-peer-row .gb-wb-identity > div { min-width: 0; }
.gb-wb-availability::before {
  content: '';
  display: inline-block;
  width: 6px;
  height: 6px;
  margin-inline-end: 6px;
  border-radius: 50%;
  background: currentColor;
  vertical-align: 2px;
}
.gb-wb-availability[data-online='true']::before { color: var(--bt-success, #22804c); }
.gb-wb-confirm, .gb-wb-review, .gb-workbenches .gb-wb-notice {
  display: grid;
  gap: 8px;
  padding: 10px;
  border: 1px solid var(--bt-line);
  border-radius: 8px;
  background: var(--bt-hover);
}
.gb-wb-confirm { margin-top: 8px; }
.gb-wb-disclosure {
  min-width: 0;
  border: 1px solid var(--bt-line);
  border-radius: 10px;
  background: var(--bt-card);
}
.gb-wb-disclosure > summary {
  display: flex;
  align-items: center;
  gap: 8px;
  padding: 10px 11px;
  min-height: 42px;
  font-weight: 600;
  cursor: pointer;
  list-style: none;
}
.gb-wb-disclosure > summary::-webkit-details-marker { display: none; }
.gb-wb-disclosure > summary svg, .gb-wb-tools svg { flex: none; }
.gb-wb-disclosure > summary::after {
  content: '';
  width: 6px;
  height: 6px;
  border-right: 1.5px solid currentColor;
  border-bottom: 1.5px solid currentColor;
  transform: rotate(45deg);
  margin-inline-start: auto;
  flex: none;
}
.gb-wb-disclosure[open] > summary::after { transform: rotate(225deg); }
.gb-wb-disclosure > :is(form, .gb-wb-access) { display: grid; gap: 10px; padding: 0 11px 11px; }
.gb-wb-pair { border-color: color-mix(in srgb, var(--bt-accent) 35%, var(--bt-line)); }
.gb-wb-pair > summary { color: var(--bt-accent); }
.gb-wb-incoming-list > li { padding: 8px 0; border-top: 1px solid var(--bt-line); }
.gb-wb-tools {
  display: grid;
  gap: 8px;
  padding-top: 12px;
  border-top: 1px solid var(--bt-line);
}
.gb-wb-tools button { justify-content: flex-start; text-align: start; }

.gb-wb-target { display: grid; gap: 12px; }
.gb-wb-connection { display: flex; align-items: center; gap: 6px; color: var(--bt-ink-2); font-size: 12px; }
.gb-wb-connection::before { content: ''; width: 7px; height: 7px; border-radius: 50%; background: currentColor; }
.gb-wb-connection[data-state='connected']::before { color: var(--bt-success, #22804c); }
.gb-wb-connection[data-state='error']::before { color: var(--bt-danger); }
.gb-wb-switch { display: flex; align-items: end; justify-content: space-between; flex-wrap: wrap; gap: 8px; }
.gb-wb-switch > label { flex: 0 1 240px; }
.gb-wb-switch > .gb-wb-nav { margin-inline-start: auto; }
.gb-wb-target-body { min-width: 0; border-top: 1px solid var(--bt-line); padding-top: 12px; }
.gb-wb-target-body label { margin-block: 8px; }
.gb-wb-refresh { margin-inline-start: auto; }
.gb-wb-cards li { margin-block: 8px; }
.gb-wb-cards button { max-width: 100%; text-align: start; }
.gb-wb-messages { list-style: none; padding: 0; max-height: 36vh; overflow: auto; }
.gb-wb-messages li { padding: 6px 0; border-top: 1px solid var(--bt-line); }
.gb-wb-messages p { margin: 3px 0; white-space: pre-wrap; overflow-wrap: anywhere; }
.gb-wb-form { margin-block: 10px; }
.gb-wb-form textarea { min-height: 64px; resize: vertical; }

@media (max-width: 695px) {
  .gb-wb-home { grid-template: 'saved' 'device' 'account' / minmax(0, 1fr); gap: 12px; }
  .gb-wb-home:not(:has(> .gb-account)) { grid-template: 'saved' 'device' / minmax(0, 1fr); row-gap: 12px; }
  .gb-wb-surface { padding: 12px; }
  .gb-workbenches button, .gb-workbenches select { min-height: 42px; }
  .gb-wb-switch > label { flex-basis: 100%; }
  .gb-wb-switch > .gb-wb-nav { margin-inline-start: 0; }
}
`;var ue=(e,t,n)=>(0,o.createElement)("button",{type:"button",onClick:t,...n},e),Qe=(e,t)=>(0,o.createElement)("option",{key:e,value:e},t||e),_e=e=>e?.message||String(e);async function Ae(e,t,n=!1){let r=await fetch("/api/godbot/rpc/workbench",{method:"POST",credentials:"same-origin",cache:"no-store",signal:t,keepalive:n,headers:{"content-type":"application/json"},body:JSON.stringify(e)}),a=await r.json();if(!r.ok||!a.ok)throw Object.assign(new Error(a.error?.message||"HTTP "+r.status),{code:a.error?.code});return a.value}function Ge(e,t,n=0){let[r,a]=(0,o.useState)({value:null,error:""});return(0,o.useEffect)(()=>{if(!e)return;let i=new AbortController,s;async function d(){try{let x=await e(i.signal);i.signal.aborted||a({value:x,error:""})}catch(x){i.signal.aborted||a(y=>({...y,error:_e(x)}))}!i.signal.aborted&&n&&(s=setTimeout(d,n))}return d(),()=>{i.abort(),clearTimeout(s)}},[e,t,n]),r}function et({result:e}){return e.error?(0,o.createElement)("p",{role:"alert",className:"gb-error"},e.error):e.value==null?(0,o.createElement)("p",{role:"status"},g("Connecting\u2026")):null}function wt({label:e,submit:t,disabled:n,single:r=!1}){let[a,i]=(0,o.useState)(""),[s,d]=(0,o.useState)(!1),[x,y]=(0,o.useState)(""),u=(0,o.useRef)(null),l=(0,o.useRef)(!1);return(0,o.createElement)("form",{className:"gb-wb-form",onSubmit:async m=>{if(m.preventDefault(),l.current||!a.trim()||n)return;let p=a.trim();u.current?.value!==p&&(u.current={value:p,id:crypto.randomUUID()}),l.current=!0,d(!0),y("");try{await t(p,u.current.id),u.current=null,i("")}catch(f){y(_e(f))}finally{l.current=!1,d(!1)}}},(0,o.createElement)("label",null,e,(0,o.createElement)(r?"input":"textarea",{value:a,disabled:s||n,onChange:m=>i(m.target.value)})),(0,o.createElement)("button",{type:"submit",disabled:s||n||!a.trim()},e),x&&(0,o.createElement)("p",{role:"alert",className:"gb-error"},x))}function jn({remote:e,entity:t,room:n,part:r,writable:a,revision:i}){let[s,d]=(0,o.useState)(0),[x,y]=(0,o.useState)(null),u=(0,o.useCallback)(p=>e(n?"room-chat":"chat",n?{roomId:t.id,cursor:x}:{botId:t.id,partId:r,cursor:x},p),[e,n,t.id,r,x]),l=Ge(u,i+s,4e3),w=(l.value?.items||[]).filter(p=>typeof p.text=="string"&&p.text),m=n||r===t.sessionId||t.conversations?.some(p=>p.head===r&&p.background);return(0,o.createElement)("section",{className:"gb-wb-chat-content"},(0,o.createElement)(et,{result:l}),l.value&&(w.length?(0,o.createElement)("ol",{className:"gb-wb-messages"},w.map((p,f)=>(0,o.createElement)("li",{key:p.timelineId||f,"data-user":p.kind==="user"||void 0},(0,o.createElement)("strong",null,p.kind==="user"?g("You"):p.name||t.name),(0,o.createElement)("p",null,p.text)))):(0,o.createElement)("p",{className:"gb-wb-chat-empty"},g("No messages yet."))),(0,o.createElement)("div",{className:"gb-wb-nav"},l.value?.cursor&&ue(g("Older messages"),()=>y(l.value.cursor)),x&&ue(g("Latest messages"),()=>y(null))),!x&&m&&(0,o.createElement)(wt,{label:g("Send message"),disabled:!a||!l.value||!!l.error,submit:async(p,f)=>{await e("send",{sessionId:n?t.sessionId||t.id:r,text:p,requestId:f}),d(k=>k+1)}}))}function Fn({remote:e,state:t,writable:n,revision:r}){let[a,i]=(0,o.useState)(""),[s,d]=(0,o.useState)(""),x=[...(t.bots||[]).map(I=>({key:"bot/"+I.id,entity:I})),...(t.rooms||[]).map(I=>({key:"room/"+I.id,entity:I,room:!0}))],y=x.find(I=>I.key===a)||x.find(I=>I.entity.id===t.mainBotId)||x[0];if(!y)return(0,o.createElement)("p",null,g("No Bots or group chats in this workbench."));let{entity:u,room:l}=y,w=u.conversations||[],m=w.some(I=>I.head===s)?s:u.sessionId,p=I=>{i(I),d("")},f=!l&&w.length>0&&(0,o.createElement)("label",null,g("Conversation"),(0,o.createElement)("select",{value:m,onChange:I=>d(I.target.value)},w.map(I=>Qe(I.head,t.partTitles?.[I.head]||(I.current?g("Current conversation"):I.head))))),k=(0,o.createElement)(jn,{key:y.key+"/"+m,remote:e,entity:u,room:l,part:m,writable:n,revision:r});return(0,o.createElement)("section",null,(0,o.createElement)("label",null,g("Bot or group chat"),(0,o.createElement)("select",{value:y.key,onChange:I=>p(I.target.value)},x.map(I=>Qe(I.key,I.entity.name)))),f,k)}function Bn({remote:e,id:t,writable:n,revision:r}){let[a,i]=(0,o.useState)(0),s=(0,o.useCallback)(x=>e("board-discussion",{id:t},x),[e,t]),d=Ge(s,r+a,6e3);return(0,o.createElement)("section",null,(0,o.createElement)("h4",null,t),(0,o.createElement)(et,{result:d}),d.value?.entries?.map(x=>(0,o.createElement)("p",{key:x.id},x.body)),(0,o.createElement)(wt,{label:g("Post comment"),disabled:!n||!d.value||!!d.error,submit:async(x,y)=>{await e("board-comment",{op:"post",id:t,body:x,requestId:y}),i(u=>u+1)}}))}var Yt={todo:"To do",doing:"In progress",attention:"Needs attention",review:"In review",done:"Done",history:"History"};function Hn({remote:e,writable:t,revision:n}){let[r,a]=(0,o.useState)(0),[i,s]=(0,o.useState)(""),[d,x]=(0,o.useState)(""),[y,u]=(0,o.useState)(null),l=(0,o.useCallback)(p=>e("board-view",{limit:30,phase:d,after:y},p),[e,d,y]),w=Ge(l,n+r,6e3),m=w.value?.columns||[];return(0,o.createElement)("section",null,(0,o.createElement)(et,{result:w}),w.value&&(0,o.createElement)(wt,{label:g("Create work item"),single:!0,disabled:!t||!!w.error,submit:async(p,f)=>{await e("board-action",{op:"create",title:p,requestId:f}),a(k=>k+1)}}),(0,o.createElement)("label",null,g("Status"),(0,o.createElement)("select",{value:d,onChange:p=>{x(p.target.value),u(null),s("")}},Qe("",g("All")),...["todo","doing","attention","review","done","history"].map(p=>Qe(p,g(Yt[p]))))),y&&ue(g("First page"),()=>u(null)),m.map(p=>p.items?.length>0&&(0,o.createElement)("section",{key:p.phase},(0,o.createElement)("h4",null,g(Yt[p.phase]||p.phase)),(0,o.createElement)("ul",{className:"gb-wb-cards"},p.items.map(f=>(0,o.createElement)("li",{key:f.id},ue(f.id+" \xB7 "+f.title,()=>s(f.id),{"aria-pressed":i===f.id})))),p.next&&ue(g("Next page"),()=>{x(p.phase),u({[p.phase]:p.next}),s("")}))),w.value&&m.every(p=>!p.items?.length)&&(0,o.createElement)("p",null,g("No work items yet.")),i&&(0,o.createElement)(Bn,{key:i,remote:e,id:i,writable:t,revision:n}))}function qn(e,t=!1){let[n,r]=(0,o.useState)(0),a=(0,o.useCallback)((w,m,p)=>Ae({action:"call",id:e,endpoint:w,payload:m},p),[e]),i=(0,o.useCallback)(w=>a("state",{},w),[a]),s=Ge(t?null:i,n,1e4),[d,x]=(0,o.useState)({value:null,error:""}),y=(0,o.useRef)(null),u=(0,o.useMemo)(()=>Kt({supported:w=>w?.capabilities?.includes($t)===!0}),[a]),l=(0,o.useCallback)(()=>{r(w=>w+1),y.current?.refresh()},[]);return(0,o.useEffect)(()=>{if(!t)return;let w=(p,f)=>a("state",{liveStatus:!0,display:!0,controls:!0,...p?{sync:p}:{}},f),m=Vt(async(p,f)=>{try{let k=await u.read(w,{signal:p,wait:f});p.aborted||x(I=>I.value===k&&!I.error?I:{value:k,error:""})}catch(k){p.aborted||x(I=>({...I,error:_e(k)}))}},()=>u.delay(2e3),p=>{p&&u.reset(),r(f=>f+1)});return y.current=m,()=>{m.close(),y.current=null}},[a,u,t]),{call:a,result:t?d:s,revision:n,refresh:l}}function Un({peers:e}){return e.map(t=>{let n=t.name&&e.some(r=>r.id!==t.id&&r.name===t.name);return Qe(t.id,n?`${t.name} \xB7 ${(t.fingerprint||t.id).slice(-6)}`:t.name)})}function Wn({peer:e,peers:t,tab:n,setTab:r,manage:a,local:i,opening:s,open:d,error:x,launchSessions:y}){let{call:u,result:l,revision:w,refresh:m}=qn(e.id),p=(0,o.useRef)(null),f=!!l.value&&!l.error&&!l.value.readOnly&&!s,k=e.name||e.id;(0,o.useEffect)(()=>{p.current?.focus()},[]);let I=l.value&&(0,o.createElement)(Fn,{remote:u,state:l.value,writable:f,revision:w}),B=l.value&&(0,o.createElement)(Hn,{remote:u,writable:f,revision:w});return(0,o.createElement)("section",{className:"gb-wb-target"},(0,o.createElement)("header",{className:"gb-wb-active"},(0,o.createElement)("div",{className:"gb-wb-identity"},(0,o.createElement)("span",{className:"gb-wb-device-icon"},(0,o.createElement)(ie,{name:"monitor",size:20})),(0,o.createElement)("div",null,(0,o.createElement)("span",{className:"gb-wb-muted"},g("Remote workbench")),(0,o.createElement)("h3",{ref:p,tabIndex:-1},k),(0,o.createElement)("code",null,e.fingerprint))),(0,o.createElement)("p",{role:"status",className:"gb-wb-connection","data-state":l.error?"error":l.value?"connected":"pending"},g(l.error?"Connection unavailable":l.value?"Connected":"Connecting\u2026"))),(0,o.createElement)("div",{className:"gb-wb-switch"},t.length>1&&(0,o.createElement)("label",null,g("Switch workbench"),(0,o.createElement)("select",{value:e.id,disabled:!!s,onChange:S=>d(S.target.value)},(0,o.createElement)(Un,{peers:t}))),(0,o.createElement)("div",{className:"gb-wb-nav"},y&&ue((0,o.createElement)(o.Fragment,null,(0,o.createElement)(ie,{name:"terminal",size:16}),c("Terminal & desktop")),y,{disabled:!!s}),ue(g("Manage access"),a),ue((0,o.createElement)(o.Fragment,null,(0,o.createElement)(ie,{name:"back",size:16}),c("This device")),i))),s&&(0,o.createElement)("p",{role:"status"},g("Connecting to {name}\u2026",{name:s.name||s.id})),x&&(0,o.createElement)("p",{role:"alert",className:"gb-wb-notice"},x),l.error&&(0,o.createElement)("p",{role:"alert",className:"gb-wb-notice"},l.error),l.value?.readOnly&&(0,o.createElement)("p",{role:"status"},String(l.value.readOnly)),(0,o.createElement)("div",{className:"gb-wb-target-body"},(0,o.createElement)("nav",{className:"gb-wb-nav gb-wb-tabs","aria-label":g("Remote workbench")},ue(g("Conversations"),()=>r("team"),{"aria-pressed":n==="team"}),ue(g("Work board"),()=>r("board"),{"aria-pressed":n==="board"}),ue(g("Refresh"),m,{className:"gb-wb-refresh"})),n==="team"?I:B))}function Jt({peers:e,opening:t,open:n,refreshPeers:r,activePeer:a,close:i,disabled:s,accountUI:d,forget:x,confirmForget:y}){return(0,o.createElement)(o.Fragment,null,(0,o.createElement)(et,{result:e}),e.error&&ue(g("Refresh"),r),e.value?.length===0&&(0,o.createElement)("p",{className:"gb-wb-empty"},c(d?"Workbenches on the same relay account appear here.":"No paired workbenches yet.")),e.value?.length>0&&(0,o.createElement)("ul",{className:"gb-wb-peer-list"},e.value.map(u=>{let l=u.name||u.id,w=u.id===a?.id;return(0,o.createElement)("li",{key:u.id,"aria-current":w||void 0},(0,o.createElement)("div",{className:"gb-wb-peer-row"},(0,o.createElement)("div",{className:"gb-wb-identity"},(0,o.createElement)("span",{className:"gb-wb-device-icon"},(0,o.createElement)(ie,{name:"monitor",size:20})),(0,o.createElement)("div",null,(0,o.createElement)("strong",null,l),u.account?(0,o.createElement)("span",{className:"gb-wb-muted gb-wb-availability","data-online":!!u.online},g(u.online?"On your account \xB7 online":"On your account \xB7 offline")):(0,o.createElement)("code",null,u.fingerprint))),(0,o.createElement)("div",{className:"gb-wb-nav"},ue(g(t?.id===u.id?"Connecting\u2026":w?"Return to workbench":"Open workbench"),w?i:()=>n(u.id),{className:"gb-wb-peer-open gb-wb-primary",disabled:s||!w&&u.account&&!u.online,"aria-label":w?void 0:g("Open workbench: {name}",{name:l})}),!u.account&&ue(g("Forget"),()=>x(u),{className:"gb-wb-subtle",disabled:s,"aria-label":g("Forget {name}",{name:l})}))),y(u))})))}function _n({peers:e,opening:t,open:n,connectionError:r,refreshPeers:a,paired:i,close:s,launchDesktop:d,launchCluster:x,localSessions:y,activePeer:u,goLocal:l}){let w=(0,o.useId)(),m=(0,o.useId)(),[p,f]=(0,o.useState)(0),[k,I]=(0,o.useState)(""),[B,S]=(0,o.useState)(null),[M,V]=(0,o.useState)(null),[ae,le]=(0,o.useState)(!1),[q,R]=(0,o.useState)(""),[P,_]=(0,o.useState)(!1),X=(0,o.useCallback)(async j=>(await Je("state",{avatars:"ref"},j)).phone,[]),G=Ge(X,p),[Z,L]=(0,o.useState)(null),Q=(0,o.useRef)(!1),re=async j=>{if(!Q.current){Q.current=!0,R(""),le(!0);try{await j()}catch(xe){R(_e(xe))}finally{Q.current=!1,le(!1)}}};(0,o.useEffect)(()=>{if(!M)return;let j=setTimeout(()=>V(null),Math.max(0,M.expiresAt-Date.now()));return()=>clearTimeout(j)},[M]);let z=ae||!!t,ce=j=>Z?.peer.id===j.id&&(0,o.createElement)("div",{className:"gb-wb-confirm"},(0,o.createElement)("p",null,g(Z.incoming?"Revoke access for {name}?":"Forget {name}?",{name:j.name||j.id})),(0,o.createElement)("div",{className:"gb-wb-nav"},ue(g("Cancel"),()=>L(null),{disabled:z}),ue(g("Confirm"),()=>re(async()=>{Z.incoming?(await Je("phone-remove",{id:j.id}),f(xe=>xe+1)):(await Ae({action:"forget",id:j.id}),a()),L(null)}),{className:"gb-wb-destructive",disabled:z}))),me=j=>{j.preventDefault(),!(z||!k.trim())&&re(async()=>{B?i(await Ae({action:"pair",offer:k})):S(await Ae({action:"inspect",offer:k}))})},se=G.value?.phones?.filter(j=>j.scope==="workbench")||[],ee=Xe(),pe=ee?{...e,value:e.value?.filter(j=>j.account)}:e,be=ee?e.value?.filter(j=>!j.account):[],de={opening:t,open:n,refreshPeers:a,activePeer:u,close:s,disabled:z,forget:j=>L({peer:j,incoming:!1}),confirmForget:j=>!Z?.incoming&&ce(j)};return(0,o.createElement)(o.Fragment,null,(q||r)&&(0,o.createElement)("p",{role:"alert",className:"gb-wb-notice"},q||r),(0,o.createElement)("div",{className:"gb-wb-home"},(0,o.createElement)("section",{className:"gb-wb-saved gb-wb-surface","aria-labelledby":w},(0,o.createElement)("h3",{id:w},ee?c("Workbenches"):g("Paired workbenches")),(0,o.createElement)(Jt,{...de,peers:pe,accountUI:ee}),be?.length>0&&(0,o.createElement)("details",{className:"gb-wb-disclosure"},(0,o.createElement)("summary",null,c("Workbenches added by invitation")),(0,o.createElement)("div",{className:"gb-wb-access"},(0,o.createElement)(Jt,{...de,peers:{value:be}}))),!ee&&(0,o.createElement)("details",{className:"gb-wb-disclosure gb-wb-pair"},(0,o.createElement)("summary",null,(0,o.createElement)(ie,{name:"add",size:16}),g("Pair another workbench")),(0,o.createElement)("form",{onSubmit:me},(0,o.createElement)("label",null,g("Workbench invitation"),(0,o.createElement)("input",{type:"password",autoComplete:"off",spellCheck:!1,value:k,disabled:z,onChange:j=>{I(j.target.value),S(null)}})),B&&(0,o.createElement)("div",{className:"gb-wb-review"},(0,o.createElement)("p",null,g("Compare this fingerprint in the remote workbench.")),(0,o.createElement)("strong",null,B.name||B.id),(0,o.createElement)("code",null,B.fingerprint)),(0,o.createElement)("button",{type:"submit",className:"gb-wb-primary",disabled:z||!k.trim()},g(B?"Confirm pairing":"Check invitation"))))),(0,o.createElement)("aside",{className:"gb-wb-actions gb-wb-surface","aria-labelledby":m},(0,o.createElement)("div",{className:"gb-wb-local"},(0,o.createElement)("h3",{id:m},c("This device")),u&&ue(g("Return to workbench"),l||s,{disabled:z})),y,(!ee||se.length>0)&&(0,o.createElement)("details",{className:"gb-wb-disclosure"},(0,o.createElement)("summary",null,(0,o.createElement)(ie,{name:"sliders",size:16}),c(ee?"Access granted by invitation":"Access to this workbench")),(0,o.createElement)("div",{className:"gb-wb-access"},(0,o.createElement)(et,{result:G}),(0,o.createElement)("p",{className:"gb-wb-muted"},g("Paired workbenches can read conversations, send messages, and create or comment on work items.")),!ee&&G.value&&(G.value.on?ue(g("Create workbench invitation"),()=>re(async()=>{let j=await Je("phone-pair",{scope:"workbench"});_(!1),V(j.pairing)}),{disabled:z}):ue(g("Enable team link"),()=>re(async()=>{await Je("phone-set",{on:!0}),f(j=>j+1)}),{disabled:z})),M&&(0,o.createElement)("div",{className:"gb-wb-review"},(0,o.createElement)("label",null,g("One-time invitation"),(0,o.createElement)("input",{type:"password",value:M.uri,readOnly:!0,autoComplete:"off",onFocus:j=>j.target.select()})),(0,o.createElement)("code",null,M.fingerprint),ue(P?g("Copied"):g("Copy"),()=>re(async()=>{if(!await Dt(M.uri))throw new Error(g("Could not copy the invitation. Select and copy the field instead."));_(!0)}),{disabled:z})),se.length>0&&(0,o.createElement)("ul",{className:"gb-wb-incoming-list"},se.map(j=>(0,o.createElement)("li",{key:j.id},(0,o.createElement)("div",{className:"gb-wb-peer-row"},(0,o.createElement)("strong",null,j.name||j.id),ue(g("Revoke access"),()=>L({peer:j,incoming:!0}),{disabled:z})),Z?.incoming&&ce(j)))))),(d||x)&&(0,o.createElement)("div",{className:"gb-wb-tools"},d&&ue((0,o.createElement)(o.Fragment,null,(0,o.createElement)(ie,{name:"terminal",size:16}),c("Standalone devices")),d,{disabled:z}),x&&ue((0,o.createElement)(o.Fragment,null,(0,o.createElement)(ie,{name:"board",size:16}),c("Worker cluster")),x,{disabled:z}))),ee&&(0,o.createElement)(jt,{initialServer:G.value?.server,onChanged:a})))}function Gn(e=!0,t){let[n,r]=(0,o.useState)(null),[a,i]=(0,o.useState)(0),[s,d]=(0,o.useState)(0),[x,y]=(0,o.useState)(null),[u,l]=(0,o.useState)(""),[w,m]=(0,o.useState)(""),p=(0,o.useRef)(null),f=(0,o.useRef)(null),k=!!t,I=t?.peerId,B=t?.location,S=(0,o.useCallback)(L=>Ae({action:"list"},L),[]),M=!k||n?.id===I?n:null,V=M?.id,ae=(0,o.useCallback)((L,Q,re)=>Ae({action:"machine",id:V,method:L,payload:Q,viewId:re},void 0,L==="session.close"),[V]),le=Ge(e||M||I?S:null,a,Xe()?8e3:0);(0,o.useLayoutEffect)(()=>()=>p.current?.abort(),[]);let q=()=>i(L=>L+1),R=(0,o.useCallback)(()=>{p.current?.abort(),p.current=null,y(null),l("")},[]),P=()=>{R(),r(null),q()},_=async L=>{let Q=le.value?.find(ce=>ce.id===L);if(!Q||L===V||p.current)return;let re=new AbortController,z=()=>!re.signal.aborted&&(!k||window.location.href===B);p.current=re,l(""),y(Q);try{let ce=await Ae({action:"open",id:L},re.signal);if(z())return f.current?.abort(),r(ce),t?.onSelected(ce),ce}catch(ce){z()&&l(_e(ce))}finally{p.current===re&&(p.current=null,y(null))}};(0,o.useLayoutEffect)(()=>{if(!k)return;if(m(""),!I){r(null);return}if(I===n?.id)return;let L=new AbortController;return f.current=L,Ae({action:"open",id:I},L.signal).then(Q=>{L.signal.aborted||r(Q)},Q=>{L.signal.aborted||m(_e(Q))}),()=>{L.abort(),f.current=null}},[k,I,n?.id,s]),(0,o.useLayoutEffect)(()=>{k&&R()},[k,B,R]);let X=L=>{k&&window.location.href!==B||(R(),f.current?.abort(),r(L),t?.onSelected(L),q())},G=[...le.value||[]];return M&&!G.some(L=>L.id===V)&&G.push(M),{selectedPeer:M&&G.find(L=>L.id===V),choices:G,peers:le,opening:x,error:u,restoreError:w,open:_,paired:X,cancelOpening:R,clear:P,refreshPeers:q,callMachine:ae,retry:()=>d(L=>L+1)}}function $n({selection:e,close:t,onSelected:n,...r}){let{peers:a,opening:i,open:s,error:d,refreshPeers:x,paired:y,selectedPeer:u}=e,l=(0,o.useRef)(!1);return(0,o.useEffect)(()=>(l.current=!0,()=>{l.current=!1}),[]),(0,o.createElement)(Ie,{title:c("Remote Access"),close:t,closeLabel:g("Close"),wide:!0},(0,o.createElement)("style",null,vt),(0,o.createElement)("div",{className:"gb-workbenches"},(0,o.createElement)(_n,{...r,peers:a,opening:i,connectionError:d,refreshPeers:x,close:t,activePeer:u,open:async w=>{await s(w)&&n?.()},paired:w=>{l.current&&(y(w),n?.())}})))}function Xt({close:e,launchDesktop:t,launchCluster:n,renderSessions:r,localSessions:a}){let i=Gn(),[s,d]=(0,o.useState)(!1),[x,y]=(0,o.useState)("team"),{selectedPeer:u,choices:l,opening:w,error:m,open:p,clear:f,callMachine:k}=i;return s&&u&&r?r({workbench:u,callWorkbench:k,close:e,back:()=>d(!1)}):u?(0,o.createElement)(Ie,{title:c("Remote Workbench"),close:e,closeLabel:g("Close"),wide:!0},(0,o.createElement)("style",null,vt),(0,o.createElement)("div",{className:"gb-workbenches"},(0,o.createElement)(Wn,{key:u.id,peer:u,peers:l,tab:x,setTab:y,manage:f,local:e,opening:w,open:p,error:m,launchSessions:r&&(()=>d(!0))}))):(0,o.createElement)($n,{selection:i,close:e,launchDesktop:t,launchCluster:n,localSessions:a})}var h=Ne(Te(),1);var De=Ne(Te(),1);function at({text:e,cancel:t,confirm:n}){let r=(0,De.useRef)(null);return(0,De.useLayoutEffect)(()=>{let a=document.activeElement,i=r.current;return i.showModal(),()=>{i.close(),a?.isConnected&&a.focus()}},[]),(0,De.createElement)("dialog",{ref:r,className:"gb-machine-confirm",role:"alertdialog","aria-modal":!0,"aria-label":e,onCancel:a=>{a.preventDefault(),a.stopPropagation(),t()}},(0,De.createElement)("p",null,e),(0,De.createElement)("button",{type:"button",onClick:t},c("Cancel")),(0,De.createElement)("button",{type:"button",className:"gb-machine-primary",onClick:n},c("Continue")))}var F=Ne(Te(),1);var Me=(e,t,n={})=>(0,F.createElement)("button",{type:"button",onClick:t,...n},c(e)),Kn={status:"Could not read host status.",enable:"Could not enable remote access. Check the relay and try again.",disable:"Could not turn off remote access.","cancel-disable":"Could not cancel the pending stop.",pair:"Could not create a pairing link.","open-permissions":"Could not open the permissions app."};function Zt(e,t){let n=typeof e=="string"?e:e?.message||"";return/secure (?:wss )?relay|relay path|Invalid (?:Computer Host relay|URL)/iu.test(n)?"Enter a secure WebSocket relay ending in /v1/link.":n.includes("standalone foreground Computer Host")?"Stop the standalone foreground host before enabling management in Godbot.":/different login service|unrecognized Computer Host login service|Several standalone Computer Host services/iu.test(n)?"Another service manages this host. Check your existing Computer Host installation.":/another publisher|signature is invalid|signed package|verified Mac video encoder|encoder verification failed/iu.test(n)?"Godbot could not verify the installed host components.":n.includes("Another Godbot profile")?"Another Godbot profile is changing this host. Try again shortly.":t}function Qt({client:e,heading:t}){let[n,r]=(0,F.useState)(null),[a,i]=(0,F.useState)(""),[s,d]=(0,F.useState)(""),[x,y]=(0,F.useState)(""),[u,l]=(0,F.useState)(0),[w,m]=(0,F.useState)(!1),[p,f]=(0,F.useState)(!1),k=(0,F.useRef)(0),I=(0,F.useRef)(!1),B=(0,F.useRef)(!1),S=(0,F.useRef)(!1),M=(0,F.useRef)(null);function V(){M.current=null,l(0),m(!1)}async function ae(z,ce={}){if(B.current)return;B.current=!0;let me=++k.current;d(z),y(""),(z==="pair"||z==="disable")&&V();try{let{offer:se,...ee}=await e.machineHost({action:z,...ce});if(!I.current||me!==k.current)return;if(r(ee),(!S.current||ee.enabled||ee.running)&&(i(ee.relay||""),S.current=!1),(!ee.online||ee.pendingAction==="disable")&&V(),z==="pair"&&!document.hidden){if(typeof se?.uri!="string"||!se.uri.startsWith("godbot://computer-pair?")||!Number.isSafeInteger(se.expiresAt)||se.expiresAt<=Date.now())throw new Error;M.current=se,l(se.expiresAt)}}catch(se){I.current&&me===k.current&&y(Zt(se,Kn[z]))}finally{I.current&&me===k.current&&(B.current=!1,d(""))}}(0,F.useEffect)(()=>{I.current=!0,ae("status");let z=()=>{document.hidden&&V()};return document.addEventListener("visibilitychange",z),()=>{I.current=!1,++k.current,B.current=!1,M.current=null,document.removeEventListener("visibilitychange",z)}},[e]),(0,F.useEffect)(()=>{if(!n?.headlessManage||s||n.online&&n.pendingAction!=="disable"||!n.managed)return;let z=setTimeout(()=>{ae("status")},2e3);return()=>clearTimeout(z)},[n,s]),(0,F.useEffect)(()=>{if(!u)return;let z=setTimeout(V,Math.max(0,u-Date.now()));return()=>clearTimeout(z)},[u]);async function le(){let z=M.current;if(!z||z.expiresAt<=Date.now())return V();try{await navigator.clipboard.writeText(z.uri),I.current&&M.current===z&&(m(!0),y(""))}catch{I.current&&M.current===z&&y("Allow clipboard access in this browser and try again.")}}let q=n?.enabled&&n.managed!==!1,R=n?.pendingAction==="disable"||n?.managed&&!n.enabled,P=n?.pendingAction==="enable"||n?.enabled&&n.managed===!1,_=n?.running&&!n.managed&&!P,X=!!s,G=R?"Waiting to turn off remote access":P?"Waiting to enable remote access":q?n.online?"Online for paired devices":n.running?"Connecting to the relay":"Host stopped":_?"Standalone host is running":"Remote access is off",Z=n?.headless===!0,L=!Z||n?.headlessManage===!0,Q=L&&!R&&!P&&(!q||!n.running),re=(q||Z&&_)&&!P&&!R&&n?.online;return(0,F.createElement)("section",{className:"gb-local-host","aria-label":c("This device")},(0,F.createElement)("div",{className:"gb-machine-title"},(0,F.createElement)("h3",{tabIndex:-1,ref:t},c("This device")),Me("Check again",()=>ae("status"),{disabled:X})),x&&(0,F.createElement)("p",{role:"alert",className:"gb-error"},c(x)),!n&&!x&&(0,F.createElement)("p",{role:"status"},c("Checking\u2026")),n&&!n.supported&&(0,F.createElement)("p",null,c("Hosting with this Godbot installation requires a Mac with Apple silicon. You can still connect to another computer.")),n?.supported&&(0,F.createElement)("div",{className:"gb-local-host-body"},(0,F.createElement)("div",{className:"gb-machine-ready"},(0,F.createElement)("h4",{role:"status"},c(s==="enable"?"Preparing the host\u2026":s==="disable"?"Turning off remote access\u2026":G)),(0,F.createElement)("p",null,c(Z?L?"Paired devices can request terminal sessions on this computer.":"The headless Computer Host accepts terminal requests. Use godbot computer to start or stop it.":_?"Godbot can manage the existing host with its current relay and paired devices.":"Pair a device to request a desktop or terminal session on this Mac.")),L&&(0,F.createElement)("form",{onSubmit:z=>{z.preventDefault(),!X&&Q&&a.trim()&&ae("enable",{relay:a.trim()})}},(0,F.createElement)("label",null,c("Relay server"),(0,F.createElement)("input",{type:"url",value:a,required:!0,readOnly:!Q||n.running,disabled:X,autoComplete:"off",spellCheck:!1,dir:"ltr",placeholder:"wss://relay.example.org/v1/link",onChange:z=>{S.current=!0,i(z.target.value)}})),(0,F.createElement)("div",{className:"gb-local-host-actions"},Q&&(0,F.createElement)("button",{type:"submit",disabled:X||!a.trim(),className:"gb-machine-primary"},c(_?"Manage with Godbot":q?"Start host":"Enable remote access")),P&&!q&&Me("Cancel request",()=>ae("disable"),{disabled:X}),Z&&R&&Me("Cancel request",()=>ae("cancel-disable"),{disabled:X}),q&&Me("Turn off remote access",()=>f(!0),{disabled:X}))),n.busy&&(0,F.createElement)("small",null,c("A remote session is active or awaiting approval.")),n.updatePending&&!P&&!R&&(0,F.createElement)("small",null,c("A host update is pending.")),n.error&&!x&&(0,F.createElement)("p",{role:"alert",className:"gb-error"},c(Zt(n.error,"Godbot could not finish host setup.")))),q&&!Z&&(0,F.createElement)("div",{className:"gb-machine-ready"},(0,F.createElement)("div",{className:"gb-machine-title"},(0,F.createElement)("h4",null,c("Permissions")),Me("Open macOS permissions",()=>ae("open-permissions"),{disabled:X||P||!n.running||!n.installed})),(0,F.createElement)("dl",{className:"gb-machine-stats"},[["Screen Recording",n.desktop],["Accessibility",n.control]].map(([z,ce])=>(0,F.createElement)("div",{key:z,className:"gb-local-host-permission"},(0,F.createElement)("dt",null,c(z)),(0,F.createElement)("dd",null,c(n.running?ce?"Available now":"Unavailable now":"Not checked")))))),re&&(0,F.createElement)("div",{className:"gb-machine-ready"},(0,F.createElement)("h4",null,c("Pair another device")),(0,F.createElement)("p",null,c("On the other device, open Remote Access and paste the pairing link.")),n.fingerprint&&(0,F.createElement)("p",null,c("Host fingerprint")," \xB7 ",(0,F.createElement)("code",null,n.fingerprint)),u?(0,F.createElement)("div",{className:"gb-local-host-actions"},Me("Copy pairing link",le,{disabled:X,className:"gb-machine-primary"}),(0,F.createElement)("span",{role:"status"},w?c("Copied")+" \xB7 ":"",c("Expires at {time}",{time:new Date(u).toLocaleTimeString()}))):Me("Create pairing link",()=>ae("pair"),{disabled:X,className:"gb-machine-primary"}))),p&&(0,F.createElement)(at,{text:c("Turn off remote access? Current sessions can finish."),cancel:()=>f(!1),confirm:()=>{f(!1),ae("disable")}}))}var D=Ne(Te(),1);var en="workbench-frames-v1";function tn(e,t,n,r){let a=new AbortController,i={signal:a.signal,timeoutMs:5e3},s=[],d,x=!1,y=0,u=Date.now()+12e3;function l(){a.abort(),clearTimeout(d),s.length=0}function w(k){a.signal.aborted||(l(),r(k))}async function m(){try{let k=Date.now(),I=await e("desktop.frame",{sessionId:t,after:y},i);if(a.signal.aborted)return;if(I.jpeg){let{sequence:B,width:S,height:M,jpeg:V}=I;if(!B||!S||!M||!Number.isSafeInteger(B)||B<=y||S<2||S>1280||M<2||M>1280||V.length>349528)throw new Error("The host returned an invalid desktop frame");y=B,n("data:image/jpeg;base64,"+V,{sequence:B,width:S,height:M,jpeg:V})}else if(!y&&Date.now()>u)throw new Error("The host did not deliver a desktop frame");d=setTimeout(m,Math.max(0,130-(Date.now()-k)))}catch(k){w(k)}}async function p(){x=!0;try{for(;!a.signal.aborted&&s.length;)await e("desktop.input",{sessionId:t,input:s.shift()},i)}catch(k){s.length=0;let I=k?.code;I!=="SCOPE_DENIED"&&I!=="CONTROL_UNAVAILABLE"&&w(k)}finally{x=!1}}function f(k){if(!a.signal.aborted){if(k.type==="move"&&s.at(-1)?.type==="move"){s[s.length-1]=k;return}if(s.length>=64){w(new Error("Desktop input could not keep up with the connection"));return}s.push(k),x||p()}}return m(),{close:l,send:f}}function nn({rpc:e,session:t,onEnd:n,control:r,requestControl:a,canControl:i,relayOnly:s,targetName:d,disconnect:x,permissionHint:y}){let u=(0,D.useRef)(null),l=(0,D.useRef)(null),w=(0,D.useRef)(null),m=(0,D.useRef)(null),p=(0,D.useRef)(null),f=(0,D.useRef)(null),k=(0,D.useRef)(!1),I=(0,D.useRef)(0),B=(0,D.useRef)(!1),[S,M]=(0,D.useState)([]),[V,ae]=(0,D.useState)(""),[le,q]=(0,D.useState)("Connecting to display\u2026"),[R,P]=(0,D.useState)(null),[_,X]=(0,D.useState)(1),[G,Z]=(0,D.useState)(!1),[L,Q]=(0,D.useState)(!1),[re,z]=(0,D.useState)(""),[ce,me]=(0,D.useState)("balanced"),[se,ee]=(0,D.useState)(),pe=t.desktopTransport===en;B.current=r,(0,D.useEffect)(()=>{if(pe)return;let T=!0;return e("desktop.displays",{}).then(({displays:W})=>{if(T){if(!W.length){n("No graphical display is available");return}M(W),ae(W[0].id)}}).catch(W=>{T&&n(W.message)}),()=>{T=!1}},[e,n,pe]),(0,D.useEffect)(()=>{if(!pe)return;let T=tn(e,t.sessionId,(W,{width:v,height:N})=>{ee(W),P({Transport:"Relay",Codec:"JPEG",Resolution:v+" \xD7 "+N})},W=>n(W.message||String(W)));return p.current=T,()=>{k.current=!1,p.current=null,T.close()}},[pe,e,n,t.sessionId]);let be=S.find(T=>T.id===V);(0,D.useEffect)(()=>{if(!be)return;let T=t.iceServers||[],W=T.some($=>[$.urls].flat().some(he=>/^turns?:/i.test(he)));if(s&&!W){q("Waiting for TURN credentials from the computer"),P(null);let $=setTimeout(()=>n(c("TURN is unavailable. Configure TURN on the computer or turn off Require TURN.")),12e3);return()=>clearTimeout($)}let v=new RTCPeerConnection({iceServers:T,iceTransportPolicy:s?"relay":"all"}),N=u.current;f.current=v,k.current=!1;let E=++I.current,H=[],U=[],te=!0,fe=!1,ve=!1,Be=Promise.resolve(),Ke=0,C,O,K;q(be.id==="portal"?"Select a screen on the Linux computer":"Connecting to display\u2026"),P(null),X(1);function ne($){te&&(te=!1,k.current=!1,N.srcObject=null,n($.message||String($)))}let ye=$=>(Be=Be.then(()=>{if(te)return e("desktop.signal",{displayId:be.id,generation:E,...$.type==="offer"&&{quality:ce},signal:$})}),Be),Ve=v.createDataChannel("godbot-input-v1",{ordered:!0});m.current=Ve,v.addTransceiver("video",{direction:"recvonly"}),v.ontrack=$=>{te&&(N.srcObject=$.streams[0]||new MediaStream([$.track]))};let Ye=()=>{!te||!N.videoWidth||(k.current=!0,clearTimeout(C),q("Live desktop"))};N.requestVideoFrameCallback?O=N.requestVideoFrameCallback(Ye):N.onplaying=Ye,v.onicecandidate=$=>{if(!te||!$.candidate)return;let he={type:"candidate",candidate:$.candidate.toJSON()};fe?ye(he).catch(ne):H.push(he)},v.onconnectionstatechange=()=>{if(!te)return;let $=v.connectionState;($==="closed"||k.current&&($==="failed"||$==="disconnected"))&&ne(new Error("Desktop connection ended"))};async function He(){if(await v.setLocalDescription(await v.createOffer()),!!te&&(await ye({type:"offer",sdp:v.localDescription.sdp}),!!te)){fe=!0,q("Connecting to display\u2026"),C=setTimeout(()=>{k.current||ne(new Error("The host did not deliver a desktop frame"))},25e3);for(let $ of H)await ye($);for(;te;){let $=await e("desktop.poll",{generation:E,cursor:Ke,waitMs:1e3});if(!te)return;Ke=$.cursor;for(let he of $.signals)if(he.type==="answer"&&!ve){await v.setRemoteDescription({type:"answer",sdp:he.sdp}),ve=!0;for(let Le of U)await v.addIceCandidate(Le)}else he.type==="candidate"&&he.candidate&&(ve?await v.addIceCandidate(he.candidate):U.push(he.candidate))}}}let qe=setInterval(async()=>{if(v.connectionState==="connected")try{let $=await v.getStats(),he=[...$.values()].find(Ce=>Ce.type==="transport"&&Ce.selectedCandidatePairId),Le=$.get(he?.selectedCandidatePairId)||[...$.values()].find(Ce=>Ce.type==="candidate-pair"&&Ce.nominated&&Ce.state==="succeeded"),ke=[...$.values()].find(Ce=>Ce.type==="inbound-rtp"&&Ce.kind==="video");if(!te||!Le)return;let hn=[Le.localCandidateId,Le.remoteCandidateId].some(Ce=>$.get(Ce)?.candidateType==="relay"),tt=ke?.timestamp-K?.timestamp,st=ke?.bytesReceived-K?.bytesReceived,It=ke?.id&&ke.id===K?.id,St=It&&Number.isFinite(tt)&&tt>0&&Number.isFinite(st)&&st>=0?Math.round(st*8/tt):void 0;(!It||tt>0)&&(K=ke);let lt=ke?.framesDropped;P({Transport:hn?"TURN relay":"Direct",Resolution:ke?.frameWidth&&ke.frameWidth+" \xD7 "+ke.frameHeight,"Frame rate":Number.isFinite(ke?.framesPerSecond)&&ke.framesPerSecond+" fps","Video bitrate":St===void 0?void 0:St+" kbps","Dropped frames":Number.isSafeInteger(lt)&&lt>=0?String(lt):void 0,"Round-trip time":Number.isFinite(Le.currentRoundTripTime)&&Math.round(Le.currentRoundTripTime*1e3)+" ms",Codec:$.get(ke?.codecId)?.mimeType})}catch{}},1500);return He().catch(ne),()=>{te=!1,clearInterval(qe),clearTimeout(C),O!==void 0&&N.cancelVideoFrameCallback(O),k.current=!1,f.current=null,Ve.close(),v.close(),N.onplaying=null,N.srcObject=null,m.current=null}},[be,e,n,t.sessionId,t.iceGeneration,s,ce]);function de(T,W={}){if(pe){B.current&&k.current&&p.current?.send({type:T,...W});return}let v=m.current;!B.current||!k.current||f.current?.connectionState!=="connected"||!be||v?.readyState!=="open"||T==="move"&&v.bufferedAmount>16384||v.send(JSON.stringify({type:T,displayId:be.id,revision:be.revision,...W}))}function j(T){let W=u.current,v=W.getBoundingClientRect(),N=pe?W.naturalWidth:W.videoWidth,E=pe?W.naturalHeight:W.videoHeight;if(!N||!v.width)return null;let H=Math.min(v.width/N,v.height/E),U=N*H,te=E*H,fe=(T.clientX-v.left-(v.width-U)/2)/U,ve=(T.clientY-v.top-(v.height-te)/2)/te;return fe>=0&&fe<=1&&ve>=0&&ve<=1?{x:fe,y:ve}:null}function xe(T,W,v){if(!r||!(W==="button"&&v)&&document.activeElement!==u.current)return;let N=j(T);if(!N){W==="button"&&!v&&de("reset");return}W==="button"&&v&&(T.currentTarget.focus(),T.currentTarget.setPointerCapture?.(T.pointerId)),T.preventDefault(),de(W,{...N,...W==="button"?{button:T.button,down:v}:{}})}function Fe(T,W){if(!(!r||T.isComposing)){if(T.code==="Escape"||T.code==="Space"&&T.ctrlKey&&T.altKey){T.preventDefault(),T.stopPropagation(),de("reset"),w.current?.focus();return}T.preventDefault(),T.stopPropagation(),de("key",{code:T.code,down:W})}}return(0,D.useEffect)(()=>{let T=u.current,W=N=>{if(!r||document.activeElement!==T)return;let E=j(N);E&&(N.preventDefault(),de("wheel",{...E,dx:pe?Math.max(-2e3,Math.min(2e3,N.deltaX)):N.deltaX,dy:pe?Math.max(-2e3,Math.min(2e3,N.deltaY)):N.deltaY}))},v=()=>{de("reset"),document.activeElement===T&&w.current?.focus()};return T.addEventListener("wheel",W,{passive:!1}),window.addEventListener("blur",v),()=>{T.removeEventListener("wheel",W),window.removeEventListener("blur",v)}},[r,be,pe]),(0,D.useEffect)(()=>{let T=()=>Z(document.fullscreenElement===l.current);return document.addEventListener("fullscreenchange",T),()=>document.removeEventListener("fullscreenchange",T)},[]),(0,D.createElement)("section",{className:"gb-machine-desktop",ref:l},(0,D.createElement)("div",{className:"gb-machine-bar"},G&&(0,D.createElement)("strong",null,d),(0,D.createElement)("strong",{role:"status"},c(le)),(le==="Select a screen on the Linux computer"||le==="Waiting for TURN credentials from the computer")&&(0,D.createElement)("button",{onClick:()=>n(c("Request canceled"))},c("Cancel request")),pe?(0,D.createElement)("span",null,c("Primary display")):(0,D.createElement)("select",{"aria-label":c("Display"),value:V,onChange:T=>ae(T.target.value)},S.map(T=>(0,D.createElement)("option",{key:T.id,value:T.id},T.name))),(0,D.createElement)("select",{"aria-label":c("Zoom"),value:_,onChange:T=>X(+T.target.value)},[1,1.5,2].map(T=>(0,D.createElement)("option",{key:T,value:T},T===1?c("Fit"):T+"\xD7"))),(0,D.createElement)("button",{disabled:!document.fullscreenEnabled,onClick:()=>{(G?document.exitFullscreen():l.current.requestFullscreen()).catch(()=>{})}},G?c("Exit fullscreen"):c("Fullscreen"))),(0,D.createElement)("div",{className:"gb-machine-video-window"},(0,D.createElement)(pe?"img":"video",{ref:u,...pe?{src:se,alt:c("Remote desktop"),draggable:!1,onLoad:()=>{k.current=!0,q("Live desktop")},onError:()=>n("The host returned an invalid desktop frame")}:{muted:!0,autoPlay:!0,playsInline:!0},tabIndex:0,"aria-label":c("Remote desktop"),style:{width:_*100+"%",height:_*100+"%"},onContextMenu:T=>T.preventDefault(),onPointerDown:T=>xe(T,"button",!0),onPointerUp:T=>xe(T,"button",!1),onPointerMove:T=>xe(T,"move"),onPointerCancel:()=>de("reset"),onKeyDown:T=>Fe(T,!0),onKeyUp:T=>Fe(T,!1),onBlur:()=>de("reset")})),(0,D.createElement)("div",{className:"gb-machine-bar"},(0,D.createElement)("strong",{role:"status"},r?c("You have control"):c("View only")),(0,D.createElement)("button",{ref:w,onClick:()=>Q(!L)},c("Session details")),(0,D.createElement)("button",{className:"gb-machine-primary",onClick:a,disabled:!r&&!t.controlPending&&(!i||le!=="Live desktop"),title:i?void 0:y||c("The target has not granted OS input permission")},r?c("Release control"):t.controlPending?c("Cancel control request"):c("Request control")),G&&(0,D.createElement)("button",{type:"button",onClick:x},c("Disconnect"))),!i&&(0,D.createElement)("p",null,y||c("The target has not granted OS input permission")),r&&(0,D.createElement)("p",null,c("Click the desktop to operate it. Escape or Ctrl+Alt+Space returns to the toolbar.")),t.controlReason==="INPUT_DENIED"&&!r&&!t.controlPending&&(0,D.createElement)("p",{role:"status"},c("Control declined on the computer. You can keep viewing.")),t.controlPending&&(0,D.createElement)("p",{role:"status"},c(t.controlPrompt==="system"?"Approve keyboard and pointer sharing in the system dialog on the computer":"Waiting for input approval on the computer")),L&&(0,D.createElement)("div",{className:"gb-machine-details"},(0,D.createElement)("dl",{className:"gb-machine-stats"},...["Transport","Resolution","Frame rate","Video bitrate","Dropped frames","Round-trip time","Codec"].flatMap(T=>{let W=R?.[T],v=T==="Transport"&&W?c(W):W;return[(0,D.createElement)("dt",{key:T},c(T)),(0,D.createElement)("dd",{key:T+"-value"},v||c("Not available"))]})),!pe&&(0,D.createElement)("label",null,c("Stream quality")," ",(0,D.createElement)("select",{value:ce,onChange:T=>me(T.target.value)},(0,D.createElement)("option",{value:"balanced"},c("Balanced")),(0,D.createElement)("option",{value:"low"},c("Bandwidth saver"))))),r&&L&&(0,D.createElement)("div",{className:"gb-machine-bar",role:"group","aria-label":c("Send shortcut")},(0,D.createElement)("span",null,c("Send shortcut")),...[["Alt+Tab","AltLeft","Tab"],["Ctrl+C","ControlLeft","KeyC"],["\u2318+Space","MetaLeft","Space"]].map(([T,W,v])=>(0,D.createElement)("button",{key:T,onClick:()=>{de("key",{code:W,down:!0}),de("key",{code:v,down:!0}),de("key",{code:v,down:!1}),de("key",{code:W,down:!1})}},T))),r&&(0,D.createElement)("form",{onSubmit:T=>{T.preventDefault(),re&&(de("text",{text:re}),z(""))}},(0,D.createElement)("input",{"aria-label":c("Send composed text"),placeholder:c("Send composed text"),value:re,maxLength:pe?128:1024,onChange:T=>z(T.target.value)}),(0,D.createElement)("button",{className:"gb-machine-send-text",disabled:!re},c("Send text"))))}var rn=`.gb-modal:has(.gb-machines) {
  width: min(1200px, 96vw);
  max-width: 96vw;
  color: var(--bt-ink);
  background: var(--bt-main);
  border: 1px solid var(--bt-line-2);
}
.gb-modal:has(.gb-machines) .gb-modal-body {
  padding: 0;
  overflow: auto;
}
.gb-machines {
  --gb-machine-control-line: color-mix(in srgb, var(--bt-ink) 62%, var(--bt-card));
  display: grid;
  grid-template-columns: minmax(165px, 22%) minmax(0, 1fr);
  min-height: min(64vh, 600px);
  color: var(--bt-ink);
  font: var(--bt-font);
}
.gb-machines[data-workbench] {
  grid-template-columns: minmax(0, 1fr);
  grid-template-rows: 1fr;
}
.gb-machines h3 {
  font-size: clamp(21px, 2.1vw, 32px);
  font-weight: 650;
  line-height: 1.15;
  margin: 0;
}
.gb-machines h4 {
  font-size: 17px;
  margin: 0 0 8px;
}
.gb-machines p {
  font-size: 14px;
  line-height: 1.5;
}
.gb-machines button,
.gb-machines select {
  min-height: 38px;
  cursor: pointer;
  color: inherit;
  background: var(--bt-card);
  border: 1px solid var(--gb-machine-control-line);
  border-radius: 8px;
  padding: 6px 12px;
  font: inherit;
}
.gb-machines button:disabled {
  opacity: 0.55;
  cursor: default;
}
.gb-machines button:focus-visible,
.gb-machines select:focus-visible,
.gb-machines input:focus-visible {
  outline: 2px solid var(--bt-ink);
  outline-offset: 2px;
}
.gb-machine-list {
  background: var(--bt-sidebar);
  padding: 17px 12px;
  border-inline-end: 1px solid var(--bt-line);
  display: flex;
  flex-direction: column;
  gap: 5px;
  overflow: auto;
}
.gb-machine-wide-nav {
  display: grid;
  min-height: 0;
}
.gb-machine-compact-nav {
  display: none;
}
.gb-machine-drawer {
  position: fixed;
  inset: auto 0 0;
  width: min(100%, 42rem);
  max-height: 75dvh;
  box-sizing: border-box;
  margin: 0 auto;
  padding: 12px 12px max(12px, env(safe-area-inset-bottom));
  border: 1px solid var(--bt-line-2);
  border-radius: 16px 16px 0 0;
  color: var(--bt-ink);
  background: var(--bt-sidebar);
  overflow: auto;
}
.gb-machine-drawer::backdrop {
  background: #10171266;
}
.gb-machine-drawer .gb-machine-list {
  border: 0;
}
.gb-machine-list > button span {
  min-width: 0;
}
.gb-machine-list-title,
.gb-machine-title,
.gb-machine-bar,
.gb-machine-buttons {
  display: flex;
  align-items: center;
  justify-content: space-between;
  gap: 8px;
  flex-wrap: wrap;
}
.gb-machine-list-title {
  padding: 0 4px 10px;
}
.gb-machine-list > button {
  display: flex;
  align-items: center;
  gap: 10px;
  text-align: start;
  background: transparent;
  border-color: transparent;
  overflow-wrap: anywhere;
}
.gb-machine-list > button.selected {
  background: var(--bt-card);
  border-color: var(--bt-accent);
}
.gb-machines small {
  display: block;
  color: color-mix(in srgb, var(--bt-ink) 78%, var(--bt-card));
  margin-top: 4px;
  font-size: 12px;
}
.gb-machine-work {
  padding: clamp(14px, 2.5vw, 32px);
  min-width: 0;
}
.gb-machine-empty,
.gb-machine-form,
.gb-machine-ready {
  margin: 20px 0;
  padding: clamp(15px, 2vw, 25px);
  border: 1px solid var(--bt-line);
  border-radius: 14px;
  background: var(--bt-card);
}
.gb-machine-empty {
  text-align: center;
}
.gb-machine-empty > .gb-icon {
  margin: 12px auto;
}
.gb-machines .gb-machine-primary {
  background: var(--bt-accent);
  color: var(--bt-accent-ink);
  font-weight: 620;
  border: 1px solid transparent;
}
.gb-machine-cards {
  display: grid;
  grid-template-columns: repeat(auto-fit, minmax(min(185px, 100%), 1fr));
  gap: 12px;
}
.gb-machine-cards > div {
  display: grid;
  align-content: start;
  gap: 8px;
  border: 1px solid var(--bt-line);
  border-radius: 12px;
  padding: 16px;
}
.gb-machine-cards p {
  min-height: 40px;
  margin: 0;
}
.gb-machine-cards h4 {
  margin: 0;
}
.gb-machines details,
.gb-machine-desktop,
.gb-machine-term {
  margin-top: 16px;
}
.gb-machines summary {
  cursor: pointer;
}
.gb-machine-form input,
.gb-machine-desktop input {
  box-sizing: border-box;
  width: 100%;
  min-height: 42px;
  margin: 5px 0 12px;
  color: inherit;
  background: var(--bt-card);
  border: 1px solid var(--gb-machine-control-line);
  border-radius: 8px;
  padding: 8px;
}
.gb-machine-confirm,
.gb-machine-status {
  padding: 12px;
  border-radius: 8px;
  background: var(--bt-bubble);
  margin-bottom: 14px;
  overflow-wrap: anywhere;
}
.gb-machine-confirm p {
  margin-top: 0;
}
.gb-machine-confirm button {
  margin-right: 8px;
}
.gb-machine-desktop {
  background: #181d1b;
  color: #f3f3f0;
  border-radius: 12px;
  overflow: hidden;
}
.gb-machine-desktop .gb-machine-bar {
  padding: 8px 12px;
}
.gb-machine-desktop .gb-machine-bar button,
.gb-machine-desktop select {
  background: #323934;
  color: #f3f3f0;
  border-color: #90998f;
}
.gb-machine-desktop :is(button, select, input):focus-visible,
.gb-machine-term .gb-machine-jump:focus-visible {
  outline-color: #f2ad82;
}
.gb-machine-bar strong {
  margin-inline-end: auto;
}
.gb-machine-video-window {
  height: min(47vh, 540px);
  background: #070a08;
  overflow: auto;
  position: relative;
}
.gb-machine-video-window :is(video, img) {
  display: block;
  object-fit: contain;
  outline-offset: -3px;
  touch-action: none;
}
.gb-machine-video-window :is(video, img):focus-visible {
  outline: 3px solid #f2ad82;
}
.gb-machine-desktop:fullscreen {
  display: flex;
  flex-direction: column;
  box-sizing: border-box;
  margin: 0;
  padding: env(safe-area-inset-top) env(safe-area-inset-right) env(safe-area-inset-bottom)
    env(safe-area-inset-left);
  overflow: auto;
}
.gb-machine-desktop:fullscreen .gb-machine-video-window {
  flex: 1 0 25vh;
  min-height: 0;
  height: auto;
}
.gb-machine-desktop form,
.gb-machine-desktop > p {
  padding: 0 12px;
}
.gb-machine-term {
  position: relative;
  background: #171c1a;
  border-radius: 10px;
  padding: 10px;
}
.gb-machine-term .gb-machine-jump {
  position: absolute;
  right: 22px;
  bottom: 12px;
}
.gb-machine-term-box {
  height: clamp(200px, 46vh, 540px);
}
.gb-machine-term-box .xterm {
  height: 100%;
}
@media (max-width: 720px) {
  .gb-machines {
    grid-template-columns: 1fr;
    grid-template-rows: auto 1fr;
  }
  .gb-machines[data-workbench] { grid-template-rows: 1fr; }
  .gb-machine-wide-nav {
    display: none;
  }
  .gb-machine-compact-nav {
    display: block;
    padding: 8px 12px 0;
  }
  .gb-machines button,
  .gb-machines select {
    min-height: 44px;
  }
  .gb-machine-work {
    padding: 12px;
  }
  .gb-machine-video-window {
    height: 35vh;
  }
  .gb-machine-cards p {
    min-height: 0;
  }
}

.gb-machine-desktop form {
  display: flex;
  gap: 8px;
  align-items: center;
  margin-bottom: 12px;
}
.gb-machine-desktop form input {
  margin: 0;
  background: #252c27;
  border-color: #90998f;
  color: #f4f6ed;
}
.gb-machine-desktop .gb-machine-send-text {
  color: #eee;
  background: #323934;
  white-space: nowrap;
}
.gb-machine-desktop .gb-machine-bar .gb-machine-primary {
  background: var(--bt-accent);
  color: var(--bt-accent-ink);
}
.gb-machine-desktop .gb-machine-bar > strong {
  display: flex;
  align-items: center;
  gap: 7px;
}
.gb-machine-desktop .gb-machine-bar > strong::before {
  content: '';
  width: 7px;
  height: 7px;
  border-radius: 50%;
  background: #84cf97;
}
.gb-machine-desktop > p {
  color: #c4d0c7;
}
.gb-machine-desktop > p[role='status'] {
  color: #ffd39c;
}

.gb-machine-details {
  padding: 0 12px 12px;
  display: flex;
  align-items: center;
  justify-content: space-between;
  gap: 8px;
  flex-wrap: wrap;
}
.gb-machine-details p {
  margin: 0;
  color: #d7e0d8;
}
.gb-machine-stats {
  display: grid;
  grid-template-columns: auto minmax(0, 1fr);
  gap: 3px 12px;
  margin: 0;
}
.gb-machine-stats dd {
  margin: 0;
  overflow-wrap: anywhere;
}
.gb-machine-details label {
  font-size: 13px;
}

.gb-machine-confirm {
  max-width: min(440px, 90vw);
  padding: 20px;
  border: 1px solid var(--bt-line-2);
  border-radius: 12px;
  background: var(--bt-card);
  color: var(--bt-ink);
  box-shadow: 0 12px 40px #0003;
  margin: auto;
}
.gb-machine-confirm::backdrop {
  background: #10171266;
}
.gb-machine-modes {
  display: inline-flex;
  margin: 12px 0 0;
  border: 1px solid var(--bt-line-2);
  padding: 2px;
  gap: 2px;
  border-radius: 9px;
}
.gb-machine-modes button {
  display: inline-flex;
  align-items: center;
  gap: 6px;
  border: 0;
  background: transparent;
}
.gb-machine-modes button[aria-pressed='true'] {
  background: var(--bt-bubble);
  font-weight: 640;
}

.gb-machine-list > .gb-local-host-nav {
  margin-bottom: 8px;
}
.gb-local-host .gb-machine-ready {
  margin: 14px 0 0;
}
.gb-local-host form label {
  display: block;
  font-size: 14px;
  font-weight: 600;
}
.gb-local-host input {
  display: block;
  box-sizing: border-box;
  width: 100%;
  min-height: 42px;
  margin: 5px 0 12px;
  padding: 8px;
  border: 1px solid var(--gb-machine-control-line);
  border-radius: 8px;
  background: var(--bt-main);
  color: inherit;
  font: inherit;
}
.gb-local-host input[readonly] {
  background: var(--bt-card);
}
.gb-local-host-actions {
  display: flex;
  align-items: center;
  flex-wrap: wrap;
  gap: 8px 14px;
}
.gb-local-host-permission {
  display: contents;
}
.gb-local-host .gb-machine-stats {
  margin-top: 8px;
  gap: 6px 20px;
}
.gb-local-host h4 {
  margin: 0;
}
`;var Yn=Et(()=>import("./lazy-terminals-WVT7LTYE.js").then(e=>({default:e.MachineTerminal}))),ge=(e,t,n={})=>(0,h.createElement)("button",{type:"button",onClick:t,...n},e),ze=e=>e?.message||String(e),ot=e=>/NOT_PAIRED|DEVICE_REVOKED|not paired/i.test(e);function yt(e){return ot(e)||/^(revoked|owner_stopped|remote_access_disabled|desktop_ended)$/.test(e)?c("Access ended by the computer"):e==="denied"?c("Request declined on the computer"):e==="local_management"?c("Sharing paused for a private prompt"):/^(expired|disconnected|tunnel_closed|host_stopped)$|transport closed|desktop connection ended/i.test(e)?c("Connection lost"):c(e)}var an=()=>globalThis.crypto.randomUUID(),on={machines:[],devicesLoaded:!1,target:null,hello:null,session:null,status:"",recovery:null,busy:!1,pairing:!1,thisComputer:!1,confirm:null};function Jn({children:e,close:t}){let n=(0,h.useRef)(null);return(0,h.useLayoutEffect)(()=>{let r=n.current;return r.showModal(),()=>r.close()},[]),(0,h.createElement)("dialog",{ref:n,className:"gb-machine-drawer","aria-label":c("Remote devices"),onCancel:r=>{r.preventDefault(),r.stopPropagation(),t()}},e,ge(c("Close"),t))}function Xn({client:e,close:t,back:n,workbench:r,callWorkbench:a,device:i,onDevice:s}){let[d,x]=(0,h.useState)(()=>r?{...on,target:r,busy:!0}:{...on,thisComputer:i==="local"}),[y,u]=(0,h.useState)(""),[l,w]=(0,h.useState)(null),[m]=(0,h.useState)(an),[p,f]=(0,h.useState)(!1),[k,I]=(0,h.useState)(!1),[B,S]=(0,h.useState)(!1),M=(0,h.useRef)(null),V=(0,h.useRef)(0),ae=(0,h.useRef)(i&&i!=="local"),le=(0,h.useRef)(!0),q=(0,h.useRef)(d),R=(0,h.useRef)(0),P=(0,h.useCallback)(C=>{le.current&&(q.current={...q.current,...C},x(q.current))},[]),_=(0,h.useCallback)(async(C,O={})=>{if(!a)return e.machine({viewId:m,action:C,...O});if(C==="connect")return a("computer.hello",{},m);if(C!=="rpc")return;let K=await a(O.method,O.params,m);return O.reportConnectionRequired?{session:K}:K},[e,m,a]),X=(0,h.useCallback)(()=>{if(!a){_("leave").catch(()=>{});return}let C=q.current.session;C&&C.state!=="exited"&&_("rpc",{method:"session.close",params:{sessionId:C.sessionId}}).catch(()=>{})},[_,a]),G=(0,h.useCallback)(async()=>{if(a)return;let C=++V.current,O=await _("list");C===V.current&&P({machines:O,devicesLoaded:!0})},[_,P,a]);(0,h.useEffect)(()=>{le.current=!0;let C=!0,O,K=async ne=>{if(!q.current.busy)try{await G()}catch(ye){C&&ne&&P({status:ze(ye)})}C&&Xe()&&(O=setTimeout(K,8e3))};if(a){let ne=R.current;_("connect").then(ye=>{C&&ne===R.current&&P({hello:ye,busy:!1})},ye=>{C&&ne===R.current&&P({status:ze(ye),busy:!1})})}else K(!0);return()=>{C=!1,le.current=!1,R.current++,V.current++,clearTimeout(O),X()}},[G,_,P,X,a]);let Z=(0,h.useCallback)(async(C=c("Session ended"),O=null)=>{++R.current;let{target:K,session:ne}=q.current;P({session:null,status:C,recovery:O,confirm:null,busy:!1}),ne&&ne.state!=="exited"&&K&&await _("rpc",{id:K.id,method:"session.close",params:{sessionId:ne.sessionId}}).catch(()=>{})},[_,P]);(0,h.useEffect)(()=>{let C=()=>{document.hidden&&(Z(c("Session ended when this tab went into the background")),X(),P({hello:null,busy:!1}))};return document.addEventListener("visibilitychange",C),window.addEventListener("pagehide",X),()=>{document.removeEventListener("visibilitychange",C),window.removeEventListener("pagehide",X)}},[Z,X,P]);let L=d.target?.id,Q=d.session?.sessionId,re=(0,h.useCallback)((C,O={})=>_("rpc",{id:L,method:C,params:{...O,sessionId:Q}}),[_,L,Q]),z=(0,h.useCallback)(C=>{if(q.current.session?.sessionId===Q&&q.current.session.state!=="exited"){let O=q.current.session.mode;P({hello:null}),Z(yt(C),{mode:O,reason:C,unpaired:ot(C)})}},[Z,Q,P]),ce=(0,h.useCallback)(C=>{let O=q.current.session;!O||O.sessionId!==Q||(P({session:{...O,state:"exited",exitCode:C}}),re("session.close").catch(()=>{}))},[re,Q,P]),me=d.session?.state==="exited";(0,h.useEffect)(()=>{if(!Q||me)return;let C=!0,O;async function K(){try{if(document.hidden)return;let ne=await re("session.renew");if(!C||q.current.session?.state==="exited")return;if(ne.state==="closed"||ne.state==="denied"){z(ne.reason||"Access ended by the computer");return}ne.state&&P({session:{...q.current.session,...ne,controlPending:!!ne.controlPending}}),O=setTimeout(K,1300)}catch(ne){C&&z(ze(ne))}}return O=setTimeout(K,900),()=>{C=!1,clearTimeout(O)}},[Q,me,re,z,P]),(0,h.useEffect)(()=>{d.pairing||M.current?.focus()},[L,d.pairing,d.thisComputer]);async function se(C){if(q.current.busy)return;let O=++R.current,K=()=>le.current&&O===R.current;P({busy:!0,status:"",confirm:null});try{await C(K)}catch(ne){K()&&P({status:yt(ze(ne))})}finally{K()&&P({busy:!1})}}async function ee(C){await Z(""),I(!1),P({target:C,hello:null,pairing:!1,thisComputer:!1}),await se(async O=>{let K;try{K=await _("connect",{id:C.id})}catch(ne){throw O()&&ot(ze(ne))&&P({recovery:{unpaired:!0}}),ne}O()&&P({hello:K}),await G()})}(0,h.useEffect)(()=>{if(!ae.current||!d.devicesLoaded)return;ae.current=!1;let C=d.machines.find(O=>O.id===i);C?ee(C):P({status:g("Connection unavailable")})},[i,d.devicesLoaded,d.machines]);async function pe(){await se(async C=>{let O;try{O=await _("pair",{offer:y})}catch(K){throw C()&&/NOT_PAIRED|not paired|offer expired|offer has been used/i.test(ze(K))?(w(null),u(""),new Error(c("Get a new offer on the computer"))):K}C()&&(u(""),w(null),P({target:O.machine,hello:O.hello,pairing:!1}),await G(),C()&&s?.(O.machine.id))})}function be(){I(!1),u(""),w(null),P({pairing:!0,thisComputer:!1,status:"",recovery:null,confirm:null})}async function de(C,O=!1){await se(async K=>{let ne=q.current.hello?.account,ye={mode:C,requestId:an()},Ve=()=>_("rpc",{id:L,method:"session.open",params:ye,reportConnectionRequired:!0});async function Ye(){P({hello:null,recovery:{mode:C,reason:"disconnected"}});let $;try{$=await _("connect",{id:L})}catch(he){throw K()&&ot(ze(he))&&P({recovery:{unpaired:!0}}),he}return K()?(P({hello:$,recovery:null}),G().catch(()=>{}),$[C]&&(C!=="terminal"||$.account===ne)):!1}if(O&&!await Ye())return;let He=await Ve();if(!O&&He.connectionRequired&&K()){if(!await Ye())return;He=await Ve()}if(He.connectionRequired){K()&&P({hello:null,recovery:{mode:C,reason:"disconnected"},status:c("Connection lost")});return}let{session:qe}=He;if(!K()){await _("rpc",{id:L,method:"session.close",params:{sessionId:qe.sessionId}}).catch(()=>{});return}if(["denied","closed"].includes(qe.state))throw new Error(qe.reason||"Access denied by the computer");P({session:qe,status:"",recovery:null})})}function j(C,O){P({confirm:{text:C,fn:O}})}function xe(C){if(I(!1),L===C.id&&d.hello&&!d.pairing)return;let O=()=>{if(s&&i!==C.id)s(C.id);else return ee(C)};d.session&&!me?j(d.session.mode==="terminal"?c("End the shell as {account} on {name} and switch devices?",{account:d.hello?.account,name:d.target.name}):c("End this session and switch devices?"),O):O()}function Fe(){if(I(!1),d.thisComputer)return;let C=async()=>{if(s){s("local");return}let O=R.current+1;await Z(""),!(!le.current||O!==R.current)&&(L&&_("leave").catch(()=>{}),u(""),w(null),P({thisComputer:!0,pairing:!1,target:null,hello:null}))};d.session&&!me?j(c("End this session and open this device\u2019s settings?"),C):C()}function T(){I(!1),d.session&&!me?j(c("End this session and pair another device?"),async()=>{await Z(""),be()}):be()}async function W(){await Z(""),await se(async C=>{await _("forget",{id:L}),C()&&(P({target:null,hello:null}),s?.("",{replace:!0})),await G()})}async function v(){await se(async C=>{let O=await re(d.session.control||d.session.controlPending?"desktop.releaseControl":"desktop.requestControl");C()&&P({session:{...q.current.session,...O,controlPending:!!O.controlPending}})})}let N=d.busy,E=d.machines.find(C=>C.id===L)||d.target,H=d.hello,U=d.session;function te(){return(0,h.createElement)("section",{className:"gb-machine-form"},(0,h.createElement)("h3",null,l?c("Trust this device?"):c("Pair a device")),l?(0,h.createElement)(h.Fragment,null,(0,h.createElement)("p",null,l.name),(0,h.createElement)("p",null,l.server),(0,h.createElement)("p",null,c("Compare this fingerprint on the computer: "),(0,h.createElement)("code",null,l.fingerprint))):(0,h.createElement)(h.Fragment,null,(0,h.createElement)("p",null,c("Create a pairing offer in Godbot Computer Host on the target, then paste it here.")),(0,h.createElement)("label",null,c("Pairing offer"),(0,h.createElement)("input",{type:"password",value:y,onChange:C=>u(C.target.value),autoComplete:"off",spellCheck:!1,placeholder:"godbot://computer-pair?\u2026"}))),(0,h.createElement)("div",{className:"gb-machine-buttons"},ge(c("Cancel"),()=>{N&&l||(u(""),w(null),++R.current,P({pairing:!1,status:"",busy:!1}))},{disabled:N&&!!l}),ge(l?c("Pair device"):c("Review offer"),l?pe:()=>{se(async C=>{let O=await _("inspect",{offer:y});C()&&w(O)})},{className:"gb-machine-primary",disabled:N||!y.trim()})))}function fe(){return r?null:(0,h.createElement)("details",null,(0,h.createElement)("summary",null,c("Device details")),(0,h.createElement)("p",null,E.server),(0,h.createElement)("p",null,c("Host fingerprint")+" \xB7 ",E.fingerprint),E.lastSeen&&(0,h.createElement)("p",null,c("Last connected")+" \xB7 "+new Date(E.lastSeen).toLocaleString()),(0,h.createElement)("p",null,E.account===!0?g("Manage access to this device in your Godbot account."):c("To revoke this controller, remove it from Paired controllers on the computer.")),(0,h.createElement)("label",null,(0,h.createElement)("input",{type:"checkbox",checked:p,onChange:C=>f(C.target.checked)})," "+c("Require TURN for desktop video")),E.account!==!0&&(0,h.createElement)("div",null,ge(c("Forget device"),()=>j(c("Forget {name} on this controller?",{name:E.name}),W))))}function ve(){return H?U?U.state==="pending"?(0,h.createElement)("section",{className:"gb-machine-empty",role:"status"},(0,h.createElement)("h4",null,c("Waiting for approval on {name}",{name:E.name})),ge(c("Cancel request"),()=>{Z(c("Request canceled"))})):U.mode==="terminal"?(0,h.createElement)(h.Fragment,null,(0,h.createElement)("div",{className:"gb-machine-bar"},(0,h.createElement)("strong",null,c("Terminal")),(0,h.createElement)("span",null,H.account)),(0,h.createElement)(Rt,{fallback:(0,h.createElement)(Pt,{variant:"panel",label:g("Loading\u2026")})},(0,h.createElement)(Yn,{key:Q,rpc:re,onEnd:z,onExit:ce})),me&&(0,h.createElement)("div",{className:"gb-machine-bar"},(0,h.createElement)("strong",{role:"status"},c("Shell ended \xB7 exit {code}",{code:U.exitCode??c("Unknown")})),ge(c("Open new terminal"),()=>j(c("Open a shell as {account} on {name}?",{account:H.account,name:E.name}),()=>de("terminal")),{disabled:N}))):(0,h.createElement)(nn,{key:Q,rpc:re,session:U,onEnd:z,control:U.control,requestControl:v,canControl:U.controlAvailable??H.control,targetName:E.name,disconnect:()=>{Z()},permissionHint:H.os==="macOS"?c("Allow Accessibility on {name} to control the desktop.",{name:E.name}):null,relayOnly:p}):(0,h.createElement)("section",{className:"gb-machine-ready"},(0,h.createElement)("h4",null,c("Available sessions")),ge(c("Check again"),()=>ee(E),{disabled:N}),(0,h.createElement)("div",{className:"gb-machine-cards"},(0,h.createElement)("div",null,(0,h.createElement)(ie,{name:"monitor",size:24}),(0,h.createElement)("h4",null,c("Desktop")),(0,h.createElement)("p",null,H.desktop?c("View the selected display. Request keyboard and pointer access during the session."):c(H.desktopReason||"No graphical session")),ge(c("View desktop"),()=>de("desktop"),{disabled:N||!H.desktop,className:"gb-machine-primary"})),(0,h.createElement)("div",null,(0,h.createElement)(ie,{name:"terminal",size:24}),(0,h.createElement)("h4",null,c("Terminal")),(0,h.createElement)("p",null,H.terminal?c("Interactive shell as {account}",{account:H.account}):c("Terminal access is unavailable.")),ge(c("Open terminal"),()=>j(c("Open a shell as {account} on {name}?",{account:H.account,name:E.name}),()=>de("terminal")),{disabled:N||!H.terminal}))),fe()):(0,h.createElement)("section",{className:"gb-machine-empty"},(0,h.createElement)("p",null,N?c("Connecting to {name}\u2026",{name:E.name}):c("Check availability to see the modes supported by this host.")),N?ge(c("Cancel"),()=>{Z(c("Request canceled")),_("leave").catch(()=>{})}):!r&&d.recovery?.unpaired&&E.account!==!0?ge(c("Pair again"),be,{disabled:N}):d.recovery?.mode==="desktop"?ge(c("Retry desktop"),()=>de("desktop",!0),{disabled:N}):ge(c(d.recovery?"Reconnect":"Check availability"),()=>ee(E),{disabled:N}),d.recovery?.reason&&(0,h.createElement)("details",null,(0,h.createElement)("summary",null,c("Session details")),(0,h.createElement)("p",null,yt(d.recovery.reason))),fe())}let Be=C=>{U&&!me?j(c("End this remote session?"),C):C()},Ke=()=>(0,h.createElement)("nav",{className:"gb-machine-list","aria-label":c("Saved devices")},(0,h.createElement)("div",{className:"gb-machine-list-title"},(0,h.createElement)("strong",null,c("Remote devices")),ge("+",T,{title:c("Pair device"),"aria-label":c("Pair device"),disabled:N})),ge((0,h.createElement)(h.Fragment,null,(0,h.createElement)(ie,{name:"sliders"}),c("This device")),Fe,{className:d.thisComputer?"selected gb-local-host-nav":"gb-local-host-nav","aria-current":d.thisComputer?"page":void 0,disabled:N}),!n&&globalThis.window?.__GODBOT_HOST_IDENTITY__?.mode==="standalone"&&ge(g("Remote workbenches"),()=>{I(!1),S(!0)},{disabled:N||!!U&&!me}),d.machines.map(C=>{let O=L===C.id&&!d.pairing?H:null,K=O||C,ne=[K.desktop&&c("Desktop"),K.terminal&&c("Terminal")].filter(Boolean),ye=O&&U&&!me?c("Connected"):C.account===!0?g(C.online?"On your account \xB7 online":"On your account \xB7 offline"):C.lastSeen?c("Last connected")+" \xB7 "+new Date(C.lastSeen).toLocaleString():c("Check availability");return(0,h.createElement)("button",{key:C.id,className:L===C.id?"selected":"","aria-current":L===C.id?"true":void 0,disabled:N||C.account===!0&&!C.online,onClick:()=>xe(C)},(0,h.createElement)(ie,{name:"monitor"}),(0,h.createElement)("span",null,(0,h.createElement)("strong",null,C.name||C.id),(0,h.createElement)("small",null,[C.os,...ne].filter(Boolean).join(" \xB7 ")),(0,h.createElement)("small",null,ye)))}));return(0,h.createElement)(Ie,{title:c(r?"Terminal & desktop":n?"Standalone devices":"Remote Access"),wide:!0,close:()=>Be(t),headerAside:n&&ge(c(r?"Back to Remote Workbench":"Back to Remote Access"),()=>Be(n),{className:"gb-computer-controls-back"})},(0,h.createElement)("style",null,rn),B&&(0,h.createElement)(Xt,{close:()=>S(!1)}),(0,h.createElement)("div",{className:"gb-machines","data-workbench":r?"":void 0},!r&&(0,h.createElement)("div",{className:"gb-machine-wide-nav"},Ke()),!r&&(0,h.createElement)("div",{className:"gb-machine-compact-nav"},ge(c("Devices"),()=>I(!0),{"aria-expanded":k,"aria-haspopup":"dialog"})),k&&(0,h.createElement)(Jn,{close:()=>I(!1)},Ke()),(0,h.createElement)("div",{className:"gb-machine-work"},d.confirm&&(0,h.createElement)(at,{text:d.confirm.text,cancel:()=>P({confirm:null}),confirm:()=>{let C=d.confirm.fn;P({confirm:null}),C()}}),d.status&&(0,h.createElement)("div",{className:"gb-machine-status",role:"status"},c(d.status)),d.thisComputer?(0,h.createElement)(Qt,{client:e,heading:M}):d.pairing?te():E?(0,h.createElement)(h.Fragment,null,(0,h.createElement)("div",{className:"gb-machine-title"},(0,h.createElement)("div",null,(0,h.createElement)("h3",{tabIndex:-1,ref:M},E.name||c("Computer")),(0,h.createElement)("small",null,[H?.os||E.os,H?.account||E.account,H&&U&&!me?c("Connected"):H?c("Available at last check"):c("Saved device")].filter(Boolean).join(" \xB7 "))),U&&ge(me?c("Back to device"):c("Disconnect"),()=>{Z("")})),U&&H&&(0,h.createElement)("nav",{className:"gb-machine-modes","aria-label":c("Available sessions")},["desktop","terminal"].map(C=>(0,h.createElement)("button",{key:C,type:"button","aria-pressed":U.mode===C,disabled:N||!H[C],onClick:()=>{if(U.mode===C)return;let O=C==="terminal"?c("Switch to a shell as {account} on {name}?",{account:H.account,name:E.name}):c("End this shell and open the desktop?");j(O,async()=>{await Z(""),await de(C)})}},(0,h.createElement)(ie,{name:C==="terminal"?"terminal":"monitor",size:15}),c(C==="terminal"?"Terminal":"Desktop")))),ve()):(0,h.createElement)("section",{className:"gb-machine-empty"},(0,h.createElement)(ie,{name:"monitor",size:36}),(0,h.createElement)("h3",{tabIndex:-1,ref:M},d.machines.length?c("Select a device"):c("Pair your first device")),(0,h.createElement)("p",null,c("View a desktop or open a terminal on a paired Mac or Linux computer.")),ge(c("Pair device"),T,{className:"gb-machine-primary"})))))}function ua({client:e}){let[t,n]=(0,h.useState)(!1);return(0,h.createElement)(h.Fragment,null,ge((0,h.createElement)(ie,{name:"monitor",size:17}),()=>n(!0),{className:"gb-workspace-action",title:c("Remote Access"),"aria-label":c("Remote Access"),"aria-haspopup":"dialog"}),t&&(0,h.createElement)(Xn,{client:e,close:()=>n(!1)}))}var Y=Ne(Te(),1);var A=Ne(Te(),1);var Oe=(e,t,n={})=>(0,A.createElement)("button",{type:"button",onClick:t,...n},e),$e=(e,t)=>(0,A.createElement)("label",{className:"gb-field"},(0,A.createElement)("span",null,e),t),kt=(e,t)=>(0,A.createElement)("option",{key:e,value:e},t),ln=(e,t=ut(e))=>(0,A.createElement)("span",{className:"gb-status","data-status":e},t),xt=(e,t)=>String(e.get(t)??"").trim(),Ct=(e,t)=>(0,A.createElement)("button",{type:"submit",className:"gb-primary",disabled:t},e),cn=(e,t={})=>(0,A.createElement)("input",{name:e,required:!0,...t}),dn=(e,t={})=>(0,A.createElement)("textarea",{name:e,required:!0,rows:2,...t}),je=(...e)=>(0,A.createElement)("div",{className:"gb-row"},...e),Zn=e=>(0,A.createElement)("p",{className:"gb-muted"},e),ba=e=>{if(e==null)return"";let t=new Date(e);return Number.isNaN(t.getTime())?String(e):t.toLocaleString(void 0,{month:"numeric",day:"numeric",hour:"2-digit",minute:"2-digit",second:"2-digit"})};function Qn(e,t,n){return async r=>{r.preventDefault();let a=r.currentTarget,i=new FormData(a),s=JSON.stringify([...i]);await e(t(i),d=>{a.isConnected&&JSON.stringify([...new FormData(a)])===s&&a.reset(),n?.(d)})}}function er({item:e,run:t,pending:n}){let r=e.questions?.length?e.questions:[{id:"answer",question:e.text,options:e.options}],[a,i]=(0,A.useState)({}),s=(u,l)=>i(w=>({...w,[u]:{...w[u],...l}})),d=Object.fromEntries(r.map((u,l)=>{let w=u.id??String(l),m=a[w]??{};return[w,[...m.selected??[],...m.custom?.trim()?[m.custom.trim()]:[]]]})),x=Object.values(d).every(u=>u.length>0);return(0,A.createElement)("form",{className:"gb-form",onSubmit:u=>{u.preventDefault(),x&&t({action:"interaction.respond",interactionId:e.id,decision:"answer",answer:d})}},r.map((u,l)=>{let w=u.id??String(l),m=a[w]??{},p=dt(u.options),f=(k,I)=>{let B=u.multiSelect?I?[...m.selected??[],k]:(m.selected??[]).filter(S=>S!==k):[k];s(w,{selected:B,...u.multiSelect?{}:{custom:""}})};return(0,A.createElement)("fieldset",{key:w,className:"gb-question"},(0,A.createElement)("legend",null,u.question??u.header??e.text),u.detail&&(0,A.createElement)("small",null,Se(u.detail)),p.length>0&&(0,A.createElement)("div",{className:"gb-checks"},p.map(k=>(0,A.createElement)("label",{key:k.value},(0,A.createElement)("input",{type:u.multiSelect?"checkbox":"radio",name:`choice-${w}`,checked:(m.selected??[]).includes(k.value),onChange:I=>f(k.value,I.target.checked)}),k.label))),u.intent?.kind!=="approval"&&$e("\u56DE\u7B54\u5185\u5BB9",cn(`answer-${w}`,{type:u.isSecret?"password":"text",required:!p.length,value:m.custom??"",onChange:k=>s(w,{custom:k.target.value,...u.multiSelect||!k.target.value?{}:{selected:[]}})})))}),je(Ct("\u63D0\u4EA4\u56DE\u7B54",n||!x)))}function un({item:e,name:t,run:n,pending:r}){let a=dt(e.options),i=/question|elicit|ask|input/i.test(e.type),s=d=>n({action:"interaction.respond",interactionId:e.id,decision:d});return(0,A.createElement)("article",{className:"gb-interaction"},je((0,A.createElement)("strong",null,i?"Agent \u63D0\u95EE":"\u5DE5\u5177\u5BA1\u6279"),(0,A.createElement)("small",null,t)),!i&&(0,A.createElement)("div",{className:"gb-text"},Se(e.text)),(e.details??e.detail)&&(0,A.createElement)("pre",null,Se(e.details??e.detail)),e.error&&(0,A.createElement)("div",{role:"alert",className:"gb-error"},Se(e.error)),Ft(e)?i?(0,A.createElement)(er,{item:e,run:n,pending:r}):je(...a.map(d=>Oe(d.label,()=>s(d.value),{key:d.value,disabled:r})),!a.length&&Oe("\u62D2\u7EDD",()=>s("deny"),{disabled:r})):ln(e.status))}var tr=new Set(["waiting","blocked","assigned","working","awaiting-report","reported","failed"]);function nr({task:e,bots:t,run:n,pending:r}){let[a,i]=(0,A.useState)(null),[s,d]=(0,A.useState)(""),[x,y]=(0,A.useState)(""),u=t.filter(f=>f.id!==e.ownerId),l=f=>{i({kind:f,guard:Bt(e),evidenceRevision:e.evidenceRevision}),d(""),y("")},w=a&&(a.guard.expectedRevision!==e.revision||a.guard.expectedOwnerId!==e.ownerId||a.evidenceRevision!==e.evidenceRevision),m=async f=>{if(f.preventDefault(),!a||w||r)return;let{kind:k,guard:I}=a,B={action:`task.${k}`,...I};k==="transfer"&&(B.ownerId=x),(k==="report"||k==="review")&&(B.evidence=s.trim(),B.expectedEvidenceRevision=a.evidenceRevision,k==="review"&&(B.approve=f.nativeEvent.submitter?.value==="approve")),await n(B,()=>i(S=>S===a?null:S))},p=["assigned","working","awaiting-report","reported"].includes(e.status);return(0,A.createElement)("div",{className:"gb-stack"},je(p&&Oe(e.status==="reported"?"\u8865\u5145\u8BC1\u636E":"\u62A5\u544A\u4EFB\u52A1\u7ED3\u679C",()=>l("report"),{disabled:r}),e.status==="reported"&&Oe("\u9A8C\u6536\u4EFB\u52A1",()=>l("review"),{disabled:r}),tr.has(e.status)&&u.length>0&&Oe("\u79FB\u4EA4\u4EFB\u52A1",()=>l("transfer"),{disabled:r}),e.status==="failed"&&Oe("\u91CD\u8BD5\u4EFB\u52A1",()=>l("retry"),{disabled:r})),a&&(0,A.createElement)("form",{className:"gb-form",onSubmit:m},w&&(0,A.createElement)("small",{role:"status"},"\u8D1F\u8D23\u4EBA\u3001\u72B6\u6001\u6216\u8BC1\u636E\u5DF2\u7ECF\u66F4\u65B0\uFF0C\u8BF7\u91CD\u65B0\u9009\u62E9\u4EFB\u52A1\u64CD\u4F5C\u3002"),a.kind==="transfer"&&$e("\u65B0\u8D1F\u8D23\u4EBA",(0,A.createElement)("select",{name:"transferOwner",required:!0,value:x,onChange:f=>y(f.target.value)},kt("","\u8BF7\u9009\u62E9 Bot"),...u.map(f=>kt(f.id,f.name)))),["report","review"].includes(a.kind)&&$e("\u8BC1\u636E\u6216\u9A8C\u6536\u610F\u89C1",dn("evidence",{value:s,onChange:f=>d(f.target.value)})),je(a.kind==="review"?["approve","reject"].map(f=>(0,A.createElement)("button",{type:"submit",key:f,value:f,disabled:r||w},f==="approve"?"\u9A8C\u6536\u901A\u8FC7":"\u9000\u56DE\u4FEE\u6539")):Ct({transfer:"\u786E\u8BA4\u79FB\u4EA4",retry:"\u786E\u8BA4\u91CD\u8BD5",report:"\u63D0\u4EA4\u7ED3\u679C"}[a.kind],r||w),Oe("\u53D6\u6D88\u64CD\u4F5C",()=>i(null)))))}function sn({label:e,value:t}){let{full:n,summary:r,expandable:a}=Ht(t);return n?a?(0,A.createElement)("details",{className:"gb-evidence"},(0,A.createElement)("summary",{title:`\u5C55\u5F00${e}`},(0,A.createElement)("small",null,e)," ",r),(0,A.createElement)("pre",null,n)):(0,A.createElement)("p",{className:"gb-evidence"},(0,A.createElement)("small",null,e)," ",n):null}function fa({workspace:e,bots:t,tasks:n,run:r,pending:a,readOnly:i,focusTask:s,openBot:d}){let x=s?.taskId,y=!!(x&&n.some(m=>m.id===x));(0,A.useEffect)(()=>{y&&document.getElementById("gb-task-"+x)?.focus()},[s,y,x]);let u=new Map;for(let m of n)u.set(m.status,(u.get(m.status)??0)+1);let l=n.filter(m=>m.status!=="skipped"),w=[...u].map(([m,p])=>`${ut(m)} ${p}`).join(" \xB7 ");return(0,A.createElement)("section",{className:"gb-stack"},w&&(0,A.createElement)("small",null,w),(0,A.createElement)("details",{className:"gb-section"},(0,A.createElement)("summary",null,"\u5206\u914D\u4EFB\u52A1"),(0,A.createElement)("form",{className:"gb-form",onSubmit:Qn(r,m=>({action:"task.create",teamId:e.id,title:xt(m,"title"),ownerId:xt(m,"ownerId"),criteria:xt(m,"criteria"),dependsOn:m.getAll("dependsOn")}))},$e("\u4EFB\u52A1\u540D\u79F0",cn("title")),$e("\u8D1F\u8D23\u4EBA",(0,A.createElement)("select",{name:"ownerId",required:!0},t.map(m=>kt(m.id,m.name)))),$e("\u9A8C\u6536\u6761\u4EF6",dn("criteria")),l.length>0&&(0,A.createElement)("div",{className:"gb-checks"},(0,A.createElement)("span",null,"\u4F9D\u8D56\u4EFB\u52A1"),...l.map(m=>(0,A.createElement)("label",{key:m.id},(0,A.createElement)("input",{name:"dependsOn",type:"checkbox",value:m.id}),m.workflowNodeId?m.title+" \xB7 "+m.runId.slice(0,8):m.title))),je(Ct("\u521B\u5EFA\u4EFB\u52A1",a||i||!t.length)))),!n.length&&Zn("\u5C1A\u672A\u5206\u914D\u4EFB\u52A1\u3002"),n.map(m=>{let p=t.find(f=>f.id===m.ownerId);return(0,A.createElement)("article",{className:"gb-card",key:m.id,id:"gb-task-"+m.id,tabIndex:-1},je((0,A.createElement)("h3",null,m.title),ln(m.status)),(0,A.createElement)("small",null,"\u8D1F\u8D23\u4EBA \xB7 ",p?Oe(p.name,()=>d(p),{title:"\u6253\u5F00\u8D1F\u8D23 Bot \u7684\u5F53\u524D\u4F1A\u8BDD"}):"Bot \u5DF2\u4E0D\u53EF\u8BBF\u95EE",m.workflowNodeId&&" \xB7 \u5DE5\u4F5C\u6D41\u8FD0\u884C "+m.runId.slice(0,8)),(0,A.createElement)("p",{className:"gb-text"},`\u9A8C\u6536\u6761\u4EF6 \xB7 ${Se(m.criteria)||"\u2014"}`),m.dependsOn?.length>0&&(0,A.createElement)("p",null,`\u4F9D\u8D56 \xB7 ${m.dependsOn.map(f=>n.find(k=>k.id===f)?.title??f).join("\u3001")}`),m.evidence&&(0,A.createElement)(sn,{label:"\u8BC1\u636E",value:m.evidence}),m.review&&Se(m.review).trim()!==Se(m.evidence).trim()&&(0,A.createElement)(sn,{label:"\u9A8C\u6536\u610F\u89C1",value:m.review}),m.failure&&(0,A.createElement)("p",{className:"gb-text"},`\u5931\u8D25 \xB7 ${[m.failure.kind,m.failure.reason&&Ue(m.failure.reason)].filter(Boolean).join(" \xB7 ")||Se(m.failure)}`),m.blockedBy?.length>0&&(0,A.createElement)("p",null,`\u963B\u585E \xB7 ${[m.blockedBy].flat().map(f=>n.find(k=>k.id===f)?.title??f).join("\u3001")}`),m.pendingOwnerId&&(0,A.createElement)("p",null,`\u7B49\u5F85\u79FB\u4EA4 \xB7 ${t.find(f=>f.id===m.pendingOwnerId)?.name??m.pendingOwnerId}`),!i&&(0,A.createElement)(nr,{task:m,bots:t,run:r,pending:a}))}))}var J=Ne(Te(),1);function mn({client:e,rooms:t}){let[n,r]=(0,J.useState)(""),[a,i]=(0,J.useState)(null),[s,d]=(0,J.useState)(""),[x,y]=(0,J.useState)(""),[u,l]=(0,J.useState)(!1),[w,m]=(0,J.useState)([]),p=(S,M)=>e.dispatch({action:"team-workspace.template"+S,...M}),f=async S=>{l(!0),d(""),y("");try{await S()}catch(M){y(M.message)}finally{l(!1)}};async function k(){let S=await p("Export",{roomId:n}),M=URL.createObjectURL(new Blob([JSON.stringify(S,null,2)],{type:"application/json"})),V=document.createElement("a");V.href=M,V.download="godbot-team.json",V.click(),setTimeout(()=>URL.revokeObjectURL(M),1e3)}async function I(S){if(i(null),!S)return;if(S.size>4e6)throw new Error("\u6A21\u677F\u6587\u4EF6\u8D85\u8FC7 4 MB\u3002");let M=await p("Preview",{template:await S.text()});i({data:M,id:crypto.randomUUID()})}async function B(){let S=await p("Import",{template:a.data,requestId:a.id});d(["\u5DF2\u521B\u5EFA "+Object.keys(S.mapping).length+" \u4E2A Bot \u6216\u7FA4\u7EC4",S.workflows?.length&&"\u5DF2\u4FDD\u5B58 "+S.workflows.length+" \u4E2A\u5DE5\u4F5C\u6D41",S.plans.length&&"\u5BFC\u5165\u7684\u8BA1\u5212\u5DF2\u6682\u505C"].filter(Boolean).join("\u3002")+"\u3002"),i(null),m(await p("Plans"))}return(0,J.createElement)("details",{className:"gb-inbox-section",onToggle:S=>{S.currentTarget.open&&f(async()=>m(await p("Plans")))}},(0,J.createElement)("summary",null,"\u56E2\u961F\u6A21\u677F"),(0,J.createElement)("div",{className:"gb-inbox-section-body"},(0,J.createElement)("div",{className:"gb-modal-actions gb-template-export"},(0,J.createElement)("label",{className:"gb-field"},(0,J.createElement)("span",null,"\u5BFC\u51FA\u8303\u56F4"),(0,J.createElement)("select",{value:n,onChange:S=>r(S.target.value)},(0,J.createElement)("option",{value:""},"\u6240\u6709\u516C\u5F00\u6210\u5458\u548C\u7FA4"),t.map(S=>(0,J.createElement)("option",{key:S.id,value:S.id},S.name)))),(0,J.createElement)("button",{type:"button",disabled:u,onClick:()=>f(k)},"\u5BFC\u51FA\u6A21\u677F")),(0,J.createElement)("label",{className:"gb-field"},(0,J.createElement)("span",null,"\u5BFC\u5165\u56E2\u961F\u6A21\u677F"),(0,J.createElement)("input",{type:"file",accept:".json",disabled:u,onChange:S=>{let M=S.target.files[0];S.target.value="",f(()=>I(M))}})),a&&(0,J.createElement)("section",{className:"gb-template-preview","aria-label":"\u56E2\u961F\u6A21\u677F\u9884\u89C8"},(0,J.createElement)("p",null,"\u65B0\u6210\u5458 \xB7 "+a.data.bots.map(S=>S.name).join("\u3001")),(0,J.createElement)("p",null,"\u7FA4\u7EC4 \xB7 "+(a.data.rooms.map(S=>S.name).join("\u3001")||"\u65E0")),a.data.bots.filter(S=>S.skills.length).map(S=>(0,J.createElement)("p",{key:S.ref},S.name+" \u7684\u6280\u80FD\u6E05\u5355 \xB7 "+S.skills.join("\u3001"))),a.data.plans.map((S,M)=>(0,J.createElement)("p",{key:M},"\u6682\u505C\u8BA1\u5212 \xB7 "+S.title)),a.data.workflows?.map((S,M)=>(0,J.createElement)("p",{key:"flow-"+M},"\u5DE5\u4F5C\u6D41 \xB7 "+S.name+"\uFF08"+S.nodes.length+" \u4E2A\u8282\u70B9\uFF09")),(0,J.createElement)("button",{type:"button",className:"gb-modal-primary",disabled:u,onClick:()=>f(B)},"\u786E\u8BA4\u5BFC\u5165\u6A21\u677F")),w.map(S=>(0,J.createElement)("div",{key:S.id,className:"gb-modal-actions gb-template-plan"},(0,J.createElement)("span",null,S.title+" \xB7 "+({paused:"\u5DF2\u6682\u505C",enabling:"\u5F85\u6838\u5BF9",enabled:"\u5DF2\u542F\u7528"}[S.status]??S.status)),S.status==="paused"&&(0,J.createElement)("button",{type:"button",disabled:u,onClick:()=>f(async()=>{await p("Enable",{id:S.id}),m(await p("Plans"))})},"\u542F\u7528\u8BA1\u5212"))),s&&(0,J.createElement)("p",{className:"gb-modal-note",role:"status"},s),x&&(0,J.createElement)("p",{className:"gb-modal-note",role:"alert"},x)))}var Nt="\u5DE5\u4F5C\u53F0\u6536\u4EF6\u7BB1";function rr({client:e,close:t,onWork:n}){let r=(0,Y.useRef)(!1),a=(0,Y.useRef)(0),[i,s]=(0,Y.useState)(null),[d,x]=(0,Y.useState)(""),[y,u]=(0,Y.useState)(""),[l,w]=(0,Y.useState)(!1),m=(0,Y.useCallback)(async()=>{let f=++a.current;try{let k=await e.dispatch({action:"team-workspace.inbox"});r.current&&a.current===f&&(s(k),u(""))}catch(k){r.current&&a.current===f&&u(k.message)}},[e]);(0,Y.useEffect)(()=>{r.current=!0;let f=!1,k;async function I(){await m(),f||(k=setTimeout(I,2200))}return I(),()=>{f=!0,r.current=!1,clearTimeout(k)}},[m]);async function p(f){if(!l){w(!0),x("");try{await e.dispatch(f)}catch(k){r.current&&x(k.message)}await m(),r.current&&w(!1)}}return(0,Y.createElement)(Ie,{title:Nt,close:t},(d||y)&&(0,Y.createElement)("p",{className:"gb-modal-note",role:"alert"},d||y),!i&&!y&&(0,Y.createElement)("p",{className:"gb-modal-note",role:"status"},"\u6B63\u5728\u8BFB\u53D6\u2026"),n&&(0,Y.createElement)("button",{type:"button",className:"bt-soft",onClick:n},"\u67E5\u770B\u9700\u8981\u6211\u5904\u7406\u7684\u5DE5\u4F5C\u9879"),i?.rows.length===0&&(0,Y.createElement)("p",{className:"gb-modal-note"},(0,Y.createElement)(ie,{name:"task",size:17}),"\u5F53\u524D\u6CA1\u6709\u5F85\u5904\u7406\u7684\u5BA1\u6279\u6216\u63D0\u95EE\u3002"),i?.rows.map(f=>(0,Y.createElement)(un,{key:f.source+"/"+f.id,item:f,name:[f.team,f.label].filter(Boolean).join(" \xB7 "),pending:l,run:k=>p({action:"team-workspace.answer",source:f.source,sessionId:f.sessionId,id:f.id,decision:k.decision,answer:k.answer})})),i&&(0,Y.createElement)(mn,{client:e,rooms:i.rooms}),i?.rooms.length>0&&(0,Y.createElement)("details",{className:"gb-inbox-section"},(0,Y.createElement)("summary",null,"\u7FA4\u804A\u81EA\u52A8\u5206\u6D3E"),(0,Y.createElement)("div",{className:"gb-inbox-section-body"},(0,Y.createElement)("p",{className:"gb-muted"},"\u4F7F\u7528\u56E2\u961F\u7684 DSH \u6A21\u578B\u4E3A\u666E\u901A\u6D88\u606F\u9009\u62E9\u4E00\u540D\u6210\u5458\u3002\u70B9\u540D\u4F18\u5148\uFF0C\u5224\u65AD\u4E0D\u660E\u786E\u65F6\u4EA4\u7ED9\u7BA1\u7406\u5458\u3002"),i.rooms.map(f=>(0,Y.createElement)("label",{key:f.id,className:"gb-inbox-routing"},(0,Y.createElement)("input",{type:"checkbox",checked:f.enabled,disabled:l,onChange:k=>p({action:"team-workspace.routing",roomId:f.id,enabled:k.target.checked})}),f.name)))))}function Ca({client:e,onWork:t,onOpen:n,disabledReason:r}){let[a,i]=(0,Y.useState)(!1);return(0,Y.createElement)(Y.Fragment,null,(0,Y.createElement)("button",{type:"button",className:"gb-workspace-action",title:r??Nt,"aria-label":Nt,disabled:!!r,"aria-description":r,"aria-haspopup":"dialog",onClick:n??(()=>i(!0))},(0,Y.createElement)(ie,{name:"inbox",size:17})),a&&(0,Y.createElement)(rr,{client:e,close:()=>i(!1),onWork:t&&(()=>{i(!1),t()})}))}var pn="godbot:location",it=We+"/remote",Tt=/^d-[A-Za-z0-9_-]{22}$/,gn=new Set(["workbenches","desktop","cluster","remote-session","inbox","transfer"]),ar=new Set(["inbox","transfer"]),bn=new Set(["workers","dispatch","jobs"]);function Ia(e){let t=new URL(e),n=t.hash||We,r=n===it||n.startsWith(it+"/"),[a,...i]=r?n.slice(it.length+1).split("/"):[],s=t.searchParams.get("panel"),d=t.searchParams.get("cluster"),x=t.searchParams.get("clusterCard"),y=t.searchParams.get("device");return{isRemote:r,peerId:Tt.test(a??"")?a:"",hash:r?We+(i.length?"/"+i.join("/"):""):n,panel:gn.has(s)&&(r?!ar.has(s):s!=="remote-session")?s:"",cluster:s==="cluster"&&bn.has(d)?d:"workers",clusterCard:s==="cluster"&&!r&&/^GB-[1-9]\d*$/.test(x??"")?x:"",device:s==="desktop"&&(y==="local"||Tt.test(y??""))?y:""}}function Sa(e,t=We){return it+"/"+e+t.slice(We.length)}function Ea(e,t){let n=Lt(e);return t?`${n}?${new URLSearchParams({conversation:t})}`:n}function Ra(e){let{chat:t}=Mt(e);if(!t||t.partId)return t;let n=e.indexOf("?"),r=n<0?null:new URLSearchParams(e.slice(n+1)).get("conversation");return r?{...t,conversationId:r}:t}function or(e,t){return e?.conversations?.find(n=>n.head===t||n.parts?.includes(t))}function Pa(e,t,n){if(!e)return null;let r=e.sessionId||e.id,a=n?.partId,i=n?.conversationId,s=i?e.conversations?.find(y=>y.id===i):or(e,a||r);if(i&&!s||a&&a!==r&&!s&&!t)return null;let d=a||s?.head||r,x=d!==r&&!(s?.background&&s.head===d);return{sessionId:d,activePartId:r,isArchivedPart:x,conversationId:s?.id,threadHead:s?.head===d?d:void 0}}function fn(e){return e.pathname+e.search+e.hash}function ir(e,{hash:t,panel:n,cluster:r,clusterCard:a,device:i}){let s=new URL(e);return t!==void 0&&(s.hash=t),n!==void 0&&(gn.has(n)?s.searchParams.set("panel",n):s.searchParams.delete("panel"),n!=="cluster"&&(s.searchParams.delete("cluster"),s.searchParams.delete("clusterCard")),n!=="desktop"&&s.searchParams.delete("device")),r!==void 0&&(bn.has(r)?s.searchParams.set("cluster",r):s.searchParams.delete("cluster")),a!==void 0&&(/^GB-[1-9]\d*$/.test(a)?s.searchParams.set("clusterCard",a):s.searchParams.delete("clusterCard")),i!==void 0&&(i==="local"||Tt.test(i)?s.searchParams.set("device",i):s.searchParams.delete("device")),fn(s)}function Da(){return window.location.href}function Aa(e){let t=["hashchange","popstate",pn];for(let n of t)window.addEventListener(n,e);return()=>{for(let n of t)window.removeEventListener(n,e)}}function Oa(e,{replace:t=!1,backToPanelParent:n=!1}={},r=window){let a=fn(new URL(r.location.href)),i=ir(r.location.href,e);if(a===i)return;let s={...r.history.state};if(n&&s.godbotPanelEntry?.from===i&&s.godbotPanelEntry?.to===a){r.history.back();return}e.localHash!==void 0&&(s.godbotLocalHash=e.localHash),e.panel&&!t?s.godbotPanelEntry={from:a,to:i}:!t||e.panel!==void 0?delete s.godbotPanelEntry:s.godbotPanelEntry?.to===a&&(s.godbotPanelEntry={...s.godbotPanelEntry,to:i}),r.history[t?"replaceState":"pushState"](s,"",i),r.dispatchEvent(new Event(pn))}export{sr as a,ut as b,lr as c,cr as d,mt as e,yn as f,pr as g,gr as h,Ln as i,Rr as j,$t as k,Kt as l,Vt as m,qn as n,Un as o,Gn as p,$n as q,Xn as r,ua as s,Oe as t,$e as u,kt as v,ln as w,je as x,Zn as y,ba as z,fa as A,rr as B,Ca as C,Ia as D,Sa as E,Ea as F,Ra as G,or as H,Pa as I,ir as J,Da as K,Aa as L,Oa as M};
