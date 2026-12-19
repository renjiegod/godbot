import{$a as qo,A as Bs,Aa as Di,B as sn,Ba as _i,C as Ms,Ca as ji,D as Bo,Da as ln,E as Ds,Ea as zi,F as _s,Fa as $i,G as js,Ga as Fi,H as zs,Ha as Ui,I as Mo,Ia as qi,Ja as Wi,K as qs,Ka as Gi,La as Vi,Ma as Hi,N as _o,Na as Ki,P as Ws,Pa as Ji,Q as Gs,Qa as Yi,R as Vs,Ra as Vn,S as Hs,Sa as Qi,T as Ks,Ta as Xi,U as Js,Ua as $o,V as Ys,Va as Zi,W as Qs,Wa as el,X as Xs,Xa as Fo,Y as Zs,Z as li,_ as ui,_a as ol,a as Xa,ab as Tn,b as _n,c as Za,ca as bi,d as er,da as gi,e as tr,ea as mi,f as nr,fa as fi,g as wr,ga as hi,h as zr,ha as vi,i as $r,ia as wi,ib as al,j as Lo,ja as yi,jb as rl,k as Kt,ka as xi,l as Mt,la as zo,m as Fr,ma as ki,mb as sl,n as Ur,na as Si,nb as Wo,o as Wr,oa as Ni,ob as cl,p as Gr,pa as Ci,pb as dl,q as Ns,qa as Ti,r as Cs,ra as Ei,s as Ts,sa as Ii,t as Es,ta as Ai,u as Is,ua as Ri,v as As,va as Li,w as Rs,wa as Oi,x as Ls,xa as Pi,y as Os,ya as Bi,z as Ps,za as Mi}from"./chunk-SLE52I6B.js";import{a as Et,b as Br,c as Mr,h as Dr,j as Nn,l as _r,n as jr,o as Ro,p as jo,q as pi}from"./chunk-GK2OKNHW.js";import{A as nl,D as Ut,E as Go,F as Vo,G as il,K as ll,L as qt,M as Kn,N as Lt,a as or,b as wn,c as ar,d as $t,e as ci,h as di,p as tl,t as Oe,u as Fe,v as Tt,w as Uo,x as vt,y as Jt,z as Hn}from"./chunk-5WRFD3YZ.js";import{a as zn,d as vr,e as To,f as Eo}from"./chunk-Q7ESSNCL.js";import{a as La,b as Oa,c as Pa}from"./chunk-B3Y3MYBT.js";import{a as vo,b as Aa,c as mn,e as Ra}from"./chunk-ZN7ZWOVP.js";import"./chunk-72RWITD6.js";import{a as Cn}from"./chunk-BQ2KCKSI.js";import{b as oi,d as ai,f as ri,i as si,k as ii}from"./chunk-YZIPZER7.js";import{$a as ls,$b as ks,Ab as hs,B as Ao,Bc as ni,Ca as Xr,Cb as vs,D as Nr,E as Cr,Ea as Zr,F as Er,Gb as ws,Ha as es,Ia as ts,Ib as rn,Ja as ns,M as Ir,Ma as os,Na as as,Nb as ys,Oa as rs,Q as Bt,S as Ar,Sa as ss,Ua as is,Zb as xs,a as Ht,ac as Ss,b as at,c as xn,d as ur,dc as Do,e as pr,f as br,ga as qr,gb as cs,hb as ds,hc as $s,i as jn,ib as us,ic as Fs,j as gr,k as mr,l as fr,lb as ps,m as hr,mb as bs,nb as gs,oa as an,oc as Us,pa as Vr,qa as Hr,qc as ei,rc as ti,s as Io,sb as ms,t as yr,ta as Kr,u as kn,ub as Po,v as xr,va as Jr,w as kr,x as $n,xa as Yr,ya as Qr,yb as fs,z as Sr}from"./chunk-2ZKZQNP4.js";import{A as No,B as Co,D as Tr,G as Rt,H as Oo,J as Gn,d as So,f as sr,g as ir,h as lr,q as yn,r as cr,y as dr}from"./chunk-ZOH6E75K.js";import"./chunk-XLKEEAZ3.js";import{Ba as Lr,D as Ga,Da as Or,Ea as Pr,F as Va,Fa as on,Ga as Wn,H as fn,I as yo,K as xo,L as hn,O as ko,P as Ha,Q as Ka,R as vn,S as Ja,W as nn,Y as Ya,Z as Qa,a as zt,d as tn,da as rr,e as Fa,ea as Ft,f as Ua,i as qa,j as Wa,ma as Ce,na as Fn,qa as Un,r as Dn,ra as qn,ta as Sn,za as Rr}from"./chunk-DCFK4OPP.js";import"./chunk-6LAT5ADO.js";import{a as kt}from"./chunk-X6MJXC4J.js";import{a as Ba,f as Gt,g as Vt}from"./chunk-RG2BBG6N.js";import{b as wo,c as jt,d as Da,j as _a,k as Mn,l as ja,m as za,n as $a}from"./chunk-TYOGNEH3.js";import{a as Ia}from"./chunk-EXEECD2M.js";import{a as Le,c as Pn,d as w,e as Ma,f as Bn}from"./chunk-INCW52EP.js";import{b as Ae}from"./chunk-6DHFEWGX.js";var M=Ae(Le(),1);var We=Ae(Le(),1);var ul=["--bt-skin-main","--bt-skin-sidebar","--bt-skin-card"],Cu=/^#([0-9a-f]{3,4}|[0-9a-f]{6}|[0-9a-f]{8})$/i,Tu=/^rgba?\(\s*([\d.]+)[\s,]+([\d.]+)[\s,]+([\d.]+)(?:\s*[,/]\s*([\d.]+)(%?))?\s*\)$/i;function En(e){let t=String(e??"").trim(),n=Cu.exec(t);if(n!==null){let o=n[1],r=l=>{let c=o.length<=4?o[l]+o[l]:o.slice(l*2,l*2+2);return Number.parseInt(c,16)},s=o.length===4||o.length===8?r(3)/255:1;return{r:r(0),g:r(1),b:r(2),a:s}}let a=Tu.exec(t);if(a!==null){let o=a[4]===void 0?1:a[5]==="%"?Number(a[4])/100:Number(a[4]);return{r:Number(a[1]),g:Number(a[2]),b:Number(a[3]),a:Math.max(0,Math.min(1,o))}}}var Jn=e=>Math.max(0,Math.min(255,Math.round(e))).toString(16).padStart(2,"0"),Yn=({r:e,g:t,b:n},a)=>`#${Jn(e)}${Jn(t)}${Jn(n)}${Jn(a*255)}`,pl=e=>En(e)?.a??1;function Eu({main:e,sidebar:t,colors:n},{minAlpha:a=.7}={}){let o={},r=c=>Math.min(1,Math.max(c,a)),s=pl(e),l=pl(t);if(s<1){let c=r(s);o["--bt-skin-main"]=Yn(En(n.main)??{r:252,g:252,b:252},c),o["--bt-skin-card"]=Yn(En(n.card)??{r:255,g:255,b:255},c)}return l<1&&(o["--bt-skin-sidebar"]=Yn(En(n.sidebar)??{r:247,g:247,b:247},r(l))),o}function bl(e,t,{minAlpha:n=.7}={}){let a=e?.body;if(a===void 0)return{};let r=a.hasAttribute?.("data-ds-dark-theme")===!0?t.dark:t.light,s={main:r.bg,sidebar:r.sidebar,card:r.card},l=e.defaultView?.getComputedStyle?.(a),c=i=>{let u=l?.getPropertyValue?.(i)?.trim()??"";if(u===""||En(u)!==void 0)return u;let p=e.createElement("canvas");p.width=p.height=1;let m=p.getContext("2d");m.fillStyle=u,m.fillRect(0,0,1,1);let[g,b,x,f]=m.getImageData(0,0,1,1).data;return Yn({r:g,g:b,b:x},f/255)};return Eu({main:c("--dsw-alias-bg-base"),sidebar:c("--dsw-specific-sidebar-fill"),colors:s},{minAlpha:n})}function gl(e,t){let n=e?.body;return{apply:()=>{if(n===void 0)return;let o=t()??{};for(let r of ul)o[r]===void 0?n.style.removeProperty(r):n.style.getPropertyValue?.(r)!==o[r]&&n.style.setProperty(r,o[r])},clear(){if(n!==void 0)for(let o of ul)n.style.removeProperty(o)}}}var oe=Ae(Le(),1);var Rl=Ae(Ia(),1);var ut=Ae(Le(),1);var Ho=Et.notify;function ml({before:e,after:t,viewing:n,focused:a,enabled:o,muted:r,group:s}){if(e===void 0||o!==!0||r===!0||n===!0&&a===!0)return;let l=e?.pendingInteraction!==void 0;if(t?.pendingInteraction!==void 0&&(!l||t.pendingInteraction!==e.pendingInteraction))return"question";if(s!==!0&&t?.completionUnread===!0&&e?.completionUnread!==!0)return"reply"}function fl({title:e,kind:t}){let n=String(e??"").trim().slice(0,60),a=w(t==="question"?"Waiting for your answer":"A new reply is waiting");return{title:n===""?"Godbot":n,body:a}}function hl(e){try{let t=JSON.parse(e??"null");if(t===null||typeof t!="object")return{enabled:!0,muted:{}};let n=t.muted!==null&&typeof t.muted=="object"?Object.fromEntries(Object.entries(t.muted).filter(([,a])=>a===!0)):{};return{enabled:t.enabled!==!1,muted:n}}catch{return{enabled:!0,muted:{}}}}function vl(e,t){let n=typeof t.enabled=="boolean"?t.enabled:e.enabled,a={...e.muted};return t.mute!==void 0&&(t.mute.on===!0?a[t.mute.id]=!0:delete a[t.mute.id]),{enabled:n,muted:a}}function wl(e){let t=0;for(let n of e??[])(n.unread===!0||n.pending===!0)&&(t+=1);return t}function yl({statuses:e,roster:t,approvals:n=[]}){let a=[];for(let[o,r]of[[!1,t.bots??[]],[!0,t.rooms??[]]])for(let s of r){let l=s.sessionId??s.id,c=e?.get(l),i=t.questions?.[l],u=n.filter(g=>o?g.roomId===s.id:g.roomId===void 0&&g.botId===s.id),p=c?.pendingInteraction,m=[...i?[`question:${i.id}`]:[],...u.map(g=>`approval:${g.id}`),...p!==void 0?[`interaction:${p?.id??p?.kind??"pending"}`]:[]].sort();c===void 0&&m.length===0||a.push({id:s.id,sessionId:l,name:s.name,group:o,unread:c?.completionUnread===!0,pending:m.length>0,status:{...c,pendingInteraction:m.length>0?m.join("|"):void 0}})}return a}var Iu=e=>Promise.resolve(Xn()?.notify?.(e)).catch(()=>{}),Xn=()=>typeof window>"u"?void 0:Ht(),Jo=()=>hl(typeof localStorage>"u"?null:localStorage.getItem(Ho)),Au=e=>{try{localStorage.setItem(Ho,JSON.stringify(e))}catch{}return e},Ko=new Set,Qn=Jo();function Ru(){let[,e]=(0,ut.useState)(0);return(0,ut.useEffect)(()=>{let t=()=>e(n=>n+1);return Ko.add(t),()=>{Ko.delete(t)}},[]),Qn}function xl(e){Qn=Au(vl(Qn,e));for(let t of Ko)t();return Qn}function kl({useSessions:e,useSessionStatus:t,useRoster:n,useWork:a,actions:o}){let r=a(u=>u),s=n(u=>u),l=t(u=>u),c=e(u=>Object.values(u.byId).find(p=>(p?.retainedBy?.mainView??0)>0)?.id??null),i=(0,ut.useRef)(new Map);return(0,ut.useEffect)(()=>{Xn()?.onOpenSession?.(p=>{o.openSession?.(p)})},[]),(0,ut.useEffect)(()=>{let u=Jo(),p=document.hasFocus?.()!==!1&&document.visibilityState!=="hidden",m=yl({statuses:l,roster:s,approvals:r.approvals}),g=new Map;for(let b of m){let{id:x,sessionId:f,name:h,group:y,status:k}=b,I=i.current.get(x);g.set(x,k);let T=ml({before:I,after:k,viewing:c===f,focused:p,enabled:u.enabled,muted:u.muted[x]===!0,group:y});T!==void 0&&Iu({sessionId:x,...fl({title:h,kind:T})})}i.current=g,Xn()?.setBadge?.(wl(m))},[l,c,s,r]),null}function Sl(){let e=Ru(),[t,n]=(0,ut.useState)(void 0);(0,ut.useEffect)(()=>{let o=!1;return Promise.resolve(Xn()?.notifyStatus?.()).then(r=>{o||n(r)}).catch(()=>{}),()=>{o=!0}},[]);let a=t==="denied";return(0,ut.createElement)("div",{className:"bt-set-row"},(0,ut.createElement)("div",{className:"bt-set-copy"},(0,ut.createElement)("span",null,w("Notifications")),(0,ut.createElement)("span",{className:"bt-set-hint"},w("Tell me when a Bot answers while I am looking elsewhere.")),a?(0,ut.createElement)("span",{className:"bt-set-hint bt-danger",role:"alert"},w("System notifications are turned off for Godbot. Unread marks still show them.")):null),(0,ut.createElement)("div",{className:"bt-set-control"},(0,ut.createElement)(rn,{label:w("Notifications"),on:e.enabled===!0,onChange:o=>xl({enabled:o})})))}function Yo(e){return Jo().muted[e]===!0}function Nl(e){return xl({mute:{id:e,on:!Yo(e)}})}function Qo({mode:e,plain:t=!1}){return{shell:e==="bot",conversation:e==="bot"&&!t}}var cn=["shell","conversation"];function Cl(e,t){for(let n of[...e].reverse())try{n?.()}catch(a){console.warn(`[Godbot] ${t}`,a)}}function Tl(e,{onError:t}={}){let n={shell:[],conversation:[]},a=l=>{let c=n[l];n[l]=[],Cl(c,`withdraw ${l}`)},o=l=>{let c=[];try{for(let i of e[l]())i&&c.push(i());return n[l]=c,!0}catch(i){return Cl(c,`roll back ${l}`),console.warn(`[Godbot] install ${l}`,i),t?.(l,i),!1}},r={},s={reconcile(l){r=l;for(let c of[...cn].reverse())l[c]||a(c);for(let c of cn)if(!(!l[c]||n[c].length>0)&&!o(c))break},remount(l,c=r){if(cn.includes(l)){for(let i of cn.slice(cn.indexOf(l)+1))a(i);a(l),s.reconcile(c)}},dispose(){for(let l of[...cn].reverse())a(l)}};return s}function dn(e,{priority:t,key:n,id:a}){if(t===void 0)return;let o=e.filter(r=>(n===void 0||r.options?.key===n)&&(a===void 0||r.options?.id===a)).map(r=>(r.options?.priority??0)-1);return Math.min(t,...o)}var Lu=Gt(()=>import("./settings-IUD247HB.js").then(e=>({default:e.SettingsDialog}))),Ou={"settings.launcher":{kind:"single",scope:"root"},"settings.trigger":{kind:"single",scope:"root"},"settings.header":{kind:"single",scope:"root"},"settings.action":{kind:"list",scope:"root"},"settings.close":{kind:"single",scope:"root"},"settings.section":{kind:"list",scope:"root"},"settings.section.icon":{kind:"list",scope:"root",inline:!0},"settings.onboarding":{kind:"list",scope:"root"},"settings.general.item":{kind:"list",scope:"root"}},Pu=new Set(["welcome-notice"]),Bu=160,Mu=2e3,Du=800,Ll=new Set(["checking","downloading","verifying","installing"]);function Zo(e){let t=e,n=new Set;return{getSnapshot:()=>t,subscribe:a=>(n.add(a),()=>n.delete(a)),set:a=>{t=typeof a=="function"?a(t):a;for(let o of[...n])o()}}}var _u=e=>(typeof e=="function"?e():e)??"";function Xo(e,t,n,a){let o=-1,r=-1,s=[];return{getSnapshot:()=>{let l=e.getVersion(n),c=t()?.getSnapshot?.()?.revision??0;return(l!==o||c!==r)&&(o=l,r=c,s=a(e.entries(n))),s},subscribe:l=>{let c=[e.subscribe(n,l)],i=t();return typeof i?.subscribe=="function"&&c.push(i.subscribe(l)),()=>{for(let u of c)u()}}}}var Ol=(e,t)=>e.order-t.order,ju=e=>e.map(t=>({id:t.options.id??"",order:t.options.order??0,label:_u(t.options.label)})).sort(Ol),Pl=e=>e.map(t=>({id:t.options.id??"",order:t.options.order??0})).sort(Ol),zu=e=>Pl(e).filter(t=>!Pu.has(t.id));function $u(e){let t=Zo({failed:!1,opening:!1}),n=!0,a=!1,o=e?.subscribe(r=>{n&&(a=!0,t.set(s=>({...s,presentation:r,failed:!1})))});return e?.status().then(r=>{n&&!a&&t.set(s=>({...s,presentation:r}))},()=>{n&&!a&&t.set(r=>({...r,failed:!0}))}),{store:t,open:()=>{let r=t.getSnapshot();!n||e===void 0||r.opening||Ll.has(r.presentation?.phase)||(t.set({...r,opening:!0}),e.open().catch(()=>{n&&t.set(s=>({...s,failed:!0}))}).finally(()=>{n&&t.set(s=>({...s,opening:!1}))}))},dispose:()=>{n=!1,o?.()}}}function Fu(e){let t=Object.values(e?.byId??{}).find(n=>(n?.retainedBy?.mainView??0)>0);return e?.phase==="ready"&&(t===void 0||t.blank===!0)}function Uu({steps:e,requested:t,active:n,completed:a}){return t!==void 0?e.find(o=>o.id===t):n?e.find(o=>!a.has(o.id)):void 0}function qu(e){let[t,n]=(0,oe.useState)(!1),[a,o]=(0,oe.useState)(!1),r=(0,oe.useRef)(e),s=(0,oe.useRef)(void 0);return(0,oe.useLayoutEffect)(()=>{let l=r.current;if(r.current=e,e!=="connected"){n(!1);return}(l==="disconnected"||l==="connecting")&&n(!0)},[e]),(0,oe.useLayoutEffect)(()=>{if(!t||a)return;let l=setTimeout(()=>n(!1),Mu);return()=>clearTimeout(l)},[t,a]),(0,oe.useLayoutEffect)(()=>{if(e==="connecting"){s.current=Date.now();return}let l=s.current;if(l===void 0)return;s.current=void 0;let c=Du-(Date.now()-l);if(c<=0)return;o(!0);let i=setTimeout(()=>o(!1),c);return()=>{clearTimeout(i),o(!1)}},[e]),e==="connecting"||a?"connecting":e==="disconnected"?"disconnected":t?"recovered":void 0}var El={check:"Could not check for updates. Try again later.","check-network":"Could not check for updates. Check your connection and try again.",download:"Could not download the update. Try again.","download-network":"Could not download the update. Check your connection and try again.",install:"Could not install the update. Try again later.","install-network":"Could not install the update. Check your connection and try again.","stop-failed":"Tasks could not stop safely, so the update was not installed. Try again later.","tasks-changed":"New tasks started. Confirm again to stop them and update.","tasks-unavailable":"Task status is not available. Try again when the workspace is ready.","fullscreen-timeout":"Could not leave full screen. Leave full screen and try again."};function Bl(e){let{presentation:t,failed:n}=e;if(n||t===void 0)return{label:w("Retry update"),detail:w("Retry update")};let a={idle:"",checking:w("Checking for updates\u2026"),available:w("New version"),downloading:w("{percent}%",{percent:t.percent??0}),verifying:w("Verifying the update\u2026"),installing:w("Getting ready to restart\u2026"),ready:w("Install and restart"),error:w("Retry update")}[t.phase]??"";return t.phase==="checking"||t.phase==="verifying"||t.phase==="installing"?{label:a,detail:t.version??a}:t.phase==="error"?{label:a,detail:w(El[t.failure??"install"]??El.install)}:t.phase==="downloading"&&t.version!==void 0?{label:a,detail:w("Downloading the update: {percent}%, version {version}",{percent:t.percent??0,version:t.version})}:{label:a,detail:t.version===void 0?a:w("{label}: {version}",{label:a,version:t.version})}}var Ml=e=>e.failed||e.presentation!==void 0&&e.presentation.phase!=="idle";function Wu({view:e,hidden:t,onOpen:n}){if(t||!Ml(e))return null;let a=Bl(e),o=e.failed||e.presentation?.phase==="error",r=e.opening||Ll.has(e.presentation?.phase);return(0,oe.createElement)(Mn,{label:a.detail,side:"top"},(0,oe.createElement)("button",{type:"button",className:"bt-dsh-update","aria-label":a.label,"aria-disabled":r,onClick:()=>{r||n()}},(0,oe.createElement)("span",{className:"bt-dsh-update-icon","aria-hidden":!0},o?(0,oe.createElement)("span",{className:"bt-dsh-update-dot"}):r?(0,oe.createElement)($a,{size:14,className:"bt-spin"}):(0,oe.createElement)(za,{size:14})),(0,oe.createElement)("span",null,a.label)))}function Gu({useDesktopUpdate:e,useConnectionState:t}){let n=e(r=>r),a=t(r=>r);if((a==="disconnected"||a==="connecting")&&n.presentation?.phase!=="installing"||!Ml(n))return null;let o=Bl(n);return(0,oe.createElement)(Mn,{label:o.detail,side:"right"},(0,oe.createElement)("span",{role:"img","aria-label":o.label,className:"bt-dsh-update-badge"}))}function Vu({wide:e}){return(0,oe.createElement)(oe.Fragment,null,(0,oe.createElement)(fn),e?(0,oe.createElement)("span",{className:"bt-settings-trigger-label"},w("Settings")):null)}function Hu(e){let{wide:t,renderSlot:n,actions:a,useUi:o,useRoster:r,useUpdate:s,useSessions:l,useSections:c,useGeneralItems:i,useOnboardingSteps:u,useOnboardingRequest:p,useConnectionState:m,useDesktopUpdate:g,useSettingsShortcut:b,reconnect:x,openDesktopUpdate:f,openOnboarding:h,finishOnboarding:y,holdSeat:k}=e,I=o(B=>B.settings),T=r(B=>B),P=c(B=>B),A=i(B=>B),j=u(B=>B),U=p(B=>B),q=m(B=>B),te=g(B=>B),J=b(B=>B),ae=l(Fu),[le,Ee]=(0,oe.useState)(()=>new Set);(0,oe.useEffect)(()=>{ae||Ee(new Set)},[ae]);let ne=Uu({steps:j,requested:U,active:ae,completed:le}),ue=(0,oe.useRef)(ne);(0,oe.useEffect)(()=>{let B=ue.current===void 0&&ne!==void 0;ue.current=ne,B&&I&&a.closeSettings()},[ne,I]);let Be=B=>{y(),Ee(C=>C.has(B)?C:new Set([...C,B]))},Ie=qu(q),Xe=te.presentation?.phase==="installing",[Me,Ze]=on(I,Bu),me=!!Me;(0,oe.useEffect)(()=>me?a.holdSettingsLook?.():void 0,[me]),(0,oe.useLayoutEffect)(()=>k?.(),[]);let xe=I!=null,je=()=>a.openSettings("general");return(0,oe.createElement)(oe.Fragment,null,(0,oe.createElement)("div",{className:"bt-settings-row","data-rail":t?void 0:""},n("settings.launcher",{wide:t,settingsOpen:xe,openSettings:je,openOnboarding:h,...J?.keys?.length?{settingsShortcut:{keys:J.keys,aria:J.aria}}:{}},{fallback:(0,oe.createElement)(Mn,{disabled:xe,label:w("Settings"),shortcutKeys:J?.keys},(0,oe.createElement)("button",{type:"button",className:"bt-settings-trigger","aria-label":w("Settings"),"aria-keyshortcuts":J?.aria,"aria-haspopup":"dialog","aria-expanded":xe,onClick:je},n("settings.trigger",{wide:t})))}),(0,oe.createElement)(ja,{state:t&&!Xe?Ie:void 0,disconnectedLabel:w("Connection lost. Refresh to retry"),connectingLabel:w("Reconnecting"),recoveredLabel:w("Connected"),reconnectActionLabel:w("Connection lost. Reconnect now"),restartActionLabel:w("Connection dropped and retrying. Reconnect now"),onReconnect:x}),t?(0,oe.createElement)(Wu,{view:te,hidden:Ie!==void 0&&!Xe,onOpen:f}):null),Me?(0,Rl.createPortal)((0,oe.createElement)(Vt,{fallback:(0,oe.createElement)(kt,{variant:"panel",overlay:!0,label:w("Loading\u2026")})},(0,oe.createElement)(Lu,{page:Me.page,id:Me.id,roster:T,actions:a,useUpdate:s,leaving:Ze,dsh:{sections:P,items:A,renderSlot:n}})),document.body):null,ne!==void 0?n("settings.onboarding",{stepId:ne.id,explicit:U!==void 0,complete:()=>Be(ne.id),openSection:B=>{y(),a.openSettings(...Ku(B))}},{only:ne.id}):null)}function Ku(e){return e==="general"?["general"]:e==="models"?["models"]:["dsh",e]}function Il(e,t,n){let a=e?.version!==t?.version?"version":"commit";return[e?.[a]??n,t?.[a]??n]}function Al({label:e,from:t,to:n,done:a}){return(0,oe.createElement)(oe.Fragment,null,(0,oe.createElement)("span",{className:"bt-release-label"},e),(0,oe.createElement)("span",{className:`bt-release-name${a?" bt-release-faded":""}`},t),(0,oe.createElement)("span",{"aria-hidden":!0,className:`bt-release-line${a?" bt-release-done":""}`}),(0,oe.createElement)("span",{className:`bt-release-name${a?"":" bt-release-faded"}`},n))}function Ju({useReleaseChange:e,dismissRelease:t,reloadPage:n}){let a=e(i=>i);if(a==null)return null;let o=w("Unknown"),[r,s]=Il(a.previous,a.host,o),[l,c]=Il(a.page,a.host,o);return(0,oe.createElement)(jt,{title:w("The service version changed"),close:t,closeLabel:w("Not now"),dismissOnBackdrop:!0},(0,oe.createElement)("p",null,w("This page paused live updates. Reload to load the new version.")),(0,oe.createElement)("div",{className:"bt-release-grid"},(0,oe.createElement)(Al,{label:w("Service"),from:r,to:s,done:!0}),(0,oe.createElement)(Al,{label:w("Page"),from:l,to:c,done:!1})),(0,oe.createElement)("div",{className:"gb-modal-actions bt-release-actions"},(0,oe.createElement)("button",{type:"button",onClick:t},w("Not now")),(0,oe.createElement)("button",{type:"button",className:"gb-modal-primary",onClick:n},w("Reload to load the new version"))))}function Yu({useDocument:e,openDocument:t,loadDocument:n}){let a=e(o=>o);return(0,oe.useEffect)(()=>{n()},[]),a.status!=="ready"?null:(0,oe.createElement)("div",{className:"bt-doc-action"},a.error?(0,oe.createElement)("span",{className:"bt-danger bt-set-hint",role:"alert"},w("Could not open the settings file")):null,(0,oe.createElement)("button",{type:"button",className:"bt-soft bt-soft-sm",disabled:a.opening,onClick:t},w("Open settings file")))}function Qu(e,t){let n=Zo({status:"idle",opening:!1,error:null}),a=null,o=()=>{let r=e.getSnapshot();if(r.view===void 0){r.error!==null&&r.error!==void 0&&n.set(s=>({...s,status:"unavailable",error:r.error}));return}n.set(s=>({...s,status:r.view.hasDocument?"ready":"unavailable",error:null}))};return{store:n,load:async()=>{a??=e.subscribe(o),n.set(r=>({...r,status:r.status==="ready"?"ready":"loading",error:null})),await e.ensure(),o()},open:async()=>{let r=n.getSnapshot();if(!(r.status!=="ready"||r.opening)){n.set(s=>({...s,opening:!0,error:null}));try{let s=await t();s.ok||n.set(l=>({...l,error:s.error?.message??"failed"}))}catch(s){n.set(l=>({...l,error:String(s?.message??s)}))}finally{n.set(s=>({...s,opening:!1}))}}},dispose:()=>{a?.(),a=null}}}function Xu({useDeveloperTools:e,setEnabled:t}){let n=e(l=>l),[a,o]=(0,oe.useState)(!1),[r,s]=(0,oe.useState)(!1);return(0,oe.createElement)("div",{className:"bt-set-row"},(0,oe.createElement)("div",{className:"bt-set-copy"},(0,oe.createElement)("span",null,w("Show code work view")),r?(0,oe.createElement)("span",{className:"bt-set-hint bt-danger",role:"alert"},w("Could not save. Try again.")):null),(0,oe.createElement)("div",{className:"bt-set-control"},(0,oe.createElement)(rn,{label:w("Show code work view"),on:n===!0,disabled:a||n===void 0,onChange:l=>{o(!0),s(!1),Promise.resolve(t(l)).catch(()=>s(!0)).finally(()=>o(!1))}})))}function Zu(e){let t=0;return{hold:()=>{t+=1,e?.set(!0);let n=!1;return()=>{n||(n=!0,t-=1,t===0&&e?.set(!1))}}}}function Dl(e,{face:t,actions:n,ui:a,held:o}){let r=e.slots,s=()=>e.get("locale"),l=Zo(void 0),c=T=>{n.closeSettings(),l.set(T)},i=()=>l.set(void 0),u=globalThis.dshDesktop,p=$u(u?.protocolVersion===1?u.updates:void 0),m={getSnapshot:()=>e.get("connection")?.state.getSnapshot(),subscribe:T=>e.get("connection")?.state.subscribe(T)??(()=>{})},g={getSnapshot:()=>e.get("shortcuts")?.catalog.getSnapshot().find(T=>T.id==="settings.open"),subscribe:T=>e.get("shortcuts")?.catalog.subscribe(T)??(()=>{})},b=Xo(r,s,"settings.section",ju),x=Xo(r,s,"settings.general.item",Pl),f=Xo(r,s,"settings.onboarding",zu),h=Zu(o),y=()=>{let T=t();return{...T,reconnect:()=>e.get("connection")?.reconnect(),openDesktopUpdate:()=>p.open(),openOnboarding:c,finishOnboarding:i,holdSeat:h.hold,hooks:{...T.hooks,sections:b,generalItems:x,onboardingSteps:f,onboardingRequest:l,connectionState:m,desktopUpdate:p.store,settingsShortcut:g}}},k=[()=>p.dispose(),r.inject("sidebar.settings",()=>{let T;try{T=r.register({name:"sidebar.settings",inject:y,children:Ou},Hu)}catch(A){return console.warn("[Godbot] DSH settings shell is on; Godbot settings show its own pages only",A),()=>{}}let P=r.inject("settings.trigger",()=>r.register({name:"settings.trigger"},Vu));return()=>{P(),T()}})];u?.protocolVersion===1&&k.push(r.inject("sidebar.toggle.badge",()=>r.register({name:"sidebar.toggle.badge",inject:()=>({hooks:{desktopUpdate:p.store,connectionState:m}})},Gu)));let I=[e.inject(["shortcuts"],T=>{T.effect(()=>T.shortcuts.register({id:"settings.open",label:()=>w("Open settings"),aliases:["settings","preferences"],defaults:{"desktop:macos":{code:"Comma",modifiers:["primary"]},"desktop:windows":{code:"Comma",modifiers:["primary"]},"desktop:linux":{code:"Comma",modifiers:["primary"]},"web:macos":{code:"Comma",modifiers:["primary","alt"]},"web:windows":{code:"Comma",modifiers:["primary","alt"]}},regions:["page","editable","terminal"],modals:["settings"],resolve:({modal:P})=>a.getSnapshot().settings?{status:"handled",run:()=>n.closeSettings()}:P!==null&&P!=="settings"?{status:"blocked",reason:"modal"}:{status:"handled",run:()=>n.openSettings("general")}}),"godbot: settings command")}),e.inject(["modules"],T=>{let P="shell.overlay",A="host-release-change";T.effect(()=>r.inject(P,()=>r.register({name:P,id:A,priority:dn(r.entries(P),{id:A,priority:-100}),inject:()=>({dismissRelease:()=>T.modules.entries.dismissRelease(),reloadPage:()=>globalThis.location.reload(),hooks:{releaseChange:T.modules.entries.releaseChange}})},Ju)),"godbot: host release prompt")}),e.effect(()=>r.inject("settings.general.item",()=>r.register({name:"settings.general.item",id:"notifications",order:5},Sl)),"godbot: notifications row"),e.inject(["configForms"],T=>{T.effect(()=>r.inject("settings.general.item",()=>r.register({name:"settings.general.item",id:"developer-tools",order:15,inject:()=>({hooks:{developerTools:T.configForms.developerTools.enabled},setEnabled:async P=>{let A=T.configForms.get("ui-settings"),j=A.getSnapshot().value?.enabled,U=Date.now();await T.configForms.developerTools.setEnabled(P),j!==void 0&&j!==P&&A.getSnapshot().value?.enabled===P&&e.get("productAnalytics")?.track("code_work_view_toggle",{is_enabled:P},U)}})},Xu)),"godbot: code work view row")}),e.inject(["remote","remote.settings","configForms"],T=>{T.remote.$host?.isLoopback&&T.effect(()=>{let P=Qu(T.configForms.describe(),()=>T.remote.settings.openSettingsDocument()),A=r.inject("settings.action",()=>r.register({name:"settings.action",id:"open-document",order:0,inject:()=>({hooks:{document:P.store},openDocument:()=>{P.open()},loadDocument:()=>{P.load()}})},Yu));return()=>{A(),P.dispose()}},"godbot: settings file action")})];return{openOnboarding:c,dispose:()=>{for(let T of I)T.dispose();for(let T of k)T()}}}var _l=`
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
`;var jl="@deepseek-ai/dsh-experimental-voice-input-bundle",zl=new Set(["ready","standby","waking"]);async function ta(e){let t=await e.catalog();if(!t?.ok)throw new Error(t?.error?.message??"Speech catalog failed");let n=t.value,a=n.providers.find(o=>o.id===n.selection.providerId);return{catalog:n,usable:zl.has(a?.preparation?.phase)}}async function $l(e,t){try{return(await e.prepare(t))?.ok!==!1}catch{return!1}}function Fl(e){let t=e.providers.find(a=>a.id===e.selection.providerId)?.preparation;return t===void 0?{state:"done",failed:!1}:zl.has(t.phase)?{state:"usable"}:t.phase==="failed"||t.phase==="cancelled"||t.phase==="unprepared"?{state:"done",failed:t.phase==="failed"}:{state:"waiting",pct:t.phase==="downloading"&&t.totalBytes?Math.floor(t.completedBytes/t.totalBytes*100):void 0}}function ep(e,t=16e3){let n=new Uint8Array(44+e.length*2),a=new DataView(n.buffer),o=(r,s)=>{for(let l=0;l<s.length;l+=1)n[r+l]=s.charCodeAt(l)};return o(0,"RIFF"),a.setUint32(4,36+e.length*2,!0),o(8,"WAVEfmt "),a.setUint32(16,16,!0),a.setUint16(20,1,!0),a.setUint16(22,1,!0),a.setUint32(24,t,!0),a.setUint32(28,t*2,!0),a.setUint16(32,2,!0),a.setUint16(34,16,!0),o(36,"data"),a.setUint32(40,e.length*2,!0),e.forEach((r,s)=>{let l=Math.max(-1,Math.min(1,r));a.setInt16(44+s*2,l<0?Math.round(l*32768):Math.round(l*32767),!0)}),n}function tp(e){let t="";for(let n=0;n<e.length;n+=32768)t+=String.fromCharCode(...e.subarray(n,n+32768));return btoa(t)}var ea=(e,t)=>Object.assign(new Error(e),{kind:e,cause:t});async function Ul(){let e=navigator.mediaDevices;if(!e?.getUserMedia||typeof MediaRecorder>"u")throw ea("unavailable");let t;try{t=await e.getUserMedia({audio:{echoCancellation:!0,noiseSuppression:!0},video:!1})}catch(i){throw ea(i?.name==="NotAllowedError"?"blocked":"failed",i)}let n=new AudioContext,a=n.createAnalyser();a.fftSize=512,n.createMediaStreamSource(t).connect(a);let o=new Float32Array(a.fftSize),r=new MediaRecorder(t),s=[];r.ondataavailable=i=>{i.data.size>0&&s.push(i.data)},r.start();let l=!1,c=()=>{l||(l=!0,r.state!=="inactive"&&r.stop(),t.getTracks().forEach(i=>i.stop()),n.close().catch(()=>{}))};return{level(){if(l)return 0;a.getFloatTimeDomainData(o);let i=0;for(let u of o)i+=u*u;return Math.min(1,Math.sqrt(i/o.length)*4)},cancel:c,async finish(i){if(l||r.state==="inactive")return c(),null;try{await new Promise(x=>{r.onstop=x,r.stop()}),t.getTracks().forEach(x=>x.stop());let u=new Blob(s,{type:r.mimeType});if(u.size===0)return null;let p=await n.decodeAudioData(await u.arrayBuffer()),m=Math.max(1,Math.floor(Math.min(p.duration,i)*16e3)),g=new OfflineAudioContext(1,m,16e3),b=g.createBufferSource();return b.buffer=p,b.connect(g.destination),b.start(),ep((await g.startRendering()).getChannelData(0))}finally{c()}}}}async function ql(e,t,n,a){if(n.byteLength>t.maxAudioBytes)throw ea("too-long");let o=await e.transcribe({audioBase64:tp(n),...t.selection},a);if(!o?.ok)throw Object.assign(new Error(o?.error?.message??"Transcription failed"),{kind:"service"});return String(o.value?.text??"").trim()}function Wl(e,t){let n=e?.timeline?.turns?.get(t);if(n===void 0)return;let a=n.data?.get("turn-tail")?.closing;if(a!==void 0)return a===null?"":(a.blocks??[]).filter(o=>o.kind==="text"&&o.text.trim()!=="").map(o=>o.text).join(`

`)}function Gl({loud:e=.12,quiet:t=.06,quietMs:n=1200}={}){let a=0,o=0;return(r,s)=>r>=e?(a||=s,o=0,"speech"):a?(r<t&&(o||=s),o&&s-o>=n?"done":"speech"):"waiting"}var Vl=e=>e.find(t=>t.store&&typeof t.inject=="function");function np(e,t){let n=Vl(e);return{...n?{store:n.store}:{},inject:(...a)=>{let o=n?.inject(...a)??{},r=t();return{...o,...r,hooks:{...o.hooks,...r.hooks}}}}}function Hl(e,t,n,a){let o="conversation.session.header",r,s,l=()=>{let i=e.entries(o).filter(p=>p.component!==n),u=Vl(i);s&&r===u||(s?.(),r=u,s=e.register({name:o,priority:dn(i,{priority:a}),...np(i,t)},n))},c=e.subscribe(o,l);try{l()}catch(i){throw c(),i}return()=>{c(),s?.()}}var Yt=Ae(Le(),1);function Kl(e){if(typeof e!="string"||!e.includes("?"))return null;let t=new URLSearchParams(e.slice(e.indexOf("?")+1)),n=t.get("sessionId"),a=t.get("seq"),o=t.get("index"),r=a===null?NaN:Number(a),s=o===null?NaN:Number(o);return typeof n!="string"||n===""||!Number.isInteger(r)||!Number.isInteger(s)?null:{sessionId:n,seq:r,index:s}}function Jl({actionUrl:e,available:t=!0,pending:n=!1}){let[a,o]=(0,Yt.useState)(!1),[r,s]=(0,Yt.useState)(null),l=Kl(e);return l===null?null:(0,Yt.createElement)("span",{className:"bt-file-save"},(0,Yt.createElement)("button",{type:"button",className:"bt-soft bt-soft-sm",disabled:a||n||t!==!0,onClick:()=>{o(!0),s(null),(async()=>{let i=[],u;for await(let g of Da(Ce,l))i.push(g.data),u=g;let p=URL.createObjectURL(new Blob(i,{type:u.mime})),m=Object.assign(document.createElement("a"),{href:p,download:u.name});document.body.append(m),m.click(),m.remove(),setTimeout(()=>URL.revokeObjectURL(p),1e4)})().catch(i=>s(i?.message??w("Could not save this file"))).finally(()=>o(!1))}},a?w("Saving\u2026"):w("Save")),r===null?null:(0,Yt.createElement)("span",{className:"bt-set-hint",role:"alert"},r))}function Yl(e,t){return(n,a)=>e?.get?.("chatFileMentions")?.forClosing(n,t,a)}var He=Ae(Le(),1);var wt=Ae(Ia(),1);var se=Ae(Le(),1);var it=Ae(Le(),1);var op=1500,Ql=[],ap=[],rp=3e3,na=e=>typeof e=="string"&&e.length>op?e:null,sp=e=>`Pasted text (${e.length} characters).txt`,ip=(e,t)=>e.attachmentId===null||t.includes(e.attachmentId);function lp(e){let t=e.querySelector('[data-slot="conversation.input.attachments"] [role="group"]');return t===null?[]:[...t.children].map(n=>{let a=n.querySelector("img[alt]")?.getAttribute("alt")??"";return a!==""?a:n.querySelector("[title]")?.getAttribute("title")??""})}function cp(e,t,n){if(n.length!==t.length)return[];let a=new Set;for(let r of e)r.attachmentId!==null&&a.add(r.attachmentId);let o=[];for(let r of e){if(r.attachmentId!==null||!r.name)continue;let s=n.findIndex((l,c)=>l===r.name&&!a.has(t[c]));s!==-1&&(a.add(t[s]),o.push({blockId:r.id,attachmentId:t[s]}))}return o}function dp({block:e,inputActions:t,draft:n=""}){let a=e?.text??"";return a===""||!t?!1:(e.attachmentId&&typeof t.removeAttachment=="function"&&t.removeAttachment(e.attachmentId),typeof t.insertText=="function"&&t.insertText(a,t.captureInsertion())||t.setDraft?.(`${n}${a}`),!0)}function up({event:e,card:t,sessionId:n,actions:a}){if((e.clipboardData?.files?.length??0)>0)return null;let o=na(e.clipboardData?.getData("text/plain")??"");if(o===null)return null;let r=t.querySelector("input[type=file]");if(r==null)return null;let s=new File([o],sp(o),{type:"text/plain"});e.preventDefault(),e.stopPropagation();let l=new DataTransfer;return l.items.add(s),r.files=l.files,r.dispatchEvent(new Event("change",{bubbles:!0})),a.addPaste(n,o,s.name),s.name}function oa({text:e,onPutBack:t,onRemove:n}){return(0,it.createElement)("div",{className:"bt-paste-card"},(0,it.createElement)("span",{className:"bt-paste-icon","aria-hidden":!0},(0,it.createElement)(Va)),(0,it.createElement)("span",{className:"bt-paste-label"},w("Pasted text \xB7 {count} characters",{count:e.length.toLocaleString()})),t===void 0?null:(0,it.createElement)("button",{type:"button",className:"bt-paste-put",title:w("Put back into the box"),onClick:t},w("Put back")),(0,it.createElement)("button",{type:"button",className:"bt-paste-x","aria-label":w("Remove pasted text"),title:w("Remove pasted text"),onClick:n},"\xD7"))}function Xl({sessionId:e,inputActions:t,useUi:n,useInput:a,actions:o}){let r=n(c=>c.paste?.[e])??Ql,s=a?.(c=>c.draft)??"";if(r.length===0)return null;let l=c=>{c.attachmentId&&typeof t?.removeAttachment=="function"&&t.removeAttachment(c.attachmentId),o.removePaste(e,[c.id])};return(0,it.createElement)("div",{className:"bt-paste-dock"},r.map(c=>(0,it.createElement)(oa,{key:c.id,text:c.text,onPutBack:()=>{dp({block:c,inputActions:t,draft:s})&&o.removePaste(e,[c.id])},onRemove:()=>l(c)})))}function Zl({sessionId:e,inputActions:t,useInput:n,useUi:a,actions:o}){let r=(0,it.useRef)(null),s=a(i=>i.paste?.[e])??Ql,l=n?.(i=>i.attachmentIds)??ap,c=(0,it.useRef)({blocks:s,ids:l});return c.current={blocks:s,ids:l},(0,it.useEffect)(()=>{if(!s.some(m=>m.attachmentId===null))return;let i=r.current?.closest("[data-composer-card]");if(i==null)return;let u=()=>{let{blocks:m,ids:g}=c.current;if(!m.some(x=>x.attachmentId===null))return;let b=cp(m,g,lp(i));b.length>0&&o.linkPastes(e,b)};u();let p=new MutationObserver(u);return p.observe(i,{childList:!0,subtree:!0}),()=>p.disconnect()},[l,s]),(0,it.useEffect)(()=>{let i=c.current.blocks.filter(u=>!ip(u,l));i.length>0&&o.removePaste(e,i.map(u=>u.id))},[l]),(0,it.useEffect)(()=>{let i=s.filter(p=>p.attachmentId===null);if(i.length===0)return;let u=setTimeout(()=>{for(let p of i){let m=c.current.blocks.find(g=>g.id===p.id);m===void 0||m.attachmentId!==null||(t?.insertText?.(p.text,t?.captureInsertion?.()),o.removePaste(e,[p.id]))}},rp);return()=>clearTimeout(u)},[s]),(0,it.useEffect)(()=>{let i=r.current?.closest("[data-composer-card]");if(i==null)return;let u=()=>{for(let m of s)if(m.attachmentId!==null)for(let g of i.querySelectorAll("[title]"))g.getAttribute("title")===m.name&&g.setAttribute("data-bt-paste","")};u();let p=new MutationObserver(u);return p.observe(i,{childList:!0,subtree:!0}),()=>p.disconnect()},[s,l]),(0,it.useEffect)(()=>{let i=r.current?.closest("[data-composer-card]");if(i==null)return;let u=p=>{up({event:p,card:i,sessionId:e,actions:o})};return i.addEventListener("paste",u,!0),()=>i.removeEventListener("paste",u,!0)},[e]),(0,it.createElement)("span",{ref:r,className:"bt-paste-guard","aria-hidden":!0})}var ec=`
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
`;function tc({mode:e,sectionId:t=null,paneLeft:n,roster:a,actions:o}){let[r,s]=(0,se.useState)(""),[l,c]=(0,se.useState)([]),[i,u]=(0,se.useState)(e==="group"),[p,m]=(0,se.useState)(null),[g,b]=(0,se.useState)(""),[x,f]=(0,se.useState)(null),[h,y]=(0,se.useState)(!1),[k,I]=(0,se.useState)(""),[T,P]=(0,se.useState)(0),[A,j]=(0,se.useState)(e==="create"?{name:"",fromList:!1,sectionId:t}:null),U=(0,se.useRef)(null),q=(0,se.useRef)(null),te=()=>`${g}${x?.text??""}`,J=()=>o.closeOverlay();an(J);let ae=r.trim().toLowerCase(),le=a.bots.filter(L=>(!i||!L.private)&&!l.includes(L.id)&&L.id!==p&&(ae===""||L.name.toLowerCase().includes(ae)||(L.role??"").toLowerCase().includes(ae))),Ee=i&&p===null,ne=a.bots.some(L=>L.name.toLowerCase()===ae),ue=l.map(L=>a.byId[L]).filter(Boolean),Be=async L=>{if(!h){I(""),y(!0);try{await L()}catch(W){I(W?.message??String(W))}finally{y(!1)}}},Ie=L=>{c(W=>[...W,L.id]),s(""),P(0),U.current?.focus()},Xe=L=>{m(L.id),s(""),P(0),U.current?.focus()},Me=L=>Be(async()=>{if(Ee){Xe(L);return}if(i||l.length>0){Ie(L);return}(L.hidden||t&&L.sectionId!==t)&&await o.setFlags(L.id,{...L.hidden?{hidden:!1}:{},...t?{sectionId:t}:{}}),te().trim()&&await o.send(L.id,te().trim()),o.openSession(L.id),J()}),Ze=()=>{h||(I(""),j({name:r.trim()!==""&&!ne?r.trim():"",fromList:!0,sectionId:t}))},me=L=>{J(),o.openSession(L.id),o.openBotDetails(L.id)},xe=async()=>{if(p===null||l.length===0)return;let L=te().trim(),W=await o.createRoom([p,...l],{admin:p,...t?{sectionId:t}:{},...L?{}:{greet:!0}});L&&await o.send(W.id,L),o.openSession(W.id),J()},je=()=>Be(xe),B=()=>Be(async()=>{let L=te().trim();if(i&&p!==null){await xe();return}if(L===""||l.length===0)return;if(l.length===1){t&&await o.setFlags(l[0],{sectionId:t}),await o.send(l[0],L),o.openSession(l[0]),J();return}let W=await o.createRoom(l,t?{sectionId:t}:{});await o.send(W.id,L),o.openSession(W.id),J()}),C=[];!i&&l.length===0&&e!=="search"&&ae===""&&(C.push({key:"new",icon:(0,se.createElement)(zt),label:w("Create new Bot"),run:Ze}),C.push({key:"group",icon:(0,se.createElement)(tn),label:w("Create group chat"),run:()=>{u(!0),P(0),U.current?.focus()}}),(a.agents??[]).length===0&&o.addAgent&&C.push({key:"agent",icon:(0,se.createElement)(Ur,{size:16}),label:w("Add DSH Agent"),run:()=>Be(async()=>{await o.addAgent(),J()})}));for(let L of le)C.push({key:L.id,bot:L,label:L.name,hint:Ee?w("Make admin"):i||l.length>0?w("Add to group chat"):void 0,run:()=>Me(L)});ae!==""&&!ne&&e!=="search"&&C.push({key:"create",icon:(0,se.createElement)(zt),label:w("Create new Bot \u201C{name}\u201D",{name:r.trim()}),run:Ze});let S=Math.min(T,Math.max(C.length-1,0)),N=C.map(L=>L.key).join(`
`),D=Lr(`${S}
${N}`,{axis:"y",...Rr});Or(D.box,N,"[data-flip]");let z=(0,se.useRef)(null);if(Pr(z,N),A)return(0,se.createElement)("div",{className:"bt-pane",style:{left:n}},(0,se.createElement)(oi,{roster:a,actions:o,start:A,brief:te().trim(),canGoBack:A.fromList,onBack:A.fromList?()=>{j(null),setTimeout(()=>U.current?.focus())}:J,onCreated:me}));let Z=p===null?void 0:a.byId[p],re=Z?[Z,...ue]:ue,ve=re.length>0?w("Message {name}",{name:re.map(L=>L.name).join(w(" and "))}):w("Message Bot"),H=()=>{l.length>0?c(L=>L.slice(0,-1)):p!==null&&m(null)};return(0,se.createElement)("div",{className:"bt-pane",style:{left:n}},(0,se.createElement)("div",{className:"bt-newchat",role:"dialog","aria-label":e==="search"?w("Search"):w("New chat")},(0,se.createElement)("div",{className:"bt-to"},(0,se.createElement)("span",{className:"bt-to-label"},w("To:")),Z?(0,se.createElement)("span",{key:Z.id,className:"bt-token bt-token-admin",title:w("Admin")},(0,se.createElement)(Rt,{bot:Z,size:16}),Z.name,(0,se.createElement)(Oo),(0,se.createElement)("button",{type:"button","aria-label":w("Remove {name}",{name:Z.name}),onClick:()=>m(null)},"\xD7")):null,Ee?(0,se.createElement)("span",{className:"bt-to-star","aria-hidden":!0},(0,se.createElement)(Oo)):null,ue.map(L=>(0,se.createElement)("span",{key:L.id,className:"bt-token"},(0,se.createElement)(Rt,{bot:L,size:16}),L.name,(0,se.createElement)("button",{type:"button","aria-label":w("Remove {name}",{name:L.name}),onClick:()=>c(W=>W.filter(ze=>ze!==L.id))},"\xD7"))),(0,se.createElement)("input",{ref:U,autoFocus:!0,value:r,"aria-label":w("Recipient"),placeholder:e==="search"?w("Search Bots\u2026"):Ee?w("Choose the group admin"):i?w("Who to chat with\u2026"):w("Start a chat with\u2026"),onChange:L=>{s(L.target.value),P(0)},onKeyDown:L=>{L.nativeEvent.isComposing||(L.key==="ArrowDown"?(L.preventDefault(),P(Math.min(S+1,C.length-1))):L.key==="ArrowUp"?(L.preventDefault(),P(Math.max(S-1,0))):L.key==="Enter"&&C[S]?(L.preventDefault(),C[S].run()):L.key==="Backspace"&&r===""&&H())}}),i&&p!==null?(0,se.createElement)("button",{type:"button",className:"bt-send bt-to-create",disabled:h||l.length===0,title:l.length===0?w("Add at least one more Bot"):void 0,onClick:je},w("Create group chat")):null,(0,se.createElement)("button",{type:"button",className:"bt-x","aria-label":w("Close new chat"),onClick:J},"\xD7")),(0,se.createElement)("div",{ref:z,className:"bt-drop"},(0,se.createElement)("div",{ref:D.box,role:"listbox","aria-label":w("Recipients"),className:"bt-drop-list"},(0,se.createElement)("span",{ref:D.thumb,className:"bt-thumb","aria-hidden":!0}),C.length===0?(0,se.createElement)("div",{className:"bt-hint"},e==="search"?w("No Bots match"):w("Type a name to create a Bot")):C.map((L,W)=>(0,se.createElement)("button",{key:L.key,type:"button",role:"option",className:"bt-option","aria-selected":W===S,"data-flip":L.key,onMouseEnter:()=>P(W),onClick:L.run},L.bot?(0,se.createElement)(Rt,{bot:L.bot,size:22}):(0,se.createElement)("span",{className:"bt-option-icon"},L.icon),(0,se.createElement)("span",{className:"bt-option-label"},L.label),L.hint&&W===S?(0,se.createElement)("span",{className:"bt-option-hint"},L.hint):null)))),(0,se.createElement)("div",{className:"bt-nc-spacer"}),k?(0,se.createElement)("div",{className:"bt-error"},k):null,(0,se.createElement)("div",{className:"bt-nc-compose"},x===null?null:(0,se.createElement)("div",{className:"bt-paste-dock"},(0,se.createElement)(oa,{text:x.text,onPutBack:()=>{b(L=>`${L}${x.text}`),f(null),q.current?.focus()},onRemove:()=>f(null)})),(0,se.createElement)("div",{className:"bt-nc-card"},(0,se.createElement)("span",{className:"bt-nc-plus","aria-hidden":!0},(0,se.createElement)(zt)),(0,se.createElement)("textarea",{ref:q,rows:1,value:g,placeholder:ve,"aria-label":ve,onChange:L=>b(L.target.value),onPaste:L=>{if((L.clipboardData?.files?.length??0)>0)return;let W=na(L.clipboardData?.getData("text/plain")??"");W!==null&&(L.preventDefault(),f({text:W}))},onKeyDown:L=>{L.key==="Enter"&&Hr(a.prefs)&&!L.shiftKey&&!L.nativeEvent.isComposing&&(L.preventDefault(),B())}}),(0,se.createElement)("button",{type:"button",className:"bt-nc-send","aria-label":w("Send message"),disabled:h||te().trim()===""||l.length===0,onClick:B},(0,se.createElement)(Fa))))))}var be=Ae(Le(),1);var pp=e=>Ar(e).replace(/```[\s\S]*?```/g," ").replace(/\[([^\]]*)\]\([^)]*\)/g,"$1").replace(/[*_`#>|~-]+/g," ").replace(/\s+/g," ").trim(),nc={listening:"Listening",thinking:"Thinking",speaking:"Speaking",paused:"Paused",setup:"Voice input needs its speech model",preparing:"Preparing voice input\u2026",unsupported:"Voice chat is not available in this browser"},oc={blocked:"Microphone access is blocked",unavailable:"Voice chat is not available in this browser","too-long":"That was too long to recognize"};function bp(e,t,n){let a=()=>{},o=!1,r=()=>{if(o)return;let s=e();s!==void 0&&(o=!0,a(),n(s))};return a=t(r),r(),()=>{o=!0,a()}}function gp(e){let[t,n]=(0,be.useState)(0);return(0,be.useEffect)(()=>{if(!e||!navigator.mediaDevices?.getUserMedia)return;let a=null,o=null,r=0,s=!1;return navigator.mediaDevices.getUserMedia({audio:!0}).then(l=>{if(s){l.getTracks().forEach(m=>m.stop());return}a=l,o=new AudioContext;let c=o.createAnalyser();c.fftSize=256,o.createMediaStreamSource(l).connect(c);let i=new Uint8Array(c.frequencyBinCount),u=0,p=()=>{c.getByteTimeDomainData(i);let m=0;for(let g of i)m+=((g-128)/128)**2;u=u*.8+Math.min(1,Math.sqrt(m/i.length)*4)*.2,n(Math.round(u*100)/100),r=requestAnimationFrame(p)};p()}).catch(()=>{}),()=>{s=!0,cancelAnimationFrame(r),a?.getTracks().forEach(l=>l.stop()),o?.close().catch(()=>{}),n(0)}},[e]),t}function ac({sessionId:e,paneLeft:t,roster:n,actions:a,useSessions:o,useSessionStatus:r}){let s=n.byId[e],l=n.roomsById[e],c=s?.name??l?.name??w("Bot"),i=r(S=>S.get(e)?.running===!0),u=o(S=>{let N=S.projectionsBySession?.[e]?.values?.turnOutline??S.byId[e]?.projectionValues?.turnOutline,D=Array.isArray(N)?N[N.length-1]:void 0;return D?`${N.length}|${D.turn}`:"0|"}),[p]=(0,be.useState)(()=>a.speech()),[m,g]=(0,be.useState)(p?"starting":hi()?"listening":"unsupported"),[b,x]=(0,be.useState)(null),[f,h]=(0,be.useState)(""),[y,k]=(0,be.useState)(""),[I,T]=(0,be.useState)(""),[P,A]=(0,be.useState)(0),[j,U]=(0,be.useState)(0),q=(0,be.useRef)(null),te=(0,be.useRef)(u);te.current=u;let J=(0,be.useRef)(0),ae=(0,be.useRef)(null),le=(0,be.useCallback)(()=>{J.current+=1,ae.current?.abort(),ae.current=null,window.speechSynthesis?.cancel()},[]);(0,be.useLayoutEffect)(()=>le,[e,le]);let Ee=()=>{le(),a.closeVoice()};an(Ee);let ne=S=>{let N=J.current;h(S),g("thinking"),q.current=te.current.split("|")[0],a.send(e,S.trim()).catch(()=>{J.current===N&&g("listening")})},ue=vi((S,N)=>{h(S),N&&(ue.stop(),ne(S))});(0,be.useEffect)(()=>{if(!I)return;let S=setTimeout(()=>T(""),2600);return()=>clearTimeout(S)},[I]),(0,be.useEffect)(()=>{if(!p)return;let S=!0;return ta(p).then(({catalog:N,usable:D})=>{S&&(x(N),g(D?"listening":"setup"))},()=>{S&&g("setup")}),()=>{S=!1}},[p]);let Be=m==="listening";(0,be.useEffect)(()=>{if(p||!Be||ue.listening)return;let S=setTimeout(()=>ue.start({continuous:!1,onEnd:()=>{}}),250);return()=>clearTimeout(S)},[Be,ue.listening]),(0,be.useEffect)(()=>{m!=="listening"&&ue.stop()},[m]),(0,be.useEffect)(()=>{if(!p||!b||!Be)return;let S=J.current,N=null,D=0,z=!1,Z=0,re=Gl(),ve=Math.max(1,b.maxDurationSeconds-1)*1e3,H=async L=>{if(J.current!==S){L.cancel();return}let W=new AbortController;ae.current=W;let{signal:ze}=W;ze.addEventListener("abort",L.cancel,{once:!0}),g("transcribing");try{let De=await L.finish(b.maxDurationSeconds);if(ze.aborted)return;let $e=De?await ql(p,b,De,ze):"";if(ze.aborted)return;$e?ne($e):g("listening")}catch(De){if(ze.aborted)return;T(w(oc[De?.kind]??"Couldn't hear that")),g("listening")}finally{ze.removeEventListener("abort",L.cancel),ae.current===W&&(ae.current=null)}};return Ul().then(L=>{if(z||J.current!==S){L.cancel();return}N=L;let W=performance.now(),ze=()=>{let De=performance.now(),$e=N.level();Z=Z*.8+$e*.2,A(Math.round(Z*100)/100);let ge=re($e,De);if(ge==="done"||ge==="speech"&&De-W>=ve){let Re=N;N=null,A(0),H(Re);return}if(ge==="waiting"&&De-W>=ve){U(Re=>Re+1);return}D=requestAnimationFrame(ze)};ze()},L=>{z||J.current!==S||(T(w(oc[L?.kind]??"Couldn't hear that")),g("paused"))}),()=>{z=!0,cancelAnimationFrame(D),N?.cancel(),A(0)}},[p,b,Be,j,e]),(0,be.useEffect)(()=>{if(m!=="thinking"||i||q.current===null)return;let S=u.slice(0,u.indexOf("|")),N=Number(u.slice(u.indexOf("|")+1));if(S===q.current)return;let D=z=>{q.current=null;let Z=pp(z);if(k(Z),h(""),!window.speechSynthesis||!Z){g("listening");return}let re=new SpeechSynthesisUtterance(Z);re.lang=/[\u3400-\u9fff]/.test(Z)?"zh-CN":"en-US";let ve=N.current;re.onend=()=>{N.current===ve&&g(H=>H==="speaking"?"listening":H)},re.onerror=re.onend,g("speaking"),window.speechSynthesis.cancel(),window.speechSynthesis.speak(re)};return bp(()=>a.closingReply(e,N),z=>a.watchTurns(e,z),z=>{if(z===null){q.current=null,g("listening");return}D(z)})},[m,i,u]);let Ie=gp(!p&&m==="listening"&&ue.listening),Xe=p?P:Ie,Me=m==="thinking"||m==="transcribing"?"thinking":m==="speaking"?"sending":"idle",Ze=m==="unsupported"||m==="setup"||m==="starting"||m==="preparing",me=()=>{if(m==="paused"){g("listening");return}le(),g("paused")};(0,be.useEffect)(()=>{if(m!=="preparing"||!p)return;let S=!1,N,D=async()=>{try{let{catalog:z}=await ta(p);if(S)return;x(z);let Z=Fl(z);if(Z.state==="usable"){g("listening");return}if(Z.state==="done"){g("setup"),Z.failed&&T(w("Couldn't prepare voice input"));return}T(Z.pct===void 0?"":w("Downloading the speech model\u2026 {pct}%",{pct:Z.pct}))}catch{if(!S){g("setup");return}}N=setTimeout(D,1500)};return N=setTimeout(D,800),()=>{S=!0,clearTimeout(N)}},[m,p]);let xe=m==="setup"?a.voiceSetup(b?.selection?.providerId):null,je=()=>{if(xe?.navigate){Ee(),xe.navigate();return}let S=++J.current;g("preparing"),Promise.resolve(xe.prepare()).then(N=>{J.current===S&&N===!1&&(g("setup"),T(w("Couldn't prepare voice input")))})},B=m==="speaking"?y:f,C=I||ue.note;return(0,be.createElement)("div",{className:"bt-pane bt-voice-pane",style:{left:t}},(0,be.createElement)("div",{className:"bt-voice-stage",role:"dialog","aria-label":w("Voice chat with {name}",{name:c}),"data-phase":m==="transcribing"?"thinking":m},(0,be.createElement)("div",{className:"bt-voice-orb",style:{"--bt-level":Xe}},(0,be.createElement)("span",{className:"bt-voice-ring","aria-hidden":!0}),(0,be.createElement)("span",{className:"bt-voice-ring bt-voice-ring-2","aria-hidden":!0}),s?(0,be.createElement)(Rt,{bot:s,size:112,state:Me,live:!0,gaze:m==="listening"}):l?(0,be.createElement)(Gn,{room:l,roster:n,size:112}):null),(0,be.createElement)("div",{className:"bt-voice-name"},c),(0,be.createElement)("div",{className:"bt-voice-status",role:"status"},m==="thinking"?(0,be.createElement)(Bo,null,w("Thinking\u2026")):m==="transcribing"?(0,be.createElement)(Bo,null,w("Recognizing\u2026")):nc[m]?w(nc[m]):""),(0,be.createElement)("div",{className:"bt-voice-caption",key:`${m}:${B.slice(0,12)}`},B),xe?(0,be.createElement)("button",{type:"button",className:"bt-voice-setup",onClick:je},w("Set up voice input")):null,C?(0,be.createElement)("div",{className:"bt-voice-note"},C):null),(0,be.createElement)("div",{className:"bt-voice-bar"},(0,be.createElement)("button",{type:"button",className:"bt-voice-btn","aria-pressed":m==="paused",disabled:Ze,"aria-label":m==="paused"?w("Resume listening"):w("Pause"),onClick:me},(0,be.createElement)(Ua,{size:20}),m==="paused"?(0,be.createElement)("span",{className:"bt-voice-slash","aria-hidden":!0}):null),(0,be.createElement)("button",{type:"button",className:"bt-voice-btn bt-voice-end","aria-label":w("End voice chat"),onClick:Ee},(0,be.createElement)(qa))))}var X=Ae(Le(),1);var mp=["blue","orange","green","violet","rose"];function rc(e,t,n){return[...(t.sections??[]).map(o=>[o.name,nn,()=>n.setFlags(e.id,{sectionId:e.sectionId===o.id?null:o.id}),!1,e.sectionId===o.id]),e.sectionId?[w("Remove from section"),nn,()=>n.setFlags(e.id,{sectionId:null})]:null,[w("Move to new section\u2026"),zt,async()=>{let o=await n.saveSection({items:[e.id]});o?.id&&n.beginSectionRename(o.id)}]].filter(Boolean)}function sc({menu:e,roster:t,actions:n,useWork:a,leaving:o=!1}){an(()=>n.closeMenu());let r=(0,X.useRef)(null),s=(0,X.useRef)(typeof document>"u"?null:document.activeElement);(0,X.useEffect)(()=>{let k=T=>{(!(T.target instanceof Element)||!T.target.closest(".bt-menu"))&&n.closeMenu()},I=T=>{Wn(r.current,T,s.current)};return window.addEventListener("mousedown",k),window.addEventListener("keydown",I,!0),()=>{window.removeEventListener("mousedown",k),window.removeEventListener("keydown",I,!0)}},[]);let[l,c]=(0,X.useState)({left:e.x,top:e.y}),i=qn();(0,X.useLayoutEffect)(()=>{let k=r.current?.getBoundingClientRect();k&&c({left:Math.max(8,Math.min(e.x,window.innerWidth-k.width-8)),top:Math.max(8,Math.min(e.y,Un()-k.height-8))})},[e.x,e.y,i]);let u=t.byId[e.id],p=a(k=>JSON.stringify(u?k.waiting?.[u.id]??null:null)),m=(0,X.useMemo)(()=>JSON.parse(p),[p]);if(e.kind==="agent"||e.kind==="agent-session")return(0,X.createElement)(hp,{menu:e,roster:t,actions:n,leaving:o});if(e.kind==="section"||e.kind==="section-add")return(0,X.createElement)(fp,{menu:e,roster:t,actions:n,leaving:o});let g=t.roomsById[e.id],b=u??g;if(b===void 0)return null;let x=ur(t,e.id),f=t.mainBotId===e.id,h=(t.mainBotIds??[]).length,y=[[u&&li(t,u)==="ready"?[w("New session"),Qa,()=>(n.openSession(u.id),n.newPart(u.id))]:null],[f?null:[b.pinned?w("Unpin"):w("Pin"),yo,()=>n.setFlags(e.id,{pinned:!b.pinned})],[w("Mark as Unread"),xo,()=>n.markUnread(e.id)],[Yo(b.id)?w("Unmute notifications"):w("Mute notifications"),xo,()=>Nl(b.id)]],f?[]:rc(b,t,n),[u?[w("Rename Bot"),hn,()=>n.renameBot(u.id)]:null,u?[w("Details"),fn,()=>n.openBotDetails(u.id)]:null,g?[w("Group settings"),fn,()=>n.openSettings("groups",g.id)]:null,g?[w("Rename group"),hn,()=>n.renameBot(g.id)]:null,u?[w("Duplicate"),Ja,async()=>{let k=await n.duplicateBot(u.id);n.openSession(k.id)}]:null,u&&!x?[w("Make Main Bot"),ko,()=>n.setMain(u.id,!0)]:null,u&&x&&h>1?[w("Remove Main Bot role"),ko,()=>n.setMain(u.id,!1)]:null],[[w("Copy conversation ID"),Ha,()=>navigator.clipboard?.writeText(u?Bt(u):e.id)]],u?(m?.waits??[]).map(k=>[w("Give up waiting for {name}",{name:k.name??w("a Bot")}),Ga,()=>n.abandonWork(k.id)]):[],[x?null:[w("Hide from sidebar"),Ka,()=>n.setFlags(e.id,{hidden:!0})],x?null:[g?w("Delete group"):w("Delete"),vn,()=>u?n.deleteBot(u.id):n.deleteRoom(e.id),!0]]].map(k=>k.filter(Boolean)).filter(k=>k.length>0);return(0,X.createElement)("div",{ref:r,className:"bt-menu",role:"menu","aria-label":w("{name} actions",{name:u?.name??g.name}),style:l,"data-leaving":o||void 0},y.map((k,I)=>(0,X.createElement)(X.Fragment,{key:I},I>0?(0,X.createElement)("div",{className:"bt-menu-sep",role:"separator"}):null,k.map(([T,P,A,j,U])=>(0,X.createElement)("button",{key:T,type:"button",role:"menuitem",className:j?"bt-danger":void 0,onClick:()=>{n.closeMenu(),Promise.resolve(A()).catch(q=>n.reportError(q,"menu"))}},(0,X.createElement)(P),(0,X.createElement)("span",{className:"bt-menu-label"},T),U?(0,X.createElement)("span",{className:"bt-menu-check"},(0,X.createElement)(Dn)):null)))))}function fp({menu:e,roster:t,actions:n,leaving:a}){let o=(0,X.useRef)(null),r=(0,X.useRef)(typeof document>"u"?null:document.activeElement);(0,X.useEffect)(()=>{let g=b=>{Wn(o.current,b,r.current)};return window.addEventListener("keydown",g,!0),()=>window.removeEventListener("keydown",g,!0)},[]);let[s,l]=(0,X.useState)({left:e.x,top:e.y}),c=qn();(0,X.useLayoutEffect)(()=>{let g=o.current?.getBoundingClientRect();g&&l({left:Math.max(8,Math.min(e.x,window.innerWidth-g.width-8)),top:Math.max(8,Math.min(e.y,Un()-g.height-8))})},[e.x,e.y,c]);let i=t.sections??[],u=i.findIndex(g=>g.id===e.id),p=i[u];if(p===void 0)return null;if(e.kind==="section-add"){let g=[...t.bots.filter(b=>b.id!==t.mainBotId&&!b.hidden).map(b=>({kind:"bot",item:b})),...t.rooms.filter(b=>!b.hidden).map(b=>({kind:"room",item:b}))];return(0,X.createElement)("div",{ref:o,className:"bt-menu bt-sec-add-menu",role:"menu","aria-label":w("Add to {name}",{name:p.name}),style:s,"data-leaving":a||void 0},(0,X.createElement)("button",{type:"button",role:"menuitem",onClick:()=>{n.closeMenu(),n.openNewChat("create",p.id)}},(0,X.createElement)(zt),(0,X.createElement)("span",{className:"bt-menu-label"},w("Create new Bot"))),(0,X.createElement)("button",{type:"button",role:"menuitem",onClick:()=>{n.closeMenu(),n.openNewChat("group",p.id)}},(0,X.createElement)(tn),(0,X.createElement)("span",{className:"bt-menu-label"},w("Create group chat"))),g.length>0?(0,X.createElement)(X.Fragment,null,(0,X.createElement)("div",{className:"bt-menu-sep",role:"separator"}),(0,X.createElement)("div",{className:"bt-menu-sub-head"},w("Add existing")),(0,X.createElement)("div",{className:"bt-sec-add-list"},g.map(({kind:b,item:x})=>{let f=x.sectionId===p.id,h=x.sectionId&&!f?i.find(y=>y.id===x.sectionId)?.name:void 0;return(0,X.createElement)("button",{key:x.id,type:"button",role:"menuitem",onClick:()=>{n.closeMenu(),Promise.resolve(n.setFlags(x.id,{sectionId:f?null:p.id})).catch(y=>n.reportError(y,"menu"))}},b==="room"?(0,X.createElement)(Gn,{room:x,roster:t,size:18}):(0,X.createElement)(Rt,{bot:x,size:18}),(0,X.createElement)("span",{className:"bt-menu-label"},x.name),f?(0,X.createElement)("span",{className:"bt-menu-check"},(0,X.createElement)(Dn)):h?(0,X.createElement)("span",{className:"bt-menu-hint"},h):null)}))):null)}let m=g=>{let b=i.map(h=>h.id),x=u+g;if(x<0||x>=b.length)return;let[f]=b.splice(u,1);b.splice(x,0,f),Promise.resolve(n.reorderSections(b)).catch(h=>n.reportError(h,"menu"))};return(0,X.createElement)("div",{ref:o,className:"bt-menu",role:"menu","aria-label":w("{name} actions",{name:p.name}),style:s,"data-leaving":a||void 0},(0,X.createElement)("button",{type:"button",role:"menuitem",onClick:()=>{n.closeMenu(),n.beginSectionRename(p.id)}},(0,X.createElement)(hn),(0,X.createElement)("span",{className:"bt-menu-label"},w("Rename section"))),(0,X.createElement)("button",{type:"button",role:"menuitem",onClick:()=>n.openSectionContext(p.id)},(0,X.createElement)(nn),(0,X.createElement)("span",{className:"bt-menu-label"},w("Section description and memory"))),(0,X.createElement)("button",{type:"button",role:"menuitem",onClick:()=>{n.closeMenu(),n.openNewChat("create",p.id)}},(0,X.createElement)(zt),(0,X.createElement)("span",{className:"bt-menu-label"},w("Create new Bot"))),(0,X.createElement)("div",{className:"bt-menu-sep",role:"separator"}),(0,X.createElement)("div",{className:"bt-menu-sub-head"},w("Section color")),(0,X.createElement)("div",{className:"bt-menu-colors"},(0,X.createElement)("button",{type:"button",className:"bt-menu-color-dot","aria-label":w("None"),title:w("None"),"aria-pressed":!p.color,style:{background:"var(--bt-hover)"},onClick:()=>{n.closeMenu(),Promise.resolve(n.saveSection({id:p.id,color:null})).catch(g=>n.reportError(g,"menu"))}}),mp.map(g=>(0,X.createElement)("button",{key:g,type:"button",className:"bt-menu-color-dot","aria-label":w(g[0].toUpperCase()+g.slice(1)),title:w(g[0].toUpperCase()+g.slice(1)),"aria-pressed":p.color===g,style:{background:sr(g)},onClick:()=>{n.closeMenu(),Promise.resolve(n.saveSection({id:p.id,color:g})).catch(b=>n.reportError(b,"menu"))}}))),u>0?(0,X.createElement)("button",{type:"button",role:"menuitem",onClick:()=>{n.closeMenu(),m(-1)}},(0,X.createElement)(nn),(0,X.createElement)("span",{className:"bt-menu-label"},w("Move section up"))):null,u<i.length-1?(0,X.createElement)("button",{type:"button",role:"menuitem",onClick:()=>{n.closeMenu(),m(1)}},(0,X.createElement)(nn),(0,X.createElement)("span",{className:"bt-menu-label"},w("Move section down"))):null,(0,X.createElement)("div",{className:"bt-menu-sep",role:"separator"}),(0,X.createElement)("button",{type:"button",role:"menuitem",className:"bt-danger",onClick:()=>{n.closeMenu(),Promise.resolve(n.deleteSection(p.id)).catch(g=>n.reportError(g,"menu"))}},(0,X.createElement)(vn),(0,X.createElement)("span",{className:"bt-menu-label"},w("Ungroup section"))))}function hp({menu:e,roster:t,actions:n,leaving:a}){let o=(0,X.useRef)(null),r=(0,X.useRef)(typeof document>"u"?null:document.activeElement);(0,X.useEffect)(()=>{let p=m=>{Wn(o.current,m,r.current)};return window.addEventListener("keydown",p,!0),()=>window.removeEventListener("keydown",p,!0)},[]);let[s,l]=(0,X.useState)({left:e.x,top:e.y}),c=qn();(0,X.useLayoutEffect)(()=>{let p=o.current?.getBoundingClientRect();p&&l({left:Math.max(8,Math.min(e.x,window.innerWidth-p.width-8)),top:Math.max(8,Math.min(e.y,Un()-p.height-8))})},[e.x,e.y,c]);let i=t.agentsById[e.kind==="agent"?e.id:e.agentId];if(i===void 0)return null;let u=e.kind==="agent"?[[[i.pinned?w("Unpin"):w("Pin"),yo,()=>n.setFlags(i.id,{pinned:!i.pinned})]],rc(i,t,n),[[w("Remove DSH Agent"),vn,()=>n.removeAgent(i.id),!0]]].filter(p=>p.length>0):[[[w("Rename"),hn,()=>n.beginAgentRename(e.id)]],[[w("Archive"),vn,()=>n.archiveAgentSession(i.id,e.id),!0]]];return(0,X.createElement)("div",{ref:o,className:"bt-menu",role:"menu","aria-label":e.kind==="agent"?"DSH Agent":w("Session actions"),style:s,"data-leaving":a||void 0},u.map((p,m)=>(0,X.createElement)(X.Fragment,{key:m},m>0?(0,X.createElement)("div",{className:"bt-menu-sep",role:"separator"}):null,p.map(([g,b,x,f,h])=>(0,X.createElement)("button",{key:g,type:"button",role:"menuitem",className:f?"bt-danger":void 0,onClick:()=>{n.closeMenu(),Promise.resolve(x()).catch(y=>console.warn("[Godbot]",y))}},(0,X.createElement)(b),(0,X.createElement)("span",{className:"bt-menu-label"},g),h?(0,X.createElement)("span",{className:"bt-menu-check"},(0,X.createElement)(Dn)):null)))))}var ye=Ae(Le(),1);function ic({section:e,actions:t,readOnly:n,memoryEnabled:a}){let[o,r]=(0,ye.useState)(e.description??""),[s,l]=(0,ye.useState)(null),[c,i]=(0,ye.useState)(null),[u,p]=(0,ye.useState)(null),[m,g]=(0,ye.useState)(!1),[b,x]=(0,ye.useState)(""),f=()=>{m||t.closeSectionContext()};(0,ye.useEffect)(()=>{if(!a)return;let T=!0;return t.sectionMemory("memory-view",e.id).then(P=>{T&&l(P)},P=>{T&&x(P?.message??String(P))}),()=>{T=!1}},[t,e.id,a]);let h=async(T,P)=>{g(!0),x("");try{P(await T())}catch(A){x(A?.message??String(A))}finally{g(!1)}},y=(T,P)=>h(()=>t.sectionMemory(T,e.id,P),A=>{l(A),i(null),p(null)}),k=()=>i({text:"",topic:""}),I=T=>{if(T.preventDefault(),m||!c?.text.trim())return;let P=c.text.trim();return c.entry?y("memory-edit",{text:c.entry.text,topic:c.entry.topic,next:P}):y("memory-add",{text:P,topic:c.topic.trim()||null})};return(0,ye.createElement)(jt,{title:w("Section context for {name}",{name:e.name}),close:f,closeLabel:w("Close")},(0,ye.createElement)("div",{className:"gb-section-context","data-godbot-section-context":e.id},(0,ye.createElement)("button",{type:"button",className:"bt-soft",onClick:()=>t.openWorkBoard({filters:{section:e.id}})},w("Show section board")),(0,ye.createElement)("label",{className:"gb-section-field"},w("Section description"),(0,ye.createElement)("textarea",{className:"bt-input bt-input-area",rows:4,maxLength:4e3,value:o,readOnly:n||m,onChange:T=>r(T.target.value)})),(0,ye.createElement)("p",{className:"bt-set-hint"},w("The section description and memory are available to every Bot in this section.")),n?null:(0,ye.createElement)("button",{type:"button",className:"bt-soft bt-soft-sm",disabled:m||o.trim()===(e.description??""),onClick:()=>{h(()=>t.saveSection({id:e.id,description:o}),T=>r(T.description??""))}},w("Save description")),(0,ye.createElement)("h3",null,w("Shared section memory")),a?null:(0,ye.createElement)("p",null,w("Memory is turned off on this host")),a&&s===null&&!b?(0,ye.createElement)("p",{role:"status"},w("Loading\u2026")):null,s?.entries.length===0?(0,ye.createElement)("p",null,w("Nothing saved yet")):null,s?.entries.length?(0,ye.createElement)("ul",{className:"gb-section-entries"},s.entries.map((T,P)=>(0,ye.createElement)("li",{key:T.id||P},(0,ye.createElement)("div",null,T.topic?(0,ye.createElement)("small",null,T.topic):null,(0,ye.createElement)("div",null,T.text)),!n&&(0,ye.createElement)("div",{className:"gb-section-actions"},(0,ye.createElement)("button",{type:"button",className:"bt-soft bt-soft-sm",disabled:m,onClick:()=>{p(null),i({entry:T,text:T.text,topic:T.topic??""})}},w("Edit")),(0,ye.createElement)("button",{type:"button",className:"bt-soft bt-soft-sm",disabled:m,onClick:()=>u===P?void y("memory-forget",{text:T.text,topic:T.topic}):p(P)},w(u===P?"Confirm removal":"Remove")))))):null,s&&!n&&!c?(0,ye.createElement)("button",{type:"button",className:"bt-soft bt-soft-sm",disabled:m,onClick:k},w("Add")):null,c?(0,ye.createElement)("form",{className:"gb-section-editor",onSubmit:I},!c.entry&&(0,ye.createElement)("label",{className:"gb-section-field"},w("Memory topic"),(0,ye.createElement)("input",{className:"bt-input",value:c.topic,disabled:m,onChange:T=>i({...c,topic:T.target.value})})),(0,ye.createElement)("label",{className:"gb-section-field"},w("Memory entry"),(0,ye.createElement)("textarea",{className:"bt-input bt-input-area",rows:3,autoFocus:!0,maxLength:s?.limits?.entry,disabled:m,value:c.text,onChange:T=>i({...c,text:T.target.value})})),(0,ye.createElement)("div",{className:"gb-section-actions"},(0,ye.createElement)("button",{type:"button",className:"bt-soft bt-soft-sm",disabled:m,onClick:()=>i(null)},w("Cancel")),(0,ye.createElement)("button",{type:"submit",className:"bt-soft bt-soft-sm",disabled:m||!c.text.trim()},w("Save")))):null,b?(0,ye.createElement)("p",{className:"gb-failover-error",role:"alert"},b):null))}var lc=`
.gb-section-context{display:grid;gap:10px;color:var(--bt-ink)}
.gb-section-context h3,.gb-section-context p{margin:0}
.gb-section-context button{justify-self:start}
.gb-section-field,.gb-section-editor{display:grid;gap:6px;min-width:0}
.gb-section-field textarea{width:100%;box-sizing:border-box;resize:vertical}
.gb-section-entries{padding:0;margin:0;list-style:none}
.gb-section-entries li{display:grid;gap:6px;border-bottom:1px solid var(--bt-line-2);padding:8px 0;overflow-wrap:anywhere}
.gb-section-entries small{color:var(--bt-ink-3)}
.gb-section-actions{display:flex;flex-wrap:wrap;justify-content:flex-end;gap:6px}
`;var Wt=Ae(Le(),1);var aa=5e3;function vp(e,t){return!e||e.target!==t||e.slow===!0?e??null:{...e,slow:!0}}function cc(e,{waitMs:t=aa,schedule:n=setTimeout,clear:a=clearTimeout,onSlow:o}={}){let r=null,s=()=>{r!==null&&(a(r),r=null)};return{begin(l){e.set(i=>({...i,pendingOpen:l})),s();let c=l?.target;r=n(()=>{r=null;let i=!1;e.set(u=>{let p=vp(u.pendingOpen,c);return i=p!==u.pendingOpen,i?{...u,pendingOpen:p}:u}),i&&o?.()},t)},end(){s(),e.set(l=>l.pendingOpen===null?l:{...l,pendingOpen:null})}}}function dc({pending:e,current:t,roster:n}){if(!e||e.target===void 0||t===e.target)return null;let a=n?.byId?.[e.id],o=n?.roomsById?.[e.id];return{id:e.id,name:a?.name??o?.name??e.name??"",bot:a,group:o!==void 0,slow:e.slow===!0,note:e.note}}function uc({model:e,column:t}){return e===null?null:(0,Wt.createElement)("div",{className:"bt-opening",style:{left:`${t}px`},role:"status","aria-live":"polite"},(0,Wt.createElement)("div",{className:"bt-opening-card"},(0,Wt.createElement)("span",{className:"bt-opening-mark"},e.bot?(0,Wt.createElement)(Rt,{bot:e.bot,size:44}):(0,Wt.createElement)(tn)),e.name?(0,Wt.createElement)("span",{className:"bt-opening-name"},e.name):null,(0,Wt.createElement)("span",{className:"bt-opening-note"},w(e.note==="new-session"?"Starting a new session\u2026":e.slow?"Still opening\u2026":"Opening\u2026"))))}var pc=`
.bt-opening{position:fixed;top:var(--dsh-frame-chrome-top,0px);right:0;bottom:0;z-index:30;display:grid;place-items:center;background:var(--bt-main);color:var(--bt-ink);font-family:var(--bt-font);animation:bt-opening-in .12s ease-out}
.bt-opening-card{display:flex;flex-direction:column;align-items:center;gap:10px;max-width:60vw;min-width:0}
.bt-opening-mark{display:inline-flex;align-items:center;justify-content:center;width:44px;height:44px;color:var(--bt-ink-3)}
.bt-opening-name{font-size:15px;font-weight:600;line-height:20px;max-width:100%;overflow:hidden;text-overflow:ellipsis;white-space:nowrap}
.bt-opening-note{font-size:13px;line-height:18px;color:var(--bt-ink-3)}
@keyframes bt-opening-in{from{opacity:0}to{opacity:1}}
`;var wp=Gt(()=>import("./work-board-BADCOWNO.js").then(e=>({default:e.WorkBoard}))),yp=Gt(()=>import("./settings-IUD247HB.js").then(e=>({default:e.SettingsDialog}))),bc=160,xp=120;function gc({useRoster:e,useUi:t,useSessions:n,useSessionStatus:a,useActivity:o,useWork:r,useRegistry:s,useBrowserPages:l,useBrowserTabs:c,useBrowserHolds:i,useUpdate:u,useFrame:p,useSidebarPref:m,useSettingsShellHeld:g,actions:b}){let x=e(me=>me),f=t(me=>me);s(me=>me);let h=p?p(me=>me):{viewport:window.innerWidth,sidebarWidth:Dr,collapsedWidth:0},y=m?m(me=>me):"open",k=n(me=>Object.values(me.byId).find(xe=>(xe?.retainedBy?.mainView??0)>0)?.id??null),I=(0,He.useRef)(k);(0,He.useEffect)(()=>{I.current!==k&&(I.current=k,k&&b.followPanel?.(k),f.delegatedTools&&b.closeDelegatedTools(),f.backgroundTasks&&b.closeBackgroundTasks())},[k]);let T=f.details?{id:f.details,view:f.view??"details",renaming:f.renaming,tab:f.tab,side:f.side,work:f.work,terminalWorkItem:f.terminalWorkItem}:null,P=Nn({viewport:h.viewport,sidebarWidth:h.sidebarWidth,pref:y,drawer:f.leftDrawer===!0,panel:T?{view:T.view,yielded:f.panelYield===!0}:null}),A=T!==null&&P.panel!=="folded"?T:null,[j,U]=(0,He.useState)(A);(0,He.useEffect)(()=>{if(A){U(A);return}let me=setTimeout(()=>U(null),Fn()?0:Di);return()=>clearTimeout(me)},[f.details,f.view,f.renaming,f.tab,f.work,f.terminalWorkItem,A===null]);let q=A??j,te=g?g(me=>me):!1,[J,ae]=on(te?null:f.settings,bc),le=me=>{let xe=x.byId[me];if(xe)return{id:xe.id,name:xe.name};let je=x.roomsById[me];return je?{id:je.id,name:je.name,group:!0}:null},[Ee,ne]=on(f.memory&&le(f.memory)?f.memory:null,bc),ue=Ee?le(Ee):null,Be=(x.sections??[]).find(me=>me.id===f.sectionContext),[Ie,Xe]=on(f.menu,xp),Me=dc({pending:f.pendingOpen??null,current:k,roster:x}),Ze=(0,He.createElement)(kt,{variant:"panel",overlay:!0,label:w("Loading\u2026")});return(0,He.createElement)(He.Fragment,null,f.workBoard?(0,wt.createPortal)((0,He.createElement)(Vt,{fallback:Ze},(0,He.createElement)(wp,{key:f.workBoard.token,initial:f.workBoard,actions:b,roster:x,column:P.column})),document.body):null,(0,He.createElement)(kl,{key:"godbot:notifications",useSessions:n,useSessionStatus:a,useRoster:e,useWork:r,actions:b}),Me?(0,wt.createPortal)((0,He.createElement)(uc,{model:Me,column:P.column}),document.body):null,q?(0,wt.createPortal)((0,He.createElement)(_i,{pane:q,leaving:A===null,room:P.room,overlay:P.panel==="overlay",roster:x,actions:b,useSessions:n,useSessionStatus:a,useActivity:o,useWork:r,useBrowserTabs:c,useBrowserPages:l,useBrowserHolds:i}),document.body):null,f.newChat?(0,wt.createPortal)((0,He.createElement)(tc,{key:`${f.newChat}:${f.newChatSection??""}`,mode:f.newChat,sectionId:f.newChatSection??null,paneLeft:P.column,roster:x,actions:b}),document.body):null,f.palette?(0,wt.createPortal)((0,He.createElement)(Ei,{key:f.palette.token,start:f.palette.query,token:f.palette.token,roster:x,actions:b,useSessions:n}),document.body):null,f.groupSearch&&x.roomsById[f.groupSearch.roomId]?(0,wt.createPortal)((0,He.createElement)(Ii,{key:f.groupSearch.token,room:x.roomsById[f.groupSearch.roomId],roster:x,token:f.groupSearch.token,actions:b}),document.body):null,f.exchange?(0,wt.createPortal)((0,He.createElement)(Ai,{pair:f.exchange,paneLeft:P.column,roster:x,actions:b}),document.body):null,f.delegatedTools?(0,wt.createPortal)(b.godbot.delegatedTools?.(f.delegatedTools,r,b.closeDelegatedTools),document.body):null,f.backgroundTasks?(0,wt.createPortal)(b.godbot.backgroundTasks?.(f.backgroundTasks,r,b,!!x.readOnly),document.body):null,f.voice?(0,wt.createPortal)((0,He.createElement)(ac,{key:f.voice,sessionId:f.voice,paneLeft:P.column,roster:x,actions:b,useSessions:n,useSessionStatus:a}),document.body):null,Ie?(0,wt.createPortal)((0,He.createElement)(sc,{key:`${Ie.kind??""}:${Ie.id}:${Ie.x}:${Ie.y}`,menu:Ie,roster:x,actions:b,useWork:r,leaving:Xe}),document.body):null,J?(0,wt.createPortal)((0,He.createElement)(Vt,{fallback:Ze},(0,He.createElement)(yp,{page:J.page,id:J.id,roster:x,actions:b,useUpdate:u,leaving:ae})),document.body):null,Be?(0,wt.createPortal)((0,He.createElement)(ic,{key:Be.id,section:Be,actions:b,readOnly:!!x.readOnly,memoryEnabled:x.memory!==!1}),document.body):null,ue?(0,wt.createPortal)((0,He.createElement)(Ri,{key:ue.id,owner:ue,actions:b,leaving:ne}),document.body):null)}var kp={chars:4e5,nodes:15e4,depth:400,ms:1500,items:3e3,tableRows:5e3,tableCols:30,frameDepth:3};function Sp(e){let t=performance.now(),n=new Set(["script","style","noscript","template","head","title","meta","link","svg","object","embed","audio","video","source","track","map","datalist","option","optgroup"]),a='a[href], button, input:not([type=hidden]), textarea, select, summary, [role=button], [role=link], [role=tab], [role=menuitem], [role=checkbox], [role=switch], [role=radio], [contenteditable=""], [contenteditable=true]',o={a:"link",button:"button",select:"select",textarea:"textbox",summary:"button"},r={checkbox:"checkbox",radio:"radio",submit:"button",button:"button",reset:"button",image:"button",search:"searchbox",range:"slider",file:"button",color:"button"},s=new Set(["checkbox","radio","submit","button","reset","image","file","color"]),l=/(^|[-_\s])(cvv|cvc|csc|cc-?(num|number|csc|exp)|card-?(num|number)|otp|one-?time-?code|pin)([-_\s]|$)/i,c=/^(block|flex|grid|list-item|table|flow-root|table-caption|table-row-group|table-header-group|table-footer-group|table-row|-webkit-box)$/,i=/^(inline-block|inline-flex|inline-grid|inline-table|table-cell|-webkit-inline-box)$/,u=/^(ul|ol|table|pre|blockquote|h[1-6]|code|details)$/,p=[],m=[],g={nodes:0,frames:0},b=0,x="",f=B=>String(B||"").replace(/\s+/g," ").trim(),h=B=>{if(B.localName!=="input"&&B.localName!=="textarea")return!1;let C=String(B.getAttribute("autocomplete")||"").toLowerCase();return B.type==="password"||/(^|\s)(cc-|one-time-code)/.test(C)||l.test(`${B.getAttribute("name")||""} ${B.id||""}`)},y=(B,C="")=>B===""?"":(m.push(B),`

${m.length-1}${C}

`),k=B=>B.replace(/\u0001(\d+)[\u0002\u0003]/g,(C,S)=>k(m[Number(S)])),I=B=>B.split(`
`).map(C=>C.replace(/[ \t\f\v\u00a0\u2028\u2029]+/g," ").trim().replace(/^· /,"")).join(`
`).replace(/\n{3,}/g,`

`).replace(/\u0003\n\n(?=\u0001\d+\u0003)/g,`
`).trim(),T=B=>k(I(B)),P=B=>T(B).replace(/\s*\n+\s*/g," ").trim(),A=B=>(B.ownerDocument.defaultView||window).getComputedStyle(B),j=B=>{if(B.shadowRoot)return B.shadowRoot.childNodes;if(B.localName==="slot"&&typeof B.assignedNodes=="function"){let C=B.assignedNodes();if(C.length>0)return C}return B.childNodes},U=()=>x?!0:(b>e.chars?x=`the text passed ${e.chars} characters`:g.nodes>e.nodes?x=`the page has more than ${e.nodes} nodes`:g.nodes%512===0&&performance.now()-t>e.ms&&(x=`reading took longer than ${e.ms} ms`),x!==""),q=B=>B.getAttribute("role")||o[B.localName]||(B.localName==="input"?r[B.type]||"textbox":B.isContentEditable?"textbox":B.localName),te=B=>{let C=B.getBoundingClientRect();return C.width>0&&C.height>0},J=(B,C)=>{if(p.length>=e.items||C.visibility!=="visible"||!B.matches(a)||!te(B))return null;let S={role:q(B)},N=h(B);return B.href&&(S.href=String(B.href)),(B.localName==="input"||B.localName==="textarea")&&!N&&!s.has(B.type)&&B.value&&(S.value=String(B.value).slice(0,120)),B.localName==="select"&&B.selectedOptions?.length&&(S.value=f([...B.selectedOptions].map(D=>D.label||D.text).join(", ")).slice(0,120)),B.checked&&(S.checked=!0),B.disabled&&(S.disabled=!0),p.push(S),{item:S,number:p.length,secret:N}},ae=(B,C,S)=>f(B.getAttribute("aria-label")||C||(B.localName==="input"&&!S&&s.has(B.type)?B.value:"")||B.getAttribute("placeholder")||B.title||B.getAttribute("alt")||B.querySelector?.("img[alt]")?.alt||B.getAttribute("name")||"").slice(0,80),le=(B,C)=>{let S=Math.max(2,...(B.match(/`{3,}/g)||[]).map(D=>D.length)),N="`".repeat(S+1);return`${N}${C}
${B.replace(/\n+$/,"")}
${N}`},Ee=B=>{let C=`${B.className||""} ${B.querySelector?.("code")?.className||""}`;return/(?:^|\s)(?:lang|language)-([\w+#.-]+)/.exec(C)?.[1]||""},ne=(B,C)=>{let S=B.localName==="ol",N=S&&Number(B.getAttribute("start")||1)||1,D=[];for(let z of j(B)){if(U())break;if(z.nodeType!==1||z.localName!=="li"){let L=T(Ze(z,C));L&&D.push(L);continue}let Z=A(z);if(Z.display==="none")continue;let re=T(Me(z,{...C,depth:C.depth+1,shown:Z.visibility==="visible"}));re.includes("```")||(re=re.replace(/\n{2,}/g,`
`));let ve=S?`${N++}. `:"- ";if(re==="")continue;let H=" ".repeat(ve.length);D.push(re.split(`
`).map((L,W)=>(W===0?ve:L?H:"")+L).join(`
`))}return y(D.join(`
`))},ue=(B,C)=>T(Me(B,C)).replace(/\n+/g," <br> ").replace(/\|/g,"\\|"),Be=(B,C)=>{let S=B.getAttribute("role");return S==="presentation"||S==="none"||B.querySelector("table")?!0:!C.some(N=>N.cells.length>1)},Ie=(B,C)=>{let S=[...B.rows].filter(H=>A(H).display!=="none"),N=B.caption?P(Me(B.caption,C)):"";if(Be(B,S))return S.map(H=>[...H.cells].map(L=>`

${Me(L,C)}

`).join("")).join("");let D=[],z=[],Z=0;for(let H of S.slice(0,e.tableRows+1)){if(U())break;let L=[],W=0,ze=()=>{for(;z[W]?.left>0;)L[W]=z[W].text,z[W].left-=1,W+=1};for(let De of H.cells){if(ze(),A(De).display==="none")continue;let $e=ue(De,C),ge=Math.max(1,Math.min(e.tableCols,Number(De.colSpan)||1)),Re=Math.max(1,Math.min(e.tableRows,Number(De.rowSpan)||1));for(let qe=0;qe<ge;qe+=1)L[W]=qe===0?$e:"",Re>1&&(z[W]={text:qe===0?$e:"",left:Re-1}),W+=1}ze(),Z=Math.max(Z,L.length),D.push(L)}if(Z=Math.min(Z,e.tableCols),D.length===0||Z===0)return N?`

${N}

`:"";let re=H=>`| ${Array.from({length:Z},(L,W)=>H[W]??"").join(" | ")} |`,ve=[re(D[0]),`|${" --- |".repeat(Z)}`,...D.slice(1).map(re)];return S.length>e.tableRows+1&&ve.push(`\u2026 (table cut: ${S.length-e.tableRows-1} more rows)`),`${N?`

Table: ${N}`:""}${y(ve.join(`
`))}`},Xe=(B,C)=>{let S=null;try{S=B.contentDocument}catch{S=null}let N=(()=>{try{return S?.location?.href||B.src||B.getAttribute("src")||"about:blank"}catch{return B.src||"about:blank"}})();if(!S)return`

[iframe (cross-origin, not readable): ${N}]

`;if(C.frames>=e.frameDepth)return`

[iframe (nested too deep, not read): ${N}]

`;g.frames+=1;let D=f(B.title||S.title),z=S.body?T(Me(S.body,{...C,frames:C.frames+1,depth:C.depth+1,shown:!0,pre:!1})):"";return y(`[iframe: ${D?`${D} (${N})`:N}]
${z||"(no text)"}
[iframe end]`)};function Me(B,C){let S="";for(let N of j(B)){if(U())break;S+=Ze(N,C)}return S}function Ze(B,C){if(g.nodes+=1,B.nodeType===3){if(!C.shown)return"";let ge=B.data.replace(/[\u0000-\u0008\u000b\u000c\u000e-\u001f]/g,""),Re=C.pre?ge:ge.replace(/[\t\n\r ]+/g," ");return b+=Re.length,Re}if(B.nodeType!==1)return"";let S=B,N=S.localName;if(n.has(N)||C.depth>e.depth||U())return"";let D=A(S),z=D.display;if(z==="none"||D.contentVisibility==="hidden")return"";let Z=D.visibility==="visible",re=String(D.whiteSpace||"").startsWith("pre")||D.whiteSpace==="break-spaces",ve={...C,depth:C.depth+1,shown:Z};if(z==="contents"&&!u.test(N)&&!S.matches(a))return Me(S,ve);if(D.overflowX!=="visible"||D.overflowY!=="visible"){let ge=S.getBoundingClientRect();if(ge.width===0||ge.height===0)return""}if(N==="br")return`
`;if(N==="hr")return`

---

`;if(N==="img"){let ge=f(S.getAttribute("alt"));return Z&&ge?`[image: ${ge}]`:""}if(N==="canvas"){let ge=S.getBoundingClientRect();return ge.width>=200&&ge.height>=100?`

[canvas: drawn content, not readable]

`:""}if(N==="iframe"||N==="frame"){let ge=S.getBoundingClientRect();return N==="iframe"&&(ge.width<2||ge.height<2)?"":Xe(S,ve)}let H=J(S,D),L=H?`[#${H.number}]`:"";if(N==="input"||N==="textarea"||N==="select")return H&&(H.item.name=ae(S,N==="select"?"":S.labels?.[0]?f(S.labels[0].textContent):"",H.secret)),L?` ${L} `:"";let W;if(N==="pre"){let ge=Z?String(S.innerText||S.textContent||""):"";b+=ge.length,W=ge.trim()?y(le(ge,Ee(S))):""}else if(N==="table")W=Ie(S,ve);else if(N==="ul"||N==="ol")W=ne(S,ve);else if(N==="details"&&!S.open){let ge=[...S.children].find(Re=>Re.localName==="summary");W=ge?Ze(ge,ve):""}else W=Me(S,{...ve,pre:re});H&&(H.item.name=ae(S,P(W),H.secret));let ze=/^h([1-6])$/.exec(N)?.[1]||(S.getAttribute("role")==="heading"?S.getAttribute("aria-level")||"2":"");if(ze){let ge=P(W);return ge?`

${"#".repeat(Math.min(6,Number(ze)||2))} ${ge}${L}

`:L}if(N==="code"&&!C.pre){let ge=P(W);if(!ge)return L;let Re=ge.includes("`")?"``":"`";return`${Re}${ge}${Re}${L}`}if(N==="blockquote"){let ge=T(W);return ge?y(ge.split(`
`).map(Re=>Re?`> ${Re}`:">").join(`
`)):""}let De=W.trimEnd().length,$e=L?`${W.slice(0,De)}${L}${W.slice(De)}`:W;return C.pre&&!c.test(z)?$e:re&&c.test(z)&&N!=="pre"?y(k($e).replace(/[ \t]+$/gm,"").replace(/\n{3,}/g,`

`).replace(/^\n+|\s+$/g,""),""):c.test(z)?`

${$e}

`:i.test(z)?` ${$e} `:N==="li"?` \xB7 ${$e}`:$e}let me=document.body,xe="";me&&(xe=T(Ze(me,{depth:0,frames:0,shown:!0,pre:!1})).replace(/\u00a0/g," ")),xe.length>e.chars&&(xe=xe.slice(0,e.chars),x||=`the text passed ${e.chars} characters`);let je={url:location.href,title:document.title,lang:document.documentElement.lang||"",description:document.querySelector('meta[name="description"]')?.content||"",selection:String(getSelection()||"").slice(0,4e3),format:"markdown",text:xe,items:p,stats:{...g,ms:Math.round(performance.now()-t)}};return x&&(je.truncated=x),je}var Np=(e=kp)=>`(${Sp})(${JSON.stringify(e)})`,mc=Np();var Cp=Et.browsers,Tp=6,Ep=1e4,Ip=3e3,Ap=200,Zn={left:0,top:0,width:800,height:600},Rp="https://www.bing.com/search?q=",Lp=`(() => {
  const meta = key => document.querySelector('meta[name="' + key + '"],meta[property="' + key + '"]')?.content ?? ''
  const paragraph = [...document.querySelectorAll('main p, article p, p')].map(node => node.innerText ?? '').find(text => text.trim().length > 40) ?? ''
  const text = meta('description') || meta('og:description') || paragraph || document.body?.innerText || ''
  return text.replace(/\\s+/g, ' ').trim().slice(0, 200)
})()`,Op={url:"",title:"",favicon:null,loading:!1,canGoBack:!1,canGoForward:!1,error:null,live:!1,excerpt:""};function Pp(e,t,n){let a=new Map,o={url:"",title:"",loading:!1,canGoBack:!1,canGoForward:!1},r=(s,l={})=>{for(let c of a.get(s)??[])c({type:s,...l})};return{isAppViewProxy:!0,style:{},dataset:{},addEventListener(s,l,c={}){a.set(s,[...a.get(s)??[],l]),c.signal?.addEventListener("abort",()=>this.removeEventListener(s,l),{once:!0})},removeEventListener(s,l){a.set(s,(a.get(s)??[]).filter(c=>c!==l))},setAttribute(){},remove(){e.views.place(n,null,!1)},getURL(){return o.url},getTitle(){return o.title},isLoading(){return o.loading},canGoBack(){return o.canGoBack},canGoForward(){return o.canGoForward},loadURL(s){return e.views.navigate(t,n,s)},executeJavaScript(s){return e.views.read(t,n,s)},goBack(){return e.views.command(t,n,"back")},goForward(){return e.views.command(t,n,"forward")},reload(){return e.views.command(t,n,"reload")},stop(){return e.views.command(t,n,"stop")},focus(){return e.views.focus(t,n)},update(s){Object.assign(o,s),r("did-navigate"),r("did-stop-loading"),r("page-title-updated"),o.loading||r("dom-ready")}}}var Bp=/^(169\.254\.\d+\.\d+|\[fd00:ec2::254\]|metadata\.google\.internal)$/i,fc="Cloud metadata addresses do not open here.",hc=e=>URL.canParse(e)&&Bp.test(new URL(e).hostname);function Mp(e){let t=String(e??"").trim();if(t==="")return null;if(/^[a-z][a-z\d+.-]*:\/\//i.test(t))return/^https?:\/\//i.test(t)&&URL.canParse(t)?new URL(t).href:null;if(/^(about|javascript|data|file|blob|chrome|devtools|view-source):/i.test(t))return null;let n=t.split(/[/?#]/)[0],a=/^(localhost|127(\.\d+){3}|10(\.\d+){3}|192\.168(\.\d+){2}|172\.(1[6-9]|2\d|3[01])(\.\d+){2}|\[[\da-f:]+\])(:\d+)?$/i.test(n);return!/\s/.test(t)&&(a||/^[^\s.]+(\.[^\s.]+)+(:\d+)?$/.test(n))&&URL.canParse(`http://${t}`)?new URL(`${a?"http":"https"}://${t}`).href:`${Rp}${encodeURIComponent(t)}`}function vc({bridge:e,createSource:t,storage:n=globalThis.localStorage,document:a=globalThis.document,guestFactory:o}){let r=new Map,s=new Map,l=t({}),c=t({}),i=t({}),u=ln(Cp,n),p=u.read(),m=new Set,g,b=null,x=null,f=!1,h=0,y=!1,k=0,I=o??(e.views?({botId:C,tabId:S})=>({element:Pp(e,C,S),appView:!0}):({document:C})=>({element:C.createElement("webview"),appView:!1})),T=e.views?.subscribe?.(C=>{if(y)return;let{botId:S,tabId:N}=C??{};if(!S||!N)return;if(C.type==="closed"){r.get(N)?.stop(),r.delete(N),s.delete(N),l.set(Z=>{let re=Z[S];if(!re)return Z;let ve=re.ids.filter(H=>H!==N);if(ve.length===0){let H={...Z};return delete H[S],H}return{...Z,[S]:{ids:ve,active:re.active===N?ve.at(-1):re.active}}}),c.set(Z=>{let{[N]:re,...ve}=Z;return ve}),U(S);return}s.has(N)||s.set(N,S),C.type==="created"&&(q(S),l.set(z=>{let Z=z[S]??{ids:[],active:null};return Z.ids.includes(N)?z:{...z,[S]:{ids:[...Z.ids,N],active:N}}}),A(N,{url:C.url??"",title:C.title??"",live:!0}),U(S),ue(N));let D=r.get(N);D?.appView&&(D.botAttached=C.botAttached===!0,D.ready=C.loading!==!0,D.element.update(C),D.ready&&(le(D),ae(N))),A(N,C)}),P=(C,S)=>p[C]?.tabs?.find(N=>N.id===S),A=(C,S)=>c.set(N=>{let D=s.get(C);return{...N,[C]:{...Op,...P(D,C),...N[C],...S}}}),j=(C,S)=>{p=u.update(N=>zi(N,C,S),p)},U=C=>{let S=l.getSnapshot()[C],N=c.getSnapshot();j(C,S&&{tabs:S.ids.map(D=>({id:D,url:N[D]?.url??"",title:N[D]?.title??""})),active:S.active})},q=C=>{if(l.getSnapshot()[C]!==void 0)return;let S=p[C]?.tabs??[],N=S.map(z=>z.id),D=N.includes(p[C]?.active)?p[C].active:N.at(-1)??null;for(let z of S)s.set(z.id,C);l.set(z=>({...z,[C]:{ids:N,active:D}}));for(let z of S)A(z.id,{url:z.url??"",title:z.title??"",live:!1})},te=()=>(g?.isConnected||(g=a.createElement("div"),g.className="bt-browser-layer",Object.assign(g.style,{position:"fixed",inset:"0",zIndex:"41",pointerEvents:"none"}),a.body.append(g)),g),J=C=>{let S=x??Zn;if(C.appView){e.views.place(C.tabId,S,b===C.tabId&&f&&!!x);return}Object.assign(C.element.style,{left:`${S.left}px`,top:`${S.top}px`,width:`${S.width}px`,height:`${S.height}px`,visibility:b===C.tabId&&f&&x?"visible":"hidden"})};async function ae(C){let S=r.get(C);if(S===void 0||!S.ready||!/^https?:/i.test(S.element.getURL()))return!1;let N,D=new Promise(z=>{N=setTimeout(()=>z(""),Ip)});try{let z=await Promise.race([S.element.executeJavaScript(Lp),D]);return typeof z!="string"||z===""||r.get(C)!==S?!1:(A(C,{excerpt:z}),!0)}catch{return!1}finally{clearTimeout(N)}}let le=C=>{let{element:S}=C;if(!C.ready)return;let N=S.getURL();if(N.startsWith("about:blank#"))return;C.fresh&&(S.clearHistory(),C.fresh=!1);let D=S.getTitle();A(C.tabId,{url:N,title:D,loading:S.isLoading(),canGoBack:S.canGoBack(),canGoForward:S.canGoForward(),live:!0}),U(C.botId)};async function Ee(C){let S=s.get(C),N=await I({bridge:e,document:a,botId:S,tabId:C});if(y)return;let D=c.getSnapshot()[C]?.url||P(S,C)?.url,z=N.appView?void 0:await e.acquire(`bot:${S}`);if(y){z&&await e.release(z.lease).catch(()=>{});return}if(N.appView&&(await e.views.create(S,C,D??""),y)){await e.views.place(C,x??Zn,!1).catch(()=>{});return}let Z=N.element;Z.dataset.sidebarBrowserFrame="webview",Object.assign(Z.style,{position:"fixed",display:"flex",border:"0",pointerEvents:"auto",background:"#fff"}),Z.dataset.btBrowser=C,N.appView||(Z.setAttribute("name",z.lease),Z.setAttribute("partition",z.partition),Z.setAttribute("allowpopups",""),Z.setAttribute("src",`about:blank#${z.lease}`));let re={botId:S,tabId:C,element:Z,lease:z?.lease,appView:N.appView,botAttached:!1,ready:!1,fresh:!N.appView,pending:N.appView?void 0:D,usedAt:Date.now()},ve=new AbortController;re.stop=()=>ve.abort();let{signal:H}=ve;if(!N.appView){let L=e.onOpenRequested(z.lease,W=>{Xe(S,W)});H.addEventListener("abort",L,{once:!0})}Z.addEventListener("dom-ready",()=>{if(re.ready=!0,le(re),re.pending){let L=re.pending;re.pending=void 0,Z.loadURL(L).catch(()=>{})}},{signal:H});for(let L of["did-navigate","did-navigate-in-page","did-start-loading","did-stop-loading","page-title-updated"])Z.addEventListener(L,()=>le(re),{signal:H});if(Z.addEventListener("did-stop-loading",()=>{ae(C)},{signal:H}),Z.addEventListener("page-favicon-updated",L=>{let W=L.favicons?.[0];typeof W=="string"&&W.startsWith("data:")&&A(C,{favicon:W})},{signal:H}),Z.addEventListener("did-start-navigation",L=>{if(L.isMainFrame){if(hc(L.url)){Z.stop(),A(C,{loading:!1,error:fc});return}A(C,{loading:!0,error:null})}},{signal:H}),Z.addEventListener("did-fail-load",L=>{L.isMainFrame&&L.errorCode!==-3&&A(C,{loading:!1,error:L.errorDescription||`Error ${L.errorCode}`})},{signal:H}),Z.addEventListener("render-process-gone",()=>{r.get(C)!==void 0&&(Ie(C),A(C,{loading:!1,error:"The page crashed."}))},{signal:H}),r.set(C,re),N.appView||te().append(Z),J(re),A(C,{live:!0,loading:!!re.pending}),N.appView){let L=(await e.views.sync(S)).find(W=>W.tabId===C);if(y||r.get(C)!==re)return;L&&(re.botAttached=L.botAttached===!0,Z.update(L))}return re}let ne=new Map;function ue(C){if(y)return Promise.resolve(void 0);let S=r.get(C);if(S)return Promise.resolve(S);let N=ne.get(C);return N===void 0&&(N=Ee(C).catch(D=>{y||(console.warn("[Godbot] browser acquire",D),A(C,{loading:!1,error:String(D?.message??D)}))}).finally(()=>ne.delete(C)),ne.set(C,N),N.then(()=>Be())),N}function Be(){let C=[...r.values()].filter(S=>!S.appView&&!S.botAttached&&S.tabId!==b).sort((S,N)=>S.usedAt-N.usedAt);for(;[...r.values()].filter(S=>!S.appView).length>Tp&&C.length>0;)Ie(C.shift().tabId)}async function Ie(C){let S=r.get(C);if(S!==void 0){if(S.appView){await e.views.place(C,x??Zn,!1);return}r.delete(C),S.stop(),S.element.remove(),A(C,{live:!1,loading:!1}),await e.release(S.lease).catch(N=>console.warn("[Godbot] browser release",N))}}function Xe(C,S){q(C);let N=`t${Date.now().toString(36)}-${++k}`;return s.set(N,C),l.set(D=>{let z=D[C]??{ids:[],active:null};return{...D,[C]:{ids:[...z.ids,N],active:N}}}),A(N,{url:"",title:"",live:!1}),typeof S=="string"&&S!==""&&je(N,S),U(C),N}async function Me(C,S){let N=l.getSnapshot()[C];N===void 0||!N.ids.includes(S)||(await ne.get(S)?.catch(()=>{}),b===S&&await xe(null),r.get(S)?.appView?(await e.views.close(C,S),r.get(S)?.stop(),r.delete(S)):await Ie(S),l.set(D=>{let z=D[C];if(z===void 0||!z.ids.includes(S))return D;let Z=z.ids.indexOf(S),re=z.ids.filter(L=>L!==S),ve=z.active===S?re[Math.min(Z,re.length-1)]??null:z.active,H={...D};return re.length===0?delete H[C]:H[C]={ids:re,active:ve},H}),s.delete(S),c.set(D=>{if(D[S]===void 0)return D;let{[S]:z,...Z}=D;return Z}),U(C))}function Ze(C,S){q(C);let N=l.getSnapshot()[C];N===void 0||!N.ids.includes(S)||N.active===S||(l.set(D=>({...D,[C]:{...N,active:S}})),U(C))}let me=C=>l.getSnapshot()[C]?.active??null;async function xe(C,S=null){if(y)return;if(C!==null&&C===b&&f&&S!==null){x=S;let D=r.get(C);D&&J(D),clearTimeout(h),h=setTimeout(()=>{for(let z of r.values())J(z)},Ap);return}b=C,S&&(x=S),f=C!==null&&S!==null;for(let D of r.values())J(D);if(C===null)return;let N=await ue(C);N===void 0||y||b!==C||r.get(C)!==N||(N.usedAt=Date.now(),J(N))}async function je(C,S){if(y)return!1;let N=Mp(S);if(N===null||hc(N))return A(C,{error:N===null?"Only http and https addresses open here.":fc}),!1;let D=await ue(C);return D===void 0||y||r.get(C)!==D?!1:(A(C,{url:N,loading:!0,error:null}),U(s.get(C)),D.ready?D.element.loadURL(N).catch(()=>{}):D.pending=N,!0)}async function B(C){q(C);for(let S of l.getSnapshot()[C]?.ids??[])await ne.get(S)?.catch(()=>{}),b===S&&await xe(null),r.get(S)?.appView?(await e.views.close(C,S),r.get(S)?.stop(),r.delete(S)):await Ie(S),s.delete(S),c.set(N=>{if(N[S]===void 0)return N;let{[S]:D,...z}=N;return z});l.set(S=>{if(S[C]===void 0)return S;let{[C]:N,...D}=S;return D}),j(C,void 0),m.delete(C),await e.forget?.(`bot:${C}`)?.catch(S=>console.warn("[Godbot] browser forget",S))}return{tabs:l,pages:c,holds:i,setHolds(C){i.set(C&&typeof C=="object"?C:{})},ensureTabs:q,openTab:Xe,closeTab:Me,activate:Ze,preview:ae,show:xe,navigate:je,command(C,S){let N=r.get(C);N?.ready&&(S==="back"&&N.element.canGoBack()?N.element.goBack():S==="forward"&&N.element.canGoForward()?N.element.goForward():S==="reload"?N.element.reload():S==="stop"&&N.element.stop())},focus(C){r.get(C)?.element.focus()},openPages(){let C={},S=c.getSnapshot();for(let[N,D]of Object.entries(l.getSnapshot())){let z=D.active,Z=z?r.get(z):void 0,re=z?S[z]:void 0;Z?.ready&&re?.url&&(C[N]={url:re.url,title:re.title})}return C},async read(C){let S=me(C),N=S?r.get(S):void 0;if(!N?.ready)throw new Error("This Bot has no browser page open.");let D,z=new Promise((Z,re)=>{D=setTimeout(()=>re(new Error("The page took too long to read.")),Ep)});try{return await Promise.race([N.element.executeJavaScript(mc),z])}finally{clearTimeout(D)}},noteRead(C){let S=me(C);S&&A(S,{readAt:Date.now()})},release:Ie,forget:B,retain(C){let S=new Set(C),N=new Set([...Object.keys(l.getSnapshot()),...Object.keys(p),...s.values(),...m]);for(let D of r.values())N.add(D.botId);for(let D of S)m.add(D);return Promise.all([...N].filter(D=>!S.has(D)).map(B))},dispose(){if(!y){y=!0,clearTimeout(h);for(let C of r.values())C.appView?(r.delete(C.tabId),C.stop(),e.views.place(C.tabId,x??Zn,!1).catch(()=>{})):Ie(C.tabId);T?.(),g?.remove()}}}}var Dp=e=>new Promise(t=>setTimeout(t,e));function wc({browsers:e,post:t,clientId:n=globalThis.crypto.randomUUID(),retryMs:a=1e3}){let o=!1,r,s="",l=new Map,c=async({id:p,botId:m})=>{let g=l.get(p);g===void 0&&(g=(async()=>{try{let b={id:p,ok:!0,page:await e.read(m)};return e.noteRead(m),b}catch(b){return{id:p,ok:!1,error:b instanceof Error?b.message:String(b)}}})(),l.set(p,g),l.size>200&&l.delete(l.keys().next().value)),await t("browser-result",await g).catch(b=>console.warn("[Godbot] browser result",b))},i=async()=>{let p=0;for(;!o;){r=new AbortController;let m=e.openPages();s=JSON.stringify(m);try{let g=await t("browser-wait",{clientId:n,open:m},r.signal);e.setHolds?.(g?.holds),p=0;let b=Array.isArray(g)?g:g?.requests;for(let x of Array.isArray(b)?b:[])c(x)}catch{if(o)return;if(r.signal.aborted)continue;p+=1,await Dp(Math.min(3e4,a*2**Math.min(p,5)))}}},u=e.pages.subscribe(()=>{JSON.stringify(e.openPages())!==s&&r?.abort()});return i(),()=>{o=!0,u(),r?.abort()}}var yc=["data-rightbar-collapsed","data-rightbar-fullscreen"];function eo(e){return e.querySelector("[data-rightbar-fullscreen]")?!0:e.querySelector("[data-rightbar-collapsed]")?!1:e.querySelector("[data-rightbar-col]")!==null}function xc(e){return e?"collapse-column":null}function kc(e,t){return e?t?"collapse-column":"close-drawer":null}function Sc(e){let t=null;return{moved(){let n=t={};e(()=>{t===n&&(t=null)})},get pending(){return t!==null}}}var to="bot-mention",_p=5;function jp(e){let t=e.filter(n=>n?.name);return{id:to,order:_p,match(n,a,o){if(t.length===0)return;let r=o.read("sessionLabels")??[],s=Tr(n,t,{references:r}).find(l=>l.bot!==void 0&&l.start>=a);if(s!==void 0)return{id:to,start:s.start,end:s.end,data:{botId:s.bot.id,label:n.slice(s.start+1,s.end)}}}}}function Nc(e,t){let n,a,o=()=>{let s=t.getSnapshot().bots??[],l=JSON.stringify(s.filter(c=>c?.name).map(c=>[c.id,c.name]));l!==n&&(n=l,a?.(),a=e.register(jp(s)))};o();let r=t.subscribe(o);return()=>{r(),a?.()}}function Cc({work:e,roster:t,shownSession:n,openSession:a,since:o=Date.now()}){if(typeof window<"u"&&typeof Ht()?.notify=="function")return()=>{};let r=new Set,s=()=>{let l=e.getSnapshot().approvals??[];for(let c of r)l.some(i=>i.id===c)||r.delete(c);if(!(typeof Notification!="function"||Notification.permission!=="granted"))for(let c of l){if(r.has(c.id)||(r.add(c.id),(c.at??0)<o))continue;let i=c.roomId??c.sessionId;if(document.visibilityState==="visible"&&n()===i)continue;let{byId:u,roomsById:p}=t.getSnapshot(),m=c.roomId?p[c.roomId]:void 0,g=new Notification(w("{name} is waiting for your approval",{name:u[c.botId]?.name??w("A Bot")}),{body:[m?.name,c.tool].filter(Boolean).join(" \xB7 "),tag:`godbot-approval-${c.id}`});g.onclick=()=>{window.focus(),a(c.roomId??c.botId),g.close()}}};return s(),e.subscribe(s)}function Tc({list:e,open:t,refresh:n,current:a,begin:o,done:r}){let s=()=>{};return l=>{s(),s=()=>{};let c=()=>e.getSnapshot().byId?.[l]!==void 0;if(c()){t(l);return}let i=a?.();o?.(l);let u=!0,p=()=>{u&&(u=!1,s=()=>{},r?.(l))},m=e.subscribe(()=>{if(a?.()!==i){m(),p();return}c()&&(m(),p(),t(l))});s=()=>{m(),p()},n?.()}}function Ec(e,t){let n=Math.min(Math.max(t,0),8);return Math.min(e*2**n,Math.max(e,5e3))}function Ic(e,t){return Object.values(e?.bots??{}).some(n=>n?.waitingFor==="user-idle")||Object.values(t?.bots??{}).some(n=>n?.level==="foreground")}var Ac=["pointermove","pointerdown","keydown","wheel","touchstart"],Rc=["animationstart","animationcancel","animationend"],zp=e=>e?.effect?.getTiming?.().iterations===1/0,$p=e=>{let t=e??null;for(;t?.ownerSVGElement;)t=t.ownerSVGElement;return t};function Lc({doc:e=document,win:t=window,restMs:n=3e4,now:a=()=>Date.now()}={}){if(typeof e?.getAnimations!="function")return()=>{};let o=new Map,r=new Set,s=new Map,l=new WeakMap,c=a(),i=e.hidden===!0,u=0,p=!1,m=!1,g=A=>!i&&l.get(o.get(A))!==!1,b=()=>{for(let A of o.keys())g(A)?r.delete(A)&&A.playState==="paused"&&A.play():A.playState==="running"&&(A.pause(),r.add(A))},x=typeof t.IntersectionObserver=="function"?new t.IntersectionObserver(A=>{for(let j of A)l.set(j.target,j.isIntersecting);b()}):null,f=A=>{let j=s.get(A)??0;s.set(A,j+1),j===0&&x?.observe(A)},h=A=>{let j=(s.get(A)??1)-1;if(j>0){s.set(A,j);return}s.delete(A),l.delete(A),x?.unobserve(A)},y=()=>{if(p=!1,m)return;let A=new Set(e.getAnimations().filter(zp));for(let[j,U]of o)A.has(j)||(o.delete(j),r.delete(j)&&j.playState==="paused"&&j.play(),U&&h(U));for(let j of A){if(o.has(j))continue;let U=$p(j.effect?.target);o.set(j,U),U&&f(U)}b()},k=()=>{p||(p=!0,Promise.resolve().then(y))},I=()=>{u=0;let A=c+n-a();if(A>0){u=t.setTimeout(I,A);return}i=!0,y()},T=()=>{c=a(),u||(u=t.setTimeout(I,n)),i&&e.hidden!==!0&&(i=!1,y())},P=()=>{e.hidden===!0?(i=!0,y()):T()};for(let A of Ac)t.addEventListener(A,T,{capture:!0,passive:!0});t.addEventListener("focus",T),e.addEventListener("visibilitychange",P);for(let A of Rc)e.addEventListener(A,k,!0);return u=t.setTimeout(I,n),y(),()=>{m=!0;for(let A of Ac)t.removeEventListener(A,T,{capture:!0});t.removeEventListener("focus",T),e.removeEventListener("visibilitychange",P);for(let A of Rc)e.removeEventListener(A,k,!0);u&&t.clearTimeout(u),x?.disconnect();for(let A of r)A.playState==="paused"&&A.play();r.clear(),o.clear(),s.clear()}}function Oc(e,t,n){return n!==void 0&&e.byId[n]===void 0?n:t!==void 0&&e.byId[t]?.blank===!0?t:void 0}function Pc(e,t,n){let a=e.get(t);if(a!==void 0)return a;let r=Promise.resolve().then(n).finally(()=>{e.get(t)===r&&e.delete(t)});return e.set(t,r),r}var Je=Ae(Le(),1);var Fp=e=>e.replace(/\r\n?/gu,`
`).split(`
`).map(t=>`> ${t}`).join(`
`),Bc=(e,t)=>t.trim()?`${e}

${t.trim()}`:e,Up=(e,t)=>Fp(Bc(e,t)),qp=e=>e.key==="Enter"&&!e.shiftKey&&!e.isComposing&&e.keyCode!==229?e.ctrlKey||e.metaKey?"send":"add":null;function Wp(e,t,n){return e.insertQuote(Bc(t,n))}function Mc({sessionId:e,dismiss:t,readText:n,clearSelection:a,inputActions:o,useSession:r,useRoster:s,actions:l,t:c}){let i=r(ne=>!ne.removed&&(ne.subagent===null||ne.subagent.address.mode==="continuable"&&ne.subagent.parentAvailable===!0)),u=s(ne=>ne.byId[e]!==void 0||ne.roomsById[e]!==void 0),[p,m]=(0,Je.useState)(!1),[g,b]=(0,Je.useState)(null),[x,f]=(0,Je.useState)(""),[h,y]=(0,Je.useState)(!1),[k,I]=(0,Je.useState)(!1),T=(0,Je.useRef)(null),P=(0,Je.useRef)(!1),A=(0,Je.useRef)(null);if((0,Je.useEffect)(()=>{i||t()},[i,t]),(0,Je.useEffect)(()=>{!u||!i||!p||(T.current?.focus(),typeof window<"u"&&window.dispatchEvent(new Event("resize")))},[u,i,p]),(0,Je.useEffect)(()=>()=>clearTimeout(A.current),[]),!i)return null;let j=()=>{a(),I(!0),clearTimeout(A.current),A.current=setTimeout(t,Fn()?0:160)},U=()=>{a(),t()},q=()=>g??n(),te=()=>{let ne=n();if(ne===null){t();return}o.insertQuote(ne)&&U()},J=()=>{let ne=n();if(ne===null){t();return}b(ne),m(!0)},ae=()=>{let ne=q();if(ne===null){j();return}k||Wp(o,ne,x)&&j()},le=async()=>{let ne=q();if(ne===null){j();return}if(!(P.current||k)){P.current=!0,y(!0);try{await l.send(e,Up(ne,x)),j()}catch(ue){l.reportError(ue,"text-annotation"),y(!1),P.current=!1,T.current?.focus()}}},Ee=ne=>{if(ne.key==="Escape"){ne.preventDefault(),ne.stopPropagation(),j();return}let ue=qp(ne);ue!==null&&(ne.preventDefault(),ne.stopPropagation(),ue==="add"?ae():le())};return u?p?(0,Je.createElement)("section",{className:"bt-annotation","aria-label":w("Annotate quote"),"data-leaving":k||void 0,onPointerDown:ne=>ne.stopPropagation()},(0,Je.createElement)("label",{className:"bt-annotation-label",htmlFor:"bt-annotation-field"},w("Annotation")),(0,Je.createElement)("blockquote",{className:"bt-annotation-quote"},q()),(0,Je.createElement)("textarea",{id:"bt-annotation-field",ref:T,value:x,rows:3,placeholder:w("Add an annotation\u2026"),"aria-label":w("Annotation"),disabled:h||k,onChange:ne=>f(ne.target.value),onKeyDown:Ee}),(0,Je.createElement)("div",{className:"bt-annotation-actions"},(0,Je.createElement)("button",{type:"button",className:"bt-annotation-add",disabled:h||k,onClick:ae,title:w("Add quote and annotation to the composer \xB7 Enter")},w("Add")),(0,Je.createElement)("button",{type:"button",className:"bt-annotation-send",disabled:h||k,onClick:()=>{le()},title:w("Send quote and annotation \xB7 Ctrl+Enter")},h?w("Sending\u2026"):w("Send")))):(0,Je.createElement)("div",{className:"bt-selection-actions"},(0,Je.createElement)("button",{type:"button",className:"bt-selection-action","aria-label":c("quote.add"),onPointerDown:ne=>ne.preventDefault(),onClick:te},c("quote.add")),(0,Je.createElement)("button",{type:"button",className:"bt-selection-action bt-quote-annotate","aria-label":w("Annotate"),onPointerDown:ne=>ne.preventDefault(),onClick:J},w("Annotate"))):(0,Je.createElement)("button",{type:"button",className:"bt-quote-plain","aria-label":c("quote.add"),onPointerDown:ne=>ne.preventDefault(),onClick:te},c("quote.add"))}var Dc=`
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
`;var _c=`body[data-gb-conversation] {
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
`;var jc=`/* Unified page & view loading transition styles.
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
`;var Hp="godbotDraftAttachments";function zc(e){let t=new Map,n=a=>{let o=t.get(a);if(o!==void 0){t.delete(a);try{o.release()}catch{}}};return{sync(a,o){if(!(typeof a!="string"||a===""))if(o>0){if(t.has(a)||typeof e?.retain!="function")return;try{let r=e.retain(a,{source:Hp});Promise.resolve(r?.ready).catch(()=>n(a)),t.set(a,r)}catch{}}else n(a)},prune(a){if(a?.phase!=="ready"||!Array.isArray(a.ids))return;let o=new Set(a.ids);for(let r of[...t.keys()])o.has(r)||n(r)},held:()=>[...t.keys()],dispose(){for(let a of[...t.keys()])n(a)}}}var $c=["sessions","uiWorkspace","uiConversation","slots","theme","layout"],ra=[[zr,"shell"],[Zs,"sidebar"],[is+Ss+ri,"secrets"],[Gi,"learning"],[bs+ls+ti+ys+hs+vs+lc+ii+fs+ni+ws,"models"],[ai,"usage"],[Li,"schedules"],[Fs,"feedback"],[Us,"about"],[Pi+Mi,"members"],[Bi,"tasks"],[ec,"paste"],[pc,"opening"],[si,"im"],[Gr,"goal"],[gi,"bot-goal"],[Rs,"user-messages"],[rs,"widgets"],[Wr,"changes"],[Qr,"handoff"],[di,"copy-id"],[Ni,"side"],[ji,"browser"],[jc,"loading-transition"]],Fc=[[$r,"conversation"],[_c,"conversation-layout"],[ui,"session-menu"],[Ti,"turn-errors"],[Ki,"queue"],[Dc,"text-annotation"]];function Uc(){let e=[...ra,...Fc].map(([t,n])=>Mt(t,n));return()=>{for(let t of e)t()}}function qc(e,t){t.manageLocale!==!1&&e.effect(()=>Pn(e.get("locale")),"godbot: interface copy"),Mr();let n=Et.prefs,a=Br(),o=at({...xn,prefs:a}),r=ln(Et.unread),s=ln(Et.reactions),l=ln(Et.seen),c=l.read(),i=at({details:null,view:"details",renaming:!1,tab:null,side:null,newChat:null,exchange:null,menu:null,voice:null,palette:null,quote:null,paste:{},pendingOpen:null,settings:null,memory:null,toast:null,signIn:null,renameAgent:null,unread:r.read(),reactions:s.read(),visits:{},panelYield:!1,leftDrawer:!1,bootFailed:!1,goalCompose:null,goalOpen:null}),u=jr(),p=at(u.pref),m=at({viewport:typeof window>"u"?0:window.innerWidth,sidebarWidth:u.width,collapsedWidth:0,collapsed:!1}),g=at({mode:"bot",plain:!1}),b=at(!1),x=null,f=new Set;try{f=new Set(JSON.parse(localStorage.getItem(Et.agentSessions)??"[]"))}catch{f=new Set}let h=new Map,y=new Map,k=new Map,I=d=>br(o.getSnapshot(),f,d)||h.has(d),T=d=>o.getSnapshot().agentOf[d]??h.get(d),P=e.get("workspaces"),A=d=>(P?.list?.getSnapshot()?.items??[]).find(E=>E.sessionIds?.includes(d))?.workspaceId,j=null,U=d=>g.set(v=>v.plain===d?v:{...v,plain:d}),q=()=>i.set(d=>d.details||d.renaming?{...d,details:null,view:"details",renaming:!1,tab:null}:d),te=d=>o.getSnapshot().byId?.[d]?.id??o.getSnapshot().roomsById?.[d]?.id??d,J=d=>{c=l.update(v=>Ui(v,d.map(te),Date.now()),c)};e.effect(()=>{let d=()=>J(Object.keys(i.getSnapshot().visits??{}));return window.addEventListener("pagehide",d),()=>window.removeEventListener("pagehide",d)},"godbot: remember visits on page hide"),e.effect(()=>{let d=v=>{v.storageArea===localStorage&&((v.key===null||v.key===r.key)&&i.set(E=>({...E,unread:r.read(E.unread)})),(v.key===null||v.key===s.key)&&i.set(E=>({...E,reactions:s.read(E.reactions)})),(v.key===null||v.key===l.key)&&(c=l.read(c)))};return window.addEventListener("storage",d),()=>window.removeEventListener("storage",d)},"godbot: follow other windows");let ae=at({}),le=at({bots:{},approvals:[]}),Ee="",ne,ue=at({}),Be=at({}),Ie="{}",Xe=at({}),Me=at({}),Ze=at({}),me="{}",xe=at({}),je,B=d=>{let v=JSON.stringify(d);if(v===je)return;let E=je===void 0;je=v,xe.set(O=>Object.fromEntries(Object.entries(d).map(([G,K])=>[G,O[G]?.at===K.at?O[G]:{...K,seen:E?0:Date.now()}])))},C=(d,v)=>{let E=r.update(O=>Fi(O,d,v),i.getSnapshot().unread);i.set(O=>JSON.stringify(O.unread)===JSON.stringify(E)?O:{...O,unread:E})},S=new Set,N=0,D=0,z=()=>Object.values(e.sessions.list.getSnapshot().byId??{}).find(d=>(d?.retainedBy?.mainView??0)>0)?.id,Z=new Map,re=[["partsRunning",{}],["agentRoutes",{}],["botGoalWaits",{}],["nativeTerminals",null],["newSessions",{}],["emptyParts",{}],["partTitles",{}],["partActivity",{}],["forkModes",{}],["sessionForks",{}],["secretStore",{}],["secrets",[]],["connectors",[]],["capabilityStatuses",{}],["phone",null],["learning",{}],["learningSettled",{}],["btwCards",{}],["sideChats",{}],["imStatus",{}],["imVia",{}]],ve=d=>{for(let[v,E]of re)Z.set(v,JSON.stringify(d?.[v]??E))},H=async()=>{let d=++N,v=o.getSnapshot(),E=await Ce("state",{since:v.revision,models:v.modelsKey??"",live:ne,locale:Bn(),sessionOrder:!0,chatSessionId:z(),agentRouting:!0});if(d<D)return;D=d;let O=ne;if(E.liveKey!==void 0&&(ne=E.liveKey),E.activity!==void 0){let Q=JSON.stringify(E.activity);Q!==me&&(me=Q,ae.set(E.activity))}if(E.work!==void 0){let Q=JSON.stringify(E.work);Q!==Ee&&(Ee=Q,le.set(E.work))}if(E.computerLive!==void 0){let Q=JSON.stringify(E.computerLive);Q!==Ie&&(Ie=Q,Be.set(E.computerLive))}E.memoryNews!==void 0&&B(E.memoryNews);let G=o.getSnapshot(),K={};for(let[Q,Se]of re){if(E[Q]===void 0)continue;let Ne=JSON.stringify(E[Q]),we=Z.get(Q)??JSON.stringify(G[Q]??Se);Ne!==we&&(Z.set(Q,Ne),K[Q]=E[Q])}if(E.readOnly!==void 0&&(E.readOnly??null)!==(G.readOnly??null)&&(K.readOnly=E.readOnly,i.set(Q=>Q.sectionView?{...Q,sectionView:void 0}:Q)),Object.keys(K).length>0&&G.ready&&o.set({...G,...K}),E.unchanged||E.revision===G.revision&&E.modelsKey===G.modelsKey)return E.liveKey!==void 0&&E.liveKey!==O;Object.keys(c).length===0&&J([...E.bots,...E.rooms].map(Q=>Q.id));let ee=pr(E);ve(ee),o.set(ee);try{let Q=(E.agents??[]).flatMap(Se=>Se.sessions??[]);localStorage.setItem(Et.agentSessions,JSON.stringify(Q)),f=new Set(Q)}catch{}let ce=e.sessions.list.getSnapshot().byId??{};for(let Q of h.keys())(o.getSnapshot().agentOf[Q]!==void 0||ce[Q]===void 0)&&h.delete(Q);for(let[Q,Se]of y)(ce[Se]!==void 0||o.getSnapshot().agentOf[Se]!==Q)&&y.delete(Q);for(let Q of[...E.bots.map(Bt),...E.rooms.map(Se=>Se.sessionId??Se.id)])S.has(Q)||(S.add(Q),Promise.resolve(e.sessions.refreshProjections?.(Q)).catch(Ft("refresh projections")));return!0},L=()=>{};e.effect(()=>{let d=e.get("connection"),v=typeof d?.feed?.subscribe=="function"?d.feed:null,E=typeof d?.state?.getSnapshot=="function"?d.state:null,O=()=>E?.getSnapshot?.()==="disconnected",G=()=>v!==null&&E?.getSnapshot?.()==="connected",K=!1,ee=!1,ce=!1,Q,Se=0,Ne=0,we=()=>{clearTimeout(Q),Q=void 0,!K&&(Q=setTimeout(Ve,document.hidden?3e4:1e4))},Ve=async()=>{if(clearTimeout(Q),Q=void 0,ee||K)return;ee=!0,ce=!1;let st=!1;try{Ne=await H()?0:Ne+1,Se=0,i.set(dt=>dt.bootFailed?{...dt,bootFailed:!1}:dt)}catch(dt){st=!0,K||(console.warn("[Godbot] state",dt),dt?.code==="HTTP_404"&&(Se+=1,Se>=10&&!o.getSnapshot().ready&&i.set(At=>At.bootFailed?At:{...At,bootFailed:!0})))}finally{ee=!1}if(!K){if(ce){Q=setTimeout(Ve,0);return}if(v){(O()||st&&!o.getSnapshot().ready)&&we();return}Q=setTimeout(Ve,Ec(document.hidden?1e4:1500,Ne))}},ft=(st=!1)=>{!st&&document.hidden||(Ne=0,ee?ce=!0:Ve())},Nt=()=>{document.hidden||G()||ft(!1)},ht=G(),Ct=v?.subscribe(["revision","live","hello"],(st,dt)=>{dt==="hello"&&!ht&&(ht=!0,o.getSnapshot().ready||ee)||ft(!0)}),bt=E?.subscribe?.(()=>{K||(O()?!ee&&Q===void 0&&we():(clearTimeout(Q),Q=void 0))});return L=()=>ft(!0),document.addEventListener("visibilitychange",Nt),Ve(),()=>{K=!0,L=()=>{},clearTimeout(Q),Ct?.(),bt?.(),document.removeEventListener("visibilitychange",Nt)}},"godbot: roster poll");let W=at({available:!1,phase:"idle"}),ze=d=>{let v=W.getSnapshot(),E=v.restart?.boot;if(E&&d.restart?.boot&&E!==d.restart.boot&&(v.canRestartDsh||v.restart.phase)){window.location.reload();return}W.set(O=>({...d,phase:d.phase==="installed"&&Do(d.current,d.installed)?"updated":d.phase,app:O.app,ownApp:O.ownApp,restartError:O.restartError,restartSubmitting:O.restartSubmitting}))},De=()=>{};e.effect(()=>{let d=e.get("connection"),v=typeof d?.feed?.subscribe=="function"?d.feed:null,E=typeof d?.state?.getSnapshot=="function"?d.state:null,O=()=>E?.getSnapshot?.()==="disconnected",G=()=>v!==null&&E?.getSnapshot?.()==="connected",K=new AbortController,ee=!1,ce=!1,Q,Se=0,Ne=async()=>{if(clearTimeout(Q),Q=void 0,!K.signal.aborted){if(ee){ce=!0;return}ee=!0,ce=!1;try{let Ct=AbortSignal.any([K.signal,AbortSignal.timeout(3e4)]),bt=await Ce("update-check",{fresh:!1},Ct,{quiet:!0}).catch(()=>null);bt&&(we=Date.now()),!K.signal.aborted&&!ce&&(bt?(ze(bt),Se=bt.restart?.phase==="restarting"?Se||Date.now()+6e4:0):W.getSnapshot().restart?.phase==="restarting"&&(Se||=Date.now()+6e4,Date.now()>Se&&!W.getSnapshot().restartError&&W.set(st=>({...st,restartError:w(st.source==="archive"?"Godbot did not reconnect. Restart its service, then reload this page.":"DSH did not reconnect. Restart it from the terminal, then reload this page.")}))))}finally{if(ee=!1,!K.signal.aborted)if(ce)Q=setTimeout(Ne,0);else{let{phase:Ct,checking:bt,dsh:st,restart:dt,canRestartDsh:At}=W.getSnapshot(),gn=bt||st?.checking||Ct==="installing"||Ct==="downloading"||st?.phase==="installing";if(v)dt?.phase?Q=setTimeout(Ne,1e3):gn?Q=setTimeout(Ne,5e3):O()&&(Q=setTimeout(Ne,document.hidden?6e4:3e4));else{let Nu=dt?.phase?1e3:document.hidden?6e4:At||gn?2e3:15e3;Q=setTimeout(Ne,Nu)}}}}},we=0,Ve=()=>{document.hidden||!G()&&Date.now()-we>6e4&&Ne()},ft=G(),Nt=v?.subscribe(["update","hello","live"],(Ct,bt)=>{if(bt==="hello"&&!ft){ft=!0;return}if(bt==="live"){let{canRestartDsh:st,restart:dt}=W.getSnapshot();if(!st||dt?.phase)return}Ne()}),ht=E?.subscribe?.(()=>{if(!K.signal.aborted)if(O())!ee&&Q===void 0&&(Q=setTimeout(Ne,document.hidden?6e4:3e4));else{let{phase:Ct,checking:bt,dsh:st,restart:dt}=W.getSnapshot(),At=bt||st?.checking||Ct==="installing"||Ct==="downloading"||st?.phase==="installing";!dt?.phase&&!At&&(clearTimeout(Q),Q=void 0)}});return De=Ne,document.addEventListener("visibilitychange",Ve),window.addEventListener("online",Ve),Ne(),()=>{K.abort(),clearTimeout(Q),De=()=>{},Nt?.(),ht?.(),document.removeEventListener("visibilitychange",Ve),window.removeEventListener("online",Ve)}},"godbot: update check");let $e=window.dshDesktop?.protocolVersion===1?window.dshDesktop.updates??null:null;$e?.status&&$e.subscribe&&e.effect(()=>{let d=!1,v=O=>{!d&&O&&W.set(G=>({...G,app:O}))};$e.status().then(v,()=>{});let E=$e.subscribe(v);return()=>{d=!0,E?.()}},"godbot: app update status");let ge=globalThis.godbotApp?.updates??null;ge?.state&&ge.subscribe&&e.effect(()=>{let d=!1,v=O=>{!d&&O&&W.set(G=>({...G,ownApp:O}))};ge.state().then(v,()=>{});let E=ge.subscribe(v);return()=>{d=!0,E?.()}},"godbot: own app update state");let Re=(window.dshDesktop?.protocolVersion===1?window.dshDesktop.browser:Ht()?.browser)??null,qe=Re?vc({bridge:Re,createSource:at}):null;qe&&e.effect(()=>{let d=null,v=()=>{let O=o.getSnapshot();if(!O.ready)return;let G=O.browser===!0;G&&!d&&(d=wc({browsers:qe,post:Ce})),!G&&d&&(d(),d=null),qe.retain(O.bots.map(K=>K.id)),i.set(K=>K.details&&K.view==="browser"&&(!G||!O.byId[K.details])?{...K,view:"details"}:K)};v();let E=o.subscribe(v);return()=>{E(),d?.(),qe.dispose()}},"godbot: Bot browsers");let Xt=zc(e.sessions);e.effect(()=>{let d=e.sessions.list.subscribe(()=>Xt.prune(e.sessions.list.getSnapshot()));return()=>{d(),Xt.dispose()}},"godbot: draft attachments"),e.effect(()=>()=>{dr.clear()},"godbot: character markup"),e.effect(()=>Lc(),"godbot: motion rest");let bo=()=>{let d=Kt("","mentions"),v="",E=()=>{let K=o.getSnapshot().bots.map(ee=>{let ce=`.bt-bubble a[href="${Er}${ee.id}"]`,Q=/\s/.test(ee.name)?"":`:is([class*="_userRow"],.bt-uhost) [data-ref-chip="file"][title="@${ee.name.replace(/["\\]/g,"\\$&")}" i]`,Se=yn(ee),Ne=Q?`${ce}::before,${Q}::before`:`${ce}::before`,we=Se.image?`${Ne}{background:center/cover url("${Se.image}");-webkit-mask:none;mask:none;border-radius:50%}`:`${Ne}{background:${lr(Se.color)};-webkit-mask-image:${No(Se.shape)};mask-image:${No(Se.shape)}}`,Ve=Q?`${Q}{color:inherit;font-weight:600}${Q}>svg{display:none}${Q}::before{content:"";display:inline-block;flex:none;width:16px;height:16px;margin-right:3px;vertical-align:-3px;-webkit-mask:${Co} center/contain no-repeat;mask:${Co} center/contain no-repeat}`:"";return`${ce}{color:${ir(Se.color)}}${Ve}${we}`}).join(`
`);K!==v&&(d.textContent=v=K)};E();let O=o.subscribe(E),G=kn.subscribe(E);return()=>{O(),G(),d.remove()}},go=()=>{let d=Kt("","theme"),v="",E=null,O=null,G=gl(document,()=>O===null?{}:bl(document,O)),K=e.on("theme/change",()=>G.apply()),ee=typeof MutationObserver=="function"?new MutationObserver(()=>G.apply()):null;ee!==null&&(ee.observe(document.body,{attributes:!0,attributeFilter:["style","data-ds-dark-theme"]}),ee.observe(document.documentElement,{attributes:!0,attributeFilter:["style","class"]}),ee.observe(document.head,{childList:!0,subtree:!0,characterData:!0}));let ce=()=>{let Ne=o.getSnapshot(),we=Ne.ready?Ne.prefs??{}:a,Ve=$n(),ft=Ve[we.theme]?we.theme:"deepseek",Nt=So(we.accent)?we.accent:void 0,ht=we.motion==="quiet"||we.motion==="lively"?we.motion:"normal",Ct=Sr(we),bt=Ao(we),st=Nr(we),dt=Cr(we);document.body.dataset.btMotion=ht,document.body.dataset.btLayout=Ct,document.body.dataset.btEffects=bt,document.body.style.setProperty("--bt-msg-w",String(st/100)),document.body.style.setProperty("--bt-flat-w",String(dt/100));let At=`${ft}|${Nt??""}|${ht}|${Ct}|${bt}|${st}|${dt}|${kn.getSnapshot()}`;if(At===v)return;v=At,d.textContent=Io(Ve[ft],Nt),O=Ve[ft],G.apply();let gn=E;if(E=e.theme.overrideTokens("dsh-godbot",yr(Ve[ft])),typeof gn=="function"&&gn(),Ne.ready)try{localStorage.setItem(n,JSON.stringify({theme:we.theme,accent:we.accent,motion:we.motion,layout:we.layout,effects:we.effects,width:we.width,flatWidth:we.flatWidth,thinking:we.thinking,defaultBotModel:we.defaultBotModel,enterToSend:we.enterToSend}))}catch{}};ce();let Q=o.subscribe(ce),Se=kn.subscribe(ce);return()=>{Q(),Se(),K(),ee?.disconnect(),G.clear();try{typeof E=="function"&&E()}finally{delete document.body.dataset.btMotion,delete document.body.dataset.btLayout,delete document.body.dataset.btEffects,document.body.style.removeProperty("--bt-msg-w"),document.body.style.removeProperty("--bt-flat-w"),d.remove()}}};e.effect(()=>{let d={registerShape:xr,registerTheme:kr,themes:()=>Object.keys($n()),shapes:()=>Object.keys(cr)},v=Array.isArray(window.godbotQueue)?window.godbotQueue:[];window.godbot=d,window.godbotQueue={push:E=>{try{E(d)}catch(O){console.warn("[Godbot] registration",O),rr("registration",O)}}};for(let E of v)window.godbotQueue.push(E);return()=>{window.godbot===d&&delete window.godbot,delete window.godbotQueue}},"godbot: registry"),e.inject(["shortcuts"],d=>{d.effect(()=>Gs(d.shortcuts),"godbot: settings shortcut")});let Zt;e.inject(["sidebarRight"],d=>{Zt=v=>d.sidebarRight.openResource(`dsh-resource://changes-review/session/${encodeURIComponent(v.sessionId)}/${v.seq}/${v.turn}`),d.effect(()=>()=>{Zt=void 0},"godbot: change review opener")});let St,en=0;e.effect(()=>()=>{en+=1,clearInterval(St)},"godbot: change review timer");let Ln=(d,v=60)=>{Y.openSession(d.sessionId);let E=v,O=setInterval(()=>{if(z()===d.sessionId)try{Zt(d),clearInterval(O);return}catch{}(E-=1)<=0&&(clearInterval(O),Y.notice(w("This window cannot open the change review")))},100);St=O},mt=d=>d.then(async v=>(await H().catch(()=>{}),v)),$=d=>{let v=o.getSnapshot(),E=v.byId[d];if(E!==void 0)return Bt(E);let O=v.roomsById[d];return O===void 0?d:O.sessionId??O.id},fe=d=>{let v=[...o.getSnapshot().agentsById[d]?.sessions??[]];for(let[E,O]of h)O===d&&!v.includes(E)&&v.push(E);return v},Ye=(d,v)=>fe(d).sort((E,O)=>(v.byId[O]?.updatedAt??0)-(v.byId[E]?.updatedAt??0))[0],ot=d=>{let v=o.getSnapshot();return v.byId[d]!==void 0?v.byId[d]:v.roomsById[d]!==void 0?v.roomsById[d]:Object.values(v.byId).find(E=>Bt(E)===d)??Object.values(v.roomsById).find(E=>(E.sessionId??E.id)===d)},et=cc(i,{onSlow:()=>{Promise.resolve(e.sessions.refresh?.()).catch(Ft("refresh sessions"))}});e.effect(()=>()=>et.end(),"Godbot opening timer");let It=d=>{let v=ot(d);et.begin({target:d,id:v?.id??d,name:v?.name??""})},pt=()=>{et.end()},xt=Tc({list:e.sessions.list,refresh:()=>Promise.resolve(e.sessions.refresh?.()).catch(Ft("refresh sessions")),open:d=>{t.active()&&(j=d,e.uiWorkspace.openSession(d))},current:z,begin:It,done:pt}),Pt=t.sessionSelection({current:z,waitMs:aa,onEmpty:d=>{if(!t.active())return;let v=o.getSnapshot(),E=d===void 0?void 0:ot(d),O=E===void 0?void 0:v.byId[E.id];if(O!==void 0){Y.landOn(O.id,{botId:O.id,sessionId:d}).catch(Ft("recover empty Bot view"));return}let G=E?.id??v.mainBotId;G&&Y.landOn(G).catch(Ft("recover empty Bot view"))}});e.effect(()=>()=>Pt.dispose(),"Godbot session selection");let Sa=700,uu=3e3,pu=15*6e4,bn=new Map,bu=(d,v)=>{bn.get(d)?.stop();let E=Date.now(),O=`new-session:${d}`;et.begin({target:O,id:d,name:o.getSnapshot().byId[d]?.name??"",note:"new-session"});let G=!1,K,ee=()=>{},ce=()=>{G||(G=!0,ee(),clearTimeout(K),bn.get(d)?.stop===ce&&bn.delete(d),i.getSnapshot().pendingOpen?.target===O&&et.end())},Q=()=>{if(G)return;let Ne=o.getSnapshot(),we=Ne.byId[d],Ve=z(),ft=Ve!==void 0&&(Ne.byId[Ve]!==void 0?Ne.byId[Ve].id!==d:Ne.roomsById[Ve]!==void 0||Ne.agentOf[Ve]!==void 0);if(we===void 0||ft)return ce();let Nt=Bt(we);if(Nt!==v){ce(),Ve!==Nt&&Y.openSession(d);return}let ht=Date.now()-E;(Ne.newSessions?.[d]!=="opening"&&ht>uu||ht>pu)&&(ce(),z()===void 0&&Y.landOn(d).catch(Ft("recover Bot view")))},Se=()=>{G||H().catch(()=>{}).finally(()=>{Q(),G||(K=setTimeout(Se,Sa))})};return bn.set(d,{stop:ce}),ee=o.subscribe(Q),K=setTimeout(Se,Sa),{stop:ce}},Na=d=>{let v=i.getSnapshot();if(v.details===null)return!1;let E=m.getSnapshot();return Nn({viewport:E.viewport,sidebarWidth:E.sidebarWidth,pref:p.getSnapshot(),drawer:v.leftDrawer,panel:{view:d??v.view,yielded:v.panelYield===!0}}).panel==="folded"},mo=d=>d.panelYield===!0||Na("browser"),Ca=()=>{let d=o.getSnapshot();if(!t.active()||!d.ready||!d.mainBotId)return;let v=z(),E=t.home(d,v);E&&E!==v&&Y.openSession(E),t.openInitialSettings(Y)},Ta=()=>{if(o.getSnapshot().ready)Ca();else{let d=o.subscribe(()=>{o.getSnapshot().ready&&(d(),Ca())})}},Y={godbot:t,refreshRoster:()=>L(),async readModelList(d,v){if(d){let K=await Ce("local-agent-models",{route:d,fresh:!0},void 0,{quiet:!0});if(!v())return;let ee=o.getSnapshot().models.find(ce=>ce.provider===d)?.providerName??d;return L(),{models:K.map(ce=>({...ce,ref:`${d}/${ce.id}`,provider:d,providerName:ee,input:ce.input??ce.inputModalities}))}}let E=await Ce("models",{includeModels:!0},void 0,{quiet:!0});if(!v())return;if(Array.isArray(E?.models))return L(),E;await H();let{models:O,defaultModel:G}=o.getSnapshot();return{models:O,defaultModel:G}},holdDraftAttachments:(d,v)=>Xt.sync(d,v),...wr({call:Ce,after:mt,partFor:$,roster:o,ui:i,live:ue,cards:Xe,heldCards:Me,turnClock:Ze,panelFolded:Na,locationRoute:t.locationRoute}),openPart:(d,v)=>{let E=o.getSnapshot().byId[d],O=(E===void 0?void 0:qr(E,v)?.head)??v;return Pt.open(O,xt,()=>mt(Ce("bot-open-part",{botId:d,sessionId:O})))},forkPart:async(d,v,E)=>{let O=await mt(Ce("bot-fork-part",{botId:d,sessionId:v,mode:E}));return O?.sessionId&&O.sourceSessionId===v&&$(d)===O.sessionId&&Y.openSession(d),O},newPart:async d=>{let v=bu(d,$(d));try{let E=await mt(Ce("bot-new-part",{botId:d}));return E!==!0&&v.stop(),E}catch(E){throw v.stop(),E}},openChanges:async d=>{if(d===null||typeof d!="object"||typeof d.sessionId!="string"||!Number.isInteger(d.seq)||!Number.isInteger(d.turn))return;let v=++en;clearInterval(St);let E=!1;try{E=await Ce("changes-check",{sessionId:d.sessionId,seq:d.seq})===!0}catch{E=!1}if(v!==en)return;if(!E){Y.notice(w("These changes are no longer available"));return}let O=e.get("workspaceReview");if(O!==void 0){O.set(d);return}if(Zt===void 0){Y.notice(w("This window cannot open the change review"));return}Ln(d)},learningAnswer:(d,v)=>mt(Ce("learning-answer",{id:d,approve:v})),isAgentSession:d=>I(d),openSession:d=>{if(i.getSnapshot().workBoard&&Y.closeWorkBoard({fromHistory:!!t.locationRoute}),t.locationRoute&&Y.closeSettings({fromHistory:!0}),I(d))return Y.openAgentSession(d);i.set(v=>v.newChat||v.exchange||v.menu||v.palette||v.groupSearch?{...v,newChat:null,exchange:null,menu:null,palette:null,groupSearch:null}:v),U(!1),Pt.open($(d),xt)},openWorkSession:d=>{if(Y.closeWorkBoard({fromHistory:!!t.locationRoute}),d.roomId&&d.botId&&d.sessionId&&Number.isSafeInteger(d.turnId)){Y.openSession(d.roomId),Y.showMemberWork(d.roomId,d.botId,{sessionId:d.sessionId,turn:d.turnId});return}if(d.botId&&d.sessionId)return Y.openPart(d.botId,d.sessionId);let v=d.sessionId??$(d.roomId);U(!1),Pt.open(v,xt)},openAgentSession:d=>{i.set(v=>({...v,newChat:null,exchange:null,menu:null,palette:null,groupSearch:null,details:null,view:"details",renaming:!1,tab:null})),U(!0),Pt.open(d,xt)},addAgent:async()=>{let d=await mt(Ce("add-agent"));return d?.sessions?.[0]!==void 0&&Y.openAgentSession(d.sessions[0]),d},openAgent:d=>{if(o.getSnapshot().agentsById[d]===void 0)return;let E=e.sessions.list.getSnapshot(),O=Ye(d,E);if(O===void 0)return Y.newAgentSession(d);Y.openAgentSession(O)},newAgentSession:async d=>{if(o.getSnapshot().agentsById[d]!==void 0)return Pc(k,d,async()=>{let E=e.sessions.list.getSnapshot(),O=Ye(d,E),G=y.get(d);G!==void 0&&E.byId[G]!==void 0&&y.delete(d);let K=Oc(E,O,G);if(K!==void 0)return Y.openAgentSession(K),K;let{sessionId:ee}=await mt(Ce("agent-session",{agentId:d,workspaceId:A(O)}));return e.sessions.list.getSnapshot().byId[ee]===void 0&&y.set(d,ee),Y.openAgentSession(ee),ee})},archiveAgentSession:async(d,v)=>{await mt(Ce("agent-archive",{agentId:d,sessionId:v}));let E=e.sessions.list.getSnapshot();if(Object.values(E.byId??{}).find(K=>(K?.retainedBy?.mainView??0)>0)?.id!==v)return;(o.getSnapshot().agentsById[d]?.sessions??[]).length>0?Y.openAgent(d):o.getSnapshot().mainBotId&&Y.openSession(o.getSnapshot().mainBotId)},renameAgentSession:(d,v,E)=>mt(Ce("agent-rename",{agentId:d,sessionId:v,title:E})),beginAgentRename:d=>i.set(v=>({...v,renameAgent:d})),endAgentRename:()=>i.set(d=>d.renameAgent?{...d,renameAgent:null}:d),removeAgent:async d=>{let v=fe(d),E=await mt(Ce("remove-agent",{agentId:d})),O=e.sessions.list.getSnapshot(),G=Object.values(O.byId??{}).find(K=>(K?.retainedBy?.mainView??0)>0)?.id;return G!==void 0&&v.includes(G)&&o.getSnapshot().mainBotId&&Y.openSession(o.getSnapshot().mainBotId),E},landOn:async(d,v,E)=>{if(bn.size>0)return;let O=()=>E===void 0||E===Hs(e.sessions.list.getSnapshot());if(O())return Pt.recover(()=>{if(!t.active()||!O())return;let G=v?o.getSnapshot().byId[v.botId]:void 0;U(!1),xt(G&&Bt(G)!==v.sessionId?Bt(G):$(d))},v?()=>H().catch(()=>{}):void 0)},selectPanel:d=>{e.layout.selectPanel(d)},toggleSidebar:()=>{e.layout.toggleSidebar()},setSidebarPref:d=>{let v=d==="rail"||d==="hidden"?d:"open";u={...u,pref:v,...v==="hidden"?{}:{shown:v}},Ro(u),p.set(v)},toggleLeftHidden:()=>{i.set(d=>d.leftDrawer||d.panelYield?{...d,leftDrawer:!1,panelYield:!1}:d),Y.setSidebarPref(_r(p.getSnapshot(),u.shown))},setSidebarWidth:d=>{u={...u,width:d},Ro(u),m.set(v=>v.sidebarWidth===d?v:{...v,sidebarWidth:d})},setLeftDrawer:d=>i.set(v=>v.leftDrawer===d?v:{...v,leftDrawer:d}),setPanelYield:d=>i.set(v=>v.panelYield===d?v:{...v,panelYield:d}),surfaceMode:()=>g.getSnapshot().mode,setSurface:d=>{if(d==="agent")return t.back();d==="bot"&&Ta()},markUnread:d=>C(d,!0),beginVisit:d=>{let v=o.getSnapshot().byId[d]??o.getSnapshot().roomsById[d],E=c[te(d)]??(v?.createdBy&&Number.isFinite(v.createdAt)?v.createdAt:null);i.set(O=>({...O,visits:{...O.visits,[d]:{seen:E,entered:Date.now()}}}))},endVisit:d=>{J([d]),i.set(v=>{if(!(d in(v.visits??{})))return v;let E={...v.visits};return delete E[d],{...v,visits:E}})},toggleReaction:(d,v,E)=>{let O=s.update(G=>$i(G,d,v,E),i.getSnapshot().reactions);i.set(G=>({...G,reactions:O}))},clearUnread:d=>C(d,!1)};qe&&Object.assign(Y,{openBrowser:d=>{let v=o.getSnapshot().byId[d];v&&(qe.ensureTabs(v.id),qe.tabs.getSnapshot()[v.id]?.active==null&&qe.openTab(v.id),i.set(E=>({...E,details:d,view:"browser",renaming:!1,tab:null,panelYield:mo(E)})))},browserNewTab:d=>{let v=o.getSnapshot().byId[d];if(!v)return null;qe.ensureTabs(v.id);let E=qe.openTab(v.id);return i.set(O=>({...O,details:d,view:"browser",renaming:!1,tab:null,panelYield:mo(O)})),E},browserPick:(d,v)=>{let E=o.getSnapshot().byId[d];E&&(qe.activate(E.id,v),i.set(O=>({...O,details:d,view:"browser",panelYield:mo(O)})))},browserEnsure:d=>qe.ensureTabs(d),browserCloseTab:(d,v)=>qe.closeTab(d,v),browserActivate:(d,v)=>qe.activate(d,v),browserShow:(d,v)=>qe.show(d,v),browserNavigate:(d,v)=>qe.navigate(d,v),browserCommand:(d,v)=>qe.command(d,v),browserFocus:d=>qe.focus(d),browserTakeover:Re.views?async d=>{let v=await Ce("browser-takeover",{botId:d});return await Re.views.hold(d,!0),v}:void 0,browserStop:Re.views?async d=>{let v=await Ce("browser-stop",{botId:d});return await Re.views.hold(d,!0),v}:void 0,browserGiveBack:Re.views?async(d,v={})=>{let E=await Ce("browser-give-back",{botId:d,...v});return await Re.views.hold(d,!1),E}:void 0,browserImport:typeof Re.importSources=="function"?{sources:()=>Re.importSources(),pick:()=>Re.importPick(),live:(d,v)=>Re.importLive(d,v),apply:(d,v)=>Re.importApply(`bot:${d}`,v),cancel:d=>Re.importCancel(d)}:null}),Y.signInEntry=()=>e.slots.entries?.("settings.models.sign-in")?.[0]??null,Y.canSignIn=()=>!!Y.signInEntry(),Y.signIn=()=>i.set(d=>({...d,signIn:(d.signIn??0)+1})),Y.closeSignIn=()=>i.set(d=>({...d,signIn:null})),Y.accountT=()=>e.get("locale").bind("settings.account"),Y.hasPlugins=()=>e.get("pluginNavigation")!==void 0,Y.openPlugins=()=>e.get("pluginNavigation")?.openList(),Y.speech=()=>e.get("remote.speech")??void 0,Y.openHarnessOnboarding=d=>x?.openOnboarding(d),Y.voiceSetup=d=>{let v=e.get("pluginNavigation");if(v!==void 0)return{navigate:()=>v.openBundle(jl)};let E=e.get("remote.speech");return E===void 0||d===void 0?null:{prepare:()=>$l(E,d)}},Y.closingReply=(d,v)=>{try{let E=e.sessions.binding(d);return E===void 0?null:Wl(e.uiConversation.binding(E).target("chat").getSnapshot(),v)}catch{return null}},Y.seatAccount=d=>i.set(v=>v.accountSeated===d?v:{...v,accountSeated:d}),Y.installUpdate=async()=>{let d=await Ce("update-install");W.set(v=>({...v,...d})),De()},Y.installDshUpdate=async()=>{let d=await Ce("dsh-update-install");W.set(v=>({...v,dsh:d})),De()};let Ea=async(d,v)=>{if(!W.getSnapshot().restartSubmitting){W.set(E=>({...E,restartSubmitting:!0,restartError:void 0}));try{let E=await Ce(d,v);W.set(O=>({...O,restart:E}))}catch(E){W.set(O=>({...O,restartError:E.message}))}finally{W.set(E=>({...E,restartSubmitting:!1})),De()}}};Y.restartDsh=(d="when-idle",v=!1)=>Ea("update-restart",v?{mode:d,interrupt:v}:{mode:d}),Y.cancelDshRestart=()=>Ea("update-restart-cancel"),Y.openAppUpdates=async d=>{let v=await $e?.status?.();v&&W.set(E=>({...E,app:v})),Do(v?.version,d)&&await $e.open()},Y.exportMigrationReadings=()=>Ce("migration-readings"),Y.migrationPreviewStatus=d=>Ce("migration-preview-status",void 0,d,{quiet:!0}),Y.startMigrationPreview=()=>Ce("migration-preview-start"),Y.stopMigrationPreview=()=>Ce("migration-preview-stop"),Y.setUpdateMode=async d=>{let v=await Ce("update-settings",{mode:d});W.set(E=>({...E,...v})),De()},Y.checkUpdate=async()=>{let d=await Ce("update-check",{fresh:!0});ze(d),De()},Y.checkOwnApp=async()=>{await ge?.check?.()},Y.installOwnApp=async()=>{await ge?.install?.()},Y.openOwnApp=async()=>{await ge?.open?.()};let gu=qe?.pages??at({}),mu=qe?.tabs??at({}),fu=qe?.holds??at({}),_t=Ht();typeof _t?.computer=="function"&&e.effect(()=>{let d=E=>o.getSnapshot().byId[E]?.name??"a Bot",v=()=>{let E=Be.getSnapshot(),O=ee=>d(ee),G=ee=>yn(o.getSnapshot().byId[ee]),K=(E.leases??[]).map(ee=>({botId:ee.botId,name:O(ee.botId),app:ee.kind==="foreground"?w("In the foreground"):ee.appName,label:ee.kind==="foreground"?w("{name} \xB7 foreground",{name:O(ee.botId)}):`${O(ee.botId)} \xB7 ${ee.appName}`,color:G(ee.botId).color,avatar:G(ee.botId).image}));for(let[ee,ce]of Object.entries(E.bots??{}))ce.waitingFor==="user-idle"&&K.push({botId:ee,waiting:!0,name:O(ee),app:w("waits for the computer"),label:w("{name} waits for the computer",{name:O(ee)}),color:G(ee).color,avatar:G(ee).image});_t.computer({rows:K,labels:{stop:w("Stop"),stopAll:w("Stop all"),letGo:w("Let it continue")}})};return v(),Be.subscribe(v)},"godbot: computer indicator"),typeof _t?.computerCursor=="function"&&e.effect(()=>{let d=!1,v=O=>new Promise(G=>setTimeout(G,O));return(async()=>{let O=0;for(;!d;){if(o.getSnapshot().computer?.enabled!==!0){await v(2e3);continue}try{let G=await Ce("computer-cursor-wait",{after:O});for(let K of G?.events??[])Number.isFinite(K.seq)&&K.seq>O&&(O=K.seq),!(Number.isFinite(K.t)&&Number.isFinite(G?.now)&&G.now-K.t>3e3)&&_t.computerCursor({...K,color:yn(o.getSnapshot().byId[K.botId]).color,avatar:yn(o.getSnapshot().byId[K.botId]).image})}catch{await v(2e3)}}})(),()=>{d=!0}},"godbot: computer cursor"),typeof _t?.idleSeconds=="function"&&e.effect(()=>{let v=setInterval(()=>{let E=o.getSnapshot();E.computer?.enabled===!0&&Ic(Be.getSnapshot(),E.computer)&&Promise.resolve(_t.idleSeconds()).then(O=>{Number.isFinite(O)&&Ce("computer-user-active",{idleSeconds:O}).catch(()=>{})}).catch(()=>{})},2e3);return()=>{clearInterval(v)}},"godbot: computer user active"),typeof _t?.onComputerAction=="function"&&_t.onComputerAction(({kind:d,botId:v})=>{d==="stop"?Y.computerStop(v):d==="stopall"?Y.computerStop(null,!0):d==="letgo"&&Y.computerAllowForeground(v)});let ke=()=>({actions:Y,hooks:{roster:o,ui:i,activity:ae,work:le,memoryNews:xe,registry:kn,turnClock:Ze,live:ue,computer:Be,cards:Xe,heldCards:Me,browserPages:gu,browserTabs:mu,browserHolds:fu,surface:g,update:W,frame:m,sidebarPref:p,settingsShellHeld:b}}),hu=typeof e.uiConversation.userText?.register=="function";e.effect(()=>Vi(e,{roster:o,actions:Y}),"godbot: bot command actions"),e.effect(()=>{let d=Mt(_l,"settings-shell");return x=Dl(e,{face:ke,actions:Y,ui:i,held:b}),()=>{x?.dispose(),x=null,d()}},"godbot: settings shell");let vu=d=>({...ke(),updateQueue:async(v,E)=>await e.sessions.binding(d)?.session?.updateQueue(v,E)??{ok:!1},loadImage:v=>e.uiConversation.imageUrl(d,v)});e.effect(()=>Cc({work:le,roster:o,shownSession:()=>Object.values(e.sessions.list.getSnapshot().byId??{}).find(d=>(d?.retainedBy?.mainView??0)>0)?.id,openSession:d=>Y.openSession(d)}),"godbot: approval notifications");let fo=d=>{let v=e.sessions.binding(d);if(v===void 0)throw new Error(`godbot: unknown session "${d}"`);let E=e.uiConversation.binding(v).target("chat");return{...ke(),fileMentions:Yl(e,d),keyedHooks:{turnSteps:O=>{let G=E.getSnapshot();if(G===void 0)throw new Error("godbot: Chat target is unavailable");return G.nodes.turnDataSource(Number(O),"assistant-step")},turnUsers:O=>E.getSnapshot().nodes.turnDataSource(Number(O),"user"),turnSteering:O=>E.getSnapshot().nodes.turnDataSource(Number(O),"steering"),turnTriggers:O=>E.getSnapshot().nodes.turnDataSource(Number(O),"turn-trigger"),turnTools:O=>E.getSnapshot().nodes.turnDataSource(Number(O),"tool-call"),turnContext:O=>{let G=E.getSnapshot();if(G===void 0)throw new Error("godbot: Chat target is unavailable");return G.nodes.turnDataSource(Number(O),"context")}}}};Y.turnFacts=d=>{try{let v=e.sessions.binding(d);if(v===void 0)return{turns:void 0,openTurn:void 0};let E=e.uiConversation.binding(v);return{turns:E.target("chat").getSnapshot()?.timeline?.turns,openTurn:E.openTurn.getSnapshot()}}catch{return{turns:void 0,openTurn:void 0}}},Y.watchTurns=(d,v)=>{try{let E=e.sessions.binding(d);if(E===void 0)return()=>{};let O=e.uiConversation.binding(E),G=O.target("chat").subscribe(v),K=O.openTurn.subscribe(v);return()=>{G(),K()}}catch{return()=>{}}},Y.steerQueued=async d=>{let v=e.sessions.binding(d)?.session;v!==void 0&&await fi(v)==="failed"&&Y.reportError(new Error(w("Couldn\u2019t steer the queued messages. Try again.")),"steer-queue")},Y.canOpenTerminal=()=>e.get("sidebarRight")!==void 0&&e.get("sidebarRightTabs")?.get("terminal")!==void 0,Y.newTerminal=()=>{Y.closePanel();try{e.get("sidebarRight")?.openTab("terminal")}catch(d){Y.reportError(d,"right-sidebar")}},Y.canOpenFiles=()=>e.get("sidebarRight")!==void 0&&e.get("sidebarRightTabs")?.get("files")!==void 0,Y.openFiles=()=>{Y.closePanel();try{e.get("sidebarRight")?.openTab("files")}catch(d){Y.reportError(d,"right-sidebar")}},e.effect(()=>{let d=e.get("sidebarRight");if(!d)return;let v=eo(document),E=Sc(Q=>setTimeout(Q,400)),O=()=>{try{d.isExpanded()&&d.toggleExpanded()}catch(Q){Y.reportError(Q,"right-sidebar")}},G=new MutationObserver(()=>{let Q=eo(document),Se=Q&&!v;v=Q;let Ne=Se?kc(i.getSnapshot().details!==null,E.pending):null;Ne==="close-drawer"?Y.closePanel():Ne==="collapse-column"&&O()});G.observe(document.documentElement,{subtree:!0,attributes:!0,attributeFilter:yc});let K=d.mounted.subscribe(()=>E.moved()),ee=i.getSnapshot().details!==null,ce=i.subscribe(()=>{let Q=i.getSnapshot().details!==null;Q&&!ee&&xc(eo(document))==="collapse-column"&&O(),ee=Q});return()=>{G.disconnect(),K(),ce()}},"godbot: one right panel");let Ge=-100,pe=(d,v,E)=>e.slots.inject(d,()=>e.slots.register({name:d,...v,...v.priority===void 0?{}:{priority:dn(e.slots.entries(d),v)}},E)),wu=()=>e.slots.inject("conversation.session.header",()=>Hl(e.slots,ke,bi,Ge)),On=null,yu=()=>{let d=e.inject(["inputTriggers"],v=>{v.effect(()=>{let E=v.inputTriggers,O=ee=>{let ce=e.sessions.binding(ee);return ce===void 0?void 0:E.sessionOf(ce.ctx)},G=ee=>O(ee)?.launcher.getSnapshot()===zo,K=[...ki({roster:o,sessions:e.sessions,launched:G,iconFor:yi(o)}).map(ee=>E.registerSource(ee)),t.installSlash(E,o,Y,O),E.registerSource(Si({roster:o,actions:Y}))];return On={controllerOf:O},()=>{On=null;for(let ee of K)ee()}},"godbot: @ menu")});return()=>d.dispose()};Y.canReferenceChat=()=>On!==null,Y.referenceChat=(d,v)=>{let E=On?.controllerOf(d);E===void 0||v===void 0||E.toggleSource(zo,{trigger:"@",query:"",quoted:!1,position:"inline",span:v})};let xu=()=>{let d=i.getSnapshot().details,v=()=>{let O=i.getSnapshot(),G=m.getSnapshot(),K=O.details!==null&&d===null;d=O.details;let ee=Nn({viewport:G.viewport,sidebarWidth:G.sidebarWidth,pref:p.getSnapshot(),drawer:O.leftDrawer===!0,panel:O.details===null?null:{view:O.view,yielded:!1}});O.details===null?O.panelYield&&Y.setPanelYield(!1):!O.panelYield&&K&&ee.panel==="folded"?Y.setPanelYield(!0):O.panelYield&&ee.panel==="shown"&&Y.setPanelYield(!1),O.leftDrawer===!0&&ee.left!=="drawer"&&Y.setLeftDrawer(!1)},E=[i.subscribe(v),m.subscribe(v),p.subscribe(v)];return()=>{for(let O of E)O()}},ho=0;Y.holdSettingsLook=()=>{if(ho>0)return()=>{};let d=()=>{let ee=o.getSnapshot();document.body.dataset.btEffects=Ao(ee.ready?ee.prefs??{}:a)};d();let v=o.getSnapshot(),E=v.ready?v.prefs??{}:a,O=$n(),G=O[E.theme]??O.deepseek,K=[o.subscribe(d),...ra.map(([ee,ce])=>Mt(Lo(ee),`settings-${ce}`)),Mt(Lo(Io(G,So(E.accent)?E.accent:void 0)),"settings-theme")];return()=>{delete document.body.dataset.btEffects;for(let ee of K)ee()}};let ku=()=>[()=>(ho+=1,()=>{ho-=1}),...ra.map(([d,v])=>()=>Mt(d,v)),()=>qs(m),()=>xu(),()=>go(),()=>pe("sidebar.workspaces",{priority:Ge,inject:ke},_o),()=>pe("sidebar.brand.mark",{priority:Ge},Qs),()=>pe("sidebar.brand.name",{priority:Ge},Xs),()=>pe("sidebar.footer.action",{id:"bot-account",order:-200,inject:ke},Ks),()=>pe("settings.trigger",{priority:Ge},Ws),()=>pe("settings.launcher",{priority:Ge,inject:ke},Vs),()=>pe("shell.overlay",{id:"bot-computer",order:40,inject:ke},es),()=>pe("shell.overlay",{id:"bot",order:50,inject:ke},gc),()=>pe("shell.overlay",{id:"bot-signin",order:55,inject:ke},ps),()=>pe("shell.overlay",{id:"bot-toast",order:60,inject:ke},$s)],Su=()=>[...Fc.map(([d,v])=>()=>Mt(d,v)),Xa,()=>bo(),()=>yu(),wu,()=>pe("conversation.chat.text-interaction",{key:"quote",priority:Ge,locale:"messageQuotes",inject:ke},Mc),()=>pe("conversation.chat.node",{key:"assistant-step",priority:Ge,locale:"chat",inject:fo},Ls),()=>pe("conversation.chat.node",{key:"turn-trigger",priority:Ge,locale:"chat",inject:ke},Os),()=>pe("conversation.chat.node",{key:"tool-call",priority:Ge,locale:"chat",inject:fo},Ds),()=>pe("conversation.chat.node",{key:"turn-process",priority:Ge,locale:"chat",inject:fo},Ps),()=>pe("conversation.chat.node",{key:"turn-error",priority:Ge,locale:"chat",inject:ke},Ci),()=>pe("conversation.chat.turnTail",{id:"bot-turn-separators",order:1e3,inject:ke},Ms),()=>pe("conversation.chat.turnTail",{id:"bot-btw",order:800,priority:Ge,inject:ke},Cs),()=>pe("conversation.chat.turnTail",{id:"bot-learning",order:850,priority:Ge,inject:ke},qi),()=>e.slots.inject("deliverables.file.actions",()=>e.slots.register({name:"deliverables.file.actions",id:"bot-file-save",locale:"chat"},Jl)),()=>pe("conversation.chat.node",{key:"question-reply",priority:Ge,locale:"chat"},as),()=>pe("conversation.chat.node",{key:"compaction",priority:Ge,locale:"chat"},Vr),()=>pe("conversation.chat.node",{key:"context",priority:Ge,locale:"chat",inject:ke},Bs),...Ts(hu)?[()=>Es(e.slots,()=>{let d=["user","steering"].map(v=>pe("conversation.chat.node",{key:v,priority:Ge,locale:"chat",inject:ke},As));return()=>{for(let v of d)v()}})]:[],...typeof e.uiConversation.userText?.register=="function"?[()=>Nc(e.uiConversation.userText,o),()=>pe("conversation.user.text.node",{key:to,inject:ke},Is)]:[],()=>pe("conversation.input.permission",{priority:Ge},sn),()=>pe("conversation.input.plan",{priority:Ge},sn),()=>pe("conversation.input.model",{priority:Ge},sn),()=>pe("conversation.composer.dock",{id:"activity",order:0,priority:Ge},sn),()=>pe("conversation.composer.dock",{id:"usage",order:1,priority:Ge},sn),()=>pe("conversation.composer.dock",{id:"btw",order:2,priority:Ge,inject:ke},Ns),()=>pe("conversation.input.left",{id:"bot-paste",order:-110,inject:ke},Zl),()=>pe("conversation.input.left",{id:"bot-plus",order:-100,inject:ke},xi),()=>pe("conversation.input.left",{id:"bot-goal",order:-95,inject:ke},mi),()=>pe("conversation.input.right",{id:"bot-voice",order:100,inject:ke},wi),()=>pe("conversation.composer",{priority:Ge,select:d=>d.pendingInteraction?.kind==="question"?d.pendingInteraction:null},Kr),()=>pe("conversation.input.dock",{id:"bot-paste",order:-130,inject:ke},Xl),()=>pe("conversation.input.dock",{id:"bot-members",order:-120,inject:ke},Oi),()=>pe("conversation.input.dock",{id:"bot-model",order:-110,inject:ke},us),()=>pe("conversation.input.dock",{id:"bot-question",order:-100,inject:ke},Jr),()=>pe("conversation.input.dock",{id:"bot-view",order:-95,inject:ke},os),()=>pe("conversation.input.dock",{id:"bot-secret",order:-90,inject:ke},ss),()=>pe("conversation.input.dock",{id:"bot-connector",order:-89,inject:ke},xs),()=>pe("conversation.input.dock",{id:"bot-mail",order:-88,inject:ke},ks),()=>pe("conversation.input.dock",{id:"bot-handoff",order:-85,inject:ke},Yr),()=>pe("conversation.input.dock",{id:"bot-computer-handoff",order:-84,inject:ke},Zr),()=>pe("conversation.input.dock",{id:"bot-computer-app",order:-83,inject:ke},Xr),()=>pe("conversation.input.dock",{id:"bot-learning",order:850,priority:Ge,inject:ke},Wi),()=>pe("conversation.input.dock",{id:"queue",order:20,priority:Ge,inject:vu},Hi)];e.effect(()=>Mt(Fr+Ys,"return"),"godbot: return styles"),e.effect(()=>Mt(ts,"computer"),"godbot: computer styles"),pe("sidebar.footer.action",{id:"bot-return",order:-300,inject:ke},Js),e.effect(()=>{let d,v=()=>{let G=e.sessions.list.getSnapshot(),K=Object.values(G.byId??{}).find(ht=>(ht?.retainedBy?.mainView??0)>0)?.id,ee=I(K);if(U(ee),ee&&q(),Pt.observe(K),K===d)return;let ce=d;d=K,o.getSnapshot().exchangeTurns[K]?.length&&H().catch(Ft("refresh conversation visibility"));let Q=j!==null&&K===j;if(K!==void 0&&(j=null),Q||K===void 0||g.getSnapshot().mode!=="bot")return;let Se=ce!==void 0?T(ce):void 0;if(Se===void 0)return;let Ne=o.getSnapshot();if(Ne.byId[K]!==void 0||Ne.roomsById[K]!==void 0||T(K)!==void 0)return;let we=G.byId[K];if(we?.origin==="subagent")return;let Ve=we?.parentId??we?.parentSessionId,ft=Ve!==void 0&&T(Ve)===Se;if(we?.blank!==!0&&!ft)return;h.set(K,Se),U(!0),Ce("agent-adopt",{agentId:Se,sessionId:K}).then(()=>H()).catch(ht=>{h.delete(K),console.warn("[Godbot] agent-adopt",ht),v(),Y.reportError(ht,"agent-adopt")});let Nt=A(K);G.byId[ce]?.blank===!0&&Nt!==void 0&&A(ce)!==Nt&&Ce("agent-archive",{agentId:Se,sessionId:ce}).then(()=>H()).catch(()=>{})},E=e.sessions.list.subscribe(v),O=o.subscribe(v);return v(),()=>{E(),O()}},"godbot: agent surface"),e.effect(()=>{let d=Tl({shell:ku,conversation:Su},{onError:(ee,ce)=>Y.reportError(new Error(w("Bot mode could not be set up here: {error}",{error:ce?.message??String(ce)})),"surface")}),v=0,E=0,O=()=>{if(!Qo(g.getSnapshot()).shell)return;let ee=!1,ce=!0;try{ee=e.slots.entries("sidebar.workspaces").some(Q=>Q.component===_o),ce=e.slots.spec?.("sidebar.workspaces")!==void 0}catch{ce=!1}if(!ee){if(!ce){E<20&&(E+=1,v=setTimeout(O,250));return}E>=3||(E+=1,console.warn("[Godbot] sidebar entry missing after shell mount; remounting"),d.remount("shell"),v=setTimeout(O,250))}},G=()=>{d.reconcile(Qo(g.getSnapshot())),clearTimeout(v),E=0,v=setTimeout(O,250)};G(),g.getSnapshot().mode==="bot"&&Ta();let K=g.subscribe(G);return()=>{K(),clearTimeout(v),d.dispose()}},"godbot: surface")}var Kp=new Set(["usage","stats","cost","context","config"]);function sa(e){if(typeof e!="string")return;let t=e.trim().replace(/^\//u,"");return Kp.has(t)?t:void 0}function no(e,t){return(e==="claude"||e==="local-claude-code")&&!!sa(t)}var Jp=new Map([["local-claude-code","claude"],["local-codex-cli","codex"],["local-antigravity","antigravity"],["local-opencode","opencode"]]);function Wc(e,t,n,a){if(typeof e!="string")return;let o=/^\/([\w-]+)$/u.exec(e.trim())?.[1];if(!o)return;let r=/^godbot-slash:([^:]+):/u.exec(t?.rpcId??"")?.[1];if(r&&n&&r!==n)return;let s=Jp.get(r??n??a);if(s&&no(s,o))return{agent:s,command:o}}function Yp(e){return(e?.model??e?.appliedModel)?.split("/")[0]}function Gc(e,t,n,a,o){if(!e||t.status!=="settled")return;let r=t.finalNode?.seq,s;for(let i of[n,a,o])for(let u of i)u.kind==="context"&&u.source?.kind!=="bot"&&u.source?.kind!=="schedule"||u.seq<r&&(!s||u.seq>s.seq)&&(s=u);if(s?.source?.kind!=="user"||s.content?.length!==1||s.content[0].type!=="text")return;let l=t.finalNode?.requestConfig?.provider??t.finalNode?.providerMetadata?.provider,c=Wc(s.content[0].text,s.source,l,Yp(e));return c&&{...c,seq:r,messageId:t.finalNode?.messageId}}function Vc(e,t){if(!t)return e;let n,a,o;return e.map(r=>{if(r.kind==="user")a=r.turn,n=!r.images&&!r.via&&Wc(r.text,void 0,"local-claude-code"),o=void 0;else if(r.kind==="bot"&&n&&Number.isInteger(a)&&r.turn===a){if(((n.command==="context"?/^## Context Usage\s/u.test(r.text)&&/\*\*Model:\*\*\s+claude-/u.test(r.text):/^You are currently using your subscription to power your Claude Code usage\b/iu.test(r.text))||n.command==="config"&&/^Usage: \/config key=value/mu.test(r.text))&&(o={...n,seq:r.seq,partId:r.sessionId}),o&&Number.isInteger(r.seq)&&r.seq===o.seq)return{...r,nativeReport:o}}else r.kind!=="bot"&&(n=void 0);return r})}function Hc(e,t,n){if(!Number.isInteger(t)||!Array.isArray(e))return;let a=e.findLast(r=>r.type==="event"&&r.event.seq===t);if(a?.event.type!=="assistant/message")return;let o=a.event.data?.message;return n&&o?.id!==n||o?.source?.provider!=="local-claude-code"?null:o.source.replayState?.response?.godbotClaudeSessionUsage}var lt=Ae(Le(),1);var oo=String.raw`\d+(?:\.\d+)?`,Xc=String.raw`Current\s+(?:session|week|day|month|hour)(?:\s*\([^()\n]{1,100}\))?`,Qp=new RegExp(String.raw`\b(?=${Xc}\s*:?\s*${oo}%\s+used\b)`,"giu"),Kc=new RegExp(String.raw`^(${Xc})\s*:?\s*(${oo})%\s+used\b(.*)$`,"iu"),ia=/^what['’]s contributing to your usage\?/iu,Zc=String.raw`Last\s+\d+\s*(?:hours?|days?|weeks?|months?|[hdwm])\b`,Xp=new RegExp(String.raw`\b(?=${Zc}\s*[·:])`,"giu"),Zp=new RegExp(String.raw`^(${Zc})(?:\s*[·:]\s*(.*))?$`,"iu"),eb=new RegExp(String.raw`(?:^|\s)(${oo})%\s+(?=[\p{L}/])`,"gu"),ed=new RegExp(String.raw`^(.+?)\s+(${oo})%$`,"u"),Jc=/^You are currently using (?:your subscription|an? API key|API credits)\b/iu,tb={skills:"Skills",subagents:"Subagents",plugins:"Plugins",sessions:"Sessions"};function Yc(e,t,n,a=!1){let o=[...e.matchAll(eb)];if(a||o.splice(1),!o.length){n.push(e);return}let r=e.slice(0,o[0].index).trim();r&&n.push(r);for(let s=0;s<o.length;s++){let l=o[s],c=e.slice(l.index+l[0].length,o[s+1]?.index).trim(),[i,...u]=c.split(/\s+·\s+/u);t.recommendations.push({percent:Number(l[1]),label:i,detail:u.join(" \xB7 ")})}}function Qc(e,t,n){for(let a of e.split(/(?<=%)\s*,\s*/u).map(o=>o.trim()).filter(Boolean)){let o=ed.exec(a);o?t.items.push({label:o[1],percent:Number(o[2])}):/^\+\d+\s+more\b/iu.test(a)?t.more=a:n.push(a)}}function td(e){if(typeof e!="string"||!e.trim())return null;let n=e.trim().replace(/^<local-command-stdout>([\s\S]*)<\/local-command-stdout>$/u,"$1").replace(/\x1b\[[0-9;]*m/gu,"").trim().replace(Qp,`
`).replace(Xp,`
`).replace(/\b(?=What['’]s contributing to your usage\?|Approximate\s*·|Top (?:skills|subagents|plugins|sessions):)/giu,`
`).split(/\r?\n/u).map(s=>s.trim()).filter(Boolean);if(!n.length||!(Jc.test(n[0])||Kc.test(n[0])||ia.test(n[0])))return null;let a={raw:e,headline:"",quota:[],notes:[],periods:[],unparsed:[]},o,r;for(let s of n){let l=Kc.exec(s),c=Zp.exec(s),i=/^Top (skills|subagents|plugins|sessions):\s*(.*)$/iu.exec(s);if(l&&!o){let u=l[3].replace(/^\s*[·,;—-]?\s*/u,""),p=/^resets\b/iu.test(u)?u.replace(/^resets/iu,"Resets"):"";a.quota.push({label:l[1],percent:Number(l[2]),reset:p}),u&&!p&&a.unparsed.push(u)}else if(Jc.test(s)&&!o&&!a.headline)a.headline=s;else if(ia.test(s)){let u=s.replace(ia,"").trim();u&&a.notes.push(u)}else if(/^Approximate\b/iu.test(s)&&!o)a.notes.push(s);else if(c){let u=c[2]??"",p=u.search(/(?:^|\s)\d+(?:\.\d+)?%\s+(?=[\p{L}/])/u);o={label:c[1],totals:(p<0?u:u.slice(0,p)).trim(),recommendations:[],tables:[]},a.periods.push(o),r=void 0,p>=0&&Yc(u.slice(p).trim(),o,a.unparsed,!0)}else i&&o?(r={label:tb[i[1].toLowerCase()],items:[]},o.tables.push(r),Qc(i[2],r,a.unparsed)):o&&/^Top [^:]+:/iu.test(s)?(r=void 0,a.unparsed.push(s)):o&&r&&(ed.test(s)||/^\+\d+ more$/iu.test(s))?Qc(s,r,a.unparsed):o&&/^\d+(?:\.\d+)?%\s/u.test(s)?Yc(s,o,a.unparsed):!o&&/^resets\b/iu.test(s)&&a.quota.length&&!a.quota.at(-1).reset?a.quota.at(-1).reset=s:a.unparsed.push(s)}return a.quota.length||a.periods.length?a:null}var ie=Ae(Le(),1);var nd=`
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
`;var he=Ae(Le(),1),Qt=new Intl.NumberFormat(void 0,{maximumFractionDigits:0}),nb=new Intl.NumberFormat("en-US",{notation:"compact",maximumFractionDigits:1}),ad=new Intl.NumberFormat("en-US",{style:"currency",currency:"USD",maximumFractionDigits:6}),ob=[["messages","Messages"],["sessions","Sessions"],["toolCalls","Tool calls"]],ao=[["inputTokens","Input"],["outputTokens","Output"],["cacheReadTokens","Cache read"],["cacheCreationTokens","Cache write"]],od={missing:"\u8FD9\u53F0\u673A\u5668\u4E0A\u8FD8\u6CA1\u6709 Claude Code \u7684 Stats \u7F13\u5B58\u3002",unsupported:"\u5F53\u524D\u7248\u672C\u7684 Claude Code \u7EDF\u8BA1\u7F13\u5B58\u683C\u5F0F\u6682\u4E0D\u652F\u6301\u3002",empty:"Claude Code \u7684\u7EDF\u8BA1\u7F13\u5B58\u4E2D\u8FD8\u6CA1\u6709\u6D3B\u52A8\u8BB0\u5F55\u3002",unreadable:"\u6682\u65F6\u65E0\u6CD5\u8BFB\u53D6\u8FD9\u53F0\u673A\u5668\u4E0A\u7684 Claude Code \u7EDF\u8BA1\u3002"};function la({title:e,rows:t,rowKey:n,rowLabel:a,columns:o}){let r=o.filter(([s])=>t.some(l=>Number.isFinite(l[s])));return!t.length||!r.length?null:(0,he.createElement)("section",{className:"gb-stats-table-section"},(0,he.createElement)("h4",null,e),(0,he.createElement)("div",{className:"gb-stats-table-scroll",role:"region","aria-label":e,tabIndex:0},(0,he.createElement)("table",{className:"gb-stats-table","aria-label":e,"data-stats-models":n==="name"||void 0},(0,he.createElement)("thead",null,(0,he.createElement)("tr",null,(0,he.createElement)("th",{scope:"col"},a),r.map(([s,l])=>(0,he.createElement)("th",{key:s,scope:"col"},l)))),(0,he.createElement)("tbody",null,t.map(s=>(0,he.createElement)("tr",{key:s[n]},(0,he.createElement)("th",{scope:"row"},s[n]),r.map(([l,c])=>(0,he.createElement)("td",{key:l,"data-label":c},Number.isFinite(s[l])?(l==="costUsd"?ad:Qt).format(s[l]):"\u2014"))))))))}function ca(e){let t=Math.floor(e/6e4);if(e<1e3)return e+" ms";if(t<1)return e/1e3+" s";let n=Math.floor(e/1e3)%60;return t<60?t+"m "+n+"s":Math.floor(t/60)+"h "+t%60+"m"}function rd({metrics:e}){let t=e.filter(([,n])=>n!=null);return t.length?(0,he.createElement)("dl",{className:"gb-stats-metrics"},t.map(([n,a])=>(0,he.createElement)("div",{key:n},(0,he.createElement)("dt",null,n),(0,he.createElement)("dd",null,a)))):null}function sd({session:e}){let t=[["API time",Number.isFinite(e.apiDurationMs)?ca(e.apiDurationMs):null],["Session time",Number.isFinite(e.durationMs)?ca(e.durationMs):null],["Lines added",Number.isFinite(e.linesAdded)?"+"+Qt.format(e.linesAdded):null],["Lines removed",Number.isFinite(e.linesRemoved)?"\u2212"+Qt.format(e.linesRemoved):null],["API-equivalent cost",Number.isFinite(e.totalCostUsd)?ad.format(e.totalCostUsd):null]];return(0,he.createElement)("details",{className:"gb-usage-session"},(0,he.createElement)("summary",null,"Session"),(0,he.createElement)(rd,{metrics:t}),(0,he.createElement)(la,{title:"Model usage \xB7 this session",rows:e.models??[],rowKey:"name",rowLabel:"Model",columns:[...ao,["costUsd","USD"]]}))}function ab({data:e}){let[t,n]=(0,he.useState)(7),a=Date.parse(e.asOf+"T00:00:00Z")-(t-1)*864e5,o=new Date(a).toISOString().slice(0,10),r=e.daily.filter(i=>i.date<=e.asOf&&(t===0||i.date>=o)).sort((i,u)=>u.date.localeCompare(i.date)),l=e.models.length>0&&e.models.every(i=>ao.every(([u])=>Number.isFinite(i[u])))?e.models.reduce((i,u)=>ao.reduce((p,[m])=>p+u[m],i),0):null,c=[["Total tokens \xB7 incl. cache",Number.isSafeInteger(l)?(0,he.createElement)("abbr",{title:Qt.format(l)},nb.format(l)):null],["Total sessions",Number.isFinite(e.totals.sessions)?Qt.format(e.totals.sessions):null],["Total messages",Number.isFinite(e.totals.messages)?Qt.format(e.totals.messages):null],["First session",e.firstSessionDate],["Longest session",[Number.isFinite(e.longest?.durationMs)?ca(e.longest.durationMs):"",Number.isFinite(e.longest?.messages)?Qt.format(e.longest.messages)+" messages":""].filter(Boolean).join(" \xB7 ")||null]];return(0,he.createElement)("div",{className:"gb-stats-content"},(0,he.createElement)("p",{className:"gb-usage-note"},"\u672C\u673A Claude Code \u7F13\u5B58 \xB7 \u7EDF\u8BA1\u622A\u81F3 ",(0,he.createElement)("time",{dateTime:e.asOf},e.asOf)),(0,he.createElement)(rd,{metrics:c}),e.daily.length>0&&(0,he.createElement)("div",{className:"gb-stats-activity"},(0,he.createElement)("div",{role:"group","aria-label":"Daily activity period",className:"gb-usage-periods"},[[7,"Last 7d"],[30,"Last 30d"],[0,"All time"]].map(([i,u])=>(0,he.createElement)("button",{type:"button",key:i,"aria-pressed":i===t,onClick:()=>n(i)},u))),r.length?(0,he.createElement)(la,{title:"Daily activity",rows:r,rowKey:"date",rowLabel:"Date",columns:ob}):(0,he.createElement)("p",{className:"gb-usage-note"},"\u6240\u9009\u65F6\u6BB5\u6CA1\u6709\u8BB0\u5F55\u3002")),(0,he.createElement)(la,{title:"Model tokens \xB7 all time",rows:e.models,rowKey:"name",rowLabel:"Model",columns:ao}))}function id({loadStats:e}){let t=(0,he.useRef)(e);t.current=e;let[n,a]=(0,he.useState)(null),[o,r]=(0,he.useState)(0);return(0,he.useEffect)(()=>{let s=!0;return a(null),Promise.resolve().then(()=>t.current()).then(l=>{s&&a(l??{available:!1,reason:"unreadable"})},()=>{s&&a({available:!1,reason:"unreadable"})}),()=>{s=!1}},[o]),n?n.available?(0,he.createElement)(ab,{data:n}):(0,he.createElement)("div",{className:"gb-stats-error",role:"status"},(0,he.createElement)("p",{className:"gb-usage-note"},od[n.reason]??od.unreadable),(0,he.createElement)("button",{type:"button",onClick:()=>r(s=>s+1)},"\u91CD\u65B0\u8BFB\u53D6")):(0,he.createElement)("p",{className:"gb-usage-note",role:"status"},"\u6B63\u5728\u8BFB\u53D6\u672C\u673A\u6D3B\u52A8\u7EDF\u8BA1\u2026")}function rb({label:e,percent:t,reset:n}){return(0,ie.createElement)("div",{className:"gb-usage-quota"},(0,ie.createElement)("div",{className:"gb-usage-limit"},(0,ie.createElement)("strong",null,e),(0,ie.createElement)("span",{className:"gb-usage-value"},`${t}% used`)),(0,ie.createElement)("meter",{min:0,max:100,value:t,"aria-label":e,"aria-valuetext":`${t}% used`,style:{"--cu-used":Math.max(0,Math.min(100,t))+"%"}}),n&&(0,ie.createElement)("div",{className:"gb-usage-reset"},n))}function sb({label:e,items:t,more:n}){return(0,ie.createElement)("table",{className:"gb-usage-table","aria-label":e},(0,ie.createElement)("thead",null,(0,ie.createElement)("tr",null,(0,ie.createElement)("th",{scope:"col"},e),(0,ie.createElement)("th",{scope:"col"},"% of usage"))),(0,ie.createElement)("tbody",null,...t.map((a,o)=>(0,ie.createElement)("tr",{key:o},(0,ie.createElement)("td",null,a.label),(0,ie.createElement)("td",null,`${a.percent}%`))),n&&(0,ie.createElement)("tr",null,(0,ie.createElement)("td",{colSpan:2,className:"gb-usage-more"},n))))}function ld({id:e,title:t,labels:n,active:a,onSelect:o,className:r}){function s(l,c){let i;if(l.key==="ArrowLeft")i=(c-1+n.length)%n.length;else if(l.key==="ArrowRight")i=(c+1)%n.length;else if(l.key==="Home")i=0;else if(l.key==="End")i=n.length-1;else return;l.preventDefault(),l.stopPropagation(),o(i),l.currentTarget.parentElement.querySelectorAll('[role="tab"]')[i].focus()}return(0,ie.createElement)("div",{className:r,role:"tablist","aria-label":t},n.map((l,c)=>(0,ie.createElement)("button",{type:"button",role:"tab",key:l,id:e+"-tab-"+c,"aria-selected":c===a,"aria-controls":e+"-panel-"+c,tabIndex:c===a?0:-1,onClick:()=>o(c),onKeyDown:i=>s(i,c)},l)))}function ib({periods:e,notes:t}){let n=(0,ie.useId)(),[a,o]=(0,ie.useState)(0),r=Math.min(a,e.length-1),s=e[r];return(0,ie.createElement)("section",{className:"gb-usage-breakdown","aria-labelledby":n+"-heading"},(0,ie.createElement)("h4",{id:n+"-heading"},"What's contributing to your usage?"),t.map((l,c)=>(0,ie.createElement)("p",{className:"gb-usage-note",key:c},l)),(0,ie.createElement)(ld,{id:n,title:"Usage period",labels:e.map(l=>l.label),active:r,onSelect:o,className:"gb-usage-periods"}),e.map((l,c)=>(0,ie.createElement)("div",{role:"tabpanel",key:l.label,id:n+"-panel-"+c,"aria-labelledby":n+"-tab-"+c,className:"gb-usage-period",hidden:c!==r,tabIndex:0},c===r&&[s.totals&&(0,ie.createElement)("p",{className:"gb-usage-totals",key:"totals"},s.totals),s.recommendations.length>0&&(0,ie.createElement)("ul",{className:"gb-usage-advice",key:"advice"},s.recommendations.map((i,u)=>(0,ie.createElement)("li",{key:u},(0,ie.createElement)("span",{className:"gb-usage-share"},`${i.percent}%`),(0,ie.createElement)("span",null,i.label,i.detail&&(0,ie.createElement)("span",{className:"gb-usage-detail"}," \xB7 ",i.detail))))),...s.tables.map((i,u)=>(0,ie.createElement)(sb,{key:"table-"+u,...i}))])))}function lb({usage:e,sessionUsage:t}){return(0,ie.createElement)("div",null,e.headline&&(0,ie.createElement)("p",{className:"gb-usage-note"},e.headline),e.quota.length>0&&(0,ie.createElement)("div",{className:"gb-usage-quotas"},e.quota.map((n,a)=>(0,ie.createElement)(rb,{...n,key:a}))),e.periods.length>0?(0,ie.createElement)(ib,{periods:e.periods,notes:e.notes}):e.notes.map((n,a)=>(0,ie.createElement)("p",{className:"gb-usage-note",key:a},n)),t&&(0,ie.createElement)(sd,{session:t}),(0,ie.createElement)("details",{className:"gb-usage-source"},(0,ie.createElement)("summary",null,"\u67E5\u770B CLI \u539F\u6587"),(0,ie.createElement)("pre",null,e.raw)))}function cd({usage:e,loadStats:t,initialTab:n="usage",sessionUsage:a,rawOutput:o,elementRef:r}){let s=(0,ie.useId)(),[l,c]=(0,ie.useState)(n),i=[...e||o?["Usage"]:[],...t?["Stats"]:[]],u=Math.max(0,i.findIndex(p=>p.toLowerCase()===l));return i.length?(0,ie.createElement)("section",{ref:r,className:"gb-claude-usage","aria-label":"Claude Code "+i[u],"data-native-command":n==="stats"?"claude-stats":"claude-usage"},(0,ie.createElement)("style",null,nd),i.length>1?(0,ie.createElement)(ld,{id:s,title:"Claude Code reports",labels:i,active:u,onSelect:p=>c(i[p].toLowerCase()),className:"gb-usage-nav"}):(0,ie.createElement)("header",{className:"gb-usage-heading"},(0,ie.createElement)("h3",null,i[0])),i.map((p,m)=>(0,ie.createElement)("div",{hidden:m!==u,key:p,...i.length>1?{role:"tabpanel",id:s+"-panel-"+m,"aria-labelledby":s+"-tab-"+m}:{}},u===m&&(p==="Stats"?(0,ie.createElement)(id,{loadStats:t}):e?(0,ie.createElement)(lb,{usage:e,sessionUsage:a}):(0,ie.createElement)("pre",{className:"gb-usage-verbatim"},o))))):null}var cb={code:{copyLabel:"\u590D\u5236",copiedLabel:"\u5DF2\u590D\u5236"},footnotes:"\u811A\u6CE8"},db=`
.gb-cli-report{box-sizing:border-box;width:100%;min-width:0;padding:14px 16px;border:.5px solid var(--bt-line-2,#85859055);border-radius:12px;background:var(--bt-tag-bg,transparent);color:inherit;overflow-wrap:anywhere}
.gb-cli-report header{font:600 13px/1.5 ui-monospace,monospace;margin-bottom:8px}
.gb-cli-report pre{white-space:pre-wrap;font:13px/1.55 ui-monospace,monospace;overflow-wrap:anywhere;max-width:100%;margin:0}
.gb-cli-report [data-markdown-variant]{max-width:100%;overflow:auto}
.gb-cli-report table{font-variant-numeric:tabular-nums}
.gb-cli-report details{font-size:12px;margin-top:12px}
.gb-cli-report summary{cursor:pointer}
`;function ub(e,t,n,a,o){let r=(0,lt.useRef)(t);r.current=t;let[s,l]=(0,lt.useState)(null),c=a&&e===void 0&&!!t&&!!n;return(0,lt.useEffect)(()=>{if(!c)return;let i=!0,u=()=>r.current().then(m=>{i&&l({key:n,value:m})}).catch(()=>{}),p;return o.current&&globalThis.IntersectionObserver?(p=new IntersectionObserver(m=>{!i||!m.some(g=>g.isIntersecting)||(p.disconnect(),u())}),p.observe(o.current)):u(),()=>{i=!1,p?.disconnect()}},[n,c,o]),e===void 0&&s&&s.key===n?s.value:e}function dd({agent:e,command:t,text:n,loadStats:a,sessionUsage:o,loadSession:r,receiptKey:s}){let l=(0,lt.useRef)(null),c=sa(t),i=(0,lt.useMemo)(()=>["usage","stats","cost"].includes(c)&&td(n),[c,n]),u=ub(o,r,s,!!i,l);if(!no(e,t))return null;if(i||c==="stats"&&a)return(0,lt.createElement)(cd,{usage:i,loadStats:a,sessionUsage:u,rawOutput:n,elementRef:l,initialTab:c==="stats"?"stats":"usage"});let p=c==="context"&&/^#{1,3}\s/mu.test(n);return(0,lt.createElement)("section",{className:"gb-cli-report","data-native-command":"claude-"+c,"aria-label":"Claude Code /"+c},(0,lt.createElement)("style",null,db),(0,lt.createElement)("header",null,"Claude Code /"+c),p?(0,lt.createElement)(_a,{text:n,labels:cb,variant:"compact"}):(0,lt.createElement)("pre",null,n),p&&(0,lt.createElement)("details",null,(0,lt.createElement)("summary",null,"\u67E5\u770B\u539F\u59CB\u8F93\u51FA"),(0,lt.createElement)("pre",null,n)))}var tt=Ae(Le(),1);function ud({initial:e,submit:t,close:n}){let[a,o]=(0,tt.useState)(e?.name??""),[r,s]=(0,tt.useState)(e?.command??""),[l,c]=(0,tt.useState)((e?.args??[]).join(" ")),[i,u]=(0,tt.useState)(""),p=()=>{let m={name:a,command:r,args:l.split(/\s+/).filter(Boolean)};t(m).then(()=>n()).catch(g=>u(g?.message??String(g)))};return(0,tt.createElement)("div",{className:"bt-set-form"},(0,tt.createElement)("label",{className:"bt-set-field"},(0,tt.createElement)("span",null,w("Name")),(0,tt.createElement)("input",{className:"bt-input",value:a,autoFocus:!0,onChange:m=>o(m.target.value)})),(0,tt.createElement)("div",{className:"bt-set-form-row"},(0,tt.createElement)("label",{className:"bt-set-field"},(0,tt.createElement)("span",null,w("Command")),(0,tt.createElement)("input",{className:"bt-input bt-la-code-input",value:r,placeholder:"my-agent",spellCheck:!1,onChange:m=>s(m.target.value)})),(0,tt.createElement)("label",{className:"bt-set-field"},(0,tt.createElement)("span",null,w("Arguments")),(0,tt.createElement)("input",{className:"bt-input bt-la-code-input",value:l,placeholder:"acp",spellCheck:!1,onChange:m=>c(m.target.value)}))),i?(0,tt.createElement)("div",{className:"bt-error",role:"alert"},i):null,(0,tt.createElement)("div",{className:"bt-set-actions bt-set-form-foot"},(0,tt.createElement)("button",{type:"button",className:"bt-soft bt-soft-sm",onClick:n},w("Cancel")),(0,tt.createElement)("button",{type:"button",className:"bt-send bt-soft-sm",onClick:p},w("Save"))))}var Te=Ae(Le(),1);var pb=["antigravity","claude","codex","opencode"],un="godbot:sandbox-settings-changed";function bb(e){let[t,n]=(0,Te.useState)(null),[a,o]=(0,Te.useState)("");return(0,Te.useEffect)(()=>{let r=0;async function s(){let l=++r;try{let c=await e.dispatch({action:"provider-accounts"});l===r&&(n(c),o(""))}catch(c){l===r&&o(c.message)}}return s(),window.addEventListener(un,s),()=>{r++,window.removeEventListener(un,s)}},[e]),{catalog:t,error:a}}function da(e,t){return e?.providers.find(n=>n.kind===t)}function gb(e,t,n){return da(e,t)?.accounts.find(a=>a.id===n&&a.available)?.workspaces??[]}function mb({catalog:e,kind:t,accountId:n,onAccount:a,cwd:o,onCwd:r,disabled:s,requireChoice:l=!1}){if(!e?.enabled&&!n)return null;let c=da(e,t);if(!c&&!n)return null;let i=c?.accounts.filter(g=>!g.removed&&g.available||g.id===n)??[],u=i.find(g=>g.id===n),p=u?.workspaces??[];function m(g){let b=g.target.value;a(b);let x=i.find(f=>f.id===b)?.workspaces??[];b&&!x.some(f=>f.hostPath===o)&&r(x[0]?.hostPath??"")}return(0,Te.createElement)("div",{className:"gb-sandbox-fields"},(0,Te.createElement)("label",{className:"gb-field"},(0,Te.createElement)("span",null,"\u8FD0\u884C\u8D26\u53F7"),(0,Te.createElement)("select",{name:"accountProfileId",value:l?"__choose__":n,onChange:m,disabled:s},l&&(0,Te.createElement)("option",{value:"__choose__",disabled:!0},"\u8BF7\u9009\u62E9\u8FD0\u884C\u8D26\u53F7"),!i.some(g=>g.id===null)&&(0,Te.createElement)("option",{value:""},"\u672C\u673A\u9ED8\u8BA4"),n&&!u&&(0,Te.createElement)("option",{value:n},n+"\uFF08\u5F53\u524D\u4E0D\u53EF\u7528\uFF09"),i.map(g=>(0,Te.createElement)("option",{key:g.id??"local",value:g.id??"",disabled:!g.available},(g.name||(g.local?"\u672C\u673A\u9ED8\u8BA4":g.slotName))+(g.removed?"\uFF08\u5DF2\u79FB\u51FA\uFF09":g.id===c.defaultAccountId?"\uFF08\u9996\u9009\uFF09":""))))),n&&(0,Te.createElement)("label",{className:"gb-field"},(0,Te.createElement)("span",null,"\u5BBF\u4E3B\u5171\u4EAB\u76EE\u5F55"),(0,Te.createElement)("select",{name:"sandboxCwd",value:o,onChange:g=>r(g.target.value),disabled:s||!u?.available},!p.some(g=>g.hostPath===o)&&(0,Te.createElement)("option",{value:o},o||"\u8BF7\u9009\u62E9\u76EE\u5F55"),p.map(g=>(0,Te.createElement)("option",{key:g.hostPath,value:g.hostPath},g.hostPath+(g.readOnly?"\uFF08\u53EA\u8BFB\uFF09":"\uFF08\u8BFB\u5199\uFF09"))))),n&&!e?.enabled&&(0,Te.createElement)("p",{role:"status"},"\u8BF7\u5728\u8BBE\u7F6E \u2192 \u6C99\u7BB1\u542F\u7528\u591A\u8D26\u53F7\u540E\u4F7F\u7528\u6B64\u8D26\u53F7\u3002"))}function pd({client:e,subject:t,kind:n,fullTeam:a=!1,disabled:o,onSave:r}){let{catalog:s,error:l}=bb(e),c=t.accountProfileId||"",i=(a?t.workDir:t.cwd)||"",[u,p]=(0,Te.useState)(c),[m,g]=(0,Te.useState)(i),[b,x]=(0,Te.useState)(n??""),[f,h]=(0,Te.useState)(!1),[y,k]=(0,Te.useState)(!1),[I,T]=(0,Te.useState)("");if((0,Te.useEffect)(()=>{p(c),g(i),x(n??""),k(!1),T("")},[t.id,c,i,n]),!s?.enabled&&!c)return l?(0,Te.createElement)("p",{role:"alert",className:"gb-error"},l):null;let P=u!==c||!!(u&&m!==i)||!!(b&&b!==n);function A(U){let q=U.target.value,te=da(s,q),J=q===n?c:te?.defaultAccountId??"";k(q!==n&&te?.defaultAvailable===!1),x(q),p(J),g(q===n?i:gb(s,q,J)[0]?.hostPath||"")}async function j(){h(!0),T("");try{await r({accountProfileId:u||null,...u&&m?{cwd:m}:{},...a&&b?{kind:b}:{}})}catch(U){T(U.message)}finally{h(!1)}}return(0,Te.createElement)("section",{className:"gb-sandbox-binding","aria-label":"\u8FD0\u884C\u73AF\u5883"},(0,Te.createElement)("h3",null,"\u8FD0\u884C\u73AF\u5883"),a&&(0,Te.createElement)("label",{className:"gb-field"},(0,Te.createElement)("span",null,"\u63D0\u4F9B\u5546"),(0,Te.createElement)("select",{value:b,onChange:A,disabled:o||f},!n&&(0,Te.createElement)("option",{value:""},"\u9009\u62E9\u63D0\u4F9B\u5546"),pb.map(U=>(0,Te.createElement)("option",{key:U,value:U},or[U]||U)))),(0,Te.createElement)(mb,{catalog:s,kind:b,accountId:u,requireChoice:y,onAccount:U=>{p(U),k(!1)},cwd:m,onCwd:g,disabled:o||f}),(l||I)&&(0,Te.createElement)("p",{role:"alert",className:"gb-error"},l||I),P&&(0,Te.createElement)("button",{type:"button",className:"bt-soft gb-setting-save",onClick:j,disabled:o||f||y||!!u&&(!s?.enabled||!m)},f?"\u6B63\u5728\u5207\u6362\u2026":t.nativeId||a?"\u5207\u6362\u8FD0\u884C\u73AF\u5883\u5E76\u5F00\u59CB\u65B0\u4F1A\u8BDD":"\u5E94\u7528\u8FD0\u884C\u73AF\u5883"))}var F=Ae(Le(),1);var fb={runtime:"Preparing Lima\u2026",vm:"Starting Ubuntu\u2026",keyring:"Preparing the Antigravity keyring\u2026",cli:"Installing the provider CLI\u2026",checking:"Verifying the sandbox and shared folder\u2026",registering:"Saving the sandbox account\u2026"},ro={pending:"Provisioning sandbox",starting:"Starting sandbox",running:"Sandbox running",stopping:"Stopping sandbox",stopped:"Sandbox stopped",deleting:"Deleting sandbox",failed:"Sandbox operation failed",missing:"Sandbox VM missing",unknown:"Sandbox state unavailable",external:"Externally managed"},hb={start:"Start sandbox",stop:"Stop sandbox",retry:"Retry creation",delete:"Delete sandbox"},gd=new Set(["pending","starting","stopping","deleting"]),so={unsupported:"Automatic sandbox creation is available on macOS 14 or later and on x86-64 or ARM64 Linux hosts.","linux-root":"Run the Godbot host as a regular Linux user to create sandboxes.","linux-tools":"Install QEMU, its EFI firmware, OpenSSH, curl, and tar on the Linux host.","linux-kvm":"Give the Linux user running Godbot access to /dev/kvm, then restart the host.","mac-vz":"This Mac host must support hardware virtualization to use Lima.","lima-home":"The host could not resolve the home folder used for sandbox instances.","lima-missing":"No trusted Lima runtime was found for sandbox inspection.","lima-lifecycle-unavailable":"Eligible registered Lima sandboxes can be stopped. Compatible stopped instances can also start on Apple Silicon. Automatic creation is unavailable.","lima-registration":"Godbot could not verify this sandbox registration against its management directory.","lima-backend":"The sandbox virtualization backend or registered filesystem does not match this host.","lima-status":"Godbot could not read the current sandbox state from Lima."};function vb(e){let[t,n]=(0,F.useState)(null),[a,o]=(0,F.useState)(""),[r,s]=(0,F.useState)(""),[l,c]=(0,F.useState)(!1),[i,u]=(0,F.useState)(0),p=(0,F.useRef)(!1);(0,F.useEffect)(()=>{if(l)return;let b=!0,x=!1,f,h=async()=>{if(clearTimeout(f),!b||x||p.current||document.hidden)return;x=!0;let y=5e3;try{let k=await e.dispatch({action:"sandbox-setup"});if(!b||p.current)return;n(k),o(""),k.sandboxes.some(I=>gd.has(I.status.state))&&(y=1200)}catch(k){b&&!p.current&&o(k.message)}finally{x=!1,b&&!document.hidden&&(f=setTimeout(h,y))}};return document.addEventListener("visibilitychange",h),h(),()=>{b=!1,clearTimeout(f),document.removeEventListener("visibilitychange",h)}},[e,i,l]);let m=t?.accounts.map(b=>b.id).join(",");(0,F.useEffect)(()=>{m!==void 0&&window.dispatchEvent(new Event(un))},[m]);async function g(b,x){if(!p.current){p.current=!0,c(!0),s("");try{let f=await e.dispatch({action:b,...x});return b==="sandbox-settings-set"&&n(h=>({...h,...f})),f}catch(f){s(f.message)}finally{p.current=!1,c(!1),u(f=>f+1)}}}return{view:t,saving:l,problem:r||a,change:g,refresh:()=>u(b=>b+1),clearError:()=>s("")}}var Dt=(e,t,n={})=>(0,F.createElement)("button",{type:"button",className:"bt-soft bt-soft-sm",onClick:t,...n},w(e)),bd=e=>(0,F.createElement)("button",{type:"button",className:"gb-pr-back",onClick:e},(0,F.createElement)(Wa),w("Back to sandboxes")),wb=e=>w(ro[e.state]??ro.unknown),md=e=>(0,F.createElement)("span",{className:"gb-sandbox-status","data-state":e.state},wb(e)),ua=(e,t)=>e.kinds.map(n=>t[n]?.name??n).join(" \xB7 ");function yb({rows:e,byKind:t,inspect:n}){let[a,o]=(0,F.useState)(""),[r,s]=(0,F.useState)(""),l=a.trim().toLowerCase(),c=e.filter(i=>(!r||i.status.state===r)&&(!l||[i.name,i.id,ua(i,t),...i.workspaces.map(u=>u.hostPath)].some(u=>u.toLowerCase().includes(l))));return(0,F.createElement)("section",{className:"gb-pr-section","aria-label":w("Sandbox instances")},e.length?(0,F.createElement)("div",{className:"gb-pr-toolbar"},(0,F.createElement)("input",{type:"search",className:"bt-input",placeholder:w("Search sandboxes"),"aria-label":w("Search sandboxes"),value:a,onChange:i=>o(i.target.value)}),(0,F.createElement)("select",{className:"bt-input",value:r,"aria-label":w("Filter by state"),onChange:i=>s(i.target.value)},(0,F.createElement)("option",{value:""},w("All sandbox states")),Object.entries(ro).map(([i,u])=>(0,F.createElement)("option",{key:i,value:i},w(u))))):null,c.length?(0,F.createElement)("ul",{className:"bt-set-card gb-pr-list"},c.map(i=>(0,F.createElement)("li",{key:i.id,"data-sandbox-id":i.id},(0,F.createElement)("button",{type:"button",className:"gb-pr-row gb-sandbox-row",onClick:()=>n(i.id)},(0,F.createElement)("span",{className:"gb-pr-copy"},(0,F.createElement)("strong",null,i.name),(0,F.createElement)("small",null,ua(i,t)),i.workspaces[0]?(0,F.createElement)("small",{className:"gb-pr-subtitle",title:i.workspaces[0].hostPath},i.workspaces[0].hostPath):null),md(i.status))))):(0,F.createElement)("p",{className:"bt-set-card gb-pr-box gb-pr-muted"},w(e.length?"No matching sandboxes.":"No sandboxes registered yet.")))}function xb({initialKind:e,byKind:t,actions:n,run:a,locked:o,create:r}){let[s,l]=(0,F.useState)(e||""),[c,i]=(0,F.useState)(""),[u,p]=(0,F.useState)(""),m=(0,F.useRef)();return(0,F.createElement)("form",{className:"bt-set-card gb-pr-box gb-sandbox-create",onSubmit:b=>{b.preventDefault();let x=JSON.stringify([s,c,u]);m.current?.key!==x&&(m.current={key:x,id:crypto.randomUUID()}),r({kind:s,folder:c,name:u,requestId:m.current.id})}},(0,F.createElement)("h3",null,w("Create a sandbox")),(0,F.createElement)("label",{className:"gb-pr-copy"},w("Sandbox name"),(0,F.createElement)("input",{className:"bt-input",value:u,maxLength:100,placeholder:w("Optional sandbox name"),disabled:o,onChange:b=>p(b.target.value)})),(0,F.createElement)("label",{className:"gb-pr-copy"},w("Provider"),(0,F.createElement)("select",{className:"bt-input",name:"sandboxProvider",value:s,disabled:o,onChange:b=>l(b.target.value)},(0,F.createElement)("option",{value:"",disabled:!0},w("Choose a sandbox provider")),Object.entries(t).map(([b,x])=>(0,F.createElement)("option",{key:b,value:b},x.name)))),(0,F.createElement)("div",{className:"gb-pr-copy"},w("Shared project folder"),(0,F.createElement)(ei,{value:c,actions:n,run:a,onPick:i,wide:!0,disabled:o,fallbackLabel:w("New sandbox workspace")}),c?(0,F.createElement)("small",null,w("The sandbox can read and write the selected folder.")):null),(0,F.createElement)("p",{className:"gb-pr-muted"},w("The first setup downloads Lima, Ubuntu, and the selected CLI. This can take several minutes.")),(0,F.createElement)("div",{className:"gb-pr-actions"},(0,F.createElement)("button",{type:"submit",className:"bt-send bt-soft-sm",disabled:o||!s},w("Create automatically"))))}function kb({row:e,byKind:t,enabled:n,locked:a,openProvider:o,manage:r}){let{status:s}=e,l=s.message||(s.reason==="interrupted"?w("The host stopped during this operation."):so[s.reason]?w(so[s.reason]):gd.has(s.state)&&s.phase?w(fb[s.phase]??ro[s.state]):null),c=[["Sandbox ID",e.id],["Provider",ua(e,t)],...e.createdAt?[["Sandbox created at",new Date(e.createdAt).toLocaleString()]]:[],...s.updatedAt?[["Last sandbox operation",new Date(s.updatedAt).toLocaleString()]]:[],...e.bindings?[["Bound Bots",String(e.bindings)]]:[]];return(0,F.createElement)("section",{className:"bt-set-card gb-pr-box","data-sandbox-id":e.id},(0,F.createElement)("div",{className:"gb-pr-heading"},(0,F.createElement)("h3",null,e.name),md(s)),l?(0,F.createElement)("p",{className:s.state==="failed"?"bt-danger":"gb-pr-muted",role:s.state==="failed"?"alert":"status"},l):null,(0,F.createElement)("dl",{className:"gb-sandbox-fields"},c.map(([i,u])=>(0,F.createElement)(F.Fragment,{key:i},(0,F.createElement)("dt",null,w(i)),(0,F.createElement)("dd",null,u)))),e.workspaces.map(i=>(0,F.createElement)("div",{key:i.hostPath,className:"gb-pr-copy"},(0,F.createElement)("small",null,w("Shared project folder")," \xB7 ",w(i.readOnly?"Read-only folder":"Read and write")),(0,F.createElement)("code",{className:"gb-pr-path"},i.hostPath))),e.active?(0,F.createElement)("p",{className:"gb-pr-muted"},w("This sandbox is in use.")):null,e.stoppedByUser?(0,F.createElement)("p",{className:"gb-pr-muted"},w("Start this sandbox to use its accounts again.")):null,e.attachmentPending?(0,F.createElement)("p",{className:"gb-pr-muted"},w("Add this sandbox in the provider account list.")):null,e.managed?null:(0,F.createElement)("p",{className:"gb-pr-muted"},w("Use the original runtime to manage this registered sandbox.")),(0,F.createElement)("div",{className:"gb-pr-actions"},e.actions.map(i=>Dt(hb[i],()=>r(i),{key:i,disabled:a,...i==="delete"?{className:"bt-soft bt-soft-sm bt-danger"}:{}})),n&&e.registered?e.kinds.map(i=>t[i]&&Dt(e.kinds.length===1?"Open provider accounts":t[i].name,()=>o(t[i].route),{key:i})):null))}function fd({client:e,builtins:t,actions:n,initialRoute:a,initialInstance:o,readOnly:r,run:s}){let l=Object.fromEntries(t.filter(te=>Object.hasOwn(jn,te.route)).map(te=>[jn[te.route],te])),c=jn[a],[i,u]=(0,F.useState)(o?"detail":c&&!r?"create":"list"),p=o??"",[m,g]=(0,F.useState)(!1),{view:b,saving:x,problem:f,change:h,refresh:y,clearError:k}=vb(e),I=b?.sandboxes.find(te=>te.id===p),T=r||x,P=(te,J="")=>{if(te==="detail")return n.openSettings("sandboxes",{instance:J});if(i==="detail")return n.openSettings("sandboxes");k(),u(te)},A=te=>n.openSettings("local-agents",te),j=w("Enable sandbox accounts"),U=async te=>{let J=await h("sandbox-create",te);J&&P("detail",J.id)},q=async te=>{if(te==="delete"&&!m){g(!0);return}let J=await h("sandbox-manage",{id:p,operation:te,confirmed:m});te==="delete"&&J&&(g(!1),P("list"))};return(0,F.createElement)("div",{className:"gb-providers","data-godbot-sandbox-setup":!0},(0,F.createElement)("style",null,Vn),f?(0,F.createElement)("div",{className:"bt-error",role:"alert"},f):null,b?(0,F.createElement)(F.Fragment,null,(0,F.createElement)("div",{className:"bt-set-card gb-pr-toggle"},(0,F.createElement)("span",{className:"gb-pr-copy"},(0,F.createElement)("strong",null,j),(0,F.createElement)("small",null,w("Run each isolated account in its own environment."))),(0,F.createElement)(rn,{on:b.enabled,label:j,disabled:T||b.creating,onChange:te=>h("sandbox-settings-set",{enabled:te})})),b.registryIssue?(0,F.createElement)("p",{className:"bt-error",role:"alert"},w("Check the sandbox account registry on the host.")):null,b.issue&&b.enabled?(0,F.createElement)("div",{className:"bt-set-card gb-pr-box gb-pr-muted"},(0,F.createElement)("p",null,w(so[b.issue]??so.unsupported)),b.issue==="linux-tools"?(0,F.createElement)("a",{href:"https://lima-vm.io/docs/config/vmtype/qemu/",target:"_blank",rel:"noreferrer"},w("Linux QEMU setup")):null,Dt("Refresh",y)):null,i==="create"&&b.enabled&&b.available?(0,F.createElement)(F.Fragment,null,bd(()=>P("list")),(0,F.createElement)(xb,{initialKind:c,byKind:l,actions:n,run:s,locked:T||b.creating||b.registryIssue,create:U})):i==="detail"?(0,F.createElement)(F.Fragment,null,bd(()=>P("list")),I?(0,F.createElement)(kb,{row:I,byKind:l,enabled:b.enabled,locked:T,openProvider:A,manage:q}):(0,F.createElement)("p",{className:"gb-pr-muted",role:"status"},w("This sandbox is unavailable."))):(0,F.createElement)(F.Fragment,null,(0,F.createElement)("div",{className:"gb-pr-heading"},(0,F.createElement)("h3",null,w("Sandbox instances")),(0,F.createElement)("div",{className:"gb-pr-actions"},Dt("Refresh",y,{disabled:x}),b.enabled&&b.available&&!r?Dt("Create a sandbox",()=>P("create"),{className:"bt-send bt-soft-sm",disabled:b.creating||b.registryIssue||x}):null)),(0,F.createElement)(yb,{rows:b.sandboxes,byKind:l,inspect:te=>P("detail",te)}))):(0,F.createElement)(F.Fragment,null,(0,F.createElement)("p",{className:"gb-pr-muted",role:"status"},w("Loading sandboxes\u2026")),f?Dt("Refresh",y):null),a?(0,F.createElement)("div",{className:"gb-pr-actions"},Dt("Back to provider accounts",()=>A(a))):null,m&&I?(0,F.createElement)(jt,{title:w("Delete sandbox"),closeLabel:w("Close"),close:()=>g(!1)},(0,F.createElement)("div",{className:"gb-pr-box"},(0,F.createElement)("p",null,I.name),(0,F.createElement)("p",null,w("Deleting removes the virtual machine and its sign-in data. Shared project files are kept.")),f?(0,F.createElement)("p",{role:"alert",className:"bt-danger"},f):null,(0,F.createElement)("div",{className:"gb-pr-actions"},Dt("Cancel",()=>g(!1)),Dt("Delete sandbox",()=>{q("delete")},{disabled:T,className:"bt-soft bt-soft-sm bt-danger"})))):null)}var R=Ae(Le(),1);var hd=e=>e?.message||String(e);function gt({children:e,...t}){return(0,R.createElement)("button",{type:"button",className:"bt-soft bt-soft-sm",...t},e)}function vd({value:e,opened:t}){let[n,a]=(0,R.useState)(!1),[o,r]=(0,R.useState)("");return(0,R.createElement)("div",{className:"gb-pr-commands"},(0,R.createElement)("span",{className:"gb-pr-hint",role:"status"},t?"\u5DF2\u6253\u5F00\u5BBF\u4E3B\u7EC8\u7AEF\uFF0C\u8BF7\u5B8C\u6210\u767B\u5F55\u540E\u6838\u9A8C\u8EAB\u4EFD\u3002":"\u5728\u8FD0\u884C Godbot Host \u7684\u4EA4\u4E92\u7EC8\u7AEF\u767B\u5F55"),(0,R.createElement)("code",{"data-account-login-command":!0},e),(0,R.createElement)("div",{className:"gb-pr-actions"},(0,R.createElement)(gt,{onClick:async()=>{try{await navigator.clipboard.writeText(e),a(!0),r("")}catch{r("\u8BF7\u9009\u4E2D\u4E0A\u65B9\u547D\u4EE4\u5E76\u590D\u5236\u3002")}}},n?"\u5DF2\u590D\u5236":"\u590D\u5236\u547D\u4EE4"),o&&(0,R.createElement)("small",{role:"status"},o)))}function Sb({account:e,provider:t,kind:n,change:a,busy:o,readOnly:r,usageProps:s,SignIn:l,route:c,name:i,refresh:u}){let[p,m]=(0,R.useState)(!1),[g,b]=(0,R.useState)(""),[x,f]=(0,R.useState)(null),[h,y]=(0,R.useState)(!1),[k,I]=(0,R.useState)(!1),T=e.local&&typeof l=="function"&&!!c,P=t.defaultAvailable!==!1&&e.id===t.defaultAccountId,A=e.identity??{},j=e.available!==!1,U=A.checkedAt&&new Date(A.checkedAt),q=e.local?"\u672C\u673A":e.slotName,te=mr[A.status]??"\u5C1A\u672A\u6838\u9A8C",J=(le,Ee)=>a("provider-account-"+le,{kind:n,accountId:e.id,...Ee}),ae=(le,Ee,ne,ue)=>(0,R.createElement)(gt,{"data-account-action":le,disabled:o||r||ue,onClick:ne},Ee);return(0,R.createElement)("article",{className:"gb-pr-account","data-account-id":e.id??"local","data-account-default":String(P)},(0,R.createElement)("div",{className:"gb-pr-account-head"},(0,R.createElement)("div",{className:"gb-pr-copy"},(0,R.createElement)("strong",null,e.name||q),(0,R.createElement)("small",{"data-account-identity":!0},[te,A.email&&A.email!==e.name&&A.email,e.local&&!j&&"\u672C\u673A\u672A\u68C0\u6D4B\u5230 CLI"].filter(Boolean).join(" \xB7 "))),P?(0,R.createElement)("span",{className:"gb-pr-default"},"\u9ED8\u8BA4\u8D26\u53F7"):ae("default","\u8BBE\u4E3A\u9ED8\u8BA4",()=>J("default"),!j)),(0,R.createElement)("div",{className:"gb-pr-actions"},ae("check","\u6838\u9A8C\u8EAB\u4EFD",()=>J("check"),!j),A.status!=="signed-in"&&ae("login","\u767B\u5F55",async()=>{if(T){f(null),I(!0);return}let le=await J("login",{open:!0});le&&f(le)},!j)),(0,R.createElement)("details",{className:"gb-pr-more"},(0,R.createElement)("summary",{"data-account-action":"more"},"\u66F4\u591A\u64CD\u4F5C"),(0,R.createElement)("div",{className:"gb-pr-extra"},!e.local&&(0,R.createElement)("small",{className:"gb-pr-muted"},["\u9694\u79BB\u73AF\u5883",q,e.id].filter(Boolean).join(" \xB7 ")),U&&!Number.isNaN(U.getTime())&&(0,R.createElement)("small",{className:"gb-pr-muted"},"\u4E0A\u6B21\u6838\u9A8C \xB7 "+U.toLocaleString()),(0,R.createElement)("div",{className:"gb-pr-actions"},ae("login-command","\u67E5\u770B\u767B\u5F55\u547D\u4EE4",async()=>{let le=await J("login");le&&f(le)},!j),A.status==="signed-in"&&ae("login","\u91CD\u65B0\u767B\u5F55",async()=>{if(T){f(null),I(!0);return}let le=await J("login",{open:!0});le&&f(le)},!j),!p&&ae("edit","\u7F16\u8F91\u540D\u79F0",()=>{b(e.customName??""),m(!0)}),!e.local&&!h&&ae("remove","\u79FB\u51FA\u8D26\u53F7\u5217\u8868",()=>y(!0))),h&&(0,R.createElement)("div",{className:"gb-pr-extra"},(0,R.createElement)("small",{className:"gb-pr-muted"},"\u4ECE\u6B64\u63D0\u4F9B\u5546\u7684\u8D26\u53F7\u5217\u8868\u79FB\u51FA\u3002\u6C99\u7BB1\u767B\u5F55\u548C\u5DF2\u6709 Bot \u4F1A\u8BDD\u4F1A\u4FDD\u7559\u3002"),(0,R.createElement)("div",{className:"gb-pr-actions"},ae("remove-confirm","\u786E\u8BA4\u79FB\u51FA",()=>J("remove")),(0,R.createElement)(gt,{disabled:o,onClick:()=>y(!1)},"\u53D6\u6D88"))),p&&(0,R.createElement)("form",{className:"gb-pr-edit",onSubmit:async le=>{le.preventDefault(),await J("save",{name:g.trim()})&&m(!1)}},(0,R.createElement)("label",null,"\u8D26\u53F7\u540D\u79F0",(0,R.createElement)("input",{className:"bt-input",autoFocus:!0,name:"accountAlias",value:g,maxLength:120,placeholder:e.slotName||e.name,disabled:o,onChange:le=>b(le.target.value)})),(0,R.createElement)("button",{type:"submit",className:"bt-send bt-soft-sm","data-account-action":"save",disabled:o||r},"\u4FDD\u5B58"),(0,R.createElement)(gt,{onClick:()=>m(!1),disabled:o},"\u53D6\u6D88")),e.workspaces?.length>0&&(0,R.createElement)("div",{className:"gb-pr-paths"},(0,R.createElement)("strong",null,"\u5DF2\u6388\u6743\u76EE\u5F55"),e.workspaces.map(le=>(0,R.createElement)("div",{key:le.hostPath},(0,R.createElement)("code",null,le.hostPath),(0,R.createElement)("small",{className:"gb-pr-muted"},le.readOnly?" \xB7 \u53EA\u8BFB":" \xB7 \u8BFB\u5199"),(0,R.createElement)("div",null,(0,R.createElement)("code",{className:"gb-pr-muted"},le.guestPath))))))),(0,R.createElement)($o,{...s,accountId:e.id,disabled:!j||o,readOnly:r,identityKey:[A.status,A.email,A.checkedAt].join("|")}),x?.command&&(0,R.createElement)(vd,{key:x.command,value:x.command,opened:x.opened}),k&&T&&(0,R.createElement)(l,{route:c,name:i,onDone:()=>{J("check").then(()=>u?.())},onClose:()=>I(!1)}))}function Nb({row:e,change:t,busy:n,readOnly:a,enabled:o,usageProps:r,SignIn:s,refresh:l,openSandboxSettings:c}){let[i,u]=(0,R.useState)(!1),[p,m]=(0,R.useState)(""),[g,b]=(0,R.useState)(""),x=e.accounts.accounts,f=x.filter(T=>!T.removed&&(T.local||T.inUse||T.managed||T.identity?.status==="signed-in")),h=x.filter(T=>!f.includes(T)),y=h.find(T=>T.id===p)??h[0],k=h.filter(T=>!T.removed),I=T=>(0,R.createElement)(Sb,{key:T.id===null?"host":"slot-"+T.id,account:T,provider:e.accounts,kind:e.kind,change:t,busy:n,readOnly:a,usageProps:r,SignIn:s,route:e.route,name:e.name,refresh:l});return(0,R.createElement)("section",{className:"gb-pr-section"},(0,R.createElement)("div",{className:"gb-pr-heading"},(0,R.createElement)("h4",null,"\u8FD0\u884C\u8D26\u53F7"),!a&&(0,R.createElement)(gt,{"data-agent-action":"add-account",disabled:n||i,onClick:()=>{m(h[0]?.id??""),b(""),u(!0)}},"\u6DFB\u52A0\u8D26\u53F7")),i&&(0,R.createElement)("div",{className:"bt-set-card gb-pr-box"},y?(0,R.createElement)("form",{className:"gb-pr-edit",onSubmit:async T=>{T.preventDefault(),await t("provider-account-save",{kind:e.kind,accountId:y.id,name:g.trim()})&&u(!1)}},(0,R.createElement)("label",null,"\u9694\u79BB\u73AF\u5883",(0,R.createElement)("select",{className:"bt-input",name:"accountSlot",value:y.id,onChange:T=>m(T.target.value)},h.map(T=>(0,R.createElement)("option",{key:T.id,value:T.id},T.slotName)))),(0,R.createElement)("label",null,"\u8D26\u53F7\u540D\u79F0",(0,R.createElement)("input",{className:"bt-input",name:"accountAlias",value:g,onChange:T=>b(T.target.value),maxLength:120,placeholder:"\u53EF\u9009"})),(0,R.createElement)("button",{type:"submit",className:"bt-send bt-soft-sm","data-account-action":"save",disabled:n},"\u4FDD\u5B58"),(0,R.createElement)(gt,{onClick:()=>u(!1),disabled:n},"\u53D6\u6D88")):(0,R.createElement)(R.Fragment,null,(0,R.createElement)("small",{className:"gb-pr-muted",role:"status"},o?w("There is no sandbox available for {provider}. Create one in Sandbox settings.",{provider:e.name}):w("Enable sandbox accounts and create an environment in Sandbox settings.")),(0,R.createElement)("div",{className:"gb-pr-actions"},c&&(0,R.createElement)(gt,{"data-agent-action":"sandbox-settings",onClick:()=>c(e.route)},w("Open Sandbox settings")),(0,R.createElement)(gt,{onClick:()=>u(!1)},"\u5173\u95ED")))),e.accounts.defaultAvailable===!1&&(0,R.createElement)("p",{className:"gb-pr-hint",role:"status"},"\u5F53\u524D\u9ED8\u8BA4\u8D26\u53F7\u5DF2\u4E0D\u53EF\u7528\uFF0C\u8BF7\u91CD\u65B0\u9009\u62E9\u9ED8\u8BA4\u8D26\u53F7\u3002"),(0,R.createElement)("div",{className:"bt-set-card"},f.map(I)),k.length>0&&(0,R.createElement)("details",{className:"gb-pr-missing"},(0,R.createElement)("summary",{"data-agent-action":"show-environments"},"\u53EF\u7528\u9694\u79BB\u73AF\u5883\uFF08"+k.length+"\uFF09"),(0,R.createElement)("div",{className:"bt-set-card"},k.map(I))))}function Cb({row:e,AgentLogo:t,AgentForm:n,back:a,section:o,change:r,customAction:s,busy:l,readOnly:c,refresh:i,enabled:u,client:p,consumption:m,period:g,setPeriod:b,usageError:x,SignIn:f,openSandboxSettings:h}){let[y,k]=(0,R.useState)(""),[I,T]=(0,R.useState)(!1),P=typeof f=="function"&&e.signInMethods?.length>0,[A,j]=(0,R.useState)(!1),[U,q]=(0,R.useState)(!1),te=(0,R.useRef)(null);(0,R.useEffect)(()=>{te.current?.focus()},[]);let J=o==="usage"?"\u5168\u90E8\u7528\u91CF":"\u63D0\u4F9B\u5546\u5217\u8868";return(0,R.createElement)("section",{className:"gb-pr-detail","data-provider-detail":e.route,"aria-label":e.name},(0,R.createElement)("button",{type:"button",className:"gb-pr-back",onClick:a,"aria-label":"\u8FD4\u56DE"+J},(0,R.createElement)(wo,{name:"back",size:15}),J),(0,R.createElement)("div",{className:"gb-pr-title"},(0,R.createElement)(t,{route:e.route,name:e.name,size:36}),(0,R.createElement)("h3",{ref:te,tabIndex:-1},e.name)),(0,R.createElement)(Fo,{provider:m,period:g,setPeriod:b,usageError:x}),!e.archived&&(0,R.createElement)("section",{className:"gb-pr-section"},(0,R.createElement)("h4",null,e.custom?"\u81EA\u5B9A\u4E49 ACP":"\u672C\u673A CLI"),(0,R.createElement)("div",{className:"bt-set-card gb-pr-box"},e.custom?(0,R.createElement)(R.Fragment,null,(0,R.createElement)("code",{className:"gb-pr-path"},[e.command,...e.args??[]].join(" ")),A?(0,R.createElement)(n,{initial:e,close:()=>j(!1),submit:ae=>s("local-agent-update",{id:e.id,...ae})}):(0,R.createElement)("div",{className:"gb-pr-actions"},(0,R.createElement)(gt,{"data-agent-action":"edit-custom",disabled:l||c,onClick:()=>j(!0)},"\u7F16\u8F91"),(0,R.createElement)(gt,{"data-agent-action":"remove-custom",disabled:l||c,onClick:async()=>{if(!U)return q(!0);await r("remove-custom",{id:e.id})&&a()}},U?"\u786E\u8BA4\u79FB\u9664":"\u79FB\u9664"),U&&(0,R.createElement)(gt,{onClick:()=>q(!1)},"\u53D6\u6D88"))):(0,R.createElement)(R.Fragment,null,(0,R.createElement)("div",{className:"gb-pr-inline"},(0,R.createElement)("strong",null,e.installed?"\u5DF2\u68C0\u6D4B\u5230":"\u672A\u68C0\u6D4B\u5230"),e.version&&(0,R.createElement)("span",{className:"gb-pr-muted"},e.version)),(0,R.createElement)("code",{className:"gb-pr-path"},e.path||e.command),!e.installed&&(0,R.createElement)("div",{className:"gb-pr-hint"},"\u5B89\u88C5 CLI \u540E\u5237\u65B0\uFF0C\u5373\u53EF\u5728\u672C\u673A\u4F7F\u7528\u3002 ",(0,R.createElement)("a",{href:fr(e.kind),target:"_blank",rel:"noreferrer"},e.kind?"\u5B89\u88C5\u6307\u5357":"\u67E5\u770B ACP \u5B89\u88C5\u76EE\u5F55")),(0,R.createElement)("div",{className:"gb-pr-actions"},(0,R.createElement)(gt,{"data-agent-action":"refresh",disabled:l,onClick:i},"\u5237\u65B0\u68C0\u6D4B"),!e.accounts&&e.installed&&e.signIn&&e.signedIn!==!0&&(0,R.createElement)(gt,{"data-agent-action":"sign-in",onClick:()=>{P?(k(""),T(!0)):k(e.signIn)}},"\u767B\u5F55")),typeof e.signedIn=="boolean"&&(0,R.createElement)("span",{className:"gb-pr-muted"},e.signedIn?"CLI \u5DF2\u767B\u5F55":"CLI \u672A\u767B\u5F55"),y&&(0,R.createElement)(vd,{value:y}),I&&P&&(0,R.createElement)(f,{route:e.route,name:e.name,command:e.signIn,onDone:()=>{i()},onClose:()=>T(!1)})))),e.accounts?(0,R.createElement)(Nb,{row:e,change:r,busy:l,readOnly:c,enabled:u,SignIn:f,refresh:i,openSandboxSettings:h,usageProps:{client:p,route:e.route,consumption:m,period:g}}):(0,R.createElement)($o,{client:p,route:e.route,accountId:null,consumption:m,period:g,disabled:!e.installed,readOnly:c}),(0,R.createElement)(Fo,{provider:m,period:g,history:!0,accountList:e.accounts?.accounts??[]}))}function Tb({rows:e,AgentLogo:t,select:n,focusRoute:a}){return(0,R.createElement)("ul",{className:"bt-set-card gb-pr-list"},e.map(o=>{let r=o.accounts,s=r?.defaultAvailable!==!1&&r?.accounts.find(u=>u.id===r.defaultAccountId),l=o.builtin?w("Built-in agent"):s?.id?"\u9996\u9009 \xB7 "+s.name:s?.identity?.email||o.path||(o.custom?o.command:"\u672C\u673A\u672A\u68C0\u6D4B\u5230 CLI"),c=typeof o.signedIn=="boolean"?o.signedIn?"\u672C\u673A\u5DF2\u767B\u5F55":"\u672C\u673A\u672A\u767B\u5F55":"",i=String(o.version??"").replace(/\s*\([^)]*\)\s*$/u,"").trim();return(0,R.createElement)("li",{key:o.route},(0,R.createElement)("button",{type:"button",className:"gb-pr-row","data-provider-route":o.route,ref:u=>{u&&a.current===o.route&&(u.focus(),a.current=null)},onClick:()=>n(o.route)},(0,R.createElement)(t,{route:o.route,name:o.name,size:30}),(0,R.createElement)("span",{className:"gb-pr-copy"},(0,R.createElement)("span",{className:"gb-pr-name"},o.name,i&&(0,R.createElement)("small",{className:"gb-pr-version"},i)),(0,R.createElement)("small",{className:"gb-pr-subtitle",title:l},l)),(0,R.createElement)("span",{className:"gb-pr-row-end"},o.accountCount?o.accountCount+" \u4E2A\u9694\u79BB\u8D26\u53F7":c,(0,R.createElement)("span",{"aria-hidden":!0},"\u203A"))))}))}function wd({client:e,call:t,builtins:n,AgentLogo:a,AgentForm:o,readOnly:r,SignIn:s,initialSection:l="providers",initialRoute:c="",onNavigate:i,openSandboxSettings:u,builtin:p,builtinSettings:m}){let[g,b]=(0,R.useState)(null),[x,f]=(0,R.useState)(null),[h,y]=(0,R.useState)(!1),[k,I]=(0,R.useState)(""),[T,P]=(0,R.useState)(""),[A,j]=(0,R.useState)(!1),[U,q]=(0,R.useState)(!0),[te,J]=(0,R.useState)("week"),ae=!!(p&&c===p.route),le=Xi(t,l==="usage"||!!(c&&!ae)),Ee=(0,R.useRef)(null),ne=(0,R.useRef)(null),ue=(0,R.useRef)(0),Be=(0,R.useRef)(!1),Ie=(0,R.useRef)(!1),Xe=(0,R.useCallback)(async(H=!1)=>{let L=++ue.current;q(!0);let[W,ze]=await Promise.allSettled([t(H?"local-agent-refresh":"local-agents"),e.dispatch({action:"provider-accounts"})]);!Ie.current||L!==ue.current||(W.status==="fulfilled"&&b(W.value),ze.status==="fulfilled"&&f(ze.value),P([W,ze].filter(De=>De.status==="rejected").map(De=>hd(De.reason)).join(" \xB7 ")),q(!1))},[e,t]);(0,R.useEffect)(()=>{if(ae){ne.current?.focus();return}return Ie.current=!0,Xe(),()=>{Ie.current=!1,ue.current++}},[Xe,ae]);async function Me(H,L){await t(H,L),await Xe()}async function Ze(H,L={}){if(!(Be.current||r)){Be.current=!0,j(!0),P("");try{if(H==="remove-custom")return await Me("local-agent-remove",L),!0;let W=await e.dispatch({action:H,...L});return Ie.current?(H==="provider-account-login"||(++ue.current,f(W),q(!1),window.dispatchEvent(new Event(un))),W):void 0}catch(W){Ie.current&&P(hd(W))}finally{Be.current=!1,Ie.current&&j(!1)}}}let me=gr(n,g,x),xe=le.usage?.providers?.find(H=>H.route===c),je=Qi(c,me,xe),B=k.trim().toLowerCase(),S=(p?[{...p,builtin:!0},...me]:me).filter(H=>[H.name,H.route,H.command].some(L=>L?.toLowerCase().includes(B))),N=S.filter(H=>H.builtin||H.installed||H.isolated||H.custom||H.kind),D=S.filter(H=>!N.includes(H)),z=H=>i(l,H),Z=()=>{Ee.current=c,z("")},re=()=>Xe(!0),ve=H=>(0,R.createElement)(Tb,{rows:H,AgentLogo:a,select:z,focusRoute:Ee});return(0,R.createElement)("div",{className:"gb-providers","data-godbot-provider-agents":!0},(0,R.createElement)("style",null,Vn),ae?(0,R.createElement)("section",{className:"gb-pr-detail","data-provider-detail":p.route,"aria-label":p.name},(0,R.createElement)("button",{type:"button",className:"gb-pr-back",onClick:Z,"aria-label":w("Back to local agents")},(0,R.createElement)(wo,{name:"back",size:15}),w("Local agents")),(0,R.createElement)("div",{className:"gb-pr-title"},(0,R.createElement)(a,{route:p.route,name:p.name,size:36}),(0,R.createElement)("h3",{ref:ne,tabIndex:-1},p.name)),m()):(0,R.createElement)(R.Fragment,null,T&&(0,R.createElement)("div",{role:"alert",className:"bt-error"},T," ",(0,R.createElement)(gt,{onClick:()=>Xe(),disabled:U},"\u91CD\u8BD5")),!je&&(0,R.createElement)("div",{className:"gb-pr-periods",role:"group","aria-label":"\u672C\u5730 Agent \u89C6\u56FE"},["providers","usage"].map(H=>(0,R.createElement)("button",{key:H,type:"button","data-agent-action":H,"aria-pressed":l===H,onClick:()=>i(H,"")},H==="usage"?"\u7528\u91CF":"\u63D0\u4F9B\u5546"))),je?(0,R.createElement)(Cb,{key:c,row:je,AgentLogo:a,AgentForm:o,back:Z,section:l,change:Ze,customAction:Me,busy:A||U,readOnly:r,refresh:re,SignIn:s,enabled:x?.enabled,client:e,consumption:xe,period:te,setPeriod:J,usageError:le.error,openSandboxSettings:u}):l==="usage"?(0,R.createElement)(Zi,{rows:me,usage:le,period:te,setPeriod:J,select:z,client:e,readOnly:r,AgentLogo:a,focusRoute:Ee}):(0,R.createElement)(R.Fragment,null,(0,R.createElement)("div",{className:"gb-pr-heading"},(0,R.createElement)("h3",null,"\u672C\u5730 Agent"),(0,R.createElement)("div",{className:"gb-pr-actions"},(0,R.createElement)(gt,{"data-agent-action":"refresh",onClick:re,disabled:U||A},U?"\u6B63\u5728\u68C0\u6D4B\u2026":"\u5237\u65B0"),!r&&g?.available!==!1&&(0,R.createElement)(gt,{"data-agent-action":"add-custom",onClick:()=>y(!0),disabled:h||A},"\u6DFB\u52A0\u81EA\u5B9A\u4E49 Agent"))),h&&(0,R.createElement)("div",{className:"bt-set-card gb-pr-box"},(0,R.createElement)(o,{close:()=>y(!1),submit:H=>Me("local-agent-add",H)})),(0,R.createElement)("div",{className:"gb-pr-toolbar"},(0,R.createElement)("input",{type:"search",className:"bt-input",placeholder:"\u641C\u7D22\u63D0\u4F9B\u5546","aria-label":"\u641C\u7D22\u63D0\u4F9B\u5546",value:k,onChange:H=>I(H.target.value)})),!g&&U?(0,R.createElement)("p",{className:"gb-pr-muted",role:"status"},"\u6B63\u5728\u8BFB\u53D6\u672C\u673A Agent\u2026"):(0,R.createElement)(R.Fragment,null,g?.available===!1&&(0,R.createElement)("p",{className:"gb-pr-muted"},"\u5F53\u524D DSH \u65E0\u6CD5\u6CE8\u518C\u672C\u5730 Agent \u8DEF\u7531\u3002"),N.length>0&&ve(N),D.length>0&&(B?ve(D):(0,R.createElement)("details",{className:"gb-pr-missing"},(0,R.createElement)("summary",null,"\u5176\u4ED6\u5185\u7F6E\u63D0\u4F9B\u5546\uFF08"+D.length+"\uFF09"),ve(D))),!S.length&&(0,R.createElement)("p",{className:"gb-pr-muted"},"\u6CA1\u6709\u5339\u914D\u7684\u63D0\u4F9B\u5546\u3002")))))}var Ot=Ae(Le(),1);function yd(e,t,n){let[a,o]=(0,Ot.useState)([]),[r,s]=(0,Ot.useState)(!1),[l,c]=(0,Ot.useState)(!1),i=(0,Ot.useRef)(0),u=(0,Ot.useCallback)(async(p=!1)=>{let m=++i.current;c(!0);let[g,b]=await Promise.allSettled([t(p?"local-agent-refresh":"local-agents"),n.dispatch({action:"provider-accounts"})]);m===i.current&&(o(hr(g.value,b.value)),c(!1),s(!0))},[t,n]);return(0,Ot.useEffect)(()=>{if(!e)return;let p=()=>{u()};return p(),window.addEventListener("godbot:sandbox-settings-changed",p),()=>{i.current++,window.removeEventListener("godbot:sandbox-settings-changed",p)}},[e,u]),{agents:a,known:r,scanning:l,refresh:()=>u(!0)}}var xd=`
.gb-sandbox-binding{display:grid;gap:10px;min-width:0}
.gb-sandbox-binding h3{margin:0;color:var(--bt-ink);font-size:14px}
.gb-sandbox-fields{display:grid;gap:9px;min-width:0}
.gb-sandbox-fields .gb-field,.gb-sandbox-binding>.gb-field{display:grid;gap:5px;min-width:0;font-size:13px}
.gb-sandbox-fields select,.gb-sandbox-binding select{box-sizing:border-box;width:100%;min-width:0;min-height:32px;color:var(--bt-ink);background:var(--bt-main);border:1px solid var(--bt-line-2);border-radius:7px;padding:4px 7px;font:inherit}
.gb-sandbox-binding{padding:12px;border:1px solid var(--bt-line-2);border-radius:10px}
.gb-sandbox-binding>button{justify-self:start}
`;var ct=Ae(Le(),1);function kd({bot:e,roster:t,actions:n,useLocalAgents:a,runModeNotes:o,avatarAfter:r,AgentLogo:s}){let{agents:l,known:c,scanning:i}=a(!0,n),[u,p]=(0,ct.useState)(""),[m,g]=(0,ct.useState)(""),[b,x]=(0,ct.useState)(!1),[f,h]=(0,ct.useState)(""),{traits:y,reset:k,onPickEffort:I,onPickOption:T}=cs();if(!c)return(0,ct.createElement)("p",{className:"bt-model-choice-provider",role:"status"},"\u6B63\u5728\u68C0\u67E5\u672C\u673A Agent CLI\u2026");if(!l.length)return null;let P=l.find(q=>q.route===u),A=q=>(t.models??[]).find(te=>te.ref===q+"/default")?.name||"CLI \u9ED8\u8BA4\u6A21\u578B",j=q=>{q!==m&&k(),g(q)};async function U(){if(!(!P||P.disabled||i||b)){x(!0),h("");try{await n.godbot.changeProvider(e,P,m,n,r,y)}catch(q){h(q?.message||String(q))}finally{x(!1)}}}return(0,ct.createElement)("section",{className:"bt-model-chips","aria-label":"\u4F7F\u7528\u672C\u673A Agent"},(0,ct.createElement)("div",{className:"bt-model-choice-group"},(0,ct.createElement)("div",{className:"bt-model-choice-provider"},"\u4F7F\u7528\u672C\u673A Agent"),(0,ct.createElement)("div",{className:"bt-model-choice-chips"},l.map(q=>(0,ct.createElement)("button",{key:q.route,type:"button",className:"bt-model-chip",disabled:b||i||q.disabled,title:q.reason||q.accountLabel,"aria-pressed":u===q.route,onClick:()=>{p(q.route),j(q.route+"/default"),h("")}},(0,ct.createElement)(s,{route:q.route,name:q.name,size:18}),q.name," \xB7 ",q.reason||q.accountLabel||A(q.route),q.signedIn===!1?" \xB7 \u672A\u767B\u5F55":null))),P&&(0,ct.createElement)("div",{className:"bt-runmode-confirm"},!P.accountId&&!e.accountProfileId?(0,ct.createElement)(ds,{bot:{id:e.id,name:e.name,model:m,...y},roster:t,actions:n,wide:!0,inline:!0,onPick:j,onPickEffort:I,onPickOption:T}):null,(0,ct.createElement)("ul",{className:"bt-runmode-notes"},o({bot:e,roster:t,target:m,agent:P}).map(q=>(0,ct.createElement)("li",{key:q},q))),(0,ct.createElement)("button",{type:"button",className:"bt-send",disabled:b,onClick:U},b?"\u6B63\u5728\u4FDD\u5B58\u2026":"\u4F7F\u7528 "+P.name)),f&&(0,ct.createElement)("p",{role:"alert",className:"bt-model-error"},f)))}var nt=Ae(Le(),1),Eb={ready:"\u5DF2\u8FDE\u63A5",connecting:"\u8FDE\u63A5\u4E2D",error:"\u8FDE\u63A5\u5931\u8D25",pending:"\u7B49\u5F85\u6388\u6743"};function Sd({client:e,bot:t,sessionId:n}){let[a,o]=(0,nt.useState)(!1),[r,s]=(0,nt.useState)(null),[l,c]=(0,nt.useState)("");return(0,nt.useEffect)(()=>{if(!a)return;let i=!0,u,p=async()=>{try{let m=await e.dispatch({action:"connector.tools",botId:t.id,sessionId:n});i&&(s(m),c(""))}catch(m){i&&(s(null),c(m.message))}i&&(u=setTimeout(p,3e3))};return p(),()=>{i=!1,clearTimeout(u)}},[e,t.id,n,a]),(0,nt.createElement)("details",{className:"bt-drawer-model",onToggle:i=>o(i.currentTarget.open)},(0,nt.createElement)("summary",{className:"bt-section-title"},"\u8FDE\u63A5\u5668\u5DE5\u5177"),l&&(0,nt.createElement)("p",{role:"alert",className:"gb-error"},l),a&&!r&&!l&&(0,nt.createElement)("p",{role:"status"},"\u6B63\u5728\u8BFB\u53D6\u5DE5\u5177\u76EE\u5F55\u2026"),r&&(0,nt.createElement)("div",null,(0,nt.createElement)("p",null,"\u540E\u7AEF ",r.route||"\u7B49\u5F85\u9009\u62E9\u6A21\u578B"),!r.rows.length&&(0,nt.createElement)("p",null,"\u5C1A\u672A\u8FDE\u63A5\u5E94\u7528\u3002"),r.rows.map(Ib)))}function Ib(e){let t=e.tools.map(n=>{let a=n.reason||(n.listed?"\u6700\u8FD1\u76EE\u5F55\u5DF2\u5217\u51FA":"\u5C1A\u672A\u5728\u5F53\u524D\u76EE\u5F55\u4E2D\u89C2\u6D4B\u5230"),o=n.result&&(0,nt.createElement)("small",null," \xB7 \u6700\u8FD1\u8C03\u7528",n.result.error?"\u5931\u8D25":"\u6210\u529F"," ",new Date(n.result.at).toLocaleTimeString());return(0,nt.createElement)("li",{key:n.name},(0,nt.createElement)("code",null,n.name)," \xB7 ",a,o)});return(0,nt.createElement)("section",{key:e.id},(0,nt.createElement)("strong",null,e.name," \xB7 ",e.enabled?Eb[e.state]??e.state:"\u8BE5\u6210\u5458\u5DF2\u505C\u7528",e.readOnly?" \xB7 \u53EA\u8BFB":""),t.length?(0,nt.createElement)("ul",null,t):(0,nt.createElement)("p",null,"\u6682\u65E0\u5DF2\u6302\u8F7D\u5DE5\u5177\u3002"))}var de=Ae(Le(),1);var Ab=2e3,Rb=1600,Lb=24,Nd=`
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
`;function Ob({since:e}){let[t,n]=(0,de.useState)(Date.now);return(0,de.useEffect)(()=>{let a=setInterval(()=>n(Date.now()),1e3);return()=>clearInterval(a)},[]),Number.isFinite(e)?(0,de.createElement)("span",{className:"gb-background-clock",title:new Date(e).toLocaleString()},w("Running for {time}",{time:Ir(Math.max(1e3,t-e))})):null}function Pb({text:e,label:t}){let[n,a]=(0,de.useState)(!1);return(0,de.useEffect)(()=>{if(!n)return;let o=setTimeout(()=>a(!1),Rb);return()=>clearTimeout(o)},[n]),(0,de.createElement)("button",{type:"button",className:"gb-background-action",onClick:()=>{ci(e).then(()=>a(!0),()=>{})}},n?w("Copied"):t)}function Bb({actions:e,sessionId:t,task:n,open:a}){let[o,r]=(0,de.useState)(a),[s,l]=(0,de.useState)({}),[c,i]=(0,de.useState)(0),u=(0,de.useRef)(null),p=(0,de.useRef)(!0);(0,de.useEffect)(()=>{if(!o)return;let g=0,b=new AbortController,x=async()=>{try{let f=await e.backgroundOutput(t,n.id,b.signal);l({answer:f})}catch(f){if(b.signal.aborted)return;l(h=>({answer:h.answer,failed:f?.message||w("Could not read the output")}));return}b.signal.aborted||(g=setTimeout(x,Ab))};return x(),()=>{b.abort(),clearTimeout(g)}},[o,t,n.id,c]),(0,de.useLayoutEffect)(()=>{let g=u.current;g&&p.current&&(g.scrollTop=g.scrollHeight)},[s.answer?.output]);let m=s.answer;return(0,de.createElement)("details",{className:"gb-background-output",open:o,onToggle:g=>r(g.currentTarget.open)},(0,de.createElement)("summary",null,w("Recent output")),o&&(m===void 0&&!s.failed?(0,de.createElement)("p",{className:"gb-background-note",role:"status"},w("Loading\u2026")):(0,de.createElement)("div",{className:"gb-background-section"},m!==void 0&&(0,de.createElement)("pre",{ref:u,className:"gb-execution-code",tabIndex:0,"data-gb-background-output":n.id,onScroll:g=>{let b=g.currentTarget;p.current=b.scrollHeight-b.scrollTop-b.clientHeight<Lb}},m.output===""?w("No output yet"):m.output),m?.truncated&&(0,de.createElement)("p",{className:"gb-background-note"},w("Showing the last {size} of {total}",{size:Mo(m.shownBytes),total:Mo(m.totalBytes)})),s.failed&&(0,de.createElement)("p",{className:"gb-background-error",role:"alert"},s.failed," ",(0,de.createElement)("button",{type:"button",className:"gb-background-action",onClick:()=>i(g=>g+1)},w("Retry"))))))}function Mb({actions:e,sessionId:t,task:n}){let[a,o]=(0,de.useState)("idle"),[r,s]=(0,de.useState)(""),l=async()=>{o("stopping"),s("");try{await e.stopBackgroundTask(t,n.id)}catch(c){s(c?.message||w("Could not stop the task")),o("idle")}};return(0,de.createElement)("div",{className:"gb-background-stop"},a==="confirm"&&(0,de.createElement)("p",null,w("Stopping ends the command. The Bot is told and may reply.")),a==="idle"&&(0,de.createElement)("button",{type:"button",className:"gb-background-action","data-danger":"","data-gb-background-stop":n.id,onClick:()=>o("confirm")},w("Stop task")),a==="confirm"&&(0,de.createElement)("button",{type:"button",className:"gb-background-action","data-danger":"","data-gb-background-confirm":n.id,onClick:l},w("Confirm stop")),a==="confirm"&&(0,de.createElement)("button",{type:"button",className:"gb-background-action",onClick:()=>o("idle")},w("Cancel")),a==="stopping"&&(0,de.createElement)("button",{type:"button",className:"gb-background-action",disabled:!0},w("Stopping\u2026")),r&&(0,de.createElement)("p",{className:"gb-background-error",role:"alert"},r))}function Db({actions:e,sessionId:t,task:n,outputOpen:a,readOnly:o}){let r=js(n.kind,w),s=zs(n,w);return(0,de.createElement)("li",{className:"gb-background-task","data-kind":n.kind,"data-gb-background-task":n.id},(0,de.createElement)("div",{className:"gb-background-head"},(0,de.createElement)("span",{className:"gb-background-kind"},r),(0,de.createElement)("span",{className:"gb-background-title"},s),n.agent&&(0,de.createElement)("span",{className:"gb-background-agent"},n.agent),(0,de.createElement)(Ob,{since:n.since})),n.command&&(0,de.createElement)("section",{className:"gb-background-section"},(0,de.createElement)("header",null,(0,de.createElement)("h4",null,w("Command")),(0,de.createElement)(Pb,{text:n.command,label:w("Copy command")})),(0,de.createElement)("pre",{className:"gb-execution-code",tabIndex:0,"data-gb-background-command":n.id},n.command)),n.output&&(0,de.createElement)(Bb,{actions:e,sessionId:t,task:n,open:a}),n.stop&&!o&&(0,de.createElement)(Mb,{key:n.id,actions:e,sessionId:t,task:n}))}function Cd({sessionId:e,useWork:t,readOnly:n,actions:a}){let o=t(l=>JSON.stringify(l.background?.[e]??[])),r=(0,de.useMemo)(()=>_s({background:{[e]:JSON.parse(o)}},e),[o,e]),s=r.length===1;return(0,de.createElement)(jt,{title:w("Background tasks"),close:a.closeBackgroundTasks,closeLabel:w("Close"),wide:!0},(0,de.createElement)("div",{className:"gb-background","data-gb-background-tasks":e},(0,de.createElement)("p",{className:"gb-background-note",role:"status"},r.length===0?w("All background tasks have ended"):w("Replies when done")),r.length>0&&(0,de.createElement)("ul",{className:"gb-background-list"},r.map(l=>(0,de.createElement)(Db,{key:l.id,actions:a,sessionId:e,task:l,outputOpen:s,readOnly:n})))))}var rt=Ae(Le(),1);function _b({source:e,retry:t,navigation:n}){let a=(0,rt.useSyncExternalStore)(e.subscribe,e.read,e.read),o=(0,rt.useId)();if(!a)return null;let r=a.mode==="starting";return(0,rt.createElement)("div",{className:"gb-theme gb-runtime","data-godbot-runtime":a.mode},(0,rt.createElement)("dialog",{open:!0,className:"gb-modal","aria-labelledby":o,"aria-busy":r||void 0},(0,rt.createElement)("header",{className:"gb-modal-head"},(0,rt.createElement)("img",{className:"gb-runtime-mark",src:Ba,alt:""}),(0,rt.createElement)("h2",{id:o},"Godbot \u56E2\u961F")),(0,rt.createElement)("div",{className:"gb-modal-body"},r?(0,rt.createElement)("p",{className:"gb-runtime-lead",role:"status"},(0,rt.createElement)("span",{className:"gb-runtime-spin","aria-hidden":!0}),"\u6B63\u5728\u8FDE\u63A5\u56E2\u961F\u5DE5\u4F5C\u53F0\u2026"):(0,rt.createElement)("p",{className:"gb-runtime-lead"},"\u56E2\u961F\u5DE5\u4F5C\u53F0\u6682\u65F6\u65E0\u6CD5\u6253\u5F00"),r?a.message&&(0,rt.createElement)("small",null,a.message):(0,rt.createElement)("p",{className:"gb-modal-note",role:"alert"},a.message||"\u6CA1\u6709\u6536\u5230 Godbot Host \u7684\u8FD0\u884C\u72B6\u6001\u3002"),(0,rt.createElement)("div",{className:"gb-modal-actions"},(0,rt.createElement)("button",{type:"button",onClick:n.back},"\u8FD4\u56DE dsh"),!r&&(0,rt.createElement)("button",{type:"button",className:"gb-modal-primary",onClick:t},"\u91CD\u65B0\u8FDE\u63A5")))))}function Td(e,t,n,a){let o={mode:"starting"},r=!0,s,l,c=0,i=new Set,u={read:()=>o,subscribe(b){return i.add(b),()=>i.delete(b)}};function p(b){o=b;for(let x of i)x()}let m=e.slots.inject("shell.overlay",()=>e.slots.register({name:"shell.overlay",id:"godbot-runtime",order:100},()=>(0,rt.createElement)(_b,{source:u,navigation:n,retry:g})));async function g(){clearTimeout(s),l?.(),l=void 0;let b=++c;p({mode:"starting"});try{let x=await t.snapshot();if(!r||b!==c)return;let f=x.workspaceRuntime??{mode:"unavailable",message:"\u5F53\u524D Godbot Host \u5C1A\u672A\u63D0\u4F9B\u56E2\u961F\u8FD0\u884C\u72B6\u6001\u3002"};f.mode==="embedded"?l=a(h=>{r&&p(h?{mode:"unavailable",message:h.message}:null)}):(p(f),f.mode==="starting"&&(s=setTimeout(g,1300)))}catch(x){r&&b===c&&p({mode:"unavailable",message:x.message||String(x)})}}return g(),()=>{r=!1,clearTimeout(s),l?.(),m(),i.clear()}}function Ed(e,t){let n=!0;return(a,o)=>{let r=l=>l&&(a.byId[l]||a.roomsById[l]||a.agentOf[l]);if(!n)return o??a.mainBotId;n=!1;let s=a.byId[e];return s?s.sessionId??s.id??e:[e,o,t].find(r)??a.mainBotId}}var Ue=Ae(Le(),1);var _e=Ae(Le(),1);var Id={dailyTokens:"\u6BCF\u65E5 token",monthlyTokens:"\u6BCF\u6708 token",dailyUsd:"\u6BCF\u65E5\u4F30\u7B97\u7F8E\u5143",monthlyUsd:"\u6BCF\u6708\u4F30\u7B97\u7F8E\u5143"};function Ad({client:e,bots:t,models:n}){let[a,o]=(0,_e.useState)("profile"),[r,s]=(0,_e.useState)(null),[l,c]=(0,_e.useState)(""),[i,u]=(0,_e.useState)(!1);async function p(g,b){u(!0),c("");try{let x=await e.dispatch({action:b?"budget.configure":"budget.view",subject:g,settings:b});s(x),o(g)}catch(x){c(x.message)}finally{u(!1)}}(0,_e.useEffect)(()=>{p("profile")},[e]);let m=r?.settings;return(0,_e.createElement)("div",{className:"gb-card"},(0,_e.createElement)("form",{className:"gb-form",onSubmit:g=>{g.preventDefault(),p(new FormData(g.currentTarget).get("subject"))}},Fe("\u9002\u7528\u8303\u56F4",(0,_e.createElement)("select",{name:"subject",defaultValue:a,required:!0},(0,_e.createElement)("option",{value:"profile"},"\u6574\u4E2A profile"),t.map(g=>(0,_e.createElement)("option",{key:g.id,value:g.id},g.name)))),(0,_e.createElement)("button",{disabled:i},"\u67E5\u770B\u7528\u91CF\u4E0E\u8BBE\u7F6E")),l&&(0,_e.createElement)("p",{role:"alert",className:"gb-error"},l),m&&(0,_e.createElement)("form",{key:r.subject+"-"+JSON.stringify(m),className:"gb-form",onSubmit:g=>{g.preventDefault();try{let b=new FormData(g.currentTarget),x={stops:b.get("stops")};for(let h of Object.keys(Id))b.get(h)&&(x[h]=Number(b.get(h)));a==="profile"&&(x.rates=JSON.parse(b.get("rates")||"{}"));let f=n.find(h=>h.provider+"/"+h.model===b.get("backup"));f&&(x.backup={provider:f.provider,model:f.model}),p(a,x)}catch(b){c(b.message)}}},(0,_e.createElement)("p",null,"UTC \u4ECA\u65E5 "+r.daily.tokens+" token \xB7 \u672C\u6708 "+r.monthly.tokens+" token \xB7 \u5DF2\u5B9A\u4EF7\u90E8\u5206\u7EA6 $"+r.monthly.estimatedUsd.toFixed(4)),(0,_e.createElement)("p",null,"\u672C\u6708\u672A\u5B9A\u4EF7 "+r.monthly.unpricedCalls+" \u6B21\uFF0C\u672A\u62A5\u544A\u7528\u91CF "+r.monthly.unreported+" \u8F6E\u3002"),...(r.deferred??[]).map(g=>(0,_e.createElement)("p",{key:g.id},g.status==="unknown"?"\u6295\u9012\u7ED3\u679C\u5F85\u6838\u5BF9 \xB7 "+g.sessionId:"\u5DF2\u6682\u7F13 \xB7 "+g.sessionId+" \xB7 "+g.limit+" \xB7 "+new Date(g.resetsAt).toLocaleString())),...(r.fallback??[]).map(g=>(0,_e.createElement)("p",{key:g.from},g.active?g.from+" \u989D\u5EA6\u5DF2\u7528\u5C3D\uFF0C\u6B63\u5728\u4F7F\u7528 "+g.backup+"\u3002\u4E0B\u6B21\u5C1D\u8BD5\u539F\u6A21\u578B "+new Date(g.until).toLocaleString():g.recoveredAt?"\u5DF2\u6062\u590D "+g.from+" \xB7 "+new Date(g.recoveredAt).toLocaleString():"\u7B49\u5F85\u4E0B\u4E00\u6B21\u8C03\u7528\u6838\u5BF9 "+g.from)),...Object.entries(Id).map(([g,b])=>(0,_e.createElement)("label",{key:g,className:"gb-field"},b,(0,_e.createElement)("input",{name:g,type:"number",min:0,step:g.endsWith("Usd")?"any":"1",defaultValue:m[g]??"",placeholder:"\u65E0\u9650\u5236"}))),Fe("\u8FBE\u5230\u4E0A\u9650\u65F6\u6682\u505C",(0,_e.createElement)("select",{name:"stops",defaultValue:m.stops??"unattended"},(0,_e.createElement)("option",{value:"unattended"},"\u65E0\u4EBA\u503C\u5B88\u7684\u65B0\u4EFB\u52A1"),(0,_e.createElement)("option",{value:"all"},"\u6240\u6709\u65B0\u4EFB\u52A1"))),a==="profile"?Fe("\u6A21\u578B\u4F30\u4EF7\uFF08\u6BCF\u767E\u4E07 token \u7F8E\u5143\uFF09",(0,_e.createElement)("textarea",{name:"rates",defaultValue:JSON.stringify(m.rates??{},null,2),placeholder:'{"provider/model":{"input":1,"output":2}}'})):Fe("\u786E\u8BA4\u6A21\u578B\u989D\u5EA6\u8017\u5C3D\u65F6\u4F7F\u7528",(0,_e.createElement)("select",{name:"backup",defaultValue:m.backup?m.backup.provider+"/"+m.backup.model:""},(0,_e.createElement)("option",{value:""},"\u7B49\u5F85\u539F\u6A21\u578B\u6062\u590D"),...n.filter(g=>!g.provider.startsWith("local-")).map(g=>{let b=g.provider+"/"+g.model;return(0,_e.createElement)("option",{key:b,value:b},b)}))),(0,_e.createElement)("button",{disabled:i},"\u4FDD\u5B58\u7528\u91CF\u7B56\u7565")))}var Pe=Ae(Le(),1);function Rd({client:e,team:t}){let[n,a]=(0,Pe.useState)(null),[o,r]=(0,Pe.useState)(null),[s,l]=(0,Pe.useState)(""),[c,i]=(0,Pe.useState)(!1),u=(b,x={})=>e.dispatch({action:"automation."+b,teamId:t.id,...x}),p=async()=>a(await u("list")),m=async(b,x)=>{i(!0),l(""),r(null);try{let f=await u(b,x);f.token&&r(f),await p()}catch(f){l(f.message)}finally{i(!1)}},g=(b,x,...f)=>(0,Pe.createElement)("form",{className:"gb-form",onSubmit:h=>{h.preventDefault(),c||m(b,x(new FormData(h.currentTarget)))}},...f);return(0,Pe.createElement)("details",{className:"gb-card",onToggle:b=>{b.currentTarget.open?p().catch(x=>l(x.message)):r(null)}},(0,Pe.createElement)("summary",null,"CI \u51ED\u636E"),(s||n?.listenError)&&(0,Pe.createElement)("p",{role:"alert",className:"gb-error"},s||n.listenError),n?.url&&(0,Pe.createElement)("p",null,"GODBOT_URL ",(0,Pe.createElement)("code",null,n.url)),g("grant",b=>({label:b.get("name"),scopes:b.getAll("scope"),targetId:b.get("targetId")}),Fe("\u51ED\u636E\u540D\u79F0",(0,Pe.createElement)("input",{name:"name",required:!0})),Fe("\u51ED\u636E\u6267\u884C\u76EE\u6807",(0,Pe.createElement)("select",{name:"targetId"},(0,Pe.createElement)("option",{value:""},"\u5DE5\u4F5C\u533A\u4EFB\u52A1\u548C\u5DE5\u4F5C\u6D41"),...(n?.targets??[]).map(b=>(0,Pe.createElement)("option",{key:b.id,value:b.id},(b.id.startsWith("room/")?"\u7FA4\u804A \xB7 ":"Bot \xB7 ")+b.name)))),vt(...[["run","\u6D3E\u5DE5"],["inspect","\u67E5\u770B\u4E0E\u7B49\u5F85"],["export","\u5BFC\u51FA\u8BC1\u636E"]].map(([b,x])=>(0,Pe.createElement)("label",{key:b},(0,Pe.createElement)("input",{type:"checkbox",name:"scope",value:b,defaultChecked:!0}),x))),(0,Pe.createElement)("button",{type:"submit",disabled:c},"\u7B7E\u53D1\u51ED\u636E")),...(n?.grants??[]).filter(b=>!b.revoked).map(b=>(0,Pe.createElement)("div",{key:b.id,className:"gb-row"},(0,Pe.createElement)("span",null,b.label+" \xB7 "+b.scopes.join(", ")),Oe("\u64A4\u9500",()=>{m("revoke",{id:b.id})},{disabled:c}))),...(n?.reviews??[]).map(b=>(0,Pe.createElement)("section",{key:b.taskId},(0,Pe.createElement)("h4",null,b.title+" \xB7 "+b.targetId+" \xB7 R"+b.revision),(0,Pe.createElement)("pre",null,b.evidence),g("fullReview",x=>({runId:b.runId,taskId:b.taskId,revision:b.revision,...Object.fromEntries(x)}),Fe("\u5904\u7406\u51B3\u5B9A",(0,Pe.createElement)("select",{name:"decision"},(0,Pe.createElement)("option",{value:"accept"},"\u9A8C\u6536\u672C\u9879\u7ED3\u679C"),(0,Pe.createElement)("option",{value:"rework"},"\u9000\u56DE\u5E76\u91CD\u65B0\u6267\u884C\u6574\u6B21\u4EFB\u52A1"))),Fe("\u9A8C\u6536\u610F\u89C1",(0,Pe.createElement)("input",{name:"evidence",required:!0})),(0,Pe.createElement)("button",{type:"submit",disabled:c},"\u63D0\u4EA4\u9A8C\u6536")))),Oe("\u5237\u65B0 CI \u72B6\u6001",()=>{p().catch(b=>l(b.message))}),o&&(0,Pe.createElement)("div",{role:"status"},(0,Pe.createElement)("p",null,"\u5C06\u4EE5\u4E0B\u51ED\u636E\u4FDD\u5B58\u5230 GODBOT_TOKEN_FILE\u3002\u4EC5\u663E\u793A\u4E00\u6B21\u3002"),(0,Pe.createElement)("code",null,o.url),(0,Pe.createElement)("pre",{"data-sensitive":!0},o.token),Oe("\u5DF2\u4FDD\u5B58",()=>r(null))))}var V=Ae(Le(),1);var Qe=Ae(Le(),1);function io(e,t){if(typeof e!="string"||!e.trim())throw new Error(t+" is required");return e.trim()}function jb(e,t){if(!Array.isArray(e.nodes)||!e.nodes.length)throw new Error("A workflow needs at least one node");if(!Array.isArray(e.edges))throw new Error("Workflow edges must be an array");let n=new Map,a=new Map,o=e.nodes.map(c=>{let i=io(c?.id,"Node ID");if(n.has(i))throw new Error("Duplicate workflow node ID");if(n.set(i,[]),a.set(i,[]),!t.has(c.ownerId))throw new Error("Workflow node owner does not belong to this team");let u=c.join??"all";if(!["all","any"].includes(u))throw new Error("Workflow join must be all or any");return{id:i,ownerId:c.ownerId,title:io(c.title,"Node title"),criteria:io(c.criteria,"Acceptance criteria"),join:u}}),r=e.edges.map(c=>{if(!c||!n.has(c.to)||!a.has(c.from))throw new Error("Workflow edge references an unknown node");if(c.from===c.to)throw new Error("A workflow node cannot depend on itself");let i=n.get(c.to);if(i.some(b=>b.from===c.from))throw new Error("Duplicate workflow edge");let{from:u,to:p,when:m}=c;if(!["accepted","contains","not-contains"].includes(m))throw new Error("Unknown workflow edge condition");if(m!=="accepted"&&(typeof c.value!="string"||!c.value.trim()))throw new Error("A text condition needs a value");let g=m==="accepted"?{from:u,to:p,when:m}:{from:u,to:p,when:m,value:c.value};return i.push(g),a.get(u).push(p),g}),s=new Map(o.map(c=>[c.id,n.get(c.id).length])),l=o.filter(c=>!s.get(c.id)).map(c=>c.id);for(let c of l)for(let i of a.get(c))s.set(i,s.get(i)-1),s.get(i)||l.push(i);if(l.length!==o.length)throw new Error("Workflow dependencies contain a cycle");return{name:io(e.name,"Workflow name"),nodes:o,edges:r,incoming:n,order:l}}function Ld(e,t){let{name:n,nodes:a,edges:o}=jb(e,t);return{name:n,nodes:a,edges:o}}var Od="godbot-workflows/v1";function pa(e,t,n=a=>a){return{name:n(e.name),nodes:e.nodes.map(({id:a,title:o,criteria:r,ownerId:s,join:l})=>{let c=t.get(s);if(!c)throw new Error("\u8BF7\u9009\u62E9\u6BCF\u4E2A\u5DE5\u4F5C\u6D41\u8282\u70B9\u7684\u8D1F\u8D23\u4EBA\u3002");return{id:a,title:n(o),criteria:n(r),ownerId:c,join:l}}),edges:e.edges.map(({from:a,to:o,when:r,value:s})=>r==="accepted"?{from:a,to:o,when:r}:{from:a,to:o,when:r,value:n(s)})}}function Pd(e,t){let n=new Set(e.nodes.map(r=>r.ownerId)),a=new Map,o=[];for(let r of t){if(!n.has(r.id))continue;let s="bot-"+o.length;a.set(r.id,s),o.push({ref:s,name:r.name})}return{format:Od,bots:o,workflows:[pa(e,a)]}}function Bd(e){let t=JSON.parse(e);if(![Od,"godbot-team/v1"].includes(t?.format))throw new Error("\u8BF7\u9009\u62E9 Godbot \u5DE5\u4F5C\u6D41\u6216\u56E2\u961F\u6A21\u677F\u6587\u4EF6\u3002");if(!Array.isArray(t.bots)||!t.bots.length||t.bots.length>256)throw new Error("\u6A21\u677F\u7F3A\u5C11\u6709\u6548\u7684\u6210\u5458\u6E05\u5355\u3002");let n=new Set,a=t.bots.map(({ref:o,name:r})=>{if(typeof o!="string"||!/^[a-z][a-z0-9-]{0,45}$/.test(o)||n.has(o)||typeof r!="string"||!r.trim())throw new Error("\u6A21\u677F\u5305\u542B\u91CD\u590D\u6216\u65E0\u6548\u7684\u6210\u5458\u3002");return n.add(o),{ref:o,name:r}});if(!Array.isArray(t.workflows)||!t.workflows.length||t.workflows.length>100)throw new Error("\u8BF7\u9009\u62E9\u5305\u542B\u5DE5\u4F5C\u6D41\u7684\u6A21\u677F\u6587\u4EF6\u3002");return{bots:a,workflows:t.workflows.map(o=>Ld(o,n))}}function zb(e,t){let n=Pd(e,t),a=URL.createObjectURL(new Blob([JSON.stringify(n,null,2)],{type:"application/json"})),o=document.createElement("a");o.href=a,o.download="godbot-workflow.json",o.click(),setTimeout(()=>URL.revokeObjectURL(a),1e3)}function Md({teamId:e,bots:t,workflow:n,client:a,onImported:o}){let[r,s]=(0,Qe.useState)(null),[l,c]=(0,Qe.useState)(0),[i,u]=(0,Qe.useState)(new Map),[p,m]=(0,Qe.useState)(""),[g,b]=(0,Qe.useState)(!1),x=(0,Qe.useRef)(0),f=(0,Qe.useRef)(!1),h=(0,Qe.useRef)(null);(0,Qe.useEffect)(()=>()=>{x.current++},[e]);let y=r?.workflows[l],k=new Set(y?.nodes.map(A=>A.ownerId)),I=r?.bots.filter(A=>k.has(A.ref))??[];async function T(A){let j=++x.current;if(m(""),s(null),!!A)try{if(A.size>4e6)throw new Error("\u6A21\u677F\u6587\u4EF6\u8D85\u8FC7 4 MB\u3002");let U=Bd(await A.text());if(j!==x.current)return;s(U),c(0),u(new Map(U.bots.map(q=>[q.ref,t.find(te=>te.name===q.name)?.id??""]))),h.current=null}catch(U){j===x.current&&m(U.message)}}async function P(){if(f.current)return;let A=x.current;f.current=!0,b(!0),m("");try{let j=pa(y,i),U=JSON.stringify([e,j]);h.current?.key!==U&&(h.current={key:U,id:crypto.randomUUID()});let q=await a.dispatch({action:"workflow.save",teamId:e,...j,requestId:h.current.id});if(A!==x.current)return;await o(q),A===x.current&&s(null)}catch(j){A===x.current&&m(j.message)}finally{f.current=!1,A===x.current&&b(!1)}}return(0,Qe.createElement)("div",{className:"gb-stack"},vt(n&&Oe("\u5BFC\u51FA\u5DE5\u4F5C\u6D41\u6A21\u677F",()=>{try{zb(n,t),m("")}catch(A){m(A.message)}}),(0,Qe.createElement)("label",{className:"gb-workflow-file"},"\u5BFC\u5165\u5DE5\u4F5C\u6D41\u6A21\u677F",(0,Qe.createElement)("input",{type:"file",accept:".json,application/json",disabled:g,onChange:A=>{let j=A.target.files[0];A.target.value="",T(j)}}))),y&&(0,Qe.createElement)("section",{className:"gb-card gb-form","aria-label":"\u5DE5\u4F5C\u6D41\u6A21\u677F\u9884\u89C8"},(0,Qe.createElement)("h3",null,"\u5BFC\u5165\u5DE5\u4F5C\u6D41"),r.workflows.length>1?Fe("\u9009\u62E9\u6A21\u677F\u4E2D\u7684\u5DE5\u4F5C\u6D41",(0,Qe.createElement)("select",{value:l,disabled:g,onChange:A=>c(Number(A.target.value))},r.workflows.map((A,j)=>Tt(String(j),A.name)))):(0,Qe.createElement)("strong",null,y.name),(0,Qe.createElement)("p",null,y.nodes.length+" \u4E2A\u8282\u70B9 \xB7 "+y.edges.length+" \u6761\u8FDE\u7EBF"),I.map(A=>(0,Qe.createElement)("label",{key:A.ref,className:"gb-field"},(0,Qe.createElement)("span",null,A.name+" \u5BF9\u5E94\u7684 Bot"),(0,Qe.createElement)("select",{value:i.get(A.ref)??"",disabled:g,onChange:j=>{let U=j.target.value;u(q=>new Map(q).set(A.ref,U))}},Tt("","\u9009\u62E9\u8D1F\u8D23 Bot"),t.map(j=>Tt(j.id,j.name))))),vt(Oe("\u4FDD\u5B58\u5BFC\u5165\u7684\u5DE5\u4F5C\u6D41",P,{className:"gb-primary",disabled:g||I.some(A=>!i.get(A.ref))}),Oe("\u53D6\u6D88\u5BFC\u5165",()=>{s(null),m("")},{disabled:g}))),p&&(0,Qe.createElement)("p",{role:"alert",className:"gb-error"},p))}var Dd=`.gb-workflows { margin-block-end: 14px; }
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
`;var ga={accepted:"\u9A8C\u6536\u901A\u8FC7",contains:"\u9A8C\u6536\u8BC1\u636E\u5305\u542B","not-contains":"\u9A8C\u6536\u8BC1\u636E\u4E0D\u5305\u542B"},Fb={all:"\u5168\u90E8\u6761\u4EF6\u6EE1\u8DB3",any:"\u4EFB\u4E00\u6761\u4EF6\u6EE1\u8DB3"},co={pending:"\u5F85\u6D3E\u5DE5",skipped:"\u5DF2\u8DF3\u8FC7","needs-review":"\u5F85\u9A8C\u6536",running:"\u8FD0\u884C\u4E2D",completed:"\u5DF2\u5B8C\u6210"},pn=()=>({from:"",to:"",when:"accepted",value:""}),uo=156,In=58,An=72,ba=34,lo=24;function Ub(e,t){let n=new Map(e.map(p=>[p.id,[]])),a=new Map(e.map(p=>[p.id,0])),o=new Map(e.map(p=>[p.id,0]));for(let p of t)n.get(p.from).push(p.to),a.set(p.to,a.get(p.to)+1);let r=e.filter(p=>!a.get(p.id)).map(p=>p.id);for(let p of r)for(let m of n.get(p))o.set(m,Math.max(o.get(m),o.get(p)+1)),a.set(m,a.get(m)-1),a.get(m)||r.push(m);let s=[];for(let p of e)(s[o.get(p.id)]??=[]).push(p);let l=Math.max(1,...s.map(p=>p.length)),c=new Map;for(let p of t)o.get(p.to)>o.get(p.from)+1&&c.set(p,14+c.size*12);let i=lo+c.size*12,u=new Map;return s.forEach((p,m)=>{p.forEach((g,b)=>u.set(g.id,{x:lo+m*(uo+An),y:i+(b+(l-p.length)/2)*(In+ba)}))}),{positions:u,lanes:c,width:lo*2+Math.max(1,s.length)*(uo+An)-An,height:lo+i+l*(In+ba)-ba}}function qb(e,t,n){if(!e.some(o=>o.id===n.from)||!e.some(o=>o.id===n.to))return"\u8BF7\u9009\u62E9\u8FDE\u7EBF\u7684\u8D77\u70B9\u548C\u7EC8\u70B9\u3002";if(n.from===n.to)return"\u8D77\u70B9\u548C\u7EC8\u70B9\u4E0D\u80FD\u662F\u540C\u4E00\u8282\u70B9\u3002";if(t.some(o=>o.from===n.from&&o.to===n.to))return"\u8FD9\u4E24\u4E2A\u8282\u70B9\u4E4B\u95F4\u5DF2\u6709\u8FDE\u7EBF\u3002";if(n.when!=="accepted"&&!n.value.trim())return"\u8BF7\u8F93\u5165\u8981\u5339\u914D\u7684\u9A8C\u6536\u8BC1\u636E\u6587\u672C\u3002";let a=new Set([n.to]);for(let o of a){if(o===n.from)return"\u6B64\u8FDE\u7EBF\u4F1A\u5F62\u6210\u5FAA\u73AF\uFF0C\u8BF7\u66F4\u6362\u8282\u70B9\u3002";for(let r of t)r.from===o&&a.add(r.to)}return""}function _d({nodes:e,edges:t,bots:n,selected:a,picking:o,onNode:r,onEdge:s,disabled:l,execution:c}){let{positions:i,lanes:u,width:p,height:m}=(0,V.useMemo)(()=>Ub(e,t),[e,t]),g="gb-arrow-"+(0,V.useId)().replace(/[^a-zA-Z0-9_-]/g,"");return e.length?(0,V.createElement)("div",{className:"gb-flow-scroll",role:"group","aria-label":c?"\u672C\u6B21\u8FD0\u884C\u7684\u8282\u70B9\u56FE":"\u5DE5\u4F5C\u6D41\u8282\u70B9\u56FE",tabIndex:0},(0,V.createElement)("div",{className:"gb-flow-canvas",style:{width:p,height:m}},(0,V.createElement)("svg",{className:"gb-flow-wires",width:p,height:m,"aria-hidden":!0},(0,V.createElement)("defs",null,(0,V.createElement)("marker",{id:g,markerWidth:8,markerHeight:8,refX:7,refY:4,orient:"auto"},(0,V.createElement)("path",{d:"M0,0 L8,4 L0,8 z",fill:"var(--bt-ink-2)"}))),t.map((b,x)=>{let f=i.get(b.from),h=i.get(b.to),y=f.x+uo,k=f.y+In/2,I=h.x-3,T=h.y+In/2,P=u.get(b),A=P===void 0?`M ${y} ${k} C ${y+An/2} ${k}, ${I-An/2} ${T}, ${I} ${T}`:`M ${y} ${k} H ${y+12} V ${P} H ${I-12} V ${T} H ${I}`;return(0,V.createElement)("g",{key:b.from+"/"+b.to},(0,V.createElement)("path",{d:A,fill:"none",stroke:"var(--bt-ink-2)",strokeWidth:1.7,strokeDasharray:b.when==="accepted"?void 0:"5 4",markerEnd:"url(#"+g+")"}),(0,V.createElement)("path",{d:A,fill:"none",stroke:"transparent",strokeWidth:14,className:"gb-flow-hit",style:c?{cursor:"default"}:void 0,onClick:()=>{l||s?.(x)}},(0,V.createElement)("title",null,ga[b.when]+(b.value?" \xB7 "+b.value:""))))})),e.map(b=>{let x=i.get(b.id),f=c?.get(b.id),h=b.title||"\u672A\u547D\u540D\u8282\u70B9",y=c?co[f?.status]||wn(f?.status):n.find(k=>k.id===b.ownerId)?.name??"\u5F85\u6307\u5B9A\u8D1F\u8D23\u4EBA";return Oe((0,V.createElement)("span",null,(0,V.createElement)("strong",null,h),(0,V.createElement)("small",null,y)),()=>r(b.id),{key:b.id,className:"gb-flow-node",style:{left:x.x,top:x.y,width:uo,height:In},"aria-label":c?"\u67E5\u770B\u8282\u70B9\u4EFB\u52A1 "+h+" \xB7 "+y:(o?"\u8FDE\u63A5\u5230 ":"\u9009\u62E9\u8282\u70B9 ")+h,"aria-pressed":c?void 0:a===b.id,"data-run-status":f?.status,disabled:l||o===b.id||c&&!f?.taskId})}))):Jt("\u6DFB\u52A0\u7B2C\u4E00\u4E2A\u8282\u70B9\uFF0C\u6307\u5B9A\u8D1F\u8D23 Bot\u548C\u9A8C\u6536\u6807\u51C6\u3002")}function Wb({runs:e,workflow:t,tasks:n,onTask:a,activeId:o,onSelect:r}){let s=e.filter(u=>u.workflowId===t.id),l=s.find(u=>u.id===o)??s[0],c=new Set(n.map(u=>u.id)),i=new Map(l?.nodes.map(u=>[u.nodeId,{status:u.status,taskId:c.has(u.taskId)?u.taskId:null}]));return(0,V.createElement)("section",{className:"gb-stack gb-flow-history","aria-label":"\u5DE5\u4F5C\u6D41\u8FD0\u884C\u8BB0\u5F55"},(0,V.createElement)("h3",null,"\u8FD0\u884C\u8BB0\u5F55"),s.length?(0,V.createElement)(V.Fragment,null,Fe("\u9009\u62E9\u8FD0\u884C\u8BB0\u5F55",(0,V.createElement)("select",{value:l.id,onChange:u=>r(u.target.value)},s.map(u=>Tt(u.id,(Hn(u.createdAt)||u.id.slice(0,8))+" \xB7 v"+u.workflowRevision+" \xB7 "+(co[u.status]||wn(u.status)))))),(0,V.createElement)("div",{key:"details",className:"gb-stack"},vt(Uo(l.status,co[l.status]||wn(l.status)),(0,V.createElement)("small",null,l.id)),l.definition&&(0,V.createElement)("details",{className:"gb-flow-run-graph"},(0,V.createElement)("summary",null,"\u672C\u6B21\u8FD0\u884C\u7684\u6D41\u7A0B\u56FE"),(0,V.createElement)("small",null,l.name+" \xB7 v"+l.workflowRevision),(0,V.createElement)(_d,{nodes:l.definition.nodes,edges:l.definition.edges,execution:i,onNode:u=>a(i.get(u).taskId)})),(0,V.createElement)("ul",{className:"gb-flow-run-nodes"},l.nodes.map(u=>{let p=n.find(g=>g.id===u.taskId),m=u.title||p?.title||t.nodes.find(g=>g.id===u.nodeId)?.title||u.nodeId;return(0,V.createElement)("li",{key:u.nodeId},(0,V.createElement)("span",null,m),Uo(u.status,co[u.status]||wn(u.status)),u.taskId&&Oe("\u67E5\u770B\u4EFB\u52A1",()=>a(u.taskId),{"aria-label":"\u67E5\u770B\u4EFB\u52A1 "+m,disabled:!p}))})))):Jt("\u8FD9\u4E2A\u5DE5\u4F5C\u6D41\u8FD8\u6CA1\u6709\u8FD0\u884C\u8BB0\u5F55\u3002"))}function jd({workspace:e,bots:t,tasks:n,client:a,refresh:o,readOnly:r,onTask:s,focusWorkflowId:l,focusRunId:c,onLocate:i}){let[u,p]=(0,V.useState)(null),[m,g]=(0,V.useState)(null),[b,x]=(0,V.useState)(!1),[f,h]=(0,V.useState)(""),[y,k]=(0,V.useState)(pn),[I,T]=(0,V.useState)(null),[P,A]=(0,V.useState)(""),[j,U]=(0,V.useState)(null),[q,te]=(0,V.useState)(!1),[J,ae]=(0,V.useState)(""),[le,Ee]=(0,V.useState)(""),[ne,ue]=(0,V.useState)(""),[Be,Ie]=(0,V.useState)(c??""),[Xe,Me]=(0,V.useState)(0),[Ze]=(0,V.useState)(()=>{try{return $t(window.sessionStorage)}catch{return $t()}}),me=(0,V.useRef)(!1),xe=(0,V.useRef)(!1),je=(0,V.useRef)(0),B=(0,V.useRef)(!1),C=e.id;(0,V.useEffect)(()=>(me.current=!0,()=>{me.current=!1}),[]),(0,V.useEffect)(()=>{let $=!0,fe;async function Ye(){let ot=je.current;try{let et=await a.dispatch({action:"workflow.list",teamId:C});if(!$||ot!==je.current)return;p(et),g(It=>It??et.workflows.find(pt=>pt.id===l)??et.workflows[0]??null),Ee("")}catch(et){$&&ot===je.current&&Ee(et.message||String(et))}finally{$&&(fe=setTimeout(Ye,document.hidden?3e4:3500))}}return Ye(),()=>{$=!1,clearTimeout(fe)}},[a,C,Xe,l]);let S=u?.workflows.find($=>$.id===m?.id),N=b?m:S??m??u?.workflows[0],D=N?.nodes.find($=>$.id===f)??N?.nodes[0],z=q||r;function Z(){je.current++,Me($=>$+1)}B.current=b&&(m.id||m.name||m.nodes.length);function re($){h($?.nodes[0]?.id??""),k(pn()),T(null),A(""),U(null),ae(""),ue(""),Ie("")}function ve($){let fe=$?u.workflows.find(Ye=>Ye.id===$):{name:"",nodes:[],edges:[]};g(fe),x(!$),re(fe),$&&i?.($)}function H($){if(b&&(m.id||m.name||m.nodes.length))return U({id:$});ve($)}function L($){z||(x(!0),g({...N,...$}),ae(""),ue(""))}function W(){let $="node-"+crypto.randomUUID(),fe={id:$,title:"\u8282\u70B9 "+(N.nodes.length+1),ownerId:t.find(Ye=>Ye.id===e.leadId)?.id??t[0]?.id??"",criteria:"",join:"all"};L({nodes:[...N.nodes,fe]}),h($),A("")}function ze($){L({nodes:N.nodes.map(fe=>fe.id===D.id?{...fe,...$}:fe)})}function De(){let $=N.nodes.filter(fe=>fe.id!==D.id);L({nodes:$,edges:N.edges.filter(fe=>fe.from!==D.id&&fe.to!==D.id)}),h($[0]?.id??""),$e()}function $e(){k(pn()),T(null),A("")}function ge($){b||L({});let fe=N.edges[$];k({...pn(),...fe}),T($),A(""),ae("")}function Re($){P?(k({...pn(),from:P,to:$}),A(""),ae("")):h($)}function qe(){let $=N.edges.filter((pt,xt)=>xt!==I),fe=qb(N.nodes,$,y);if(fe)return ae(fe);let{from:Ye,to:ot,when:et}=y,It={from:Ye,to:ot,when:et,...et==="accepted"?{}:{value:y.value.trim()}};L({edges:I===null?[...$,It]:N.edges.map((pt,xt)=>xt===I?It:pt)}),$e()}async function Xt($,fe,Ye){if(!xe.current){xe.current=!0,te(!0),ue(""),ae("");try{let ot={action:$,teamId:C,...fe},et=await Ze.begin(ot),It=await a.dispatch({...ot,requestId:et.id});if(Ze.complete(et),!me.current)return;Ye(It),Z(),o()}catch(ot){me.current&&(ae(ot.message||String(ot)),Z())}finally{xe.current=!1,me.current&&te(!1)}}}function bo(){if(!N.name.trim())return ae("\u8BF7\u8F93\u5165\u5DE5\u4F5C\u6D41\u540D\u79F0\u3002");if(!N.nodes.length)return ae("\u8BF7\u81F3\u5C11\u6DFB\u52A0\u4E00\u4E2A\u8282\u70B9\u3002");let $=N.nodes.find(pt=>!pt.title.trim()||!pt.criteria.trim()||!t.some(xt=>xt.id===pt.ownerId));if($)return h($.id),ae("\u8BF7\u586B\u5199\u6240\u9009\u8282\u70B9\u7684\u540D\u79F0\u3001\u8D1F\u8D23\u4EBA\u548C\u9A8C\u6536\u6807\u51C6\u3002");if(y.from||y.to||I!==null)return ae("\u8BF7\u5148\u5E94\u7528\u6216\u53D6\u6D88\u6B63\u5728\u7F16\u8F91\u7684\u8FDE\u7EBF\u3002");let{id:fe,revision:Ye,name:ot,nodes:et,edges:It}=N;Xt("workflow.save",{...fe?{id:fe,expectedRevision:Ye}:{},name:ot.trim(),nodes:et,edges:It},pt=>{g(pt),p(xt=>({workflows:[pt,...(xt?.workflows??[]).filter(Pt=>Pt.id!==pt.id)],runs:xt?.runs??[]})),x(!1),ue("\u5DF2\u4FDD\u5B58\u5DE5\u4F5C\u6D41 v"+pt.revision),i?.(pt.id)})}function go(){let{id:$,revision:fe}=N;Xt("workflow.run",{id:$,expectedRevision:fe},Ye=>{p(ot=>({workflows:ot.workflows,runs:[Ye,...ot.runs.filter(et=>et.id!==Ye.id)]})),Ie(Ye.id),ue("\u5DF2\u542F\u52A8\u5DE5\u4F5C\u6D41 v"+fe),i?.($,Ye.id)})}function Zt($){p(fe=>({workflows:[$,...(fe?.workflows??[]).filter(Ye=>Ye.id!==$.id)],runs:fe?.runs??[]})),B.current||xe.current?U({id:$.id}):(g($),x(!1),re($),i?.($.id)),Z()}let St={disabled:z},en=()=>[Tt("","\u8BF7\u9009\u62E9"),...N.nodes.map($=>Tt($.id,$.title||"\u672A\u547D\u540D\u8282\u70B9"))],Ln=b&&S&&S.revision!==N.revision;function mt($,fe){b||L({}),k({...y,[$]:fe}),ae(""),A("")}return(0,V.createElement)("section",{className:"gb-section gb-stack gb-workflows","aria-label":"\u5DE5\u4F5C\u6D41"},(0,V.createElement)("style",null,Dd),(0,V.createElement)("div",{className:"gb-sectionhead"},(0,V.createElement)("h2",null,"\u5DE5\u4F5C\u6D41"),vt(Oe("\u65B0\u5EFA\u5DE5\u4F5C\u6D41",()=>H(""),{disabled:z||!u||!t.length}),N?.id&&Oe("\u8FD0\u884C\u5DE5\u4F5C\u6D41",go,{className:"gb-primary",disabled:z||b||!!y.from||!!y.to}))),(0,V.createElement)("fieldset",{className:"gb-flow-files",disabled:z},(0,V.createElement)(Md,{teamId:C,bots:t,workflow:u?.workflows.find($=>$.id===N?.id),client:a,onImported:Zt})),le&&(0,V.createElement)("div",{className:"gb-alert",role:"alert"},le," ",Oe("\u91CD\u65B0\u52A0\u8F7D",Z)),!u&&!le&&Jt("\u6B63\u5728\u8BFB\u53D6\u5DE5\u4F5C\u6D41\u2026"),u&&!N&&Jt(t.length?"\u8FD8\u6CA1\u6709\u4FDD\u5B58\u7684\u5DE5\u4F5C\u6D41\u3002":"\u5728 Bot \u8BBE\u7F6E\u4E2D\u521B\u5EFA Bot \u540E\u5373\u53EF\u5206\u914D\u5DE5\u4F5C\u6D41\u8282\u70B9\u3002"),u?.workflows.length>0&&Fe("\u9009\u62E9\u5DE5\u4F5C\u6D41",(0,V.createElement)("select",{value:N?.id||"",disabled:q,onChange:$=>H($.target.value)},!N?.id&&Tt("","\u65B0\u5DE5\u4F5C\u6D41"),u.workflows.map($=>Tt($.id,$.name)))),j&&(0,V.createElement)("div",{className:"gb-alert",role:"alert"},"\u653E\u5F03\u672A\u4FDD\u5B58\u7684\u66F4\u6539\uFF1F",vt(Oe("\u653E\u5F03\u66F4\u6539",()=>ve(j.id)),Oe("\u7EE7\u7EED\u7F16\u8F91",()=>U(null)))),N&&(0,V.createElement)("div",{className:"gb-stack"},Fe("\u5DE5\u4F5C\u6D41\u540D\u79F0",(0,V.createElement)("input",{...St,value:N.name,onChange:$=>L({name:$.target.value})})),(0,V.createElement)("div",{className:"gb-sectionhead"},(0,V.createElement)("h3",null,"\u8282\u70B9\u4E0E\u8FDE\u7EBF"),Oe("\u6DFB\u52A0\u8282\u70B9",W,{disabled:z||!t.length})),P&&vt((0,V.createElement)("p",{role:"status"},"\u8BF7\u9009\u62E9\u8FDE\u7EBF\u7684\u7EC8\u70B9\u8282\u70B9\u3002"),Oe("\u53D6\u6D88\u9009\u62E9",$e)),(0,V.createElement)(_d,{nodes:N.nodes,edges:N.edges,selected:D?.id,bots:t,picking:P,onNode:Re,onEdge:ge,disabled:q}),D&&(0,V.createElement)("div",{className:"gb-flow-panel"},Fe("\u8282\u70B9\u540D\u79F0",(0,V.createElement)("input",{...St,value:D.title,onChange:$=>ze({title:$.target.value})})),Fe("\u8D1F\u8D23\u4EBA",(0,V.createElement)("select",{...St,value:D.ownerId,onChange:$=>ze({ownerId:$.target.value})},t.map($=>Tt($.id,$.name)))),Fe("\u9A8C\u6536\u6807\u51C6",(0,V.createElement)("textarea",{...St,value:D.criteria,rows:2,onChange:$=>ze({criteria:$.target.value})})),Fe("\u6C47\u5408\u6761\u4EF6",(0,V.createElement)("select",{...St,value:D.join??"all",onChange:$=>ze({join:$.target.value})},Object.entries(Fb).map(([$,fe])=>Tt($,fe)))),vt(Oe("\u4ECE\u6B64\u8282\u70B9\u8FDE\u7EBF",()=>{b||L({}),$e(),A(D.id),k({...pn(),from:D.id})},{disabled:z||N.nodes.length<2}),Oe("\u5220\u9664\u8282\u70B9",De,{disabled:z,className:"gb-danger"}))),N.nodes.length>1&&(0,V.createElement)("div",{className:"gb-stack gb-flow-links"},(0,V.createElement)("h3",null,"\u8FDE\u7EBF"),N.edges.length>0&&(0,V.createElement)("ul",{className:"gb-flow-edge-list"},N.edges.map(($,fe)=>{let Ye=ot=>N.nodes.find(et=>et.id===ot)?.title||"\u672A\u547D\u540D\u8282\u70B9";return(0,V.createElement)("li",{key:$.from+"/"+$.to},Oe(Ye($.from)+" \u2192 "+Ye($.to)+" \xB7 "+ga[$.when]+($.value?" "+$.value:""),()=>ge(fe),{disabled:z,"aria-pressed":I===fe}))})),(0,V.createElement)("div",{className:"gb-flow-panel"},Fe("\u8D77\u70B9",(0,V.createElement)("select",{...St,value:y.from,onChange:$=>mt("from",$.target.value)},en())),Fe("\u7EC8\u70B9",(0,V.createElement)("select",{...St,value:y.to,onChange:$=>mt("to",$.target.value)},en())),Fe("\u8FDE\u7EBF\u6761\u4EF6",(0,V.createElement)("select",{...St,value:y.when,onChange:$=>mt("when",$.target.value)},Object.entries(ga).map(([$,fe])=>Tt($,fe)))),y.when!=="accepted"&&Fe("\u5339\u914D\u6587\u672C",(0,V.createElement)("input",{...St,value:y.value,onChange:$=>mt("value",$.target.value)})),vt(Oe(I===null?"\u6DFB\u52A0\u8FDE\u7EBF":"\u66F4\u65B0\u8FDE\u7EBF",qe,{disabled:z||!y.from||!y.to}),I!==null&&Oe("\u5220\u9664\u8FDE\u7EBF",()=>{L({edges:N.edges.filter(($,fe)=>fe!==I)}),$e()},{disabled:z}),(I!==null||y.from||y.to)&&Oe("\u53D6\u6D88\u8FDE\u7EBF\u7F16\u8F91",$e,{disabled:q})))),Ln&&(0,V.createElement)("div",{className:"gb-alert",role:"alert"},"\u5DE5\u4F5C\u6D41\u5DF2\u88AB\u66F4\u65B0\u3002",Oe("\u8F7D\u5165\u6700\u65B0\u7248\u672C",()=>H(S.id))),J&&(0,V.createElement)("p",{className:"gb-alert",role:"alert"},J),ne&&(0,V.createElement)("p",{role:"status"},ne),b&&vt(Oe("\u4FDD\u5B58\u5DE5\u4F5C\u6D41",bo,{className:"gb-primary",disabled:z||Ln}),N.id&&Oe("\u64A4\u9500\u66F4\u6539",()=>ve(N.id),{disabled:q})),N.id&&!b&&(0,V.createElement)("details",null,(0,V.createElement)("summary",null,"\u4ECE CI \u8FD0\u884C \xB7 v"+N.revision),(0,V.createElement)("code",{className:"gb-flow-command"},"godbot run --workflow "+N.id+" --revision "+N.revision+" --wait")),N.id&&(0,V.createElement)(Wb,{key:N.id,runs:u?.runs??[],workflow:N,tasks:n,activeId:Be,onTask:s,onSelect:$=>{Ie($),i?.(N.id,$)}})))}var Ke=Ae(Le(),1);var Gb={none:"\u672A\u5171\u4EAB",view:"\u67E5\u770B",chat:"\u804A\u5929\u548C\u4E0A\u4F20",manage:"\u7BA1\u7406\u4E0E\u5BA1\u6279"};function zd({team:e,client:t}){let[n,a]=(0,Ke.useState)(null),[o,r]=(0,Ke.useState)(""),[s,l]=(0,Ke.useState)(""),[c,i]=(0,Ke.useState)(!1),u=(b,x={})=>t.dispatch({action:"automation.people."+b,teamId:e.id,...x});async function p(){a(await u("list"))}async function m(b,x){i(!0),l(""),r("");try{let f=await u(b,x);f.url&&r(f.url),await p()}catch(f){l(f.message)}finally{i(!1)}}let g=b=>(0,Ke.createElement)("form",{key:b.id+JSON.stringify(b.permissions),className:"gb-form",onSubmit:x=>{x.preventDefault();let f=new FormData(x.currentTarget),h=[...f].filter(([y,k])=>y!=="oidcEmail"&&k!=="none");m("permissions",{id:b.id,revision:b.revision??0,permissions:Object.fromEntries(h),...n.sso?{oidcEmail:f.get("oidcEmail")}:{}})}},(0,Ke.createElement)("h4",null,b.name),...n.resources.map(x=>Fe(x.name+" \xB7 "+{native:"\u539F\u751F",bot:"Bot",room:"\u7FA4"}[x.kind],(0,Ke.createElement)("select",{name:x.id,defaultValue:b.permissions[x.id]||"none"},...Object.entries(Gb).map(([f,h])=>(0,Ke.createElement)("option",{key:f,value:f},h))))),(0,Ke.createElement)("button",{type:"submit",disabled:c},"\u4FDD\u5B58\u6743\u9650"),n.sso&&Fe("\u7EC4\u7EC7\u8D26\u53F7\u90AE\u7BB1",(0,Ke.createElement)("input",{type:"email",name:"oidcEmail",defaultValue:b.oidcEmail??""})),Oe("\u751F\u6210\u65B0\u8BBE\u5907\u9080\u8BF7",()=>{m("invite",{id:b.id})},{disabled:c}),Oe("\u64A4\u9500\u8BE5\u7528\u6237",()=>{m("revoke",{id:b.id})},{disabled:c}));return(0,Ke.createElement)("details",{className:"gb-card",onToggle:b=>{b.currentTarget.open?p().catch(x=>l(x.message)):r("")}},(0,Ke.createElement)("summary",null,"\u591A\u4EBA\u5171\u4EAB\u4E0E\u5BA1\u8BA1"),(0,Ke.createElement)("p",null,"\u6309\u4EBA\u9009\u62E9\u53EF\u89C1\u4F1A\u8BDD\u3002\u5171\u4EAB\u540E\uFF0C\u8BE5\u4F1A\u8BDD\u5DF2\u6709\u7684\u6D88\u606F\u3001\u4EFB\u52A1\u8BC1\u636E\u548C\u9644\u4EF6\u4E5F\u53EF\u8BFB\u53D6\u3002"),s&&(0,Ke.createElement)("p",{role:"alert",className:"gb-error"},s),(0,Ke.createElement)("form",{className:"gb-form",onSubmit:b=>{b.preventDefault();let x=new FormData(b.currentTarget);m("invite",{name:x.get("name"),email:x.get("email")})}},Fe("\u7528\u6237\u540D\u79F0",(0,Ke.createElement)("input",{name:"name",required:!0,maxLength:100})),n?.sso&&Fe("\u7EC4\u7EC7\u8D26\u53F7\u90AE\u7BB1",(0,Ke.createElement)("input",{name:"email",type:"email",placeholder:"\u53EF\u9009"})),(0,Ke.createElement)("button",{type:"submit",disabled:c},"\u521B\u5EFA\u4E2A\u4EBA\u9080\u8BF7")),o&&(0,Ke.createElement)("div",{role:"status","data-sensitive":!0},(0,Ke.createElement)("p",null,"\u4E2A\u4EBA\u9080\u8BF7\u53EF\u7528\u4E00\u6B21\uFF0C15 \u5206\u949F\u5185\u6709\u6548\u3002"),(0,Ke.createElement)("code",null,o)),...(n?.people??[]).filter(b=>!b.revoked).map(g),!!n?.audit.length&&(0,Ke.createElement)("details",null,(0,Ke.createElement)("summary",null,"\u64CD\u4F5C\u8BB0\u5F55"),(0,Ke.createElement)("ul",null,...n.audit.map(b=>(0,Ke.createElement)("li",{key:b.id},b.createdAt+" \xB7 "+(n.people.find(x=>x.id===b.actor)?.name??b.actor)+" \xB7 "+b.action+(b.resource?" \xB7 "+b.resource:""))))))}function Vb(e){let[t,n]=(0,Ue.useState)(null),[a,o]=(0,Ue.useState)(""),[r,s]=(0,Ue.useState)(null),[l]=(0,Ue.useState)(()=>{try{return $t(window.sessionStorage)}catch{return $t()}}),[c,i]=(0,Ue.useState)([]),u=(0,Ue.useRef)(0),p=(0,Ue.useRef)(new Set),m=(0,Ue.useRef)(!1),g=(0,Ue.useCallback)(async()=>{let x=++u.current;try{let f=await e.dispatch({action:"team-workspace.management"});if(!f?.workspace?.id||!Array.isArray(f.bots)||!Array.isArray(f.tasks))throw new Error("\u5C1A\u672A\u53D6\u5F97 Bot \u56E2\u961F\u7684\u4EFB\u52A1\u677F\u3002");m.current&&x===u.current&&(n(f),o(""))}catch(f){m.current&&x===u.current&&o(f.message||String(f))}},[e]);(0,Ue.useEffect)(()=>{m.current=!0;let x,f=!1,h=async()=>{await g(),f||(x=setTimeout(h,document.hidden?8e3:1300))},y=()=>{document.hidden||g()};return h(),document.addEventListener("visibilitychange",y),()=>{m.current=!1,f=!0,u.current++,clearTimeout(x),document.removeEventListener("visibilitychange",y)}},[g]);let b=async(x,f)=>{let h=`${x.action}/${x.taskId??x.id??x.ownerId??""}`;if(p.current.has(h))return{ok:!1};p.current.add(h),i([...p.current]),s(null);let y;try{let k=await l.begin(x);y=await e.dispatch({...x,requestId:k.id}),l.complete(k)}catch(k){return m.current&&s({message:k.message||String(k),retry:()=>b(x,f)}),{ok:!1}}finally{m.current&&await g(),p.current.delete(h),m.current&&i([...p.current])}return m.current&&f?.(y),{ok:!0,value:y}};return{data:t,refresh:g,run:b,offline:a,error:r,clearError:()=>s(null),pending:c.length>0}}function $d({client:e,actions:t,page:n,focus:a,readOnly:o}){let{data:r,run:s,refresh:l,pending:c,error:i,offline:u,clearError:p}=Vb(e),m=r?.workspace,g=r?.bots??[],b=!!(o||r?.readOnly),x=h=>t.openWorkBoard({taskId:h});function f(h){t.closeSettings(),t.openSession(h.id)}return(0,Ue.createElement)("div",{className:"gb-task-settings gb-stack"},(0,Ue.createElement)("div",{className:"gb-row gb-task-toolbar"},n==="tasks"&&(0,Ue.createElement)("button",{type:"button",className:"bt-soft bt-soft-sm",onClick:()=>t.openWorkBoard(a?.taskId?{taskId:a.taskId}:{})},"\u6253\u5F00\u5DE5\u4F5C\u770B\u677F"),(0,Ue.createElement)("button",{type:"button",className:"bt-soft bt-soft-sm",onClick:l},"\u5237\u65B0"),n==="tasks"&&!b&&(0,Ue.createElement)("button",{type:"button",className:"bt-send bt-soft-sm",onClick:()=>t.openSettings("automation",{kind:"workflow"})},"\u5B89\u6392\u5DE5\u4F5C\u6D41")),u&&(0,Ue.createElement)("div",{className:"gb-alert",role:"status"},"\u8FDE\u63A5\u4E2D\u65AD\uFF0C\u6B63\u5728\u91CD\u8BD5 \xB7 "+u),i&&(0,Ue.createElement)("div",{className:"gb-alert",role:"alert"},(0,Ue.createElement)("span",null,i.message),vt(Oe("\u91CD\u8BD5\u539F\u8BF7\u6C42",i.retry),Oe("\u5173\u95ED",p))),m?n==="limits"?!b&&(0,Ue.createElement)(Ad,{client:e,bots:g,models:r.dshModels??[]}):(0,Ue.createElement)("div",{className:"gb-stack"},(0,Ue.createElement)(nl,{workspace:m,bots:g,tasks:r.tasks,run:s,pending:c,readOnly:b,focusTask:a,openBot:f}),(0,Ue.createElement)(jd,{key:JSON.stringify([a?.workflowId,a?.workflowRunId]),workspace:m,bots:g,tasks:r.tasks,client:e,refresh:l,readOnly:b,focusWorkflowId:a?.workflowId,focusRunId:a?.workflowRunId,onTask:x,onLocate:(h,y)=>t.locationRoute?.navigate(vr("tasks",{workflowId:h,workflowRunId:y}))}),!b&&(0,Ue.createElement)(Rd,{client:e,team:m}),!b&&(0,Ue.createElement)(zd,{client:e,team:m})):Jt("\u6B63\u5728\u8BFB\u53D6 Bot \u56E2\u961F\u2026"))}function ma(e){return Object.values(e.sessions.list.getSnapshot().byId??{}).find(t=>t?.retainedBy?.mainView>0)?.id}function Fd({current:e,onEmpty:t,waitMs:n,schedule:a=setTimeout,cancel:o=clearTimeout}){let r,s,l=0,c=!1;function i(){o(s),s=void 0,r=void 0}function u(p){return!c&&(!r||p===r.target)}return{open(p,m,g){if(c)return;let b=++l,x=()=>!c&&l===b,f=e(),h=r?.target===p;i(),(f!==p||h||g!==void 0)&&(r={from:f,target:p});let y=I=>{throw x()&&(i(),g!==void 0&&e()==null&&t(p)),I},k=()=>{if(x()){r&&(s=a(()=>{!x()||!r||(i(),e()==null&&t(p))},n));try{m(p)}catch(I){y(I)}}};return g===void 0?k():g().then(I=>(k(),I),y)},observe(p){r&&p!=null&&p!==r.from&&p!==r.target&&(l+=1,i())},async recover(p,m){let g=e();if(!u(g))return;let b=l;m&&await m(),u(g)&&l===b&&e()===g&&p()},dispose(){c=!0,i()}}}var Hb=new Map([["local-claude-code","Claude Code"],["local-codex-cli","Codex"],["local-antigravity","Antigravity"],["local-opencode","OpenCode"]]),fa=new Set(["model","effort","permissions"]),Kb=3e4,ha=new WeakMap,Ud="godbot:bot-goal";function qd(e,t,n,{goalFace:a}={}){let o=new Map,r;try{r=globalThis.sessionStorage}catch{}let s=$t(r),l=new Map,c=new Map;function i(h){let y=e.getSnapshot(),k=y.byId?.[h.sessionId];if(y.readOnly||!k||y.roomsById?.[h.sessionId]||(k.sessionId??k.id)!==h.sessionId)return;let I=k.model??k.appliedModel??y.defaultModel,T=typeof I=="string"?I.split("/")[0]:void 0,P=Hb.get(T);if(P)return{botId:k.id,agent:P,route:T,key:JSON.stringify([k.id,h.sessionId,I,k.workDir,y.workspace])}}function u(h){let y=o.get(h.botId);return y?.key===h.key&&y.expires>Date.now()||(y={key:h.key,expires:1/0},o.set(h.botId,y),y.ready=Promise.resolve().then(()=>n.slashCommands({botId:h.botId})).then(k=>(k=k.filter(I=>I.name!=="goal"),y.commands=k,y.expires=Date.now()+Kb,k),k=>{throw o.get(h.botId)===y&&o.delete(h.botId),k})),y}function p(h,y){if(i(h)?.key!==y.key)throw new Error("Bot \u7684\u8FD0\u884C\u8BBE\u7F6E\u6216\u5BF9\u8BDD\u5DF2\u5207\u6362\uFF0C\u8BF7\u91CD\u65B0\u9009\u62E9\u547D\u4EE4\u3002")}function m(h,y,k){let I=k.name;return{name:I,token:"/"+I+" ",hint:k.inputHint||k.description,async submit(T,P,A){if(p(h,y),A?.length)throw new Error("\u8BF7\u5C06\u9644\u4EF6\u4F5C\u4E3A\u5355\u72EC\u7684\u6D88\u606F\u53D1\u9001\uFF0C\u539F\u751F\u547D\u4EE4\u4EC5\u63A5\u6536\u6587\u672C\u3002");if(k.kind==="terminal")return fa.has(I)&&!T.trim()?(t.openBotDetails(y.botId),{kind:"success"}):I==="status"&&!T.trim()?(t.showDetails(h.sessionId),{kind:"success"}):{kind:"error",text:fa.has(I)?`\u8BF7\u4F7F\u7528 /${I} \u6253\u5F00\u8FD9\u4E2A Bot \u7684\u8BBE\u7F6E\u5E76\u9009\u62E9\u503C\u3002`:`/${I} \u9700\u8981\u5728 ${y.agent} \u7EC8\u7AEF\u4E2D\u4F7F\u7528\u3002`};let j={botId:y.botId,sessionId:h.sessionId,expectedRoute:y.route,name:I,args:T},U=await s.begin(j);return await n.runSlash({...j,requestId:U.id}),s.complete(U),{kind:"success"}}}}async function g(h,y){let k=l.get(h.sessionId),I=k&&a?.(),{token:T="goal",...P}=I??{},A=I?await k.resolveClaim("/"+T,y).catch(()=>{}):void 0;if(A===void 0){c.delete(h.sessionId);return}return c.set(h.sessionId,A),{...P,name:"goal",value:Ud}}let b=(h,y)=>h?.find(k=>"/"+k.name===y),x=(h,y)=>y==="/goal"&&e.getSnapshot().byId?.[h.sessionId]!==void 0;async function f(h,y,k){let I=i(h);if(!I||!y?.startsWith("/")||y.length<2||x(h,y))return;let T=await u(I).ready;k?.throwIfAborted(),p(h,I);let P=b(T,y);if(P)return m(h,I,P)}return{trigger:"/",name:"godbot-native-agent",order:-100,showGroupTitle:!1,usesHostGoal:x,accepts:h=>!!i(h),attach(h,y){return l.set(h,y),()=>{l.get(h)===y&&(l.delete(h),c.delete(h))}},async candidates(h,{position:y,query:k,signal:I}){let T=i(h);if(!T||y!=="leading")return[];let[P,A]=await Promise.all([u(T).ready,k===""?g(h,I):void 0]);if(I?.throwIfAborted(),i(h)?.key!==T.key)return[];let j=k.toLowerCase(),U=P.filter(te=>te.name.toLowerCase().includes(j));if(j){let te=({name:J})=>J.toLowerCase()===j?0:J.toLowerCase().startsWith(j)?1:2;U.sort((J,ae)=>te(J)-te(ae))}let q=U.map(te=>{let J=te.kind!=="terminal"?"":fa.has(te.name)?"Bot \u8BBE\u7F6E":te.name==="status"?"\u4F1A\u8BDD\u72B6\u6001":"CLI \u7EC8\u7AEF";return{name:"/"+te.name,section:T.agent,value:T.key,description:[J,te.description].filter(Boolean).join(" \xB7 "),hint:te.inputHint}});return A?[A,...q]:q},onPick({action:h,session:y,candidate:k}){if(h==="drill")return;if(k.value===Ud){let A=c.get(y.sessionId);return A?{claim:A}:void 0}let I=i(y);if(!I||k.value!==I.key)return;let T=o.get(I.botId),P=T?.key===I.key&&b(T.commands,k.name);if(P)return{claim:m(y,I,P)}},matchSpace(h,y){let k=i(h);if(!k)return;let I=o.get(k.botId),T=I?.key===k.key&&b(I.commands,y);if(T)return{claim:m(h,k,T)}},async matchEnter(h,y,k,I){let T=await f(h,y.trim().split(/\s/u,1)[0],k);if(T){if(I?.attachments>0)throw new Error("\u8BF7\u5C06\u9644\u4EF6\u4F5C\u4E3A\u5355\u72EC\u7684\u6D88\u606F\u53D1\u9001\uFF0C\u539F\u751F\u547D\u4EE4\u4EC5\u63A5\u6536\u6587\u672C\u3002");return{claim:T}}},matchClaim:f}}function Wd(e,t,n){if(!e)return;let a=ha.get(e);if(a?.source===t)return a.count++,a.release;let o={sessionId:n},r=t.attach?.(n,e),s=e.adjudicate,l=e.resolveClaim,c=e.arbitrate,i=async(f,h,y)=>await t.matchEnter(o,f,h,y)??s.call(e,f,h,y),u=async(f,h)=>await t.matchClaim(o,f,h)??l.call(e,f,h);e.adjudicate=i,e.resolveClaim=u;let p=e.menu?.getSnapshot(),m=!1,g=e.menu?.subscribe(()=>{let f=e.menu.getSnapshot();!f.open||f.generation!==p?.generation?m=!1:f.groups===p.groups&&f.highlight!==p.highlight&&(m=!0);let h=f.groups.find(k=>k.source===t.name),y=p?.groups.some(k=>k.source===t.name&&k.status==="pending");p=f,!m&&y&&h?.status==="ready"&&h.items.length&&f.highlight?.source!==t.name&&e.hover(t.name,0)}),b=(f,h)=>{if(!h&&p?.open&&p.hit?.position==="leading"&&(f==="enter"||f==="tab")){if(f==="enter"&&!m&&t.usesHostGoal(o,"/"+p.hit.query))return"pass";let y=p.groups.find(k=>k.source===t.name);if(!m&&y?.status==="pending"&&t.accepts(o))return"consumed";if(f==="enter"&&p.highlight?.source===t.name&&y?.items[p.highlight.index]?.name==="/"+p.hit.query)return"pass"}return c.call(e,f,h)};c&&(e.arbitrate=b);let x={source:t,count:1,release(){--x.count>0||(g?.(),r?.(),e.adjudicate===i&&(e.adjudicate=s),e.resolveClaim===u&&(e.resolveClaim=l),e.arbitrate===b&&(e.arbitrate=c),ha.delete(e))}};return ha.set(e,x),x.release}var Gd=`.gb-automation, .gb-auto-list-view, .gb-auto-editor, .gb-auto-fields, .gb-auto-detail, .gb-auto-history, .gb-auto-issued {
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
`;var _=Ae(Le(),1);var Hd={person:"\u4EBA\u5DE5",schedule:"\u65E5\u7A0B",workflow:"\u4EBA\u5DE5\u542F\u52A8\u5DE5\u4F5C\u6D41",ci:"CI",webhook:"Webhook",github:"GitHub",handoff:"Bot \u8F6C\u6D3E",service:"\u540E\u53F0\u670D\u52A1",unknown:"\u5F85\u786E\u8BA4",unattended:"\u65E0\u4EBA\u503C\u5B88",any:"\u5168\u90E8\u6765\u6E90"},Kd=({title:e,action:t=null,className:n="",children:a})=>(0,_.createElement)("section",{className:`bt-set-section ${n}`.trim()},t?(0,_.createElement)("div",{className:"bt-la-sec-head"},(0,_.createElement)("h3",null,e),t):e?(0,_.createElement)("h3",null,e):null,(0,_.createElement)("div",{className:"bt-set-card"},a)),Jd=({label:e,hint:t,children:n,className:a=""})=>(0,_.createElement)("div",{className:`bt-set-row ${a}`.trim()},(0,_.createElement)("div",{className:"bt-set-copy"},(0,_.createElement)("span",null,e),t?(0,_.createElement)("span",{className:"bt-set-hint"},t):null),n?(0,_.createElement)("div",{className:"bt-set-control"},n):null);function Yd(e,t,n="list"){let[a,o]=(0,_.useState)(),[r,s]=(0,_.useState)(!1),[l,c]=(0,_.useState)(""),i=(0,_.useRef)(!1),u=(0,_.useCallback)((m,g)=>e.dispatch({action:t+"."+m,...g}),[e,t]);(0,_.useEffect)(()=>{let m=!1;return u(n).then(g=>{m||o(g)},g=>{m||c(g.message)}),()=>{m=!0}},[u,n]);async function p(m,g,b){if(!i.current){i.current=!0,s(!0),c("");try{let x=await u(m,g);b?b(x,o):o(x)}catch(x){c(x.message)}finally{i.current=!1,s(!1)}}}return{busy:r,error:l,data:a,perform:p,setError:c}}var Vd={title:"\u4EA4\u4ED8\u786E\u8BA4",parameters:{summary:"string"},functions:["bot-status"],view:{type:"stack",children:[{type:"text",text:"{{bot_name}} \u63D0\u4EA4\u4E86\u4EA4\u4ED8\u7ED3\u679C"},{type:"callout",text:"{{summary}}"},{type:"confirm",id:"check-deliverable",confirmLabel:"\u786E\u8BA4",cancelLabel:"\u8981\u6C42\u4FEE\u6539"}]}},Rn=e=>JSON.stringify(e,null,2);function Qd({client:e,roster:t,Section:n,Row:a}){let o=n??Kd,r=a??Jd,{data:s,busy:l,error:c,setError:i,perform:u}=Yd(e,"components"),[p,m]=(0,_.useState)(""),[g,b]=(0,_.useState)(()=>Rn(Vd)),[x,f]=(0,_.useState)(),h=s?.components.find(I=>I.name===p),y=!!t.readOnly||l||!s;function k(I){try{let T=JSON.parse(g);I==="preview"?u(I,{template:T},f):u(I,{name:p,template:T})}catch{i("\u7EC4\u4EF6\u5B9A\u4E49\u987B\u4E3A\u6709\u6548 JSON")}}return(0,_.createElement)("div",{className:"bt-settings-form"},c&&(0,_.createElement)("p",{role:"alert",className:"bt-danger",style:{margin:"0 0 12px"}},c),s&&(0,_.createElement)(o,{title:"\u4E1A\u52A1\u7EC4\u4EF6"},(0,_.createElement)(r,{label:"\u9009\u62E9\u7EC4\u4EF6",hint:"\u9009\u62E9\u5DF2\u6709\u7EC4\u4EF6\u4FEE\u6539\uFF0C\u6216\u521B\u5EFA\u65B0\u7EC4\u4EF6"},(0,_.createElement)("select",{className:"bt-select","aria-label":"\u9009\u62E9\u7EC4\u4EF6",value:h?p:"",onChange:I=>{let T=s.components.find(P=>P.name===I.target.value);m(T?.name??""),b(Rn(T?.draft??Vd)),f(void 0)}},(0,_.createElement)("option",{value:""},"\u65B0\u5EFA\u7EC4\u4EF6"),...s.components.map(I=>(0,_.createElement)("option",{key:I.name,value:I.name},I.name+(I.published?" \xB7 v"+I.published.version:" \xB7 \u8349\u7A3F")))))),(0,_.createElement)("form",{className:"bt-automation-form",onSubmit:I=>{I.preventDefault(),k("save")}},(0,_.createElement)(o,{title:h?"\u7F16\u8F91\u7EC4\u4EF6\u5B9A\u4E49":"\u65B0\u5EFA\u7EC4\u4EF6\u5B9A\u4E49"},(0,_.createElement)(r,{label:"\u7EC4\u4EF6\u540D\u79F0",hint:"\u5C0F\u5199\u5B57\u6BCD\u5F00\u5934\uFF0C\u652F\u6301\u5C0F\u5199\u5B57\u6BCD\u3001\u6570\u5B57\u4E0E\u8FDE\u5B57\u7B26"},(0,_.createElement)("input",{className:"bt-input","aria-label":"\u7EC4\u4EF6\u540D\u79F0",value:p,onChange:I=>m(I.target.value),required:!0,pattern:"[a-z][a-z0-9-]*",maxLength:40})),(0,_.createElement)("div",{className:"bt-set-row bt-set-paste"},(0,_.createElement)("div",{className:"bt-set-copy"},(0,_.createElement)("span",null,"\u7EC4\u4EF6\u5B9A\u4E49"),(0,_.createElement)("span",{className:"bt-set-hint"},"JSON \u683C\u5F0F\u7684\u7EC4\u4EF6\u89C6\u56FE\u4E0E\u53C2\u6570\u5B9A\u4E49")),(0,_.createElement)("textarea",{rows:12,className:"bt-input bt-input-area","aria-label":"\u7EC4\u4EF6\u5B9A\u4E49",value:g,onChange:I=>{b(I.target.value),f(void 0)},spellCheck:!1})),(0,_.createElement)("div",{className:"bt-automation-form-foot"},(0,_.createElement)("button",{type:"button",className:"bt-soft bt-soft-sm",disabled:y,onClick:()=>k("preview")},"\u9884\u89C8\u5B9A\u4E49"),(0,_.createElement)("button",{type:"submit",className:"bt-send bt-soft-sm",disabled:y},"\u4FDD\u5B58\u8349\u7A3F")),x&&(0,_.createElement)("div",{style:{padding:"12px 16px",borderTop:"0.5px solid var(--bt-line)"}},(0,_.createElement)(ns,{title:x.title,view:x.view,busy:!0})))),h&&(0,_.createElement)(o,{title:"\u53D1\u5E03\u4E0E\u6388\u6743"},(0,_.createElement)(r,{label:"\u53D1\u5E03\u72B6\u6001",hint:"\u53EA\u6709\u5DF2\u53D1\u5E03\u7684\u7EC4\u4EF6\u7248\u672C\u53EF\u5728\u4F1A\u8BDD\u6216\u5DE5\u4F5C\u6D41\u4E2D\u88AB\u6E32\u67D3"},(0,_.createElement)("span",{role:"status",className:"bt-set-hint",style:{fontWeight:600}},h.published?"\u5DF2\u53D1\u5E03 v"+h.published.version:"\u8349\u7A3F\u5F85\u53D1\u5E03")),(0,_.createElement)("div",{className:"bt-automation-form-foot"},(0,_.createElement)("button",{type:"button",className:"bt-send bt-soft-sm",disabled:y,onClick:()=>u("publish",{name:p})},"\u53D1\u5E03\u5DF2\u4FDD\u5B58\u8349\u7A3F"),h.published&&(0,_.createElement)("button",{type:"button",className:"bt-soft bt-soft-sm bt-danger",disabled:y,onClick:()=>u("unpublish",{name:p})},"\u4E0B\u67B6\u7EC4\u4EF6")),(0,_.createElement)("form",{key:Rn([p,h.bots,h.allowedFunctions]),className:"bt-automation-form",onSubmit:I=>{I.preventDefault();let T=new FormData(I.currentTarget);u("grants",{name:p,bots:T.getAll("bot"),functions:T.getAll("function")})}},(0,_.createElement)("fieldset",{disabled:y,style:{border:0,padding:0,margin:0,display:"contents"}},(0,_.createElement)(r,{label:"\u5141\u8BB8\u4F7F\u7528\u7684 Bot",hint:"\u52FE\u9009\u5141\u8BB8\u8C03\u7528\u6B64\u7EC4\u4EF6\u6E32\u67D3\u5361\u7247\u7684 Bot"},(0,_.createElement)("div",{className:"bt-browser-action-list"},t.bots.map(I=>(0,_.createElement)("label",{key:I.id,className:"bt-browser-action-choice"},(0,_.createElement)("input",{type:"checkbox",name:"bot",value:I.id,defaultChecked:h.bots.includes(I.id)}),I.name)))),(0,_.createElement)(r,{label:"\u6570\u636E\u51FD\u6570\u6388\u6743",hint:"\u5141\u8BB8\u6B64\u7EC4\u4EF6\u6267\u884C\u63D2\u69FD\u66FF\u6362\u7684\u6570\u636E\u51FD\u6570"},(0,_.createElement)("div",{className:"bt-browser-action-list"},s.functions.map(I=>(0,_.createElement)("label",{key:I.id,className:"bt-browser-action-choice"},(0,_.createElement)("input",{type:"checkbox",name:"function",value:I.id,defaultChecked:h.allowedFunctions.includes(I.id)}),I.title+" \xB7 "+Object.keys(I.slots).map(T=>"{{"+T+"}}").join("\u3001"))))),(0,_.createElement)("div",{className:"bt-automation-form-foot"},(0,_.createElement)("button",{type:"submit",className:"bt-send bt-soft-sm"},"\u4FDD\u5B58\u6388\u6743"))))))}var Yb={name:"",origin:"unattended",tool:"changes",effect:"ask",enabled:!0},va={allow:"\u7EE7\u7EED\u73B0\u6709\u6743\u9650\u68C0\u67E5",ask:"\u9700\u8981\u6279\u51C6",deny:"\u62D2\u7EDD"};function wa(e,t,n,a){return(0,_.createElement)("select",{name:e,className:"bt-select","aria-label":a,defaultValue:n},...t.map(o=>(0,_.createElement)("option",{key:o,value:o},Hd[o]??(o||"\u5168\u90E8\u6765\u6E90"))))}function ya(e,t,n,a,o){return(0,_.createElement)("select",{name:t,className:"bt-select","aria-label":o,defaultValue:n??""},(0,_.createElement)("option",{value:""},a),...e.map(r=>(0,_.createElement)("option",{key:r.id,value:r.id},r.name)))}function Qb(e){let t=URL.createObjectURL(new Blob([Rn(e)],{type:"application/json"})),n=document.createElement("a");n.href=t,n.download="godbot-execution-audit.json",n.click(),setTimeout(()=>URL.revokeObjectURL(t),1e4)}function Xd({client:e,roster:t,Section:n,Row:a}){let o=n??Kd,r=a??Jd,{data:s,error:l,busy:c,perform:i}=Yd(e,"governance","view"),[u,p]=(0,_.useState)(),[m,g]=(0,_.useState)(),[b,x]=(0,_.useState)({}),f=s?.rules.find(k=>k.id===u)??Yb,h=s?.origins??[],y=!!t.readOnly||c||!s;return(0,_.createElement)("div",{className:"bt-settings-form"},l&&(0,_.createElement)("p",{role:"alert",className:"bt-danger",style:{margin:"0 0 12px"}},l),s&&(0,_.createElement)(o,{title:"\u6267\u884C\u7B56\u7565\u89C4\u5219"},(0,_.createElement)(r,{label:"\u9009\u62E9\u89C4\u5219",hint:"\u9009\u62E9\u5DF2\u6709\u89C4\u5219\u4FEE\u6539\u6216\u521B\u5EFA\u65B0\u89C4\u5219"},(0,_.createElement)("select",{className:"bt-select","aria-label":"\u89C4\u5219",value:u??"",onChange:k=>p(k.target.value||void 0)},(0,_.createElement)("option",{value:""},"\u65B0\u5EFA\u89C4\u5219"),...s.rules.map(k=>(0,_.createElement)("option",{key:k.id,value:k.id},k.name+(k.enabled?"":" \xB7 \u5DF2\u505C\u7528")))))),(0,_.createElement)("form",{key:Rn(f),className:"bt-automation-form",onSubmit:k=>{k.preventDefault();let I=new FormData(k.currentTarget);i("save",{id:u,rule:{...Object.fromEntries(I),enabled:I.has("enabled")}})}},(0,_.createElement)(o,{title:u?"\u7F16\u8F91\u89C4\u5219":"\u65B0\u5EFA\u89C4\u5219"},(0,_.createElement)("fieldset",{disabled:y,style:{border:0,padding:0,margin:0,display:"contents"}},(0,_.createElement)(r,{label:"\u89C4\u5219\u540D\u79F0",hint:"\u4FBF\u4E8E\u8BC6\u522B\u8BE5\u62E6\u622A\u6216\u653E\u884C\u7B56\u7565\u7684\u540D\u79F0"},(0,_.createElement)("input",{name:"name",className:"bt-input","aria-label":"\u89C4\u5219\u540D\u79F0",defaultValue:f.name,required:!0,maxLength:100})),(0,_.createElement)(r,{label:"\u53D1\u8D77\u6765\u6E90",hint:"\u9650\u5236\u89E6\u53D1\u8C03\u7528\u7684\u6765\u6E90\u73AF\u5883"},wa("origin",["any","unattended",...h],f.origin,"\u53D1\u8D77\u6765\u6E90")),(0,_.createElement)(r,{label:"\u5E94\u7528\u4E8E Bot",hint:"\u9650\u5236\u6B64\u89C4\u5219\u751F\u6548\u7684\u7279\u5B9A Bot\uFF0C\u7559\u7A7A\u5E94\u7528\u4E8E\u5168\u90E8 Bot"},ya(t.bots,"botId",f.botId,"\u5168\u90E8 Bot","\u5E94\u7528\u4E8E Bot")),(0,_.createElement)(r,{label:"\u5DE5\u5177",hint:"\u5339\u914D\u7684\u5DE5\u5177\u540D\u79F0\uFF0C\u4F8B\u5982 remember\u3001changes \u6216 *"},(0,_.createElement)("input",{name:"tool",className:"bt-input","aria-label":"\u5DE5\u5177",defaultValue:f.tool,placeholder:"changes\u3001* \u6216\u5DE5\u5177\u540D\u79F0",required:!0})),(0,_.createElement)(r,{label:"\u76EE\u6807",hint:"\u5339\u914D\u8C03\u7528\u7684\u76EE\u6807\uFF0C\u5982\u7F51\u5740\u6216\u5BF9\u8C61\u6807\u8BC6\uFF08\u53EF\u9009\uFF09"},(0,_.createElement)("input",{name:"target",className:"bt-input","aria-label":"\u76EE\u6807",defaultValue:f.target,placeholder:"\u53EF\u9009\uFF0C\u4F8B\u5982 https://example.com"})),(0,_.createElement)(r,{label:"\u51B3\u5B9A",hint:"\u547D\u4E2D\u89C4\u5219\u65F6\u7684\u6267\u884C\u52A8\u4F5C"},(0,_.createElement)("select",{name:"effect",className:"bt-select","aria-label":"\u51B3\u5B9A",defaultValue:f.effect},(0,_.createElement)("option",{value:"ask"},"\u8981\u6C42\u6279\u51C6"),(0,_.createElement)("option",{value:"deny"},"\u7981\u6B62"))),(0,_.createElement)(r,{label:"\u89C4\u5219\u72B6\u6001",hint:"\u542F\u7528\u6216\u505C\u7528\u6B64\u6761\u89C4\u5219"},(0,_.createElement)("label",{className:"bt-browser-action-choice"},(0,_.createElement)("input",{type:"checkbox",name:"enabled",defaultChecked:f.enabled}),"\u542F\u7528")),(0,_.createElement)("div",{className:"bt-automation-form-foot"},(0,_.createElement)("button",{type:"submit",className:"bt-send bt-soft-sm"},"\u4FDD\u5B58\u89C4\u5219"),u&&(0,_.createElement)("button",{type:"button",className:"bt-soft bt-soft-sm bt-danger",onClick:()=>i("remove",{id:u},(k,I)=>{p(void 0),I(k)})},"\u5220\u9664\u89C4\u5219"))))),(0,_.createElement)("form",{className:"bt-automation-form",onSubmit:k=>{k.preventDefault(),i("preview",Object.fromEntries(new FormData(k.currentTarget)),g)}},(0,_.createElement)(o,{title:"\u9884\u89C8\u89C4\u5219\u7ED3\u679C"},(0,_.createElement)(r,{label:"\u53D1\u8D77\u6765\u6E90"},wa("origin",h,"schedule","\u9884\u89C8\u53D1\u8D77\u6765\u6E90")),(0,_.createElement)(r,{label:"Bot"},ya(t.bots,"botId","","\u8BF7\u9009\u62E9 Bot","\u9884\u89C8 Bot")),(0,_.createElement)(r,{label:"\u5DE5\u5177\u540D\u79F0"},(0,_.createElement)("input",{name:"tool",className:"bt-input","aria-label":"\u5DE5\u5177\u540D\u79F0",defaultValue:"browser_click",required:!0})),(0,_.createElement)(r,{label:"\u76EE\u6807"},(0,_.createElement)("input",{name:"target",className:"bt-input","aria-label":"\u9884\u89C8\u76EE\u6807",placeholder:"\u53EF\u9009"})),(0,_.createElement)("div",{className:"bt-automation-form-foot"},(0,_.createElement)("button",{type:"submit",className:"bt-soft bt-soft-sm",disabled:c||!s},"\u67E5\u770B\u5339\u914D"),m&&(0,_.createElement)("p",{role:"status",className:"bt-set-hint",style:{fontWeight:600}},va[m.decision]+(m.reason?" \xB7 "+m.reason:""))))),(0,_.createElement)(o,{title:"\u6267\u884C\u5BA1\u8BA1"},(0,_.createElement)("form",{className:"bt-automation-form",onSubmit:k=>{k.preventDefault();let I=Object.fromEntries(new FormData(k.currentTarget));x(I),i("view",I)}},(0,_.createElement)(r,{label:"\u6765\u6E90"},wa("origin",["","unattended",...h],"","\u5BA1\u8BA1\u6765\u6E90")),(0,_.createElement)(r,{label:"\u51B3\u5B9A"},(0,_.createElement)("select",{name:"decision",className:"bt-select","aria-label":"\u5BA1\u8BA1\u51B3\u5B9A"},(0,_.createElement)("option",{value:""},"\u5168\u90E8\u51B3\u5B9A"),...Object.entries(va).map(([k,I])=>(0,_.createElement)("option",{key:k,value:k},I)))),(0,_.createElement)(r,{label:"Bot"},ya(t.bots,"botId","","\u5168\u90E8 Bot","\u5BA1\u8BA1 Bot")),(0,_.createElement)("div",{className:"bt-automation-form-foot"},(0,_.createElement)("button",{type:"submit",className:"bt-soft bt-soft-sm",disabled:c},"\u7B5B\u9009\u548C\u5237\u65B0"),(0,_.createElement)("button",{type:"button",className:"bt-soft bt-soft-sm",disabled:c,onClick:()=>i("export",b,Qb)},"\u5BFC\u51FA\u5BA1\u8BA1 JSON"))),(s?.audit??[]).length>0?(0,_.createElement)("div",{style:{padding:"8px 16px",display:"grid",gap:"8px",borderTop:"0.5px solid var(--bt-line)"}},s.audit.map(k=>(0,_.createElement)("p",{key:k.id,className:"bt-set-hint",style:{margin:0,fontSize:"12px"}},Hn(k.time)+" \xB7 "+(t.byId[k.botId]?.name??k.botId)+" \xB7 "+(Hd[k.origin.kind]??k.origin.kind)+" \xB7 "+k.name+" \xB7 "+(k.effect??va[k.decision])+(k.reason?" \xB7 "+k.reason:"")))):(0,_.createElement)("p",{className:"bt-set-hint",style:{padding:"12px 16px",margin:0}},"\u6682\u65E0\u5BA1\u8BA1\u8BB0\u5F55")))}var Xb=Gt(()=>import("./lazy-terminals-V2NYHIJT.js").then(e=>({default:e.TerminalPanel}))),tu="dsh.godbot.bot-session.v1",Zd=Object.entries(gs).map(([e,{name:t,command:n}])=>({route:e,name:t,command:n})),Zb=`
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
`;function eg(e,t,n,a){let{botId:o,sessionId:r}=t??{},[s,l]=(0,We.useState)();return(0,We.useEffect)(()=>{if(!o||!r||a)return;let c,i=!0,u=!1;async function p(){if(!u){u=!0,clearTimeout(c);try{let g=await e.terminalStatus({botId:o,sessionId:r});i&&l(g.active?r:void 0)}catch{}u=!1,i&&(c=setTimeout(p,document.hidden?1e4:n?2e3:4e3))}}let m=()=>{document.hidden||p()};return document.addEventListener("visibilitychange",m),p(),()=>{i=!1,clearTimeout(c),document.removeEventListener("visibilitychange",m)}},[e,o,r,n,!!a]),a?t!=null&&a[r]===!0:t!=null&&s===r}function tg(){try{return sessionStorage.getItem(tu)}catch{return null}}function eu(e){if(e)try{sessionStorage.setItem(tu,e)}catch{}}function ng({ctx:e,client:t,report:n,text:a,bot:o,sessionId:r}){let s=n.partId??r,{seq:l,messageId:c}=n,i=s&&e.sessions.binding(s)?.eventSource?.getSnapshot().entries,u=Hc(i,l,c),p=o?.id,m=JSON.stringify([p,s,l,c]),g=p&&s&&Number.isInteger(l)?()=>t.claudeReportSession({botId:p,sessionId:s,seq:l,messageId:c}):void 0,x=o&&(o.sessionId??o.id)===r&&(o.model??o.appliedModel)?.split("/")[0]==="local-claude-code"?()=>t.claudeStats({botId:p,sessionId:r}):void 0;return(0,We.createElement)(dd,{...n,text:a,loadStats:x,sessionUsage:u,loadSession:g,receiptKey:m})}function xa(){let e=Kt(Zb+_n+Nd+xd+Gd,"team-controls");return()=>e.remove()}function nu(e,t,n,a){return Td(e,t,n,o=>og(e,t,n,a,o))}function og(e,t,n,a,o){let r=Ed(typeof a=="string"?a:void 0,tg()),s=a?.settings,l=a?.workBoard,c=!0,i,u=f=>i?.byId[f]?.id??i?.roomsById[f]?.id,m=document.querySelector('[class*="_sidebarCol"]')?.parentElement?.hasAttribute("data-sidebar-collapsed"),g={active:()=>c,manageLocale:n.manageLocale,locationRoute:n.locationRoute,sessionSelection:Fd,clusterButton:n.clusterButton,back:n.back,turnReport:Gc,earlierReports:Vc,renderReport:(f,h,y,k)=>(0,We.createElement)(ng,{ctx:e,client:t,report:f,text:h,bot:y,sessionId:k}),...Yi(t),browserDrawerPane(f,h,y,k){return(0,We.createElement)(Ji,{client:t,bot:f,sessionId:h,roster:y,actions:k})},useNativeTerminalActive:(f,h,y,k)=>eg(t,jo(f,h,y),k,y?.nativeTerminals),nativePane(f,h,y,k,I,T,P){let A=jo(f,h,y);return A?(0,We.createElement)(Vt,{fallback:(0,We.createElement)(kt,{variant:"panel",label:w("Loading\u2026")})},(0,We.createElement)(Xb,{client:t,target:{...A,workItemId:P},close:k,mode:I,onModeChange:j=>T.showDetails(h,pi[j],P),openWork:j=>T.openWorkBoard({id:j})})):(0,We.createElement)("p",{role:"status"},"\u8BF7\u9009\u62E9\u5F53\u524D Bot \u7684 CLI \u4F1A\u8BDD\u3002")},useExecutionTools:(f,h,y,k)=>Za(t,f,h,y,k),inlineExecution:(f,h,y,k,I,T,P)=>(0,We.createElement)(er,{key:f,client:t,botId:h,sessionId:y,turn:k,running:I,events:T,openWorkItem:P}),memberProcess:({key:f,botId:h,sessionId:y,turn:k,running:I,openWorkItem:T})=>(0,We.createElement)(tr,{key:f,client:t,botId:h,sessionId:y,turn:k,running:I,openWorkItem:T}),delegatedTools:(f,h,y)=>(0,We.createElement)(nr,{key:JSON.stringify([f.sessionId,f.turn]),client:t,...f,useWork:h,close:y}),backgroundTasks:(f,h,y,k)=>(0,We.createElement)(Cd,{key:f.sessionId,sessionId:f.sessionId,useWork:h,readOnly:k,actions:y}),providerAgents:({readOnly:f,...h})=>(0,We.createElement)(wd,{client:t,call:Ce,builtins:Zd,AgentLogo:Po,AgentForm:ud,readOnly:f,SignIn:f?void 0:ms,...h}),botAgentUsage:f=>(0,We.createElement)(el,{client:t,call:Ce,AgentLogo:Po,...f}),sandboxSettings:f=>(0,We.createElement)(fd,{client:t,builtins:Zd,...f}),taskSettings:(f,h,y,k)=>(0,We.createElement)($d,{client:t,actions:y,page:f,focus:h,readOnly:k}),automations:()=>t.dispatch({action:"automation.setup.view"}),conversationSchedules:f=>(0,We.createElement)(qo,{client:t,...f}),platformSettings(f,h,y,k,I={}){return f==="automation"?(0,We.createElement)(qo,{key:JSON.stringify(k),client:t,roster:h,actions:y,initial:k}):(0,We.createElement)("div",{className:"gb-platform"},(0,We.createElement)({components:Qd,governance:Xd}[f],{client:t,roster:h,actions:y,initial:k,...I}))},useProviderChoices:(f,h)=>yd(f,h,t),async changeProvider(f,h,y,k,I,T){if(h?.disabled||!h&&y.startsWith("local-"))throw new Error("\u8FD0\u884C\u8D26\u53F7\u5DF2\u53D8\u5316\uFF0C\u8BF7\u91CD\u65B0\u9009\u62E9\u63D0\u4F9B\u5546\u3002");let P={"local-opencode":"opencode","local-antigravity":"antigravity","local-claude-code":"claude","local-codex-cli":"codex"}[h?.route];return h?.accountId||f.accountProfileId&&P?k.afterSandboxBinding(t.dispatch({action:"sandbox-bot-bind",botId:f.id,kind:h.kind??P,accountProfileId:h.accountId??null,...h.cwd?{cwd:h.cwd}:{}})):k.updateBot(f.id,{model:y,changeEngine:!0,...T,...I(f,y)})},openInitialSettings(f){if(l){let y=l;l=null,f.openWorkBoard(y)}if(!s)return;let h=s;s=null,f.openSettings(h)},sandboxBinding(f,h,y){if(h.readOnly)return null;let k=(f.appliedModel??f.model??"").split("/")[0],I=f.sandboxKind??{"local-opencode":"opencode","local-antigravity":"antigravity","local-claude-code":"claude","local-codex-cli":"codex"}[k];return(0,We.createElement)(pd,{key:"sandbox-"+f.id,client:t,subject:f,kind:I,fullTeam:!0,onSave:T=>y.afterSandboxBinding(t.dispatch({action:"sandbox-bot-bind",botId:f.id,...T}))})},connectorTools:f=>(0,We.createElement)(Sd,{key:"connector-tools-"+f.id,client:t,bot:f,sessionId:f.sessionId??f.id}),startCli:f=>(0,We.createElement)(kd,{...f,key:f.bot.id}),installSlash(f,h,y,k){let I=qd(h,y,t,{goalFace:()=>({label:w("Goal"),description:w("Set a goal. The Bot keeps working until it is done"),icon:Ya,token:Bn().toLowerCase().startsWith("zh")?"\u76EE\u6807":"goal"})}),T=f.registerSource(I);return y.bindGodbotSlash=P=>Wd(k(P),I,P),()=>{delete y.bindGodbotSlash,T()}},home(f,h){return i=f,r(f,h)},navigation(f,h,y){return i=h,(0,We.createElement)(ol,{client:t,wide:f,computerButton:n.computerButton,onInbox:n.onInbox,onTransfer:n.onTransfer,onAutomation:()=>y.openSettings("automation"),onBack:n.back,onWorkBoard:()=>y.openWorkBoard(),onWork:()=>y.openWorkBoard({filters:{tab:"mine"}})})}},b=e.plugin({inject:$c,apply(f){if(c)try{qc(f,g),f.effect(xa,"Godbot team styles"),o()}catch(h){throw o(h),h}}}),x=e.sessions.list.subscribe(()=>{let f=ma(e);(u(f)||i?.agentOf[f])&&eu(f)});return()=>{c=!1,x();let f=ma(e);(u(f)||i?.agentOf[f])&&eu(f),b.dispose();let h=document.querySelector('[class*="_sidebarCol"]')?.parentElement;h&&m!=null&&!h.hasAttribute("data-sidebar-drawer")&&h.hasAttribute("data-sidebar-collapsed")!==m&&e.layout.toggleSidebar()}}var ou=`/* Base controls. Every selector sits wholly inside :where(), so it has zero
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
`;var au=`.gb-modal {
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
`;var ru=`.gb-inbox-section {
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
`;var su=`/* DSH mounts this overlay while a team workspace starts or cannot start. Its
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
`;var yt=Ae(Le(),1);var lg=(0,yt.lazy)(()=>import("./computer-panels-2K74LZLR.js").then(e=>({default:e.ClusterPanel})));function iu(e){let t=(0,yt.useSyncExternalStore)(Kn,qt),n=Ut(t),a=e.cardId||"",o=Cn(e.cardId?"Dispatch to worker":"Worker cluster");return(0,yt.createElement)(yt.Fragment,null,(0,yt.createElement)("div",null,(0,yt.createElement)("button",{type:"button",className:"wb-btn",onClick:()=>Lt({panel:"cluster",cluster:a?"dispatch":"",clusterCard:a})},o)),a&&n.panel==="cluster"&&n.clusterCard===a?(0,yt.createElement)(yt.Suspense,{fallback:(0,yt.createElement)(kt,{variant:"panel",overlay:!0,label:w("Loading\u2026")})},(0,yt.createElement)(lg,{...e,activeView:n.cluster,close:()=>Lt({panel:""},{replace:!0,backToPanelParent:!0}),onView:s=>Lt({panel:"cluster",cluster:s}),boardHref:s=>ll(t,{hash:s,panel:""})})):null)}var po={fromHistory:!0};function ka(e,t){let n=Tn(e,t);if(!n)return null;let a=n.botId??n.roomId;return a?To(a,n.sessionId):To(n.sessionId)}function cg(e,t,n){let a=n.chat??(n.legacySession?{sessionId:n.legacySession}:null);if(!a)return;let o=(u,p)=>Object.hasOwn(u,p)?u[p]:void 0,r=o(t.byId,a.sessionId),s=o(t.roomsById,a.sessionId),l=r??s;if(!l&&!o(t.agentOf,a.sessionId))return;let c=l?.sessionId??l?.id??a.sessionId,i=o(r?t.byId:t.roomsById,a.partId);l&&a.partId&&a.partId!==c&&i===l?(e.sessions.setMainSession(l.id),e.sessions.setViewedPart(l.id,a.partId)):e.uiWorkspace.openSession(c)}function lu(e,t){let n,a,o=()=>{},r,s=!1,l=()=>r?.hooks?.roster.getSnapshot(),c=()=>e.sessions.activeTarget.getSnapshot(),i=(u,p)=>{!s||!u||u===n||(n=u,a=void 0,t(u,p))};return{navigate:i,close:()=>i(ka(l(),c())??zn),receive(u){u!==n&&(n=u,a=u,o())},bind(){s=!0;let u,p,m=c(),g=!1,b=!0,x=()=>{g=!1;let k=l();if(!b||!k?.ready)return;let{actions:I}=r;if(a!==void 0){let j=Eo(a);if(a=void 0,j.workBoard?I.openWorkBoard(j.workBoard,po):j.settings?I.openSettings(j.settings.page,j.settings.id,po):(I.closeWorkBoard(po),I.closeSettings(po),cg(e,k,j)),m=c(),j.workBoard||j.settings)return;let U=ka(k,m);U&&i(U,{replace:!0});return}let T=c(),P=r.hooks.ui.getSnapshot();if(P.workBoard||P.settings){m=T;return}let A=n===zn||n==="";(T!==m||A)&&(m=T,i(ka(k,T),{replace:A}))};o=()=>{g||(g=!0,queueMicrotask(x))};let f=()=>{r=e.slots.entries("sidebar.workspaces")[0]?.inject?.();let k=r?.hooks?.roster;k!==p&&(u?.(),p=k,u=k?.subscribe(o)),o()},h=e.slots.subscribe("sidebar.workspaces",f),y=e.sessions.activeTarget.subscribe(o);return f(),()=>{b=!1,s=!1,o=()=>{},y(),h(),u?.(),r=void 0}}}}var dg=(0,M.lazy)(()=>import("./RemoteWorkspace-FEBIRP4N.js").then(e=>({default:e.RemoteWorkspace}))),ug=(0,M.lazy)(()=>import("./RemoteWorkspace-FEBIRP4N.js").then(e=>({default:e.PhoneWorkspace}))),pg=(0,M.lazy)(()=>import("./WorkspaceReview-MNNKAHZI.js").then(e=>({default:e.WorkspaceReview}))),bg=Object.freeze({wide:!0}),cu={en:{label:"Color scheme",system:"Follow system",light:"Light",dark:"Dark"},zh:{label:"\u663E\u793A\u6A21\u5F0F",system:"\u8DDF\u968F\u7CFB\u7EDF",light:"\u6D45\u8272",dark:"\u6DF1\u8272"},"zh-TW":{label:"\u986F\u793A\u6A21\u5F0F",system:"\u8DDF\u96A8\u7CFB\u7D71",light:"\u6DFA\u8272",dark:"\u6DF1\u8272"}};function du({ctx:e}){let[t,n]=(0,M.useState)(Oa),a=e.get("locale"),o=(0,M.useSyncExternalStore)(a.subscribe,()=>a.getLocale().active,()=>a.getLocale().active),r=cu[o]??cu.en,s=l=>{n(l);try{localStorage.setItem(La,l)}catch{}Pa(l),e.emit("theme/change")};return(0,M.createElement)("div",{className:"bt-set-row","data-standalone-appearance":""},(0,M.createElement)("div",{className:"bt-set-copy"},(0,M.createElement)("span",null,r.label)),(0,M.createElement)("div",{className:"bt-set-control"},(0,M.createElement)("select",{className:"bt-select","aria-label":r.label,value:t,onChange:l=>s(l.target.value)},(0,M.createElement)("option",{value:"system"},r.system),(0,M.createElement)("option",{value:"light"},r.light),(0,M.createElement)("option",{value:"dark"},r.dark))))}function gg({ctx:e,snapshot:t,hostIdentity:n}){let a=e.get("locale"),o=(0,M.useSyncExternalStore)(a.subscribe,()=>a.getLocale().active,()=>a.getLocale().active);return(0,M.createElement)(M.Fragment,null,(0,M.createElement)("div",{className:"bt-set-row","data-standalone-locale":""},(0,M.createElement)("div",{className:"bt-set-copy"},(0,M.createElement)("span",null,"\u754C\u9762\u8BED\u8A00 (Language)"),(0,M.createElement)("span",{className:"bt-set-hint"},"\u5B9E\u65F6\u5207\u6362\u5DE5\u4F5C\u53F0\u8BED\u8A00")),(0,M.createElement)("div",{className:"bt-set-control"},(0,M.createElement)("select",{className:"bt-select","aria-label":"\u754C\u9762\u8BED\u8A00",value:o.startsWith("en")?"en":o==="zh-TW"?"zh-TW":"zh",onChange:r=>a.setLanguage(r.target.value)},(0,M.createElement)("option",{value:"zh"},"\u7B80\u4F53\u4E2D\u6587"),(0,M.createElement)("option",{value:"zh-TW"},"\u7E41\u9AD4\u4E2D\u6587"),(0,M.createElement)("option",{value:"en"},"English")))),(0,M.createElement)("div",{className:"bt-set-row","data-host-identity":""},(0,M.createElement)("div",{className:"bt-set-copy"},(0,M.createElement)("span",null,"\u5BBF\u4E3B\u6784\u5EFA\u6807\u8BC6 (Host identity)"),(0,M.createElement)("span",{className:"bt-set-hint"},`version=${n?.version??t?.version??"unknown"} \xB7 build=${n?.buildId??"unknown"} \xB7 assets=${String(n?.clientSha256??"").slice(0,12)||"n/a"}`))))}function mg({ctx:e,useRoster:t}){let n=t(a=>a);return(0,M.useEffect)(()=>{n?.ready&&e.sessions.syncFromSnapshot(n.bots,n.rooms,n.partActivity,n.agents,n.partTitles)},[e,n]),null}function fg({ctx:e,feed:t,client:n,hostIdentity:a}){let o=(0,M.useMemo)(()=>{let g=e.slots.entries("sidebar.workspaces")[0],b=typeof g?.inject=="function"?g.inject():null,x=b?.hooks?.roster,f=b?.hooks?.ui,h=b?.actions,y=I=>b?.hooks?.[I]?vo(b.hooks[I]):void 0,k={useRoster:y("roster"),useWork:y("work"),useCards:y("cards"),useHeldCards:y("heldCards"),workStore:b?.hooks?.work};return{rosterStore:x,uiStore:f,actions:h,hooks:k}},[e,e.slots.getVersion("sidebar.workspaces")]),r=(0,M.useSyncExternalStore)(o.rosterStore?.subscribe??(()=>()=>{}),o.rosterStore?.getSnapshot??(()=>xn),o.rosterStore?.getSnapshot??(()=>xn)),s=(0,M.useMemo)(()=>{let m=o.uiStore;return m?vo(m):(g=b=>b)=>g({})},[o.uiStore]),l=(0,M.useSyncExternalStore)(e.sessions.activeTarget.subscribe,e.sessions.activeTarget.getSnapshot,e.sessions.activeTarget.getSnapshot);(0,M.useEffect)(()=>{if(r?.ready){e.sessions.syncFromSnapshot(r.bots,r.rooms,r.partActivity,r.agents,r.partTitles);let m=e.sessions.list.getSnapshot();if(!Object.values(m.byId).find(b=>(b?.retainedBy?.mainView??0)>0)?.id&&r.mainBotId){let b=r.byId[r.mainBotId];e.sessions.setMainSession(b?.sessionId??r.mainBotId)}}},[e,r]);let c=o.hooks.workStore;(0,M.useEffect)(()=>{if(!c)return;let m=()=>e.sessions.syncRunning(c.getSnapshot()?.turns);return m(),c.subscribe(m)},[e,c,r?.ready]);let i=Tn(r,l)?.sessionId;(0,M.useEffect)(()=>{e.sessions.setCompletionUnread(i,!1)},[e,i]),(0,M.useEffect)(()=>{if(!(!t||!o.rosterStore))return t.subscribe("notice",m=>{if(m?.kind!=="message"&&m?.kind!=="group")return;let g=Tn(o.rosterStore.getSnapshot(),e.sessions.activeTarget.getSnapshot());m.sessionId!==g?.sessionId&&e.sessions.setCompletionUnread(m.sessionId,!0)})},[e,t,o.rosterStore]);let u=(0,M.useMemo)(()=>({...o.actions??{},godbot:{...o.actions?.godbot??{},updateSessionMeta:e.sessions.updateSessionMeta,hostIdentity:a}}),[o.actions,e,a]),p=(0,M.useCallback)(m=>{let g=l?.sessionId||m;g&&e.sessions.setViewedPart(g,null)},[l?.sessionId,e]);return(0,M.createElement)(sl,{roster:r,rosterStore:o.rosterStore,hooks:o.hooks,activeTarget:l,client:n,actions:u,useUi:s,feed:t,onResetPart:p})}function ax(e){let{ctx:t}=e,n=(0,M.useSyncExternalStore)(Kn,qt),a=Ut(n),o=(0,M.useMemo)(()=>ar(t.connection),[t]),r=(0,M.useCallback)(h=>{let y=Ut(qt()),k=!h||h==="workbenches"&&["desktop","cluster"].includes(y.panel);Lt({panel:h},{replace:k,backToPanelParent:k})},[]),s=(0,M.useCallback)(()=>r("workbenches"),[r]),l=(0,M.useCallback)(()=>r("inbox"),[r]),c=(0,M.useCallback)(()=>r("transfer"),[r]),i=(0,M.useCallback)(h=>{let y=Ut(qt());Lt({hash:Go(h.id,h.id===y.peerId?y.hash:void 0),panel:"",localHash:y.isRemote?void 0:y.hash},{replace:y.panel==="workbenches"})},[]),u=tl(a.panel==="workbenches",{peerId:a.peerId,location:n,onSelected:i}),p=(0,M.useCallback)((h,y)=>Lt({hash:h},y),[]),m=(0,M.useCallback)((h,y)=>p(Go(a.peerId,h),y),[p,a.peerId]),g=(0,M.useCallback)((h,y)=>{let k=Ut(qt());k.isPhone&&k.workspace===a.workspace&&p(Vo(a.workspace,h),y)},[p,a.workspace]),b=(0,M.useCallback)(h=>{let y=Ut(qt());y.isRemote||Lt({hash:Vo(h.workspace,il(h.id)),panel:"",localHash:y.isPhone?void 0:y.hash})},[]),x=()=>{let h=window.history.state?.godbotLocalHash,y=typeof h=="string"&&h.startsWith("#")?h:"#/godbot";Lt({hash:y,panel:""},{replace:a.panel==="workbenches"})},f=u.selectedPeer;return(0,M.useLayoutEffect)(()=>Pn(t.get("locale")),[t]),(0,M.useEffect)(()=>{let h=Kt(ou+_n+au+ru+su,"workspace-controls");return()=>h.remove()},[]),(0,M.useLayoutEffect)(()=>{if(!a.isRemote&&!a.isPhone)return;let h=Uc(),y=xa();return()=>{y(),h()}},[a.isRemote,a.isPhone]),(0,M.createElement)(M.Fragment,null,a.isPhone?(0,M.createElement)(M.Suspense,{fallback:(0,M.createElement)(kt,{variant:"boot",title:"Godbot",label:w("Loading\u2026")})},(0,M.createElement)(ug,{key:a.workspace,workspace:a.workspace,route:a.hash,onNavigate:g,onOpen:b,local:x})):a.isRemote?f?(0,M.createElement)(M.Suspense,{fallback:(0,M.createElement)(kt,{variant:"boot",title:f.name||w("Remote workbench"),label:w("Connecting\u2026")})},(0,M.createElement)(dg,{key:f.id,selection:u,manage:s,local:x,colorSchemeControl:(0,M.createElement)(du,{ctx:t}),launchSessions:()=>r("remote-session"),route:a.hash,onNavigate:m})):(0,M.createElement)(hg,{route:a,selection:u,openPicker:s,goLocal:x}):(0,M.createElement)(vg,{...e,client:o,openPhone:b,openPicker:s,openInbox:l,openTransfer:c,hash:a.hash,navigateHash:p}),(0,M.createElement)(dl,{client:o,route:a,setPage:r,selection:u,goLocal:x}))}function hg({route:e,selection:t,openPicker:n,goLocal:a}){let o=!e.peerId||t.restoreError,r=t.choices.find(l=>l.id===e.peerId)?.name,s=(0,M.createElement)(M.Fragment,null,t.restoreError&&(0,M.createElement)("button",{type:"button",className:"bt-soft",onClick:t.retry},w("Refresh")),(0,M.createElement)("button",{type:"button",className:"bt-soft",onClick:n},Cn("Remote Access")),(0,M.createElement)("button",{type:"button",className:"bt-soft",onClick:a},Cn("This device")));return(0,M.createElement)(Wo,{"data-godbot-remote-workbench":"",header:(0,M.createElement)("h1",null,r||w("Remote workbench"))},o?(0,M.createElement)("div",{className:"gb-sv-empty"},(0,M.createElement)("p",{role:"alert"},t.restoreError?Ma(t.restoreError):w("Connection unavailable")),(0,M.createElement)("div",{className:"gb-chat-tools"},s)):(0,M.createElement)(kt,{variant:"boot",contained:!0,title:r||w("Remote workbench"),label:w("Connecting\u2026"),actions:s}))}function vg({ctx:e,feed:t,snapshot:n,hostIdentity:a,baseHooks:o,client:r,openPhone:s,openPicker:l,openInbox:c,openTransfer:i,hash:u,navigateHash:p}){let[m,g]=(0,M.useState)(!1),[b,x]=(0,M.useState)(!1),f=(0,M.useMemo)(()=>Aa(e.slots,o),[e.slots,o]),h=(0,M.useMemo)(()=>lu(e,p),[e,p]);(0,M.useLayoutEffect)(()=>h.receive(u),[h,u]),(0,M.useLayoutEffect)(()=>{let J=e.slots.register({name:"conversation.session.header",priority:0,inject:()=>{let ue=e.sessions.activeTarget.getSnapshot();return{sessionId:ue?.partId||ue?.sessionId||"",hooks:o}}},()=>null),ae=e.slots.register({name:"settings.general.item",id:"color-scheme",order:1},()=>(0,M.createElement)(du,{ctx:e})),le=e.slots.register({name:"settings.general.item",id:"standalone-info",order:2},()=>(0,M.createElement)(gg,{ctx:e,snapshot:n,hostIdentity:a})),Ee=h.bind(),ne=nu(e,r,{manageLocale:!1,locationRoute:h,clusterButton:ue=>(0,M.createElement)(iu,ue),computerButton:({wide:ue})=>(0,M.createElement)(M.Fragment,null,(0,M.createElement)(al,{wide:ue,onOpen:()=>x(!0)}),(0,M.createElement)(cl,{onOpen:l})),onInbox:c,onTransfer:i});return g(!0),()=>{g(!1),Ee(),ne?.(),le(),ae(),J()}},[e,r,o,n,a,l,c,i,h]);let y=(0,M.useSyncExternalStore)(e.sessions.activeTarget.subscribe,e.sessions.activeTarget.getSnapshot,e.sessions.activeTarget.getSnapshot),k=y?.partId||y?.sessionId||"",I=(0,M.useSyncExternalStore)(J=>e.slots.subscribe("sidebar.workspaces",J),()=>e.slots.getVersion("sidebar.workspaces"),()=>e.slots.getVersion("sidebar.workspaces")),T=(0,M.useSyncExternalStore)(J=>e.slots.subscribe("sidebar.settings",J),()=>e.slots.getVersion("sidebar.settings"),()=>e.slots.getVersion("sidebar.settings")),A=e.slots.entries("sidebar.workspaces")[0]?.inject?.()?.hooks?.roster,j=(0,M.useMemo)(()=>({wide:!0,renderSlot:f}),[f]),U=(0,M.useMemo)(()=>k?{sessionId:k}:null,[k]),q=e.get("workspaceReview"),te=(0,M.useSyncExternalStore)(q.subscribe,()=>q.getSnapshot()!==null,()=>q.getSnapshot()!==null);return(0,M.createElement)(M.Fragment,null,(0,M.createElement)(Wo,{sidebar:(0,M.createElement)(M.Fragment,null,(0,M.createElement)(mn,{slots:e.slots,name:"sidebar.workspaces",baseHooks:o,props:bg}),(0,M.createElement)("div",{className:"gb_footArea"},(0,M.createElement)("div",{className:"gb_footerActions"}),(0,M.createElement)("div",{className:"gb_settingsArea"},(0,M.createElement)(mn,{slots:e.slots,name:"sidebar.settings",baseHooks:o,props:j})))),header:(0,M.createElement)(M.Fragment,null,(0,M.createElement)("div",{className:"gb_headerLeading"}),U?(0,M.createElement)(mn,{slots:e.slots,name:"conversation.session.header",baseHooks:o,props:U}):null)},m?(0,M.createElement)(fg,{ctx:e,feed:t,client:r,hostIdentity:a}):(0,M.createElement)(kt,{variant:"boot",contained:!0,title:"Godbot",label:w("Setting up your Main Bot\u2026")})),(0,M.createElement)(mn,{slots:e.slots,name:"shell.overlay",baseHooks:o}),b&&(0,M.createElement)(rl,{close:()=>x(!1),onOpen:s}),te?(0,M.createElement)(M.Suspense,{fallback:(0,M.createElement)(kt,{variant:"panel",overlay:!0,label:w("Loading\u2026")})},(0,M.createElement)(pg,{state:q})):null,A&&!m?(0,M.createElement)(mg,{ctx:e,useRoster:J=>(0,M.useSyncExternalStore)(A.subscribe,()=>J(A.getSnapshot()),()=>J(A.getSnapshot()))}):null)}function rx(e){return Ra(e)}export{ax as AppShell,Pa as applyColorScheme,rx as createAppBaseHooks,Oa as readColorSchemePref};
