import{a as Ge,e as Lt,f as Mt}from"./chunk-Q7ESSNCL.js";import{a as l}from"./chunk-DZOFY5YC.js";import{a as Re,d as Xe,f as nt}from"./chunk-KW7G6VIT.js";import{Fa as jt,P as Ot,la as Je,r as zt}from"./chunk-HFF6ZSTX.js";import{a as Dt}from"./chunk-JRWSSUZC.js";import{f as Et,g as Pt}from"./chunk-35BLS5Z4.js";import{a as G}from"./chunk-JZIGDEJK.js";import{f as At}from"./chunk-CZAIFAME.js";import{a as Ie,d as h,e as _e,g as dt}from"./chunk-X5FHB7CA.js";import{b as Te}from"./chunk-6DHFEWGX.js";var la={dsh:"dsh",codex:"Codex",claude:"Claude Code",antigravity:"Antigravity"};function Ee(e){return e==null?"":typeof e=="string"?e:Array.isArray(e)?e.map(Ee).filter(Boolean).join(`
`):JSON.stringify(e,null,2)}function ut(e){return Array.isArray(e)?e.map(t=>{if(typeof t=="string")return{value:t,label:t};let n=t.optionId??t.id??t.value??t.key??t.label;return{value:n,label:t.name??t.label??t.title??String(n)}}).filter(t=>t.value!=null):[]}var vn={queued:"\u5DF2\u6392\u961F",pending:"\u5F85\u5904\u7406",dispatching:"\u6295\u9012\u4E2D",sent:"\u5DF2\u53D1\u9001",accepted:"\u5DF2\u63A5\u6536",delivered:"\u5DF2\u6295\u9012",starting:"\u542F\u52A8\u4E2D",preparing:"\u51C6\u5907\u5DE5\u4F5C\u76EE\u5F55","workspace-error":"\u5DE5\u4F5C\u76EE\u5F55\u51C6\u5907\u5931\u8D25",running:"\u8FD0\u884C\u4E2D",idle:"\u7A7A\u95F2",stopping:"\u6B63\u5728\u505C\u6B62",stopped:"\u5DF2\u505C\u6B62",interrupted:"\u5DF2\u6253\u65AD",cancelled:"\u5DF2\u53D6\u6D88",canceled:"\u5DF2\u53D6\u6D88",failed:"\u5931\u8D25",error:"\u51FA\u9519",completed:"\u5DF2\u5B8C\u6210",skipped:"\u5DF2\u8DF3\u8FC7",done:"\u5DF2\u5B8C\u6210",succeeded:"\u5DF2\u5B8C\u6210",blocked:"\u5DF2\u963B\u585E",disconnected:"\u5DF2\u65AD\u5F00",approved:"\u5DF2\u901A\u8FC7",rejected:"\u672A\u901A\u8FC7",unknown:"\u5F85\u6838\u5BF9",awaiting_review:"\u5F85\u9A8C\u6536",review:"\u5F85\u9A8C\u6536",assigned:"\u5DF2\u5206\u914D",submitted:"\u5F85\u9A8C\u6536",open:"\u5F85\u5904\u7406",waiting:"\u7B49\u5F85\u4E2D",answered:"\u5DF2\u56DE\u7B54",written:"\u5DF2\u5199\u5165",retained:"\u5DF2\u4FDD\u7559",withdrawn:"\u5DF2\u64A4\u56DE",reported:"\u5F85\u9A8C\u6536","awaiting-report":"\u7B49\u5F85\u6210\u5458\u62A5\u544A",transferring:"\u6B63\u5728\u79FB\u4EA4",settled:"\u672C\u8F6E\u5DF2\u7ED3\u675F","awaiting-stop":"\u7B49\u5F85\u505C\u6B62","awaiting-ack":"\u7B49\u5F85\u56DE\u6267",working:"\u6267\u884C\u4E2D",expired:"\u5DF2\u5931\u6548",connecting:"\u6B63\u5728\u8FDE\u63A5",answering:"\u63D0\u4EA4\u4E2D",writing:"\u5199\u5165\u4E2D",lost:"\u8FDE\u63A5\u4E22\u5931",closed:"\u5DF2\u5173\u95ED",resolved:"\u5DF2\u5904\u7406",requires_action:"\u7B49\u5F85\u5904\u7406"},bt=e=>vn[e]??e??"\u5F85\u5C31\u7EEA",Bt=e=>!e.status||["open","pending","waiting"].includes(e.status);function ca(e){async function t(n,a,...o){let i=await e.rpc.call("/api",`godbot/${n}`,{args:a},...o);if(!i.ok)throw new Error(`${i.error.code} \xB7 ${i.error.message}`);return i.value}return{machineHost:n=>n.action==="enable"||n.action==="disable"?t("machineHost",{request:n},AbortSignal.timeout(12e4)):t("machineHost",{request:n}),machine:(n,a)=>{let o=n.method==="desktop.requestControl"||n.method==="desktop.signal"&&n.params?.signal?.type==="offer";return t("machine",{request:n},a??(o?AbortSignal.timeout(12e4):void 0))},terminalStatus:n=>t("terminalStatus",{request:n}),terminalOpen:n=>t("terminalOpen",{request:n}),terminalRead:(n,a)=>t("terminalRead",{request:n},a),terminalWrite:n=>t("terminalWrite",{request:n}),terminalResize:n=>t("terminalResize",{request:n}),terminalClose:n=>t("terminalClose",{request:n}),snapshot:n=>t("snapshot",n??{}),dispatch:n=>t("dispatch",{request:n}),slashCommands:n=>t("slashCommands",{target:n}),claudeReportSession:n=>t("claudeReportSession",{target:n}),claudeStats:n=>t("claudeStats",{target:n}),runSlash:n=>t("dispatch",{request:{...n,action:"slash.run"}})}}function da(e){let t=new Map;async function n(a){let o=JSON.stringify(a,(s,c)=>c&&typeof c=="object"&&!Array.isArray(c)?Object.fromEntries(Object.entries(c).sort(([x],[w])=>x.localeCompare(w))):c),i=await crypto.subtle.digest("SHA-256",new TextEncoder().encode(o));return"dsh.godbot.request.v1."+Array.from(new Uint8Array(i),s=>s.toString(16).padStart(2,"0")).join("")}return{async begin(a){let o=await n(a),i=t.get(o);try{i??=e?.getItem(o)}catch{}i??=crypto.randomUUID(),t.set(o,i);try{e?.setItem(o,i)}catch{}return{key:o,id:i}},complete({key:a,id:o}){t.get(a)===o&&t.delete(a);try{e?.getItem(a)===o&&e.removeItem(a)}catch{}}}}function Ft(e){return{taskId:e.id,expectedOwnerId:e.ownerId,expectedRevision:e.revision}}function Ht(e,t=95){let n=Ee(e).trim(),a=n.replace(/\s+/gu," ");return{full:n,summary:a.length>t?a.slice(0,t).trimEnd()+"\u2026":a,expandable:a!==n||a.length>t}}var g=Te(Ie(),1);var xe=Te(Ie(),1);var wn=1600;function mt(e){return navigator.clipboard?.writeText?navigator.clipboard.writeText(e):new Promise((t,n)=>{let a=document.createElement("textarea");a.value=e,a.setAttribute("readonly",""),a.style.cssText="position:fixed;top:0;left:0;opacity:0;pointer-events:none",document.body.append(a),a.select();let o=document.execCommand?.("copy")===!0;a.remove(),o?t():n(new Error("copy failed"))})}function xn({id:e,className:t}){let[n,a]=(0,xe.useState)(!1),o=(0,xe.useRef)(void 0);if((0,xe.useEffect)(()=>()=>clearTimeout(o.current),[]),typeof e!="string"||e==="")return null;let i=c=>{c.stopPropagation(),mt(e).then(()=>{a(!0),clearTimeout(o.current),o.current=setTimeout(()=>a(!1),wn)},()=>{})},s=n?h("Session ID copied"):h("Copy session ID");return(0,xe.createElement)("button",{type:"button",className:t?`bt-copy-id ${t}`:"bt-copy-id","data-copied":n||void 0,"aria-label":s,title:`${s}
${e}`,onClick:i},n?(0,xe.createElement)(zt,{key:"done"}):(0,xe.createElement)(Ot,{key:"copy"}))}function pa({id:e,className:t}){return typeof e!="string"||e===""?null:(0,xe.createElement)("div",{className:t?`bt-sid ${t}`:"bt-sid"},(0,xe.createElement)("span",{className:"bt-sid-label"},"ID"),(0,xe.createElement)("code",{className:"bt-sid-value",title:e},e),(0,xe.createElement)(xn,{id:e}))}var ga=`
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
`;var le=Te(Ie(),1);function yn(e){let t=new Promise((n,a)=>{let o=document.createElement("canvas");o.width=e.naturalWidth,o.height=e.naturalHeight,o.getContext("2d").drawImage(e,0,0),o.toBlob(i=>i?n(i):a(new Error("Image encoding failed")),"image/png")});return navigator.clipboard.write([new ClipboardItem({"image/png":t})])}async function kn(e,t){if(!window.showSaveFilePicker){let o=document.createElement("a");o.href=e,o.download=t,o.click();return}let n=await window.showSaveFilePicker({suggestedName:t}),a=await fetch(e,{credentials:"same-origin",cache:"no-store"});if(!a.ok||!a.body)throw new Error("Image download failed");await a.body.pipeTo(await n.createWritable())}function qt({src:e,downloadUrl:t,name:n,onError:a,onLoad:o}){let i=(0,le.useRef)(null),s=(0,le.useRef)(null),[c,x]=(0,le.useState)(!1),[w,b]=(0,le.useState)(null),[u,y]=(0,le.useState)(""),[m,f]=(0,le.useState)(""),p=(0,le.useRef)();(0,le.useEffect)(()=>()=>clearTimeout(p.current),[]);let k=u==="Could not copy the image. Right-click again to use the browser menu.";(0,le.useLayoutEffect)(()=>{let E=s.current;if(!E)return;E.showPopover();let P=E.getBoundingClientRect();return E.style.left=Math.max(0,Math.min(w.x,window.innerWidth-P.width))+"px",E.style.top=Math.max(0,Math.min(w.y,window.innerHeight-P.height))+"px",E.querySelector("button").focus({preventScroll:!0}),()=>E.hidePopover()},[w]);function T(){i.current?.naturalWidth&&(b(null),x(!0))}function B(){b(null),x(!1)}function I(E){if(!i.current?.naturalWidth||k||!window.ClipboardItem||!navigator.clipboard?.write||!HTMLElement.prototype.showPopover)return;E.preventDefault();let P=E.currentTarget,_=P.getBoundingClientRect(),Q=E.type==="keydown"||!E.clientX&&!E.clientY;b({target:P,x:Q?_.left:E.clientX,y:Q?_.bottom:E.clientY})}function L(){b(null),w?.target.focus({preventScroll:!0})}function Y(E){(E.key==="ContextMenu"||E.shiftKey&&E.key==="F10")&&I(E)}async function se(){L(),clearTimeout(p.current),f("Copying image\u2026");try{await yn(i.current),y(""),f("Image copied"),p.current=setTimeout(()=>f(""),2e3)}catch{f(""),y("Could not copy the image. Right-click again to use the browser menu.")}}async function ce(){L();try{await kn(t,n),y("")}catch(E){E.name!=="AbortError"&&y("Could not save this file")}}let F=(0,le.createElement)(le.Fragment,null,w&&(0,le.createElement)("div",{ref:s,className:"gb-transfer-image-menu",popover:"auto",role:"menu","aria-label":h("{name} actions",{name:n}),onToggle:E=>{E.newState==="closed"&&b(null)},onBlur:E=>{E.relatedTarget&&!E.currentTarget.contains(E.relatedTarget)&&b(null)},onKeyDown:E=>{E.key==="Escape"?(E.preventDefault(),E.stopPropagation(),L()):jt(s.current,E,w.target)}},(0,le.createElement)("button",{type:"button",role:"menuitem",onClick:se},h("Copy image")),(0,le.createElement)("button",{type:"button",role:"menuitem",onClick:ce},h("Save image as\u2026"))),m&&(0,le.createElement)("small",{className:"gb-transfer-muted",role:"status"},h(m)),u&&(0,le.createElement)("small",{className:"gb-modal-note",role:"alert"},h(u)));return(0,le.createElement)(le.Fragment,null,(0,le.createElement)("button",{type:"button",className:"gb-transfer-image-trigger","aria-label":h("Enlarge {name}",{name:n}),"aria-haspopup":"dialog",title:h("Double-click to enlarge"),onClick:E=>{E.detail===0&&T()},onDoubleClick:T,onContextMenu:I,onKeyDown:Y},(0,le.createElement)("img",{ref:i,className:"gb-transfer-image",src:e,alt:n,loading:"lazy",decoding:"async",draggable:!1,onError:a,onLoad:o})),c?(0,le.createElement)(Re,{title:n,close:B,closeLabel:h("Close"),dismissOnBackdrop:!0},(0,le.createElement)("img",{className:"gb-transfer-image-full",src:e,alt:n,tabIndex:0,"aria-haspopup":"menu",onContextMenu:I,onKeyDown:Y,onError:a}),F):F)}var Ut=`.gb-transfer-content .gb-transfer-image-trigger {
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
`;var Wt=`.gb-transfer-sign-in {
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
`;var gt="/api/godbot/transfers",Ze=1<<20,ft=4500;function ht(e){return"/items/"+encodeURIComponent(e)}function at(e){return"/uploads/"+encodeURIComponent(e)}async function Pe(e,{method:t="GET",data:n,body:a,signal:o}={}){let i=await fetch(gt+e,{method:t,credentials:"same-origin",cache:"no-store",signal:o,headers:n===void 0?a===void 0?void 0:{"content-type":"application/octet-stream"}:{"content-type":"application/json"},body:n===void 0?a:JSON.stringify(n)}),s=await i.json().catch(()=>null);if(!i.ok){let c;i.status===401?c=h("Sign in to your Godbot account to use file transfer."):i.status===404&&e==="/state"?c=h("This relay does not support file transfer yet."):c=typeof s?.error=="string"?_e(s.error):h("Could not reach file transfer.");let x=new Error(c);throw x.status=i.status,x.signedOut=i.status===403&&s?.error==="Sign in to your Godbot account to use File Transfer.",x}return s}function rt(e,t){if(t===e.deviceId)return h("This device");let a=e.devices.find(o=>o.deviceId===t)?.name;return a?e.devices.some(o=>o.deviceId!==t&&o.name===a)?a+" \xB7 "+t.slice(-6):a:h("Device {id}",{id:t?.slice(-6)??""})}function vt(e){let t=e,n=["B","KiB","MiB","GiB","TiB","PiB"],a=0;for(;t>=1024&&a<n.length-1;)t/=1024,a++;return new Intl.NumberFormat(dt(),{maximumFractionDigits:a?1:0}).format(t)+" "+n[a]}function pt(e){let t=new Date(e);return Number.isFinite(t.getTime())?new Intl.DateTimeFormat(dt(),{dateStyle:"medium",timeStyle:"short"}).format(t):""}function Ne(e,t,n={}){return(0,g.createElement)("button",{type:"button",onClick:t,...n},e)}function ze(e,t=!1){return(0,g.createElement)("p",{className:"gb-modal-note",role:t?"alert":"status"},e)}function Sn({value:e}){let[t,n]=(0,g.useState)(""),a=(0,g.useRef)();(0,g.useEffect)(()=>()=>clearTimeout(a.current),[]);async function o(){let i="Copied";try{await mt(e)}catch{i="Copy failed. Select the text to copy it."}n(i),clearTimeout(a.current),a.current=setTimeout(()=>n(""),1800)}return(0,g.createElement)(g.Fragment,null,Ne(h(t==="Copied"?"Copied":"Copy"),o),(0,g.createElement)("span",{className:"gb-transfer-visually-hidden",role:"status"},t?h(t):""))}function Tn({state:e,busy:t,save:n}){let[a,o]=(0,g.useState)(null),i=a===null?e.retentionDays:Number(a),s=Number.isSafeInteger(i)&&i>0;return(0,g.createElement)("details",{className:"gb-transfer-settings"},(0,g.createElement)("summary",{title:h("Transfer settings"),"aria-label":h("Transfer settings")},(0,g.createElement)(G,{name:"sliders",size:18})),(0,g.createElement)("div",{className:"gb-transfer-settings-body"},(0,g.createElement)("form",{className:"gb-transfer-inline-form gb-transfer-retention",onSubmit:async c=>{c.preventDefault(),s&&await n(i)&&o(null)}},(0,g.createElement)("label",null,h("Retention (days)"),(0,g.createElement)("input",{type:"number",min:1,step:1,value:a??e.retentionDays,onChange:c=>o(c.target.value)})),(0,g.createElement)("button",{type:"submit",disabled:t||!s||i===e.retentionDays},h("Save"))),(0,g.createElement)("p",{className:"gb-transfer-muted"},h("The retention period starts when an upload completes. Changes apply to uploads completed after you save."))))}function In({state:e,devices:t,choice:n,setChoice:a,busy:o}){return(0,g.createElement)("label",{className:"gb-transfer-targets"},h("Send to"),(0,g.createElement)("select",{value:n,disabled:o,onChange:i=>a(i.target.value)},(0,g.createElement)("option",{value:""},h("All devices")),n&&!t.some(i=>i.deviceId===n)&&(0,g.createElement)("option",{value:n,disabled:!0},h("Selected device is unavailable")),t.map(i=>{let s=rt(e,i.deviceId);return(0,g.createElement)("option",{key:i.deviceId,value:i.deviceId,disabled:!i.trusted},i.trusted?s:h("{name} \xB7 Unavailable",{name:s}))})))}function Rn({item:e,state:t}){if(!e.targets.length)return null;let n=e.targets.filter(a=>e.receivedBy?.[a]).length;return(0,g.createElement)("details",{className:"gb-transfer-receipts"},(0,g.createElement)("summary",null,h("Received by {count}/{total}",{count:n,total:e.targets.length})),(0,g.createElement)("ul",null,e.targets.map(a=>(0,g.createElement)("li",{key:a},(0,g.createElement)("span",null,rt(t,a)),(0,g.createElement)("small",null,e.receivedBy?.[a]?h("Received"):h("Awaiting receipt"))))))}function En({item:e,state:t,allDevices:n,onReceive:a,busy:o,showTime:i,onImageLoad:s}){let[c,x]=(0,g.useState)(!1),w=e.expiresAt>0&&e.expiresAt<=Date.now(),b=e.localStatus==="received",u=e.localStatus==="receiving",y=e.senderId===t.deviceId,m=rt(t,e.senderId),f=e.targets.length>0&&e.targets.every(I=>e.receivedBy?.[I]),p=gt+ht(e.id)+"/download",k=e.name||h("File"),T=b&&e.previewable&&!c,B=e.kind==="text"&&typeof e.text=="string";return(0,g.createElement)("li",{className:"gb-transfer-item","data-own":y||void 0},i&&(0,g.createElement)("time",{className:"gb-transfer-time",dateTime:new Date(e.committedAt).toISOString()},pt(e.committedAt)),(0,g.createElement)("div",{className:"gb-transfer-message"},(0,g.createElement)("span",{className:"gb-transfer-avatar",title:m,"aria-label":m},y?(0,g.createElement)(G,{name:"monitor",size:18}):Array.from(m)[0]),(0,g.createElement)("div",{className:"gb-transfer-content"},!y&&(0,g.createElement)("small",{className:"gb-transfer-sender"},m),B&&(0,g.createElement)("p",{className:"gb-transfer-text",dir:"auto"},e.text),e.kind==="text"&&u&&(0,g.createElement)("span",{className:"gb-transfer-muted",role:"status"},h("Receiving\u2026")),e.kind==="file"&&(T?(0,g.createElement)(qt,{src:gt+ht(e.id)+"/preview",downloadUrl:p,name:k,onLoad:s,onError:()=>x(!0)}):(0,g.createElement)("div",{className:"gb-transfer-file"},(0,g.createElement)("span",{className:"gb-transfer-file-icon"},(0,g.createElement)(G,{name:"folder",size:22})),(0,g.createElement)("div",null,(0,g.createElement)("strong",{dir:"auto"},k),(0,g.createElement)("small",null,vt(e.size))),b?(0,g.createElement)("a",{className:"gb-transfer-save",href:p,download:k},h("Save file")):!w&&Ne(h(u?"Receiving\u2026":e.localStatus==="error"?"Retry":"Receive file"),()=>a(e.id),{disabled:o||u}))),e.error&&ze(_e(e.error),!0),e.kind==="text"&&e.localStatus==="error"&&!w&&Ne(h("Retry"),()=>a(e.id),{disabled:o}),(0,g.createElement)("details",{className:"gb-transfer-details"},(0,g.createElement)("summary",{title:h("Details"),"aria-label":h("Details")},(0,g.createElement)(G,{name:"more",size:15})),(0,g.createElement)("div",{className:"gb-transfer-meta"},(0,g.createElement)("time",null,pt(e.committedAt)),y&&(0,g.createElement)("small",null,h(f?"Received":"Sent")),e.expiresAt>0&&(0,g.createElement)("small",null,w?h("Expired"):h("Available until {time}",{time:pt(e.expiresAt)})),B&&(0,g.createElement)(Sn,{value:e.text}),(n||e.targets.length>1)&&(0,g.createElement)(Rn,{item:e,state:t}))))))}function Pn(e,t){return e.committedAt?!t?.committedAt||e.committedAt-t.committedAt>=5*6e4?!0:new Date(e.committedAt).toDateString()!==new Date(t.committedAt).toDateString():!1}function Dn({upload:e,state:t,busy:n,canResume:a,resume:o,reselect:i,retry:s,cancel:c,progress:x}){let w=e.status==="staging",b=e.status==="uploading",u=Math.ceil(e.size/Ze),y=x?.id===e.id?x.nextChunk:e.nextChunk;return(0,g.createElement)("li",{className:"gb-transfer-item gb-transfer-pending","data-own":!0},(0,g.createElement)("div",{className:"gb-transfer-row"},(0,g.createElement)("strong",null,e.kind==="text"?h("Text"):e.name||h("File")),(0,g.createElement)("small",null,vt(e.size))),(0,g.createElement)("p",{className:"gb-transfer-muted"},(e.targets??[]).map(m=>rt(t,m)).join(" \xB7 ")),(0,g.createElement)("div",{className:"gb-transfer-row"},(0,g.createElement)("small",null,h(b?"Uploading\u2026":w?"Waiting to upload":"Upload paused")),w&&x?.id===e.id&&u>0&&(0,g.createElement)("progress",{max:u,value:y,"aria-label":h("Preparing upload")}),(0,g.createElement)("div",{className:"gb-transfer-actions"},w&&y>=u&&Ne(h("Send"),()=>o(e),{disabled:n}),w&&y<u&&a&&Ne(h("Resume"),()=>o(e),{disabled:n}),w&&y<u&&!a&&e.kind==="file"&&Ne(h("Choose original file"),()=>i(e),{disabled:n}),!w&&!b&&Ne(h("Retry"),()=>s(e.id),{disabled:n}),!b&&Ne(h("Cancel"),()=>c(e.id),{disabled:n}))),w&&y<u&&!a&&e.kind==="text"&&(0,g.createElement)("p",{className:"gb-transfer-muted"},h("Enter the original text below to resume.")),e.error&&ze(_e(e.error),!0))}function An({canSend:e,text:t,setText:n,files:a,addFiles:o,removeFile:i,busy:s,send:c}){let x=(0,g.useRef)(null),[w,b]=(0,g.useState)(!1);return(0,g.createElement)("form",{className:"gb-transfer-composer","data-dragging":w||void 0,onSubmit:u=>{u.preventDefault(),c()},onDragOver:u=>{Array.from(u.dataTransfer.types).includes("Files")&&(u.preventDefault(),!s&&e&&b(!0))},onDragLeave:u=>{u.currentTarget.contains(u.relatedTarget)||b(!1)},onDrop:u=>{u.preventDefault(),b(!1),!s&&e&&o(u.dataTransfer.files)}},(0,g.createElement)("textarea",{value:t,rows:2,readOnly:s||!e,placeholder:h("Type or paste text, a link, or a screenshot"),"aria-label":h("Transfer message"),enterKeyHint:"send",onChange:u=>n(u.target.value),onKeyDown:u=>{u.key!=="Enter"||u.shiftKey||u.nativeEvent.isComposing||u.keyCode===229||(u.preventDefault(),!s&&e&&u.currentTarget.form.requestSubmit())},onPaste:u=>{let y=Array.from(u.clipboardData.files);y.length&&!s&&e&&(u.clipboardData.getData("text/plain")||u.preventDefault(),o(y))}}),a.length>0&&(0,g.createElement)("ul",{className:"gb-transfer-attachments"},a.map(u=>(0,g.createElement)("li",{key:u.key},(0,g.createElement)("span",null,u.file.name||h("File")),(0,g.createElement)("small",null,vt(u.file.size)),Ne(h("Remove"),()=>i(u.key),{disabled:s,"aria-label":h("Remove {name}",{name:u.file.name||h("File")})})))),(0,g.createElement)("div",{className:"gb-transfer-row"},(0,g.createElement)("div",{className:"gb-transfer-actions"},(0,g.createElement)("input",{ref:x,type:"file",multiple:!0,hidden:!0,onChange:u=>{o(u.currentTarget.files),u.currentTarget.value=""}}),Ne((0,g.createElement)(G,{name:"folder",size:20}),()=>x.current?.click(),{disabled:s||!e,className:"gb-transfer-attach",title:h("Attach files"),"aria-label":h("Attach files")})),(0,g.createElement)("button",{type:"submit",className:"gb-modal-primary",disabled:s||!e||!t.trim()&&a.length===0},h("Send"))))}function zn({state:e,feed:t,refresh:n}){let[a,o]=(0,g.useState)(null),[i,s]=(0,g.useState)(""),[c,x]=(0,g.useState)([]),[w,b]=(0,g.useState)(!1),[u,y]=(0,g.useState)(""),[m,f]=(0,g.useState)(null),[p,k]=(0,g.useState)([]),T=(0,g.useRef)(null),B=(0,g.useRef)(new Map),I=(0,g.useRef)(null),L=(0,g.useRef)(null),Y=(0,g.useRef)(0),se=(0,g.useRef)(null),ce=(0,g.useRef)(null),F=(0,g.useRef)(!0),E=(0,g.useRef)(null),P=e.devices.filter(v=>v.deviceId!==e.deviceId),_=P.filter(v=>v.trusted),Q=_[0]?.deviceId,$=a??Q??"",ee=_.find(v=>v.deviceId===$),j=ee?[ee.deviceId]:$?[]:_.map(v=>v.deviceId),te=t?.items??[],oe=new Set(te.map(v=>v.id)),ie=p.flatMap(v=>v.items).filter(v=>!oe.has(v.id)&&v.expiresAt>Date.now()),H=[...te,...ie].reverse().filter(v=>!$||(v.senderId===e.deviceId?v.targets.includes($):v.senderId===$)),ue=(t?.uploads??[]).filter(v=>!$||v.targets?.includes($)),pe=p.length?p[p.length-1].nextCursor:t?.nextCursor;(0,g.useEffect)(()=>{let v=p.filter(q=>q.items.some(ae=>ae.localStatus==="receiving"&&ae.expiresAt>Date.now()));if(!v.length)return;let S=new AbortController,R;async function M(){let q=new Map;for(let ae of v){if(S.signal.aborted)return;try{let he=await Pe("/items?before="+encodeURIComponent(ae.before),{signal:S.signal});for(let we of he.items)q.set(we.id,we)}catch{}}S.signal.aborted||(q.size?k(ae=>ae.map(he=>({...he,items:he.items.map(we=>q.get(we.id)??we)}))):R=setTimeout(M,ft))}return R=setTimeout(M,ft),()=>{S.abort(),clearTimeout(R)}},[p]),(0,g.useEffect)(()=>()=>T.current?.abort(),[]),(0,g.useEffect)(()=>{Q&&o(v=>v??Q)},[Q]),(0,g.useLayoutEffect)(()=>{let v=se.current;ce.current!==$||F.current?(v.scrollTop=v.scrollHeight,ce.current=$,F.current=!0):E.current!==null&&(v.scrollTop+=v.scrollHeight-E.current),E.current=null},[$,t,p]);async function J(v,{reload:S=!0}={}){if(T.current)return!1;let R=new AbortController;T.current=R,b(!0),y("");let M=!1;try{await v(R.signal),M=!0}catch(q){R.signal.aborted||y(q.message)}finally{R.signal.aborted||(S&&await n(),b(!1),f(null)),T.current=null}return M}function re(v){J(async S=>{await Pe(ht(v)+"/receive",{method:"POST",signal:S}),p.some(R=>R.items.some(M=>M.id===v))&&k(R=>R.map(M=>({...M,items:M.items.map(q=>q.id===v?{...q,localStatus:"receiving",error:""}:q)})))})}function fe(){se.current&&F.current&&(se.current.scrollTop=se.current.scrollHeight)}function de(v){let S=Array.from(v,R=>({file:R,key:++Y.current}));S.length&&x(R=>[...R,...S])}async function ge(v,S,R){let M=Math.ceil(v.size/Ze);if(S&&S.size!==v.size)throw new Error(h("Choose the original file or text to resume."));if(v.nextChunk<M&&!S)throw new Error(h("Choose the original file or text to resume."));for(let q=0;S&&q<M;q++){let ae=q*Ze;await Pe(at(v.id)+"/chunks/"+q,{method:"PUT",body:S.slice(ae,ae+Ze),signal:R}),f({id:v.id,nextChunk:q+1})}await Pe(at(v.id)+"/commit",{method:"POST",signal:R}),B.current.delete(v.id)}async function Ce(v,S,R,M,q,ae){let he=await Pe("/uploads",{method:"POST",data:{kind:v,name:R,mime:M,size:S.size,targets:j},signal:ae});B.current.set(he.id,S),q(),await ge(he,S,ae)}function U(){!j.length||!i.trim()&&!c.length||(F.current=!0,J(async v=>{if(i.trim()){let S=new Blob([new TextEncoder().encode(i)]);await Ce("text",S,"","text/plain",()=>s(""),v)}for(let S of c){let R=S.file;await Ce("file",R,R.name||h("File"),R.type,()=>{x(M=>M.filter(q=>q.key!==S.key))},v)}}))}function C(v){let R=v.nextChunk>=Math.ceil(v.size/Ze)?null:B.current.get(v.id)??(v.kind==="text"&&i.trim()?new Blob([new TextEncoder().encode(i)]):null),M=R&&!B.current.has(v.id);J(async q=>{await ge(v,R,q),M&&s("")})}function W(v){L.current=v,I.current?.click()}return(0,g.createElement)("div",{className:"gb-transfer-panel"},(0,g.createElement)("div",{className:"gb-transfer-toolbar"},(0,g.createElement)(In,{state:e,devices:P,choice:$,setChoice:o,busy:w}),(0,g.createElement)(Tn,{state:e,busy:w,save:v=>J(S=>Pe("/settings",{method:"PATCH",data:{retentionDays:v},signal:S}))})),!P.length&&ze(h("Sign in to the same account on another device to send messages and files.")),($&&!ee||P.length>0&&_.length===0)&&ze(h($?"Selected device is unavailable":"No account devices are available.")),u&&ze(u,!0),(0,g.createElement)("div",{ref:se,className:"gb-transfer-history",role:"region","aria-label":h("Transfer history"),tabIndex:0,onScroll:v=>{let S=v.currentTarget;F.current=S.scrollHeight-S.scrollTop-S.clientHeight<40}},pe&&Ne(h("Load older transfers"),()=>{J(async v=>{let S=await Pe("/items?before="+encodeURIComponent(pe),{signal:v});E.current=se.current?.scrollHeight??null,k(R=>[...R,{...S,before:pe}])},{reload:!1})},{disabled:w,className:"gb-transfer-more"}),!t&&ze(h("Loading\u2026")),t&&!H.length&&!ue.length&&ze(h("No messages yet.")),(0,g.createElement)("ul",{className:"gb-transfer-list"},H.map((v,S)=>(0,g.createElement)(En,{showTime:Pn(v,H[S-1]),onImageLoad:fe,key:v.id,item:v,state:e,allDevices:!$,busy:w,onReceive:re})),ue.map(v=>(0,g.createElement)(Dn,{key:v.id,upload:v,state:e,busy:w,progress:m,resume:C,reselect:W,canResume:B.current.has(v.id)||v.kind==="text"&&!!i.trim(),retry:S=>{J(R=>Pe(at(S)+"/retry",{method:"POST",signal:R}))},cancel:S=>{J(async R=>{await Pe(at(S),{method:"DELETE",signal:R}),B.current.delete(S)})}})))),(0,g.createElement)("input",{ref:I,type:"file",hidden:!0,onChange:v=>{let S=v.currentTarget.files?.[0],R=L.current;v.currentTarget.value="",L.current=null,S&&R&&J(M=>ge(R,S,M))}}),(0,g.createElement)(An,{canSend:j.length>0,text:i,setText:s,files:c,busy:w,send:U,addFiles:de,removeFile:v=>x(S=>S.filter(R=>R.key!==v))}))}function On({refresh:e}){let[t,n]=(0,g.useState)(!1);return t?(0,g.createElement)(nt,{onChanged:e}):(0,g.createElement)("div",{className:"gb-transfer-sign-in"},(0,g.createElement)(G,{name:"transfer",size:26}),(0,g.createElement)("p",{role:"status"},h("Sign in to your Godbot account to use file transfer.")),Ne(h("Sign in"),()=>n(!0),{className:"gb-modal-primary"}))}function Ln({close:e}){let[t,n]=(0,g.useState)(null),[a,o]=(0,g.useState)(!1),[i,s]=(0,g.useState)(null),[c,x]=(0,g.useState)(""),w=(0,g.useRef)(null),b=(0,g.useRef)(0),u=(0,g.useCallback)(async()=>{let m=w.current?.signal;if(!m||m.aborted)return;let f=++b.current,p;try{if(p=await Pe("/state",{signal:m}),m.aborted||f!==b.current)return;if(!p?.deviceId){n(null),s(null),o(!0),x("");return}o(!1);let k=p.accountId+"/"+p.deviceId;n(p);let T=await Pe("/items",{signal:m});if(m.aborted||f!==b.current)return;s({key:k,value:T}),x("")}catch(k){if(m.aborted||f!==b.current)return;(k.status===401||k.status===403||!p&&k.status===404)&&(n(null),s(null)),o(!!k.signedOut),x(k.signedOut?"":k.message)}},[]);(0,g.useEffect)(()=>{let m=new AbortController;w.current=m;let f;async function p(){await u(),m.signal.aborted||(f=setTimeout(p,ft))}return p(),()=>{m.abort(),clearTimeout(f)}},[u]);let y=t?t.accountId+"/"+t.deviceId:"";return(0,g.createElement)(Re,{title:h("File Transfer Assistant"),close:e,closeLabel:h("Close")},(0,g.createElement)("style",null,Wt+Ut),c&&ze(c,!0),a&&(0,g.createElement)(On,{refresh:u}),!t&&!c&&!a&&ze(h("Loading\u2026")),t&&(0,g.createElement)(zn,{key:y,state:t,feed:i?.key===y?i.value:null,refresh:u}))}function Da({onOpen:e,disabledReason:t}={}){let[n,a]=(0,g.useState)(!1),o=h("File Transfer Assistant");return(0,g.createElement)(g.Fragment,null,(0,g.createElement)("button",{type:"button",className:"gb-workspace-action",title:t??o,"aria-label":o,disabled:!!t,"aria-description":t,"aria-haspopup":"dialog","aria-expanded":e?void 0:n,onClick:e??(()=>a(!0))},(0,g.createElement)(G,{name:"transfer",size:17})),n&&(0,g.createElement)(Ln,{close:()=>a(!1)}))}var $t="workbench-sync-v1";var Mn=/^[A-Za-z0-9_-]{22}$/u;function _t(e){return typeof e=="string"&&Mn.test(e)}function Gt(e,t,n){let{sync:a,...o}=e;if(!_t(a?.token))return null;if(a.unchanged===!0)return t?.token===a.token?t:null;if(!n)return a.delta?null:{token:a.token,value:o};let i=a.rows;if(i!==void 0&&(!Array.isArray(i)||i.length>256||!i.every(_t))||!Array.isArray(o.items))return null;if(a.delta!==!0)return i&&i.length!==o.items.length?null:{token:a.token,rows:i,value:o};if(!t?.rows||!i||!Array.isArray(a.changed)||a.changed.length!==o.items.length)return null;let s=new Map;for(let[w,b]of a.changed.entries()){if(!Number.isSafeInteger(b)||b<0||b>=i.length||s.has(b))return null;s.set(b,o.items[w])}let c=new Map(t.rows.map((w,b)=>[w,t.value.items[b]])),x=i.map((w,b)=>s.has(b)?s.get(b):c.get(w));return x.some(w=>!w||typeof w!="object")?null:{token:a.token,rows:i,value:{...o,items:x}}}function Kt({chat:e=!1,supported:t=()=>!0}={}){let n=null,a=0,o=!0,i=!1;function s(){a+=1,n=null,o=!0,i=!1}return{reset:s,delay(c){return i?50:c},async read(c,{signal:x,wait:w=!1}={}){let b=++a,u=n,y=o&&w&&!!u,m=o?u?{token:u.token,...u.rows?.length?{rows:u.rows}:{},...y?{wait:!0}:{}}:{}:void 0;try{let f=await c(m,x);x?.throwIfAborted();let p=f?.sync?Gt(f,u,e):null;if(f?.sync&&!p&&(f=await c({},x),x?.throwIfAborted(),p=f?.sync?Gt(f,null,e):null,f?.sync&&!p))throw new Error("Could not synchronize the remote workbench.");return b===a&&(n=p,o=t(p?.value??f),i=o&&!!p&&(!y||p!==u||f.sync?.waited===!0)),p?.value??f}catch(f){throw b===a&&!x?.aborted&&s(),f}}}}function Vt(e,t,n=()=>{}){let a=null,o,i=!1,s=!1,c=()=>!globalThis.document?.hidden,x=(y,m)=>{clearTimeout(o),o=setTimeout(()=>{w(m)},y)},w=async y=>{if(s)return;let m=new AbortController,f=y&&c();a={controller:m,watching:f};try{await e(m.signal,f)}finally{if(a=null,s)return;i?(i=!1,x(0,!1)):c()?x(t(),!0):x(15e3,!1)}},b=()=>{s||(a?(i=!0,a.watching&&a.controller.abort()):x(0,!1))},u=y=>{if(!c()){a?.watching&&a.controller.abort(),a||x(15e3,!1);return}n(y.type==="online"),b()};return globalThis.document?.addEventListener("visibilitychange",u),globalThis.addEventListener?.("online",u),w(!1),{refresh:b,close(){s=!0,a?.controller.abort(),clearTimeout(o),globalThis.document?.removeEventListener("visibilitychange",u),globalThis.removeEventListener?.("online",u)}}}var r=Te(Ie(),1);var wt=`.gb-modal:has(.gb-workbenches) {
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
`;var be=(e,t,n)=>(0,r.createElement)("button",{type:"button",onClick:t,...n},e),Qe=(e,t)=>(0,r.createElement)("option",{key:e,value:e},t||e),$e=e=>e?.message||String(e);async function Me(e,t,n=!1){let a=await fetch("/api/godbot/rpc/workbench",{method:"POST",credentials:"same-origin",cache:"no-store",signal:t,keepalive:n,headers:{"content-type":"application/json"},body:JSON.stringify(e)}),o=await a.json();if(!a.ok||!o.ok)throw Object.assign(new Error(o.error?.message||"HTTP "+a.status),{code:o.error?.code});return o.value}function Ke(e,t,n=0){let[a,o]=(0,r.useState)({value:null,error:""});return(0,r.useEffect)(()=>{if(!e)return;let i=new AbortController,s;async function c(){try{let x=await e(i.signal);i.signal.aborted||o({value:x,error:""})}catch(x){i.signal.aborted||o(w=>({...w,error:$e(x)}))}!i.signal.aborted&&n&&(s=setTimeout(c,n))}return c(),()=>{i.abort(),clearTimeout(s)}},[e,t,n]),a}function et({result:e}){return e.error?(0,r.createElement)("p",{role:"alert",className:"gb-error"},e.error):e.value==null?(0,r.createElement)("p",{role:"status"},h("Connecting\u2026")):null}function xt({label:e,submit:t,disabled:n,single:a=!1}){let[o,i]=(0,r.useState)(""),[s,c]=(0,r.useState)(!1),[x,w]=(0,r.useState)(""),b=(0,r.useRef)(null),u=(0,r.useRef)(!1);return(0,r.createElement)("form",{className:"gb-wb-form",onSubmit:async m=>{if(m.preventDefault(),u.current||!o.trim()||n)return;let f=o.trim();b.current?.value!==f&&(b.current={value:f,id:crypto.randomUUID()}),u.current=!0,c(!0),w("");try{await t(f,b.current.id),b.current=null,i("")}catch(p){w($e(p))}finally{u.current=!1,c(!1)}}},(0,r.createElement)("label",null,e,(0,r.createElement)(a?"input":"textarea",{value:o,disabled:s||n,onChange:m=>i(m.target.value)})),(0,r.createElement)("button",{type:"submit",disabled:s||n||!o.trim()},e),x&&(0,r.createElement)("p",{role:"alert",className:"gb-error"},x))}function Bn({remote:e,entity:t,room:n,part:a,writable:o,revision:i}){let[s,c]=(0,r.useState)(0),[x,w]=(0,r.useState)(null),b=(0,r.useCallback)(f=>e(n?"room-chat":"chat",n?{roomId:t.id,cursor:x}:{botId:t.id,partId:a,cursor:x},f),[e,n,t.id,a,x]),u=Ke(b,i+s,4e3),y=(u.value?.items||[]).filter(f=>typeof f.text=="string"&&f.text),m=n||a===t.sessionId||t.conversations?.some(f=>f.head===a&&f.background);return(0,r.createElement)("section",{className:"gb-wb-chat-content"},(0,r.createElement)(et,{result:u}),u.value&&(y.length?(0,r.createElement)("ol",{className:"gb-wb-messages"},y.map((f,p)=>(0,r.createElement)("li",{key:f.timelineId||p,"data-user":f.kind==="user"||void 0},(0,r.createElement)("strong",null,f.kind==="user"?h("You"):f.name||t.name),(0,r.createElement)("p",null,f.text)))):(0,r.createElement)("p",{className:"gb-wb-chat-empty"},h("No messages yet."))),(0,r.createElement)("div",{className:"gb-wb-nav"},u.value?.cursor&&be(h("Older messages"),()=>w(u.value.cursor)),x&&be(h("Latest messages"),()=>w(null))),!x&&m&&(0,r.createElement)(xt,{label:h("Send message"),disabled:!o||!u.value||!!u.error,submit:async(f,p)=>{await e("send",{sessionId:n?t.sessionId||t.id:a,text:f,requestId:p}),c(k=>k+1)}}))}function Fn({remote:e,state:t,writable:n,revision:a}){let[o,i]=(0,r.useState)(""),[s,c]=(0,r.useState)(""),x=[...(t.bots||[]).map(T=>({key:"bot/"+T.id,entity:T})),...(t.rooms||[]).map(T=>({key:"room/"+T.id,entity:T,room:!0}))],w=x.find(T=>T.key===o)||x.find(T=>T.entity.id===t.mainBotId)||x[0];if(!w)return(0,r.createElement)("p",null,h("No Bots or group chats in this workbench."));let{entity:b,room:u}=w,y=b.conversations||[],m=y.some(T=>T.head===s)?s:b.sessionId,f=T=>{i(T),c("")},p=!u&&y.length>0&&(0,r.createElement)("label",null,h("Conversation"),(0,r.createElement)("select",{value:m,onChange:T=>c(T.target.value)},y.map(T=>Qe(T.head,t.partTitles?.[T.head]||(T.current?h("Current conversation"):T.head))))),k=(0,r.createElement)(Bn,{key:w.key+"/"+m,remote:e,entity:b,room:u,part:m,writable:n,revision:a});return(0,r.createElement)("section",null,(0,r.createElement)("label",null,h("Bot or group chat"),(0,r.createElement)("select",{value:w.key,onChange:T=>f(T.target.value)},x.map(T=>Qe(T.key,T.entity.name)))),p,k)}function Hn({remote:e,id:t,writable:n,revision:a}){let[o,i]=(0,r.useState)(0),s=(0,r.useCallback)(x=>e("board-discussion",{id:t},x),[e,t]),c=Ke(s,a+o,6e3);return(0,r.createElement)("section",null,(0,r.createElement)("h4",null,t),(0,r.createElement)(et,{result:c}),c.value?.entries?.map(x=>(0,r.createElement)("p",{key:x.id},x.body)),(0,r.createElement)(xt,{label:h("Post comment"),disabled:!n||!c.value||!!c.error,submit:async(x,w)=>{await e("board-comment",{op:"post",id:t,body:x,requestId:w}),i(b=>b+1)}}))}var Yt={todo:"To do",doing:"In progress",attention:"Needs attention",review:"In review",done:"Done",history:"History"};function qn({remote:e,writable:t,revision:n}){let[a,o]=(0,r.useState)(0),[i,s]=(0,r.useState)(""),[c,x]=(0,r.useState)(""),[w,b]=(0,r.useState)(null),u=(0,r.useCallback)(f=>e("board-view",{limit:30,phase:c,after:w},f),[e,c,w]),y=Ke(u,n+a,6e3),m=y.value?.columns||[];return(0,r.createElement)("section",null,(0,r.createElement)(et,{result:y}),y.value&&(0,r.createElement)(xt,{label:h("Create work item"),single:!0,disabled:!t||!!y.error,submit:async(f,p)=>{await e("board-action",{op:"create",title:f,requestId:p}),o(k=>k+1)}}),(0,r.createElement)("label",null,h("Status"),(0,r.createElement)("select",{value:c,onChange:f=>{x(f.target.value),b(null),s("")}},Qe("",h("All")),...["todo","doing","attention","review","done","history"].map(f=>Qe(f,h(Yt[f]))))),w&&be(h("First page"),()=>b(null)),m.map(f=>f.items?.length>0&&(0,r.createElement)("section",{key:f.phase},(0,r.createElement)("h4",null,h(Yt[f.phase]||f.phase)),(0,r.createElement)("ul",{className:"gb-wb-cards"},f.items.map(p=>(0,r.createElement)("li",{key:p.id},be(p.id+" \xB7 "+p.title,()=>s(p.id),{"aria-pressed":i===p.id})))),f.next&&be(h("Next page"),()=>{x(f.phase),b({[f.phase]:f.next}),s("")}))),y.value&&m.every(f=>!f.items?.length)&&(0,r.createElement)("p",null,h("No work items yet.")),i&&(0,r.createElement)(Hn,{key:i,remote:e,id:i,writable:t,revision:n}))}function Un(e,t=!1){let[n,a]=(0,r.useState)(0),o=(0,r.useCallback)((y,m,f)=>Me({action:"call",id:e,endpoint:y,payload:m},f),[e]),i=(0,r.useCallback)(y=>o("state",{},y),[o]),s=Ke(t?null:i,n,1e4),[c,x]=(0,r.useState)({value:null,error:""}),w=(0,r.useRef)(null),b=(0,r.useMemo)(()=>Kt({supported:y=>y?.capabilities?.includes($t)===!0}),[o]),u=(0,r.useCallback)(()=>{a(y=>y+1),w.current?.refresh()},[]);return(0,r.useEffect)(()=>{if(!t)return;let y=(f,p)=>o("state",{liveStatus:!0,display:!0,controls:!0,...f?{sync:f}:{}},p),m=Vt(async(f,p)=>{try{let k=await b.read(y,{signal:f,wait:p});f.aborted||x(T=>T.value===k&&!T.error?T:{value:k,error:""})}catch(k){f.aborted||x(T=>({...T,error:$e(k)}))}},()=>b.delay(2e3),f=>{f&&b.reset(),a(p=>p+1)});return w.current=m,()=>{m.close(),w.current=null}},[o,b,t]),{call:o,result:t?c:s,revision:n,refresh:u}}function Wn({peers:e}){return e.map(t=>{let n=t.name&&e.some(a=>a.id!==t.id&&a.name===t.name);return Qe(t.id,n?`${t.name} \xB7 ${(t.fingerprint||t.id).slice(-6)}`:t.name)})}function _n({peer:e,peers:t,tab:n,setTab:a,manage:o,local:i,opening:s,open:c,error:x,launchSessions:w}){let{call:b,result:u,revision:y,refresh:m}=Un(e.id),f=(0,r.useRef)(null),p=!!u.value&&!u.error&&!u.value.readOnly&&!s,k=e.name||e.id;(0,r.useEffect)(()=>{f.current?.focus()},[]);let T=u.value&&(0,r.createElement)(Fn,{remote:b,state:u.value,writable:p,revision:y}),B=u.value&&(0,r.createElement)(qn,{remote:b,writable:p,revision:y});return(0,r.createElement)("section",{className:"gb-wb-target"},(0,r.createElement)("header",{className:"gb-wb-active"},(0,r.createElement)("div",{className:"gb-wb-identity"},(0,r.createElement)("span",{className:"gb-wb-device-icon"},(0,r.createElement)(G,{name:"monitor",size:20})),(0,r.createElement)("div",null,(0,r.createElement)("span",{className:"gb-wb-muted"},h("Remote workbench")),(0,r.createElement)("h3",{ref:f,tabIndex:-1},k),(0,r.createElement)("code",null,e.fingerprint))),(0,r.createElement)("p",{role:"status",className:"gb-wb-connection","data-state":u.error?"error":u.value?"connected":"pending"},h(u.error?"Connection unavailable":u.value?"Connected":"Connecting\u2026"))),(0,r.createElement)("div",{className:"gb-wb-switch"},t.length>1&&(0,r.createElement)("label",null,h("Switch workbench"),(0,r.createElement)("select",{value:e.id,disabled:!!s,onChange:I=>c(I.target.value)},(0,r.createElement)(Wn,{peers:t}))),(0,r.createElement)("div",{className:"gb-wb-nav"},w&&be((0,r.createElement)(r.Fragment,null,(0,r.createElement)(G,{name:"terminal",size:16}),l("Terminal & desktop")),w,{disabled:!!s}),be(h("Manage access"),o),be((0,r.createElement)(r.Fragment,null,(0,r.createElement)(G,{name:"back",size:16}),l("This device")),i))),s&&(0,r.createElement)("p",{role:"status"},h("Connecting to {name}\u2026",{name:s.name||s.id})),x&&(0,r.createElement)("p",{role:"alert",className:"gb-wb-notice"},x),u.error&&(0,r.createElement)("p",{role:"alert",className:"gb-wb-notice"},u.error),u.value?.readOnly&&(0,r.createElement)("p",{role:"status"},String(u.value.readOnly)),(0,r.createElement)("div",{className:"gb-wb-target-body"},(0,r.createElement)("nav",{className:"gb-wb-nav gb-wb-tabs","aria-label":h("Remote workbench")},be(h("Conversations"),()=>a("team"),{"aria-pressed":n==="team"}),be(h("Work board"),()=>a("board"),{"aria-pressed":n==="board"}),be(h("Refresh"),m,{className:"gb-wb-refresh"})),n==="team"?T:B))}function Jt({peers:e,opening:t,open:n,refreshPeers:a,activePeer:o,close:i,disabled:s,accountUI:c,forget:x,confirmForget:w}){return(0,r.createElement)(r.Fragment,null,(e.error||e.value==null)&&(0,r.createElement)("div",{className:"gb-wb-peers-status"},(0,r.createElement)(et,{result:e}),e.error&&be(h("Refresh"),a,{className:"gb-wb-btn-xs"})),e.value?.length===0&&(0,r.createElement)("div",{className:"gb-wb-empty-wrap"},(0,r.createElement)("span",{className:"gb-wb-device-icon"},(0,r.createElement)(G,{name:"monitor",size:18})),(0,r.createElement)("p",{className:"gb-wb-empty"},l(c?"Workbenches on the same relay account appear here.":"No paired workbenches yet."))),e.value?.length>0&&(0,r.createElement)("ul",{className:"gb-wb-peer-list"},e.value.map(b=>{let u=b.name||b.id,y=b.id===o?.id,m=b.account?!!b.online:!0,f=y||m;return(0,r.createElement)("li",{key:b.id,"aria-current":y||void 0},(0,r.createElement)("div",{className:"gb-wb-peer-row"},(0,r.createElement)("div",{className:"gb-wb-identity"},(0,r.createElement)("span",{className:"gb-wb-device-icon","data-online":f||void 0},(0,r.createElement)(G,{name:"monitor",size:18})),(0,r.createElement)("div",{className:"gb-wb-peer-meta"},(0,r.createElement)("strong",{title:u},u),b.account?(0,r.createElement)("span",{className:"gb-wb-muted gb-wb-availability","data-online":!!b.online},h(b.online?"On your account \xB7 online":"On your account \xB7 offline")):(0,r.createElement)("code",null,b.fingerprint))),(0,r.createElement)("div",{className:"gb-wb-nav"},be(h(t?.id===b.id?"Connecting\u2026":y?"Return to workbench":"Open workbench"),y?i:()=>n(b.id),{className:f?"gb-wb-peer-open gb-wb-primary gb-wb-btn-sm":"gb-wb-peer-open gb-wb-btn-sm",disabled:s||!y&&b.account&&!b.online,"aria-label":y?void 0:h("Open workbench: {name}",{name:u})}),!b.account&&be(h("Forget"),()=>x(b),{className:"gb-wb-subtle gb-wb-btn-xs",disabled:s,"aria-label":h("Forget {name}",{name:u})}))),w(b))})))}function Gn({peers:e,opening:t,open:n,connectionError:a,refreshPeers:o,paired:i,close:s,launchDesktop:c,launchCluster:x,localSessions:w,activePeer:b,goLocal:u}){let y=(0,r.useId)(),m=(0,r.useId)(),[f,p]=(0,r.useState)(0),[k,T]=(0,r.useState)(""),[B,I]=(0,r.useState)(null),[L,Y]=(0,r.useState)(null),[se,ce]=(0,r.useState)(!1),[F,E]=(0,r.useState)(""),[P,_]=(0,r.useState)(!1),Q=(0,r.useCallback)(async U=>(await Je("state",{avatars:"ref"},U)).phone,[]),$=Ke(Q,f),[ee,j]=(0,r.useState)(null),te=(0,r.useRef)(!1),oe=async U=>{if(!te.current){te.current=!0,E(""),ce(!0);try{await U()}catch(C){E($e(C))}finally{te.current=!1,ce(!1)}}};(0,r.useEffect)(()=>{if(!L)return;let U=setTimeout(()=>Y(null),Math.max(0,L.expiresAt-Date.now()));return()=>clearTimeout(U)},[L]);let ie=se||!!t,H=U=>ee?.peer.id===U.id&&(0,r.createElement)("div",{className:"gb-wb-confirm"},(0,r.createElement)("p",null,h(ee.incoming?"Revoke access for {name}?":"Forget {name}?",{name:U.name||U.id})),(0,r.createElement)("div",{className:"gb-wb-nav"},be(h("Cancel"),()=>j(null),{className:"gb-wb-btn-xs",disabled:ie}),be(h("Confirm"),()=>oe(async()=>{ee.incoming?(await Je("phone-remove",{id:U.id}),p(C=>C+1)):(await Me({action:"forget",id:U.id}),o()),j(null)}),{className:"gb-wb-destructive gb-wb-btn-xs",disabled:ie}))),ue=U=>{U.preventDefault(),!(ie||!k.trim())&&oe(async()=>{B?i(await Me({action:"pair",offer:k})):I(await Me({action:"inspect",offer:k}))})},pe=$.value?.phones?.filter(U=>U.scope==="workbench")||[],J=Xe(),re=J?{...e,value:e.value?.filter(U=>U.account)}:e,fe=J?e.value?.filter(U=>!U.account):[],de={opening:t,open:n,refreshPeers:o,activePeer:b,close:s,disabled:ie,forget:U=>j({peer:U,incoming:!1}),confirmForget:U=>!ee?.incoming&&H(U)},ge=!J||pe.length>0,Ce=!!(w||ge||b);return(0,r.createElement)(r.Fragment,null,(F||a)&&(0,r.createElement)("p",{role:"alert",className:"gb-wb-notice"},F||a),(0,r.createElement)("div",{className:"gb-wb-home"},(0,r.createElement)("div",{className:"gb-wb-col-main"},(0,r.createElement)("section",{className:"gb-wb-saved gb-wb-section","aria-labelledby":y},(0,r.createElement)("div",{className:"gb-wb-sec-head"},(0,r.createElement)("h3",{id:y},J?l("Workbenches"):h("Paired workbenches")),re.value?.length>0&&(0,r.createElement)("span",{className:"gb-wb-count","aria-hidden":!0},re.value.length)),(0,r.createElement)("div",{className:"gb-wb-card"},(0,r.createElement)(Jt,{...de,peers:re,accountUI:J})),fe?.length>0&&(0,r.createElement)("details",{className:"gb-wb-disclosure"},(0,r.createElement)("summary",null,(0,r.createElement)("span",null,l("Workbenches added by invitation"))),(0,r.createElement)("div",{className:"gb-wb-access gb-wb-invited-wrap"},(0,r.createElement)(Jt,{...de,peers:{value:fe}}))),!J&&(0,r.createElement)("details",{className:"gb-wb-disclosure gb-wb-pair"},(0,r.createElement)("summary",null,(0,r.createElement)(G,{name:"add",size:16}),h("Pair another workbench")),(0,r.createElement)("form",{onSubmit:ue},(0,r.createElement)("label",null,h("Workbench invitation"),(0,r.createElement)("input",{type:"password",autoComplete:"off",spellCheck:!1,value:k,disabled:ie,onChange:U=>{T(U.target.value),I(null)}})),B&&(0,r.createElement)("div",{className:"gb-wb-review"},(0,r.createElement)("p",null,h("Compare this fingerprint in the remote workbench.")),(0,r.createElement)("strong",null,B.name||B.id),(0,r.createElement)("code",null,B.fingerprint)),(0,r.createElement)("button",{type:"submit",className:"gb-wb-primary gb-wb-btn-sm",disabled:ie||!k.trim()},h(B?"Confirm pairing":"Check invitation"))))),J&&(0,r.createElement)(nt,{initialServer:$.value?.server,onChanged:o})),(0,r.createElement)("aside",{className:"gb-wb-actions","aria-labelledby":m},Ce&&(0,r.createElement)("div",{className:"gb-wb-section"},(0,r.createElement)("div",{className:"gb-wb-sec-head"},(0,r.createElement)("h3",{id:m},l("This device")),b&&be(h("Return to workbench"),u||s,{className:"gb-wb-btn-xs",disabled:ie})),(w||ge)&&(0,r.createElement)("div",{className:"gb-wb-card"},w,ge&&(0,r.createElement)("details",{className:w?"gb-wb-disclosure gb-wb-card-disclosure":"gb-wb-disclosure gb-wb-card-disclosure gb-wb-card-disclosure-only"},(0,r.createElement)("summary",null,(0,r.createElement)(G,{name:"sliders",size:15}),(0,r.createElement)("span",null,l(J?"Access granted by invitation":"Access to this workbench"))),(0,r.createElement)("div",{className:"gb-wb-access"},(0,r.createElement)(et,{result:$}),(0,r.createElement)("p",{className:"gb-wb-muted"},h("Paired workbenches can read conversations, send messages, and create or comment on work items.")),!J&&$.value&&($.value.on?be(h("Create workbench invitation"),()=>oe(async()=>{let U=await Je("phone-pair",{scope:"workbench"});_(!1),Y(U.pairing)}),{className:"gb-wb-btn-sm",disabled:ie}):be(h("Enable team link"),()=>oe(async()=>{await Je("phone-set",{on:!0}),p(U=>U+1)}),{className:"gb-wb-btn-sm",disabled:ie})),L&&(0,r.createElement)("div",{className:"gb-wb-review"},(0,r.createElement)("label",null,h("One-time invitation"),(0,r.createElement)("input",{type:"password",value:L.uri,readOnly:!0,autoComplete:"off",onFocus:U=>U.target.select()})),(0,r.createElement)("code",null,L.fingerprint),be(P?h("Copied"):h("Copy"),()=>oe(async()=>{if(!await At(L.uri))throw new Error(h("Could not copy the invitation. Select and copy the field instead."));_(!0)}),{className:"gb-wb-btn-xs",disabled:ie})),pe.length>0&&(0,r.createElement)("ul",{className:"gb-wb-incoming-list"},pe.map(U=>(0,r.createElement)("li",{key:U.id},(0,r.createElement)("div",{className:"gb-wb-peer-row"},(0,r.createElement)("strong",null,U.name||U.id),be(h("Revoke access"),()=>j({peer:U,incoming:!0}),{className:"gb-wb-btn-xs",disabled:ie})),ee?.incoming&&H(U)))))))),(c||x)&&(0,r.createElement)("div",{className:"gb-wb-section"},(0,r.createElement)("div",{className:"gb-wb-sec-head"},(0,r.createElement)("h3",{id:Ce?void 0:m},l("More connections"))),(0,r.createElement)("div",{className:"gb-wb-card gb-wb-tools"},c&&be((0,r.createElement)(r.Fragment,null,(0,r.createElement)("span",{className:"gb-wb-device-icon gb-wb-tool-icon"},(0,r.createElement)(G,{name:"terminal",size:16})),(0,r.createElement)("span",{className:"gb-wb-tool-copy"},(0,r.createElement)("strong",null,l("Standalone devices")),(0,r.createElement)("span",{className:"gb-wb-tool-desc"},l("Connect to standalone Computer Host desktops and terminals"))),(0,r.createElement)("span",{className:"gb-wb-tool-chevron"},(0,r.createElement)(G,{name:"right",size:15}))),c,{className:"gb-wb-tool-row","aria-label":l("Standalone devices"),disabled:ie}),x&&be((0,r.createElement)(r.Fragment,null,(0,r.createElement)("span",{className:"gb-wb-device-icon gb-wb-tool-icon"},(0,r.createElement)(G,{name:"board",size:16})),(0,r.createElement)("span",{className:"gb-wb-tool-copy"},(0,r.createElement)("strong",null,l("Worker cluster")),(0,r.createElement)("span",{className:"gb-wb-tool-desc"},l("Manage remote worker nodes and dispatch board tasks"))),(0,r.createElement)("span",{className:"gb-wb-tool-chevron"},(0,r.createElement)(G,{name:"right",size:15}))),x,{className:"gb-wb-tool-row","aria-label":l("Worker cluster"),disabled:ie}))))))}function $n(e=!0,t){let[n,a]=(0,r.useState)(null),[o,i]=(0,r.useState)(0),[s,c]=(0,r.useState)(0),[x,w]=(0,r.useState)(null),[b,u]=(0,r.useState)(""),[y,m]=(0,r.useState)(""),f=(0,r.useRef)(null),p=(0,r.useRef)(null),k=!!t,T=t?.peerId,B=t?.location,I=(0,r.useCallback)(j=>Me({action:"list"},j),[]),L=!k||n?.id===T?n:null,Y=L?.id,se=(0,r.useCallback)((j,te,oe)=>Me({action:"machine",id:Y,method:j,payload:te,viewId:oe},void 0,j==="session.close"),[Y]),ce=Ke(e||L||T?I:null,o,Xe()?8e3:0);(0,r.useLayoutEffect)(()=>()=>f.current?.abort(),[]);let F=()=>i(j=>j+1),E=(0,r.useCallback)(()=>{f.current?.abort(),f.current=null,w(null),u("")},[]),P=()=>{E(),a(null),F()},_=async j=>{let te=ce.value?.find(H=>H.id===j);if(!te||j===Y||f.current)return;let oe=new AbortController,ie=()=>!oe.signal.aborted&&(!k||window.location.href===B);f.current=oe,u(""),w(te);try{let H=await Me({action:"open",id:j},oe.signal);if(ie())return p.current?.abort(),a(H),t?.onSelected(H),H}catch(H){ie()&&u($e(H))}finally{f.current===oe&&(f.current=null,w(null))}};(0,r.useLayoutEffect)(()=>{if(!k)return;if(m(""),!T){a(null);return}if(T===n?.id)return;let j=new AbortController;return p.current=j,Me({action:"open",id:T},j.signal).then(te=>{j.signal.aborted||a(te)},te=>{j.signal.aborted||m($e(te))}),()=>{j.abort(),p.current=null}},[k,T,n?.id,s]),(0,r.useLayoutEffect)(()=>{k&&E()},[k,B,E]);let Q=j=>{k&&window.location.href!==B||(E(),p.current?.abort(),a(j),t?.onSelected(j),F())},$=[...ce.value||[]];return L&&!$.some(j=>j.id===Y)&&$.push(L),{selectedPeer:L&&$.find(j=>j.id===Y),choices:$,peers:ce,opening:x,error:b,restoreError:y,open:_,paired:Q,cancelOpening:E,clear:P,refreshPeers:F,callMachine:se,retry:()=>c(j=>j+1)}}function Kn({selection:e,close:t,onSelected:n,...a}){let{peers:o,opening:i,open:s,error:c,refreshPeers:x,paired:w,selectedPeer:b}=e,u=(0,r.useRef)(!1);return(0,r.useEffect)(()=>(u.current=!0,()=>{u.current=!1}),[]),(0,r.createElement)(Re,{title:l("Remote Access"),close:t,closeLabel:h("Close"),wide:!0},(0,r.createElement)("style",null,wt),(0,r.createElement)("div",{className:"gb-workbenches"},(0,r.createElement)(Gn,{...a,peers:o,opening:i,connectionError:c,refreshPeers:x,close:t,activePeer:b,open:async y=>{await s(y)&&n?.()},paired:y=>{u.current&&(w(y),n?.())}})))}function Xt({close:e,launchDesktop:t,launchCluster:n,renderSessions:a,localSessions:o}){let i=$n(),[s,c]=(0,r.useState)(!1),[x,w]=(0,r.useState)("team"),{selectedPeer:b,choices:u,opening:y,error:m,open:f,clear:p,callMachine:k}=i;return s&&b&&a?a({workbench:b,callWorkbench:k,close:e,back:()=>c(!1)}):b?(0,r.createElement)(Re,{title:l("Remote Workbench"),close:e,closeLabel:h("Close"),wide:!0},(0,r.createElement)("style",null,wt),(0,r.createElement)("div",{className:"gb-workbenches"},(0,r.createElement)(_n,{key:b.id,peer:b,peers:u,tab:x,setTab:w,manage:p,local:e,opening:y,open:f,error:m,launchSessions:a&&(()=>c(!0))}))):(0,r.createElement)(Kn,{selection:i,close:e,launchDesktop:t,launchCluster:n,localSessions:o})}var d=Te(Ie(),1);var Oe=Te(Ie(),1);function ot({text:e,cancel:t,confirm:n}){let a=(0,Oe.useRef)(null);return(0,Oe.useLayoutEffect)(()=>{let o=document.activeElement,i=a.current;return i.showModal(),()=>{i.close(),o?.isConnected&&o.focus()}},[]),(0,Oe.createElement)("dialog",{ref:a,className:"gb-machine-confirm",role:"alertdialog","aria-modal":!0,"aria-label":e,onCancel:o=>{o.preventDefault(),o.stopPropagation(),t()}},(0,Oe.createElement)("p",null,e),(0,Oe.createElement)("button",{type:"button",onClick:t},l("Cancel")),(0,Oe.createElement)("button",{type:"button",className:"gb-machine-primary",onClick:n},l("Continue")))}var O=Te(Ie(),1);var He=(e,t,n={})=>(0,O.createElement)("button",{type:"button",onClick:t,...n},l(e)),Vn={status:"Could not read host status.",enable:"Could not enable remote access. Check the relay and try again.",disable:"Could not turn off remote access.","cancel-disable":"Could not cancel the pending stop.",pair:"Could not create a pairing link.","open-permissions":"Could not open the permissions app."};function Zt(e,t){let n=typeof e=="string"?e:e?.message||"";return/secure (?:wss )?relay|relay path|Invalid (?:Computer Host relay|URL)/iu.test(n)?"Enter a secure WebSocket relay ending in /v1/link.":n.includes("standalone foreground Computer Host")?"Stop the standalone foreground host before enabling management in Godbot.":/different login service|unrecognized Computer Host login service|Several standalone Computer Host services/iu.test(n)?"Another service manages this host. Check your existing Computer Host installation.":/another publisher|signature is invalid|signed package|verified Mac video encoder|encoder verification failed/iu.test(n)?"Godbot could not verify the installed host components.":n.includes("Another Godbot profile")?"Another Godbot profile is changing this host. Try again shortly.":t}function Qt({client:e,heading:t}){let[n,a]=(0,O.useState)(null),[o,i]=(0,O.useState)(""),[s,c]=(0,O.useState)(""),[x,w]=(0,O.useState)(""),[b,u]=(0,O.useState)(0),[y,m]=(0,O.useState)(!1),[f,p]=(0,O.useState)(!1),k=(0,O.useRef)(0),T=(0,O.useRef)(!1),B=(0,O.useRef)(!1),I=(0,O.useRef)(!1),L=(0,O.useRef)(null);function Y(){L.current=null,u(0),m(!1)}async function se(H,ue={}){if(B.current)return;B.current=!0;let pe=++k.current;c(H),w(""),(H==="pair"||H==="disable")&&Y();try{let{offer:J,...re}=await e.machineHost({action:H,...ue});if(!T.current||pe!==k.current)return;if(a(re),(!I.current||re.enabled||re.running)&&(i(re.relay||""),I.current=!1),(!re.online||re.pendingAction==="disable")&&Y(),H==="pair"&&!document.hidden){if(typeof J?.uri!="string"||!J.uri.startsWith("godbot://computer-pair?")||!Number.isSafeInteger(J.expiresAt)||J.expiresAt<=Date.now())throw new Error;L.current=J,u(J.expiresAt)}}catch(J){T.current&&pe===k.current&&w(Zt(J,Vn[H]))}finally{T.current&&pe===k.current&&(B.current=!1,c(""))}}(0,O.useEffect)(()=>{T.current=!0,se("status");let H=()=>{document.hidden&&Y()};return document.addEventListener("visibilitychange",H),()=>{T.current=!1,++k.current,B.current=!1,L.current=null,document.removeEventListener("visibilitychange",H)}},[e]),(0,O.useEffect)(()=>{if(!n?.headlessManage||s||n.online&&n.pendingAction!=="disable"||!n.managed)return;let H=setTimeout(()=>{se("status")},2e3);return()=>clearTimeout(H)},[n,s]),(0,O.useEffect)(()=>{if(!b)return;let H=setTimeout(Y,Math.max(0,b-Date.now()));return()=>clearTimeout(H)},[b]);async function ce(){let H=L.current;if(!H||H.expiresAt<=Date.now())return Y();try{await navigator.clipboard.writeText(H.uri),T.current&&L.current===H&&(m(!0),w(""))}catch{T.current&&L.current===H&&w("Allow clipboard access in this browser and try again.")}}let F=n?.enabled&&n.managed!==!1,E=n?.pendingAction==="disable"||n?.managed&&!n.enabled,P=n?.pendingAction==="enable"||n?.enabled&&n.managed===!1,_=n?.running&&!n.managed&&!P,Q=!!s,$=E?"Waiting to turn off remote access":P?"Waiting to enable remote access":F?n.online?"Online for paired devices":n.running?"Connecting to the relay":"Host stopped":_?"Standalone host is running":"Remote access is off",ee=n?.headless===!0,j=!ee||n?.headlessManage===!0,te=j&&!E&&!P&&(!F||!n.running),oe=(F||ee&&_)&&!P&&!E&&n?.online,ie=n?.online?"ready":F||P||E?"pending":"off";return(0,O.createElement)("section",{className:"gb-local-host","aria-label":l("This device")},(0,O.createElement)("div",{className:"gb-machine-title"},(0,O.createElement)("div",{className:"gb-machine-header-identity"},(0,O.createElement)("span",{className:"gb-machine-card-icon","data-ready":n?.online||void 0},(0,O.createElement)(G,{name:"sliders",size:19})),(0,O.createElement)("div",{className:"gb-machine-header-copy"},(0,O.createElement)("h3",{tabIndex:-1,ref:t},l("This device")))),He("Check again",()=>se("status"),{className:"gb-machine-btn-xs",disabled:Q})),x&&(0,O.createElement)("p",{role:"alert",className:"gb-error"},l(x)),!n&&!x&&(0,O.createElement)("p",{role:"status",className:"gb-machine-muted"},l("Checking\u2026")),n&&!n.supported&&(0,O.createElement)("div",{className:"gb-machine-ready"},(0,O.createElement)("p",{className:"gb-machine-muted"},l("Hosting with this Godbot installation requires a Mac with Apple silicon. You can still connect to another computer."))),n?.supported&&(0,O.createElement)("div",{className:"gb-local-host-body"},(0,O.createElement)("div",{className:"gb-machine-ready"},(0,O.createElement)("h4",{role:"status",className:"gb-local-host-lifecycle","data-state":ie},l(s==="enable"?"Preparing the host\u2026":s==="disable"?"Turning off remote access\u2026":$)),(0,O.createElement)("p",{className:"gb-machine-muted"},l(ee?j?"Paired devices can request terminal sessions on this computer.":"The headless Computer Host accepts terminal requests. Use godbot computer to start or stop it.":_?"Godbot can manage the existing host with its current relay and paired devices.":"Pair a device to request a desktop or terminal session on this Mac.")),j&&(0,O.createElement)("form",{className:"gb-local-host-form",onSubmit:H=>{H.preventDefault(),!Q&&te&&o.trim()&&se("enable",{relay:o.trim()})}},(0,O.createElement)("label",{className:"gb-machine-field"},(0,O.createElement)("span",null,l("Relay server")),(0,O.createElement)("input",{type:"url",value:o,required:!0,readOnly:!te||n.running,disabled:Q,autoComplete:"off",spellCheck:!1,dir:"ltr",placeholder:"wss://relay.example.org/v1/link",onChange:H=>{I.current=!0,i(H.target.value)}})),(0,O.createElement)("div",{className:"gb-local-host-actions"},te&&(0,O.createElement)("button",{type:"submit",disabled:Q||!o.trim(),className:"gb-machine-primary"},l(_?"Manage with Godbot":F?"Start host":"Enable remote access")),P&&!F&&He("Cancel request",()=>se("disable"),{disabled:Q}),ee&&E&&He("Cancel request",()=>se("cancel-disable"),{disabled:Q}),F&&He("Turn off remote access",()=>p(!0),{disabled:Q}))),n.busy&&(0,O.createElement)("small",null,l("A remote session is active or awaiting approval.")),n.updatePending&&!P&&!E&&(0,O.createElement)("small",null,l("A host update is pending.")),n.error&&!x&&(0,O.createElement)("p",{role:"alert",className:"gb-error"},l(Zt(n.error,"Godbot could not finish host setup.")))),F&&!ee&&(0,O.createElement)("div",{className:"gb-machine-ready"},(0,O.createElement)("div",{className:"gb-machine-ready-head"},(0,O.createElement)("h4",null,l("Permissions")),He("Open macOS permissions",()=>se("open-permissions"),{className:"gb-machine-btn-xs",disabled:Q||P||!n.running||!n.installed})),(0,O.createElement)("dl",{className:"gb-machine-stats gb-local-host-perm-grid"},[["Screen Recording",n.desktop],["Accessibility",n.control]].map(([H,ue])=>(0,O.createElement)("div",{key:H,className:"gb-local-host-permission"},(0,O.createElement)("dt",null,l(H)),(0,O.createElement)("dd",{"data-ready":n.running&&ue||void 0},l(n.running?ue?"Available now":"Unavailable now":"Not checked")))))),oe&&(0,O.createElement)("div",{className:"gb-machine-ready"},(0,O.createElement)("h4",null,l("Pair another device")),(0,O.createElement)("p",{className:"gb-machine-muted"},l("On the other device, open Remote Access and paste the pairing link.")),n.fingerprint&&(0,O.createElement)("p",{className:"gb-machine-muted"},l("Host fingerprint")," \xB7 ",(0,O.createElement)("code",null,n.fingerprint)),b?(0,O.createElement)("div",{className:"gb-local-host-actions"},He("Copy pairing link",ce,{disabled:Q,className:"gb-machine-primary"}),(0,O.createElement)("span",{role:"status",className:"gb-machine-muted"},y?l("Copied")+" \xB7 ":"",l("Expires at {time}",{time:new Date(b).toLocaleTimeString()}))):(0,O.createElement)("div",{className:"gb-local-host-actions"},He("Create pairing link",()=>se("pair"),{disabled:Q,className:"gb-machine-primary"})))),f&&(0,O.createElement)(ot,{text:l("Turn off remote access? Current sessions can finish."),cancel:()=>p(!1),confirm:()=>{p(!1),se("disable")}}))}var D=Te(Ie(),1);var en="workbench-frames-v1";function tn(e,t,n,a){let o=new AbortController,i={signal:o.signal,timeoutMs:5e3},s=[],c,x=!1,w=0,b=Date.now()+12e3;function u(){o.abort(),clearTimeout(c),s.length=0}function y(k){o.signal.aborted||(u(),a(k))}async function m(){try{let k=Date.now(),T=await e("desktop.frame",{sessionId:t,after:w},i);if(o.signal.aborted)return;if(T.jpeg){let{sequence:B,width:I,height:L,jpeg:Y}=T;if(!B||!I||!L||!Number.isSafeInteger(B)||B<=w||I<2||I>1280||L<2||L>1280||Y.length>349528)throw new Error("The host returned an invalid desktop frame");w=B,n("data:image/jpeg;base64,"+Y,{sequence:B,width:I,height:L,jpeg:Y})}else if(!w&&Date.now()>b)throw new Error("The host did not deliver a desktop frame");c=setTimeout(m,Math.max(0,130-(Date.now()-k)))}catch(k){y(k)}}async function f(){x=!0;try{for(;!o.signal.aborted&&s.length;)await e("desktop.input",{sessionId:t,input:s.shift()},i)}catch(k){s.length=0;let T=k?.code;T!=="SCOPE_DENIED"&&T!=="CONTROL_UNAVAILABLE"&&y(k)}finally{x=!1}}function p(k){if(!o.signal.aborted){if(k.type==="move"&&s.at(-1)?.type==="move"){s[s.length-1]=k;return}if(s.length>=64){y(new Error("Desktop input could not keep up with the connection"));return}s.push(k),x||f()}}return m(),{close:u,send:p}}function nn({rpc:e,session:t,onEnd:n,control:a,requestControl:o,canControl:i,relayOnly:s,targetName:c,disconnect:x,permissionHint:w}){let b=(0,D.useRef)(null),u=(0,D.useRef)(null),y=(0,D.useRef)(null),m=(0,D.useRef)(null),f=(0,D.useRef)(null),p=(0,D.useRef)(null),k=(0,D.useRef)(!1),T=(0,D.useRef)(0),B=(0,D.useRef)(!1),[I,L]=(0,D.useState)([]),[Y,se]=(0,D.useState)(""),[ce,F]=(0,D.useState)("Connecting to display\u2026"),[E,P]=(0,D.useState)(null),[_,Q]=(0,D.useState)(1),[$,ee]=(0,D.useState)(!1),[j,te]=(0,D.useState)(!1),[oe,ie]=(0,D.useState)(""),[H,ue]=(0,D.useState)("balanced"),[pe,J]=(0,D.useState)(),re=t.desktopTransport===en;B.current=a,(0,D.useEffect)(()=>{if(re)return;let C=!0;return e("desktop.displays",{}).then(({displays:W})=>{if(C){if(!W.length){n("No graphical display is available");return}L(W),se(W[0].id)}}).catch(W=>{C&&n(W.message)}),()=>{C=!1}},[e,n,re]),(0,D.useEffect)(()=>{if(!re)return;let C=tn(e,t.sessionId,(W,{width:v,height:S})=>{J(W),P({Transport:"Relay",Codec:"JPEG",Resolution:v+" \xD7 "+S})},W=>n(W.message||String(W)));return f.current=C,()=>{k.current=!1,f.current=null,C.close()}},[re,e,n,t.sessionId]);let fe=I.find(C=>C.id===Y);(0,D.useEffect)(()=>{if(!fe)return;let C=t.iceServers||[],W=C.some(K=>[K.urls].flat().some(ve=>/^turns?:/i.test(ve)));if(s&&!W){F("Waiting for TURN credentials from the computer"),P(null);let K=setTimeout(()=>n(l("TURN is unavailable. Configure TURN on the computer or turn off Require TURN.")),12e3);return()=>clearTimeout(K)}let v=new RTCPeerConnection({iceServers:C,iceTransportPolicy:s?"relay":"all"}),S=b.current;p.current=v,k.current=!1;let R=++T.current,M=[],q=[],ae=!0,he=!1,we=!1,We=Promise.resolve(),Ye=0,N,z,V;F(fe.id==="portal"?"Select a screen on the Linux computer":"Connecting to display\u2026"),P(null),Q(1);function ne(K){ae&&(ae=!1,k.current=!1,S.srcObject=null,n(K.message||String(K)))}let ye=K=>(We=We.then(()=>{if(ae)return e("desktop.signal",{displayId:fe.id,generation:R,...K.type==="offer"&&{quality:H},signal:K})}),We),De=v.createDataChannel("godbot-input-v1",{ordered:!0});m.current=De,v.addTransceiver("video",{direction:"recvonly"}),v.ontrack=K=>{ae&&(S.srcObject=K.streams[0]||new MediaStream([K.track]))};let Be=()=>{!ae||!S.videoWidth||(k.current=!0,clearTimeout(N),F("Live desktop"))};S.requestVideoFrameCallback?z=S.requestVideoFrameCallback(Be):S.onplaying=Be,v.onicecandidate=K=>{if(!ae||!K.candidate)return;let ve={type:"candidate",candidate:K.candidate.toJSON()};he?ye(ve).catch(ne):M.push(ve)},v.onconnectionstatechange=()=>{if(!ae)return;let K=v.connectionState;(K==="closed"||k.current&&(K==="failed"||K==="disconnected"))&&ne(new Error("Desktop connection ended"))};async function Le(){if(await v.setLocalDescription(await v.createOffer()),!!ae&&(await ye({type:"offer",sdp:v.localDescription.sdp}),!!ae)){he=!0,F("Connecting to display\u2026"),N=setTimeout(()=>{k.current||ne(new Error("The host did not deliver a desktop frame"))},25e3);for(let K of M)await ye(K);for(;ae;){let K=await e("desktop.poll",{generation:R,cursor:Ye,waitMs:1e3});if(!ae)return;Ye=K.cursor;for(let ve of K.signals)if(ve.type==="answer"&&!we){await v.setRemoteDescription({type:"answer",sdp:ve.sdp}),we=!0;for(let Fe of q)await v.addIceCandidate(Fe)}else ve.type==="candidate"&&ve.candidate&&(we?await v.addIceCandidate(ve.candidate):q.push(ve.candidate))}}}let Ae=setInterval(async()=>{if(v.connectionState==="connected")try{let K=await v.getStats(),ve=[...K.values()].find(Se=>Se.type==="transport"&&Se.selectedCandidatePairId),Fe=K.get(ve?.selectedCandidatePairId)||[...K.values()].find(Se=>Se.type==="candidate-pair"&&Se.nominated&&Se.state==="succeeded"),ke=[...K.values()].find(Se=>Se.type==="inbound-rtp"&&Se.kind==="video");if(!ae||!Fe)return;let hn=[Fe.localCandidateId,Fe.remoteCandidateId].some(Se=>K.get(Se)?.candidateType==="relay"),tt=ke?.timestamp-V?.timestamp,lt=ke?.bytesReceived-V?.bytesReceived,It=ke?.id&&ke.id===V?.id,Rt=It&&Number.isFinite(tt)&&tt>0&&Number.isFinite(lt)&&lt>=0?Math.round(lt*8/tt):void 0;(!It||tt>0)&&(V=ke);let ct=ke?.framesDropped;P({Transport:hn?"TURN relay":"Direct",Resolution:ke?.frameWidth&&ke.frameWidth+" \xD7 "+ke.frameHeight,"Frame rate":Number.isFinite(ke?.framesPerSecond)&&ke.framesPerSecond+" fps","Video bitrate":Rt===void 0?void 0:Rt+" kbps","Dropped frames":Number.isSafeInteger(ct)&&ct>=0?String(ct):void 0,"Round-trip time":Number.isFinite(Fe.currentRoundTripTime)&&Math.round(Fe.currentRoundTripTime*1e3)+" ms",Codec:K.get(ke?.codecId)?.mimeType})}catch{}},1500);return Le().catch(ne),()=>{ae=!1,clearInterval(Ae),clearTimeout(N),z!==void 0&&S.cancelVideoFrameCallback(z),k.current=!1,p.current=null,De.close(),v.close(),S.onplaying=null,S.srcObject=null,m.current=null}},[fe,e,n,t.sessionId,t.iceGeneration,s,H]);function de(C,W={}){if(re){B.current&&k.current&&f.current?.send({type:C,...W});return}let v=m.current;!B.current||!k.current||p.current?.connectionState!=="connected"||!fe||v?.readyState!=="open"||C==="move"&&v.bufferedAmount>16384||v.send(JSON.stringify({type:C,displayId:fe.id,revision:fe.revision,...W}))}function ge(C){let W=b.current,v=W.getBoundingClientRect(),S=re?W.naturalWidth:W.videoWidth,R=re?W.naturalHeight:W.videoHeight;if(!S||!v.width)return null;let M=Math.min(v.width/S,v.height/R),q=S*M,ae=R*M,he=(C.clientX-v.left-(v.width-q)/2)/q,we=(C.clientY-v.top-(v.height-ae)/2)/ae;return he>=0&&he<=1&&we>=0&&we<=1?{x:he,y:we}:null}function Ce(C,W,v){if(!a||!(W==="button"&&v)&&document.activeElement!==b.current)return;let S=ge(C);if(!S){W==="button"&&!v&&de("reset");return}W==="button"&&v&&(C.currentTarget.focus(),C.currentTarget.setPointerCapture?.(C.pointerId)),C.preventDefault(),de(W,{...S,...W==="button"?{button:C.button,down:v}:{}})}function U(C,W){if(!(!a||C.isComposing)){if(C.code==="Escape"||C.code==="Space"&&C.ctrlKey&&C.altKey){C.preventDefault(),C.stopPropagation(),de("reset"),y.current?.focus();return}C.preventDefault(),C.stopPropagation(),de("key",{code:C.code,down:W})}}return(0,D.useEffect)(()=>{let C=b.current,W=S=>{if(!a||document.activeElement!==C)return;let R=ge(S);R&&(S.preventDefault(),de("wheel",{...R,dx:re?Math.max(-2e3,Math.min(2e3,S.deltaX)):S.deltaX,dy:re?Math.max(-2e3,Math.min(2e3,S.deltaY)):S.deltaY}))},v=()=>{de("reset"),document.activeElement===C&&y.current?.focus()};return C.addEventListener("wheel",W,{passive:!1}),window.addEventListener("blur",v),()=>{C.removeEventListener("wheel",W),window.removeEventListener("blur",v)}},[a,fe,re]),(0,D.useEffect)(()=>{let C=()=>ee(document.fullscreenElement===u.current);return document.addEventListener("fullscreenchange",C),()=>document.removeEventListener("fullscreenchange",C)},[]),(0,D.createElement)("section",{className:"gb-machine-desktop",ref:u},(0,D.createElement)("div",{className:"gb-machine-bar"},$&&(0,D.createElement)("strong",null,c),(0,D.createElement)("strong",{role:"status"},l(ce)),(ce==="Select a screen on the Linux computer"||ce==="Waiting for TURN credentials from the computer")&&(0,D.createElement)("button",{onClick:()=>n(l("Request canceled"))},l("Cancel request")),re?(0,D.createElement)("span",null,l("Primary display")):(0,D.createElement)("select",{"aria-label":l("Display"),value:Y,onChange:C=>se(C.target.value)},I.map(C=>(0,D.createElement)("option",{key:C.id,value:C.id},C.name))),(0,D.createElement)("select",{"aria-label":l("Zoom"),value:_,onChange:C=>Q(+C.target.value)},[1,1.5,2].map(C=>(0,D.createElement)("option",{key:C,value:C},C===1?l("Fit"):C+"\xD7"))),(0,D.createElement)("button",{disabled:!document.fullscreenEnabled,onClick:()=>{($?document.exitFullscreen():u.current.requestFullscreen()).catch(()=>{})}},$?l("Exit fullscreen"):l("Fullscreen"))),(0,D.createElement)("div",{className:"gb-machine-video-window"},(0,D.createElement)(re?"img":"video",{ref:b,...re?{src:pe,alt:l("Remote desktop"),draggable:!1,onLoad:()=>{k.current=!0,F("Live desktop")},onError:()=>n("The host returned an invalid desktop frame")}:{muted:!0,autoPlay:!0,playsInline:!0},tabIndex:0,"aria-label":l("Remote desktop"),style:{width:_*100+"%",height:_*100+"%"},onContextMenu:C=>C.preventDefault(),onPointerDown:C=>Ce(C,"button",!0),onPointerUp:C=>Ce(C,"button",!1),onPointerMove:C=>Ce(C,"move"),onPointerCancel:()=>de("reset"),onKeyDown:C=>U(C,!0),onKeyUp:C=>U(C,!1),onBlur:()=>de("reset")})),(0,D.createElement)("div",{className:"gb-machine-bar"},(0,D.createElement)("strong",{role:"status"},a?l("You have control"):l("View only")),(0,D.createElement)("button",{ref:y,onClick:()=>te(!j)},l("Session details")),(0,D.createElement)("button",{className:"gb-machine-primary",onClick:o,disabled:!a&&!t.controlPending&&(!i||ce!=="Live desktop"),title:i?void 0:w||l("The target has not granted OS input permission")},a?l("Release control"):t.controlPending?l("Cancel control request"):l("Request control")),$&&(0,D.createElement)("button",{type:"button",onClick:x},l("Disconnect"))),!i&&(0,D.createElement)("p",null,w||l("The target has not granted OS input permission")),a&&(0,D.createElement)("p",null,l("Click the desktop to operate it. Escape or Ctrl+Alt+Space returns to the toolbar.")),t.controlReason==="INPUT_DENIED"&&!a&&!t.controlPending&&(0,D.createElement)("p",{role:"status"},l("Control declined on the computer. You can keep viewing.")),t.controlPending&&(0,D.createElement)("p",{role:"status"},l(t.controlPrompt==="system"?"Approve keyboard and pointer sharing in the system dialog on the computer":"Waiting for input approval on the computer")),j&&(0,D.createElement)("div",{className:"gb-machine-details"},(0,D.createElement)("dl",{className:"gb-machine-stats"},...["Transport","Resolution","Frame rate","Video bitrate","Dropped frames","Round-trip time","Codec"].flatMap(C=>{let W=E?.[C],v=C==="Transport"&&W?l(W):W;return[(0,D.createElement)("dt",{key:C},l(C)),(0,D.createElement)("dd",{key:C+"-value"},v||l("Not available"))]})),!re&&(0,D.createElement)("label",null,l("Stream quality")," ",(0,D.createElement)("select",{value:H,onChange:C=>ue(C.target.value)},(0,D.createElement)("option",{value:"balanced"},l("Balanced")),(0,D.createElement)("option",{value:"low"},l("Bandwidth saver"))))),a&&j&&(0,D.createElement)("div",{className:"gb-machine-bar",role:"group","aria-label":l("Send shortcut")},(0,D.createElement)("span",null,l("Send shortcut")),...[["Alt+Tab","AltLeft","Tab"],["Ctrl+C","ControlLeft","KeyC"],["\u2318+Space","MetaLeft","Space"]].map(([C,W,v])=>(0,D.createElement)("button",{key:C,onClick:()=>{de("key",{code:W,down:!0}),de("key",{code:v,down:!0}),de("key",{code:v,down:!1}),de("key",{code:W,down:!1})}},C))),a&&(0,D.createElement)("form",{onSubmit:C=>{C.preventDefault(),oe&&(de("text",{text:oe}),ie(""))}},(0,D.createElement)("input",{"aria-label":l("Send composed text"),placeholder:l("Send composed text"),value:oe,maxLength:re?128:1024,onChange:C=>ie(C.target.value)}),(0,D.createElement)("button",{className:"gb-machine-send-text",disabled:!oe},l("Send text"))))}var an=`.gb-modal:has(.gb-machines) {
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
`;var Jn=Et(()=>import("./lazy-terminals-2TOESJCA.js").then(e=>({default:e.MachineTerminal}))),me=(e,t,n={})=>(0,d.createElement)("button",{type:"button",onClick:t,...n},e),qe=e=>e?.message||String(e),it=e=>/NOT_PAIRED|DEVICE_REVOKED|not paired/i.test(e);function yt(e){return it(e)||/^(revoked|owner_stopped|remote_access_disabled|desktop_ended)$/.test(e)?l("Access ended by the computer"):e==="denied"?l("Request declined on the computer"):e==="local_management"?l("Sharing paused for a private prompt"):/^(expired|disconnected|tunnel_closed|host_stopped)$|transport closed|desktop connection ended/i.test(e)?l("Connection lost"):l(e)}var rn=()=>globalThis.crypto.randomUUID(),on={machines:[],devicesLoaded:!1,target:null,hello:null,session:null,status:"",recovery:null,busy:!1,pairing:!1,thisComputer:!1,confirm:null};function Xn({children:e,close:t}){let n=(0,d.useRef)(null);return(0,d.useLayoutEffect)(()=>{let a=n.current;return a.showModal(),()=>a.close()},[]),(0,d.createElement)("dialog",{ref:n,className:"gb-machine-drawer","aria-label":l("Remote devices"),onCancel:a=>{a.preventDefault(),a.stopPropagation(),t()}},e,me(l("Close"),t))}function Zn({client:e,close:t,back:n,workbench:a,callWorkbench:o,device:i,onDevice:s}){let[c,x]=(0,d.useState)(()=>a?{...on,target:a,busy:!0}:{...on,thisComputer:i==="local"}),[w,b]=(0,d.useState)(""),[u,y]=(0,d.useState)(null),[m]=(0,d.useState)(rn),[f,p]=(0,d.useState)(!1),[k,T]=(0,d.useState)(!1),[B,I]=(0,d.useState)(!1),L=(0,d.useRef)(null),Y=(0,d.useRef)(0),se=(0,d.useRef)(i&&i!=="local"),ce=(0,d.useRef)(!0),F=(0,d.useRef)(c),E=(0,d.useRef)(0),P=(0,d.useCallback)(N=>{ce.current&&(F.current={...F.current,...N},x(F.current))},[]),_=(0,d.useCallback)(async(N,z={})=>{if(!o)return e.machine({viewId:m,action:N,...z});if(N==="connect")return o("computer.hello",{},m);if(N!=="rpc")return;let V=await o(z.method,z.params,m);return z.reportConnectionRequired?{session:V}:V},[e,m,o]),Q=(0,d.useCallback)(()=>{if(!o){_("leave").catch(()=>{});return}let N=F.current.session;N&&N.state!=="exited"&&_("rpc",{method:"session.close",params:{sessionId:N.sessionId}}).catch(()=>{})},[_,o]),$=(0,d.useCallback)(async()=>{if(o)return;let N=++Y.current,z=await _("list");N===Y.current&&P({machines:z,devicesLoaded:!0})},[_,P,o]);(0,d.useEffect)(()=>{ce.current=!0;let N=!0,z,V=async ne=>{if(!F.current.busy)try{await $()}catch(ye){N&&ne&&P({status:qe(ye)})}N&&Xe()&&(z=setTimeout(V,8e3))};if(o){let ne=E.current;_("connect").then(ye=>{N&&ne===E.current&&P({hello:ye,busy:!1})},ye=>{N&&ne===E.current&&P({status:qe(ye),busy:!1})})}else V(!0);return()=>{N=!1,ce.current=!1,E.current++,Y.current++,clearTimeout(z),Q()}},[$,_,P,Q,o]);let ee=(0,d.useCallback)(async(N=l("Session ended"),z=null)=>{++E.current;let{target:V,session:ne}=F.current;P({session:null,status:N,recovery:z,confirm:null,busy:!1}),ne&&ne.state!=="exited"&&V&&await _("rpc",{id:V.id,method:"session.close",params:{sessionId:ne.sessionId}}).catch(()=>{})},[_,P]);(0,d.useEffect)(()=>{let N=()=>{if(document.hidden){let z=!!(F.current.session&&F.current.session.state!=="exited");ee(z?l("Session ended when this tab went into the background"):""),Q(),P({hello:null,busy:!1})}};return document.addEventListener("visibilitychange",N),window.addEventListener("pagehide",Q),()=>{document.removeEventListener("visibilitychange",N),window.removeEventListener("pagehide",Q)}},[ee,Q,P]);let j=c.target?.id,te=c.session?.sessionId,oe=(0,d.useCallback)((N,z={})=>_("rpc",{id:j,method:N,params:{...z,sessionId:te}}),[_,j,te]),ie=(0,d.useCallback)(N=>{if(F.current.session?.sessionId===te&&F.current.session.state!=="exited"){let z=F.current.session.mode;P({hello:null}),ee(yt(N),{mode:z,reason:N,unpaired:it(N)})}},[ee,te,P]),H=(0,d.useCallback)(N=>{let z=F.current.session;!z||z.sessionId!==te||(P({session:{...z,state:"exited",exitCode:N}}),oe("session.close").catch(()=>{}))},[oe,te,P]),ue=c.session?.state==="exited";(0,d.useEffect)(()=>{if(!te||ue)return;let N=!0,z;async function V(){try{if(document.hidden)return;let ne=await oe("session.renew");if(!N||F.current.session?.state==="exited")return;if(ne.state==="closed"||ne.state==="denied"){ie(ne.reason||"Access ended by the computer");return}ne.state&&P({session:{...F.current.session,...ne,controlPending:!!ne.controlPending}}),z=setTimeout(V,1300)}catch(ne){N&&ie(qe(ne))}}return z=setTimeout(V,900),()=>{N=!1,clearTimeout(z)}},[te,ue,oe,ie,P]),(0,d.useEffect)(()=>{c.pairing||L.current?.focus()},[j,c.pairing,c.thisComputer]);async function pe(N){if(F.current.busy)return;let z=++E.current,V=()=>ce.current&&z===E.current;P({busy:!0,status:"",confirm:null});try{await N(V)}catch(ne){V()&&P({status:yt(qe(ne))})}finally{V()&&P({busy:!1})}}async function J(N){await ee(""),T(!1),P({target:N,hello:null,pairing:!1,thisComputer:!1}),await pe(async z=>{let V;try{V=await _("connect",{id:N.id})}catch(ne){throw z()&&it(qe(ne))&&P({recovery:{unpaired:!0}}),ne}z()&&P({hello:V}),await $()})}(0,d.useEffect)(()=>{if(!se.current||!c.devicesLoaded)return;se.current=!1;let N=c.machines.find(z=>z.id===i);N?J(N):P({status:h("Connection unavailable")})},[i,c.devicesLoaded,c.machines]);async function re(){await pe(async N=>{let z;try{z=await _("pair",{offer:w})}catch(V){throw N()&&/NOT_PAIRED|not paired|offer expired|offer has been used/i.test(qe(V))?(y(null),b(""),new Error(l("Get a new offer on the computer"))):V}N()&&(b(""),y(null),P({target:z.machine,hello:z.hello,pairing:!1}),await $(),N()&&s?.(z.machine.id))})}function fe(){T(!1),b(""),y(null),P({pairing:!0,thisComputer:!1,status:"",recovery:null,confirm:null})}async function de(N,z=!1){await pe(async V=>{let ne=F.current.hello?.account,ye={mode:N,requestId:rn()},De=()=>_("rpc",{id:j,method:"session.open",params:ye,reportConnectionRequired:!0});async function Be(){P({hello:null,recovery:{mode:N,reason:"disconnected"}});let K;try{K=await _("connect",{id:j})}catch(ve){throw V()&&it(qe(ve))&&P({recovery:{unpaired:!0}}),ve}return V()?(P({hello:K,recovery:null}),$().catch(()=>{}),K[N]&&(N!=="terminal"||K.account===ne)):!1}if(z&&!await Be())return;let Le=await De();if(!z&&Le.connectionRequired&&V()){if(!await Be())return;Le=await De()}if(Le.connectionRequired){V()&&P({hello:null,recovery:{mode:N,reason:"disconnected"},status:l("Connection lost")});return}let{session:Ae}=Le;if(!V()){await _("rpc",{id:j,method:"session.close",params:{sessionId:Ae.sessionId}}).catch(()=>{});return}if(["denied","closed"].includes(Ae.state))throw new Error(Ae.reason||"Access denied by the computer");P({session:Ae,status:"",recovery:null})})}function ge(N,z){P({confirm:{text:N,fn:z}})}function Ce(N){if(T(!1),j===N.id&&c.hello&&!c.pairing)return;let z=()=>{if(s&&i!==N.id)s(N.id);else return J(N)};c.session&&!ue?ge(c.session.mode==="terminal"?l("End the shell as {account} on {name} and switch devices?",{account:c.hello?.account,name:c.target.name}):l("End this session and switch devices?"),z):z()}function U(){if(T(!1),c.thisComputer)return;let N=async()=>{if(s){s("local");return}let z=E.current+1;await ee(""),!(!ce.current||z!==E.current)&&(j&&_("leave").catch(()=>{}),b(""),y(null),P({thisComputer:!0,pairing:!1,target:null,hello:null}))};c.session&&!ue?ge(l("End this session and open this device\u2019s settings?"),N):N()}function C(){T(!1),c.session&&!ue?ge(l("End this session and pair another device?"),async()=>{await ee(""),fe()}):fe()}async function W(){await ee(""),await pe(async N=>{await _("forget",{id:j}),N()&&(P({target:null,hello:null}),s?.("",{replace:!0})),await $()})}async function v(){await pe(async N=>{let z=await oe(c.session.control||c.session.controlPending?"desktop.releaseControl":"desktop.requestControl");N()&&P({session:{...F.current.session,...z,controlPending:!!z.controlPending}})})}let S=c.busy,R=c.machines.find(N=>N.id===j)||c.target,M=c.hello,q=c.session;function ae(){return(0,d.createElement)("section",{className:"gb-machine-form"},(0,d.createElement)("div",{className:"gb-machine-form-head"},(0,d.createElement)("span",{className:"gb-machine-hero-icon"},(0,d.createElement)(G,{name:"add",size:20})),(0,d.createElement)("h3",null,u?l("Trust this device?"):l("Pair a device"))),u?(0,d.createElement)("div",{className:"gb-machine-review-box"},(0,d.createElement)("strong",null,u.name),(0,d.createElement)("span",{className:"gb-machine-review-server"},u.server),(0,d.createElement)("p",null,l("Compare this fingerprint on the computer: "),(0,d.createElement)("code",null,u.fingerprint))):(0,d.createElement)(d.Fragment,null,(0,d.createElement)("p",{className:"gb-machine-muted"},l("Create a pairing offer in Godbot Computer Host on the target, then paste it here.")),(0,d.createElement)("label",{className:"gb-machine-field"},(0,d.createElement)("span",null,l("Pairing offer")),(0,d.createElement)("input",{type:"password",value:w,onChange:N=>b(N.target.value),autoComplete:"off",spellCheck:!1,placeholder:"godbot://computer-pair?\u2026"}))),(0,d.createElement)("div",{className:"gb-machine-buttons gb-machine-form-actions"},me(l("Cancel"),()=>{S&&u||(b(""),y(null),++E.current,P({pairing:!1,status:"",busy:!1}))},{disabled:S&&!!u}),me(u?l("Pair device"):l("Review offer"),u?re:()=>{pe(async N=>{let z=await _("inspect",{offer:w});N()&&y(z)})},{className:"gb-machine-primary",disabled:S||!w.trim()})))}function he(){return a?null:(0,d.createElement)("details",{className:"gb-machine-meta-details"},(0,d.createElement)("summary",null,l("Device details")),(0,d.createElement)("div",{className:"gb-machine-meta-body"},R.server&&(0,d.createElement)("p",{className:"gb-machine-meta-code"},R.server),R.fingerprint&&(0,d.createElement)("p",null,l("Host fingerprint")+" \xB7 ",(0,d.createElement)("code",null,R.fingerprint)),R.lastSeen&&(0,d.createElement)("p",null,l("Last connected")+" \xB7 "+new Date(R.lastSeen).toLocaleString()),(0,d.createElement)("p",{className:"gb-machine-muted"},R.account===!0?h("Manage access to this device in your Godbot account."):l("To revoke this controller, remove it from Paired controllers on the computer.")),(0,d.createElement)("label",{className:"gb-machine-checkbox"},(0,d.createElement)("input",{type:"checkbox",checked:f,onChange:N=>p(N.target.checked)}),(0,d.createElement)("span",null,l("Require TURN for desktop video"))),R.account!==!0&&(0,d.createElement)("div",{className:"gb-machine-meta-actions"},me(l("Forget device"),()=>ge(l("Forget {name} on this controller?",{name:R.name}),W),{className:"gb-machine-danger-subtle"}))))}function we(){return M?q?q.state==="pending"?(0,d.createElement)("section",{className:"gb-machine-empty",role:"status"},(0,d.createElement)("span",{className:"gb-machine-hero-icon"},(0,d.createElement)(G,{name:"clock",size:22})),(0,d.createElement)("h4",null,l("Waiting for approval on {name}",{name:R.name})),me(l("Cancel request"),()=>{ee(l("Request canceled"))})):q.mode==="terminal"?(0,d.createElement)(d.Fragment,null,(0,d.createElement)("div",{className:"gb-machine-bar"},(0,d.createElement)("strong",null,l("Terminal")),(0,d.createElement)("span",null,M.account)),(0,d.createElement)(Pt,{fallback:(0,d.createElement)(Dt,{variant:"panel",label:h("Loading\u2026")})},(0,d.createElement)(Jn,{key:te,rpc:oe,onEnd:ie,onExit:H})),ue&&(0,d.createElement)("div",{className:"gb-machine-bar"},(0,d.createElement)("strong",{role:"status"},l("Shell ended \xB7 exit {code}",{code:q.exitCode??l("Unknown")})),me(l("Open new terminal"),()=>ge(l("Open a shell as {account} on {name}?",{account:M.account,name:R.name}),()=>de("terminal")),{disabled:S}))):(0,d.createElement)(nn,{key:te,rpc:oe,session:q,onEnd:ie,control:q.control,requestControl:v,canControl:q.controlAvailable??M.control,targetName:R.name,disconnect:()=>{ee()},permissionHint:M.os==="macOS"?l("Allow Accessibility on {name} to control the desktop.",{name:R.name}):null,relayOnly:f}):(0,d.createElement)("section",{className:"gb-machine-ready"},(0,d.createElement)("div",{className:"gb-machine-ready-head"},(0,d.createElement)("h4",null,l("Available sessions")),me(l("Check again"),()=>J(R),{className:"gb-machine-btn-xs",disabled:S})),(0,d.createElement)("div",{className:"gb-machine-cards"},(0,d.createElement)("div",{className:"gb-machine-mode-card"},(0,d.createElement)("span",{className:"gb-machine-card-icon","data-ready":M.desktop||void 0},(0,d.createElement)(G,{name:"monitor",size:20})),(0,d.createElement)("h4",null,l("Desktop")),(0,d.createElement)("p",null,M.desktop?l("View the selected display. Request keyboard and pointer access during the session."):l(M.desktopReason||"No graphical session")),me(l("View desktop"),()=>de("desktop"),{disabled:S||!M.desktop,className:M.desktop?"gb-machine-primary":void 0})),(0,d.createElement)("div",{className:"gb-machine-mode-card"},(0,d.createElement)("span",{className:"gb-machine-card-icon","data-ready":M.terminal||void 0},(0,d.createElement)(G,{name:"terminal",size:20})),(0,d.createElement)("h4",null,l("Terminal")),(0,d.createElement)("p",null,M.terminal?l("Interactive shell as {account}",{account:M.account}):l("Terminal access is unavailable.")),me(l("Open terminal"),()=>ge(l("Open a shell as {account} on {name}?",{account:M.account,name:R.name}),()=>de("terminal")),{disabled:S||!M.terminal,className:M.terminal&&!M.desktop?"gb-machine-primary":void 0}))),he()):(0,d.createElement)("section",{className:"gb-machine-probe-card"},(0,d.createElement)("p",{className:"gb-machine-muted"},S?l("Connecting to {name}\u2026",{name:R.name}):l("Check availability to see the modes supported by this host.")),(0,d.createElement)("div",{className:"gb-machine-probe-actions"},S?me(l("Cancel"),()=>{ee(l("Request canceled")),_("leave").catch(()=>{})}):!a&&c.recovery?.unpaired&&R.account!==!0?me(l("Pair again"),fe,{className:"gb-machine-primary",disabled:S}):c.recovery?.mode==="desktop"?me(l("Retry desktop"),()=>de("desktop",!0),{className:"gb-machine-primary",disabled:S}):me(l(c.recovery?"Reconnect":"Check availability"),()=>J(R),{className:"gb-machine-primary",disabled:S})),c.recovery?.reason&&(0,d.createElement)("details",{className:"gb-machine-meta-details"},(0,d.createElement)("summary",null,l("Session details")),(0,d.createElement)("div",{className:"gb-machine-meta-body"},(0,d.createElement)("p",null,yt(c.recovery.reason)))),he())}let We=N=>{q&&!ue?ge(l("End this remote session?"),N):N()},Ye=()=>(0,d.createElement)("nav",{className:"gb-machine-list","aria-label":l("Saved devices")},me((0,d.createElement)(d.Fragment,null,(0,d.createElement)("span",{className:"gb-machine-nav-icon"},(0,d.createElement)(G,{name:"sliders",size:16})),(0,d.createElement)("span",{className:"gb-machine-nav-copy"},(0,d.createElement)("strong",null,l("This device")))),U,{className:c.thisComputer?"selected gb-local-host-nav":"gb-local-host-nav","aria-current":c.thisComputer?"page":void 0,disabled:S}),!n&&globalThis.window?.__GODBOT_HOST_IDENTITY__?.mode==="standalone"&&me((0,d.createElement)(d.Fragment,null,(0,d.createElement)("span",{className:"gb-machine-nav-icon"},(0,d.createElement)(G,{name:"board",size:16})),(0,d.createElement)("span",{className:"gb-machine-nav-copy"},(0,d.createElement)("strong",null,h("Remote workbenches")))),()=>{T(!1),I(!0)},{className:"gb-local-host-nav",disabled:S||!!q&&!ue}),(0,d.createElement)("div",{className:"gb-machine-list-rule","aria-hidden":!0}),(0,d.createElement)("div",{className:"gb-machine-list-title"},(0,d.createElement)("strong",null,l("Remote devices")),me((0,d.createElement)(G,{name:"add",size:15}),C,{className:"gb-machine-add-btn",title:l("Pair device"),"aria-label":l("Pair device"),disabled:S})),c.machines.map(N=>{let z=j===N.id&&!c.pairing&&!c.thisComputer,V=z?M:null,ne=V||N,ye=[ne.desktop&&l("Desktop"),ne.terminal&&l("Terminal")].filter(Boolean),De=!!(V&&q&&!ue),Be=De||(N.account===!0?!!N.online:!!V),Le=De?l("Connected"):N.account===!0?h(N.online?"On your account \xB7 online":"On your account \xB7 offline"):N.lastSeen?l("Last connected")+" \xB7 "+new Date(N.lastSeen).toLocaleString():l("Check availability"),Ae=N.name||N.id,K=[N.os,...ye].filter(Boolean).join(" \xB7 ");return(0,d.createElement)("button",{key:N.id,className:z?"selected gb-machine-item":"gb-machine-item","aria-current":z?"true":void 0,disabled:S||N.account===!0&&!N.online,title:Ae,onClick:()=>Ce(N)},(0,d.createElement)("span",{className:"gb-machine-nav-icon","data-online":Be||void 0},(0,d.createElement)(G,{name:"monitor",size:16})),(0,d.createElement)("span",{className:"gb-machine-nav-copy"},(0,d.createElement)("strong",null,Ae),K&&(0,d.createElement)("small",null,K),(0,d.createElement)("small",{className:"gb-machine-reachability","data-state":De||N.account===!0&&N.online?"online":N.account===!0?"offline":void 0},Le)))}));return(0,d.createElement)(Re,{title:l(a?"Terminal & desktop":n?"Standalone devices":"Remote Access"),wide:!0,close:()=>We(t),headerAside:n&&me((0,d.createElement)(d.Fragment,null,(0,d.createElement)(G,{name:"back",size:14}),l(a?"Back to Remote Workbench":"Back to Remote Access")),()=>We(n),{className:"gb-computer-controls-back"})},(0,d.createElement)("style",null,an),B&&(0,d.createElement)(Xt,{close:()=>I(!1)}),(0,d.createElement)("div",{className:"gb-machines","data-workbench":a?"":void 0},!a&&(0,d.createElement)("div",{className:"gb-machine-wide-nav"},Ye()),!a&&(0,d.createElement)("div",{className:"gb-machine-compact-nav"},me((0,d.createElement)(d.Fragment,null,(0,d.createElement)(G,{name:"monitor",size:15}),l("Devices")),()=>T(!0),{"aria-expanded":k,"aria-haspopup":"dialog"})),k&&(0,d.createElement)(Xn,{close:()=>T(!1)},Ye()),(0,d.createElement)("div",{className:"gb-machine-work"},c.confirm&&(0,d.createElement)(ot,{text:c.confirm.text,cancel:()=>P({confirm:null}),confirm:()=>{let N=c.confirm.fn;P({confirm:null}),N()}}),c.status&&(0,d.createElement)("div",{className:"gb-machine-status",role:"status"},l(c.status)),c.thisComputer?(0,d.createElement)(Qt,{client:e,heading:L}):c.pairing?ae():R?(0,d.createElement)("div",{className:"gb-machine-detail-stack"},(0,d.createElement)("div",{className:"gb-machine-title"},(0,d.createElement)("div",{className:"gb-machine-header-identity"},(0,d.createElement)("span",{className:"gb-machine-card-icon","data-ready":!!M||void 0},(0,d.createElement)(G,{name:"monitor",size:20})),(0,d.createElement)("div",{className:"gb-machine-header-copy"},(0,d.createElement)("h3",{tabIndex:-1,ref:L},R.name||l("Computer")),(0,d.createElement)("small",null,[M?.os||R.os,typeof(M?.account??R.account)=="string"&&(M?.account||R.account),M&&q&&!ue?l("Connected"):M?l("Available at last check"):l("Saved device")].filter(Boolean).join(" \xB7 ")))),q&&me(ue?l("Back to device"):l("Disconnect"),()=>{ee("")})),q&&M&&(0,d.createElement)("nav",{className:"gb-machine-modes","aria-label":l("Available sessions")},["desktop","terminal"].map(N=>(0,d.createElement)("button",{key:N,type:"button","aria-pressed":q.mode===N,disabled:S||!M[N],onClick:()=>{if(q.mode===N)return;let z=N==="terminal"?l("Switch to a shell as {account} on {name}?",{account:M.account,name:R.name}):l("End this shell and open the desktop?");ge(z,async()=>{await ee(""),await de(N)})}},(0,d.createElement)(G,{name:N==="terminal"?"terminal":"monitor",size:15}),l(N==="terminal"?"Terminal":"Desktop")))),we()):(0,d.createElement)("section",{className:"gb-machine-empty"},(0,d.createElement)("span",{className:"gb-machine-hero-icon"},(0,d.createElement)(G,{name:"monitor",size:22})),(0,d.createElement)("h3",{tabIndex:-1,ref:L},c.machines.length?l("Select a device"):l("Pair your first device")),(0,d.createElement)("p",{className:"gb-machine-muted"},l("View a desktop or open a terminal on a paired Mac or Linux computer.")),me(l("Pair device"),C,{className:"gb-machine-primary"})))))}function pr({client:e}){let[t,n]=(0,d.useState)(!1);return(0,d.createElement)(d.Fragment,null,me((0,d.createElement)(G,{name:"monitor",size:17}),()=>n(!0),{className:"gb-workspace-action",title:l("Remote Access"),"aria-label":l("Remote Access"),"aria-haspopup":"dialog"}),t&&(0,d.createElement)(Zn,{client:e,close:()=>n(!1)}))}var X=Te(Ie(),1);var A=Te(Ie(),1);var je=(e,t,n={})=>(0,A.createElement)("button",{type:"button",onClick:t,...n},e),Ve=(e,t)=>(0,A.createElement)("label",{className:"gb-field"},(0,A.createElement)("span",null,e),t),Nt=(e,t)=>(0,A.createElement)("option",{key:e,value:e},t),ln=(e,t=bt(e))=>(0,A.createElement)("span",{className:"gb-status","data-status":e},t),kt=(e,t)=>String(e.get(t)??"").trim(),Ct=(e,t)=>(0,A.createElement)("button",{type:"submit",className:"gb-primary",disabled:t},e),cn=(e,t={})=>(0,A.createElement)("input",{name:e,required:!0,...t}),dn=(e,t={})=>(0,A.createElement)("textarea",{name:e,required:!0,rows:2,...t}),Ue=(...e)=>(0,A.createElement)("div",{className:"gb-row"},...e),Qn=e=>(0,A.createElement)("p",{className:"gb-muted"},e),vr=e=>{if(e==null)return"";let t=new Date(e);return Number.isNaN(t.getTime())?String(e):t.toLocaleString(void 0,{month:"numeric",day:"numeric",hour:"2-digit",minute:"2-digit",second:"2-digit"})};function ea(e,t,n){return async a=>{a.preventDefault();let o=a.currentTarget,i=new FormData(o),s=JSON.stringify([...i]);await e(t(i),c=>{o.isConnected&&JSON.stringify([...new FormData(o)])===s&&o.reset(),n?.(c)})}}function ta({item:e,run:t,pending:n}){let a=e.questions?.length?e.questions:[{id:"answer",question:e.text,options:e.options}],[o,i]=(0,A.useState)({}),s=(b,u)=>i(y=>({...y,[b]:{...y[b],...u}})),c=Object.fromEntries(a.map((b,u)=>{let y=b.id??String(u),m=o[y]??{};return[y,[...m.selected??[],...m.custom?.trim()?[m.custom.trim()]:[]]]})),x=Object.values(c).every(b=>b.length>0);return(0,A.createElement)("form",{className:"gb-form",onSubmit:b=>{b.preventDefault(),x&&t({action:"interaction.respond",interactionId:e.id,decision:"answer",answer:c})}},a.map((b,u)=>{let y=b.id??String(u),m=o[y]??{},f=ut(b.options),p=(k,T)=>{let B=b.multiSelect?T?[...m.selected??[],k]:(m.selected??[]).filter(I=>I!==k):[k];s(y,{selected:B,...b.multiSelect?{}:{custom:""}})};return(0,A.createElement)("fieldset",{key:y,className:"gb-question"},(0,A.createElement)("legend",null,b.question??b.header??e.text),b.detail&&(0,A.createElement)("small",null,Ee(b.detail)),f.length>0&&(0,A.createElement)("div",{className:"gb-checks"},f.map(k=>(0,A.createElement)("label",{key:k.value},(0,A.createElement)("input",{type:b.multiSelect?"checkbox":"radio",name:`choice-${y}`,checked:(m.selected??[]).includes(k.value),onChange:T=>p(k.value,T.target.checked)}),k.label))),b.intent?.kind!=="approval"&&Ve("\u56DE\u7B54\u5185\u5BB9",cn(`answer-${y}`,{type:b.isSecret?"password":"text",required:!f.length,value:m.custom??"",onChange:k=>s(y,{custom:k.target.value,...b.multiSelect||!k.target.value?{}:{selected:[]}})})))}),Ue(Ct("\u63D0\u4EA4\u56DE\u7B54",n||!x)))}function un({item:e,name:t,run:n,pending:a}){let o=ut(e.options),i=/question|elicit|ask|input/i.test(e.type),s=c=>n({action:"interaction.respond",interactionId:e.id,decision:c});return(0,A.createElement)("article",{className:"gb-interaction"},Ue((0,A.createElement)("strong",null,i?"Agent \u63D0\u95EE":"\u5DE5\u5177\u5BA1\u6279"),(0,A.createElement)("small",null,t)),!i&&(0,A.createElement)("div",{className:"gb-text"},Ee(e.text)),(e.details??e.detail)&&(0,A.createElement)("pre",null,Ee(e.details??e.detail)),e.error&&(0,A.createElement)("div",{role:"alert",className:"gb-error"},Ee(e.error)),Bt(e)?i?(0,A.createElement)(ta,{item:e,run:n,pending:a}):Ue(...o.map(c=>je(c.label,()=>s(c.value),{key:c.value,disabled:a})),!o.length&&je("\u62D2\u7EDD",()=>s("deny"),{disabled:a})):ln(e.status))}var na=new Set(["waiting","blocked","assigned","working","awaiting-report","reported","failed"]);function aa({task:e,bots:t,run:n,pending:a}){let[o,i]=(0,A.useState)(null),[s,c]=(0,A.useState)(""),[x,w]=(0,A.useState)(""),b=t.filter(p=>p.id!==e.ownerId),u=p=>{i({kind:p,guard:Ft(e),evidenceRevision:e.evidenceRevision}),c(""),w("")},y=o&&(o.guard.expectedRevision!==e.revision||o.guard.expectedOwnerId!==e.ownerId||o.evidenceRevision!==e.evidenceRevision),m=async p=>{if(p.preventDefault(),!o||y||a)return;let{kind:k,guard:T}=o,B={action:`task.${k}`,...T};k==="transfer"&&(B.ownerId=x),(k==="report"||k==="review")&&(B.evidence=s.trim(),B.expectedEvidenceRevision=o.evidenceRevision,k==="review"&&(B.approve=p.nativeEvent.submitter?.value==="approve")),await n(B,()=>i(I=>I===o?null:I))},f=["assigned","working","awaiting-report","reported"].includes(e.status);return(0,A.createElement)("div",{className:"gb-stack"},Ue(f&&je(e.status==="reported"?"\u8865\u5145\u8BC1\u636E":"\u62A5\u544A\u4EFB\u52A1\u7ED3\u679C",()=>u("report"),{disabled:a}),e.status==="reported"&&je("\u9A8C\u6536\u4EFB\u52A1",()=>u("review"),{disabled:a}),na.has(e.status)&&b.length>0&&je("\u79FB\u4EA4\u4EFB\u52A1",()=>u("transfer"),{disabled:a}),e.status==="failed"&&je("\u91CD\u8BD5\u4EFB\u52A1",()=>u("retry"),{disabled:a})),o&&(0,A.createElement)("form",{className:"gb-form",onSubmit:m},y&&(0,A.createElement)("small",{role:"status"},"\u8D1F\u8D23\u4EBA\u3001\u72B6\u6001\u6216\u8BC1\u636E\u5DF2\u7ECF\u66F4\u65B0\uFF0C\u8BF7\u91CD\u65B0\u9009\u62E9\u4EFB\u52A1\u64CD\u4F5C\u3002"),o.kind==="transfer"&&Ve("\u65B0\u8D1F\u8D23\u4EBA",(0,A.createElement)("select",{name:"transferOwner",required:!0,value:x,onChange:p=>w(p.target.value)},Nt("","\u8BF7\u9009\u62E9 Bot"),...b.map(p=>Nt(p.id,p.name)))),["report","review"].includes(o.kind)&&Ve("\u8BC1\u636E\u6216\u9A8C\u6536\u610F\u89C1",dn("evidence",{value:s,onChange:p=>c(p.target.value)})),Ue(o.kind==="review"?["approve","reject"].map(p=>(0,A.createElement)("button",{type:"submit",key:p,value:p,disabled:a||y},p==="approve"?"\u9A8C\u6536\u901A\u8FC7":"\u9000\u56DE\u4FEE\u6539")):Ct({transfer:"\u786E\u8BA4\u79FB\u4EA4",retry:"\u786E\u8BA4\u91CD\u8BD5",report:"\u63D0\u4EA4\u7ED3\u679C"}[o.kind],a||y),je("\u53D6\u6D88\u64CD\u4F5C",()=>i(null)))))}function sn({label:e,value:t}){let{full:n,summary:a,expandable:o}=Ht(t);return n?o?(0,A.createElement)("details",{className:"gb-evidence"},(0,A.createElement)("summary",{title:`\u5C55\u5F00${e}`},(0,A.createElement)("small",null,e)," ",a),(0,A.createElement)("pre",null,n)):(0,A.createElement)("p",{className:"gb-evidence"},(0,A.createElement)("small",null,e)," ",n):null}function wr({workspace:e,bots:t,tasks:n,run:a,pending:o,readOnly:i,focusTask:s,openBot:c}){let x=s?.taskId,w=!!(x&&n.some(m=>m.id===x));(0,A.useEffect)(()=>{w&&document.getElementById("gb-task-"+x)?.focus()},[s,w,x]);let b=new Map;for(let m of n)b.set(m.status,(b.get(m.status)??0)+1);let u=n.filter(m=>m.status!=="skipped"),y=[...b].map(([m,f])=>`${bt(m)} ${f}`).join(" \xB7 ");return(0,A.createElement)("section",{className:"gb-stack"},y&&(0,A.createElement)("small",null,y),(0,A.createElement)("details",{className:"gb-section"},(0,A.createElement)("summary",null,"\u5206\u914D\u4EFB\u52A1"),(0,A.createElement)("form",{className:"gb-form",onSubmit:ea(a,m=>({action:"task.create",teamId:e.id,title:kt(m,"title"),ownerId:kt(m,"ownerId"),criteria:kt(m,"criteria"),dependsOn:m.getAll("dependsOn")}))},Ve("\u4EFB\u52A1\u540D\u79F0",cn("title")),Ve("\u8D1F\u8D23\u4EBA",(0,A.createElement)("select",{name:"ownerId",required:!0},t.map(m=>Nt(m.id,m.name)))),Ve("\u9A8C\u6536\u6761\u4EF6",dn("criteria")),u.length>0&&(0,A.createElement)("div",{className:"gb-checks"},(0,A.createElement)("span",null,"\u4F9D\u8D56\u4EFB\u52A1"),...u.map(m=>(0,A.createElement)("label",{key:m.id},(0,A.createElement)("input",{name:"dependsOn",type:"checkbox",value:m.id}),m.workflowNodeId?m.title+" \xB7 "+m.runId.slice(0,8):m.title))),Ue(Ct("\u521B\u5EFA\u4EFB\u52A1",o||i||!t.length)))),!n.length&&Qn("\u5C1A\u672A\u5206\u914D\u4EFB\u52A1\u3002"),n.map(m=>{let f=t.find(p=>p.id===m.ownerId);return(0,A.createElement)("article",{className:"gb-card",key:m.id,id:"gb-task-"+m.id,tabIndex:-1},Ue((0,A.createElement)("h3",null,m.title),ln(m.status)),(0,A.createElement)("small",null,"\u8D1F\u8D23\u4EBA \xB7 ",f?je(f.name,()=>c(f),{title:"\u6253\u5F00\u8D1F\u8D23 Bot \u7684\u5F53\u524D\u4F1A\u8BDD"}):"Bot \u5DF2\u4E0D\u53EF\u8BBF\u95EE",m.workflowNodeId&&" \xB7 \u5DE5\u4F5C\u6D41\u8FD0\u884C "+m.runId.slice(0,8)),(0,A.createElement)("p",{className:"gb-text"},`\u9A8C\u6536\u6761\u4EF6 \xB7 ${Ee(m.criteria)||"\u2014"}`),m.dependsOn?.length>0&&(0,A.createElement)("p",null,`\u4F9D\u8D56 \xB7 ${m.dependsOn.map(p=>n.find(k=>k.id===p)?.title??p).join("\u3001")}`),m.evidence&&(0,A.createElement)(sn,{label:"\u8BC1\u636E",value:m.evidence}),m.review&&Ee(m.review).trim()!==Ee(m.evidence).trim()&&(0,A.createElement)(sn,{label:"\u9A8C\u6536\u610F\u89C1",value:m.review}),m.failure&&(0,A.createElement)("p",{className:"gb-text"},`\u5931\u8D25 \xB7 ${[m.failure.kind,m.failure.reason&&_e(m.failure.reason)].filter(Boolean).join(" \xB7 ")||Ee(m.failure)}`),m.blockedBy?.length>0&&(0,A.createElement)("p",null,`\u963B\u585E \xB7 ${[m.blockedBy].flat().map(p=>n.find(k=>k.id===p)?.title??p).join("\u3001")}`),m.pendingOwnerId&&(0,A.createElement)("p",null,`\u7B49\u5F85\u79FB\u4EA4 \xB7 ${t.find(p=>p.id===m.pendingOwnerId)?.name??m.pendingOwnerId}`),!i&&(0,A.createElement)(aa,{task:m,bots:t,run:a,pending:o}))}))}var Z=Te(Ie(),1);function bn({client:e,rooms:t}){let[n,a]=(0,Z.useState)(""),[o,i]=(0,Z.useState)(null),[s,c]=(0,Z.useState)(""),[x,w]=(0,Z.useState)(""),[b,u]=(0,Z.useState)(!1),[y,m]=(0,Z.useState)([]),f=(I,L)=>e.dispatch({action:"team-workspace.template"+I,...L}),p=async I=>{u(!0),c(""),w("");try{await I()}catch(L){w(L.message)}finally{u(!1)}};async function k(){let I=await f("Export",{roomId:n}),L=URL.createObjectURL(new Blob([JSON.stringify(I,null,2)],{type:"application/json"})),Y=document.createElement("a");Y.href=L,Y.download="godbot-team.json",Y.click(),setTimeout(()=>URL.revokeObjectURL(L),1e3)}async function T(I){if(i(null),!I)return;if(I.size>4e6)throw new Error("\u6A21\u677F\u6587\u4EF6\u8D85\u8FC7 4 MB\u3002");let L=await f("Preview",{template:await I.text()});i({data:L,id:crypto.randomUUID()})}async function B(){let I=await f("Import",{template:o.data,requestId:o.id});c(["\u5DF2\u521B\u5EFA "+Object.keys(I.mapping).length+" \u4E2A Bot \u6216\u7FA4\u7EC4",I.workflows?.length&&"\u5DF2\u4FDD\u5B58 "+I.workflows.length+" \u4E2A\u5DE5\u4F5C\u6D41",I.plans.length&&"\u5BFC\u5165\u7684\u8BA1\u5212\u5DF2\u6682\u505C"].filter(Boolean).join("\u3002")+"\u3002"),i(null),m(await f("Plans"))}return(0,Z.createElement)("details",{className:"gb-inbox-section",onToggle:I=>{I.currentTarget.open&&p(async()=>m(await f("Plans")))}},(0,Z.createElement)("summary",null,"\u56E2\u961F\u6A21\u677F"),(0,Z.createElement)("div",{className:"gb-inbox-section-body"},(0,Z.createElement)("div",{className:"gb-modal-actions gb-template-export"},(0,Z.createElement)("label",{className:"gb-field"},(0,Z.createElement)("span",null,"\u5BFC\u51FA\u8303\u56F4"),(0,Z.createElement)("select",{value:n,onChange:I=>a(I.target.value)},(0,Z.createElement)("option",{value:""},"\u6240\u6709\u516C\u5F00\u6210\u5458\u548C\u7FA4"),t.map(I=>(0,Z.createElement)("option",{key:I.id,value:I.id},I.name)))),(0,Z.createElement)("button",{type:"button",disabled:b,onClick:()=>p(k)},"\u5BFC\u51FA\u6A21\u677F")),(0,Z.createElement)("label",{className:"gb-field"},(0,Z.createElement)("span",null,"\u5BFC\u5165\u56E2\u961F\u6A21\u677F"),(0,Z.createElement)("input",{type:"file",accept:".json",disabled:b,onChange:I=>{let L=I.target.files[0];I.target.value="",p(()=>T(L))}})),o&&(0,Z.createElement)("section",{className:"gb-template-preview","aria-label":"\u56E2\u961F\u6A21\u677F\u9884\u89C8"},(0,Z.createElement)("p",null,"\u65B0\u6210\u5458 \xB7 "+o.data.bots.map(I=>I.name).join("\u3001")),(0,Z.createElement)("p",null,"\u7FA4\u7EC4 \xB7 "+(o.data.rooms.map(I=>I.name).join("\u3001")||"\u65E0")),o.data.bots.filter(I=>I.skills.length).map(I=>(0,Z.createElement)("p",{key:I.ref},I.name+" \u7684\u6280\u80FD\u6E05\u5355 \xB7 "+I.skills.join("\u3001"))),o.data.plans.map((I,L)=>(0,Z.createElement)("p",{key:L},"\u6682\u505C\u8BA1\u5212 \xB7 "+I.title)),o.data.workflows?.map((I,L)=>(0,Z.createElement)("p",{key:"flow-"+L},"\u5DE5\u4F5C\u6D41 \xB7 "+I.name+"\uFF08"+I.nodes.length+" \u4E2A\u8282\u70B9\uFF09")),(0,Z.createElement)("button",{type:"button",className:"gb-modal-primary",disabled:b,onClick:()=>p(B)},"\u786E\u8BA4\u5BFC\u5165\u6A21\u677F")),y.map(I=>(0,Z.createElement)("div",{key:I.id,className:"gb-modal-actions gb-template-plan"},(0,Z.createElement)("span",null,I.title+" \xB7 "+({paused:"\u5DF2\u6682\u505C",enabling:"\u5F85\u6838\u5BF9",enabled:"\u5DF2\u542F\u7528"}[I.status]??I.status)),I.status==="paused"&&(0,Z.createElement)("button",{type:"button",disabled:b,onClick:()=>p(async()=>{await f("Enable",{id:I.id}),m(await f("Plans"))})},"\u542F\u7528\u8BA1\u5212"))),s&&(0,Z.createElement)("p",{className:"gb-modal-note",role:"status"},s),x&&(0,Z.createElement)("p",{className:"gb-modal-note",role:"alert"},x)))}var St="\u5DE5\u4F5C\u53F0\u6536\u4EF6\u7BB1";function ra({client:e,close:t,onWork:n}){let a=(0,X.useRef)(!1),o=(0,X.useRef)(0),[i,s]=(0,X.useState)(null),[c,x]=(0,X.useState)(""),[w,b]=(0,X.useState)(""),[u,y]=(0,X.useState)(!1),m=(0,X.useCallback)(async()=>{let p=++o.current;try{let k=await e.dispatch({action:"team-workspace.inbox"});a.current&&o.current===p&&(s(k),b(""))}catch(k){a.current&&o.current===p&&b(k.message)}},[e]);(0,X.useEffect)(()=>{a.current=!0;let p=!1,k;async function T(){await m(),p||(k=setTimeout(T,2200))}return T(),()=>{p=!0,a.current=!1,clearTimeout(k)}},[m]);async function f(p){if(!u){y(!0),x("");try{await e.dispatch(p)}catch(k){a.current&&x(k.message)}await m(),a.current&&y(!1)}}return(0,X.createElement)(Re,{title:St,close:t},(c||w)&&(0,X.createElement)("p",{className:"gb-modal-note",role:"alert"},c||w),!i&&!w&&(0,X.createElement)("p",{className:"gb-modal-note",role:"status"},"\u6B63\u5728\u8BFB\u53D6\u2026"),n&&(0,X.createElement)("button",{type:"button",className:"bt-soft",onClick:n},"\u67E5\u770B\u9700\u8981\u6211\u5904\u7406\u7684\u5DE5\u4F5C\u9879"),i?.rows.length===0&&(0,X.createElement)("p",{className:"gb-modal-note"},(0,X.createElement)(G,{name:"task",size:17}),"\u5F53\u524D\u6CA1\u6709\u5F85\u5904\u7406\u7684\u5BA1\u6279\u6216\u63D0\u95EE\u3002"),i?.rows.map(p=>(0,X.createElement)(un,{key:p.source+"/"+p.id,item:p,name:[p.team,p.label].filter(Boolean).join(" \xB7 "),pending:u,run:k=>f({action:"team-workspace.answer",source:p.source,sessionId:p.sessionId,id:p.id,decision:k.decision,answer:k.answer})})),i&&(0,X.createElement)(bn,{client:e,rooms:i.rooms}),i?.rooms.length>0&&(0,X.createElement)("details",{className:"gb-inbox-section"},(0,X.createElement)("summary",null,"\u7FA4\u804A\u81EA\u52A8\u5206\u6D3E"),(0,X.createElement)("div",{className:"gb-inbox-section-body"},(0,X.createElement)("p",{className:"gb-muted"},"\u4F7F\u7528\u56E2\u961F\u7684 DSH \u6A21\u578B\u4E3A\u666E\u901A\u6D88\u606F\u9009\u62E9\u4E00\u540D\u6210\u5458\u3002\u70B9\u540D\u4F18\u5148\uFF0C\u5224\u65AD\u4E0D\u660E\u786E\u65F6\u4EA4\u7ED9\u7BA1\u7406\u5458\u3002"),i.rooms.map(p=>(0,X.createElement)("label",{key:p.id,className:"gb-inbox-routing"},(0,X.createElement)("input",{type:"checkbox",checked:p.enabled,disabled:u,onChange:k=>f({action:"team-workspace.routing",roomId:p.id,enabled:k.target.checked})}),p.name)))))}function Tr({client:e,onWork:t,onOpen:n,disabledReason:a}){let[o,i]=(0,X.useState)(!1);return(0,X.createElement)(X.Fragment,null,(0,X.createElement)("button",{type:"button",className:"gb-workspace-action",title:a??St,"aria-label":St,disabled:!!a,"aria-description":a,"aria-haspopup":"dialog",onClick:n??(()=>i(!0))},(0,X.createElement)(G,{name:"inbox",size:17})),o&&(0,X.createElement)(ra,{client:e,close:()=>i(!1),onWork:t&&(()=>{i(!1),t()})}))}var mn="godbot:location",st=Ge+"/remote",Tt=/^d-[A-Za-z0-9_-]{22}$/,pn=new Set(["workbenches","desktop","cluster","remote-session","inbox","transfer"]),oa=new Set(["inbox","transfer"]),gn=new Set(["workers","dispatch","jobs"]);function Er(e){let t=new URL(e),n=t.hash||Ge,a=n===st||n.startsWith(st+"/"),[o,...i]=a?n.slice(st.length+1).split("/"):[],s=t.searchParams.get("panel"),c=t.searchParams.get("cluster"),x=t.searchParams.get("clusterCard"),w=t.searchParams.get("device");return{isRemote:a,peerId:Tt.test(o??"")?o:"",hash:a?Ge+(i.length?"/"+i.join("/"):""):n,panel:pn.has(s)&&(a?!oa.has(s):s!=="remote-session")?s:"",cluster:s==="cluster"&&gn.has(c)?c:"workers",clusterCard:s==="cluster"&&!a&&/^GB-[1-9]\d*$/.test(x??"")?x:"",device:s==="desktop"&&(w==="local"||Tt.test(w??""))?w:""}}function Pr(e,t=Ge){return st+"/"+e+t.slice(Ge.length)}function Dr(e,t){let n=Lt(e);return t?`${n}?${new URLSearchParams({conversation:t})}`:n}function Ar(e){let{chat:t}=Mt(e);if(!t||t.partId)return t;let n=e.indexOf("?"),a=n<0?null:new URLSearchParams(e.slice(n+1)).get("conversation");return a?{...t,conversationId:a}:t}function ia(e,t){return e?.conversations?.find(n=>n.head===t||n.parts?.includes(t))}function zr(e,t,n){if(!e)return null;let a=e.sessionId||e.id,o=n?.partId,i=n?.conversationId,s=i?e.conversations?.find(w=>w.id===i):ia(e,o||a);if(i&&!s||o&&o!==a&&!s&&!t)return null;let c=o||s?.head||a,x=c!==a&&!(s?.background&&s.head===c);return{sessionId:c,activePartId:a,isArchivedPart:x,conversationId:s?.id,threadHead:s?.head===c?c:void 0}}function fn(e){return e.pathname+e.search+e.hash}function sa(e,{hash:t,panel:n,cluster:a,clusterCard:o,device:i}){let s=new URL(e);return t!==void 0&&(s.hash=t),n!==void 0&&(pn.has(n)?s.searchParams.set("panel",n):s.searchParams.delete("panel"),n!=="cluster"&&(s.searchParams.delete("cluster"),s.searchParams.delete("clusterCard")),n!=="desktop"&&s.searchParams.delete("device")),a!==void 0&&(gn.has(a)?s.searchParams.set("cluster",a):s.searchParams.delete("cluster")),o!==void 0&&(/^GB-[1-9]\d*$/.test(o)?s.searchParams.set("clusterCard",o):s.searchParams.delete("clusterCard")),i!==void 0&&(i==="local"||Tt.test(i)?s.searchParams.set("device",i):s.searchParams.delete("device")),fn(s)}function Or(){return window.location.href}function Lr(e){let t=["hashchange","popstate",mn];for(let n of t)window.addEventListener(n,e);return()=>{for(let n of t)window.removeEventListener(n,e)}}function Mr(e,{replace:t=!1,backToPanelParent:n=!1}={},a=window){let o=fn(new URL(a.location.href)),i=sa(a.location.href,e);if(o===i)return;let s={...a.history.state};if(n&&s.godbotPanelEntry?.from===i&&s.godbotPanelEntry?.to===o){a.history.back();return}e.localHash!==void 0&&(s.godbotLocalHash=e.localHash),e.panel&&!t?s.godbotPanelEntry={from:o,to:i}:!t||e.panel!==void 0?delete s.godbotPanelEntry:s.godbotPanelEntry?.to===o&&(s.godbotPanelEntry={...s.godbotPanelEntry,to:i}),a.history[t?"replaceState":"pushState"](s,"",i),a.dispatchEvent(new Event(mn))}export{la as a,bt as b,ca as c,da as d,mt as e,xn as f,pa as g,ga as h,Ln as i,Da as j,$t as k,Kt as l,Vt as m,Un as n,Wn as o,$n as p,Kn as q,Zn as r,pr as s,je as t,Ve as u,Nt as v,ln as w,Ue as x,Qn as y,vr as z,wr as A,ra as B,Tr as C,Er as D,Pr as E,Dr as F,Ar as G,ia as H,zr as I,sa as J,Or as K,Lr as L,Mr as M};
