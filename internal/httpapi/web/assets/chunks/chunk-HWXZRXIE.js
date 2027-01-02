import{s as se,u as Qe,z as Ge}from"./chunk-K7J66GUO.js";import{N as Ke,Q as le,T as Ye}from"./chunk-FYOKUYXM.js";import{j as ze}from"./chunk-Y2HZIVDP.js";import{A as Ve,a as We,b as ue,e as Fe,j as Ne,m as He,ma as _e,na as $e}from"./chunk-MK7MLMSR.js";import{a as ie,d as r,e as ee,g as Pe,h as Ue}from"./chunk-MUTTJ6DB.js";import{b as re}from"./chunk-6DHFEWGX.js";var Ie={0:"Normal",1:"High",2:"Urgent",3:"Low",4:"No priority"};var Vt={backlog:{name:"Backlog",phase:"todo"},todo:{name:"To do",phase:"todo"},doing:{name:"In progress",phase:"doing"},attention:{name:"Blocked",phase:"attention"},review:{name:"Awaiting review",phase:"review"},done:{name:"Done",phase:"done"},cancelled:{name:"Cancelled",phase:"history"}},At={board:"Board view",list:"List view",table:"Table view",swimlane:"Swimlane view",gantt:"Timeline view"},_t={priority:"Priority",updated:"Recently updated",dueDate:"Due date",startDate:"Start date",title:"Title"},$t={text:"Text",number:"Number",select:"Single choice",multiSelect:"Multiple choices",date:"Date",checkbox:"Checkbox",url:"Link",person:"Person",people:"People",textList:"Text list",urlList:"Link list"};function Kt(e){let a=Object.hasOwn(At,e?.layout)?e.layout:"board",n=e?.groupBy,o=["phase","assignee","parent","label","priority","source","status"].includes(n)||/^property\/[\w-]{1,64}$/.test(n??"")?n:"phase";return{layout:a,groupBy:o}}function Ce(e){let a=String(e??""),n=a.indexOf("::");return n<=0||n+2>=a.length?{scope:"",value:a}:{scope:a.slice(0,n),value:a.slice(n+2)}}function Xe(e){let a=Ce(e).scope||String(e??""),n=2166136261;for(let o of a)n=Math.imul(n^o.codePointAt(0),16777619);return(n>>>0)%24*15}function Yt(e){let a=o=>typeof o=="number"?o:Date.parse(o)||0,n=(e.events??[]).map((o,s)=>({id:"event/"+s+"/"+a(o.at),at:a(o.at),event:o}));for(let o of e.planning?.audit??[])n.push({id:"audit/"+o.id,at:a(o.at),audit:o});return n.sort((o,s)=>o.at-s.at)}function Je(e){let a=l=>typeof l=="number"?l:Date.parse(l)||0,n=(e??[]).filter(l=>l.activity&&!l.deleted),o=n.map(l=>String(l.body??"").trim()).filter(Boolean),s=n.filter(l=>l.activity==="started").map(l=>a(l.createdAt));return l=>{let x=l?.event;if(!x)return!1;let b=String(x.text??"").trim();return b?o.some(g=>g===b||g.startsWith(b)):x.kind==="start"&&s.some(g=>Math.abs(g-l.at)<6e4)}}function Qt(e){return"#/godbot/work/view/"+encodeURIComponent(e)}function Gt(e,a){let n=new Map;for(let o of e)for(let s of o.items){let l=a==="phase"?o.phase:a==="status"?s.statusId||o.phase:a==="assignee"?s.assignee||s.owner&&"bot/"+s.owner:a==="label"?s.labels?.[0]:a.startsWith("property/")?s.customValues?.[a.slice(9)]:s[a],x=String(l??"");n.has(x)||n.set(x,[]),n.get(x).push(s)}return[...n].map(([o,s])=>({key:o,items:s}))}function Xt(e){let n=e.flatMap(h=>[h.startDate,h.dueDate].filter(Boolean).map(Date.parse)).filter(Number.isFinite);if(!n.length)return{bars:[],unscheduled:e,first:"",last:""};let o=Math.min(...n),s=Math.max(o+6*864e5,...n),l=s-o+864e5,x=[],b=[];for(let h of e){let T=Date.parse(h.startDate||h.dueDate);if(!Number.isFinite(T)){b.push(h);continue}let I=Date.parse(h.dueDate||h.startDate);x.push({card:h,left:(T-o)/l,width:(I-T+864e5)/l})}let g=h=>new Date(h).toISOString().slice(0,10);return{bars:x,unscheduled:b,first:g(o),last:g(s)}}var d=re(ie(),1);function Ze({label:e,onRemove:a,onPick:n,removeLabel:o}){let{scope:s,value:l}=Ce(e),x=s?[(0,d.createElement)("span",{key:"s",className:"wb-label-scope"},s),(0,d.createElement)("span",{key:"v",className:"wb-label-value"},l)]:[(0,d.createElement)("span",{key:"v",className:"wb-label-value"},l)],b={"--wb-label-h":Xe(e)};return n?(0,d.createElement)("span",{className:"wb-label","data-scoped":s?!0:void 0,style:b},(0,d.createElement)("button",{type:"button",className:"wb-label-pick",title:r("Filter by label {label}",{label:e}),onClick:()=>n(e)},...x),a?(0,d.createElement)("button",{type:"button",className:"wb-label-remove","aria-label":o??r("Remove label {label}",{label:e}),onClick:()=>a(e)},"\xD7"):null):(0,d.createElement)("span",{className:"wb-label","data-label":e,"data-scoped":s?!0:void 0,style:b},...x,a?(0,d.createElement)("button",{type:"button",className:"wb-label-remove","aria-label":o??r("Remove label {label}",{label:e}),onClick:()=>a(e)},"\xD7"):null)}function te({kind:e}){let a={width:13,height:13,viewBox:"0 0 16 16",fill:"none",stroke:"currentColor",strokeWidth:1.5,strokeLinecap:"round",strokeLinejoin:"round","aria-hidden":!0};return e==="subtasks"?(0,d.createElement)("svg",a,(0,d.createElement)("rect",{x:2.5,y:2.5,width:11,height:11,rx:2.5}),(0,d.createElement)("path",{d:"m5.4 8.2 1.8 1.8 3.4-3.6"})):e==="comments"?(0,d.createElement)("svg",a,(0,d.createElement)("path",{d:"M3 3.5h10a1 1 0 0 1 1 1v6a1 1 0 0 1-1 1H8l-3 2.5v-2.5H3a1 1 0 0 1-1-1v-6a1 1 0 0 1 1-1z"})):e==="link"?(0,d.createElement)("svg",a,(0,d.createElement)("path",{d:"M6.6 9.4a2.6 2.6 0 0 0 3.7 0l2.3-2.3a2.6 2.6 0 0 0-3.7-3.7l-.9.9"}),(0,d.createElement)("path",{d:"M9.4 6.6a2.6 2.6 0 0 0-3.7 0L3.4 8.9a2.6 2.6 0 0 0 3.7 3.7l.9-.9"})):e==="expand"?(0,d.createElement)("svg",a,(0,d.createElement)("path",{d:"M9.5 2.5h4v4M13.5 2.5 9 7M6.5 13.5h-4v-4M2.5 13.5 7 9"})):e==="collapse"?(0,d.createElement)("svg",a,(0,d.createElement)("path",{d:"M13 7H9V3M9 7l4.5-4.5M3 9h4v4M7 9l-4.5 4.5"})):e==="focus"?(0,d.createElement)("svg",a,(0,d.createElement)("path",{d:"M2.5 6V2.5H6M10 2.5h3.5V6M13.5 10v3.5H10M6 13.5H2.5V10"})):e==="dots"?(0,d.createElement)("svg",a,(0,d.createElement)("circle",{cx:3.5,cy:8,r:.9,fill:"currentColor",stroke:"none"}),(0,d.createElement)("circle",{cx:8,cy:8,r:.9,fill:"currentColor",stroke:"none"}),(0,d.createElement)("circle",{cx:12.5,cy:8,r:.9,fill:"currentColor",stroke:"none"})):e==="chevron"?(0,d.createElement)("svg",a,(0,d.createElement)("path",{d:"m6 4 4 4-4 4"})):e==="filter"?(0,d.createElement)("svg",a,(0,d.createElement)("path",{d:"M2.5 3.5h11l-4.2 5v4l-2.6 1.2V8.5z"})):e==="blocked"?(0,d.createElement)("svg",a,(0,d.createElement)("circle",{cx:8,cy:8,r:5.5}),(0,d.createElement)("path",{d:"m4.2 11.8 7.6-7.6"})):e==="board"?(0,d.createElement)("svg",a,(0,d.createElement)("rect",{x:2,y:2.5,width:3.2,height:11,rx:.8}),(0,d.createElement)("rect",{x:6.4,y:2.5,width:3.2,height:8,rx:.8}),(0,d.createElement)("rect",{x:10.8,y:2.5,width:3.2,height:9.5,rx:.8})):(0,d.createElement)("svg",a,(0,d.createElement)("circle",{cx:8,cy:8,r:5.5}))}function Tt(e,a,n){let o=e?.fields?.assignee||e?.assignee||(e?.owner?"bot/"+e.owner:"");if(!o)return{kind:"none",name:r("Unassigned")};if(o.startsWith("bot/")){let l=o.slice(4),x=n?.byId?.[l]??a?.bots?.find(b=>b.id===l)??{id:l,name:l};return{kind:"bot",id:l,bot:x,name:x.name||r("Unassigned")}}if(o.startsWith("room/")){let l=o.slice(5),x=n?.roomsById?.[l],b=a?.catalog?.assignees?.find(h=>h.id===o),g=a?.rooms?.find(h=>h.id===l);return{kind:"room",id:l,room:x,name:b?.name??x?.name??g?.name??l}}if(o.startsWith("person/")){let l=a?.catalog?.assignees?.find(x=>x.id===o);return{kind:"person",id:o,name:r(l?.name??"Workspace owner")}}let s=n?.byId?.[o]??a?.bots?.find(l=>l.id===o);return s?{kind:"bot",id:o,bot:s,name:s.name}:{kind:"none",name:r("Unassigned")}}function et({target:e,view:a,roster:n,size:o=18,live:s=!1,showName:l=!0,className:x="wb-owner"}){let b=Tt(e,a,n),g;return b.kind==="bot"?g=(0,d.createElement)(le,{bot:b.bot,size:o,live:s}):b.kind==="room"?g=b.room&&n?.byId?(0,d.createElement)(Ye,{room:b.room,roster:n,size:o}):(0,d.createElement)("span",{className:"wb-avatar-room",style:{width:o,height:o},"aria-hidden":!0},(0,d.createElement)(Fe)):b.kind==="person"?g=(0,d.createElement)("span",{className:"wb-avatar-you",style:{width:o,height:o},"aria-hidden":!0},Array.from(b.name)[0]??"U"):g=(0,d.createElement)("span",{className:"wb-avatar-empty",style:{width:o,height:o},"aria-hidden":!0}),(0,d.createElement)("span",{className:x,"data-unassigned":b.kind==="none"||void 0},g,l?(0,d.createElement)("span",{className:"wb-owner-name"},b.name):null)}function tt({priority:e,showNormal:a=!1}){if(e==null||!a&&(e===0||e===4))return null;let n=Ie[e]?e:0;return(0,d.createElement)("span",{className:"wb-priority","data-priority":String(n)},(0,d.createElement)("span",{className:"wb-priority-dot","aria-hidden":!0}),r(Ie[n]))}function at({phase:e,label:a}){return(0,d.createElement)("span",{className:"wb-status-pill","data-phase":e||"todo"},(0,d.createElement)("span",{className:"wb-status-dot","aria-hidden":!0}),(0,d.createElement)("span",null,a))}function nt(e,a){let n=a?.statuses?.find(o=>o.id===e?.statusId)?.name;return n||r(Qe[e?.mark]??se[e?.phase]??e?.mark??"Unknown")}function Se({value:e,phase:a,prefix:n}){if(!e)return null;let o=new Date().toISOString().slice(0,10),s=n!=="start"&&!["done","history"].includes(a)&&e<o;return(0,d.createElement)("span",{className:"wb-chip wb-chip-date","data-overdue":s||void 0},(0,d.createElement)(Ve),(0,d.createElement)("span",null,e))}function oa({kind:e}){let a={width:14,height:14,viewBox:"0 0 16 16",fill:"none",stroke:"currentColor",strokeWidth:1.4,strokeLinecap:"round",strokeLinejoin:"round","aria-hidden":!0};return e==="board"?(0,d.createElement)("svg",a,(0,d.createElement)("rect",{x:2,y:2.5,width:3.2,height:11,rx:.8}),(0,d.createElement)("rect",{x:6.4,y:2.5,width:3.2,height:8,rx:.8}),(0,d.createElement)("rect",{x:10.8,y:2.5,width:3.2,height:9.5,rx:.8})):e==="list"?(0,d.createElement)("svg",a,(0,d.createElement)("path",{d:"M5.5 4h8.5M5.5 8h8.5M5.5 12h8.5"}),(0,d.createElement)("circle",{cx:2.8,cy:4,r:.7,fill:"currentColor",stroke:"none"}),(0,d.createElement)("circle",{cx:2.8,cy:8,r:.7,fill:"currentColor",stroke:"none"}),(0,d.createElement)("circle",{cx:2.8,cy:12,r:.7,fill:"currentColor",stroke:"none"})):e==="table"?(0,d.createElement)("svg",a,(0,d.createElement)("rect",{x:2,y:2.5,width:12,height:11,rx:1.5}),(0,d.createElement)("path",{d:"M2 6.2h12M6.2 6.2v7.3"})):e==="swimlane"?(0,d.createElement)("svg",a,(0,d.createElement)("rect",{x:2,y:2.5,width:12,height:4.5,rx:1}),(0,d.createElement)("rect",{x:2,y:9,width:12,height:4.5,rx:1}),(0,d.createElement)("path",{d:"M6 2.5v4.5M10 2.5v4.5M6 9v4.5M10 9v4.5"})):(0,d.createElement)("svg",a,(0,d.createElement)("path",{d:"M2.5 4.5h6M5.5 8h8M3.5 11.5h5"}))}var ra={board:"Board",list:"List",table:"Table",swimlane:"Swimlane",gantt:"Timeline"},ia={todo:"To do",doing:"In progress",attention:"Needs attention",review:"Awaiting review",done:"Done",history:"History"};var y=re(ie(),1);var ot=`.wb-shell,
.wb-shell * {
  box-sizing: border-box;
}

.wb-shell {
  position: fixed;
  inset: 0 0 0 var(--wb-left, 0px);
  z-index: 38;
  display: flex;
  background: var(--bt-main);
  color: var(--bt-ink);
  font: 14px/1.55 var(--bt-font, system-ui, sans-serif);
  min-width: 0;
  container: wb-shell / inline-size;
}

/* At phone widths the board replaces the sidebar until the user closes it. */
@media (max-width: 560px) {
  .wb-shell:not([data-embedded]) {
    left: 0;
  }
}

.wb-shell[data-embedded] {
  position: relative;
  inset: auto;
  z-index: auto;
  flex: 1;
  min-height: 0;
}

.wb-main {
  overflow: auto;
  flex: 1;
  padding: 18px 22px 28px;
  min-width: 0;
  /* Toolbar and lists respond to the board's own width, which narrows beside the drawer. */
  container: wb-board / inline-size;
}

.wb-shell :is(button, input, select, textarea) {
  font: inherit;
  color: inherit;
}

.wb-shell button,
.wb-shell select {
  cursor: pointer;
}

.wb-shell button:disabled {
  opacity: 0.5;
  cursor: default;
}

.wb-shell :focus-visible {
  outline: 2px solid var(--bt-accent);
  outline-offset: 2px;
}

/* Base controls inside work board */
.wb-btn,
.wb-shell .wb-editor :is(button, input, select, textarea),
.wb-shell .wb-config :is(button, input, select, textarea),
.wb-shell .wb-planning-fields :is(button, input, select, textarea),
.wb-shell .wb-discussion :is(button, input, select, textarea),
.wb-shell .wb-run-panel :is(button, input, select, textarea),
.wb-shell .wb-artifact-panel :is(button, input, select, textarea),
.wb-shell .wb-detail-anchor :is(button, input, select, textarea),
.wb-shell .wb-popover :is(button, input, select, textarea) {
  border: 1px solid var(--bt-line-2);
  border-radius: 8px;
  background-color: var(--bt-card);
  padding: 6px 11px;
  transition: background-color 0.14s ease, border-color 0.14s ease, color 0.14s ease, box-shadow 0.14s ease, transform 0.14s ease;
}

.wb-shell :is(input, select, textarea):focus {
  border-color: var(--bt-accent);
  box-shadow: 0 0 0 2px var(--bt-accent-soft);
  outline: none;
}

.wb-shell .wb-main select,
.wb-shell .wb-detail select {
  appearance: none;
  padding-right: 26px;
  background-image: var(--bt-select-arrow);
  background-repeat: no-repeat;
  background-position: right 8px center;
}

.wb-btn {
  display: inline-flex;
  align-items: center;
  justify-content: center;
  gap: 6px;
  min-height: 32px;
  font-size: 13px;
  font-weight: 500;
  line-height: 18px;
  white-space: nowrap;
}

.wb-btn:hover:not(:disabled) {
  background: var(--bt-hover);
  border-color: var(--bt-line-2);
}

.wb-btn-soft {
  border-color: var(--bt-line);
  background: var(--bt-bubble);
  color: var(--bt-ink);
}

.wb-btn-soft:hover:not(:disabled) {
  background: var(--bt-hover);
}

.wb-btn-danger {
  color: var(--bt-danger);
  border-color: color-mix(in srgb, var(--bt-danger) 35%, transparent);
  background: var(--bt-danger-soft);
}

.wb-btn-danger:hover:not(:disabled) {
  border-color: var(--bt-danger);
  background: color-mix(in srgb, var(--bt-danger) 22%, transparent);
}

.wb-shell .wb-primary {
  display: inline-flex;
  align-items: center;
  justify-content: center;
  gap: 6px;
  min-height: 32px;
  padding: 6px 14px;
  border-radius: 8px;
  border: 1px solid var(--bt-accent);
  background: var(--bt-accent);
  color: var(--bt-accent-ink);
  font-size: 13px;
  font-weight: 550;
  line-height: 18px;
  white-space: nowrap;
}

.wb-shell .wb-primary:hover:not(:disabled) {
  filter: brightness(1.06);
}

.wb-icon-close {
  display: inline-flex;
  align-items: center;
  justify-content: center;
  width: 32px;
  height: 32px;
  padding: 0;
  border-radius: 999px;
  border: 1px solid transparent;
  background: var(--bt-hover);
  color: var(--bt-ink-2);
}

.wb-icon-close:hover:not(:disabled) {
  background: var(--bt-active);
  color: var(--bt-ink);
}

/* Header & segmented navigation */
.wb-head {
  display: flex;
  align-items: center;
  justify-content: space-between;
  gap: 12px;
  flex-wrap: wrap;
  margin-bottom: 12px;
}

.wb-head-left,
.wb-head-right {
  display: flex;
  align-items: center;
  gap: 12px;
  flex-wrap: wrap;
}

.wb-head h1 {
  font-size: 20px;
  line-height: 26px;
  font-weight: 650;
  letter-spacing: -0.02em;
  margin: 0;
}

.wb-tabs {
  display: inline-flex;
  align-items: center;
  gap: 2px;
  padding: 3px;
  border-radius: 999px;
  background: var(--bt-bubble);
  border: 1px solid var(--bt-line);
}

.wb-tabs button {
  display: inline-flex;
  align-items: center;
  gap: 6px;
  border: 0;
  border-radius: 999px;
  background: transparent;
  padding: 4px 11px;
  font-size: 13px;
  line-height: 20px;
  font-weight: 500;
  color: var(--bt-ink-2);
  white-space: nowrap;
  transition: background-color 0.14s ease, color 0.14s ease, box-shadow 0.14s ease;
}

.wb-tabs button:hover:not([aria-pressed='true']) {
  color: var(--bt-ink);
}

.wb-tabs button[aria-pressed='true'] {
  background: var(--bt-nav-thumb-bg);
  color: var(--bt-ink);
  box-shadow: var(--bt-nav-thumb-shadow);
}

.wb-tab-badge {
  display: inline-flex;
  align-items: center;
  justify-content: center;
  min-width: 18px;
  height: 18px;
  padding: 0 5px;
  border-radius: 999px;
  background: var(--bt-tag-bg);
  color: var(--bt-ink-2);
  font-size: 11px;
  line-height: 1;
  font-variant-numeric: tabular-nums;
}

.wb-tabs button[aria-pressed='true'] .wb-tab-badge {
  background: var(--bt-accent-soft);
  color: var(--bt-accent);
  font-weight: 600;
}

/* Unified toolbar */
.wb-toolbar {
  display: flex;
  align-items: center;
  justify-content: space-between;
  gap: 10px;
  flex-wrap: wrap;
  margin-bottom: 12px;
}

.wb-toolbar-left,
.wb-toolbar-right {
  display: flex;
  align-items: center;
  gap: 8px;
  flex-wrap: wrap;
}






.wb-pill-select {
  height: 32px;
  max-width: 165px;
  padding: 0 26px 0 11px;
  border: 1px solid var(--bt-line);
  border-radius: 999px;
  background-color: var(--bt-card);
  font-size: 12.5px;
  color: var(--bt-ink-2);
}

.wb-pill-select[data-active='true'] {
  border-color: color-mix(in srgb, var(--bt-accent) 45%, transparent);
  background-color: var(--bt-accent-soft);
  color: var(--bt-ink);
  font-weight: 500;
}

/* Segmented layout switch */
.wb-seg {
  display: inline-flex;
  align-items: center;
  max-width: 100%;
  overflow-x: auto;
  gap: 2px;
  padding: 2px;
  border-radius: 9px;
  background: var(--bt-bubble);
  border: 1px solid var(--bt-line);
}

.wb-seg button {
  display: inline-flex;
  align-items: center;
  gap: 5px;
  height: 28px;
  padding: 0 9px;
  border: 0;
  border-radius: 7px;
  background: transparent;
  color: var(--bt-ink-2);
  font-size: 12px;
  font-weight: 500;
  white-space: nowrap;
}

.wb-seg button:hover:not([aria-pressed='true']) {
  color: var(--bt-ink);
}

.wb-seg button[aria-pressed='true'] {
  background: var(--bt-nav-thumb-bg);
  color: var(--bt-ink);
  box-shadow: var(--bt-nav-thumb-shadow);
}

.wb-tool-btn {
  display: inline-flex;
  align-items: center;
  gap: 5px;
  height: 32px;
  padding: 0 10px;
  border: 1px solid var(--bt-line);
  border-radius: 8px;
  background: var(--bt-card);
  color: var(--bt-ink-2);
  font-size: 12.5px;
  font-weight: 500;
  white-space: nowrap;
}

.wb-tool-btn:hover:not(:disabled) {
  background: var(--bt-hover);
  color: var(--bt-ink);
}

.wb-tool-btn[aria-expanded='true'],
.wb-tool-btn[data-active='true'] {
  border-color: color-mix(in srgb, var(--bt-accent) 45%, transparent);
  background: var(--bt-accent-soft);
  color: var(--bt-ink);
}

.wb-count-dot {
  display: inline-flex;
  align-items: center;
  justify-content: center;
  min-width: 17px;
  height: 17px;
  padding: 0 5px;
  border-radius: 999px;
  background: var(--bt-accent);
  color: var(--bt-accent-ink);
  font-size: 11px;
  font-weight: 600;
}

/* Popover panels for filters & board management */
.wb-management {
  display: contents;
}

.wb-popover {
  width: 100%;
  margin: 0 0 14px;
  padding: 14px 16px;
  border: 1px solid var(--bt-line-2);
  border-radius: 12px;
  background: var(--bt-card);
  box-shadow: var(--bt-glass-shadow);
  display: grid;
  gap: 12px;
}

.wb-popover-head {
  display: flex;
  flex-wrap: wrap;
  align-items: center;
  justify-content: space-between;
  gap: 8px;
}

.wb-popover-head strong {
  font-size: 13px;
  font-weight: 600;
}

.wb-filter-grid {
  display: grid;
  grid-template-columns: repeat(auto-fill, minmax(170px, 1fr));
  gap: 10px;
}

.wb-filter-grid .wb-field {
  margin: 0;
  font-size: 12px;
  color: var(--bt-ink-2);
}




.wb-bulk-bar {
  display: flex;
  align-items: center;
  gap: 8px;
  flex-wrap: wrap;
  padding: 8px 12px;
  margin-bottom: 12px;
  border: 1px solid color-mix(in srgb, var(--bt-accent) 35%, transparent);
  border-radius: 10px;
  background: var(--bt-accent-soft);
}

.wb-tools {
  display: flex;
  align-items: center;
  gap: 8px;
  flex-wrap: wrap;
}

/* Phase semantic tones */
[data-phase='todo'] { --wb-tone: var(--bt-ink-2); }
[data-phase='doing'] { --wb-tone: var(--bt-accent); }
[data-phase='attention'] { --wb-tone: var(--bt-danger); }
[data-phase='review'] { --wb-tone: var(--bt-warn); }
[data-phase='done'] { --wb-tone: var(--bt-green); }
[data-phase='history'] { --wb-tone: var(--bt-ink-3); }

/* 5-column Kanban board & List layout */





/* Cards */
.wb-shell .wb-card {
  display: flex;
  text-align: left;
  width: 100%;
  flex-direction: column;
  gap: 7px;
  padding: 11px 12px;
  border-radius: 10px;
  border: 1px solid var(--bt-line);
  background: var(--bt-card);
  box-shadow: var(--bt-card-shadow);
  overflow-wrap: anywhere;
  content-visibility: auto;
  contain-intrinsic-size: auto 116px;
  transition: border-color 0.15s ease, box-shadow 0.15s ease, transform 0.15s ease;
}

.wb-shell .wb-card:hover {
  border-color: color-mix(in srgb, var(--bt-accent) 45%, var(--bt-line-2));
  box-shadow: 0 4px 14px rgba(0, 0, 0, 0.06);
  transform: translateY(-1px);
}


.wb-card-id {
  display: inline-flex;
  align-items: center;
  padding: 1px 6px;
  border-radius: 5px;
  background: var(--bt-bubble);
  color: var(--bt-ink-2);
  font-size: 11px;
  font-weight: 600;
  letter-spacing: 0.01em;
  font-variant-numeric: tabular-nums;
}

.wb-priority {
  display: inline-flex;
  align-items: center;
  gap: 4px;
  padding: 1px 7px;
  border-radius: 999px;
  font-size: 11px;
  font-weight: 600;
  line-height: 16px;
  background: var(--bt-tag-bg);
  color: var(--bt-ink-2);
}

.wb-priority-dot {
  width: 6px;
  height: 6px;
  border-radius: 50%;
  background: currentColor;
}

.wb-priority[data-priority='2'] {
  background: var(--bt-danger-soft);
  color: var(--bt-danger);
}

.wb-priority[data-priority='1'] {
  background: color-mix(in srgb, var(--bt-warn) 16%, transparent);
  color: var(--bt-warn);
}

.wb-priority[data-priority='3'] {
  background: var(--bt-tag-bg);
  color: var(--bt-ink-2);
}


.wb-hint {
  display: -webkit-box;
  -webkit-line-clamp: 2;
  -webkit-box-orient: vertical;
  overflow: hidden;
  font-size: 12px;
  line-height: 1.45;
  color: var(--bt-ink-2);
}

.wb-card-chips {
  display: flex;
  align-items: center;
  flex-wrap: wrap;
  gap: 5px;
}

.wb-chip {
  display: inline-flex;
  align-items: center;
  gap: 4px;
  max-width: 150px;
  padding: 1px 7px;
  border-radius: 999px;
  background: var(--bt-tag-bg);
  color: var(--bt-tag-ink);
  font-size: 11px;
  line-height: 16px;
  overflow: hidden;
  text-overflow: ellipsis;
  white-space: nowrap;
}

.wb-chip svg {
  width: 11px;
  height: 11px;
  flex: none;
}

.wb-chip-date[data-overdue] {
  background: var(--bt-danger-soft);
  color: var(--bt-danger);
  font-weight: 550;
}

.wb-card-foot {
  display: flex;
  align-items: center;
  justify-content: space-between;
  gap: 8px;
  width: 100%;
  padding-top: 4px;
  border-top: 1px solid var(--bt-line);
}

.wb-owner {
  display: inline-flex;
  align-items: center;
  gap: 6px;
  min-width: 0;
  font-size: 12px;
  color: var(--bt-ink-2);
}

.wb-owner[data-unassigned] {
  color: var(--bt-ink-3);
}

.wb-owner-name {
  overflow: hidden;
  text-overflow: ellipsis;
  white-space: nowrap;
}

.wb-avatar-empty {
  display: inline-block;
  flex: none;
  border-radius: 50%;
  border: 1.5px dashed var(--bt-ink-3);
}

.wb-avatar-you,
.wb-avatar-room {
  display: inline-flex;
  align-items: center;
  justify-content: center;
  flex: none;
  border-radius: 50%;
  background: var(--bt-accent-soft);
  color: var(--bt-accent);
  font-size: 10px;
  font-weight: 600;
}

.wb-avatar-room svg {
  width: 11px;
  height: 11px;
}

.wb-status-pill {
  display: inline-flex;
  align-items: center;
  gap: 5px;
  flex: none;
  max-width: 136px;
  padding: 2px 8px;
  border-radius: 999px;
  background: color-mix(in srgb, var(--wb-tone, var(--bt-ink-2)) 13%, transparent);
  color: var(--wb-tone, var(--bt-ink-2));
  font-size: 11px;
  font-weight: 550;
  line-height: 16px;
}

.wb-status-pill > span:last-child {
  overflow: hidden;
  text-overflow: ellipsis;
  white-space: nowrap;
}

.wb-status-dot {
  width: 6px;
  height: 6px;
  flex: none;
  border-radius: 50%;
  background: var(--wb-tone, var(--bt-ink-2));
}

/* List view */








/* Table view */
.wb-table-scroll {
  width: 100%;
  overflow: auto;
  border: 1px solid var(--bt-line);
  border-radius: 12px;
  background: var(--bt-card);
  box-shadow: var(--bt-card-shadow);
}

.wb-table-scroll table {
  width: 100%;
  border-collapse: collapse;
  text-align: left;
  font-size: 13px;
}

.wb-table-scroll thead th {
  position: sticky;
  top: 0;
  z-index: 1;
  background: var(--bt-bubble);
  color: var(--bt-ink-2);
  font-size: 12px;
  font-weight: 600;
  white-space: nowrap;
}

.wb-table-scroll :is(td, th) {
  padding: 9px 12px;
  border-bottom: 1px solid var(--bt-line);
  vertical-align: middle;
}

.wb-table-scroll tbody tr:hover td {
  background: var(--bt-hover);
}

.wb-table-group th {
  background: color-mix(in srgb, var(--bt-bubble) 72%, var(--bt-main));
  font-size: 12.5px;
  font-weight: 600;
  color: var(--bt-ink);
}

.wb-table-title {
  display: inline-flex;
  align-items: center;
  gap: 8px;
  padding: 0;
  border: 0;
  background: transparent;
  text-align: left;
  font-weight: 550;
  color: var(--bt-ink);
}

.wb-table-title:hover {
  color: var(--bt-accent);
}

/* Swimlane & Timeline (Gantt) */
.wb-swimlane {
  padding-bottom: 16px;
}

.wb-swimlane > h2 {
  display: flex;
  align-items: center;
  gap: 8px;
  font-size: 14px;
  font-weight: 600;
  margin: 0 0 8px;
}

.wb-timeline {
  display: grid;
  gap: 8px;
  overflow-x: auto;
  padding: 12px;
  border: 1px solid var(--bt-line);
  border-radius: 12px;
  background: var(--bt-card);
}

.wb-timeline-range {
  display: inline-flex;
  align-items: center;
  gap: 6px;
  font-size: 12px;
  color: var(--bt-ink-2);
  margin-bottom: 4px;
}

.wb-timeline-row {
  display: grid;
  grid-template-columns: minmax(170px, 280px) minmax(200px, 1fr);
  gap: 12px;
  align-items: center;
  padding: 4px 0;
  border-top: 1px solid var(--bt-line);
}

.wb-timeline-track {
  position: relative;
  height: 30px;
  border-radius: 8px;
  background: var(--bt-bubble);
  overflow: hidden;
}

.wb-shell .wb-timeline-track button {
  position: absolute;
  inset-block: 3px;
  min-width: 18px;
  padding: 0 8px;
  border: 0;
  border-radius: 6px;
  overflow: hidden;
  background: var(--wb-tone, var(--bt-accent));
  color: var(--bt-accent-ink);
  font-size: 11px;
  font-weight: 600;
  white-space: nowrap;
  text-overflow: ellipsis;
}

.wb-unscheduled-grid {
  display: grid;
  grid-template-columns: repeat(auto-fill, minmax(220px, 1fr));
  gap: 8px;
}

/* Right detail drawer */













/* Property grid */





/* Section content cards */
.wb-section-card {
  display: flex;
  flex-direction: column;
  gap: 8px;
  padding: 12px 14px;
  border: 1px solid var(--bt-line);
  border-radius: 10px;
  background: var(--bt-card);
}

.wb-section-head {
  display: flex;
  align-items: center;
  justify-content: space-between;
  gap: 8px;
}

/* Matches .wb-thread surface/typography tokens for cross-tab consistency */
.wb-criteria-body,
.wb-thread {
  background: var(--bt-bubble);
  border-radius: 6px;
}

.wb-criteria-body {
  padding: 10px 12px;
  color: var(--bt-ink);
  font: inherit;
  white-space: pre-wrap;
  overflow-wrap: anywhere;
}

.wb-mono-block,
.wb-detail pre {
  margin: 0;
  padding: 10px 12px;
  border-radius: 8px;
  background: var(--bt-bubble);
  font: inherit;
  white-space: pre-wrap;
  overflow-wrap: anywhere;
}

.wb-callout {
  padding: 9px 12px;
  border-radius: 8px;
  border-inline-start: 3px solid var(--bt-warn);
  background: color-mix(in srgb, var(--bt-warn) 12%, transparent);
  font-size: 13px;
  color: var(--bt-ink);
}

.wb-callout[data-tone='info'] {
  border-inline-start-color: var(--bt-accent);
  background: var(--bt-accent-soft);
}

.wb-progress-track {
  height: 6px;
  border-radius: 999px;
  background: var(--bt-bubble);
  overflow: hidden;
}

.wb-progress-fill {
  height: 100%;
  border-radius: 999px;
  background: var(--bt-green);
}




/* Editor form inside drawer */
.wb-editor {
  display: flex;
  flex-direction: column;
  gap: 12px;
  min-height: 100%;
}

.wb-editor > footer {
  position: sticky;
  bottom: 0;
  display: flex;
  align-items: center;
  justify-content: flex-end;
  gap: 8px;
  padding: 12px 0 max(12px, env(safe-area-inset-bottom));
  margin-top: auto;
  border-top: 1px solid var(--bt-line);
  background: var(--bt-card);
}

.wb-field {
  display: grid;
  grid-template-columns: minmax(0, 1fr);
  min-width: 0;
  gap: 5px;
  margin: 10px 0;
  font-size: 13px;
  font-weight: 500;
}

.wb-field > :is(input, select, textarea) {
  min-width: 0;
  max-width: 100%;
  color: var(--bt-ink);
}

.wb-field textarea,
.wb-comment-composer textarea {
  min-height: 86px;
}

.wb-error {
  position: absolute;
  z-index: 40;
  overflow-wrap: anywhere;
  bottom: 12px;
  left: 18px;
  right: 18px;
  display: flex;
  align-items: center;
  justify-content: space-between;
  gap: 10px;
  color: var(--bt-danger);
  background: var(--bt-card);
  border: 1px solid color-mix(in srgb, var(--bt-danger) 35%, transparent);
  border-radius: 10px;
  padding: 9px 14px;
  box-shadow: var(--bt-glass-shadow);
}

.wb-empty-state {
  display: flex;
  flex-wrap: wrap;
  align-items: center;
  justify-content: center;
  gap: 10px;
  margin-bottom: 12px;
  padding: 12px;
  border: 1px dashed var(--bt-line-2);
  border-radius: 12px;
  color: var(--bt-ink-2);
  text-align: center;
}

.wb-empty-state .wb-btn {
  color: var(--bt-ink);
}

.wb-empty-state + .wb-lanes .wb-lane-empty {
  display: none;
}

.wb-detail details {
  margin: 4px 0;
}

.wb-activity-item {
  display: grid;
  gap: 6px;
  padding: 8px 0 8px 12px;
  border-inline-start: 2px solid var(--bt-line-2);
}

/* Discussion, Runs & Artifacts */
.wb-discussion {
  min-width: 0;
}

.wb-discussion-error {
  color: var(--bt-danger);
}

.wb-discussion-empty {
  color: var(--bt-ink-2);
}

.wb-thread {
  margin-bottom: 12px;
  border: 1px solid var(--bt-line);
}

.wb-comment {
  display: grid;
  gap: 8px;
  padding: 10px 12px;
  min-width: 0;
  scroll-margin: 16px;
}

.wb-comment[data-linked] {
  border-radius: 6px;
  box-shadow: inset 3px 0 var(--bt-accent);
}

.wb-comment-head,
.wb-comment-tools,
.wb-comment-target,
.wb-comment-run {
  display: flex;
  align-items: center;
  gap: 8px;
  flex-wrap: wrap;
}

.wb-comment-head time,
.wb-comment-head small,
.wb-comment-quote,
.wb-comment-preview {
  font-size: 12px;
  color: var(--bt-ink-2);
}

.wb-comment-avatar {
  display: grid;
  place-items: center;
  width: 24px;
  height: 24px;
  flex: none;
  border-radius: 100%;
  background: var(--bt-card);
  color: var(--bt-ink);
  font-size: 12px;
}

.wb-comment-avatar[data-bot='true'] {
  color: var(--bt-accent);
}

.wb-comment-resolved {
  margin-inline-start: auto;
}

.wb-comment-body {
  min-width: 0;
  overflow-wrap: anywhere;
}

.wb-detail .wb-comment-body > div {
  font-size: inherit;
  line-height: inherit;
  color: inherit;
}

.wb-comment-quote {
  border-inline-start: 2px solid var(--bt-line-2);
  margin: 0;
  padding-inline-start: 8px;
}

.wb-replies {
  border-top: 1px solid var(--bt-line);
  margin-inline-start: 12px;
  padding-inline-start: 6px;
}

.wb-replies .wb-comment + .wb-comment {
  border-top: 1px solid var(--bt-line);
}

.wb-comment-run {
  justify-content: space-between;
}

.wb-comment-run > span {
  color: var(--bt-ink-2);
  font-size: 12px;
}

.wb-comment-runs {
  border-top: 1px solid var(--bt-line);
  padding-top: 5px;
  color: var(--bt-ink-2);
}

.wb-discussion button {
  max-width: 100%;
}

.wb-comment-tools [aria-pressed='true'] {
  color: var(--bt-accent);
  border-color: var(--bt-accent);
}

.wb-comment-composer {
  display: grid;
  gap: 8px;
  margin-top: 12px;
  padding: 10px 12px;
  border: 1px solid var(--bt-line);
  border-radius: 10px;
  background: var(--bt-card);
}

.wb-comment-composer textarea {
  width: 100%;
  resize: vertical;
  max-height: 240px;
}

.wb-comment-composer input[type='checkbox'] {
  accent-color: var(--bt-accent);
}

.wb-comment-composer label {
  color: var(--bt-ink-2);
}

.wb-comment-composer .wb-primary {
  margin-inline-start: auto;
}

.wb-comment-target {
  justify-content: space-between;
}

.wb-comment-address {
  display: grid;
  gap: 6px;
  min-width: 0;
}

.wb-comment-address button.wb-mention-trigger {
  display: inline-flex;
  align-items: center;
  justify-self: start;
  gap: 4px;
}

.wb-mention-trigger[aria-expanded='true'] svg {
  rotate: 180deg;
}

.wb-mention-options {
  display: grid;
  max-height: 186px;
  overflow-y: auto;
  overscroll-behavior: contain;
  padding: 4px;
  border: 1px solid var(--bt-line-2);
  border-radius: 9px;
  background: var(--bt-card);
}

.wb-mention-options button[role='option'] {
  display: flex;
  align-items: center;
  gap: 8px;
  min-width: 0;
  min-height: 36px;
  padding: 5px 7px;
  border: 0;
  border-radius: 6px;
  background: transparent;
  text-align: start;
}

.wb-mention-options button[role='option']:hover,
.wb-mention-options button[aria-selected='true'] {
  background: var(--bt-accent-soft);
  color: var(--bt-accent);
}

.wb-mention-name {
  min-width: 0;
  overflow: hidden;
  text-overflow: ellipsis;
  white-space: nowrap;
}

.wb-config,
.wb-planning-detail details,
.wb-artifact {
  padding: 12px;
  border: 1px solid var(--bt-line);
  border-radius: 10px;
  background: color-mix(in srgb, var(--bt-bubble) 65%, var(--bt-card));
}

.wb-config,
.wb-planning-fields {
  display: grid;
  gap: 10px;
}

.wb-planning-fields .wb-field {
  margin: 0;
}

.wb-planning-detail {
  display: flex;
  flex-direction: column;
  gap: 12px;
}

.wb-relation .wb-picks,
.wb-related {
  display: flex;
  gap: 6px;
  flex-wrap: wrap;
}

.wb-related h3 {
  width: 100%;
  margin-bottom: 2px;
}

.wb-picks button {
  max-width: 100%;
  overflow-wrap: anywhere;
  text-align: left;
}

.wb-select-card {
  display: flex;
  align-items: flex-start;
  gap: 6px;
}

.wb-select-card > input {
  margin-top: 14px;
  flex-shrink: 0;
  accent-color: var(--bt-accent);
}

.wb-subtext {
  color: var(--bt-ink-2);
  overflow-wrap: anywhere;
}

.wb-artifact-panel,
.wb-run-panel {
  display: grid;
  gap: 10px;
}

.wb-artifact-panel img {
  display: block;
  max-width: 100%;
  max-height: 320px;
  object-fit: contain;
  border-radius: 8px;
}

.wb-run-event,
.wb-bulk-result {
  padding: 10px 12px;
  border: 1px solid var(--bt-line);
  border-radius: 10px;
  background: var(--bt-card);
}

.wb-run-event > small {
  margin-inline-start: 8px;
  color: var(--bt-ink-2);
}

.wb-artifact .wb-tools {
  margin-block: 7px 0;
}

.wb-annotation {
  border-inline-start: 2px solid var(--bt-accent);
  padding-inline-start: 9px;
  margin: 5px 0;
}

/* ------------------------------------------------------------------ */
/* Issue-board layout: toolbar, status lists, cards and the side drawer */
/* ------------------------------------------------------------------ */

.wb-visually-hidden {
  position: absolute;
  width: 1px;
  height: 1px;
  overflow: hidden;
  clip: rect(0 0 0 0);
  white-space: nowrap;
}

.wb-main[data-fill] {
  display: flex;
  flex-direction: column;
}

.wb-main[data-fill] > * {
  flex: none;
}

.wb-toolbar {
  flex-wrap: wrap;
  justify-content: flex-start;
}

.wb-toolbar-right {
  flex-wrap: wrap;
  margin-left: auto;
}

.wb-tool-icon {
  width: 32px;
  justify-content: center;
  padding: 0;
}

.wb-tool-btn svg {
  flex: none;
}

/* Saved view switcher */
.wb-switcher {
  position: relative;
  flex: none;
}

.wb-switch-btn {
  display: inline-flex;
  align-items: center;
  gap: 7px;
  height: 34px;
  max-width: 220px;
  padding: 0 10px;
  border: 1px solid var(--bt-line-2);
  border-radius: 8px;
  background: var(--bt-card);
  color: var(--bt-ink);
  font-size: 13px;
  font-weight: 550;
  white-space: nowrap;
}

.wb-switch-btn:hover {
  background: var(--bt-hover);
}

.wb-switch-icon {
  display: inline-flex;
  color: var(--bt-ink-2);
}

.wb-switch-name {
  overflow: hidden;
  text-overflow: ellipsis;
}

.wb-switch-btn svg:last-child {
  width: 13px;
  height: 13px;
  color: var(--bt-ink-3);
}

.wb-dropdown,
.wb-menu,
.wb-filter-menu {
  position: absolute;
  z-index: 30;
  min-width: 220px;
  max-width: min(340px, 90vw);
  max-height: min(420px, 70vh);
  overflow-y: auto;
  padding: 6px;
  border: 1px solid var(--bt-line-2);
  border-radius: 10px;
  background: var(--bt-card);
  box-shadow: var(--bt-glass-shadow, 0 12px 32px rgba(0, 0, 0, 0.16));
}

.wb-dropdown {
  top: calc(100% + 6px);
  left: 0;
}

.wb-dropdown-head,
.wb-filter-menu-head {
  display: flex;
  align-items: center;
  gap: 6px;
  padding: 6px 8px 4px;
  color: var(--bt-ink-3);
  font-size: 11.5px;
  font-weight: 600;
}

.wb-dropdown hr,
.wb-menu hr {
  margin: 5px 2px;
  border: 0;
  border-top: 1px solid var(--bt-line);
}

.wb-dropdown-item,
.wb-menu button,
.wb-filter-option {
  display: flex;
  overflow-wrap: anywhere;
  align-items: center;
  justify-content: space-between;
  gap: 10px;
  width: 100%;
  min-height: 32px;
  padding: 5px 9px;
  border: 0;
  border-radius: 7px;
  background: transparent;
  color: var(--bt-ink);
  font-size: 13px;
  text-align: left;
}

.wb-dropdown-item:hover:not(:disabled),
.wb-menu button:hover,
.wb-filter-option[aria-selected='true'] {
  background: var(--bt-hover);
}

.wb-dropdown-item[aria-checked='true'] {
  color: var(--bt-accent);
  font-weight: 600;
}

.wb-dropdown-item small,
.wb-filter-option small {
  color: var(--bt-ink-3);
  font-size: 11px;
  font-weight: 500;
}

.wb-menu .wb-menu-danger {
  color: var(--bt-danger);
}

/* Filtered search bar */
.wb-filterbar {
  position: relative;
  display: flex;
  align-items: center;
  flex-wrap: wrap;
  gap: 5px;
  flex: 1 1 180px;
  min-width: min(170px, 100%);
  min-height: 34px;
  padding: 3px 6px 3px 30px;
  border: 1px solid var(--bt-line-2);
  border-radius: 9px;
  background: var(--bt-card);
  transition: border-color 0.14s ease, box-shadow 0.14s ease;
}

.wb-filterbar:focus-within {
  border-color: var(--bt-accent);
  box-shadow: 0 0 0 2px var(--bt-accent-soft);
}

.wb-filter-icon {
  position: absolute;
  left: 9px;
  top: 50%;
  display: inline-flex;
  color: var(--bt-ink-3);
  transform: translateY(-50%);
  pointer-events: none;
}

.wb-filter-icon svg {
  width: 15px;
  height: 15px;
}

.wb-shell .wb-filter-input {
  flex: 1 1 120px;
  min-width: 90px;
  height: 26px;
  padding: 0 4px;
  border: 0;
  background: transparent;
  font-size: 13px;
  box-shadow: none;
}

.wb-shell .wb-filter-input:focus {
  box-shadow: none;
}

.wb-filter-input::-webkit-search-cancel-button {
  display: none;
}

.wb-token {
  display: inline-flex;
  align-items: stretch;
  max-width: 100%;
  height: 24px;
  border-radius: 6px;
  overflow: hidden;
  font-size: 12px;
  line-height: 24px;
  white-space: nowrap;
}

.wb-token-key {
  padding: 0 7px;
  max-width: 50%;
  overflow: hidden;
  text-overflow: ellipsis;
  background: color-mix(in srgb, var(--bt-ink-2) 16%, transparent);
  color: var(--bt-ink);
}

.wb-token-op {
  padding: 0 5px;
  background: color-mix(in srgb, var(--bt-ink-2) 10%, transparent);
  color: var(--bt-ink-2);
}

.wb-token-value {
  max-width: 160px;
  padding: 0 7px;
  overflow: hidden;
  text-overflow: ellipsis;
  background: var(--bt-accent-soft);
  color: var(--bt-ink);
}

.wb-token .wb-label {
  align-self: center;
  margin: 0 3px;
}

.wb-token[data-pending] .wb-token-op {
  border-radius: 0 6px 6px 0;
}

.wb-shell .wb-token-remove,
.wb-shell .wb-filter-clear {
  flex: none;
  outline-offset: -2px;
  display: inline-flex;
  align-items: center;
  justify-content: center;
  padding: 0 6px;
  border: 0;
  background: var(--bt-accent-soft);
  color: var(--bt-ink-2);
  font-size: 14px;
  line-height: 1;
}

.wb-shell .wb-token-remove:hover {
  color: var(--bt-ink);
  background: color-mix(in srgb, var(--bt-accent) 22%, transparent);
}

.wb-shell .wb-filter-clear {
  width: 24px;
  height: 24px;
  margin-left: auto;
  border-radius: 6px;
  background: transparent;
}

.wb-shell .wb-filter-clear:hover {
  background: var(--bt-hover);
}

.wb-filter-menu {
  top: calc(100% + 4px);
  left: 0;
  min-width: min(220px, 100%);
  max-width: min(340px, 100%);
  max-height: min(420px, 48dvh);
  overscroll-behavior: contain;
}

.wb-filter-none,
.wb-filter-date {
  margin: 0;
  padding: 8px 9px;
  color: var(--bt-ink-2);
  font-size: 12.5px;
}

.wb-shell .wb-filter-date input {
  width: 100%;
  min-width: 0;
  padding: 6px;
  background: var(--bt-card);
  border: 1px solid var(--bt-line-2);
  border-radius: 6px;
}

/* Labels: one stable hue per name, scoped labels show both parts */
.wb-label {
  --wb-label-bg: hsl(var(--wb-label-h, 210) 72% 92%);
  --wb-label-ink: hsl(var(--wb-label-h, 210) 62% 28%);
  --wb-label-edge: hsl(var(--wb-label-h, 210) 52% 46%);
  display: inline-flex;
  align-items: stretch;
  max-width: 100%;
  min-width: 0;
  border-radius: 999px;
  background: var(--wb-label-bg);
  color: var(--wb-label-ink);
  font-size: 11.5px;
  font-weight: 550;
  line-height: 18px;
  overflow: hidden;
  white-space: nowrap;
}

body[data-ds-dark-theme] .wb-label {
  --wb-label-bg: hsl(var(--wb-label-h, 210) 42% 24%);
  --wb-label-ink: hsl(var(--wb-label-h, 210) 82% 86%);
  --wb-label-edge: hsl(var(--wb-label-h, 210) 50% 52%);
}

.wb-label-value,
.wb-label-scope {
  padding: 0 7px;
  overflow: hidden;
  text-overflow: ellipsis;
}

.wb-label[data-scoped] {
  border: 1px solid var(--wb-label-edge);
  background: var(--bt-card);
}

.wb-label[data-scoped] .wb-label-scope {
  background: var(--wb-label-edge);
  color: #fff;
}

.wb-label[data-scoped] .wb-label-value {
  color: var(--wb-label-ink);
}

.wb-shell .wb-label-pick {
  display: inline-flex;
  align-items: stretch;
  min-width: 0;
  padding: 0;
  border: 0;
  background: transparent;
  color: inherit;
  font: inherit;
}

.wb-shell .wb-label-remove {
  padding: 0 6px 0 2px;
  border: 0;
  background: transparent;
  color: inherit;
  opacity: 0.7;
  font-size: 13px;
  line-height: 1;
}

.wb-shell .wb-label-remove:hover {
  opacity: 1;
}

.wb-label-row {
  display: flex;
  flex-wrap: wrap;
  gap: 5px;
}

.wb-shell .wb-label-choice {
  padding: 0;
  border: 0;
  background: transparent;
  border-radius: 999px;
}

.wb-label-suggest {
  max-height: 120px;
  overflow-y: auto;
}

/* Status lists */
.wb-lanes {
  display: flex;
  align-items: flex-start;
  gap: 10px;
  overflow-x: auto;
  padding-bottom: 8px;
  scroll-snap-type: x proximity;
}

.wb-lanes[data-layout='board'] {
  flex: 1 0 380px;
  min-height: 380px;
  align-items: stretch;
}

.wb-lane {
  display: flex;
  flex-direction: column;
  flex: 1 0 272px;
  min-width: 272px;
  max-width: 420px;
  min-height: 0;
  border: 1px solid var(--bt-line);
  border-top: 3px solid var(--wb-tone, var(--bt-ink-3));
  border-radius: 12px;
  background: color-mix(in srgb, var(--bt-sidebar) 76%, var(--bt-main));
  scroll-snap-align: start;
  transition: border-color 0.14s ease, background-color 0.14s ease, opacity 0.14s ease, box-shadow 0.14s ease;
}

body[data-ds-dark-theme] .wb-lane {
  background: color-mix(in srgb, var(--bt-card) 58%, var(--bt-main));
}

.wb-lane[data-collapsed] {
  flex: 0 0 44px;
  min-width: 44px;
  max-width: 44px;
}

.wb-lane[data-drop='allowed'] {
  border-style: dashed;
  border-color: color-mix(in srgb, var(--wb-tone, var(--bt-accent)) 60%, transparent);
  border-top-style: solid;
}

.wb-lane[data-over] {
  background: color-mix(in srgb, var(--wb-tone, var(--bt-accent)) 10%, var(--bt-main));
  box-shadow: inset 0 0 0 2px color-mix(in srgb, var(--wb-tone, var(--bt-accent)) 40%, transparent);
}

.wb-lane[data-drop='blocked'] {
  opacity: 0.55;
}

.wb-lane-head {
  display: flex;
  align-items: center;
  gap: 5px;
  min-height: 44px;
  padding: 7px 10px 5px 6px;
}

.wb-lane[data-collapsed] .wb-lane-head {
  flex-direction: column;
  align-items: center;
  gap: 8px;
  padding: 8px 0;
}

.wb-lane-head h2 {
  display: flex;
  align-items: center;
  gap: 7px;
  min-width: 0;
  margin: 0;
  font-size: 13px;
  line-height: 18px;
  font-weight: 650;
}

.wb-lane[data-collapsed] .wb-lane-head h2 {
  writing-mode: vertical-rl;
}

.wb-lane-name {
  overflow: hidden;
  text-overflow: ellipsis;
  white-space: nowrap;
}

.wb-lane-glyph {
  display: inline-flex;
  align-items: center;
  justify-content: center;
  color: var(--wb-tone, var(--bt-ink-2));
  font-size: 13px;
}

.wb-shell .wb-lane-toggle,
.wb-shell .wb-lane-add,
.wb-shell .wb-icon-btn {
  display: inline-flex;
  align-items: center;
  justify-content: center;
  flex: none;
  width: 28px;
  height: 28px;
  padding: 0;
  border: 0;
  border-radius: 7px;
  background: transparent;
  color: var(--bt-ink-2);
}

.wb-shell .wb-lane-toggle:hover,
.wb-shell .wb-lane-add:hover,
.wb-shell .wb-icon-btn:hover {
  background: var(--bt-hover);
  color: var(--bt-ink);
}

.wb-lane-toggle svg {
  transition: transform 0.14s ease;
}

.wb-lane-toggle[aria-expanded='true'] svg {
  transform: rotate(90deg);
}

.wb-lane-add svg {
  width: 15px;
  height: 15px;
}

.wb-lane-count {
  margin-left: auto;
  padding: 1px 7px;
  border-radius: 999px;
  background: var(--bt-tag-bg);
  color: var(--bt-ink-2);
  font-size: 11.5px;
  font-weight: 600;
  font-variant-numeric: tabular-nums;
}

.wb-lane[data-collapsed] .wb-lane-count {
  margin: 0;
}

.wb-lane-cards {
  display: flex;
  flex-direction: column;
  gap: 8px;
  flex: 1;
  min-height: 0;
  padding: 2px 8px 10px;
  overflow-y: auto;
  overscroll-behavior: contain;
}

.wb-lanes[data-layout='list'] .wb-lane-cards {
  overflow: visible;
}

.wb-lane-empty {
  margin: 6px 4px;
  padding: 14px 8px;
  border: 1px dashed var(--bt-line-2);
  border-radius: 8px;
  color: var(--bt-ink-2);
  font-size: 12px;
  text-align: center;
}

.wb-lane-sentinel {
  display: flex;
  justify-content: center;
  padding: 4px 0;
}

.wb-quick-create {
  display: grid;
  grid-template-columns: minmax(0, 1fr);
  gap: 8px;
  padding: 10px;
  border: 1px solid var(--bt-accent);
  border-radius: 8px;
  background: var(--bt-card);
  box-shadow: 0 0 0 2px var(--bt-accent-soft);
}

.wb-shell .wb-quick-create input {
  width: 100%;
  height: 32px;
  padding: 5px 9px;
  border: 1px solid var(--bt-line-2);
  border-radius: 7px;
  background: var(--bt-card);
}

.wb-quick-actions {
  display: flex;
  flex-wrap: wrap;
  gap: 8px;
}

/* Cards */
.wb-card-slot {
  display: block;
}

.wb-shell .wb-card {
  display: flex;
  flex-direction: column;
  align-items: stretch;
  gap: 8px;
  width: 100%;
  padding: 11px 13px 10px;
  border: 1px solid var(--bt-line);
  border-radius: 10px;
  background: var(--bt-card);
  box-shadow: var(--bt-card-shadow);
  text-align: left;
  overflow-wrap: anywhere;
  content-visibility: auto;
  contain-intrinsic-size: auto 104px;
  transition: border-color 0.15s ease, box-shadow 0.15s ease, background-color 0.15s ease;
}

.wb-shell .wb-card:hover {
  border-color: color-mix(in srgb, var(--bt-accent) 42%, var(--bt-line-2));
  box-shadow: 0 4px 14px -4px rgba(16, 25, 35, 0.1);
  transform: none;
}

body[data-ds-dark-theme] .wb-shell .wb-card:hover {
  box-shadow: 0 6px 18px -6px rgba(0, 7, 18, 0.45);
}

.wb-shell .wb-card[data-selected] {
  border-color: var(--bt-accent);
  background: color-mix(in srgb, var(--bt-accent) 7%, var(--bt-card));
  box-shadow: 0 0 0 1px var(--bt-accent);
}

.wb-shell .wb-card[draggable='true'] {
  cursor: grab;
}

.wb-card-title {
  display: -webkit-box;
  -webkit-line-clamp: 3;
  -webkit-box-orient: vertical;
  overflow: hidden;
  color: var(--bt-ink);
  font-size: 13.5px;
  line-height: 1.42;
  font-weight: 600;
}

.wb-card-labels {
  display: flex;
  align-items: center;
  flex-wrap: wrap;
  gap: 4px;
}

.wb-card-labels .wb-label {
  cursor: pointer;
}

.wb-card-labels .wb-label:hover {
  filter: brightness(0.96);
}

.wb-card-foot {
  display: flex;
  align-items: center;
  justify-content: space-between;
  gap: 8px;
  width: 100%;
  min-width: 0;
}

.wb-card-meta {
  display: flex;
  align-items: center;
  flex-wrap: wrap;
  gap: 4px 9px;
  min-width: 0;
  color: var(--bt-ink-2);
  font-size: 11.5px;
}

.wb-card-foot .wb-card-id {
  padding: 0;
  background: transparent;
  color: inherit;
}

.wb-card-count {
  display: inline-flex;
  align-items: center;
  gap: 3px;
  font-variant-numeric: tabular-nums;
}

.wb-card-foot .wb-owner {
  flex: 0 1 auto;
  max-width: 50%;
  justify-content: flex-end;
}

.wb-card-labels .wb-status-pill {
  max-width: 150px;
}

/* List layout: one row per card */
.wb-lanes[data-layout='list'] {
  flex-direction: column;
  align-items: stretch;
  overflow: visible;
}

.wb-lanes[data-layout='list'] .wb-lane {
  flex: none;
  max-width: none;
  min-width: 0;
}

.wb-lanes[data-layout='list'] .wb-card {
  display: grid;
  grid-template-columns: minmax(180px, 1fr) auto auto;
  grid-template-areas:
    'title labels foot'
    'hint labels foot';
  align-items: center;
  column-gap: 14px;
  row-gap: 2px;
}

.wb-lanes[data-layout='list'] .wb-card-title {
  grid-area: title;
  -webkit-line-clamp: 1;
}

.wb-lanes[data-layout='list'] .wb-hint {
  grid-area: hint;
  -webkit-line-clamp: 1;
}

.wb-lanes[data-layout='list'] .wb-card-labels {
  grid-area: labels;
  justify-content: flex-end;
  max-width: 320px;
}

.wb-lanes[data-layout='list'] .wb-card-foot {
  grid-area: foot;
  width: auto;
}

/* Loading skeleton */
.wb-loading {
  display: flex;
  gap: 10px;
  overflow: hidden;
}

.wb-skeleton-lane {
  display: grid;
  align-content: start;
  gap: 8px;
  flex: 1 0 240px;
  padding: 44px 8px 8px;
  border: 1px solid var(--bt-line);
  border-radius: 10px;
  background: color-mix(in srgb, var(--bt-bubble) 62%, var(--bt-main));
}

.wb-skeleton-lane span {
  height: 76px;
  border-radius: 8px;
  background: linear-gradient(90deg, var(--bt-card), var(--bt-hover), var(--bt-card));
  background-size: 200% 100%;
  animation: wb-shimmer 1.4s ease-in-out infinite;
}

@keyframes wb-shimmer {
  from { background-position: 100% 0; }
  to { background-position: -100% 0; }
}

@media (prefers-reduced-motion: reduce) {
  .wb-skeleton-lane span {
    animation: none;
  }
}

.wb-toast {
  position: absolute;
  left: 50%;
  bottom: 22px;
  z-index: 40;
  padding: 8px 14px;
  border-radius: 999px;
  background: var(--bt-ink);
  color: var(--bt-main);
  font-size: 12.5px;
  transform: translateX(-50%);
  box-shadow: 0 8px 24px rgba(0, 0, 0, 0.18);
}

/* View options */
.wb-popover {
  position: relative;
}

.wb-switch-list {
  display: grid;
  gap: 4px;
}

.wb-switch-row {
  display: flex;
  align-items: center;
  justify-content: space-between;
  gap: 12px;
  padding: 6px 2px;
  font-size: 13px;
}

.wb-switch-row input[type='checkbox'] {
  appearance: none;
  position: relative;
  width: 34px;
  height: 20px;
  margin: 0;
  border-radius: 999px;
  background: var(--bt-line-2);
  transition: background-color 0.14s ease;
}

.wb-switch-row input[type='checkbox']::after {
  content: '';
  position: absolute;
  top: 2px;
  left: 2px;
  width: 16px;
  height: 16px;
  border-radius: 50%;
  background: #fff;
  box-shadow: 0 1px 3px rgba(0, 0, 0, 0.25);
  transition: transform 0.14s ease;
}

.wb-switch-row input[type='checkbox']:checked {
  background: var(--bt-accent);
}

.wb-switch-row input[type='checkbox']:checked::after {
  transform: translateX(14px);
}

.wb-config-group h4 {
  margin: 0 0 6px;
  color: var(--bt-ink-2);
  font-size: 12px;
  font-weight: 600;
}

/* Side drawer: the board stays visible and usable beside it */
/* Like an issue board, the open drawer narrows the board instead of covering it: every list
   stays reachable by scrolling sideways. A wide drawer or a narrow window covers the board. */
.wb-shell {
  --wb-drawer-w: clamp(440px, 46%, 720px);
}

.wb-shell[data-drawer]:not([data-wide-drawer]) .wb-main {
  margin-right: var(--wb-drawer-w);
}

.wb-detail {
  position: absolute;
  top: 0;
  right: 0;
  bottom: 0;
  z-index: 20;
  display: flex;
  flex-direction: column;
  width: var(--wb-drawer-w);
  max-width: 100%;
  background: var(--bt-card);
  border-left: 1px solid var(--bt-line);
  box-shadow: -10px 0 32px rgba(0, 0, 0, 0.12);
  overflow: hidden;
  overflow-wrap: anywhere;
  outline: none;
  animation: wb-drawer-in 0.16s ease-out;
}

.wb-detail[data-wide] {
  width: min(1180px, 100%);
}

/* Fade only: the drawer's box stays put, so its edges never pass the window while it opens. */
@keyframes wb-drawer-in {
  from { opacity: 0.5; }
  to { opacity: 1; }
}

@media (prefers-reduced-motion: reduce) {
  .wb-detail {
    animation: none;
  }
}

.wb-detail > header {
  display: flex;
  align-items: center;
  justify-content: space-between;
  gap: 8px;
  flex: none;
  min-height: 50px;
  padding: 8px 12px 8px 18px;
  border-bottom: 1px solid var(--bt-line);
}

.wb-detail-head-meta,
.wb-detail-head-tools {
  display: flex;
  align-items: center;
  gap: 6px;
  min-width: 0;
}

.wb-shell .wb-ref {
  display: inline-flex;
  align-items: center;
  padding: 2px 8px;
  border: 1px solid transparent;
  border-radius: 6px;
  background: var(--bt-bubble);
  color: var(--bt-accent);
  font-size: 12.5px;
  font-weight: 650;
  font-variant-numeric: tabular-nums;
}

.wb-shell .wb-ref:hover {
  border-color: color-mix(in srgb, var(--bt-accent) 40%, transparent);
}

.wb-copied {
  color: var(--bt-green);
  font-size: 12px;
  white-space: nowrap;
}

.wb-detail-scroll {
  flex: 1;
  min-height: 0;
  overflow-y: auto;
  padding: 18px 22px 26px;
}

/* The sticky action row must reach the bottom edge without showing fields behind it. */
.wb-detail-scroll:has(> .wb-editor) {
  padding-bottom: 0;
  scroll-padding-bottom: 76px;
}

.wb-detail-body {
  display: flex;
  flex-direction: column;
  gap: 16px;
}

.wb-detail-hero {
  display: grid;
  gap: 10px;
}

.wb-detail-state {
  display: flex;
  align-items: center;
  flex-wrap: wrap;
  gap: 8px;
}

.wb-detail-titlerow {
  display: flex;
  align-items: flex-start;
  justify-content: space-between;
  gap: 12px;
}

.wb-detail-titlerow h2,
.wb-detail-anchor h2,
.wb-editor h2 {
  margin: 0;
  font-size: 21px;
  line-height: 1.3;
  font-weight: 650;
  letter-spacing: -0.01em;
  overflow-wrap: anywhere;
}

.wb-detail-titletools {
  display: flex;
  align-items: center;
  gap: 4px;
  flex: none;
}

.wb-detail-actions,
.wb-detail-conversations {
  display: flex;
  flex-wrap: wrap;
  gap: 8px;
}

.wb-detail-conversations .wb-btn {
  gap: 6px;
}

.wb-menu-wrap {
  position: relative;
}

.wb-menu {
  top: calc(100% + 4px);
  right: 0;
}

.wb-detail-layout {
  display: block;
}

.wb-detail-layout[data-wide] {
  display: grid;
  grid-template-columns: minmax(0, 1fr) 300px;
  align-items: start;
  gap: 28px;
}

.wb-detail-main {
  display: flex;
  flex-direction: column;
  gap: 18px;
  min-width: 0;
}

.wb-detail-side {
  position: sticky;
  top: 0;
  padding-left: 20px;
  border-left: 1px solid var(--bt-line);
}

.wb-section {
  display: grid;
  gap: 8px;
  min-width: 0;
}

.wb-section + .wb-section {
  padding-top: 16px;
  border-top: 1px solid var(--bt-line);
}

.wb-section-head {
  display: flex;
  align-items: center;
  justify-content: space-between;
  gap: 8px;
  min-height: 28px;
}

.wb-detail h3 {
  display: flex;
  align-items: center;
  gap: 7px;
  margin: 0;
  font-size: 14px;
  line-height: 20px;
  font-weight: 650;
}

.wb-detail h4 {
  margin: 4px 0 2px;
  color: var(--bt-ink-2);
  font-size: 12px;
  font-weight: 600;
}

.wb-section-tools {
  display: flex;
  align-items: center;
  flex-wrap: wrap;
  gap: 6px;
}

.wb-shell .wb-link-btn {
  padding: 2px 4px;
  border: 0;
  border-radius: 5px;
  background: transparent;
  color: var(--bt-accent);
  font-size: 12.5px;
  font-weight: 550;
}

.wb-shell .wb-link-btn:hover {
  background: var(--bt-accent-soft);
}

.wb-shell .wb-fold-toggle {
  display: inline-flex;
  align-items: center;
  gap: 6px;
  padding: 2px 4px 2px 0;
  border: 0;
  background: transparent;
  font: inherit;
  font-weight: 650;
}

.wb-fold-toggle svg {
  color: var(--bt-ink-3);
  transition: transform 0.14s ease;
}

.wb-fold-toggle[aria-expanded='true'] svg {
  transform: rotate(90deg);
}

.wb-markdown {
  font-size: 13.5px;
  line-height: 1.6;
  color: var(--bt-ink);
}

.wb-markdown :is(h1, h2, h3, h4) {
  margin: 14px 0 6px;
  font-size: 15px;
  line-height: 1.4;
  font-weight: 650;
  letter-spacing: 0;
}

.wb-markdown h1 {
  font-size: 17px;
}

.wb-markdown > :first-child {
  margin-top: 0;
}

.wb-markdown > :last-child {
  margin-bottom: 0;
}

.wb-evidence-refs {
  margin: 0;
  padding-left: 18px;
  color: var(--bt-ink-2);
  font-size: 12.5px;
}

/* Attributes, like an issue sidebar */
.wb-attrs {
  display: grid;
  grid-template-columns: repeat(2, minmax(0, 1fr));
  gap: 0 18px;
}

.wb-detail-side .wb-attrs {
  grid-template-columns: 1fr;
}

.wb-attr {
  display: grid;
  gap: 5px;
  padding: 9px 0;
  border-bottom: 1px solid var(--bt-line);
  min-width: 0;
}

.wb-attr[data-wide],
.wb-attr[data-editing] {
  grid-column: 1 / -1;
}

.wb-attr-head {
  display: flex;
  align-items: center;
  justify-content: space-between;
  gap: 8px;
}

.wb-attr-label {
  color: var(--bt-ink-2);
  font-size: 12px;
  font-weight: 600;
}

.wb-attr-value {
  display: flex;
  align-items: center;
  flex-wrap: wrap;
  gap: 6px;
  min-width: 0;
  font-size: 13px;
}

.wb-attr-dates {
  display: grid;
  gap: 4px;
}

.wb-inline-editor {
  display: grid;
  gap: 8px;
}

.wb-shell .wb-inline-editor :is(input, select, textarea) {
  width: 100%;
  border: 1px solid var(--bt-line-2);
  border-radius: 7px;
  background: var(--bt-card);
  padding: 6px 9px;
}

.wb-inline-editor textarea {
  resize: vertical;
}

.wb-inline-actions {
  display: flex;
  gap: 8px;
}

/* Subtasks and linked items */
.wb-related,
.wb-relations {
  display: grid;
  gap: 4px;
}

.wb-relations {
  gap: 10px;
}

.wb-related-item {
  display: flex;
  align-items: center;
  gap: 4px;
}

.wb-shell .wb-related-row {
  display: flex;
  align-items: center;
  gap: 8px;
  flex: 1;
  min-width: 0;
  min-height: 34px;
  padding: 5px 8px;
  border: 1px solid var(--bt-line);
  border-radius: 7px;
  background: var(--bt-card);
  text-align: left;
  font-size: 13px;
}

.wb-shell .wb-related-row:hover {
  background: var(--bt-hover);
}

.wb-related-glyph {
  flex: none;
  color: var(--wb-tone, var(--bt-ink-3));
  font-size: 12px;
}

.wb-related-title {
  overflow: hidden;
  text-overflow: ellipsis;
  white-space: nowrap;
  flex: 1;
  min-width: 0;
}

.wb-picker .wb-picks {
  display: grid;
  gap: 4px;
  max-height: 260px;
  overflow-y: auto;
}

.wb-run-child {
  display: grid;
  gap: 6px;
  padding: 10px;
  border: 1px solid var(--bt-line);
  border-radius: 8px;
}

/* Activity: comments and history notes in one stream */
.wb-activity {
  gap: 10px;
}

.wb-discussion {
  display: flex;
  flex-direction: column;
  gap: 10px;
}

.wb-discussion[data-order='desc'] .wb-comment-composer {
  order: -1;
}

.wb-note {
  position: relative;
  display: flex;
  gap: 10px;
  padding: 2px 0 2px 4px;
  font-size: 12.5px;
  color: var(--bt-ink-2);
}

.wb-note::before {
  content: '';
  position: absolute;
  left: 8px;
  top: 18px;
  bottom: -12px;
  border-left: 1px solid var(--bt-line);
}

.wb-note:last-child::before {
  display: none;
}

.wb-note-dot {
  position: relative;
  z-index: 1;
  flex: none;
  width: 9px;
  height: 9px;
  margin-top: 5px;
  border-radius: 50%;
  border: 2px solid var(--bt-card);
  background: var(--bt-ink-3);
  box-shadow: 0 0 0 1px var(--bt-line-2);
}

.wb-note[data-kind='approve'] .wb-note-dot,
.wb-note[data-kind='submitted'] .wb-note-dot,
.wb-note[data-kind='report'] .wb-note-dot {
  background: var(--bt-green);
}

.wb-note[data-kind='reject'] .wb-note-dot,
.wb-note[data-kind='block'] .wb-note-dot,
.wb-note[data-kind='failure'] .wb-note-dot,
.wb-note[data-kind='interrupted'] .wb-note-dot {
  background: var(--bt-danger);
}

.wb-note[data-kind='edit'] .wb-note-dot {
  background: var(--bt-accent);
}

.wb-note-body {
  display: grid;
  gap: 4px;
  min-width: 0;
  flex: 1;
}

.wb-note-line {
  display: flex;
  align-items: center;
  flex-wrap: wrap;
  gap: 4px 6px;
}

.wb-note-line strong {
  color: var(--bt-ink);
  font-weight: 600;
}

.wb-note-line time {
  color: var(--bt-ink-3);
  font-size: 11.5px;
}

.wb-note-move {
  padding: 0 6px;
  border-radius: 5px;
  background: var(--bt-bubble);
  color: var(--bt-ink-2);
  font-size: 11.5px;
}

.wb-note-text[data-clamped] .wb-mono-block {
  max-height: 7.5em;
  overflow: hidden;
  mask-image: linear-gradient(to bottom, #000 70%, transparent);
}

.wb-note-changes {
  margin: 0;
  padding-left: 16px;
}

.wb-note-before {
  color: var(--bt-ink-3);
  text-decoration: line-through;
}

.wb-note-reason {
  margin: 0;
  font-style: italic;
}

.wb-callout[data-tone='warn'] {
  display: flex;
  align-items: center;
  flex-wrap: wrap;
  gap: 8px;
  border-color: color-mix(in srgb, var(--bt-warn) 45%, transparent);
  background: color-mix(in srgb, var(--bt-warn) 12%, transparent);
}

@container wb-board (max-width: 1100px) {
  .wb-seg-label,
  .wb-tool-label {
    display: none;
  }
}

@container wb-board (max-width: 860px) {
  .wb-filterbar {
    order: 3;
    flex-basis: 100%;
  }
}

@container wb-shell (max-width: 980px) {
  .wb-detail[data-wide] .wb-detail-layout[data-wide] {
    grid-template-columns: 1fr;
  }
  .wb-detail[data-wide] .wb-detail-side {
    position: static;
    padding-left: 0;
    border-left: 0;
  }
}

@container wb-shell (max-width: 760px) {
  .wb-main {
    padding: 12px;
  }
  .wb-shell[data-drawer]:not([data-wide-drawer]) .wb-main {
    margin-right: 0;
  }
  .wb-lane {
    flex-basis: 84%;
    min-width: 84%;
  }
  .wb-detail,
  .wb-detail[data-wide] {
    width: 100%;
    border-left: 0;
  }
  .wb-detail .wb-expand {
    display: none;
  }
  .wb-detail-scroll {
    padding: 14px 14px 22px;
  }
  .wb-attrs {
    grid-template-columns: 1fr;
  }
  .wb-detail-titlerow {
    flex-direction: column;
  }
  .wb-shell .wb-btn,
  .wb-shell .wb-primary,
  .wb-shell .wb-tabs button,
  .wb-shell .wb-tool-btn,
  .wb-shell .wb-switch-btn {
    min-height: 44px;
  }
  .wb-shell .wb-lane-toggle,
  .wb-shell .wb-lane-add,
  .wb-shell .wb-icon-btn,
  .wb-shell .wb-icon-close {
    width: 40px;
    height: 40px;
  }
}

@container wb-shell (max-width: 500px) {
  .wb-timeline-row {
    min-width: 360px;
  }
  .wb-head h1 {
    font-size: 18px;
  }
}

/* Primary buttons inside panels whose base control rule sets a card background */
.wb-shell :is(.wb-discussion, .wb-popover, .wb-run-panel, .wb-artifact-panel, .wb-detail-anchor, .wb-editor, .wb-config, .wb-planning-fields) .wb-primary {
  border-color: var(--bt-accent);
  background: var(--bt-accent);
  color: var(--bt-accent-ink);
}

.wb-shell .wb-discussion .wb-link-btn,
.wb-shell .wb-note .wb-link-btn {
  justify-self: start;
  width: auto;
  min-height: 0;
  padding: 2px 4px;
  border: 0;
  background: transparent;
  color: var(--bt-accent);
}

/* Lanes of the grouped and swimlane layouts (a heading and the cards directly inside) */
.wb-lane > h2,
.wb-lane > h3 {
  display: flex;
  align-items: center;
  gap: 7px;
  margin: 10px 12px 8px;
  font-size: 13px;
  line-height: 18px;
  font-weight: 650;
}

.wb-lane > h2 small,
.wb-lane > h3 small {
  margin-left: auto;
  padding: 1px 7px;
  border-radius: 999px;
  background: var(--bt-tag-bg);
  color: var(--bt-ink-2);
  font-size: 11.5px;
  font-weight: 600;
  font-variant-numeric: tabular-nums;
}

.wb-lane > :is(.wb-card-slot, .wb-select-card) {
  margin: 0 8px 8px;
}

.wb-swimlane .wb-lanes {
  align-items: flex-start;
}

/* A folded list in the list layout keeps its full-width header row */
.wb-lanes[data-layout='list'] .wb-lane[data-collapsed] {
  flex: none;
  min-width: 0;
  max-width: none;
}

.wb-lanes[data-layout='list'] .wb-lane[data-collapsed] .wb-lane-head {
  flex-direction: row;
  padding: 6px 8px 6px 4px;
}

.wb-lanes[data-layout='list'] .wb-lane[data-collapsed] .wb-lane-head h2 {
  writing-mode: horizontal-tb;
}

.wb-lanes[data-layout='list'] .wb-lane[data-collapsed] .wb-lane-count {
  margin-left: auto;
}

/* Display options drop down under their button, like an issue board's view options */
.wb-anchor {
  position: relative;
}

.wb-popover.wb-popover-options {
  position: absolute;
  top: calc(100% + 6px);
  right: 0;
  z-index: 30;
  width: min(360px, 86vw);
  margin: 0;
}

.wb-popover-options .wb-filter-grid {
  grid-template-columns: repeat(2, minmax(0, 1fr));
}

.wb-note-labels {
  display: flex;
  align-items: center;
  flex-wrap: wrap;
  gap: 4px 6px;
  list-style: none;
  margin-left: -16px;
}

.wb-editor-target {
  margin: -4px 0 4px;
  color: var(--bt-ink-2);
  font-size: 13px;
  overflow-wrap: anywhere;
}

.wb-layout-select {
  display: none;
}

/* Keep view options inside the board even when a detail drawer narrows it. */
@container wb-board (max-width: 760px) {
  .wb-lanes[data-layout='list'] .wb-card {
    display: flex;
    align-items: stretch;
    gap: 6px;
  }
  .wb-lanes[data-layout='list'] .wb-card-labels {
    justify-content: flex-start;
  }
  .wb-toolbar {
    position: relative;
  }
  .wb-anchor {
    position: static;
  }
  .wb-popover.wb-popover-options {
    width: min(360px, 100%);
    max-height: 55dvh;
    overflow-y: auto;
  }
}

/* Phones: give the tabs their own row, and keep the actions beside the title. */
@container wb-board (max-width: 560px) {
  .wb-seg,
  .wb-select-toggle {
    display: none;
  }
  .wb-layout-select {
    display: grid;
  }
  .wb-head-right .wb-primary > span:last-child {
    position: absolute;
    width: 1px;
    height: 1px;
    overflow: hidden;
    clip: rect(0 0 0 0);
    white-space: nowrap;
  }
  .wb-head {
    display: grid;
    grid-template-columns: minmax(0, 1fr) auto;
    gap: 8px;
  }
  .wb-head-left {
    display: contents;
  }
  .wb-head-right {
    grid-column: 2;
    grid-row: 1;
    gap: 6px;
  }
  .wb-tabs {
    grid-column: 1 / -1;
    justify-self: start;
    max-width: 100%;
    overflow-x: auto;
    border-radius: 12px;
  }
  .wb-tabs button {
    justify-content: center;
    min-width: min-content;
    padding: 4px 7px;
    gap: 4px;
    border-radius: 9px;
    white-space: normal;
    line-height: 1.25;
  }
  .wb-switch-btn {
    max-width: 150px;
  }
  .wb-filterbar {
    min-height: 42px;
  }
  .wb-filter-option {
    min-height: 40px;
  }
  .wb-shell .wb-tool-btn {
    min-width: 40px;
    justify-content: center;
  }
}

@container wb-board (max-width: 340px) {
  .wb-tabs button {
    padding-inline: 5px;
    font-size: 12px;
  }
  .wb-popover-options .wb-filter-grid {
    grid-template-columns: minmax(0, 1fr);
  }
  .wb-head h1 {
    font-size: 16px;
    line-height: 1.2;
  }
}

.wb-note-versions {
  display: grid;
  gap: 6px;
  margin-top: 4px;
}

.wb-note-versions .wb-note-before {
  text-decoration: line-through;
  opacity: 0.75;
}
`;var G=(e,a,n)=>(0,y.createElement)("button",{type:"button",onClick:a,...n},e);function wa({embedded:e,children:a,...n}){return(0,y.createElement)("section",{className:"wb-shell","aria-label":r("Work board"),"data-embedded":e||void 0,...n},(0,y.createElement)("style",null,ot),a)}function ua({tabs:e,counts:a,selected:n,onSelect:o,onCreate:s,readOnly:l,onClose:x,children:b}){return(0,y.createElement)("header",{className:"wb-head"},(0,y.createElement)("div",{className:"wb-head-left"},(0,y.createElement)("h1",null,r("Work board")),(0,y.createElement)("nav",{className:"wb-tabs"},...Object.entries(e).map(([g,h])=>G([(0,y.createElement)("span",{key:"t"},r(h)),(0,y.createElement)("span",{key:"c",className:"wb-tab-badge"},a?.[g]??"\u2026")],()=>o(g),{key:g,"aria-pressed":n===g})))),(0,y.createElement)("div",{className:"wb-head-right"},b,G([(0,y.createElement)(ue,{key:"i"}),(0,y.createElement)("span",{key:"l"},r("New work item"))],s,{className:"wb-primary",disabled:l}),x?G((0,y.createElement)(Ne),x,{className:"wb-icon-close","aria-label":r("Close work board")}):null))}function ma(){return(0,y.createElement)("div",{role:"status",className:"wb-loading"},...["todo","doing","attention","review","done"].map(e=>(0,y.createElement)("div",{key:e,className:"wb-skeleton-lane","aria-hidden":!0},(0,y.createElement)("span",null),(0,y.createElement)("span",null),(0,y.createElement)("span",null))),(0,y.createElement)("span",{className:"wb-visually-hidden"},r("Loading\u2026")))}function xa({fresh:e,onCreate:a,readOnly:n,onClear:o}){return(0,y.createElement)("div",{className:"wb-empty-state"},(0,y.createElement)("span",null,e?r("No work items yet"):r("No matching work items")),e?G(r("Create the first work item"),a,{className:"wb-btn",disabled:n}):G(r("Clear filters"),o,{className:"wb-btn"}))}function ga({panel:e,id:a,wide:n,toggleWidth:o,onClose:s,meta:l,children:x}){let b=r(n?"Collapse panel":"Expand panel");return(0,y.createElement)("section",{className:"wb-detail",ref:e,role:"dialog",tabIndex:-1,"aria-label":a?r("Work item {id}",{id:a}):r("Work item"),"data-wide":n||void 0},(0,y.createElement)("header",null,(0,y.createElement)("div",{className:"wb-detail-head-meta"},l),(0,y.createElement)("div",{className:"wb-detail-head-tools"},o?G((0,y.createElement)(te,{kind:n?"collapse":"expand"}),o,{className:"wb-icon-btn wb-expand",title:b,"aria-label":b,"aria-pressed":n}):null,G((0,y.createElement)(Ne),s,{className:"wb-icon-close","aria-label":r("Close")}))),(0,y.createElement)("div",{className:"wb-detail-scroll"},x))}var u=re(ie(),1);var Rt={todo:"",doing:"doing",attention:"attention",review:"review"};function jt(e){let a=new Set;if(!e)return a;if(e.source==="draft"&&!["archived","duplicate"].includes(e.mark))for(let o of["todo","doing","attention","review","done"])o!==e.phase&&a.add(o);return e.phase==="review"&&!["run","room"].includes(e.source)&&a.add("done").add("todo"),e.lifecycleState==="planned"&&a.add("doing"),e.phase==="attention"&&(e.lifecycleState==="blocked"||e.mark==="failed")&&a.add("doing"),e.phase==="done"&&(e.source==="draft"||e.lifecycleState)&&a.add("todo"),a.delete(e.phase),a}function Na(e,a){let n=s=>e.actions?.includes(s),o=e.source==="draft";if(a===e.phase)return null;if(a==="doing"){if(n("dispatch"))return{form:"dispatch"};if(n("retry"))return{form:"retry"};if(o&&n("edit"))return{status:"doing"}}if(a==="done"){if(n("approve")&&e.source!=="run")return{form:"approve"};if(n("complete"))return{form:"complete"}}if(a==="todo"){if(n("reopen"))return{form:"reopen"};if(n("reject")&&e.source!=="run")return{form:"reject"};if(o&&n("edit"))return{status:""}}return(a==="attention"||a==="review")&&o&&n("edit")?{status:a}:null}function za({card:e,view:a,roster:n,catalog:o,selected:s,selecting:l,checked:x,onToggle:b,onOpen:g,onLabel:h,showLabels:T=!0,showHint:I=!0,readOnly:j,onDragStart:k,onDragEnd:q}){let w=T?e.labels??[]:[],p=e.dueDate?(0,u.createElement)(Se,{value:e.dueDate,phase:e.phase}):e.startDate?(0,u.createElement)(Se,{value:e.startDate,phase:e.phase,prefix:"start"}):null,L=!j&&jt(e).size>0;return(0,u.createElement)("div",{key:e.id,className:l?"wb-select-card":"wb-card-slot"},l?(0,u.createElement)("input",{type:"checkbox","aria-label":r("Select")+" "+e.id,checked:x,onChange:()=>b(e)}):null,(0,u.createElement)("button",{type:"button",className:"wb-card","data-work-id":e.id,"data-phase":e.phase,"data-selected":s||void 0,"aria-current":s?"true":void 0,draggable:L&&!l,onDragStart:C=>{C.dataTransfer.setData("application/x-godbot-work",e.id),C.dataTransfer.effectAllowed="move",k?.(e)},onDragEnd:()=>q?.(),onClick:C=>{if(l)return b(e);let O=C.target.closest?.("[data-label]")?.dataset.label;if(O&&h)return h(O);g(e.id)}},(0,u.createElement)("span",{className:"wb-card-title"},e.title),(0,u.createElement)("span",{className:"wb-card-labels"},(0,u.createElement)(at,{phase:e.phase,label:nt(e,o)}),(0,u.createElement)(tt,{priority:e.priority}),...w.slice(0,6).map(C=>(0,u.createElement)(Ze,{key:C,label:C})),w.length>6?(0,u.createElement)("span",{className:"wb-chip"},"+"+(w.length-6)):null),I&&e.hint?(0,u.createElement)("span",{className:"wb-hint"},ee(e.hint)):null,(0,u.createElement)("span",{className:"wb-card-foot"},(0,u.createElement)("span",{className:"wb-card-meta"},(0,u.createElement)("span",{className:"wb-card-id"},e.id),p,e.children?(0,u.createElement)("span",{className:"wb-card-count",title:r("Subtasks")},(0,u.createElement)(te,{kind:"subtasks"}),e.children.done+"/"+e.children.total):null,e.comments?(0,u.createElement)("span",{className:"wb-card-count",title:r("Comments")},(0,u.createElement)(te,{kind:"comments"}),e.comments):null),(0,u.createElement)(et,{target:e,view:a,roster:n,size:18}))))}function Et({phase:e,busy:a,onCreate:n,onCancel:o}){let[s,l]=(0,u.useState)(""),x=(0,u.useRef)(null);return(0,u.useEffect)(()=>{x.current?.focus()},[]),(0,u.createElement)("form",{className:"wb-quick-create",onSubmit:async b=>{b.preventDefault();let g=s.trim();!g||a||await n(g)&&(l(""),x.current?.focus())}},(0,u.createElement)("input",{ref:x,value:s,maxLength:160,required:!0,"aria-label":r("Title of the new work item in {list}",{list:r(se[e])}),placeholder:r("Enter a title"),onChange:b=>l(b.target.value),onKeyDown:b=>{b.key==="Escape"&&(b.stopPropagation(),o())}}),(0,u.createElement)("div",{className:"wb-quick-actions"},(0,u.createElement)("button",{type:"submit",className:"wb-primary",disabled:a||!s.trim()},r("Create work item")),(0,u.createElement)("button",{type:"button",className:"wb-btn",onClick:o},r("Cancel"))))}function qt({column:e,layout:a,collapsed:n,toggle:o,renderCard:s,more:l,readOnly:x,busy:b,quick:g,setQuick:h,onCreate:T,drag:I,onDrop:j}){let{phase:k}=e,q=r(se[k]??k),w=(0,u.useRef)(null),p=(0,u.useRef)(null),L=(0,u.useRef)(!1),[C,O]=(0,u.useState)(!1);(0,u.useEffect)(()=>{if(n||!e.next||!p.current||typeof IntersectionObserver>"u")return;let S=new IntersectionObserver($=>{!$.some(K=>K.isIntersecting)||L.current||(L.current=!0,Promise.resolve(l(e)).finally(()=>{L.current=!1}))},{root:a==="board"?w.current:null,rootMargin:"120px"});return S.observe(p.current),()=>S.disconnect()},[n,e,l,a]);let N=I?I.targets.has(k)?"allowed":I.card.phase===k?void 0:"blocked":void 0,U=!x&&Object.hasOwn(Rt,k);return(0,u.createElement)("section",{className:"wb-lane","data-phase":k,"data-collapsed":n||void 0,"data-drop":N,"data-over":C&&N==="allowed"||void 0,"aria-label":q,onDragOver:S=>{N==="allowed"&&S.dataTransfer.types.includes("application/x-godbot-work")&&(S.preventDefault(),S.dataTransfer.dropEffect="move",C||O(!0))},onDragLeave:S=>{S.currentTarget.contains(S.relatedTarget)||O(!1)},onDrop:S=>{O(!1),j(S,k)}},(0,u.createElement)("header",{className:"wb-lane-head"},(0,u.createElement)("button",{type:"button",className:"wb-lane-toggle","aria-expanded":!n,"aria-label":r(n?"Expand {name}":"Collapse {name}",{name:q}),onClick:()=>o(k)},(0,u.createElement)(te,{kind:"chevron"})),(0,u.createElement)("h2",null,(0,u.createElement)("span",{className:"wb-lane-glyph","aria-hidden":!0},Ge[k]),(0,u.createElement)("span",{className:"wb-lane-name"},q)),(0,u.createElement)("span",{className:"wb-lane-count",title:r("{count} work items",{count:e.total})},e.total),U&&!n?(0,u.createElement)("button",{type:"button",className:"wb-lane-add","aria-label":r("Add a work item to {list}",{list:q}),title:r("Add a work item to {list}",{list:q}),"aria-expanded":g===k,onClick:()=>h(g===k?null:k)},(0,u.createElement)(ue)):null),n?null:(0,u.createElement)("div",{className:"wb-lane-cards",ref:w},g===k?(0,u.createElement)(Et,{phase:k,busy:b,onCreate:S=>T(k,S),onCancel:()=>h(null)}):null,...e.items.map(s),!e.items.length&&g!==k?(0,u.createElement)("p",{className:"wb-lane-empty"},r("No work items")):null,e.next?(0,u.createElement)("div",{ref:p,className:"wb-lane-sentinel"},(0,u.createElement)("button",{type:"button",className:"wb-btn wb-btn-soft",onClick:()=>l(e)},r("Load more"))):null))}function Ia({columns:e,layout:a,collapsed:n,toggle:o,renderCard:s,more:l,readOnly:x,busy:b,onCreate:g,drag:h,onDrop:T}){let[I,j]=(0,u.useState)(null);return(0,u.createElement)("div",{className:"wb-lanes","data-layout":a},...e.map(k=>(0,u.createElement)(qt,{key:k.phase,column:k,layout:a,collapsed:!!n[k.phase],toggle:o,renderCard:s,more:l,readOnly:x,busy:b,quick:I,setQuick:j,onCreate:g,drag:h,onDrop:T})))}var De=8e3,rt=2*1024*1024,it=5,lt=["\u{1F44D}","\u2764\uFE0F","\u{1F389}","\u{1F440}","\u2705","\u{1F64F}"],st={started:"Started work",progress:"Progress update",blocked:"Blocker",reported:"Submitted for review"},dt=(e,a)=>e.activity&&e.body?a(e.body):e.body;function de(e,a){for(let n of e)switch(n.type){case"text":n.tokens?de(n.tokens,a):n.escaped||a(n.raw);break;case"blockquote":case"paragraph":case"heading":case"em":case"strong":case"del":de(n.tokens??[],a);break;case"list":for(let o of n.items)de(o.tokens,a);break;case"table":for(let o of[...n.header,...n.rows.flat()])de(o.tokens,a);break}}function Ot(e,a){let n=new Set,o=!1,s=!1;return de(We(e),l=>{let x=Ke(l,a).filter(b=>!/^[\p{L}\p{N}_-]/u.test(l.slice(b.end))&&!["\\","@"].includes(l[b.start-1]));for(let b of x)o=!0,b.bot&&n.add(b.bot.id);for(let b of l.matchAll(/(?<![\w./\\@])@([\p{L}\p{N}_-]+)/gu)){let g=b[1].toLowerCase();/^[\\/]/.test(l.slice(b.index+b[0].length))||x.some(h=>h.start===b.index)||(o=!0,["you","user","\u6211","\u7528\u6237"].includes(g)||(s=!0))}}),{ids:[...n],addressed:o,unmatched:s}}function bt(e,a,{parent:n,root:o,assignee:s,quiet:l,editing:x=!1}={}){let b=Ot(e,a),g=x?null:n?n.deleted?null:n.botId||o?.continuation:s,h=!b.addressed&&a.some(I=>I.id===g)?g:null;return{ids:l?[]:b.addressed?b.ids:h?[h]:[],mentions:b.ids,unmatched:b.unmatched}}function pt(e,a,n){let o=/(?:^|[^\w./\\@])@([^@\n,，。;；!?！？()[\]<>]*?)$/u.exec(e.slice(0,a));if(!o||/\s$/.test(o[1]))return null;let s=o[1].toLowerCase(),l=n.filter(x=>x.name.toLowerCase().includes(s)).slice(0,8);return l.length?{start:a-o[1].length-1,end:a,options:l}:null}function ct(e,a,n){let o="@"+n.name+" ";return{body:e.slice(0,a.start)+o+e.slice(a.end),cursor:a.start+o.length}}var wt={queued:"Queued",sending:"Sending",sent:"Waiting for Bot to read",running:"Working",waiting:"Waiting for a report",answered:"Replied",unavailable:"Bot unavailable",terminal:"Native terminal in use",failed:"Failed",stopped:"Stopped",unknown:"Receipt needs checking",cancelled:"Cancelled"},ut=(e,a)=>"#/godbot/work/"+e+"/comment/"+a,mt={queue:"Run after this turn",steer:"Add to this run",restart:"Stop and start a new run",note:"Do not run"};function me(e,a){let n=[],o=a.trim();if(!o)return n;let s=-1;for(;(s=e.indexOf(o,s+1))!==-1;)n.push({start:s,end:s+o.length,quote:o});return n}var A=re(ie(),1);function xt({call:e,subscribe:a,id:n,active:o,online:s,focus:l,requestId:x}){let[b,g]=(0,A.useState)(null),[h,T]=(0,A.useState)(null),[I,j]=(0,A.useState)(null),[k,q]=(0,A.useState)(null),[w,p]=(0,A.useState)(null),[L,C]=(0,A.useState)(null),[O,N]=(0,A.useState)(null),[U,S]=(0,A.useState)(!1),[$,K]=(0,A.useState)(s),P=(0,A.useRef)(0),ne=(0,A.useRef)(null),E=(0,A.useRef)(null),F=(0,A.useCallback)(async()=>{if(!o||!s)return;let B=++P.current;try{let[R,H]=await Promise.all([e("board-discussion",{id:n,before:k,focus:l||I}),I?e("board-discussion",{id:n,thread:I,before:w,focus:l}):Promise.resolve(null)]);if(B!==P.current)return;g(R),T(H),K(!0),C(null),l&&R.focusThread&&ne.current!==l&&(ne.current=l,R.focusThread!==l&&(p(null),j(R.focusThread)))}catch(R){if(B!==P.current)return;K(!1),R?.code==="bot/not-found"&&(g(null),T(null)),C(R?.message??String(R))}},[o,s,e,n,k,w,I,l]);(0,A.useEffect)(()=>{if(!o||!s)return;let B,H=a?.((W,M)=>{W!=="hello"&&W!=="revision"&&!(W==="work-board-discussion"&&M?.id===n)||B||(B=setTimeout(()=>{B=void 0,F()},90))});return F(),()=>{P.current++,H?.(),clearTimeout(B)}},[o,s,a,n,F]);let oe=B=>{I!==B&&(T(null),p(null),j(B))};async function X(B,R){if(E.current?.busy||!s||!$||b?.readOnly)return null;let H=JSON.stringify(B),W=E.current?.key===H?{...E.current,busy:!0}:{key:H,id:x(),busy:!0};E.current=W,S(!0),N(null);try{let M=await e("board-comment",{...B,id:n,requestId:W.id});return E.current=null,R&&oe(R),B.op==="post"&&(R?p(null):q(null)),M}catch(M){return N(M?.message??String(M)),M?.code==="bot/stale"&&F(),null}finally{E.current===W&&(W.busy=!1),S(!1),F()}}return{roots:b,replies:h?.root?.id===I?h:null,threadId:I,rootBefore:k,replyBefore:w,setRootBefore:q,setReplyBefore:p,openThread:oe,busy:U,reachable:$,readError:L,writeError:O,load:F,write:X}}var i=re(ie(),1);var f=(e,a,n)=>(0,i.createElement)("button",{type:"button",onClick:a,...n},e),Pt=e=>new Date(e).toLocaleString(Pe(),{dateStyle:"short",timeStyle:"short"}),be=e=>e.author??r("You");function Ut({entry:e,roster:a,chosen:n,onQuote:o,children:s}){return(0,i.createElement)("article",{className:"wb-comment","data-board-comment":e.id,"data-linked":n||void 0,"data-reply":!!e.parentId||void 0,"aria-label":e.deleted?r("Deleted comment"):r("Comment by {name}",{name:be(e)})},(0,i.createElement)("div",{className:"wb-comment-head"},e.authorType==="bot"&&e.botId?(0,i.createElement)(le,{bot:a?.byId?.[e.botId]??{id:e.botId,name:be(e)},size:22}):(0,i.createElement)("span",{className:"wb-comment-avatar","aria-hidden":!0,"data-bot":e.authorType==="bot"},e.deleted?"\u2013":Array.from(be(e))[0]),(0,i.createElement)("strong",null,e.deleted?r("Deleted comment"):be(e)),e.activity?(0,i.createElement)("small",null,r(st[e.activity])):null,(0,i.createElement)("time",{dateTime:new Date(e.createdAt).toISOString()},Pt(e.createdAt)),e.editedAt?(0,i.createElement)("small",null,r("Edited")):null,e.resolvedAt?(0,i.createElement)("small",{className:"wb-comment-resolved"},r("Resolved")):null),e.parent&&e.parentId!==e.rootId?(0,i.createElement)("p",{className:"wb-comment-quote"},e.parent.deleted?r("Deleted comment"):(e.parent.author??r("You"))+" \xB7 "+e.parent.excerpt):null,e.body?(0,i.createElement)("div",{className:"wb-comment-body",onMouseUp:o},(0,i.createElement)($e,{text:dt(e,ee),labels:Ue(),variant:"compact"})):null,...(e.annotations??[]).map((l,x)=>(0,i.createElement)("blockquote",{key:x,className:"wb-annotation"},(0,i.createElement)("pre",null,l.quote),(0,i.createElement)("p",null,l.note))),s)}function Wt({inputRef:e,...a}){return(0,i.createElement)("textarea",{ref:e,rows:3,maxLength:De,placeholder:r("Write a comment\u2026"),"aria-label":r("Comment"),...a})}var ae=()=>({body:"",parent:null,edit:null,files:[],keep:[],quiet:!1}),Ft=()=>crypto.randomUUID(),Le=[];async function Ht(e){let a=await new Promise((n,o)=>{let s=new FileReader;s.onload=()=>n(String(s.result).split(",")[1]),s.onerror=()=>o(new Error(r("Could not read the attachment."))),s.readAsDataURL(e)});return{name:e.name,mime:e.type,size:e.size,data:a}}var gt=e=>typeof e=="number"?e:Date.parse(e)||0,ht=[];function Pa({id:e,active:a,offline:n,focus:o,subscribe:s,openExecution:l,openRun:x,openComment:b,createSubtask:g,quote:h,roster:T,history:I=ht,filter:j="comments",order:k="asc",renderNote:q}){let w=xt({call:ze,subscribe:s,id:e,active:a,online:!0,focus:o,requestId:Ft}),[p,L]=(0,i.useState)(ae),[C,O]=(0,i.useState)([]),[N,U]=(0,i.useState)(null),[S,$]=(0,i.useState)({});(0,i.useEffect)(()=>{h&&a&&U({source:h.text??"",quote:h.quote??"",note:"",start:h.start,end:h.end})},[h,a]);let[K,P]=(0,i.useState)(null),[ne,E]=(0,i.useState)(null),[F,oe]=(0,i.useState)(o),[X,B]=(0,i.useState)({start:0,end:0}),[R,H]=(0,i.useState)(0),[W,M]=(0,i.useState)(null),[ft,Me]=(0,i.useState)(!1),[vt,kt]=(0,i.useState)(null),Y=(0,i.useRef)(null),Ae=(0,i.useRef)(null),Te=(0,i.useRef)(null),pe=(0,i.useId)(),Q=w.roots?.bots??Le,Be=w.replies?.root??w.roots?.entries.find(t=>t.id===p.parent?.rootId),ce=(0,i.useMemo)(()=>bt(p.body,Q,{parent:p.parent,root:Be,assignee:w.roots?.assignee,quiet:p.quiet,editing:!!p.edit}),[p.body,Q,p.parent,Be,w.roots?.assignee,p.quiet,p.edit]),J=ce.ids.filter(t=>!p.edit?.runs.some(m=>m.botId===t)),z=n||!w.roots||!w.reachable||w.roots.readOnly||w.busy||ft,xe=W&&X.start===X.end?pt(p.body,X.start,Q):null,Z=z?Le:W==="button"?Q:xe?.options??Le,V=Z[R]??Z[0],ge=t=>`${pe}-${t.id}`;(0,i.useEffect)(()=>{if(!a||!F)return;let t=Te.current?.querySelector('[data-board-comment="'+F+'"]');t&&(t.scrollIntoView({block:"nearest"}),oe(null))},[a,F,w.roots,w.replies]);function Re(){requestAnimationFrame(()=>Y.current?.focus())}function je(t){L(m=>({...m.edit?ae():m,parent:t})),M(null),w.openThread(t.rootId),Re()}function yt(t){L({...ae(),body:t.body,edit:t,keep:t.attachments,quiet:t.quiet}),M(null),Re()}function Ee(t){let m=xe??X,c=!xe&&/[\p{L}\p{N}_./\\@]$/u.test(p.body.slice(0,m.start))?" ":"",v=ct(p.body,m,t);if(v.body.length+c.length>De)return;let D=v.body.slice(0,m.start)+c+v.body.slice(m.start),_=v.cursor+c.length;L(ye=>({...ye,body:D})),M(null),requestAnimationFrame(()=>{Y.current?.focus(),Y.current?.setSelectionRange(_,_),B({start:_,end:_})})}function he(t){B({start:t.selectionStart,end:t.selectionEnd})}async function Nt(t){let m=[...t],c=[...p.keep,...p.files,...m];if(m.length){if(c.length>it||c.reduce((v,D)=>v+D.size,0)>rt){P(r("Attach up to five files totaling 2 MB."));return}Me(!0),P(null);try{let v=await Promise.all(m.map(Ht));L(D=>({...D,files:[...D.files,...v]}))}catch(v){P(v.message)}finally{Me(!1)}}}async function zt(t,m){P(null);try{let c=await ze("board-comment-file",{id:e,commentId:t.id,fileId:m.id}),v=Uint8Array.from(atob(c.bytes),ye=>ye.charCodeAt(0)),D=URL.createObjectURL(new Blob([v],{type:"application/octet-stream"})),_=document.createElement("a");_.download=c.name,_.href=D,_.click(),setTimeout(()=>URL.revokeObjectURL(D),1e3)}catch(c){P(c.message)}}function qe(t,m=""){je(t),U({commentId:t.id,source:t.body,quote:m,note:""})}function It(){let t=N.start!==void 0?{start:N.start,end:N.end,quote:N.quote}:me(N.source,N.quote)[0];!t||!N.note.trim()||(O(m=>[...m,{...t,note:N.note,commentId:N.commentId}]),U(null))}async function Ct(t){if(t.preventDefault(),z||!(p.body.trim()||p.files.length||p.keep.length||C.length))return;P(null);let m=await w.write({op:p.edit?"edit":"post",commentId:p.edit?.id,expectedRevision:p.edit?.revision,parentId:p.parent?.id,body:p.body,files:p.files,keepFiles:p.keep.map(c=>c.id),quiet:p.quiet,targets:J,...C.length?{annotations:C}:{},...Object.keys(S).length?{modes:S}:{}},p.parent?.rootId??(p.edit?.parentId?p.edit.rootId:null));m&&(L(ae()),$({}),O([]),U(null),oe(m.commentId),M(null))}let fe=(t,m)=>E(c=>c?.id===t&&c.kind===m?null:{id:t,kind:m});function Oe(t){let m=ne?.id===t.id?ne.kind:null;return(0,i.createElement)(Ut,{key:t.id,entry:t,roster:T,chosen:o===t.id,onQuote:c=>{let v=window.getSelection();if(z||!v||v.isCollapsed||!c.currentTarget.contains(v.anchorNode)||!c.currentTarget.contains(v.focusNode))return;let D=v.toString().trim();D&&me(t.body,D).length&&qe(t,D)}},t.conclusion&&f(r("Conclusion")+" \xB7 "+t.conclusion.excerpt,()=>b(t.conclusion.id)),t.attachments.length?(0,i.createElement)("div",{className:"wb-comment-tools"},...t.attachments.map(c=>f(c.name,()=>{zt(t,c)},{key:c.id,title:r("Download attachment")}))):null,t.runs.length||t.unmatched?(0,i.createElement)("div",{className:"wb-comment-runs","aria-label":r("Comment executions")},...t.runs.map(c=>(0,i.createElement)("div",{className:"wb-comment-run",key:c.id},(0,i.createElement)("span",null,(c.name??r("Bot"))+" \xB7 "+r(wt[c.state]??"Unknown")),c.reason?(0,i.createElement)("small",null,ee(c.reason)):null,x?f(r("View run"),()=>x(c.id)):c.sessionId?f(r("Open execution conversation"),()=>l(c)):null)),t.unmatched?(0,i.createElement)("small",null,r("An @mention did not match an available Bot.")):null):null,(0,i.createElement)("div",{className:"wb-comment-tools"},t.conversation?f(r("Open execution conversation"),()=>l(t.conversation)):null,...t.reactions.map(c=>f(c+" 1",()=>w.write({op:"react",commentId:t.id,emoji:c,active:!1}),{key:c,"aria-pressed":!0,disabled:z,title:r("Remove reaction")})),!t.deleted&&f(r("Reply"),()=>je(t),{disabled:z}),!t.deleted&&f(r("React"),()=>fe(t.id,"reaction"),{disabled:z,"aria-expanded":m==="reaction"}),!!t.replyCount&&f(r("Replies ({count})",{count:t.replyCount}),()=>w.openThread(w.threadId===t.id?null:t.id),{"aria-expanded":w.threadId===t.id}),f(vt===t.id?r("Copied"):r("Copy comment link"),async()=>{P(null);try{let c=new URL(location.href);c.hash=ut(e,t.id),await _e(c.href),kt(t.id)}catch(c){P(c.message)}}),!t.deleted&&f("\u22EF",()=>fe(t.id,"menu"),{disabled:z,"aria-label":r("Comment actions"),"aria-expanded":m==="menu"})),m==="reaction"?(0,i.createElement)("div",{className:"wb-comment-tools","aria-label":r("Choose a reaction")},...lt.map(c=>f(c,async()=>{await w.write({op:"react",commentId:t.id,emoji:c,active:!t.reactions.includes(c)})&&E(null)},{key:c,disabled:z,"aria-pressed":t.reactions.includes(c)}))):null,m==="menu"?(0,i.createElement)("div",{className:"wb-comment-tools"},t.authorType==="person"&&f(r("Edit comment"),()=>{yt(t),E(null)},{disabled:z}),t.authorType==="person"&&f(r("Delete comment"),()=>fe(t.id,"delete"),{disabled:z}),t.body&&f(r("Annotate text"),()=>qe(t),{disabled:z}),g?f(r("Create subtask from comment"),()=>g(t),{disabled:z}):null,t.parentId&&f(r("Mark as conclusion"),async()=>{await w.write({op:"resolve",commentId:t.rootId,resolved:!0,conclusionId:t.id},t.rootId)&&E(null)},{disabled:z}),!t.parentId&&f(r(t.resolvedAt?"Reopen thread":"Resolve thread"),async()=>{await w.write({op:"resolve",commentId:t.id,resolved:!t.resolvedAt})&&E(null)},{disabled:z})):null,m==="delete"?(0,i.createElement)("div",{className:"wb-comment-tools",role:"group","aria-label":r("Delete this comment?")},(0,i.createElement)("span",null,r("Delete this comment?")),f(r("Delete"),async()=>{await w.write({op:"delete",commentId:t.id,expectedRevision:t.revision})&&((p.edit?.id===t.id||p.parent?.id===t.id)&&L(ae()),E(null))},{disabled:z}),f(r("Cancel"),()=>E(null))):null)}let ve=w.roots?.entries??[],we=ve.map(t=>gt(t.createdAt)),St=w.roots?.next&&we.length?Math.min(...we):-1/0,Dt=w.rootBefore&&we.length?Math.max(...we):1/0,Lt=Je(ve),Mt=j==="comments"||!q?[]:I.filter(t=>j==="history"?!0:t.at>=St&&t.at<=Dt&&!Lt(t)),ke=[...j==="history"?[]:ve.map((t,m)=>({at:gt(t.createdAt),index:m,entry:t})),...Mt.map((t,m)=>({at:t.at,index:m-1e6,note:t}))].sort((t,m)=>t.at-m.at||t.index-m.index);return k==="desc"&&ke.reverse(),(0,i.createElement)("section",{className:"wb-discussion",ref:Te,hidden:!a,"aria-label":r("Discussion"),"data-order":k},w.readError||w.writeError||K?(0,i.createElement)("p",{className:"wb-discussion-error",role:"alert"},ee(K||w.writeError||w.readError)," ",f(r("Refresh"),w.load)):null,o&&w.roots&&!w.roots.focusFound?(0,i.createElement)("p",null,r("The linked comment is unavailable.")):null,w.roots?null:(0,i.createElement)("p",null,r("Loading\u2026")),w.roots&&!ke.length?(0,i.createElement)("p",{className:"wb-discussion-empty"},r(I===ht||j==="comments"?"No comments yet.":"No activity yet.")):null,j!=="history"?(0,i.createElement)("div",{className:"wb-comment-tools"},w.rootBefore&&f(r("Latest comments"),()=>w.setRootBefore(null)),w.roots?.next&&f(r("Earlier comments"),()=>w.setRootBefore(w.roots.next))):null,...ke.map(t=>t.note?q(t.note):(0,i.createElement)("div",{className:"wb-thread",key:t.entry.id},Oe(t.entry),w.threadId===t.entry.id?(0,i.createElement)("div",{className:"wb-replies"},(0,i.createElement)("div",{className:"wb-comment-tools"},w.replyBefore&&f(r("Latest replies"),()=>w.setReplyBefore(null)),w.replies?.next&&f(r("Earlier replies"),()=>w.setReplyBefore(w.replies.next))),...(w.replies?.entries??[]).map(Oe)):null)),(0,i.createElement)("form",{className:"wb-comment-composer",onSubmit:Ct},N?(0,i.createElement)("section",{className:"wb-annotation"},N.source?(0,i.createElement)("details",null,(0,i.createElement)("summary",null,r("Source text")),(0,i.createElement)("pre",null,N.source)):null,(0,i.createElement)("label",{className:"wb-field"},r("Quoted text"),(0,i.createElement)("textarea",{value:N.quote,rows:2,readOnly:N.start!==void 0,onChange:t=>U({...N,quote:t.target.value})})),(0,i.createElement)("label",{className:"wb-field"},r("Annotation"),(0,i.createElement)("textarea",{value:N.note,rows:2,maxLength:2e3,onChange:t=>U({...N,note:t.target.value})})),f(r("Add annotation"),It,{disabled:z||C.length>=20||!N.note.trim()||N.start===void 0&&!me(N.source,N.quote).length}),f(r("Cancel"),()=>U(null))):null,...C.map((t,m)=>(0,i.createElement)("blockquote",{key:m,className:"wb-annotation"},(0,i.createElement)("pre",null,t.quote),(0,i.createElement)("p",null,t.note),f(r("Remove annotation"),()=>O(c=>c.filter((v,D)=>D!==m))))),p.edit||p.parent?(0,i.createElement)("div",{className:"wb-comment-target"},p.edit?r("Edit comment"):r("Reply to {name}",{name:be(p.parent)}),f(r("Cancel"),()=>{L(ae()),M(null),O([]),U(null),$({})})):null,(0,i.createElement)("div",{className:"wb-comment-address",onBlur:t=>{t.currentTarget.contains(t.relatedTarget)||M(null)}},(0,i.createElement)(Wt,{inputRef:Y,value:p.body,disabled:z,"aria-autocomplete":"list","aria-controls":V?pe:void 0,"aria-activedescendant":V?ge(V):void 0,onChange:t=>{L({...p,body:t.target.value}),he(t.target),H(0),M(t.nativeEvent.isComposing?null:"typing")},onCompositionEnd:()=>M("typing"),onSelect:t=>he(t.target),onKeyDownCapture:t=>{if(!(!V||t.nativeEvent.isComposing))if(t.key==="Escape")M(null),t.stopPropagation();else if(t.key==="ArrowDown"||t.key==="ArrowUp"){t.preventDefault();let m=Z.length,c=(Z.indexOf(V)+(t.key==="ArrowDown"?1:m-1))%m;H(c),document.getElementById(ge(Z[c]))?.scrollIntoView({block:"nearest"})}else t.key==="Enter"&&!t.shiftKey&&(t.preventDefault(),Ee(V))}}),f([r("Mention a Bot"),(0,i.createElement)(He,{key:"chevron"})],()=>{Y.current&&he(Y.current),H(0),M(W==="button"?null:"button"),Y.current?.focus()},{className:"wb-mention-trigger",disabled:z||!Q.length,"aria-haspopup":"listbox","aria-expanded":!!V,"aria-controls":V?pe:void 0}),V?(0,i.createElement)("div",{className:"wb-mention-options",id:pe,role:"listbox","aria-label":r("Mention a Bot")},...Z.map(t=>f([(0,i.createElement)(le,{key:"mark",bot:T?.byId?.[t.id]??t,size:20}),(0,i.createElement)("span",{key:"name",className:"wb-mention-name"},"@"+t.name)],()=>Ee(t),{key:t.id,id:ge(t),role:"option","aria-selected":t.id===V.id,tabIndex:-1,onMouseDown:m=>m.preventDefault()}))):null),p.files.length||p.keep.length?(0,i.createElement)("div",{className:"wb-comment-tools"},...[...p.keep,...p.files].map((t,m)=>f(t.name+" \xD7",()=>L(c=>({...c,keep:c.keep.filter(v=>v!==t),files:c.files.filter(v=>v!==t)})),{key:t.id??m,disabled:z,title:r("Remove attachment")}))):null,!p.quiet&&(J.length||ce.unmatched)?(0,i.createElement)("div",{className:"wb-comment-preview","aria-live":"polite"},J.length?r("Will wake {names}",{names:Q.filter(t=>J.includes(t.id)).map(t=>t.name).join(", ")}):null,J.length&&ce.unmatched?" \xB7 ":null,ce.unmatched?r("An @mention did not match an available Bot."):null):null,p.quiet?null:J.map(t=>{let m=w.roots?.activeRuns?.[t];if(!m)return null;let c=p.files.length||p.keep.length;return(0,i.createElement)("label",{key:t,className:"wb-field"},Q.find(v=>v.id===t)?.name,(0,i.createElement)("select",{value:S[t]?.mode??"queue",disabled:z,onChange:v=>{let D=v.target.value;$(_=>({..._,[t]:{mode:D,runId:m.runId,turnId:m.turnId}}))}},...Object.entries(mt).filter(([v])=>v!=="steer"||m.steer&&!c).map(([v,D])=>(0,i.createElement)("option",{key:v,value:v},r(D)))))}),(0,i.createElement)("div",{className:"wb-comment-tools"},(0,i.createElement)("input",{ref:Ae,hidden:!0,type:"file",multiple:!0,onChange:t=>{Nt(t.target.files),t.target.value=""}}),f(r("Attach files"),()=>Ae.current?.click(),{disabled:z}),(0,i.createElement)("label",null,(0,i.createElement)("input",{type:"checkbox",checked:p.quiet,disabled:z,onChange:t=>L({...p,quiet:t.target.checked})})," ",r("Comment without waking Bots")),(0,i.createElement)("button",{className:"wb-primary",disabled:z||!(p.body.trim()||p.files.length||p.keep.length||C.length)},r(p.edit?"Save changes":p.parent?"Send reply":"Post comment")))))}export{Ie as a,Vt as b,At as c,_t as d,$t as e,Kt as f,Yt as g,Qt as h,Gt as i,Xt as j,Ze as k,te as l,et as m,tt as n,at as o,nt as p,Se as q,oa as r,ra as s,ia as t,wa as u,ua as v,ma as w,xa as x,ga as y,Rt as z,jt as A,Na as B,za as C,Ia as D,dt as E,wt as F,me as G,xt as H,Ut as I,Wt as J,Pa as K};
