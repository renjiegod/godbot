import{A as Kr,Aa as Qi,B as un,Ba as Xi,C as Jr,Ca as Zi,D as Wo,Da as pn,E as Yr,Ea as el,F as Qr,Fa as tl,G as Xr,Ga as nl,H as Zr,Ha as ol,I as Go,Ia as al,Ja as sl,K as oi,Ka as rl,La as il,Ma as ll,N as Ho,Na as cl,P as ai,Pa as dl,Q as si,Qa as ul,R as ri,Ra as Xn,S as ii,Sa as pl,T as li,Ta as bl,U as ci,Ua as Qo,V as di,Va as gl,W as ui,Wa as ml,X as pi,Xa as Xo,Y as bi,Ya as vl,Z as Si,Za as ea,_ as Ti,_a as Bn,a as us,b as qn,c as ps,ca as Ii,d as bs,da as Ai,e as gs,ea as Ri,f as ms,fa as Li,fb as yl,g as Os,ga as Oi,gb as ta,h as Xs,ha as Bi,hb as xl,i as Zs,ia as Pi,ib as kl,j as $o,ja as Mi,k as Xt,ka as Di,l as jt,la as Yo,m as er,ma as _i,n as tr,na as ji,o as or,oa as zi,p as ar,pa as $i,q as jr,qa as Ui,r as zr,ra as Fi,s as $r,sa as qi,t as Ur,ta as Wi,u as Fr,ua as Gi,v as qr,va as Vi,w as Wr,wa as Hi,x as Gr,xa as Ki,y as Vr,ya as Ji,z as Hr,za as Yi}from"./chunk-R52PFHHF.js";import{a as Lt,b as Hs,c as Ks,h as Js,j as Ln,l as Ys,n as Qs,o as zo,p as Jo,q as Ei}from"./chunk-GK2OKNHW.js";import{A as hl,D as bn,E as na,J as wl,K as gn,L as eo,M as zt,a as fs,b as Tn,c as hs,d as qt,e as Ni,h as Ci,p as fl,t as Be,u as Fe,v as At,w as Zo,x as wt,y as Zt,z as Zn}from"./chunk-IPLZRJEU.js";import{a as Gn,d as Ls,e as Mo,f as Do}from"./chunk-Q7ESSNCL.js";import{a as qa,b as Wa,c as Ga}from"./chunk-B3Y3MYBT.js";import{a as To,b as Ua,c as xn,e as Fa}from"./chunk-ZN7ZWOVP.js";import{c as Co}from"./chunk-72RWITD6.js";import{a as On}from"./chunk-BQ2KCKSI.js";import{b as vi,d as yi,f as wi,i as xi,k as ki}from"./chunk-YZIPZER7.js";import{$a as kr,$b as Dr,Ab as Lr,B as jo,Bc as hi,Ca as ur,Cb as Or,D as _s,E as js,Ea as pr,F as $s,Gb as Br,Ha as br,Ia as gr,Ib as dn,Ja as mr,M as Us,Ma as fr,Na as hr,Nb as Pr,Oa as vr,Q as _t,S as Fs,Sa as yr,Ua as wr,Ya as xr,Zb as Mr,a as Yt,ac as _r,b as st,c as In,d as Ns,dc as Vo,e as Cs,f as Ts,ga as nr,gb as Sr,hb as Nr,hc as ei,i as Wn,ib as Cr,ic as ti,j as Es,k as Is,l as As,lb as Tr,m as Rs,mb as Er,nb as Ir,oa as cn,oc as ni,p as Qt,pa as sr,qa as rr,qb as Fo,qc as gi,rc as mi,s as _o,sb as Ar,sc as fi,t as Bs,ta as ir,tc as Ko,u as An,ub as qo,v as Ps,va as lr,w as Ms,x as Vn,xa as cr,ya as dr,yb as Rr,z as Ds}from"./chunk-2ZKZQNP4.js";import{A as Bo,B as Po,D as zs,G as It,H as Uo,J as Qn,d as Oo,f as ys,g as ws,h as xs,q as En,r as ks,y as Ss}from"./chunk-ZOH6E75K.js";import"./chunk-XLKEEAZ3.js";import{$ as ds,Ba as Ws,D as os,Da as Gs,Ea as Vs,F as as,Fa as ln,Ga as Yn,H as Sn,I as Ao,K as Ro,L as Nn,O as Lo,P as ss,Q as rs,R as Cn,S as is,W as rn,Y as ls,Z as cs,a as Ft,d as sn,da as vs,e as Za,ea as Wt,f as es,i as ts,j as ns,k as Io,ma as Ee,na as Hn,qa as Kn,r as Fn,ra as Jn,ta as Rn,za as qs}from"./chunk-DCFK4OPP.js";import"./chunk-6LAT5ADO.js";import{a as Et}from"./chunk-X6MJXC4J.js";import{a as Va,f as Kt,g as Jt}from"./chunk-RG2BBG6N.js";import{b as Eo,c as Pt,d as Ka,j as Ja,k as Un,l as Ya,m as Qa,n as Xa}from"./chunk-TYOGNEH3.js";import{a as $a}from"./chunk-EXEECD2M.js";import{a as Oe,b as Ha,c as $n,d as h,e as kn,f as Ht}from"./chunk-INCW52EP.js";import{b as Re}from"./chunk-6DHFEWGX.js";var D=Re(Oe(),1);var Ge=Re(Oe(),1);var Sl=["--bt-skin-main","--bt-skin-sidebar","--bt-skin-card"],Wu=/^#([0-9a-f]{3,4}|[0-9a-f]{6}|[0-9a-f]{8})$/i,Gu=/^rgba?\(\s*([\d.]+)[\s,]+([\d.]+)[\s,]+([\d.]+)(?:\s*[,/]\s*([\d.]+)(%?))?\s*\)$/i;function Pn(e){let t=String(e??"").trim(),n=Wu.exec(t);if(n!==null){let o=n[1],s=i=>{let c=o.length<=4?o[i]+o[i]:o.slice(i*2,i*2+2);return Number.parseInt(c,16)},r=o.length===4||o.length===8?s(3)/255:1;return{r:s(0),g:s(1),b:s(2),a:r}}let a=Gu.exec(t);if(a!==null){let o=a[4]===void 0?1:a[5]==="%"?Number(a[4])/100:Number(a[4]);return{r:Number(a[1]),g:Number(a[2]),b:Number(a[3]),a:Math.max(0,Math.min(1,o))}}}var to=e=>Math.max(0,Math.min(255,Math.round(e))).toString(16).padStart(2,"0"),no=({r:e,g:t,b:n},a)=>`#${to(e)}${to(t)}${to(n)}${to(a*255)}`,Nl=e=>Pn(e)?.a??1;function Vu({main:e,sidebar:t,colors:n},{minAlpha:a=.7}={}){let o={},s=c=>Math.min(1,Math.max(c,a)),r=Nl(e),i=Nl(t);if(r<1){let c=s(r);o["--bt-skin-main"]=no(Pn(n.main)??{r:252,g:252,b:252},c),o["--bt-skin-card"]=no(Pn(n.card)??{r:255,g:255,b:255},c)}return i<1&&(o["--bt-skin-sidebar"]=no(Pn(n.sidebar)??{r:247,g:247,b:247},s(i))),o}function Cl(e,t,{minAlpha:n=.7}={}){let a=e?.body;if(a===void 0)return{};let s=a.hasAttribute?.("data-ds-dark-theme")===!0?t.dark:t.light,r={main:s.bg,sidebar:s.sidebar,card:s.card},i=e.defaultView?.getComputedStyle?.(a),c=l=>{let u=i?.getPropertyValue?.(l)?.trim()??"";if(u===""||Pn(u)!==void 0)return u;let p=e.createElement("canvas");p.width=p.height=1;let f=p.getContext("2d");f.fillStyle=u,f.fillRect(0,0,1,1);let[g,b,w,m]=f.getImageData(0,0,1,1).data;return no({r:g,g:b,b:w},m/255)};return Vu({main:c("--dsw-alias-bg-base"),sidebar:c("--dsw-specific-sidebar-fill"),colors:r},{minAlpha:n})}function Tl(e,t){let n=e?.body;return{apply:()=>{if(n===void 0)return;let o=t()??{};for(let s of Sl)o[s]===void 0?n.style.removeProperty(s):n.style.getPropertyValue?.(s)!==o[s]&&n.style.setProperty(s,o[s])},clear(){if(n!==void 0)for(let o of Sl)n.style.removeProperty(o)}}}var re=Re(Oe(),1);var Fl=Re($a(),1);var pt=Re(Oe(),1);var oa=Lt.notify;function El({before:e,after:t,viewing:n,focused:a,enabled:o,muted:s,group:r}){if(e===void 0||o!==!0||s===!0||n===!0&&a===!0)return;let i=e?.pendingInteraction!==void 0;if(t?.pendingInteraction!==void 0&&(!i||t.pendingInteraction!==e.pendingInteraction))return"question";if(r!==!0&&t?.completionUnread===!0&&e?.completionUnread!==!0)return"reply"}function Il({title:e,kind:t}){let n=String(e??"").trim().slice(0,60),a=h(t==="question"?"Waiting for your answer":"A new reply is waiting");return{title:n===""?"Godbot":n,body:a}}function Al(e){try{let t=JSON.parse(e??"null");if(t===null||typeof t!="object")return{enabled:!0,muted:{}};let n=t.muted!==null&&typeof t.muted=="object"?Object.fromEntries(Object.entries(t.muted).filter(([,a])=>a===!0)):{};return{enabled:t.enabled!==!1,muted:n}}catch{return{enabled:!0,muted:{}}}}function Rl(e,t){let n=typeof t.enabled=="boolean"?t.enabled:e.enabled,a={...e.muted};return t.mute!==void 0&&(t.mute.on===!0?a[t.mute.id]=!0:delete a[t.mute.id]),{enabled:n,muted:a}}function Ll(e){let t=0;for(let n of e??[])(n.unread===!0||n.pending===!0)&&(t+=1);return t}function Ol({statuses:e,roster:t,approvals:n=[]}){let a=[];for(let[o,s]of[[!1,t.bots??[]],[!0,t.rooms??[]]])for(let r of s){let i=r.sessionId??r.id,c=e?.get(i),l=t.questions?.[i],u=n.filter(g=>o?g.roomId===r.id:g.roomId===void 0&&g.botId===r.id),p=c?.pendingInteraction,f=[...l?[`question:${l.id}`]:[],...u.map(g=>`approval:${g.id}`),...p!==void 0?[`interaction:${p?.id??p?.kind??"pending"}`]:[]].sort();c===void 0&&f.length===0||a.push({id:r.id,sessionId:i,name:r.name,group:o,unread:c?.completionUnread===!0,pending:f.length>0,status:{...c,pendingInteraction:f.length>0?f.join("|"):void 0}})}return a}var Hu=e=>Promise.resolve(ao()?.notify?.(e)).catch(()=>{}),ao=()=>typeof window>"u"?void 0:Yt(),sa=()=>Al(typeof localStorage>"u"?null:localStorage.getItem(oa)),Ku=e=>{try{localStorage.setItem(oa,JSON.stringify(e))}catch{}return e},aa=new Set,oo=sa();function Ju(){let[,e]=(0,pt.useState)(0);return(0,pt.useEffect)(()=>{let t=()=>e(n=>n+1);return aa.add(t),()=>{aa.delete(t)}},[]),oo}function Bl(e){oo=Ku(Rl(oo,e));for(let t of aa)t();return oo}function Pl({useSessions:e,useSessionStatus:t,useRoster:n,useWork:a,actions:o}){let s=a(u=>u),r=n(u=>u),i=t(u=>u),c=e(u=>Object.values(u.byId).find(p=>(p?.retainedBy?.mainView??0)>0)?.id??null),l=(0,pt.useRef)(new Map);return(0,pt.useEffect)(()=>{ao()?.onOpenSession?.(p=>{o.openSession?.(p)})},[]),(0,pt.useEffect)(()=>{let u=sa(),p=document.hasFocus?.()!==!1&&document.visibilityState!=="hidden",f=Ol({statuses:i,roster:r,approvals:s.approvals}),g=new Map;for(let b of f){let{id:w,sessionId:m,name:y,group:x,status:S}=b,I=l.current.get(w);g.set(w,S);let C=El({before:I,after:S,viewing:c===m,focused:p,enabled:u.enabled,muted:u.muted[w]===!0,group:x});C!==void 0&&Hu({sessionId:w,...Il({title:y,kind:C})})}l.current=g,ao()?.setBadge?.(Ll(f))},[i,c,r,s]),null}function Ml(){let e=Ju(),[t,n]=(0,pt.useState)(void 0);(0,pt.useEffect)(()=>{let o=!1;return Promise.resolve(ao()?.notifyStatus?.()).then(s=>{o||n(s)}).catch(()=>{}),()=>{o=!0}},[]);let a=t==="denied";return(0,pt.createElement)("div",{className:"bt-set-row"},(0,pt.createElement)("div",{className:"bt-set-copy"},(0,pt.createElement)("span",null,h("Notifications")),(0,pt.createElement)("span",{className:"bt-set-hint"},h("Tell me when a Bot answers while I am looking elsewhere.")),a?(0,pt.createElement)("span",{className:"bt-set-hint bt-danger",role:"alert"},h("System notifications are turned off for Godbot. Unread marks still show them.")):null),(0,pt.createElement)("div",{className:"bt-set-control"},(0,pt.createElement)(dn,{label:h("Notifications"),on:e.enabled===!0,onChange:o=>Bl({enabled:o})})))}function ra(e){return sa().muted[e]===!0}function Dl(e){return Bl({mute:{id:e,on:!ra(e)}})}function ia({mode:e,plain:t=!1}){return{shell:e==="bot",conversation:e==="bot"&&!t}}var mn=["shell","conversation"];function _l(e,t){for(let n of[...e].reverse())try{n?.()}catch(a){console.warn(`[Godbot] ${t}`,a)}}function jl(e,{onError:t}={}){let n={shell:[],conversation:[]},a=i=>{let c=n[i];n[i]=[],_l(c,`withdraw ${i}`)},o=i=>{let c=[];try{for(let l of e[i]())l&&c.push(l());return n[i]=c,!0}catch(l){return _l(c,`roll back ${i}`),console.warn(`[Godbot] install ${i}`,l),t?.(i,l),!1}},s={},r={reconcile(i){s=i;for(let c of[...mn].reverse())i[c]||a(c);for(let c of mn)if(!(!i[c]||n[c].length>0)&&!o(c))break},remount(i,c=s){if(mn.includes(i)){for(let l of mn.slice(mn.indexOf(i)+1))a(l);a(i),r.reconcile(c)}},dispose(){for(let i of[...mn].reverse())a(i)}};return r}function fn(e,{priority:t,key:n,id:a}){if(t===void 0)return;let o=e.filter(s=>(n===void 0||s.options?.key===n)&&(a===void 0||s.options?.id===a)).map(s=>(s.options?.priority??0)-1);return Math.min(t,...o)}var Yu=Kt(()=>import("./settings-IUD247HB.js").then(e=>({default:e.SettingsDialog}))),Qu={"settings.launcher":{kind:"single",scope:"root"},"settings.trigger":{kind:"single",scope:"root"},"settings.header":{kind:"single",scope:"root"},"settings.action":{kind:"list",scope:"root"},"settings.close":{kind:"single",scope:"root"},"settings.section":{kind:"list",scope:"root"},"settings.section.icon":{kind:"list",scope:"root",inline:!0},"settings.onboarding":{kind:"list",scope:"root"},"settings.general.item":{kind:"list",scope:"root"}},Xu=new Set(["welcome-notice"]),Zu=160,ep=2e3,tp=800,ql=new Set(["checking","downloading","verifying","installing"]);function ca(e){let t=e,n=new Set;return{getSnapshot:()=>t,subscribe:a=>(n.add(a),()=>n.delete(a)),set:a=>{t=typeof a=="function"?a(t):a;for(let o of[...n])o()}}}var np=e=>(typeof e=="function"?e():e)??"";function la(e,t,n,a){let o=-1,s=-1,r=[];return{getSnapshot:()=>{let i=e.getVersion(n),c=t()?.getSnapshot?.()?.revision??0;return(i!==o||c!==s)&&(o=i,s=c,r=a(e.entries(n))),r},subscribe:i=>{let c=[e.subscribe(n,i)],l=t();return typeof l?.subscribe=="function"&&c.push(l.subscribe(i)),()=>{for(let u of c)u()}}}}var Wl=(e,t)=>e.order-t.order,op=e=>e.map(t=>({id:t.options.id??"",order:t.options.order??0,label:np(t.options.label)})).sort(Wl),Gl=e=>e.map(t=>({id:t.options.id??"",order:t.options.order??0})).sort(Wl),ap=e=>Gl(e).filter(t=>!Xu.has(t.id));function sp(e){let t=ca({failed:!1,opening:!1}),n=!0,a=!1,o=e?.subscribe(s=>{n&&(a=!0,t.set(r=>({...r,presentation:s,failed:!1})))});return e?.status().then(s=>{n&&!a&&t.set(r=>({...r,presentation:s}))},()=>{n&&!a&&t.set(s=>({...s,failed:!0}))}),{store:t,open:()=>{let s=t.getSnapshot();!n||e===void 0||s.opening||ql.has(s.presentation?.phase)||(t.set({...s,opening:!0}),e.open().catch(()=>{n&&t.set(r=>({...r,failed:!0}))}).finally(()=>{n&&t.set(r=>({...r,opening:!1}))}))},dispose:()=>{n=!1,o?.()}}}function rp(e){let t=Object.values(e?.byId??{}).find(n=>(n?.retainedBy?.mainView??0)>0);return e?.phase==="ready"&&(t===void 0||t.blank===!0)}function ip({steps:e,requested:t,active:n,completed:a}){return t!==void 0?e.find(o=>o.id===t):n?e.find(o=>!a.has(o.id)):void 0}function lp(e){let[t,n]=(0,re.useState)(!1),[a,o]=(0,re.useState)(!1),s=(0,re.useRef)(e),r=(0,re.useRef)(void 0);return(0,re.useLayoutEffect)(()=>{let i=s.current;if(s.current=e,e!=="connected"){n(!1);return}(i==="disconnected"||i==="connecting")&&n(!0)},[e]),(0,re.useLayoutEffect)(()=>{if(!t||a)return;let i=setTimeout(()=>n(!1),ep);return()=>clearTimeout(i)},[t,a]),(0,re.useLayoutEffect)(()=>{if(e==="connecting"){r.current=Date.now();return}let i=r.current;if(i===void 0)return;r.current=void 0;let c=tp-(Date.now()-i);if(c<=0)return;o(!0);let l=setTimeout(()=>o(!1),c);return()=>{clearTimeout(l),o(!1)}},[e]),e==="connecting"||a?"connecting":e==="disconnected"?"disconnected":t?"recovered":void 0}var zl={check:"Could not check for updates. Try again later.","check-network":"Could not check for updates. Check your connection and try again.",download:"Could not download the update. Try again.","download-network":"Could not download the update. Check your connection and try again.",install:"Could not install the update. Try again later.","install-network":"Could not install the update. Check your connection and try again.","stop-failed":"Tasks could not stop safely, so the update was not installed. Try again later.","tasks-changed":"New tasks started. Confirm again to stop them and update.","tasks-unavailable":"Task status is not available. Try again when the workspace is ready.","fullscreen-timeout":"Could not leave full screen. Leave full screen and try again."};function Vl(e){let{presentation:t,failed:n}=e;if(n||t===void 0)return{label:h("Retry update"),detail:h("Retry update")};let a={idle:"",checking:h("Checking for updates\u2026"),available:h("New version"),downloading:h("{percent}%",{percent:t.percent??0}),verifying:h("Verifying the update\u2026"),installing:h("Getting ready to restart\u2026"),ready:h("Install and restart"),error:h("Retry update")}[t.phase]??"";return t.phase==="checking"||t.phase==="verifying"||t.phase==="installing"?{label:a,detail:t.version??a}:t.phase==="error"?{label:a,detail:h(zl[t.failure??"install"]??zl.install)}:t.phase==="downloading"&&t.version!==void 0?{label:a,detail:h("Downloading the update: {percent}%, version {version}",{percent:t.percent??0,version:t.version})}:{label:a,detail:t.version===void 0?a:h("{label}: {version}",{label:a,version:t.version})}}var Hl=e=>e.failed||e.presentation!==void 0&&e.presentation.phase!=="idle";function cp({view:e,hidden:t,onOpen:n}){if(t||!Hl(e))return null;let a=Vl(e),o=e.failed||e.presentation?.phase==="error",s=e.opening||ql.has(e.presentation?.phase);return(0,re.createElement)(Un,{label:a.detail,side:"top"},(0,re.createElement)("button",{type:"button",className:"bt-dsh-update","aria-label":a.label,"aria-disabled":s,onClick:()=>{s||n()}},(0,re.createElement)("span",{className:"bt-dsh-update-icon","aria-hidden":!0},o?(0,re.createElement)("span",{className:"bt-dsh-update-dot"}):s?(0,re.createElement)(Xa,{size:14,className:"bt-spin"}):(0,re.createElement)(Qa,{size:14})),(0,re.createElement)("span",null,a.label)))}function dp({useDesktopUpdate:e,useConnectionState:t}){let n=e(s=>s),a=t(s=>s);if((a==="disconnected"||a==="connecting")&&n.presentation?.phase!=="installing"||!Hl(n))return null;let o=Vl(n);return(0,re.createElement)(Un,{label:o.detail,side:"right"},(0,re.createElement)("span",{role:"img","aria-label":o.label,className:"bt-dsh-update-badge"}))}function up({wide:e}){return(0,re.createElement)(re.Fragment,null,(0,re.createElement)(Sn),e?(0,re.createElement)("span",{className:"bt-settings-trigger-label"},h("Settings")):null)}function pp(e){let{wide:t,renderSlot:n,actions:a,useUi:o,useRoster:s,useUpdate:r,useSessions:i,useSections:c,useGeneralItems:l,useOnboardingSteps:u,useOnboardingRequest:p,useConnectionState:f,useDesktopUpdate:g,useSettingsShortcut:b,reconnect:w,openDesktopUpdate:m,openOnboarding:y,finishOnboarding:x,holdSeat:S}=e,I=o(P=>P.settings),C=s(P=>P),B=c(P=>P),A=l(P=>P),j=u(P=>P),U=p(P=>P),W=f(P=>P),J=g(P=>P),ne=b(P=>P),F=i(rp),[ae,ye]=(0,re.useState)(()=>new Set);(0,re.useEffect)(()=>{F||ye(new Set)},[F]);let oe=ip({steps:j,requested:U,active:F,completed:ae}),he=(0,re.useRef)(oe);(0,re.useEffect)(()=>{let P=he.current===void 0&&oe!==void 0;he.current=oe,P&&I&&a.closeSettings()},[oe,I]);let Me=P=>{x(),ye(T=>T.has(P)?T:new Set([...T,P]))},Ae=lp(W),Ze=J.presentation?.phase==="installing",[De,et]=ln(I,Zu),me=!!De;(0,re.useEffect)(()=>me?a.holdSettingsLook?.():void 0,[me]),(0,re.useLayoutEffect)(()=>S?.(),[]);let Se=I!=null,ze=()=>a.openSettings("general");return(0,re.createElement)(re.Fragment,null,(0,re.createElement)("div",{className:"bt-settings-row","data-rail":t?void 0:""},n("settings.launcher",{wide:t,settingsOpen:Se,openSettings:ze,openOnboarding:y,...ne?.keys?.length?{settingsShortcut:{keys:ne.keys,aria:ne.aria}}:{}},{fallback:(0,re.createElement)(Un,{disabled:Se,label:h("Settings"),shortcutKeys:ne?.keys},(0,re.createElement)("button",{type:"button",className:"bt-settings-trigger","aria-label":h("Settings"),"aria-keyshortcuts":ne?.aria,"aria-haspopup":"dialog","aria-expanded":Se,onClick:ze},n("settings.trigger",{wide:t})))}),(0,re.createElement)(Ya,{state:t&&!Ze?Ae:void 0,disconnectedLabel:h("Connection lost. Refresh to retry"),connectingLabel:h("Reconnecting"),recoveredLabel:h("Connected"),reconnectActionLabel:h("Connection lost. Reconnect now"),restartActionLabel:h("Connection dropped and retrying. Reconnect now"),onReconnect:w}),t?(0,re.createElement)(cp,{view:J,hidden:Ae!==void 0&&!Ze,onOpen:m}):null),De?(0,Fl.createPortal)((0,re.createElement)(Jt,{fallback:(0,re.createElement)(Et,{variant:"panel",overlay:!0,label:h("Loading\u2026")})},(0,re.createElement)(Yu,{page:De.page,id:De.id,roster:C,actions:a,useUpdate:r,leaving:et,dsh:{sections:B,items:A,renderSlot:n}})),document.body):null,oe!==void 0?n("settings.onboarding",{stepId:oe.id,explicit:U!==void 0,complete:()=>Me(oe.id),openSection:P=>{x(),a.openSettings(...bp(P))}},{only:oe.id}):null)}function bp(e){return e==="general"?["general"]:e==="models"?["models"]:["dsh",e]}function $l(e,t,n){let a=e?.version!==t?.version?"version":"commit";return[e?.[a]??n,t?.[a]??n]}function Ul({label:e,from:t,to:n,done:a}){return(0,re.createElement)(re.Fragment,null,(0,re.createElement)("span",{className:"bt-release-label"},e),(0,re.createElement)("span",{className:`bt-release-name${a?" bt-release-faded":""}`},t),(0,re.createElement)("span",{"aria-hidden":!0,className:`bt-release-line${a?" bt-release-done":""}`}),(0,re.createElement)("span",{className:`bt-release-name${a?"":" bt-release-faded"}`},n))}function gp({useReleaseChange:e,dismissRelease:t,reloadPage:n}){let a=e(l=>l);if(a==null)return null;let o=h("Unknown"),[s,r]=$l(a.previous,a.host,o),[i,c]=$l(a.page,a.host,o);return(0,re.createElement)(Pt,{title:h("The service version changed"),close:t,closeLabel:h("Not now"),dismissOnBackdrop:!0},(0,re.createElement)("p",null,h("This page paused live updates. Reload to load the new version.")),(0,re.createElement)("div",{className:"bt-release-grid"},(0,re.createElement)(Ul,{label:h("Service"),from:s,to:r,done:!0}),(0,re.createElement)(Ul,{label:h("Page"),from:i,to:c,done:!1})),(0,re.createElement)("div",{className:"gb-modal-actions bt-release-actions"},(0,re.createElement)("button",{type:"button",onClick:t},h("Not now")),(0,re.createElement)("button",{type:"button",className:"gb-modal-primary",onClick:n},h("Reload to load the new version"))))}function mp({useDocument:e,openDocument:t,loadDocument:n}){let a=e(o=>o);return(0,re.useEffect)(()=>{n()},[]),a.status!=="ready"?null:(0,re.createElement)("div",{className:"bt-doc-action"},a.error?(0,re.createElement)("span",{className:"bt-danger bt-set-hint",role:"alert"},h("Could not open the settings file")):null,(0,re.createElement)("button",{type:"button",className:"bt-soft bt-soft-sm",disabled:a.opening,onClick:t},h("Open settings file")))}function fp(e,t){let n=ca({status:"idle",opening:!1,error:null}),a=null,o=()=>{let s=e.getSnapshot();if(s.view===void 0){s.error!==null&&s.error!==void 0&&n.set(r=>({...r,status:"unavailable",error:s.error}));return}n.set(r=>({...r,status:s.view.hasDocument?"ready":"unavailable",error:null}))};return{store:n,load:async()=>{a??=e.subscribe(o),n.set(s=>({...s,status:s.status==="ready"?"ready":"loading",error:null})),await e.ensure(),o()},open:async()=>{let s=n.getSnapshot();if(!(s.status!=="ready"||s.opening)){n.set(r=>({...r,opening:!0,error:null}));try{let r=await t();r.ok||n.set(i=>({...i,error:r.error?.message??"failed"}))}catch(r){n.set(i=>({...i,error:String(r?.message??r)}))}finally{n.set(r=>({...r,opening:!1}))}}},dispose:()=>{a?.(),a=null}}}function hp({useDeveloperTools:e,setEnabled:t}){let n=e(i=>i),[a,o]=(0,re.useState)(!1),[s,r]=(0,re.useState)(!1);return(0,re.createElement)("div",{className:"bt-set-row"},(0,re.createElement)("div",{className:"bt-set-copy"},(0,re.createElement)("span",null,h("Show code work view")),s?(0,re.createElement)("span",{className:"bt-set-hint bt-danger",role:"alert"},h("Could not save. Try again.")):null),(0,re.createElement)("div",{className:"bt-set-control"},(0,re.createElement)(dn,{label:h("Show code work view"),on:n===!0,disabled:a||n===void 0,onChange:i=>{o(!0),r(!1),Promise.resolve(t(i)).catch(()=>r(!0)).finally(()=>o(!1))}})))}function vp(e){let t=0;return{hold:()=>{t+=1,e?.set(!0);let n=!1;return()=>{n||(n=!0,t-=1,t===0&&e?.set(!1))}}}}function Kl(e,{face:t,actions:n,ui:a,held:o}){let s=e.slots,r=()=>e.get("locale"),i=ca(void 0),c=C=>{n.closeSettings(),i.set(C)},l=()=>i.set(void 0),u=globalThis.dshDesktop,p=sp(u?.protocolVersion===1?u.updates:void 0),f={getSnapshot:()=>e.get("connection")?.state.getSnapshot(),subscribe:C=>e.get("connection")?.state.subscribe(C)??(()=>{})},g={getSnapshot:()=>e.get("shortcuts")?.catalog.getSnapshot().find(C=>C.id==="settings.open"),subscribe:C=>e.get("shortcuts")?.catalog.subscribe(C)??(()=>{})},b=la(s,r,"settings.section",op),w=la(s,r,"settings.general.item",Gl),m=la(s,r,"settings.onboarding",ap),y=vp(o),x=()=>{let C=t();return{...C,reconnect:()=>e.get("connection")?.reconnect(),openDesktopUpdate:()=>p.open(),openOnboarding:c,finishOnboarding:l,holdSeat:y.hold,hooks:{...C.hooks,sections:b,generalItems:w,onboardingSteps:m,onboardingRequest:i,connectionState:f,desktopUpdate:p.store,settingsShortcut:g}}},S=[()=>p.dispose(),s.inject("sidebar.settings",()=>{let C;try{C=s.register({name:"sidebar.settings",inject:x,children:Qu},pp)}catch(A){return console.warn("[Godbot] DSH settings shell is on; Godbot settings show its own pages only",A),()=>{}}let B=s.inject("settings.trigger",()=>s.register({name:"settings.trigger"},up));return()=>{B(),C()}})];u?.protocolVersion===1&&S.push(s.inject("sidebar.toggle.badge",()=>s.register({name:"sidebar.toggle.badge",inject:()=>({hooks:{desktopUpdate:p.store,connectionState:f}})},dp)));let I=[e.inject(["shortcuts"],C=>{C.effect(()=>C.shortcuts.register({id:"settings.open",label:()=>h("Open settings"),aliases:["settings","preferences"],defaults:{"desktop:macos":{code:"Comma",modifiers:["primary"]},"desktop:windows":{code:"Comma",modifiers:["primary"]},"desktop:linux":{code:"Comma",modifiers:["primary"]},"web:macos":{code:"Comma",modifiers:["primary","alt"]},"web:windows":{code:"Comma",modifiers:["primary","alt"]}},regions:["page","editable","terminal"],modals:["settings"],resolve:({modal:B})=>a.getSnapshot().settings?{status:"handled",run:()=>n.closeSettings()}:B!==null&&B!=="settings"?{status:"blocked",reason:"modal"}:{status:"handled",run:()=>n.openSettings("general")}}),"godbot: settings command")}),e.inject(["modules"],C=>{let B="shell.overlay",A="host-release-change";C.effect(()=>s.inject(B,()=>s.register({name:B,id:A,priority:fn(s.entries(B),{id:A,priority:-100}),inject:()=>({dismissRelease:()=>C.modules.entries.dismissRelease(),reloadPage:()=>globalThis.location.reload(),hooks:{releaseChange:C.modules.entries.releaseChange}})},gp)),"godbot: host release prompt")}),e.effect(()=>s.inject("settings.general.item",()=>s.register({name:"settings.general.item",id:"notifications",order:5},Ml)),"godbot: notifications row"),e.inject(["configForms"],C=>{C.effect(()=>s.inject("settings.general.item",()=>s.register({name:"settings.general.item",id:"developer-tools",order:15,inject:()=>({hooks:{developerTools:C.configForms.developerTools.enabled},setEnabled:async B=>{let A=C.configForms.get("ui-settings"),j=A.getSnapshot().value?.enabled,U=Date.now();await C.configForms.developerTools.setEnabled(B),j!==void 0&&j!==B&&A.getSnapshot().value?.enabled===B&&e.get("productAnalytics")?.track("code_work_view_toggle",{is_enabled:B},U)}})},hp)),"godbot: code work view row")}),e.inject(["remote","remote.settings","configForms"],C=>{C.remote.$host?.isLoopback&&C.effect(()=>{let B=fp(C.configForms.describe(),()=>C.remote.settings.openSettingsDocument()),A=s.inject("settings.action",()=>s.register({name:"settings.action",id:"open-document",order:0,inject:()=>({hooks:{document:B.store},openDocument:()=>{B.open()},loadDocument:()=>{B.load()}})},mp));return()=>{A(),B.dispose()}},"godbot: settings file action")})];return{openOnboarding:c,dispose:()=>{for(let C of I)C.dispose();for(let C of S)C()}}}var Jl=`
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
`;var Yl="@deepseek-ai/dsh-experimental-voice-input-bundle",Ql=new Set(["ready","standby","waking"]);async function ua(e){let t=await e.catalog();if(!t?.ok)throw new Error(t?.error?.message??"Speech catalog failed");let n=t.value,a=n.providers.find(o=>o.id===n.selection.providerId);return{catalog:n,usable:Ql.has(a?.preparation?.phase)}}async function Xl(e,t){try{return(await e.prepare(t))?.ok!==!1}catch{return!1}}function Zl(e){let t=e.providers.find(a=>a.id===e.selection.providerId)?.preparation;return t===void 0?{state:"done",failed:!1}:Ql.has(t.phase)?{state:"usable"}:t.phase==="failed"||t.phase==="cancelled"||t.phase==="unprepared"?{state:"done",failed:t.phase==="failed"}:{state:"waiting",pct:t.phase==="downloading"&&t.totalBytes?Math.floor(t.completedBytes/t.totalBytes*100):void 0}}function yp(e,t=16e3){let n=new Uint8Array(44+e.length*2),a=new DataView(n.buffer),o=(s,r)=>{for(let i=0;i<r.length;i+=1)n[s+i]=r.charCodeAt(i)};return o(0,"RIFF"),a.setUint32(4,36+e.length*2,!0),o(8,"WAVEfmt "),a.setUint32(16,16,!0),a.setUint16(20,1,!0),a.setUint16(22,1,!0),a.setUint32(24,t,!0),a.setUint32(28,t*2,!0),a.setUint16(32,2,!0),a.setUint16(34,16,!0),o(36,"data"),a.setUint32(40,e.length*2,!0),e.forEach((s,r)=>{let i=Math.max(-1,Math.min(1,s));a.setInt16(44+r*2,i<0?Math.round(i*32768):Math.round(i*32767),!0)}),n}function wp(e){let t="";for(let n=0;n<e.length;n+=32768)t+=String.fromCharCode(...e.subarray(n,n+32768));return btoa(t)}var da=(e,t)=>Object.assign(new Error(e),{kind:e,cause:t});async function ec(){let e=navigator.mediaDevices;if(!e?.getUserMedia||typeof MediaRecorder>"u")throw da("unavailable");let t;try{t=await e.getUserMedia({audio:{echoCancellation:!0,noiseSuppression:!0},video:!1})}catch(l){throw da(l?.name==="NotAllowedError"?"blocked":"failed",l)}let n=new AudioContext,a=n.createAnalyser();a.fftSize=512,n.createMediaStreamSource(t).connect(a);let o=new Float32Array(a.fftSize),s=new MediaRecorder(t),r=[];s.ondataavailable=l=>{l.data.size>0&&r.push(l.data)},s.start();let i=!1,c=()=>{i||(i=!0,s.state!=="inactive"&&s.stop(),t.getTracks().forEach(l=>l.stop()),n.close().catch(()=>{}))};return{level(){if(i)return 0;a.getFloatTimeDomainData(o);let l=0;for(let u of o)l+=u*u;return Math.min(1,Math.sqrt(l/o.length)*4)},cancel:c,async finish(l){if(i||s.state==="inactive")return c(),null;try{await new Promise(w=>{s.onstop=w,s.stop()}),t.getTracks().forEach(w=>w.stop());let u=new Blob(r,{type:s.mimeType});if(u.size===0)return null;let p=await n.decodeAudioData(await u.arrayBuffer()),f=Math.max(1,Math.floor(Math.min(p.duration,l)*16e3)),g=new OfflineAudioContext(1,f,16e3),b=g.createBufferSource();return b.buffer=p,b.connect(g.destination),b.start(),yp((await g.startRendering()).getChannelData(0))}finally{c()}}}}async function tc(e,t,n,a){if(n.byteLength>t.maxAudioBytes)throw da("too-long");let o=await e.transcribe({audioBase64:wp(n),...t.selection},a);if(!o?.ok)throw Object.assign(new Error(o?.error?.message??"Transcription failed"),{kind:"service"});return String(o.value?.text??"").trim()}function nc(e,t){let n=e?.timeline?.turns?.get(t);if(n===void 0)return;let a=n.data?.get("turn-tail")?.closing;if(a!==void 0)return a===null?"":(a.blocks??[]).filter(o=>o.kind==="text"&&o.text.trim()!=="").map(o=>o.text).join(`

`)}function oc({loud:e=.12,quiet:t=.06,quietMs:n=1200}={}){let a=0,o=0;return(s,r)=>s>=e?(a||=r,o=0,"speech"):a?(s<t&&(o||=r),o&&r-o>=n?"done":"speech"):"waiting"}var ac=e=>e.find(t=>t.store&&typeof t.inject=="function");function xp(e,t){let n=ac(e);return{...n?{store:n.store}:{},inject:(...a)=>{let o=n?.inject(...a)??{},s=t();return{...o,...s,hooks:{...o.hooks,...s.hooks}}}}}function sc(e,t,n,a){let o="conversation.session.header",s,r,i=()=>{let l=e.entries(o).filter(p=>p.component!==n),u=ac(l);r&&s===u||(r?.(),s=u,r=e.register({name:o,priority:fn(l,{priority:a}),...xp(l,t)},n))},c=e.subscribe(o,i);try{i()}catch(l){throw c(),l}return()=>{c(),r?.()}}var en=Re(Oe(),1);function rc(e){if(typeof e!="string"||!e.includes("?"))return null;let t=new URLSearchParams(e.slice(e.indexOf("?")+1)),n=t.get("sessionId"),a=t.get("seq"),o=t.get("index"),s=a===null?NaN:Number(a),r=o===null?NaN:Number(o);return typeof n!="string"||n===""||!Number.isInteger(s)||!Number.isInteger(r)?null:{sessionId:n,seq:s,index:r}}function ic({actionUrl:e,available:t=!0,pending:n=!1}){let[a,o]=(0,en.useState)(!1),[s,r]=(0,en.useState)(null),i=rc(e);return i===null?null:(0,en.createElement)("span",{className:"bt-file-save"},(0,en.createElement)("button",{type:"button",className:"bt-soft bt-soft-sm",disabled:a||n||t!==!0,onClick:()=>{o(!0),r(null),(async()=>{let l=[],u;for await(let g of Ka(Ee,i))l.push(g.data),u=g;let p=URL.createObjectURL(new Blob(l,{type:u.mime})),f=Object.assign(document.createElement("a"),{href:p,download:u.name});document.body.append(f),f.click(),f.remove(),setTimeout(()=>URL.revokeObjectURL(p),1e4)})().catch(l=>r(l?.message??h("Could not save this file"))).finally(()=>o(!1))}},a?h("Saving\u2026"):h("Save")),s===null?null:(0,en.createElement)("span",{className:"bt-set-hint",role:"alert"},s))}function lc(e,t){return(n,a)=>e?.get?.("chatFileMentions")?.forClosing(n,t,a)}var Ke=Re(Oe(),1);var xt=Re($a(),1);var le=Re(Oe(),1);var lt=Re(Oe(),1);var kp=1500,cc=[],Sp=[],Np=3e3,pa=e=>typeof e=="string"&&e.length>kp?e:null,Cp=e=>`Pasted text (${e.length} characters).txt`,Tp=(e,t)=>e.attachmentId===null||t.includes(e.attachmentId);function Ep(e){let t=e.querySelector('[data-slot="conversation.input.attachments"] [role="group"]');return t===null?[]:[...t.children].map(n=>{let a=n.querySelector("img[alt]")?.getAttribute("alt")??"";return a!==""?a:n.querySelector("[title]")?.getAttribute("title")??""})}function Ip(e,t,n){if(n.length!==t.length)return[];let a=new Set;for(let s of e)s.attachmentId!==null&&a.add(s.attachmentId);let o=[];for(let s of e){if(s.attachmentId!==null||!s.name)continue;let r=n.findIndex((i,c)=>i===s.name&&!a.has(t[c]));r!==-1&&(a.add(t[r]),o.push({blockId:s.id,attachmentId:t[r]}))}return o}function Ap({block:e,inputActions:t,draft:n=""}){let a=e?.text??"";return a===""||!t?!1:(e.attachmentId&&typeof t.removeAttachment=="function"&&t.removeAttachment(e.attachmentId),typeof t.insertText=="function"&&t.insertText(a,t.captureInsertion())||t.setDraft?.(`${n}${a}`),!0)}function Rp({event:e,card:t,sessionId:n,actions:a}){if((e.clipboardData?.files?.length??0)>0)return null;let o=pa(e.clipboardData?.getData("text/plain")??"");if(o===null)return null;let s=t.querySelector("input[type=file]");if(s==null)return null;let r=new File([o],Cp(o),{type:"text/plain"});e.preventDefault(),e.stopPropagation();let i=new DataTransfer;return i.items.add(r),s.files=i.files,s.dispatchEvent(new Event("change",{bubbles:!0})),a.addPaste(n,o,r.name),r.name}function ba({text:e,onPutBack:t,onRemove:n}){return(0,lt.createElement)("div",{className:"bt-paste-card"},(0,lt.createElement)("span",{className:"bt-paste-icon","aria-hidden":!0},(0,lt.createElement)(as)),(0,lt.createElement)("span",{className:"bt-paste-label"},h("Pasted text \xB7 {count} characters",{count:e.length.toLocaleString()})),t===void 0?null:(0,lt.createElement)("button",{type:"button",className:"bt-paste-put",title:h("Put back into the box"),onClick:t},h("Put back")),(0,lt.createElement)("button",{type:"button",className:"bt-paste-x","aria-label":h("Remove pasted text"),title:h("Remove pasted text"),onClick:n},"\xD7"))}function dc({sessionId:e,inputActions:t,useUi:n,useInput:a,actions:o}){let s=n(c=>c.paste?.[e])??cc,r=a?.(c=>c.draft)??"";if(s.length===0)return null;let i=c=>{c.attachmentId&&typeof t?.removeAttachment=="function"&&t.removeAttachment(c.attachmentId),o.removePaste(e,[c.id])};return(0,lt.createElement)("div",{className:"bt-paste-dock"},s.map(c=>(0,lt.createElement)(ba,{key:c.id,text:c.text,onPutBack:()=>{Ap({block:c,inputActions:t,draft:r})&&o.removePaste(e,[c.id])},onRemove:()=>i(c)})))}function uc({sessionId:e,inputActions:t,useInput:n,useUi:a,actions:o}){let s=(0,lt.useRef)(null),r=a(l=>l.paste?.[e])??cc,i=n?.(l=>l.attachmentIds)??Sp,c=(0,lt.useRef)({blocks:r,ids:i});return c.current={blocks:r,ids:i},(0,lt.useEffect)(()=>{if(!r.some(f=>f.attachmentId===null))return;let l=s.current?.closest("[data-composer-card]");if(l==null)return;let u=()=>{let{blocks:f,ids:g}=c.current;if(!f.some(w=>w.attachmentId===null))return;let b=Ip(f,g,Ep(l));b.length>0&&o.linkPastes(e,b)};u();let p=new MutationObserver(u);return p.observe(l,{childList:!0,subtree:!0}),()=>p.disconnect()},[i,r]),(0,lt.useEffect)(()=>{let l=c.current.blocks.filter(u=>!Tp(u,i));l.length>0&&o.removePaste(e,l.map(u=>u.id))},[i]),(0,lt.useEffect)(()=>{let l=r.filter(p=>p.attachmentId===null);if(l.length===0)return;let u=setTimeout(()=>{for(let p of l){let f=c.current.blocks.find(g=>g.id===p.id);f===void 0||f.attachmentId!==null||(t?.insertText?.(p.text,t?.captureInsertion?.()),o.removePaste(e,[p.id]))}},Np);return()=>clearTimeout(u)},[r]),(0,lt.useEffect)(()=>{let l=s.current?.closest("[data-composer-card]");if(l==null)return;let u=()=>{for(let f of r)if(f.attachmentId!==null)for(let g of l.querySelectorAll("[title]"))g.getAttribute("title")===f.name&&g.setAttribute("data-bt-paste","")};u();let p=new MutationObserver(u);return p.observe(l,{childList:!0,subtree:!0}),()=>p.disconnect()},[r,i]),(0,lt.useEffect)(()=>{let l=s.current?.closest("[data-composer-card]");if(l==null)return;let u=p=>{Rp({event:p,card:l,sessionId:e,actions:o})};return l.addEventListener("paste",u,!0),()=>l.removeEventListener("paste",u,!0)},[e]),(0,lt.createElement)("span",{ref:s,className:"bt-paste-guard","aria-hidden":!0})}var pc=`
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
`;function bc({mode:e,sectionId:t=null,paneLeft:n,roster:a,actions:o}){let[s,r]=(0,le.useState)(""),[i,c]=(0,le.useState)([]),[l,u]=(0,le.useState)(e==="group"),[p,f]=(0,le.useState)(null),[g,b]=(0,le.useState)(""),[w,m]=(0,le.useState)(null),[y,x]=(0,le.useState)(!1),[S,I]=(0,le.useState)(""),[C,B]=(0,le.useState)(0),[A,j]=(0,le.useState)(e==="create"?{name:"",fromList:!1,sectionId:t}:null),U=(0,le.useRef)(null),W=(0,le.useRef)(null),J=()=>`${g}${w?.text??""}`,ne=()=>o.closeOverlay();cn(ne);let F=s.trim().toLowerCase(),ae=a.bots.filter(L=>(!l||!L.private)&&!i.includes(L.id)&&L.id!==p&&(F===""||L.name.toLowerCase().includes(F)||(L.role??"").toLowerCase().includes(F))),ye=l&&p===null,oe=a.bots.some(L=>L.name.toLowerCase()===F),he=i.map(L=>a.byId[L]).filter(Boolean),Me=async L=>{if(!y){I(""),x(!0);try{await L()}catch(G){I(G?.message??String(G))}finally{x(!1)}}},Ae=L=>{c(G=>[...G,L.id]),r(""),B(0),U.current?.focus()},Ze=L=>{f(L.id),r(""),B(0),U.current?.focus()},De=L=>Me(async()=>{if(ye){Ze(L);return}if(l||i.length>0){Ae(L);return}(L.hidden||t&&L.sectionId!==t)&&await o.setFlags(L.id,{...L.hidden?{hidden:!1}:{},...t?{sectionId:t}:{}}),J().trim()&&await o.send(L.id,J().trim()),o.openSession(L.id),ne()}),et=()=>{y||(I(""),j({name:s.trim()!==""&&!oe?s.trim():"",fromList:!0,sectionId:t}))},me=L=>{ne(),o.openSession(L.id),o.openBotDetails(L.id)},Se=async()=>{if(p===null||i.length===0)return;let L=J().trim(),G=await o.createRoom([p,...i],{admin:p,...t?{sectionId:t}:{},...L?{}:{greet:!0}});L&&await o.send(G.id,L),o.openSession(G.id),ne()},ze=()=>Me(Se),P=()=>Me(async()=>{let L=J().trim();if(l&&p!==null){await Se();return}if(L===""||i.length===0)return;if(i.length===1){t&&await o.setFlags(i[0],{sectionId:t}),await o.send(i[0],L),o.openSession(i[0]),ne();return}let G=await o.createRoom(i,t?{sectionId:t}:{});await o.send(G.id,L),o.openSession(G.id),ne()}),T=[];!l&&i.length===0&&e!=="search"&&F===""&&(T.push({key:"new",icon:(0,le.createElement)(Ft),label:h("Create new Bot"),run:et}),T.push({key:"group",icon:(0,le.createElement)(sn),label:h("Create group chat"),run:()=>{u(!0),B(0),U.current?.focus()}}),(a.agents??[]).length===0&&o.addAgent&&T.push({key:"agent",icon:(0,le.createElement)(tr,{size:16}),label:h("Add DSH Agent"),run:()=>Me(async()=>{await o.addAgent(),ne()})}));for(let L of ae)T.push({key:L.id,bot:L,label:L.name,hint:ye?h("Make admin"):l||i.length>0?h("Add to group chat"):void 0,run:()=>De(L)});F!==""&&!oe&&e!=="search"&&T.push({key:"create",icon:(0,le.createElement)(Ft),label:h("Create new Bot \u201C{name}\u201D",{name:s.trim()}),run:et});let k=Math.min(C,Math.max(T.length-1,0)),N=T.map(L=>L.key).join(`
`),M=Ws(`${k}
${N}`,{axis:"y",...qs});Gs(M.box,N,"[data-flip]");let z=(0,le.useRef)(null);if(Vs(z,N),A)return(0,le.createElement)("div",{className:"bt-pane",style:{left:n}},(0,le.createElement)(vi,{roster:a,actions:o,start:A,brief:J().trim(),canGoBack:A.fromList,onBack:A.fromList?()=>{j(null),setTimeout(()=>U.current?.focus())}:ne,onCreated:me}));let ee=p===null?void 0:a.byId[p],ie=ee?[ee,...he]:he,we=ie.length>0?h("Message {name}",{name:ie.map(L=>L.name).join(h(" and "))}):h("Message Bot"),K=()=>{i.length>0?c(L=>L.slice(0,-1)):p!==null&&f(null)};return(0,le.createElement)("div",{className:"bt-pane",style:{left:n}},(0,le.createElement)("div",{className:"bt-newchat",role:"dialog","aria-label":e==="search"?h("Search"):h("New chat")},(0,le.createElement)("div",{className:"bt-to"},(0,le.createElement)("span",{className:"bt-to-label"},h("To:")),ee?(0,le.createElement)("span",{key:ee.id,className:"bt-token bt-token-admin",title:h("Admin")},(0,le.createElement)(It,{bot:ee,size:16}),ee.name,(0,le.createElement)(Uo),(0,le.createElement)("button",{type:"button","aria-label":h("Remove {name}",{name:ee.name}),onClick:()=>f(null)},"\xD7")):null,ye?(0,le.createElement)("span",{className:"bt-to-star","aria-hidden":!0},(0,le.createElement)(Uo)):null,he.map(L=>(0,le.createElement)("span",{key:L.id,className:"bt-token"},(0,le.createElement)(It,{bot:L,size:16}),L.name,(0,le.createElement)("button",{type:"button","aria-label":h("Remove {name}",{name:L.name}),onClick:()=>c(G=>G.filter($e=>$e!==L.id))},"\xD7"))),(0,le.createElement)("input",{ref:U,autoFocus:!0,value:s,"aria-label":h("Recipient"),placeholder:e==="search"?h("Search Bots\u2026"):ye?h("Choose the group admin"):l?h("Who to chat with\u2026"):h("Start a chat with\u2026"),onChange:L=>{r(L.target.value),B(0)},onKeyDown:L=>{L.nativeEvent.isComposing||(L.key==="ArrowDown"?(L.preventDefault(),B(Math.min(k+1,T.length-1))):L.key==="ArrowUp"?(L.preventDefault(),B(Math.max(k-1,0))):L.key==="Enter"&&T[k]?(L.preventDefault(),T[k].run()):L.key==="Backspace"&&s===""&&K())}}),l&&p!==null?(0,le.createElement)("button",{type:"button",className:"bt-send bt-to-create",disabled:y||i.length===0,title:i.length===0?h("Add at least one more Bot"):void 0,onClick:ze},h("Create group chat")):null,(0,le.createElement)("button",{type:"button",className:"bt-x","aria-label":h("Close new chat"),onClick:ne},"\xD7")),(0,le.createElement)("div",{ref:z,className:"bt-drop"},(0,le.createElement)("div",{ref:M.box,role:"listbox","aria-label":h("Recipients"),className:"bt-drop-list"},(0,le.createElement)("span",{ref:M.thumb,className:"bt-thumb","aria-hidden":!0}),T.length===0?(0,le.createElement)("div",{className:"bt-hint"},e==="search"?h("No Bots match"):h("Type a name to create a Bot")):T.map((L,G)=>(0,le.createElement)("button",{key:L.key,type:"button",role:"option",className:"bt-option","aria-selected":G===k,"data-flip":L.key,onMouseEnter:()=>B(G),onClick:L.run},L.bot?(0,le.createElement)(It,{bot:L.bot,size:22}):(0,le.createElement)("span",{className:"bt-option-icon"},L.icon),(0,le.createElement)("span",{className:"bt-option-label"},L.label),L.hint&&G===k?(0,le.createElement)("span",{className:"bt-option-hint"},L.hint):null)))),(0,le.createElement)("div",{className:"bt-nc-spacer"}),S?(0,le.createElement)("div",{className:"bt-error"},S):null,(0,le.createElement)("div",{className:"bt-nc-compose"},w===null?null:(0,le.createElement)("div",{className:"bt-paste-dock"},(0,le.createElement)(ba,{text:w.text,onPutBack:()=>{b(L=>`${L}${w.text}`),m(null),W.current?.focus()},onRemove:()=>m(null)})),(0,le.createElement)("div",{className:"bt-nc-card"},(0,le.createElement)("span",{className:"bt-nc-plus","aria-hidden":!0},(0,le.createElement)(Ft)),(0,le.createElement)("textarea",{ref:W,rows:1,value:g,placeholder:we,"aria-label":we,onChange:L=>b(L.target.value),onPaste:L=>{if((L.clipboardData?.files?.length??0)>0)return;let G=pa(L.clipboardData?.getData("text/plain")??"");G!==null&&(L.preventDefault(),m({text:G}))},onKeyDown:L=>{L.key==="Enter"&&rr(a.prefs)&&!L.shiftKey&&!L.nativeEvent.isComposing&&(L.preventDefault(),P())}}),(0,le.createElement)("button",{type:"button",className:"bt-nc-send","aria-label":h("Send message"),disabled:y||J().trim()===""||i.length===0,onClick:P},(0,le.createElement)(Za))))))}var be=Re(Oe(),1);var Lp=e=>Fs(e).replace(/```[\s\S]*?```/g," ").replace(/\[([^\]]*)\]\([^)]*\)/g,"$1").replace(/[*_`#>|~-]+/g," ").replace(/\s+/g," ").trim(),gc={listening:"Listening",thinking:"Thinking",speaking:"Speaking",paused:"Paused",setup:"Voice input needs its speech model",preparing:"Preparing voice input\u2026",unsupported:"Voice chat is not available in this browser"},mc={blocked:"Microphone access is blocked",unavailable:"Voice chat is not available in this browser","too-long":"That was too long to recognize"};function Op(e,t,n){let a=()=>{},o=!1,s=()=>{if(o)return;let r=e();r!==void 0&&(o=!0,a(),n(r))};return a=t(s),s(),()=>{o=!0,a()}}function Bp(e){let[t,n]=(0,be.useState)(0);return(0,be.useEffect)(()=>{if(!e||!navigator.mediaDevices?.getUserMedia)return;let a=null,o=null,s=0,r=!1;return navigator.mediaDevices.getUserMedia({audio:!0}).then(i=>{if(r){i.getTracks().forEach(f=>f.stop());return}a=i,o=new AudioContext;let c=o.createAnalyser();c.fftSize=256,o.createMediaStreamSource(i).connect(c);let l=new Uint8Array(c.frequencyBinCount),u=0,p=()=>{c.getByteTimeDomainData(l);let f=0;for(let g of l)f+=((g-128)/128)**2;u=u*.8+Math.min(1,Math.sqrt(f/l.length)*4)*.2,n(Math.round(u*100)/100),s=requestAnimationFrame(p)};p()}).catch(()=>{}),()=>{r=!0,cancelAnimationFrame(s),a?.getTracks().forEach(i=>i.stop()),o?.close().catch(()=>{}),n(0)}},[e]),t}function fc({sessionId:e,paneLeft:t,roster:n,actions:a,useSessions:o,useSessionStatus:s}){let r=n.byId[e],i=n.roomsById[e],c=r?.name??i?.name??h("Bot"),l=s(k=>k.get(e)?.running===!0),u=o(k=>{let N=k.projectionsBySession?.[e]?.values?.turnOutline??k.byId[e]?.projectionValues?.turnOutline,M=Array.isArray(N)?N[N.length-1]:void 0;return M?`${N.length}|${M.turn}`:"0|"}),[p]=(0,be.useState)(()=>a.speech()),[f,g]=(0,be.useState)(p?"starting":Oi()?"listening":"unsupported"),[b,w]=(0,be.useState)(null),[m,y]=(0,be.useState)(""),[x,S]=(0,be.useState)(""),[I,C]=(0,be.useState)(""),[B,A]=(0,be.useState)(0),[j,U]=(0,be.useState)(0),W=(0,be.useRef)(null),J=(0,be.useRef)(u);J.current=u;let ne=(0,be.useRef)(0),F=(0,be.useRef)(null),ae=(0,be.useCallback)(()=>{ne.current+=1,F.current?.abort(),F.current=null,window.speechSynthesis?.cancel()},[]);(0,be.useLayoutEffect)(()=>ae,[e,ae]);let ye=()=>{ae(),a.closeVoice()};cn(ye);let oe=k=>{let N=ne.current;y(k),g("thinking"),W.current=J.current.split("|")[0],a.send(e,k.trim()).catch(()=>{ne.current===N&&g("listening")})},he=Bi((k,N)=>{y(k),N&&(he.stop(),oe(k))});(0,be.useEffect)(()=>{if(!I)return;let k=setTimeout(()=>C(""),2600);return()=>clearTimeout(k)},[I]),(0,be.useEffect)(()=>{if(!p)return;let k=!0;return ua(p).then(({catalog:N,usable:M})=>{k&&(w(N),g(M?"listening":"setup"))},()=>{k&&g("setup")}),()=>{k=!1}},[p]);let Me=f==="listening";(0,be.useEffect)(()=>{if(p||!Me||he.listening)return;let k=setTimeout(()=>he.start({continuous:!1,onEnd:()=>{}}),250);return()=>clearTimeout(k)},[Me,he.listening]),(0,be.useEffect)(()=>{f!=="listening"&&he.stop()},[f]),(0,be.useEffect)(()=>{if(!p||!b||!Me)return;let k=ne.current,N=null,M=0,z=!1,ee=0,ie=oc(),we=Math.max(1,b.maxDurationSeconds-1)*1e3,K=async L=>{if(ne.current!==k){L.cancel();return}let G=new AbortController;F.current=G;let{signal:$e}=G;$e.addEventListener("abort",L.cancel,{once:!0}),g("transcribing");try{let _e=await L.finish(b.maxDurationSeconds);if($e.aborted)return;let Ue=_e?await tc(p,b,_e,$e):"";if($e.aborted)return;Ue?oe(Ue):g("listening")}catch(_e){if($e.aborted)return;C(h(mc[_e?.kind]??"Couldn't hear that")),g("listening")}finally{$e.removeEventListener("abort",L.cancel),F.current===G&&(F.current=null)}};return ec().then(L=>{if(z||ne.current!==k){L.cancel();return}N=L;let G=performance.now(),$e=()=>{let _e=performance.now(),Ue=N.level();ee=ee*.8+Ue*.2,A(Math.round(ee*100)/100);let ge=ie(Ue,_e);if(ge==="done"||ge==="speech"&&_e-G>=we){let Le=N;N=null,A(0),K(Le);return}if(ge==="waiting"&&_e-G>=we){U(Le=>Le+1);return}M=requestAnimationFrame($e)};$e()},L=>{z||ne.current!==k||(C(h(mc[L?.kind]??"Couldn't hear that")),g("paused"))}),()=>{z=!0,cancelAnimationFrame(M),N?.cancel(),A(0)}},[p,b,Me,j,e]),(0,be.useEffect)(()=>{if(f!=="thinking"||l||W.current===null)return;let k=u.slice(0,u.indexOf("|")),N=Number(u.slice(u.indexOf("|")+1));if(k===W.current)return;let M=z=>{W.current=null;let ee=Lp(z);if(S(ee),y(""),!window.speechSynthesis||!ee){g("listening");return}let ie=new SpeechSynthesisUtterance(ee);ie.lang=/[\u3400-\u9fff]/.test(ee)?"zh-CN":"en-US";let we=N.current;ie.onend=()=>{N.current===we&&g(K=>K==="speaking"?"listening":K)},ie.onerror=ie.onend,g("speaking"),window.speechSynthesis.cancel(),window.speechSynthesis.speak(ie)};return Op(()=>a.closingReply(e,N),z=>a.watchTurns(e,z),z=>{if(z===null){W.current=null,g("listening");return}M(z)})},[f,l,u]);let Ae=Bp(!p&&f==="listening"&&he.listening),Ze=p?B:Ae,De=f==="thinking"||f==="transcribing"?"thinking":f==="speaking"?"sending":"idle",et=f==="unsupported"||f==="setup"||f==="starting"||f==="preparing",me=()=>{if(f==="paused"){g("listening");return}ae(),g("paused")};(0,be.useEffect)(()=>{if(f!=="preparing"||!p)return;let k=!1,N,M=async()=>{try{let{catalog:z}=await ua(p);if(k)return;w(z);let ee=Zl(z);if(ee.state==="usable"){g("listening");return}if(ee.state==="done"){g("setup"),ee.failed&&C(h("Couldn't prepare voice input"));return}C(ee.pct===void 0?"":h("Downloading the speech model\u2026 {pct}%",{pct:ee.pct}))}catch{if(!k){g("setup");return}}N=setTimeout(M,1500)};return N=setTimeout(M,800),()=>{k=!0,clearTimeout(N)}},[f,p]);let Se=f==="setup"?a.voiceSetup(b?.selection?.providerId):null,ze=()=>{if(Se?.navigate){ye(),Se.navigate();return}let k=++ne.current;g("preparing"),Promise.resolve(Se.prepare()).then(N=>{ne.current===k&&N===!1&&(g("setup"),C(h("Couldn't prepare voice input")))})},P=f==="speaking"?x:m,T=I||he.note;return(0,be.createElement)("div",{className:"bt-pane bt-voice-pane",style:{left:t}},(0,be.createElement)("div",{className:"bt-voice-stage",role:"dialog","aria-label":h("Voice chat with {name}",{name:c}),"data-phase":f==="transcribing"?"thinking":f},(0,be.createElement)("div",{className:"bt-voice-orb",style:{"--bt-level":Ze}},(0,be.createElement)("span",{className:"bt-voice-ring","aria-hidden":!0}),(0,be.createElement)("span",{className:"bt-voice-ring bt-voice-ring-2","aria-hidden":!0}),r?(0,be.createElement)(It,{bot:r,size:112,state:De,live:!0,gaze:f==="listening"}):i?(0,be.createElement)(Qn,{room:i,roster:n,size:112}):null),(0,be.createElement)("div",{className:"bt-voice-name"},c),(0,be.createElement)("div",{className:"bt-voice-status",role:"status"},f==="thinking"?(0,be.createElement)(Wo,null,h("Thinking\u2026")):f==="transcribing"?(0,be.createElement)(Wo,null,h("Recognizing\u2026")):gc[f]?h(gc[f]):""),(0,be.createElement)("div",{className:"bt-voice-caption",key:`${f}:${P.slice(0,12)}`},P),Se?(0,be.createElement)("button",{type:"button",className:"bt-voice-setup",onClick:ze},h("Set up voice input")):null,T?(0,be.createElement)("div",{className:"bt-voice-note"},T):null),(0,be.createElement)("div",{className:"bt-voice-bar"},(0,be.createElement)("button",{type:"button",className:"bt-voice-btn","aria-pressed":f==="paused",disabled:et,"aria-label":f==="paused"?h("Resume listening"):h("Pause"),onClick:me},(0,be.createElement)(es,{size:20}),f==="paused"?(0,be.createElement)("span",{className:"bt-voice-slash","aria-hidden":!0}):null),(0,be.createElement)("button",{type:"button",className:"bt-voice-btn bt-voice-end","aria-label":h("End voice chat"),onClick:ye},(0,be.createElement)(ts))))}var Z=Re(Oe(),1);var Pp=["blue","orange","green","violet","rose"];function hc(e,t,n){return[...(t.sections??[]).map(o=>[o.name,rn,()=>n.setFlags(e.id,{sectionId:e.sectionId===o.id?null:o.id}),!1,e.sectionId===o.id]),e.sectionId?[h("Remove from section"),rn,()=>n.setFlags(e.id,{sectionId:null})]:null,[h("Move to new section\u2026"),Ft,async()=>{let o=await n.saveSection({items:[e.id]});o?.id&&n.beginSectionRename(o.id)}]].filter(Boolean)}function vc({menu:e,roster:t,actions:n,useWork:a,leaving:o=!1}){cn(()=>n.closeMenu());let s=(0,Z.useRef)(null),r=(0,Z.useRef)(typeof document>"u"?null:document.activeElement);(0,Z.useEffect)(()=>{let S=C=>{(!(C.target instanceof Element)||!C.target.closest(".bt-menu"))&&n.closeMenu()},I=C=>{Yn(s.current,C,r.current)};return window.addEventListener("mousedown",S),window.addEventListener("keydown",I,!0),()=>{window.removeEventListener("mousedown",S),window.removeEventListener("keydown",I,!0)}},[]);let[i,c]=(0,Z.useState)({left:e.x,top:e.y}),l=Jn();(0,Z.useLayoutEffect)(()=>{let S=s.current?.getBoundingClientRect();S&&c({left:Math.max(8,Math.min(e.x,window.innerWidth-S.width-8)),top:Math.max(8,Math.min(e.y,Kn()-S.height-8))})},[e.x,e.y,l]);let u=t.byId[e.id],p=a(S=>JSON.stringify(u?S.waiting?.[u.id]??null:null)),f=(0,Z.useMemo)(()=>JSON.parse(p),[p]);if(e.kind==="agent"||e.kind==="agent-session")return(0,Z.createElement)(Dp,{menu:e,roster:t,actions:n,leaving:o});if(e.kind==="section"||e.kind==="section-add")return(0,Z.createElement)(Mp,{menu:e,roster:t,actions:n,leaving:o});let g=t.roomsById[e.id],b=u??g;if(b===void 0)return null;let w=Ns(t,e.id),m=t.mainBotId===e.id,y=(t.mainBotIds??[]).length,x=[[u&&Si(t,u)==="ready"?[h("New session"),cs,()=>(n.openSession(u.id),n.newPart(u.id))]:null],[m?null:[b.pinned?h("Unpin"):h("Pin"),Ao,()=>n.setFlags(e.id,{pinned:!b.pinned})],[h("Mark as Unread"),Ro,()=>n.markUnread(e.id)],[ra(b.id)?h("Unmute notifications"):h("Mute notifications"),Ro,()=>Dl(b.id)]],m?[]:hc(b,t,n),[u?[h("Rename Bot"),Nn,()=>n.renameBot(u.id)]:null,u?[h("Details"),Sn,()=>n.openBotDetails(u.id)]:null,g?[h("Group settings"),Sn,()=>n.openSettings("groups",g.id)]:null,g?[h("Rename group"),Nn,()=>n.renameBot(g.id)]:null,u?[h("Duplicate"),is,async()=>{let S=await n.duplicateBot(u.id);n.openSession(S.id)}]:null,u&&!w?[h("Make Main Bot"),Lo,()=>n.setMain(u.id,!0)]:null,u&&w&&y>1?[h("Remove Main Bot role"),Lo,()=>n.setMain(u.id,!1)]:null],[[h("Copy conversation ID"),ss,()=>navigator.clipboard?.writeText(u?_t(u):e.id)]],u?(f?.waits??[]).map(S=>[h("Give up waiting for {name}",{name:S.name??h("a Bot")}),os,()=>n.abandonWork(S.id)]):[],[w?null:[h("Hide from sidebar"),rs,()=>n.setFlags(e.id,{hidden:!0})],w?null:[g?h("Delete group"):h("Delete"),Cn,()=>u?n.deleteBot(u.id):n.deleteRoom(e.id),!0]]].map(S=>S.filter(Boolean)).filter(S=>S.length>0);return(0,Z.createElement)("div",{ref:s,className:"bt-menu",role:"menu","aria-label":h("{name} actions",{name:u?.name??g.name}),style:i,"data-leaving":o||void 0},x.map((S,I)=>(0,Z.createElement)(Z.Fragment,{key:I},I>0?(0,Z.createElement)("div",{className:"bt-menu-sep",role:"separator"}):null,S.map(([C,B,A,j,U])=>(0,Z.createElement)("button",{key:C,type:"button",role:"menuitem",className:j?"bt-danger":void 0,onClick:()=>{n.closeMenu(),Promise.resolve(A()).catch(W=>n.reportError(W,"menu"))}},(0,Z.createElement)(B),(0,Z.createElement)("span",{className:"bt-menu-label"},C),U?(0,Z.createElement)("span",{className:"bt-menu-check"},(0,Z.createElement)(Fn)):null)))))}function Mp({menu:e,roster:t,actions:n,leaving:a}){let o=(0,Z.useRef)(null),s=(0,Z.useRef)(typeof document>"u"?null:document.activeElement);(0,Z.useEffect)(()=>{let g=b=>{Yn(o.current,b,s.current)};return window.addEventListener("keydown",g,!0),()=>window.removeEventListener("keydown",g,!0)},[]);let[r,i]=(0,Z.useState)({left:e.x,top:e.y}),c=Jn();(0,Z.useLayoutEffect)(()=>{let g=o.current?.getBoundingClientRect();g&&i({left:Math.max(8,Math.min(e.x,window.innerWidth-g.width-8)),top:Math.max(8,Math.min(e.y,Kn()-g.height-8))})},[e.x,e.y,c]);let l=t.sections??[],u=l.findIndex(g=>g.id===e.id),p=l[u];if(p===void 0)return null;if(e.kind==="section-add"){let g=[...t.bots.filter(b=>b.id!==t.mainBotId&&!b.hidden).map(b=>({kind:"bot",item:b})),...t.rooms.filter(b=>!b.hidden).map(b=>({kind:"room",item:b}))];return(0,Z.createElement)("div",{ref:o,className:"bt-menu bt-sec-add-menu",role:"menu","aria-label":h("Add to {name}",{name:p.name}),style:r,"data-leaving":a||void 0},(0,Z.createElement)("button",{type:"button",role:"menuitem",onClick:()=>{n.closeMenu(),n.openNewChat("create",p.id)}},(0,Z.createElement)(Ft),(0,Z.createElement)("span",{className:"bt-menu-label"},h("Create new Bot"))),(0,Z.createElement)("button",{type:"button",role:"menuitem",onClick:()=>{n.closeMenu(),n.openNewChat("group",p.id)}},(0,Z.createElement)(sn),(0,Z.createElement)("span",{className:"bt-menu-label"},h("Create group chat"))),g.length>0?(0,Z.createElement)(Z.Fragment,null,(0,Z.createElement)("div",{className:"bt-menu-sep",role:"separator"}),(0,Z.createElement)("div",{className:"bt-menu-sub-head"},h("Add existing")),(0,Z.createElement)("div",{className:"bt-sec-add-list"},g.map(({kind:b,item:w})=>{let m=w.sectionId===p.id,y=w.sectionId&&!m?l.find(x=>x.id===w.sectionId)?.name:void 0;return(0,Z.createElement)("button",{key:w.id,type:"button",role:"menuitem",onClick:()=>{n.closeMenu(),Promise.resolve(n.setFlags(w.id,{sectionId:m?null:p.id})).catch(x=>n.reportError(x,"menu"))}},b==="room"?(0,Z.createElement)(Qn,{room:w,roster:t,size:18}):(0,Z.createElement)(It,{bot:w,size:18}),(0,Z.createElement)("span",{className:"bt-menu-label"},w.name),m?(0,Z.createElement)("span",{className:"bt-menu-check"},(0,Z.createElement)(Fn)):y?(0,Z.createElement)("span",{className:"bt-menu-hint"},y):null)}))):null)}let f=g=>{let b=l.map(y=>y.id),w=u+g;if(w<0||w>=b.length)return;let[m]=b.splice(u,1);b.splice(w,0,m),Promise.resolve(n.reorderSections(b)).catch(y=>n.reportError(y,"menu"))};return(0,Z.createElement)("div",{ref:o,className:"bt-menu",role:"menu","aria-label":h("{name} actions",{name:p.name}),style:r,"data-leaving":a||void 0},(0,Z.createElement)("button",{type:"button",role:"menuitem",onClick:()=>{n.closeMenu(),n.beginSectionRename(p.id)}},(0,Z.createElement)(Nn),(0,Z.createElement)("span",{className:"bt-menu-label"},h("Rename section"))),(0,Z.createElement)("button",{type:"button",role:"menuitem",onClick:()=>n.openSectionContext(p.id)},(0,Z.createElement)(rn),(0,Z.createElement)("span",{className:"bt-menu-label"},h("Section description and memory"))),(0,Z.createElement)("button",{type:"button",role:"menuitem",onClick:()=>{n.closeMenu(),n.openNewChat("create",p.id)}},(0,Z.createElement)(Ft),(0,Z.createElement)("span",{className:"bt-menu-label"},h("Create new Bot"))),(0,Z.createElement)("div",{className:"bt-menu-sep",role:"separator"}),(0,Z.createElement)("div",{className:"bt-menu-sub-head"},h("Section color")),(0,Z.createElement)("div",{className:"bt-menu-colors"},(0,Z.createElement)("button",{type:"button",className:"bt-menu-color-dot","aria-label":h("None"),title:h("None"),"aria-pressed":!p.color,style:{background:"var(--bt-hover)"},onClick:()=>{n.closeMenu(),Promise.resolve(n.saveSection({id:p.id,color:null})).catch(g=>n.reportError(g,"menu"))}}),Pp.map(g=>(0,Z.createElement)("button",{key:g,type:"button",className:"bt-menu-color-dot","aria-label":h(g[0].toUpperCase()+g.slice(1)),title:h(g[0].toUpperCase()+g.slice(1)),"aria-pressed":p.color===g,style:{background:ys(g)},onClick:()=>{n.closeMenu(),Promise.resolve(n.saveSection({id:p.id,color:g})).catch(b=>n.reportError(b,"menu"))}}))),u>0?(0,Z.createElement)("button",{type:"button",role:"menuitem",onClick:()=>{n.closeMenu(),f(-1)}},(0,Z.createElement)(rn),(0,Z.createElement)("span",{className:"bt-menu-label"},h("Move section up"))):null,u<l.length-1?(0,Z.createElement)("button",{type:"button",role:"menuitem",onClick:()=>{n.closeMenu(),f(1)}},(0,Z.createElement)(rn),(0,Z.createElement)("span",{className:"bt-menu-label"},h("Move section down"))):null,(0,Z.createElement)("div",{className:"bt-menu-sep",role:"separator"}),(0,Z.createElement)("button",{type:"button",role:"menuitem",className:"bt-danger",onClick:()=>{n.closeMenu(),Promise.resolve(n.deleteSection(p.id)).catch(g=>n.reportError(g,"menu"))}},(0,Z.createElement)(Cn),(0,Z.createElement)("span",{className:"bt-menu-label"},h("Ungroup section"))))}function Dp({menu:e,roster:t,actions:n,leaving:a}){let o=(0,Z.useRef)(null),s=(0,Z.useRef)(typeof document>"u"?null:document.activeElement);(0,Z.useEffect)(()=>{let p=f=>{Yn(o.current,f,s.current)};return window.addEventListener("keydown",p,!0),()=>window.removeEventListener("keydown",p,!0)},[]);let[r,i]=(0,Z.useState)({left:e.x,top:e.y}),c=Jn();(0,Z.useLayoutEffect)(()=>{let p=o.current?.getBoundingClientRect();p&&i({left:Math.max(8,Math.min(e.x,window.innerWidth-p.width-8)),top:Math.max(8,Math.min(e.y,Kn()-p.height-8))})},[e.x,e.y,c]);let l=t.agentsById[e.kind==="agent"?e.id:e.agentId];if(l===void 0)return null;let u=e.kind==="agent"?[[[l.pinned?h("Unpin"):h("Pin"),Ao,()=>n.setFlags(l.id,{pinned:!l.pinned})]],hc(l,t,n),[[h("Remove DSH Agent"),Cn,()=>n.removeAgent(l.id),!0]]].filter(p=>p.length>0):[[[h("Rename"),Nn,()=>n.beginAgentRename(e.id)]],[[h("Archive"),Cn,()=>n.archiveAgentSession(l.id,e.id),!0]]];return(0,Z.createElement)("div",{ref:o,className:"bt-menu",role:"menu","aria-label":e.kind==="agent"?"DSH Agent":h("Session actions"),style:r,"data-leaving":a||void 0},u.map((p,f)=>(0,Z.createElement)(Z.Fragment,{key:f},f>0?(0,Z.createElement)("div",{className:"bt-menu-sep",role:"separator"}):null,p.map(([g,b,w,m,y])=>(0,Z.createElement)("button",{key:g,type:"button",role:"menuitem",className:m?"bt-danger":void 0,onClick:()=>{n.closeMenu(),Promise.resolve(w()).catch(x=>console.warn("[Godbot]",x))}},(0,Z.createElement)(b),(0,Z.createElement)("span",{className:"bt-menu-label"},g),y?(0,Z.createElement)("span",{className:"bt-menu-check"},(0,Z.createElement)(Fn)):null)))))}var ke=Re(Oe(),1);function yc({section:e,actions:t,readOnly:n,memoryEnabled:a}){let[o,s]=(0,ke.useState)(e.description??""),[r,i]=(0,ke.useState)(null),[c,l]=(0,ke.useState)(null),[u,p]=(0,ke.useState)(null),[f,g]=(0,ke.useState)(!1),[b,w]=(0,ke.useState)(""),m=()=>{f||t.closeSectionContext()};(0,ke.useEffect)(()=>{if(!a)return;let C=!0;return t.sectionMemory("memory-view",e.id).then(B=>{C&&i(B)},B=>{C&&w(B?.message??String(B))}),()=>{C=!1}},[t,e.id,a]);let y=async(C,B)=>{g(!0),w("");try{B(await C())}catch(A){w(A?.message??String(A))}finally{g(!1)}},x=(C,B)=>y(()=>t.sectionMemory(C,e.id,B),A=>{i(A),l(null),p(null)}),S=()=>l({text:"",topic:""}),I=C=>{if(C.preventDefault(),f||!c?.text.trim())return;let B=c.text.trim();return c.entry?x("memory-edit",{text:c.entry.text,topic:c.entry.topic,next:B}):x("memory-add",{text:B,topic:c.topic.trim()||null})};return(0,ke.createElement)(Pt,{title:h("Section context for {name}",{name:e.name}),close:m,closeLabel:h("Close")},(0,ke.createElement)("div",{className:"gb-section-context","data-godbot-section-context":e.id},(0,ke.createElement)("button",{type:"button",className:"bt-soft",onClick:()=>t.openWorkBoard({filters:{section:e.id}})},h("Show section board")),(0,ke.createElement)("label",{className:"gb-section-field"},h("Section description"),(0,ke.createElement)("textarea",{className:"bt-input bt-input-area",rows:4,maxLength:4e3,value:o,readOnly:n||f,onChange:C=>s(C.target.value)})),(0,ke.createElement)("p",{className:"bt-set-hint"},h("The section description and memory are available to every Bot in this section.")),n?null:(0,ke.createElement)("button",{type:"button",className:"bt-soft bt-soft-sm",disabled:f||o.trim()===(e.description??""),onClick:()=>{y(()=>t.saveSection({id:e.id,description:o}),C=>s(C.description??""))}},h("Save description")),(0,ke.createElement)("h3",null,h("Shared section memory")),a?null:(0,ke.createElement)("p",null,h("Memory is turned off on this host")),a&&r===null&&!b?(0,ke.createElement)("p",{role:"status"},h("Loading\u2026")):null,r?.entries.length===0?(0,ke.createElement)("p",null,h("Nothing saved yet")):null,r?.entries.length?(0,ke.createElement)("ul",{className:"gb-section-entries"},r.entries.map((C,B)=>(0,ke.createElement)("li",{key:C.id||B},(0,ke.createElement)("div",null,C.topic?(0,ke.createElement)("small",null,C.topic):null,(0,ke.createElement)("div",null,C.text)),!n&&(0,ke.createElement)("div",{className:"gb-section-actions"},(0,ke.createElement)("button",{type:"button",className:"bt-soft bt-soft-sm",disabled:f,onClick:()=>{p(null),l({entry:C,text:C.text,topic:C.topic??""})}},h("Edit")),(0,ke.createElement)("button",{type:"button",className:"bt-soft bt-soft-sm",disabled:f,onClick:()=>u===B?void x("memory-forget",{text:C.text,topic:C.topic}):p(B)},h(u===B?"Confirm removal":"Remove")))))):null,r&&!n&&!c?(0,ke.createElement)("button",{type:"button",className:"bt-soft bt-soft-sm",disabled:f,onClick:S},h("Add")):null,c?(0,ke.createElement)("form",{className:"gb-section-editor",onSubmit:I},!c.entry&&(0,ke.createElement)("label",{className:"gb-section-field"},h("Memory topic"),(0,ke.createElement)("input",{className:"bt-input",value:c.topic,disabled:f,onChange:C=>l({...c,topic:C.target.value})})),(0,ke.createElement)("label",{className:"gb-section-field"},h("Memory entry"),(0,ke.createElement)("textarea",{className:"bt-input bt-input-area",rows:3,autoFocus:!0,maxLength:r?.limits?.entry,disabled:f,value:c.text,onChange:C=>l({...c,text:C.target.value})})),(0,ke.createElement)("div",{className:"gb-section-actions"},(0,ke.createElement)("button",{type:"button",className:"bt-soft bt-soft-sm",disabled:f,onClick:()=>l(null)},h("Cancel")),(0,ke.createElement)("button",{type:"submit",className:"bt-soft bt-soft-sm",disabled:f||!c.text.trim()},h("Save")))):null,b?(0,ke.createElement)("p",{className:"gb-failover-error",role:"alert"},b):null))}var wc=`
.gb-section-context{display:grid;gap:10px;color:var(--bt-ink)}
.gb-section-context h3,.gb-section-context p{margin:0}
.gb-section-context button{justify-self:start}
.gb-section-field,.gb-section-editor{display:grid;gap:6px;min-width:0}
.gb-section-field textarea{width:100%;box-sizing:border-box;resize:vertical}
.gb-section-entries{padding:0;margin:0;list-style:none}
.gb-section-entries li{display:grid;gap:6px;border-bottom:1px solid var(--bt-line-2);padding:8px 0;overflow-wrap:anywhere}
.gb-section-entries small{color:var(--bt-ink-3)}
.gb-section-actions{display:flex;flex-wrap:wrap;justify-content:flex-end;gap:6px}
`;var Gt=Re(Oe(),1);var ga=5e3;function _p(e,t){return!e||e.target!==t||e.slow===!0?e??null:{...e,slow:!0}}function xc(e,{waitMs:t=ga,schedule:n=setTimeout,clear:a=clearTimeout,onSlow:o}={}){let s=null,r=()=>{s!==null&&(a(s),s=null)};return{begin(i){e.set(l=>({...l,pendingOpen:i})),r();let c=i?.target;s=n(()=>{s=null;let l=!1;e.set(u=>{let p=_p(u.pendingOpen,c);return l=p!==u.pendingOpen,l?{...u,pendingOpen:p}:u}),l&&o?.()},t)},end(){r(),e.set(i=>i.pendingOpen===null?i:{...i,pendingOpen:null})}}}function kc({pending:e,current:t,roster:n}){if(!e||e.target===void 0||t===e.target)return null;let a=n?.byId?.[e.id],o=n?.roomsById?.[e.id];return{id:e.id,name:a?.name??o?.name??e.name??"",bot:a,group:o!==void 0,slow:e.slow===!0,note:e.note}}function Sc({model:e,column:t}){return e===null?null:(0,Gt.createElement)("div",{className:"bt-opening",style:{left:`${t}px`},role:"status","aria-live":"polite"},(0,Gt.createElement)("div",{className:"bt-opening-card"},(0,Gt.createElement)("span",{className:"bt-opening-mark"},e.bot?(0,Gt.createElement)(It,{bot:e.bot,size:44}):(0,Gt.createElement)(sn)),e.name?(0,Gt.createElement)("span",{className:"bt-opening-name"},e.name):null,(0,Gt.createElement)("span",{className:"bt-opening-note"},h(e.note==="new-session"?"Starting a new session\u2026":e.slow?"Still opening\u2026":"Opening\u2026"))))}var Nc=`
.bt-opening{position:fixed;top:var(--dsh-frame-chrome-top,0px);right:0;bottom:0;z-index:30;display:grid;place-items:center;background:var(--bt-main);color:var(--bt-ink);font-family:var(--bt-font);animation:bt-opening-in .12s ease-out}
.bt-opening-card{display:flex;flex-direction:column;align-items:center;gap:10px;max-width:60vw;min-width:0}
.bt-opening-mark{display:inline-flex;align-items:center;justify-content:center;width:44px;height:44px;color:var(--bt-ink-3)}
.bt-opening-name{font-size:15px;font-weight:600;line-height:20px;max-width:100%;overflow:hidden;text-overflow:ellipsis;white-space:nowrap}
.bt-opening-note{font-size:13px;line-height:18px;color:var(--bt-ink-3)}
@keyframes bt-opening-in{from{opacity:0}to{opacity:1}}
`;var jp=Kt(()=>import("./work-board-BADCOWNO.js").then(e=>({default:e.WorkBoard}))),zp=Kt(()=>import("./settings-IUD247HB.js").then(e=>({default:e.SettingsDialog}))),Cc=160,$p=120;function Tc({useRoster:e,useUi:t,useSessions:n,useSessionStatus:a,useActivity:o,useWork:s,useRegistry:r,useBrowserPages:i,useBrowserTabs:c,useBrowserHolds:l,useUpdate:u,useFrame:p,useSidebarPref:f,useSettingsShellHeld:g,actions:b}){let w=e(me=>me),m=t(me=>me);r(me=>me);let y=p?p(me=>me):{viewport:window.innerWidth,sidebarWidth:Js,collapsedWidth:0},x=f?f(me=>me):"open",S=n(me=>Object.values(me.byId).find(Se=>(Se?.retainedBy?.mainView??0)>0)?.id??null),I=(0,Ke.useRef)(S);(0,Ke.useEffect)(()=>{I.current!==S&&(I.current=S,S&&b.followPanel?.(S),m.delegatedTools&&b.closeDelegatedTools(),m.backgroundTasks&&b.closeBackgroundTasks())},[S]);let C=m.details?{id:m.details,view:m.view??"details",renaming:m.renaming,tab:m.tab,side:m.side,work:m.work,terminalWorkItem:m.terminalWorkItem}:null,B=Ln({viewport:y.viewport,sidebarWidth:y.sidebarWidth,pref:x,drawer:m.leftDrawer===!0,panel:C?{view:C.view,yielded:m.panelYield===!0}:null}),A=C!==null&&B.panel!=="folded"?C:null,[j,U]=(0,Ke.useState)(A);(0,Ke.useEffect)(()=>{if(A){U(A);return}let me=setTimeout(()=>U(null),Hn()?0:Qi);return()=>clearTimeout(me)},[m.details,m.view,m.renaming,m.tab,m.work,m.terminalWorkItem,A===null]);let W=A??j,J=g?g(me=>me):!1,[ne,F]=ln(J?null:m.settings,Cc),ae=me=>{let Se=w.byId[me];if(Se)return{id:Se.id,name:Se.name};let ze=w.roomsById[me];return ze?{id:ze.id,name:ze.name,group:!0}:null},[ye,oe]=ln(m.memory&&ae(m.memory)?m.memory:null,Cc),he=ye?ae(ye):null,Me=(w.sections??[]).find(me=>me.id===m.sectionContext),[Ae,Ze]=ln(m.menu,$p),De=kc({pending:m.pendingOpen??null,current:S,roster:w}),et=(0,Ke.createElement)(Et,{variant:"panel",overlay:!0,label:h("Loading\u2026")});return(0,Ke.createElement)(Ke.Fragment,null,m.workBoard?(0,xt.createPortal)((0,Ke.createElement)(Jt,{fallback:et},(0,Ke.createElement)(jp,{key:m.workBoard.token,initial:m.workBoard,actions:b,roster:w,column:B.column})),document.body):null,(0,Ke.createElement)(Pl,{key:"godbot:notifications",useSessions:n,useSessionStatus:a,useRoster:e,useWork:s,actions:b}),De?(0,xt.createPortal)((0,Ke.createElement)(Sc,{model:De,column:B.column}),document.body):null,W?(0,xt.createPortal)((0,Ke.createElement)(Xi,{pane:W,leaving:A===null,room:B.room,overlay:B.panel==="overlay",roster:w,actions:b,useSessions:n,useSessionStatus:a,useActivity:o,useWork:s,useBrowserTabs:c,useBrowserPages:i,useBrowserHolds:l}),document.body):null,m.newChat?(0,xt.createPortal)((0,Ke.createElement)(bc,{key:`${m.newChat}:${m.newChatSection??""}`,mode:m.newChat,sectionId:m.newChatSection??null,paneLeft:B.column,roster:w,actions:b}),document.body):null,m.palette?(0,xt.createPortal)((0,Ke.createElement)(Fi,{key:m.palette.token,start:m.palette.query,token:m.palette.token,roster:w,actions:b,useSessions:n}),document.body):null,m.groupSearch&&w.roomsById[m.groupSearch.roomId]?(0,xt.createPortal)((0,Ke.createElement)(qi,{key:m.groupSearch.token,room:w.roomsById[m.groupSearch.roomId],roster:w,token:m.groupSearch.token,actions:b}),document.body):null,m.exchange?(0,xt.createPortal)((0,Ke.createElement)(Wi,{pair:m.exchange,paneLeft:B.column,roster:w,actions:b}),document.body):null,m.delegatedTools?(0,xt.createPortal)(b.godbot.delegatedTools?.(m.delegatedTools,s,b.closeDelegatedTools),document.body):null,m.backgroundTasks?(0,xt.createPortal)(b.godbot.backgroundTasks?.(m.backgroundTasks,s,b,!!w.readOnly),document.body):null,m.voice?(0,xt.createPortal)((0,Ke.createElement)(fc,{key:m.voice,sessionId:m.voice,paneLeft:B.column,roster:w,actions:b,useSessions:n,useSessionStatus:a}),document.body):null,Ae?(0,xt.createPortal)((0,Ke.createElement)(vc,{key:`${Ae.kind??""}:${Ae.id}:${Ae.x}:${Ae.y}`,menu:Ae,roster:w,actions:b,useWork:s,leaving:Ze}),document.body):null,ne?(0,xt.createPortal)((0,Ke.createElement)(Jt,{fallback:et},(0,Ke.createElement)(zp,{page:ne.page,id:ne.id,roster:w,actions:b,useUpdate:u,leaving:F})),document.body):null,Me?(0,xt.createPortal)((0,Ke.createElement)(yc,{key:Me.id,section:Me,actions:b,readOnly:!!w.readOnly,memoryEnabled:w.memory!==!1}),document.body):null,he?(0,xt.createPortal)((0,Ke.createElement)(Gi,{key:he.id,owner:he,actions:b,leaving:oe}),document.body):null)}var Up={chars:4e5,nodes:15e4,depth:400,ms:1500,items:3e3,tableRows:5e3,tableCols:30,frameDepth:3};function Fp(e){let t=performance.now(),n=new Set(["script","style","noscript","template","head","title","meta","link","svg","object","embed","audio","video","source","track","map","datalist","option","optgroup"]),a='a[href], button, input:not([type=hidden]), textarea, select, summary, [role=button], [role=link], [role=tab], [role=menuitem], [role=checkbox], [role=switch], [role=radio], [contenteditable=""], [contenteditable=true]',o={a:"link",button:"button",select:"select",textarea:"textbox",summary:"button"},s={checkbox:"checkbox",radio:"radio",submit:"button",button:"button",reset:"button",image:"button",search:"searchbox",range:"slider",file:"button",color:"button"},r=new Set(["checkbox","radio","submit","button","reset","image","file","color"]),i=/(^|[-_\s])(cvv|cvc|csc|cc-?(num|number|csc|exp)|card-?(num|number)|otp|one-?time-?code|pin)([-_\s]|$)/i,c=/^(block|flex|grid|list-item|table|flow-root|table-caption|table-row-group|table-header-group|table-footer-group|table-row|-webkit-box)$/,l=/^(inline-block|inline-flex|inline-grid|inline-table|table-cell|-webkit-inline-box)$/,u=/^(ul|ol|table|pre|blockquote|h[1-6]|code|details)$/,p=[],f=[],g={nodes:0,frames:0},b=0,w="",m=P=>String(P||"").replace(/\s+/g," ").trim(),y=P=>{if(P.localName!=="input"&&P.localName!=="textarea")return!1;let T=String(P.getAttribute("autocomplete")||"").toLowerCase();return P.type==="password"||/(^|\s)(cc-|one-time-code)/.test(T)||i.test(`${P.getAttribute("name")||""} ${P.id||""}`)},x=(P,T="")=>P===""?"":(f.push(P),`

${f.length-1}${T}

`),S=P=>P.replace(/\u0001(\d+)[\u0002\u0003]/g,(T,k)=>S(f[Number(k)])),I=P=>P.split(`
`).map(T=>T.replace(/[ \t\f\v\u00a0\u2028\u2029]+/g," ").trim().replace(/^· /,"")).join(`
`).replace(/\n{3,}/g,`

`).replace(/\u0003\n\n(?=\u0001\d+\u0003)/g,`
`).trim(),C=P=>S(I(P)),B=P=>C(P).replace(/\s*\n+\s*/g," ").trim(),A=P=>(P.ownerDocument.defaultView||window).getComputedStyle(P),j=P=>{if(P.shadowRoot)return P.shadowRoot.childNodes;if(P.localName==="slot"&&typeof P.assignedNodes=="function"){let T=P.assignedNodes();if(T.length>0)return T}return P.childNodes},U=()=>w?!0:(b>e.chars?w=`the text passed ${e.chars} characters`:g.nodes>e.nodes?w=`the page has more than ${e.nodes} nodes`:g.nodes%512===0&&performance.now()-t>e.ms&&(w=`reading took longer than ${e.ms} ms`),w!==""),W=P=>P.getAttribute("role")||o[P.localName]||(P.localName==="input"?s[P.type]||"textbox":P.isContentEditable?"textbox":P.localName),J=P=>{let T=P.getBoundingClientRect();return T.width>0&&T.height>0},ne=(P,T)=>{if(p.length>=e.items||T.visibility!=="visible"||!P.matches(a)||!J(P))return null;let k={role:W(P)},N=y(P);return P.href&&(k.href=String(P.href)),(P.localName==="input"||P.localName==="textarea")&&!N&&!r.has(P.type)&&P.value&&(k.value=String(P.value).slice(0,120)),P.localName==="select"&&P.selectedOptions?.length&&(k.value=m([...P.selectedOptions].map(M=>M.label||M.text).join(", ")).slice(0,120)),P.checked&&(k.checked=!0),P.disabled&&(k.disabled=!0),p.push(k),{item:k,number:p.length,secret:N}},F=(P,T,k)=>m(P.getAttribute("aria-label")||T||(P.localName==="input"&&!k&&r.has(P.type)?P.value:"")||P.getAttribute("placeholder")||P.title||P.getAttribute("alt")||P.querySelector?.("img[alt]")?.alt||P.getAttribute("name")||"").slice(0,80),ae=(P,T)=>{let k=Math.max(2,...(P.match(/`{3,}/g)||[]).map(M=>M.length)),N="`".repeat(k+1);return`${N}${T}
${P.replace(/\n+$/,"")}
${N}`},ye=P=>{let T=`${P.className||""} ${P.querySelector?.("code")?.className||""}`;return/(?:^|\s)(?:lang|language)-([\w+#.-]+)/.exec(T)?.[1]||""},oe=(P,T)=>{let k=P.localName==="ol",N=k&&Number(P.getAttribute("start")||1)||1,M=[];for(let z of j(P)){if(U())break;if(z.nodeType!==1||z.localName!=="li"){let L=C(et(z,T));L&&M.push(L);continue}let ee=A(z);if(ee.display==="none")continue;let ie=C(De(z,{...T,depth:T.depth+1,shown:ee.visibility==="visible"}));ie.includes("```")||(ie=ie.replace(/\n{2,}/g,`
`));let we=k?`${N++}. `:"- ";if(ie==="")continue;let K=" ".repeat(we.length);M.push(ie.split(`
`).map((L,G)=>(G===0?we:L?K:"")+L).join(`
`))}return x(M.join(`
`))},he=(P,T)=>C(De(P,T)).replace(/\n+/g," <br> ").replace(/\|/g,"\\|"),Me=(P,T)=>{let k=P.getAttribute("role");return k==="presentation"||k==="none"||P.querySelector("table")?!0:!T.some(N=>N.cells.length>1)},Ae=(P,T)=>{let k=[...P.rows].filter(K=>A(K).display!=="none"),N=P.caption?B(De(P.caption,T)):"";if(Me(P,k))return k.map(K=>[...K.cells].map(L=>`

${De(L,T)}

`).join("")).join("");let M=[],z=[],ee=0;for(let K of k.slice(0,e.tableRows+1)){if(U())break;let L=[],G=0,$e=()=>{for(;z[G]?.left>0;)L[G]=z[G].text,z[G].left-=1,G+=1};for(let _e of K.cells){if($e(),A(_e).display==="none")continue;let Ue=he(_e,T),ge=Math.max(1,Math.min(e.tableCols,Number(_e.colSpan)||1)),Le=Math.max(1,Math.min(e.tableRows,Number(_e.rowSpan)||1));for(let We=0;We<ge;We+=1)L[G]=We===0?Ue:"",Le>1&&(z[G]={text:We===0?Ue:"",left:Le-1}),G+=1}$e(),ee=Math.max(ee,L.length),M.push(L)}if(ee=Math.min(ee,e.tableCols),M.length===0||ee===0)return N?`

${N}

`:"";let ie=K=>`| ${Array.from({length:ee},(L,G)=>K[G]??"").join(" | ")} |`,we=[ie(M[0]),`|${" --- |".repeat(ee)}`,...M.slice(1).map(ie)];return k.length>e.tableRows+1&&we.push(`\u2026 (table cut: ${k.length-e.tableRows-1} more rows)`),`${N?`

Table: ${N}`:""}${x(we.join(`
`))}`},Ze=(P,T)=>{let k=null;try{k=P.contentDocument}catch{k=null}let N=(()=>{try{return k?.location?.href||P.src||P.getAttribute("src")||"about:blank"}catch{return P.src||"about:blank"}})();if(!k)return`

[iframe (cross-origin, not readable): ${N}]

`;if(T.frames>=e.frameDepth)return`

[iframe (nested too deep, not read): ${N}]

`;g.frames+=1;let M=m(P.title||k.title),z=k.body?C(De(k.body,{...T,frames:T.frames+1,depth:T.depth+1,shown:!0,pre:!1})):"";return x(`[iframe: ${M?`${M} (${N})`:N}]
${z||"(no text)"}
[iframe end]`)};function De(P,T){let k="";for(let N of j(P)){if(U())break;k+=et(N,T)}return k}function et(P,T){if(g.nodes+=1,P.nodeType===3){if(!T.shown)return"";let ge=P.data.replace(/[\u0000-\u0008\u000b\u000c\u000e-\u001f]/g,""),Le=T.pre?ge:ge.replace(/[\t\n\r ]+/g," ");return b+=Le.length,Le}if(P.nodeType!==1)return"";let k=P,N=k.localName;if(n.has(N)||T.depth>e.depth||U())return"";let M=A(k),z=M.display;if(z==="none"||M.contentVisibility==="hidden")return"";let ee=M.visibility==="visible",ie=String(M.whiteSpace||"").startsWith("pre")||M.whiteSpace==="break-spaces",we={...T,depth:T.depth+1,shown:ee};if(z==="contents"&&!u.test(N)&&!k.matches(a))return De(k,we);if(M.overflowX!=="visible"||M.overflowY!=="visible"){let ge=k.getBoundingClientRect();if(ge.width===0||ge.height===0)return""}if(N==="br")return`
`;if(N==="hr")return`

---

`;if(N==="img"){let ge=m(k.getAttribute("alt"));return ee&&ge?`[image: ${ge}]`:""}if(N==="canvas"){let ge=k.getBoundingClientRect();return ge.width>=200&&ge.height>=100?`

[canvas: drawn content, not readable]

`:""}if(N==="iframe"||N==="frame"){let ge=k.getBoundingClientRect();return N==="iframe"&&(ge.width<2||ge.height<2)?"":Ze(k,we)}let K=ne(k,M),L=K?`[#${K.number}]`:"";if(N==="input"||N==="textarea"||N==="select")return K&&(K.item.name=F(k,N==="select"?"":k.labels?.[0]?m(k.labels[0].textContent):"",K.secret)),L?` ${L} `:"";let G;if(N==="pre"){let ge=ee?String(k.innerText||k.textContent||""):"";b+=ge.length,G=ge.trim()?x(ae(ge,ye(k))):""}else if(N==="table")G=Ae(k,we);else if(N==="ul"||N==="ol")G=oe(k,we);else if(N==="details"&&!k.open){let ge=[...k.children].find(Le=>Le.localName==="summary");G=ge?et(ge,we):""}else G=De(k,{...we,pre:ie});K&&(K.item.name=F(k,B(G),K.secret));let $e=/^h([1-6])$/.exec(N)?.[1]||(k.getAttribute("role")==="heading"?k.getAttribute("aria-level")||"2":"");if($e){let ge=B(G);return ge?`

${"#".repeat(Math.min(6,Number($e)||2))} ${ge}${L}

`:L}if(N==="code"&&!T.pre){let ge=B(G);if(!ge)return L;let Le=ge.includes("`")?"``":"`";return`${Le}${ge}${Le}${L}`}if(N==="blockquote"){let ge=C(G);return ge?x(ge.split(`
`).map(Le=>Le?`> ${Le}`:">").join(`
`)):""}let _e=G.trimEnd().length,Ue=L?`${G.slice(0,_e)}${L}${G.slice(_e)}`:G;return T.pre&&!c.test(z)?Ue:ie&&c.test(z)&&N!=="pre"?x(S(Ue).replace(/[ \t]+$/gm,"").replace(/\n{3,}/g,`

`).replace(/^\n+|\s+$/g,""),""):c.test(z)?`

${Ue}

`:l.test(z)?` ${Ue} `:N==="li"?` \xB7 ${Ue}`:Ue}let me=document.body,Se="";me&&(Se=C(et(me,{depth:0,frames:0,shown:!0,pre:!1})).replace(/\u00a0/g," ")),Se.length>e.chars&&(Se=Se.slice(0,e.chars),w||=`the text passed ${e.chars} characters`);let ze={url:location.href,title:document.title,lang:document.documentElement.lang||"",description:document.querySelector('meta[name="description"]')?.content||"",selection:String(getSelection()||"").slice(0,4e3),format:"markdown",text:Se,items:p,stats:{...g,ms:Math.round(performance.now()-t)}};return w&&(ze.truncated=w),ze}var qp=(e=Up)=>`(${Fp})(${JSON.stringify(e)})`,Ec=qp();var Wp=Lt.browsers,Gp=6,Vp=1e4,Hp=3e3,Kp=200,so={left:0,top:0,width:800,height:600},Jp="https://www.bing.com/search?q=",Yp=`(() => {
  const meta = key => document.querySelector('meta[name="' + key + '"],meta[property="' + key + '"]')?.content ?? ''
  const paragraph = [...document.querySelectorAll('main p, article p, p')].map(node => node.innerText ?? '').find(text => text.trim().length > 40) ?? ''
  const text = meta('description') || meta('og:description') || paragraph || document.body?.innerText || ''
  return text.replace(/\\s+/g, ' ').trim().slice(0, 200)
})()`,Qp={url:"",title:"",favicon:null,loading:!1,canGoBack:!1,canGoForward:!1,error:null,live:!1,excerpt:""};function Xp(e,t,n){let a=new Map,o={url:"",title:"",loading:!1,canGoBack:!1,canGoForward:!1},s=(r,i={})=>{for(let c of a.get(r)??[])c({type:r,...i})};return{isAppViewProxy:!0,style:{},dataset:{},addEventListener(r,i,c={}){a.set(r,[...a.get(r)??[],i]),c.signal?.addEventListener("abort",()=>this.removeEventListener(r,i),{once:!0})},removeEventListener(r,i){a.set(r,(a.get(r)??[]).filter(c=>c!==i))},setAttribute(){},remove(){e.views.place(n,null,!1)},getURL(){return o.url},getTitle(){return o.title},isLoading(){return o.loading},canGoBack(){return o.canGoBack},canGoForward(){return o.canGoForward},loadURL(r){return e.views.navigate(t,n,r)},executeJavaScript(r){return e.views.read(t,n,r)},goBack(){return e.views.command(t,n,"back")},goForward(){return e.views.command(t,n,"forward")},reload(){return e.views.command(t,n,"reload")},stop(){return e.views.command(t,n,"stop")},focus(){return e.views.focus(t,n)},update(r){Object.assign(o,r),s("did-navigate"),s("did-stop-loading"),s("page-title-updated"),o.loading||s("dom-ready")}}}var Zp=/^(169\.254\.\d+\.\d+|\[fd00:ec2::254\]|metadata\.google\.internal)$/i,Ic="Cloud metadata addresses do not open here.",Ac=e=>URL.canParse(e)&&Zp.test(new URL(e).hostname);function eb(e){let t=String(e??"").trim();if(t==="")return null;if(/^[a-z][a-z\d+.-]*:\/\//i.test(t))return/^https?:\/\//i.test(t)&&URL.canParse(t)?new URL(t).href:null;if(/^(about|javascript|data|file|blob|chrome|devtools|view-source):/i.test(t))return null;let n=t.split(/[/?#]/)[0],a=/^(localhost|127(\.\d+){3}|10(\.\d+){3}|192\.168(\.\d+){2}|172\.(1[6-9]|2\d|3[01])(\.\d+){2}|\[[\da-f:]+\])(:\d+)?$/i.test(n);return!/\s/.test(t)&&(a||/^[^\s.]+(\.[^\s.]+)+(:\d+)?$/.test(n))&&URL.canParse(`http://${t}`)?new URL(`${a?"http":"https"}://${t}`).href:`${Jp}${encodeURIComponent(t)}`}function Rc({bridge:e,createSource:t,storage:n=globalThis.localStorage,document:a=globalThis.document,guestFactory:o}){let s=new Map,r=new Map,i=t({}),c=t({}),l=t({}),u=pn(Wp,n),p=u.read(),f=new Set,g,b=null,w=null,m=!1,y=0,x=!1,S=0,I=o??(e.views?({botId:T,tabId:k})=>({element:Xp(e,T,k),appView:!0}):({document:T})=>({element:T.createElement("webview"),appView:!1})),C=e.views?.subscribe?.(T=>{if(x)return;let{botId:k,tabId:N}=T??{};if(!k||!N)return;if(T.type==="closed"){s.get(N)?.stop(),s.delete(N),r.delete(N),i.set(ee=>{let ie=ee[k];if(!ie)return ee;let we=ie.ids.filter(K=>K!==N);if(we.length===0){let K={...ee};return delete K[k],K}return{...ee,[k]:{ids:we,active:ie.active===N?we.at(-1):ie.active}}}),c.set(ee=>{let{[N]:ie,...we}=ee;return we}),U(k);return}r.has(N)||r.set(N,k),T.type==="created"&&(W(k),i.set(z=>{let ee=z[k]??{ids:[],active:null};return ee.ids.includes(N)?z:{...z,[k]:{ids:[...ee.ids,N],active:N}}}),A(N,{url:T.url??"",title:T.title??"",live:!0}),U(k),he(N));let M=s.get(N);M?.appView&&(M.botAttached=T.botAttached===!0,M.ready=T.loading!==!0,M.element.update(T),M.ready&&(ae(M),F(N))),A(N,T)}),B=(T,k)=>p[T]?.tabs?.find(N=>N.id===k),A=(T,k)=>c.set(N=>{let M=r.get(T);return{...N,[T]:{...Qp,...B(M,T),...N[T],...k}}}),j=(T,k)=>{p=u.update(N=>el(N,T,k),p)},U=T=>{let k=i.getSnapshot()[T],N=c.getSnapshot();j(T,k&&{tabs:k.ids.map(M=>({id:M,url:N[M]?.url??"",title:N[M]?.title??""})),active:k.active})},W=T=>{if(i.getSnapshot()[T]!==void 0)return;let k=p[T]?.tabs??[],N=k.map(z=>z.id),M=N.includes(p[T]?.active)?p[T].active:N.at(-1)??null;for(let z of k)r.set(z.id,T);i.set(z=>({...z,[T]:{ids:N,active:M}}));for(let z of k)A(z.id,{url:z.url??"",title:z.title??"",live:!1})},J=()=>(g?.isConnected||(g=a.createElement("div"),g.className="bt-browser-layer",Object.assign(g.style,{position:"fixed",inset:"0",zIndex:"41",pointerEvents:"none"}),a.body.append(g)),g),ne=T=>{let k=w??so;if(T.appView){e.views.place(T.tabId,k,b===T.tabId&&m&&!!w);return}Object.assign(T.element.style,{left:`${k.left}px`,top:`${k.top}px`,width:`${k.width}px`,height:`${k.height}px`,visibility:b===T.tabId&&m&&w?"visible":"hidden"})};async function F(T){let k=s.get(T);if(k===void 0||!k.ready||!/^https?:/i.test(k.element.getURL()))return!1;let N,M=new Promise(z=>{N=setTimeout(()=>z(""),Hp)});try{let z=await Promise.race([k.element.executeJavaScript(Yp),M]);return typeof z!="string"||z===""||s.get(T)!==k?!1:(A(T,{excerpt:z}),!0)}catch{return!1}finally{clearTimeout(N)}}let ae=T=>{let{element:k}=T;if(!T.ready)return;let N=k.getURL();if(N.startsWith("about:blank#"))return;T.fresh&&(k.clearHistory(),T.fresh=!1);let M=k.getTitle();A(T.tabId,{url:N,title:M,loading:k.isLoading(),canGoBack:k.canGoBack(),canGoForward:k.canGoForward(),live:!0}),U(T.botId)};async function ye(T){let k=r.get(T),N=await I({bridge:e,document:a,botId:k,tabId:T});if(x)return;let M=c.getSnapshot()[T]?.url||B(k,T)?.url,z=N.appView?void 0:await e.acquire(`bot:${k}`);if(x){z&&await e.release(z.lease).catch(()=>{});return}if(N.appView&&(await e.views.create(k,T,M??""),x)){await e.views.place(T,w??so,!1).catch(()=>{});return}let ee=N.element;ee.dataset.sidebarBrowserFrame="webview",Object.assign(ee.style,{position:"fixed",display:"flex",border:"0",pointerEvents:"auto",background:"#fff"}),ee.dataset.btBrowser=T,N.appView||(ee.setAttribute("name",z.lease),ee.setAttribute("partition",z.partition),ee.setAttribute("allowpopups",""),ee.setAttribute("src",`about:blank#${z.lease}`));let ie={botId:k,tabId:T,element:ee,lease:z?.lease,appView:N.appView,botAttached:!1,ready:!1,fresh:!N.appView,pending:N.appView?void 0:M,usedAt:Date.now()},we=new AbortController;ie.stop=()=>we.abort();let{signal:K}=we;if(!N.appView){let L=e.onOpenRequested(z.lease,G=>{Ze(k,G)});K.addEventListener("abort",L,{once:!0})}ee.addEventListener("dom-ready",()=>{if(ie.ready=!0,ae(ie),ie.pending){let L=ie.pending;ie.pending=void 0,ee.loadURL(L).catch(()=>{})}},{signal:K});for(let L of["did-navigate","did-navigate-in-page","did-start-loading","did-stop-loading","page-title-updated"])ee.addEventListener(L,()=>ae(ie),{signal:K});if(ee.addEventListener("did-stop-loading",()=>{F(T)},{signal:K}),ee.addEventListener("page-favicon-updated",L=>{let G=L.favicons?.[0];typeof G=="string"&&G.startsWith("data:")&&A(T,{favicon:G})},{signal:K}),ee.addEventListener("did-start-navigation",L=>{if(L.isMainFrame){if(Ac(L.url)){ee.stop(),A(T,{loading:!1,error:Ic});return}A(T,{loading:!0,error:null})}},{signal:K}),ee.addEventListener("did-fail-load",L=>{L.isMainFrame&&L.errorCode!==-3&&A(T,{loading:!1,error:L.errorDescription||`Error ${L.errorCode}`})},{signal:K}),ee.addEventListener("render-process-gone",()=>{s.get(T)!==void 0&&(Ae(T),A(T,{loading:!1,error:"The page crashed."}))},{signal:K}),s.set(T,ie),N.appView||J().append(ee),ne(ie),A(T,{live:!0,loading:!!ie.pending}),N.appView){let L=(await e.views.sync(k)).find(G=>G.tabId===T);if(x||s.get(T)!==ie)return;L&&(ie.botAttached=L.botAttached===!0,ee.update(L))}return ie}let oe=new Map;function he(T){if(x)return Promise.resolve(void 0);let k=s.get(T);if(k)return Promise.resolve(k);let N=oe.get(T);return N===void 0&&(N=ye(T).catch(M=>{x||(console.warn("[Godbot] browser acquire",M),A(T,{loading:!1,error:String(M?.message??M)}))}).finally(()=>oe.delete(T)),oe.set(T,N),N.then(()=>Me())),N}function Me(){let T=[...s.values()].filter(k=>!k.appView&&!k.botAttached&&k.tabId!==b).sort((k,N)=>k.usedAt-N.usedAt);for(;[...s.values()].filter(k=>!k.appView).length>Gp&&T.length>0;)Ae(T.shift().tabId)}async function Ae(T){let k=s.get(T);if(k!==void 0){if(k.appView){await e.views.place(T,w??so,!1);return}s.delete(T),k.stop(),k.element.remove(),A(T,{live:!1,loading:!1}),await e.release(k.lease).catch(N=>console.warn("[Godbot] browser release",N))}}function Ze(T,k){W(T);let N=`t${Date.now().toString(36)}-${++S}`;return r.set(N,T),i.set(M=>{let z=M[T]??{ids:[],active:null};return{...M,[T]:{ids:[...z.ids,N],active:N}}}),A(N,{url:"",title:"",live:!1}),typeof k=="string"&&k!==""&&ze(N,k),U(T),N}async function De(T,k){let N=i.getSnapshot()[T];N===void 0||!N.ids.includes(k)||(await oe.get(k)?.catch(()=>{}),b===k&&await Se(null),s.get(k)?.appView?(await e.views.close(T,k),s.get(k)?.stop(),s.delete(k)):await Ae(k),i.set(M=>{let z=M[T];if(z===void 0||!z.ids.includes(k))return M;let ee=z.ids.indexOf(k),ie=z.ids.filter(L=>L!==k),we=z.active===k?ie[Math.min(ee,ie.length-1)]??null:z.active,K={...M};return ie.length===0?delete K[T]:K[T]={ids:ie,active:we},K}),r.delete(k),c.set(M=>{if(M[k]===void 0)return M;let{[k]:z,...ee}=M;return ee}),U(T))}function et(T,k){W(T);let N=i.getSnapshot()[T];N===void 0||!N.ids.includes(k)||N.active===k||(i.set(M=>({...M,[T]:{...N,active:k}})),U(T))}let me=T=>i.getSnapshot()[T]?.active??null;async function Se(T,k=null){if(x)return;if(T!==null&&T===b&&m&&k!==null){w=k;let M=s.get(T);M&&ne(M),clearTimeout(y),y=setTimeout(()=>{for(let z of s.values())ne(z)},Kp);return}b=T,k&&(w=k),m=T!==null&&k!==null;for(let M of s.values())ne(M);if(T===null)return;let N=await he(T);N===void 0||x||b!==T||s.get(T)!==N||(N.usedAt=Date.now(),ne(N))}async function ze(T,k){if(x)return!1;let N=eb(k);if(N===null||Ac(N))return A(T,{error:N===null?"Only http and https addresses open here.":Ic}),!1;let M=await he(T);return M===void 0||x||s.get(T)!==M?!1:(A(T,{url:N,loading:!0,error:null}),U(r.get(T)),M.ready?M.element.loadURL(N).catch(()=>{}):M.pending=N,!0)}async function P(T){W(T);for(let k of i.getSnapshot()[T]?.ids??[])await oe.get(k)?.catch(()=>{}),b===k&&await Se(null),s.get(k)?.appView?(await e.views.close(T,k),s.get(k)?.stop(),s.delete(k)):await Ae(k),r.delete(k),c.set(N=>{if(N[k]===void 0)return N;let{[k]:M,...z}=N;return z});i.set(k=>{if(k[T]===void 0)return k;let{[T]:N,...M}=k;return M}),j(T,void 0),f.delete(T),await e.forget?.(`bot:${T}`)?.catch(k=>console.warn("[Godbot] browser forget",k))}return{tabs:i,pages:c,holds:l,setHolds(T){l.set(T&&typeof T=="object"?T:{})},ensureTabs:W,openTab:Ze,closeTab:De,activate:et,preview:F,show:Se,navigate:ze,command(T,k){let N=s.get(T);N?.ready&&(k==="back"&&N.element.canGoBack()?N.element.goBack():k==="forward"&&N.element.canGoForward()?N.element.goForward():k==="reload"?N.element.reload():k==="stop"&&N.element.stop())},focus(T){s.get(T)?.element.focus()},openPages(){let T={},k=c.getSnapshot();for(let[N,M]of Object.entries(i.getSnapshot())){let z=M.active,ee=z?s.get(z):void 0,ie=z?k[z]:void 0;ee?.ready&&ie?.url&&(T[N]={url:ie.url,title:ie.title})}return T},async read(T){let k=me(T),N=k?s.get(k):void 0;if(!N?.ready)throw new Error("This Bot has no browser page open.");let M,z=new Promise((ee,ie)=>{M=setTimeout(()=>ie(new Error("The page took too long to read.")),Vp)});try{return await Promise.race([N.element.executeJavaScript(Ec),z])}finally{clearTimeout(M)}},noteRead(T){let k=me(T);k&&A(k,{readAt:Date.now()})},release:Ae,forget:P,retain(T){let k=new Set(T),N=new Set([...Object.keys(i.getSnapshot()),...Object.keys(p),...r.values(),...f]);for(let M of s.values())N.add(M.botId);for(let M of k)f.add(M);return Promise.all([...N].filter(M=>!k.has(M)).map(P))},dispose(){if(!x){x=!0,clearTimeout(y);for(let T of s.values())T.appView?(s.delete(T.tabId),T.stop(),e.views.place(T.tabId,w??so,!1).catch(()=>{})):Ae(T.tabId);C?.(),g?.remove()}}}}var tb=e=>new Promise(t=>setTimeout(t,e));function Lc({browsers:e,post:t,clientId:n=globalThis.crypto.randomUUID(),retryMs:a=1e3}){let o=!1,s,r="",i=new Map,c=async({id:p,botId:f})=>{let g=i.get(p);g===void 0&&(g=(async()=>{try{let b={id:p,ok:!0,page:await e.read(f)};return e.noteRead(f),b}catch(b){return{id:p,ok:!1,error:b instanceof Error?b.message:String(b)}}})(),i.set(p,g),i.size>200&&i.delete(i.keys().next().value)),await t("browser-result",await g).catch(b=>console.warn("[Godbot] browser result",b))},l=async()=>{let p=0;for(;!o;){s=new AbortController;let f=e.openPages();r=JSON.stringify(f);try{let g=await t("browser-wait",{clientId:n,open:f},s.signal);e.setHolds?.(g?.holds),p=0;let b=Array.isArray(g)?g:g?.requests;for(let w of Array.isArray(b)?b:[])c(w)}catch{if(o)return;if(s.signal.aborted)continue;p+=1,await tb(Math.min(3e4,a*2**Math.min(p,5)))}}},u=e.pages.subscribe(()=>{JSON.stringify(e.openPages())!==r&&s?.abort()});return l(),()=>{o=!0,u(),s?.abort()}}var Oc=["data-rightbar-collapsed","data-rightbar-fullscreen"];function ro(e){return e.querySelector("[data-rightbar-fullscreen]")?!0:e.querySelector("[data-rightbar-collapsed]")?!1:e.querySelector("[data-rightbar-col]")!==null}function Bc(e){return e?"collapse-column":null}function Pc(e,t){return e?t?"collapse-column":"close-drawer":null}function Mc(e){let t=null;return{moved(){let n=t={};e(()=>{t===n&&(t=null)})},get pending(){return t!==null}}}var io="bot-mention",nb=5;function ob(e){let t=e.filter(n=>n?.name);return{id:io,order:nb,match(n,a,o){if(t.length===0)return;let s=o.read("sessionLabels")??[],r=zs(n,t,{references:s}).find(i=>i.bot!==void 0&&i.start>=a);if(r!==void 0)return{id:io,start:r.start,end:r.end,data:{botId:r.bot.id,label:n.slice(r.start+1,r.end)}}}}}function Dc(e,t){let n,a,o=()=>{let r=t.getSnapshot().bots??[],i=JSON.stringify(r.filter(c=>c?.name).map(c=>[c.id,c.name]));i!==n&&(n=i,a?.(),a=e.register(ob(r)))};o();let s=t.subscribe(o);return()=>{s(),a?.()}}function _c({work:e,roster:t,shownSession:n,openSession:a,since:o=Date.now()}){if(typeof window<"u"&&typeof Yt()?.notify=="function")return()=>{};let s=new Set,r=()=>{let i=e.getSnapshot().approvals??[];for(let c of s)i.some(l=>l.id===c)||s.delete(c);if(!(typeof Notification!="function"||Notification.permission!=="granted"))for(let c of i){if(s.has(c.id)||(s.add(c.id),(c.at??0)<o))continue;let l=c.roomId??c.sessionId;if(document.visibilityState==="visible"&&n()===l)continue;let{byId:u,roomsById:p}=t.getSnapshot(),f=c.roomId?p[c.roomId]:void 0,g=new Notification(h("{name} is waiting for your approval",{name:u[c.botId]?.name??h("A Bot")}),{body:[f?.name,c.tool].filter(Boolean).join(" \xB7 "),tag:`godbot-approval-${c.id}`});g.onclick=()=>{window.focus(),a(c.roomId??c.botId),g.close()}}};return r(),e.subscribe(r)}function jc({list:e,open:t,refresh:n,current:a,begin:o,done:s}){let r=()=>{};return i=>{r(),r=()=>{};let c=()=>e.getSnapshot().byId?.[i]!==void 0;if(c()){t(i);return}let l=a?.();o?.(i);let u=!0,p=()=>{u&&(u=!1,r=()=>{},s?.(i))},f=e.subscribe(()=>{if(a?.()!==l){f(),p();return}c()&&(f(),p(),t(i))});r=()=>{f(),p()},n?.()}}function zc(e,t){let n=Math.min(Math.max(t,0),8);return Math.min(e*2**n,Math.max(e,5e3))}function $c(e,t){return Object.values(e?.bots??{}).some(n=>n?.waitingFor==="user-idle")||Object.values(t?.bots??{}).some(n=>n?.level==="foreground")}var Uc=["pointermove","pointerdown","keydown","wheel","touchstart"],Fc=["animationstart","animationcancel","animationend"],ab=e=>e?.effect?.getTiming?.().iterations===1/0,sb=e=>{let t=e??null;for(;t?.ownerSVGElement;)t=t.ownerSVGElement;return t};function qc({doc:e=document,win:t=window,restMs:n=3e4,now:a=()=>Date.now()}={}){if(typeof e?.getAnimations!="function")return()=>{};let o=new Map,s=new Set,r=new Map,i=new WeakMap,c=a(),l=e.hidden===!0,u=0,p=!1,f=!1,g=A=>!l&&i.get(o.get(A))!==!1,b=()=>{for(let A of o.keys())g(A)?s.delete(A)&&A.playState==="paused"&&A.play():A.playState==="running"&&(A.pause(),s.add(A))},w=typeof t.IntersectionObserver=="function"?new t.IntersectionObserver(A=>{for(let j of A)i.set(j.target,j.isIntersecting);b()}):null,m=A=>{let j=r.get(A)??0;r.set(A,j+1),j===0&&w?.observe(A)},y=A=>{let j=(r.get(A)??1)-1;if(j>0){r.set(A,j);return}r.delete(A),i.delete(A),w?.unobserve(A)},x=()=>{if(p=!1,f)return;let A=new Set(e.getAnimations().filter(ab));for(let[j,U]of o)A.has(j)||(o.delete(j),s.delete(j)&&j.playState==="paused"&&j.play(),U&&y(U));for(let j of A){if(o.has(j))continue;let U=sb(j.effect?.target);o.set(j,U),U&&m(U)}b()},S=()=>{p||(p=!0,Promise.resolve().then(x))},I=()=>{u=0;let A=c+n-a();if(A>0){u=t.setTimeout(I,A);return}l=!0,x()},C=()=>{c=a(),u||(u=t.setTimeout(I,n)),l&&e.hidden!==!0&&(l=!1,x())},B=()=>{e.hidden===!0?(l=!0,x()):C()};for(let A of Uc)t.addEventListener(A,C,{capture:!0,passive:!0});t.addEventListener("focus",C),e.addEventListener("visibilitychange",B);for(let A of Fc)e.addEventListener(A,S,!0);return u=t.setTimeout(I,n),x(),()=>{f=!0;for(let A of Uc)t.removeEventListener(A,C,{capture:!0});t.removeEventListener("focus",C),e.removeEventListener("visibilitychange",B);for(let A of Fc)e.removeEventListener(A,S,!0);u&&t.clearTimeout(u),w?.disconnect();for(let A of s)A.playState==="paused"&&A.play();s.clear(),o.clear(),r.clear()}}function Wc(e,t,n){return n!==void 0&&e.byId[n]===void 0?n:t!==void 0&&e.byId[t]?.blank===!0?t:void 0}function Gc(e,t,n){let a=e.get(t);if(a!==void 0)return a;let s=Promise.resolve().then(n).finally(()=>{e.get(t)===s&&e.delete(t)});return e.set(t,s),s}var Ye=Re(Oe(),1);var rb=e=>e.replace(/\r\n?/gu,`
`).split(`
`).map(t=>`> ${t}`).join(`
`),Vc=(e,t)=>t.trim()?`${e}

${t.trim()}`:e,ib=(e,t)=>rb(Vc(e,t)),lb=e=>e.key==="Enter"&&!e.shiftKey&&!e.isComposing&&e.keyCode!==229?e.ctrlKey||e.metaKey?"send":"add":null;function cb(e,t,n){return e.insertQuote(Vc(t,n))}function Hc({sessionId:e,dismiss:t,readText:n,clearSelection:a,inputActions:o,useSession:s,useRoster:r,actions:i,t:c}){let l=s(oe=>!oe.removed&&(oe.subagent===null||oe.subagent.address.mode==="continuable"&&oe.subagent.parentAvailable===!0)),u=r(oe=>oe.byId[e]!==void 0||oe.roomsById[e]!==void 0),[p,f]=(0,Ye.useState)(!1),[g,b]=(0,Ye.useState)(null),[w,m]=(0,Ye.useState)(""),[y,x]=(0,Ye.useState)(!1),[S,I]=(0,Ye.useState)(!1),C=(0,Ye.useRef)(null),B=(0,Ye.useRef)(!1),A=(0,Ye.useRef)(null);if((0,Ye.useEffect)(()=>{l||t()},[l,t]),(0,Ye.useEffect)(()=>{!u||!l||!p||(C.current?.focus(),typeof window<"u"&&window.dispatchEvent(new Event("resize")))},[u,l,p]),(0,Ye.useEffect)(()=>()=>clearTimeout(A.current),[]),!l)return null;let j=()=>{a(),I(!0),clearTimeout(A.current),A.current=setTimeout(t,Hn()?0:160)},U=()=>{a(),t()},W=()=>g??n(),J=()=>{let oe=n();if(oe===null){t();return}o.insertQuote(oe)&&U()},ne=()=>{let oe=n();if(oe===null){t();return}b(oe),f(!0)},F=()=>{let oe=W();if(oe===null){j();return}S||cb(o,oe,w)&&j()},ae=async()=>{let oe=W();if(oe===null){j();return}if(!(B.current||S)){B.current=!0,x(!0);try{await i.send(e,ib(oe,w)),j()}catch(he){i.reportError(he,"text-annotation"),x(!1),B.current=!1,C.current?.focus()}}},ye=oe=>{if(oe.key==="Escape"){oe.preventDefault(),oe.stopPropagation(),j();return}let he=lb(oe);he!==null&&(oe.preventDefault(),oe.stopPropagation(),he==="add"?F():ae())};return u?p?(0,Ye.createElement)("section",{className:"bt-annotation","aria-label":h("Annotate quote"),"data-leaving":S||void 0,onPointerDown:oe=>oe.stopPropagation()},(0,Ye.createElement)("label",{className:"bt-annotation-label",htmlFor:"bt-annotation-field"},h("Annotation")),(0,Ye.createElement)("blockquote",{className:"bt-annotation-quote"},W()),(0,Ye.createElement)("textarea",{id:"bt-annotation-field",ref:C,value:w,rows:3,placeholder:h("Add an annotation\u2026"),"aria-label":h("Annotation"),disabled:y||S,onChange:oe=>m(oe.target.value),onKeyDown:ye}),(0,Ye.createElement)("div",{className:"bt-annotation-actions"},(0,Ye.createElement)("button",{type:"button",className:"bt-annotation-add",disabled:y||S,onClick:F,title:h("Add quote and annotation to the composer \xB7 Enter")},h("Add")),(0,Ye.createElement)("button",{type:"button",className:"bt-annotation-send",disabled:y||S,onClick:()=>{ae()},title:h("Send quote and annotation \xB7 Ctrl+Enter")},y?h("Sending\u2026"):h("Send")))):(0,Ye.createElement)("div",{className:"bt-selection-actions"},(0,Ye.createElement)("button",{type:"button",className:"bt-selection-action","aria-label":c("quote.add"),onPointerDown:oe=>oe.preventDefault(),onClick:J},c("quote.add")),(0,Ye.createElement)("button",{type:"button",className:"bt-selection-action bt-quote-annotate","aria-label":h("Annotate"),onPointerDown:oe=>oe.preventDefault(),onClick:ne},h("Annotate"))):(0,Ye.createElement)("button",{type:"button",className:"bt-quote-plain","aria-label":c("quote.add"),onPointerDown:oe=>oe.preventDefault(),onClick:J},c("quote.add"))}var Kc=`
.bt-selection-actions{display:inline-flex;align-items:stretch;overflow:hidden;border-radius:10px;background:var(--dsw-alias-button-floating-fill,var(--bt-card));border:1px solid var(--bt-line-2);box-shadow:var(--dsw-elevation-panel,var(--bt-glass-shadow));animation:bt-annotation-in ${Rn.duration}ms ${Rn.easing},bt-annotation-veil .12s ease-out}
.bt-selection-action{display:inline-flex;align-items:center;gap:5px;height:30px;border:0;border-radius:0;margin:0;padding:0 12px;background:transparent;color:var(--dsw-alias-label-primary,var(--bt-ink));font:500 13px/18px var(--bt-font);cursor:pointer;white-space:nowrap;touch-action:manipulation;transition:background-color .12s ease}
.bt-selection-action+.bt-selection-action{border-left:1px solid var(--bt-line)}
.bt-selection-action:focus-visible,.bt-selection-action:hover{background:var(--dsw-alias-button-floating-hover,var(--bt-hover));outline:none}
.bt-quote-plain{corner-shape:round;background:var(--dsw-alias-button-floating-fill,var(--bt-card));--dsw-elevation-stroke-color:var(--dsw-alias-border-l3);box-shadow:var(--dsw-elevation-panel,var(--bt-glass-shadow));color:var(--dsw-alias-label-primary,var(--bt-ink));font:var(--dsw-font-xs-13,13px var(--bt-font));cursor:pointer;border:none;border-radius:999px;padding:5px 10px}
.bt-quote-plain:focus-visible,.bt-quote-plain:hover{background:var(--dsw-alias-button-floating-hover,var(--bt-hover))}
.bt-annotation{display:flex;flex-direction:column;gap:8px;width:min(360px,calc(100vw - 32px));box-sizing:border-box;padding:12px;background:var(--bt-card);border:.5px solid var(--bt-line-2);border-radius:12px;box-shadow:var(--bt-glass-shadow);color:var(--bt-ink);font:13px/18px var(--bt-font);animation:bt-annotation-in ${Rn.duration}ms ${Rn.easing},bt-annotation-veil .14s ease-out}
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
`;var Jc=`body[data-gb-conversation] {
  --gb-conversation-width: 920px;
  --gb-user-fill: color-mix(in srgb, var(--bt-accent) 11%, var(--bt-main));
  --gb-user-border: color-mix(in srgb, var(--bt-accent) 18%, var(--bt-line));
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
    flex: 1 1 10rem;
    min-width: 0;
    height: auto;
  }
  body .bt-head .gb-chat-heading > .bt-pill {
    flex: 1 1 auto;
    min-width: 0;
    height: auto;
    min-height: 30px;
    padding-inline: 4px;
  }
  body .bt-head .bt-pill-name {
    white-space: normal;
    overflow-wrap: anywhere;
    line-height: 1.2;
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
    flex: 1 0 8rem;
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
    flex: 1 0 100%;
    flex-wrap: wrap;
    justify-content: flex-end;
    min-width: 0;
    height: auto;
  }
  body .bt-head .gb-chat-tools::before { display: none; }
}
/* On phones the title and actions share a line if they fit. A long title
   can still use a full line, leaving every tool accessible below it. */
@container (max-width: 360px) {
  body .bt-head .gb-chat-heading {
    flex-basis: 100%;
    justify-content: space-between;
  }
  body .bt-head .gb-chat-heading > .bt-pill {
    flex: 1 1 auto;
    justify-content: flex-start;
  }
  body .bt-head .gb-chat-title:has(.gb-chat-title-text) {
    flex: 1 1 max-content;
    justify-content: flex-start;
    padding-inline-start: 4px;
  }
  body .bt-head .gb-chat-title-text { text-align: start; }
  body .bt-head .gb-chat-tools { flex: 1 0 auto; max-width: 100%; }
  body .bt-head .gb-chat-title > .bt-copy-id { width: 28px; height: 28px; opacity: 1; }
}
@media (max-width: 640px) {
  body header[data-window-drag]:has(.bt-head > .gb-chat-bar) {
    position: relative !important;
    padding: 3px 0 !important;
  }
  body header[data-window-drag]:has(.bt-head > .gb-chat-bar)::before { content: none; }
}

body[data-gb-conversation] [data-conversation-content] {
  --dsh-chat-content-width: min(var(--gb-conversation-width), 100%);
  --dsh-chat-flow-gap: 14px;
}
body[data-gb-conversation] [data-conversation-scroll],
body[data-gb-conversation] [class*="_scroll"]:has(> [class*="_column"]) {
  padding-block-start: calc(20px + env(safe-area-inset-top, 0px)) !important;
  padding-block-end: calc(20px + env(safe-area-inset-bottom, 0px)) !important;
  padding-inline-start: calc(20px + env(safe-area-inset-left, 0px)) !important;
  padding-inline-end: calc(15px + env(safe-area-inset-right, 0px)) !important;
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
  font-size: var(--dsh-content-font-size, 14px);
  line-height: 1.6;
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
  font-size: var(--dsh-content-font-size, 14px);
  line-height: 1.6;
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
  border-radius: 16px !important;
  padding: 9px 14px !important;
  font-size: var(--dsh-content-font-size, 14px) !important;
  line-height: 1.55 !important;
  box-shadow: inset 0 0 0 0.5px var(--gb-user-border);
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
`;var Yc=`/* Unified page & view loading transition styles.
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
`;var pb="godbotDraftAttachments";function Qc(e){let t=new Map,n=a=>{let o=t.get(a);if(o!==void 0){t.delete(a);try{o.release()}catch{}}};return{sync(a,o){if(!(typeof a!="string"||a===""))if(o>0){if(t.has(a)||typeof e?.retain!="function")return;try{let s=e.retain(a,{source:pb});Promise.resolve(s?.ready).catch(()=>n(a)),t.set(a,s)}catch{}}else n(a)},prune(a){if(a?.phase!=="ready"||!Array.isArray(a.ids))return;let o=new Set(a.ids);for(let s of[...t.keys()])o.has(s)||n(s)},held:()=>[...t.keys()],dispose(){for(let a of[...t.keys()])n(a)}}}var Xc=["sessions","uiWorkspace","uiConversation","slots","theme","layout"],ma=[[Xs,"shell"],[bi,"sidebar"],[wr+_r+wi,"secrets"],[rl,"learning"],[Er+kr+mi+Pr+Lr+Or+wc+ki+Rr+hi+Br,"models"],[yi,"usage"],[Vi,"schedules"],[ti,"feedback"],[ni,"about"],[Ki+Yi,"members"],[Ji,"tasks"],[pc,"paste"],[Nc,"opening"],[xi,"im"],[ar,"goal"],[Ai,"bot-goal"],[Wr,"user-messages"],[vr,"widgets"],[or,"changes"],[dr,"handoff"],[Ci,"copy-id"],[zi,"side"],[Zi,"browser"],[Yc,"loading-transition"]],Zc=[[Zs,"conversation"],[Jc,"conversation-layout"],[Ti,"session-menu"],[Ui,"turn-errors"],[cl,"queue"],[Kc,"text-annotation"]];function ed(){let e=[...ma,...Zc].map(([t,n])=>jt(t,n));return()=>{for(let t of e)t()}}function td(e,t){t.manageLocale!==!1&&e.effect(()=>$n(e.get("locale")),"godbot: interface copy"),Ks();let n=Lt.prefs,a=Hs(),o=st({...In,prefs:a}),s=pn(Lt.unread),r=pn(Lt.reactions),i=pn(Lt.seen),c=i.read(),l=st({details:null,view:"details",renaming:!1,tab:null,side:null,newChat:null,exchange:null,menu:null,voice:null,palette:null,quote:null,paste:{},pendingOpen:null,settings:null,memory:null,toast:null,signIn:null,renameAgent:null,unread:s.read(),reactions:r.read(),visits:{},panelYield:!1,leftDrawer:!1,bootFailed:!1,goalCompose:null,goalOpen:null}),u=Qs(),p=st(u.pref),f=st({viewport:typeof window>"u"?0:window.innerWidth,sidebarWidth:u.width,collapsedWidth:0,collapsed:!1}),g=st({mode:"bot",plain:!1}),b=st(!1),w=null,m=new Set;try{m=new Set(JSON.parse(localStorage.getItem(Lt.agentSessions)??"[]"))}catch{m=new Set}let y=new Map,x=new Map,S=new Map,I=d=>Ts(o.getSnapshot(),m,d)||y.has(d),C=d=>o.getSnapshot().agentOf[d]??y.get(d),B=e.get("workspaces"),A=d=>(B?.list?.getSnapshot()?.items??[]).find(E=>E.sessionIds?.includes(d))?.workspaceId,j=null,U=d=>g.set(v=>v.plain===d?v:{...v,plain:d}),W=()=>l.set(d=>d.details||d.renaming?{...d,details:null,view:"details",renaming:!1,tab:null}:d),J=d=>o.getSnapshot().byId?.[d]?.id??o.getSnapshot().roomsById?.[d]?.id??d,ne=d=>{c=i.update(v=>ol(v,d.map(J),Date.now()),c)};e.effect(()=>{let d=()=>ne(Object.keys(l.getSnapshot().visits??{}));return window.addEventListener("pagehide",d),()=>window.removeEventListener("pagehide",d)},"godbot: remember visits on page hide"),e.effect(()=>{let d=v=>{v.storageArea===localStorage&&((v.key===null||v.key===s.key)&&l.set(E=>({...E,unread:s.read(E.unread)})),(v.key===null||v.key===r.key)&&l.set(E=>({...E,reactions:r.read(E.reactions)})),(v.key===null||v.key===i.key)&&(c=i.read(c)))};return window.addEventListener("storage",d),()=>window.removeEventListener("storage",d)},"godbot: follow other windows");let F=st({}),ae=st({bots:{},approvals:[]}),ye="",oe,he=st({}),Me=st({}),Ae="{}",Ze=st({}),De=st({}),et=st({}),me="{}",Se=st({}),ze,P=d=>{let v=JSON.stringify(d);if(v===ze)return;let E=ze===void 0;ze=v,Se.set(O=>Object.fromEntries(Object.entries(d).map(([V,Y])=>[V,O[V]?.at===Y.at?O[V]:{...Y,seen:E?0:Date.now()}])))},T=(d,v)=>{let E=s.update(O=>nl(O,d,v),l.getSnapshot().unread);l.set(O=>JSON.stringify(O.unread)===JSON.stringify(E)?O:{...O,unread:E})},k=new Set,N=0,M=0,z=()=>Object.values(e.sessions.list.getSnapshot().byId??{}).find(d=>(d?.retainedBy?.mainView??0)>0)?.id,ee=new Map,ie=[["partsRunning",{}],["agentRoutes",{}],["botGoalWaits",{}],["nativeTerminals",null],["newSessions",{}],["emptyParts",{}],["partTitles",{}],["partActivity",{}],["forkModes",{}],["sessionForks",{}],["secretStore",{}],["secrets",[]],["connectors",[]],["capabilityStatuses",{}],["phone",null],["learning",{}],["learningSettled",{}],["btwCards",{}],["sideChats",{}],["imStatus",{}],["imVia",{}]],we=d=>{for(let[v,E]of ie)ee.set(v,JSON.stringify(d?.[v]??E))},K=async()=>{let d=++N,v=o.getSnapshot(),E=await Ee("state",{since:v.revision,models:v.modelsKey??"",live:oe,locale:Ht(),sessionOrder:!0,chatSessionId:z(),agentRouting:!0});if(d<M)return;M=d;let O=oe;if(E.liveKey!==void 0&&(oe=E.liveKey),E.activity!==void 0){let X=JSON.stringify(E.activity);X!==me&&(me=X,F.set(E.activity))}if(E.work!==void 0){let X=JSON.stringify(E.work);X!==ye&&(ye=X,ae.set(E.work))}if(E.computerLive!==void 0){let X=JSON.stringify(E.computerLive);X!==Ae&&(Ae=X,Me.set(E.computerLive))}E.memoryNews!==void 0&&P(E.memoryNews);let V=o.getSnapshot(),Y={};for(let[X,Ce]of ie){if(E[X]===void 0)continue;let Te=JSON.stringify(E[X]),xe=ee.get(X)??JSON.stringify(V[X]??Ce);Te!==xe&&(ee.set(X,Te),Y[X]=E[X])}if(E.readOnly!==void 0&&(E.readOnly??null)!==(V.readOnly??null)&&(Y.readOnly=E.readOnly,l.set(X=>X.sectionView?{...X,sectionView:void 0}:X)),Object.keys(Y).length>0&&V.ready&&o.set({...V,...Y}),E.unchanged||E.revision===V.revision&&E.modelsKey===V.modelsKey)return E.liveKey!==void 0&&E.liveKey!==O;Object.keys(c).length===0&&ne([...E.bots,...E.rooms].map(X=>X.id));let te=Cs(E);we(te),o.set(te);try{let X=(E.agents??[]).flatMap(Ce=>Ce.sessions??[]);localStorage.setItem(Lt.agentSessions,JSON.stringify(X)),m=new Set(X)}catch{}let de=e.sessions.list.getSnapshot().byId??{};for(let X of y.keys())(o.getSnapshot().agentOf[X]!==void 0||de[X]===void 0)&&y.delete(X);for(let[X,Ce]of x)(de[Ce]!==void 0||o.getSnapshot().agentOf[Ce]!==X)&&x.delete(X);for(let X of[...E.bots.map(_t),...E.rooms.map(Ce=>Ce.sessionId??Ce.id)])k.has(X)||(k.add(X),Promise.resolve(e.sessions.refreshProjections?.(X)).catch(Wt("refresh projections")));return!0},L=()=>{};e.effect(()=>{let d=e.get("connection"),v=typeof d?.feed?.subscribe=="function"?d.feed:null,E=typeof d?.state?.getSnapshot=="function"?d.state:null,O=()=>E?.getSnapshot?.()==="disconnected",V=()=>v!==null&&E?.getSnapshot?.()==="connected",Y=!1,te=!1,de=!1,X,Ce=0,Te=0,xe=()=>{clearTimeout(X),X=void 0,!Y&&(X=setTimeout(He,document.hidden?3e4:1e4))},He=async()=>{if(clearTimeout(X),X=void 0,te||Y)return;te=!0,de=!1;let it=!1;try{Te=await K()?0:Te+1,Ce=0,l.set(ut=>ut.bootFailed?{...ut,bootFailed:!1}:ut)}catch(ut){it=!0,Y||(console.warn("[Godbot] state",ut),ut?.code==="HTTP_404"&&(Ce+=1,Ce>=10&&!o.getSnapshot().ready&&l.set(Bt=>Bt.bootFailed?Bt:{...Bt,bootFailed:!0})))}finally{te=!1}if(!Y){if(de){X=setTimeout(He,0);return}if(v){(O()||it&&!o.getSnapshot().ready)&&xe();return}X=setTimeout(He,zc(document.hidden?1e4:1500,Te))}},vt=(it=!1)=>{!it&&document.hidden||(Te=0,te?de=!0:He())},Ct=()=>{document.hidden||V()||vt(!1)},yt=V(),Tt=v?.subscribe(["revision","live","hello"],(it,ut)=>{ut==="hello"&&!yt&&(yt=!0,o.getSnapshot().ready||te)||vt(!0)}),gt=E?.subscribe?.(()=>{Y||(O()?!te&&X===void 0&&xe():(clearTimeout(X),X=void 0))});return L=()=>vt(!0),document.addEventListener("visibilitychange",Ct),He(),()=>{Y=!0,L=()=>{},clearTimeout(X),Tt?.(),gt?.(),document.removeEventListener("visibilitychange",Ct)}},"godbot: roster poll");let G=st({available:!1,phase:"idle"}),$e=d=>{let v=G.getSnapshot(),E=v.restart?.boot;if(E&&d.restart?.boot&&E!==d.restart.boot&&(v.canRestartDsh||v.restart.phase)){window.location.reload();return}G.set(O=>({...d,phase:d.phase==="installed"&&Vo(d.current,d.installed)?"updated":d.phase,app:O.app,ownApp:O.ownApp,restartError:O.restartError,restartSubmitting:O.restartSubmitting}))},_e=()=>{};e.effect(()=>{let d=e.get("connection"),v=typeof d?.feed?.subscribe=="function"?d.feed:null,E=typeof d?.state?.getSnapshot=="function"?d.state:null,O=()=>E?.getSnapshot?.()==="disconnected",V=()=>v!==null&&E?.getSnapshot?.()==="connected",Y=new AbortController,te=!1,de=!1,X,Ce=0,Te=async()=>{if(clearTimeout(X),X=void 0,!Y.signal.aborted){if(te){de=!0;return}te=!0,de=!1;try{let Tt=AbortSignal.any([Y.signal,AbortSignal.timeout(3e4)]),gt=await Ee("update-check",{fresh:!1},Tt,{quiet:!0}).catch(()=>null);gt&&(xe=Date.now()),!Y.signal.aborted&&!de&&(gt?($e(gt),Ce=gt.restart?.phase==="restarting"?Ce||Date.now()+6e4:0):G.getSnapshot().restart?.phase==="restarting"&&(Ce||=Date.now()+6e4,Date.now()>Ce&&!G.getSnapshot().restartError&&G.set(it=>({...it,restartError:h(it.source==="archive"?"Godbot did not reconnect. Restart its service, then reload this page.":"DSH did not reconnect. Restart it from the terminal, then reload this page.")}))))}finally{if(te=!1,!Y.signal.aborted)if(de)X=setTimeout(Te,0);else{let{phase:Tt,checking:gt,dsh:it,restart:ut,canRestartDsh:Bt}=G.getSnapshot(),wn=gt||it?.checking||Tt==="installing"||Tt==="downloading"||it?.phase==="installing";if(v)ut?.phase?X=setTimeout(Te,1e3):wn?X=setTimeout(Te,5e3):O()&&(X=setTimeout(Te,document.hidden?6e4:3e4));else{let qu=ut?.phase?1e3:document.hidden?6e4:Bt||wn?2e3:15e3;X=setTimeout(Te,qu)}}}}},xe=0,He=()=>{document.hidden||!V()&&Date.now()-xe>6e4&&Te()},vt=V(),Ct=v?.subscribe(["update","hello","live"],(Tt,gt)=>{if(gt==="hello"&&!vt){vt=!0;return}if(gt==="live"){let{canRestartDsh:it,restart:ut}=G.getSnapshot();if(!it||ut?.phase)return}Te()}),yt=E?.subscribe?.(()=>{if(!Y.signal.aborted)if(O())!te&&X===void 0&&(X=setTimeout(Te,document.hidden?6e4:3e4));else{let{phase:Tt,checking:gt,dsh:it,restart:ut}=G.getSnapshot(),Bt=gt||it?.checking||Tt==="installing"||Tt==="downloading"||it?.phase==="installing";!ut?.phase&&!Bt&&(clearTimeout(X),X=void 0)}});return _e=Te,document.addEventListener("visibilitychange",He),window.addEventListener("online",He),Te(),()=>{Y.abort(),clearTimeout(X),_e=()=>{},Ct?.(),yt?.(),document.removeEventListener("visibilitychange",He),window.removeEventListener("online",He)}},"godbot: update check");let Ue=window.dshDesktop?.protocolVersion===1?window.dshDesktop.updates??null:null;Ue?.status&&Ue.subscribe&&e.effect(()=>{let d=!1,v=O=>{!d&&O&&G.set(V=>({...V,app:O}))};Ue.status().then(v,()=>{});let E=Ue.subscribe(v);return()=>{d=!0,E?.()}},"godbot: app update status");let ge=globalThis.godbotApp?.updates??null;ge?.state&&ge.subscribe&&e.effect(()=>{let d=!1,v=O=>{!d&&O&&G.set(V=>({...V,ownApp:O}))};ge.state().then(v,()=>{});let E=ge.subscribe(v);return()=>{d=!0,E?.()}},"godbot: own app update state");let Le=(window.dshDesktop?.protocolVersion===1?window.dshDesktop.browser:Yt()?.browser)??null,We=Le?Rc({bridge:Le,createSource:st}):null;We&&e.effect(()=>{let d=null,v=()=>{let O=o.getSnapshot();if(!O.ready)return;let V=O.browser===!0;V&&!d&&(d=Lc({browsers:We,post:Ee})),!V&&d&&(d(),d=null),We.retain(O.bots.map(Y=>Y.id)),l.set(Y=>Y.details&&Y.view==="browser"&&(!V||!O.byId[Y.details])?{...Y,view:"details"}:Y)};v();let E=o.subscribe(v);return()=>{E(),d?.(),We.dispose()}},"godbot: Bot browsers");let nn=Qc(e.sessions);e.effect(()=>{let d=e.sessions.list.subscribe(()=>nn.prune(e.sessions.list.getSnapshot()));return()=>{d(),nn.dispose()}},"godbot: draft attachments"),e.effect(()=>()=>{Ss.clear()},"godbot: character markup"),e.effect(()=>qc(),"godbot: motion rest");let wo=()=>{let d=Xt("","mentions"),v="",E=()=>{let Y=o.getSnapshot().bots.map(te=>{let de=`.bt-bubble a[href="${$s}${te.id}"]`,X=/\s/.test(te.name)?"":`:is([class*="_userRow"],.bt-uhost) [data-ref-chip="file"][title="@${te.name.replace(/["\\]/g,"\\$&")}" i]`,Ce=En(te),Te=X?`${de}::before,${X}::before`:`${de}::before`,xe=Ce.image?`${Te}{background:center/cover url("${Ce.image}");-webkit-mask:none;mask:none;border-radius:50%}`:`${Te}{background:${xs(Ce.color)};-webkit-mask-image:${Bo(Ce.shape)};mask-image:${Bo(Ce.shape)}}`,He=X?`${X}{color:inherit;font-weight:600}${X}>svg{display:none}${X}::before{content:"";display:inline-block;flex:none;width:16px;height:16px;margin-right:3px;vertical-align:-3px;-webkit-mask:${Po} center/contain no-repeat;mask:${Po} center/contain no-repeat}`:"";return`${de}{color:${ws(Ce.color)}}${He}${xe}`}).join(`
`);Y!==v&&(d.textContent=v=Y)};E();let O=o.subscribe(E),V=An.subscribe(E);return()=>{O(),V(),d.remove()}},xo=()=>{let d=Xt("","theme"),v="",E=null,O=null,V=Tl(document,()=>O===null?{}:Cl(document,O)),Y=e.on("theme/change",()=>V.apply()),te=typeof MutationObserver=="function"?new MutationObserver(()=>V.apply()):null;te!==null&&(te.observe(document.body,{attributes:!0,attributeFilter:["style","data-ds-dark-theme"]}),te.observe(document.documentElement,{attributes:!0,attributeFilter:["style","class"]}),te.observe(document.head,{childList:!0,subtree:!0,characterData:!0}));let de=()=>{let Te=o.getSnapshot(),xe=Te.ready?Te.prefs??{}:a,He=Vn(),vt=He[xe.theme]?xe.theme:"deepseek",Ct=Oo(xe.accent)?xe.accent:void 0,yt=xe.motion==="quiet"||xe.motion==="lively"?xe.motion:"normal",Tt=Ds(xe),gt=jo(xe),it=_s(xe),ut=js(xe);document.body.dataset.btMotion=yt,document.body.dataset.btLayout=Tt,document.body.dataset.btEffects=gt,document.body.style.setProperty("--bt-msg-w",String(it/100)),document.body.style.setProperty("--bt-flat-w",String(ut/100));let Bt=`${vt}|${Ct??""}|${yt}|${Tt}|${gt}|${it}|${ut}|${An.getSnapshot()}`;if(Bt===v)return;v=Bt,d.textContent=_o(He[vt],Ct),O=He[vt],V.apply();let wn=E;if(E=e.theme.overrideTokens("dsh-godbot",Bs(He[vt])),typeof wn=="function"&&wn(),Te.ready)try{localStorage.setItem(n,JSON.stringify({theme:xe.theme,accent:xe.accent,motion:xe.motion,layout:xe.layout,effects:xe.effects,width:xe.width,flatWidth:xe.flatWidth,thinking:xe.thinking,defaultBotModel:xe.defaultBotModel,enterToSend:xe.enterToSend}))}catch{}};de();let X=o.subscribe(de),Ce=An.subscribe(de);return()=>{X(),Ce(),Y(),te?.disconnect(),V.clear();try{typeof E=="function"&&E()}finally{delete document.body.dataset.btMotion,delete document.body.dataset.btLayout,delete document.body.dataset.btEffects,document.body.style.removeProperty("--bt-msg-w"),document.body.style.removeProperty("--bt-flat-w"),d.remove()}}};e.effect(()=>{let d={registerShape:Ps,registerTheme:Ms,themes:()=>Object.keys(Vn()),shapes:()=>Object.keys(ks)},v=Array.isArray(window.godbotQueue)?window.godbotQueue:[];window.godbot=d,window.godbotQueue={push:E=>{try{E(d)}catch(O){console.warn("[Godbot] registration",O),vs("registration",O)}}};for(let E of v)window.godbotQueue.push(E);return()=>{window.godbot===d&&delete window.godbot,delete window.godbotQueue}},"godbot: registry"),e.inject(["shortcuts"],d=>{d.effect(()=>si(d.shortcuts),"godbot: settings shortcut")});let on;e.inject(["sidebarRight"],d=>{on=v=>d.sidebarRight.openResource(`dsh-resource://changes-review/session/${encodeURIComponent(v.sessionId)}/${v.seq}/${v.turn}`),d.effect(()=>()=>{on=void 0},"godbot: change review opener")});let Nt,an=0;e.effect(()=>()=>{an+=1,clearInterval(Nt)},"godbot: change review timer");let jn=(d,v=60)=>{Q.openSession(d.sessionId);let E=v,O=setInterval(()=>{if(z()===d.sessionId)try{on(d),clearInterval(O);return}catch{}(E-=1)<=0&&(clearInterval(O),Q.notice(h("This window cannot open the change review")))},100);Nt=O},ht=d=>d.then(async v=>(await K().catch(()=>{}),v)),$=d=>{let v=o.getSnapshot(),E=v.byId[d];if(E!==void 0)return _t(E);let O=v.roomsById[d];return O===void 0?d:O.sessionId??O.id},fe=d=>{let v=[...o.getSnapshot().agentsById[d]?.sessions??[]];for(let[E,O]of y)O===d&&!v.includes(E)&&v.push(E);return v},Qe=(d,v)=>fe(d).sort((E,O)=>(v.byId[O]?.updatedAt??0)-(v.byId[E]?.updatedAt??0))[0],at=d=>{let v=o.getSnapshot();return v.byId[d]!==void 0?v.byId[d]:v.roomsById[d]!==void 0?v.roomsById[d]:Object.values(v.byId).find(E=>_t(E)===d)??Object.values(v.roomsById).find(E=>(E.sessionId??E.id)===d)},tt=xc(l,{onSlow:()=>{Promise.resolve(e.sessions.refresh?.()).catch(Wt("refresh sessions"))}});e.effect(()=>()=>tt.end(),"Godbot opening timer");let Ot=d=>{let v=at(d);tt.begin({target:d,id:v?.id??d,name:v?.name??""})},bt=()=>{tt.end()},St=jc({list:e.sessions.list,refresh:()=>Promise.resolve(e.sessions.refresh?.()).catch(Wt("refresh sessions")),open:d=>{t.active()&&(j=d,e.uiWorkspace.openSession(d))},current:z,begin:Ot,done:bt}),Dt=t.sessionSelection({current:z,waitMs:ga,onEmpty:d=>{if(!t.active())return;let v=o.getSnapshot(),E=d===void 0?void 0:at(d),O=E===void 0?void 0:v.byId[E.id];if(O!==void 0){Q.landOn(O.id,{botId:O.id,sessionId:d}).catch(Wt("recover empty Bot view"));return}let V=E?.id??v.mainBotId;V&&Q.landOn(V).catch(Wt("recover empty Bot view"))}});e.effect(()=>()=>Dt.dispose(),"Godbot session selection");let Ma=700,Ru=3e3,Lu=15*6e4,yn=new Map,Ou=(d,v)=>{yn.get(d)?.stop();let E=Date.now(),O=`new-session:${d}`;tt.begin({target:O,id:d,name:o.getSnapshot().byId[d]?.name??"",note:"new-session"});let V=!1,Y,te=()=>{},de=()=>{V||(V=!0,te(),clearTimeout(Y),yn.get(d)?.stop===de&&yn.delete(d),l.getSnapshot().pendingOpen?.target===O&&tt.end())},X=()=>{if(V)return;let Te=o.getSnapshot(),xe=Te.byId[d],He=z(),vt=He!==void 0&&(Te.byId[He]!==void 0?Te.byId[He].id!==d:Te.roomsById[He]!==void 0||Te.agentOf[He]!==void 0);if(xe===void 0||vt)return de();let Ct=_t(xe);if(Ct!==v){de(),He!==Ct&&Q.openSession(d);return}let yt=Date.now()-E;(Te.newSessions?.[d]!=="opening"&&yt>Ru||yt>Lu)&&(de(),z()===void 0&&Q.landOn(d).catch(Wt("recover Bot view")))},Ce=()=>{V||K().catch(()=>{}).finally(()=>{X(),V||(Y=setTimeout(Ce,Ma))})};return yn.set(d,{stop:de}),te=o.subscribe(X),Y=setTimeout(Ce,Ma),{stop:de}},Da=d=>{let v=l.getSnapshot();if(v.details===null)return!1;let E=f.getSnapshot();return Ln({viewport:E.viewport,sidebarWidth:E.sidebarWidth,pref:p.getSnapshot(),drawer:v.leftDrawer,panel:{view:d??v.view,yielded:v.panelYield===!0}}).panel==="folded"},ko=d=>d.panelYield===!0||Da("browser"),_a=()=>{let d=o.getSnapshot();if(!t.active()||!d.ready||!d.mainBotId)return;let v=z(),E=t.home(d,v);E&&E!==v&&Q.openSession(E),t.openInitialSettings(Q)},ja=()=>{if(o.getSnapshot().ready)_a();else{let d=o.subscribe(()=>{o.getSnapshot().ready&&(d(),_a())})}},Q={godbot:t,refreshRoster:()=>L(),async readModelList(d,v){if(d){let Y=await Ee("local-agent-models",{route:d,fresh:!0},void 0,{quiet:!0});if(!v())return;let te=o.getSnapshot().models.find(de=>de.provider===d)?.providerName??d;return L(),{models:Y.map(de=>({...de,ref:`${d}/${de.id}`,provider:d,providerName:te,input:de.input??de.inputModalities}))}}let E=await Ee("models",{includeModels:!0},void 0,{quiet:!0});if(!v())return;if(Array.isArray(E?.models))return L(),E;await K();let{models:O,defaultModel:V}=o.getSnapshot();return{models:O,defaultModel:V}},holdDraftAttachments:(d,v)=>nn.sync(d,v),...Os({call:Ee,after:ht,partFor:$,roster:o,ui:l,live:he,cards:Ze,heldCards:De,turnClock:et,panelFolded:Da,locationRoute:t.locationRoute}),openPart:(d,v)=>{let E=o.getSnapshot().byId[d],O=(E===void 0?void 0:nr(E,v)?.head)??v;return Dt.open(O,St,()=>ht(Ee("bot-open-part",{botId:d,sessionId:O})))},forkPart:async(d,v,E)=>{let O=await ht(Ee("bot-fork-part",{botId:d,sessionId:v,mode:E}));return O?.sessionId&&O.sourceSessionId===v&&$(d)===O.sessionId&&Q.openSession(d),O},newPart:async d=>{let v=Ou(d,$(d));try{let E=await ht(Ee("bot-new-part",{botId:d}));return E!==!0&&v.stop(),E}catch(E){throw v.stop(),E}},openChanges:async d=>{if(d===null||typeof d!="object"||typeof d.sessionId!="string"||!Number.isInteger(d.seq)||!Number.isInteger(d.turn))return;let v=++an;clearInterval(Nt);let E=!1;try{E=await Ee("changes-check",{sessionId:d.sessionId,seq:d.seq})===!0}catch{E=!1}if(v!==an)return;if(!E){Q.notice(h("These changes are no longer available"));return}let O=e.get("workspaceReview");if(O!==void 0){O.set(d);return}if(on===void 0){Q.notice(h("This window cannot open the change review"));return}jn(d)},learningAnswer:(d,v)=>ht(Ee("learning-answer",{id:d,approve:v})),isAgentSession:d=>I(d),openSession:d=>{if(l.getSnapshot().workBoard&&Q.closeWorkBoard({fromHistory:!!t.locationRoute}),t.locationRoute&&Q.closeSettings({fromHistory:!0}),I(d))return Q.openAgentSession(d);l.set(v=>v.newChat||v.exchange||v.menu||v.palette||v.groupSearch?{...v,newChat:null,exchange:null,menu:null,palette:null,groupSearch:null}:v),U(!1),Dt.open($(d),St)},openWorkSession:d=>{if(Q.closeWorkBoard({fromHistory:!!t.locationRoute}),d.roomId&&d.botId&&d.sessionId&&Number.isSafeInteger(d.turnId)){Q.openSession(d.roomId),Q.showMemberWork(d.roomId,d.botId,{sessionId:d.sessionId,turn:d.turnId});return}if(d.botId&&d.sessionId)return Q.openPart(d.botId,d.sessionId);let v=d.sessionId??$(d.roomId);U(!1),Dt.open(v,St)},openAgentSession:d=>{l.set(v=>({...v,newChat:null,exchange:null,menu:null,palette:null,groupSearch:null,details:null,view:"details",renaming:!1,tab:null})),U(!0),Dt.open(d,St)},addAgent:async()=>{let d=await ht(Ee("add-agent"));return d?.sessions?.[0]!==void 0&&Q.openAgentSession(d.sessions[0]),d},openAgent:d=>{if(o.getSnapshot().agentsById[d]===void 0)return;let E=e.sessions.list.getSnapshot(),O=Qe(d,E);if(O===void 0)return Q.newAgentSession(d);Q.openAgentSession(O)},newAgentSession:async d=>{if(o.getSnapshot().agentsById[d]!==void 0)return Gc(S,d,async()=>{let E=e.sessions.list.getSnapshot(),O=Qe(d,E),V=x.get(d);V!==void 0&&E.byId[V]!==void 0&&x.delete(d);let Y=Wc(E,O,V);if(Y!==void 0)return Q.openAgentSession(Y),Y;let{sessionId:te}=await ht(Ee("agent-session",{agentId:d,workspaceId:A(O)}));return e.sessions.list.getSnapshot().byId[te]===void 0&&x.set(d,te),Q.openAgentSession(te),te})},archiveAgentSession:async(d,v)=>{await ht(Ee("agent-archive",{agentId:d,sessionId:v}));let E=e.sessions.list.getSnapshot();if(Object.values(E.byId??{}).find(Y=>(Y?.retainedBy?.mainView??0)>0)?.id!==v)return;(o.getSnapshot().agentsById[d]?.sessions??[]).length>0?Q.openAgent(d):o.getSnapshot().mainBotId&&Q.openSession(o.getSnapshot().mainBotId)},renameAgentSession:(d,v,E)=>ht(Ee("agent-rename",{agentId:d,sessionId:v,title:E})),beginAgentRename:d=>l.set(v=>({...v,renameAgent:d})),endAgentRename:()=>l.set(d=>d.renameAgent?{...d,renameAgent:null}:d),removeAgent:async d=>{let v=fe(d),E=await ht(Ee("remove-agent",{agentId:d})),O=e.sessions.list.getSnapshot(),V=Object.values(O.byId??{}).find(Y=>(Y?.retainedBy?.mainView??0)>0)?.id;return V!==void 0&&v.includes(V)&&o.getSnapshot().mainBotId&&Q.openSession(o.getSnapshot().mainBotId),E},landOn:async(d,v,E)=>{if(yn.size>0)return;let O=()=>E===void 0||E===ii(e.sessions.list.getSnapshot());if(O())return Dt.recover(()=>{if(!t.active()||!O())return;let V=v?o.getSnapshot().byId[v.botId]:void 0;U(!1),St(V&&_t(V)!==v.sessionId?_t(V):$(d))},v?()=>K().catch(()=>{}):void 0)},selectPanel:d=>{e.layout.selectPanel(d)},toggleSidebar:()=>{e.layout.toggleSidebar()},setSidebarPref:d=>{let v=d==="rail"||d==="hidden"?d:"open";u={...u,pref:v,...v==="hidden"?{}:{shown:v}},zo(u),p.set(v)},toggleLeftHidden:()=>{l.set(d=>d.leftDrawer||d.panelYield?{...d,leftDrawer:!1,panelYield:!1}:d),Q.setSidebarPref(Ys(p.getSnapshot(),u.shown))},setSidebarWidth:d=>{u={...u,width:d},zo(u),f.set(v=>v.sidebarWidth===d?v:{...v,sidebarWidth:d})},setLeftDrawer:d=>l.set(v=>v.leftDrawer===d?v:{...v,leftDrawer:d}),setPanelYield:d=>l.set(v=>v.panelYield===d?v:{...v,panelYield:d}),surfaceMode:()=>g.getSnapshot().mode,setSurface:d=>{if(d==="agent")return t.back();d==="bot"&&ja()},markUnread:d=>T(d,!0),beginVisit:d=>{let v=o.getSnapshot().byId[d]??o.getSnapshot().roomsById[d],E=c[J(d)]??(v?.createdBy&&Number.isFinite(v.createdAt)?v.createdAt:null);l.set(O=>({...O,visits:{...O.visits,[d]:{seen:E,entered:Date.now()}}}))},endVisit:d=>{ne([d]),l.set(v=>{if(!(d in(v.visits??{})))return v;let E={...v.visits};return delete E[d],{...v,visits:E}})},toggleReaction:(d,v,E)=>{let O=r.update(V=>tl(V,d,v,E),l.getSnapshot().reactions);l.set(V=>({...V,reactions:O}))},clearUnread:d=>T(d,!1)};We&&Object.assign(Q,{openBrowser:d=>{let v=o.getSnapshot().byId[d];v&&(We.ensureTabs(v.id),We.tabs.getSnapshot()[v.id]?.active==null&&We.openTab(v.id),l.set(E=>({...E,details:d,view:"browser",renaming:!1,tab:null,panelYield:ko(E)})))},browserNewTab:d=>{let v=o.getSnapshot().byId[d];if(!v)return null;We.ensureTabs(v.id);let E=We.openTab(v.id);return l.set(O=>({...O,details:d,view:"browser",renaming:!1,tab:null,panelYield:ko(O)})),E},browserPick:(d,v)=>{let E=o.getSnapshot().byId[d];E&&(We.activate(E.id,v),l.set(O=>({...O,details:d,view:"browser",panelYield:ko(O)})))},browserEnsure:d=>We.ensureTabs(d),browserCloseTab:(d,v)=>We.closeTab(d,v),browserActivate:(d,v)=>We.activate(d,v),browserShow:(d,v)=>We.show(d,v),browserNavigate:(d,v)=>We.navigate(d,v),browserCommand:(d,v)=>We.command(d,v),browserFocus:d=>We.focus(d),browserTakeover:Le.views?async d=>{let v=await Ee("browser-takeover",{botId:d});return await Le.views.hold(d,!0),v}:void 0,browserStop:Le.views?async d=>{let v=await Ee("browser-stop",{botId:d});return await Le.views.hold(d,!0),v}:void 0,browserGiveBack:Le.views?async(d,v={})=>{let E=await Ee("browser-give-back",{botId:d,...v});return await Le.views.hold(d,!1),E}:void 0,browserImport:typeof Le.importSources=="function"?{sources:()=>Le.importSources(),pick:()=>Le.importPick(),live:(d,v)=>Le.importLive(d,v),apply:(d,v)=>Le.importApply(`bot:${d}`,v),cancel:d=>Le.importCancel(d)}:null}),Q.signInEntry=()=>e.slots.entries?.("settings.models.sign-in")?.[0]??null,Q.canSignIn=()=>!!Q.signInEntry(),Q.signIn=()=>l.set(d=>({...d,signIn:(d.signIn??0)+1})),Q.closeSignIn=()=>l.set(d=>({...d,signIn:null})),Q.accountT=()=>e.get("locale").bind("settings.account"),Q.hasPlugins=()=>e.get("pluginNavigation")!==void 0,Q.openPlugins=()=>e.get("pluginNavigation")?.openList(),Q.speech=()=>e.get("remote.speech")??void 0,Q.openHarnessOnboarding=d=>w?.openOnboarding(d),Q.voiceSetup=d=>{let v=e.get("pluginNavigation");if(v!==void 0)return{navigate:()=>v.openBundle(Yl)};let E=e.get("remote.speech");return E===void 0||d===void 0?null:{prepare:()=>Xl(E,d)}},Q.closingReply=(d,v)=>{try{let E=e.sessions.binding(d);return E===void 0?null:nc(e.uiConversation.binding(E).target("chat").getSnapshot(),v)}catch{return null}},Q.seatAccount=d=>l.set(v=>v.accountSeated===d?v:{...v,accountSeated:d}),Q.installUpdate=async()=>{let d=await Ee("update-install");G.set(v=>({...v,...d})),_e()},Q.installDshUpdate=async()=>{let d=await Ee("dsh-update-install");G.set(v=>({...v,dsh:d})),_e()};let za=async(d,v)=>{if(!G.getSnapshot().restartSubmitting){G.set(E=>({...E,restartSubmitting:!0,restartError:void 0}));try{let E=await Ee(d,v);G.set(O=>({...O,restart:E}))}catch(E){G.set(O=>({...O,restartError:E.message}))}finally{G.set(E=>({...E,restartSubmitting:!1})),_e()}}};Q.restartDsh=(d="when-idle",v=!1)=>za("update-restart",v?{mode:d,interrupt:v}:{mode:d}),Q.cancelDshRestart=()=>za("update-restart-cancel"),Q.openAppUpdates=async d=>{let v=await Ue?.status?.();v&&G.set(E=>({...E,app:v})),Vo(v?.version,d)&&await Ue.open()},Q.exportMigrationReadings=()=>Ee("migration-readings"),Q.migrationPreviewStatus=d=>Ee("migration-preview-status",void 0,d,{quiet:!0}),Q.startMigrationPreview=()=>Ee("migration-preview-start"),Q.stopMigrationPreview=()=>Ee("migration-preview-stop"),Q.setUpdateMode=async d=>{let v=await Ee("update-settings",{mode:d});G.set(E=>({...E,...v})),_e()},Q.checkUpdate=async()=>{let d=await Ee("update-check",{fresh:!0});$e(d),_e()},Q.checkOwnApp=async()=>{await ge?.check?.()},Q.installOwnApp=async()=>{await ge?.install?.()},Q.openOwnApp=async()=>{await ge?.open?.()};let Bu=We?.pages??st({}),Pu=We?.tabs??st({}),Mu=We?.holds??st({}),Ut=Yt();typeof Ut?.computer=="function"&&e.effect(()=>{let d=E=>o.getSnapshot().byId[E]?.name??"a Bot",v=()=>{let E=Me.getSnapshot(),O=te=>d(te),V=te=>En(o.getSnapshot().byId[te]),Y=(E.leases??[]).map(te=>({botId:te.botId,name:O(te.botId),app:te.kind==="foreground"?h("In the foreground"):te.appName,label:te.kind==="foreground"?h("{name} \xB7 foreground",{name:O(te.botId)}):`${O(te.botId)} \xB7 ${te.appName}`,color:V(te.botId).color,avatar:V(te.botId).image}));for(let[te,de]of Object.entries(E.bots??{}))de.waitingFor==="user-idle"&&Y.push({botId:te,waiting:!0,name:O(te),app:h("waits for the computer"),label:h("{name} waits for the computer",{name:O(te)}),color:V(te).color,avatar:V(te).image});Ut.computer({rows:Y,labels:{stop:h("Stop"),stopAll:h("Stop all"),letGo:h("Let it continue")}})};return v(),Me.subscribe(v)},"godbot: computer indicator"),typeof Ut?.computerCursor=="function"&&e.effect(()=>{let d=!1,v=O=>new Promise(V=>setTimeout(V,O));return(async()=>{let O=0;for(;!d;){if(o.getSnapshot().computer?.enabled!==!0){await v(2e3);continue}try{let V=await Ee("computer-cursor-wait",{after:O});for(let Y of V?.events??[])Number.isFinite(Y.seq)&&Y.seq>O&&(O=Y.seq),!(Number.isFinite(Y.t)&&Number.isFinite(V?.now)&&V.now-Y.t>3e3)&&Ut.computerCursor({...Y,color:En(o.getSnapshot().byId[Y.botId]).color,avatar:En(o.getSnapshot().byId[Y.botId]).image})}catch{await v(2e3)}}})(),()=>{d=!0}},"godbot: computer cursor"),typeof Ut?.idleSeconds=="function"&&e.effect(()=>{let v=setInterval(()=>{let E=o.getSnapshot();E.computer?.enabled===!0&&$c(Me.getSnapshot(),E.computer)&&Promise.resolve(Ut.idleSeconds()).then(O=>{Number.isFinite(O)&&Ee("computer-user-active",{idleSeconds:O}).catch(()=>{})}).catch(()=>{})},2e3);return()=>{clearInterval(v)}},"godbot: computer user active"),typeof Ut?.onComputerAction=="function"&&Ut.onComputerAction(({kind:d,botId:v})=>{d==="stop"?Q.computerStop(v):d==="stopall"?Q.computerStop(null,!0):d==="letgo"&&Q.computerAllowForeground(v)});let Ne=()=>({actions:Q,hooks:{roster:o,ui:l,activity:F,work:ae,memoryNews:Se,registry:An,turnClock:et,live:he,computer:Me,cards:Ze,heldCards:De,browserPages:Bu,browserTabs:Pu,browserHolds:Mu,surface:g,update:G,frame:f,sidebarPref:p,settingsShellHeld:b}}),Du=typeof e.uiConversation.userText?.register=="function";e.effect(()=>il(e,{roster:o,actions:Q}),"godbot: bot command actions"),e.effect(()=>{let d=jt(Jl,"settings-shell");return w=Kl(e,{face:Ne,actions:Q,ui:l,held:b}),()=>{w?.dispose(),w=null,d()}},"godbot: settings shell");let _u=d=>({...Ne(),updateQueue:async(v,E)=>await e.sessions.binding(d)?.session?.updateQueue(v,E)??{ok:!1},loadImage:v=>e.uiConversation.imageUrl(d,v)});e.effect(()=>_c({work:ae,roster:o,shownSession:()=>Object.values(e.sessions.list.getSnapshot().byId??{}).find(d=>(d?.retainedBy?.mainView??0)>0)?.id,openSession:d=>Q.openSession(d)}),"godbot: approval notifications");let So=d=>{let v=e.sessions.binding(d);if(v===void 0)throw new Error(`godbot: unknown session "${d}"`);let E=e.uiConversation.binding(v).target("chat");return{...Ne(),fileMentions:lc(e,d),keyedHooks:{turnSteps:O=>{let V=E.getSnapshot();if(V===void 0)throw new Error("godbot: Chat target is unavailable");return V.nodes.turnDataSource(Number(O),"assistant-step")},turnUsers:O=>E.getSnapshot().nodes.turnDataSource(Number(O),"user"),turnSteering:O=>E.getSnapshot().nodes.turnDataSource(Number(O),"steering"),turnTriggers:O=>E.getSnapshot().nodes.turnDataSource(Number(O),"turn-trigger"),turnTools:O=>E.getSnapshot().nodes.turnDataSource(Number(O),"tool-call"),turnContext:O=>{let V=E.getSnapshot();if(V===void 0)throw new Error("godbot: Chat target is unavailable");return V.nodes.turnDataSource(Number(O),"context")}}}};Q.turnFacts=d=>{try{let v=e.sessions.binding(d);if(v===void 0)return{turns:void 0,openTurn:void 0};let E=e.uiConversation.binding(v);return{turns:E.target("chat").getSnapshot()?.timeline?.turns,openTurn:E.openTurn.getSnapshot()}}catch{return{turns:void 0,openTurn:void 0}}},Q.watchTurns=(d,v)=>{try{let E=e.sessions.binding(d);if(E===void 0)return()=>{};let O=e.uiConversation.binding(E),V=O.target("chat").subscribe(v),Y=O.openTurn.subscribe(v);return()=>{V(),Y()}}catch{return()=>{}}},Q.steerQueued=async d=>{let v=e.sessions.binding(d)?.session;v!==void 0&&await Li(v)==="failed"&&Q.reportError(new Error(h("Couldn\u2019t steer the queued messages. Try again.")),"steer-queue")},Q.canOpenTerminal=()=>e.get("sidebarRight")!==void 0&&e.get("sidebarRightTabs")?.get("terminal")!==void 0,Q.newTerminal=()=>{Q.closePanel();try{e.get("sidebarRight")?.openTab("terminal")}catch(d){Q.reportError(d,"right-sidebar")}},Q.canOpenFiles=()=>e.get("sidebarRight")!==void 0&&e.get("sidebarRightTabs")?.get("files")!==void 0,Q.openFiles=()=>{Q.closePanel();try{e.get("sidebarRight")?.openTab("files")}catch(d){Q.reportError(d,"right-sidebar")}},e.effect(()=>{let d=e.get("sidebarRight");if(!d)return;let v=ro(document),E=Mc(X=>setTimeout(X,400)),O=()=>{try{d.isExpanded()&&d.toggleExpanded()}catch(X){Q.reportError(X,"right-sidebar")}},V=new MutationObserver(()=>{let X=ro(document),Ce=X&&!v;v=X;let Te=Ce?Pc(l.getSnapshot().details!==null,E.pending):null;Te==="close-drawer"?Q.closePanel():Te==="collapse-column"&&O()});V.observe(document.documentElement,{subtree:!0,attributes:!0,attributeFilter:Oc});let Y=d.mounted.subscribe(()=>E.moved()),te=l.getSnapshot().details!==null,de=l.subscribe(()=>{let X=l.getSnapshot().details!==null;X&&!te&&Bc(ro(document))==="collapse-column"&&O(),te=X});return()=>{V.disconnect(),Y(),de()}},"godbot: one right panel");let Ve=-100,pe=(d,v,E)=>e.slots.inject(d,()=>e.slots.register({name:d,...v,...v.priority===void 0?{}:{priority:fn(e.slots.entries(d),v)}},E)),ju=()=>e.slots.inject("conversation.session.header",()=>sc(e.slots,Ne,Ii,Ve)),zn=null,zu=()=>{let d=e.inject(["inputTriggers"],v=>{v.effect(()=>{let E=v.inputTriggers,O=te=>{let de=e.sessions.binding(te);return de===void 0?void 0:E.sessionOf(de.ctx)},V=te=>O(te)?.launcher.getSnapshot()===Yo,Y=[..._i({roster:o,sessions:e.sessions,launched:V,iconFor:Mi(o)}).map(te=>E.registerSource(te)),t.installSlash(E,o,Q,O),E.registerSource(ji({roster:o,actions:Q}))];return zn={controllerOf:O},()=>{zn=null;for(let te of Y)te()}},"godbot: @ menu")});return()=>d.dispose()};Q.canReferenceChat=()=>zn!==null,Q.referenceChat=(d,v)=>{let E=zn?.controllerOf(d);E===void 0||v===void 0||E.toggleSource(Yo,{trigger:"@",query:"",quoted:!1,position:"inline",span:v})};let $u=()=>{let d=l.getSnapshot().details,v=()=>{let O=l.getSnapshot(),V=f.getSnapshot(),Y=O.details!==null&&d===null;d=O.details;let te=Ln({viewport:V.viewport,sidebarWidth:V.sidebarWidth,pref:p.getSnapshot(),drawer:O.leftDrawer===!0,panel:O.details===null?null:{view:O.view,yielded:!1}});O.details===null?O.panelYield&&Q.setPanelYield(!1):!O.panelYield&&Y&&te.panel==="folded"?Q.setPanelYield(!0):O.panelYield&&te.panel==="shown"&&Q.setPanelYield(!1),O.leftDrawer===!0&&te.left!=="drawer"&&Q.setLeftDrawer(!1)},E=[l.subscribe(v),f.subscribe(v),p.subscribe(v)];return()=>{for(let O of E)O()}},No=0;Q.holdSettingsLook=()=>{if(No>0)return()=>{};let d=()=>{let te=o.getSnapshot();document.body.dataset.btEffects=jo(te.ready?te.prefs??{}:a)};d();let v=o.getSnapshot(),E=v.ready?v.prefs??{}:a,O=Vn(),V=O[E.theme]??O.deepseek,Y=[o.subscribe(d),...ma.map(([te,de])=>jt($o(te),`settings-${de}`)),jt($o(_o(V,Oo(E.accent)?E.accent:void 0)),"settings-theme")];return()=>{delete document.body.dataset.btEffects;for(let te of Y)te()}};let Uu=()=>[()=>(No+=1,()=>{No-=1}),...ma.map(([d,v])=>()=>jt(d,v)),()=>oi(f),()=>$u(),()=>xo(),()=>pe("sidebar.workspaces",{priority:Ve,inject:Ne},Ho),()=>pe("sidebar.brand.mark",{priority:Ve},ui),()=>pe("sidebar.brand.name",{priority:Ve},pi),()=>pe("sidebar.footer.action",{id:"bot-account",order:-200,inject:Ne},li),()=>pe("settings.trigger",{priority:Ve},ai),()=>pe("settings.launcher",{priority:Ve,inject:Ne},ri),()=>pe("shell.overlay",{id:"bot-computer",order:40,inject:Ne},br),()=>pe("shell.overlay",{id:"bot",order:50,inject:Ne},Tc),()=>pe("shell.overlay",{id:"bot-signin",order:55,inject:Ne},Tr),()=>pe("shell.overlay",{id:"bot-toast",order:60,inject:Ne},ei)],Fu=()=>[...Zc.map(([d,v])=>()=>jt(d,v)),us,()=>wo(),()=>zu(),ju,()=>pe("conversation.chat.text-interaction",{key:"quote",priority:Ve,locale:"messageQuotes",inject:Ne},Hc),()=>pe("conversation.chat.node",{key:"assistant-step",priority:Ve,locale:"chat",inject:So},Gr),()=>pe("conversation.chat.node",{key:"turn-trigger",priority:Ve,locale:"chat",inject:Ne},Vr),()=>pe("conversation.chat.node",{key:"tool-call",priority:Ve,locale:"chat",inject:So},Yr),()=>pe("conversation.chat.node",{key:"turn-process",priority:Ve,locale:"chat",inject:So},Hr),()=>pe("conversation.chat.node",{key:"turn-error",priority:Ve,locale:"chat",inject:Ne},$i),()=>pe("conversation.chat.turnTail",{id:"bot-turn-separators",order:1e3,inject:Ne},Jr),()=>pe("conversation.chat.turnTail",{id:"bot-btw",order:800,priority:Ve,inject:Ne},zr),()=>pe("conversation.chat.turnTail",{id:"bot-learning",order:850,priority:Ve,inject:Ne},al),()=>e.slots.inject("deliverables.file.actions",()=>e.slots.register({name:"deliverables.file.actions",id:"bot-file-save",locale:"chat"},ic)),()=>pe("conversation.chat.node",{key:"question-reply",priority:Ve,locale:"chat"},hr),()=>pe("conversation.chat.node",{key:"compaction",priority:Ve,locale:"chat"},sr),()=>pe("conversation.chat.node",{key:"context",priority:Ve,locale:"chat",inject:Ne},Kr),...$r(Du)?[()=>Ur(e.slots,()=>{let d=["user","steering"].map(v=>pe("conversation.chat.node",{key:v,priority:Ve,locale:"chat",inject:Ne},qr));return()=>{for(let v of d)v()}})]:[],...typeof e.uiConversation.userText?.register=="function"?[()=>Dc(e.uiConversation.userText,o),()=>pe("conversation.user.text.node",{key:io,inject:Ne},Fr)]:[],()=>pe("conversation.input.permission",{priority:Ve},un),()=>pe("conversation.input.plan",{priority:Ve},un),()=>pe("conversation.input.model",{priority:Ve},un),()=>pe("conversation.composer.dock",{id:"activity",order:0,priority:Ve},un),()=>pe("conversation.composer.dock",{id:"usage",order:1,priority:Ve},un),()=>pe("conversation.composer.dock",{id:"btw",order:2,priority:Ve,inject:Ne},jr),()=>pe("conversation.input.left",{id:"bot-paste",order:-110,inject:Ne},uc),()=>pe("conversation.input.left",{id:"bot-plus",order:-100,inject:Ne},Di),()=>pe("conversation.input.left",{id:"bot-goal",order:-95,inject:Ne},Ri),()=>pe("conversation.input.right",{id:"bot-voice",order:100,inject:Ne},Pi),()=>pe("conversation.composer",{priority:Ve,select:d=>d.pendingInteraction?.kind==="question"?d.pendingInteraction:null},ir),()=>pe("conversation.input.dock",{id:"bot-paste",order:-130,inject:Ne},dc),()=>pe("conversation.input.dock",{id:"bot-members",order:-120,inject:Ne},Hi),()=>pe("conversation.input.dock",{id:"bot-model",order:-110,inject:Ne},Cr),()=>pe("conversation.input.dock",{id:"bot-question",order:-100,inject:Ne},lr),()=>pe("conversation.input.dock",{id:"bot-view",order:-95,inject:Ne},fr),()=>pe("conversation.input.dock",{id:"bot-secret",order:-90,inject:Ne},yr),()=>pe("conversation.input.dock",{id:"bot-connector",order:-89,inject:Ne},Mr),()=>pe("conversation.input.dock",{id:"bot-mail",order:-88,inject:Ne},Dr),()=>pe("conversation.input.dock",{id:"bot-handoff",order:-85,inject:Ne},cr),()=>pe("conversation.input.dock",{id:"bot-computer-handoff",order:-84,inject:Ne},pr),()=>pe("conversation.input.dock",{id:"bot-computer-app",order:-83,inject:Ne},ur),()=>pe("conversation.input.dock",{id:"bot-learning",order:850,priority:Ve,inject:Ne},sl),()=>pe("conversation.input.dock",{id:"queue",order:20,priority:Ve,inject:_u},ll)];e.effect(()=>jt(er+di,"return"),"godbot: return styles"),e.effect(()=>jt(gr,"computer"),"godbot: computer styles"),pe("sidebar.footer.action",{id:"bot-return",order:-300,inject:Ne},ci),e.effect(()=>{let d,v=()=>{let V=e.sessions.list.getSnapshot(),Y=Object.values(V.byId??{}).find(yt=>(yt?.retainedBy?.mainView??0)>0)?.id,te=I(Y);if(U(te),te&&W(),Dt.observe(Y),Y===d)return;let de=d;d=Y,o.getSnapshot().exchangeTurns[Y]?.length&&K().catch(Wt("refresh conversation visibility"));let X=j!==null&&Y===j;if(Y!==void 0&&(j=null),X||Y===void 0||g.getSnapshot().mode!=="bot")return;let Ce=de!==void 0?C(de):void 0;if(Ce===void 0)return;let Te=o.getSnapshot();if(Te.byId[Y]!==void 0||Te.roomsById[Y]!==void 0||C(Y)!==void 0)return;let xe=V.byId[Y];if(xe?.origin==="subagent")return;let He=xe?.parentId??xe?.parentSessionId,vt=He!==void 0&&C(He)===Ce;if(xe?.blank!==!0&&!vt)return;y.set(Y,Ce),U(!0),Ee("agent-adopt",{agentId:Ce,sessionId:Y}).then(()=>K()).catch(yt=>{y.delete(Y),console.warn("[Godbot] agent-adopt",yt),v(),Q.reportError(yt,"agent-adopt")});let Ct=A(Y);V.byId[de]?.blank===!0&&Ct!==void 0&&A(de)!==Ct&&Ee("agent-archive",{agentId:Ce,sessionId:de}).then(()=>K()).catch(()=>{})},E=e.sessions.list.subscribe(v),O=o.subscribe(v);return v(),()=>{E(),O()}},"godbot: agent surface"),e.effect(()=>{let d=jl({shell:Uu,conversation:Fu},{onError:(te,de)=>Q.reportError(new Error(h("Bot mode could not be set up here: {error}",{error:de?.message??String(de)})),"surface")}),v=0,E=0,O=()=>{if(!ia(g.getSnapshot()).shell)return;let te=!1,de=!0;try{te=e.slots.entries("sidebar.workspaces").some(X=>X.component===Ho),de=e.slots.spec?.("sidebar.workspaces")!==void 0}catch{de=!1}if(!te){if(!de){E<20&&(E+=1,v=setTimeout(O,250));return}E>=3||(E+=1,console.warn("[Godbot] sidebar entry missing after shell mount; remounting"),d.remount("shell"),v=setTimeout(O,250))}},V=()=>{d.reconcile(ia(g.getSnapshot())),clearTimeout(v),E=0,v=setTimeout(O,250)};V(),g.getSnapshot().mode==="bot"&&ja();let Y=g.subscribe(V);return()=>{Y(),clearTimeout(v),d.dispose()}},"godbot: surface")}var bb=new Set(["usage","stats","cost","context","config"]);function fa(e){if(typeof e!="string")return;let t=e.trim().replace(/^\//u,"");return bb.has(t)?t:void 0}function lo(e,t){return(e==="claude"||e==="local-claude-code")&&!!fa(t)}var gb=new Map([["local-claude-code","claude"],["local-codex-cli","codex"],["local-antigravity","antigravity"],["local-opencode","opencode"]]);function nd(e,t,n,a){if(typeof e!="string")return;let o=/^\/([\w-]+)$/u.exec(e.trim())?.[1];if(!o)return;let s=/^godbot-slash:([^:]+):/u.exec(t?.rpcId??"")?.[1];if(s&&n&&s!==n)return;let r=gb.get(s??n??a);if(r&&lo(r,o))return{agent:r,command:o}}function mb(e){return(e?.model??e?.appliedModel)?.split("/")[0]}function od(e,t,n,a,o){if(!e||t.status!=="settled")return;let s=t.finalNode?.seq,r;for(let l of[n,a,o])for(let u of l)u.kind==="context"&&u.source?.kind!=="bot"&&u.source?.kind!=="schedule"||u.seq<s&&(!r||u.seq>r.seq)&&(r=u);if(r?.source?.kind!=="user"||r.content?.length!==1||r.content[0].type!=="text")return;let i=t.finalNode?.requestConfig?.provider??t.finalNode?.providerMetadata?.provider,c=nd(r.content[0].text,r.source,i,mb(e));return c&&{...c,seq:s,messageId:t.finalNode?.messageId}}function ad(e,t){if(!t)return e;let n,a,o;return e.map(s=>{if(s.kind==="user")a=s.turn,n=!s.images&&!s.via&&nd(s.text,void 0,"local-claude-code"),o=void 0;else if(s.kind==="bot"&&n&&Number.isInteger(a)&&s.turn===a){if(((n.command==="context"?/^## Context Usage\s/u.test(s.text)&&/\*\*Model:\*\*\s+claude-/u.test(s.text):/^You are currently using your subscription to power your Claude Code usage\b/iu.test(s.text))||n.command==="config"&&/^Usage: \/config key=value/mu.test(s.text))&&(o={...n,seq:s.seq,partId:s.sessionId}),o&&Number.isInteger(s.seq)&&s.seq===o.seq)return{...s,nativeReport:o}}else s.kind!=="bot"&&(n=void 0);return s})}function sd(e,t,n){if(!Number.isInteger(t)||!Array.isArray(e))return;let a=e.findLast(s=>s.type==="event"&&s.event.seq===t);if(a?.event.type!=="assistant/message")return;let o=a.event.data?.message;return n&&o?.id!==n||o?.source?.provider!=="local-claude-code"?null:o.source.replayState?.response?.godbotClaudeSessionUsage}var ct=Re(Oe(),1);var co=String.raw`\d+(?:\.\d+)?`,dd=String.raw`Current\s+(?:session|week|day|month|hour)(?:\s*\([^()\n]{1,100}\))?`,fb=new RegExp(String.raw`\b(?=${dd}\s*:?\s*${co}%\s+used\b)`,"giu"),rd=new RegExp(String.raw`^(${dd})\s*:?\s*(${co})%\s+used\b(.*)$`,"iu"),ha=/^what['’]s contributing to your usage\?/iu,ud=String.raw`Last\s+\d+\s*(?:hours?|days?|weeks?|months?|[hdwm])\b`,hb=new RegExp(String.raw`\b(?=${ud}\s*[·:])`,"giu"),vb=new RegExp(String.raw`^(${ud})(?:\s*[·:]\s*(.*))?$`,"iu"),yb=new RegExp(String.raw`(?:^|\s)(${co})%\s+(?=[\p{L}/])`,"gu"),pd=new RegExp(String.raw`^(.+?)\s+(${co})%$`,"u"),id=/^You are currently using (?:your subscription|an? API key|API credits)\b/iu,wb={skills:"Skills",subagents:"Subagents",plugins:"Plugins",sessions:"Sessions"};function ld(e,t,n,a=!1){let o=[...e.matchAll(yb)];if(a||o.splice(1),!o.length){n.push(e);return}let s=e.slice(0,o[0].index).trim();s&&n.push(s);for(let r=0;r<o.length;r++){let i=o[r],c=e.slice(i.index+i[0].length,o[r+1]?.index).trim(),[l,...u]=c.split(/\s+·\s+/u);t.recommendations.push({percent:Number(i[1]),label:l,detail:u.join(" \xB7 ")})}}function cd(e,t,n){for(let a of e.split(/(?<=%)\s*,\s*/u).map(o=>o.trim()).filter(Boolean)){let o=pd.exec(a);o?t.items.push({label:o[1],percent:Number(o[2])}):/^\+\d+\s+more\b/iu.test(a)?t.more=a:n.push(a)}}function bd(e){if(typeof e!="string"||!e.trim())return null;let n=e.trim().replace(/^<local-command-stdout>([\s\S]*)<\/local-command-stdout>$/u,"$1").replace(/\x1b\[[0-9;]*m/gu,"").trim().replace(fb,`
`).replace(hb,`
`).replace(/\b(?=What['’]s contributing to your usage\?|Approximate\s*·|Top (?:skills|subagents|plugins|sessions):)/giu,`
`).split(/\r?\n/u).map(r=>r.trim()).filter(Boolean);if(!n.length||!(id.test(n[0])||rd.test(n[0])||ha.test(n[0])))return null;let a={raw:e,headline:"",quota:[],notes:[],periods:[],unparsed:[]},o,s;for(let r of n){let i=rd.exec(r),c=vb.exec(r),l=/^Top (skills|subagents|plugins|sessions):\s*(.*)$/iu.exec(r);if(i&&!o){let u=i[3].replace(/^\s*[·,;—-]?\s*/u,""),p=/^resets\b/iu.test(u)?u.replace(/^resets/iu,"Resets"):"";a.quota.push({label:i[1],percent:Number(i[2]),reset:p}),u&&!p&&a.unparsed.push(u)}else if(id.test(r)&&!o&&!a.headline)a.headline=r;else if(ha.test(r)){let u=r.replace(ha,"").trim();u&&a.notes.push(u)}else if(/^Approximate\b/iu.test(r)&&!o)a.notes.push(r);else if(c){let u=c[2]??"",p=u.search(/(?:^|\s)\d+(?:\.\d+)?%\s+(?=[\p{L}/])/u);o={label:c[1],totals:(p<0?u:u.slice(0,p)).trim(),recommendations:[],tables:[]},a.periods.push(o),s=void 0,p>=0&&ld(u.slice(p).trim(),o,a.unparsed,!0)}else l&&o?(s={label:wb[l[1].toLowerCase()],items:[]},o.tables.push(s),cd(l[2],s,a.unparsed)):o&&/^Top [^:]+:/iu.test(r)?(s=void 0,a.unparsed.push(r)):o&&s&&(pd.test(r)||/^\+\d+ more$/iu.test(r))?cd(r,s,a.unparsed):o&&/^\d+(?:\.\d+)?%\s/u.test(r)?ld(r,o,a.unparsed):!o&&/^resets\b/iu.test(r)&&a.quota.length&&!a.quota.at(-1).reset?a.quota.at(-1).reset=r:a.unparsed.push(r)}return a.quota.length||a.periods.length?a:null}var ce=Re(Oe(),1);var gd=`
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
`;var ve=Re(Oe(),1),tn=new Intl.NumberFormat(void 0,{maximumFractionDigits:0}),xb=new Intl.NumberFormat("en-US",{notation:"compact",maximumFractionDigits:1}),fd=new Intl.NumberFormat("en-US",{style:"currency",currency:"USD",maximumFractionDigits:6}),kb=[["messages","Messages"],["sessions","Sessions"],["toolCalls","Tool calls"]],uo=[["inputTokens","Input"],["outputTokens","Output"],["cacheReadTokens","Cache read"],["cacheCreationTokens","Cache write"]],md={missing:"\u8FD9\u53F0\u673A\u5668\u4E0A\u8FD8\u6CA1\u6709 Claude Code \u7684 Stats \u7F13\u5B58\u3002",unsupported:"\u5F53\u524D\u7248\u672C\u7684 Claude Code \u7EDF\u8BA1\u7F13\u5B58\u683C\u5F0F\u6682\u4E0D\u652F\u6301\u3002",empty:"Claude Code \u7684\u7EDF\u8BA1\u7F13\u5B58\u4E2D\u8FD8\u6CA1\u6709\u6D3B\u52A8\u8BB0\u5F55\u3002",unreadable:"\u6682\u65F6\u65E0\u6CD5\u8BFB\u53D6\u8FD9\u53F0\u673A\u5668\u4E0A\u7684 Claude Code \u7EDF\u8BA1\u3002"};function va({title:e,rows:t,rowKey:n,rowLabel:a,columns:o}){let s=o.filter(([r])=>t.some(i=>Number.isFinite(i[r])));return!t.length||!s.length?null:(0,ve.createElement)("section",{className:"gb-stats-table-section"},(0,ve.createElement)("h4",null,e),(0,ve.createElement)("div",{className:"gb-stats-table-scroll",role:"region","aria-label":e,tabIndex:0},(0,ve.createElement)("table",{className:"gb-stats-table","aria-label":e,"data-stats-models":n==="name"||void 0},(0,ve.createElement)("thead",null,(0,ve.createElement)("tr",null,(0,ve.createElement)("th",{scope:"col"},a),s.map(([r,i])=>(0,ve.createElement)("th",{key:r,scope:"col"},i)))),(0,ve.createElement)("tbody",null,t.map(r=>(0,ve.createElement)("tr",{key:r[n]},(0,ve.createElement)("th",{scope:"row"},r[n]),s.map(([i,c])=>(0,ve.createElement)("td",{key:i,"data-label":c},Number.isFinite(r[i])?(i==="costUsd"?fd:tn).format(r[i]):"\u2014"))))))))}function ya(e){let t=Math.floor(e/6e4);if(e<1e3)return e+" ms";if(t<1)return e/1e3+" s";let n=Math.floor(e/1e3)%60;return t<60?t+"m "+n+"s":Math.floor(t/60)+"h "+t%60+"m"}function hd({metrics:e}){let t=e.filter(([,n])=>n!=null);return t.length?(0,ve.createElement)("dl",{className:"gb-stats-metrics"},t.map(([n,a])=>(0,ve.createElement)("div",{key:n},(0,ve.createElement)("dt",null,n),(0,ve.createElement)("dd",null,a)))):null}function vd({session:e}){let t=[["API time",Number.isFinite(e.apiDurationMs)?ya(e.apiDurationMs):null],["Session time",Number.isFinite(e.durationMs)?ya(e.durationMs):null],["Lines added",Number.isFinite(e.linesAdded)?"+"+tn.format(e.linesAdded):null],["Lines removed",Number.isFinite(e.linesRemoved)?"\u2212"+tn.format(e.linesRemoved):null],["API-equivalent cost",Number.isFinite(e.totalCostUsd)?fd.format(e.totalCostUsd):null]];return(0,ve.createElement)("details",{className:"gb-usage-session"},(0,ve.createElement)("summary",null,"Session"),(0,ve.createElement)(hd,{metrics:t}),(0,ve.createElement)(va,{title:"Model usage \xB7 this session",rows:e.models??[],rowKey:"name",rowLabel:"Model",columns:[...uo,["costUsd","USD"]]}))}function Sb({data:e}){let[t,n]=(0,ve.useState)(7),a=Date.parse(e.asOf+"T00:00:00Z")-(t-1)*864e5,o=new Date(a).toISOString().slice(0,10),s=e.daily.filter(l=>l.date<=e.asOf&&(t===0||l.date>=o)).sort((l,u)=>u.date.localeCompare(l.date)),i=e.models.length>0&&e.models.every(l=>uo.every(([u])=>Number.isFinite(l[u])))?e.models.reduce((l,u)=>uo.reduce((p,[f])=>p+u[f],l),0):null,c=[["Total tokens \xB7 incl. cache",Number.isSafeInteger(i)?(0,ve.createElement)("abbr",{title:tn.format(i)},xb.format(i)):null],["Total sessions",Number.isFinite(e.totals.sessions)?tn.format(e.totals.sessions):null],["Total messages",Number.isFinite(e.totals.messages)?tn.format(e.totals.messages):null],["First session",e.firstSessionDate],["Longest session",[Number.isFinite(e.longest?.durationMs)?ya(e.longest.durationMs):"",Number.isFinite(e.longest?.messages)?tn.format(e.longest.messages)+" messages":""].filter(Boolean).join(" \xB7 ")||null]];return(0,ve.createElement)("div",{className:"gb-stats-content"},(0,ve.createElement)("p",{className:"gb-usage-note"},"\u672C\u673A Claude Code \u7F13\u5B58 \xB7 \u7EDF\u8BA1\u622A\u81F3 ",(0,ve.createElement)("time",{dateTime:e.asOf},e.asOf)),(0,ve.createElement)(hd,{metrics:c}),e.daily.length>0&&(0,ve.createElement)("div",{className:"gb-stats-activity"},(0,ve.createElement)("div",{role:"group","aria-label":"Daily activity period",className:"gb-usage-periods"},[[7,"Last 7d"],[30,"Last 30d"],[0,"All time"]].map(([l,u])=>(0,ve.createElement)("button",{type:"button",key:l,"aria-pressed":l===t,onClick:()=>n(l)},u))),s.length?(0,ve.createElement)(va,{title:"Daily activity",rows:s,rowKey:"date",rowLabel:"Date",columns:kb}):(0,ve.createElement)("p",{className:"gb-usage-note"},"\u6240\u9009\u65F6\u6BB5\u6CA1\u6709\u8BB0\u5F55\u3002")),(0,ve.createElement)(va,{title:"Model tokens \xB7 all time",rows:e.models,rowKey:"name",rowLabel:"Model",columns:uo}))}function yd({loadStats:e}){let t=(0,ve.useRef)(e);t.current=e;let[n,a]=(0,ve.useState)(null),[o,s]=(0,ve.useState)(0);return(0,ve.useEffect)(()=>{let r=!0;return a(null),Promise.resolve().then(()=>t.current()).then(i=>{r&&a(i??{available:!1,reason:"unreadable"})},()=>{r&&a({available:!1,reason:"unreadable"})}),()=>{r=!1}},[o]),n?n.available?(0,ve.createElement)(Sb,{data:n}):(0,ve.createElement)("div",{className:"gb-stats-error",role:"status"},(0,ve.createElement)("p",{className:"gb-usage-note"},md[n.reason]??md.unreadable),(0,ve.createElement)("button",{type:"button",onClick:()=>s(r=>r+1)},"\u91CD\u65B0\u8BFB\u53D6")):(0,ve.createElement)("p",{className:"gb-usage-note",role:"status"},"\u6B63\u5728\u8BFB\u53D6\u672C\u673A\u6D3B\u52A8\u7EDF\u8BA1\u2026")}function Nb({label:e,percent:t,reset:n}){return(0,ce.createElement)("div",{className:"gb-usage-quota"},(0,ce.createElement)("div",{className:"gb-usage-limit"},(0,ce.createElement)("strong",null,e),(0,ce.createElement)("span",{className:"gb-usage-value"},`${t}% used`)),(0,ce.createElement)("meter",{min:0,max:100,value:t,"aria-label":e,"aria-valuetext":`${t}% used`,style:{"--cu-used":Math.max(0,Math.min(100,t))+"%"}}),n&&(0,ce.createElement)("div",{className:"gb-usage-reset"},n))}function Cb({label:e,items:t,more:n}){return(0,ce.createElement)("table",{className:"gb-usage-table","aria-label":e},(0,ce.createElement)("thead",null,(0,ce.createElement)("tr",null,(0,ce.createElement)("th",{scope:"col"},e),(0,ce.createElement)("th",{scope:"col"},"% of usage"))),(0,ce.createElement)("tbody",null,...t.map((a,o)=>(0,ce.createElement)("tr",{key:o},(0,ce.createElement)("td",null,a.label),(0,ce.createElement)("td",null,`${a.percent}%`))),n&&(0,ce.createElement)("tr",null,(0,ce.createElement)("td",{colSpan:2,className:"gb-usage-more"},n))))}function wd({id:e,title:t,labels:n,active:a,onSelect:o,className:s}){function r(i,c){let l;if(i.key==="ArrowLeft")l=(c-1+n.length)%n.length;else if(i.key==="ArrowRight")l=(c+1)%n.length;else if(i.key==="Home")l=0;else if(i.key==="End")l=n.length-1;else return;i.preventDefault(),i.stopPropagation(),o(l),i.currentTarget.parentElement.querySelectorAll('[role="tab"]')[l].focus()}return(0,ce.createElement)("div",{className:s,role:"tablist","aria-label":t},n.map((i,c)=>(0,ce.createElement)("button",{type:"button",role:"tab",key:i,id:e+"-tab-"+c,"aria-selected":c===a,"aria-controls":e+"-panel-"+c,tabIndex:c===a?0:-1,onClick:()=>o(c),onKeyDown:l=>r(l,c)},i)))}function Tb({periods:e,notes:t}){let n=(0,ce.useId)(),[a,o]=(0,ce.useState)(0),s=Math.min(a,e.length-1),r=e[s];return(0,ce.createElement)("section",{className:"gb-usage-breakdown","aria-labelledby":n+"-heading"},(0,ce.createElement)("h4",{id:n+"-heading"},"What's contributing to your usage?"),t.map((i,c)=>(0,ce.createElement)("p",{className:"gb-usage-note",key:c},i)),(0,ce.createElement)(wd,{id:n,title:"Usage period",labels:e.map(i=>i.label),active:s,onSelect:o,className:"gb-usage-periods"}),e.map((i,c)=>(0,ce.createElement)("div",{role:"tabpanel",key:i.label,id:n+"-panel-"+c,"aria-labelledby":n+"-tab-"+c,className:"gb-usage-period",hidden:c!==s,tabIndex:0},c===s&&[r.totals&&(0,ce.createElement)("p",{className:"gb-usage-totals",key:"totals"},r.totals),r.recommendations.length>0&&(0,ce.createElement)("ul",{className:"gb-usage-advice",key:"advice"},r.recommendations.map((l,u)=>(0,ce.createElement)("li",{key:u},(0,ce.createElement)("span",{className:"gb-usage-share"},`${l.percent}%`),(0,ce.createElement)("span",null,l.label,l.detail&&(0,ce.createElement)("span",{className:"gb-usage-detail"}," \xB7 ",l.detail))))),...r.tables.map((l,u)=>(0,ce.createElement)(Cb,{key:"table-"+u,...l}))])))}function Eb({usage:e,sessionUsage:t}){return(0,ce.createElement)("div",null,e.headline&&(0,ce.createElement)("p",{className:"gb-usage-note"},e.headline),e.quota.length>0&&(0,ce.createElement)("div",{className:"gb-usage-quotas"},e.quota.map((n,a)=>(0,ce.createElement)(Nb,{...n,key:a}))),e.periods.length>0?(0,ce.createElement)(Tb,{periods:e.periods,notes:e.notes}):e.notes.map((n,a)=>(0,ce.createElement)("p",{className:"gb-usage-note",key:a},n)),t&&(0,ce.createElement)(vd,{session:t}),(0,ce.createElement)("details",{className:"gb-usage-source"},(0,ce.createElement)("summary",null,"\u67E5\u770B CLI \u539F\u6587"),(0,ce.createElement)("pre",null,e.raw)))}function xd({usage:e,loadStats:t,initialTab:n="usage",sessionUsage:a,rawOutput:o,elementRef:s}){let r=(0,ce.useId)(),[i,c]=(0,ce.useState)(n),l=[...e||o?["Usage"]:[],...t?["Stats"]:[]],u=Math.max(0,l.findIndex(p=>p.toLowerCase()===i));return l.length?(0,ce.createElement)("section",{ref:s,className:"gb-claude-usage","aria-label":"Claude Code "+l[u],"data-native-command":n==="stats"?"claude-stats":"claude-usage"},(0,ce.createElement)("style",null,gd),l.length>1?(0,ce.createElement)(wd,{id:r,title:"Claude Code reports",labels:l,active:u,onSelect:p=>c(l[p].toLowerCase()),className:"gb-usage-nav"}):(0,ce.createElement)("header",{className:"gb-usage-heading"},(0,ce.createElement)("h3",null,l[0])),l.map((p,f)=>(0,ce.createElement)("div",{hidden:f!==u,key:p,...l.length>1?{role:"tabpanel",id:r+"-panel-"+f,"aria-labelledby":r+"-tab-"+f}:{}},u===f&&(p==="Stats"?(0,ce.createElement)(yd,{loadStats:t}):e?(0,ce.createElement)(Eb,{usage:e,sessionUsage:a}):(0,ce.createElement)("pre",{className:"gb-usage-verbatim"},o))))):null}var Ib={code:{copyLabel:"\u590D\u5236",copiedLabel:"\u5DF2\u590D\u5236"},footnotes:"\u811A\u6CE8"},Ab=`
.gb-cli-report{box-sizing:border-box;width:100%;min-width:0;padding:14px 16px;border:.5px solid var(--bt-line-2,#85859055);border-radius:12px;background:var(--bt-tag-bg,transparent);color:inherit;overflow-wrap:anywhere}
.gb-cli-report header{font:600 13px/1.5 ui-monospace,monospace;margin-bottom:8px}
.gb-cli-report pre{white-space:pre-wrap;font:13px/1.55 ui-monospace,monospace;overflow-wrap:anywhere;max-width:100%;margin:0}
.gb-cli-report [data-markdown-variant]{max-width:100%;overflow:auto}
.gb-cli-report table{font-variant-numeric:tabular-nums}
.gb-cli-report details{font-size:12px;margin-top:12px}
.gb-cli-report summary{cursor:pointer}
`;function Rb(e,t,n,a,o){let s=(0,ct.useRef)(t);s.current=t;let[r,i]=(0,ct.useState)(null),c=a&&e===void 0&&!!t&&!!n;return(0,ct.useEffect)(()=>{if(!c)return;let l=!0,u=()=>s.current().then(f=>{l&&i({key:n,value:f})}).catch(()=>{}),p;return o.current&&globalThis.IntersectionObserver?(p=new IntersectionObserver(f=>{!l||!f.some(g=>g.isIntersecting)||(p.disconnect(),u())}),p.observe(o.current)):u(),()=>{l=!1,p?.disconnect()}},[n,c,o]),e===void 0&&r&&r.key===n?r.value:e}function kd({agent:e,command:t,text:n,loadStats:a,sessionUsage:o,loadSession:s,receiptKey:r}){let i=(0,ct.useRef)(null),c=fa(t),l=(0,ct.useMemo)(()=>["usage","stats","cost"].includes(c)&&bd(n),[c,n]),u=Rb(o,s,r,!!l,i);if(!lo(e,t))return null;if(l||c==="stats"&&a)return(0,ct.createElement)(xd,{usage:l,loadStats:a,sessionUsage:u,rawOutput:n,elementRef:i,initialTab:c==="stats"?"stats":"usage"});let p=c==="context"&&/^#{1,3}\s/mu.test(n);return(0,ct.createElement)("section",{className:"gb-cli-report","data-native-command":"claude-"+c,"aria-label":"Claude Code /"+c},(0,ct.createElement)("style",null,Ab),(0,ct.createElement)("header",null,"Claude Code /"+c),p?(0,ct.createElement)(Ja,{text:n,labels:Ib,variant:"compact"}):(0,ct.createElement)("pre",null,n),p&&(0,ct.createElement)("details",null,(0,ct.createElement)("summary",null,"\u67E5\u770B\u539F\u59CB\u8F93\u51FA"),(0,ct.createElement)("pre",null,n)))}var nt=Re(Oe(),1);function Sd({initial:e,submit:t,close:n}){let[a,o]=(0,nt.useState)(e?.name??""),[s,r]=(0,nt.useState)(e?.command??""),[i,c]=(0,nt.useState)((e?.args??[]).join(" ")),[l,u]=(0,nt.useState)(""),p=()=>{let f={name:a,command:s,args:i.split(/\s+/).filter(Boolean)};t(f).then(()=>n()).catch(g=>u(g?.message??String(g)))};return(0,nt.createElement)("div",{className:"bt-set-form"},(0,nt.createElement)("label",{className:"bt-set-field"},(0,nt.createElement)("span",null,h("Name")),(0,nt.createElement)("input",{className:"bt-input",value:a,autoFocus:!0,onChange:f=>o(f.target.value)})),(0,nt.createElement)("div",{className:"bt-set-form-row"},(0,nt.createElement)("label",{className:"bt-set-field"},(0,nt.createElement)("span",null,h("Command")),(0,nt.createElement)("input",{className:"bt-input bt-la-code-input",value:s,placeholder:"my-agent",spellCheck:!1,onChange:f=>r(f.target.value)})),(0,nt.createElement)("label",{className:"bt-set-field"},(0,nt.createElement)("span",null,h("Arguments")),(0,nt.createElement)("input",{className:"bt-input bt-la-code-input",value:i,placeholder:"acp",spellCheck:!1,onChange:f=>c(f.target.value)}))),l?(0,nt.createElement)("div",{className:"bt-error",role:"alert"},l):null,(0,nt.createElement)("div",{className:"bt-set-actions bt-set-form-foot"},(0,nt.createElement)("button",{type:"button",className:"bt-soft bt-soft-sm",onClick:n},h("Cancel")),(0,nt.createElement)("button",{type:"button",className:"bt-send bt-soft-sm",onClick:p},h("Save"))))}var Ie=Re(Oe(),1);var Lb=["antigravity","claude","codex","opencode"],hn="godbot:sandbox-settings-changed";function Ob(e){let[t,n]=(0,Ie.useState)(null),[a,o]=(0,Ie.useState)("");return(0,Ie.useEffect)(()=>{let s=0;async function r(){let i=++s;try{let c=await e.dispatch({action:"provider-accounts"});i===s&&(n(c),o(""))}catch(c){i===s&&o(c.message)}}return r(),window.addEventListener(hn,r),()=>{s++,window.removeEventListener(hn,r)}},[e]),{catalog:t,error:a}}function wa(e,t){return e?.providers.find(n=>n.kind===t)}function Bb(e,t,n){return wa(e,t)?.accounts.find(a=>a.id===n&&a.available)?.workspaces??[]}function Pb({catalog:e,kind:t,accountId:n,onAccount:a,cwd:o,onCwd:s,disabled:r,requireChoice:i=!1}){if(!e?.enabled&&!n)return null;let c=wa(e,t);if(!c&&!n)return null;let l=c?.accounts.filter(g=>!g.removed&&g.available||g.id===n)??[],u=l.find(g=>g.id===n),p=u?.workspaces??[];function f(g){let b=g.target.value;a(b);let w=l.find(m=>m.id===b)?.workspaces??[];b&&!w.some(m=>m.hostPath===o)&&s(w[0]?.hostPath??"")}return(0,Ie.createElement)("div",{className:"gb-sandbox-fields"},(0,Ie.createElement)("label",{className:"gb-field"},(0,Ie.createElement)("span",null,"\u8FD0\u884C\u8D26\u53F7"),(0,Ie.createElement)("select",{name:"accountProfileId",value:i?"__choose__":n,onChange:f,disabled:r},i&&(0,Ie.createElement)("option",{value:"__choose__",disabled:!0},"\u8BF7\u9009\u62E9\u8FD0\u884C\u8D26\u53F7"),!l.some(g=>g.id===null)&&(0,Ie.createElement)("option",{value:""},"\u672C\u673A\u9ED8\u8BA4"),n&&!u&&(0,Ie.createElement)("option",{value:n},n+"\uFF08\u5F53\u524D\u4E0D\u53EF\u7528\uFF09"),l.map(g=>(0,Ie.createElement)("option",{key:g.id??"local",value:g.id??"",disabled:!g.available},(g.name||(g.local?"\u672C\u673A\u9ED8\u8BA4":g.slotName))+(g.removed?"\uFF08\u5DF2\u79FB\u51FA\uFF09":g.id===c.defaultAccountId?"\uFF08\u9996\u9009\uFF09":""))))),n&&(0,Ie.createElement)("label",{className:"gb-field"},(0,Ie.createElement)("span",null,"\u5BBF\u4E3B\u5171\u4EAB\u76EE\u5F55"),(0,Ie.createElement)("select",{name:"sandboxCwd",value:o,onChange:g=>s(g.target.value),disabled:r||!u?.available},!p.some(g=>g.hostPath===o)&&(0,Ie.createElement)("option",{value:o},o||"\u8BF7\u9009\u62E9\u76EE\u5F55"),p.map(g=>(0,Ie.createElement)("option",{key:g.hostPath,value:g.hostPath},g.hostPath+(g.readOnly?"\uFF08\u53EA\u8BFB\uFF09":"\uFF08\u8BFB\u5199\uFF09"))))),n&&!e?.enabled&&(0,Ie.createElement)("p",{role:"status"},"\u8BF7\u5728\u8BBE\u7F6E \u2192 \u6C99\u7BB1\u542F\u7528\u591A\u8D26\u53F7\u540E\u4F7F\u7528\u6B64\u8D26\u53F7\u3002"))}function Nd({client:e,subject:t,kind:n,fullTeam:a=!1,disabled:o,onSave:s}){let{catalog:r,error:i}=Ob(e),c=t.accountProfileId||"",l=(a?t.workDir:t.cwd)||"",[u,p]=(0,Ie.useState)(c),[f,g]=(0,Ie.useState)(l),[b,w]=(0,Ie.useState)(n??""),[m,y]=(0,Ie.useState)(!1),[x,S]=(0,Ie.useState)(!1),[I,C]=(0,Ie.useState)("");if((0,Ie.useEffect)(()=>{p(c),g(l),w(n??""),S(!1),C("")},[t.id,c,l,n]),!r?.enabled&&!c)return i?(0,Ie.createElement)("p",{role:"alert",className:"gb-error"},i):null;let B=u!==c||!!(u&&f!==l)||!!(b&&b!==n);function A(U){let W=U.target.value,J=wa(r,W),ne=W===n?c:J?.defaultAccountId??"";S(W!==n&&J?.defaultAvailable===!1),w(W),p(ne),g(W===n?l:Bb(r,W,ne)[0]?.hostPath||"")}async function j(){y(!0),C("");try{await s({accountProfileId:u||null,...u&&f?{cwd:f}:{},...a&&b?{kind:b}:{}})}catch(U){C(U.message)}finally{y(!1)}}return(0,Ie.createElement)("section",{className:"gb-sandbox-binding","aria-label":"\u8FD0\u884C\u73AF\u5883"},(0,Ie.createElement)("h3",null,"\u8FD0\u884C\u73AF\u5883"),a&&(0,Ie.createElement)("label",{className:"gb-field"},(0,Ie.createElement)("span",null,"\u63D0\u4F9B\u5546"),(0,Ie.createElement)("select",{value:b,onChange:A,disabled:o||m},!n&&(0,Ie.createElement)("option",{value:""},"\u9009\u62E9\u63D0\u4F9B\u5546"),Lb.map(U=>(0,Ie.createElement)("option",{key:U,value:U},fs[U]||U)))),(0,Ie.createElement)(Pb,{catalog:r,kind:b,accountId:u,requireChoice:x,onAccount:U=>{p(U),S(!1)},cwd:f,onCwd:g,disabled:o||m}),(i||I)&&(0,Ie.createElement)("p",{role:"alert",className:"gb-error"},i||I),B&&(0,Ie.createElement)("button",{type:"button",className:"bt-soft gb-setting-save",onClick:j,disabled:o||m||x||!!u&&(!r?.enabled||!f)},m?"\u6B63\u5728\u5207\u6362\u2026":t.nativeId||a?"\u5207\u6362\u8FD0\u884C\u73AF\u5883\u5E76\u5F00\u59CB\u65B0\u4F1A\u8BDD":"\u5E94\u7528\u8FD0\u884C\u73AF\u5883"))}var q=Re(Oe(),1);var Mb={runtime:"Preparing Lima\u2026",vm:"Starting Ubuntu\u2026",keyring:"Preparing the Antigravity keyring\u2026",cli:"Installing the provider CLI\u2026",checking:"Verifying the sandbox and shared folder\u2026",registering:"Saving the sandbox account\u2026"},po={pending:"Provisioning sandbox",starting:"Starting sandbox",running:"Sandbox running",stopping:"Stopping sandbox",stopped:"Sandbox stopped",deleting:"Deleting sandbox",failed:"Sandbox operation failed",missing:"Sandbox VM missing",unknown:"Sandbox state unavailable",external:"Externally managed"},Db={start:"Start sandbox",stop:"Stop sandbox",retry:"Retry creation",delete:"Delete sandbox"},Td=new Set(["pending","starting","stopping","deleting"]),bo={unsupported:"Automatic sandbox creation is available on macOS 14 or later and on x86-64 or ARM64 Linux hosts.","linux-root":"Run the Godbot host as a regular Linux user to create sandboxes.","linux-tools":"Install QEMU, its EFI firmware, OpenSSH, curl, and tar on the Linux host.","linux-kvm":"Give the Linux user running Godbot access to /dev/kvm, then restart the host.","mac-vz":"This Mac host must support hardware virtualization to use Lima.","lima-home":"The host could not resolve the home folder used for sandbox instances.","lima-missing":"No trusted Lima runtime was found for sandbox inspection.","lima-lifecycle-unavailable":"Eligible registered Lima sandboxes can be stopped. Compatible stopped instances can also start on Apple Silicon. Automatic creation is unavailable.","lima-registration":"Godbot could not verify this sandbox registration against its management directory.","lima-backend":"The sandbox virtualization backend or registered filesystem does not match this host.","lima-status":"Godbot could not read the current sandbox state from Lima."};function _b(e){let[t,n]=(0,q.useState)(null),[a,o]=(0,q.useState)(""),[s,r]=(0,q.useState)(""),[i,c]=(0,q.useState)(!1),[l,u]=(0,q.useState)(0),p=(0,q.useRef)(!1);(0,q.useEffect)(()=>{if(i)return;let b=!0,w=!1,m,y=async()=>{if(clearTimeout(m),!b||w||p.current||document.hidden)return;w=!0;let x=5e3;try{let S=await e.dispatch({action:"sandbox-setup"});if(!b||p.current)return;n(S),o(""),S.sandboxes.some(I=>Td.has(I.status.state))&&(x=1200)}catch(S){b&&!p.current&&o(S.message)}finally{w=!1,b&&!document.hidden&&(m=setTimeout(y,x))}};return document.addEventListener("visibilitychange",y),y(),()=>{b=!1,clearTimeout(m),document.removeEventListener("visibilitychange",y)}},[e,l,i]);let f=t?.accounts.map(b=>b.id).join(",");(0,q.useEffect)(()=>{f!==void 0&&window.dispatchEvent(new Event(hn))},[f]);async function g(b,w){if(!p.current){p.current=!0,c(!0),r("");try{let m=await e.dispatch({action:b,...w});return b==="sandbox-settings-set"&&n(y=>({...y,...m})),m}catch(m){r(m.message)}finally{p.current=!1,c(!1),u(m=>m+1)}}}return{view:t,saving:i,problem:s||a,change:g,refresh:()=>u(b=>b+1),clearError:()=>r("")}}var $t=(e,t,n={})=>(0,q.createElement)("button",{type:"button",className:"bt-soft bt-soft-sm",onClick:t,...n},h(e)),Cd=e=>(0,q.createElement)("button",{type:"button",className:"gb-pr-back",onClick:e},(0,q.createElement)(ns),h("Back to sandboxes")),jb=e=>h(po[e.state]??po.unknown),Ed=e=>(0,q.createElement)("span",{className:"gb-sandbox-status","data-state":e.state},jb(e)),xa=(e,t)=>e.kinds.map(n=>t[n]?.name??n).join(" \xB7 ");function zb({rows:e,byKind:t,inspect:n}){let[a,o]=(0,q.useState)(""),[s,r]=(0,q.useState)(""),i=a.trim().toLowerCase(),c=e.filter(l=>(!s||l.status.state===s)&&(!i||[l.name,l.id,xa(l,t),...l.workspaces.map(u=>u.hostPath)].some(u=>u.toLowerCase().includes(i))));return(0,q.createElement)("section",{className:"gb-pr-section","aria-label":h("Sandbox instances")},e.length?(0,q.createElement)("div",{className:"gb-pr-toolbar"},(0,q.createElement)("input",{type:"search",className:"bt-input",placeholder:h("Search sandboxes"),"aria-label":h("Search sandboxes"),value:a,onChange:l=>o(l.target.value)}),(0,q.createElement)("select",{className:"bt-input",value:s,"aria-label":h("Filter by state"),onChange:l=>r(l.target.value)},(0,q.createElement)("option",{value:""},h("All sandbox states")),Object.entries(po).map(([l,u])=>(0,q.createElement)("option",{key:l,value:l},h(u))))):null,c.length?(0,q.createElement)("ul",{className:"bt-set-card gb-pr-list"},c.map(l=>(0,q.createElement)("li",{key:l.id,"data-sandbox-id":l.id},(0,q.createElement)("button",{type:"button",className:"gb-pr-row gb-sandbox-row",onClick:()=>n(l.id)},(0,q.createElement)("span",{className:"gb-pr-copy"},(0,q.createElement)("strong",null,l.name),(0,q.createElement)("small",null,xa(l,t)),l.workspaces[0]?(0,q.createElement)("small",{className:"gb-pr-subtitle",title:l.workspaces[0].hostPath},l.workspaces[0].hostPath):null),Ed(l.status))))):(0,q.createElement)("p",{className:"bt-set-card gb-pr-box gb-pr-muted"},h(e.length?"No matching sandboxes.":"No sandboxes registered yet.")))}function $b({initialKind:e,byKind:t,actions:n,run:a,locked:o,create:s}){let[r,i]=(0,q.useState)(e||""),[c,l]=(0,q.useState)(""),[u,p]=(0,q.useState)(""),f=(0,q.useRef)();return(0,q.createElement)("form",{className:"bt-set-card gb-pr-box gb-sandbox-create",onSubmit:b=>{b.preventDefault();let w=JSON.stringify([r,c,u]);f.current?.key!==w&&(f.current={key:w,id:crypto.randomUUID()}),s({kind:r,folder:c,name:u,requestId:f.current.id})}},(0,q.createElement)("h3",null,h("Create a sandbox")),(0,q.createElement)("label",{className:"gb-pr-copy"},h("Sandbox name"),(0,q.createElement)("input",{className:"bt-input",value:u,maxLength:100,placeholder:h("Optional sandbox name"),disabled:o,onChange:b=>p(b.target.value)})),(0,q.createElement)("label",{className:"gb-pr-copy"},h("Provider"),(0,q.createElement)("select",{className:"bt-input",name:"sandboxProvider",value:r,disabled:o,onChange:b=>i(b.target.value)},(0,q.createElement)("option",{value:"",disabled:!0},h("Choose a sandbox provider")),Object.entries(t).map(([b,w])=>(0,q.createElement)("option",{key:b,value:b},w.name)))),(0,q.createElement)("div",{className:"gb-pr-copy"},h("Shared project folder"),(0,q.createElement)(gi,{value:c,actions:n,run:a,onPick:l,wide:!0,disabled:o,fallbackLabel:h("New sandbox workspace")}),c?(0,q.createElement)("small",null,h("The sandbox can read and write the selected folder.")):null),(0,q.createElement)("p",{className:"gb-pr-muted"},h("The first setup downloads Lima, Ubuntu, and the selected CLI. This can take several minutes.")),(0,q.createElement)("div",{className:"gb-pr-actions"},(0,q.createElement)("button",{type:"submit",className:"bt-send bt-soft-sm",disabled:o||!r},h("Create automatically"))))}function Ub({row:e,byKind:t,enabled:n,locked:a,openProvider:o,manage:s}){let{status:r}=e,i=r.message||(r.reason==="interrupted"?h("The host stopped during this operation."):bo[r.reason]?h(bo[r.reason]):Td.has(r.state)&&r.phase?h(Mb[r.phase]??po[r.state]):null),c=[["Sandbox ID",e.id],["Provider",xa(e,t)],...e.createdAt?[["Sandbox created at",new Date(e.createdAt).toLocaleString()]]:[],...r.updatedAt?[["Last sandbox operation",new Date(r.updatedAt).toLocaleString()]]:[],...e.bindings?[["Bound Bots",String(e.bindings)]]:[]];return(0,q.createElement)("section",{className:"bt-set-card gb-pr-box","data-sandbox-id":e.id},(0,q.createElement)("div",{className:"gb-pr-heading"},(0,q.createElement)("h3",null,e.name),Ed(r)),i?(0,q.createElement)("p",{className:r.state==="failed"?"bt-danger":"gb-pr-muted",role:r.state==="failed"?"alert":"status"},i):null,(0,q.createElement)("dl",{className:"gb-sandbox-fields"},c.map(([l,u])=>(0,q.createElement)(q.Fragment,{key:l},(0,q.createElement)("dt",null,h(l)),(0,q.createElement)("dd",null,u)))),e.workspaces.map(l=>(0,q.createElement)("div",{key:l.hostPath,className:"gb-pr-copy"},(0,q.createElement)("small",null,h("Shared project folder")," \xB7 ",h(l.readOnly?"Read-only folder":"Read and write")),(0,q.createElement)("code",{className:"gb-pr-path"},l.hostPath))),e.active?(0,q.createElement)("p",{className:"gb-pr-muted"},h("This sandbox is in use.")):null,e.stoppedByUser?(0,q.createElement)("p",{className:"gb-pr-muted"},h("Start this sandbox to use its accounts again.")):null,e.attachmentPending?(0,q.createElement)("p",{className:"gb-pr-muted"},h("Add this sandbox in the provider account list.")):null,e.managed?null:(0,q.createElement)("p",{className:"gb-pr-muted"},h("Use the original runtime to manage this registered sandbox.")),(0,q.createElement)("div",{className:"gb-pr-actions"},e.actions.map(l=>$t(Db[l],()=>s(l),{key:l,disabled:a,...l==="delete"?{className:"bt-soft bt-soft-sm bt-danger"}:{}})),n&&e.registered?e.kinds.map(l=>t[l]&&$t(e.kinds.length===1?"Open provider accounts":t[l].name,()=>o(t[l].route),{key:l})):null))}function Id({client:e,builtins:t,actions:n,initialRoute:a,initialInstance:o,readOnly:s,run:r}){let i=Object.fromEntries(t.filter(J=>Object.hasOwn(Wn,J.route)).map(J=>[Wn[J.route],J])),c=Wn[a],[l,u]=(0,q.useState)(o?"detail":c&&!s?"create":"list"),p=o??"",[f,g]=(0,q.useState)(!1),{view:b,saving:w,problem:m,change:y,refresh:x,clearError:S}=_b(e),I=b?.sandboxes.find(J=>J.id===p),C=s||w,B=(J,ne="")=>{if(J==="detail")return n.openSettings("sandboxes",{instance:ne});if(l==="detail")return n.openSettings("sandboxes");S(),u(J)},A=J=>n.openSettings("local-agents",J),j=h("Enable sandbox accounts"),U=async J=>{let ne=await y("sandbox-create",J);ne&&B("detail",ne.id)},W=async J=>{if(J==="delete"&&!f){g(!0);return}let ne=await y("sandbox-manage",{id:p,operation:J,confirmed:f});J==="delete"&&ne&&(g(!1),B("list"))};return(0,q.createElement)("div",{className:"gb-providers","data-godbot-sandbox-setup":!0},(0,q.createElement)("style",null,Xn),m?(0,q.createElement)("div",{className:"bt-error",role:"alert"},m):null,b?(0,q.createElement)(q.Fragment,null,(0,q.createElement)("div",{className:"bt-set-card gb-pr-toggle"},(0,q.createElement)("span",{className:"gb-pr-copy"},(0,q.createElement)("strong",null,j),(0,q.createElement)("small",null,h("Run each isolated account in its own environment."))),(0,q.createElement)(dn,{on:b.enabled,label:j,disabled:C||b.creating,onChange:J=>y("sandbox-settings-set",{enabled:J})})),b.registryIssue?(0,q.createElement)("p",{className:"bt-error",role:"alert"},h("Check the sandbox account registry on the host.")):null,b.issue&&b.enabled?(0,q.createElement)("div",{className:"bt-set-card gb-pr-box gb-pr-muted"},(0,q.createElement)("p",null,h(bo[b.issue]??bo.unsupported)),b.issue==="linux-tools"?(0,q.createElement)("a",{href:"https://lima-vm.io/docs/config/vmtype/qemu/",target:"_blank",rel:"noreferrer"},h("Linux QEMU setup")):null,$t("Refresh",x)):null,l==="create"&&b.enabled&&b.available?(0,q.createElement)(q.Fragment,null,Cd(()=>B("list")),(0,q.createElement)($b,{initialKind:c,byKind:i,actions:n,run:r,locked:C||b.creating||b.registryIssue,create:U})):l==="detail"?(0,q.createElement)(q.Fragment,null,Cd(()=>B("list")),I?(0,q.createElement)(Ub,{row:I,byKind:i,enabled:b.enabled,locked:C,openProvider:A,manage:W}):(0,q.createElement)("p",{className:"gb-pr-muted",role:"status"},h("This sandbox is unavailable."))):(0,q.createElement)(q.Fragment,null,(0,q.createElement)("div",{className:"gb-pr-heading"},(0,q.createElement)("h3",null,h("Sandbox instances")),(0,q.createElement)("div",{className:"gb-pr-actions"},$t("Refresh",x,{disabled:w}),b.enabled&&b.available&&!s?$t("Create a sandbox",()=>B("create"),{className:"bt-send bt-soft-sm",disabled:b.creating||b.registryIssue||w}):null)),(0,q.createElement)(zb,{rows:b.sandboxes,byKind:i,inspect:J=>B("detail",J)}))):(0,q.createElement)(q.Fragment,null,(0,q.createElement)("p",{className:"gb-pr-muted",role:"status"},h("Loading sandboxes\u2026")),m?$t("Refresh",x):null),a?(0,q.createElement)("div",{className:"gb-pr-actions"},$t("Back to provider accounts",()=>A(a))):null,f&&I?(0,q.createElement)(Pt,{title:h("Delete sandbox"),closeLabel:h("Close"),close:()=>g(!1)},(0,q.createElement)("div",{className:"gb-pr-box"},(0,q.createElement)("p",null,I.name),(0,q.createElement)("p",null,h("Deleting removes the virtual machine and its sign-in data. Shared project files are kept.")),m?(0,q.createElement)("p",{role:"alert",className:"bt-danger"},m):null,(0,q.createElement)("div",{className:"gb-pr-actions"},$t("Cancel",()=>g(!1)),$t("Delete sandbox",()=>{W("delete")},{disabled:C,className:"bt-soft bt-soft-sm bt-danger"})))):null)}var R=Re(Oe(),1);var Ad=e=>e?.message||String(e);function mt({children:e,...t}){return(0,R.createElement)("button",{type:"button",className:"bt-soft bt-soft-sm",...t},e)}function Rd({value:e,opened:t}){let[n,a]=(0,R.useState)(!1),[o,s]=(0,R.useState)("");return(0,R.createElement)("div",{className:"gb-pr-commands"},(0,R.createElement)("span",{className:"gb-pr-hint",role:"status"},t?"\u5DF2\u6253\u5F00\u5BBF\u4E3B\u7EC8\u7AEF\uFF0C\u8BF7\u5B8C\u6210\u767B\u5F55\u540E\u6838\u9A8C\u8EAB\u4EFD\u3002":"\u5728\u8FD0\u884C Godbot Host \u7684\u4EA4\u4E92\u7EC8\u7AEF\u767B\u5F55"),(0,R.createElement)("code",{"data-account-login-command":!0},e),(0,R.createElement)("div",{className:"gb-pr-actions"},(0,R.createElement)(mt,{onClick:async()=>{try{await navigator.clipboard.writeText(e),a(!0),s("")}catch{s("\u8BF7\u9009\u4E2D\u4E0A\u65B9\u547D\u4EE4\u5E76\u590D\u5236\u3002")}}},n?"\u5DF2\u590D\u5236":"\u590D\u5236\u547D\u4EE4"),o&&(0,R.createElement)("small",{role:"status"},o)))}function Fb({account:e,provider:t,kind:n,change:a,busy:o,readOnly:s,usageProps:r,SignIn:i,route:c,name:l,refresh:u}){let[p,f]=(0,R.useState)(!1),[g,b]=(0,R.useState)(""),[w,m]=(0,R.useState)(null),[y,x]=(0,R.useState)(!1),[S,I]=(0,R.useState)(!1),C=e.local&&typeof i=="function"&&!!c,B=t.defaultAvailable!==!1&&e.id===t.defaultAccountId,A=e.identity??{},j=e.available!==!1,U=A.checkedAt&&new Date(A.checkedAt),W=e.local?"\u672C\u673A":e.slotName,J=Is[A.status]??"\u5C1A\u672A\u6838\u9A8C",ne=(ae,ye)=>a("provider-account-"+ae,{kind:n,accountId:e.id,...ye}),F=(ae,ye,oe,he)=>(0,R.createElement)(mt,{"data-account-action":ae,disabled:o||s||he,onClick:oe},ye);return(0,R.createElement)("article",{className:"gb-pr-account","data-account-id":e.id??"local","data-account-default":String(B)},(0,R.createElement)("div",{className:"gb-pr-account-head"},(0,R.createElement)("div",{className:"gb-pr-copy"},(0,R.createElement)("strong",null,e.name||W),(0,R.createElement)("small",{"data-account-identity":!0},[J,A.email&&A.email!==e.name&&A.email,e.local&&!j&&"\u672C\u673A\u672A\u68C0\u6D4B\u5230 CLI"].filter(Boolean).join(" \xB7 "))),B?(0,R.createElement)("span",{className:"gb-pr-default"},"\u9ED8\u8BA4\u8D26\u53F7"):F("default","\u8BBE\u4E3A\u9ED8\u8BA4",()=>ne("default"),!j)),(0,R.createElement)("div",{className:"gb-pr-actions"},F("check","\u6838\u9A8C\u8EAB\u4EFD",()=>ne("check"),!j),A.status!=="signed-in"&&F("login","\u767B\u5F55",async()=>{if(C){m(null),I(!0);return}let ae=await ne("login",{open:!0});ae&&m(ae)},!j)),(0,R.createElement)("details",{className:"gb-pr-more"},(0,R.createElement)("summary",{"data-account-action":"more"},"\u66F4\u591A\u64CD\u4F5C"),(0,R.createElement)("div",{className:"gb-pr-extra"},!e.local&&(0,R.createElement)("small",{className:"gb-pr-muted"},["\u9694\u79BB\u73AF\u5883",W,e.id].filter(Boolean).join(" \xB7 ")),U&&!Number.isNaN(U.getTime())&&(0,R.createElement)("small",{className:"gb-pr-muted"},"\u4E0A\u6B21\u6838\u9A8C \xB7 "+U.toLocaleString()),(0,R.createElement)("div",{className:"gb-pr-actions"},F("login-command","\u67E5\u770B\u767B\u5F55\u547D\u4EE4",async()=>{let ae=await ne("login");ae&&m(ae)},!j),A.status==="signed-in"&&F("login","\u91CD\u65B0\u767B\u5F55",async()=>{if(C){m(null),I(!0);return}let ae=await ne("login",{open:!0});ae&&m(ae)},!j),!p&&F("edit","\u7F16\u8F91\u540D\u79F0",()=>{b(e.customName??""),f(!0)}),!e.local&&!y&&F("remove","\u79FB\u51FA\u8D26\u53F7\u5217\u8868",()=>x(!0))),y&&(0,R.createElement)("div",{className:"gb-pr-extra"},(0,R.createElement)("small",{className:"gb-pr-muted"},"\u4ECE\u6B64\u63D0\u4F9B\u5546\u7684\u8D26\u53F7\u5217\u8868\u79FB\u51FA\u3002\u6C99\u7BB1\u767B\u5F55\u548C\u5DF2\u6709 Bot \u4F1A\u8BDD\u4F1A\u4FDD\u7559\u3002"),(0,R.createElement)("div",{className:"gb-pr-actions"},F("remove-confirm","\u786E\u8BA4\u79FB\u51FA",()=>ne("remove")),(0,R.createElement)(mt,{disabled:o,onClick:()=>x(!1)},"\u53D6\u6D88"))),p&&(0,R.createElement)("form",{className:"gb-pr-edit",onSubmit:async ae=>{ae.preventDefault(),await ne("save",{name:g.trim()})&&f(!1)}},(0,R.createElement)("label",null,"\u8D26\u53F7\u540D\u79F0",(0,R.createElement)("input",{className:"bt-input",autoFocus:!0,name:"accountAlias",value:g,maxLength:120,placeholder:e.slotName||e.name,disabled:o,onChange:ae=>b(ae.target.value)})),(0,R.createElement)("button",{type:"submit",className:"bt-send bt-soft-sm","data-account-action":"save",disabled:o||s},"\u4FDD\u5B58"),(0,R.createElement)(mt,{onClick:()=>f(!1),disabled:o},"\u53D6\u6D88")),e.workspaces?.length>0&&(0,R.createElement)("div",{className:"gb-pr-paths"},(0,R.createElement)("strong",null,"\u5DF2\u6388\u6743\u76EE\u5F55"),e.workspaces.map(ae=>(0,R.createElement)("div",{key:ae.hostPath},(0,R.createElement)("code",null,ae.hostPath),(0,R.createElement)("small",{className:"gb-pr-muted"},ae.readOnly?" \xB7 \u53EA\u8BFB":" \xB7 \u8BFB\u5199"),(0,R.createElement)("div",null,(0,R.createElement)("code",{className:"gb-pr-muted"},ae.guestPath))))))),(0,R.createElement)(Qo,{...r,accountId:e.id,disabled:!j||o,readOnly:s,identityKey:[A.status,A.email,A.checkedAt].join("|")}),w?.command&&(0,R.createElement)(Rd,{key:w.command,value:w.command,opened:w.opened}),S&&C&&(0,R.createElement)(i,{route:c,name:l,onDone:()=>{ne("check").then(()=>u?.())},onClose:()=>I(!1)}))}function qb({row:e,change:t,busy:n,readOnly:a,enabled:o,usageProps:s,SignIn:r,refresh:i,openSandboxSettings:c}){let[l,u]=(0,R.useState)(!1),[p,f]=(0,R.useState)(""),[g,b]=(0,R.useState)(""),w=e.accounts.accounts,m=w.filter(C=>!C.removed&&(C.local||C.inUse||C.managed||C.identity?.status==="signed-in")),y=w.filter(C=>!m.includes(C)),x=y.find(C=>C.id===p)??y[0],S=y.filter(C=>!C.removed),I=C=>(0,R.createElement)(Fb,{key:C.id===null?"host":"slot-"+C.id,account:C,provider:e.accounts,kind:e.kind,change:t,busy:n,readOnly:a,usageProps:s,SignIn:r,route:e.route,name:e.name,refresh:i});return(0,R.createElement)("section",{className:"gb-pr-section"},(0,R.createElement)("div",{className:"gb-pr-heading"},(0,R.createElement)("h4",null,"\u8FD0\u884C\u8D26\u53F7"),!a&&(0,R.createElement)(mt,{"data-agent-action":"add-account",disabled:n||l,onClick:()=>{f(y[0]?.id??""),b(""),u(!0)}},"\u6DFB\u52A0\u8D26\u53F7")),l&&(0,R.createElement)("div",{className:"bt-set-card gb-pr-box"},x?(0,R.createElement)("form",{className:"gb-pr-edit",onSubmit:async C=>{C.preventDefault(),await t("provider-account-save",{kind:e.kind,accountId:x.id,name:g.trim()})&&u(!1)}},(0,R.createElement)("label",null,"\u9694\u79BB\u73AF\u5883",(0,R.createElement)("select",{className:"bt-input",name:"accountSlot",value:x.id,onChange:C=>f(C.target.value)},y.map(C=>(0,R.createElement)("option",{key:C.id,value:C.id},C.slotName)))),(0,R.createElement)("label",null,"\u8D26\u53F7\u540D\u79F0",(0,R.createElement)("input",{className:"bt-input",name:"accountAlias",value:g,onChange:C=>b(C.target.value),maxLength:120,placeholder:"\u53EF\u9009"})),(0,R.createElement)("button",{type:"submit",className:"bt-send bt-soft-sm","data-account-action":"save",disabled:n},"\u4FDD\u5B58"),(0,R.createElement)(mt,{onClick:()=>u(!1),disabled:n},"\u53D6\u6D88")):(0,R.createElement)(R.Fragment,null,(0,R.createElement)("small",{className:"gb-pr-muted",role:"status"},o?h("There is no sandbox available for {provider}. Create one in Sandbox settings.",{provider:e.name}):h("Enable sandbox accounts and create an environment in Sandbox settings.")),(0,R.createElement)("div",{className:"gb-pr-actions"},c&&(0,R.createElement)(mt,{"data-agent-action":"sandbox-settings",onClick:()=>c(e.route)},h("Open Sandbox settings")),(0,R.createElement)(mt,{onClick:()=>u(!1)},"\u5173\u95ED")))),e.accounts.defaultAvailable===!1&&(0,R.createElement)("p",{className:"gb-pr-hint",role:"status"},"\u5F53\u524D\u9ED8\u8BA4\u8D26\u53F7\u5DF2\u4E0D\u53EF\u7528\uFF0C\u8BF7\u91CD\u65B0\u9009\u62E9\u9ED8\u8BA4\u8D26\u53F7\u3002"),(0,R.createElement)("div",{className:"bt-set-card"},m.map(I)),S.length>0&&(0,R.createElement)("details",{className:"gb-pr-missing"},(0,R.createElement)("summary",{"data-agent-action":"show-environments"},"\u53EF\u7528\u9694\u79BB\u73AF\u5883\uFF08"+S.length+"\uFF09"),(0,R.createElement)("div",{className:"bt-set-card"},S.map(I))))}function Wb({row:e,AgentLogo:t,AgentForm:n,back:a,section:o,change:s,customAction:r,busy:i,readOnly:c,refresh:l,enabled:u,client:p,consumption:f,period:g,setPeriod:b,usageError:w,SignIn:m,openSandboxSettings:y}){let[x,S]=(0,R.useState)(""),[I,C]=(0,R.useState)(!1),B=typeof m=="function"&&e.signInMethods?.length>0,[A,j]=(0,R.useState)(!1),[U,W]=(0,R.useState)(!1),J=(0,R.useRef)(null);(0,R.useEffect)(()=>{J.current?.focus()},[]);let ne=o==="usage"?"\u5168\u90E8\u7528\u91CF":"\u63D0\u4F9B\u5546\u5217\u8868";return(0,R.createElement)("section",{className:"gb-pr-detail","data-provider-detail":e.route,"aria-label":e.name},(0,R.createElement)("button",{type:"button",className:"gb-pr-back",onClick:a,"aria-label":"\u8FD4\u56DE"+ne},(0,R.createElement)(Eo,{name:"back",size:15}),ne),(0,R.createElement)("div",{className:"gb-pr-title"},(0,R.createElement)(t,{route:e.route,name:e.name,size:36}),(0,R.createElement)("h3",{ref:J,tabIndex:-1},e.name)),(0,R.createElement)(Xo,{provider:f,period:g,setPeriod:b,usageError:w}),!e.archived&&(0,R.createElement)("section",{className:"gb-pr-section"},(0,R.createElement)("h4",null,e.custom?"\u81EA\u5B9A\u4E49 ACP":"\u672C\u673A CLI"),(0,R.createElement)("div",{className:"bt-set-card gb-pr-box"},e.custom?(0,R.createElement)(R.Fragment,null,(0,R.createElement)("code",{className:"gb-pr-path"},[e.command,...e.args??[]].join(" ")),A?(0,R.createElement)(n,{initial:e,close:()=>j(!1),submit:F=>r("local-agent-update",{id:e.id,...F})}):(0,R.createElement)("div",{className:"gb-pr-actions"},(0,R.createElement)(mt,{"data-agent-action":"edit-custom",disabled:i||c,onClick:()=>j(!0)},"\u7F16\u8F91"),(0,R.createElement)(mt,{"data-agent-action":"remove-custom",disabled:i||c,onClick:async()=>{if(!U)return W(!0);await s("remove-custom",{id:e.id})&&a()}},U?"\u786E\u8BA4\u79FB\u9664":"\u79FB\u9664"),U&&(0,R.createElement)(mt,{onClick:()=>W(!1)},"\u53D6\u6D88"))):(0,R.createElement)(R.Fragment,null,(0,R.createElement)("div",{className:"gb-pr-inline"},(0,R.createElement)("strong",null,e.installed?"\u5DF2\u68C0\u6D4B\u5230":"\u672A\u68C0\u6D4B\u5230"),e.version&&(0,R.createElement)("span",{className:"gb-pr-muted"},e.version)),(0,R.createElement)("code",{className:"gb-pr-path"},e.path||e.command),!e.installed&&(0,R.createElement)("div",{className:"gb-pr-hint"},"\u5B89\u88C5 CLI \u540E\u5237\u65B0\uFF0C\u5373\u53EF\u5728\u672C\u673A\u4F7F\u7528\u3002 ",(0,R.createElement)("a",{href:As(e.kind),target:"_blank",rel:"noreferrer"},e.kind?"\u5B89\u88C5\u6307\u5357":"\u67E5\u770B ACP \u5B89\u88C5\u76EE\u5F55")),(0,R.createElement)("div",{className:"gb-pr-actions"},(0,R.createElement)(mt,{"data-agent-action":"refresh",disabled:i,onClick:l},"\u5237\u65B0\u68C0\u6D4B"),!e.accounts&&e.installed&&e.signIn&&e.signedIn!==!0&&(0,R.createElement)(mt,{"data-agent-action":"sign-in",onClick:()=>{B?(S(""),C(!0)):S(e.signIn)}},"\u767B\u5F55")),typeof e.signedIn=="boolean"&&(0,R.createElement)("span",{className:"gb-pr-muted"},e.signedIn?"CLI \u5DF2\u767B\u5F55":"CLI \u672A\u767B\u5F55"),x&&(0,R.createElement)(Rd,{value:x}),I&&B&&(0,R.createElement)(m,{route:e.route,name:e.name,command:e.signIn,onDone:()=>{l()},onClose:()=>C(!1)})))),e.accounts?(0,R.createElement)(qb,{row:e,change:s,busy:i,readOnly:c,enabled:u,SignIn:m,refresh:l,openSandboxSettings:y,usageProps:{client:p,route:e.route,consumption:f,period:g}}):(0,R.createElement)(Qo,{client:p,route:e.route,accountId:null,consumption:f,period:g,disabled:!e.installed,readOnly:c}),(0,R.createElement)(Xo,{provider:f,period:g,history:!0,accountList:e.accounts?.accounts??[]}))}function Gb({rows:e,AgentLogo:t,select:n,focusRoute:a}){return(0,R.createElement)("ul",{className:"bt-set-card gb-pr-list"},e.map(o=>{let s=o.accounts,r=s?.defaultAvailable!==!1&&s?.accounts.find(u=>u.id===s.defaultAccountId),i=o.builtin?h("Built-in agent"):r?.id?"\u9996\u9009 \xB7 "+r.name:r?.identity?.email||o.path||(o.custom?o.command:"\u672C\u673A\u672A\u68C0\u6D4B\u5230 CLI"),c=typeof o.signedIn=="boolean"?o.signedIn?"\u672C\u673A\u5DF2\u767B\u5F55":"\u672C\u673A\u672A\u767B\u5F55":"",l=String(o.version??"").replace(/\s*\([^)]*\)\s*$/u,"").trim();return(0,R.createElement)("li",{key:o.route},(0,R.createElement)("button",{type:"button",className:"gb-pr-row","data-provider-route":o.route,ref:u=>{u&&a.current===o.route&&(u.focus(),a.current=null)},onClick:()=>n(o.route)},(0,R.createElement)(t,{route:o.route,name:o.name,size:30}),(0,R.createElement)("span",{className:"gb-pr-copy"},(0,R.createElement)("span",{className:"gb-pr-name"},o.name,l&&(0,R.createElement)("small",{className:"gb-pr-version"},l)),(0,R.createElement)("small",{className:"gb-pr-subtitle",title:i},i)),(0,R.createElement)("span",{className:"gb-pr-row-end"},o.accountCount?o.accountCount+" \u4E2A\u9694\u79BB\u8D26\u53F7":c,(0,R.createElement)("span",{"aria-hidden":!0},"\u203A"))))}))}function Ld({client:e,call:t,builtins:n,AgentLogo:a,AgentForm:o,readOnly:s,SignIn:r,initialSection:i="providers",initialRoute:c="",onNavigate:l,openSandboxSettings:u,builtin:p,builtinSettings:f}){let[g,b]=(0,R.useState)(null),[w,m]=(0,R.useState)(null),[y,x]=(0,R.useState)(!1),[S,I]=(0,R.useState)(""),[C,B]=(0,R.useState)(""),[A,j]=(0,R.useState)(!1),[U,W]=(0,R.useState)(!0),[J,ne]=(0,R.useState)("week"),F=!!(p&&c===p.route),ae=bl(t,i==="usage"||!!(c&&!F)),ye=(0,R.useRef)(null),oe=(0,R.useRef)(null),he=(0,R.useRef)(0),Me=(0,R.useRef)(!1),Ae=(0,R.useRef)(!1),Ze=(0,R.useCallback)(async(K=!1)=>{let L=++he.current;W(!0);let[G,$e]=await Promise.allSettled([t(K?"local-agent-refresh":"local-agents"),e.dispatch({action:"provider-accounts"})]);!Ae.current||L!==he.current||(G.status==="fulfilled"&&b(G.value),$e.status==="fulfilled"&&m($e.value),B([G,$e].filter(_e=>_e.status==="rejected").map(_e=>Ad(_e.reason)).join(" \xB7 ")),W(!1))},[e,t]);(0,R.useEffect)(()=>{if(F){oe.current?.focus();return}return Ae.current=!0,Ze(),()=>{Ae.current=!1,he.current++}},[Ze,F]);async function De(K,L){await t(K,L),await Ze()}async function et(K,L={}){if(!(Me.current||s)){Me.current=!0,j(!0),B("");try{if(K==="remove-custom")return await De("local-agent-remove",L),!0;let G=await e.dispatch({action:K,...L});return Ae.current?(K==="provider-account-login"||(++he.current,m(G),W(!1),window.dispatchEvent(new Event(hn))),G):void 0}catch(G){Ae.current&&B(Ad(G))}finally{Me.current=!1,Ae.current&&j(!1)}}}let me=Es(n,g,w),Se=ae.usage?.providers?.find(K=>K.route===c),ze=pl(c,me,Se),P=S.trim().toLowerCase(),k=(p?[{...p,builtin:!0},...me]:me).filter(K=>[K.name,K.route,K.command].some(L=>L?.toLowerCase().includes(P))),N=k.filter(K=>K.builtin||K.installed||K.isolated||K.custom||K.kind),M=k.filter(K=>!N.includes(K)),z=K=>l(i,K),ee=()=>{ye.current=c,z("")},ie=()=>Ze(!0),we=K=>(0,R.createElement)(Gb,{rows:K,AgentLogo:a,select:z,focusRoute:ye});return(0,R.createElement)("div",{className:"gb-providers","data-godbot-provider-agents":!0},(0,R.createElement)("style",null,Xn),F?(0,R.createElement)("section",{className:"gb-pr-detail","data-provider-detail":p.route,"aria-label":p.name},(0,R.createElement)("button",{type:"button",className:"gb-pr-back",onClick:ee,"aria-label":h("Back to local agents")},(0,R.createElement)(Eo,{name:"back",size:15}),h("Local agents")),(0,R.createElement)("div",{className:"gb-pr-title"},(0,R.createElement)(a,{route:p.route,name:p.name,size:36}),(0,R.createElement)("h3",{ref:oe,tabIndex:-1},p.name)),f()):(0,R.createElement)(R.Fragment,null,C&&(0,R.createElement)("div",{role:"alert",className:"bt-error"},C," ",(0,R.createElement)(mt,{onClick:()=>Ze(),disabled:U},"\u91CD\u8BD5")),!ze&&(0,R.createElement)("div",{className:"gb-pr-periods",role:"group","aria-label":"\u672C\u5730 Agent \u89C6\u56FE"},["providers","usage"].map(K=>(0,R.createElement)("button",{key:K,type:"button","data-agent-action":K,"aria-pressed":i===K,onClick:()=>l(K,"")},K==="usage"?"\u7528\u91CF":"\u63D0\u4F9B\u5546"))),ze?(0,R.createElement)(Wb,{key:c,row:ze,AgentLogo:a,AgentForm:o,back:ee,section:i,change:et,customAction:De,busy:A||U,readOnly:s,refresh:ie,SignIn:r,enabled:w?.enabled,client:e,consumption:Se,period:J,setPeriod:ne,usageError:ae.error,openSandboxSettings:u}):i==="usage"?(0,R.createElement)(gl,{rows:me,usage:ae,period:J,setPeriod:ne,select:z,client:e,readOnly:s,AgentLogo:a,focusRoute:ye}):(0,R.createElement)(R.Fragment,null,(0,R.createElement)("div",{className:"gb-pr-heading"},(0,R.createElement)("h3",null,"\u672C\u5730 Agent"),(0,R.createElement)("div",{className:"gb-pr-actions"},(0,R.createElement)(mt,{"data-agent-action":"refresh",onClick:ie,disabled:U||A},U?"\u6B63\u5728\u68C0\u6D4B\u2026":"\u5237\u65B0"),!s&&g?.available!==!1&&(0,R.createElement)(mt,{"data-agent-action":"add-custom",onClick:()=>x(!0),disabled:y||A},"\u6DFB\u52A0\u81EA\u5B9A\u4E49 Agent"))),y&&(0,R.createElement)("div",{className:"bt-set-card gb-pr-box"},(0,R.createElement)(o,{close:()=>x(!1),submit:K=>De("local-agent-add",K)})),(0,R.createElement)("div",{className:"gb-pr-toolbar"},(0,R.createElement)("input",{type:"search",className:"bt-input",placeholder:"\u641C\u7D22\u63D0\u4F9B\u5546","aria-label":"\u641C\u7D22\u63D0\u4F9B\u5546",value:S,onChange:K=>I(K.target.value)})),!g&&U?(0,R.createElement)("p",{className:"gb-pr-muted",role:"status"},"\u6B63\u5728\u8BFB\u53D6\u672C\u673A Agent\u2026"):(0,R.createElement)(R.Fragment,null,g?.available===!1&&(0,R.createElement)("p",{className:"gb-pr-muted"},"\u5F53\u524D DSH \u65E0\u6CD5\u6CE8\u518C\u672C\u5730 Agent \u8DEF\u7531\u3002"),N.length>0&&we(N),M.length>0&&(P?we(M):(0,R.createElement)("details",{className:"gb-pr-missing"},(0,R.createElement)("summary",null,"\u5176\u4ED6\u5185\u7F6E\u63D0\u4F9B\u5546\uFF08"+M.length+"\uFF09"),we(M))),!k.length&&(0,R.createElement)("p",{className:"gb-pr-muted"},"\u6CA1\u6709\u5339\u914D\u7684\u63D0\u4F9B\u5546\u3002")))))}var Mt=Re(Oe(),1);function Od(e,t,n){let[a,o]=(0,Mt.useState)([]),[s,r]=(0,Mt.useState)(!1),[i,c]=(0,Mt.useState)(!1),l=(0,Mt.useRef)(0),u=(0,Mt.useCallback)(async(p=!1)=>{let f=++l.current;c(!0);let[g,b]=await Promise.allSettled([t(p?"local-agent-refresh":"local-agents"),n.dispatch({action:"provider-accounts"})]);f===l.current&&(o(Rs(g.value,b.value)),c(!1),r(!0))},[t,n]);return(0,Mt.useEffect)(()=>{if(!e)return;let p=()=>{u()};return p(),window.addEventListener("godbot:sandbox-settings-changed",p),()=>{l.current++,window.removeEventListener("godbot:sandbox-settings-changed",p)}},[e,u]),{agents:a,known:s,scanning:i,refresh:()=>u(!0)}}var Bd=`
.gb-sandbox-binding{display:grid;gap:10px;min-width:0}
.gb-sandbox-binding h3{margin:0;color:var(--bt-ink);font-size:14px}
.gb-sandbox-fields{display:grid;gap:9px;min-width:0}
.gb-sandbox-fields .gb-field,.gb-sandbox-binding>.gb-field{display:grid;gap:5px;min-width:0;font-size:13px}
.gb-sandbox-fields select,.gb-sandbox-binding select{box-sizing:border-box;width:100%;min-width:0;min-height:32px;color:var(--bt-ink);background:var(--bt-main);border:1px solid var(--bt-line-2);border-radius:7px;padding:4px 7px;font:inherit}
.gb-sandbox-binding{padding:12px;border:1px solid var(--bt-line-2);border-radius:10px}
.gb-sandbox-binding>button{justify-self:start}
`;var dt=Re(Oe(),1);function Pd({bot:e,roster:t,actions:n,useLocalAgents:a,runModeNotes:o,avatarAfter:s,AgentLogo:r}){let{agents:i,known:c,scanning:l}=a(!0,n),[u,p]=(0,dt.useState)(""),[f,g]=(0,dt.useState)(""),[b,w]=(0,dt.useState)(!1),[m,y]=(0,dt.useState)(""),{traits:x,reset:S,onPickEffort:I,onPickOption:C}=Sr();if(!c)return(0,dt.createElement)("p",{className:"bt-model-choice-provider",role:"status"},"\u6B63\u5728\u68C0\u67E5\u672C\u673A Agent CLI\u2026");if(!i.length)return null;let B=i.find(W=>W.route===u),A=W=>(t.models??[]).find(J=>J.ref===W+"/default")?.name||"CLI \u9ED8\u8BA4\u6A21\u578B",j=W=>{W!==f&&S(),g(W)};async function U(){if(!(!B||B.disabled||l||b)){w(!0),y("");try{await n.godbot.changeProvider(e,B,f,n,s,x)}catch(W){y(W?.message||String(W))}finally{w(!1)}}}return(0,dt.createElement)("section",{className:"bt-model-chips","aria-label":"\u4F7F\u7528\u672C\u673A Agent"},(0,dt.createElement)("div",{className:"bt-model-choice-group"},(0,dt.createElement)("div",{className:"bt-model-choice-provider"},"\u4F7F\u7528\u672C\u673A Agent"),(0,dt.createElement)("div",{className:"bt-model-choice-chips"},i.map(W=>(0,dt.createElement)("button",{key:W.route,type:"button",className:"bt-model-chip",disabled:b||l||W.disabled,title:W.reason||W.accountLabel,"aria-pressed":u===W.route,onClick:()=>{p(W.route),j(W.route+"/default"),y("")}},(0,dt.createElement)(r,{route:W.route,name:W.name,size:18}),W.name," \xB7 ",W.reason||W.accountLabel||A(W.route),W.signedIn===!1?" \xB7 \u672A\u767B\u5F55":null))),B&&(0,dt.createElement)("div",{className:"bt-runmode-confirm"},!B.accountId&&!e.accountProfileId?(0,dt.createElement)(Nr,{bot:{id:e.id,name:e.name,model:f,...x},roster:t,actions:n,wide:!0,inline:!0,onPick:j,onPickEffort:I,onPickOption:C}):null,(0,dt.createElement)("ul",{className:"bt-runmode-notes"},o({bot:e,roster:t,target:f,agent:B}).map(W=>(0,dt.createElement)("li",{key:W},W))),(0,dt.createElement)("button",{type:"button",className:"bt-send",disabled:b,onClick:U},b?"\u6B63\u5728\u4FDD\u5B58\u2026":"\u4F7F\u7528 "+B.name)),m&&(0,dt.createElement)("p",{role:"alert",className:"bt-model-error"},m)))}var ot=Re(Oe(),1),Vb={ready:"\u5DF2\u8FDE\u63A5",connecting:"\u8FDE\u63A5\u4E2D",error:"\u8FDE\u63A5\u5931\u8D25",pending:"\u7B49\u5F85\u6388\u6743"};function Md({client:e,bot:t,sessionId:n}){let[a,o]=(0,ot.useState)(!1),[s,r]=(0,ot.useState)(null),[i,c]=(0,ot.useState)("");return(0,ot.useEffect)(()=>{if(!a)return;let l=!0,u,p=async()=>{try{let f=await e.dispatch({action:"connector.tools",botId:t.id,sessionId:n});l&&(r(f),c(""))}catch(f){l&&(r(null),c(f.message))}l&&(u=setTimeout(p,3e3))};return p(),()=>{l=!1,clearTimeout(u)}},[e,t.id,n,a]),(0,ot.createElement)("details",{className:"bt-drawer-model",onToggle:l=>o(l.currentTarget.open)},(0,ot.createElement)("summary",{className:"bt-section-title"},"\u8FDE\u63A5\u5668\u5DE5\u5177"),i&&(0,ot.createElement)("p",{role:"alert",className:"gb-error"},i),a&&!s&&!i&&(0,ot.createElement)("p",{role:"status"},"\u6B63\u5728\u8BFB\u53D6\u5DE5\u5177\u76EE\u5F55\u2026"),s&&(0,ot.createElement)("div",null,(0,ot.createElement)("p",null,"\u540E\u7AEF ",s.route||"\u7B49\u5F85\u9009\u62E9\u6A21\u578B"),!s.rows.length&&(0,ot.createElement)("p",null,"\u5C1A\u672A\u8FDE\u63A5\u5E94\u7528\u3002"),s.rows.map(Hb)))}function Hb(e){let t=e.tools.map(n=>{let a=n.reason||(n.listed?"\u6700\u8FD1\u76EE\u5F55\u5DF2\u5217\u51FA":"\u5C1A\u672A\u5728\u5F53\u524D\u76EE\u5F55\u4E2D\u89C2\u6D4B\u5230"),o=n.result&&(0,ot.createElement)("small",null," \xB7 \u6700\u8FD1\u8C03\u7528",n.result.error?"\u5931\u8D25":"\u6210\u529F"," ",new Date(n.result.at).toLocaleTimeString());return(0,ot.createElement)("li",{key:n.name},(0,ot.createElement)("code",null,n.name)," \xB7 ",a,o)});return(0,ot.createElement)("section",{key:e.id},(0,ot.createElement)("strong",null,e.name," \xB7 ",e.enabled?Vb[e.state]??e.state:"\u8BE5\u6210\u5458\u5DF2\u505C\u7528",e.readOnly?" \xB7 \u53EA\u8BFB":""),t.length?(0,ot.createElement)("ul",null,t):(0,ot.createElement)("p",null,"\u6682\u65E0\u5DF2\u6302\u8F7D\u5DE5\u5177\u3002"))}var ue=Re(Oe(),1);var Kb=2e3,Jb=1600,Yb=24,Dd=`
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
`;function Qb({since:e}){let[t,n]=(0,ue.useState)(Date.now);return(0,ue.useEffect)(()=>{let a=setInterval(()=>n(Date.now()),1e3);return()=>clearInterval(a)},[]),Number.isFinite(e)?(0,ue.createElement)("span",{className:"gb-background-clock",title:new Date(e).toLocaleString()},h("Running for {time}",{time:Us(Math.max(1e3,t-e))})):null}function Xb({text:e,label:t}){let[n,a]=(0,ue.useState)(!1);return(0,ue.useEffect)(()=>{if(!n)return;let o=setTimeout(()=>a(!1),Jb);return()=>clearTimeout(o)},[n]),(0,ue.createElement)("button",{type:"button",className:"gb-background-action",onClick:()=>{Ni(e).then(()=>a(!0),()=>{})}},n?h("Copied"):t)}function Zb({actions:e,sessionId:t,task:n,open:a}){let[o,s]=(0,ue.useState)(a),[r,i]=(0,ue.useState)({}),[c,l]=(0,ue.useState)(0),u=(0,ue.useRef)(null),p=(0,ue.useRef)(!0);(0,ue.useEffect)(()=>{if(!o)return;let g=0,b=new AbortController,w=async()=>{try{let m=await e.backgroundOutput(t,n.id,b.signal);i({answer:m})}catch(m){if(b.signal.aborted)return;i(y=>({answer:y.answer,failed:m?.message||h("Could not read the output")}));return}b.signal.aborted||(g=setTimeout(w,Kb))};return w(),()=>{b.abort(),clearTimeout(g)}},[o,t,n.id,c]),(0,ue.useLayoutEffect)(()=>{let g=u.current;g&&p.current&&(g.scrollTop=g.scrollHeight)},[r.answer?.output]);let f=r.answer;return(0,ue.createElement)("details",{className:"gb-background-output",open:o,onToggle:g=>s(g.currentTarget.open)},(0,ue.createElement)("summary",null,h("Recent output")),o&&(f===void 0&&!r.failed?(0,ue.createElement)("p",{className:"gb-background-note",role:"status"},h("Loading\u2026")):(0,ue.createElement)("div",{className:"gb-background-section"},f!==void 0&&(0,ue.createElement)("pre",{ref:u,className:"gb-execution-code",tabIndex:0,"data-gb-background-output":n.id,onScroll:g=>{let b=g.currentTarget;p.current=b.scrollHeight-b.scrollTop-b.clientHeight<Yb}},f.output===""?h("No output yet"):f.output),f?.truncated&&(0,ue.createElement)("p",{className:"gb-background-note"},h("Showing the last {size} of {total}",{size:Go(f.shownBytes),total:Go(f.totalBytes)})),r.failed&&(0,ue.createElement)("p",{className:"gb-background-error",role:"alert"},r.failed," ",(0,ue.createElement)("button",{type:"button",className:"gb-background-action",onClick:()=>l(g=>g+1)},h("Retry"))))))}function eg({actions:e,sessionId:t,task:n}){let[a,o]=(0,ue.useState)("idle"),[s,r]=(0,ue.useState)(""),i=async()=>{o("stopping"),r("");try{await e.stopBackgroundTask(t,n.id)}catch(c){r(c?.message||h("Could not stop the task")),o("idle")}};return(0,ue.createElement)("div",{className:"gb-background-stop"},a==="confirm"&&(0,ue.createElement)("p",null,h("Stopping ends the command. The Bot is told and may reply.")),a==="idle"&&(0,ue.createElement)("button",{type:"button",className:"gb-background-action","data-danger":"","data-gb-background-stop":n.id,onClick:()=>o("confirm")},h("Stop task")),a==="confirm"&&(0,ue.createElement)("button",{type:"button",className:"gb-background-action","data-danger":"","data-gb-background-confirm":n.id,onClick:i},h("Confirm stop")),a==="confirm"&&(0,ue.createElement)("button",{type:"button",className:"gb-background-action",onClick:()=>o("idle")},h("Cancel")),a==="stopping"&&(0,ue.createElement)("button",{type:"button",className:"gb-background-action",disabled:!0},h("Stopping\u2026")),s&&(0,ue.createElement)("p",{className:"gb-background-error",role:"alert"},s))}function tg({actions:e,sessionId:t,task:n,outputOpen:a,readOnly:o}){let s=Xr(n.kind,h),r=Zr(n,h);return(0,ue.createElement)("li",{className:"gb-background-task","data-kind":n.kind,"data-gb-background-task":n.id},(0,ue.createElement)("div",{className:"gb-background-head"},(0,ue.createElement)("span",{className:"gb-background-kind"},s),(0,ue.createElement)("span",{className:"gb-background-title"},r),n.agent&&(0,ue.createElement)("span",{className:"gb-background-agent"},n.agent),(0,ue.createElement)(Qb,{since:n.since})),n.command&&(0,ue.createElement)("section",{className:"gb-background-section"},(0,ue.createElement)("header",null,(0,ue.createElement)("h4",null,h("Command")),(0,ue.createElement)(Xb,{text:n.command,label:h("Copy command")})),(0,ue.createElement)("pre",{className:"gb-execution-code",tabIndex:0,"data-gb-background-command":n.id},n.command)),n.output&&(0,ue.createElement)(Zb,{actions:e,sessionId:t,task:n,open:a}),n.stop&&!o&&(0,ue.createElement)(eg,{key:n.id,actions:e,sessionId:t,task:n}))}function _d({sessionId:e,useWork:t,readOnly:n,actions:a}){let o=t(i=>JSON.stringify(i.background?.[e]??[])),s=(0,ue.useMemo)(()=>Qr({background:{[e]:JSON.parse(o)}},e),[o,e]),r=s.length===1;return(0,ue.createElement)(Pt,{title:h("Background tasks"),close:a.closeBackgroundTasks,closeLabel:h("Close"),wide:!0},(0,ue.createElement)("div",{className:"gb-background","data-gb-background-tasks":e},(0,ue.createElement)("p",{className:"gb-background-note",role:"status"},s.length===0?h("All background tasks have ended"):h("Replies when done")),s.length>0&&(0,ue.createElement)("ul",{className:"gb-background-list"},s.map(i=>(0,ue.createElement)(tg,{key:i.id,actions:a,sessionId:e,task:i,outputOpen:r,readOnly:n})))))}var rt=Re(Oe(),1);function ng({source:e,retry:t,navigation:n}){let a=(0,rt.useSyncExternalStore)(e.subscribe,e.read,e.read),o=(0,rt.useId)();if(!a)return null;let s=a.mode==="starting";return(0,rt.createElement)("div",{className:"gb-theme gb-runtime","data-godbot-runtime":a.mode},(0,rt.createElement)("dialog",{open:!0,className:"gb-modal","aria-labelledby":o,"aria-busy":s||void 0},(0,rt.createElement)("header",{className:"gb-modal-head"},(0,rt.createElement)("img",{className:"gb-runtime-mark",src:Va,alt:""}),(0,rt.createElement)("h2",{id:o},"Godbot \u56E2\u961F")),(0,rt.createElement)("div",{className:"gb-modal-body"},s?(0,rt.createElement)("p",{className:"gb-runtime-lead",role:"status"},(0,rt.createElement)("span",{className:"gb-runtime-spin","aria-hidden":!0}),"\u6B63\u5728\u8FDE\u63A5\u56E2\u961F\u5DE5\u4F5C\u53F0\u2026"):(0,rt.createElement)("p",{className:"gb-runtime-lead"},"\u56E2\u961F\u5DE5\u4F5C\u53F0\u6682\u65F6\u65E0\u6CD5\u6253\u5F00"),s?a.message&&(0,rt.createElement)("small",null,a.message):(0,rt.createElement)("p",{className:"gb-modal-note",role:"alert"},a.message||"\u6CA1\u6709\u6536\u5230 Godbot Host \u7684\u8FD0\u884C\u72B6\u6001\u3002"),(0,rt.createElement)("div",{className:"gb-modal-actions"},(0,rt.createElement)("button",{type:"button",onClick:n.back},"\u8FD4\u56DE dsh"),!s&&(0,rt.createElement)("button",{type:"button",className:"gb-modal-primary",onClick:t},"\u91CD\u65B0\u8FDE\u63A5")))))}function jd(e,t,n,a){let o={mode:"starting"},s=!0,r,i,c=0,l=new Set,u={read:()=>o,subscribe(b){return l.add(b),()=>l.delete(b)}};function p(b){o=b;for(let w of l)w()}let f=e.slots.inject("shell.overlay",()=>e.slots.register({name:"shell.overlay",id:"godbot-runtime",order:100},()=>(0,rt.createElement)(ng,{source:u,navigation:n,retry:g})));async function g(){clearTimeout(r),i?.(),i=void 0;let b=++c;p({mode:"starting"});try{let w=await t.snapshot();if(!s||b!==c)return;let m=w.workspaceRuntime??{mode:"unavailable",message:"\u5F53\u524D Godbot Host \u5C1A\u672A\u63D0\u4F9B\u56E2\u961F\u8FD0\u884C\u72B6\u6001\u3002"};m.mode==="embedded"?i=a(y=>{s&&p(y?{mode:"unavailable",message:y.message}:null)}):(p(m),m.mode==="starting"&&(r=setTimeout(g,1300)))}catch(w){s&&b===c&&p({mode:"unavailable",message:w.message||String(w)})}}return g(),()=>{s=!1,clearTimeout(r),i?.(),f(),l.clear()}}function zd(e,t){let n=!0;return(a,o)=>{let s=i=>i&&(a.byId[i]||a.roomsById[i]||a.agentOf[i]);if(!n)return o??a.mainBotId;n=!1;let r=a.byId[e];return r?r.sessionId??r.id??e:[e,o,t].find(s)??a.mainBotId}}var qe=Re(Oe(),1);var je=Re(Oe(),1);var $d={dailyTokens:"\u6BCF\u65E5 token",monthlyTokens:"\u6BCF\u6708 token",dailyUsd:"\u6BCF\u65E5\u4F30\u7B97\u7F8E\u5143",monthlyUsd:"\u6BCF\u6708\u4F30\u7B97\u7F8E\u5143"};function Ud({client:e,bots:t,models:n}){let[a,o]=(0,je.useState)("profile"),[s,r]=(0,je.useState)(null),[i,c]=(0,je.useState)(""),[l,u]=(0,je.useState)(!1);async function p(g,b){u(!0),c("");try{let w=await e.dispatch({action:b?"budget.configure":"budget.view",subject:g,settings:b});r(w),o(g)}catch(w){c(w.message)}finally{u(!1)}}(0,je.useEffect)(()=>{p("profile")},[e]);let f=s?.settings;return(0,je.createElement)("div",{className:"gb-card"},(0,je.createElement)("form",{className:"gb-form",onSubmit:g=>{g.preventDefault(),p(new FormData(g.currentTarget).get("subject"))}},Fe("\u9002\u7528\u8303\u56F4",(0,je.createElement)("select",{name:"subject",defaultValue:a,required:!0},(0,je.createElement)("option",{value:"profile"},"\u6574\u4E2A profile"),t.map(g=>(0,je.createElement)("option",{key:g.id,value:g.id},g.name)))),(0,je.createElement)("button",{disabled:l},"\u67E5\u770B\u7528\u91CF\u4E0E\u8BBE\u7F6E")),i&&(0,je.createElement)("p",{role:"alert",className:"gb-error"},i),f&&(0,je.createElement)("form",{key:s.subject+"-"+JSON.stringify(f),className:"gb-form",onSubmit:g=>{g.preventDefault();try{let b=new FormData(g.currentTarget),w={stops:b.get("stops")};for(let y of Object.keys($d))b.get(y)&&(w[y]=Number(b.get(y)));a==="profile"&&(w.rates=JSON.parse(b.get("rates")||"{}"));let m=n.find(y=>y.provider+"/"+y.model===b.get("backup"));m&&(w.backup={provider:m.provider,model:m.model}),p(a,w)}catch(b){c(b.message)}}},(0,je.createElement)("p",null,"UTC \u4ECA\u65E5 "+s.daily.tokens+" token \xB7 \u672C\u6708 "+s.monthly.tokens+" token \xB7 \u5DF2\u5B9A\u4EF7\u90E8\u5206\u7EA6 $"+s.monthly.estimatedUsd.toFixed(4)),(0,je.createElement)("p",null,"\u672C\u6708\u672A\u5B9A\u4EF7 "+s.monthly.unpricedCalls+" \u6B21\uFF0C\u672A\u62A5\u544A\u7528\u91CF "+s.monthly.unreported+" \u8F6E\u3002"),...(s.deferred??[]).map(g=>(0,je.createElement)("p",{key:g.id},g.status==="unknown"?"\u6295\u9012\u7ED3\u679C\u5F85\u6838\u5BF9 \xB7 "+g.sessionId:"\u5DF2\u6682\u7F13 \xB7 "+g.sessionId+" \xB7 "+g.limit+" \xB7 "+new Date(g.resetsAt).toLocaleString())),...(s.fallback??[]).map(g=>(0,je.createElement)("p",{key:g.from},g.active?g.from+" \u989D\u5EA6\u5DF2\u7528\u5C3D\uFF0C\u6B63\u5728\u4F7F\u7528 "+g.backup+"\u3002\u4E0B\u6B21\u5C1D\u8BD5\u539F\u6A21\u578B "+new Date(g.until).toLocaleString():g.recoveredAt?"\u5DF2\u6062\u590D "+g.from+" \xB7 "+new Date(g.recoveredAt).toLocaleString():"\u7B49\u5F85\u4E0B\u4E00\u6B21\u8C03\u7528\u6838\u5BF9 "+g.from)),...Object.entries($d).map(([g,b])=>(0,je.createElement)("label",{key:g,className:"gb-field"},b,(0,je.createElement)("input",{name:g,type:"number",min:0,step:g.endsWith("Usd")?"any":"1",defaultValue:f[g]??"",placeholder:"\u65E0\u9650\u5236"}))),Fe("\u8FBE\u5230\u4E0A\u9650\u65F6\u6682\u505C",(0,je.createElement)("select",{name:"stops",defaultValue:f.stops??"unattended"},(0,je.createElement)("option",{value:"unattended"},"\u65E0\u4EBA\u503C\u5B88\u7684\u65B0\u4EFB\u52A1"),(0,je.createElement)("option",{value:"all"},"\u6240\u6709\u65B0\u4EFB\u52A1"))),a==="profile"?Fe("\u6A21\u578B\u4F30\u4EF7\uFF08\u6BCF\u767E\u4E07 token \u7F8E\u5143\uFF09",(0,je.createElement)("textarea",{name:"rates",defaultValue:JSON.stringify(f.rates??{},null,2),placeholder:'{"provider/model":{"input":1,"output":2}}'})):Fe("\u786E\u8BA4\u6A21\u578B\u989D\u5EA6\u8017\u5C3D\u65F6\u4F7F\u7528",(0,je.createElement)("select",{name:"backup",defaultValue:f.backup?f.backup.provider+"/"+f.backup.model:""},(0,je.createElement)("option",{value:""},"\u7B49\u5F85\u539F\u6A21\u578B\u6062\u590D"),...n.filter(g=>!g.provider.startsWith("local-")).map(g=>{let b=g.provider+"/"+g.model;return(0,je.createElement)("option",{key:b,value:b},b)}))),(0,je.createElement)("button",{disabled:l},"\u4FDD\u5B58\u7528\u91CF\u7B56\u7565")))}var Pe=Re(Oe(),1);function Fd({client:e,team:t}){let[n,a]=(0,Pe.useState)(null),[o,s]=(0,Pe.useState)(null),[r,i]=(0,Pe.useState)(""),[c,l]=(0,Pe.useState)(!1),u=(b,w={})=>e.dispatch({action:"automation."+b,teamId:t.id,...w}),p=async()=>a(await u("list")),f=async(b,w)=>{l(!0),i(""),s(null);try{let m=await u(b,w);m.token&&s(m),await p()}catch(m){i(m.message)}finally{l(!1)}},g=(b,w,...m)=>(0,Pe.createElement)("form",{className:"gb-form",onSubmit:y=>{y.preventDefault(),c||f(b,w(new FormData(y.currentTarget)))}},...m);return(0,Pe.createElement)("details",{className:"gb-card",onToggle:b=>{b.currentTarget.open?p().catch(w=>i(w.message)):s(null)}},(0,Pe.createElement)("summary",null,"CI \u51ED\u636E"),(r||n?.listenError)&&(0,Pe.createElement)("p",{role:"alert",className:"gb-error"},r||n.listenError),n?.url&&(0,Pe.createElement)("p",null,"GODBOT_URL ",(0,Pe.createElement)("code",null,n.url)),g("grant",b=>({label:b.get("name"),scopes:b.getAll("scope"),targetId:b.get("targetId")}),Fe("\u51ED\u636E\u540D\u79F0",(0,Pe.createElement)("input",{name:"name",required:!0})),Fe("\u51ED\u636E\u6267\u884C\u76EE\u6807",(0,Pe.createElement)("select",{name:"targetId"},(0,Pe.createElement)("option",{value:""},"\u5DE5\u4F5C\u533A\u4EFB\u52A1\u548C\u5DE5\u4F5C\u6D41"),...(n?.targets??[]).map(b=>(0,Pe.createElement)("option",{key:b.id,value:b.id},(b.id.startsWith("room/")?"\u7FA4\u804A \xB7 ":"Bot \xB7 ")+b.name)))),wt(...[["run","\u6D3E\u5DE5"],["inspect","\u67E5\u770B\u4E0E\u7B49\u5F85"],["export","\u5BFC\u51FA\u8BC1\u636E"]].map(([b,w])=>(0,Pe.createElement)("label",{key:b},(0,Pe.createElement)("input",{type:"checkbox",name:"scope",value:b,defaultChecked:!0}),w))),(0,Pe.createElement)("button",{type:"submit",disabled:c},"\u7B7E\u53D1\u51ED\u636E")),...(n?.grants??[]).filter(b=>!b.revoked).map(b=>(0,Pe.createElement)("div",{key:b.id,className:"gb-row"},(0,Pe.createElement)("span",null,b.label+" \xB7 "+b.scopes.join(", ")),Be("\u64A4\u9500",()=>{f("revoke",{id:b.id})},{disabled:c}))),...(n?.reviews??[]).map(b=>(0,Pe.createElement)("section",{key:b.taskId},(0,Pe.createElement)("h4",null,b.title+" \xB7 "+b.targetId+" \xB7 R"+b.revision),(0,Pe.createElement)("pre",null,b.evidence),g("fullReview",w=>({runId:b.runId,taskId:b.taskId,revision:b.revision,...Object.fromEntries(w)}),Fe("\u5904\u7406\u51B3\u5B9A",(0,Pe.createElement)("select",{name:"decision"},(0,Pe.createElement)("option",{value:"accept"},"\u9A8C\u6536\u672C\u9879\u7ED3\u679C"),(0,Pe.createElement)("option",{value:"rework"},"\u9000\u56DE\u5E76\u91CD\u65B0\u6267\u884C\u6574\u6B21\u4EFB\u52A1"))),Fe("\u9A8C\u6536\u610F\u89C1",(0,Pe.createElement)("input",{name:"evidence",required:!0})),(0,Pe.createElement)("button",{type:"submit",disabled:c},"\u63D0\u4EA4\u9A8C\u6536")))),Be("\u5237\u65B0 CI \u72B6\u6001",()=>{p().catch(b=>i(b.message))}),o&&(0,Pe.createElement)("div",{role:"status"},(0,Pe.createElement)("p",null,"\u5C06\u4EE5\u4E0B\u51ED\u636E\u4FDD\u5B58\u5230 GODBOT_TOKEN_FILE\u3002\u4EC5\u663E\u793A\u4E00\u6B21\u3002"),(0,Pe.createElement)("code",null,o.url),(0,Pe.createElement)("pre",{"data-sensitive":!0},o.token),Be("\u5DF2\u4FDD\u5B58",()=>s(null))))}var H=Re(Oe(),1);var Xe=Re(Oe(),1);function go(e,t){if(typeof e!="string"||!e.trim())throw new Error(t+" is required");return e.trim()}function og(e,t){if(!Array.isArray(e.nodes)||!e.nodes.length)throw new Error("A workflow needs at least one node");if(!Array.isArray(e.edges))throw new Error("Workflow edges must be an array");let n=new Map,a=new Map,o=e.nodes.map(c=>{let l=go(c?.id,"Node ID");if(n.has(l))throw new Error("Duplicate workflow node ID");if(n.set(l,[]),a.set(l,[]),!t.has(c.ownerId))throw new Error("Workflow node owner does not belong to this team");let u=c.join??"all";if(!["all","any"].includes(u))throw new Error("Workflow join must be all or any");return{id:l,ownerId:c.ownerId,title:go(c.title,"Node title"),criteria:go(c.criteria,"Acceptance criteria"),join:u}}),s=e.edges.map(c=>{if(!c||!n.has(c.to)||!a.has(c.from))throw new Error("Workflow edge references an unknown node");if(c.from===c.to)throw new Error("A workflow node cannot depend on itself");let l=n.get(c.to);if(l.some(b=>b.from===c.from))throw new Error("Duplicate workflow edge");let{from:u,to:p,when:f}=c;if(!["accepted","contains","not-contains"].includes(f))throw new Error("Unknown workflow edge condition");if(f!=="accepted"&&(typeof c.value!="string"||!c.value.trim()))throw new Error("A text condition needs a value");let g=f==="accepted"?{from:u,to:p,when:f}:{from:u,to:p,when:f,value:c.value};return l.push(g),a.get(u).push(p),g}),r=new Map(o.map(c=>[c.id,n.get(c.id).length])),i=o.filter(c=>!r.get(c.id)).map(c=>c.id);for(let c of i)for(let l of a.get(c))r.set(l,r.get(l)-1),r.get(l)||i.push(l);if(i.length!==o.length)throw new Error("Workflow dependencies contain a cycle");return{name:go(e.name,"Workflow name"),nodes:o,edges:s,incoming:n,order:i}}function qd(e,t){let{name:n,nodes:a,edges:o}=og(e,t);return{name:n,nodes:a,edges:o}}var Wd="godbot-workflows/v1";function ka(e,t,n=a=>a){return{name:n(e.name),nodes:e.nodes.map(({id:a,title:o,criteria:s,ownerId:r,join:i})=>{let c=t.get(r);if(!c)throw new Error("\u8BF7\u9009\u62E9\u6BCF\u4E2A\u5DE5\u4F5C\u6D41\u8282\u70B9\u7684\u8D1F\u8D23\u4EBA\u3002");return{id:a,title:n(o),criteria:n(s),ownerId:c,join:i}}),edges:e.edges.map(({from:a,to:o,when:s,value:r})=>s==="accepted"?{from:a,to:o,when:s}:{from:a,to:o,when:s,value:n(r)})}}function Gd(e,t){let n=new Set(e.nodes.map(s=>s.ownerId)),a=new Map,o=[];for(let s of t){if(!n.has(s.id))continue;let r="bot-"+o.length;a.set(s.id,r),o.push({ref:r,name:s.name})}return{format:Wd,bots:o,workflows:[ka(e,a)]}}function Vd(e){let t=JSON.parse(e);if(![Wd,"godbot-team/v1"].includes(t?.format))throw new Error("\u8BF7\u9009\u62E9 Godbot \u5DE5\u4F5C\u6D41\u6216\u56E2\u961F\u6A21\u677F\u6587\u4EF6\u3002");if(!Array.isArray(t.bots)||!t.bots.length||t.bots.length>256)throw new Error("\u6A21\u677F\u7F3A\u5C11\u6709\u6548\u7684\u6210\u5458\u6E05\u5355\u3002");let n=new Set,a=t.bots.map(({ref:o,name:s})=>{if(typeof o!="string"||!/^[a-z][a-z0-9-]{0,45}$/.test(o)||n.has(o)||typeof s!="string"||!s.trim())throw new Error("\u6A21\u677F\u5305\u542B\u91CD\u590D\u6216\u65E0\u6548\u7684\u6210\u5458\u3002");return n.add(o),{ref:o,name:s}});if(!Array.isArray(t.workflows)||!t.workflows.length||t.workflows.length>100)throw new Error("\u8BF7\u9009\u62E9\u5305\u542B\u5DE5\u4F5C\u6D41\u7684\u6A21\u677F\u6587\u4EF6\u3002");return{bots:a,workflows:t.workflows.map(o=>qd(o,n))}}function ag(e,t){let n=Gd(e,t),a=URL.createObjectURL(new Blob([JSON.stringify(n,null,2)],{type:"application/json"})),o=document.createElement("a");o.href=a,o.download="godbot-workflow.json",o.click(),setTimeout(()=>URL.revokeObjectURL(a),1e3)}function Hd({teamId:e,bots:t,workflow:n,client:a,onImported:o}){let[s,r]=(0,Xe.useState)(null),[i,c]=(0,Xe.useState)(0),[l,u]=(0,Xe.useState)(new Map),[p,f]=(0,Xe.useState)(""),[g,b]=(0,Xe.useState)(!1),w=(0,Xe.useRef)(0),m=(0,Xe.useRef)(!1),y=(0,Xe.useRef)(null);(0,Xe.useEffect)(()=>()=>{w.current++},[e]);let x=s?.workflows[i],S=new Set(x?.nodes.map(A=>A.ownerId)),I=s?.bots.filter(A=>S.has(A.ref))??[];async function C(A){let j=++w.current;if(f(""),r(null),!!A)try{if(A.size>4e6)throw new Error("\u6A21\u677F\u6587\u4EF6\u8D85\u8FC7 4 MB\u3002");let U=Vd(await A.text());if(j!==w.current)return;r(U),c(0),u(new Map(U.bots.map(W=>[W.ref,t.find(J=>J.name===W.name)?.id??""]))),y.current=null}catch(U){j===w.current&&f(U.message)}}async function B(){if(m.current)return;let A=w.current;m.current=!0,b(!0),f("");try{let j=ka(x,l),U=JSON.stringify([e,j]);y.current?.key!==U&&(y.current={key:U,id:crypto.randomUUID()});let W=await a.dispatch({action:"workflow.save",teamId:e,...j,requestId:y.current.id});if(A!==w.current)return;await o(W),A===w.current&&r(null)}catch(j){A===w.current&&f(j.message)}finally{m.current=!1,A===w.current&&b(!1)}}return(0,Xe.createElement)("div",{className:"gb-stack"},wt(n&&Be("\u5BFC\u51FA\u5DE5\u4F5C\u6D41\u6A21\u677F",()=>{try{ag(n,t),f("")}catch(A){f(A.message)}}),(0,Xe.createElement)("label",{className:"gb-workflow-file"},"\u5BFC\u5165\u5DE5\u4F5C\u6D41\u6A21\u677F",(0,Xe.createElement)("input",{type:"file",accept:".json,application/json",disabled:g,onChange:A=>{let j=A.target.files[0];A.target.value="",C(j)}}))),x&&(0,Xe.createElement)("section",{className:"gb-card gb-form","aria-label":"\u5DE5\u4F5C\u6D41\u6A21\u677F\u9884\u89C8"},(0,Xe.createElement)("h3",null,"\u5BFC\u5165\u5DE5\u4F5C\u6D41"),s.workflows.length>1?Fe("\u9009\u62E9\u6A21\u677F\u4E2D\u7684\u5DE5\u4F5C\u6D41",(0,Xe.createElement)("select",{value:i,disabled:g,onChange:A=>c(Number(A.target.value))},s.workflows.map((A,j)=>At(String(j),A.name)))):(0,Xe.createElement)("strong",null,x.name),(0,Xe.createElement)("p",null,x.nodes.length+" \u4E2A\u8282\u70B9 \xB7 "+x.edges.length+" \u6761\u8FDE\u7EBF"),I.map(A=>(0,Xe.createElement)("label",{key:A.ref,className:"gb-field"},(0,Xe.createElement)("span",null,A.name+" \u5BF9\u5E94\u7684 Bot"),(0,Xe.createElement)("select",{value:l.get(A.ref)??"",disabled:g,onChange:j=>{let U=j.target.value;u(W=>new Map(W).set(A.ref,U))}},At("","\u9009\u62E9\u8D1F\u8D23 Bot"),t.map(j=>At(j.id,j.name))))),wt(Be("\u4FDD\u5B58\u5BFC\u5165\u7684\u5DE5\u4F5C\u6D41",B,{className:"gb-primary",disabled:g||I.some(A=>!l.get(A.ref))}),Be("\u53D6\u6D88\u5BFC\u5165",()=>{r(null),f("")},{disabled:g}))),p&&(0,Xe.createElement)("p",{role:"alert",className:"gb-error"},p))}var Kd=`.gb-workflows { margin-block-end: 14px; }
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
`;var Na={accepted:"\u9A8C\u6536\u901A\u8FC7",contains:"\u9A8C\u6536\u8BC1\u636E\u5305\u542B","not-contains":"\u9A8C\u6536\u8BC1\u636E\u4E0D\u5305\u542B"},rg={all:"\u5168\u90E8\u6761\u4EF6\u6EE1\u8DB3",any:"\u4EFB\u4E00\u6761\u4EF6\u6EE1\u8DB3"},fo={pending:"\u5F85\u6D3E\u5DE5",skipped:"\u5DF2\u8DF3\u8FC7","needs-review":"\u5F85\u9A8C\u6536",running:"\u8FD0\u884C\u4E2D",completed:"\u5DF2\u5B8C\u6210"},vn=()=>({from:"",to:"",when:"accepted",value:""}),ho=156,Mn=58,Dn=72,Sa=34,mo=24;function ig(e,t){let n=new Map(e.map(p=>[p.id,[]])),a=new Map(e.map(p=>[p.id,0])),o=new Map(e.map(p=>[p.id,0]));for(let p of t)n.get(p.from).push(p.to),a.set(p.to,a.get(p.to)+1);let s=e.filter(p=>!a.get(p.id)).map(p=>p.id);for(let p of s)for(let f of n.get(p))o.set(f,Math.max(o.get(f),o.get(p)+1)),a.set(f,a.get(f)-1),a.get(f)||s.push(f);let r=[];for(let p of e)(r[o.get(p.id)]??=[]).push(p);let i=Math.max(1,...r.map(p=>p.length)),c=new Map;for(let p of t)o.get(p.to)>o.get(p.from)+1&&c.set(p,14+c.size*12);let l=mo+c.size*12,u=new Map;return r.forEach((p,f)=>{p.forEach((g,b)=>u.set(g.id,{x:mo+f*(ho+Dn),y:l+(b+(i-p.length)/2)*(Mn+Sa)}))}),{positions:u,lanes:c,width:mo*2+Math.max(1,r.length)*(ho+Dn)-Dn,height:mo+l+i*(Mn+Sa)-Sa}}function lg(e,t,n){if(!e.some(o=>o.id===n.from)||!e.some(o=>o.id===n.to))return"\u8BF7\u9009\u62E9\u8FDE\u7EBF\u7684\u8D77\u70B9\u548C\u7EC8\u70B9\u3002";if(n.from===n.to)return"\u8D77\u70B9\u548C\u7EC8\u70B9\u4E0D\u80FD\u662F\u540C\u4E00\u8282\u70B9\u3002";if(t.some(o=>o.from===n.from&&o.to===n.to))return"\u8FD9\u4E24\u4E2A\u8282\u70B9\u4E4B\u95F4\u5DF2\u6709\u8FDE\u7EBF\u3002";if(n.when!=="accepted"&&!n.value.trim())return"\u8BF7\u8F93\u5165\u8981\u5339\u914D\u7684\u9A8C\u6536\u8BC1\u636E\u6587\u672C\u3002";let a=new Set([n.to]);for(let o of a){if(o===n.from)return"\u6B64\u8FDE\u7EBF\u4F1A\u5F62\u6210\u5FAA\u73AF\uFF0C\u8BF7\u66F4\u6362\u8282\u70B9\u3002";for(let s of t)s.from===o&&a.add(s.to)}return""}function Jd({nodes:e,edges:t,bots:n,selected:a,picking:o,onNode:s,onEdge:r,disabled:i,execution:c}){let{positions:l,lanes:u,width:p,height:f}=(0,H.useMemo)(()=>ig(e,t),[e,t]),g="gb-arrow-"+(0,H.useId)().replace(/[^a-zA-Z0-9_-]/g,"");return e.length?(0,H.createElement)("div",{className:"gb-flow-scroll",role:"group","aria-label":c?"\u672C\u6B21\u8FD0\u884C\u7684\u8282\u70B9\u56FE":"\u5DE5\u4F5C\u6D41\u8282\u70B9\u56FE",tabIndex:0},(0,H.createElement)("div",{className:"gb-flow-canvas",style:{width:p,height:f}},(0,H.createElement)("svg",{className:"gb-flow-wires",width:p,height:f,"aria-hidden":!0},(0,H.createElement)("defs",null,(0,H.createElement)("marker",{id:g,markerWidth:8,markerHeight:8,refX:7,refY:4,orient:"auto"},(0,H.createElement)("path",{d:"M0,0 L8,4 L0,8 z",fill:"var(--bt-ink-2)"}))),t.map((b,w)=>{let m=l.get(b.from),y=l.get(b.to),x=m.x+ho,S=m.y+Mn/2,I=y.x-3,C=y.y+Mn/2,B=u.get(b),A=B===void 0?`M ${x} ${S} C ${x+Dn/2} ${S}, ${I-Dn/2} ${C}, ${I} ${C}`:`M ${x} ${S} H ${x+12} V ${B} H ${I-12} V ${C} H ${I}`;return(0,H.createElement)("g",{key:b.from+"/"+b.to},(0,H.createElement)("path",{d:A,fill:"none",stroke:"var(--bt-ink-2)",strokeWidth:1.7,strokeDasharray:b.when==="accepted"?void 0:"5 4",markerEnd:"url(#"+g+")"}),(0,H.createElement)("path",{d:A,fill:"none",stroke:"transparent",strokeWidth:14,className:"gb-flow-hit",style:c?{cursor:"default"}:void 0,onClick:()=>{i||r?.(w)}},(0,H.createElement)("title",null,Na[b.when]+(b.value?" \xB7 "+b.value:""))))})),e.map(b=>{let w=l.get(b.id),m=c?.get(b.id),y=b.title||"\u672A\u547D\u540D\u8282\u70B9",x=c?fo[m?.status]||Tn(m?.status):n.find(S=>S.id===b.ownerId)?.name??"\u5F85\u6307\u5B9A\u8D1F\u8D23\u4EBA";return Be((0,H.createElement)("span",null,(0,H.createElement)("strong",null,y),(0,H.createElement)("small",null,x)),()=>s(b.id),{key:b.id,className:"gb-flow-node",style:{left:w.x,top:w.y,width:ho,height:Mn},"aria-label":c?"\u67E5\u770B\u8282\u70B9\u4EFB\u52A1 "+y+" \xB7 "+x:(o?"\u8FDE\u63A5\u5230 ":"\u9009\u62E9\u8282\u70B9 ")+y,"aria-pressed":c?void 0:a===b.id,"data-run-status":m?.status,disabled:i||o===b.id||c&&!m?.taskId})}))):Zt("\u6DFB\u52A0\u7B2C\u4E00\u4E2A\u8282\u70B9\uFF0C\u6307\u5B9A\u8D1F\u8D23 Bot\u548C\u9A8C\u6536\u6807\u51C6\u3002")}function cg({runs:e,workflow:t,tasks:n,onTask:a,activeId:o,onSelect:s}){let r=e.filter(u=>u.workflowId===t.id),i=r.find(u=>u.id===o)??r[0],c=new Set(n.map(u=>u.id)),l=new Map(i?.nodes.map(u=>[u.nodeId,{status:u.status,taskId:c.has(u.taskId)?u.taskId:null}]));return(0,H.createElement)("section",{className:"gb-stack gb-flow-history","aria-label":"\u5DE5\u4F5C\u6D41\u8FD0\u884C\u8BB0\u5F55"},(0,H.createElement)("h3",null,"\u8FD0\u884C\u8BB0\u5F55"),r.length?(0,H.createElement)(H.Fragment,null,Fe("\u9009\u62E9\u8FD0\u884C\u8BB0\u5F55",(0,H.createElement)("select",{value:i.id,onChange:u=>s(u.target.value)},r.map(u=>At(u.id,(Zn(u.createdAt)||u.id.slice(0,8))+" \xB7 v"+u.workflowRevision+" \xB7 "+(fo[u.status]||Tn(u.status)))))),(0,H.createElement)("div",{key:"details",className:"gb-stack"},wt(Zo(i.status,fo[i.status]||Tn(i.status)),(0,H.createElement)("small",null,i.id)),i.definition&&(0,H.createElement)("details",{className:"gb-flow-run-graph"},(0,H.createElement)("summary",null,"\u672C\u6B21\u8FD0\u884C\u7684\u6D41\u7A0B\u56FE"),(0,H.createElement)("small",null,i.name+" \xB7 v"+i.workflowRevision),(0,H.createElement)(Jd,{nodes:i.definition.nodes,edges:i.definition.edges,execution:l,onNode:u=>a(l.get(u).taskId)})),(0,H.createElement)("ul",{className:"gb-flow-run-nodes"},i.nodes.map(u=>{let p=n.find(g=>g.id===u.taskId),f=u.title||p?.title||t.nodes.find(g=>g.id===u.nodeId)?.title||u.nodeId;return(0,H.createElement)("li",{key:u.nodeId},(0,H.createElement)("span",null,f),Zo(u.status,fo[u.status]||Tn(u.status)),u.taskId&&Be("\u67E5\u770B\u4EFB\u52A1",()=>a(u.taskId),{"aria-label":"\u67E5\u770B\u4EFB\u52A1 "+f,disabled:!p}))})))):Zt("\u8FD9\u4E2A\u5DE5\u4F5C\u6D41\u8FD8\u6CA1\u6709\u8FD0\u884C\u8BB0\u5F55\u3002"))}function Yd({workspace:e,bots:t,tasks:n,client:a,refresh:o,readOnly:s,onTask:r,focusWorkflowId:i,focusRunId:c,onLocate:l}){let[u,p]=(0,H.useState)(null),[f,g]=(0,H.useState)(null),[b,w]=(0,H.useState)(!1),[m,y]=(0,H.useState)(""),[x,S]=(0,H.useState)(vn),[I,C]=(0,H.useState)(null),[B,A]=(0,H.useState)(""),[j,U]=(0,H.useState)(null),[W,J]=(0,H.useState)(!1),[ne,F]=(0,H.useState)(""),[ae,ye]=(0,H.useState)(""),[oe,he]=(0,H.useState)(""),[Me,Ae]=(0,H.useState)(c??""),[Ze,De]=(0,H.useState)(0),[et]=(0,H.useState)(()=>{try{return qt(window.sessionStorage)}catch{return qt()}}),me=(0,H.useRef)(!1),Se=(0,H.useRef)(!1),ze=(0,H.useRef)(0),P=(0,H.useRef)(!1),T=e.id;(0,H.useEffect)(()=>(me.current=!0,()=>{me.current=!1}),[]),(0,H.useEffect)(()=>{let $=!0,fe;async function Qe(){let at=ze.current;try{let tt=await a.dispatch({action:"workflow.list",teamId:T});if(!$||at!==ze.current)return;p(tt),g(Ot=>Ot??tt.workflows.find(bt=>bt.id===i)??tt.workflows[0]??null),ye("")}catch(tt){$&&at===ze.current&&ye(tt.message||String(tt))}finally{$&&(fe=setTimeout(Qe,document.hidden?3e4:3500))}}return Qe(),()=>{$=!1,clearTimeout(fe)}},[a,T,Ze,i]);let k=u?.workflows.find($=>$.id===f?.id),N=b?f:k??f??u?.workflows[0],M=N?.nodes.find($=>$.id===m)??N?.nodes[0],z=W||s;function ee(){ze.current++,De($=>$+1)}P.current=b&&(f.id||f.name||f.nodes.length);function ie($){y($?.nodes[0]?.id??""),S(vn()),C(null),A(""),U(null),F(""),he(""),Ae("")}function we($){let fe=$?u.workflows.find(Qe=>Qe.id===$):{name:"",nodes:[],edges:[]};g(fe),w(!$),ie(fe),$&&l?.($)}function K($){if(b&&(f.id||f.name||f.nodes.length))return U({id:$});we($)}function L($){z||(w(!0),g({...N,...$}),F(""),he(""))}function G(){let $="node-"+crypto.randomUUID(),fe={id:$,title:"\u8282\u70B9 "+(N.nodes.length+1),ownerId:t.find(Qe=>Qe.id===e.leadId)?.id??t[0]?.id??"",criteria:"",join:"all"};L({nodes:[...N.nodes,fe]}),y($),A("")}function $e($){L({nodes:N.nodes.map(fe=>fe.id===M.id?{...fe,...$}:fe)})}function _e(){let $=N.nodes.filter(fe=>fe.id!==M.id);L({nodes:$,edges:N.edges.filter(fe=>fe.from!==M.id&&fe.to!==M.id)}),y($[0]?.id??""),Ue()}function Ue(){S(vn()),C(null),A("")}function ge($){b||L({});let fe=N.edges[$];S({...vn(),...fe}),C($),A(""),F("")}function Le($){B?(S({...vn(),from:B,to:$}),A(""),F("")):y($)}function We(){let $=N.edges.filter((bt,St)=>St!==I),fe=lg(N.nodes,$,x);if(fe)return F(fe);let{from:Qe,to:at,when:tt}=x,Ot={from:Qe,to:at,when:tt,...tt==="accepted"?{}:{value:x.value.trim()}};L({edges:I===null?[...$,Ot]:N.edges.map((bt,St)=>St===I?Ot:bt)}),Ue()}async function nn($,fe,Qe){if(!Se.current){Se.current=!0,J(!0),he(""),F("");try{let at={action:$,teamId:T,...fe},tt=await et.begin(at),Ot=await a.dispatch({...at,requestId:tt.id});if(et.complete(tt),!me.current)return;Qe(Ot),ee(),o()}catch(at){me.current&&(F(at.message||String(at)),ee())}finally{Se.current=!1,me.current&&J(!1)}}}function wo(){if(!N.name.trim())return F("\u8BF7\u8F93\u5165\u5DE5\u4F5C\u6D41\u540D\u79F0\u3002");if(!N.nodes.length)return F("\u8BF7\u81F3\u5C11\u6DFB\u52A0\u4E00\u4E2A\u8282\u70B9\u3002");let $=N.nodes.find(bt=>!bt.title.trim()||!bt.criteria.trim()||!t.some(St=>St.id===bt.ownerId));if($)return y($.id),F("\u8BF7\u586B\u5199\u6240\u9009\u8282\u70B9\u7684\u540D\u79F0\u3001\u8D1F\u8D23\u4EBA\u548C\u9A8C\u6536\u6807\u51C6\u3002");if(x.from||x.to||I!==null)return F("\u8BF7\u5148\u5E94\u7528\u6216\u53D6\u6D88\u6B63\u5728\u7F16\u8F91\u7684\u8FDE\u7EBF\u3002");let{id:fe,revision:Qe,name:at,nodes:tt,edges:Ot}=N;nn("workflow.save",{...fe?{id:fe,expectedRevision:Qe}:{},name:at.trim(),nodes:tt,edges:Ot},bt=>{g(bt),p(St=>({workflows:[bt,...(St?.workflows??[]).filter(Dt=>Dt.id!==bt.id)],runs:St?.runs??[]})),w(!1),he("\u5DF2\u4FDD\u5B58\u5DE5\u4F5C\u6D41 v"+bt.revision),l?.(bt.id)})}function xo(){let{id:$,revision:fe}=N;nn("workflow.run",{id:$,expectedRevision:fe},Qe=>{p(at=>({workflows:at.workflows,runs:[Qe,...at.runs.filter(tt=>tt.id!==Qe.id)]})),Ae(Qe.id),he("\u5DF2\u542F\u52A8\u5DE5\u4F5C\u6D41 v"+fe),l?.($,Qe.id)})}function on($){p(fe=>({workflows:[$,...(fe?.workflows??[]).filter(Qe=>Qe.id!==$.id)],runs:fe?.runs??[]})),P.current||Se.current?U({id:$.id}):(g($),w(!1),ie($),l?.($.id)),ee()}let Nt={disabled:z},an=()=>[At("","\u8BF7\u9009\u62E9"),...N.nodes.map($=>At($.id,$.title||"\u672A\u547D\u540D\u8282\u70B9"))],jn=b&&k&&k.revision!==N.revision;function ht($,fe){b||L({}),S({...x,[$]:fe}),F(""),A("")}return(0,H.createElement)("section",{className:"gb-section gb-stack gb-workflows","aria-label":"\u5DE5\u4F5C\u6D41"},(0,H.createElement)("style",null,Kd),(0,H.createElement)("div",{className:"gb-sectionhead"},(0,H.createElement)("h2",null,"\u5DE5\u4F5C\u6D41"),wt(Be("\u65B0\u5EFA\u5DE5\u4F5C\u6D41",()=>K(""),{disabled:z||!u||!t.length}),N?.id&&Be("\u8FD0\u884C\u5DE5\u4F5C\u6D41",xo,{className:"gb-primary",disabled:z||b||!!x.from||!!x.to}))),(0,H.createElement)("fieldset",{className:"gb-flow-files",disabled:z},(0,H.createElement)(Hd,{teamId:T,bots:t,workflow:u?.workflows.find($=>$.id===N?.id),client:a,onImported:on})),ae&&(0,H.createElement)("div",{className:"gb-alert",role:"alert"},ae," ",Be("\u91CD\u65B0\u52A0\u8F7D",ee)),!u&&!ae&&Zt("\u6B63\u5728\u8BFB\u53D6\u5DE5\u4F5C\u6D41\u2026"),u&&!N&&Zt(t.length?"\u8FD8\u6CA1\u6709\u4FDD\u5B58\u7684\u5DE5\u4F5C\u6D41\u3002":"\u5728 Bot \u8BBE\u7F6E\u4E2D\u521B\u5EFA Bot \u540E\u5373\u53EF\u5206\u914D\u5DE5\u4F5C\u6D41\u8282\u70B9\u3002"),u?.workflows.length>0&&Fe("\u9009\u62E9\u5DE5\u4F5C\u6D41",(0,H.createElement)("select",{value:N?.id||"",disabled:W,onChange:$=>K($.target.value)},!N?.id&&At("","\u65B0\u5DE5\u4F5C\u6D41"),u.workflows.map($=>At($.id,$.name)))),j&&(0,H.createElement)("div",{className:"gb-alert",role:"alert"},"\u653E\u5F03\u672A\u4FDD\u5B58\u7684\u66F4\u6539\uFF1F",wt(Be("\u653E\u5F03\u66F4\u6539",()=>we(j.id)),Be("\u7EE7\u7EED\u7F16\u8F91",()=>U(null)))),N&&(0,H.createElement)("div",{className:"gb-stack"},Fe("\u5DE5\u4F5C\u6D41\u540D\u79F0",(0,H.createElement)("input",{...Nt,value:N.name,onChange:$=>L({name:$.target.value})})),(0,H.createElement)("div",{className:"gb-sectionhead"},(0,H.createElement)("h3",null,"\u8282\u70B9\u4E0E\u8FDE\u7EBF"),Be("\u6DFB\u52A0\u8282\u70B9",G,{disabled:z||!t.length})),B&&wt((0,H.createElement)("p",{role:"status"},"\u8BF7\u9009\u62E9\u8FDE\u7EBF\u7684\u7EC8\u70B9\u8282\u70B9\u3002"),Be("\u53D6\u6D88\u9009\u62E9",Ue)),(0,H.createElement)(Jd,{nodes:N.nodes,edges:N.edges,selected:M?.id,bots:t,picking:B,onNode:Le,onEdge:ge,disabled:W}),M&&(0,H.createElement)("div",{className:"gb-flow-panel"},Fe("\u8282\u70B9\u540D\u79F0",(0,H.createElement)("input",{...Nt,value:M.title,onChange:$=>$e({title:$.target.value})})),Fe("\u8D1F\u8D23\u4EBA",(0,H.createElement)("select",{...Nt,value:M.ownerId,onChange:$=>$e({ownerId:$.target.value})},t.map($=>At($.id,$.name)))),Fe("\u9A8C\u6536\u6807\u51C6",(0,H.createElement)("textarea",{...Nt,value:M.criteria,rows:2,onChange:$=>$e({criteria:$.target.value})})),Fe("\u6C47\u5408\u6761\u4EF6",(0,H.createElement)("select",{...Nt,value:M.join??"all",onChange:$=>$e({join:$.target.value})},Object.entries(rg).map(([$,fe])=>At($,fe)))),wt(Be("\u4ECE\u6B64\u8282\u70B9\u8FDE\u7EBF",()=>{b||L({}),Ue(),A(M.id),S({...vn(),from:M.id})},{disabled:z||N.nodes.length<2}),Be("\u5220\u9664\u8282\u70B9",_e,{disabled:z,className:"gb-danger"}))),N.nodes.length>1&&(0,H.createElement)("div",{className:"gb-stack gb-flow-links"},(0,H.createElement)("h3",null,"\u8FDE\u7EBF"),N.edges.length>0&&(0,H.createElement)("ul",{className:"gb-flow-edge-list"},N.edges.map(($,fe)=>{let Qe=at=>N.nodes.find(tt=>tt.id===at)?.title||"\u672A\u547D\u540D\u8282\u70B9";return(0,H.createElement)("li",{key:$.from+"/"+$.to},Be(Qe($.from)+" \u2192 "+Qe($.to)+" \xB7 "+Na[$.when]+($.value?" "+$.value:""),()=>ge(fe),{disabled:z,"aria-pressed":I===fe}))})),(0,H.createElement)("div",{className:"gb-flow-panel"},Fe("\u8D77\u70B9",(0,H.createElement)("select",{...Nt,value:x.from,onChange:$=>ht("from",$.target.value)},an())),Fe("\u7EC8\u70B9",(0,H.createElement)("select",{...Nt,value:x.to,onChange:$=>ht("to",$.target.value)},an())),Fe("\u8FDE\u7EBF\u6761\u4EF6",(0,H.createElement)("select",{...Nt,value:x.when,onChange:$=>ht("when",$.target.value)},Object.entries(Na).map(([$,fe])=>At($,fe)))),x.when!=="accepted"&&Fe("\u5339\u914D\u6587\u672C",(0,H.createElement)("input",{...Nt,value:x.value,onChange:$=>ht("value",$.target.value)})),wt(Be(I===null?"\u6DFB\u52A0\u8FDE\u7EBF":"\u66F4\u65B0\u8FDE\u7EBF",We,{disabled:z||!x.from||!x.to}),I!==null&&Be("\u5220\u9664\u8FDE\u7EBF",()=>{L({edges:N.edges.filter(($,fe)=>fe!==I)}),Ue()},{disabled:z}),(I!==null||x.from||x.to)&&Be("\u53D6\u6D88\u8FDE\u7EBF\u7F16\u8F91",Ue,{disabled:W})))),jn&&(0,H.createElement)("div",{className:"gb-alert",role:"alert"},"\u5DE5\u4F5C\u6D41\u5DF2\u88AB\u66F4\u65B0\u3002",Be("\u8F7D\u5165\u6700\u65B0\u7248\u672C",()=>K(k.id))),ne&&(0,H.createElement)("p",{className:"gb-alert",role:"alert"},ne),oe&&(0,H.createElement)("p",{role:"status"},oe),b&&wt(Be("\u4FDD\u5B58\u5DE5\u4F5C\u6D41",wo,{className:"gb-primary",disabled:z||jn}),N.id&&Be("\u64A4\u9500\u66F4\u6539",()=>we(N.id),{disabled:W})),N.id&&!b&&(0,H.createElement)("details",null,(0,H.createElement)("summary",null,"\u4ECE CI \u8FD0\u884C \xB7 v"+N.revision),(0,H.createElement)("code",{className:"gb-flow-command"},"godbot run --workflow "+N.id+" --revision "+N.revision+" --wait")),N.id&&(0,H.createElement)(cg,{key:N.id,runs:u?.runs??[],workflow:N,tasks:n,activeId:Me,onTask:r,onSelect:$=>{Ae($),l?.(N.id,$)}})))}var Je=Re(Oe(),1);var dg={none:"\u672A\u5171\u4EAB",view:"\u67E5\u770B",chat:"\u804A\u5929\u548C\u4E0A\u4F20",manage:"\u7BA1\u7406\u4E0E\u5BA1\u6279"};function Qd({team:e,client:t}){let[n,a]=(0,Je.useState)(null),[o,s]=(0,Je.useState)(""),[r,i]=(0,Je.useState)(""),[c,l]=(0,Je.useState)(!1),u=(b,w={})=>t.dispatch({action:"automation.people."+b,teamId:e.id,...w});async function p(){a(await u("list"))}async function f(b,w){l(!0),i(""),s("");try{let m=await u(b,w);m.url&&s(m.url),await p()}catch(m){i(m.message)}finally{l(!1)}}let g=b=>(0,Je.createElement)("form",{key:b.id+JSON.stringify(b.permissions),className:"gb-form",onSubmit:w=>{w.preventDefault();let m=new FormData(w.currentTarget),y=[...m].filter(([x,S])=>x!=="oidcEmail"&&S!=="none");f("permissions",{id:b.id,revision:b.revision??0,permissions:Object.fromEntries(y),...n.sso?{oidcEmail:m.get("oidcEmail")}:{}})}},(0,Je.createElement)("h4",null,b.name),...n.resources.map(w=>Fe(w.name+" \xB7 "+{native:"\u539F\u751F",bot:"Bot",room:"\u7FA4"}[w.kind],(0,Je.createElement)("select",{name:w.id,defaultValue:b.permissions[w.id]||"none"},...Object.entries(dg).map(([m,y])=>(0,Je.createElement)("option",{key:m,value:m},y))))),(0,Je.createElement)("button",{type:"submit",disabled:c},"\u4FDD\u5B58\u6743\u9650"),n.sso&&Fe("\u7EC4\u7EC7\u8D26\u53F7\u90AE\u7BB1",(0,Je.createElement)("input",{type:"email",name:"oidcEmail",defaultValue:b.oidcEmail??""})),Be("\u751F\u6210\u65B0\u8BBE\u5907\u9080\u8BF7",()=>{f("invite",{id:b.id})},{disabled:c}),Be("\u64A4\u9500\u8BE5\u7528\u6237",()=>{f("revoke",{id:b.id})},{disabled:c}));return(0,Je.createElement)("details",{className:"gb-card",onToggle:b=>{b.currentTarget.open?p().catch(w=>i(w.message)):s("")}},(0,Je.createElement)("summary",null,"\u591A\u4EBA\u5171\u4EAB\u4E0E\u5BA1\u8BA1"),(0,Je.createElement)("p",null,"\u6309\u4EBA\u9009\u62E9\u53EF\u89C1\u4F1A\u8BDD\u3002\u5171\u4EAB\u540E\uFF0C\u8BE5\u4F1A\u8BDD\u5DF2\u6709\u7684\u6D88\u606F\u3001\u4EFB\u52A1\u8BC1\u636E\u548C\u9644\u4EF6\u4E5F\u53EF\u8BFB\u53D6\u3002"),r&&(0,Je.createElement)("p",{role:"alert",className:"gb-error"},r),(0,Je.createElement)("form",{className:"gb-form",onSubmit:b=>{b.preventDefault();let w=new FormData(b.currentTarget);f("invite",{name:w.get("name"),email:w.get("email")})}},Fe("\u7528\u6237\u540D\u79F0",(0,Je.createElement)("input",{name:"name",required:!0,maxLength:100})),n?.sso&&Fe("\u7EC4\u7EC7\u8D26\u53F7\u90AE\u7BB1",(0,Je.createElement)("input",{name:"email",type:"email",placeholder:"\u53EF\u9009"})),(0,Je.createElement)("button",{type:"submit",disabled:c},"\u521B\u5EFA\u4E2A\u4EBA\u9080\u8BF7")),o&&(0,Je.createElement)("div",{role:"status","data-sensitive":!0},(0,Je.createElement)("p",null,"\u4E2A\u4EBA\u9080\u8BF7\u53EF\u7528\u4E00\u6B21\uFF0C15 \u5206\u949F\u5185\u6709\u6548\u3002"),(0,Je.createElement)("code",null,o)),...(n?.people??[]).filter(b=>!b.revoked).map(g),!!n?.audit.length&&(0,Je.createElement)("details",null,(0,Je.createElement)("summary",null,"\u64CD\u4F5C\u8BB0\u5F55"),(0,Je.createElement)("ul",null,...n.audit.map(b=>(0,Je.createElement)("li",{key:b.id},b.createdAt+" \xB7 "+(n.people.find(w=>w.id===b.actor)?.name??b.actor)+" \xB7 "+b.action+(b.resource?" \xB7 "+b.resource:""))))))}function ug(e){let[t,n]=(0,qe.useState)(null),[a,o]=(0,qe.useState)(""),[s,r]=(0,qe.useState)(null),[i]=(0,qe.useState)(()=>{try{return qt(window.sessionStorage)}catch{return qt()}}),[c,l]=(0,qe.useState)([]),u=(0,qe.useRef)(0),p=(0,qe.useRef)(new Set),f=(0,qe.useRef)(!1),g=(0,qe.useCallback)(async()=>{let w=++u.current;try{let m=await e.dispatch({action:"team-workspace.management"});if(!m?.workspace?.id||!Array.isArray(m.bots)||!Array.isArray(m.tasks))throw new Error("\u5C1A\u672A\u53D6\u5F97 Bot \u56E2\u961F\u7684\u4EFB\u52A1\u677F\u3002");f.current&&w===u.current&&(n(m),o(""))}catch(m){f.current&&w===u.current&&o(m.message||String(m))}},[e]);(0,qe.useEffect)(()=>{f.current=!0;let w,m=!1,y=async()=>{await g(),m||(w=setTimeout(y,document.hidden?8e3:1300))},x=()=>{document.hidden||g()};return y(),document.addEventListener("visibilitychange",x),()=>{f.current=!1,m=!0,u.current++,clearTimeout(w),document.removeEventListener("visibilitychange",x)}},[g]);let b=async(w,m)=>{let y=`${w.action}/${w.taskId??w.id??w.ownerId??""}`;if(p.current.has(y))return{ok:!1};p.current.add(y),l([...p.current]),r(null);let x;try{let S=await i.begin(w);x=await e.dispatch({...w,requestId:S.id}),i.complete(S)}catch(S){return f.current&&r({message:S.message||String(S),retry:()=>b(w,m)}),{ok:!1}}finally{f.current&&await g(),p.current.delete(y),f.current&&l([...p.current])}return f.current&&m?.(x),{ok:!0,value:x}};return{data:t,refresh:g,run:b,offline:a,error:s,clearError:()=>r(null),pending:c.length>0}}function Xd({client:e,actions:t,page:n,focus:a,readOnly:o}){let{data:s,run:r,refresh:i,pending:c,error:l,offline:u,clearError:p}=ug(e),f=s?.workspace,g=s?.bots??[],b=!!(o||s?.readOnly),w=y=>t.openWorkBoard({taskId:y});function m(y){t.closeSettings(),t.openSession(y.id)}return(0,qe.createElement)("div",{className:"gb-task-settings gb-stack"},(0,qe.createElement)("div",{className:"gb-row gb-task-toolbar"},n==="tasks"&&(0,qe.createElement)("button",{type:"button",className:"bt-soft bt-soft-sm",onClick:()=>t.openWorkBoard(a?.taskId?{taskId:a.taskId}:{})},"\u6253\u5F00\u5DE5\u4F5C\u770B\u677F"),(0,qe.createElement)("button",{type:"button",className:"bt-soft bt-soft-sm",onClick:i},"\u5237\u65B0"),n==="tasks"&&!b&&(0,qe.createElement)("button",{type:"button",className:"bt-send bt-soft-sm",onClick:()=>t.openSettings("automation",{kind:"workflow"})},"\u5B89\u6392\u5DE5\u4F5C\u6D41")),u&&(0,qe.createElement)("div",{className:"gb-alert",role:"status"},"\u8FDE\u63A5\u4E2D\u65AD\uFF0C\u6B63\u5728\u91CD\u8BD5 \xB7 "+u),l&&(0,qe.createElement)("div",{className:"gb-alert",role:"alert"},(0,qe.createElement)("span",null,l.message),wt(Be("\u91CD\u8BD5\u539F\u8BF7\u6C42",l.retry),Be("\u5173\u95ED",p))),f?n==="limits"?!b&&(0,qe.createElement)(Ud,{client:e,bots:g,models:s.dshModels??[]}):(0,qe.createElement)("div",{className:"gb-stack"},(0,qe.createElement)(hl,{workspace:f,bots:g,tasks:s.tasks,run:r,pending:c,readOnly:b,focusTask:a,openBot:m}),(0,qe.createElement)(Yd,{key:JSON.stringify([a?.workflowId,a?.workflowRunId]),workspace:f,bots:g,tasks:s.tasks,client:e,refresh:i,readOnly:b,focusWorkflowId:a?.workflowId,focusRunId:a?.workflowRunId,onTask:w,onLocate:(y,x)=>t.locationRoute?.navigate(Ls("tasks",{workflowId:y,workflowRunId:x}))}),!b&&(0,qe.createElement)(Fd,{client:e,team:f}),!b&&(0,qe.createElement)(Qd,{client:e,team:f})):Zt("\u6B63\u5728\u8BFB\u53D6 Bot \u56E2\u961F\u2026"))}function Ca(e){return Object.values(e.sessions.list.getSnapshot().byId??{}).find(t=>t?.retainedBy?.mainView>0)?.id}function Zd({current:e,onEmpty:t,waitMs:n,schedule:a=setTimeout,cancel:o=clearTimeout}){let s,r,i=0,c=!1;function l(){o(r),r=void 0,s=void 0}function u(p){return!c&&(!s||p===s.target)}return{open(p,f,g){if(c)return;let b=++i,w=()=>!c&&i===b,m=e(),y=s?.target===p;l(),(m!==p||y||g!==void 0)&&(s={from:m,target:p});let x=I=>{throw w()&&(l(),g!==void 0&&e()==null&&t(p)),I},S=()=>{if(w()){s&&(r=a(()=>{!w()||!s||(l(),e()==null&&t(p))},n));try{f(p)}catch(I){x(I)}}};return g===void 0?S():g().then(I=>(S(),I),x)},observe(p){s&&p!=null&&p!==s.from&&p!==s.target&&(i+=1,l())},async recover(p,f){let g=e();if(!u(g))return;let b=i;f&&await f(),u(g)&&i===b&&e()===g&&p()},dispose(){c=!0,l()}}}var pg=new Map([["local-claude-code","Claude Code"],["local-codex-cli","Codex"],["local-antigravity","Antigravity"],["local-opencode","OpenCode"]]),Ta=new Set(["model","effort","permissions"]),bg=3e4,Ea=new WeakMap,eu="godbot:bot-goal";function tu(e,t,n,{goalFace:a}={}){let o=new Map,s;try{s=globalThis.sessionStorage}catch{}let r=qt(s),i=new Map,c=new Map;function l(y){let x=e.getSnapshot(),S=x.byId?.[y.sessionId];if(x.readOnly||!S||x.roomsById?.[y.sessionId]||(S.sessionId??S.id)!==y.sessionId)return;let I=S.model??S.appliedModel??x.defaultModel,C=typeof I=="string"?I.split("/")[0]:void 0,B=pg.get(C);if(B)return{botId:S.id,agent:B,route:C,key:JSON.stringify([S.id,y.sessionId,I,S.workDir,x.workspace])}}function u(y){let x=o.get(y.botId);return x?.key===y.key&&x.expires>Date.now()||(x={key:y.key,expires:1/0},o.set(y.botId,x),x.ready=Promise.resolve().then(()=>n.slashCommands({botId:y.botId})).then(S=>(S=S.filter(I=>I.name!=="goal"),x.commands=S,x.expires=Date.now()+bg,S),S=>{throw o.get(y.botId)===x&&o.delete(y.botId),S})),x}function p(y,x){if(l(y)?.key!==x.key)throw new Error("Bot \u7684\u8FD0\u884C\u8BBE\u7F6E\u6216\u5BF9\u8BDD\u5DF2\u5207\u6362\uFF0C\u8BF7\u91CD\u65B0\u9009\u62E9\u547D\u4EE4\u3002")}function f(y,x,S){let I=S.name;return{name:I,token:"/"+I+" ",hint:S.inputHint||S.description,async submit(C,B,A){if(p(y,x),A?.length)throw new Error("\u8BF7\u5C06\u9644\u4EF6\u4F5C\u4E3A\u5355\u72EC\u7684\u6D88\u606F\u53D1\u9001\uFF0C\u539F\u751F\u547D\u4EE4\u4EC5\u63A5\u6536\u6587\u672C\u3002");if(S.kind==="terminal")return Ta.has(I)&&!C.trim()?(t.openBotDetails(x.botId),{kind:"success"}):I==="status"&&!C.trim()?(t.showDetails(y.sessionId),{kind:"success"}):{kind:"error",text:Ta.has(I)?`\u8BF7\u4F7F\u7528 /${I} \u6253\u5F00\u8FD9\u4E2A Bot \u7684\u8BBE\u7F6E\u5E76\u9009\u62E9\u503C\u3002`:`/${I} \u9700\u8981\u5728 ${x.agent} \u7EC8\u7AEF\u4E2D\u4F7F\u7528\u3002`};let j={botId:x.botId,sessionId:y.sessionId,expectedRoute:x.route,name:I,args:C},U=await r.begin(j);return await n.runSlash({...j,requestId:U.id}),r.complete(U),{kind:"success"}}}}async function g(y,x){let S=i.get(y.sessionId),I=S&&a?.(),{token:C="goal",...B}=I??{},A=I?await S.resolveClaim("/"+C,x).catch(()=>{}):void 0;if(A===void 0){c.delete(y.sessionId);return}return c.set(y.sessionId,A),{...B,name:"goal",value:eu}}let b=(y,x)=>y?.find(S=>"/"+S.name===x),w=(y,x)=>x==="/goal"&&e.getSnapshot().byId?.[y.sessionId]!==void 0;async function m(y,x,S){let I=l(y);if(!I||!x?.startsWith("/")||x.length<2||w(y,x))return;let C=await u(I).ready;S?.throwIfAborted(),p(y,I);let B=b(C,x);if(B)return f(y,I,B)}return{trigger:"/",name:"godbot-native-agent",order:-100,showGroupTitle:!1,usesHostGoal:w,accepts:y=>!!l(y),attach(y,x){return i.set(y,x),()=>{i.get(y)===x&&(i.delete(y),c.delete(y))}},async candidates(y,{position:x,query:S,signal:I}){let C=l(y);if(!C||x!=="leading")return[];let[B,A]=await Promise.all([u(C).ready,S===""?g(y,I):void 0]);if(I?.throwIfAborted(),l(y)?.key!==C.key)return[];let j=S.toLowerCase(),U=B.filter(J=>J.name.toLowerCase().includes(j));if(j){let J=({name:ne})=>ne.toLowerCase()===j?0:ne.toLowerCase().startsWith(j)?1:2;U.sort((ne,F)=>J(ne)-J(F))}let W=U.map(J=>{let ne=J.kind!=="terminal"?"":Ta.has(J.name)?"Bot \u8BBE\u7F6E":J.name==="status"?"\u4F1A\u8BDD\u72B6\u6001":"CLI \u7EC8\u7AEF";return{name:"/"+J.name,section:C.agent,value:C.key,description:[ne,J.description].filter(Boolean).join(" \xB7 "),hint:J.inputHint}});return A?[A,...W]:W},onPick({action:y,session:x,candidate:S}){if(y==="drill")return;if(S.value===eu){let A=c.get(x.sessionId);return A?{claim:A}:void 0}let I=l(x);if(!I||S.value!==I.key)return;let C=o.get(I.botId),B=C?.key===I.key&&b(C.commands,S.name);if(B)return{claim:f(x,I,B)}},matchSpace(y,x){let S=l(y);if(!S)return;let I=o.get(S.botId),C=I?.key===S.key&&b(I.commands,x);if(C)return{claim:f(y,S,C)}},async matchEnter(y,x,S,I){let C=await m(y,x.trim().split(/\s/u,1)[0],S);if(C){if(I?.attachments>0)throw new Error("\u8BF7\u5C06\u9644\u4EF6\u4F5C\u4E3A\u5355\u72EC\u7684\u6D88\u606F\u53D1\u9001\uFF0C\u539F\u751F\u547D\u4EE4\u4EC5\u63A5\u6536\u6587\u672C\u3002");return{claim:C}}},matchClaim:m}}function nu(e,t,n){if(!e)return;let a=Ea.get(e);if(a?.source===t)return a.count++,a.release;let o={sessionId:n},s=t.attach?.(n,e),r=e.adjudicate,i=e.resolveClaim,c=e.arbitrate,l=async(m,y,x)=>await t.matchEnter(o,m,y,x)??r.call(e,m,y,x),u=async(m,y)=>await t.matchClaim(o,m,y)??i.call(e,m,y);e.adjudicate=l,e.resolveClaim=u;let p=e.menu?.getSnapshot(),f=!1,g=e.menu?.subscribe(()=>{let m=e.menu.getSnapshot();!m.open||m.generation!==p?.generation?f=!1:m.groups===p.groups&&m.highlight!==p.highlight&&(f=!0);let y=m.groups.find(S=>S.source===t.name),x=p?.groups.some(S=>S.source===t.name&&S.status==="pending");p=m,!f&&x&&y?.status==="ready"&&y.items.length&&m.highlight?.source!==t.name&&e.hover(t.name,0)}),b=(m,y)=>{if(!y&&p?.open&&p.hit?.position==="leading"&&(m==="enter"||m==="tab")){if(m==="enter"&&!f&&t.usesHostGoal(o,"/"+p.hit.query))return"pass";let x=p.groups.find(S=>S.source===t.name);if(!f&&x?.status==="pending"&&t.accepts(o))return"consumed";if(m==="enter"&&p.highlight?.source===t.name&&x?.items[p.highlight.index]?.name==="/"+p.hit.query)return"pass"}return c.call(e,m,y)};c&&(e.arbitrate=b);let w={source:t,count:1,release(){--w.count>0||(g?.(),s?.(),e.adjudicate===l&&(e.adjudicate=r),e.resolveClaim===u&&(e.resolveClaim=i),e.arbitrate===b&&(e.arbitrate=c),Ea.delete(e))}};return Ea.set(e,w),w.release}var ou=`.gb-automation, .gb-auto-list-view, .gb-auto-editor, .gb-auto-fields, .gb-auto-detail, .gb-auto-history, .gb-auto-issued {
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
`;var _=Re(Oe(),1);var su={person:"\u4EBA\u5DE5",schedule:"\u65E5\u7A0B",workflow:"\u4EBA\u5DE5\u542F\u52A8\u5DE5\u4F5C\u6D41",ci:"CI",webhook:"Webhook",github:"GitHub",handoff:"Bot \u8F6C\u6D3E",service:"\u540E\u53F0\u670D\u52A1",unknown:"\u5F85\u786E\u8BA4",unattended:"\u65E0\u4EBA\u503C\u5B88",any:"\u5168\u90E8\u6765\u6E90"},ru=({title:e,action:t=null,className:n="",children:a})=>(0,_.createElement)("section",{className:`bt-set-section ${n}`.trim()},t?(0,_.createElement)("div",{className:"bt-la-sec-head"},(0,_.createElement)("h3",null,e),t):e?(0,_.createElement)("h3",null,e):null,(0,_.createElement)("div",{className:"bt-set-card"},a)),iu=({label:e,hint:t,children:n,className:a=""})=>(0,_.createElement)("div",{className:`bt-set-row ${a}`.trim()},(0,_.createElement)("div",{className:"bt-set-copy"},(0,_.createElement)("span",null,e),t?(0,_.createElement)("span",{className:"bt-set-hint"},t):null),n?(0,_.createElement)("div",{className:"bt-set-control"},n):null);function lu(e,t,n="list"){let[a,o]=(0,_.useState)(),[s,r]=(0,_.useState)(!1),[i,c]=(0,_.useState)(""),l=(0,_.useRef)(!1),u=(0,_.useCallback)((f,g)=>e.dispatch({action:t+"."+f,...g}),[e,t]);(0,_.useEffect)(()=>{let f=!1;return u(n).then(g=>{f||o(g)},g=>{f||c(g.message)}),()=>{f=!0}},[u,n]);async function p(f,g,b){if(!l.current){l.current=!0,r(!0),c("");try{let w=await u(f,g);b?b(w,o):o(w)}catch(w){c(w.message)}finally{l.current=!1,r(!1)}}}return{busy:s,error:i,data:a,perform:p,setError:c}}var au={title:"\u4EA4\u4ED8\u786E\u8BA4",parameters:{summary:"string"},functions:["bot-status"],view:{type:"stack",children:[{type:"text",text:"{{bot_name}} \u63D0\u4EA4\u4E86\u4EA4\u4ED8\u7ED3\u679C"},{type:"callout",text:"{{summary}}"},{type:"confirm",id:"check-deliverable",confirmLabel:"\u786E\u8BA4",cancelLabel:"\u8981\u6C42\u4FEE\u6539"}]}},_n=e=>JSON.stringify(e,null,2);function cu({client:e,roster:t,Section:n,Row:a}){let o=n??ru,s=a??iu,{data:r,busy:i,error:c,setError:l,perform:u}=lu(e,"components"),[p,f]=(0,_.useState)(""),[g,b]=(0,_.useState)(()=>_n(au)),[w,m]=(0,_.useState)(),y=r?.components.find(I=>I.name===p),x=!!t.readOnly||i||!r;function S(I){try{let C=JSON.parse(g);I==="preview"?u(I,{template:C},m):u(I,{name:p,template:C})}catch{l("\u7EC4\u4EF6\u5B9A\u4E49\u987B\u4E3A\u6709\u6548 JSON")}}return(0,_.createElement)("div",{className:"bt-settings-form"},c&&(0,_.createElement)("p",{role:"alert",className:"bt-danger",style:{margin:"0 0 12px"}},c),r&&(0,_.createElement)(o,{title:"\u4E1A\u52A1\u7EC4\u4EF6"},(0,_.createElement)(s,{label:"\u9009\u62E9\u7EC4\u4EF6",hint:"\u9009\u62E9\u5DF2\u6709\u7EC4\u4EF6\u4FEE\u6539\uFF0C\u6216\u521B\u5EFA\u65B0\u7EC4\u4EF6"},(0,_.createElement)("select",{className:"bt-select","aria-label":"\u9009\u62E9\u7EC4\u4EF6",value:y?p:"",onChange:I=>{let C=r.components.find(B=>B.name===I.target.value);f(C?.name??""),b(_n(C?.draft??au)),m(void 0)}},(0,_.createElement)("option",{value:""},"\u65B0\u5EFA\u7EC4\u4EF6"),...r.components.map(I=>(0,_.createElement)("option",{key:I.name,value:I.name},I.name+(I.published?" \xB7 v"+I.published.version:" \xB7 \u8349\u7A3F")))))),(0,_.createElement)("form",{className:"bt-automation-form",onSubmit:I=>{I.preventDefault(),S("save")}},(0,_.createElement)(o,{title:y?"\u7F16\u8F91\u7EC4\u4EF6\u5B9A\u4E49":"\u65B0\u5EFA\u7EC4\u4EF6\u5B9A\u4E49"},(0,_.createElement)(s,{label:"\u7EC4\u4EF6\u540D\u79F0",hint:"\u5C0F\u5199\u5B57\u6BCD\u5F00\u5934\uFF0C\u652F\u6301\u5C0F\u5199\u5B57\u6BCD\u3001\u6570\u5B57\u4E0E\u8FDE\u5B57\u7B26"},(0,_.createElement)("input",{className:"bt-input","aria-label":"\u7EC4\u4EF6\u540D\u79F0",value:p,onChange:I=>f(I.target.value),required:!0,pattern:"[a-z][a-z0-9-]*",maxLength:40})),(0,_.createElement)("div",{className:"bt-set-row bt-set-paste"},(0,_.createElement)("div",{className:"bt-set-copy"},(0,_.createElement)("span",null,"\u7EC4\u4EF6\u5B9A\u4E49"),(0,_.createElement)("span",{className:"bt-set-hint"},"JSON \u683C\u5F0F\u7684\u7EC4\u4EF6\u89C6\u56FE\u4E0E\u53C2\u6570\u5B9A\u4E49")),(0,_.createElement)("textarea",{rows:12,className:"bt-input bt-input-area","aria-label":"\u7EC4\u4EF6\u5B9A\u4E49",value:g,onChange:I=>{b(I.target.value),m(void 0)},spellCheck:!1})),(0,_.createElement)("div",{className:"bt-automation-form-foot"},(0,_.createElement)("button",{type:"button",className:"bt-soft bt-soft-sm",disabled:x,onClick:()=>S("preview")},"\u9884\u89C8\u5B9A\u4E49"),(0,_.createElement)("button",{type:"submit",className:"bt-send bt-soft-sm",disabled:x},"\u4FDD\u5B58\u8349\u7A3F")),w&&(0,_.createElement)("div",{style:{padding:"12px 16px",borderTop:"0.5px solid var(--bt-line)"}},(0,_.createElement)(mr,{title:w.title,view:w.view,busy:!0})))),y&&(0,_.createElement)(o,{title:"\u53D1\u5E03\u4E0E\u6388\u6743"},(0,_.createElement)(s,{label:"\u53D1\u5E03\u72B6\u6001",hint:"\u53EA\u6709\u5DF2\u53D1\u5E03\u7684\u7EC4\u4EF6\u7248\u672C\u53EF\u5728\u4F1A\u8BDD\u6216\u5DE5\u4F5C\u6D41\u4E2D\u88AB\u6E32\u67D3"},(0,_.createElement)("span",{role:"status",className:"bt-set-hint",style:{fontWeight:600}},y.published?"\u5DF2\u53D1\u5E03 v"+y.published.version:"\u8349\u7A3F\u5F85\u53D1\u5E03")),(0,_.createElement)("div",{className:"bt-automation-form-foot"},(0,_.createElement)("button",{type:"button",className:"bt-send bt-soft-sm",disabled:x,onClick:()=>u("publish",{name:p})},"\u53D1\u5E03\u5DF2\u4FDD\u5B58\u8349\u7A3F"),y.published&&(0,_.createElement)("button",{type:"button",className:"bt-soft bt-soft-sm bt-danger",disabled:x,onClick:()=>u("unpublish",{name:p})},"\u4E0B\u67B6\u7EC4\u4EF6")),(0,_.createElement)("form",{key:_n([p,y.bots,y.allowedFunctions]),className:"bt-automation-form",onSubmit:I=>{I.preventDefault();let C=new FormData(I.currentTarget);u("grants",{name:p,bots:C.getAll("bot"),functions:C.getAll("function")})}},(0,_.createElement)("fieldset",{disabled:x,style:{border:0,padding:0,margin:0,display:"contents"}},(0,_.createElement)(s,{label:"\u5141\u8BB8\u4F7F\u7528\u7684 Bot",hint:"\u52FE\u9009\u5141\u8BB8\u8C03\u7528\u6B64\u7EC4\u4EF6\u6E32\u67D3\u5361\u7247\u7684 Bot"},(0,_.createElement)("div",{className:"bt-browser-action-list"},t.bots.map(I=>(0,_.createElement)("label",{key:I.id,className:"bt-browser-action-choice"},(0,_.createElement)("input",{type:"checkbox",name:"bot",value:I.id,defaultChecked:y.bots.includes(I.id)}),I.name)))),(0,_.createElement)(s,{label:"\u6570\u636E\u51FD\u6570\u6388\u6743",hint:"\u5141\u8BB8\u6B64\u7EC4\u4EF6\u6267\u884C\u63D2\u69FD\u66FF\u6362\u7684\u6570\u636E\u51FD\u6570"},(0,_.createElement)("div",{className:"bt-browser-action-list"},r.functions.map(I=>(0,_.createElement)("label",{key:I.id,className:"bt-browser-action-choice"},(0,_.createElement)("input",{type:"checkbox",name:"function",value:I.id,defaultChecked:y.allowedFunctions.includes(I.id)}),I.title+" \xB7 "+Object.keys(I.slots).map(C=>"{{"+C+"}}").join("\u3001"))))),(0,_.createElement)("div",{className:"bt-automation-form-foot"},(0,_.createElement)("button",{type:"submit",className:"bt-send bt-soft-sm"},"\u4FDD\u5B58\u6388\u6743"))))))}var mg={name:"",origin:"unattended",tool:"changes",effect:"ask",enabled:!0},Ia={allow:"\u7EE7\u7EED\u73B0\u6709\u6743\u9650\u68C0\u67E5",ask:"\u9700\u8981\u6279\u51C6",deny:"\u62D2\u7EDD"};function Aa(e,t,n,a){return(0,_.createElement)("select",{name:e,className:"bt-select","aria-label":a,defaultValue:n},...t.map(o=>(0,_.createElement)("option",{key:o,value:o},su[o]??(o||"\u5168\u90E8\u6765\u6E90"))))}function Ra(e,t,n,a,o){return(0,_.createElement)("select",{name:t,className:"bt-select","aria-label":o,defaultValue:n??""},(0,_.createElement)("option",{value:""},a),...e.map(s=>(0,_.createElement)("option",{key:s.id,value:s.id},s.name)))}function fg(e){let t=URL.createObjectURL(new Blob([_n(e)],{type:"application/json"})),n=document.createElement("a");n.href=t,n.download="godbot-execution-audit.json",n.click(),setTimeout(()=>URL.revokeObjectURL(t),1e4)}function du({client:e,roster:t,Section:n,Row:a}){let o=n??ru,s=a??iu,{data:r,error:i,busy:c,perform:l}=lu(e,"governance","view"),[u,p]=(0,_.useState)(),[f,g]=(0,_.useState)(),[b,w]=(0,_.useState)({}),m=r?.rules.find(S=>S.id===u)??mg,y=r?.origins??[],x=!!t.readOnly||c||!r;return(0,_.createElement)("div",{className:"bt-settings-form"},i&&(0,_.createElement)("p",{role:"alert",className:"bt-danger",style:{margin:"0 0 12px"}},i),r&&(0,_.createElement)(o,{title:"\u6267\u884C\u7B56\u7565\u89C4\u5219"},(0,_.createElement)(s,{label:"\u9009\u62E9\u89C4\u5219",hint:"\u9009\u62E9\u5DF2\u6709\u89C4\u5219\u4FEE\u6539\u6216\u521B\u5EFA\u65B0\u89C4\u5219"},(0,_.createElement)("select",{className:"bt-select","aria-label":"\u89C4\u5219",value:u??"",onChange:S=>p(S.target.value||void 0)},(0,_.createElement)("option",{value:""},"\u65B0\u5EFA\u89C4\u5219"),...r.rules.map(S=>(0,_.createElement)("option",{key:S.id,value:S.id},S.name+(S.enabled?"":" \xB7 \u5DF2\u505C\u7528")))))),(0,_.createElement)("form",{key:_n(m),className:"bt-automation-form",onSubmit:S=>{S.preventDefault();let I=new FormData(S.currentTarget);l("save",{id:u,rule:{...Object.fromEntries(I),enabled:I.has("enabled")}})}},(0,_.createElement)(o,{title:u?"\u7F16\u8F91\u89C4\u5219":"\u65B0\u5EFA\u89C4\u5219"},(0,_.createElement)("fieldset",{disabled:x,style:{border:0,padding:0,margin:0,display:"contents"}},(0,_.createElement)(s,{label:"\u89C4\u5219\u540D\u79F0",hint:"\u4FBF\u4E8E\u8BC6\u522B\u8BE5\u62E6\u622A\u6216\u653E\u884C\u7B56\u7565\u7684\u540D\u79F0"},(0,_.createElement)("input",{name:"name",className:"bt-input","aria-label":"\u89C4\u5219\u540D\u79F0",defaultValue:m.name,required:!0,maxLength:100})),(0,_.createElement)(s,{label:"\u53D1\u8D77\u6765\u6E90",hint:"\u9650\u5236\u89E6\u53D1\u8C03\u7528\u7684\u6765\u6E90\u73AF\u5883"},Aa("origin",["any","unattended",...y],m.origin,"\u53D1\u8D77\u6765\u6E90")),(0,_.createElement)(s,{label:"\u5E94\u7528\u4E8E Bot",hint:"\u9650\u5236\u6B64\u89C4\u5219\u751F\u6548\u7684\u7279\u5B9A Bot\uFF0C\u7559\u7A7A\u5E94\u7528\u4E8E\u5168\u90E8 Bot"},Ra(t.bots,"botId",m.botId,"\u5168\u90E8 Bot","\u5E94\u7528\u4E8E Bot")),(0,_.createElement)(s,{label:"\u5DE5\u5177",hint:"\u5339\u914D\u7684\u5DE5\u5177\u540D\u79F0\uFF0C\u4F8B\u5982 remember\u3001changes \u6216 *"},(0,_.createElement)("input",{name:"tool",className:"bt-input","aria-label":"\u5DE5\u5177",defaultValue:m.tool,placeholder:"changes\u3001* \u6216\u5DE5\u5177\u540D\u79F0",required:!0})),(0,_.createElement)(s,{label:"\u76EE\u6807",hint:"\u5339\u914D\u8C03\u7528\u7684\u76EE\u6807\uFF0C\u5982\u7F51\u5740\u6216\u5BF9\u8C61\u6807\u8BC6\uFF08\u53EF\u9009\uFF09"},(0,_.createElement)("input",{name:"target",className:"bt-input","aria-label":"\u76EE\u6807",defaultValue:m.target,placeholder:"\u53EF\u9009\uFF0C\u4F8B\u5982 https://example.com"})),(0,_.createElement)(s,{label:"\u51B3\u5B9A",hint:"\u547D\u4E2D\u89C4\u5219\u65F6\u7684\u6267\u884C\u52A8\u4F5C"},(0,_.createElement)("select",{name:"effect",className:"bt-select","aria-label":"\u51B3\u5B9A",defaultValue:m.effect},(0,_.createElement)("option",{value:"ask"},"\u8981\u6C42\u6279\u51C6"),(0,_.createElement)("option",{value:"deny"},"\u7981\u6B62"))),(0,_.createElement)(s,{label:"\u89C4\u5219\u72B6\u6001",hint:"\u542F\u7528\u6216\u505C\u7528\u6B64\u6761\u89C4\u5219"},(0,_.createElement)("label",{className:"bt-browser-action-choice"},(0,_.createElement)("input",{type:"checkbox",name:"enabled",defaultChecked:m.enabled}),"\u542F\u7528")),(0,_.createElement)("div",{className:"bt-automation-form-foot"},(0,_.createElement)("button",{type:"submit",className:"bt-send bt-soft-sm"},"\u4FDD\u5B58\u89C4\u5219"),u&&(0,_.createElement)("button",{type:"button",className:"bt-soft bt-soft-sm bt-danger",onClick:()=>l("remove",{id:u},(S,I)=>{p(void 0),I(S)})},"\u5220\u9664\u89C4\u5219"))))),(0,_.createElement)("form",{className:"bt-automation-form",onSubmit:S=>{S.preventDefault(),l("preview",Object.fromEntries(new FormData(S.currentTarget)),g)}},(0,_.createElement)(o,{title:"\u9884\u89C8\u89C4\u5219\u7ED3\u679C"},(0,_.createElement)(s,{label:"\u53D1\u8D77\u6765\u6E90"},Aa("origin",y,"schedule","\u9884\u89C8\u53D1\u8D77\u6765\u6E90")),(0,_.createElement)(s,{label:"Bot"},Ra(t.bots,"botId","","\u8BF7\u9009\u62E9 Bot","\u9884\u89C8 Bot")),(0,_.createElement)(s,{label:"\u5DE5\u5177\u540D\u79F0"},(0,_.createElement)("input",{name:"tool",className:"bt-input","aria-label":"\u5DE5\u5177\u540D\u79F0",defaultValue:"browser_click",required:!0})),(0,_.createElement)(s,{label:"\u76EE\u6807"},(0,_.createElement)("input",{name:"target",className:"bt-input","aria-label":"\u9884\u89C8\u76EE\u6807",placeholder:"\u53EF\u9009"})),(0,_.createElement)("div",{className:"bt-automation-form-foot"},(0,_.createElement)("button",{type:"submit",className:"bt-soft bt-soft-sm",disabled:c||!r},"\u67E5\u770B\u5339\u914D"),f&&(0,_.createElement)("p",{role:"status",className:"bt-set-hint",style:{fontWeight:600}},Ia[f.decision]+(f.reason?" \xB7 "+f.reason:""))))),(0,_.createElement)(o,{title:"\u6267\u884C\u5BA1\u8BA1"},(0,_.createElement)("form",{className:"bt-automation-form",onSubmit:S=>{S.preventDefault();let I=Object.fromEntries(new FormData(S.currentTarget));w(I),l("view",I)}},(0,_.createElement)(s,{label:"\u6765\u6E90"},Aa("origin",["","unattended",...y],"","\u5BA1\u8BA1\u6765\u6E90")),(0,_.createElement)(s,{label:"\u51B3\u5B9A"},(0,_.createElement)("select",{name:"decision",className:"bt-select","aria-label":"\u5BA1\u8BA1\u51B3\u5B9A"},(0,_.createElement)("option",{value:""},"\u5168\u90E8\u51B3\u5B9A"),...Object.entries(Ia).map(([S,I])=>(0,_.createElement)("option",{key:S,value:S},I)))),(0,_.createElement)(s,{label:"Bot"},Ra(t.bots,"botId","","\u5168\u90E8 Bot","\u5BA1\u8BA1 Bot")),(0,_.createElement)("div",{className:"bt-automation-form-foot"},(0,_.createElement)("button",{type:"submit",className:"bt-soft bt-soft-sm",disabled:c},"\u7B5B\u9009\u548C\u5237\u65B0"),(0,_.createElement)("button",{type:"button",className:"bt-soft bt-soft-sm",disabled:c,onClick:()=>l("export",b,fg)},"\u5BFC\u51FA\u5BA1\u8BA1 JSON"))),(r?.audit??[]).length>0?(0,_.createElement)("div",{style:{padding:"8px 16px",display:"grid",gap:"8px",borderTop:"0.5px solid var(--bt-line)"}},r.audit.map(S=>(0,_.createElement)("p",{key:S.id,className:"bt-set-hint",style:{margin:0,fontSize:"12px"}},Zn(S.time)+" \xB7 "+(t.byId[S.botId]?.name??S.botId)+" \xB7 "+(su[S.origin.kind]??S.origin.kind)+" \xB7 "+S.name+" \xB7 "+(S.effect??Ia[S.decision])+(S.reason?" \xB7 "+S.reason:"")))):(0,_.createElement)("p",{className:"bt-set-hint",style:{padding:"12px 16px",margin:0}},"\u6682\u65E0\u5BA1\u8BA1\u8BB0\u5F55")))}var hg=Kt(()=>import("./lazy-terminals-V2NYHIJT.js").then(e=>({default:e.TerminalPanel}))),bu="dsh.godbot.bot-session.v1",uu=Object.entries(Ir).map(([e,{name:t,command:n}])=>({route:e,name:t,command:n})),vg=`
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
  background: color-mix(in srgb, var(--bt-accent) 7%, var(--bt-card));
  box-shadow: inset 0 0 0 1px color-mix(in srgb, var(--bt-accent) 20%, transparent), var(--bt-card-shadow);
}
.bt-side .bt-row[aria-current=page] { box-shadow: inset 3px 0 var(--bt-accent); }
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
`;function yg(e,t,n,a){let{botId:o,sessionId:s}=t??{},[r,i]=(0,Ge.useState)();return(0,Ge.useEffect)(()=>{if(!o||!s||a)return;let c,l=!0,u=!1;async function p(){if(!u){u=!0,clearTimeout(c);try{let g=await e.terminalStatus({botId:o,sessionId:s});l&&i(g.active?s:void 0)}catch{}u=!1,l&&(c=setTimeout(p,document.hidden?1e4:n?2e3:4e3))}}let f=()=>{document.hidden||p()};return document.addEventListener("visibilitychange",f),p(),()=>{l=!1,clearTimeout(c),document.removeEventListener("visibilitychange",f)}},[e,o,s,n,!!a]),a?t!=null&&a[s]===!0:t!=null&&r===s}function wg(){try{return sessionStorage.getItem(bu)}catch{return null}}function pu(e){if(e)try{sessionStorage.setItem(bu,e)}catch{}}function xg({ctx:e,client:t,report:n,text:a,bot:o,sessionId:s}){let r=n.partId??s,{seq:i,messageId:c}=n,l=r&&e.sessions.binding(r)?.eventSource?.getSnapshot().entries,u=sd(l,i,c),p=o?.id,f=JSON.stringify([p,r,i,c]),g=p&&r&&Number.isInteger(i)?()=>t.claudeReportSession({botId:p,sessionId:r,seq:i,messageId:c}):void 0,w=o&&(o.sessionId??o.id)===s&&(o.model??o.appliedModel)?.split("/")[0]==="local-claude-code"?()=>t.claudeStats({botId:p,sessionId:s}):void 0;return(0,Ge.createElement)(kd,{...n,text:a,loadStats:w,sessionUsage:u,loadSession:g,receiptKey:f})}function La(){let e=Xt(vg+qn+Dd+Bd+ou,"team-controls");return()=>e.remove()}function gu(e,t,n,a){return jd(e,t,n,o=>kg(e,t,n,a,o))}function kg(e,t,n,a,o){let s=zd(typeof a=="string"?a:void 0,wg()),r=a?.settings,i=a?.workBoard,c=!0,l,u=m=>l?.byId[m]?.id??l?.roomsById[m]?.id,f=document.querySelector('[class*="_sidebarCol"]')?.parentElement?.hasAttribute("data-sidebar-collapsed"),g={active:()=>c,manageLocale:n.manageLocale,locationRoute:n.locationRoute,sessionSelection:Zd,clusterButton:n.clusterButton,back:n.back,turnReport:od,earlierReports:ad,renderReport:(m,y,x,S)=>(0,Ge.createElement)(xg,{ctx:e,client:t,report:m,text:y,bot:x,sessionId:S}),...ul(t),browserDrawerPane(m,y,x,S){return(0,Ge.createElement)(dl,{client:t,bot:m,sessionId:y,roster:x,actions:S})},useNativeTerminalActive:(m,y,x,S)=>yg(t,Jo(m,y,x),S,x?.nativeTerminals),nativePane(m,y,x,S,I,C,B){let A=Jo(m,y,x);return A?(0,Ge.createElement)(Jt,{fallback:(0,Ge.createElement)(Et,{variant:"panel",label:h("Loading\u2026")})},(0,Ge.createElement)(hg,{client:t,target:{...A,workItemId:B},close:S,mode:I,onModeChange:j=>C.showDetails(y,Ei[j],B),openWork:j=>C.openWorkBoard({id:j})})):(0,Ge.createElement)("p",{role:"status"},"\u8BF7\u9009\u62E9\u5F53\u524D Bot \u7684 CLI \u4F1A\u8BDD\u3002")},useExecutionTools:(m,y,x,S)=>ps(t,m,y,x,S),inlineExecution:(m,y,x,S,I,C,B)=>(0,Ge.createElement)(bs,{key:m,client:t,botId:y,sessionId:x,turn:S,running:I,events:C,openWorkItem:B}),memberProcess:({key:m,botId:y,sessionId:x,turn:S,running:I,openWorkItem:C})=>(0,Ge.createElement)(gs,{key:m,client:t,botId:y,sessionId:x,turn:S,running:I,openWorkItem:C}),delegatedTools:(m,y,x)=>(0,Ge.createElement)(ms,{key:JSON.stringify([m.sessionId,m.turn]),client:t,...m,useWork:y,close:x}),backgroundTasks:(m,y,x,S)=>(0,Ge.createElement)(_d,{key:m.sessionId,sessionId:m.sessionId,useWork:y,readOnly:S,actions:x}),providerAgents:({readOnly:m,...y})=>(0,Ge.createElement)(Ld,{client:t,call:Ee,builtins:uu,AgentLogo:qo,AgentForm:Sd,readOnly:m,SignIn:m?void 0:Ar,...y}),botAgentUsage:m=>(0,Ge.createElement)(ml,{client:t,call:Ee,AgentLogo:qo,...m}),sandboxSettings:m=>(0,Ge.createElement)(Id,{client:t,builtins:uu,...m}),taskSettings:(m,y,x,S)=>(0,Ge.createElement)(Xd,{client:t,actions:x,page:m,focus:y,readOnly:S}),automations:()=>t.dispatch({action:"automation.setup.view"}),conversationSchedules:m=>(0,Ge.createElement)(ea,{client:t,...m}),platformSettings(m,y,x,S,I={}){return m==="automation"?(0,Ge.createElement)(ea,{key:JSON.stringify(S),client:t,roster:y,actions:x,initial:S}):(0,Ge.createElement)("div",{className:"gb-platform"},(0,Ge.createElement)({components:cu,governance:du}[m],{client:t,roster:y,actions:x,initial:S,...I}))},useProviderChoices:(m,y)=>Od(m,y,t),async changeProvider(m,y,x,S,I,C){if(y?.disabled||!y&&x.startsWith("local-"))throw new Error("\u8FD0\u884C\u8D26\u53F7\u5DF2\u53D8\u5316\uFF0C\u8BF7\u91CD\u65B0\u9009\u62E9\u63D0\u4F9B\u5546\u3002");let B={"local-opencode":"opencode","local-antigravity":"antigravity","local-claude-code":"claude","local-codex-cli":"codex"}[y?.route];return y?.accountId||m.accountProfileId&&B?S.afterSandboxBinding(t.dispatch({action:"sandbox-bot-bind",botId:m.id,kind:y.kind??B,accountProfileId:y.accountId??null,...y.cwd?{cwd:y.cwd}:{}})):S.updateBot(m.id,{model:x,changeEngine:!0,...C,...I(m,x)})},openInitialSettings(m){if(i){let x=i;i=null,m.openWorkBoard(x)}if(!r)return;let y=r;r=null,m.openSettings(y)},sandboxBinding(m,y,x){if(y.readOnly)return null;let S=(m.appliedModel??m.model??"").split("/")[0],I=m.sandboxKind??{"local-opencode":"opencode","local-antigravity":"antigravity","local-claude-code":"claude","local-codex-cli":"codex"}[S];return(0,Ge.createElement)(Nd,{key:"sandbox-"+m.id,client:t,subject:m,kind:I,fullTeam:!0,onSave:C=>x.afterSandboxBinding(t.dispatch({action:"sandbox-bot-bind",botId:m.id,...C}))})},connectorTools:m=>(0,Ge.createElement)(Md,{key:"connector-tools-"+m.id,client:t,bot:m,sessionId:m.sessionId??m.id}),startCli:m=>(0,Ge.createElement)(Pd,{...m,key:m.bot.id}),installSlash(m,y,x,S){let I=tu(y,x,t,{goalFace:()=>({label:h("Goal"),description:h("Set a goal. The Bot keeps working until it is done"),icon:ls,token:Ht().toLowerCase().startsWith("zh")?"\u76EE\u6807":"goal"})}),C=m.registerSource(I);return x.bindGodbotSlash=B=>nu(S(B),I,B),()=>{delete x.bindGodbotSlash,C()}},home(m,y){return l=m,s(m,y)},navigation(m,y,x){return l=y,(0,Ge.createElement)(vl,{client:t,wide:m,computerButton:n.computerButton,onInbox:n.onInbox,onTransfer:n.onTransfer,onAutomation:()=>x.openSettings("automation"),onBack:n.back,onWorkBoard:()=>x.openWorkBoard(),onWork:()=>x.openWorkBoard({filters:{tab:"mine"}})})}},b=e.plugin({inject:Xc,apply(m){if(c)try{td(m,g),m.effect(La,"Godbot team styles"),o()}catch(y){throw o(y),y}}}),w=e.sessions.list.subscribe(()=>{let m=Ca(e);(u(m)||l?.agentOf[m])&&pu(m)});return()=>{c=!1,w();let m=Ca(e);(u(m)||l?.agentOf[m])&&pu(m),b.dispose();let y=document.querySelector('[class*="_sidebarCol"]')?.parentElement;y&&f!=null&&!y.hasAttribute("data-sidebar-drawer")&&y.hasAttribute("data-sidebar-collapsed")!==f&&e.layout.toggleSidebar()}}var mu=`/* Base controls. Every selector sits wholly inside :where(), so it has zero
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
`;var fu=`.gb-modal {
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
  padding: 12px var(--gb-modal-gutter);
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
`;var hu=`.gb-inbox-section {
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
`;var vu=`/* DSH mounts this overlay while a team workspace starts or cannot start. Its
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
`;var se=Re(Oe(),1);var ft=(e,t)=>Ht()==="zh-TW"?Ha(t):Ht().startsWith("zh")?t:e,vo=()=>ft("Phone Bots","\u624B\u673A Bot"),wu=e=>ft("Phone workspace","\u624B\u673A\u5DE5\u4F5C\u53F0")+" \xB7 "+e.workspace.slice(0,8),Vt=(e,t)=>(0,se.createElement)("label",{className:"bt-field"},(0,se.createElement)("span",{className:"bt-field-label"},e),t),Rt=(e,t,n=!1)=>(0,se.createElement)("option",{key:e,value:e,disabled:n},t),yu=["read-only","workspace-write","danger-full-access"],xu=e=>e==="default"?h("CLI default"):e,Oa=(e="")=>e.slice(e.indexOf("/")+1);function ku(e){return e.code==="bot/conflict"?ft("This Bot changed elsewhere. Refresh to discard this draft and load the latest settings.","\u6B64 Bot \u5DF2\u5728\u5176\u4ED6\u5730\u65B9\u4FEE\u6539\u3002\u5237\u65B0\u4F1A\u653E\u5F03\u5F53\u524D\u8349\u7A3F\u5E76\u8BFB\u53D6\u6700\u65B0\u914D\u7F6E\u3002"):e.code==="bot/read-only"?h("This host is read-only."):e.code==="bot/forbidden"?ft("Open the workbench directly on this computer.","\u8BF7\u5728\u8FD9\u53F0\u7535\u8111\u7684\u672C\u673A\u5DE5\u4F5C\u53F0\u7BA1\u7406\u624B\u673A Bot\u3002"):e.message.startsWith("This Godbot host does not run phone-")?ft("Update Godbot on this computer to manage phone Bots.","\u8BF7\u66F4\u65B0\u8FD9\u53F0\u7535\u8111\u4E0A\u7684 Godbot \u540E\u518D\u7BA1\u7406\u624B\u673A Bot\u3002"):e.message.startsWith("This Agent cannot disable native memory.")?ft("In Memory, choose Automatic selection or Inherit local memory, or switch to Codex or Claude Code.","\u8FD9\u4E2A Agent \u65E0\u6CD5\u5173\u95ED\u539F\u751F\u8BB0\u5FC6\u3002\u8BF7\u5728\u300C\u8BB0\u5FC6\u300D\u4E2D\u9009\u62E9\u300C\u81EA\u52A8\u9009\u62E9\u300D\u6216\u300C\u6CBF\u7528\u672C\u673A\u8BB0\u5FC6\u300D\uFF0C\u4E5F\u53EF\u4EE5\u6539\u7528 Codex \u6216 Claude Code\u3002"):e.message==="Choose an available local Agent on this computer."?ft("Choose an available local Agent on this computer.","\u8BF7\u9009\u62E9\u8FD9\u53F0\u7535\u8111\u4E0A\u53EF\u7528\u7684\u672C\u5730 Agent\u3002"):e.code==="bot/unavailable"?ft("Could not read the phone workspace. Refresh to retry.","\u6682\u65F6\u65E0\u6CD5\u8BFB\u53D6\u624B\u673A\u5DE5\u4F5C\u53F0\uFF0C\u8BF7\u5237\u65B0\u91CD\u8BD5\u3002"):kn(e.message)}function Su({wide:e,onOpen:t}){return(0,se.createElement)("button",{type:"button",className:"gb-workspace-action","data-phone-bots":"",title:vo(),"aria-label":vo(),"aria-haspopup":"dialog",onClick:t},(0,se.createElement)(ds),e&&(0,se.createElement)(se.Fragment,null,(0,se.createElement)("span",null,vo()),(0,se.createElement)(Io)))}function Eg({bots:e,unavailable:t,onEdit:n}){return(0,se.createElement)(se.Fragment,null,t>0&&(0,se.createElement)("p",{role:"alert"},ft("Some phone workspaces could not be read. Refresh to retry.","\u90E8\u5206\u624B\u673A\u5DE5\u4F5C\u53F0\u6682\u65F6\u65E0\u6CD5\u8BFB\u53D6\uFF0C\u8BF7\u5237\u65B0\u91CD\u8BD5\u3002")),e.length===0&&!t&&(0,se.createElement)("p",{className:"gb-modal-note"},ft("No phone Bots here yet. When creating a Bot on your phone, choose an Agent on this computer.","\u8FD9\u53F0\u7535\u8111\u4E0A\u8FD8\u6CA1\u6709\u624B\u673A Bot\u3002\u5728\u624B\u673A\u5DE5\u4F5C\u53F0\u521B\u5EFA Bot \u65F6\uFF0C\u9009\u62E9\u8FD9\u53F0\u7535\u8111\u4E0A\u7684 Agent \u5373\u53EF\u3002")),e.length>0&&(0,se.createElement)("p",{className:"bt-set-hint"},ft("These Bots use this computer. Settings sync with the phone. Chats stay in the phone workspace.","\u8FD9\u4E9B Bot \u5728\u672C\u673A\u8FD0\u884C\u3002\u914D\u7F6E\u4F1A\u540C\u6B65\u5230\u624B\u673A\uFF0C\u804A\u5929\u4ECD\u5728\u624B\u673A\u5DE5\u4F5C\u53F0\u3002")),e.map(a=>{let o=Qt(a.model);return(0,se.createElement)("button",{key:a.workspace+"/"+a.id,"data-phone-bot-id":a.id,className:"gb-phone-bot-row bt-btn",type:"button",onClick:()=>n(a)},(0,se.createElement)(It,{bot:a,size:36}),(0,se.createElement)("span",{className:"bt-set-copy"},(0,se.createElement)("strong",null,a.name),(0,se.createElement)("span",{className:"bt-set-hint"},[Fo(o)||o,xu(Oa(a.model)),Ko(a.permission)].filter(Boolean).join(" \xB7 ")),(0,se.createElement)("span",{className:"bt-set-hint"},wu(a))),(0,se.createElement)(Io))}))}function Ba(e,t,n=0){let[a,o]=(0,se.useState)(null);return(0,se.useEffect)(()=>{if(!e)return;let s=new AbortController,r=i=>{s.signal.aborted||o({endpoint:e,route:t,refresh:n,...i})};return Co(e,t?{route:t}:null,s.signal).then(i=>r({data:i}),i=>r({error:i})),()=>s.abort()},[e,t,n]),a?.endpoint===e&&a?.route===t&&a?.refresh===n?a:{loading:!!e}}function Nu({close:e}){let[t,n]=(0,se.useState)(0),[a,o]=(0,se.useState)(null),[s,r]=(0,se.useState)(""),[i,c]=(0,se.useState)(!1),{data:l,error:u,loading:p}=Ba("phone-bots",null,t),f=()=>{o(null),n(g=>g+1)};return(0,se.createElement)(Pt,{title:a?h("Edit Bot"):vo(),close:()=>{i||e()},closeLabel:h("Close"),headerAside:!a&&(0,se.createElement)("button",{type:"button",className:"bt-soft bt-soft-sm","data-phone-bots-refresh":"",disabled:p,onClick:()=>{r(""),f()}},h("Refresh"))},a?(0,se.createElement)(Rg,{bot:a,saving:i,setSaving:c,cancel:()=>o(null),reload:f,onSaved:g=>{r(g.name),f()}}):(0,se.createElement)(se.Fragment,null,s&&(0,se.createElement)("p",{role:"status"},h("Saved {name}",{name:s})),p&&(0,se.createElement)("p",{role:"status"},h("Loading\u2026")),u&&(0,se.createElement)("p",{role:"alert"},ku(u)),l&&(0,se.createElement)(Eg,{...l,onEdit:g=>{r(""),o(g)}})))}function Ig(e){return[...e?.detected??[],...e?.custom??[]].filter(t=>/^local-[^/\s]+$/.test(t.route)&&!t.sandbox&&!t.accountProfileId&&!t.route.startsWith("local-sandbox-")&&t.signedIn!==!1)}function Cu(e){return{name:e.name,role:e.role??"",instructions:e.instructions??"",permission:e.permission??"",model:e.model,effort:e.effort??"",memoryMode:e.memoryMode||"godbot",memoryOff:!!e.memoryOff,memoryUpkeepOff:!!e.memoryUpkeepOff}}function Ag(e,t,n){let a=Cu(e),o={};for(let s of Object.keys(a)){if(t[s]===a[s])continue;let r=typeof t[s]=="string"?t[s].trim():t[s];r!==a[s]&&(o[s]=r)}if(Qt(t.model)!==Qt(e.model)){if(!n)return null;o.changeEngine=!0}return!t.name.trim()||!Object.keys(o).length?null:{workspace:e.workspace,id:e.id,version:e.version,changes:o}}function Rg({bot:e,saving:t,setSaving:n,cancel:a,reload:o,onSaved:s}){let[r,i]=(0,se.useState)(()=>Cu(e)),[c,l]=(0,se.useState)(!1),[u,p]=(0,se.useState)(null),f=Qt(r.model),g=f!==Qt(e.model),b=Ba("local-agents"),w=Ig(b.data),m=w.some(F=>F.route===f),y=Ba(m?"local-agent-models":null,f),x=y.data??[],S=x.find(F=>F.id===Oa(r.model)),I=S?.reasoning?.efforts??[],C=u?.code==="bot/conflict",B=Ag(e,r,c),A=async F=>{if(F.preventDefault(),!(!B||t||C)){n(!0),p(null);try{let ae=await Co("phone-bot-update",B);if(ae?.workspace!==e.workspace||ae.id!==e.id||!ae.version)throw new Error(ft("Could not verify the save. Refresh to check.","\u65E0\u6CD5\u786E\u8BA4\u4FDD\u5B58\u7ED3\u679C\uFF0C\u8BF7\u5237\u65B0\u67E5\u770B\u3002"));s(ae)}catch(ae){p(ae)}finally{n(!1)}}},j=F=>i(ae=>({...ae,...F})),U=F=>j({model:F,effort:F===e.model?e.effort??"":""}),W=(F,ae)=>({name:F,value:r[F],onChange:ye=>j({[F]:ye.target.value}),...ae}),J=(F,ae,ye)=>(0,se.createElement)("select",W(F,{className:"bt-select",...ye}),ae),ne=(F,ae,ye)=>(0,se.createElement)("label",{className:"gb-phone-toggle"},(0,se.createElement)("input",{name:F,type:"checkbox",checked:!r[F],disabled:ye,onChange:oe=>j({[F]:!oe.target.checked})}),ae);return(0,se.createElement)("form",{"data-phone-bot-edit":"",onSubmit:A},(0,se.createElement)("div",{className:"gb-phone-bot-heading"},(0,se.createElement)(It,{bot:e,size:32}),wu(e)),(0,se.createElement)("fieldset",{disabled:t},(0,se.createElement)("div",{className:"gb-phone-fields"},Vt(h("Bot name"),(0,se.createElement)("input",W("name",{className:"bt-input",required:!0,maxLength:40,autoFocus:!0}))),Vt(h("Label"),(0,se.createElement)("input",W("role",{className:"bt-input",maxLength:24})))),Vt(h("Instructions"),(0,se.createElement)("textarea",W("instructions",{className:"bt-input bt-input-area",placeholder:h("What this Bot is responsible for\u2026")}))),(0,se.createElement)("div",{className:"gb-phone-fields"},Vt(h("Local agent"),J("agent",[!m&&Rt(f,Fo(f)||f,!0),...w.map(F=>Rt(F.route,F.name))],{value:f,disabled:!w.length,onChange:F=>{let ae=F.target.value;l(!1),U(ae===Qt(e.model)?e.model:ae+"/default")}})),Vt(h("Model"),J("model",[!S&&Rt(r.model,xu(Oa(r.model)),!0),...x.map(F=>Rt(f+"/"+F.id,F.id==="default"?h("CLI default"):F.name||F.id))],{disabled:!x.length,onChange:F=>U(F.target.value)}))),(b.error||y.error)&&(0,se.createElement)("p",{role:"alert"},kn((b.error||y.error).message)),(b.loading||y.loading)&&(0,se.createElement)("p",{className:"bt-set-hint",role:"status"},h("Loading\u2026")),!m&&b.data&&(0,se.createElement)("p",{className:"bt-set-hint"},ft("This Agent is unavailable. You can still edit other settings.","\u8FD9\u4E2A Agent \u6682\u4E0D\u53EF\u7528\uFF0C\u4ECD\u53EF\u4FEE\u6539\u5176\u4ED6\u914D\u7F6E\u3002")),g&&(0,se.createElement)("label",{className:"gb-phone-toggle"},(0,se.createElement)("input",{type:"checkbox",checked:c,onChange:F=>l(F.target.checked)}),ft("Switch Agents and use the new Agent for future messages.","\u786E\u8BA4\u5207\u6362 Agent\uFF0C\u540E\u7EED\u6D88\u606F\u4EA4\u7ED9\u65B0\u7684 Agent \u5904\u7406\u3002")),(0,se.createElement)("div",{className:"gb-phone-fields"},Vt(h("Permissions"),J("permission",[!yu.includes(r.permission)&&Rt(r.permission,r.permission||h("Default"),!0),...yu.map(F=>Rt(F,Ko(F)))])),(I.length>0||r.effort)&&Vt(h("Thinking level"),J("effort",[Rt("",h("Default")),r.effort&&!I.some(F=>F.id===r.effort)&&Rt(r.effort,r.effort),...I.map(F=>Rt(F.id,xr(F)))]))),fi(r.permission)&&(0,se.createElement)("p",{className:"gb-phone-warning"},ft("Full access lets this Agent change files outside the workspace without asking.","\u5B8C\u5168\u6743\u9650\u5141\u8BB8 Agent \u76F4\u63A5\u4FEE\u6539\u5DE5\u4F5C\u533A\u4EE5\u5916\u7684\u6587\u4EF6\u3002")),(0,se.createElement)("details",null,(0,se.createElement)("summary",null,h("Memory")),Vt(h("Memory mode"),J("memoryMode",[Rt("godbot",h("Godbot only")),Rt("auto",h("Automatic selection")),Rt("inherit",h("Inherit local memory"))])),(0,se.createElement)("p",{className:"bt-set-hint"},h(r.memoryMode==="godbot"?"Disable native memory. Unsupported local Agents cannot start in this mode.":r.memoryMode==="auto"?"Private chats inherit local memory. Shared tasks request native memory off when supported.":"Use the Agent\u2019s own memory settings, including on shared tasks.")),ne("memoryOff",h("Use Godbot memory")),ne("memoryUpkeepOff",h("Memory upkeep"),r.memoryOff))),B&&(0,se.createElement)("p",{className:"bt-set-hint"},ft("Saving ends any active phone control for this Bot. Grant access again on your phone if needed.","\u4FDD\u5B58\u540E\uFF0C\u8FD9\u4E2A Bot \u6B63\u5728\u8FDB\u884C\u7684\u624B\u673A\u64CD\u63A7\u4F1A\u7ED3\u675F\u3002\u5982\u9700\u7EE7\u7EED\uFF0C\u8BF7\u5728\u624B\u673A\u4E0A\u91CD\u65B0\u6388\u6743\u3002")),u&&(0,se.createElement)("p",{role:"alert"},ku(u)),(0,se.createElement)("div",{className:"gb-modal-actions"},(0,se.createElement)("button",{type:"button",className:"bt-soft",disabled:t,onClick:a},h("Cancel")),C?(0,se.createElement)("button",{type:"button",className:"bt-btn bt-btn-primary",onClick:o},h("Refresh")):(0,se.createElement)("button",{type:"submit",className:"bt-btn bt-btn-primary",disabled:t||!B},h(t?"Saving\u2026":"Save changes"))))}var kt=Re(Oe(),1);var Lg=(0,kt.lazy)(()=>import("./computer-panels-X3JLXIKQ.js").then(e=>({default:e.ClusterPanel})));function Tu(e){let t=(0,kt.useSyncExternalStore)(eo,gn),n=bn(t),a=e.cardId||"",o=On(e.cardId?"Dispatch to worker":"Worker cluster");return(0,kt.createElement)(kt.Fragment,null,(0,kt.createElement)("div",null,(0,kt.createElement)("button",{type:"button",className:"wb-btn",onClick:()=>zt({panel:"cluster",cluster:a?"dispatch":"",clusterCard:a})},o)),a&&n.panel==="cluster"&&n.clusterCard===a?(0,kt.createElement)(kt.Suspense,{fallback:(0,kt.createElement)(Et,{variant:"panel",overlay:!0,label:h("Loading\u2026")})},(0,kt.createElement)(Lg,{...e,activeView:n.cluster,close:()=>zt({panel:""},{replace:!0,backToPanelParent:!0}),onView:r=>zt({panel:"cluster",cluster:r}),boardHref:r=>wl(t,{hash:r,panel:""})})):null)}var yo={fromHistory:!0};function Pa(e,t){let n=Bn(e,t);if(!n)return null;let a=n.botId??n.roomId;return a?Mo(a,n.sessionId):Mo(n.sessionId)}function Og(e,t,n){let a=n.chat??(n.legacySession?{sessionId:n.legacySession}:null);if(!a)return;let o=(u,p)=>Object.hasOwn(u,p)?u[p]:void 0,s=o(t.byId,a.sessionId),r=o(t.roomsById,a.sessionId),i=s??r;if(!i&&!o(t.agentOf,a.sessionId))return;let c=i?.sessionId??i?.id??a.sessionId,l=o(s?t.byId:t.roomsById,a.partId);i&&a.partId&&a.partId!==c&&l===i?(e.sessions.setMainSession(i.id),e.sessions.setViewedPart(i.id,a.partId)):e.uiWorkspace.openSession(c)}function Eu(e,t){let n,a,o=()=>{},s,r=!1,i=()=>s?.hooks?.roster.getSnapshot(),c=()=>e.sessions.activeTarget.getSnapshot(),l=(u,p)=>{!r||!u||u===n||(n=u,a=void 0,t(u,p))};return{navigate:l,close:()=>l(Pa(i(),c())??Gn),receive(u){u!==n&&(n=u,a=u,o())},bind(){r=!0;let u,p,f=c(),g=!1,b=!0,w=()=>{g=!1;let S=i();if(!b||!S?.ready)return;let{actions:I}=s;if(a!==void 0){let j=Do(a);if(a=void 0,j.workBoard?I.openWorkBoard(j.workBoard,yo):j.settings?I.openSettings(j.settings.page,j.settings.id,yo):(I.closeWorkBoard(yo),I.closeSettings(yo),Og(e,S,j)),f=c(),j.workBoard||j.settings)return;let U=Pa(S,f);U&&l(U,{replace:!0});return}let C=c(),B=s.hooks.ui.getSnapshot();if(B.workBoard||B.settings){f=C;return}let A=n===Gn||n==="";(C!==f||A)&&(f=C,l(Pa(S,C),{replace:A}))};o=()=>{g||(g=!0,queueMicrotask(w))};let m=()=>{s=e.slots.entries("sidebar.workspaces")[0]?.inject?.();let S=s?.hooks?.roster;S!==p&&(u?.(),p=S,u=S?.subscribe(o)),o()},y=e.slots.subscribe("sidebar.workspaces",m),x=e.sessions.activeTarget.subscribe(o);return m(),()=>{b=!1,r=!1,o=()=>{},x(),y(),u?.(),s=void 0}}}}var Bg=(0,D.lazy)(()=>import("./RemoteWorkspace-KREDXWL2.js").then(e=>({default:e.RemoteWorkspace}))),Pg=(0,D.lazy)(()=>import("./WorkspaceReview-MNNKAHZI.js").then(e=>({default:e.WorkspaceReview}))),Mg=Object.freeze({wide:!0}),Iu={en:{label:"Color scheme",system:"Follow system",light:"Light",dark:"Dark"},zh:{label:"\u663E\u793A\u6A21\u5F0F",system:"\u8DDF\u968F\u7CFB\u7EDF",light:"\u6D45\u8272",dark:"\u6DF1\u8272"},"zh-TW":{label:"\u986F\u793A\u6A21\u5F0F",system:"\u8DDF\u96A8\u7CFB\u7D71",light:"\u6DFA\u8272",dark:"\u6DF1\u8272"}};function Au({ctx:e}){let[t,n]=(0,D.useState)(Wa),a=e.get("locale"),o=(0,D.useSyncExternalStore)(a.subscribe,()=>a.getLocale().active,()=>a.getLocale().active),s=Iu[o]??Iu.en,r=i=>{n(i);try{localStorage.setItem(qa,i)}catch{}Ga(i),e.emit("theme/change")};return(0,D.createElement)("div",{className:"bt-set-row","data-standalone-appearance":""},(0,D.createElement)("div",{className:"bt-set-copy"},(0,D.createElement)("span",null,s.label)),(0,D.createElement)("div",{className:"bt-set-control"},(0,D.createElement)("select",{className:"bt-select","aria-label":s.label,value:t,onChange:i=>r(i.target.value)},(0,D.createElement)("option",{value:"system"},s.system),(0,D.createElement)("option",{value:"light"},s.light),(0,D.createElement)("option",{value:"dark"},s.dark))))}function Dg({ctx:e,snapshot:t,hostIdentity:n}){let a=e.get("locale"),o=(0,D.useSyncExternalStore)(a.subscribe,()=>a.getLocale().active,()=>a.getLocale().active);return(0,D.createElement)(D.Fragment,null,(0,D.createElement)("div",{className:"bt-set-row","data-standalone-locale":""},(0,D.createElement)("div",{className:"bt-set-copy"},(0,D.createElement)("span",null,"\u754C\u9762\u8BED\u8A00 (Language)"),(0,D.createElement)("span",{className:"bt-set-hint"},"\u5B9E\u65F6\u5207\u6362\u5DE5\u4F5C\u53F0\u8BED\u8A00")),(0,D.createElement)("div",{className:"bt-set-control"},(0,D.createElement)("select",{className:"bt-select","aria-label":"\u754C\u9762\u8BED\u8A00",value:o.startsWith("en")?"en":o==="zh-TW"?"zh-TW":"zh",onChange:s=>a.setLanguage(s.target.value)},(0,D.createElement)("option",{value:"zh"},"\u7B80\u4F53\u4E2D\u6587"),(0,D.createElement)("option",{value:"zh-TW"},"\u7E41\u9AD4\u4E2D\u6587"),(0,D.createElement)("option",{value:"en"},"English")))),(0,D.createElement)("div",{className:"bt-set-row","data-host-identity":""},(0,D.createElement)("div",{className:"bt-set-copy"},(0,D.createElement)("span",null,"\u5BBF\u4E3B\u6784\u5EFA\u6807\u8BC6 (Host identity)"),(0,D.createElement)("span",{className:"bt-set-hint"},`version=${n?.version??t?.version??"unknown"} \xB7 build=${n?.buildId??"unknown"} \xB7 assets=${String(n?.clientSha256??"").slice(0,12)||"n/a"}`))))}function _g({ctx:e,useRoster:t}){let n=t(a=>a);return(0,D.useEffect)(()=>{n?.ready&&e.sessions.syncFromSnapshot(n.bots,n.rooms,n.partActivity,n.agents,n.partTitles)},[e,n]),null}function jg({ctx:e,feed:t,client:n,hostIdentity:a}){let o=(0,D.useMemo)(()=>{let g=e.slots.entries("sidebar.workspaces")[0],b=typeof g?.inject=="function"?g.inject():null,w=b?.hooks?.roster,m=b?.hooks?.ui,y=b?.actions,x=I=>b?.hooks?.[I]?To(b.hooks[I]):void 0,S={useRoster:x("roster"),useWork:x("work"),useCards:x("cards"),useHeldCards:x("heldCards"),workStore:b?.hooks?.work};return{rosterStore:w,uiStore:m,actions:y,hooks:S}},[e,e.slots.getVersion("sidebar.workspaces")]),s=(0,D.useSyncExternalStore)(o.rosterStore?.subscribe??(()=>()=>{}),o.rosterStore?.getSnapshot??(()=>In),o.rosterStore?.getSnapshot??(()=>In)),r=(0,D.useMemo)(()=>{let f=o.uiStore;return f?To(f):(g=b=>b)=>g({})},[o.uiStore]),i=(0,D.useSyncExternalStore)(e.sessions.activeTarget.subscribe,e.sessions.activeTarget.getSnapshot,e.sessions.activeTarget.getSnapshot);(0,D.useEffect)(()=>{if(s?.ready){e.sessions.syncFromSnapshot(s.bots,s.rooms,s.partActivity,s.agents,s.partTitles);let f=e.sessions.list.getSnapshot();if(!Object.values(f.byId).find(b=>(b?.retainedBy?.mainView??0)>0)?.id&&s.mainBotId){let b=s.byId[s.mainBotId];e.sessions.setMainSession(b?.sessionId??s.mainBotId)}}},[e,s]);let c=o.hooks.workStore;(0,D.useEffect)(()=>{if(!c)return;let f=()=>e.sessions.syncRunning(c.getSnapshot()?.turns);return f(),c.subscribe(f)},[e,c,s?.ready]);let l=Bn(s,i)?.sessionId;(0,D.useEffect)(()=>{e.sessions.setCompletionUnread(l,!1)},[e,l]),(0,D.useEffect)(()=>{if(!(!t||!o.rosterStore))return t.subscribe("notice",f=>{if(f?.kind!=="message"&&f?.kind!=="group")return;let g=Bn(o.rosterStore.getSnapshot(),e.sessions.activeTarget.getSnapshot());f.sessionId!==g?.sessionId&&e.sessions.setCompletionUnread(f.sessionId,!0)})},[e,t,o.rosterStore]);let u=(0,D.useMemo)(()=>({...o.actions??{},godbot:{...o.actions?.godbot??{},updateSessionMeta:e.sessions.updateSessionMeta,hostIdentity:a}}),[o.actions,e,a]),p=(0,D.useCallback)(f=>{let g=i?.sessionId||f;g&&e.sessions.setViewedPart(g,null)},[i?.sessionId,e]);return(0,D.createElement)(yl,{roster:s,rosterStore:o.rosterStore,hooks:o.hooks,activeTarget:i,client:n,actions:u,useUi:r,feed:t,onResetPart:p})}function _x(e){let{ctx:t}=e,n=(0,D.useSyncExternalStore)(eo,gn),a=bn(n),o=(0,D.useMemo)(()=>hs(t.connection),[t]),s=(0,D.useCallback)(w=>{let m=bn(gn()),y=!w||w==="workbenches"&&["desktop","cluster"].includes(m.panel);zt({panel:w},{replace:y,backToPanelParent:y})},[]),r=(0,D.useCallback)(()=>s("workbenches"),[s]),i=(0,D.useCallback)(()=>s("inbox"),[s]),c=(0,D.useCallback)(()=>s("transfer"),[s]),l=(0,D.useCallback)(w=>{let m=bn(gn());zt({hash:na(w.id,w.id===m.peerId?m.hash:void 0),panel:"",localHash:m.isRemote?void 0:m.hash},{replace:m.panel==="workbenches"})},[]),u=fl(a.panel==="workbenches",{peerId:a.peerId,location:n,onSelected:l}),p=(0,D.useCallback)((w,m)=>zt({hash:w},m),[]),f=(0,D.useCallback)((w,m)=>p(na(a.peerId,w),m),[p,a.peerId]),g=()=>{let w=window.history.state?.godbotLocalHash,m=typeof w=="string"&&w.startsWith("#")?w:"#/godbot";zt({hash:m,panel:""},{replace:a.panel==="workbenches"})},b=u.selectedPeer;return(0,D.useLayoutEffect)(()=>$n(t.get("locale")),[t]),(0,D.useEffect)(()=>{let w=Xt(mu+qn+fu+hu+vu,"workspace-controls");return()=>w.remove()},[]),(0,D.useLayoutEffect)(()=>{if(!a.isRemote)return;let w=ed(),m=La();return()=>{m(),w()}},[a.isRemote]),(0,D.createElement)(D.Fragment,null,a.isRemote?b?(0,D.createElement)(D.Suspense,{fallback:(0,D.createElement)(Et,{variant:"boot",title:b.name||h("Remote workbench"),label:h("Connecting\u2026")})},(0,D.createElement)(Bg,{key:b.id,selection:u,manage:r,local:g,colorSchemeControl:(0,D.createElement)(Au,{ctx:t}),launchSessions:()=>s("remote-session"),route:a.hash,onNavigate:f})):(0,D.createElement)(zg,{route:a,selection:u,openPicker:r,goLocal:g}):(0,D.createElement)($g,{...e,client:o,openPicker:r,openInbox:i,openTransfer:c,hash:a.hash,navigateHash:p}),(0,D.createElement)(kl,{client:o,route:a,setPage:s,selection:u,goLocal:g}))}function zg({route:e,selection:t,openPicker:n,goLocal:a}){let o=!e.peerId||t.restoreError,s=t.choices.find(i=>i.id===e.peerId)?.name,r=(0,D.createElement)(D.Fragment,null,t.restoreError&&(0,D.createElement)("button",{type:"button",className:"bt-soft",onClick:t.retry},h("Refresh")),(0,D.createElement)("button",{type:"button",className:"bt-soft",onClick:n},On("Remote Access")),(0,D.createElement)("button",{type:"button",className:"bt-soft",onClick:a},On("This device")));return(0,D.createElement)(ta,{"data-godbot-remote-workbench":"",header:(0,D.createElement)("h1",null,s||h("Remote workbench"))},o?(0,D.createElement)("div",{className:"gb-sv-empty"},(0,D.createElement)("p",{role:"alert"},t.restoreError?kn(t.restoreError):h("Connection unavailable")),(0,D.createElement)("div",{className:"gb-chat-tools"},r)):(0,D.createElement)(Et,{variant:"boot",contained:!0,title:s||h("Remote workbench"),label:h("Connecting\u2026"),actions:r}))}function $g({ctx:e,feed:t,snapshot:n,hostIdentity:a,baseHooks:o,client:s,openPicker:r,openInbox:i,openTransfer:c,hash:l,navigateHash:u}){let[p,f]=(0,D.useState)(!1),[g,b]=(0,D.useState)(!1),w=(0,D.useMemo)(()=>Ua(e.slots,o),[e.slots,o]),m=(0,D.useMemo)(()=>Eu(e,u),[e,u]);(0,D.useLayoutEffect)(()=>m.receive(l),[m,l]),(0,D.useLayoutEffect)(()=>{let J=e.slots.register({name:"conversation.session.header",priority:0,inject:()=>{let oe=e.sessions.activeTarget.getSnapshot();return{sessionId:oe?.partId||oe?.sessionId||"",hooks:o}}},()=>null),ne=e.slots.register({name:"settings.general.item",id:"color-scheme",order:1},()=>(0,D.createElement)(Au,{ctx:e})),F=e.slots.register({name:"settings.general.item",id:"standalone-info",order:2},()=>(0,D.createElement)(Dg,{ctx:e,snapshot:n,hostIdentity:a})),ae=m.bind(),ye=gu(e,s,{manageLocale:!1,locationRoute:m,clusterButton:oe=>(0,D.createElement)(Tu,oe),computerButton:({wide:oe})=>(0,D.createElement)(D.Fragment,null,(0,D.createElement)(Su,{wide:oe,onOpen:()=>b(!0)}),(0,D.createElement)(xl,{onOpen:r})),onInbox:i,onTransfer:c});return f(!0),()=>{f(!1),ae(),ye?.(),F(),ne(),J()}},[e,s,o,n,a,r,i,c,m]);let y=(0,D.useSyncExternalStore)(e.sessions.activeTarget.subscribe,e.sessions.activeTarget.getSnapshot,e.sessions.activeTarget.getSnapshot),x=y?.partId||y?.sessionId||"",S=(0,D.useSyncExternalStore)(J=>e.slots.subscribe("sidebar.workspaces",J),()=>e.slots.getVersion("sidebar.workspaces"),()=>e.slots.getVersion("sidebar.workspaces")),I=(0,D.useSyncExternalStore)(J=>e.slots.subscribe("sidebar.settings",J),()=>e.slots.getVersion("sidebar.settings"),()=>e.slots.getVersion("sidebar.settings")),B=e.slots.entries("sidebar.workspaces")[0]?.inject?.()?.hooks?.roster,A=(0,D.useMemo)(()=>({wide:!0,renderSlot:w}),[w]),j=(0,D.useMemo)(()=>x?{sessionId:x}:null,[x]),U=e.get("workspaceReview"),W=(0,D.useSyncExternalStore)(U.subscribe,()=>U.getSnapshot()!==null,()=>U.getSnapshot()!==null);return(0,D.createElement)(D.Fragment,null,(0,D.createElement)(ta,{sidebar:(0,D.createElement)(D.Fragment,null,(0,D.createElement)(xn,{slots:e.slots,name:"sidebar.workspaces",baseHooks:o,props:Mg}),(0,D.createElement)("div",{className:"gb_footArea"},(0,D.createElement)("div",{className:"gb_footerActions"}),(0,D.createElement)("div",{className:"gb_settingsArea"},(0,D.createElement)(xn,{slots:e.slots,name:"sidebar.settings",baseHooks:o,props:A})))),header:(0,D.createElement)(D.Fragment,null,(0,D.createElement)("div",{className:"gb_headerLeading"}),j?(0,D.createElement)(xn,{slots:e.slots,name:"conversation.session.header",baseHooks:o,props:j}):null)},p?(0,D.createElement)(jg,{ctx:e,feed:t,client:s,hostIdentity:a}):(0,D.createElement)(Et,{variant:"boot",contained:!0,title:"Godbot",label:h("Setting up your Main Bot\u2026")})),(0,D.createElement)(xn,{slots:e.slots,name:"shell.overlay",baseHooks:o}),g&&(0,D.createElement)(Nu,{close:()=>b(!1)}),W?(0,D.createElement)(D.Suspense,{fallback:(0,D.createElement)(Et,{variant:"panel",overlay:!0,label:h("Loading\u2026")})},(0,D.createElement)(Pg,{state:U})):null,B&&!p?(0,D.createElement)(_g,{ctx:e,useRoster:J=>(0,D.useSyncExternalStore)(B.subscribe,()=>J(B.getSnapshot()),()=>J(B.getSnapshot()))}):null)}function jx(e){return Fa(e)}export{_x as AppShell,Ga as applyColorScheme,jx as createAppBaseHooks,Wa as readColorSchemePref};
