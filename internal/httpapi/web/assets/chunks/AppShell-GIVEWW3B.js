import{$a as qo,A as Ms,Aa as $i,B as sn,Ba as Fi,C as Ds,Ca as Ui,D as Bo,Da as ln,E as _s,Ea as qi,F as js,Fa as Wi,G as zs,Ga as Gi,H as $s,Ha as Vi,I as Mo,Ia as Hi,Ja as Ki,K as Ws,Ka as Ji,La as Yi,Ma as Qi,N as _o,Na as Xi,P as Gs,Pa as Zi,Q as Vs,Qa as el,R as Hs,Ra as Vn,S as Ks,Sa as tl,T as Js,Ta as nl,U as Ys,Ua as $o,V as Qs,Va as ol,W as Xs,Wa as al,X as Zs,Xa as Fo,Y as ei,Z as pi,_ as mi,_a as il,a as Xa,ab as Tn,b as _n,c as Za,ca as hi,d as er,da as vi,e as tr,ea as wi,f as nr,fa as yi,g as wr,ga as xi,h as zr,ha as ki,i as $r,ia as Si,j as Lo,ja as Ni,jb as ll,k as Jt,ka as Ci,kb as cl,l as Mt,la as zo,m as Fr,ma as Ti,n as Ur,na as Ei,nb as dl,o as Wr,oa as Ii,ob as Wo,p as Gr,pa as Ai,pb as gl,q as Cs,qa as Ri,qb as ml,r as Ts,ra as Li,s as Es,sa as Oi,t as Is,ta as Pi,u as As,ua as Bi,v as Rs,va as Mi,w as Ls,wa as Di,x as Os,xa as _i,y as Ps,ya as ji,z as Bs,za as zi}from"./chunk-VDAW657A.js";import{a as Et,b as Br,c as Mr,h as Dr,j as Nn,l as _r,n as jr,o as Ro,p as jo,q as fi}from"./chunk-MMQ5YYZ5.js";import{A as sl,D as Ut,E as Go,F as Vo,G as ul,H as pl,L as bl,M as qt,N as Kn,O as It,a as or,b as wn,c as ar,d as $t,e as bi,h as gi,p as rl,t as Be,u as Ue,v as Tt,w as Uo,x as vt,y as Yt,z as Hn}from"./chunk-WN5ZNRJU.js";import{a as zn,d as vr,e as To,f as Eo}from"./chunk-Q7ESSNCL.js";import{a as La,b as Oa,c as Pa}from"./chunk-B3Y3MYBT.js";import{a as vo,b as Aa,c as mn,e as Ra}from"./chunk-IBVRF2SU.js";import"./chunk-Q22WSZCA.js";import{a as Cn}from"./chunk-YPI5GYK7.js";import{b as ii,d as li,f as ci,i as di,k as ui}from"./chunk-KNF5QJ6Y.js";import{$b as Do,Ac as si,Ba as es,Bb as ys,Ca as ts,Da as ns,Db as rn,G as Ir,Ga as os,Ha as as,Ia as rs,Jb as xs,K as Bt,M as Ar,Ma as ss,Oa as is,Sa as ls,Vb as ks,Wa as cs,Xb as Ss,Yb as Ns,a as Kt,aa as qr,b as jn,bb as ds,c as gr,cb as us,d as mr,db as ps,dc as Fs,e as fr,ec as Us,g as hr,gb as bs,hb as gs,ia as an,ib as ms,ja as Vr,ka as Hr,kc as qs,lc as ti,m as Io,mc as ni,n as yr,na as Kr,nb as fs,nc as oi,o as kn,p as xr,pa as Jr,pb as Po,pc as ai,q as kr,qc as ri,r as $n,ra as Yr,sa as Qr,t as Sr,tb as hs,v as Ao,vb as vs,wa as Xr,x as Nr,xb as ws,y as Cr,ya as Zr,z as Er}from"./chunk-FVZTSBTD.js";import{A as No,B as Co,C as at,D as xn,E as ur,I as pr,J as br,N as Tr,Q as Lt,R as Oo,T as Gn,d as So,f as sr,g as ir,h as lr,q as yn,r as cr,y as dr}from"./chunk-XVSECSSW.js";import"./chunk-LZCOAIKT.js";import{Ba as Lr,D as Ga,Da as Or,Ea as Pr,F as Va,Fa as on,Ga as Wn,H as fn,I as yo,K as xo,L as hn,O as ko,P as Ha,Q as Ka,R as vn,S as Ja,W as nn,Y as Ya,Z as Qa,a as zt,d as Ht,da as rr,e as Fa,ea as Ft,f as Ua,i as qa,j as Wa,ma as Ee,na as Fn,qa as Un,r as Dn,ra as qn,ta as Sn,za as Rr}from"./chunk-XTAYA6BD.js";import"./chunk-6LAT5ADO.js";import{a as kt}from"./chunk-ZZ2EOYHI.js";import{a as Ba,f as Gt,g as Vt}from"./chunk-BMAMBJK5.js";import{b as wo,c as jt,d as Da,j as _a,k as Mn,l as ja,m as za,n as $a}from"./chunk-KSLX3I5X.js";import{a as Ia}from"./chunk-6EYYKFYH.js";import{a as Pe,c as Pn,d as h,e as Ma,f as Bn}from"./chunk-YRJFGBH3.js";import{b as Le}from"./chunk-6DHFEWGX.js";var B=Le(Pe(),1);var Ge=Le(Pe(),1);var fl=["--bt-skin-main","--bt-skin-sidebar","--bt-skin-card"],Ru=/^#([0-9a-f]{3,4}|[0-9a-f]{6}|[0-9a-f]{8})$/i,Lu=/^rgba?\(\s*([\d.]+)[\s,]+([\d.]+)[\s,]+([\d.]+)(?:\s*[,/]\s*([\d.]+)(%?))?\s*\)$/i;function En(e){let t=String(e??"").trim(),n=Ru.exec(t);if(n!==null){let o=n[1],r=l=>{let c=o.length<=4?o[l]+o[l]:o.slice(l*2,l*2+2);return Number.parseInt(c,16)},s=o.length===4||o.length===8?r(3)/255:1;return{r:r(0),g:r(1),b:r(2),a:s}}let a=Lu.exec(t);if(a!==null){let o=a[4]===void 0?1:a[5]==="%"?Number(a[4])/100:Number(a[4]);return{r:Number(a[1]),g:Number(a[2]),b:Number(a[3]),a:Math.max(0,Math.min(1,o))}}}var Jn=e=>Math.max(0,Math.min(255,Math.round(e))).toString(16).padStart(2,"0"),Yn=({r:e,g:t,b:n},a)=>`#${Jn(e)}${Jn(t)}${Jn(n)}${Jn(a*255)}`,hl=e=>En(e)?.a??1;function Ou({main:e,sidebar:t,colors:n},{minAlpha:a=.7}={}){let o={},r=c=>Math.min(1,Math.max(c,a)),s=hl(e),l=hl(t);if(s<1){let c=r(s);o["--bt-skin-main"]=Yn(En(n.main)??{r:252,g:252,b:252},c),o["--bt-skin-card"]=Yn(En(n.card)??{r:255,g:255,b:255},c)}return l<1&&(o["--bt-skin-sidebar"]=Yn(En(n.sidebar)??{r:247,g:247,b:247},r(l))),o}function vl(e,t,{minAlpha:n=.7}={}){let a=e?.body;if(a===void 0)return{};let r=a.hasAttribute?.("data-ds-dark-theme")===!0?t.dark:t.light,s={main:r.bg,sidebar:r.sidebar,card:r.card},l=e.defaultView?.getComputedStyle?.(a),c=i=>{let u=l?.getPropertyValue?.(i)?.trim()??"";if(u===""||En(u)!==void 0)return u;let p=e.createElement("canvas");p.width=p.height=1;let m=p.getContext("2d");m.fillStyle=u,m.fillRect(0,0,1,1);let[g,b,k,f]=m.getImageData(0,0,1,1).data;return Yn({r:g,g:b,b:k},f/255)};return Ou({main:c("--dsw-alias-bg-base"),sidebar:c("--dsw-specific-sidebar-fill"),colors:s},{minAlpha:n})}function wl(e,t){let n=e?.body;return{apply:()=>{if(n===void 0)return;let o=t()??{};for(let r of fl)o[r]===void 0?n.style.removeProperty(r):n.style.getPropertyValue?.(r)!==o[r]&&n.style.setProperty(r,o[r])},clear(){if(n!==void 0)for(let o of fl)n.style.removeProperty(o)}}}var re=Le(Pe(),1);var Ml=Le(Ia(),1);var ut=Le(Pe(),1);var Ho=Et.notify;function yl({before:e,after:t,viewing:n,focused:a,enabled:o,muted:r,group:s}){if(e===void 0||o!==!0||r===!0||n===!0&&a===!0)return;let l=e?.pendingInteraction!==void 0;if(t?.pendingInteraction!==void 0&&(!l||t.pendingInteraction!==e.pendingInteraction))return"question";if(s!==!0&&t?.completionUnread===!0&&e?.completionUnread!==!0)return"reply"}function xl({title:e,kind:t}){let n=String(e??"").trim().slice(0,60),a=h(t==="question"?"Waiting for your answer":"A new reply is waiting");return{title:n===""?"Godbot":n,body:a}}function kl(e){try{let t=JSON.parse(e??"null");if(t===null||typeof t!="object")return{enabled:!0,muted:{}};let n=t.muted!==null&&typeof t.muted=="object"?Object.fromEntries(Object.entries(t.muted).filter(([,a])=>a===!0)):{};return{enabled:t.enabled!==!1,muted:n}}catch{return{enabled:!0,muted:{}}}}function Sl(e,t){let n=typeof t.enabled=="boolean"?t.enabled:e.enabled,a={...e.muted};return t.mute!==void 0&&(t.mute.on===!0?a[t.mute.id]=!0:delete a[t.mute.id]),{enabled:n,muted:a}}function Nl(e){let t=0;for(let n of e??[])(n.unread===!0||n.pending===!0)&&(t+=1);return t}function Cl({statuses:e,roster:t,approvals:n=[]}){let a=[];for(let[o,r]of[[!1,t.bots??[]],[!0,t.rooms??[]]])for(let s of r){let l=s.sessionId??s.id,c=e?.get(l),i=t.questions?.[l],u=n.filter(g=>o?g.roomId===s.id:g.roomId===void 0&&g.botId===s.id),p=c?.pendingInteraction,m=[...i?[`question:${i.id}`]:[],...u.map(g=>`approval:${g.id}`),...p!==void 0?[`interaction:${p?.id??p?.kind??"pending"}`]:[]].sort();c===void 0&&m.length===0||a.push({id:s.id,sessionId:l,name:s.name,group:o,unread:c?.completionUnread===!0,pending:m.length>0,status:{...c,pendingInteraction:m.length>0?m.join("|"):void 0}})}return a}var Pu=e=>Promise.resolve(Xn()?.notify?.(e)).catch(()=>{}),Xn=()=>typeof window>"u"?void 0:Kt(),Jo=()=>kl(typeof localStorage>"u"?null:localStorage.getItem(Ho)),Bu=e=>{try{localStorage.setItem(Ho,JSON.stringify(e))}catch{}return e},Ko=new Set,Qn=Jo();function Mu(){let[,e]=(0,ut.useState)(0);return(0,ut.useEffect)(()=>{let t=()=>e(n=>n+1);return Ko.add(t),()=>{Ko.delete(t)}},[]),Qn}function Tl(e){Qn=Bu(Sl(Qn,e));for(let t of Ko)t();return Qn}function El({useSessions:e,useSessionStatus:t,useRoster:n,useWork:a,actions:o}){let r=a(u=>u),s=n(u=>u),l=t(u=>u),c=e(u=>Object.values(u.byId).find(p=>(p?.retainedBy?.mainView??0)>0)?.id??null),i=(0,ut.useRef)(new Map);return(0,ut.useEffect)(()=>{Xn()?.onOpenSession?.(p=>{o.openSession?.(p)})},[]),(0,ut.useEffect)(()=>{let u=Jo(),p=document.hasFocus?.()!==!1&&document.visibilityState!=="hidden",m=Cl({statuses:l,roster:s,approvals:r.approvals}),g=new Map;for(let b of m){let{id:k,sessionId:f,name:w,group:y,status:x}=b,I=i.current.get(k);g.set(k,x);let C=yl({before:I,after:x,viewing:c===f,focused:p,enabled:u.enabled,muted:u.muted[k]===!0,group:y});C!==void 0&&Pu({sessionId:k,...xl({title:w,kind:C})})}i.current=g,Xn()?.setBadge?.(Nl(m))},[l,c,s,r]),null}function Il(){let e=Mu(),[t,n]=(0,ut.useState)(void 0);(0,ut.useEffect)(()=>{let o=!1;return Promise.resolve(Xn()?.notifyStatus?.()).then(r=>{o||n(r)}).catch(()=>{}),()=>{o=!0}},[]);let a=t==="denied";return(0,ut.createElement)("div",{className:"bt-set-row"},(0,ut.createElement)("div",{className:"bt-set-copy"},(0,ut.createElement)("span",null,h("Notifications")),(0,ut.createElement)("span",{className:"bt-set-hint"},h("Tell me when a Bot answers while I am looking elsewhere.")),a?(0,ut.createElement)("span",{className:"bt-set-hint bt-danger",role:"alert"},h("System notifications are turned off for Godbot. Unread marks still show them.")):null),(0,ut.createElement)("div",{className:"bt-set-control"},(0,ut.createElement)(rn,{label:h("Notifications"),on:e.enabled===!0,onChange:o=>Tl({enabled:o})})))}function Yo(e){return Jo().muted[e]===!0}function Al(e){return Tl({mute:{id:e,on:!Yo(e)}})}function Qo({mode:e,plain:t=!1}){return{shell:e==="bot",conversation:e==="bot"&&!t}}var cn=["shell","conversation"];function Rl(e,t){for(let n of[...e].reverse())try{n?.()}catch(a){console.warn(`[Godbot] ${t}`,a)}}function Ll(e,{onError:t}={}){let n={shell:[],conversation:[]},a=l=>{let c=n[l];n[l]=[],Rl(c,`withdraw ${l}`)},o=l=>{let c=[];try{for(let i of e[l]())i&&c.push(i());return n[l]=c,!0}catch(i){return Rl(c,`roll back ${l}`),console.warn(`[Godbot] install ${l}`,i),t?.(l,i),!1}},r={},s={reconcile(l){r=l;for(let c of[...cn].reverse())l[c]||a(c);for(let c of cn)if(!(!l[c]||n[c].length>0)&&!o(c))break},remount(l,c=r){if(cn.includes(l)){for(let i of cn.slice(cn.indexOf(l)+1))a(i);a(l),s.reconcile(c)}},dispose(){for(let l of[...cn].reverse())a(l)}};return s}function dn(e,{priority:t,key:n,id:a}){if(t===void 0)return;let o=e.filter(r=>(n===void 0||r.options?.key===n)&&(a===void 0||r.options?.id===a)).map(r=>(r.options?.priority??0)-1);return Math.min(t,...o)}var Du=Gt(()=>import("./settings-LTCHCAXJ.js").then(e=>({default:e.SettingsDialog}))),_u={"settings.launcher":{kind:"single",scope:"root"},"settings.trigger":{kind:"single",scope:"root"},"settings.header":{kind:"single",scope:"root"},"settings.action":{kind:"list",scope:"root"},"settings.close":{kind:"single",scope:"root"},"settings.section":{kind:"list",scope:"root"},"settings.section.icon":{kind:"list",scope:"root",inline:!0},"settings.onboarding":{kind:"list",scope:"root"},"settings.general.item":{kind:"list",scope:"root"}},ju=new Set(["welcome-notice"]),zu=160,$u=2e3,Fu=800,Dl=new Set(["checking","downloading","verifying","installing"]);function Zo(e){let t=e,n=new Set;return{getSnapshot:()=>t,subscribe:a=>(n.add(a),()=>n.delete(a)),set:a=>{t=typeof a=="function"?a(t):a;for(let o of[...n])o()}}}var Uu=e=>(typeof e=="function"?e():e)??"";function Xo(e,t,n,a){let o=-1,r=-1,s=[];return{getSnapshot:()=>{let l=e.getVersion(n),c=t()?.getSnapshot?.()?.revision??0;return(l!==o||c!==r)&&(o=l,r=c,s=a(e.entries(n))),s},subscribe:l=>{let c=[e.subscribe(n,l)],i=t();return typeof i?.subscribe=="function"&&c.push(i.subscribe(l)),()=>{for(let u of c)u()}}}}var _l=(e,t)=>e.order-t.order,qu=e=>e.map(t=>({id:t.options.id??"",order:t.options.order??0,label:Uu(t.options.label)})).sort(_l),jl=e=>e.map(t=>({id:t.options.id??"",order:t.options.order??0})).sort(_l),Wu=e=>jl(e).filter(t=>!ju.has(t.id));function Gu(e){let t=Zo({failed:!1,opening:!1}),n=!0,a=!1,o=e?.subscribe(r=>{n&&(a=!0,t.set(s=>({...s,presentation:r,failed:!1})))});return e?.status().then(r=>{n&&!a&&t.set(s=>({...s,presentation:r}))},()=>{n&&!a&&t.set(r=>({...r,failed:!0}))}),{store:t,open:()=>{let r=t.getSnapshot();!n||e===void 0||r.opening||Dl.has(r.presentation?.phase)||(t.set({...r,opening:!0}),e.open().catch(()=>{n&&t.set(s=>({...s,failed:!0}))}).finally(()=>{n&&t.set(s=>({...s,opening:!1}))}))},dispose:()=>{n=!1,o?.()}}}function Vu(e){let t=Object.values(e?.byId??{}).find(n=>(n?.retainedBy?.mainView??0)>0);return e?.phase==="ready"&&(t===void 0||t.blank===!0)}function Hu({steps:e,requested:t,active:n,completed:a}){return t!==void 0?e.find(o=>o.id===t):n?e.find(o=>!a.has(o.id)):void 0}function Ku(e){let[t,n]=(0,re.useState)(!1),[a,o]=(0,re.useState)(!1),r=(0,re.useRef)(e),s=(0,re.useRef)(void 0);return(0,re.useLayoutEffect)(()=>{let l=r.current;if(r.current=e,e!=="connected"){n(!1);return}(l==="disconnected"||l==="connecting")&&n(!0)},[e]),(0,re.useLayoutEffect)(()=>{if(!t||a)return;let l=setTimeout(()=>n(!1),$u);return()=>clearTimeout(l)},[t,a]),(0,re.useLayoutEffect)(()=>{if(e==="connecting"){s.current=Date.now();return}let l=s.current;if(l===void 0)return;s.current=void 0;let c=Fu-(Date.now()-l);if(c<=0)return;o(!0);let i=setTimeout(()=>o(!1),c);return()=>{clearTimeout(i),o(!1)}},[e]),e==="connecting"||a?"connecting":e==="disconnected"?"disconnected":t?"recovered":void 0}var Ol={check:"Could not check for updates. Try again later.","check-network":"Could not check for updates. Check your connection and try again.",download:"Could not download the update. Try again.","download-network":"Could not download the update. Check your connection and try again.",install:"Could not install the update. Try again later.","install-network":"Could not install the update. Check your connection and try again.","stop-failed":"Tasks could not stop safely, so the update was not installed. Try again later.","tasks-changed":"New tasks started. Confirm again to stop them and update.","tasks-unavailable":"Task status is not available. Try again when the workspace is ready.","fullscreen-timeout":"Could not leave full screen. Leave full screen and try again."};function zl(e){let{presentation:t,failed:n}=e;if(n||t===void 0)return{label:h("Retry update"),detail:h("Retry update")};let a={idle:"",checking:h("Checking for updates\u2026"),available:h("New version"),downloading:h("{percent}%",{percent:t.percent??0}),verifying:h("Verifying the update\u2026"),installing:h("Getting ready to restart\u2026"),ready:h("Install and restart"),error:h("Retry update")}[t.phase]??"";return t.phase==="checking"||t.phase==="verifying"||t.phase==="installing"?{label:a,detail:t.version??a}:t.phase==="error"?{label:a,detail:h(Ol[t.failure??"install"]??Ol.install)}:t.phase==="downloading"&&t.version!==void 0?{label:a,detail:h("Downloading the update: {percent}%, version {version}",{percent:t.percent??0,version:t.version})}:{label:a,detail:t.version===void 0?a:h("{label}: {version}",{label:a,version:t.version})}}var $l=e=>e.failed||e.presentation!==void 0&&e.presentation.phase!=="idle";function Ju({view:e,hidden:t,onOpen:n}){if(t||!$l(e))return null;let a=zl(e),o=e.failed||e.presentation?.phase==="error",r=e.opening||Dl.has(e.presentation?.phase);return(0,re.createElement)(Mn,{label:a.detail,side:"top"},(0,re.createElement)("button",{type:"button",className:"bt-dsh-update","aria-label":a.label,"aria-disabled":r,onClick:()=>{r||n()}},(0,re.createElement)("span",{className:"bt-dsh-update-icon","aria-hidden":!0},o?(0,re.createElement)("span",{className:"bt-dsh-update-dot"}):r?(0,re.createElement)($a,{size:14,className:"bt-spin"}):(0,re.createElement)(za,{size:14})),(0,re.createElement)("span",null,a.label)))}function Yu({useDesktopUpdate:e,useConnectionState:t}){let n=e(r=>r),a=t(r=>r);if((a==="disconnected"||a==="connecting")&&n.presentation?.phase!=="installing"||!$l(n))return null;let o=zl(n);return(0,re.createElement)(Mn,{label:o.detail,side:"right"},(0,re.createElement)("span",{role:"img","aria-label":o.label,className:"bt-dsh-update-badge"}))}function Qu({wide:e}){return(0,re.createElement)(re.Fragment,null,(0,re.createElement)(fn),e?(0,re.createElement)("span",{className:"bt-settings-trigger-label"},h("Settings")):null)}function Xu(e){let{wide:t,renderSlot:n,actions:a,useUi:o,useRoster:r,useUpdate:s,useSessions:l,useSections:c,useGeneralItems:i,useOnboardingSteps:u,useOnboardingRequest:p,useConnectionState:m,useDesktopUpdate:g,useSettingsShortcut:b,reconnect:k,openDesktopUpdate:f,openOnboarding:w,finishOnboarding:y,holdSeat:x}=e,I=o(P=>P.settings),C=r(P=>P),O=c(P=>P),A=i(P=>P),z=u(P=>P),U=p(P=>P),q=m(P=>P),te=g(P=>P),K=b(P=>P),se=l(Vu),[le,Re]=(0,re.useState)(()=>new Set);(0,re.useEffect)(()=>{se||Re(new Set)},[se]);let oe=Hu({steps:z,requested:U,active:se,completed:le}),be=(0,re.useRef)(oe);(0,re.useEffect)(()=>{let P=be.current===void 0&&oe!==void 0;be.current=oe,P&&I&&a.closeSettings()},[oe,I]);let ze=P=>{y(),Re(E=>E.has(P)?E:new Set([...E,P]))},ke=Ku(q),$e=te.presentation?.phase==="installing",[Oe,Ye]=on(I,zu),fe=!!Oe;(0,re.useEffect)(()=>fe?a.holdSettingsLook?.():void 0,[fe]),(0,re.useLayoutEffect)(()=>x?.(),[]);let Se=I!=null,Fe=()=>a.openSettings("general");return(0,re.createElement)(re.Fragment,null,(0,re.createElement)("div",{className:"bt-settings-row","data-rail":t?void 0:""},n("settings.launcher",{wide:t,settingsOpen:Se,openSettings:Fe,openOnboarding:w,...K?.keys?.length?{settingsShortcut:{keys:K.keys,aria:K.aria}}:{}},{fallback:(0,re.createElement)(Mn,{disabled:Se,label:h("Settings"),shortcutKeys:K?.keys},(0,re.createElement)("button",{type:"button",className:"bt-settings-trigger","aria-label":h("Settings"),"aria-keyshortcuts":K?.aria,"aria-haspopup":"dialog","aria-expanded":Se,onClick:Fe},n("settings.trigger",{wide:t})))}),(0,re.createElement)(ja,{state:t&&!$e?ke:void 0,disconnectedLabel:h("Connection lost. Refresh to retry"),connectingLabel:h("Reconnecting"),recoveredLabel:h("Connected"),reconnectActionLabel:h("Connection lost. Reconnect now"),restartActionLabel:h("Connection dropped and retrying. Reconnect now"),onReconnect:k}),t?(0,re.createElement)(Ju,{view:te,hidden:ke!==void 0&&!$e,onOpen:f}):null),Oe?(0,Ml.createPortal)((0,re.createElement)(Vt,{fallback:(0,re.createElement)(kt,{variant:"panel",overlay:!0,label:h("Loading\u2026")})},(0,re.createElement)(Du,{page:Oe.page,id:Oe.id,roster:C,actions:a,useUpdate:s,leaving:Ye,dsh:{sections:O,items:A,renderSlot:n}})),document.body):null,oe!==void 0?n("settings.onboarding",{stepId:oe.id,explicit:U!==void 0,complete:()=>ze(oe.id),openSection:P=>{y(),a.openSettings(...Zu(P))}},{only:oe.id}):null)}function Zu(e){return e==="general"?["general"]:e==="models"?["models"]:["dsh",e]}function Pl(e,t,n){let a=e?.version!==t?.version?"version":"commit";return[e?.[a]??n,t?.[a]??n]}function Bl({label:e,from:t,to:n,done:a}){return(0,re.createElement)(re.Fragment,null,(0,re.createElement)("span",{className:"bt-release-label"},e),(0,re.createElement)("span",{className:`bt-release-name${a?" bt-release-faded":""}`},t),(0,re.createElement)("span",{"aria-hidden":!0,className:`bt-release-line${a?" bt-release-done":""}`}),(0,re.createElement)("span",{className:`bt-release-name${a?"":" bt-release-faded"}`},n))}function ep({useReleaseChange:e,dismissRelease:t,reloadPage:n}){let a=e(i=>i);if(a==null)return null;let o=h("Unknown"),[r,s]=Pl(a.previous,a.host,o),[l,c]=Pl(a.page,a.host,o);return(0,re.createElement)(jt,{title:h("The service version changed"),close:t,closeLabel:h("Not now"),dismissOnBackdrop:!0},(0,re.createElement)("p",null,h("This page paused live updates. Reload to load the new version.")),(0,re.createElement)("div",{className:"bt-release-grid"},(0,re.createElement)(Bl,{label:h("Service"),from:r,to:s,done:!0}),(0,re.createElement)(Bl,{label:h("Page"),from:l,to:c,done:!1})),(0,re.createElement)("div",{className:"gb-modal-actions bt-release-actions"},(0,re.createElement)("button",{type:"button",onClick:t},h("Not now")),(0,re.createElement)("button",{type:"button",className:"gb-modal-primary",onClick:n},h("Reload to load the new version"))))}function tp({useDocument:e,openDocument:t,loadDocument:n}){let a=e(o=>o);return(0,re.useEffect)(()=>{n()},[]),a.status!=="ready"?null:(0,re.createElement)("div",{className:"bt-doc-action"},a.error?(0,re.createElement)("span",{className:"bt-danger bt-set-hint",role:"alert"},h("Could not open the settings file")):null,(0,re.createElement)("button",{type:"button",className:"bt-soft bt-soft-sm",disabled:a.opening,onClick:t},h("Open settings file")))}function np(e,t){let n=Zo({status:"idle",opening:!1,error:null}),a=null,o=()=>{let r=e.getSnapshot();if(r.view===void 0){r.error!==null&&r.error!==void 0&&n.set(s=>({...s,status:"unavailable",error:r.error}));return}n.set(s=>({...s,status:r.view.hasDocument?"ready":"unavailable",error:null}))};return{store:n,load:async()=>{a??=e.subscribe(o),n.set(r=>({...r,status:r.status==="ready"?"ready":"loading",error:null})),await e.ensure(),o()},open:async()=>{let r=n.getSnapshot();if(!(r.status!=="ready"||r.opening)){n.set(s=>({...s,opening:!0,error:null}));try{let s=await t();s.ok||n.set(l=>({...l,error:s.error?.message??"failed"}))}catch(s){n.set(l=>({...l,error:String(s?.message??s)}))}finally{n.set(s=>({...s,opening:!1}))}}},dispose:()=>{a?.(),a=null}}}function op({useDeveloperTools:e,setEnabled:t}){let n=e(l=>l),[a,o]=(0,re.useState)(!1),[r,s]=(0,re.useState)(!1);return(0,re.createElement)("div",{className:"bt-set-row"},(0,re.createElement)("div",{className:"bt-set-copy"},(0,re.createElement)("span",null,h("Show code work view")),r?(0,re.createElement)("span",{className:"bt-set-hint bt-danger",role:"alert"},h("Could not save. Try again.")):null),(0,re.createElement)("div",{className:"bt-set-control"},(0,re.createElement)(rn,{label:h("Show code work view"),on:n===!0,disabled:a||n===void 0,onChange:l=>{o(!0),s(!1),Promise.resolve(t(l)).catch(()=>s(!0)).finally(()=>o(!1))}})))}function ap(e){let t=0;return{hold:()=>{t+=1,e?.set(!0);let n=!1;return()=>{n||(n=!0,t-=1,t===0&&e?.set(!1))}}}}function Fl(e,{face:t,actions:n,ui:a,held:o}){let r=e.slots,s=()=>e.get("locale"),l=Zo(void 0),c=C=>{n.closeSettings(),l.set(C)},i=()=>l.set(void 0),u=globalThis.dshDesktop,p=Gu(u?.protocolVersion===1?u.updates:void 0),m={getSnapshot:()=>e.get("connection")?.state.getSnapshot(),subscribe:C=>e.get("connection")?.state.subscribe(C)??(()=>{})},g={getSnapshot:()=>e.get("shortcuts")?.catalog.getSnapshot().find(C=>C.id==="settings.open"),subscribe:C=>e.get("shortcuts")?.catalog.subscribe(C)??(()=>{})},b=Xo(r,s,"settings.section",qu),k=Xo(r,s,"settings.general.item",jl),f=Xo(r,s,"settings.onboarding",Wu),w=ap(o),y=()=>{let C=t();return{...C,reconnect:()=>e.get("connection")?.reconnect(),openDesktopUpdate:()=>p.open(),openOnboarding:c,finishOnboarding:i,holdSeat:w.hold,hooks:{...C.hooks,sections:b,generalItems:k,onboardingSteps:f,onboardingRequest:l,connectionState:m,desktopUpdate:p.store,settingsShortcut:g}}},x=[()=>p.dispose(),r.inject("sidebar.settings",()=>{let C;try{C=r.register({name:"sidebar.settings",inject:y,children:_u},Xu)}catch(A){return console.warn("[Godbot] DSH settings shell is on; Godbot settings show its own pages only",A),()=>{}}let O=r.inject("settings.trigger",()=>r.register({name:"settings.trigger"},Qu));return()=>{O(),C()}})];u?.protocolVersion===1&&x.push(r.inject("sidebar.toggle.badge",()=>r.register({name:"sidebar.toggle.badge",inject:()=>({hooks:{desktopUpdate:p.store,connectionState:m}})},Yu)));let I=[e.inject(["shortcuts"],C=>{C.effect(()=>C.shortcuts.register({id:"settings.open",label:()=>h("Open settings"),aliases:["settings","preferences"],defaults:{"desktop:macos":{code:"Comma",modifiers:["primary"]},"desktop:windows":{code:"Comma",modifiers:["primary"]},"desktop:linux":{code:"Comma",modifiers:["primary"]},"web:macos":{code:"Comma",modifiers:["primary","alt"]},"web:windows":{code:"Comma",modifiers:["primary","alt"]}},regions:["page","editable","terminal"],modals:["settings"],resolve:({modal:O})=>a.getSnapshot().settings?{status:"handled",run:()=>n.closeSettings()}:O!==null&&O!=="settings"?{status:"blocked",reason:"modal"}:{status:"handled",run:()=>n.openSettings("general")}}),"godbot: settings command")}),e.inject(["modules"],C=>{let O="shell.overlay",A="host-release-change";C.effect(()=>r.inject(O,()=>r.register({name:O,id:A,priority:dn(r.entries(O),{id:A,priority:-100}),inject:()=>({dismissRelease:()=>C.modules.entries.dismissRelease(),reloadPage:()=>globalThis.location.reload(),hooks:{releaseChange:C.modules.entries.releaseChange}})},ep)),"godbot: host release prompt")}),e.effect(()=>r.inject("settings.general.item",()=>r.register({name:"settings.general.item",id:"notifications",order:5},Il)),"godbot: notifications row"),e.inject(["configForms"],C=>{C.effect(()=>r.inject("settings.general.item",()=>r.register({name:"settings.general.item",id:"developer-tools",order:15,inject:()=>({hooks:{developerTools:C.configForms.developerTools.enabled},setEnabled:async O=>{let A=C.configForms.get("ui-settings"),z=A.getSnapshot().value?.enabled,U=Date.now();await C.configForms.developerTools.setEnabled(O),z!==void 0&&z!==O&&A.getSnapshot().value?.enabled===O&&e.get("productAnalytics")?.track("code_work_view_toggle",{is_enabled:O},U)}})},op)),"godbot: code work view row")}),e.inject(["remote","remote.settings","configForms"],C=>{C.remote.$host?.isLoopback&&C.effect(()=>{let O=np(C.configForms.describe(),()=>C.remote.settings.openSettingsDocument()),A=r.inject("settings.action",()=>r.register({name:"settings.action",id:"open-document",order:0,inject:()=>({hooks:{document:O.store},openDocument:()=>{O.open()},loadDocument:()=>{O.load()}})},tp));return()=>{A(),O.dispose()}},"godbot: settings file action")})];return{openOnboarding:c,dispose:()=>{for(let C of I)C.dispose();for(let C of x)C()}}}var Ul=`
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
`;var ql="@deepseek-ai/dsh-experimental-voice-input-bundle",Wl=new Set(["ready","standby","waking"]);async function ta(e){let t=await e.catalog();if(!t?.ok)throw new Error(t?.error?.message??"Speech catalog failed");let n=t.value,a=n.providers.find(o=>o.id===n.selection.providerId);return{catalog:n,usable:Wl.has(a?.preparation?.phase)}}async function Gl(e,t){try{return(await e.prepare(t))?.ok!==!1}catch{return!1}}function Vl(e){let t=e.providers.find(a=>a.id===e.selection.providerId)?.preparation;return t===void 0?{state:"done",failed:!1}:Wl.has(t.phase)?{state:"usable"}:t.phase==="failed"||t.phase==="cancelled"||t.phase==="unprepared"?{state:"done",failed:t.phase==="failed"}:{state:"waiting",pct:t.phase==="downloading"&&t.totalBytes?Math.floor(t.completedBytes/t.totalBytes*100):void 0}}function rp(e,t=16e3){let n=new Uint8Array(44+e.length*2),a=new DataView(n.buffer),o=(r,s)=>{for(let l=0;l<s.length;l+=1)n[r+l]=s.charCodeAt(l)};return o(0,"RIFF"),a.setUint32(4,36+e.length*2,!0),o(8,"WAVEfmt "),a.setUint32(16,16,!0),a.setUint16(20,1,!0),a.setUint16(22,1,!0),a.setUint32(24,t,!0),a.setUint32(28,t*2,!0),a.setUint16(32,2,!0),a.setUint16(34,16,!0),o(36,"data"),a.setUint32(40,e.length*2,!0),e.forEach((r,s)=>{let l=Math.max(-1,Math.min(1,r));a.setInt16(44+s*2,l<0?Math.round(l*32768):Math.round(l*32767),!0)}),n}function sp(e){let t="";for(let n=0;n<e.length;n+=32768)t+=String.fromCharCode(...e.subarray(n,n+32768));return btoa(t)}var ea=(e,t)=>Object.assign(new Error(e),{kind:e,cause:t});async function Hl(){let e=navigator.mediaDevices;if(!e?.getUserMedia||typeof MediaRecorder>"u")throw ea("unavailable");let t;try{t=await e.getUserMedia({audio:{echoCancellation:!0,noiseSuppression:!0},video:!1})}catch(i){throw ea(i?.name==="NotAllowedError"?"blocked":"failed",i)}let n=new AudioContext,a=n.createAnalyser();a.fftSize=512,n.createMediaStreamSource(t).connect(a);let o=new Float32Array(a.fftSize),r=new MediaRecorder(t),s=[];r.ondataavailable=i=>{i.data.size>0&&s.push(i.data)},r.start();let l=!1,c=()=>{l||(l=!0,r.state!=="inactive"&&r.stop(),t.getTracks().forEach(i=>i.stop()),n.close().catch(()=>{}))};return{level(){if(l)return 0;a.getFloatTimeDomainData(o);let i=0;for(let u of o)i+=u*u;return Math.min(1,Math.sqrt(i/o.length)*4)},cancel:c,async finish(i){if(l||r.state==="inactive")return c(),null;try{await new Promise(k=>{r.onstop=k,r.stop()}),t.getTracks().forEach(k=>k.stop());let u=new Blob(s,{type:r.mimeType});if(u.size===0)return null;let p=await n.decodeAudioData(await u.arrayBuffer()),m=Math.max(1,Math.floor(Math.min(p.duration,i)*16e3)),g=new OfflineAudioContext(1,m,16e3),b=g.createBufferSource();return b.buffer=p,b.connect(g.destination),b.start(),rp((await g.startRendering()).getChannelData(0))}finally{c()}}}}async function Kl(e,t,n,a){if(n.byteLength>t.maxAudioBytes)throw ea("too-long");let o=await e.transcribe({audioBase64:sp(n),...t.selection},a);if(!o?.ok)throw Object.assign(new Error(o?.error?.message??"Transcription failed"),{kind:"service"});return String(o.value?.text??"").trim()}function Jl(e,t){let n=e?.timeline?.turns?.get(t);if(n===void 0)return;let a=n.data?.get("turn-tail")?.closing;if(a!==void 0)return a===null?"":(a.blocks??[]).filter(o=>o.kind==="text"&&o.text.trim()!=="").map(o=>o.text).join(`

`)}function Yl({loud:e=.12,quiet:t=.06,quietMs:n=1200}={}){let a=0,o=0;return(r,s)=>r>=e?(a||=s,o=0,"speech"):a?(r<t&&(o||=s),o&&s-o>=n?"done":"speech"):"waiting"}var Ql=e=>e.find(t=>t.store&&typeof t.inject=="function");function ip(e,t){let n=Ql(e);return{...n?{store:n.store}:{},inject:(...a)=>{let o=n?.inject(...a)??{},r=t();return{...o,...r,hooks:{...o.hooks,...r.hooks}}}}}function Xl(e,t,n,a){let o="conversation.session.header",r,s,l=()=>{let i=e.entries(o).filter(p=>p.component!==n),u=Ql(i);s&&r===u||(s?.(),r=u,s=e.register({name:o,priority:dn(i,{priority:a}),...ip(i,t)},n))},c=e.subscribe(o,l);try{l()}catch(i){throw c(),i}return()=>{c(),s?.()}}var Qt=Le(Pe(),1);function Zl(e){if(typeof e!="string"||!e.includes("?"))return null;let t=new URLSearchParams(e.slice(e.indexOf("?")+1)),n=t.get("sessionId"),a=t.get("seq"),o=t.get("index"),r=a===null?NaN:Number(a),s=o===null?NaN:Number(o);return typeof n!="string"||n===""||!Number.isInteger(r)||!Number.isInteger(s)?null:{sessionId:n,seq:r,index:s}}function ec({actionUrl:e,available:t=!0,pending:n=!1}){let[a,o]=(0,Qt.useState)(!1),[r,s]=(0,Qt.useState)(null),l=Zl(e);return l===null?null:(0,Qt.createElement)("span",{className:"bt-file-save"},(0,Qt.createElement)("button",{type:"button",className:"bt-soft bt-soft-sm",disabled:a||n||t!==!0,onClick:()=>{o(!0),s(null),(async()=>{let i=[],u;for await(let g of Da(Ee,l))i.push(g.data),u=g;let p=URL.createObjectURL(new Blob(i,{type:u.mime})),m=Object.assign(document.createElement("a"),{href:p,download:u.name});document.body.append(m),m.click(),m.remove(),setTimeout(()=>URL.revokeObjectURL(p),1e4)})().catch(i=>s(i?.message??h("Could not save this file"))).finally(()=>o(!1))}},a?h("Saving\u2026"):h("Save")),r===null?null:(0,Qt.createElement)("span",{className:"bt-set-hint",role:"alert"},r))}function tc(e,t){return(n,a)=>e?.get?.("chatFileMentions")?.forClosing(n,t,a)}var Ke=Le(Pe(),1);var wt=Le(Ia(),1);var ie=Le(Pe(),1);var it=Le(Pe(),1);var lp=1500,nc=[],cp=[],dp=3e3,na=e=>typeof e=="string"&&e.length>lp?e:null,up=e=>`Pasted text (${e.length} characters).txt`,pp=(e,t)=>e.attachmentId===null||t.includes(e.attachmentId);function bp(e){let t=e.querySelector('[data-slot="conversation.input.attachments"] [role="group"]');return t===null?[]:[...t.children].map(n=>{let a=n.querySelector("img[alt]")?.getAttribute("alt")??"";return a!==""?a:n.querySelector("[title]")?.getAttribute("title")??""})}function gp(e,t,n){if(n.length!==t.length)return[];let a=new Set;for(let r of e)r.attachmentId!==null&&a.add(r.attachmentId);let o=[];for(let r of e){if(r.attachmentId!==null||!r.name)continue;let s=n.findIndex((l,c)=>l===r.name&&!a.has(t[c]));s!==-1&&(a.add(t[s]),o.push({blockId:r.id,attachmentId:t[s]}))}return o}function mp({block:e,inputActions:t,draft:n=""}){let a=e?.text??"";return a===""||!t?!1:(e.attachmentId&&typeof t.removeAttachment=="function"&&t.removeAttachment(e.attachmentId),typeof t.insertText=="function"&&t.insertText(a,t.captureInsertion())||t.setDraft?.(`${n}${a}`),!0)}function fp({event:e,card:t,sessionId:n,actions:a}){if((e.clipboardData?.files?.length??0)>0)return null;let o=na(e.clipboardData?.getData("text/plain")??"");if(o===null)return null;let r=t.querySelector("input[type=file]");if(r==null)return null;let s=new File([o],up(o),{type:"text/plain"});e.preventDefault(),e.stopPropagation();let l=new DataTransfer;return l.items.add(s),r.files=l.files,r.dispatchEvent(new Event("change",{bubbles:!0})),a.addPaste(n,o,s.name),s.name}function oa({text:e,onPutBack:t,onRemove:n}){return(0,it.createElement)("div",{className:"bt-paste-card"},(0,it.createElement)("span",{className:"bt-paste-icon","aria-hidden":!0},(0,it.createElement)(Va)),(0,it.createElement)("span",{className:"bt-paste-label"},h("Pasted text \xB7 {count} characters",{count:e.length.toLocaleString()})),t===void 0?null:(0,it.createElement)("button",{type:"button",className:"bt-paste-put",title:h("Put back into the box"),onClick:t},h("Put back")),(0,it.createElement)("button",{type:"button",className:"bt-paste-x","aria-label":h("Remove pasted text"),title:h("Remove pasted text"),onClick:n},"\xD7"))}function oc({sessionId:e,inputActions:t,useUi:n,useInput:a,actions:o}){let r=n(c=>c.paste?.[e])??nc,s=a?.(c=>c.draft)??"";if(r.length===0)return null;let l=c=>{c.attachmentId&&typeof t?.removeAttachment=="function"&&t.removeAttachment(c.attachmentId),o.removePaste(e,[c.id])};return(0,it.createElement)("div",{className:"bt-paste-dock"},r.map(c=>(0,it.createElement)(oa,{key:c.id,text:c.text,onPutBack:()=>{mp({block:c,inputActions:t,draft:s})&&o.removePaste(e,[c.id])},onRemove:()=>l(c)})))}function ac({sessionId:e,inputActions:t,useInput:n,useUi:a,actions:o}){let r=(0,it.useRef)(null),s=a(i=>i.paste?.[e])??nc,l=n?.(i=>i.attachmentIds)??cp,c=(0,it.useRef)({blocks:s,ids:l});return c.current={blocks:s,ids:l},(0,it.useEffect)(()=>{if(!s.some(m=>m.attachmentId===null))return;let i=r.current?.closest("[data-composer-card]");if(i==null)return;let u=()=>{let{blocks:m,ids:g}=c.current;if(!m.some(k=>k.attachmentId===null))return;let b=gp(m,g,bp(i));b.length>0&&o.linkPastes(e,b)};u();let p=new MutationObserver(u);return p.observe(i,{childList:!0,subtree:!0}),()=>p.disconnect()},[l,s]),(0,it.useEffect)(()=>{let i=c.current.blocks.filter(u=>!pp(u,l));i.length>0&&o.removePaste(e,i.map(u=>u.id))},[l]),(0,it.useEffect)(()=>{let i=s.filter(p=>p.attachmentId===null);if(i.length===0)return;let u=setTimeout(()=>{for(let p of i){let m=c.current.blocks.find(g=>g.id===p.id);m===void 0||m.attachmentId!==null||(t?.insertText?.(p.text,t?.captureInsertion?.()),o.removePaste(e,[p.id]))}},dp);return()=>clearTimeout(u)},[s]),(0,it.useEffect)(()=>{let i=r.current?.closest("[data-composer-card]");if(i==null)return;let u=()=>{for(let m of s)if(m.attachmentId!==null)for(let g of i.querySelectorAll("[title]"))g.getAttribute("title")===m.name&&g.setAttribute("data-bt-paste","")};u();let p=new MutationObserver(u);return p.observe(i,{childList:!0,subtree:!0}),()=>p.disconnect()},[s,l]),(0,it.useEffect)(()=>{let i=r.current?.closest("[data-composer-card]");if(i==null)return;let u=p=>{fp({event:p,card:i,sessionId:e,actions:o})};return i.addEventListener("paste",u,!0),()=>i.removeEventListener("paste",u,!0)},[e]),(0,it.createElement)("span",{ref:r,className:"bt-paste-guard","aria-hidden":!0})}var rc=`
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
`;function sc({mode:e,sectionId:t=null,paneLeft:n,roster:a,actions:o}){let[r,s]=(0,ie.useState)(""),[l,c]=(0,ie.useState)([]),[i,u]=(0,ie.useState)(e==="group"),[p,m]=(0,ie.useState)(null),[g,b]=(0,ie.useState)(""),[k,f]=(0,ie.useState)(null),[w,y]=(0,ie.useState)(!1),[x,I]=(0,ie.useState)(""),[C,O]=(0,ie.useState)(0),[A,z]=(0,ie.useState)(e==="create"?{name:"",fromList:!1,sectionId:t}:null),U=(0,ie.useRef)(null),q=(0,ie.useRef)(null),te=()=>`${g}${k?.text??""}`,K=()=>o.closeOverlay();an(K);let se=r.trim().toLowerCase(),le=i&&p===null,Re=ti(o.groupBotDirectory,i&&(!le||l.length>0)),oe=le?a.bots:[...a.bots,...Re.bots],be=oe.filter(j=>(!i||!j.private)&&!l.includes(j.id)&&j.id!==p&&(se===""||j.name.toLowerCase().includes(se)||(j.role??"").toLowerCase().includes(se)||j.phone===!0&&h("Phone Bots").toLowerCase().includes(se))),ze=oe.some(j=>j.name.toLowerCase()===se),ke=l.map(j=>a.byId[j]??Re.bots.find(ae=>ae.id===j)).filter(Boolean),$e=oi(p,l,!te().trim()),Oe=l.length+(p?1:0)>=12,Ye=async j=>{if(!w){I(""),y(!0);try{await j()}catch(ae){I(ae?.message??String(ae))}finally{y(!1)}}},fe=j=>{Oe||(c(ae=>[...ae,j.id]),s(""),O(0),U.current?.focus())},Se=j=>{m(j),s(""),O(0),U.current?.focus()},Fe=j=>Ye(async()=>{if(le){Se(j.id);return}if(i||l.length>0){fe(j);return}(j.hidden||t&&j.sectionId!==t)&&await o.setFlags(j.id,{...j.hidden?{hidden:!1}:{},...t?{sectionId:t}:{}}),te().trim()&&await o.send(j.id,te().trim()),o.openSession(j.id),K()}),P=()=>{w||(I(""),z({name:r.trim()!==""&&!ze?r.trim():"",fromList:!0,sectionId:t}))},E=j=>{K(),o.openSession(j.id),o.openBotDetails(j.id)},S=async()=>{if(!$e)return;let j=te().trim(),ae=await o.createRoom($e.ids,{...$e.options,...t?{sectionId:t}:{}});j&&await o.send(ae.id,j),o.openSession(ae.id),K()},N=()=>Ye(S),M=()=>Ye(async()=>{let j=te().trim();if(i){await S();return}if(j===""||l.length===0)return;if(l.length===1){t&&await o.setFlags(l[0],{sectionId:t}),await o.send(l[0],j),o.openSession(l[0]),K();return}let ae=await o.createRoom(l,t?{sectionId:t}:{});await o.send(ae.id,j),o.openSession(ae.id),K()}),_=[];!i&&l.length===0&&e!=="search"&&se===""&&(_.push({key:"new",icon:(0,ie.createElement)(zt),label:h("Create new Bot"),run:P}),_.push({key:"group",icon:(0,ie.createElement)(Ht),label:h("Create group chat"),run:()=>{u(!0),O(0),U.current?.focus()}}),(a.agents??[]).length===0&&o.addAgent&&_.push({key:"agent",icon:(0,ie.createElement)(Ur,{size:16}),label:h("Add DSH Agent"),run:()=>Ye(async()=>{await o.addAgent(),K()})}));for(let j of Oe?[]:be)_.push({key:j.id,bot:j,label:j.name,hint:le?h("Make admin"):i||l.length>0?h("Add to group chat"):void 0,run:()=>Fe(j)});le&&o.groupBotDirectory&&_.push({key:"no-admin",icon:(0,ie.createElement)(Ht),label:h("No admin"),hint:h("Everyone"),run:()=>Se("")}),se!==""&&!ze&&e!=="search"&&!Oe&&_.push({key:"create",icon:(0,ie.createElement)(zt),label:h("Create new Bot \u201C{name}\u201D",{name:r.trim()}),run:P});let Z=Math.min(C,Math.max(_.length-1,0)),ce=_.map(j=>j.key).join(`
`),we=Lr(`${Z}
${ce}`,{axis:"y",...Rr});Or(we.box,ce,"[data-flip]");let G=(0,ie.useRef)(null);if(Pr(G,ce),A)return(0,ie.createElement)("div",{className:"bt-pane",style:{left:n}},(0,ie.createElement)(ii,{roster:a,actions:o,start:A,brief:te().trim(),canGoBack:A.fromList,onBack:A.fromList?()=>{z(null),setTimeout(()=>U.current?.focus())}:K,onCreated:E}));let J=p===null?void 0:a.byId[p],ne=J?[J,...ke]:ke,_e=ne.length>0?h("Message {name}",{name:ne.map(j=>j.name).join(h(" and "))}):h("Message Bot"),De=()=>{l.length>0?c(j=>j.slice(0,-1)):p!==null&&m(null)};return(0,ie.createElement)("div",{className:"bt-pane",style:{left:n}},(0,ie.createElement)("div",{className:"bt-newchat",role:"dialog","aria-label":e==="search"?h("Search"):h("New chat")},(0,ie.createElement)("div",{className:"bt-to"},(0,ie.createElement)("span",{className:"bt-to-label"},h("To:")),J?(0,ie.createElement)("span",{key:J.id,className:"bt-token bt-token-admin",title:h("Admin")},(0,ie.createElement)(Lt,{bot:J,size:16}),J.name,(0,ie.createElement)(Oo),(0,ie.createElement)("button",{type:"button","aria-label":h("Remove {name}",{name:J.name}),onClick:()=>m(null)},"\xD7")):null,p===""?(0,ie.createElement)("span",{className:"bt-token"},h("No admin"),(0,ie.createElement)("button",{type:"button","aria-label":h("Choose the group admin"),onClick:()=>m(null)},"\xD7")):null,le?(0,ie.createElement)("span",{className:"bt-to-star","aria-hidden":!0},(0,ie.createElement)(Oo)):null,ke.map(j=>(0,ie.createElement)("span",{key:j.id,className:"bt-token"},(0,ie.createElement)(Lt,{bot:j,size:16}),(0,ie.createElement)("span",{title:j.name},j.name),(0,ie.createElement)("button",{type:"button","aria-label":h("Remove {name}",{name:j.name}),onClick:()=>c(ae=>ae.filter(Ae=>Ae!==j.id))},"\xD7"))),(0,ie.createElement)("input",{ref:U,autoFocus:!0,value:r,"aria-label":h("Recipient"),placeholder:e==="search"?h("Search Bots\u2026"):le?h("Choose the group admin"):i?h("Who to chat with\u2026"):h("Start a chat with\u2026"),onChange:j=>{s(j.target.value),O(0)},onKeyDown:j=>{j.nativeEvent.isComposing||(j.key==="ArrowDown"?(j.preventDefault(),O(Math.min(Z+1,_.length-1))):j.key==="ArrowUp"?(j.preventDefault(),O(Math.max(Z-1,0))):j.key==="Enter"&&_[Z]?(j.preventDefault(),_[Z].run()):j.key==="Backspace"&&r===""&&De())}}),i&&p!==null?(0,ie.createElement)("button",{type:"button",className:"bt-send bt-to-create",disabled:w||!$e,title:$e?void 0:h("A group chat needs at least two Bots"),onClick:N},h("Create group chat")):null,(0,ie.createElement)("button",{type:"button",className:"bt-x","aria-label":h("Close new chat"),onClick:K},"\xD7")),(0,ie.createElement)("div",{ref:G,className:"bt-drop"},le&&o.groupBotDirectory?(0,ie.createElement)("div",{className:"bt-set-hint bt-gs-directory"},h("Choose a local admin or select No admin, then add phone Bots or Bots from other computers.")):(0,ie.createElement)(ni,{directory:Re}),(0,ie.createElement)("div",{ref:we.box,role:"listbox","aria-label":h("Recipients"),className:"bt-drop-list"},(0,ie.createElement)("span",{ref:we.thumb,className:"bt-thumb","aria-hidden":!0}),_.length===0&&!Oe?(0,ie.createElement)("div",{className:"bt-hint"},i||e==="search"?h("No Bots match"):h("Type a name to create a Bot")):_.map((j,ae)=>(0,ie.createElement)("button",{key:j.key,type:"button",title:j.label,role:"option",className:"bt-option","aria-selected":ae===Z,"data-flip":j.key,onMouseEnter:()=>O(ae),onClick:j.run},j.bot?(0,ie.createElement)(Lt,{bot:j.bot,size:22}):(0,ie.createElement)("span",{className:"bt-option-icon"},j.icon),(0,ie.createElement)("span",{className:"bt-option-label"},j.label),j.hint&&ae===Z?(0,ie.createElement)("span",{className:"bt-option-hint"},j.hint):null)))),(0,ie.createElement)("div",{className:"bt-nc-spacer"}),x?(0,ie.createElement)("div",{className:"bt-error"},x):null,(0,ie.createElement)("div",{className:"bt-nc-compose"},k===null?null:(0,ie.createElement)("div",{className:"bt-paste-dock"},(0,ie.createElement)(oa,{text:k.text,onPutBack:()=>{b(j=>`${j}${k.text}`),f(null),q.current?.focus()},onRemove:()=>f(null)})),(0,ie.createElement)("div",{className:"bt-nc-card"},(0,ie.createElement)("span",{className:"bt-nc-plus","aria-hidden":!0},(0,ie.createElement)(zt)),(0,ie.createElement)("textarea",{ref:q,rows:1,value:g,placeholder:_e,"aria-label":_e,onChange:j=>b(j.target.value),onPaste:j=>{if((j.clipboardData?.files?.length??0)>0)return;let ae=na(j.clipboardData?.getData("text/plain")??"");ae!==null&&(j.preventDefault(),f({text:ae}))},onKeyDown:j=>{j.key==="Enter"&&Hr(a.prefs)&&!j.shiftKey&&!j.nativeEvent.isComposing&&(j.preventDefault(),M())}}),(0,ie.createElement)("button",{type:"button",className:"bt-nc-send","aria-label":h("Send message"),disabled:w||te().trim()===""||(i?!$e:l.length===0),onClick:M},(0,ie.createElement)(Fa))))))}var me=Le(Pe(),1);var hp=e=>Ar(e).replace(/```[\s\S]*?```/g," ").replace(/\[([^\]]*)\]\([^)]*\)/g,"$1").replace(/[*_`#>|~-]+/g," ").replace(/\s+/g," ").trim(),ic={listening:"Listening",thinking:"Thinking",speaking:"Speaking",paused:"Paused",setup:"Voice input needs its speech model",preparing:"Preparing voice input\u2026",unsupported:"Voice chat is not available in this browser"},lc={blocked:"Microphone access is blocked",unavailable:"Voice chat is not available in this browser","too-long":"That was too long to recognize"};function vp(e,t,n){let a=()=>{},o=!1,r=()=>{if(o)return;let s=e();s!==void 0&&(o=!0,a(),n(s))};return a=t(r),r(),()=>{o=!0,a()}}function wp(e){let[t,n]=(0,me.useState)(0);return(0,me.useEffect)(()=>{if(!e||!navigator.mediaDevices?.getUserMedia)return;let a=null,o=null,r=0,s=!1;return navigator.mediaDevices.getUserMedia({audio:!0}).then(l=>{if(s){l.getTracks().forEach(m=>m.stop());return}a=l,o=new AudioContext;let c=o.createAnalyser();c.fftSize=256,o.createMediaStreamSource(l).connect(c);let i=new Uint8Array(c.frequencyBinCount),u=0,p=()=>{c.getByteTimeDomainData(i);let m=0;for(let g of i)m+=((g-128)/128)**2;u=u*.8+Math.min(1,Math.sqrt(m/i.length)*4)*.2,n(Math.round(u*100)/100),r=requestAnimationFrame(p)};p()}).catch(()=>{}),()=>{s=!0,cancelAnimationFrame(r),a?.getTracks().forEach(l=>l.stop()),o?.close().catch(()=>{}),n(0)}},[e]),t}function cc({sessionId:e,paneLeft:t,roster:n,actions:a,useSessions:o,useSessionStatus:r}){let s=n.byId[e],l=n.roomsById[e],c=s?.name??l?.name??h("Bot"),i=r(S=>S.get(e)?.running===!0),u=o(S=>{let N=S.projectionsBySession?.[e]?.values?.turnOutline??S.byId[e]?.projectionValues?.turnOutline,M=Array.isArray(N)?N[N.length-1]:void 0;return M?`${N.length}|${M.turn}`:"0|"}),[p]=(0,me.useState)(()=>a.speech()),[m,g]=(0,me.useState)(p?"starting":xi()?"listening":"unsupported"),[b,k]=(0,me.useState)(null),[f,w]=(0,me.useState)(""),[y,x]=(0,me.useState)(""),[I,C]=(0,me.useState)(""),[O,A]=(0,me.useState)(0),[z,U]=(0,me.useState)(0),q=(0,me.useRef)(null),te=(0,me.useRef)(u);te.current=u;let K=(0,me.useRef)(0),se=(0,me.useRef)(null),le=(0,me.useCallback)(()=>{K.current+=1,se.current?.abort(),se.current=null,window.speechSynthesis?.cancel()},[]);(0,me.useLayoutEffect)(()=>le,[e,le]);let Re=()=>{le(),a.closeVoice()};an(Re);let oe=S=>{let N=K.current;w(S),g("thinking"),q.current=te.current.split("|")[0],a.send(e,S.trim()).catch(()=>{K.current===N&&g("listening")})},be=ki((S,N)=>{w(S),N&&(be.stop(),oe(S))});(0,me.useEffect)(()=>{if(!I)return;let S=setTimeout(()=>C(""),2600);return()=>clearTimeout(S)},[I]),(0,me.useEffect)(()=>{if(!p)return;let S=!0;return ta(p).then(({catalog:N,usable:M})=>{S&&(k(N),g(M?"listening":"setup"))},()=>{S&&g("setup")}),()=>{S=!1}},[p]);let ze=m==="listening";(0,me.useEffect)(()=>{if(p||!ze||be.listening)return;let S=setTimeout(()=>be.start({continuous:!1,onEnd:()=>{}}),250);return()=>clearTimeout(S)},[ze,be.listening]),(0,me.useEffect)(()=>{m!=="listening"&&be.stop()},[m]),(0,me.useEffect)(()=>{if(!p||!b||!ze)return;let S=K.current,N=null,M=0,_=!1,Z=0,ce=Yl(),we=Math.max(1,b.maxDurationSeconds-1)*1e3,G=async J=>{if(K.current!==S){J.cancel();return}let ne=new AbortController;se.current=ne;let{signal:_e}=ne;_e.addEventListener("abort",J.cancel,{once:!0}),g("transcribing");try{let De=await J.finish(b.maxDurationSeconds);if(_e.aborted)return;let j=De?await Kl(p,b,De,_e):"";if(_e.aborted)return;j?oe(j):g("listening")}catch(De){if(_e.aborted)return;C(h(lc[De?.kind]??"Couldn't hear that")),g("listening")}finally{_e.removeEventListener("abort",J.cancel),se.current===ne&&(se.current=null)}};return Hl().then(J=>{if(_||K.current!==S){J.cancel();return}N=J;let ne=performance.now(),_e=()=>{let De=performance.now(),j=N.level();Z=Z*.8+j*.2,A(Math.round(Z*100)/100);let ae=ce(j,De);if(ae==="done"||ae==="speech"&&De-ne>=we){let Ae=N;N=null,A(0),G(Ae);return}if(ae==="waiting"&&De-ne>=we){U(Ae=>Ae+1);return}M=requestAnimationFrame(_e)};_e()},J=>{_||K.current!==S||(C(h(lc[J?.kind]??"Couldn't hear that")),g("paused"))}),()=>{_=!0,cancelAnimationFrame(M),N?.cancel(),A(0)}},[p,b,ze,z,e]),(0,me.useEffect)(()=>{if(m!=="thinking"||i||q.current===null)return;let S=u.slice(0,u.indexOf("|")),N=Number(u.slice(u.indexOf("|")+1));if(S===q.current)return;let M=_=>{q.current=null;let Z=hp(_);if(x(Z),w(""),!window.speechSynthesis||!Z){g("listening");return}let ce=new SpeechSynthesisUtterance(Z);ce.lang=/[\u3400-\u9fff]/.test(Z)?"zh-CN":"en-US";let we=N.current;ce.onend=()=>{N.current===we&&g(G=>G==="speaking"?"listening":G)},ce.onerror=ce.onend,g("speaking"),window.speechSynthesis.cancel(),window.speechSynthesis.speak(ce)};return vp(()=>a.closingReply(e,N),_=>a.watchTurns(e,_),_=>{if(_===null){q.current=null,g("listening");return}M(_)})},[m,i,u]);let ke=wp(!p&&m==="listening"&&be.listening),$e=p?O:ke,Oe=m==="thinking"||m==="transcribing"?"thinking":m==="speaking"?"sending":"idle",Ye=m==="unsupported"||m==="setup"||m==="starting"||m==="preparing",fe=()=>{if(m==="paused"){g("listening");return}le(),g("paused")};(0,me.useEffect)(()=>{if(m!=="preparing"||!p)return;let S=!1,N,M=async()=>{try{let{catalog:_}=await ta(p);if(S)return;k(_);let Z=Vl(_);if(Z.state==="usable"){g("listening");return}if(Z.state==="done"){g("setup"),Z.failed&&C(h("Couldn't prepare voice input"));return}C(Z.pct===void 0?"":h("Downloading the speech model\u2026 {pct}%",{pct:Z.pct}))}catch{if(!S){g("setup");return}}N=setTimeout(M,1500)};return N=setTimeout(M,800),()=>{S=!0,clearTimeout(N)}},[m,p]);let Se=m==="setup"?a.voiceSetup(b?.selection?.providerId):null,Fe=()=>{if(Se?.navigate){Re(),Se.navigate();return}let S=++K.current;g("preparing"),Promise.resolve(Se.prepare()).then(N=>{K.current===S&&N===!1&&(g("setup"),C(h("Couldn't prepare voice input")))})},P=m==="speaking"?y:f,E=I||be.note;return(0,me.createElement)("div",{className:"bt-pane bt-voice-pane",style:{left:t}},(0,me.createElement)("div",{className:"bt-voice-stage",role:"dialog","aria-label":h("Voice chat with {name}",{name:c}),"data-phase":m==="transcribing"?"thinking":m},(0,me.createElement)("div",{className:"bt-voice-orb",style:{"--bt-level":$e}},(0,me.createElement)("span",{className:"bt-voice-ring","aria-hidden":!0}),(0,me.createElement)("span",{className:"bt-voice-ring bt-voice-ring-2","aria-hidden":!0}),s?(0,me.createElement)(Lt,{bot:s,size:112,state:Oe,live:!0,gaze:m==="listening"}):l?(0,me.createElement)(Gn,{room:l,roster:n,size:112}):null),(0,me.createElement)("div",{className:"bt-voice-name"},c),(0,me.createElement)("div",{className:"bt-voice-status",role:"status"},m==="thinking"?(0,me.createElement)(Bo,null,h("Thinking\u2026")):m==="transcribing"?(0,me.createElement)(Bo,null,h("Recognizing\u2026")):ic[m]?h(ic[m]):""),(0,me.createElement)("div",{className:"bt-voice-caption",key:`${m}:${P.slice(0,12)}`},P),Se?(0,me.createElement)("button",{type:"button",className:"bt-voice-setup",onClick:Fe},h("Set up voice input")):null,E?(0,me.createElement)("div",{className:"bt-voice-note"},E):null),(0,me.createElement)("div",{className:"bt-voice-bar"},(0,me.createElement)("button",{type:"button",className:"bt-voice-btn","aria-pressed":m==="paused",disabled:Ye,"aria-label":m==="paused"?h("Resume listening"):h("Pause"),onClick:fe},(0,me.createElement)(Ua,{size:20}),m==="paused"?(0,me.createElement)("span",{className:"bt-voice-slash","aria-hidden":!0}):null),(0,me.createElement)("button",{type:"button",className:"bt-voice-btn bt-voice-end","aria-label":h("End voice chat"),onClick:Re},(0,me.createElement)(qa))))}var X=Le(Pe(),1);var yp=["blue","orange","green","violet","rose"];function dc(e,t,n){return[...(t.sections??[]).map(o=>[o.name,nn,()=>n.setFlags(e.id,{sectionId:e.sectionId===o.id?null:o.id}),!1,e.sectionId===o.id]),e.sectionId?[h("Remove from section"),nn,()=>n.setFlags(e.id,{sectionId:null})]:null,[h("Move to new section\u2026"),zt,async()=>{let o=await n.saveSection({items:[e.id]});o?.id&&n.beginSectionRename(o.id)}]].filter(Boolean)}function uc({menu:e,roster:t,actions:n,useWork:a,leaving:o=!1}){an(()=>n.closeMenu());let r=(0,X.useRef)(null),s=(0,X.useRef)(typeof document>"u"?null:document.activeElement);(0,X.useEffect)(()=>{let x=C=>{(!(C.target instanceof Element)||!C.target.closest(".bt-menu"))&&n.closeMenu()},I=C=>{Wn(r.current,C,s.current)};return window.addEventListener("mousedown",x),window.addEventListener("keydown",I,!0),()=>{window.removeEventListener("mousedown",x),window.removeEventListener("keydown",I,!0)}},[]);let[l,c]=(0,X.useState)({left:e.x,top:e.y}),i=qn();(0,X.useLayoutEffect)(()=>{let x=r.current?.getBoundingClientRect();x&&c({left:Math.max(8,Math.min(e.x,window.innerWidth-x.width-8)),top:Math.max(8,Math.min(e.y,Un()-x.height-8))})},[e.x,e.y,i]);let u=t.byId[e.id],p=a(x=>JSON.stringify(u?x.waiting?.[u.id]??null:null)),m=(0,X.useMemo)(()=>JSON.parse(p),[p]);if(e.kind==="agent"||e.kind==="agent-session")return(0,X.createElement)(kp,{menu:e,roster:t,actions:n,leaving:o});if(e.kind==="section"||e.kind==="section-add")return(0,X.createElement)(xp,{menu:e,roster:t,actions:n,leaving:o});let g=t.roomsById[e.id],b=u??g;if(b===void 0)return null;let k=ur(t,e.id),f=t.mainBotId===e.id,w=(t.mainBotIds??[]).length,y=[[u&&pi(t,u)==="ready"?[h("New session"),Qa,()=>(n.openSession(u.id),n.newPart(u.id))]:null],[f?null:[b.pinned?h("Unpin"):h("Pin"),yo,()=>n.setFlags(e.id,{pinned:!b.pinned})],[h("Mark as Unread"),xo,()=>n.markUnread(e.id)],[Yo(b.id)?h("Unmute notifications"):h("Mute notifications"),xo,()=>Al(b.id)]],f?[]:dc(b,t,n),[u?[h("Rename Bot"),hn,()=>n.renameBot(u.id)]:null,u?[h("Details"),fn,()=>n.openBotDetails(u.id)]:null,g?[h("Group settings"),fn,()=>n.openSettings("groups",g.id)]:null,g?[h("Rename group"),hn,()=>n.renameBot(g.id)]:null,u?[h("Duplicate"),Ja,()=>ls(u,n)]:null,u&&!k?[h("Make Main Bot"),ko,()=>n.setMain(u.id,!0)]:null,u&&k&&w>1?[h("Remove Main Bot role"),ko,()=>n.setMain(u.id,!1)]:null],[[h("Copy conversation ID"),Ha,()=>navigator.clipboard?.writeText(u?Bt(u):e.id)]],u?(m?.waits??[]).map(x=>[h("Give up waiting for {name}",{name:x.name??h("a Bot")}),Ga,()=>n.abandonWork(x.id)]):[],[k?null:[h("Hide from sidebar"),Ka,()=>n.setFlags(e.id,{hidden:!0})],k?null:[g?h("Delete group"):h("Delete"),vn,()=>u?n.deleteBot(u.id):n.deleteRoom(e.id),!0]]].map(x=>x.filter(Boolean)).filter(x=>x.length>0);return(0,X.createElement)("div",{ref:r,className:"bt-menu",role:"menu","aria-label":h("{name} actions",{name:u?.name??g.name}),style:l,"data-leaving":o||void 0},y.map((x,I)=>(0,X.createElement)(X.Fragment,{key:I},I>0?(0,X.createElement)("div",{className:"bt-menu-sep",role:"separator"}):null,x.map(([C,O,A,z,U])=>(0,X.createElement)("button",{key:C,type:"button",role:"menuitem",className:z?"bt-danger":void 0,onClick:()=>{n.closeMenu(),Promise.resolve(A()).catch(q=>n.reportError(q,"menu"))}},(0,X.createElement)(O),(0,X.createElement)("span",{className:"bt-menu-label"},C),U?(0,X.createElement)("span",{className:"bt-menu-check"},(0,X.createElement)(Dn)):null)))))}function xp({menu:e,roster:t,actions:n,leaving:a}){let o=(0,X.useRef)(null),r=(0,X.useRef)(typeof document>"u"?null:document.activeElement);(0,X.useEffect)(()=>{let g=b=>{Wn(o.current,b,r.current)};return window.addEventListener("keydown",g,!0),()=>window.removeEventListener("keydown",g,!0)},[]);let[s,l]=(0,X.useState)({left:e.x,top:e.y}),c=qn();(0,X.useLayoutEffect)(()=>{let g=o.current?.getBoundingClientRect();g&&l({left:Math.max(8,Math.min(e.x,window.innerWidth-g.width-8)),top:Math.max(8,Math.min(e.y,Un()-g.height-8))})},[e.x,e.y,c]);let i=t.sections??[],u=i.findIndex(g=>g.id===e.id),p=i[u];if(p===void 0)return null;if(e.kind==="section-add"){let g=[...t.bots.filter(b=>b.id!==t.mainBotId&&!b.hidden).map(b=>({kind:"bot",item:b})),...t.rooms.filter(b=>!b.hidden).map(b=>({kind:"room",item:b}))];return(0,X.createElement)("div",{ref:o,className:"bt-menu bt-sec-add-menu",role:"menu","aria-label":h("Add to {name}",{name:p.name}),style:s,"data-leaving":a||void 0},(0,X.createElement)("button",{type:"button",role:"menuitem",onClick:()=>{n.closeMenu(),n.openNewChat("create",p.id)}},(0,X.createElement)(zt),(0,X.createElement)("span",{className:"bt-menu-label"},h("Create new Bot"))),(0,X.createElement)("button",{type:"button",role:"menuitem",onClick:()=>{n.closeMenu(),n.openNewChat("group",p.id)}},(0,X.createElement)(Ht),(0,X.createElement)("span",{className:"bt-menu-label"},h("Create group chat"))),g.length>0?(0,X.createElement)(X.Fragment,null,(0,X.createElement)("div",{className:"bt-menu-sep",role:"separator"}),(0,X.createElement)("div",{className:"bt-menu-sub-head"},h("Add existing")),(0,X.createElement)("div",{className:"bt-sec-add-list"},g.map(({kind:b,item:k})=>{let f=k.sectionId===p.id,w=k.sectionId&&!f?i.find(y=>y.id===k.sectionId)?.name:void 0;return(0,X.createElement)("button",{key:k.id,type:"button",role:"menuitem",onClick:()=>{n.closeMenu(),Promise.resolve(n.setFlags(k.id,{sectionId:f?null:p.id})).catch(y=>n.reportError(y,"menu"))}},b==="room"?(0,X.createElement)(Gn,{room:k,roster:t,size:18}):(0,X.createElement)(Lt,{bot:k,size:18}),(0,X.createElement)("span",{className:"bt-menu-label"},k.name),f?(0,X.createElement)("span",{className:"bt-menu-check"},(0,X.createElement)(Dn)):w?(0,X.createElement)("span",{className:"bt-menu-hint"},w):null)}))):null)}let m=g=>{let b=i.map(w=>w.id),k=u+g;if(k<0||k>=b.length)return;let[f]=b.splice(u,1);b.splice(k,0,f),Promise.resolve(n.reorderSections(b)).catch(w=>n.reportError(w,"menu"))};return(0,X.createElement)("div",{ref:o,className:"bt-menu",role:"menu","aria-label":h("{name} actions",{name:p.name}),style:s,"data-leaving":a||void 0},(0,X.createElement)("button",{type:"button",role:"menuitem",onClick:()=>{n.closeMenu(),n.beginSectionRename(p.id)}},(0,X.createElement)(hn),(0,X.createElement)("span",{className:"bt-menu-label"},h("Rename section"))),(0,X.createElement)("button",{type:"button",role:"menuitem",onClick:()=>n.openSectionContext(p.id)},(0,X.createElement)(nn),(0,X.createElement)("span",{className:"bt-menu-label"},h("Section description and memory"))),(0,X.createElement)("button",{type:"button",role:"menuitem",onClick:()=>{n.closeMenu(),n.openNewChat("create",p.id)}},(0,X.createElement)(zt),(0,X.createElement)("span",{className:"bt-menu-label"},h("Create new Bot"))),(0,X.createElement)("div",{className:"bt-menu-sep",role:"separator"}),(0,X.createElement)("div",{className:"bt-menu-sub-head"},h("Section color")),(0,X.createElement)("div",{className:"bt-menu-colors"},(0,X.createElement)("button",{type:"button",className:"bt-menu-color-dot","aria-label":h("None"),title:h("None"),"aria-pressed":!p.color,style:{background:"var(--bt-hover)"},onClick:()=>{n.closeMenu(),Promise.resolve(n.saveSection({id:p.id,color:null})).catch(g=>n.reportError(g,"menu"))}}),yp.map(g=>(0,X.createElement)("button",{key:g,type:"button",className:"bt-menu-color-dot","aria-label":h(g[0].toUpperCase()+g.slice(1)),title:h(g[0].toUpperCase()+g.slice(1)),"aria-pressed":p.color===g,style:{background:sr(g)},onClick:()=>{n.closeMenu(),Promise.resolve(n.saveSection({id:p.id,color:g})).catch(b=>n.reportError(b,"menu"))}}))),u>0?(0,X.createElement)("button",{type:"button",role:"menuitem",onClick:()=>{n.closeMenu(),m(-1)}},(0,X.createElement)(nn),(0,X.createElement)("span",{className:"bt-menu-label"},h("Move section up"))):null,u<i.length-1?(0,X.createElement)("button",{type:"button",role:"menuitem",onClick:()=>{n.closeMenu(),m(1)}},(0,X.createElement)(nn),(0,X.createElement)("span",{className:"bt-menu-label"},h("Move section down"))):null,(0,X.createElement)("div",{className:"bt-menu-sep",role:"separator"}),(0,X.createElement)("button",{type:"button",role:"menuitem",className:"bt-danger",onClick:()=>{n.closeMenu(),Promise.resolve(n.deleteSection(p.id)).catch(g=>n.reportError(g,"menu"))}},(0,X.createElement)(vn),(0,X.createElement)("span",{className:"bt-menu-label"},h("Ungroup section"))))}function kp({menu:e,roster:t,actions:n,leaving:a}){let o=(0,X.useRef)(null),r=(0,X.useRef)(typeof document>"u"?null:document.activeElement);(0,X.useEffect)(()=>{let p=m=>{Wn(o.current,m,r.current)};return window.addEventListener("keydown",p,!0),()=>window.removeEventListener("keydown",p,!0)},[]);let[s,l]=(0,X.useState)({left:e.x,top:e.y}),c=qn();(0,X.useLayoutEffect)(()=>{let p=o.current?.getBoundingClientRect();p&&l({left:Math.max(8,Math.min(e.x,window.innerWidth-p.width-8)),top:Math.max(8,Math.min(e.y,Un()-p.height-8))})},[e.x,e.y,c]);let i=t.agentsById[e.kind==="agent"?e.id:e.agentId];if(i===void 0)return null;let u=e.kind==="agent"?[[[i.pinned?h("Unpin"):h("Pin"),yo,()=>n.setFlags(i.id,{pinned:!i.pinned})]],dc(i,t,n),[[h("Remove DSH Agent"),vn,()=>n.removeAgent(i.id),!0]]].filter(p=>p.length>0):[[[h("Rename"),hn,()=>n.beginAgentRename(e.id)]],[[h("Archive"),vn,()=>n.archiveAgentSession(i.id,e.id),!0]]];return(0,X.createElement)("div",{ref:o,className:"bt-menu",role:"menu","aria-label":e.kind==="agent"?"DSH Agent":h("Session actions"),style:s,"data-leaving":a||void 0},u.map((p,m)=>(0,X.createElement)(X.Fragment,{key:m},m>0?(0,X.createElement)("div",{className:"bt-menu-sep",role:"separator"}):null,p.map(([g,b,k,f,w])=>(0,X.createElement)("button",{key:g,type:"button",role:"menuitem",className:f?"bt-danger":void 0,onClick:()=>{n.closeMenu(),Promise.resolve(k()).catch(y=>console.warn("[Godbot]",y))}},(0,X.createElement)(b),(0,X.createElement)("span",{className:"bt-menu-label"},g),w?(0,X.createElement)("span",{className:"bt-menu-check"},(0,X.createElement)(Dn)):null)))))}var xe=Le(Pe(),1);function pc({section:e,actions:t,readOnly:n,memoryEnabled:a}){let[o,r]=(0,xe.useState)(e.description??""),[s,l]=(0,xe.useState)(null),[c,i]=(0,xe.useState)(null),[u,p]=(0,xe.useState)(null),[m,g]=(0,xe.useState)(!1),[b,k]=(0,xe.useState)(""),f=()=>{m||t.closeSectionContext()};(0,xe.useEffect)(()=>{if(!a)return;let C=!0;return t.sectionMemory("memory-view",e.id).then(O=>{C&&l(O)},O=>{C&&k(O?.message??String(O))}),()=>{C=!1}},[t,e.id,a]);let w=async(C,O)=>{g(!0),k("");try{O(await C())}catch(A){k(A?.message??String(A))}finally{g(!1)}},y=(C,O)=>w(()=>t.sectionMemory(C,e.id,O),A=>{l(A),i(null),p(null)}),x=()=>i({text:"",topic:""}),I=C=>{if(C.preventDefault(),m||!c?.text.trim())return;let O=c.text.trim();return c.entry?y("memory-edit",{text:c.entry.text,topic:c.entry.topic,next:O}):y("memory-add",{text:O,topic:c.topic.trim()||null})};return(0,xe.createElement)(jt,{title:h("Section context for {name}",{name:e.name}),close:f,closeLabel:h("Close")},(0,xe.createElement)("div",{className:"gb-section-context","data-godbot-section-context":e.id},(0,xe.createElement)("button",{type:"button",className:"bt-soft",onClick:()=>t.openWorkBoard({filters:{section:e.id}})},h("Show section board")),(0,xe.createElement)("label",{className:"gb-section-field"},h("Section description"),(0,xe.createElement)("textarea",{className:"bt-input bt-input-area",rows:4,maxLength:4e3,value:o,readOnly:n||m,onChange:C=>r(C.target.value)})),(0,xe.createElement)("p",{className:"bt-set-hint"},h("The section description and memory are available to every Bot in this section.")),n?null:(0,xe.createElement)("button",{type:"button",className:"bt-soft bt-soft-sm",disabled:m||o.trim()===(e.description??""),onClick:()=>{w(()=>t.saveSection({id:e.id,description:o}),C=>r(C.description??""))}},h("Save description")),(0,xe.createElement)("h3",null,h("Shared section memory")),a?null:(0,xe.createElement)("p",null,h("Memory is turned off on this host")),a&&s===null&&!b?(0,xe.createElement)("p",{role:"status"},h("Loading\u2026")):null,s?.entries.length===0?(0,xe.createElement)("p",null,h("Nothing saved yet")):null,s?.entries.length?(0,xe.createElement)("ul",{className:"gb-section-entries"},s.entries.map((C,O)=>(0,xe.createElement)("li",{key:C.id||O},(0,xe.createElement)("div",null,C.topic?(0,xe.createElement)("small",null,C.topic):null,(0,xe.createElement)("div",null,C.text)),!n&&(0,xe.createElement)("div",{className:"gb-section-actions"},(0,xe.createElement)("button",{type:"button",className:"bt-soft bt-soft-sm",disabled:m,onClick:()=>{p(null),i({entry:C,text:C.text,topic:C.topic??""})}},h("Edit")),(0,xe.createElement)("button",{type:"button",className:"bt-soft bt-soft-sm",disabled:m,onClick:()=>u===O?void y("memory-forget",{text:C.text,topic:C.topic}):p(O)},h(u===O?"Confirm removal":"Remove")))))):null,s&&!n&&!c?(0,xe.createElement)("button",{type:"button",className:"bt-soft bt-soft-sm",disabled:m,onClick:x},h("Add")):null,c?(0,xe.createElement)("form",{className:"gb-section-editor",onSubmit:I},!c.entry&&(0,xe.createElement)("label",{className:"gb-section-field"},h("Memory topic"),(0,xe.createElement)("input",{className:"bt-input",value:c.topic,disabled:m,onChange:C=>i({...c,topic:C.target.value})})),(0,xe.createElement)("label",{className:"gb-section-field"},h("Memory entry"),(0,xe.createElement)("textarea",{className:"bt-input bt-input-area",rows:3,autoFocus:!0,maxLength:s?.limits?.entry,disabled:m,value:c.text,onChange:C=>i({...c,text:C.target.value})})),(0,xe.createElement)("div",{className:"gb-section-actions"},(0,xe.createElement)("button",{type:"button",className:"bt-soft bt-soft-sm",disabled:m,onClick:()=>i(null)},h("Cancel")),(0,xe.createElement)("button",{type:"submit",className:"bt-soft bt-soft-sm",disabled:m||!c.text.trim()},h("Save")))):null,b?(0,xe.createElement)("p",{className:"gb-failover-error",role:"alert"},b):null))}var bc=`
.gb-section-context{display:grid;gap:10px;color:var(--bt-ink)}
.gb-section-context h3,.gb-section-context p{margin:0}
.gb-section-context button{justify-self:start}
.gb-section-field,.gb-section-editor{display:grid;gap:6px;min-width:0}
.gb-section-field textarea{width:100%;box-sizing:border-box;resize:vertical}
.gb-section-entries{padding:0;margin:0;list-style:none}
.gb-section-entries li{display:grid;gap:6px;border-bottom:1px solid var(--bt-line-2);padding:8px 0;overflow-wrap:anywhere}
.gb-section-entries small{color:var(--bt-ink-3)}
.gb-section-actions{display:flex;flex-wrap:wrap;justify-content:flex-end;gap:6px}
`;var Wt=Le(Pe(),1);var aa=5e3;function Sp(e,t){return!e||e.target!==t||e.slow===!0?e??null:{...e,slow:!0}}function gc(e,{waitMs:t=aa,schedule:n=setTimeout,clear:a=clearTimeout,onSlow:o}={}){let r=null,s=()=>{r!==null&&(a(r),r=null)};return{begin(l){e.set(i=>({...i,pendingOpen:l})),s();let c=l?.target;r=n(()=>{r=null;let i=!1;e.set(u=>{let p=Sp(u.pendingOpen,c);return i=p!==u.pendingOpen,i?{...u,pendingOpen:p}:u}),i&&o?.()},t)},end(){s(),e.set(l=>l.pendingOpen===null?l:{...l,pendingOpen:null})}}}function mc({pending:e,current:t,roster:n}){if(!e||e.target===void 0||t===e.target)return null;let a=n?.byId?.[e.id],o=n?.roomsById?.[e.id];return{id:e.id,name:a?.name??o?.name??e.name??"",bot:a,group:o!==void 0,slow:e.slow===!0,note:e.note}}function fc({model:e,column:t}){return e===null?null:(0,Wt.createElement)("div",{className:"bt-opening",style:{left:`${t}px`},role:"status","aria-live":"polite"},(0,Wt.createElement)("div",{className:"bt-opening-card"},(0,Wt.createElement)("span",{className:"bt-opening-mark"},e.bot?(0,Wt.createElement)(Lt,{bot:e.bot,size:44}):(0,Wt.createElement)(Ht)),e.name?(0,Wt.createElement)("span",{className:"bt-opening-name"},e.name):null,(0,Wt.createElement)("span",{className:"bt-opening-note"},h(e.note==="new-session"?"Starting a new session\u2026":e.slow?"Still opening\u2026":"Opening\u2026"))))}var hc=`
.bt-opening{position:fixed;top:var(--dsh-frame-chrome-top,0px);right:0;bottom:0;z-index:30;display:grid;place-items:center;background:var(--bt-main);color:var(--bt-ink);font-family:var(--bt-font);animation:bt-opening-in .12s ease-out}
.bt-opening-card{display:flex;flex-direction:column;align-items:center;gap:10px;max-width:60vw;min-width:0}
.bt-opening-mark{display:inline-flex;align-items:center;justify-content:center;width:44px;height:44px;color:var(--bt-ink-3)}
.bt-opening-name{font-size:15px;font-weight:600;line-height:20px;max-width:100%;overflow:hidden;text-overflow:ellipsis;white-space:nowrap}
.bt-opening-note{font-size:13px;line-height:18px;color:var(--bt-ink-3)}
@keyframes bt-opening-in{from{opacity:0}to{opacity:1}}
`;var Np=Gt(()=>import("./work-board-7O7IP7CX.js").then(e=>({default:e.WorkBoard}))),Cp=Gt(()=>import("./settings-LTCHCAXJ.js").then(e=>({default:e.SettingsDialog}))),vc=160,Tp=120;function wc({useRoster:e,useUi:t,useSessions:n,useSessionStatus:a,useActivity:o,useWork:r,useRegistry:s,useBrowserPages:l,useBrowserTabs:c,useBrowserHolds:i,useUpdate:u,useFrame:p,useSidebarPref:m,useSettingsShellHeld:g,actions:b}){let k=e(fe=>fe),f=t(fe=>fe);s(fe=>fe);let w=p?p(fe=>fe):{viewport:window.innerWidth,sidebarWidth:Dr,collapsedWidth:0},y=m?m(fe=>fe):"open",x=n(fe=>Object.values(fe.byId).find(Se=>(Se?.retainedBy?.mainView??0)>0)?.id??null),I=(0,Ke.useRef)(x);(0,Ke.useEffect)(()=>{I.current!==x&&(I.current=x,x&&b.followPanel?.(x),f.delegatedTools&&b.closeDelegatedTools(),f.backgroundTasks&&b.closeBackgroundTasks())},[x]);let C=f.details?{id:f.details,view:f.view??"details",renaming:f.renaming,tab:f.tab,side:f.side,work:f.work,terminalWorkItem:f.terminalWorkItem}:null,O=Nn({viewport:w.viewport,sidebarWidth:w.sidebarWidth,pref:y,drawer:f.leftDrawer===!0,panel:C?{view:C.view,yielded:f.panelYield===!0}:null}),A=C!==null&&O.panel!=="folded"?C:null,[z,U]=(0,Ke.useState)(A);(0,Ke.useEffect)(()=>{if(A){U(A);return}let fe=setTimeout(()=>U(null),Fn()?0:$i);return()=>clearTimeout(fe)},[f.details,f.view,f.renaming,f.tab,f.work,f.terminalWorkItem,A===null]);let q=A??z,te=g?g(fe=>fe):!1,[K,se]=on(te?null:f.settings,vc),le=fe=>{let Se=k.byId[fe];if(Se)return{id:Se.id,name:Se.name};let Fe=k.roomsById[fe];return Fe?{id:Fe.id,name:Fe.name,group:!0}:null},[Re,oe]=on(f.memory&&le(f.memory)?f.memory:null,vc),be=Re?le(Re):null,ze=(k.sections??[]).find(fe=>fe.id===f.sectionContext),[ke,$e]=on(f.menu,Tp),Oe=mc({pending:f.pendingOpen??null,current:x,roster:k}),Ye=(0,Ke.createElement)(kt,{variant:"panel",overlay:!0,label:h("Loading\u2026")});return(0,Ke.createElement)(Ke.Fragment,null,f.workBoard?(0,wt.createPortal)((0,Ke.createElement)(Vt,{fallback:Ye},(0,Ke.createElement)(Np,{key:f.workBoard.token,initial:f.workBoard,actions:b,roster:k,column:O.column})),document.body):null,(0,Ke.createElement)(El,{key:"godbot:notifications",useSessions:n,useSessionStatus:a,useRoster:e,useWork:r,actions:b}),Oe?(0,wt.createPortal)((0,Ke.createElement)(fc,{model:Oe,column:O.column}),document.body):null,q?(0,wt.createPortal)((0,Ke.createElement)(Fi,{pane:q,leaving:A===null,room:O.room,overlay:O.panel==="overlay",roster:k,actions:b,useSessions:n,useSessionStatus:a,useActivity:o,useWork:r,useBrowserTabs:c,useBrowserPages:l,useBrowserHolds:i}),document.body):null,f.newChat?(0,wt.createPortal)((0,Ke.createElement)(sc,{key:`${f.newChat}:${f.newChatSection??""}`,mode:f.newChat,sectionId:f.newChatSection??null,paneLeft:O.column,roster:k,actions:b}),document.body):null,f.palette?(0,wt.createPortal)((0,Ke.createElement)(Li,{key:f.palette.token,start:f.palette.query,token:f.palette.token,roster:k,actions:b,useSessions:n}),document.body):null,f.groupSearch&&k.roomsById[f.groupSearch.roomId]?(0,wt.createPortal)((0,Ke.createElement)(Oi,{key:f.groupSearch.token,room:k.roomsById[f.groupSearch.roomId],roster:k,token:f.groupSearch.token,actions:b}),document.body):null,f.exchange?(0,wt.createPortal)((0,Ke.createElement)(Pi,{pair:f.exchange,paneLeft:O.column,roster:k,actions:b}),document.body):null,f.delegatedTools?(0,wt.createPortal)(b.godbot.delegatedTools?.(f.delegatedTools,r,b.closeDelegatedTools),document.body):null,f.backgroundTasks?(0,wt.createPortal)(b.godbot.backgroundTasks?.(f.backgroundTasks,r,b,!!k.readOnly),document.body):null,f.voice?(0,wt.createPortal)((0,Ke.createElement)(cc,{key:f.voice,sessionId:f.voice,paneLeft:O.column,roster:k,actions:b,useSessions:n,useSessionStatus:a}),document.body):null,ke?(0,wt.createPortal)((0,Ke.createElement)(uc,{key:`${ke.kind??""}:${ke.id}:${ke.x}:${ke.y}`,menu:ke,roster:k,actions:b,useWork:r,leaving:$e}),document.body):null,K?(0,wt.createPortal)((0,Ke.createElement)(Vt,{fallback:Ye},(0,Ke.createElement)(Cp,{page:K.page,id:K.id,roster:k,actions:b,useUpdate:u,leaving:se})),document.body):null,ze?(0,wt.createPortal)((0,Ke.createElement)(pc,{key:ze.id,section:ze,actions:b,readOnly:!!k.readOnly,memoryEnabled:k.memory!==!1}),document.body):null,be?(0,wt.createPortal)((0,Ke.createElement)(Bi,{key:be.id,owner:be,actions:b,leaving:oe}),document.body):null)}var Ep={chars:4e5,nodes:15e4,depth:400,ms:1500,items:3e3,tableRows:5e3,tableCols:30,frameDepth:3};function Ip(e){let t=performance.now(),n=new Set(["script","style","noscript","template","head","title","meta","link","svg","object","embed","audio","video","source","track","map","datalist","option","optgroup"]),a='a[href], button, input:not([type=hidden]), textarea, select, summary, [role=button], [role=link], [role=tab], [role=menuitem], [role=checkbox], [role=switch], [role=radio], [contenteditable=""], [contenteditable=true]',o={a:"link",button:"button",select:"select",textarea:"textbox",summary:"button"},r={checkbox:"checkbox",radio:"radio",submit:"button",button:"button",reset:"button",image:"button",search:"searchbox",range:"slider",file:"button",color:"button"},s=new Set(["checkbox","radio","submit","button","reset","image","file","color"]),l=/(^|[-_\s])(cvv|cvc|csc|cc-?(num|number|csc|exp)|card-?(num|number)|otp|one-?time-?code|pin)([-_\s]|$)/i,c=/^(block|flex|grid|list-item|table|flow-root|table-caption|table-row-group|table-header-group|table-footer-group|table-row|-webkit-box)$/,i=/^(inline-block|inline-flex|inline-grid|inline-table|table-cell|-webkit-inline-box)$/,u=/^(ul|ol|table|pre|blockquote|h[1-6]|code|details)$/,p=[],m=[],g={nodes:0,frames:0},b=0,k="",f=P=>String(P||"").replace(/\s+/g," ").trim(),w=P=>{if(P.localName!=="input"&&P.localName!=="textarea")return!1;let E=String(P.getAttribute("autocomplete")||"").toLowerCase();return P.type==="password"||/(^|\s)(cc-|one-time-code)/.test(E)||l.test(`${P.getAttribute("name")||""} ${P.id||""}`)},y=(P,E="")=>P===""?"":(m.push(P),`

${m.length-1}${E}

`),x=P=>P.replace(/\u0001(\d+)[\u0002\u0003]/g,(E,S)=>x(m[Number(S)])),I=P=>P.split(`
`).map(E=>E.replace(/[ \t\f\v\u00a0\u2028\u2029]+/g," ").trim().replace(/^· /,"")).join(`
`).replace(/\n{3,}/g,`

`).replace(/\u0003\n\n(?=\u0001\d+\u0003)/g,`
`).trim(),C=P=>x(I(P)),O=P=>C(P).replace(/\s*\n+\s*/g," ").trim(),A=P=>(P.ownerDocument.defaultView||window).getComputedStyle(P),z=P=>{if(P.shadowRoot)return P.shadowRoot.childNodes;if(P.localName==="slot"&&typeof P.assignedNodes=="function"){let E=P.assignedNodes();if(E.length>0)return E}return P.childNodes},U=()=>k?!0:(b>e.chars?k=`the text passed ${e.chars} characters`:g.nodes>e.nodes?k=`the page has more than ${e.nodes} nodes`:g.nodes%512===0&&performance.now()-t>e.ms&&(k=`reading took longer than ${e.ms} ms`),k!==""),q=P=>P.getAttribute("role")||o[P.localName]||(P.localName==="input"?r[P.type]||"textbox":P.isContentEditable?"textbox":P.localName),te=P=>{let E=P.getBoundingClientRect();return E.width>0&&E.height>0},K=(P,E)=>{if(p.length>=e.items||E.visibility!=="visible"||!P.matches(a)||!te(P))return null;let S={role:q(P)},N=w(P);return P.href&&(S.href=String(P.href)),(P.localName==="input"||P.localName==="textarea")&&!N&&!s.has(P.type)&&P.value&&(S.value=String(P.value).slice(0,120)),P.localName==="select"&&P.selectedOptions?.length&&(S.value=f([...P.selectedOptions].map(M=>M.label||M.text).join(", ")).slice(0,120)),P.checked&&(S.checked=!0),P.disabled&&(S.disabled=!0),p.push(S),{item:S,number:p.length,secret:N}},se=(P,E,S)=>f(P.getAttribute("aria-label")||E||(P.localName==="input"&&!S&&s.has(P.type)?P.value:"")||P.getAttribute("placeholder")||P.title||P.getAttribute("alt")||P.querySelector?.("img[alt]")?.alt||P.getAttribute("name")||"").slice(0,80),le=(P,E)=>{let S=Math.max(2,...(P.match(/`{3,}/g)||[]).map(M=>M.length)),N="`".repeat(S+1);return`${N}${E}
${P.replace(/\n+$/,"")}
${N}`},Re=P=>{let E=`${P.className||""} ${P.querySelector?.("code")?.className||""}`;return/(?:^|\s)(?:lang|language)-([\w+#.-]+)/.exec(E)?.[1]||""},oe=(P,E)=>{let S=P.localName==="ol",N=S&&Number(P.getAttribute("start")||1)||1,M=[];for(let _ of z(P)){if(U())break;if(_.nodeType!==1||_.localName!=="li"){let J=C(Ye(_,E));J&&M.push(J);continue}let Z=A(_);if(Z.display==="none")continue;let ce=C(Oe(_,{...E,depth:E.depth+1,shown:Z.visibility==="visible"}));ce.includes("```")||(ce=ce.replace(/\n{2,}/g,`
`));let we=S?`${N++}. `:"- ";if(ce==="")continue;let G=" ".repeat(we.length);M.push(ce.split(`
`).map((J,ne)=>(ne===0?we:J?G:"")+J).join(`
`))}return y(M.join(`
`))},be=(P,E)=>C(Oe(P,E)).replace(/\n+/g," <br> ").replace(/\|/g,"\\|"),ze=(P,E)=>{let S=P.getAttribute("role");return S==="presentation"||S==="none"||P.querySelector("table")?!0:!E.some(N=>N.cells.length>1)},ke=(P,E)=>{let S=[...P.rows].filter(G=>A(G).display!=="none"),N=P.caption?O(Oe(P.caption,E)):"";if(ze(P,S))return S.map(G=>[...G.cells].map(J=>`

${Oe(J,E)}

`).join("")).join("");let M=[],_=[],Z=0;for(let G of S.slice(0,e.tableRows+1)){if(U())break;let J=[],ne=0,_e=()=>{for(;_[ne]?.left>0;)J[ne]=_[ne].text,_[ne].left-=1,ne+=1};for(let De of G.cells){if(_e(),A(De).display==="none")continue;let j=be(De,E),ae=Math.max(1,Math.min(e.tableCols,Number(De.colSpan)||1)),Ae=Math.max(1,Math.min(e.tableRows,Number(De.rowSpan)||1));for(let We=0;We<ae;We+=1)J[ne]=We===0?j:"",Ae>1&&(_[ne]={text:We===0?j:"",left:Ae-1}),ne+=1}_e(),Z=Math.max(Z,J.length),M.push(J)}if(Z=Math.min(Z,e.tableCols),M.length===0||Z===0)return N?`

${N}

`:"";let ce=G=>`| ${Array.from({length:Z},(J,ne)=>G[ne]??"").join(" | ")} |`,we=[ce(M[0]),`|${" --- |".repeat(Z)}`,...M.slice(1).map(ce)];return S.length>e.tableRows+1&&we.push(`\u2026 (table cut: ${S.length-e.tableRows-1} more rows)`),`${N?`

Table: ${N}`:""}${y(we.join(`
`))}`},$e=(P,E)=>{let S=null;try{S=P.contentDocument}catch{S=null}let N=(()=>{try{return S?.location?.href||P.src||P.getAttribute("src")||"about:blank"}catch{return P.src||"about:blank"}})();if(!S)return`

[iframe (cross-origin, not readable): ${N}]

`;if(E.frames>=e.frameDepth)return`

[iframe (nested too deep, not read): ${N}]

`;g.frames+=1;let M=f(P.title||S.title),_=S.body?C(Oe(S.body,{...E,frames:E.frames+1,depth:E.depth+1,shown:!0,pre:!1})):"";return y(`[iframe: ${M?`${M} (${N})`:N}]
${_||"(no text)"}
[iframe end]`)};function Oe(P,E){let S="";for(let N of z(P)){if(U())break;S+=Ye(N,E)}return S}function Ye(P,E){if(g.nodes+=1,P.nodeType===3){if(!E.shown)return"";let ae=P.data.replace(/[\u0000-\u0008\u000b\u000c\u000e-\u001f]/g,""),Ae=E.pre?ae:ae.replace(/[\t\n\r ]+/g," ");return b+=Ae.length,Ae}if(P.nodeType!==1)return"";let S=P,N=S.localName;if(n.has(N)||E.depth>e.depth||U())return"";let M=A(S),_=M.display;if(_==="none"||M.contentVisibility==="hidden")return"";let Z=M.visibility==="visible",ce=String(M.whiteSpace||"").startsWith("pre")||M.whiteSpace==="break-spaces",we={...E,depth:E.depth+1,shown:Z};if(_==="contents"&&!u.test(N)&&!S.matches(a))return Oe(S,we);if(M.overflowX!=="visible"||M.overflowY!=="visible"){let ae=S.getBoundingClientRect();if(ae.width===0||ae.height===0)return""}if(N==="br")return`
`;if(N==="hr")return`

---

`;if(N==="img"){let ae=f(S.getAttribute("alt"));return Z&&ae?`[image: ${ae}]`:""}if(N==="canvas"){let ae=S.getBoundingClientRect();return ae.width>=200&&ae.height>=100?`

[canvas: drawn content, not readable]

`:""}if(N==="iframe"||N==="frame"){let ae=S.getBoundingClientRect();return N==="iframe"&&(ae.width<2||ae.height<2)?"":$e(S,we)}let G=K(S,M),J=G?`[#${G.number}]`:"";if(N==="input"||N==="textarea"||N==="select")return G&&(G.item.name=se(S,N==="select"?"":S.labels?.[0]?f(S.labels[0].textContent):"",G.secret)),J?` ${J} `:"";let ne;if(N==="pre"){let ae=Z?String(S.innerText||S.textContent||""):"";b+=ae.length,ne=ae.trim()?y(le(ae,Re(S))):""}else if(N==="table")ne=ke(S,we);else if(N==="ul"||N==="ol")ne=oe(S,we);else if(N==="details"&&!S.open){let ae=[...S.children].find(Ae=>Ae.localName==="summary");ne=ae?Ye(ae,we):""}else ne=Oe(S,{...we,pre:ce});G&&(G.item.name=se(S,O(ne),G.secret));let _e=/^h([1-6])$/.exec(N)?.[1]||(S.getAttribute("role")==="heading"?S.getAttribute("aria-level")||"2":"");if(_e){let ae=O(ne);return ae?`

${"#".repeat(Math.min(6,Number(_e)||2))} ${ae}${J}

`:J}if(N==="code"&&!E.pre){let ae=O(ne);if(!ae)return J;let Ae=ae.includes("`")?"``":"`";return`${Ae}${ae}${Ae}${J}`}if(N==="blockquote"){let ae=C(ne);return ae?y(ae.split(`
`).map(Ae=>Ae?`> ${Ae}`:">").join(`
`)):""}let De=ne.trimEnd().length,j=J?`${ne.slice(0,De)}${J}${ne.slice(De)}`:ne;return E.pre&&!c.test(_)?j:ce&&c.test(_)&&N!=="pre"?y(x(j).replace(/[ \t]+$/gm,"").replace(/\n{3,}/g,`

`).replace(/^\n+|\s+$/g,""),""):c.test(_)?`

${j}

`:i.test(_)?` ${j} `:N==="li"?` \xB7 ${j}`:j}let fe=document.body,Se="";fe&&(Se=C(Ye(fe,{depth:0,frames:0,shown:!0,pre:!1})).replace(/\u00a0/g," ")),Se.length>e.chars&&(Se=Se.slice(0,e.chars),k||=`the text passed ${e.chars} characters`);let Fe={url:location.href,title:document.title,lang:document.documentElement.lang||"",description:document.querySelector('meta[name="description"]')?.content||"",selection:String(getSelection()||"").slice(0,4e3),format:"markdown",text:Se,items:p,stats:{...g,ms:Math.round(performance.now()-t)}};return k&&(Fe.truncated=k),Fe}var Ap=(e=Ep)=>`(${Ip})(${JSON.stringify(e)})`,yc=Ap();var Rp=Et.browsers,Lp=6,Op=1e4,Pp=3e3,Bp=200,Zn={left:0,top:0,width:800,height:600},Mp="https://www.bing.com/search?q=",Dp=`(() => {
  const meta = key => document.querySelector('meta[name="' + key + '"],meta[property="' + key + '"]')?.content ?? ''
  const paragraph = [...document.querySelectorAll('main p, article p, p')].map(node => node.innerText ?? '').find(text => text.trim().length > 40) ?? ''
  const text = meta('description') || meta('og:description') || paragraph || document.body?.innerText || ''
  return text.replace(/\\s+/g, ' ').trim().slice(0, 200)
})()`,_p={url:"",title:"",favicon:null,loading:!1,canGoBack:!1,canGoForward:!1,error:null,live:!1,excerpt:""};function jp(e,t,n){let a=new Map,o={url:"",title:"",loading:!1,canGoBack:!1,canGoForward:!1},r=(s,l={})=>{for(let c of a.get(s)??[])c({type:s,...l})};return{isAppViewProxy:!0,style:{},dataset:{},addEventListener(s,l,c={}){a.set(s,[...a.get(s)??[],l]),c.signal?.addEventListener("abort",()=>this.removeEventListener(s,l),{once:!0})},removeEventListener(s,l){a.set(s,(a.get(s)??[]).filter(c=>c!==l))},setAttribute(){},remove(){e.views.place(n,null,!1)},getURL(){return o.url},getTitle(){return o.title},isLoading(){return o.loading},canGoBack(){return o.canGoBack},canGoForward(){return o.canGoForward},loadURL(s){return e.views.navigate(t,n,s)},executeJavaScript(s){return e.views.read(t,n,s)},goBack(){return e.views.command(t,n,"back")},goForward(){return e.views.command(t,n,"forward")},reload(){return e.views.command(t,n,"reload")},stop(){return e.views.command(t,n,"stop")},focus(){return e.views.focus(t,n)},update(s){Object.assign(o,s),r("did-navigate"),r("did-stop-loading"),r("page-title-updated"),o.loading||r("dom-ready")}}}var zp=/^(169\.254\.\d+\.\d+|\[fd00:ec2::254\]|metadata\.google\.internal)$/i,xc="Cloud metadata addresses do not open here.",kc=e=>URL.canParse(e)&&zp.test(new URL(e).hostname);function $p(e){let t=String(e??"").trim();if(t==="")return null;if(/^[a-z][a-z\d+.-]*:\/\//i.test(t))return/^https?:\/\//i.test(t)&&URL.canParse(t)?new URL(t).href:null;if(/^(about|javascript|data|file|blob|chrome|devtools|view-source):/i.test(t))return null;let n=t.split(/[/?#]/)[0],a=/^(localhost|127(\.\d+){3}|10(\.\d+){3}|192\.168(\.\d+){2}|172\.(1[6-9]|2\d|3[01])(\.\d+){2}|\[[\da-f:]+\])(:\d+)?$/i.test(n);return!/\s/.test(t)&&(a||/^[^\s.]+(\.[^\s.]+)+(:\d+)?$/.test(n))&&URL.canParse(`http://${t}`)?new URL(`${a?"http":"https"}://${t}`).href:`${Mp}${encodeURIComponent(t)}`}function Sc({bridge:e,createSource:t,storage:n=globalThis.localStorage,document:a=globalThis.document,guestFactory:o}){let r=new Map,s=new Map,l=t({}),c=t({}),i=t({}),u=ln(Rp,n),p=u.read(),m=new Set,g,b=null,k=null,f=!1,w=0,y=!1,x=0,I=o??(e.views?({botId:E,tabId:S})=>({element:jp(e,E,S),appView:!0}):({document:E})=>({element:E.createElement("webview"),appView:!1})),C=e.views?.subscribe?.(E=>{if(y)return;let{botId:S,tabId:N}=E??{};if(!S||!N)return;if(E.type==="closed"){r.get(N)?.stop(),r.delete(N),s.delete(N),l.set(Z=>{let ce=Z[S];if(!ce)return Z;let we=ce.ids.filter(G=>G!==N);if(we.length===0){let G={...Z};return delete G[S],G}return{...Z,[S]:{ids:we,active:ce.active===N?we.at(-1):ce.active}}}),c.set(Z=>{let{[N]:ce,...we}=Z;return we}),U(S);return}s.has(N)||s.set(N,S),E.type==="created"&&(q(S),l.set(_=>{let Z=_[S]??{ids:[],active:null};return Z.ids.includes(N)?_:{..._,[S]:{ids:[...Z.ids,N],active:N}}}),A(N,{url:E.url??"",title:E.title??"",live:!0}),U(S),be(N));let M=r.get(N);M?.appView&&(M.botAttached=E.botAttached===!0,M.ready=E.loading!==!0,M.element.update(E),M.ready&&(le(M),se(N))),A(N,E)}),O=(E,S)=>p[E]?.tabs?.find(N=>N.id===S),A=(E,S)=>c.set(N=>{let M=s.get(E);return{...N,[E]:{..._p,...O(M,E),...N[E],...S}}}),z=(E,S)=>{p=u.update(N=>qi(N,E,S),p)},U=E=>{let S=l.getSnapshot()[E],N=c.getSnapshot();z(E,S&&{tabs:S.ids.map(M=>({id:M,url:N[M]?.url??"",title:N[M]?.title??""})),active:S.active})},q=E=>{if(l.getSnapshot()[E]!==void 0)return;let S=p[E]?.tabs??[],N=S.map(_=>_.id),M=N.includes(p[E]?.active)?p[E].active:N.at(-1)??null;for(let _ of S)s.set(_.id,E);l.set(_=>({..._,[E]:{ids:N,active:M}}));for(let _ of S)A(_.id,{url:_.url??"",title:_.title??"",live:!1})},te=()=>(g?.isConnected||(g=a.createElement("div"),g.className="bt-browser-layer",Object.assign(g.style,{position:"fixed",inset:"0",zIndex:"41",pointerEvents:"none"}),a.body.append(g)),g),K=E=>{let S=k??Zn;if(E.appView){e.views.place(E.tabId,S,b===E.tabId&&f&&!!k);return}Object.assign(E.element.style,{left:`${S.left}px`,top:`${S.top}px`,width:`${S.width}px`,height:`${S.height}px`,visibility:b===E.tabId&&f&&k?"visible":"hidden"})};async function se(E){let S=r.get(E);if(S===void 0||!S.ready||!/^https?:/i.test(S.element.getURL()))return!1;let N,M=new Promise(_=>{N=setTimeout(()=>_(""),Pp)});try{let _=await Promise.race([S.element.executeJavaScript(Dp),M]);return typeof _!="string"||_===""||r.get(E)!==S?!1:(A(E,{excerpt:_}),!0)}catch{return!1}finally{clearTimeout(N)}}let le=E=>{let{element:S}=E;if(!E.ready)return;let N=S.getURL();if(N.startsWith("about:blank#"))return;E.fresh&&(S.clearHistory(),E.fresh=!1);let M=S.getTitle();A(E.tabId,{url:N,title:M,loading:S.isLoading(),canGoBack:S.canGoBack(),canGoForward:S.canGoForward(),live:!0}),U(E.botId)};async function Re(E){let S=s.get(E),N=await I({bridge:e,document:a,botId:S,tabId:E});if(y)return;let M=c.getSnapshot()[E]?.url||O(S,E)?.url,_=N.appView?void 0:await e.acquire(`bot:${S}`);if(y){_&&await e.release(_.lease).catch(()=>{});return}if(N.appView&&(await e.views.create(S,E,M??""),y)){await e.views.place(E,k??Zn,!1).catch(()=>{});return}let Z=N.element;Z.dataset.sidebarBrowserFrame="webview",Object.assign(Z.style,{position:"fixed",display:"flex",border:"0",pointerEvents:"auto",background:"#fff"}),Z.dataset.btBrowser=E,N.appView||(Z.setAttribute("name",_.lease),Z.setAttribute("partition",_.partition),Z.setAttribute("allowpopups",""),Z.setAttribute("src",`about:blank#${_.lease}`));let ce={botId:S,tabId:E,element:Z,lease:_?.lease,appView:N.appView,botAttached:!1,ready:!1,fresh:!N.appView,pending:N.appView?void 0:M,usedAt:Date.now()},we=new AbortController;ce.stop=()=>we.abort();let{signal:G}=we;if(!N.appView){let J=e.onOpenRequested(_.lease,ne=>{$e(S,ne)});G.addEventListener("abort",J,{once:!0})}Z.addEventListener("dom-ready",()=>{if(ce.ready=!0,le(ce),ce.pending){let J=ce.pending;ce.pending=void 0,Z.loadURL(J).catch(()=>{})}},{signal:G});for(let J of["did-navigate","did-navigate-in-page","did-start-loading","did-stop-loading","page-title-updated"])Z.addEventListener(J,()=>le(ce),{signal:G});if(Z.addEventListener("did-stop-loading",()=>{se(E)},{signal:G}),Z.addEventListener("page-favicon-updated",J=>{let ne=J.favicons?.[0];typeof ne=="string"&&ne.startsWith("data:")&&A(E,{favicon:ne})},{signal:G}),Z.addEventListener("did-start-navigation",J=>{if(J.isMainFrame){if(kc(J.url)){Z.stop(),A(E,{loading:!1,error:xc});return}A(E,{loading:!0,error:null})}},{signal:G}),Z.addEventListener("did-fail-load",J=>{J.isMainFrame&&J.errorCode!==-3&&A(E,{loading:!1,error:J.errorDescription||`Error ${J.errorCode}`})},{signal:G}),Z.addEventListener("render-process-gone",()=>{r.get(E)!==void 0&&(ke(E),A(E,{loading:!1,error:"The page crashed."}))},{signal:G}),r.set(E,ce),N.appView||te().append(Z),K(ce),A(E,{live:!0,loading:!!ce.pending}),N.appView){let J=(await e.views.sync(S)).find(ne=>ne.tabId===E);if(y||r.get(E)!==ce)return;J&&(ce.botAttached=J.botAttached===!0,Z.update(J))}return ce}let oe=new Map;function be(E){if(y)return Promise.resolve(void 0);let S=r.get(E);if(S)return Promise.resolve(S);let N=oe.get(E);return N===void 0&&(N=Re(E).catch(M=>{y||(console.warn("[Godbot] browser acquire",M),A(E,{loading:!1,error:String(M?.message??M)}))}).finally(()=>oe.delete(E)),oe.set(E,N),N.then(()=>ze())),N}function ze(){let E=[...r.values()].filter(S=>!S.appView&&!S.botAttached&&S.tabId!==b).sort((S,N)=>S.usedAt-N.usedAt);for(;[...r.values()].filter(S=>!S.appView).length>Lp&&E.length>0;)ke(E.shift().tabId)}async function ke(E){let S=r.get(E);if(S!==void 0){if(S.appView){await e.views.place(E,k??Zn,!1);return}r.delete(E),S.stop(),S.element.remove(),A(E,{live:!1,loading:!1}),await e.release(S.lease).catch(N=>console.warn("[Godbot] browser release",N))}}function $e(E,S){q(E);let N=`t${Date.now().toString(36)}-${++x}`;return s.set(N,E),l.set(M=>{let _=M[E]??{ids:[],active:null};return{...M,[E]:{ids:[..._.ids,N],active:N}}}),A(N,{url:"",title:"",live:!1}),typeof S=="string"&&S!==""&&Fe(N,S),U(E),N}async function Oe(E,S){let N=l.getSnapshot()[E];N===void 0||!N.ids.includes(S)||(await oe.get(S)?.catch(()=>{}),b===S&&await Se(null),r.get(S)?.appView?(await e.views.close(E,S),r.get(S)?.stop(),r.delete(S)):await ke(S),l.set(M=>{let _=M[E];if(_===void 0||!_.ids.includes(S))return M;let Z=_.ids.indexOf(S),ce=_.ids.filter(J=>J!==S),we=_.active===S?ce[Math.min(Z,ce.length-1)]??null:_.active,G={...M};return ce.length===0?delete G[E]:G[E]={ids:ce,active:we},G}),s.delete(S),c.set(M=>{if(M[S]===void 0)return M;let{[S]:_,...Z}=M;return Z}),U(E))}function Ye(E,S){q(E);let N=l.getSnapshot()[E];N===void 0||!N.ids.includes(S)||N.active===S||(l.set(M=>({...M,[E]:{...N,active:S}})),U(E))}let fe=E=>l.getSnapshot()[E]?.active??null;async function Se(E,S=null){if(y)return;if(E!==null&&E===b&&f&&S!==null){k=S;let M=r.get(E);M&&K(M),clearTimeout(w),w=setTimeout(()=>{for(let _ of r.values())K(_)},Bp);return}b=E,S&&(k=S),f=E!==null&&S!==null;for(let M of r.values())K(M);if(E===null)return;let N=await be(E);N===void 0||y||b!==E||r.get(E)!==N||(N.usedAt=Date.now(),K(N))}async function Fe(E,S){if(y)return!1;let N=$p(S);if(N===null||kc(N))return A(E,{error:N===null?"Only http and https addresses open here.":xc}),!1;let M=await be(E);return M===void 0||y||r.get(E)!==M?!1:(A(E,{url:N,loading:!0,error:null}),U(s.get(E)),M.ready?M.element.loadURL(N).catch(()=>{}):M.pending=N,!0)}async function P(E){q(E);for(let S of l.getSnapshot()[E]?.ids??[])await oe.get(S)?.catch(()=>{}),b===S&&await Se(null),r.get(S)?.appView?(await e.views.close(E,S),r.get(S)?.stop(),r.delete(S)):await ke(S),s.delete(S),c.set(N=>{if(N[S]===void 0)return N;let{[S]:M,..._}=N;return _});l.set(S=>{if(S[E]===void 0)return S;let{[E]:N,...M}=S;return M}),z(E,void 0),m.delete(E),await e.forget?.(`bot:${E}`)?.catch(S=>console.warn("[Godbot] browser forget",S))}return{tabs:l,pages:c,holds:i,setHolds(E){i.set(E&&typeof E=="object"?E:{})},ensureTabs:q,openTab:$e,closeTab:Oe,activate:Ye,preview:se,show:Se,navigate:Fe,command(E,S){let N=r.get(E);N?.ready&&(S==="back"&&N.element.canGoBack()?N.element.goBack():S==="forward"&&N.element.canGoForward()?N.element.goForward():S==="reload"?N.element.reload():S==="stop"&&N.element.stop())},focus(E){r.get(E)?.element.focus()},openPages(){let E={},S=c.getSnapshot();for(let[N,M]of Object.entries(l.getSnapshot())){let _=M.active,Z=_?r.get(_):void 0,ce=_?S[_]:void 0;Z?.ready&&ce?.url&&(E[N]={url:ce.url,title:ce.title})}return E},async read(E){let S=fe(E),N=S?r.get(S):void 0;if(!N?.ready)throw new Error("This Bot has no browser page open.");let M,_=new Promise((Z,ce)=>{M=setTimeout(()=>ce(new Error("The page took too long to read.")),Op)});try{return await Promise.race([N.element.executeJavaScript(yc),_])}finally{clearTimeout(M)}},noteRead(E){let S=fe(E);S&&A(S,{readAt:Date.now()})},release:ke,forget:P,retain(E){let S=new Set(E),N=new Set([...Object.keys(l.getSnapshot()),...Object.keys(p),...s.values(),...m]);for(let M of r.values())N.add(M.botId);for(let M of S)m.add(M);return Promise.all([...N].filter(M=>!S.has(M)).map(P))},dispose(){if(!y){y=!0,clearTimeout(w);for(let E of r.values())E.appView?(r.delete(E.tabId),E.stop(),e.views.place(E.tabId,k??Zn,!1).catch(()=>{})):ke(E.tabId);C?.(),g?.remove()}}}}var Fp=e=>new Promise(t=>setTimeout(t,e));function Nc({browsers:e,post:t,clientId:n=globalThis.crypto.randomUUID(),retryMs:a=1e3}){let o=!1,r,s="",l=new Map,c=async({id:p,botId:m})=>{let g=l.get(p);g===void 0&&(g=(async()=>{try{let b={id:p,ok:!0,page:await e.read(m)};return e.noteRead(m),b}catch(b){return{id:p,ok:!1,error:b instanceof Error?b.message:String(b)}}})(),l.set(p,g),l.size>200&&l.delete(l.keys().next().value)),await t("browser-result",await g).catch(b=>console.warn("[Godbot] browser result",b))},i=async()=>{let p=0;for(;!o;){r=new AbortController;let m=e.openPages();s=JSON.stringify(m);try{let g=await t("browser-wait",{clientId:n,open:m},r.signal);e.setHolds?.(g?.holds),p=0;let b=Array.isArray(g)?g:g?.requests;for(let k of Array.isArray(b)?b:[])c(k)}catch{if(o)return;if(r.signal.aborted)continue;p+=1,await Fp(Math.min(3e4,a*2**Math.min(p,5)))}}},u=e.pages.subscribe(()=>{JSON.stringify(e.openPages())!==s&&r?.abort()});return i(),()=>{o=!0,u(),r?.abort()}}var Cc=["data-rightbar-collapsed","data-rightbar-fullscreen"];function eo(e){return e.querySelector("[data-rightbar-fullscreen]")?!0:e.querySelector("[data-rightbar-collapsed]")?!1:e.querySelector("[data-rightbar-col]")!==null}function Tc(e){return e?"collapse-column":null}function Ec(e,t){return e?t?"collapse-column":"close-drawer":null}function Ic(e){let t=null;return{moved(){let n=t={};e(()=>{t===n&&(t=null)})},get pending(){return t!==null}}}var to="bot-mention",Up=5;function qp(e){let t=e.filter(n=>n?.name);return{id:to,order:Up,match(n,a,o){if(t.length===0)return;let r=o.read("sessionLabels")??[],s=Tr(n,t,{references:r}).find(l=>l.bot!==void 0&&l.start>=a);if(s!==void 0)return{id:to,start:s.start,end:s.end,data:{botId:s.bot.id,label:n.slice(s.start+1,s.end)}}}}}function Ac(e,t){let n,a,o=()=>{let s=t.getSnapshot().bots??[],l=JSON.stringify(s.filter(c=>c?.name).map(c=>[c.id,c.name]));l!==n&&(n=l,a?.(),a=e.register(qp(s)))};o();let r=t.subscribe(o);return()=>{r(),a?.()}}function Rc({work:e,roster:t,shownSession:n,openSession:a,since:o=Date.now()}){if(typeof window<"u"&&typeof Kt()?.notify=="function")return()=>{};let r=new Set,s=()=>{let l=e.getSnapshot().approvals??[];for(let c of r)l.some(i=>i.id===c)||r.delete(c);if(!(typeof Notification!="function"||Notification.permission!=="granted"))for(let c of l){if(r.has(c.id)||(r.add(c.id),(c.at??0)<o))continue;let i=c.roomId??c.sessionId;if(document.visibilityState==="visible"&&n()===i)continue;let{byId:u,roomsById:p}=t.getSnapshot(),m=c.roomId?p[c.roomId]:void 0,g=new Notification(h("{name} is waiting for your approval",{name:u[c.botId]?.name??h("A Bot")}),{body:[m?.name,c.tool].filter(Boolean).join(" \xB7 "),tag:`godbot-approval-${c.id}`});g.onclick=()=>{window.focus(),a(c.roomId??c.botId),g.close()}}};return s(),e.subscribe(s)}function Lc({list:e,open:t,refresh:n,current:a,begin:o,done:r}){let s=()=>{};return l=>{s(),s=()=>{};let c=()=>e.getSnapshot().byId?.[l]!==void 0;if(c()){t(l);return}let i=a?.();o?.(l);let u=!0,p=()=>{u&&(u=!1,s=()=>{},r?.(l))},m=e.subscribe(()=>{if(a?.()!==i){m(),p();return}c()&&(m(),p(),t(l))});s=()=>{m(),p()},n?.()}}function Oc(e,t){let n=Math.min(Math.max(t,0),8);return Math.min(e*2**n,Math.max(e,5e3))}function Pc(e,t){return Object.values(e?.bots??{}).some(n=>n?.waitingFor==="user-idle")||Object.values(t?.bots??{}).some(n=>n?.level==="foreground")}var Bc=["pointermove","pointerdown","keydown","wheel","touchstart"],Mc=["animationstart","animationcancel","animationend"],Wp=e=>e?.effect?.getTiming?.().iterations===1/0,Gp=e=>{let t=e??null;for(;t?.ownerSVGElement;)t=t.ownerSVGElement;return t};function Dc({doc:e=document,win:t=window,restMs:n=3e4,now:a=()=>Date.now()}={}){if(typeof e?.getAnimations!="function")return()=>{};let o=new Map,r=new Set,s=new Map,l=new WeakMap,c=a(),i=e.hidden===!0,u=0,p=!1,m=!1,g=A=>!i&&l.get(o.get(A))!==!1,b=()=>{for(let A of o.keys())g(A)?r.delete(A)&&A.playState==="paused"&&A.play():A.playState==="running"&&(A.pause(),r.add(A))},k=typeof t.IntersectionObserver=="function"?new t.IntersectionObserver(A=>{for(let z of A)l.set(z.target,z.isIntersecting);b()}):null,f=A=>{let z=s.get(A)??0;s.set(A,z+1),z===0&&k?.observe(A)},w=A=>{let z=(s.get(A)??1)-1;if(z>0){s.set(A,z);return}s.delete(A),l.delete(A),k?.unobserve(A)},y=()=>{if(p=!1,m)return;let A=new Set(e.getAnimations().filter(Wp));for(let[z,U]of o)A.has(z)||(o.delete(z),r.delete(z)&&z.playState==="paused"&&z.play(),U&&w(U));for(let z of A){if(o.has(z))continue;let U=Gp(z.effect?.target);o.set(z,U),U&&f(U)}b()},x=()=>{p||(p=!0,Promise.resolve().then(y))},I=()=>{u=0;let A=c+n-a();if(A>0){u=t.setTimeout(I,A);return}i=!0,y()},C=()=>{c=a(),u||(u=t.setTimeout(I,n)),i&&e.hidden!==!0&&(i=!1,y())},O=()=>{e.hidden===!0?(i=!0,y()):C()};for(let A of Bc)t.addEventListener(A,C,{capture:!0,passive:!0});t.addEventListener("focus",C),e.addEventListener("visibilitychange",O);for(let A of Mc)e.addEventListener(A,x,!0);return u=t.setTimeout(I,n),y(),()=>{m=!0;for(let A of Bc)t.removeEventListener(A,C,{capture:!0});t.removeEventListener("focus",C),e.removeEventListener("visibilitychange",O);for(let A of Mc)e.removeEventListener(A,x,!0);u&&t.clearTimeout(u),k?.disconnect();for(let A of r)A.playState==="paused"&&A.play();r.clear(),o.clear(),s.clear()}}function _c(e,t,n){return n!==void 0&&e.byId[n]===void 0?n:t!==void 0&&e.byId[t]?.blank===!0?t:void 0}function jc(e,t,n){let a=e.get(t);if(a!==void 0)return a;let r=Promise.resolve().then(n).finally(()=>{e.get(t)===r&&e.delete(t)});return e.set(t,r),r}var Qe=Le(Pe(),1);var Vp=e=>e.replace(/\r\n?/gu,`
`).split(`
`).map(t=>`> ${t}`).join(`
`),zc=(e,t)=>t.trim()?`${e}

${t.trim()}`:e,Hp=(e,t)=>Vp(zc(e,t)),Kp=e=>e.key==="Enter"&&!e.shiftKey&&!e.isComposing&&e.keyCode!==229?e.ctrlKey||e.metaKey?"send":"add":null;function Jp(e,t,n){return e.insertQuote(zc(t,n))}function $c({sessionId:e,dismiss:t,readText:n,clearSelection:a,inputActions:o,useSession:r,useRoster:s,actions:l,t:c}){let i=r(oe=>!oe.removed&&(oe.subagent===null||oe.subagent.address.mode==="continuable"&&oe.subagent.parentAvailable===!0)),u=s(oe=>oe.byId[e]!==void 0||oe.roomsById[e]!==void 0),[p,m]=(0,Qe.useState)(!1),[g,b]=(0,Qe.useState)(null),[k,f]=(0,Qe.useState)(""),[w,y]=(0,Qe.useState)(!1),[x,I]=(0,Qe.useState)(!1),C=(0,Qe.useRef)(null),O=(0,Qe.useRef)(!1),A=(0,Qe.useRef)(null);if((0,Qe.useEffect)(()=>{i||t()},[i,t]),(0,Qe.useEffect)(()=>{!u||!i||!p||(C.current?.focus(),typeof window<"u"&&window.dispatchEvent(new Event("resize")))},[u,i,p]),(0,Qe.useEffect)(()=>()=>clearTimeout(A.current),[]),!i)return null;let z=()=>{a(),I(!0),clearTimeout(A.current),A.current=setTimeout(t,Fn()?0:160)},U=()=>{a(),t()},q=()=>g??n(),te=()=>{let oe=n();if(oe===null){t();return}o.insertQuote(oe)&&U()},K=()=>{let oe=n();if(oe===null){t();return}b(oe),m(!0)},se=()=>{let oe=q();if(oe===null){z();return}x||Jp(o,oe,k)&&z()},le=async()=>{let oe=q();if(oe===null){z();return}if(!(O.current||x)){O.current=!0,y(!0);try{await l.send(e,Hp(oe,k)),z()}catch(be){l.reportError(be,"text-annotation"),y(!1),O.current=!1,C.current?.focus()}}},Re=oe=>{if(oe.key==="Escape"){oe.preventDefault(),oe.stopPropagation(),z();return}let be=Kp(oe);be!==null&&(oe.preventDefault(),oe.stopPropagation(),be==="add"?se():le())};return u?p?(0,Qe.createElement)("section",{className:"bt-annotation","aria-label":h("Annotate quote"),"data-leaving":x||void 0,onPointerDown:oe=>oe.stopPropagation()},(0,Qe.createElement)("label",{className:"bt-annotation-label",htmlFor:"bt-annotation-field"},h("Annotation")),(0,Qe.createElement)("blockquote",{className:"bt-annotation-quote"},q()),(0,Qe.createElement)("textarea",{id:"bt-annotation-field",ref:C,value:k,rows:3,placeholder:h("Add an annotation\u2026"),"aria-label":h("Annotation"),disabled:w||x,onChange:oe=>f(oe.target.value),onKeyDown:Re}),(0,Qe.createElement)("div",{className:"bt-annotation-actions"},(0,Qe.createElement)("button",{type:"button",className:"bt-annotation-add",disabled:w||x,onClick:se,title:h("Add quote and annotation to the composer \xB7 Enter")},h("Add")),(0,Qe.createElement)("button",{type:"button",className:"bt-annotation-send",disabled:w||x,onClick:()=>{le()},title:h("Send quote and annotation \xB7 Ctrl+Enter")},w?h("Sending\u2026"):h("Send")))):(0,Qe.createElement)("div",{className:"bt-selection-actions"},(0,Qe.createElement)("button",{type:"button",className:"bt-selection-action","aria-label":c("quote.add"),onPointerDown:oe=>oe.preventDefault(),onClick:te},c("quote.add")),(0,Qe.createElement)("button",{type:"button",className:"bt-selection-action bt-quote-annotate","aria-label":h("Annotate"),onPointerDown:oe=>oe.preventDefault(),onClick:K},h("Annotate"))):(0,Qe.createElement)("button",{type:"button",className:"bt-quote-plain","aria-label":c("quote.add"),onPointerDown:oe=>oe.preventDefault(),onClick:te},c("quote.add"))}var Fc=`
.bt-selection-actions{display:inline-flex;align-items:stretch;overflow:hidden;border-radius:10px;background:var(--dsw-alias-button-floating-fill,var(--bt-card));border:1px solid var(--bt-line-2);box-shadow:var(--dsw-elevation-panel,var(--bt-glass-shadow));animation:bt-annotation-in ${Sn.duration}ms ${Sn.easing},bt-annotation-veil .12s ease-out}
.bt-selection-action{display:inline-flex;align-items:center;gap:5px;height:30px;border:0;border-radius:0;margin:0;padding:0 12px;background:transparent;color:var(--dsw-alias-label-primary,var(--bt-ink));font:500 13px/18px var(--bt-font);cursor:pointer;white-space:nowrap;touch-action:manipulation;transition:background-color .12s ease}
.bt-selection-action+.bt-selection-action{border-left:1px solid var(--bt-line)}
.bt-selection-action:focus-visible,.bt-selection-action:hover{background:var(--dsw-alias-button-floating-hover,var(--bt-hover));outline:none}
.bt-quote-plain{corner-shape:round;background:var(--dsw-alias-button-floating-fill,var(--bt-card));--dsw-elevation-stroke-color:var(--dsw-alias-border-l3);box-shadow:var(--dsw-elevation-panel,var(--bt-glass-shadow));color:var(--dsw-alias-label-primary,var(--bt-ink));font:var(--dsw-font-xs-13,13px var(--bt-font));cursor:pointer;border:none;border-radius:999px;padding:5px 10px}
.bt-quote-plain:focus-visible,.bt-quote-plain:hover{background:var(--dsw-alias-button-floating-hover,var(--bt-hover))}
.bt-annotation{display:flex;flex-direction:column;gap:8px;width:min(360px,calc(100vw - 32px));box-sizing:border-box;padding:12px;background:var(--bt-card);border:.5px solid var(--bt-line-2);border-radius:12px;box-shadow:var(--bt-glass-shadow);color:var(--bt-ink);font:13px/18px var(--bt-font);animation:bt-annotation-in ${Sn.duration}ms ${Sn.easing},bt-annotation-veil .14s ease-out}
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
`;var Uc=`body[data-gb-conversation] {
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
`;var qc=`/* Unified page & view loading transition styles.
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
`;var Xp="godbotDraftAttachments";function Wc(e){let t=new Map,n=a=>{let o=t.get(a);if(o!==void 0){t.delete(a);try{o.release()}catch{}}};return{sync(a,o){if(!(typeof a!="string"||a===""))if(o>0){if(t.has(a)||typeof e?.retain!="function")return;try{let r=e.retain(a,{source:Xp});Promise.resolve(r?.ready).catch(()=>n(a)),t.set(a,r)}catch{}}else n(a)},prune(a){if(a?.phase!=="ready"||!Array.isArray(a.ids))return;let o=new Set(a.ids);for(let r of[...t.keys()])o.has(r)||n(r)},held:()=>[...t.keys()],dispose(){for(let a of[...t.keys()])n(a)}}}var Gc=["sessions","uiWorkspace","uiConversation","slots","theme","layout"],ra=[[zr,"shell"],[ei,"sidebar"],[is+Ns+ci,"secrets"],[Ji,"learning"],[gs+cs+ri+xs+vs+ws+bc+ui+hs+si+ys,"models"],[li,"usage"],[Mi,"schedules"],[Us,"feedback"],[qs,"about"],[_i+zi,"members"],[ji,"tasks"],[rc,"paste"],[hc,"opening"],[di,"im"],[Gr,"goal"],[vi,"bot-goal"],[Ls,"user-messages"],[rs,"widgets"],[Wr,"changes"],[Qr,"handoff"],[gi,"copy-id"],[Ii,"side"],[Ui,"browser"],[qc,"loading-transition"]],Vc=[[$r,"conversation"],[Uc,"conversation-layout"],[mi,"session-menu"],[Ri,"turn-errors"],[Xi,"queue"],[Fc,"text-annotation"]];function Hc(){let e=[...ra,...Vc].map(([t,n])=>Mt(t,n));return()=>{for(let t of e)t()}}function Kc(e,t){t.manageLocale!==!1&&e.effect(()=>Pn(e.get("locale")),"godbot: interface copy"),Mr();let n=Et.prefs,a=Br(),o=at({...xn,prefs:a}),r=ln(Et.unread),s=ln(Et.reactions),l=ln(Et.seen),c=l.read(),i=at({details:null,view:"details",renaming:!1,tab:null,side:null,newChat:null,exchange:null,menu:null,voice:null,palette:null,quote:null,paste:{},pendingOpen:null,settings:null,memory:null,toast:null,signIn:null,renameAgent:null,unread:r.read(),reactions:s.read(),visits:{},panelYield:!1,leftDrawer:!1,bootFailed:!1,goalCompose:null,goalOpen:null}),u=jr(),p=at(u.pref),m=at({viewport:typeof window>"u"?0:window.innerWidth,sidebarWidth:u.width,collapsedWidth:0,collapsed:!1}),g=at({mode:"bot",plain:!1}),b=at(!1),k=null,f=new Set;try{f=new Set(JSON.parse(localStorage.getItem(Et.agentSessions)??"[]"))}catch{f=new Set}let w=new Map,y=new Map,x=new Map,I=d=>br(o.getSnapshot(),f,d)||w.has(d),C=d=>o.getSnapshot().agentOf[d]??w.get(d),O=e.get("workspaces"),A=d=>(O?.list?.getSnapshot()?.items??[]).find(T=>T.sessionIds?.includes(d))?.workspaceId,z=null,U=d=>g.set(v=>v.plain===d?v:{...v,plain:d}),q=()=>i.set(d=>d.details||d.renaming?{...d,details:null,view:"details",renaming:!1,tab:null}:d),te=d=>o.getSnapshot().byId?.[d]?.id??o.getSnapshot().roomsById?.[d]?.id??d,K=d=>{c=l.update(v=>Vi(v,d.map(te),Date.now()),c)};e.effect(()=>{let d=()=>K(Object.keys(i.getSnapshot().visits??{}));return window.addEventListener("pagehide",d),()=>window.removeEventListener("pagehide",d)},"godbot: remember visits on page hide"),e.effect(()=>{let d=v=>{v.storageArea===localStorage&&((v.key===null||v.key===r.key)&&i.set(T=>({...T,unread:r.read(T.unread)})),(v.key===null||v.key===s.key)&&i.set(T=>({...T,reactions:s.read(T.reactions)})),(v.key===null||v.key===l.key)&&(c=l.read(c)))};return window.addEventListener("storage",d),()=>window.removeEventListener("storage",d)},"godbot: follow other windows");let se=at({}),le=at({bots:{},approvals:[]}),Re="",oe,be=at({}),ze=at({}),ke="{}",$e=at({}),Oe=at({}),Ye=at({}),fe="{}",Se=at({}),Fe,P=d=>{let v=JSON.stringify(d);if(v===Fe)return;let T=Fe===void 0;Fe=v,Se.set(L=>Object.fromEntries(Object.entries(d).map(([W,H])=>[W,L[W]?.at===H.at?L[W]:{...H,seen:T?0:Date.now()}])))},E=(d,v)=>{let T=r.update(L=>Gi(L,d,v),i.getSnapshot().unread);i.set(L=>JSON.stringify(L.unread)===JSON.stringify(T)?L:{...L,unread:T})},S=new Set,N=0,M=0,_=()=>Object.values(e.sessions.list.getSnapshot().byId??{}).find(d=>(d?.retainedBy?.mainView??0)>0)?.id,Z=new Map,ce=[["partsRunning",{}],["agentRoutes",{}],["botGoalWaits",{}],["nativeTerminals",null],["newSessions",{}],["emptyParts",{}],["partTitles",{}],["partActivity",{}],["forkModes",{}],["sessionForks",{}],["secretStore",{}],["secrets",[]],["connectors",[]],["capabilityStatuses",{}],["phone",null],["learning",{}],["learningSettled",{}],["btwCards",{}],["sideChats",{}],["imStatus",{}],["imVia",{}]],we=d=>{for(let[v,T]of ce)Z.set(v,JSON.stringify(d?.[v]??T))},G=async()=>{let d=++N,v=o.getSnapshot(),T=await Ee("state",{since:v.revision,models:v.modelsKey??"",live:oe,locale:Bn(),sessionOrder:!0,chatSessionId:_(),agentRouting:!0});if(d<M)return;M=d;let L=oe;if(T.liveKey!==void 0&&(oe=T.liveKey),T.activity!==void 0){let Q=JSON.stringify(T.activity);Q!==fe&&(fe=Q,se.set(T.activity))}if(T.work!==void 0){let Q=JSON.stringify(T.work);Q!==Re&&(Re=Q,le.set(T.work))}if(T.computerLive!==void 0){let Q=JSON.stringify(T.computerLive);Q!==ke&&(ke=Q,ze.set(T.computerLive))}T.memoryNews!==void 0&&P(T.memoryNews);let W=o.getSnapshot(),H={};for(let[Q,Ce]of ce){if(T[Q]===void 0)continue;let Te=JSON.stringify(T[Q]),ye=Z.get(Q)??JSON.stringify(W[Q]??Ce);Te!==ye&&(Z.set(Q,Te),H[Q]=T[Q])}if(T.readOnly!==void 0&&(T.readOnly??null)!==(W.readOnly??null)&&(H.readOnly=T.readOnly,i.set(Q=>Q.sectionView?{...Q,sectionView:void 0}:Q)),Object.keys(H).length>0&&W.ready&&o.set({...W,...H}),T.unchanged||T.revision===W.revision&&T.modelsKey===W.modelsKey)return T.liveKey!==void 0&&T.liveKey!==L;Object.keys(c).length===0&&K([...T.bots,...T.rooms].map(Q=>Q.id));let ee=pr(T);we(ee),o.set(ee);try{let Q=(T.agents??[]).flatMap(Ce=>Ce.sessions??[]);localStorage.setItem(Et.agentSessions,JSON.stringify(Q)),f=new Set(Q)}catch{}let ue=e.sessions.list.getSnapshot().byId??{};for(let Q of w.keys())(o.getSnapshot().agentOf[Q]!==void 0||ue[Q]===void 0)&&w.delete(Q);for(let[Q,Ce]of y)(ue[Ce]!==void 0||o.getSnapshot().agentOf[Ce]!==Q)&&y.delete(Q);for(let Q of[...T.bots.map(Bt),...T.rooms.map(Ce=>Ce.sessionId??Ce.id)])S.has(Q)||(S.add(Q),Promise.resolve(e.sessions.refreshProjections?.(Q)).catch(Ft("refresh projections")));return!0},J=()=>{};e.effect(()=>{let d=e.get("connection"),v=typeof d?.feed?.subscribe=="function"?d.feed:null,T=typeof d?.state?.getSnapshot=="function"?d.state:null,L=()=>T?.getSnapshot?.()==="disconnected",W=()=>v!==null&&T?.getSnapshot?.()==="connected",H=!1,ee=!1,ue=!1,Q,Ce=0,Te=0,ye=()=>{clearTimeout(Q),Q=void 0,!H&&(Q=setTimeout(He,document.hidden?3e4:1e4))},He=async()=>{if(clearTimeout(Q),Q=void 0,ee||H)return;ee=!0,ue=!1;let st=!1;try{Te=await G()?0:Te+1,Ce=0,i.set(dt=>dt.bootFailed?{...dt,bootFailed:!1}:dt)}catch(dt){st=!0,H||(console.warn("[Godbot] state",dt),dt?.code==="HTTP_404"&&(Ce+=1,Ce>=10&&!o.getSnapshot().ready&&i.set(Rt=>Rt.bootFailed?Rt:{...Rt,bootFailed:!0})))}finally{ee=!1}if(!H){if(ue){Q=setTimeout(He,0);return}if(v){(L()||st&&!o.getSnapshot().ready)&&ye();return}Q=setTimeout(He,Oc(document.hidden?1e4:1500,Te))}},ft=(st=!1)=>{!st&&document.hidden||(Te=0,ee?ue=!0:He())},Nt=()=>{document.hidden||W()||ft(!1)},ht=W(),Ct=v?.subscribe(["revision","live","hello"],(st,dt)=>{dt==="hello"&&!ht&&(ht=!0,o.getSnapshot().ready||ee)||ft(!0)}),bt=T?.subscribe?.(()=>{H||(L()?!ee&&Q===void 0&&ye():(clearTimeout(Q),Q=void 0))});return J=()=>ft(!0),document.addEventListener("visibilitychange",Nt),He(),()=>{H=!0,J=()=>{},clearTimeout(Q),Ct?.(),bt?.(),document.removeEventListener("visibilitychange",Nt)}},"godbot: roster poll");let ne=at({available:!1,phase:"idle"}),_e=d=>{let v=ne.getSnapshot(),T=v.restart?.boot;if(T&&d.restart?.boot&&T!==d.restart.boot&&(v.canRestartDsh||v.restart.phase)){window.location.reload();return}ne.set(L=>({...d,phase:d.phase==="installed"&&Do(d.current,d.installed)?"updated":d.phase,app:L.app,ownApp:L.ownApp,restartError:L.restartError,restartSubmitting:L.restartSubmitting}))},De=()=>{};e.effect(()=>{let d=e.get("connection"),v=typeof d?.feed?.subscribe=="function"?d.feed:null,T=typeof d?.state?.getSnapshot=="function"?d.state:null,L=()=>T?.getSnapshot?.()==="disconnected",W=()=>v!==null&&T?.getSnapshot?.()==="connected",H=new AbortController,ee=!1,ue=!1,Q,Ce=0,Te=async()=>{if(clearTimeout(Q),Q=void 0,!H.signal.aborted){if(ee){ue=!0;return}ee=!0,ue=!1;try{let Ct=AbortSignal.any([H.signal,AbortSignal.timeout(3e4)]),bt=await Ee("update-check",{fresh:!1},Ct,{quiet:!0}).catch(()=>null);bt&&(ye=Date.now()),!H.signal.aborted&&!ue&&(bt?(_e(bt),Ce=bt.restart?.phase==="restarting"?Ce||Date.now()+6e4:0):ne.getSnapshot().restart?.phase==="restarting"&&(Ce||=Date.now()+6e4,Date.now()>Ce&&!ne.getSnapshot().restartError&&ne.set(st=>({...st,restartError:h(st.source==="archive"?"Godbot did not reconnect. Restart its service, then reload this page.":"DSH did not reconnect. Restart it from the terminal, then reload this page.")}))))}finally{if(ee=!1,!H.signal.aborted)if(ue)Q=setTimeout(Te,0);else{let{phase:Ct,checking:bt,dsh:st,restart:dt,canRestartDsh:Rt}=ne.getSnapshot(),gn=bt||st?.checking||Ct==="installing"||Ct==="downloading"||st?.phase==="installing";if(v)dt?.phase?Q=setTimeout(Te,1e3):gn?Q=setTimeout(Te,5e3):L()&&(Q=setTimeout(Te,document.hidden?6e4:3e4));else{let Au=dt?.phase?1e3:document.hidden?6e4:Rt||gn?2e3:15e3;Q=setTimeout(Te,Au)}}}}},ye=0,He=()=>{document.hidden||!W()&&Date.now()-ye>6e4&&Te()},ft=W(),Nt=v?.subscribe(["update","hello","live"],(Ct,bt)=>{if(bt==="hello"&&!ft){ft=!0;return}if(bt==="live"){let{canRestartDsh:st,restart:dt}=ne.getSnapshot();if(!st||dt?.phase)return}Te()}),ht=T?.subscribe?.(()=>{if(!H.signal.aborted)if(L())!ee&&Q===void 0&&(Q=setTimeout(Te,document.hidden?6e4:3e4));else{let{phase:Ct,checking:bt,dsh:st,restart:dt}=ne.getSnapshot(),Rt=bt||st?.checking||Ct==="installing"||Ct==="downloading"||st?.phase==="installing";!dt?.phase&&!Rt&&(clearTimeout(Q),Q=void 0)}});return De=Te,document.addEventListener("visibilitychange",He),window.addEventListener("online",He),Te(),()=>{H.abort(),clearTimeout(Q),De=()=>{},Nt?.(),ht?.(),document.removeEventListener("visibilitychange",He),window.removeEventListener("online",He)}},"godbot: update check");let j=window.dshDesktop?.protocolVersion===1?window.dshDesktop.updates??null:null;j?.status&&j.subscribe&&e.effect(()=>{let d=!1,v=L=>{!d&&L&&ne.set(W=>({...W,app:L}))};j.status().then(v,()=>{});let T=j.subscribe(v);return()=>{d=!0,T?.()}},"godbot: app update status");let ae=globalThis.godbotApp?.updates??null;ae?.state&&ae.subscribe&&e.effect(()=>{let d=!1,v=L=>{!d&&L&&ne.set(W=>({...W,ownApp:L}))};ae.state().then(v,()=>{});let T=ae.subscribe(v);return()=>{d=!0,T?.()}},"godbot: own app update state");let Ae=(window.dshDesktop?.protocolVersion===1?window.dshDesktop.browser:Kt()?.browser)??null,We=Ae?Sc({bridge:Ae,createSource:at}):null;We&&e.effect(()=>{let d=null,v=()=>{let L=o.getSnapshot();if(!L.ready)return;let W=L.browser===!0;W&&!d&&(d=Nc({browsers:We,post:Ee})),!W&&d&&(d(),d=null),We.retain(L.bots.map(H=>H.id)),i.set(H=>H.details&&H.view==="browser"&&(!W||!L.byId[H.details])?{...H,view:"details"}:H)};v();let T=o.subscribe(v);return()=>{T(),d?.(),We.dispose()}},"godbot: Bot browsers");let Zt=Wc(e.sessions);e.effect(()=>{let d=e.sessions.list.subscribe(()=>Zt.prune(e.sessions.list.getSnapshot()));return()=>{d(),Zt.dispose()}},"godbot: draft attachments"),e.effect(()=>()=>{dr.clear()},"godbot: character markup"),e.effect(()=>Dc(),"godbot: motion rest");let bo=()=>{let d=Jt("","mentions"),v="",T=()=>{let H=o.getSnapshot().bots.map(ee=>{let ue=`.bt-bubble a[href="${Er}${ee.id}"]`,Q=/\s/.test(ee.name)?"":`:is([class*="_userRow"],.bt-uhost) [data-ref-chip="file"][title="@${ee.name.replace(/["\\]/g,"\\$&")}" i]`,Ce=yn(ee),Te=Q?`${ue}::before,${Q}::before`:`${ue}::before`,ye=Ce.image?`${Te}{background:center/cover url("${Ce.image}");-webkit-mask:none;mask:none;border-radius:50%}`:`${Te}{background:${lr(Ce.color)};-webkit-mask-image:${No(Ce.shape)};mask-image:${No(Ce.shape)}}`,He=Q?`${Q}{color:inherit;font-weight:600}${Q}>svg{display:none}${Q}::before{content:"";display:inline-block;flex:none;width:16px;height:16px;margin-right:3px;vertical-align:-3px;-webkit-mask:${Co} center/contain no-repeat;mask:${Co} center/contain no-repeat}`:"";return`${ue}{color:${ir(Ce.color)}}${He}${ye}`}).join(`
`);H!==v&&(d.textContent=v=H)};T();let L=o.subscribe(T),W=kn.subscribe(T);return()=>{L(),W(),d.remove()}},go=()=>{let d=Jt("","theme"),v="",T=null,L=null,W=wl(document,()=>L===null?{}:vl(document,L)),H=e.on("theme/change",()=>W.apply()),ee=typeof MutationObserver=="function"?new MutationObserver(()=>W.apply()):null;ee!==null&&(ee.observe(document.body,{attributes:!0,attributeFilter:["style","data-ds-dark-theme"]}),ee.observe(document.documentElement,{attributes:!0,attributeFilter:["style","class"]}),ee.observe(document.head,{childList:!0,subtree:!0,characterData:!0}));let ue=()=>{let Te=o.getSnapshot(),ye=Te.ready?Te.prefs??{}:a,He=$n(),ft=He[ye.theme]?ye.theme:"deepseek",Nt=So(ye.accent)?ye.accent:void 0,ht=ye.motion==="quiet"||ye.motion==="lively"?ye.motion:"normal",Ct=Sr(ye),bt=Ao(ye),st=Nr(ye),dt=Cr(ye);document.body.dataset.btMotion=ht,document.body.dataset.btLayout=Ct,document.body.dataset.btEffects=bt,document.body.style.setProperty("--bt-msg-w",String(st/100)),document.body.style.setProperty("--bt-flat-w",String(dt/100));let Rt=`${ft}|${Nt??""}|${ht}|${Ct}|${bt}|${st}|${dt}|${kn.getSnapshot()}`;if(Rt===v)return;v=Rt,d.textContent=Io(He[ft],Nt),L=He[ft],W.apply();let gn=T;if(T=e.theme.overrideTokens("dsh-godbot",yr(He[ft])),typeof gn=="function"&&gn(),Te.ready)try{localStorage.setItem(n,JSON.stringify({theme:ye.theme,accent:ye.accent,motion:ye.motion,layout:ye.layout,effects:ye.effects,width:ye.width,flatWidth:ye.flatWidth,thinking:ye.thinking,defaultBotModel:ye.defaultBotModel,enterToSend:ye.enterToSend}))}catch{}};ue();let Q=o.subscribe(ue),Ce=kn.subscribe(ue);return()=>{Q(),Ce(),H(),ee?.disconnect(),W.clear();try{typeof T=="function"&&T()}finally{delete document.body.dataset.btMotion,delete document.body.dataset.btLayout,delete document.body.dataset.btEffects,document.body.style.removeProperty("--bt-msg-w"),document.body.style.removeProperty("--bt-flat-w"),d.remove()}}};e.effect(()=>{let d={registerShape:xr,registerTheme:kr,themes:()=>Object.keys($n()),shapes:()=>Object.keys(cr)},v=Array.isArray(window.godbotQueue)?window.godbotQueue:[];window.godbot=d,window.godbotQueue={push:T=>{try{T(d)}catch(L){console.warn("[Godbot] registration",L),rr("registration",L)}}};for(let T of v)window.godbotQueue.push(T);return()=>{window.godbot===d&&delete window.godbot,delete window.godbotQueue}},"godbot: registry"),e.inject(["shortcuts"],d=>{d.effect(()=>Vs(d.shortcuts),"godbot: settings shortcut")});let en;e.inject(["sidebarRight"],d=>{en=v=>d.sidebarRight.openResource(`dsh-resource://changes-review/session/${encodeURIComponent(v.sessionId)}/${v.seq}/${v.turn}`),d.effect(()=>()=>{en=void 0},"godbot: change review opener")});let St,tn=0;e.effect(()=>()=>{tn+=1,clearInterval(St)},"godbot: change review timer");let Ln=(d,v=60)=>{Y.openSession(d.sessionId);let T=v,L=setInterval(()=>{if(_()===d.sessionId)try{en(d),clearInterval(L);return}catch{}(T-=1)<=0&&(clearInterval(L),Y.notice(h("This window cannot open the change review")))},100);St=L},mt=d=>d.then(async v=>(await G().catch(()=>{}),v)),$=d=>{let v=o.getSnapshot(),T=v.byId[d];if(T!==void 0)return Bt(T);let L=v.roomsById[d];return L===void 0?d:L.sessionId??L.id},he=d=>{let v=[...o.getSnapshot().agentsById[d]?.sessions??[]];for(let[T,L]of w)L===d&&!v.includes(T)&&v.push(T);return v},Xe=(d,v)=>he(d).sort((T,L)=>(v.byId[L]?.updatedAt??0)-(v.byId[T]?.updatedAt??0))[0],ot=d=>{let v=o.getSnapshot();return v.byId[d]!==void 0?v.byId[d]:v.roomsById[d]!==void 0?v.roomsById[d]:Object.values(v.byId).find(T=>Bt(T)===d)??Object.values(v.roomsById).find(T=>(T.sessionId??T.id)===d)},et=gc(i,{onSlow:()=>{Promise.resolve(e.sessions.refresh?.()).catch(Ft("refresh sessions"))}});e.effect(()=>()=>et.end(),"Godbot opening timer");let At=d=>{let v=ot(d);et.begin({target:d,id:v?.id??d,name:v?.name??""})},pt=()=>{et.end()},xt=Lc({list:e.sessions.list,refresh:()=>Promise.resolve(e.sessions.refresh?.()).catch(Ft("refresh sessions")),open:d=>{t.active()&&(z=d,e.uiWorkspace.openSession(d))},current:_,begin:At,done:pt}),Pt=t.sessionSelection({current:_,waitMs:aa,onEmpty:d=>{if(!t.active())return;let v=o.getSnapshot(),T=d===void 0?void 0:ot(d),L=T===void 0?void 0:v.byId[T.id];if(L!==void 0){Y.landOn(L.id,{botId:L.id,sessionId:d}).catch(Ft("recover empty Bot view"));return}let W=T?.id??v.mainBotId;W&&Y.landOn(W).catch(Ft("recover empty Bot view"))}});e.effect(()=>()=>Pt.dispose(),"Godbot session selection");let Sa=700,fu=3e3,hu=15*6e4,bn=new Map,vu=(d,v)=>{bn.get(d)?.stop();let T=Date.now(),L=`new-session:${d}`;et.begin({target:L,id:d,name:o.getSnapshot().byId[d]?.name??"",note:"new-session"});let W=!1,H,ee=()=>{},ue=()=>{W||(W=!0,ee(),clearTimeout(H),bn.get(d)?.stop===ue&&bn.delete(d),i.getSnapshot().pendingOpen?.target===L&&et.end())},Q=()=>{if(W)return;let Te=o.getSnapshot(),ye=Te.byId[d],He=_(),ft=He!==void 0&&(Te.byId[He]!==void 0?Te.byId[He].id!==d:Te.roomsById[He]!==void 0||Te.agentOf[He]!==void 0);if(ye===void 0||ft)return ue();let Nt=Bt(ye);if(Nt!==v){ue(),He!==Nt&&Y.openSession(d);return}let ht=Date.now()-T;(Te.newSessions?.[d]!=="opening"&&ht>fu||ht>hu)&&(ue(),_()===void 0&&Y.landOn(d).catch(Ft("recover Bot view")))},Ce=()=>{W||G().catch(()=>{}).finally(()=>{Q(),W||(H=setTimeout(Ce,Sa))})};return bn.set(d,{stop:ue}),ee=o.subscribe(Q),H=setTimeout(Ce,Sa),{stop:ue}},Na=d=>{let v=i.getSnapshot();if(v.details===null)return!1;let T=m.getSnapshot();return Nn({viewport:T.viewport,sidebarWidth:T.sidebarWidth,pref:p.getSnapshot(),drawer:v.leftDrawer,panel:{view:d??v.view,yielded:v.panelYield===!0}}).panel==="folded"},mo=d=>d.panelYield===!0||Na("browser"),Ca=()=>{let d=o.getSnapshot();if(!t.active()||!d.ready||!d.mainBotId)return;let v=_(),T=t.home(d,v);T&&T!==v&&Y.openSession(T),t.openInitialSettings(Y)},Ta=()=>{if(o.getSnapshot().ready)Ca();else{let d=o.subscribe(()=>{o.getSnapshot().ready&&(d(),Ca())})}},Y={godbot:t,refreshRoster:()=>J(),async readModelList(d,v){if(d){let H=await Ee("local-agent-models",{route:d,fresh:!0},void 0,{quiet:!0});if(!v())return;let ee=o.getSnapshot().models.find(ue=>ue.provider===d)?.providerName??d;return J(),{models:H.map(ue=>({...ue,ref:`${d}/${ue.id}`,provider:d,providerName:ee,input:ue.input??ue.inputModalities}))}}let T=await Ee("models",{includeModels:!0},void 0,{quiet:!0});if(!v())return;if(Array.isArray(T?.models))return J(),T;await G();let{models:L,defaultModel:W}=o.getSnapshot();return{models:L,defaultModel:W}},holdDraftAttachments:(d,v)=>Zt.sync(d,v),...wr({call:Ee,after:mt,partFor:$,roster:o,ui:i,live:be,cards:$e,heldCards:Oe,turnClock:Ye,panelFolded:Na,locationRoute:t.locationRoute}),openPart:(d,v)=>{let T=o.getSnapshot().byId[d],L=(T===void 0?void 0:qr(T,v)?.head)??v;return Pt.open(L,xt,()=>mt(Ee("bot-open-part",{botId:d,sessionId:L})))},forkPart:async(d,v,T)=>{let L=await mt(Ee("bot-fork-part",{botId:d,sessionId:v,mode:T}));return L?.sessionId&&L.sourceSessionId===v&&$(d)===L.sessionId&&Y.openSession(d),L},newPart:async d=>{let v=vu(d,$(d));try{let T=await mt(Ee("bot-new-part",{botId:d}));return T!==!0&&v.stop(),T}catch(T){throw v.stop(),T}},openChanges:async d=>{if(d===null||typeof d!="object"||typeof d.sessionId!="string"||!Number.isInteger(d.seq)||!Number.isInteger(d.turn))return;let v=++tn;clearInterval(St);let T=!1;try{T=await Ee("changes-check",{sessionId:d.sessionId,seq:d.seq})===!0}catch{T=!1}if(v!==tn)return;if(!T){Y.notice(h("These changes are no longer available"));return}let L=e.get("workspaceReview");if(L!==void 0){L.set(d);return}if(en===void 0){Y.notice(h("This window cannot open the change review"));return}Ln(d)},learningAnswer:(d,v)=>mt(Ee("learning-answer",{id:d,approve:v})),isAgentSession:d=>I(d),openSession:d=>{if(i.getSnapshot().workBoard&&Y.closeWorkBoard({fromHistory:!!t.locationRoute}),t.locationRoute&&Y.closeSettings({fromHistory:!0}),I(d))return Y.openAgentSession(d);i.set(v=>v.newChat||v.exchange||v.menu||v.palette||v.groupSearch?{...v,newChat:null,exchange:null,menu:null,palette:null,groupSearch:null}:v),U(!1),Pt.open($(d),xt)},openWorkSession:d=>{if(Y.closeWorkBoard({fromHistory:!!t.locationRoute}),d.roomId&&d.botId&&d.sessionId&&Number.isSafeInteger(d.turnId)){Y.openSession(d.roomId),Y.showMemberWork(d.roomId,d.botId,{sessionId:d.sessionId,turn:d.turnId});return}if(d.botId&&d.sessionId)return Y.openPart(d.botId,d.sessionId);let v=d.sessionId??$(d.roomId);U(!1),Pt.open(v,xt)},openAgentSession:d=>{i.set(v=>({...v,newChat:null,exchange:null,menu:null,palette:null,groupSearch:null,details:null,view:"details",renaming:!1,tab:null})),U(!0),Pt.open(d,xt)},addAgent:async()=>{let d=await mt(Ee("add-agent"));return d?.sessions?.[0]!==void 0&&Y.openAgentSession(d.sessions[0]),d},openAgent:d=>{if(o.getSnapshot().agentsById[d]===void 0)return;let T=e.sessions.list.getSnapshot(),L=Xe(d,T);if(L===void 0)return Y.newAgentSession(d);Y.openAgentSession(L)},newAgentSession:async d=>{if(o.getSnapshot().agentsById[d]!==void 0)return jc(x,d,async()=>{let T=e.sessions.list.getSnapshot(),L=Xe(d,T),W=y.get(d);W!==void 0&&T.byId[W]!==void 0&&y.delete(d);let H=_c(T,L,W);if(H!==void 0)return Y.openAgentSession(H),H;let{sessionId:ee}=await mt(Ee("agent-session",{agentId:d,workspaceId:A(L)}));return e.sessions.list.getSnapshot().byId[ee]===void 0&&y.set(d,ee),Y.openAgentSession(ee),ee})},archiveAgentSession:async(d,v)=>{await mt(Ee("agent-archive",{agentId:d,sessionId:v}));let T=e.sessions.list.getSnapshot();if(Object.values(T.byId??{}).find(H=>(H?.retainedBy?.mainView??0)>0)?.id!==v)return;(o.getSnapshot().agentsById[d]?.sessions??[]).length>0?Y.openAgent(d):o.getSnapshot().mainBotId&&Y.openSession(o.getSnapshot().mainBotId)},renameAgentSession:(d,v,T)=>mt(Ee("agent-rename",{agentId:d,sessionId:v,title:T})),beginAgentRename:d=>i.set(v=>({...v,renameAgent:d})),endAgentRename:()=>i.set(d=>d.renameAgent?{...d,renameAgent:null}:d),removeAgent:async d=>{let v=he(d),T=await mt(Ee("remove-agent",{agentId:d})),L=e.sessions.list.getSnapshot(),W=Object.values(L.byId??{}).find(H=>(H?.retainedBy?.mainView??0)>0)?.id;return W!==void 0&&v.includes(W)&&o.getSnapshot().mainBotId&&Y.openSession(o.getSnapshot().mainBotId),T},landOn:async(d,v,T)=>{if(bn.size>0)return;let L=()=>T===void 0||T===Ks(e.sessions.list.getSnapshot());if(L())return Pt.recover(()=>{if(!t.active()||!L())return;let W=v?o.getSnapshot().byId[v.botId]:void 0;U(!1),xt(W&&Bt(W)!==v.sessionId?Bt(W):$(d))},v?()=>G().catch(()=>{}):void 0)},selectPanel:d=>{e.layout.selectPanel(d)},toggleSidebar:()=>{e.layout.toggleSidebar()},setSidebarPref:d=>{let v=d==="rail"||d==="hidden"?d:"open";u={...u,pref:v,...v==="hidden"?{}:{shown:v}},Ro(u),p.set(v)},toggleLeftHidden:()=>{i.set(d=>d.leftDrawer||d.panelYield?{...d,leftDrawer:!1,panelYield:!1}:d),Y.setSidebarPref(_r(p.getSnapshot(),u.shown))},setSidebarWidth:d=>{u={...u,width:d},Ro(u),m.set(v=>v.sidebarWidth===d?v:{...v,sidebarWidth:d})},setLeftDrawer:d=>i.set(v=>v.leftDrawer===d?v:{...v,leftDrawer:d}),setPanelYield:d=>i.set(v=>v.panelYield===d?v:{...v,panelYield:d}),surfaceMode:()=>g.getSnapshot().mode,setSurface:d=>{if(d==="agent")return t.back();d==="bot"&&Ta()},markUnread:d=>E(d,!0),beginVisit:d=>{let v=o.getSnapshot().byId[d]??o.getSnapshot().roomsById[d],T=c[te(d)]??(v?.createdBy&&Number.isFinite(v.createdAt)?v.createdAt:null);i.set(L=>({...L,visits:{...L.visits,[d]:{seen:T,entered:Date.now()}}}))},endVisit:d=>{K([d]),i.set(v=>{if(!(d in(v.visits??{})))return v;let T={...v.visits};return delete T[d],{...v,visits:T}})},toggleReaction:(d,v,T)=>{let L=s.update(W=>Wi(W,d,v,T),i.getSnapshot().reactions);i.set(W=>({...W,reactions:L}))},clearUnread:d=>E(d,!1)};We&&Object.assign(Y,{openBrowser:d=>{let v=o.getSnapshot().byId[d];v&&(We.ensureTabs(v.id),We.tabs.getSnapshot()[v.id]?.active==null&&We.openTab(v.id),i.set(T=>({...T,details:d,view:"browser",renaming:!1,tab:null,panelYield:mo(T)})))},browserNewTab:d=>{let v=o.getSnapshot().byId[d];if(!v)return null;We.ensureTabs(v.id);let T=We.openTab(v.id);return i.set(L=>({...L,details:d,view:"browser",renaming:!1,tab:null,panelYield:mo(L)})),T},browserPick:(d,v)=>{let T=o.getSnapshot().byId[d];T&&(We.activate(T.id,v),i.set(L=>({...L,details:d,view:"browser",panelYield:mo(L)})))},browserEnsure:d=>We.ensureTabs(d),browserCloseTab:(d,v)=>We.closeTab(d,v),browserActivate:(d,v)=>We.activate(d,v),browserShow:(d,v)=>We.show(d,v),browserNavigate:(d,v)=>We.navigate(d,v),browserCommand:(d,v)=>We.command(d,v),browserFocus:d=>We.focus(d),browserTakeover:Ae.views?async d=>{let v=await Ee("browser-takeover",{botId:d});return await Ae.views.hold(d,!0),v}:void 0,browserStop:Ae.views?async d=>{let v=await Ee("browser-stop",{botId:d});return await Ae.views.hold(d,!0),v}:void 0,browserGiveBack:Ae.views?async(d,v={})=>{let T=await Ee("browser-give-back",{botId:d,...v});return await Ae.views.hold(d,!1),T}:void 0,browserImport:typeof Ae.importSources=="function"?{sources:()=>Ae.importSources(),pick:()=>Ae.importPick(),live:(d,v)=>Ae.importLive(d,v),apply:(d,v)=>Ae.importApply(`bot:${d}`,v),cancel:d=>Ae.importCancel(d)}:null}),Y.signInEntry=()=>e.slots.entries?.("settings.models.sign-in")?.[0]??null,Y.canSignIn=()=>!!Y.signInEntry(),Y.signIn=()=>i.set(d=>({...d,signIn:(d.signIn??0)+1})),Y.closeSignIn=()=>i.set(d=>({...d,signIn:null})),Y.accountT=()=>e.get("locale").bind("settings.account"),Y.hasPlugins=()=>e.get("pluginNavigation")!==void 0,Y.openPlugins=()=>e.get("pluginNavigation")?.openList(),Y.speech=()=>e.get("remote.speech")??void 0,Y.openHarnessOnboarding=d=>k?.openOnboarding(d),Y.voiceSetup=d=>{let v=e.get("pluginNavigation");if(v!==void 0)return{navigate:()=>v.openBundle(ql)};let T=e.get("remote.speech");return T===void 0||d===void 0?null:{prepare:()=>Gl(T,d)}},Y.closingReply=(d,v)=>{try{let T=e.sessions.binding(d);return T===void 0?null:Jl(e.uiConversation.binding(T).target("chat").getSnapshot(),v)}catch{return null}},Y.seatAccount=d=>i.set(v=>v.accountSeated===d?v:{...v,accountSeated:d}),Y.installUpdate=async()=>{let d=await Ee("update-install");ne.set(v=>({...v,...d})),De()},Y.installDshUpdate=async()=>{let d=await Ee("dsh-update-install");ne.set(v=>({...v,dsh:d})),De()};let Ea=async(d,v)=>{if(!ne.getSnapshot().restartSubmitting){ne.set(T=>({...T,restartSubmitting:!0,restartError:void 0}));try{let T=await Ee(d,v);ne.set(L=>({...L,restart:T}))}catch(T){ne.set(L=>({...L,restartError:T.message}))}finally{ne.set(T=>({...T,restartSubmitting:!1})),De()}}};Y.restartDsh=(d="when-idle",v=!1)=>Ea("update-restart",v?{mode:d,interrupt:v}:{mode:d}),Y.cancelDshRestart=()=>Ea("update-restart-cancel"),Y.openAppUpdates=async d=>{let v=await j?.status?.();v&&ne.set(T=>({...T,app:v})),Do(v?.version,d)&&await j.open()},Y.exportMigrationReadings=()=>Ee("migration-readings"),Y.migrationPreviewStatus=d=>Ee("migration-preview-status",void 0,d,{quiet:!0}),Y.startMigrationPreview=()=>Ee("migration-preview-start"),Y.stopMigrationPreview=()=>Ee("migration-preview-stop"),Y.setUpdateMode=async d=>{let v=await Ee("update-settings",{mode:d});ne.set(T=>({...T,...v})),De()},Y.checkUpdate=async()=>{let d=await Ee("update-check",{fresh:!0});_e(d),De()},Y.checkOwnApp=async()=>{await ae?.check?.()},Y.installOwnApp=async()=>{await ae?.install?.()},Y.openOwnApp=async()=>{await ae?.open?.()};let wu=We?.pages??at({}),yu=We?.tabs??at({}),xu=We?.holds??at({}),_t=Kt();typeof _t?.computer=="function"&&e.effect(()=>{let d=T=>o.getSnapshot().byId[T]?.name??"a Bot",v=()=>{let T=ze.getSnapshot(),L=ee=>d(ee),W=ee=>yn(o.getSnapshot().byId[ee]),H=(T.leases??[]).map(ee=>({botId:ee.botId,name:L(ee.botId),app:ee.kind==="foreground"?h("In the foreground"):ee.appName,label:ee.kind==="foreground"?h("{name} \xB7 foreground",{name:L(ee.botId)}):`${L(ee.botId)} \xB7 ${ee.appName}`,color:W(ee.botId).color,avatar:W(ee.botId).image}));for(let[ee,ue]of Object.entries(T.bots??{}))ue.waitingFor==="user-idle"&&H.push({botId:ee,waiting:!0,name:L(ee),app:h("waits for the computer"),label:h("{name} waits for the computer",{name:L(ee)}),color:W(ee).color,avatar:W(ee).image});_t.computer({rows:H,labels:{stop:h("Stop"),stopAll:h("Stop all"),letGo:h("Let it continue")}})};return v(),ze.subscribe(v)},"godbot: computer indicator"),typeof _t?.computerCursor=="function"&&e.effect(()=>{let d=!1,v=L=>new Promise(W=>setTimeout(W,L));return(async()=>{let L=0;for(;!d;){if(o.getSnapshot().computer?.enabled!==!0){await v(2e3);continue}try{let W=await Ee("computer-cursor-wait",{after:L});for(let H of W?.events??[])Number.isFinite(H.seq)&&H.seq>L&&(L=H.seq),!(Number.isFinite(H.t)&&Number.isFinite(W?.now)&&W.now-H.t>3e3)&&_t.computerCursor({...H,color:yn(o.getSnapshot().byId[H.botId]).color,avatar:yn(o.getSnapshot().byId[H.botId]).image})}catch{await v(2e3)}}})(),()=>{d=!0}},"godbot: computer cursor"),typeof _t?.idleSeconds=="function"&&e.effect(()=>{let v=setInterval(()=>{let T=o.getSnapshot();T.computer?.enabled===!0&&Pc(ze.getSnapshot(),T.computer)&&Promise.resolve(_t.idleSeconds()).then(L=>{Number.isFinite(L)&&Ee("computer-user-active",{idleSeconds:L}).catch(()=>{})}).catch(()=>{})},2e3);return()=>{clearInterval(v)}},"godbot: computer user active"),typeof _t?.onComputerAction=="function"&&_t.onComputerAction(({kind:d,botId:v})=>{d==="stop"?Y.computerStop(v):d==="stopall"?Y.computerStop(null,!0):d==="letgo"&&Y.computerAllowForeground(v)});let Ne=()=>({actions:Y,hooks:{roster:o,ui:i,activity:se,work:le,memoryNews:Se,registry:kn,turnClock:Ye,live:be,computer:ze,cards:$e,heldCards:Oe,browserPages:wu,browserTabs:yu,browserHolds:xu,surface:g,update:ne,frame:m,sidebarPref:p,settingsShellHeld:b}}),ku=typeof e.uiConversation.userText?.register=="function";e.effect(()=>Yi(e,{roster:o,actions:Y}),"godbot: bot command actions"),e.effect(()=>{let d=Mt(Ul,"settings-shell");return k=Fl(e,{face:Ne,actions:Y,ui:i,held:b}),()=>{k?.dispose(),k=null,d()}},"godbot: settings shell");let Su=d=>({...Ne(),updateQueue:async(v,T)=>await e.sessions.binding(d)?.session?.updateQueue(v,T)??{ok:!1},loadImage:v=>e.uiConversation.imageUrl(d,v)});e.effect(()=>Rc({work:le,roster:o,shownSession:()=>Object.values(e.sessions.list.getSnapshot().byId??{}).find(d=>(d?.retainedBy?.mainView??0)>0)?.id,openSession:d=>Y.openSession(d)}),"godbot: approval notifications");let fo=d=>{let v=e.sessions.binding(d);if(v===void 0)throw new Error(`godbot: unknown session "${d}"`);let T=e.uiConversation.binding(v).target("chat");return{...Ne(),fileMentions:tc(e,d),keyedHooks:{turnSteps:L=>{let W=T.getSnapshot();if(W===void 0)throw new Error("godbot: Chat target is unavailable");return W.nodes.turnDataSource(Number(L),"assistant-step")},turnUsers:L=>T.getSnapshot().nodes.turnDataSource(Number(L),"user"),turnSteering:L=>T.getSnapshot().nodes.turnDataSource(Number(L),"steering"),turnTriggers:L=>T.getSnapshot().nodes.turnDataSource(Number(L),"turn-trigger"),turnTools:L=>T.getSnapshot().nodes.turnDataSource(Number(L),"tool-call"),turnContext:L=>{let W=T.getSnapshot();if(W===void 0)throw new Error("godbot: Chat target is unavailable");return W.nodes.turnDataSource(Number(L),"context")}}}};Y.turnFacts=d=>{try{let v=e.sessions.binding(d);if(v===void 0)return{turns:void 0,openTurn:void 0};let T=e.uiConversation.binding(v);return{turns:T.target("chat").getSnapshot()?.timeline?.turns,openTurn:T.openTurn.getSnapshot()}}catch{return{turns:void 0,openTurn:void 0}}},Y.watchTurns=(d,v)=>{try{let T=e.sessions.binding(d);if(T===void 0)return()=>{};let L=e.uiConversation.binding(T),W=L.target("chat").subscribe(v),H=L.openTurn.subscribe(v);return()=>{W(),H()}}catch{return()=>{}}},Y.steerQueued=async d=>{let v=e.sessions.binding(d)?.session;v!==void 0&&await yi(v)==="failed"&&Y.reportError(new Error(h("Couldn\u2019t steer the queued messages. Try again.")),"steer-queue")},Y.canOpenTerminal=()=>e.get("sidebarRight")!==void 0&&e.get("sidebarRightTabs")?.get("terminal")!==void 0,Y.newTerminal=()=>{Y.closePanel();try{e.get("sidebarRight")?.openTab("terminal")}catch(d){Y.reportError(d,"right-sidebar")}},Y.canOpenFiles=()=>e.get("sidebarRight")!==void 0&&e.get("sidebarRightTabs")?.get("files")!==void 0,Y.openFiles=()=>{Y.closePanel();try{e.get("sidebarRight")?.openTab("files")}catch(d){Y.reportError(d,"right-sidebar")}},e.effect(()=>{let d=e.get("sidebarRight");if(!d)return;let v=eo(document),T=Ic(Q=>setTimeout(Q,400)),L=()=>{try{d.isExpanded()&&d.toggleExpanded()}catch(Q){Y.reportError(Q,"right-sidebar")}},W=new MutationObserver(()=>{let Q=eo(document),Ce=Q&&!v;v=Q;let Te=Ce?Ec(i.getSnapshot().details!==null,T.pending):null;Te==="close-drawer"?Y.closePanel():Te==="collapse-column"&&L()});W.observe(document.documentElement,{subtree:!0,attributes:!0,attributeFilter:Cc});let H=d.mounted.subscribe(()=>T.moved()),ee=i.getSnapshot().details!==null,ue=i.subscribe(()=>{let Q=i.getSnapshot().details!==null;Q&&!ee&&Tc(eo(document))==="collapse-column"&&L(),ee=Q});return()=>{W.disconnect(),H(),ue()}},"godbot: one right panel");let Ve=-100,ge=(d,v,T)=>e.slots.inject(d,()=>e.slots.register({name:d,...v,...v.priority===void 0?{}:{priority:dn(e.slots.entries(d),v)}},T)),Nu=()=>e.slots.inject("conversation.session.header",()=>Xl(e.slots,Ne,hi,Ve)),On=null,Cu=()=>{let d=e.inject(["inputTriggers"],v=>{v.effect(()=>{let T=v.inputTriggers,L=ee=>{let ue=e.sessions.binding(ee);return ue===void 0?void 0:T.sessionOf(ue.ctx)},W=ee=>L(ee)?.launcher.getSnapshot()===zo,H=[...Ti({roster:o,sessions:e.sessions,launched:W,iconFor:Ni(o)}).map(ee=>T.registerSource(ee)),t.installSlash(T,o,Y,L),T.registerSource(Ei({roster:o,actions:Y}))];return On={controllerOf:L},()=>{On=null;for(let ee of H)ee()}},"godbot: @ menu")});return()=>d.dispose()};Y.canReferenceChat=()=>On!==null,Y.referenceChat=(d,v)=>{let T=On?.controllerOf(d);T===void 0||v===void 0||T.toggleSource(zo,{trigger:"@",query:"",quoted:!1,position:"inline",span:v})};let Tu=()=>{let d=i.getSnapshot().details,v=()=>{let L=i.getSnapshot(),W=m.getSnapshot(),H=L.details!==null&&d===null;d=L.details;let ee=Nn({viewport:W.viewport,sidebarWidth:W.sidebarWidth,pref:p.getSnapshot(),drawer:L.leftDrawer===!0,panel:L.details===null?null:{view:L.view,yielded:!1}});L.details===null?L.panelYield&&Y.setPanelYield(!1):!L.panelYield&&H&&ee.panel==="folded"?Y.setPanelYield(!0):L.panelYield&&ee.panel==="shown"&&Y.setPanelYield(!1),L.leftDrawer===!0&&ee.left!=="drawer"&&Y.setLeftDrawer(!1)},T=[i.subscribe(v),m.subscribe(v),p.subscribe(v)];return()=>{for(let L of T)L()}},ho=0;Y.holdSettingsLook=()=>{if(ho>0)return()=>{};let d=()=>{let ee=o.getSnapshot();document.body.dataset.btEffects=Ao(ee.ready?ee.prefs??{}:a)};d();let v=o.getSnapshot(),T=v.ready?v.prefs??{}:a,L=$n(),W=L[T.theme]??L.deepseek,H=[o.subscribe(d),...ra.map(([ee,ue])=>Mt(Lo(ee),`settings-${ue}`)),Mt(Lo(Io(W,So(T.accent)?T.accent:void 0)),"settings-theme")];return()=>{delete document.body.dataset.btEffects;for(let ee of H)ee()}};let Eu=()=>[()=>(ho+=1,()=>{ho-=1}),...ra.map(([d,v])=>()=>Mt(d,v)),()=>Ws(m),()=>Tu(),()=>go(),()=>ge("sidebar.workspaces",{priority:Ve,inject:Ne},_o),()=>ge("sidebar.brand.mark",{priority:Ve},Xs),()=>ge("sidebar.brand.name",{priority:Ve},Zs),()=>ge("sidebar.footer.action",{id:"bot-account",order:-200,inject:Ne},Js),()=>ge("settings.trigger",{priority:Ve},Gs),()=>ge("settings.launcher",{priority:Ve,inject:Ne},Hs),()=>ge("shell.overlay",{id:"bot-computer",order:40,inject:Ne},es),()=>ge("shell.overlay",{id:"bot",order:50,inject:Ne},wc),()=>ge("shell.overlay",{id:"bot-signin",order:55,inject:Ne},bs),()=>ge("shell.overlay",{id:"bot-toast",order:60,inject:Ne},Fs)],Iu=()=>[...Vc.map(([d,v])=>()=>Mt(d,v)),Xa,()=>bo(),()=>Cu(),Nu,()=>ge("conversation.chat.text-interaction",{key:"quote",priority:Ve,locale:"messageQuotes",inject:Ne},$c),()=>ge("conversation.chat.node",{key:"assistant-step",priority:Ve,locale:"chat",inject:fo},Os),()=>ge("conversation.chat.node",{key:"turn-trigger",priority:Ve,locale:"chat",inject:Ne},Ps),()=>ge("conversation.chat.node",{key:"tool-call",priority:Ve,locale:"chat",inject:fo},_s),()=>ge("conversation.chat.node",{key:"turn-process",priority:Ve,locale:"chat",inject:fo},Bs),()=>ge("conversation.chat.node",{key:"turn-error",priority:Ve,locale:"chat",inject:Ne},Ai),()=>ge("conversation.chat.turnTail",{id:"bot-turn-separators",order:1e3,inject:Ne},Ds),()=>ge("conversation.chat.turnTail",{id:"bot-btw",order:800,priority:Ve,inject:Ne},Ts),()=>ge("conversation.chat.turnTail",{id:"bot-learning",order:850,priority:Ve,inject:Ne},Hi),()=>e.slots.inject("deliverables.file.actions",()=>e.slots.register({name:"deliverables.file.actions",id:"bot-file-save",locale:"chat"},ec)),()=>ge("conversation.chat.node",{key:"question-reply",priority:Ve,locale:"chat"},as),()=>ge("conversation.chat.node",{key:"compaction",priority:Ve,locale:"chat"},Vr),()=>ge("conversation.chat.node",{key:"context",priority:Ve,locale:"chat",inject:Ne},Ms),...Es(ku)?[()=>Is(e.slots,()=>{let d=["user","steering"].map(v=>ge("conversation.chat.node",{key:v,priority:Ve,locale:"chat",inject:Ne},Rs));return()=>{for(let v of d)v()}})]:[],...typeof e.uiConversation.userText?.register=="function"?[()=>Ac(e.uiConversation.userText,o),()=>ge("conversation.user.text.node",{key:to,inject:Ne},As)]:[],()=>ge("conversation.input.permission",{priority:Ve},sn),()=>ge("conversation.input.plan",{priority:Ve},sn),()=>ge("conversation.input.model",{priority:Ve},sn),()=>ge("conversation.composer.dock",{id:"activity",order:0,priority:Ve},sn),()=>ge("conversation.composer.dock",{id:"usage",order:1,priority:Ve},sn),()=>ge("conversation.composer.dock",{id:"btw",order:2,priority:Ve,inject:Ne},Cs),()=>ge("conversation.input.left",{id:"bot-paste",order:-110,inject:Ne},ac),()=>ge("conversation.input.left",{id:"bot-plus",order:-100,inject:Ne},Ci),()=>ge("conversation.input.left",{id:"bot-goal",order:-95,inject:Ne},wi),()=>ge("conversation.input.right",{id:"bot-voice",order:100,inject:Ne},Si),()=>ge("conversation.composer",{priority:Ve,select:d=>d.pendingInteraction?.kind==="question"?d.pendingInteraction:null},Kr),()=>ge("conversation.input.dock",{id:"bot-paste",order:-130,inject:Ne},oc),()=>ge("conversation.input.dock",{id:"bot-members",order:-120,inject:Ne},Di),()=>ge("conversation.input.dock",{id:"bot-model",order:-110,inject:Ne},ps),()=>ge("conversation.input.dock",{id:"bot-question",order:-100,inject:Ne},Jr),()=>ge("conversation.input.dock",{id:"bot-view",order:-95,inject:Ne},os),()=>ge("conversation.input.dock",{id:"bot-secret",order:-90,inject:Ne},ss),()=>ge("conversation.input.dock",{id:"bot-connector",order:-89,inject:Ne},ks),()=>ge("conversation.input.dock",{id:"bot-mail",order:-88,inject:Ne},Ss),()=>ge("conversation.input.dock",{id:"bot-handoff",order:-85,inject:Ne},Yr),()=>ge("conversation.input.dock",{id:"bot-computer-handoff",order:-84,inject:Ne},Zr),()=>ge("conversation.input.dock",{id:"bot-computer-app",order:-83,inject:Ne},Xr),()=>ge("conversation.input.dock",{id:"bot-learning",order:850,priority:Ve,inject:Ne},Ki),()=>ge("conversation.input.dock",{id:"queue",order:20,priority:Ve,inject:Su},Qi)];e.effect(()=>Mt(Fr+Qs,"return"),"godbot: return styles"),e.effect(()=>Mt(ts,"computer"),"godbot: computer styles"),ge("sidebar.footer.action",{id:"bot-return",order:-300,inject:Ne},Ys),e.effect(()=>{let d,v=()=>{let W=e.sessions.list.getSnapshot(),H=Object.values(W.byId??{}).find(ht=>(ht?.retainedBy?.mainView??0)>0)?.id,ee=I(H);if(U(ee),ee&&q(),Pt.observe(H),H===d)return;let ue=d;d=H,o.getSnapshot().exchangeTurns[H]?.length&&G().catch(Ft("refresh conversation visibility"));let Q=z!==null&&H===z;if(H!==void 0&&(z=null),Q||H===void 0||g.getSnapshot().mode!=="bot")return;let Ce=ue!==void 0?C(ue):void 0;if(Ce===void 0)return;let Te=o.getSnapshot();if(Te.byId[H]!==void 0||Te.roomsById[H]!==void 0||C(H)!==void 0)return;let ye=W.byId[H];if(ye?.origin==="subagent")return;let He=ye?.parentId??ye?.parentSessionId,ft=He!==void 0&&C(He)===Ce;if(ye?.blank!==!0&&!ft)return;w.set(H,Ce),U(!0),Ee("agent-adopt",{agentId:Ce,sessionId:H}).then(()=>G()).catch(ht=>{w.delete(H),console.warn("[Godbot] agent-adopt",ht),v(),Y.reportError(ht,"agent-adopt")});let Nt=A(H);W.byId[ue]?.blank===!0&&Nt!==void 0&&A(ue)!==Nt&&Ee("agent-archive",{agentId:Ce,sessionId:ue}).then(()=>G()).catch(()=>{})},T=e.sessions.list.subscribe(v),L=o.subscribe(v);return v(),()=>{T(),L()}},"godbot: agent surface"),e.effect(()=>{let d=Ll({shell:Eu,conversation:Iu},{onError:(ee,ue)=>Y.reportError(new Error(h("Bot mode could not be set up here: {error}",{error:ue?.message??String(ue)})),"surface")}),v=0,T=0,L=()=>{if(!Qo(g.getSnapshot()).shell)return;let ee=!1,ue=!0;try{ee=e.slots.entries("sidebar.workspaces").some(Q=>Q.component===_o),ue=e.slots.spec?.("sidebar.workspaces")!==void 0}catch{ue=!1}if(!ee){if(!ue){T<20&&(T+=1,v=setTimeout(L,250));return}T>=3||(T+=1,console.warn("[Godbot] sidebar entry missing after shell mount; remounting"),d.remount("shell"),v=setTimeout(L,250))}},W=()=>{d.reconcile(Qo(g.getSnapshot())),clearTimeout(v),T=0,v=setTimeout(L,250)};W(),g.getSnapshot().mode==="bot"&&Ta();let H=g.subscribe(W);return()=>{H(),clearTimeout(v),d.dispose()}},"godbot: surface")}var Zp=new Set(["usage","stats","cost","context","config"]);function sa(e){if(typeof e!="string")return;let t=e.trim().replace(/^\//u,"");return Zp.has(t)?t:void 0}function no(e,t){return(e==="claude"||e==="local-claude-code")&&!!sa(t)}var eb=new Map([["local-claude-code","claude"],["local-codex-cli","codex"],["local-antigravity","antigravity"],["local-opencode","opencode"]]);function Jc(e,t,n,a){if(typeof e!="string")return;let o=/^\/([\w-]+)$/u.exec(e.trim())?.[1];if(!o)return;let r=/^godbot-slash:([^:]+):/u.exec(t?.rpcId??"")?.[1];if(r&&n&&r!==n)return;let s=eb.get(r??n??a);if(s&&no(s,o))return{agent:s,command:o}}function tb(e){return(e?.model??e?.appliedModel)?.split("/")[0]}function Yc(e,t,n,a,o){if(!e||t.status!=="settled")return;let r=t.finalNode?.seq,s;for(let i of[n,a,o])for(let u of i)u.kind==="context"&&u.source?.kind!=="bot"&&u.source?.kind!=="schedule"||u.seq<r&&(!s||u.seq>s.seq)&&(s=u);if(s?.source?.kind!=="user"||s.content?.length!==1||s.content[0].type!=="text")return;let l=t.finalNode?.requestConfig?.provider??t.finalNode?.providerMetadata?.provider,c=Jc(s.content[0].text,s.source,l,tb(e));return c&&{...c,seq:r,messageId:t.finalNode?.messageId}}function Qc(e,t){if(!t)return e;let n,a,o;return e.map(r=>{if(r.kind==="user")a=r.turn,n=!r.images&&!r.via&&Jc(r.text,void 0,"local-claude-code"),o=void 0;else if(r.kind==="bot"&&n&&Number.isInteger(a)&&r.turn===a){if(((n.command==="context"?/^## Context Usage\s/u.test(r.text)&&/\*\*Model:\*\*\s+claude-/u.test(r.text):/^You are currently using your subscription to power your Claude Code usage\b/iu.test(r.text))||n.command==="config"&&/^Usage: \/config key=value/mu.test(r.text))&&(o={...n,seq:r.seq,partId:r.sessionId}),o&&Number.isInteger(r.seq)&&r.seq===o.seq)return{...r,nativeReport:o}}else r.kind!=="bot"&&(n=void 0);return r})}function Xc(e,t,n){if(!Number.isInteger(t)||!Array.isArray(e))return;let a=e.findLast(r=>r.type==="event"&&r.event.seq===t);if(a?.event.type!=="assistant/message")return;let o=a.event.data?.message;return n&&o?.id!==n||o?.source?.provider!=="local-claude-code"?null:o.source.replayState?.response?.godbotClaudeSessionUsage}var lt=Le(Pe(),1);var oo=String.raw`\d+(?:\.\d+)?`,od=String.raw`Current\s+(?:session|week|day|month|hour)(?:\s*\([^()\n]{1,100}\))?`,nb=new RegExp(String.raw`\b(?=${od}\s*:?\s*${oo}%\s+used\b)`,"giu"),Zc=new RegExp(String.raw`^(${od})\s*:?\s*(${oo})%\s+used\b(.*)$`,"iu"),ia=/^what['’]s contributing to your usage\?/iu,ad=String.raw`Last\s+\d+\s*(?:hours?|days?|weeks?|months?|[hdwm])\b`,ob=new RegExp(String.raw`\b(?=${ad}\s*[·:])`,"giu"),ab=new RegExp(String.raw`^(${ad})(?:\s*[·:]\s*(.*))?$`,"iu"),rb=new RegExp(String.raw`(?:^|\s)(${oo})%\s+(?=[\p{L}/])`,"gu"),rd=new RegExp(String.raw`^(.+?)\s+(${oo})%$`,"u"),ed=/^You are currently using (?:your subscription|an? API key|API credits)\b/iu,sb={skills:"Skills",subagents:"Subagents",plugins:"Plugins",sessions:"Sessions"};function td(e,t,n,a=!1){let o=[...e.matchAll(rb)];if(a||o.splice(1),!o.length){n.push(e);return}let r=e.slice(0,o[0].index).trim();r&&n.push(r);for(let s=0;s<o.length;s++){let l=o[s],c=e.slice(l.index+l[0].length,o[s+1]?.index).trim(),[i,...u]=c.split(/\s+·\s+/u);t.recommendations.push({percent:Number(l[1]),label:i,detail:u.join(" \xB7 ")})}}function nd(e,t,n){for(let a of e.split(/(?<=%)\s*,\s*/u).map(o=>o.trim()).filter(Boolean)){let o=rd.exec(a);o?t.items.push({label:o[1],percent:Number(o[2])}):/^\+\d+\s+more\b/iu.test(a)?t.more=a:n.push(a)}}function sd(e){if(typeof e!="string"||!e.trim())return null;let n=e.trim().replace(/^<local-command-stdout>([\s\S]*)<\/local-command-stdout>$/u,"$1").replace(/\x1b\[[0-9;]*m/gu,"").trim().replace(nb,`
`).replace(ob,`
`).replace(/\b(?=What['’]s contributing to your usage\?|Approximate\s*·|Top (?:skills|subagents|plugins|sessions):)/giu,`
`).split(/\r?\n/u).map(s=>s.trim()).filter(Boolean);if(!n.length||!(ed.test(n[0])||Zc.test(n[0])||ia.test(n[0])))return null;let a={raw:e,headline:"",quota:[],notes:[],periods:[],unparsed:[]},o,r;for(let s of n){let l=Zc.exec(s),c=ab.exec(s),i=/^Top (skills|subagents|plugins|sessions):\s*(.*)$/iu.exec(s);if(l&&!o){let u=l[3].replace(/^\s*[·,;—-]?\s*/u,""),p=/^resets\b/iu.test(u)?u.replace(/^resets/iu,"Resets"):"";a.quota.push({label:l[1],percent:Number(l[2]),reset:p}),u&&!p&&a.unparsed.push(u)}else if(ed.test(s)&&!o&&!a.headline)a.headline=s;else if(ia.test(s)){let u=s.replace(ia,"").trim();u&&a.notes.push(u)}else if(/^Approximate\b/iu.test(s)&&!o)a.notes.push(s);else if(c){let u=c[2]??"",p=u.search(/(?:^|\s)\d+(?:\.\d+)?%\s+(?=[\p{L}/])/u);o={label:c[1],totals:(p<0?u:u.slice(0,p)).trim(),recommendations:[],tables:[]},a.periods.push(o),r=void 0,p>=0&&td(u.slice(p).trim(),o,a.unparsed,!0)}else i&&o?(r={label:sb[i[1].toLowerCase()],items:[]},o.tables.push(r),nd(i[2],r,a.unparsed)):o&&/^Top [^:]+:/iu.test(s)?(r=void 0,a.unparsed.push(s)):o&&r&&(rd.test(s)||/^\+\d+ more$/iu.test(s))?nd(s,r,a.unparsed):o&&/^\d+(?:\.\d+)?%\s/u.test(s)?td(s,o,a.unparsed):!o&&/^resets\b/iu.test(s)&&a.quota.length&&!a.quota.at(-1).reset?a.quota.at(-1).reset=s:a.unparsed.push(s)}return a.quota.length||a.periods.length?a:null}var de=Le(Pe(),1);var id=`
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
`;var ve=Le(Pe(),1),Xt=new Intl.NumberFormat(void 0,{maximumFractionDigits:0}),ib=new Intl.NumberFormat("en-US",{notation:"compact",maximumFractionDigits:1}),cd=new Intl.NumberFormat("en-US",{style:"currency",currency:"USD",maximumFractionDigits:6}),lb=[["messages","Messages"],["sessions","Sessions"],["toolCalls","Tool calls"]],ao=[["inputTokens","Input"],["outputTokens","Output"],["cacheReadTokens","Cache read"],["cacheCreationTokens","Cache write"]],ld={missing:"\u8FD9\u53F0\u673A\u5668\u4E0A\u8FD8\u6CA1\u6709 Claude Code \u7684 Stats \u7F13\u5B58\u3002",unsupported:"\u5F53\u524D\u7248\u672C\u7684 Claude Code \u7EDF\u8BA1\u7F13\u5B58\u683C\u5F0F\u6682\u4E0D\u652F\u6301\u3002",empty:"Claude Code \u7684\u7EDF\u8BA1\u7F13\u5B58\u4E2D\u8FD8\u6CA1\u6709\u6D3B\u52A8\u8BB0\u5F55\u3002",unreadable:"\u6682\u65F6\u65E0\u6CD5\u8BFB\u53D6\u8FD9\u53F0\u673A\u5668\u4E0A\u7684 Claude Code \u7EDF\u8BA1\u3002"};function la({title:e,rows:t,rowKey:n,rowLabel:a,columns:o}){let r=o.filter(([s])=>t.some(l=>Number.isFinite(l[s])));return!t.length||!r.length?null:(0,ve.createElement)("section",{className:"gb-stats-table-section"},(0,ve.createElement)("h4",null,e),(0,ve.createElement)("div",{className:"gb-stats-table-scroll",role:"region","aria-label":e,tabIndex:0},(0,ve.createElement)("table",{className:"gb-stats-table","aria-label":e,"data-stats-models":n==="name"||void 0},(0,ve.createElement)("thead",null,(0,ve.createElement)("tr",null,(0,ve.createElement)("th",{scope:"col"},a),r.map(([s,l])=>(0,ve.createElement)("th",{key:s,scope:"col"},l)))),(0,ve.createElement)("tbody",null,t.map(s=>(0,ve.createElement)("tr",{key:s[n]},(0,ve.createElement)("th",{scope:"row"},s[n]),r.map(([l,c])=>(0,ve.createElement)("td",{key:l,"data-label":c},Number.isFinite(s[l])?(l==="costUsd"?cd:Xt).format(s[l]):"\u2014"))))))))}function ca(e){let t=Math.floor(e/6e4);if(e<1e3)return e+" ms";if(t<1)return e/1e3+" s";let n=Math.floor(e/1e3)%60;return t<60?t+"m "+n+"s":Math.floor(t/60)+"h "+t%60+"m"}function dd({metrics:e}){let t=e.filter(([,n])=>n!=null);return t.length?(0,ve.createElement)("dl",{className:"gb-stats-metrics"},t.map(([n,a])=>(0,ve.createElement)("div",{key:n},(0,ve.createElement)("dt",null,n),(0,ve.createElement)("dd",null,a)))):null}function ud({session:e}){let t=[["API time",Number.isFinite(e.apiDurationMs)?ca(e.apiDurationMs):null],["Session time",Number.isFinite(e.durationMs)?ca(e.durationMs):null],["Lines added",Number.isFinite(e.linesAdded)?"+"+Xt.format(e.linesAdded):null],["Lines removed",Number.isFinite(e.linesRemoved)?"\u2212"+Xt.format(e.linesRemoved):null],["API-equivalent cost",Number.isFinite(e.totalCostUsd)?cd.format(e.totalCostUsd):null]];return(0,ve.createElement)("details",{className:"gb-usage-session"},(0,ve.createElement)("summary",null,"Session"),(0,ve.createElement)(dd,{metrics:t}),(0,ve.createElement)(la,{title:"Model usage \xB7 this session",rows:e.models??[],rowKey:"name",rowLabel:"Model",columns:[...ao,["costUsd","USD"]]}))}function cb({data:e}){let[t,n]=(0,ve.useState)(7),a=Date.parse(e.asOf+"T00:00:00Z")-(t-1)*864e5,o=new Date(a).toISOString().slice(0,10),r=e.daily.filter(i=>i.date<=e.asOf&&(t===0||i.date>=o)).sort((i,u)=>u.date.localeCompare(i.date)),l=e.models.length>0&&e.models.every(i=>ao.every(([u])=>Number.isFinite(i[u])))?e.models.reduce((i,u)=>ao.reduce((p,[m])=>p+u[m],i),0):null,c=[["Total tokens \xB7 incl. cache",Number.isSafeInteger(l)?(0,ve.createElement)("abbr",{title:Xt.format(l)},ib.format(l)):null],["Total sessions",Number.isFinite(e.totals.sessions)?Xt.format(e.totals.sessions):null],["Total messages",Number.isFinite(e.totals.messages)?Xt.format(e.totals.messages):null],["First session",e.firstSessionDate],["Longest session",[Number.isFinite(e.longest?.durationMs)?ca(e.longest.durationMs):"",Number.isFinite(e.longest?.messages)?Xt.format(e.longest.messages)+" messages":""].filter(Boolean).join(" \xB7 ")||null]];return(0,ve.createElement)("div",{className:"gb-stats-content"},(0,ve.createElement)("p",{className:"gb-usage-note"},"\u672C\u673A Claude Code \u7F13\u5B58 \xB7 \u7EDF\u8BA1\u622A\u81F3 ",(0,ve.createElement)("time",{dateTime:e.asOf},e.asOf)),(0,ve.createElement)(dd,{metrics:c}),e.daily.length>0&&(0,ve.createElement)("div",{className:"gb-stats-activity"},(0,ve.createElement)("div",{role:"group","aria-label":"Daily activity period",className:"gb-usage-periods"},[[7,"Last 7d"],[30,"Last 30d"],[0,"All time"]].map(([i,u])=>(0,ve.createElement)("button",{type:"button",key:i,"aria-pressed":i===t,onClick:()=>n(i)},u))),r.length?(0,ve.createElement)(la,{title:"Daily activity",rows:r,rowKey:"date",rowLabel:"Date",columns:lb}):(0,ve.createElement)("p",{className:"gb-usage-note"},"\u6240\u9009\u65F6\u6BB5\u6CA1\u6709\u8BB0\u5F55\u3002")),(0,ve.createElement)(la,{title:"Model tokens \xB7 all time",rows:e.models,rowKey:"name",rowLabel:"Model",columns:ao}))}function pd({loadStats:e}){let t=(0,ve.useRef)(e);t.current=e;let[n,a]=(0,ve.useState)(null),[o,r]=(0,ve.useState)(0);return(0,ve.useEffect)(()=>{let s=!0;return a(null),Promise.resolve().then(()=>t.current()).then(l=>{s&&a(l??{available:!1,reason:"unreadable"})},()=>{s&&a({available:!1,reason:"unreadable"})}),()=>{s=!1}},[o]),n?n.available?(0,ve.createElement)(cb,{data:n}):(0,ve.createElement)("div",{className:"gb-stats-error",role:"status"},(0,ve.createElement)("p",{className:"gb-usage-note"},ld[n.reason]??ld.unreadable),(0,ve.createElement)("button",{type:"button",onClick:()=>r(s=>s+1)},"\u91CD\u65B0\u8BFB\u53D6")):(0,ve.createElement)("p",{className:"gb-usage-note",role:"status"},"\u6B63\u5728\u8BFB\u53D6\u672C\u673A\u6D3B\u52A8\u7EDF\u8BA1\u2026")}function db({label:e,percent:t,reset:n}){return(0,de.createElement)("div",{className:"gb-usage-quota"},(0,de.createElement)("div",{className:"gb-usage-limit"},(0,de.createElement)("strong",null,e),(0,de.createElement)("span",{className:"gb-usage-value"},`${t}% used`)),(0,de.createElement)("meter",{min:0,max:100,value:t,"aria-label":e,"aria-valuetext":`${t}% used`,style:{"--cu-used":Math.max(0,Math.min(100,t))+"%"}}),n&&(0,de.createElement)("div",{className:"gb-usage-reset"},n))}function ub({label:e,items:t,more:n}){return(0,de.createElement)("table",{className:"gb-usage-table","aria-label":e},(0,de.createElement)("thead",null,(0,de.createElement)("tr",null,(0,de.createElement)("th",{scope:"col"},e),(0,de.createElement)("th",{scope:"col"},"% of usage"))),(0,de.createElement)("tbody",null,...t.map((a,o)=>(0,de.createElement)("tr",{key:o},(0,de.createElement)("td",null,a.label),(0,de.createElement)("td",null,`${a.percent}%`))),n&&(0,de.createElement)("tr",null,(0,de.createElement)("td",{colSpan:2,className:"gb-usage-more"},n))))}function bd({id:e,title:t,labels:n,active:a,onSelect:o,className:r}){function s(l,c){let i;if(l.key==="ArrowLeft")i=(c-1+n.length)%n.length;else if(l.key==="ArrowRight")i=(c+1)%n.length;else if(l.key==="Home")i=0;else if(l.key==="End")i=n.length-1;else return;l.preventDefault(),l.stopPropagation(),o(i),l.currentTarget.parentElement.querySelectorAll('[role="tab"]')[i].focus()}return(0,de.createElement)("div",{className:r,role:"tablist","aria-label":t},n.map((l,c)=>(0,de.createElement)("button",{type:"button",role:"tab",key:l,id:e+"-tab-"+c,"aria-selected":c===a,"aria-controls":e+"-panel-"+c,tabIndex:c===a?0:-1,onClick:()=>o(c),onKeyDown:i=>s(i,c)},l)))}function pb({periods:e,notes:t}){let n=(0,de.useId)(),[a,o]=(0,de.useState)(0),r=Math.min(a,e.length-1),s=e[r];return(0,de.createElement)("section",{className:"gb-usage-breakdown","aria-labelledby":n+"-heading"},(0,de.createElement)("h4",{id:n+"-heading"},"What's contributing to your usage?"),t.map((l,c)=>(0,de.createElement)("p",{className:"gb-usage-note",key:c},l)),(0,de.createElement)(bd,{id:n,title:"Usage period",labels:e.map(l=>l.label),active:r,onSelect:o,className:"gb-usage-periods"}),e.map((l,c)=>(0,de.createElement)("div",{role:"tabpanel",key:l.label,id:n+"-panel-"+c,"aria-labelledby":n+"-tab-"+c,className:"gb-usage-period",hidden:c!==r,tabIndex:0},c===r&&[s.totals&&(0,de.createElement)("p",{className:"gb-usage-totals",key:"totals"},s.totals),s.recommendations.length>0&&(0,de.createElement)("ul",{className:"gb-usage-advice",key:"advice"},s.recommendations.map((i,u)=>(0,de.createElement)("li",{key:u},(0,de.createElement)("span",{className:"gb-usage-share"},`${i.percent}%`),(0,de.createElement)("span",null,i.label,i.detail&&(0,de.createElement)("span",{className:"gb-usage-detail"}," \xB7 ",i.detail))))),...s.tables.map((i,u)=>(0,de.createElement)(ub,{key:"table-"+u,...i}))])))}function bb({usage:e,sessionUsage:t}){return(0,de.createElement)("div",null,e.headline&&(0,de.createElement)("p",{className:"gb-usage-note"},e.headline),e.quota.length>0&&(0,de.createElement)("div",{className:"gb-usage-quotas"},e.quota.map((n,a)=>(0,de.createElement)(db,{...n,key:a}))),e.periods.length>0?(0,de.createElement)(pb,{periods:e.periods,notes:e.notes}):e.notes.map((n,a)=>(0,de.createElement)("p",{className:"gb-usage-note",key:a},n)),t&&(0,de.createElement)(ud,{session:t}),(0,de.createElement)("details",{className:"gb-usage-source"},(0,de.createElement)("summary",null,"\u67E5\u770B CLI \u539F\u6587"),(0,de.createElement)("pre",null,e.raw)))}function gd({usage:e,loadStats:t,initialTab:n="usage",sessionUsage:a,rawOutput:o,elementRef:r}){let s=(0,de.useId)(),[l,c]=(0,de.useState)(n),i=[...e||o?["Usage"]:[],...t?["Stats"]:[]],u=Math.max(0,i.findIndex(p=>p.toLowerCase()===l));return i.length?(0,de.createElement)("section",{ref:r,className:"gb-claude-usage","aria-label":"Claude Code "+i[u],"data-native-command":n==="stats"?"claude-stats":"claude-usage"},(0,de.createElement)("style",null,id),i.length>1?(0,de.createElement)(bd,{id:s,title:"Claude Code reports",labels:i,active:u,onSelect:p=>c(i[p].toLowerCase()),className:"gb-usage-nav"}):(0,de.createElement)("header",{className:"gb-usage-heading"},(0,de.createElement)("h3",null,i[0])),i.map((p,m)=>(0,de.createElement)("div",{hidden:m!==u,key:p,...i.length>1?{role:"tabpanel",id:s+"-panel-"+m,"aria-labelledby":s+"-tab-"+m}:{}},u===m&&(p==="Stats"?(0,de.createElement)(pd,{loadStats:t}):e?(0,de.createElement)(bb,{usage:e,sessionUsage:a}):(0,de.createElement)("pre",{className:"gb-usage-verbatim"},o))))):null}var gb={code:{copyLabel:"\u590D\u5236",copiedLabel:"\u5DF2\u590D\u5236"},footnotes:"\u811A\u6CE8"},mb=`
.gb-cli-report{box-sizing:border-box;width:100%;min-width:0;padding:14px 16px;border:.5px solid var(--bt-line-2,#85859055);border-radius:12px;background:var(--bt-tag-bg,transparent);color:inherit;overflow-wrap:anywhere}
.gb-cli-report header{font:600 13px/1.5 ui-monospace,monospace;margin-bottom:8px}
.gb-cli-report pre{white-space:pre-wrap;font:13px/1.55 ui-monospace,monospace;overflow-wrap:anywhere;max-width:100%;margin:0}
.gb-cli-report [data-markdown-variant]{max-width:100%;overflow:auto}
.gb-cli-report table{font-variant-numeric:tabular-nums}
.gb-cli-report details{font-size:12px;margin-top:12px}
.gb-cli-report summary{cursor:pointer}
`;function fb(e,t,n,a,o){let r=(0,lt.useRef)(t);r.current=t;let[s,l]=(0,lt.useState)(null),c=a&&e===void 0&&!!t&&!!n;return(0,lt.useEffect)(()=>{if(!c)return;let i=!0,u=()=>r.current().then(m=>{i&&l({key:n,value:m})}).catch(()=>{}),p;return o.current&&globalThis.IntersectionObserver?(p=new IntersectionObserver(m=>{!i||!m.some(g=>g.isIntersecting)||(p.disconnect(),u())}),p.observe(o.current)):u(),()=>{i=!1,p?.disconnect()}},[n,c,o]),e===void 0&&s&&s.key===n?s.value:e}function md({agent:e,command:t,text:n,loadStats:a,sessionUsage:o,loadSession:r,receiptKey:s}){let l=(0,lt.useRef)(null),c=sa(t),i=(0,lt.useMemo)(()=>["usage","stats","cost"].includes(c)&&sd(n),[c,n]),u=fb(o,r,s,!!i,l);if(!no(e,t))return null;if(i||c==="stats"&&a)return(0,lt.createElement)(gd,{usage:i,loadStats:a,sessionUsage:u,rawOutput:n,elementRef:l,initialTab:c==="stats"?"stats":"usage"});let p=c==="context"&&/^#{1,3}\s/mu.test(n);return(0,lt.createElement)("section",{className:"gb-cli-report","data-native-command":"claude-"+c,"aria-label":"Claude Code /"+c},(0,lt.createElement)("style",null,mb),(0,lt.createElement)("header",null,"Claude Code /"+c),p?(0,lt.createElement)(_a,{text:n,labels:gb,variant:"compact"}):(0,lt.createElement)("pre",null,n),p&&(0,lt.createElement)("details",null,(0,lt.createElement)("summary",null,"\u67E5\u770B\u539F\u59CB\u8F93\u51FA"),(0,lt.createElement)("pre",null,n)))}var tt=Le(Pe(),1);function fd({initial:e,submit:t,close:n}){let[a,o]=(0,tt.useState)(e?.name??""),[r,s]=(0,tt.useState)(e?.command??""),[l,c]=(0,tt.useState)((e?.args??[]).join(" ")),[i,u]=(0,tt.useState)(""),p=()=>{let m={name:a,command:r,args:l.split(/\s+/).filter(Boolean)};t(m).then(()=>n()).catch(g=>u(g?.message??String(g)))};return(0,tt.createElement)("div",{className:"bt-set-form"},(0,tt.createElement)("label",{className:"bt-set-field"},(0,tt.createElement)("span",null,h("Name")),(0,tt.createElement)("input",{className:"bt-input",value:a,autoFocus:!0,onChange:m=>o(m.target.value)})),(0,tt.createElement)("div",{className:"bt-set-form-row"},(0,tt.createElement)("label",{className:"bt-set-field"},(0,tt.createElement)("span",null,h("Command")),(0,tt.createElement)("input",{className:"bt-input bt-la-code-input",value:r,placeholder:"my-agent",spellCheck:!1,onChange:m=>s(m.target.value)})),(0,tt.createElement)("label",{className:"bt-set-field"},(0,tt.createElement)("span",null,h("Arguments")),(0,tt.createElement)("input",{className:"bt-input bt-la-code-input",value:l,placeholder:"acp",spellCheck:!1,onChange:m=>c(m.target.value)}))),i?(0,tt.createElement)("div",{className:"bt-error",role:"alert"},i):null,(0,tt.createElement)("div",{className:"bt-set-actions bt-set-form-foot"},(0,tt.createElement)("button",{type:"button",className:"bt-soft bt-soft-sm",onClick:n},h("Cancel")),(0,tt.createElement)("button",{type:"button",className:"bt-send bt-soft-sm",onClick:p},h("Save"))))}var Ie=Le(Pe(),1);var hb=["antigravity","claude","codex","opencode"],un="godbot:sandbox-settings-changed";function vb(e){let[t,n]=(0,Ie.useState)(null),[a,o]=(0,Ie.useState)("");return(0,Ie.useEffect)(()=>{let r=0;async function s(){let l=++r;try{let c=await e.dispatch({action:"provider-accounts"});l===r&&(n(c),o(""))}catch(c){l===r&&o(c.message)}}return s(),window.addEventListener(un,s),()=>{r++,window.removeEventListener(un,s)}},[e]),{catalog:t,error:a}}function da(e,t){return e?.providers.find(n=>n.kind===t)}function wb(e,t,n){return da(e,t)?.accounts.find(a=>a.id===n&&a.available)?.workspaces??[]}function yb({catalog:e,kind:t,accountId:n,onAccount:a,cwd:o,onCwd:r,disabled:s,requireChoice:l=!1}){if(!e?.enabled&&!n)return null;let c=da(e,t);if(!c&&!n)return null;let i=c?.accounts.filter(g=>!g.removed&&g.available||g.id===n)??[],u=i.find(g=>g.id===n),p=u?.workspaces??[];function m(g){let b=g.target.value;a(b);let k=i.find(f=>f.id===b)?.workspaces??[];b&&!k.some(f=>f.hostPath===o)&&r(k[0]?.hostPath??"")}return(0,Ie.createElement)("div",{className:"gb-sandbox-fields"},(0,Ie.createElement)("label",{className:"gb-field"},(0,Ie.createElement)("span",null,"\u8FD0\u884C\u8D26\u53F7"),(0,Ie.createElement)("select",{name:"accountProfileId",value:l?"__choose__":n,onChange:m,disabled:s},l&&(0,Ie.createElement)("option",{value:"__choose__",disabled:!0},"\u8BF7\u9009\u62E9\u8FD0\u884C\u8D26\u53F7"),!i.some(g=>g.id===null)&&(0,Ie.createElement)("option",{value:""},"\u672C\u673A\u9ED8\u8BA4"),n&&!u&&(0,Ie.createElement)("option",{value:n},n+"\uFF08\u5F53\u524D\u4E0D\u53EF\u7528\uFF09"),i.map(g=>(0,Ie.createElement)("option",{key:g.id??"local",value:g.id??"",disabled:!g.available},(g.name||(g.local?"\u672C\u673A\u9ED8\u8BA4":g.slotName))+(g.removed?"\uFF08\u5DF2\u79FB\u51FA\uFF09":g.id===c.defaultAccountId?"\uFF08\u9996\u9009\uFF09":""))))),n&&(0,Ie.createElement)("label",{className:"gb-field"},(0,Ie.createElement)("span",null,"\u5BBF\u4E3B\u5171\u4EAB\u76EE\u5F55"),(0,Ie.createElement)("select",{name:"sandboxCwd",value:o,onChange:g=>r(g.target.value),disabled:s||!u?.available},!p.some(g=>g.hostPath===o)&&(0,Ie.createElement)("option",{value:o},o||"\u8BF7\u9009\u62E9\u76EE\u5F55"),p.map(g=>(0,Ie.createElement)("option",{key:g.hostPath,value:g.hostPath},g.hostPath+(g.readOnly?"\uFF08\u53EA\u8BFB\uFF09":"\uFF08\u8BFB\u5199\uFF09"))))),n&&!e?.enabled&&(0,Ie.createElement)("p",{role:"status"},"\u8BF7\u5728\u8BBE\u7F6E \u2192 \u6C99\u7BB1\u542F\u7528\u591A\u8D26\u53F7\u540E\u4F7F\u7528\u6B64\u8D26\u53F7\u3002"))}function hd({client:e,subject:t,kind:n,fullTeam:a=!1,disabled:o,onSave:r}){let{catalog:s,error:l}=vb(e),c=t.accountProfileId||"",i=(a?t.workDir:t.cwd)||"",[u,p]=(0,Ie.useState)(c),[m,g]=(0,Ie.useState)(i),[b,k]=(0,Ie.useState)(n??""),[f,w]=(0,Ie.useState)(!1),[y,x]=(0,Ie.useState)(!1),[I,C]=(0,Ie.useState)("");if((0,Ie.useEffect)(()=>{p(c),g(i),k(n??""),x(!1),C("")},[t.id,c,i,n]),!s?.enabled&&!c)return l?(0,Ie.createElement)("p",{role:"alert",className:"gb-error"},l):null;let O=u!==c||!!(u&&m!==i)||!!(b&&b!==n);function A(U){let q=U.target.value,te=da(s,q),K=q===n?c:te?.defaultAccountId??"";x(q!==n&&te?.defaultAvailable===!1),k(q),p(K),g(q===n?i:wb(s,q,K)[0]?.hostPath||"")}async function z(){w(!0),C("");try{await r({accountProfileId:u||null,...u&&m?{cwd:m}:{},...a&&b?{kind:b}:{}})}catch(U){C(U.message)}finally{w(!1)}}return(0,Ie.createElement)("section",{className:"gb-sandbox-binding","aria-label":"\u8FD0\u884C\u73AF\u5883"},(0,Ie.createElement)("h3",null,"\u8FD0\u884C\u73AF\u5883"),a&&(0,Ie.createElement)("label",{className:"gb-field"},(0,Ie.createElement)("span",null,"\u63D0\u4F9B\u5546"),(0,Ie.createElement)("select",{value:b,onChange:A,disabled:o||f},!n&&(0,Ie.createElement)("option",{value:""},"\u9009\u62E9\u63D0\u4F9B\u5546"),hb.map(U=>(0,Ie.createElement)("option",{key:U,value:U},or[U]||U)))),(0,Ie.createElement)(yb,{catalog:s,kind:b,accountId:u,requireChoice:y,onAccount:U=>{p(U),x(!1)},cwd:m,onCwd:g,disabled:o||f}),(l||I)&&(0,Ie.createElement)("p",{role:"alert",className:"gb-error"},l||I),O&&(0,Ie.createElement)("button",{type:"button",className:"bt-soft gb-setting-save",onClick:z,disabled:o||f||y||!!u&&(!s?.enabled||!m)},f?"\u6B63\u5728\u5207\u6362\u2026":t.nativeId||a?"\u5207\u6362\u8FD0\u884C\u73AF\u5883\u5E76\u5F00\u59CB\u65B0\u4F1A\u8BDD":"\u5E94\u7528\u8FD0\u884C\u73AF\u5883"))}var F=Le(Pe(),1);var xb={runtime:"Preparing Lima\u2026",vm:"Starting Ubuntu\u2026",keyring:"Preparing the Antigravity keyring\u2026",cli:"Installing the provider CLI\u2026",checking:"Verifying the sandbox and shared folder\u2026",registering:"Saving the sandbox account\u2026"},ro={pending:"Provisioning sandbox",starting:"Starting sandbox",running:"Sandbox running",stopping:"Stopping sandbox",stopped:"Sandbox stopped",deleting:"Deleting sandbox",failed:"Sandbox operation failed",missing:"Sandbox VM missing",unknown:"Sandbox state unavailable",external:"Externally managed"},kb={start:"Start sandbox",stop:"Stop sandbox",retry:"Retry creation",delete:"Delete sandbox"},wd=new Set(["pending","starting","stopping","deleting"]),so={unsupported:"Automatic sandbox creation is available on macOS 14 or later and on x86-64 or ARM64 Linux hosts.","linux-root":"Run the Godbot host as a regular Linux user to create sandboxes.","linux-tools":"Install QEMU, its EFI firmware, OpenSSH, curl, and tar on the Linux host.","linux-kvm":"Give the Linux user running Godbot access to /dev/kvm, then restart the host.","mac-vz":"This Mac host must support hardware virtualization to use Lima.","lima-home":"The host could not resolve the home folder used for sandbox instances.","lima-missing":"No trusted Lima runtime was found for sandbox inspection.","lima-lifecycle-unavailable":"Eligible registered Lima sandboxes can be stopped. Compatible stopped instances can also start on Apple Silicon. Automatic creation is unavailable.","lima-registration":"Godbot could not verify this sandbox registration against its management directory.","lima-backend":"The sandbox virtualization backend or registered filesystem does not match this host.","lima-status":"Godbot could not read the current sandbox state from Lima."};function Sb(e){let[t,n]=(0,F.useState)(null),[a,o]=(0,F.useState)(""),[r,s]=(0,F.useState)(""),[l,c]=(0,F.useState)(!1),[i,u]=(0,F.useState)(0),p=(0,F.useRef)(!1);(0,F.useEffect)(()=>{if(l)return;let b=!0,k=!1,f,w=async()=>{if(clearTimeout(f),!b||k||p.current||document.hidden)return;k=!0;let y=5e3;try{let x=await e.dispatch({action:"sandbox-setup"});if(!b||p.current)return;n(x),o(""),x.sandboxes.some(I=>wd.has(I.status.state))&&(y=1200)}catch(x){b&&!p.current&&o(x.message)}finally{k=!1,b&&!document.hidden&&(f=setTimeout(w,y))}};return document.addEventListener("visibilitychange",w),w(),()=>{b=!1,clearTimeout(f),document.removeEventListener("visibilitychange",w)}},[e,i,l]);let m=t?.accounts.map(b=>b.id).join(",");(0,F.useEffect)(()=>{m!==void 0&&window.dispatchEvent(new Event(un))},[m]);async function g(b,k){if(!p.current){p.current=!0,c(!0),s("");try{let f=await e.dispatch({action:b,...k});return b==="sandbox-settings-set"&&n(w=>({...w,...f})),f}catch(f){s(f.message)}finally{p.current=!1,c(!1),u(f=>f+1)}}}return{view:t,saving:l,problem:r||a,change:g,refresh:()=>u(b=>b+1),clearError:()=>s("")}}var Dt=(e,t,n={})=>(0,F.createElement)("button",{type:"button",className:"bt-soft bt-soft-sm",onClick:t,...n},h(e)),vd=e=>(0,F.createElement)("button",{type:"button",className:"gb-pr-back",onClick:e},(0,F.createElement)(Wa),h("Back to sandboxes")),Nb=e=>h(ro[e.state]??ro.unknown),yd=e=>(0,F.createElement)("span",{className:"gb-sandbox-status","data-state":e.state},Nb(e)),ua=(e,t)=>e.kinds.map(n=>t[n]?.name??n).join(" \xB7 ");function Cb({rows:e,byKind:t,inspect:n}){let[a,o]=(0,F.useState)(""),[r,s]=(0,F.useState)(""),l=a.trim().toLowerCase(),c=e.filter(i=>(!r||i.status.state===r)&&(!l||[i.name,i.id,ua(i,t),...i.workspaces.map(u=>u.hostPath)].some(u=>u.toLowerCase().includes(l))));return(0,F.createElement)("section",{className:"gb-pr-section","aria-label":h("Sandbox instances")},e.length?(0,F.createElement)("div",{className:"gb-pr-toolbar"},(0,F.createElement)("input",{type:"search",className:"bt-input",placeholder:h("Search sandboxes"),"aria-label":h("Search sandboxes"),value:a,onChange:i=>o(i.target.value)}),(0,F.createElement)("select",{className:"bt-input",value:r,"aria-label":h("Filter by state"),onChange:i=>s(i.target.value)},(0,F.createElement)("option",{value:""},h("All sandbox states")),Object.entries(ro).map(([i,u])=>(0,F.createElement)("option",{key:i,value:i},h(u))))):null,c.length?(0,F.createElement)("ul",{className:"bt-set-card gb-pr-list"},c.map(i=>(0,F.createElement)("li",{key:i.id,"data-sandbox-id":i.id},(0,F.createElement)("button",{type:"button",className:"gb-pr-row gb-sandbox-row",onClick:()=>n(i.id)},(0,F.createElement)("span",{className:"gb-pr-copy"},(0,F.createElement)("strong",null,i.name),(0,F.createElement)("small",null,ua(i,t)),i.workspaces[0]?(0,F.createElement)("small",{className:"gb-pr-subtitle",title:i.workspaces[0].hostPath},i.workspaces[0].hostPath):null),yd(i.status))))):(0,F.createElement)("p",{className:"bt-set-card gb-pr-box gb-pr-muted"},h(e.length?"No matching sandboxes.":"No sandboxes registered yet.")))}function Tb({initialKind:e,byKind:t,actions:n,run:a,locked:o,create:r}){let[s,l]=(0,F.useState)(e||""),[c,i]=(0,F.useState)(""),[u,p]=(0,F.useState)(""),m=(0,F.useRef)();return(0,F.createElement)("form",{className:"bt-set-card gb-pr-box gb-sandbox-create",onSubmit:b=>{b.preventDefault();let k=JSON.stringify([s,c,u]);m.current?.key!==k&&(m.current={key:k,id:crypto.randomUUID()}),r({kind:s,folder:c,name:u,requestId:m.current.id})}},(0,F.createElement)("h3",null,h("Create a sandbox")),(0,F.createElement)("label",{className:"gb-pr-copy"},h("Sandbox name"),(0,F.createElement)("input",{className:"bt-input",value:u,maxLength:100,placeholder:h("Optional sandbox name"),disabled:o,onChange:b=>p(b.target.value)})),(0,F.createElement)("label",{className:"gb-pr-copy"},h("Provider"),(0,F.createElement)("select",{className:"bt-input",name:"sandboxProvider",value:s,disabled:o,onChange:b=>l(b.target.value)},(0,F.createElement)("option",{value:"",disabled:!0},h("Choose a sandbox provider")),Object.entries(t).map(([b,k])=>(0,F.createElement)("option",{key:b,value:b},k.name)))),(0,F.createElement)("div",{className:"gb-pr-copy"},h("Shared project folder"),(0,F.createElement)(ai,{value:c,actions:n,run:a,onPick:i,wide:!0,disabled:o,fallbackLabel:h("New sandbox workspace")}),c?(0,F.createElement)("small",null,h("The sandbox can read and write the selected folder.")):null),(0,F.createElement)("p",{className:"gb-pr-muted"},h("The first setup downloads Lima, Ubuntu, and the selected CLI. This can take several minutes.")),(0,F.createElement)("div",{className:"gb-pr-actions"},(0,F.createElement)("button",{type:"submit",className:"bt-send bt-soft-sm",disabled:o||!s},h("Create automatically"))))}function Eb({row:e,byKind:t,enabled:n,locked:a,openProvider:o,manage:r}){let{status:s}=e,l=s.message||(s.reason==="interrupted"?h("The host stopped during this operation."):so[s.reason]?h(so[s.reason]):wd.has(s.state)&&s.phase?h(xb[s.phase]??ro[s.state]):null),c=[["Sandbox ID",e.id],["Provider",ua(e,t)],...e.createdAt?[["Sandbox created at",new Date(e.createdAt).toLocaleString()]]:[],...s.updatedAt?[["Last sandbox operation",new Date(s.updatedAt).toLocaleString()]]:[],...e.bindings?[["Bound Bots",String(e.bindings)]]:[]];return(0,F.createElement)("section",{className:"bt-set-card gb-pr-box","data-sandbox-id":e.id},(0,F.createElement)("div",{className:"gb-pr-heading"},(0,F.createElement)("h3",null,e.name),yd(s)),l?(0,F.createElement)("p",{className:s.state==="failed"?"bt-danger":"gb-pr-muted",role:s.state==="failed"?"alert":"status"},l):null,(0,F.createElement)("dl",{className:"gb-sandbox-fields"},c.map(([i,u])=>(0,F.createElement)(F.Fragment,{key:i},(0,F.createElement)("dt",null,h(i)),(0,F.createElement)("dd",null,u)))),e.workspaces.map(i=>(0,F.createElement)("div",{key:i.hostPath,className:"gb-pr-copy"},(0,F.createElement)("small",null,h("Shared project folder")," \xB7 ",h(i.readOnly?"Read-only folder":"Read and write")),(0,F.createElement)("code",{className:"gb-pr-path"},i.hostPath))),e.active?(0,F.createElement)("p",{className:"gb-pr-muted"},h("This sandbox is in use.")):null,e.stoppedByUser?(0,F.createElement)("p",{className:"gb-pr-muted"},h("Start this sandbox to use its accounts again.")):null,e.attachmentPending?(0,F.createElement)("p",{className:"gb-pr-muted"},h("Add this sandbox in the provider account list.")):null,e.managed?null:(0,F.createElement)("p",{className:"gb-pr-muted"},h("Use the original runtime to manage this registered sandbox.")),(0,F.createElement)("div",{className:"gb-pr-actions"},e.actions.map(i=>Dt(kb[i],()=>r(i),{key:i,disabled:a,...i==="delete"?{className:"bt-soft bt-soft-sm bt-danger"}:{}})),n&&e.registered?e.kinds.map(i=>t[i]&&Dt(e.kinds.length===1?"Open provider accounts":t[i].name,()=>o(t[i].route),{key:i})):null))}function xd({client:e,builtins:t,actions:n,initialRoute:a,initialInstance:o,readOnly:r,run:s}){let l=Object.fromEntries(t.filter(te=>Object.hasOwn(jn,te.route)).map(te=>[jn[te.route],te])),c=jn[a],[i,u]=(0,F.useState)(o?"detail":c&&!r?"create":"list"),p=o??"",[m,g]=(0,F.useState)(!1),{view:b,saving:k,problem:f,change:w,refresh:y,clearError:x}=Sb(e),I=b?.sandboxes.find(te=>te.id===p),C=r||k,O=(te,K="")=>{if(te==="detail")return n.openSettings("sandboxes",{instance:K});if(i==="detail")return n.openSettings("sandboxes");x(),u(te)},A=te=>n.openSettings("local-agents",te),z=h("Enable sandbox accounts"),U=async te=>{let K=await w("sandbox-create",te);K&&O("detail",K.id)},q=async te=>{if(te==="delete"&&!m){g(!0);return}let K=await w("sandbox-manage",{id:p,operation:te,confirmed:m});te==="delete"&&K&&(g(!1),O("list"))};return(0,F.createElement)("div",{className:"gb-providers","data-godbot-sandbox-setup":!0},(0,F.createElement)("style",null,Vn),f?(0,F.createElement)("div",{className:"bt-error",role:"alert"},f):null,b?(0,F.createElement)(F.Fragment,null,(0,F.createElement)("div",{className:"bt-set-card gb-pr-toggle"},(0,F.createElement)("span",{className:"gb-pr-copy"},(0,F.createElement)("strong",null,z),(0,F.createElement)("small",null,h("Run each isolated account in its own environment."))),(0,F.createElement)(rn,{on:b.enabled,label:z,disabled:C||b.creating,onChange:te=>w("sandbox-settings-set",{enabled:te})})),b.registryIssue?(0,F.createElement)("p",{className:"bt-error",role:"alert"},h("Check the sandbox account registry on the host.")):null,b.issue&&b.enabled?(0,F.createElement)("div",{className:"bt-set-card gb-pr-box gb-pr-muted"},(0,F.createElement)("p",null,h(so[b.issue]??so.unsupported)),b.issue==="linux-tools"?(0,F.createElement)("a",{href:"https://lima-vm.io/docs/config/vmtype/qemu/",target:"_blank",rel:"noreferrer"},h("Linux QEMU setup")):null,Dt("Refresh",y)):null,i==="create"&&b.enabled&&b.available?(0,F.createElement)(F.Fragment,null,vd(()=>O("list")),(0,F.createElement)(Tb,{initialKind:c,byKind:l,actions:n,run:s,locked:C||b.creating||b.registryIssue,create:U})):i==="detail"?(0,F.createElement)(F.Fragment,null,vd(()=>O("list")),I?(0,F.createElement)(Eb,{row:I,byKind:l,enabled:b.enabled,locked:C,openProvider:A,manage:q}):(0,F.createElement)("p",{className:"gb-pr-muted",role:"status"},h("This sandbox is unavailable."))):(0,F.createElement)(F.Fragment,null,(0,F.createElement)("div",{className:"gb-pr-heading"},(0,F.createElement)("h3",null,h("Sandbox instances")),(0,F.createElement)("div",{className:"gb-pr-actions"},Dt("Refresh",y,{disabled:k}),b.enabled&&b.available&&!r?Dt("Create a sandbox",()=>O("create"),{className:"bt-send bt-soft-sm",disabled:b.creating||b.registryIssue||k}):null)),(0,F.createElement)(Cb,{rows:b.sandboxes,byKind:l,inspect:te=>O("detail",te)}))):(0,F.createElement)(F.Fragment,null,(0,F.createElement)("p",{className:"gb-pr-muted",role:"status"},h("Loading sandboxes\u2026")),f?Dt("Refresh",y):null),a?(0,F.createElement)("div",{className:"gb-pr-actions"},Dt("Back to provider accounts",()=>A(a))):null,m&&I?(0,F.createElement)(jt,{title:h("Delete sandbox"),closeLabel:h("Close"),close:()=>g(!1)},(0,F.createElement)("div",{className:"gb-pr-box"},(0,F.createElement)("p",null,I.name),(0,F.createElement)("p",null,h("Deleting removes the virtual machine and its sign-in data. Shared project files are kept.")),f?(0,F.createElement)("p",{role:"alert",className:"bt-danger"},f):null,(0,F.createElement)("div",{className:"gb-pr-actions"},Dt("Cancel",()=>g(!1)),Dt("Delete sandbox",()=>{q("delete")},{disabled:C,className:"bt-soft bt-soft-sm bt-danger"})))):null)}var R=Le(Pe(),1);var kd=e=>e?.message||String(e);function gt({children:e,...t}){return(0,R.createElement)("button",{type:"button",className:"bt-soft bt-soft-sm",...t},e)}function Sd({value:e,opened:t}){let[n,a]=(0,R.useState)(!1),[o,r]=(0,R.useState)("");return(0,R.createElement)("div",{className:"gb-pr-commands"},(0,R.createElement)("span",{className:"gb-pr-hint",role:"status"},t?"\u5DF2\u6253\u5F00\u5BBF\u4E3B\u7EC8\u7AEF\uFF0C\u8BF7\u5B8C\u6210\u767B\u5F55\u540E\u6838\u9A8C\u8EAB\u4EFD\u3002":"\u5728\u8FD0\u884C Godbot Host \u7684\u4EA4\u4E92\u7EC8\u7AEF\u767B\u5F55"),(0,R.createElement)("code",{"data-account-login-command":!0},e),(0,R.createElement)("div",{className:"gb-pr-actions"},(0,R.createElement)(gt,{onClick:async()=>{try{await navigator.clipboard.writeText(e),a(!0),r("")}catch{r("\u8BF7\u9009\u4E2D\u4E0A\u65B9\u547D\u4EE4\u5E76\u590D\u5236\u3002")}}},n?"\u5DF2\u590D\u5236":"\u590D\u5236\u547D\u4EE4"),o&&(0,R.createElement)("small",{role:"status"},o)))}function Ib({account:e,provider:t,kind:n,change:a,busy:o,readOnly:r,usageProps:s,SignIn:l,route:c,name:i,refresh:u}){let[p,m]=(0,R.useState)(!1),[g,b]=(0,R.useState)(""),[k,f]=(0,R.useState)(null),[w,y]=(0,R.useState)(!1),[x,I]=(0,R.useState)(!1),C=e.local&&typeof l=="function"&&!!c,O=t.defaultAvailable!==!1&&e.id===t.defaultAccountId,A=e.identity??{},z=e.available!==!1,U=A.checkedAt&&new Date(A.checkedAt),q=e.local?"\u672C\u673A":e.slotName,te=mr[A.status]??"\u5C1A\u672A\u6838\u9A8C",K=(le,Re)=>a("provider-account-"+le,{kind:n,accountId:e.id,...Re}),se=(le,Re,oe,be)=>(0,R.createElement)(gt,{"data-account-action":le,disabled:o||r||be,onClick:oe},Re);return(0,R.createElement)("article",{className:"gb-pr-account","data-account-id":e.id??"local","data-account-default":String(O)},(0,R.createElement)("div",{className:"gb-pr-account-head"},(0,R.createElement)("div",{className:"gb-pr-copy"},(0,R.createElement)("strong",null,e.name||q),(0,R.createElement)("small",{"data-account-identity":!0},[te,A.email&&A.email!==e.name&&A.email,e.local&&!z&&"\u672C\u673A\u672A\u68C0\u6D4B\u5230 CLI"].filter(Boolean).join(" \xB7 "))),O?(0,R.createElement)("span",{className:"gb-pr-default"},"\u9ED8\u8BA4\u8D26\u53F7"):se("default","\u8BBE\u4E3A\u9ED8\u8BA4",()=>K("default"),!z)),(0,R.createElement)("div",{className:"gb-pr-actions"},se("check","\u6838\u9A8C\u8EAB\u4EFD",()=>K("check"),!z),A.status!=="signed-in"&&se("login","\u767B\u5F55",async()=>{if(C){f(null),I(!0);return}let le=await K("login",{open:!0});le&&f(le)},!z)),(0,R.createElement)("details",{className:"gb-pr-more"},(0,R.createElement)("summary",{"data-account-action":"more"},"\u66F4\u591A\u64CD\u4F5C"),(0,R.createElement)("div",{className:"gb-pr-extra"},!e.local&&(0,R.createElement)("small",{className:"gb-pr-muted"},["\u9694\u79BB\u73AF\u5883",q,e.id].filter(Boolean).join(" \xB7 ")),U&&!Number.isNaN(U.getTime())&&(0,R.createElement)("small",{className:"gb-pr-muted"},"\u4E0A\u6B21\u6838\u9A8C \xB7 "+U.toLocaleString()),(0,R.createElement)("div",{className:"gb-pr-actions"},se("login-command","\u67E5\u770B\u767B\u5F55\u547D\u4EE4",async()=>{let le=await K("login");le&&f(le)},!z),A.status==="signed-in"&&se("login","\u91CD\u65B0\u767B\u5F55",async()=>{if(C){f(null),I(!0);return}let le=await K("login",{open:!0});le&&f(le)},!z),!p&&se("edit","\u7F16\u8F91\u540D\u79F0",()=>{b(e.customName??""),m(!0)}),!e.local&&!w&&se("remove","\u79FB\u51FA\u8D26\u53F7\u5217\u8868",()=>y(!0))),w&&(0,R.createElement)("div",{className:"gb-pr-extra"},(0,R.createElement)("small",{className:"gb-pr-muted"},"\u4ECE\u6B64\u63D0\u4F9B\u5546\u7684\u8D26\u53F7\u5217\u8868\u79FB\u51FA\u3002\u6C99\u7BB1\u767B\u5F55\u548C\u5DF2\u6709 Bot \u4F1A\u8BDD\u4F1A\u4FDD\u7559\u3002"),(0,R.createElement)("div",{className:"gb-pr-actions"},se("remove-confirm","\u786E\u8BA4\u79FB\u51FA",()=>K("remove")),(0,R.createElement)(gt,{disabled:o,onClick:()=>y(!1)},"\u53D6\u6D88"))),p&&(0,R.createElement)("form",{className:"gb-pr-edit",onSubmit:async le=>{le.preventDefault(),await K("save",{name:g.trim()})&&m(!1)}},(0,R.createElement)("label",null,"\u8D26\u53F7\u540D\u79F0",(0,R.createElement)("input",{className:"bt-input",autoFocus:!0,name:"accountAlias",value:g,maxLength:120,placeholder:e.slotName||e.name,disabled:o,onChange:le=>b(le.target.value)})),(0,R.createElement)("button",{type:"submit",className:"bt-send bt-soft-sm","data-account-action":"save",disabled:o||r},"\u4FDD\u5B58"),(0,R.createElement)(gt,{onClick:()=>m(!1),disabled:o},"\u53D6\u6D88")),e.workspaces?.length>0&&(0,R.createElement)("div",{className:"gb-pr-paths"},(0,R.createElement)("strong",null,"\u5DF2\u6388\u6743\u76EE\u5F55"),e.workspaces.map(le=>(0,R.createElement)("div",{key:le.hostPath},(0,R.createElement)("code",null,le.hostPath),(0,R.createElement)("small",{className:"gb-pr-muted"},le.readOnly?" \xB7 \u53EA\u8BFB":" \xB7 \u8BFB\u5199"),(0,R.createElement)("div",null,(0,R.createElement)("code",{className:"gb-pr-muted"},le.guestPath))))))),(0,R.createElement)($o,{...s,accountId:e.id,disabled:!z||o,readOnly:r,identityKey:[A.status,A.email,A.checkedAt].join("|")}),k?.command&&(0,R.createElement)(Sd,{key:k.command,value:k.command,opened:k.opened}),x&&C&&(0,R.createElement)(l,{route:c,name:i,onDone:()=>{K("check").then(()=>u?.())},onClose:()=>I(!1)}))}function Ab({row:e,change:t,busy:n,readOnly:a,enabled:o,usageProps:r,SignIn:s,refresh:l,openSandboxSettings:c}){let[i,u]=(0,R.useState)(!1),[p,m]=(0,R.useState)(""),[g,b]=(0,R.useState)(""),k=e.accounts.accounts,f=k.filter(C=>!C.removed&&(C.local||C.inUse||C.managed||C.identity?.status==="signed-in")),w=k.filter(C=>!f.includes(C)),y=w.find(C=>C.id===p)??w[0],x=w.filter(C=>!C.removed),I=C=>(0,R.createElement)(Ib,{key:C.id===null?"host":"slot-"+C.id,account:C,provider:e.accounts,kind:e.kind,change:t,busy:n,readOnly:a,usageProps:r,SignIn:s,route:e.route,name:e.name,refresh:l});return(0,R.createElement)("section",{className:"gb-pr-section"},(0,R.createElement)("div",{className:"gb-pr-heading"},(0,R.createElement)("h4",null,"\u8FD0\u884C\u8D26\u53F7"),!a&&(0,R.createElement)(gt,{"data-agent-action":"add-account",disabled:n||i,onClick:()=>{m(w[0]?.id??""),b(""),u(!0)}},"\u6DFB\u52A0\u8D26\u53F7")),i&&(0,R.createElement)("div",{className:"bt-set-card gb-pr-box"},y?(0,R.createElement)("form",{className:"gb-pr-edit",onSubmit:async C=>{C.preventDefault(),await t("provider-account-save",{kind:e.kind,accountId:y.id,name:g.trim()})&&u(!1)}},(0,R.createElement)("label",null,"\u9694\u79BB\u73AF\u5883",(0,R.createElement)("select",{className:"bt-input",name:"accountSlot",value:y.id,onChange:C=>m(C.target.value)},w.map(C=>(0,R.createElement)("option",{key:C.id,value:C.id},C.slotName)))),(0,R.createElement)("label",null,"\u8D26\u53F7\u540D\u79F0",(0,R.createElement)("input",{className:"bt-input",name:"accountAlias",value:g,onChange:C=>b(C.target.value),maxLength:120,placeholder:"\u53EF\u9009"})),(0,R.createElement)("button",{type:"submit",className:"bt-send bt-soft-sm","data-account-action":"save",disabled:n},"\u4FDD\u5B58"),(0,R.createElement)(gt,{onClick:()=>u(!1),disabled:n},"\u53D6\u6D88")):(0,R.createElement)(R.Fragment,null,(0,R.createElement)("small",{className:"gb-pr-muted",role:"status"},o?h("There is no sandbox available for {provider}. Create one in Sandbox settings.",{provider:e.name}):h("Enable sandbox accounts and create an environment in Sandbox settings.")),(0,R.createElement)("div",{className:"gb-pr-actions"},c&&(0,R.createElement)(gt,{"data-agent-action":"sandbox-settings",onClick:()=>c(e.route)},h("Open Sandbox settings")),(0,R.createElement)(gt,{onClick:()=>u(!1)},"\u5173\u95ED")))),e.accounts.defaultAvailable===!1&&(0,R.createElement)("p",{className:"gb-pr-hint",role:"status"},"\u5F53\u524D\u9ED8\u8BA4\u8D26\u53F7\u5DF2\u4E0D\u53EF\u7528\uFF0C\u8BF7\u91CD\u65B0\u9009\u62E9\u9ED8\u8BA4\u8D26\u53F7\u3002"),(0,R.createElement)("div",{className:"bt-set-card"},f.map(I)),x.length>0&&(0,R.createElement)("details",{className:"gb-pr-missing"},(0,R.createElement)("summary",{"data-agent-action":"show-environments"},"\u53EF\u7528\u9694\u79BB\u73AF\u5883\uFF08"+x.length+"\uFF09"),(0,R.createElement)("div",{className:"bt-set-card"},x.map(I))))}function Rb({row:e,AgentLogo:t,AgentForm:n,back:a,section:o,change:r,customAction:s,busy:l,readOnly:c,refresh:i,enabled:u,client:p,consumption:m,period:g,setPeriod:b,usageError:k,SignIn:f,openSandboxSettings:w}){let[y,x]=(0,R.useState)(""),[I,C]=(0,R.useState)(!1),O=typeof f=="function"&&e.signInMethods?.length>0,[A,z]=(0,R.useState)(!1),[U,q]=(0,R.useState)(!1),te=(0,R.useRef)(null);(0,R.useEffect)(()=>{te.current?.focus()},[]);let K=o==="usage"?"\u5168\u90E8\u7528\u91CF":"\u63D0\u4F9B\u5546\u5217\u8868";return(0,R.createElement)("section",{className:"gb-pr-detail","data-provider-detail":e.route,"aria-label":e.name},(0,R.createElement)("button",{type:"button",className:"gb-pr-back",onClick:a,"aria-label":"\u8FD4\u56DE"+K},(0,R.createElement)(wo,{name:"back",size:15}),K),(0,R.createElement)("div",{className:"gb-pr-title"},(0,R.createElement)(t,{route:e.route,name:e.name,size:36}),(0,R.createElement)("h3",{ref:te,tabIndex:-1},e.name)),(0,R.createElement)(Fo,{provider:m,period:g,setPeriod:b,usageError:k}),!e.archived&&(0,R.createElement)("section",{className:"gb-pr-section"},(0,R.createElement)("h4",null,e.custom?"\u81EA\u5B9A\u4E49 ACP":"\u672C\u673A CLI"),(0,R.createElement)("div",{className:"bt-set-card gb-pr-box"},e.custom?(0,R.createElement)(R.Fragment,null,(0,R.createElement)("code",{className:"gb-pr-path"},[e.command,...e.args??[]].join(" ")),A?(0,R.createElement)(n,{initial:e,close:()=>z(!1),submit:se=>s("local-agent-update",{id:e.id,...se})}):(0,R.createElement)("div",{className:"gb-pr-actions"},(0,R.createElement)(gt,{"data-agent-action":"edit-custom",disabled:l||c,onClick:()=>z(!0)},"\u7F16\u8F91"),(0,R.createElement)(gt,{"data-agent-action":"remove-custom",disabled:l||c,onClick:async()=>{if(!U)return q(!0);await r("remove-custom",{id:e.id})&&a()}},U?"\u786E\u8BA4\u79FB\u9664":"\u79FB\u9664"),U&&(0,R.createElement)(gt,{onClick:()=>q(!1)},"\u53D6\u6D88"))):(0,R.createElement)(R.Fragment,null,(0,R.createElement)("div",{className:"gb-pr-inline"},(0,R.createElement)("strong",null,e.installed?"\u5DF2\u68C0\u6D4B\u5230":"\u672A\u68C0\u6D4B\u5230"),e.version&&(0,R.createElement)("span",{className:"gb-pr-muted"},e.version)),(0,R.createElement)("code",{className:"gb-pr-path"},e.path||e.command),!e.installed&&(0,R.createElement)("div",{className:"gb-pr-hint"},"\u5B89\u88C5 CLI \u540E\u5237\u65B0\uFF0C\u5373\u53EF\u5728\u672C\u673A\u4F7F\u7528\u3002 ",(0,R.createElement)("a",{href:fr(e.kind),target:"_blank",rel:"noreferrer"},e.kind?"\u5B89\u88C5\u6307\u5357":"\u67E5\u770B ACP \u5B89\u88C5\u76EE\u5F55")),(0,R.createElement)("div",{className:"gb-pr-actions"},(0,R.createElement)(gt,{"data-agent-action":"refresh",disabled:l,onClick:i},"\u5237\u65B0\u68C0\u6D4B"),!e.accounts&&e.installed&&e.signIn&&e.signedIn!==!0&&(0,R.createElement)(gt,{"data-agent-action":"sign-in",onClick:()=>{O?(x(""),C(!0)):x(e.signIn)}},"\u767B\u5F55")),typeof e.signedIn=="boolean"&&(0,R.createElement)("span",{className:"gb-pr-muted"},e.signedIn?"CLI \u5DF2\u767B\u5F55":"CLI \u672A\u767B\u5F55"),y&&(0,R.createElement)(Sd,{value:y}),I&&O&&(0,R.createElement)(f,{route:e.route,name:e.name,command:e.signIn,onDone:()=>{i()},onClose:()=>C(!1)})))),e.accounts?(0,R.createElement)(Ab,{row:e,change:r,busy:l,readOnly:c,enabled:u,SignIn:f,refresh:i,openSandboxSettings:w,usageProps:{client:p,route:e.route,consumption:m,period:g}}):(0,R.createElement)($o,{client:p,route:e.route,accountId:null,consumption:m,period:g,disabled:!e.installed,readOnly:c}),(0,R.createElement)(Fo,{provider:m,period:g,history:!0,accountList:e.accounts?.accounts??[]}))}function Lb({rows:e,AgentLogo:t,select:n,focusRoute:a}){return(0,R.createElement)("ul",{className:"bt-set-card gb-pr-list"},e.map(o=>{let r=o.accounts,s=r?.defaultAvailable!==!1&&r?.accounts.find(u=>u.id===r.defaultAccountId),l=o.builtin?h("Built-in agent"):s?.id?"\u9996\u9009 \xB7 "+s.name:s?.identity?.email||o.path||(o.custom?o.command:"\u672C\u673A\u672A\u68C0\u6D4B\u5230 CLI"),c=typeof o.signedIn=="boolean"?o.signedIn?"\u672C\u673A\u5DF2\u767B\u5F55":"\u672C\u673A\u672A\u767B\u5F55":"",i=String(o.version??"").replace(/\s*\([^)]*\)\s*$/u,"").trim();return(0,R.createElement)("li",{key:o.route},(0,R.createElement)("button",{type:"button",className:"gb-pr-row","data-provider-route":o.route,ref:u=>{u&&a.current===o.route&&(u.focus(),a.current=null)},onClick:()=>n(o.route)},(0,R.createElement)(t,{route:o.route,name:o.name,size:30}),(0,R.createElement)("span",{className:"gb-pr-copy"},(0,R.createElement)("span",{className:"gb-pr-name"},o.name,i&&(0,R.createElement)("small",{className:"gb-pr-version"},i)),(0,R.createElement)("small",{className:"gb-pr-subtitle",title:l},l)),(0,R.createElement)("span",{className:"gb-pr-row-end"},o.accountCount?o.accountCount+" \u4E2A\u9694\u79BB\u8D26\u53F7":c,(0,R.createElement)("span",{"aria-hidden":!0},"\u203A"))))}))}function Nd({client:e,call:t,builtins:n,AgentLogo:a,AgentForm:o,readOnly:r,SignIn:s,initialSection:l="providers",initialRoute:c="",onNavigate:i,openSandboxSettings:u,builtin:p,builtinSettings:m}){let[g,b]=(0,R.useState)(null),[k,f]=(0,R.useState)(null),[w,y]=(0,R.useState)(!1),[x,I]=(0,R.useState)(""),[C,O]=(0,R.useState)(""),[A,z]=(0,R.useState)(!1),[U,q]=(0,R.useState)(!0),[te,K]=(0,R.useState)("week"),se=!!(p&&c===p.route),le=nl(t,l==="usage"||!!(c&&!se)),Re=(0,R.useRef)(null),oe=(0,R.useRef)(null),be=(0,R.useRef)(0),ze=(0,R.useRef)(!1),ke=(0,R.useRef)(!1),$e=(0,R.useCallback)(async(G=!1)=>{let J=++be.current;q(!0);let[ne,_e]=await Promise.allSettled([t(G?"local-agent-refresh":"local-agents"),e.dispatch({action:"provider-accounts"})]);!ke.current||J!==be.current||(ne.status==="fulfilled"&&b(ne.value),_e.status==="fulfilled"&&f(_e.value),O([ne,_e].filter(De=>De.status==="rejected").map(De=>kd(De.reason)).join(" \xB7 ")),q(!1))},[e,t]);(0,R.useEffect)(()=>{if(se){oe.current?.focus();return}return ke.current=!0,$e(),()=>{ke.current=!1,be.current++}},[$e,se]);async function Oe(G,J){await t(G,J),await $e()}async function Ye(G,J={}){if(!(ze.current||r)){ze.current=!0,z(!0),O("");try{if(G==="remove-custom")return await Oe("local-agent-remove",J),!0;let ne=await e.dispatch({action:G,...J});return ke.current?(G==="provider-account-login"||(++be.current,f(ne),q(!1),window.dispatchEvent(new Event(un))),ne):void 0}catch(ne){ke.current&&O(kd(ne))}finally{ze.current=!1,ke.current&&z(!1)}}}let fe=gr(n,g,k),Se=le.usage?.providers?.find(G=>G.route===c),Fe=tl(c,fe,Se),P=x.trim().toLowerCase(),S=(p?[{...p,builtin:!0},...fe]:fe).filter(G=>[G.name,G.route,G.command].some(J=>J?.toLowerCase().includes(P))),N=S.filter(G=>G.builtin||G.installed||G.isolated||G.custom||G.kind),M=S.filter(G=>!N.includes(G)),_=G=>i(l,G),Z=()=>{Re.current=c,_("")},ce=()=>$e(!0),we=G=>(0,R.createElement)(Lb,{rows:G,AgentLogo:a,select:_,focusRoute:Re});return(0,R.createElement)("div",{className:"gb-providers","data-godbot-provider-agents":!0},(0,R.createElement)("style",null,Vn),se?(0,R.createElement)("section",{className:"gb-pr-detail","data-provider-detail":p.route,"aria-label":p.name},(0,R.createElement)("button",{type:"button",className:"gb-pr-back",onClick:Z,"aria-label":h("Back to local agents")},(0,R.createElement)(wo,{name:"back",size:15}),h("Local agents")),(0,R.createElement)("div",{className:"gb-pr-title"},(0,R.createElement)(a,{route:p.route,name:p.name,size:36}),(0,R.createElement)("h3",{ref:oe,tabIndex:-1},p.name)),m()):(0,R.createElement)(R.Fragment,null,C&&(0,R.createElement)("div",{role:"alert",className:"bt-error"},C," ",(0,R.createElement)(gt,{onClick:()=>$e(),disabled:U},"\u91CD\u8BD5")),!Fe&&(0,R.createElement)("div",{className:"gb-pr-periods",role:"group","aria-label":"\u672C\u5730 Agent \u89C6\u56FE"},["providers","usage"].map(G=>(0,R.createElement)("button",{key:G,type:"button","data-agent-action":G,"aria-pressed":l===G,onClick:()=>i(G,"")},G==="usage"?"\u7528\u91CF":"\u63D0\u4F9B\u5546"))),Fe?(0,R.createElement)(Rb,{key:c,row:Fe,AgentLogo:a,AgentForm:o,back:Z,section:l,change:Ye,customAction:Oe,busy:A||U,readOnly:r,refresh:ce,SignIn:s,enabled:k?.enabled,client:e,consumption:Se,period:te,setPeriod:K,usageError:le.error,openSandboxSettings:u}):l==="usage"?(0,R.createElement)(ol,{rows:fe,usage:le,period:te,setPeriod:K,select:_,client:e,readOnly:r,AgentLogo:a,focusRoute:Re}):(0,R.createElement)(R.Fragment,null,(0,R.createElement)("div",{className:"gb-pr-heading"},(0,R.createElement)("h3",null,"\u672C\u5730 Agent"),(0,R.createElement)("div",{className:"gb-pr-actions"},(0,R.createElement)(gt,{"data-agent-action":"refresh",onClick:ce,disabled:U||A},U?"\u6B63\u5728\u68C0\u6D4B\u2026":"\u5237\u65B0"),!r&&g?.available!==!1&&(0,R.createElement)(gt,{"data-agent-action":"add-custom",onClick:()=>y(!0),disabled:w||A},"\u6DFB\u52A0\u81EA\u5B9A\u4E49 Agent"))),w&&(0,R.createElement)("div",{className:"bt-set-card gb-pr-box"},(0,R.createElement)(o,{close:()=>y(!1),submit:G=>Oe("local-agent-add",G)})),(0,R.createElement)("div",{className:"gb-pr-toolbar"},(0,R.createElement)("input",{type:"search",className:"bt-input",placeholder:"\u641C\u7D22\u63D0\u4F9B\u5546","aria-label":"\u641C\u7D22\u63D0\u4F9B\u5546",value:x,onChange:G=>I(G.target.value)})),!g&&U?(0,R.createElement)("p",{className:"gb-pr-muted",role:"status"},"\u6B63\u5728\u8BFB\u53D6\u672C\u673A Agent\u2026"):(0,R.createElement)(R.Fragment,null,g?.available===!1&&(0,R.createElement)("p",{className:"gb-pr-muted"},"\u5F53\u524D DSH \u65E0\u6CD5\u6CE8\u518C\u672C\u5730 Agent \u8DEF\u7531\u3002"),N.length>0&&we(N),M.length>0&&(P?we(M):(0,R.createElement)("details",{className:"gb-pr-missing"},(0,R.createElement)("summary",null,"\u5176\u4ED6\u5185\u7F6E\u63D0\u4F9B\u5546\uFF08"+M.length+"\uFF09"),we(M))),!S.length&&(0,R.createElement)("p",{className:"gb-pr-muted"},"\u6CA1\u6709\u5339\u914D\u7684\u63D0\u4F9B\u5546\u3002")))))}var Ot=Le(Pe(),1);function Cd(e,t,n){let[a,o]=(0,Ot.useState)([]),[r,s]=(0,Ot.useState)(!1),[l,c]=(0,Ot.useState)(!1),i=(0,Ot.useRef)(0),u=(0,Ot.useCallback)(async(p=!1)=>{let m=++i.current;c(!0);let[g,b]=await Promise.allSettled([t(p?"local-agent-refresh":"local-agents"),n.dispatch({action:"provider-accounts"})]);m===i.current&&(o(hr(g.value,b.value)),c(!1),s(!0))},[t,n]);return(0,Ot.useEffect)(()=>{if(!e)return;let p=()=>{u()};return p(),window.addEventListener("godbot:sandbox-settings-changed",p),()=>{i.current++,window.removeEventListener("godbot:sandbox-settings-changed",p)}},[e,u]),{agents:a,known:r,scanning:l,refresh:()=>u(!0)}}var Td=`
.gb-sandbox-binding{display:grid;gap:10px;min-width:0}
.gb-sandbox-binding h3{margin:0;color:var(--bt-ink);font-size:14px}
.gb-sandbox-fields{display:grid;gap:9px;min-width:0}
.gb-sandbox-fields .gb-field,.gb-sandbox-binding>.gb-field{display:grid;gap:5px;min-width:0;font-size:13px}
.gb-sandbox-fields select,.gb-sandbox-binding select{box-sizing:border-box;width:100%;min-width:0;min-height:32px;color:var(--bt-ink);background:var(--bt-main);border:1px solid var(--bt-line-2);border-radius:7px;padding:4px 7px;font:inherit}
.gb-sandbox-binding{padding:12px;border:1px solid var(--bt-line-2);border-radius:10px}
.gb-sandbox-binding>button{justify-self:start}
`;var ct=Le(Pe(),1);function Ed({bot:e,roster:t,actions:n,useLocalAgents:a,runModeNotes:o,avatarAfter:r,AgentLogo:s}){let{agents:l,known:c,scanning:i}=a(!0,n),[u,p]=(0,ct.useState)(""),[m,g]=(0,ct.useState)(""),[b,k]=(0,ct.useState)(!1),[f,w]=(0,ct.useState)(""),{traits:y,reset:x,onPickEffort:I,onPickOption:C}=ds();if(!c)return(0,ct.createElement)("p",{className:"bt-model-choice-provider",role:"status"},"\u6B63\u5728\u68C0\u67E5\u672C\u673A Agent CLI\u2026");if(!l.length)return null;let O=l.find(q=>q.route===u),A=q=>(t.models??[]).find(te=>te.ref===q+"/default")?.name||"CLI \u9ED8\u8BA4\u6A21\u578B",z=q=>{q!==m&&x(),g(q)};async function U(){if(!(!O||O.disabled||i||b)){k(!0),w("");try{await n.godbot.changeProvider(e,O,m,n,r,y)}catch(q){w(q?.message||String(q))}finally{k(!1)}}}return(0,ct.createElement)("section",{className:"bt-model-chips","aria-label":"\u4F7F\u7528\u672C\u673A Agent"},(0,ct.createElement)("div",{className:"bt-model-choice-group"},(0,ct.createElement)("div",{className:"bt-model-choice-provider"},"\u4F7F\u7528\u672C\u673A Agent"),(0,ct.createElement)("div",{className:"bt-model-choice-chips"},l.map(q=>(0,ct.createElement)("button",{key:q.route,type:"button",className:"bt-model-chip",disabled:b||i||q.disabled,title:q.reason||q.accountLabel,"aria-pressed":u===q.route,onClick:()=>{p(q.route),z(q.route+"/default"),w("")}},(0,ct.createElement)(s,{route:q.route,name:q.name,size:18}),q.name," \xB7 ",q.reason||q.accountLabel||A(q.route),q.signedIn===!1?" \xB7 \u672A\u767B\u5F55":null))),O&&(0,ct.createElement)("div",{className:"bt-runmode-confirm"},!O.accountId&&!e.accountProfileId?(0,ct.createElement)(us,{bot:{id:e.id,name:e.name,model:m,...y},roster:t,actions:n,wide:!0,inline:!0,onPick:z,onPickEffort:I,onPickOption:C}):null,(0,ct.createElement)("ul",{className:"bt-runmode-notes"},o({bot:e,roster:t,target:m,agent:O}).map(q=>(0,ct.createElement)("li",{key:q},q))),(0,ct.createElement)("button",{type:"button",className:"bt-send",disabled:b,onClick:U},b?"\u6B63\u5728\u4FDD\u5B58\u2026":"\u4F7F\u7528 "+O.name)),f&&(0,ct.createElement)("p",{role:"alert",className:"bt-model-error"},f)))}var nt=Le(Pe(),1),Ob={ready:"\u5DF2\u8FDE\u63A5",connecting:"\u8FDE\u63A5\u4E2D",error:"\u8FDE\u63A5\u5931\u8D25",pending:"\u7B49\u5F85\u6388\u6743"};function Id({client:e,bot:t,sessionId:n}){let[a,o]=(0,nt.useState)(!1),[r,s]=(0,nt.useState)(null),[l,c]=(0,nt.useState)("");return(0,nt.useEffect)(()=>{if(!a)return;let i=!0,u,p=async()=>{try{let m=await e.dispatch({action:"connector.tools",botId:t.id,sessionId:n});i&&(s(m),c(""))}catch(m){i&&(s(null),c(m.message))}i&&(u=setTimeout(p,3e3))};return p(),()=>{i=!1,clearTimeout(u)}},[e,t.id,n,a]),(0,nt.createElement)("details",{className:"bt-drawer-model",onToggle:i=>o(i.currentTarget.open)},(0,nt.createElement)("summary",{className:"bt-section-title"},"\u8FDE\u63A5\u5668\u5DE5\u5177"),l&&(0,nt.createElement)("p",{role:"alert",className:"gb-error"},l),a&&!r&&!l&&(0,nt.createElement)("p",{role:"status"},"\u6B63\u5728\u8BFB\u53D6\u5DE5\u5177\u76EE\u5F55\u2026"),r&&(0,nt.createElement)("div",null,(0,nt.createElement)("p",null,"\u540E\u7AEF ",r.route||"\u7B49\u5F85\u9009\u62E9\u6A21\u578B"),!r.rows.length&&(0,nt.createElement)("p",null,"\u5C1A\u672A\u8FDE\u63A5\u5E94\u7528\u3002"),r.rows.map(Pb)))}function Pb(e){let t=e.tools.map(n=>{let a=n.reason||(n.listed?"\u6700\u8FD1\u76EE\u5F55\u5DF2\u5217\u51FA":"\u5C1A\u672A\u5728\u5F53\u524D\u76EE\u5F55\u4E2D\u89C2\u6D4B\u5230"),o=n.result&&(0,nt.createElement)("small",null," \xB7 \u6700\u8FD1\u8C03\u7528",n.result.error?"\u5931\u8D25":"\u6210\u529F"," ",new Date(n.result.at).toLocaleTimeString());return(0,nt.createElement)("li",{key:n.name},(0,nt.createElement)("code",null,n.name)," \xB7 ",a,o)});return(0,nt.createElement)("section",{key:e.id},(0,nt.createElement)("strong",null,e.name," \xB7 ",e.enabled?Ob[e.state]??e.state:"\u8BE5\u6210\u5458\u5DF2\u505C\u7528",e.readOnly?" \xB7 \u53EA\u8BFB":""),t.length?(0,nt.createElement)("ul",null,t):(0,nt.createElement)("p",null,"\u6682\u65E0\u5DF2\u6302\u8F7D\u5DE5\u5177\u3002"))}var pe=Le(Pe(),1);var Bb=2e3,Mb=1600,Db=24,Ad=`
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
`;function _b({since:e}){let[t,n]=(0,pe.useState)(Date.now);return(0,pe.useEffect)(()=>{let a=setInterval(()=>n(Date.now()),1e3);return()=>clearInterval(a)},[]),Number.isFinite(e)?(0,pe.createElement)("span",{className:"gb-background-clock",title:new Date(e).toLocaleString()},h("Running for {time}",{time:Ir(Math.max(1e3,t-e))})):null}function jb({text:e,label:t}){let[n,a]=(0,pe.useState)(!1);return(0,pe.useEffect)(()=>{if(!n)return;let o=setTimeout(()=>a(!1),Mb);return()=>clearTimeout(o)},[n]),(0,pe.createElement)("button",{type:"button",className:"gb-background-action",onClick:()=>{bi(e).then(()=>a(!0),()=>{})}},n?h("Copied"):t)}function zb({actions:e,sessionId:t,task:n,open:a}){let[o,r]=(0,pe.useState)(a),[s,l]=(0,pe.useState)({}),[c,i]=(0,pe.useState)(0),u=(0,pe.useRef)(null),p=(0,pe.useRef)(!0);(0,pe.useEffect)(()=>{if(!o)return;let g=0,b=new AbortController,k=async()=>{try{let f=await e.backgroundOutput(t,n.id,b.signal);l({answer:f})}catch(f){if(b.signal.aborted)return;l(w=>({answer:w.answer,failed:f?.message||h("Could not read the output")}));return}b.signal.aborted||(g=setTimeout(k,Bb))};return k(),()=>{b.abort(),clearTimeout(g)}},[o,t,n.id,c]),(0,pe.useLayoutEffect)(()=>{let g=u.current;g&&p.current&&(g.scrollTop=g.scrollHeight)},[s.answer?.output]);let m=s.answer;return(0,pe.createElement)("details",{className:"gb-background-output",open:o,onToggle:g=>r(g.currentTarget.open)},(0,pe.createElement)("summary",null,h("Recent output")),o&&(m===void 0&&!s.failed?(0,pe.createElement)("p",{className:"gb-background-note",role:"status"},h("Loading\u2026")):(0,pe.createElement)("div",{className:"gb-background-section"},m!==void 0&&(0,pe.createElement)("pre",{ref:u,className:"gb-execution-code",tabIndex:0,"data-gb-background-output":n.id,onScroll:g=>{let b=g.currentTarget;p.current=b.scrollHeight-b.scrollTop-b.clientHeight<Db}},m.output===""?h("No output yet"):m.output),m?.truncated&&(0,pe.createElement)("p",{className:"gb-background-note"},h("Showing the last {size} of {total}",{size:Mo(m.shownBytes),total:Mo(m.totalBytes)})),s.failed&&(0,pe.createElement)("p",{className:"gb-background-error",role:"alert"},s.failed," ",(0,pe.createElement)("button",{type:"button",className:"gb-background-action",onClick:()=>i(g=>g+1)},h("Retry"))))))}function $b({actions:e,sessionId:t,task:n}){let[a,o]=(0,pe.useState)("idle"),[r,s]=(0,pe.useState)(""),l=async()=>{o("stopping"),s("");try{await e.stopBackgroundTask(t,n.id)}catch(c){s(c?.message||h("Could not stop the task")),o("idle")}};return(0,pe.createElement)("div",{className:"gb-background-stop"},a==="confirm"&&(0,pe.createElement)("p",null,h("Stopping ends the command. The Bot is told and may reply.")),a==="idle"&&(0,pe.createElement)("button",{type:"button",className:"gb-background-action","data-danger":"","data-gb-background-stop":n.id,onClick:()=>o("confirm")},h("Stop task")),a==="confirm"&&(0,pe.createElement)("button",{type:"button",className:"gb-background-action","data-danger":"","data-gb-background-confirm":n.id,onClick:l},h("Confirm stop")),a==="confirm"&&(0,pe.createElement)("button",{type:"button",className:"gb-background-action",onClick:()=>o("idle")},h("Cancel")),a==="stopping"&&(0,pe.createElement)("button",{type:"button",className:"gb-background-action",disabled:!0},h("Stopping\u2026")),r&&(0,pe.createElement)("p",{className:"gb-background-error",role:"alert"},r))}function Fb({actions:e,sessionId:t,task:n,outputOpen:a,readOnly:o}){let r=zs(n.kind,h),s=$s(n,h);return(0,pe.createElement)("li",{className:"gb-background-task","data-kind":n.kind,"data-gb-background-task":n.id},(0,pe.createElement)("div",{className:"gb-background-head"},(0,pe.createElement)("span",{className:"gb-background-kind"},r),(0,pe.createElement)("span",{className:"gb-background-title"},s),n.agent&&(0,pe.createElement)("span",{className:"gb-background-agent"},n.agent),(0,pe.createElement)(_b,{since:n.since})),n.command&&(0,pe.createElement)("section",{className:"gb-background-section"},(0,pe.createElement)("header",null,(0,pe.createElement)("h4",null,h("Command")),(0,pe.createElement)(jb,{text:n.command,label:h("Copy command")})),(0,pe.createElement)("pre",{className:"gb-execution-code",tabIndex:0,"data-gb-background-command":n.id},n.command)),n.output&&(0,pe.createElement)(zb,{actions:e,sessionId:t,task:n,open:a}),n.stop&&!o&&(0,pe.createElement)($b,{key:n.id,actions:e,sessionId:t,task:n}))}function Rd({sessionId:e,useWork:t,readOnly:n,actions:a}){let o=t(l=>JSON.stringify(l.background?.[e]??[])),r=(0,pe.useMemo)(()=>js({background:{[e]:JSON.parse(o)}},e),[o,e]),s=r.length===1;return(0,pe.createElement)(jt,{title:h("Background tasks"),close:a.closeBackgroundTasks,closeLabel:h("Close"),wide:!0},(0,pe.createElement)("div",{className:"gb-background","data-gb-background-tasks":e},(0,pe.createElement)("p",{className:"gb-background-note",role:"status"},r.length===0?h("All background tasks have ended"):h("Replies when done")),r.length>0&&(0,pe.createElement)("ul",{className:"gb-background-list"},r.map(l=>(0,pe.createElement)(Fb,{key:l.id,actions:a,sessionId:e,task:l,outputOpen:s,readOnly:n})))))}var rt=Le(Pe(),1);function Ub({source:e,retry:t,navigation:n}){let a=(0,rt.useSyncExternalStore)(e.subscribe,e.read,e.read),o=(0,rt.useId)();if(!a)return null;let r=a.mode==="starting";return(0,rt.createElement)("div",{className:"gb-theme gb-runtime","data-godbot-runtime":a.mode},(0,rt.createElement)("dialog",{open:!0,className:"gb-modal","aria-labelledby":o,"aria-busy":r||void 0},(0,rt.createElement)("header",{className:"gb-modal-head"},(0,rt.createElement)("img",{className:"gb-runtime-mark",src:Ba,alt:""}),(0,rt.createElement)("h2",{id:o},"Godbot \u56E2\u961F")),(0,rt.createElement)("div",{className:"gb-modal-body"},r?(0,rt.createElement)("p",{className:"gb-runtime-lead",role:"status"},(0,rt.createElement)("span",{className:"gb-runtime-spin","aria-hidden":!0}),"\u6B63\u5728\u8FDE\u63A5\u56E2\u961F\u5DE5\u4F5C\u53F0\u2026"):(0,rt.createElement)("p",{className:"gb-runtime-lead"},"\u56E2\u961F\u5DE5\u4F5C\u53F0\u6682\u65F6\u65E0\u6CD5\u6253\u5F00"),r?a.message&&(0,rt.createElement)("small",null,a.message):(0,rt.createElement)("p",{className:"gb-modal-note",role:"alert"},a.message||"\u6CA1\u6709\u6536\u5230 Godbot Host \u7684\u8FD0\u884C\u72B6\u6001\u3002"),(0,rt.createElement)("div",{className:"gb-modal-actions"},(0,rt.createElement)("button",{type:"button",onClick:n.back},"\u8FD4\u56DE dsh"),!r&&(0,rt.createElement)("button",{type:"button",className:"gb-modal-primary",onClick:t},"\u91CD\u65B0\u8FDE\u63A5")))))}function Ld(e,t,n,a){let o={mode:"starting"},r=!0,s,l,c=0,i=new Set,u={read:()=>o,subscribe(b){return i.add(b),()=>i.delete(b)}};function p(b){o=b;for(let k of i)k()}let m=e.slots.inject("shell.overlay",()=>e.slots.register({name:"shell.overlay",id:"godbot-runtime",order:100},()=>(0,rt.createElement)(Ub,{source:u,navigation:n,retry:g})));async function g(){clearTimeout(s),l?.(),l=void 0;let b=++c;p({mode:"starting"});try{let k=await t.snapshot();if(!r||b!==c)return;let f=k.workspaceRuntime??{mode:"unavailable",message:"\u5F53\u524D Godbot Host \u5C1A\u672A\u63D0\u4F9B\u56E2\u961F\u8FD0\u884C\u72B6\u6001\u3002"};f.mode==="embedded"?l=a(w=>{r&&p(w?{mode:"unavailable",message:w.message}:null)}):(p(f),f.mode==="starting"&&(s=setTimeout(g,1300)))}catch(k){r&&b===c&&p({mode:"unavailable",message:k.message||String(k)})}}return g(),()=>{r=!1,clearTimeout(s),l?.(),m(),i.clear()}}function Od(e,t){let n=!0;return(a,o)=>{let r=l=>l&&(a.byId[l]||a.roomsById[l]||a.agentOf[l]);if(!n)return o??a.mainBotId;n=!1;let s=a.byId[e];return s?s.sessionId??s.id??e:[e,o,t].find(r)??a.mainBotId}}var qe=Le(Pe(),1);var je=Le(Pe(),1);var Pd={dailyTokens:"\u6BCF\u65E5 token",monthlyTokens:"\u6BCF\u6708 token",dailyUsd:"\u6BCF\u65E5\u4F30\u7B97\u7F8E\u5143",monthlyUsd:"\u6BCF\u6708\u4F30\u7B97\u7F8E\u5143"};function Bd({client:e,bots:t,models:n}){let[a,o]=(0,je.useState)("profile"),[r,s]=(0,je.useState)(null),[l,c]=(0,je.useState)(""),[i,u]=(0,je.useState)(!1);async function p(g,b){u(!0),c("");try{let k=await e.dispatch({action:b?"budget.configure":"budget.view",subject:g,settings:b});s(k),o(g)}catch(k){c(k.message)}finally{u(!1)}}(0,je.useEffect)(()=>{p("profile")},[e]);let m=r?.settings;return(0,je.createElement)("div",{className:"gb-card"},(0,je.createElement)("form",{className:"gb-form",onSubmit:g=>{g.preventDefault(),p(new FormData(g.currentTarget).get("subject"))}},Ue("\u9002\u7528\u8303\u56F4",(0,je.createElement)("select",{name:"subject",defaultValue:a,required:!0},(0,je.createElement)("option",{value:"profile"},"\u6574\u4E2A profile"),t.map(g=>(0,je.createElement)("option",{key:g.id,value:g.id},g.name)))),(0,je.createElement)("button",{disabled:i},"\u67E5\u770B\u7528\u91CF\u4E0E\u8BBE\u7F6E")),l&&(0,je.createElement)("p",{role:"alert",className:"gb-error"},l),m&&(0,je.createElement)("form",{key:r.subject+"-"+JSON.stringify(m),className:"gb-form",onSubmit:g=>{g.preventDefault();try{let b=new FormData(g.currentTarget),k={stops:b.get("stops")};for(let w of Object.keys(Pd))b.get(w)&&(k[w]=Number(b.get(w)));a==="profile"&&(k.rates=JSON.parse(b.get("rates")||"{}"));let f=n.find(w=>w.provider+"/"+w.model===b.get("backup"));f&&(k.backup={provider:f.provider,model:f.model}),p(a,k)}catch(b){c(b.message)}}},(0,je.createElement)("p",null,"UTC \u4ECA\u65E5 "+r.daily.tokens+" token \xB7 \u672C\u6708 "+r.monthly.tokens+" token \xB7 \u5DF2\u5B9A\u4EF7\u90E8\u5206\u7EA6 $"+r.monthly.estimatedUsd.toFixed(4)),(0,je.createElement)("p",null,"\u672C\u6708\u672A\u5B9A\u4EF7 "+r.monthly.unpricedCalls+" \u6B21\uFF0C\u672A\u62A5\u544A\u7528\u91CF "+r.monthly.unreported+" \u8F6E\u3002"),...(r.deferred??[]).map(g=>(0,je.createElement)("p",{key:g.id},g.status==="unknown"?"\u6295\u9012\u7ED3\u679C\u5F85\u6838\u5BF9 \xB7 "+g.sessionId:"\u5DF2\u6682\u7F13 \xB7 "+g.sessionId+" \xB7 "+g.limit+" \xB7 "+new Date(g.resetsAt).toLocaleString())),...(r.fallback??[]).map(g=>(0,je.createElement)("p",{key:g.from},g.active?g.from+" \u989D\u5EA6\u5DF2\u7528\u5C3D\uFF0C\u6B63\u5728\u4F7F\u7528 "+g.backup+"\u3002\u4E0B\u6B21\u5C1D\u8BD5\u539F\u6A21\u578B "+new Date(g.until).toLocaleString():g.recoveredAt?"\u5DF2\u6062\u590D "+g.from+" \xB7 "+new Date(g.recoveredAt).toLocaleString():"\u7B49\u5F85\u4E0B\u4E00\u6B21\u8C03\u7528\u6838\u5BF9 "+g.from)),...Object.entries(Pd).map(([g,b])=>(0,je.createElement)("label",{key:g,className:"gb-field"},b,(0,je.createElement)("input",{name:g,type:"number",min:0,step:g.endsWith("Usd")?"any":"1",defaultValue:m[g]??"",placeholder:"\u65E0\u9650\u5236"}))),Ue("\u8FBE\u5230\u4E0A\u9650\u65F6\u6682\u505C",(0,je.createElement)("select",{name:"stops",defaultValue:m.stops??"unattended"},(0,je.createElement)("option",{value:"unattended"},"\u65E0\u4EBA\u503C\u5B88\u7684\u65B0\u4EFB\u52A1"),(0,je.createElement)("option",{value:"all"},"\u6240\u6709\u65B0\u4EFB\u52A1"))),a==="profile"?Ue("\u6A21\u578B\u4F30\u4EF7\uFF08\u6BCF\u767E\u4E07 token \u7F8E\u5143\uFF09",(0,je.createElement)("textarea",{name:"rates",defaultValue:JSON.stringify(m.rates??{},null,2),placeholder:'{"provider/model":{"input":1,"output":2}}'})):Ue("\u786E\u8BA4\u6A21\u578B\u989D\u5EA6\u8017\u5C3D\u65F6\u4F7F\u7528",(0,je.createElement)("select",{name:"backup",defaultValue:m.backup?m.backup.provider+"/"+m.backup.model:""},(0,je.createElement)("option",{value:""},"\u7B49\u5F85\u539F\u6A21\u578B\u6062\u590D"),...n.filter(g=>!g.provider.startsWith("local-")).map(g=>{let b=g.provider+"/"+g.model;return(0,je.createElement)("option",{key:b,value:b},b)}))),(0,je.createElement)("button",{disabled:i},"\u4FDD\u5B58\u7528\u91CF\u7B56\u7565")))}var Me=Le(Pe(),1);function Md({client:e,team:t}){let[n,a]=(0,Me.useState)(null),[o,r]=(0,Me.useState)(null),[s,l]=(0,Me.useState)(""),[c,i]=(0,Me.useState)(!1),u=(b,k={})=>e.dispatch({action:"automation."+b,teamId:t.id,...k}),p=async()=>a(await u("list")),m=async(b,k)=>{i(!0),l(""),r(null);try{let f=await u(b,k);f.token&&r(f),await p()}catch(f){l(f.message)}finally{i(!1)}},g=(b,k,...f)=>(0,Me.createElement)("form",{className:"gb-form",onSubmit:w=>{w.preventDefault(),c||m(b,k(new FormData(w.currentTarget)))}},...f);return(0,Me.createElement)("details",{className:"gb-card",onToggle:b=>{b.currentTarget.open?p().catch(k=>l(k.message)):r(null)}},(0,Me.createElement)("summary",null,"CI \u51ED\u636E"),(s||n?.listenError)&&(0,Me.createElement)("p",{role:"alert",className:"gb-error"},s||n.listenError),n?.url&&(0,Me.createElement)("p",null,"GODBOT_URL ",(0,Me.createElement)("code",null,n.url)),g("grant",b=>({label:b.get("name"),scopes:b.getAll("scope"),targetId:b.get("targetId")}),Ue("\u51ED\u636E\u540D\u79F0",(0,Me.createElement)("input",{name:"name",required:!0})),Ue("\u51ED\u636E\u6267\u884C\u76EE\u6807",(0,Me.createElement)("select",{name:"targetId"},(0,Me.createElement)("option",{value:""},"\u5DE5\u4F5C\u533A\u4EFB\u52A1\u548C\u5DE5\u4F5C\u6D41"),...(n?.targets??[]).map(b=>(0,Me.createElement)("option",{key:b.id,value:b.id},(b.id.startsWith("room/")?"\u7FA4\u804A \xB7 ":"Bot \xB7 ")+b.name)))),vt(...[["run","\u6D3E\u5DE5"],["inspect","\u67E5\u770B\u4E0E\u7B49\u5F85"],["export","\u5BFC\u51FA\u8BC1\u636E"]].map(([b,k])=>(0,Me.createElement)("label",{key:b},(0,Me.createElement)("input",{type:"checkbox",name:"scope",value:b,defaultChecked:!0}),k))),(0,Me.createElement)("button",{type:"submit",disabled:c},"\u7B7E\u53D1\u51ED\u636E")),...(n?.grants??[]).filter(b=>!b.revoked).map(b=>(0,Me.createElement)("div",{key:b.id,className:"gb-row"},(0,Me.createElement)("span",null,b.label+" \xB7 "+b.scopes.join(", ")),Be("\u64A4\u9500",()=>{m("revoke",{id:b.id})},{disabled:c}))),...(n?.reviews??[]).map(b=>(0,Me.createElement)("section",{key:b.taskId},(0,Me.createElement)("h4",null,b.title+" \xB7 "+b.targetId+" \xB7 R"+b.revision),(0,Me.createElement)("pre",null,b.evidence),g("fullReview",k=>({runId:b.runId,taskId:b.taskId,revision:b.revision,...Object.fromEntries(k)}),Ue("\u5904\u7406\u51B3\u5B9A",(0,Me.createElement)("select",{name:"decision"},(0,Me.createElement)("option",{value:"accept"},"\u9A8C\u6536\u672C\u9879\u7ED3\u679C"),(0,Me.createElement)("option",{value:"rework"},"\u9000\u56DE\u5E76\u91CD\u65B0\u6267\u884C\u6574\u6B21\u4EFB\u52A1"))),Ue("\u9A8C\u6536\u610F\u89C1",(0,Me.createElement)("input",{name:"evidence",required:!0})),(0,Me.createElement)("button",{type:"submit",disabled:c},"\u63D0\u4EA4\u9A8C\u6536")))),Be("\u5237\u65B0 CI \u72B6\u6001",()=>{p().catch(b=>l(b.message))}),o&&(0,Me.createElement)("div",{role:"status"},(0,Me.createElement)("p",null,"\u5C06\u4EE5\u4E0B\u51ED\u636E\u4FDD\u5B58\u5230 GODBOT_TOKEN_FILE\u3002\u4EC5\u663E\u793A\u4E00\u6B21\u3002"),(0,Me.createElement)("code",null,o.url),(0,Me.createElement)("pre",{"data-sensitive":!0},o.token),Be("\u5DF2\u4FDD\u5B58",()=>r(null))))}var V=Le(Pe(),1);var Ze=Le(Pe(),1);function io(e,t){if(typeof e!="string"||!e.trim())throw new Error(t+" is required");return e.trim()}function qb(e,t){if(!Array.isArray(e.nodes)||!e.nodes.length)throw new Error("A workflow needs at least one node");if(!Array.isArray(e.edges))throw new Error("Workflow edges must be an array");let n=new Map,a=new Map,o=e.nodes.map(c=>{let i=io(c?.id,"Node ID");if(n.has(i))throw new Error("Duplicate workflow node ID");if(n.set(i,[]),a.set(i,[]),!t.has(c.ownerId))throw new Error("Workflow node owner does not belong to this team");let u=c.join??"all";if(!["all","any"].includes(u))throw new Error("Workflow join must be all or any");return{id:i,ownerId:c.ownerId,title:io(c.title,"Node title"),criteria:io(c.criteria,"Acceptance criteria"),join:u}}),r=e.edges.map(c=>{if(!c||!n.has(c.to)||!a.has(c.from))throw new Error("Workflow edge references an unknown node");if(c.from===c.to)throw new Error("A workflow node cannot depend on itself");let i=n.get(c.to);if(i.some(b=>b.from===c.from))throw new Error("Duplicate workflow edge");let{from:u,to:p,when:m}=c;if(!["accepted","contains","not-contains"].includes(m))throw new Error("Unknown workflow edge condition");if(m!=="accepted"&&(typeof c.value!="string"||!c.value.trim()))throw new Error("A text condition needs a value");let g=m==="accepted"?{from:u,to:p,when:m}:{from:u,to:p,when:m,value:c.value};return i.push(g),a.get(u).push(p),g}),s=new Map(o.map(c=>[c.id,n.get(c.id).length])),l=o.filter(c=>!s.get(c.id)).map(c=>c.id);for(let c of l)for(let i of a.get(c))s.set(i,s.get(i)-1),s.get(i)||l.push(i);if(l.length!==o.length)throw new Error("Workflow dependencies contain a cycle");return{name:io(e.name,"Workflow name"),nodes:o,edges:r,incoming:n,order:l}}function Dd(e,t){let{name:n,nodes:a,edges:o}=qb(e,t);return{name:n,nodes:a,edges:o}}var _d="godbot-workflows/v1";function pa(e,t,n=a=>a){return{name:n(e.name),nodes:e.nodes.map(({id:a,title:o,criteria:r,ownerId:s,join:l})=>{let c=t.get(s);if(!c)throw new Error("\u8BF7\u9009\u62E9\u6BCF\u4E2A\u5DE5\u4F5C\u6D41\u8282\u70B9\u7684\u8D1F\u8D23\u4EBA\u3002");return{id:a,title:n(o),criteria:n(r),ownerId:c,join:l}}),edges:e.edges.map(({from:a,to:o,when:r,value:s})=>r==="accepted"?{from:a,to:o,when:r}:{from:a,to:o,when:r,value:n(s)})}}function jd(e,t){let n=new Set(e.nodes.map(r=>r.ownerId)),a=new Map,o=[];for(let r of t){if(!n.has(r.id))continue;let s="bot-"+o.length;a.set(r.id,s),o.push({ref:s,name:r.name})}return{format:_d,bots:o,workflows:[pa(e,a)]}}function zd(e){let t=JSON.parse(e);if(![_d,"godbot-team/v1"].includes(t?.format))throw new Error("\u8BF7\u9009\u62E9 Godbot \u5DE5\u4F5C\u6D41\u6216\u56E2\u961F\u6A21\u677F\u6587\u4EF6\u3002");if(!Array.isArray(t.bots)||!t.bots.length||t.bots.length>256)throw new Error("\u6A21\u677F\u7F3A\u5C11\u6709\u6548\u7684\u6210\u5458\u6E05\u5355\u3002");let n=new Set,a=t.bots.map(({ref:o,name:r})=>{if(typeof o!="string"||!/^[a-z][a-z0-9-]{0,45}$/.test(o)||n.has(o)||typeof r!="string"||!r.trim())throw new Error("\u6A21\u677F\u5305\u542B\u91CD\u590D\u6216\u65E0\u6548\u7684\u6210\u5458\u3002");return n.add(o),{ref:o,name:r}});if(!Array.isArray(t.workflows)||!t.workflows.length||t.workflows.length>100)throw new Error("\u8BF7\u9009\u62E9\u5305\u542B\u5DE5\u4F5C\u6D41\u7684\u6A21\u677F\u6587\u4EF6\u3002");return{bots:a,workflows:t.workflows.map(o=>Dd(o,n))}}function Wb(e,t){let n=jd(e,t),a=URL.createObjectURL(new Blob([JSON.stringify(n,null,2)],{type:"application/json"})),o=document.createElement("a");o.href=a,o.download="godbot-workflow.json",o.click(),setTimeout(()=>URL.revokeObjectURL(a),1e3)}function $d({teamId:e,bots:t,workflow:n,client:a,onImported:o}){let[r,s]=(0,Ze.useState)(null),[l,c]=(0,Ze.useState)(0),[i,u]=(0,Ze.useState)(new Map),[p,m]=(0,Ze.useState)(""),[g,b]=(0,Ze.useState)(!1),k=(0,Ze.useRef)(0),f=(0,Ze.useRef)(!1),w=(0,Ze.useRef)(null);(0,Ze.useEffect)(()=>()=>{k.current++},[e]);let y=r?.workflows[l],x=new Set(y?.nodes.map(A=>A.ownerId)),I=r?.bots.filter(A=>x.has(A.ref))??[];async function C(A){let z=++k.current;if(m(""),s(null),!!A)try{if(A.size>4e6)throw new Error("\u6A21\u677F\u6587\u4EF6\u8D85\u8FC7 4 MB\u3002");let U=zd(await A.text());if(z!==k.current)return;s(U),c(0),u(new Map(U.bots.map(q=>[q.ref,t.find(te=>te.name===q.name)?.id??""]))),w.current=null}catch(U){z===k.current&&m(U.message)}}async function O(){if(f.current)return;let A=k.current;f.current=!0,b(!0),m("");try{let z=pa(y,i),U=JSON.stringify([e,z]);w.current?.key!==U&&(w.current={key:U,id:crypto.randomUUID()});let q=await a.dispatch({action:"workflow.save",teamId:e,...z,requestId:w.current.id});if(A!==k.current)return;await o(q),A===k.current&&s(null)}catch(z){A===k.current&&m(z.message)}finally{f.current=!1,A===k.current&&b(!1)}}return(0,Ze.createElement)("div",{className:"gb-stack"},vt(n&&Be("\u5BFC\u51FA\u5DE5\u4F5C\u6D41\u6A21\u677F",()=>{try{Wb(n,t),m("")}catch(A){m(A.message)}}),(0,Ze.createElement)("label",{className:"gb-workflow-file"},"\u5BFC\u5165\u5DE5\u4F5C\u6D41\u6A21\u677F",(0,Ze.createElement)("input",{type:"file",accept:".json,application/json",disabled:g,onChange:A=>{let z=A.target.files[0];A.target.value="",C(z)}}))),y&&(0,Ze.createElement)("section",{className:"gb-card gb-form","aria-label":"\u5DE5\u4F5C\u6D41\u6A21\u677F\u9884\u89C8"},(0,Ze.createElement)("h3",null,"\u5BFC\u5165\u5DE5\u4F5C\u6D41"),r.workflows.length>1?Ue("\u9009\u62E9\u6A21\u677F\u4E2D\u7684\u5DE5\u4F5C\u6D41",(0,Ze.createElement)("select",{value:l,disabled:g,onChange:A=>c(Number(A.target.value))},r.workflows.map((A,z)=>Tt(String(z),A.name)))):(0,Ze.createElement)("strong",null,y.name),(0,Ze.createElement)("p",null,y.nodes.length+" \u4E2A\u8282\u70B9 \xB7 "+y.edges.length+" \u6761\u8FDE\u7EBF"),I.map(A=>(0,Ze.createElement)("label",{key:A.ref,className:"gb-field"},(0,Ze.createElement)("span",null,A.name+" \u5BF9\u5E94\u7684 Bot"),(0,Ze.createElement)("select",{value:i.get(A.ref)??"",disabled:g,onChange:z=>{let U=z.target.value;u(q=>new Map(q).set(A.ref,U))}},Tt("","\u9009\u62E9\u8D1F\u8D23 Bot"),t.map(z=>Tt(z.id,z.name))))),vt(Be("\u4FDD\u5B58\u5BFC\u5165\u7684\u5DE5\u4F5C\u6D41",O,{className:"gb-primary",disabled:g||I.some(A=>!i.get(A.ref))}),Be("\u53D6\u6D88\u5BFC\u5165",()=>{s(null),m("")},{disabled:g}))),p&&(0,Ze.createElement)("p",{role:"alert",className:"gb-error"},p))}var Fd=`.gb-workflows { margin-block-end: 14px; }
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
`;var ga={accepted:"\u9A8C\u6536\u901A\u8FC7",contains:"\u9A8C\u6536\u8BC1\u636E\u5305\u542B","not-contains":"\u9A8C\u6536\u8BC1\u636E\u4E0D\u5305\u542B"},Vb={all:"\u5168\u90E8\u6761\u4EF6\u6EE1\u8DB3",any:"\u4EFB\u4E00\u6761\u4EF6\u6EE1\u8DB3"},co={pending:"\u5F85\u6D3E\u5DE5",skipped:"\u5DF2\u8DF3\u8FC7","needs-review":"\u5F85\u9A8C\u6536",running:"\u8FD0\u884C\u4E2D",completed:"\u5DF2\u5B8C\u6210"},pn=()=>({from:"",to:"",when:"accepted",value:""}),uo=156,In=58,An=72,ba=34,lo=24;function Hb(e,t){let n=new Map(e.map(p=>[p.id,[]])),a=new Map(e.map(p=>[p.id,0])),o=new Map(e.map(p=>[p.id,0]));for(let p of t)n.get(p.from).push(p.to),a.set(p.to,a.get(p.to)+1);let r=e.filter(p=>!a.get(p.id)).map(p=>p.id);for(let p of r)for(let m of n.get(p))o.set(m,Math.max(o.get(m),o.get(p)+1)),a.set(m,a.get(m)-1),a.get(m)||r.push(m);let s=[];for(let p of e)(s[o.get(p.id)]??=[]).push(p);let l=Math.max(1,...s.map(p=>p.length)),c=new Map;for(let p of t)o.get(p.to)>o.get(p.from)+1&&c.set(p,14+c.size*12);let i=lo+c.size*12,u=new Map;return s.forEach((p,m)=>{p.forEach((g,b)=>u.set(g.id,{x:lo+m*(uo+An),y:i+(b+(l-p.length)/2)*(In+ba)}))}),{positions:u,lanes:c,width:lo*2+Math.max(1,s.length)*(uo+An)-An,height:lo+i+l*(In+ba)-ba}}function Kb(e,t,n){if(!e.some(o=>o.id===n.from)||!e.some(o=>o.id===n.to))return"\u8BF7\u9009\u62E9\u8FDE\u7EBF\u7684\u8D77\u70B9\u548C\u7EC8\u70B9\u3002";if(n.from===n.to)return"\u8D77\u70B9\u548C\u7EC8\u70B9\u4E0D\u80FD\u662F\u540C\u4E00\u8282\u70B9\u3002";if(t.some(o=>o.from===n.from&&o.to===n.to))return"\u8FD9\u4E24\u4E2A\u8282\u70B9\u4E4B\u95F4\u5DF2\u6709\u8FDE\u7EBF\u3002";if(n.when!=="accepted"&&!n.value.trim())return"\u8BF7\u8F93\u5165\u8981\u5339\u914D\u7684\u9A8C\u6536\u8BC1\u636E\u6587\u672C\u3002";let a=new Set([n.to]);for(let o of a){if(o===n.from)return"\u6B64\u8FDE\u7EBF\u4F1A\u5F62\u6210\u5FAA\u73AF\uFF0C\u8BF7\u66F4\u6362\u8282\u70B9\u3002";for(let r of t)r.from===o&&a.add(r.to)}return""}function Ud({nodes:e,edges:t,bots:n,selected:a,picking:o,onNode:r,onEdge:s,disabled:l,execution:c}){let{positions:i,lanes:u,width:p,height:m}=(0,V.useMemo)(()=>Hb(e,t),[e,t]),g="gb-arrow-"+(0,V.useId)().replace(/[^a-zA-Z0-9_-]/g,"");return e.length?(0,V.createElement)("div",{className:"gb-flow-scroll",role:"group","aria-label":c?"\u672C\u6B21\u8FD0\u884C\u7684\u8282\u70B9\u56FE":"\u5DE5\u4F5C\u6D41\u8282\u70B9\u56FE",tabIndex:0},(0,V.createElement)("div",{className:"gb-flow-canvas",style:{width:p,height:m}},(0,V.createElement)("svg",{className:"gb-flow-wires",width:p,height:m,"aria-hidden":!0},(0,V.createElement)("defs",null,(0,V.createElement)("marker",{id:g,markerWidth:8,markerHeight:8,refX:7,refY:4,orient:"auto"},(0,V.createElement)("path",{d:"M0,0 L8,4 L0,8 z",fill:"var(--bt-ink-2)"}))),t.map((b,k)=>{let f=i.get(b.from),w=i.get(b.to),y=f.x+uo,x=f.y+In/2,I=w.x-3,C=w.y+In/2,O=u.get(b),A=O===void 0?`M ${y} ${x} C ${y+An/2} ${x}, ${I-An/2} ${C}, ${I} ${C}`:`M ${y} ${x} H ${y+12} V ${O} H ${I-12} V ${C} H ${I}`;return(0,V.createElement)("g",{key:b.from+"/"+b.to},(0,V.createElement)("path",{d:A,fill:"none",stroke:"var(--bt-ink-2)",strokeWidth:1.7,strokeDasharray:b.when==="accepted"?void 0:"5 4",markerEnd:"url(#"+g+")"}),(0,V.createElement)("path",{d:A,fill:"none",stroke:"transparent",strokeWidth:14,className:"gb-flow-hit",style:c?{cursor:"default"}:void 0,onClick:()=>{l||s?.(k)}},(0,V.createElement)("title",null,ga[b.when]+(b.value?" \xB7 "+b.value:""))))})),e.map(b=>{let k=i.get(b.id),f=c?.get(b.id),w=b.title||"\u672A\u547D\u540D\u8282\u70B9",y=c?co[f?.status]||wn(f?.status):n.find(x=>x.id===b.ownerId)?.name??"\u5F85\u6307\u5B9A\u8D1F\u8D23\u4EBA";return Be((0,V.createElement)("span",null,(0,V.createElement)("strong",null,w),(0,V.createElement)("small",null,y)),()=>r(b.id),{key:b.id,className:"gb-flow-node",style:{left:k.x,top:k.y,width:uo,height:In},"aria-label":c?"\u67E5\u770B\u8282\u70B9\u4EFB\u52A1 "+w+" \xB7 "+y:(o?"\u8FDE\u63A5\u5230 ":"\u9009\u62E9\u8282\u70B9 ")+w,"aria-pressed":c?void 0:a===b.id,"data-run-status":f?.status,disabled:l||o===b.id||c&&!f?.taskId})}))):Yt("\u6DFB\u52A0\u7B2C\u4E00\u4E2A\u8282\u70B9\uFF0C\u6307\u5B9A\u8D1F\u8D23 Bot\u548C\u9A8C\u6536\u6807\u51C6\u3002")}function Jb({runs:e,workflow:t,tasks:n,onTask:a,activeId:o,onSelect:r}){let s=e.filter(u=>u.workflowId===t.id),l=s.find(u=>u.id===o)??s[0],c=new Set(n.map(u=>u.id)),i=new Map(l?.nodes.map(u=>[u.nodeId,{status:u.status,taskId:c.has(u.taskId)?u.taskId:null}]));return(0,V.createElement)("section",{className:"gb-stack gb-flow-history","aria-label":"\u5DE5\u4F5C\u6D41\u8FD0\u884C\u8BB0\u5F55"},(0,V.createElement)("h3",null,"\u8FD0\u884C\u8BB0\u5F55"),s.length?(0,V.createElement)(V.Fragment,null,Ue("\u9009\u62E9\u8FD0\u884C\u8BB0\u5F55",(0,V.createElement)("select",{value:l.id,onChange:u=>r(u.target.value)},s.map(u=>Tt(u.id,(Hn(u.createdAt)||u.id.slice(0,8))+" \xB7 v"+u.workflowRevision+" \xB7 "+(co[u.status]||wn(u.status)))))),(0,V.createElement)("div",{key:"details",className:"gb-stack"},vt(Uo(l.status,co[l.status]||wn(l.status)),(0,V.createElement)("small",null,l.id)),l.definition&&(0,V.createElement)("details",{className:"gb-flow-run-graph"},(0,V.createElement)("summary",null,"\u672C\u6B21\u8FD0\u884C\u7684\u6D41\u7A0B\u56FE"),(0,V.createElement)("small",null,l.name+" \xB7 v"+l.workflowRevision),(0,V.createElement)(Ud,{nodes:l.definition.nodes,edges:l.definition.edges,execution:i,onNode:u=>a(i.get(u).taskId)})),(0,V.createElement)("ul",{className:"gb-flow-run-nodes"},l.nodes.map(u=>{let p=n.find(g=>g.id===u.taskId),m=u.title||p?.title||t.nodes.find(g=>g.id===u.nodeId)?.title||u.nodeId;return(0,V.createElement)("li",{key:u.nodeId},(0,V.createElement)("span",null,m),Uo(u.status,co[u.status]||wn(u.status)),u.taskId&&Be("\u67E5\u770B\u4EFB\u52A1",()=>a(u.taskId),{"aria-label":"\u67E5\u770B\u4EFB\u52A1 "+m,disabled:!p}))})))):Yt("\u8FD9\u4E2A\u5DE5\u4F5C\u6D41\u8FD8\u6CA1\u6709\u8FD0\u884C\u8BB0\u5F55\u3002"))}function qd({workspace:e,bots:t,tasks:n,client:a,refresh:o,readOnly:r,onTask:s,focusWorkflowId:l,focusRunId:c,onLocate:i}){let[u,p]=(0,V.useState)(null),[m,g]=(0,V.useState)(null),[b,k]=(0,V.useState)(!1),[f,w]=(0,V.useState)(""),[y,x]=(0,V.useState)(pn),[I,C]=(0,V.useState)(null),[O,A]=(0,V.useState)(""),[z,U]=(0,V.useState)(null),[q,te]=(0,V.useState)(!1),[K,se]=(0,V.useState)(""),[le,Re]=(0,V.useState)(""),[oe,be]=(0,V.useState)(""),[ze,ke]=(0,V.useState)(c??""),[$e,Oe]=(0,V.useState)(0),[Ye]=(0,V.useState)(()=>{try{return $t(window.sessionStorage)}catch{return $t()}}),fe=(0,V.useRef)(!1),Se=(0,V.useRef)(!1),Fe=(0,V.useRef)(0),P=(0,V.useRef)(!1),E=e.id;(0,V.useEffect)(()=>(fe.current=!0,()=>{fe.current=!1}),[]),(0,V.useEffect)(()=>{let $=!0,he;async function Xe(){let ot=Fe.current;try{let et=await a.dispatch({action:"workflow.list",teamId:E});if(!$||ot!==Fe.current)return;p(et),g(At=>At??et.workflows.find(pt=>pt.id===l)??et.workflows[0]??null),Re("")}catch(et){$&&ot===Fe.current&&Re(et.message||String(et))}finally{$&&(he=setTimeout(Xe,document.hidden?3e4:3500))}}return Xe(),()=>{$=!1,clearTimeout(he)}},[a,E,$e,l]);let S=u?.workflows.find($=>$.id===m?.id),N=b?m:S??m??u?.workflows[0],M=N?.nodes.find($=>$.id===f)??N?.nodes[0],_=q||r;function Z(){Fe.current++,Oe($=>$+1)}P.current=b&&(m.id||m.name||m.nodes.length);function ce($){w($?.nodes[0]?.id??""),x(pn()),C(null),A(""),U(null),se(""),be(""),ke("")}function we($){let he=$?u.workflows.find(Xe=>Xe.id===$):{name:"",nodes:[],edges:[]};g(he),k(!$),ce(he),$&&i?.($)}function G($){if(b&&(m.id||m.name||m.nodes.length))return U({id:$});we($)}function J($){_||(k(!0),g({...N,...$}),se(""),be(""))}function ne(){let $="node-"+crypto.randomUUID(),he={id:$,title:"\u8282\u70B9 "+(N.nodes.length+1),ownerId:t.find(Xe=>Xe.id===e.leadId)?.id??t[0]?.id??"",criteria:"",join:"all"};J({nodes:[...N.nodes,he]}),w($),A("")}function _e($){J({nodes:N.nodes.map(he=>he.id===M.id?{...he,...$}:he)})}function De(){let $=N.nodes.filter(he=>he.id!==M.id);J({nodes:$,edges:N.edges.filter(he=>he.from!==M.id&&he.to!==M.id)}),w($[0]?.id??""),j()}function j(){x(pn()),C(null),A("")}function ae($){b||J({});let he=N.edges[$];x({...pn(),...he}),C($),A(""),se("")}function Ae($){O?(x({...pn(),from:O,to:$}),A(""),se("")):w($)}function We(){let $=N.edges.filter((pt,xt)=>xt!==I),he=Kb(N.nodes,$,y);if(he)return se(he);let{from:Xe,to:ot,when:et}=y,At={from:Xe,to:ot,when:et,...et==="accepted"?{}:{value:y.value.trim()}};J({edges:I===null?[...$,At]:N.edges.map((pt,xt)=>xt===I?At:pt)}),j()}async function Zt($,he,Xe){if(!Se.current){Se.current=!0,te(!0),be(""),se("");try{let ot={action:$,teamId:E,...he},et=await Ye.begin(ot),At=await a.dispatch({...ot,requestId:et.id});if(Ye.complete(et),!fe.current)return;Xe(At),Z(),o()}catch(ot){fe.current&&(se(ot.message||String(ot)),Z())}finally{Se.current=!1,fe.current&&te(!1)}}}function bo(){if(!N.name.trim())return se("\u8BF7\u8F93\u5165\u5DE5\u4F5C\u6D41\u540D\u79F0\u3002");if(!N.nodes.length)return se("\u8BF7\u81F3\u5C11\u6DFB\u52A0\u4E00\u4E2A\u8282\u70B9\u3002");let $=N.nodes.find(pt=>!pt.title.trim()||!pt.criteria.trim()||!t.some(xt=>xt.id===pt.ownerId));if($)return w($.id),se("\u8BF7\u586B\u5199\u6240\u9009\u8282\u70B9\u7684\u540D\u79F0\u3001\u8D1F\u8D23\u4EBA\u548C\u9A8C\u6536\u6807\u51C6\u3002");if(y.from||y.to||I!==null)return se("\u8BF7\u5148\u5E94\u7528\u6216\u53D6\u6D88\u6B63\u5728\u7F16\u8F91\u7684\u8FDE\u7EBF\u3002");let{id:he,revision:Xe,name:ot,nodes:et,edges:At}=N;Zt("workflow.save",{...he?{id:he,expectedRevision:Xe}:{},name:ot.trim(),nodes:et,edges:At},pt=>{g(pt),p(xt=>({workflows:[pt,...(xt?.workflows??[]).filter(Pt=>Pt.id!==pt.id)],runs:xt?.runs??[]})),k(!1),be("\u5DF2\u4FDD\u5B58\u5DE5\u4F5C\u6D41 v"+pt.revision),i?.(pt.id)})}function go(){let{id:$,revision:he}=N;Zt("workflow.run",{id:$,expectedRevision:he},Xe=>{p(ot=>({workflows:ot.workflows,runs:[Xe,...ot.runs.filter(et=>et.id!==Xe.id)]})),ke(Xe.id),be("\u5DF2\u542F\u52A8\u5DE5\u4F5C\u6D41 v"+he),i?.($,Xe.id)})}function en($){p(he=>({workflows:[$,...(he?.workflows??[]).filter(Xe=>Xe.id!==$.id)],runs:he?.runs??[]})),P.current||Se.current?U({id:$.id}):(g($),k(!1),ce($),i?.($.id)),Z()}let St={disabled:_},tn=()=>[Tt("","\u8BF7\u9009\u62E9"),...N.nodes.map($=>Tt($.id,$.title||"\u672A\u547D\u540D\u8282\u70B9"))],Ln=b&&S&&S.revision!==N.revision;function mt($,he){b||J({}),x({...y,[$]:he}),se(""),A("")}return(0,V.createElement)("section",{className:"gb-section gb-stack gb-workflows","aria-label":"\u5DE5\u4F5C\u6D41"},(0,V.createElement)("style",null,Fd),(0,V.createElement)("div",{className:"gb-sectionhead"},(0,V.createElement)("h2",null,"\u5DE5\u4F5C\u6D41"),vt(Be("\u65B0\u5EFA\u5DE5\u4F5C\u6D41",()=>G(""),{disabled:_||!u||!t.length}),N?.id&&Be("\u8FD0\u884C\u5DE5\u4F5C\u6D41",go,{className:"gb-primary",disabled:_||b||!!y.from||!!y.to}))),(0,V.createElement)("fieldset",{className:"gb-flow-files",disabled:_},(0,V.createElement)($d,{teamId:E,bots:t,workflow:u?.workflows.find($=>$.id===N?.id),client:a,onImported:en})),le&&(0,V.createElement)("div",{className:"gb-alert",role:"alert"},le," ",Be("\u91CD\u65B0\u52A0\u8F7D",Z)),!u&&!le&&Yt("\u6B63\u5728\u8BFB\u53D6\u5DE5\u4F5C\u6D41\u2026"),u&&!N&&Yt(t.length?"\u8FD8\u6CA1\u6709\u4FDD\u5B58\u7684\u5DE5\u4F5C\u6D41\u3002":"\u5728 Bot \u8BBE\u7F6E\u4E2D\u521B\u5EFA Bot \u540E\u5373\u53EF\u5206\u914D\u5DE5\u4F5C\u6D41\u8282\u70B9\u3002"),u?.workflows.length>0&&Ue("\u9009\u62E9\u5DE5\u4F5C\u6D41",(0,V.createElement)("select",{value:N?.id||"",disabled:q,onChange:$=>G($.target.value)},!N?.id&&Tt("","\u65B0\u5DE5\u4F5C\u6D41"),u.workflows.map($=>Tt($.id,$.name)))),z&&(0,V.createElement)("div",{className:"gb-alert",role:"alert"},"\u653E\u5F03\u672A\u4FDD\u5B58\u7684\u66F4\u6539\uFF1F",vt(Be("\u653E\u5F03\u66F4\u6539",()=>we(z.id)),Be("\u7EE7\u7EED\u7F16\u8F91",()=>U(null)))),N&&(0,V.createElement)("div",{className:"gb-stack"},Ue("\u5DE5\u4F5C\u6D41\u540D\u79F0",(0,V.createElement)("input",{...St,value:N.name,onChange:$=>J({name:$.target.value})})),(0,V.createElement)("div",{className:"gb-sectionhead"},(0,V.createElement)("h3",null,"\u8282\u70B9\u4E0E\u8FDE\u7EBF"),Be("\u6DFB\u52A0\u8282\u70B9",ne,{disabled:_||!t.length})),O&&vt((0,V.createElement)("p",{role:"status"},"\u8BF7\u9009\u62E9\u8FDE\u7EBF\u7684\u7EC8\u70B9\u8282\u70B9\u3002"),Be("\u53D6\u6D88\u9009\u62E9",j)),(0,V.createElement)(Ud,{nodes:N.nodes,edges:N.edges,selected:M?.id,bots:t,picking:O,onNode:Ae,onEdge:ae,disabled:q}),M&&(0,V.createElement)("div",{className:"gb-flow-panel"},Ue("\u8282\u70B9\u540D\u79F0",(0,V.createElement)("input",{...St,value:M.title,onChange:$=>_e({title:$.target.value})})),Ue("\u8D1F\u8D23\u4EBA",(0,V.createElement)("select",{...St,value:M.ownerId,onChange:$=>_e({ownerId:$.target.value})},t.map($=>Tt($.id,$.name)))),Ue("\u9A8C\u6536\u6807\u51C6",(0,V.createElement)("textarea",{...St,value:M.criteria,rows:2,onChange:$=>_e({criteria:$.target.value})})),Ue("\u6C47\u5408\u6761\u4EF6",(0,V.createElement)("select",{...St,value:M.join??"all",onChange:$=>_e({join:$.target.value})},Object.entries(Vb).map(([$,he])=>Tt($,he)))),vt(Be("\u4ECE\u6B64\u8282\u70B9\u8FDE\u7EBF",()=>{b||J({}),j(),A(M.id),x({...pn(),from:M.id})},{disabled:_||N.nodes.length<2}),Be("\u5220\u9664\u8282\u70B9",De,{disabled:_,className:"gb-danger"}))),N.nodes.length>1&&(0,V.createElement)("div",{className:"gb-stack gb-flow-links"},(0,V.createElement)("h3",null,"\u8FDE\u7EBF"),N.edges.length>0&&(0,V.createElement)("ul",{className:"gb-flow-edge-list"},N.edges.map(($,he)=>{let Xe=ot=>N.nodes.find(et=>et.id===ot)?.title||"\u672A\u547D\u540D\u8282\u70B9";return(0,V.createElement)("li",{key:$.from+"/"+$.to},Be(Xe($.from)+" \u2192 "+Xe($.to)+" \xB7 "+ga[$.when]+($.value?" "+$.value:""),()=>ae(he),{disabled:_,"aria-pressed":I===he}))})),(0,V.createElement)("div",{className:"gb-flow-panel"},Ue("\u8D77\u70B9",(0,V.createElement)("select",{...St,value:y.from,onChange:$=>mt("from",$.target.value)},tn())),Ue("\u7EC8\u70B9",(0,V.createElement)("select",{...St,value:y.to,onChange:$=>mt("to",$.target.value)},tn())),Ue("\u8FDE\u7EBF\u6761\u4EF6",(0,V.createElement)("select",{...St,value:y.when,onChange:$=>mt("when",$.target.value)},Object.entries(ga).map(([$,he])=>Tt($,he)))),y.when!=="accepted"&&Ue("\u5339\u914D\u6587\u672C",(0,V.createElement)("input",{...St,value:y.value,onChange:$=>mt("value",$.target.value)})),vt(Be(I===null?"\u6DFB\u52A0\u8FDE\u7EBF":"\u66F4\u65B0\u8FDE\u7EBF",We,{disabled:_||!y.from||!y.to}),I!==null&&Be("\u5220\u9664\u8FDE\u7EBF",()=>{J({edges:N.edges.filter(($,he)=>he!==I)}),j()},{disabled:_}),(I!==null||y.from||y.to)&&Be("\u53D6\u6D88\u8FDE\u7EBF\u7F16\u8F91",j,{disabled:q})))),Ln&&(0,V.createElement)("div",{className:"gb-alert",role:"alert"},"\u5DE5\u4F5C\u6D41\u5DF2\u88AB\u66F4\u65B0\u3002",Be("\u8F7D\u5165\u6700\u65B0\u7248\u672C",()=>G(S.id))),K&&(0,V.createElement)("p",{className:"gb-alert",role:"alert"},K),oe&&(0,V.createElement)("p",{role:"status"},oe),b&&vt(Be("\u4FDD\u5B58\u5DE5\u4F5C\u6D41",bo,{className:"gb-primary",disabled:_||Ln}),N.id&&Be("\u64A4\u9500\u66F4\u6539",()=>we(N.id),{disabled:q})),N.id&&!b&&(0,V.createElement)("details",null,(0,V.createElement)("summary",null,"\u4ECE CI \u8FD0\u884C \xB7 v"+N.revision),(0,V.createElement)("code",{className:"gb-flow-command"},"godbot run --workflow "+N.id+" --revision "+N.revision+" --wait")),N.id&&(0,V.createElement)(Jb,{key:N.id,runs:u?.runs??[],workflow:N,tasks:n,activeId:ze,onTask:s,onSelect:$=>{ke($),i?.(N.id,$)}})))}var Je=Le(Pe(),1);var Yb={none:"\u672A\u5171\u4EAB",view:"\u67E5\u770B",chat:"\u804A\u5929\u548C\u4E0A\u4F20",manage:"\u7BA1\u7406\u4E0E\u5BA1\u6279"};function Wd({team:e,client:t}){let[n,a]=(0,Je.useState)(null),[o,r]=(0,Je.useState)(""),[s,l]=(0,Je.useState)(""),[c,i]=(0,Je.useState)(!1),u=(b,k={})=>t.dispatch({action:"automation.people."+b,teamId:e.id,...k});async function p(){a(await u("list"))}async function m(b,k){i(!0),l(""),r("");try{let f=await u(b,k);f.url&&r(f.url),await p()}catch(f){l(f.message)}finally{i(!1)}}let g=b=>(0,Je.createElement)("form",{key:b.id+JSON.stringify(b.permissions),className:"gb-form",onSubmit:k=>{k.preventDefault();let f=new FormData(k.currentTarget),w=[...f].filter(([y,x])=>y!=="oidcEmail"&&x!=="none");m("permissions",{id:b.id,revision:b.revision??0,permissions:Object.fromEntries(w),...n.sso?{oidcEmail:f.get("oidcEmail")}:{}})}},(0,Je.createElement)("h4",null,b.name),...n.resources.map(k=>Ue(k.name+" \xB7 "+{native:"\u539F\u751F",bot:"Bot",room:"\u7FA4"}[k.kind],(0,Je.createElement)("select",{name:k.id,defaultValue:b.permissions[k.id]||"none"},...Object.entries(Yb).map(([f,w])=>(0,Je.createElement)("option",{key:f,value:f},w))))),(0,Je.createElement)("button",{type:"submit",disabled:c},"\u4FDD\u5B58\u6743\u9650"),n.sso&&Ue("\u7EC4\u7EC7\u8D26\u53F7\u90AE\u7BB1",(0,Je.createElement)("input",{type:"email",name:"oidcEmail",defaultValue:b.oidcEmail??""})),Be("\u751F\u6210\u65B0\u8BBE\u5907\u9080\u8BF7",()=>{m("invite",{id:b.id})},{disabled:c}),Be("\u64A4\u9500\u8BE5\u7528\u6237",()=>{m("revoke",{id:b.id})},{disabled:c}));return(0,Je.createElement)("details",{className:"gb-card",onToggle:b=>{b.currentTarget.open?p().catch(k=>l(k.message)):r("")}},(0,Je.createElement)("summary",null,"\u591A\u4EBA\u5171\u4EAB\u4E0E\u5BA1\u8BA1"),(0,Je.createElement)("p",null,"\u6309\u4EBA\u9009\u62E9\u53EF\u89C1\u4F1A\u8BDD\u3002\u5171\u4EAB\u540E\uFF0C\u8BE5\u4F1A\u8BDD\u5DF2\u6709\u7684\u6D88\u606F\u3001\u4EFB\u52A1\u8BC1\u636E\u548C\u9644\u4EF6\u4E5F\u53EF\u8BFB\u53D6\u3002"),s&&(0,Je.createElement)("p",{role:"alert",className:"gb-error"},s),(0,Je.createElement)("form",{className:"gb-form",onSubmit:b=>{b.preventDefault();let k=new FormData(b.currentTarget);m("invite",{name:k.get("name"),email:k.get("email")})}},Ue("\u7528\u6237\u540D\u79F0",(0,Je.createElement)("input",{name:"name",required:!0,maxLength:100})),n?.sso&&Ue("\u7EC4\u7EC7\u8D26\u53F7\u90AE\u7BB1",(0,Je.createElement)("input",{name:"email",type:"email",placeholder:"\u53EF\u9009"})),(0,Je.createElement)("button",{type:"submit",disabled:c},"\u521B\u5EFA\u4E2A\u4EBA\u9080\u8BF7")),o&&(0,Je.createElement)("div",{role:"status","data-sensitive":!0},(0,Je.createElement)("p",null,"\u4E2A\u4EBA\u9080\u8BF7\u53EF\u7528\u4E00\u6B21\uFF0C15 \u5206\u949F\u5185\u6709\u6548\u3002"),(0,Je.createElement)("code",null,o)),...(n?.people??[]).filter(b=>!b.revoked).map(g),!!n?.audit.length&&(0,Je.createElement)("details",null,(0,Je.createElement)("summary",null,"\u64CD\u4F5C\u8BB0\u5F55"),(0,Je.createElement)("ul",null,...n.audit.map(b=>(0,Je.createElement)("li",{key:b.id},b.createdAt+" \xB7 "+(n.people.find(k=>k.id===b.actor)?.name??b.actor)+" \xB7 "+b.action+(b.resource?" \xB7 "+b.resource:""))))))}function Qb(e){let[t,n]=(0,qe.useState)(null),[a,o]=(0,qe.useState)(""),[r,s]=(0,qe.useState)(null),[l]=(0,qe.useState)(()=>{try{return $t(window.sessionStorage)}catch{return $t()}}),[c,i]=(0,qe.useState)([]),u=(0,qe.useRef)(0),p=(0,qe.useRef)(new Set),m=(0,qe.useRef)(!1),g=(0,qe.useCallback)(async()=>{let k=++u.current;try{let f=await e.dispatch({action:"team-workspace.management"});if(!f?.workspace?.id||!Array.isArray(f.bots)||!Array.isArray(f.tasks))throw new Error("\u5C1A\u672A\u53D6\u5F97 Bot \u56E2\u961F\u7684\u4EFB\u52A1\u677F\u3002");m.current&&k===u.current&&(n(f),o(""))}catch(f){m.current&&k===u.current&&o(f.message||String(f))}},[e]);(0,qe.useEffect)(()=>{m.current=!0;let k,f=!1,w=async()=>{await g(),f||(k=setTimeout(w,document.hidden?8e3:1300))},y=()=>{document.hidden||g()};return w(),document.addEventListener("visibilitychange",y),()=>{m.current=!1,f=!0,u.current++,clearTimeout(k),document.removeEventListener("visibilitychange",y)}},[g]);let b=async(k,f)=>{let w=`${k.action}/${k.taskId??k.id??k.ownerId??""}`;if(p.current.has(w))return{ok:!1};p.current.add(w),i([...p.current]),s(null);let y;try{let x=await l.begin(k);y=await e.dispatch({...k,requestId:x.id}),l.complete(x)}catch(x){return m.current&&s({message:x.message||String(x),retry:()=>b(k,f)}),{ok:!1}}finally{m.current&&await g(),p.current.delete(w),m.current&&i([...p.current])}return m.current&&f?.(y),{ok:!0,value:y}};return{data:t,refresh:g,run:b,offline:a,error:r,clearError:()=>s(null),pending:c.length>0}}function Gd({client:e,actions:t,page:n,focus:a,readOnly:o}){let{data:r,run:s,refresh:l,pending:c,error:i,offline:u,clearError:p}=Qb(e),m=r?.workspace,g=r?.bots??[],b=!!(o||r?.readOnly),k=w=>t.openWorkBoard({taskId:w});function f(w){t.closeSettings(),t.openSession(w.id)}return(0,qe.createElement)("div",{className:"gb-task-settings gb-stack"},(0,qe.createElement)("div",{className:"gb-row gb-task-toolbar"},n==="tasks"&&(0,qe.createElement)("button",{type:"button",className:"bt-soft bt-soft-sm",onClick:()=>t.openWorkBoard(a?.taskId?{taskId:a.taskId}:{})},"\u6253\u5F00\u5DE5\u4F5C\u770B\u677F"),(0,qe.createElement)("button",{type:"button",className:"bt-soft bt-soft-sm",onClick:l},"\u5237\u65B0"),n==="tasks"&&!b&&(0,qe.createElement)("button",{type:"button",className:"bt-send bt-soft-sm",onClick:()=>t.openSettings("automation",{kind:"workflow"})},"\u5B89\u6392\u5DE5\u4F5C\u6D41")),u&&(0,qe.createElement)("div",{className:"gb-alert",role:"status"},"\u8FDE\u63A5\u4E2D\u65AD\uFF0C\u6B63\u5728\u91CD\u8BD5 \xB7 "+u),i&&(0,qe.createElement)("div",{className:"gb-alert",role:"alert"},(0,qe.createElement)("span",null,i.message),vt(Be("\u91CD\u8BD5\u539F\u8BF7\u6C42",i.retry),Be("\u5173\u95ED",p))),m?n==="limits"?!b&&(0,qe.createElement)(Bd,{client:e,bots:g,models:r.dshModels??[]}):(0,qe.createElement)("div",{className:"gb-stack"},(0,qe.createElement)(sl,{workspace:m,bots:g,tasks:r.tasks,run:s,pending:c,readOnly:b,focusTask:a,openBot:f}),(0,qe.createElement)(qd,{key:JSON.stringify([a?.workflowId,a?.workflowRunId]),workspace:m,bots:g,tasks:r.tasks,client:e,refresh:l,readOnly:b,focusWorkflowId:a?.workflowId,focusRunId:a?.workflowRunId,onTask:k,onLocate:(w,y)=>t.locationRoute?.navigate(vr("tasks",{workflowId:w,workflowRunId:y}))}),!b&&(0,qe.createElement)(Md,{client:e,team:m}),!b&&(0,qe.createElement)(Wd,{client:e,team:m})):Yt("\u6B63\u5728\u8BFB\u53D6 Bot \u56E2\u961F\u2026"))}function ma(e){return Object.values(e.sessions.list.getSnapshot().byId??{}).find(t=>t?.retainedBy?.mainView>0)?.id}function Vd({current:e,onEmpty:t,waitMs:n,schedule:a=setTimeout,cancel:o=clearTimeout}){let r,s,l=0,c=!1;function i(){o(s),s=void 0,r=void 0}function u(p){return!c&&(!r||p===r.target)}return{open(p,m,g){if(c)return;let b=++l,k=()=>!c&&l===b,f=e(),w=r?.target===p;i(),(f!==p||w||g!==void 0)&&(r={from:f,target:p});let y=I=>{throw k()&&(i(),g!==void 0&&e()==null&&t(p)),I},x=()=>{if(k()){r&&(s=a(()=>{!k()||!r||(i(),e()==null&&t(p))},n));try{m(p)}catch(I){y(I)}}};return g===void 0?x():g().then(I=>(x(),I),y)},observe(p){r&&p!=null&&p!==r.from&&p!==r.target&&(l+=1,i())},async recover(p,m){let g=e();if(!u(g))return;let b=l;m&&await m(),u(g)&&l===b&&e()===g&&p()},dispose(){c=!0,i()}}}var Xb=new Map([["local-claude-code","Claude Code"],["local-codex-cli","Codex"],["local-antigravity","Antigravity"],["local-opencode","OpenCode"]]),fa=new Set(["model","effort","permissions"]),Zb=3e4,ha=new WeakMap,Hd="godbot:bot-goal";function Kd(e,t,n,{goalFace:a}={}){let o=new Map,r;try{r=globalThis.sessionStorage}catch{}let s=$t(r),l=new Map,c=new Map;function i(w){let y=e.getSnapshot(),x=y.byId?.[w.sessionId];if(y.readOnly||!x||y.roomsById?.[w.sessionId]||(x.sessionId??x.id)!==w.sessionId)return;let I=x.model??x.appliedModel??y.defaultModel,C=typeof I=="string"?I.split("/")[0]:void 0,O=Xb.get(C);if(O)return{botId:x.id,agent:O,route:C,key:JSON.stringify([x.id,w.sessionId,I,x.workDir,y.workspace])}}function u(w){let y=o.get(w.botId);return y?.key===w.key&&y.expires>Date.now()||(y={key:w.key,expires:1/0},o.set(w.botId,y),y.ready=Promise.resolve().then(()=>n.slashCommands({botId:w.botId})).then(x=>(x=x.filter(I=>I.name!=="goal"),y.commands=x,y.expires=Date.now()+Zb,x),x=>{throw o.get(w.botId)===y&&o.delete(w.botId),x})),y}function p(w,y){if(i(w)?.key!==y.key)throw new Error("Bot \u7684\u8FD0\u884C\u8BBE\u7F6E\u6216\u5BF9\u8BDD\u5DF2\u5207\u6362\uFF0C\u8BF7\u91CD\u65B0\u9009\u62E9\u547D\u4EE4\u3002")}function m(w,y,x){let I=x.name;return{name:I,token:"/"+I+" ",hint:x.inputHint||x.description,async submit(C,O,A){if(p(w,y),A?.length)throw new Error("\u8BF7\u5C06\u9644\u4EF6\u4F5C\u4E3A\u5355\u72EC\u7684\u6D88\u606F\u53D1\u9001\uFF0C\u539F\u751F\u547D\u4EE4\u4EC5\u63A5\u6536\u6587\u672C\u3002");if(x.kind==="terminal")return fa.has(I)&&!C.trim()?(t.openBotDetails(y.botId),{kind:"success"}):I==="status"&&!C.trim()?(t.showDetails(w.sessionId),{kind:"success"}):{kind:"error",text:fa.has(I)?`\u8BF7\u4F7F\u7528 /${I} \u6253\u5F00\u8FD9\u4E2A Bot \u7684\u8BBE\u7F6E\u5E76\u9009\u62E9\u503C\u3002`:`/${I} \u9700\u8981\u5728 ${y.agent} \u7EC8\u7AEF\u4E2D\u4F7F\u7528\u3002`};let z={botId:y.botId,sessionId:w.sessionId,expectedRoute:y.route,name:I,args:C},U=await s.begin(z);return await n.runSlash({...z,requestId:U.id}),s.complete(U),{kind:"success"}}}}async function g(w,y){let x=l.get(w.sessionId),I=x&&a?.(),{token:C="goal",...O}=I??{},A=I?await x.resolveClaim("/"+C,y).catch(()=>{}):void 0;if(A===void 0){c.delete(w.sessionId);return}return c.set(w.sessionId,A),{...O,name:"goal",value:Hd}}let b=(w,y)=>w?.find(x=>"/"+x.name===y),k=(w,y)=>y==="/goal"&&e.getSnapshot().byId?.[w.sessionId]!==void 0;async function f(w,y,x){let I=i(w);if(!I||!y?.startsWith("/")||y.length<2||k(w,y))return;let C=await u(I).ready;x?.throwIfAborted(),p(w,I);let O=b(C,y);if(O)return m(w,I,O)}return{trigger:"/",name:"godbot-native-agent",order:-100,showGroupTitle:!1,usesHostGoal:k,accepts:w=>!!i(w),attach(w,y){return l.set(w,y),()=>{l.get(w)===y&&(l.delete(w),c.delete(w))}},async candidates(w,{position:y,query:x,signal:I}){let C=i(w);if(!C||y!=="leading")return[];let[O,A]=await Promise.all([u(C).ready,x===""?g(w,I):void 0]);if(I?.throwIfAborted(),i(w)?.key!==C.key)return[];let z=x.toLowerCase(),U=O.filter(te=>te.name.toLowerCase().includes(z));if(z){let te=({name:K})=>K.toLowerCase()===z?0:K.toLowerCase().startsWith(z)?1:2;U.sort((K,se)=>te(K)-te(se))}let q=U.map(te=>{let K=te.kind!=="terminal"?"":fa.has(te.name)?"Bot \u8BBE\u7F6E":te.name==="status"?"\u4F1A\u8BDD\u72B6\u6001":"CLI \u7EC8\u7AEF";return{name:"/"+te.name,section:C.agent,value:C.key,description:[K,te.description].filter(Boolean).join(" \xB7 "),hint:te.inputHint}});return A?[A,...q]:q},onPick({action:w,session:y,candidate:x}){if(w==="drill")return;if(x.value===Hd){let A=c.get(y.sessionId);return A?{claim:A}:void 0}let I=i(y);if(!I||x.value!==I.key)return;let C=o.get(I.botId),O=C?.key===I.key&&b(C.commands,x.name);if(O)return{claim:m(y,I,O)}},matchSpace(w,y){let x=i(w);if(!x)return;let I=o.get(x.botId),C=I?.key===x.key&&b(I.commands,y);if(C)return{claim:m(w,x,C)}},async matchEnter(w,y,x,I){let C=await f(w,y.trim().split(/\s/u,1)[0],x);if(C){if(I?.attachments>0)throw new Error("\u8BF7\u5C06\u9644\u4EF6\u4F5C\u4E3A\u5355\u72EC\u7684\u6D88\u606F\u53D1\u9001\uFF0C\u539F\u751F\u547D\u4EE4\u4EC5\u63A5\u6536\u6587\u672C\u3002");return{claim:C}}},matchClaim:f}}function Jd(e,t,n){if(!e)return;let a=ha.get(e);if(a?.source===t)return a.count++,a.release;let o={sessionId:n},r=t.attach?.(n,e),s=e.adjudicate,l=e.resolveClaim,c=e.arbitrate,i=async(f,w,y)=>await t.matchEnter(o,f,w,y)??s.call(e,f,w,y),u=async(f,w)=>await t.matchClaim(o,f,w)??l.call(e,f,w);e.adjudicate=i,e.resolveClaim=u;let p=e.menu?.getSnapshot(),m=!1,g=e.menu?.subscribe(()=>{let f=e.menu.getSnapshot();!f.open||f.generation!==p?.generation?m=!1:f.groups===p.groups&&f.highlight!==p.highlight&&(m=!0);let w=f.groups.find(x=>x.source===t.name),y=p?.groups.some(x=>x.source===t.name&&x.status==="pending");p=f,!m&&y&&w?.status==="ready"&&w.items.length&&f.highlight?.source!==t.name&&e.hover(t.name,0)}),b=(f,w)=>{if(!w&&p?.open&&p.hit?.position==="leading"&&(f==="enter"||f==="tab")){if(f==="enter"&&!m&&t.usesHostGoal(o,"/"+p.hit.query))return"pass";let y=p.groups.find(x=>x.source===t.name);if(!m&&y?.status==="pending"&&t.accepts(o))return"consumed";if(f==="enter"&&p.highlight?.source===t.name&&y?.items[p.highlight.index]?.name==="/"+p.hit.query)return"pass"}return c.call(e,f,w)};c&&(e.arbitrate=b);let k={source:t,count:1,release(){--k.count>0||(g?.(),r?.(),e.adjudicate===i&&(e.adjudicate=s),e.resolveClaim===u&&(e.resolveClaim=l),e.arbitrate===b&&(e.arbitrate=c),ha.delete(e))}};return ha.set(e,k),k.release}var Yd=`.gb-automation, .gb-auto-list-view, .gb-auto-editor, .gb-auto-fields, .gb-auto-detail, .gb-auto-history, .gb-auto-issued {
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
`;var D=Le(Pe(),1);var Xd={person:"\u4EBA\u5DE5",schedule:"\u65E5\u7A0B",workflow:"\u4EBA\u5DE5\u542F\u52A8\u5DE5\u4F5C\u6D41",ci:"CI",webhook:"Webhook",github:"GitHub",handoff:"Bot \u8F6C\u6D3E",service:"\u540E\u53F0\u670D\u52A1",unknown:"\u5F85\u786E\u8BA4",unattended:"\u65E0\u4EBA\u503C\u5B88",any:"\u5168\u90E8\u6765\u6E90"},Zd=({title:e,action:t=null,className:n="",children:a})=>(0,D.createElement)("section",{className:`bt-set-section ${n}`.trim()},t?(0,D.createElement)("div",{className:"bt-la-sec-head"},(0,D.createElement)("h3",null,e),t):e?(0,D.createElement)("h3",null,e):null,(0,D.createElement)("div",{className:"bt-set-card"},a)),eu=({label:e,hint:t,children:n,className:a=""})=>(0,D.createElement)("div",{className:`bt-set-row ${a}`.trim()},(0,D.createElement)("div",{className:"bt-set-copy"},(0,D.createElement)("span",null,e),t?(0,D.createElement)("span",{className:"bt-set-hint"},t):null),n?(0,D.createElement)("div",{className:"bt-set-control"},n):null);function tu(e,t,n="list"){let[a,o]=(0,D.useState)(),[r,s]=(0,D.useState)(!1),[l,c]=(0,D.useState)(""),i=(0,D.useRef)(!1),u=(0,D.useCallback)((m,g)=>e.dispatch({action:t+"."+m,...g}),[e,t]);(0,D.useEffect)(()=>{let m=!1;return u(n).then(g=>{m||o(g)},g=>{m||c(g.message)}),()=>{m=!0}},[u,n]);async function p(m,g,b){if(!i.current){i.current=!0,s(!0),c("");try{let k=await u(m,g);b?b(k,o):o(k)}catch(k){c(k.message)}finally{i.current=!1,s(!1)}}}return{busy:r,error:l,data:a,perform:p,setError:c}}var Qd={title:"\u4EA4\u4ED8\u786E\u8BA4",parameters:{summary:"string"},functions:["bot-status"],view:{type:"stack",children:[{type:"text",text:"{{bot_name}} \u63D0\u4EA4\u4E86\u4EA4\u4ED8\u7ED3\u679C"},{type:"callout",text:"{{summary}}"},{type:"confirm",id:"check-deliverable",confirmLabel:"\u786E\u8BA4",cancelLabel:"\u8981\u6C42\u4FEE\u6539"}]}},Rn=e=>JSON.stringify(e,null,2);function nu({client:e,roster:t,Section:n,Row:a}){let o=n??Zd,r=a??eu,{data:s,busy:l,error:c,setError:i,perform:u}=tu(e,"components"),[p,m]=(0,D.useState)(""),[g,b]=(0,D.useState)(()=>Rn(Qd)),[k,f]=(0,D.useState)(),w=s?.components.find(I=>I.name===p),y=!!t.readOnly||l||!s;function x(I){try{let C=JSON.parse(g);I==="preview"?u(I,{template:C},f):u(I,{name:p,template:C})}catch{i("\u7EC4\u4EF6\u5B9A\u4E49\u987B\u4E3A\u6709\u6548 JSON")}}return(0,D.createElement)("div",{className:"bt-settings-form"},c&&(0,D.createElement)("p",{role:"alert",className:"bt-danger",style:{margin:"0 0 12px"}},c),s&&(0,D.createElement)(o,{title:"\u4E1A\u52A1\u7EC4\u4EF6"},(0,D.createElement)(r,{label:"\u9009\u62E9\u7EC4\u4EF6",hint:"\u9009\u62E9\u5DF2\u6709\u7EC4\u4EF6\u4FEE\u6539\uFF0C\u6216\u521B\u5EFA\u65B0\u7EC4\u4EF6"},(0,D.createElement)("select",{className:"bt-select","aria-label":"\u9009\u62E9\u7EC4\u4EF6",value:w?p:"",onChange:I=>{let C=s.components.find(O=>O.name===I.target.value);m(C?.name??""),b(Rn(C?.draft??Qd)),f(void 0)}},(0,D.createElement)("option",{value:""},"\u65B0\u5EFA\u7EC4\u4EF6"),...s.components.map(I=>(0,D.createElement)("option",{key:I.name,value:I.name},I.name+(I.published?" \xB7 v"+I.published.version:" \xB7 \u8349\u7A3F")))))),(0,D.createElement)("form",{className:"bt-automation-form",onSubmit:I=>{I.preventDefault(),x("save")}},(0,D.createElement)(o,{title:w?"\u7F16\u8F91\u7EC4\u4EF6\u5B9A\u4E49":"\u65B0\u5EFA\u7EC4\u4EF6\u5B9A\u4E49"},(0,D.createElement)(r,{label:"\u7EC4\u4EF6\u540D\u79F0",hint:"\u5C0F\u5199\u5B57\u6BCD\u5F00\u5934\uFF0C\u652F\u6301\u5C0F\u5199\u5B57\u6BCD\u3001\u6570\u5B57\u4E0E\u8FDE\u5B57\u7B26"},(0,D.createElement)("input",{className:"bt-input","aria-label":"\u7EC4\u4EF6\u540D\u79F0",value:p,onChange:I=>m(I.target.value),required:!0,pattern:"[a-z][a-z0-9-]*",maxLength:40})),(0,D.createElement)("div",{className:"bt-set-row bt-set-paste"},(0,D.createElement)("div",{className:"bt-set-copy"},(0,D.createElement)("span",null,"\u7EC4\u4EF6\u5B9A\u4E49"),(0,D.createElement)("span",{className:"bt-set-hint"},"JSON \u683C\u5F0F\u7684\u7EC4\u4EF6\u89C6\u56FE\u4E0E\u53C2\u6570\u5B9A\u4E49")),(0,D.createElement)("textarea",{rows:12,className:"bt-input bt-input-area","aria-label":"\u7EC4\u4EF6\u5B9A\u4E49",value:g,onChange:I=>{b(I.target.value),f(void 0)},spellCheck:!1})),(0,D.createElement)("div",{className:"bt-automation-form-foot"},(0,D.createElement)("button",{type:"button",className:"bt-soft bt-soft-sm",disabled:y,onClick:()=>x("preview")},"\u9884\u89C8\u5B9A\u4E49"),(0,D.createElement)("button",{type:"submit",className:"bt-send bt-soft-sm",disabled:y},"\u4FDD\u5B58\u8349\u7A3F")),k&&(0,D.createElement)("div",{style:{padding:"12px 16px",borderTop:"0.5px solid var(--bt-line)"}},(0,D.createElement)(ns,{title:k.title,view:k.view,busy:!0})))),w&&(0,D.createElement)(o,{title:"\u53D1\u5E03\u4E0E\u6388\u6743"},(0,D.createElement)(r,{label:"\u53D1\u5E03\u72B6\u6001",hint:"\u53EA\u6709\u5DF2\u53D1\u5E03\u7684\u7EC4\u4EF6\u7248\u672C\u53EF\u5728\u4F1A\u8BDD\u6216\u5DE5\u4F5C\u6D41\u4E2D\u88AB\u6E32\u67D3"},(0,D.createElement)("span",{role:"status",className:"bt-set-hint",style:{fontWeight:600}},w.published?"\u5DF2\u53D1\u5E03 v"+w.published.version:"\u8349\u7A3F\u5F85\u53D1\u5E03")),(0,D.createElement)("div",{className:"bt-automation-form-foot"},(0,D.createElement)("button",{type:"button",className:"bt-send bt-soft-sm",disabled:y,onClick:()=>u("publish",{name:p})},"\u53D1\u5E03\u5DF2\u4FDD\u5B58\u8349\u7A3F"),w.published&&(0,D.createElement)("button",{type:"button",className:"bt-soft bt-soft-sm bt-danger",disabled:y,onClick:()=>u("unpublish",{name:p})},"\u4E0B\u67B6\u7EC4\u4EF6")),(0,D.createElement)("form",{key:Rn([p,w.bots,w.allowedFunctions]),className:"bt-automation-form",onSubmit:I=>{I.preventDefault();let C=new FormData(I.currentTarget);u("grants",{name:p,bots:C.getAll("bot"),functions:C.getAll("function")})}},(0,D.createElement)("fieldset",{disabled:y,style:{border:0,padding:0,margin:0,display:"contents"}},(0,D.createElement)(r,{label:"\u5141\u8BB8\u4F7F\u7528\u7684 Bot",hint:"\u52FE\u9009\u5141\u8BB8\u8C03\u7528\u6B64\u7EC4\u4EF6\u6E32\u67D3\u5361\u7247\u7684 Bot"},(0,D.createElement)("div",{className:"bt-browser-action-list"},t.bots.map(I=>(0,D.createElement)("label",{key:I.id,className:"bt-browser-action-choice"},(0,D.createElement)("input",{type:"checkbox",name:"bot",value:I.id,defaultChecked:w.bots.includes(I.id)}),I.name)))),(0,D.createElement)(r,{label:"\u6570\u636E\u51FD\u6570\u6388\u6743",hint:"\u5141\u8BB8\u6B64\u7EC4\u4EF6\u6267\u884C\u63D2\u69FD\u66FF\u6362\u7684\u6570\u636E\u51FD\u6570"},(0,D.createElement)("div",{className:"bt-browser-action-list"},s.functions.map(I=>(0,D.createElement)("label",{key:I.id,className:"bt-browser-action-choice"},(0,D.createElement)("input",{type:"checkbox",name:"function",value:I.id,defaultChecked:w.allowedFunctions.includes(I.id)}),I.title+" \xB7 "+Object.keys(I.slots).map(C=>"{{"+C+"}}").join("\u3001"))))),(0,D.createElement)("div",{className:"bt-automation-form-foot"},(0,D.createElement)("button",{type:"submit",className:"bt-send bt-soft-sm"},"\u4FDD\u5B58\u6388\u6743"))))))}var tg={name:"",origin:"unattended",tool:"changes",effect:"ask",enabled:!0},va={allow:"\u7EE7\u7EED\u73B0\u6709\u6743\u9650\u68C0\u67E5",ask:"\u9700\u8981\u6279\u51C6",deny:"\u62D2\u7EDD"};function wa(e,t,n,a){return(0,D.createElement)("select",{name:e,className:"bt-select","aria-label":a,defaultValue:n},...t.map(o=>(0,D.createElement)("option",{key:o,value:o},Xd[o]??(o||"\u5168\u90E8\u6765\u6E90"))))}function ya(e,t,n,a,o){return(0,D.createElement)("select",{name:t,className:"bt-select","aria-label":o,defaultValue:n??""},(0,D.createElement)("option",{value:""},a),...e.map(r=>(0,D.createElement)("option",{key:r.id,value:r.id},r.name)))}function ng(e){let t=URL.createObjectURL(new Blob([Rn(e)],{type:"application/json"})),n=document.createElement("a");n.href=t,n.download="godbot-execution-audit.json",n.click(),setTimeout(()=>URL.revokeObjectURL(t),1e4)}function ou({client:e,roster:t,Section:n,Row:a}){let o=n??Zd,r=a??eu,{data:s,error:l,busy:c,perform:i}=tu(e,"governance","view"),[u,p]=(0,D.useState)(),[m,g]=(0,D.useState)(),[b,k]=(0,D.useState)({}),f=s?.rules.find(x=>x.id===u)??tg,w=s?.origins??[],y=!!t.readOnly||c||!s;return(0,D.createElement)("div",{className:"bt-settings-form"},l&&(0,D.createElement)("p",{role:"alert",className:"bt-danger",style:{margin:"0 0 12px"}},l),s&&(0,D.createElement)(o,{title:"\u6267\u884C\u7B56\u7565\u89C4\u5219"},(0,D.createElement)(r,{label:"\u9009\u62E9\u89C4\u5219",hint:"\u9009\u62E9\u5DF2\u6709\u89C4\u5219\u4FEE\u6539\u6216\u521B\u5EFA\u65B0\u89C4\u5219"},(0,D.createElement)("select",{className:"bt-select","aria-label":"\u89C4\u5219",value:u??"",onChange:x=>p(x.target.value||void 0)},(0,D.createElement)("option",{value:""},"\u65B0\u5EFA\u89C4\u5219"),...s.rules.map(x=>(0,D.createElement)("option",{key:x.id,value:x.id},x.name+(x.enabled?"":" \xB7 \u5DF2\u505C\u7528")))))),(0,D.createElement)("form",{key:Rn(f),className:"bt-automation-form",onSubmit:x=>{x.preventDefault();let I=new FormData(x.currentTarget);i("save",{id:u,rule:{...Object.fromEntries(I),enabled:I.has("enabled")}})}},(0,D.createElement)(o,{title:u?"\u7F16\u8F91\u89C4\u5219":"\u65B0\u5EFA\u89C4\u5219"},(0,D.createElement)("fieldset",{disabled:y,style:{border:0,padding:0,margin:0,display:"contents"}},(0,D.createElement)(r,{label:"\u89C4\u5219\u540D\u79F0",hint:"\u4FBF\u4E8E\u8BC6\u522B\u8BE5\u62E6\u622A\u6216\u653E\u884C\u7B56\u7565\u7684\u540D\u79F0"},(0,D.createElement)("input",{name:"name",className:"bt-input","aria-label":"\u89C4\u5219\u540D\u79F0",defaultValue:f.name,required:!0,maxLength:100})),(0,D.createElement)(r,{label:"\u53D1\u8D77\u6765\u6E90",hint:"\u9650\u5236\u89E6\u53D1\u8C03\u7528\u7684\u6765\u6E90\u73AF\u5883"},wa("origin",["any","unattended",...w],f.origin,"\u53D1\u8D77\u6765\u6E90")),(0,D.createElement)(r,{label:"\u5E94\u7528\u4E8E Bot",hint:"\u9650\u5236\u6B64\u89C4\u5219\u751F\u6548\u7684\u7279\u5B9A Bot\uFF0C\u7559\u7A7A\u5E94\u7528\u4E8E\u5168\u90E8 Bot"},ya(t.bots,"botId",f.botId,"\u5168\u90E8 Bot","\u5E94\u7528\u4E8E Bot")),(0,D.createElement)(r,{label:"\u5DE5\u5177",hint:"\u5339\u914D\u7684\u5DE5\u5177\u540D\u79F0\uFF0C\u4F8B\u5982 remember\u3001changes \u6216 *"},(0,D.createElement)("input",{name:"tool",className:"bt-input","aria-label":"\u5DE5\u5177",defaultValue:f.tool,placeholder:"changes\u3001* \u6216\u5DE5\u5177\u540D\u79F0",required:!0})),(0,D.createElement)(r,{label:"\u76EE\u6807",hint:"\u5339\u914D\u8C03\u7528\u7684\u76EE\u6807\uFF0C\u5982\u7F51\u5740\u6216\u5BF9\u8C61\u6807\u8BC6\uFF08\u53EF\u9009\uFF09"},(0,D.createElement)("input",{name:"target",className:"bt-input","aria-label":"\u76EE\u6807",defaultValue:f.target,placeholder:"\u53EF\u9009\uFF0C\u4F8B\u5982 https://example.com"})),(0,D.createElement)(r,{label:"\u51B3\u5B9A",hint:"\u547D\u4E2D\u89C4\u5219\u65F6\u7684\u6267\u884C\u52A8\u4F5C"},(0,D.createElement)("select",{name:"effect",className:"bt-select","aria-label":"\u51B3\u5B9A",defaultValue:f.effect},(0,D.createElement)("option",{value:"ask"},"\u8981\u6C42\u6279\u51C6"),(0,D.createElement)("option",{value:"deny"},"\u7981\u6B62"))),(0,D.createElement)(r,{label:"\u89C4\u5219\u72B6\u6001",hint:"\u542F\u7528\u6216\u505C\u7528\u6B64\u6761\u89C4\u5219"},(0,D.createElement)("label",{className:"bt-browser-action-choice"},(0,D.createElement)("input",{type:"checkbox",name:"enabled",defaultChecked:f.enabled}),"\u542F\u7528")),(0,D.createElement)("div",{className:"bt-automation-form-foot"},(0,D.createElement)("button",{type:"submit",className:"bt-send bt-soft-sm"},"\u4FDD\u5B58\u89C4\u5219"),u&&(0,D.createElement)("button",{type:"button",className:"bt-soft bt-soft-sm bt-danger",onClick:()=>i("remove",{id:u},(x,I)=>{p(void 0),I(x)})},"\u5220\u9664\u89C4\u5219"))))),(0,D.createElement)("form",{className:"bt-automation-form",onSubmit:x=>{x.preventDefault(),i("preview",Object.fromEntries(new FormData(x.currentTarget)),g)}},(0,D.createElement)(o,{title:"\u9884\u89C8\u89C4\u5219\u7ED3\u679C"},(0,D.createElement)(r,{label:"\u53D1\u8D77\u6765\u6E90"},wa("origin",w,"schedule","\u9884\u89C8\u53D1\u8D77\u6765\u6E90")),(0,D.createElement)(r,{label:"Bot"},ya(t.bots,"botId","","\u8BF7\u9009\u62E9 Bot","\u9884\u89C8 Bot")),(0,D.createElement)(r,{label:"\u5DE5\u5177\u540D\u79F0"},(0,D.createElement)("input",{name:"tool",className:"bt-input","aria-label":"\u5DE5\u5177\u540D\u79F0",defaultValue:"browser_click",required:!0})),(0,D.createElement)(r,{label:"\u76EE\u6807"},(0,D.createElement)("input",{name:"target",className:"bt-input","aria-label":"\u9884\u89C8\u76EE\u6807",placeholder:"\u53EF\u9009"})),(0,D.createElement)("div",{className:"bt-automation-form-foot"},(0,D.createElement)("button",{type:"submit",className:"bt-soft bt-soft-sm",disabled:c||!s},"\u67E5\u770B\u5339\u914D"),m&&(0,D.createElement)("p",{role:"status",className:"bt-set-hint",style:{fontWeight:600}},va[m.decision]+(m.reason?" \xB7 "+m.reason:""))))),(0,D.createElement)(o,{title:"\u6267\u884C\u5BA1\u8BA1"},(0,D.createElement)("form",{className:"bt-automation-form",onSubmit:x=>{x.preventDefault();let I=Object.fromEntries(new FormData(x.currentTarget));k(I),i("view",I)}},(0,D.createElement)(r,{label:"\u6765\u6E90"},wa("origin",["","unattended",...w],"","\u5BA1\u8BA1\u6765\u6E90")),(0,D.createElement)(r,{label:"\u51B3\u5B9A"},(0,D.createElement)("select",{name:"decision",className:"bt-select","aria-label":"\u5BA1\u8BA1\u51B3\u5B9A"},(0,D.createElement)("option",{value:""},"\u5168\u90E8\u51B3\u5B9A"),...Object.entries(va).map(([x,I])=>(0,D.createElement)("option",{key:x,value:x},I)))),(0,D.createElement)(r,{label:"Bot"},ya(t.bots,"botId","","\u5168\u90E8 Bot","\u5BA1\u8BA1 Bot")),(0,D.createElement)("div",{className:"bt-automation-form-foot"},(0,D.createElement)("button",{type:"submit",className:"bt-soft bt-soft-sm",disabled:c},"\u7B5B\u9009\u548C\u5237\u65B0"),(0,D.createElement)("button",{type:"button",className:"bt-soft bt-soft-sm",disabled:c,onClick:()=>i("export",b,ng)},"\u5BFC\u51FA\u5BA1\u8BA1 JSON"))),(s?.audit??[]).length>0?(0,D.createElement)("div",{style:{padding:"8px 16px",display:"grid",gap:"8px",borderTop:"0.5px solid var(--bt-line)"}},s.audit.map(x=>(0,D.createElement)("p",{key:x.id,className:"bt-set-hint",style:{margin:0,fontSize:"12px"}},Hn(x.time)+" \xB7 "+(t.byId[x.botId]?.name??x.botId)+" \xB7 "+(Xd[x.origin.kind]??x.origin.kind)+" \xB7 "+x.name+" \xB7 "+(x.effect??va[x.decision])+(x.reason?" \xB7 "+x.reason:"")))):(0,D.createElement)("p",{className:"bt-set-hint",style:{padding:"12px 16px",margin:0}},"\u6682\u65E0\u5BA1\u8BA1\u8BB0\u5F55")))}var og=Gt(()=>import("./lazy-terminals-SUX4MKUF.js").then(e=>({default:e.TerminalPanel}))),su="dsh.godbot.bot-session.v1",au=Object.entries(ms).map(([e,{name:t,command:n}])=>({route:e,name:t,command:n})),ag=`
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
`;function rg(e,t,n,a){let{botId:o,sessionId:r}=t??{},[s,l]=(0,Ge.useState)();return(0,Ge.useEffect)(()=>{if(!o||!r||a)return;let c,i=!0,u=!1;async function p(){if(!u){u=!0,clearTimeout(c);try{let g=await e.terminalStatus({botId:o,sessionId:r});i&&l(g.active?r:void 0)}catch{}u=!1,i&&(c=setTimeout(p,document.hidden?1e4:n?2e3:4e3))}}let m=()=>{document.hidden||p()};return document.addEventListener("visibilitychange",m),p(),()=>{i=!1,clearTimeout(c),document.removeEventListener("visibilitychange",m)}},[e,o,r,n,!!a]),a?t!=null&&a[r]===!0:t!=null&&s===r}function sg(){try{return sessionStorage.getItem(su)}catch{return null}}function ru(e){if(e)try{sessionStorage.setItem(su,e)}catch{}}function ig({ctx:e,client:t,report:n,text:a,bot:o,sessionId:r}){let s=n.partId??r,{seq:l,messageId:c}=n,i=s&&e.sessions.binding(s)?.eventSource?.getSnapshot().entries,u=Xc(i,l,c),p=o?.id,m=JSON.stringify([p,s,l,c]),g=p&&s&&Number.isInteger(l)?()=>t.claudeReportSession({botId:p,sessionId:s,seq:l,messageId:c}):void 0,k=o&&(o.sessionId??o.id)===r&&(o.model??o.appliedModel)?.split("/")[0]==="local-claude-code"?()=>t.claudeStats({botId:p,sessionId:r}):void 0;return(0,Ge.createElement)(md,{...n,text:a,loadStats:k,sessionUsage:u,loadSession:g,receiptKey:m})}function xa(){let e=Jt(ag+_n+Ad+Td+Yd,"team-controls");return()=>e.remove()}function iu(e,t,n,a){return Ld(e,t,n,o=>lg(e,t,n,a,o))}function lg(e,t,n,a,o){let r=Od(typeof a=="string"?a:void 0,sg()),s=a?.settings,l=a?.workBoard,c=!0,i,u=f=>i?.byId[f]?.id??i?.roomsById[f]?.id,m=document.querySelector('[class*="_sidebarCol"]')?.parentElement?.hasAttribute("data-sidebar-collapsed"),g={active:()=>c,manageLocale:n.manageLocale,locationRoute:n.locationRoute,sessionSelection:Vd,clusterButton:n.clusterButton,back:n.back,turnReport:Yc,earlierReports:Qc,renderReport:(f,w,y,x)=>(0,Ge.createElement)(ig,{ctx:e,client:t,report:f,text:w,bot:y,sessionId:x}),...el(t),browserDrawerPane(f,w,y,x){return(0,Ge.createElement)(Zi,{client:t,bot:f,sessionId:w,roster:y,actions:x})},useNativeTerminalActive:(f,w,y,x)=>rg(t,jo(f,w,y),x,y?.nativeTerminals),nativePane(f,w,y,x,I,C,O){let A=jo(f,w,y);return A?(0,Ge.createElement)(Vt,{fallback:(0,Ge.createElement)(kt,{variant:"panel",label:h("Loading\u2026")})},(0,Ge.createElement)(og,{client:t,target:{...A,workItemId:O},close:x,mode:I,onModeChange:z=>C.showDetails(w,fi[z],O),openWork:z=>C.openWorkBoard({id:z})})):(0,Ge.createElement)("p",{role:"status"},"\u8BF7\u9009\u62E9\u5F53\u524D Bot \u7684 CLI \u4F1A\u8BDD\u3002")},useExecutionTools:(f,w,y,x)=>Za(t,f,w,y,x),inlineExecution:(f,w,y,x,I,C,O)=>(0,Ge.createElement)(er,{key:f,client:t,botId:w,sessionId:y,turn:x,running:I,events:C,openWorkItem:O}),memberProcess:({key:f,botId:w,sessionId:y,turn:x,running:I,openWorkItem:C})=>(0,Ge.createElement)(tr,{key:f,client:t,botId:w,sessionId:y,turn:x,running:I,openWorkItem:C}),delegatedTools:(f,w,y)=>(0,Ge.createElement)(nr,{key:JSON.stringify([f.sessionId,f.turn]),client:t,...f,useWork:w,close:y}),backgroundTasks:(f,w,y,x)=>(0,Ge.createElement)(Rd,{key:f.sessionId,sessionId:f.sessionId,useWork:w,readOnly:x,actions:y}),providerAgents:({readOnly:f,...w})=>(0,Ge.createElement)(Nd,{client:t,call:Ee,builtins:au,AgentLogo:Po,AgentForm:fd,readOnly:f,SignIn:f?void 0:fs,...w}),botAgentUsage:f=>(0,Ge.createElement)(al,{client:t,call:Ee,AgentLogo:Po,...f}),sandboxSettings:f=>(0,Ge.createElement)(xd,{client:t,builtins:au,...f}),taskSettings:(f,w,y,x)=>(0,Ge.createElement)(Gd,{client:t,actions:y,page:f,focus:w,readOnly:x}),automations:()=>t.dispatch({action:"automation.setup.view"}),conversationSchedules:f=>(0,Ge.createElement)(qo,{client:t,...f}),platformSettings(f,w,y,x,I={}){return f==="automation"?(0,Ge.createElement)(qo,{key:JSON.stringify(x),client:t,roster:w,actions:y,initial:x}):(0,Ge.createElement)("div",{className:"gb-platform"},(0,Ge.createElement)({components:nu,governance:ou}[f],{client:t,roster:w,actions:y,initial:x,...I}))},useProviderChoices:(f,w)=>Cd(f,w,t),async changeProvider(f,w,y,x,I,C){if(w?.disabled||!w&&y.startsWith("local-"))throw new Error("\u8FD0\u884C\u8D26\u53F7\u5DF2\u53D8\u5316\uFF0C\u8BF7\u91CD\u65B0\u9009\u62E9\u63D0\u4F9B\u5546\u3002");let O={"local-opencode":"opencode","local-antigravity":"antigravity","local-claude-code":"claude","local-codex-cli":"codex"}[w?.route];return w?.accountId||f.accountProfileId&&O?x.afterSandboxBinding(t.dispatch({action:"sandbox-bot-bind",botId:f.id,kind:w.kind??O,accountProfileId:w.accountId??null,...w.cwd?{cwd:w.cwd}:{}})):x.updateBot(f.id,{model:y,changeEngine:!0,...C,...I(f,y)})},openInitialSettings(f){if(l){let y=l;l=null,f.openWorkBoard(y)}if(!s)return;let w=s;s=null,f.openSettings(w)},sandboxBinding(f,w,y){if(w.readOnly)return null;let x=(f.appliedModel??f.model??"").split("/")[0],I=f.sandboxKind??{"local-opencode":"opencode","local-antigravity":"antigravity","local-claude-code":"claude","local-codex-cli":"codex"}[x];return(0,Ge.createElement)(hd,{key:"sandbox-"+f.id,client:t,subject:f,kind:I,fullTeam:!0,onSave:C=>y.afterSandboxBinding(t.dispatch({action:"sandbox-bot-bind",botId:f.id,...C}))})},connectorTools:f=>(0,Ge.createElement)(Id,{key:"connector-tools-"+f.id,client:t,bot:f,sessionId:f.sessionId??f.id}),startCli:f=>(0,Ge.createElement)(Ed,{...f,key:f.bot.id}),installSlash(f,w,y,x){let I=Kd(w,y,t,{goalFace:()=>({label:h("Goal"),description:h("Set a goal. The Bot keeps working until it is done"),icon:Ya,token:Bn().toLowerCase().startsWith("zh")?"\u76EE\u6807":"goal"})}),C=f.registerSource(I);return y.bindGodbotSlash=O=>Jd(x(O),I,O),()=>{delete y.bindGodbotSlash,C()}},home(f,w){return i=f,r(f,w)},navigation(f,w,y){return i=w,(0,Ge.createElement)(il,{client:t,wide:f,computerButton:n.computerButton,onInbox:n.onInbox,onTransfer:n.onTransfer,onAutomation:()=>y.openSettings("automation"),onBack:n.back,onWorkBoard:()=>y.openWorkBoard(),onWork:()=>y.openWorkBoard({filters:{tab:"mine"}})})}},b=e.plugin({inject:Gc,apply(f){if(c)try{Kc(f,g),f.effect(xa,"Godbot team styles"),o()}catch(w){throw o(w),w}}}),k=e.sessions.list.subscribe(()=>{let f=ma(e);(u(f)||i?.agentOf[f])&&ru(f)});return()=>{c=!1,k();let f=ma(e);(u(f)||i?.agentOf[f])&&ru(f),b.dispose();let w=document.querySelector('[class*="_sidebarCol"]')?.parentElement;w&&m!=null&&!w.hasAttribute("data-sidebar-drawer")&&w.hasAttribute("data-sidebar-collapsed")!==m&&e.layout.toggleSidebar()}}var lu=`/* Base controls. Every selector sits wholly inside :where(), so it has zero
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
`;var cu=`.gb-modal {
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
`;var du=`.gb-inbox-section {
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
`;var uu=`/* DSH mounts this overlay while a team workspace starts or cannot start. Its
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
`;var yt=Le(Pe(),1);var bg=(0,yt.lazy)(()=>import("./computer-panels-JPUW562J.js").then(e=>({default:e.ClusterPanel})));function pu(e){let t=(0,yt.useSyncExternalStore)(Kn,qt),n=Ut(t),a=e.cardId||"",o=Cn(e.cardId?"Dispatch to worker":"Worker cluster");return(0,yt.createElement)(yt.Fragment,null,(0,yt.createElement)("div",null,(0,yt.createElement)("button",{type:"button",className:"wb-btn",onClick:()=>It({panel:"cluster",cluster:a?"dispatch":"",clusterCard:a})},o)),a&&n.panel==="cluster"&&n.clusterCard===a?(0,yt.createElement)(yt.Suspense,{fallback:(0,yt.createElement)(kt,{variant:"panel",overlay:!0,label:h("Loading\u2026")})},(0,yt.createElement)(bg,{...e,activeView:n.cluster,close:()=>It({panel:""},{replace:!0,backToPanelParent:!0}),onView:s=>It({panel:"cluster",cluster:s}),boardHref:s=>bl(t,{hash:s,panel:""})})):null)}var po={fromHistory:!0};function ka(e,t){let n=Tn(e,t);if(!n)return null;let a=n.botId??n.roomId;return a?To(a,n.sessionId):To(n.sessionId)}function gg(e,t,n){let a=n.chat??(n.legacySession?{sessionId:n.legacySession}:null);if(!a)return;let o=(u,p)=>Object.hasOwn(u,p)?u[p]:void 0,r=o(t.byId,a.sessionId),s=o(t.roomsById,a.sessionId),l=r??s;if(!l&&!o(t.agentOf,a.sessionId))return;let c=l?.sessionId??l?.id??a.sessionId,i=o(r?t.byId:t.roomsById,a.partId);l&&a.partId&&a.partId!==c&&i===l?(e.sessions.setMainSession(l.id),e.sessions.setViewedPart(l.id,a.partId)):e.uiWorkspace.openSession(c)}function bu(e,t){let n,a,o=()=>{},r,s=!1,l=()=>r?.hooks?.roster.getSnapshot(),c=()=>e.sessions.activeTarget.getSnapshot(),i=(u,p)=>{!s||!u||u===n||(n=u,a=void 0,t(u,p))};return{navigate:i,close:()=>i(ka(l(),c())??zn),receive(u){u!==n&&(n=u,a=u,o())},bind(){s=!0;let u,p,m=c(),g=!1,b=!0,k=()=>{g=!1;let x=l();if(!b||!x?.ready)return;let{actions:I}=r;if(a!==void 0){let z=Eo(a);if(a=void 0,z.workBoard?I.openWorkBoard(z.workBoard,po):z.settings?I.openSettings(z.settings.page,z.settings.id,po):(I.closeWorkBoard(po),I.closeSettings(po),gg(e,x,z)),m=c(),z.workBoard||z.settings)return;let U=ka(x,m);U&&i(U,{replace:!0});return}let C=c(),O=r.hooks.ui.getSnapshot();if(O.workBoard||O.settings){m=C;return}let A=n===zn||n==="";(C!==m||A)&&(m=C,i(ka(x,C),{replace:A}))};o=()=>{g||(g=!0,queueMicrotask(k))};let f=()=>{r=e.slots.entries("sidebar.workspaces")[0]?.inject?.();let x=r?.hooks?.roster;x!==p&&(u?.(),p=x,u=x?.subscribe(o)),o()},w=e.slots.subscribe("sidebar.workspaces",f),y=e.sessions.activeTarget.subscribe(o);return f(),()=>{b=!1,s=!1,o=()=>{},y(),w(),u?.(),r=void 0}}}}var mg=(0,B.lazy)(()=>import("./RemoteWorkspace-H46VSOIB.js").then(e=>({default:e.RemoteWorkspace}))),fg=(0,B.lazy)(()=>import("./RemoteWorkspace-H46VSOIB.js").then(e=>({default:e.PhoneWorkspace}))),hg=(0,B.lazy)(()=>import("./WorkspaceReview-RCPR5KA4.js").then(e=>({default:e.WorkspaceReview}))),vg=Object.freeze({wide:!0}),gu={en:{label:"Color scheme",system:"Follow system",light:"Light",dark:"Dark"},zh:{label:"\u663E\u793A\u6A21\u5F0F",system:"\u8DDF\u968F\u7CFB\u7EDF",light:"\u6D45\u8272",dark:"\u6DF1\u8272"},"zh-TW":{label:"\u986F\u793A\u6A21\u5F0F",system:"\u8DDF\u96A8\u7CFB\u7D71",light:"\u6DFA\u8272",dark:"\u6DF1\u8272"}};function mu({ctx:e}){let[t,n]=(0,B.useState)(Oa),a=e.get("locale"),o=(0,B.useSyncExternalStore)(a.subscribe,()=>a.getLocale().active,()=>a.getLocale().active),r=gu[o]??gu.en,s=l=>{n(l);try{localStorage.setItem(La,l)}catch{}Pa(l),e.emit("theme/change")};return(0,B.createElement)("div",{className:"bt-set-row","data-standalone-appearance":""},(0,B.createElement)("div",{className:"bt-set-copy"},(0,B.createElement)("span",null,r.label)),(0,B.createElement)("div",{className:"bt-set-control"},(0,B.createElement)("select",{className:"bt-select","aria-label":r.label,value:t,onChange:l=>s(l.target.value)},(0,B.createElement)("option",{value:"system"},r.system),(0,B.createElement)("option",{value:"light"},r.light),(0,B.createElement)("option",{value:"dark"},r.dark))))}function wg({ctx:e,snapshot:t,hostIdentity:n}){let a=e.get("locale"),o=(0,B.useSyncExternalStore)(a.subscribe,()=>a.getLocale().active,()=>a.getLocale().active);return(0,B.createElement)(B.Fragment,null,(0,B.createElement)("div",{className:"bt-set-row","data-standalone-locale":""},(0,B.createElement)("div",{className:"bt-set-copy"},(0,B.createElement)("span",null,"\u754C\u9762\u8BED\u8A00 (Language)"),(0,B.createElement)("span",{className:"bt-set-hint"},"\u5B9E\u65F6\u5207\u6362\u5DE5\u4F5C\u53F0\u8BED\u8A00")),(0,B.createElement)("div",{className:"bt-set-control"},(0,B.createElement)("select",{className:"bt-select","aria-label":"\u754C\u9762\u8BED\u8A00",value:o.startsWith("en")?"en":o==="zh-TW"?"zh-TW":"zh",onChange:r=>a.setLanguage(r.target.value)},(0,B.createElement)("option",{value:"zh"},"\u7B80\u4F53\u4E2D\u6587"),(0,B.createElement)("option",{value:"zh-TW"},"\u7E41\u9AD4\u4E2D\u6587"),(0,B.createElement)("option",{value:"en"},"English")))),(0,B.createElement)("div",{className:"bt-set-row","data-host-identity":""},(0,B.createElement)("div",{className:"bt-set-copy"},(0,B.createElement)("span",null,"\u5BBF\u4E3B\u6784\u5EFA\u6807\u8BC6 (Host identity)"),(0,B.createElement)("span",{className:"bt-set-hint"},`version=${n?.version??t?.version??"unknown"} \xB7 build=${n?.buildId??"unknown"} \xB7 assets=${String(n?.clientSha256??"").slice(0,12)||"n/a"}`))))}function yg({ctx:e,useRoster:t}){let n=t(a=>a);return(0,B.useEffect)(()=>{n?.ready&&e.sessions.syncFromSnapshot(n.bots,n.rooms,n.partActivity,n.agents,n.partTitles)},[e,n]),null}function xg({ctx:e,feed:t,client:n,hostIdentity:a}){let o=(0,B.useMemo)(()=>{let g=e.slots.entries("sidebar.workspaces")[0],b=typeof g?.inject=="function"?g.inject():null,k=b?.hooks?.roster,f=b?.hooks?.ui,w=b?.actions,y=I=>b?.hooks?.[I]?vo(b.hooks[I]):void 0,x={useRoster:y("roster"),useWork:y("work"),useCards:y("cards"),useHeldCards:y("heldCards"),workStore:b?.hooks?.work};return{rosterStore:k,uiStore:f,actions:w,hooks:x}},[e,e.slots.getVersion("sidebar.workspaces")]),r=(0,B.useSyncExternalStore)(o.rosterStore?.subscribe??(()=>()=>{}),o.rosterStore?.getSnapshot??(()=>xn),o.rosterStore?.getSnapshot??(()=>xn)),s=(0,B.useMemo)(()=>{let m=o.uiStore;return m?vo(m):(g=b=>b)=>g({})},[o.uiStore]),l=(0,B.useSyncExternalStore)(e.sessions.activeTarget.subscribe,e.sessions.activeTarget.getSnapshot,e.sessions.activeTarget.getSnapshot);(0,B.useEffect)(()=>{if(r?.ready){e.sessions.syncFromSnapshot(r.bots,r.rooms,r.partActivity,r.agents,r.partTitles);let m=e.sessions.list.getSnapshot();if(!Object.values(m.byId).find(b=>(b?.retainedBy?.mainView??0)>0)?.id&&r.mainBotId){let b=r.byId[r.mainBotId];e.sessions.setMainSession(b?.sessionId??r.mainBotId)}}},[e,r]);let c=o.hooks.workStore;(0,B.useEffect)(()=>{if(!c)return;let m=()=>e.sessions.syncRunning(c.getSnapshot()?.turns);return m(),c.subscribe(m)},[e,c,r?.ready]);let i=Tn(r,l)?.sessionId;(0,B.useEffect)(()=>{e.sessions.setCompletionUnread(i,!1)},[e,i]),(0,B.useEffect)(()=>{if(!(!t||!o.rosterStore))return t.subscribe("notice",m=>{if(m?.kind!=="message"&&m?.kind!=="group")return;let g=Tn(o.rosterStore.getSnapshot(),e.sessions.activeTarget.getSnapshot());m.sessionId!==g?.sessionId&&e.sessions.setCompletionUnread(m.sessionId,!0)})},[e,t,o.rosterStore]);let u=(0,B.useMemo)(()=>({...o.actions??{},godbot:{...o.actions?.godbot??{},updateSessionMeta:e.sessions.updateSessionMeta,hostIdentity:a}}),[o.actions,e,a]),p=(0,B.useCallback)(m=>{let g=l?.sessionId||m;g&&e.sessions.setViewedPart(g,null)},[l?.sessionId,e]);return(0,B.createElement)(dl,{roster:r,rosterStore:o.rosterStore,hooks:o.hooks,activeTarget:l,client:n,actions:u,useUi:s,feed:t,onResetPart:p})}function ux(e){let{ctx:t}=e,n=(0,B.useSyncExternalStore)(Kn,qt),a=Ut(n),o=(0,B.useMemo)(()=>ar(t.connection),[t]),r=(0,B.useCallback)(y=>{let x=Ut(qt()),I=!y||y==="workbenches"&&["desktop","cluster"].includes(x.panel);It({panel:y},{replace:I,backToPanelParent:I})},[]),s=(0,B.useCallback)(()=>r("workbenches"),[r]),l=(0,B.useCallback)(()=>r("inbox"),[r]),c=(0,B.useCallback)(()=>r("transfer"),[r]),i=(0,B.useCallback)(y=>{let x=Ut(qt());It({hash:Go(y.id,y.id===x.peerId?x.hash:void 0),panel:"",localHash:x.isRemote?void 0:x.hash},{replace:x.panel==="workbenches"})},[]),u=rl(a.panel==="workbenches",{peerId:a.peerId,location:n,onSelected:i}),p=(0,B.useCallback)((y,x)=>It({hash:y},x),[]),m=(0,B.useCallback)((y,x)=>p(Go(a.peerId,y),x),[p,a.peerId]),g=a.isRemote?a.peerId:void 0,b=(0,B.useCallback)((y,x)=>{let I=Ut(qt());I.isPhone&&I.workspace===a.workspace&&(I.isRemote?I.peerId:void 0)===g&&p(Vo(a.workspace,y,g),x)},[p,a.workspace,g]),k=(0,B.useCallback)(y=>{let x=Ut(qt());(x.isRemote?x.peerId:void 0)!==g||x.workspace!==a.workspace||It({hash:Vo(y.workspace,pl(y.id),g),panel:"",localHash:x.isPhone||x.isRemote?void 0:x.hash,phoneParent:x.isRemote&&!x.isPhone?{peerId:x.peerId,hash:x.hash}:void 0})},[g,a.workspace]),f=()=>{let y=window.history.state?.godbotLocalHash,x=typeof y=="string"&&y.startsWith("#")?y:"#/godbot";It({hash:x,panel:""},{replace:a.panel==="workbenches"})},w=u.selectedPeer;return(0,B.useLayoutEffect)(()=>Pn(t.get("locale")),[t]),(0,B.useEffect)(()=>{let y=Jt(lu+_n+cu+du+uu,"workspace-controls");return()=>y.remove()},[]),(0,B.useLayoutEffect)(()=>{if(!a.isRemote&&!a.isPhone)return;let y=Hc(),x=xa();return()=>{x(),y()}},[a.isRemote,a.isPhone]),(0,B.createElement)(B.Fragment,null,a.isPhone&&(!a.isRemote||w)?(0,B.createElement)(B.Suspense,{fallback:(0,B.createElement)(kt,{variant:"boot",title:"Godbot",label:h("Loading\u2026")})},(0,B.createElement)(fg,{key:[a.peerId,a.workspace].join("/"),workspace:a.workspace,route:a.hash,remote:a.isRemote?w:null,onNavigate:b,onOpen:k,local:()=>It({hash:ul(a,window.history.state),panel:""})})):a.isRemote?w?(0,B.createElement)(B.Suspense,{fallback:(0,B.createElement)(kt,{variant:"boot",title:w.name||h("Remote workbench"),label:h("Connecting\u2026")})},(0,B.createElement)(mg,{key:w.id,selection:u,manage:s,local:f,onOpen:k,colorSchemeControl:(0,B.createElement)(mu,{ctx:t}),launchSessions:()=>r("remote-session"),route:a.hash,onNavigate:m})):(0,B.createElement)(kg,{route:a,selection:u,openPicker:s,goLocal:f}):(0,B.createElement)(Sg,{...e,client:o,openPhone:k,openPicker:s,openInbox:l,openTransfer:c,hash:a.hash,navigateHash:p}),(0,B.createElement)(ml,{client:o,route:a,setPage:r,selection:u,goLocal:f}))}function kg({route:e,selection:t,openPicker:n,goLocal:a}){let o=!e.peerId||t.restoreError,r=t.choices.find(l=>l.id===e.peerId)?.name,s=(0,B.createElement)(B.Fragment,null,t.restoreError&&(0,B.createElement)("button",{type:"button",className:"bt-soft",onClick:t.retry},h("Refresh")),(0,B.createElement)("button",{type:"button",className:"bt-soft",onClick:n},Cn("Remote Access")),(0,B.createElement)("button",{type:"button",className:"bt-soft",onClick:a},Cn("This device")));return(0,B.createElement)(Wo,{"data-godbot-remote-workbench":"",header:(0,B.createElement)("h1",null,r||h("Remote workbench"))},o?(0,B.createElement)("div",{className:"gb-sv-empty"},(0,B.createElement)("p",{role:"alert"},t.restoreError?Ma(t.restoreError):h("Connection unavailable")),(0,B.createElement)("div",{className:"gb-chat-tools"},s)):(0,B.createElement)(kt,{variant:"boot",contained:!0,title:r||h("Remote workbench"),label:h("Connecting\u2026"),actions:s}))}function Sg({ctx:e,feed:t,snapshot:n,hostIdentity:a,baseHooks:o,client:r,openPhone:s,openPicker:l,openInbox:c,openTransfer:i,hash:u,navigateHash:p}){let[m,g]=(0,B.useState)(!1),[b,k]=(0,B.useState)(!1),f=(0,B.useMemo)(()=>Aa(e.slots,o),[e.slots,o]),w=(0,B.useMemo)(()=>bu(e,p),[e,p]);(0,B.useLayoutEffect)(()=>w.receive(u),[w,u]),(0,B.useLayoutEffect)(()=>{let K=e.slots.register({name:"conversation.session.header",priority:0,inject:()=>{let be=e.sessions.activeTarget.getSnapshot();return{sessionId:be?.partId||be?.sessionId||"",hooks:o}}},()=>null),se=e.slots.register({name:"settings.general.item",id:"color-scheme",order:1},()=>(0,B.createElement)(mu,{ctx:e})),le=e.slots.register({name:"settings.general.item",id:"standalone-info",order:2},()=>(0,B.createElement)(wg,{ctx:e,snapshot:n,hostIdentity:a})),Re=w.bind(),oe=iu(e,r,{manageLocale:!1,locationRoute:w,clusterButton:be=>(0,B.createElement)(pu,be),computerButton:({wide:be})=>(0,B.createElement)(B.Fragment,null,(0,B.createElement)(ll,{wide:be,onOpen:()=>k(!0)}),(0,B.createElement)(gl,{onOpen:l})),onInbox:c,onTransfer:i});return g(!0),()=>{g(!1),Re(),oe?.(),le(),se(),K()}},[e,r,o,n,a,l,c,i,w]);let y=(0,B.useSyncExternalStore)(e.sessions.activeTarget.subscribe,e.sessions.activeTarget.getSnapshot,e.sessions.activeTarget.getSnapshot),x=y?.partId||y?.sessionId||"",I=(0,B.useSyncExternalStore)(K=>e.slots.subscribe("sidebar.workspaces",K),()=>e.slots.getVersion("sidebar.workspaces"),()=>e.slots.getVersion("sidebar.workspaces")),C=(0,B.useSyncExternalStore)(K=>e.slots.subscribe("sidebar.settings",K),()=>e.slots.getVersion("sidebar.settings"),()=>e.slots.getVersion("sidebar.settings")),A=e.slots.entries("sidebar.workspaces")[0]?.inject?.()?.hooks?.roster,z=(0,B.useMemo)(()=>({wide:!0,renderSlot:f}),[f]),U=(0,B.useMemo)(()=>x?{sessionId:x}:null,[x]),q=e.get("workspaceReview"),te=(0,B.useSyncExternalStore)(q.subscribe,()=>q.getSnapshot()!==null,()=>q.getSnapshot()!==null);return(0,B.createElement)(B.Fragment,null,(0,B.createElement)(Wo,{sidebar:(0,B.createElement)(B.Fragment,null,(0,B.createElement)(mn,{slots:e.slots,name:"sidebar.workspaces",baseHooks:o,props:vg}),(0,B.createElement)("div",{className:"gb_footArea"},(0,B.createElement)("div",{className:"gb_footerActions"}),(0,B.createElement)("div",{className:"gb_settingsArea"},(0,B.createElement)(mn,{slots:e.slots,name:"sidebar.settings",baseHooks:o,props:z})))),header:(0,B.createElement)(B.Fragment,null,(0,B.createElement)("div",{className:"gb_headerLeading"}),U?(0,B.createElement)(mn,{slots:e.slots,name:"conversation.session.header",baseHooks:o,props:U}):null)},m?(0,B.createElement)(xg,{ctx:e,feed:t,client:r,hostIdentity:a}):(0,B.createElement)(kt,{variant:"boot",contained:!0,title:"Godbot",label:h("Setting up your Main Bot\u2026")})),(0,B.createElement)(mn,{slots:e.slots,name:"shell.overlay",baseHooks:o}),b&&(0,B.createElement)(cl,{close:()=>k(!1),onOpen:s}),te?(0,B.createElement)(B.Suspense,{fallback:(0,B.createElement)(kt,{variant:"panel",overlay:!0,label:h("Loading\u2026")})},(0,B.createElement)(hg,{state:q})):null,A&&!m?(0,B.createElement)(yg,{ctx:e,useRoster:K=>(0,B.useSyncExternalStore)(A.subscribe,()=>K(A.getSnapshot()),()=>K(A.getSnapshot()))}):null)}function px(e){return Ra(e)}export{ux as AppShell,Pa as applyColorScheme,px as createAppBaseHooks,Oa as readColorSchemePref};
