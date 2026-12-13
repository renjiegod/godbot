import{D as Ye,G as pe,J as Xe}from"./chunk-VJNPPGJH.js";import{a as fe,d as Je,i as De,l as Qe,la as Ae,z as Ke}from"./chunk-HFF6ZSTX.js";import{a as _e,f as Ge,g as $e}from"./chunk-CZAIFAME.js";import{a as se,d as o,e as le,g as He,h as Ve}from"./chunk-X5FHB7CA.js";import{b as ie}from"./chunk-6DHFEWGX.js";var M=ie(se(),1),be={todo:"To do",doing:"In progress",attention:"Needs attention",review:"Awaiting review",done:"Done",history:"History"},Jt={draft:"Draft",task:"Bot assignment",room:"Group chat",workflow:"Workflow",run:"Team run",chat:"Bot chat",delegation:"Bot delegation",group:"Group work",goal:"Goal",schedule:"Scheduled work",terminal:"Native terminal"},tt={draft:"Draft",archived:"Archived",duplicate:"Duplicate work item",manual:"Manual task",manualDone:"Completed manually",queued:"Queued",sent:"Delivered",dependencies:"Waiting for prerequisites",waiting:"Waiting",selfActive:"Group progress",roomReview:"Group confirmation",selfDone:"Reported complete by Bot",cancelled:"Cancelled",accepted:"Accepted",reported:"Awaiting review",working:"Working",awaitingReport:"Waiting for a report",transferring:"Transferring",blocked:"Blocked",failed:"Failed",unknown:"Receipt needs checking",interrupted:"Interrupted",stopped:"Stopped",skipped:"Skipped",interaction:"Pending interaction",budget:"Waiting for budget"},Qt={create:"Save as draft",edit:"Edit draft","edit-fields":"Edit work item",complete:"Mark complete",reopen:"Reopen work item",withdraw:"Withdraw queued assignment","run-stop":"Stop this run","run-retry":"Retry this run",dispatch:"Assign to Bot",archive:"Archive draft",approve:"Accept evidence",reject:"Request changes",retry:"Retry assignment",transfer:"Transfer assignment",note:"Send note and mention owner",cancel:"Cancel group task"},Kt={planned:"Planned",queued:"Queued",running:"Running",waiting:"Waiting",blocked:"Blocked",review:"In review",done:"Done",cancelled:"Cancelled"},Ze={created:"created this work item","goal-revised":"revised the goal",interaction:"is waiting for an answer or approval",progress:"reported progress",submitted:"submitted evidence",budget:"is waiting for budget","budget-released":"released the budget hold",failover:"moved the work to another engine","goal-rework":"requested goal rework","prerequisites-resolved":"cleared the prerequisites",terminal:"continued in the native terminal","goal-settled":"settled the goal",interrupted:"was interrupted",paused:"paused the work","terminal-closed":"closed the native terminal","background-ended":"saw the background work end","restart-settled":"found nothing to resume after the restart",dependency:"updated the subtask status",requirements:"updated the requirements",approve:"accepted the evidence",block:"marked the work blocked",cancel:"cancelled the work",queue:"queued the work",report:"reported a result",start:"started the work",wait:"is waiting",reject:"requested changes",reopen:"reopened the work",retry:"retried the work",transfer:"transferred the work",dispatch:"assigned the work",assignment:"assigned the work",ack:"acknowledged the assignment",failure:"reported a failure",review:"reviewed the evidence",rework:"requested changes",note:"left a note","note-delivery-unconfirmed":"left a note that still needs a delivery check"},et={planned:"reopened the work",queued:"queued the work",running:"started the work",waiting:"is waiting",blocked:"marked the work blocked",review:"reported a result",done:"accepted the evidence",cancelled:"cancelled the work"},Bt="updated the work";function Yt(e){return Object.hasOwn(Ze,e?.kind)?Ze[e.kind]:e?.from&&e.from!==e.state&&Object.hasOwn(et,e.state)?et[e.state]:Bt}var Xt={description:"Task description",title:"Title",criteria:"Acceptance criteria",priority:"Priority",labels:"Labels",startDate:"Start date",dueDate:"Due date",statusId:"Task status",assignee:"Owner",parent:"Parent work item",stage:"Stage",blockedBy:"Waits for",duplicateOf:"Duplicate of",customValues:"Custom property",archived:"Archived",pendingDispatch:"Queued"},at={todo:"\u25CB",doing:"\u25D0",attention:"!",review:"\u25C7",done:"\u2713",history:"\u25F7"},Zt={tab:"all",search:"",owner:"",room:"",source:"",section:""};function ea(e){let{op:t,base:n,child:r,title:l,owner:i,criteria:u,priority:d,origin:w,text:x,room:A,fields:y,commentId:O}=e;return{op:t,id:n?.id,version:n?.version,childId:r?.id,evidenceRevision:r?.evidenceRevision??n?.evidenceRevision,title:l,owner:i,criteria:u,priority:d,origin:w,text:x,room:A,commentId:O,...y}}function ta({call:e,endpoint:t,id:n,active:r,online:l=!0,subscribe:i,query:u}){let d=JSON.stringify({id:n,...u}),[w,x]=(0,M.useState)({key:"",data:null,error:""}),A=(0,M.useRef)(null);return(0,M.useEffect)(()=>{if(!r||!n||!l)return;let y=!1,O=!1,k=!1,P,b=async()=>{if(!y){if(O){k=!0;return}O=!0;try{let T=await e(t,JSON.parse(d));y||x({key:d,data:T,error:""})}catch(T){y||x(N=>({key:d,data:N.key===d?N.data:null,error:T.message??String(T)}))}finally{O=!1,k&&!y&&(k=!1,p())}}},p=()=>{P||(P=setTimeout(()=>{P=null,b()},650))};A.current=b,b();let B=i?.((T,N)=>{(T==="work-board"||T==="revision"||T==="hello"||T==="live"&&t==="board-runs"||T==="work-board-discussion"&&N?.id===n)&&p()}),R=t==="board-runs"?setInterval(p,2500):null;return()=>{y=!0,A.current=null,clearTimeout(P),clearInterval(R),B?.()}},[r,e,t,n,d,l,i]),{data:w.key===d?w.data:null,error:w.key===d?w.error:"",refresh:()=>A.current?.()}}function aa(e,t,n){let[r,l]=(0,M.useState)({search:"",choices:[]});return(0,M.useEffect)(()=>{let i=t.trim();if(!n||!i)return;let u=!0,d=setTimeout(async()=>{try{let w=await Promise.all(["all","history"].map(x=>e("board-view",{tab:x,search:i,limit:6})));u&&l({search:t,choices:w.flatMap(x=>x.columns.flatMap(A=>A.items))})}catch{u&&l({search:t,choices:[]})}},180);return()=>{u=!1,clearTimeout(d)}},[e,t,n]),r.search===t?r.choices:[]}function na(e,t){if(!e?.base||!t||e.base.id!==t.id||e.base.version===t.version||!["approve","reject"].includes(e.op)||!t.actions.includes(e.op))return null;let n=e.child&&t.children.find(r=>r.id===e.child.id&&r.status==="reported");return e.child&&!n?null:{...e,base:t,child:n}}function ra(e,t,n){if(t!=null){let r=String(t),l=/^(?:[a-z]+:)?(\d+)$/i.exec(r)?.[1];return e.filter(i=>i.id!=null&&String(i.id)===r||l!=null&&String(i.seq)===l)}return n==null?[]:e.filter(r=>r.turn===n)}function oa({call:e,subscribe:t,online:n=!0,identity:r,filters:l,selected:i}){let[u,d]=(0,M.useState)(null),[w,x]=(0,M.useState)(null),[A,y]=(0,M.useState)(""),[O,k]=(0,M.useState)(""),[P,b]=(0,M.useState)(!1),[p,B]=(0,M.useState)(!1),R=(0,M.useRef)(null),[T,N]=(0,M.useState)(!1),[G,q]=(0,M.useState)(null),j=(0,M.useRef)(0),$=(0,M.useRef)(0),_=(0,M.useRef)(!1),Q=(0,M.useRef)(null),H=JSON.stringify(l),W=(0,M.useCallback)(async()=>{let I=++$.current,D=j.current;if(n)try{let[v,f]=await Promise.all([e("board-view",JSON.parse(H)),i?e("board-item",typeof i=="string"?{id:i}:i).then(L=>({value:L}),L=>({cause:L})):null]);if(D!==j.current||I!==$.current)return;let J=JSON.stringify([H,v.revision,v.counts,v.bots,v.rooms,v.columns.map(L=>L.items.map(ee=>ee.id))]);if(R.current!==J&&(d(v),R.current=J),f?.cause){let L=/无法访问|不存在|access|refused/i.test(f.cause.message)||f.cause.code==="bot/not-found";L&&x(null),B(L),y(f.cause.message||String(f.cause))}else B(!1),x(L=>L&&L.id===f?.value?.id&&L.version===f.value.version&&!f.value.readOnly&&!L.readOnly?{...f.value,events:L.events,eventNext:L.eventNext}:f?.value??null),y("");b(!0),q(Date.now())}catch(v){if(D!==j.current||I!==$.current)return;/无法访问|不存在|access|refused/i.test(String(v.message))&&(d(null),x(null),R.current=null),b(!1),y(v.message||String(v))}},[e,H,i,n,r]);(0,M.useEffect)(()=>{d(null),x(null),q(null),b(!1),Q.current=null,R.current=null},[r]),(0,M.useEffect)(()=>{x(null),k("")},[i]),(0,M.useEffect)(()=>{j.current++;let I,D=()=>{clearTimeout(I),I=setTimeout(W,75)};W();let v=n&&t?.(J=>{["work-board","revision","hello","live"].includes(J)&&D()}),f=n?setInterval(W,12e3):null;return()=>{j.current++,clearTimeout(I),clearInterval(f),typeof v=="function"&&v()}},[W,t,n]);async function Z(I){if(!I.next)return;let D=j.current,v=$.current;try{let f=await e("board-view",{...l,phase:I.phase,after:{[I.phase]:I.next}});if(D!==j.current||v!==$.current)return;let J=f.columns[0];d(L=>L&&{...L,columns:L.columns.map(ee=>ee.phase===J.phase?{...J,items:[...new Map([...ee.items,...J.items].map(me=>[me.id,me])).values()]}:ee)})}catch(f){D===j.current&&y(f.message||String(f))}}async function X(){if(!w?.eventNext)return;let I=j.current;try{let D=await e("board-item",{id:w.id,before:w.eventNext});I===j.current&&x(v=>v?.id===D.id&&v.version===D.version&&v.eventNext===w.eventNext?{...v,events:[...D.events,...v.events],eventNext:D.eventNext}:v)}catch(D){I===j.current&&(await W(),y(D.message||String(D)))}}async function F(I,D){if(_.current||!n)return null;let v=JSON.stringify(I),f=j.current,J=Q.current?.json===v?Q.current:{json:v,id:D()};Q.current=J,_.current=!0,N(!0),k("");try{let L=await e("board-action",{...I,requestId:J.id});return f!==j.current?null:(Q.current=null,await W(),L)}catch(L){return f===j.current&&(await W(),k(L.message||String(L))),null}finally{_.current=!1,N(!1)}}return{view:u,item:w,error:O||A,busy:T,reachable:P,accessGone:p,refreshAt:G,refresh:W,more:Z,earlier:X,act:F}}var Re={0:"Normal",1:"High",2:"Urgent",3:"Low",4:"No priority"};var sa={backlog:{name:"Backlog",phase:"todo"},todo:{name:"To do",phase:"todo"},doing:{name:"In progress",phase:"doing"},attention:{name:"Blocked",phase:"attention"},review:{name:"Awaiting review",phase:"review"},done:{name:"Done",phase:"done"},cancelled:{name:"Cancelled",phase:"history"}},qt={board:"Board view",list:"List view",table:"Table view",swimlane:"Swimlane view",gantt:"Timeline view"},la={priority:"Priority",updated:"Recently updated",dueDate:"Due date",startDate:"Start date",title:"Title"},da={text:"Text",number:"Number",select:"Single choice",multiSelect:"Multiple choices",date:"Date",checkbox:"Checkbox",url:"Link",person:"Person",people:"People",textList:"Text list",urlList:"Link list"};function ca(e){let t=Object.hasOwn(qt,e?.layout)?e.layout:"board",n=e?.groupBy,r=["phase","assignee","parent","label","priority","source","status"].includes(n)||/^property\/[\w-]{1,64}$/.test(n??"")?n:"phase";return{layout:t,groupBy:r}}function Le(e){let t=String(e??""),n=t.indexOf("::");return n<=0||n+2>=t.length?{scope:"",value:t}:{scope:t.slice(0,n),value:t.slice(n+2)}}function nt(e){let t=Le(e).scope||String(e??""),n=2166136261;for(let r of t)n=Math.imul(n^r.codePointAt(0),16777619);return(n>>>0)%24*15}function pa(e){let t=r=>typeof r=="number"?r:Date.parse(r)||0,n=(e.events??[]).map((r,l)=>({id:"event/"+l+"/"+t(r.at),at:t(r.at),event:r}));for(let r of e.planning?.audit??[])n.push({id:"audit/"+r.id,at:t(r.at),audit:r});return n.sort((r,l)=>r.at-l.at)}function rt(e){let t=i=>typeof i=="number"?i:Date.parse(i)||0,n=(e??[]).filter(i=>i.activity&&!i.deleted),r=n.map(i=>String(i.body??"").trim()).filter(Boolean),l=n.filter(i=>i.activity==="started").map(i=>t(i.createdAt));return i=>{let u=i?.event;if(!u)return!1;let d=String(u.text??"").trim();return d?r.some(w=>w===d||w.startsWith(d)):u.kind==="start"&&l.some(w=>Math.abs(w-i.at)<6e4)}}function ba(e){return"#/godbot/work/view/"+encodeURIComponent(e)}function ua(e,t){let n=new Map;for(let r of e)for(let l of r.items){let i=t==="phase"?r.phase:t==="status"?l.statusId||r.phase:t==="assignee"?l.assignee||l.owner&&"bot/"+l.owner:t==="label"?l.labels?.[0]:t.startsWith("property/")?l.customValues?.[t.slice(9)]:l[t],u=String(i??"");n.has(u)||n.set(u,[]),n.get(u).push(l)}return[...n].map(([r,l])=>({key:r,items:l}))}function wa(e){let n=e.flatMap(x=>[x.startDate,x.dueDate].filter(Boolean).map(Date.parse)).filter(Number.isFinite);if(!n.length)return{bars:[],unscheduled:e,first:"",last:""};let r=Math.min(...n),l=Math.max(r+6*864e5,...n),i=l-r+864e5,u=[],d=[];for(let x of e){let A=Date.parse(x.startDate||x.dueDate);if(!Number.isFinite(A)){d.push(x);continue}let y=Date.parse(x.dueDate||x.startDate);u.push({card:x,left:(A-r)/i,width:(y-A+864e5)/i})}let w=x=>new Date(x).toISOString().slice(0,10);return{bars:u,unscheduled:d,first:w(r),last:w(l)}}var c=ie(se(),1);function ot({label:e,onRemove:t,onPick:n,removeLabel:r}){let{scope:l,value:i}=Le(e),u=l?[(0,c.createElement)("span",{key:"s",className:"wb-label-scope"},l),(0,c.createElement)("span",{key:"v",className:"wb-label-value"},i)]:[(0,c.createElement)("span",{key:"v",className:"wb-label-value"},i)],d={"--wb-label-h":nt(e)};return n?(0,c.createElement)("span",{className:"wb-label","data-scoped":l?!0:void 0,style:d},(0,c.createElement)("button",{type:"button",className:"wb-label-pick",title:o("Filter by label {label}",{label:e}),onClick:()=>n(e)},...u),t?(0,c.createElement)("button",{type:"button",className:"wb-label-remove","aria-label":r??o("Remove label {label}",{label:e}),onClick:()=>t(e)},"\xD7"):null):(0,c.createElement)("span",{className:"wb-label","data-label":e,"data-scoped":l?!0:void 0,style:d},...u,t?(0,c.createElement)("button",{type:"button",className:"wb-label-remove","aria-label":r??o("Remove label {label}",{label:e}),onClick:()=>t(e)},"\xD7"):null)}function de({kind:e}){let t={width:13,height:13,viewBox:"0 0 16 16",fill:"none",stroke:"currentColor",strokeWidth:1.5,strokeLinecap:"round",strokeLinejoin:"round","aria-hidden":!0};return e==="subtasks"?(0,c.createElement)("svg",t,(0,c.createElement)("rect",{x:2.5,y:2.5,width:11,height:11,rx:2.5}),(0,c.createElement)("path",{d:"m5.4 8.2 1.8 1.8 3.4-3.6"})):e==="comments"?(0,c.createElement)("svg",t,(0,c.createElement)("path",{d:"M3 3.5h10a1 1 0 0 1 1 1v6a1 1 0 0 1-1 1H8l-3 2.5v-2.5H3a1 1 0 0 1-1-1v-6a1 1 0 0 1 1-1z"})):e==="link"?(0,c.createElement)("svg",t,(0,c.createElement)("path",{d:"M6.6 9.4a2.6 2.6 0 0 0 3.7 0l2.3-2.3a2.6 2.6 0 0 0-3.7-3.7l-.9.9"}),(0,c.createElement)("path",{d:"M9.4 6.6a2.6 2.6 0 0 0-3.7 0L3.4 8.9a2.6 2.6 0 0 0 3.7 3.7l.9-.9"})):e==="expand"?(0,c.createElement)("svg",t,(0,c.createElement)("path",{d:"M9.5 2.5h4v4M13.5 2.5 9 7M6.5 13.5h-4v-4M2.5 13.5 7 9"})):e==="collapse"?(0,c.createElement)("svg",t,(0,c.createElement)("path",{d:"M13 7H9V3M9 7l4.5-4.5M3 9h4v4M7 9l-4.5 4.5"})):e==="focus"?(0,c.createElement)("svg",t,(0,c.createElement)("path",{d:"M2.5 6V2.5H6M10 2.5h3.5V6M13.5 10v3.5H10M6 13.5H2.5V10"})):e==="dots"?(0,c.createElement)("svg",t,(0,c.createElement)("circle",{cx:3.5,cy:8,r:.9,fill:"currentColor",stroke:"none"}),(0,c.createElement)("circle",{cx:8,cy:8,r:.9,fill:"currentColor",stroke:"none"}),(0,c.createElement)("circle",{cx:12.5,cy:8,r:.9,fill:"currentColor",stroke:"none"})):e==="chevron"?(0,c.createElement)("svg",t,(0,c.createElement)("path",{d:"m6 4 4 4-4 4"})):e==="filter"?(0,c.createElement)("svg",t,(0,c.createElement)("path",{d:"M2.5 3.5h11l-4.2 5v4l-2.6 1.2V8.5z"})):e==="blocked"?(0,c.createElement)("svg",t,(0,c.createElement)("circle",{cx:8,cy:8,r:5.5}),(0,c.createElement)("path",{d:"m4.2 11.8 7.6-7.6"})):e==="board"?(0,c.createElement)("svg",t,(0,c.createElement)("rect",{x:2,y:2.5,width:3.2,height:11,rx:.8}),(0,c.createElement)("rect",{x:6.4,y:2.5,width:3.2,height:8,rx:.8}),(0,c.createElement)("rect",{x:10.8,y:2.5,width:3.2,height:9.5,rx:.8})):(0,c.createElement)("svg",t,(0,c.createElement)("circle",{cx:8,cy:8,r:5.5}))}function jt(e,t,n){let r=e?.fields?.assignee||e?.assignee||(e?.owner?"bot/"+e.owner:"");if(!r)return{kind:"none",name:o("Unassigned")};if(r.startsWith("bot/")){let i=r.slice(4),u=n?.byId?.[i]??t?.bots?.find(d=>d.id===i)??{id:i,name:i};return{kind:"bot",id:i,bot:u,name:u.name||o("Unassigned")}}if(r.startsWith("room/")){let i=r.slice(5),u=n?.roomsById?.[i],d=t?.catalog?.assignees?.find(x=>x.id===r),w=t?.rooms?.find(x=>x.id===i);return{kind:"room",id:i,room:u,name:d?.name??u?.name??w?.name??i}}if(r.startsWith("person/")){let i=t?.catalog?.assignees?.find(u=>u.id===r);return{kind:"person",id:r,name:o(i?.name??"Workspace owner")}}let l=n?.byId?.[r]??t?.bots?.find(i=>i.id===r);return l?{kind:"bot",id:r,bot:l,name:l.name}:{kind:"none",name:o("Unassigned")}}function it({target:e,view:t,roster:n,size:r=18,live:l=!1,showName:i=!0,className:u="wb-owner"}){let d=jt(e,t,n),w;return d.kind==="bot"?w=(0,c.createElement)(pe,{bot:d.bot,size:r,live:l}):d.kind==="room"?w=d.room&&n?.byId?(0,c.createElement)(Xe,{room:d.room,roster:n,size:r}):(0,c.createElement)("span",{className:"wb-avatar-room",style:{width:r,height:r},"aria-hidden":!0},(0,c.createElement)(Je)):d.kind==="person"?w=(0,c.createElement)("span",{className:"wb-avatar-you",style:{width:r,height:r},"aria-hidden":!0},Array.from(d.name)[0]??"U"):w=(0,c.createElement)("span",{className:"wb-avatar-empty",style:{width:r,height:r},"aria-hidden":!0}),(0,c.createElement)("span",{className:u,"data-unassigned":d.kind==="none"||void 0},w,i?(0,c.createElement)("span",{className:"wb-owner-name"},d.name):null)}function st({priority:e,showNormal:t=!1}){if(e==null||!t&&(e===0||e===4))return null;let n=Re[e]?e:0;return(0,c.createElement)("span",{className:"wb-priority","data-priority":String(n)},(0,c.createElement)("span",{className:"wb-priority-dot","aria-hidden":!0}),o(Re[n]))}function lt({phase:e,label:t}){return(0,c.createElement)("span",{className:"wb-status-pill","data-phase":e||"todo"},(0,c.createElement)("span",{className:"wb-status-dot","aria-hidden":!0}),(0,c.createElement)("span",null,t))}function dt(e,t){let n=t?.statuses?.find(r=>r.id===e?.statusId)?.name;return n||o(tt[e?.mark]??be[e?.phase]??e?.mark??"Unknown")}function Te({value:e,phase:t,prefix:n}){if(!e)return null;let r=new Date().toISOString().slice(0,10),l=n!=="start"&&!["done","history"].includes(t)&&e<r;return(0,c.createElement)("span",{className:"wb-chip wb-chip-date","data-overdue":l||void 0},(0,c.createElement)(Ke),(0,c.createElement)("span",null,e))}function ka({kind:e}){let t={width:14,height:14,viewBox:"0 0 16 16",fill:"none",stroke:"currentColor",strokeWidth:1.4,strokeLinecap:"round",strokeLinejoin:"round","aria-hidden":!0};return e==="board"?(0,c.createElement)("svg",t,(0,c.createElement)("rect",{x:2,y:2.5,width:3.2,height:11,rx:.8}),(0,c.createElement)("rect",{x:6.4,y:2.5,width:3.2,height:8,rx:.8}),(0,c.createElement)("rect",{x:10.8,y:2.5,width:3.2,height:9.5,rx:.8})):e==="list"?(0,c.createElement)("svg",t,(0,c.createElement)("path",{d:"M5.5 4h8.5M5.5 8h8.5M5.5 12h8.5"}),(0,c.createElement)("circle",{cx:2.8,cy:4,r:.7,fill:"currentColor",stroke:"none"}),(0,c.createElement)("circle",{cx:2.8,cy:8,r:.7,fill:"currentColor",stroke:"none"}),(0,c.createElement)("circle",{cx:2.8,cy:12,r:.7,fill:"currentColor",stroke:"none"})):e==="table"?(0,c.createElement)("svg",t,(0,c.createElement)("rect",{x:2,y:2.5,width:12,height:11,rx:1.5}),(0,c.createElement)("path",{d:"M2 6.2h12M6.2 6.2v7.3"})):e==="swimlane"?(0,c.createElement)("svg",t,(0,c.createElement)("rect",{x:2,y:2.5,width:12,height:4.5,rx:1}),(0,c.createElement)("rect",{x:2,y:9,width:12,height:4.5,rx:1}),(0,c.createElement)("path",{d:"M6 2.5v4.5M10 2.5v4.5M6 9v4.5M10 9v4.5"})):(0,c.createElement)("svg",t,(0,c.createElement)("path",{d:"M2.5 4.5h6M5.5 8h8M3.5 11.5h5"}))}var ya={board:"Board",list:"List",table:"Table",swimlane:"Swimlane",gantt:"Timeline"},Na={todo:"To do",doing:"In progress",attention:"Needs attention",review:"Awaiting review",done:"Done",history:"History"};var C=ie(se(),1);var ct=`.wb-shell,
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
  flex: 1 1 300px;
  min-width: min(240px, 100%);
  min-height: 34px;
  padding: 3px 6px 3px 30px;
  border: 1px solid var(--bt-line-2);
  border-radius: 8px;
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
  border-radius: 10px;
  background: color-mix(in srgb, var(--bt-bubble) 62%, var(--bt-main));
  scroll-snap-align: start;
  transition: border-color 0.14s ease, background-color 0.14s ease, opacity 0.14s ease, box-shadow 0.14s ease;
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
  gap: 4px;
  min-height: 42px;
  padding: 6px 8px 4px 4px;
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
  gap: 7px;
  width: 100%;
  padding: 10px 12px 9px;
  border: 1px solid var(--bt-line);
  border-radius: 8px;
  background: var(--bt-card);
  box-shadow: var(--bt-card-shadow);
  text-align: left;
  overflow-wrap: anywhere;
  content-visibility: auto;
  contain-intrinsic-size: auto 104px;
  transition: border-color 0.15s ease, box-shadow 0.15s ease, background-color 0.15s ease;
}

.wb-shell .wb-card:hover {
  border-color: color-mix(in srgb, var(--bt-accent) 40%, var(--bt-line-2));
  box-shadow: 0 3px 12px rgba(0, 0, 0, 0.07);
  transform: none;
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
`;var ne=(e,t,n)=>(0,C.createElement)("button",{type:"button",onClick:t,...n},e);function Ra({embedded:e,children:t,...n}){return(0,C.createElement)("section",{className:"wb-shell","aria-label":o("Work board"),"data-embedded":e||void 0,...n},(0,C.createElement)("style",null,ct),t)}function La({tabs:e,counts:t,selected:n,onSelect:r,onCreate:l,readOnly:i,onClose:u,children:d}){return(0,C.createElement)("header",{className:"wb-head"},(0,C.createElement)("div",{className:"wb-head-left"},(0,C.createElement)("h1",null,o("Work board")),(0,C.createElement)("nav",{className:"wb-tabs"},...Object.entries(e).map(([w,x])=>ne([(0,C.createElement)("span",{key:"t"},o(x)),(0,C.createElement)("span",{key:"c",className:"wb-tab-badge"},t?.[w]??"\u2026")],()=>r(w),{key:w,"aria-pressed":n===w})))),(0,C.createElement)("div",{className:"wb-head-right"},d,ne([(0,C.createElement)(fe,{key:"i"}),(0,C.createElement)("span",{key:"l"},o("New work item"))],l,{className:"wb-primary",disabled:i}),u?ne((0,C.createElement)(De),u,{className:"wb-icon-close","aria-label":o("Close work board")}):null))}function Ta(){return(0,C.createElement)("div",{role:"status",className:"wb-loading"},...["todo","doing","attention","review","done"].map(e=>(0,C.createElement)("div",{key:e,className:"wb-skeleton-lane","aria-hidden":!0},(0,C.createElement)("span",null),(0,C.createElement)("span",null),(0,C.createElement)("span",null))),(0,C.createElement)("span",{className:"wb-visually-hidden"},o("Loading\u2026")))}function Ma({fresh:e,onCreate:t,readOnly:n,onClear:r}){return(0,C.createElement)("div",{className:"wb-empty-state"},(0,C.createElement)("span",null,e?o("No work items yet"):o("No matching work items")),e?ne(o("Create the first work item"),t,{className:"wb-btn",disabled:n}):ne(o("Clear filters"),r,{className:"wb-btn"}))}function Ba({panel:e,id:t,wide:n,toggleWidth:r,onClose:l,meta:i,children:u}){let d=o(n?"Collapse panel":"Expand panel");return(0,C.createElement)("section",{className:"wb-detail",ref:e,role:"dialog",tabIndex:-1,"aria-label":t?o("Work item {id}",{id:t}):o("Work item"),"data-wide":n||void 0},(0,C.createElement)("header",null,(0,C.createElement)("div",{className:"wb-detail-head-meta"},i),(0,C.createElement)("div",{className:"wb-detail-head-tools"},r?ne((0,C.createElement)(de,{kind:n?"collapse":"expand"}),r,{className:"wb-icon-btn wb-expand",title:d,"aria-label":d,"aria-pressed":n}):null,ne((0,C.createElement)(De),l,{className:"wb-icon-close","aria-label":o("Close")}))),(0,C.createElement)("div",{className:"wb-detail-scroll"},u))}var g=ie(se(),1);var Ot={todo:"",doing:"doing",attention:"attention",review:"review"};function Pt(e){let t=new Set;if(!e)return t;if(e.source==="draft"&&!["archived","duplicate"].includes(e.mark))for(let r of["todo","doing","attention","review","done"])r!==e.phase&&t.add(r);return e.phase==="review"&&!["run","room"].includes(e.source)&&t.add("done").add("todo"),e.lifecycleState==="planned"&&t.add("doing"),e.phase==="attention"&&(e.lifecycleState==="blocked"||e.mark==="failed")&&t.add("doing"),e.phase==="done"&&(e.source==="draft"||e.lifecycleState)&&t.add("todo"),t.delete(e.phase),t}function Wa(e,t){let n=l=>e.actions?.includes(l),r=e.source==="draft";if(t===e.phase)return null;if(t==="doing"){if(n("dispatch"))return{form:"dispatch"};if(n("retry"))return{form:"retry"};if(r&&n("edit"))return{status:"doing"}}if(t==="done"){if(n("approve")&&e.source!=="run")return{form:"approve"};if(n("complete"))return{form:"complete"}}if(t==="todo"){if(n("reopen"))return{form:"reopen"};if(n("reject")&&e.source!=="run")return{form:"reject"};if(r&&n("edit"))return{status:""}}return(t==="attention"||t==="review")&&r&&n("edit")?{status:t}:null}function Fa({card:e,view:t,roster:n,catalog:r,selected:l,selecting:i,checked:u,onToggle:d,onOpen:w,onLabel:x,showLabels:A=!0,showHint:y=!0,readOnly:O,onDragStart:k,onDragEnd:P}){let b=A?e.labels??[]:[],p=e.dueDate?(0,g.createElement)(Te,{value:e.dueDate,phase:e.phase}):e.startDate?(0,g.createElement)(Te,{value:e.startDate,phase:e.phase,prefix:"start"}):null,B=!O&&Pt(e).size>0;return(0,g.createElement)("div",{key:e.id,className:i?"wb-select-card":"wb-card-slot"},i?(0,g.createElement)("input",{type:"checkbox","aria-label":o("Select")+" "+e.id,checked:u,onChange:()=>d(e)}):null,(0,g.createElement)("button",{type:"button",className:"wb-card","data-work-id":e.id,"data-phase":e.phase,"data-selected":l||void 0,"aria-current":l?"true":void 0,draggable:B&&!i,onDragStart:R=>{R.dataTransfer.setData("application/x-godbot-work",e.id),R.dataTransfer.effectAllowed="move",k?.(e)},onDragEnd:()=>P?.(),onClick:R=>{if(i)return d(e);let T=R.target.closest?.("[data-label]")?.dataset.label;if(T&&x)return x(T);w(e.id)}},(0,g.createElement)("span",{className:"wb-card-title"},e.title),(0,g.createElement)("span",{className:"wb-card-labels"},(0,g.createElement)(lt,{phase:e.phase,label:dt(e,r)}),(0,g.createElement)(st,{priority:e.priority}),...b.slice(0,6).map(R=>(0,g.createElement)(ot,{key:R,label:R})),b.length>6?(0,g.createElement)("span",{className:"wb-chip"},"+"+(b.length-6)):null),y&&e.hint?(0,g.createElement)("span",{className:"wb-hint"},le(e.hint)):null,(0,g.createElement)("span",{className:"wb-card-foot"},(0,g.createElement)("span",{className:"wb-card-meta"},(0,g.createElement)("span",{className:"wb-card-id"},e.id),p,e.children?(0,g.createElement)("span",{className:"wb-card-count",title:o("Subtasks")},(0,g.createElement)(de,{kind:"subtasks"}),e.children.done+"/"+e.children.total):null,e.comments?(0,g.createElement)("span",{className:"wb-card-count",title:o("Comments")},(0,g.createElement)(de,{kind:"comments"}),e.comments):null),(0,g.createElement)(it,{target:e,view:t,roster:n,size:18}))))}function Wt({phase:e,busy:t,onCreate:n,onCancel:r}){let[l,i]=(0,g.useState)(""),u=(0,g.useRef)(null);return(0,g.useEffect)(()=>{u.current?.focus()},[]),(0,g.createElement)("form",{className:"wb-quick-create",onSubmit:async d=>{d.preventDefault();let w=l.trim();!w||t||await n(w)&&(i(""),u.current?.focus())}},(0,g.createElement)("input",{ref:u,value:l,maxLength:160,required:!0,"aria-label":o("Title of the new work item in {list}",{list:o(be[e])}),placeholder:o("Enter a title"),onChange:d=>i(d.target.value),onKeyDown:d=>{d.key==="Escape"&&(d.stopPropagation(),r())}}),(0,g.createElement)("div",{className:"wb-quick-actions"},(0,g.createElement)("button",{type:"submit",className:"wb-primary",disabled:t||!l.trim()},o("Create work item")),(0,g.createElement)("button",{type:"button",className:"wb-btn",onClick:r},o("Cancel"))))}function Ft({column:e,layout:t,collapsed:n,toggle:r,renderCard:l,more:i,readOnly:u,busy:d,quick:w,setQuick:x,onCreate:A,drag:y,onDrop:O}){let{phase:k}=e,P=o(be[k]??k),b=(0,g.useRef)(null),p=(0,g.useRef)(null),B=(0,g.useRef)(!1),[R,T]=(0,g.useState)(!1);(0,g.useEffect)(()=>{if(n||!e.next||!p.current||typeof IntersectionObserver>"u")return;let q=new IntersectionObserver(j=>{!j.some($=>$.isIntersecting)||B.current||(B.current=!0,Promise.resolve(i(e)).finally(()=>{B.current=!1}))},{root:t==="board"?b.current:null,rootMargin:"120px"});return q.observe(p.current),()=>q.disconnect()},[n,e,i,t]);let N=y?y.targets.has(k)?"allowed":y.card.phase===k?void 0:"blocked":void 0,G=!u&&Object.hasOwn(Ot,k);return(0,g.createElement)("section",{className:"wb-lane","data-phase":k,"data-collapsed":n||void 0,"data-drop":N,"data-over":R&&N==="allowed"||void 0,"aria-label":P,onDragOver:q=>{N==="allowed"&&q.dataTransfer.types.includes("application/x-godbot-work")&&(q.preventDefault(),q.dataTransfer.dropEffect="move",R||T(!0))},onDragLeave:q=>{q.currentTarget.contains(q.relatedTarget)||T(!1)},onDrop:q=>{T(!1),O(q,k)}},(0,g.createElement)("header",{className:"wb-lane-head"},(0,g.createElement)("button",{type:"button",className:"wb-lane-toggle","aria-expanded":!n,"aria-label":o(n?"Expand {name}":"Collapse {name}",{name:P}),onClick:()=>r(k)},(0,g.createElement)(de,{kind:"chevron"})),(0,g.createElement)("h2",null,(0,g.createElement)("span",{className:"wb-lane-glyph","aria-hidden":!0},at[k]),(0,g.createElement)("span",{className:"wb-lane-name"},P)),(0,g.createElement)("span",{className:"wb-lane-count",title:o("{count} work items",{count:e.total})},e.total),G&&!n?(0,g.createElement)("button",{type:"button",className:"wb-lane-add","aria-label":o("Add a work item to {list}",{list:P}),title:o("Add a work item to {list}",{list:P}),"aria-expanded":w===k,onClick:()=>x(w===k?null:k)},(0,g.createElement)(fe)):null),n?null:(0,g.createElement)("div",{className:"wb-lane-cards",ref:b},w===k?(0,g.createElement)(Wt,{phase:k,busy:d,onCreate:q=>A(k,q),onCancel:()=>x(null)}):null,...e.items.map(l),!e.items.length&&w!==k?(0,g.createElement)("p",{className:"wb-lane-empty"},o("No work items")):null,e.next?(0,g.createElement)("div",{ref:p,className:"wb-lane-sentinel"},(0,g.createElement)("button",{type:"button",className:"wb-btn wb-btn-soft",onClick:()=>i(e)},o("Load more"))):null))}function Ua({columns:e,layout:t,collapsed:n,toggle:r,renderCard:l,more:i,readOnly:u,busy:d,onCreate:w,drag:x,onDrop:A}){let[y,O]=(0,g.useState)(null);return(0,g.createElement)("div",{className:"wb-lanes","data-layout":t},...e.map(k=>(0,g.createElement)(Ft,{key:k.phase,column:k,layout:t,collapsed:!!n[k.phase],toggle:r,renderCard:l,more:i,readOnly:u,busy:d,quick:y,setQuick:O,onCreate:w,drag:x,onDrop:A})))}var Me=8e3,pt=2*1024*1024,bt=5,ut=["\u{1F44D}","\u2764\uFE0F","\u{1F389}","\u{1F440}","\u2705","\u{1F64F}"],wt={started:"Started work",progress:"Progress update",blocked:"Blocker",reported:"Submitted for review"},mt=(e,t)=>e.activity&&e.body?t(e.body):e.body;function ue(e,t){for(let n of e)switch(n.type){case"text":n.tokens?ue(n.tokens,t):n.escaped||t(n.raw);break;case"blockquote":case"paragraph":case"heading":case"em":case"strong":case"del":ue(n.tokens??[],t);break;case"list":for(let r of n.items)ue(r.tokens,t);break;case"table":for(let r of[...n.header,...n.rows.flat()])ue(r.tokens,t);break}}function Ut(e,t){let n=new Set,r=!1,l=!1;return ue(_e(e),i=>{let u=Ye(i,t).filter(d=>!/^[\p{L}\p{N}_-]/u.test(i.slice(d.end))&&!["\\","@"].includes(i[d.start-1]));for(let d of u)r=!0,d.bot&&n.add(d.bot.id);for(let d of i.matchAll(/(?<![\w./\\@])@([\p{L}\p{N}_-]+)/gu)){let w=d[1].toLowerCase();/^[\\/]/.test(i.slice(d.index+d[0].length))||u.some(x=>x.start===d.index)||(r=!0,["you","user","\u6211","\u7528\u6237"].includes(w)||(l=!0))}}),{ids:[...n],addressed:r,unmatched:l}}function xt(e,t,{parent:n,root:r,assignee:l,quiet:i,editing:u=!1}={}){let d=Ut(e,t),w=u?null:n?n.deleted?null:n.botId||r?.continuation:l,x=!d.addressed&&t.some(y=>y.id===w)?w:null;return{ids:i?[]:d.addressed?d.ids:x?[x]:[],mentions:d.ids,unmatched:d.unmatched}}function gt(e,t,n){let r=/(?:^|[^\w./\\@])@([^@\n,，。;；!?！？()[\]<>]*?)$/u.exec(e.slice(0,t));if(!r||/\s$/.test(r[1]))return null;let l=r[1].toLowerCase(),i=n.filter(u=>u.name.toLowerCase().includes(l)).slice(0,8);return i.length?{start:t-r[1].length-1,end:t,options:i}:null}function ht(e,t,n){let r="@"+n.name+" ";return{body:e.slice(0,t.start)+r+e.slice(t.end),cursor:t.start+r.length}}var ft={queued:"Queued",sending:"Sending",sent:"Waiting for Bot to read",running:"Working",waiting:"Waiting for a report",answered:"Replied",unavailable:"Bot unavailable",terminal:"Native terminal in use",failed:"Failed",stopped:"Stopped",unknown:"Receipt needs checking",cancelled:"Cancelled"},vt=(e,t)=>"#/godbot/work/"+e+"/comment/"+t,kt={queue:"Run after this turn",steer:"Add to this run",restart:"Stop and start a new run",note:"Do not run"};function ve(e,t){let n=[],r=t.trim();if(!r)return n;let l=-1;for(;(l=e.indexOf(r,l+1))!==-1;)n.push({start:l,end:l+r.length,quote:r});return n}var V=ie(se(),1);function yt({call:e,subscribe:t,id:n,active:r,online:l,focus:i,requestId:u}){let[d,w]=(0,V.useState)(null),[x,A]=(0,V.useState)(null),[y,O]=(0,V.useState)(null),[k,P]=(0,V.useState)(null),[b,p]=(0,V.useState)(null),[B,R]=(0,V.useState)(null),[T,N]=(0,V.useState)(null),[G,q]=(0,V.useState)(!1),[j,$]=(0,V.useState)(l),_=(0,V.useRef)(0),Q=(0,V.useRef)(null),H=(0,V.useRef)(null),W=(0,V.useCallback)(async()=>{if(!r||!l)return;let F=++_.current;try{let[I,D]=await Promise.all([e("board-discussion",{id:n,before:k,focus:i||y}),y?e("board-discussion",{id:n,thread:y,before:b,focus:i}):Promise.resolve(null)]);if(F!==_.current)return;w(I),A(D),$(!0),R(null),i&&I.focusThread&&Q.current!==i&&(Q.current=i,I.focusThread!==i&&(p(null),O(I.focusThread)))}catch(I){if(F!==_.current)return;$(!1),I?.code==="bot/not-found"&&(w(null),A(null)),R(I?.message??String(I))}},[r,l,e,n,k,b,y,i]);(0,V.useEffect)(()=>{if(!r||!l)return;let F,D=t?.((v,f)=>{v!=="hello"&&v!=="revision"&&!(v==="work-board-discussion"&&f?.id===n)||F||(F=setTimeout(()=>{F=void 0,W()},90))});return W(),()=>{_.current++,D?.(),clearTimeout(F)}},[r,l,t,n,W]);let Z=F=>{y!==F&&(A(null),p(null),O(F))};async function X(F,I){if(H.current?.busy||!l||!j||d?.readOnly)return null;let D=JSON.stringify(F),v=H.current?.key===D?{...H.current,busy:!0}:{key:D,id:u(),busy:!0};H.current=v,q(!0),N(null);try{let f=await e("board-comment",{...F,id:n,requestId:v.id});return H.current=null,I&&Z(I),F.op==="post"&&(I?p(null):P(null)),f}catch(f){return N(f?.message??String(f)),f?.code==="bot/stale"&&W(),null}finally{H.current===v&&(v.busy=!1),q(!1),W()}}return{roots:d,replies:x?.root?.id===y?x:null,threadId:y,rootBefore:k,replyBefore:b,setRootBefore:P,setReplyBefore:p,openThread:Z,busy:G,reachable:j,readError:B,writeError:T,load:W,write:X}}var s=ie(se(),1);var S=(e,t,n)=>(0,s.createElement)("button",{type:"button",onClick:t,...n},e),Ht=e=>new Date(e).toLocaleString(He(),{dateStyle:"short",timeStyle:"short"}),we=e=>e.author??o("You");function Vt({entry:e,roster:t,chosen:n,onQuote:r,children:l}){return(0,s.createElement)("article",{className:"wb-comment","data-board-comment":e.id,"data-linked":n||void 0,"data-reply":!!e.parentId||void 0,"aria-label":e.deleted?o("Deleted comment"):o("Comment by {name}",{name:we(e)})},(0,s.createElement)("div",{className:"wb-comment-head"},e.authorType==="bot"&&e.botId?(0,s.createElement)(pe,{bot:t?.byId?.[e.botId]??{id:e.botId,name:we(e)},size:22}):(0,s.createElement)("span",{className:"wb-comment-avatar","aria-hidden":!0,"data-bot":e.authorType==="bot"},e.deleted?"\u2013":Array.from(we(e))[0]),(0,s.createElement)("strong",null,e.deleted?o("Deleted comment"):we(e)),e.activity?(0,s.createElement)("small",null,o(wt[e.activity])):null,(0,s.createElement)("time",{dateTime:new Date(e.createdAt).toISOString()},Ht(e.createdAt)),e.editedAt?(0,s.createElement)("small",null,o("Edited")):null,e.resolvedAt?(0,s.createElement)("small",{className:"wb-comment-resolved"},o("Resolved")):null),e.parent&&e.parentId!==e.rootId?(0,s.createElement)("p",{className:"wb-comment-quote"},e.parent.deleted?o("Deleted comment"):(e.parent.author??o("You"))+" \xB7 "+e.parent.excerpt):null,e.body?(0,s.createElement)("div",{className:"wb-comment-body",onMouseUp:r},(0,s.createElement)($e,{text:mt(e,le),labels:Ve(),variant:"compact"})):null,...(e.annotations??[]).map((i,u)=>(0,s.createElement)("blockquote",{key:u,className:"wb-annotation"},(0,s.createElement)("pre",null,i.quote),(0,s.createElement)("p",null,i.note))),l)}function _t({inputRef:e,...t}){return(0,s.createElement)("textarea",{ref:e,rows:3,maxLength:Me,placeholder:o("Write a comment\u2026"),"aria-label":o("Comment"),...t})}var ce=()=>({body:"",parent:null,edit:null,files:[],keep:[],quiet:!1}),Gt=()=>crypto.randomUUID(),Be=[];async function $t(e){let t=await new Promise((n,r)=>{let l=new FileReader;l.onload=()=>n(String(l.result).split(",")[1]),l.onerror=()=>r(new Error(o("Could not read the attachment."))),l.readAsDataURL(e)});return{name:e.name,mime:e.type,size:e.size,data:t}}var Nt=e=>typeof e=="number"?e:Date.parse(e)||0,It=[];function an({id:e,active:t,offline:n,focus:r,subscribe:l,openExecution:i,openRun:u,openComment:d,createSubtask:w,quote:x,roster:A,history:y=It,filter:O="comments",order:k="asc",renderNote:P}){let b=yt({call:Ae,subscribe:l,id:e,active:t,online:!0,focus:r,requestId:Gt}),[p,B]=(0,s.useState)(ce),[R,T]=(0,s.useState)([]),[N,G]=(0,s.useState)(null),[q,j]=(0,s.useState)({});(0,s.useEffect)(()=>{x&&t&&G({source:x.text??"",quote:x.quote??"",note:"",start:x.start,end:x.end})},[x,t]);let[$,_]=(0,s.useState)(null),[Q,H]=(0,s.useState)(null),[W,Z]=(0,s.useState)(r),[X,F]=(0,s.useState)({start:0,end:0}),[I,D]=(0,s.useState)(0),[v,f]=(0,s.useState)(null),[J,L]=(0,s.useState)(!1),[ee,me]=(0,s.useState)(null),te=(0,s.useRef)(null),qe=(0,s.useRef)(null),je=(0,s.useRef)(null),xe=(0,s.useId)(),ae=b.roots?.bots??Be,Ee=b.replies?.root??b.roots?.entries.find(a=>a.id===p.parent?.rootId),ge=(0,s.useMemo)(()=>xt(p.body,ae,{parent:p.parent,root:Ee,assignee:b.roots?.assignee,quiet:p.quiet,editing:!!p.edit}),[p.body,ae,p.parent,Ee,b.roots?.assignee,p.quiet,p.edit]),re=ge.ids.filter(a=>!p.edit?.runs.some(h=>h.botId===a)),E=n||!b.roots||!b.reachable||b.roots.readOnly||b.busy||J,ke=v&&X.start===X.end?gt(p.body,X.start,ae):null,oe=E?Be:v==="button"?ae:ke?.options??Be,K=oe[I]??oe[0],ye=a=>`${xe}-${a.id}`;(0,s.useEffect)(()=>{if(!t||!W)return;let a=je.current?.querySelector('[data-board-comment="'+W+'"]');a&&(a.scrollIntoView({block:"nearest"}),Z(null))},[t,W,b.roots,b.replies]);function Oe(){requestAnimationFrame(()=>te.current?.focus())}function Pe(a){B(h=>({...h.edit?ce():h,parent:a})),f(null),b.openThread(a.rootId),Oe()}function St(a){B({...ce(),body:a.body,edit:a,keep:a.attachments,quiet:a.quiet}),f(null),Oe()}function We(a){let h=ke??X,m=!ke&&/[\p{L}\p{N}_./\\@]$/u.test(p.body.slice(0,h.start))?" ":"",z=ht(p.body,h,a);if(z.body.length+m.length>Me)return;let U=z.body.slice(0,h.start)+m+z.body.slice(h.start),Y=z.cursor+m.length;B(Ce=>({...Ce,body:U})),f(null),requestAnimationFrame(()=>{te.current?.focus(),te.current?.setSelectionRange(Y,Y),F({start:Y,end:Y})})}function Ne(a){F({start:a.selectionStart,end:a.selectionEnd})}async function zt(a){let h=[...a],m=[...p.keep,...p.files,...h];if(h.length){if(m.length>bt||m.reduce((z,U)=>z+U.size,0)>pt){_(o("Attach up to five files totaling 2 MB."));return}L(!0),_(null);try{let z=await Promise.all(h.map($t));B(U=>({...U,files:[...U.files,...z]}))}catch(z){_(z.message)}finally{L(!1)}}}async function Ct(a,h){_(null);try{let m=await Ae("board-comment-file",{id:e,commentId:a.id,fileId:h.id}),z=Uint8Array.from(atob(m.bytes),Ce=>Ce.charCodeAt(0)),U=URL.createObjectURL(new Blob([z],{type:"application/octet-stream"})),Y=document.createElement("a");Y.download=m.name,Y.href=U,Y.click(),setTimeout(()=>URL.revokeObjectURL(U),1e3)}catch(m){_(m.message)}}function Fe(a,h=""){Pe(a),G({commentId:a.id,source:a.body,quote:h,note:""})}function Dt(){let a=N.start!==void 0?{start:N.start,end:N.end,quote:N.quote}:ve(N.source,N.quote)[0];!a||!N.note.trim()||(T(h=>[...h,{...a,note:N.note,commentId:N.commentId}]),G(null))}async function At(a){if(a.preventDefault(),E||!(p.body.trim()||p.files.length||p.keep.length||R.length))return;_(null);let h=await b.write({op:p.edit?"edit":"post",commentId:p.edit?.id,expectedRevision:p.edit?.revision,parentId:p.parent?.id,body:p.body,files:p.files,keepFiles:p.keep.map(m=>m.id),quiet:p.quiet,targets:re,...R.length?{annotations:R}:{},...Object.keys(q).length?{modes:q}:{}},p.parent?.rootId??(p.edit?.parentId?p.edit.rootId:null));h&&(B(ce()),j({}),T([]),G(null),Z(h.commentId),f(null))}let Ie=(a,h)=>H(m=>m?.id===a&&m.kind===h?null:{id:a,kind:h});function Ue(a){let h=Q?.id===a.id?Q.kind:null;return(0,s.createElement)(Vt,{key:a.id,entry:a,roster:A,chosen:r===a.id,onQuote:m=>{let z=window.getSelection();if(E||!z||z.isCollapsed||!m.currentTarget.contains(z.anchorNode)||!m.currentTarget.contains(z.focusNode))return;let U=z.toString().trim();U&&ve(a.body,U).length&&Fe(a,U)}},a.conclusion&&S(o("Conclusion")+" \xB7 "+a.conclusion.excerpt,()=>d(a.conclusion.id)),a.attachments.length?(0,s.createElement)("div",{className:"wb-comment-tools"},...a.attachments.map(m=>S(m.name,()=>{Ct(a,m)},{key:m.id,title:o("Download attachment")}))):null,a.runs.length||a.unmatched?(0,s.createElement)("div",{className:"wb-comment-runs","aria-label":o("Comment executions")},...a.runs.map(m=>(0,s.createElement)("div",{className:"wb-comment-run",key:m.id},(0,s.createElement)("span",null,(m.name??o("Bot"))+" \xB7 "+o(ft[m.state]??"Unknown")),m.reason?(0,s.createElement)("small",null,le(m.reason)):null,u?S(o("View run"),()=>u(m.id)):m.sessionId?S(o("Open execution conversation"),()=>i(m)):null)),a.unmatched?(0,s.createElement)("small",null,o("An @mention did not match an available Bot.")):null):null,(0,s.createElement)("div",{className:"wb-comment-tools"},a.conversation?S(o("Open execution conversation"),()=>i(a.conversation)):null,...a.reactions.map(m=>S(m+" 1",()=>b.write({op:"react",commentId:a.id,emoji:m,active:!1}),{key:m,"aria-pressed":!0,disabled:E,title:o("Remove reaction")})),!a.deleted&&S(o("Reply"),()=>Pe(a),{disabled:E}),!a.deleted&&S(o("React"),()=>Ie(a.id,"reaction"),{disabled:E,"aria-expanded":h==="reaction"}),!!a.replyCount&&S(o("Replies ({count})",{count:a.replyCount}),()=>b.openThread(b.threadId===a.id?null:a.id),{"aria-expanded":b.threadId===a.id}),S(ee===a.id?o("Copied"):o("Copy comment link"),async()=>{_(null);try{let m=new URL(location.href);m.hash=vt(e,a.id),await Ge(m.href),me(a.id)}catch(m){_(m.message)}}),!a.deleted&&S("\u22EF",()=>Ie(a.id,"menu"),{disabled:E,"aria-label":o("Comment actions"),"aria-expanded":h==="menu"})),h==="reaction"?(0,s.createElement)("div",{className:"wb-comment-tools","aria-label":o("Choose a reaction")},...ut.map(m=>S(m,async()=>{await b.write({op:"react",commentId:a.id,emoji:m,active:!a.reactions.includes(m)})&&H(null)},{key:m,disabled:E,"aria-pressed":a.reactions.includes(m)}))):null,h==="menu"?(0,s.createElement)("div",{className:"wb-comment-tools"},a.authorType==="person"&&S(o("Edit comment"),()=>{St(a),H(null)},{disabled:E}),a.authorType==="person"&&S(o("Delete comment"),()=>Ie(a.id,"delete"),{disabled:E}),a.body&&S(o("Annotate text"),()=>Fe(a),{disabled:E}),w?S(o("Create subtask from comment"),()=>w(a),{disabled:E}):null,a.parentId&&S(o("Mark as conclusion"),async()=>{await b.write({op:"resolve",commentId:a.rootId,resolved:!0,conclusionId:a.id},a.rootId)&&H(null)},{disabled:E}),!a.parentId&&S(o(a.resolvedAt?"Reopen thread":"Resolve thread"),async()=>{await b.write({op:"resolve",commentId:a.id,resolved:!a.resolvedAt})&&H(null)},{disabled:E})):null,h==="delete"?(0,s.createElement)("div",{className:"wb-comment-tools",role:"group","aria-label":o("Delete this comment?")},(0,s.createElement)("span",null,o("Delete this comment?")),S(o("Delete"),async()=>{await b.write({op:"delete",commentId:a.id,expectedRevision:a.revision})&&((p.edit?.id===a.id||p.parent?.id===a.id)&&B(ce()),H(null))},{disabled:E}),S(o("Cancel"),()=>H(null))):null)}let Se=b.roots?.entries??[],he=Se.map(a=>Nt(a.createdAt)),Rt=b.roots?.next&&he.length?Math.min(...he):-1/0,Lt=b.rootBefore&&he.length?Math.max(...he):1/0,Tt=rt(Se),Mt=O==="comments"||!P?[]:y.filter(a=>O==="history"?!0:a.at>=Rt&&a.at<=Lt&&!Tt(a)),ze=[...O==="history"?[]:Se.map((a,h)=>({at:Nt(a.createdAt),index:h,entry:a})),...Mt.map((a,h)=>({at:a.at,index:h-1e6,note:a}))].sort((a,h)=>a.at-h.at||a.index-h.index);return k==="desc"&&ze.reverse(),(0,s.createElement)("section",{className:"wb-discussion",ref:je,hidden:!t,"aria-label":o("Discussion"),"data-order":k},b.readError||b.writeError||$?(0,s.createElement)("p",{className:"wb-discussion-error",role:"alert"},le($||b.writeError||b.readError)," ",S(o("Refresh"),b.load)):null,r&&b.roots&&!b.roots.focusFound?(0,s.createElement)("p",null,o("The linked comment is unavailable.")):null,b.roots?null:(0,s.createElement)("p",null,o("Loading\u2026")),b.roots&&!ze.length?(0,s.createElement)("p",{className:"wb-discussion-empty"},o(y===It||O==="comments"?"No comments yet.":"No activity yet.")):null,O!=="history"?(0,s.createElement)("div",{className:"wb-comment-tools"},b.rootBefore&&S(o("Latest comments"),()=>b.setRootBefore(null)),b.roots?.next&&S(o("Earlier comments"),()=>b.setRootBefore(b.roots.next))):null,...ze.map(a=>a.note?P(a.note):(0,s.createElement)("div",{className:"wb-thread",key:a.entry.id},Ue(a.entry),b.threadId===a.entry.id?(0,s.createElement)("div",{className:"wb-replies"},(0,s.createElement)("div",{className:"wb-comment-tools"},b.replyBefore&&S(o("Latest replies"),()=>b.setReplyBefore(null)),b.replies?.next&&S(o("Earlier replies"),()=>b.setReplyBefore(b.replies.next))),...(b.replies?.entries??[]).map(Ue)):null)),(0,s.createElement)("form",{className:"wb-comment-composer",onSubmit:At},N?(0,s.createElement)("section",{className:"wb-annotation"},N.source?(0,s.createElement)("details",null,(0,s.createElement)("summary",null,o("Source text")),(0,s.createElement)("pre",null,N.source)):null,(0,s.createElement)("label",{className:"wb-field"},o("Quoted text"),(0,s.createElement)("textarea",{value:N.quote,rows:2,readOnly:N.start!==void 0,onChange:a=>G({...N,quote:a.target.value})})),(0,s.createElement)("label",{className:"wb-field"},o("Annotation"),(0,s.createElement)("textarea",{value:N.note,rows:2,maxLength:2e3,onChange:a=>G({...N,note:a.target.value})})),S(o("Add annotation"),Dt,{disabled:E||R.length>=20||!N.note.trim()||N.start===void 0&&!ve(N.source,N.quote).length}),S(o("Cancel"),()=>G(null))):null,...R.map((a,h)=>(0,s.createElement)("blockquote",{key:h,className:"wb-annotation"},(0,s.createElement)("pre",null,a.quote),(0,s.createElement)("p",null,a.note),S(o("Remove annotation"),()=>T(m=>m.filter((z,U)=>U!==h))))),p.edit||p.parent?(0,s.createElement)("div",{className:"wb-comment-target"},p.edit?o("Edit comment"):o("Reply to {name}",{name:we(p.parent)}),S(o("Cancel"),()=>{B(ce()),f(null),T([]),G(null),j({})})):null,(0,s.createElement)("div",{className:"wb-comment-address",onBlur:a=>{a.currentTarget.contains(a.relatedTarget)||f(null)}},(0,s.createElement)(_t,{inputRef:te,value:p.body,disabled:E,"aria-autocomplete":"list","aria-controls":K?xe:void 0,"aria-activedescendant":K?ye(K):void 0,onChange:a=>{B({...p,body:a.target.value}),Ne(a.target),D(0),f(a.nativeEvent.isComposing?null:"typing")},onCompositionEnd:()=>f("typing"),onSelect:a=>Ne(a.target),onKeyDownCapture:a=>{if(!(!K||a.nativeEvent.isComposing))if(a.key==="Escape")f(null),a.stopPropagation();else if(a.key==="ArrowDown"||a.key==="ArrowUp"){a.preventDefault();let h=oe.length,m=(oe.indexOf(K)+(a.key==="ArrowDown"?1:h-1))%h;D(m),document.getElementById(ye(oe[m]))?.scrollIntoView({block:"nearest"})}else a.key==="Enter"&&!a.shiftKey&&(a.preventDefault(),We(K))}}),S([o("Mention a Bot"),(0,s.createElement)(Qe,{key:"chevron"})],()=>{te.current&&Ne(te.current),D(0),f(v==="button"?null:"button"),te.current?.focus()},{className:"wb-mention-trigger",disabled:E||!ae.length,"aria-haspopup":"listbox","aria-expanded":!!K,"aria-controls":K?xe:void 0}),K?(0,s.createElement)("div",{className:"wb-mention-options",id:xe,role:"listbox","aria-label":o("Mention a Bot")},...oe.map(a=>S([(0,s.createElement)(pe,{key:"mark",bot:A?.byId?.[a.id]??a,size:20}),(0,s.createElement)("span",{key:"name",className:"wb-mention-name"},"@"+a.name)],()=>We(a),{key:a.id,id:ye(a),role:"option","aria-selected":a.id===K.id,tabIndex:-1,onMouseDown:h=>h.preventDefault()}))):null),p.files.length||p.keep.length?(0,s.createElement)("div",{className:"wb-comment-tools"},...[...p.keep,...p.files].map((a,h)=>S(a.name+" \xD7",()=>B(m=>({...m,keep:m.keep.filter(z=>z!==a),files:m.files.filter(z=>z!==a)})),{key:a.id??h,disabled:E,title:o("Remove attachment")}))):null,!p.quiet&&(re.length||ge.unmatched)?(0,s.createElement)("div",{className:"wb-comment-preview","aria-live":"polite"},re.length?o("Will wake {names}",{names:ae.filter(a=>re.includes(a.id)).map(a=>a.name).join(", ")}):null,re.length&&ge.unmatched?" \xB7 ":null,ge.unmatched?o("An @mention did not match an available Bot."):null):null,p.quiet?null:re.map(a=>{let h=b.roots?.activeRuns?.[a];if(!h)return null;let m=p.files.length||p.keep.length;return(0,s.createElement)("label",{key:a,className:"wb-field"},ae.find(z=>z.id===a)?.name,(0,s.createElement)("select",{value:q[a]?.mode??"queue",disabled:E,onChange:z=>{let U=z.target.value;j(Y=>({...Y,[a]:{mode:U,runId:h.runId,turnId:h.turnId}}))}},...Object.entries(kt).filter(([z])=>z!=="steer"||h.steer&&!m).map(([z,U])=>(0,s.createElement)("option",{key:z,value:z},o(U)))))}),(0,s.createElement)("div",{className:"wb-comment-tools"},(0,s.createElement)("input",{ref:qe,hidden:!0,type:"file",multiple:!0,onChange:a=>{zt(a.target.files),a.target.value=""}}),S(o("Attach files"),()=>qe.current?.click(),{disabled:E}),(0,s.createElement)("label",null,(0,s.createElement)("input",{type:"checkbox",checked:p.quiet,disabled:E,onChange:a=>B({...p,quiet:a.target.checked})})," ",o("Comment without waking Bots")),(0,s.createElement)("button",{className:"wb-primary",disabled:E||!(p.body.trim()||p.files.length||p.keep.length||R.length)},o(p.edit?"Save changes":p.parent?"Send reply":"Post comment")))))}export{be as a,Jt as b,Qt as c,Kt as d,Yt as e,Xt as f,at as g,Zt as h,ea as i,ta as j,aa as k,na as l,ra as m,oa as n,Re as o,sa as p,qt as q,la as r,da as s,ca as t,pa as u,ba as v,ua as w,wa as x,ot as y,de as z,it as A,st as B,lt as C,dt as D,Te as E,ka as F,ya as G,Na as H,Ra as I,La as J,Ta as K,Ma as L,Ba as M,Ot as N,Pt as O,Wa as P,Fa as Q,Ua as R,mt as S,ft as T,ve as U,yt as V,Vt as W,_t as X,an as Y};
