import{$ as xs,$a as Ti,A as es,Aa as oi,Ab as zi,B as Vt,Ba as ai,Bb as $i,C as ts,Ca as ri,D as go,Da as si,E as ns,Ea as ii,F as os,Fa as li,G as as,Ga as ci,H as rs,Ha as di,I as mo,Ia as ui,Ja as Ht,K as cs,Ka as pi,La as bi,Ma as gi,Na as mi,O as fo,Oa as fi,Pa as hi,Q as ds,Qa as vi,R as us,Ra as wi,S as ps,Sa as yi,T as bs,Ta as xi,U as gs,Ua as ki,V as ms,W as fs,Wa as Si,X as hs,Xa as Ni,Y as vs,Ya as Ln,Z as ws,Za as Ci,_ as ys,_a as On,a as xa,aa as Ds,ab as Ei,b as Nn,bb as wo,c as ka,cb as Ii,d as Sa,db as Ai,e as Na,eb as yo,f as Ca,fa as _s,g as ja,ga as js,h as ar,ha as zs,hb as Oi,i as rr,ia as $s,ib as ko,j as uo,ja as Fs,jb as dn,k as zt,ka as Us,l as Et,la as qs,m as sr,ma as Ws,n as lr,na as Gs,o as dr,oa as vo,p as ur,pa as Vs,q as Wr,qa as Hs,r as Gr,ra as Ks,s as Vr,sa as Js,t as Hr,ta as Ys,tb as Bi,u as Kr,ua as Qs,ub as Pi,v as Jr,va as Xs,w as Yr,wa as Zs,x as Qr,xa as ei,y as Xr,ya as ti,yb as Di,z as Zr,za as ni,zb as So}from"./chunk-XRRANF2G.js";import{a as Tt,b as Za,c as er,h as tr,j as ln,l as nr,n as or,o as co,p as ho,q as Ms}from"./chunk-K7J66GUO.js";import{A as Li,D as Bt,E as No,F as Co,G as Mi,H as _i,L as ji,M as Pt,N as Pn,O as kt,b as tn,c as Ta,d as Rt,e as Bs,h as Ps,p as Ri,t as Re,u as je,v as yt,w as xo,x as pt,y as $t,z as Bn}from"./chunk-2GBE3POS.js";import{a as Tn,d as _a,e as ro,f as so}from"./chunk-Q7ESSNCL.js";import{a as aa,b as ra,c as sa}from"./chunk-IKBPLM77.js";import{a as eo,b as na,c as Zt,e as oa}from"./chunk-Z34YMIPW.js";import"./chunk-Q22WSZCA.js";import{a as cn}from"./chunk-G6SPNTZB.js";import{b as Is,d as As,f as Rs,i as Ls,k as Os}from"./chunk-MVXO6GHY.js";import{Ba as yr,Bb as zr,Ca as xr,Da as kr,Db as Rn,G as Ha,Ga as Sr,Ha as Nr,Ia as Cr,Jb as $r,K as jt,M as Ka,Ma as Tr,Oa as Er,Vb as Fr,Wa as Ir,Xb as Ur,Yb as qr,a as nn,aa as cr,b as Cn,bb as Ar,bc as ss,c as Pa,cb as Rr,cc as is,d as Da,db as Lr,e as Ma,gb as Or,hb as Br,ia as An,ib as Pr,ic as ls,ja as pr,jc as ks,ka as br,kc as Ss,lc as Ns,m as io,n as za,na as gr,nb as Dr,nc as Cs,o as rn,oc as Ts,p as $a,pa as mr,pb as bo,q as Fa,r as En,ra as fr,sa as hr,t as Ua,tb as Mr,v as lo,vb as _r,wa as vr,x as qa,xb as jr,y as Wa,ya as wr,z as Va,zc as Es}from"./chunk-XYEZJB4F.js";import{A as oo,B as ao,C as et,D as an,I as Oa,J as Ba,N as Ga,Q as Ot,R as po,T as ir,d as no,g as Ia,h as Aa,q as on,r as Ra,y as La}from"./chunk-FYOKUYXM.js";import"./chunk-MQO2GPG3.js";import{B as Qa,C as Xa,D as Gt,a as Ea,b as Lt,j as Ie,l as In,r as sn,x as Ja,z as Ya}from"./chunk-Y2HZIVDP.js";import"./chunk-6LAT5ADO.js";import{a as mt}from"./chunk-2Z6JUUGB.js";import{a as ia,f as Mt,g as _t}from"./chunk-PJPOL64T.js";import{G as ba,I as ga,Z as ma,b as kn,e as en,f as ca,fa as to,g as da,ga as Wt,ha as fa,j as ua,k as pa,na as ha,oa as Sn,pa as va,qa as wa,ra as ya}from"./chunk-MK7MLMSR.js";import{a as ta}from"./chunk-CSUJWOQ5.js";import{a as Ue,c as yn,d as N,e as la,f as xn}from"./chunk-MUTTJ6DB.js";import{b as _e}from"./chunk-6DHFEWGX.js";var B=_e(Ue(),1);var He=_e(Ue(),1);var Fi=["--bt-skin-main","--bt-skin-sidebar","--bt-skin-card"],_d=/^#([0-9a-f]{3,4}|[0-9a-f]{6}|[0-9a-f]{8})$/i,jd=/^rgba?\(\s*([\d.]+)[\s,]+([\d.]+)[\s,]+([\d.]+)(?:\s*[,/]\s*([\d.]+)(%?))?\s*\)$/i;function un(e){let t=String(e??"").trim(),o=_d.exec(t);if(o!==null){let n=o[1],r=i=>{let d=n.length<=4?n[i]+n[i]:n.slice(i*2,i*2+2);return Number.parseInt(d,16)},s=n.length===4||n.length===8?r(3)/255:1;return{r:r(0),g:r(1),b:r(2),a:s}}let a=jd.exec(t);if(a!==null){let n=a[4]===void 0?1:a[5]==="%"?Number(a[4])/100:Number(a[4]);return{r:Number(a[1]),g:Number(a[2]),b:Number(a[3]),a:Math.max(0,Math.min(1,n))}}}var Dn=e=>Math.max(0,Math.min(255,Math.round(e))).toString(16).padStart(2,"0"),Mn=({r:e,g:t,b:o},a)=>`#${Dn(e)}${Dn(t)}${Dn(o)}${Dn(a*255)}`,Ui=e=>un(e)?.a??1;function zd({main:e,sidebar:t,colors:o},{minAlpha:a=.7}={}){let n={},r=d=>Math.min(1,Math.max(d,a)),s=Ui(e),i=Ui(t);if(s<1){let d=r(s);n["--bt-skin-main"]=Mn(un(o.main)??{r:252,g:252,b:252},d),n["--bt-skin-card"]=Mn(un(o.card)??{r:255,g:255,b:255},d)}return i<1&&(n["--bt-skin-sidebar"]=Mn(un(o.sidebar)??{r:247,g:247,b:247},r(i))),n}function qi(e,t,{minAlpha:o=.7}={}){let a=e?.body;if(a===void 0)return{};let r=a.hasAttribute?.("data-ds-dark-theme")===!0?t.dark:t.light,s={main:r.bg,sidebar:r.sidebar,card:r.card},i=e.defaultView?.getComputedStyle?.(a),d=c=>{let p=i?.getPropertyValue?.(c)?.trim()??"";if(p===""||un(p)!==void 0)return p;let b=e.createElement("canvas");b.width=b.height=1;let g=b.getContext("2d");g.fillStyle=p,g.fillRect(0,0,1,1);let[h,u,S,m]=g.getImageData(0,0,1,1).data;return Mn({r:h,g:u,b:S},m/255)};return zd({main:d("--dsw-alias-bg-base"),sidebar:d("--dsw-specific-sidebar-fill"),colors:s},{minAlpha:o})}function Wi(e,t){let o=e?.body;return{apply:()=>{if(o===void 0)return;let n=t()??{};for(let r of Fi)n[r]===void 0?o.style.removeProperty(r):o.style.getPropertyValue?.(r)!==n[r]&&o.style.setProperty(r,n[r])},clear(){if(o!==void 0)for(let n of Fi)o.style.removeProperty(n)}}}var re=_e(Ue(),1);var Yi=_e(ta(),1);function To({mode:e,plain:t=!1}){return{shell:e==="bot",conversation:e==="bot"&&!t}}var Kt=["shell","conversation"];function Gi(e,t){for(let o of[...e].reverse())try{o?.()}catch(a){console.warn(`[Godbot] ${t}`,a)}}function Vi(e,{onError:t}={}){let o={shell:[],conversation:[]},a=i=>{let d=o[i];o[i]=[],Gi(d,`withdraw ${i}`)},n=i=>{let d=[];try{for(let c of e[i]())c&&d.push(c());return o[i]=d,!0}catch(c){return Gi(d,`roll back ${i}`),console.warn(`[Godbot] install ${i}`,c),t?.(i,c),!1}},r={},s={reconcile(i){r=i;for(let d of[...Kt].reverse())i[d]||a(d);for(let d of Kt)if(!(!i[d]||o[d].length>0)&&!n(d))break},remount(i,d=r){if(Kt.includes(i)){for(let c of Kt.slice(Kt.indexOf(i)+1))a(c);a(i),s.reconcile(d)}},dispose(){for(let i of[...Kt].reverse())a(i)}};return s}function Jt(e,{priority:t,key:o,id:a}){if(t===void 0)return;let n=e.filter(r=>(o===void 0||r.options?.key===o)&&(a===void 0||r.options?.id===a)).map(r=>(r.options?.priority??0)-1);return Math.min(t,...n)}var $d=Mt(()=>import("./settings-O77I6KLO.js").then(e=>({default:e.SettingsDialog}))),Fd={"settings.launcher":{kind:"single",scope:"root"},"settings.trigger":{kind:"single",scope:"root"},"settings.header":{kind:"single",scope:"root"},"settings.action":{kind:"list",scope:"root"},"settings.close":{kind:"single",scope:"root"},"settings.section":{kind:"list",scope:"root"},"settings.section.icon":{kind:"list",scope:"root",inline:!0},"settings.onboarding":{kind:"list",scope:"root"},"settings.general.item":{kind:"list",scope:"root"}},Ud=new Set(["welcome-notice"]),qd=160,Wd=2e3,Gd=800,Qi=new Set(["checking","downloading","verifying","installing"]);function Io(e){let t=e,o=new Set;return{getSnapshot:()=>t,subscribe:a=>(o.add(a),()=>o.delete(a)),set:a=>{t=typeof a=="function"?a(t):a;for(let n of[...o])n()}}}var Vd=e=>(typeof e=="function"?e():e)??"";function Eo(e,t,o,a){let n=-1,r=-1,s=[];return{getSnapshot:()=>{let i=e.getVersion(o),d=t()?.getSnapshot?.()?.revision??0;return(i!==n||d!==r)&&(n=i,r=d,s=a(e.entries(o))),s},subscribe:i=>{let d=[e.subscribe(o,i)],c=t();return typeof c?.subscribe=="function"&&d.push(c.subscribe(i)),()=>{for(let p of d)p()}}}}var Xi=(e,t)=>e.order-t.order,Hd=e=>e.map(t=>({id:t.options.id??"",order:t.options.order??0,label:Vd(t.options.label)})).sort(Xi),Zi=e=>e.map(t=>({id:t.options.id??"",order:t.options.order??0})).sort(Xi),Kd=e=>Zi(e).filter(t=>!Ud.has(t.id));function Jd(e){let t=Io({failed:!1,opening:!1}),o=!0,a=!1,n=e?.subscribe(r=>{o&&(a=!0,t.set(s=>({...s,presentation:r,failed:!1})))});return e?.status().then(r=>{o&&!a&&t.set(s=>({...s,presentation:r}))},()=>{o&&!a&&t.set(r=>({...r,failed:!0}))}),{store:t,open:()=>{let r=t.getSnapshot();!o||e===void 0||r.opening||Qi.has(r.presentation?.phase)||(t.set({...r,opening:!0}),e.open().catch(()=>{o&&t.set(s=>({...s,failed:!0}))}).finally(()=>{o&&t.set(s=>({...s,opening:!1}))}))},dispose:()=>{o=!1,n?.()}}}function Yd(e){let t=Object.values(e?.byId??{}).find(o=>(o?.retainedBy?.mainView??0)>0);return e?.phase==="ready"&&(t===void 0||t.blank===!0)}function Qd({steps:e,requested:t,active:o,completed:a}){return t!==void 0?e.find(n=>n.id===t):o?e.find(n=>!a.has(n.id)):void 0}function Xd(e){let[t,o]=(0,re.useState)(!1),[a,n]=(0,re.useState)(!1),r=(0,re.useRef)(e),s=(0,re.useRef)(void 0);return(0,re.useLayoutEffect)(()=>{let i=r.current;if(r.current=e,e!=="connected"){o(!1);return}(i==="disconnected"||i==="connecting")&&o(!0)},[e]),(0,re.useLayoutEffect)(()=>{if(!t||a)return;let i=setTimeout(()=>o(!1),Wd);return()=>clearTimeout(i)},[t,a]),(0,re.useLayoutEffect)(()=>{if(e==="connecting"){s.current=Date.now();return}let i=s.current;if(i===void 0)return;s.current=void 0;let d=Gd-(Date.now()-i);if(d<=0)return;n(!0);let c=setTimeout(()=>n(!1),d);return()=>{clearTimeout(c),n(!1)}},[e]),e==="connecting"||a?"connecting":e==="disconnected"?"disconnected":t?"recovered":void 0}var Hi={check:"Could not check for updates. Try again later.","check-network":"Could not check for updates. Check your connection and try again.",download:"Could not download the update. Try again.","download-network":"Could not download the update. Check your connection and try again.",install:"Could not install the update. Try again later.","install-network":"Could not install the update. Check your connection and try again.","stop-failed":"Tasks could not stop safely, so the update was not installed. Try again later.","tasks-changed":"New tasks started. Confirm again to stop them and update.","tasks-unavailable":"Task status is not available. Try again when the workspace is ready.","fullscreen-timeout":"Could not leave full screen. Leave full screen and try again."};function el(e){let{presentation:t,failed:o}=e;if(o||t===void 0)return{label:N("Retry update"),detail:N("Retry update")};let a={idle:"",checking:N("Checking for updates\u2026"),available:N("New version"),downloading:N("{percent}%",{percent:t.percent??0}),verifying:N("Verifying the update\u2026"),installing:N("Getting ready to restart\u2026"),ready:N("Install and restart"),error:N("Retry update")}[t.phase]??"";return t.phase==="checking"||t.phase==="verifying"||t.phase==="installing"?{label:a,detail:t.version??a}:t.phase==="error"?{label:a,detail:N(Hi[t.failure??"install"]??Hi.install)}:t.phase==="downloading"&&t.version!==void 0?{label:a,detail:N("Downloading the update: {percent}%, version {version}",{percent:t.percent??0,version:t.version})}:{label:a,detail:t.version===void 0?a:N("{label}: {version}",{label:a,version:t.version})}}var tl=e=>e.failed||e.presentation!==void 0&&e.presentation.phase!=="idle";function Zd({view:e,hidden:t,onOpen:o}){if(t||!tl(e))return null;let a=el(e),n=e.failed||e.presentation?.phase==="error",r=e.opening||Qi.has(e.presentation?.phase);return(0,re.createElement)(Sn,{label:a.detail,side:"top"},(0,re.createElement)("button",{type:"button",className:"bt-dsh-update","aria-label":a.label,"aria-disabled":r,onClick:()=>{r||o()}},(0,re.createElement)("span",{className:"bt-dsh-update-icon","aria-hidden":!0},n?(0,re.createElement)("span",{className:"bt-dsh-update-dot"}):r?(0,re.createElement)(ya,{size:14,className:"bt-spin"}):(0,re.createElement)(wa,{size:14})),(0,re.createElement)("span",null,a.label)))}function eu({useDesktopUpdate:e,useConnectionState:t}){let o=e(r=>r),a=t(r=>r);if((a==="disconnected"||a==="connecting")&&o.presentation?.phase!=="installing"||!tl(o))return null;let n=el(o);return(0,re.createElement)(Sn,{label:n.detail,side:"right"},(0,re.createElement)("span",{role:"img","aria-label":n.label,className:"bt-dsh-update-badge"}))}function tu({wide:e}){return(0,re.createElement)(re.Fragment,null,(0,re.createElement)(ga),e?(0,re.createElement)("span",{className:"bt-settings-trigger-label"},N("Settings")):null)}function nu(e){let{wide:t,renderSlot:o,actions:a,useUi:n,useRoster:r,useUpdate:s,useSessions:i,useSections:d,useGeneralItems:c,useOnboardingSteps:p,useOnboardingRequest:b,useConnectionState:g,useDesktopUpdate:h,useSettingsShortcut:u,reconnect:S,openDesktopUpdate:m,openOnboarding:w,finishOnboarding:v,holdSeat:x}=e,E=n(O=>O.settings),I=r(O=>O),M=d(O=>O),R=c(O=>O),z=p(O=>O),H=b(O=>O),V=g(O=>O),te=h(O=>O),Z=u(O=>O),ae=i(Yd),[ie,we]=(0,re.useState)(()=>new Set);(0,re.useEffect)(()=>{ae||we(new Set)},[ae]);let ne=Qd({steps:z,requested:H,active:ae,completed:ie}),fe=(0,re.useRef)(ne);(0,re.useEffect)(()=>{let O=fe.current===void 0&&ne!==void 0;fe.current=ne,O&&E&&a.closeSettings()},[ne,E]);let Oe=O=>{v(),we(C=>C.has(O)?C:new Set([...C,O]))},xe=Xd(V),Ee=te.presentation?.phase==="installing",[Ae,Ge]=Gt(E,qd),ge=!!Ae;(0,re.useEffect)(()=>ge?a.holdSettingsLook?.():void 0,[ge]),(0,re.useLayoutEffect)(()=>x?.(),[]);let Ne=E!=null,Me=()=>a.openSettings("general");return(0,re.createElement)(re.Fragment,null,(0,re.createElement)("div",{className:"bt-settings-row","data-rail":t?void 0:""},o("settings.launcher",{wide:t,settingsOpen:Ne,openSettings:Me,openOnboarding:w,...Z?.keys?.length?{settingsShortcut:{keys:Z.keys,aria:Z.aria}}:{}},{fallback:(0,re.createElement)(Sn,{disabled:Ne,label:N("Settings"),shortcutKeys:Z?.keys},(0,re.createElement)("button",{type:"button",className:"bt-settings-trigger","aria-label":N("Settings"),"aria-keyshortcuts":Z?.aria,"aria-haspopup":"dialog","aria-expanded":Ne,onClick:Me},o("settings.trigger",{wide:t})))}),(0,re.createElement)(va,{state:t&&!Ee?xe:void 0,disconnectedLabel:N("Connection lost. Refresh to retry"),connectingLabel:N("Reconnecting"),recoveredLabel:N("Connected"),reconnectActionLabel:N("Connection lost. Reconnect now"),restartActionLabel:N("Connection dropped and retrying. Reconnect now"),onReconnect:S}),t?(0,re.createElement)(Zd,{view:te,hidden:xe!==void 0&&!Ee,onOpen:m}):null),Ae?(0,Yi.createPortal)((0,re.createElement)(_t,{fallback:(0,re.createElement)(mt,{variant:"panel",overlay:!0,label:N("Loading\u2026")})},(0,re.createElement)($d,{page:Ae.page,id:Ae.id,roster:I,actions:a,useUpdate:s,leaving:Ge,dsh:{sections:M,items:R,renderSlot:o}})),document.body):null,ne!==void 0?o("settings.onboarding",{stepId:ne.id,explicit:H!==void 0,complete:()=>Oe(ne.id),openSection:O=>{v(),a.openSettings(...ou(O))}},{only:ne.id}):null)}function ou(e){return e==="general"?["general"]:e==="models"?["models"]:["dsh",e]}function Ki(e,t,o){let a=e?.version!==t?.version?"version":"commit";return[e?.[a]??o,t?.[a]??o]}function Ji({label:e,from:t,to:o,done:a}){return(0,re.createElement)(re.Fragment,null,(0,re.createElement)("span",{className:"bt-release-label"},e),(0,re.createElement)("span",{className:`bt-release-name${a?" bt-release-faded":""}`},t),(0,re.createElement)("span",{"aria-hidden":!0,className:`bt-release-line${a?" bt-release-done":""}`}),(0,re.createElement)("span",{className:`bt-release-name${a?"":" bt-release-faded"}`},o))}function au({useReleaseChange:e,dismissRelease:t,reloadPage:o}){let a=e(c=>c);if(a==null)return null;let n=N("Unknown"),[r,s]=Ki(a.previous,a.host,n),[i,d]=Ki(a.page,a.host,n);return(0,re.createElement)(Wt,{title:N("The service version changed"),close:t,closeLabel:N("Not now"),dismissOnBackdrop:!0},(0,re.createElement)("p",null,N("This page paused live updates. Reload to load the new version.")),(0,re.createElement)("div",{className:"bt-release-grid"},(0,re.createElement)(Ji,{label:N("Service"),from:r,to:s,done:!0}),(0,re.createElement)(Ji,{label:N("Page"),from:i,to:d,done:!1})),(0,re.createElement)("div",{className:"gb-modal-actions bt-release-actions"},(0,re.createElement)("button",{type:"button",onClick:t},N("Not now")),(0,re.createElement)("button",{type:"button",className:"gb-modal-primary",onClick:o},N("Reload to load the new version"))))}function ru({useDocument:e,openDocument:t,loadDocument:o}){let a=e(n=>n);return(0,re.useEffect)(()=>{o()},[]),a.status!=="ready"?null:(0,re.createElement)("div",{className:"bt-doc-action"},a.error?(0,re.createElement)("span",{className:"bt-danger bt-set-hint",role:"alert"},N("Could not open the settings file")):null,(0,re.createElement)("button",{type:"button",className:"bt-soft bt-soft-sm",disabled:a.opening,onClick:t},N("Open settings file")))}function su(e,t){let o=Io({status:"idle",opening:!1,error:null}),a=null,n=()=>{let r=e.getSnapshot();if(r.view===void 0){r.error!==null&&r.error!==void 0&&o.set(s=>({...s,status:"unavailable",error:r.error}));return}o.set(s=>({...s,status:r.view.hasDocument?"ready":"unavailable",error:null}))};return{store:o,load:async()=>{a??=e.subscribe(n),o.set(r=>({...r,status:r.status==="ready"?"ready":"loading",error:null})),await e.ensure(),n()},open:async()=>{let r=o.getSnapshot();if(!(r.status!=="ready"||r.opening)){o.set(s=>({...s,opening:!0,error:null}));try{let s=await t();s.ok||o.set(i=>({...i,error:s.error?.message??"failed"}))}catch(s){o.set(i=>({...i,error:String(s?.message??s)}))}finally{o.set(s=>({...s,opening:!1}))}}},dispose:()=>{a?.(),a=null}}}function iu({useDeveloperTools:e,setEnabled:t}){let o=e(i=>i),[a,n]=(0,re.useState)(!1),[r,s]=(0,re.useState)(!1);return(0,re.createElement)("div",{className:"bt-set-row"},(0,re.createElement)("div",{className:"bt-set-copy"},(0,re.createElement)("span",null,N("Show code work view")),r?(0,re.createElement)("span",{className:"bt-set-hint bt-danger",role:"alert"},N("Could not save. Try again.")):null),(0,re.createElement)("div",{className:"bt-set-control"},(0,re.createElement)(Rn,{label:N("Show code work view"),on:o===!0,disabled:a||o===void 0,onChange:i=>{n(!0),s(!1),Promise.resolve(t(i)).catch(()=>s(!0)).finally(()=>n(!1))}})))}function lu(e){let t=0;return{hold:()=>{t+=1,e?.set(!0);let o=!1;return()=>{o||(o=!0,t-=1,t===0&&e?.set(!1))}}}}function nl(e,{face:t,actions:o,ui:a,held:n}){let r=e.slots,s=()=>e.get("locale"),i=Io(void 0),d=I=>{o.closeSettings(),i.set(I)},c=()=>i.set(void 0),p=globalThis.dshDesktop,b=Jd(p?.protocolVersion===1?p.updates:void 0),g={getSnapshot:()=>e.get("connection")?.state.getSnapshot(),subscribe:I=>e.get("connection")?.state.subscribe(I)??(()=>{})},h={getSnapshot:()=>e.get("shortcuts")?.catalog.getSnapshot().find(I=>I.id==="settings.open"),subscribe:I=>e.get("shortcuts")?.catalog.subscribe(I)??(()=>{})},u=Eo(r,s,"settings.section",Hd),S=Eo(r,s,"settings.general.item",Zi),m=Eo(r,s,"settings.onboarding",Kd),w=lu(n),v=()=>{let I=t();return{...I,reconnect:()=>e.get("connection")?.reconnect(),openDesktopUpdate:()=>b.open(),openOnboarding:d,finishOnboarding:c,holdSeat:w.hold,hooks:{...I.hooks,sections:u,generalItems:S,onboardingSteps:m,onboardingRequest:i,connectionState:g,desktopUpdate:b.store,settingsShortcut:h}}},x=[()=>b.dispose(),r.inject("sidebar.settings",()=>{let I;try{I=r.register({name:"sidebar.settings",inject:v,children:Fd},nu)}catch(R){return console.warn("[Godbot] DSH settings shell is on; Godbot settings show its own pages only",R),()=>{}}let M=r.inject("settings.trigger",()=>r.register({name:"settings.trigger"},tu));return()=>{M(),I()}})];p?.protocolVersion===1&&x.push(r.inject("sidebar.toggle.badge",()=>r.register({name:"sidebar.toggle.badge",inject:()=>({hooks:{desktopUpdate:b.store,connectionState:g}})},eu)));let E=[e.inject(["shortcuts"],I=>{I.effect(()=>I.shortcuts.register({id:"settings.open",label:()=>N("Open settings"),aliases:["settings","preferences"],defaults:{"desktop:macos":{code:"Comma",modifiers:["primary"]},"desktop:windows":{code:"Comma",modifiers:["primary"]},"desktop:linux":{code:"Comma",modifiers:["primary"]},"web:macos":{code:"Comma",modifiers:["primary","alt"]},"web:windows":{code:"Comma",modifiers:["primary","alt"]}},regions:["page","editable","terminal"],modals:["settings"],resolve:({modal:M})=>a.getSnapshot().settings?{status:"handled",run:()=>o.closeSettings()}:M!==null&&M!=="settings"?{status:"blocked",reason:"modal"}:{status:"handled",run:()=>o.openSettings("general")}}),"godbot: settings command")}),e.inject(["modules"],I=>{let M="shell.overlay",R="host-release-change";I.effect(()=>r.inject(M,()=>r.register({name:M,id:R,priority:Jt(r.entries(M),{id:R,priority:-100}),inject:()=>({dismissRelease:()=>I.modules.entries.dismissRelease(),reloadPage:()=>globalThis.location.reload(),hooks:{releaseChange:I.modules.entries.releaseChange}})},au)),"godbot: host release prompt")}),e.effect(()=>r.inject("settings.general.item",()=>r.register({name:"settings.general.item",id:"notifications",order:5},xs)),"godbot: notifications row"),e.inject(["configForms"],I=>{I.effect(()=>r.inject("settings.general.item",()=>r.register({name:"settings.general.item",id:"developer-tools",order:15,inject:()=>({hooks:{developerTools:I.configForms.developerTools.enabled},setEnabled:async M=>{let R=I.configForms.get("ui-settings"),z=R.getSnapshot().value?.enabled,H=Date.now();await I.configForms.developerTools.setEnabled(M),z!==void 0&&z!==M&&R.getSnapshot().value?.enabled===M&&e.get("productAnalytics")?.track("code_work_view_toggle",{is_enabled:M},H)}})},iu)),"godbot: code work view row")}),e.inject(["remote","remote.settings","configForms"],I=>{I.remote.$host?.isLoopback&&I.effect(()=>{let M=su(I.configForms.describe(),()=>I.remote.settings.openSettingsDocument()),R=r.inject("settings.action",()=>r.register({name:"settings.action",id:"open-document",order:0,inject:()=>({hooks:{document:M.store},openDocument:()=>{M.open()},loadDocument:()=>{M.load()}})},ru));return()=>{R(),M.dispose()}},"godbot: settings file action")})];return{openOnboarding:d,dispose:()=>{for(let I of E)I.dispose();for(let I of x)I()}}}var ol=`
.bt-settings-row{display:flex;align-items:center;gap:6px;min-width:0}
.bt-settings-row[data-rail]{flex-direction:column}
.bt-settings-trigger{display:inline-flex;align-items:center;gap:8px;height:32px;min-width:32px;padding:0 8px;border:0;border-radius:8px;background:none;color:var(--bt-ink-2);font:inherit;font-size:13px;cursor:pointer}
.bt-settings-trigger:hover{background:var(--bt-hover)}
.bt-settings-trigger svg{width:16px;height:16px;flex:none}
.bt-settings-trigger-label{white-space:nowrap;overflow:hidden}
.bt-dsh-update{display:inline-flex;align-items:center;gap:4px;height:28px;padding:0 10px;border:1px solid var(--bt-accent);border-radius:8px;background:none;color:var(--bt-accent);font:inherit;font-size:12px;font-weight:500;line-height:18px;white-space:nowrap;cursor:pointer}
.bt-dsh-update[aria-disabled=true]{cursor:default}
.bt-dsh-update-icon{display:inline-flex;width:14px;justify-content:center}
.bt-dsh-update-dot,.bt-dsh-update-badge{display:inline-block;width:6px;height:6px;border-radius:50%;background:var(--bt-accent)}
.bt-spin{animation:bt-spin 1s linear infinite}
@keyframes bt-spin{to{transform:rotate(360deg)}}
.bt-doc-action{display:flex;align-items:center;gap:8px;min-width:0}
.bt-doc-action .bt-set-hint{max-width:180px;white-space:nowrap;overflow:hidden;text-overflow:ellipsis}
.bt-release-grid{display:grid;grid-template-columns:max-content minmax(0,max-content) minmax(16px,56px) minmax(0,max-content);align-items:center;gap:8px 12px;font-size:13px;line-height:20px}
.bt-release-actions{justify-content:flex-end;margin-top:4px}
.bt-release-label{color:var(--bt-ink-2)}
.bt-release-name{font-family:var(--ds-font-family-code,monospace);overflow-wrap:anywhere}
.bt-release-faded{opacity:.5}
.bt-release-line{position:relative;height:0;border-top:1px dashed currentColor;opacity:.5}
.bt-release-line.bt-release-done{border-top-style:solid;color:var(--bt-green);opacity:1}
`;var al="@deepseek-ai/dsh-experimental-voice-input-bundle",rl=new Set(["ready","standby","waking"]);async function Ro(e){let t=await e.catalog();if(!t?.ok)throw new Error(t?.error?.message??"Speech catalog failed");let o=t.value,a=o.providers.find(n=>n.id===o.selection.providerId);return{catalog:o,usable:rl.has(a?.preparation?.phase)}}async function sl(e,t){try{return(await e.prepare(t))?.ok!==!1}catch{return!1}}function il(e){let t=e.providers.find(a=>a.id===e.selection.providerId)?.preparation;return t===void 0?{state:"done",failed:!1}:rl.has(t.phase)?{state:"usable"}:t.phase==="failed"||t.phase==="cancelled"||t.phase==="unprepared"?{state:"done",failed:t.phase==="failed"}:{state:"waiting",pct:t.phase==="downloading"&&t.totalBytes?Math.floor(t.completedBytes/t.totalBytes*100):void 0}}function cu(e,t=16e3){let o=new Uint8Array(44+e.length*2),a=new DataView(o.buffer),n=(r,s)=>{for(let i=0;i<s.length;i+=1)o[r+i]=s.charCodeAt(i)};return n(0,"RIFF"),a.setUint32(4,36+e.length*2,!0),n(8,"WAVEfmt "),a.setUint32(16,16,!0),a.setUint16(20,1,!0),a.setUint16(22,1,!0),a.setUint32(24,t,!0),a.setUint32(28,t*2,!0),a.setUint16(32,2,!0),a.setUint16(34,16,!0),n(36,"data"),a.setUint32(40,e.length*2,!0),e.forEach((r,s)=>{let i=Math.max(-1,Math.min(1,r));a.setInt16(44+s*2,i<0?Math.round(i*32768):Math.round(i*32767),!0)}),o}function du(e){let t="";for(let o=0;o<e.length;o+=32768)t+=String.fromCharCode(...e.subarray(o,o+32768));return btoa(t)}var Ao=(e,t)=>Object.assign(new Error(e),{kind:e,cause:t});async function ll(){let e=navigator.mediaDevices;if(!e?.getUserMedia||typeof MediaRecorder>"u")throw Ao("unavailable");let t;try{t=await e.getUserMedia({audio:{echoCancellation:!0,noiseSuppression:!0},video:!1})}catch(c){throw Ao(c?.name==="NotAllowedError"?"blocked":"failed",c)}let o=new AudioContext,a=o.createAnalyser();a.fftSize=512,o.createMediaStreamSource(t).connect(a);let n=new Float32Array(a.fftSize),r=new MediaRecorder(t),s=[];r.ondataavailable=c=>{c.data.size>0&&s.push(c.data)},r.start();let i=!1,d=()=>{i||(i=!0,r.state!=="inactive"&&r.stop(),t.getTracks().forEach(c=>c.stop()),o.close().catch(()=>{}))};return{level(){if(i)return 0;a.getFloatTimeDomainData(n);let c=0;for(let p of n)c+=p*p;return Math.min(1,Math.sqrt(c/n.length)*4)},cancel:d,async finish(c){if(i||r.state==="inactive")return d(),null;try{await new Promise(S=>{r.onstop=S,r.stop()}),t.getTracks().forEach(S=>S.stop());let p=new Blob(s,{type:r.mimeType});if(p.size===0)return null;let b=await o.decodeAudioData(await p.arrayBuffer()),g=Math.max(1,Math.floor(Math.min(b.duration,c)*16e3)),h=new OfflineAudioContext(1,g,16e3),u=h.createBufferSource();return u.buffer=b,u.connect(h.destination),u.start(),cu((await h.startRendering()).getChannelData(0))}finally{d()}}}}async function cl(e,t,o,a){if(o.byteLength>t.maxAudioBytes)throw Ao("too-long");let n=await e.transcribe({audioBase64:du(o),...t.selection},a);if(!n?.ok)throw Object.assign(new Error(n?.error?.message??"Transcription failed"),{kind:"service"});return String(n.value?.text??"").trim()}function dl(e,t){let o=e?.timeline?.turns?.get(t);if(o===void 0)return;let a=o.data?.get("turn-tail")?.closing;if(a!==void 0)return a===null?"":(a.blocks??[]).filter(n=>n.kind==="text"&&n.text.trim()!=="").map(n=>n.text).join(`

`)}function ul({loud:e=.12,quiet:t=.06,quietMs:o=1200}={}){let a=0,n=0;return(r,s)=>r>=e?(a||=s,n=0,"speech"):a?(r<t&&(n||=s),n&&s-n>=o?"done":"speech"):"waiting"}var pl=e=>e.find(t=>t.store&&typeof t.inject=="function");function uu(e,t){let o=pl(e);return{...o?{store:o.store}:{},inject:(...a)=>{let n=o?.inject(...a)??{},r=t();return{...n,...r,hooks:{...n.hooks,...r.hooks}}}}}function bl(e,t,o,a){let n="conversation.session.header",r,s,i=()=>{let c=e.entries(n).filter(b=>b.component!==o),p=pl(c);s&&r===p||(s?.(),r=p,s=e.register({name:n,priority:Jt(c,{priority:a}),...uu(c,t)},o))},d=e.subscribe(n,i);try{i()}catch(c){throw d(),c}return()=>{d(),s?.()}}var Ft=_e(Ue(),1);function gl(e){if(typeof e!="string"||!e.includes("?"))return null;let t=new URLSearchParams(e.slice(e.indexOf("?")+1)),o=t.get("sessionId"),a=t.get("seq"),n=t.get("index"),r=a===null?NaN:Number(a),s=n===null?NaN:Number(n);return typeof o!="string"||o===""||!Number.isInteger(r)||!Number.isInteger(s)?null:{sessionId:o,seq:r,index:s}}function ml({actionUrl:e,available:t=!0,pending:o=!1}){let[a,n]=(0,Ft.useState)(!1),[r,s]=(0,Ft.useState)(null),i=gl(e);return i===null?null:(0,Ft.createElement)("span",{className:"bt-file-save"},(0,Ft.createElement)("button",{type:"button",className:"bt-soft bt-soft-sm",disabled:a||o||t!==!0,onClick:()=>{n(!0),s(null),(async()=>{let c=[],p;for await(let h of fa(Ie,i))c.push(h.data),p=h;let b=URL.createObjectURL(new Blob(c,{type:p.mime})),g=Object.assign(document.createElement("a"),{href:b,download:p.name});document.body.append(g),g.click(),g.remove(),setTimeout(()=>URL.revokeObjectURL(b),1e4)})().catch(c=>s(c?.message??N("Could not save this file"))).finally(()=>n(!1))}},a?N("Saving\u2026"):N("Save")),r===null?null:(0,Ft.createElement)("span",{className:"bt-set-hint",role:"alert"},r))}function fl(e,t){return(o,a)=>e?.get?.("chatFileMentions")?.forClosing(o,t,a)}var qe=_e(Ue(),1);var bt=_e(ta(),1);var se=_e(Ue(),1);var nt=_e(Ue(),1);var pu=1500,hl=[],bu=[],gu=3e3,Lo=e=>typeof e=="string"&&e.length>pu?e:null,mu=e=>`Pasted text (${e.length} characters).txt`,fu=(e,t)=>e.attachmentId===null||t.includes(e.attachmentId);function hu(e){let t=e.querySelector('[data-slot="conversation.input.attachments"] [role="group"]');return t===null?[]:[...t.children].map(o=>{let a=o.querySelector("img[alt]")?.getAttribute("alt")??"";return a!==""?a:o.querySelector("[title]")?.getAttribute("title")??""})}function vu(e,t,o){if(o.length!==t.length)return[];let a=new Set;for(let r of e)r.attachmentId!==null&&a.add(r.attachmentId);let n=[];for(let r of e){if(r.attachmentId!==null||!r.name)continue;let s=o.findIndex((i,d)=>i===r.name&&!a.has(t[d]));s!==-1&&(a.add(t[s]),n.push({blockId:r.id,attachmentId:t[s]}))}return n}function wu({block:e,inputActions:t,draft:o=""}){let a=e?.text??"";return a===""||!t?!1:(e.attachmentId&&typeof t.removeAttachment=="function"&&t.removeAttachment(e.attachmentId),typeof t.insertText=="function"&&t.insertText(a,t.captureInsertion())||t.setDraft?.(`${o}${a}`),!0)}function yu({event:e,card:t,sessionId:o,actions:a}){if((e.clipboardData?.files?.length??0)>0)return null;let n=Lo(e.clipboardData?.getData("text/plain")??"");if(n===null)return null;let r=t.querySelector("input[type=file]");if(r==null)return null;let s=new File([n],mu(n),{type:"text/plain"});e.preventDefault(),e.stopPropagation();let i=new DataTransfer;return i.items.add(s),r.files=i.files,r.dispatchEvent(new Event("change",{bubbles:!0})),a.addPaste(o,n,s.name),s.name}function Oo({text:e,onPutBack:t,onRemove:o}){return(0,nt.createElement)("div",{className:"bt-paste-card"},(0,nt.createElement)("span",{className:"bt-paste-icon","aria-hidden":!0},(0,nt.createElement)(ba)),(0,nt.createElement)("span",{className:"bt-paste-label"},N("Pasted text \xB7 {count} characters",{count:e.length.toLocaleString()})),t===void 0?null:(0,nt.createElement)("button",{type:"button",className:"bt-paste-put",title:N("Put back into the box"),onClick:t},N("Put back")),(0,nt.createElement)("button",{type:"button",className:"bt-paste-x","aria-label":N("Remove pasted text"),title:N("Remove pasted text"),onClick:o},"\xD7"))}function vl({sessionId:e,inputActions:t,useUi:o,useInput:a,actions:n}){let r=o(d=>d.paste?.[e])??hl,s=a?.(d=>d.draft)??"";if(r.length===0)return null;let i=d=>{d.attachmentId&&typeof t?.removeAttachment=="function"&&t.removeAttachment(d.attachmentId),n.removePaste(e,[d.id])};return(0,nt.createElement)("div",{className:"bt-paste-dock"},r.map(d=>(0,nt.createElement)(Oo,{key:d.id,text:d.text,onPutBack:()=>{wu({block:d,inputActions:t,draft:s})&&n.removePaste(e,[d.id])},onRemove:()=>i(d)})))}function wl({sessionId:e,inputActions:t,useInput:o,useUi:a,actions:n}){let r=(0,nt.useRef)(null),s=a(c=>c.paste?.[e])??hl,i=o?.(c=>c.attachmentIds)??bu,d=(0,nt.useRef)({blocks:s,ids:i});return d.current={blocks:s,ids:i},(0,nt.useEffect)(()=>{if(!s.some(g=>g.attachmentId===null))return;let c=r.current?.closest("[data-composer-card]");if(c==null)return;let p=()=>{let{blocks:g,ids:h}=d.current;if(!g.some(S=>S.attachmentId===null))return;let u=vu(g,h,hu(c));u.length>0&&n.linkPastes(e,u)};p();let b=new MutationObserver(p);return b.observe(c,{childList:!0,subtree:!0}),()=>b.disconnect()},[i,s]),(0,nt.useEffect)(()=>{let c=d.current.blocks.filter(p=>!fu(p,i));c.length>0&&n.removePaste(e,c.map(p=>p.id))},[i]),(0,nt.useEffect)(()=>{let c=s.filter(b=>b.attachmentId===null);if(c.length===0)return;let p=setTimeout(()=>{for(let b of c){let g=d.current.blocks.find(h=>h.id===b.id);g===void 0||g.attachmentId!==null||(t?.insertText?.(b.text,t?.captureInsertion?.()),n.removePaste(e,[b.id]))}},gu);return()=>clearTimeout(p)},[s]),(0,nt.useEffect)(()=>{let c=r.current?.closest("[data-composer-card]");if(c==null)return;let p=()=>{for(let g of s)if(g.attachmentId!==null)for(let h of c.querySelectorAll("[title]"))h.getAttribute("title")===g.name&&h.setAttribute("data-bt-paste","")};p();let b=new MutationObserver(p);return b.observe(c,{childList:!0,subtree:!0}),()=>b.disconnect()},[s,i]),(0,nt.useEffect)(()=>{let c=r.current?.closest("[data-composer-card]");if(c==null)return;let p=b=>{yu({event:b,card:c,sessionId:e,actions:n})};return c.addEventListener("paste",p,!0),()=>c.removeEventListener("paste",p,!0)},[e]),(0,nt.createElement)("span",{ref:r,className:"bt-paste-guard","aria-hidden":!0})}var yl=`
.bt-paste-guard{display:none}
[data-composer-card] [data-bt-paste]{display:none!important}
.bt-paste-dock{box-sizing:border-box;width:calc(100% - var(--dsh-composer-side-clearance,0px) - var(--dsh-composer-side-clearance,0px) - var(--dsh-composer-dock-inset,0px) - var(--dsh-composer-dock-inset,0px));max-width:calc(var(--dsh-composer-card-max-width,748px) - var(--dsh-composer-dock-inset,0px) - var(--dsh-composer-dock-inset,0px));margin:0 auto calc(0px - var(--dsh-composer-stack-gap,8px) + 8px);padding:0 var(--dsh-composer-dock-inset,0px);flex:none;display:flex;flex-direction:column;gap:6px}
.bt-paste-card{box-sizing:border-box;display:flex;align-items:center;gap:8px;min-height:36px;padding:4px 5px 4px 10px;border:.5px solid var(--bt-line-2);border-radius:12px;background:var(--bt-main);color:var(--bt-ink);font:inherit;font-size:13px;line-height:18px}
.bt-paste-icon{flex:none;display:inline-flex;width:16px;height:16px;color:var(--bt-ink-3)}
.bt-paste-label{min-width:0;flex:auto;overflow:hidden;text-overflow:ellipsis;white-space:nowrap}
.bt-paste-put{flex:none;border:0;border-radius:8px;background:none;color:var(--bt-accent);font:inherit;font-size:13px;line-height:18px;padding:4px 6px;cursor:pointer}
.bt-paste-put:hover{background:color-mix(in srgb,var(--bt-accent) 10%,transparent)}
.bt-paste-x{flex:none;display:grid;place-items:center;width:24px;height:24px;border:0;border-radius:8px;background:none;color:var(--bt-ink-3);font:inherit;font-size:15px;line-height:1;cursor:pointer}
.bt-paste-x:hover{background:color-mix(in srgb,var(--bt-ink) 8%,transparent);color:var(--bt-ink)}
`;function xl({mode:e,sectionId:t=null,paneLeft:o,roster:a,actions:n}){let[r,s]=(0,se.useState)(""),[i,d]=(0,se.useState)([]),[c,p]=(0,se.useState)(e==="group"),[b,g]=(0,se.useState)(null),[h,u]=(0,se.useState)(""),[S,m]=(0,se.useState)(null),[w,v]=(0,se.useState)(!1),[x,E]=(0,se.useState)(""),[I,M]=(0,se.useState)(0),[R,z]=(0,se.useState)(e==="create"?{name:"",fromList:!1,sectionId:t}:null),H=(0,se.useRef)(null),V=(0,se.useRef)(null),te=()=>`${h}${S?.text??""}`,Z=()=>n.closeOverlay();An(Z);let ae=r.trim().toLowerCase(),ie=c&&b===null,we=ks(n.groupBotDirectory,c&&(!ie||i.length>0)),ne=ie?a.bots:[...a.bots,...we.bots],fe=ne.filter(j=>(!c||!j.private)&&!i.includes(j.id)&&j.id!==b&&(ae===""||j.name.toLowerCase().includes(ae)||(j.role??"").toLowerCase().includes(ae)||j.phone===!0&&N("Phone Bots").toLowerCase().includes(ae))),Oe=ne.some(j=>j.name.toLowerCase()===ae),xe=i.map(j=>a.byId[j]??we.bots.find(ee=>ee.id===j)).filter(Boolean),Ee=Ns(b,i,!te().trim()),Ae=i.length+(b?1:0)>=12,Ge=async j=>{if(!w){E(""),v(!0);try{await j()}catch(ee){E(ee?.message??String(ee))}finally{v(!1)}}},ge=j=>{Ae||(d(ee=>[...ee,j.id]),s(""),M(0),H.current?.focus())},Ne=j=>{g(j),s(""),M(0),H.current?.focus()},Me=j=>Ge(async()=>{if(ie){Ne(j.id);return}if(c||i.length>0){ge(j);return}(j.hidden||t&&j.sectionId!==t)&&await n.setFlags(j.id,{...j.hidden?{hidden:!1}:{},...t?{sectionId:t}:{}}),te().trim()&&await n.send(j.id,te().trim()),n.openSession(j.id),Z()}),O=()=>{w||(E(""),z({name:r.trim()!==""&&!Oe?r.trim():"",fromList:!0,sectionId:t}))},C=j=>{Z(),n.openSession(j.id),n.openBotDetails(j.id)},y=async()=>{if(!Ee)return;let j=te().trim(),ee=await n.createRoom(Ee.ids,{...Ee.options,...t?{sectionId:t}:{}});j&&await n.send(ee.id,j),n.openSession(ee.id),Z()},k=()=>Ge(y),P=()=>Ge(async()=>{let j=te().trim();if(c){await y();return}if(j===""||i.length===0)return;if(i.length===1){t&&await n.setFlags(i[0],{sectionId:t}),await n.send(i[0],j),n.openSession(i[0]),Z();return}let ee=await n.createRoom(i,t?{sectionId:t}:{});await n.send(ee.id,j),n.openSession(ee.id),Z()}),_=[];!c&&i.length===0&&e!=="search"&&ae===""&&(_.push({key:"new",icon:(0,se.createElement)(kn),label:N("Create new Bot"),run:O}),_.push({key:"group",icon:(0,se.createElement)(en),label:N("Create group chat"),run:()=>{p(!0),M(0),H.current?.focus()}}),(a.agents??[]).length===0&&n.addAgent&&_.push({key:"agent",icon:(0,se.createElement)(lr,{size:16}),label:N("Add DSH Agent"),run:()=>Ge(async()=>{await n.addAgent(),Z()})}));for(let j of Ae?[]:fe)_.push({key:j.id,bot:j,label:j.name,hint:ie?N("Make admin"):c||i.length>0?N("Add to group chat"):void 0,run:()=>Me(j)});ie&&n.groupBotDirectory&&_.push({key:"no-admin",icon:(0,se.createElement)(en),label:N("No admin"),hint:N("Everyone"),run:()=>Ne("")}),ae!==""&&!Oe&&e!=="search"&&!Ae&&_.push({key:"create",icon:(0,se.createElement)(kn),label:N("Create new Bot \u201C{name}\u201D",{name:r.trim()}),run:O});let Y=Math.min(I,Math.max(_.length-1,0)),le=_.map(j=>j.key).join(`
`),ye=Ya(`${Y}
${le}`,{axis:"y",...Ja});Qa(ye.box,le,"[data-flip]");let q=(0,se.useRef)(null);if(Xa(q,le),R)return(0,se.createElement)("div",{className:"bt-pane",style:{left:o}},(0,se.createElement)(Is,{roster:a,actions:n,start:R,brief:te().trim(),canGoBack:R.fromList,onBack:R.fromList?()=>{z(null),setTimeout(()=>H.current?.focus())}:Z,onCreated:C}));let K=b===null?void 0:a.byId[b],oe=K?[K,...xe]:xe,Pe=oe.length>0?N("Message {name}",{name:oe.map(j=>j.name).join(N(" and "))}):N("Message Bot"),Be=()=>{i.length>0?d(j=>j.slice(0,-1)):b!==null&&g(null)};return(0,se.createElement)("div",{className:"bt-pane",style:{left:o}},(0,se.createElement)("div",{className:"bt-newchat",role:"dialog","aria-label":e==="search"?N("Search"):N("New chat")},(0,se.createElement)("div",{className:"bt-to"},(0,se.createElement)("span",{className:"bt-to-label"},N("To:")),K?(0,se.createElement)("span",{key:K.id,className:"bt-token bt-token-admin",title:N("Admin")},(0,se.createElement)(Ot,{bot:K,size:16}),K.name,(0,se.createElement)(po),(0,se.createElement)("button",{type:"button","aria-label":N("Remove {name}",{name:K.name}),onClick:()=>g(null)},"\xD7")):null,b===""?(0,se.createElement)("span",{className:"bt-token"},N("No admin"),(0,se.createElement)("button",{type:"button","aria-label":N("Choose the group admin"),onClick:()=>g(null)},"\xD7")):null,ie?(0,se.createElement)("span",{className:"bt-to-star","aria-hidden":!0},(0,se.createElement)(po)):null,xe.map(j=>(0,se.createElement)("span",{key:j.id,className:"bt-token"},(0,se.createElement)(Ot,{bot:j,size:16}),(0,se.createElement)("span",{title:j.name},j.name),(0,se.createElement)("button",{type:"button","aria-label":N("Remove {name}",{name:j.name}),onClick:()=>d(ee=>ee.filter(ve=>ve!==j.id))},"\xD7"))),(0,se.createElement)("input",{ref:H,autoFocus:!0,value:r,"aria-label":N("Recipient"),placeholder:e==="search"?N("Search Bots\u2026"):ie?N("Choose the group admin"):c?N("Who to chat with\u2026"):N("Start a chat with\u2026"),onChange:j=>{s(j.target.value),M(0)},onKeyDown:j=>{j.nativeEvent.isComposing||(j.key==="ArrowDown"?(j.preventDefault(),M(Math.min(Y+1,_.length-1))):j.key==="ArrowUp"?(j.preventDefault(),M(Math.max(Y-1,0))):j.key==="Enter"&&_[Y]?(j.preventDefault(),_[Y].run()):j.key==="Backspace"&&r===""&&Be())}}),c&&b!==null?(0,se.createElement)("button",{type:"button",className:"bt-send bt-to-create",disabled:w||!Ee,title:Ee?void 0:N("A group chat needs at least two Bots"),onClick:k},N("Create group chat")):null,(0,se.createElement)("button",{type:"button",className:"bt-x","aria-label":N("Close new chat"),onClick:Z},"\xD7")),(0,se.createElement)("div",{ref:q,className:"bt-drop"},ie&&n.groupBotDirectory?(0,se.createElement)("div",{className:"bt-set-hint bt-gs-directory"},N("Choose a local admin or select No admin, then add phone Bots or Bots from other computers.")):(0,se.createElement)(Ss,{directory:we}),(0,se.createElement)("div",{ref:ye.box,role:"listbox","aria-label":N("Recipients"),className:"bt-drop-list"},(0,se.createElement)("span",{ref:ye.thumb,className:"bt-thumb","aria-hidden":!0}),_.length===0&&!Ae?(0,se.createElement)("div",{className:"bt-hint"},c||e==="search"?N("No Bots match"):N("Type a name to create a Bot")):_.map((j,ee)=>(0,se.createElement)("button",{key:j.key,type:"button",title:j.label,role:"option",className:"bt-option","aria-selected":ee===Y,"data-flip":j.key,onMouseEnter:()=>M(ee),onClick:j.run},j.bot?(0,se.createElement)(Ot,{bot:j.bot,size:22}):(0,se.createElement)("span",{className:"bt-option-icon"},j.icon),(0,se.createElement)("span",{className:"bt-option-label"},j.label),j.hint&&ee===Y?(0,se.createElement)("span",{className:"bt-option-hint"},j.hint):null)))),(0,se.createElement)("div",{className:"bt-nc-spacer"}),x?(0,se.createElement)("div",{className:"bt-error"},x):null,(0,se.createElement)("div",{className:"bt-nc-compose"},S===null?null:(0,se.createElement)("div",{className:"bt-paste-dock"},(0,se.createElement)(Oo,{text:S.text,onPutBack:()=>{u(j=>`${j}${S.text}`),m(null),V.current?.focus()},onRemove:()=>m(null)})),(0,se.createElement)("div",{className:"bt-nc-card"},(0,se.createElement)("span",{className:"bt-nc-plus","aria-hidden":!0},(0,se.createElement)(kn)),(0,se.createElement)("textarea",{ref:V,rows:1,value:h,placeholder:Pe,"aria-label":Pe,onChange:j=>u(j.target.value),onPaste:j=>{if((j.clipboardData?.files?.length??0)>0)return;let ee=Lo(j.clipboardData?.getData("text/plain")??"");ee!==null&&(j.preventDefault(),m({text:ee}))},onKeyDown:j=>{j.key==="Enter"&&br(a.prefs)&&!j.shiftKey&&!j.nativeEvent.isComposing&&(j.preventDefault(),P())}}),(0,se.createElement)("button",{type:"button",className:"bt-nc-send","aria-label":N("Send message"),disabled:w||te().trim()===""||(c?!Ee:i.length===0),onClick:P},(0,se.createElement)(ca))))))}var be=_e(Ue(),1);var xu=e=>Ka(e).replace(/```[\s\S]*?```/g," ").replace(/\[([^\]]*)\]\([^)]*\)/g,"$1").replace(/[*_`#>|~-]+/g," ").replace(/\s+/g," ").trim(),kl={listening:"Listening",thinking:"Thinking",speaking:"Speaking",paused:"Paused",setup:"Voice input needs its speech model",preparing:"Preparing voice input\u2026",unsupported:"Voice chat is not available in this browser"},Sl={blocked:"Microphone access is blocked",unavailable:"Voice chat is not available in this browser","too-long":"That was too long to recognize"};function ku(e,t,o){let a=()=>{},n=!1,r=()=>{if(n)return;let s=e();s!==void 0&&(n=!0,a(),o(s))};return a=t(r),r(),()=>{n=!0,a()}}function Su(e){let[t,o]=(0,be.useState)(0);return(0,be.useEffect)(()=>{if(!e||!navigator.mediaDevices?.getUserMedia)return;let a=null,n=null,r=0,s=!1;return navigator.mediaDevices.getUserMedia({audio:!0}).then(i=>{if(s){i.getTracks().forEach(g=>g.stop());return}a=i,n=new AudioContext;let d=n.createAnalyser();d.fftSize=256,n.createMediaStreamSource(i).connect(d);let c=new Uint8Array(d.frequencyBinCount),p=0,b=()=>{d.getByteTimeDomainData(c);let g=0;for(let h of c)g+=((h-128)/128)**2;p=p*.8+Math.min(1,Math.sqrt(g/c.length)*4)*.2,o(Math.round(p*100)/100),r=requestAnimationFrame(b)};b()}).catch(()=>{}),()=>{s=!0,cancelAnimationFrame(r),a?.getTracks().forEach(i=>i.stop()),n?.close().catch(()=>{}),o(0)}},[e]),t}function Nl({sessionId:e,paneLeft:t,roster:o,actions:a,useSessions:n,useSessionStatus:r}){let s=o.byId[e],i=o.roomsById[e],d=s?.name??i?.name??N("Bot"),c=r(y=>y.get(e)?.running===!0),p=n(y=>{let k=y.projectionsBySession?.[e]?.values?.turnOutline??y.byId[e]?.projectionValues?.turnOutline,P=Array.isArray(k)?k[k.length-1]:void 0;return P?`${k.length}|${P.turn}`:"0|"}),[b]=(0,be.useState)(()=>a.speech()),[g,h]=(0,be.useState)(b?"starting":Fs()?"listening":"unsupported"),[u,S]=(0,be.useState)(null),[m,w]=(0,be.useState)(""),[v,x]=(0,be.useState)(""),[E,I]=(0,be.useState)(""),[M,R]=(0,be.useState)(0),[z,H]=(0,be.useState)(0),V=(0,be.useRef)(null),te=(0,be.useRef)(p);te.current=p;let Z=(0,be.useRef)(0),ae=(0,be.useRef)(null),ie=(0,be.useCallback)(()=>{Z.current+=1,ae.current?.abort(),ae.current=null,window.speechSynthesis?.cancel()},[]);(0,be.useLayoutEffect)(()=>ie,[e,ie]);let we=()=>{ie(),a.closeVoice()};An(we);let ne=y=>{let k=Z.current;w(y),h("thinking"),V.current=te.current.split("|")[0],a.send(e,y.trim()).catch(()=>{Z.current===k&&h("listening")})},fe=Us((y,k)=>{w(y),k&&(fe.stop(),ne(y))});(0,be.useEffect)(()=>{if(!E)return;let y=setTimeout(()=>I(""),2600);return()=>clearTimeout(y)},[E]),(0,be.useEffect)(()=>{if(!b)return;let y=!0;return Ro(b).then(({catalog:k,usable:P})=>{y&&(S(k),h(P?"listening":"setup"))},()=>{y&&h("setup")}),()=>{y=!1}},[b]);let Oe=g==="listening";(0,be.useEffect)(()=>{if(b||!Oe||fe.listening)return;let y=setTimeout(()=>fe.start({continuous:!1,onEnd:()=>{}}),250);return()=>clearTimeout(y)},[Oe,fe.listening]),(0,be.useEffect)(()=>{g!=="listening"&&fe.stop()},[g]),(0,be.useEffect)(()=>{if(!b||!u||!Oe)return;let y=Z.current,k=null,P=0,_=!1,Y=0,le=ul(),ye=Math.max(1,u.maxDurationSeconds-1)*1e3,q=async K=>{if(Z.current!==y){K.cancel();return}let oe=new AbortController;ae.current=oe;let{signal:Pe}=oe;Pe.addEventListener("abort",K.cancel,{once:!0}),h("transcribing");try{let Be=await K.finish(u.maxDurationSeconds);if(Pe.aborted)return;let j=Be?await cl(b,u,Be,Pe):"";if(Pe.aborted)return;j?ne(j):h("listening")}catch(Be){if(Pe.aborted)return;I(N(Sl[Be?.kind]??"Couldn't hear that")),h("listening")}finally{Pe.removeEventListener("abort",K.cancel),ae.current===oe&&(ae.current=null)}};return ll().then(K=>{if(_||Z.current!==y){K.cancel();return}k=K;let oe=performance.now(),Pe=()=>{let Be=performance.now(),j=k.level();Y=Y*.8+j*.2,R(Math.round(Y*100)/100);let ee=le(j,Be);if(ee==="done"||ee==="speech"&&Be-oe>=ye){let ve=k;k=null,R(0),q(ve);return}if(ee==="waiting"&&Be-oe>=ye){H(ve=>ve+1);return}P=requestAnimationFrame(Pe)};Pe()},K=>{_||Z.current!==y||(I(N(Sl[K?.kind]??"Couldn't hear that")),h("paused"))}),()=>{_=!0,cancelAnimationFrame(P),k?.cancel(),R(0)}},[b,u,Oe,z,e]),(0,be.useEffect)(()=>{if(g!=="thinking"||c||V.current===null)return;let y=p.slice(0,p.indexOf("|")),k=Number(p.slice(p.indexOf("|")+1));if(y===V.current)return;let P=_=>{V.current=null;let Y=xu(_);if(x(Y),w(""),!window.speechSynthesis||!Y){h("listening");return}let le=new SpeechSynthesisUtterance(Y);le.lang=/[\u3400-\u9fff]/.test(Y)?"zh-CN":"en-US";let ye=k.current;le.onend=()=>{k.current===ye&&h(q=>q==="speaking"?"listening":q)},le.onerror=le.onend,h("speaking"),window.speechSynthesis.cancel(),window.speechSynthesis.speak(le)};return ku(()=>a.closingReply(e,k),_=>a.watchTurns(e,_),_=>{if(_===null){V.current=null,h("listening");return}P(_)})},[g,c,p]);let xe=Su(!b&&g==="listening"&&fe.listening),Ee=b?M:xe,Ae=g==="thinking"||g==="transcribing"?"thinking":g==="speaking"?"sending":"idle",Ge=g==="unsupported"||g==="setup"||g==="starting"||g==="preparing",ge=()=>{if(g==="paused"){h("listening");return}ie(),h("paused")};(0,be.useEffect)(()=>{if(g!=="preparing"||!b)return;let y=!1,k,P=async()=>{try{let{catalog:_}=await Ro(b);if(y)return;S(_);let Y=il(_);if(Y.state==="usable"){h("listening");return}if(Y.state==="done"){h("setup"),Y.failed&&I(N("Couldn't prepare voice input"));return}I(Y.pct===void 0?"":N("Downloading the speech model\u2026 {pct}%",{pct:Y.pct}))}catch{if(!y){h("setup");return}}k=setTimeout(P,1500)};return k=setTimeout(P,800),()=>{y=!0,clearTimeout(k)}},[g,b]);let Ne=g==="setup"?a.voiceSetup(u?.selection?.providerId):null,Me=()=>{if(Ne?.navigate){we(),Ne.navigate();return}let y=++Z.current;h("preparing"),Promise.resolve(Ne.prepare()).then(k=>{Z.current===y&&k===!1&&(h("setup"),I(N("Couldn't prepare voice input")))})},O=g==="speaking"?v:m,C=E||fe.note;return(0,be.createElement)("div",{className:"bt-pane bt-voice-pane",style:{left:t}},(0,be.createElement)("div",{className:"bt-voice-stage",role:"dialog","aria-label":N("Voice chat with {name}",{name:d}),"data-phase":g==="transcribing"?"thinking":g},(0,be.createElement)("div",{className:"bt-voice-orb",style:{"--bt-level":Ee}},(0,be.createElement)("span",{className:"bt-voice-ring","aria-hidden":!0}),(0,be.createElement)("span",{className:"bt-voice-ring bt-voice-ring-2","aria-hidden":!0}),s?(0,be.createElement)(Ot,{bot:s,size:112,state:Ae,live:!0,gaze:g==="listening"}):i?(0,be.createElement)(ir,{room:i,roster:o,size:112}):null),(0,be.createElement)("div",{className:"bt-voice-name"},d),(0,be.createElement)("div",{className:"bt-voice-status",role:"status"},g==="thinking"?(0,be.createElement)(go,null,N("Thinking\u2026")):g==="transcribing"?(0,be.createElement)(go,null,N("Recognizing\u2026")):kl[g]?N(kl[g]):""),(0,be.createElement)("div",{className:"bt-voice-caption",key:`${g}:${O.slice(0,12)}`},O),Ne?(0,be.createElement)("button",{type:"button",className:"bt-voice-setup",onClick:Me},N("Set up voice input")):null,C?(0,be.createElement)("div",{className:"bt-voice-note"},C):null),(0,be.createElement)("div",{className:"bt-voice-bar"},(0,be.createElement)("button",{type:"button",className:"bt-voice-btn","aria-pressed":g==="paused",disabled:Ge,"aria-label":g==="paused"?N("Resume listening"):N("Pause"),onClick:ge},(0,be.createElement)(da,{size:20}),g==="paused"?(0,be.createElement)("span",{className:"bt-voice-slash","aria-hidden":!0}):null),(0,be.createElement)("button",{type:"button",className:"bt-voice-btn bt-voice-end","aria-label":N("End voice chat"),onClick:we},(0,be.createElement)(ua))))}var Dt=_e(Ue(),1);var Bo=5e3;function Nu(e,t){return!e||e.target!==t||e.slow===!0?e??null:{...e,slow:!0}}function Cl(e,{waitMs:t=Bo,schedule:o=setTimeout,clear:a=clearTimeout,onSlow:n}={}){let r=null,s=()=>{r!==null&&(a(r),r=null)};return{begin(i){e.set(c=>({...c,pendingOpen:i})),s();let d=i?.target;r=o(()=>{r=null;let c=!1;e.set(p=>{let b=Nu(p.pendingOpen,d);return c=b!==p.pendingOpen,c?{...p,pendingOpen:b}:p}),c&&n?.()},t)},end(){s(),e.set(i=>i.pendingOpen===null?i:{...i,pendingOpen:null})}}}function Tl({pending:e,current:t,roster:o}){if(!e||e.target===void 0||t===e.target)return null;let a=o?.byId?.[e.id],n=o?.roomsById?.[e.id];return{id:e.id,name:a?.name??n?.name??e.name??"",bot:a,group:n!==void 0,slow:e.slow===!0,note:e.note}}function El({model:e,column:t}){return e===null?null:(0,Dt.createElement)("div",{className:"bt-opening",style:{left:`${t}px`},role:"status","aria-live":"polite"},(0,Dt.createElement)("div",{className:"bt-opening-card"},(0,Dt.createElement)("span",{className:"bt-opening-mark"},e.bot?(0,Dt.createElement)(Ot,{bot:e.bot,size:44}):(0,Dt.createElement)(en)),e.name?(0,Dt.createElement)("span",{className:"bt-opening-name"},e.name):null,(0,Dt.createElement)("span",{className:"bt-opening-note"},N(e.note==="new-session"?"Starting a new session\u2026":e.slow?"Still opening\u2026":"Opening\u2026"))))}var Il=`
.bt-opening{position:fixed;top:var(--dsh-frame-chrome-top,0px);right:0;bottom:0;z-index:30;display:grid;place-items:center;background:var(--bt-main);color:var(--bt-ink);font-family:var(--bt-font);animation:bt-opening-in .12s ease-out}
.bt-opening-card{display:flex;flex-direction:column;align-items:center;gap:10px;max-width:60vw;min-width:0}
.bt-opening-mark{display:inline-flex;align-items:center;justify-content:center;width:44px;height:44px;color:var(--bt-ink-3)}
.bt-opening-name{font-size:15px;font-weight:600;line-height:20px;max-width:100%;overflow:hidden;text-overflow:ellipsis;white-space:nowrap}
.bt-opening-note{font-size:13px;line-height:18px;color:var(--bt-ink-3)}
@keyframes bt-opening-in{from{opacity:0}to{opacity:1}}
`;var Cu=Mt(()=>import("./work-board-XYL7SED6.js").then(e=>({default:e.WorkBoard}))),Tu=Mt(()=>import("./settings-O77I6KLO.js").then(e=>({default:e.SettingsDialog}))),Al=160,Eu=120;function Rl({useRoster:e,useUi:t,useSessions:o,useSessionStatus:a,useActivity:n,useWork:r,useRegistry:s,useBrowserPages:i,useBrowserTabs:d,useBrowserHolds:c,useUpdate:p,useFrame:b,useSidebarPref:g,useSettingsShellHeld:h,actions:u}){let S=e(ge=>ge),m=t(ge=>ge);s(ge=>ge);let w=b?b(ge=>ge):{viewport:window.innerWidth,sidebarWidth:tr,collapsedWidth:0},v=g?g(ge=>ge):"open",x=o(ge=>Object.values(ge.byId).find(Ne=>(Ne?.retainedBy?.mainView??0)>0)?.id??null),E=(0,qe.useRef)(x);(0,qe.useEffect)(()=>{E.current!==x&&(E.current=x,x&&u.followPanel?.(x),m.delegatedTools&&u.closeDelegatedTools(),m.backgroundTasks&&u.closeBackgroundTasks())},[x]);let I=m.details?{id:m.details,view:m.view??"details",renaming:m.renaming,tab:m.tab,side:m.side,work:m.work,terminalWorkItem:m.terminalWorkItem}:null,M=ln({viewport:w.viewport,sidebarWidth:w.sidebarWidth,pref:v,drawer:m.leftDrawer===!0,panel:I?{view:I.view,yielded:m.panelYield===!0}:null}),R=I!==null&&M.panel!=="folded"?I:null,[z,H]=(0,qe.useState)(R);(0,qe.useEffect)(()=>{if(R){H(R);return}let ge=setTimeout(()=>H(null),In()?0:ii);return()=>clearTimeout(ge)},[m.details,m.view,m.renaming,m.tab,m.work,m.terminalWorkItem,R===null]);let V=R??z,te=h?h(ge=>ge):!1,[Z,ae]=Gt(te?null:m.settings,Al),ie=ge=>{let Ne=S.byId[ge];if(Ne)return{id:Ne.id,name:Ne.name};let Me=S.roomsById[ge];return Me?{id:Me.id,name:Me.name,group:!0}:null},[we,ne]=Gt(m.memory&&ie(m.memory)?m.memory:null,Al),fe=we?ie(we):null,Oe=(S.sections??[]).find(ge=>ge.id===m.sectionContext),[xe,Ee]=Gt(m.menu,Eu),Ae=Tl({pending:m.pendingOpen??null,current:x,roster:S}),Ge=(0,qe.createElement)(mt,{variant:"panel",overlay:!0,label:N("Loading\u2026")});return(0,qe.createElement)(qe.Fragment,null,m.workBoard?(0,bt.createPortal)((0,qe.createElement)(_t,{fallback:Ge},(0,qe.createElement)(Cu,{key:m.workBoard.token,initial:m.workBoard,actions:u,roster:S,column:M.column})),document.body):null,(0,qe.createElement)(ys,{key:"godbot:notifications",useSessions:o,useSessionStatus:a,useRoster:e,useWork:r,actions:u}),Ae?(0,bt.createPortal)((0,qe.createElement)(El,{model:Ae,column:M.column}),document.body):null,V?(0,bt.createPortal)((0,qe.createElement)(li,{pane:V,leaving:R===null,room:M.room,overlay:M.panel==="overlay",roster:S,actions:u,useSessions:o,useSessionStatus:a,useActivity:n,useWork:r,useBrowserTabs:d,useBrowserPages:i,useBrowserHolds:c}),document.body):null,m.newChat?(0,bt.createPortal)((0,qe.createElement)(xl,{key:`${m.newChat}:${m.newChatSection??""}`,mode:m.newChat,sectionId:m.newChatSection??null,paneLeft:M.column,roster:S,actions:u}),document.body):null,m.palette?(0,bt.createPortal)((0,qe.createElement)(Qs,{key:m.palette.token,start:m.palette.query,token:m.palette.token,roster:S,actions:u,useSessions:o}),document.body):null,m.groupSearch&&S.roomsById[m.groupSearch.roomId]?(0,bt.createPortal)((0,qe.createElement)(Xs,{key:m.groupSearch.token,room:S.roomsById[m.groupSearch.roomId],roster:S,token:m.groupSearch.token,actions:u}),document.body):null,m.exchange?(0,bt.createPortal)((0,qe.createElement)(Zs,{pair:m.exchange,paneLeft:M.column,roster:S,actions:u}),document.body):null,m.delegatedTools?(0,bt.createPortal)(u.godbot.delegatedTools?.(m.delegatedTools,r,u.closeDelegatedTools),document.body):null,m.backgroundTasks?(0,bt.createPortal)(u.godbot.backgroundTasks?.(m.backgroundTasks,r,u,!!S.readOnly),document.body):null,m.voice?(0,bt.createPortal)((0,qe.createElement)(Nl,{key:m.voice,sessionId:m.voice,paneLeft:M.column,roster:S,actions:u,useSessions:o,useSessionStatus:a}),document.body):null,xe?(0,bt.createPortal)((0,qe.createElement)(ti,{key:`${xe.kind??""}:${xe.id}:${xe.x}:${xe.y}`,menu:xe,roster:S,actions:u,useWork:r,leaving:Ee}),document.body):null,Z?(0,bt.createPortal)((0,qe.createElement)(_t,{fallback:Ge},(0,qe.createElement)(Tu,{page:Z.page,id:Z.id,roster:S,actions:u,useUpdate:p,leaving:ae})),document.body):null,Oe?(0,bt.createPortal)((0,qe.createElement)(di,{key:Oe.id,section:Oe,actions:u,readOnly:!!S.readOnly,memoryEnabled:S.memory!==!1}),document.body):null,fe?(0,bt.createPortal)((0,qe.createElement)(ei,{key:fe.id,owner:fe,actions:u,leaving:ne}),document.body):null)}var Iu={chars:4e5,nodes:15e4,depth:400,ms:1500,items:3e3,tableRows:5e3,tableCols:30,frameDepth:3};function Au(e){let t=performance.now(),o=new Set(["script","style","noscript","template","head","title","meta","link","svg","object","embed","audio","video","source","track","map","datalist","option","optgroup"]),a='a[href], button, input:not([type=hidden]), textarea, select, summary, [role=button], [role=link], [role=tab], [role=menuitem], [role=checkbox], [role=switch], [role=radio], [contenteditable=""], [contenteditable=true]',n={a:"link",button:"button",select:"select",textarea:"textbox",summary:"button"},r={checkbox:"checkbox",radio:"radio",submit:"button",button:"button",reset:"button",image:"button",search:"searchbox",range:"slider",file:"button",color:"button"},s=new Set(["checkbox","radio","submit","button","reset","image","file","color"]),i=/(^|[-_\s])(cvv|cvc|csc|cc-?(num|number|csc|exp)|card-?(num|number)|otp|one-?time-?code|pin)([-_\s]|$)/i,d=/^(block|flex|grid|list-item|table|flow-root|table-caption|table-row-group|table-header-group|table-footer-group|table-row|-webkit-box)$/,c=/^(inline-block|inline-flex|inline-grid|inline-table|table-cell|-webkit-inline-box)$/,p=/^(ul|ol|table|pre|blockquote|h[1-6]|code|details)$/,b=[],g=[],h={nodes:0,frames:0},u=0,S="",m=O=>String(O||"").replace(/\s+/g," ").trim(),w=O=>{if(O.localName!=="input"&&O.localName!=="textarea")return!1;let C=String(O.getAttribute("autocomplete")||"").toLowerCase();return O.type==="password"||/(^|\s)(cc-|one-time-code)/.test(C)||i.test(`${O.getAttribute("name")||""} ${O.id||""}`)},v=(O,C="")=>O===""?"":(g.push(O),`

${g.length-1}${C}

`),x=O=>O.replace(/\u0001(\d+)[\u0002\u0003]/g,(C,y)=>x(g[Number(y)])),E=O=>O.split(`
`).map(C=>C.replace(/[ \t\f\v\u00a0\u2028\u2029]+/g," ").trim().replace(/^· /,"")).join(`
`).replace(/\n{3,}/g,`

`).replace(/\u0003\n\n(?=\u0001\d+\u0003)/g,`
`).trim(),I=O=>x(E(O)),M=O=>I(O).replace(/\s*\n+\s*/g," ").trim(),R=O=>(O.ownerDocument.defaultView||window).getComputedStyle(O),z=O=>{if(O.shadowRoot)return O.shadowRoot.childNodes;if(O.localName==="slot"&&typeof O.assignedNodes=="function"){let C=O.assignedNodes();if(C.length>0)return C}return O.childNodes},H=()=>S?!0:(u>e.chars?S=`the text passed ${e.chars} characters`:h.nodes>e.nodes?S=`the page has more than ${e.nodes} nodes`:h.nodes%512===0&&performance.now()-t>e.ms&&(S=`reading took longer than ${e.ms} ms`),S!==""),V=O=>O.getAttribute("role")||n[O.localName]||(O.localName==="input"?r[O.type]||"textbox":O.isContentEditable?"textbox":O.localName),te=O=>{let C=O.getBoundingClientRect();return C.width>0&&C.height>0},Z=(O,C)=>{if(b.length>=e.items||C.visibility!=="visible"||!O.matches(a)||!te(O))return null;let y={role:V(O)},k=w(O);return O.href&&(y.href=String(O.href)),(O.localName==="input"||O.localName==="textarea")&&!k&&!s.has(O.type)&&O.value&&(y.value=String(O.value).slice(0,120)),O.localName==="select"&&O.selectedOptions?.length&&(y.value=m([...O.selectedOptions].map(P=>P.label||P.text).join(", ")).slice(0,120)),O.checked&&(y.checked=!0),O.disabled&&(y.disabled=!0),b.push(y),{item:y,number:b.length,secret:k}},ae=(O,C,y)=>m(O.getAttribute("aria-label")||C||(O.localName==="input"&&!y&&s.has(O.type)?O.value:"")||O.getAttribute("placeholder")||O.title||O.getAttribute("alt")||O.querySelector?.("img[alt]")?.alt||O.getAttribute("name")||"").slice(0,80),ie=(O,C)=>{let y=Math.max(2,...(O.match(/`{3,}/g)||[]).map(P=>P.length)),k="`".repeat(y+1);return`${k}${C}
${O.replace(/\n+$/,"")}
${k}`},we=O=>{let C=`${O.className||""} ${O.querySelector?.("code")?.className||""}`;return/(?:^|\s)(?:lang|language)-([\w+#.-]+)/.exec(C)?.[1]||""},ne=(O,C)=>{let y=O.localName==="ol",k=y&&Number(O.getAttribute("start")||1)||1,P=[];for(let _ of z(O)){if(H())break;if(_.nodeType!==1||_.localName!=="li"){let K=I(Ge(_,C));K&&P.push(K);continue}let Y=R(_);if(Y.display==="none")continue;let le=I(Ae(_,{...C,depth:C.depth+1,shown:Y.visibility==="visible"}));le.includes("```")||(le=le.replace(/\n{2,}/g,`
`));let ye=y?`${k++}. `:"- ";if(le==="")continue;let q=" ".repeat(ye.length);P.push(le.split(`
`).map((K,oe)=>(oe===0?ye:K?q:"")+K).join(`
`))}return v(P.join(`
`))},fe=(O,C)=>I(Ae(O,C)).replace(/\n+/g," <br> ").replace(/\|/g,"\\|"),Oe=(O,C)=>{let y=O.getAttribute("role");return y==="presentation"||y==="none"||O.querySelector("table")?!0:!C.some(k=>k.cells.length>1)},xe=(O,C)=>{let y=[...O.rows].filter(q=>R(q).display!=="none"),k=O.caption?M(Ae(O.caption,C)):"";if(Oe(O,y))return y.map(q=>[...q.cells].map(K=>`

${Ae(K,C)}

`).join("")).join("");let P=[],_=[],Y=0;for(let q of y.slice(0,e.tableRows+1)){if(H())break;let K=[],oe=0,Pe=()=>{for(;_[oe]?.left>0;)K[oe]=_[oe].text,_[oe].left-=1,oe+=1};for(let Be of q.cells){if(Pe(),R(Be).display==="none")continue;let j=fe(Be,C),ee=Math.max(1,Math.min(e.tableCols,Number(Be.colSpan)||1)),ve=Math.max(1,Math.min(e.tableRows,Number(Be.rowSpan)||1));for(let St=0;St<ee;St+=1)K[oe]=St===0?j:"",ve>1&&(_[oe]={text:St===0?j:"",left:ve-1}),oe+=1}Pe(),Y=Math.max(Y,K.length),P.push(K)}if(Y=Math.min(Y,e.tableCols),P.length===0||Y===0)return k?`

${k}

`:"";let le=q=>`| ${Array.from({length:Y},(K,oe)=>q[oe]??"").join(" | ")} |`,ye=[le(P[0]),`|${" --- |".repeat(Y)}`,...P.slice(1).map(le)];return y.length>e.tableRows+1&&ye.push(`\u2026 (table cut: ${y.length-e.tableRows-1} more rows)`),`${k?`

Table: ${k}`:""}${v(ye.join(`
`))}`},Ee=(O,C)=>{let y=null;try{y=O.contentDocument}catch{y=null}let k=(()=>{try{return y?.location?.href||O.src||O.getAttribute("src")||"about:blank"}catch{return O.src||"about:blank"}})();if(!y)return`

[iframe (cross-origin, not readable): ${k}]

`;if(C.frames>=e.frameDepth)return`

[iframe (nested too deep, not read): ${k}]

`;h.frames+=1;let P=m(O.title||y.title),_=y.body?I(Ae(y.body,{...C,frames:C.frames+1,depth:C.depth+1,shown:!0,pre:!1})):"";return v(`[iframe: ${P?`${P} (${k})`:k}]
${_||"(no text)"}
[iframe end]`)};function Ae(O,C){let y="";for(let k of z(O)){if(H())break;y+=Ge(k,C)}return y}function Ge(O,C){if(h.nodes+=1,O.nodeType===3){if(!C.shown)return"";let ee=O.data.replace(/[\u0000-\u0008\u000b\u000c\u000e-\u001f]/g,""),ve=C.pre?ee:ee.replace(/[\t\n\r ]+/g," ");return u+=ve.length,ve}if(O.nodeType!==1)return"";let y=O,k=y.localName;if(o.has(k)||C.depth>e.depth||H())return"";let P=R(y),_=P.display;if(_==="none"||P.contentVisibility==="hidden")return"";let Y=P.visibility==="visible",le=String(P.whiteSpace||"").startsWith("pre")||P.whiteSpace==="break-spaces",ye={...C,depth:C.depth+1,shown:Y};if(_==="contents"&&!p.test(k)&&!y.matches(a))return Ae(y,ye);if(P.overflowX!=="visible"||P.overflowY!=="visible"){let ee=y.getBoundingClientRect();if(ee.width===0||ee.height===0)return""}if(k==="br")return`
`;if(k==="hr")return`

---

`;if(k==="img"){let ee=m(y.getAttribute("alt"));return Y&&ee?`[image: ${ee}]`:""}if(k==="canvas"){let ee=y.getBoundingClientRect();return ee.width>=200&&ee.height>=100?`

[canvas: drawn content, not readable]

`:""}if(k==="iframe"||k==="frame"){let ee=y.getBoundingClientRect();return k==="iframe"&&(ee.width<2||ee.height<2)?"":Ee(y,ye)}let q=Z(y,P),K=q?`[#${q.number}]`:"";if(k==="input"||k==="textarea"||k==="select")return q&&(q.item.name=ae(y,k==="select"?"":y.labels?.[0]?m(y.labels[0].textContent):"",q.secret)),K?` ${K} `:"";let oe;if(k==="pre"){let ee=Y?String(y.innerText||y.textContent||""):"";u+=ee.length,oe=ee.trim()?v(ie(ee,we(y))):""}else if(k==="table")oe=xe(y,ye);else if(k==="ul"||k==="ol")oe=ne(y,ye);else if(k==="details"&&!y.open){let ee=[...y.children].find(ve=>ve.localName==="summary");oe=ee?Ge(ee,ye):""}else oe=Ae(y,{...ye,pre:le});q&&(q.item.name=ae(y,M(oe),q.secret));let Pe=/^h([1-6])$/.exec(k)?.[1]||(y.getAttribute("role")==="heading"?y.getAttribute("aria-level")||"2":"");if(Pe){let ee=M(oe);return ee?`

${"#".repeat(Math.min(6,Number(Pe)||2))} ${ee}${K}

`:K}if(k==="code"&&!C.pre){let ee=M(oe);if(!ee)return K;let ve=ee.includes("`")?"``":"`";return`${ve}${ee}${ve}${K}`}if(k==="blockquote"){let ee=I(oe);return ee?v(ee.split(`
`).map(ve=>ve?`> ${ve}`:">").join(`
`)):""}let Be=oe.trimEnd().length,j=K?`${oe.slice(0,Be)}${K}${oe.slice(Be)}`:oe;return C.pre&&!d.test(_)?j:le&&d.test(_)&&k!=="pre"?v(x(j).replace(/[ \t]+$/gm,"").replace(/\n{3,}/g,`

`).replace(/^\n+|\s+$/g,""),""):d.test(_)?`

${j}

`:c.test(_)?` ${j} `:k==="li"?` \xB7 ${j}`:j}let ge=document.body,Ne="";ge&&(Ne=I(Ge(ge,{depth:0,frames:0,shown:!0,pre:!1})).replace(/\u00a0/g," ")),Ne.length>e.chars&&(Ne=Ne.slice(0,e.chars),S||=`the text passed ${e.chars} characters`);let Me={url:location.href,title:document.title,lang:document.documentElement.lang||"",description:document.querySelector('meta[name="description"]')?.content||"",selection:String(getSelection()||"").slice(0,4e3),format:"markdown",text:Ne,items:b,stats:{...h,ms:Math.round(performance.now()-t)}};return S&&(Me.truncated=S),Me}var Ru=(e=Iu)=>`(${Au})(${JSON.stringify(e)})`,Ll=Ru();var Lu=Tt.browsers,Ou=6,Bu=1e4,Pu=3e3,Du=200,_n={left:0,top:0,width:800,height:600},Mu="https://www.bing.com/search?q=",_u=`(() => {
  const meta = key => document.querySelector('meta[name="' + key + '"],meta[property="' + key + '"]')?.content ?? ''
  const paragraph = [...document.querySelectorAll('main p, article p, p')].map(node => node.innerText ?? '').find(text => text.trim().length > 40) ?? ''
  const text = meta('description') || meta('og:description') || paragraph || document.body?.innerText || ''
  return text.replace(/\\s+/g, ' ').trim().slice(0, 200)
})()`,ju={url:"",title:"",favicon:null,loading:!1,canGoBack:!1,canGoForward:!1,error:null,live:!1,excerpt:""};function zu(e,t,o){let a=new Map,n={url:"",title:"",loading:!1,canGoBack:!1,canGoForward:!1},r=(s,i={})=>{for(let d of a.get(s)??[])d({type:s,...i})};return{isAppViewProxy:!0,style:{},dataset:{},addEventListener(s,i,d={}){a.set(s,[...a.get(s)??[],i]),d.signal?.addEventListener("abort",()=>this.removeEventListener(s,i),{once:!0})},removeEventListener(s,i){a.set(s,(a.get(s)??[]).filter(d=>d!==i))},setAttribute(){},remove(){e.views.place(o,null,!1)},getURL(){return n.url},getTitle(){return n.title},isLoading(){return n.loading},canGoBack(){return n.canGoBack},canGoForward(){return n.canGoForward},loadURL(s){return e.views.navigate(t,o,s)},executeJavaScript(s){return e.views.read(t,o,s)},goBack(){return e.views.command(t,o,"back")},goForward(){return e.views.command(t,o,"forward")},reload(){return e.views.command(t,o,"reload")},stop(){return e.views.command(t,o,"stop")},focus(){return e.views.focus(t,o)},update(s){Object.assign(n,s),r("did-navigate"),r("did-stop-loading"),r("page-title-updated"),n.loading||r("dom-ready")}}}var $u=/^(169\.254\.\d+\.\d+|\[fd00:ec2::254\]|metadata\.google\.internal)$/i,Ol="Cloud metadata addresses do not open here.",Bl=e=>URL.canParse(e)&&$u.test(new URL(e).hostname);function Fu(e){let t=String(e??"").trim();if(t==="")return null;if(/^[a-z][a-z\d+.-]*:\/\//i.test(t))return/^https?:\/\//i.test(t)&&URL.canParse(t)?new URL(t).href:null;if(/^(about|javascript|data|file|blob|chrome|devtools|view-source):/i.test(t))return null;let o=t.split(/[/?#]/)[0],a=/^(localhost|127(\.\d+){3}|10(\.\d+){3}|192\.168(\.\d+){2}|172\.(1[6-9]|2\d|3[01])(\.\d+){2}|\[[\da-f:]+\])(:\d+)?$/i.test(o);return!/\s/.test(t)&&(a||/^[^\s.]+(\.[^\s.]+)+(:\d+)?$/.test(o))&&URL.canParse(`http://${t}`)?new URL(`${a?"http":"https"}://${t}`).href:`${Mu}${encodeURIComponent(t)}`}function Pl({bridge:e,createSource:t,storage:o=globalThis.localStorage,document:a=globalThis.document,guestFactory:n}){let r=new Map,s=new Map,i=t({}),d=t({}),c=t({}),p=Ht(Lu,o),b=p.read(),g=new Set,h,u=null,S=null,m=!1,w=0,v=!1,x=0,E=n??(e.views?({botId:C,tabId:y})=>({element:zu(e,C,y),appView:!0}):({document:C})=>({element:C.createElement("webview"),appView:!1})),I=e.views?.subscribe?.(C=>{if(v)return;let{botId:y,tabId:k}=C??{};if(!y||!k)return;if(C.type==="closed"){r.get(k)?.stop(),r.delete(k),s.delete(k),i.set(Y=>{let le=Y[y];if(!le)return Y;let ye=le.ids.filter(q=>q!==k);if(ye.length===0){let q={...Y};return delete q[y],q}return{...Y,[y]:{ids:ye,active:le.active===k?ye.at(-1):le.active}}}),d.set(Y=>{let{[k]:le,...ye}=Y;return ye}),H(y);return}s.has(k)||s.set(k,y),C.type==="created"&&(V(y),i.set(_=>{let Y=_[y]??{ids:[],active:null};return Y.ids.includes(k)?_:{..._,[y]:{ids:[...Y.ids,k],active:k}}}),R(k,{url:C.url??"",title:C.title??"",live:!0}),H(y),fe(k));let P=r.get(k);P?.appView&&(P.botAttached=C.botAttached===!0,P.ready=C.loading!==!0,P.element.update(C),P.ready&&(ie(P),ae(k))),R(k,C)}),M=(C,y)=>b[C]?.tabs?.find(k=>k.id===y),R=(C,y)=>d.set(k=>{let P=s.get(C);return{...k,[C]:{...ju,...M(P,C),...k[C],...y}}}),z=(C,y)=>{b=p.update(k=>pi(k,C,y),b)},H=C=>{let y=i.getSnapshot()[C],k=d.getSnapshot();z(C,y&&{tabs:y.ids.map(P=>({id:P,url:k[P]?.url??"",title:k[P]?.title??""})),active:y.active})},V=C=>{if(i.getSnapshot()[C]!==void 0)return;let y=b[C]?.tabs??[],k=y.map(_=>_.id),P=k.includes(b[C]?.active)?b[C].active:k.at(-1)??null;for(let _ of y)s.set(_.id,C);i.set(_=>({..._,[C]:{ids:k,active:P}}));for(let _ of y)R(_.id,{url:_.url??"",title:_.title??"",live:!1})},te=()=>(h?.isConnected||(h=a.createElement("div"),h.className="bt-browser-layer",Object.assign(h.style,{position:"fixed",inset:"0",zIndex:"41",pointerEvents:"none"}),a.body.append(h)),h),Z=C=>{let y=S??_n;if(C.appView){e.views.place(C.tabId,y,u===C.tabId&&m&&!!S);return}Object.assign(C.element.style,{left:`${y.left}px`,top:`${y.top}px`,width:`${y.width}px`,height:`${y.height}px`,visibility:u===C.tabId&&m&&S?"visible":"hidden"})};async function ae(C){let y=r.get(C);if(y===void 0||!y.ready||!/^https?:/i.test(y.element.getURL()))return!1;let k,P=new Promise(_=>{k=setTimeout(()=>_(""),Pu)});try{let _=await Promise.race([y.element.executeJavaScript(_u),P]);return typeof _!="string"||_===""||r.get(C)!==y?!1:(R(C,{excerpt:_}),!0)}catch{return!1}finally{clearTimeout(k)}}let ie=C=>{let{element:y}=C;if(!C.ready)return;let k=y.getURL();if(k.startsWith("about:blank#"))return;C.fresh&&(y.clearHistory(),C.fresh=!1);let P=y.getTitle();R(C.tabId,{url:k,title:P,loading:y.isLoading(),canGoBack:y.canGoBack(),canGoForward:y.canGoForward(),live:!0}),H(C.botId)};async function we(C){let y=s.get(C),k=await E({bridge:e,document:a,botId:y,tabId:C});if(v)return;let P=d.getSnapshot()[C]?.url||M(y,C)?.url,_=k.appView?void 0:await e.acquire(`bot:${y}`);if(v){_&&await e.release(_.lease).catch(()=>{});return}if(k.appView&&(await e.views.create(y,C,P??""),v)){await e.views.place(C,S??_n,!1).catch(()=>{});return}let Y=k.element;Y.dataset.sidebarBrowserFrame="webview",Object.assign(Y.style,{position:"fixed",display:"flex",border:"0",pointerEvents:"auto",background:"#fff"}),Y.dataset.btBrowser=C,k.appView||(Y.setAttribute("name",_.lease),Y.setAttribute("partition",_.partition),Y.setAttribute("allowpopups",""),Y.setAttribute("src",`about:blank#${_.lease}`));let le={botId:y,tabId:C,element:Y,lease:_?.lease,appView:k.appView,botAttached:!1,ready:!1,fresh:!k.appView,pending:k.appView?void 0:P,usedAt:Date.now()},ye=new AbortController;le.stop=()=>ye.abort();let{signal:q}=ye;if(!k.appView){let K=e.onOpenRequested(_.lease,oe=>{Ee(y,oe)});q.addEventListener("abort",K,{once:!0})}Y.addEventListener("dom-ready",()=>{if(le.ready=!0,ie(le),le.pending){let K=le.pending;le.pending=void 0,Y.loadURL(K).catch(()=>{})}},{signal:q});for(let K of["did-navigate","did-navigate-in-page","did-start-loading","did-stop-loading","page-title-updated"])Y.addEventListener(K,()=>ie(le),{signal:q});if(Y.addEventListener("did-stop-loading",()=>{ae(C)},{signal:q}),Y.addEventListener("page-favicon-updated",K=>{let oe=K.favicons?.[0];typeof oe=="string"&&oe.startsWith("data:")&&R(C,{favicon:oe})},{signal:q}),Y.addEventListener("did-start-navigation",K=>{if(K.isMainFrame){if(Bl(K.url)){Y.stop(),R(C,{loading:!1,error:Ol});return}R(C,{loading:!0,error:null})}},{signal:q}),Y.addEventListener("did-fail-load",K=>{K.isMainFrame&&K.errorCode!==-3&&R(C,{loading:!1,error:K.errorDescription||`Error ${K.errorCode}`})},{signal:q}),Y.addEventListener("render-process-gone",()=>{r.get(C)!==void 0&&(xe(C),R(C,{loading:!1,error:"The page crashed."}))},{signal:q}),r.set(C,le),k.appView||te().append(Y),Z(le),R(C,{live:!0,loading:!!le.pending}),k.appView){let K=(await e.views.sync(y)).find(oe=>oe.tabId===C);if(v||r.get(C)!==le)return;K&&(le.botAttached=K.botAttached===!0,Y.update(K))}return le}let ne=new Map;function fe(C){if(v)return Promise.resolve(void 0);let y=r.get(C);if(y)return Promise.resolve(y);let k=ne.get(C);return k===void 0&&(k=we(C).catch(P=>{v||(console.warn("[Godbot] browser acquire",P),R(C,{loading:!1,error:String(P?.message??P)}))}).finally(()=>ne.delete(C)),ne.set(C,k),k.then(()=>Oe())),k}function Oe(){let C=[...r.values()].filter(y=>!y.appView&&!y.botAttached&&y.tabId!==u).sort((y,k)=>y.usedAt-k.usedAt);for(;[...r.values()].filter(y=>!y.appView).length>Ou&&C.length>0;)xe(C.shift().tabId)}async function xe(C){let y=r.get(C);if(y!==void 0){if(y.appView){await e.views.place(C,S??_n,!1);return}r.delete(C),y.stop(),y.element.remove(),R(C,{live:!1,loading:!1}),await e.release(y.lease).catch(k=>console.warn("[Godbot] browser release",k))}}function Ee(C,y){V(C);let k=`t${Date.now().toString(36)}-${++x}`;return s.set(k,C),i.set(P=>{let _=P[C]??{ids:[],active:null};return{...P,[C]:{ids:[..._.ids,k],active:k}}}),R(k,{url:"",title:"",live:!1}),typeof y=="string"&&y!==""&&Me(k,y),H(C),k}async function Ae(C,y){let k=i.getSnapshot()[C];k===void 0||!k.ids.includes(y)||(await ne.get(y)?.catch(()=>{}),u===y&&await Ne(null),r.get(y)?.appView?(await e.views.close(C,y),r.get(y)?.stop(),r.delete(y)):await xe(y),i.set(P=>{let _=P[C];if(_===void 0||!_.ids.includes(y))return P;let Y=_.ids.indexOf(y),le=_.ids.filter(K=>K!==y),ye=_.active===y?le[Math.min(Y,le.length-1)]??null:_.active,q={...P};return le.length===0?delete q[C]:q[C]={ids:le,active:ye},q}),s.delete(y),d.set(P=>{if(P[y]===void 0)return P;let{[y]:_,...Y}=P;return Y}),H(C))}function Ge(C,y){V(C);let k=i.getSnapshot()[C];k===void 0||!k.ids.includes(y)||k.active===y||(i.set(P=>({...P,[C]:{...k,active:y}})),H(C))}let ge=C=>i.getSnapshot()[C]?.active??null;async function Ne(C,y=null){if(v)return;if(C!==null&&C===u&&m&&y!==null){S=y;let P=r.get(C);P&&Z(P),clearTimeout(w),w=setTimeout(()=>{for(let _ of r.values())Z(_)},Du);return}u=C,y&&(S=y),m=C!==null&&y!==null;for(let P of r.values())Z(P);if(C===null)return;let k=await fe(C);k===void 0||v||u!==C||r.get(C)!==k||(k.usedAt=Date.now(),Z(k))}async function Me(C,y){if(v)return!1;let k=Fu(y);if(k===null||Bl(k))return R(C,{error:k===null?"Only http and https addresses open here.":Ol}),!1;let P=await fe(C);return P===void 0||v||r.get(C)!==P?!1:(R(C,{url:k,loading:!0,error:null}),H(s.get(C)),P.ready?P.element.loadURL(k).catch(()=>{}):P.pending=k,!0)}async function O(C){V(C);for(let y of i.getSnapshot()[C]?.ids??[])await ne.get(y)?.catch(()=>{}),u===y&&await Ne(null),r.get(y)?.appView?(await e.views.close(C,y),r.get(y)?.stop(),r.delete(y)):await xe(y),s.delete(y),d.set(k=>{if(k[y]===void 0)return k;let{[y]:P,..._}=k;return _});i.set(y=>{if(y[C]===void 0)return y;let{[C]:k,...P}=y;return P}),z(C,void 0),g.delete(C),await e.forget?.(`bot:${C}`)?.catch(y=>console.warn("[Godbot] browser forget",y))}return{tabs:i,pages:d,holds:c,setHolds(C){c.set(C&&typeof C=="object"?C:{})},ensureTabs:V,openTab:Ee,closeTab:Ae,activate:Ge,preview:ae,show:Ne,navigate:Me,command(C,y){let k=r.get(C);k?.ready&&(y==="back"&&k.element.canGoBack()?k.element.goBack():y==="forward"&&k.element.canGoForward()?k.element.goForward():y==="reload"?k.element.reload():y==="stop"&&k.element.stop())},focus(C){r.get(C)?.element.focus()},openPages(){let C={},y=d.getSnapshot();for(let[k,P]of Object.entries(i.getSnapshot())){let _=P.active,Y=_?r.get(_):void 0,le=_?y[_]:void 0;Y?.ready&&le?.url&&(C[k]={url:le.url,title:le.title})}return C},async read(C){let y=ge(C),k=y?r.get(y):void 0;if(!k?.ready)throw new Error("This Bot has no browser page open.");let P,_=new Promise((Y,le)=>{P=setTimeout(()=>le(new Error("The page took too long to read.")),Bu)});try{return await Promise.race([k.element.executeJavaScript(Ll),_])}finally{clearTimeout(P)}},noteRead(C){let y=ge(C);y&&R(y,{readAt:Date.now()})},release:xe,forget:O,retain(C){let y=new Set(C),k=new Set([...Object.keys(i.getSnapshot()),...Object.keys(b),...s.values(),...g]);for(let P of r.values())k.add(P.botId);for(let P of y)g.add(P);return Promise.all([...k].filter(P=>!y.has(P)).map(O))},dispose(){if(!v){v=!0,clearTimeout(w);for(let C of r.values())C.appView?(r.delete(C.tabId),C.stop(),e.views.place(C.tabId,S??_n,!1).catch(()=>{})):xe(C.tabId);I?.(),h?.remove()}}}}var Uu=e=>new Promise(t=>setTimeout(t,e));function Dl({browsers:e,post:t,clientId:o=globalThis.crypto.randomUUID(),retryMs:a=1e3}){let n=!1,r,s="",i=new Map,d=async({id:b,botId:g})=>{let h=i.get(b);h===void 0&&(h=(async()=>{try{let u={id:b,ok:!0,page:await e.read(g)};return e.noteRead(g),u}catch(u){return{id:b,ok:!1,error:u instanceof Error?u.message:String(u)}}})(),i.set(b,h),i.size>200&&i.delete(i.keys().next().value)),await t("browser-result",await h).catch(u=>console.warn("[Godbot] browser result",u))},c=async()=>{let b=0;for(;!n;){r=new AbortController;let g=e.openPages();s=JSON.stringify(g);try{let h=await t("browser-wait",{clientId:o,open:g},r.signal);e.setHolds?.(h?.holds),b=0;let u=Array.isArray(h)?h:h?.requests;for(let S of Array.isArray(u)?u:[])d(S)}catch{if(n)return;if(r.signal.aborted)continue;b+=1,await Uu(Math.min(3e4,a*2**Math.min(b,5)))}}},p=e.pages.subscribe(()=>{JSON.stringify(e.openPages())!==s&&r?.abort()});return c(),()=>{n=!0,p(),r?.abort()}}var Ml=["data-rightbar-collapsed","data-rightbar-fullscreen"];function jn(e){return e.querySelector("[data-rightbar-fullscreen]")?!0:e.querySelector("[data-rightbar-collapsed]")?!1:e.querySelector("[data-rightbar-col]")!==null}function _l(e){return e?"collapse-column":null}function jl(e,t){return e?t?"collapse-column":"close-drawer":null}function zl(e){let t=null;return{moved(){let o=t={};e(()=>{t===o&&(t=null)})},get pending(){return t!==null}}}var zn="bot-mention",qu=5;function Wu(e){let t=e.filter(o=>o?.name);return{id:zn,order:qu,match(o,a,n){if(t.length===0)return;let r=n.read("sessionLabels")??[],s=Ga(o,t,{references:r}).find(i=>i.bot!==void 0&&i.start>=a);if(s!==void 0)return{id:zn,start:s.start,end:s.end,data:{botId:s.bot.id,label:o.slice(s.start+1,s.end)}}}}}function $l(e,t){let o,a,n=()=>{let s=t.getSnapshot().bots??[],i=JSON.stringify(s.filter(d=>d?.name).map(d=>[d.id,d.name]));i!==o&&(o=i,a?.(),a=e.register(Wu(s)))};n();let r=t.subscribe(n);return()=>{r(),a?.()}}function Fl({work:e,roster:t,shownSession:o,openSession:a,since:n=Date.now()}){if(typeof window<"u"&&typeof nn()?.notify=="function")return()=>{};let r=new Set,s=()=>{let i=e.getSnapshot().approvals??[];for(let d of r)i.some(c=>c.id===d)||r.delete(d);if(!(typeof Notification!="function"||Notification.permission!=="granted"))for(let d of i){if(r.has(d.id)||(r.add(d.id),(d.at??0)<n))continue;let c=d.roomId??d.sessionId;if(document.visibilityState==="visible"&&o()===c)continue;let{byId:p,roomsById:b}=t.getSnapshot(),g=d.roomId?b[d.roomId]:void 0,h=new Notification(N("{name} is waiting for your approval",{name:p[d.botId]?.name??N("A Bot")}),{body:[g?.name,d.tool].filter(Boolean).join(" \xB7 "),tag:`godbot-approval-${d.id}`});h.onclick=()=>{window.focus(),a(d.roomId??d.botId),h.close()}}};return s(),e.subscribe(s)}function Ul({list:e,open:t,refresh:o,current:a,begin:n,done:r}){let s=()=>{};return i=>{s(),s=()=>{};let d=()=>e.getSnapshot().byId?.[i]!==void 0;if(d()){t(i);return}let c=a?.();n?.(i);let p=!0,b=()=>{p&&(p=!1,s=()=>{},r?.(i))},g=e.subscribe(()=>{if(a?.()!==c){g(),b();return}d()&&(g(),b(),t(i))});s=()=>{g(),b()},o?.()}}function ql(e,t){let o=Math.min(Math.max(t,0),8);return Math.min(e*2**o,Math.max(e,5e3))}function Wl(e,t){return Object.values(e?.bots??{}).some(o=>o?.waitingFor==="user-idle")||Object.values(t?.bots??{}).some(o=>o?.level==="foreground")}var Gl=["pointermove","pointerdown","keydown","wheel","touchstart"],Vl=["animationstart","animationcancel","animationend"],Gu=e=>e?.effect?.getTiming?.().iterations===1/0,Vu=e=>{let t=e??null;for(;t?.ownerSVGElement;)t=t.ownerSVGElement;return t};function Hl({doc:e=document,win:t=window,restMs:o=3e4,now:a=()=>Date.now()}={}){if(typeof e?.getAnimations!="function")return()=>{};let n=new Map,r=new Set,s=new Map,i=new WeakMap,d=a(),c=e.hidden===!0,p=0,b=!1,g=!1,h=R=>!c&&i.get(n.get(R))!==!1,u=()=>{for(let R of n.keys())h(R)?r.delete(R)&&R.playState==="paused"&&R.play():R.playState==="running"&&(R.pause(),r.add(R))},S=typeof t.IntersectionObserver=="function"?new t.IntersectionObserver(R=>{for(let z of R)i.set(z.target,z.isIntersecting);u()}):null,m=R=>{let z=s.get(R)??0;s.set(R,z+1),z===0&&S?.observe(R)},w=R=>{let z=(s.get(R)??1)-1;if(z>0){s.set(R,z);return}s.delete(R),i.delete(R),S?.unobserve(R)},v=()=>{if(b=!1,g)return;let R=new Set(e.getAnimations().filter(Gu));for(let[z,H]of n)R.has(z)||(n.delete(z),r.delete(z)&&z.playState==="paused"&&z.play(),H&&w(H));for(let z of R){if(n.has(z))continue;let H=Vu(z.effect?.target);n.set(z,H),H&&m(H)}u()},x=()=>{b||(b=!0,Promise.resolve().then(v))},E=()=>{p=0;let R=d+o-a();if(R>0){p=t.setTimeout(E,R);return}c=!0,v()},I=()=>{d=a(),p||(p=t.setTimeout(E,o)),c&&e.hidden!==!0&&(c=!1,v())},M=()=>{e.hidden===!0?(c=!0,v()):I()};for(let R of Gl)t.addEventListener(R,I,{capture:!0,passive:!0});t.addEventListener("focus",I),e.addEventListener("visibilitychange",M);for(let R of Vl)e.addEventListener(R,x,!0);return p=t.setTimeout(E,o),v(),()=>{g=!0;for(let R of Gl)t.removeEventListener(R,I,{capture:!0});t.removeEventListener("focus",I),e.removeEventListener("visibilitychange",M);for(let R of Vl)e.removeEventListener(R,x,!0);p&&t.clearTimeout(p),S?.disconnect();for(let R of r)R.playState==="paused"&&R.play();r.clear(),n.clear(),s.clear()}}function Kl(e,t,o){return o!==void 0&&e.byId[o]===void 0?o:t!==void 0&&e.byId[t]?.blank===!0?t:void 0}function Jl(e,t,o){let a=e.get(t);if(a!==void 0)return a;let r=Promise.resolve().then(o).finally(()=>{e.get(t)===r&&e.delete(t)});return e.set(t,r),r}var Ve=_e(Ue(),1);var Hu=e=>e.replace(/\r\n?/gu,`
`).split(`
`).map(t=>`> ${t}`).join(`
`),Yl=(e,t)=>t.trim()?`${e}

${t.trim()}`:e,Ku=(e,t)=>Hu(Yl(e,t)),Ju=e=>e.key==="Enter"&&!e.shiftKey&&!e.isComposing&&e.keyCode!==229?e.ctrlKey||e.metaKey?"send":"add":null;function Yu(e,t,o){return e.insertQuote(Yl(t,o))}function Ql({sessionId:e,dismiss:t,readText:o,clearSelection:a,inputActions:n,useSession:r,useRoster:s,actions:i,t:d}){let c=r(ne=>!ne.removed&&(ne.subagent===null||ne.subagent.address.mode==="continuable"&&ne.subagent.parentAvailable===!0)),p=s(ne=>ne.byId[e]!==void 0||ne.roomsById[e]!==void 0),[b,g]=(0,Ve.useState)(!1),[h,u]=(0,Ve.useState)(null),[S,m]=(0,Ve.useState)(""),[w,v]=(0,Ve.useState)(!1),[x,E]=(0,Ve.useState)(!1),I=(0,Ve.useRef)(null),M=(0,Ve.useRef)(!1),R=(0,Ve.useRef)(null);if((0,Ve.useEffect)(()=>{c||t()},[c,t]),(0,Ve.useEffect)(()=>{!p||!c||!b||(I.current?.focus(),typeof window<"u"&&window.dispatchEvent(new Event("resize")))},[p,c,b]),(0,Ve.useEffect)(()=>()=>clearTimeout(R.current),[]),!c)return null;let z=()=>{a(),E(!0),clearTimeout(R.current),R.current=setTimeout(t,In()?0:160)},H=()=>{a(),t()},V=()=>h??o(),te=()=>{let ne=o();if(ne===null){t();return}n.insertQuote(ne)&&H()},Z=()=>{let ne=o();if(ne===null){t();return}u(ne),g(!0)},ae=()=>{let ne=V();if(ne===null){z();return}x||Yu(n,ne,S)&&z()},ie=async()=>{let ne=V();if(ne===null){z();return}if(!(M.current||x)){M.current=!0,v(!0);try{await i.send(e,Ku(ne,S)),z()}catch(fe){i.reportError(fe,"text-annotation"),v(!1),M.current=!1,I.current?.focus()}}},we=ne=>{if(ne.key==="Escape"){ne.preventDefault(),ne.stopPropagation(),z();return}let fe=Ju(ne);fe!==null&&(ne.preventDefault(),ne.stopPropagation(),fe==="add"?ae():ie())};return p?b?(0,Ve.createElement)("section",{className:"bt-annotation","aria-label":N("Annotate quote"),"data-leaving":x||void 0,onPointerDown:ne=>ne.stopPropagation()},(0,Ve.createElement)("label",{className:"bt-annotation-label",htmlFor:"bt-annotation-field"},N("Annotation")),(0,Ve.createElement)("blockquote",{className:"bt-annotation-quote"},V()),(0,Ve.createElement)("textarea",{id:"bt-annotation-field",ref:I,value:S,rows:3,placeholder:N("Add an annotation\u2026"),"aria-label":N("Annotation"),disabled:w||x,onChange:ne=>m(ne.target.value),onKeyDown:we}),(0,Ve.createElement)("div",{className:"bt-annotation-actions"},(0,Ve.createElement)("button",{type:"button",className:"bt-annotation-add",disabled:w||x,onClick:ae,title:N("Add quote and annotation to the composer \xB7 Enter")},N("Add")),(0,Ve.createElement)("button",{type:"button",className:"bt-annotation-send",disabled:w||x,onClick:()=>{ie()},title:N("Send quote and annotation \xB7 Ctrl+Enter")},w?N("Sending\u2026"):N("Send")))):(0,Ve.createElement)("div",{className:"bt-selection-actions"},(0,Ve.createElement)("button",{type:"button",className:"bt-selection-action","aria-label":d("quote.add"),onPointerDown:ne=>ne.preventDefault(),onClick:te},d("quote.add")),(0,Ve.createElement)("button",{type:"button",className:"bt-selection-action bt-quote-annotate","aria-label":N("Annotate"),onPointerDown:ne=>ne.preventDefault(),onClick:Z},N("Annotate"))):(0,Ve.createElement)("button",{type:"button",className:"bt-quote-plain","aria-label":d("quote.add"),onPointerDown:ne=>ne.preventDefault(),onClick:te},d("quote.add"))}var Xl=`
.bt-selection-actions{display:inline-flex;align-items:stretch;overflow:hidden;border-radius:10px;background:var(--dsw-alias-button-floating-fill,var(--bt-card));border:1px solid var(--bt-line-2);box-shadow:var(--dsw-elevation-panel,var(--bt-glass-shadow));animation:bt-annotation-in ${sn.duration}ms ${sn.easing},bt-annotation-veil .12s ease-out}
.bt-selection-action{display:inline-flex;align-items:center;gap:5px;height:30px;border:0;border-radius:0;margin:0;padding:0 12px;background:transparent;color:var(--dsw-alias-label-primary,var(--bt-ink));font:500 13px/18px var(--bt-font);cursor:pointer;white-space:nowrap;touch-action:manipulation;transition:background-color .12s ease}
.bt-selection-action+.bt-selection-action{border-left:1px solid var(--bt-line)}
.bt-selection-action:focus-visible,.bt-selection-action:hover{background:var(--dsw-alias-button-floating-hover,var(--bt-hover));outline:none}
.bt-quote-plain{corner-shape:round;background:var(--dsw-alias-button-floating-fill,var(--bt-card));--dsw-elevation-stroke-color:var(--dsw-alias-border-l3);box-shadow:var(--dsw-elevation-panel,var(--bt-glass-shadow));color:var(--dsw-alias-label-primary,var(--bt-ink));font:var(--dsw-font-xs-13,13px var(--bt-font));cursor:pointer;border:none;border-radius:999px;padding:5px 10px}
.bt-quote-plain:focus-visible,.bt-quote-plain:hover{background:var(--dsw-alias-button-floating-hover,var(--bt-hover))}
.bt-annotation{display:flex;flex-direction:column;gap:8px;width:min(360px,calc(100vw - 32px));box-sizing:border-box;padding:12px;background:var(--bt-card);border:.5px solid var(--bt-line-2);border-radius:12px;box-shadow:var(--bt-glass-shadow);color:var(--bt-ink);font:13px/18px var(--bt-font);animation:bt-annotation-in ${sn.duration}ms ${sn.easing},bt-annotation-veil .14s ease-out}
.bt-annotation[data-leaving]{animation:bt-annotation-out .16s cubic-bezier(.22,1,.36,1) forwards;pointer-events:none}
.bt-annotation-label{font:500 12px/16px var(--bt-font);color:var(--bt-ink-2)}
.bt-annotation-quote{margin:0;padding:6px 10px;border-left:2px solid var(--bt-accent);border-radius:6px;background:var(--bt-tag-bg);color:var(--bt-ink-2);font:12px/16px var(--bt-font);white-space:pre-wrap;overflow-wrap:anywhere;max-height:96px;overflow:auto}
.bt-annotation textarea{display:block;resize:vertical;width:100%;min-height:84px;max-height:180px;box-sizing:border-box;padding:8px 10px;border:1px solid var(--bt-line);border-radius:8px;outline:none;background:var(--bt-main);color:var(--bt-ink);font:14px/22px var(--bt-font)}
.bt-annotation textarea:focus{border-color:var(--bt-accent);box-shadow:0 0 0 2px var(--bt-accent-soft)}
.bt-annotation textarea::placeholder{color:var(--bt-ink-3)}
.bt-annotation-actions{display:flex;justify-content:flex-end;gap:8px}
.bt-annotation-actions button{height:28px;border:1px solid var(--bt-line-2);border-radius:999px;padding:0 12px;background:var(--bt-main);color:var(--bt-ink);font:12px/16px var(--bt-font);cursor:pointer;touch-action:manipulation}
.bt-annotation-actions button:hover{background:var(--bt-hover)}
.bt-annotation-actions .bt-annotation-send{background:var(--bt-accent);border-color:var(--bt-accent);color:var(--bt-accent-ink)}
.bt-annotation-actions .bt-annotation-send:hover{filter:brightness(1.06)}
.bt-annotation-actions button:disabled{opacity:.55;cursor:default}
@keyframes bt-annotation-in{from{transform:translateY(3px) scale(.98)}to{transform:none}}
@keyframes bt-annotation-veil{from{opacity:0}to{opacity:1}}
@keyframes bt-annotation-out{from{opacity:1;transform:none}to{opacity:0;transform:translateY(2px) scale(.98)}}
@media (prefers-reduced-motion:reduce){.bt-selection-actions,.bt-annotation,.bt-annotation[data-leaving]{animation:none}}
`;var Zl=`body[data-gb-conversation] {
  --gb-conversation-width: 840px;
  --gb-user-fill: color-mix(in srgb, var(--bt-accent) 11.5%, var(--bt-card));
  --gb-user-border: color-mix(in srgb, var(--bt-accent) 22%, var(--bt-line));
}

body[data-gb-conversation] header[data-window-drag]:has(.bt-head) {
  position: relative !important;
  min-height: 54px;
  align-items: center;
  padding: 0 !important;
  border-bottom: 1px solid var(--bt-line) !important;
  background: var(--bt-card) !important;
}
body[data-gb-conversation] header[data-window-drag]:has(.bt-head)::before { content: none; }
body[data-gb-conversation] header[data-window-drag]:has(.bt-head) > [class*="_headerLeading"]:empty { display: none; }
body[data-gb-conversation] header[data-window-drag]:has(.bt-head) > [class*="_headerLeading"]:not(:empty) {
  position: static;
  flex: none;
  display: inline-flex;
  align-items: center;
  padding-inline-start: 12px;
}
body[data-gb-conversation] .bt-head:has(> .gb-chat-bar) {
  padding-inline: 16px;
}
body[data-gb-conversation] .bt-head > .gb-chat-bar {
  width: 100%;
  max-width: none;
  height: auto;
  padding: 0;
  justify-content: space-between;
  border: 0;
  border-radius: 0;
  background: none;
  box-shadow: none;
  -webkit-backdrop-filter: none;
  backdrop-filter: none;
}
body[data-gb-conversation] .gb-chat-bar {
  gap: 8px;
}
body[data-gb-conversation] .gb-chat-bar :is(.gb-chat-tools, .gb-chat-title)::before { display: none; }
body[data-gb-conversation] .gb-chat-heading {
  gap: 4px;
}
body[data-gb-conversation] .gb-chat-heading > .bt-pill {
  height: 36px;
  padding: 4px 10px 4px 6px;
  border-radius: 10px;
}
body[data-gb-conversation] .gb-bot-model {
  height: 36px;
  padding: 2px 10px 2px 12px;
  border-radius: 10px;
}
body[data-gb-conversation] .gb-bot-model::before {
  inset-inline-start: 0;
  inset-block-start: 9px;
  height: 18px;
  background: var(--bt-line);
}
body[data-gb-conversation] .gb-bot-model-name {
  font-size: 12.5px;
  font-weight: 550;
  line-height: 16px;
}
body[data-gb-conversation] .gb-bot-model-effort {
  font-size: 11px;
  line-height: 14px;
}
body[data-gb-conversation] .gb-chat-title {
  display: flex;
  align-items: center;
  justify-content: center;
  flex: 1 1 0;
  gap: 6px;
  min-width: 0;
  max-width: none;
  padding-inline: 16px;
}
body[data-gb-conversation] .gb-chat-title-text {
  max-width: 100%;
  padding-inline: 0;
  font-size: 13.5px;
  font-weight: 550;
  letter-spacing: -0.005em;
  text-align: center;
  overflow: hidden;
  text-overflow: ellipsis;
  white-space: nowrap;
}
body[data-gb-conversation] .gb-chat-title > .bt-copy-id {
  margin-inline: 0;
  opacity: 0.6;
}
body[data-gb-conversation] .gb-chat-title > .bt-copy-id:is(:hover, :focus-visible, [data-copied]) {
  opacity: 1;
}
body[data-gb-conversation] .gb-chat-tools {
  gap: 4px;
}
body[data-gb-conversation] .gb-chat-tools > .bt-new-session-bar {
  margin-inline-end: 2px;
}
/* Keep the Bot/group name, the conversation title and every action reachable in
   a narrow window. The tools get a second line before the identity is squeezed. */
@container (max-width: 640px) {
  body .bt-head > .gb-chat-bar {
    width: 100%;
    max-width: 100%;
    height: auto;
    flex-wrap: wrap;
    gap: 2px 6px;
    padding-block: 2px;
  }
  body .bt-head .gb-chat-heading {
    flex: 1 1 auto;
    min-width: 0;
    height: auto;
  }
  body .bt-head .gb-chat-heading > .bt-pill {
    flex: 0 1 auto;
    min-width: 0;
    height: auto;
    min-height: 32px;
    padding-inline: 5px 8px;
  }
  body .bt-head .bt-pill-name {
    white-space: nowrap;
    overflow: hidden;
    text-overflow: ellipsis;
    line-height: 1.25;
  }
  body .bt-head .gb-chat-heading > .gb-bot-model {
    flex: 0 1 auto;
    max-width: 55%;
    height: auto;
    min-height: 30px;
  }
  body .bt-head .gb-bot-model-name {
    white-space: normal;
    overflow-wrap: anywhere;
  }
  body .bt-head .gb-chat-title {
    flex: 0 1 auto;
    height: auto;
    min-width: 0;
    max-width: none;
    justify-content: flex-end;
    padding-inline: 0;
  }
  body .bt-head .gb-chat-title:not(:has(.gb-chat-title-text)) { flex: none; }
  body .bt-head .gb-chat-title-text {
    padding: 0;
    line-height: 1.2;
    white-space: normal;
    overflow-wrap: anywhere;
  }
  body .bt-head .gb-chat-tools {
    flex: 0 0 auto;
    margin-inline-start: auto;
    flex-wrap: wrap;
    justify-content: flex-end;
    min-width: 0;
    height: auto;
  }
  body .bt-head :is(.gb-chat-tools, .gb-chat-title)::before { display: none; }
}
/* On phones the title and actions share a line if they fit. A long title
   can still use a full line, leaving every tool accessible below it. */
@container (max-width: 360px) {
  body .bt-head .gb-chat-heading:has(.gb-bot-model) {
    flex-basis: 100%;
    justify-content: space-between;
  }
  body .bt-head .gb-chat-heading > .bt-pill {
    flex: 0 1 auto;
    justify-content: flex-start;
  }
  body .bt-head .gb-chat-title:has(.gb-chat-title-text) {
    flex: 1 1 max-content;
    justify-content: flex-start;
    padding-inline-start: 4px;
  }
  body .bt-head .gb-chat-title-text { text-align: start; }
  body .bt-head .gb-chat-tools { flex: 0 0 auto; max-width: 100%; }
  body .bt-head .gb-chat-title > .bt-copy-id { width: 28px; height: 28px; opacity: 1; }
}
@media (max-width: 640px) {
  body header[data-window-drag]:has(.bt-head > .gb-chat-bar) {
    position: relative !important;
    padding: 3px 0 !important;
  }
  body header[data-window-drag]:has(.bt-head > .gb-chat-bar)::before { content: none; }
}

body[data-gb-conversation] :is([data-conversation-content], .gb-sv-root) {
  --dsh-chat-content-width: min(var(--gb-conversation-width), 100%);
  --dsh-composer-card-max-width: min(var(--gb-conversation-width), 100%);
  --dsh-chat-flow-gap: 16px;
}
body[data-gb-conversation] [data-conversation-scroll],
body[data-gb-conversation] [class*="_scroll"]:has(> [class*="_column"]) {
  padding-block-start: calc(20px + env(safe-area-inset-top, 0px)) !important;
  padding-block-end: calc(22px + env(safe-area-inset-bottom, 0px)) !important;
  padding-inline-start: calc(clamp(16px, 2.5vw, 28px) + env(safe-area-inset-left, 0px)) !important;
  padding-inline-end: calc(clamp(16px, 2.5vw, 28px) + env(safe-area-inset-right, 0px)) !important;
}
body[data-gb-conversation] .gb-sv-composer-wrap {
  padding-inline-start: calc(clamp(16px, 2.5vw, 28px) + env(safe-area-inset-left, 0px));
  padding-inline-end: calc(clamp(16px, 2.5vw, 28px) + env(safe-area-inset-right, 0px));
}
body[data-gb-conversation] [data-conversation-scroll] [data-chat-flow],
body[data-gb-conversation] [data-chat-flow],
body[data-gb-conversation] [class*="_column"]:has([data-chat-flow]),
body[data-gb-conversation] [class*="_column"][data-chat-flow] {
  padding-block-end: 36px !important;
}
body[data-gb-conversation] [data-step-process] > [data-step-process-body] {
  display: flex !important;
  flex-direction: column;
  gap: 6px;
}
body[data-gb-conversation] [data-conversation-scroll] .bt-astack {
  align-items: stretch;
  gap: 8px;
  font-size: var(--dsh-content-font-size, 14.5px);
  line-height: 1.68;
}
body[data-gb-conversation] [data-conversation-scroll] .bt-msg {
  position: relative;
  align-items: stretch;
  max-width: calc(var(--bt-flat-w) * 100%);
}
body[data-gb-conversation] [data-conversation-scroll] .bt-msg-line { position: static; }
body[data-gb-conversation] [data-conversation-scroll] .bt-bubble {
  width: 100%;
  padding: 0;
  border-radius: 0;
  background: transparent;
  font-size: var(--dsh-content-font-size, 14.5px);
  line-height: 1.68;
}
body[data-gb-conversation] [data-conversation-scroll] .bt-bubble [class*="_markdown"] > :first-child { margin-top: 0; }
body[data-gb-conversation] [data-conversation-scroll] .bt-bubble [class*="_markdown"] > :last-child { margin-bottom: 0; }
body[data-gb-conversation] [data-conversation-scroll] .bt-tools {
  top: 100%;
  inset-inline: auto 0;
  bottom: auto;
  margin: 4px 0 0;
  padding: 3px;
  border-radius: 10px;
  background: var(--bt-card);
  box-shadow: inset 0 0 0 0.5px var(--bt-glass-rim), var(--bt-glass-shadow);
  z-index: 2;
}
body[data-gb-conversation] [data-conversation-scroll] .bt-tools::after { display: none; }
body[data-gb-conversation] [data-conversation-scroll] .bt-tools::before {
  content: '';
  position: absolute;
  inset: -6px 0 auto;
  height: 6px;
}

body[data-gb-conversation] [data-conversation-scroll] .bt-ubody,
body[data-gb-conversation] [data-conversation-scroll] :is(.bt-uhost, [class*="_userRow"]) [class*="_bubble"] {
  background: var(--gb-user-fill) !important;
  background-image: linear-gradient(var(--gb-user-fill), var(--gb-user-fill)) !important;
  color: var(--bt-ink) !important;
  border-radius: 18px 18px 6px 18px !important;
  padding: 10px 15px !important;
  font-size: var(--dsh-content-font-size, 14.5px) !important;
  line-height: 1.6 !important;
  box-shadow: 0 1px 2px rgba(16, 25, 35, 0.04), inset 0 0 0 0.5px var(--gb-user-border);
}
body[data-gb-conversation] .bt-ustack { gap: 4px; }
.bt-umeta {
  display: flex;
  min-height: 22px;
  align-items: center;
  gap: 8px;
  color: var(--bt-ink-3);
  font-size: 11.5px;
  font-variant-numeric: tabular-nums;
}
.bt-umeta .bt-utime {
  margin-top: 0;
  font-size: 11.5px;
  line-height: 16px;
}

body[data-gb-conversation] [data-composer-seat] {
  margin-block-start: 6px;
}
body[data-gb-conversation] [data-composer-seat] [class*="_root"]:has(> [data-composer-card]) {
  padding: 0 calc(15px + env(safe-area-inset-right, 0px)) calc(16px + env(safe-area-inset-bottom, 0px)) calc(20px + env(safe-area-inset-left, 0px)) !important;
}
body[data-gb-conversation] [data-composer-seat] [data-composer-card] {
  flex-direction: column !important;
  flex-wrap: nowrap !important;
  align-items: stretch !important;
  gap: 8px !important;
  min-height: 86px !important;
  max-width: var(--gb-conversation-width) !important;
  padding: 12px 14px 10px !important;
  background: var(--bt-card) !important;
  border: 1px solid color-mix(in srgb, var(--bt-ink) 12%, transparent) !important;
  border-radius: 20px !important;
  box-shadow: 0 4px 20px -6px rgba(23, 43, 60, 0.1), 0 1px 3px rgba(23, 43, 60, 0.04) !important;
  -webkit-backdrop-filter: none !important;
  backdrop-filter: none !important;
  transition: border-color 0.15s ease, box-shadow 0.15s ease !important;
}
body[data-gb-conversation][data-ds-dark-theme] [data-composer-seat] [data-composer-card] {
  border-color: var(--bt-line-2) !important;
  box-shadow: 0 8px 24px -8px rgba(0, 7, 18, 0.45), 0 1px 3px rgba(0, 7, 18, 0.25) !important;
}
body[data-gb-conversation] [data-composer-seat] [data-composer-card]:hover {
  border-color: var(--bt-line-2) !important;
}
body[data-gb-conversation] [data-composer-seat] [data-composer-card]:focus-within {
  border-color: color-mix(in srgb, var(--bt-accent) 46%, var(--bt-line-2)) !important;
  box-shadow: 0 6px 24px -6px rgba(23, 43, 60, 0.14), 0 0 0 2px color-mix(in srgb, var(--bt-accent) 12%, transparent) !important;
}
body[data-gb-conversation][data-ds-dark-theme] [data-composer-seat] [data-composer-card]:focus-within {
  border-color: color-mix(in srgb, var(--bt-accent) 55%, var(--bt-line-2)) !important;
  box-shadow: 0 8px 28px -8px rgba(0, 7, 18, 0.55), 0 0 0 2px color-mix(in srgb, var(--bt-accent) 16%, transparent) !important;
}
body[data-gb-conversation] [data-composer-seat] [data-composer-card] > [data-input-scroll],
body[data-gb-conversation] [data-composer-seat] [data-composer-card]:has(> [data-slot="conversation.input.attachments"] > [class*="_rail"]) > [data-input-scroll] {
  flex: 1 1 auto !important;
  width: 100% !important;
  padding-inline: 2px !important;
  margin: 0 !important;
}
body[data-gb-conversation] [data-composer-seat] [data-composer-card] > [data-slot="conversation.input.attachments"] > [class*="_rail"] {
  flex: 0 1 auto !important;
  padding: 2px 2px 6px !important;
}
body[data-gb-conversation] [data-composer-seat] [data-composer-card] > [class*="_row"] {
  display: flex !important;
  align-items: center !important;
  justify-content: space-between !important;
  gap: 8px !important;
  width: 100% !important;
  order: 3;
  padding: 0;
}
body[data-gb-conversation] [data-composer-seat] [data-composer-card] [class*="_tools"] {
  display: flex !important;
  align-items: center !important;
  gap: 6px !important;
}
body[data-gb-conversation] [data-composer-seat] [data-composer-card] [data-composer-input] {
  min-height: 28px !important;
}
body[data-gb-conversation] [data-composer-seat] :is(.bt-plus, .bt-mic, .bt-voice) { width: 32px; height: 32px; }
body[data-gb-conversation] [data-composer-seat] .bt-goal-chip {
  height: 32px;
  margin-inline: 0;
  padding: 0 12px 0 10px;
  border-radius: 999px;
  font-size: 12.5px;
}
body[data-gb-conversation] [data-composer-seat] :is(.gb-auto-chat-chip, .bt-goal-chip) {
  border: 0.5px solid var(--bt-line);
  background: color-mix(in srgb, var(--bt-ink) 4.5%, transparent);
  box-shadow: none;
  color: var(--bt-ink-2);
  transition: background-color 0.14s ease, border-color 0.14s ease, color 0.14s ease;
}
body[data-gb-conversation] [data-composer-seat] :is(.gb-auto-chat-chip, .bt-goal-chip):hover,
body[data-gb-conversation] [data-composer-seat] :is(.gb-auto-chat-chip, .bt-goal-chip)[aria-expanded=true] {
  background: color-mix(in srgb, var(--bt-ink) 9%, transparent);
  border-color: var(--bt-line-2);
  color: var(--bt-ink);
}
body[data-gb-conversation] [data-composer-seat] [data-composer-card] button[class*="_primary"] {
  width: 32px !important;
  height: 32px !important;
}

body[data-gb-conversation] .bt-typing {
  height: auto;
  min-height: 32px;
  padding: 4px 0 0;
  gap: 10px;
  border-top: 0;
}
body[data-gb-conversation] .bt-typing .bt-shimmer { font-size: 13px; line-height: 20px; }
body[data-gb-conversation] .bt-typing-time { font-size: 12px; line-height: 20px; color: var(--bt-ink-3); }
.gb-turn-duration {
  display: flex;
  align-items: center;
  gap: 8px;
  min-height: 26px;
  padding: 2px 0;
  color: var(--bt-ink-3);
  font-size: 12.5px;
  line-height: 18px;
  font-variant-numeric: tabular-nums;
}
.gb-turn-outcome {
  display: flex;
  flex-wrap: wrap;
  align-items: center;
  gap: 6px 8px;
  margin-block: 4px 6px;
  color: var(--bt-ink-2);
  font-size: 12.5px;
  line-height: 18px;
}
.gb-turn-outcome-label {
  padding: 2px 9px;
  border: 0.5px solid var(--bt-line-2);
  border-radius: 999px;
  background: var(--bt-tag-bg);
  font-size: 12px;
  font-weight: 550;
}
.gb-turn-outcome[data-outcome=interrupted] .gb-turn-outcome-label {
  border-color: color-mix(in srgb, var(--bt-danger) 30%, transparent);
  background: var(--bt-danger-soft);
  color: var(--bt-danger);
}
.gb-turn-attempt {
  margin-block: 4px 10px;
  padding: 8px 12px;
  border: 0.5px solid var(--bt-line);
  border-radius: 10px;
  background: var(--bt-card);
  color: var(--bt-ink-2);
  font-size: 13px;
  line-height: 1.5;
}
.gb-turn-attempt > summary {
  cursor: pointer;
  font-weight: 500;
}
.gb-turn-attempt[open] > summary { margin-block-end: 8px; }
body[data-gb-conversation] .bt-think {
  max-width: 100%;
  margin: 0;
  font-size: 13px;
  line-height: 20px;
}
body[data-gb-conversation] .bt-think summary {
  display: inline-flex;
  width: fit-content;
  max-width: 100%;
  min-height: 28px;
  padding: 4px 0;
  margin-inline-start: 0;
  gap: 7px;
  border-radius: 0;
  color: var(--bt-ink-2);
  font-size: 13px;
  line-height: 20px;
  transition: color 0.14s ease;
}
body[data-gb-conversation] .bt-think summary:hover {
  background: transparent;
  color: var(--bt-ink);
}
body[data-gb-conversation] .bt-think summary > svg { width: 15px; height: 15px; flex: none; color: var(--bt-ink-3); }
body[data-gb-conversation] .bt-think summary:hover > svg,
body[data-gb-conversation] .bt-think summary:hover .gb-thinking-chevron { color: var(--bt-ink-2); }
body[data-gb-conversation] .bt-think summary > :is(svg, span:first-of-type, .bt-think-time) { flex: none; }
body[data-gb-conversation] .bt-think summary > span:first-of-type { font-weight: 500; }
body[data-gb-conversation] .bt-think summary > .gb-thinking-summary { color: var(--bt-ink-3); }
body[data-gb-conversation] .bt-think-text {
  margin-block: 4px 6px;
  padding: 8px 12px;
  border-inline-start: 2px solid var(--bt-line-2);
  border-radius: 0 8px 8px 0;
  background: color-mix(in srgb, var(--bt-hover) 55%, transparent);
  font-size: 12.5px;
  line-height: 1.55;
}
.gb-thinking-chevron {
  width: 5.5px;
  height: 5.5px;
  flex: none;
  border: solid currentColor;
  border-width: 0 1.5px 1.5px 0;
  color: var(--bt-ink-3);
  transform: rotate(-45deg);
  transition: transform 0.16s ease, color 0.14s ease;
}
.bt-think[open] .gb-thinking-chevron { transform: rotate(45deg); }
.gb-thinking-summary, .gb-context-detail {
  min-width: 0;
  overflow: hidden;
  text-overflow: ellipsis;
  white-space: nowrap;
}
.gb-context-row {
  display: flex;
  min-height: 28px;
  padding: 2px 0;
  align-items: center;
  gap: 7px;
  color: var(--bt-ink-2);
  font-size: 13px;
  line-height: 20px;
}
.gb-context-row > svg { flex: none; width: 15px; height: 15px; color: var(--bt-ink-3); }
.gb-context-row > :nth-child(2) { flex: none; font-weight: 500; }
.gb-context-detail {
  padding: 1px 7px;
  border-radius: 6px;
  background: var(--bt-tag-bg);
  color: var(--bt-tag-ink);
  font-family: ui-monospace, SFMono-Regular, Menlo, monospace;
  font-size: 12px;
  line-height: 18px;
}

body[data-gb-conversation] .bt-event {
  margin: 4px 0;
  padding: 2px 10px;
  font-size: 12px;
  line-height: 18px;
  color: var(--bt-ink-3);
  text-align: center;
  overflow-wrap: anywhere;
}
body[data-gb-conversation] .bt-event button.bt-event-whole {
  height: 28px;
  padding: 3px 10px 3px 6px;
  border: 0.5px solid var(--bt-line);
  background: color-mix(in srgb, var(--bt-card) 85%, transparent);
  color: var(--bt-ink-2);
  box-shadow: var(--bt-card-shadow);
}
body[data-gb-conversation] .bt-event button.bt-event-whole:hover {
  background: var(--bt-hover);
  border-color: var(--bt-line-2);
  color: var(--bt-ink);
}

body[data-gb-conversation] [data-step-process-body] .gb-execution-inline,
body[data-gb-conversation] [data-conversation-scroll] .bt-astack .gb-execution-inline {
  margin: 0;
}
body[data-gb-conversation] [data-conversation-scroll] .gb-execution-tool[data-status=completed]:not([open]) .gb-execution-state {
  display: none;
}
body[data-gb-conversation] [data-conversation-scroll] .gb-execution-tool[data-status=completed]:not([open]):not(:has(.gb-execution-exit, .gb-execution-duration)) .gb-execution-trail {
  display: none;
}
body[data-gb-conversation] [data-conversation-scroll] .gb-execution-tool[data-status=completed]:not([open]):not(:has(.gb-execution-exit, .gb-execution-duration)) > summary::after {
  margin-inline-start: auto;
}

.bt-delegated-progress {
  display: flex;
  align-items: center;
  justify-content: space-between;
  flex-wrap: wrap;
  gap: 10px 14px;
  margin: 6px 0 2px;
  padding: 12px 14px;
  border: 0.5px solid var(--bt-glass-rim, var(--bt-line));
  border-inline-start: 3px solid var(--bt-accent);
  border-radius: 12px;
  background: var(--bt-card);
  box-shadow: var(--bt-card-shadow);
  color: var(--bt-ink);
  overflow-wrap: anywhere;
}
.bt-delegated-progress > [role="status"] {
  display: grid;
  gap: 3px;
  min-width: 0;
  flex: 1 1 14rem;
}
.bt-delegated-progress > [role="status"] > strong {
  display: inline-flex;
  align-items: center;
  gap: 8px;
  font-size: 13.5px;
  font-weight: 600;
  line-height: 1.4;
  color: var(--bt-ink);
}
.bt-delegated-progress > [role="status"] > strong::before {
  content: '';
  flex: none;
  width: 7px;
  height: 7px;
  border-radius: 50%;
  background: var(--bt-accent);
  animation: bt-delegated-pulse 1.5s ease-in-out infinite;
}
.bt-delegated-progress > [role="status"] > span {
  font-size: 12.5px;
  line-height: 1.45;
  color: var(--bt-ink-2);
}
.bt-delegated-progress small {
  font-size: 12px;
  line-height: 1.4;
  color: var(--bt-ink-3);
  font-variant-numeric: tabular-nums;
}
.bt-delegated-tools {
  flex: none;
  height: 30px;
  padding: 0 12px;
  border: 0.5px solid color-mix(in srgb, var(--bt-accent) 26%, transparent);
  border-radius: 8px;
  background: color-mix(in srgb, var(--bt-accent) 10%, transparent);
  color: var(--bt-accent);
  font: inherit;
  font-size: 12.5px;
  font-weight: 550;
  line-height: 1;
  white-space: nowrap;
  cursor: pointer;
  transition: background-color 0.14s ease, border-color 0.14s ease;
}
.bt-delegated-tools:hover {
  background: color-mix(in srgb, var(--bt-accent) 18%, transparent);
  border-color: color-mix(in srgb, var(--bt-accent) 40%, transparent);
}
.bt-delegated-tools:focus-visible { outline: 2px solid var(--bt-accent); outline-offset: 2px; }
.gb-turn-duration > .bt-delegated-tools {
  height: 28px;
  padding: 0 10px;
  font-size: 12px;
}

@media (max-width: 640px) {
  body[data-gb-conversation] [data-conversation-scroll],
  body[data-gb-conversation] [class*="_scroll"]:has(> [class*="_column"]) {
    padding-inline: 12px !important;
  }
  body[data-gb-conversation] .gb-sv-composer-wrap {
    padding-inline: 12px;
  }
  body[data-gb-conversation] [data-composer-seat] [class*="_root"]:has(> [data-composer-card]) {
    padding: 0 12px calc(12px + env(safe-area-inset-bottom, 0px)) !important;
  }
  body[data-gb-conversation] [data-composer-seat] [data-composer-card] {
    padding: 10px 12px 10px !important;
    border-radius: 18px !important;
  }
}

@keyframes bt-delegated-pulse {
  0%, 100% { opacity: 1; transform: scale(1); }
  50% { opacity: 0.45; transform: scale(0.82); }
}
@media (prefers-reduced-motion: reduce) {
  .gb-thinking-chevron,
  body[data-gb-conversation] .bt-think summary { transition: none; }
  .bt-delegated-progress > [role="status"] > strong::before { animation: none; }
}
body:is([data-bt-effects=reduced], [data-bt-effects=off]) .bt-delegated-progress > [role="status"] > strong::before {
  animation: none !important;
}
body[data-bt-effects=off] .bt-delegated-tools,
body[data-bt-effects=off] .gb-thinking-chevron,
body[data-bt-effects=off] .bt-think summary,
body[data-bt-effects=off] [data-composer-seat] :is(.gb-auto-chat-chip, .bt-goal-chip) {
  transition: none !important;
}
`;var ec=`/* Unified page & view loading transition styles.
 * All animations are compositor-friendly (transform & opacity only) and respect
 * reduced-motion and Godbot's data-bt-effects preference tiers.
 */

.gb-lt-boot {
  position: relative;
  min-height: 100dvh;
  width: 100%;
  display: flex;
  align-items: center;
  justify-content: center;
  padding: 24px;
  background:
    radial-gradient(640px 320px at 50% 20%, color-mix(in srgb, var(--bt-accent, #4d6bfe) 11%, transparent), transparent 72%),
    var(--bt-main, var(--dsw-alias-bg-base, #fcfcfc));
  color: var(--bt-ink, var(--dsw-alias-label-primary, #141414));
  font-family: var(--bt-font, var(--dsw-font-family, -apple-system, BlinkMacSystemFont, "Segoe UI", sans-serif));
}

.gb-lt-boot[data-contained] {
  min-height: 0;
  flex: 1 1 auto;
  height: 100%;
  background: transparent;
}

.gb-lt-boot-card {
  display: flex;
  flex-direction: column;
  align-items: center;
  gap: 14px;
  width: 100%;
  max-width: 340px;
  padding: 28px 24px;
  text-align: center;
  animation: gb-lt-fade-up 200ms cubic-bezier(0.22, 1, 0.36, 1) var(--gb-lt-delay, 0ms) both;
}

.gb-lt-emblem {
  position: relative;
  width: 60px;
  height: 60px;
  display: grid;
  place-items: center;
}

.gb-lt-emblem-ring {
  position: absolute;
  inset: 0;
  border-radius: 50%;
  border: 2px solid color-mix(in srgb, var(--bt-accent, #4d6bfe) 18%, var(--bt-line, rgba(20, 20, 20, 0.08)));
  border-top-color: var(--bt-accent, #4d6bfe);
  animation: gb-lt-spin 0.95s cubic-bezier(0.45, 0.15, 0.55, 0.85) infinite;
  will-change: transform;
}

.gb-lt-emblem-icon {
  width: 40px;
  height: 40px;
  border-radius: 11px;
  display: block;
  object-fit: contain;
  animation: gb-lt-breathe 2.2s ease-in-out infinite;
}

.gb-lt-boot-title {
  margin: 0;
  font-size: 16px;
  font-weight: 620;
  line-height: 1.25;
  letter-spacing: -0.015em;
  color: var(--bt-ink, var(--dsw-alias-label-primary, #141414));
}

.gb-lt-boot-label {
  margin: 0;
  font-size: 13px;
  line-height: 1.45;
  color: var(--bt-ink-2, var(--dsw-alias-label-secondary, rgba(20, 20, 20, 0.64)));
}

.gb-lt-progress {
  position: relative;
  width: 148px;
  height: 3px;
  border-radius: 999px;
  overflow: hidden;
  background: color-mix(in srgb, var(--bt-ink, #141414) 9%, transparent);
}

.gb-lt-progress-bar {
  position: absolute;
  inset: 0;
  width: 46%;
  border-radius: inherit;
  background: linear-gradient(90deg, transparent, var(--bt-accent, #4d6bfe), transparent);
  animation: gb-lt-slide 1.35s cubic-bezier(0.4, 0, 0.2, 1) infinite;
  will-change: transform;
}

.gb-lt-actions {
  display: flex;
  flex-wrap: wrap;
  justify-content: center;
  gap: 8px;
  margin-top: 4px;
}

/* Shared compact spinner */
.gb-lt-spinner {
  flex: none;
  display: inline-block;
  width: 14px;
  height: 14px;
  border-radius: 50%;
  border: 1.8px solid color-mix(in srgb, var(--bt-accent, #4d6bfe) 22%, var(--bt-line-2, rgba(20, 20, 20, 0.16)));
  border-top-color: var(--bt-accent, #4d6bfe);
  animation: gb-lt-spin 0.85s linear infinite;
  will-change: transform;
}

/* Chat conversation loading skeleton */
.gb-lt-chat {
  width: 100%;
  display: flex;
  flex-direction: column;
  gap: 18px;
  padding: 12px 0 20px;
  animation: gb-lt-fade-in 180ms ease-out var(--gb-lt-delay, 0ms) both;
}

.gb-lt-pill {
  align-self: center;
  display: inline-flex;
  align-items: center;
  gap: 8px;
  padding: 5px 12px;
  border-radius: 999px;
  border: 0.5px solid var(--bt-line, rgba(20, 20, 20, 0.08));
  background: var(--bt-card, #ffffff);
  box-shadow: var(--bt-card-shadow, 0 1px 2px rgba(0, 0, 0, 0.04));
  font-size: 12.5px;
  line-height: 18px;
  color: var(--bt-ink-2, var(--dsw-alias-label-secondary, rgba(20, 20, 20, 0.64)));
}

.gb-lt-chat-rows {
  display: flex;
  flex-direction: column;
  gap: 16px;
}

.gb-lt-chat-row {
  display: flex;
  width: 100%;
}

.gb-lt-chat-row[data-side="user"] {
  justify-content: flex-end;
}

.gb-lt-chat-row[data-side="assistant"] {
  justify-content: flex-start;
  align-items: flex-start;
  gap: 10px;
}

.gb-lt-avatar,
.gb-lt-skel.gb-lt-avatar {
  flex: none;
  width: 28px;
  height: 28px;
  border-radius: 50%;
}

.gb-lt-bubble {
  display: flex;
  flex-direction: column;
  gap: 8px;
  padding: 12px 14px;
  border-radius: 16px;
  border: 0.5px solid var(--bt-line, rgba(20, 20, 20, 0.06));
  background: color-mix(in srgb, var(--bt-bubble, #eeeeee) 72%, var(--bt-card, #ffffff));
}

.gb-lt-chat-row[data-side="user"] .gb-lt-bubble {
  width: min(56%, 320px);
  border-end-end-radius: 6px;
  background: color-mix(in srgb, var(--bt-accent, #4d6bfe) 9%, var(--bt-card, #ffffff));
}

.gb-lt-chat-row[data-side="assistant"] .gb-lt-bubble {
  width: min(74%, 520px);
  border-start-start-radius: 6px;
}

.gb-lt-chat-row[data-compact] .gb-lt-bubble {
  width: min(44%, 240px);
}

.gb-lt-chat-row[data-side="assistant"][data-compact] .gb-lt-bubble {
  width: min(62%, 420px);
}

/* Panel & Suspense overlay loading transition */
.gb-lt-panel {
  width: 100%;
  flex: 1 1 auto;
  min-height: 180px;
  display: flex;
  flex-direction: column;
  align-items: center;
  justify-content: center;
  padding: 24px 20px;
  animation: gb-lt-fade-in 180ms ease-out var(--gb-lt-delay, 0ms) both;
}

.gb-lt-panel[data-overlay] {
  position: fixed;
  inset: 0;
  z-index: 48;
  background: color-mix(in srgb, var(--bt-main, var(--dsw-alias-bg-base, #fcfcfc)) 72%, transparent);
  -webkit-backdrop-filter: blur(8px);
  backdrop-filter: blur(8px);
}

.gb-lt-panel-card {
  width: min(100%, 420px);
  display: flex;
  flex-direction: column;
  gap: 14px;
  padding: 20px 22px;
  border-radius: 16px;
  border: 1px solid var(--bt-line, rgba(20, 20, 20, 0.08));
  background: var(--bt-card, var(--dsw-specific-menu, #ffffff));
  box-shadow: var(--bt-dialog-shadow, 0 18px 48px rgba(0, 0, 0, 0.12));
}

.gb-lt-panel-head {
  display: flex;
  align-items: center;
  gap: 10px;
  font-size: 13.5px;
  font-weight: 500;
  color: var(--bt-ink-2, var(--dsw-alias-label-secondary, rgba(20, 20, 20, 0.64)));
}

.gb-lt-panel-lines {
  display: flex;
  flex-direction: column;
  gap: 9px;
}

/* Inline / pagination loading indicator */
.gb-lt-inline {
  display: inline-flex;
  align-items: center;
  justify-content: center;
  gap: 8px;
  padding: 4px 11px;
  border-radius: 999px;
  font-size: 12.5px;
  line-height: 18px;
  color: var(--bt-ink-2, var(--dsw-alias-label-secondary, rgba(20, 20, 20, 0.64)));
  background: color-mix(in srgb, var(--bt-ink, #141414) 4%, transparent);
  animation: gb-lt-fade-in 150ms ease-out var(--gb-lt-delay, 0ms) both;
}

/* Compositor-only skeleton sheen */
.gb-lt-skel {
  position: relative;
  overflow: hidden;
  border-radius: 7px;
  height: 11px;
  background: color-mix(in srgb, var(--bt-ink, #141414) 8%, transparent);
}

.gb-lt-skel-lg {
  height: 14px;
  border-radius: 8px;
}

.gb-lt-skel::after {
  content: '';
  position: absolute;
  inset: 0;
  transform: translateX(-100%);
  background: linear-gradient(
    90deg,
    transparent 0%,
    color-mix(in srgb, var(--bt-ink, #141414) 9%, transparent) 50%,
    transparent 100%
  );
  animation: gb-lt-shimmer 1.4s ease-in-out infinite;
  will-change: transform;
}

/* Content reveal transition once loaded */
.gb-lt-stage {
  display: contents;
}

.gb-lt-reveal {
  animation: gb-lt-fade-in 160ms cubic-bezier(0.22, 1, 0.36, 1) both;
}

/* Dark theme pre-JS boot support (before body[data-ds-dark-theme] is mounted) */
html[data-gb-boot-theme="dark"],
html[data-gb-boot-theme="dark"] body,
html[data-gb-boot-theme="dark"] #root {
  background: #141414;
  color: #f2f2f2;
}

html[data-gb-boot-theme="dark"] .gb-lt-boot {
  background:
    radial-gradient(640px 320px at 50% 20%, rgba(77, 107, 254, 0.14), transparent 72%),
    #141414;
  color: #f2f2f2;
}

html[data-gb-boot-theme="dark"] .gb-lt-boot-title {
  color: #f2f2f2;
}

html[data-gb-boot-theme="dark"] .gb-lt-boot-label {
  color: rgba(242, 242, 242, 0.65);
}

html[data-gb-boot-theme="dark"] .gb-lt-progress {
  background: rgba(255, 255, 255, 0.12);
}

@keyframes gb-lt-spin {
  to { transform: rotate(360deg); }
}

@keyframes gb-lt-slide {
  0% { transform: translateX(-110%); }
  100% { transform: translateX(240%); }
}

@keyframes gb-lt-shimmer {
  0% { transform: translateX(-100%); }
  100% { transform: translateX(100%); }
}

@keyframes gb-lt-breathe {
  0%, 100% { transform: scale(1); }
  50% { transform: scale(1.03); }
}

@keyframes gb-lt-fade-in {
  from { opacity: 0; }
  to { opacity: 1; }
}

@keyframes gb-lt-fade-up {
  from { opacity: 0; transform: translateY(6px); }
  to { opacity: 1; transform: translateY(0); }
}

@media (prefers-reduced-motion: reduce) {
  .gb-lt-boot-card,
  .gb-lt-chat,
  .gb-lt-panel,
  .gb-lt-inline,
  .gb-lt-reveal,
  .gb-lt-emblem-icon,
  .gb-lt-skel::after,
  .gb-lt-progress-bar {
    animation: none !important;
  }
  .gb-lt-skel::after {
    display: none;
  }
  .gb-lt-emblem-ring,
  .gb-lt-spinner {
    animation-duration: 1.8s;
    animation-timing-function: steps(8);
  }
}

body[data-bt-effects="reduced"] .gb-lt-skel::after,
body[data-bt-effects="off"] .gb-lt-skel::after,
body[data-bt-effects="off"] .gb-lt-progress-bar,
body[data-bt-effects="off"] .gb-lt-emblem-icon,
body[data-bt-effects="off"] .gb-lt-boot-card,
body[data-bt-effects="off"] .gb-lt-chat,
body[data-bt-effects="off"] .gb-lt-panel,
body[data-bt-effects="off"] .gb-lt-inline,
body[data-bt-effects="off"] .gb-lt-reveal {
  animation: none !important;
}

body[data-bt-effects="reduced"] .gb-lt-skel::after,
body[data-bt-effects="off"] .gb-lt-skel::after {
  display: none;
}

body[data-bt-effects="off"] .gb-lt-emblem-ring,
body[data-bt-effects="off"] .gb-lt-spinner {
  animation-timing-function: steps(8) !important;
}

@media (max-width: 640px) {
  .gb-lt-chat-row[data-side="user"] .gb-lt-bubble {
    width: 74%;
  }
  .gb-lt-chat-row[data-side="assistant"] .gb-lt-bubble {
    width: 86%;
  }
  .gb-lt-panel-card {
    padding: 16px 18px;
  }
}
`;var Zu="godbotDraftAttachments";function tc(e){let t=new Map,o=a=>{let n=t.get(a);if(n!==void 0){t.delete(a);try{n.release()}catch{}}};return{sync(a,n){if(!(typeof a!="string"||a===""))if(n>0){if(t.has(a)||typeof e?.retain!="function")return;try{let r=e.retain(a,{source:Zu});Promise.resolve(r?.ready).catch(()=>o(a)),t.set(a,r)}catch{}}else o(a)},prune(a){if(a?.phase!=="ready"||!Array.isArray(a.ids))return;let n=new Set(a.ids);for(let r of[...t.keys()])n.has(r)||o(r)},held:()=>[...t.keys()],dispose(){for(let a of[...t.keys()])o(a)}}}var nc=["sessions","uiWorkspace","uiConversation","slots","theme","layout"],Po=[[ar,"shell"],[ws,"sidebar"],[Er+qr+Rs,"secrets"],[vi,"learning"],[Br+Ir+Ts+$r+_r+jr+ui+Os+Mr+Es+zr,"models"],[As,"usage"],[ni,"schedules"],[is,"feedback"],[ls,"about"],[ai+si,"members"],[ri,"tasks"],[yl,"paste"],[Il,"opening"],[Ls,"im"],[ur,"goal"],[js,"bot-goal"],[Yr,"user-messages"],[Cr,"widgets"],[dr,"changes"],[hr,"handoff"],[Ps,"copy-id"],[Ks,"side"],[ci,"browser"],[ec,"loading-transition"]],oc=[[rr,"conversation"],[Zl,"conversation-layout"],[Ds,"session-menu"],[Ys,"turn-errors"],[xi,"queue"],[Xl,"text-annotation"]];function ac(){let e=[...Po,...oc].map(([t,o])=>Et(t,o));return()=>{for(let t of e)t()}}function rc(e,t){t.manageLocale!==!1&&e.effect(()=>yn(e.get("locale")),"godbot: interface copy"),er();let o=Tt.prefs,a=Za(),n=et({...an,prefs:a}),r=Ht(Tt.unread),s=Ht(Tt.reactions),i=Ht(Tt.seen),d=i.read(),c=et({details:null,view:"details",renaming:!1,tab:null,side:null,newChat:null,exchange:null,menu:null,voice:null,palette:null,quote:null,paste:{},pendingOpen:null,settings:null,memory:null,toast:null,signIn:null,renameAgent:null,unread:r.read(),reactions:s.read(),visits:{},panelYield:!1,leftDrawer:!1,bootFailed:!1,goalCompose:null,goalOpen:null}),p=or(),b=et(p.pref),g=et({viewport:typeof window>"u"?0:window.innerWidth,sidebarWidth:p.width,collapsedWidth:0,collapsed:!1}),h=et({mode:"bot",plain:!1}),u=et(!1),S=null,m=new Set;try{m=new Set(JSON.parse(localStorage.getItem(Tt.agentSessions)??"[]"))}catch{m=new Set}let w=new Map,v=new Map,x=new Map,E=l=>Ba(n.getSnapshot(),m,l)||w.has(l),I=l=>n.getSnapshot().agentOf[l]??w.get(l),M=e.get("workspaces"),R=l=>(M?.list?.getSnapshot()?.items??[]).find(T=>T.sessionIds?.includes(l))?.workspaceId,z=null,H=l=>h.set(f=>f.plain===l?f:{...f,plain:l}),V=()=>c.set(l=>l.details||l.renaming?{...l,details:null,view:"details",renaming:!1,tab:null}:l),te=l=>n.getSnapshot().byId?.[l]?.id??n.getSnapshot().roomsById?.[l]?.id??l,Z=l=>{d=i.update(f=>mi(f,l.map(te),Date.now()),d)};e.effect(()=>{let l=()=>Z(Object.keys(c.getSnapshot().visits??{}));return window.addEventListener("pagehide",l),()=>window.removeEventListener("pagehide",l)},"godbot: remember visits on page hide"),e.effect(()=>{let l=f=>{f.storageArea===localStorage&&((f.key===null||f.key===r.key)&&c.set(T=>({...T,unread:r.read(T.unread)})),(f.key===null||f.key===s.key)&&c.set(T=>({...T,reactions:s.read(T.reactions)})),(f.key===null||f.key===i.key)&&(d=i.read(d)))};return window.addEventListener("storage",l),()=>window.removeEventListener("storage",l)},"godbot: follow other windows");let ae=et({}),ie=et({bots:{},approvals:[]}),we="",ne,fe=et({}),Oe=et({}),xe="{}",Ee=et({}),Ae=et({}),Ge=et({}),ge="{}",Ne=et({}),Me,O=l=>{let f=JSON.stringify(l);if(f===Me)return;let T=Me===void 0;Me=f,Ne.set(L=>Object.fromEntries(Object.entries(l).map(([U,G])=>[U,L[U]?.at===G.at?L[U]:{...G,seen:T?0:Date.now()}])))},C=(l,f)=>{let T=r.update(L=>gi(L,l,f),c.getSnapshot().unread);c.set(L=>JSON.stringify(L.unread)===JSON.stringify(T)?L:{...L,unread:T})},y=new Set,k=0,P=0,_=()=>Object.values(e.sessions.list.getSnapshot().byId??{}).find(l=>(l?.retainedBy?.mainView??0)>0)?.id,Y=new Map,le=[["partsRunning",{}],["agentRoutes",{}],["botGoalWaits",{}],["nativeTerminals",null],["newSessions",{}],["emptyParts",{}],["partTitles",{}],["partActivity",{}],["forkModes",{}],["sessionForks",{}],["secretStore",{}],["secrets",[]],["connectors",[]],["capabilityStatuses",{}],["phone",null],["learning",{}],["learningSettled",{}],["btwCards",{}],["sideChats",{}],["imStatus",{}],["imVia",{}]],ye=l=>{for(let[f,T]of le)Y.set(f,JSON.stringify(l?.[f]??T))},q=async()=>{let l=++k,f=n.getSnapshot(),T=await Ie("state",{since:f.revision,models:f.modelsKey??"",live:ne,locale:xn(),sessionOrder:!0,chatSessionId:_(),agentRouting:!0});if(l<P)return;P=l;let L=ne;if(T.liveKey!==void 0&&(ne=T.liveKey),T.activity!==void 0){let J=JSON.stringify(T.activity);J!==ge&&(ge=J,ae.set(T.activity))}if(T.work!==void 0){let J=JSON.stringify(T.work);J!==we&&(we=J,ie.set(T.work))}if(T.computerLive!==void 0){let J=JSON.stringify(T.computerLive);J!==xe&&(xe=J,Oe.set(T.computerLive))}T.memoryNews!==void 0&&O(T.memoryNews);let U=n.getSnapshot(),G={};for(let[J,Ce]of le){if(T[J]===void 0)continue;let Te=JSON.stringify(T[J]),Se=Y.get(J)??JSON.stringify(U[J]??Ce);Te!==Se&&(Y.set(J,Te),G[J]=T[J])}if(T.readOnly!==void 0&&(T.readOnly??null)!==(U.readOnly??null)&&(G.readOnly=T.readOnly,c.set(J=>J.sectionView?{...J,sectionView:void 0}:J)),Object.keys(G).length>0&&U.ready&&n.set({...U,...G}),T.unchanged||T.revision===U.revision&&T.modelsKey===U.modelsKey)return T.liveKey!==void 0&&T.liveKey!==L;Object.keys(d).length===0&&Z([...T.bots,...T.rooms].map(J=>J.id));let Q=Oa(T);ye(Q),n.set(Q);try{let J=(T.agents??[]).flatMap(Ce=>Ce.sessions??[]);localStorage.setItem(Tt.agentSessions,JSON.stringify(J)),m=new Set(J)}catch{}let de=e.sessions.list.getSnapshot().byId??{};for(let J of w.keys())(n.getSnapshot().agentOf[J]!==void 0||de[J]===void 0)&&w.delete(J);for(let[J,Ce]of v)(de[Ce]!==void 0||n.getSnapshot().agentOf[Ce]!==J)&&v.delete(J);for(let J of[...T.bots.map(jt),...T.rooms.map(Ce=>Ce.sessionId??Ce.id)])y.has(J)||(y.add(J),Promise.resolve(e.sessions.refreshProjections?.(J)).catch(Lt("refresh projections")));return!0},K=()=>{};e.effect(()=>{let l=e.get("connection"),f=typeof l?.feed?.subscribe=="function"?l.feed:null,T=typeof l?.state?.getSnapshot=="function"?l.state:null,L=()=>T?.getSnapshot?.()==="disconnected",U=()=>f!==null&&T?.getSnapshot?.()==="connected",G=!1,Q=!1,de=!1,J,Ce=0,Te=0,Se=()=>{clearTimeout(J),J=void 0,!G&&(J=setTimeout(Fe,document.hidden?3e4:1e4))},Fe=async()=>{if(clearTimeout(J),J=void 0,Q||G)return;Q=!0,de=!1;let rt=!1;try{Te=await q()?0:Te+1,Ce=0,c.set(st=>st.bootFailed?{...st,bootFailed:!1}:st)}catch(st){rt=!0,G||(console.warn("[Godbot] state",st),st?.code==="HTTP_404"&&(Ce+=1,Ce>=10&&!n.getSnapshot().ready&&c.set(Ct=>Ct.bootFailed?Ct:{...Ct,bootFailed:!0})))}finally{Q=!1}if(!G){if(de){J=setTimeout(Fe,0);return}if(f){(L()||rt&&!n.getSnapshot().ready)&&Se();return}J=setTimeout(Fe,ql(document.hidden?1e4:1500,Te))}},dt=(rt=!1)=>{!rt&&document.hidden||(Te=0,Q?de=!0:Fe())},vt=()=>{document.hidden||U()||dt(!1)},ut=U(),wt=f?.subscribe(["revision","live","hello"],(rt,st)=>{st==="hello"&&!ut&&(ut=!0,n.getSnapshot().ready||Q)||dt(!0)}),lt=T?.subscribe?.(()=>{G||(L()?!Q&&J===void 0&&Se():(clearTimeout(J),J=void 0))});return K=()=>dt(!0),document.addEventListener("visibilitychange",vt),Fe(),()=>{G=!0,K=()=>{},clearTimeout(J),wt?.(),lt?.(),document.removeEventListener("visibilitychange",vt)}},"godbot: roster poll");let oe=et({available:!1,phase:"idle"}),Pe=l=>{let f=oe.getSnapshot(),T=f.restart?.boot;if(T&&l.restart?.boot&&T!==l.restart.boot&&(f.canRestartDsh||f.restart.phase)){window.location.reload();return}let L=(U,G)=>typeof U=="string"&&typeof G=="string"&&U.replace(/^v/u,"")===G.replace(/^v/u,"");oe.set(U=>({...l,phase:l.phase==="installed"&&L(l.current,l.installed)?"updated":l.phase,ownApp:U.ownApp,restartError:U.restartError,restartSubmitting:U.restartSubmitting}))},Be=()=>{};e.effect(()=>{let l=e.get("connection"),f=typeof l?.feed?.subscribe=="function"?l.feed:null,T=typeof l?.state?.getSnapshot=="function"?l.state:null,L=()=>T?.getSnapshot?.()==="disconnected",U=()=>f!==null&&T?.getSnapshot?.()==="connected",G=new AbortController,Q=!1,de=!1,J,Ce=0,Te=async()=>{if(clearTimeout(J),J=void 0,!G.signal.aborted){if(Q){de=!0;return}Q=!0,de=!1;try{let wt=AbortSignal.any([G.signal,AbortSignal.timeout(3e4)]),lt=await Ie("update-check",{fresh:!1},wt,{quiet:!0}).catch(()=>null);lt&&(Se=Date.now()),!G.signal.aborted&&!de&&(lt?(Pe(lt),Ce=lt.restart?.phase==="restarting"?Ce||Date.now()+6e4:0):oe.getSnapshot().restart?.phase==="restarting"&&(Ce||=Date.now()+6e4,Date.now()>Ce&&!oe.getSnapshot().restartError&&oe.set(rt=>({...rt,restartError:N("Godbot did not reconnect. Restart its service, then reload this page.")}))))}finally{if(Q=!1,!G.signal.aborted)if(de)J=setTimeout(Te,0);else{let{phase:wt,checking:lt,restart:rt,canRestartDsh:st}=oe.getSnapshot(),Ct=lt||wt==="installing"||wt==="downloading";if(f)rt?.phase?J=setTimeout(Te,1e3):Ct?J=setTimeout(Te,5e3):L()&&(J=setTimeout(Te,document.hidden?6e4:3e4));else{let wn=rt?.phase?1e3:document.hidden?6e4:st||Ct?2e3:15e3;J=setTimeout(Te,wn)}}}}},Se=0,Fe=()=>{document.hidden||!U()&&Date.now()-Se>6e4&&Te()},dt=U(),vt=f?.subscribe(["update","hello","live"],(wt,lt)=>{if(lt==="hello"&&!dt){dt=!0;return}if(lt==="live"){let{canRestartDsh:rt,restart:st}=oe.getSnapshot();if(!rt||st?.phase)return}Te()}),ut=T?.subscribe?.(()=>{if(!G.signal.aborted)if(L())!Q&&J===void 0&&(J=setTimeout(Te,document.hidden?6e4:3e4));else{let{phase:wt,checking:lt,restart:rt}=oe.getSnapshot(),st=lt||wt==="installing"||wt==="downloading";!rt?.phase&&!st&&(clearTimeout(J),J=void 0)}});return Be=Te,document.addEventListener("visibilitychange",Fe),window.addEventListener("online",Fe),Te(),()=>{G.abort(),clearTimeout(J),Be=()=>{},vt?.(),ut?.(),document.removeEventListener("visibilitychange",Fe),window.removeEventListener("online",Fe)}},"godbot: update check");let j=globalThis.godbotApp?.updates??null;j?.state&&j.subscribe&&e.effect(()=>{let l=!1,f=L=>{!l&&L&&oe.set(U=>({...U,ownApp:L}))};j.state().then(f,()=>{});let T=j.subscribe(f);return()=>{l=!0,T?.()}},"godbot: own app update state");let ee=(window.dshDesktop?.protocolVersion===1?window.dshDesktop.browser:nn()?.browser)??null,ve=ee?Pl({bridge:ee,createSource:et}):null;ve&&e.effect(()=>{let l=null,f=()=>{let L=n.getSnapshot();if(!L.ready)return;let U=L.browser===!0;U&&!l&&(l=Dl({browsers:ve,post:Ie})),!U&&l&&(l(),l=null),ve.retain(L.bots.map(G=>G.id)),c.set(G=>G.details&&G.view==="browser"&&(!U||!L.byId[G.details])?{...G,view:"details"}:G)};f();let T=n.subscribe(f);return()=>{T(),l?.(),ve.dispose()}},"godbot: Bot browsers");let St=tc(e.sessions);e.effect(()=>{let l=e.sessions.list.subscribe(()=>St.prune(e.sessions.list.getSnapshot()));return()=>{l(),St.dispose()}},"godbot: draft attachments"),e.effect(()=>()=>{La.clear()},"godbot: character markup"),e.effect(()=>Hl(),"godbot: motion rest");let mn=()=>{let l=zt("","mentions"),f="",T=()=>{let G=n.getSnapshot().bots.map(Q=>{let de=`.bt-bubble a[href="${Va}${Q.id}"]`,J=/\s/.test(Q.name)?"":`:is([class*="_userRow"],.bt-uhost) [data-ref-chip="file"][title="@${Q.name.replace(/["\\]/g,"\\$&")}" i]`,Ce=on(Q),Te=J?`${de}::before,${J}::before`:`${de}::before`,Se=Ce.image?`${Te}{background:center/cover url("${Ce.image}");-webkit-mask:none;mask:none;border-radius:50%}`:`${Te}{background:${Aa(Ce.color)};-webkit-mask-image:${oo(Ce.shape)};mask-image:${oo(Ce.shape)}}`,Fe=J?`${J}{color:inherit;font-weight:600}${J}>svg{display:none}${J}::before{content:"";display:inline-block;flex:none;width:16px;height:16px;margin-right:3px;vertical-align:-3px;-webkit-mask:${ao} center/contain no-repeat;mask:${ao} center/contain no-repeat}`:"";return`${de}{color:${Ia(Ce.color)}}${Fe}${Se}`}).join(`
`);G!==f&&(l.textContent=f=G)};T();let L=n.subscribe(T),U=rn.subscribe(T);return()=>{L(),U(),l.remove()}},Yn=()=>{let l=zt("","theme"),f="",T=null,L=null,U=Wi(document,()=>L===null?{}:qi(document,L)),G=e.on("theme/change",()=>U.apply()),Q=typeof MutationObserver=="function"?new MutationObserver(()=>U.apply()):null;Q!==null&&(Q.observe(document.body,{attributes:!0,attributeFilter:["style","data-ds-dark-theme"]}),Q.observe(document.documentElement,{attributes:!0,attributeFilter:["style","class"]}),Q.observe(document.head,{childList:!0,subtree:!0,characterData:!0}));let de=()=>{let Te=n.getSnapshot(),Se=Te.ready?Te.prefs??{}:a,Fe=En(),dt=Fe[Se.theme]?Se.theme:"deepseek",vt=no(Se.accent)?Se.accent:void 0,ut=Se.motion==="quiet"||Se.motion==="lively"?Se.motion:"normal",wt=Ua(Se),lt=lo(Se),rt=qa(Se),st=Wa(Se);document.body.dataset.btMotion=ut,document.body.dataset.btLayout=wt,document.body.dataset.btEffects=lt,document.body.style.setProperty("--bt-msg-w",String(rt/100)),document.body.style.setProperty("--bt-flat-w",String(st/100));let Ct=`${dt}|${vt??""}|${ut}|${wt}|${lt}|${rt}|${st}|${rn.getSnapshot()}`;if(Ct===f)return;f=Ct,l.textContent=io(Fe[dt],vt),L=Fe[dt],U.apply();let wn=T;if(T=e.theme.overrideTokens("dsh-godbot",za(Fe[dt])),typeof wn=="function"&&wn(),Te.ready)try{localStorage.setItem(o,JSON.stringify({theme:Se.theme,accent:Se.accent,motion:Se.motion,layout:Se.layout,effects:Se.effects,width:Se.width,flatWidth:Se.flatWidth,thinking:Se.thinking,defaultBotModel:Se.defaultBotModel,enterToSend:Se.enterToSend}))}catch{}};de();let J=n.subscribe(de),Ce=rn.subscribe(de);return()=>{J(),Ce(),G(),Q?.disconnect(),U.clear();try{typeof T=="function"&&T()}finally{delete document.body.dataset.btMotion,delete document.body.dataset.btLayout,delete document.body.dataset.btEffects,document.body.style.removeProperty("--bt-msg-w"),document.body.style.removeProperty("--bt-flat-w"),l.remove()}}};e.effect(()=>{let l={registerShape:$a,registerTheme:Fa,themes:()=>Object.keys(En()),shapes:()=>Object.keys(Ra)},f=Array.isArray(window.godbotQueue)?window.godbotQueue:[];window.godbot=l,window.godbotQueue={push:T=>{try{T(l)}catch(L){console.warn("[Godbot] registration",L),Ea("registration",L)}}};for(let T of f)window.godbotQueue.push(T);return()=>{window.godbot===l&&delete window.godbot,delete window.godbotQueue}},"godbot: registry"),e.inject(["shortcuts"],l=>{l.effect(()=>us(l.shortcuts),"godbot: settings shortcut")});let qt;e.inject(["sidebarRight"],l=>{qt=f=>l.sidebarRight.openResource(`dsh-resource://changes-review/session/${encodeURIComponent(f.sessionId)}/${f.seq}/${f.turn}`),l.effect(()=>()=>{qt=void 0},"godbot: change review opener")});let Qt,ft=0;e.effect(()=>()=>{ft+=1,clearInterval(Qt)},"godbot: change review timer");let fn=(l,f=60)=>{X.openSession(l.sessionId);let T=f,L=setInterval(()=>{if(_()===l.sessionId)try{qt(l),clearInterval(L);return}catch{}(T-=1)<=0&&(clearInterval(L),X.notice(N("This window cannot open the change review")))},100);Qt=L},ht=l=>l.then(async f=>(await q().catch(()=>{}),f)),xt=l=>{let f=n.getSnapshot(),T=f.byId[l];if(T!==void 0)return jt(T);let L=f.roomsById[l];return L===void 0?l:L.sessionId??L.id},$=l=>{let f=[...n.getSnapshot().agentsById[l]?.sessions??[]];for(let[T,L]of w)L===l&&!f.includes(T)&&f.push(T);return f},me=(l,f)=>$(l).sort((T,L)=>(f.byId[L]?.updatedAt??0)-(f.byId[T]?.updatedAt??0))[0],Ke=l=>{let f=n.getSnapshot();return f.byId[l]!==void 0?f.byId[l]:f.roomsById[l]!==void 0?f.roomsById[l]:Object.values(f.byId).find(T=>jt(T)===l)??Object.values(f.roomsById).find(T=>(T.sessionId??T.id)===l)},Ye=Cl(c,{onSlow:()=>{Promise.resolve(e.sessions.refresh?.()).catch(Lt("refresh sessions"))}});e.effect(()=>()=>Ye.end(),"Godbot opening timer");let Xe=l=>{let f=Ke(l);Ye.begin({target:l,id:f?.id??l,name:f?.name??""})},Nt=()=>{Ye.end()},Ze=Ul({list:e.sessions.list,refresh:()=>Promise.resolve(e.sessions.refresh?.()).catch(Lt("refresh sessions")),open:l=>{t.active()&&(z=l,e.uiWorkspace.openSession(l))},current:_,begin:Xe,done:Nt}),it=t.sessionSelection({current:_,waitMs:Bo,onEmpty:l=>{if(!t.active())return;let f=n.getSnapshot(),T=l===void 0?void 0:Ke(l),L=T===void 0?void 0:f.byId[T.id];if(L!==void 0){X.landOn(L.id,{botId:L.id,sessionId:l}).catch(Lt("recover empty Bot view"));return}let U=T?.id??f.mainBotId;U&&X.landOn(U).catch(Lt("recover empty Bot view"))}});e.effect(()=>()=>it.dispose(),"Godbot session selection");let hn=700,Nd=3e3,Cd=15*6e4,Xt=new Map,Td=(l,f)=>{Xt.get(l)?.stop();let T=Date.now(),L=`new-session:${l}`;Ye.begin({target:L,id:l,name:n.getSnapshot().byId[l]?.name??"",note:"new-session"});let U=!1,G,Q=()=>{},de=()=>{U||(U=!0,Q(),clearTimeout(G),Xt.get(l)?.stop===de&&Xt.delete(l),c.getSnapshot().pendingOpen?.target===L&&Ye.end())},J=()=>{if(U)return;let Te=n.getSnapshot(),Se=Te.byId[l],Fe=_(),dt=Fe!==void 0&&(Te.byId[Fe]!==void 0?Te.byId[Fe].id!==l:Te.roomsById[Fe]!==void 0||Te.agentOf[Fe]!==void 0);if(Se===void 0||dt)return de();let vt=jt(Se);if(vt!==f){de(),Fe!==vt&&X.openSession(l);return}let ut=Date.now()-T;(Te.newSessions?.[l]!=="opening"&&ut>Nd||ut>Cd)&&(de(),_()===void 0&&X.landOn(l).catch(Lt("recover Bot view")))},Ce=()=>{U||q().catch(()=>{}).finally(()=>{J(),U||(G=setTimeout(Ce,hn))})};return Xt.set(l,{stop:de}),Q=n.subscribe(J),G=setTimeout(Ce,hn),{stop:de}},Qo=l=>{let f=c.getSnapshot();if(f.details===null)return!1;let T=g.getSnapshot();return ln({viewport:T.viewport,sidebarWidth:T.sidebarWidth,pref:b.getSnapshot(),drawer:f.leftDrawer,panel:{view:l??f.view,yielded:f.panelYield===!0}}).panel==="folded"},Qn=l=>l.panelYield===!0||Qo("browser"),Xo=()=>{let l=n.getSnapshot();if(!t.active()||!l.ready||!l.mainBotId)return;let f=_(),T=t.home(l,f);T&&T!==f&&X.openSession(T),t.openInitialSettings(X)},Zo=()=>{if(n.getSnapshot().ready)Xo();else{let l=n.subscribe(()=>{n.getSnapshot().ready&&(l(),Xo())})}},X={godbot:t,refreshRoster:()=>K(),async readModelList(l,f){if(l){let G=await Ie("local-agent-models",{route:l,fresh:!0},void 0,{quiet:!0});if(!f())return;let Q=n.getSnapshot().models.find(de=>de.provider===l)?.providerName??l;return K(),{models:G.map(de=>({...de,ref:`${l}/${de.id}`,provider:l,providerName:Q,input:de.input??de.inputModalities}))}}let T=await Ie("models",{includeModels:!0},void 0,{quiet:!0});if(!f())return;if(Array.isArray(T?.models))return K(),T;await q();let{models:L,defaultModel:U}=n.getSnapshot();return{models:L,defaultModel:U}},holdDraftAttachments:(l,f)=>St.sync(l,f),...ja({call:Ie,after:ht,partFor:xt,roster:n,ui:c,live:fe,cards:Ee,heldCards:Ae,turnClock:Ge,panelFolded:Qo,locationRoute:t.locationRoute}),openPart:(l,f)=>{let T=n.getSnapshot().byId[l],L=(T===void 0?void 0:cr(T,f)?.head)??f;return it.open(L,Ze,()=>ht(Ie("bot-open-part",{botId:l,sessionId:L})))},forkPart:async(l,f,T)=>{let L=await ht(Ie("bot-fork-part",{botId:l,sessionId:f,mode:T}));return L?.sessionId&&L.sourceSessionId===f&&xt(l)===L.sessionId&&X.openSession(l),L},newPart:async l=>{let f=Td(l,xt(l));try{let T=await ht(Ie("bot-new-part",{botId:l}));return T!==!0&&f.stop(),T}catch(T){throw f.stop(),T}},openChanges:async l=>{if(l===null||typeof l!="object"||typeof l.sessionId!="string"||!Number.isInteger(l.seq)||!Number.isInteger(l.turn))return;let f=++ft;clearInterval(Qt);let T=!1;try{T=await Ie("changes-check",{sessionId:l.sessionId,seq:l.seq})===!0}catch{T=!1}if(f!==ft)return;if(!T){X.notice(N("These changes are no longer available"));return}let L=e.get("workspaceReview");if(L!==void 0){L.set(l);return}if(qt===void 0){X.notice(N("This window cannot open the change review"));return}fn(l)},learningAnswer:(l,f)=>ht(Ie("learning-answer",{id:l,approve:f})),isAgentSession:l=>E(l),openSession:l=>{if(c.getSnapshot().workBoard&&X.closeWorkBoard({fromHistory:!!t.locationRoute}),t.locationRoute&&X.closeSettings({fromHistory:!0}),E(l))return X.openAgentSession(l);c.set(f=>f.newChat||f.exchange||f.menu||f.palette||f.groupSearch?{...f,newChat:null,exchange:null,menu:null,palette:null,groupSearch:null}:f),H(!1),it.open(xt(l),Ze)},openWorkSession:l=>{if(X.closeWorkBoard({fromHistory:!!t.locationRoute}),l.roomId&&l.botId&&l.sessionId&&Number.isSafeInteger(l.turnId)){X.openSession(l.roomId),X.showMemberWork(l.roomId,l.botId,{sessionId:l.sessionId,turn:l.turnId});return}if(l.botId&&l.sessionId)return X.openPart(l.botId,l.sessionId);let f=l.sessionId??xt(l.roomId);H(!1),it.open(f,Ze)},openAgentSession:l=>{c.set(f=>({...f,newChat:null,exchange:null,menu:null,palette:null,groupSearch:null,details:null,view:"details",renaming:!1,tab:null})),H(!0),it.open(l,Ze)},addAgent:async()=>{let l=await ht(Ie("add-agent"));return l?.sessions?.[0]!==void 0&&X.openAgentSession(l.sessions[0]),l},openAgent:l=>{if(n.getSnapshot().agentsById[l]===void 0)return;let T=e.sessions.list.getSnapshot(),L=me(l,T);if(L===void 0)return X.newAgentSession(l);X.openAgentSession(L)},newAgentSession:async l=>{if(n.getSnapshot().agentsById[l]!==void 0)return Jl(x,l,async()=>{let T=e.sessions.list.getSnapshot(),L=me(l,T),U=v.get(l);U!==void 0&&T.byId[U]!==void 0&&v.delete(l);let G=Kl(T,L,U);if(G!==void 0)return X.openAgentSession(G),G;let{sessionId:Q}=await ht(Ie("agent-session",{agentId:l,workspaceId:R(L)}));return e.sessions.list.getSnapshot().byId[Q]===void 0&&v.set(l,Q),X.openAgentSession(Q),Q})},archiveAgentSession:async(l,f)=>{await ht(Ie("agent-archive",{agentId:l,sessionId:f}));let T=e.sessions.list.getSnapshot();if(Object.values(T.byId??{}).find(G=>(G?.retainedBy?.mainView??0)>0)?.id!==f)return;(n.getSnapshot().agentsById[l]?.sessions??[]).length>0?X.openAgent(l):n.getSnapshot().mainBotId&&X.openSession(n.getSnapshot().mainBotId)},renameAgentSession:(l,f,T)=>ht(Ie("agent-rename",{agentId:l,sessionId:f,title:T})),beginAgentRename:l=>c.set(f=>({...f,renameAgent:l})),endAgentRename:()=>c.set(l=>l.renameAgent?{...l,renameAgent:null}:l),removeAgent:async l=>{let f=$(l),T=await ht(Ie("remove-agent",{agentId:l})),L=e.sessions.list.getSnapshot(),U=Object.values(L.byId??{}).find(G=>(G?.retainedBy?.mainView??0)>0)?.id;return U!==void 0&&f.includes(U)&&n.getSnapshot().mainBotId&&X.openSession(n.getSnapshot().mainBotId),T},landOn:async(l,f,T)=>{if(Xt.size>0)return;let L=()=>T===void 0||T===bs(e.sessions.list.getSnapshot());if(L())return it.recover(()=>{if(!t.active()||!L())return;let U=f?n.getSnapshot().byId[f.botId]:void 0;H(!1),Ze(U&&jt(U)!==f.sessionId?jt(U):xt(l))},f?()=>q().catch(()=>{}):void 0)},selectPanel:l=>{e.layout.selectPanel(l)},toggleSidebar:()=>{e.layout.toggleSidebar()},setSidebarPref:l=>{let f=l==="rail"||l==="hidden"?l:"open";p={...p,pref:f,...f==="hidden"?{}:{shown:f}},co(p),b.set(f)},toggleLeftHidden:()=>{c.set(l=>l.leftDrawer||l.panelYield?{...l,leftDrawer:!1,panelYield:!1}:l),X.setSidebarPref(nr(b.getSnapshot(),p.shown))},setSidebarWidth:l=>{p={...p,width:l},co(p),g.set(f=>f.sidebarWidth===l?f:{...f,sidebarWidth:l})},setLeftDrawer:l=>c.set(f=>f.leftDrawer===l?f:{...f,leftDrawer:l}),setPanelYield:l=>c.set(f=>f.panelYield===l?f:{...f,panelYield:l}),surfaceMode:()=>h.getSnapshot().mode,setSurface:l=>{if(l==="agent")return t.back();l==="bot"&&Zo()},markUnread:l=>C(l,!0),beginVisit:l=>{let f=n.getSnapshot().byId[l]??n.getSnapshot().roomsById[l],T=d[te(l)]??(f?.createdBy&&Number.isFinite(f.createdAt)?f.createdAt:null);c.set(L=>({...L,visits:{...L.visits,[l]:{seen:T,entered:Date.now()}}}))},endVisit:l=>{Z([l]),c.set(f=>{if(!(l in(f.visits??{})))return f;let T={...f.visits};return delete T[l],{...f,visits:T}})},toggleReaction:(l,f,T)=>{let L=s.update(U=>bi(U,l,f,T),c.getSnapshot().reactions);c.set(U=>({...U,reactions:L}))},clearUnread:l=>C(l,!1)};ve&&Object.assign(X,{openBrowser:l=>{let f=n.getSnapshot().byId[l];f&&(ve.ensureTabs(f.id),ve.tabs.getSnapshot()[f.id]?.active==null&&ve.openTab(f.id),c.set(T=>({...T,details:l,view:"browser",renaming:!1,tab:null,panelYield:Qn(T)})))},browserNewTab:l=>{let f=n.getSnapshot().byId[l];if(!f)return null;ve.ensureTabs(f.id);let T=ve.openTab(f.id);return c.set(L=>({...L,details:l,view:"browser",renaming:!1,tab:null,panelYield:Qn(L)})),T},browserPick:(l,f)=>{let T=n.getSnapshot().byId[l];T&&(ve.activate(T.id,f),c.set(L=>({...L,details:l,view:"browser",panelYield:Qn(L)})))},browserEnsure:l=>ve.ensureTabs(l),browserCloseTab:(l,f)=>ve.closeTab(l,f),browserActivate:(l,f)=>ve.activate(l,f),browserShow:(l,f)=>ve.show(l,f),browserNavigate:(l,f)=>ve.navigate(l,f),browserCommand:(l,f)=>ve.command(l,f),browserFocus:l=>ve.focus(l),browserTakeover:ee.views?async l=>{let f=await Ie("browser-takeover",{botId:l});return await ee.views.hold(l,!0),f}:void 0,browserStop:ee.views?async l=>{let f=await Ie("browser-stop",{botId:l});return await ee.views.hold(l,!0),f}:void 0,browserGiveBack:ee.views?async(l,f={})=>{let T=await Ie("browser-give-back",{botId:l,...f});return await ee.views.hold(l,!1),T}:void 0,browserImport:typeof ee.importSources=="function"?{sources:()=>ee.importSources(),pick:()=>ee.importPick(),live:(l,f)=>ee.importLive(l,f),apply:(l,f)=>ee.importApply(`bot:${l}`,f),cancel:l=>ee.importCancel(l)}:null}),X.signInEntry=()=>e.slots.entries?.("settings.models.sign-in")?.[0]??null,X.canSignIn=()=>!!X.signInEntry(),X.signIn=()=>c.set(l=>({...l,signIn:(l.signIn??0)+1})),X.closeSignIn=()=>c.set(l=>({...l,signIn:null})),X.accountT=()=>e.get("locale").bind("settings.account"),X.hasPlugins=()=>e.get("pluginNavigation")!==void 0,X.openPlugins=()=>e.get("pluginNavigation")?.openList(),X.speech=()=>e.get("remote.speech")??void 0,X.openHarnessOnboarding=l=>S?.openOnboarding(l),X.voiceSetup=l=>{let f=e.get("pluginNavigation");if(f!==void 0)return{navigate:()=>f.openBundle(al)};let T=e.get("remote.speech");return T===void 0||l===void 0?null:{prepare:()=>sl(T,l)}},X.closingReply=(l,f)=>{try{let T=e.sessions.binding(l);return T===void 0?null:dl(e.uiConversation.binding(T).target("chat").getSnapshot(),f)}catch{return null}},X.seatAccount=l=>c.set(f=>f.accountSeated===l?f:{...f,accountSeated:l}),X.installUpdate=async()=>{let l=await Ie("update-install");oe.set(f=>({...f,...l})),Be()};let ea=async(l,f)=>{if(!oe.getSnapshot().restartSubmitting){oe.set(T=>({...T,restartSubmitting:!0,restartError:void 0}));try{let T=await Ie(l,f);oe.set(L=>({...L,restart:T}))}catch(T){oe.set(L=>({...L,restartError:T.message}))}finally{oe.set(T=>({...T,restartSubmitting:!1})),Be()}}};X.restartDsh=(l="when-idle",f=!1)=>ea("update-restart",f?{mode:l,interrupt:f}:{mode:l}),X.cancelDshRestart=()=>ea("update-restart-cancel"),X.setUpdateMode=async l=>{let f=await Ie("update-settings",{mode:l});oe.set(T=>({...T,...f})),Be()},X.checkUpdate=async()=>{let l=await Ie("update-check",{fresh:!0});Pe(l),Be()},X.checkOwnApp=async()=>{await j?.check?.()},X.installOwnApp=async()=>{await j?.install?.()},X.openOwnApp=async()=>{await j?.open?.()};let Ed=ve?.pages??et({}),Id=ve?.tabs??et({}),Ad=ve?.holds??et({}),At=nn();typeof At?.computer=="function"&&e.effect(()=>{let l=T=>n.getSnapshot().byId[T]?.name??"a Bot",f=()=>{let T=Oe.getSnapshot(),L=Q=>l(Q),U=Q=>on(n.getSnapshot().byId[Q]),G=(T.leases??[]).map(Q=>({botId:Q.botId,name:L(Q.botId),app:Q.kind==="foreground"?N("In the foreground"):Q.appName,label:Q.kind==="foreground"?N("{name} \xB7 foreground",{name:L(Q.botId)}):`${L(Q.botId)} \xB7 ${Q.appName}`,color:U(Q.botId).color,avatar:U(Q.botId).image}));for(let[Q,de]of Object.entries(T.bots??{}))de.waitingFor==="user-idle"&&G.push({botId:Q,waiting:!0,name:L(Q),app:N("waits for the computer"),label:N("{name} waits for the computer",{name:L(Q)}),color:U(Q).color,avatar:U(Q).image});At.computer({rows:G,labels:{stop:N("Stop"),stopAll:N("Stop all"),letGo:N("Let it continue")}})};return f(),Oe.subscribe(f)},"godbot: computer indicator"),typeof At?.computerCursor=="function"&&e.effect(()=>{let l=!1,f=L=>new Promise(U=>setTimeout(U,L));return(async()=>{let L=0;for(;!l;){if(n.getSnapshot().computer?.enabled!==!0){await f(2e3);continue}try{let U=await Ie("computer-cursor-wait",{after:L});for(let G of U?.events??[])Number.isFinite(G.seq)&&G.seq>L&&(L=G.seq),!(Number.isFinite(G.t)&&Number.isFinite(U?.now)&&U.now-G.t>3e3)&&At.computerCursor({...G,color:on(n.getSnapshot().byId[G.botId]).color,avatar:on(n.getSnapshot().byId[G.botId]).image})}catch{await f(2e3)}}})(),()=>{l=!0}},"godbot: computer cursor"),typeof At?.idleSeconds=="function"&&e.effect(()=>{let f=setInterval(()=>{let T=n.getSnapshot();T.computer?.enabled===!0&&Wl(Oe.getSnapshot(),T.computer)&&Promise.resolve(At.idleSeconds()).then(L=>{Number.isFinite(L)&&Ie("computer-user-active",{idleSeconds:L}).catch(()=>{})}).catch(()=>{})},2e3);return()=>{clearInterval(f)}},"godbot: computer user active"),typeof At?.onComputerAction=="function"&&At.onComputerAction(({kind:l,botId:f})=>{l==="stop"?X.computerStop(f):l==="stopall"?X.computerStop(null,!0):l==="letgo"&&X.computerAllowForeground(f)});let ke=()=>({actions:X,hooks:{roster:n,ui:c,activity:ae,work:ie,memoryNews:Ne,registry:rn,turnClock:Ge,live:fe,computer:Oe,cards:Ee,heldCards:Ae,browserPages:Ed,browserTabs:Id,browserHolds:Ad,surface:h,update:oe,frame:g,sidebarPref:b,settingsShellHeld:u}}),Rd=typeof e.uiConversation.userText?.register=="function";e.effect(()=>wi(e,{roster:n,actions:X}),"godbot: bot command actions"),e.effect(()=>{let l=Et(ol,"settings-shell");return S=nl(e,{face:ke,actions:X,ui:c,held:u}),()=>{S?.dispose(),S=null,l()}},"godbot: settings shell");let Ld=l=>({...ke(),updateQueue:async(f,T)=>await e.sessions.binding(l)?.session?.updateQueue(f,T)??{ok:!1},loadImage:f=>e.uiConversation.imageUrl(l,f)});e.effect(()=>Fl({work:ie,roster:n,shownSession:()=>Object.values(e.sessions.list.getSnapshot().byId??{}).find(l=>(l?.retainedBy?.mainView??0)>0)?.id,openSession:l=>X.openSession(l)}),"godbot: approval notifications");let Xn=l=>{let f=e.sessions.binding(l);if(f===void 0)throw new Error(`godbot: unknown session "${l}"`);let T=e.uiConversation.binding(f).target("chat");return{...ke(),fileMentions:fl(e,l),keyedHooks:{turnSteps:L=>{let U=T.getSnapshot();if(U===void 0)throw new Error("godbot: Chat target is unavailable");return U.nodes.turnDataSource(Number(L),"assistant-step")},turnUsers:L=>T.getSnapshot().nodes.turnDataSource(Number(L),"user"),turnSteering:L=>T.getSnapshot().nodes.turnDataSource(Number(L),"steering"),turnTriggers:L=>T.getSnapshot().nodes.turnDataSource(Number(L),"turn-trigger"),turnTools:L=>T.getSnapshot().nodes.turnDataSource(Number(L),"tool-call"),turnContext:L=>{let U=T.getSnapshot();if(U===void 0)throw new Error("godbot: Chat target is unavailable");return U.nodes.turnDataSource(Number(L),"context")}}}};X.turnFacts=l=>{try{let f=e.sessions.binding(l);if(f===void 0)return{turns:void 0,openTurn:void 0};let T=e.uiConversation.binding(f);return{turns:T.target("chat").getSnapshot()?.timeline?.turns,openTurn:T.openTurn.getSnapshot()}}catch{return{turns:void 0,openTurn:void 0}}},X.watchTurns=(l,f)=>{try{let T=e.sessions.binding(l);if(T===void 0)return()=>{};let L=e.uiConversation.binding(T),U=L.target("chat").subscribe(f),G=L.openTurn.subscribe(f);return()=>{U(),G()}}catch{return()=>{}}},X.steerQueued=async l=>{let f=e.sessions.binding(l)?.session;f!==void 0&&await $s(f)==="failed"&&X.reportError(new Error(N("Couldn\u2019t steer the queued messages. Try again.")),"steer-queue")},X.canOpenTerminal=()=>e.get("sidebarRight")!==void 0&&e.get("sidebarRightTabs")?.get("terminal")!==void 0,X.newTerminal=()=>{X.closePanel();try{e.get("sidebarRight")?.openTab("terminal")}catch(l){X.reportError(l,"right-sidebar")}},X.canOpenFiles=()=>e.get("sidebarRight")!==void 0&&e.get("sidebarRightTabs")?.get("files")!==void 0,X.openFiles=()=>{X.closePanel();try{e.get("sidebarRight")?.openTab("files")}catch(l){X.reportError(l,"right-sidebar")}},e.effect(()=>{let l=e.get("sidebarRight");if(!l)return;let f=jn(document),T=zl(J=>setTimeout(J,400)),L=()=>{try{l.isExpanded()&&l.toggleExpanded()}catch(J){X.reportError(J,"right-sidebar")}},U=new MutationObserver(()=>{let J=jn(document),Ce=J&&!f;f=J;let Te=Ce?jl(c.getSnapshot().details!==null,T.pending):null;Te==="close-drawer"?X.closePanel():Te==="collapse-column"&&L()});U.observe(document.documentElement,{subtree:!0,attributes:!0,attributeFilter:Ml});let G=l.mounted.subscribe(()=>T.moved()),Q=c.getSnapshot().details!==null,de=c.subscribe(()=>{let J=c.getSnapshot().details!==null;J&&!Q&&_l(jn(document))==="collapse-column"&&L(),Q=J});return()=>{U.disconnect(),G(),de()}},"godbot: one right panel");let $e=-100,pe=(l,f,T)=>e.slots.inject(l,()=>e.slots.register({name:l,...f,...f.priority===void 0?{}:{priority:Jt(e.slots.entries(l),f)}},T)),Od=()=>e.slots.inject("conversation.session.header",()=>bl(e.slots,ke,_s,$e)),vn=null,Bd=()=>{let l=e.inject(["inputTriggers"],f=>{f.effect(()=>{let T=f.inputTriggers,L=Q=>{let de=e.sessions.binding(Q);return de===void 0?void 0:T.sessionOf(de.ctx)},U=Q=>L(Q)?.launcher.getSnapshot()===vo,G=[...Vs({roster:n,sessions:e.sessions,launched:U,iconFor:Ws(n)}).map(Q=>T.registerSource(Q)),t.installSlash(T,n,X,L),T.registerSource(Hs({roster:n,actions:X}))];return vn={controllerOf:L},()=>{vn=null;for(let Q of G)Q()}},"godbot: @ menu")});return()=>l.dispose()};X.canReferenceChat=()=>vn!==null,X.referenceChat=(l,f)=>{let T=vn?.controllerOf(l);T===void 0||f===void 0||T.toggleSource(vo,{trigger:"@",query:"",quoted:!1,position:"inline",span:f})};let Pd=()=>{let l=c.getSnapshot().details,f=()=>{let L=c.getSnapshot(),U=g.getSnapshot(),G=L.details!==null&&l===null;l=L.details;let Q=ln({viewport:U.viewport,sidebarWidth:U.sidebarWidth,pref:b.getSnapshot(),drawer:L.leftDrawer===!0,panel:L.details===null?null:{view:L.view,yielded:!1}});L.details===null?L.panelYield&&X.setPanelYield(!1):!L.panelYield&&G&&Q.panel==="folded"?X.setPanelYield(!0):L.panelYield&&Q.panel==="shown"&&X.setPanelYield(!1),L.leftDrawer===!0&&Q.left!=="drawer"&&X.setLeftDrawer(!1)},T=[c.subscribe(f),g.subscribe(f),b.subscribe(f)];return()=>{for(let L of T)L()}},Zn=0;X.holdSettingsLook=()=>{if(Zn>0)return()=>{};let l=()=>{let Q=n.getSnapshot();document.body.dataset.btEffects=lo(Q.ready?Q.prefs??{}:a)};l();let f=n.getSnapshot(),T=f.ready?f.prefs??{}:a,L=En(),U=L[T.theme]??L.deepseek,G=[n.subscribe(l),...Po.map(([Q,de])=>Et(uo(Q),`settings-${de}`)),Et(uo(io(U,no(T.accent)?T.accent:void 0)),"settings-theme")];return()=>{delete document.body.dataset.btEffects;for(let Q of G)Q()}};let Dd=()=>[()=>(Zn+=1,()=>{Zn-=1}),...Po.map(([l,f])=>()=>Et(l,f)),()=>cs(g),()=>Pd(),()=>Yn(),()=>pe("sidebar.workspaces",{priority:$e,inject:ke},fo),()=>pe("sidebar.brand.mark",{priority:$e},hs),()=>pe("sidebar.brand.name",{priority:$e},vs),()=>pe("sidebar.footer.action",{id:"bot-account",order:-200,inject:ke},gs),()=>pe("settings.trigger",{priority:$e},ds),()=>pe("settings.launcher",{priority:$e,inject:ke},ps),()=>pe("shell.overlay",{id:"bot-computer",order:40,inject:ke},yr),()=>pe("shell.overlay",{id:"bot",order:50,inject:ke},Rl),()=>pe("shell.overlay",{id:"bot-signin",order:55,inject:ke},Or),()=>pe("shell.overlay",{id:"bot-toast",order:60,inject:ke},ss)],Md=()=>[...oc.map(([l,f])=>()=>Et(l,f)),xa,()=>mn(),()=>Bd(),Od,()=>pe("conversation.chat.text-interaction",{key:"quote",priority:$e,locale:"messageQuotes",inject:ke},Ql),()=>pe("conversation.chat.node",{key:"assistant-step",priority:$e,locale:"chat",inject:Xn},Qr),()=>pe("conversation.chat.node",{key:"turn-trigger",priority:$e,locale:"chat",inject:ke},Xr),()=>pe("conversation.chat.node",{key:"tool-call",priority:$e,locale:"chat",inject:Xn},ns),()=>pe("conversation.chat.node",{key:"turn-process",priority:$e,locale:"chat",inject:Xn},Zr),()=>pe("conversation.chat.node",{key:"turn-error",priority:$e,locale:"chat",inject:ke},Js),()=>pe("conversation.chat.turnTail",{id:"bot-turn-separators",order:1e3,inject:ke},ts),()=>pe("conversation.chat.turnTail",{id:"bot-btw",order:800,priority:$e,inject:ke},Gr),()=>pe("conversation.chat.turnTail",{id:"bot-learning",order:850,priority:$e,inject:ke},fi),()=>e.slots.inject("deliverables.file.actions",()=>e.slots.register({name:"deliverables.file.actions",id:"bot-file-save",locale:"chat"},ml)),()=>pe("conversation.chat.node",{key:"question-reply",priority:$e,locale:"chat"},Nr),()=>pe("conversation.chat.node",{key:"compaction",priority:$e,locale:"chat"},pr),()=>pe("conversation.chat.node",{key:"context",priority:$e,locale:"chat",inject:ke},es),...Vr(Rd)?[()=>Hr(e.slots,()=>{let l=["user","steering"].map(f=>pe("conversation.chat.node",{key:f,priority:$e,locale:"chat",inject:ke},Jr));return()=>{for(let f of l)f()}})]:[],...typeof e.uiConversation.userText?.register=="function"?[()=>$l(e.uiConversation.userText,n),()=>pe("conversation.user.text.node",{key:zn,inject:ke},Kr)]:[],()=>pe("conversation.input.permission",{priority:$e},Vt),()=>pe("conversation.input.plan",{priority:$e},Vt),()=>pe("conversation.input.model",{priority:$e},Vt),()=>pe("conversation.composer.dock",{id:"activity",order:0,priority:$e},Vt),()=>pe("conversation.composer.dock",{id:"usage",order:1,priority:$e},Vt),()=>pe("conversation.composer.dock",{id:"btw",order:2,priority:$e,inject:ke},Wr),()=>pe("conversation.input.left",{id:"bot-paste",order:-110,inject:ke},wl),()=>pe("conversation.input.left",{id:"bot-plus",order:-100,inject:ke},Gs),()=>pe("conversation.input.left",{id:"bot-goal",order:-95,inject:ke},zs),()=>pe("conversation.input.right",{id:"bot-voice",order:100,inject:ke},qs),()=>pe("conversation.composer",{priority:$e,select:l=>l.pendingInteraction?.kind==="question"?l.pendingInteraction:null},gr),()=>pe("conversation.input.dock",{id:"bot-paste",order:-130,inject:ke},vl),()=>pe("conversation.input.dock",{id:"bot-members",order:-120,inject:ke},oi),()=>pe("conversation.input.dock",{id:"bot-model",order:-110,inject:ke},Lr),()=>pe("conversation.input.dock",{id:"bot-question",order:-100,inject:ke},mr),()=>pe("conversation.input.dock",{id:"bot-inbox-block",order:-99,inject:ke},ki),()=>pe("conversation.input.dock",{id:"bot-view",order:-95,inject:ke},Sr),()=>pe("conversation.input.dock",{id:"bot-secret",order:-90,inject:ke},Tr),()=>pe("conversation.input.dock",{id:"bot-connector",order:-89,inject:ke},Fr),()=>pe("conversation.input.dock",{id:"bot-mail",order:-88,inject:ke},Ur),()=>pe("conversation.input.dock",{id:"bot-handoff",order:-85,inject:ke},fr),()=>pe("conversation.input.dock",{id:"bot-computer-handoff",order:-84,inject:ke},wr),()=>pe("conversation.input.dock",{id:"bot-computer-app",order:-83,inject:ke},vr),()=>pe("conversation.input.dock",{id:"bot-learning",order:850,priority:$e,inject:ke},hi),()=>pe("conversation.input.dock",{id:"queue",order:20,priority:$e,inject:Ld},yi)];e.effect(()=>Et(sr+fs,"return"),"godbot: return styles"),e.effect(()=>Et(xr,"computer"),"godbot: computer styles"),pe("sidebar.footer.action",{id:"bot-return",order:-300,inject:ke},ms),e.effect(()=>{let l,f=()=>{let U=e.sessions.list.getSnapshot(),G=Object.values(U.byId??{}).find(ut=>(ut?.retainedBy?.mainView??0)>0)?.id,Q=E(G);if(H(Q),Q&&V(),it.observe(G),G===l)return;let de=l;l=G,n.getSnapshot().exchangeTurns[G]?.length&&q().catch(Lt("refresh conversation visibility"));let J=z!==null&&G===z;if(G!==void 0&&(z=null),J||G===void 0||h.getSnapshot().mode!=="bot")return;let Ce=de!==void 0?I(de):void 0;if(Ce===void 0)return;let Te=n.getSnapshot();if(Te.byId[G]!==void 0||Te.roomsById[G]!==void 0||I(G)!==void 0)return;let Se=U.byId[G];if(Se?.origin==="subagent")return;let Fe=Se?.parentId??Se?.parentSessionId,dt=Fe!==void 0&&I(Fe)===Ce;if(Se?.blank!==!0&&!dt)return;w.set(G,Ce),H(!0),Ie("agent-adopt",{agentId:Ce,sessionId:G}).then(()=>q()).catch(ut=>{w.delete(G),console.warn("[Godbot] agent-adopt",ut),f(),X.reportError(ut,"agent-adopt")});let vt=R(G);U.byId[de]?.blank===!0&&vt!==void 0&&R(de)!==vt&&Ie("agent-archive",{agentId:Ce,sessionId:de}).then(()=>q()).catch(()=>{})},T=e.sessions.list.subscribe(f),L=n.subscribe(f);return f(),()=>{T(),L()}},"godbot: agent surface"),e.effect(()=>{let l=Vi({shell:Dd,conversation:Md},{onError:(Q,de)=>X.reportError(new Error(N("Bot mode could not be set up here: {error}",{error:de?.message??String(de)})),"surface")}),f=0,T=0,L=()=>{if(!To(h.getSnapshot()).shell)return;let Q=!1,de=!0;try{Q=e.slots.entries("sidebar.workspaces").some(J=>J.component===fo),de=e.slots.spec?.("sidebar.workspaces")!==void 0}catch{de=!1}if(!Q){if(!de){T<20&&(T+=1,f=setTimeout(L,250));return}T>=3||(T+=1,console.warn("[Godbot] sidebar entry missing after shell mount; remounting"),l.remount("shell"),f=setTimeout(L,250))}},U=()=>{l.reconcile(To(h.getSnapshot())),clearTimeout(f),T=0,f=setTimeout(L,250)};U(),h.getSnapshot().mode==="bot"&&Zo();let G=h.subscribe(U);return()=>{G(),clearTimeout(f),l.dispose()}},"godbot: surface")}var ep=new Set(["usage","stats","cost","context","config"]);function Do(e){if(typeof e!="string")return;let t=e.trim().replace(/^\//u,"");return ep.has(t)?t:void 0}function $n(e,t){return(e==="claude"||e==="local-claude-code")&&!!Do(t)}var tp=new Map([["local-claude-code","claude"],["local-codex-cli","codex"],["local-antigravity","antigravity"],["local-opencode","opencode"]]);function sc(e,t,o,a){if(typeof e!="string")return;let n=/^\/([\w-]+)$/u.exec(e.trim())?.[1];if(!n)return;let r=/^godbot-slash:([^:]+):/u.exec(t?.rpcId??"")?.[1];if(r&&o&&r!==o)return;let s=tp.get(r??o??a);if(s&&$n(s,n))return{agent:s,command:n}}function np(e){return(e?.model??e?.appliedModel)?.split("/")[0]}function ic(e,t,o,a,n){if(!e||t.status!=="settled")return;let r=t.finalNode?.seq,s;for(let c of[o,a,n])for(let p of c)p.kind==="context"&&p.source?.kind!=="bot"&&p.source?.kind!=="schedule"||p.seq<r&&(!s||p.seq>s.seq)&&(s=p);if(s?.source?.kind!=="user"||s.content?.length!==1||s.content[0].type!=="text")return;let i=t.finalNode?.requestConfig?.provider??t.finalNode?.providerMetadata?.provider,d=sc(s.content[0].text,s.source,i,np(e));return d&&{...d,seq:r,messageId:t.finalNode?.messageId}}function lc(e,t){if(!t)return e;let o,a,n;return e.map(r=>{if(r.kind==="user")a=r.turn,o=!r.images&&!r.via&&sc(r.text,void 0,"local-claude-code"),n=void 0;else if(r.kind==="bot"&&o&&Number.isInteger(a)&&r.turn===a){if(((o.command==="context"?/^## Context Usage\s/u.test(r.text)&&/\*\*Model:\*\*\s+claude-/u.test(r.text):/^You are currently using your subscription to power your Claude Code usage\b/iu.test(r.text))||o.command==="config"&&/^Usage: \/config key=value/mu.test(r.text))&&(n={...o,seq:r.seq,partId:r.sessionId}),n&&Number.isInteger(r.seq)&&r.seq===n.seq)return{...r,nativeReport:n}}else r.kind!=="bot"&&(o=void 0);return r})}function cc(e,t,o){if(!Number.isInteger(t)||!Array.isArray(e))return;let a=e.findLast(r=>r.type==="event"&&r.event.seq===t);if(a?.event.type!=="assistant/message")return;let n=a.event.data?.message;return o&&n?.id!==o||n?.source?.provider!=="local-claude-code"?null:n.source.replayState?.response?.godbotClaudeSessionUsage}var ot=_e(Ue(),1);var Fn=String.raw`\d+(?:\.\d+)?`,gc=String.raw`Current\s+(?:session|week|day|month|hour)(?:\s*\([^()\n]{1,100}\))?`,op=new RegExp(String.raw`\b(?=${gc}\s*:?\s*${Fn}%\s+used\b)`,"giu"),dc=new RegExp(String.raw`^(${gc})\s*:?\s*(${Fn})%\s+used\b(.*)$`,"iu"),Mo=/^what['’]s contributing to your usage\?/iu,mc=String.raw`Last\s+\d+\s*(?:hours?|days?|weeks?|months?|[hdwm])\b`,ap=new RegExp(String.raw`\b(?=${mc}\s*[·:])`,"giu"),rp=new RegExp(String.raw`^(${mc})(?:\s*[·:]\s*(.*))?$`,"iu"),sp=new RegExp(String.raw`(?:^|\s)(${Fn})%\s+(?=[\p{L}/])`,"gu"),fc=new RegExp(String.raw`^(.+?)\s+(${Fn})%$`,"u"),uc=/^You are currently using (?:your subscription|an? API key|API credits)\b/iu,ip={skills:"Skills",subagents:"Subagents",plugins:"Plugins",sessions:"Sessions"};function pc(e,t,o,a=!1){let n=[...e.matchAll(sp)];if(a||n.splice(1),!n.length){o.push(e);return}let r=e.slice(0,n[0].index).trim();r&&o.push(r);for(let s=0;s<n.length;s++){let i=n[s],d=e.slice(i.index+i[0].length,n[s+1]?.index).trim(),[c,...p]=d.split(/\s+·\s+/u);t.recommendations.push({percent:Number(i[1]),label:c,detail:p.join(" \xB7 ")})}}function bc(e,t,o){for(let a of e.split(/(?<=%)\s*,\s*/u).map(n=>n.trim()).filter(Boolean)){let n=fc.exec(a);n?t.items.push({label:n[1],percent:Number(n[2])}):/^\+\d+\s+more\b/iu.test(a)?t.more=a:o.push(a)}}function hc(e){if(typeof e!="string"||!e.trim())return null;let o=e.trim().replace(/^<local-command-stdout>([\s\S]*)<\/local-command-stdout>$/u,"$1").replace(/\x1b\[[0-9;]*m/gu,"").trim().replace(op,`
`).replace(ap,`
`).replace(/\b(?=What['’]s contributing to your usage\?|Approximate\s*·|Top (?:skills|subagents|plugins|sessions):)/giu,`
`).split(/\r?\n/u).map(s=>s.trim()).filter(Boolean);if(!o.length||!(uc.test(o[0])||dc.test(o[0])||Mo.test(o[0])))return null;let a={raw:e,headline:"",quota:[],notes:[],periods:[],unparsed:[]},n,r;for(let s of o){let i=dc.exec(s),d=rp.exec(s),c=/^Top (skills|subagents|plugins|sessions):\s*(.*)$/iu.exec(s);if(i&&!n){let p=i[3].replace(/^\s*[·,;—-]?\s*/u,""),b=/^resets\b/iu.test(p)?p.replace(/^resets/iu,"Resets"):"";a.quota.push({label:i[1],percent:Number(i[2]),reset:b}),p&&!b&&a.unparsed.push(p)}else if(uc.test(s)&&!n&&!a.headline)a.headline=s;else if(Mo.test(s)){let p=s.replace(Mo,"").trim();p&&a.notes.push(p)}else if(/^Approximate\b/iu.test(s)&&!n)a.notes.push(s);else if(d){let p=d[2]??"",b=p.search(/(?:^|\s)\d+(?:\.\d+)?%\s+(?=[\p{L}/])/u);n={label:d[1],totals:(b<0?p:p.slice(0,b)).trim(),recommendations:[],tables:[]},a.periods.push(n),r=void 0,b>=0&&pc(p.slice(b).trim(),n,a.unparsed,!0)}else c&&n?(r={label:ip[c[1].toLowerCase()],items:[]},n.tables.push(r),bc(c[2],r,a.unparsed)):n&&/^Top [^:]+:/iu.test(s)?(r=void 0,a.unparsed.push(s)):n&&r&&(fc.test(s)||/^\+\d+ more$/iu.test(s))?bc(s,r,a.unparsed):n&&/^\d+(?:\.\d+)?%\s/u.test(s)?pc(s,n,a.unparsed):!n&&/^resets\b/iu.test(s)&&a.quota.length&&!a.quota.at(-1).reset?a.quota.at(-1).reset=s:a.unparsed.push(s)}return a.quota.length||a.periods.length?a:null}var ce=_e(Ue(),1);var vc=`
.gb-claude-usage {
  --cu-fg: var(--bt-ink, #22222c);
  --cu-muted: var(--bt-ink-2, #61616f);
  --cu-card: var(--bt-card, #fafafa);
  --cu-line: var(--bt-line-2, #d1d0d9);
  --cu-label: #79501b;
  --cu-track: #dedfe9;
  --cu-fill: #7168a8;
  --cu-tab: #eeedf8;
  --cu-mono: ui-monospace, SFMono-Regular, Menlo, Consolas, monospace;
  display: block;
  box-sizing: border-box;
  inline-size: min(40rem, 100%);
  min-inline-size: 0;
  max-inline-size: 100%;
  padding: clamp(12px, 2.5vw, 20px);
  border: 1px solid var(--cu-line);
  border-block-start: 3px solid var(--cu-fill);
  border-radius: 10px;
  color: var(--cu-fg);
  background: var(--cu-card);
  text-align: start;
  font: normal 14px/1.42 var(--bt-font, Inter, -apple-system, BlinkMacSystemFont, "Segoe UI", sans-serif);
  white-space: normal;
  overflow-wrap: anywhere;
}
body[data-ds-dark-theme] .gb-claude-usage {
  --cu-label: #f4c470;
  --cu-track: #43465b;
  --cu-fill: #b5b8f7;
  --cu-tab: #393b50;
}
.gb-claude-usage *, .gb-claude-usage *::before { box-sizing: border-box; }
.gb-claude-usage :is(h3, h4, p, ul, li, table, pre) { margin: 0; }
.gb-claude-usage .gb-usage-heading h3 { font-size: 18px; line-height: 1.2; font-weight: 650; letter-spacing: -.02em; }
.gb-claude-usage .gb-usage-note, .gb-claude-usage .gb-usage-reset, .gb-claude-usage .gb-usage-detail {
  color: var(--cu-muted);
}
.gb-claude-usage .gb-usage-note, .gb-claude-usage .gb-usage-reset { font-size: 12px; line-height: 1.45; }
.gb-usage-heading .gb-usage-note { margin-block-start: 3px; }
.gb-usage-quotas { display: grid; gap: 13px; margin-block: 15px; }
.gb-usage-limit { display: flex; flex-wrap: wrap; align-items: baseline; justify-content: space-between; gap: 1px 8px; }
.gb-usage-limit strong, .gb-usage-value, .gb-usage-share { color: var(--cu-label); }
.gb-usage-limit strong { font-weight: 630; }
.gb-usage-value, .gb-usage-share, .gb-usage-table td, .gb-usage-reset, .gb-usage-totals {
  font-family: var(--cu-mono); font-variant-numeric: tabular-nums;
}
.gb-usage-value { flex: 0 0 auto; font-size: 13px; }
.gb-usage-quota meter { display: block; appearance: none; inline-size: 100%; block-size: 12px; margin-block: 5px 3px; border: 0; border-radius: 2px; background: linear-gradient(to right, var(--cu-fill) var(--cu-used), var(--cu-track) var(--cu-used)); overflow: hidden; }
.gb-usage-quota meter::-webkit-meter-inner-element { display: block; }
.gb-usage-quota meter::-webkit-meter-bar { block-size: 12px; border: 0; border-radius: 0; background: transparent; box-shadow: none; }
.gb-usage-quota meter::-webkit-meter-optimum-value { background: transparent; }
.gb-usage-quota meter::-moz-meter-bar { background: transparent; }
.gb-usage-breakdown { padding-block-start: 12px; margin-block-start: 12px; border-block-start: 1px solid var(--cu-line); }
.gb-usage-breakdown h4 { color: var(--cu-fg); font-size: 14px; line-height: 1.4; font-weight: 650; }
.gb-usage-periods { display: flex; flex-wrap: wrap; gap: 3px; margin-block: 7px 3px; }
.gb-claude-usage .gb-usage-periods button {
  display: inline-block; min-height: 28px; color: var(--cu-muted); appearance: none; background: transparent;
  border: 1px solid transparent; border-radius: 4px; padding: 3px 8px; font: 600 12px/1.4 var(--cu-mono); cursor: pointer;
}
.gb-claude-usage .gb-usage-periods button:is([aria-selected=true],[aria-pressed=true]) { background: var(--cu-tab); color: var(--cu-fg); border-color: var(--cu-line); }
.gb-claude-usage :is(button, summary, [role=tabpanel]):focus-visible { outline: 2px solid var(--cu-fill); outline-offset: 1px; }
.gb-usage-period {
  max-block-size: min(19rem, 32vh); max-block-size: min(19rem, 32dvh); overflow-y: auto;
  scrollbar-width: thin; padding: 5px 3px 5px 0; line-height: 1.4;
}
.gb-usage-period[hidden] { display: none; }
.gb-claude-usage .gb-usage-verbatim { white-space: pre-wrap; overflow-wrap: anywhere; }
.gb-usage-period .gb-usage-totals { margin-block-end: 7px; color: var(--cu-muted); font-size: 12px; }
.gb-usage-period .gb-usage-advice { padding: 0; display: grid; gap: 5px; list-style: none; font-size: 13px; }
.gb-usage-advice li { display: grid; grid-template-columns: minmax(3ch, auto) minmax(0, 1fr); align-items: baseline; gap: 8px; }
.gb-usage-share { font-size: 12px; font-weight: 600; text-align: end; }
.gb-usage-period .gb-usage-table { inline-size: 100%; border-collapse: collapse; margin-block-start: 10px; color: var(--cu-fg); font-size: 12px; }
.gb-usage-table :is(td, th) { border: 0; padding: 3px 0; background: transparent; text-align: start; }
.gb-usage-table th { font-weight: 600; color: var(--cu-label); }
.gb-usage-table th:last-child, .gb-usage-table td:nth-child(2) { text-align: end; white-space: nowrap; padding-inline-start: 8px; }
.gb-usage-table .gb-usage-more { color: var(--cu-muted); }
.gb-usage-source { border-block-start: 1px solid var(--cu-line); margin-block-start: 10px; padding-block-start: 6px; color: var(--cu-muted); }
.gb-claude-usage .gb-usage-source summary { display: list-item; cursor: pointer; width: fit-content; font-family: inherit; font-size: 12px; line-height: 1.6; font-weight: 500; }
.gb-claude-usage .gb-usage-source summary:hover { color: var(--cu-fg); background: transparent; }
.gb-claude-usage .gb-usage-source pre {
  max-block-size: 16rem; overflow: auto; white-space: pre-wrap; overflow-wrap: anywhere; margin-block-start: 6px;
  padding: 8px; color: var(--cu-fg); border: 1px solid var(--cu-line); border-radius: 4px; background: transparent; font: 12px/1.4 var(--cu-mono);
}
.gb-usage-nav { display: flex; align-items: baseline; gap: 4px; margin-block: 0 10px; border-bottom: 1px solid var(--cu-line); }
.gb-claude-usage .gb-usage-nav button {
  appearance: none; cursor: pointer; background: transparent; color: var(--cu-muted); min-height: 30px;
  font: 600 14px/1.2 var(--cu-mono); border: 0; padding: 4px 9px 7px; border-radius: 0; border-block-end: 2px solid transparent;
}
.gb-claude-usage .gb-usage-nav button[aria-selected=true] { color: var(--cu-fg); border-block-end-color: var(--cu-fill); }
.gb-claude-usage [hidden] { display: none; }
.gb-stats-content { min-inline-size: 0; }
.gb-claude-usage .gb-stats-metrics { margin: 12px 0; display: grid; grid-template-columns: repeat(auto-fit,minmax(min(7.5rem,100%),1fr)); gap: 10px; }
.gb-stats-metrics dt { font-size: 12px; color: var(--cu-muted); }
.gb-stats-metrics dd { margin: 2px 0; font: 600 16px/1.25 var(--cu-mono); color: var(--cu-label); }
.gb-stats-table-section { margin-block-start: 10px; }
.gb-stats-table-section h4 { color: var(--cu-fg); margin: 0 0 4px; font-family: inherit; font-size: 13px; font-weight: 630; }
.gb-stats-table-scroll { max-block-size: min(10rem,19dvh); overflow: auto; scrollbar-width: thin; }
.gb-stats-table-scroll:focus-visible { outline: 2px solid var(--cu-fill); outline-offset: 1px; }
.gb-stats-table { inline-size: 100%; border-collapse: collapse; font: normal 12px/1.35 var(--cu-mono); color: var(--cu-fg); font-variant-numeric: tabular-nums; }
.gb-stats-table :is(th,td) { padding: 4px 5px; border: 0; border-bottom: 1px solid var(--cu-line); text-align: end; }
.gb-stats-table :is(th,td):first-child { text-align: start; padding-inline-start: 0; }
.gb-stats-table td, .gb-stats-table thead th { white-space: nowrap; }
.gb-stats-table tbody th { font-weight: 400; min-width: 8ch; }
.gb-stats-table th[scope=col] { position: sticky; top: 0; background: var(--cu-card); color: var(--cu-label); font-weight: 600; }
.gb-usage-session { border-block-start: 1px solid var(--cu-line); margin-block-start: 10px; padding-block-start: 6px; }
.gb-claude-usage .gb-usage-session summary { display: list-item; cursor: pointer; inline-size: fit-content; font: 600 13px/1.6 var(--cu-mono); color: var(--cu-label); }
.gb-stats-error { display: flex; flex-wrap: wrap; gap: 6px; align-items: center; }
.gb-claude-usage .gb-stats-error button { cursor: pointer; background: transparent; color: inherit; border: 0; text-decoration: underline; font: inherit; padding: 2px; }
@media (max-width: 560px) {
  .gb-stats-table[data-stats-models], .gb-stats-table[data-stats-models] tbody { display: block; }
  .gb-stats-table[data-stats-models] thead { position: absolute; inline-size: 1px; block-size: 1px; overflow: hidden; clip-path: inset(50%); }
  .gb-stats-table[data-stats-models] tbody tr { display: grid; grid-template-columns: repeat(2,minmax(0,1fr)); gap: 2px 8px; padding-block: 5px; border-block-end: 1px solid var(--cu-line); }
  .gb-stats-table[data-stats-models] tbody :is(th,td) { display: block; text-align: start; border: 0; padding: 2px 0; }
  .gb-stats-table[data-stats-models] tbody th { grid-column: 1/-1; color: var(--cu-label); font-weight: 600; }
  .gb-stats-table[data-stats-models] td::before { content: attr(data-label); display: block; color: var(--cu-muted); font-family: var(--bt-font,system-ui,sans-serif); }
  .gb-usage-period { max-block-size: min(14rem, 23dvh); }
  .gb-usage-quotas { gap: 9px; }
}
`;var he=_e(Ue(),1),Ut=new Intl.NumberFormat(void 0,{maximumFractionDigits:0}),lp=new Intl.NumberFormat("en-US",{notation:"compact",maximumFractionDigits:1}),yc=new Intl.NumberFormat("en-US",{style:"currency",currency:"USD",maximumFractionDigits:6}),cp=[["messages","Messages"],["sessions","Sessions"],["toolCalls","Tool calls"]],Un=[["inputTokens","Input"],["outputTokens","Output"],["cacheReadTokens","Cache read"],["cacheCreationTokens","Cache write"]],wc={missing:"\u8FD9\u53F0\u673A\u5668\u4E0A\u8FD8\u6CA1\u6709 Claude Code \u7684 Stats \u7F13\u5B58\u3002",unsupported:"\u5F53\u524D\u7248\u672C\u7684 Claude Code \u7EDF\u8BA1\u7F13\u5B58\u683C\u5F0F\u6682\u4E0D\u652F\u6301\u3002",empty:"Claude Code \u7684\u7EDF\u8BA1\u7F13\u5B58\u4E2D\u8FD8\u6CA1\u6709\u6D3B\u52A8\u8BB0\u5F55\u3002",unreadable:"\u6682\u65F6\u65E0\u6CD5\u8BFB\u53D6\u8FD9\u53F0\u673A\u5668\u4E0A\u7684 Claude Code \u7EDF\u8BA1\u3002"};function _o({title:e,rows:t,rowKey:o,rowLabel:a,columns:n}){let r=n.filter(([s])=>t.some(i=>Number.isFinite(i[s])));return!t.length||!r.length?null:(0,he.createElement)("section",{className:"gb-stats-table-section"},(0,he.createElement)("h4",null,e),(0,he.createElement)("div",{className:"gb-stats-table-scroll",role:"region","aria-label":e,tabIndex:0},(0,he.createElement)("table",{className:"gb-stats-table","aria-label":e,"data-stats-models":o==="name"||void 0},(0,he.createElement)("thead",null,(0,he.createElement)("tr",null,(0,he.createElement)("th",{scope:"col"},a),r.map(([s,i])=>(0,he.createElement)("th",{key:s,scope:"col"},i)))),(0,he.createElement)("tbody",null,t.map(s=>(0,he.createElement)("tr",{key:s[o]},(0,he.createElement)("th",{scope:"row"},s[o]),r.map(([i,d])=>(0,he.createElement)("td",{key:i,"data-label":d},Number.isFinite(s[i])?(i==="costUsd"?yc:Ut).format(s[i]):"\u2014"))))))))}function jo(e){let t=Math.floor(e/6e4);if(e<1e3)return e+" ms";if(t<1)return e/1e3+" s";let o=Math.floor(e/1e3)%60;return t<60?t+"m "+o+"s":Math.floor(t/60)+"h "+t%60+"m"}function xc({metrics:e}){let t=e.filter(([,o])=>o!=null);return t.length?(0,he.createElement)("dl",{className:"gb-stats-metrics"},t.map(([o,a])=>(0,he.createElement)("div",{key:o},(0,he.createElement)("dt",null,o),(0,he.createElement)("dd",null,a)))):null}function kc({session:e}){let t=[["API time",Number.isFinite(e.apiDurationMs)?jo(e.apiDurationMs):null],["Session time",Number.isFinite(e.durationMs)?jo(e.durationMs):null],["Lines added",Number.isFinite(e.linesAdded)?"+"+Ut.format(e.linesAdded):null],["Lines removed",Number.isFinite(e.linesRemoved)?"\u2212"+Ut.format(e.linesRemoved):null],["API-equivalent cost",Number.isFinite(e.totalCostUsd)?yc.format(e.totalCostUsd):null]];return(0,he.createElement)("details",{className:"gb-usage-session"},(0,he.createElement)("summary",null,"Session"),(0,he.createElement)(xc,{metrics:t}),(0,he.createElement)(_o,{title:"Model usage \xB7 this session",rows:e.models??[],rowKey:"name",rowLabel:"Model",columns:[...Un,["costUsd","USD"]]}))}function dp({data:e}){let[t,o]=(0,he.useState)(7),a=Date.parse(e.asOf+"T00:00:00Z")-(t-1)*864e5,n=new Date(a).toISOString().slice(0,10),r=e.daily.filter(c=>c.date<=e.asOf&&(t===0||c.date>=n)).sort((c,p)=>p.date.localeCompare(c.date)),i=e.models.length>0&&e.models.every(c=>Un.every(([p])=>Number.isFinite(c[p])))?e.models.reduce((c,p)=>Un.reduce((b,[g])=>b+p[g],c),0):null,d=[["Total tokens \xB7 incl. cache",Number.isSafeInteger(i)?(0,he.createElement)("abbr",{title:Ut.format(i)},lp.format(i)):null],["Total sessions",Number.isFinite(e.totals.sessions)?Ut.format(e.totals.sessions):null],["Total messages",Number.isFinite(e.totals.messages)?Ut.format(e.totals.messages):null],["First session",e.firstSessionDate],["Longest session",[Number.isFinite(e.longest?.durationMs)?jo(e.longest.durationMs):"",Number.isFinite(e.longest?.messages)?Ut.format(e.longest.messages)+" messages":""].filter(Boolean).join(" \xB7 ")||null]];return(0,he.createElement)("div",{className:"gb-stats-content"},(0,he.createElement)("p",{className:"gb-usage-note"},"\u672C\u673A Claude Code \u7F13\u5B58 \xB7 \u7EDF\u8BA1\u622A\u81F3 ",(0,he.createElement)("time",{dateTime:e.asOf},e.asOf)),(0,he.createElement)(xc,{metrics:d}),e.daily.length>0&&(0,he.createElement)("div",{className:"gb-stats-activity"},(0,he.createElement)("div",{role:"group","aria-label":"Daily activity period",className:"gb-usage-periods"},[[7,"Last 7d"],[30,"Last 30d"],[0,"All time"]].map(([c,p])=>(0,he.createElement)("button",{type:"button",key:c,"aria-pressed":c===t,onClick:()=>o(c)},p))),r.length?(0,he.createElement)(_o,{title:"Daily activity",rows:r,rowKey:"date",rowLabel:"Date",columns:cp}):(0,he.createElement)("p",{className:"gb-usage-note"},"\u6240\u9009\u65F6\u6BB5\u6CA1\u6709\u8BB0\u5F55\u3002")),(0,he.createElement)(_o,{title:"Model tokens \xB7 all time",rows:e.models,rowKey:"name",rowLabel:"Model",columns:Un}))}function Sc({loadStats:e}){let t=(0,he.useRef)(e);t.current=e;let[o,a]=(0,he.useState)(null),[n,r]=(0,he.useState)(0);return(0,he.useEffect)(()=>{let s=!0;return a(null),Promise.resolve().then(()=>t.current()).then(i=>{s&&a(i??{available:!1,reason:"unreadable"})},()=>{s&&a({available:!1,reason:"unreadable"})}),()=>{s=!1}},[n]),o?o.available?(0,he.createElement)(dp,{data:o}):(0,he.createElement)("div",{className:"gb-stats-error",role:"status"},(0,he.createElement)("p",{className:"gb-usage-note"},wc[o.reason]??wc.unreadable),(0,he.createElement)("button",{type:"button",onClick:()=>r(s=>s+1)},"\u91CD\u65B0\u8BFB\u53D6")):(0,he.createElement)("p",{className:"gb-usage-note",role:"status"},"\u6B63\u5728\u8BFB\u53D6\u672C\u673A\u6D3B\u52A8\u7EDF\u8BA1\u2026")}function up({label:e,percent:t,reset:o}){return(0,ce.createElement)("div",{className:"gb-usage-quota"},(0,ce.createElement)("div",{className:"gb-usage-limit"},(0,ce.createElement)("strong",null,e),(0,ce.createElement)("span",{className:"gb-usage-value"},`${t}% used`)),(0,ce.createElement)("meter",{min:0,max:100,value:t,"aria-label":e,"aria-valuetext":`${t}% used`,style:{"--cu-used":Math.max(0,Math.min(100,t))+"%"}}),o&&(0,ce.createElement)("div",{className:"gb-usage-reset"},o))}function pp({label:e,items:t,more:o}){return(0,ce.createElement)("table",{className:"gb-usage-table","aria-label":e},(0,ce.createElement)("thead",null,(0,ce.createElement)("tr",null,(0,ce.createElement)("th",{scope:"col"},e),(0,ce.createElement)("th",{scope:"col"},"% of usage"))),(0,ce.createElement)("tbody",null,...t.map((a,n)=>(0,ce.createElement)("tr",{key:n},(0,ce.createElement)("td",null,a.label),(0,ce.createElement)("td",null,`${a.percent}%`))),o&&(0,ce.createElement)("tr",null,(0,ce.createElement)("td",{colSpan:2,className:"gb-usage-more"},o))))}function Nc({id:e,title:t,labels:o,active:a,onSelect:n,className:r}){function s(i,d){let c;if(i.key==="ArrowLeft")c=(d-1+o.length)%o.length;else if(i.key==="ArrowRight")c=(d+1)%o.length;else if(i.key==="Home")c=0;else if(i.key==="End")c=o.length-1;else return;i.preventDefault(),i.stopPropagation(),n(c),i.currentTarget.parentElement.querySelectorAll('[role="tab"]')[c].focus()}return(0,ce.createElement)("div",{className:r,role:"tablist","aria-label":t},o.map((i,d)=>(0,ce.createElement)("button",{type:"button",role:"tab",key:i,id:e+"-tab-"+d,"aria-selected":d===a,"aria-controls":e+"-panel-"+d,tabIndex:d===a?0:-1,onClick:()=>n(d),onKeyDown:c=>s(c,d)},i)))}function bp({periods:e,notes:t}){let o=(0,ce.useId)(),[a,n]=(0,ce.useState)(0),r=Math.min(a,e.length-1),s=e[r];return(0,ce.createElement)("section",{className:"gb-usage-breakdown","aria-labelledby":o+"-heading"},(0,ce.createElement)("h4",{id:o+"-heading"},"What's contributing to your usage?"),t.map((i,d)=>(0,ce.createElement)("p",{className:"gb-usage-note",key:d},i)),(0,ce.createElement)(Nc,{id:o,title:"Usage period",labels:e.map(i=>i.label),active:r,onSelect:n,className:"gb-usage-periods"}),e.map((i,d)=>(0,ce.createElement)("div",{role:"tabpanel",key:i.label,id:o+"-panel-"+d,"aria-labelledby":o+"-tab-"+d,className:"gb-usage-period",hidden:d!==r,tabIndex:0},d===r&&[s.totals&&(0,ce.createElement)("p",{className:"gb-usage-totals",key:"totals"},s.totals),s.recommendations.length>0&&(0,ce.createElement)("ul",{className:"gb-usage-advice",key:"advice"},s.recommendations.map((c,p)=>(0,ce.createElement)("li",{key:p},(0,ce.createElement)("span",{className:"gb-usage-share"},`${c.percent}%`),(0,ce.createElement)("span",null,c.label,c.detail&&(0,ce.createElement)("span",{className:"gb-usage-detail"}," \xB7 ",c.detail))))),...s.tables.map((c,p)=>(0,ce.createElement)(pp,{key:"table-"+p,...c}))])))}function gp({usage:e,sessionUsage:t}){return(0,ce.createElement)("div",null,e.headline&&(0,ce.createElement)("p",{className:"gb-usage-note"},e.headline),e.quota.length>0&&(0,ce.createElement)("div",{className:"gb-usage-quotas"},e.quota.map((o,a)=>(0,ce.createElement)(up,{...o,key:a}))),e.periods.length>0?(0,ce.createElement)(bp,{periods:e.periods,notes:e.notes}):e.notes.map((o,a)=>(0,ce.createElement)("p",{className:"gb-usage-note",key:a},o)),t&&(0,ce.createElement)(kc,{session:t}),(0,ce.createElement)("details",{className:"gb-usage-source"},(0,ce.createElement)("summary",null,"\u67E5\u770B CLI \u539F\u6587"),(0,ce.createElement)("pre",null,e.raw)))}function Cc({usage:e,loadStats:t,initialTab:o="usage",sessionUsage:a,rawOutput:n,elementRef:r}){let s=(0,ce.useId)(),[i,d]=(0,ce.useState)(o),c=[...e||n?["Usage"]:[],...t?["Stats"]:[]],p=Math.max(0,c.findIndex(b=>b.toLowerCase()===i));return c.length?(0,ce.createElement)("section",{ref:r,className:"gb-claude-usage","aria-label":"Claude Code "+c[p],"data-native-command":o==="stats"?"claude-stats":"claude-usage"},(0,ce.createElement)("style",null,vc),c.length>1?(0,ce.createElement)(Nc,{id:s,title:"Claude Code reports",labels:c,active:p,onSelect:b=>d(c[b].toLowerCase()),className:"gb-usage-nav"}):(0,ce.createElement)("header",{className:"gb-usage-heading"},(0,ce.createElement)("h3",null,c[0])),c.map((b,g)=>(0,ce.createElement)("div",{hidden:g!==p,key:b,...c.length>1?{role:"tabpanel",id:s+"-panel-"+g,"aria-labelledby":s+"-tab-"+g}:{}},p===g&&(b==="Stats"?(0,ce.createElement)(Sc,{loadStats:t}):e?(0,ce.createElement)(gp,{usage:e,sessionUsage:a}):(0,ce.createElement)("pre",{className:"gb-usage-verbatim"},n))))):null}var mp={code:{copyLabel:"\u590D\u5236",copiedLabel:"\u5DF2\u590D\u5236"},footnotes:"\u811A\u6CE8"},fp=`
.gb-cli-report{box-sizing:border-box;width:100%;min-width:0;padding:14px 16px;border:.5px solid var(--bt-line-2,#85859055);border-radius:12px;background:var(--bt-tag-bg,transparent);color:inherit;overflow-wrap:anywhere}
.gb-cli-report header{font:600 13px/1.5 ui-monospace,monospace;margin-bottom:8px}
.gb-cli-report pre{white-space:pre-wrap;font:13px/1.55 ui-monospace,monospace;overflow-wrap:anywhere;max-width:100%;margin:0}
.gb-cli-report [data-markdown-variant]{max-width:100%;overflow:auto}
.gb-cli-report table{font-variant-numeric:tabular-nums}
.gb-cli-report details{font-size:12px;margin-top:12px}
.gb-cli-report summary{cursor:pointer}
`;function hp(e,t,o,a,n){let r=(0,ot.useRef)(t);r.current=t;let[s,i]=(0,ot.useState)(null),d=a&&e===void 0&&!!t&&!!o;return(0,ot.useEffect)(()=>{if(!d)return;let c=!0,p=()=>r.current().then(g=>{c&&i({key:o,value:g})}).catch(()=>{}),b;return n.current&&globalThis.IntersectionObserver?(b=new IntersectionObserver(g=>{!c||!g.some(h=>h.isIntersecting)||(b.disconnect(),p())}),b.observe(n.current)):p(),()=>{c=!1,b?.disconnect()}},[o,d,n]),e===void 0&&s&&s.key===o?s.value:e}function Tc({agent:e,command:t,text:o,loadStats:a,sessionUsage:n,loadSession:r,receiptKey:s}){let i=(0,ot.useRef)(null),d=Do(t),c=(0,ot.useMemo)(()=>["usage","stats","cost"].includes(d)&&hc(o),[d,o]),p=hp(n,r,s,!!c,i);if(!$n(e,t))return null;if(c||d==="stats"&&a)return(0,ot.createElement)(Cc,{usage:c,loadStats:a,sessionUsage:p,rawOutput:o,elementRef:i,initialTab:d==="stats"?"stats":"usage"});let b=d==="context"&&/^#{1,3}\s/mu.test(o);return(0,ot.createElement)("section",{className:"gb-cli-report","data-native-command":"claude-"+d,"aria-label":"Claude Code /"+d},(0,ot.createElement)("style",null,fp),(0,ot.createElement)("header",null,"Claude Code /"+d),b?(0,ot.createElement)(ha,{text:o,labels:mp,variant:"compact"}):(0,ot.createElement)("pre",null,o),b&&(0,ot.createElement)("details",null,(0,ot.createElement)("summary",null,"\u67E5\u770B\u539F\u59CB\u8F93\u51FA"),(0,ot.createElement)("pre",null,o)))}var Qe=_e(Ue(),1);function Ec({initial:e,submit:t,close:o}){let[a,n]=(0,Qe.useState)(e?.name??""),[r,s]=(0,Qe.useState)(e?.command??""),[i,d]=(0,Qe.useState)((e?.args??[]).join(" ")),[c,p]=(0,Qe.useState)(""),b=()=>{let g={name:a,command:r,args:i.split(/\s+/).filter(Boolean)};t(g).then(()=>o()).catch(h=>p(h?.message??String(h)))};return(0,Qe.createElement)("div",{className:"bt-set-form"},(0,Qe.createElement)("label",{className:"bt-set-field"},(0,Qe.createElement)("span",null,N("Name")),(0,Qe.createElement)("input",{className:"bt-input",value:a,autoFocus:!0,onChange:g=>n(g.target.value)})),(0,Qe.createElement)("div",{className:"bt-set-form-row"},(0,Qe.createElement)("label",{className:"bt-set-field"},(0,Qe.createElement)("span",null,N("Command")),(0,Qe.createElement)("input",{className:"bt-input bt-la-code-input",value:r,placeholder:"my-agent",spellCheck:!1,onChange:g=>s(g.target.value)})),(0,Qe.createElement)("label",{className:"bt-set-field"},(0,Qe.createElement)("span",null,N("Arguments")),(0,Qe.createElement)("input",{className:"bt-input bt-la-code-input",value:i,placeholder:"acp",spellCheck:!1,onChange:g=>d(g.target.value)}))),c?(0,Qe.createElement)("div",{className:"bt-error",role:"alert"},c):null,(0,Qe.createElement)("div",{className:"bt-set-actions bt-set-form-foot"},(0,Qe.createElement)("button",{type:"button",className:"bt-soft bt-soft-sm",onClick:o},N("Cancel")),(0,Qe.createElement)("button",{type:"button",className:"bt-send bt-soft-sm",onClick:b},N("Save"))))}var F=_e(Ue(),1);var vp={runtime:"Preparing Lima\u2026",vm:"Starting Ubuntu\u2026",keyring:"Preparing the Antigravity keyring\u2026",cli:"Installing the provider CLI\u2026",checking:"Verifying the sandbox and shared folder\u2026",registering:"Saving the sandbox account\u2026"},qn={pending:"Provisioning sandbox",starting:"Starting sandbox",running:"Sandbox running",stopping:"Stopping sandbox",stopped:"Sandbox stopped",deleting:"Deleting sandbox",failed:"Sandbox operation failed",missing:"Sandbox VM missing",unknown:"Sandbox state unavailable",external:"Externally managed"},wp={start:"Start sandbox",stop:"Stop sandbox",retry:"Retry creation",delete:"Delete sandbox"},Ac=new Set(["pending","starting","stopping","deleting"]),Wn={unsupported:"Automatic sandbox creation is available on macOS 14 or later and on x86-64 or ARM64 Linux hosts.","linux-root":"Run the Godbot host as a regular Linux user to create sandboxes.","linux-tools":"Install QEMU, its EFI firmware, OpenSSH, curl, and tar on the Linux host.","linux-kvm":"Give the Linux user running Godbot access to /dev/kvm, then restart the host.","mac-vz":"This Mac host must support hardware virtualization to use Lima.","lima-home":"The host could not resolve the home folder used for sandbox instances.","lima-missing":"No trusted Lima runtime was found for sandbox inspection.","lima-lifecycle-unavailable":"Eligible registered Lima sandboxes can be stopped. Compatible stopped instances can also start on Apple Silicon. Automatic creation is unavailable.","lima-registration":"Godbot could not verify this sandbox registration against its management directory.","lima-backend":"The sandbox virtualization backend or registered filesystem does not match this host.","lima-status":"Godbot could not read the current sandbox state from Lima."};function yp(e){let[t,o]=(0,F.useState)(null),[a,n]=(0,F.useState)(""),[r,s]=(0,F.useState)(""),[i,d]=(0,F.useState)(!1),[c,p]=(0,F.useState)(0),b=(0,F.useRef)(!1);(0,F.useEffect)(()=>{if(i)return;let u=!0,S=!1,m,w=async()=>{if(clearTimeout(m),!u||S||b.current||document.hidden)return;S=!0;let v=5e3;try{let x=await e.dispatch({action:"sandbox-setup"});if(!u||b.current)return;o(x),n(""),x.sandboxes.some(E=>Ac.has(E.status.state))&&(v=1200)}catch(x){u&&!b.current&&n(x.message)}finally{S=!1,u&&!document.hidden&&(m=setTimeout(w,v))}};return document.addEventListener("visibilitychange",w),w(),()=>{u=!1,clearTimeout(m),document.removeEventListener("visibilitychange",w)}},[e,c,i]);let g=t?.accounts.map(u=>u.id).join(",");(0,F.useEffect)(()=>{g!==void 0&&window.dispatchEvent(new Event(Ln))},[g]);async function h(u,S){if(!b.current){b.current=!0,d(!0),s("");try{let m=await e.dispatch({action:u,...S});return u==="sandbox-settings-set"&&o(w=>({...w,...m})),m}catch(m){s(m.message)}finally{b.current=!1,d(!1),p(m=>m+1)}}}return{view:t,saving:i,problem:r||a,change:h,refresh:()=>p(u=>u+1),clearError:()=>s("")}}var It=(e,t,o={})=>(0,F.createElement)("button",{type:"button",className:"bt-soft bt-soft-sm",onClick:t,...o},N(e)),Ic=e=>(0,F.createElement)("button",{type:"button",className:"gb-pr-back",onClick:e},(0,F.createElement)(pa),N("Back to sandboxes")),xp=e=>N(qn[e.state]??qn.unknown),Rc=e=>(0,F.createElement)("span",{className:"gb-sandbox-status","data-state":e.state},xp(e)),zo=(e,t)=>e.kinds.map(o=>t[o]?.name??o).join(" \xB7 ");function kp({rows:e,byKind:t,inspect:o}){let[a,n]=(0,F.useState)(""),[r,s]=(0,F.useState)(""),i=a.trim().toLowerCase(),d=e.filter(c=>(!r||c.status.state===r)&&(!i||[c.name,c.id,zo(c,t),...c.workspaces.map(p=>p.hostPath)].some(p=>p.toLowerCase().includes(i))));return(0,F.createElement)("section",{className:"gb-pr-section","aria-label":N("Sandbox instances")},e.length?(0,F.createElement)("div",{className:"gb-pr-toolbar"},(0,F.createElement)("input",{type:"search",className:"bt-input",placeholder:N("Search sandboxes"),"aria-label":N("Search sandboxes"),value:a,onChange:c=>n(c.target.value)}),(0,F.createElement)("select",{className:"bt-input",value:r,"aria-label":N("Filter by state"),onChange:c=>s(c.target.value)},(0,F.createElement)("option",{value:""},N("All sandbox states")),Object.entries(qn).map(([c,p])=>(0,F.createElement)("option",{key:c,value:c},N(p))))):null,d.length?(0,F.createElement)("ul",{className:"bt-set-card gb-pr-list"},d.map(c=>(0,F.createElement)("li",{key:c.id,"data-sandbox-id":c.id},(0,F.createElement)("button",{type:"button",className:"gb-pr-row gb-sandbox-row",onClick:()=>o(c.id)},(0,F.createElement)("span",{className:"gb-pr-copy"},(0,F.createElement)("strong",null,c.name),(0,F.createElement)("small",null,zo(c,t)),c.workspaces[0]?(0,F.createElement)("small",{className:"gb-pr-subtitle",title:c.workspaces[0].hostPath},c.workspaces[0].hostPath):null),Rc(c.status))))):(0,F.createElement)("p",{className:"bt-set-card gb-pr-box gb-pr-muted"},N(e.length?"No matching sandboxes.":"No sandboxes registered yet.")))}function Sp({initialKind:e,byKind:t,actions:o,run:a,locked:n,create:r}){let[s,i]=(0,F.useState)(e||""),[d,c]=(0,F.useState)(""),[p,b]=(0,F.useState)(""),g=(0,F.useRef)();return(0,F.createElement)("form",{className:"bt-set-card gb-pr-box gb-sandbox-create",onSubmit:u=>{u.preventDefault();let S=JSON.stringify([s,d,p]);g.current?.key!==S&&(g.current={key:S,id:crypto.randomUUID()}),r({kind:s,folder:d,name:p,requestId:g.current.id})}},(0,F.createElement)("h3",null,N("Create a sandbox")),(0,F.createElement)("label",{className:"gb-pr-copy"},N("Sandbox name"),(0,F.createElement)("input",{className:"bt-input",value:p,maxLength:100,placeholder:N("Optional sandbox name"),disabled:n,onChange:u=>b(u.target.value)})),(0,F.createElement)("label",{className:"gb-pr-copy"},N("Provider"),(0,F.createElement)("select",{className:"bt-input",name:"sandboxProvider",value:s,disabled:n,onChange:u=>i(u.target.value)},(0,F.createElement)("option",{value:"",disabled:!0},N("Choose a sandbox provider")),Object.entries(t).map(([u,S])=>(0,F.createElement)("option",{key:u,value:u},S.name)))),(0,F.createElement)("div",{className:"gb-pr-copy"},N("Shared project folder"),(0,F.createElement)(Cs,{value:d,actions:o,run:a,onPick:c,wide:!0,disabled:n,fallbackLabel:N("New sandbox workspace")}),d?(0,F.createElement)("small",null,N("The sandbox can read and write the selected folder.")):null),(0,F.createElement)("p",{className:"gb-pr-muted"},N("The first setup downloads Lima, Ubuntu, and the selected CLI. This can take several minutes.")),(0,F.createElement)("div",{className:"gb-pr-actions"},(0,F.createElement)("button",{type:"submit",className:"bt-send bt-soft-sm",disabled:n||!s},N("Create automatically"))))}function Np({row:e,byKind:t,enabled:o,locked:a,openProvider:n,manage:r}){let{status:s}=e,i=s.message||(s.reason==="interrupted"?N("The host stopped during this operation."):Wn[s.reason]?N(Wn[s.reason]):Ac.has(s.state)&&s.phase?N(vp[s.phase]??qn[s.state]):null),d=[["Sandbox ID",e.id],["Provider",zo(e,t)],...e.createdAt?[["Sandbox created at",new Date(e.createdAt).toLocaleString()]]:[],...s.updatedAt?[["Last sandbox operation",new Date(s.updatedAt).toLocaleString()]]:[],...e.bindings?[["Bound Bots",String(e.bindings)]]:[]];return(0,F.createElement)("section",{className:"bt-set-card gb-pr-box","data-sandbox-id":e.id},(0,F.createElement)("div",{className:"gb-pr-heading"},(0,F.createElement)("h3",null,e.name),Rc(s)),i?(0,F.createElement)("p",{className:s.state==="failed"?"bt-danger":"gb-pr-muted",role:s.state==="failed"?"alert":"status"},i):null,(0,F.createElement)("dl",{className:"gb-sandbox-fields"},d.map(([c,p])=>(0,F.createElement)(F.Fragment,{key:c},(0,F.createElement)("dt",null,N(c)),(0,F.createElement)("dd",null,p)))),e.workspaces.map(c=>(0,F.createElement)("div",{key:c.hostPath,className:"gb-pr-copy"},(0,F.createElement)("small",null,N("Shared project folder")," \xB7 ",N(c.readOnly?"Read-only folder":"Read and write")),(0,F.createElement)("code",{className:"gb-pr-path"},c.hostPath))),e.active?(0,F.createElement)("p",{className:"gb-pr-muted"},N("This sandbox is in use.")):null,e.stoppedByUser?(0,F.createElement)("p",{className:"gb-pr-muted"},N("Start this sandbox to use its accounts again.")):null,e.attachmentPending?(0,F.createElement)("p",{className:"gb-pr-muted"},N("Add this sandbox in the provider account list.")):null,e.managed?null:(0,F.createElement)("p",{className:"gb-pr-muted"},N("Use the original runtime to manage this registered sandbox.")),(0,F.createElement)("div",{className:"gb-pr-actions"},e.actions.map(c=>It(wp[c],()=>r(c),{key:c,disabled:a,...c==="delete"?{className:"bt-soft bt-soft-sm bt-danger"}:{}})),o&&e.registered?e.kinds.map(c=>t[c]&&It(e.kinds.length===1?"Open provider accounts":t[c].name,()=>n(t[c].route),{key:c})):null))}function Lc({client:e,builtins:t,actions:o,initialRoute:a,initialInstance:n,readOnly:r,run:s}){let i=Object.fromEntries(t.filter(te=>Object.hasOwn(Cn,te.route)).map(te=>[Cn[te.route],te])),d=Cn[a],[c,p]=(0,F.useState)(n?"detail":d&&!r?"create":"list"),b=n??"",[g,h]=(0,F.useState)(!1),{view:u,saving:S,problem:m,change:w,refresh:v,clearError:x}=yp(e),E=u?.sandboxes.find(te=>te.id===b),I=r||S,M=(te,Z="")=>{if(te==="detail")return o.openSettings("sandboxes",{instance:Z});if(c==="detail")return o.openSettings("sandboxes");x(),p(te)},R=te=>o.openSettings("local-agents",te),z=N("Enable sandbox accounts"),H=async te=>{let Z=await w("sandbox-create",te);Z&&M("detail",Z.id)},V=async te=>{if(te==="delete"&&!g){h(!0);return}let Z=await w("sandbox-manage",{id:b,operation:te,confirmed:g});te==="delete"&&Z&&(h(!1),M("list"))};return(0,F.createElement)("div",{className:"gb-providers","data-godbot-sandbox-setup":!0},(0,F.createElement)("style",null,On),m?(0,F.createElement)("div",{className:"bt-error",role:"alert"},m):null,u?(0,F.createElement)(F.Fragment,null,(0,F.createElement)("div",{className:"bt-set-card gb-pr-toggle"},(0,F.createElement)("span",{className:"gb-pr-copy"},(0,F.createElement)("strong",null,z),(0,F.createElement)("small",null,N("Run each isolated account in its own environment."))),(0,F.createElement)(Rn,{on:u.enabled,label:z,disabled:I||u.creating,onChange:te=>w("sandbox-settings-set",{enabled:te})})),u.registryIssue?(0,F.createElement)("p",{className:"bt-error",role:"alert"},N("Check the sandbox account registry on the host.")):null,u.issue&&u.enabled?(0,F.createElement)("div",{className:"bt-set-card gb-pr-box gb-pr-muted"},(0,F.createElement)("p",null,N(Wn[u.issue]??Wn.unsupported)),u.issue==="linux-tools"?(0,F.createElement)("a",{href:"https://lima-vm.io/docs/config/vmtype/qemu/",target:"_blank",rel:"noreferrer"},N("Linux QEMU setup")):null,It("Refresh",v)):null,c==="create"&&u.enabled&&u.available?(0,F.createElement)(F.Fragment,null,Ic(()=>M("list")),(0,F.createElement)(Sp,{initialKind:d,byKind:i,actions:o,run:s,locked:I||u.creating||u.registryIssue,create:H})):c==="detail"?(0,F.createElement)(F.Fragment,null,Ic(()=>M("list")),E?(0,F.createElement)(Np,{row:E,byKind:i,enabled:u.enabled,locked:I,openProvider:R,manage:V}):(0,F.createElement)("p",{className:"gb-pr-muted",role:"status"},N("This sandbox is unavailable."))):(0,F.createElement)(F.Fragment,null,(0,F.createElement)("div",{className:"gb-pr-heading"},(0,F.createElement)("h3",null,N("Sandbox instances")),(0,F.createElement)("div",{className:"gb-pr-actions"},It("Refresh",v,{disabled:S}),u.enabled&&u.available&&!r?It("Create a sandbox",()=>M("create"),{className:"bt-send bt-soft-sm",disabled:u.creating||u.registryIssue||S}):null)),(0,F.createElement)(kp,{rows:u.sandboxes,byKind:i,inspect:te=>M("detail",te)}))):(0,F.createElement)(F.Fragment,null,(0,F.createElement)("p",{className:"gb-pr-muted",role:"status"},N("Loading sandboxes\u2026")),m?It("Refresh",v):null),a?(0,F.createElement)("div",{className:"gb-pr-actions"},It("Back to provider accounts",()=>R(a))):null,g&&E?(0,F.createElement)(Wt,{title:N("Delete sandbox"),closeLabel:N("Close"),close:()=>h(!1)},(0,F.createElement)("div",{className:"gb-pr-box"},(0,F.createElement)("p",null,E.name),(0,F.createElement)("p",null,N("Deleting removes the virtual machine and its sign-in data. Shared project files are kept.")),m?(0,F.createElement)("p",{role:"alert",className:"bt-danger"},m):null,(0,F.createElement)("div",{className:"gb-pr-actions"},It("Cancel",()=>h(!1)),It("Delete sandbox",()=>{V("delete")},{disabled:I,className:"bt-soft bt-soft-sm bt-danger"})))):null)}var A=_e(Ue(),1);var Oc=e=>e?.message||String(e);function ct({children:e,...t}){return(0,A.createElement)("button",{type:"button",className:"bt-soft bt-soft-sm",...t},e)}function Bc({value:e,opened:t}){let[o,a]=(0,A.useState)(!1),[n,r]=(0,A.useState)("");return(0,A.createElement)("div",{className:"gb-pr-commands"},(0,A.createElement)("span",{className:"gb-pr-hint",role:"status"},t?"\u5DF2\u6253\u5F00\u5BBF\u4E3B\u7EC8\u7AEF\uFF0C\u8BF7\u5B8C\u6210\u767B\u5F55\u540E\u6838\u9A8C\u8EAB\u4EFD\u3002":"\u5728\u8FD0\u884C Godbot Host \u7684\u4EA4\u4E92\u7EC8\u7AEF\u767B\u5F55"),(0,A.createElement)("code",{"data-account-login-command":!0},e),(0,A.createElement)("div",{className:"gb-pr-actions"},(0,A.createElement)(ct,{onClick:async()=>{try{await navigator.clipboard.writeText(e),a(!0),r("")}catch{r("\u8BF7\u9009\u4E2D\u4E0A\u65B9\u547D\u4EE4\u5E76\u590D\u5236\u3002")}}},o?"\u5DF2\u590D\u5236":"\u590D\u5236\u547D\u4EE4"),n&&(0,A.createElement)("small",{role:"status"},n)))}function Cp({account:e,provider:t,kind:o,change:a,busy:n,readOnly:r,usageProps:s,SignIn:i,route:d,name:c,refresh:p}){let[b,g]=(0,A.useState)(!1),[h,u]=(0,A.useState)(""),[S,m]=(0,A.useState)(null),[w,v]=(0,A.useState)(!1),[x,E]=(0,A.useState)(!1),I=e.local&&typeof i=="function"&&!!d,M=t.defaultAvailable!==!1&&e.id===t.defaultAccountId,R=e.identity??{},z=e.available!==!1,H=R.checkedAt&&new Date(R.checkedAt),V=e.local?"\u672C\u673A":e.slotName,te=Da[R.status]??"\u5C1A\u672A\u6838\u9A8C",Z=(ie,we)=>a("provider-account-"+ie,{kind:o,accountId:e.id,...we}),ae=(ie,we,ne,fe)=>(0,A.createElement)(ct,{"data-account-action":ie,disabled:n||r||fe,onClick:ne},we);return(0,A.createElement)("article",{className:"gb-pr-account","data-account-id":e.id??"local","data-account-default":String(M)},(0,A.createElement)("div",{className:"gb-pr-account-head"},(0,A.createElement)("div",{className:"gb-pr-copy"},(0,A.createElement)("strong",null,e.name||V),(0,A.createElement)("small",{"data-account-identity":!0},[te,R.email&&R.email!==e.name&&R.email,e.local&&!z&&"\u672C\u673A\u672A\u68C0\u6D4B\u5230 CLI"].filter(Boolean).join(" \xB7 "))),M?(0,A.createElement)("span",{className:"gb-pr-default"},"\u9ED8\u8BA4\u8D26\u53F7"):ae("default","\u8BBE\u4E3A\u9ED8\u8BA4",()=>Z("default"),!z)),(0,A.createElement)("div",{className:"gb-pr-actions"},ae("check","\u6838\u9A8C\u8EAB\u4EFD",()=>Z("check"),!z),R.status!=="signed-in"&&ae("login","\u767B\u5F55",async()=>{if(I){m(null),E(!0);return}let ie=await Z("login",{open:!0});ie&&m(ie)},!z)),(0,A.createElement)("details",{className:"gb-pr-more"},(0,A.createElement)("summary",{"data-account-action":"more"},"\u66F4\u591A\u64CD\u4F5C"),(0,A.createElement)("div",{className:"gb-pr-extra"},!e.local&&(0,A.createElement)("small",{className:"gb-pr-muted"},["\u9694\u79BB\u73AF\u5883",V,e.id].filter(Boolean).join(" \xB7 ")),H&&!Number.isNaN(H.getTime())&&(0,A.createElement)("small",{className:"gb-pr-muted"},"\u4E0A\u6B21\u6838\u9A8C \xB7 "+H.toLocaleString()),(0,A.createElement)("div",{className:"gb-pr-actions"},ae("login-command","\u67E5\u770B\u767B\u5F55\u547D\u4EE4",async()=>{let ie=await Z("login");ie&&m(ie)},!z),R.status==="signed-in"&&ae("login","\u91CD\u65B0\u767B\u5F55",async()=>{if(I){m(null),E(!0);return}let ie=await Z("login",{open:!0});ie&&m(ie)},!z),!b&&ae("edit","\u7F16\u8F91\u540D\u79F0",()=>{u(e.customName??""),g(!0)}),!e.local&&!w&&ae("remove","\u79FB\u51FA\u8D26\u53F7\u5217\u8868",()=>v(!0))),w&&(0,A.createElement)("div",{className:"gb-pr-extra"},(0,A.createElement)("small",{className:"gb-pr-muted"},"\u4ECE\u6B64\u63D0\u4F9B\u5546\u7684\u8D26\u53F7\u5217\u8868\u79FB\u51FA\u3002\u6C99\u7BB1\u767B\u5F55\u548C\u5DF2\u6709 Bot \u4F1A\u8BDD\u4F1A\u4FDD\u7559\u3002"),(0,A.createElement)("div",{className:"gb-pr-actions"},ae("remove-confirm","\u786E\u8BA4\u79FB\u51FA",()=>Z("remove")),(0,A.createElement)(ct,{disabled:n,onClick:()=>v(!1)},"\u53D6\u6D88"))),b&&(0,A.createElement)("form",{className:"gb-pr-edit",onSubmit:async ie=>{ie.preventDefault(),await Z("save",{name:h.trim()})&&g(!1)}},(0,A.createElement)("label",null,"\u8D26\u53F7\u540D\u79F0",(0,A.createElement)("input",{className:"bt-input",autoFocus:!0,name:"accountAlias",value:h,maxLength:120,placeholder:e.slotName||e.name,disabled:n,onChange:ie=>u(ie.target.value)})),(0,A.createElement)("button",{type:"submit",className:"bt-send bt-soft-sm","data-account-action":"save",disabled:n||r},"\u4FDD\u5B58"),(0,A.createElement)(ct,{onClick:()=>g(!1),disabled:n},"\u53D6\u6D88")),e.workspaces?.length>0&&(0,A.createElement)("div",{className:"gb-pr-paths"},(0,A.createElement)("strong",null,"\u5DF2\u6388\u6743\u76EE\u5F55"),e.workspaces.map(ie=>(0,A.createElement)("div",{key:ie.hostPath},(0,A.createElement)("code",null,ie.hostPath),(0,A.createElement)("small",{className:"gb-pr-muted"},ie.readOnly?" \xB7 \u53EA\u8BFB":" \xB7 \u8BFB\u5199"),(0,A.createElement)("div",null,(0,A.createElement)("code",{className:"gb-pr-muted"},ie.guestPath))))))),(0,A.createElement)(wo,{...s,accountId:e.id,disabled:!z||n,readOnly:r,identityKey:[R.status,R.email,R.checkedAt].join("|")}),S?.command&&(0,A.createElement)(Bc,{key:S.command,value:S.command,opened:S.opened}),x&&I&&(0,A.createElement)(i,{route:d,name:c,onDone:()=>{Z("check").then(()=>p?.())},onClose:()=>E(!1)}))}function Tp({row:e,change:t,busy:o,readOnly:a,enabled:n,usageProps:r,SignIn:s,refresh:i,openSandboxSettings:d}){let[c,p]=(0,A.useState)(!1),[b,g]=(0,A.useState)(""),[h,u]=(0,A.useState)(""),S=e.accounts.accounts,m=S.filter(I=>!I.removed&&(I.local||I.inUse||I.managed||I.identity?.status==="signed-in")),w=S.filter(I=>!m.includes(I)),v=w.find(I=>I.id===b)??w[0],x=w.filter(I=>!I.removed),E=I=>(0,A.createElement)(Cp,{key:I.id===null?"host":"slot-"+I.id,account:I,provider:e.accounts,kind:e.kind,change:t,busy:o,readOnly:a,usageProps:r,SignIn:s,route:e.route,name:e.name,refresh:i});return(0,A.createElement)("section",{className:"gb-pr-section"},(0,A.createElement)("div",{className:"gb-pr-heading"},(0,A.createElement)("h4",null,"\u8FD0\u884C\u8D26\u53F7"),!a&&(0,A.createElement)(ct,{"data-agent-action":"add-account",disabled:o||c,onClick:()=>{g(w[0]?.id??""),u(""),p(!0)}},"\u6DFB\u52A0\u8D26\u53F7")),c&&(0,A.createElement)("div",{className:"bt-set-card gb-pr-box"},v?(0,A.createElement)("form",{className:"gb-pr-edit",onSubmit:async I=>{I.preventDefault(),await t("provider-account-save",{kind:e.kind,accountId:v.id,name:h.trim()})&&p(!1)}},(0,A.createElement)("label",null,"\u9694\u79BB\u73AF\u5883",(0,A.createElement)("select",{className:"bt-input",name:"accountSlot",value:v.id,onChange:I=>g(I.target.value)},w.map(I=>(0,A.createElement)("option",{key:I.id,value:I.id},I.slotName)))),(0,A.createElement)("label",null,"\u8D26\u53F7\u540D\u79F0",(0,A.createElement)("input",{className:"bt-input",name:"accountAlias",value:h,onChange:I=>u(I.target.value),maxLength:120,placeholder:"\u53EF\u9009"})),(0,A.createElement)("button",{type:"submit",className:"bt-send bt-soft-sm","data-account-action":"save",disabled:o},"\u4FDD\u5B58"),(0,A.createElement)(ct,{onClick:()=>p(!1),disabled:o},"\u53D6\u6D88")):(0,A.createElement)(A.Fragment,null,(0,A.createElement)("small",{className:"gb-pr-muted",role:"status"},n?N("There is no sandbox available for {provider}. Create one in Sandbox settings.",{provider:e.name}):N("Enable sandbox accounts and create an environment in Sandbox settings.")),(0,A.createElement)("div",{className:"gb-pr-actions"},d&&(0,A.createElement)(ct,{"data-agent-action":"sandbox-settings",onClick:()=>d(e.route)},N("Open Sandbox settings")),(0,A.createElement)(ct,{onClick:()=>p(!1)},"\u5173\u95ED")))),e.accounts.defaultAvailable===!1&&(0,A.createElement)("p",{className:"gb-pr-hint",role:"status"},"\u5F53\u524D\u9ED8\u8BA4\u8D26\u53F7\u5DF2\u4E0D\u53EF\u7528\uFF0C\u8BF7\u91CD\u65B0\u9009\u62E9\u9ED8\u8BA4\u8D26\u53F7\u3002"),(0,A.createElement)("div",{className:"bt-set-card"},m.map(E)),x.length>0&&(0,A.createElement)("details",{className:"gb-pr-missing"},(0,A.createElement)("summary",{"data-agent-action":"show-environments"},"\u53EF\u7528\u9694\u79BB\u73AF\u5883\uFF08"+x.length+"\uFF09"),(0,A.createElement)("div",{className:"bt-set-card"},x.map(E))))}function Ep({row:e,AgentLogo:t,AgentForm:o,back:a,section:n,change:r,customAction:s,busy:i,readOnly:d,refresh:c,enabled:p,client:b,consumption:g,period:h,setPeriod:u,usageError:S,SignIn:m,openSandboxSettings:w}){let[v,x]=(0,A.useState)(""),[E,I]=(0,A.useState)(!1),M=typeof m=="function"&&e.signInMethods?.length>0,[R,z]=(0,A.useState)(!1),[H,V]=(0,A.useState)(!1),te=(0,A.useRef)(null);(0,A.useEffect)(()=>{te.current?.focus()},[]);let Z=n==="usage"?"\u5168\u90E8\u7528\u91CF":"\u63D0\u4F9B\u5546\u5217\u8868";return(0,A.createElement)("section",{className:"gb-pr-detail","data-provider-detail":e.route,"aria-label":e.name},(0,A.createElement)("button",{type:"button",className:"gb-pr-back",onClick:a,"aria-label":"\u8FD4\u56DE"+Z},(0,A.createElement)(to,{name:"back",size:15}),Z),(0,A.createElement)("div",{className:"gb-pr-title"},(0,A.createElement)(t,{route:e.route,name:e.name,size:36}),(0,A.createElement)("h3",{ref:te,tabIndex:-1},e.name)),(0,A.createElement)(yo,{provider:g,period:h,setPeriod:u,usageError:S}),!e.archived&&(0,A.createElement)("section",{className:"gb-pr-section"},(0,A.createElement)("h4",null,e.custom?"\u81EA\u5B9A\u4E49 ACP":"\u672C\u673A CLI"),(0,A.createElement)("div",{className:"bt-set-card gb-pr-box"},e.custom?(0,A.createElement)(A.Fragment,null,(0,A.createElement)("code",{className:"gb-pr-path"},[e.command,...e.args??[]].join(" ")),R?(0,A.createElement)(o,{initial:e,close:()=>z(!1),submit:ae=>s("local-agent-update",{id:e.id,...ae})}):(0,A.createElement)("div",{className:"gb-pr-actions"},(0,A.createElement)(ct,{"data-agent-action":"edit-custom",disabled:i||d,onClick:()=>z(!0)},"\u7F16\u8F91"),(0,A.createElement)(ct,{"data-agent-action":"remove-custom",disabled:i||d,onClick:async()=>{if(!H)return V(!0);await r("remove-custom",{id:e.id})&&a()}},H?"\u786E\u8BA4\u79FB\u9664":"\u79FB\u9664"),H&&(0,A.createElement)(ct,{onClick:()=>V(!1)},"\u53D6\u6D88"))):(0,A.createElement)(A.Fragment,null,(0,A.createElement)("div",{className:"gb-pr-inline"},(0,A.createElement)("strong",null,e.installed?"\u5DF2\u68C0\u6D4B\u5230":"\u672A\u68C0\u6D4B\u5230"),e.version&&(0,A.createElement)("span",{className:"gb-pr-muted"},e.version)),(0,A.createElement)("code",{className:"gb-pr-path"},e.path||e.command),!e.installed&&(0,A.createElement)("div",{className:"gb-pr-hint"},"\u5B89\u88C5 CLI \u540E\u5237\u65B0\uFF0C\u5373\u53EF\u5728\u672C\u673A\u4F7F\u7528\u3002 ",(0,A.createElement)("a",{href:Ma(e.kind),target:"_blank",rel:"noreferrer"},e.kind?"\u5B89\u88C5\u6307\u5357":"\u67E5\u770B ACP \u5B89\u88C5\u76EE\u5F55")),(0,A.createElement)("div",{className:"gb-pr-actions"},(0,A.createElement)(ct,{"data-agent-action":"refresh",disabled:i,onClick:c},"\u5237\u65B0\u68C0\u6D4B"),!e.accounts&&e.installed&&e.signIn&&e.signedIn!==!0&&(0,A.createElement)(ct,{"data-agent-action":"sign-in",onClick:()=>{M?(x(""),I(!0)):x(e.signIn)}},"\u767B\u5F55")),typeof e.signedIn=="boolean"&&(0,A.createElement)("span",{className:"gb-pr-muted"},e.signedIn?"CLI \u5DF2\u767B\u5F55":"CLI \u672A\u767B\u5F55"),v&&(0,A.createElement)(Bc,{value:v}),E&&M&&(0,A.createElement)(m,{route:e.route,name:e.name,command:e.signIn,onDone:()=>{c()},onClose:()=>I(!1)})))),e.accounts?(0,A.createElement)(Tp,{row:e,change:r,busy:i,readOnly:d,enabled:p,SignIn:m,refresh:c,openSandboxSettings:w,usageProps:{client:b,route:e.route,consumption:g,period:h}}):(0,A.createElement)(wo,{client:b,route:e.route,accountId:null,consumption:g,period:h,disabled:!e.installed,readOnly:d}),(0,A.createElement)(yo,{provider:g,period:h,history:!0,accountList:e.accounts?.accounts??[]}))}function Ip({rows:e,AgentLogo:t,select:o,focusRoute:a}){return(0,A.createElement)("ul",{className:"bt-set-card gb-pr-list"},e.map(n=>{let r=n.accounts,s=r?.defaultAvailable!==!1&&r?.accounts.find(p=>p.id===r.defaultAccountId),i=n.builtin?N("Built-in agent"):s?.id?"\u9996\u9009 \xB7 "+s.name:s?.identity?.email||n.path||(n.custom?n.command:"\u672C\u673A\u672A\u68C0\u6D4B\u5230 CLI"),d=typeof n.signedIn=="boolean"?n.signedIn?"\u672C\u673A\u5DF2\u767B\u5F55":"\u672C\u673A\u672A\u767B\u5F55":"",c=String(n.version??"").replace(/\s*\([^)]*\)\s*$/u,"").trim();return(0,A.createElement)("li",{key:n.route},(0,A.createElement)("button",{type:"button",className:"gb-pr-row","data-provider-route":n.route,ref:p=>{p&&a.current===n.route&&(p.focus(),a.current=null)},onClick:()=>o(n.route)},(0,A.createElement)(t,{route:n.route,name:n.name,size:30}),(0,A.createElement)("span",{className:"gb-pr-copy"},(0,A.createElement)("span",{className:"gb-pr-name"},n.name,c&&(0,A.createElement)("small",{className:"gb-pr-version"},c)),(0,A.createElement)("small",{className:"gb-pr-subtitle",title:i},i)),(0,A.createElement)("span",{className:"gb-pr-row-end"},n.accountCount?n.accountCount+" \u4E2A\u9694\u79BB\u8D26\u53F7":d,(0,A.createElement)("span",{"aria-hidden":!0},"\u203A"))))}))}function Pc({client:e,call:t,builtins:o,AgentLogo:a,AgentForm:n,readOnly:r,SignIn:s,initialSection:i="providers",initialRoute:d="",onNavigate:c,openSandboxSettings:p,builtin:b,builtinSettings:g}){let[h,u]=(0,A.useState)(null),[S,m]=(0,A.useState)(null),[w,v]=(0,A.useState)(!1),[x,E]=(0,A.useState)(""),[I,M]=(0,A.useState)(""),[R,z]=(0,A.useState)(!1),[H,V]=(0,A.useState)(!0),[te,Z]=(0,A.useState)("week"),ae=!!(b&&d===b.route),ie=Ei(t,i==="usage"||!!(d&&!ae)),we=(0,A.useRef)(null),ne=(0,A.useRef)(null),fe=(0,A.useRef)(0),Oe=(0,A.useRef)(!1),xe=(0,A.useRef)(!1),Ee=(0,A.useCallback)(async(q=!1)=>{let K=++fe.current;V(!0);let[oe,Pe]=await Promise.allSettled([t(q?"local-agent-refresh":"local-agents"),e.dispatch({action:"provider-accounts"})]);!xe.current||K!==fe.current||(oe.status==="fulfilled"&&u(oe.value),Pe.status==="fulfilled"&&m(Pe.value),M([oe,Pe].filter(Be=>Be.status==="rejected").map(Be=>Oc(Be.reason)).join(" \xB7 ")),V(!1))},[e,t]);(0,A.useEffect)(()=>{if(ae){ne.current?.focus();return}return xe.current=!0,Ee(),()=>{xe.current=!1,fe.current++}},[Ee,ae]);async function Ae(q,K){await t(q,K),await Ee()}async function Ge(q,K={}){if(!(Oe.current||r)){Oe.current=!0,z(!0),M("");try{if(q==="remove-custom")return await Ae("local-agent-remove",K),!0;let oe=await e.dispatch({action:q,...K});return xe.current?(q==="provider-account-login"||(++fe.current,m(oe),V(!1),window.dispatchEvent(new Event(Ln))),oe):void 0}catch(oe){xe.current&&M(Oc(oe))}finally{Oe.current=!1,xe.current&&z(!1)}}}let ge=Pa(o,h,S),Ne=ie.usage?.providers?.find(q=>q.route===d),Me=Ti(d,ge,Ne),O=x.trim().toLowerCase(),y=(b?[{...b,builtin:!0},...ge]:ge).filter(q=>[q.name,q.route,q.command].some(K=>K?.toLowerCase().includes(O))),k=y.filter(q=>q.builtin||q.installed||q.isolated||q.custom||q.kind),P=y.filter(q=>!k.includes(q)),_=q=>c(i,q),Y=()=>{we.current=d,_("")},le=()=>Ee(!0),ye=q=>(0,A.createElement)(Ip,{rows:q,AgentLogo:a,select:_,focusRoute:we});return(0,A.createElement)("div",{className:"gb-providers","data-godbot-provider-agents":!0},(0,A.createElement)("style",null,On),ae?(0,A.createElement)("section",{className:"gb-pr-detail","data-provider-detail":b.route,"aria-label":b.name},(0,A.createElement)("button",{type:"button",className:"gb-pr-back",onClick:Y,"aria-label":N("Back to local agents")},(0,A.createElement)(to,{name:"back",size:15}),N("Local agents")),(0,A.createElement)("div",{className:"gb-pr-title"},(0,A.createElement)(a,{route:b.route,name:b.name,size:36}),(0,A.createElement)("h3",{ref:ne,tabIndex:-1},b.name)),g()):(0,A.createElement)(A.Fragment,null,I&&(0,A.createElement)("div",{role:"alert",className:"bt-error"},I," ",(0,A.createElement)(ct,{onClick:()=>Ee(),disabled:H},"\u91CD\u8BD5")),!Me&&(0,A.createElement)("div",{className:"gb-pr-periods",role:"group","aria-label":"\u672C\u5730 Agent \u89C6\u56FE"},["providers","usage"].map(q=>(0,A.createElement)("button",{key:q,type:"button","data-agent-action":q,"aria-pressed":i===q,onClick:()=>c(q,"")},q==="usage"?"\u7528\u91CF":"\u63D0\u4F9B\u5546"))),Me?(0,A.createElement)(Ep,{key:d,row:Me,AgentLogo:a,AgentForm:n,back:Y,section:i,change:Ge,customAction:Ae,busy:R||H,readOnly:r,refresh:le,SignIn:s,enabled:S?.enabled,client:e,consumption:Ne,period:te,setPeriod:Z,usageError:ie.error,openSandboxSettings:p}):i==="usage"?(0,A.createElement)(Ii,{rows:ge,usage:ie,period:te,setPeriod:Z,select:_,client:e,readOnly:r,AgentLogo:a,focusRoute:we}):(0,A.createElement)(A.Fragment,null,(0,A.createElement)("div",{className:"gb-pr-heading"},(0,A.createElement)("h3",null,"\u672C\u5730 Agent"),(0,A.createElement)("div",{className:"gb-pr-actions"},(0,A.createElement)(ct,{"data-agent-action":"refresh",onClick:le,disabled:H||R},H?"\u6B63\u5728\u68C0\u6D4B\u2026":"\u5237\u65B0"),!r&&h?.available!==!1&&(0,A.createElement)(ct,{"data-agent-action":"add-custom",onClick:()=>v(!0),disabled:w||R},"\u6DFB\u52A0\u81EA\u5B9A\u4E49 Agent"))),w&&(0,A.createElement)("div",{className:"bt-set-card gb-pr-box"},(0,A.createElement)(n,{close:()=>v(!1),submit:q=>Ae("local-agent-add",q)})),(0,A.createElement)("div",{className:"gb-pr-toolbar"},(0,A.createElement)("input",{type:"search",className:"bt-input",placeholder:"\u641C\u7D22\u63D0\u4F9B\u5546","aria-label":"\u641C\u7D22\u63D0\u4F9B\u5546",value:x,onChange:q=>E(q.target.value)})),!h&&H?(0,A.createElement)("p",{className:"gb-pr-muted",role:"status"},"\u6B63\u5728\u8BFB\u53D6\u672C\u673A Agent\u2026"):(0,A.createElement)(A.Fragment,null,h?.available===!1&&(0,A.createElement)("p",{className:"gb-pr-muted"},"\u5F53\u524D\u5BBF\u4E3B\u65E0\u6CD5\u6CE8\u518C\u672C\u5730 Agent \u8DEF\u7531\u3002"),k.length>0&&ye(k),P.length>0&&(O?ye(P):(0,A.createElement)("details",{className:"gb-pr-missing"},(0,A.createElement)("summary",null,"\u5176\u4ED6\u5185\u7F6E\u63D0\u4F9B\u5546\uFF08"+P.length+"\uFF09"),ye(P))),!y.length&&(0,A.createElement)("p",{className:"gb-pr-muted"},"\u6CA1\u6709\u5339\u914D\u7684\u63D0\u4F9B\u5546\u3002")))))}var Dc=`
.gb-sandbox-binding{display:grid;gap:10px;min-width:0}
.gb-sandbox-binding h3{margin:0;color:var(--bt-ink);font-size:14px}
.gb-sandbox-fields{display:grid;gap:9px;min-width:0}
.gb-sandbox-fields .gb-field,.gb-sandbox-binding>.gb-field{display:grid;gap:5px;min-width:0;font-size:13px}
.gb-sandbox-fields select,.gb-sandbox-binding select{box-sizing:border-box;width:100%;min-width:0;min-height:32px;color:var(--bt-ink);background:var(--bt-main);border:1px solid var(--bt-line-2);border-radius:7px;padding:4px 7px;font:inherit}
.gb-sandbox-binding{padding:12px;border:1px solid var(--bt-line-2);border-radius:10px}
.gb-sandbox-binding>button{justify-self:start}
`;var at=_e(Ue(),1);function Mc({bot:e,roster:t,actions:o,useLocalAgents:a,runModeNotes:n,avatarAfter:r,AgentLogo:s}){let{agents:i,known:d,scanning:c}=a(!0,o),[p,b]=(0,at.useState)(""),[g,h]=(0,at.useState)(""),[u,S]=(0,at.useState)(!1),[m,w]=(0,at.useState)(""),{traits:v,reset:x,onPickEffort:E,onPickOption:I}=Ar();if(!d)return(0,at.createElement)("p",{className:"bt-model-choice-provider",role:"status"},"\u6B63\u5728\u68C0\u67E5\u672C\u673A Agent CLI\u2026");if(!i.length)return null;let M=i.find(V=>V.route===p),R=V=>(t.models??[]).find(te=>te.ref===V+"/default")?.name||"CLI \u9ED8\u8BA4\u6A21\u578B",z=V=>{V!==g&&x(),h(V)};async function H(){if(!(!M||M.disabled||c||u)){S(!0),w("");try{await o.godbot.changeProvider(e,M,g,o,r,v)}catch(V){w(V?.message||String(V))}finally{S(!1)}}}return(0,at.createElement)("section",{className:"bt-model-chips","aria-label":"\u4F7F\u7528\u672C\u673A Agent"},(0,at.createElement)("div",{className:"bt-model-choice-group"},(0,at.createElement)("div",{className:"bt-model-choice-provider"},"\u4F7F\u7528\u672C\u673A Agent"),(0,at.createElement)("div",{className:"bt-model-choice-chips"},i.map(V=>(0,at.createElement)("button",{key:V.route,type:"button",className:"bt-model-chip",disabled:u||c||V.disabled,title:V.reason||V.accountLabel,"aria-pressed":p===V.route,onClick:()=>{b(V.route),z(V.route+"/default"),w("")}},(0,at.createElement)(s,{route:V.route,name:V.name,size:18}),V.name," \xB7 ",V.reason||V.accountLabel||R(V.route),V.signedIn===!1?" \xB7 \u672A\u767B\u5F55":null))),M&&(0,at.createElement)("div",{className:"bt-runmode-confirm"},!M.accountId&&!e.accountProfileId?(0,at.createElement)(Rr,{bot:{id:e.id,name:e.name,model:g,...v},roster:t,actions:o,wide:!0,inline:!0,onPick:z,onPickEffort:E,onPickOption:I}):null,(0,at.createElement)("ul",{className:"bt-runmode-notes"},n({bot:e,roster:t,target:g,agent:M}).map(V=>(0,at.createElement)("li",{key:V},V))),(0,at.createElement)("button",{type:"button",className:"bt-send",disabled:u,onClick:H},u?"\u6B63\u5728\u4FDD\u5B58\u2026":"\u4F7F\u7528 "+M.name)),m&&(0,at.createElement)("p",{role:"alert",className:"bt-model-error"},m)))}var ue=_e(Ue(),1);var Ap=2e3,Rp=1600,Lp=24,_c=`
.gb-background { display: grid; gap: 12px; min-width: 0; color: var(--bt-ink); font-size: 13px; line-height: 1.5; }
.gb-background-note { margin: 0; color: var(--bt-ink-2); font-size: 12px; }
.gb-background-list { display: grid; gap: 10px; margin: 0; padding: 0; list-style: none; }
.gb-background-task { display: grid; gap: 8px; min-width: 0; padding: 10px 12px; border: 1px solid var(--bt-line); border-radius: 8px; }
.gb-background-head { display: flex; align-items: baseline; flex-wrap: wrap; gap: 4px 8px; min-width: 0; }
.gb-background-kind { flex: none; padding: 0 6px; border-radius: 4px; background: var(--bt-hover); color: var(--bt-ink-2); font-size: 12px; line-height: 20px; }
.gb-background-title { flex: 1 1 12rem; min-width: 0; font-weight: 600; overflow-wrap: anywhere; }
.gb-background-agent { flex: none; color: var(--bt-ink-2); font-size: 12px; }
.gb-background-clock { flex: none; margin-inline-start: auto; color: var(--bt-ink-2); font-size: 12px; font-variant-numeric: tabular-nums; white-space: nowrap; }
.gb-background-section { display: grid; gap: 4px; min-width: 0; }
.gb-background-section > header { display: flex; align-items: center; justify-content: space-between; gap: 8px; min-height: 26px; }
.gb-background-section h4, .gb-background-output > summary { margin: 0; color: var(--bt-ink-2); font-size: 12px; font-weight: 600; }
.gb-background-output { min-width: 0; }
.gb-background-output > summary { cursor: pointer; padding: 2px 0; }
.gb-background-output > summary:focus-visible, .gb-background-action:focus-visible { outline: 2px solid var(--bt-accent); outline-offset: 1px; }
.gb-background-output > .gb-execution-code { margin-top: 4px; max-height: 18rem; }
.gb-background-action { min-height: 26px; padding: 2px 8px; border: 0; border-radius: 5px; background: transparent; color: var(--bt-accent); font: inherit; font-size: 12px; cursor: pointer; }
.gb-background-action:hover:not(:disabled) { background: var(--bt-hover); }
.gb-background-action:disabled { color: var(--bt-ink-3); cursor: default; }
.gb-background-action[data-danger] { color: var(--bt-danger); }
.gb-background-stop { display: flex; align-items: center; flex-wrap: wrap; gap: 4px 8px; }
.gb-background-stop > p { flex: 1 1 14rem; margin: 0; color: var(--bt-ink-2); font-size: 12px; }
.gb-background-error { margin: 0; color: var(--bt-danger); font-size: 12px; overflow-wrap: anywhere; }
`;function Op({since:e}){let[t,o]=(0,ue.useState)(Date.now);return(0,ue.useEffect)(()=>{let a=setInterval(()=>o(Date.now()),1e3);return()=>clearInterval(a)},[]),Number.isFinite(e)?(0,ue.createElement)("span",{className:"gb-background-clock",title:new Date(e).toLocaleString()},N("Running for {time}",{time:Ha(Math.max(1e3,t-e))})):null}function Bp({text:e,label:t}){let[o,a]=(0,ue.useState)(!1);return(0,ue.useEffect)(()=>{if(!o)return;let n=setTimeout(()=>a(!1),Rp);return()=>clearTimeout(n)},[o]),(0,ue.createElement)("button",{type:"button",className:"gb-background-action",onClick:()=>{Bs(e).then(()=>a(!0),()=>{})}},o?N("Copied"):t)}function Pp({actions:e,sessionId:t,task:o,open:a}){let[n,r]=(0,ue.useState)(a),[s,i]=(0,ue.useState)({}),[d,c]=(0,ue.useState)(0),p=(0,ue.useRef)(null),b=(0,ue.useRef)(!0);(0,ue.useEffect)(()=>{if(!n)return;let h=0,u=new AbortController,S=async()=>{try{let m=await e.backgroundOutput(t,o.id,u.signal);i({answer:m})}catch(m){if(u.signal.aborted)return;i(w=>({answer:w.answer,failed:m?.message||N("Could not read the output")}));return}u.signal.aborted||(h=setTimeout(S,Ap))};return S(),()=>{u.abort(),clearTimeout(h)}},[n,t,o.id,d]),(0,ue.useLayoutEffect)(()=>{let h=p.current;h&&b.current&&(h.scrollTop=h.scrollHeight)},[s.answer?.output]);let g=s.answer;return(0,ue.createElement)("details",{className:"gb-background-output",open:n,onToggle:h=>r(h.currentTarget.open)},(0,ue.createElement)("summary",null,N("Recent output")),n&&(g===void 0&&!s.failed?(0,ue.createElement)("p",{className:"gb-background-note",role:"status"},N("Loading\u2026")):(0,ue.createElement)("div",{className:"gb-background-section"},g!==void 0&&(0,ue.createElement)("pre",{ref:p,className:"gb-execution-code",tabIndex:0,"data-gb-background-output":o.id,onScroll:h=>{let u=h.currentTarget;b.current=u.scrollHeight-u.scrollTop-u.clientHeight<Lp}},g.output===""?N("No output yet"):g.output),g?.truncated&&(0,ue.createElement)("p",{className:"gb-background-note"},N("Showing the last {size} of {total}",{size:mo(g.shownBytes),total:mo(g.totalBytes)})),s.failed&&(0,ue.createElement)("p",{className:"gb-background-error",role:"alert"},s.failed," ",(0,ue.createElement)("button",{type:"button",className:"gb-background-action",onClick:()=>c(h=>h+1)},N("Retry"))))))}function Dp({actions:e,sessionId:t,task:o}){let[a,n]=(0,ue.useState)("idle"),[r,s]=(0,ue.useState)(""),i=async()=>{n("stopping"),s("");try{await e.stopBackgroundTask(t,o.id)}catch(d){s(d?.message||N("Could not stop the task")),n("idle")}};return(0,ue.createElement)("div",{className:"gb-background-stop"},a==="confirm"&&(0,ue.createElement)("p",null,N("Stopping ends the command. The Bot is told and may reply.")),a==="idle"&&(0,ue.createElement)("button",{type:"button",className:"gb-background-action","data-danger":"","data-gb-background-stop":o.id,onClick:()=>n("confirm")},N("Stop task")),a==="confirm"&&(0,ue.createElement)("button",{type:"button",className:"gb-background-action","data-danger":"","data-gb-background-confirm":o.id,onClick:i},N("Confirm stop")),a==="confirm"&&(0,ue.createElement)("button",{type:"button",className:"gb-background-action",onClick:()=>n("idle")},N("Cancel")),a==="stopping"&&(0,ue.createElement)("button",{type:"button",className:"gb-background-action",disabled:!0},N("Stopping\u2026")),r&&(0,ue.createElement)("p",{className:"gb-background-error",role:"alert"},r))}function Mp({actions:e,sessionId:t,task:o,outputOpen:a,readOnly:n}){let r=as(o.kind,N),s=rs(o,N);return(0,ue.createElement)("li",{className:"gb-background-task","data-kind":o.kind,"data-gb-background-task":o.id},(0,ue.createElement)("div",{className:"gb-background-head"},(0,ue.createElement)("span",{className:"gb-background-kind"},r),(0,ue.createElement)("span",{className:"gb-background-title"},s),o.agent&&(0,ue.createElement)("span",{className:"gb-background-agent"},o.agent),(0,ue.createElement)(Op,{since:o.since})),o.command&&(0,ue.createElement)("section",{className:"gb-background-section"},(0,ue.createElement)("header",null,(0,ue.createElement)("h4",null,N("Command")),(0,ue.createElement)(Bp,{text:o.command,label:N("Copy command")})),(0,ue.createElement)("pre",{className:"gb-execution-code",tabIndex:0,"data-gb-background-command":o.id},o.command)),o.output&&(0,ue.createElement)(Pp,{actions:e,sessionId:t,task:o,open:a}),o.stop&&!n&&(0,ue.createElement)(Dp,{key:o.id,actions:e,sessionId:t,task:o}))}function jc({sessionId:e,useWork:t,readOnly:o,actions:a}){let n=t(i=>JSON.stringify(i.background?.[e]??[])),r=(0,ue.useMemo)(()=>os({background:{[e]:JSON.parse(n)}},e),[n,e]),s=r.length===1;return(0,ue.createElement)(Wt,{title:N("Background tasks"),close:a.closeBackgroundTasks,closeLabel:N("Close"),wide:!0},(0,ue.createElement)("div",{className:"gb-background","data-gb-background-tasks":e},(0,ue.createElement)("p",{className:"gb-background-note",role:"status"},r.length===0?N("All background tasks have ended"):N("Replies when done")),r.length>0&&(0,ue.createElement)("ul",{className:"gb-background-list"},r.map(i=>(0,ue.createElement)(Mp,{key:i.id,actions:a,sessionId:e,task:i,outputOpen:s,readOnly:o})))))}var tt=_e(Ue(),1);function _p({source:e,retry:t,navigation:o}){let a=(0,tt.useSyncExternalStore)(e.subscribe,e.read,e.read),n=(0,tt.useId)();if(!a)return null;let r=a.mode==="starting";return(0,tt.createElement)("div",{className:"gb-theme gb-runtime","data-godbot-runtime":a.mode},(0,tt.createElement)("dialog",{open:!0,className:"gb-modal","aria-labelledby":n,"aria-busy":r||void 0},(0,tt.createElement)("header",{className:"gb-modal-head"},(0,tt.createElement)("img",{className:"gb-runtime-mark",src:ia,alt:""}),(0,tt.createElement)("h2",{id:n},"Godbot \u56E2\u961F")),(0,tt.createElement)("div",{className:"gb-modal-body"},r?(0,tt.createElement)("p",{className:"gb-runtime-lead",role:"status"},(0,tt.createElement)("span",{className:"gb-runtime-spin","aria-hidden":!0}),"\u6B63\u5728\u8FDE\u63A5\u56E2\u961F\u5DE5\u4F5C\u53F0\u2026"):(0,tt.createElement)("p",{className:"gb-runtime-lead"},"\u56E2\u961F\u5DE5\u4F5C\u53F0\u6682\u65F6\u65E0\u6CD5\u6253\u5F00"),r?a.message&&(0,tt.createElement)("small",null,a.message):(0,tt.createElement)("p",{className:"gb-modal-note",role:"alert"},a.message||"\u6CA1\u6709\u6536\u5230 Godbot Host \u7684\u8FD0\u884C\u72B6\u6001\u3002"),(0,tt.createElement)("div",{className:"gb-modal-actions"},(0,tt.createElement)("button",{type:"button",onClick:o.back},"\u8FD4\u56DE dsh"),!r&&(0,tt.createElement)("button",{type:"button",className:"gb-modal-primary",onClick:t},"\u91CD\u65B0\u8FDE\u63A5")))))}function zc(e,t,o,a){let n={mode:"starting"},r=!0,s,i,d=0,c=new Set,p={read:()=>n,subscribe(u){return c.add(u),()=>c.delete(u)}};function b(u){n=u;for(let S of c)S()}let g=e.slots.inject("shell.overlay",()=>e.slots.register({name:"shell.overlay",id:"godbot-runtime",order:100},()=>(0,tt.createElement)(_p,{source:p,navigation:o,retry:h})));async function h(){clearTimeout(s),i?.(),i=void 0;let u=++d;b({mode:"starting"});try{let S=await t.snapshot();if(!r||u!==d)return;let m=S.workspaceRuntime??{mode:"unavailable",message:"\u5F53\u524D Godbot Host \u5C1A\u672A\u63D0\u4F9B\u56E2\u961F\u8FD0\u884C\u72B6\u6001\u3002"};m.mode==="embedded"?i=a(w=>{r&&b(w?{mode:"unavailable",message:w.message}:null)}):(b(m),m.mode==="starting"&&(s=setTimeout(h,1300)))}catch(S){r&&u===d&&b({mode:"unavailable",message:S.message||String(S)})}}return h(),()=>{r=!1,clearTimeout(s),i?.(),g(),c.clear()}}function $c(e,t){let o=!0;return(a,n)=>{let r=i=>i&&(a.byId[i]||a.roomsById[i]||a.agentOf[i]);if(!o)return n??a.mainBotId;o=!1;let s=a.byId[e];return s?s.sessionId??s.id??e:[e,n,t].find(r)??a.mainBotId}}var ze=_e(Ue(),1);var De=_e(Ue(),1);var Fc={dailyTokens:"\u6BCF\u65E5 token",monthlyTokens:"\u6BCF\u6708 token",dailyUsd:"\u6BCF\u65E5\u4F30\u7B97\u7F8E\u5143",monthlyUsd:"\u6BCF\u6708\u4F30\u7B97\u7F8E\u5143"};function Uc({client:e,bots:t,models:o}){let[a,n]=(0,De.useState)("profile"),[r,s]=(0,De.useState)(null),[i,d]=(0,De.useState)(""),[c,p]=(0,De.useState)(!1);async function b(h,u){p(!0),d("");try{let S=await e.dispatch({action:u?"budget.configure":"budget.view",subject:h,settings:u});s(S),n(h)}catch(S){d(S.message)}finally{p(!1)}}(0,De.useEffect)(()=>{b("profile")},[e]);let g=r?.settings;return(0,De.createElement)("div",{className:"gb-card"},(0,De.createElement)("form",{className:"gb-form",onSubmit:h=>{h.preventDefault(),b(new FormData(h.currentTarget).get("subject"))}},je("\u9002\u7528\u8303\u56F4",(0,De.createElement)("select",{name:"subject",defaultValue:a,required:!0},(0,De.createElement)("option",{value:"profile"},"\u6574\u4E2A profile"),t.map(h=>(0,De.createElement)("option",{key:h.id,value:h.id},h.name)))),(0,De.createElement)("button",{disabled:c},"\u67E5\u770B\u7528\u91CF\u4E0E\u8BBE\u7F6E")),i&&(0,De.createElement)("p",{role:"alert",className:"gb-error"},i),g&&(0,De.createElement)("form",{key:r.subject+"-"+JSON.stringify(g),className:"gb-form",onSubmit:h=>{h.preventDefault();try{let u=new FormData(h.currentTarget),S={stops:u.get("stops")};for(let w of Object.keys(Fc))u.get(w)&&(S[w]=Number(u.get(w)));a==="profile"&&(S.rates=JSON.parse(u.get("rates")||"{}"));let m=o.find(w=>w.provider+"/"+w.model===u.get("backup"));m&&(S.backup={provider:m.provider,model:m.model}),b(a,S)}catch(u){d(u.message)}}},(0,De.createElement)("p",null,"UTC \u4ECA\u65E5 "+r.daily.tokens+" token \xB7 \u672C\u6708 "+r.monthly.tokens+" token \xB7 \u5DF2\u5B9A\u4EF7\u90E8\u5206\u7EA6 $"+r.monthly.estimatedUsd.toFixed(4)),(0,De.createElement)("p",null,"\u672C\u6708\u672A\u5B9A\u4EF7 "+r.monthly.unpricedCalls+" \u6B21\uFF0C\u672A\u62A5\u544A\u7528\u91CF "+r.monthly.unreported+" \u8F6E\u3002"),...(r.deferred??[]).map(h=>(0,De.createElement)("p",{key:h.id},h.status==="unknown"?"\u6295\u9012\u7ED3\u679C\u5F85\u6838\u5BF9 \xB7 "+h.sessionId:"\u5DF2\u6682\u7F13 \xB7 "+h.sessionId+" \xB7 "+h.limit+" \xB7 "+new Date(h.resetsAt).toLocaleString())),...(r.fallback??[]).map(h=>(0,De.createElement)("p",{key:h.from},h.active?h.from+" \u989D\u5EA6\u5DF2\u7528\u5C3D\uFF0C\u6B63\u5728\u4F7F\u7528 "+h.backup+"\u3002\u4E0B\u6B21\u5C1D\u8BD5\u539F\u6A21\u578B "+new Date(h.until).toLocaleString():h.recoveredAt?"\u5DF2\u6062\u590D "+h.from+" \xB7 "+new Date(h.recoveredAt).toLocaleString():"\u7B49\u5F85\u4E0B\u4E00\u6B21\u8C03\u7528\u6838\u5BF9 "+h.from)),...Object.entries(Fc).map(([h,u])=>(0,De.createElement)("label",{key:h,className:"gb-field"},u,(0,De.createElement)("input",{name:h,type:"number",min:0,step:h.endsWith("Usd")?"any":"1",defaultValue:g[h]??"",placeholder:"\u65E0\u9650\u5236"}))),je("\u8FBE\u5230\u4E0A\u9650\u65F6\u6682\u505C",(0,De.createElement)("select",{name:"stops",defaultValue:g.stops??"unattended"},(0,De.createElement)("option",{value:"unattended"},"\u65E0\u4EBA\u503C\u5B88\u7684\u65B0\u4EFB\u52A1"),(0,De.createElement)("option",{value:"all"},"\u6240\u6709\u65B0\u4EFB\u52A1"))),a==="profile"?je("\u6A21\u578B\u4F30\u4EF7\uFF08\u6BCF\u767E\u4E07 token \u7F8E\u5143\uFF09",(0,De.createElement)("textarea",{name:"rates",defaultValue:JSON.stringify(g.rates??{},null,2),placeholder:'{"provider/model":{"input":1,"output":2}}'})):je("\u786E\u8BA4\u6A21\u578B\u989D\u5EA6\u8017\u5C3D\u65F6\u4F7F\u7528",(0,De.createElement)("select",{name:"backup",defaultValue:g.backup?g.backup.provider+"/"+g.backup.model:""},(0,De.createElement)("option",{value:""},"\u7B49\u5F85\u539F\u6A21\u578B\u6062\u590D"),...o.filter(h=>!h.provider.startsWith("local-")).map(h=>{let u=h.provider+"/"+h.model;return(0,De.createElement)("option",{key:u,value:u},u)}))),(0,De.createElement)("button",{disabled:c},"\u4FDD\u5B58\u7528\u91CF\u7B56\u7565")))}var Le=_e(Ue(),1);function qc({client:e,team:t}){let[o,a]=(0,Le.useState)(null),[n,r]=(0,Le.useState)(null),[s,i]=(0,Le.useState)(""),[d,c]=(0,Le.useState)(!1),p=(u,S={})=>e.dispatch({action:"automation."+u,teamId:t.id,...S}),b=async()=>a(await p("list")),g=async(u,S)=>{c(!0),i(""),r(null);try{let m=await p(u,S);m.token&&r(m),await b()}catch(m){i(m.message)}finally{c(!1)}},h=(u,S,...m)=>(0,Le.createElement)("form",{className:"gb-form",onSubmit:w=>{w.preventDefault(),d||g(u,S(new FormData(w.currentTarget)))}},...m);return(0,Le.createElement)("details",{className:"gb-card",onToggle:u=>{u.currentTarget.open?b().catch(S=>i(S.message)):r(null)}},(0,Le.createElement)("summary",null,"CI \u51ED\u636E"),(s||o?.listenError)&&(0,Le.createElement)("p",{role:"alert",className:"gb-error"},s||o.listenError),o?.url&&(0,Le.createElement)("p",null,"GODBOT_URL ",(0,Le.createElement)("code",null,o.url)),h("grant",u=>({label:u.get("name"),scopes:u.getAll("scope"),targetId:u.get("targetId")}),je("\u51ED\u636E\u540D\u79F0",(0,Le.createElement)("input",{name:"name",required:!0})),je("\u51ED\u636E\u6267\u884C\u76EE\u6807",(0,Le.createElement)("select",{name:"targetId"},(0,Le.createElement)("option",{value:""},"\u5DE5\u4F5C\u533A\u4EFB\u52A1\u548C\u5DE5\u4F5C\u6D41"),...(o?.targets??[]).map(u=>(0,Le.createElement)("option",{key:u.id,value:u.id},(u.id.startsWith("room/")?"\u7FA4\u804A \xB7 ":"Bot \xB7 ")+u.name)))),pt(...[["run","\u6D3E\u5DE5"],["inspect","\u67E5\u770B\u4E0E\u7B49\u5F85"],["export","\u5BFC\u51FA\u8BC1\u636E"]].map(([u,S])=>(0,Le.createElement)("label",{key:u},(0,Le.createElement)("input",{type:"checkbox",name:"scope",value:u,defaultChecked:!0}),S))),(0,Le.createElement)("button",{type:"submit",disabled:d},"\u7B7E\u53D1\u51ED\u636E")),...(o?.grants??[]).filter(u=>!u.revoked).map(u=>(0,Le.createElement)("div",{key:u.id,className:"gb-row"},(0,Le.createElement)("span",null,u.label+" \xB7 "+u.scopes.join(", ")),Re("\u64A4\u9500",()=>{g("revoke",{id:u.id})},{disabled:d}))),...(o?.reviews??[]).map(u=>(0,Le.createElement)("section",{key:u.taskId},(0,Le.createElement)("h4",null,u.title+" \xB7 "+u.targetId+" \xB7 R"+u.revision),(0,Le.createElement)("pre",null,u.evidence),h("fullReview",S=>({runId:u.runId,taskId:u.taskId,revision:u.revision,...Object.fromEntries(S)}),je("\u5904\u7406\u51B3\u5B9A",(0,Le.createElement)("select",{name:"decision"},(0,Le.createElement)("option",{value:"accept"},"\u9A8C\u6536\u672C\u9879\u7ED3\u679C"),(0,Le.createElement)("option",{value:"rework"},"\u9000\u56DE\u5E76\u91CD\u65B0\u6267\u884C\u6574\u6B21\u4EFB\u52A1"))),je("\u9A8C\u6536\u610F\u89C1",(0,Le.createElement)("input",{name:"evidence",required:!0})),(0,Le.createElement)("button",{type:"submit",disabled:d},"\u63D0\u4EA4\u9A8C\u6536")))),Re("\u5237\u65B0 CI \u72B6\u6001",()=>{b().catch(u=>i(u.message))}),n&&(0,Le.createElement)("div",{role:"status"},(0,Le.createElement)("p",null,"\u5C06\u4EE5\u4E0B\u51ED\u636E\u4FDD\u5B58\u5230 GODBOT_TOKEN_FILE\u3002\u4EC5\u663E\u793A\u4E00\u6B21\u3002"),(0,Le.createElement)("code",null,n.url),(0,Le.createElement)("pre",{"data-sensitive":!0},n.token),Re("\u5DF2\u4FDD\u5B58",()=>r(null))))}var W=_e(Ue(),1);var Je=_e(Ue(),1);function Gn(e,t){if(typeof e!="string"||!e.trim())throw new Error(t+" is required");return e.trim()}function jp(e,t){if(!Array.isArray(e.nodes)||!e.nodes.length)throw new Error("A workflow needs at least one node");if(!Array.isArray(e.edges))throw new Error("Workflow edges must be an array");let o=new Map,a=new Map,n=e.nodes.map(d=>{let c=Gn(d?.id,"Node ID");if(o.has(c))throw new Error("Duplicate workflow node ID");if(o.set(c,[]),a.set(c,[]),!t.has(d.ownerId))throw new Error("Workflow node owner does not belong to this team");let p=d.join??"all";if(!["all","any"].includes(p))throw new Error("Workflow join must be all or any");return{id:c,ownerId:d.ownerId,title:Gn(d.title,"Node title"),criteria:Gn(d.criteria,"Acceptance criteria"),join:p}}),r=e.edges.map(d=>{if(!d||!o.has(d.to)||!a.has(d.from))throw new Error("Workflow edge references an unknown node");if(d.from===d.to)throw new Error("A workflow node cannot depend on itself");let c=o.get(d.to);if(c.some(u=>u.from===d.from))throw new Error("Duplicate workflow edge");let{from:p,to:b,when:g}=d;if(!["accepted","contains","not-contains"].includes(g))throw new Error("Unknown workflow edge condition");if(g!=="accepted"&&(typeof d.value!="string"||!d.value.trim()))throw new Error("A text condition needs a value");let h=g==="accepted"?{from:p,to:b,when:g}:{from:p,to:b,when:g,value:d.value};return c.push(h),a.get(p).push(b),h}),s=new Map(n.map(d=>[d.id,o.get(d.id).length])),i=n.filter(d=>!s.get(d.id)).map(d=>d.id);for(let d of i)for(let c of a.get(d))s.set(c,s.get(c)-1),s.get(c)||i.push(c);if(i.length!==n.length)throw new Error("Workflow dependencies contain a cycle");return{name:Gn(e.name,"Workflow name"),nodes:n,edges:r,incoming:o,order:i}}function Wc(e,t){let{name:o,nodes:a,edges:n}=jp(e,t);return{name:o,nodes:a,edges:n}}var Gc="godbot-workflows/v1";function $o(e,t,o=a=>a){return{name:o(e.name),nodes:e.nodes.map(({id:a,title:n,criteria:r,ownerId:s,join:i})=>{let d=t.get(s);if(!d)throw new Error("\u8BF7\u9009\u62E9\u6BCF\u4E2A\u5DE5\u4F5C\u6D41\u8282\u70B9\u7684\u8D1F\u8D23\u4EBA\u3002");return{id:a,title:o(n),criteria:o(r),ownerId:d,join:i}}),edges:e.edges.map(({from:a,to:n,when:r,value:s})=>r==="accepted"?{from:a,to:n,when:r}:{from:a,to:n,when:r,value:o(s)})}}function Vc(e,t){let o=new Set(e.nodes.map(r=>r.ownerId)),a=new Map,n=[];for(let r of t){if(!o.has(r.id))continue;let s="bot-"+n.length;a.set(r.id,s),n.push({ref:s,name:r.name})}return{format:Gc,bots:n,workflows:[$o(e,a)]}}function Hc(e){let t=JSON.parse(e);if(![Gc,"godbot-team/v1"].includes(t?.format))throw new Error("\u8BF7\u9009\u62E9 Godbot \u5DE5\u4F5C\u6D41\u6216\u56E2\u961F\u6A21\u677F\u6587\u4EF6\u3002");if(!Array.isArray(t.bots)||!t.bots.length||t.bots.length>256)throw new Error("\u6A21\u677F\u7F3A\u5C11\u6709\u6548\u7684\u6210\u5458\u6E05\u5355\u3002");let o=new Set,a=t.bots.map(({ref:n,name:r})=>{if(typeof n!="string"||!/^[a-z][a-z0-9-]{0,45}$/.test(n)||o.has(n)||typeof r!="string"||!r.trim())throw new Error("\u6A21\u677F\u5305\u542B\u91CD\u590D\u6216\u65E0\u6548\u7684\u6210\u5458\u3002");return o.add(n),{ref:n,name:r}});if(!Array.isArray(t.workflows)||!t.workflows.length||t.workflows.length>100)throw new Error("\u8BF7\u9009\u62E9\u5305\u542B\u5DE5\u4F5C\u6D41\u7684\u6A21\u677F\u6587\u4EF6\u3002");return{bots:a,workflows:t.workflows.map(n=>Wc(n,o))}}function zp(e,t){let o=Vc(e,t),a=URL.createObjectURL(new Blob([JSON.stringify(o,null,2)],{type:"application/json"})),n=document.createElement("a");n.href=a,n.download="godbot-workflow.json",n.click(),setTimeout(()=>URL.revokeObjectURL(a),1e3)}function Kc({teamId:e,bots:t,workflow:o,client:a,onImported:n}){let[r,s]=(0,Je.useState)(null),[i,d]=(0,Je.useState)(0),[c,p]=(0,Je.useState)(new Map),[b,g]=(0,Je.useState)(""),[h,u]=(0,Je.useState)(!1),S=(0,Je.useRef)(0),m=(0,Je.useRef)(!1),w=(0,Je.useRef)(null);(0,Je.useEffect)(()=>()=>{S.current++},[e]);let v=r?.workflows[i],x=new Set(v?.nodes.map(R=>R.ownerId)),E=r?.bots.filter(R=>x.has(R.ref))??[];async function I(R){let z=++S.current;if(g(""),s(null),!!R)try{if(R.size>4e6)throw new Error("\u6A21\u677F\u6587\u4EF6\u8D85\u8FC7 4 MB\u3002");let H=Hc(await R.text());if(z!==S.current)return;s(H),d(0),p(new Map(H.bots.map(V=>[V.ref,t.find(te=>te.name===V.name)?.id??""]))),w.current=null}catch(H){z===S.current&&g(H.message)}}async function M(){if(m.current)return;let R=S.current;m.current=!0,u(!0),g("");try{let z=$o(v,c),H=JSON.stringify([e,z]);w.current?.key!==H&&(w.current={key:H,id:crypto.randomUUID()});let V=await a.dispatch({action:"workflow.save",teamId:e,...z,requestId:w.current.id});if(R!==S.current)return;await n(V),R===S.current&&s(null)}catch(z){R===S.current&&g(z.message)}finally{m.current=!1,R===S.current&&u(!1)}}return(0,Je.createElement)("div",{className:"gb-stack"},pt(o&&Re("\u5BFC\u51FA\u5DE5\u4F5C\u6D41\u6A21\u677F",()=>{try{zp(o,t),g("")}catch(R){g(R.message)}}),(0,Je.createElement)("label",{className:"gb-workflow-file"},"\u5BFC\u5165\u5DE5\u4F5C\u6D41\u6A21\u677F",(0,Je.createElement)("input",{type:"file",accept:".json,application/json",disabled:h,onChange:R=>{let z=R.target.files[0];R.target.value="",I(z)}}))),v&&(0,Je.createElement)("section",{className:"gb-card gb-form","aria-label":"\u5DE5\u4F5C\u6D41\u6A21\u677F\u9884\u89C8"},(0,Je.createElement)("h3",null,"\u5BFC\u5165\u5DE5\u4F5C\u6D41"),r.workflows.length>1?je("\u9009\u62E9\u6A21\u677F\u4E2D\u7684\u5DE5\u4F5C\u6D41",(0,Je.createElement)("select",{value:i,disabled:h,onChange:R=>d(Number(R.target.value))},r.workflows.map((R,z)=>yt(String(z),R.name)))):(0,Je.createElement)("strong",null,v.name),(0,Je.createElement)("p",null,v.nodes.length+" \u4E2A\u8282\u70B9 \xB7 "+v.edges.length+" \u6761\u8FDE\u7EBF"),E.map(R=>(0,Je.createElement)("label",{key:R.ref,className:"gb-field"},(0,Je.createElement)("span",null,R.name+" \u5BF9\u5E94\u7684 Bot"),(0,Je.createElement)("select",{value:c.get(R.ref)??"",disabled:h,onChange:z=>{let H=z.target.value;p(V=>new Map(V).set(R.ref,H))}},yt("","\u9009\u62E9\u8D1F\u8D23 Bot"),t.map(z=>yt(z.id,z.name))))),pt(Re("\u4FDD\u5B58\u5BFC\u5165\u7684\u5DE5\u4F5C\u6D41",M,{className:"gb-primary",disabled:h||E.some(R=>!c.get(R.ref))}),Re("\u53D6\u6D88\u5BFC\u5165",()=>{s(null),g("")},{disabled:h}))),b&&(0,Je.createElement)("p",{role:"alert",className:"gb-error"},b))}var Jc=`.gb-workflows { margin-block-end: 14px; }
.gb-workflows, .gb-workflows .gb-stack { grid-template-columns: minmax(0, 1fr); min-width: 0; }
.gb-workflows .gb-flow-scroll {
  max-width: 100%; min-width: 0; max-height: 420px; overflow: auto;
  border: 1px solid var(--bt-line-2); border-radius: 10px;
  background-color: var(--bt-main);
  background-image: radial-gradient(var(--bt-line-2) 1px, transparent 1px);
  background-size: 14px 14px; overscroll-behavior: contain;
}
.gb-flow-canvas { position: relative; }
.gb-flow-wires { position: absolute; inset: 0; pointer-events: none; }
.gb-flow-hit { pointer-events: stroke; cursor: pointer; }
.gb-workflows .gb-flow-node {
  position: absolute; justify-content: start; text-align: start; padding: 6px 12px;
  border: 1px solid var(--bt-line-2); border-radius: 9px; background: var(--bt-card);
  box-shadow: 0 2px 4px var(--bt-line); white-space: normal;
}
.gb-workflows .gb-flow-node[aria-pressed=true] { border: 2px solid var(--bt-accent); background: var(--bt-card); }
.gb-workflows .gb-flow-node[data-run-status=skipped] {
  border-style: dashed; color: var(--bt-ink-2); background: var(--bt-sidebar);
}
.gb-flow-run-graph > summary { cursor: pointer; }
.gb-flow-run-graph > small { display: block; margin: 4px 0 8px; }
.gb-flow-node > span { display: grid; width: 100%; gap: 2px; }
.gb-flow-node :is(strong,small) { overflow: hidden; text-overflow: ellipsis; white-space: nowrap; }
.gb-flow-panel { display: grid; grid-template-columns: repeat(2,minmax(0,1fr)); gap: 10px 12px; align-items: start; }
.gb-flow-panel > .gb-row { grid-column: 1/-1; }
.gb-flow-links, .gb-flow-history { border-top: 1px solid var(--bt-line); padding-top: 12px; }
.gb-flow-edge-list, .gb-flow-run-nodes { margin: 0; padding: 0; list-style: none; }
.gb-flow-edge-list { display: flex; gap: 5px; flex-wrap: wrap; }
.gb-flow-edge-list li, .gb-flow-run-nodes li { min-width: 0; max-width: 100%; }
.gb-workflows .gb-flow-edge-list button { max-width: 100%; white-space: normal; overflow-wrap: anywhere; text-align: start; }
.gb-flow-edge-list [aria-pressed=true] { outline: 1px solid var(--bt-accent); }
.gb-flow-run-nodes li { display: flex; flex-wrap: wrap; align-items: center; gap: 8px; padding-block: 4px; }
.gb-flow-run-nodes li > span:first-child { overflow-wrap: anywhere; }
.gb-workflows .gb-flow-scroll:focus-visible { outline: 2px solid var(--bt-accent); outline-offset: 2px; }
@media(max-width: 600px) {
  .gb-flow-panel { grid-template-columns: minmax(0,1fr); }
  .gb-flow-scroll { max-height: 300px; }
  .gb-workflows .gb-row button { min-height: 40px; }
}
.gb-flow-files { border: 0; min-width: 0; margin: 0; padding: 0; }
.gb-workflow-file {
  position: relative; display: inline-flex; align-items: center; justify-content: center;
  min-height: 32px; padding: 0 14px; border-radius: 999px;
  background: var(--bt-hover); color: var(--bt-ink); font-size: 13px; cursor: pointer;
}
.gb-workflow-file input {
  position: absolute; width: 1px; height: 1px; overflow: hidden; clip-path: inset(50%);
}
.gb-workflow-file:focus-within { outline: 2px solid var(--bt-accent); outline-offset: 2px; }
.gb-flow-command { display: block; padding: 8px 0; overflow-wrap: anywhere; user-select: all; }
`;var Uo={accepted:"\u9A8C\u6536\u901A\u8FC7",contains:"\u9A8C\u6536\u8BC1\u636E\u5305\u542B","not-contains":"\u9A8C\u6536\u8BC1\u636E\u4E0D\u5305\u542B"},Fp={all:"\u5168\u90E8\u6761\u4EF6\u6EE1\u8DB3",any:"\u4EFB\u4E00\u6761\u4EF6\u6EE1\u8DB3"},Hn={pending:"\u5F85\u6D3E\u5DE5",skipped:"\u5DF2\u8DF3\u8FC7","needs-review":"\u5F85\u9A8C\u6536",running:"\u8FD0\u884C\u4E2D",completed:"\u5DF2\u5B8C\u6210"},Yt=()=>({from:"",to:"",when:"accepted",value:""}),Kn=156,pn=58,bn=72,Fo=34,Vn=24;function Up(e,t){let o=new Map(e.map(b=>[b.id,[]])),a=new Map(e.map(b=>[b.id,0])),n=new Map(e.map(b=>[b.id,0]));for(let b of t)o.get(b.from).push(b.to),a.set(b.to,a.get(b.to)+1);let r=e.filter(b=>!a.get(b.id)).map(b=>b.id);for(let b of r)for(let g of o.get(b))n.set(g,Math.max(n.get(g),n.get(b)+1)),a.set(g,a.get(g)-1),a.get(g)||r.push(g);let s=[];for(let b of e)(s[n.get(b.id)]??=[]).push(b);let i=Math.max(1,...s.map(b=>b.length)),d=new Map;for(let b of t)n.get(b.to)>n.get(b.from)+1&&d.set(b,14+d.size*12);let c=Vn+d.size*12,p=new Map;return s.forEach((b,g)=>{b.forEach((h,u)=>p.set(h.id,{x:Vn+g*(Kn+bn),y:c+(u+(i-b.length)/2)*(pn+Fo)}))}),{positions:p,lanes:d,width:Vn*2+Math.max(1,s.length)*(Kn+bn)-bn,height:Vn+c+i*(pn+Fo)-Fo}}function qp(e,t,o){if(!e.some(n=>n.id===o.from)||!e.some(n=>n.id===o.to))return"\u8BF7\u9009\u62E9\u8FDE\u7EBF\u7684\u8D77\u70B9\u548C\u7EC8\u70B9\u3002";if(o.from===o.to)return"\u8D77\u70B9\u548C\u7EC8\u70B9\u4E0D\u80FD\u662F\u540C\u4E00\u8282\u70B9\u3002";if(t.some(n=>n.from===o.from&&n.to===o.to))return"\u8FD9\u4E24\u4E2A\u8282\u70B9\u4E4B\u95F4\u5DF2\u6709\u8FDE\u7EBF\u3002";if(o.when!=="accepted"&&!o.value.trim())return"\u8BF7\u8F93\u5165\u8981\u5339\u914D\u7684\u9A8C\u6536\u8BC1\u636E\u6587\u672C\u3002";let a=new Set([o.to]);for(let n of a){if(n===o.from)return"\u6B64\u8FDE\u7EBF\u4F1A\u5F62\u6210\u5FAA\u73AF\uFF0C\u8BF7\u66F4\u6362\u8282\u70B9\u3002";for(let r of t)r.from===n&&a.add(r.to)}return""}function Yc({nodes:e,edges:t,bots:o,selected:a,picking:n,onNode:r,onEdge:s,disabled:i,execution:d}){let{positions:c,lanes:p,width:b,height:g}=(0,W.useMemo)(()=>Up(e,t),[e,t]),h="gb-arrow-"+(0,W.useId)().replace(/[^a-zA-Z0-9_-]/g,"");return e.length?(0,W.createElement)("div",{className:"gb-flow-scroll",role:"group","aria-label":d?"\u672C\u6B21\u8FD0\u884C\u7684\u8282\u70B9\u56FE":"\u5DE5\u4F5C\u6D41\u8282\u70B9\u56FE",tabIndex:0},(0,W.createElement)("div",{className:"gb-flow-canvas",style:{width:b,height:g}},(0,W.createElement)("svg",{className:"gb-flow-wires",width:b,height:g,"aria-hidden":!0},(0,W.createElement)("defs",null,(0,W.createElement)("marker",{id:h,markerWidth:8,markerHeight:8,refX:7,refY:4,orient:"auto"},(0,W.createElement)("path",{d:"M0,0 L8,4 L0,8 z",fill:"var(--bt-ink-2)"}))),t.map((u,S)=>{let m=c.get(u.from),w=c.get(u.to),v=m.x+Kn,x=m.y+pn/2,E=w.x-3,I=w.y+pn/2,M=p.get(u),R=M===void 0?`M ${v} ${x} C ${v+bn/2} ${x}, ${E-bn/2} ${I}, ${E} ${I}`:`M ${v} ${x} H ${v+12} V ${M} H ${E-12} V ${I} H ${E}`;return(0,W.createElement)("g",{key:u.from+"/"+u.to},(0,W.createElement)("path",{d:R,fill:"none",stroke:"var(--bt-ink-2)",strokeWidth:1.7,strokeDasharray:u.when==="accepted"?void 0:"5 4",markerEnd:"url(#"+h+")"}),(0,W.createElement)("path",{d:R,fill:"none",stroke:"transparent",strokeWidth:14,className:"gb-flow-hit",style:d?{cursor:"default"}:void 0,onClick:()=>{i||s?.(S)}},(0,W.createElement)("title",null,Uo[u.when]+(u.value?" \xB7 "+u.value:""))))})),e.map(u=>{let S=c.get(u.id),m=d?.get(u.id),w=u.title||"\u672A\u547D\u540D\u8282\u70B9",v=d?Hn[m?.status]||tn(m?.status):o.find(x=>x.id===u.ownerId)?.name??"\u5F85\u6307\u5B9A\u8D1F\u8D23\u4EBA";return Re((0,W.createElement)("span",null,(0,W.createElement)("strong",null,w),(0,W.createElement)("small",null,v)),()=>r(u.id),{key:u.id,className:"gb-flow-node",style:{left:S.x,top:S.y,width:Kn,height:pn},"aria-label":d?"\u67E5\u770B\u8282\u70B9\u4EFB\u52A1 "+w+" \xB7 "+v:(n?"\u8FDE\u63A5\u5230 ":"\u9009\u62E9\u8282\u70B9 ")+w,"aria-pressed":d?void 0:a===u.id,"data-run-status":m?.status,disabled:i||n===u.id||d&&!m?.taskId})}))):$t("\u6DFB\u52A0\u7B2C\u4E00\u4E2A\u8282\u70B9\uFF0C\u6307\u5B9A\u8D1F\u8D23 Bot\u548C\u9A8C\u6536\u6807\u51C6\u3002")}function Wp({runs:e,workflow:t,tasks:o,onTask:a,activeId:n,onSelect:r}){let s=e.filter(p=>p.workflowId===t.id),i=s.find(p=>p.id===n)??s[0],d=new Set(o.map(p=>p.id)),c=new Map(i?.nodes.map(p=>[p.nodeId,{status:p.status,taskId:d.has(p.taskId)?p.taskId:null}]));return(0,W.createElement)("section",{className:"gb-stack gb-flow-history","aria-label":"\u5DE5\u4F5C\u6D41\u8FD0\u884C\u8BB0\u5F55"},(0,W.createElement)("h3",null,"\u8FD0\u884C\u8BB0\u5F55"),s.length?(0,W.createElement)(W.Fragment,null,je("\u9009\u62E9\u8FD0\u884C\u8BB0\u5F55",(0,W.createElement)("select",{value:i.id,onChange:p=>r(p.target.value)},s.map(p=>yt(p.id,(Bn(p.createdAt)||p.id.slice(0,8))+" \xB7 v"+p.workflowRevision+" \xB7 "+(Hn[p.status]||tn(p.status)))))),(0,W.createElement)("div",{key:"details",className:"gb-stack"},pt(xo(i.status,Hn[i.status]||tn(i.status)),(0,W.createElement)("small",null,i.id)),i.definition&&(0,W.createElement)("details",{className:"gb-flow-run-graph"},(0,W.createElement)("summary",null,"\u672C\u6B21\u8FD0\u884C\u7684\u6D41\u7A0B\u56FE"),(0,W.createElement)("small",null,i.name+" \xB7 v"+i.workflowRevision),(0,W.createElement)(Yc,{nodes:i.definition.nodes,edges:i.definition.edges,execution:c,onNode:p=>a(c.get(p).taskId)})),(0,W.createElement)("ul",{className:"gb-flow-run-nodes"},i.nodes.map(p=>{let b=o.find(h=>h.id===p.taskId),g=p.title||b?.title||t.nodes.find(h=>h.id===p.nodeId)?.title||p.nodeId;return(0,W.createElement)("li",{key:p.nodeId},(0,W.createElement)("span",null,g),xo(p.status,Hn[p.status]||tn(p.status)),p.taskId&&Re("\u67E5\u770B\u4EFB\u52A1",()=>a(p.taskId),{"aria-label":"\u67E5\u770B\u4EFB\u52A1 "+g,disabled:!b}))})))):$t("\u8FD9\u4E2A\u5DE5\u4F5C\u6D41\u8FD8\u6CA1\u6709\u8FD0\u884C\u8BB0\u5F55\u3002"))}function Qc({workspace:e,bots:t,tasks:o,client:a,refresh:n,readOnly:r,onTask:s,focusWorkflowId:i,focusRunId:d,onLocate:c}){let[p,b]=(0,W.useState)(null),[g,h]=(0,W.useState)(null),[u,S]=(0,W.useState)(!1),[m,w]=(0,W.useState)(""),[v,x]=(0,W.useState)(Yt),[E,I]=(0,W.useState)(null),[M,R]=(0,W.useState)(""),[z,H]=(0,W.useState)(null),[V,te]=(0,W.useState)(!1),[Z,ae]=(0,W.useState)(""),[ie,we]=(0,W.useState)(""),[ne,fe]=(0,W.useState)(""),[Oe,xe]=(0,W.useState)(d??""),[Ee,Ae]=(0,W.useState)(0),[Ge]=(0,W.useState)(()=>{try{return Rt(window.sessionStorage)}catch{return Rt()}}),ge=(0,W.useRef)(!1),Ne=(0,W.useRef)(!1),Me=(0,W.useRef)(0),O=(0,W.useRef)(!1),C=e.id;(0,W.useEffect)(()=>(ge.current=!0,()=>{ge.current=!1}),[]),(0,W.useEffect)(()=>{let $=!0,me;async function Ke(){let Ye=Me.current;try{let Xe=await a.dispatch({action:"workflow.list",teamId:C});if(!$||Ye!==Me.current)return;b(Xe),h(Nt=>Nt??Xe.workflows.find(Ze=>Ze.id===i)??Xe.workflows[0]??null),we("")}catch(Xe){$&&Ye===Me.current&&we(Xe.message||String(Xe))}finally{$&&(me=setTimeout(Ke,document.hidden?3e4:3500))}}return Ke(),()=>{$=!1,clearTimeout(me)}},[a,C,Ee,i]);let y=p?.workflows.find($=>$.id===g?.id),k=u?g:y??g??p?.workflows[0],P=k?.nodes.find($=>$.id===m)??k?.nodes[0],_=V||r;function Y(){Me.current++,Ae($=>$+1)}O.current=u&&(g.id||g.name||g.nodes.length);function le($){w($?.nodes[0]?.id??""),x(Yt()),I(null),R(""),H(null),ae(""),fe(""),xe("")}function ye($){let me=$?p.workflows.find(Ke=>Ke.id===$):{name:"",nodes:[],edges:[]};h(me),S(!$),le(me),$&&c?.($)}function q($){if(u&&(g.id||g.name||g.nodes.length))return H({id:$});ye($)}function K($){_||(S(!0),h({...k,...$}),ae(""),fe(""))}function oe(){let $="node-"+crypto.randomUUID(),me={id:$,title:"\u8282\u70B9 "+(k.nodes.length+1),ownerId:t.find(Ke=>Ke.id===e.leadId)?.id??t[0]?.id??"",criteria:"",join:"all"};K({nodes:[...k.nodes,me]}),w($),R("")}function Pe($){K({nodes:k.nodes.map(me=>me.id===P.id?{...me,...$}:me)})}function Be(){let $=k.nodes.filter(me=>me.id!==P.id);K({nodes:$,edges:k.edges.filter(me=>me.from!==P.id&&me.to!==P.id)}),w($[0]?.id??""),j()}function j(){x(Yt()),I(null),R("")}function ee($){u||K({});let me=k.edges[$];x({...Yt(),...me}),I($),R(""),ae("")}function ve($){M?(x({...Yt(),from:M,to:$}),R(""),ae("")):w($)}function St(){let $=k.edges.filter((Ze,it)=>it!==E),me=qp(k.nodes,$,v);if(me)return ae(me);let{from:Ke,to:Ye,when:Xe}=v,Nt={from:Ke,to:Ye,when:Xe,...Xe==="accepted"?{}:{value:v.value.trim()}};K({edges:E===null?[...$,Nt]:k.edges.map((Ze,it)=>it===E?Nt:Ze)}),j()}async function mn($,me,Ke){if(!Ne.current){Ne.current=!0,te(!0),fe(""),ae("");try{let Ye={action:$,teamId:C,...me},Xe=await Ge.begin(Ye),Nt=await a.dispatch({...Ye,requestId:Xe.id});if(Ge.complete(Xe),!ge.current)return;Ke(Nt),Y(),n()}catch(Ye){ge.current&&(ae(Ye.message||String(Ye)),Y())}finally{Ne.current=!1,ge.current&&te(!1)}}}function Yn(){if(!k.name.trim())return ae("\u8BF7\u8F93\u5165\u5DE5\u4F5C\u6D41\u540D\u79F0\u3002");if(!k.nodes.length)return ae("\u8BF7\u81F3\u5C11\u6DFB\u52A0\u4E00\u4E2A\u8282\u70B9\u3002");let $=k.nodes.find(Ze=>!Ze.title.trim()||!Ze.criteria.trim()||!t.some(it=>it.id===Ze.ownerId));if($)return w($.id),ae("\u8BF7\u586B\u5199\u6240\u9009\u8282\u70B9\u7684\u540D\u79F0\u3001\u8D1F\u8D23\u4EBA\u548C\u9A8C\u6536\u6807\u51C6\u3002");if(v.from||v.to||E!==null)return ae("\u8BF7\u5148\u5E94\u7528\u6216\u53D6\u6D88\u6B63\u5728\u7F16\u8F91\u7684\u8FDE\u7EBF\u3002");let{id:me,revision:Ke,name:Ye,nodes:Xe,edges:Nt}=k;mn("workflow.save",{...me?{id:me,expectedRevision:Ke}:{},name:Ye.trim(),nodes:Xe,edges:Nt},Ze=>{h(Ze),b(it=>({workflows:[Ze,...(it?.workflows??[]).filter(hn=>hn.id!==Ze.id)],runs:it?.runs??[]})),S(!1),fe("\u5DF2\u4FDD\u5B58\u5DE5\u4F5C\u6D41 v"+Ze.revision),c?.(Ze.id)})}function qt(){let{id:$,revision:me}=k;mn("workflow.run",{id:$,expectedRevision:me},Ke=>{b(Ye=>({workflows:Ye.workflows,runs:[Ke,...Ye.runs.filter(Xe=>Xe.id!==Ke.id)]})),xe(Ke.id),fe("\u5DF2\u542F\u52A8\u5DE5\u4F5C\u6D41 v"+me),c?.($,Ke.id)})}function Qt($){b(me=>({workflows:[$,...(me?.workflows??[]).filter(Ke=>Ke.id!==$.id)],runs:me?.runs??[]})),O.current||Ne.current?H({id:$.id}):(h($),S(!1),le($),c?.($.id)),Y()}let ft={disabled:_},fn=()=>[yt("","\u8BF7\u9009\u62E9"),...k.nodes.map($=>yt($.id,$.title||"\u672A\u547D\u540D\u8282\u70B9"))],ht=u&&y&&y.revision!==k.revision;function xt($,me){u||K({}),x({...v,[$]:me}),ae(""),R("")}return(0,W.createElement)("section",{className:"gb-section gb-stack gb-workflows","aria-label":"\u5DE5\u4F5C\u6D41"},(0,W.createElement)("style",null,Jc),(0,W.createElement)("div",{className:"gb-sectionhead"},(0,W.createElement)("h2",null,"\u5DE5\u4F5C\u6D41"),pt(Re("\u65B0\u5EFA\u5DE5\u4F5C\u6D41",()=>q(""),{disabled:_||!p||!t.length}),k?.id&&Re("\u8FD0\u884C\u5DE5\u4F5C\u6D41",qt,{className:"gb-primary",disabled:_||u||!!v.from||!!v.to}))),(0,W.createElement)("fieldset",{className:"gb-flow-files",disabled:_},(0,W.createElement)(Kc,{teamId:C,bots:t,workflow:p?.workflows.find($=>$.id===k?.id),client:a,onImported:Qt})),ie&&(0,W.createElement)("div",{className:"gb-alert",role:"alert"},ie," ",Re("\u91CD\u65B0\u52A0\u8F7D",Y)),!p&&!ie&&$t("\u6B63\u5728\u8BFB\u53D6\u5DE5\u4F5C\u6D41\u2026"),p&&!k&&$t(t.length?"\u8FD8\u6CA1\u6709\u4FDD\u5B58\u7684\u5DE5\u4F5C\u6D41\u3002":"\u5728 Bot \u8BBE\u7F6E\u4E2D\u521B\u5EFA Bot \u540E\u5373\u53EF\u5206\u914D\u5DE5\u4F5C\u6D41\u8282\u70B9\u3002"),p?.workflows.length>0&&je("\u9009\u62E9\u5DE5\u4F5C\u6D41",(0,W.createElement)("select",{value:k?.id||"",disabled:V,onChange:$=>q($.target.value)},!k?.id&&yt("","\u65B0\u5DE5\u4F5C\u6D41"),p.workflows.map($=>yt($.id,$.name)))),z&&(0,W.createElement)("div",{className:"gb-alert",role:"alert"},"\u653E\u5F03\u672A\u4FDD\u5B58\u7684\u66F4\u6539\uFF1F",pt(Re("\u653E\u5F03\u66F4\u6539",()=>ye(z.id)),Re("\u7EE7\u7EED\u7F16\u8F91",()=>H(null)))),k&&(0,W.createElement)("div",{className:"gb-stack"},je("\u5DE5\u4F5C\u6D41\u540D\u79F0",(0,W.createElement)("input",{...ft,value:k.name,onChange:$=>K({name:$.target.value})})),(0,W.createElement)("div",{className:"gb-sectionhead"},(0,W.createElement)("h3",null,"\u8282\u70B9\u4E0E\u8FDE\u7EBF"),Re("\u6DFB\u52A0\u8282\u70B9",oe,{disabled:_||!t.length})),M&&pt((0,W.createElement)("p",{role:"status"},"\u8BF7\u9009\u62E9\u8FDE\u7EBF\u7684\u7EC8\u70B9\u8282\u70B9\u3002"),Re("\u53D6\u6D88\u9009\u62E9",j)),(0,W.createElement)(Yc,{nodes:k.nodes,edges:k.edges,selected:P?.id,bots:t,picking:M,onNode:ve,onEdge:ee,disabled:V}),P&&(0,W.createElement)("div",{className:"gb-flow-panel"},je("\u8282\u70B9\u540D\u79F0",(0,W.createElement)("input",{...ft,value:P.title,onChange:$=>Pe({title:$.target.value})})),je("\u8D1F\u8D23\u4EBA",(0,W.createElement)("select",{...ft,value:P.ownerId,onChange:$=>Pe({ownerId:$.target.value})},t.map($=>yt($.id,$.name)))),je("\u9A8C\u6536\u6807\u51C6",(0,W.createElement)("textarea",{...ft,value:P.criteria,rows:2,onChange:$=>Pe({criteria:$.target.value})})),je("\u6C47\u5408\u6761\u4EF6",(0,W.createElement)("select",{...ft,value:P.join??"all",onChange:$=>Pe({join:$.target.value})},Object.entries(Fp).map(([$,me])=>yt($,me)))),pt(Re("\u4ECE\u6B64\u8282\u70B9\u8FDE\u7EBF",()=>{u||K({}),j(),R(P.id),x({...Yt(),from:P.id})},{disabled:_||k.nodes.length<2}),Re("\u5220\u9664\u8282\u70B9",Be,{disabled:_,className:"gb-danger"}))),k.nodes.length>1&&(0,W.createElement)("div",{className:"gb-stack gb-flow-links"},(0,W.createElement)("h3",null,"\u8FDE\u7EBF"),k.edges.length>0&&(0,W.createElement)("ul",{className:"gb-flow-edge-list"},k.edges.map(($,me)=>{let Ke=Ye=>k.nodes.find(Xe=>Xe.id===Ye)?.title||"\u672A\u547D\u540D\u8282\u70B9";return(0,W.createElement)("li",{key:$.from+"/"+$.to},Re(Ke($.from)+" \u2192 "+Ke($.to)+" \xB7 "+Uo[$.when]+($.value?" "+$.value:""),()=>ee(me),{disabled:_,"aria-pressed":E===me}))})),(0,W.createElement)("div",{className:"gb-flow-panel"},je("\u8D77\u70B9",(0,W.createElement)("select",{...ft,value:v.from,onChange:$=>xt("from",$.target.value)},fn())),je("\u7EC8\u70B9",(0,W.createElement)("select",{...ft,value:v.to,onChange:$=>xt("to",$.target.value)},fn())),je("\u8FDE\u7EBF\u6761\u4EF6",(0,W.createElement)("select",{...ft,value:v.when,onChange:$=>xt("when",$.target.value)},Object.entries(Uo).map(([$,me])=>yt($,me)))),v.when!=="accepted"&&je("\u5339\u914D\u6587\u672C",(0,W.createElement)("input",{...ft,value:v.value,onChange:$=>xt("value",$.target.value)})),pt(Re(E===null?"\u6DFB\u52A0\u8FDE\u7EBF":"\u66F4\u65B0\u8FDE\u7EBF",St,{disabled:_||!v.from||!v.to}),E!==null&&Re("\u5220\u9664\u8FDE\u7EBF",()=>{K({edges:k.edges.filter(($,me)=>me!==E)}),j()},{disabled:_}),(E!==null||v.from||v.to)&&Re("\u53D6\u6D88\u8FDE\u7EBF\u7F16\u8F91",j,{disabled:V})))),ht&&(0,W.createElement)("div",{className:"gb-alert",role:"alert"},"\u5DE5\u4F5C\u6D41\u5DF2\u88AB\u66F4\u65B0\u3002",Re("\u8F7D\u5165\u6700\u65B0\u7248\u672C",()=>q(y.id))),Z&&(0,W.createElement)("p",{className:"gb-alert",role:"alert"},Z),ne&&(0,W.createElement)("p",{role:"status"},ne),u&&pt(Re("\u4FDD\u5B58\u5DE5\u4F5C\u6D41",Yn,{className:"gb-primary",disabled:_||ht}),k.id&&Re("\u64A4\u9500\u66F4\u6539",()=>ye(k.id),{disabled:V})),k.id&&!u&&(0,W.createElement)("details",null,(0,W.createElement)("summary",null,"\u4ECE CI \u8FD0\u884C \xB7 v"+k.revision),(0,W.createElement)("code",{className:"gb-flow-command"},"godbot run --workflow "+k.id+" --revision "+k.revision+" --wait")),k.id&&(0,W.createElement)(Wp,{key:k.id,runs:p?.runs??[],workflow:k,tasks:o,activeId:Oe,onTask:s,onSelect:$=>{xe($),c?.(k.id,$)}})))}var We=_e(Ue(),1);var Gp={none:"\u672A\u5171\u4EAB",view:"\u67E5\u770B",chat:"\u804A\u5929\u548C\u4E0A\u4F20",manage:"\u7BA1\u7406\u4E0E\u5BA1\u6279"};function Xc({team:e,client:t}){let[o,a]=(0,We.useState)(null),[n,r]=(0,We.useState)(""),[s,i]=(0,We.useState)(""),[d,c]=(0,We.useState)(!1),p=(u,S={})=>t.dispatch({action:"automation.people."+u,teamId:e.id,...S});async function b(){a(await p("list"))}async function g(u,S){c(!0),i(""),r("");try{let m=await p(u,S);m.url&&r(m.url),await b()}catch(m){i(m.message)}finally{c(!1)}}let h=u=>(0,We.createElement)("form",{key:u.id+JSON.stringify(u.permissions),className:"gb-form",onSubmit:S=>{S.preventDefault();let m=new FormData(S.currentTarget),w=[...m].filter(([v,x])=>v!=="oidcEmail"&&x!=="none");g("permissions",{id:u.id,revision:u.revision??0,permissions:Object.fromEntries(w),...o.sso?{oidcEmail:m.get("oidcEmail")}:{}})}},(0,We.createElement)("h4",null,u.name),...o.resources.map(S=>je(S.name+" \xB7 "+{native:"\u539F\u751F",bot:"Bot",room:"\u7FA4"}[S.kind],(0,We.createElement)("select",{name:S.id,defaultValue:u.permissions[S.id]||"none"},...Object.entries(Gp).map(([m,w])=>(0,We.createElement)("option",{key:m,value:m},w))))),(0,We.createElement)("button",{type:"submit",disabled:d},"\u4FDD\u5B58\u6743\u9650"),o.sso&&je("\u7EC4\u7EC7\u8D26\u53F7\u90AE\u7BB1",(0,We.createElement)("input",{type:"email",name:"oidcEmail",defaultValue:u.oidcEmail??""})),Re("\u751F\u6210\u65B0\u8BBE\u5907\u9080\u8BF7",()=>{g("invite",{id:u.id})},{disabled:d}),Re("\u64A4\u9500\u8BE5\u7528\u6237",()=>{g("revoke",{id:u.id})},{disabled:d}));return(0,We.createElement)("details",{className:"gb-card",onToggle:u=>{u.currentTarget.open?b().catch(S=>i(S.message)):r("")}},(0,We.createElement)("summary",null,"\u591A\u4EBA\u5171\u4EAB\u4E0E\u5BA1\u8BA1"),(0,We.createElement)("p",null,"\u6309\u4EBA\u9009\u62E9\u53EF\u89C1\u4F1A\u8BDD\u3002\u5171\u4EAB\u540E\uFF0C\u8BE5\u4F1A\u8BDD\u5DF2\u6709\u7684\u6D88\u606F\u3001\u4EFB\u52A1\u8BC1\u636E\u548C\u9644\u4EF6\u4E5F\u53EF\u8BFB\u53D6\u3002"),s&&(0,We.createElement)("p",{role:"alert",className:"gb-error"},s),(0,We.createElement)("form",{className:"gb-form",onSubmit:u=>{u.preventDefault();let S=new FormData(u.currentTarget);g("invite",{name:S.get("name"),email:S.get("email")})}},je("\u7528\u6237\u540D\u79F0",(0,We.createElement)("input",{name:"name",required:!0,maxLength:100})),o?.sso&&je("\u7EC4\u7EC7\u8D26\u53F7\u90AE\u7BB1",(0,We.createElement)("input",{name:"email",type:"email",placeholder:"\u53EF\u9009"})),(0,We.createElement)("button",{type:"submit",disabled:d},"\u521B\u5EFA\u4E2A\u4EBA\u9080\u8BF7")),n&&(0,We.createElement)("div",{role:"status","data-sensitive":!0},(0,We.createElement)("p",null,"\u4E2A\u4EBA\u9080\u8BF7\u53EF\u7528\u4E00\u6B21\uFF0C15 \u5206\u949F\u5185\u6709\u6548\u3002"),(0,We.createElement)("code",null,n)),...(o?.people??[]).filter(u=>!u.revoked).map(h),!!o?.audit.length&&(0,We.createElement)("details",null,(0,We.createElement)("summary",null,"\u64CD\u4F5C\u8BB0\u5F55"),(0,We.createElement)("ul",null,...o.audit.map(u=>(0,We.createElement)("li",{key:u.id},u.createdAt+" \xB7 "+(o.people.find(S=>S.id===u.actor)?.name??u.actor)+" \xB7 "+u.action+(u.resource?" \xB7 "+u.resource:""))))))}function Vp(e){let[t,o]=(0,ze.useState)(null),[a,n]=(0,ze.useState)(""),[r,s]=(0,ze.useState)(null),[i]=(0,ze.useState)(()=>{try{return Rt(window.sessionStorage)}catch{return Rt()}}),[d,c]=(0,ze.useState)([]),p=(0,ze.useRef)(0),b=(0,ze.useRef)(new Set),g=(0,ze.useRef)(!1),h=(0,ze.useCallback)(async()=>{let S=++p.current;try{let m=await e.dispatch({action:"team-workspace.management"});if(!m?.workspace?.id||!Array.isArray(m.bots)||!Array.isArray(m.tasks))throw new Error("\u5C1A\u672A\u53D6\u5F97 Bot \u56E2\u961F\u7684\u4EFB\u52A1\u677F\u3002");g.current&&S===p.current&&(o(m),n(""))}catch(m){g.current&&S===p.current&&n(m.message||String(m))}},[e]);(0,ze.useEffect)(()=>{g.current=!0;let S,m=!1,w=async()=>{await h(),m||(S=setTimeout(w,document.hidden?8e3:1300))},v=()=>{document.hidden||h()};return w(),document.addEventListener("visibilitychange",v),()=>{g.current=!1,m=!0,p.current++,clearTimeout(S),document.removeEventListener("visibilitychange",v)}},[h]);let u=async(S,m)=>{let w=`${S.action}/${S.taskId??S.id??S.ownerId??""}`;if(b.current.has(w))return{ok:!1};b.current.add(w),c([...b.current]),s(null);let v;try{let x=await i.begin(S);v=await e.dispatch({...S,requestId:x.id}),i.complete(x)}catch(x){return g.current&&s({message:x.message||String(x),retry:()=>u(S,m)}),{ok:!1}}finally{g.current&&await h(),b.current.delete(w),g.current&&c([...b.current])}return g.current&&m?.(v),{ok:!0,value:v}};return{data:t,refresh:h,run:u,offline:a,error:r,clearError:()=>s(null),pending:d.length>0}}function Zc({client:e,actions:t,page:o,focus:a,readOnly:n}){let{data:r,run:s,refresh:i,pending:d,error:c,offline:p,clearError:b}=Vp(e),g=r?.workspace,h=r?.bots??[],u=!!(n||r?.readOnly),S=w=>t.openWorkBoard({taskId:w});function m(w){t.closeSettings(),t.openSession(w.id)}return(0,ze.createElement)("div",{className:"gb-task-settings gb-stack"},(0,ze.createElement)("div",{className:"gb-row gb-task-toolbar"},o==="tasks"&&(0,ze.createElement)("button",{type:"button",className:"bt-soft bt-soft-sm",onClick:()=>t.openWorkBoard(a?.taskId?{taskId:a.taskId}:{})},"\u6253\u5F00\u5DE5\u4F5C\u770B\u677F"),(0,ze.createElement)("button",{type:"button",className:"bt-soft bt-soft-sm",onClick:i},"\u5237\u65B0"),o==="tasks"&&!u&&(0,ze.createElement)("button",{type:"button",className:"bt-send bt-soft-sm",onClick:()=>t.openSettings("automation",{kind:"workflow"})},"\u5B89\u6392\u5DE5\u4F5C\u6D41")),p&&(0,ze.createElement)("div",{className:"gb-alert",role:"status"},"\u8FDE\u63A5\u4E2D\u65AD\uFF0C\u6B63\u5728\u91CD\u8BD5 \xB7 "+p),c&&(0,ze.createElement)("div",{className:"gb-alert",role:"alert"},(0,ze.createElement)("span",null,c.message),pt(Re("\u91CD\u8BD5\u539F\u8BF7\u6C42",c.retry),Re("\u5173\u95ED",b))),g?o==="limits"?!u&&(0,ze.createElement)(Uc,{client:e,bots:h,models:r.dshModels??[]}):(0,ze.createElement)("div",{className:"gb-stack"},(0,ze.createElement)(Li,{workspace:g,bots:h,tasks:r.tasks,run:s,pending:d,readOnly:u,focusTask:a,openBot:m}),(0,ze.createElement)(Qc,{key:JSON.stringify([a?.workflowId,a?.workflowRunId]),workspace:g,bots:h,tasks:r.tasks,client:e,refresh:i,readOnly:u,focusWorkflowId:a?.workflowId,focusRunId:a?.workflowRunId,onTask:S,onLocate:(w,v)=>t.locationRoute?.navigate(_a("tasks",{workflowId:w,workflowRunId:v}))}),!u&&(0,ze.createElement)(qc,{client:e,team:g}),!u&&(0,ze.createElement)(Xc,{client:e,team:g})):$t("\u6B63\u5728\u8BFB\u53D6 Bot \u56E2\u961F\u2026"))}function qo(e){return Object.values(e.sessions.list.getSnapshot().byId??{}).find(t=>t?.retainedBy?.mainView>0)?.id}function ed({current:e,onEmpty:t,waitMs:o,schedule:a=setTimeout,cancel:n=clearTimeout}){let r,s,i=0,d=!1;function c(){n(s),s=void 0,r=void 0}function p(b){return!d&&(!r||b===r.target)}return{open(b,g,h){if(d)return;let u=++i,S=()=>!d&&i===u,m=e(),w=r?.target===b;c(),(m!==b||w||h!==void 0)&&(r={from:m,target:b});let v=E=>{throw S()&&(c(),h!==void 0&&e()==null&&t(b)),E},x=()=>{if(S()){r&&(s=a(()=>{!S()||!r||(c(),e()==null&&t(b))},o));try{g(b)}catch(E){v(E)}}};return h===void 0?x():h().then(E=>(x(),E),v)},observe(b){r&&b!=null&&b!==r.from&&b!==r.target&&(i+=1,c())},async recover(b,g){let h=e();if(!p(h))return;let u=i;g&&await g(),p(h)&&i===u&&e()===h&&b()},dispose(){d=!0,c()}}}var Hp=new Map([["local-claude-code","Claude Code"],["local-codex-cli","Codex"],["local-antigravity","Antigravity"],["local-opencode","OpenCode"]]),Wo=new Set(["model","effort","permissions"]),Kp=3e4,Go=new WeakMap,td="godbot:bot-goal";function nd(e,t,o,{goalFace:a}={}){let n=new Map,r;try{r=globalThis.sessionStorage}catch{}let s=Rt(r),i=new Map,d=new Map;function c(w){let v=e.getSnapshot(),x=v.byId?.[w.sessionId];if(v.readOnly||!x||v.roomsById?.[w.sessionId]||(x.sessionId??x.id)!==w.sessionId)return;let E=x.model??x.appliedModel??v.defaultModel,I=typeof E=="string"?E.split("/")[0]:void 0,M=Hp.get(I);if(M)return{botId:x.id,agent:M,route:I,key:JSON.stringify([x.id,w.sessionId,E,x.workDir,v.workspace])}}function p(w){let v=n.get(w.botId);return v?.key===w.key&&v.expires>Date.now()||(v={key:w.key,expires:1/0},n.set(w.botId,v),v.ready=Promise.resolve().then(()=>o.slashCommands({botId:w.botId})).then(x=>(x=x.filter(E=>E.name!=="goal"),v.commands=x,v.expires=Date.now()+Kp,x),x=>{throw n.get(w.botId)===v&&n.delete(w.botId),x})),v}function b(w,v){if(c(w)?.key!==v.key)throw new Error("Bot \u7684\u8FD0\u884C\u8BBE\u7F6E\u6216\u5BF9\u8BDD\u5DF2\u5207\u6362\uFF0C\u8BF7\u91CD\u65B0\u9009\u62E9\u547D\u4EE4\u3002")}function g(w,v,x){let E=x.name;return{name:E,token:"/"+E+" ",hint:x.inputHint||x.description,async submit(I,M,R){if(b(w,v),R?.length)throw new Error("\u8BF7\u5C06\u9644\u4EF6\u4F5C\u4E3A\u5355\u72EC\u7684\u6D88\u606F\u53D1\u9001\uFF0C\u539F\u751F\u547D\u4EE4\u4EC5\u63A5\u6536\u6587\u672C\u3002");if(x.kind==="terminal")return Wo.has(E)&&!I.trim()?(t.openBotDetails(v.botId),{kind:"success"}):E==="status"&&!I.trim()?(t.showDetails(w.sessionId),{kind:"success"}):{kind:"error",text:Wo.has(E)?`\u8BF7\u4F7F\u7528 /${E} \u6253\u5F00\u8FD9\u4E2A Bot \u7684\u8BBE\u7F6E\u5E76\u9009\u62E9\u503C\u3002`:`/${E} \u9700\u8981\u5728 ${v.agent} \u7EC8\u7AEF\u4E2D\u4F7F\u7528\u3002`};let z={botId:v.botId,sessionId:w.sessionId,expectedRoute:v.route,name:E,args:I},H=await s.begin(z);return await o.runSlash({...z,requestId:H.id}),s.complete(H),{kind:"success"}}}}async function h(w,v){let x=i.get(w.sessionId),E=x&&a?.(),{token:I="goal",...M}=E??{},R=E?await x.resolveClaim("/"+I,v).catch(()=>{}):void 0;if(R===void 0){d.delete(w.sessionId);return}return d.set(w.sessionId,R),{...M,name:"goal",value:td}}let u=(w,v)=>w?.find(x=>"/"+x.name===v),S=(w,v)=>v==="/goal"&&e.getSnapshot().byId?.[w.sessionId]!==void 0;async function m(w,v,x){let E=c(w);if(!E||!v?.startsWith("/")||v.length<2||S(w,v))return;let I=await p(E).ready;x?.throwIfAborted(),b(w,E);let M=u(I,v);if(M)return g(w,E,M)}return{trigger:"/",name:"godbot-native-agent",order:-100,showGroupTitle:!1,usesHostGoal:S,accepts:w=>!!c(w),attach(w,v){return i.set(w,v),()=>{i.get(w)===v&&(i.delete(w),d.delete(w))}},async candidates(w,{position:v,query:x,signal:E}){let I=c(w);if(!I||v!=="leading")return[];let[M,R]=await Promise.all([p(I).ready,x===""?h(w,E):void 0]);if(E?.throwIfAborted(),c(w)?.key!==I.key)return[];let z=x.toLowerCase(),H=M.filter(te=>te.name.toLowerCase().includes(z));if(z){let te=({name:Z})=>Z.toLowerCase()===z?0:Z.toLowerCase().startsWith(z)?1:2;H.sort((Z,ae)=>te(Z)-te(ae))}let V=H.map(te=>{let Z=te.kind!=="terminal"?"":Wo.has(te.name)?"Bot \u8BBE\u7F6E":te.name==="status"?"\u4F1A\u8BDD\u72B6\u6001":"CLI \u7EC8\u7AEF";return{name:"/"+te.name,section:I.agent,value:I.key,description:[Z,te.description].filter(Boolean).join(" \xB7 "),hint:te.inputHint}});return R?[R,...V]:V},onPick({action:w,session:v,candidate:x}){if(w==="drill")return;if(x.value===td){let R=d.get(v.sessionId);return R?{claim:R}:void 0}let E=c(v);if(!E||x.value!==E.key)return;let I=n.get(E.botId),M=I?.key===E.key&&u(I.commands,x.name);if(M)return{claim:g(v,E,M)}},matchSpace(w,v){let x=c(w);if(!x)return;let E=n.get(x.botId),I=E?.key===x.key&&u(E.commands,v);if(I)return{claim:g(w,x,I)}},async matchEnter(w,v,x,E){let I=await m(w,v.trim().split(/\s/u,1)[0],x);if(I){if(E?.attachments>0)throw new Error("\u8BF7\u5C06\u9644\u4EF6\u4F5C\u4E3A\u5355\u72EC\u7684\u6D88\u606F\u53D1\u9001\uFF0C\u539F\u751F\u547D\u4EE4\u4EC5\u63A5\u6536\u6587\u672C\u3002");return{claim:I}}},matchClaim:m}}function od(e,t,o){if(!e)return;let a=Go.get(e);if(a?.source===t)return a.count++,a.release;let n={sessionId:o},r=t.attach?.(o,e),s=e.adjudicate,i=e.resolveClaim,d=e.arbitrate,c=async(m,w,v)=>await t.matchEnter(n,m,w,v)??s.call(e,m,w,v),p=async(m,w)=>await t.matchClaim(n,m,w)??i.call(e,m,w);e.adjudicate=c,e.resolveClaim=p;let b=e.menu?.getSnapshot(),g=!1,h=e.menu?.subscribe(()=>{let m=e.menu.getSnapshot();!m.open||m.generation!==b?.generation?g=!1:m.groups===b.groups&&m.highlight!==b.highlight&&(g=!0);let w=m.groups.find(x=>x.source===t.name),v=b?.groups.some(x=>x.source===t.name&&x.status==="pending");b=m,!g&&v&&w?.status==="ready"&&w.items.length&&m.highlight?.source!==t.name&&e.hover(t.name,0)}),u=(m,w)=>{if(!w&&b?.open&&b.hit?.position==="leading"&&(m==="enter"||m==="tab")){if(m==="enter"&&!g&&t.usesHostGoal(n,"/"+b.hit.query))return"pass";let v=b.groups.find(x=>x.source===t.name);if(!g&&v?.status==="pending"&&t.accepts(n))return"consumed";if(m==="enter"&&b.highlight?.source===t.name&&v?.items[b.highlight.index]?.name==="/"+b.hit.query)return"pass"}return d.call(e,m,w)};d&&(e.arbitrate=u);let S={source:t,count:1,release(){--S.count>0||(h?.(),r?.(),e.adjudicate===c&&(e.adjudicate=s),e.resolveClaim===p&&(e.resolveClaim=i),e.arbitrate===u&&(e.arbitrate=d),Go.delete(e))}};return Go.set(e,S),S.release}var ad=`.gb-automation, .gb-auto-list-view, .gb-auto-editor, .gb-auto-fields, .gb-auto-detail, .gb-auto-history, .gb-auto-issued {
  display: grid;
  align-content: start;
  gap: 14px;
  min-width: 0;
}
.gb-automation { container: automation / inline-size; font-size: 13px; line-height: 1.45; }
.gb-automation :is(h3, h4, p) { margin: 0; }
.gb-automation :is(h3, h4, strong, code, .gb-auto-actions, .gb-auto-error, .bt-set-hint) { overflow-wrap: anywhere; }
.gb-automation .bt-set-hint { color: var(--bt-ink-2); }
.gb-automation button:focus-visible { outline: 2px solid var(--bt-accent); outline-offset: 2px; }
.gb-automation .bt-soft-sm { max-width: 100%; min-height: 32px; height: auto; padding-block: 5px; white-space: normal; }
.gb-auto-notice, .gb-auto-confirm {
  padding: 10px 12px;
  border-radius: 9px;
  background: var(--bt-accent-soft);
  color: var(--bt-ink);
}
.gb-auto-confirm { background: var(--bt-danger-soft); }
.gb-auto-confirm > span { flex: 1 1 230px; }
.gb-auto-toolbar, .gb-auto-actions, .gb-auto-filters {
  display: flex;
  align-items: center;
  flex-wrap: wrap;
  gap: 8px;
}
.gb-auto-toolbar { justify-content: space-between; }
.gb-auto-filters {
  gap: 2px;
  padding: 3px;
  border-radius: 10px;
  background: var(--bt-bubble);
}
.gb-auto-filters button {
  border: 0;
  border-radius: 7px;
  background: transparent;
  padding: 6px 9px;
  font: inherit;
  font-weight: 500;
  color: var(--bt-ink-2);
  cursor: pointer;
}
.gb-auto-filters button:hover { background: var(--bt-hover); }
.gb-auto-filters button[aria-pressed=true] { background: var(--bt-nav-thumb-bg); box-shadow: var(--bt-nav-thumb-shadow); color: var(--bt-ink); }
.gb-auto-new { display: inline-flex; align-items: center; gap: 5px; }
.gb-auto-new svg, .gb-auto-chevron svg { width: 14px; height: 14px; }
.gb-auto-list { overflow: hidden; }
.gb-auto-row {
  display: grid;
  grid-template-columns: auto minmax(0, 1fr) auto auto auto;
  gap: 11px;
  align-items: center;
  justify-content: stretch;
  width: 100%;
  border: 0;
  border-radius: 0;
  background: transparent;
  box-shadow: none;
  padding: 12px 14px;
  font: inherit;
  color: var(--bt-ink);
  text-align: left;
  white-space: normal;
  cursor: pointer;
}
.gb-auto-row:hover, .gb-auto-row[aria-expanded=true] { background: var(--bt-hover); }
.gb-automation .gb-auto-row:focus-visible { outline-offset: -3px; }
.gb-auto-row-main { display: grid; grid-template-columns: minmax(0, 1fr); gap: 3px; min-width: 0; }
.gb-auto-row-main .bt-set-hint, .gb-auto-text { overflow-wrap: anywhere; white-space: pre-wrap; }
.gb-auto-icon {
  display: grid;
  place-items: center;
  width: 30px;
  height: 30px;
  border-radius: 8px;
  background: var(--bt-hover);
  color: var(--bt-ink-2);
}
.gb-auto-icon svg { width: 16px; height: 16px; }
.gb-auto-state, .gb-auto-next { font-size: 12px; color: var(--bt-ink-2); }
.gb-auto-state {
  justify-self: start;
  border-radius: 99px;
  padding: 2px 8px;
  background: var(--bt-hover);
  font-weight: 500;
}
.gb-auto-state:is([data-state=active], [data-state=scheduled]) {
  color: var(--bt-ink);
  background: var(--bt-accent-soft);
}
.gb-auto-state[data-state=overdue] { background: var(--bt-danger-soft); }
.gb-auto-state[data-state=overdue], .gb-auto-error { color: var(--bt-danger); }
.gb-auto-next { text-align: right; font-variant-numeric: tabular-nums; }
.gb-auto-chevron { grid-column: -2; color: var(--bt-ink-3); line-height: 0; }
.gb-auto-row[aria-expanded=true] .gb-auto-chevron { transform: rotate(90deg); }
.gb-auto-detail { padding: 13px 14px 15px; border-top: 1px solid var(--bt-line); }
.gb-auto-history { gap: 9px; border-top: 1px solid var(--bt-line); padding-top: 10px; }
.gb-auto-history ol { display: grid; gap: 9px; margin: 0; padding: 0; list-style: none; }
.gb-auto-history li { display: grid; gap: 6px; min-width: 0; }
.gb-auto-history li + li { border-top: 1px solid var(--bt-line); padding-top: 9px; }
.gb-auto-history time { font-variant-numeric: tabular-nums; color: var(--bt-ink-2); }
.gb-auto-empty { display: grid; justify-items: center; gap: 8px; padding: 28px 16px; color: var(--bt-ink-2); text-align: center; }
.gb-auto-empty svg { width: 22px; height: 22px; color: var(--bt-ink-3); }
.gb-auto-editor, .gb-auto-issued { padding: 15px; }
.gb-auto-editor > *, .gb-auto-issued > *, .gb-auto-empty > * { border-top: 0; }
.gb-auto-editor h3 { font-size: 15px; }
.gb-auto-fields, .gb-auto-days { border: 0; margin: 0; padding: 0; }
.gb-auto-grid { display: grid; grid-template-columns: repeat(2, minmax(0, 1fr)); gap: 12px; align-items: start; }
.gb-auto-field { display: grid; gap: 5px; min-width: 0; }
.gb-auto-field > span, .gb-auto-days legend { color: var(--bt-ink-2); }
.gb-auto-field :is(input, select, textarea) { box-sizing: border-box; width: 100%; min-width: 0; max-width: 100%; }
.gb-auto-days { grid-column: 1 / -1; display: flex; flex-wrap: wrap; gap: 6px; min-width: 0; }
.gb-auto-days legend { padding: 0 0 6px; }
.gb-auto-days label, .gb-auto-check { display: inline-flex; align-items: center; gap: 6px; cursor: pointer; }
.gb-auto-days label { min-height: 34px; padding: 0 9px; border-radius: 8px; background: var(--bt-hover); }
.gb-auto-days label:has(:checked) { background: var(--bt-accent-soft); }
.gb-auto-days input, .gb-auto-check input { margin: 0; accent-color: var(--bt-accent); }
.gb-auto-editor .gb-auto-footer { justify-content: flex-end; padding-top: 12px; border-top: 1px solid var(--bt-line); }
.gb-auto-issued button { justify-self: start; }
.gb-auto-chat-chip {
  display: inline-grid;
  place-items: center;
  flex: none;
  box-sizing: border-box;
  width: 32px;
  height: 32px;
  padding: 0;
  border: 1px solid var(--bt-line);
  border-radius: 50%;
  background: var(--bt-hover);
  color: var(--bt-ink-2);
  cursor: pointer;
}
.gb-auto-chat-chip:hover, .gb-auto-chat-chip[aria-expanded=true] {
  color: var(--bt-ink);
  border-color: var(--bt-line-2);
}
.gb-auto-chat-chip > svg { width: 18px; height: 18px; }
@container automation (max-width: 28rem) {
  .gb-auto-grid { grid-template-columns: minmax(0, 1fr); }
  .gb-auto-toolbar .gb-auto-new { margin-left: auto; }
  .gb-automation :is(.bt-soft-sm, .gb-auto-days label, .gb-auto-check, .gb-auto-field input, .gb-auto-field select) { min-height: 40px; }
  .gb-auto-filters { width: 100%; }
  .gb-auto-filters button { flex: 1 0 auto; min-height: 38px; }
  .gb-auto-footer > button { flex: 1 0 auto; }
}
@container automation (max-width: 40rem) {
  .gb-auto-row { grid-template-columns: auto minmax(0, 1fr) auto auto; gap: 5px 8px; }
  .gb-auto-next { grid-row: 2; grid-column: 2 / 4; text-align: left; }
  .gb-auto-chevron { grid-row: 1; }
}
@container automation (max-width: 24rem) {
  .gb-auto-filters { display: grid; grid-template-columns: repeat(2, minmax(0, 1fr)); }
  .gb-auto-row { grid-template-columns: auto minmax(0, 1fr) auto; }
  .gb-auto-state { grid-column: 2; }
  .gb-auto-next { grid-row: auto; grid-column: 2 / -1; }
}
`;var D=_e(Ue(),1);var sd={person:"\u4EBA\u5DE5",schedule:"\u65E5\u7A0B",workflow:"\u4EBA\u5DE5\u542F\u52A8\u5DE5\u4F5C\u6D41",ci:"CI",webhook:"Webhook",github:"GitHub",handoff:"Bot \u8F6C\u6D3E",service:"\u540E\u53F0\u670D\u52A1",unknown:"\u5F85\u786E\u8BA4",unattended:"\u65E0\u4EBA\u503C\u5B88",any:"\u5168\u90E8\u6765\u6E90"},id=({title:e,action:t=null,className:o="",children:a})=>(0,D.createElement)("section",{className:`bt-set-section ${o}`.trim()},t?(0,D.createElement)("div",{className:"bt-la-sec-head"},(0,D.createElement)("h3",null,e),t):e?(0,D.createElement)("h3",null,e):null,(0,D.createElement)("div",{className:"bt-set-card"},a)),ld=({label:e,hint:t,children:o,className:a=""})=>(0,D.createElement)("div",{className:`bt-set-row ${a}`.trim()},(0,D.createElement)("div",{className:"bt-set-copy"},(0,D.createElement)("span",null,e),t?(0,D.createElement)("span",{className:"bt-set-hint"},t):null),o?(0,D.createElement)("div",{className:"bt-set-control"},o):null);function cd(e,t,o="list"){let[a,n]=(0,D.useState)(),[r,s]=(0,D.useState)(!1),[i,d]=(0,D.useState)(""),c=(0,D.useRef)(!1),p=(0,D.useCallback)((g,h)=>e.dispatch({action:t+"."+g,...h}),[e,t]);(0,D.useEffect)(()=>{let g=!1;return p(o).then(h=>{g||n(h)},h=>{g||d(h.message)}),()=>{g=!0}},[p,o]);async function b(g,h,u){if(!c.current){c.current=!0,s(!0),d("");try{let S=await p(g,h);u?u(S,n):n(S)}catch(S){d(S.message)}finally{c.current=!1,s(!1)}}}return{busy:r,error:i,data:a,perform:b,setError:d}}var rd={title:"\u4EA4\u4ED8\u786E\u8BA4",parameters:{summary:"string"},functions:["bot-status"],view:{type:"stack",children:[{type:"text",text:"{{bot_name}} \u63D0\u4EA4\u4E86\u4EA4\u4ED8\u7ED3\u679C"},{type:"callout",text:"{{summary}}"},{type:"confirm",id:"check-deliverable",confirmLabel:"\u786E\u8BA4",cancelLabel:"\u8981\u6C42\u4FEE\u6539"}]}},gn=e=>JSON.stringify(e,null,2);function dd({client:e,roster:t,Section:o,Row:a}){let n=o??id,r=a??ld,{data:s,busy:i,error:d,setError:c,perform:p}=cd(e,"components"),[b,g]=(0,D.useState)(""),[h,u]=(0,D.useState)(()=>gn(rd)),[S,m]=(0,D.useState)(),w=s?.components.find(E=>E.name===b),v=!!t.readOnly||i||!s;function x(E){try{let I=JSON.parse(h);E==="preview"?p(E,{template:I},m):p(E,{name:b,template:I})}catch{c("\u7EC4\u4EF6\u5B9A\u4E49\u987B\u4E3A\u6709\u6548 JSON")}}return(0,D.createElement)("div",{className:"bt-settings-form"},d&&(0,D.createElement)("p",{role:"alert",className:"bt-danger",style:{margin:"0 0 12px"}},d),s&&(0,D.createElement)(n,{title:"\u4E1A\u52A1\u7EC4\u4EF6"},(0,D.createElement)(r,{label:"\u9009\u62E9\u7EC4\u4EF6",hint:"\u9009\u62E9\u5DF2\u6709\u7EC4\u4EF6\u4FEE\u6539\uFF0C\u6216\u521B\u5EFA\u65B0\u7EC4\u4EF6"},(0,D.createElement)("select",{className:"bt-select","aria-label":"\u9009\u62E9\u7EC4\u4EF6",value:w?b:"",onChange:E=>{let I=s.components.find(M=>M.name===E.target.value);g(I?.name??""),u(gn(I?.draft??rd)),m(void 0)}},(0,D.createElement)("option",{value:""},"\u65B0\u5EFA\u7EC4\u4EF6"),...s.components.map(E=>(0,D.createElement)("option",{key:E.name,value:E.name},E.name+(E.published?" \xB7 v"+E.published.version:" \xB7 \u8349\u7A3F")))))),(0,D.createElement)("form",{className:"bt-automation-form",onSubmit:E=>{E.preventDefault(),x("save")}},(0,D.createElement)(n,{title:w?"\u7F16\u8F91\u7EC4\u4EF6\u5B9A\u4E49":"\u65B0\u5EFA\u7EC4\u4EF6\u5B9A\u4E49"},(0,D.createElement)(r,{label:"\u7EC4\u4EF6\u540D\u79F0",hint:"\u5C0F\u5199\u5B57\u6BCD\u5F00\u5934\uFF0C\u652F\u6301\u5C0F\u5199\u5B57\u6BCD\u3001\u6570\u5B57\u4E0E\u8FDE\u5B57\u7B26"},(0,D.createElement)("input",{className:"bt-input","aria-label":"\u7EC4\u4EF6\u540D\u79F0",value:b,onChange:E=>g(E.target.value),required:!0,pattern:"[a-z][a-z0-9-]*",maxLength:40})),(0,D.createElement)("div",{className:"bt-set-row bt-set-paste"},(0,D.createElement)("div",{className:"bt-set-copy"},(0,D.createElement)("span",null,"\u7EC4\u4EF6\u5B9A\u4E49"),(0,D.createElement)("span",{className:"bt-set-hint"},"JSON \u683C\u5F0F\u7684\u7EC4\u4EF6\u89C6\u56FE\u4E0E\u53C2\u6570\u5B9A\u4E49")),(0,D.createElement)("textarea",{rows:12,className:"bt-input bt-input-area","aria-label":"\u7EC4\u4EF6\u5B9A\u4E49",value:h,onChange:E=>{u(E.target.value),m(void 0)},spellCheck:!1})),(0,D.createElement)("div",{className:"bt-automation-form-foot"},(0,D.createElement)("button",{type:"button",className:"bt-soft bt-soft-sm",disabled:v,onClick:()=>x("preview")},"\u9884\u89C8\u5B9A\u4E49"),(0,D.createElement)("button",{type:"submit",className:"bt-send bt-soft-sm",disabled:v},"\u4FDD\u5B58\u8349\u7A3F")),S&&(0,D.createElement)("div",{style:{padding:"12px 16px",borderTop:"0.5px solid var(--bt-line)"}},(0,D.createElement)(kr,{title:S.title,view:S.view,busy:!0})))),w&&(0,D.createElement)(n,{title:"\u53D1\u5E03\u4E0E\u6388\u6743"},(0,D.createElement)(r,{label:"\u53D1\u5E03\u72B6\u6001",hint:"\u53EA\u6709\u5DF2\u53D1\u5E03\u7684\u7EC4\u4EF6\u7248\u672C\u53EF\u5728\u4F1A\u8BDD\u6216\u5DE5\u4F5C\u6D41\u4E2D\u88AB\u6E32\u67D3"},(0,D.createElement)("span",{role:"status",className:"bt-set-hint",style:{fontWeight:600}},w.published?"\u5DF2\u53D1\u5E03 v"+w.published.version:"\u8349\u7A3F\u5F85\u53D1\u5E03")),(0,D.createElement)("div",{className:"bt-automation-form-foot"},(0,D.createElement)("button",{type:"button",className:"bt-send bt-soft-sm",disabled:v,onClick:()=>p("publish",{name:b})},"\u53D1\u5E03\u5DF2\u4FDD\u5B58\u8349\u7A3F"),w.published&&(0,D.createElement)("button",{type:"button",className:"bt-soft bt-soft-sm bt-danger",disabled:v,onClick:()=>p("unpublish",{name:b})},"\u4E0B\u67B6\u7EC4\u4EF6")),(0,D.createElement)("form",{key:gn([b,w.bots,w.allowedFunctions]),className:"bt-automation-form",onSubmit:E=>{E.preventDefault();let I=new FormData(E.currentTarget);p("grants",{name:b,bots:I.getAll("bot"),functions:I.getAll("function")})}},(0,D.createElement)("fieldset",{disabled:v,style:{border:0,padding:0,margin:0,display:"contents"}},(0,D.createElement)(r,{label:"\u5141\u8BB8\u4F7F\u7528\u7684 Bot",hint:"\u52FE\u9009\u5141\u8BB8\u8C03\u7528\u6B64\u7EC4\u4EF6\u6E32\u67D3\u5361\u7247\u7684 Bot"},(0,D.createElement)("div",{className:"bt-browser-action-list"},t.bots.map(E=>(0,D.createElement)("label",{key:E.id,className:"bt-browser-action-choice"},(0,D.createElement)("input",{type:"checkbox",name:"bot",value:E.id,defaultChecked:w.bots.includes(E.id)}),E.name)))),(0,D.createElement)(r,{label:"\u6570\u636E\u51FD\u6570\u6388\u6743",hint:"\u5141\u8BB8\u6B64\u7EC4\u4EF6\u6267\u884C\u63D2\u69FD\u66FF\u6362\u7684\u6570\u636E\u51FD\u6570"},(0,D.createElement)("div",{className:"bt-browser-action-list"},s.functions.map(E=>(0,D.createElement)("label",{key:E.id,className:"bt-browser-action-choice"},(0,D.createElement)("input",{type:"checkbox",name:"function",value:E.id,defaultChecked:w.allowedFunctions.includes(E.id)}),E.title+" \xB7 "+Object.keys(E.slots).map(I=>"{{"+I+"}}").join("\u3001"))))),(0,D.createElement)("div",{className:"bt-automation-form-foot"},(0,D.createElement)("button",{type:"submit",className:"bt-send bt-soft-sm"},"\u4FDD\u5B58\u6388\u6743"))))))}var Yp={name:"",origin:"unattended",tool:"changes",effect:"ask",enabled:!0},Vo={allow:"\u7EE7\u7EED\u73B0\u6709\u6743\u9650\u68C0\u67E5",ask:"\u9700\u8981\u6279\u51C6",deny:"\u62D2\u7EDD"};function Ho(e,t,o,a){return(0,D.createElement)("select",{name:e,className:"bt-select","aria-label":a,defaultValue:o},...t.map(n=>(0,D.createElement)("option",{key:n,value:n},sd[n]??(n||"\u5168\u90E8\u6765\u6E90"))))}function Ko(e,t,o,a,n){return(0,D.createElement)("select",{name:t,className:"bt-select","aria-label":n,defaultValue:o??""},(0,D.createElement)("option",{value:""},a),...e.map(r=>(0,D.createElement)("option",{key:r.id,value:r.id},r.name)))}function Qp(e){let t=URL.createObjectURL(new Blob([gn(e)],{type:"application/json"})),o=document.createElement("a");o.href=t,o.download="godbot-execution-audit.json",o.click(),setTimeout(()=>URL.revokeObjectURL(t),1e4)}function ud({client:e,roster:t,Section:o,Row:a}){let n=o??id,r=a??ld,{data:s,error:i,busy:d,perform:c}=cd(e,"governance","view"),[p,b]=(0,D.useState)(),[g,h]=(0,D.useState)(),[u,S]=(0,D.useState)({}),m=s?.rules.find(x=>x.id===p)??Yp,w=s?.origins??[],v=!!t.readOnly||d||!s;return(0,D.createElement)("div",{className:"bt-settings-form"},i&&(0,D.createElement)("p",{role:"alert",className:"bt-danger",style:{margin:"0 0 12px"}},i),s&&(0,D.createElement)(n,{title:"\u6267\u884C\u7B56\u7565\u89C4\u5219"},(0,D.createElement)(r,{label:"\u9009\u62E9\u89C4\u5219",hint:"\u9009\u62E9\u5DF2\u6709\u89C4\u5219\u4FEE\u6539\u6216\u521B\u5EFA\u65B0\u89C4\u5219"},(0,D.createElement)("select",{className:"bt-select","aria-label":"\u89C4\u5219",value:p??"",onChange:x=>b(x.target.value||void 0)},(0,D.createElement)("option",{value:""},"\u65B0\u5EFA\u89C4\u5219"),...s.rules.map(x=>(0,D.createElement)("option",{key:x.id,value:x.id},x.name+(x.enabled?"":" \xB7 \u5DF2\u505C\u7528")))))),(0,D.createElement)("form",{key:gn(m),className:"bt-automation-form",onSubmit:x=>{x.preventDefault();let E=new FormData(x.currentTarget);c("save",{id:p,rule:{...Object.fromEntries(E),enabled:E.has("enabled")}})}},(0,D.createElement)(n,{title:p?"\u7F16\u8F91\u89C4\u5219":"\u65B0\u5EFA\u89C4\u5219"},(0,D.createElement)("fieldset",{disabled:v,style:{border:0,padding:0,margin:0,display:"contents"}},(0,D.createElement)(r,{label:"\u89C4\u5219\u540D\u79F0",hint:"\u4FBF\u4E8E\u8BC6\u522B\u8BE5\u62E6\u622A\u6216\u653E\u884C\u7B56\u7565\u7684\u540D\u79F0"},(0,D.createElement)("input",{name:"name",className:"bt-input","aria-label":"\u89C4\u5219\u540D\u79F0",defaultValue:m.name,required:!0,maxLength:100})),(0,D.createElement)(r,{label:"\u53D1\u8D77\u6765\u6E90",hint:"\u9650\u5236\u89E6\u53D1\u8C03\u7528\u7684\u6765\u6E90\u73AF\u5883"},Ho("origin",["any","unattended",...w],m.origin,"\u53D1\u8D77\u6765\u6E90")),(0,D.createElement)(r,{label:"\u5E94\u7528\u4E8E Bot",hint:"\u9650\u5236\u6B64\u89C4\u5219\u751F\u6548\u7684\u7279\u5B9A Bot\uFF0C\u7559\u7A7A\u5E94\u7528\u4E8E\u5168\u90E8 Bot"},Ko(t.bots,"botId",m.botId,"\u5168\u90E8 Bot","\u5E94\u7528\u4E8E Bot")),(0,D.createElement)(r,{label:"\u5DE5\u5177",hint:"\u5339\u914D\u7684\u5DE5\u5177\u540D\u79F0\uFF0C\u4F8B\u5982 remember\u3001changes \u6216 *"},(0,D.createElement)("input",{name:"tool",className:"bt-input","aria-label":"\u5DE5\u5177",defaultValue:m.tool,placeholder:"changes\u3001* \u6216\u5DE5\u5177\u540D\u79F0",required:!0})),(0,D.createElement)(r,{label:"\u76EE\u6807",hint:"\u5339\u914D\u8C03\u7528\u7684\u76EE\u6807\uFF0C\u5982\u7F51\u5740\u6216\u5BF9\u8C61\u6807\u8BC6\uFF08\u53EF\u9009\uFF09"},(0,D.createElement)("input",{name:"target",className:"bt-input","aria-label":"\u76EE\u6807",defaultValue:m.target,placeholder:"\u53EF\u9009\uFF0C\u4F8B\u5982 https://example.com"})),(0,D.createElement)(r,{label:"\u51B3\u5B9A",hint:"\u547D\u4E2D\u89C4\u5219\u65F6\u7684\u6267\u884C\u52A8\u4F5C"},(0,D.createElement)("select",{name:"effect",className:"bt-select","aria-label":"\u51B3\u5B9A",defaultValue:m.effect},(0,D.createElement)("option",{value:"ask"},"\u8981\u6C42\u6279\u51C6"),(0,D.createElement)("option",{value:"deny"},"\u7981\u6B62"))),(0,D.createElement)(r,{label:"\u89C4\u5219\u72B6\u6001",hint:"\u542F\u7528\u6216\u505C\u7528\u6B64\u6761\u89C4\u5219"},(0,D.createElement)("label",{className:"bt-browser-action-choice"},(0,D.createElement)("input",{type:"checkbox",name:"enabled",defaultChecked:m.enabled}),"\u542F\u7528")),(0,D.createElement)("div",{className:"bt-automation-form-foot"},(0,D.createElement)("button",{type:"submit",className:"bt-send bt-soft-sm"},"\u4FDD\u5B58\u89C4\u5219"),p&&(0,D.createElement)("button",{type:"button",className:"bt-soft bt-soft-sm bt-danger",onClick:()=>c("remove",{id:p},(x,E)=>{b(void 0),E(x)})},"\u5220\u9664\u89C4\u5219"))))),(0,D.createElement)("form",{className:"bt-automation-form",onSubmit:x=>{x.preventDefault(),c("preview",Object.fromEntries(new FormData(x.currentTarget)),h)}},(0,D.createElement)(n,{title:"\u9884\u89C8\u89C4\u5219\u7ED3\u679C"},(0,D.createElement)(r,{label:"\u53D1\u8D77\u6765\u6E90"},Ho("origin",w,"schedule","\u9884\u89C8\u53D1\u8D77\u6765\u6E90")),(0,D.createElement)(r,{label:"Bot"},Ko(t.bots,"botId","","\u8BF7\u9009\u62E9 Bot","\u9884\u89C8 Bot")),(0,D.createElement)(r,{label:"\u5DE5\u5177\u540D\u79F0"},(0,D.createElement)("input",{name:"tool",className:"bt-input","aria-label":"\u5DE5\u5177\u540D\u79F0",defaultValue:"browser_click",required:!0})),(0,D.createElement)(r,{label:"\u76EE\u6807"},(0,D.createElement)("input",{name:"target",className:"bt-input","aria-label":"\u9884\u89C8\u76EE\u6807",placeholder:"\u53EF\u9009"})),(0,D.createElement)("div",{className:"bt-automation-form-foot"},(0,D.createElement)("button",{type:"submit",className:"bt-soft bt-soft-sm",disabled:d||!s},"\u67E5\u770B\u5339\u914D"),g&&(0,D.createElement)("p",{role:"status",className:"bt-set-hint",style:{fontWeight:600}},Vo[g.decision]+(g.reason?" \xB7 "+g.reason:""))))),(0,D.createElement)(n,{title:"\u6267\u884C\u5BA1\u8BA1"},(0,D.createElement)("form",{className:"bt-automation-form",onSubmit:x=>{x.preventDefault();let E=Object.fromEntries(new FormData(x.currentTarget));S(E),c("view",E)}},(0,D.createElement)(r,{label:"\u6765\u6E90"},Ho("origin",["","unattended",...w],"","\u5BA1\u8BA1\u6765\u6E90")),(0,D.createElement)(r,{label:"\u51B3\u5B9A"},(0,D.createElement)("select",{name:"decision",className:"bt-select","aria-label":"\u5BA1\u8BA1\u51B3\u5B9A"},(0,D.createElement)("option",{value:""},"\u5168\u90E8\u51B3\u5B9A"),...Object.entries(Vo).map(([x,E])=>(0,D.createElement)("option",{key:x,value:x},E)))),(0,D.createElement)(r,{label:"Bot"},Ko(t.bots,"botId","","\u5168\u90E8 Bot","\u5BA1\u8BA1 Bot")),(0,D.createElement)("div",{className:"bt-automation-form-foot"},(0,D.createElement)("button",{type:"submit",className:"bt-soft bt-soft-sm",disabled:d},"\u7B5B\u9009\u548C\u5237\u65B0"),(0,D.createElement)("button",{type:"button",className:"bt-soft bt-soft-sm",disabled:d,onClick:()=>c("export",u,Qp)},"\u5BFC\u51FA\u5BA1\u8BA1 JSON"))),(s?.audit??[]).length>0?(0,D.createElement)("div",{style:{padding:"8px 16px",display:"grid",gap:"8px",borderTop:"0.5px solid var(--bt-line)"}},s.audit.map(x=>(0,D.createElement)("p",{key:x.id,className:"bt-set-hint",style:{margin:0,fontSize:"12px"}},Bn(x.time)+" \xB7 "+(t.byId[x.botId]?.name??x.botId)+" \xB7 "+(sd[x.origin.kind]??x.origin.kind)+" \xB7 "+x.name+" \xB7 "+(x.effect??Vo[x.decision])+(x.reason?" \xB7 "+x.reason:"")))):(0,D.createElement)("p",{className:"bt-set-hint",style:{padding:"12px 16px",margin:0}},"\u6682\u65E0\u5BA1\u8BA1\u8BB0\u5F55")))}var Xp=Mt(()=>import("./lazy-terminals-BTQJGERP.js").then(e=>({default:e.TerminalPanel}))),gd="dsh.godbot.bot-session.v1",pd=Object.entries(Pr).map(([e,{name:t,command:o}])=>({route:e,name:t,command:o})),Zp=`
.bt-side .bt-side-top { flex-wrap: nowrap; gap: 3px; padding: 4px 0 6px; }
.bt-side-top > .bt-round {
  width: 32px;
  height: 32px;
  border-radius: 9px;
}
.bt-side .bt-tile-wrap { padding: 4px 0 10px; }
.bt-side .bt-tile {
  display: grid;
  grid-template-columns: auto minmax(0, 1fr);
  column-gap: 10px;
  row-gap: 1px;
  align-content: center;
  align-items: center;
  width: 100%;
  padding: 10px 12px;
  border: 0.5px solid var(--bt-line);
  border-radius: 12px;
  background: var(--bt-card);
  box-shadow: var(--bt-card-shadow);
  text-align: start;
  transition: background-color .12s ease, border-color .12s ease, box-shadow .12s ease, transform .12s ease;
}
.bt-side .bt-tile:hover {
  border-color: var(--bt-line-2);
  background: color-mix(in srgb, var(--bt-card) 94%, var(--bt-ink));
}
.bt-side .bt-tile:active { transform: scale(.985); }
.bt-side .bt-tile:has(.bt-chip) > .bt-mark { grid-row: span 2; }
.bt-side .bt-tile-name { max-width: none; font-size: 14px; font-weight: 600; }
.bt-side .bt-tile .bt-chip {
  justify-self: start;
  max-width: 100%;
  padding: 0;
  border: 0;
  background: transparent;
  color: var(--bt-ink-2);
}
.bt-side .bt-tile[aria-current=page] {
  border-color: color-mix(in srgb, var(--bt-accent) 55%, transparent);
  background: color-mix(in srgb, var(--bt-accent) 8%, var(--bt-card));
  box-shadow: inset 0 0 0 1px color-mix(in srgb, var(--bt-accent) 20%, transparent), var(--bt-card-shadow);
}
.bt-side:not(.bt-rail) .bt-row[aria-current=page] {
  background: color-mix(in srgb, var(--bt-accent) 8.5%, var(--bt-card));
  box-shadow: inset 3px 0 var(--bt-accent), inset 0 0 0 0.5px color-mix(in srgb, var(--bt-accent) 18%, transparent);
}
.bt-rail .bt-row[aria-current=page] {
  background: color-mix(in srgb, var(--bt-accent) 12%, var(--bt-card));
  box-shadow: inset 0 0 0 1.5px color-mix(in srgb, var(--bt-accent) 52%, transparent);
}
.bt-side:not(.bt-rail) .bt-row { border-radius: var(--bt-btn-r, 10px); min-height: 48px; padding: 7px 9px; }

.bt-msg[data-gb-command-report]{width:min(42rem,100%)}
.bt-msg[data-gb-command-report]>.bt-msg-line{width:100%}
.bt-msg[data-gb-command-report]>.bt-msg-line>.bt-bubble{width:100%;background:transparent;padding:0}
.bt-head:has(> .gb-chat-bar) {
  justify-content: flex-end;
  min-width: 0;
  padding-inline: 12px;
  box-sizing: border-box;
  container-type: inline-size;
  height: auto;
  min-height: 40px;
}
/* One floating glass bar at the top-right: the conversation (name, then the
   Bot's model) and its tools, split by a hairline. Segments are flat inside it. */
.gb-chat-bar {
  display: inline-flex;
  align-items: center;
  gap: 2px;
  min-width: 0;
  max-width: min(100%, 46rem);
  height: 40px;
  padding: 3px;
  box-sizing: border-box;
  border: 0.5px solid var(--bt-glass-rim);
  border-radius: 12px;
  background: var(--bt-glass-bg);
  -webkit-backdrop-filter: blur(20px) saturate(180%);
  backdrop-filter: blur(20px) saturate(180%);
  box-shadow: var(--bt-glass-shadow);
  pointer-events: auto;
}
.gb-chat-heading {
  display: inline-flex;
  align-items: center;
  flex: 0 1 auto;
  gap: 2px;
  min-width: 0;
  height: 100%;
}
.gb-chat-heading > .bt-pill {
  /* In a narrow bar the name yields first, keeping its avatar and the model. */
  flex: 0 2 auto;
  min-width: 34px;
  max-width: none;
  height: 100%;
  gap: 7px;
  padding: 0 10px 0 4px;
  border: 0;
  border-radius: 9px;
  background: transparent;
  box-shadow: none;
  -webkit-backdrop-filter: none;
  backdrop-filter: none;
}
.gb-chat-heading:has(> .gb-bot-model) > .bt-pill > .bt-pill-go { display: none; }
.gb-chat-heading > .bt-pill:active { transform: none; }
.gb-bot-model {
  flex: 0 1 auto;
  position: relative;
  display: inline-flex;
  align-items: center;
  gap: 6px;
  min-width: 0;
  max-width: 16rem;
  height: 100%;
  padding: 0 8px 0 10px;
  border: 0;
  border-radius: 9px;
  background: transparent;
  color: var(--bt-ink);
  font: inherit;
  text-align: start;
  pointer-events: auto;
}
.gb-bot-model::before,
.gb-chat-heading + .gb-chat-tools:not(:empty)::before,
.gb-chat-title::before,
.gb-chat-title + .gb-chat-tools:not(:empty)::before {
  content: '';
  flex: none;
  width: 1px;
  height: 18px;
  background: var(--bt-line-2);
}
.gb-bot-model::before {
  position: absolute;
  inset-inline-start: -1px;
  inset-block-start: 8px;
}
.gb-chat-heading + .gb-chat-tools:not(:empty)::before { margin-inline: 3px 1px; }
.gb-chat-title::before { margin-inline: 3px 0; }
.gb-chat-title + .gb-chat-tools:not(:empty)::before { margin-inline: 3px 1px; }
.gb-chat-title {
  display: inline-flex;
  align-items: center;
  flex: 0 6 auto;
  min-width: 0;
  max-width: 14rem;
  height: 100%;
  pointer-events: auto;
}
.gb-chat-title-text {
  display: block;
  min-width: 0;
  padding-inline: 10px;
  font-size: 13px;
  font-weight: 500;
  line-height: 20px;
  color: var(--bt-ink);
  overflow: hidden;
  text-overflow: ellipsis;
  white-space: nowrap;
}
.gb-chat-heading > .bt-pill:hover,
.gb-chat-heading > .bt-pill[aria-expanded=true],
button.gb-bot-model:hover { background: var(--bt-hover); }
button.gb-bot-model { cursor: pointer; }
.gb-chat-heading > .bt-pill:focus-visible,
button.gb-bot-model:focus-visible,
.gb-chat-tools > .bt-icon-btn:focus-visible,
.gb-chat-tools .gb-native-button:focus-visible { outline: 2px solid var(--bt-accent); outline-offset: -2px; }
.gb-bot-model-copy { display: grid; min-width: 0; }
.gb-bot-model-name, .gb-bot-model-effort { overflow: hidden; text-overflow: ellipsis; white-space: nowrap; }
.gb-bot-model-name { font-size: 12px; font-weight: 500; line-height: 16px; }
.gb-bot-model-effort { color: var(--bt-ink-2); font-size: 11px; line-height: 13px; }
.gb-chat-tools { display: inline-flex; align-items: center; flex: none; gap: 2px; height: 100%; }
.gb-chat-tools:empty { display: none; }
.gb-chat-tools > .bt-icon-btn, .gb-chat-tools .gb-native-button {
  position: relative;
  display: inline-grid;
  place-items: center;
  width: 32px;
  height: 32px;
  margin: 0;
  padding: 0;
  border: 0;
  border-radius: 9px;
  background: transparent;
  color: var(--bt-ink-2);
  cursor: pointer;
  pointer-events: auto;
  transition: background-color 0.12s ease, color 0.12s ease, transform 0.12s ease;
}
.gb-chat-tools > .bt-icon-btn:active, .gb-chat-tools .gb-native-button:active { transform: scale(0.93); }
.gb-chat-tools > .bt-icon-btn svg, .gb-chat-tools .gb-native-button svg { width: 17px; height: 17px; }
.gb-chat-tools .bt-pmenu-pop { pointer-events: auto; }
.gb-chat-tools > .bt-icon-btn:hover, .gb-chat-tools .gb-native-button:hover,
.gb-chat-tools .gb-native-button[aria-expanded=true] { background: var(--bt-hover); color: var(--bt-ink); }
.gb-chat-tools .gb-native-button[data-active] { color: var(--bt-accent); }
.gb-chat-tools .gb-native-button[data-active]::after {
  content: '';
  position: absolute;
  inset-block-start: 5px;
  inset-inline-end: 5px;
  width: 5px;
  height: 5px;
  border-radius: 50%;
  background: currentColor;
  box-shadow: 0 0 0 1.5px var(--bt-card);
}
`;function eb(e,t,o,a){let{botId:n,sessionId:r}=t??{},[s,i]=(0,He.useState)();return(0,He.useEffect)(()=>{if(!n||!r||a)return;let d,c=!0,p=!1;async function b(){if(!p){p=!0,clearTimeout(d);try{let h=await e.terminalStatus({botId:n,sessionId:r});c&&i(h.active?r:void 0)}catch{}p=!1,c&&(d=setTimeout(b,document.hidden?1e4:o?2e3:4e3))}}let g=()=>{document.hidden||b()};return document.addEventListener("visibilitychange",g),b(),()=>{c=!1,clearTimeout(d),document.removeEventListener("visibilitychange",g)}},[e,n,r,o,!!a]),a?t!=null&&a[r]===!0:t!=null&&s===r}function tb(){try{return sessionStorage.getItem(gd)}catch{return null}}function bd(e){if(e)try{sessionStorage.setItem(gd,e)}catch{}}function nb({ctx:e,client:t,report:o,text:a,bot:n,sessionId:r}){let s=o.partId??r,{seq:i,messageId:d}=o,c=s&&e.sessions.binding(s)?.eventSource?.getSnapshot().entries,p=cc(c,i,d),b=n?.id,g=JSON.stringify([b,s,i,d]),h=b&&s&&Number.isInteger(i)?()=>t.claudeReportSession({botId:b,sessionId:s,seq:i,messageId:d}):void 0,S=n&&(n.sessionId??n.id)===r&&(n.model??n.appliedModel)?.split("/")[0]==="local-claude-code"?()=>t.claudeStats({botId:b,sessionId:r}):void 0;return(0,He.createElement)(Tc,{...o,text:a,loadStats:S,sessionUsage:p,loadSession:h,receiptKey:g})}function Jo(){let e=zt(Zp+Nn+_c+Dc+ad,"team-controls");return()=>e.remove()}function md(e,t,o,a){return zc(e,t,o,n=>ob(e,t,o,a,n))}function ob(e,t,o,a,n){let r=$c(typeof a=="string"?a:void 0,tb()),s=a?.settings,i=a?.workBoard,d=!0,c,p=m=>c?.byId[m]?.id??c?.roomsById[m]?.id,g=document.querySelector('[class*="_sidebarCol"]')?.parentElement?.hasAttribute("data-sidebar-collapsed"),h={active:()=>d,manageLocale:o.manageLocale,locationRoute:o.locationRoute,sessionSelection:ed,clusterButton:o.clusterButton,back:o.back,turnReport:ic,earlierReports:lc,renderReport:(m,w,v,x)=>(0,He.createElement)(nb,{ctx:e,client:t,report:m,text:w,bot:v,sessionId:x}),...Ni(t),browserDrawerPane(m,w,v,x){return(0,He.createElement)(Si,{client:t,bot:m,sessionId:w,roster:v,actions:x})},useNativeTerminalActive:(m,w,v,x)=>eb(t,ho(m,w,v),x,v?.nativeTerminals),nativePane(m,w,v,x,E,I,M){let R=ho(m,w,v);return R?(0,He.createElement)(_t,{fallback:(0,He.createElement)(mt,{variant:"panel",label:N("Loading\u2026")})},(0,He.createElement)(Xp,{client:t,target:{...R,workItemId:M},close:x,mode:E,onModeChange:z=>I.showDetails(w,Ms[z],M),openWork:z=>I.openWorkBoard({id:z})})):(0,He.createElement)("p",{role:"status"},"\u8BF7\u9009\u62E9\u5F53\u524D Bot \u7684 CLI \u4F1A\u8BDD\u3002")},useExecutionTools:(m,w,v,x)=>ka(t,m,w,v,x),inlineExecution:(m,w,v,x,E,I,M)=>(0,He.createElement)(Sa,{key:m,client:t,botId:w,sessionId:v,turn:x,running:E,events:I,openWorkItem:M}),memberProcess:({key:m,botId:w,sessionId:v,turn:x,running:E,openWorkItem:I})=>(0,He.createElement)(Na,{key:m,client:t,botId:w,sessionId:v,turn:x,running:E,openWorkItem:I}),delegatedTools:(m,w,v)=>(0,He.createElement)(Ca,{key:JSON.stringify([m.sessionId,m.turn]),client:t,...m,useWork:w,close:v}),backgroundTasks:(m,w,v,x)=>(0,He.createElement)(jc,{key:m.sessionId,sessionId:m.sessionId,useWork:w,readOnly:x,actions:v}),providerAgents:({readOnly:m,...w})=>(0,He.createElement)(Pc,{client:t,call:Ie,builtins:pd,AgentLogo:bo,AgentForm:Ec,readOnly:m,SignIn:m?void 0:Dr,...w}),botAgentUsage:m=>(0,He.createElement)(Ai,{client:t,call:Ie,AgentLogo:bo,...m}),sandboxSettings:m=>(0,He.createElement)(Lc,{client:t,builtins:pd,...m}),taskSettings:(m,w,v,x)=>(0,He.createElement)(Zc,{client:t,actions:v,page:m,focus:w,readOnly:x}),automations:()=>t.dispatch({action:"automation.setup.view"}),conversationSchedules:m=>(0,He.createElement)(ko,{client:t,...m}),platformSettings(m,w,v,x,E={}){return m==="automation"?(0,He.createElement)(ko,{key:JSON.stringify(x),client:t,roster:w,actions:v,initial:x}):(0,He.createElement)("div",{className:"gb-platform"},(0,He.createElement)({components:dd,governance:ud}[m],{client:t,roster:w,actions:v,initial:x,...E}))},...Ci(t,Ie),openInitialSettings(m){if(i){let v=i;i=null,m.openWorkBoard(v)}if(!s)return;let w=s;s=null,m.openSettings(w)},startCli:m=>(0,He.createElement)(Mc,{...m,key:m.bot.id}),installSlash(m,w,v,x){let E=nd(w,v,t,{goalFace:()=>({label:N("Goal"),description:N("Set a goal. The Bot keeps working until it is done"),icon:ma,token:xn().toLowerCase().startsWith("zh")?"\u76EE\u6807":"goal"})}),I=m.registerSource(E);return v.bindGodbotSlash=M=>od(x(M),E,M),()=>{delete v.bindGodbotSlash,I()}},home(m,w){return c=m,r(m,w)},navigation(m,w,v){return c=w,(0,He.createElement)(Oi,{client:t,wide:m,computerButton:o.computerButton,onInbox:o.onInbox,onTransfer:o.onTransfer,onAutomation:()=>v.openSettings("automation"),onBack:o.back,onWorkBoard:()=>v.openWorkBoard(),onWork:()=>v.openWorkBoard({filters:{tab:"mine"}})})}},u=e.plugin({inject:nc,apply(m){if(d)try{rc(m,h),m.effect(Jo,"Godbot team styles"),n()}catch(w){throw n(w),w}}}),S=e.sessions.list.subscribe(()=>{let m=qo(e);(p(m)||c?.agentOf[m])&&bd(m)});return()=>{d=!1,S();let m=qo(e);(p(m)||c?.agentOf[m])&&bd(m),u.dispose();let w=document.querySelector('[class*="_sidebarCol"]')?.parentElement;w&&g!=null&&!w.hasAttribute("data-sidebar-drawer")&&w.hasAttribute("data-sidebar-collapsed")!==g&&e.layout.toggleSidebar()}}var fd=`/* Base controls. Every selector sits wholly inside :where(), so it has zero
   specificity and a component rule wins in every state (:hover, :focus,
   :disabled). :is() would take its most specific argument instead. The native
   terminal panel keeps its own controls. */
:where(:is(.gb-task-settings, .gb-modal) :is(button, input, textarea, select, summary):not(.gb-terminal-panel *)) {
  font: inherit;
  color: inherit;
}
:where(:is(.gb-task-settings, .gb-modal) button:not(.gb-terminal-panel *)) {
  display: inline-flex;
  align-items: center;
  justify-content: center;
  gap: 6px;
  min-height: 34px;
  padding: 0 14px;
  border: 0;
  border-radius: var(--bt-btn-r, 10px);
  background: var(--bt-btn-fill, var(--bt-hover));
  box-shadow: var(--bt-btn-border, none);
  color: var(--bt-ink);
  font-size: 13px;
  font-weight: 500;
  line-height: 18px;
  cursor: pointer;
  white-space: nowrap;
  touch-action: manipulation;
  transition: background-color 0.12s ease, color 0.12s ease, box-shadow 0.12s ease, transform 0.12s ease;
}
:where(:is(.gb-task-settings, .gb-modal) button:not(.gb-terminal-panel *):enabled:hover) {
  background: var(--bt-btn-fill-hover, var(--bt-active));
  box-shadow: var(--bt-btn-border-hover, none);
}
:where(:is(.gb-task-settings, .gb-modal) button:not(.gb-terminal-panel *):enabled:active) {
  transform: scale(0.97);
}
:where(:is(.gb-task-settings, .gb-modal) :is(button, select, input[type='file']):not(.gb-terminal-panel *):disabled) {
  cursor: default;
  opacity: 0.4;
}
:where(:is(.gb-task-settings, .gb-modal) :is(button, select, input, textarea, summary):not(.gb-terminal-panel *):focus-visible) {
  outline: 2px solid var(--bt-accent);
  outline-offset: 2px;
}
:where(:is(.gb-task-settings, .gb-modal) :is(input:not([type='checkbox'], [type='radio']), textarea, select):not(.gb-terminal-panel *)) {
  min-width: 0;
  min-height: 36px;
  border: 0.5px solid var(--bt-line-2);
  border-radius: 8px;
  padding: 7px 11px;
  background: var(--bt-card);
  color: var(--bt-ink);
  font-size: 13px;
  line-height: 20px;
  outline: none;
  accent-color: var(--bt-accent);
  transition: border-color 0.14s ease, box-shadow 0.14s ease;
}
:where(:is(.gb-task-settings, .gb-modal) :is(input:not([type='checkbox'], [type='radio']), textarea, select):not(.gb-terminal-panel *):hover:not(:disabled, :focus)) {
  border-color: color-mix(in srgb, var(--bt-ink) 24%, transparent);
}
:where(:is(.gb-task-settings, .gb-modal) :is(input:not([type='checkbox'], [type='radio']), textarea, select):not(.gb-terminal-panel *):focus) {
  border-color: var(--bt-accent);
  box-shadow: 0 0 0 2px color-mix(in srgb, var(--bt-accent) 22%, transparent);
}
:where(:is(.gb-task-settings, .gb-modal) select:not(.gb-terminal-panel *)) {
  -webkit-appearance: none;
  appearance: none;
  padding-inline-end: 30px;
  background-image: url("data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' width='12' height='12' viewBox='0 0 12 12' fill='none' stroke='%23888' stroke-width='1.6' stroke-linecap='round' stroke-linejoin='round'%3E%3Cpath d='m3 4.5 3 3 3-3'/%3E%3C/svg%3E");
  background-repeat: no-repeat;
  background-position: right 10px center;
  cursor: pointer;
}
:is(.gb-task-settings, .gb-modal) input::placeholder,
:is(.gb-task-settings, .gb-modal) textarea::placeholder {
  color: var(--bt-ink-3);
}
:is(.gb-task-settings, .gb-modal) small,
:is(.gb-task-settings, .gb-modal) time,
.gb-muted {
  color: var(--bt-ink-2);
  font-size: 12px;
}
:is(.gb-task-settings, .gb-modal) :is(h1, h2, h3, p, pre, dl, dd) {
  margin: 0;
}
:is(.gb-task-settings, .gb-modal) h1 {
  font-size: 15px;
  font-weight: 500;
}
:is(.gb-task-settings, .gb-modal) h2 {
  font-size: 18px;
  font-weight: 600;
  letter-spacing: -0.01em;
}
:is(.gb-task-settings, .gb-modal) h3 {
  font-size: 14px;
  font-weight: 600;
}
:is(.gb-task-settings, .gb-modal) pre {
  font: 12px/1.55 ui-monospace, SFMono-Regular, Menlo, monospace;
  white-space: pre-wrap;
  overflow-wrap: anywhere;
}
:is(.gb-task-settings, .gb-modal) summary {
  cursor: pointer;
}
:is(.gb-task-settings, .gb-modal) code {
  font-family: ui-monospace, SFMono-Regular, Menlo, monospace;
  font-size: 12px;
}
.gb-icon {
  display: block;
  flex: none;
}

.gb-stack,
.gb-form,
.gb-queue,
.gb-card,
.gb-interaction {
  display: grid;
  gap: 10px;
  align-content: start;
}
.gb-field {
  display: grid;
  gap: 6px;
  min-width: 0;
}
.gb-field > span {
  color: var(--bt-ink-2);
  font-size: 12px;
  font-weight: 500;
}
.gb-field > input,
.gb-field > textarea,
.gb-field > select {
  width: 100%;
}
:is(.gb-task-settings, .gb-modal) :is(.gb-primary, .gb-modal-primary) {
  background: var(--bt-accent);
  box-shadow: none;
  color: var(--bt-accent-ink);
  font-weight: 500;
}
:is(.gb-task-settings, .gb-modal) :is(.gb-primary, .gb-modal-primary):enabled:hover {
  background: color-mix(in srgb, var(--bt-accent) 88%, #000);
  box-shadow: none;
}
.gb-row,
.gb-checks,
.gb-answer,
.gb-sectionhead {
  display: flex;
  gap: 8px;
  align-items: center;
  flex-wrap: wrap;
}
.gb-sectionhead {
  justify-content: space-between;
}
.gb-section,
.gb-card,
.gb-interaction {
  min-width: 0;
  padding: 12px 16px;
  border: 0.5px solid var(--bt-glass-rim);
  border-radius: 12px;
  background: var(--bt-card);
  box-shadow: var(--bt-card-shadow);
}
.gb-section > summary {
  font-size: 13px;
  font-weight: 500;
}
.gb-section[open] > summary {
  margin-bottom: 10px;
}
.gb-card + .gb-card {
  margin-top: 2px;
}
.gb-status {
  display: inline-flex;
  white-space: nowrap;
  padding: 1px 7px;
  border-radius: 999px;
  border: 0.5px solid var(--bt-line);
  background: var(--bt-tag-bg);
  color: var(--bt-tag-ink);
  font-size: 11px;
  line-height: 16px;
}
.gb-status:is([data-status='running'], [data-status='completed']) {
  color: color-mix(in srgb, var(--bt-green) 72%, var(--bt-ink));
}
.gb-status:is([data-status='failed'], [data-status='error']) {
  color: var(--bt-danger);
}
.gb-checks label {
  display: inline-flex;
  align-items: center;
  gap: 4px;
  font-size: 13px;
}
.gb-question {
  display: grid;
  gap: 6px;
  min-width: 0;
  border: 0;
  padding: 0;
  margin: 0;
}
.gb-question legend {
  font-weight: 500;
}

/* A failure note inside a Godbot panel: the same note the Godbot dialogs show
   (.gb-modal-note[role=alert]). It also renders in the Bot workspace, outside
   .gb-task-settings and .gb-modal, so it carries its own class. */
.gb-error {
  display: flex;
  flex-wrap: wrap;
  align-items: center;
  gap: 8px;
  margin: 0;
  padding: 10px 12px;
  border: 1px solid var(--bt-line);
  border-radius: 8px;
  background: var(--bt-danger-soft);
  color: var(--bt-danger);
  font-size: 13px;
  line-height: 1.5;
  overflow-wrap: anywhere;
}
span.gb-error {
  display: inline;
  padding: 0;
  border: 0;
  background: none;
}

.gb-task-settings {
  min-width: 0;
  font-size: 14px;
  line-height: 1.5;
}
.gb-task-settings *, .gb-task-settings *::before, .gb-task-settings *::after {
  box-sizing: border-box;
}
.gb-task-settings .gb-form { max-width: 600px; }
.gb-task-settings .gb-danger { background: var(--bt-danger-soft); box-shadow: none; color: var(--bt-danger); }
.gb-task-settings .gb-danger:enabled:hover {
  background: color-mix(in srgb, var(--bt-danger) 22%, transparent);
  box-shadow: none;
}
.gb-alert, .gb-evidence, .gb-text { overflow-wrap: anywhere; }
.gb-text { white-space: pre-wrap; }
.gb-alert {
  display: flex;
  flex-wrap: wrap;
  align-items: center;
  justify-content: space-between;
  gap: 8px;
  padding: 8px 12px;
  border-radius: 10px;
  background: color-mix(in srgb, var(--bt-warn) 12%, transparent);
  color: var(--bt-ink);
  font-size: 13px;
}
.gb-evidence summary { font-size: 13px; }
.gb-evidence pre { max-height: 240px; overflow: auto; }

.gb-platform fieldset {
  border: 0;
  margin: 0;
  padding: 0;
  min-inline-size: 0;
}

.gb-platform code {
  overflow-wrap: anywhere;
}
`;var hd=`.gb-modal {
  --gb-modal-gutter: clamp(12px, 4vw, 24px);
  --gb-modal-top: max(var(--dsh-frame-chrome-top, 0px), env(safe-area-inset-top, 0px));
  --gb-modal-bottom: env(safe-area-inset-bottom, 0px);
  --gb-modal-width: 36rem;
  box-sizing: border-box;
  inset-block: var(--gb-modal-top) var(--gb-modal-bottom);
  inline-size: min(var(--gb-modal-width), calc(100% - 2 * var(--gb-modal-gutter)));
  max-inline-size: none;
  max-block-size: calc(100dvh - var(--gb-modal-top) - var(--gb-modal-bottom) - 2 * var(--gb-modal-gutter));
  margin: auto;
  padding: 0;
  overflow: hidden;
  border: 1px solid var(--bt-line-2);
  border-radius: 16px;
  background: var(--bt-card);
  color: var(--bt-ink);
  color-scheme: light;
  box-shadow: var(--bt-dialog-shadow, 0 20px 64px -16px rgb(0 0 0 / 35%));
  font: 14px/1.5 var(--bt-font);
  text-align: start;
  overflow-wrap: anywhere;
  pointer-events: auto;
}
.gb-modal[open] {
  display: flex;
  flex-direction: column;
  animation: gb-modal-in 0.16s cubic-bezier(0.22, 1, 0.36, 1);
}
@keyframes gb-modal-in {
  from { opacity: 0; transform: translateY(8px) scale(0.985); }
}
@media (prefers-reduced-motion: reduce) {
  .gb-modal[open] { animation: none; }
}
body[data-bt-effects='off'] .gb-modal[open] {
  animation: none !important;
}
.gb-modal[data-wide] { --gb-modal-width: 65rem; }
.gb-modal *, .gb-modal *::before, .gb-modal *::after { box-sizing: border-box; }
body[data-ds-dark-theme] .gb-modal { color-scheme: dark; }
.gb-modal::backdrop {
  background: rgb(0 0 0 / 32%);
  backdrop-filter: blur(6px);
}
body[data-ds-dark-theme] .gb-modal::backdrop { background: rgb(0 0 0 / 50%); }
.gb-modal-head {
  display: flex;
  flex: none;
  align-items: center;
  gap: 10px;
  padding: 14px var(--gb-modal-gutter);
  border-bottom: 1px solid var(--bt-line);
}
.gb-modal .gb-modal-head h2 {
  flex: 1;
  min-width: 0;
  margin: 0;
  font-size: 17px;
  font-weight: 600;
  letter-spacing: -.01em;
}
.gb-modal .gb-modal-close {
  flex: none;
  width: 32px;
  min-height: 32px;
  padding: 0;
  border-radius: 9px;
  background: transparent;
  box-shadow: none;
  color: var(--bt-ink-2);
}
.gb-modal .gb-modal-close:hover {
  background: var(--bt-btn-fill, var(--bt-hover));
  box-shadow: none;
  color: var(--bt-ink);
}
.gb-modal-body {
  display: grid;
  grid-template-columns: minmax(0, 1fr);
  gap: 12px;
  min-height: 0;
  padding: 16px var(--gb-modal-gutter) 20px;
  overflow: auto;
  overscroll-behavior: contain;
}
.gb-modal-actions {
  display: flex;
  flex-wrap: wrap;
  align-items: center;
  gap: 8px;
}
.gb-modal p { margin: 0; }
.gb-modal input:is([type='checkbox'], [type='radio']) { accent-color: var(--bt-accent); }
.gb-modal .gb-modal-note {
  display: flex;
  align-items: center;
  gap: 8px;
  padding: 10px 12px;
  border: 1px solid var(--bt-line);
  border-radius: 8px;
  background: var(--bt-hover);
  color: var(--bt-ink-2);
}
.gb-modal [role='alert'] { color: var(--bt-danger); }
.gb-modal .gb-modal-note[role='alert'] {
  background: var(--bt-danger-soft);
  color: var(--bt-danger);
}
@media (max-width: 640px) {
  .gb-modal .gb-modal-close { width: 38px; min-height: 38px; }
  .gb-modal-actions > button { max-width: 100%; white-space: normal; }
}
@media (max-width: 640px) and (pointer: coarse) {
  .gb-modal :is(input:is([type="text"], [type="search"], [type="url"], [type="password"], :not([type])), textarea, select) {
    font-size: 16px;
  }
}
`;var vd=`.gb-inbox-section {
  border: 1px solid var(--bt-line);
  border-radius: 10px;
}
.gb-inbox-section > summary {
  display: flex;
  align-items: center;
  justify-content: space-between;
  gap: 8px;
  padding: 10px 12px;
  border-radius: inherit;
  list-style: none;
  font-weight: 600;
}
.gb-inbox-section > summary::-webkit-details-marker { display: none; }
.gb-inbox-section > summary::after {
  content: '';
  flex: none;
  width: 7px;
  height: 7px;
  margin-inline-end: 4px;
  border-right: 1.5px solid var(--bt-ink-2);
  border-bottom: 1.5px solid var(--bt-ink-2);
  transform: rotate(45deg);
}
.gb-inbox-section[open] > summary::after { transform: rotate(225deg); }
.gb-inbox-section > summary:hover { background: var(--bt-hover); }
.gb-inbox-section-body {
  display: grid;
  gap: 12px;
  padding: 12px;
  border-top: 1px solid var(--bt-line);
}
.gb-inbox-routing {
  display: flex;
  align-items: center;
  gap: 8px;
}
.gb-inbox-routing input { margin: 0; }
.gb-template-export { align-items: end; }
.gb-template-export > label { flex: 1 1 13rem; }
.gb-template-export button { min-height: 36px; }
.gb-inbox-section input[type='file']::file-selector-button {
  padding: 4px 9px;
  margin-inline-end: 8px;
  border: 0;
  border-radius: 5px;
  background: var(--bt-hover);
  color: var(--bt-ink);
  font: inherit;
}
.gb-inbox-section input[type='file']:enabled::file-selector-button { cursor: pointer; }
.gb-inbox-section input[type='file']:enabled::file-selector-button:hover { background: var(--bt-active); }
.gb-template-preview {
  display: grid;
  justify-items: start;
  gap: 8px;
  padding: 12px;
  border-radius: 8px;
  background: var(--bt-hover);
}
.gb-template-plan { justify-content: space-between; }
`;var wd=`/* DSH mounts this overlay while a team workspace starts or cannot start. Its
   card is a non-modal <dialog open> with the Godbot dialog classes (.gb-modal),
   so it matches the workspace dialogs without blocking the shell while starting. */
.gb-runtime {
  position: fixed;
  inset: 0;
  z-index: 40;
  pointer-events: none;
}
.gb-runtime:not([data-godbot-runtime='starting']) {
  background: rgb(0 0 0 / 32%);
  -webkit-backdrop-filter: blur(6px);
  backdrop-filter: blur(6px);
  pointer-events: auto;
}
body[data-ds-dark-theme] .gb-runtime:not([data-godbot-runtime='starting']) {
  background: rgb(0 0 0 / 50%);
}
.gb-runtime > .gb-modal {
  --gb-modal-width: 26rem;
  position: absolute;
}
.gb-runtime-mark {
  display: block;
  flex: none;
  width: 22px;
  height: 22px;
  border-radius: 24%;
}
.gb-runtime .gb-runtime-lead {
  display: flex;
  align-items: center;
  gap: 10px;
  font-weight: 500;
}
.gb-runtime-spin {
  flex: none;
  width: 16px;
  height: 16px;
  border: 2px solid var(--bt-line-2);
  border-top-color: var(--bt-accent);
  border-radius: 50%;
  animation: gb-runtime-spin 0.8s linear infinite;
}
@keyframes gb-runtime-spin {
  to { transform: rotate(360deg); }
}
@media (prefers-reduced-motion: reduce) {
  .gb-runtime-spin { animation-duration: 2.4s; }
}
.gb-runtime .gb-modal-actions {
  justify-content: flex-end;
  margin-top: 4px;
}
`;var gt=_e(Ue(),1);var lb=(0,gt.lazy)(()=>import("./computer-panels-A4ESPMKD.js").then(e=>({default:e.ClusterPanel})));function yd(e){let t=(0,gt.useSyncExternalStore)(Pn,Pt),o=Bt(t),a=e.cardId||"",n=cn(e.cardId?"Dispatch to worker":"Worker cluster");return(0,gt.createElement)(gt.Fragment,null,(0,gt.createElement)("div",null,(0,gt.createElement)("button",{type:"button",className:"wb-btn",onClick:()=>kt({panel:"cluster",cluster:a?"dispatch":"",clusterCard:a})},n)),a&&o.panel==="cluster"&&o.clusterCard===a?(0,gt.createElement)(gt.Suspense,{fallback:(0,gt.createElement)(mt,{variant:"panel",overlay:!0,label:N("Loading\u2026")})},(0,gt.createElement)(lb,{...e,activeView:o.cluster,close:()=>kt({panel:""},{replace:!0,backToPanelParent:!0}),onView:s=>kt({panel:"cluster",cluster:s}),boardHref:s=>ji(t,{hash:s,panel:""})})):null)}var Jn={fromHistory:!0};function Yo(e,t){let o=dn(e,t);if(!o)return null;let a=o.botId??o.roomId;return a?ro(a,o.sessionId):ro(o.sessionId)}function cb(e,t,o){let a=o.chat??(o.legacySession?{sessionId:o.legacySession}:null);if(!a)return;let n=(p,b)=>Object.hasOwn(p,b)?p[b]:void 0,r=n(t.byId,a.sessionId),s=n(t.roomsById,a.sessionId),i=r??s;if(!i&&!n(t.agentOf,a.sessionId))return;let d=i?.sessionId??i?.id??a.sessionId,c=n(r?t.byId:t.roomsById,a.partId);i&&a.partId&&a.partId!==d&&c===i?(e.sessions.setMainSession(i.id),e.sessions.setViewedPart(i.id,a.partId)):e.uiWorkspace.openSession(d)}function xd(e,t){let o,a,n=()=>{},r,s=!1,i=()=>r?.hooks?.roster.getSnapshot(),d=()=>e.sessions.activeTarget.getSnapshot(),c=(p,b)=>{!s||!p||p===o||(o=p,a=void 0,t(p,b))};return{navigate:c,close:()=>c(Yo(i(),d())??Tn),receive(p){p!==o&&(o=p,a=p,n())},bind(){s=!0;let p,b,g=d(),h=!1,u=!0,S=()=>{h=!1;let x=i();if(!u||!x?.ready)return;let{actions:E}=r;if(a!==void 0){let z=so(a);if(a=void 0,z.workBoard?E.openWorkBoard(z.workBoard,Jn):z.settings?E.openSettings(z.settings.page,z.settings.id,Jn):(E.closeWorkBoard(Jn),E.closeSettings(Jn),cb(e,x,z)),g=d(),z.workBoard||z.settings)return;let H=Yo(x,g);H&&c(H,{replace:!0});return}let I=d(),M=r.hooks.ui.getSnapshot();if(M.workBoard||M.settings){g=I;return}let R=o===Tn||o==="";(I!==g||R)&&(g=I,c(Yo(x,I),{replace:R}))};n=()=>{h||(h=!0,queueMicrotask(S))};let m=()=>{r=e.slots.entries("sidebar.workspaces")[0]?.inject?.();let x=r?.hooks?.roster;x!==b&&(p?.(),b=x,p=x?.subscribe(n)),n()},w=e.slots.subscribe("sidebar.workspaces",m),v=e.sessions.activeTarget.subscribe(n);return m(),()=>{u=!1,s=!1,n=()=>{},v(),w(),p?.(),r=void 0}}}}var db=(0,B.lazy)(()=>import("./RemoteWorkspace-RD5OS4KT.js").then(e=>({default:e.RemoteWorkspace}))),ub=(0,B.lazy)(()=>import("./RemoteWorkspace-RD5OS4KT.js").then(e=>({default:e.PhoneWorkspace}))),pb=(0,B.lazy)(()=>import("./WorkspaceReview-RUMCUVK7.js").then(e=>({default:e.WorkspaceReview}))),kd={en:{label:"Color scheme",system:"Follow system",light:"Light",dark:"Dark"},zh:{label:"\u663E\u793A\u6A21\u5F0F",system:"\u8DDF\u968F\u7CFB\u7EDF",light:"\u6D45\u8272",dark:"\u6DF1\u8272"},"zh-TW":{label:"\u986F\u793A\u6A21\u5F0F",system:"\u8DDF\u96A8\u7CFB\u7D71",light:"\u6DFA\u8272",dark:"\u6DF1\u8272"}};function Sd({ctx:e}){let[t,o]=(0,B.useState)(ra),a=e.get("locale"),n=(0,B.useSyncExternalStore)(a.subscribe,()=>a.getLocale().active,()=>a.getLocale().active),r=kd[n]??kd.en,s=i=>{o(i);try{localStorage.setItem(aa,i)}catch{}sa(i),e.emit("theme/change")};return(0,B.createElement)("div",{className:"bt-set-row","data-standalone-appearance":""},(0,B.createElement)("div",{className:"bt-set-copy"},(0,B.createElement)("span",null,r.label)),(0,B.createElement)("div",{className:"bt-set-control"},(0,B.createElement)("select",{className:"bt-select","aria-label":r.label,value:t,onChange:i=>s(i.target.value)},(0,B.createElement)("option",{value:"system"},r.system),(0,B.createElement)("option",{value:"light"},r.light),(0,B.createElement)("option",{value:"dark"},r.dark))))}function bb({ctx:e,snapshot:t,hostIdentity:o}){let a=e.get("locale"),n=(0,B.useSyncExternalStore)(a.subscribe,()=>a.getLocale().active,()=>a.getLocale().active);return(0,B.createElement)(B.Fragment,null,(0,B.createElement)("div",{className:"bt-set-row","data-standalone-locale":""},(0,B.createElement)("div",{className:"bt-set-copy"},(0,B.createElement)("span",null,"\u754C\u9762\u8BED\u8A00 (Language)"),(0,B.createElement)("span",{className:"bt-set-hint"},"\u5B9E\u65F6\u5207\u6362\u5DE5\u4F5C\u53F0\u8BED\u8A00")),(0,B.createElement)("div",{className:"bt-set-control"},(0,B.createElement)("select",{className:"bt-select","aria-label":"\u754C\u9762\u8BED\u8A00",value:n.startsWith("en")?"en":n==="zh-TW"?"zh-TW":"zh",onChange:r=>a.setLanguage(r.target.value)},(0,B.createElement)("option",{value:"zh"},"\u7B80\u4F53\u4E2D\u6587"),(0,B.createElement)("option",{value:"zh-TW"},"\u7E41\u9AD4\u4E2D\u6587"),(0,B.createElement)("option",{value:"en"},"English")))),(0,B.createElement)("div",{className:"bt-set-row","data-host-identity":""},(0,B.createElement)("div",{className:"bt-set-copy"},(0,B.createElement)("span",null,"\u5BBF\u4E3B\u6784\u5EFA\u6807\u8BC6 (Host identity)"),(0,B.createElement)("span",{className:"bt-set-hint"},`version=${o?.version??t?.version??"unknown"} \xB7 build=${o?.buildId??"unknown"} \xB7 assets=${String(o?.clientSha256??"").slice(0,12)||"n/a"}`))))}function gb({ctx:e,useRoster:t}){let o=t(a=>a);return(0,B.useEffect)(()=>{o?.ready&&e.sessions.syncFromSnapshot(o.bots,o.rooms,o.partActivity,o.agents,o.partTitles)},[e,o]),null}function mb({ctx:e,feed:t,client:o,hostIdentity:a}){let n=(0,B.useMemo)(()=>{let h=e.slots.entries("sidebar.workspaces")[0],u=typeof h?.inject=="function"?h.inject():null,S=u?.hooks?.roster,m=u?.hooks?.ui,w=u?.actions,v=E=>u?.hooks?.[E]?eo(u.hooks[E]):void 0,x={useRoster:v("roster"),useWork:v("work"),useCards:v("cards"),useHeldCards:v("heldCards"),workStore:u?.hooks?.work};return{rosterStore:S,uiStore:m,actions:w,hooks:x}},[e,e.slots.getVersion("sidebar.workspaces")]),r=(0,B.useSyncExternalStore)(n.rosterStore?.subscribe??(()=>()=>{}),n.rosterStore?.getSnapshot??(()=>an),n.rosterStore?.getSnapshot??(()=>an)),s=(0,B.useMemo)(()=>{let g=n.uiStore;return g?eo(g):(h=u=>u)=>h({})},[n.uiStore]),i=(0,B.useSyncExternalStore)(e.sessions.activeTarget.subscribe,e.sessions.activeTarget.getSnapshot,e.sessions.activeTarget.getSnapshot);(0,B.useEffect)(()=>{if(r?.ready){e.sessions.syncFromSnapshot(r.bots,r.rooms,r.partActivity,r.agents,r.partTitles);let g=e.sessions.list.getSnapshot();if(!Object.values(g.byId).find(u=>(u?.retainedBy?.mainView??0)>0)?.id&&r.mainBotId){let u=r.byId[r.mainBotId];e.sessions.setMainSession(u?.sessionId??r.mainBotId)}}},[e,r]);let d=n.hooks.workStore;(0,B.useEffect)(()=>{if(!d)return;let g=()=>e.sessions.syncRunning(d.getSnapshot()?.turns);return g(),d.subscribe(g)},[e,d,r?.ready]);let c=dn(r,i)?.sessionId;(0,B.useEffect)(()=>{e.sessions.setCompletionUnread(c,!1)},[e,c]),(0,B.useEffect)(()=>{if(!(!t||!n.rosterStore))return t.subscribe("notice",g=>{if(g?.kind!=="message"&&g?.kind!=="group")return;let h=dn(n.rosterStore.getSnapshot(),e.sessions.activeTarget.getSnapshot());g.sessionId!==h?.sessionId&&e.sessions.setCompletionUnread(g.sessionId,!0)})},[e,t,n.rosterStore]);let p=(0,B.useMemo)(()=>({...n.actions??{},godbot:{...n.actions?.godbot??{},updateSessionMeta:e.sessions.updateSessionMeta,hostIdentity:a}}),[n.actions,e,a]),b=(0,B.useCallback)(g=>{let h=i?.sessionId||g;h&&e.sessions.setViewedPart(h,null)},[i?.sessionId,e]);return(0,B.createElement)(Di,{roster:r,rosterStore:n.rosterStore,hooks:n.hooks,activeTarget:i,client:o,actions:p,useUi:s,feed:t,onResetPart:b})}function Aw(e){let{ctx:t}=e,o=(0,B.useSyncExternalStore)(Pn,Pt),a=Bt(o),n=(0,B.useMemo)(()=>Ta(t.connection),[t]),r=(0,B.useCallback)(v=>{let x=Bt(Pt()),E=!v||v==="workbenches"&&["desktop","cluster"].includes(x.panel);kt({panel:v},{replace:E,backToPanelParent:E})},[]),s=(0,B.useCallback)(()=>r("workbenches"),[r]),i=(0,B.useCallback)(()=>r("inbox"),[r]),d=(0,B.useCallback)(()=>r("transfer"),[r]),c=(0,B.useCallback)(v=>{let x=Bt(Pt());kt({hash:No(v.id,v.id===x.peerId?x.hash:void 0),panel:"",localHash:x.isRemote?void 0:x.hash},{replace:x.panel==="workbenches"})},[]),p=Ri(a.panel==="workbenches",{peerId:a.peerId,location:o,onSelected:c}),b=(0,B.useCallback)((v,x)=>kt({hash:v},x),[]),g=(0,B.useCallback)((v,x)=>b(No(a.peerId,v),x),[b,a.peerId]),h=a.isRemote?a.peerId:void 0,u=(0,B.useCallback)((v,x)=>{let E=Bt(Pt());E.isPhone&&E.workspace===a.workspace&&(E.isRemote?E.peerId:void 0)===h&&b(Co(a.workspace,v,h),x)},[b,a.workspace,h]),S=(0,B.useCallback)(v=>{let x=Bt(Pt());(x.isRemote?x.peerId:void 0)!==h||x.workspace!==a.workspace||kt({hash:Co(v.workspace,_i(v.id),h),panel:"",localHash:x.isPhone||x.isRemote?void 0:x.hash,phoneParent:x.isRemote&&!x.isPhone?{peerId:x.peerId,hash:x.hash}:void 0})},[h,a.workspace]),m=()=>{let v=window.history.state?.godbotLocalHash,x=typeof v=="string"&&v.startsWith("#")?v:"#/godbot";kt({hash:x,panel:""},{replace:a.panel==="workbenches"})},w=p.selectedPeer;return(0,B.useLayoutEffect)(()=>yn(t.get("locale")),[t]),(0,B.useEffect)(()=>{let v=zt(fd+Nn+hd+vd+wd,"workspace-controls");return()=>v.remove()},[]),(0,B.useLayoutEffect)(()=>{if(!a.isRemote&&!a.isPhone)return;let v=ac(),x=Jo();return()=>{x(),v()}},[a.isRemote,a.isPhone]),(0,B.createElement)(B.Fragment,null,a.isPhone&&(!a.isRemote||w)?(0,B.createElement)(B.Suspense,{fallback:(0,B.createElement)(mt,{variant:"boot",title:"Godbot",label:N("Loading\u2026")})},(0,B.createElement)(ub,{key:[a.peerId,a.workspace].join("/"),workspace:a.workspace,route:a.hash,remote:a.isRemote?w:null,onNavigate:u,onOpen:S,local:()=>kt({hash:Mi(a,window.history.state),panel:""})})):a.isRemote?w?(0,B.createElement)(B.Suspense,{fallback:(0,B.createElement)(mt,{variant:"boot",title:w.name||N("Remote workbench"),label:N("Connecting\u2026")})},(0,B.createElement)(db,{key:w.id,selection:p,manage:s,local:m,onOpen:S,colorSchemeControl:(0,B.createElement)(Sd,{ctx:t}),launchSessions:()=>r("remote-session"),route:a.hash,onNavigate:g})):(0,B.createElement)(fb,{route:a,selection:p,openPicker:s,goLocal:m}):(0,B.createElement)(hb,{...e,client:n,openPhone:S,openPicker:s,openInbox:i,openTransfer:d,hash:a.hash,navigateHash:b}),(0,B.createElement)($i,{client:n,route:a,setPage:r,selection:p,goLocal:m}))}function fb({route:e,selection:t,openPicker:o,goLocal:a}){let n=!e.peerId||t.restoreError,r=t.choices.find(i=>i.id===e.peerId)?.name,s=(0,B.createElement)(B.Fragment,null,t.restoreError&&(0,B.createElement)("button",{type:"button",className:"bt-soft",onClick:t.retry},N("Refresh")),(0,B.createElement)("button",{type:"button",className:"bt-soft",onClick:o},cn("Remote Access")),(0,B.createElement)("button",{type:"button",className:"bt-soft",onClick:a},cn("This device")));return(0,B.createElement)(So,{"data-godbot-remote-workbench":"",header:(0,B.createElement)("h1",null,r||N("Remote workbench"))},n?(0,B.createElement)("div",{className:"gb-sv-empty"},(0,B.createElement)("p",{role:"alert"},t.restoreError?la(t.restoreError):N("Connection unavailable")),(0,B.createElement)("div",{className:"gb-chat-tools"},s)):(0,B.createElement)(mt,{variant:"boot",contained:!0,title:r||N("Remote workbench"),label:N("Connecting\u2026"),actions:s}))}function hb({ctx:e,feed:t,snapshot:o,hostIdentity:a,baseHooks:n,client:r,openPhone:s,openPicker:i,openInbox:d,openTransfer:c,hash:p,navigateHash:b}){let[g,h]=(0,B.useState)(!1),[u,S]=(0,B.useState)(null),m=(0,B.useMemo)(()=>({wide:!0,headerLeading:u}),[u]),[w,v]=(0,B.useState)(!1),x=(0,B.useMemo)(()=>na(e.slots,n),[e.slots,n]),E=(0,B.useMemo)(()=>xd(e,b),[e,b]);(0,B.useLayoutEffect)(()=>E.receive(p),[E,p]),(0,B.useLayoutEffect)(()=>{let we=e.slots.register({name:"conversation.session.header",priority:0,inject:()=>{let Ee=e.sessions.activeTarget.getSnapshot();return{sessionId:Ee?.partId||Ee?.sessionId||"",hooks:n}}},()=>null),ne=e.slots.register({name:"settings.general.item",id:"color-scheme",order:1},()=>(0,B.createElement)(Sd,{ctx:e})),fe=e.slots.register({name:"settings.general.item",id:"standalone-info",order:2},()=>(0,B.createElement)(bb,{ctx:e,snapshot:o,hostIdentity:a})),Oe=E.bind(),xe=md(e,r,{manageLocale:!1,locationRoute:E,clusterButton:Ee=>(0,B.createElement)(yd,Ee),computerButton:({wide:Ee})=>(0,B.createElement)(B.Fragment,null,(0,B.createElement)(Bi,{wide:Ee,onOpen:()=>v(!0)}),(0,B.createElement)(zi,{onOpen:i})),onInbox:d,onTransfer:c});return h(!0),()=>{h(!1),Oe(),xe?.(),fe(),ne(),we()}},[e,r,n,o,a,i,d,c,E]);let I=(0,B.useSyncExternalStore)(e.sessions.activeTarget.subscribe,e.sessions.activeTarget.getSnapshot,e.sessions.activeTarget.getSnapshot),M=I?.partId||I?.sessionId||"",R=(0,B.useSyncExternalStore)(we=>e.slots.subscribe("sidebar.workspaces",we),()=>e.slots.getVersion("sidebar.workspaces"),()=>e.slots.getVersion("sidebar.workspaces")),z=(0,B.useSyncExternalStore)(we=>e.slots.subscribe("sidebar.settings",we),()=>e.slots.getVersion("sidebar.settings"),()=>e.slots.getVersion("sidebar.settings")),V=e.slots.entries("sidebar.workspaces")[0]?.inject?.()?.hooks?.roster,te=(0,B.useMemo)(()=>({wide:!0,renderSlot:x}),[x]),Z=(0,B.useMemo)(()=>M?{sessionId:M}:null,[M]),ae=e.get("workspaceReview"),ie=(0,B.useSyncExternalStore)(ae.subscribe,()=>ae.getSnapshot()!==null,()=>ae.getSnapshot()!==null);return(0,B.createElement)(B.Fragment,null,(0,B.createElement)(So,{sidebar:(0,B.createElement)(B.Fragment,null,(0,B.createElement)(Zt,{slots:e.slots,name:"sidebar.workspaces",baseHooks:n,props:m}),(0,B.createElement)("div",{className:"gb_footArea"},(0,B.createElement)("div",{className:"gb_footerActions"}),(0,B.createElement)("div",{className:"gb_settingsArea"},(0,B.createElement)(Zt,{slots:e.slots,name:"sidebar.settings",baseHooks:n,props:te})))),header:(0,B.createElement)(B.Fragment,null,(0,B.createElement)("div",{className:"gb_headerLeading",ref:S}),Z?(0,B.createElement)(Zt,{slots:e.slots,name:"conversation.session.header",baseHooks:n,props:Z}):null)},g?(0,B.createElement)(mb,{ctx:e,feed:t,client:r,hostIdentity:a}):(0,B.createElement)(mt,{variant:"boot",contained:!0,title:"Godbot",label:N("Setting up your Main Bot\u2026")})),(0,B.createElement)(Zt,{slots:e.slots,name:"shell.overlay",baseHooks:n}),w&&(0,B.createElement)(Pi,{close:()=>v(!1),onOpen:s}),ie?(0,B.createElement)(B.Suspense,{fallback:(0,B.createElement)(mt,{variant:"panel",overlay:!0,label:N("Loading\u2026")})},(0,B.createElement)(pb,{state:ae})):null,V&&!g?(0,B.createElement)(gb,{ctx:e,useRoster:we=>(0,B.useSyncExternalStore)(V.subscribe,()=>we(V.getSnapshot()),()=>we(V.getSnapshot()))}):null)}function Rw(e){return oa(e)}export{Aw as AppShell,sa as applyColorScheme,Rw as createAppBaseHooks,ra as readColorSchemePref};
