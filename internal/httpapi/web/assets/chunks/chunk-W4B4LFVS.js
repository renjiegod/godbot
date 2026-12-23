import{a as Ae,e as Mt,f as jt}from"./chunk-Q7ESSNCL.js";import{a as l}from"./chunk-5I6F2KXE.js";import{c as Xe,e as at}from"./chunk-427WZTVZ.js";import{E as Bt,j as $e}from"./chunk-24UVDPSJ.js";import{a as Dt}from"./chunk-XJW6VQIX.js";import{f as Et,g as At}from"./chunk-2NM4GKRC.js";import{Q as Ot,ea as G,fa as Re,la as Lt,s as zt}from"./chunk-FNK2CK57.js";import{a as Ie,d as h,e as Ge,g as ut}from"./chunk-MS2GWJUU.js";import{b as Se}from"./chunk-6DHFEWGX.js";var ua={dsh:"dsh",codex:"Codex",claude:"Claude Code",antigravity:"Antigravity",opencode:"OpenCode"};function Pe(e){return e==null?"":typeof e=="string"?e:Array.isArray(e)?e.map(Pe).filter(Boolean).join(`
`):JSON.stringify(e,null,2)}function bt(e){return Array.isArray(e)?e.map(n=>{if(typeof n=="string")return{value:n,label:n};let t=n.optionId??n.id??n.value??n.key??n.label;return{value:t,label:n.name??n.label??n.title??String(t)}}).filter(n=>n.value!=null):[]}var yn={queued:"\u5DF2\u6392\u961F",pending:"\u5F85\u5904\u7406",dispatching:"\u6295\u9012\u4E2D",sent:"\u5DF2\u53D1\u9001",accepted:"\u5DF2\u63A5\u6536",delivered:"\u5DF2\u6295\u9012",starting:"\u542F\u52A8\u4E2D",preparing:"\u51C6\u5907\u5DE5\u4F5C\u76EE\u5F55","workspace-error":"\u5DE5\u4F5C\u76EE\u5F55\u51C6\u5907\u5931\u8D25",running:"\u8FD0\u884C\u4E2D",idle:"\u7A7A\u95F2",stopping:"\u6B63\u5728\u505C\u6B62",stopped:"\u5DF2\u505C\u6B62",interrupted:"\u5DF2\u6253\u65AD",cancelled:"\u5DF2\u53D6\u6D88",canceled:"\u5DF2\u53D6\u6D88",failed:"\u5931\u8D25",error:"\u51FA\u9519",completed:"\u5DF2\u5B8C\u6210",skipped:"\u5DF2\u8DF3\u8FC7",done:"\u5DF2\u5B8C\u6210",succeeded:"\u5DF2\u5B8C\u6210",blocked:"\u5DF2\u963B\u585E",disconnected:"\u5DF2\u65AD\u5F00",approved:"\u5DF2\u901A\u8FC7",rejected:"\u672A\u901A\u8FC7",unknown:"\u5F85\u6838\u5BF9",awaiting_review:"\u5F85\u9A8C\u6536",review:"\u5F85\u9A8C\u6536",assigned:"\u5DF2\u5206\u914D",submitted:"\u5F85\u9A8C\u6536",open:"\u5F85\u5904\u7406",waiting:"\u7B49\u5F85\u4E2D",answered:"\u5DF2\u56DE\u7B54",written:"\u5DF2\u5199\u5165",retained:"\u5DF2\u4FDD\u7559",withdrawn:"\u5DF2\u64A4\u56DE",reported:"\u5F85\u9A8C\u6536","awaiting-report":"\u7B49\u5F85\u6210\u5458\u62A5\u544A",transferring:"\u6B63\u5728\u79FB\u4EA4",settled:"\u672C\u8F6E\u5DF2\u7ED3\u675F","awaiting-stop":"\u7B49\u5F85\u505C\u6B62","awaiting-ack":"\u7B49\u5F85\u56DE\u6267",working:"\u6267\u884C\u4E2D",expired:"\u5DF2\u5931\u6548",connecting:"\u6B63\u5728\u8FDE\u63A5",answering:"\u63D0\u4EA4\u4E2D",writing:"\u5199\u5165\u4E2D",lost:"\u8FDE\u63A5\u4E22\u5931",closed:"\u5DF2\u5173\u95ED",resolved:"\u5DF2\u5904\u7406",requires_action:"\u7B49\u5F85\u5904\u7406"},mt=e=>yn[e]??e??"\u5F85\u5C31\u7EEA",Ft=e=>!e.status||["open","pending","waiting"].includes(e.status);function ba(e){async function n(t,a,...o){let i=await e.rpc.call("/api",`godbot/${t}`,{args:a},...o);if(!i.ok)throw new Error(`${i.error.code} \xB7 ${i.error.message}`);return i.value}return{machineHost:t=>t.action==="enable"||t.action==="disable"?n("machineHost",{request:t},AbortSignal.timeout(12e4)):n("machineHost",{request:t}),machine:(t,a)=>{let o=t.method==="desktop.requestControl"||t.method==="desktop.signal"&&t.params?.signal?.type==="offer";return n("machine",{request:t},a??(o?AbortSignal.timeout(12e4):void 0))},terminalStatus:t=>n("terminalStatus",{request:t}),terminalOpen:t=>n("terminalOpen",{request:t}),terminalRead:(t,a)=>n("terminalRead",{request:t},a),terminalWrite:t=>n("terminalWrite",{request:t}),terminalResize:t=>n("terminalResize",{request:t}),terminalClose:t=>n("terminalClose",{request:t}),snapshot:t=>n("snapshot",t??{}),dispatch:t=>n("dispatch",{request:t}),slashCommands:t=>n("slashCommands",{target:t}),claudeReportSession:t=>n("claudeReportSession",{target:t}),claudeStats:t=>n("claudeStats",{target:t}),runSlash:t=>n("dispatch",{request:{...t,action:"slash.run"}})}}function ma(e){let n=new Map;async function t(a){let o=JSON.stringify(a,(s,c)=>c&&typeof c=="object"&&!Array.isArray(c)?Object.fromEntries(Object.entries(c).sort(([y],[x])=>y.localeCompare(x))):c),i=await crypto.subtle.digest("SHA-256",new TextEncoder().encode(o));return"dsh.godbot.request.v1."+Array.from(new Uint8Array(i),s=>s.toString(16).padStart(2,"0")).join("")}return{async begin(a){let o=await t(a),i=n.get(o);try{i??=e?.getItem(o)}catch{}i??=crypto.randomUUID(),n.set(o,i);try{e?.setItem(o,i)}catch{}return{key:o,id:i}},complete({key:a,id:o}){n.get(a)===o&&n.delete(a);try{e?.getItem(a)===o&&e.removeItem(a)}catch{}}}}function Ht(e){return{taskId:e.id,expectedOwnerId:e.ownerId,expectedRevision:e.revision}}function qt(e,n=95){let t=Pe(e).trim(),a=t.replace(/\s+/gu," ");return{full:t,summary:a.length>n?a.slice(0,n).trimEnd()+"\u2026":a,expandable:a!==t||a.length>n}}var f=Se(Ie(),1);var xe=Se(Ie(),1);var kn=1600;function pt(e){return navigator.clipboard?.writeText?navigator.clipboard.writeText(e):new Promise((n,t)=>{let a=document.createElement("textarea");a.value=e,a.setAttribute("readonly",""),a.style.cssText="position:fixed;top:0;left:0;opacity:0;pointer-events:none",document.body.append(a),a.select();let o=document.execCommand?.("copy")===!0;a.remove(),o?n():t(new Error("copy failed"))})}function Nn({id:e,className:n}){let[t,a]=(0,xe.useState)(!1),o=(0,xe.useRef)(void 0);if((0,xe.useEffect)(()=>()=>clearTimeout(o.current),[]),typeof e!="string"||e==="")return null;let i=c=>{c.stopPropagation(),pt(e).then(()=>{a(!0),clearTimeout(o.current),o.current=setTimeout(()=>a(!1),kn)},()=>{})},s=t?h("Session ID copied"):h("Copy session ID");return(0,xe.createElement)("button",{type:"button",className:n?`bt-copy-id ${n}`:"bt-copy-id","data-copied":t||void 0,"aria-label":s,title:`${s}
${e}`,onClick:i},t?(0,xe.createElement)(zt,{key:"done"}):(0,xe.createElement)(Ot,{key:"copy"}))}function ha({id:e,className:n}){return typeof e!="string"||e===""?null:(0,xe.createElement)("div",{className:n?`bt-sid ${n}`:"bt-sid"},(0,xe.createElement)("span",{className:"bt-sid-label"},"ID"),(0,xe.createElement)("code",{className:"bt-sid-value",title:e},e),(0,xe.createElement)(Nn,{id:e}))}var va=`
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
`;var le=Se(Ie(),1);function Cn(e){let n=new Promise((t,a)=>{let o=document.createElement("canvas");o.width=e.naturalWidth,o.height=e.naturalHeight,o.getContext("2d").drawImage(e,0,0),o.toBlob(i=>i?t(i):a(new Error("Image encoding failed")),"image/png")});return navigator.clipboard.write([new ClipboardItem({"image/png":n})])}async function Tn(e,n){if(!window.showSaveFilePicker){let o=document.createElement("a");o.href=e,o.download=n,o.click();return}let t=await window.showSaveFilePicker({suggestedName:n}),a=await fetch(e,{credentials:"same-origin",cache:"no-store"});if(!a.ok||!a.body)throw new Error("Image download failed");await a.body.pipeTo(await t.createWritable())}function Wt({src:e,downloadUrl:n,name:t,onError:a,onLoad:o}){let i=(0,le.useRef)(null),s=(0,le.useRef)(null),[c,y]=(0,le.useState)(!1),[x,b]=(0,le.useState)(null),[u,v]=(0,le.useState)(""),[m,g]=(0,le.useState)(""),p=(0,le.useRef)();(0,le.useEffect)(()=>()=>clearTimeout(p.current),[]);let k=u==="Could not copy the image. Right-click again to use the browser menu.";(0,le.useLayoutEffect)(()=>{let P=s.current;if(!P)return;P.showPopover();let E=P.getBoundingClientRect();return P.style.left=Math.max(0,Math.min(x.x,window.innerWidth-E.width))+"px",P.style.top=Math.max(0,Math.min(x.y,window.innerHeight-E.height))+"px",P.querySelector("button").focus({preventScroll:!0}),()=>P.hidePopover()},[x]);function S(){i.current?.naturalWidth&&(b(null),y(!0))}function B(){b(null),y(!1)}function I(P){if(!i.current?.naturalWidth||k||!window.ClipboardItem||!navigator.clipboard?.write||!HTMLElement.prototype.showPopover)return;P.preventDefault();let E=P.currentTarget,_=E.getBoundingClientRect(),ee=P.type==="keydown"||!P.clientX&&!P.clientY;b({target:E,x:ee?_.left:P.clientX,y:ee?_.bottom:P.clientY})}function L(){b(null),x?.target.focus({preventScroll:!0})}function J(P){(P.key==="ContextMenu"||P.shiftKey&&P.key==="F10")&&I(P)}async function se(){L(),clearTimeout(p.current),g("Copying image\u2026");try{await Cn(i.current),v(""),g("Image copied"),p.current=setTimeout(()=>g(""),2e3)}catch{g(""),v("Could not copy the image. Right-click again to use the browser menu.")}}async function ce(){L();try{await Tn(n,t),v("")}catch(P){P.name!=="AbortError"&&v("Could not save this file")}}let H=(0,le.createElement)(le.Fragment,null,x&&(0,le.createElement)("div",{ref:s,className:"gb-transfer-image-menu",popover:"auto",role:"menu","aria-label":h("{name} actions",{name:t}),onToggle:P=>{P.newState==="closed"&&b(null)},onBlur:P=>{P.relatedTarget&&!P.currentTarget.contains(P.relatedTarget)&&b(null)},onKeyDown:P=>{P.key==="Escape"?(P.preventDefault(),P.stopPropagation(),L()):Bt(s.current,P,x.target)}},(0,le.createElement)("button",{type:"button",role:"menuitem",onClick:se},h("Copy image")),(0,le.createElement)("button",{type:"button",role:"menuitem",onClick:ce},h("Save image as\u2026"))),m&&(0,le.createElement)("small",{className:"gb-transfer-muted",role:"status"},h(m)),u&&(0,le.createElement)("small",{className:"gb-modal-note",role:"alert"},h(u)));return(0,le.createElement)(le.Fragment,null,(0,le.createElement)("button",{type:"button",className:"gb-transfer-image-trigger","aria-label":h("Enlarge {name}",{name:t}),"aria-haspopup":"dialog",title:h("Double-click to enlarge"),onClick:P=>{P.detail===0&&S()},onDoubleClick:S,onContextMenu:I,onKeyDown:J},(0,le.createElement)("img",{ref:i,className:"gb-transfer-image",src:e,alt:t,loading:"lazy",decoding:"async",draggable:!1,onError:a,onLoad:o})),c?(0,le.createElement)(Re,{title:t,close:B,closeLabel:h("Close"),dismissOnBackdrop:!0},(0,le.createElement)("img",{className:"gb-transfer-image-full",src:e,alt:t,tabIndex:0,"aria-haspopup":"menu",onContextMenu:I,onKeyDown:J,onError:a}),H):H)}var Ut=`.gb-transfer-content .gb-transfer-image-trigger {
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
`;var _t=`.gb-transfer-sign-in {
  display: grid;
  justify-items: center;
  gap: 14px;
  padding: 16px 0;
  text-align: center;
  text-wrap: balance;
  color: var(--bt-ink-2);
}
.gb-transfer-sign-in > svg { color: var(--bt-accent); }
.gb-transfer-sign-in button { min-width: 7rem; min-height: 38px; }

.gb-modal:has(.gb-transfer-panel) {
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
`;var ft="/api/godbot/transfers",Ze=1<<20,ht=4500;function vt(e){return"/items/"+encodeURIComponent(e)}function rt(e){return"/uploads/"+encodeURIComponent(e)}async function Ee(e,{method:n="GET",data:t,body:a,signal:o}={}){let i=await fetch(ft+e,{method:n,credentials:"same-origin",cache:"no-store",signal:o,headers:t===void 0?a===void 0?void 0:{"content-type":"application/octet-stream"}:{"content-type":"application/json"},body:t===void 0?a:JSON.stringify(t)}),s=await i.json().catch(()=>null);if(!i.ok){let c;i.status===401?c=h("Sign in to your Godbot account to use file transfer."):i.status===404&&e==="/state"?c=h("This relay does not support file transfer yet."):c=typeof s?.error=="string"?Ge(s.error):h("Could not reach file transfer.");let y=new Error(c);throw y.status=i.status,y.signedOut=i.status===403&&s?.error==="Sign in to your Godbot account to use File Transfer.",y}return s}function ot(e,n){if(n===e.deviceId)return h("This device");let a=e.devices.find(o=>o.deviceId===n)?.name;return a?e.devices.some(o=>o.deviceId!==n&&o.name===a)?a+" \xB7 "+n.slice(-6):a:h("Device {id}",{id:n?.slice(-6)??""})}function wt(e){let n=e,t=["B","KiB","MiB","GiB","TiB","PiB"],a=0;for(;n>=1024&&a<t.length-1;)n/=1024,a++;return new Intl.NumberFormat(ut(),{maximumFractionDigits:a?1:0}).format(n)+" "+t[a]}function gt(e){let n=new Date(e);return Number.isFinite(n.getTime())?new Intl.DateTimeFormat(ut(),{dateStyle:"medium",timeStyle:"short"}).format(n):""}function Ne(e,n,t={}){return(0,f.createElement)("button",{type:"button",onClick:n,...t},e)}function Oe(e,n=!1){return(0,f.createElement)("p",{className:"gb-modal-note",role:n?"alert":"status"},e)}function Rn({value:e}){let[n,t]=(0,f.useState)(""),a=(0,f.useRef)();(0,f.useEffect)(()=>()=>clearTimeout(a.current),[]);async function o(){let i="Copied";try{await pt(e)}catch{i="Copy failed. Select the text to copy it."}t(i),clearTimeout(a.current),a.current=setTimeout(()=>t(""),1800)}return(0,f.createElement)(f.Fragment,null,Ne(h(n==="Copied"?"Copied":"Copy"),o),(0,f.createElement)("span",{className:"gb-transfer-visually-hidden",role:"status"},n?h(n):""))}function Pn({state:e,busy:n,save:t}){let[a,o]=(0,f.useState)(null),i=a===null?e.retentionDays:Number(a),s=Number.isSafeInteger(i)&&i>0;return(0,f.createElement)("details",{className:"gb-transfer-settings"},(0,f.createElement)("summary",{title:h("Transfer settings"),"aria-label":h("Transfer settings")},(0,f.createElement)(G,{name:"sliders",size:18})),(0,f.createElement)("div",{className:"gb-transfer-settings-body"},(0,f.createElement)("form",{className:"gb-transfer-inline-form gb-transfer-retention",onSubmit:async c=>{c.preventDefault(),s&&await t(i)&&o(null)}},(0,f.createElement)("label",null,h("Retention (days)"),(0,f.createElement)("input",{type:"number",min:1,step:1,value:a??e.retentionDays,onChange:c=>o(c.target.value)})),(0,f.createElement)("button",{type:"submit",disabled:n||!s||i===e.retentionDays},h("Save"))),(0,f.createElement)("p",{className:"gb-transfer-muted"},h("The retention period starts when an upload completes. Changes apply to uploads completed after you save."))))}function En({state:e,devices:n,choice:t,setChoice:a,busy:o}){return(0,f.createElement)("label",{className:"gb-transfer-targets"},h("Send to"),(0,f.createElement)("select",{value:t,disabled:o,onChange:i=>a(i.target.value)},(0,f.createElement)("option",{value:""},h("All devices")),t&&!n.some(i=>i.deviceId===t)&&(0,f.createElement)("option",{value:t,disabled:!0},h("Selected device is unavailable")),n.map(i=>{let s=ot(e,i.deviceId);return(0,f.createElement)("option",{key:i.deviceId,value:i.deviceId,disabled:!i.trusted},i.trusted?s:h("{name} \xB7 Unavailable",{name:s}))})))}function An({item:e,state:n}){if(!e.targets.length)return null;let t=e.targets.filter(a=>e.receivedBy?.[a]).length;return(0,f.createElement)("details",{className:"gb-transfer-receipts"},(0,f.createElement)("summary",null,h("Received by {count}/{total}",{count:t,total:e.targets.length})),(0,f.createElement)("ul",null,e.targets.map(a=>(0,f.createElement)("li",{key:a},(0,f.createElement)("span",null,ot(n,a)),(0,f.createElement)("small",null,e.receivedBy?.[a]?h("Received"):h("Awaiting receipt"))))))}function Dn({item:e,state:n,allDevices:t,onReceive:a,busy:o,showTime:i,onImageLoad:s}){let[c,y]=(0,f.useState)(!1),x=e.expiresAt>0&&e.expiresAt<=Date.now(),b=e.localStatus==="received",u=e.localStatus==="receiving",v=e.senderId===n.deviceId,m=ot(n,e.senderId),g=e.targets.length>0&&e.targets.every(I=>e.receivedBy?.[I]),p=ft+vt(e.id)+"/download",k=e.name||h("File"),S=b&&e.previewable&&!c,B=e.kind==="text"&&typeof e.text=="string";return(0,f.createElement)("li",{className:"gb-transfer-item","data-own":v||void 0},i&&(0,f.createElement)("time",{className:"gb-transfer-time",dateTime:new Date(e.committedAt).toISOString()},gt(e.committedAt)),(0,f.createElement)("div",{className:"gb-transfer-message"},(0,f.createElement)("span",{className:"gb-transfer-avatar",title:m,"aria-label":m},v?(0,f.createElement)(G,{name:"monitor",size:18}):Array.from(m)[0]),(0,f.createElement)("div",{className:"gb-transfer-content"},!v&&(0,f.createElement)("small",{className:"gb-transfer-sender"},m),B&&(0,f.createElement)("p",{className:"gb-transfer-text",dir:"auto"},e.text),e.kind==="text"&&u&&(0,f.createElement)("span",{className:"gb-transfer-muted",role:"status"},h("Receiving\u2026")),e.kind==="file"&&(S?(0,f.createElement)(Wt,{src:ft+vt(e.id)+"/preview",downloadUrl:p,name:k,onLoad:s,onError:()=>y(!0)}):(0,f.createElement)("div",{className:"gb-transfer-file"},(0,f.createElement)("span",{className:"gb-transfer-file-icon"},(0,f.createElement)(G,{name:"folder",size:22})),(0,f.createElement)("div",null,(0,f.createElement)("strong",{dir:"auto"},k),(0,f.createElement)("small",null,wt(e.size))),b?(0,f.createElement)("a",{className:"gb-transfer-save",href:p,download:k},h("Save file")):!x&&Ne(h(u?"Receiving\u2026":e.localStatus==="error"?"Retry":"Receive file"),()=>a(e.id),{disabled:o||u}))),e.error&&Oe(Ge(e.error),!0),e.kind==="text"&&e.localStatus==="error"&&!x&&Ne(h("Retry"),()=>a(e.id),{disabled:o}),(0,f.createElement)("details",{className:"gb-transfer-details"},(0,f.createElement)("summary",{title:h("Details"),"aria-label":h("Details")},(0,f.createElement)(G,{name:"more",size:15})),(0,f.createElement)("div",{className:"gb-transfer-meta"},(0,f.createElement)("time",null,gt(e.committedAt)),v&&(0,f.createElement)("small",null,h(g?"Received":"Sent")),e.expiresAt>0&&(0,f.createElement)("small",null,x?h("Expired"):h("Available until {time}",{time:gt(e.expiresAt)})),B&&(0,f.createElement)(Rn,{value:e.text}),(t||e.targets.length>1)&&(0,f.createElement)(An,{item:e,state:n}))))))}function zn(e,n){return e.committedAt?!n?.committedAt||e.committedAt-n.committedAt>=5*6e4?!0:new Date(e.committedAt).toDateString()!==new Date(n.committedAt).toDateString():!1}function On({upload:e,state:n,busy:t,canResume:a,resume:o,reselect:i,retry:s,cancel:c,progress:y}){let x=e.status==="staging",b=e.status==="uploading",u=Math.ceil(e.size/Ze),v=y?.id===e.id?y.nextChunk:e.nextChunk;return(0,f.createElement)("li",{className:"gb-transfer-item gb-transfer-pending","data-own":!0},(0,f.createElement)("div",{className:"gb-transfer-row"},(0,f.createElement)("strong",null,e.kind==="text"?h("Text"):e.name||h("File")),(0,f.createElement)("small",null,wt(e.size))),(0,f.createElement)("p",{className:"gb-transfer-muted"},(e.targets??[]).map(m=>ot(n,m)).join(" \xB7 ")),(0,f.createElement)("div",{className:"gb-transfer-row"},(0,f.createElement)("small",null,h(b?"Uploading\u2026":x?"Waiting to upload":"Upload paused")),x&&y?.id===e.id&&u>0&&(0,f.createElement)("progress",{max:u,value:v,"aria-label":h("Preparing upload")}),(0,f.createElement)("div",{className:"gb-transfer-actions"},x&&v>=u&&Ne(h("Send"),()=>o(e),{disabled:t}),x&&v<u&&a&&Ne(h("Resume"),()=>o(e),{disabled:t}),x&&v<u&&!a&&e.kind==="file"&&Ne(h("Choose original file"),()=>i(e),{disabled:t}),!x&&!b&&Ne(h("Retry"),()=>s(e.id),{disabled:t}),!b&&Ne(h("Cancel"),()=>c(e.id),{disabled:t}))),x&&v<u&&!a&&e.kind==="text"&&(0,f.createElement)("p",{className:"gb-transfer-muted"},h("Enter the original text below to resume.")),e.error&&Oe(Ge(e.error),!0))}function Ln({canSend:e,text:n,setText:t,files:a,addFiles:o,removeFile:i,busy:s,send:c}){let y=(0,f.useRef)(null),[x,b]=(0,f.useState)(!1);return(0,f.createElement)("form",{className:"gb-transfer-composer","data-dragging":x||void 0,onSubmit:u=>{u.preventDefault(),c()},onDragOver:u=>{Array.from(u.dataTransfer.types).includes("Files")&&(u.preventDefault(),!s&&e&&b(!0))},onDragLeave:u=>{u.currentTarget.contains(u.relatedTarget)||b(!1)},onDrop:u=>{u.preventDefault(),b(!1),!s&&e&&o(u.dataTransfer.files)}},(0,f.createElement)("textarea",{value:n,rows:2,readOnly:s||!e,placeholder:h("Type or paste text, a link, or a screenshot"),"aria-label":h("Transfer message"),enterKeyHint:"send",onChange:u=>t(u.target.value),onKeyDown:u=>{u.key!=="Enter"||u.shiftKey||u.nativeEvent.isComposing||u.keyCode===229||(u.preventDefault(),!s&&e&&u.currentTarget.form.requestSubmit())},onPaste:u=>{let v=Array.from(u.clipboardData.files);v.length&&!s&&e&&(u.clipboardData.getData("text/plain")||u.preventDefault(),o(v))}}),a.length>0&&(0,f.createElement)("ul",{className:"gb-transfer-attachments"},a.map(u=>(0,f.createElement)("li",{key:u.key},(0,f.createElement)("span",null,u.file.name||h("File")),(0,f.createElement)("small",null,wt(u.file.size)),Ne(h("Remove"),()=>i(u.key),{disabled:s,"aria-label":h("Remove {name}",{name:u.file.name||h("File")})})))),(0,f.createElement)("div",{className:"gb-transfer-row"},(0,f.createElement)("div",{className:"gb-transfer-actions"},(0,f.createElement)("input",{ref:y,type:"file",multiple:!0,hidden:!0,onChange:u=>{o(u.currentTarget.files),u.currentTarget.value=""}}),Ne((0,f.createElement)(G,{name:"folder",size:20}),()=>y.current?.click(),{disabled:s||!e,className:"gb-transfer-attach",title:h("Attach files"),"aria-label":h("Attach files")})),(0,f.createElement)("button",{type:"submit",className:"gb-modal-primary",disabled:s||!e||!n.trim()&&a.length===0},h("Send"))))}function Mn({state:e,feed:n,refresh:t}){let[a,o]=(0,f.useState)(null),[i,s]=(0,f.useState)(""),[c,y]=(0,f.useState)([]),[x,b]=(0,f.useState)(!1),[u,v]=(0,f.useState)(""),[m,g]=(0,f.useState)(null),[p,k]=(0,f.useState)([]),S=(0,f.useRef)(null),B=(0,f.useRef)(new Map),I=(0,f.useRef)(null),L=(0,f.useRef)(null),J=(0,f.useRef)(0),se=(0,f.useRef)(null),ce=(0,f.useRef)(null),H=(0,f.useRef)(!0),P=(0,f.useRef)(null),E=e.devices.filter(w=>w.deviceId!==e.deviceId),_=E.filter(w=>w.trusted),ee=_[0]?.deviceId,$=a??ee??"",V=_.find(w=>w.deviceId===$),M=V?[V.deviceId]:$?[]:_.map(w=>w.deviceId),te=n?.items??[],ie=new Set(te.map(w=>w.id)),ne=p.flatMap(w=>w.items).filter(w=>!ie.has(w.id)&&w.expiresAt>Date.now()),q=[...te,...ne].reverse().filter(w=>!$||(w.senderId===e.deviceId?w.targets.includes($):w.senderId===$)),be=(n?.uploads??[]).filter(w=>!$||w.targets?.includes($)),pe=p.length?p[p.length-1].nextCursor:n?.nextCursor;(0,f.useEffect)(()=>{let w=p.filter(W=>W.items.some(re=>re.localStatus==="receiving"&&re.expiresAt>Date.now()));if(!w.length)return;let T=new AbortController,R;async function j(){let W=new Map;for(let re of w){if(T.signal.aborted)return;try{let he=await Ee("/items?before="+encodeURIComponent(re.before),{signal:T.signal});for(let we of he.items)W.set(we.id,we)}catch{}}T.signal.aborted||(W.size?k(re=>re.map(he=>({...he,items:he.items.map(we=>W.get(we.id)??we)}))):R=setTimeout(j,ht))}return R=setTimeout(j,ht),()=>{T.abort(),clearTimeout(R)}},[p]),(0,f.useEffect)(()=>()=>S.current?.abort(),[]),(0,f.useEffect)(()=>{ee&&o(w=>w??ee)},[ee]),(0,f.useLayoutEffect)(()=>{let w=se.current;ce.current!==$||H.current?(w.scrollTop=w.scrollHeight,ce.current=$,H.current=!0):P.current!==null&&(w.scrollTop+=w.scrollHeight-P.current),P.current=null},[$,n,p]);async function X(w,{reload:T=!0}={}){if(S.current)return!1;let R=new AbortController;S.current=R,b(!0),v("");let j=!1;try{await w(R.signal),j=!0}catch(W){R.signal.aborted||v(W.message)}finally{R.signal.aborted||(T&&await t(),b(!1),g(null)),S.current=null}return j}function oe(w){X(async T=>{await Ee(vt(w)+"/receive",{method:"POST",signal:T}),p.some(R=>R.items.some(j=>j.id===w))&&k(R=>R.map(j=>({...j,items:j.items.map(W=>W.id===w?{...W,localStatus:"receiving",error:""}:W)})))})}function fe(){se.current&&H.current&&(se.current.scrollTop=se.current.scrollHeight)}function de(w){let T=Array.from(w,R=>({file:R,key:++J.current}));T.length&&y(R=>[...R,...T])}async function ge(w,T,R){let j=Math.ceil(w.size/Ze);if(T&&T.size!==w.size)throw new Error(h("Choose the original file or text to resume."));if(w.nextChunk<j&&!T)throw new Error(h("Choose the original file or text to resume."));for(let W=0;T&&W<j;W++){let re=W*Ze;await Ee(rt(w.id)+"/chunks/"+W,{method:"PUT",body:T.slice(re,re+Ze),signal:R}),g({id:w.id,nextChunk:W+1})}await Ee(rt(w.id)+"/commit",{method:"POST",signal:R}),B.current.delete(w.id)}async function Ce(w,T,R,j,W,re){let he=await Ee("/uploads",{method:"POST",data:{kind:w,name:R,mime:j,size:T.size,targets:M},signal:re});B.current.set(he.id,T),W(),await ge(he,T,re)}function F(){!M.length||!i.trim()&&!c.length||(H.current=!0,X(async w=>{if(i.trim()){let T=new Blob([new TextEncoder().encode(i)]);await Ce("text",T,"","text/plain",()=>s(""),w)}for(let T of c){let R=T.file;await Ce("file",R,R.name||h("File"),R.type,()=>{y(j=>j.filter(W=>W.key!==T.key))},w)}}))}function C(w){let R=w.nextChunk>=Math.ceil(w.size/Ze)?null:B.current.get(w.id)??(w.kind==="text"&&i.trim()?new Blob([new TextEncoder().encode(i)]):null),j=R&&!B.current.has(w.id);X(async W=>{await ge(w,R,W),j&&s("")})}function U(w){L.current=w,I.current?.click()}return(0,f.createElement)("div",{className:"gb-transfer-panel"},(0,f.createElement)("div",{className:"gb-transfer-toolbar"},(0,f.createElement)(En,{state:e,devices:E,choice:$,setChoice:o,busy:x}),(0,f.createElement)(Pn,{state:e,busy:x,save:w=>X(T=>Ee("/settings",{method:"PATCH",data:{retentionDays:w},signal:T}))})),!E.length&&Oe(h("Sign in to the same account on another device to send messages and files.")),($&&!V||E.length>0&&_.length===0)&&Oe(h($?"Selected device is unavailable":"No account devices are available.")),u&&Oe(u,!0),(0,f.createElement)("div",{ref:se,className:"gb-transfer-history",role:"region","aria-label":h("Transfer history"),tabIndex:0,onScroll:w=>{let T=w.currentTarget;H.current=T.scrollHeight-T.scrollTop-T.clientHeight<40}},pe&&Ne(h("Load older transfers"),()=>{X(async w=>{let T=await Ee("/items?before="+encodeURIComponent(pe),{signal:w});P.current=se.current?.scrollHeight??null,k(R=>[...R,{...T,before:pe}])},{reload:!1})},{disabled:x,className:"gb-transfer-more"}),!n&&Oe(h("Loading\u2026")),n&&!q.length&&!be.length&&Oe(h("No messages yet.")),(0,f.createElement)("ul",{className:"gb-transfer-list"},q.map((w,T)=>(0,f.createElement)(Dn,{showTime:zn(w,q[T-1]),onImageLoad:fe,key:w.id,item:w,state:e,allDevices:!$,busy:x,onReceive:oe})),be.map(w=>(0,f.createElement)(On,{key:w.id,upload:w,state:e,busy:x,progress:m,resume:C,reselect:U,canResume:B.current.has(w.id)||w.kind==="text"&&!!i.trim(),retry:T=>{X(R=>Ee(rt(T)+"/retry",{method:"POST",signal:R}))},cancel:T=>{X(async R=>{await Ee(rt(T),{method:"DELETE",signal:R}),B.current.delete(T)})}})))),(0,f.createElement)("input",{ref:I,type:"file",hidden:!0,onChange:w=>{let T=w.currentTarget.files?.[0],R=L.current;w.currentTarget.value="",L.current=null,T&&R&&X(j=>ge(R,T,j))}}),(0,f.createElement)(Ln,{canSend:M.length>0,text:i,setText:s,files:c,busy:x,send:F,addFiles:de,removeFile:w=>y(T=>T.filter(R=>R.key!==w))}))}function jn({refresh:e}){let[n,t]=(0,f.useState)(!1);return n?(0,f.createElement)(at,{onChanged:e}):(0,f.createElement)("div",{className:"gb-transfer-sign-in"},(0,f.createElement)(G,{name:"transfer",size:26}),(0,f.createElement)("p",{role:"status"},h("Sign in to your Godbot account to use file transfer.")),Ne(h("Sign in"),()=>t(!0),{className:"gb-modal-primary"}))}function Bn({close:e}){let[n,t]=(0,f.useState)(null),[a,o]=(0,f.useState)(!1),[i,s]=(0,f.useState)(null),[c,y]=(0,f.useState)(""),x=(0,f.useRef)(null),b=(0,f.useRef)(0),u=(0,f.useCallback)(async()=>{let m=x.current?.signal;if(!m||m.aborted)return;let g=++b.current,p;try{if(p=await Ee("/state",{signal:m}),m.aborted||g!==b.current)return;if(!p?.deviceId){t(null),s(null),o(!0),y("");return}o(!1);let k=p.accountId+"/"+p.deviceId;t(p);let S=await Ee("/items",{signal:m});if(m.aborted||g!==b.current)return;s({key:k,value:S}),y("")}catch(k){if(m.aborted||g!==b.current)return;(k.status===401||k.status===403||!p&&k.status===404)&&(t(null),s(null)),o(!!k.signedOut),y(k.signedOut?"":k.message)}},[]);(0,f.useEffect)(()=>{let m=new AbortController;x.current=m;let g;async function p(){await u(),m.signal.aborted||(g=setTimeout(p,ht))}return p(),()=>{m.abort(),clearTimeout(g)}},[u]);let v=n?n.accountId+"/"+n.deviceId:"";return(0,f.createElement)(Re,{title:h("File Transfer Assistant"),close:e,closeLabel:h("Close")},(0,f.createElement)("style",null,_t+Ut),c&&Oe(c,!0),a&&(0,f.createElement)(jn,{refresh:u}),!n&&!c&&!a&&Oe(h("Loading\u2026")),n&&(0,f.createElement)(Mn,{key:v,state:n,feed:i?.key===v?i.value:null,refresh:u}))}function Oa({onOpen:e,disabledReason:n}={}){let[t,a]=(0,f.useState)(!1),o=h("File Transfer Assistant");return(0,f.createElement)(f.Fragment,null,(0,f.createElement)("button",{type:"button",className:"gb-workspace-action",title:n??o,"aria-label":o,disabled:!!n,"aria-description":n,"aria-haspopup":"dialog","aria-expanded":e?void 0:t,onClick:e??(()=>a(!0))},(0,f.createElement)(G,{name:"transfer",size:17})),t&&(0,f.createElement)(Bn,{close:()=>a(!1)}))}var Kt="workbench-sync-v1";var Fn=/^[A-Za-z0-9_-]{22}$/u;function Gt(e){return typeof e=="string"&&Fn.test(e)}function $t(e,n,t){let{sync:a,...o}=e;if(!Gt(a?.token))return null;if(a.unchanged===!0)return n?.token===a.token?n:null;if(!t)return a.delta?null:{token:a.token,value:o};let i=a.rows;if(i!==void 0&&(!Array.isArray(i)||i.length>256||!i.every(Gt))||!Array.isArray(o.items))return null;if(a.delta!==!0)return i&&i.length!==o.items.length?null:{token:a.token,rows:i,value:o};if(!n?.rows||!i||!Array.isArray(a.changed)||a.changed.length!==o.items.length)return null;let s=new Map;for(let[x,b]of a.changed.entries()){if(!Number.isSafeInteger(b)||b<0||b>=i.length||s.has(b))return null;s.set(b,o.items[x])}let c=new Map(n.rows.map((x,b)=>[x,n.value.items[b]])),y=i.map((x,b)=>s.has(b)?s.get(b):c.get(x));return y.some(x=>!x||typeof x!="object")?null:{token:a.token,rows:i,value:{...o,items:y}}}function Vt({chat:e=!1,supported:n=()=>!0}={}){let t=null,a=0,o=!0,i=!1;function s(){a+=1,t=null,o=!0,i=!1}return{reset:s,delay(c){return i?50:c},async read(c,{signal:y,wait:x=!1}={}){let b=++a,u=t,v=o&&x&&!!u,m=o?u?{token:u.token,...u.rows?.length?{rows:u.rows}:{},...v?{wait:!0}:{}}:{}:void 0;try{let g=await c(m,y);y?.throwIfAborted();let p=g?.sync?$t(g,u,e):null;if(g?.sync&&!p&&(g=await c({},y),y?.throwIfAborted(),p=g?.sync?$t(g,null,e):null,g?.sync&&!p))throw new Error("Could not synchronize the remote workbench.");return b===a&&(t=p,o=n(p?.value??g),i=o&&!!p&&(!v||p!==u||g.sync?.waited===!0)),p?.value??g}catch(g){throw b===a&&!y?.aborted&&s(),g}}}}function Yt(e,n,t=()=>{}){let a=null,o,i=!1,s=!1,c=()=>!globalThis.document?.hidden,y=(v,m)=>{clearTimeout(o),o=setTimeout(()=>{x(m)},v)},x=async v=>{if(s)return;let m=new AbortController,g=v&&c();a={controller:m,watching:g};try{await e(m.signal,g)}finally{if(a=null,s)return;i?(i=!1,y(0,!1)):c()?y(n(),!0):y(15e3,!1)}},b=()=>{s||(a?(i=!0,a.watching&&a.controller.abort()):y(0,!1))},u=v=>{if(!c()){a?.watching&&a.controller.abort(),a||y(15e3,!1);return}t(v.type==="online"),b()};return globalThis.document?.addEventListener("visibilitychange",u),globalThis.addEventListener?.("online",u),x(!1),{refresh:b,close(){s=!0,a?.controller.abort(),clearTimeout(o),globalThis.document?.removeEventListener("visibilitychange",u),globalThis.removeEventListener?.("online",u)}}}var r=Se(Ie(),1);var xt=`.gb-modal:has(.gb-workbenches) {
  --gb-modal-width: 68rem;
  background: var(--bt-main);
}

.gb-modal:has(.gb-workbenches) .gb-modal-head {
  background: var(--bt-card);
  padding: 14px var(--gb-modal-gutter);
}

.gb-modal:has(.gb-workbenches) .gb-modal-body {
  padding: 18px var(--gb-modal-gutter) 24px;
}

.gb-workbenches {
  min-width: 0;
  color: var(--bt-ink);
}

.gb-workbenches h3 {
  margin: 0;
  font-size: 13px;
  line-height: 18px;
  font-weight: 600;
  color: var(--bt-ink-2);
}

.gb-workbenches :is(button, input, select, textarea) {
  min-width: 0;
  min-height: 34px;
  padding: 6px 13px;
  border: 0.5px solid var(--bt-line-2);
  border-radius: 9px;
  background: var(--bt-card);
  color: inherit;
  font: inherit;
  font-size: 13px;
}

.gb-workbenches :is(input, select, textarea) {
  background: var(--bt-main);
}

.gb-workbenches label {
  display: grid;
  gap: 5px;
  min-width: 0;
  font-size: 12.5px;
  font-weight: 500;
  color: var(--bt-ink-2);
}

.gb-workbenches button {
  display: inline-flex;
  align-items: center;
  justify-content: center;
  gap: 6px;
  font-weight: 500;
  cursor: pointer;
  transition: background-color 0.12s ease, border-color 0.12s ease, color 0.12s ease, opacity 0.12s ease;
}

.gb-workbenches .gb-wb-btn-sm {
  min-height: 32px;
  padding: 4px 12px;
  border-radius: 9px;
  font-size: 12.5px;
}

.gb-workbenches .gb-wb-btn-xs {
  min-height: 28px;
  padding: 3px 10px;
  border-radius: 8px;
  font-size: 12px;
}

.gb-workbenches button:hover:not(:disabled) {
  background: var(--bt-hover);
}

.gb-workbenches button:disabled {
  opacity: 0.48;
  cursor: default;
}

.gb-workbenches button[aria-pressed="true"] {
  border-color: color-mix(in srgb, var(--bt-accent) 45%, transparent);
  background: var(--bt-accent-soft);
  color: var(--bt-ink);
  font-weight: 600;
}

.gb-workbenches .gb-wb-primary {
  border-color: transparent;
  background: var(--bt-accent);
  color: var(--bt-accent-ink, #fff);
  font-weight: 560;
}

.gb-workbenches .gb-wb-primary:hover:not(:disabled) {
  background: color-mix(in srgb, var(--bt-accent) 88%, #000);
}

.gb-workbenches .gb-wb-soft-accent {
  border-color: color-mix(in srgb, var(--bt-accent) 26%, transparent);
  background: var(--bt-accent-soft);
  color: var(--bt-accent);
  font-weight: 560;
}

.gb-workbenches .gb-wb-soft-accent:hover:not(:disabled) {
  background: color-mix(in srgb, var(--bt-accent) 20%, transparent);
}

.gb-workbenches .gb-wb-subtle {
  border-color: transparent;
  background: transparent;
  color: var(--bt-ink-2);
}

.gb-workbenches .gb-wb-destructive {
  border-color: color-mix(in srgb, var(--bt-danger) 24%, transparent);
  background: var(--bt-danger-soft);
  color: var(--bt-danger);
}

.gb-workbenches .gb-wb-destructive:hover:not(:disabled) {
  background: color-mix(in srgb, var(--bt-danger) 22%, transparent);
}

.gb-wb-nav {
  display: flex;
  flex-wrap: wrap;
  align-items: center;
  gap: 8px;
}

.gb-wb-home {
  display: grid;
  grid-template-columns: minmax(0, 1.02fr) minmax(0, 1fr);
  gap: 20px;
  align-items: start;
}

.gb-wb-col-main,
.gb-wb-actions {
  display: grid;
  align-content: start;
  gap: 18px;
  min-width: 0;
}

.gb-wb-section {
  display: grid;
  align-content: start;
  gap: 8px;
  min-width: 0;
}

.gb-wb-sec-head {
  display: flex;
  flex-wrap: wrap;
  align-items: center;
  justify-content: space-between;
  gap: 8px;
  min-height: 28px;
  padding-inline: 2px;
}

.gb-wb-count {
  display: inline-flex;
  align-items: center;
  justify-content: center;
  min-width: 20px;
  height: 19px;
  padding: 0 6px;
  border-radius: 999px;
  background: var(--bt-tag-bg);
  color: var(--bt-ink-2);
  font-size: 11px;
  font-weight: 550;
  font-variant-numeric: tabular-nums;
}

.gb-wb-card {
  display: grid;
  min-width: 0;
  border: 0.5px solid var(--bt-glass-rim, var(--bt-line-2));
  border-radius: 14px;
  background: var(--bt-card);
  box-shadow: var(--bt-card-shadow);
  overflow: hidden;
}

.gb-wb-active {
  display: flex;
  flex-wrap: wrap;
  justify-content: space-between;
  align-items: center;
  gap: 12px;
  padding: 14px 16px;
  border: 1px solid color-mix(in srgb, var(--bt-accent) 25%, var(--bt-line));
  border-radius: 12px;
  background: color-mix(in srgb, var(--bt-accent) 7%, var(--bt-card));
}

.gb-wb-identity {
  display: flex;
  align-items: center;
  gap: 11px;
  min-width: 0;
}

.gb-wb-active .gb-wb-identity h3 {
  font-size: 18px;
  line-height: 1.25;
  color: var(--bt-ink);
}

.gb-wb-peer-meta {
  display: grid;
  gap: 2px;
  min-width: 0;
}

.gb-wb-peer-meta strong {
  display: block;
  font-size: 13.5px;
  line-height: 1.35;
  font-weight: 600;
  overflow: hidden;
  text-overflow: ellipsis;
  white-space: nowrap;
}

.gb-wb-device-icon {
  display: grid;
  flex: none;
  place-items: center;
  width: 36px;
  height: 36px;
  border-radius: 10px;
  background: color-mix(in srgb, var(--bt-sidebar) 85%, var(--bt-hover));
  color: var(--bt-ink-2);
  box-shadow: inset 0 0 0 0.5px var(--bt-line);
}

.gb-wb-device-icon[data-online] {
  background: color-mix(in srgb, var(--bt-accent) 12%, transparent);
  color: var(--bt-accent);
  box-shadow: none;
}

.gb-wb-active .gb-wb-device-icon {
  background: var(--bt-accent-soft);
  color: var(--bt-accent);
}

.gb-wb-muted,
.gb-workbenches code {
  color: var(--bt-ink-2);
  font-size: 12px;
}

.gb-workbenches code {
  overflow-wrap: anywhere;
}

.gb-wb-peers-status {
  display: flex;
  flex-wrap: wrap;
  align-items: center;
  justify-content: space-between;
  gap: 8px;
  padding: 14px 16px;
  font-size: 13px;
  color: var(--bt-ink-2);
}

.gb-wb-empty-wrap {
  display: flex;
  align-items: center;
  gap: 12px;
  padding: 16px;
}

.gb-workbenches .gb-wb-empty {
  color: var(--bt-ink-2);
  font-size: 13px;
  line-height: 1.5;
}

.gb-wb-peer-list,
.gb-wb-incoming-list,
.gb-wb-cards {
  margin: 0;
  padding: 0;
  list-style: none;
}

.gb-wb-peer-list {
  display: grid;
}

.gb-wb-peer-list > li {
  min-width: 0;
  padding: 12px 15px;
  transition: background-color 0.12s ease;
}

.gb-wb-peer-list > li + li {
  border-top: 0.5px solid var(--bt-line);
}

.gb-wb-peer-list > li[aria-current] {
  background: color-mix(in srgb, var(--bt-accent) 6%, var(--bt-card));
}

.gb-wb-peer-row {
  display: flex;
  flex-wrap: wrap;
  align-items: center;
  justify-content: space-between;
  gap: 10px 12px;
}

.gb-wb-peer-row > .gb-wb-identity {
  flex: 1 1 11rem;
}

.gb-wb-availability {
  display: inline-flex;
  align-items: center;
  gap: 6px;
}

.gb-wb-availability::before {
  content: '';
  flex: none;
  width: 6px;
  height: 6px;
  border-radius: 50%;
  background: var(--bt-ink-3);
}

.gb-wb-availability[data-online='true'] {
  color: color-mix(in srgb, var(--bt-green, #00c972) 65%, var(--bt-ink-2));
}

.gb-wb-availability[data-online='true']::before {
  background: var(--bt-green, #00c972);
}

.gb-wb-confirm,
.gb-wb-review,
.gb-workbenches .gb-wb-notice {
  display: grid;
  gap: 8px;
  padding: 10px 12px;
  border: 0.5px solid var(--bt-line-2);
  border-radius: 10px;
  background: color-mix(in srgb, var(--bt-sidebar) 80%, var(--bt-card));
}

.gb-workbenches .gb-wb-notice[role='alert'] {
  margin-bottom: 14px;
  border-color: color-mix(in srgb, var(--bt-danger) 28%, transparent);
  background: var(--bt-danger-soft);
  color: var(--bt-danger);
}

.gb-wb-confirm {
  margin-top: 10px;
}

.gb-wb-disclosure {
  min-width: 0;
  border: 0.5px solid var(--bt-glass-rim, var(--bt-line-2));
  border-radius: 12px;
  background: var(--bt-card);
  box-shadow: var(--bt-card-shadow);
}

.gb-wb-card-disclosure {
  border: 0;
  border-top: 0.5px solid var(--bt-line);
  border-radius: 0;
  box-shadow: none;
}

.gb-wb-card-disclosure-only {
  border-top: 0;
}

.gb-wb-disclosure > summary {
  display: flex;
  align-items: center;
  gap: 8px;
  padding: 11px 14px;
  min-height: 42px;
  font-size: 13px;
  font-weight: 560;
  cursor: pointer;
  list-style: none;
  user-select: none;
}

.gb-wb-disclosure > summary::-webkit-details-marker {
  display: none;
}

.gb-wb-disclosure > summary svg,
.gb-wb-tools svg {
  flex: none;
}

.gb-wb-disclosure > summary::after {
  content: '';
  width: 6px;
  height: 6px;
  border-right: 1.5px solid var(--bt-ink-2);
  border-bottom: 1.5px solid var(--bt-ink-2);
  transform: rotate(45deg) translateY(-1px);
  margin-inline: auto 4px;
  flex: none;
  transition: transform 0.14s ease;
}

.gb-wb-disclosure[open] > summary::after {
  transform: rotate(-135deg) translateY(-1px);
}

.gb-wb-disclosure > :is(form, .gb-wb-access) {
  display: grid;
  gap: 10px;
  padding: 0 14px 14px;
}

.gb-wb-disclosure > .gb-wb-invited-wrap {
  padding: 0;
  border-top: 0.5px solid var(--bt-line);
}

.gb-wb-pair {
  border-color: color-mix(in srgb, var(--bt-accent) 32%, var(--bt-line));
}

.gb-wb-pair > summary {
  color: var(--bt-accent);
}

.gb-wb-incoming-list > li {
  padding: 9px 0;
  border-top: 0.5px solid var(--bt-line);
}

.gb-wb-tools {
  display: grid;
}

.gb-workbenches .gb-wb-tool-row {
  display: flex;
  align-items: center;
  justify-content: flex-start;
  gap: 12px;
  width: 100%;
  min-height: 56px;
  padding: 11px 15px;
  border: 0;
  border-radius: 0;
  background: transparent;
  box-shadow: none;
  text-align: start;
  white-space: normal;
}

.gb-workbenches .gb-wb-tool-row + .gb-wb-tool-row {
  border-top: 0.5px solid var(--bt-line);
}

.gb-workbenches .gb-wb-tool-row:hover:not(:disabled) {
  background: var(--bt-hover);
}

.gb-wb-tool-icon {
  width: 34px;
  height: 34px;
  border-radius: 9px;
}

.gb-wb-tool-copy {
  display: grid;
  gap: 2px;
  flex: 1;
  min-width: 0;
}

.gb-wb-tool-copy strong {
  font-size: 13.5px;
  line-height: 1.3;
  font-weight: 560;
  color: var(--bt-ink);
}

.gb-wb-tool-desc {
  font-size: 12px;
  line-height: 1.4;
  font-weight: 400;
  color: var(--bt-ink-2);
}

.gb-wb-tool-chevron {
  display: inline-flex;
  color: var(--bt-ink-3);
  transition: transform 0.14s ease, color 0.14s ease;
}

.gb-workbenches .gb-wb-tool-row:hover:not(:disabled) .gb-wb-tool-chevron {
  transform: translateX(2px);
  color: var(--bt-ink-2);
}

.gb-wb-target {
  display: grid;
  gap: 14px;
}

.gb-wb-connection {
  display: flex;
  align-items: center;
  gap: 6px;
  color: var(--bt-ink-2);
  font-size: 12px;
}

.gb-wb-connection::before {
  content: '';
  width: 7px;
  height: 7px;
  border-radius: 50%;
  background: currentColor;
}

.gb-wb-connection[data-state='connected']::before {
  color: var(--bt-green, #00c972);
}

.gb-wb-connection[data-state='error']::before {
  color: var(--bt-danger);
}

.gb-wb-switch {
  display: flex;
  align-items: end;
  justify-content: space-between;
  flex-wrap: wrap;
  gap: 8px;
}

.gb-wb-switch > label {
  flex: 0 1 240px;
}

.gb-wb-switch > .gb-wb-nav {
  margin-inline-start: auto;
}

.gb-wb-target-body {
  min-width: 0;
  border-top: 0.5px solid var(--bt-line);
  padding-top: 12px;
}

.gb-wb-target-body label {
  margin-block: 8px;
}

.gb-wb-refresh {
  margin-inline-start: auto;
}

.gb-wb-cards li {
  margin-block: 8px;
}

.gb-wb-cards button {
  max-width: 100%;
  text-align: start;
  white-space: normal;
}

.gb-wb-messages {
  list-style: none;
  padding: 0;
  max-height: 36vh;
  overflow: auto;
}

.gb-wb-messages li {
  padding: 6px 0;
  border-top: 0.5px solid var(--bt-line);
}

.gb-wb-messages p {
  margin: 3px 0;
  white-space: pre-wrap;
  overflow-wrap: anywhere;
}

.gb-wb-form {
  margin-block: 10px;
}

.gb-wb-form textarea {
  min-height: 64px;
  resize: vertical;
}

@media (max-width: 760px) {
  .gb-wb-home {
    grid-template-columns: minmax(0, 1fr);
    gap: 16px;
  }
  .gb-workbenches :is(button:not(.gb-wb-btn-xs, .gb-wb-host-finder, .gb-wb-tool-row), select) {
    min-height: 38px;
  }
  .gb-wb-switch > label {
    flex-basis: 100%;
  }
  .gb-wb-switch > .gb-wb-nav {
    margin-inline-start: 0;
  }
}
`;var ue=(e,n,t)=>(0,r.createElement)("button",{type:"button",onClick:n,...t},e),Qe=(e,n)=>(0,r.createElement)("option",{key:e,value:e},n||e),Ke=e=>e?.message||String(e);async function je(e,n,t=!1){let a=await fetch("/api/godbot/rpc/workbench",{method:"POST",credentials:"same-origin",cache:"no-store",signal:n,keepalive:t,headers:{"content-type":"application/json"},body:JSON.stringify(e)}),o=await a.json();if(!a.ok||!o.ok)throw Object.assign(new Error(o.error?.message||"HTTP "+a.status),{code:o.error?.code});return o.value}function Ve(e,n,t=0){let[a,o]=(0,r.useState)({value:null,error:""});return(0,r.useEffect)(()=>{if(!e)return;let i=new AbortController,s;async function c(){try{let y=await e(i.signal);i.signal.aborted||o({value:y,error:""})}catch(y){i.signal.aborted||o(x=>({...x,error:Ke(y)}))}!i.signal.aborted&&t&&(s=setTimeout(c,t))}return c(),()=>{i.abort(),clearTimeout(s)}},[e,n,t]),a}function et({result:e}){return e.error?(0,r.createElement)("p",{role:"alert",className:"gb-error"},e.error):e.value==null?(0,r.createElement)("p",{role:"status"},h("Connecting\u2026")):null}function yt({label:e,submit:n,disabled:t,single:a=!1}){let[o,i]=(0,r.useState)(""),[s,c]=(0,r.useState)(!1),[y,x]=(0,r.useState)(""),b=(0,r.useRef)(null),u=(0,r.useRef)(!1);return(0,r.createElement)("form",{className:"gb-wb-form",onSubmit:async m=>{if(m.preventDefault(),u.current||!o.trim()||t)return;let g=o.trim();b.current?.value!==g&&(b.current={value:g,id:crypto.randomUUID()}),u.current=!0,c(!0),x("");try{await n(g,b.current.id),b.current=null,i("")}catch(p){x(Ke(p))}finally{u.current=!1,c(!1)}}},(0,r.createElement)("label",null,e,(0,r.createElement)(a?"input":"textarea",{value:o,disabled:s||t,onChange:m=>i(m.target.value)})),(0,r.createElement)("button",{type:"submit",disabled:s||t||!o.trim()},e),y&&(0,r.createElement)("p",{role:"alert",className:"gb-error"},y))}function qn({remote:e,entity:n,room:t,part:a,writable:o,revision:i}){let[s,c]=(0,r.useState)(0),[y,x]=(0,r.useState)(null),b=(0,r.useCallback)(g=>e(t?"room-chat":"chat",t?{roomId:n.id,cursor:y}:{botId:n.id,partId:a,cursor:y},g),[e,t,n.id,a,y]),u=Ve(b,i+s,4e3),v=(u.value?.items||[]).filter(g=>typeof g.text=="string"&&g.text),m=t||a===n.sessionId||n.conversations?.some(g=>g.head===a&&g.background);return(0,r.createElement)("section",{className:"gb-wb-chat-content"},(0,r.createElement)(et,{result:u}),u.value&&(v.length?(0,r.createElement)("ol",{className:"gb-wb-messages"},v.map((g,p)=>(0,r.createElement)("li",{key:g.timelineId||p,"data-user":g.kind==="user"||void 0},(0,r.createElement)("strong",null,g.kind==="user"?h("You"):g.name||n.name),(0,r.createElement)("p",null,g.text)))):(0,r.createElement)("p",{className:"gb-wb-chat-empty"},h("No messages yet."))),(0,r.createElement)("div",{className:"gb-wb-nav"},u.value?.cursor&&ue(h("Older messages"),()=>x(u.value.cursor)),y&&ue(h("Latest messages"),()=>x(null))),!y&&m&&(0,r.createElement)(yt,{label:h("Send message"),disabled:!o||!u.value||!!u.error,submit:async(g,p)=>{await e("send",{sessionId:t?n.sessionId||n.id:a,text:g,requestId:p}),c(k=>k+1)}}))}function Wn({remote:e,state:n,writable:t,revision:a}){let[o,i]=(0,r.useState)(""),[s,c]=(0,r.useState)(""),y=[...(n.bots||[]).map(S=>({key:"bot/"+S.id,entity:S})),...(n.rooms||[]).map(S=>({key:"room/"+S.id,entity:S,room:!0}))],x=y.find(S=>S.key===o)||y.find(S=>S.entity.id===n.mainBotId)||y[0];if(!x)return(0,r.createElement)("p",null,h("No Bots or group chats in this workbench."));let{entity:b,room:u}=x,v=b.conversations||[],m=v.some(S=>S.head===s)?s:b.sessionId,g=S=>{i(S),c("")},p=!u&&v.length>0&&(0,r.createElement)("label",null,h("Conversation"),(0,r.createElement)("select",{value:m,onChange:S=>c(S.target.value)},v.map(S=>Qe(S.head,n.partTitles?.[S.head]||(S.current?h("Current conversation"):S.head))))),k=(0,r.createElement)(qn,{key:x.key+"/"+m,remote:e,entity:b,room:u,part:m,writable:t,revision:a});return(0,r.createElement)("section",null,(0,r.createElement)("label",null,h("Bot or group chat"),(0,r.createElement)("select",{value:x.key,onChange:S=>g(S.target.value)},y.map(S=>Qe(S.key,S.entity.name)))),p,k)}function Un({remote:e,id:n,writable:t,revision:a}){let[o,i]=(0,r.useState)(0),s=(0,r.useCallback)(y=>e("board-discussion",{id:n},y),[e,n]),c=Ve(s,a+o,6e3);return(0,r.createElement)("section",null,(0,r.createElement)("h4",null,n),(0,r.createElement)(et,{result:c}),c.value?.entries?.map(y=>(0,r.createElement)("p",{key:y.id},y.body)),(0,r.createElement)(yt,{label:h("Post comment"),disabled:!t||!c.value||!!c.error,submit:async(y,x)=>{await e("board-comment",{op:"post",id:n,body:y,requestId:x}),i(b=>b+1)}}))}var Jt={todo:"To do",doing:"In progress",attention:"Needs attention",review:"In review",done:"Done",history:"History"};function _n({remote:e,writable:n,revision:t}){let[a,o]=(0,r.useState)(0),[i,s]=(0,r.useState)(""),[c,y]=(0,r.useState)(""),[x,b]=(0,r.useState)(null),u=(0,r.useCallback)(g=>e("board-view",{limit:30,phase:c,after:x},g),[e,c,x]),v=Ve(u,t+a,6e3),m=v.value?.columns||[];return(0,r.createElement)("section",null,(0,r.createElement)(et,{result:v}),v.value&&(0,r.createElement)(yt,{label:h("Create work item"),single:!0,disabled:!n||!!v.error,submit:async(g,p)=>{await e("board-action",{op:"create",title:g,requestId:p}),o(k=>k+1)}}),(0,r.createElement)("label",null,h("Status"),(0,r.createElement)("select",{value:c,onChange:g=>{y(g.target.value),b(null),s("")}},Qe("",h("All")),...["todo","doing","attention","review","done","history"].map(g=>Qe(g,h(Jt[g]))))),x&&ue(h("First page"),()=>b(null)),m.map(g=>g.items?.length>0&&(0,r.createElement)("section",{key:g.phase},(0,r.createElement)("h4",null,h(Jt[g.phase]||g.phase)),(0,r.createElement)("ul",{className:"gb-wb-cards"},g.items.map(p=>(0,r.createElement)("li",{key:p.id},ue(p.id+" \xB7 "+p.title,()=>s(p.id),{"aria-pressed":i===p.id})))),g.next&&ue(h("Next page"),()=>{y(g.phase),b({[g.phase]:g.next}),s("")}))),v.value&&m.every(g=>!g.items?.length)&&(0,r.createElement)("p",null,h("No work items yet.")),i&&(0,r.createElement)(Un,{key:i,remote:e,id:i,writable:n,revision:t}))}function Gn(e,n=!1){let[t,a]=(0,r.useState)(0),o=(0,r.useCallback)((v,m,g)=>je({action:"call",id:e,endpoint:v,payload:m},g),[e]),i=(0,r.useCallback)(v=>o("state",{},v),[o]),s=Ve(n?null:i,t,1e4),[c,y]=(0,r.useState)({value:null,error:""}),x=(0,r.useRef)(null),b=(0,r.useMemo)(()=>Vt({supported:v=>v?.capabilities?.includes(Kt)===!0}),[o]),u=(0,r.useCallback)(()=>{a(v=>v+1),x.current?.refresh()},[]);return(0,r.useEffect)(()=>{if(!n)return;let v=(g,p)=>o("state",{liveStatus:!0,display:!0,controls:!0,...g?{sync:g}:{}},p),m=Yt(async(g,p)=>{try{let k=await b.read(v,{signal:g,wait:p});g.aborted||y(S=>S.value===k&&!S.error?S:{value:k,error:""})}catch(k){g.aborted||y(S=>({...S,error:Ke(k)}))}},()=>b.delay(2e3),g=>{g&&b.reset(),a(p=>p+1)});return x.current=m,()=>{m.close(),x.current=null}},[o,b,n]),{call:o,result:n?c:s,revision:t,refresh:u}}function $n({peers:e}){return e.map(n=>{let t=n.name&&e.some(a=>a.id!==n.id&&a.name===n.name);return Qe(n.id,t?`${n.name} \xB7 ${(n.fingerprint||n.id).slice(-6)}`:n.name)})}function Kn({peer:e,peers:n,tab:t,setTab:a,manage:o,local:i,opening:s,open:c,error:y,launchSessions:x}){let{call:b,result:u,revision:v,refresh:m}=Gn(e.id),g=(0,r.useRef)(null),p=!!u.value&&!u.error&&!u.value.readOnly&&!s,k=e.name||e.id;(0,r.useEffect)(()=>{g.current?.focus()},[]);let S=u.value&&(0,r.createElement)(Wn,{remote:b,state:u.value,writable:p,revision:v}),B=u.value&&(0,r.createElement)(_n,{remote:b,writable:p,revision:v});return(0,r.createElement)("section",{className:"gb-wb-target"},(0,r.createElement)("header",{className:"gb-wb-active"},(0,r.createElement)("div",{className:"gb-wb-identity"},(0,r.createElement)("span",{className:"gb-wb-device-icon"},(0,r.createElement)(G,{name:"monitor",size:20})),(0,r.createElement)("div",null,(0,r.createElement)("span",{className:"gb-wb-muted"},h("Remote workbench")),(0,r.createElement)("h3",{ref:g,tabIndex:-1},k),(0,r.createElement)("code",null,e.fingerprint))),(0,r.createElement)("p",{role:"status",className:"gb-wb-connection","data-state":u.error?"error":u.value?"connected":"pending"},h(u.error?"Connection unavailable":u.value?"Connected":"Connecting\u2026"))),(0,r.createElement)("div",{className:"gb-wb-switch"},n.length>1&&(0,r.createElement)("label",null,h("Switch workbench"),(0,r.createElement)("select",{value:e.id,disabled:!!s,onChange:I=>c(I.target.value)},(0,r.createElement)($n,{peers:n}))),(0,r.createElement)("div",{className:"gb-wb-nav"},x&&ue((0,r.createElement)(r.Fragment,null,(0,r.createElement)(G,{name:"terminal",size:16}),l("Terminal & desktop")),x,{disabled:!!s}),ue(h("Manage access"),o),ue((0,r.createElement)(r.Fragment,null,(0,r.createElement)(G,{name:"back",size:16}),l("This device")),i))),s&&(0,r.createElement)("p",{role:"status"},h("Connecting to {name}\u2026",{name:s.name||s.id})),y&&(0,r.createElement)("p",{role:"alert",className:"gb-wb-notice"},y),u.error&&(0,r.createElement)("p",{role:"alert",className:"gb-wb-notice"},u.error),u.value?.readOnly&&(0,r.createElement)("p",{role:"status"},String(u.value.readOnly)),(0,r.createElement)("div",{className:"gb-wb-target-body"},(0,r.createElement)("nav",{className:"gb-wb-nav gb-wb-tabs","aria-label":h("Remote workbench")},ue(h("Conversations"),()=>a("team"),{"aria-pressed":t==="team"}),ue(h("Work board"),()=>a("board"),{"aria-pressed":t==="board"}),ue(h("Refresh"),m,{className:"gb-wb-refresh"})),t==="team"?S:B))}function Xt({peers:e,opening:n,open:t,refreshPeers:a,activePeer:o,close:i,disabled:s,accountUI:c,forget:y,confirmForget:x}){return(0,r.createElement)(r.Fragment,null,(e.error||e.value==null)&&(0,r.createElement)("div",{className:"gb-wb-peers-status"},(0,r.createElement)(et,{result:e}),e.error&&ue(h("Refresh"),a,{className:"gb-wb-btn-xs"})),e.value?.length===0&&(0,r.createElement)("div",{className:"gb-wb-empty-wrap"},(0,r.createElement)("span",{className:"gb-wb-device-icon"},(0,r.createElement)(G,{name:"monitor",size:18})),(0,r.createElement)("p",{className:"gb-wb-empty"},l(c?"Workbenches on the same relay account appear here.":"No paired workbenches yet."))),e.value?.length>0&&(0,r.createElement)("ul",{className:"gb-wb-peer-list"},e.value.map(b=>{let u=b.name||b.id,v=b.id===o?.id,m=b.account?!!b.online:!0,g=v||m;return(0,r.createElement)("li",{key:b.id,"aria-current":v||void 0},(0,r.createElement)("div",{className:"gb-wb-peer-row"},(0,r.createElement)("div",{className:"gb-wb-identity"},(0,r.createElement)("span",{className:"gb-wb-device-icon","data-online":g||void 0},(0,r.createElement)(G,{name:"monitor",size:18})),(0,r.createElement)("div",{className:"gb-wb-peer-meta"},(0,r.createElement)("strong",{title:u},u),b.account?(0,r.createElement)("span",{className:"gb-wb-muted gb-wb-availability","data-online":!!b.online},h(b.online?"On your account \xB7 online":"On your account \xB7 offline")):(0,r.createElement)("code",null,b.fingerprint))),(0,r.createElement)("div",{className:"gb-wb-nav"},ue(h(n?.id===b.id?"Connecting\u2026":v?"Return to workbench":"Open workbench"),v?i:()=>t(b.id),{className:g?"gb-wb-peer-open gb-wb-primary gb-wb-btn-sm":"gb-wb-peer-open gb-wb-btn-sm",disabled:s||!v&&b.account&&!b.online,"aria-label":v?void 0:h("Open workbench: {name}",{name:u})}),!b.account&&ue(h("Forget"),()=>y(b),{className:"gb-wb-subtle gb-wb-btn-xs",disabled:s,"aria-label":h("Forget {name}",{name:u})}))),x(b))})))}function Vn({peers:e,opening:n,open:t,connectionError:a,refreshPeers:o,paired:i,close:s,launchDesktop:c,launchCluster:y,localSessions:x,activePeer:b,goLocal:u}){let v=(0,r.useId)(),m=(0,r.useId)(),[g,p]=(0,r.useState)(0),[k,S]=(0,r.useState)(""),[B,I]=(0,r.useState)(null),[L,J]=(0,r.useState)(null),[se,ce]=(0,r.useState)(!1),[H,P]=(0,r.useState)(""),[E,_]=(0,r.useState)(!1),ee=(0,r.useCallback)(async F=>(await $e("state",{avatars:"ref"},F)).phone,[]),$=Ve(ee,g),[V,M]=(0,r.useState)(null),te=(0,r.useRef)(!1),ie=async F=>{if(!te.current){te.current=!0,P(""),ce(!0);try{await F()}catch(C){P(Ke(C))}finally{te.current=!1,ce(!1)}}};(0,r.useEffect)(()=>{if(!L)return;let F=setTimeout(()=>J(null),Math.max(0,L.expiresAt-Date.now()));return()=>clearTimeout(F)},[L]);let ne=se||!!n,q=F=>V?.peer.id===F.id&&(0,r.createElement)("div",{className:"gb-wb-confirm"},(0,r.createElement)("p",null,h(V.management?F.botManagement?"Stop {name} from managing Bots?":"Allow {name} to manage Bots, including folders, permissions, memory and deletion?":V.incoming?"Revoke access for {name}?":"Forget {name}?",{name:F.name||F.id})),V.management&&(0,r.createElement)("code",null,F.id),(0,r.createElement)("div",{className:"gb-wb-nav"},ue(h("Cancel"),()=>M(null),{className:"gb-wb-btn-xs",disabled:ne}),ue(h("Confirm"),()=>ie(async()=>{V.management?(await $e("phone-workbench-management",{id:F.id,pairedAt:V.peer.pairedAt,allow:!V.peer.botManagement}),p(C=>C+1)):V.incoming?(await $e("phone-remove",{id:F.id}),p(C=>C+1)):(await je({action:"forget",id:F.id}),o()),M(null)}),{className:"gb-wb-destructive gb-wb-btn-xs",disabled:ne}))),be=F=>{F.preventDefault(),!(ne||!k.trim())&&ie(async()=>{B?i(await je({action:"pair",offer:k})):I(await je({action:"inspect",offer:k}))})},pe=$.value?.phones?.filter(F=>F.scope==="workbench")||[],X=Xe(),oe=X?{...e,value:e.value?.filter(F=>F.account)}:e,fe=X?e.value?.filter(F=>!F.account):[],de={opening:n,open:t,refreshPeers:o,activePeer:b,close:s,disabled:ne,forget:F=>M({peer:F,incoming:!1}),confirmForget:F=>!V?.incoming&&q(F)},ge=!X||pe.length>0,Ce=!!(x||ge||b);return(0,r.createElement)(r.Fragment,null,(H||a)&&(0,r.createElement)("p",{role:"alert",className:"gb-wb-notice"},H||a),(0,r.createElement)("div",{className:"gb-wb-home"},(0,r.createElement)("div",{className:"gb-wb-col-main"},(0,r.createElement)("section",{className:"gb-wb-saved gb-wb-section","aria-labelledby":v},(0,r.createElement)("div",{className:"gb-wb-sec-head"},(0,r.createElement)("h3",{id:v},X?l("Workbenches"):h("Paired workbenches")),oe.value?.length>0&&(0,r.createElement)("span",{className:"gb-wb-count","aria-hidden":!0},oe.value.length)),(0,r.createElement)("div",{className:"gb-wb-card"},(0,r.createElement)(Xt,{...de,peers:oe,accountUI:X})),fe?.length>0&&(0,r.createElement)("details",{className:"gb-wb-disclosure"},(0,r.createElement)("summary",null,(0,r.createElement)("span",null,l("Workbenches added by invitation"))),(0,r.createElement)("div",{className:"gb-wb-access gb-wb-invited-wrap"},(0,r.createElement)(Xt,{...de,peers:{value:fe}}))),!X&&(0,r.createElement)("details",{className:"gb-wb-disclosure gb-wb-pair"},(0,r.createElement)("summary",null,(0,r.createElement)(G,{name:"add",size:16}),h("Pair another workbench")),(0,r.createElement)("form",{onSubmit:be},(0,r.createElement)("label",null,h("Workbench invitation"),(0,r.createElement)("input",{type:"password",autoComplete:"off",spellCheck:!1,value:k,disabled:ne,onChange:F=>{S(F.target.value),I(null)}})),B&&(0,r.createElement)("div",{className:"gb-wb-review"},(0,r.createElement)("p",null,h("Compare this fingerprint in the remote workbench.")),(0,r.createElement)("strong",null,B.name||B.id),(0,r.createElement)("code",null,B.fingerprint)),(0,r.createElement)("button",{type:"submit",className:"gb-wb-primary gb-wb-btn-sm",disabled:ne||!k.trim()},h(B?"Confirm pairing":"Check invitation"))))),X&&(0,r.createElement)(at,{initialServer:$.value?.server,onChanged:o})),(0,r.createElement)("aside",{className:"gb-wb-actions","aria-labelledby":m},Ce&&(0,r.createElement)("div",{className:"gb-wb-section"},(0,r.createElement)("div",{className:"gb-wb-sec-head"},(0,r.createElement)("h3",{id:m},l("This device")),b&&ue(h("Return to workbench"),u||s,{className:"gb-wb-btn-xs",disabled:ne})),(x||ge)&&(0,r.createElement)("div",{className:"gb-wb-card"},x,ge&&(0,r.createElement)("details",{className:x?"gb-wb-disclosure gb-wb-card-disclosure":"gb-wb-disclosure gb-wb-card-disclosure gb-wb-card-disclosure-only"},(0,r.createElement)("summary",null,(0,r.createElement)(G,{name:"sliders",size:15}),(0,r.createElement)("span",null,l(X?"Access granted by invitation":"Access to this workbench"))),(0,r.createElement)("div",{className:"gb-wb-access"},(0,r.createElement)(et,{result:$}),(0,r.createElement)("p",{className:"gb-wb-muted"},h("Paired workbenches can read conversations, send messages, and create or comment on work items.")),!X&&$.value&&($.value.on?ue(h("Create workbench invitation"),()=>ie(async()=>{let F=await $e("phone-pair",{scope:"workbench"});_(!1),J(F.pairing)}),{className:"gb-wb-btn-sm",disabled:ne}):ue(h("Enable team link"),()=>ie(async()=>{await $e("phone-set",{on:!0}),p(F=>F+1)}),{className:"gb-wb-btn-sm",disabled:ne})),L&&(0,r.createElement)("div",{className:"gb-wb-review"},(0,r.createElement)("label",null,h("One-time invitation"),(0,r.createElement)("input",{type:"password",value:L.uri,readOnly:!0,autoComplete:"off",onFocus:F=>F.target.select()})),(0,r.createElement)("code",null,L.fingerprint),ue(E?h("Copied"):h("Copy"),()=>ie(async()=>{if(!await Lt(L.uri))throw new Error(h("Could not copy the invitation. Select and copy the field instead."));_(!0)}),{className:"gb-wb-btn-xs",disabled:ne})),pe.length>0&&(0,r.createElement)("ul",{className:"gb-wb-incoming-list"},pe.map(F=>(0,r.createElement)("li",{key:F.id},(0,r.createElement)("div",{className:"gb-wb-peer-row"},(0,r.createElement)("strong",null,F.name||F.id),ue(h("Revoke access"),()=>M({peer:F,incoming:!0}),{className:"gb-wb-btn-xs",disabled:ne})),typeof F.botManagement=="boolean"&&ue(h(F.botManagement?"Revoke Bot management":"Allow Bot management"),()=>M({peer:F,incoming:!0,management:!0}),{className:"gb-wb-btn-xs",disabled:ne}),V?.incoming&&q(F)))))))),(c||y)&&(0,r.createElement)("div",{className:"gb-wb-section"},(0,r.createElement)("div",{className:"gb-wb-sec-head"},(0,r.createElement)("h3",{id:Ce?void 0:m},l("More connections"))),(0,r.createElement)("div",{className:"gb-wb-card gb-wb-tools"},c&&ue((0,r.createElement)(r.Fragment,null,(0,r.createElement)("span",{className:"gb-wb-device-icon gb-wb-tool-icon"},(0,r.createElement)(G,{name:"terminal",size:16})),(0,r.createElement)("span",{className:"gb-wb-tool-copy"},(0,r.createElement)("strong",null,l("Standalone devices")),(0,r.createElement)("span",{className:"gb-wb-tool-desc"},l("Connect to standalone Computer Host desktops and terminals"))),(0,r.createElement)("span",{className:"gb-wb-tool-chevron"},(0,r.createElement)(G,{name:"right",size:15}))),c,{className:"gb-wb-tool-row","aria-label":l("Standalone devices"),disabled:ne}),y&&ue((0,r.createElement)(r.Fragment,null,(0,r.createElement)("span",{className:"gb-wb-device-icon gb-wb-tool-icon"},(0,r.createElement)(G,{name:"board",size:16})),(0,r.createElement)("span",{className:"gb-wb-tool-copy"},(0,r.createElement)("strong",null,l("Worker cluster")),(0,r.createElement)("span",{className:"gb-wb-tool-desc"},l("Manage remote worker nodes and dispatch board tasks"))),(0,r.createElement)("span",{className:"gb-wb-tool-chevron"},(0,r.createElement)(G,{name:"right",size:15}))),y,{className:"gb-wb-tool-row","aria-label":l("Worker cluster"),disabled:ne}))))))}function Yn(e=!0,n){let[t,a]=(0,r.useState)(null),[o,i]=(0,r.useState)(0),[s,c]=(0,r.useState)(0),[y,x]=(0,r.useState)(null),[b,u]=(0,r.useState)(""),[v,m]=(0,r.useState)(""),g=(0,r.useRef)(null),p=(0,r.useRef)(null),k=!!n,S=n?.peerId,B=n?.location,I=(0,r.useCallback)(M=>je({action:"list"},M),[]),L=!k||t?.id===S?t:null,J=L?.id,se=(0,r.useCallback)((M,te,ie,ne)=>je({action:"machine",id:J,method:M,payload:te,viewId:ie},ne,M==="session.close"),[J]),ce=Ve(e||L||S?I:null,o,Xe()?8e3:0);(0,r.useLayoutEffect)(()=>()=>g.current?.abort(),[]);let H=()=>i(M=>M+1),P=(0,r.useCallback)(()=>{g.current?.abort(),g.current=null,x(null),u("")},[]),E=()=>{P(),a(null),H()},_=async M=>{let te=ce.value?.find(q=>q.id===M);if(!te||M===J||g.current)return;let ie=new AbortController,ne=()=>!ie.signal.aborted&&(!k||window.location.href===B);g.current=ie,u(""),x(te);try{let q=await je({action:"open",id:M},ie.signal);if(ne())return p.current?.abort(),a(q),n?.onSelected(q),q}catch(q){ne()&&u(Ke(q))}finally{g.current===ie&&(g.current=null,x(null))}};(0,r.useLayoutEffect)(()=>{if(!k)return;if(m(""),!S){a(null);return}if(S===t?.id)return;let M=new AbortController;return p.current=M,je({action:"open",id:S},M.signal).then(te=>{M.signal.aborted||a(te)},te=>{M.signal.aborted||m(Ke(te))}),()=>{M.abort(),p.current=null}},[k,S,t?.id,s]),(0,r.useLayoutEffect)(()=>{k&&P()},[k,B,P]);let ee=M=>{k&&window.location.href!==B||(P(),p.current?.abort(),a(M),n?.onSelected(M),H())},$=[...ce.value||[]];return L&&!$.some(M=>M.id===J)&&$.push(L),{selectedPeer:L&&$.find(M=>M.id===J),choices:$,peers:ce,opening:y,error:b,restoreError:v,open:_,paired:ee,cancelOpening:P,clear:E,refreshPeers:H,callMachine:se,retry:()=>c(M=>M+1)}}function Jn({selection:e,close:n,onSelected:t,...a}){let{peers:o,opening:i,open:s,error:c,refreshPeers:y,paired:x,selectedPeer:b}=e,u=(0,r.useRef)(!1);return(0,r.useEffect)(()=>(u.current=!0,()=>{u.current=!1}),[]),(0,r.createElement)(Re,{title:l("Remote Access"),close:n,closeLabel:h("Close"),wide:!0},(0,r.createElement)("style",null,xt),(0,r.createElement)("div",{className:"gb-workbenches"},(0,r.createElement)(Vn,{...a,peers:o,opening:i,connectionError:c,refreshPeers:y,close:n,activePeer:b,open:async v=>{await s(v)&&t?.()},paired:v=>{u.current&&(x(v),t?.())}})))}function Zt({close:e,launchDesktop:n,launchCluster:t,renderSessions:a,localSessions:o}){let i=Yn(),[s,c]=(0,r.useState)(!1),[y,x]=(0,r.useState)("team"),{selectedPeer:b,choices:u,opening:v,error:m,open:g,clear:p,callMachine:k}=i;return s&&b&&a?a({workbench:b,callWorkbench:k,close:e,back:()=>c(!1)}):b?(0,r.createElement)(Re,{title:l("Remote Workbench"),close:e,closeLabel:h("Close"),wide:!0},(0,r.createElement)("style",null,xt),(0,r.createElement)("div",{className:"gb-workbenches"},(0,r.createElement)(Kn,{key:b.id,peer:b,peers:u,tab:y,setTab:x,manage:p,local:e,opening:v,open:g,error:m,launchSessions:a&&(()=>c(!0))}))):(0,r.createElement)(Jn,{selection:i,close:e,launchDesktop:n,launchCluster:t,localSessions:o})}var d=Se(Ie(),1);var Le=Se(Ie(),1);function it({text:e,cancel:n,confirm:t}){let a=(0,Le.useRef)(null);return(0,Le.useLayoutEffect)(()=>{let o=document.activeElement,i=a.current;return i.showModal(),()=>{i.close(),o?.isConnected&&o.focus()}},[]),(0,Le.createElement)("dialog",{ref:a,className:"gb-machine-confirm",role:"alertdialog","aria-modal":!0,"aria-label":e,onCancel:o=>{o.preventDefault(),o.stopPropagation(),n()}},(0,Le.createElement)("p",null,e),(0,Le.createElement)("button",{type:"button",onClick:n},l("Cancel")),(0,Le.createElement)("button",{type:"button",className:"gb-machine-primary",onClick:t},l("Continue")))}var O=Se(Ie(),1);var qe=(e,n,t={})=>(0,O.createElement)("button",{type:"button",onClick:n,...t},l(e)),Xn={status:"Could not read host status.",enable:"Could not enable remote access. Check the relay and try again.",disable:"Could not turn off remote access.","cancel-disable":"Could not cancel the pending stop.",pair:"Could not create a pairing link.","open-permissions":"Could not open the permissions app."};function Qt(e,n){let t=typeof e=="string"?e:e?.message||"";return/secure (?:wss )?relay|relay path|Invalid (?:Computer Host relay|URL)/iu.test(t)?"Enter a secure WebSocket relay ending in /v1/link.":t.includes("standalone foreground Computer Host")?"Stop the standalone foreground host before enabling management in Godbot.":/different login service|unrecognized Computer Host login service|Several standalone Computer Host services/iu.test(t)?"Another service manages this host. Check your existing Computer Host installation.":/another publisher|signature is invalid|signed package|verified Mac video encoder|encoder verification failed/iu.test(t)?"Godbot could not verify the installed host components.":t.includes("Another Godbot profile")?"Another Godbot profile is changing this host. Try again shortly.":n}function en({client:e,heading:n}){let[t,a]=(0,O.useState)(null),[o,i]=(0,O.useState)(""),[s,c]=(0,O.useState)(""),[y,x]=(0,O.useState)(""),[b,u]=(0,O.useState)(0),[v,m]=(0,O.useState)(!1),[g,p]=(0,O.useState)(!1),k=(0,O.useRef)(0),S=(0,O.useRef)(!1),B=(0,O.useRef)(!1),I=(0,O.useRef)(!1),L=(0,O.useRef)(null);function J(){L.current=null,u(0),m(!1)}async function se(q,be={}){if(B.current)return;B.current=!0;let pe=++k.current;c(q),x(""),(q==="pair"||q==="disable")&&J();try{let{offer:X,...oe}=await e.machineHost({action:q,...be});if(!S.current||pe!==k.current)return;if(a(oe),(!I.current||oe.enabled||oe.running)&&(i(oe.relay||""),I.current=!1),(!oe.online||oe.pendingAction==="disable")&&J(),q==="pair"&&!document.hidden){if(typeof X?.uri!="string"||!X.uri.startsWith("godbot://computer-pair?")||!Number.isSafeInteger(X.expiresAt)||X.expiresAt<=Date.now())throw new Error;L.current=X,u(X.expiresAt)}}catch(X){S.current&&pe===k.current&&x(Qt(X,Xn[q]))}finally{S.current&&pe===k.current&&(B.current=!1,c(""))}}(0,O.useEffect)(()=>{S.current=!0,se("status");let q=()=>{document.hidden&&J()};return document.addEventListener("visibilitychange",q),()=>{S.current=!1,++k.current,B.current=!1,L.current=null,document.removeEventListener("visibilitychange",q)}},[e]),(0,O.useEffect)(()=>{if(!t?.headlessManage||s||t.online&&t.pendingAction!=="disable"||!t.managed)return;let q=setTimeout(()=>{se("status")},2e3);return()=>clearTimeout(q)},[t,s]),(0,O.useEffect)(()=>{if(!b)return;let q=setTimeout(J,Math.max(0,b-Date.now()));return()=>clearTimeout(q)},[b]);async function ce(){let q=L.current;if(!q||q.expiresAt<=Date.now())return J();try{await navigator.clipboard.writeText(q.uri),S.current&&L.current===q&&(m(!0),x(""))}catch{S.current&&L.current===q&&x("Allow clipboard access in this browser and try again.")}}let H=t?.enabled&&t.managed!==!1,P=t?.pendingAction==="disable"||t?.managed&&!t.enabled,E=t?.pendingAction==="enable"||t?.enabled&&t.managed===!1,_=t?.running&&!t.managed&&!E,ee=!!s,$=P?"Waiting to turn off remote access":E?"Waiting to enable remote access":H?t.online?"Online for paired devices":t.running?"Connecting to the relay":"Host stopped":_?"Standalone host is running":"Remote access is off",V=t?.headless===!0,M=!V||t?.headlessManage===!0,te=M&&!P&&!E&&(!H||!t.running),ie=(H||V&&_)&&!E&&!P&&t?.online,ne=t?.online?"ready":H||E||P?"pending":"off";return(0,O.createElement)("section",{className:"gb-local-host","aria-label":l("This device")},(0,O.createElement)("div",{className:"gb-machine-title"},(0,O.createElement)("div",{className:"gb-machine-header-identity"},(0,O.createElement)("span",{className:"gb-machine-card-icon","data-ready":t?.online||void 0},(0,O.createElement)(G,{name:"sliders",size:19})),(0,O.createElement)("div",{className:"gb-machine-header-copy"},(0,O.createElement)("h3",{tabIndex:-1,ref:n},l("This device")))),qe("Check again",()=>se("status"),{className:"gb-machine-btn-xs",disabled:ee})),y&&(0,O.createElement)("p",{role:"alert",className:"gb-error"},l(y)),!t&&!y&&(0,O.createElement)("p",{role:"status",className:"gb-machine-muted"},l("Checking\u2026")),t&&!t.supported&&(0,O.createElement)("div",{className:"gb-machine-ready"},(0,O.createElement)("p",{className:"gb-machine-muted"},l("Hosting with this Godbot installation requires a Mac with Apple silicon. You can still connect to another computer."))),t?.supported&&(0,O.createElement)("div",{className:"gb-local-host-body"},(0,O.createElement)("div",{className:"gb-machine-ready"},(0,O.createElement)("h4",{role:"status",className:"gb-local-host-lifecycle","data-state":ne},l(s==="enable"?"Preparing the host\u2026":s==="disable"?"Turning off remote access\u2026":$)),(0,O.createElement)("p",{className:"gb-machine-muted"},l(V?M?"Paired devices can request terminal sessions on this computer.":"The headless Computer Host accepts terminal requests. Use godbot computer to start or stop it.":_?"Godbot can manage the existing host with its current relay and paired devices.":"Pair a device to request a desktop or terminal session on this Mac.")),M&&(0,O.createElement)("form",{className:"gb-local-host-form",onSubmit:q=>{q.preventDefault(),!ee&&te&&o.trim()&&se("enable",{relay:o.trim()})}},(0,O.createElement)("label",{className:"gb-machine-field"},(0,O.createElement)("span",null,l("Relay server")),(0,O.createElement)("input",{type:"url",value:o,required:!0,readOnly:!te||t.running,disabled:ee,autoComplete:"off",spellCheck:!1,dir:"ltr",placeholder:"wss://relay.example.org/v1/link",onChange:q=>{I.current=!0,i(q.target.value)}})),(0,O.createElement)("div",{className:"gb-local-host-actions"},te&&(0,O.createElement)("button",{type:"submit",disabled:ee||!o.trim(),className:"gb-machine-primary"},l(_?"Manage with Godbot":H?"Start host":"Enable remote access")),E&&!H&&qe("Cancel request",()=>se("disable"),{disabled:ee}),V&&P&&qe("Cancel request",()=>se("cancel-disable"),{disabled:ee}),H&&qe("Turn off remote access",()=>p(!0),{disabled:ee}))),t.busy&&(0,O.createElement)("small",null,l("A remote session is active or awaiting approval.")),t.updatePending&&!E&&!P&&(0,O.createElement)("small",null,l("A host update is pending.")),t.error&&!y&&(0,O.createElement)("p",{role:"alert",className:"gb-error"},l(Qt(t.error,"Godbot could not finish host setup.")))),H&&!V&&(0,O.createElement)("div",{className:"gb-machine-ready"},(0,O.createElement)("div",{className:"gb-machine-ready-head"},(0,O.createElement)("h4",null,l("Permissions")),qe("Open macOS permissions",()=>se("open-permissions"),{className:"gb-machine-btn-xs",disabled:ee||E||!t.running||!t.installed})),(0,O.createElement)("dl",{className:"gb-machine-stats gb-local-host-perm-grid"},[["Screen Recording",t.desktop],["Accessibility",t.control]].map(([q,be])=>(0,O.createElement)("div",{key:q,className:"gb-local-host-permission"},(0,O.createElement)("dt",null,l(q)),(0,O.createElement)("dd",{"data-ready":t.running&&be||void 0},l(t.running?be?"Available now":"Unavailable now":"Not checked")))))),ie&&(0,O.createElement)("div",{className:"gb-machine-ready"},(0,O.createElement)("h4",null,l("Pair another device")),(0,O.createElement)("p",{className:"gb-machine-muted"},l("On the other device, open Remote Access and paste the pairing link.")),t.fingerprint&&(0,O.createElement)("p",{className:"gb-machine-muted"},l("Host fingerprint")," \xB7 ",(0,O.createElement)("code",null,t.fingerprint)),b?(0,O.createElement)("div",{className:"gb-local-host-actions"},qe("Copy pairing link",ce,{disabled:ee,className:"gb-machine-primary"}),(0,O.createElement)("span",{role:"status",className:"gb-machine-muted"},v?l("Copied")+" \xB7 ":"",l("Expires at {time}",{time:new Date(b).toLocaleTimeString()}))):(0,O.createElement)("div",{className:"gb-local-host-actions"},qe("Create pairing link",()=>se("pair"),{disabled:ee,className:"gb-machine-primary"})))),g&&(0,O.createElement)(it,{text:l("Turn off remote access? Current sessions can finish."),cancel:()=>p(!1),confirm:()=>{p(!1),se("disable")}}))}var A=Se(Ie(),1);var tn="workbench-frames-v1";function nn(e,n,t,a){let o=new AbortController,i={signal:o.signal,timeoutMs:5e3},s=[],c,y=!1,x=0,b=Date.now()+12e3;function u(){o.abort(),clearTimeout(c),s.length=0}function v(k){o.signal.aborted||(u(),a(k))}async function m(){try{let k=Date.now(),S=await e("desktop.frame",{sessionId:n,after:x},i);if(o.signal.aborted)return;if(S.jpeg){let{sequence:B,width:I,height:L,jpeg:J}=S;if(!B||!I||!L||!Number.isSafeInteger(B)||B<=x||I<2||I>1280||L<2||L>1280||J.length>349528)throw new Error("The host returned an invalid desktop frame");x=B,t("data:image/jpeg;base64,"+J,{sequence:B,width:I,height:L,jpeg:J})}else if(!x&&Date.now()>b)throw new Error("The host did not deliver a desktop frame");c=setTimeout(m,Math.max(0,130-(Date.now()-k)))}catch(k){v(k)}}async function g(){y=!0;try{for(;!o.signal.aborted&&s.length;)await e("desktop.input",{sessionId:n,input:s.shift()},i)}catch(k){s.length=0;let S=k?.code;S!=="SCOPE_DENIED"&&S!=="CONTROL_UNAVAILABLE"&&v(k)}finally{y=!1}}function p(k){if(!o.signal.aborted){if(k.type==="move"&&s.at(-1)?.type==="move"){s[s.length-1]=k;return}if(s.length>=64){v(new Error("Desktop input could not keep up with the connection"));return}s.push(k),y||g()}}return m(),{close:u,send:p}}function an({rpc:e,session:n,onEnd:t,control:a,requestControl:o,canControl:i,relayOnly:s,targetName:c,disconnect:y,permissionHint:x}){let b=(0,A.useRef)(null),u=(0,A.useRef)(null),v=(0,A.useRef)(null),m=(0,A.useRef)(null),g=(0,A.useRef)(null),p=(0,A.useRef)(null),k=(0,A.useRef)(!1),S=(0,A.useRef)(0),B=(0,A.useRef)(!1),[I,L]=(0,A.useState)([]),[J,se]=(0,A.useState)(""),[ce,H]=(0,A.useState)("Connecting to display\u2026"),[P,E]=(0,A.useState)(null),[_,ee]=(0,A.useState)(1),[$,V]=(0,A.useState)(!1),[M,te]=(0,A.useState)(!1),[ie,ne]=(0,A.useState)(""),[q,be]=(0,A.useState)("balanced"),[pe,X]=(0,A.useState)(),oe=n.desktopTransport===tn;B.current=a,(0,A.useEffect)(()=>{if(oe)return;let C=!0;return e("desktop.displays",{}).then(({displays:U})=>{if(C){if(!U.length){t("No graphical display is available");return}L(U),se(U[0].id)}}).catch(U=>{C&&t(U.message)}),()=>{C=!1}},[e,t,oe]),(0,A.useEffect)(()=>{if(!oe)return;let C=nn(e,n.sessionId,(U,{width:w,height:T})=>{X(U),E({Transport:"Relay",Codec:"JPEG",Resolution:w+" \xD7 "+T})},U=>t(U.message||String(U)));return g.current=C,()=>{k.current=!1,g.current=null,C.close()}},[oe,e,t,n.sessionId]);let fe=I.find(C=>C.id===J);(0,A.useEffect)(()=>{if(!fe)return;let C=n.iceServers||[],U=C.some(K=>[K.urls].flat().some(ve=>/^turns?:/i.test(ve)));if(s&&!U){H("Waiting for TURN credentials from the computer"),E(null);let K=setTimeout(()=>t(l("TURN is unavailable. Configure TURN on the computer or turn off Require TURN.")),12e3);return()=>clearTimeout(K)}let w=new RTCPeerConnection({iceServers:C,iceTransportPolicy:s?"relay":"all"}),T=b.current;p.current=w,k.current=!1;let R=++S.current,j=[],W=[],re=!0,he=!1,we=!1,_e=Promise.resolve(),Je=0,N,z,Y;H(fe.id==="portal"?"Select a screen on the Linux computer":"Connecting to display\u2026"),E(null),ee(1);function ae(K){re&&(re=!1,k.current=!1,T.srcObject=null,t(K.message||String(K)))}let ye=K=>(_e=_e.then(()=>{if(re)return e("desktop.signal",{displayId:fe.id,generation:R,...K.type==="offer"&&{quality:q},signal:K})}),_e),De=w.createDataChannel("godbot-input-v1",{ordered:!0});m.current=De,w.addTransceiver("video",{direction:"recvonly"}),w.ontrack=K=>{re&&(T.srcObject=K.streams[0]||new MediaStream([K.track]))};let Fe=()=>{!re||!T.videoWidth||(k.current=!0,clearTimeout(N),H("Live desktop"))};T.requestVideoFrameCallback?z=T.requestVideoFrameCallback(Fe):T.onplaying=Fe,w.onicecandidate=K=>{if(!re||!K.candidate)return;let ve={type:"candidate",candidate:K.candidate.toJSON()};he?ye(ve).catch(ae):j.push(ve)},w.onconnectionstatechange=()=>{if(!re)return;let K=w.connectionState;(K==="closed"||k.current&&(K==="failed"||K==="disconnected"))&&ae(new Error("Desktop connection ended"))};async function Me(){if(await w.setLocalDescription(await w.createOffer()),!!re&&(await ye({type:"offer",sdp:w.localDescription.sdp}),!!re)){he=!0,H("Connecting to display\u2026"),N=setTimeout(()=>{k.current||ae(new Error("The host did not deliver a desktop frame"))},25e3);for(let K of j)await ye(K);for(;re;){let K=await e("desktop.poll",{generation:R,cursor:Je,waitMs:1e3});if(!re)return;Je=K.cursor;for(let ve of K.signals)if(ve.type==="answer"&&!we){await w.setRemoteDescription({type:"answer",sdp:ve.sdp}),we=!0;for(let He of W)await w.addIceCandidate(He)}else ve.type==="candidate"&&ve.candidate&&(we?await w.addIceCandidate(ve.candidate):W.push(ve.candidate))}}}let ze=setInterval(async()=>{if(w.connectionState==="connected")try{let K=await w.getStats(),ve=[...K.values()].find(Te=>Te.type==="transport"&&Te.selectedCandidatePairId),He=K.get(ve?.selectedCandidatePairId)||[...K.values()].find(Te=>Te.type==="candidate-pair"&&Te.nominated&&Te.state==="succeeded"),ke=[...K.values()].find(Te=>Te.type==="inbound-rtp"&&Te.kind==="video");if(!re||!He)return;let xn=[He.localCandidateId,He.remoteCandidateId].some(Te=>K.get(Te)?.candidateType==="relay"),nt=ke?.timestamp-Y?.timestamp,ct=ke?.bytesReceived-Y?.bytesReceived,Rt=ke?.id&&ke.id===Y?.id,Pt=Rt&&Number.isFinite(nt)&&nt>0&&Number.isFinite(ct)&&ct>=0?Math.round(ct*8/nt):void 0;(!Rt||nt>0)&&(Y=ke);let dt=ke?.framesDropped;E({Transport:xn?"TURN relay":"Direct",Resolution:ke?.frameWidth&&ke.frameWidth+" \xD7 "+ke.frameHeight,"Frame rate":Number.isFinite(ke?.framesPerSecond)&&ke.framesPerSecond+" fps","Video bitrate":Pt===void 0?void 0:Pt+" kbps","Dropped frames":Number.isSafeInteger(dt)&&dt>=0?String(dt):void 0,"Round-trip time":Number.isFinite(He.currentRoundTripTime)&&Math.round(He.currentRoundTripTime*1e3)+" ms",Codec:K.get(ke?.codecId)?.mimeType})}catch{}},1500);return Me().catch(ae),()=>{re=!1,clearInterval(ze),clearTimeout(N),z!==void 0&&T.cancelVideoFrameCallback(z),k.current=!1,p.current=null,De.close(),w.close(),T.onplaying=null,T.srcObject=null,m.current=null}},[fe,e,t,n.sessionId,n.iceGeneration,s,q]);function de(C,U={}){if(oe){B.current&&k.current&&g.current?.send({type:C,...U});return}let w=m.current;!B.current||!k.current||p.current?.connectionState!=="connected"||!fe||w?.readyState!=="open"||C==="move"&&w.bufferedAmount>16384||w.send(JSON.stringify({type:C,displayId:fe.id,revision:fe.revision,...U}))}function ge(C){let U=b.current,w=U.getBoundingClientRect(),T=oe?U.naturalWidth:U.videoWidth,R=oe?U.naturalHeight:U.videoHeight;if(!T||!w.width)return null;let j=Math.min(w.width/T,w.height/R),W=T*j,re=R*j,he=(C.clientX-w.left-(w.width-W)/2)/W,we=(C.clientY-w.top-(w.height-re)/2)/re;return he>=0&&he<=1&&we>=0&&we<=1?{x:he,y:we}:null}function Ce(C,U,w){if(!a||!(U==="button"&&w)&&document.activeElement!==b.current)return;let T=ge(C);if(!T){U==="button"&&!w&&de("reset");return}U==="button"&&w&&(C.currentTarget.focus(),C.currentTarget.setPointerCapture?.(C.pointerId)),C.preventDefault(),de(U,{...T,...U==="button"?{button:C.button,down:w}:{}})}function F(C,U){if(!(!a||C.isComposing)){if(C.code==="Escape"||C.code==="Space"&&C.ctrlKey&&C.altKey){C.preventDefault(),C.stopPropagation(),de("reset"),v.current?.focus();return}C.preventDefault(),C.stopPropagation(),de("key",{code:C.code,down:U})}}return(0,A.useEffect)(()=>{let C=b.current,U=T=>{if(!a||document.activeElement!==C)return;let R=ge(T);R&&(T.preventDefault(),de("wheel",{...R,dx:oe?Math.max(-2e3,Math.min(2e3,T.deltaX)):T.deltaX,dy:oe?Math.max(-2e3,Math.min(2e3,T.deltaY)):T.deltaY}))},w=()=>{de("reset"),document.activeElement===C&&v.current?.focus()};return C.addEventListener("wheel",U,{passive:!1}),window.addEventListener("blur",w),()=>{C.removeEventListener("wheel",U),window.removeEventListener("blur",w)}},[a,fe,oe]),(0,A.useEffect)(()=>{let C=()=>V(document.fullscreenElement===u.current);return document.addEventListener("fullscreenchange",C),()=>document.removeEventListener("fullscreenchange",C)},[]),(0,A.createElement)("section",{className:"gb-machine-desktop",ref:u},(0,A.createElement)("div",{className:"gb-machine-bar"},$&&(0,A.createElement)("strong",null,c),(0,A.createElement)("strong",{role:"status"},l(ce)),(ce==="Select a screen on the Linux computer"||ce==="Waiting for TURN credentials from the computer")&&(0,A.createElement)("button",{onClick:()=>t(l("Request canceled"))},l("Cancel request")),oe?(0,A.createElement)("span",null,l("Primary display")):(0,A.createElement)("select",{"aria-label":l("Display"),value:J,onChange:C=>se(C.target.value)},I.map(C=>(0,A.createElement)("option",{key:C.id,value:C.id},C.name))),(0,A.createElement)("select",{"aria-label":l("Zoom"),value:_,onChange:C=>ee(+C.target.value)},[1,1.5,2].map(C=>(0,A.createElement)("option",{key:C,value:C},C===1?l("Fit"):C+"\xD7"))),(0,A.createElement)("button",{disabled:!document.fullscreenEnabled,onClick:()=>{($?document.exitFullscreen():u.current.requestFullscreen()).catch(()=>{})}},$?l("Exit fullscreen"):l("Fullscreen"))),(0,A.createElement)("div",{className:"gb-machine-video-window"},(0,A.createElement)(oe?"img":"video",{ref:b,...oe?{src:pe,alt:l("Remote desktop"),draggable:!1,onLoad:()=>{k.current=!0,H("Live desktop")},onError:()=>t("The host returned an invalid desktop frame")}:{muted:!0,autoPlay:!0,playsInline:!0},tabIndex:0,"aria-label":l("Remote desktop"),style:{width:_*100+"%",height:_*100+"%"},onContextMenu:C=>C.preventDefault(),onPointerDown:C=>Ce(C,"button",!0),onPointerUp:C=>Ce(C,"button",!1),onPointerMove:C=>Ce(C,"move"),onPointerCancel:()=>de("reset"),onKeyDown:C=>F(C,!0),onKeyUp:C=>F(C,!1),onBlur:()=>de("reset")})),(0,A.createElement)("div",{className:"gb-machine-bar"},(0,A.createElement)("strong",{role:"status"},a?l("You have control"):l("View only")),(0,A.createElement)("button",{ref:v,onClick:()=>te(!M)},l("Session details")),(0,A.createElement)("button",{className:"gb-machine-primary",onClick:o,disabled:!a&&!n.controlPending&&(!i||ce!=="Live desktop"),title:i?void 0:x||l("The target has not granted OS input permission")},a?l("Release control"):n.controlPending?l("Cancel control request"):l("Request control")),$&&(0,A.createElement)("button",{type:"button",onClick:y},l("Disconnect"))),!i&&(0,A.createElement)("p",null,x||l("The target has not granted OS input permission")),a&&(0,A.createElement)("p",null,l("Click the desktop to operate it. Escape or Ctrl+Alt+Space returns to the toolbar.")),n.controlReason==="INPUT_DENIED"&&!a&&!n.controlPending&&(0,A.createElement)("p",{role:"status"},l("Control declined on the computer. You can keep viewing.")),n.controlPending&&(0,A.createElement)("p",{role:"status"},l(n.controlPrompt==="system"?"Approve keyboard and pointer sharing in the system dialog on the computer":"Waiting for input approval on the computer")),M&&(0,A.createElement)("div",{className:"gb-machine-details"},(0,A.createElement)("dl",{className:"gb-machine-stats"},...["Transport","Resolution","Frame rate","Video bitrate","Dropped frames","Round-trip time","Codec"].flatMap(C=>{let U=P?.[C],w=C==="Transport"&&U?l(U):U;return[(0,A.createElement)("dt",{key:C},l(C)),(0,A.createElement)("dd",{key:C+"-value"},w||l("Not available"))]})),!oe&&(0,A.createElement)("label",null,l("Stream quality")," ",(0,A.createElement)("select",{value:q,onChange:C=>be(C.target.value)},(0,A.createElement)("option",{value:"balanced"},l("Balanced")),(0,A.createElement)("option",{value:"low"},l("Bandwidth saver"))))),a&&M&&(0,A.createElement)("div",{className:"gb-machine-bar",role:"group","aria-label":l("Send shortcut")},(0,A.createElement)("span",null,l("Send shortcut")),...[["Alt+Tab","AltLeft","Tab"],["Ctrl+C","ControlLeft","KeyC"],["\u2318+Space","MetaLeft","Space"]].map(([C,U,w])=>(0,A.createElement)("button",{key:C,onClick:()=>{de("key",{code:U,down:!0}),de("key",{code:w,down:!0}),de("key",{code:w,down:!1}),de("key",{code:U,down:!1})}},C))),a&&(0,A.createElement)("form",{onSubmit:C=>{C.preventDefault(),ie&&(de("text",{text:ie}),ne(""))}},(0,A.createElement)("input",{"aria-label":l("Send composed text"),placeholder:l("Send composed text"),value:ie,maxLength:oe?128:1024,onChange:C=>ne(C.target.value)}),(0,A.createElement)("button",{className:"gb-machine-send-text",disabled:!ie},l("Send text"))))}var rn=`.gb-modal:has(.gb-machines) {
  --gb-modal-width: 66rem;
  color: var(--bt-ink);
  background: var(--bt-main);
  border: 1px solid var(--bt-line-2);
}

.gb-modal:has(.gb-machines) .gb-modal-head {
  background: var(--bt-card);
  padding: 13px var(--gb-modal-gutter);
}

.gb-modal:has(.gb-machines) .gb-modal-body {
  padding: 0;
  overflow: auto;
}

.gb-machines {
  --gb-machine-control-line: var(--bt-line-2);
  display: grid;
  grid-template-columns: minmax(232px, 260px) minmax(0, 1fr);
  min-height: min(64vh, 580px);
  color: var(--bt-ink);
  font: var(--bt-font);
}

.gb-machines[data-workbench] {
  grid-template-columns: minmax(0, 1fr);
  grid-template-rows: 1fr;
}

.gb-machines h3 {
  font-size: 18px;
  font-weight: 600;
  line-height: 1.3;
  letter-spacing: -0.01em;
  margin: 0;
}

.gb-machines h4 {
  font-size: 14.5px;
  font-weight: 600;
  line-height: 1.35;
  margin: 0;
}

.gb-machines p {
  font-size: 13.5px;
  line-height: 1.55;
  margin: 0;
}

.gb-machine-muted {
  color: var(--bt-ink-2);
}

.gb-machines button,
.gb-machines select {
  display: inline-flex;
  align-items: center;
  justify-content: center;
  gap: 6px;
  min-height: 34px;
  cursor: pointer;
  color: inherit;
  background: var(--bt-card);
  border: 0.5px solid var(--gb-machine-control-line);
  border-radius: 9px;
  padding: 5px 13px;
  font: inherit;
  font-size: 13px;
  font-weight: 500;
  transition: background-color 0.12s ease, border-color 0.12s ease, color 0.12s ease, opacity 0.12s ease;
}

.gb-machines button:hover:not(:disabled) {
  background: var(--bt-hover);
}

.gb-machines .gb-machine-btn-xs {
  min-height: 29px;
  padding: 3px 10px;
  border-radius: 8px;
  font-size: 12px;
}

.gb-machines button:disabled {
  opacity: 0.48;
  cursor: default;
}

.gb-machines button:focus-visible,
.gb-machines select:focus-visible,
.gb-machines input:focus-visible {
  outline: 2px solid var(--bt-accent);
  outline-offset: 2px;
}

/* Sidebar navigation rail */
.gb-machine-list {
  background: color-mix(in srgb, var(--bt-sidebar) 90%, var(--bt-main));
  padding: 14px 10px;
  border-inline-end: 0.5px solid var(--bt-line);
  display: flex;
  flex-direction: column;
  gap: 3px;
  min-width: 0;
  overflow-y: auto;
  overflow-x: hidden;
  scrollbar-width: thin;
}

.gb-machine-wide-nav {
  display: grid;
  min-width: 0;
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
  overflow-y: auto;
  overflow-x: hidden;
}

.gb-machine-drawer::backdrop {
  background: #10171266;
}

.gb-machine-drawer .gb-machine-list {
  border: 0;
  padding: 4px 0 10px;
}

.gb-machine-list-rule {
  height: 0.5px;
  margin: 8px 6px;
  background: var(--bt-line);
  flex: none;
}

.gb-machine-list-title,
.gb-machine-title,
.gb-machine-bar,
.gb-machine-buttons,
.gb-machine-ready-head {
  display: flex;
  align-items: center;
  justify-content: space-between;
  gap: 8px 12px;
  flex-wrap: wrap;
}

.gb-machine-list-title {
  padding: 2px 6px 6px;
  flex-wrap: nowrap;
}

.gb-machine-list-title > strong {
  font-size: 11.5px;
  font-weight: 600;
  color: var(--bt-ink-2);
  letter-spacing: 0.01em;
  overflow: hidden;
  text-overflow: ellipsis;
  white-space: nowrap;
}

.gb-machines .gb-machine-add-btn {
  flex: none;
  width: 28px;
  height: 28px;
  min-height: 28px;
  padding: 0;
  border-radius: 8px;
  border-color: var(--bt-line-2);
  background: var(--bt-card);
  color: var(--bt-ink-2);
  box-shadow: var(--bt-card-shadow);
}

.gb-machines .gb-machine-add-btn:hover:not(:disabled) {
  background: var(--bt-hover);
  color: var(--bt-ink);
}

.gb-machine-list > button {
  display: flex;
  align-items: center;
  justify-content: flex-start;
  gap: 10px;
  width: 100%;
  min-width: 0;
  min-height: 40px;
  padding: 8px 10px;
  border-radius: 10px;
  text-align: start;
  white-space: normal;
  background: transparent;
  border-color: transparent;
  box-shadow: none;
}

.gb-machine-list > button:hover:not(:disabled) {
  background: var(--bt-hover);
}

.gb-machine-list > button.selected {
  background: var(--bt-nav-thumb-bg, var(--bt-card));
  border-color: var(--bt-line);
  box-shadow: var(--bt-nav-thumb-shadow, var(--bt-card-shadow));
}

.gb-machine-nav-icon {
  display: grid;
  place-items: center;
  flex: none;
  width: 32px;
  height: 32px;
  border-radius: 8px;
  background: color-mix(in srgb, var(--bt-card) 82%, var(--bt-hover));
  color: var(--bt-ink-2);
  box-shadow: inset 0 0 0 0.5px var(--bt-line);
}

.gb-machine-nav-icon[data-online],
.gb-machine-list > button.selected .gb-machine-nav-icon {
  background: color-mix(in srgb, var(--bt-accent) 13%, transparent);
  color: var(--bt-accent);
  box-shadow: none;
}

.gb-machine-nav-copy {
  display: grid;
  gap: 2px;
  flex: 1;
  min-width: 0;
}

.gb-machine-nav-copy > strong {
  display: block;
  font-size: 13px;
  line-height: 1.3;
  font-weight: 550;
  color: var(--bt-ink);
  overflow: hidden;
  text-overflow: ellipsis;
  white-space: nowrap;
}

.gb-machines small {
  display: block;
  color: var(--bt-ink-2);
  font-size: 11.5px;
  line-height: 1.35;
}

.gb-machine-nav-copy > small {
  overflow: hidden;
  text-overflow: ellipsis;
  white-space: nowrap;
}

.gb-machine-reachability {
  display: flex !important;
  align-items: center;
  gap: 5px;
}

.gb-machine-reachability[data-state]::before {
  content: '';
  flex: none;
  width: 5.5px;
  height: 5.5px;
  border-radius: 50%;
  background: var(--bt-ink-3);
}

.gb-machine-reachability[data-state='online'] {
  color: color-mix(in srgb, var(--bt-green, #00c972) 65%, var(--bt-ink-2));
}

.gb-machine-reachability[data-state='online']::before {
  background: var(--bt-green, #00c972);
}

/* Main workspace panel */
.gb-machine-work {
  display: flex;
  flex-direction: column;
  gap: 14px;
  padding: clamp(16px, 2.4vw, 28px);
  min-width: 0;
  background: var(--bt-main);
}

.gb-machine-detail-stack {
  display: grid;
  gap: 14px;
  min-width: 0;
}

.gb-machine-header-identity {
  display: flex;
  align-items: center;
  gap: 12px;
  min-width: 0;
}

.gb-machine-header-copy {
  display: grid;
  gap: 2px;
  min-width: 0;
}

.gb-machine-empty,
.gb-machine-form,
.gb-machine-ready,
.gb-machine-probe-card {
  padding: clamp(16px, 2vw, 24px);
  border: 0.5px solid var(--bt-glass-rim, var(--bt-line-2));
  border-radius: 14px;
  background: var(--bt-card);
  box-shadow: var(--bt-card-shadow);
}

.gb-machine-empty {
  display: flex;
  flex-direction: column;
  align-items: center;
  justify-content: center;
  gap: 10px;
  max-width: 440px;
  width: 100%;
  margin: auto;
  padding: 36px 28px;
  text-align: center;
}

.gb-machine-empty p {
  max-width: 34ch;
}

.gb-machine-empty > button {
  margin-top: 6px;
  padding-inline: 18px;
}

.gb-machine-hero-icon {
  display: grid;
  place-items: center;
  flex: none;
  width: 46px;
  height: 46px;
  border-radius: 13px;
  background: color-mix(in srgb, var(--bt-accent) 11%, var(--bt-sidebar));
  color: var(--bt-accent);
}

.gb-machine-form {
  display: grid;
  gap: 14px;
  max-width: 480px;
  width: 100%;
  margin: auto;
  padding: 24px;
}

.gb-machine-form-head {
  display: flex;
  align-items: center;
  gap: 12px;
}

.gb-machine-form-head .gb-machine-hero-icon {
  width: 38px;
  height: 38px;
  border-radius: 10px;
}

.gb-machine-review-box {
  display: grid;
  gap: 6px;
  padding: 12px 14px;
  border-radius: 10px;
  background: color-mix(in srgb, var(--bt-sidebar) 80%, var(--bt-card));
  border: 0.5px solid var(--bt-line);
}

.gb-machine-review-server {
  font-family: var(--ds-font-family-code, ui-monospace, SFMono-Regular, Menlo, monospace);
  font-size: 12px;
  color: var(--bt-ink-2);
}

.gb-machine-review-box code {
  display: inline-block;
  margin-top: 2px;
  padding: 2px 6px;
  border-radius: 6px;
  background: var(--bt-card);
  overflow-wrap: anywhere;
}

.gb-machine-field {
  display: grid;
  gap: 6px;
  font-size: 12.5px;
  font-weight: 550;
  color: var(--bt-ink-2);
}

.gb-machine-form-actions {
  justify-content: flex-end;
  padding-top: 4px;
}

.gb-machine-ready,
.gb-machine-probe-card {
  display: grid;
  gap: 14px;
}

.gb-machine-probe-actions {
  display: flex;
  flex-wrap: wrap;
  gap: 8px;
}

.gb-machines .gb-machine-primary {
  background: var(--bt-accent);
  color: var(--bt-accent-ink, #fff);
  font-weight: 560;
  border-color: transparent;
}

.gb-machines .gb-machine-primary:hover:not(:disabled) {
  background: color-mix(in srgb, var(--bt-accent) 88%, #000);
}

.gb-machines .gb-machine-danger-subtle:hover:not(:disabled) {
  background: var(--bt-danger-soft);
  border-color: color-mix(in srgb, var(--bt-danger) 28%, transparent);
  color: var(--bt-danger);
}

.gb-machine-cards {
  display: grid;
  grid-template-columns: repeat(auto-fit, minmax(min(210px, 100%), 1fr));
  gap: 12px;
}

.gb-machine-mode-card {
  display: flex;
  flex-direction: column;
  align-items: flex-start;
  gap: 10px;
  border: 0.5px solid var(--bt-line-2);
  border-radius: 12px;
  padding: 16px;
  background: color-mix(in srgb, var(--bt-sidebar) 52%, var(--bt-card));
}

.gb-machine-card-icon {
  display: grid;
  place-items: center;
  flex: none;
  width: 38px;
  height: 38px;
  border-radius: 10px;
  background: color-mix(in srgb, var(--bt-sidebar) 90%, var(--bt-hover));
  color: var(--bt-ink-2);
  box-shadow: inset 0 0 0 0.5px var(--bt-line);
}

.gb-machine-card-icon[data-ready] {
  background: color-mix(in srgb, var(--bt-accent) 13%, transparent);
  color: var(--bt-accent);
  box-shadow: none;
}

.gb-machine-mode-card p {
  flex: 1;
  font-size: 13px;
  color: var(--bt-ink-2);
}

.gb-machine-mode-card h4 {
  margin: 0;
}

.gb-machine-meta-details {
  border-top: 0.5px solid var(--bt-line);
  padding-top: 12px;
}

.gb-machine-meta-details > summary {
  display: flex;
  align-items: center;
  gap: 8px;
  font-size: 12.5px;
  font-weight: 550;
  color: var(--bt-ink-2);
  cursor: pointer;
  list-style: none;
  user-select: none;
}

.gb-machine-meta-details > summary::-webkit-details-marker {
  display: none;
}

.gb-machine-meta-details > summary:hover {
  color: var(--bt-ink);
}

.gb-machine-meta-details > summary::after {
  content: '';
  width: 6px;
  height: 6px;
  border-right: 1.5px solid currentColor;
  border-bottom: 1.5px solid currentColor;
  transform: rotate(45deg) translateY(-1px);
  margin-inline: auto 4px;
  flex: none;
  transition: transform 0.14s ease;
}

.gb-machine-meta-details[open] > summary::after {
  transform: rotate(-135deg) translateY(-1px);
}

.gb-machine-meta-body {
  display: grid;
  gap: 8px;
  padding-top: 10px;
  font-size: 12.5px;
}

.gb-machine-meta-body p {
  font-size: 12.5px;
}

.gb-machine-meta-code {
  font-family: var(--ds-font-family-code, ui-monospace, SFMono-Regular, Menlo, monospace);
  color: var(--bt-ink-2);
}

.gb-machine-checkbox {
  display: inline-flex;
  align-items: center;
  gap: 7px;
  font-size: 12.5px;
  cursor: pointer;
}

.gb-machine-meta-actions {
  display: flex;
  flex-wrap: wrap;
  gap: 8px;
  padding-top: 4px;
}

.gb-machines summary {
  cursor: pointer;
}

.gb-machine-form input,
.gb-machine-desktop input {
  box-sizing: border-box;
  width: 100%;
  min-height: 38px;
  color: inherit;
  background: var(--bt-main);
  border: 0.5px solid var(--gb-machine-control-line);
  border-radius: 9px;
  padding: 7px 11px;
  font: inherit;
  font-size: 13px;
}

.gb-machine-status {
  display: flex;
  align-items: center;
  gap: 8px;
  padding: 10px 14px;
  border-radius: 10px;
  border: 0.5px solid var(--bt-line-2);
  background: var(--bt-card);
  color: var(--bt-ink-2);
  font-size: 13px;
  overflow-wrap: anywhere;
}

.gb-machine-status::before {
  content: '';
  flex: none;
  width: 7px;
  height: 7px;
  border-radius: 50%;
  background: var(--bt-warn, #8a5a00);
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
    padding: 10px 14px 0;
  }
  .gb-machines :is(button:not(.gb-machine-add-btn, .gb-machine-btn-xs), select) {
    min-height: 40px;
  }
  .gb-machine-work {
    padding: 14px;
  }
  .gb-machine-video-window {
    height: 35vh;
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
  color: var(--bt-accent-ink, #fff);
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
  gap: 4px 12px;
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
  border-radius: 14px;
  background: var(--bt-card);
  color: var(--bt-ink);
  box-shadow: var(--bt-dialog-shadow, 0 12px 40px #0003);
  margin: auto;
}

.gb-machine-confirm p {
  margin-bottom: 14px;
}

.gb-machine-confirm button {
  margin-right: 8px;
}

.gb-machine-confirm::backdrop {
  background: #10171266;
}

.gb-machine-modes {
  display: inline-flex;
  justify-self: start;
  border: 0.5px solid var(--bt-line-2);
  background: var(--bt-sidebar);
  padding: 3px;
  gap: 3px;
  border-radius: 10px;
}

.gb-machine-modes button {
  display: inline-flex;
  align-items: center;
  gap: 6px;
  min-height: 30px;
  padding: 4px 12px;
  border: 0;
  border-radius: 7px;
  background: transparent;
}

.gb-machine-modes button[aria-pressed='true'] {
  background: var(--bt-card);
  box-shadow: var(--bt-card-shadow);
  font-weight: 600;
}

/* Local host settings pane */
.gb-local-host,
.gb-local-host-body,
.gb-local-host-form {
  display: grid;
  gap: 14px;
  min-width: 0;
}

.gb-local-host-lifecycle {
  display: flex;
  align-items: center;
  gap: 8px;
}

.gb-local-host-lifecycle::before {
  content: '';
  flex: none;
  width: 8px;
  height: 8px;
  border-radius: 50%;
  background: var(--bt-ink-3);
}

.gb-local-host-lifecycle[data-state='ready']::before {
  background: var(--bt-green, #00c972);
}

.gb-local-host-lifecycle[data-state='pending']::before {
  background: var(--bt-warn, #8a5a00);
}

.gb-local-host input {
  display: block;
  box-sizing: border-box;
  width: 100%;
  min-height: 38px;
  padding: 7px 11px;
  border: 0.5px solid var(--gb-machine-control-line);
  border-radius: 9px;
  background: var(--bt-main);
  color: inherit;
  font: inherit;
  font-size: 13px;
}

.gb-local-host input[readonly] {
  background: color-mix(in srgb, var(--bt-sidebar) 75%, var(--bt-card));
}

.gb-local-host-actions {
  display: flex;
  align-items: center;
  flex-wrap: wrap;
  gap: 8px 12px;
}

.gb-local-host-perm-grid {
  display: grid;
  grid-template-columns: 1fr;
  gap: 0;
  border-radius: 10px;
  border: 0.5px solid var(--bt-line);
  background: color-mix(in srgb, var(--bt-sidebar) 68%, var(--bt-card));
  overflow: hidden;
}

.gb-local-host-permission {
  display: flex;
  align-items: center;
  justify-content: space-between;
  gap: 12px;
  padding: 10px 13px;
  font-size: 13px;
}

.gb-local-host-permission + .gb-local-host-permission {
  border-top: 0.5px solid var(--bt-line);
}

.gb-local-host-permission dt {
  font-weight: 500;
}

.gb-local-host-permission dd {
  padding: 2px 8px;
  border-radius: 999px;
  background: var(--bt-tag-bg);
  color: var(--bt-ink-2);
  font-size: 11.5px;
  font-weight: 500;
}

.gb-local-host-permission dd[data-ready] {
  background: color-mix(in srgb, var(--bt-green, #00c972) 14%, transparent);
  color: color-mix(in srgb, var(--bt-green, #00c972) 72%, var(--bt-ink));
}

.gb-local-host h4 {
  margin: 0;
}
`;var Qn=Et(()=>import("./lazy-terminals-YZW4JIDB.js").then(e=>({default:e.MachineTerminal}))),me=(e,n,t={})=>(0,d.createElement)("button",{type:"button",onClick:n,...t},e),We=e=>e?.message||String(e),st=e=>/NOT_PAIRED|DEVICE_REVOKED|not paired/i.test(e);function kt(e){return st(e)||/^(revoked|owner_stopped|remote_access_disabled|desktop_ended)$/.test(e)?l("Access ended by the computer"):e==="denied"?l("Request declined on the computer"):e==="local_management"?l("Sharing paused for a private prompt"):/^(expired|disconnected|tunnel_closed|host_stopped)$|transport closed|desktop connection ended/i.test(e)?l("Connection lost"):l(e)}var on=()=>globalThis.crypto.randomUUID(),sn={machines:[],devicesLoaded:!1,target:null,hello:null,session:null,status:"",recovery:null,busy:!1,pairing:!1,thisComputer:!1,confirm:null};function ea({children:e,close:n}){let t=(0,d.useRef)(null);return(0,d.useLayoutEffect)(()=>{let a=t.current;return a.showModal(),()=>a.close()},[]),(0,d.createElement)("dialog",{ref:t,className:"gb-machine-drawer","aria-label":l("Remote devices"),onCancel:a=>{a.preventDefault(),a.stopPropagation(),n()}},e,me(l("Close"),n))}function ta({client:e,close:n,back:t,workbench:a,callWorkbench:o,device:i,onDevice:s}){let[c,y]=(0,d.useState)(()=>a?{...sn,target:a,busy:!0}:{...sn,thisComputer:i==="local"}),[x,b]=(0,d.useState)(""),[u,v]=(0,d.useState)(null),[m]=(0,d.useState)(on),[g,p]=(0,d.useState)(!1),[k,S]=(0,d.useState)(!1),[B,I]=(0,d.useState)(!1),L=(0,d.useRef)(null),J=(0,d.useRef)(0),se=(0,d.useRef)(i&&i!=="local"),ce=(0,d.useRef)(!0),H=(0,d.useRef)(c),P=(0,d.useRef)(0),E=(0,d.useCallback)(N=>{ce.current&&(H.current={...H.current,...N},y(H.current))},[]),_=(0,d.useCallback)(async(N,z={})=>{if(!o)return e.machine({viewId:m,action:N,...z});if(N==="connect")return o("computer.hello",{},m);if(N!=="rpc")return;let Y=await o(z.method,z.params,m);return z.reportConnectionRequired?{session:Y}:Y},[e,m,o]),ee=(0,d.useCallback)(()=>{if(!o){_("leave").catch(()=>{});return}let N=H.current.session;N&&N.state!=="exited"&&_("rpc",{method:"session.close",params:{sessionId:N.sessionId}}).catch(()=>{})},[_,o]),$=(0,d.useCallback)(async()=>{if(o)return;let N=++J.current,z=await _("list");N===J.current&&E({machines:z,devicesLoaded:!0})},[_,E,o]);(0,d.useEffect)(()=>{ce.current=!0;let N=!0,z,Y=async ae=>{if(!H.current.busy)try{await $()}catch(ye){N&&ae&&E({status:We(ye)})}N&&Xe()&&(z=setTimeout(Y,8e3))};if(o){let ae=P.current;_("connect").then(ye=>{N&&ae===P.current&&E({hello:ye,busy:!1})},ye=>{N&&ae===P.current&&E({status:We(ye),busy:!1})})}else Y(!0);return()=>{N=!1,ce.current=!1,P.current++,J.current++,clearTimeout(z),ee()}},[$,_,E,ee,o]);let V=(0,d.useCallback)(async(N=l("Session ended"),z=null)=>{++P.current;let{target:Y,session:ae}=H.current;E({session:null,status:N,recovery:z,confirm:null,busy:!1}),ae&&ae.state!=="exited"&&Y&&await _("rpc",{id:Y.id,method:"session.close",params:{sessionId:ae.sessionId}}).catch(()=>{})},[_,E]);(0,d.useEffect)(()=>{let N=()=>{if(document.hidden){let z=!!(H.current.session&&H.current.session.state!=="exited");V(z?l("Session ended when this tab went into the background"):""),ee(),E({hello:null,busy:!1})}};return document.addEventListener("visibilitychange",N),window.addEventListener("pagehide",ee),()=>{document.removeEventListener("visibilitychange",N),window.removeEventListener("pagehide",ee)}},[V,ee,E]);let M=c.target?.id,te=c.session?.sessionId,ie=(0,d.useCallback)((N,z={})=>_("rpc",{id:M,method:N,params:{...z,sessionId:te}}),[_,M,te]),ne=(0,d.useCallback)(N=>{if(H.current.session?.sessionId===te&&H.current.session.state!=="exited"){let z=H.current.session.mode;E({hello:null}),V(kt(N),{mode:z,reason:N,unpaired:st(N)})}},[V,te,E]),q=(0,d.useCallback)(N=>{let z=H.current.session;!z||z.sessionId!==te||(E({session:{...z,state:"exited",exitCode:N}}),ie("session.close").catch(()=>{}))},[ie,te,E]),be=c.session?.state==="exited";(0,d.useEffect)(()=>{if(!te||be)return;let N=!0,z;async function Y(){try{if(document.hidden)return;let ae=await ie("session.renew");if(!N||H.current.session?.state==="exited")return;if(ae.state==="closed"||ae.state==="denied"){ne(ae.reason||"Access ended by the computer");return}ae.state&&E({session:{...H.current.session,...ae,controlPending:!!ae.controlPending}}),z=setTimeout(Y,1300)}catch(ae){N&&ne(We(ae))}}return z=setTimeout(Y,900),()=>{N=!1,clearTimeout(z)}},[te,be,ie,ne,E]),(0,d.useEffect)(()=>{c.pairing||L.current?.focus()},[M,c.pairing,c.thisComputer]);async function pe(N){if(H.current.busy)return;let z=++P.current,Y=()=>ce.current&&z===P.current;E({busy:!0,status:"",confirm:null});try{await N(Y)}catch(ae){Y()&&E({status:kt(We(ae))})}finally{Y()&&E({busy:!1})}}async function X(N){await V(""),S(!1),E({target:N,hello:null,pairing:!1,thisComputer:!1}),await pe(async z=>{let Y;try{Y=await _("connect",{id:N.id})}catch(ae){throw z()&&st(We(ae))&&E({recovery:{unpaired:!0}}),ae}z()&&E({hello:Y}),await $()})}(0,d.useEffect)(()=>{if(!se.current||!c.devicesLoaded)return;se.current=!1;let N=c.machines.find(z=>z.id===i);N?X(N):E({status:h("Connection unavailable")})},[i,c.devicesLoaded,c.machines]);async function oe(){await pe(async N=>{let z;try{z=await _("pair",{offer:x})}catch(Y){throw N()&&/NOT_PAIRED|not paired|offer expired|offer has been used/i.test(We(Y))?(v(null),b(""),new Error(l("Get a new offer on the computer"))):Y}N()&&(b(""),v(null),E({target:z.machine,hello:z.hello,pairing:!1}),await $(),N()&&s?.(z.machine.id))})}function fe(){S(!1),b(""),v(null),E({pairing:!0,thisComputer:!1,status:"",recovery:null,confirm:null})}async function de(N,z=!1){await pe(async Y=>{let ae=H.current.hello?.account,ye={mode:N,requestId:on()},De=()=>_("rpc",{id:M,method:"session.open",params:ye,reportConnectionRequired:!0});async function Fe(){E({hello:null,recovery:{mode:N,reason:"disconnected"}});let K;try{K=await _("connect",{id:M})}catch(ve){throw Y()&&st(We(ve))&&E({recovery:{unpaired:!0}}),ve}return Y()?(E({hello:K,recovery:null}),$().catch(()=>{}),K[N]&&(N!=="terminal"||K.account===ae)):!1}if(z&&!await Fe())return;let Me=await De();if(!z&&Me.connectionRequired&&Y()){if(!await Fe())return;Me=await De()}if(Me.connectionRequired){Y()&&E({hello:null,recovery:{mode:N,reason:"disconnected"},status:l("Connection lost")});return}let{session:ze}=Me;if(!Y()){await _("rpc",{id:M,method:"session.close",params:{sessionId:ze.sessionId}}).catch(()=>{});return}if(["denied","closed"].includes(ze.state))throw new Error(ze.reason||"Access denied by the computer");E({session:ze,status:"",recovery:null})})}function ge(N,z){E({confirm:{text:N,fn:z}})}function Ce(N){if(S(!1),M===N.id&&c.hello&&!c.pairing)return;let z=()=>{if(s&&i!==N.id)s(N.id);else return X(N)};c.session&&!be?ge(c.session.mode==="terminal"?l("End the shell as {account} on {name} and switch devices?",{account:c.hello?.account,name:c.target.name}):l("End this session and switch devices?"),z):z()}function F(){if(S(!1),c.thisComputer)return;let N=async()=>{if(s){s("local");return}let z=P.current+1;await V(""),!(!ce.current||z!==P.current)&&(M&&_("leave").catch(()=>{}),b(""),v(null),E({thisComputer:!0,pairing:!1,target:null,hello:null}))};c.session&&!be?ge(l("End this session and open this device\u2019s settings?"),N):N()}function C(){S(!1),c.session&&!be?ge(l("End this session and pair another device?"),async()=>{await V(""),fe()}):fe()}async function U(){await V(""),await pe(async N=>{await _("forget",{id:M}),N()&&(E({target:null,hello:null}),s?.("",{replace:!0})),await $()})}async function w(){await pe(async N=>{let z=await ie(c.session.control||c.session.controlPending?"desktop.releaseControl":"desktop.requestControl");N()&&E({session:{...H.current.session,...z,controlPending:!!z.controlPending}})})}let T=c.busy,R=c.machines.find(N=>N.id===M)||c.target,j=c.hello,W=c.session;function re(){return(0,d.createElement)("section",{className:"gb-machine-form"},(0,d.createElement)("div",{className:"gb-machine-form-head"},(0,d.createElement)("span",{className:"gb-machine-hero-icon"},(0,d.createElement)(G,{name:"add",size:20})),(0,d.createElement)("h3",null,u?l("Trust this device?"):l("Pair a device"))),u?(0,d.createElement)("div",{className:"gb-machine-review-box"},(0,d.createElement)("strong",null,u.name),(0,d.createElement)("span",{className:"gb-machine-review-server"},u.server),(0,d.createElement)("p",null,l("Compare this fingerprint on the computer: "),(0,d.createElement)("code",null,u.fingerprint))):(0,d.createElement)(d.Fragment,null,(0,d.createElement)("p",{className:"gb-machine-muted"},l("Create a pairing offer in Godbot Computer Host on the target, then paste it here.")),(0,d.createElement)("label",{className:"gb-machine-field"},(0,d.createElement)("span",null,l("Pairing offer")),(0,d.createElement)("input",{type:"password",value:x,onChange:N=>b(N.target.value),autoComplete:"off",spellCheck:!1,placeholder:"godbot://computer-pair?\u2026"}))),(0,d.createElement)("div",{className:"gb-machine-buttons gb-machine-form-actions"},me(l("Cancel"),()=>{T&&u||(b(""),v(null),++P.current,E({pairing:!1,status:"",busy:!1}))},{disabled:T&&!!u}),me(u?l("Pair device"):l("Review offer"),u?oe:()=>{pe(async N=>{let z=await _("inspect",{offer:x});N()&&v(z)})},{className:"gb-machine-primary",disabled:T||!x.trim()})))}function he(){return a?null:(0,d.createElement)("details",{className:"gb-machine-meta-details"},(0,d.createElement)("summary",null,l("Device details")),(0,d.createElement)("div",{className:"gb-machine-meta-body"},R.server&&(0,d.createElement)("p",{className:"gb-machine-meta-code"},R.server),R.fingerprint&&(0,d.createElement)("p",null,l("Host fingerprint")+" \xB7 ",(0,d.createElement)("code",null,R.fingerprint)),R.lastSeen&&(0,d.createElement)("p",null,l("Last connected")+" \xB7 "+new Date(R.lastSeen).toLocaleString()),(0,d.createElement)("p",{className:"gb-machine-muted"},R.account===!0?h("Manage access to this device in your Godbot account."):l("To revoke this controller, remove it from Paired controllers on the computer.")),(0,d.createElement)("label",{className:"gb-machine-checkbox"},(0,d.createElement)("input",{type:"checkbox",checked:g,onChange:N=>p(N.target.checked)}),(0,d.createElement)("span",null,l("Require TURN for desktop video"))),R.account!==!0&&(0,d.createElement)("div",{className:"gb-machine-meta-actions"},me(l("Forget device"),()=>ge(l("Forget {name} on this controller?",{name:R.name}),U),{className:"gb-machine-danger-subtle"}))))}function we(){return j?W?W.state==="pending"?(0,d.createElement)("section",{className:"gb-machine-empty",role:"status"},(0,d.createElement)("span",{className:"gb-machine-hero-icon"},(0,d.createElement)(G,{name:"clock",size:22})),(0,d.createElement)("h4",null,l("Waiting for approval on {name}",{name:R.name})),me(l("Cancel request"),()=>{V(l("Request canceled"))})):W.mode==="terminal"?(0,d.createElement)(d.Fragment,null,(0,d.createElement)("div",{className:"gb-machine-bar"},(0,d.createElement)("strong",null,l("Terminal")),(0,d.createElement)("span",null,j.account)),(0,d.createElement)(At,{fallback:(0,d.createElement)(Dt,{variant:"panel",label:h("Loading\u2026")})},(0,d.createElement)(Qn,{key:te,rpc:ie,onEnd:ne,onExit:q})),be&&(0,d.createElement)("div",{className:"gb-machine-bar"},(0,d.createElement)("strong",{role:"status"},l("Shell ended \xB7 exit {code}",{code:W.exitCode??l("Unknown")})),me(l("Open new terminal"),()=>ge(l("Open a shell as {account} on {name}?",{account:j.account,name:R.name}),()=>de("terminal")),{disabled:T}))):(0,d.createElement)(an,{key:te,rpc:ie,session:W,onEnd:ne,control:W.control,requestControl:w,canControl:W.controlAvailable??j.control,targetName:R.name,disconnect:()=>{V()},permissionHint:j.os==="macOS"?l("Allow Accessibility on {name} to control the desktop.",{name:R.name}):null,relayOnly:g}):(0,d.createElement)("section",{className:"gb-machine-ready"},(0,d.createElement)("div",{className:"gb-machine-ready-head"},(0,d.createElement)("h4",null,l("Available sessions")),me(l("Check again"),()=>X(R),{className:"gb-machine-btn-xs",disabled:T})),(0,d.createElement)("div",{className:"gb-machine-cards"},(0,d.createElement)("div",{className:"gb-machine-mode-card"},(0,d.createElement)("span",{className:"gb-machine-card-icon","data-ready":j.desktop||void 0},(0,d.createElement)(G,{name:"monitor",size:20})),(0,d.createElement)("h4",null,l("Desktop")),(0,d.createElement)("p",null,j.desktop?l("View the selected display. Request keyboard and pointer access during the session."):l(j.desktopReason||"No graphical session")),me(l("View desktop"),()=>de("desktop"),{disabled:T||!j.desktop,className:j.desktop?"gb-machine-primary":void 0})),(0,d.createElement)("div",{className:"gb-machine-mode-card"},(0,d.createElement)("span",{className:"gb-machine-card-icon","data-ready":j.terminal||void 0},(0,d.createElement)(G,{name:"terminal",size:20})),(0,d.createElement)("h4",null,l("Terminal")),(0,d.createElement)("p",null,j.terminal?l("Interactive shell as {account}",{account:j.account}):l("Terminal access is unavailable.")),me(l("Open terminal"),()=>ge(l("Open a shell as {account} on {name}?",{account:j.account,name:R.name}),()=>de("terminal")),{disabled:T||!j.terminal,className:j.terminal&&!j.desktop?"gb-machine-primary":void 0}))),he()):(0,d.createElement)("section",{className:"gb-machine-probe-card"},(0,d.createElement)("p",{className:"gb-machine-muted"},T?l("Connecting to {name}\u2026",{name:R.name}):l("Check availability to see the modes supported by this host.")),(0,d.createElement)("div",{className:"gb-machine-probe-actions"},T?me(l("Cancel"),()=>{V(l("Request canceled")),_("leave").catch(()=>{})}):!a&&c.recovery?.unpaired&&R.account!==!0?me(l("Pair again"),fe,{className:"gb-machine-primary",disabled:T}):c.recovery?.mode==="desktop"?me(l("Retry desktop"),()=>de("desktop",!0),{className:"gb-machine-primary",disabled:T}):me(l(c.recovery?"Reconnect":"Check availability"),()=>X(R),{className:"gb-machine-primary",disabled:T})),c.recovery?.reason&&(0,d.createElement)("details",{className:"gb-machine-meta-details"},(0,d.createElement)("summary",null,l("Session details")),(0,d.createElement)("div",{className:"gb-machine-meta-body"},(0,d.createElement)("p",null,kt(c.recovery.reason)))),he())}let _e=N=>{W&&!be?ge(l("End this remote session?"),N):N()},Je=()=>(0,d.createElement)("nav",{className:"gb-machine-list","aria-label":l("Saved devices")},me((0,d.createElement)(d.Fragment,null,(0,d.createElement)("span",{className:"gb-machine-nav-icon"},(0,d.createElement)(G,{name:"sliders",size:16})),(0,d.createElement)("span",{className:"gb-machine-nav-copy"},(0,d.createElement)("strong",null,l("This device")))),F,{className:c.thisComputer?"selected gb-local-host-nav":"gb-local-host-nav","aria-current":c.thisComputer?"page":void 0,disabled:T}),!t&&globalThis.window?.__GODBOT_HOST_IDENTITY__?.mode==="standalone"&&me((0,d.createElement)(d.Fragment,null,(0,d.createElement)("span",{className:"gb-machine-nav-icon"},(0,d.createElement)(G,{name:"board",size:16})),(0,d.createElement)("span",{className:"gb-machine-nav-copy"},(0,d.createElement)("strong",null,h("Remote workbenches")))),()=>{S(!1),I(!0)},{className:"gb-local-host-nav",disabled:T||!!W&&!be}),(0,d.createElement)("div",{className:"gb-machine-list-rule","aria-hidden":!0}),(0,d.createElement)("div",{className:"gb-machine-list-title"},(0,d.createElement)("strong",null,l("Remote devices")),me((0,d.createElement)(G,{name:"add",size:15}),C,{className:"gb-machine-add-btn",title:l("Pair device"),"aria-label":l("Pair device"),disabled:T})),c.machines.map(N=>{let z=M===N.id&&!c.pairing&&!c.thisComputer,Y=z?j:null,ae=Y||N,ye=[ae.desktop&&l("Desktop"),ae.terminal&&l("Terminal")].filter(Boolean),De=!!(Y&&W&&!be),Fe=De||(N.account===!0?!!N.online:!!Y),Me=De?l("Connected"):N.account===!0?h(N.online?"On your account \xB7 online":"On your account \xB7 offline"):N.lastSeen?l("Last connected")+" \xB7 "+new Date(N.lastSeen).toLocaleString():l("Check availability"),ze=N.name||N.id,K=[N.os,...ye].filter(Boolean).join(" \xB7 ");return(0,d.createElement)("button",{key:N.id,className:z?"selected gb-machine-item":"gb-machine-item","aria-current":z?"true":void 0,disabled:T||N.account===!0&&!N.online,title:ze,onClick:()=>Ce(N)},(0,d.createElement)("span",{className:"gb-machine-nav-icon","data-online":Fe||void 0},(0,d.createElement)(G,{name:"monitor",size:16})),(0,d.createElement)("span",{className:"gb-machine-nav-copy"},(0,d.createElement)("strong",null,ze),K&&(0,d.createElement)("small",null,K),(0,d.createElement)("small",{className:"gb-machine-reachability","data-state":De||N.account===!0&&N.online?"online":N.account===!0?"offline":void 0},Me)))}));return(0,d.createElement)(Re,{title:l(a?"Terminal & desktop":t?"Standalone devices":"Remote Access"),wide:!0,close:()=>_e(n),headerAside:t&&me((0,d.createElement)(d.Fragment,null,(0,d.createElement)(G,{name:"back",size:14}),l(a?"Back to Remote Workbench":"Back to Remote Access")),()=>_e(t),{className:"gb-computer-controls-back"})},(0,d.createElement)("style",null,rn),B&&(0,d.createElement)(Zt,{close:()=>I(!1)}),(0,d.createElement)("div",{className:"gb-machines","data-workbench":a?"":void 0},!a&&(0,d.createElement)("div",{className:"gb-machine-wide-nav"},Je()),!a&&(0,d.createElement)("div",{className:"gb-machine-compact-nav"},me((0,d.createElement)(d.Fragment,null,(0,d.createElement)(G,{name:"monitor",size:15}),l("Devices")),()=>S(!0),{"aria-expanded":k,"aria-haspopup":"dialog"})),k&&(0,d.createElement)(ea,{close:()=>S(!1)},Je()),(0,d.createElement)("div",{className:"gb-machine-work"},c.confirm&&(0,d.createElement)(it,{text:c.confirm.text,cancel:()=>E({confirm:null}),confirm:()=>{let N=c.confirm.fn;E({confirm:null}),N()}}),c.status&&(0,d.createElement)("div",{className:"gb-machine-status",role:"status"},l(c.status)),c.thisComputer?(0,d.createElement)(en,{client:e,heading:L}):c.pairing?re():R?(0,d.createElement)("div",{className:"gb-machine-detail-stack"},(0,d.createElement)("div",{className:"gb-machine-title"},(0,d.createElement)("div",{className:"gb-machine-header-identity"},(0,d.createElement)("span",{className:"gb-machine-card-icon","data-ready":!!j||void 0},(0,d.createElement)(G,{name:"monitor",size:20})),(0,d.createElement)("div",{className:"gb-machine-header-copy"},(0,d.createElement)("h3",{tabIndex:-1,ref:L},R.name||l("Computer")),(0,d.createElement)("small",null,[j?.os||R.os,typeof(j?.account??R.account)=="string"&&(j?.account||R.account),j&&W&&!be?l("Connected"):j?l("Available at last check"):l("Saved device")].filter(Boolean).join(" \xB7 ")))),W&&me(be?l("Back to device"):l("Disconnect"),()=>{V("")})),W&&j&&(0,d.createElement)("nav",{className:"gb-machine-modes","aria-label":l("Available sessions")},["desktop","terminal"].map(N=>(0,d.createElement)("button",{key:N,type:"button","aria-pressed":W.mode===N,disabled:T||!j[N],onClick:()=>{if(W.mode===N)return;let z=N==="terminal"?l("Switch to a shell as {account} on {name}?",{account:j.account,name:R.name}):l("End this shell and open the desktop?");ge(z,async()=>{await V(""),await de(N)})}},(0,d.createElement)(G,{name:N==="terminal"?"terminal":"monitor",size:15}),l(N==="terminal"?"Terminal":"Desktop")))),we()):(0,d.createElement)("section",{className:"gb-machine-empty"},(0,d.createElement)("span",{className:"gb-machine-hero-icon"},(0,d.createElement)(G,{name:"monitor",size:22})),(0,d.createElement)("h3",{tabIndex:-1,ref:L},c.machines.length?l("Select a device"):l("Pair your first device")),(0,d.createElement)("p",{className:"gb-machine-muted"},l("View a desktop or open a terminal on a paired Mac or Linux computer.")),me(l("Pair device"),C,{className:"gb-machine-primary"})))))}function hr({client:e}){let[n,t]=(0,d.useState)(!1);return(0,d.createElement)(d.Fragment,null,me((0,d.createElement)(G,{name:"monitor",size:17}),()=>t(!0),{className:"gb-workspace-action",title:l("Remote Access"),"aria-label":l("Remote Access"),"aria-haspopup":"dialog"}),n&&(0,d.createElement)(ta,{client:e,close:()=>t(!1)}))}var Z=Se(Ie(),1);var D=Se(Ie(),1);var Be=(e,n,t={})=>(0,D.createElement)("button",{type:"button",onClick:n,...t},e),Ye=(e,n)=>(0,D.createElement)("label",{className:"gb-field"},(0,D.createElement)("span",null,e),n),Ct=(e,n)=>(0,D.createElement)("option",{key:e,value:e},n),cn=(e,n=mt(e))=>(0,D.createElement)("span",{className:"gb-status","data-status":e},n),Nt=(e,n)=>String(e.get(n)??"").trim(),Tt=(e,n)=>(0,D.createElement)("button",{type:"submit",className:"gb-primary",disabled:n},e),dn=(e,n={})=>(0,D.createElement)("input",{name:e,required:!0,...n}),un=(e,n={})=>(0,D.createElement)("textarea",{name:e,required:!0,rows:2,...n}),Ue=(...e)=>(0,D.createElement)("div",{className:"gb-row"},...e),na=e=>(0,D.createElement)("p",{className:"gb-muted"},e),yr=e=>{if(e==null)return"";let n=new Date(e);return Number.isNaN(n.getTime())?String(e):n.toLocaleString(void 0,{month:"numeric",day:"numeric",hour:"2-digit",minute:"2-digit",second:"2-digit"})};function aa(e,n,t){return async a=>{a.preventDefault();let o=a.currentTarget,i=new FormData(o),s=JSON.stringify([...i]);await e(n(i),c=>{o.isConnected&&JSON.stringify([...new FormData(o)])===s&&o.reset(),t?.(c)})}}function ra({item:e,run:n,pending:t}){let a=e.questions?.length?e.questions:[{id:"answer",question:e.text,options:e.options}],[o,i]=(0,D.useState)({}),s=(b,u)=>i(v=>({...v,[b]:{...v[b],...u}})),c=Object.fromEntries(a.map((b,u)=>{let v=b.id??String(u),m=o[v]??{};return[v,[...m.selected??[],...m.custom?.trim()?[m.custom.trim()]:[]]]})),y=Object.values(c).every(b=>b.length>0);return(0,D.createElement)("form",{className:"gb-form",onSubmit:b=>{b.preventDefault(),y&&n({action:"interaction.respond",interactionId:e.id,decision:"answer",answer:c})}},a.map((b,u)=>{let v=b.id??String(u),m=o[v]??{},g=bt(b.options),p=(k,S)=>{let B=b.multiSelect?S?[...m.selected??[],k]:(m.selected??[]).filter(I=>I!==k):[k];s(v,{selected:B,...b.multiSelect?{}:{custom:""}})};return(0,D.createElement)("fieldset",{key:v,className:"gb-question"},(0,D.createElement)("legend",null,b.question??b.header??e.text),b.detail&&(0,D.createElement)("small",null,Pe(b.detail)),g.length>0&&(0,D.createElement)("div",{className:"gb-checks"},g.map(k=>(0,D.createElement)("label",{key:k.value},(0,D.createElement)("input",{type:b.multiSelect?"checkbox":"radio",name:`choice-${v}`,checked:(m.selected??[]).includes(k.value),onChange:S=>p(k.value,S.target.checked)}),k.label))),b.intent?.kind!=="approval"&&Ye("\u56DE\u7B54\u5185\u5BB9",dn(`answer-${v}`,{type:b.isSecret?"password":"text",required:!g.length,value:m.custom??"",onChange:k=>s(v,{custom:k.target.value,...b.multiSelect||!k.target.value?{}:{selected:[]}})})))}),Ue(Tt("\u63D0\u4EA4\u56DE\u7B54",t||!y)))}function bn({item:e,name:n,run:t,pending:a}){let o=bt(e.options),i=/question|elicit|ask|input/i.test(e.type),s=c=>t({action:"interaction.respond",interactionId:e.id,decision:c});return(0,D.createElement)("article",{className:"gb-interaction"},Ue((0,D.createElement)("strong",null,i?"Agent \u63D0\u95EE":"\u5DE5\u5177\u5BA1\u6279"),(0,D.createElement)("small",null,n)),!i&&(0,D.createElement)("div",{className:"gb-text"},Pe(e.text)),(e.details??e.detail)&&(0,D.createElement)("pre",null,Pe(e.details??e.detail)),e.error&&(0,D.createElement)("div",{role:"alert",className:"gb-error"},Pe(e.error)),Ft(e)?i?(0,D.createElement)(ra,{item:e,run:t,pending:a}):Ue(...o.map(c=>Be(c.label,()=>s(c.value),{key:c.value,disabled:a})),!o.length&&Be("\u62D2\u7EDD",()=>s("deny"),{disabled:a})):cn(e.status))}var oa=new Set(["waiting","blocked","assigned","working","awaiting-report","reported","failed"]);function ia({task:e,bots:n,run:t,pending:a}){let[o,i]=(0,D.useState)(null),[s,c]=(0,D.useState)(""),[y,x]=(0,D.useState)(""),b=n.filter(p=>p.id!==e.ownerId),u=p=>{i({kind:p,guard:Ht(e),evidenceRevision:e.evidenceRevision}),c(""),x("")},v=o&&(o.guard.expectedRevision!==e.revision||o.guard.expectedOwnerId!==e.ownerId||o.evidenceRevision!==e.evidenceRevision),m=async p=>{if(p.preventDefault(),!o||v||a)return;let{kind:k,guard:S}=o,B={action:`task.${k}`,...S};k==="transfer"&&(B.ownerId=y),(k==="report"||k==="review")&&(B.evidence=s.trim(),B.expectedEvidenceRevision=o.evidenceRevision,k==="review"&&(B.approve=p.nativeEvent.submitter?.value==="approve")),await t(B,()=>i(I=>I===o?null:I))},g=["assigned","working","awaiting-report","reported"].includes(e.status);return(0,D.createElement)("div",{className:"gb-stack"},Ue(g&&Be(e.status==="reported"?"\u8865\u5145\u8BC1\u636E":"\u62A5\u544A\u4EFB\u52A1\u7ED3\u679C",()=>u("report"),{disabled:a}),e.status==="reported"&&Be("\u9A8C\u6536\u4EFB\u52A1",()=>u("review"),{disabled:a}),oa.has(e.status)&&b.length>0&&Be("\u79FB\u4EA4\u4EFB\u52A1",()=>u("transfer"),{disabled:a}),e.status==="failed"&&Be("\u91CD\u8BD5\u4EFB\u52A1",()=>u("retry"),{disabled:a})),o&&(0,D.createElement)("form",{className:"gb-form",onSubmit:m},v&&(0,D.createElement)("small",{role:"status"},"\u8D1F\u8D23\u4EBA\u3001\u72B6\u6001\u6216\u8BC1\u636E\u5DF2\u7ECF\u66F4\u65B0\uFF0C\u8BF7\u91CD\u65B0\u9009\u62E9\u4EFB\u52A1\u64CD\u4F5C\u3002"),o.kind==="transfer"&&Ye("\u65B0\u8D1F\u8D23\u4EBA",(0,D.createElement)("select",{name:"transferOwner",required:!0,value:y,onChange:p=>x(p.target.value)},Ct("","\u8BF7\u9009\u62E9 Bot"),...b.map(p=>Ct(p.id,p.name)))),["report","review"].includes(o.kind)&&Ye("\u8BC1\u636E\u6216\u9A8C\u6536\u610F\u89C1",un("evidence",{value:s,onChange:p=>c(p.target.value)})),Ue(o.kind==="review"?["approve","reject"].map(p=>(0,D.createElement)("button",{type:"submit",key:p,value:p,disabled:a||v},p==="approve"?"\u9A8C\u6536\u901A\u8FC7":"\u9000\u56DE\u4FEE\u6539")):Tt({transfer:"\u786E\u8BA4\u79FB\u4EA4",retry:"\u786E\u8BA4\u91CD\u8BD5",report:"\u63D0\u4EA4\u7ED3\u679C"}[o.kind],a||v),Be("\u53D6\u6D88\u64CD\u4F5C",()=>i(null)))))}function ln({label:e,value:n}){let{full:t,summary:a,expandable:o}=qt(n);return t?o?(0,D.createElement)("details",{className:"gb-evidence"},(0,D.createElement)("summary",{title:`\u5C55\u5F00${e}`},(0,D.createElement)("small",null,e)," ",a),(0,D.createElement)("pre",null,t)):(0,D.createElement)("p",{className:"gb-evidence"},(0,D.createElement)("small",null,e)," ",t):null}function kr({workspace:e,bots:n,tasks:t,run:a,pending:o,readOnly:i,focusTask:s,openBot:c}){let y=s?.taskId,x=!!(y&&t.some(m=>m.id===y));(0,D.useEffect)(()=>{x&&document.getElementById("gb-task-"+y)?.focus()},[s,x,y]);let b=new Map;for(let m of t)b.set(m.status,(b.get(m.status)??0)+1);let u=t.filter(m=>m.status!=="skipped"),v=[...b].map(([m,g])=>`${mt(m)} ${g}`).join(" \xB7 ");return(0,D.createElement)("section",{className:"gb-stack"},v&&(0,D.createElement)("small",null,v),(0,D.createElement)("details",{className:"gb-section"},(0,D.createElement)("summary",null,"\u5206\u914D\u4EFB\u52A1"),(0,D.createElement)("form",{className:"gb-form",onSubmit:aa(a,m=>({action:"task.create",teamId:e.id,title:Nt(m,"title"),ownerId:Nt(m,"ownerId"),criteria:Nt(m,"criteria"),dependsOn:m.getAll("dependsOn")}))},Ye("\u4EFB\u52A1\u540D\u79F0",dn("title")),Ye("\u8D1F\u8D23\u4EBA",(0,D.createElement)("select",{name:"ownerId",required:!0},n.map(m=>Ct(m.id,m.name)))),Ye("\u9A8C\u6536\u6761\u4EF6",un("criteria")),u.length>0&&(0,D.createElement)("div",{className:"gb-checks"},(0,D.createElement)("span",null,"\u4F9D\u8D56\u4EFB\u52A1"),...u.map(m=>(0,D.createElement)("label",{key:m.id},(0,D.createElement)("input",{name:"dependsOn",type:"checkbox",value:m.id}),m.workflowNodeId?m.title+" \xB7 "+m.runId.slice(0,8):m.title))),Ue(Tt("\u521B\u5EFA\u4EFB\u52A1",o||i||!n.length)))),!t.length&&na("\u5C1A\u672A\u5206\u914D\u4EFB\u52A1\u3002"),t.map(m=>{let g=n.find(p=>p.id===m.ownerId);return(0,D.createElement)("article",{className:"gb-card",key:m.id,id:"gb-task-"+m.id,tabIndex:-1},Ue((0,D.createElement)("h3",null,m.title),cn(m.status)),(0,D.createElement)("small",null,"\u8D1F\u8D23\u4EBA \xB7 ",g?Be(g.name,()=>c(g),{title:"\u6253\u5F00\u8D1F\u8D23 Bot \u7684\u5F53\u524D\u4F1A\u8BDD"}):"Bot \u5DF2\u4E0D\u53EF\u8BBF\u95EE",m.workflowNodeId&&" \xB7 \u5DE5\u4F5C\u6D41\u8FD0\u884C "+m.runId.slice(0,8)),(0,D.createElement)("p",{className:"gb-text"},`\u9A8C\u6536\u6761\u4EF6 \xB7 ${Pe(m.criteria)||"\u2014"}`),m.dependsOn?.length>0&&(0,D.createElement)("p",null,`\u4F9D\u8D56 \xB7 ${m.dependsOn.map(p=>t.find(k=>k.id===p)?.title??p).join("\u3001")}`),m.evidence&&(0,D.createElement)(ln,{label:"\u8BC1\u636E",value:m.evidence}),m.review&&Pe(m.review).trim()!==Pe(m.evidence).trim()&&(0,D.createElement)(ln,{label:"\u9A8C\u6536\u610F\u89C1",value:m.review}),m.failure&&(0,D.createElement)("p",{className:"gb-text"},`\u5931\u8D25 \xB7 ${[m.failure.kind,m.failure.reason&&Ge(m.failure.reason)].filter(Boolean).join(" \xB7 ")||Pe(m.failure)}`),m.blockedBy?.length>0&&(0,D.createElement)("p",null,`\u963B\u585E \xB7 ${[m.blockedBy].flat().map(p=>t.find(k=>k.id===p)?.title??p).join("\u3001")}`),m.pendingOwnerId&&(0,D.createElement)("p",null,`\u7B49\u5F85\u79FB\u4EA4 \xB7 ${n.find(p=>p.id===m.pendingOwnerId)?.name??m.pendingOwnerId}`),!i&&(0,D.createElement)(ia,{task:m,bots:n,run:a,pending:o}))}))}var Q=Se(Ie(),1);function mn({client:e,rooms:n}){let[t,a]=(0,Q.useState)(""),[o,i]=(0,Q.useState)(null),[s,c]=(0,Q.useState)(""),[y,x]=(0,Q.useState)(""),[b,u]=(0,Q.useState)(!1),[v,m]=(0,Q.useState)([]),g=(I,L)=>e.dispatch({action:"team-workspace.template"+I,...L}),p=async I=>{u(!0),c(""),x("");try{await I()}catch(L){x(L.message)}finally{u(!1)}};async function k(){let I=await g("Export",{roomId:t}),L=URL.createObjectURL(new Blob([JSON.stringify(I,null,2)],{type:"application/json"})),J=document.createElement("a");J.href=L,J.download="godbot-team.json",J.click(),setTimeout(()=>URL.revokeObjectURL(L),1e3)}async function S(I){if(i(null),!I)return;if(I.size>4e6)throw new Error("\u6A21\u677F\u6587\u4EF6\u8D85\u8FC7 4 MB\u3002");let L=await g("Preview",{template:await I.text()});i({data:L,id:crypto.randomUUID()})}async function B(){let I=await g("Import",{template:o.data,requestId:o.id});c(["\u5DF2\u521B\u5EFA "+Object.keys(I.mapping).length+" \u4E2A Bot \u6216\u7FA4\u7EC4",I.workflows?.length&&"\u5DF2\u4FDD\u5B58 "+I.workflows.length+" \u4E2A\u5DE5\u4F5C\u6D41",I.plans.length&&"\u5BFC\u5165\u7684\u8BA1\u5212\u5DF2\u6682\u505C"].filter(Boolean).join("\u3002")+"\u3002"),i(null),m(await g("Plans"))}return(0,Q.createElement)("details",{className:"gb-inbox-section",onToggle:I=>{I.currentTarget.open&&p(async()=>m(await g("Plans")))}},(0,Q.createElement)("summary",null,"\u56E2\u961F\u6A21\u677F"),(0,Q.createElement)("div",{className:"gb-inbox-section-body"},(0,Q.createElement)("div",{className:"gb-modal-actions gb-template-export"},(0,Q.createElement)("label",{className:"gb-field"},(0,Q.createElement)("span",null,"\u5BFC\u51FA\u8303\u56F4"),(0,Q.createElement)("select",{value:t,onChange:I=>a(I.target.value)},(0,Q.createElement)("option",{value:""},"\u6240\u6709\u516C\u5F00\u6210\u5458\u548C\u7FA4"),n.map(I=>(0,Q.createElement)("option",{key:I.id,value:I.id},I.name)))),(0,Q.createElement)("button",{type:"button",disabled:b,onClick:()=>p(k)},"\u5BFC\u51FA\u6A21\u677F")),(0,Q.createElement)("label",{className:"gb-field"},(0,Q.createElement)("span",null,"\u5BFC\u5165\u56E2\u961F\u6A21\u677F"),(0,Q.createElement)("input",{type:"file",accept:".json",disabled:b,onChange:I=>{let L=I.target.files[0];I.target.value="",p(()=>S(L))}})),o&&(0,Q.createElement)("section",{className:"gb-template-preview","aria-label":"\u56E2\u961F\u6A21\u677F\u9884\u89C8"},(0,Q.createElement)("p",null,"\u65B0\u6210\u5458 \xB7 "+o.data.bots.map(I=>I.name).join("\u3001")),(0,Q.createElement)("p",null,"\u7FA4\u7EC4 \xB7 "+(o.data.rooms.map(I=>I.name).join("\u3001")||"\u65E0")),o.data.bots.filter(I=>I.skills.length).map(I=>(0,Q.createElement)("p",{key:I.ref},I.name+" \u7684\u6280\u80FD\u6E05\u5355 \xB7 "+I.skills.join("\u3001"))),o.data.plans.map((I,L)=>(0,Q.createElement)("p",{key:L},"\u6682\u505C\u8BA1\u5212 \xB7 "+I.title)),o.data.workflows?.map((I,L)=>(0,Q.createElement)("p",{key:"flow-"+L},"\u5DE5\u4F5C\u6D41 \xB7 "+I.name+"\uFF08"+I.nodes.length+" \u4E2A\u8282\u70B9\uFF09")),(0,Q.createElement)("button",{type:"button",className:"gb-modal-primary",disabled:b,onClick:()=>p(B)},"\u786E\u8BA4\u5BFC\u5165\u6A21\u677F")),v.map(I=>(0,Q.createElement)("div",{key:I.id,className:"gb-modal-actions gb-template-plan"},(0,Q.createElement)("span",null,I.title+" \xB7 "+({paused:"\u5DF2\u6682\u505C",enabling:"\u5F85\u6838\u5BF9",enabled:"\u5DF2\u542F\u7528"}[I.status]??I.status)),I.status==="paused"&&(0,Q.createElement)("button",{type:"button",disabled:b,onClick:()=>p(async()=>{await g("Enable",{id:I.id}),m(await g("Plans"))})},"\u542F\u7528\u8BA1\u5212"))),s&&(0,Q.createElement)("p",{className:"gb-modal-note",role:"status"},s),y&&(0,Q.createElement)("p",{className:"gb-modal-note",role:"alert"},y)))}var St="\u5DE5\u4F5C\u53F0\u6536\u4EF6\u7BB1";function sa({client:e,close:n,onWork:t}){let a=(0,Z.useRef)(!1),o=(0,Z.useRef)(0),[i,s]=(0,Z.useState)(null),[c,y]=(0,Z.useState)(""),[x,b]=(0,Z.useState)(""),[u,v]=(0,Z.useState)(!1),m=(0,Z.useCallback)(async()=>{let p=++o.current;try{let k=await e.dispatch({action:"team-workspace.inbox"});a.current&&o.current===p&&(s(k),b(""))}catch(k){a.current&&o.current===p&&b(k.message)}},[e]);(0,Z.useEffect)(()=>{a.current=!0;let p=!1,k;async function S(){await m(),p||(k=setTimeout(S,2200))}return S(),()=>{p=!0,a.current=!1,clearTimeout(k)}},[m]);async function g(p){if(!u){v(!0),y("");try{await e.dispatch(p)}catch(k){a.current&&y(k.message)}await m(),a.current&&v(!1)}}return(0,Z.createElement)(Re,{title:St,close:n},(c||x)&&(0,Z.createElement)("p",{className:"gb-modal-note",role:"alert"},c||x),!i&&!x&&(0,Z.createElement)("p",{className:"gb-modal-note",role:"status"},"\u6B63\u5728\u8BFB\u53D6\u2026"),t&&(0,Z.createElement)("button",{type:"button",className:"bt-soft",onClick:t},"\u67E5\u770B\u9700\u8981\u6211\u5904\u7406\u7684\u5DE5\u4F5C\u9879"),i?.rows.length===0&&(0,Z.createElement)("p",{className:"gb-modal-note"},(0,Z.createElement)(G,{name:"task",size:17}),"\u5F53\u524D\u6CA1\u6709\u5F85\u5904\u7406\u7684\u5BA1\u6279\u6216\u63D0\u95EE\u3002"),i?.rows.map(p=>(0,Z.createElement)(bn,{key:p.source+"/"+p.id,item:p,name:[p.team,p.label].filter(Boolean).join(" \xB7 "),pending:u,run:k=>g({action:"team-workspace.answer",source:p.source,sessionId:p.sessionId,id:p.id,decision:k.decision,answer:k.answer})})),i&&(0,Z.createElement)(mn,{client:e,rooms:i.rooms}),i?.rooms.length>0&&(0,Z.createElement)("details",{className:"gb-inbox-section"},(0,Z.createElement)("summary",null,"\u7FA4\u804A\u81EA\u52A8\u5206\u6D3E"),(0,Z.createElement)("div",{className:"gb-inbox-section-body"},(0,Z.createElement)("p",{className:"gb-muted"},"\u5F00\u542F\u667A\u80FD\u5206\u53D1\u540E\uFF0C\u4F18\u5148\u6309\u70B9\u540D\u3001\u56DE\u590D\u548C\u5DF2\u6709\u4EFB\u52A1\u9009\u62E9\u6210\u5458\u3002\u5176\u4F59\u6D88\u606F\u7531\u6A21\u578B\u5224\u65AD\uFF0C\u65E0\u6CD5\u786E\u5B9A\u65F6\u4EA4\u7ED9\u7BA1\u7406\u5458\u3002\u5176\u4ED6\u6A21\u5F0F\u8BF7\u5728\u7FA4\u8BBE\u7F6E\u4E2D\u5207\u6362\u3002"),i.rooms.map(p=>(0,Z.createElement)("label",{key:p.id,className:"gb-inbox-routing"},(0,Z.createElement)("input",{type:"checkbox",checked:p.enabled,disabled:u||p.available===!1,onChange:k=>g({action:"team-workspace.routing",roomId:p.id,enabled:k.target.checked})}),p.name)))))}function Pr({client:e,onWork:n,onOpen:t,disabledReason:a}){let[o,i]=(0,Z.useState)(!1);return(0,Z.createElement)(Z.Fragment,null,(0,Z.createElement)("button",{type:"button",className:"gb-workspace-action",title:a??St,"aria-label":St,disabled:!!a,"aria-description":a,"aria-haspopup":"dialog",onClick:t??(()=>i(!0))},(0,Z.createElement)(G,{name:"inbox",size:17})),o&&(0,Z.createElement)(sa,{client:e,close:()=>i(!1),onWork:n&&(()=>{i(!1),n()})}))}var pn="godbot:location",lt=Ae+"/remote",tt=Ae+"/phone",gn=/^[a-f0-9]{64}$/,It=/^d-[A-Za-z0-9_-]{22}$/,fn=new Set(["workbenches","desktop","cluster","remote-session","inbox","transfer"]),la=new Set(["inbox","transfer"]),hn=new Set(["workers","dispatch","jobs"]);function Dr(e){let n=new URL(e),t=n.hash||Ae,a=t===lt||t.startsWith(lt+"/"),o=t===tt||t.startsWith(tt+"/"),i=a?lt:o?tt:"",[s,...c]=i?t.slice(i.length+1).split("/"):[],y=a&&c[0]==="phone",x=o||y,b=y?c[1]:s,u=y?c.slice(2):c,v=n.searchParams.get("panel"),m=n.searchParams.get("cluster"),g=n.searchParams.get("clusterCard"),p=n.searchParams.get("device");return{isRemote:a,peerId:a&&It.test(s)?s:"",...x?{isPhone:x,workspace:gn.test(b)?b:""}:{},hash:i?Ae+(u.length?"/"+u.join("/"):""):t,panel:!x&&fn.has(v)&&(a?!la.has(v):v!=="remote-session")?v:"",cluster:v==="cluster"&&hn.has(m)?m:"workers",clusterCard:v==="cluster"&&!a&&/^GB-[1-9]\d*$/.test(g??"")?g:"",device:v==="desktop"&&(p==="local"||It.test(p??""))?p:""}}function vn(e,n=Ae){return lt+"/"+e+n.slice(Ae.length)}function zr(e,n=Ae,t){let a=gn.test(e)?tt+"/"+e+n.slice(Ae.length):tt;return t===void 0?a:vn(t,a)}function Or(e,n){if(e.isRemote){let a=n?.godbotPhoneParent;return vn(e.peerId,a?.peerId===e.peerId?a.hash:void 0)}let t=n?.godbotLocalHash;return typeof t=="string"&&t.startsWith("#")?t:Ae}function Lr(e,n){let t=Mt(e);return n?`${t}?${new URLSearchParams({conversation:n})}`:t}function Mr(e){let{chat:n}=jt(e);if(!n||n.partId)return n;let t=e.indexOf("?"),a=t<0?null:new URLSearchParams(e.slice(t+1)).get("conversation");return a?{...n,conversationId:a}:n}function ca(e,n){return e?.conversations?.find(t=>t.head===n||t.parts?.includes(n))}function jr(e,n,t){if(!e)return null;let a=e.sessionId||e.id,o=t?.partId,i=t?.conversationId,s=i?e.conversations?.find(x=>x.id===i):ca(e,o||a);if(i&&!s||o&&o!==a&&!s&&!n)return null;let c=o||s?.head||a,y=c!==a&&!(s?.background&&s.head===c);return{sessionId:c,activePartId:a,isArchivedPart:y,conversationId:s?.id,threadHead:s?.head===c?c:void 0}}function wn(e){return e.pathname+e.search+e.hash}function da(e,{hash:n,panel:t,cluster:a,clusterCard:o,device:i}){let s=new URL(e);return n!==void 0&&(s.hash=n),t!==void 0&&(fn.has(t)?s.searchParams.set("panel",t):s.searchParams.delete("panel"),t!=="cluster"&&(s.searchParams.delete("cluster"),s.searchParams.delete("clusterCard")),t!=="desktop"&&s.searchParams.delete("device")),a!==void 0&&(hn.has(a)?s.searchParams.set("cluster",a):s.searchParams.delete("cluster")),o!==void 0&&(/^GB-[1-9]\d*$/.test(o)?s.searchParams.set("clusterCard",o):s.searchParams.delete("clusterCard")),i!==void 0&&(i==="local"||It.test(i)?s.searchParams.set("device",i):s.searchParams.delete("device")),wn(s)}function Br(){return window.location.href}function Fr(e){let n=["hashchange","popstate",pn];for(let t of n)window.addEventListener(t,e);return()=>{for(let t of n)window.removeEventListener(t,e)}}function Hr(e,{replace:n=!1,backToPanelParent:t=!1}={},a=window){let o=wn(new URL(a.location.href)),i=da(a.location.href,e);if(o===i)return;let s={...a.history.state};if(t&&s.godbotPanelEntry?.from===i&&s.godbotPanelEntry?.to===o){a.history.back();return}e.localHash!==void 0&&(s.godbotLocalHash=e.localHash),e.phoneParent!==void 0&&(s.godbotPhoneParent=e.phoneParent),e.panel&&!n?s.godbotPanelEntry={from:o,to:i}:!n||e.panel!==void 0?delete s.godbotPanelEntry:s.godbotPanelEntry?.to===o&&(s.godbotPanelEntry={...s.godbotPanelEntry,to:i}),a.history[n?"replaceState":"pushState"](s,"",i),a.dispatchEvent(new Event(pn))}export{ua as a,mt as b,ba as c,ma as d,pt as e,Nn as f,ha as g,va as h,Bn as i,Oa as j,Kt as k,Vt as l,Yt as m,Gn as n,$n as o,Yn as p,Jn as q,ta as r,hr as s,Be as t,Ye as u,Ct as v,cn as w,Ue as x,na as y,yr as z,kr as A,sa as B,Pr as C,Dr as D,vn as E,zr as F,Or as G,Lr as H,Mr as I,ca as J,jr as K,da as L,Br as M,Fr as N,Hr as O};
