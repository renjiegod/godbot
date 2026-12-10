import{$a as Sl,A as ti,Aa as ol,B as an,Ba as al,C as ni,Ca as rn,D as $o,Da as rl,E as oi,Ea as sl,F as ai,Fa as il,G as ri,Ga as ll,H as si,Ha as cl,I as Uo,Ia as dl,Ja as ul,K as di,Ka as pl,La as bl,Ma as gl,N as Fo,Na as ml,Oa as fl,P as ui,Pa as yl,Q as pi,Qa as Ho,R as bi,Ra as Rn,S as gi,T as mi,U as fi,V as hi,W as vi,X as yi,Y as wi,Ya as wl,Z as Ai,Za as Ko,_ as Oi,_a as kl,a as yr,b as qn,c as wr,ca as Pi,d as xr,da as Mi,e as kr,ea as Di,f as Sr,fa as _i,g as $r,ga as ji,h as ss,ha as zi,i as is,ia as $i,j as _o,ja as Ui,k as Vt,ka as qi,l as Lt,la as Go,m as ls,ma as Fi,n as cs,na as Wi,o as us,oa as Gi,p as ps,pa as Vi,q as Gs,qa as Hi,r as Vs,ra as Ki,s as Hs,sa as Ji,t as Ks,ta as Yi,u as Js,ua as Qi,v as Ys,va as Xi,w as Qs,wa as Zi,x as Xs,xa as el,y as Zs,ya as tl,z as ei,za as nl}from"./chunk-4NFTQOVC.js";import{a as kt,b as ts,c as ns,h as os,j as In,l as as,n as rs,o as Do,p as Wo,q as Bi}from"./chunk-GNIDO7J6.js";import{A as vl,D as sn,E as Jo,J as xl,K as ln,L as Zn,M as Ot,a as Nr,b as Sn,c as Cr,d as zt,e as Ri,h as Li,p as hl,t as Me,u as Fe,v as xt,w as Vo,x as gt,y as Ht,z as Xn}from"./chunk-A2NRUST6.js";import{a as Wn,d as zr,e as Oo,f as Bo}from"./chunk-Q7ESSNCL.js";import{a as er,b as tr,c as nr}from"./chunk-B3Y3MYBT.js";import{a as No,b as Xa,c as hn,e as Za}from"./chunk-X64AMLSD.js";import"./chunk-W5E73YRT.js";import{a as An}from"./chunk-ISLEN2AD.js";import{b as Ni,d as Ci,f as Ei,i as Ti,k as Ii}from"./chunk-NA6MXHYH.js";import{$a as As,$b as Fs,Ab as js,B as Mo,Bc as Si,Ca as ys,Cb as zs,D as Gr,E as Vr,Ea as ws,F as Kr,Gb as $s,Ha as xs,Ia as ks,Ib as on,J as Vn,Ja as Ss,M as Jr,Ma as Ns,Na as Cs,Nb as Us,Oa as Es,Q as Rt,S as Yr,Sa as Ts,Ua as Is,Zb as qs,a as Gt,ac as Ws,b as rt,c as Cn,d as Or,dc as qo,e as Br,f as Pr,ga as ds,gb as Rs,hb as Ls,hc as ii,i as Fn,ib as Os,ic as li,j as Mr,k as Dr,l as _r,lb as Bs,m as jr,mb as Ps,nb as Ms,oa as Ut,ob as nn,oc as ci,pa as bs,qa as gs,qc as xi,rc as ki,s as Po,sb as Ds,t as Ur,ta as ms,u as En,ub as zo,v as qr,va as fs,w as Fr,x as Gn,xa as hs,ya as vs,yb as _s,z as Wr}from"./chunk-J4XSTP7P.js";import{A as Ro,B as Lo,D as Hr,G as Tt,H as jo,J as Qn,d as Ao,f as Tr,g as Ir,h as Ar,q as Nn,r as Rr,y as Lr}from"./chunk-MMFW2I4Z.js";import{a as _t}from"./chunk-5AQJKBPV.js";import{Ba as Xr,D as pr,Da as Zr,Ea as es,F as br,Fa as tn,Ga as Yn,H as wn,I as Eo,K as To,L as xn,O as Io,P as gr,Q as mr,R as kn,S as fr,W as en,Z as hr,_ as vr,a as jt,b as $n,d as Zt,da as Er,e as lr,ea as $t,f as cr,i as yn,j as dr,k as ur,ma as Ee,na as Hn,qa as Kn,r as Un,ra as Jn,ta as Tn,za as Qr}from"./chunk-25W4NPFY.js";import{a as Qa}from"./chunk-66D4K7LV.js";import"./chunk-6LAT5ADO.js";import{a as wt}from"./chunk-R4ICF4F4.js";import{a as or,f as Ft,g as Wt}from"./chunk-HHYNFXRW.js";import{a as Co}from"./chunk-34K6D7WH.js";import{c as ar,d as zn,e as rr,f as sr,g as ir}from"./chunk-DP6H7NUM.js";import{a as Be,c as _n,d as v,e as vn,f as jn}from"./chunk-HEOENA7S.js";import{b as Ie}from"./chunk-6DHFEWGX.js";var j=Ie(Be(),1);var Ke=Ie(Be(),1);var Nl=["--bt-skin-main","--bt-skin-sidebar","--bt-skin-card"],Qu=/^#([0-9a-f]{3,4}|[0-9a-f]{6}|[0-9a-f]{8})$/i,Xu=/^rgba?\(\s*([\d.]+)[\s,]+([\d.]+)[\s,]+([\d.]+)(?:\s*[,/]\s*([\d.]+)(%?))?\s*\)$/i;function Ln(e){let t=String(e??"").trim(),n=Qu.exec(t);if(n!==null){let o=n[1],r=c=>{let l=o.length<=4?o[c]+o[c]:o.slice(c*2,c*2+2);return Number.parseInt(l,16)},s=o.length===4||o.length===8?r(3)/255:1;return{r:r(0),g:r(1),b:r(2),a:s}}let a=Xu.exec(t);if(a!==null){let o=a[4]===void 0?1:a[5]==="%"?Number(a[4])/100:Number(a[4]);return{r:Number(a[1]),g:Number(a[2]),b:Number(a[3]),a:Math.max(0,Math.min(1,o))}}}var eo=e=>Math.max(0,Math.min(255,Math.round(e))).toString(16).padStart(2,"0"),to=({r:e,g:t,b:n},a)=>`#${eo(e)}${eo(t)}${eo(n)}${eo(a*255)}`,Cl=e=>Ln(e)?.a??1;function Zu({main:e,sidebar:t,colors:n},{minAlpha:a=.7}={}){let o={},r=l=>Math.min(1,Math.max(l,a)),s=Cl(e),c=Cl(t);if(s<1){let l=r(s);o["--bt-skin-main"]=to(Ln(n.main)??{r:252,g:252,b:252},l),o["--bt-skin-card"]=to(Ln(n.card)??{r:255,g:255,b:255},l)}return c<1&&(o["--bt-skin-sidebar"]=to(Ln(n.sidebar)??{r:247,g:247,b:247},r(c))),o}function El(e,t,{minAlpha:n=.7}={}){let a=e?.body;if(a===void 0)return{};let r=a.hasAttribute?.("data-ds-dark-theme")===!0?t.dark:t.light,s={main:r.bg,sidebar:r.sidebar,card:r.card},c=e.defaultView?.getComputedStyle?.(a),l=i=>{let d=c?.getPropertyValue?.(i)?.trim()??"";if(d===""||Ln(d)!==void 0)return d;let u=e.createElement("canvas");u.width=u.height=1;let m=u.getContext("2d");m.fillStyle=d,m.fillRect(0,0,1,1);let[g,b,h,f]=m.getImageData(0,0,1,1).data;return to({r:g,g:b,b:h},f/255)};return Zu({main:l("--dsw-alias-bg-base"),sidebar:l("--dsw-specific-sidebar-fill"),colors:s},{minAlpha:n})}function Tl(e,t){let n=e?.body;return{apply:()=>{if(n===void 0)return;let o=t()??{};for(let r of Nl)o[r]===void 0?n.style.removeProperty(r):n.style.getPropertyValue?.(r)!==o[r]&&n.style.setProperty(r,o[r])},clear(){if(n!==void 0)for(let o of Nl)n.style.removeProperty(o)}}}var re=Ie(Be(),1);var Fl=Ie(Qa(),1);var ut=Ie(Be(),1);var Yo=kt.notify;function Il({before:e,after:t,viewing:n,focused:a,enabled:o,muted:r,group:s}){if(e===void 0||o!==!0||r===!0||n===!0&&a===!0)return;let c=e?.pendingInteraction!==void 0;if(t?.pendingInteraction!==void 0&&(!c||t.pendingInteraction!==e.pendingInteraction))return"question";if(s!==!0&&t?.completionUnread===!0&&e?.completionUnread!==!0)return"reply"}function Al({title:e,kind:t}){let n=String(e??"").trim().slice(0,60),a=v(t==="question"?"Waiting for your answer":"A new reply is waiting");return{title:n===""?"Godbot":n,body:a}}function Rl(e){try{let t=JSON.parse(e??"null");if(t===null||typeof t!="object")return{enabled:!0,muted:{}};let n=t.muted!==null&&typeof t.muted=="object"?Object.fromEntries(Object.entries(t.muted).filter(([,a])=>a===!0)):{};return{enabled:t.enabled!==!1,muted:n}}catch{return{enabled:!0,muted:{}}}}function Ll(e,t){let n=typeof t.enabled=="boolean"?t.enabled:e.enabled,a={...e.muted};return t.mute!==void 0&&(t.mute.on===!0?a[t.mute.id]=!0:delete a[t.mute.id]),{enabled:n,muted:a}}function Ol(e){let t=0;for(let n of e??[])(n.unread===!0||n.pending===!0)&&(t+=1);return t}function Bl({statuses:e,roster:t,approvals:n=[]}){let a=[];for(let[o,r]of[[!1,t.bots??[]],[!0,t.rooms??[]]])for(let s of r){let c=s.sessionId??s.id,l=e?.get(c),i=t.questions?.[c],d=n.filter(g=>o?g.roomId===s.id:g.roomId===void 0&&g.botId===s.id),u=l?.pendingInteraction,m=[...i?[`question:${i.id}`]:[],...d.map(g=>`approval:${g.id}`),...u!==void 0?[`interaction:${u?.id??u?.kind??"pending"}`]:[]].sort();l===void 0&&m.length===0||a.push({id:s.id,sessionId:c,name:s.name,group:o,unread:l?.completionUnread===!0,pending:m.length>0,status:{...l,pendingInteraction:m.length>0?m.join("|"):void 0}})}return a}var ep=e=>Promise.resolve(oo()?.notify?.(e)).catch(()=>{}),oo=()=>typeof window>"u"?void 0:Gt(),Xo=()=>Rl(typeof localStorage>"u"?null:localStorage.getItem(Yo)),tp=e=>{try{localStorage.setItem(Yo,JSON.stringify(e))}catch{}return e},Qo=new Set,no=Xo();function np(){let[,e]=(0,ut.useState)(0);return(0,ut.useEffect)(()=>{let t=()=>e(n=>n+1);return Qo.add(t),()=>{Qo.delete(t)}},[]),no}function Pl(e){no=tp(Ll(no,e));for(let t of Qo)t();return no}function Ml({useSessions:e,useSessionStatus:t,useRoster:n,useWork:a,actions:o}){let r=a(d=>d),s=n(d=>d),c=t(d=>d),l=e(d=>Object.values(d.byId).find(u=>(u?.retainedBy?.mainView??0)>0)?.id??null),i=(0,ut.useRef)(new Map);return(0,ut.useEffect)(()=>{oo()?.onOpenSession?.(u=>{o.openSession?.(u)})},[]),(0,ut.useEffect)(()=>{let d=Xo(),u=document.hasFocus?.()!==!1&&document.visibilityState!=="hidden",m=Bl({statuses:c,roster:s,approvals:r.approvals}),g=new Map;for(let b of m){let{id:h,sessionId:f,name:y,group:x,status:k}=b,I=i.current.get(h);g.set(h,k);let N=Il({before:I,after:k,viewing:l===f,focused:u,enabled:d.enabled,muted:d.muted[h]===!0,group:x});N!==void 0&&ep({sessionId:h,...Al({title:y,kind:N})})}i.current=g,oo()?.setBadge?.(Ol(m))},[c,l,s,r]),null}function Dl(){let e=np(),[t,n]=(0,ut.useState)(void 0);(0,ut.useEffect)(()=>{let o=!1;return Promise.resolve(oo()?.notifyStatus?.()).then(r=>{o||n(r)}).catch(()=>{}),()=>{o=!0}},[]);let a=t==="denied";return(0,ut.createElement)("div",{className:"bt-set-row"},(0,ut.createElement)("div",{className:"bt-set-copy"},(0,ut.createElement)("span",null,v("Notifications")),(0,ut.createElement)("span",{className:"bt-set-hint"},v("Tell me when a Bot answers while I am looking elsewhere.")),a?(0,ut.createElement)("span",{className:"bt-set-hint bt-danger",role:"alert"},v("System notifications are turned off for Godbot. Unread marks still show them.")):null),(0,ut.createElement)("div",{className:"bt-set-control"},(0,ut.createElement)(on,{label:v("Notifications"),on:e.enabled===!0,onChange:o=>Pl({enabled:o})})))}function Zo(e){return Xo().muted[e]===!0}function _l(e){return Pl({mute:{id:e,on:!Zo(e)}})}function ea({mode:e,plain:t=!1}){return{shell:e==="bot",conversation:e==="bot"&&!t}}var cn=["shell","conversation"];function jl(e,t){for(let n of[...e].reverse())try{n?.()}catch(a){console.warn(`[Godbot] ${t}`,a)}}function zl(e,{onError:t}={}){let n={shell:[],conversation:[]},a=c=>{let l=n[c];n[c]=[],jl(l,`withdraw ${c}`)},o=c=>{let l=[];try{for(let i of e[c]())i&&l.push(i());return n[c]=l,!0}catch(i){return jl(l,`roll back ${c}`),console.warn(`[Godbot] install ${c}`,i),t?.(c,i),!1}},r={},s={reconcile(c){r=c;for(let l of[...cn].reverse())c[l]||a(l);for(let l of cn)if(!(!c[l]||n[l].length>0)&&!o(l))break},remount(c,l=r){if(cn.includes(c)){for(let i of cn.slice(cn.indexOf(c)+1))a(i);a(c),s.reconcile(l)}},dispose(){for(let c of[...cn].reverse())a(c)}};return s}function dn(e,{priority:t,key:n,id:a}){if(t===void 0)return;let o=e.filter(r=>(n===void 0||r.options?.key===n)&&(a===void 0||r.options?.id===a)).map(r=>(r.options?.priority??0)-1);return Math.min(t,...o)}var op=Ft(()=>import("./settings-NPIIF6YN.js").then(e=>({default:e.SettingsDialog}))),ap={"settings.launcher":{kind:"single",scope:"root"},"settings.trigger":{kind:"single",scope:"root"},"settings.header":{kind:"single",scope:"root"},"settings.action":{kind:"list",scope:"root"},"settings.close":{kind:"single",scope:"root"},"settings.section":{kind:"list",scope:"root"},"settings.section.icon":{kind:"list",scope:"root",inline:!0},"settings.onboarding":{kind:"list",scope:"root"},"settings.general.item":{kind:"list",scope:"root"}},rp=new Set(["welcome-notice"]),sp=160,ip=2e3,lp=800,Wl=new Set(["checking","downloading","verifying","installing"]);function na(e){let t=e,n=new Set;return{getSnapshot:()=>t,subscribe:a=>(n.add(a),()=>n.delete(a)),set:a=>{t=typeof a=="function"?a(t):a;for(let o of[...n])o()}}}var cp=e=>(typeof e=="function"?e():e)??"";function ta(e,t,n,a){let o=-1,r=-1,s=[];return{getSnapshot:()=>{let c=e.getVersion(n),l=t()?.getSnapshot?.()?.revision??0;return(c!==o||l!==r)&&(o=c,r=l,s=a(e.entries(n))),s},subscribe:c=>{let l=[e.subscribe(n,c)],i=t();return typeof i?.subscribe=="function"&&l.push(i.subscribe(c)),()=>{for(let d of l)d()}}}}var Gl=(e,t)=>e.order-t.order,dp=e=>e.map(t=>({id:t.options.id??"",order:t.options.order??0,label:cp(t.options.label)})).sort(Gl),Vl=e=>e.map(t=>({id:t.options.id??"",order:t.options.order??0})).sort(Gl),up=e=>Vl(e).filter(t=>!rp.has(t.id));function pp(e){let t=na({failed:!1,opening:!1}),n=!0,a=!1,o=e?.subscribe(r=>{n&&(a=!0,t.set(s=>({...s,presentation:r,failed:!1})))});return e?.status().then(r=>{n&&!a&&t.set(s=>({...s,presentation:r}))},()=>{n&&!a&&t.set(r=>({...r,failed:!0}))}),{store:t,open:()=>{let r=t.getSnapshot();!n||e===void 0||r.opening||Wl.has(r.presentation?.phase)||(t.set({...r,opening:!0}),e.open().catch(()=>{n&&t.set(s=>({...s,failed:!0}))}).finally(()=>{n&&t.set(s=>({...s,opening:!1}))}))},dispose:()=>{n=!1,o?.()}}}function bp(e){let t=Object.values(e?.byId??{}).find(n=>(n?.retainedBy?.mainView??0)>0);return e?.phase==="ready"&&(t===void 0||t.blank===!0)}function gp({steps:e,requested:t,active:n,completed:a}){return t!==void 0?e.find(o=>o.id===t):n?e.find(o=>!a.has(o.id)):void 0}function mp(e){let[t,n]=(0,re.useState)(!1),[a,o]=(0,re.useState)(!1),r=(0,re.useRef)(e),s=(0,re.useRef)(void 0);return(0,re.useLayoutEffect)(()=>{let c=r.current;if(r.current=e,e!=="connected"){n(!1);return}(c==="disconnected"||c==="connecting")&&n(!0)},[e]),(0,re.useLayoutEffect)(()=>{if(!t||a)return;let c=setTimeout(()=>n(!1),ip);return()=>clearTimeout(c)},[t,a]),(0,re.useLayoutEffect)(()=>{if(e==="connecting"){s.current=Date.now();return}let c=s.current;if(c===void 0)return;s.current=void 0;let l=lp-(Date.now()-c);if(l<=0)return;o(!0);let i=setTimeout(()=>o(!1),l);return()=>{clearTimeout(i),o(!1)}},[e]),e==="connecting"||a?"connecting":e==="disconnected"?"disconnected":t?"recovered":void 0}var $l={check:"Could not check for updates. Try again later.","check-network":"Could not check for updates. Check your connection and try again.",download:"Could not download the update. Try again.","download-network":"Could not download the update. Check your connection and try again.",install:"Could not install the update. Try again later.","install-network":"Could not install the update. Check your connection and try again.","stop-failed":"Tasks could not stop safely, so the update was not installed. Try again later.","tasks-changed":"New tasks started. Confirm again to stop them and update.","tasks-unavailable":"Task status is not available. Try again when the workspace is ready.","fullscreen-timeout":"Could not leave full screen. Leave full screen and try again."};function Hl(e){let{presentation:t,failed:n}=e;if(n||t===void 0)return{label:v("Retry update"),detail:v("Retry update")};let a={idle:"",checking:v("Checking for updates\u2026"),available:v("New version"),downloading:v("{percent}%",{percent:t.percent??0}),verifying:v("Verifying the update\u2026"),installing:v("Getting ready to restart\u2026"),ready:v("Install and restart"),error:v("Retry update")}[t.phase]??"";return t.phase==="checking"||t.phase==="verifying"||t.phase==="installing"?{label:a,detail:t.version??a}:t.phase==="error"?{label:a,detail:v($l[t.failure??"install"]??$l.install)}:t.phase==="downloading"&&t.version!==void 0?{label:a,detail:v("Downloading the update: {percent}%, version {version}",{percent:t.percent??0,version:t.version})}:{label:a,detail:t.version===void 0?a:v("{label}: {version}",{label:a,version:t.version})}}var Kl=e=>e.failed||e.presentation!==void 0&&e.presentation.phase!=="idle";function fp({view:e,hidden:t,onOpen:n}){if(t||!Kl(e))return null;let a=Hl(e),o=e.failed||e.presentation?.phase==="error",r=e.opening||Wl.has(e.presentation?.phase);return(0,re.createElement)(zn,{label:a.detail,side:"top"},(0,re.createElement)("button",{type:"button",className:"bt-dsh-update","aria-label":a.label,"aria-disabled":r,onClick:()=>{r||n()}},(0,re.createElement)("span",{className:"bt-dsh-update-icon","aria-hidden":!0},o?(0,re.createElement)("span",{className:"bt-dsh-update-dot"}):r?(0,re.createElement)(ir,{size:14,className:"bt-spin"}):(0,re.createElement)(sr,{size:14})),(0,re.createElement)("span",null,a.label)))}function hp({useDesktopUpdate:e,useConnectionState:t}){let n=e(r=>r),a=t(r=>r);if((a==="disconnected"||a==="connecting")&&n.presentation?.phase!=="installing"||!Kl(n))return null;let o=Hl(n);return(0,re.createElement)(zn,{label:o.detail,side:"right"},(0,re.createElement)("span",{role:"img","aria-label":o.label,className:"bt-dsh-update-badge"}))}function vp({wide:e}){return(0,re.createElement)(re.Fragment,null,(0,re.createElement)(wn),e?(0,re.createElement)("span",{className:"bt-settings-trigger-label"},v("Settings")):null)}function yp(e){let{wide:t,renderSlot:n,actions:a,useUi:o,useRoster:r,useUpdate:s,useSessions:c,useSections:l,useGeneralItems:i,useOnboardingSteps:d,useOnboardingRequest:u,useConnectionState:m,useDesktopUpdate:g,useSettingsShortcut:b,reconnect:h,openDesktopUpdate:f,openOnboarding:y,finishOnboarding:x,holdSeat:k}=e,I=o(D=>D.settings),N=r(D=>D),P=l(D=>D),A=i(D=>D),$=d(D=>D),z=u(D=>D),W=m(D=>D),te=g(D=>D),ee=b(D=>D),se=c(bp),[ie,Ae]=(0,re.useState)(()=>new Set);(0,re.useEffect)(()=>{se||Ae(new Set)},[se]);let J=gp({steps:$,requested:z,active:se,completed:ie}),pe=(0,re.useRef)(J);(0,re.useEffect)(()=>{let D=pe.current===void 0&&J!==void 0;pe.current=J,D&&I&&a.closeSettings()},[J,I]);let Re=D=>{x(),Ae(E=>E.has(D)?E:new Set([...E,D]))},ve=mp(W),je=te.presentation?.phase==="installing",[_e,Ge]=tn(I,sp),be=!!_e;(0,re.useEffect)(()=>be?a.holdSettingsLook?.():void 0,[be]),(0,re.useLayoutEffect)(()=>k?.(),[]);let ke=I!=null,Le=()=>a.openSettings("general");return(0,re.createElement)(re.Fragment,null,(0,re.createElement)("div",{className:"bt-settings-row","data-rail":t?void 0:""},n("settings.launcher",{wide:t,settingsOpen:ke,openSettings:Le,openOnboarding:y,...ee?.keys?.length?{settingsShortcut:{keys:ee.keys,aria:ee.aria}}:{}},{fallback:(0,re.createElement)(zn,{disabled:ke,label:v("Settings"),shortcutKeys:ee?.keys},(0,re.createElement)("button",{type:"button",className:"bt-settings-trigger","aria-label":v("Settings"),"aria-keyshortcuts":ee?.aria,"aria-haspopup":"dialog","aria-expanded":ke,onClick:Le},n("settings.trigger",{wide:t})))}),(0,re.createElement)(rr,{state:t&&!je?ve:void 0,disconnectedLabel:v("Connection lost. Refresh to retry"),connectingLabel:v("Reconnecting"),recoveredLabel:v("Connected"),reconnectActionLabel:v("Connection lost. Reconnect now"),restartActionLabel:v("Connection dropped and retrying. Reconnect now"),onReconnect:h}),t?(0,re.createElement)(fp,{view:te,hidden:ve!==void 0&&!je,onOpen:f}):null),_e?(0,Fl.createPortal)((0,re.createElement)(Wt,{fallback:(0,re.createElement)(wt,{variant:"panel",overlay:!0,label:v("Loading\u2026")})},(0,re.createElement)(op,{page:_e.page,id:_e.id,roster:N,actions:a,useUpdate:s,leaving:Ge,dsh:{sections:P,items:A,renderSlot:n}})),document.body):null,J!==void 0?n("settings.onboarding",{stepId:J.id,explicit:z!==void 0,complete:()=>Re(J.id),openSection:D=>{x(),a.openSettings(...wp(D))}},{only:J.id}):null)}function wp(e){return e==="general"?["general"]:e==="models"?["models"]:["dsh",e]}function Ul(e,t,n){let a=e?.version!==t?.version?"version":"commit";return[e?.[a]??n,t?.[a]??n]}function ql({label:e,from:t,to:n,done:a}){return(0,re.createElement)(re.Fragment,null,(0,re.createElement)("span",{className:"bt-release-label"},e),(0,re.createElement)("span",{className:`bt-release-name${a?" bt-release-faded":""}`},t),(0,re.createElement)("span",{"aria-hidden":!0,className:`bt-release-line${a?" bt-release-done":""}`}),(0,re.createElement)("span",{className:`bt-release-name${a?"":" bt-release-faded"}`},n))}function xp({useReleaseChange:e,dismissRelease:t,reloadPage:n}){let a=e(i=>i);if(a==null)return null;let o=v("Unknown"),[r,s]=Ul(a.previous,a.host,o),[c,l]=Ul(a.page,a.host,o);return(0,re.createElement)(_t,{title:v("The service version changed"),close:t,closeLabel:v("Not now"),dismissOnBackdrop:!0},(0,re.createElement)("p",null,v("This page paused live updates. Reload to load the new version.")),(0,re.createElement)("div",{className:"bt-release-grid"},(0,re.createElement)(ql,{label:v("Service"),from:r,to:s,done:!0}),(0,re.createElement)(ql,{label:v("Page"),from:c,to:l,done:!1})),(0,re.createElement)("div",{className:"gb-modal-actions bt-release-actions"},(0,re.createElement)("button",{type:"button",onClick:t},v("Not now")),(0,re.createElement)("button",{type:"button",className:"gb-modal-primary",onClick:n},v("Reload to load the new version"))))}function kp({useDocument:e,openDocument:t,loadDocument:n}){let a=e(o=>o);return(0,re.useEffect)(()=>{n()},[]),a.status!=="ready"?null:(0,re.createElement)("div",{className:"bt-doc-action"},a.error?(0,re.createElement)("span",{className:"bt-danger bt-set-hint",role:"alert"},v("Could not open the settings file")):null,(0,re.createElement)("button",{type:"button",className:"bt-soft bt-soft-sm",disabled:a.opening,onClick:t},v("Open settings file")))}function Sp(e,t){let n=na({status:"idle",opening:!1,error:null}),a=null,o=()=>{let r=e.getSnapshot();if(r.view===void 0){r.error!==null&&r.error!==void 0&&n.set(s=>({...s,status:"unavailable",error:r.error}));return}n.set(s=>({...s,status:r.view.hasDocument?"ready":"unavailable",error:null}))};return{store:n,load:async()=>{a??=e.subscribe(o),n.set(r=>({...r,status:r.status==="ready"?"ready":"loading",error:null})),await e.ensure(),o()},open:async()=>{let r=n.getSnapshot();if(!(r.status!=="ready"||r.opening)){n.set(s=>({...s,opening:!0,error:null}));try{let s=await t();s.ok||n.set(c=>({...c,error:s.error?.message??"failed"}))}catch(s){n.set(c=>({...c,error:String(s?.message??s)}))}finally{n.set(s=>({...s,opening:!1}))}}},dispose:()=>{a?.(),a=null}}}function Np({useDeveloperTools:e,setEnabled:t}){let n=e(c=>c),[a,o]=(0,re.useState)(!1),[r,s]=(0,re.useState)(!1);return(0,re.createElement)("div",{className:"bt-set-row"},(0,re.createElement)("div",{className:"bt-set-copy"},(0,re.createElement)("span",null,v("Show code work view")),r?(0,re.createElement)("span",{className:"bt-set-hint bt-danger",role:"alert"},v("Could not save. Try again.")):null),(0,re.createElement)("div",{className:"bt-set-control"},(0,re.createElement)(on,{label:v("Show code work view"),on:n===!0,disabled:a||n===void 0,onChange:c=>{o(!0),s(!1),Promise.resolve(t(c)).catch(()=>s(!0)).finally(()=>o(!1))}})))}function Cp(e){let t=0;return{hold:()=>{t+=1,e?.set(!0);let n=!1;return()=>{n||(n=!0,t-=1,t===0&&e?.set(!1))}}}}function Jl(e,{face:t,actions:n,ui:a,held:o}){let r=e.slots,s=()=>e.get("locale"),c=na(void 0),l=N=>{n.closeSettings(),c.set(N)},i=()=>c.set(void 0),d=globalThis.dshDesktop,u=pp(d?.protocolVersion===1?d.updates:void 0),m={getSnapshot:()=>e.get("connection")?.state.getSnapshot(),subscribe:N=>e.get("connection")?.state.subscribe(N)??(()=>{})},g={getSnapshot:()=>e.get("shortcuts")?.catalog.getSnapshot().find(N=>N.id==="settings.open"),subscribe:N=>e.get("shortcuts")?.catalog.subscribe(N)??(()=>{})},b=ta(r,s,"settings.section",dp),h=ta(r,s,"settings.general.item",Vl),f=ta(r,s,"settings.onboarding",up),y=Cp(o),x=()=>{let N=t();return{...N,reconnect:()=>e.get("connection")?.reconnect(),openDesktopUpdate:()=>u.open(),openOnboarding:l,finishOnboarding:i,holdSeat:y.hold,hooks:{...N.hooks,sections:b,generalItems:h,onboardingSteps:f,onboardingRequest:c,connectionState:m,desktopUpdate:u.store,settingsShortcut:g}}},k=[()=>u.dispose(),r.inject("sidebar.settings",()=>{let N;try{N=r.register({name:"sidebar.settings",inject:x,children:ap},yp)}catch(A){return console.warn("[Godbot] DSH settings shell is on; Godbot settings show its own pages only",A),()=>{}}let P=r.inject("settings.trigger",()=>r.register({name:"settings.trigger"},vp));return()=>{P(),N()}})];d?.protocolVersion===1&&k.push(r.inject("sidebar.toggle.badge",()=>r.register({name:"sidebar.toggle.badge",inject:()=>({hooks:{desktopUpdate:u.store,connectionState:m}})},hp)));let I=[e.inject(["shortcuts"],N=>{N.effect(()=>N.shortcuts.register({id:"settings.open",label:()=>v("Open settings"),aliases:["settings","preferences"],defaults:{"desktop:macos":{code:"Comma",modifiers:["primary"]},"desktop:windows":{code:"Comma",modifiers:["primary"]},"desktop:linux":{code:"Comma",modifiers:["primary"]},"web:macos":{code:"Comma",modifiers:["primary","alt"]},"web:windows":{code:"Comma",modifiers:["primary","alt"]}},regions:["page","editable","terminal"],modals:["settings"],resolve:({modal:P})=>a.getSnapshot().settings?{status:"handled",run:()=>n.closeSettings()}:P!==null&&P!=="settings"?{status:"blocked",reason:"modal"}:{status:"handled",run:()=>n.openSettings("general")}}),"godbot: settings command")}),e.inject(["modules"],N=>{let P="shell.overlay",A="host-release-change";N.effect(()=>r.inject(P,()=>r.register({name:P,id:A,priority:dn(r.entries(P),{id:A,priority:-100}),inject:()=>({dismissRelease:()=>N.modules.entries.dismissRelease(),reloadPage:()=>globalThis.location.reload(),hooks:{releaseChange:N.modules.entries.releaseChange}})},xp)),"godbot: host release prompt")}),e.effect(()=>r.inject("settings.general.item",()=>r.register({name:"settings.general.item",id:"notifications",order:5},Dl)),"godbot: notifications row"),e.inject(["configForms"],N=>{N.effect(()=>r.inject("settings.general.item",()=>r.register({name:"settings.general.item",id:"developer-tools",order:15,inject:()=>({hooks:{developerTools:N.configForms.developerTools.enabled},setEnabled:async P=>{let A=N.configForms.get("ui-settings"),$=A.getSnapshot().value?.enabled,z=Date.now();await N.configForms.developerTools.setEnabled(P),$!==void 0&&$!==P&&A.getSnapshot().value?.enabled===P&&e.get("productAnalytics")?.track("code_work_view_toggle",{is_enabled:P},z)}})},Np)),"godbot: code work view row")}),e.inject(["remote","remote.settings","configForms"],N=>{N.remote.$host?.isLoopback&&N.effect(()=>{let P=Sp(N.configForms.describe(),()=>N.remote.settings.openSettingsDocument()),A=r.inject("settings.action",()=>r.register({name:"settings.action",id:"open-document",order:0,inject:()=>({hooks:{document:P.store},openDocument:()=>{P.open()},loadDocument:()=>{P.load()}})},kp));return()=>{A(),P.dispose()}},"godbot: settings file action")})];return{openOnboarding:l,dispose:()=>{for(let N of I)N.dispose();for(let N of k)N()}}}var Yl=`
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
`;var Ql="@deepseek-ai/dsh-experimental-voice-input-bundle",Xl=new Set(["ready","standby","waking"]);async function aa(e){let t=await e.catalog();if(!t?.ok)throw new Error(t?.error?.message??"Speech catalog failed");let n=t.value,a=n.providers.find(o=>o.id===n.selection.providerId);return{catalog:n,usable:Xl.has(a?.preparation?.phase)}}async function Zl(e,t){try{return(await e.prepare(t))?.ok!==!1}catch{return!1}}function ec(e){let t=e.providers.find(a=>a.id===e.selection.providerId)?.preparation;return t===void 0?{state:"done",failed:!1}:Xl.has(t.phase)?{state:"usable"}:t.phase==="failed"||t.phase==="cancelled"||t.phase==="unprepared"?{state:"done",failed:t.phase==="failed"}:{state:"waiting",pct:t.phase==="downloading"&&t.totalBytes?Math.floor(t.completedBytes/t.totalBytes*100):void 0}}function Ep(e,t=16e3){let n=new Uint8Array(44+e.length*2),a=new DataView(n.buffer),o=(r,s)=>{for(let c=0;c<s.length;c+=1)n[r+c]=s.charCodeAt(c)};return o(0,"RIFF"),a.setUint32(4,36+e.length*2,!0),o(8,"WAVEfmt "),a.setUint32(16,16,!0),a.setUint16(20,1,!0),a.setUint16(22,1,!0),a.setUint32(24,t,!0),a.setUint32(28,t*2,!0),a.setUint16(32,2,!0),a.setUint16(34,16,!0),o(36,"data"),a.setUint32(40,e.length*2,!0),e.forEach((r,s)=>{let c=Math.max(-1,Math.min(1,r));a.setInt16(44+s*2,c<0?Math.round(c*32768):Math.round(c*32767),!0)}),n}function Tp(e){let t="";for(let n=0;n<e.length;n+=32768)t+=String.fromCharCode(...e.subarray(n,n+32768));return btoa(t)}var oa=(e,t)=>Object.assign(new Error(e),{kind:e,cause:t});async function tc(){let e=navigator.mediaDevices;if(!e?.getUserMedia||typeof MediaRecorder>"u")throw oa("unavailable");let t;try{t=await e.getUserMedia({audio:{echoCancellation:!0,noiseSuppression:!0},video:!1})}catch(i){throw oa(i?.name==="NotAllowedError"?"blocked":"failed",i)}let n=new AudioContext,a=n.createAnalyser();a.fftSize=512,n.createMediaStreamSource(t).connect(a);let o=new Float32Array(a.fftSize),r=new MediaRecorder(t),s=[];r.ondataavailable=i=>{i.data.size>0&&s.push(i.data)},r.start();let c=!1,l=()=>{c||(c=!0,r.state!=="inactive"&&r.stop(),t.getTracks().forEach(i=>i.stop()),n.close().catch(()=>{}))};return{level(){if(c)return 0;a.getFloatTimeDomainData(o);let i=0;for(let d of o)i+=d*d;return Math.min(1,Math.sqrt(i/o.length)*4)},cancel:l,async finish(i){if(c||r.state==="inactive")return l(),null;try{await new Promise(h=>{r.onstop=h,r.stop()}),t.getTracks().forEach(h=>h.stop());let d=new Blob(s,{type:r.mimeType});if(d.size===0)return null;let u=await n.decodeAudioData(await d.arrayBuffer()),m=Math.max(1,Math.floor(Math.min(u.duration,i)*16e3)),g=new OfflineAudioContext(1,m,16e3),b=g.createBufferSource();return b.buffer=u,b.connect(g.destination),b.start(),Ep((await g.startRendering()).getChannelData(0))}finally{l()}}}}async function nc(e,t,n,a){if(n.byteLength>t.maxAudioBytes)throw oa("too-long");let o=await e.transcribe({audioBase64:Tp(n),...t.selection},a);if(!o?.ok)throw Object.assign(new Error(o?.error?.message??"Transcription failed"),{kind:"service"});return String(o.value?.text??"").trim()}function oc(e,t){let n=e?.timeline?.turns?.get(t);if(n===void 0)return;let a=n.data?.get("turn-tail")?.closing;if(a!==void 0)return a===null?"":(a.blocks??[]).filter(o=>o.kind==="text"&&o.text.trim()!=="").map(o=>o.text).join(`

`)}function ac({loud:e=.12,quiet:t=.06,quietMs:n=1200}={}){let a=0,o=0;return(r,s)=>r>=e?(a||=s,o=0,"speech"):a?(r<t&&(o||=s),o&&s-o>=n?"done":"speech"):"waiting"}var rc=e=>e.find(t=>t.store&&typeof t.inject=="function");function Ip(e,t){let n=rc(e);return{...n?{store:n.store}:{},inject:(...a)=>{let o=n?.inject(...a)??{},r=t();return{...o,...r,hooks:{...o.hooks,...r.hooks}}}}}function sc(e,t,n,a){let o="conversation.session.header",r,s,c=()=>{let i=e.entries(o).filter(u=>u.component!==n),d=rc(i);s&&r===d||(s?.(),r=d,s=e.register({name:o,priority:dn(i,{priority:a}),...Ip(i,t)},n))},l=e.subscribe(o,c);try{c()}catch(i){throw l(),i}return()=>{l(),s?.()}}var Kt=Ie(Be(),1);async function*ic(e,t){let n=0,a;for(;;){let o=await e("file-download",{...t,offset:n,...a===void 0?{}:{version:a}}),r=Uint8Array.from(atob(o.bytes),s=>s.charCodeAt(0));if(o.nextOffset===void 0){yield{...o,data:r};return}if(o.nextOffset!==n+r.length||o.done!==!0&&r.length===0||a!==void 0&&a!==o.version)throw new Error("This file is no longer available");if(yield{...o,data:r},o.done===!0)return;n=o.nextOffset,a=o.version}}function lc(e){if(typeof e!="string"||!e.includes("?"))return null;let t=new URLSearchParams(e.slice(e.indexOf("?")+1)),n=t.get("sessionId"),a=t.get("seq"),o=t.get("index"),r=a===null?NaN:Number(a),s=o===null?NaN:Number(o);return typeof n!="string"||n===""||!Number.isInteger(r)||!Number.isInteger(s)?null:{sessionId:n,seq:r,index:s}}function cc({actionUrl:e,available:t=!0,pending:n=!1}){let[a,o]=(0,Kt.useState)(!1),[r,s]=(0,Kt.useState)(null),c=lc(e);return c===null?null:(0,Kt.createElement)("span",{className:"bt-file-save"},(0,Kt.createElement)("button",{type:"button",className:"bt-soft bt-soft-sm",disabled:a||n||t!==!0,onClick:()=>{o(!0),s(null),(async()=>{let i=[],d;for await(let g of ic(Ee,c))i.push(g.data),d=g;let u=URL.createObjectURL(new Blob(i,{type:d.mime})),m=Object.assign(document.createElement("a"),{href:u,download:d.name});document.body.append(m),m.click(),m.remove(),setTimeout(()=>URL.revokeObjectURL(u),1e4)})().catch(i=>s(i?.message??v("Could not save this file"))).finally(()=>o(!1))}},a?v("Saving\u2026"):v("Save")),r===null?null:(0,Kt.createElement)("span",{className:"bt-set-hint",role:"alert"},r))}function dc(e,t){return(n,a)=>e?.get?.("chatFileMentions")?.forClosing(n,t,a)}var Ye=Ie(Be(),1);var mt=Ie(Qa(),1);var ae=Ie(Be(),1);var Ap=160,ra=2,Rp=220,sa=180,Lp=e=>[...new Set(String(e??"").toLowerCase().split(/\s+/).filter(Boolean))];function ia(e,t){let n=String(e??"");if(t.length===0)return n;let a=new RegExp(`(${t.map(o=>o.replace(/[.*+?^${}()|[\]\\]/g,"\\$&")).join("|")})`,"giu");return n.split(a).map((o,r)=>r%2===1?(0,ae.createElement)("mark",{key:r},o):o)}function Op(e,t){let n=String(e??"");if(n.length<=sa)return n;let a=n.toLowerCase(),o=t.reduce((s,c)=>{let l=a.indexOf(c);return l>=0&&(s<0||l<s)?l:s},-1),r=Math.max(0,(o<0?0:o)-60);return`${r>0?"\u2026":""}${n.slice(r,r+sa)}${r+sa<n.length?"\u2026":""}`}var la=(e,t)=>e?.botId===void 0?v("You"):t.byId[e.botId]?.name??e?.name??v("a Bot");function uc({line:e,roster:t,terms:n,className:a}){return(0,ae.createElement)("div",{className:a},(0,ae.createElement)("div",{className:"bt-gs-meta"},(0,ae.createElement)("span",{className:"bt-gs-author"},la(e,t)),Number.isFinite(e.time)?(0,ae.createElement)("span",{className:"bt-gs-when"},Vn(e.time)):null),(0,ae.createElement)("div",{className:"bt-gs-line"},ia(e.text,n)))}function Bp({hit:e,roster:t,terms:n,back:a}){return(0,ae.createElement)("div",{className:"bt-gs-detail"},(0,ae.createElement)("button",{type:"button",className:"bt-gs-back",onClick:a},(0,ae.createElement)("span",{className:"bt-gs-back-ico","aria-hidden":!0},(0,ae.createElement)(ur)),v("Back to results")),(0,ae.createElement)("div",{className:"bt-gs-meta"},(0,ae.createElement)("span",{className:"bt-gs-author"},la(e,t)),Number.isFinite(e.time)?(0,ae.createElement)("span",{className:"bt-gs-when"},Vn(e.time)):null),(0,ae.createElement)("div",{className:"bt-gs-full"},ia(e.text,n)),e.before!==void 0||e.after!==void 0?(0,ae.createElement)("div",{className:"bt-gs-context","aria-label":v("Around this message")},(0,ae.createElement)("div",{className:"bt-gs-context-label"},v("Around this message")),e.before!==void 0?(0,ae.createElement)(uc,{line:e.before,roster:t,terms:n,className:"bt-gs-ctx"}):null,e.after!==void 0?(0,ae.createElement)(uc,{line:e.after,roster:t,terms:n,className:"bt-gs-ctx"}):null):null)}function pc({room:e,roster:t,token:n,actions:a}){let[o,r]=(0,ae.useState)(""),[s,c]=(0,ae.useState)(null),[l,i]=(0,ae.useState)(!1),[d,u]=(0,ae.useState)(!1),[m,g]=(0,ae.useState)(null),[b,h]=(0,ae.useState)(null),[f,y]=(0,ae.useState)(null),[x,k]=(0,ae.useState)(!1),I=(0,ae.useRef)(null),N=(0,ae.useRef)(0),P=(0,ae.useRef)(null),A=()=>{x||(k(!0),setTimeout(()=>a.closeGroupSearch(n),Ap))};Ut(A);let $=Lp(o),z=o.trim();(0,ae.useEffect)(()=>{let J=++N.current;if(P.current?.abort(),z.length<ra){c(null),i(!1),u(!1),g(null),h(null);return}u(!1),h(null);let pe=new AbortController,Re=setTimeout(()=>{i(!0),Ee("group-search",{roomId:e.id,query:z},pe.signal).then(ve=>{J===N.current&&(c({query:z,results:Array.isArray(ve?.results)?ve.results:[],hasMore:ve?.hasMore===!0}),i(!1),g(null))},ve=>{ve?.name==="AbortError"||J!==N.current||(i(!1),g(ve))})},Rp);return()=>{clearTimeout(Re),pe.abort(),P.current?.abort()}},[z,e.id]),(0,ae.useEffect)(()=>{y(null)},[z]);let W=s?.results??[],te=()=>{if(d||s?.query!==z||s?.hasMore!==!0)return;let J=W.at(-1)?.seq,pe=Number.isInteger(J)?{before:J}:{offset:W.length},Re=N.current,ve=new AbortController;return P.current?.abort(),P.current=ve,u(!0),h(null),Ee("group-search",{roomId:e.id,query:z,...pe},ve.signal).then(je=>{if(Re!==N.current)return;let _e=Array.isArray(je?.results)?je.results:[];c(Ge=>{let be=new Set((Ge?.results??[]).map(Le=>Le.seq).filter(Le=>Le!==void 0)),ke=_e.filter(Le=>Le.seq===void 0||!be.has(Le.seq));return{query:Ge?.query??z,results:[...Ge?.results??[],...ke],hasMore:je?.hasMore===!0}}),u(!1)},je=>{je?.name==="AbortError"||Re!==N.current||(u(!1),h(je))})},ee=f!==null?(0,ae.createElement)(Bp,{hit:f,roster:t,terms:$,back:()=>y(null)}):z.length<ra?(0,ae.createElement)("div",{className:"bt-palette-empty"},(0,ae.createElement)("span",{className:"bt-palette-empty-icon","aria-hidden":!0},(0,ae.createElement)($n)),(0,ae.createElement)("span",{className:"bt-palette-empty-label"},v("Search this group\u2019s messages")),(0,ae.createElement)("span",{className:"bt-palette-empty-hint"},v("Type at least two characters"))):m!==null?(0,ae.createElement)("div",{className:"bt-palette-empty"},(0,ae.createElement)("span",{className:"bt-palette-empty-label"},vn(m?.message??m))):W.length===0?(0,ae.createElement)("div",{className:"bt-palette-empty"},l?(0,ae.createElement)("span",{className:"bt-palette-empty-label"},v("Searching\u2026")):[(0,ae.createElement)("span",{className:"bt-palette-empty-icon",key:"ico","aria-hidden":!0},(0,ae.createElement)($n)),(0,ae.createElement)("span",{className:"bt-palette-empty-label",key:"label"},v("No messages found")),(0,ae.createElement)("span",{className:"bt-palette-empty-hint",key:"hint"},v("Try a different word"))]):W.map((J,pe)=>(0,ae.createElement)("button",{key:`${J.seq??pe}`,type:"button",className:"bt-gs-row",onClick:()=>y(J)},(0,ae.createElement)("div",{className:"bt-gs-meta"},(0,ae.createElement)("span",{className:"bt-gs-author"},la(J,t)),Number.isFinite(J.time)?(0,ae.createElement)("span",{className:"bt-gs-when"},Vn(J.time)):null),(0,ae.createElement)("div",{className:"bt-gs-snippet"},ia(Op(J.text,$),$)))),se=s?.query===z,ie=se&&s?.hasMore===!0?(0,ae.createElement)("button",{type:"button",className:"bt-soft bt-soft-sm",disabled:d,onClick:()=>{te()}},v("Load more")):null,Ae=se&&f===null&&m===null&&z.length>=ra&&W.length>0?(0,ae.createElement)("div",{className:"bt-gs-foot"},(0,ae.createElement)("span",null,W.length===1?v("1 match"):v("{count} matches",{count:W.length})),ie!==null||b!==null?(0,ae.createElement)("span",{className:"bt-gs-foot-side"},b!==null?(0,ae.createElement)("span",null,vn(b?.message??b)):null,ie):null):null;return(0,ae.createElement)("div",{className:"bt-palette-layer","data-leaving":x||void 0},(0,ae.createElement)("div",{className:"bt-backdrop",onMouseDown:A}),(0,ae.createElement)("div",{className:"bt-palette bt-gs",role:"dialog","aria-modal":!0,"aria-label":v("Search this group")},(0,ae.createElement)("div",{className:"bt-palette-head"},(0,ae.createElement)("span",{className:"bt-palette-glyph","aria-hidden":!0},(0,ae.createElement)($n)),(0,ae.createElement)("input",{ref:I,autoFocus:!0,value:o,"aria-label":v("Search this group"),placeholder:v("Search messages in {name}",{name:e.name}),onChange:J=>r(J.target.value)}),o!==""?(0,ae.createElement)("button",{type:"button",className:"bt-palette-clear","aria-label":v("Clear search"),onClick:()=>{r(""),y(null),I.current?.focus()}},(0,ae.createElement)(yn)):(0,ae.createElement)("button",{type:"button",className:"bt-palette-clear","aria-label":v("Close"),onClick:A},(0,ae.createElement)(yn))),(0,ae.createElement)("div",{className:"bt-gs-body","aria-live":"polite"},ee),Ae))}var ce=Ie(Be(),1);var it=Ie(Be(),1);var Pp=1500,bc=[],Mp=[],Dp=3e3,ca=e=>typeof e=="string"&&e.length>Pp?e:null,_p=e=>`Pasted text (${e.length} characters).txt`,jp=(e,t)=>e.attachmentId===null||t.includes(e.attachmentId);function zp(e){let t=e.querySelector('[data-slot="conversation.input.attachments"] [role="group"]');return t===null?[]:[...t.children].map(n=>{let a=n.querySelector("img[alt]")?.getAttribute("alt")??"";return a!==""?a:n.querySelector("[title]")?.getAttribute("title")??""})}function $p(e,t,n){if(n.length!==t.length)return[];let a=new Set;for(let r of e)r.attachmentId!==null&&a.add(r.attachmentId);let o=[];for(let r of e){if(r.attachmentId!==null||!r.name)continue;let s=n.findIndex((c,l)=>c===r.name&&!a.has(t[l]));s!==-1&&(a.add(t[s]),o.push({blockId:r.id,attachmentId:t[s]}))}return o}function Up({block:e,inputActions:t,draft:n=""}){let a=e?.text??"";return a===""||!t?!1:(e.attachmentId&&typeof t.removeAttachment=="function"&&t.removeAttachment(e.attachmentId),typeof t.insertText=="function"&&t.insertText(a,t.captureInsertion())||t.setDraft?.(`${n}${a}`),!0)}function qp({event:e,card:t,sessionId:n,actions:a}){if((e.clipboardData?.files?.length??0)>0)return null;let o=ca(e.clipboardData?.getData("text/plain")??"");if(o===null)return null;let r=t.querySelector("input[type=file]");if(r==null)return null;let s=new File([o],_p(o),{type:"text/plain"});e.preventDefault(),e.stopPropagation();let c=new DataTransfer;return c.items.add(s),r.files=c.files,r.dispatchEvent(new Event("change",{bubbles:!0})),a.addPaste(n,o,s.name),s.name}function da({text:e,onPutBack:t,onRemove:n}){return(0,it.createElement)("div",{className:"bt-paste-card"},(0,it.createElement)("span",{className:"bt-paste-icon","aria-hidden":!0},(0,it.createElement)(br)),(0,it.createElement)("span",{className:"bt-paste-label"},v("Pasted text \xB7 {count} characters",{count:e.length.toLocaleString()})),t===void 0?null:(0,it.createElement)("button",{type:"button",className:"bt-paste-put",title:v("Put back into the box"),onClick:t},v("Put back")),(0,it.createElement)("button",{type:"button",className:"bt-paste-x","aria-label":v("Remove pasted text"),title:v("Remove pasted text"),onClick:n},"\xD7"))}function gc({sessionId:e,inputActions:t,useUi:n,useInput:a,actions:o}){let r=n(l=>l.paste?.[e])??bc,s=a?.(l=>l.draft)??"";if(r.length===0)return null;let c=l=>{l.attachmentId&&typeof t?.removeAttachment=="function"&&t.removeAttachment(l.attachmentId),o.removePaste(e,[l.id])};return(0,it.createElement)("div",{className:"bt-paste-dock"},r.map(l=>(0,it.createElement)(da,{key:l.id,text:l.text,onPutBack:()=>{Up({block:l,inputActions:t,draft:s})&&o.removePaste(e,[l.id])},onRemove:()=>c(l)})))}function mc({sessionId:e,inputActions:t,useInput:n,useUi:a,actions:o}){let r=(0,it.useRef)(null),s=a(i=>i.paste?.[e])??bc,c=n?.(i=>i.attachmentIds)??Mp,l=(0,it.useRef)({blocks:s,ids:c});return l.current={blocks:s,ids:c},(0,it.useEffect)(()=>{if(!s.some(m=>m.attachmentId===null))return;let i=r.current?.closest("[data-composer-card]");if(i==null)return;let d=()=>{let{blocks:m,ids:g}=l.current;if(!m.some(h=>h.attachmentId===null))return;let b=$p(m,g,zp(i));b.length>0&&o.linkPastes(e,b)};d();let u=new MutationObserver(d);return u.observe(i,{childList:!0,subtree:!0}),()=>u.disconnect()},[c,s]),(0,it.useEffect)(()=>{let i=l.current.blocks.filter(d=>!jp(d,c));i.length>0&&o.removePaste(e,i.map(d=>d.id))},[c]),(0,it.useEffect)(()=>{let i=s.filter(u=>u.attachmentId===null);if(i.length===0)return;let d=setTimeout(()=>{for(let u of i){let m=l.current.blocks.find(g=>g.id===u.id);m===void 0||m.attachmentId!==null||(t?.insertText?.(u.text,t?.captureInsertion?.()),o.removePaste(e,[u.id]))}},Dp);return()=>clearTimeout(d)},[s]),(0,it.useEffect)(()=>{let i=r.current?.closest("[data-composer-card]");if(i==null)return;let d=()=>{for(let m of s)if(m.attachmentId!==null)for(let g of i.querySelectorAll("[title]"))g.getAttribute("title")===m.name&&g.setAttribute("data-bt-paste","")};d();let u=new MutationObserver(d);return u.observe(i,{childList:!0,subtree:!0}),()=>u.disconnect()},[s,c]),(0,it.useEffect)(()=>{let i=r.current?.closest("[data-composer-card]");if(i==null)return;let d=u=>{qp({event:u,card:i,sessionId:e,actions:o})};return i.addEventListener("paste",d,!0),()=>i.removeEventListener("paste",d,!0)},[e]),(0,it.createElement)("span",{ref:r,className:"bt-paste-guard","aria-hidden":!0})}var fc=`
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
`;function hc({mode:e,sectionId:t=null,paneLeft:n,roster:a,actions:o}){let[r,s]=(0,ce.useState)(""),[c,l]=(0,ce.useState)([]),[i,d]=(0,ce.useState)(e==="group"),[u,m]=(0,ce.useState)(null),[g,b]=(0,ce.useState)(""),[h,f]=(0,ce.useState)(null),[y,x]=(0,ce.useState)(!1),[k,I]=(0,ce.useState)(""),[N,P]=(0,ce.useState)(0),[A,$]=(0,ce.useState)(e==="create"?{name:"",fromList:!1,sectionId:t}:null),z=(0,ce.useRef)(null),W=(0,ce.useRef)(null),te=()=>`${g}${h?.text??""}`,ee=()=>o.closeOverlay();Ut(ee);let se=r.trim().toLowerCase(),ie=a.bots.filter(O=>!c.includes(O.id)&&O.id!==u&&(se===""||O.name.toLowerCase().includes(se)||(O.role??"").toLowerCase().includes(se))),Ae=i&&u===null,J=a.bots.some(O=>O.name.toLowerCase()===se),pe=c.map(O=>a.byId[O]).filter(Boolean),Re=async O=>{if(!y){I(""),x(!0);try{await O()}catch(H){I(H?.message??String(H))}finally{x(!1)}}},ve=O=>{l(H=>[...H,O.id]),s(""),P(0),z.current?.focus()},je=O=>{m(O.id),s(""),P(0),z.current?.focus()},_e=O=>Re(async()=>{if(Ae){je(O);return}if(i||c.length>0){ve(O);return}(O.hidden||t&&O.sectionId!==t)&&await o.setFlags(O.id,{...O.hidden?{hidden:!1}:{},...t?{sectionId:t}:{}}),te().trim()&&await o.send(O.id,te().trim()),o.openSession(O.id),ee()}),Ge=()=>{y||(I(""),$({name:r.trim()!==""&&!J?r.trim():"",fromList:!0,sectionId:t}))},be=O=>{ee(),o.openSession(O.id),o.openBotDetails(O.id)},ke=async()=>{if(u===null||c.length===0)return;let O=te().trim(),H=await o.createRoom([u,...c],{admin:u,...t?{sectionId:t}:{},...O?{}:{greet:!0}});O&&await o.send(H.id,O),o.openSession(H.id),ee()},Le=()=>Re(ke),D=()=>Re(async()=>{let O=te().trim();if(i&&u!==null){await ke();return}if(O===""||c.length===0)return;if(c.length===1){t&&await o.setFlags(c[0],{sectionId:t}),await o.send(c[0],O),o.openSession(c[0]),ee();return}let H=await o.createRoom(c,t?{sectionId:t}:{});await o.send(H.id,O),o.openSession(H.id),ee()}),E=[];!i&&c.length===0&&e!=="search"&&se===""&&(E.push({key:"new",icon:(0,ce.createElement)(jt),label:v("Create new Bot"),run:Ge}),E.push({key:"group",icon:(0,ce.createElement)(Zt),label:v("Create group chat"),run:()=>{d(!0),P(0),z.current?.focus()}}),(a.agents??[]).length===0&&o.addAgent&&E.push({key:"agent",icon:(0,ce.createElement)(cs,{size:16}),label:v("Add DSH Agent"),run:()=>Re(async()=>{await o.addAgent(),ee()})}));for(let O of ie)E.push({key:O.id,bot:O,label:O.name,hint:Ae?v("Make admin"):i||c.length>0?v("Add to group chat"):void 0,run:()=>_e(O)});se!==""&&!J&&e!=="search"&&E.push({key:"create",icon:(0,ce.createElement)(jt),label:v("Create new Bot \u201C{name}\u201D",{name:r.trim()}),run:Ge});let S=Math.min(N,Math.max(E.length-1,0)),C=E.map(O=>O.key).join(`
`),_=Xr(`${S}
${C}`,{axis:"y",...Qr});Zr(_.box,C,"[data-flip]");let U=(0,ce.useRef)(null);if(es(U,C),A)return(0,ce.createElement)("div",{className:"bt-pane",style:{left:n}},(0,ce.createElement)(Ni,{roster:a,actions:o,start:A,brief:te().trim(),canGoBack:A.fromList,onBack:A.fromList?()=>{$(null),setTimeout(()=>z.current?.focus())}:ee,onCreated:be}));let Q=u===null?void 0:a.byId[u],le=Q?[Q,...pe]:pe,xe=le.length>0?v("Message {name}",{name:le.map(O=>O.name).join(v(" and "))}):v("Message Bot"),K=()=>{c.length>0?l(O=>O.slice(0,-1)):u!==null&&m(null)};return(0,ce.createElement)("div",{className:"bt-pane",style:{left:n}},(0,ce.createElement)("div",{className:"bt-newchat",role:"dialog","aria-label":e==="search"?v("Search"):v("New chat")},(0,ce.createElement)("div",{className:"bt-to"},(0,ce.createElement)("span",{className:"bt-to-label"},v("To:")),Q?(0,ce.createElement)("span",{key:Q.id,className:"bt-token bt-token-admin",title:v("Admin")},(0,ce.createElement)(Tt,{bot:Q,size:16}),Q.name,(0,ce.createElement)(jo),(0,ce.createElement)("button",{type:"button","aria-label":v("Remove {name}",{name:Q.name}),onClick:()=>m(null)},"\xD7")):null,Ae?(0,ce.createElement)("span",{className:"bt-to-star","aria-hidden":!0},(0,ce.createElement)(jo)):null,pe.map(O=>(0,ce.createElement)("span",{key:O.id,className:"bt-token"},(0,ce.createElement)(Tt,{bot:O,size:16}),O.name,(0,ce.createElement)("button",{type:"button","aria-label":v("Remove {name}",{name:O.name}),onClick:()=>l(H=>H.filter(Ue=>Ue!==O.id))},"\xD7"))),(0,ce.createElement)("input",{ref:z,autoFocus:!0,value:r,"aria-label":v("Recipient"),placeholder:e==="search"?v("Search Bots\u2026"):Ae?v("Choose the group admin"):i?v("Who to chat with\u2026"):v("Start a chat with\u2026"),onChange:O=>{s(O.target.value),P(0)},onKeyDown:O=>{O.nativeEvent.isComposing||(O.key==="ArrowDown"?(O.preventDefault(),P(Math.min(S+1,E.length-1))):O.key==="ArrowUp"?(O.preventDefault(),P(Math.max(S-1,0))):O.key==="Enter"&&E[S]?(O.preventDefault(),E[S].run()):O.key==="Backspace"&&r===""&&K())}}),i&&u!==null?(0,ce.createElement)("button",{type:"button",className:"bt-send bt-to-create",disabled:y||c.length===0,title:c.length===0?v("Add at least one more Bot"):void 0,onClick:Le},v("Create group chat")):null,(0,ce.createElement)("button",{type:"button",className:"bt-x","aria-label":v("Close new chat"),onClick:ee},"\xD7")),(0,ce.createElement)("div",{ref:U,className:"bt-drop"},(0,ce.createElement)("div",{ref:_.box,role:"listbox","aria-label":v("Recipients"),className:"bt-drop-list"},(0,ce.createElement)("span",{ref:_.thumb,className:"bt-thumb","aria-hidden":!0}),E.length===0?(0,ce.createElement)("div",{className:"bt-hint"},e==="search"?v("No Bots match"):v("Type a name to create a Bot")):E.map((O,H)=>(0,ce.createElement)("button",{key:O.key,type:"button",role:"option",className:"bt-option","aria-selected":H===S,"data-flip":O.key,onMouseEnter:()=>P(H),onClick:O.run},O.bot?(0,ce.createElement)(Tt,{bot:O.bot,size:22}):(0,ce.createElement)("span",{className:"bt-option-icon"},O.icon),(0,ce.createElement)("span",{className:"bt-option-label"},O.label),O.hint&&H===S?(0,ce.createElement)("span",{className:"bt-option-hint"},O.hint):null)))),(0,ce.createElement)("div",{className:"bt-nc-spacer"}),k?(0,ce.createElement)("div",{className:"bt-error"},k):null,(0,ce.createElement)("div",{className:"bt-nc-compose"},h===null?null:(0,ce.createElement)("div",{className:"bt-paste-dock"},(0,ce.createElement)(da,{text:h.text,onPutBack:()=>{b(O=>`${O}${h.text}`),f(null),W.current?.focus()},onRemove:()=>f(null)})),(0,ce.createElement)("div",{className:"bt-nc-card"},(0,ce.createElement)("span",{className:"bt-nc-plus","aria-hidden":!0},(0,ce.createElement)(jt)),(0,ce.createElement)("textarea",{ref:W,rows:1,value:g,placeholder:xe,"aria-label":xe,onChange:O=>b(O.target.value),onPaste:O=>{if((O.clipboardData?.files?.length??0)>0)return;let H=ca(O.clipboardData?.getData("text/plain")??"");H!==null&&(O.preventDefault(),f({text:H}))},onKeyDown:O=>{O.key==="Enter"&&gs(a.prefs)&&!O.shiftKey&&!O.nativeEvent.isComposing&&(O.preventDefault(),D())}}),(0,ce.createElement)("button",{type:"button",className:"bt-nc-send","aria-label":v("Send message"),disabled:y||te().trim()===""||c.length===0,onClick:D},(0,ce.createElement)(lr))))))}var me=Ie(Be(),1);var Fp=e=>Yr(e).replace(/```[\s\S]*?```/g," ").replace(/\[([^\]]*)\]\([^)]*\)/g,"$1").replace(/[*_`#>|~-]+/g," ").replace(/\s+/g," ").trim(),vc={listening:"Listening",thinking:"Thinking",speaking:"Speaking",paused:"Paused",setup:"Voice input needs its speech model",preparing:"Preparing voice input\u2026",unsupported:"Voice chat is not available in this browser"},yc={blocked:"Microphone access is blocked",unavailable:"Voice chat is not available in this browser","too-long":"That was too long to recognize"};function Wp(e,t,n){let a=()=>{},o=!1,r=()=>{if(o)return;let s=e();s!==void 0&&(o=!0,a(),n(s))};return a=t(r),r(),()=>{o=!0,a()}}function Gp(e){let[t,n]=(0,me.useState)(0);return(0,me.useEffect)(()=>{if(!e||!navigator.mediaDevices?.getUserMedia)return;let a=null,o=null,r=0,s=!1;return navigator.mediaDevices.getUserMedia({audio:!0}).then(c=>{if(s){c.getTracks().forEach(m=>m.stop());return}a=c,o=new AudioContext;let l=o.createAnalyser();l.fftSize=256,o.createMediaStreamSource(c).connect(l);let i=new Uint8Array(l.frequencyBinCount),d=0,u=()=>{l.getByteTimeDomainData(i);let m=0;for(let g of i)m+=((g-128)/128)**2;d=d*.8+Math.min(1,Math.sqrt(m/i.length)*4)*.2,n(Math.round(d*100)/100),r=requestAnimationFrame(u)};u()}).catch(()=>{}),()=>{s=!0,cancelAnimationFrame(r),a?.getTracks().forEach(c=>c.stop()),o?.close().catch(()=>{}),n(0)}},[e]),t}function wc({sessionId:e,paneLeft:t,roster:n,actions:a,useSessions:o,useSessionStatus:r}){let s=n.byId[e],c=n.roomsById[e],l=s?.name??c?.name??v("Bot"),i=r(S=>S.get(e)?.running===!0),d=o(S=>{let C=S.projectionsBySession?.[e]?.values?.turnOutline??S.byId[e]?.projectionValues?.turnOutline,_=Array.isArray(C)?C[C.length-1]:void 0;return _?`${C.length}|${_.turn}`:"0|"}),[u]=(0,me.useState)(()=>a.speech()),[m,g]=(0,me.useState)(u?"starting":ji()?"listening":"unsupported"),[b,h]=(0,me.useState)(null),[f,y]=(0,me.useState)(""),[x,k]=(0,me.useState)(""),[I,N]=(0,me.useState)(""),[P,A]=(0,me.useState)(0),[$,z]=(0,me.useState)(0),W=(0,me.useRef)(null),te=(0,me.useRef)(d);te.current=d;let ee=(0,me.useRef)(0),se=(0,me.useRef)(null),ie=(0,me.useCallback)(()=>{ee.current+=1,se.current?.abort(),se.current=null,window.speechSynthesis?.cancel()},[]);(0,me.useLayoutEffect)(()=>ie,[e,ie]);let Ae=()=>{ie(),a.closeVoice()};Ut(Ae);let J=S=>{let C=ee.current;y(S),g("thinking"),W.current=te.current.split("|")[0],a.send(e,S.trim()).catch(()=>{ee.current===C&&g("listening")})},pe=zi((S,C)=>{y(S),C&&(pe.stop(),J(S))});(0,me.useEffect)(()=>{if(!I)return;let S=setTimeout(()=>N(""),2600);return()=>clearTimeout(S)},[I]),(0,me.useEffect)(()=>{if(!u)return;let S=!0;return aa(u).then(({catalog:C,usable:_})=>{S&&(h(C),g(_?"listening":"setup"))},()=>{S&&g("setup")}),()=>{S=!1}},[u]);let Re=m==="listening";(0,me.useEffect)(()=>{if(u||!Re||pe.listening)return;let S=setTimeout(()=>pe.start({continuous:!1,onEnd:()=>{}}),250);return()=>clearTimeout(S)},[Re,pe.listening]),(0,me.useEffect)(()=>{m!=="listening"&&pe.stop()},[m]),(0,me.useEffect)(()=>{if(!u||!b||!Re)return;let S=ee.current,C=null,_=0,U=!1,Q=0,le=ac(),xe=Math.max(1,b.maxDurationSeconds-1)*1e3,K=async O=>{if(ee.current!==S){O.cancel();return}let H=new AbortController;se.current=H;let{signal:Ue}=H;Ue.addEventListener("abort",O.cancel,{once:!0}),g("transcribing");try{let ze=await O.finish(b.maxDurationSeconds);if(Ue.aborted)return;let qe=ze?await nc(u,b,ze,Ue):"";if(Ue.aborted)return;qe?J(qe):g("listening")}catch(ze){if(Ue.aborted)return;N(v(yc[ze?.kind]??"Couldn't hear that")),g("listening")}finally{Ue.removeEventListener("abort",O.cancel),se.current===H&&(se.current=null)}};return tc().then(O=>{if(U||ee.current!==S){O.cancel();return}C=O;let H=performance.now(),Ue=()=>{let ze=performance.now(),qe=C.level();Q=Q*.8+qe*.2,A(Math.round(Q*100)/100);let fe=le(qe,ze);if(fe==="done"||fe==="speech"&&ze-H>=xe){let Pe=C;C=null,A(0),K(Pe);return}if(fe==="waiting"&&ze-H>=xe){z(Pe=>Pe+1);return}_=requestAnimationFrame(Ue)};Ue()},O=>{U||ee.current!==S||(N(v(yc[O?.kind]??"Couldn't hear that")),g("paused"))}),()=>{U=!0,cancelAnimationFrame(_),C?.cancel(),A(0)}},[u,b,Re,$,e]),(0,me.useEffect)(()=>{if(m!=="thinking"||i||W.current===null)return;let S=d.slice(0,d.indexOf("|")),C=Number(d.slice(d.indexOf("|")+1));if(S===W.current)return;let _=U=>{W.current=null;let Q=Fp(U);if(k(Q),y(""),!window.speechSynthesis||!Q){g("listening");return}let le=new SpeechSynthesisUtterance(Q);le.lang=/[\u3400-\u9fff]/.test(Q)?"zh-CN":"en-US";let xe=C.current;le.onend=()=>{C.current===xe&&g(K=>K==="speaking"?"listening":K)},le.onerror=le.onend,g("speaking"),window.speechSynthesis.cancel(),window.speechSynthesis.speak(le)};return Wp(()=>a.closingReply(e,C),U=>a.watchTurns(e,U),U=>{if(U===null){W.current=null,g("listening");return}_(U)})},[m,i,d]);let ve=Gp(!u&&m==="listening"&&pe.listening),je=u?P:ve,_e=m==="thinking"||m==="transcribing"?"thinking":m==="speaking"?"sending":"idle",Ge=m==="unsupported"||m==="setup"||m==="starting"||m==="preparing",be=()=>{if(m==="paused"){g("listening");return}ie(),g("paused")};(0,me.useEffect)(()=>{if(m!=="preparing"||!u)return;let S=!1,C,_=async()=>{try{let{catalog:U}=await aa(u);if(S)return;h(U);let Q=ec(U);if(Q.state==="usable"){g("listening");return}if(Q.state==="done"){g("setup"),Q.failed&&N(v("Couldn't prepare voice input"));return}N(Q.pct===void 0?"":v("Downloading the speech model\u2026 {pct}%",{pct:Q.pct}))}catch{if(!S){g("setup");return}}C=setTimeout(_,1500)};return C=setTimeout(_,800),()=>{S=!0,clearTimeout(C)}},[m,u]);let ke=m==="setup"?a.voiceSetup(b?.selection?.providerId):null,Le=()=>{if(ke?.navigate){Ae(),ke.navigate();return}let S=++ee.current;g("preparing"),Promise.resolve(ke.prepare()).then(C=>{ee.current===S&&C===!1&&(g("setup"),N(v("Couldn't prepare voice input")))})},D=m==="speaking"?x:f,E=I||pe.note;return(0,me.createElement)("div",{className:"bt-pane bt-voice-pane",style:{left:t}},(0,me.createElement)("div",{className:"bt-voice-stage",role:"dialog","aria-label":v("Voice chat with {name}",{name:l}),"data-phase":m==="transcribing"?"thinking":m},(0,me.createElement)("div",{className:"bt-voice-orb",style:{"--bt-level":je}},(0,me.createElement)("span",{className:"bt-voice-ring","aria-hidden":!0}),(0,me.createElement)("span",{className:"bt-voice-ring bt-voice-ring-2","aria-hidden":!0}),s?(0,me.createElement)(Tt,{bot:s,size:112,state:_e,live:!0,gaze:m==="listening"}):c?(0,me.createElement)(Qn,{room:c,roster:n,size:112}):null),(0,me.createElement)("div",{className:"bt-voice-name"},l),(0,me.createElement)("div",{className:"bt-voice-status",role:"status"},m==="thinking"?(0,me.createElement)($o,null,v("Thinking\u2026")):m==="transcribing"?(0,me.createElement)($o,null,v("Recognizing\u2026")):vc[m]?v(vc[m]):""),(0,me.createElement)("div",{className:"bt-voice-caption",key:`${m}:${D.slice(0,12)}`},D),ke?(0,me.createElement)("button",{type:"button",className:"bt-voice-setup",onClick:Le},v("Set up voice input")):null,E?(0,me.createElement)("div",{className:"bt-voice-note"},E):null),(0,me.createElement)("div",{className:"bt-voice-bar"},(0,me.createElement)("button",{type:"button",className:"bt-voice-btn","aria-pressed":m==="paused",disabled:Ge,"aria-label":m==="paused"?v("Resume listening"):v("Pause"),onClick:be},(0,me.createElement)(cr,{size:20}),m==="paused"?(0,me.createElement)("span",{className:"bt-voice-slash","aria-hidden":!0}):null),(0,me.createElement)("button",{type:"button",className:"bt-voice-btn bt-voice-end","aria-label":v("End voice chat"),onClick:Ae},(0,me.createElement)(yn))))}var Y=Ie(Be(),1);var Vp=["blue","orange","green","violet","rose"];function xc(e,t,n){return[...(t.sections??[]).map(o=>[o.name,en,()=>n.setFlags(e.id,{sectionId:e.sectionId===o.id?null:o.id}),!1,e.sectionId===o.id]),e.sectionId?[v("Remove from section"),en,()=>n.setFlags(e.id,{sectionId:null})]:null,[v("Move to new section\u2026"),jt,async()=>{let o=await n.saveSection({items:[e.id]});o?.id&&n.beginSectionRename(o.id)}]].filter(Boolean)}function kc({menu:e,roster:t,actions:n,useWork:a,leaving:o=!1}){Ut(()=>n.closeMenu());let r=(0,Y.useRef)(null),s=(0,Y.useRef)(typeof document>"u"?null:document.activeElement);(0,Y.useEffect)(()=>{let k=N=>{(!(N.target instanceof Element)||!N.target.closest(".bt-menu"))&&n.closeMenu()},I=N=>{Yn(r.current,N,s.current)};return window.addEventListener("mousedown",k),window.addEventListener("keydown",I,!0),()=>{window.removeEventListener("mousedown",k),window.removeEventListener("keydown",I,!0)}},[]);let[c,l]=(0,Y.useState)({left:e.x,top:e.y}),i=Jn();(0,Y.useLayoutEffect)(()=>{let k=r.current?.getBoundingClientRect();k&&l({left:Math.max(8,Math.min(e.x,window.innerWidth-k.width-8)),top:Math.max(8,Math.min(e.y,Kn()-k.height-8))})},[e.x,e.y,i]);let d=t.byId[e.id],u=a(k=>JSON.stringify(d?k.waiting?.[d.id]??null:null)),m=(0,Y.useMemo)(()=>JSON.parse(u),[u]);if(e.kind==="agent"||e.kind==="agent-session")return(0,Y.createElement)(Kp,{menu:e,roster:t,actions:n,leaving:o});if(e.kind==="section"||e.kind==="section-add")return(0,Y.createElement)(Hp,{menu:e,roster:t,actions:n,leaving:o});let g=t.roomsById[e.id],b=d??g;if(b===void 0)return null;let h=Or(t,e.id),f=t.mainBotId===e.id,y=(t.mainBotIds??[]).length,x=[[d&&Ai(t,d)==="ready"?[v("New session"),vr,()=>(n.openSession(d.id),n.newPart(d.id))]:null],[f?null:[b.pinned?v("Unpin"):v("Pin"),Eo,()=>n.setFlags(e.id,{pinned:!b.pinned})],[v("Mark as Unread"),To,()=>n.markUnread(e.id)],[Zo(b.id)?v("Unmute notifications"):v("Mute notifications"),To,()=>_l(b.id)]],f?[]:xc(b,t,n),[d?[v("Rename Bot"),xn,()=>n.renameBot(d.id)]:null,d?[v("Details"),wn,()=>n.openBotDetails(d.id)]:null,g?[v("Group settings"),wn,()=>n.openSettings("groups",g.id)]:null,g?[v("Rename group"),xn,()=>n.renameBot(g.id)]:null,d?[v("Duplicate"),fr,async()=>{let k=await n.duplicateBot(d.id);n.openSession(k.id)}]:null,d&&!h?[v("Make Main Bot"),Io,()=>n.setMain(d.id,!0)]:null,d&&h&&y>1?[v("Remove Main Bot role"),Io,()=>n.setMain(d.id,!1)]:null],[[v("Copy conversation ID"),gr,()=>navigator.clipboard?.writeText(d?Rt(d):e.id)]],d?(m?.waits??[]).map(k=>[v("Give up waiting for {name}",{name:k.name??v("a Bot")}),pr,()=>n.abandonWork(k.id)]):[],[h?null:[v("Hide from sidebar"),mr,()=>n.setFlags(e.id,{hidden:!0})],h?null:[g?v("Delete group"):v("Delete"),kn,()=>d?n.deleteBot(d.id):n.deleteRoom(e.id),!0]]].map(k=>k.filter(Boolean)).filter(k=>k.length>0);return(0,Y.createElement)("div",{ref:r,className:"bt-menu",role:"menu","aria-label":v("{name} actions",{name:d?.name??g.name}),style:c,"data-leaving":o||void 0},x.map((k,I)=>(0,Y.createElement)(Y.Fragment,{key:I},I>0?(0,Y.createElement)("div",{className:"bt-menu-sep",role:"separator"}):null,k.map(([N,P,A,$,z])=>(0,Y.createElement)("button",{key:N,type:"button",role:"menuitem",className:$?"bt-danger":void 0,onClick:()=>{n.closeMenu(),Promise.resolve(A()).catch(W=>n.reportError(W,"menu"))}},(0,Y.createElement)(P),(0,Y.createElement)("span",{className:"bt-menu-label"},N),z?(0,Y.createElement)("span",{className:"bt-menu-check"},(0,Y.createElement)(Un)):null)))))}function Hp({menu:e,roster:t,actions:n,leaving:a}){let o=(0,Y.useRef)(null),r=(0,Y.useRef)(typeof document>"u"?null:document.activeElement);(0,Y.useEffect)(()=>{let g=b=>{Yn(o.current,b,r.current)};return window.addEventListener("keydown",g,!0),()=>window.removeEventListener("keydown",g,!0)},[]);let[s,c]=(0,Y.useState)({left:e.x,top:e.y}),l=Jn();(0,Y.useLayoutEffect)(()=>{let g=o.current?.getBoundingClientRect();g&&c({left:Math.max(8,Math.min(e.x,window.innerWidth-g.width-8)),top:Math.max(8,Math.min(e.y,Kn()-g.height-8))})},[e.x,e.y,l]);let i=t.sections??[],d=i.findIndex(g=>g.id===e.id),u=i[d];if(u===void 0)return null;if(e.kind==="section-add"){let g=[...t.bots.filter(b=>b.id!==t.mainBotId&&!b.hidden).map(b=>({kind:"bot",item:b})),...t.rooms.filter(b=>!b.hidden).map(b=>({kind:"room",item:b}))];return(0,Y.createElement)("div",{ref:o,className:"bt-menu bt-sec-add-menu",role:"menu","aria-label":v("Add to {name}",{name:u.name}),style:s,"data-leaving":a||void 0},(0,Y.createElement)("button",{type:"button",role:"menuitem",onClick:()=>{n.closeMenu(),n.openNewChat("create",u.id)}},(0,Y.createElement)(jt),(0,Y.createElement)("span",{className:"bt-menu-label"},v("Create new Bot"))),(0,Y.createElement)("button",{type:"button",role:"menuitem",onClick:()=>{n.closeMenu(),n.openNewChat("group",u.id)}},(0,Y.createElement)(Zt),(0,Y.createElement)("span",{className:"bt-menu-label"},v("Create group chat"))),g.length>0?(0,Y.createElement)(Y.Fragment,null,(0,Y.createElement)("div",{className:"bt-menu-sep",role:"separator"}),(0,Y.createElement)("div",{className:"bt-menu-sub-head"},v("Add existing")),(0,Y.createElement)("div",{className:"bt-sec-add-list"},g.map(({kind:b,item:h})=>{let f=h.sectionId===u.id,y=h.sectionId&&!f?i.find(x=>x.id===h.sectionId)?.name:void 0;return(0,Y.createElement)("button",{key:h.id,type:"button",role:"menuitem",onClick:()=>{n.closeMenu(),Promise.resolve(n.setFlags(h.id,{sectionId:f?null:u.id})).catch(x=>n.reportError(x,"menu"))}},b==="room"?(0,Y.createElement)(Qn,{room:h,roster:t,size:18}):(0,Y.createElement)(Tt,{bot:h,size:18}),(0,Y.createElement)("span",{className:"bt-menu-label"},h.name),f?(0,Y.createElement)("span",{className:"bt-menu-check"},(0,Y.createElement)(Un)):y?(0,Y.createElement)("span",{className:"bt-menu-hint"},y):null)}))):null)}let m=g=>{let b=i.map(y=>y.id),h=d+g;if(h<0||h>=b.length)return;let[f]=b.splice(d,1);b.splice(h,0,f),Promise.resolve(n.reorderSections(b)).catch(y=>n.reportError(y,"menu"))};return(0,Y.createElement)("div",{ref:o,className:"bt-menu",role:"menu","aria-label":v("{name} actions",{name:u.name}),style:s,"data-leaving":a||void 0},(0,Y.createElement)("button",{type:"button",role:"menuitem",onClick:()=>{n.closeMenu(),n.beginSectionRename(u.id)}},(0,Y.createElement)(xn),(0,Y.createElement)("span",{className:"bt-menu-label"},v("Rename section"))),(0,Y.createElement)("button",{type:"button",role:"menuitem",onClick:()=>n.openSectionContext(u.id)},(0,Y.createElement)(en),(0,Y.createElement)("span",{className:"bt-menu-label"},v("Section description and memory"))),(0,Y.createElement)("button",{type:"button",role:"menuitem",onClick:()=>{n.closeMenu(),n.openNewChat("create",u.id)}},(0,Y.createElement)(jt),(0,Y.createElement)("span",{className:"bt-menu-label"},v("Create new Bot"))),(0,Y.createElement)("div",{className:"bt-menu-sep",role:"separator"}),(0,Y.createElement)("div",{className:"bt-menu-sub-head"},v("Section color")),(0,Y.createElement)("div",{className:"bt-menu-colors"},(0,Y.createElement)("button",{type:"button",className:"bt-menu-color-dot","aria-label":v("None"),title:v("None"),"aria-pressed":!u.color,style:{background:"var(--bt-hover)"},onClick:()=>{n.closeMenu(),Promise.resolve(n.saveSection({id:u.id,color:null})).catch(g=>n.reportError(g,"menu"))}}),Vp.map(g=>(0,Y.createElement)("button",{key:g,type:"button",className:"bt-menu-color-dot","aria-label":v(g[0].toUpperCase()+g.slice(1)),title:v(g[0].toUpperCase()+g.slice(1)),"aria-pressed":u.color===g,style:{background:Tr(g)},onClick:()=>{n.closeMenu(),Promise.resolve(n.saveSection({id:u.id,color:g})).catch(b=>n.reportError(b,"menu"))}}))),d>0?(0,Y.createElement)("button",{type:"button",role:"menuitem",onClick:()=>{n.closeMenu(),m(-1)}},(0,Y.createElement)(en),(0,Y.createElement)("span",{className:"bt-menu-label"},v("Move section up"))):null,d<i.length-1?(0,Y.createElement)("button",{type:"button",role:"menuitem",onClick:()=>{n.closeMenu(),m(1)}},(0,Y.createElement)(en),(0,Y.createElement)("span",{className:"bt-menu-label"},v("Move section down"))):null,(0,Y.createElement)("div",{className:"bt-menu-sep",role:"separator"}),(0,Y.createElement)("button",{type:"button",role:"menuitem",className:"bt-danger",onClick:()=>{n.closeMenu(),Promise.resolve(n.deleteSection(u.id)).catch(g=>n.reportError(g,"menu"))}},(0,Y.createElement)(kn),(0,Y.createElement)("span",{className:"bt-menu-label"},v("Ungroup section"))))}function Kp({menu:e,roster:t,actions:n,leaving:a}){let o=(0,Y.useRef)(null),r=(0,Y.useRef)(typeof document>"u"?null:document.activeElement);(0,Y.useEffect)(()=>{let u=m=>{Yn(o.current,m,r.current)};return window.addEventListener("keydown",u,!0),()=>window.removeEventListener("keydown",u,!0)},[]);let[s,c]=(0,Y.useState)({left:e.x,top:e.y}),l=Jn();(0,Y.useLayoutEffect)(()=>{let u=o.current?.getBoundingClientRect();u&&c({left:Math.max(8,Math.min(e.x,window.innerWidth-u.width-8)),top:Math.max(8,Math.min(e.y,Kn()-u.height-8))})},[e.x,e.y,l]);let i=t.agentsById[e.kind==="agent"?e.id:e.agentId];if(i===void 0)return null;let d=e.kind==="agent"?[[[i.pinned?v("Unpin"):v("Pin"),Eo,()=>n.setFlags(i.id,{pinned:!i.pinned})]],xc(i,t,n),[[v("Remove DSH Agent"),kn,()=>n.removeAgent(i.id),!0]]].filter(u=>u.length>0):[[[v("Rename"),xn,()=>n.beginAgentRename(e.id)]],[[v("Archive"),kn,()=>n.archiveAgentSession(i.id,e.id),!0]]];return(0,Y.createElement)("div",{ref:o,className:"bt-menu",role:"menu","aria-label":e.kind==="agent"?"DSH Agent":v("Session actions"),style:s,"data-leaving":a||void 0},d.map((u,m)=>(0,Y.createElement)(Y.Fragment,{key:m},m>0?(0,Y.createElement)("div",{className:"bt-menu-sep",role:"separator"}):null,u.map(([g,b,h,f,y])=>(0,Y.createElement)("button",{key:g,type:"button",role:"menuitem",className:f?"bt-danger":void 0,onClick:()=>{n.closeMenu(),Promise.resolve(h()).catch(x=>console.warn("[Godbot]",x))}},(0,Y.createElement)(b),(0,Y.createElement)("span",{className:"bt-menu-label"},g),y?(0,Y.createElement)("span",{className:"bt-menu-check"},(0,Y.createElement)(Un)):null)))))}var Ne=Ie(Be(),1);function Sc({section:e,actions:t,readOnly:n,memoryEnabled:a}){let[o,r]=(0,Ne.useState)(e.description??""),[s,c]=(0,Ne.useState)(null),[l,i]=(0,Ne.useState)(null),[d,u]=(0,Ne.useState)(null),[m,g]=(0,Ne.useState)(!1),[b,h]=(0,Ne.useState)(""),f=()=>{m||t.closeSectionContext()};(0,Ne.useEffect)(()=>{if(!a)return;let N=!0;return t.sectionMemory("memory-view",e.id).then(P=>{N&&c(P)},P=>{N&&h(P?.message??String(P))}),()=>{N=!1}},[t,e.id,a]);let y=async(N,P)=>{g(!0),h("");try{P(await N())}catch(A){h(A?.message??String(A))}finally{g(!1)}},x=(N,P)=>y(()=>t.sectionMemory(N,e.id,P),A=>{c(A),i(null),u(null)}),k=()=>i({text:"",topic:""}),I=N=>{if(N.preventDefault(),m||!l?.text.trim())return;let P=l.text.trim();return l.entry?x("memory-edit",{text:l.entry.text,topic:l.entry.topic,next:P}):x("memory-add",{text:P,topic:l.topic.trim()||null})};return(0,Ne.createElement)(_t,{title:v("Section context for {name}",{name:e.name}),close:f,closeLabel:v("Close")},(0,Ne.createElement)("div",{className:"gb-section-context","data-godbot-section-context":e.id},(0,Ne.createElement)("button",{type:"button",className:"bt-soft",onClick:()=>t.openWorkBoard({filters:{section:e.id}})},v("Show section board")),(0,Ne.createElement)("label",{className:"gb-section-field"},v("Section description"),(0,Ne.createElement)("textarea",{className:"bt-input bt-input-area",rows:4,maxLength:4e3,value:o,readOnly:n||m,onChange:N=>r(N.target.value)})),(0,Ne.createElement)("p",{className:"bt-set-hint"},v("The section description and memory are available to every Bot in this section.")),n?null:(0,Ne.createElement)("button",{type:"button",className:"bt-soft bt-soft-sm",disabled:m||o.trim()===(e.description??""),onClick:()=>{y(()=>t.saveSection({id:e.id,description:o}),N=>r(N.description??""))}},v("Save description")),(0,Ne.createElement)("h3",null,v("Shared section memory")),a?null:(0,Ne.createElement)("p",null,v("Memory is turned off on this host")),a&&s===null&&!b?(0,Ne.createElement)("p",{role:"status"},v("Loading\u2026")):null,s?.entries.length===0?(0,Ne.createElement)("p",null,v("Nothing saved yet")):null,s?.entries.length?(0,Ne.createElement)("ul",{className:"gb-section-entries"},s.entries.map((N,P)=>(0,Ne.createElement)("li",{key:N.id||P},(0,Ne.createElement)("div",null,N.topic?(0,Ne.createElement)("small",null,N.topic):null,(0,Ne.createElement)("div",null,N.text)),!n&&(0,Ne.createElement)("div",{className:"gb-section-actions"},(0,Ne.createElement)("button",{type:"button",className:"bt-soft bt-soft-sm",disabled:m,onClick:()=>{u(null),i({entry:N,text:N.text,topic:N.topic??""})}},v("Edit")),(0,Ne.createElement)("button",{type:"button",className:"bt-soft bt-soft-sm",disabled:m,onClick:()=>d===P?void x("memory-forget",{text:N.text,topic:N.topic}):u(P)},v(d===P?"Confirm removal":"Remove")))))):null,s&&!n&&!l?(0,Ne.createElement)("button",{type:"button",className:"bt-soft bt-soft-sm",disabled:m,onClick:k},v("Add")):null,l?(0,Ne.createElement)("form",{className:"gb-section-editor",onSubmit:I},!l.entry&&(0,Ne.createElement)("label",{className:"gb-section-field"},v("Memory topic"),(0,Ne.createElement)("input",{className:"bt-input",value:l.topic,disabled:m,onChange:N=>i({...l,topic:N.target.value})})),(0,Ne.createElement)("label",{className:"gb-section-field"},v("Memory entry"),(0,Ne.createElement)("textarea",{className:"bt-input bt-input-area",rows:3,autoFocus:!0,maxLength:s?.limits?.entry,disabled:m,value:l.text,onChange:N=>i({...l,text:N.target.value})})),(0,Ne.createElement)("div",{className:"gb-section-actions"},(0,Ne.createElement)("button",{type:"button",className:"bt-soft bt-soft-sm",disabled:m,onClick:()=>i(null)},v("Cancel")),(0,Ne.createElement)("button",{type:"submit",className:"bt-soft bt-soft-sm",disabled:m||!l.text.trim()},v("Save")))):null,b?(0,Ne.createElement)("p",{className:"gb-failover-error",role:"alert"},b):null))}var Nc=`
.gb-section-context{display:grid;gap:10px;color:var(--bt-ink)}
.gb-section-context h3,.gb-section-context p{margin:0}
.gb-section-context button{justify-self:start}
.gb-section-field,.gb-section-editor{display:grid;gap:6px;min-width:0}
.gb-section-field textarea{width:100%;box-sizing:border-box;resize:vertical}
.gb-section-entries{padding:0;margin:0;list-style:none}
.gb-section-entries li{display:grid;gap:6px;border-bottom:1px solid var(--bt-line-2);padding:8px 0;overflow-wrap:anywhere}
.gb-section-entries small{color:var(--bt-ink-3)}
.gb-section-actions{display:flex;flex-wrap:wrap;justify-content:flex-end;gap:6px}
`;var qt=Ie(Be(),1);var ua=5e3;function Jp(e,t){return!e||e.target!==t||e.slow===!0?e??null:{...e,slow:!0}}function Cc(e,{waitMs:t=ua,schedule:n=setTimeout,clear:a=clearTimeout,onSlow:o}={}){let r=null,s=()=>{r!==null&&(a(r),r=null)};return{begin(c){e.set(i=>({...i,pendingOpen:c})),s();let l=c?.target;r=n(()=>{r=null;let i=!1;e.set(d=>{let u=Jp(d.pendingOpen,l);return i=u!==d.pendingOpen,i?{...d,pendingOpen:u}:d}),i&&o?.()},t)},end(){s(),e.set(c=>c.pendingOpen===null?c:{...c,pendingOpen:null})}}}function Ec({pending:e,current:t,roster:n}){if(!e||e.target===void 0||t===e.target)return null;let a=n?.byId?.[e.id],o=n?.roomsById?.[e.id];return{id:e.id,name:a?.name??o?.name??e.name??"",bot:a,group:o!==void 0,slow:e.slow===!0,note:e.note}}function Tc({model:e,column:t}){return e===null?null:(0,qt.createElement)("div",{className:"bt-opening",style:{left:`${t}px`},role:"status","aria-live":"polite"},(0,qt.createElement)("div",{className:"bt-opening-card"},(0,qt.createElement)("span",{className:"bt-opening-mark"},e.bot?(0,qt.createElement)(Tt,{bot:e.bot,size:44}):(0,qt.createElement)(Zt)),e.name?(0,qt.createElement)("span",{className:"bt-opening-name"},e.name):null,(0,qt.createElement)("span",{className:"bt-opening-note"},v(e.note==="new-session"?"Starting a new session\u2026":e.slow?"Still opening\u2026":"Opening\u2026"))))}var Ic=`
.bt-opening{position:fixed;top:var(--dsh-frame-chrome-top,0px);right:0;bottom:0;z-index:30;display:grid;place-items:center;background:var(--bt-main);color:var(--bt-ink);font-family:var(--bt-font);animation:bt-opening-in .12s ease-out}
.bt-opening-card{display:flex;flex-direction:column;align-items:center;gap:10px;max-width:60vw;min-width:0}
.bt-opening-mark{display:inline-flex;align-items:center;justify-content:center;width:44px;height:44px;color:var(--bt-ink-3)}
.bt-opening-name{font-size:15px;font-weight:600;line-height:20px;max-width:100%;overflow:hidden;text-overflow:ellipsis;white-space:nowrap}
.bt-opening-note{font-size:13px;line-height:18px;color:var(--bt-ink-3)}
@keyframes bt-opening-in{from{opacity:0}to{opacity:1}}
`;var Yp=Ft(()=>import("./work-board-SA2NJODP.js").then(e=>({default:e.WorkBoard}))),Qp=Ft(()=>import("./settings-NPIIF6YN.js").then(e=>({default:e.SettingsDialog}))),Ac=160,Xp=120;function Rc({useRoster:e,useUi:t,useSessions:n,useSessionStatus:a,useActivity:o,useWork:r,useRegistry:s,useBrowserPages:c,useBrowserTabs:l,useBrowserHolds:i,useUpdate:d,useFrame:u,useSidebarPref:m,useSettingsShellHeld:g,actions:b}){let h=e(be=>be),f=t(be=>be);s(be=>be);let y=u?u(be=>be):{viewport:window.innerWidth,sidebarWidth:os,collapsedWidth:0},x=m?m(be=>be):"open",k=n(be=>Object.values(be.byId).find(ke=>(ke?.retainedBy?.mainView??0)>0)?.id??null),I=(0,Ye.useRef)(k);(0,Ye.useEffect)(()=>{I.current!==k&&(I.current=k,k&&b.followPanel?.(k),f.delegatedTools&&b.closeDelegatedTools(),f.backgroundTasks&&b.closeBackgroundTasks())},[k]);let N=f.details?{id:f.details,view:f.view??"details",renaming:f.renaming,tab:f.tab,side:f.side,work:f.work,terminalWorkItem:f.terminalWorkItem}:null,P=In({viewport:y.viewport,sidebarWidth:y.sidebarWidth,pref:x,drawer:f.leftDrawer===!0,panel:N?{view:N.view,yielded:f.panelYield===!0}:null}),A=N!==null&&P.panel!=="folded"?N:null,[$,z]=(0,Ye.useState)(A);(0,Ye.useEffect)(()=>{if(A){z(A);return}let be=setTimeout(()=>z(null),Hn()?0:nl);return()=>clearTimeout(be)},[f.details,f.view,f.renaming,f.tab,f.work,f.terminalWorkItem,A===null]);let W=A??$,te=g?g(be=>be):!1,[ee,se]=tn(te?null:f.settings,Ac),ie=be=>{let ke=h.byId[be];if(ke)return{id:ke.id,name:ke.name};let Le=h.roomsById[be];return Le?{id:Le.id,name:Le.name,group:!0}:null},[Ae,J]=tn(f.memory&&ie(f.memory)?f.memory:null,Ac),pe=Ae?ie(Ae):null,Re=(h.sections??[]).find(be=>be.id===f.sectionContext),[ve,je]=tn(f.menu,Xp),_e=Ec({pending:f.pendingOpen??null,current:k,roster:h}),Ge=(0,Ye.createElement)(wt,{variant:"panel",overlay:!0,label:v("Loading\u2026")});return(0,Ye.createElement)(Ye.Fragment,null,f.workBoard?(0,mt.createPortal)((0,Ye.createElement)(Wt,{fallback:Ge},(0,Ye.createElement)(Yp,{key:f.workBoard.token,initial:f.workBoard,actions:b,roster:h,column:P.column})),document.body):null,(0,Ye.createElement)(Ml,{key:"godbot:notifications",useSessions:n,useSessionStatus:a,useRoster:e,useWork:r,actions:b}),_e?(0,mt.createPortal)((0,Ye.createElement)(Tc,{model:_e,column:P.column}),document.body):null,W?(0,mt.createPortal)((0,Ye.createElement)(ol,{pane:W,leaving:A===null,room:P.room,overlay:P.panel==="overlay",roster:h,actions:b,useSessions:n,useSessionStatus:a,useActivity:o,useWork:r,useBrowserTabs:l,useBrowserPages:c,useBrowserHolds:i}),document.body):null,f.newChat?(0,mt.createPortal)((0,Ye.createElement)(hc,{key:`${f.newChat}:${f.newChatSection??""}`,mode:f.newChat,sectionId:f.newChatSection??null,paneLeft:P.column,roster:h,actions:b}),document.body):null,f.palette?(0,mt.createPortal)((0,Ye.createElement)(Ki,{key:f.palette.token,start:f.palette.query,token:f.palette.token,roster:h,actions:b,useSessions:n}),document.body):null,f.groupSearch&&h.roomsById[f.groupSearch.roomId]?(0,mt.createPortal)((0,Ye.createElement)(pc,{key:f.groupSearch.token,room:h.roomsById[f.groupSearch.roomId],roster:h,token:f.groupSearch.token,actions:b}),document.body):null,f.exchange?(0,mt.createPortal)((0,Ye.createElement)(Ji,{pair:f.exchange,paneLeft:P.column,roster:h,actions:b}),document.body):null,f.delegatedTools?(0,mt.createPortal)(b.godbot.delegatedTools?.(f.delegatedTools,r,b.closeDelegatedTools),document.body):null,f.backgroundTasks?(0,mt.createPortal)(b.godbot.backgroundTasks?.(f.backgroundTasks,r,b,!!h.readOnly),document.body):null,f.voice?(0,mt.createPortal)((0,Ye.createElement)(wc,{key:f.voice,sessionId:f.voice,paneLeft:P.column,roster:h,actions:b,useSessions:n,useSessionStatus:a}),document.body):null,ve?(0,mt.createPortal)((0,Ye.createElement)(kc,{key:`${ve.kind??""}:${ve.id}:${ve.x}:${ve.y}`,menu:ve,roster:h,actions:b,useWork:r,leaving:je}),document.body):null,ee?(0,mt.createPortal)((0,Ye.createElement)(Wt,{fallback:Ge},(0,Ye.createElement)(Qp,{page:ee.page,id:ee.id,roster:h,actions:b,useUpdate:d,leaving:se})),document.body):null,Re?(0,mt.createPortal)((0,Ye.createElement)(Sc,{key:Re.id,section:Re,actions:b,readOnly:!!h.readOnly,memoryEnabled:h.memory!==!1}),document.body):null,pe?(0,mt.createPortal)((0,Ye.createElement)(Yi,{key:pe.id,owner:pe,actions:b,leaving:J}),document.body):null)}var Zp={chars:4e5,nodes:15e4,depth:400,ms:1500,items:3e3,tableRows:5e3,tableCols:30,frameDepth:3};function eb(e){let t=performance.now(),n=new Set(["script","style","noscript","template","head","title","meta","link","svg","object","embed","audio","video","source","track","map","datalist","option","optgroup"]),a='a[href], button, input:not([type=hidden]), textarea, select, summary, [role=button], [role=link], [role=tab], [role=menuitem], [role=checkbox], [role=switch], [role=radio], [contenteditable=""], [contenteditable=true]',o={a:"link",button:"button",select:"select",textarea:"textbox",summary:"button"},r={checkbox:"checkbox",radio:"radio",submit:"button",button:"button",reset:"button",image:"button",search:"searchbox",range:"slider",file:"button",color:"button"},s=new Set(["checkbox","radio","submit","button","reset","image","file","color"]),c=/(^|[-_\s])(cvv|cvc|csc|cc-?(num|number|csc|exp)|card-?(num|number)|otp|one-?time-?code|pin)([-_\s]|$)/i,l=/^(block|flex|grid|list-item|table|flow-root|table-caption|table-row-group|table-header-group|table-footer-group|table-row|-webkit-box)$/,i=/^(inline-block|inline-flex|inline-grid|inline-table|table-cell|-webkit-inline-box)$/,d=/^(ul|ol|table|pre|blockquote|h[1-6]|code|details)$/,u=[],m=[],g={nodes:0,frames:0},b=0,h="",f=D=>String(D||"").replace(/\s+/g," ").trim(),y=D=>{if(D.localName!=="input"&&D.localName!=="textarea")return!1;let E=String(D.getAttribute("autocomplete")||"").toLowerCase();return D.type==="password"||/(^|\s)(cc-|one-time-code)/.test(E)||c.test(`${D.getAttribute("name")||""} ${D.id||""}`)},x=(D,E="")=>D===""?"":(m.push(D),`

${m.length-1}${E}

`),k=D=>D.replace(/\u0001(\d+)[\u0002\u0003]/g,(E,S)=>k(m[Number(S)])),I=D=>D.split(`
`).map(E=>E.replace(/[ \t\f\v\u00a0\u2028\u2029]+/g," ").trim().replace(/^· /,"")).join(`
`).replace(/\n{3,}/g,`

`).replace(/\u0003\n\n(?=\u0001\d+\u0003)/g,`
`).trim(),N=D=>k(I(D)),P=D=>N(D).replace(/\s*\n+\s*/g," ").trim(),A=D=>(D.ownerDocument.defaultView||window).getComputedStyle(D),$=D=>{if(D.shadowRoot)return D.shadowRoot.childNodes;if(D.localName==="slot"&&typeof D.assignedNodes=="function"){let E=D.assignedNodes();if(E.length>0)return E}return D.childNodes},z=()=>h?!0:(b>e.chars?h=`the text passed ${e.chars} characters`:g.nodes>e.nodes?h=`the page has more than ${e.nodes} nodes`:g.nodes%512===0&&performance.now()-t>e.ms&&(h=`reading took longer than ${e.ms} ms`),h!==""),W=D=>D.getAttribute("role")||o[D.localName]||(D.localName==="input"?r[D.type]||"textbox":D.isContentEditable?"textbox":D.localName),te=D=>{let E=D.getBoundingClientRect();return E.width>0&&E.height>0},ee=(D,E)=>{if(u.length>=e.items||E.visibility!=="visible"||!D.matches(a)||!te(D))return null;let S={role:W(D)},C=y(D);return D.href&&(S.href=String(D.href)),(D.localName==="input"||D.localName==="textarea")&&!C&&!s.has(D.type)&&D.value&&(S.value=String(D.value).slice(0,120)),D.localName==="select"&&D.selectedOptions?.length&&(S.value=f([...D.selectedOptions].map(_=>_.label||_.text).join(", ")).slice(0,120)),D.checked&&(S.checked=!0),D.disabled&&(S.disabled=!0),u.push(S),{item:S,number:u.length,secret:C}},se=(D,E,S)=>f(D.getAttribute("aria-label")||E||(D.localName==="input"&&!S&&s.has(D.type)?D.value:"")||D.getAttribute("placeholder")||D.title||D.getAttribute("alt")||D.querySelector?.("img[alt]")?.alt||D.getAttribute("name")||"").slice(0,80),ie=(D,E)=>{let S=Math.max(2,...(D.match(/`{3,}/g)||[]).map(_=>_.length)),C="`".repeat(S+1);return`${C}${E}
${D.replace(/\n+$/,"")}
${C}`},Ae=D=>{let E=`${D.className||""} ${D.querySelector?.("code")?.className||""}`;return/(?:^|\s)(?:lang|language)-([\w+#.-]+)/.exec(E)?.[1]||""},J=(D,E)=>{let S=D.localName==="ol",C=S&&Number(D.getAttribute("start")||1)||1,_=[];for(let U of $(D)){if(z())break;if(U.nodeType!==1||U.localName!=="li"){let O=N(Ge(U,E));O&&_.push(O);continue}let Q=A(U);if(Q.display==="none")continue;let le=N(_e(U,{...E,depth:E.depth+1,shown:Q.visibility==="visible"}));le.includes("```")||(le=le.replace(/\n{2,}/g,`
`));let xe=S?`${C++}. `:"- ";if(le==="")continue;let K=" ".repeat(xe.length);_.push(le.split(`
`).map((O,H)=>(H===0?xe:O?K:"")+O).join(`
`))}return x(_.join(`
`))},pe=(D,E)=>N(_e(D,E)).replace(/\n+/g," <br> ").replace(/\|/g,"\\|"),Re=(D,E)=>{let S=D.getAttribute("role");return S==="presentation"||S==="none"||D.querySelector("table")?!0:!E.some(C=>C.cells.length>1)},ve=(D,E)=>{let S=[...D.rows].filter(K=>A(K).display!=="none"),C=D.caption?P(_e(D.caption,E)):"";if(Re(D,S))return S.map(K=>[...K.cells].map(O=>`

${_e(O,E)}

`).join("")).join("");let _=[],U=[],Q=0;for(let K of S.slice(0,e.tableRows+1)){if(z())break;let O=[],H=0,Ue=()=>{for(;U[H]?.left>0;)O[H]=U[H].text,U[H].left-=1,H+=1};for(let ze of K.cells){if(Ue(),A(ze).display==="none")continue;let qe=pe(ze,E),fe=Math.max(1,Math.min(e.tableCols,Number(ze.colSpan)||1)),Pe=Math.max(1,Math.min(e.tableRows,Number(ze.rowSpan)||1));for(let Ve=0;Ve<fe;Ve+=1)O[H]=Ve===0?qe:"",Pe>1&&(U[H]={text:Ve===0?qe:"",left:Pe-1}),H+=1}Ue(),Q=Math.max(Q,O.length),_.push(O)}if(Q=Math.min(Q,e.tableCols),_.length===0||Q===0)return C?`

${C}

`:"";let le=K=>`| ${Array.from({length:Q},(O,H)=>K[H]??"").join(" | ")} |`,xe=[le(_[0]),`|${" --- |".repeat(Q)}`,..._.slice(1).map(le)];return S.length>e.tableRows+1&&xe.push(`\u2026 (table cut: ${S.length-e.tableRows-1} more rows)`),`${C?`

Table: ${C}`:""}${x(xe.join(`
`))}`},je=(D,E)=>{let S=null;try{S=D.contentDocument}catch{S=null}let C=(()=>{try{return S?.location?.href||D.src||D.getAttribute("src")||"about:blank"}catch{return D.src||"about:blank"}})();if(!S)return`

[iframe (cross-origin, not readable): ${C}]

`;if(E.frames>=e.frameDepth)return`

[iframe (nested too deep, not read): ${C}]

`;g.frames+=1;let _=f(D.title||S.title),U=S.body?N(_e(S.body,{...E,frames:E.frames+1,depth:E.depth+1,shown:!0,pre:!1})):"";return x(`[iframe: ${_?`${_} (${C})`:C}]
${U||"(no text)"}
[iframe end]`)};function _e(D,E){let S="";for(let C of $(D)){if(z())break;S+=Ge(C,E)}return S}function Ge(D,E){if(g.nodes+=1,D.nodeType===3){if(!E.shown)return"";let fe=D.data.replace(/[\u0000-\u0008\u000b\u000c\u000e-\u001f]/g,""),Pe=E.pre?fe:fe.replace(/[\t\n\r ]+/g," ");return b+=Pe.length,Pe}if(D.nodeType!==1)return"";let S=D,C=S.localName;if(n.has(C)||E.depth>e.depth||z())return"";let _=A(S),U=_.display;if(U==="none"||_.contentVisibility==="hidden")return"";let Q=_.visibility==="visible",le=String(_.whiteSpace||"").startsWith("pre")||_.whiteSpace==="break-spaces",xe={...E,depth:E.depth+1,shown:Q};if(U==="contents"&&!d.test(C)&&!S.matches(a))return _e(S,xe);if(_.overflowX!=="visible"||_.overflowY!=="visible"){let fe=S.getBoundingClientRect();if(fe.width===0||fe.height===0)return""}if(C==="br")return`
`;if(C==="hr")return`

---

`;if(C==="img"){let fe=f(S.getAttribute("alt"));return Q&&fe?`[image: ${fe}]`:""}if(C==="canvas"){let fe=S.getBoundingClientRect();return fe.width>=200&&fe.height>=100?`

[canvas: drawn content, not readable]

`:""}if(C==="iframe"||C==="frame"){let fe=S.getBoundingClientRect();return C==="iframe"&&(fe.width<2||fe.height<2)?"":je(S,xe)}let K=ee(S,_),O=K?`[#${K.number}]`:"";if(C==="input"||C==="textarea"||C==="select")return K&&(K.item.name=se(S,C==="select"?"":S.labels?.[0]?f(S.labels[0].textContent):"",K.secret)),O?` ${O} `:"";let H;if(C==="pre"){let fe=Q?String(S.innerText||S.textContent||""):"";b+=fe.length,H=fe.trim()?x(ie(fe,Ae(S))):""}else if(C==="table")H=ve(S,xe);else if(C==="ul"||C==="ol")H=J(S,xe);else if(C==="details"&&!S.open){let fe=[...S.children].find(Pe=>Pe.localName==="summary");H=fe?Ge(fe,xe):""}else H=_e(S,{...xe,pre:le});K&&(K.item.name=se(S,P(H),K.secret));let Ue=/^h([1-6])$/.exec(C)?.[1]||(S.getAttribute("role")==="heading"?S.getAttribute("aria-level")||"2":"");if(Ue){let fe=P(H);return fe?`

${"#".repeat(Math.min(6,Number(Ue)||2))} ${fe}${O}

`:O}if(C==="code"&&!E.pre){let fe=P(H);if(!fe)return O;let Pe=fe.includes("`")?"``":"`";return`${Pe}${fe}${Pe}${O}`}if(C==="blockquote"){let fe=N(H);return fe?x(fe.split(`
`).map(Pe=>Pe?`> ${Pe}`:">").join(`
`)):""}let ze=H.trimEnd().length,qe=O?`${H.slice(0,ze)}${O}${H.slice(ze)}`:H;return E.pre&&!l.test(U)?qe:le&&l.test(U)&&C!=="pre"?x(k(qe).replace(/[ \t]+$/gm,"").replace(/\n{3,}/g,`

`).replace(/^\n+|\s+$/g,""),""):l.test(U)?`

${qe}

`:i.test(U)?` ${qe} `:C==="li"?` \xB7 ${qe}`:qe}let be=document.body,ke="";be&&(ke=N(Ge(be,{depth:0,frames:0,shown:!0,pre:!1})).replace(/\u00a0/g," ")),ke.length>e.chars&&(ke=ke.slice(0,e.chars),h||=`the text passed ${e.chars} characters`);let Le={url:location.href,title:document.title,lang:document.documentElement.lang||"",description:document.querySelector('meta[name="description"]')?.content||"",selection:String(getSelection()||"").slice(0,4e3),format:"markdown",text:ke,items:u,stats:{...g,ms:Math.round(performance.now()-t)}};return h&&(Le.truncated=h),Le}var tb=(e=Zp)=>`(${eb})(${JSON.stringify(e)})`,Lc=tb();var nb=kt.browsers,ob=6,ab=1e4,rb=3e3,sb=200,ao={left:0,top:0,width:800,height:600},ib="https://www.bing.com/search?q=",lb=`(() => {
  const meta = key => document.querySelector('meta[name="' + key + '"],meta[property="' + key + '"]')?.content ?? ''
  const paragraph = [...document.querySelectorAll('main p, article p, p')].map(node => node.innerText ?? '').find(text => text.trim().length > 40) ?? ''
  const text = meta('description') || meta('og:description') || paragraph || document.body?.innerText || ''
  return text.replace(/\\s+/g, ' ').trim().slice(0, 200)
})()`,cb={url:"",title:"",favicon:null,loading:!1,canGoBack:!1,canGoForward:!1,error:null,live:!1,excerpt:""};function db(e,t,n){let a=new Map,o={url:"",title:"",loading:!1,canGoBack:!1,canGoForward:!1},r=(s,c={})=>{for(let l of a.get(s)??[])l({type:s,...c})};return{isAppViewProxy:!0,style:{},dataset:{},addEventListener(s,c,l={}){a.set(s,[...a.get(s)??[],c]),l.signal?.addEventListener("abort",()=>this.removeEventListener(s,c),{once:!0})},removeEventListener(s,c){a.set(s,(a.get(s)??[]).filter(l=>l!==c))},setAttribute(){},remove(){e.views.place(n,null,!1)},getURL(){return o.url},getTitle(){return o.title},isLoading(){return o.loading},canGoBack(){return o.canGoBack},canGoForward(){return o.canGoForward},loadURL(s){return e.views.navigate(t,n,s)},executeJavaScript(s){return e.views.read(t,n,s)},goBack(){return e.views.command(t,n,"back")},goForward(){return e.views.command(t,n,"forward")},reload(){return e.views.command(t,n,"reload")},stop(){return e.views.command(t,n,"stop")},focus(){return e.views.focus(t,n)},update(s){Object.assign(o,s),r("did-navigate"),r("did-stop-loading"),r("page-title-updated"),o.loading||r("dom-ready")}}}var ub=/^(169\.254\.\d+\.\d+|\[fd00:ec2::254\]|metadata\.google\.internal)$/i,Oc="Cloud metadata addresses do not open here.",Bc=e=>URL.canParse(e)&&ub.test(new URL(e).hostname);function pb(e){let t=String(e??"").trim();if(t==="")return null;if(/^[a-z][a-z\d+.-]*:\/\//i.test(t))return/^https?:\/\//i.test(t)&&URL.canParse(t)?new URL(t).href:null;if(/^(about|javascript|data|file|blob|chrome|devtools|view-source):/i.test(t))return null;let n=t.split(/[/?#]/)[0],a=/^(localhost|127(\.\d+){3}|10(\.\d+){3}|192\.168(\.\d+){2}|172\.(1[6-9]|2\d|3[01])(\.\d+){2}|\[[\da-f:]+\])(:\d+)?$/i.test(n);return!/\s/.test(t)&&(a||/^[^\s.]+(\.[^\s.]+)+(:\d+)?$/.test(n))&&URL.canParse(`http://${t}`)?new URL(`${a?"http":"https"}://${t}`).href:`${ib}${encodeURIComponent(t)}`}function Pc({bridge:e,createSource:t,storage:n=globalThis.localStorage,document:a=globalThis.document,guestFactory:o}){let r=new Map,s=new Map,c=t({}),l=t({}),i=t({}),d=rn(nb,n),u=d.read(),m=new Set,g,b=null,h=null,f=!1,y=0,x=!1,k=0,I=o??(e.views?({botId:E,tabId:S})=>({element:db(e,E,S),appView:!0}):({document:E})=>({element:E.createElement("webview"),appView:!1})),N=e.views?.subscribe?.(E=>{if(x)return;let{botId:S,tabId:C}=E??{};if(!S||!C)return;if(E.type==="closed"){r.get(C)?.stop(),r.delete(C),s.delete(C),c.set(Q=>{let le=Q[S];if(!le)return Q;let xe=le.ids.filter(K=>K!==C);if(xe.length===0){let K={...Q};return delete K[S],K}return{...Q,[S]:{ids:xe,active:le.active===C?xe.at(-1):le.active}}}),l.set(Q=>{let{[C]:le,...xe}=Q;return xe}),z(S);return}s.has(C)||s.set(C,S),E.type==="created"&&(W(S),c.set(U=>{let Q=U[S]??{ids:[],active:null};return Q.ids.includes(C)?U:{...U,[S]:{ids:[...Q.ids,C],active:C}}}),A(C,{url:E.url??"",title:E.title??"",live:!0}),z(S),pe(C));let _=r.get(C);_?.appView&&(_.botAttached=E.botAttached===!0,_.ready=E.loading!==!0,_.element.update(E),_.ready&&(ie(_),se(C))),A(C,E)}),P=(E,S)=>u[E]?.tabs?.find(C=>C.id===S),A=(E,S)=>l.set(C=>{let _=s.get(E);return{...C,[E]:{...cb,...P(_,E),...C[E],...S}}}),$=(E,S)=>{u=d.update(C=>rl(C,E,S),u)},z=E=>{let S=c.getSnapshot()[E],C=l.getSnapshot();$(E,S&&{tabs:S.ids.map(_=>({id:_,url:C[_]?.url??"",title:C[_]?.title??""})),active:S.active})},W=E=>{if(c.getSnapshot()[E]!==void 0)return;let S=u[E]?.tabs??[],C=S.map(U=>U.id),_=C.includes(u[E]?.active)?u[E].active:C.at(-1)??null;for(let U of S)s.set(U.id,E);c.set(U=>({...U,[E]:{ids:C,active:_}}));for(let U of S)A(U.id,{url:U.url??"",title:U.title??"",live:!1})},te=()=>(g?.isConnected||(g=a.createElement("div"),g.className="bt-browser-layer",Object.assign(g.style,{position:"fixed",inset:"0",zIndex:"41",pointerEvents:"none"}),a.body.append(g)),g),ee=E=>{let S=h??ao;if(E.appView){e.views.place(E.tabId,S,b===E.tabId&&f&&!!h);return}Object.assign(E.element.style,{left:`${S.left}px`,top:`${S.top}px`,width:`${S.width}px`,height:`${S.height}px`,visibility:b===E.tabId&&f&&h?"visible":"hidden"})};async function se(E){let S=r.get(E);if(S===void 0||!S.ready||!/^https?:/i.test(S.element.getURL()))return!1;let C,_=new Promise(U=>{C=setTimeout(()=>U(""),rb)});try{let U=await Promise.race([S.element.executeJavaScript(lb),_]);return typeof U!="string"||U===""||r.get(E)!==S?!1:(A(E,{excerpt:U}),!0)}catch{return!1}finally{clearTimeout(C)}}let ie=E=>{let{element:S}=E;if(!E.ready)return;let C=S.getURL();if(C.startsWith("about:blank#"))return;E.fresh&&(S.clearHistory(),E.fresh=!1);let _=S.getTitle();A(E.tabId,{url:C,title:_,loading:S.isLoading(),canGoBack:S.canGoBack(),canGoForward:S.canGoForward(),live:!0}),z(E.botId)};async function Ae(E){let S=s.get(E),C=await I({bridge:e,document:a,botId:S,tabId:E});if(x)return;let _=l.getSnapshot()[E]?.url||P(S,E)?.url,U=C.appView?void 0:await e.acquire(`bot:${S}`);if(x){U&&await e.release(U.lease).catch(()=>{});return}if(C.appView&&(await e.views.create(S,E,_??""),x)){await e.views.place(E,h??ao,!1).catch(()=>{});return}let Q=C.element;Q.dataset.sidebarBrowserFrame="webview",Object.assign(Q.style,{position:"fixed",display:"flex",border:"0",pointerEvents:"auto",background:"#fff"}),Q.dataset.btBrowser=E,C.appView||(Q.setAttribute("name",U.lease),Q.setAttribute("partition",U.partition),Q.setAttribute("allowpopups",""),Q.setAttribute("src",`about:blank#${U.lease}`));let le={botId:S,tabId:E,element:Q,lease:U?.lease,appView:C.appView,botAttached:!1,ready:!1,fresh:!C.appView,pending:C.appView?void 0:_,usedAt:Date.now()},xe=new AbortController;le.stop=()=>xe.abort();let{signal:K}=xe;if(!C.appView){let O=e.onOpenRequested(U.lease,H=>{je(S,H)});K.addEventListener("abort",O,{once:!0})}Q.addEventListener("dom-ready",()=>{if(le.ready=!0,ie(le),le.pending){let O=le.pending;le.pending=void 0,Q.loadURL(O).catch(()=>{})}},{signal:K});for(let O of["did-navigate","did-navigate-in-page","did-start-loading","did-stop-loading","page-title-updated"])Q.addEventListener(O,()=>ie(le),{signal:K});if(Q.addEventListener("did-stop-loading",()=>{se(E)},{signal:K}),Q.addEventListener("page-favicon-updated",O=>{let H=O.favicons?.[0];typeof H=="string"&&H.startsWith("data:")&&A(E,{favicon:H})},{signal:K}),Q.addEventListener("did-start-navigation",O=>{if(O.isMainFrame){if(Bc(O.url)){Q.stop(),A(E,{loading:!1,error:Oc});return}A(E,{loading:!0,error:null})}},{signal:K}),Q.addEventListener("did-fail-load",O=>{O.isMainFrame&&O.errorCode!==-3&&A(E,{loading:!1,error:O.errorDescription||`Error ${O.errorCode}`})},{signal:K}),Q.addEventListener("render-process-gone",()=>{r.get(E)!==void 0&&(ve(E),A(E,{loading:!1,error:"The page crashed."}))},{signal:K}),r.set(E,le),C.appView||te().append(Q),ee(le),A(E,{live:!0,loading:!!le.pending}),C.appView){let O=(await e.views.sync(S)).find(H=>H.tabId===E);if(x||r.get(E)!==le)return;O&&(le.botAttached=O.botAttached===!0,Q.update(O))}return le}let J=new Map;function pe(E){if(x)return Promise.resolve(void 0);let S=r.get(E);if(S)return Promise.resolve(S);let C=J.get(E);return C===void 0&&(C=Ae(E).catch(_=>{x||(console.warn("[Godbot] browser acquire",_),A(E,{loading:!1,error:String(_?.message??_)}))}).finally(()=>J.delete(E)),J.set(E,C),C.then(()=>Re())),C}function Re(){let E=[...r.values()].filter(S=>!S.appView&&!S.botAttached&&S.tabId!==b).sort((S,C)=>S.usedAt-C.usedAt);for(;[...r.values()].filter(S=>!S.appView).length>ob&&E.length>0;)ve(E.shift().tabId)}async function ve(E){let S=r.get(E);if(S!==void 0){if(S.appView){await e.views.place(E,h??ao,!1);return}r.delete(E),S.stop(),S.element.remove(),A(E,{live:!1,loading:!1}),await e.release(S.lease).catch(C=>console.warn("[Godbot] browser release",C))}}function je(E,S){W(E);let C=`t${Date.now().toString(36)}-${++k}`;return s.set(C,E),c.set(_=>{let U=_[E]??{ids:[],active:null};return{..._,[E]:{ids:[...U.ids,C],active:C}}}),A(C,{url:"",title:"",live:!1}),typeof S=="string"&&S!==""&&Le(C,S),z(E),C}async function _e(E,S){let C=c.getSnapshot()[E];C===void 0||!C.ids.includes(S)||(await J.get(S)?.catch(()=>{}),b===S&&await ke(null),r.get(S)?.appView?(await e.views.close(E,S),r.get(S)?.stop(),r.delete(S)):await ve(S),c.set(_=>{let U=_[E];if(U===void 0||!U.ids.includes(S))return _;let Q=U.ids.indexOf(S),le=U.ids.filter(O=>O!==S),xe=U.active===S?le[Math.min(Q,le.length-1)]??null:U.active,K={..._};return le.length===0?delete K[E]:K[E]={ids:le,active:xe},K}),s.delete(S),l.set(_=>{if(_[S]===void 0)return _;let{[S]:U,...Q}=_;return Q}),z(E))}function Ge(E,S){W(E);let C=c.getSnapshot()[E];C===void 0||!C.ids.includes(S)||C.active===S||(c.set(_=>({..._,[E]:{...C,active:S}})),z(E))}let be=E=>c.getSnapshot()[E]?.active??null;async function ke(E,S=null){if(x)return;if(E!==null&&E===b&&f&&S!==null){h=S;let _=r.get(E);_&&ee(_),clearTimeout(y),y=setTimeout(()=>{for(let U of r.values())ee(U)},sb);return}b=E,S&&(h=S),f=E!==null&&S!==null;for(let _ of r.values())ee(_);if(E===null)return;let C=await pe(E);C===void 0||x||b!==E||r.get(E)!==C||(C.usedAt=Date.now(),ee(C))}async function Le(E,S){if(x)return!1;let C=pb(S);if(C===null||Bc(C))return A(E,{error:C===null?"Only http and https addresses open here.":Oc}),!1;let _=await pe(E);return _===void 0||x||r.get(E)!==_?!1:(A(E,{url:C,loading:!0,error:null}),z(s.get(E)),_.ready?_.element.loadURL(C).catch(()=>{}):_.pending=C,!0)}async function D(E){W(E);for(let S of c.getSnapshot()[E]?.ids??[])await J.get(S)?.catch(()=>{}),b===S&&await ke(null),r.get(S)?.appView?(await e.views.close(E,S),r.get(S)?.stop(),r.delete(S)):await ve(S),s.delete(S),l.set(C=>{if(C[S]===void 0)return C;let{[S]:_,...U}=C;return U});c.set(S=>{if(S[E]===void 0)return S;let{[E]:C,..._}=S;return _}),$(E,void 0),m.delete(E),await e.forget?.(`bot:${E}`)?.catch(S=>console.warn("[Godbot] browser forget",S))}return{tabs:c,pages:l,holds:i,setHolds(E){i.set(E&&typeof E=="object"?E:{})},ensureTabs:W,openTab:je,closeTab:_e,activate:Ge,preview:se,show:ke,navigate:Le,command(E,S){let C=r.get(E);C?.ready&&(S==="back"&&C.element.canGoBack()?C.element.goBack():S==="forward"&&C.element.canGoForward()?C.element.goForward():S==="reload"?C.element.reload():S==="stop"&&C.element.stop())},focus(E){r.get(E)?.element.focus()},openPages(){let E={},S=l.getSnapshot();for(let[C,_]of Object.entries(c.getSnapshot())){let U=_.active,Q=U?r.get(U):void 0,le=U?S[U]:void 0;Q?.ready&&le?.url&&(E[C]={url:le.url,title:le.title})}return E},async read(E){let S=be(E),C=S?r.get(S):void 0;if(!C?.ready)throw new Error("This Bot has no browser page open.");let _,U=new Promise((Q,le)=>{_=setTimeout(()=>le(new Error("The page took too long to read.")),ab)});try{return await Promise.race([C.element.executeJavaScript(Lc),U])}finally{clearTimeout(_)}},noteRead(E){let S=be(E);S&&A(S,{readAt:Date.now()})},release:ve,forget:D,retain(E){let S=new Set(E),C=new Set([...Object.keys(c.getSnapshot()),...Object.keys(u),...s.values(),...m]);for(let _ of r.values())C.add(_.botId);for(let _ of S)m.add(_);return Promise.all([...C].filter(_=>!S.has(_)).map(D))},dispose(){if(!x){x=!0,clearTimeout(y);for(let E of r.values())E.appView?(r.delete(E.tabId),E.stop(),e.views.place(E.tabId,h??ao,!1).catch(()=>{})):ve(E.tabId);N?.(),g?.remove()}}}}var bb=e=>new Promise(t=>setTimeout(t,e));function Mc({browsers:e,post:t,clientId:n=globalThis.crypto.randomUUID(),retryMs:a=1e3}){let o=!1,r,s="",c=new Map,l=async({id:u,botId:m})=>{let g=c.get(u);g===void 0&&(g=(async()=>{try{let b={id:u,ok:!0,page:await e.read(m)};return e.noteRead(m),b}catch(b){return{id:u,ok:!1,error:b instanceof Error?b.message:String(b)}}})(),c.set(u,g),c.size>200&&c.delete(c.keys().next().value)),await t("browser-result",await g).catch(b=>console.warn("[Godbot] browser result",b))},i=async()=>{let u=0;for(;!o;){r=new AbortController;let m=e.openPages();s=JSON.stringify(m);try{let g=await t("browser-wait",{clientId:n,open:m},r.signal);e.setHolds?.(g?.holds),u=0;let b=Array.isArray(g)?g:g?.requests;for(let h of Array.isArray(b)?b:[])l(h)}catch{if(o)return;if(r.signal.aborted)continue;u+=1,await bb(Math.min(3e4,a*2**Math.min(u,5)))}}},d=e.pages.subscribe(()=>{JSON.stringify(e.openPages())!==s&&r?.abort()});return i(),()=>{o=!0,d(),r?.abort()}}var Dc=["data-rightbar-collapsed","data-rightbar-fullscreen"];function ro(e){return e.querySelector("[data-rightbar-fullscreen]")?!0:e.querySelector("[data-rightbar-collapsed]")?!1:e.querySelector("[data-rightbar-col]")!==null}function _c(e){return e?"collapse-column":null}function jc(e,t){return e?t?"collapse-column":"close-drawer":null}function zc(e){let t=null;return{moved(){let n=t={};e(()=>{t===n&&(t=null)})},get pending(){return t!==null}}}var so="bot-mention",gb=5;function mb(e){let t=e.filter(n=>n?.name);return{id:so,order:gb,match(n,a,o){if(t.length===0)return;let r=o.read("sessionLabels")??[],s=Hr(n,t,{references:r}).find(c=>c.bot!==void 0&&c.start>=a);if(s!==void 0)return{id:so,start:s.start,end:s.end,data:{botId:s.bot.id,label:n.slice(s.start+1,s.end)}}}}}function $c(e,t){let n,a,o=()=>{let s=t.getSnapshot().bots??[],c=JSON.stringify(s.filter(l=>l?.name).map(l=>[l.id,l.name]));c!==n&&(n=c,a?.(),a=e.register(mb(s)))};o();let r=t.subscribe(o);return()=>{r(),a?.()}}function Uc({work:e,roster:t,shownSession:n,openSession:a,since:o=Date.now()}){if(typeof window<"u"&&typeof Gt()?.notify=="function")return()=>{};let r=new Set,s=()=>{let c=e.getSnapshot().approvals??[];for(let l of r)c.some(i=>i.id===l)||r.delete(l);if(!(typeof Notification!="function"||Notification.permission!=="granted"))for(let l of c){if(r.has(l.id)||(r.add(l.id),(l.at??0)<o))continue;let i=l.roomId??l.sessionId;if(document.visibilityState==="visible"&&n()===i)continue;let{byId:d,roomsById:u}=t.getSnapshot(),m=l.roomId?u[l.roomId]:void 0,g=new Notification(v("{name} is waiting for your approval",{name:d[l.botId]?.name??v("A Bot")}),{body:[m?.name,l.tool].filter(Boolean).join(" \xB7 "),tag:`godbot-approval-${l.id}`});g.onclick=()=>{window.focus(),a(l.roomId??l.botId),g.close()}}};return s(),e.subscribe(s)}function qc({list:e,open:t,refresh:n,current:a,begin:o,done:r}){let s=()=>{};return c=>{s(),s=()=>{};let l=()=>e.getSnapshot().byId?.[c]!==void 0;if(l()){t(c);return}let i=a?.();o?.(c);let d=!0,u=()=>{d&&(d=!1,s=()=>{},r?.(c))},m=e.subscribe(()=>{if(a?.()!==i){m(),u();return}l()&&(m(),u(),t(c))});s=()=>{m(),u()},n?.()}}function Fc(e,t){let n=Math.min(Math.max(t,0),8);return Math.min(e*2**n,Math.max(e,5e3))}function Wc(e,t){return Object.values(e?.bots??{}).some(n=>n?.waitingFor==="user-idle")||Object.values(t?.bots??{}).some(n=>n?.level==="foreground")}var Gc=["pointermove","pointerdown","keydown","wheel","touchstart"],Vc=["animationstart","animationcancel","animationend"],fb=e=>e?.effect?.getTiming?.().iterations===1/0,hb=e=>{let t=e??null;for(;t?.ownerSVGElement;)t=t.ownerSVGElement;return t};function Hc({doc:e=document,win:t=window,restMs:n=3e4,now:a=()=>Date.now()}={}){if(typeof e?.getAnimations!="function")return()=>{};let o=new Map,r=new Set,s=new Map,c=new WeakMap,l=a(),i=e.hidden===!0,d=0,u=!1,m=!1,g=A=>!i&&c.get(o.get(A))!==!1,b=()=>{for(let A of o.keys())g(A)?r.delete(A)&&A.playState==="paused"&&A.play():A.playState==="running"&&(A.pause(),r.add(A))},h=typeof t.IntersectionObserver=="function"?new t.IntersectionObserver(A=>{for(let $ of A)c.set($.target,$.isIntersecting);b()}):null,f=A=>{let $=s.get(A)??0;s.set(A,$+1),$===0&&h?.observe(A)},y=A=>{let $=(s.get(A)??1)-1;if($>0){s.set(A,$);return}s.delete(A),c.delete(A),h?.unobserve(A)},x=()=>{if(u=!1,m)return;let A=new Set(e.getAnimations().filter(fb));for(let[$,z]of o)A.has($)||(o.delete($),r.delete($)&&$.playState==="paused"&&$.play(),z&&y(z));for(let $ of A){if(o.has($))continue;let z=hb($.effect?.target);o.set($,z),z&&f(z)}b()},k=()=>{u||(u=!0,Promise.resolve().then(x))},I=()=>{d=0;let A=l+n-a();if(A>0){d=t.setTimeout(I,A);return}i=!0,x()},N=()=>{l=a(),d||(d=t.setTimeout(I,n)),i&&e.hidden!==!0&&(i=!1,x())},P=()=>{e.hidden===!0?(i=!0,x()):N()};for(let A of Gc)t.addEventListener(A,N,{capture:!0,passive:!0});t.addEventListener("focus",N),e.addEventListener("visibilitychange",P);for(let A of Vc)e.addEventListener(A,k,!0);return d=t.setTimeout(I,n),x(),()=>{m=!0;for(let A of Gc)t.removeEventListener(A,N,{capture:!0});t.removeEventListener("focus",N),e.removeEventListener("visibilitychange",P);for(let A of Vc)e.removeEventListener(A,k,!0);d&&t.clearTimeout(d),h?.disconnect();for(let A of r)A.playState==="paused"&&A.play();r.clear(),o.clear(),s.clear()}}function Kc(e,t,n){return n!==void 0&&e.byId[n]===void 0?n:t!==void 0&&e.byId[t]?.blank===!0?t:void 0}function Jc(e,t,n){let a=e.get(t);if(a!==void 0)return a;let r=Promise.resolve().then(n).finally(()=>{e.get(t)===r&&e.delete(t)});return e.set(t,r),r}var Xe=Ie(Be(),1);var vb=e=>e.replace(/\r\n?/gu,`
`).split(`
`).map(t=>`> ${t}`).join(`
`),Yc=(e,t)=>t.trim()?`${e}

${t.trim()}`:e,yb=(e,t)=>vb(Yc(e,t)),wb=e=>e.key==="Enter"&&!e.shiftKey&&!e.isComposing&&e.keyCode!==229?e.ctrlKey||e.metaKey?"send":"add":null;function xb(e,t,n){return e.insertQuote(Yc(t,n))}function Qc({sessionId:e,dismiss:t,readText:n,clearSelection:a,inputActions:o,useSession:r,useRoster:s,actions:c,t:l}){let i=r(J=>!J.removed&&(J.subagent===null||J.subagent.address.mode==="continuable"&&J.subagent.parentAvailable===!0)),d=s(J=>J.byId[e]!==void 0||J.roomsById[e]!==void 0),[u,m]=(0,Xe.useState)(!1),[g,b]=(0,Xe.useState)(null),[h,f]=(0,Xe.useState)(""),[y,x]=(0,Xe.useState)(!1),[k,I]=(0,Xe.useState)(!1),N=(0,Xe.useRef)(null),P=(0,Xe.useRef)(!1),A=(0,Xe.useRef)(null);if((0,Xe.useEffect)(()=>{i||t()},[i,t]),(0,Xe.useEffect)(()=>{!d||!i||!u||(N.current?.focus(),typeof window<"u"&&window.dispatchEvent(new Event("resize")))},[d,i,u]),(0,Xe.useEffect)(()=>()=>clearTimeout(A.current),[]),!i)return null;let $=()=>{a(),I(!0),clearTimeout(A.current),A.current=setTimeout(t,Hn()?0:160)},z=()=>{a(),t()},W=()=>g??n(),te=()=>{let J=n();if(J===null){t();return}o.insertQuote(J)&&z()},ee=()=>{let J=n();if(J===null){t();return}b(J),m(!0)},se=()=>{let J=W();if(J===null){$();return}k||xb(o,J,h)&&$()},ie=async()=>{let J=W();if(J===null){$();return}if(!(P.current||k)){P.current=!0,x(!0);try{await c.send(e,yb(J,h)),$()}catch(pe){c.reportError(pe,"text-annotation"),x(!1),P.current=!1,N.current?.focus()}}},Ae=J=>{if(J.key==="Escape"){J.preventDefault(),J.stopPropagation(),$();return}let pe=wb(J);pe!==null&&(J.preventDefault(),J.stopPropagation(),pe==="add"?se():ie())};return d?u?(0,Xe.createElement)("section",{className:"bt-annotation","aria-label":v("Annotate quote"),"data-leaving":k||void 0,onPointerDown:J=>J.stopPropagation()},(0,Xe.createElement)("label",{className:"bt-annotation-label",htmlFor:"bt-annotation-field"},v("Annotation")),(0,Xe.createElement)("blockquote",{className:"bt-annotation-quote"},W()),(0,Xe.createElement)("textarea",{id:"bt-annotation-field",ref:N,value:h,rows:3,placeholder:v("Add an annotation\u2026"),"aria-label":v("Annotation"),disabled:y||k,onChange:J=>f(J.target.value),onKeyDown:Ae}),(0,Xe.createElement)("div",{className:"bt-annotation-actions"},(0,Xe.createElement)("button",{type:"button",className:"bt-annotation-add",disabled:y||k,onClick:se,title:v("Add quote and annotation to the composer \xB7 Enter")},v("Add")),(0,Xe.createElement)("button",{type:"button",className:"bt-annotation-send",disabled:y||k,onClick:()=>{ie()},title:v("Send quote and annotation \xB7 Ctrl+Enter")},y?v("Sending\u2026"):v("Send")))):(0,Xe.createElement)("div",{className:"bt-selection-actions"},(0,Xe.createElement)("button",{type:"button",className:"bt-selection-action","aria-label":l("quote.add"),onPointerDown:J=>J.preventDefault(),onClick:te},l("quote.add")),(0,Xe.createElement)("button",{type:"button",className:"bt-selection-action bt-quote-annotate","aria-label":v("Annotate"),onPointerDown:J=>J.preventDefault(),onClick:ee},v("Annotate"))):(0,Xe.createElement)("button",{type:"button",className:"bt-quote-plain","aria-label":l("quote.add"),onPointerDown:J=>J.preventDefault(),onClick:te},l("quote.add"))}var Xc=`
.bt-selection-actions{display:inline-flex;align-items:stretch;overflow:hidden;border-radius:10px;background:var(--dsw-alias-button-floating-fill,var(--bt-card));border:1px solid var(--bt-line-2);box-shadow:var(--dsw-elevation-panel,var(--bt-glass-shadow));animation:bt-annotation-in ${Tn.duration}ms ${Tn.easing},bt-annotation-veil .12s ease-out}
.bt-selection-action{display:inline-flex;align-items:center;gap:5px;height:30px;border:0;border-radius:0;margin:0;padding:0 12px;background:transparent;color:var(--dsw-alias-label-primary,var(--bt-ink));font:500 13px/18px var(--bt-font);cursor:pointer;white-space:nowrap;touch-action:manipulation;transition:background-color .12s ease}
.bt-selection-action+.bt-selection-action{border-left:1px solid var(--bt-line)}
.bt-selection-action:focus-visible,.bt-selection-action:hover{background:var(--dsw-alias-button-floating-hover,var(--bt-hover));outline:none}
.bt-quote-plain{corner-shape:round;background:var(--dsw-alias-button-floating-fill,var(--bt-card));--dsw-elevation-stroke-color:var(--dsw-alias-border-l3);box-shadow:var(--dsw-elevation-panel,var(--bt-glass-shadow));color:var(--dsw-alias-label-primary,var(--bt-ink));font:var(--dsw-font-xs-13,13px var(--bt-font));cursor:pointer;border:none;border-radius:999px;padding:5px 10px}
.bt-quote-plain:focus-visible,.bt-quote-plain:hover{background:var(--dsw-alias-button-floating-hover,var(--bt-hover))}
.bt-annotation{display:flex;flex-direction:column;gap:8px;width:min(360px,calc(100vw - 32px));box-sizing:border-box;padding:12px;background:var(--bt-card);border:.5px solid var(--bt-line-2);border-radius:12px;box-shadow:var(--bt-glass-shadow);color:var(--bt-ink);font:13px/18px var(--bt-font);animation:bt-annotation-in ${Tn.duration}ms ${Tn.easing},bt-annotation-veil .14s ease-out}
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
`;var Zc=`body[data-gb-conversation] {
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
/* A phone with a visible sidebar rail has about 300px of conversation width. */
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
    flex-basis: 100%;
    justify-content: flex-start;
  }
  body .bt-head .gb-chat-title-text { text-align: start; }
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
body[data-gb-conversation] [data-composer-seat] :is(.gb-auto-chat-chip, .bt-goal-chip) {
  height: 32px;
  margin-inline: 0;
  padding: 0 12px 0 10px;
  border-radius: 999px;
  border: 0.5px solid var(--bt-line);
  background: color-mix(in srgb, var(--bt-ink) 4.5%, transparent);
  box-shadow: none;
  color: var(--bt-ink-2);
  font-size: 12.5px;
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
`;var ed=`/* Unified page & view loading transition styles.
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
`;var Nb="godbotDraftAttachments";function td(e){let t=new Map,n=a=>{let o=t.get(a);if(o!==void 0){t.delete(a);try{o.release()}catch{}}};return{sync(a,o){if(!(typeof a!="string"||a===""))if(o>0){if(t.has(a)||typeof e?.retain!="function")return;try{let r=e.retain(a,{source:Nb});Promise.resolve(r?.ready).catch(()=>n(a)),t.set(a,r)}catch{}}else n(a)},prune(a){if(a?.phase!=="ready"||!Array.isArray(a.ids))return;let o=new Set(a.ids);for(let r of[...t.keys()])o.has(r)||n(r)},held:()=>[...t.keys()],dispose(){for(let a of[...t.keys()])n(a)}}}var nd=["sessions","uiWorkspace","uiConversation","slots","theme","layout"],pa=[[ss,"shell"],[wi,"sidebar"],[Is+Ws+Ei,"secrets"],[ul,"learning"],[Ps+As+ki+Us+js+zs+Nc+Ii+_s+Si+$s,"models"],[Ci,"usage"],[Qi,"schedules"],[li,"feedback"],[ci,"about"],[Zi+tl,"members"],[el,"tasks"],[fc,"paste"],[Ic,"opening"],[Ti,"im"],[ps,"goal"],[Mi,"bot-goal"],[Qs,"user-messages"],[Es,"widgets"],[us,"changes"],[vs,"handoff"],[Li,"copy-id"],[Gi,"side"],[al,"browser"],[ed,"loading-transition"]],od=[[is,"conversation"],[Zc,"conversation-layout"],[Oi,"session-menu"],[Hi,"turn-errors"],[gl,"queue"],[Xc,"text-annotation"]];function ad(){let e=[...pa,...od].map(([t,n])=>Lt(t,n));return()=>{for(let t of e)t()}}function rd(e,t){t.manageLocale!==!1&&e.effect(()=>_n(e.get("locale")),"godbot: interface copy"),ns();let n=kt.prefs,a=ts(),o=rt({...Cn,prefs:a}),r=rn(kt.unread),s=rn(kt.reactions),c=rn(kt.seen),l=c.read(),i=rt({details:null,view:"details",renaming:!1,tab:null,side:null,newChat:null,exchange:null,menu:null,voice:null,palette:null,quote:null,paste:{},pendingOpen:null,settings:null,memory:null,toast:null,signIn:null,renameAgent:null,unread:r.read(),reactions:s.read(),visits:{},panelYield:!1,leftDrawer:!1,bootFailed:!1,goalCompose:null,goalOpen:null}),d=rs(),u=rt(d.pref),m=rt({viewport:typeof window>"u"?0:window.innerWidth,sidebarWidth:d.width,collapsedWidth:0,collapsed:!1}),g=rt({mode:"bot",plain:!1}),b=rt(!1),h=null,f=new Set;try{f=new Set(JSON.parse(localStorage.getItem(kt.agentSessions)??"[]"))}catch{f=new Set}let y=new Map,x=new Map,k=new Map,I=p=>Pr(o.getSnapshot(),f,p)||y.has(p),N=p=>o.getSnapshot().agentOf[p]??y.get(p),P=e.get("workspaces"),A=p=>(P?.list?.getSnapshot()?.items??[]).find(T=>T.sessionIds?.includes(p))?.workspaceId,$=null,z=p=>g.set(w=>w.plain===p?w:{...w,plain:p}),W=()=>i.set(p=>p.details||p.renaming?{...p,details:null,view:"details",renaming:!1,tab:null}:p),te=p=>o.getSnapshot().byId?.[p]?.id??o.getSnapshot().roomsById?.[p]?.id??p,ee=p=>{l=c.update(w=>ll(w,p.map(te),Date.now()),l)};e.effect(()=>{let p=()=>ee(Object.keys(i.getSnapshot().visits??{}));return window.addEventListener("pagehide",p),()=>window.removeEventListener("pagehide",p)},"godbot: remember visits on page hide"),e.effect(()=>{let p=w=>{w.storageArea===localStorage&&((w.key===null||w.key===r.key)&&i.set(T=>({...T,unread:r.read(T.unread)})),(w.key===null||w.key===s.key)&&i.set(T=>({...T,reactions:s.read(T.reactions)})),(w.key===null||w.key===c.key)&&(l=c.read(l)))};return window.addEventListener("storage",p),()=>window.removeEventListener("storage",p)},"godbot: follow other windows");let se=rt({}),ie=rt({bots:{},approvals:[]}),Ae="",J,pe=rt({}),Re=rt({}),ve="{}",je=rt({}),_e=rt({}),Ge=rt({}),be="{}",ke=rt({}),Le,D=p=>{let w=JSON.stringify(p);if(w===Le)return;let T=Le===void 0;Le=w,ke.set(B=>Object.fromEntries(Object.entries(p).map(([G,Z])=>[G,B[G]?.at===Z.at?B[G]:{...Z,seen:T?0:Date.now()}])))},E=(p,w)=>{let T=r.update(B=>il(B,p,w),i.getSnapshot().unread);i.set(B=>JSON.stringify(B.unread)===JSON.stringify(T)?B:{...B,unread:T})},S=new Set,C=0,_=0,U=()=>Object.values(e.sessions.list.getSnapshot().byId??{}).find(p=>(p?.retainedBy?.mainView??0)>0)?.id,Q=new Map,le=[["partsRunning",{}],["agentRoutes",{}],["botGoalWaits",{}],["nativeTerminals",null],["newSessions",{}],["emptyParts",{}],["partTitles",{}],["partActivity",{}],["secretStore",{}],["secrets",[]],["connectors",[]],["capabilityStatuses",{}],["phone",null],["learning",{}],["learningSettled",{}],["btwCards",{}],["sideChats",{}],["imStatus",{}],["imVia",{}]],xe=p=>{for(let[w,T]of le)Q.set(w,JSON.stringify(p?.[w]??T))},K=async()=>{let p=++C,w=o.getSnapshot(),T=await Ee("state",{since:w.revision,models:w.modelsKey??"",live:J,locale:jn(),sessionOrder:!0,chatSessionId:U(),agentRouting:!0});if(p<_)return;_=p;let B=J;if(T.liveKey!==void 0&&(J=T.liveKey),T.activity!==void 0){let oe=JSON.stringify(T.activity);oe!==be&&(be=oe,se.set(T.activity))}if(T.work!==void 0){let oe=JSON.stringify(T.work);oe!==Ae&&(Ae=oe,ie.set(T.work))}if(T.computerLive!==void 0){let oe=JSON.stringify(T.computerLive);oe!==ve&&(ve=oe,Re.set(T.computerLive))}T.memoryNews!==void 0&&D(T.memoryNews);let G=o.getSnapshot(),Z={};for(let[oe,Se]of le){if(T[oe]===void 0)continue;let He=JSON.stringify(T[oe]),Oe=Q.get(oe)??JSON.stringify(G[oe]??Se);He!==Oe&&(Q.set(oe,He),Z[oe]=T[oe])}if(T.readOnly!==void 0&&(T.readOnly??null)!==(G.readOnly??null)&&(Z.readOnly=T.readOnly,i.set(oe=>oe.sectionView?{...oe,sectionView:void 0}:oe)),Object.keys(Z).length>0&&G.ready&&o.set({...G,...Z}),T.unchanged||T.revision===G.revision&&T.modelsKey===G.modelsKey)return T.liveKey!==void 0&&T.liveKey!==B;Object.keys(l).length===0&&ee([...T.bots,...T.rooms].map(oe=>oe.id));let ne=Br(T);xe(ne),o.set(ne);try{let oe=(T.agents??[]).flatMap(Se=>Se.sessions??[]);localStorage.setItem(kt.agentSessions,JSON.stringify(oe)),f=new Set(oe)}catch{}let he=e.sessions.list.getSnapshot().byId??{};for(let oe of y.keys())(o.getSnapshot().agentOf[oe]!==void 0||he[oe]===void 0)&&y.delete(oe);for(let[oe,Se]of x)(he[Se]!==void 0||o.getSnapshot().agentOf[Se]!==oe)&&x.delete(oe);for(let oe of[...T.bots.map(Rt),...T.rooms.map(Se=>Se.sessionId??Se.id)])S.has(oe)||(S.add(oe),Promise.resolve(e.sessions.refreshProjections?.(oe)).catch($t("refresh projections")));return!0},O=()=>{};e.effect(()=>{let p=!1,w=!1,T=!1,B,G=0,Z=0,ne=async()=>{if(clearTimeout(B),!(w||p)){w=!0,T=!1;try{Z=await K()?0:Z+1,G=0,i.set(oe=>oe.bootFailed?{...oe,bootFailed:!1}:oe)}catch(oe){p||(console.warn("[Godbot] state",oe),oe?.code==="HTTP_404"&&(G+=1,G>=10&&!o.getSnapshot().ready&&i.set(Se=>Se.bootFailed?Se:{...Se,bootFailed:!0})))}finally{w=!1}p||(B=setTimeout(ne,T?0:Fc(document.hidden?1e4:1500,Z)))}},he=()=>{document.hidden||(Z=0,w?T=!0:ne())};return O=he,document.addEventListener("visibilitychange",he),ne(),()=>{p=!0,O=()=>{},clearTimeout(B),document.removeEventListener("visibilitychange",he)}},"godbot: roster poll");let H=rt({available:!1,phase:"idle"}),Ue=p=>{let w=H.getSnapshot(),T=w.restart?.boot;if(T&&p.restart?.boot&&T!==p.restart.boot&&(w.canRestartDsh||w.restart.phase)){window.location.reload();return}H.set(B=>({...p,phase:p.phase==="installed"&&qo(p.current,p.installed)?"updated":p.phase,app:B.app,ownApp:B.ownApp,restartError:B.restartError,restartSubmitting:B.restartSubmitting}))},ze=()=>{};e.effect(()=>{let p=new AbortController,w=!1,T=!1,B,G=0,Z=async()=>{if(clearTimeout(B),!p.signal.aborted){if(w){T=!0;return}w=!0,T=!1;try{let oe=AbortSignal.any([p.signal,AbortSignal.timeout(3e4)]),Se=await Ee("update-check",{fresh:!1},oe,{quiet:!0}).catch(()=>null);Se&&(ne=Date.now()),!p.signal.aborted&&!T&&(Se?(Ue(Se),G=Se.restart?.phase==="restarting"?G||Date.now()+6e4:0):H.getSnapshot().restart?.phase==="restarting"&&(G||=Date.now()+6e4,Date.now()>G&&!H.getSnapshot().restartError&&H.set(He=>({...He,restartError:v(He.source==="archive"?"Godbot did not reconnect. Restart its service, then reload this page.":"DSH did not reconnect. Restart it from the terminal, then reload this page.")}))))}finally{if(w=!1,!p.signal.aborted){let{phase:oe,checking:Se,dsh:He,restart:Oe,canRestartDsh:dt}=H.getSnapshot(),Nt=Se||He?.checking||oe==="installing"||oe==="downloading"||He?.phase==="installing",Ct=Oe?.phase?1e3:document.hidden?6e4:dt||Nt?2e3:15e3;B=setTimeout(Z,T?0:Ct)}}}},ne=0,he=()=>{!document.hidden&&Date.now()-ne>6e4&&Z()};return ze=Z,document.addEventListener("visibilitychange",he),window.addEventListener("online",he),Z(),()=>{p.abort(),clearTimeout(B),ze=()=>{},document.removeEventListener("visibilitychange",he),window.removeEventListener("online",he)}},"godbot: update check");let qe=window.dshDesktop?.protocolVersion===1?window.dshDesktop.updates??null:null;qe?.status&&qe.subscribe&&e.effect(()=>{let p=!1,w=B=>{!p&&B&&H.set(G=>({...G,app:B}))};qe.status().then(w,()=>{});let T=qe.subscribe(w);return()=>{p=!0,T?.()}},"godbot: app update status");let fe=globalThis.godbotApp?.updates??null;fe?.state&&fe.subscribe&&e.effect(()=>{let p=!1,w=B=>{!p&&B&&H.set(G=>({...G,ownApp:B}))};fe.state().then(w,()=>{});let T=fe.subscribe(w);return()=>{p=!0,T?.()}},"godbot: own app update state");let Pe=(window.dshDesktop?.protocolVersion===1?window.dshDesktop.browser:Gt()?.browser)??null,Ve=Pe?Pc({bridge:Pe,createSource:rt}):null;Ve&&e.effect(()=>{let p=null,w=()=>{let B=o.getSnapshot();if(!B.ready)return;let G=B.browser===!0;G&&!p&&(p=Mc({browsers:Ve,post:Ee})),!G&&p&&(p(),p=null),Ve.retain(B.bots.map(Z=>Z.id)),i.set(Z=>Z.details&&Z.view==="browser"&&(!G||!B.byId[Z.details])?{...Z,view:"details"}:Z)};w();let T=o.subscribe(w);return()=>{T(),p?.(),Ve.dispose()}},"godbot: Bot browsers");let Yt=td(e.sessions);e.effect(()=>{let p=e.sessions.list.subscribe(()=>Yt.prune(e.sessions.list.getSnapshot()));return()=>{p(),Yt.dispose()}},"godbot: draft attachments"),e.effect(()=>()=>{Lr.clear()},"godbot: character markup"),e.effect(()=>Hc(),"godbot: motion rest");let yo=()=>{let p=Vt("","mentions"),w="",T=()=>{let Z=o.getSnapshot().bots.map(ne=>{let he=`.bt-bubble a[href="${Kr}${ne.id}"]`,oe=/\s/.test(ne.name)?"":`:is([class*="_userRow"],.bt-uhost) [data-ref-chip="file"][title="@${ne.name.replace(/["\\]/g,"\\$&")}" i]`,Se=Nn(ne),He=oe?`${he}::before,${oe}::before`:`${he}::before`,Oe=Se.image?`${He}{background:center/cover url("${Se.image}");-webkit-mask:none;mask:none;border-radius:50%}`:`${He}{background:${Ar(Se.color)};-webkit-mask-image:${Ro(Se.shape)};mask-image:${Ro(Se.shape)}}`,dt=oe?`${oe}{color:inherit;font-weight:600}${oe}>svg{display:none}${oe}::before{content:"";display:inline-block;flex:none;width:16px;height:16px;margin-right:3px;vertical-align:-3px;-webkit-mask:${Lo} center/contain no-repeat;mask:${Lo} center/contain no-repeat}`:"";return`${he}{color:${Ir(Se.color)}}${dt}${Oe}`}).join(`
`);Z!==w&&(p.textContent=w=Z)};T();let B=o.subscribe(T),G=En.subscribe(T);return()=>{B(),G(),p.remove()}},wo=()=>{let p=Vt("","theme"),w="",T=null,B=null,G=Tl(document,()=>B===null?{}:El(document,B)),Z=e.on("theme/change",()=>G.apply()),ne=typeof MutationObserver=="function"?new MutationObserver(()=>G.apply()):null;ne!==null&&(ne.observe(document.body,{attributes:!0,attributeFilter:["style","data-ds-dark-theme"]}),ne.observe(document.documentElement,{attributes:!0,attributeFilter:["style","class"]}),ne.observe(document.head,{childList:!0,subtree:!0,characterData:!0}));let he=()=>{let He=o.getSnapshot(),Oe=He.ready?He.prefs??{}:a,dt=Gn(),Nt=dt[Oe.theme]?Oe.theme:"deepseek",Ct=Ao(Oe.accent)?Oe.accent:void 0,Et=Oe.motion==="quiet"||Oe.motion==="lively"?Oe.motion:"normal",Ga=Wr(Oe),Va=Mo(Oe),Ha=Gr(Oe),Ka=Vr(Oe);document.body.dataset.btMotion=Et,document.body.dataset.btLayout=Ga,document.body.dataset.btEffects=Va,document.body.style.setProperty("--bt-msg-w",String(Ha/100)),document.body.style.setProperty("--bt-flat-w",String(Ka/100));let Ja=`${Nt}|${Ct??""}|${Et}|${Ga}|${Va}|${Ha}|${Ka}|${En.getSnapshot()}`;if(Ja===w)return;w=Ja,p.textContent=Po(dt[Nt],Ct),B=dt[Nt],G.apply();let Ya=T;if(T=e.theme.overrideTokens("dsh-godbot",Ur(dt[Nt])),typeof Ya=="function"&&Ya(),He.ready)try{localStorage.setItem(n,JSON.stringify({theme:Oe.theme,accent:Oe.accent,motion:Oe.motion,layout:Oe.layout,effects:Oe.effects,width:Oe.width,flatWidth:Oe.flatWidth,thinking:Oe.thinking,defaultBotModel:Oe.defaultBotModel,enterToSend:Oe.enterToSend}))}catch{}};he();let oe=o.subscribe(he),Se=En.subscribe(he);return()=>{oe(),Se(),Z(),ne?.disconnect(),G.clear();try{typeof T=="function"&&T()}finally{delete document.body.dataset.btMotion,delete document.body.dataset.btLayout,delete document.body.dataset.btEffects,document.body.style.removeProperty("--bt-msg-w"),document.body.style.removeProperty("--bt-flat-w"),p.remove()}}};e.effect(()=>{let p={registerShape:qr,registerTheme:Fr,themes:()=>Object.keys(Gn()),shapes:()=>Object.keys(Rr)},w=Array.isArray(window.godbotQueue)?window.godbotQueue:[];window.godbot=p,window.godbotQueue={push:T=>{try{T(p)}catch(B){console.warn("[Godbot] registration",B),Er("registration",B)}}};for(let T of w)window.godbotQueue.push(T);return()=>{window.godbot===p&&delete window.godbot,delete window.godbotQueue}},"godbot: registry"),e.inject(["shortcuts"],p=>{p.effect(()=>pi(p.shortcuts),"godbot: settings shortcut")});let Qt;e.inject(["sidebarRight"],p=>{Qt=w=>p.sidebarRight.openResource(`dsh-resource://changes-review/session/${encodeURIComponent(w.sessionId)}/${w.seq}/${w.turn}`),p.effect(()=>()=>{Qt=void 0},"godbot: change review opener")});let yt,Xt=0;e.effect(()=>()=>{Xt+=1,clearInterval(yt)},"godbot: change review timer");let Mn=(p,w=60)=>{X.openSession(p.sessionId);let T=w,B=setInterval(()=>{if(U()===p.sessionId)try{Qt(p),clearInterval(B);return}catch{}(T-=1)<=0&&(clearInterval(B),X.notice(v("This window cannot open the change review")))},100);yt=B},ht=p=>p.then(async w=>(await K().catch(()=>{}),w)),q=p=>{let w=o.getSnapshot(),T=w.byId[p];if(T!==void 0)return Rt(T);let B=w.roomsById[p];return B===void 0?p:B.sessionId??B.id},ye=p=>{let w=[...o.getSnapshot().agentsById[p]?.sessions??[]];for(let[T,B]of y)B===p&&!w.includes(T)&&w.push(T);return w},Ze=(p,w)=>ye(p).sort((T,B)=>(w.byId[B]?.updatedAt??0)-(w.byId[T]?.updatedAt??0))[0],at=p=>{let w=o.getSnapshot();return w.byId[p]!==void 0?w.byId[p]:w.roomsById[p]!==void 0?w.roomsById[p]:Object.values(w.byId).find(T=>Rt(T)===p)??Object.values(w.roomsById).find(T=>(T.sessionId??T.id)===p)},tt=Cc(i,{onSlow:()=>{Promise.resolve(e.sessions.refresh?.()).catch($t("refresh sessions"))}});e.effect(()=>()=>tt.end(),"Godbot opening timer");let St=p=>{let w=at(p);tt.begin({target:p,id:w?.id??p,name:w?.name??""})},pt=()=>{tt.end()},vt=qc({list:e.sessions.list,refresh:()=>Promise.resolve(e.sessions.refresh?.()).catch($t("refresh sessions")),open:p=>{t.active()&&($=p,e.uiWorkspace.openSession(p))},current:U,begin:St,done:pt}),At=t.sessionSelection({current:U,waitMs:ua,onEmpty:p=>{if(!t.active())return;let w=o.getSnapshot(),T=p===void 0?void 0:at(p),B=T===void 0?void 0:w.byId[T.id];if(B!==void 0){X.landOn(B.id,{botId:B.id,sessionId:p}).catch($t("recover empty Bot view"));return}let G=T?.id??w.mainBotId;G&&X.landOn(G).catch($t("recover empty Bot view"))}});e.effect(()=>()=>At.dispose(),"Godbot session selection");let $a=700,ju=3e3,zu=15*6e4,fn=new Map,$u=(p,w)=>{fn.get(p)?.stop();let T=Date.now(),B=`new-session:${p}`;tt.begin({target:B,id:p,name:o.getSnapshot().byId[p]?.name??"",note:"new-session"});let G=!1,Z,ne=()=>{},he=()=>{G||(G=!0,ne(),clearTimeout(Z),fn.get(p)?.stop===he&&fn.delete(p),i.getSnapshot().pendingOpen?.target===B&&tt.end())},oe=()=>{if(G)return;let He=o.getSnapshot(),Oe=He.byId[p],dt=U(),Nt=dt!==void 0&&(He.byId[dt]!==void 0?He.byId[dt].id!==p:He.roomsById[dt]!==void 0||He.agentOf[dt]!==void 0);if(Oe===void 0||Nt)return he();let Ct=Rt(Oe);if(Ct!==w){he(),dt!==Ct&&X.openSession(p);return}let Et=Date.now()-T;(He.newSessions?.[p]!=="opening"&&Et>ju||Et>zu)&&(he(),U()===void 0&&X.landOn(p).catch($t("recover Bot view")))},Se=()=>{G||K().catch(()=>{}).finally(()=>{oe(),G||(Z=setTimeout(Se,$a))})};return fn.set(p,{stop:he}),ne=o.subscribe(oe),Z=setTimeout(Se,$a),{stop:he}},Ua=p=>{let w=i.getSnapshot();if(w.details===null)return!1;let T=m.getSnapshot();return In({viewport:T.viewport,sidebarWidth:T.sidebarWidth,pref:u.getSnapshot(),drawer:w.leftDrawer,panel:{view:p??w.view,yielded:w.panelYield===!0}}).panel==="folded"},xo=p=>p.panelYield===!0||Ua("browser"),qa=()=>{let p=o.getSnapshot();if(!t.active()||!p.ready||!p.mainBotId)return;let w=U(),T=t.home(p,w);T&&T!==w&&X.openSession(T),t.openInitialSettings(X)},Fa=()=>{if(o.getSnapshot().ready)qa();else{let p=o.subscribe(()=>{o.getSnapshot().ready&&(p(),qa())})}},X={godbot:t,refreshRoster:()=>O(),holdDraftAttachments:(p,w)=>Yt.sync(p,w),...$r({call:Ee,after:ht,partFor:q,roster:o,ui:i,live:pe,cards:je,heldCards:_e,turnClock:Ge,panelFolded:Ua,locationRoute:t.locationRoute}),openPart:(p,w)=>{let T=o.getSnapshot().byId[p],B=(T===void 0?void 0:ds(T,w)?.head)??w;return At.open(B,vt,()=>ht(Ee("bot-open-part",{botId:p,sessionId:B})))},newPart:async p=>{let w=$u(p,q(p));try{let T=await ht(Ee("bot-new-part",{botId:p}));return T!==!0&&w.stop(),T}catch(T){throw w.stop(),T}},openChanges:async p=>{if(p===null||typeof p!="object"||typeof p.sessionId!="string"||!Number.isInteger(p.seq)||!Number.isInteger(p.turn))return;let w=++Xt;clearInterval(yt);let T=!1;try{T=await Ee("changes-check",{sessionId:p.sessionId,seq:p.seq})===!0}catch{T=!1}if(w!==Xt)return;if(!T){X.notice(v("These changes are no longer available"));return}let B=e.get("workspaceReview");if(B!==void 0){B.set(p);return}if(Qt===void 0){X.notice(v("This window cannot open the change review"));return}Mn(p)},learningAnswer:(p,w)=>ht(Ee("learning-answer",{id:p,approve:w})),isAgentSession:p=>I(p),openSession:p=>{if(i.getSnapshot().workBoard&&X.closeWorkBoard({fromHistory:!!t.locationRoute}),t.locationRoute&&X.closeSettings({fromHistory:!0}),I(p))return X.openAgentSession(p);i.set(w=>w.newChat||w.exchange||w.menu||w.palette||w.groupSearch?{...w,newChat:null,exchange:null,menu:null,palette:null,groupSearch:null}:w),z(!1),At.open(q(p),vt)},openWorkSession:p=>{if(X.closeWorkBoard({fromHistory:!!t.locationRoute}),p.roomId&&p.botId&&p.sessionId&&Number.isSafeInteger(p.turnId)){X.openSession(p.roomId),X.showMemberWork(p.roomId,p.botId,{sessionId:p.sessionId,turn:p.turnId});return}if(p.botId&&p.sessionId)return X.openPart(p.botId,p.sessionId);let w=p.sessionId??q(p.roomId);z(!1),At.open(w,vt)},openAgentSession:p=>{i.set(w=>({...w,newChat:null,exchange:null,menu:null,palette:null,groupSearch:null,details:null,view:"details",renaming:!1,tab:null})),z(!0),At.open(p,vt)},addAgent:async()=>{let p=await ht(Ee("add-agent"));return p?.sessions?.[0]!==void 0&&X.openAgentSession(p.sessions[0]),p},openAgent:p=>{if(o.getSnapshot().agentsById[p]===void 0)return;let T=e.sessions.list.getSnapshot(),B=Ze(p,T);if(B===void 0)return X.newAgentSession(p);X.openAgentSession(B)},newAgentSession:async p=>{if(o.getSnapshot().agentsById[p]!==void 0)return Jc(k,p,async()=>{let T=e.sessions.list.getSnapshot(),B=Ze(p,T),G=x.get(p);G!==void 0&&T.byId[G]!==void 0&&x.delete(p);let Z=Kc(T,B,G);if(Z!==void 0)return X.openAgentSession(Z),Z;let{sessionId:ne}=await ht(Ee("agent-session",{agentId:p,workspaceId:A(B)}));return e.sessions.list.getSnapshot().byId[ne]===void 0&&x.set(p,ne),X.openAgentSession(ne),ne})},archiveAgentSession:async(p,w)=>{await ht(Ee("agent-archive",{agentId:p,sessionId:w}));let T=e.sessions.list.getSnapshot();if(Object.values(T.byId??{}).find(Z=>(Z?.retainedBy?.mainView??0)>0)?.id!==w)return;(o.getSnapshot().agentsById[p]?.sessions??[]).length>0?X.openAgent(p):o.getSnapshot().mainBotId&&X.openSession(o.getSnapshot().mainBotId)},renameAgentSession:(p,w,T)=>ht(Ee("agent-rename",{agentId:p,sessionId:w,title:T})),beginAgentRename:p=>i.set(w=>({...w,renameAgent:p})),endAgentRename:()=>i.set(p=>p.renameAgent?{...p,renameAgent:null}:p),removeAgent:async p=>{let w=ye(p),T=await ht(Ee("remove-agent",{agentId:p})),B=e.sessions.list.getSnapshot(),G=Object.values(B.byId??{}).find(Z=>(Z?.retainedBy?.mainView??0)>0)?.id;return G!==void 0&&w.includes(G)&&o.getSnapshot().mainBotId&&X.openSession(o.getSnapshot().mainBotId),T},landOn:async(p,w,T)=>{if(fn.size>0)return;let B=()=>T===void 0||T===gi(e.sessions.list.getSnapshot());if(B())return At.recover(()=>{if(!t.active()||!B())return;let G=w?o.getSnapshot().byId[w.botId]:void 0;z(!1),vt(G&&Rt(G)!==w.sessionId?Rt(G):q(p))},w?()=>K().catch(()=>{}):void 0)},selectPanel:p=>{e.layout.selectPanel(p)},toggleSidebar:()=>{e.layout.toggleSidebar()},setSidebarPref:p=>{let w=p==="rail"||p==="hidden"?p:"open";d={...d,pref:w,...w==="hidden"?{}:{shown:w}},Do(d),u.set(w)},toggleLeftHidden:()=>{i.set(p=>p.leftDrawer||p.panelYield?{...p,leftDrawer:!1,panelYield:!1}:p),X.setSidebarPref(as(u.getSnapshot(),d.shown))},setSidebarWidth:p=>{d={...d,width:p},Do(d),m.set(w=>w.sidebarWidth===p?w:{...w,sidebarWidth:p})},setLeftDrawer:p=>i.set(w=>w.leftDrawer===p?w:{...w,leftDrawer:p}),setPanelYield:p=>i.set(w=>w.panelYield===p?w:{...w,panelYield:p}),surfaceMode:()=>g.getSnapshot().mode,setSurface:p=>{if(p==="agent")return t.back();p==="bot"&&Fa()},markUnread:p=>E(p,!0),beginVisit:p=>{let w=o.getSnapshot().byId[p]??o.getSnapshot().roomsById[p],T=l[te(p)]??(w?.createdBy&&Number.isFinite(w.createdAt)?w.createdAt:null);i.set(B=>({...B,visits:{...B.visits,[p]:{seen:T,entered:Date.now()}}}))},endVisit:p=>{ee([p]),i.set(w=>{if(!(p in(w.visits??{})))return w;let T={...w.visits};return delete T[p],{...w,visits:T}})},toggleReaction:(p,w,T)=>{let B=s.update(G=>sl(G,p,w,T),i.getSnapshot().reactions);i.set(G=>({...G,reactions:B}))},clearUnread:p=>E(p,!1)};Ve&&Object.assign(X,{openBrowser:p=>{let w=o.getSnapshot().byId[p];w&&(Ve.ensureTabs(w.id),Ve.tabs.getSnapshot()[w.id]?.active==null&&Ve.openTab(w.id),i.set(T=>({...T,details:p,view:"browser",renaming:!1,tab:null,panelYield:xo(T)})))},browserNewTab:p=>{let w=o.getSnapshot().byId[p];if(!w)return null;Ve.ensureTabs(w.id);let T=Ve.openTab(w.id);return i.set(B=>({...B,details:p,view:"browser",renaming:!1,tab:null,panelYield:xo(B)})),T},browserPick:(p,w)=>{let T=o.getSnapshot().byId[p];T&&(Ve.activate(T.id,w),i.set(B=>({...B,details:p,view:"browser",panelYield:xo(B)})))},browserEnsure:p=>Ve.ensureTabs(p),browserCloseTab:(p,w)=>Ve.closeTab(p,w),browserActivate:(p,w)=>Ve.activate(p,w),browserShow:(p,w)=>Ve.show(p,w),browserNavigate:(p,w)=>Ve.navigate(p,w),browserCommand:(p,w)=>Ve.command(p,w),browserFocus:p=>Ve.focus(p),browserTakeover:Pe.views?async p=>{let w=await Ee("browser-takeover",{botId:p});return await Pe.views.hold(p,!0),w}:void 0,browserStop:Pe.views?async p=>{let w=await Ee("browser-stop",{botId:p});return await Pe.views.hold(p,!0),w}:void 0,browserGiveBack:Pe.views?async(p,w={})=>{let T=await Ee("browser-give-back",{botId:p,...w});return await Pe.views.hold(p,!1),T}:void 0,browserImport:typeof Pe.importSources=="function"?{sources:()=>Pe.importSources(),pick:()=>Pe.importPick(),live:(p,w)=>Pe.importLive(p,w),apply:(p,w)=>Pe.importApply(`bot:${p}`,w),cancel:p=>Pe.importCancel(p)}:null}),X.signInEntry=()=>e.slots.entries?.("settings.models.sign-in")?.[0]??null,X.canSignIn=()=>!!X.signInEntry(),X.signIn=()=>i.set(p=>({...p,signIn:(p.signIn??0)+1})),X.closeSignIn=()=>i.set(p=>({...p,signIn:null})),X.accountT=()=>e.get("locale").bind("settings.account"),X.hasPlugins=()=>e.get("pluginNavigation")!==void 0,X.openPlugins=()=>e.get("pluginNavigation")?.openList(),X.speech=()=>e.get("remote.speech")??void 0,X.openHarnessOnboarding=p=>h?.openOnboarding(p),X.voiceSetup=p=>{let w=e.get("pluginNavigation");if(w!==void 0)return{navigate:()=>w.openBundle(Ql)};let T=e.get("remote.speech");return T===void 0||p===void 0?null:{prepare:()=>Zl(T,p)}},X.closingReply=(p,w)=>{try{let T=e.sessions.binding(p);return T===void 0?null:oc(e.uiConversation.binding(T).target("chat").getSnapshot(),w)}catch{return null}},X.seatAccount=p=>i.set(w=>w.accountSeated===p?w:{...w,accountSeated:p}),X.installUpdate=async()=>{let p=await Ee("update-install");H.set(w=>({...w,...p})),ze()},X.installDshUpdate=async()=>{let p=await Ee("dsh-update-install");H.set(w=>({...w,dsh:p})),ze()};let Wa=async(p,w)=>{if(!H.getSnapshot().restartSubmitting){H.set(T=>({...T,restartSubmitting:!0,restartError:void 0}));try{let T=await Ee(p,w);H.set(B=>({...B,restart:T}))}catch(T){H.set(B=>({...B,restartError:T.message}))}finally{H.set(T=>({...T,restartSubmitting:!1})),ze()}}};X.restartDsh=(p="when-idle",w=!1)=>Wa("update-restart",w?{mode:p,interrupt:w}:{mode:p}),X.cancelDshRestart=()=>Wa("update-restart-cancel"),X.openAppUpdates=async p=>{let w=await qe?.status?.();w&&H.set(T=>({...T,app:w})),qo(w?.version,p)&&await qe.open()},X.exportMigrationReadings=()=>Ee("migration-readings"),X.migrationPreviewStatus=p=>Ee("migration-preview-status",void 0,p,{quiet:!0}),X.startMigrationPreview=()=>Ee("migration-preview-start"),X.stopMigrationPreview=()=>Ee("migration-preview-stop"),X.setUpdateMode=async p=>{let w=await Ee("update-settings",{mode:p});H.set(T=>({...T,...w})),ze()},X.checkUpdate=async()=>{let p=await Ee("update-check",{fresh:!0});Ue(p),ze()},X.checkOwnApp=async()=>{await fe?.check?.()},X.installOwnApp=async()=>{await fe?.install?.()},X.openOwnApp=async()=>{await fe?.open?.()};let Uu=Ve?.pages??rt({}),qu=Ve?.tabs??rt({}),Fu=Ve?.holds??rt({}),Dt=Gt();typeof Dt?.computer=="function"&&e.effect(()=>{let p=T=>o.getSnapshot().byId[T]?.name??"a Bot",w=()=>{let T=Re.getSnapshot(),B=ne=>p(ne),G=ne=>Nn(o.getSnapshot().byId[ne]),Z=(T.leases??[]).map(ne=>({botId:ne.botId,name:B(ne.botId),app:ne.kind==="foreground"?v("In the foreground"):ne.appName,label:ne.kind==="foreground"?v("{name} \xB7 foreground",{name:B(ne.botId)}):`${B(ne.botId)} \xB7 ${ne.appName}`,color:G(ne.botId).color,avatar:G(ne.botId).image}));for(let[ne,he]of Object.entries(T.bots??{}))he.waitingFor==="user-idle"&&Z.push({botId:ne,waiting:!0,name:B(ne),app:v("waits for the computer"),label:v("{name} waits for the computer",{name:B(ne)}),color:G(ne).color,avatar:G(ne).image});Dt.computer({rows:Z,labels:{stop:v("Stop"),stopAll:v("Stop all"),letGo:v("Let it continue")}})};return w(),Re.subscribe(w)},"godbot: computer indicator"),typeof Dt?.computerCursor=="function"&&e.effect(()=>{let p=!1,w=B=>new Promise(G=>setTimeout(G,B));return(async()=>{let B=0;for(;!p;){if(o.getSnapshot().computer?.enabled!==!0){await w(2e3);continue}try{let G=await Ee("computer-cursor-wait",{after:B});for(let Z of G?.events??[])Number.isFinite(Z.seq)&&Z.seq>B&&(B=Z.seq),!(Number.isFinite(Z.t)&&Number.isFinite(G?.now)&&G.now-Z.t>3e3)&&Dt.computerCursor({...Z,color:Nn(o.getSnapshot().byId[Z.botId]).color,avatar:Nn(o.getSnapshot().byId[Z.botId]).image})}catch{await w(2e3)}}})(),()=>{p=!0}},"godbot: computer cursor"),typeof Dt?.idleSeconds=="function"&&e.effect(()=>{let w=setInterval(()=>{let T=o.getSnapshot();T.computer?.enabled===!0&&Wc(Re.getSnapshot(),T.computer)&&Promise.resolve(Dt.idleSeconds()).then(B=>{Number.isFinite(B)&&Ee("computer-user-active",{idleSeconds:B}).catch(()=>{})}).catch(()=>{})},2e3);return()=>{clearInterval(w)}},"godbot: computer user active"),typeof Dt?.onComputerAction=="function"&&Dt.onComputerAction(({kind:p,botId:w})=>{p==="stop"?X.computerStop(w):p==="stopall"?X.computerStop(null,!0):p==="letgo"&&X.computerAllowForeground(w)});let Ce=()=>({actions:X,hooks:{roster:o,ui:i,activity:se,work:ie,memoryNews:ke,registry:En,turnClock:Ge,live:pe,computer:Re,cards:je,heldCards:_e,browserPages:Uu,browserTabs:qu,browserHolds:Fu,surface:g,update:H,frame:m,sidebarPref:u,settingsShellHeld:b}}),Wu=typeof e.uiConversation.userText?.register=="function";e.effect(()=>pl(e,{roster:o,actions:X}),"godbot: bot command actions"),e.effect(()=>{let p=Lt(Yl,"settings-shell");return h=Jl(e,{face:Ce,actions:X,ui:i,held:b}),()=>{h?.dispose(),h=null,p()}},"godbot: settings shell");let Gu=p=>({...Ce(),updateQueue:async(w,T)=>await e.sessions.binding(p)?.session?.updateQueue(w,T)??{ok:!1},loadImage:w=>e.uiConversation.imageUrl(p,w)});e.effect(()=>Uc({work:ie,roster:o,shownSession:()=>Object.values(e.sessions.list.getSnapshot().byId??{}).find(p=>(p?.retainedBy?.mainView??0)>0)?.id,openSession:p=>X.openSession(p)}),"godbot: approval notifications");let ko=p=>{let w=e.sessions.binding(p);if(w===void 0)throw new Error(`godbot: unknown session "${p}"`);let T=e.uiConversation.binding(w).target("chat");return{...Ce(),fileMentions:dc(e,p),keyedHooks:{turnSteps:B=>{let G=T.getSnapshot();if(G===void 0)throw new Error("godbot: Chat target is unavailable");return G.nodes.turnDataSource(Number(B),"assistant-step")},turnUsers:B=>T.getSnapshot().nodes.turnDataSource(Number(B),"user"),turnSteering:B=>T.getSnapshot().nodes.turnDataSource(Number(B),"steering"),turnTriggers:B=>T.getSnapshot().nodes.turnDataSource(Number(B),"turn-trigger"),turnTools:B=>T.getSnapshot().nodes.turnDataSource(Number(B),"tool-call"),turnContext:B=>{let G=T.getSnapshot();if(G===void 0)throw new Error("godbot: Chat target is unavailable");return G.nodes.turnDataSource(Number(B),"context")}}}};X.turnFacts=p=>{try{let w=e.sessions.binding(p);if(w===void 0)return{turns:void 0,openTurn:void 0};let T=e.uiConversation.binding(w);return{turns:T.target("chat").getSnapshot()?.timeline?.turns,openTurn:T.openTurn.getSnapshot()}}catch{return{turns:void 0,openTurn:void 0}}},X.watchTurns=(p,w)=>{try{let T=e.sessions.binding(p);if(T===void 0)return()=>{};let B=e.uiConversation.binding(T),G=B.target("chat").subscribe(w),Z=B.openTurn.subscribe(w);return()=>{G(),Z()}}catch{return()=>{}}},X.steerQueued=async p=>{let w=e.sessions.binding(p)?.session;w!==void 0&&await _i(w)==="failed"&&X.reportError(new Error(v("Couldn\u2019t steer the queued messages. Try again.")),"steer-queue")},X.canOpenTerminal=()=>e.get("sidebarRight")!==void 0&&e.get("sidebarRightTabs")?.get("terminal")!==void 0,X.newTerminal=()=>{X.closePanel();try{e.get("sidebarRight")?.openTab("terminal")}catch(p){X.reportError(p,"right-sidebar")}},X.canOpenFiles=()=>e.get("sidebarRight")!==void 0&&e.get("sidebarRightTabs")?.get("files")!==void 0,X.openFiles=()=>{X.closePanel();try{e.get("sidebarRight")?.openTab("files")}catch(p){X.reportError(p,"right-sidebar")}},e.effect(()=>{let p=e.get("sidebarRight");if(!p)return;let w=ro(document),T=zc(oe=>setTimeout(oe,400)),B=()=>{try{p.isExpanded()&&p.toggleExpanded()}catch(oe){X.reportError(oe,"right-sidebar")}},G=new MutationObserver(()=>{let oe=ro(document),Se=oe&&!w;w=oe;let He=Se?jc(i.getSnapshot().details!==null,T.pending):null;He==="close-drawer"?X.closePanel():He==="collapse-column"&&B()});G.observe(document.documentElement,{subtree:!0,attributes:!0,attributeFilter:Dc});let Z=p.mounted.subscribe(()=>T.moved()),ne=i.getSnapshot().details!==null,he=i.subscribe(()=>{let oe=i.getSnapshot().details!==null;oe&&!ne&&_c(ro(document))==="collapse-column"&&B(),ne=oe});return()=>{G.disconnect(),Z(),he()}},"godbot: one right panel");let Je=-100,ge=(p,w,T)=>e.slots.inject(p,()=>e.slots.register({name:p,...w,...w.priority===void 0?{}:{priority:dn(e.slots.entries(p),w)}},T)),Vu=()=>e.slots.inject("conversation.session.header",()=>sc(e.slots,Ce,Pi,Je)),Dn=null,Hu=()=>{let p=e.inject(["inputTriggers"],w=>{w.effect(()=>{let T=w.inputTriggers,B=ne=>{let he=e.sessions.binding(ne);return he===void 0?void 0:T.sessionOf(he.ctx)},G=ne=>B(ne)?.launcher.getSnapshot()===Go,Z=[...Fi({roster:o,sessions:e.sessions,launched:G,iconFor:Ui(o)}).map(ne=>T.registerSource(ne)),t.installSlash(T,o,X,B),T.registerSource(Wi({roster:o,actions:X}))];return Dn={controllerOf:B},()=>{Dn=null;for(let ne of Z)ne()}},"godbot: @ menu")});return()=>p.dispose()};X.canReferenceChat=()=>Dn!==null,X.referenceChat=(p,w)=>{let T=Dn?.controllerOf(p);T===void 0||w===void 0||T.toggleSource(Go,{trigger:"@",query:"",quoted:!1,position:"inline",span:w})};let Ku=()=>{let p=i.getSnapshot().details,w=()=>{let B=i.getSnapshot(),G=m.getSnapshot(),Z=B.details!==null&&p===null;p=B.details;let ne=In({viewport:G.viewport,sidebarWidth:G.sidebarWidth,pref:u.getSnapshot(),drawer:B.leftDrawer===!0,panel:B.details===null?null:{view:B.view,yielded:!1}});B.details===null?B.panelYield&&X.setPanelYield(!1):!B.panelYield&&Z&&ne.panel==="folded"?X.setPanelYield(!0):B.panelYield&&ne.panel==="shown"&&X.setPanelYield(!1),B.leftDrawer===!0&&ne.left!=="drawer"&&X.setLeftDrawer(!1)},T=[i.subscribe(w),m.subscribe(w),u.subscribe(w)];return()=>{for(let B of T)B()}},So=0;X.holdSettingsLook=()=>{if(So>0)return()=>{};let p=()=>{let ne=o.getSnapshot();document.body.dataset.btEffects=Mo(ne.ready?ne.prefs??{}:a)};p();let w=o.getSnapshot(),T=w.ready?w.prefs??{}:a,B=Gn(),G=B[T.theme]??B.deepseek,Z=[o.subscribe(p),...pa.map(([ne,he])=>Lt(_o(ne),`settings-${he}`)),Lt(_o(Po(G,Ao(T.accent)?T.accent:void 0)),"settings-theme")];return()=>{delete document.body.dataset.btEffects;for(let ne of Z)ne()}};let Ju=()=>[()=>(So+=1,()=>{So-=1}),...pa.map(([p,w])=>()=>Lt(p,w)),()=>di(m),()=>Ku(),()=>wo(),()=>ge("sidebar.workspaces",{priority:Je,inject:Ce},Fo),()=>ge("sidebar.brand.mark",{priority:Je},vi),()=>ge("sidebar.brand.name",{priority:Je},yi),()=>ge("sidebar.footer.action",{id:"bot-account",order:-200,inject:Ce},mi),()=>ge("settings.trigger",{priority:Je},ui),()=>ge("settings.launcher",{priority:Je,inject:Ce},bi),()=>ge("shell.overlay",{id:"bot-computer",order:40,inject:Ce},xs),()=>ge("shell.overlay",{id:"bot",order:50,inject:Ce},Rc),()=>ge("shell.overlay",{id:"bot-signin",order:55,inject:Ce},Bs),()=>ge("shell.overlay",{id:"bot-toast",order:60,inject:Ce},ii)],Yu=()=>[...od.map(([p,w])=>()=>Lt(p,w)),yr,()=>yo(),()=>Hu(),Vu,()=>ge("conversation.chat.text-interaction",{key:"quote",priority:Je,locale:"messageQuotes",inject:Ce},Qc),()=>ge("conversation.chat.node",{key:"assistant-step",priority:Je,locale:"chat",inject:ko},Xs),()=>ge("conversation.chat.node",{key:"turn-trigger",priority:Je,locale:"chat",inject:Ce},Zs),()=>ge("conversation.chat.node",{key:"tool-call",priority:Je,locale:"chat",inject:ko},oi),()=>ge("conversation.chat.node",{key:"turn-process",priority:Je,locale:"chat",inject:ko},ei),()=>ge("conversation.chat.node",{key:"turn-error",priority:Je,locale:"chat",inject:Ce},Vi),()=>ge("conversation.chat.turnTail",{id:"bot-turn-separators",order:1e3,inject:Ce},ni),()=>ge("conversation.chat.turnTail",{id:"bot-btw",order:800,priority:Je,inject:Ce},Vs),()=>ge("conversation.chat.turnTail",{id:"bot-learning",order:850,priority:Je,inject:Ce},cl),()=>e.slots.inject("deliverables.file.actions",()=>e.slots.register({name:"deliverables.file.actions",id:"bot-file-save",locale:"chat"},cc)),()=>ge("conversation.chat.node",{key:"question-reply",priority:Je,locale:"chat"},Cs),()=>ge("conversation.chat.node",{key:"compaction",priority:Je,locale:"chat"},bs),()=>ge("conversation.chat.node",{key:"context",priority:Je,locale:"chat",inject:Ce},ti),...Hs(Wu)?[()=>Ks(e.slots,()=>{let p=["user","steering"].map(w=>ge("conversation.chat.node",{key:w,priority:Je,locale:"chat",inject:Ce},Ys));return()=>{for(let w of p)w()}})]:[],...typeof e.uiConversation.userText?.register=="function"?[()=>$c(e.uiConversation.userText,o),()=>ge("conversation.user.text.node",{key:so,inject:Ce},Js)]:[],()=>ge("conversation.input.permission",{priority:Je},an),()=>ge("conversation.input.plan",{priority:Je},an),()=>ge("conversation.input.model",{priority:Je},an),()=>ge("conversation.composer.dock",{id:"activity",order:0,priority:Je},an),()=>ge("conversation.composer.dock",{id:"usage",order:1,priority:Je},an),()=>ge("conversation.composer.dock",{id:"btw",order:2,priority:Je,inject:Ce},Gs),()=>ge("conversation.input.left",{id:"bot-paste",order:-110,inject:Ce},mc),()=>ge("conversation.input.left",{id:"bot-plus",order:-100,inject:Ce},qi),()=>ge("conversation.input.left",{id:"bot-goal",order:-95,inject:Ce},Di),()=>ge("conversation.input.right",{id:"bot-voice",order:100,inject:Ce},$i),()=>ge("conversation.composer",{priority:Je,select:p=>p.pendingInteraction?.kind==="question"?p.pendingInteraction:null},ms),()=>ge("conversation.input.dock",{id:"bot-paste",order:-130,inject:Ce},gc),()=>ge("conversation.input.dock",{id:"bot-members",order:-120,inject:Ce},Xi),()=>ge("conversation.input.dock",{id:"bot-model",order:-110,inject:Ce},Os),()=>ge("conversation.input.dock",{id:"bot-question",order:-100,inject:Ce},fs),()=>ge("conversation.input.dock",{id:"bot-view",order:-95,inject:Ce},Ns),()=>ge("conversation.input.dock",{id:"bot-secret",order:-90,inject:Ce},Ts),()=>ge("conversation.input.dock",{id:"bot-connector",order:-89,inject:Ce},qs),()=>ge("conversation.input.dock",{id:"bot-mail",order:-88,inject:Ce},Fs),()=>ge("conversation.input.dock",{id:"bot-handoff",order:-85,inject:Ce},hs),()=>ge("conversation.input.dock",{id:"bot-computer-handoff",order:-84,inject:Ce},ws),()=>ge("conversation.input.dock",{id:"bot-computer-app",order:-83,inject:Ce},ys),()=>ge("conversation.input.dock",{id:"bot-learning",order:850,priority:Je,inject:Ce},dl),()=>ge("conversation.input.dock",{id:"queue",order:20,priority:Je,inject:Gu},bl)];e.effect(()=>Lt(ls+hi,"return"),"godbot: return styles"),e.effect(()=>Lt(ks,"computer"),"godbot: computer styles"),ge("sidebar.footer.action",{id:"bot-return",order:-300,inject:Ce},fi),e.effect(()=>{let p,w=()=>{let G=e.sessions.list.getSnapshot(),Z=Object.values(G.byId??{}).find(Et=>(Et?.retainedBy?.mainView??0)>0)?.id,ne=I(Z);if(z(ne),ne&&W(),At.observe(Z),Z===p)return;let he=p;p=Z,o.getSnapshot().exchangeTurns[Z]?.length&&K().catch($t("refresh conversation visibility"));let oe=$!==null&&Z===$;if(Z!==void 0&&($=null),oe||Z===void 0||g.getSnapshot().mode!=="bot")return;let Se=he!==void 0?N(he):void 0;if(Se===void 0)return;let He=o.getSnapshot();if(He.byId[Z]!==void 0||He.roomsById[Z]!==void 0||N(Z)!==void 0)return;let Oe=G.byId[Z];if(Oe?.origin==="subagent")return;let dt=Oe?.parentId??Oe?.parentSessionId,Nt=dt!==void 0&&N(dt)===Se;if(Oe?.blank!==!0&&!Nt)return;y.set(Z,Se),z(!0),Ee("agent-adopt",{agentId:Se,sessionId:Z}).then(()=>K()).catch(Et=>{y.delete(Z),console.warn("[Godbot] agent-adopt",Et),w(),X.reportError(Et,"agent-adopt")});let Ct=A(Z);G.byId[he]?.blank===!0&&Ct!==void 0&&A(he)!==Ct&&Ee("agent-archive",{agentId:Se,sessionId:he}).then(()=>K()).catch(()=>{})},T=e.sessions.list.subscribe(w),B=o.subscribe(w);return w(),()=>{T(),B()}},"godbot: agent surface"),e.effect(()=>{let p=zl({shell:Ju,conversation:Yu},{onError:(ne,he)=>X.reportError(new Error(v("Bot mode could not be set up here: {error}",{error:he?.message??String(he)})),"surface")}),w=0,T=0,B=()=>{if(!ea(g.getSnapshot()).shell)return;let ne=!1,he=!0;try{ne=e.slots.entries("sidebar.workspaces").some(oe=>oe.component===Fo),he=e.slots.spec?.("sidebar.workspaces")!==void 0}catch{he=!1}if(!ne){if(!he){T<20&&(T+=1,w=setTimeout(B,250));return}T>=3||(T+=1,console.warn("[Godbot] sidebar entry missing after shell mount; remounting"),p.remount("shell"),w=setTimeout(B,250))}},G=()=>{p.reconcile(ea(g.getSnapshot())),clearTimeout(w),T=0,w=setTimeout(B,250)};G(),g.getSnapshot().mode==="bot"&&Fa();let Z=g.subscribe(G);return()=>{Z(),clearTimeout(w),p.dispose()}},"godbot: surface")}var Cb=new Set(["usage","stats","cost","context","config"]);function ba(e){if(typeof e!="string")return;let t=e.trim().replace(/^\//u,"");return Cb.has(t)?t:void 0}function io(e,t){return(e==="claude"||e==="local-claude-code")&&!!ba(t)}var Eb=new Map([["local-claude-code","claude"],["local-codex-cli","codex"],["local-antigravity","antigravity"]]);function sd(e,t,n,a){if(typeof e!="string")return;let o=/^\/([\w-]+)$/u.exec(e.trim())?.[1];if(!o)return;let r=/^godbot-slash:([^:]+):/u.exec(t?.rpcId??"")?.[1];if(r&&n&&r!==n)return;let s=Eb.get(r??n??a);if(s&&io(s,o))return{agent:s,command:o}}function Tb(e){return(e?.model??e?.appliedModel)?.split("/")[0]}function id(e,t,n,a,o){if(!e||t.status!=="settled")return;let r=t.finalNode?.seq,s;for(let i of[n,a,o])for(let d of i)d.kind==="context"&&d.source?.kind!=="bot"&&d.source?.kind!=="schedule"||d.seq<r&&(!s||d.seq>s.seq)&&(s=d);if(s?.source?.kind!=="user"||s.content?.length!==1||s.content[0].type!=="text")return;let c=t.finalNode?.requestConfig?.provider??t.finalNode?.providerMetadata?.provider,l=sd(s.content[0].text,s.source,c,Tb(e));return l&&{...l,seq:r,messageId:t.finalNode?.messageId}}function ld(e,t){if(!t)return e;let n,a,o;return e.map(r=>{if(r.kind==="user")a=r.turn,n=!r.images&&!r.via&&sd(r.text,void 0,"local-claude-code"),o=void 0;else if(r.kind==="bot"&&n&&Number.isInteger(a)&&r.turn===a){if(((n.command==="context"?/^## Context Usage\s/u.test(r.text)&&/\*\*Model:\*\*\s+claude-/u.test(r.text):/^You are currently using your subscription to power your Claude Code usage\b/iu.test(r.text))||n.command==="config"&&/^Usage: \/config key=value/mu.test(r.text))&&(o={...n,seq:r.seq,partId:r.sessionId}),o&&Number.isInteger(r.seq)&&r.seq===o.seq)return{...r,nativeReport:o}}else r.kind!=="bot"&&(n=void 0);return r})}function cd(e,t,n){if(!Number.isInteger(t)||!Array.isArray(e))return;let a=e.findLast(r=>r.type==="event"&&r.event.seq===t);if(a?.event.type!=="assistant/message")return;let o=a.event.data?.message;return n&&o?.id!==n||o?.source?.provider!=="local-claude-code"?null:o.source.replayState?.response?.godbotClaudeSessionUsage}var lt=Ie(Be(),1);var lo=String.raw`\d+(?:\.\d+)?`,gd=String.raw`Current\s+(?:session|week|day|month|hour)(?:\s*\([^()\n]{1,100}\))?`,Ib=new RegExp(String.raw`\b(?=${gd}\s*:?\s*${lo}%\s+used\b)`,"giu"),dd=new RegExp(String.raw`^(${gd})\s*:?\s*(${lo})%\s+used\b(.*)$`,"iu"),ga=/^what['’]s contributing to your usage\?/iu,md=String.raw`Last\s+\d+\s*(?:hours?|days?|weeks?|months?|[hdwm])\b`,Ab=new RegExp(String.raw`\b(?=${md}\s*[·:])`,"giu"),Rb=new RegExp(String.raw`^(${md})(?:\s*[·:]\s*(.*))?$`,"iu"),Lb=new RegExp(String.raw`(?:^|\s)(${lo})%\s+(?=[\p{L}/])`,"gu"),fd=new RegExp(String.raw`^(.+?)\s+(${lo})%$`,"u"),ud=/^You are currently using (?:your subscription|an? API key|API credits)\b/iu,Ob={skills:"Skills",subagents:"Subagents",plugins:"Plugins",sessions:"Sessions"};function pd(e,t,n,a=!1){let o=[...e.matchAll(Lb)];if(a||o.splice(1),!o.length){n.push(e);return}let r=e.slice(0,o[0].index).trim();r&&n.push(r);for(let s=0;s<o.length;s++){let c=o[s],l=e.slice(c.index+c[0].length,o[s+1]?.index).trim(),[i,...d]=l.split(/\s+·\s+/u);t.recommendations.push({percent:Number(c[1]),label:i,detail:d.join(" \xB7 ")})}}function bd(e,t,n){for(let a of e.split(/(?<=%)\s*,\s*/u).map(o=>o.trim()).filter(Boolean)){let o=fd.exec(a);o?t.items.push({label:o[1],percent:Number(o[2])}):/^\+\d+\s+more\b/iu.test(a)?t.more=a:n.push(a)}}function hd(e){if(typeof e!="string"||!e.trim())return null;let n=e.trim().replace(/^<local-command-stdout>([\s\S]*)<\/local-command-stdout>$/u,"$1").replace(/\x1b\[[0-9;]*m/gu,"").trim().replace(Ib,`
`).replace(Ab,`
`).replace(/\b(?=What['’]s contributing to your usage\?|Approximate\s*·|Top (?:skills|subagents|plugins|sessions):)/giu,`
`).split(/\r?\n/u).map(s=>s.trim()).filter(Boolean);if(!n.length||!(ud.test(n[0])||dd.test(n[0])||ga.test(n[0])))return null;let a={raw:e,headline:"",quota:[],notes:[],periods:[],unparsed:[]},o,r;for(let s of n){let c=dd.exec(s),l=Rb.exec(s),i=/^Top (skills|subagents|plugins|sessions):\s*(.*)$/iu.exec(s);if(c&&!o){let d=c[3].replace(/^\s*[·,;—-]?\s*/u,""),u=/^resets\b/iu.test(d)?d.replace(/^resets/iu,"Resets"):"";a.quota.push({label:c[1],percent:Number(c[2]),reset:u}),d&&!u&&a.unparsed.push(d)}else if(ud.test(s)&&!o&&!a.headline)a.headline=s;else if(ga.test(s)){let d=s.replace(ga,"").trim();d&&a.notes.push(d)}else if(/^Approximate\b/iu.test(s)&&!o)a.notes.push(s);else if(l){let d=l[2]??"",u=d.search(/(?:^|\s)\d+(?:\.\d+)?%\s+(?=[\p{L}/])/u);o={label:l[1],totals:(u<0?d:d.slice(0,u)).trim(),recommendations:[],tables:[]},a.periods.push(o),r=void 0,u>=0&&pd(d.slice(u).trim(),o,a.unparsed,!0)}else i&&o?(r={label:Ob[i[1].toLowerCase()],items:[]},o.tables.push(r),bd(i[2],r,a.unparsed)):o&&/^Top [^:]+:/iu.test(s)?(r=void 0,a.unparsed.push(s)):o&&r&&(fd.test(s)||/^\+\d+ more$/iu.test(s))?bd(s,r,a.unparsed):o&&/^\d+(?:\.\d+)?%\s/u.test(s)?pd(s,o,a.unparsed):!o&&/^resets\b/iu.test(s)&&a.quota.length&&!a.quota.at(-1).reset?a.quota.at(-1).reset=s:a.unparsed.push(s)}return a.quota.length||a.periods.length?a:null}var de=Ie(Be(),1);var vd=`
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
`;var we=Ie(Be(),1),Jt=new Intl.NumberFormat(void 0,{maximumFractionDigits:0}),Bb=new Intl.NumberFormat("en-US",{notation:"compact",maximumFractionDigits:1}),wd=new Intl.NumberFormat("en-US",{style:"currency",currency:"USD",maximumFractionDigits:6}),Pb=[["messages","Messages"],["sessions","Sessions"],["toolCalls","Tool calls"]],co=[["inputTokens","Input"],["outputTokens","Output"],["cacheReadTokens","Cache read"],["cacheCreationTokens","Cache write"]],yd={missing:"\u8FD9\u53F0\u673A\u5668\u4E0A\u8FD8\u6CA1\u6709 Claude Code \u7684 Stats \u7F13\u5B58\u3002",unsupported:"\u5F53\u524D\u7248\u672C\u7684 Claude Code \u7EDF\u8BA1\u7F13\u5B58\u683C\u5F0F\u6682\u4E0D\u652F\u6301\u3002",empty:"Claude Code \u7684\u7EDF\u8BA1\u7F13\u5B58\u4E2D\u8FD8\u6CA1\u6709\u6D3B\u52A8\u8BB0\u5F55\u3002",unreadable:"\u6682\u65F6\u65E0\u6CD5\u8BFB\u53D6\u8FD9\u53F0\u673A\u5668\u4E0A\u7684 Claude Code \u7EDF\u8BA1\u3002"};function ma({title:e,rows:t,rowKey:n,rowLabel:a,columns:o}){let r=o.filter(([s])=>t.some(c=>Number.isFinite(c[s])));return!t.length||!r.length?null:(0,we.createElement)("section",{className:"gb-stats-table-section"},(0,we.createElement)("h4",null,e),(0,we.createElement)("div",{className:"gb-stats-table-scroll",role:"region","aria-label":e,tabIndex:0},(0,we.createElement)("table",{className:"gb-stats-table","aria-label":e,"data-stats-models":n==="name"||void 0},(0,we.createElement)("thead",null,(0,we.createElement)("tr",null,(0,we.createElement)("th",{scope:"col"},a),r.map(([s,c])=>(0,we.createElement)("th",{key:s,scope:"col"},c)))),(0,we.createElement)("tbody",null,t.map(s=>(0,we.createElement)("tr",{key:s[n]},(0,we.createElement)("th",{scope:"row"},s[n]),r.map(([c,l])=>(0,we.createElement)("td",{key:c,"data-label":l},Number.isFinite(s[c])?(c==="costUsd"?wd:Jt).format(s[c]):"\u2014"))))))))}function fa(e){let t=Math.floor(e/6e4);if(e<1e3)return e+" ms";if(t<1)return e/1e3+" s";let n=Math.floor(e/1e3)%60;return t<60?t+"m "+n+"s":Math.floor(t/60)+"h "+t%60+"m"}function xd({metrics:e}){let t=e.filter(([,n])=>n!=null);return t.length?(0,we.createElement)("dl",{className:"gb-stats-metrics"},t.map(([n,a])=>(0,we.createElement)("div",{key:n},(0,we.createElement)("dt",null,n),(0,we.createElement)("dd",null,a)))):null}function kd({session:e}){let t=[["API time",Number.isFinite(e.apiDurationMs)?fa(e.apiDurationMs):null],["Session time",Number.isFinite(e.durationMs)?fa(e.durationMs):null],["Lines added",Number.isFinite(e.linesAdded)?"+"+Jt.format(e.linesAdded):null],["Lines removed",Number.isFinite(e.linesRemoved)?"\u2212"+Jt.format(e.linesRemoved):null],["API-equivalent cost",Number.isFinite(e.totalCostUsd)?wd.format(e.totalCostUsd):null]];return(0,we.createElement)("details",{className:"gb-usage-session"},(0,we.createElement)("summary",null,"Session"),(0,we.createElement)(xd,{metrics:t}),(0,we.createElement)(ma,{title:"Model usage \xB7 this session",rows:e.models??[],rowKey:"name",rowLabel:"Model",columns:[...co,["costUsd","USD"]]}))}function Mb({data:e}){let[t,n]=(0,we.useState)(7),a=Date.parse(e.asOf+"T00:00:00Z")-(t-1)*864e5,o=new Date(a).toISOString().slice(0,10),r=e.daily.filter(i=>i.date<=e.asOf&&(t===0||i.date>=o)).sort((i,d)=>d.date.localeCompare(i.date)),c=e.models.length>0&&e.models.every(i=>co.every(([d])=>Number.isFinite(i[d])))?e.models.reduce((i,d)=>co.reduce((u,[m])=>u+d[m],i),0):null,l=[["Total tokens \xB7 incl. cache",Number.isSafeInteger(c)?(0,we.createElement)("abbr",{title:Jt.format(c)},Bb.format(c)):null],["Total sessions",Number.isFinite(e.totals.sessions)?Jt.format(e.totals.sessions):null],["Total messages",Number.isFinite(e.totals.messages)?Jt.format(e.totals.messages):null],["First session",e.firstSessionDate],["Longest session",[Number.isFinite(e.longest?.durationMs)?fa(e.longest.durationMs):"",Number.isFinite(e.longest?.messages)?Jt.format(e.longest.messages)+" messages":""].filter(Boolean).join(" \xB7 ")||null]];return(0,we.createElement)("div",{className:"gb-stats-content"},(0,we.createElement)("p",{className:"gb-usage-note"},"\u672C\u673A Claude Code \u7F13\u5B58 \xB7 \u7EDF\u8BA1\u622A\u81F3 ",(0,we.createElement)("time",{dateTime:e.asOf},e.asOf)),(0,we.createElement)(xd,{metrics:l}),e.daily.length>0&&(0,we.createElement)("div",{className:"gb-stats-activity"},(0,we.createElement)("div",{role:"group","aria-label":"Daily activity period",className:"gb-usage-periods"},[[7,"Last 7d"],[30,"Last 30d"],[0,"All time"]].map(([i,d])=>(0,we.createElement)("button",{type:"button",key:i,"aria-pressed":i===t,onClick:()=>n(i)},d))),r.length?(0,we.createElement)(ma,{title:"Daily activity",rows:r,rowKey:"date",rowLabel:"Date",columns:Pb}):(0,we.createElement)("p",{className:"gb-usage-note"},"\u6240\u9009\u65F6\u6BB5\u6CA1\u6709\u8BB0\u5F55\u3002")),(0,we.createElement)(ma,{title:"Model tokens \xB7 all time",rows:e.models,rowKey:"name",rowLabel:"Model",columns:co}))}function Sd({loadStats:e}){let t=(0,we.useRef)(e);t.current=e;let[n,a]=(0,we.useState)(null),[o,r]=(0,we.useState)(0);return(0,we.useEffect)(()=>{let s=!0;return a(null),Promise.resolve().then(()=>t.current()).then(c=>{s&&a(c??{available:!1,reason:"unreadable"})},()=>{s&&a({available:!1,reason:"unreadable"})}),()=>{s=!1}},[o]),n?n.available?(0,we.createElement)(Mb,{data:n}):(0,we.createElement)("div",{className:"gb-stats-error",role:"status"},(0,we.createElement)("p",{className:"gb-usage-note"},yd[n.reason]??yd.unreadable),(0,we.createElement)("button",{type:"button",onClick:()=>r(s=>s+1)},"\u91CD\u65B0\u8BFB\u53D6")):(0,we.createElement)("p",{className:"gb-usage-note",role:"status"},"\u6B63\u5728\u8BFB\u53D6\u672C\u673A\u6D3B\u52A8\u7EDF\u8BA1\u2026")}function Db({label:e,percent:t,reset:n}){return(0,de.createElement)("div",{className:"gb-usage-quota"},(0,de.createElement)("div",{className:"gb-usage-limit"},(0,de.createElement)("strong",null,e),(0,de.createElement)("span",{className:"gb-usage-value"},`${t}% used`)),(0,de.createElement)("meter",{min:0,max:100,value:t,"aria-label":e,"aria-valuetext":`${t}% used`,style:{"--cu-used":Math.max(0,Math.min(100,t))+"%"}}),n&&(0,de.createElement)("div",{className:"gb-usage-reset"},n))}function _b({label:e,items:t,more:n}){return(0,de.createElement)("table",{className:"gb-usage-table","aria-label":e},(0,de.createElement)("thead",null,(0,de.createElement)("tr",null,(0,de.createElement)("th",{scope:"col"},e),(0,de.createElement)("th",{scope:"col"},"% of usage"))),(0,de.createElement)("tbody",null,...t.map((a,o)=>(0,de.createElement)("tr",{key:o},(0,de.createElement)("td",null,a.label),(0,de.createElement)("td",null,`${a.percent}%`))),n&&(0,de.createElement)("tr",null,(0,de.createElement)("td",{colSpan:2,className:"gb-usage-more"},n))))}function Nd({id:e,title:t,labels:n,active:a,onSelect:o,className:r}){function s(c,l){let i;if(c.key==="ArrowLeft")i=(l-1+n.length)%n.length;else if(c.key==="ArrowRight")i=(l+1)%n.length;else if(c.key==="Home")i=0;else if(c.key==="End")i=n.length-1;else return;c.preventDefault(),c.stopPropagation(),o(i),c.currentTarget.parentElement.querySelectorAll('[role="tab"]')[i].focus()}return(0,de.createElement)("div",{className:r,role:"tablist","aria-label":t},n.map((c,l)=>(0,de.createElement)("button",{type:"button",role:"tab",key:c,id:e+"-tab-"+l,"aria-selected":l===a,"aria-controls":e+"-panel-"+l,tabIndex:l===a?0:-1,onClick:()=>o(l),onKeyDown:i=>s(i,l)},c)))}function jb({periods:e,notes:t}){let n=(0,de.useId)(),[a,o]=(0,de.useState)(0),r=Math.min(a,e.length-1),s=e[r];return(0,de.createElement)("section",{className:"gb-usage-breakdown","aria-labelledby":n+"-heading"},(0,de.createElement)("h4",{id:n+"-heading"},"What's contributing to your usage?"),t.map((c,l)=>(0,de.createElement)("p",{className:"gb-usage-note",key:l},c)),(0,de.createElement)(Nd,{id:n,title:"Usage period",labels:e.map(c=>c.label),active:r,onSelect:o,className:"gb-usage-periods"}),e.map((c,l)=>(0,de.createElement)("div",{role:"tabpanel",key:c.label,id:n+"-panel-"+l,"aria-labelledby":n+"-tab-"+l,className:"gb-usage-period",hidden:l!==r,tabIndex:0},l===r&&[s.totals&&(0,de.createElement)("p",{className:"gb-usage-totals",key:"totals"},s.totals),s.recommendations.length>0&&(0,de.createElement)("ul",{className:"gb-usage-advice",key:"advice"},s.recommendations.map((i,d)=>(0,de.createElement)("li",{key:d},(0,de.createElement)("span",{className:"gb-usage-share"},`${i.percent}%`),(0,de.createElement)("span",null,i.label,i.detail&&(0,de.createElement)("span",{className:"gb-usage-detail"}," \xB7 ",i.detail))))),...s.tables.map((i,d)=>(0,de.createElement)(_b,{key:"table-"+d,...i}))])))}function zb({usage:e,sessionUsage:t}){return(0,de.createElement)("div",null,e.headline&&(0,de.createElement)("p",{className:"gb-usage-note"},e.headline),e.quota.length>0&&(0,de.createElement)("div",{className:"gb-usage-quotas"},e.quota.map((n,a)=>(0,de.createElement)(Db,{...n,key:a}))),e.periods.length>0?(0,de.createElement)(jb,{periods:e.periods,notes:e.notes}):e.notes.map((n,a)=>(0,de.createElement)("p",{className:"gb-usage-note",key:a},n)),t&&(0,de.createElement)(kd,{session:t}),(0,de.createElement)("details",{className:"gb-usage-source"},(0,de.createElement)("summary",null,"\u67E5\u770B CLI \u539F\u6587"),(0,de.createElement)("pre",null,e.raw)))}function Cd({usage:e,loadStats:t,initialTab:n="usage",sessionUsage:a,rawOutput:o,elementRef:r}){let s=(0,de.useId)(),[c,l]=(0,de.useState)(n),i=[...e||o?["Usage"]:[],...t?["Stats"]:[]],d=Math.max(0,i.findIndex(u=>u.toLowerCase()===c));return i.length?(0,de.createElement)("section",{ref:r,className:"gb-claude-usage","aria-label":"Claude Code "+i[d],"data-native-command":n==="stats"?"claude-stats":"claude-usage"},(0,de.createElement)("style",null,vd),i.length>1?(0,de.createElement)(Nd,{id:s,title:"Claude Code reports",labels:i,active:d,onSelect:u=>l(i[u].toLowerCase()),className:"gb-usage-nav"}):(0,de.createElement)("header",{className:"gb-usage-heading"},(0,de.createElement)("h3",null,i[0])),i.map((u,m)=>(0,de.createElement)("div",{hidden:m!==d,key:u,...i.length>1?{role:"tabpanel",id:s+"-panel-"+m,"aria-labelledby":s+"-tab-"+m}:{}},d===m&&(u==="Stats"?(0,de.createElement)(Sd,{loadStats:t}):e?(0,de.createElement)(zb,{usage:e,sessionUsage:a}):(0,de.createElement)("pre",{className:"gb-usage-verbatim"},o))))):null}var $b={code:{copyLabel:"\u590D\u5236",copiedLabel:"\u5DF2\u590D\u5236"},footnotes:"\u811A\u6CE8"},Ub=`
.gb-cli-report{box-sizing:border-box;width:100%;min-width:0;padding:14px 16px;border:.5px solid var(--bt-line-2,#85859055);border-radius:12px;background:var(--bt-tag-bg,transparent);color:inherit;overflow-wrap:anywhere}
.gb-cli-report header{font:600 13px/1.5 ui-monospace,monospace;margin-bottom:8px}
.gb-cli-report pre{white-space:pre-wrap;font:13px/1.55 ui-monospace,monospace;overflow-wrap:anywhere;max-width:100%;margin:0}
.gb-cli-report [data-markdown-variant]{max-width:100%;overflow:auto}
.gb-cli-report table{font-variant-numeric:tabular-nums}
.gb-cli-report details{font-size:12px;margin-top:12px}
.gb-cli-report summary{cursor:pointer}
`;function qb(e,t,n,a,o){let r=(0,lt.useRef)(t);r.current=t;let[s,c]=(0,lt.useState)(null),l=a&&e===void 0&&!!t&&!!n;return(0,lt.useEffect)(()=>{if(!l)return;let i=!0,d=()=>r.current().then(m=>{i&&c({key:n,value:m})}).catch(()=>{}),u;return o.current&&globalThis.IntersectionObserver?(u=new IntersectionObserver(m=>{!i||!m.some(g=>g.isIntersecting)||(u.disconnect(),d())}),u.observe(o.current)):d(),()=>{i=!1,u?.disconnect()}},[n,l,o]),e===void 0&&s&&s.key===n?s.value:e}function Ed({agent:e,command:t,text:n,loadStats:a,sessionUsage:o,loadSession:r,receiptKey:s}){let c=(0,lt.useRef)(null),l=ba(t),i=(0,lt.useMemo)(()=>["usage","stats","cost"].includes(l)&&hd(n),[l,n]),d=qb(o,r,s,!!i,c);if(!io(e,t))return null;if(i||l==="stats"&&a)return(0,lt.createElement)(Cd,{usage:i,loadStats:a,sessionUsage:d,rawOutput:n,elementRef:c,initialTab:l==="stats"?"stats":"usage"});let u=l==="context"&&/^#{1,3}\s/mu.test(n);return(0,lt.createElement)("section",{className:"gb-cli-report","data-native-command":"claude-"+l,"aria-label":"Claude Code /"+l},(0,lt.createElement)("style",null,Ub),(0,lt.createElement)("header",null,"Claude Code /"+l),u?(0,lt.createElement)(ar,{text:n,labels:$b,variant:"compact"}):(0,lt.createElement)("pre",null,n),u&&(0,lt.createElement)("details",null,(0,lt.createElement)("summary",null,"\u67E5\u770B\u539F\u59CB\u8F93\u51FA"),(0,lt.createElement)("pre",null,n)))}var nt=Ie(Be(),1);function Td({initial:e,submit:t,close:n}){let[a,o]=(0,nt.useState)(e?.name??""),[r,s]=(0,nt.useState)(e?.command??""),[c,l]=(0,nt.useState)((e?.args??[]).join(" ")),[i,d]=(0,nt.useState)(""),u=()=>{let m={name:a,command:r,args:c.split(/\s+/).filter(Boolean)};t(m).then(()=>n()).catch(g=>d(g?.message??String(g)))};return(0,nt.createElement)("div",{className:"bt-set-form"},(0,nt.createElement)("label",{className:"bt-set-field"},(0,nt.createElement)("span",null,v("Name")),(0,nt.createElement)("input",{className:"bt-input",value:a,autoFocus:!0,onChange:m=>o(m.target.value)})),(0,nt.createElement)("div",{className:"bt-set-form-row"},(0,nt.createElement)("label",{className:"bt-set-field"},(0,nt.createElement)("span",null,v("Command")),(0,nt.createElement)("input",{className:"bt-input bt-la-code-input",value:r,placeholder:"my-agent",spellCheck:!1,onChange:m=>s(m.target.value)})),(0,nt.createElement)("label",{className:"bt-set-field"},(0,nt.createElement)("span",null,v("Arguments")),(0,nt.createElement)("input",{className:"bt-input bt-la-code-input",value:c,placeholder:"acp",spellCheck:!1,onChange:m=>l(m.target.value)}))),i?(0,nt.createElement)("div",{className:"bt-error",role:"alert"},i):null,(0,nt.createElement)("div",{className:"bt-set-actions bt-set-form-foot"},(0,nt.createElement)("button",{type:"button",className:"bt-soft bt-soft-sm",onClick:n},v("Cancel")),(0,nt.createElement)("button",{type:"button",className:"bt-send bt-soft-sm",onClick:u},v("Save"))))}var Te=Ie(Be(),1);var Fb=["antigravity","claude","codex"],un="godbot:sandbox-settings-changed";function Wb(e){let[t,n]=(0,Te.useState)(null),[a,o]=(0,Te.useState)("");return(0,Te.useEffect)(()=>{let r=0;async function s(){let c=++r;try{let l=await e.dispatch({action:"provider-accounts"});c===r&&(n(l),o(""))}catch(l){c===r&&o(l.message)}}return s(),window.addEventListener(un,s),()=>{r++,window.removeEventListener(un,s)}},[e]),{catalog:t,error:a}}function ha(e,t){return e?.providers.find(n=>n.kind===t)}function Gb(e,t,n){return ha(e,t)?.accounts.find(a=>a.id===n&&a.available)?.workspaces??[]}function Vb({catalog:e,kind:t,accountId:n,onAccount:a,cwd:o,onCwd:r,disabled:s,requireChoice:c=!1}){if(!e?.enabled&&!n)return null;let l=ha(e,t);if(!l&&!n)return null;let i=l?.accounts.filter(g=>!g.removed&&g.available||g.id===n)??[],d=i.find(g=>g.id===n),u=d?.workspaces??[];function m(g){let b=g.target.value;a(b);let h=i.find(f=>f.id===b)?.workspaces??[];b&&!h.some(f=>f.hostPath===o)&&r(h[0]?.hostPath??"")}return(0,Te.createElement)("div",{className:"gb-sandbox-fields"},(0,Te.createElement)("label",{className:"gb-field"},(0,Te.createElement)("span",null,"\u8FD0\u884C\u8D26\u53F7"),(0,Te.createElement)("select",{name:"accountProfileId",value:c?"__choose__":n,onChange:m,disabled:s},c&&(0,Te.createElement)("option",{value:"__choose__",disabled:!0},"\u8BF7\u9009\u62E9\u8FD0\u884C\u8D26\u53F7"),!i.some(g=>g.id===null)&&(0,Te.createElement)("option",{value:""},"\u672C\u673A\u9ED8\u8BA4"),n&&!d&&(0,Te.createElement)("option",{value:n},n+"\uFF08\u5F53\u524D\u4E0D\u53EF\u7528\uFF09"),i.map(g=>(0,Te.createElement)("option",{key:g.id??"local",value:g.id??"",disabled:!g.available},(g.name||(g.local?"\u672C\u673A\u9ED8\u8BA4":g.slotName))+(g.removed?"\uFF08\u5DF2\u79FB\u51FA\uFF09":g.id===l.defaultAccountId?"\uFF08\u9996\u9009\uFF09":""))))),n&&(0,Te.createElement)("label",{className:"gb-field"},(0,Te.createElement)("span",null,"\u5BBF\u4E3B\u5171\u4EAB\u76EE\u5F55"),(0,Te.createElement)("select",{name:"sandboxCwd",value:o,onChange:g=>r(g.target.value),disabled:s||!d?.available},!u.some(g=>g.hostPath===o)&&(0,Te.createElement)("option",{value:o},o||"\u8BF7\u9009\u62E9\u76EE\u5F55"),u.map(g=>(0,Te.createElement)("option",{key:g.hostPath,value:g.hostPath},g.hostPath+(g.readOnly?"\uFF08\u53EA\u8BFB\uFF09":"\uFF08\u8BFB\u5199\uFF09"))))),n&&!e?.enabled&&(0,Te.createElement)("p",{role:"status"},"\u8BF7\u5728\u8BBE\u7F6E \u2192 \u6C99\u7BB1\u542F\u7528\u591A\u8D26\u53F7\u540E\u4F7F\u7528\u6B64\u8D26\u53F7\u3002"))}function Id({client:e,subject:t,kind:n,fullTeam:a=!1,disabled:o,onSave:r}){let{catalog:s,error:c}=Wb(e),l=t.accountProfileId||"",i=(a?t.workDir:t.cwd)||"",[d,u]=(0,Te.useState)(l),[m,g]=(0,Te.useState)(i),[b,h]=(0,Te.useState)(n??""),[f,y]=(0,Te.useState)(!1),[x,k]=(0,Te.useState)(!1),[I,N]=(0,Te.useState)("");if((0,Te.useEffect)(()=>{u(l),g(i),h(n??""),k(!1),N("")},[t.id,l,i,n]),!s?.enabled&&!l)return c?(0,Te.createElement)("p",{role:"alert",className:"gb-error"},c):null;let P=d!==l||!!(d&&m!==i)||!!(b&&b!==n);function A(z){let W=z.target.value,te=ha(s,W),ee=W===n?l:te?.defaultAccountId??"";k(W!==n&&te?.defaultAvailable===!1),h(W),u(ee),g(W===n?i:Gb(s,W,ee)[0]?.hostPath||"")}async function $(){y(!0),N("");try{await r({accountProfileId:d||null,...d&&m?{cwd:m}:{},...a&&b?{kind:b}:{}})}catch(z){N(z.message)}finally{y(!1)}}return(0,Te.createElement)("section",{className:"gb-sandbox-binding","aria-label":"\u8FD0\u884C\u73AF\u5883"},(0,Te.createElement)("h3",null,"\u8FD0\u884C\u73AF\u5883"),a&&(0,Te.createElement)("label",{className:"gb-field"},(0,Te.createElement)("span",null,"\u63D0\u4F9B\u5546"),(0,Te.createElement)("select",{value:b,onChange:A,disabled:o||f},!n&&(0,Te.createElement)("option",{value:""},"\u9009\u62E9\u63D0\u4F9B\u5546"),Fb.map(z=>(0,Te.createElement)("option",{key:z,value:z},Nr[z]||z)))),(0,Te.createElement)(Vb,{catalog:s,kind:b,accountId:d,requireChoice:x,onAccount:z=>{u(z),k(!1)},cwd:m,onCwd:g,disabled:o||f}),(c||I)&&(0,Te.createElement)("p",{role:"alert",className:"gb-error"},c||I),P&&(0,Te.createElement)("button",{type:"button",className:"bt-soft gb-setting-save",onClick:$,disabled:o||f||x||!!d&&(!s?.enabled||!m)},f?"\u6B63\u5728\u5207\u6362\u2026":t.nativeId||a?"\u5207\u6362\u8FD0\u884C\u73AF\u5883\u5E76\u5F00\u59CB\u65B0\u4F1A\u8BDD":"\u5E94\u7528\u8FD0\u884C\u73AF\u5883"))}var F=Ie(Be(),1);var pn=`.gb-providers{display:grid;gap:18px;min-width:0;color:var(--bt-ink)}
.gb-providers :is(h3,h4,p){margin:0}
.gb-providers h3{font-size:16px;font-weight:600;line-height:1.4}
.gb-pr-toolbar,.gb-pr-heading,.gb-pr-actions,.gb-pr-inline{display:flex;align-items:center;gap:8px;flex-wrap:wrap}
.gb-pr-toolbar,.gb-pr-heading{justify-content:space-between}
.gb-pr-toolbar>.bt-input{flex:1 1 135px;min-width:0}
.gb-pr-section{display:grid;gap:7px}
.gb-pr-list{overflow:hidden;padding:0;list-style:none;margin:0}
.gb-pr-row{display:flex;align-items:center;gap:11px;padding:11px 13px;width:100%;min-width:0;border:0;background:transparent;color:inherit;text-align:start;cursor:pointer;font:inherit}
.gb-pr-list li+li{border-top:1px solid var(--bt-glass-rim,var(--bt-line))}
.gb-pr-row:is(:hover,:focus-visible){background:var(--bt-hover)}
.gb-pr-row:focus-visible,.gb-pr-back:focus-visible,.gb-providers summary:focus-visible{outline:2px solid var(--bt-accent);outline-offset:-2px}
.gb-pr-copy{display:grid;gap:3px;flex:1;min-width:0}
.gb-pr-copy strong,.gb-pr-name{font-size:14px;font-weight:600;line-height:1.5}
.gb-pr-copy small,.gb-pr-muted{font-size:12px;color:var(--bt-ink-2);overflow-wrap:anywhere}
.gb-pr-row-end{display:flex;align-items:center;gap:7px;color:var(--bt-ink-2);font-size:12px}
.gb-pr-detail{display:grid;gap:15px;min-width:0}
.gb-pr-back{display:inline-flex;align-items:center;gap:6px;color:var(--bt-ink-2);font:inherit;background:none;border:0;padding:2px 0;cursor:pointer;justify-self:start}
.gb-pr-title{display:flex;align-items:center;gap:10px}
.gb-pr-box{padding:13px;display:grid;gap:10px}
.gb-pr-account{display:grid;gap:9px;padding:13px}
.gb-pr-account+.gb-pr-account{border-top:1px solid var(--bt-glass-rim,var(--bt-line))}
.gb-pr-account-head{display:flex;align-items:flex-start;gap:8px}
.gb-pr-default{font-size:11px;font-weight:600;color:var(--bt-accent);border:1px solid var(--bt-glass-rim,var(--bt-line));border-radius:6px;padding:1px 5px}
.gb-pr-paths,.gb-pr-commands{display:grid;gap:6px;margin:4px 0 0}
.gb-pr-paths code,.gb-pr-commands code,.gb-pr-path{white-space:pre-wrap;overflow-wrap:anywhere;font-size:12px}
.gb-providers details>summary{color:var(--bt-ink-2);cursor:pointer;font-size:13px;line-height:1.6}
.gb-pr-edit{display:flex;flex-wrap:wrap;align-items:end;gap:7px}
.gb-pr-edit label{display:grid;gap:3px;flex:1 1 160px;font-size:12px}
.gb-pr-edit .bt-input{min-width:0;width:100%}
.gb-pr-toggle{display:flex;gap:10px;align-items:center;padding:11px 13px}
.gb-sandbox-create{display:grid;gap:12px}
.gb-sandbox-create .bt-input{width:100%}
.gb-sandbox-row{align-items:center}
.gb-sandbox-status{flex:none;max-width:38%;font-size:12px;font-weight:600;line-height:1.4;text-align:end;color:var(--bt-ink-2)}
.gb-sandbox-status[data-state=running]{color:var(--bt-accent)}
.gb-sandbox-status:is([data-state=pending],[data-state=starting],[data-state=stopping],[data-state=deleting]){color:var(--bt-warn)}
.gb-sandbox-status:is([data-state=failed],[data-state=missing]){color:var(--bt-danger)}
.gb-pr-heading>.gb-sandbox-status{max-width:none}
.gb-sandbox-fields{display:grid;grid-template-columns:minmax(0,1fr) minmax(0,2fr);gap:6px 12px;margin:0;font-size:12px;overflow-wrap:anywhere}
.gb-sandbox-fields dt{color:var(--bt-ink-2)}
.gb-sandbox-fields dd{margin:0}
.gb-pr-hint{font-size:12px;color:var(--bt-ink-2)}
.gb-pr-count{font-weight:400;color:var(--bt-ink-2);font-size:12px}
.gb-providers a{color:var(--bt-accent);text-decoration:underline;text-underline-offset:2px}
.gb-pr-missing>summary{padding:5px 0}
.gb-pr-missing[open]>summary{margin-bottom:6px}

.gb-pr-more>summary{width:fit-content}
.gb-pr-extra{display:grid;gap:9px;padding-top:7px}
.gb-pr-account{grid-template-columns:minmax(0,1fr) auto;align-items:center}
.gb-pr-account-head{align-items:center}
.gb-pr-more,.gb-pr-account>.gb-pr-commands{grid-column:1/-1}
@media(max-width:680px){
  .gb-pr-account{grid-template-columns:minmax(0,1fr)}
  .gb-pr-account-head{align-items:flex-start}
}
.gb-pr-toggle{flex-direction:row}
.gb-pr-box>*+*,.gb-pr-toggle>*+*{border-top:0}

.gb-pr-version{margin-inline-start:8px;font-weight:400}
.gb-pr-subtitle{overflow:hidden;text-overflow:ellipsis;white-space:nowrap}
.gb-pr-row-end{flex:none}
.gb-pr-account-usage{grid-column:1/-1;display:grid;gap:7px}
.gb-pr-usage-official,.gb-pr-usage-local{display:grid;gap:5px;padding:9px 12px;border-radius:8px;background:var(--bt-hover);font-size:12px}
.gb-pr-usage-official strong small{font-weight:400}
.gb-pr-usage-numbers,.gb-pr-periods{display:flex;gap:6px;align-items:center;flex-wrap:wrap}
.gb-pr-usage-numbers{color:var(--bt-ink-2);font-variant-numeric:tabular-nums}
.gb-pr-periods{padding:3px;border-radius:8px;background:var(--bt-hover);width:fit-content}
.gb-pr-periods button{appearance:none;border:0;border-radius:6px;color:var(--bt-ink-2);background:transparent;cursor:pointer;padding:5px 9px;font:inherit;font-size:12px}
.gb-pr-periods button[aria-pressed=true]{background:var(--bt-card);color:var(--bt-ink);box-shadow:var(--bt-card-shadow)}
.gb-pr-windows,.gb-pr-window{display:grid;gap:4px}.gb-pr-windows{gap:9px}
.gb-pr-window progress{display:block;width:100%;height:5px;border:0;border-radius:4px;overflow:hidden;appearance:none;background:var(--bt-line);accent-color:var(--bt-accent)}
.gb-pr-window progress::-webkit-progress-bar{background:var(--bt-line)}
.gb-pr-window progress::-webkit-progress-value{background:var(--bt-accent)}
.gb-pr-window progress[data-limited=true]::-webkit-progress-value{background:var(--bt-danger,#b64b34)}
.gb-pr-model-totals{list-style:none;margin:4px 0 0;padding:0}.gb-pr-model-totals li{display:flex;gap:8px;justify-content:space-between}
.gb-pr-model-totals,.gb-pr-usage-summary{font-variant-numeric:tabular-nums}
.gb-pr-usage-summary .gb-pr-copy{grid-template-columns:minmax(0,1fr);white-space:normal}
.gb-pr-usage-summary .gb-pr-copy strong{overflow-wrap:anywhere}
.gb-pr-usage-amount{display:grid;min-width:0;width:min(9rem,33%);gap:4px;text-align:end;font-size:12px;overflow-wrap:anywhere}
.gb-pr-usage-amount progress{width:100%;height:4px;accent-color:var(--bt-accent)}
.gb-pr-quota-compare{display:grid;grid-template-columns:minmax(90px,.35fr) minmax(0,1fr);align-items:start;gap:10px;padding:10px 12px}
.gb-pr-quota-compare>strong{overflow-wrap:anywhere;font-size:13px;padding:8px 0}
.gb-pr-quota-compare .gb-pr-usage-official{background:transparent}
@media(max-width:700px){.gb-pr-quota-compare{grid-template-columns:1fr;gap:0}.gb-pr-quota-compare .gb-pr-usage-official{padding-inline:0}}
.gb-pr-days{list-style:none;margin:6px 0;padding:0;font-variant-numeric:tabular-nums}
.gb-pr-days li{display:grid;grid-template-columns:5ch minmax(12px,1fr) auto;align-items:center;gap:8px;font-size:12px}
.gb-pr-days progress{width:100%;height:5px;accent-color:var(--bt-accent)}
.gb-bot-usage{gap:16px}
.gb-bot-usage-total{font-size:20px;font-weight:600;line-height:1.3;font-variant-numeric:tabular-nums}
.gb-bot-usage-total .gb-pr-muted{font-size:14px;font-weight:400}
.gb-bot-usage-all{font-size:13px}
`;var Kb={runtime:"Preparing Lima\u2026",vm:"Starting Ubuntu\u2026",keyring:"Preparing the Antigravity keyring\u2026",cli:"Installing the provider CLI\u2026",checking:"Verifying the sandbox and shared folder\u2026",registering:"Saving the sandbox account\u2026"},uo={pending:"Provisioning sandbox",starting:"Starting sandbox",running:"Sandbox running",stopping:"Stopping sandbox",stopped:"Sandbox stopped",deleting:"Deleting sandbox",failed:"Sandbox operation failed",missing:"Sandbox VM missing",unknown:"Sandbox state unavailable",external:"Externally managed"},Jb={start:"Start sandbox",stop:"Stop sandbox",retry:"Retry creation",delete:"Delete sandbox"},Rd=new Set(["pending","starting","stopping","deleting"]),po={unsupported:"Automatic sandbox creation is available on macOS 14 or later and on x86-64 or ARM64 Linux hosts.","linux-root":"Run the Godbot host as a regular Linux user to create sandboxes.","linux-tools":"Install QEMU, its EFI firmware, OpenSSH, curl, and tar on the Linux host.","linux-kvm":"Give the Linux user running Godbot access to /dev/kvm, then restart the host.","mac-vz":"This Mac host must support hardware virtualization to use Lima.","lima-home":"The host could not resolve the home folder used for sandbox instances.","lima-missing":"No trusted Lima runtime was found for sandbox inspection.","lima-lifecycle-unavailable":"Eligible registered Lima sandboxes can be stopped. Compatible stopped instances can also start on Apple Silicon. Automatic creation is unavailable.","lima-registration":"Godbot could not verify this sandbox registration against its management directory.","lima-backend":"The sandbox virtualization backend or registered filesystem does not match this host.","lima-status":"Godbot could not read the current sandbox state from Lima."};function Yb(e){let[t,n]=(0,F.useState)(null),[a,o]=(0,F.useState)(""),[r,s]=(0,F.useState)(""),[c,l]=(0,F.useState)(!1),[i,d]=(0,F.useState)(0),u=(0,F.useRef)(!1);(0,F.useEffect)(()=>{if(c)return;let b=!0,h=!1,f,y=async()=>{if(clearTimeout(f),!b||h||u.current||document.hidden)return;h=!0;let x=5e3;try{let k=await e.dispatch({action:"sandbox-setup"});if(!b||u.current)return;n(k),o(""),k.sandboxes.some(I=>Rd.has(I.status.state))&&(x=1200)}catch(k){b&&!u.current&&o(k.message)}finally{h=!1,b&&!document.hidden&&(f=setTimeout(y,x))}};return document.addEventListener("visibilitychange",y),y(),()=>{b=!1,clearTimeout(f),document.removeEventListener("visibilitychange",y)}},[e,i,c]);let m=t?.accounts.map(b=>b.id).join(",");(0,F.useEffect)(()=>{m!==void 0&&window.dispatchEvent(new Event(un))},[m]);async function g(b,h){if(!u.current){u.current=!0,l(!0),s("");try{let f=await e.dispatch({action:b,...h});return b==="sandbox-settings-set"&&n(y=>({...y,...f})),f}catch(f){s(f.message)}finally{u.current=!1,l(!1),d(f=>f+1)}}}return{view:t,saving:c,problem:r||a,change:g,refresh:()=>d(b=>b+1),clearError:()=>s("")}}var Bt=(e,t,n={})=>(0,F.createElement)("button",{type:"button",className:"bt-soft bt-soft-sm",onClick:t,...n},v(e)),Ad=e=>(0,F.createElement)("button",{type:"button",className:"gb-pr-back",onClick:e},(0,F.createElement)(dr),v("Back to sandboxes")),Qb=e=>v(uo[e.state]??uo.unknown),Ld=e=>(0,F.createElement)("span",{className:"gb-sandbox-status","data-state":e.state},Qb(e)),va=(e,t)=>e.kinds.map(n=>t[n]?.name??n).join(" \xB7 ");function Xb({rows:e,byKind:t,inspect:n}){let[a,o]=(0,F.useState)(""),[r,s]=(0,F.useState)(""),c=a.trim().toLowerCase(),l=e.filter(i=>(!r||i.status.state===r)&&(!c||[i.name,i.id,va(i,t),...i.workspaces.map(d=>d.hostPath)].some(d=>d.toLowerCase().includes(c))));return(0,F.createElement)("section",{className:"gb-pr-section","aria-label":v("Sandbox instances")},e.length?(0,F.createElement)("div",{className:"gb-pr-toolbar"},(0,F.createElement)("input",{type:"search",className:"bt-input",placeholder:v("Search sandboxes"),"aria-label":v("Search sandboxes"),value:a,onChange:i=>o(i.target.value)}),(0,F.createElement)("select",{className:"bt-input",value:r,"aria-label":v("Filter by state"),onChange:i=>s(i.target.value)},(0,F.createElement)("option",{value:""},v("All sandbox states")),Object.entries(uo).map(([i,d])=>(0,F.createElement)("option",{key:i,value:i},v(d))))):null,l.length?(0,F.createElement)("ul",{className:"bt-set-card gb-pr-list"},l.map(i=>(0,F.createElement)("li",{key:i.id,"data-sandbox-id":i.id},(0,F.createElement)("button",{type:"button",className:"gb-pr-row gb-sandbox-row",onClick:()=>n(i.id)},(0,F.createElement)("span",{className:"gb-pr-copy"},(0,F.createElement)("strong",null,i.name),(0,F.createElement)("small",null,va(i,t)),i.workspaces[0]?(0,F.createElement)("small",{className:"gb-pr-subtitle",title:i.workspaces[0].hostPath},i.workspaces[0].hostPath):null),Ld(i.status))))):(0,F.createElement)("p",{className:"bt-set-card gb-pr-box gb-pr-muted"},v(e.length?"No matching sandboxes.":"No sandboxes registered yet.")))}function Zb({initialKind:e,byKind:t,actions:n,run:a,locked:o,create:r}){let[s,c]=(0,F.useState)(e||""),[l,i]=(0,F.useState)(""),[d,u]=(0,F.useState)(""),m=(0,F.useRef)();return(0,F.createElement)("form",{className:"bt-set-card gb-pr-box gb-sandbox-create",onSubmit:b=>{b.preventDefault();let h=JSON.stringify([s,l,d]);m.current?.key!==h&&(m.current={key:h,id:crypto.randomUUID()}),r({kind:s,folder:l,name:d,requestId:m.current.id})}},(0,F.createElement)("h3",null,v("Create a sandbox")),(0,F.createElement)("label",{className:"gb-pr-copy"},v("Sandbox name"),(0,F.createElement)("input",{className:"bt-input",value:d,maxLength:100,placeholder:v("Optional sandbox name"),disabled:o,onChange:b=>u(b.target.value)})),(0,F.createElement)("label",{className:"gb-pr-copy"},v("Provider"),(0,F.createElement)("select",{className:"bt-input",name:"sandboxProvider",value:s,disabled:o,onChange:b=>c(b.target.value)},(0,F.createElement)("option",{value:"",disabled:!0},v("Choose a sandbox provider")),Object.entries(t).map(([b,h])=>(0,F.createElement)("option",{key:b,value:b},h.name)))),(0,F.createElement)("div",{className:"gb-pr-copy"},v("Shared project folder"),(0,F.createElement)(xi,{value:l,actions:n,run:a,onPick:i,wide:!0,disabled:o,fallbackLabel:v("New sandbox workspace")}),l?(0,F.createElement)("small",null,v("The sandbox can read and write the selected folder.")):null),(0,F.createElement)("p",{className:"gb-pr-muted"},v("The first setup downloads Lima, Ubuntu, and the selected CLI. This can take several minutes.")),(0,F.createElement)("div",{className:"gb-pr-actions"},(0,F.createElement)("button",{type:"submit",className:"bt-send bt-soft-sm",disabled:o||!s},v("Create automatically"))))}function eg({row:e,byKind:t,enabled:n,locked:a,openProvider:o,manage:r}){let{status:s}=e,c=s.message||(s.reason==="interrupted"?v("The host stopped during this operation."):po[s.reason]?v(po[s.reason]):Rd.has(s.state)&&s.phase?v(Kb[s.phase]??uo[s.state]):null),l=[["Sandbox ID",e.id],["Provider",va(e,t)],...e.createdAt?[["Sandbox created at",new Date(e.createdAt).toLocaleString()]]:[],...s.updatedAt?[["Last sandbox operation",new Date(s.updatedAt).toLocaleString()]]:[],...e.bindings?[["Bound Bots",String(e.bindings)]]:[]];return(0,F.createElement)("section",{className:"bt-set-card gb-pr-box","data-sandbox-id":e.id},(0,F.createElement)("div",{className:"gb-pr-heading"},(0,F.createElement)("h3",null,e.name),Ld(s)),c?(0,F.createElement)("p",{className:s.state==="failed"?"bt-danger":"gb-pr-muted",role:s.state==="failed"?"alert":"status"},c):null,(0,F.createElement)("dl",{className:"gb-sandbox-fields"},l.map(([i,d])=>(0,F.createElement)(F.Fragment,{key:i},(0,F.createElement)("dt",null,v(i)),(0,F.createElement)("dd",null,d)))),e.workspaces.map(i=>(0,F.createElement)("div",{key:i.hostPath,className:"gb-pr-copy"},(0,F.createElement)("small",null,v("Shared project folder")," \xB7 ",v(i.readOnly?"Read-only folder":"Read and write")),(0,F.createElement)("code",{className:"gb-pr-path"},i.hostPath))),e.active?(0,F.createElement)("p",{className:"gb-pr-muted"},v("This sandbox is in use.")):null,e.stoppedByUser?(0,F.createElement)("p",{className:"gb-pr-muted"},v("Start this sandbox to use its accounts again.")):null,e.attachmentPending?(0,F.createElement)("p",{className:"gb-pr-muted"},v("Add this sandbox in the provider account list.")):null,e.managed?null:(0,F.createElement)("p",{className:"gb-pr-muted"},v("Use the original runtime to manage this registered sandbox.")),(0,F.createElement)("div",{className:"gb-pr-actions"},e.actions.map(i=>Bt(Jb[i],()=>r(i),{key:i,disabled:a,...i==="delete"?{className:"bt-soft bt-soft-sm bt-danger"}:{}})),n&&e.registered?e.kinds.map(i=>t[i]&&Bt(e.kinds.length===1?"Open provider accounts":t[i].name,()=>o(t[i].route),{key:i})):null))}function Od({client:e,builtins:t,actions:n,initialRoute:a,initialInstance:o,readOnly:r,run:s}){let c=Object.fromEntries(t.filter(te=>Object.hasOwn(Fn,te.route)).map(te=>[Fn[te.route],te])),l=Fn[a],[i,d]=(0,F.useState)(o?"detail":l&&!r?"create":"list"),u=o??"",[m,g]=(0,F.useState)(!1),{view:b,saving:h,problem:f,change:y,refresh:x,clearError:k}=Yb(e),I=b?.sandboxes.find(te=>te.id===u),N=r||h,P=(te,ee="")=>{if(te==="detail")return n.openSettings("sandboxes",{instance:ee});if(i==="detail")return n.openSettings("sandboxes");k(),d(te)},A=te=>n.openSettings("local-agents",te),$=v("Enable sandbox accounts"),z=async te=>{let ee=await y("sandbox-create",te);ee&&P("detail",ee.id)},W=async te=>{if(te==="delete"&&!m){g(!0);return}let ee=await y("sandbox-manage",{id:u,operation:te,confirmed:m});te==="delete"&&ee&&(g(!1),P("list"))};return(0,F.createElement)("div",{className:"gb-providers","data-godbot-sandbox-setup":!0},(0,F.createElement)("style",null,pn),f?(0,F.createElement)("div",{className:"bt-error",role:"alert"},f):null,b?(0,F.createElement)(F.Fragment,null,(0,F.createElement)("div",{className:"bt-set-card gb-pr-toggle"},(0,F.createElement)("span",{className:"gb-pr-copy"},(0,F.createElement)("strong",null,$),(0,F.createElement)("small",null,v("Run each isolated account in its own environment."))),(0,F.createElement)(on,{on:b.enabled,label:$,disabled:N||b.creating,onChange:te=>y("sandbox-settings-set",{enabled:te})})),b.registryIssue?(0,F.createElement)("p",{className:"bt-error",role:"alert"},v("Check the sandbox account registry on the host.")):null,b.issue&&b.enabled?(0,F.createElement)("div",{className:"bt-set-card gb-pr-box gb-pr-muted"},(0,F.createElement)("p",null,v(po[b.issue]??po.unsupported)),b.issue==="linux-tools"?(0,F.createElement)("a",{href:"https://lima-vm.io/docs/config/vmtype/qemu/",target:"_blank",rel:"noreferrer"},v("Linux QEMU setup")):null,Bt("Refresh",x)):null,i==="create"&&b.enabled&&b.available?(0,F.createElement)(F.Fragment,null,Ad(()=>P("list")),(0,F.createElement)(Zb,{initialKind:l,byKind:c,actions:n,run:s,locked:N||b.creating||b.registryIssue,create:z})):i==="detail"?(0,F.createElement)(F.Fragment,null,Ad(()=>P("list")),I?(0,F.createElement)(eg,{row:I,byKind:c,enabled:b.enabled,locked:N,openProvider:A,manage:W}):(0,F.createElement)("p",{className:"gb-pr-muted",role:"status"},v("This sandbox is unavailable."))):(0,F.createElement)(F.Fragment,null,(0,F.createElement)("div",{className:"gb-pr-heading"},(0,F.createElement)("h3",null,v("Sandbox instances")),(0,F.createElement)("div",{className:"gb-pr-actions"},Bt("Refresh",x,{disabled:h}),b.enabled&&b.available&&!r?Bt("Create a sandbox",()=>P("create"),{className:"bt-send bt-soft-sm",disabled:b.creating||b.registryIssue||h}):null)),(0,F.createElement)(Xb,{rows:b.sandboxes,byKind:c,inspect:te=>P("detail",te)}))):(0,F.createElement)(F.Fragment,null,(0,F.createElement)("p",{className:"gb-pr-muted",role:"status"},v("Loading sandboxes\u2026")),f?Bt("Refresh",x):null),a?(0,F.createElement)("div",{className:"gb-pr-actions"},Bt("Back to provider accounts",()=>A(a))):null,m&&I?(0,F.createElement)(_t,{title:v("Delete sandbox"),closeLabel:v("Close"),close:()=>g(!1)},(0,F.createElement)("div",{className:"gb-pr-box"},(0,F.createElement)("p",null,I.name),(0,F.createElement)("p",null,v("Deleting removes the virtual machine and its sign-in data. Shared project files are kept.")),f?(0,F.createElement)("p",{role:"alert",className:"bt-danger"},f):null,(0,F.createElement)("div",{className:"gb-pr-actions"},Bt("Cancel",()=>g(!1)),Bt("Delete sandbox",()=>{W("delete")},{disabled:N,className:"bt-soft bt-soft-sm bt-danger"})))):null)}var R=Ie(Be(),1);var L=Ie(Be(),1);var Bd={today:"\u4ECA\u65E5\uFF08UTC\uFF09",week:"\u8FD1 7 \u5929",month:"\u672C\u6708\uFF08UTC\uFF09"};function Pd(e,t){let n=t===null?"host":"sandbox";return e?.accounts?.find(a=>a.attribution===n&&a.accountId===t)}function Pt(e){return!Number.isFinite(e)||e<0?"\u2014":new Intl.NumberFormat("zh-CN").format(e)}function Md(e){if(typeof e.usedPercent=="number"&&Number.isFinite(e.usedPercent)&&e.usedPercent>=0&&e.usedPercent<=100)return{value:e.usedPercent,label:"\u5DF2\u7528"};if(typeof e.remainingPercent=="number"&&Number.isFinite(e.remainingPercent)&&e.remainingPercent>=0&&e.remainingPercent<=100)return{value:e.remainingPercent,label:"\u5269\u4F59"}}function Dd(e,t){let n=t.label||t.id;if(e==="antigravity-statusline"){let o=/^(gemini|3p)-(5h|weekly)$/u.exec(t.id);if(o)return(o[1]==="gemini"?"Gemini":"\u7B2C\u4E09\u65B9\u6A21\u578B")+" \xB7 "+(o[2]==="5h"?"5 \u5C0F\u65F6":"7 \u5929")}let a=t.windowMinutes;if(e==="codex-app-server"&&Number.isSafeInteger(a)&&a>0){let o=a%1440===0?a/1440+" \u5929":a%60===0?a/60+" \u5C0F\u65F6":a+" \u5206\u949F";return n.replace(/ · (?:主要|次要)窗口$/u,"")+" \xB7 "+o}return n}function bn(e){if(!e)return"";let t=new Date(e);return Number.isNaN(t.getTime())?"":t.toLocaleString(void 0,{month:"short",day:"numeric",hour:"2-digit",minute:"2-digit"})}function _d(e=[],t="week"){let n=a=>!!(a.periods?.[t]?.reports||a.periods?.[t]?.unreported);return e.toSorted((a,o)=>Number(n(o))-Number(n(a))||(o.periods?.[t]?.tokens??0)-(a.periods?.[t]?.tokens??0)||+!!o.available-+!!a.available||a.name.localeCompare(o.name,"en")||a.route.localeCompare(o.route,"en"))}function ya(e,t){return e==null?t?t+"\uFF08\u672C\u673A\uFF09":"\u672C\u673A\u8D26\u53F7":"\u6C99\u7BB1\u8D26\u53F7 \xB7 "+(t||e)}var jd=e=>!!(e?.reports||e?.unreported),zd=(e,t)=>(t.totals.tokens??0)-(e.totals.tokens??0)||(t.totals.unreported??0)-(e.totals.unreported??0)||e.key.localeCompare(t.key,"en");function $d(e,t){let n=[];for(let a of e?.providers??[])for(let o of a.accounts??[]){let r=o.periods?.[t];if(!jd(r))continue;let s=o.attribution==="sandbox"?o.accountId:null;n.push({key:a.route+`
`+(s??""),route:a.route,name:a.name??a.route,account:ya(s,o.name),totals:r})}return n.sort(zd)}function Ud(e,t){let n=new Map;for(let r of e?.providers??[])for(let s of r.accounts??[])for(let c of s.models??[]){let l=c.periods?.[t];if(!jd(l))continue;let i=r.route+`
`+(c.model??""),d=n.get(i)??{key:i,route:r.route,agent:r.name??r.route,model:c.model??null,totals:{tokens:0,input:0,output:0,cacheRead:0,cacheWrite:0,reports:0,unreported:0}};for(let u of Object.keys(d.totals))d.totals[u]+=Number.isFinite(l[u])?l[u]:0;n.set(i,d)}let a=[...n.values()].sort(zd),o=new Set(a.map(r=>r.route)).size>1;return a.map(r=>({...r,label:(r.model||"\u672A\u6807\u8BB0\u6A21\u578B")+(o?" \xB7 "+r.agent:"")}))}function qd(e,t,n){if(e)return t.find(a=>a.route===e)??(n?.route===e?{route:e,name:n.name??e,archived:n.archived===!0}:void 0)}var tg={"claude-usage":"Claude Code /usage","codex-app-server":"Codex app-server","antigravity-statusline":"Antigravity \u72B6\u6001\u680F","gemini-cli-model":"Gemini CLI /model"},ng={antigravity:"Antigravity",claude:"Claude Code",codex:"Codex",gemini:"Gemini CLI"},og={unchecked:"\u5C1A\u672A\u540C\u6B65",stale:"\u4E0A\u6B21\u8BFB\u6570","signed-out":"\u8D26\u53F7\u672A\u767B\u5F55",unavailable:"\u6682\u65E0\u989D\u5EA6\u6570\u636E"},ag={"not-authenticated":"\u8BF7\u5148\u767B\u5F55\u5F53\u524D\u8D26\u53F7\uFF0C\u518D\u5237\u65B0\u989D\u5EA6\u3002","not-reported":"\u5F53\u524D\u8D26\u53F7\u672A\u62A5\u544A\u53EF\u7528\u7684\u989D\u5EA6\u7A97\u53E3\u3002","source-unavailable":"\u6682\u65F6\u65E0\u6CD5\u4ECE\u8BE5\u8D26\u53F7\u8BFB\u53D6\u989D\u5EA6\u3002",unsupported:"\u6B64\u63D0\u4F9B\u5546\u672A\u5F00\u653E\u53EF\u8BFB\u53D6\u7684\u5B98\u65B9\u989D\u5EA6\u63A5\u53E3\u3002","identity-changed":"\u767B\u5F55\u8EAB\u4EFD\u5DF2\u53D8\u5316\uFF0C\u8BF7\u5237\u65B0\u5F53\u524D\u8D26\u53F7\u7684\u989D\u5EA6\u3002",expired:"\u4E0A\u6B21\u989D\u5EA6\u8BFB\u6570\u5DF2\u8FC7\u671F\uFF0C\u8BF7\u5237\u65B0\u3002"};function wa(e,t,n){let[a,o]=(0,L.useState)(null),[r,s]=(0,L.useState)(""),[c,l]=(0,L.useState)(!1),i=(0,L.useRef)(0),d=(0,L.useCallback)(async(u=!1)=>{let m=++i.current;l(!0);try{let g=Date.now()+6e4;for(;m===i.current;){let b=await e("local-agent-usage",n===void 0?{refreshHistory:u}:{refreshHistory:u,botId:n});if(m!==i.current||(o(b),s(""),!u||!b.historyScanning||Date.now()>=g))break;await new Promise(h=>setTimeout(h,700))}}catch(g){m===i.current&&s(g?.message??String(g))}finally{m===i.current&&l(!1)}},[e,n]);return(0,L.useEffect)(()=>{if(t)return d(),()=>{i.current++}},[t,d]),{usage:a,loading:c,error:r,refresh:d}}function xa({period:e,setPeriod:t}){return(0,L.createElement)("div",{role:"group","aria-label":"\u7528\u91CF\u7EDF\u8BA1\u5468\u671F",className:"gb-pr-periods"},Object.entries(Bd).map(([n,a])=>(0,L.createElement)("button",{key:n,type:"button","data-usage-period":n,"aria-pressed":n===e,onClick:()=>t(n)},a)))}function Mt({totals:e}){return e?.reports?(0,L.createElement)("span",null,Pt(e.tokens)," token"):(0,L.createElement)("span",{className:"gb-pr-muted"},e?.unreported?"\u672A\u62A5\u544A token \u6570":"\u6682\u65E0\u8BB0\u5F55")}function On({totals:e}){if(!e?.reports&&!e?.unreported)return null;let t=[];return e.reports&&t.push(Pt(e.reports)+" \u6761\u7528\u91CF\u8BB0\u5F55"),e.unreported&&t.push(Pt(e.unreported)+" \u6761\u672A\u62A5\u544A token \u6570"),(0,L.createElement)("small",{className:"gb-pr-muted"},t.join(" \xB7 "))}function bo({totals:e}){return e?.reports?(0,L.createElement)("div",{className:"gb-pr-usage-numbers"},[["\u8F93\u5165","input"],["\u8F93\u51FA","output"],["\u7F13\u5B58\u8BFB\u53D6","cacheRead"],["\u7F13\u5B58\u5199\u5165","cacheWrite"]].map(([t,n])=>(0,L.createElement)("span",{key:n},t+" "+Pt(e[n])))):null}function ka({history:e}){if(!Array.isArray(e)||!e.some(n=>n.reports||n.unreported))return null;let t=Math.max(1,...e.map(n=>n.tokens||0));return(0,L.createElement)("details",null,(0,L.createElement)("summary",null,"\u8FD1 7 \u4E2A UTC \u65E5"),(0,L.createElement)("ol",{className:"gb-pr-days"},e.map(n=>(0,L.createElement)("li",{key:n.date},(0,L.createElement)("span",null,n.date.slice(5)),n.reports>0?(0,L.createElement)("progress",{max:t,value:n.tokens,"aria-label":n.date+" token"}):(0,L.createElement)("span"),(0,L.createElement)(Mt,{totals:n})))))}function Fd({row:e,period:t}){let n=e?.periods?.[t];return(0,L.createElement)("div",{className:"gb-pr-usage-local","data-godbot-account-usage":!0},(0,L.createElement)("div",{className:"gb-pr-heading"},(0,L.createElement)("strong",null,"Godbot \u4F1A\u8BDD\u7528\u91CF"),(0,L.createElement)(Mt,{totals:n})),(n?.reports||n?.unreported)>0&&e.attribution!=="unknown"&&(0,L.createElement)("small",{className:"gb-pr-muted"},"\u6309\u8FD0\u884C\u73AF\u5883\u7D2F\u8BA1\u3002\u540C\u4E00\u73AF\u5883\u66F4\u6362\u767B\u5F55\u8D26\u53F7\u540E\uFF0C\u5386\u53F2\u8BB0\u5F55\u4ECD\u8BA1\u5165\u8FD9\u91CC\u3002"),(0,L.createElement)(On,{totals:n}),(0,L.createElement)(ka,{history:e?.history}),(0,L.createElement)(bo,{totals:n}),e?.models?.some(a=>a.periods?.[t]?.reports||a.periods?.[t]?.unreported)&&(0,L.createElement)("details",null,(0,L.createElement)("summary",null,"\u6309\u6A21\u578B\u67E5\u770B"),(0,L.createElement)("ul",{className:"gb-pr-model-totals"},e.models.filter(a=>a.periods?.[t]?.reports||a.periods?.[t]?.unreported).map(a=>(0,L.createElement)("li",{key:a.model},(0,L.createElement)("span",null,a.model||"\u672A\u6807\u8BB0\u6A21\u578B"),(0,L.createElement)(Mt,{totals:a.periods[t]}))))))}function rg({snapshot:e}){let t=Array.isArray(e.windows)?e.windows:[];return(0,L.createElement)("div",{className:"gb-pr-windows"},t.map(n=>{let a=n.disabled?void 0:Md(n),o=typeof n.remainingAmount=="number"&&Number.isFinite(n.remainingAmount),r=bn(n.resetsAt),s=Dd(e.source,n);return(0,L.createElement)("div",{key:n.id,className:"gb-pr-window","data-quota-window":n.id},(0,L.createElement)("div",{className:"gb-pr-heading"},(0,L.createElement)("span",null,s),(0,L.createElement)("strong",null,n.disabled?"\u672A\u542F\u7528":a?a.label+" "+Pt(a.value)+"%":o?"\u5269\u4F59 "+Pt(n.remainingAmount):"\u672A\u62A5\u544A\u6BD4\u4F8B")),a&&(0,L.createElement)("progress",{max:100,value:a.value,"aria-label":s+" "+a.label,"data-remaining":a.label==="\u5269\u4F59"?"true":void 0,"data-limited":(a.label==="\u5DF2\u7528"?a.value>=90:a.value<=10)?"true":void 0}),(r||o&&a)&&(0,L.createElement)("small",{className:"gb-pr-muted"},[r&&r+" \u91CD\u7F6E",o&&a&&"\u5269\u4F59\u989D\u5EA6 "+Pt(n.remainingAmount)].filter(Boolean).join(" \xB7 ")))}))}function Sa({client:e,kind:t,id:n,disabled:a,readOnly:o}){let[r,s]=(0,L.useState)(null),[c,l]=(0,L.useState)(""),[i,d]=(0,L.useState)(!1),[u,m]=(0,L.useState)(!1),g=(0,L.useRef)(0),b=(0,L.useCallback)(async(N=!1)=>{let P=++g.current;d(N),m(!N),l("");try{let A=await e.dispatch({action:N?"provider-usage-refresh":"provider-usage",kind:t,accountId:n});if(P!==g.current)return;if(A?.kind!==t||A?.accountId!==n)throw Error("\u989D\u5EA6\u6765\u6E90\u4E0E\u6240\u9009\u8D26\u53F7\u4E0D\u4E00\u81F4\u3002");s(A)}catch(A){P===g.current&&l(A?.message??String(A))}finally{P===g.current&&(d(!1),m(!1))}},[e,t,n]);if((0,L.useEffect)(()=>(s(null),t&&b(),()=>{g.current++}),[b,t]),!t)return(0,L.createElement)("div",{className:"gb-pr-usage-official gb-pr-muted"},"\u5B98\u65B9\u989D\u5EA6 \xB7 \u6682\u65E0\u53EF\u8BFB\u53D6\u7684\u63A5\u53E3");let h=r?.status??"unchecked",f=h==="available"||h==="stale",y=f&&r?.credits,x=tg[r?.source]||ng[t],k=bn(r?.updatedAt),I=bn(r?.checkedAt);return(0,L.createElement)("section",{className:"gb-pr-usage-official","data-account-quota":!0,"data-quota-status":h,"aria-label":"\u5B98\u65B9\u989D\u5EA6"},(0,L.createElement)("div",{className:"gb-pr-heading"},(0,L.createElement)("strong",null,"\u5B98\u65B9\u989D\u5EA6",x&&(0,L.createElement)("small",{className:"gb-pr-muted"}," \xB7 "+x)),(0,L.createElement)("button",{type:"button",className:"bt-soft bt-soft-sm","data-account-action":"refresh-usage",disabled:a||o||i||u,onClick:()=>b(!0)},i?"\u6B63\u5728\u540C\u6B65\u2026":"\u5237\u65B0\u989D\u5EA6")),r?.plan&&f&&(0,L.createElement)("small",{className:"gb-pr-muted"},r.plan),h!=="available"&&(0,L.createElement)("small",{className:"gb-pr-muted",role:"status"},u?"\u6B63\u5728\u8BFB\u53D6\u5DF2\u4FDD\u5B58\u7684\u989D\u5EA6\u2026":[og[h],ag[r?.reason]].filter(Boolean).join(" \xB7 ")),f&&r?.windows?.length>0&&(0,L.createElement)(rg,{snapshot:r}),y&&(0,L.createElement)("span",{className:"gb-pr-muted"},y.unlimited?"\u79EF\u5206\u4F59\u989D \xB7 \u4E0D\u9650\u91CF":typeof y.balance=="number"?"\u79EF\u5206\u4F59\u989D \xB7 "+Pt(y.balance):y.hasCredits===!0?"\u8D26\u53F7\u6709\u53EF\u7528\u79EF\u5206":y.hasCredits===!1?"\u8D26\u53F7\u65E0\u53EF\u7528\u79EF\u5206":null),(k||I)&&(0,L.createElement)("small",{className:"gb-pr-muted"},[k&&"\u4E0A\u6B21\u540C\u6B65 "+k,I&&r?.checkedAt!==r?.updatedAt&&"\u6700\u8FD1\u68C0\u67E5 "+I].filter(Boolean).join(" \xB7 ")),c&&(0,L.createElement)("small",{className:"bt-error",role:"alert"},c))}function Na({client:e,route:t,accountId:n,consumption:a,period:o,disabled:r,readOnly:s,identityKey:c=""}){return(0,L.createElement)("div",{className:"gb-pr-account-usage"},(0,L.createElement)(Sa,{key:t+":"+(n??"")+":"+c,client:e,kind:nn(t),id:n,disabled:r,readOnly:s}),(0,L.createElement)(Fd,{row:Pd(a,n),period:o}))}function sg({rows:e,client:t,readOnly:n}){let a=e.filter(l=>nn(l.route)),[o,r]=(0,L.useState)(""),s=a.find(l=>l.route===o)??a.find(l=>l.accountCount||l.installed)??a[0];if(!s)return null;let c=s.accounts?.accounts.filter(l=>!l.removed&&(l.local||l.managed||l.inUse||l.identity?.status==="signed-in"))??[{id:null,local:!0,name:"\u672C\u673A",available:s.installed}];return(0,L.createElement)("section",{className:"gb-pr-section","data-official-quota-comparison":!0},(0,L.createElement)("div",{className:"gb-pr-heading"},(0,L.createElement)("h3",null,"\u8D26\u53F7\u989D\u5EA6"),(0,L.createElement)("label",null,(0,L.createElement)("select",{name:"usageProvider",className:"bt-input","aria-label":"\u989D\u5EA6\u63D0\u4F9B\u5546",value:s.route,onChange:l=>r(l.target.value)},a.map(l=>(0,L.createElement)("option",{key:l.route,value:l.route},l.name))))),(0,L.createElement)("div",{className:"bt-set-card"},c.map(l=>(0,L.createElement)("div",{key:s.route+":"+l.id,className:"gb-pr-quota-compare","data-quota-account":l.id??"local"},(0,L.createElement)("strong",null,l.name),(0,L.createElement)(Sa,{key:[l.identity?.email,l.identity?.checkedAt].join("|"),client:t,kind:nn(s.route),id:l.id,disabled:!l.available,readOnly:n})))))}function Wd({rows:e,usage:t,period:n,setPeriod:a,select:o,client:r,readOnly:s,AgentLogo:c,focusRoute:l}){let i=t.usage,d=_d(i?.providers,n),u=Math.max(1,...d.map(m=>m.periods?.[n]?.tokens??0));return(0,L.createElement)("section",{className:"gb-pr-section","data-provider-usage-overview":!0},(0,L.createElement)("div",{className:"gb-pr-heading"},(0,L.createElement)("h3",null,"Godbot \u4F1A\u8BDD\u7528\u91CF"),(0,L.createElement)("button",{type:"button",className:"bt-soft bt-soft-sm",onClick:()=>t.refresh(!s),disabled:t.loading},"\u5237\u65B0\u7EDF\u8BA1")),(0,L.createElement)(xa,{period:n,setPeriod:a}),t.error&&(0,L.createElement)("small",{className:"bt-error",role:"alert"},t.error),i?.historyScanning&&(0,L.createElement)("small",{className:"gb-pr-muted",role:"status"},"\u6B63\u5728\u8BFB\u53D6\u5386\u53F2\u4F1A\u8BDD\uFF0C\u5F53\u524D\u663E\u793A\u5DF2\u6536\u5F55\u7684\u8BB0\u5F55\u3002"),i?.ledgerStatus==="unavailable"&&(0,L.createElement)("small",{className:"gb-pr-muted",role:"status"},"\u56E2\u961F\u7528\u91CF\u8D26\u672C\u6682\u4E0D\u53EF\u8BFB\uFF0C\u4EE5\u4E0B\u4E3A\u5F53\u524D\u53EF\u53D6\u5F97\u7684\u8BB0\u5F55\u3002"),i&&(0,L.createElement)("div",{className:"bt-set-card gb-pr-box"},(0,L.createElement)("div",{className:"gb-pr-heading"},(0,L.createElement)("strong",null,"\u5168\u90E8\u672C\u5730 Agent"),(0,L.createElement)(Mt,{totals:i.totals?.[n]})),(0,L.createElement)(bo,{totals:i.totals?.[n]}),(0,L.createElement)(On,{totals:i.totals?.[n]})),d.length?(0,L.createElement)("ul",{className:"bt-set-card gb-pr-list"},d.map(m=>{let g=m.periods?.[n],b=m.archived?"\u5386\u53F2 Agent":m.available?"":"\u672C\u673A\u672A\u68C0\u6D4B\u5230 CLI";return(0,L.createElement)("li",{key:m.route},(0,L.createElement)("button",{className:"gb-pr-row gb-pr-usage-summary",type:"button","data-usage-provider":m.route,ref:h=>{h&&l.current===m.route&&(h.focus(),l.current=null)},onClick:()=>o(m.route)},(0,L.createElement)(c,{route:m.route,name:m.name,size:28}),(0,L.createElement)("span",{className:"gb-pr-copy"},(0,L.createElement)("strong",null,m.name),b&&(0,L.createElement)("small",{className:"gb-pr-muted"},b),g?.reports>0&&(0,L.createElement)(On,{totals:g})),(0,L.createElement)("span",{className:"gb-pr-usage-amount"},(0,L.createElement)(Mt,{totals:g}),g?.tokens>0&&(0,L.createElement)("progress",{max:u,value:g.tokens,"aria-hidden":!0})),(0,L.createElement)("span",{"aria-hidden":!0},"\u203A")))})):!t.error&&(0,L.createElement)("p",{className:"gb-pr-muted",role:"status"},i?"\u6682\u65E0\u672C\u5730 Agent\u3002":"\u6B63\u5728\u8BFB\u53D6\u7EDF\u8BA1\u2026"),i?.asOf&&(0,L.createElement)("small",{className:"gb-pr-muted"},"\u66F4\u65B0\u4E8E "+bn(i.asOf)),(0,L.createElement)(sg,{rows:e,client:r,readOnly:s}))}function Gd({client:e,call:t,AgentLogo:n,botId:a,readOnly:o,openAll:r}){let[s,c]=(0,L.useState)("week"),l=wa(t,!0,a),i=l.usage,d=i?.agent,u=i?.totals?.[s],m=$d(i,s),g=Ud(i,s),b=d&&ya(d.accountId,d.accountName);return(0,L.createElement)("div",{className:"gb-providers gb-bot-usage","data-godbot-bot-usage":a},(0,L.createElement)("style",null,pn),d?(0,L.createElement)("div",{className:"gb-pr-title","data-bot-agent":d.route},(0,L.createElement)(n,{route:d.route,name:d.name,size:32}),(0,L.createElement)("span",{className:"gb-pr-copy"},(0,L.createElement)("strong",null,d.name),(0,L.createElement)("small",{"data-bot-agent-account":d.accountId??"local"},["\u5F53\u524D\u8FD0\u884C\u8D26\u53F7",b,!d.available&&"\u5F53\u524D\u4E0D\u53EF\u7528"].filter(Boolean).join(" \xB7 ")))):i&&(0,L.createElement)("p",{className:"gb-pr-muted",role:"status"},"\u8FD9\u4E2A Bot \u5F53\u524D\u6CA1\u6709\u4F7F\u7528\u672C\u5730 Agent\uFF0C\u4E0B\u9762\u662F\u5B83\u4E4B\u524D\u7528\u672C\u5730 Agent \u7684\u8BB0\u5F55\u3002"),(0,L.createElement)("section",{className:"gb-pr-section","data-bot-usage-totals":!0},(0,L.createElement)("div",{className:"gb-pr-heading"},(0,L.createElement)("h3",null,"\u8FD9\u4E2A Bot \u7684\u4F1A\u8BDD\u7528\u91CF"),(0,L.createElement)("button",{type:"button",className:"bt-soft bt-soft-sm","data-usage-action":"refresh",onClick:()=>l.refresh(!o),disabled:l.loading},"\u5237\u65B0\u7EDF\u8BA1")),(0,L.createElement)(xa,{period:s,setPeriod:c}),l.error&&(0,L.createElement)("small",{className:"bt-error",role:"alert"},l.error),i?.historyScanning&&(0,L.createElement)("small",{className:"gb-pr-muted",role:"status"},"\u6B63\u5728\u8BFB\u53D6\u5386\u53F2\u4F1A\u8BDD\uFF0C\u5F53\u524D\u663E\u793A\u5DF2\u6536\u5F55\u7684\u8BB0\u5F55\u3002"),i?.ledgerStatus==="unavailable"&&(0,L.createElement)("small",{className:"gb-pr-muted",role:"status"},"\u56E2\u961F\u7528\u91CF\u8D26\u672C\u6682\u4E0D\u53EF\u8BFB\uFF0C\u4EE5\u4E0B\u4E3A\u5F53\u524D\u53EF\u53D6\u5F97\u7684\u8BB0\u5F55\u3002"),i?(0,L.createElement)("div",{className:"bt-set-card gb-pr-box"},(0,L.createElement)("div",{className:"gb-bot-usage-total","data-bot-usage-total":s},(0,L.createElement)(Mt,{totals:u})),(0,L.createElement)(bo,{totals:u}),(0,L.createElement)(On,{totals:u}),m.length>1&&(0,L.createElement)("details",null,(0,L.createElement)("summary",null,"\u6309 Agent \u548C\u8D26\u53F7\u67E5\u770B"),(0,L.createElement)("ul",{className:"gb-pr-model-totals"},m.map(h=>(0,L.createElement)("li",{key:h.key,"data-bot-usage-agent":h.route},(0,L.createElement)("span",null,h.name+" \xB7 "+h.account),(0,L.createElement)(Mt,{totals:h.totals}))))),g.length>0&&(0,L.createElement)("details",null,(0,L.createElement)("summary",null,"\u6309\u6A21\u578B\u67E5\u770B"),(0,L.createElement)("ul",{className:"gb-pr-model-totals"},g.map(h=>(0,L.createElement)("li",{key:h.key},(0,L.createElement)("span",null,h.label),(0,L.createElement)(Mt,{totals:h.totals}))))),(0,L.createElement)(ka,{history:i.history})):!l.error&&(0,L.createElement)("p",{className:"gb-pr-muted",role:"status"},"\u6B63\u5728\u8BFB\u53D6\u7EDF\u8BA1\u2026"),i?.asOf&&(0,L.createElement)("small",{className:"gb-pr-muted"},"\u5305\u62EC\u5B83\u7684\u79C1\u804A\u3001\u7FA4\u804A\u548C\u66F4\u65E9\u7684\u4F1A\u8BDD\u6BB5\uFF0C\u4E0D\u542B\u5176\u4ED6 Bot\u3002\u66F4\u65B0\u4E8E "+bn(i.asOf))),d?.quotaSupported&&(0,L.createElement)("section",{className:"gb-pr-section","data-bot-quota":!0},(0,L.createElement)(Sa,{key:d.route+":"+(d.accountId??""),client:e,kind:nn(d.route),id:d.accountId,disabled:!d.available,readOnly:o}),(0,L.createElement)("small",{className:"gb-pr-muted"},"\u989D\u5EA6\u5C5E\u4E8E"+b+"\uFF0C\u7528\u540C\u4E00\u8D26\u53F7\u7684\u5176\u4ED6 Bot \u4E5F\u4F1A\u6D88\u8017\u3002")),r&&(0,L.createElement)("button",{type:"button",className:"gb-pr-back gb-bot-usage-all","data-usage-action":"all",onClick:r},"\u67E5\u770B\u5168\u90E8\u672C\u5730 Agent \u7528\u91CF",(0,L.createElement)("span",{"aria-hidden":!0}," \u203A")))}function Ca({provider:e,period:t,setPeriod:n,usageError:a,history:o=!1,accountList:r=[]}){let s=e?.periods?.[t];if(o){let c=(e?.accounts??[]).filter(l=>(l.attribution==="unknown"||l.attribution==="sandbox"&&!r.some(i=>i.id===l.accountId&&!i.removed))&&(l.periods?.[t]?.reports||l.periods?.[t]?.unreported));return c.length?(0,L.createElement)("details",{className:"gb-pr-extra"},(0,L.createElement)("summary",null,"\u5386\u53F2\u8D26\u53F7\u4E0E\u672A\u5F52\u5C5E\u7684\u8BB0\u5F55"),c.map(l=>(0,L.createElement)("div",{key:l.attribution+":"+l.accountId},(0,L.createElement)("strong",null,l.attribution==="unknown"?"\u672A\u5F52\u5C5E\u8D26\u53F7":l.accountId),(0,L.createElement)(Fd,{row:l,period:t})))):null}return(0,L.createElement)("div",{className:"gb-pr-section"},(0,L.createElement)("div",{className:"gb-pr-heading"},(0,L.createElement)("h4",null,"\u63D0\u4F9B\u5546\u4F1A\u8BDD\u7528\u91CF"),(0,L.createElement)(Mt,{totals:s})),(0,L.createElement)(xa,{period:t,setPeriod:n}),(0,L.createElement)(bo,{totals:s}),(0,L.createElement)(On,{totals:s}),(0,L.createElement)(ka,{history:e?.history}),a&&(0,L.createElement)("small",{className:"bt-error",role:"alert"},a))}var Vd=e=>e?.message||String(e);function bt({children:e,...t}){return(0,R.createElement)("button",{type:"button",className:"bt-soft bt-soft-sm",...t},e)}function Hd({value:e,opened:t}){let[n,a]=(0,R.useState)(!1),[o,r]=(0,R.useState)("");return(0,R.createElement)("div",{className:"gb-pr-commands"},(0,R.createElement)("span",{className:"gb-pr-hint",role:"status"},t?"\u5DF2\u6253\u5F00\u5BBF\u4E3B\u7EC8\u7AEF\uFF0C\u8BF7\u5B8C\u6210\u767B\u5F55\u540E\u6838\u9A8C\u8EAB\u4EFD\u3002":"\u5728\u8FD0\u884C Godbot Host \u7684\u4EA4\u4E92\u7EC8\u7AEF\u767B\u5F55"),(0,R.createElement)("code",{"data-account-login-command":!0},e),(0,R.createElement)("div",{className:"gb-pr-actions"},(0,R.createElement)(bt,{onClick:async()=>{try{await navigator.clipboard.writeText(e),a(!0),r("")}catch{r("\u8BF7\u9009\u4E2D\u4E0A\u65B9\u547D\u4EE4\u5E76\u590D\u5236\u3002")}}},n?"\u5DF2\u590D\u5236":"\u590D\u5236\u547D\u4EE4"),o&&(0,R.createElement)("small",{role:"status"},o)))}function ig({account:e,provider:t,kind:n,change:a,busy:o,readOnly:r,usageProps:s,SignIn:c,route:l,name:i,refresh:d}){let[u,m]=(0,R.useState)(!1),[g,b]=(0,R.useState)(""),[h,f]=(0,R.useState)(null),[y,x]=(0,R.useState)(!1),[k,I]=(0,R.useState)(!1),N=e.local&&typeof c=="function"&&!!l,P=t.defaultAvailable!==!1&&e.id===t.defaultAccountId,A=e.identity??{},$=e.available!==!1,z=A.checkedAt&&new Date(A.checkedAt),W=e.local?"\u672C\u673A":e.slotName,te=Dr[A.status]??"\u5C1A\u672A\u6838\u9A8C",ee=(ie,Ae)=>a("provider-account-"+ie,{kind:n,accountId:e.id,...Ae}),se=(ie,Ae,J,pe)=>(0,R.createElement)(bt,{"data-account-action":ie,disabled:o||r||pe,onClick:J},Ae);return(0,R.createElement)("article",{className:"gb-pr-account","data-account-id":e.id??"local","data-account-default":String(P)},(0,R.createElement)("div",{className:"gb-pr-account-head"},(0,R.createElement)("div",{className:"gb-pr-copy"},(0,R.createElement)("strong",null,e.name||W),(0,R.createElement)("small",{"data-account-identity":!0},[te,A.email&&A.email!==e.name&&A.email,e.local&&!$&&"\u672C\u673A\u672A\u68C0\u6D4B\u5230 CLI"].filter(Boolean).join(" \xB7 "))),P?(0,R.createElement)("span",{className:"gb-pr-default"},"\u9ED8\u8BA4\u8D26\u53F7"):se("default","\u8BBE\u4E3A\u9ED8\u8BA4",()=>ee("default"),!$)),(0,R.createElement)("div",{className:"gb-pr-actions"},se("check","\u6838\u9A8C\u8EAB\u4EFD",()=>ee("check"),!$),A.status!=="signed-in"&&se("login","\u767B\u5F55",async()=>{if(N){f(null),I(!0);return}let ie=await ee("login",{open:!0});ie&&f(ie)},!$)),(0,R.createElement)("details",{className:"gb-pr-more"},(0,R.createElement)("summary",{"data-account-action":"more"},"\u66F4\u591A\u64CD\u4F5C"),(0,R.createElement)("div",{className:"gb-pr-extra"},!e.local&&(0,R.createElement)("small",{className:"gb-pr-muted"},["\u9694\u79BB\u73AF\u5883",W,e.id].filter(Boolean).join(" \xB7 ")),z&&!Number.isNaN(z.getTime())&&(0,R.createElement)("small",{className:"gb-pr-muted"},"\u4E0A\u6B21\u6838\u9A8C \xB7 "+z.toLocaleString()),(0,R.createElement)("div",{className:"gb-pr-actions"},se("login-command","\u67E5\u770B\u767B\u5F55\u547D\u4EE4",async()=>{let ie=await ee("login");ie&&f(ie)},!$),A.status==="signed-in"&&se("login","\u91CD\u65B0\u767B\u5F55",async()=>{if(N){f(null),I(!0);return}let ie=await ee("login",{open:!0});ie&&f(ie)},!$),!u&&se("edit","\u7F16\u8F91\u540D\u79F0",()=>{b(e.customName??""),m(!0)}),!e.local&&!y&&se("remove","\u79FB\u51FA\u8D26\u53F7\u5217\u8868",()=>x(!0))),y&&(0,R.createElement)("div",{className:"gb-pr-extra"},(0,R.createElement)("small",{className:"gb-pr-muted"},"\u4ECE\u6B64\u63D0\u4F9B\u5546\u7684\u8D26\u53F7\u5217\u8868\u79FB\u51FA\u3002\u6C99\u7BB1\u767B\u5F55\u548C\u5DF2\u6709 Bot \u4F1A\u8BDD\u4F1A\u4FDD\u7559\u3002"),(0,R.createElement)("div",{className:"gb-pr-actions"},se("remove-confirm","\u786E\u8BA4\u79FB\u51FA",()=>ee("remove")),(0,R.createElement)(bt,{disabled:o,onClick:()=>x(!1)},"\u53D6\u6D88"))),u&&(0,R.createElement)("form",{className:"gb-pr-edit",onSubmit:async ie=>{ie.preventDefault(),await ee("save",{name:g.trim()})&&m(!1)}},(0,R.createElement)("label",null,"\u8D26\u53F7\u540D\u79F0",(0,R.createElement)("input",{className:"bt-input",autoFocus:!0,name:"accountAlias",value:g,maxLength:120,placeholder:e.slotName||e.name,disabled:o,onChange:ie=>b(ie.target.value)})),(0,R.createElement)("button",{type:"submit",className:"bt-send bt-soft-sm","data-account-action":"save",disabled:o||r},"\u4FDD\u5B58"),(0,R.createElement)(bt,{onClick:()=>m(!1),disabled:o},"\u53D6\u6D88")),e.workspaces?.length>0&&(0,R.createElement)("div",{className:"gb-pr-paths"},(0,R.createElement)("strong",null,"\u5DF2\u6388\u6743\u76EE\u5F55"),e.workspaces.map(ie=>(0,R.createElement)("div",{key:ie.hostPath},(0,R.createElement)("code",null,ie.hostPath),(0,R.createElement)("small",{className:"gb-pr-muted"},ie.readOnly?" \xB7 \u53EA\u8BFB":" \xB7 \u8BFB\u5199"),(0,R.createElement)("div",null,(0,R.createElement)("code",{className:"gb-pr-muted"},ie.guestPath))))))),(0,R.createElement)(Na,{...s,accountId:e.id,disabled:!$||o,readOnly:r,identityKey:[A.status,A.email,A.checkedAt].join("|")}),h?.command&&(0,R.createElement)(Hd,{key:h.command,value:h.command,opened:h.opened}),k&&N&&(0,R.createElement)(c,{route:l,name:i,onDone:()=>{ee("check").then(()=>d?.())},onClose:()=>I(!1)}))}function lg({row:e,change:t,busy:n,readOnly:a,enabled:o,usageProps:r,SignIn:s,refresh:c,openSandboxSettings:l}){let[i,d]=(0,R.useState)(!1),[u,m]=(0,R.useState)(""),[g,b]=(0,R.useState)(""),h=e.accounts.accounts,f=h.filter(N=>!N.removed&&(N.local||N.inUse||N.managed||N.identity?.status==="signed-in")),y=h.filter(N=>!f.includes(N)),x=y.find(N=>N.id===u)??y[0],k=y.filter(N=>!N.removed),I=N=>(0,R.createElement)(ig,{key:N.id===null?"host":"slot-"+N.id,account:N,provider:e.accounts,kind:e.kind,change:t,busy:n,readOnly:a,usageProps:r,SignIn:s,route:e.route,name:e.name,refresh:c});return(0,R.createElement)("section",{className:"gb-pr-section"},(0,R.createElement)("div",{className:"gb-pr-heading"},(0,R.createElement)("h4",null,"\u8FD0\u884C\u8D26\u53F7"),!a&&(0,R.createElement)(bt,{"data-agent-action":"add-account",disabled:n||i,onClick:()=>{m(y[0]?.id??""),b(""),d(!0)}},"\u6DFB\u52A0\u8D26\u53F7")),i&&(0,R.createElement)("div",{className:"bt-set-card gb-pr-box"},x?(0,R.createElement)("form",{className:"gb-pr-edit",onSubmit:async N=>{N.preventDefault(),await t("provider-account-save",{kind:e.kind,accountId:x.id,name:g.trim()})&&d(!1)}},(0,R.createElement)("label",null,"\u9694\u79BB\u73AF\u5883",(0,R.createElement)("select",{className:"bt-input",name:"accountSlot",value:x.id,onChange:N=>m(N.target.value)},y.map(N=>(0,R.createElement)("option",{key:N.id,value:N.id},N.slotName)))),(0,R.createElement)("label",null,"\u8D26\u53F7\u540D\u79F0",(0,R.createElement)("input",{className:"bt-input",name:"accountAlias",value:g,onChange:N=>b(N.target.value),maxLength:120,placeholder:"\u53EF\u9009"})),(0,R.createElement)("button",{type:"submit",className:"bt-send bt-soft-sm","data-account-action":"save",disabled:n},"\u4FDD\u5B58"),(0,R.createElement)(bt,{onClick:()=>d(!1),disabled:n},"\u53D6\u6D88")):(0,R.createElement)(R.Fragment,null,(0,R.createElement)("small",{className:"gb-pr-muted",role:"status"},o?v("There is no sandbox available for {provider}. Create one in Sandbox settings.",{provider:e.name}):v("Enable sandbox accounts and create an environment in Sandbox settings.")),(0,R.createElement)("div",{className:"gb-pr-actions"},l&&(0,R.createElement)(bt,{"data-agent-action":"sandbox-settings",onClick:()=>l(e.route)},v("Open Sandbox settings")),(0,R.createElement)(bt,{onClick:()=>d(!1)},"\u5173\u95ED")))),e.accounts.defaultAvailable===!1&&(0,R.createElement)("p",{className:"gb-pr-hint",role:"status"},"\u5F53\u524D\u9ED8\u8BA4\u8D26\u53F7\u5DF2\u4E0D\u53EF\u7528\uFF0C\u8BF7\u91CD\u65B0\u9009\u62E9\u9ED8\u8BA4\u8D26\u53F7\u3002"),(0,R.createElement)("div",{className:"bt-set-card"},f.map(I)),k.length>0&&(0,R.createElement)("details",{className:"gb-pr-missing"},(0,R.createElement)("summary",{"data-agent-action":"show-environments"},"\u53EF\u7528\u9694\u79BB\u73AF\u5883\uFF08"+k.length+"\uFF09"),(0,R.createElement)("div",{className:"bt-set-card"},k.map(I))))}function cg({row:e,AgentLogo:t,AgentForm:n,back:a,section:o,change:r,customAction:s,busy:c,readOnly:l,refresh:i,enabled:d,client:u,consumption:m,period:g,setPeriod:b,usageError:h,SignIn:f,openSandboxSettings:y}){let[x,k]=(0,R.useState)(""),[I,N]=(0,R.useState)(!1),P=typeof f=="function"&&e.signInMethods?.length>0,[A,$]=(0,R.useState)(!1),[z,W]=(0,R.useState)(!1),te=(0,R.useRef)(null);(0,R.useEffect)(()=>{te.current?.focus()},[]);let ee=o==="usage"?"\u5168\u90E8\u7528\u91CF":"\u63D0\u4F9B\u5546\u5217\u8868";return(0,R.createElement)("section",{className:"gb-pr-detail","data-provider-detail":e.route,"aria-label":e.name},(0,R.createElement)("button",{type:"button",className:"gb-pr-back",onClick:a,"aria-label":"\u8FD4\u56DE"+ee},(0,R.createElement)(Co,{name:"back",size:15}),ee),(0,R.createElement)("div",{className:"gb-pr-title"},(0,R.createElement)(t,{route:e.route,name:e.name,size:36}),(0,R.createElement)("h3",{ref:te,tabIndex:-1},e.name)),(0,R.createElement)(Ca,{provider:m,period:g,setPeriod:b,usageError:h}),!e.archived&&(0,R.createElement)("section",{className:"gb-pr-section"},(0,R.createElement)("h4",null,e.custom?"\u81EA\u5B9A\u4E49 ACP":"\u672C\u673A CLI"),(0,R.createElement)("div",{className:"bt-set-card gb-pr-box"},e.custom?(0,R.createElement)(R.Fragment,null,(0,R.createElement)("code",{className:"gb-pr-path"},[e.command,...e.args??[]].join(" ")),A?(0,R.createElement)(n,{initial:e,close:()=>$(!1),submit:se=>s("local-agent-update",{id:e.id,...se})}):(0,R.createElement)("div",{className:"gb-pr-actions"},(0,R.createElement)(bt,{"data-agent-action":"edit-custom",disabled:c||l,onClick:()=>$(!0)},"\u7F16\u8F91"),(0,R.createElement)(bt,{"data-agent-action":"remove-custom",disabled:c||l,onClick:async()=>{if(!z)return W(!0);await r("remove-custom",{id:e.id})&&a()}},z?"\u786E\u8BA4\u79FB\u9664":"\u79FB\u9664"),z&&(0,R.createElement)(bt,{onClick:()=>W(!1)},"\u53D6\u6D88"))):(0,R.createElement)(R.Fragment,null,(0,R.createElement)("div",{className:"gb-pr-inline"},(0,R.createElement)("strong",null,e.installed?"\u5DF2\u68C0\u6D4B\u5230":"\u672A\u68C0\u6D4B\u5230"),e.version&&(0,R.createElement)("span",{className:"gb-pr-muted"},e.version)),(0,R.createElement)("code",{className:"gb-pr-path"},e.path||e.command),!e.installed&&(0,R.createElement)("div",{className:"gb-pr-hint"},"\u5B89\u88C5 CLI \u540E\u5237\u65B0\uFF0C\u5373\u53EF\u5728\u672C\u673A\u4F7F\u7528\u3002 ",(0,R.createElement)("a",{href:_r(e.kind),target:"_blank",rel:"noreferrer"},e.kind?"\u5B89\u88C5\u6307\u5357":"\u67E5\u770B ACP \u5B89\u88C5\u76EE\u5F55")),(0,R.createElement)("div",{className:"gb-pr-actions"},(0,R.createElement)(bt,{"data-agent-action":"refresh",disabled:c,onClick:i},"\u5237\u65B0\u68C0\u6D4B"),!e.accounts&&e.installed&&e.signIn&&e.signedIn!==!0&&(0,R.createElement)(bt,{"data-agent-action":"sign-in",onClick:()=>{P?(k(""),N(!0)):k(e.signIn)}},"\u767B\u5F55")),typeof e.signedIn=="boolean"&&(0,R.createElement)("span",{className:"gb-pr-muted"},e.signedIn?"CLI \u5DF2\u767B\u5F55":"CLI \u672A\u767B\u5F55"),x&&(0,R.createElement)(Hd,{value:x}),I&&P&&(0,R.createElement)(f,{route:e.route,name:e.name,command:e.signIn,onDone:()=>{i()},onClose:()=>N(!1)})))),e.accounts?(0,R.createElement)(lg,{row:e,change:r,busy:c,readOnly:l,enabled:d,SignIn:f,refresh:i,openSandboxSettings:y,usageProps:{client:u,route:e.route,consumption:m,period:g}}):(0,R.createElement)(Na,{client:u,route:e.route,accountId:null,consumption:m,period:g,disabled:!e.installed,readOnly:l}),(0,R.createElement)(Ca,{provider:m,period:g,history:!0,accountList:e.accounts?.accounts??[]}))}function dg({rows:e,AgentLogo:t,select:n,focusRoute:a}){return(0,R.createElement)("ul",{className:"bt-set-card gb-pr-list"},e.map(o=>{let r=o.accounts,s=r?.defaultAvailable!==!1&&r?.accounts.find(d=>d.id===r.defaultAccountId),c=o.builtin?v("Built-in agent"):s?.id?"\u9996\u9009 \xB7 "+s.name:s?.identity?.email||o.path||(o.custom?o.command:"\u672C\u673A\u672A\u68C0\u6D4B\u5230 CLI"),l=typeof o.signedIn=="boolean"?o.signedIn?"\u672C\u673A\u5DF2\u767B\u5F55":"\u672C\u673A\u672A\u767B\u5F55":"",i=String(o.version??"").replace(/\s*\([^)]*\)\s*$/u,"").trim();return(0,R.createElement)("li",{key:o.route},(0,R.createElement)("button",{type:"button",className:"gb-pr-row","data-provider-route":o.route,ref:d=>{d&&a.current===o.route&&(d.focus(),a.current=null)},onClick:()=>n(o.route)},(0,R.createElement)(t,{route:o.route,name:o.name,size:30}),(0,R.createElement)("span",{className:"gb-pr-copy"},(0,R.createElement)("span",{className:"gb-pr-name"},o.name,i&&(0,R.createElement)("small",{className:"gb-pr-version"},i)),(0,R.createElement)("small",{className:"gb-pr-subtitle",title:c},c)),(0,R.createElement)("span",{className:"gb-pr-row-end"},o.accountCount?o.accountCount+" \u4E2A\u9694\u79BB\u8D26\u53F7":l,(0,R.createElement)("span",{"aria-hidden":!0},"\u203A"))))}))}function Kd({client:e,call:t,builtins:n,AgentLogo:a,AgentForm:o,readOnly:r,SignIn:s,initialSection:c="providers",initialRoute:l="",onNavigate:i,openSandboxSettings:d,builtin:u,builtinSettings:m}){let[g,b]=(0,R.useState)(null),[h,f]=(0,R.useState)(null),[y,x]=(0,R.useState)(!1),[k,I]=(0,R.useState)(""),[N,P]=(0,R.useState)(""),[A,$]=(0,R.useState)(!1),[z,W]=(0,R.useState)(!0),[te,ee]=(0,R.useState)("week"),se=!!(u&&l===u.route),ie=wa(t,c==="usage"||!!(l&&!se)),Ae=(0,R.useRef)(null),J=(0,R.useRef)(null),pe=(0,R.useRef)(0),Re=(0,R.useRef)(!1),ve=(0,R.useRef)(!1),je=(0,R.useCallback)(async(K=!1)=>{let O=++pe.current;W(!0);let[H,Ue]=await Promise.allSettled([t(K?"local-agent-refresh":"local-agents"),e.dispatch({action:"provider-accounts"})]);!ve.current||O!==pe.current||(H.status==="fulfilled"&&b(H.value),Ue.status==="fulfilled"&&f(Ue.value),P([H,Ue].filter(ze=>ze.status==="rejected").map(ze=>Vd(ze.reason)).join(" \xB7 ")),W(!1))},[e,t]);(0,R.useEffect)(()=>{if(se){J.current?.focus();return}return ve.current=!0,je(),()=>{ve.current=!1,pe.current++}},[je,se]);async function _e(K,O){await t(K,O),await je()}async function Ge(K,O={}){if(!(Re.current||r)){Re.current=!0,$(!0),P("");try{if(K==="remove-custom")return await _e("local-agent-remove",O),!0;let H=await e.dispatch({action:K,...O});return ve.current?(K==="provider-account-login"||(++pe.current,f(H),W(!1),window.dispatchEvent(new Event(un))),H):void 0}catch(H){ve.current&&P(Vd(H))}finally{Re.current=!1,ve.current&&$(!1)}}}let be=Mr(n,g,h),ke=ie.usage?.providers?.find(K=>K.route===l),Le=qd(l,be,ke),D=k.trim().toLowerCase(),S=(u?[{...u,builtin:!0},...be]:be).filter(K=>[K.name,K.route,K.command].some(O=>O?.toLowerCase().includes(D))),C=S.filter(K=>K.builtin||K.installed||K.isolated||K.custom||K.kind),_=S.filter(K=>!C.includes(K)),U=K=>i(c,K),Q=()=>{Ae.current=l,U("")},le=()=>je(!0),xe=K=>(0,R.createElement)(dg,{rows:K,AgentLogo:a,select:U,focusRoute:Ae});return(0,R.createElement)("div",{className:"gb-providers","data-godbot-provider-agents":!0},(0,R.createElement)("style",null,pn),se?(0,R.createElement)("section",{className:"gb-pr-detail","data-provider-detail":u.route,"aria-label":u.name},(0,R.createElement)("button",{type:"button",className:"gb-pr-back",onClick:Q,"aria-label":v("Back to local agents")},(0,R.createElement)(Co,{name:"back",size:15}),v("Local agents")),(0,R.createElement)("div",{className:"gb-pr-title"},(0,R.createElement)(a,{route:u.route,name:u.name,size:36}),(0,R.createElement)("h3",{ref:J,tabIndex:-1},u.name)),m()):(0,R.createElement)(R.Fragment,null,N&&(0,R.createElement)("div",{role:"alert",className:"bt-error"},N," ",(0,R.createElement)(bt,{onClick:()=>je(),disabled:z},"\u91CD\u8BD5")),!Le&&(0,R.createElement)("div",{className:"gb-pr-periods",role:"group","aria-label":"\u672C\u5730 Agent \u89C6\u56FE"},["providers","usage"].map(K=>(0,R.createElement)("button",{key:K,type:"button","data-agent-action":K,"aria-pressed":c===K,onClick:()=>i(K,"")},K==="usage"?"\u7528\u91CF":"\u63D0\u4F9B\u5546"))),Le?(0,R.createElement)(cg,{key:l,row:Le,AgentLogo:a,AgentForm:o,back:Q,section:c,change:Ge,customAction:_e,busy:A||z,readOnly:r,refresh:le,SignIn:s,enabled:h?.enabled,client:e,consumption:ke,period:te,setPeriod:ee,usageError:ie.error,openSandboxSettings:d}):c==="usage"?(0,R.createElement)(Wd,{rows:be,usage:ie,period:te,setPeriod:ee,select:U,client:e,readOnly:r,AgentLogo:a,focusRoute:Ae}):(0,R.createElement)(R.Fragment,null,(0,R.createElement)("div",{className:"gb-pr-heading"},(0,R.createElement)("h3",null,"\u672C\u5730 Agent"),(0,R.createElement)("div",{className:"gb-pr-actions"},(0,R.createElement)(bt,{"data-agent-action":"refresh",onClick:le,disabled:z||A},z?"\u6B63\u5728\u68C0\u6D4B\u2026":"\u5237\u65B0"),!r&&g?.available!==!1&&(0,R.createElement)(bt,{"data-agent-action":"add-custom",onClick:()=>x(!0),disabled:y||A},"\u6DFB\u52A0\u81EA\u5B9A\u4E49 Agent"))),y&&(0,R.createElement)("div",{className:"bt-set-card gb-pr-box"},(0,R.createElement)(o,{close:()=>x(!1),submit:K=>_e("local-agent-add",K)})),(0,R.createElement)("div",{className:"gb-pr-toolbar"},(0,R.createElement)("input",{type:"search",className:"bt-input",placeholder:"\u641C\u7D22\u63D0\u4F9B\u5546","aria-label":"\u641C\u7D22\u63D0\u4F9B\u5546",value:k,onChange:K=>I(K.target.value)})),!g&&z?(0,R.createElement)("p",{className:"gb-pr-muted",role:"status"},"\u6B63\u5728\u8BFB\u53D6\u672C\u673A Agent\u2026"):(0,R.createElement)(R.Fragment,null,g?.available===!1&&(0,R.createElement)("p",{className:"gb-pr-muted"},"\u5F53\u524D DSH \u65E0\u6CD5\u6CE8\u518C\u672C\u5730 Agent \u8DEF\u7531\u3002"),C.length>0&&xe(C),_.length>0&&(D?xe(_):(0,R.createElement)("details",{className:"gb-pr-missing"},(0,R.createElement)("summary",null,"\u5176\u4ED6\u5185\u7F6E\u63D0\u4F9B\u5546\uFF08"+_.length+"\uFF09"),xe(_))),!S.length&&(0,R.createElement)("p",{className:"gb-pr-muted"},"\u6CA1\u6709\u5339\u914D\u7684\u63D0\u4F9B\u5546\u3002")))))}var It=Ie(Be(),1);function Jd(e,t,n){let[a,o]=(0,It.useState)([]),[r,s]=(0,It.useState)(!1),[c,l]=(0,It.useState)(!1),i=(0,It.useRef)(0),d=(0,It.useCallback)(async(u=!1)=>{let m=++i.current;l(!0);let[g,b]=await Promise.allSettled([t(u?"local-agent-refresh":"local-agents"),n.dispatch({action:"provider-accounts"})]);m===i.current&&(o(jr(g.value,b.value)),l(!1),s(!0))},[t,n]);return(0,It.useEffect)(()=>{if(!e)return;let u=()=>{d()};return u(),window.addEventListener("godbot:sandbox-settings-changed",u),()=>{i.current++,window.removeEventListener("godbot:sandbox-settings-changed",u)}},[e,d]),{agents:a,known:r,scanning:c,refresh:()=>d(!0)}}var Yd=`
.gb-sandbox-binding{display:grid;gap:10px;min-width:0}
.gb-sandbox-binding h3{margin:0;color:var(--bt-ink);font-size:14px}
.gb-sandbox-fields{display:grid;gap:9px;min-width:0}
.gb-sandbox-fields .gb-field,.gb-sandbox-binding>.gb-field{display:grid;gap:5px;min-width:0;font-size:13px}
.gb-sandbox-fields select,.gb-sandbox-binding select{box-sizing:border-box;width:100%;min-width:0;min-height:32px;color:var(--bt-ink);background:var(--bt-main);border:1px solid var(--bt-line-2);border-radius:7px;padding:4px 7px;font:inherit}
.gb-sandbox-binding{padding:12px;border:1px solid var(--bt-line-2);border-radius:10px}
.gb-sandbox-binding>button{justify-self:start}
`;var ct=Ie(Be(),1);function Qd({bot:e,roster:t,actions:n,useLocalAgents:a,runModeNotes:o,avatarAfter:r,AgentLogo:s}){let{agents:c,known:l,scanning:i}=a(!0,n),[d,u]=(0,ct.useState)(""),[m,g]=(0,ct.useState)(""),[b,h]=(0,ct.useState)(!1),[f,y]=(0,ct.useState)(""),{traits:x,reset:k,onPickEffort:I,onPickOption:N}=Rs();if(!l)return(0,ct.createElement)("p",{className:"bt-model-choice-provider",role:"status"},"\u6B63\u5728\u68C0\u67E5\u672C\u673A Agent CLI\u2026");if(!c.length)return null;let P=c.find(W=>W.route===d),A=W=>(t.models??[]).find(te=>te.ref===W+"/default")?.name||"CLI \u9ED8\u8BA4\u6A21\u578B",$=W=>{W!==m&&k(),g(W)};async function z(){if(!(!P||P.disabled||i||b)){h(!0),y("");try{await n.godbot.changeProvider(e,P,m,n,r,x)}catch(W){y(W?.message||String(W))}finally{h(!1)}}}return(0,ct.createElement)("section",{className:"bt-model-chips","aria-label":"\u4F7F\u7528\u672C\u673A Agent"},(0,ct.createElement)("div",{className:"bt-model-choice-group"},(0,ct.createElement)("div",{className:"bt-model-choice-provider"},"\u4F7F\u7528\u672C\u673A Agent"),(0,ct.createElement)("div",{className:"bt-model-choice-chips"},c.map(W=>(0,ct.createElement)("button",{key:W.route,type:"button",className:"bt-model-chip",disabled:b||i||W.disabled,title:W.reason||W.accountLabel,"aria-pressed":d===W.route,onClick:()=>{u(W.route),$(W.route+"/default"),y("")}},(0,ct.createElement)(s,{route:W.route,name:W.name,size:18}),W.name," \xB7 ",W.reason||W.accountLabel||A(W.route),W.signedIn===!1?" \xB7 \u672A\u767B\u5F55":null))),P&&(0,ct.createElement)("div",{className:"bt-runmode-confirm"},!P.accountId&&!e.accountProfileId?(0,ct.createElement)(Ls,{bot:{id:e.id,name:e.name,model:m,...x},roster:t,actions:n,wide:!0,inline:!0,onPick:$,onPickEffort:I,onPickOption:N}):null,(0,ct.createElement)("ul",{className:"bt-runmode-notes"},o({bot:e,roster:t,target:m,agent:P}).map(W=>(0,ct.createElement)("li",{key:W},W))),(0,ct.createElement)("button",{type:"button",className:"bt-send",disabled:b,onClick:z},b?"\u6B63\u5728\u4FDD\u5B58\u2026":"\u4F7F\u7528 "+P.name)),f&&(0,ct.createElement)("p",{role:"alert",className:"bt-model-error"},f)))}var ot=Ie(Be(),1),ug={ready:"\u5DF2\u8FDE\u63A5",connecting:"\u8FDE\u63A5\u4E2D",error:"\u8FDE\u63A5\u5931\u8D25",pending:"\u7B49\u5F85\u6388\u6743"};function Xd({client:e,bot:t,sessionId:n}){let[a,o]=(0,ot.useState)(!1),[r,s]=(0,ot.useState)(null),[c,l]=(0,ot.useState)("");return(0,ot.useEffect)(()=>{if(!a)return;let i=!0,d,u=async()=>{try{let m=await e.dispatch({action:"connector.tools",botId:t.id,sessionId:n});i&&(s(m),l(""))}catch(m){i&&(s(null),l(m.message))}i&&(d=setTimeout(u,3e3))};return u(),()=>{i=!1,clearTimeout(d)}},[e,t.id,n,a]),(0,ot.createElement)("details",{className:"bt-drawer-model",onToggle:i=>o(i.currentTarget.open)},(0,ot.createElement)("summary",{className:"bt-section-title"},"\u8FDE\u63A5\u5668\u5DE5\u5177"),c&&(0,ot.createElement)("p",{role:"alert",className:"gb-error"},c),a&&!r&&!c&&(0,ot.createElement)("p",{role:"status"},"\u6B63\u5728\u8BFB\u53D6\u5DE5\u5177\u76EE\u5F55\u2026"),r&&(0,ot.createElement)("div",null,(0,ot.createElement)("p",null,"\u540E\u7AEF ",r.route||"\u7B49\u5F85\u9009\u62E9\u6A21\u578B"),!r.rows.length&&(0,ot.createElement)("p",null,"\u5C1A\u672A\u8FDE\u63A5\u5E94\u7528\u3002"),r.rows.map(pg)))}function pg(e){let t=e.tools.map(n=>{let a=n.reason||(n.listed?"\u6700\u8FD1\u76EE\u5F55\u5DF2\u5217\u51FA":"\u5C1A\u672A\u5728\u5F53\u524D\u76EE\u5F55\u4E2D\u89C2\u6D4B\u5230"),o=n.result&&(0,ot.createElement)("small",null," \xB7 \u6700\u8FD1\u8C03\u7528",n.result.error?"\u5931\u8D25":"\u6210\u529F"," ",new Date(n.result.at).toLocaleTimeString());return(0,ot.createElement)("li",{key:n.name},(0,ot.createElement)("code",null,n.name)," \xB7 ",a,o)});return(0,ot.createElement)("section",{key:e.id},(0,ot.createElement)("strong",null,e.name," \xB7 ",e.enabled?ug[e.state]??e.state:"\u8BE5\u6210\u5458\u5DF2\u505C\u7528",e.readOnly?" \xB7 \u53EA\u8BFB":""),t.length?(0,ot.createElement)("ul",null,t):(0,ot.createElement)("p",null,"\u6682\u65E0\u5DF2\u6302\u8F7D\u5DE5\u5177\u3002"))}var ue=Ie(Be(),1);var bg=2e3,gg=1600,mg=24,Zd=`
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
`;function fg({since:e}){let[t,n]=(0,ue.useState)(Date.now);return(0,ue.useEffect)(()=>{let a=setInterval(()=>n(Date.now()),1e3);return()=>clearInterval(a)},[]),Number.isFinite(e)?(0,ue.createElement)("span",{className:"gb-background-clock",title:new Date(e).toLocaleString()},v("Running for {time}",{time:Jr(Math.max(1e3,t-e))})):null}function hg({text:e,label:t}){let[n,a]=(0,ue.useState)(!1);return(0,ue.useEffect)(()=>{if(!n)return;let o=setTimeout(()=>a(!1),gg);return()=>clearTimeout(o)},[n]),(0,ue.createElement)("button",{type:"button",className:"gb-background-action",onClick:()=>{Ri(e).then(()=>a(!0),()=>{})}},n?v("Copied"):t)}function vg({actions:e,sessionId:t,task:n,open:a}){let[o,r]=(0,ue.useState)(a),[s,c]=(0,ue.useState)({}),[l,i]=(0,ue.useState)(0),d=(0,ue.useRef)(null),u=(0,ue.useRef)(!0);(0,ue.useEffect)(()=>{if(!o)return;let g=0,b=new AbortController,h=async()=>{try{let f=await e.backgroundOutput(t,n.id,b.signal);c({answer:f})}catch(f){if(b.signal.aborted)return;c(y=>({answer:y.answer,failed:f?.message||v("Could not read the output")}));return}b.signal.aborted||(g=setTimeout(h,bg))};return h(),()=>{b.abort(),clearTimeout(g)}},[o,t,n.id,l]),(0,ue.useLayoutEffect)(()=>{let g=d.current;g&&u.current&&(g.scrollTop=g.scrollHeight)},[s.answer?.output]);let m=s.answer;return(0,ue.createElement)("details",{className:"gb-background-output",open:o,onToggle:g=>r(g.currentTarget.open)},(0,ue.createElement)("summary",null,v("Recent output")),o&&(m===void 0&&!s.failed?(0,ue.createElement)("p",{className:"gb-background-note",role:"status"},v("Loading\u2026")):(0,ue.createElement)("div",{className:"gb-background-section"},m!==void 0&&(0,ue.createElement)("pre",{ref:d,className:"gb-execution-code",tabIndex:0,"data-gb-background-output":n.id,onScroll:g=>{let b=g.currentTarget;u.current=b.scrollHeight-b.scrollTop-b.clientHeight<mg}},m.output===""?v("No output yet"):m.output),m?.truncated&&(0,ue.createElement)("p",{className:"gb-background-note"},v("Showing the last {size} of {total}",{size:Uo(m.shownBytes),total:Uo(m.totalBytes)})),s.failed&&(0,ue.createElement)("p",{className:"gb-background-error",role:"alert"},s.failed," ",(0,ue.createElement)("button",{type:"button",className:"gb-background-action",onClick:()=>i(g=>g+1)},v("Retry"))))))}function yg({actions:e,sessionId:t,task:n}){let[a,o]=(0,ue.useState)("idle"),[r,s]=(0,ue.useState)(""),c=async()=>{o("stopping"),s("");try{await e.stopBackgroundTask(t,n.id)}catch(l){s(l?.message||v("Could not stop the task")),o("idle")}};return(0,ue.createElement)("div",{className:"gb-background-stop"},a==="confirm"&&(0,ue.createElement)("p",null,v("Stopping ends the command. The Bot is told and may reply.")),a==="idle"&&(0,ue.createElement)("button",{type:"button",className:"gb-background-action","data-danger":"","data-gb-background-stop":n.id,onClick:()=>o("confirm")},v("Stop task")),a==="confirm"&&(0,ue.createElement)("button",{type:"button",className:"gb-background-action","data-danger":"","data-gb-background-confirm":n.id,onClick:c},v("Confirm stop")),a==="confirm"&&(0,ue.createElement)("button",{type:"button",className:"gb-background-action",onClick:()=>o("idle")},v("Cancel")),a==="stopping"&&(0,ue.createElement)("button",{type:"button",className:"gb-background-action",disabled:!0},v("Stopping\u2026")),r&&(0,ue.createElement)("p",{className:"gb-background-error",role:"alert"},r))}function wg({actions:e,sessionId:t,task:n,outputOpen:a,readOnly:o}){let r=ri(n.kind,v),s=si(n,v);return(0,ue.createElement)("li",{className:"gb-background-task","data-kind":n.kind,"data-gb-background-task":n.id},(0,ue.createElement)("div",{className:"gb-background-head"},(0,ue.createElement)("span",{className:"gb-background-kind"},r),(0,ue.createElement)("span",{className:"gb-background-title"},s),n.agent&&(0,ue.createElement)("span",{className:"gb-background-agent"},n.agent),(0,ue.createElement)(fg,{since:n.since})),n.command&&(0,ue.createElement)("section",{className:"gb-background-section"},(0,ue.createElement)("header",null,(0,ue.createElement)("h4",null,v("Command")),(0,ue.createElement)(hg,{text:n.command,label:v("Copy command")})),(0,ue.createElement)("pre",{className:"gb-execution-code",tabIndex:0,"data-gb-background-command":n.id},n.command)),n.output&&(0,ue.createElement)(vg,{actions:e,sessionId:t,task:n,open:a}),n.stop&&!o&&(0,ue.createElement)(yg,{key:n.id,actions:e,sessionId:t,task:n}))}function eu({sessionId:e,useWork:t,readOnly:n,actions:a}){let o=t(c=>JSON.stringify(c.background?.[e]??[])),r=(0,ue.useMemo)(()=>ai({background:{[e]:JSON.parse(o)}},e),[o,e]),s=r.length===1;return(0,ue.createElement)(_t,{title:v("Background tasks"),close:a.closeBackgroundTasks,closeLabel:v("Close"),wide:!0},(0,ue.createElement)("div",{className:"gb-background","data-gb-background-tasks":e},(0,ue.createElement)("p",{className:"gb-background-note",role:"status"},r.length===0?v("All background tasks have ended"):v("Replies when done")),r.length>0&&(0,ue.createElement)("ul",{className:"gb-background-list"},r.map(c=>(0,ue.createElement)(wg,{key:c.id,actions:a,sessionId:e,task:c,outputOpen:s,readOnly:n})))))}var st=Ie(Be(),1);function xg({source:e,retry:t,navigation:n}){let a=(0,st.useSyncExternalStore)(e.subscribe,e.read,e.read),o=(0,st.useId)();if(!a)return null;let r=a.mode==="starting";return(0,st.createElement)("div",{className:"gb-theme gb-runtime","data-godbot-runtime":a.mode},(0,st.createElement)("dialog",{open:!0,className:"gb-modal","aria-labelledby":o,"aria-busy":r||void 0},(0,st.createElement)("header",{className:"gb-modal-head"},(0,st.createElement)("img",{className:"gb-runtime-mark",src:or,alt:""}),(0,st.createElement)("h2",{id:o},"Godbot \u56E2\u961F")),(0,st.createElement)("div",{className:"gb-modal-body"},r?(0,st.createElement)("p",{className:"gb-runtime-lead",role:"status"},(0,st.createElement)("span",{className:"gb-runtime-spin","aria-hidden":!0}),"\u6B63\u5728\u8FDE\u63A5\u56E2\u961F\u5DE5\u4F5C\u53F0\u2026"):(0,st.createElement)("p",{className:"gb-runtime-lead"},"\u56E2\u961F\u5DE5\u4F5C\u53F0\u6682\u65F6\u65E0\u6CD5\u6253\u5F00"),r?a.message&&(0,st.createElement)("small",null,a.message):(0,st.createElement)("p",{className:"gb-modal-note",role:"alert"},a.message||"\u6CA1\u6709\u6536\u5230 Godbot Host \u7684\u8FD0\u884C\u72B6\u6001\u3002"),(0,st.createElement)("div",{className:"gb-modal-actions"},(0,st.createElement)("button",{type:"button",onClick:n.back},"\u8FD4\u56DE dsh"),!r&&(0,st.createElement)("button",{type:"button",className:"gb-modal-primary",onClick:t},"\u91CD\u65B0\u8FDE\u63A5")))))}function tu(e,t,n,a){let o={mode:"starting"},r=!0,s,c,l=0,i=new Set,d={read:()=>o,subscribe(b){return i.add(b),()=>i.delete(b)}};function u(b){o=b;for(let h of i)h()}let m=e.slots.inject("shell.overlay",()=>e.slots.register({name:"shell.overlay",id:"godbot-runtime",order:100},()=>(0,st.createElement)(xg,{source:d,navigation:n,retry:g})));async function g(){clearTimeout(s),c?.(),c=void 0;let b=++l;u({mode:"starting"});try{let h=await t.snapshot();if(!r||b!==l)return;let f=h.workspaceRuntime??{mode:"unavailable",message:"\u5F53\u524D Godbot Host \u5C1A\u672A\u63D0\u4F9B\u56E2\u961F\u8FD0\u884C\u72B6\u6001\u3002"};f.mode==="embedded"?c=a(y=>{r&&u(y?{mode:"unavailable",message:y.message}:null)}):(u(f),f.mode==="starting"&&(s=setTimeout(g,1300)))}catch(h){r&&b===l&&u({mode:"unavailable",message:h.message||String(h)})}}return g(),()=>{r=!1,clearTimeout(s),c?.(),m(),i.clear()}}function nu(e,t){let n=!0;return(a,o)=>{let r=c=>c&&(a.byId[c]||a.roomsById[c]||a.agentOf[c]);if(!n)return o??a.mainBotId;n=!1;let s=a.byId[e];return s?s.sessionId??s.id??e:[e,o,t].find(r)??a.mainBotId}}var We=Ie(Be(),1);var $e=Ie(Be(),1);var ou={dailyTokens:"\u6BCF\u65E5 token",monthlyTokens:"\u6BCF\u6708 token",dailyUsd:"\u6BCF\u65E5\u4F30\u7B97\u7F8E\u5143",monthlyUsd:"\u6BCF\u6708\u4F30\u7B97\u7F8E\u5143"};function au({client:e,bots:t,models:n}){let[a,o]=(0,$e.useState)("profile"),[r,s]=(0,$e.useState)(null),[c,l]=(0,$e.useState)(""),[i,d]=(0,$e.useState)(!1);async function u(g,b){d(!0),l("");try{let h=await e.dispatch({action:b?"budget.configure":"budget.view",subject:g,settings:b});s(h),o(g)}catch(h){l(h.message)}finally{d(!1)}}(0,$e.useEffect)(()=>{u("profile")},[e]);let m=r?.settings;return(0,$e.createElement)("div",{className:"gb-card"},(0,$e.createElement)("form",{className:"gb-form",onSubmit:g=>{g.preventDefault(),u(new FormData(g.currentTarget).get("subject"))}},Fe("\u9002\u7528\u8303\u56F4",(0,$e.createElement)("select",{name:"subject",defaultValue:a,required:!0},(0,$e.createElement)("option",{value:"profile"},"\u6574\u4E2A profile"),t.map(g=>(0,$e.createElement)("option",{key:g.id,value:g.id},g.name)))),(0,$e.createElement)("button",{disabled:i},"\u67E5\u770B\u7528\u91CF\u4E0E\u8BBE\u7F6E")),c&&(0,$e.createElement)("p",{role:"alert",className:"gb-error"},c),m&&(0,$e.createElement)("form",{key:r.subject+"-"+JSON.stringify(m),className:"gb-form",onSubmit:g=>{g.preventDefault();try{let b=new FormData(g.currentTarget),h={stops:b.get("stops")};for(let y of Object.keys(ou))b.get(y)&&(h[y]=Number(b.get(y)));a==="profile"&&(h.rates=JSON.parse(b.get("rates")||"{}"));let f=n.find(y=>y.provider+"/"+y.model===b.get("backup"));f&&(h.backup={provider:f.provider,model:f.model}),u(a,h)}catch(b){l(b.message)}}},(0,$e.createElement)("p",null,"UTC \u4ECA\u65E5 "+r.daily.tokens+" token \xB7 \u672C\u6708 "+r.monthly.tokens+" token \xB7 \u5DF2\u5B9A\u4EF7\u90E8\u5206\u7EA6 $"+r.monthly.estimatedUsd.toFixed(4)),(0,$e.createElement)("p",null,"\u672C\u6708\u672A\u5B9A\u4EF7 "+r.monthly.unpricedCalls+" \u6B21\uFF0C\u672A\u62A5\u544A\u7528\u91CF "+r.monthly.unreported+" \u8F6E\u3002"),...(r.deferred??[]).map(g=>(0,$e.createElement)("p",{key:g.id},g.status==="unknown"?"\u6295\u9012\u7ED3\u679C\u5F85\u6838\u5BF9 \xB7 "+g.sessionId:"\u5DF2\u6682\u7F13 \xB7 "+g.sessionId+" \xB7 "+g.limit+" \xB7 "+new Date(g.resetsAt).toLocaleString())),...(r.fallback??[]).map(g=>(0,$e.createElement)("p",{key:g.from},g.active?g.from+" \u989D\u5EA6\u5DF2\u7528\u5C3D\uFF0C\u6B63\u5728\u4F7F\u7528 "+g.backup+"\u3002\u4E0B\u6B21\u5C1D\u8BD5\u539F\u6A21\u578B "+new Date(g.until).toLocaleString():g.recoveredAt?"\u5DF2\u6062\u590D "+g.from+" \xB7 "+new Date(g.recoveredAt).toLocaleString():"\u7B49\u5F85\u4E0B\u4E00\u6B21\u8C03\u7528\u6838\u5BF9 "+g.from)),...Object.entries(ou).map(([g,b])=>(0,$e.createElement)("label",{key:g,className:"gb-field"},b,(0,$e.createElement)("input",{name:g,type:"number",min:0,step:g.endsWith("Usd")?"any":"1",defaultValue:m[g]??"",placeholder:"\u65E0\u9650\u5236"}))),Fe("\u8FBE\u5230\u4E0A\u9650\u65F6\u6682\u505C",(0,$e.createElement)("select",{name:"stops",defaultValue:m.stops??"unattended"},(0,$e.createElement)("option",{value:"unattended"},"\u65E0\u4EBA\u503C\u5B88\u7684\u65B0\u4EFB\u52A1"),(0,$e.createElement)("option",{value:"all"},"\u6240\u6709\u65B0\u4EFB\u52A1"))),a==="profile"?Fe("\u6A21\u578B\u4F30\u4EF7\uFF08\u6BCF\u767E\u4E07 token \u7F8E\u5143\uFF09",(0,$e.createElement)("textarea",{name:"rates",defaultValue:JSON.stringify(m.rates??{},null,2),placeholder:'{"provider/model":{"input":1,"output":2}}'})):Fe("\u786E\u8BA4\u6A21\u578B\u989D\u5EA6\u8017\u5C3D\u65F6\u4F7F\u7528",(0,$e.createElement)("select",{name:"backup",defaultValue:m.backup?m.backup.provider+"/"+m.backup.model:""},(0,$e.createElement)("option",{value:""},"\u7B49\u5F85\u539F\u6A21\u578B\u6062\u590D"),...n.filter(g=>!g.provider.startsWith("local-")).map(g=>{let b=g.provider+"/"+g.model;return(0,$e.createElement)("option",{key:b,value:b},b)}))),(0,$e.createElement)("button",{disabled:i},"\u4FDD\u5B58\u7528\u91CF\u7B56\u7565")))}var De=Ie(Be(),1);function ru({client:e,team:t}){let[n,a]=(0,De.useState)(null),[o,r]=(0,De.useState)(null),[s,c]=(0,De.useState)(""),[l,i]=(0,De.useState)(!1),d=(b,h={})=>e.dispatch({action:"automation."+b,teamId:t.id,...h}),u=async()=>a(await d("list")),m=async(b,h)=>{i(!0),c(""),r(null);try{let f=await d(b,h);f.token&&r(f),await u()}catch(f){c(f.message)}finally{i(!1)}},g=(b,h,...f)=>(0,De.createElement)("form",{className:"gb-form",onSubmit:y=>{y.preventDefault(),l||m(b,h(new FormData(y.currentTarget)))}},...f);return(0,De.createElement)("details",{className:"gb-card",onToggle:b=>{b.currentTarget.open?u().catch(h=>c(h.message)):r(null)}},(0,De.createElement)("summary",null,"CI \u51ED\u636E"),(s||n?.listenError)&&(0,De.createElement)("p",{role:"alert",className:"gb-error"},s||n.listenError),n?.url&&(0,De.createElement)("p",null,"GODBOT_URL ",(0,De.createElement)("code",null,n.url)),g("grant",b=>({label:b.get("name"),scopes:b.getAll("scope"),targetId:b.get("targetId")}),Fe("\u51ED\u636E\u540D\u79F0",(0,De.createElement)("input",{name:"name",required:!0})),Fe("\u51ED\u636E\u6267\u884C\u76EE\u6807",(0,De.createElement)("select",{name:"targetId"},(0,De.createElement)("option",{value:""},"\u5DE5\u4F5C\u533A\u4EFB\u52A1\u548C\u5DE5\u4F5C\u6D41"),...(n?.targets??[]).map(b=>(0,De.createElement)("option",{key:b.id,value:b.id},(b.id.startsWith("room/")?"\u7FA4\u804A \xB7 ":"Bot \xB7 ")+b.name)))),gt(...[["run","\u6D3E\u5DE5"],["inspect","\u67E5\u770B\u4E0E\u7B49\u5F85"],["export","\u5BFC\u51FA\u8BC1\u636E"]].map(([b,h])=>(0,De.createElement)("label",{key:b},(0,De.createElement)("input",{type:"checkbox",name:"scope",value:b,defaultChecked:!0}),h))),(0,De.createElement)("button",{type:"submit",disabled:l},"\u7B7E\u53D1\u51ED\u636E")),...(n?.grants??[]).filter(b=>!b.revoked).map(b=>(0,De.createElement)("div",{key:b.id,className:"gb-row"},(0,De.createElement)("span",null,b.label+" \xB7 "+b.scopes.join(", ")),Me("\u64A4\u9500",()=>{m("revoke",{id:b.id})},{disabled:l}))),...(n?.reviews??[]).map(b=>(0,De.createElement)("section",{key:b.taskId},(0,De.createElement)("h4",null,b.title+" \xB7 "+b.targetId+" \xB7 R"+b.revision),(0,De.createElement)("pre",null,b.evidence),g("fullReview",h=>({runId:b.runId,taskId:b.taskId,revision:b.revision,...Object.fromEntries(h)}),Fe("\u5904\u7406\u51B3\u5B9A",(0,De.createElement)("select",{name:"decision"},(0,De.createElement)("option",{value:"accept"},"\u9A8C\u6536\u672C\u9879\u7ED3\u679C"),(0,De.createElement)("option",{value:"rework"},"\u9000\u56DE\u5E76\u91CD\u65B0\u6267\u884C\u6574\u6B21\u4EFB\u52A1"))),Fe("\u9A8C\u6536\u610F\u89C1",(0,De.createElement)("input",{name:"evidence",required:!0})),(0,De.createElement)("button",{type:"submit",disabled:l},"\u63D0\u4EA4\u9A8C\u6536")))),Me("\u5237\u65B0 CI \u72B6\u6001",()=>{u().catch(b=>c(b.message))}),o&&(0,De.createElement)("div",{role:"status"},(0,De.createElement)("p",null,"\u5C06\u4EE5\u4E0B\u51ED\u636E\u4FDD\u5B58\u5230 GODBOT_TOKEN_FILE\u3002\u4EC5\u663E\u793A\u4E00\u6B21\u3002"),(0,De.createElement)("code",null,o.url),(0,De.createElement)("pre",{"data-sensitive":!0},o.token),Me("\u5DF2\u4FDD\u5B58",()=>r(null))))}var V=Ie(Be(),1);var et=Ie(Be(),1);function go(e,t){if(typeof e!="string"||!e.trim())throw new Error(t+" is required");return e.trim()}function kg(e,t){if(!Array.isArray(e.nodes)||!e.nodes.length)throw new Error("A workflow needs at least one node");if(!Array.isArray(e.edges))throw new Error("Workflow edges must be an array");let n=new Map,a=new Map,o=e.nodes.map(l=>{let i=go(l?.id,"Node ID");if(n.has(i))throw new Error("Duplicate workflow node ID");if(n.set(i,[]),a.set(i,[]),!t.has(l.ownerId))throw new Error("Workflow node owner does not belong to this team");let d=l.join??"all";if(!["all","any"].includes(d))throw new Error("Workflow join must be all or any");return{id:i,ownerId:l.ownerId,title:go(l.title,"Node title"),criteria:go(l.criteria,"Acceptance criteria"),join:d}}),r=e.edges.map(l=>{if(!l||!n.has(l.to)||!a.has(l.from))throw new Error("Workflow edge references an unknown node");if(l.from===l.to)throw new Error("A workflow node cannot depend on itself");let i=n.get(l.to);if(i.some(b=>b.from===l.from))throw new Error("Duplicate workflow edge");let{from:d,to:u,when:m}=l;if(!["accepted","contains","not-contains"].includes(m))throw new Error("Unknown workflow edge condition");if(m!=="accepted"&&(typeof l.value!="string"||!l.value.trim()))throw new Error("A text condition needs a value");let g=m==="accepted"?{from:d,to:u,when:m}:{from:d,to:u,when:m,value:l.value};return i.push(g),a.get(d).push(u),g}),s=new Map(o.map(l=>[l.id,n.get(l.id).length])),c=o.filter(l=>!s.get(l.id)).map(l=>l.id);for(let l of c)for(let i of a.get(l))s.set(i,s.get(i)-1),s.get(i)||c.push(i);if(c.length!==o.length)throw new Error("Workflow dependencies contain a cycle");return{name:go(e.name,"Workflow name"),nodes:o,edges:r,incoming:n,order:c}}function su(e,t){let{name:n,nodes:a,edges:o}=kg(e,t);return{name:n,nodes:a,edges:o}}var iu="godbot-workflows/v1";function Ea(e,t,n=a=>a){return{name:n(e.name),nodes:e.nodes.map(({id:a,title:o,criteria:r,ownerId:s,join:c})=>{let l=t.get(s);if(!l)throw new Error("\u8BF7\u9009\u62E9\u6BCF\u4E2A\u5DE5\u4F5C\u6D41\u8282\u70B9\u7684\u8D1F\u8D23\u4EBA\u3002");return{id:a,title:n(o),criteria:n(r),ownerId:l,join:c}}),edges:e.edges.map(({from:a,to:o,when:r,value:s})=>r==="accepted"?{from:a,to:o,when:r}:{from:a,to:o,when:r,value:n(s)})}}function lu(e,t){let n=new Set(e.nodes.map(r=>r.ownerId)),a=new Map,o=[];for(let r of t){if(!n.has(r.id))continue;let s="bot-"+o.length;a.set(r.id,s),o.push({ref:s,name:r.name})}return{format:iu,bots:o,workflows:[Ea(e,a)]}}function cu(e){let t=JSON.parse(e);if(![iu,"godbot-team/v1"].includes(t?.format))throw new Error("\u8BF7\u9009\u62E9 Godbot \u5DE5\u4F5C\u6D41\u6216\u56E2\u961F\u6A21\u677F\u6587\u4EF6\u3002");if(!Array.isArray(t.bots)||!t.bots.length||t.bots.length>256)throw new Error("\u6A21\u677F\u7F3A\u5C11\u6709\u6548\u7684\u6210\u5458\u6E05\u5355\u3002");let n=new Set,a=t.bots.map(({ref:o,name:r})=>{if(typeof o!="string"||!/^[a-z][a-z0-9-]{0,45}$/.test(o)||n.has(o)||typeof r!="string"||!r.trim())throw new Error("\u6A21\u677F\u5305\u542B\u91CD\u590D\u6216\u65E0\u6548\u7684\u6210\u5458\u3002");return n.add(o),{ref:o,name:r}});if(!Array.isArray(t.workflows)||!t.workflows.length||t.workflows.length>100)throw new Error("\u8BF7\u9009\u62E9\u5305\u542B\u5DE5\u4F5C\u6D41\u7684\u6A21\u677F\u6587\u4EF6\u3002");return{bots:a,workflows:t.workflows.map(o=>su(o,n))}}function Sg(e,t){let n=lu(e,t),a=URL.createObjectURL(new Blob([JSON.stringify(n,null,2)],{type:"application/json"})),o=document.createElement("a");o.href=a,o.download="godbot-workflow.json",o.click(),setTimeout(()=>URL.revokeObjectURL(a),1e3)}function du({teamId:e,bots:t,workflow:n,client:a,onImported:o}){let[r,s]=(0,et.useState)(null),[c,l]=(0,et.useState)(0),[i,d]=(0,et.useState)(new Map),[u,m]=(0,et.useState)(""),[g,b]=(0,et.useState)(!1),h=(0,et.useRef)(0),f=(0,et.useRef)(!1),y=(0,et.useRef)(null);(0,et.useEffect)(()=>()=>{h.current++},[e]);let x=r?.workflows[c],k=new Set(x?.nodes.map(A=>A.ownerId)),I=r?.bots.filter(A=>k.has(A.ref))??[];async function N(A){let $=++h.current;if(m(""),s(null),!!A)try{if(A.size>4e6)throw new Error("\u6A21\u677F\u6587\u4EF6\u8D85\u8FC7 4 MB\u3002");let z=cu(await A.text());if($!==h.current)return;s(z),l(0),d(new Map(z.bots.map(W=>[W.ref,t.find(te=>te.name===W.name)?.id??""]))),y.current=null}catch(z){$===h.current&&m(z.message)}}async function P(){if(f.current)return;let A=h.current;f.current=!0,b(!0),m("");try{let $=Ea(x,i),z=JSON.stringify([e,$]);y.current?.key!==z&&(y.current={key:z,id:crypto.randomUUID()});let W=await a.dispatch({action:"workflow.save",teamId:e,...$,requestId:y.current.id});if(A!==h.current)return;await o(W),A===h.current&&s(null)}catch($){A===h.current&&m($.message)}finally{f.current=!1,A===h.current&&b(!1)}}return(0,et.createElement)("div",{className:"gb-stack"},gt(n&&Me("\u5BFC\u51FA\u5DE5\u4F5C\u6D41\u6A21\u677F",()=>{try{Sg(n,t),m("")}catch(A){m(A.message)}}),(0,et.createElement)("label",{className:"gb-workflow-file"},"\u5BFC\u5165\u5DE5\u4F5C\u6D41\u6A21\u677F",(0,et.createElement)("input",{type:"file",accept:".json,application/json",disabled:g,onChange:A=>{let $=A.target.files[0];A.target.value="",N($)}}))),x&&(0,et.createElement)("section",{className:"gb-card gb-form","aria-label":"\u5DE5\u4F5C\u6D41\u6A21\u677F\u9884\u89C8"},(0,et.createElement)("h3",null,"\u5BFC\u5165\u5DE5\u4F5C\u6D41"),r.workflows.length>1?Fe("\u9009\u62E9\u6A21\u677F\u4E2D\u7684\u5DE5\u4F5C\u6D41",(0,et.createElement)("select",{value:c,disabled:g,onChange:A=>l(Number(A.target.value))},r.workflows.map((A,$)=>xt(String($),A.name)))):(0,et.createElement)("strong",null,x.name),(0,et.createElement)("p",null,x.nodes.length+" \u4E2A\u8282\u70B9 \xB7 "+x.edges.length+" \u6761\u8FDE\u7EBF"),I.map(A=>(0,et.createElement)("label",{key:A.ref,className:"gb-field"},(0,et.createElement)("span",null,A.name+" \u5BF9\u5E94\u7684 Bot"),(0,et.createElement)("select",{value:i.get(A.ref)??"",disabled:g,onChange:$=>{let z=$.target.value;d(W=>new Map(W).set(A.ref,z))}},xt("","\u9009\u62E9\u8D1F\u8D23 Bot"),t.map($=>xt($.id,$.name))))),gt(Me("\u4FDD\u5B58\u5BFC\u5165\u7684\u5DE5\u4F5C\u6D41",P,{className:"gb-primary",disabled:g||I.some(A=>!i.get(A.ref))}),Me("\u53D6\u6D88\u5BFC\u5165",()=>{s(null),m("")},{disabled:g}))),u&&(0,et.createElement)("p",{role:"alert",className:"gb-error"},u))}var uu=`.gb-workflows { margin-block-end: 14px; }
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
`;var Ia={accepted:"\u9A8C\u6536\u901A\u8FC7",contains:"\u9A8C\u6536\u8BC1\u636E\u5305\u542B","not-contains":"\u9A8C\u6536\u8BC1\u636E\u4E0D\u5305\u542B"},Cg={all:"\u5168\u90E8\u6761\u4EF6\u6EE1\u8DB3",any:"\u4EFB\u4E00\u6761\u4EF6\u6EE1\u8DB3"},fo={pending:"\u5F85\u6D3E\u5DE5",skipped:"\u5DF2\u8DF3\u8FC7","needs-review":"\u5F85\u9A8C\u6536",running:"\u8FD0\u884C\u4E2D",completed:"\u5DF2\u5B8C\u6210"},gn=()=>({from:"",to:"",when:"accepted",value:""}),ho=156,Bn=58,Pn=72,Ta=34,mo=24;function Eg(e,t){let n=new Map(e.map(u=>[u.id,[]])),a=new Map(e.map(u=>[u.id,0])),o=new Map(e.map(u=>[u.id,0]));for(let u of t)n.get(u.from).push(u.to),a.set(u.to,a.get(u.to)+1);let r=e.filter(u=>!a.get(u.id)).map(u=>u.id);for(let u of r)for(let m of n.get(u))o.set(m,Math.max(o.get(m),o.get(u)+1)),a.set(m,a.get(m)-1),a.get(m)||r.push(m);let s=[];for(let u of e)(s[o.get(u.id)]??=[]).push(u);let c=Math.max(1,...s.map(u=>u.length)),l=new Map;for(let u of t)o.get(u.to)>o.get(u.from)+1&&l.set(u,14+l.size*12);let i=mo+l.size*12,d=new Map;return s.forEach((u,m)=>{u.forEach((g,b)=>d.set(g.id,{x:mo+m*(ho+Pn),y:i+(b+(c-u.length)/2)*(Bn+Ta)}))}),{positions:d,lanes:l,width:mo*2+Math.max(1,s.length)*(ho+Pn)-Pn,height:mo+i+c*(Bn+Ta)-Ta}}function Tg(e,t,n){if(!e.some(o=>o.id===n.from)||!e.some(o=>o.id===n.to))return"\u8BF7\u9009\u62E9\u8FDE\u7EBF\u7684\u8D77\u70B9\u548C\u7EC8\u70B9\u3002";if(n.from===n.to)return"\u8D77\u70B9\u548C\u7EC8\u70B9\u4E0D\u80FD\u662F\u540C\u4E00\u8282\u70B9\u3002";if(t.some(o=>o.from===n.from&&o.to===n.to))return"\u8FD9\u4E24\u4E2A\u8282\u70B9\u4E4B\u95F4\u5DF2\u6709\u8FDE\u7EBF\u3002";if(n.when!=="accepted"&&!n.value.trim())return"\u8BF7\u8F93\u5165\u8981\u5339\u914D\u7684\u9A8C\u6536\u8BC1\u636E\u6587\u672C\u3002";let a=new Set([n.to]);for(let o of a){if(o===n.from)return"\u6B64\u8FDE\u7EBF\u4F1A\u5F62\u6210\u5FAA\u73AF\uFF0C\u8BF7\u66F4\u6362\u8282\u70B9\u3002";for(let r of t)r.from===o&&a.add(r.to)}return""}function pu({nodes:e,edges:t,bots:n,selected:a,picking:o,onNode:r,onEdge:s,disabled:c,execution:l}){let{positions:i,lanes:d,width:u,height:m}=(0,V.useMemo)(()=>Eg(e,t),[e,t]),g="gb-arrow-"+(0,V.useId)().replace(/[^a-zA-Z0-9_-]/g,"");return e.length?(0,V.createElement)("div",{className:"gb-flow-scroll",role:"group","aria-label":l?"\u672C\u6B21\u8FD0\u884C\u7684\u8282\u70B9\u56FE":"\u5DE5\u4F5C\u6D41\u8282\u70B9\u56FE",tabIndex:0},(0,V.createElement)("div",{className:"gb-flow-canvas",style:{width:u,height:m}},(0,V.createElement)("svg",{className:"gb-flow-wires",width:u,height:m,"aria-hidden":!0},(0,V.createElement)("defs",null,(0,V.createElement)("marker",{id:g,markerWidth:8,markerHeight:8,refX:7,refY:4,orient:"auto"},(0,V.createElement)("path",{d:"M0,0 L8,4 L0,8 z",fill:"var(--bt-ink-2)"}))),t.map((b,h)=>{let f=i.get(b.from),y=i.get(b.to),x=f.x+ho,k=f.y+Bn/2,I=y.x-3,N=y.y+Bn/2,P=d.get(b),A=P===void 0?`M ${x} ${k} C ${x+Pn/2} ${k}, ${I-Pn/2} ${N}, ${I} ${N}`:`M ${x} ${k} H ${x+12} V ${P} H ${I-12} V ${N} H ${I}`;return(0,V.createElement)("g",{key:b.from+"/"+b.to},(0,V.createElement)("path",{d:A,fill:"none",stroke:"var(--bt-ink-2)",strokeWidth:1.7,strokeDasharray:b.when==="accepted"?void 0:"5 4",markerEnd:"url(#"+g+")"}),(0,V.createElement)("path",{d:A,fill:"none",stroke:"transparent",strokeWidth:14,className:"gb-flow-hit",style:l?{cursor:"default"}:void 0,onClick:()=>{c||s?.(h)}},(0,V.createElement)("title",null,Ia[b.when]+(b.value?" \xB7 "+b.value:""))))})),e.map(b=>{let h=i.get(b.id),f=l?.get(b.id),y=b.title||"\u672A\u547D\u540D\u8282\u70B9",x=l?fo[f?.status]||Sn(f?.status):n.find(k=>k.id===b.ownerId)?.name??"\u5F85\u6307\u5B9A\u8D1F\u8D23\u4EBA";return Me((0,V.createElement)("span",null,(0,V.createElement)("strong",null,y),(0,V.createElement)("small",null,x)),()=>r(b.id),{key:b.id,className:"gb-flow-node",style:{left:h.x,top:h.y,width:ho,height:Bn},"aria-label":l?"\u67E5\u770B\u8282\u70B9\u4EFB\u52A1 "+y+" \xB7 "+x:(o?"\u8FDE\u63A5\u5230 ":"\u9009\u62E9\u8282\u70B9 ")+y,"aria-pressed":l?void 0:a===b.id,"data-run-status":f?.status,disabled:c||o===b.id||l&&!f?.taskId})}))):Ht("\u6DFB\u52A0\u7B2C\u4E00\u4E2A\u8282\u70B9\uFF0C\u6307\u5B9A\u8D1F\u8D23 Bot\u548C\u9A8C\u6536\u6807\u51C6\u3002")}function Ig({runs:e,workflow:t,tasks:n,onTask:a,activeId:o,onSelect:r}){let s=e.filter(d=>d.workflowId===t.id),c=s.find(d=>d.id===o)??s[0],l=new Set(n.map(d=>d.id)),i=new Map(c?.nodes.map(d=>[d.nodeId,{status:d.status,taskId:l.has(d.taskId)?d.taskId:null}]));return(0,V.createElement)("section",{className:"gb-stack gb-flow-history","aria-label":"\u5DE5\u4F5C\u6D41\u8FD0\u884C\u8BB0\u5F55"},(0,V.createElement)("h3",null,"\u8FD0\u884C\u8BB0\u5F55"),s.length?(0,V.createElement)(V.Fragment,null,Fe("\u9009\u62E9\u8FD0\u884C\u8BB0\u5F55",(0,V.createElement)("select",{value:c.id,onChange:d=>r(d.target.value)},s.map(d=>xt(d.id,(Xn(d.createdAt)||d.id.slice(0,8))+" \xB7 v"+d.workflowRevision+" \xB7 "+(fo[d.status]||Sn(d.status)))))),(0,V.createElement)("div",{key:"details",className:"gb-stack"},gt(Vo(c.status,fo[c.status]||Sn(c.status)),(0,V.createElement)("small",null,c.id)),c.definition&&(0,V.createElement)("details",{className:"gb-flow-run-graph"},(0,V.createElement)("summary",null,"\u672C\u6B21\u8FD0\u884C\u7684\u6D41\u7A0B\u56FE"),(0,V.createElement)("small",null,c.name+" \xB7 v"+c.workflowRevision),(0,V.createElement)(pu,{nodes:c.definition.nodes,edges:c.definition.edges,execution:i,onNode:d=>a(i.get(d).taskId)})),(0,V.createElement)("ul",{className:"gb-flow-run-nodes"},c.nodes.map(d=>{let u=n.find(g=>g.id===d.taskId),m=d.title||u?.title||t.nodes.find(g=>g.id===d.nodeId)?.title||d.nodeId;return(0,V.createElement)("li",{key:d.nodeId},(0,V.createElement)("span",null,m),Vo(d.status,fo[d.status]||Sn(d.status)),d.taskId&&Me("\u67E5\u770B\u4EFB\u52A1",()=>a(d.taskId),{"aria-label":"\u67E5\u770B\u4EFB\u52A1 "+m,disabled:!u}))})))):Ht("\u8FD9\u4E2A\u5DE5\u4F5C\u6D41\u8FD8\u6CA1\u6709\u8FD0\u884C\u8BB0\u5F55\u3002"))}function bu({workspace:e,bots:t,tasks:n,client:a,refresh:o,readOnly:r,onTask:s,focusWorkflowId:c,focusRunId:l,onLocate:i}){let[d,u]=(0,V.useState)(null),[m,g]=(0,V.useState)(null),[b,h]=(0,V.useState)(!1),[f,y]=(0,V.useState)(""),[x,k]=(0,V.useState)(gn),[I,N]=(0,V.useState)(null),[P,A]=(0,V.useState)(""),[$,z]=(0,V.useState)(null),[W,te]=(0,V.useState)(!1),[ee,se]=(0,V.useState)(""),[ie,Ae]=(0,V.useState)(""),[J,pe]=(0,V.useState)(""),[Re,ve]=(0,V.useState)(l??""),[je,_e]=(0,V.useState)(0),[Ge]=(0,V.useState)(()=>{try{return zt(window.sessionStorage)}catch{return zt()}}),be=(0,V.useRef)(!1),ke=(0,V.useRef)(!1),Le=(0,V.useRef)(0),D=(0,V.useRef)(!1),E=e.id;(0,V.useEffect)(()=>(be.current=!0,()=>{be.current=!1}),[]),(0,V.useEffect)(()=>{let q=!0,ye;async function Ze(){let at=Le.current;try{let tt=await a.dispatch({action:"workflow.list",teamId:E});if(!q||at!==Le.current)return;u(tt),g(St=>St??tt.workflows.find(pt=>pt.id===c)??tt.workflows[0]??null),Ae("")}catch(tt){q&&at===Le.current&&Ae(tt.message||String(tt))}finally{q&&(ye=setTimeout(Ze,document.hidden?3e4:3500))}}return Ze(),()=>{q=!1,clearTimeout(ye)}},[a,E,je,c]);let S=d?.workflows.find(q=>q.id===m?.id),C=b?m:S??m??d?.workflows[0],_=C?.nodes.find(q=>q.id===f)??C?.nodes[0],U=W||r;function Q(){Le.current++,_e(q=>q+1)}D.current=b&&(m.id||m.name||m.nodes.length);function le(q){y(q?.nodes[0]?.id??""),k(gn()),N(null),A(""),z(null),se(""),pe(""),ve("")}function xe(q){let ye=q?d.workflows.find(Ze=>Ze.id===q):{name:"",nodes:[],edges:[]};g(ye),h(!q),le(ye),q&&i?.(q)}function K(q){if(b&&(m.id||m.name||m.nodes.length))return z({id:q});xe(q)}function O(q){U||(h(!0),g({...C,...q}),se(""),pe(""))}function H(){let q="node-"+crypto.randomUUID(),ye={id:q,title:"\u8282\u70B9 "+(C.nodes.length+1),ownerId:t.find(Ze=>Ze.id===e.leadId)?.id??t[0]?.id??"",criteria:"",join:"all"};O({nodes:[...C.nodes,ye]}),y(q),A("")}function Ue(q){O({nodes:C.nodes.map(ye=>ye.id===_.id?{...ye,...q}:ye)})}function ze(){let q=C.nodes.filter(ye=>ye.id!==_.id);O({nodes:q,edges:C.edges.filter(ye=>ye.from!==_.id&&ye.to!==_.id)}),y(q[0]?.id??""),qe()}function qe(){k(gn()),N(null),A("")}function fe(q){b||O({});let ye=C.edges[q];k({...gn(),...ye}),N(q),A(""),se("")}function Pe(q){P?(k({...gn(),from:P,to:q}),A(""),se("")):y(q)}function Ve(){let q=C.edges.filter((pt,vt)=>vt!==I),ye=Tg(C.nodes,q,x);if(ye)return se(ye);let{from:Ze,to:at,when:tt}=x,St={from:Ze,to:at,when:tt,...tt==="accepted"?{}:{value:x.value.trim()}};O({edges:I===null?[...q,St]:C.edges.map((pt,vt)=>vt===I?St:pt)}),qe()}async function Yt(q,ye,Ze){if(!ke.current){ke.current=!0,te(!0),pe(""),se("");try{let at={action:q,teamId:E,...ye},tt=await Ge.begin(at),St=await a.dispatch({...at,requestId:tt.id});if(Ge.complete(tt),!be.current)return;Ze(St),Q(),o()}catch(at){be.current&&(se(at.message||String(at)),Q())}finally{ke.current=!1,be.current&&te(!1)}}}function yo(){if(!C.name.trim())return se("\u8BF7\u8F93\u5165\u5DE5\u4F5C\u6D41\u540D\u79F0\u3002");if(!C.nodes.length)return se("\u8BF7\u81F3\u5C11\u6DFB\u52A0\u4E00\u4E2A\u8282\u70B9\u3002");let q=C.nodes.find(pt=>!pt.title.trim()||!pt.criteria.trim()||!t.some(vt=>vt.id===pt.ownerId));if(q)return y(q.id),se("\u8BF7\u586B\u5199\u6240\u9009\u8282\u70B9\u7684\u540D\u79F0\u3001\u8D1F\u8D23\u4EBA\u548C\u9A8C\u6536\u6807\u51C6\u3002");if(x.from||x.to||I!==null)return se("\u8BF7\u5148\u5E94\u7528\u6216\u53D6\u6D88\u6B63\u5728\u7F16\u8F91\u7684\u8FDE\u7EBF\u3002");let{id:ye,revision:Ze,name:at,nodes:tt,edges:St}=C;Yt("workflow.save",{...ye?{id:ye,expectedRevision:Ze}:{},name:at.trim(),nodes:tt,edges:St},pt=>{g(pt),u(vt=>({workflows:[pt,...(vt?.workflows??[]).filter(At=>At.id!==pt.id)],runs:vt?.runs??[]})),h(!1),pe("\u5DF2\u4FDD\u5B58\u5DE5\u4F5C\u6D41 v"+pt.revision),i?.(pt.id)})}function wo(){let{id:q,revision:ye}=C;Yt("workflow.run",{id:q,expectedRevision:ye},Ze=>{u(at=>({workflows:at.workflows,runs:[Ze,...at.runs.filter(tt=>tt.id!==Ze.id)]})),ve(Ze.id),pe("\u5DF2\u542F\u52A8\u5DE5\u4F5C\u6D41 v"+ye),i?.(q,Ze.id)})}function Qt(q){u(ye=>({workflows:[q,...(ye?.workflows??[]).filter(Ze=>Ze.id!==q.id)],runs:ye?.runs??[]})),D.current||ke.current?z({id:q.id}):(g(q),h(!1),le(q),i?.(q.id)),Q()}let yt={disabled:U},Xt=()=>[xt("","\u8BF7\u9009\u62E9"),...C.nodes.map(q=>xt(q.id,q.title||"\u672A\u547D\u540D\u8282\u70B9"))],Mn=b&&S&&S.revision!==C.revision;function ht(q,ye){b||O({}),k({...x,[q]:ye}),se(""),A("")}return(0,V.createElement)("section",{className:"gb-section gb-stack gb-workflows","aria-label":"\u5DE5\u4F5C\u6D41"},(0,V.createElement)("style",null,uu),(0,V.createElement)("div",{className:"gb-sectionhead"},(0,V.createElement)("h2",null,"\u5DE5\u4F5C\u6D41"),gt(Me("\u65B0\u5EFA\u5DE5\u4F5C\u6D41",()=>K(""),{disabled:U||!d||!t.length}),C?.id&&Me("\u8FD0\u884C\u5DE5\u4F5C\u6D41",wo,{className:"gb-primary",disabled:U||b||!!x.from||!!x.to}))),(0,V.createElement)("fieldset",{className:"gb-flow-files",disabled:U},(0,V.createElement)(du,{teamId:E,bots:t,workflow:d?.workflows.find(q=>q.id===C?.id),client:a,onImported:Qt})),ie&&(0,V.createElement)("div",{className:"gb-alert",role:"alert"},ie," ",Me("\u91CD\u65B0\u52A0\u8F7D",Q)),!d&&!ie&&Ht("\u6B63\u5728\u8BFB\u53D6\u5DE5\u4F5C\u6D41\u2026"),d&&!C&&Ht(t.length?"\u8FD8\u6CA1\u6709\u4FDD\u5B58\u7684\u5DE5\u4F5C\u6D41\u3002":"\u5728 Bot \u8BBE\u7F6E\u4E2D\u521B\u5EFA Bot \u540E\u5373\u53EF\u5206\u914D\u5DE5\u4F5C\u6D41\u8282\u70B9\u3002"),d?.workflows.length>0&&Fe("\u9009\u62E9\u5DE5\u4F5C\u6D41",(0,V.createElement)("select",{value:C?.id||"",disabled:W,onChange:q=>K(q.target.value)},!C?.id&&xt("","\u65B0\u5DE5\u4F5C\u6D41"),d.workflows.map(q=>xt(q.id,q.name)))),$&&(0,V.createElement)("div",{className:"gb-alert",role:"alert"},"\u653E\u5F03\u672A\u4FDD\u5B58\u7684\u66F4\u6539\uFF1F",gt(Me("\u653E\u5F03\u66F4\u6539",()=>xe($.id)),Me("\u7EE7\u7EED\u7F16\u8F91",()=>z(null)))),C&&(0,V.createElement)("div",{className:"gb-stack"},Fe("\u5DE5\u4F5C\u6D41\u540D\u79F0",(0,V.createElement)("input",{...yt,value:C.name,onChange:q=>O({name:q.target.value})})),(0,V.createElement)("div",{className:"gb-sectionhead"},(0,V.createElement)("h3",null,"\u8282\u70B9\u4E0E\u8FDE\u7EBF"),Me("\u6DFB\u52A0\u8282\u70B9",H,{disabled:U||!t.length})),P&&gt((0,V.createElement)("p",{role:"status"},"\u8BF7\u9009\u62E9\u8FDE\u7EBF\u7684\u7EC8\u70B9\u8282\u70B9\u3002"),Me("\u53D6\u6D88\u9009\u62E9",qe)),(0,V.createElement)(pu,{nodes:C.nodes,edges:C.edges,selected:_?.id,bots:t,picking:P,onNode:Pe,onEdge:fe,disabled:W}),_&&(0,V.createElement)("div",{className:"gb-flow-panel"},Fe("\u8282\u70B9\u540D\u79F0",(0,V.createElement)("input",{...yt,value:_.title,onChange:q=>Ue({title:q.target.value})})),Fe("\u8D1F\u8D23\u4EBA",(0,V.createElement)("select",{...yt,value:_.ownerId,onChange:q=>Ue({ownerId:q.target.value})},t.map(q=>xt(q.id,q.name)))),Fe("\u9A8C\u6536\u6807\u51C6",(0,V.createElement)("textarea",{...yt,value:_.criteria,rows:2,onChange:q=>Ue({criteria:q.target.value})})),Fe("\u6C47\u5408\u6761\u4EF6",(0,V.createElement)("select",{...yt,value:_.join??"all",onChange:q=>Ue({join:q.target.value})},Object.entries(Cg).map(([q,ye])=>xt(q,ye)))),gt(Me("\u4ECE\u6B64\u8282\u70B9\u8FDE\u7EBF",()=>{b||O({}),qe(),A(_.id),k({...gn(),from:_.id})},{disabled:U||C.nodes.length<2}),Me("\u5220\u9664\u8282\u70B9",ze,{disabled:U,className:"gb-danger"}))),C.nodes.length>1&&(0,V.createElement)("div",{className:"gb-stack gb-flow-links"},(0,V.createElement)("h3",null,"\u8FDE\u7EBF"),C.edges.length>0&&(0,V.createElement)("ul",{className:"gb-flow-edge-list"},C.edges.map((q,ye)=>{let Ze=at=>C.nodes.find(tt=>tt.id===at)?.title||"\u672A\u547D\u540D\u8282\u70B9";return(0,V.createElement)("li",{key:q.from+"/"+q.to},Me(Ze(q.from)+" \u2192 "+Ze(q.to)+" \xB7 "+Ia[q.when]+(q.value?" "+q.value:""),()=>fe(ye),{disabled:U,"aria-pressed":I===ye}))})),(0,V.createElement)("div",{className:"gb-flow-panel"},Fe("\u8D77\u70B9",(0,V.createElement)("select",{...yt,value:x.from,onChange:q=>ht("from",q.target.value)},Xt())),Fe("\u7EC8\u70B9",(0,V.createElement)("select",{...yt,value:x.to,onChange:q=>ht("to",q.target.value)},Xt())),Fe("\u8FDE\u7EBF\u6761\u4EF6",(0,V.createElement)("select",{...yt,value:x.when,onChange:q=>ht("when",q.target.value)},Object.entries(Ia).map(([q,ye])=>xt(q,ye)))),x.when!=="accepted"&&Fe("\u5339\u914D\u6587\u672C",(0,V.createElement)("input",{...yt,value:x.value,onChange:q=>ht("value",q.target.value)})),gt(Me(I===null?"\u6DFB\u52A0\u8FDE\u7EBF":"\u66F4\u65B0\u8FDE\u7EBF",Ve,{disabled:U||!x.from||!x.to}),I!==null&&Me("\u5220\u9664\u8FDE\u7EBF",()=>{O({edges:C.edges.filter((q,ye)=>ye!==I)}),qe()},{disabled:U}),(I!==null||x.from||x.to)&&Me("\u53D6\u6D88\u8FDE\u7EBF\u7F16\u8F91",qe,{disabled:W})))),Mn&&(0,V.createElement)("div",{className:"gb-alert",role:"alert"},"\u5DE5\u4F5C\u6D41\u5DF2\u88AB\u66F4\u65B0\u3002",Me("\u8F7D\u5165\u6700\u65B0\u7248\u672C",()=>K(S.id))),ee&&(0,V.createElement)("p",{className:"gb-alert",role:"alert"},ee),J&&(0,V.createElement)("p",{role:"status"},J),b&&gt(Me("\u4FDD\u5B58\u5DE5\u4F5C\u6D41",yo,{className:"gb-primary",disabled:U||Mn}),C.id&&Me("\u64A4\u9500\u66F4\u6539",()=>xe(C.id),{disabled:W})),C.id&&!b&&(0,V.createElement)("details",null,(0,V.createElement)("summary",null,"\u4ECE CI \u8FD0\u884C \xB7 v"+C.revision),(0,V.createElement)("code",{className:"gb-flow-command"},"godbot run --workflow "+C.id+" --revision "+C.revision+" --wait")),C.id&&(0,V.createElement)(Ig,{key:C.id,runs:d?.runs??[],workflow:C,tasks:n,activeId:Re,onTask:s,onSelect:q=>{ve(q),i?.(C.id,q)}})))}var Qe=Ie(Be(),1);var Ag={none:"\u672A\u5171\u4EAB",view:"\u67E5\u770B",chat:"\u804A\u5929\u548C\u4E0A\u4F20",manage:"\u7BA1\u7406\u4E0E\u5BA1\u6279"};function gu({team:e,client:t}){let[n,a]=(0,Qe.useState)(null),[o,r]=(0,Qe.useState)(""),[s,c]=(0,Qe.useState)(""),[l,i]=(0,Qe.useState)(!1),d=(b,h={})=>t.dispatch({action:"automation.people."+b,teamId:e.id,...h});async function u(){a(await d("list"))}async function m(b,h){i(!0),c(""),r("");try{let f=await d(b,h);f.url&&r(f.url),await u()}catch(f){c(f.message)}finally{i(!1)}}let g=b=>(0,Qe.createElement)("form",{key:b.id+JSON.stringify(b.permissions),className:"gb-form",onSubmit:h=>{h.preventDefault();let f=new FormData(h.currentTarget),y=[...f].filter(([x,k])=>x!=="oidcEmail"&&k!=="none");m("permissions",{id:b.id,revision:b.revision??0,permissions:Object.fromEntries(y),...n.sso?{oidcEmail:f.get("oidcEmail")}:{}})}},(0,Qe.createElement)("h4",null,b.name),...n.resources.map(h=>Fe(h.name+" \xB7 "+{native:"\u539F\u751F",bot:"Bot",room:"\u7FA4"}[h.kind],(0,Qe.createElement)("select",{name:h.id,defaultValue:b.permissions[h.id]||"none"},...Object.entries(Ag).map(([f,y])=>(0,Qe.createElement)("option",{key:f,value:f},y))))),(0,Qe.createElement)("button",{type:"submit",disabled:l},"\u4FDD\u5B58\u6743\u9650"),n.sso&&Fe("\u7EC4\u7EC7\u8D26\u53F7\u90AE\u7BB1",(0,Qe.createElement)("input",{type:"email",name:"oidcEmail",defaultValue:b.oidcEmail??""})),Me("\u751F\u6210\u65B0\u8BBE\u5907\u9080\u8BF7",()=>{m("invite",{id:b.id})},{disabled:l}),Me("\u64A4\u9500\u8BE5\u7528\u6237",()=>{m("revoke",{id:b.id})},{disabled:l}));return(0,Qe.createElement)("details",{className:"gb-card",onToggle:b=>{b.currentTarget.open?u().catch(h=>c(h.message)):r("")}},(0,Qe.createElement)("summary",null,"\u591A\u4EBA\u5171\u4EAB\u4E0E\u5BA1\u8BA1"),(0,Qe.createElement)("p",null,"\u6309\u4EBA\u9009\u62E9\u53EF\u89C1\u4F1A\u8BDD\u3002\u5171\u4EAB\u540E\uFF0C\u8BE5\u4F1A\u8BDD\u5DF2\u6709\u7684\u6D88\u606F\u3001\u4EFB\u52A1\u8BC1\u636E\u548C\u9644\u4EF6\u4E5F\u53EF\u8BFB\u53D6\u3002"),s&&(0,Qe.createElement)("p",{role:"alert",className:"gb-error"},s),(0,Qe.createElement)("form",{className:"gb-form",onSubmit:b=>{b.preventDefault();let h=new FormData(b.currentTarget);m("invite",{name:h.get("name"),email:h.get("email")})}},Fe("\u7528\u6237\u540D\u79F0",(0,Qe.createElement)("input",{name:"name",required:!0,maxLength:100})),n?.sso&&Fe("\u7EC4\u7EC7\u8D26\u53F7\u90AE\u7BB1",(0,Qe.createElement)("input",{name:"email",type:"email",placeholder:"\u53EF\u9009"})),(0,Qe.createElement)("button",{type:"submit",disabled:l},"\u521B\u5EFA\u4E2A\u4EBA\u9080\u8BF7")),o&&(0,Qe.createElement)("div",{role:"status","data-sensitive":!0},(0,Qe.createElement)("p",null,"\u4E2A\u4EBA\u9080\u8BF7\u53EF\u7528\u4E00\u6B21\uFF0C15 \u5206\u949F\u5185\u6709\u6548\u3002"),(0,Qe.createElement)("code",null,o)),...(n?.people??[]).filter(b=>!b.revoked).map(g),!!n?.audit.length&&(0,Qe.createElement)("details",null,(0,Qe.createElement)("summary",null,"\u64CD\u4F5C\u8BB0\u5F55"),(0,Qe.createElement)("ul",null,...n.audit.map(b=>(0,Qe.createElement)("li",{key:b.id},b.createdAt+" \xB7 "+(n.people.find(h=>h.id===b.actor)?.name??b.actor)+" \xB7 "+b.action+(b.resource?" \xB7 "+b.resource:""))))))}function Rg(e){let[t,n]=(0,We.useState)(null),[a,o]=(0,We.useState)(""),[r,s]=(0,We.useState)(null),[c]=(0,We.useState)(()=>{try{return zt(window.sessionStorage)}catch{return zt()}}),[l,i]=(0,We.useState)([]),d=(0,We.useRef)(0),u=(0,We.useRef)(new Set),m=(0,We.useRef)(!1),g=(0,We.useCallback)(async()=>{let h=++d.current;try{let f=await e.dispatch({action:"team-workspace.management"});if(!f?.workspace?.id||!Array.isArray(f.bots)||!Array.isArray(f.tasks))throw new Error("\u5C1A\u672A\u53D6\u5F97 Bot \u56E2\u961F\u7684\u4EFB\u52A1\u677F\u3002");m.current&&h===d.current&&(n(f),o(""))}catch(f){m.current&&h===d.current&&o(f.message||String(f))}},[e]);(0,We.useEffect)(()=>{m.current=!0;let h,f=!1,y=async()=>{await g(),f||(h=setTimeout(y,document.hidden?8e3:1300))},x=()=>{document.hidden||g()};return y(),document.addEventListener("visibilitychange",x),()=>{m.current=!1,f=!0,d.current++,clearTimeout(h),document.removeEventListener("visibilitychange",x)}},[g]);let b=async(h,f)=>{let y=`${h.action}/${h.taskId??h.id??h.ownerId??""}`;if(u.current.has(y))return{ok:!1};u.current.add(y),i([...u.current]),s(null);let x;try{let k=await c.begin(h);x=await e.dispatch({...h,requestId:k.id}),c.complete(k)}catch(k){return m.current&&s({message:k.message||String(k),retry:()=>b(h,f)}),{ok:!1}}finally{m.current&&await g(),u.current.delete(y),m.current&&i([...u.current])}return m.current&&f?.(x),{ok:!0,value:x}};return{data:t,refresh:g,run:b,offline:a,error:r,clearError:()=>s(null),pending:l.length>0}}function mu({client:e,actions:t,page:n,focus:a,readOnly:o}){let{data:r,run:s,refresh:c,pending:l,error:i,offline:d,clearError:u}=Rg(e),m=r?.workspace,g=r?.bots??[],b=!!(o||r?.readOnly),h=y=>t.openWorkBoard({taskId:y});function f(y){t.closeSettings(),t.openSession(y.id)}return(0,We.createElement)("div",{className:"gb-task-settings gb-stack"},(0,We.createElement)("div",{className:"gb-row gb-task-toolbar"},n==="tasks"&&(0,We.createElement)("button",{type:"button",className:"bt-soft bt-soft-sm",onClick:()=>t.openWorkBoard(a?.taskId?{taskId:a.taskId}:{})},"\u6253\u5F00\u5DE5\u4F5C\u770B\u677F"),(0,We.createElement)("button",{type:"button",className:"bt-soft bt-soft-sm",onClick:c},"\u5237\u65B0"),n==="tasks"&&!b&&(0,We.createElement)("button",{type:"button",className:"bt-send bt-soft-sm",onClick:()=>t.openSettings("automation",{kind:"workflow"})},"\u5B89\u6392\u5DE5\u4F5C\u6D41")),d&&(0,We.createElement)("div",{className:"gb-alert",role:"status"},"\u8FDE\u63A5\u4E2D\u65AD\uFF0C\u6B63\u5728\u91CD\u8BD5 \xB7 "+d),i&&(0,We.createElement)("div",{className:"gb-alert",role:"alert"},(0,We.createElement)("span",null,i.message),gt(Me("\u91CD\u8BD5\u539F\u8BF7\u6C42",i.retry),Me("\u5173\u95ED",u))),m?n==="limits"?!b&&(0,We.createElement)(au,{client:e,bots:g,models:r.dshModels??[]}):(0,We.createElement)("div",{className:"gb-stack"},(0,We.createElement)(vl,{workspace:m,bots:g,tasks:r.tasks,run:s,pending:l,readOnly:b,focusTask:a,openBot:f}),(0,We.createElement)(bu,{key:JSON.stringify([a?.workflowId,a?.workflowRunId]),workspace:m,bots:g,tasks:r.tasks,client:e,refresh:c,readOnly:b,focusWorkflowId:a?.workflowId,focusRunId:a?.workflowRunId,onTask:h,onLocate:(y,x)=>t.locationRoute?.navigate(zr("tasks",{workflowId:y,workflowRunId:x}))}),!b&&(0,We.createElement)(ru,{client:e,team:m}),!b&&(0,We.createElement)(gu,{client:e,team:m})):Ht("\u6B63\u5728\u8BFB\u53D6 Bot \u56E2\u961F\u2026"))}function Aa(e){return Object.values(e.sessions.list.getSnapshot().byId??{}).find(t=>t?.retainedBy?.mainView>0)?.id}function fu({current:e,onEmpty:t,waitMs:n,schedule:a=setTimeout,cancel:o=clearTimeout}){let r,s,c=0,l=!1;function i(){o(s),s=void 0,r=void 0}function d(u){return!l&&(!r||u===r.target)}return{open(u,m,g){if(l)return;let b=++c,h=()=>!l&&c===b,f=e(),y=r?.target===u;i(),(f!==u||y||g!==void 0)&&(r={from:f,target:u});let x=I=>{throw h()&&(i(),g!==void 0&&e()==null&&t(u)),I},k=()=>{if(h()){r&&(s=a(()=>{!h()||!r||(i(),e()==null&&t(u))},n));try{m(u)}catch(I){x(I)}}};return g===void 0?k():g().then(I=>(k(),I),x)},observe(u){r&&u!=null&&u!==r.from&&u!==r.target&&(c+=1,i())},async recover(u,m){let g=e();if(!d(g))return;let b=c;m&&await m(),d(g)&&c===b&&e()===g&&u()},dispose(){l=!0,i()}}}var Lg=new Map([["local-claude-code","Claude Code"],["local-codex-cli","Codex"],["local-antigravity","Antigravity"]]),Ra=new Set(["model","effort","permissions"]),Og=3e4,La=new WeakMap,hu="godbot:bot-goal";function vu(e,t,n,{goalFace:a}={}){let o=new Map,r;try{r=globalThis.sessionStorage}catch{}let s=zt(r),c=new Map,l=new Map;function i(y){let x=e.getSnapshot(),k=x.byId?.[y.sessionId];if(x.readOnly||!k||x.roomsById?.[y.sessionId]||(k.sessionId??k.id)!==y.sessionId)return;let I=k.model??k.appliedModel??x.defaultModel,N=typeof I=="string"?I.split("/")[0]:void 0,P=Lg.get(N);if(P)return{botId:k.id,agent:P,route:N,key:JSON.stringify([k.id,y.sessionId,I,k.workDir,x.workspace])}}function d(y){let x=o.get(y.botId);return x?.key===y.key&&x.expires>Date.now()||(x={key:y.key,expires:1/0},o.set(y.botId,x),x.ready=Promise.resolve().then(()=>n.slashCommands({botId:y.botId})).then(k=>(k=k.filter(I=>I.name!=="goal"),x.commands=k,x.expires=Date.now()+Og,k),k=>{throw o.get(y.botId)===x&&o.delete(y.botId),k})),x}function u(y,x){if(i(y)?.key!==x.key)throw new Error("Bot \u7684\u8FD0\u884C\u8BBE\u7F6E\u6216\u5BF9\u8BDD\u5DF2\u5207\u6362\uFF0C\u8BF7\u91CD\u65B0\u9009\u62E9\u547D\u4EE4\u3002")}function m(y,x,k){let I=k.name;return{name:I,token:"/"+I+" ",hint:k.inputHint||k.description,async submit(N,P,A){if(u(y,x),A?.length)throw new Error("\u8BF7\u5C06\u9644\u4EF6\u4F5C\u4E3A\u5355\u72EC\u7684\u6D88\u606F\u53D1\u9001\uFF0C\u539F\u751F\u547D\u4EE4\u4EC5\u63A5\u6536\u6587\u672C\u3002");if(k.kind==="terminal")return Ra.has(I)&&!N.trim()?(t.openBotDetails(x.botId),{kind:"success"}):I==="status"&&!N.trim()?(t.showDetails(y.sessionId),{kind:"success"}):{kind:"error",text:Ra.has(I)?`\u8BF7\u4F7F\u7528 /${I} \u6253\u5F00\u8FD9\u4E2A Bot \u7684\u8BBE\u7F6E\u5E76\u9009\u62E9\u503C\u3002`:`/${I} \u9700\u8981\u5728 ${x.agent} \u7EC8\u7AEF\u4E2D\u4F7F\u7528\u3002`};let $={botId:x.botId,sessionId:y.sessionId,expectedRoute:x.route,name:I,args:N},z=await s.begin($);return await n.runSlash({...$,requestId:z.id}),s.complete(z),{kind:"success"}}}}async function g(y,x){let k=c.get(y.sessionId),I=k&&a?.(),{token:N="goal",...P}=I??{},A=I?await k.resolveClaim("/"+N,x).catch(()=>{}):void 0;if(A===void 0){l.delete(y.sessionId);return}return l.set(y.sessionId,A),{...P,name:"goal",value:hu}}let b=(y,x)=>y?.find(k=>"/"+k.name===x),h=(y,x)=>x==="/goal"&&e.getSnapshot().byId?.[y.sessionId]!==void 0;async function f(y,x,k){let I=i(y);if(!I||!x?.startsWith("/")||x.length<2||h(y,x))return;let N=await d(I).ready;k?.throwIfAborted(),u(y,I);let P=b(N,x);if(P)return m(y,I,P)}return{trigger:"/",name:"godbot-native-agent",order:-100,showGroupTitle:!1,usesHostGoal:h,accepts:y=>!!i(y),attach(y,x){return c.set(y,x),()=>{c.get(y)===x&&(c.delete(y),l.delete(y))}},async candidates(y,{position:x,query:k,signal:I}){let N=i(y);if(!N||x!=="leading")return[];let[P,A]=await Promise.all([d(N).ready,k===""?g(y,I):void 0]);if(I?.throwIfAborted(),i(y)?.key!==N.key)return[];let $=k.toLowerCase(),z=P.filter(te=>te.name.toLowerCase().includes($));if($){let te=({name:ee})=>ee.toLowerCase()===$?0:ee.toLowerCase().startsWith($)?1:2;z.sort((ee,se)=>te(ee)-te(se))}let W=z.map(te=>{let ee=te.kind!=="terminal"?"":Ra.has(te.name)?"Bot \u8BBE\u7F6E":te.name==="status"?"\u4F1A\u8BDD\u72B6\u6001":"CLI \u7EC8\u7AEF";return{name:"/"+te.name,section:N.agent,value:N.key,description:[ee,te.description].filter(Boolean).join(" \xB7 "),hint:te.inputHint}});return A?[A,...W]:W},onPick({action:y,session:x,candidate:k}){if(y==="drill")return;if(k.value===hu){let A=l.get(x.sessionId);return A?{claim:A}:void 0}let I=i(x);if(!I||k.value!==I.key)return;let N=o.get(I.botId),P=N?.key===I.key&&b(N.commands,k.name);if(P)return{claim:m(x,I,P)}},matchSpace(y,x){let k=i(y);if(!k)return;let I=o.get(k.botId),N=I?.key===k.key&&b(I.commands,x);if(N)return{claim:m(y,k,N)}},async matchEnter(y,x,k,I){let N=await f(y,x.trim().split(/\s/u,1)[0],k);if(N){if(I?.attachments>0)throw new Error("\u8BF7\u5C06\u9644\u4EF6\u4F5C\u4E3A\u5355\u72EC\u7684\u6D88\u606F\u53D1\u9001\uFF0C\u539F\u751F\u547D\u4EE4\u4EC5\u63A5\u6536\u6587\u672C\u3002");return{claim:N}}},matchClaim:f}}function yu(e,t,n){if(!e)return;let a=La.get(e);if(a?.source===t)return a.count++,a.release;let o={sessionId:n},r=t.attach?.(n,e),s=e.adjudicate,c=e.resolveClaim,l=e.arbitrate,i=async(f,y,x)=>await t.matchEnter(o,f,y,x)??s.call(e,f,y,x),d=async(f,y)=>await t.matchClaim(o,f,y)??c.call(e,f,y);e.adjudicate=i,e.resolveClaim=d;let u=e.menu?.getSnapshot(),m=!1,g=e.menu?.subscribe(()=>{let f=e.menu.getSnapshot();!f.open||f.generation!==u?.generation?m=!1:f.groups===u.groups&&f.highlight!==u.highlight&&(m=!0);let y=f.groups.find(k=>k.source===t.name),x=u?.groups.some(k=>k.source===t.name&&k.status==="pending");u=f,!m&&x&&y?.status==="ready"&&y.items.length&&f.highlight?.source!==t.name&&e.hover(t.name,0)}),b=(f,y)=>{if(!y&&u?.open&&u.hit?.position==="leading"&&(f==="enter"||f==="tab")){if(f==="enter"&&!m&&t.usesHostGoal(o,"/"+u.hit.query))return"pass";let x=u.groups.find(k=>k.source===t.name);if(!m&&x?.status==="pending"&&t.accepts(o))return"consumed";if(f==="enter"&&u.highlight?.source===t.name&&x?.items[u.highlight.index]?.name==="/"+u.hit.query)return"pass"}return l.call(e,f,y)};l&&(e.arbitrate=b);let h={source:t,count:1,release(){--h.count>0||(g?.(),r?.(),e.adjudicate===i&&(e.adjudicate=s),e.resolveClaim===d&&(e.resolveClaim=c),e.arbitrate===b&&(e.arbitrate=l),La.delete(e))}};return La.set(e,h),h.release}var wu=`.gb-automation, .gb-auto-list-view, .gb-auto-editor, .gb-auto-fields, .gb-auto-detail, .gb-auto-history, .gb-auto-issued {
  display: grid;
  align-content: start;
  gap: 14px;
  min-width: 0;
}
.gb-automation { font-size: 13px; line-height: 1.45; }
.gb-automation :is(h3, h4, p) { margin: 0; }
.gb-automation :is(h3, h4, strong, code, .gb-auto-error) { overflow-wrap: anywhere; }
.gb-auto-toolbar, .gb-auto-actions, .gb-auto-filters {
  display: flex;
  align-items: center;
  flex-wrap: wrap;
  gap: 8px;
}
.gb-auto-toolbar { justify-content: space-between; }
.gb-auto-filters { gap: 3px; }
.gb-auto-filters button {
  border: 0;
  border-radius: 7px;
  background: transparent;
  padding: 6px 9px;
  font: inherit;
  color: var(--bt-ink-2);
  cursor: pointer;
}
.gb-auto-filters button:hover { background: var(--bt-hover); }
.gb-auto-filters button[aria-pressed=true] { background: var(--bt-active); color: var(--bt-ink); font-weight: 600; }
.gb-auto-new { display: inline-flex; align-items: center; gap: 5px; }
.gb-auto-new svg, .gb-auto-chevron svg { width: 14px; height: 14px; }
.gb-auto-list { overflow: hidden; }
.gb-auto-row {
  display: grid;
  grid-template-columns: auto minmax(0, 1fr) auto auto auto;
  gap: 11px;
  align-items: center;
  width: 100%;
  border: 0;
  background: transparent;
  padding: 12px 14px;
  font: inherit;
  color: var(--bt-ink);
  text-align: left;
  cursor: pointer;
}
.gb-auto-row:hover, .gb-auto-row[aria-expanded=true] { background: var(--bt-hover); }
.gb-auto-row:focus-visible { outline-offset: -3px; }
.gb-auto-row-main { display: grid; gap: 3px; min-width: 0; }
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
.gb-auto-state { white-space: nowrap; }
.gb-auto-state[data-state=overdue], .gb-auto-error { color: var(--bt-danger); }
.gb-auto-next { text-align: right; font-variant-numeric: tabular-nums; }
.gb-auto-chevron { grid-column: -2; color: var(--bt-ink-3); line-height: 0; }
.gb-auto-row[aria-expanded=true] .gb-auto-chevron { transform: rotate(90deg); }
.gb-auto-detail { padding: 13px 14px 15px; border-top: 1px solid var(--bt-line); }
.gb-auto-history { gap: 9px; border-top: 1px solid var(--bt-line); padding-top: 10px; }
.gb-auto-history ol { display: grid; gap: 9px; margin: 0; padding: 0; list-style: none; }
.gb-auto-history li { display: grid; gap: 6px; min-width: 0; }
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
.gb-auto-days { grid-column: 1 / -1; display: flex; flex-wrap: wrap; gap: 7px 12px; min-width: 0; }
.gb-auto-days label, .gb-auto-check { display: inline-flex; align-items: center; gap: 5px; }
.gb-auto-footer { justify-content: flex-end; }
.gb-auto-issued button { justify-self: start; }
.gb-auto-chat-chip {
  display: inline-flex;
  flex: 0 1 auto;
  align-items: center;
  gap: 6px;
  height: 28px;
  max-width: min(240px, 28vw);
  margin-inline: 6px 0;
  padding: 0 9px;
  border: 1px solid var(--bt-line);
  border-radius: 14px;
  background: var(--bt-hover);
  color: var(--bt-ink-2);
  font: inherit;
  font-size: 12px;
  cursor: pointer;
}
.gb-auto-chat-chip:hover, .gb-auto-chat-chip[aria-expanded=true] {
  color: var(--bt-ink);
  border-color: var(--bt-line-2);
}
.gb-auto-chat-chip > :is(svg, small) { flex: none; }
.gb-auto-chat-chip > span { overflow: hidden; text-overflow: ellipsis; white-space: nowrap; }
@media (max-width: 680px) {
  .gb-auto-grid { grid-template-columns: minmax(0, 1fr); }
  .gb-auto-row { grid-template-columns: auto minmax(0, 1fr) auto auto; gap: 5px 8px; }
  .gb-auto-next { grid-row: 2; grid-column: 2 / 4; text-align: left; }
  .gb-auto-chevron { grid-row: 1; }
}
`;var M=Ie(Be(),1);var ku={person:"\u4EBA\u5DE5",schedule:"\u65E5\u7A0B",workflow:"\u4EBA\u5DE5\u542F\u52A8\u5DE5\u4F5C\u6D41",ci:"CI",webhook:"Webhook",github:"GitHub",handoff:"Bot \u8F6C\u6D3E",service:"\u540E\u53F0\u670D\u52A1",unknown:"\u5F85\u786E\u8BA4",unattended:"\u65E0\u4EBA\u503C\u5B88",any:"\u5168\u90E8\u6765\u6E90"},Ma=({title:e,action:t=null,className:n="",children:a})=>(0,M.createElement)("section",{className:`bt-set-section ${n}`.trim()},t?(0,M.createElement)("div",{className:"bt-la-sec-head"},(0,M.createElement)("h3",null,e),t):e?(0,M.createElement)("h3",null,e):null,(0,M.createElement)("div",{className:"bt-set-card"},a)),Da=({label:e,hint:t,children:n,className:a=""})=>(0,M.createElement)("div",{className:`bt-set-row ${a}`.trim()},(0,M.createElement)("div",{className:"bt-set-copy"},(0,M.createElement)("span",null,e),t?(0,M.createElement)("span",{className:"bt-set-hint"},t):null),n?(0,M.createElement)("div",{className:"bt-set-control"},n):null);function _a(e,t,n="list"){let[a,o]=(0,M.useState)(),[r,s]=(0,M.useState)(!1),[c,l]=(0,M.useState)(""),i=(0,M.useRef)(!1),d=(0,M.useCallback)((m,g)=>e.dispatch({action:t+"."+m,...g}),[e,t]);(0,M.useEffect)(()=>{let m=!1;return d(n).then(g=>{m||o(g)},g=>{m||l(g.message)}),()=>{m=!0}},[d,n]);async function u(m,g,b){if(!i.current){i.current=!0,s(!0),l("");try{let h=await d(m,g);b?b(h,o):o(h)}catch(h){l(h.message)}finally{i.current=!1,s(!1)}}}return{busy:r,error:c,data:a,perform:u,setError:l}}var xu={title:"\u4EA4\u4ED8\u786E\u8BA4",parameters:{summary:"string"},functions:["bot-status"],view:{type:"stack",children:[{type:"text",text:"{{bot_name}} \u63D0\u4EA4\u4E86\u4EA4\u4ED8\u7ED3\u679C"},{type:"callout",text:"{{summary}}"},{type:"confirm",id:"check-deliverable",confirmLabel:"\u786E\u8BA4",cancelLabel:"\u8981\u6C42\u4FEE\u6539"}]}},mn=e=>JSON.stringify(e,null,2);function Su({client:e,roster:t,Section:n,Row:a}){let o=n??Ma,r=a??Da,{data:s,busy:c,error:l,setError:i,perform:d}=_a(e,"components"),[u,m]=(0,M.useState)(""),[g,b]=(0,M.useState)(()=>mn(xu)),[h,f]=(0,M.useState)(),y=s?.components.find(I=>I.name===u),x=!!t.readOnly||c||!s;function k(I){try{let N=JSON.parse(g);I==="preview"?d(I,{template:N},f):d(I,{name:u,template:N})}catch{i("\u7EC4\u4EF6\u5B9A\u4E49\u987B\u4E3A\u6709\u6548 JSON")}}return(0,M.createElement)("div",{className:"bt-settings-form"},l&&(0,M.createElement)("p",{role:"alert",className:"bt-danger",style:{margin:"0 0 12px"}},l),s&&(0,M.createElement)(o,{title:"\u4E1A\u52A1\u7EC4\u4EF6"},(0,M.createElement)(r,{label:"\u9009\u62E9\u7EC4\u4EF6",hint:"\u9009\u62E9\u5DF2\u6709\u7EC4\u4EF6\u4FEE\u6539\uFF0C\u6216\u521B\u5EFA\u65B0\u7EC4\u4EF6"},(0,M.createElement)("select",{className:"bt-select","aria-label":"\u9009\u62E9\u7EC4\u4EF6",value:y?u:"",onChange:I=>{let N=s.components.find(P=>P.name===I.target.value);m(N?.name??""),b(mn(N?.draft??xu)),f(void 0)}},(0,M.createElement)("option",{value:""},"\u65B0\u5EFA\u7EC4\u4EF6"),...s.components.map(I=>(0,M.createElement)("option",{key:I.name,value:I.name},I.name+(I.published?" \xB7 v"+I.published.version:" \xB7 \u8349\u7A3F")))))),(0,M.createElement)("form",{className:"bt-automation-form",onSubmit:I=>{I.preventDefault(),k("save")}},(0,M.createElement)(o,{title:y?"\u7F16\u8F91\u7EC4\u4EF6\u5B9A\u4E49":"\u65B0\u5EFA\u7EC4\u4EF6\u5B9A\u4E49"},(0,M.createElement)(r,{label:"\u7EC4\u4EF6\u540D\u79F0",hint:"\u5C0F\u5199\u5B57\u6BCD\u5F00\u5934\uFF0C\u652F\u6301\u5C0F\u5199\u5B57\u6BCD\u3001\u6570\u5B57\u4E0E\u8FDE\u5B57\u7B26"},(0,M.createElement)("input",{className:"bt-input","aria-label":"\u7EC4\u4EF6\u540D\u79F0",value:u,onChange:I=>m(I.target.value),required:!0,pattern:"[a-z][a-z0-9-]*",maxLength:40})),(0,M.createElement)("div",{className:"bt-set-row bt-set-paste"},(0,M.createElement)("div",{className:"bt-set-copy"},(0,M.createElement)("span",null,"\u7EC4\u4EF6\u5B9A\u4E49"),(0,M.createElement)("span",{className:"bt-set-hint"},"JSON \u683C\u5F0F\u7684\u7EC4\u4EF6\u89C6\u56FE\u4E0E\u53C2\u6570\u5B9A\u4E49")),(0,M.createElement)("textarea",{rows:12,className:"bt-input bt-input-area","aria-label":"\u7EC4\u4EF6\u5B9A\u4E49",value:g,onChange:I=>{b(I.target.value),f(void 0)},spellCheck:!1})),(0,M.createElement)("div",{className:"bt-automation-form-foot"},(0,M.createElement)("button",{type:"button",className:"bt-soft bt-soft-sm",disabled:x,onClick:()=>k("preview")},"\u9884\u89C8\u5B9A\u4E49"),(0,M.createElement)("button",{type:"submit",className:"bt-send bt-soft-sm",disabled:x},"\u4FDD\u5B58\u8349\u7A3F")),h&&(0,M.createElement)("div",{style:{padding:"12px 16px",borderTop:"0.5px solid var(--bt-line)"}},(0,M.createElement)(Ss,{title:h.title,view:h.view,busy:!0})))),y&&(0,M.createElement)(o,{title:"\u53D1\u5E03\u4E0E\u6388\u6743"},(0,M.createElement)(r,{label:"\u53D1\u5E03\u72B6\u6001",hint:"\u53EA\u6709\u5DF2\u53D1\u5E03\u7684\u7EC4\u4EF6\u7248\u672C\u53EF\u5728\u4F1A\u8BDD\u6216\u5DE5\u4F5C\u6D41\u4E2D\u88AB\u6E32\u67D3"},(0,M.createElement)("span",{role:"status",className:"bt-set-hint",style:{fontWeight:600}},y.published?"\u5DF2\u53D1\u5E03 v"+y.published.version:"\u8349\u7A3F\u5F85\u53D1\u5E03")),(0,M.createElement)("div",{className:"bt-automation-form-foot"},(0,M.createElement)("button",{type:"button",className:"bt-send bt-soft-sm",disabled:x,onClick:()=>d("publish",{name:u})},"\u53D1\u5E03\u5DF2\u4FDD\u5B58\u8349\u7A3F"),y.published&&(0,M.createElement)("button",{type:"button",className:"bt-soft bt-soft-sm bt-danger",disabled:x,onClick:()=>d("unpublish",{name:u})},"\u4E0B\u67B6\u7EC4\u4EF6")),(0,M.createElement)("form",{key:mn([u,y.bots,y.allowedFunctions]),className:"bt-automation-form",onSubmit:I=>{I.preventDefault();let N=new FormData(I.currentTarget);d("grants",{name:u,bots:N.getAll("bot"),functions:N.getAll("function")})}},(0,M.createElement)("fieldset",{disabled:x,style:{border:0,padding:0,margin:0,display:"contents"}},(0,M.createElement)(r,{label:"\u5141\u8BB8\u4F7F\u7528\u7684 Bot",hint:"\u52FE\u9009\u5141\u8BB8\u8C03\u7528\u6B64\u7EC4\u4EF6\u6E32\u67D3\u5361\u7247\u7684 Bot"},(0,M.createElement)("div",{className:"bt-browser-action-list"},t.bots.map(I=>(0,M.createElement)("label",{key:I.id,className:"bt-browser-action-choice"},(0,M.createElement)("input",{type:"checkbox",name:"bot",value:I.id,defaultChecked:y.bots.includes(I.id)}),I.name)))),(0,M.createElement)(r,{label:"\u6570\u636E\u51FD\u6570\u6388\u6743",hint:"\u5141\u8BB8\u6B64\u7EC4\u4EF6\u6267\u884C\u63D2\u69FD\u66FF\u6362\u7684\u6570\u636E\u51FD\u6570"},(0,M.createElement)("div",{className:"bt-browser-action-list"},s.functions.map(I=>(0,M.createElement)("label",{key:I.id,className:"bt-browser-action-choice"},(0,M.createElement)("input",{type:"checkbox",name:"function",value:I.id,defaultChecked:y.allowedFunctions.includes(I.id)}),I.title+" \xB7 "+Object.keys(I.slots).map(N=>"{{"+N+"}}").join("\u3001"))))),(0,M.createElement)("div",{className:"bt-automation-form-foot"},(0,M.createElement)("button",{type:"submit",className:"bt-send bt-soft-sm"},"\u4FDD\u5B58\u6388\u6743"))))))}var Pg={name:"",origin:"unattended",tool:"changes",effect:"ask",enabled:!0},Oa={allow:"\u7EE7\u7EED\u73B0\u6709\u6743\u9650\u68C0\u67E5",ask:"\u9700\u8981\u6279\u51C6",deny:"\u62D2\u7EDD"};function Ba(e,t,n,a){return(0,M.createElement)("select",{name:e,className:"bt-select","aria-label":a,defaultValue:n},...t.map(o=>(0,M.createElement)("option",{key:o,value:o},ku[o]??(o||"\u5168\u90E8\u6765\u6E90"))))}function Pa(e,t,n,a,o){return(0,M.createElement)("select",{name:t,className:"bt-select","aria-label":o,defaultValue:n??""},(0,M.createElement)("option",{value:""},a),...e.map(r=>(0,M.createElement)("option",{key:r.id,value:r.id},r.name)))}function Mg(e){let t=URL.createObjectURL(new Blob([mn(e)],{type:"application/json"})),n=document.createElement("a");n.href=t,n.download="godbot-execution-audit.json",n.click(),setTimeout(()=>URL.revokeObjectURL(t),1e4)}function Nu({client:e,roster:t,Section:n,Row:a}){let o=n??Ma,r=a??Da,{data:s,error:c,busy:l,perform:i}=_a(e,"governance","view"),[d,u]=(0,M.useState)(),[m,g]=(0,M.useState)(),[b,h]=(0,M.useState)({}),f=s?.rules.find(k=>k.id===d)??Pg,y=s?.origins??[],x=!!t.readOnly||l||!s;return(0,M.createElement)("div",{className:"bt-settings-form"},c&&(0,M.createElement)("p",{role:"alert",className:"bt-danger",style:{margin:"0 0 12px"}},c),s&&(0,M.createElement)(o,{title:"\u6267\u884C\u7B56\u7565\u89C4\u5219"},(0,M.createElement)(r,{label:"\u9009\u62E9\u89C4\u5219",hint:"\u9009\u62E9\u5DF2\u6709\u89C4\u5219\u4FEE\u6539\u6216\u521B\u5EFA\u65B0\u89C4\u5219"},(0,M.createElement)("select",{className:"bt-select","aria-label":"\u89C4\u5219",value:d??"",onChange:k=>u(k.target.value||void 0)},(0,M.createElement)("option",{value:""},"\u65B0\u5EFA\u89C4\u5219"),...s.rules.map(k=>(0,M.createElement)("option",{key:k.id,value:k.id},k.name+(k.enabled?"":" \xB7 \u5DF2\u505C\u7528")))))),(0,M.createElement)("form",{key:mn(f),className:"bt-automation-form",onSubmit:k=>{k.preventDefault();let I=new FormData(k.currentTarget);i("save",{id:d,rule:{...Object.fromEntries(I),enabled:I.has("enabled")}})}},(0,M.createElement)(o,{title:d?"\u7F16\u8F91\u89C4\u5219":"\u65B0\u5EFA\u89C4\u5219"},(0,M.createElement)("fieldset",{disabled:x,style:{border:0,padding:0,margin:0,display:"contents"}},(0,M.createElement)(r,{label:"\u89C4\u5219\u540D\u79F0",hint:"\u4FBF\u4E8E\u8BC6\u522B\u8BE5\u62E6\u622A\u6216\u653E\u884C\u7B56\u7565\u7684\u540D\u79F0"},(0,M.createElement)("input",{name:"name",className:"bt-input","aria-label":"\u89C4\u5219\u540D\u79F0",defaultValue:f.name,required:!0,maxLength:100})),(0,M.createElement)(r,{label:"\u53D1\u8D77\u6765\u6E90",hint:"\u9650\u5236\u89E6\u53D1\u8C03\u7528\u7684\u6765\u6E90\u73AF\u5883"},Ba("origin",["any","unattended",...y],f.origin,"\u53D1\u8D77\u6765\u6E90")),(0,M.createElement)(r,{label:"\u5E94\u7528\u4E8E Bot",hint:"\u9650\u5236\u6B64\u89C4\u5219\u751F\u6548\u7684\u7279\u5B9A Bot\uFF0C\u7559\u7A7A\u5E94\u7528\u4E8E\u5168\u90E8 Bot"},Pa(t.bots,"botId",f.botId,"\u5168\u90E8 Bot","\u5E94\u7528\u4E8E Bot")),(0,M.createElement)(r,{label:"\u5DE5\u5177",hint:"\u5339\u914D\u7684\u5DE5\u5177\u540D\u79F0\uFF0C\u4F8B\u5982 remember\u3001changes \u6216 *"},(0,M.createElement)("input",{name:"tool",className:"bt-input","aria-label":"\u5DE5\u5177",defaultValue:f.tool,placeholder:"changes\u3001* \u6216\u5DE5\u5177\u540D\u79F0",required:!0})),(0,M.createElement)(r,{label:"\u76EE\u6807",hint:"\u5339\u914D\u8C03\u7528\u7684\u76EE\u6807\uFF0C\u5982\u7F51\u5740\u6216\u5BF9\u8C61\u6807\u8BC6\uFF08\u53EF\u9009\uFF09"},(0,M.createElement)("input",{name:"target",className:"bt-input","aria-label":"\u76EE\u6807",defaultValue:f.target,placeholder:"\u53EF\u9009\uFF0C\u4F8B\u5982 https://example.com"})),(0,M.createElement)(r,{label:"\u51B3\u5B9A",hint:"\u547D\u4E2D\u89C4\u5219\u65F6\u7684\u6267\u884C\u52A8\u4F5C"},(0,M.createElement)("select",{name:"effect",className:"bt-select","aria-label":"\u51B3\u5B9A",defaultValue:f.effect},(0,M.createElement)("option",{value:"ask"},"\u8981\u6C42\u6279\u51C6"),(0,M.createElement)("option",{value:"deny"},"\u7981\u6B62"))),(0,M.createElement)(r,{label:"\u89C4\u5219\u72B6\u6001",hint:"\u542F\u7528\u6216\u505C\u7528\u6B64\u6761\u89C4\u5219"},(0,M.createElement)("label",{className:"bt-browser-action-choice"},(0,M.createElement)("input",{type:"checkbox",name:"enabled",defaultChecked:f.enabled}),"\u542F\u7528")),(0,M.createElement)("div",{className:"bt-automation-form-foot"},(0,M.createElement)("button",{type:"submit",className:"bt-send bt-soft-sm"},"\u4FDD\u5B58\u89C4\u5219"),d&&(0,M.createElement)("button",{type:"button",className:"bt-soft bt-soft-sm bt-danger",onClick:()=>i("remove",{id:d},(k,I)=>{u(void 0),I(k)})},"\u5220\u9664\u89C4\u5219"))))),(0,M.createElement)("form",{className:"bt-automation-form",onSubmit:k=>{k.preventDefault(),i("preview",Object.fromEntries(new FormData(k.currentTarget)),g)}},(0,M.createElement)(o,{title:"\u9884\u89C8\u89C4\u5219\u7ED3\u679C"},(0,M.createElement)(r,{label:"\u53D1\u8D77\u6765\u6E90"},Ba("origin",y,"schedule","\u9884\u89C8\u53D1\u8D77\u6765\u6E90")),(0,M.createElement)(r,{label:"Bot"},Pa(t.bots,"botId","","\u8BF7\u9009\u62E9 Bot","\u9884\u89C8 Bot")),(0,M.createElement)(r,{label:"\u5DE5\u5177\u540D\u79F0"},(0,M.createElement)("input",{name:"tool",className:"bt-input","aria-label":"\u5DE5\u5177\u540D\u79F0",defaultValue:"browser_click",required:!0})),(0,M.createElement)(r,{label:"\u76EE\u6807"},(0,M.createElement)("input",{name:"target",className:"bt-input","aria-label":"\u9884\u89C8\u76EE\u6807",placeholder:"\u53EF\u9009"})),(0,M.createElement)("div",{className:"bt-automation-form-foot"},(0,M.createElement)("button",{type:"submit",className:"bt-soft bt-soft-sm",disabled:l||!s},"\u67E5\u770B\u5339\u914D"),m&&(0,M.createElement)("p",{role:"status",className:"bt-set-hint",style:{fontWeight:600}},Oa[m.decision]+(m.reason?" \xB7 "+m.reason:""))))),(0,M.createElement)(o,{title:"\u6267\u884C\u5BA1\u8BA1"},(0,M.createElement)("form",{className:"bt-automation-form",onSubmit:k=>{k.preventDefault();let I=Object.fromEntries(new FormData(k.currentTarget));h(I),i("view",I)}},(0,M.createElement)(r,{label:"\u6765\u6E90"},Ba("origin",["","unattended",...y],"","\u5BA1\u8BA1\u6765\u6E90")),(0,M.createElement)(r,{label:"\u51B3\u5B9A"},(0,M.createElement)("select",{name:"decision",className:"bt-select","aria-label":"\u5BA1\u8BA1\u51B3\u5B9A"},(0,M.createElement)("option",{value:""},"\u5168\u90E8\u51B3\u5B9A"),...Object.entries(Oa).map(([k,I])=>(0,M.createElement)("option",{key:k,value:k},I)))),(0,M.createElement)(r,{label:"Bot"},Pa(t.bots,"botId","","\u5168\u90E8 Bot","\u5BA1\u8BA1 Bot")),(0,M.createElement)("div",{className:"bt-automation-form-foot"},(0,M.createElement)("button",{type:"submit",className:"bt-soft bt-soft-sm",disabled:l},"\u7B5B\u9009\u548C\u5237\u65B0"),(0,M.createElement)("button",{type:"button",className:"bt-soft bt-soft-sm",disabled:l,onClick:()=>i("export",b,Mg)},"\u5BFC\u51FA\u5BA1\u8BA1 JSON"))),(s?.audit??[]).length>0?(0,M.createElement)("div",{style:{padding:"8px 16px",display:"grid",gap:"8px",borderTop:"0.5px solid var(--bt-line)"}},s.audit.map(k=>(0,M.createElement)("p",{key:k.id,className:"bt-set-hint",style:{margin:0,fontSize:"12px"}},Xn(k.time)+" \xB7 "+(t.byId[k.botId]?.name??k.botId)+" \xB7 "+(ku[k.origin.kind]??k.origin.kind)+" \xB7 "+k.name+" \xB7 "+(k.effect??Oa[k.decision])+(k.reason?" \xB7 "+k.reason:"")))):(0,M.createElement)("p",{className:"bt-set-hint",style:{padding:"12px 16px",margin:0}},"\u6682\u65E0\u5BA1\u8BA1\u8BB0\u5F55")))}function Cu({client:e,roster:t,actions:n,Section:a,Row:o}){let r=a??Ma,s=o??Da,{data:c,busy:l,error:i,perform:d}=_a(e,"remote-agents"),[u,m]=(0,M.useState)(""),g=c?.agents.find(h=>h.id===u),b=!!t.readOnly||l||!c;return(0,M.createElement)("div",{className:"bt-settings-form"},i&&(0,M.createElement)("p",{role:"alert",className:"bt-danger",style:{margin:"0 0 12px"}},i),c&&(0,M.createElement)(r,{title:"\u8FDC\u7A0B Agent \u5217\u8868"},(0,M.createElement)(s,{label:"\u9009\u62E9 Agent",hint:"\u9009\u62E9\u5DF2\u6709 Agent \u8FDB\u884C\u914D\u7F6E\uFF0C\u6216\u6CE8\u518C\u65B0 Agent"},(0,M.createElement)("select",{className:"bt-select","aria-label":"\u8FDC\u7A0B Agent",value:u,onChange:h=>m(h.target.value)},(0,M.createElement)("option",{value:""},"\u6CE8\u518C\u8FDC\u7A0B Agent"),...c.agents.map(h=>(0,M.createElement)("option",{key:h.id,value:h.id},h.name))))),(0,M.createElement)("form",{key:mn(g),className:"bt-automation-form",onSubmit:h=>{h.preventDefault();let f=h.currentTarget,y=new FormData(f),x=y.get("token").trim(),k={id:g?.id,name:y.get("name"),endpoint:y.get("endpoint"),...y.has("clear")?{token:""}:x?{token:x}:{}};d("save",k,(I,N)=>{m(g?.id??I.agents.at(-1)?.id??""),f.reset(),N(I)})}},(0,M.createElement)(r,{title:g?"\u7F16\u8F91\u8FDC\u7A0B Agent":"\u6CE8\u518C\u8FDC\u7A0B Agent"},(0,M.createElement)("fieldset",{disabled:b,style:{border:0,padding:0,margin:0,display:"contents"}},(0,M.createElement)(s,{label:"\u540D\u79F0",hint:"\u8BBE\u7F6E\u8BE5\u8FDC\u7A0B Agent \u5728\u56E2\u961F\u4E2D\u5C55\u793A\u7684\u540D\u79F0"},(0,M.createElement)("input",{name:"name",className:"bt-input","aria-label":"\u540D\u79F0",defaultValue:g?.name,required:!0,maxLength:100})),(0,M.createElement)(s,{label:"AG-UI \u8FD0\u884C\u5730\u5740",hint:"\u517C\u5BB9 AG-UI \u534F\u8BAE\u7684\u670D\u52A1\u7AEF\u70B9 URL"},(0,M.createElement)("input",{name:"endpoint",type:"url",className:"bt-input","aria-label":"AG-UI \u8FD0\u884C\u5730\u5740",defaultValue:g?.endpoint,required:!0,placeholder:"https://agent.example.com/ag-ui"})),(0,M.createElement)(s,{label:"Bearer \u51ED\u636E",hint:g?.usesToken?"\u5DF2\u914D\u7F6E\u51ED\u636E\uFF0C\u7559\u7A7A\u5219\u4FDD\u7559":"\u8BBF\u95EE\u8BE5\u7AEF\u70B9\u6240\u9700\u7684 Authorization Bearer Token\uFF08\u53EF\u9009\uFF09"},(0,M.createElement)("input",{name:"token",type:"password",className:"bt-input","aria-label":"Bearer \u51ED\u636E",autoComplete:"off",placeholder:g?.usesToken?"\u5DF2\u914D\u7F6E\uFF0C\u7559\u7A7A\u4FDD\u7559":"\u53EF\u9009"})),g?.usesToken&&(0,M.createElement)(s,{label:"\u6E05\u9664\u51ED\u636E",hint:"\u4FDD\u5B58\u65F6\u6E05\u9664\u5DF2\u6709\u51ED\u636E"},(0,M.createElement)("label",{className:"bt-browser-action-choice"},(0,M.createElement)("input",{name:"clear",type:"checkbox"}),"\u6E05\u9664\u5DF2\u6709\u51ED\u636E")),(0,M.createElement)("div",{className:"bt-automation-form-foot"},(0,M.createElement)("button",{type:"submit",className:"bt-send bt-soft-sm"},g?"\u4FDD\u5B58":"\u6CE8\u518C"),g&&(0,M.createElement)("button",{type:"button",className:"bt-soft bt-soft-sm bt-danger",onClick:()=>d("remove",{id:g.id},(h,f)=>{m(""),f(h)})},"\u79FB\u9664"))))),g&&(0,M.createElement)(r,{title:"\u4F7F\u7528\u5F15\u5BFC"},(0,M.createElement)(s,{label:"\u5728 Bot \u4E2D\u542F\u7528",hint:`\u5728 Bot \u7684\u6A21\u578B\u8BBE\u7F6E\u4E2D\u9009\u62E9\u300C${g.name}\u300D`},(0,M.createElement)("button",{type:"button",className:"bt-soft bt-soft-sm",onClick:()=>n.openSettings("bots")},"\u6253\u5F00 Bot \u8BBE\u7F6E"))))}var Dg=Ft(()=>import("./lazy-terminals-KWUY4NKT.js").then(e=>({default:e.TerminalPanel}))),Iu="dsh.godbot.bot-session.v1",Eu=Object.entries(Ms).map(([e,{name:t,command:n}])=>({route:e,name:t,command:n})),_g=`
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
`;function jg(e,t,n,a){let{botId:o,sessionId:r}=t??{},[s,c]=(0,Ke.useState)();return(0,Ke.useEffect)(()=>{if(!o||!r||a)return;let l,i=!0,d=!1;async function u(){if(!d){d=!0,clearTimeout(l);try{let g=await e.terminalStatus({botId:o,sessionId:r});i&&c(g.active?r:void 0)}catch{}d=!1,i&&(l=setTimeout(u,document.hidden?1e4:n?2e3:4e3))}}let m=()=>{document.hidden||u()};return document.addEventListener("visibilitychange",m),u(),()=>{i=!1,clearTimeout(l),document.removeEventListener("visibilitychange",m)}},[e,o,r,n,!!a]),a?t!=null&&a[r]===!0:t!=null&&s===r}function zg(){try{return sessionStorage.getItem(Iu)}catch{return null}}function Tu(e){if(e)try{sessionStorage.setItem(Iu,e)}catch{}}function $g({ctx:e,client:t,report:n,text:a,bot:o,sessionId:r}){let s=n.partId??r,{seq:c,messageId:l}=n,i=s&&e.sessions.binding(s)?.eventSource?.getSnapshot().entries,d=cd(i,c,l),u=o?.id,m=JSON.stringify([u,s,c,l]),g=u&&s&&Number.isInteger(c)?()=>t.claudeReportSession({botId:u,sessionId:s,seq:c,messageId:l}):void 0,h=o&&(o.sessionId??o.id)===r&&(o.model??o.appliedModel)?.split("/")[0]==="local-claude-code"?()=>t.claudeStats({botId:u,sessionId:r}):void 0;return(0,Ke.createElement)(Ed,{...n,text:a,loadStats:h,sessionUsage:d,loadSession:g,receiptKey:m})}function ja(){let e=Vt(_g+qn+Zd+Yd+wu,"team-controls");return()=>e.remove()}function Au(e,t,n,a){return tu(e,t,n,o=>Ug(e,t,n,a,o))}function Ug(e,t,n,a,o){let r=nu(typeof a=="string"?a:void 0,zg()),s=a?.settings,c=a?.workBoard,l=!0,i,d=f=>i?.byId[f]?.id??i?.roomsById[f]?.id,m=document.querySelector('[class*="_sidebarCol"]')?.parentElement?.hasAttribute("data-sidebar-collapsed"),g={active:()=>l,manageLocale:n.manageLocale,locationRoute:n.locationRoute,sessionSelection:fu,clusterButton:n.clusterButton,back:n.back,turnReport:id,earlierReports:ld,renderReport:(f,y,x,k)=>(0,Ke.createElement)($g,{ctx:e,client:t,report:f,text:y,bot:x,sessionId:k}),...fl(t),browserDrawerPane(f,y,x,k){return(0,Ke.createElement)(ml,{client:t,bot:f,sessionId:y,roster:x,actions:k})},useNativeTerminalActive:(f,y,x,k)=>jg(t,Wo(f,y,x),k,x?.nativeTerminals),nativePane(f,y,x,k,I,N,P){let A=Wo(f,y,x);return A?(0,Ke.createElement)(Wt,{fallback:(0,Ke.createElement)(wt,{variant:"panel",label:v("Loading\u2026")})},(0,Ke.createElement)(Dg,{client:t,target:{...A,workItemId:P},close:k,mode:I,onModeChange:$=>N.showDetails(y,Bi[$],P),openWork:$=>N.openWorkBoard({id:$})})):(0,Ke.createElement)("p",{role:"status"},"\u8BF7\u9009\u62E9\u5F53\u524D Bot \u7684 CLI \u4F1A\u8BDD\u3002")},useExecutionTools:(f,y,x,k)=>wr(t,f,y,x,k),inlineExecution:(f,y,x,k,I,N,P)=>(0,Ke.createElement)(xr,{key:f,client:t,botId:y,sessionId:x,turn:k,running:I,events:N,openWorkItem:P}),memberProcess:({key:f,botId:y,sessionId:x,turn:k,running:I,openWorkItem:N})=>(0,Ke.createElement)(kr,{key:f,client:t,botId:y,sessionId:x,turn:k,running:I,openWorkItem:N}),delegatedTools:(f,y,x)=>(0,Ke.createElement)(Sr,{key:JSON.stringify([f.sessionId,f.turn]),client:t,...f,useWork:y,close:x}),backgroundTasks:(f,y,x,k)=>(0,Ke.createElement)(eu,{key:f.sessionId,sessionId:f.sessionId,useWork:y,readOnly:k,actions:x}),providerAgents:({readOnly:f,...y})=>(0,Ke.createElement)(Kd,{client:t,call:Ee,builtins:Eu,AgentLogo:zo,AgentForm:Td,readOnly:f,SignIn:f?void 0:Ds,...y}),botAgentUsage:f=>(0,Ke.createElement)(Gd,{client:t,call:Ee,AgentLogo:zo,...f}),sandboxSettings:f=>(0,Ke.createElement)(Od,{client:t,builtins:Eu,...f}),taskSettings:(f,y,x,k)=>(0,Ke.createElement)(mu,{client:t,actions:x,page:f,focus:y,readOnly:k}),automations:()=>t.dispatch({action:"automation.setup.view"}),conversationSchedules:f=>(0,Ke.createElement)(Ho,{client:t,...f}),platformSettings(f,y,x,k,I={}){return f==="automation"?(0,Ke.createElement)(Ho,{key:JSON.stringify(k),client:t,roster:y,actions:x,initial:k}):(0,Ke.createElement)("div",{className:"gb-platform"},(0,Ke.createElement)({components:Su,governance:Nu,"remote-agents":Cu}[f],{client:t,roster:y,actions:x,initial:k,...I}))},useProviderChoices:(f,y)=>Jd(f,y,t),async changeProvider(f,y,x,k,I,N){if(y?.disabled||!y&&x.startsWith("local-"))throw new Error("\u8FD0\u884C\u8D26\u53F7\u5DF2\u53D8\u5316\uFF0C\u8BF7\u91CD\u65B0\u9009\u62E9\u63D0\u4F9B\u5546\u3002");let P={"local-antigravity":"antigravity","local-claude-code":"claude","local-codex-cli":"codex"}[y?.route];return y?.accountId||f.accountProfileId&&P?k.afterSandboxBinding(t.dispatch({action:"sandbox-bot-bind",botId:f.id,kind:y.kind??P,accountProfileId:y.accountId??null,...y.cwd?{cwd:y.cwd}:{}})):k.updateBot(f.id,{model:x,changeEngine:!0,...N,...I(f,x)})},openInitialSettings(f){if(c){let x=c;c=null,f.openWorkBoard(x)}if(!s)return;let y=s;s=null,f.openSettings(y)},sandboxBinding(f,y,x){if(y.readOnly)return null;let k=(f.appliedModel??f.model??"").split("/")[0],I=f.sandboxKind??{"local-antigravity":"antigravity","local-claude-code":"claude","local-codex-cli":"codex"}[k];return(0,Ke.createElement)(Id,{key:"sandbox-"+f.id,client:t,subject:f,kind:I,fullTeam:!0,onSave:N=>x.afterSandboxBinding(t.dispatch({action:"sandbox-bot-bind",botId:f.id,...N}))})},connectorTools:f=>(0,Ke.createElement)(Xd,{key:"connector-tools-"+f.id,client:t,bot:f,sessionId:f.sessionId??f.id}),startCli:f=>(0,Ke.createElement)(Qd,{...f,key:f.bot.id}),installSlash(f,y,x,k){let I=vu(y,x,t,{goalFace:()=>({label:v("Goal"),description:v("Set a goal. The Bot keeps working until it is done"),icon:hr,token:jn().toLowerCase().startsWith("zh")?"\u76EE\u6807":"goal"})}),N=f.registerSource(I);return x.bindGodbotSlash=P=>yu(k(P),I,P),()=>{delete x.bindGodbotSlash,N()}},home(f,y){return i=f,r(f,y)},navigation(f,y,x){return i=y,(0,Ke.createElement)(yl,{client:t,wide:f,computerButton:n.computerButton,onInbox:n.onInbox,onTransfer:n.onTransfer,onAutomation:()=>x.openSettings("automation"),onBack:n.back,onWorkBoard:()=>x.openWorkBoard(),onWork:()=>x.openWorkBoard({filters:{tab:"mine"}})})}},b=e.plugin({inject:nd,apply(f){if(l)try{rd(f,g),f.effect(ja,"Godbot team styles"),o()}catch(y){throw o(y),y}}}),h=e.sessions.list.subscribe(()=>{let f=Aa(e);(d(f)||i?.agentOf[f])&&Tu(f)});return()=>{l=!1,h();let f=Aa(e);(d(f)||i?.agentOf[f])&&Tu(f),b.dispose();let y=document.querySelector('[class*="_sidebarCol"]')?.parentElement;y&&m!=null&&!y.hasAttribute("data-sidebar-drawer")&&y.hasAttribute("data-sidebar-collapsed")!==m&&e.layout.toggleSidebar()}}var Ru=`/* Base controls. Every selector sits wholly inside :where(), so it has zero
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
`;var Lu=`.gb-modal {
  --gb-modal-gutter: clamp(12px, 4vw, 24px);
  --gb-modal-top: var(--dsh-frame-chrome-top, 0px);
  --gb-modal-width: 36rem;
  box-sizing: border-box;
  inset-block: var(--gb-modal-top) 0;
  inline-size: min(var(--gb-modal-width), calc(100% - 2 * var(--gb-modal-gutter)));
  max-inline-size: none;
  max-block-size: calc(100dvh - var(--gb-modal-top) - 2 * var(--gb-modal-gutter));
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
`;var Ou=`.gb-inbox-section {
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
`;var Bu=`/* DSH mounts this overlay while a team workspace starts or cannot start. Its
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
`;var ft=Ie(Be(),1);var Vg=(0,ft.lazy)(()=>import("./computer-panels-EPJR43LL.js").then(e=>({default:e.ClusterPanel})));function Pu(e){let t=(0,ft.useSyncExternalStore)(Zn,ln),n=sn(t),a=e.cardId||"",o=An(e.cardId?"Dispatch to worker":"Worker cluster");return(0,ft.createElement)(ft.Fragment,null,(0,ft.createElement)("div",null,(0,ft.createElement)("button",{type:"button",className:"wb-btn",onClick:()=>Ot({panel:"cluster",cluster:a?"dispatch":"",clusterCard:a})},o)),a&&n.panel==="cluster"&&n.clusterCard===a?(0,ft.createElement)(ft.Suspense,{fallback:(0,ft.createElement)(wt,{variant:"panel",overlay:!0,label:v("Loading\u2026")})},(0,ft.createElement)(Vg,{...e,activeView:n.cluster,close:()=>Ot({panel:""},{replace:!0,backToPanelParent:!0}),onView:s=>Ot({panel:"cluster",cluster:s}),boardHref:s=>xl(t,{hash:s,panel:""})})):null)}var vo={fromHistory:!0};function za(e,t){let n=Rn(e,t);if(!n)return null;let a=n.botId??n.roomId;return a?Oo(a,n.sessionId):Oo(n.sessionId)}function Hg(e,t,n){let a=n.chat??(n.legacySession?{sessionId:n.legacySession}:null);if(!a)return;let o=(d,u)=>Object.hasOwn(d,u)?d[u]:void 0,r=o(t.byId,a.sessionId),s=o(t.roomsById,a.sessionId),c=r??s;if(!c&&!o(t.agentOf,a.sessionId))return;let l=c?.sessionId??c?.id??a.sessionId,i=o(r?t.byId:t.roomsById,a.partId);c&&a.partId&&a.partId!==l&&i===c?(e.sessions.setMainSession(c.id),e.sessions.setViewedPart(c.id,a.partId)):e.uiWorkspace.openSession(l)}function Mu(e,t){let n,a,o=()=>{},r,s=!1,c=()=>r?.hooks?.roster.getSnapshot(),l=()=>e.sessions.activeTarget.getSnapshot(),i=(d,u)=>{!s||!d||d===n||(n=d,a=void 0,t(d,u))};return{navigate:i,close:()=>i(za(c(),l())??Wn),receive(d){d!==n&&(n=d,a=d,o())},bind(){s=!0;let d,u,m=l(),g=!1,b=!0,h=()=>{g=!1;let k=c();if(!b||!k?.ready)return;let{actions:I}=r;if(a!==void 0){let $=Bo(a);if(a=void 0,$.workBoard?I.openWorkBoard($.workBoard,vo):$.settings?I.openSettings($.settings.page,$.settings.id,vo):(I.closeWorkBoard(vo),I.closeSettings(vo),Hg(e,k,$)),m=l(),$.workBoard||$.settings)return;let z=za(k,m);z&&i(z,{replace:!0});return}let N=l(),P=r.hooks.ui.getSnapshot();if(P.workBoard||P.settings){m=N;return}let A=n===Wn||n==="";(N!==m||A)&&(m=N,i(za(k,N),{replace:A}))};o=()=>{g||(g=!0,queueMicrotask(h))};let f=()=>{r=e.slots.entries("sidebar.workspaces")[0]?.inject?.();let k=r?.hooks?.roster;k!==u&&(d?.(),u=k,d=k?.subscribe(o)),o()},y=e.slots.subscribe("sidebar.workspaces",f),x=e.sessions.activeTarget.subscribe(o);return f(),()=>{b=!1,s=!1,o=()=>{},x(),y(),d?.(),r=void 0}}}}var Kg=(0,j.lazy)(()=>import("./RemoteWorkspace-LDGXGH3Q.js").then(e=>({default:e.RemoteWorkspace}))),Jg=(0,j.lazy)(()=>import("./WorkspaceReview-F7CYSPIM.js").then(e=>({default:e.WorkspaceReview}))),Yg=Object.freeze({wide:!0}),Du={en:{label:"Color scheme",system:"Follow system",light:"Light",dark:"Dark"},zh:{label:"\u663E\u793A\u6A21\u5F0F",system:"\u8DDF\u968F\u7CFB\u7EDF",light:"\u6D45\u8272",dark:"\u6DF1\u8272"},"zh-TW":{label:"\u986F\u793A\u6A21\u5F0F",system:"\u8DDF\u96A8\u7CFB\u7D71",light:"\u6DFA\u8272",dark:"\u6DF1\u8272"}};function _u({ctx:e}){let[t,n]=(0,j.useState)(tr),a=e.get("locale"),o=(0,j.useSyncExternalStore)(a.subscribe,()=>a.getLocale().active,()=>a.getLocale().active),r=Du[o]??Du.en,s=c=>{n(c);try{localStorage.setItem(er,c)}catch{}nr(c),e.emit("theme/change")};return(0,j.createElement)("div",{className:"bt-set-row","data-standalone-appearance":""},(0,j.createElement)("div",{className:"bt-set-copy"},(0,j.createElement)("span",null,r.label)),(0,j.createElement)("div",{className:"bt-set-control"},(0,j.createElement)("select",{className:"bt-select","aria-label":r.label,value:t,onChange:c=>s(c.target.value)},(0,j.createElement)("option",{value:"system"},r.system),(0,j.createElement)("option",{value:"light"},r.light),(0,j.createElement)("option",{value:"dark"},r.dark))))}function Qg({ctx:e,snapshot:t,hostIdentity:n}){let a=e.get("locale"),o=(0,j.useSyncExternalStore)(a.subscribe,()=>a.getLocale().active,()=>a.getLocale().active);return(0,j.createElement)(j.Fragment,null,(0,j.createElement)("div",{className:"bt-set-row","data-standalone-locale":""},(0,j.createElement)("div",{className:"bt-set-copy"},(0,j.createElement)("span",null,"\u754C\u9762\u8BED\u8A00 (Language)"),(0,j.createElement)("span",{className:"bt-set-hint"},"\u5B9E\u65F6\u5207\u6362\u5DE5\u4F5C\u53F0\u8BED\u8A00")),(0,j.createElement)("div",{className:"bt-set-control"},(0,j.createElement)("select",{className:"bt-select","aria-label":"\u754C\u9762\u8BED\u8A00",value:o.startsWith("en")?"en":o==="zh-TW"?"zh-TW":"zh",onChange:r=>a.setLanguage(r.target.value)},(0,j.createElement)("option",{value:"zh"},"\u7B80\u4F53\u4E2D\u6587"),(0,j.createElement)("option",{value:"zh-TW"},"\u7E41\u9AD4\u4E2D\u6587"),(0,j.createElement)("option",{value:"en"},"English")))),(0,j.createElement)("div",{className:"bt-set-row","data-host-identity":""},(0,j.createElement)("div",{className:"bt-set-copy"},(0,j.createElement)("span",null,"\u5BBF\u4E3B\u6784\u5EFA\u6807\u8BC6 (Host identity)"),(0,j.createElement)("span",{className:"bt-set-hint"},`version=${n?.version??t?.version??"unknown"} \xB7 build=${n?.buildId??"unknown"} \xB7 assets=${String(n?.clientSha256??"").slice(0,12)||"n/a"}`))))}function Xg({ctx:e,useRoster:t}){let n=t(a=>a);return(0,j.useEffect)(()=>{n?.ready&&e.sessions.syncFromSnapshot(n.bots,n.rooms,n.partActivity,n.agents,n.partTitles)},[e,n]),null}function Zg({ctx:e,feed:t,client:n,hostIdentity:a}){let o=(0,j.useMemo)(()=>{let g=e.slots.entries("sidebar.workspaces")[0],b=typeof g?.inject=="function"?g.inject():null,h=b?.hooks?.roster,f=b?.hooks?.ui,y=b?.actions,x=I=>b?.hooks?.[I]?No(b.hooks[I]):void 0,k={useRoster:x("roster"),useWork:x("work"),useCards:x("cards"),useHeldCards:x("heldCards"),workStore:b?.hooks?.work};return{rosterStore:h,uiStore:f,actions:y,hooks:k}},[e,e.slots.getVersion("sidebar.workspaces")]),r=(0,j.useSyncExternalStore)(o.rosterStore?.subscribe??(()=>()=>{}),o.rosterStore?.getSnapshot??(()=>Cn),o.rosterStore?.getSnapshot??(()=>Cn)),s=(0,j.useMemo)(()=>{let m=o.uiStore;return m?No(m):(g=b=>b)=>g({})},[o.uiStore]),c=(0,j.useSyncExternalStore)(e.sessions.activeTarget.subscribe,e.sessions.activeTarget.getSnapshot,e.sessions.activeTarget.getSnapshot);(0,j.useEffect)(()=>{if(r?.ready){e.sessions.syncFromSnapshot(r.bots,r.rooms,r.partActivity,r.agents,r.partTitles);let m=e.sessions.list.getSnapshot();if(!Object.values(m.byId).find(b=>(b?.retainedBy?.mainView??0)>0)?.id&&r.mainBotId){let b=r.byId[r.mainBotId];e.sessions.setMainSession(b?.sessionId??r.mainBotId)}}},[e,r]);let l=o.hooks.workStore;(0,j.useEffect)(()=>{if(!l)return;let m=()=>e.sessions.syncRunning(l.getSnapshot()?.turns);return m(),l.subscribe(m)},[e,l,r?.ready]);let i=Rn(r,c)?.sessionId;(0,j.useEffect)(()=>{e.sessions.setCompletionUnread(i,!1)},[e,i]),(0,j.useEffect)(()=>{if(!(!t||!o.rosterStore))return t.subscribe("notice",m=>{if(m?.kind!=="message"&&m?.kind!=="group")return;let g=Rn(o.rosterStore.getSnapshot(),e.sessions.activeTarget.getSnapshot());m.sessionId!==g?.sessionId&&e.sessions.setCompletionUnread(m.sessionId,!0)})},[e,t,o.rosterStore]),(0,j.useEffect)(()=>{if(!t||!r?.ready)return;let m=!1;return t.subscribe(["revision","live","hello"],(g,b)=>{if(b==="hello"&&!m){m=!0;return}o.actions?.refreshRoster?.()})},[t,r?.ready,o.actions]);let d=(0,j.useMemo)(()=>({...o.actions??{},godbot:{...o.actions?.godbot??{},updateSessionMeta:e.sessions.updateSessionMeta,hostIdentity:a}}),[o.actions,e,a]),u=(0,j.useCallback)(m=>{let g=c?.sessionId||m;g&&e.sessions.setViewedPart(g,null)},[c?.sessionId,e]);return(0,j.createElement)(wl,{roster:r,rosterStore:o.rosterStore,hooks:o.hooks,activeTarget:c,client:n,actions:d,useUi:s,feed:t,onResetPart:u})}function ek(e){let{ctx:t}=e,n=(0,j.useSyncExternalStore)(Zn,ln),a=sn(n),o=(0,j.useMemo)(()=>Cr(t.connection),[t]),r=(0,j.useCallback)(h=>{let f=sn(ln()),y=!h||h==="workbenches"&&["desktop","cluster"].includes(f.panel);Ot({panel:h},{replace:y,backToPanelParent:y})},[]),s=(0,j.useCallback)(()=>r("workbenches"),[r]),c=(0,j.useCallback)(()=>r("inbox"),[r]),l=(0,j.useCallback)(()=>r("transfer"),[r]),i=(0,j.useCallback)(h=>{let f=sn(ln());Ot({hash:Jo(h.id,h.id===f.peerId?f.hash:void 0),panel:"",localHash:f.isRemote?void 0:f.hash},{replace:f.panel==="workbenches"})},[]),d=hl(a.panel==="workbenches",{peerId:a.peerId,location:n,onSelected:i}),u=(0,j.useCallback)((h,f)=>Ot({hash:h},f),[]),m=(0,j.useCallback)((h,f)=>u(Jo(a.peerId,h),f),[u,a.peerId]),g=()=>{let h=window.history.state?.godbotLocalHash,f=typeof h=="string"&&h.startsWith("#")?h:"#/godbot";Ot({hash:f,panel:""},{replace:a.panel==="workbenches"})},b=d.selectedPeer;return(0,j.useLayoutEffect)(()=>_n(t.get("locale")),[t]),(0,j.useEffect)(()=>{let h=Vt(Ru+qn+Lu+Ou+Bu,"workspace-controls");return()=>h.remove()},[]),(0,j.useLayoutEffect)(()=>{if(!a.isRemote)return;let h=ad(),f=ja();return()=>{f(),h()}},[a.isRemote]),(0,j.createElement)(j.Fragment,null,a.isRemote?b?(0,j.createElement)(j.Suspense,{fallback:(0,j.createElement)(wt,{variant:"boot",title:b.name||v("Remote workbench"),label:v("Connecting\u2026")})},(0,j.createElement)(Kg,{key:b.id,selection:d,manage:s,local:g,colorSchemeControl:(0,j.createElement)(_u,{ctx:t}),launchSessions:()=>r("remote-session"),route:a.hash,onNavigate:m})):(0,j.createElement)(em,{route:a,selection:d,openPicker:s,goLocal:g}):(0,j.createElement)(tm,{...e,client:o,openPicker:s,openInbox:c,openTransfer:l,hash:a.hash,navigateHash:u}),(0,j.createElement)(Sl,{client:o,route:a,setPage:r,selection:d,goLocal:g}))}function em({route:e,selection:t,openPicker:n,goLocal:a}){let o=!e.peerId||t.restoreError,r=t.choices.find(c=>c.id===e.peerId)?.name,s=(0,j.createElement)(j.Fragment,null,t.restoreError&&(0,j.createElement)("button",{type:"button",className:"bt-soft",onClick:t.retry},v("Refresh")),(0,j.createElement)("button",{type:"button",className:"bt-soft",onClick:n},An("Remote Access")),(0,j.createElement)("button",{type:"button",className:"bt-soft",onClick:a},An("This device")));return(0,j.createElement)(Ko,{"data-godbot-remote-workbench":"",header:(0,j.createElement)("h1",null,r||v("Remote workbench"))},o?(0,j.createElement)("div",{className:"gb-sv-empty"},(0,j.createElement)("p",{role:"alert"},t.restoreError?vn(t.restoreError):v("Connection unavailable")),(0,j.createElement)("div",{className:"gb-chat-tools"},s)):(0,j.createElement)(wt,{variant:"boot",contained:!0,title:r||v("Remote workbench"),label:v("Connecting\u2026"),actions:s}))}function tm({ctx:e,feed:t,snapshot:n,hostIdentity:a,baseHooks:o,client:r,openPicker:s,openInbox:c,openTransfer:l,hash:i,navigateHash:d}){let[u,m]=(0,j.useState)(!1),g=(0,j.useMemo)(()=>Xa(e.slots,o),[e.slots,o]),b=(0,j.useMemo)(()=>Mu(e,d),[e,d]);(0,j.useLayoutEffect)(()=>b.receive(i),[b,i]),(0,j.useLayoutEffect)(()=>{let z=e.slots.register({name:"conversation.session.header",priority:0,inject:()=>{let ie=e.sessions.activeTarget.getSnapshot();return{sessionId:ie?.partId||ie?.sessionId||"",hooks:o}}},()=>null),W=e.slots.register({name:"settings.general.item",id:"color-scheme",order:1},()=>(0,j.createElement)(_u,{ctx:e})),te=e.slots.register({name:"settings.general.item",id:"standalone-info",order:2},()=>(0,j.createElement)(Qg,{ctx:e,snapshot:n,hostIdentity:a})),ee=b.bind(),se=Au(e,r,{manageLocale:!1,locationRoute:b,clusterButton:ie=>(0,j.createElement)(Pu,ie),computerButton:()=>(0,j.createElement)(kl,{onOpen:s}),onInbox:c,onTransfer:l});return m(!0),()=>{m(!1),ee(),se?.(),te(),W(),z()}},[e,r,o,n,a,s,c,l,b]);let h=(0,j.useSyncExternalStore)(e.sessions.activeTarget.subscribe,e.sessions.activeTarget.getSnapshot,e.sessions.activeTarget.getSnapshot),f=h?.partId||h?.sessionId||"",y=(0,j.useSyncExternalStore)(z=>e.slots.subscribe("sidebar.workspaces",z),()=>e.slots.getVersion("sidebar.workspaces"),()=>e.slots.getVersion("sidebar.workspaces")),x=(0,j.useSyncExternalStore)(z=>e.slots.subscribe("sidebar.settings",z),()=>e.slots.getVersion("sidebar.settings"),()=>e.slots.getVersion("sidebar.settings")),I=e.slots.entries("sidebar.workspaces")[0]?.inject?.()?.hooks?.roster,N=(0,j.useMemo)(()=>({wide:!0,renderSlot:g}),[g]),P=(0,j.useMemo)(()=>f?{sessionId:f}:null,[f]),A=e.get("workspaceReview"),$=(0,j.useSyncExternalStore)(A.subscribe,()=>A.getSnapshot()!==null,()=>A.getSnapshot()!==null);return(0,j.createElement)(j.Fragment,null,(0,j.createElement)(Ko,{sidebar:(0,j.createElement)(j.Fragment,null,(0,j.createElement)(hn,{slots:e.slots,name:"sidebar.workspaces",baseHooks:o,props:Yg}),(0,j.createElement)("div",{className:"gb_footArea"},(0,j.createElement)("div",{className:"gb_footerActions"}),(0,j.createElement)("div",{className:"gb_settingsArea"},(0,j.createElement)(hn,{slots:e.slots,name:"sidebar.settings",baseHooks:o,props:N})))),header:(0,j.createElement)(j.Fragment,null,(0,j.createElement)("div",{className:"gb_headerLeading"}),P?(0,j.createElement)(hn,{slots:e.slots,name:"conversation.session.header",baseHooks:o,props:P}):null)},u?(0,j.createElement)(Zg,{ctx:e,feed:t,client:r,hostIdentity:a}):(0,j.createElement)(wt,{variant:"boot",contained:!0,title:"Godbot",label:v("Setting up your Main Bot\u2026")})),(0,j.createElement)(hn,{slots:e.slots,name:"shell.overlay",baseHooks:o}),$?(0,j.createElement)(j.Suspense,{fallback:(0,j.createElement)(wt,{variant:"panel",overlay:!0,label:v("Loading\u2026")})},(0,j.createElement)(Jg,{state:A})):null,I&&!u?(0,j.createElement)(Xg,{ctx:e,useRoster:z=>(0,j.useSyncExternalStore)(I.subscribe,()=>z(I.getSnapshot()),()=>z(I.getSnapshot()))}):null)}function tk(e){return Za(e)}export{ek as AppShell,nr as applyColorScheme,tk as createAppBaseHooks,tr as readColorSchemePref};
