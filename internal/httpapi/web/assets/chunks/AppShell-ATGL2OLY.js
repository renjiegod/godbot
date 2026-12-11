import{$a as Sl,A as ti,Aa as ol,B as dn,Ba as al,C as ni,Ca as un,D as Vo,Da as rl,E as oi,Ea as sl,F as ai,Fa as il,G as ri,Ga as ll,H as si,Ha as cl,I as Ho,Ia as dl,Ja as ul,K as di,Ka as pl,La as bl,Ma as gl,N as Jo,Na as ml,Oa as fl,P as ui,Pa as yl,Q as pi,Qa as Zo,R as bi,Ra as Dn,S as gi,T as mi,U as fi,V as hi,W as vi,X as yi,Y as wi,Ya as wl,Z as Ai,Za as ea,_ as Oi,_a as kl,a as yr,b as Kn,c as wr,ca as Pi,d as xr,da as Mi,e as kr,ea as Di,f as Sr,fa as _i,g as $r,ga as ji,h as ss,ha as zi,i as is,ia as $i,j as qo,ja as Ui,k as Qt,ka as Fi,l as Dt,la as Qo,m as ls,ma as qi,n as cs,na as Wi,o as us,oa as Gi,p as ps,pa as Vi,q as Gs,qa as Hi,r as Vs,ra as Ki,s as Hs,sa as Ji,t as Ks,ta as Yi,u as Js,ua as Qi,v as Ys,va as Xi,w as Qs,wa as Zi,x as Xs,xa as el,y as Zs,ya as tl,z as ei,za as nl}from"./chunk-KSVJINLD.js";import{a as At,b as ts,c as ns,h as os,j as Pn,l as as,n as rs,o as Fo,p as Yo,q as Bi}from"./chunk-GNIDO7J6.js";import{A as vl,D as pn,E as ta,J as xl,K as bn,L as ro,M as _t,a as Nr,b as An,c as Cr,d as Wt,e as Ri,h as Li,p as hl,t as De,u as We,v as It,w as Xo,x as yt,y as Xt,z as ao}from"./chunk-R5ITM77W.js";import{a as Yn,d as zr,e as jo,f as zo}from"./chunk-Q7ESSNCL.js";import{a as er,b as tr,c as nr}from"./chunk-B3Y3MYBT.js";import{a as Ro,b as Xa,c as Sn,e as Za}from"./chunk-NSRHWQBT.js";import"./chunk-A5E5RH2B.js";import{a as Mn}from"./chunk-FDXI46AR.js";import{b as Ni,d as Ci,f as Ti,i as Ei,k as Ii}from"./chunk-VMD6TNSC.js";import{$a as As,$b as qs,Ab as js,B as Uo,Bc as Si,Ca as ys,Cb as zs,D as Gr,E as Vr,Ea as ws,F as Kr,Gb as $s,Ha as xs,Ia as ks,Ib as cn,J as Xn,Ja as Ss,M as Jr,Ma as Ns,Na as Cs,Nb as Us,Oa as Ts,Q as Mt,S as Yr,Sa as Es,Ua as Is,Zb as Fs,a as Yt,ac as Ws,b as st,c as Ln,d as Or,dc as Ko,e as Br,f as Pr,ga as ds,gb as Rs,hb as Ls,hc as ii,i as Jn,ib as Os,ic as li,j as Mr,k as Dr,l as _r,lb as Bs,m as jr,mb as Ps,nb as Ms,oa as Vt,ob as ln,oc as ci,pa as bs,qa as gs,qc as xi,rc as ki,s as $o,sb as Ds,t as Ur,ta as ms,u as On,ub as Go,v as Fr,va as fs,w as qr,x as Qn,xa as hs,ya as vs,yb as _s,z as Wr}from"./chunk-F37OSNEP.js";import{A as Do,B as _o,D as Hr,G as Ot,H as Wo,J as oo,d as Mo,f as Er,g as Ir,h as Ar,q as Rn,r as Rr,y as Lr}from"./chunk-56G6I5WW.js";import{a as Ft}from"./chunk-HRP7646V.js";import{Ba as Xr,D as pr,Da as Zr,Ea as es,F as br,Fa as sn,Ga as no,H as Tn,I as Oo,K as Bo,L as En,O as Po,P as gr,Q as mr,R as In,S as fr,W as rn,Z as hr,_ as vr,a as qt,b as Vn,d as an,da as Tr,e as lr,ea as Gt,f as cr,i as Cn,j as dr,k as ur,ma as Ie,na as Zn,qa as eo,r as Hn,ra as to,ta as Bn,za as Qr}from"./chunk-BYWCNPG7.js";import{a as Qa}from"./chunk-W2VOMHNH.js";import"./chunk-6LAT5ADO.js";import{a as Et}from"./chunk-HWA7JDHK.js";import{a as or,f as Kt,g as Jt}from"./chunk-LSP26LZU.js";import{a as Lo}from"./chunk-VC3HGR5L.js";import{c as ar,d as Gn,e as rr,f as sr,g as ir}from"./chunk-GNLTHBQW.js";import{a as Pe,c as qn,d as v,e as Nn,f as Wn}from"./chunk-UBIKAJG6.js";import{b as Re}from"./chunk-6DHFEWGX.js";var j=Re(Pe(),1);var Ke=Re(Pe(),1);var Nl=["--bt-skin-main","--bt-skin-sidebar","--bt-skin-card"],Xu=/^#([0-9a-f]{3,4}|[0-9a-f]{6}|[0-9a-f]{8})$/i,Zu=/^rgba?\(\s*([\d.]+)[\s,]+([\d.]+)[\s,]+([\d.]+)(?:\s*[,/]\s*([\d.]+)(%?))?\s*\)$/i;function _n(e){let t=String(e??"").trim(),n=Xu.exec(t);if(n!==null){let o=n[1],r=c=>{let l=o.length<=4?o[c]+o[c]:o.slice(c*2,c*2+2);return Number.parseInt(l,16)},s=o.length===4||o.length===8?r(3)/255:1;return{r:r(0),g:r(1),b:r(2),a:s}}let a=Zu.exec(t);if(a!==null){let o=a[4]===void 0?1:a[5]==="%"?Number(a[4])/100:Number(a[4]);return{r:Number(a[1]),g:Number(a[2]),b:Number(a[3]),a:Math.max(0,Math.min(1,o))}}}var so=e=>Math.max(0,Math.min(255,Math.round(e))).toString(16).padStart(2,"0"),io=({r:e,g:t,b:n},a)=>`#${so(e)}${so(t)}${so(n)}${so(a*255)}`,Cl=e=>_n(e)?.a??1;function ep({main:e,sidebar:t,colors:n},{minAlpha:a=.7}={}){let o={},r=l=>Math.min(1,Math.max(l,a)),s=Cl(e),c=Cl(t);if(s<1){let l=r(s);o["--bt-skin-main"]=io(_n(n.main)??{r:252,g:252,b:252},l),o["--bt-skin-card"]=io(_n(n.card)??{r:255,g:255,b:255},l)}return c<1&&(o["--bt-skin-sidebar"]=io(_n(n.sidebar)??{r:247,g:247,b:247},r(c))),o}function Tl(e,t,{minAlpha:n=.7}={}){let a=e?.body;if(a===void 0)return{};let r=a.hasAttribute?.("data-ds-dark-theme")===!0?t.dark:t.light,s={main:r.bg,sidebar:r.sidebar,card:r.card},c=e.defaultView?.getComputedStyle?.(a),l=i=>{let d=c?.getPropertyValue?.(i)?.trim()??"";if(d===""||_n(d)!==void 0)return d;let u=e.createElement("canvas");u.width=u.height=1;let m=u.getContext("2d");m.fillStyle=d,m.fillRect(0,0,1,1);let[g,b,h,f]=m.getImageData(0,0,1,1).data;return io({r:g,g:b,b:h},f/255)};return ep({main:l("--dsw-alias-bg-base"),sidebar:l("--dsw-specific-sidebar-fill"),colors:s},{minAlpha:n})}function El(e,t){let n=e?.body;return{apply:()=>{if(n===void 0)return;let o=t()??{};for(let r of Nl)o[r]===void 0?n.style.removeProperty(r):n.style.getPropertyValue?.(r)!==o[r]&&n.style.setProperty(r,o[r])},clear(){if(n!==void 0)for(let o of Nl)n.style.removeProperty(o)}}}var re=Re(Pe(),1);var ql=Re(Qa(),1);var bt=Re(Pe(),1);var na=At.notify;function Il({before:e,after:t,viewing:n,focused:a,enabled:o,muted:r,group:s}){if(e===void 0||o!==!0||r===!0||n===!0&&a===!0)return;let c=e?.pendingInteraction!==void 0;if(t?.pendingInteraction!==void 0&&(!c||t.pendingInteraction!==e.pendingInteraction))return"question";if(s!==!0&&t?.completionUnread===!0&&e?.completionUnread!==!0)return"reply"}function Al({title:e,kind:t}){let n=String(e??"").trim().slice(0,60),a=v(t==="question"?"Waiting for your answer":"A new reply is waiting");return{title:n===""?"Godbot":n,body:a}}function Rl(e){try{let t=JSON.parse(e??"null");if(t===null||typeof t!="object")return{enabled:!0,muted:{}};let n=t.muted!==null&&typeof t.muted=="object"?Object.fromEntries(Object.entries(t.muted).filter(([,a])=>a===!0)):{};return{enabled:t.enabled!==!1,muted:n}}catch{return{enabled:!0,muted:{}}}}function Ll(e,t){let n=typeof t.enabled=="boolean"?t.enabled:e.enabled,a={...e.muted};return t.mute!==void 0&&(t.mute.on===!0?a[t.mute.id]=!0:delete a[t.mute.id]),{enabled:n,muted:a}}function Ol(e){let t=0;for(let n of e??[])(n.unread===!0||n.pending===!0)&&(t+=1);return t}function Bl({statuses:e,roster:t,approvals:n=[]}){let a=[];for(let[o,r]of[[!1,t.bots??[]],[!0,t.rooms??[]]])for(let s of r){let c=s.sessionId??s.id,l=e?.get(c),i=t.questions?.[c],d=n.filter(g=>o?g.roomId===s.id:g.roomId===void 0&&g.botId===s.id),u=l?.pendingInteraction,m=[...i?[`question:${i.id}`]:[],...d.map(g=>`approval:${g.id}`),...u!==void 0?[`interaction:${u?.id??u?.kind??"pending"}`]:[]].sort();l===void 0&&m.length===0||a.push({id:s.id,sessionId:c,name:s.name,group:o,unread:l?.completionUnread===!0,pending:m.length>0,status:{...l,pendingInteraction:m.length>0?m.join("|"):void 0}})}return a}var tp=e=>Promise.resolve(co()?.notify?.(e)).catch(()=>{}),co=()=>typeof window>"u"?void 0:Yt(),aa=()=>Rl(typeof localStorage>"u"?null:localStorage.getItem(na)),np=e=>{try{localStorage.setItem(na,JSON.stringify(e))}catch{}return e},oa=new Set,lo=aa();function op(){let[,e]=(0,bt.useState)(0);return(0,bt.useEffect)(()=>{let t=()=>e(n=>n+1);return oa.add(t),()=>{oa.delete(t)}},[]),lo}function Pl(e){lo=np(Ll(lo,e));for(let t of oa)t();return lo}function Ml({useSessions:e,useSessionStatus:t,useRoster:n,useWork:a,actions:o}){let r=a(d=>d),s=n(d=>d),c=t(d=>d),l=e(d=>Object.values(d.byId).find(u=>(u?.retainedBy?.mainView??0)>0)?.id??null),i=(0,bt.useRef)(new Map);return(0,bt.useEffect)(()=>{co()?.onOpenSession?.(u=>{o.openSession?.(u)})},[]),(0,bt.useEffect)(()=>{let d=aa(),u=document.hasFocus?.()!==!1&&document.visibilityState!=="hidden",m=Bl({statuses:c,roster:s,approvals:r.approvals}),g=new Map;for(let b of m){let{id:h,sessionId:f,name:y,group:x,status:k}=b,I=i.current.get(h);g.set(h,k);let N=Il({before:I,after:k,viewing:l===f,focused:u,enabled:d.enabled,muted:d.muted[h]===!0,group:x});N!==void 0&&tp({sessionId:h,...Al({title:y,kind:N})})}i.current=g,co()?.setBadge?.(Ol(m))},[c,l,s,r]),null}function Dl(){let e=op(),[t,n]=(0,bt.useState)(void 0);(0,bt.useEffect)(()=>{let o=!1;return Promise.resolve(co()?.notifyStatus?.()).then(r=>{o||n(r)}).catch(()=>{}),()=>{o=!0}},[]);let a=t==="denied";return(0,bt.createElement)("div",{className:"bt-set-row"},(0,bt.createElement)("div",{className:"bt-set-copy"},(0,bt.createElement)("span",null,v("Notifications")),(0,bt.createElement)("span",{className:"bt-set-hint"},v("Tell me when a Bot answers while I am looking elsewhere.")),a?(0,bt.createElement)("span",{className:"bt-set-hint bt-danger",role:"alert"},v("System notifications are turned off for Godbot. Unread marks still show them.")):null),(0,bt.createElement)("div",{className:"bt-set-control"},(0,bt.createElement)(cn,{label:v("Notifications"),on:e.enabled===!0,onChange:o=>Pl({enabled:o})})))}function ra(e){return aa().muted[e]===!0}function _l(e){return Pl({mute:{id:e,on:!ra(e)}})}function sa({mode:e,plain:t=!1}){return{shell:e==="bot",conversation:e==="bot"&&!t}}var gn=["shell","conversation"];function jl(e,t){for(let n of[...e].reverse())try{n?.()}catch(a){console.warn(`[Godbot] ${t}`,a)}}function zl(e,{onError:t}={}){let n={shell:[],conversation:[]},a=c=>{let l=n[c];n[c]=[],jl(l,`withdraw ${c}`)},o=c=>{let l=[];try{for(let i of e[c]())i&&l.push(i());return n[c]=l,!0}catch(i){return jl(l,`roll back ${c}`),console.warn(`[Godbot] install ${c}`,i),t?.(c,i),!1}},r={},s={reconcile(c){r=c;for(let l of[...gn].reverse())c[l]||a(l);for(let l of gn)if(!(!c[l]||n[l].length>0)&&!o(l))break},remount(c,l=r){if(gn.includes(c)){for(let i of gn.slice(gn.indexOf(c)+1))a(i);a(c),s.reconcile(l)}},dispose(){for(let c of[...gn].reverse())a(c)}};return s}function mn(e,{priority:t,key:n,id:a}){if(t===void 0)return;let o=e.filter(r=>(n===void 0||r.options?.key===n)&&(a===void 0||r.options?.id===a)).map(r=>(r.options?.priority??0)-1);return Math.min(t,...o)}var ap=Kt(()=>import("./settings-SLE6HRKS.js").then(e=>({default:e.SettingsDialog}))),rp={"settings.launcher":{kind:"single",scope:"root"},"settings.trigger":{kind:"single",scope:"root"},"settings.header":{kind:"single",scope:"root"},"settings.action":{kind:"list",scope:"root"},"settings.close":{kind:"single",scope:"root"},"settings.section":{kind:"list",scope:"root"},"settings.section.icon":{kind:"list",scope:"root",inline:!0},"settings.onboarding":{kind:"list",scope:"root"},"settings.general.item":{kind:"list",scope:"root"}},sp=new Set(["welcome-notice"]),ip=160,lp=2e3,cp=800,Wl=new Set(["checking","downloading","verifying","installing"]);function la(e){let t=e,n=new Set;return{getSnapshot:()=>t,subscribe:a=>(n.add(a),()=>n.delete(a)),set:a=>{t=typeof a=="function"?a(t):a;for(let o of[...n])o()}}}var dp=e=>(typeof e=="function"?e():e)??"";function ia(e,t,n,a){let o=-1,r=-1,s=[];return{getSnapshot:()=>{let c=e.getVersion(n),l=t()?.getSnapshot?.()?.revision??0;return(c!==o||l!==r)&&(o=c,r=l,s=a(e.entries(n))),s},subscribe:c=>{let l=[e.subscribe(n,c)],i=t();return typeof i?.subscribe=="function"&&l.push(i.subscribe(c)),()=>{for(let d of l)d()}}}}var Gl=(e,t)=>e.order-t.order,up=e=>e.map(t=>({id:t.options.id??"",order:t.options.order??0,label:dp(t.options.label)})).sort(Gl),Vl=e=>e.map(t=>({id:t.options.id??"",order:t.options.order??0})).sort(Gl),pp=e=>Vl(e).filter(t=>!sp.has(t.id));function bp(e){let t=la({failed:!1,opening:!1}),n=!0,a=!1,o=e?.subscribe(r=>{n&&(a=!0,t.set(s=>({...s,presentation:r,failed:!1})))});return e?.status().then(r=>{n&&!a&&t.set(s=>({...s,presentation:r}))},()=>{n&&!a&&t.set(r=>({...r,failed:!0}))}),{store:t,open:()=>{let r=t.getSnapshot();!n||e===void 0||r.opening||Wl.has(r.presentation?.phase)||(t.set({...r,opening:!0}),e.open().catch(()=>{n&&t.set(s=>({...s,failed:!0}))}).finally(()=>{n&&t.set(s=>({...s,opening:!1}))}))},dispose:()=>{n=!1,o?.()}}}function gp(e){let t=Object.values(e?.byId??{}).find(n=>(n?.retainedBy?.mainView??0)>0);return e?.phase==="ready"&&(t===void 0||t.blank===!0)}function mp({steps:e,requested:t,active:n,completed:a}){return t!==void 0?e.find(o=>o.id===t):n?e.find(o=>!a.has(o.id)):void 0}function fp(e){let[t,n]=(0,re.useState)(!1),[a,o]=(0,re.useState)(!1),r=(0,re.useRef)(e),s=(0,re.useRef)(void 0);return(0,re.useLayoutEffect)(()=>{let c=r.current;if(r.current=e,e!=="connected"){n(!1);return}(c==="disconnected"||c==="connecting")&&n(!0)},[e]),(0,re.useLayoutEffect)(()=>{if(!t||a)return;let c=setTimeout(()=>n(!1),lp);return()=>clearTimeout(c)},[t,a]),(0,re.useLayoutEffect)(()=>{if(e==="connecting"){s.current=Date.now();return}let c=s.current;if(c===void 0)return;s.current=void 0;let l=cp-(Date.now()-c);if(l<=0)return;o(!0);let i=setTimeout(()=>o(!1),l);return()=>{clearTimeout(i),o(!1)}},[e]),e==="connecting"||a?"connecting":e==="disconnected"?"disconnected":t?"recovered":void 0}var $l={check:"Could not check for updates. Try again later.","check-network":"Could not check for updates. Check your connection and try again.",download:"Could not download the update. Try again.","download-network":"Could not download the update. Check your connection and try again.",install:"Could not install the update. Try again later.","install-network":"Could not install the update. Check your connection and try again.","stop-failed":"Tasks could not stop safely, so the update was not installed. Try again later.","tasks-changed":"New tasks started. Confirm again to stop them and update.","tasks-unavailable":"Task status is not available. Try again when the workspace is ready.","fullscreen-timeout":"Could not leave full screen. Leave full screen and try again."};function Hl(e){let{presentation:t,failed:n}=e;if(n||t===void 0)return{label:v("Retry update"),detail:v("Retry update")};let a={idle:"",checking:v("Checking for updates\u2026"),available:v("New version"),downloading:v("{percent}%",{percent:t.percent??0}),verifying:v("Verifying the update\u2026"),installing:v("Getting ready to restart\u2026"),ready:v("Install and restart"),error:v("Retry update")}[t.phase]??"";return t.phase==="checking"||t.phase==="verifying"||t.phase==="installing"?{label:a,detail:t.version??a}:t.phase==="error"?{label:a,detail:v($l[t.failure??"install"]??$l.install)}:t.phase==="downloading"&&t.version!==void 0?{label:a,detail:v("Downloading the update: {percent}%, version {version}",{percent:t.percent??0,version:t.version})}:{label:a,detail:t.version===void 0?a:v("{label}: {version}",{label:a,version:t.version})}}var Kl=e=>e.failed||e.presentation!==void 0&&e.presentation.phase!=="idle";function hp({view:e,hidden:t,onOpen:n}){if(t||!Kl(e))return null;let a=Hl(e),o=e.failed||e.presentation?.phase==="error",r=e.opening||Wl.has(e.presentation?.phase);return(0,re.createElement)(Gn,{label:a.detail,side:"top"},(0,re.createElement)("button",{type:"button",className:"bt-dsh-update","aria-label":a.label,"aria-disabled":r,onClick:()=>{r||n()}},(0,re.createElement)("span",{className:"bt-dsh-update-icon","aria-hidden":!0},o?(0,re.createElement)("span",{className:"bt-dsh-update-dot"}):r?(0,re.createElement)(ir,{size:14,className:"bt-spin"}):(0,re.createElement)(sr,{size:14})),(0,re.createElement)("span",null,a.label)))}function vp({useDesktopUpdate:e,useConnectionState:t}){let n=e(r=>r),a=t(r=>r);if((a==="disconnected"||a==="connecting")&&n.presentation?.phase!=="installing"||!Kl(n))return null;let o=Hl(n);return(0,re.createElement)(Gn,{label:o.detail,side:"right"},(0,re.createElement)("span",{role:"img","aria-label":o.label,className:"bt-dsh-update-badge"}))}function yp({wide:e}){return(0,re.createElement)(re.Fragment,null,(0,re.createElement)(Tn),e?(0,re.createElement)("span",{className:"bt-settings-trigger-label"},v("Settings")):null)}function wp(e){let{wide:t,renderSlot:n,actions:a,useUi:o,useRoster:r,useUpdate:s,useSessions:c,useSections:l,useGeneralItems:i,useOnboardingSteps:d,useOnboardingRequest:u,useConnectionState:m,useDesktopUpdate:g,useSettingsShortcut:b,reconnect:h,openDesktopUpdate:f,openOnboarding:y,finishOnboarding:x,holdSeat:k}=e,I=o(D=>D.settings),N=r(D=>D),B=l(D=>D),A=i(D=>D),$=d(D=>D),z=u(D=>D),W=m(D=>D),oe=g(D=>D),ne=b(D=>D),se=c(gp),[ie,Le]=(0,re.useState)(()=>new Set);(0,re.useEffect)(()=>{se||Le(new Set)},[se]);let J=mp({steps:$,requested:z,active:se,completed:ie}),pe=(0,re.useRef)(J);(0,re.useEffect)(()=>{let D=pe.current===void 0&&J!==void 0;pe.current=J,D&&I&&a.closeSettings()},[J,I]);let Oe=D=>{x(),Le(T=>T.has(D)?T:new Set([...T,D]))},ve=fp(W),ze=oe.presentation?.phase==="installing",[je,Ve]=sn(I,ip),be=!!je;(0,re.useEffect)(()=>be?a.holdSettingsLook?.():void 0,[be]),(0,re.useLayoutEffect)(()=>k?.(),[]);let ke=I!=null,Be=()=>a.openSettings("general");return(0,re.createElement)(re.Fragment,null,(0,re.createElement)("div",{className:"bt-settings-row","data-rail":t?void 0:""},n("settings.launcher",{wide:t,settingsOpen:ke,openSettings:Be,openOnboarding:y,...ne?.keys?.length?{settingsShortcut:{keys:ne.keys,aria:ne.aria}}:{}},{fallback:(0,re.createElement)(Gn,{disabled:ke,label:v("Settings"),shortcutKeys:ne?.keys},(0,re.createElement)("button",{type:"button",className:"bt-settings-trigger","aria-label":v("Settings"),"aria-keyshortcuts":ne?.aria,"aria-haspopup":"dialog","aria-expanded":ke,onClick:Be},n("settings.trigger",{wide:t})))}),(0,re.createElement)(rr,{state:t&&!ze?ve:void 0,disconnectedLabel:v("Connection lost. Refresh to retry"),connectingLabel:v("Reconnecting"),recoveredLabel:v("Connected"),reconnectActionLabel:v("Connection lost. Reconnect now"),restartActionLabel:v("Connection dropped and retrying. Reconnect now"),onReconnect:h}),t?(0,re.createElement)(hp,{view:oe,hidden:ve!==void 0&&!ze,onOpen:f}):null),je?(0,ql.createPortal)((0,re.createElement)(Jt,{fallback:(0,re.createElement)(Et,{variant:"panel",overlay:!0,label:v("Loading\u2026")})},(0,re.createElement)(ap,{page:je.page,id:je.id,roster:N,actions:a,useUpdate:s,leaving:Ve,dsh:{sections:B,items:A,renderSlot:n}})),document.body):null,J!==void 0?n("settings.onboarding",{stepId:J.id,explicit:z!==void 0,complete:()=>Oe(J.id),openSection:D=>{x(),a.openSettings(...xp(D))}},{only:J.id}):null)}function xp(e){return e==="general"?["general"]:e==="models"?["models"]:["dsh",e]}function Ul(e,t,n){let a=e?.version!==t?.version?"version":"commit";return[e?.[a]??n,t?.[a]??n]}function Fl({label:e,from:t,to:n,done:a}){return(0,re.createElement)(re.Fragment,null,(0,re.createElement)("span",{className:"bt-release-label"},e),(0,re.createElement)("span",{className:`bt-release-name${a?" bt-release-faded":""}`},t),(0,re.createElement)("span",{"aria-hidden":!0,className:`bt-release-line${a?" bt-release-done":""}`}),(0,re.createElement)("span",{className:`bt-release-name${a?"":" bt-release-faded"}`},n))}function kp({useReleaseChange:e,dismissRelease:t,reloadPage:n}){let a=e(i=>i);if(a==null)return null;let o=v("Unknown"),[r,s]=Ul(a.previous,a.host,o),[c,l]=Ul(a.page,a.host,o);return(0,re.createElement)(Ft,{title:v("The service version changed"),close:t,closeLabel:v("Not now"),dismissOnBackdrop:!0},(0,re.createElement)("p",null,v("This page paused live updates. Reload to load the new version.")),(0,re.createElement)("div",{className:"bt-release-grid"},(0,re.createElement)(Fl,{label:v("Service"),from:r,to:s,done:!0}),(0,re.createElement)(Fl,{label:v("Page"),from:c,to:l,done:!1})),(0,re.createElement)("div",{className:"gb-modal-actions bt-release-actions"},(0,re.createElement)("button",{type:"button",onClick:t},v("Not now")),(0,re.createElement)("button",{type:"button",className:"gb-modal-primary",onClick:n},v("Reload to load the new version"))))}function Sp({useDocument:e,openDocument:t,loadDocument:n}){let a=e(o=>o);return(0,re.useEffect)(()=>{n()},[]),a.status!=="ready"?null:(0,re.createElement)("div",{className:"bt-doc-action"},a.error?(0,re.createElement)("span",{className:"bt-danger bt-set-hint",role:"alert"},v("Could not open the settings file")):null,(0,re.createElement)("button",{type:"button",className:"bt-soft bt-soft-sm",disabled:a.opening,onClick:t},v("Open settings file")))}function Np(e,t){let n=la({status:"idle",opening:!1,error:null}),a=null,o=()=>{let r=e.getSnapshot();if(r.view===void 0){r.error!==null&&r.error!==void 0&&n.set(s=>({...s,status:"unavailable",error:r.error}));return}n.set(s=>({...s,status:r.view.hasDocument?"ready":"unavailable",error:null}))};return{store:n,load:async()=>{a??=e.subscribe(o),n.set(r=>({...r,status:r.status==="ready"?"ready":"loading",error:null})),await e.ensure(),o()},open:async()=>{let r=n.getSnapshot();if(!(r.status!=="ready"||r.opening)){n.set(s=>({...s,opening:!0,error:null}));try{let s=await t();s.ok||n.set(c=>({...c,error:s.error?.message??"failed"}))}catch(s){n.set(c=>({...c,error:String(s?.message??s)}))}finally{n.set(s=>({...s,opening:!1}))}}},dispose:()=>{a?.(),a=null}}}function Cp({useDeveloperTools:e,setEnabled:t}){let n=e(c=>c),[a,o]=(0,re.useState)(!1),[r,s]=(0,re.useState)(!1);return(0,re.createElement)("div",{className:"bt-set-row"},(0,re.createElement)("div",{className:"bt-set-copy"},(0,re.createElement)("span",null,v("Show code work view")),r?(0,re.createElement)("span",{className:"bt-set-hint bt-danger",role:"alert"},v("Could not save. Try again.")):null),(0,re.createElement)("div",{className:"bt-set-control"},(0,re.createElement)(cn,{label:v("Show code work view"),on:n===!0,disabled:a||n===void 0,onChange:c=>{o(!0),s(!1),Promise.resolve(t(c)).catch(()=>s(!0)).finally(()=>o(!1))}})))}function Tp(e){let t=0;return{hold:()=>{t+=1,e?.set(!0);let n=!1;return()=>{n||(n=!0,t-=1,t===0&&e?.set(!1))}}}}function Jl(e,{face:t,actions:n,ui:a,held:o}){let r=e.slots,s=()=>e.get("locale"),c=la(void 0),l=N=>{n.closeSettings(),c.set(N)},i=()=>c.set(void 0),d=globalThis.dshDesktop,u=bp(d?.protocolVersion===1?d.updates:void 0),m={getSnapshot:()=>e.get("connection")?.state.getSnapshot(),subscribe:N=>e.get("connection")?.state.subscribe(N)??(()=>{})},g={getSnapshot:()=>e.get("shortcuts")?.catalog.getSnapshot().find(N=>N.id==="settings.open"),subscribe:N=>e.get("shortcuts")?.catalog.subscribe(N)??(()=>{})},b=ia(r,s,"settings.section",up),h=ia(r,s,"settings.general.item",Vl),f=ia(r,s,"settings.onboarding",pp),y=Tp(o),x=()=>{let N=t();return{...N,reconnect:()=>e.get("connection")?.reconnect(),openDesktopUpdate:()=>u.open(),openOnboarding:l,finishOnboarding:i,holdSeat:y.hold,hooks:{...N.hooks,sections:b,generalItems:h,onboardingSteps:f,onboardingRequest:c,connectionState:m,desktopUpdate:u.store,settingsShortcut:g}}},k=[()=>u.dispose(),r.inject("sidebar.settings",()=>{let N;try{N=r.register({name:"sidebar.settings",inject:x,children:rp},wp)}catch(A){return console.warn("[Godbot] DSH settings shell is on; Godbot settings show its own pages only",A),()=>{}}let B=r.inject("settings.trigger",()=>r.register({name:"settings.trigger"},yp));return()=>{B(),N()}})];d?.protocolVersion===1&&k.push(r.inject("sidebar.toggle.badge",()=>r.register({name:"sidebar.toggle.badge",inject:()=>({hooks:{desktopUpdate:u.store,connectionState:m}})},vp)));let I=[e.inject(["shortcuts"],N=>{N.effect(()=>N.shortcuts.register({id:"settings.open",label:()=>v("Open settings"),aliases:["settings","preferences"],defaults:{"desktop:macos":{code:"Comma",modifiers:["primary"]},"desktop:windows":{code:"Comma",modifiers:["primary"]},"desktop:linux":{code:"Comma",modifiers:["primary"]},"web:macos":{code:"Comma",modifiers:["primary","alt"]},"web:windows":{code:"Comma",modifiers:["primary","alt"]}},regions:["page","editable","terminal"],modals:["settings"],resolve:({modal:B})=>a.getSnapshot().settings?{status:"handled",run:()=>n.closeSettings()}:B!==null&&B!=="settings"?{status:"blocked",reason:"modal"}:{status:"handled",run:()=>n.openSettings("general")}}),"godbot: settings command")}),e.inject(["modules"],N=>{let B="shell.overlay",A="host-release-change";N.effect(()=>r.inject(B,()=>r.register({name:B,id:A,priority:mn(r.entries(B),{id:A,priority:-100}),inject:()=>({dismissRelease:()=>N.modules.entries.dismissRelease(),reloadPage:()=>globalThis.location.reload(),hooks:{releaseChange:N.modules.entries.releaseChange}})},kp)),"godbot: host release prompt")}),e.effect(()=>r.inject("settings.general.item",()=>r.register({name:"settings.general.item",id:"notifications",order:5},Dl)),"godbot: notifications row"),e.inject(["configForms"],N=>{N.effect(()=>r.inject("settings.general.item",()=>r.register({name:"settings.general.item",id:"developer-tools",order:15,inject:()=>({hooks:{developerTools:N.configForms.developerTools.enabled},setEnabled:async B=>{let A=N.configForms.get("ui-settings"),$=A.getSnapshot().value?.enabled,z=Date.now();await N.configForms.developerTools.setEnabled(B),$!==void 0&&$!==B&&A.getSnapshot().value?.enabled===B&&e.get("productAnalytics")?.track("code_work_view_toggle",{is_enabled:B},z)}})},Cp)),"godbot: code work view row")}),e.inject(["remote","remote.settings","configForms"],N=>{N.remote.$host?.isLoopback&&N.effect(()=>{let B=Np(N.configForms.describe(),()=>N.remote.settings.openSettingsDocument()),A=r.inject("settings.action",()=>r.register({name:"settings.action",id:"open-document",order:0,inject:()=>({hooks:{document:B.store},openDocument:()=>{B.open()},loadDocument:()=>{B.load()}})},Sp));return()=>{A(),B.dispose()}},"godbot: settings file action")})];return{openOnboarding:l,dispose:()=>{for(let N of I)N.dispose();for(let N of k)N()}}}var Yl=`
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
`;var Ql="@deepseek-ai/dsh-experimental-voice-input-bundle",Xl=new Set(["ready","standby","waking"]);async function da(e){let t=await e.catalog();if(!t?.ok)throw new Error(t?.error?.message??"Speech catalog failed");let n=t.value,a=n.providers.find(o=>o.id===n.selection.providerId);return{catalog:n,usable:Xl.has(a?.preparation?.phase)}}async function Zl(e,t){try{return(await e.prepare(t))?.ok!==!1}catch{return!1}}function ec(e){let t=e.providers.find(a=>a.id===e.selection.providerId)?.preparation;return t===void 0?{state:"done",failed:!1}:Xl.has(t.phase)?{state:"usable"}:t.phase==="failed"||t.phase==="cancelled"||t.phase==="unprepared"?{state:"done",failed:t.phase==="failed"}:{state:"waiting",pct:t.phase==="downloading"&&t.totalBytes?Math.floor(t.completedBytes/t.totalBytes*100):void 0}}function Ep(e,t=16e3){let n=new Uint8Array(44+e.length*2),a=new DataView(n.buffer),o=(r,s)=>{for(let c=0;c<s.length;c+=1)n[r+c]=s.charCodeAt(c)};return o(0,"RIFF"),a.setUint32(4,36+e.length*2,!0),o(8,"WAVEfmt "),a.setUint32(16,16,!0),a.setUint16(20,1,!0),a.setUint16(22,1,!0),a.setUint32(24,t,!0),a.setUint32(28,t*2,!0),a.setUint16(32,2,!0),a.setUint16(34,16,!0),o(36,"data"),a.setUint32(40,e.length*2,!0),e.forEach((r,s)=>{let c=Math.max(-1,Math.min(1,r));a.setInt16(44+s*2,c<0?Math.round(c*32768):Math.round(c*32767),!0)}),n}function Ip(e){let t="";for(let n=0;n<e.length;n+=32768)t+=String.fromCharCode(...e.subarray(n,n+32768));return btoa(t)}var ca=(e,t)=>Object.assign(new Error(e),{kind:e,cause:t});async function tc(){let e=navigator.mediaDevices;if(!e?.getUserMedia||typeof MediaRecorder>"u")throw ca("unavailable");let t;try{t=await e.getUserMedia({audio:{echoCancellation:!0,noiseSuppression:!0},video:!1})}catch(i){throw ca(i?.name==="NotAllowedError"?"blocked":"failed",i)}let n=new AudioContext,a=n.createAnalyser();a.fftSize=512,n.createMediaStreamSource(t).connect(a);let o=new Float32Array(a.fftSize),r=new MediaRecorder(t),s=[];r.ondataavailable=i=>{i.data.size>0&&s.push(i.data)},r.start();let c=!1,l=()=>{c||(c=!0,r.state!=="inactive"&&r.stop(),t.getTracks().forEach(i=>i.stop()),n.close().catch(()=>{}))};return{level(){if(c)return 0;a.getFloatTimeDomainData(o);let i=0;for(let d of o)i+=d*d;return Math.min(1,Math.sqrt(i/o.length)*4)},cancel:l,async finish(i){if(c||r.state==="inactive")return l(),null;try{await new Promise(h=>{r.onstop=h,r.stop()}),t.getTracks().forEach(h=>h.stop());let d=new Blob(s,{type:r.mimeType});if(d.size===0)return null;let u=await n.decodeAudioData(await d.arrayBuffer()),m=Math.max(1,Math.floor(Math.min(u.duration,i)*16e3)),g=new OfflineAudioContext(1,m,16e3),b=g.createBufferSource();return b.buffer=u,b.connect(g.destination),b.start(),Ep((await g.startRendering()).getChannelData(0))}finally{l()}}}}async function nc(e,t,n,a){if(n.byteLength>t.maxAudioBytes)throw ca("too-long");let o=await e.transcribe({audioBase64:Ip(n),...t.selection},a);if(!o?.ok)throw Object.assign(new Error(o?.error?.message??"Transcription failed"),{kind:"service"});return String(o.value?.text??"").trim()}function oc(e,t){let n=e?.timeline?.turns?.get(t);if(n===void 0)return;let a=n.data?.get("turn-tail")?.closing;if(a!==void 0)return a===null?"":(a.blocks??[]).filter(o=>o.kind==="text"&&o.text.trim()!=="").map(o=>o.text).join(`

`)}function ac({loud:e=.12,quiet:t=.06,quietMs:n=1200}={}){let a=0,o=0;return(r,s)=>r>=e?(a||=s,o=0,"speech"):a?(r<t&&(o||=s),o&&s-o>=n?"done":"speech"):"waiting"}var rc=e=>e.find(t=>t.store&&typeof t.inject=="function");function Ap(e,t){let n=rc(e);return{...n?{store:n.store}:{},inject:(...a)=>{let o=n?.inject(...a)??{},r=t();return{...o,...r,hooks:{...o.hooks,...r.hooks}}}}}function sc(e,t,n,a){let o="conversation.session.header",r,s,c=()=>{let i=e.entries(o).filter(u=>u.component!==n),d=rc(i);s&&r===d||(s?.(),r=d,s=e.register({name:o,priority:mn(i,{priority:a}),...Ap(i,t)},n))},l=e.subscribe(o,c);try{c()}catch(i){throw l(),i}return()=>{l(),s?.()}}var Zt=Re(Pe(),1);async function*ic(e,t){let n=0,a;for(;;){let o=await e("file-download",{...t,offset:n,...a===void 0?{}:{version:a}}),r=Uint8Array.from(atob(o.bytes),s=>s.charCodeAt(0));if(o.nextOffset===void 0){yield{...o,data:r};return}if(o.nextOffset!==n+r.length||o.done!==!0&&r.length===0||a!==void 0&&a!==o.version)throw new Error("This file is no longer available");if(yield{...o,data:r},o.done===!0)return;n=o.nextOffset,a=o.version}}function lc(e){if(typeof e!="string"||!e.includes("?"))return null;let t=new URLSearchParams(e.slice(e.indexOf("?")+1)),n=t.get("sessionId"),a=t.get("seq"),o=t.get("index"),r=a===null?NaN:Number(a),s=o===null?NaN:Number(o);return typeof n!="string"||n===""||!Number.isInteger(r)||!Number.isInteger(s)?null:{sessionId:n,seq:r,index:s}}function cc({actionUrl:e,available:t=!0,pending:n=!1}){let[a,o]=(0,Zt.useState)(!1),[r,s]=(0,Zt.useState)(null),c=lc(e);return c===null?null:(0,Zt.createElement)("span",{className:"bt-file-save"},(0,Zt.createElement)("button",{type:"button",className:"bt-soft bt-soft-sm",disabled:a||n||t!==!0,onClick:()=>{o(!0),s(null),(async()=>{let i=[],d;for await(let g of ic(Ie,c))i.push(g.data),d=g;let u=URL.createObjectURL(new Blob(i,{type:d.mime})),m=Object.assign(document.createElement("a"),{href:u,download:d.name});document.body.append(m),m.click(),m.remove(),setTimeout(()=>URL.revokeObjectURL(u),1e4)})().catch(i=>s(i?.message??v("Could not save this file"))).finally(()=>o(!1))}},a?v("Saving\u2026"):v("Save")),r===null?null:(0,Zt.createElement)("span",{className:"bt-set-hint",role:"alert"},r))}function dc(e,t){return(n,a)=>e?.get?.("chatFileMentions")?.forClosing(n,t,a)}var Qe=Re(Pe(),1);var wt=Re(Qa(),1);var ae=Re(Pe(),1);var Rp=160,ua=2,Lp=220,pa=180,Op=e=>[...new Set(String(e??"").toLowerCase().split(/\s+/).filter(Boolean))];function ba(e,t){let n=String(e??"");if(t.length===0)return n;let a=new RegExp(`(${t.map(o=>o.replace(/[.*+?^${}()|[\]\\]/g,"\\$&")).join("|")})`,"giu");return n.split(a).map((o,r)=>r%2===1?(0,ae.createElement)("mark",{key:r},o):o)}function Bp(e,t){let n=String(e??"");if(n.length<=pa)return n;let a=n.toLowerCase(),o=t.reduce((s,c)=>{let l=a.indexOf(c);return l>=0&&(s<0||l<s)?l:s},-1),r=Math.max(0,(o<0?0:o)-60);return`${r>0?"\u2026":""}${n.slice(r,r+pa)}${r+pa<n.length?"\u2026":""}`}var ga=(e,t)=>e?.botId===void 0?v("You"):t.byId[e.botId]?.name??e?.name??v("a Bot");function uc({line:e,roster:t,terms:n,className:a}){return(0,ae.createElement)("div",{className:a},(0,ae.createElement)("div",{className:"bt-gs-meta"},(0,ae.createElement)("span",{className:"bt-gs-author"},ga(e,t)),Number.isFinite(e.time)?(0,ae.createElement)("span",{className:"bt-gs-when"},Xn(e.time)):null),(0,ae.createElement)("div",{className:"bt-gs-line"},ba(e.text,n)))}function Pp({hit:e,roster:t,terms:n,back:a}){return(0,ae.createElement)("div",{className:"bt-gs-detail"},(0,ae.createElement)("button",{type:"button",className:"bt-gs-back",onClick:a},(0,ae.createElement)("span",{className:"bt-gs-back-ico","aria-hidden":!0},(0,ae.createElement)(ur)),v("Back to results")),(0,ae.createElement)("div",{className:"bt-gs-meta"},(0,ae.createElement)("span",{className:"bt-gs-author"},ga(e,t)),Number.isFinite(e.time)?(0,ae.createElement)("span",{className:"bt-gs-when"},Xn(e.time)):null),(0,ae.createElement)("div",{className:"bt-gs-full"},ba(e.text,n)),e.before!==void 0||e.after!==void 0?(0,ae.createElement)("div",{className:"bt-gs-context","aria-label":v("Around this message")},(0,ae.createElement)("div",{className:"bt-gs-context-label"},v("Around this message")),e.before!==void 0?(0,ae.createElement)(uc,{line:e.before,roster:t,terms:n,className:"bt-gs-ctx"}):null,e.after!==void 0?(0,ae.createElement)(uc,{line:e.after,roster:t,terms:n,className:"bt-gs-ctx"}):null):null)}function pc({room:e,roster:t,token:n,actions:a}){let[o,r]=(0,ae.useState)(""),[s,c]=(0,ae.useState)(null),[l,i]=(0,ae.useState)(!1),[d,u]=(0,ae.useState)(!1),[m,g]=(0,ae.useState)(null),[b,h]=(0,ae.useState)(null),[f,y]=(0,ae.useState)(null),[x,k]=(0,ae.useState)(!1),I=(0,ae.useRef)(null),N=(0,ae.useRef)(0),B=(0,ae.useRef)(null),A=()=>{x||(k(!0),setTimeout(()=>a.closeGroupSearch(n),Rp))};Vt(A);let $=Op(o),z=o.trim();(0,ae.useEffect)(()=>{let J=++N.current;if(B.current?.abort(),z.length<ua){c(null),i(!1),u(!1),g(null),h(null);return}u(!1),h(null);let pe=new AbortController,Oe=setTimeout(()=>{i(!0),Ie("group-search",{roomId:e.id,query:z},pe.signal).then(ve=>{J===N.current&&(c({query:z,results:Array.isArray(ve?.results)?ve.results:[],hasMore:ve?.hasMore===!0}),i(!1),g(null))},ve=>{ve?.name==="AbortError"||J!==N.current||(i(!1),g(ve))})},Lp);return()=>{clearTimeout(Oe),pe.abort(),B.current?.abort()}},[z,e.id]),(0,ae.useEffect)(()=>{y(null)},[z]);let W=s?.results??[],oe=()=>{if(d||s?.query!==z||s?.hasMore!==!0)return;let J=W.at(-1)?.seq,pe=Number.isInteger(J)?{before:J}:{offset:W.length},Oe=N.current,ve=new AbortController;return B.current?.abort(),B.current=ve,u(!0),h(null),Ie("group-search",{roomId:e.id,query:z,...pe},ve.signal).then(ze=>{if(Oe!==N.current)return;let je=Array.isArray(ze?.results)?ze.results:[];c(Ve=>{let be=new Set((Ve?.results??[]).map(Be=>Be.seq).filter(Be=>Be!==void 0)),ke=je.filter(Be=>Be.seq===void 0||!be.has(Be.seq));return{query:Ve?.query??z,results:[...Ve?.results??[],...ke],hasMore:ze?.hasMore===!0}}),u(!1)},ze=>{ze?.name==="AbortError"||Oe!==N.current||(u(!1),h(ze))})},ne=f!==null?(0,ae.createElement)(Pp,{hit:f,roster:t,terms:$,back:()=>y(null)}):z.length<ua?(0,ae.createElement)("div",{className:"bt-palette-empty"},(0,ae.createElement)("span",{className:"bt-palette-empty-icon","aria-hidden":!0},(0,ae.createElement)(Vn)),(0,ae.createElement)("span",{className:"bt-palette-empty-label"},v("Search this group\u2019s messages")),(0,ae.createElement)("span",{className:"bt-palette-empty-hint"},v("Type at least two characters"))):m!==null?(0,ae.createElement)("div",{className:"bt-palette-empty"},(0,ae.createElement)("span",{className:"bt-palette-empty-label"},Nn(m?.message??m))):W.length===0?(0,ae.createElement)("div",{className:"bt-palette-empty"},l?(0,ae.createElement)("span",{className:"bt-palette-empty-label"},v("Searching\u2026")):[(0,ae.createElement)("span",{className:"bt-palette-empty-icon",key:"ico","aria-hidden":!0},(0,ae.createElement)(Vn)),(0,ae.createElement)("span",{className:"bt-palette-empty-label",key:"label"},v("No messages found")),(0,ae.createElement)("span",{className:"bt-palette-empty-hint",key:"hint"},v("Try a different word"))]):W.map((J,pe)=>(0,ae.createElement)("button",{key:`${J.seq??pe}`,type:"button",className:"bt-gs-row",onClick:()=>y(J)},(0,ae.createElement)("div",{className:"bt-gs-meta"},(0,ae.createElement)("span",{className:"bt-gs-author"},ga(J,t)),Number.isFinite(J.time)?(0,ae.createElement)("span",{className:"bt-gs-when"},Xn(J.time)):null),(0,ae.createElement)("div",{className:"bt-gs-snippet"},ba(Bp(J.text,$),$)))),se=s?.query===z,ie=se&&s?.hasMore===!0?(0,ae.createElement)("button",{type:"button",className:"bt-soft bt-soft-sm",disabled:d,onClick:()=>{oe()}},v("Load more")):null,Le=se&&f===null&&m===null&&z.length>=ua&&W.length>0?(0,ae.createElement)("div",{className:"bt-gs-foot"},(0,ae.createElement)("span",null,W.length===1?v("1 match"):v("{count} matches",{count:W.length})),ie!==null||b!==null?(0,ae.createElement)("span",{className:"bt-gs-foot-side"},b!==null?(0,ae.createElement)("span",null,Nn(b?.message??b)):null,ie):null):null;return(0,ae.createElement)("div",{className:"bt-palette-layer","data-leaving":x||void 0},(0,ae.createElement)("div",{className:"bt-backdrop",onMouseDown:A}),(0,ae.createElement)("div",{className:"bt-palette bt-gs",role:"dialog","aria-modal":!0,"aria-label":v("Search this group")},(0,ae.createElement)("div",{className:"bt-palette-head"},(0,ae.createElement)("span",{className:"bt-palette-glyph","aria-hidden":!0},(0,ae.createElement)(Vn)),(0,ae.createElement)("input",{ref:I,autoFocus:!0,value:o,"aria-label":v("Search this group"),placeholder:v("Search messages in {name}",{name:e.name}),onChange:J=>r(J.target.value)}),o!==""?(0,ae.createElement)("button",{type:"button",className:"bt-palette-clear","aria-label":v("Clear search"),onClick:()=>{r(""),y(null),I.current?.focus()}},(0,ae.createElement)(Cn)):(0,ae.createElement)("button",{type:"button",className:"bt-palette-clear","aria-label":v("Close"),onClick:A},(0,ae.createElement)(Cn))),(0,ae.createElement)("div",{className:"bt-gs-body","aria-live":"polite"},ne),Le))}var ce=Re(Pe(),1);var ct=Re(Pe(),1);var Mp=1500,bc=[],Dp=[],_p=3e3,ma=e=>typeof e=="string"&&e.length>Mp?e:null,jp=e=>`Pasted text (${e.length} characters).txt`,zp=(e,t)=>e.attachmentId===null||t.includes(e.attachmentId);function $p(e){let t=e.querySelector('[data-slot="conversation.input.attachments"] [role="group"]');return t===null?[]:[...t.children].map(n=>{let a=n.querySelector("img[alt]")?.getAttribute("alt")??"";return a!==""?a:n.querySelector("[title]")?.getAttribute("title")??""})}function Up(e,t,n){if(n.length!==t.length)return[];let a=new Set;for(let r of e)r.attachmentId!==null&&a.add(r.attachmentId);let o=[];for(let r of e){if(r.attachmentId!==null||!r.name)continue;let s=n.findIndex((c,l)=>c===r.name&&!a.has(t[l]));s!==-1&&(a.add(t[s]),o.push({blockId:r.id,attachmentId:t[s]}))}return o}function Fp({block:e,inputActions:t,draft:n=""}){let a=e?.text??"";return a===""||!t?!1:(e.attachmentId&&typeof t.removeAttachment=="function"&&t.removeAttachment(e.attachmentId),typeof t.insertText=="function"&&t.insertText(a,t.captureInsertion())||t.setDraft?.(`${n}${a}`),!0)}function qp({event:e,card:t,sessionId:n,actions:a}){if((e.clipboardData?.files?.length??0)>0)return null;let o=ma(e.clipboardData?.getData("text/plain")??"");if(o===null)return null;let r=t.querySelector("input[type=file]");if(r==null)return null;let s=new File([o],jp(o),{type:"text/plain"});e.preventDefault(),e.stopPropagation();let c=new DataTransfer;return c.items.add(s),r.files=c.files,r.dispatchEvent(new Event("change",{bubbles:!0})),a.addPaste(n,o,s.name),s.name}function fa({text:e,onPutBack:t,onRemove:n}){return(0,ct.createElement)("div",{className:"bt-paste-card"},(0,ct.createElement)("span",{className:"bt-paste-icon","aria-hidden":!0},(0,ct.createElement)(br)),(0,ct.createElement)("span",{className:"bt-paste-label"},v("Pasted text \xB7 {count} characters",{count:e.length.toLocaleString()})),t===void 0?null:(0,ct.createElement)("button",{type:"button",className:"bt-paste-put",title:v("Put back into the box"),onClick:t},v("Put back")),(0,ct.createElement)("button",{type:"button",className:"bt-paste-x","aria-label":v("Remove pasted text"),title:v("Remove pasted text"),onClick:n},"\xD7"))}function gc({sessionId:e,inputActions:t,useUi:n,useInput:a,actions:o}){let r=n(l=>l.paste?.[e])??bc,s=a?.(l=>l.draft)??"";if(r.length===0)return null;let c=l=>{l.attachmentId&&typeof t?.removeAttachment=="function"&&t.removeAttachment(l.attachmentId),o.removePaste(e,[l.id])};return(0,ct.createElement)("div",{className:"bt-paste-dock"},r.map(l=>(0,ct.createElement)(fa,{key:l.id,text:l.text,onPutBack:()=>{Fp({block:l,inputActions:t,draft:s})&&o.removePaste(e,[l.id])},onRemove:()=>c(l)})))}function mc({sessionId:e,inputActions:t,useInput:n,useUi:a,actions:o}){let r=(0,ct.useRef)(null),s=a(i=>i.paste?.[e])??bc,c=n?.(i=>i.attachmentIds)??Dp,l=(0,ct.useRef)({blocks:s,ids:c});return l.current={blocks:s,ids:c},(0,ct.useEffect)(()=>{if(!s.some(m=>m.attachmentId===null))return;let i=r.current?.closest("[data-composer-card]");if(i==null)return;let d=()=>{let{blocks:m,ids:g}=l.current;if(!m.some(h=>h.attachmentId===null))return;let b=Up(m,g,$p(i));b.length>0&&o.linkPastes(e,b)};d();let u=new MutationObserver(d);return u.observe(i,{childList:!0,subtree:!0}),()=>u.disconnect()},[c,s]),(0,ct.useEffect)(()=>{let i=l.current.blocks.filter(d=>!zp(d,c));i.length>0&&o.removePaste(e,i.map(d=>d.id))},[c]),(0,ct.useEffect)(()=>{let i=s.filter(u=>u.attachmentId===null);if(i.length===0)return;let d=setTimeout(()=>{for(let u of i){let m=l.current.blocks.find(g=>g.id===u.id);m===void 0||m.attachmentId!==null||(t?.insertText?.(u.text,t?.captureInsertion?.()),o.removePaste(e,[u.id]))}},_p);return()=>clearTimeout(d)},[s]),(0,ct.useEffect)(()=>{let i=r.current?.closest("[data-composer-card]");if(i==null)return;let d=()=>{for(let m of s)if(m.attachmentId!==null)for(let g of i.querySelectorAll("[title]"))g.getAttribute("title")===m.name&&g.setAttribute("data-bt-paste","")};d();let u=new MutationObserver(d);return u.observe(i,{childList:!0,subtree:!0}),()=>u.disconnect()},[s,c]),(0,ct.useEffect)(()=>{let i=r.current?.closest("[data-composer-card]");if(i==null)return;let d=u=>{qp({event:u,card:i,sessionId:e,actions:o})};return i.addEventListener("paste",d,!0),()=>i.removeEventListener("paste",d,!0)},[e]),(0,ct.createElement)("span",{ref:r,className:"bt-paste-guard","aria-hidden":!0})}var fc=`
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
`;function hc({mode:e,sectionId:t=null,paneLeft:n,roster:a,actions:o}){let[r,s]=(0,ce.useState)(""),[c,l]=(0,ce.useState)([]),[i,d]=(0,ce.useState)(e==="group"),[u,m]=(0,ce.useState)(null),[g,b]=(0,ce.useState)(""),[h,f]=(0,ce.useState)(null),[y,x]=(0,ce.useState)(!1),[k,I]=(0,ce.useState)(""),[N,B]=(0,ce.useState)(0),[A,$]=(0,ce.useState)(e==="create"?{name:"",fromList:!1,sectionId:t}:null),z=(0,ce.useRef)(null),W=(0,ce.useRef)(null),oe=()=>`${g}${h?.text??""}`,ne=()=>o.closeOverlay();Vt(ne);let se=r.trim().toLowerCase(),ie=a.bots.filter(O=>!c.includes(O.id)&&O.id!==u&&(se===""||O.name.toLowerCase().includes(se)||(O.role??"").toLowerCase().includes(se))),Le=i&&u===null,J=a.bots.some(O=>O.name.toLowerCase()===se),pe=c.map(O=>a.byId[O]).filter(Boolean),Oe=async O=>{if(!y){I(""),x(!0);try{await O()}catch(G){I(G?.message??String(G))}finally{x(!1)}}},ve=O=>{l(G=>[...G,O.id]),s(""),B(0),z.current?.focus()},ze=O=>{m(O.id),s(""),B(0),z.current?.focus()},je=O=>Oe(async()=>{if(Le){ze(O);return}if(i||c.length>0){ve(O);return}(O.hidden||t&&O.sectionId!==t)&&await o.setFlags(O.id,{...O.hidden?{hidden:!1}:{},...t?{sectionId:t}:{}}),oe().trim()&&await o.send(O.id,oe().trim()),o.openSession(O.id),ne()}),Ve=()=>{y||(I(""),$({name:r.trim()!==""&&!J?r.trim():"",fromList:!0,sectionId:t}))},be=O=>{ne(),o.openSession(O.id),o.openBotDetails(O.id)},ke=async()=>{if(u===null||c.length===0)return;let O=oe().trim(),G=await o.createRoom([u,...c],{admin:u,...t?{sectionId:t}:{},...O?{}:{greet:!0}});O&&await o.send(G.id,O),o.openSession(G.id),ne()},Be=()=>Oe(ke),D=()=>Oe(async()=>{let O=oe().trim();if(i&&u!==null){await ke();return}if(O===""||c.length===0)return;if(c.length===1){t&&await o.setFlags(c[0],{sectionId:t}),await o.send(c[0],O),o.openSession(c[0]),ne();return}let G=await o.createRoom(c,t?{sectionId:t}:{});await o.send(G.id,O),o.openSession(G.id),ne()}),T=[];!i&&c.length===0&&e!=="search"&&se===""&&(T.push({key:"new",icon:(0,ce.createElement)(qt),label:v("Create new Bot"),run:Ve}),T.push({key:"group",icon:(0,ce.createElement)(an),label:v("Create group chat"),run:()=>{d(!0),B(0),z.current?.focus()}}),(a.agents??[]).length===0&&o.addAgent&&T.push({key:"agent",icon:(0,ce.createElement)(cs,{size:16}),label:v("Add DSH Agent"),run:()=>Oe(async()=>{await o.addAgent(),ne()})}));for(let O of ie)T.push({key:O.id,bot:O,label:O.name,hint:Le?v("Make admin"):i||c.length>0?v("Add to group chat"):void 0,run:()=>je(O)});se!==""&&!J&&e!=="search"&&T.push({key:"create",icon:(0,ce.createElement)(qt),label:v("Create new Bot \u201C{name}\u201D",{name:r.trim()}),run:Ve});let S=Math.min(N,Math.max(T.length-1,0)),C=T.map(O=>O.key).join(`
`),_=Xr(`${S}
${C}`,{axis:"y",...Qr});Zr(_.box,C,"[data-flip]");let U=(0,ce.useRef)(null);if(es(U,C),A)return(0,ce.createElement)("div",{className:"bt-pane",style:{left:n}},(0,ce.createElement)(Ni,{roster:a,actions:o,start:A,brief:oe().trim(),canGoBack:A.fromList,onBack:A.fromList?()=>{$(null),setTimeout(()=>z.current?.focus())}:ne,onCreated:be}));let Z=u===null?void 0:a.byId[u],le=Z?[Z,...pe]:pe,xe=le.length>0?v("Message {name}",{name:le.map(O=>O.name).join(v(" and "))}):v("Message Bot"),K=()=>{c.length>0?l(O=>O.slice(0,-1)):u!==null&&m(null)};return(0,ce.createElement)("div",{className:"bt-pane",style:{left:n}},(0,ce.createElement)("div",{className:"bt-newchat",role:"dialog","aria-label":e==="search"?v("Search"):v("New chat")},(0,ce.createElement)("div",{className:"bt-to"},(0,ce.createElement)("span",{className:"bt-to-label"},v("To:")),Z?(0,ce.createElement)("span",{key:Z.id,className:"bt-token bt-token-admin",title:v("Admin")},(0,ce.createElement)(Ot,{bot:Z,size:16}),Z.name,(0,ce.createElement)(Wo),(0,ce.createElement)("button",{type:"button","aria-label":v("Remove {name}",{name:Z.name}),onClick:()=>m(null)},"\xD7")):null,Le?(0,ce.createElement)("span",{className:"bt-to-star","aria-hidden":!0},(0,ce.createElement)(Wo)):null,pe.map(O=>(0,ce.createElement)("span",{key:O.id,className:"bt-token"},(0,ce.createElement)(Ot,{bot:O,size:16}),O.name,(0,ce.createElement)("button",{type:"button","aria-label":v("Remove {name}",{name:O.name}),onClick:()=>l(G=>G.filter(Fe=>Fe!==O.id))},"\xD7"))),(0,ce.createElement)("input",{ref:z,autoFocus:!0,value:r,"aria-label":v("Recipient"),placeholder:e==="search"?v("Search Bots\u2026"):Le?v("Choose the group admin"):i?v("Who to chat with\u2026"):v("Start a chat with\u2026"),onChange:O=>{s(O.target.value),B(0)},onKeyDown:O=>{O.nativeEvent.isComposing||(O.key==="ArrowDown"?(O.preventDefault(),B(Math.min(S+1,T.length-1))):O.key==="ArrowUp"?(O.preventDefault(),B(Math.max(S-1,0))):O.key==="Enter"&&T[S]?(O.preventDefault(),T[S].run()):O.key==="Backspace"&&r===""&&K())}}),i&&u!==null?(0,ce.createElement)("button",{type:"button",className:"bt-send bt-to-create",disabled:y||c.length===0,title:c.length===0?v("Add at least one more Bot"):void 0,onClick:Be},v("Create group chat")):null,(0,ce.createElement)("button",{type:"button",className:"bt-x","aria-label":v("Close new chat"),onClick:ne},"\xD7")),(0,ce.createElement)("div",{ref:U,className:"bt-drop"},(0,ce.createElement)("div",{ref:_.box,role:"listbox","aria-label":v("Recipients"),className:"bt-drop-list"},(0,ce.createElement)("span",{ref:_.thumb,className:"bt-thumb","aria-hidden":!0}),T.length===0?(0,ce.createElement)("div",{className:"bt-hint"},e==="search"?v("No Bots match"):v("Type a name to create a Bot")):T.map((O,G)=>(0,ce.createElement)("button",{key:O.key,type:"button",role:"option",className:"bt-option","aria-selected":G===S,"data-flip":O.key,onMouseEnter:()=>B(G),onClick:O.run},O.bot?(0,ce.createElement)(Ot,{bot:O.bot,size:22}):(0,ce.createElement)("span",{className:"bt-option-icon"},O.icon),(0,ce.createElement)("span",{className:"bt-option-label"},O.label),O.hint&&G===S?(0,ce.createElement)("span",{className:"bt-option-hint"},O.hint):null)))),(0,ce.createElement)("div",{className:"bt-nc-spacer"}),k?(0,ce.createElement)("div",{className:"bt-error"},k):null,(0,ce.createElement)("div",{className:"bt-nc-compose"},h===null?null:(0,ce.createElement)("div",{className:"bt-paste-dock"},(0,ce.createElement)(fa,{text:h.text,onPutBack:()=>{b(O=>`${O}${h.text}`),f(null),W.current?.focus()},onRemove:()=>f(null)})),(0,ce.createElement)("div",{className:"bt-nc-card"},(0,ce.createElement)("span",{className:"bt-nc-plus","aria-hidden":!0},(0,ce.createElement)(qt)),(0,ce.createElement)("textarea",{ref:W,rows:1,value:g,placeholder:xe,"aria-label":xe,onChange:O=>b(O.target.value),onPaste:O=>{if((O.clipboardData?.files?.length??0)>0)return;let G=ma(O.clipboardData?.getData("text/plain")??"");G!==null&&(O.preventDefault(),f({text:G}))},onKeyDown:O=>{O.key==="Enter"&&gs(a.prefs)&&!O.shiftKey&&!O.nativeEvent.isComposing&&(O.preventDefault(),D())}}),(0,ce.createElement)("button",{type:"button",className:"bt-nc-send","aria-label":v("Send message"),disabled:y||oe().trim()===""||c.length===0,onClick:D},(0,ce.createElement)(lr))))))}var me=Re(Pe(),1);var Wp=e=>Yr(e).replace(/```[\s\S]*?```/g," ").replace(/\[([^\]]*)\]\([^)]*\)/g,"$1").replace(/[*_`#>|~-]+/g," ").replace(/\s+/g," ").trim(),vc={listening:"Listening",thinking:"Thinking",speaking:"Speaking",paused:"Paused",setup:"Voice input needs its speech model",preparing:"Preparing voice input\u2026",unsupported:"Voice chat is not available in this browser"},yc={blocked:"Microphone access is blocked",unavailable:"Voice chat is not available in this browser","too-long":"That was too long to recognize"};function Gp(e,t,n){let a=()=>{},o=!1,r=()=>{if(o)return;let s=e();s!==void 0&&(o=!0,a(),n(s))};return a=t(r),r(),()=>{o=!0,a()}}function Vp(e){let[t,n]=(0,me.useState)(0);return(0,me.useEffect)(()=>{if(!e||!navigator.mediaDevices?.getUserMedia)return;let a=null,o=null,r=0,s=!1;return navigator.mediaDevices.getUserMedia({audio:!0}).then(c=>{if(s){c.getTracks().forEach(m=>m.stop());return}a=c,o=new AudioContext;let l=o.createAnalyser();l.fftSize=256,o.createMediaStreamSource(c).connect(l);let i=new Uint8Array(l.frequencyBinCount),d=0,u=()=>{l.getByteTimeDomainData(i);let m=0;for(let g of i)m+=((g-128)/128)**2;d=d*.8+Math.min(1,Math.sqrt(m/i.length)*4)*.2,n(Math.round(d*100)/100),r=requestAnimationFrame(u)};u()}).catch(()=>{}),()=>{s=!0,cancelAnimationFrame(r),a?.getTracks().forEach(c=>c.stop()),o?.close().catch(()=>{}),n(0)}},[e]),t}function wc({sessionId:e,paneLeft:t,roster:n,actions:a,useSessions:o,useSessionStatus:r}){let s=n.byId[e],c=n.roomsById[e],l=s?.name??c?.name??v("Bot"),i=r(S=>S.get(e)?.running===!0),d=o(S=>{let C=S.projectionsBySession?.[e]?.values?.turnOutline??S.byId[e]?.projectionValues?.turnOutline,_=Array.isArray(C)?C[C.length-1]:void 0;return _?`${C.length}|${_.turn}`:"0|"}),[u]=(0,me.useState)(()=>a.speech()),[m,g]=(0,me.useState)(u?"starting":ji()?"listening":"unsupported"),[b,h]=(0,me.useState)(null),[f,y]=(0,me.useState)(""),[x,k]=(0,me.useState)(""),[I,N]=(0,me.useState)(""),[B,A]=(0,me.useState)(0),[$,z]=(0,me.useState)(0),W=(0,me.useRef)(null),oe=(0,me.useRef)(d);oe.current=d;let ne=(0,me.useRef)(0),se=(0,me.useRef)(null),ie=(0,me.useCallback)(()=>{ne.current+=1,se.current?.abort(),se.current=null,window.speechSynthesis?.cancel()},[]);(0,me.useLayoutEffect)(()=>ie,[e,ie]);let Le=()=>{ie(),a.closeVoice()};Vt(Le);let J=S=>{let C=ne.current;y(S),g("thinking"),W.current=oe.current.split("|")[0],a.send(e,S.trim()).catch(()=>{ne.current===C&&g("listening")})},pe=zi((S,C)=>{y(S),C&&(pe.stop(),J(S))});(0,me.useEffect)(()=>{if(!I)return;let S=setTimeout(()=>N(""),2600);return()=>clearTimeout(S)},[I]),(0,me.useEffect)(()=>{if(!u)return;let S=!0;return da(u).then(({catalog:C,usable:_})=>{S&&(h(C),g(_?"listening":"setup"))},()=>{S&&g("setup")}),()=>{S=!1}},[u]);let Oe=m==="listening";(0,me.useEffect)(()=>{if(u||!Oe||pe.listening)return;let S=setTimeout(()=>pe.start({continuous:!1,onEnd:()=>{}}),250);return()=>clearTimeout(S)},[Oe,pe.listening]),(0,me.useEffect)(()=>{m!=="listening"&&pe.stop()},[m]),(0,me.useEffect)(()=>{if(!u||!b||!Oe)return;let S=ne.current,C=null,_=0,U=!1,Z=0,le=ac(),xe=Math.max(1,b.maxDurationSeconds-1)*1e3,K=async O=>{if(ne.current!==S){O.cancel();return}let G=new AbortController;se.current=G;let{signal:Fe}=G;Fe.addEventListener("abort",O.cancel,{once:!0}),g("transcribing");try{let $e=await O.finish(b.maxDurationSeconds);if(Fe.aborted)return;let qe=$e?await nc(u,b,$e,Fe):"";if(Fe.aborted)return;qe?J(qe):g("listening")}catch($e){if(Fe.aborted)return;N(v(yc[$e?.kind]??"Couldn't hear that")),g("listening")}finally{Fe.removeEventListener("abort",O.cancel),se.current===G&&(se.current=null)}};return tc().then(O=>{if(U||ne.current!==S){O.cancel();return}C=O;let G=performance.now(),Fe=()=>{let $e=performance.now(),qe=C.level();Z=Z*.8+qe*.2,A(Math.round(Z*100)/100);let fe=le(qe,$e);if(fe==="done"||fe==="speech"&&$e-G>=xe){let Me=C;C=null,A(0),K(Me);return}if(fe==="waiting"&&$e-G>=xe){z(Me=>Me+1);return}_=requestAnimationFrame(Fe)};Fe()},O=>{U||ne.current!==S||(N(v(yc[O?.kind]??"Couldn't hear that")),g("paused"))}),()=>{U=!0,cancelAnimationFrame(_),C?.cancel(),A(0)}},[u,b,Oe,$,e]),(0,me.useEffect)(()=>{if(m!=="thinking"||i||W.current===null)return;let S=d.slice(0,d.indexOf("|")),C=Number(d.slice(d.indexOf("|")+1));if(S===W.current)return;let _=U=>{W.current=null;let Z=Wp(U);if(k(Z),y(""),!window.speechSynthesis||!Z){g("listening");return}let le=new SpeechSynthesisUtterance(Z);le.lang=/[\u3400-\u9fff]/.test(Z)?"zh-CN":"en-US";let xe=C.current;le.onend=()=>{C.current===xe&&g(K=>K==="speaking"?"listening":K)},le.onerror=le.onend,g("speaking"),window.speechSynthesis.cancel(),window.speechSynthesis.speak(le)};return Gp(()=>a.closingReply(e,C),U=>a.watchTurns(e,U),U=>{if(U===null){W.current=null,g("listening");return}_(U)})},[m,i,d]);let ve=Vp(!u&&m==="listening"&&pe.listening),ze=u?B:ve,je=m==="thinking"||m==="transcribing"?"thinking":m==="speaking"?"sending":"idle",Ve=m==="unsupported"||m==="setup"||m==="starting"||m==="preparing",be=()=>{if(m==="paused"){g("listening");return}ie(),g("paused")};(0,me.useEffect)(()=>{if(m!=="preparing"||!u)return;let S=!1,C,_=async()=>{try{let{catalog:U}=await da(u);if(S)return;h(U);let Z=ec(U);if(Z.state==="usable"){g("listening");return}if(Z.state==="done"){g("setup"),Z.failed&&N(v("Couldn't prepare voice input"));return}N(Z.pct===void 0?"":v("Downloading the speech model\u2026 {pct}%",{pct:Z.pct}))}catch{if(!S){g("setup");return}}C=setTimeout(_,1500)};return C=setTimeout(_,800),()=>{S=!0,clearTimeout(C)}},[m,u]);let ke=m==="setup"?a.voiceSetup(b?.selection?.providerId):null,Be=()=>{if(ke?.navigate){Le(),ke.navigate();return}let S=++ne.current;g("preparing"),Promise.resolve(ke.prepare()).then(C=>{ne.current===S&&C===!1&&(g("setup"),N(v("Couldn't prepare voice input")))})},D=m==="speaking"?x:f,T=I||pe.note;return(0,me.createElement)("div",{className:"bt-pane bt-voice-pane",style:{left:t}},(0,me.createElement)("div",{className:"bt-voice-stage",role:"dialog","aria-label":v("Voice chat with {name}",{name:l}),"data-phase":m==="transcribing"?"thinking":m},(0,me.createElement)("div",{className:"bt-voice-orb",style:{"--bt-level":ze}},(0,me.createElement)("span",{className:"bt-voice-ring","aria-hidden":!0}),(0,me.createElement)("span",{className:"bt-voice-ring bt-voice-ring-2","aria-hidden":!0}),s?(0,me.createElement)(Ot,{bot:s,size:112,state:je,live:!0,gaze:m==="listening"}):c?(0,me.createElement)(oo,{room:c,roster:n,size:112}):null),(0,me.createElement)("div",{className:"bt-voice-name"},l),(0,me.createElement)("div",{className:"bt-voice-status",role:"status"},m==="thinking"?(0,me.createElement)(Vo,null,v("Thinking\u2026")):m==="transcribing"?(0,me.createElement)(Vo,null,v("Recognizing\u2026")):vc[m]?v(vc[m]):""),(0,me.createElement)("div",{className:"bt-voice-caption",key:`${m}:${D.slice(0,12)}`},D),ke?(0,me.createElement)("button",{type:"button",className:"bt-voice-setup",onClick:Be},v("Set up voice input")):null,T?(0,me.createElement)("div",{className:"bt-voice-note"},T):null),(0,me.createElement)("div",{className:"bt-voice-bar"},(0,me.createElement)("button",{type:"button",className:"bt-voice-btn","aria-pressed":m==="paused",disabled:Ve,"aria-label":m==="paused"?v("Resume listening"):v("Pause"),onClick:be},(0,me.createElement)(cr,{size:20}),m==="paused"?(0,me.createElement)("span",{className:"bt-voice-slash","aria-hidden":!0}):null),(0,me.createElement)("button",{type:"button",className:"bt-voice-btn bt-voice-end","aria-label":v("End voice chat"),onClick:Le},(0,me.createElement)(Cn))))}var X=Re(Pe(),1);var Hp=["blue","orange","green","violet","rose"];function xc(e,t,n){return[...(t.sections??[]).map(o=>[o.name,rn,()=>n.setFlags(e.id,{sectionId:e.sectionId===o.id?null:o.id}),!1,e.sectionId===o.id]),e.sectionId?[v("Remove from section"),rn,()=>n.setFlags(e.id,{sectionId:null})]:null,[v("Move to new section\u2026"),qt,async()=>{let o=await n.saveSection({items:[e.id]});o?.id&&n.beginSectionRename(o.id)}]].filter(Boolean)}function kc({menu:e,roster:t,actions:n,useWork:a,leaving:o=!1}){Vt(()=>n.closeMenu());let r=(0,X.useRef)(null),s=(0,X.useRef)(typeof document>"u"?null:document.activeElement);(0,X.useEffect)(()=>{let k=N=>{(!(N.target instanceof Element)||!N.target.closest(".bt-menu"))&&n.closeMenu()},I=N=>{no(r.current,N,s.current)};return window.addEventListener("mousedown",k),window.addEventListener("keydown",I,!0),()=>{window.removeEventListener("mousedown",k),window.removeEventListener("keydown",I,!0)}},[]);let[c,l]=(0,X.useState)({left:e.x,top:e.y}),i=to();(0,X.useLayoutEffect)(()=>{let k=r.current?.getBoundingClientRect();k&&l({left:Math.max(8,Math.min(e.x,window.innerWidth-k.width-8)),top:Math.max(8,Math.min(e.y,eo()-k.height-8))})},[e.x,e.y,i]);let d=t.byId[e.id],u=a(k=>JSON.stringify(d?k.waiting?.[d.id]??null:null)),m=(0,X.useMemo)(()=>JSON.parse(u),[u]);if(e.kind==="agent"||e.kind==="agent-session")return(0,X.createElement)(Jp,{menu:e,roster:t,actions:n,leaving:o});if(e.kind==="section"||e.kind==="section-add")return(0,X.createElement)(Kp,{menu:e,roster:t,actions:n,leaving:o});let g=t.roomsById[e.id],b=d??g;if(b===void 0)return null;let h=Or(t,e.id),f=t.mainBotId===e.id,y=(t.mainBotIds??[]).length,x=[[d&&Ai(t,d)==="ready"?[v("New session"),vr,()=>(n.openSession(d.id),n.newPart(d.id))]:null],[f?null:[b.pinned?v("Unpin"):v("Pin"),Oo,()=>n.setFlags(e.id,{pinned:!b.pinned})],[v("Mark as Unread"),Bo,()=>n.markUnread(e.id)],[ra(b.id)?v("Unmute notifications"):v("Mute notifications"),Bo,()=>_l(b.id)]],f?[]:xc(b,t,n),[d?[v("Rename Bot"),En,()=>n.renameBot(d.id)]:null,d?[v("Details"),Tn,()=>n.openBotDetails(d.id)]:null,g?[v("Group settings"),Tn,()=>n.openSettings("groups",g.id)]:null,g?[v("Rename group"),En,()=>n.renameBot(g.id)]:null,d?[v("Duplicate"),fr,async()=>{let k=await n.duplicateBot(d.id);n.openSession(k.id)}]:null,d&&!h?[v("Make Main Bot"),Po,()=>n.setMain(d.id,!0)]:null,d&&h&&y>1?[v("Remove Main Bot role"),Po,()=>n.setMain(d.id,!1)]:null],[[v("Copy conversation ID"),gr,()=>navigator.clipboard?.writeText(d?Mt(d):e.id)]],d?(m?.waits??[]).map(k=>[v("Give up waiting for {name}",{name:k.name??v("a Bot")}),pr,()=>n.abandonWork(k.id)]):[],[h?null:[v("Hide from sidebar"),mr,()=>n.setFlags(e.id,{hidden:!0})],h?null:[g?v("Delete group"):v("Delete"),In,()=>d?n.deleteBot(d.id):n.deleteRoom(e.id),!0]]].map(k=>k.filter(Boolean)).filter(k=>k.length>0);return(0,X.createElement)("div",{ref:r,className:"bt-menu",role:"menu","aria-label":v("{name} actions",{name:d?.name??g.name}),style:c,"data-leaving":o||void 0},x.map((k,I)=>(0,X.createElement)(X.Fragment,{key:I},I>0?(0,X.createElement)("div",{className:"bt-menu-sep",role:"separator"}):null,k.map(([N,B,A,$,z])=>(0,X.createElement)("button",{key:N,type:"button",role:"menuitem",className:$?"bt-danger":void 0,onClick:()=>{n.closeMenu(),Promise.resolve(A()).catch(W=>n.reportError(W,"menu"))}},(0,X.createElement)(B),(0,X.createElement)("span",{className:"bt-menu-label"},N),z?(0,X.createElement)("span",{className:"bt-menu-check"},(0,X.createElement)(Hn)):null)))))}function Kp({menu:e,roster:t,actions:n,leaving:a}){let o=(0,X.useRef)(null),r=(0,X.useRef)(typeof document>"u"?null:document.activeElement);(0,X.useEffect)(()=>{let g=b=>{no(o.current,b,r.current)};return window.addEventListener("keydown",g,!0),()=>window.removeEventListener("keydown",g,!0)},[]);let[s,c]=(0,X.useState)({left:e.x,top:e.y}),l=to();(0,X.useLayoutEffect)(()=>{let g=o.current?.getBoundingClientRect();g&&c({left:Math.max(8,Math.min(e.x,window.innerWidth-g.width-8)),top:Math.max(8,Math.min(e.y,eo()-g.height-8))})},[e.x,e.y,l]);let i=t.sections??[],d=i.findIndex(g=>g.id===e.id),u=i[d];if(u===void 0)return null;if(e.kind==="section-add"){let g=[...t.bots.filter(b=>b.id!==t.mainBotId&&!b.hidden).map(b=>({kind:"bot",item:b})),...t.rooms.filter(b=>!b.hidden).map(b=>({kind:"room",item:b}))];return(0,X.createElement)("div",{ref:o,className:"bt-menu bt-sec-add-menu",role:"menu","aria-label":v("Add to {name}",{name:u.name}),style:s,"data-leaving":a||void 0},(0,X.createElement)("button",{type:"button",role:"menuitem",onClick:()=>{n.closeMenu(),n.openNewChat("create",u.id)}},(0,X.createElement)(qt),(0,X.createElement)("span",{className:"bt-menu-label"},v("Create new Bot"))),(0,X.createElement)("button",{type:"button",role:"menuitem",onClick:()=>{n.closeMenu(),n.openNewChat("group",u.id)}},(0,X.createElement)(an),(0,X.createElement)("span",{className:"bt-menu-label"},v("Create group chat"))),g.length>0?(0,X.createElement)(X.Fragment,null,(0,X.createElement)("div",{className:"bt-menu-sep",role:"separator"}),(0,X.createElement)("div",{className:"bt-menu-sub-head"},v("Add existing")),(0,X.createElement)("div",{className:"bt-sec-add-list"},g.map(({kind:b,item:h})=>{let f=h.sectionId===u.id,y=h.sectionId&&!f?i.find(x=>x.id===h.sectionId)?.name:void 0;return(0,X.createElement)("button",{key:h.id,type:"button",role:"menuitem",onClick:()=>{n.closeMenu(),Promise.resolve(n.setFlags(h.id,{sectionId:f?null:u.id})).catch(x=>n.reportError(x,"menu"))}},b==="room"?(0,X.createElement)(oo,{room:h,roster:t,size:18}):(0,X.createElement)(Ot,{bot:h,size:18}),(0,X.createElement)("span",{className:"bt-menu-label"},h.name),f?(0,X.createElement)("span",{className:"bt-menu-check"},(0,X.createElement)(Hn)):y?(0,X.createElement)("span",{className:"bt-menu-hint"},y):null)}))):null)}let m=g=>{let b=i.map(y=>y.id),h=d+g;if(h<0||h>=b.length)return;let[f]=b.splice(d,1);b.splice(h,0,f),Promise.resolve(n.reorderSections(b)).catch(y=>n.reportError(y,"menu"))};return(0,X.createElement)("div",{ref:o,className:"bt-menu",role:"menu","aria-label":v("{name} actions",{name:u.name}),style:s,"data-leaving":a||void 0},(0,X.createElement)("button",{type:"button",role:"menuitem",onClick:()=>{n.closeMenu(),n.beginSectionRename(u.id)}},(0,X.createElement)(En),(0,X.createElement)("span",{className:"bt-menu-label"},v("Rename section"))),(0,X.createElement)("button",{type:"button",role:"menuitem",onClick:()=>n.openSectionContext(u.id)},(0,X.createElement)(rn),(0,X.createElement)("span",{className:"bt-menu-label"},v("Section description and memory"))),(0,X.createElement)("button",{type:"button",role:"menuitem",onClick:()=>{n.closeMenu(),n.openNewChat("create",u.id)}},(0,X.createElement)(qt),(0,X.createElement)("span",{className:"bt-menu-label"},v("Create new Bot"))),(0,X.createElement)("div",{className:"bt-menu-sep",role:"separator"}),(0,X.createElement)("div",{className:"bt-menu-sub-head"},v("Section color")),(0,X.createElement)("div",{className:"bt-menu-colors"},(0,X.createElement)("button",{type:"button",className:"bt-menu-color-dot","aria-label":v("None"),title:v("None"),"aria-pressed":!u.color,style:{background:"var(--bt-hover)"},onClick:()=>{n.closeMenu(),Promise.resolve(n.saveSection({id:u.id,color:null})).catch(g=>n.reportError(g,"menu"))}}),Hp.map(g=>(0,X.createElement)("button",{key:g,type:"button",className:"bt-menu-color-dot","aria-label":v(g[0].toUpperCase()+g.slice(1)),title:v(g[0].toUpperCase()+g.slice(1)),"aria-pressed":u.color===g,style:{background:Er(g)},onClick:()=>{n.closeMenu(),Promise.resolve(n.saveSection({id:u.id,color:g})).catch(b=>n.reportError(b,"menu"))}}))),d>0?(0,X.createElement)("button",{type:"button",role:"menuitem",onClick:()=>{n.closeMenu(),m(-1)}},(0,X.createElement)(rn),(0,X.createElement)("span",{className:"bt-menu-label"},v("Move section up"))):null,d<i.length-1?(0,X.createElement)("button",{type:"button",role:"menuitem",onClick:()=>{n.closeMenu(),m(1)}},(0,X.createElement)(rn),(0,X.createElement)("span",{className:"bt-menu-label"},v("Move section down"))):null,(0,X.createElement)("div",{className:"bt-menu-sep",role:"separator"}),(0,X.createElement)("button",{type:"button",role:"menuitem",className:"bt-danger",onClick:()=>{n.closeMenu(),Promise.resolve(n.deleteSection(u.id)).catch(g=>n.reportError(g,"menu"))}},(0,X.createElement)(In),(0,X.createElement)("span",{className:"bt-menu-label"},v("Ungroup section"))))}function Jp({menu:e,roster:t,actions:n,leaving:a}){let o=(0,X.useRef)(null),r=(0,X.useRef)(typeof document>"u"?null:document.activeElement);(0,X.useEffect)(()=>{let u=m=>{no(o.current,m,r.current)};return window.addEventListener("keydown",u,!0),()=>window.removeEventListener("keydown",u,!0)},[]);let[s,c]=(0,X.useState)({left:e.x,top:e.y}),l=to();(0,X.useLayoutEffect)(()=>{let u=o.current?.getBoundingClientRect();u&&c({left:Math.max(8,Math.min(e.x,window.innerWidth-u.width-8)),top:Math.max(8,Math.min(e.y,eo()-u.height-8))})},[e.x,e.y,l]);let i=t.agentsById[e.kind==="agent"?e.id:e.agentId];if(i===void 0)return null;let d=e.kind==="agent"?[[[i.pinned?v("Unpin"):v("Pin"),Oo,()=>n.setFlags(i.id,{pinned:!i.pinned})]],xc(i,t,n),[[v("Remove DSH Agent"),In,()=>n.removeAgent(i.id),!0]]].filter(u=>u.length>0):[[[v("Rename"),En,()=>n.beginAgentRename(e.id)]],[[v("Archive"),In,()=>n.archiveAgentSession(i.id,e.id),!0]]];return(0,X.createElement)("div",{ref:o,className:"bt-menu",role:"menu","aria-label":e.kind==="agent"?"DSH Agent":v("Session actions"),style:s,"data-leaving":a||void 0},d.map((u,m)=>(0,X.createElement)(X.Fragment,{key:m},m>0?(0,X.createElement)("div",{className:"bt-menu-sep",role:"separator"}):null,u.map(([g,b,h,f,y])=>(0,X.createElement)("button",{key:g,type:"button",role:"menuitem",className:f?"bt-danger":void 0,onClick:()=>{n.closeMenu(),Promise.resolve(h()).catch(x=>console.warn("[Godbot]",x))}},(0,X.createElement)(b),(0,X.createElement)("span",{className:"bt-menu-label"},g),y?(0,X.createElement)("span",{className:"bt-menu-check"},(0,X.createElement)(Hn)):null)))))}var Ne=Re(Pe(),1);function Sc({section:e,actions:t,readOnly:n,memoryEnabled:a}){let[o,r]=(0,Ne.useState)(e.description??""),[s,c]=(0,Ne.useState)(null),[l,i]=(0,Ne.useState)(null),[d,u]=(0,Ne.useState)(null),[m,g]=(0,Ne.useState)(!1),[b,h]=(0,Ne.useState)(""),f=()=>{m||t.closeSectionContext()};(0,Ne.useEffect)(()=>{if(!a)return;let N=!0;return t.sectionMemory("memory-view",e.id).then(B=>{N&&c(B)},B=>{N&&h(B?.message??String(B))}),()=>{N=!1}},[t,e.id,a]);let y=async(N,B)=>{g(!0),h("");try{B(await N())}catch(A){h(A?.message??String(A))}finally{g(!1)}},x=(N,B)=>y(()=>t.sectionMemory(N,e.id,B),A=>{c(A),i(null),u(null)}),k=()=>i({text:"",topic:""}),I=N=>{if(N.preventDefault(),m||!l?.text.trim())return;let B=l.text.trim();return l.entry?x("memory-edit",{text:l.entry.text,topic:l.entry.topic,next:B}):x("memory-add",{text:B,topic:l.topic.trim()||null})};return(0,Ne.createElement)(Ft,{title:v("Section context for {name}",{name:e.name}),close:f,closeLabel:v("Close")},(0,Ne.createElement)("div",{className:"gb-section-context","data-godbot-section-context":e.id},(0,Ne.createElement)("button",{type:"button",className:"bt-soft",onClick:()=>t.openWorkBoard({filters:{section:e.id}})},v("Show section board")),(0,Ne.createElement)("label",{className:"gb-section-field"},v("Section description"),(0,Ne.createElement)("textarea",{className:"bt-input bt-input-area",rows:4,maxLength:4e3,value:o,readOnly:n||m,onChange:N=>r(N.target.value)})),(0,Ne.createElement)("p",{className:"bt-set-hint"},v("The section description and memory are available to every Bot in this section.")),n?null:(0,Ne.createElement)("button",{type:"button",className:"bt-soft bt-soft-sm",disabled:m||o.trim()===(e.description??""),onClick:()=>{y(()=>t.saveSection({id:e.id,description:o}),N=>r(N.description??""))}},v("Save description")),(0,Ne.createElement)("h3",null,v("Shared section memory")),a?null:(0,Ne.createElement)("p",null,v("Memory is turned off on this host")),a&&s===null&&!b?(0,Ne.createElement)("p",{role:"status"},v("Loading\u2026")):null,s?.entries.length===0?(0,Ne.createElement)("p",null,v("Nothing saved yet")):null,s?.entries.length?(0,Ne.createElement)("ul",{className:"gb-section-entries"},s.entries.map((N,B)=>(0,Ne.createElement)("li",{key:N.id||B},(0,Ne.createElement)("div",null,N.topic?(0,Ne.createElement)("small",null,N.topic):null,(0,Ne.createElement)("div",null,N.text)),!n&&(0,Ne.createElement)("div",{className:"gb-section-actions"},(0,Ne.createElement)("button",{type:"button",className:"bt-soft bt-soft-sm",disabled:m,onClick:()=>{u(null),i({entry:N,text:N.text,topic:N.topic??""})}},v("Edit")),(0,Ne.createElement)("button",{type:"button",className:"bt-soft bt-soft-sm",disabled:m,onClick:()=>d===B?void x("memory-forget",{text:N.text,topic:N.topic}):u(B)},v(d===B?"Confirm removal":"Remove")))))):null,s&&!n&&!l?(0,Ne.createElement)("button",{type:"button",className:"bt-soft bt-soft-sm",disabled:m,onClick:k},v("Add")):null,l?(0,Ne.createElement)("form",{className:"gb-section-editor",onSubmit:I},!l.entry&&(0,Ne.createElement)("label",{className:"gb-section-field"},v("Memory topic"),(0,Ne.createElement)("input",{className:"bt-input",value:l.topic,disabled:m,onChange:N=>i({...l,topic:N.target.value})})),(0,Ne.createElement)("label",{className:"gb-section-field"},v("Memory entry"),(0,Ne.createElement)("textarea",{className:"bt-input bt-input-area",rows:3,autoFocus:!0,maxLength:s?.limits?.entry,disabled:m,value:l.text,onChange:N=>i({...l,text:N.target.value})})),(0,Ne.createElement)("div",{className:"gb-section-actions"},(0,Ne.createElement)("button",{type:"button",className:"bt-soft bt-soft-sm",disabled:m,onClick:()=>i(null)},v("Cancel")),(0,Ne.createElement)("button",{type:"submit",className:"bt-soft bt-soft-sm",disabled:m||!l.text.trim()},v("Save")))):null,b?(0,Ne.createElement)("p",{className:"gb-failover-error",role:"alert"},b):null))}var Nc=`
.gb-section-context{display:grid;gap:10px;color:var(--bt-ink)}
.gb-section-context h3,.gb-section-context p{margin:0}
.gb-section-context button{justify-self:start}
.gb-section-field,.gb-section-editor{display:grid;gap:6px;min-width:0}
.gb-section-field textarea{width:100%;box-sizing:border-box;resize:vertical}
.gb-section-entries{padding:0;margin:0;list-style:none}
.gb-section-entries li{display:grid;gap:6px;border-bottom:1px solid var(--bt-line-2);padding:8px 0;overflow-wrap:anywhere}
.gb-section-entries small{color:var(--bt-ink-3)}
.gb-section-actions{display:flex;flex-wrap:wrap;justify-content:flex-end;gap:6px}
`;var Ht=Re(Pe(),1);var ha=5e3;function Yp(e,t){return!e||e.target!==t||e.slow===!0?e??null:{...e,slow:!0}}function Cc(e,{waitMs:t=ha,schedule:n=setTimeout,clear:a=clearTimeout,onSlow:o}={}){let r=null,s=()=>{r!==null&&(a(r),r=null)};return{begin(c){e.set(i=>({...i,pendingOpen:c})),s();let l=c?.target;r=n(()=>{r=null;let i=!1;e.set(d=>{let u=Yp(d.pendingOpen,l);return i=u!==d.pendingOpen,i?{...d,pendingOpen:u}:d}),i&&o?.()},t)},end(){s(),e.set(c=>c.pendingOpen===null?c:{...c,pendingOpen:null})}}}function Tc({pending:e,current:t,roster:n}){if(!e||e.target===void 0||t===e.target)return null;let a=n?.byId?.[e.id],o=n?.roomsById?.[e.id];return{id:e.id,name:a?.name??o?.name??e.name??"",bot:a,group:o!==void 0,slow:e.slow===!0,note:e.note}}function Ec({model:e,column:t}){return e===null?null:(0,Ht.createElement)("div",{className:"bt-opening",style:{left:`${t}px`},role:"status","aria-live":"polite"},(0,Ht.createElement)("div",{className:"bt-opening-card"},(0,Ht.createElement)("span",{className:"bt-opening-mark"},e.bot?(0,Ht.createElement)(Ot,{bot:e.bot,size:44}):(0,Ht.createElement)(an)),e.name?(0,Ht.createElement)("span",{className:"bt-opening-name"},e.name):null,(0,Ht.createElement)("span",{className:"bt-opening-note"},v(e.note==="new-session"?"Starting a new session\u2026":e.slow?"Still opening\u2026":"Opening\u2026"))))}var Ic=`
.bt-opening{position:fixed;top:var(--dsh-frame-chrome-top,0px);right:0;bottom:0;z-index:30;display:grid;place-items:center;background:var(--bt-main);color:var(--bt-ink);font-family:var(--bt-font);animation:bt-opening-in .12s ease-out}
.bt-opening-card{display:flex;flex-direction:column;align-items:center;gap:10px;max-width:60vw;min-width:0}
.bt-opening-mark{display:inline-flex;align-items:center;justify-content:center;width:44px;height:44px;color:var(--bt-ink-3)}
.bt-opening-name{font-size:15px;font-weight:600;line-height:20px;max-width:100%;overflow:hidden;text-overflow:ellipsis;white-space:nowrap}
.bt-opening-note{font-size:13px;line-height:18px;color:var(--bt-ink-3)}
@keyframes bt-opening-in{from{opacity:0}to{opacity:1}}
`;var Qp=Kt(()=>import("./work-board-RRSVX7NR.js").then(e=>({default:e.WorkBoard}))),Xp=Kt(()=>import("./settings-SLE6HRKS.js").then(e=>({default:e.SettingsDialog}))),Ac=160,Zp=120;function Rc({useRoster:e,useUi:t,useSessions:n,useSessionStatus:a,useActivity:o,useWork:r,useRegistry:s,useBrowserPages:c,useBrowserTabs:l,useBrowserHolds:i,useUpdate:d,useFrame:u,useSidebarPref:m,useSettingsShellHeld:g,actions:b}){let h=e(be=>be),f=t(be=>be);s(be=>be);let y=u?u(be=>be):{viewport:window.innerWidth,sidebarWidth:os,collapsedWidth:0},x=m?m(be=>be):"open",k=n(be=>Object.values(be.byId).find(ke=>(ke?.retainedBy?.mainView??0)>0)?.id??null),I=(0,Qe.useRef)(k);(0,Qe.useEffect)(()=>{I.current!==k&&(I.current=k,k&&b.followPanel?.(k),f.delegatedTools&&b.closeDelegatedTools(),f.backgroundTasks&&b.closeBackgroundTasks())},[k]);let N=f.details?{id:f.details,view:f.view??"details",renaming:f.renaming,tab:f.tab,side:f.side,work:f.work,terminalWorkItem:f.terminalWorkItem}:null,B=Pn({viewport:y.viewport,sidebarWidth:y.sidebarWidth,pref:x,drawer:f.leftDrawer===!0,panel:N?{view:N.view,yielded:f.panelYield===!0}:null}),A=N!==null&&B.panel!=="folded"?N:null,[$,z]=(0,Qe.useState)(A);(0,Qe.useEffect)(()=>{if(A){z(A);return}let be=setTimeout(()=>z(null),Zn()?0:nl);return()=>clearTimeout(be)},[f.details,f.view,f.renaming,f.tab,f.work,f.terminalWorkItem,A===null]);let W=A??$,oe=g?g(be=>be):!1,[ne,se]=sn(oe?null:f.settings,Ac),ie=be=>{let ke=h.byId[be];if(ke)return{id:ke.id,name:ke.name};let Be=h.roomsById[be];return Be?{id:Be.id,name:Be.name,group:!0}:null},[Le,J]=sn(f.memory&&ie(f.memory)?f.memory:null,Ac),pe=Le?ie(Le):null,Oe=(h.sections??[]).find(be=>be.id===f.sectionContext),[ve,ze]=sn(f.menu,Zp),je=Tc({pending:f.pendingOpen??null,current:k,roster:h}),Ve=(0,Qe.createElement)(Et,{variant:"panel",overlay:!0,label:v("Loading\u2026")});return(0,Qe.createElement)(Qe.Fragment,null,f.workBoard?(0,wt.createPortal)((0,Qe.createElement)(Jt,{fallback:Ve},(0,Qe.createElement)(Qp,{key:f.workBoard.token,initial:f.workBoard,actions:b,roster:h,column:B.column})),document.body):null,(0,Qe.createElement)(Ml,{key:"godbot:notifications",useSessions:n,useSessionStatus:a,useRoster:e,useWork:r,actions:b}),je?(0,wt.createPortal)((0,Qe.createElement)(Ec,{model:je,column:B.column}),document.body):null,W?(0,wt.createPortal)((0,Qe.createElement)(ol,{pane:W,leaving:A===null,room:B.room,overlay:B.panel==="overlay",roster:h,actions:b,useSessions:n,useSessionStatus:a,useActivity:o,useWork:r,useBrowserTabs:l,useBrowserPages:c,useBrowserHolds:i}),document.body):null,f.newChat?(0,wt.createPortal)((0,Qe.createElement)(hc,{key:`${f.newChat}:${f.newChatSection??""}`,mode:f.newChat,sectionId:f.newChatSection??null,paneLeft:B.column,roster:h,actions:b}),document.body):null,f.palette?(0,wt.createPortal)((0,Qe.createElement)(Ki,{key:f.palette.token,start:f.palette.query,token:f.palette.token,roster:h,actions:b,useSessions:n}),document.body):null,f.groupSearch&&h.roomsById[f.groupSearch.roomId]?(0,wt.createPortal)((0,Qe.createElement)(pc,{key:f.groupSearch.token,room:h.roomsById[f.groupSearch.roomId],roster:h,token:f.groupSearch.token,actions:b}),document.body):null,f.exchange?(0,wt.createPortal)((0,Qe.createElement)(Ji,{pair:f.exchange,paneLeft:B.column,roster:h,actions:b}),document.body):null,f.delegatedTools?(0,wt.createPortal)(b.godbot.delegatedTools?.(f.delegatedTools,r,b.closeDelegatedTools),document.body):null,f.backgroundTasks?(0,wt.createPortal)(b.godbot.backgroundTasks?.(f.backgroundTasks,r,b,!!h.readOnly),document.body):null,f.voice?(0,wt.createPortal)((0,Qe.createElement)(wc,{key:f.voice,sessionId:f.voice,paneLeft:B.column,roster:h,actions:b,useSessions:n,useSessionStatus:a}),document.body):null,ve?(0,wt.createPortal)((0,Qe.createElement)(kc,{key:`${ve.kind??""}:${ve.id}:${ve.x}:${ve.y}`,menu:ve,roster:h,actions:b,useWork:r,leaving:ze}),document.body):null,ne?(0,wt.createPortal)((0,Qe.createElement)(Jt,{fallback:Ve},(0,Qe.createElement)(Xp,{page:ne.page,id:ne.id,roster:h,actions:b,useUpdate:d,leaving:se})),document.body):null,Oe?(0,wt.createPortal)((0,Qe.createElement)(Sc,{key:Oe.id,section:Oe,actions:b,readOnly:!!h.readOnly,memoryEnabled:h.memory!==!1}),document.body):null,pe?(0,wt.createPortal)((0,Qe.createElement)(Yi,{key:pe.id,owner:pe,actions:b,leaving:J}),document.body):null)}var eb={chars:4e5,nodes:15e4,depth:400,ms:1500,items:3e3,tableRows:5e3,tableCols:30,frameDepth:3};function tb(e){let t=performance.now(),n=new Set(["script","style","noscript","template","head","title","meta","link","svg","object","embed","audio","video","source","track","map","datalist","option","optgroup"]),a='a[href], button, input:not([type=hidden]), textarea, select, summary, [role=button], [role=link], [role=tab], [role=menuitem], [role=checkbox], [role=switch], [role=radio], [contenteditable=""], [contenteditable=true]',o={a:"link",button:"button",select:"select",textarea:"textbox",summary:"button"},r={checkbox:"checkbox",radio:"radio",submit:"button",button:"button",reset:"button",image:"button",search:"searchbox",range:"slider",file:"button",color:"button"},s=new Set(["checkbox","radio","submit","button","reset","image","file","color"]),c=/(^|[-_\s])(cvv|cvc|csc|cc-?(num|number|csc|exp)|card-?(num|number)|otp|one-?time-?code|pin)([-_\s]|$)/i,l=/^(block|flex|grid|list-item|table|flow-root|table-caption|table-row-group|table-header-group|table-footer-group|table-row|-webkit-box)$/,i=/^(inline-block|inline-flex|inline-grid|inline-table|table-cell|-webkit-inline-box)$/,d=/^(ul|ol|table|pre|blockquote|h[1-6]|code|details)$/,u=[],m=[],g={nodes:0,frames:0},b=0,h="",f=D=>String(D||"").replace(/\s+/g," ").trim(),y=D=>{if(D.localName!=="input"&&D.localName!=="textarea")return!1;let T=String(D.getAttribute("autocomplete")||"").toLowerCase();return D.type==="password"||/(^|\s)(cc-|one-time-code)/.test(T)||c.test(`${D.getAttribute("name")||""} ${D.id||""}`)},x=(D,T="")=>D===""?"":(m.push(D),`

${m.length-1}${T}

`),k=D=>D.replace(/\u0001(\d+)[\u0002\u0003]/g,(T,S)=>k(m[Number(S)])),I=D=>D.split(`
`).map(T=>T.replace(/[ \t\f\v\u00a0\u2028\u2029]+/g," ").trim().replace(/^· /,"")).join(`
`).replace(/\n{3,}/g,`

`).replace(/\u0003\n\n(?=\u0001\d+\u0003)/g,`
`).trim(),N=D=>k(I(D)),B=D=>N(D).replace(/\s*\n+\s*/g," ").trim(),A=D=>(D.ownerDocument.defaultView||window).getComputedStyle(D),$=D=>{if(D.shadowRoot)return D.shadowRoot.childNodes;if(D.localName==="slot"&&typeof D.assignedNodes=="function"){let T=D.assignedNodes();if(T.length>0)return T}return D.childNodes},z=()=>h?!0:(b>e.chars?h=`the text passed ${e.chars} characters`:g.nodes>e.nodes?h=`the page has more than ${e.nodes} nodes`:g.nodes%512===0&&performance.now()-t>e.ms&&(h=`reading took longer than ${e.ms} ms`),h!==""),W=D=>D.getAttribute("role")||o[D.localName]||(D.localName==="input"?r[D.type]||"textbox":D.isContentEditable?"textbox":D.localName),oe=D=>{let T=D.getBoundingClientRect();return T.width>0&&T.height>0},ne=(D,T)=>{if(u.length>=e.items||T.visibility!=="visible"||!D.matches(a)||!oe(D))return null;let S={role:W(D)},C=y(D);return D.href&&(S.href=String(D.href)),(D.localName==="input"||D.localName==="textarea")&&!C&&!s.has(D.type)&&D.value&&(S.value=String(D.value).slice(0,120)),D.localName==="select"&&D.selectedOptions?.length&&(S.value=f([...D.selectedOptions].map(_=>_.label||_.text).join(", ")).slice(0,120)),D.checked&&(S.checked=!0),D.disabled&&(S.disabled=!0),u.push(S),{item:S,number:u.length,secret:C}},se=(D,T,S)=>f(D.getAttribute("aria-label")||T||(D.localName==="input"&&!S&&s.has(D.type)?D.value:"")||D.getAttribute("placeholder")||D.title||D.getAttribute("alt")||D.querySelector?.("img[alt]")?.alt||D.getAttribute("name")||"").slice(0,80),ie=(D,T)=>{let S=Math.max(2,...(D.match(/`{3,}/g)||[]).map(_=>_.length)),C="`".repeat(S+1);return`${C}${T}
${D.replace(/\n+$/,"")}
${C}`},Le=D=>{let T=`${D.className||""} ${D.querySelector?.("code")?.className||""}`;return/(?:^|\s)(?:lang|language)-([\w+#.-]+)/.exec(T)?.[1]||""},J=(D,T)=>{let S=D.localName==="ol",C=S&&Number(D.getAttribute("start")||1)||1,_=[];for(let U of $(D)){if(z())break;if(U.nodeType!==1||U.localName!=="li"){let O=N(Ve(U,T));O&&_.push(O);continue}let Z=A(U);if(Z.display==="none")continue;let le=N(je(U,{...T,depth:T.depth+1,shown:Z.visibility==="visible"}));le.includes("```")||(le=le.replace(/\n{2,}/g,`
`));let xe=S?`${C++}. `:"- ";if(le==="")continue;let K=" ".repeat(xe.length);_.push(le.split(`
`).map((O,G)=>(G===0?xe:O?K:"")+O).join(`
`))}return x(_.join(`
`))},pe=(D,T)=>N(je(D,T)).replace(/\n+/g," <br> ").replace(/\|/g,"\\|"),Oe=(D,T)=>{let S=D.getAttribute("role");return S==="presentation"||S==="none"||D.querySelector("table")?!0:!T.some(C=>C.cells.length>1)},ve=(D,T)=>{let S=[...D.rows].filter(K=>A(K).display!=="none"),C=D.caption?B(je(D.caption,T)):"";if(Oe(D,S))return S.map(K=>[...K.cells].map(O=>`

${je(O,T)}

`).join("")).join("");let _=[],U=[],Z=0;for(let K of S.slice(0,e.tableRows+1)){if(z())break;let O=[],G=0,Fe=()=>{for(;U[G]?.left>0;)O[G]=U[G].text,U[G].left-=1,G+=1};for(let $e of K.cells){if(Fe(),A($e).display==="none")continue;let qe=pe($e,T),fe=Math.max(1,Math.min(e.tableCols,Number($e.colSpan)||1)),Me=Math.max(1,Math.min(e.tableRows,Number($e.rowSpan)||1));for(let He=0;He<fe;He+=1)O[G]=He===0?qe:"",Me>1&&(U[G]={text:He===0?qe:"",left:Me-1}),G+=1}Fe(),Z=Math.max(Z,O.length),_.push(O)}if(Z=Math.min(Z,e.tableCols),_.length===0||Z===0)return C?`

${C}

`:"";let le=K=>`| ${Array.from({length:Z},(O,G)=>K[G]??"").join(" | ")} |`,xe=[le(_[0]),`|${" --- |".repeat(Z)}`,..._.slice(1).map(le)];return S.length>e.tableRows+1&&xe.push(`\u2026 (table cut: ${S.length-e.tableRows-1} more rows)`),`${C?`

Table: ${C}`:""}${x(xe.join(`
`))}`},ze=(D,T)=>{let S=null;try{S=D.contentDocument}catch{S=null}let C=(()=>{try{return S?.location?.href||D.src||D.getAttribute("src")||"about:blank"}catch{return D.src||"about:blank"}})();if(!S)return`

[iframe (cross-origin, not readable): ${C}]

`;if(T.frames>=e.frameDepth)return`

[iframe (nested too deep, not read): ${C}]

`;g.frames+=1;let _=f(D.title||S.title),U=S.body?N(je(S.body,{...T,frames:T.frames+1,depth:T.depth+1,shown:!0,pre:!1})):"";return x(`[iframe: ${_?`${_} (${C})`:C}]
${U||"(no text)"}
[iframe end]`)};function je(D,T){let S="";for(let C of $(D)){if(z())break;S+=Ve(C,T)}return S}function Ve(D,T){if(g.nodes+=1,D.nodeType===3){if(!T.shown)return"";let fe=D.data.replace(/[\u0000-\u0008\u000b\u000c\u000e-\u001f]/g,""),Me=T.pre?fe:fe.replace(/[\t\n\r ]+/g," ");return b+=Me.length,Me}if(D.nodeType!==1)return"";let S=D,C=S.localName;if(n.has(C)||T.depth>e.depth||z())return"";let _=A(S),U=_.display;if(U==="none"||_.contentVisibility==="hidden")return"";let Z=_.visibility==="visible",le=String(_.whiteSpace||"").startsWith("pre")||_.whiteSpace==="break-spaces",xe={...T,depth:T.depth+1,shown:Z};if(U==="contents"&&!d.test(C)&&!S.matches(a))return je(S,xe);if(_.overflowX!=="visible"||_.overflowY!=="visible"){let fe=S.getBoundingClientRect();if(fe.width===0||fe.height===0)return""}if(C==="br")return`
`;if(C==="hr")return`

---

`;if(C==="img"){let fe=f(S.getAttribute("alt"));return Z&&fe?`[image: ${fe}]`:""}if(C==="canvas"){let fe=S.getBoundingClientRect();return fe.width>=200&&fe.height>=100?`

[canvas: drawn content, not readable]

`:""}if(C==="iframe"||C==="frame"){let fe=S.getBoundingClientRect();return C==="iframe"&&(fe.width<2||fe.height<2)?"":ze(S,xe)}let K=ne(S,_),O=K?`[#${K.number}]`:"";if(C==="input"||C==="textarea"||C==="select")return K&&(K.item.name=se(S,C==="select"?"":S.labels?.[0]?f(S.labels[0].textContent):"",K.secret)),O?` ${O} `:"";let G;if(C==="pre"){let fe=Z?String(S.innerText||S.textContent||""):"";b+=fe.length,G=fe.trim()?x(ie(fe,Le(S))):""}else if(C==="table")G=ve(S,xe);else if(C==="ul"||C==="ol")G=J(S,xe);else if(C==="details"&&!S.open){let fe=[...S.children].find(Me=>Me.localName==="summary");G=fe?Ve(fe,xe):""}else G=je(S,{...xe,pre:le});K&&(K.item.name=se(S,B(G),K.secret));let Fe=/^h([1-6])$/.exec(C)?.[1]||(S.getAttribute("role")==="heading"?S.getAttribute("aria-level")||"2":"");if(Fe){let fe=B(G);return fe?`

${"#".repeat(Math.min(6,Number(Fe)||2))} ${fe}${O}

`:O}if(C==="code"&&!T.pre){let fe=B(G);if(!fe)return O;let Me=fe.includes("`")?"``":"`";return`${Me}${fe}${Me}${O}`}if(C==="blockquote"){let fe=N(G);return fe?x(fe.split(`
`).map(Me=>Me?`> ${Me}`:">").join(`
`)):""}let $e=G.trimEnd().length,qe=O?`${G.slice(0,$e)}${O}${G.slice($e)}`:G;return T.pre&&!l.test(U)?qe:le&&l.test(U)&&C!=="pre"?x(k(qe).replace(/[ \t]+$/gm,"").replace(/\n{3,}/g,`

`).replace(/^\n+|\s+$/g,""),""):l.test(U)?`

${qe}

`:i.test(U)?` ${qe} `:C==="li"?` \xB7 ${qe}`:qe}let be=document.body,ke="";be&&(ke=N(Ve(be,{depth:0,frames:0,shown:!0,pre:!1})).replace(/\u00a0/g," ")),ke.length>e.chars&&(ke=ke.slice(0,e.chars),h||=`the text passed ${e.chars} characters`);let Be={url:location.href,title:document.title,lang:document.documentElement.lang||"",description:document.querySelector('meta[name="description"]')?.content||"",selection:String(getSelection()||"").slice(0,4e3),format:"markdown",text:ke,items:u,stats:{...g,ms:Math.round(performance.now()-t)}};return h&&(Be.truncated=h),Be}var nb=(e=eb)=>`(${tb})(${JSON.stringify(e)})`,Lc=nb();var ob=At.browsers,ab=6,rb=1e4,sb=3e3,ib=200,uo={left:0,top:0,width:800,height:600},lb="https://www.bing.com/search?q=",cb=`(() => {
  const meta = key => document.querySelector('meta[name="' + key + '"],meta[property="' + key + '"]')?.content ?? ''
  const paragraph = [...document.querySelectorAll('main p, article p, p')].map(node => node.innerText ?? '').find(text => text.trim().length > 40) ?? ''
  const text = meta('description') || meta('og:description') || paragraph || document.body?.innerText || ''
  return text.replace(/\\s+/g, ' ').trim().slice(0, 200)
})()`,db={url:"",title:"",favicon:null,loading:!1,canGoBack:!1,canGoForward:!1,error:null,live:!1,excerpt:""};function ub(e,t,n){let a=new Map,o={url:"",title:"",loading:!1,canGoBack:!1,canGoForward:!1},r=(s,c={})=>{for(let l of a.get(s)??[])l({type:s,...c})};return{isAppViewProxy:!0,style:{},dataset:{},addEventListener(s,c,l={}){a.set(s,[...a.get(s)??[],c]),l.signal?.addEventListener("abort",()=>this.removeEventListener(s,c),{once:!0})},removeEventListener(s,c){a.set(s,(a.get(s)??[]).filter(l=>l!==c))},setAttribute(){},remove(){e.views.place(n,null,!1)},getURL(){return o.url},getTitle(){return o.title},isLoading(){return o.loading},canGoBack(){return o.canGoBack},canGoForward(){return o.canGoForward},loadURL(s){return e.views.navigate(t,n,s)},executeJavaScript(s){return e.views.read(t,n,s)},goBack(){return e.views.command(t,n,"back")},goForward(){return e.views.command(t,n,"forward")},reload(){return e.views.command(t,n,"reload")},stop(){return e.views.command(t,n,"stop")},focus(){return e.views.focus(t,n)},update(s){Object.assign(o,s),r("did-navigate"),r("did-stop-loading"),r("page-title-updated"),o.loading||r("dom-ready")}}}var pb=/^(169\.254\.\d+\.\d+|\[fd00:ec2::254\]|metadata\.google\.internal)$/i,Oc="Cloud metadata addresses do not open here.",Bc=e=>URL.canParse(e)&&pb.test(new URL(e).hostname);function bb(e){let t=String(e??"").trim();if(t==="")return null;if(/^[a-z][a-z\d+.-]*:\/\//i.test(t))return/^https?:\/\//i.test(t)&&URL.canParse(t)?new URL(t).href:null;if(/^(about|javascript|data|file|blob|chrome|devtools|view-source):/i.test(t))return null;let n=t.split(/[/?#]/)[0],a=/^(localhost|127(\.\d+){3}|10(\.\d+){3}|192\.168(\.\d+){2}|172\.(1[6-9]|2\d|3[01])(\.\d+){2}|\[[\da-f:]+\])(:\d+)?$/i.test(n);return!/\s/.test(t)&&(a||/^[^\s.]+(\.[^\s.]+)+(:\d+)?$/.test(n))&&URL.canParse(`http://${t}`)?new URL(`${a?"http":"https"}://${t}`).href:`${lb}${encodeURIComponent(t)}`}function Pc({bridge:e,createSource:t,storage:n=globalThis.localStorage,document:a=globalThis.document,guestFactory:o}){let r=new Map,s=new Map,c=t({}),l=t({}),i=t({}),d=un(ob,n),u=d.read(),m=new Set,g,b=null,h=null,f=!1,y=0,x=!1,k=0,I=o??(e.views?({botId:T,tabId:S})=>({element:ub(e,T,S),appView:!0}):({document:T})=>({element:T.createElement("webview"),appView:!1})),N=e.views?.subscribe?.(T=>{if(x)return;let{botId:S,tabId:C}=T??{};if(!S||!C)return;if(T.type==="closed"){r.get(C)?.stop(),r.delete(C),s.delete(C),c.set(Z=>{let le=Z[S];if(!le)return Z;let xe=le.ids.filter(K=>K!==C);if(xe.length===0){let K={...Z};return delete K[S],K}return{...Z,[S]:{ids:xe,active:le.active===C?xe.at(-1):le.active}}}),l.set(Z=>{let{[C]:le,...xe}=Z;return xe}),z(S);return}s.has(C)||s.set(C,S),T.type==="created"&&(W(S),c.set(U=>{let Z=U[S]??{ids:[],active:null};return Z.ids.includes(C)?U:{...U,[S]:{ids:[...Z.ids,C],active:C}}}),A(C,{url:T.url??"",title:T.title??"",live:!0}),z(S),pe(C));let _=r.get(C);_?.appView&&(_.botAttached=T.botAttached===!0,_.ready=T.loading!==!0,_.element.update(T),_.ready&&(ie(_),se(C))),A(C,T)}),B=(T,S)=>u[T]?.tabs?.find(C=>C.id===S),A=(T,S)=>l.set(C=>{let _=s.get(T);return{...C,[T]:{...db,...B(_,T),...C[T],...S}}}),$=(T,S)=>{u=d.update(C=>rl(C,T,S),u)},z=T=>{let S=c.getSnapshot()[T],C=l.getSnapshot();$(T,S&&{tabs:S.ids.map(_=>({id:_,url:C[_]?.url??"",title:C[_]?.title??""})),active:S.active})},W=T=>{if(c.getSnapshot()[T]!==void 0)return;let S=u[T]?.tabs??[],C=S.map(U=>U.id),_=C.includes(u[T]?.active)?u[T].active:C.at(-1)??null;for(let U of S)s.set(U.id,T);c.set(U=>({...U,[T]:{ids:C,active:_}}));for(let U of S)A(U.id,{url:U.url??"",title:U.title??"",live:!1})},oe=()=>(g?.isConnected||(g=a.createElement("div"),g.className="bt-browser-layer",Object.assign(g.style,{position:"fixed",inset:"0",zIndex:"41",pointerEvents:"none"}),a.body.append(g)),g),ne=T=>{let S=h??uo;if(T.appView){e.views.place(T.tabId,S,b===T.tabId&&f&&!!h);return}Object.assign(T.element.style,{left:`${S.left}px`,top:`${S.top}px`,width:`${S.width}px`,height:`${S.height}px`,visibility:b===T.tabId&&f&&h?"visible":"hidden"})};async function se(T){let S=r.get(T);if(S===void 0||!S.ready||!/^https?:/i.test(S.element.getURL()))return!1;let C,_=new Promise(U=>{C=setTimeout(()=>U(""),sb)});try{let U=await Promise.race([S.element.executeJavaScript(cb),_]);return typeof U!="string"||U===""||r.get(T)!==S?!1:(A(T,{excerpt:U}),!0)}catch{return!1}finally{clearTimeout(C)}}let ie=T=>{let{element:S}=T;if(!T.ready)return;let C=S.getURL();if(C.startsWith("about:blank#"))return;T.fresh&&(S.clearHistory(),T.fresh=!1);let _=S.getTitle();A(T.tabId,{url:C,title:_,loading:S.isLoading(),canGoBack:S.canGoBack(),canGoForward:S.canGoForward(),live:!0}),z(T.botId)};async function Le(T){let S=s.get(T),C=await I({bridge:e,document:a,botId:S,tabId:T});if(x)return;let _=l.getSnapshot()[T]?.url||B(S,T)?.url,U=C.appView?void 0:await e.acquire(`bot:${S}`);if(x){U&&await e.release(U.lease).catch(()=>{});return}if(C.appView&&(await e.views.create(S,T,_??""),x)){await e.views.place(T,h??uo,!1).catch(()=>{});return}let Z=C.element;Z.dataset.sidebarBrowserFrame="webview",Object.assign(Z.style,{position:"fixed",display:"flex",border:"0",pointerEvents:"auto",background:"#fff"}),Z.dataset.btBrowser=T,C.appView||(Z.setAttribute("name",U.lease),Z.setAttribute("partition",U.partition),Z.setAttribute("allowpopups",""),Z.setAttribute("src",`about:blank#${U.lease}`));let le={botId:S,tabId:T,element:Z,lease:U?.lease,appView:C.appView,botAttached:!1,ready:!1,fresh:!C.appView,pending:C.appView?void 0:_,usedAt:Date.now()},xe=new AbortController;le.stop=()=>xe.abort();let{signal:K}=xe;if(!C.appView){let O=e.onOpenRequested(U.lease,G=>{ze(S,G)});K.addEventListener("abort",O,{once:!0})}Z.addEventListener("dom-ready",()=>{if(le.ready=!0,ie(le),le.pending){let O=le.pending;le.pending=void 0,Z.loadURL(O).catch(()=>{})}},{signal:K});for(let O of["did-navigate","did-navigate-in-page","did-start-loading","did-stop-loading","page-title-updated"])Z.addEventListener(O,()=>ie(le),{signal:K});if(Z.addEventListener("did-stop-loading",()=>{se(T)},{signal:K}),Z.addEventListener("page-favicon-updated",O=>{let G=O.favicons?.[0];typeof G=="string"&&G.startsWith("data:")&&A(T,{favicon:G})},{signal:K}),Z.addEventListener("did-start-navigation",O=>{if(O.isMainFrame){if(Bc(O.url)){Z.stop(),A(T,{loading:!1,error:Oc});return}A(T,{loading:!0,error:null})}},{signal:K}),Z.addEventListener("did-fail-load",O=>{O.isMainFrame&&O.errorCode!==-3&&A(T,{loading:!1,error:O.errorDescription||`Error ${O.errorCode}`})},{signal:K}),Z.addEventListener("render-process-gone",()=>{r.get(T)!==void 0&&(ve(T),A(T,{loading:!1,error:"The page crashed."}))},{signal:K}),r.set(T,le),C.appView||oe().append(Z),ne(le),A(T,{live:!0,loading:!!le.pending}),C.appView){let O=(await e.views.sync(S)).find(G=>G.tabId===T);if(x||r.get(T)!==le)return;O&&(le.botAttached=O.botAttached===!0,Z.update(O))}return le}let J=new Map;function pe(T){if(x)return Promise.resolve(void 0);let S=r.get(T);if(S)return Promise.resolve(S);let C=J.get(T);return C===void 0&&(C=Le(T).catch(_=>{x||(console.warn("[Godbot] browser acquire",_),A(T,{loading:!1,error:String(_?.message??_)}))}).finally(()=>J.delete(T)),J.set(T,C),C.then(()=>Oe())),C}function Oe(){let T=[...r.values()].filter(S=>!S.appView&&!S.botAttached&&S.tabId!==b).sort((S,C)=>S.usedAt-C.usedAt);for(;[...r.values()].filter(S=>!S.appView).length>ab&&T.length>0;)ve(T.shift().tabId)}async function ve(T){let S=r.get(T);if(S!==void 0){if(S.appView){await e.views.place(T,h??uo,!1);return}r.delete(T),S.stop(),S.element.remove(),A(T,{live:!1,loading:!1}),await e.release(S.lease).catch(C=>console.warn("[Godbot] browser release",C))}}function ze(T,S){W(T);let C=`t${Date.now().toString(36)}-${++k}`;return s.set(C,T),c.set(_=>{let U=_[T]??{ids:[],active:null};return{..._,[T]:{ids:[...U.ids,C],active:C}}}),A(C,{url:"",title:"",live:!1}),typeof S=="string"&&S!==""&&Be(C,S),z(T),C}async function je(T,S){let C=c.getSnapshot()[T];C===void 0||!C.ids.includes(S)||(await J.get(S)?.catch(()=>{}),b===S&&await ke(null),r.get(S)?.appView?(await e.views.close(T,S),r.get(S)?.stop(),r.delete(S)):await ve(S),c.set(_=>{let U=_[T];if(U===void 0||!U.ids.includes(S))return _;let Z=U.ids.indexOf(S),le=U.ids.filter(O=>O!==S),xe=U.active===S?le[Math.min(Z,le.length-1)]??null:U.active,K={..._};return le.length===0?delete K[T]:K[T]={ids:le,active:xe},K}),s.delete(S),l.set(_=>{if(_[S]===void 0)return _;let{[S]:U,...Z}=_;return Z}),z(T))}function Ve(T,S){W(T);let C=c.getSnapshot()[T];C===void 0||!C.ids.includes(S)||C.active===S||(c.set(_=>({..._,[T]:{...C,active:S}})),z(T))}let be=T=>c.getSnapshot()[T]?.active??null;async function ke(T,S=null){if(x)return;if(T!==null&&T===b&&f&&S!==null){h=S;let _=r.get(T);_&&ne(_),clearTimeout(y),y=setTimeout(()=>{for(let U of r.values())ne(U)},ib);return}b=T,S&&(h=S),f=T!==null&&S!==null;for(let _ of r.values())ne(_);if(T===null)return;let C=await pe(T);C===void 0||x||b!==T||r.get(T)!==C||(C.usedAt=Date.now(),ne(C))}async function Be(T,S){if(x)return!1;let C=bb(S);if(C===null||Bc(C))return A(T,{error:C===null?"Only http and https addresses open here.":Oc}),!1;let _=await pe(T);return _===void 0||x||r.get(T)!==_?!1:(A(T,{url:C,loading:!0,error:null}),z(s.get(T)),_.ready?_.element.loadURL(C).catch(()=>{}):_.pending=C,!0)}async function D(T){W(T);for(let S of c.getSnapshot()[T]?.ids??[])await J.get(S)?.catch(()=>{}),b===S&&await ke(null),r.get(S)?.appView?(await e.views.close(T,S),r.get(S)?.stop(),r.delete(S)):await ve(S),s.delete(S),l.set(C=>{if(C[S]===void 0)return C;let{[S]:_,...U}=C;return U});c.set(S=>{if(S[T]===void 0)return S;let{[T]:C,..._}=S;return _}),$(T,void 0),m.delete(T),await e.forget?.(`bot:${T}`)?.catch(S=>console.warn("[Godbot] browser forget",S))}return{tabs:c,pages:l,holds:i,setHolds(T){i.set(T&&typeof T=="object"?T:{})},ensureTabs:W,openTab:ze,closeTab:je,activate:Ve,preview:se,show:ke,navigate:Be,command(T,S){let C=r.get(T);C?.ready&&(S==="back"&&C.element.canGoBack()?C.element.goBack():S==="forward"&&C.element.canGoForward()?C.element.goForward():S==="reload"?C.element.reload():S==="stop"&&C.element.stop())},focus(T){r.get(T)?.element.focus()},openPages(){let T={},S=l.getSnapshot();for(let[C,_]of Object.entries(c.getSnapshot())){let U=_.active,Z=U?r.get(U):void 0,le=U?S[U]:void 0;Z?.ready&&le?.url&&(T[C]={url:le.url,title:le.title})}return T},async read(T){let S=be(T),C=S?r.get(S):void 0;if(!C?.ready)throw new Error("This Bot has no browser page open.");let _,U=new Promise((Z,le)=>{_=setTimeout(()=>le(new Error("The page took too long to read.")),rb)});try{return await Promise.race([C.element.executeJavaScript(Lc),U])}finally{clearTimeout(_)}},noteRead(T){let S=be(T);S&&A(S,{readAt:Date.now()})},release:ve,forget:D,retain(T){let S=new Set(T),C=new Set([...Object.keys(c.getSnapshot()),...Object.keys(u),...s.values(),...m]);for(let _ of r.values())C.add(_.botId);for(let _ of S)m.add(_);return Promise.all([...C].filter(_=>!S.has(_)).map(D))},dispose(){if(!x){x=!0,clearTimeout(y);for(let T of r.values())T.appView?(r.delete(T.tabId),T.stop(),e.views.place(T.tabId,h??uo,!1).catch(()=>{})):ve(T.tabId);N?.(),g?.remove()}}}}var gb=e=>new Promise(t=>setTimeout(t,e));function Mc({browsers:e,post:t,clientId:n=globalThis.crypto.randomUUID(),retryMs:a=1e3}){let o=!1,r,s="",c=new Map,l=async({id:u,botId:m})=>{let g=c.get(u);g===void 0&&(g=(async()=>{try{let b={id:u,ok:!0,page:await e.read(m)};return e.noteRead(m),b}catch(b){return{id:u,ok:!1,error:b instanceof Error?b.message:String(b)}}})(),c.set(u,g),c.size>200&&c.delete(c.keys().next().value)),await t("browser-result",await g).catch(b=>console.warn("[Godbot] browser result",b))},i=async()=>{let u=0;for(;!o;){r=new AbortController;let m=e.openPages();s=JSON.stringify(m);try{let g=await t("browser-wait",{clientId:n,open:m},r.signal);e.setHolds?.(g?.holds),u=0;let b=Array.isArray(g)?g:g?.requests;for(let h of Array.isArray(b)?b:[])l(h)}catch{if(o)return;if(r.signal.aborted)continue;u+=1,await gb(Math.min(3e4,a*2**Math.min(u,5)))}}},d=e.pages.subscribe(()=>{JSON.stringify(e.openPages())!==s&&r?.abort()});return i(),()=>{o=!0,d(),r?.abort()}}var Dc=["data-rightbar-collapsed","data-rightbar-fullscreen"];function po(e){return e.querySelector("[data-rightbar-fullscreen]")?!0:e.querySelector("[data-rightbar-collapsed]")?!1:e.querySelector("[data-rightbar-col]")!==null}function _c(e){return e?"collapse-column":null}function jc(e,t){return e?t?"collapse-column":"close-drawer":null}function zc(e){let t=null;return{moved(){let n=t={};e(()=>{t===n&&(t=null)})},get pending(){return t!==null}}}var bo="bot-mention",mb=5;function fb(e){let t=e.filter(n=>n?.name);return{id:bo,order:mb,match(n,a,o){if(t.length===0)return;let r=o.read("sessionLabels")??[],s=Hr(n,t,{references:r}).find(c=>c.bot!==void 0&&c.start>=a);if(s!==void 0)return{id:bo,start:s.start,end:s.end,data:{botId:s.bot.id,label:n.slice(s.start+1,s.end)}}}}}function $c(e,t){let n,a,o=()=>{let s=t.getSnapshot().bots??[],c=JSON.stringify(s.filter(l=>l?.name).map(l=>[l.id,l.name]));c!==n&&(n=c,a?.(),a=e.register(fb(s)))};o();let r=t.subscribe(o);return()=>{r(),a?.()}}function Uc({work:e,roster:t,shownSession:n,openSession:a,since:o=Date.now()}){if(typeof window<"u"&&typeof Yt()?.notify=="function")return()=>{};let r=new Set,s=()=>{let c=e.getSnapshot().approvals??[];for(let l of r)c.some(i=>i.id===l)||r.delete(l);if(!(typeof Notification!="function"||Notification.permission!=="granted"))for(let l of c){if(r.has(l.id)||(r.add(l.id),(l.at??0)<o))continue;let i=l.roomId??l.sessionId;if(document.visibilityState==="visible"&&n()===i)continue;let{byId:d,roomsById:u}=t.getSnapshot(),m=l.roomId?u[l.roomId]:void 0,g=new Notification(v("{name} is waiting for your approval",{name:d[l.botId]?.name??v("A Bot")}),{body:[m?.name,l.tool].filter(Boolean).join(" \xB7 "),tag:`godbot-approval-${l.id}`});g.onclick=()=>{window.focus(),a(l.roomId??l.botId),g.close()}}};return s(),e.subscribe(s)}function Fc({list:e,open:t,refresh:n,current:a,begin:o,done:r}){let s=()=>{};return c=>{s(),s=()=>{};let l=()=>e.getSnapshot().byId?.[c]!==void 0;if(l()){t(c);return}let i=a?.();o?.(c);let d=!0,u=()=>{d&&(d=!1,s=()=>{},r?.(c))},m=e.subscribe(()=>{if(a?.()!==i){m(),u();return}l()&&(m(),u(),t(c))});s=()=>{m(),u()},n?.()}}function qc(e,t){let n=Math.min(Math.max(t,0),8);return Math.min(e*2**n,Math.max(e,5e3))}function Wc(e,t){return Object.values(e?.bots??{}).some(n=>n?.waitingFor==="user-idle")||Object.values(t?.bots??{}).some(n=>n?.level==="foreground")}var Gc=["pointermove","pointerdown","keydown","wheel","touchstart"],Vc=["animationstart","animationcancel","animationend"],hb=e=>e?.effect?.getTiming?.().iterations===1/0,vb=e=>{let t=e??null;for(;t?.ownerSVGElement;)t=t.ownerSVGElement;return t};function Hc({doc:e=document,win:t=window,restMs:n=3e4,now:a=()=>Date.now()}={}){if(typeof e?.getAnimations!="function")return()=>{};let o=new Map,r=new Set,s=new Map,c=new WeakMap,l=a(),i=e.hidden===!0,d=0,u=!1,m=!1,g=A=>!i&&c.get(o.get(A))!==!1,b=()=>{for(let A of o.keys())g(A)?r.delete(A)&&A.playState==="paused"&&A.play():A.playState==="running"&&(A.pause(),r.add(A))},h=typeof t.IntersectionObserver=="function"?new t.IntersectionObserver(A=>{for(let $ of A)c.set($.target,$.isIntersecting);b()}):null,f=A=>{let $=s.get(A)??0;s.set(A,$+1),$===0&&h?.observe(A)},y=A=>{let $=(s.get(A)??1)-1;if($>0){s.set(A,$);return}s.delete(A),c.delete(A),h?.unobserve(A)},x=()=>{if(u=!1,m)return;let A=new Set(e.getAnimations().filter(hb));for(let[$,z]of o)A.has($)||(o.delete($),r.delete($)&&$.playState==="paused"&&$.play(),z&&y(z));for(let $ of A){if(o.has($))continue;let z=vb($.effect?.target);o.set($,z),z&&f(z)}b()},k=()=>{u||(u=!0,Promise.resolve().then(x))},I=()=>{d=0;let A=l+n-a();if(A>0){d=t.setTimeout(I,A);return}i=!0,x()},N=()=>{l=a(),d||(d=t.setTimeout(I,n)),i&&e.hidden!==!0&&(i=!1,x())},B=()=>{e.hidden===!0?(i=!0,x()):N()};for(let A of Gc)t.addEventListener(A,N,{capture:!0,passive:!0});t.addEventListener("focus",N),e.addEventListener("visibilitychange",B);for(let A of Vc)e.addEventListener(A,k,!0);return d=t.setTimeout(I,n),x(),()=>{m=!0;for(let A of Gc)t.removeEventListener(A,N,{capture:!0});t.removeEventListener("focus",N),e.removeEventListener("visibilitychange",B);for(let A of Vc)e.removeEventListener(A,k,!0);d&&t.clearTimeout(d),h?.disconnect();for(let A of r)A.playState==="paused"&&A.play();r.clear(),o.clear(),s.clear()}}function Kc(e,t,n){return n!==void 0&&e.byId[n]===void 0?n:t!==void 0&&e.byId[t]?.blank===!0?t:void 0}function Jc(e,t,n){let a=e.get(t);if(a!==void 0)return a;let r=Promise.resolve().then(n).finally(()=>{e.get(t)===r&&e.delete(t)});return e.set(t,r),r}var Ze=Re(Pe(),1);var yb=e=>e.replace(/\r\n?/gu,`
`).split(`
`).map(t=>`> ${t}`).join(`
`),Yc=(e,t)=>t.trim()?`${e}

${t.trim()}`:e,wb=(e,t)=>yb(Yc(e,t)),xb=e=>e.key==="Enter"&&!e.shiftKey&&!e.isComposing&&e.keyCode!==229?e.ctrlKey||e.metaKey?"send":"add":null;function kb(e,t,n){return e.insertQuote(Yc(t,n))}function Qc({sessionId:e,dismiss:t,readText:n,clearSelection:a,inputActions:o,useSession:r,useRoster:s,actions:c,t:l}){let i=r(J=>!J.removed&&(J.subagent===null||J.subagent.address.mode==="continuable"&&J.subagent.parentAvailable===!0)),d=s(J=>J.byId[e]!==void 0||J.roomsById[e]!==void 0),[u,m]=(0,Ze.useState)(!1),[g,b]=(0,Ze.useState)(null),[h,f]=(0,Ze.useState)(""),[y,x]=(0,Ze.useState)(!1),[k,I]=(0,Ze.useState)(!1),N=(0,Ze.useRef)(null),B=(0,Ze.useRef)(!1),A=(0,Ze.useRef)(null);if((0,Ze.useEffect)(()=>{i||t()},[i,t]),(0,Ze.useEffect)(()=>{!d||!i||!u||(N.current?.focus(),typeof window<"u"&&window.dispatchEvent(new Event("resize")))},[d,i,u]),(0,Ze.useEffect)(()=>()=>clearTimeout(A.current),[]),!i)return null;let $=()=>{a(),I(!0),clearTimeout(A.current),A.current=setTimeout(t,Zn()?0:160)},z=()=>{a(),t()},W=()=>g??n(),oe=()=>{let J=n();if(J===null){t();return}o.insertQuote(J)&&z()},ne=()=>{let J=n();if(J===null){t();return}b(J),m(!0)},se=()=>{let J=W();if(J===null){$();return}k||kb(o,J,h)&&$()},ie=async()=>{let J=W();if(J===null){$();return}if(!(B.current||k)){B.current=!0,x(!0);try{await c.send(e,wb(J,h)),$()}catch(pe){c.reportError(pe,"text-annotation"),x(!1),B.current=!1,N.current?.focus()}}},Le=J=>{if(J.key==="Escape"){J.preventDefault(),J.stopPropagation(),$();return}let pe=xb(J);pe!==null&&(J.preventDefault(),J.stopPropagation(),pe==="add"?se():ie())};return d?u?(0,Ze.createElement)("section",{className:"bt-annotation","aria-label":v("Annotate quote"),"data-leaving":k||void 0,onPointerDown:J=>J.stopPropagation()},(0,Ze.createElement)("label",{className:"bt-annotation-label",htmlFor:"bt-annotation-field"},v("Annotation")),(0,Ze.createElement)("blockquote",{className:"bt-annotation-quote"},W()),(0,Ze.createElement)("textarea",{id:"bt-annotation-field",ref:N,value:h,rows:3,placeholder:v("Add an annotation\u2026"),"aria-label":v("Annotation"),disabled:y||k,onChange:J=>f(J.target.value),onKeyDown:Le}),(0,Ze.createElement)("div",{className:"bt-annotation-actions"},(0,Ze.createElement)("button",{type:"button",className:"bt-annotation-add",disabled:y||k,onClick:se,title:v("Add quote and annotation to the composer \xB7 Enter")},v("Add")),(0,Ze.createElement)("button",{type:"button",className:"bt-annotation-send",disabled:y||k,onClick:()=>{ie()},title:v("Send quote and annotation \xB7 Ctrl+Enter")},y?v("Sending\u2026"):v("Send")))):(0,Ze.createElement)("div",{className:"bt-selection-actions"},(0,Ze.createElement)("button",{type:"button",className:"bt-selection-action","aria-label":l("quote.add"),onPointerDown:J=>J.preventDefault(),onClick:oe},l("quote.add")),(0,Ze.createElement)("button",{type:"button",className:"bt-selection-action bt-quote-annotate","aria-label":v("Annotate"),onPointerDown:J=>J.preventDefault(),onClick:ne},v("Annotate"))):(0,Ze.createElement)("button",{type:"button",className:"bt-quote-plain","aria-label":l("quote.add"),onPointerDown:J=>J.preventDefault(),onClick:oe},l("quote.add"))}var Xc=`
.bt-selection-actions{display:inline-flex;align-items:stretch;overflow:hidden;border-radius:10px;background:var(--dsw-alias-button-floating-fill,var(--bt-card));border:1px solid var(--bt-line-2);box-shadow:var(--dsw-elevation-panel,var(--bt-glass-shadow));animation:bt-annotation-in ${Bn.duration}ms ${Bn.easing},bt-annotation-veil .12s ease-out}
.bt-selection-action{display:inline-flex;align-items:center;gap:5px;height:30px;border:0;border-radius:0;margin:0;padding:0 12px;background:transparent;color:var(--dsw-alias-label-primary,var(--bt-ink));font:500 13px/18px var(--bt-font);cursor:pointer;white-space:nowrap;touch-action:manipulation;transition:background-color .12s ease}
.bt-selection-action+.bt-selection-action{border-left:1px solid var(--bt-line)}
.bt-selection-action:focus-visible,.bt-selection-action:hover{background:var(--dsw-alias-button-floating-hover,var(--bt-hover));outline:none}
.bt-quote-plain{corner-shape:round;background:var(--dsw-alias-button-floating-fill,var(--bt-card));--dsw-elevation-stroke-color:var(--dsw-alias-border-l3);box-shadow:var(--dsw-elevation-panel,var(--bt-glass-shadow));color:var(--dsw-alias-label-primary,var(--bt-ink));font:var(--dsw-font-xs-13,13px var(--bt-font));cursor:pointer;border:none;border-radius:999px;padding:5px 10px}
.bt-quote-plain:focus-visible,.bt-quote-plain:hover{background:var(--dsw-alias-button-floating-hover,var(--bt-hover))}
.bt-annotation{display:flex;flex-direction:column;gap:8px;width:min(360px,calc(100vw - 32px));box-sizing:border-box;padding:12px;background:var(--bt-card);border:.5px solid var(--bt-line-2);border-radius:12px;box-shadow:var(--bt-glass-shadow);color:var(--bt-ink);font:13px/18px var(--bt-font);animation:bt-annotation-in ${Bn.duration}ms ${Bn.easing},bt-annotation-veil .14s ease-out}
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
`;var Cb="godbotDraftAttachments";function td(e){let t=new Map,n=a=>{let o=t.get(a);if(o!==void 0){t.delete(a);try{o.release()}catch{}}};return{sync(a,o){if(!(typeof a!="string"||a===""))if(o>0){if(t.has(a)||typeof e?.retain!="function")return;try{let r=e.retain(a,{source:Cb});Promise.resolve(r?.ready).catch(()=>n(a)),t.set(a,r)}catch{}}else n(a)},prune(a){if(a?.phase!=="ready"||!Array.isArray(a.ids))return;let o=new Set(a.ids);for(let r of[...t.keys()])o.has(r)||n(r)},held:()=>[...t.keys()],dispose(){for(let a of[...t.keys()])n(a)}}}var nd=["sessions","uiWorkspace","uiConversation","slots","theme","layout"],va=[[ss,"shell"],[wi,"sidebar"],[Is+Ws+Ti,"secrets"],[ul,"learning"],[Ps+As+ki+Us+js+zs+Nc+Ii+_s+Si+$s,"models"],[Ci,"usage"],[Qi,"schedules"],[li,"feedback"],[ci,"about"],[Zi+tl,"members"],[el,"tasks"],[fc,"paste"],[Ic,"opening"],[Ei,"im"],[ps,"goal"],[Mi,"bot-goal"],[Qs,"user-messages"],[Ts,"widgets"],[us,"changes"],[vs,"handoff"],[Li,"copy-id"],[Gi,"side"],[al,"browser"],[ed,"loading-transition"]],od=[[is,"conversation"],[Zc,"conversation-layout"],[Oi,"session-menu"],[Hi,"turn-errors"],[gl,"queue"],[Xc,"text-annotation"]];function ad(){let e=[...va,...od].map(([t,n])=>Dt(t,n));return()=>{for(let t of e)t()}}function rd(e,t){t.manageLocale!==!1&&e.effect(()=>qn(e.get("locale")),"godbot: interface copy"),ns();let n=At.prefs,a=ts(),o=st({...Ln,prefs:a}),r=un(At.unread),s=un(At.reactions),c=un(At.seen),l=c.read(),i=st({details:null,view:"details",renaming:!1,tab:null,side:null,newChat:null,exchange:null,menu:null,voice:null,palette:null,quote:null,paste:{},pendingOpen:null,settings:null,memory:null,toast:null,signIn:null,renameAgent:null,unread:r.read(),reactions:s.read(),visits:{},panelYield:!1,leftDrawer:!1,bootFailed:!1,goalCompose:null,goalOpen:null}),d=rs(),u=st(d.pref),m=st({viewport:typeof window>"u"?0:window.innerWidth,sidebarWidth:d.width,collapsedWidth:0,collapsed:!1}),g=st({mode:"bot",plain:!1}),b=st(!1),h=null,f=new Set;try{f=new Set(JSON.parse(localStorage.getItem(At.agentSessions)??"[]"))}catch{f=new Set}let y=new Map,x=new Map,k=new Map,I=p=>Pr(o.getSnapshot(),f,p)||y.has(p),N=p=>o.getSnapshot().agentOf[p]??y.get(p),B=e.get("workspaces"),A=p=>(B?.list?.getSnapshot()?.items??[]).find(E=>E.sessionIds?.includes(p))?.workspaceId,$=null,z=p=>g.set(w=>w.plain===p?w:{...w,plain:p}),W=()=>i.set(p=>p.details||p.renaming?{...p,details:null,view:"details",renaming:!1,tab:null}:p),oe=p=>o.getSnapshot().byId?.[p]?.id??o.getSnapshot().roomsById?.[p]?.id??p,ne=p=>{l=c.update(w=>ll(w,p.map(oe),Date.now()),l)};e.effect(()=>{let p=()=>ne(Object.keys(i.getSnapshot().visits??{}));return window.addEventListener("pagehide",p),()=>window.removeEventListener("pagehide",p)},"godbot: remember visits on page hide"),e.effect(()=>{let p=w=>{w.storageArea===localStorage&&((w.key===null||w.key===r.key)&&i.set(E=>({...E,unread:r.read(E.unread)})),(w.key===null||w.key===s.key)&&i.set(E=>({...E,reactions:s.read(E.reactions)})),(w.key===null||w.key===c.key)&&(l=c.read(l)))};return window.addEventListener("storage",p),()=>window.removeEventListener("storage",p)},"godbot: follow other windows");let se=st({}),ie=st({bots:{},approvals:[]}),Le="",J,pe=st({}),Oe=st({}),ve="{}",ze=st({}),je=st({}),Ve=st({}),be="{}",ke=st({}),Be,D=p=>{let w=JSON.stringify(p);if(w===Be)return;let E=Be===void 0;Be=w,ke.set(P=>Object.fromEntries(Object.entries(p).map(([H,Y])=>[H,P[H]?.at===Y.at?P[H]:{...Y,seen:E?0:Date.now()}])))},T=(p,w)=>{let E=r.update(P=>il(P,p,w),i.getSnapshot().unread);i.set(P=>JSON.stringify(P.unread)===JSON.stringify(E)?P:{...P,unread:E})},S=new Set,C=0,_=0,U=()=>Object.values(e.sessions.list.getSnapshot().byId??{}).find(p=>(p?.retainedBy?.mainView??0)>0)?.id,Z=new Map,le=[["partsRunning",{}],["agentRoutes",{}],["botGoalWaits",{}],["nativeTerminals",null],["newSessions",{}],["emptyParts",{}],["partTitles",{}],["partActivity",{}],["secretStore",{}],["secrets",[]],["connectors",[]],["capabilityStatuses",{}],["phone",null],["learning",{}],["learningSettled",{}],["btwCards",{}],["sideChats",{}],["imStatus",{}],["imVia",{}]],xe=p=>{for(let[w,E]of le)Z.set(w,JSON.stringify(p?.[w]??E))},K=async()=>{let p=++C,w=o.getSnapshot(),E=await Ie("state",{since:w.revision,models:w.modelsKey??"",live:J,locale:Wn(),sessionOrder:!0,chatSessionId:U(),agentRouting:!0});if(p<_)return;_=p;let P=J;if(E.liveKey!==void 0&&(J=E.liveKey),E.activity!==void 0){let Q=JSON.stringify(E.activity);Q!==be&&(be=Q,se.set(E.activity))}if(E.work!==void 0){let Q=JSON.stringify(E.work);Q!==Le&&(Le=Q,ie.set(E.work))}if(E.computerLive!==void 0){let Q=JSON.stringify(E.computerLive);Q!==ve&&(ve=Q,Oe.set(E.computerLive))}E.memoryNews!==void 0&&D(E.memoryNews);let H=o.getSnapshot(),Y={};for(let[Q,Te]of le){if(E[Q]===void 0)continue;let Ee=JSON.stringify(E[Q]),Se=Z.get(Q)??JSON.stringify(H[Q]??Te);Ee!==Se&&(Z.set(Q,Ee),Y[Q]=E[Q])}if(E.readOnly!==void 0&&(E.readOnly??null)!==(H.readOnly??null)&&(Y.readOnly=E.readOnly,i.set(Q=>Q.sectionView?{...Q,sectionView:void 0}:Q)),Object.keys(Y).length>0&&H.ready&&o.set({...H,...Y}),E.unchanged||E.revision===H.revision&&E.modelsKey===H.modelsKey)return E.liveKey!==void 0&&E.liveKey!==P;Object.keys(l).length===0&&ne([...E.bots,...E.rooms].map(Q=>Q.id));let te=Br(E);xe(te),o.set(te);try{let Q=(E.agents??[]).flatMap(Te=>Te.sessions??[]);localStorage.setItem(At.agentSessions,JSON.stringify(Q)),f=new Set(Q)}catch{}let he=e.sessions.list.getSnapshot().byId??{};for(let Q of y.keys())(o.getSnapshot().agentOf[Q]!==void 0||he[Q]===void 0)&&y.delete(Q);for(let[Q,Te]of x)(he[Te]!==void 0||o.getSnapshot().agentOf[Te]!==Q)&&x.delete(Q);for(let Q of[...E.bots.map(Mt),...E.rooms.map(Te=>Te.sessionId??Te.id)])S.has(Q)||(S.add(Q),Promise.resolve(e.sessions.refreshProjections?.(Q)).catch(Gt("refresh projections")));return!0},O=()=>{};e.effect(()=>{let p=e.get("connection"),w=typeof p?.feed?.subscribe=="function"?p.feed:null,E=typeof p?.state?.getSnapshot=="function"?p.state:null,P=()=>E?.getSnapshot?.()==="disconnected",H=()=>w!==null&&E?.getSnapshot?.()==="connected",Y=!1,te=!1,he=!1,Q,Te=0,Ee=0,Se=()=>{clearTimeout(Q),Q=void 0,!Y&&(Q=setTimeout(Ye,document.hidden?3e4:1e4))},Ye=async()=>{if(clearTimeout(Q),Q=void 0,te||Y)return;te=!0,he=!1;let lt=!1;try{Ee=await K()?0:Ee+1,Te=0,i.set(pt=>pt.bootFailed?{...pt,bootFailed:!1}:pt)}catch(pt){lt=!0,Y||(console.warn("[Godbot] state",pt),pt?.code==="HTTP_404"&&(Te+=1,Te>=10&&!o.getSnapshot().ready&&i.set(Lt=>Lt.bootFailed?Lt:{...Lt,bootFailed:!0})))}finally{te=!1}if(!Y){if(he){Q=setTimeout(Ye,0);return}if(w){(P()||lt&&!o.getSnapshot().ready)&&Se();return}Q=setTimeout(Ye,qc(document.hidden?1e4:1500,Ee))}},ht=(lt=!1)=>{!lt&&document.hidden||(Ee=0,te?he=!0:Ye())},Ct=()=>{document.hidden||H()||ht(!1)},vt=H(),Tt=w?.subscribe(["revision","live","hello"],(lt,pt)=>{pt==="hello"&&!vt&&(vt=!0,o.getSnapshot().ready||te)||ht(!0)}),mt=E?.subscribe?.(()=>{Y||(P()?!te&&Q===void 0&&Se():(clearTimeout(Q),Q=void 0))});return O=()=>ht(!0),document.addEventListener("visibilitychange",Ct),Ye(),()=>{Y=!0,O=()=>{},clearTimeout(Q),Tt?.(),mt?.(),document.removeEventListener("visibilitychange",Ct)}},"godbot: roster poll");let G=st({available:!1,phase:"idle"}),Fe=p=>{let w=G.getSnapshot(),E=w.restart?.boot;if(E&&p.restart?.boot&&E!==p.restart.boot&&(w.canRestartDsh||w.restart.phase)){window.location.reload();return}G.set(P=>({...p,phase:p.phase==="installed"&&Ko(p.current,p.installed)?"updated":p.phase,app:P.app,ownApp:P.ownApp,restartError:P.restartError,restartSubmitting:P.restartSubmitting}))},$e=()=>{};e.effect(()=>{let p=e.get("connection"),w=typeof p?.feed?.subscribe=="function"?p.feed:null,E=typeof p?.state?.getSnapshot=="function"?p.state:null,P=()=>E?.getSnapshot?.()==="disconnected",H=()=>w!==null&&E?.getSnapshot?.()==="connected",Y=new AbortController,te=!1,he=!1,Q,Te=0,Ee=async()=>{if(clearTimeout(Q),Q=void 0,!Y.signal.aborted){if(te){he=!0;return}te=!0,he=!1;try{let Tt=AbortSignal.any([Y.signal,AbortSignal.timeout(3e4)]),mt=await Ie("update-check",{fresh:!1},Tt,{quiet:!0}).catch(()=>null);mt&&(Se=Date.now()),!Y.signal.aborted&&!he&&(mt?(Fe(mt),Te=mt.restart?.phase==="restarting"?Te||Date.now()+6e4:0):G.getSnapshot().restart?.phase==="restarting"&&(Te||=Date.now()+6e4,Date.now()>Te&&!G.getSnapshot().restartError&&G.set(lt=>({...lt,restartError:v(lt.source==="archive"?"Godbot did not reconnect. Restart its service, then reload this page.":"DSH did not reconnect. Restart it from the terminal, then reload this page.")}))))}finally{if(te=!1,!Y.signal.aborted)if(he)Q=setTimeout(Ee,0);else{let{phase:Tt,checking:mt,dsh:lt,restart:pt,canRestartDsh:Lt}=G.getSnapshot(),kn=mt||lt?.checking||Tt==="installing"||Tt==="downloading"||lt?.phase==="installing";if(w)pt?.phase?Q=setTimeout(Ee,1e3):kn?Q=setTimeout(Ee,5e3):P()&&(Q=setTimeout(Ee,document.hidden?6e4:3e4));else{let Qu=pt?.phase?1e3:document.hidden?6e4:Lt||kn?2e3:15e3;Q=setTimeout(Ee,Qu)}}}}},Se=0,Ye=()=>{document.hidden||!H()&&Date.now()-Se>6e4&&Ee()},ht=H(),Ct=w?.subscribe(["update","hello","live"],(Tt,mt)=>{if(mt==="hello"&&!ht){ht=!0;return}if(mt==="live"){let{canRestartDsh:lt,restart:pt}=G.getSnapshot();if(!lt||pt?.phase)return}Ee()}),vt=E?.subscribe?.(()=>{if(!Y.signal.aborted)if(P())!te&&Q===void 0&&(Q=setTimeout(Ee,document.hidden?6e4:3e4));else{let{phase:Tt,checking:mt,dsh:lt,restart:pt}=G.getSnapshot(),Lt=mt||lt?.checking||Tt==="installing"||Tt==="downloading"||lt?.phase==="installing";!pt?.phase&&!Lt&&(clearTimeout(Q),Q=void 0)}});return $e=Ee,document.addEventListener("visibilitychange",Ye),window.addEventListener("online",Ye),Ee(),()=>{Y.abort(),clearTimeout(Q),$e=()=>{},Ct?.(),vt?.(),document.removeEventListener("visibilitychange",Ye),window.removeEventListener("online",Ye)}},"godbot: update check");let qe=window.dshDesktop?.protocolVersion===1?window.dshDesktop.updates??null:null;qe?.status&&qe.subscribe&&e.effect(()=>{let p=!1,w=P=>{!p&&P&&G.set(H=>({...H,app:P}))};qe.status().then(w,()=>{});let E=qe.subscribe(w);return()=>{p=!0,E?.()}},"godbot: app update status");let fe=globalThis.godbotApp?.updates??null;fe?.state&&fe.subscribe&&e.effect(()=>{let p=!1,w=P=>{!p&&P&&G.set(H=>({...H,ownApp:P}))};fe.state().then(w,()=>{});let E=fe.subscribe(w);return()=>{p=!0,E?.()}},"godbot: own app update state");let Me=(window.dshDesktop?.protocolVersion===1?window.dshDesktop.browser:Yt()?.browser)??null,He=Me?Pc({bridge:Me,createSource:st}):null;He&&e.effect(()=>{let p=null,w=()=>{let P=o.getSnapshot();if(!P.ready)return;let H=P.browser===!0;H&&!p&&(p=Mc({browsers:He,post:Ie})),!H&&p&&(p(),p=null),He.retain(P.bots.map(Y=>Y.id)),i.set(Y=>Y.details&&Y.view==="browser"&&(!H||!P.byId[Y.details])?{...Y,view:"details"}:Y)};w();let E=o.subscribe(w);return()=>{E(),p?.(),He.dispose()}},"godbot: Bot browsers");let tn=td(e.sessions);e.effect(()=>{let p=e.sessions.list.subscribe(()=>tn.prune(e.sessions.list.getSnapshot()));return()=>{p(),tn.dispose()}},"godbot: draft attachments"),e.effect(()=>()=>{Lr.clear()},"godbot: character markup"),e.effect(()=>Hc(),"godbot: motion rest");let Co=()=>{let p=Qt("","mentions"),w="",E=()=>{let Y=o.getSnapshot().bots.map(te=>{let he=`.bt-bubble a[href="${Kr}${te.id}"]`,Q=/\s/.test(te.name)?"":`:is([class*="_userRow"],.bt-uhost) [data-ref-chip="file"][title="@${te.name.replace(/["\\]/g,"\\$&")}" i]`,Te=Rn(te),Ee=Q?`${he}::before,${Q}::before`:`${he}::before`,Se=Te.image?`${Ee}{background:center/cover url("${Te.image}");-webkit-mask:none;mask:none;border-radius:50%}`:`${Ee}{background:${Ar(Te.color)};-webkit-mask-image:${Do(Te.shape)};mask-image:${Do(Te.shape)}}`,Ye=Q?`${Q}{color:inherit;font-weight:600}${Q}>svg{display:none}${Q}::before{content:"";display:inline-block;flex:none;width:16px;height:16px;margin-right:3px;vertical-align:-3px;-webkit-mask:${_o} center/contain no-repeat;mask:${_o} center/contain no-repeat}`:"";return`${he}{color:${Ir(Te.color)}}${Ye}${Se}`}).join(`
`);Y!==w&&(p.textContent=w=Y)};E();let P=o.subscribe(E),H=On.subscribe(E);return()=>{P(),H(),p.remove()}},To=()=>{let p=Qt("","theme"),w="",E=null,P=null,H=El(document,()=>P===null?{}:Tl(document,P)),Y=e.on("theme/change",()=>H.apply()),te=typeof MutationObserver=="function"?new MutationObserver(()=>H.apply()):null;te!==null&&(te.observe(document.body,{attributes:!0,attributeFilter:["style","data-ds-dark-theme"]}),te.observe(document.documentElement,{attributes:!0,attributeFilter:["style","class"]}),te.observe(document.head,{childList:!0,subtree:!0,characterData:!0}));let he=()=>{let Ee=o.getSnapshot(),Se=Ee.ready?Ee.prefs??{}:a,Ye=Qn(),ht=Ye[Se.theme]?Se.theme:"deepseek",Ct=Mo(Se.accent)?Se.accent:void 0,vt=Se.motion==="quiet"||Se.motion==="lively"?Se.motion:"normal",Tt=Wr(Se),mt=Uo(Se),lt=Gr(Se),pt=Vr(Se);document.body.dataset.btMotion=vt,document.body.dataset.btLayout=Tt,document.body.dataset.btEffects=mt,document.body.style.setProperty("--bt-msg-w",String(lt/100)),document.body.style.setProperty("--bt-flat-w",String(pt/100));let Lt=`${ht}|${Ct??""}|${vt}|${Tt}|${mt}|${lt}|${pt}|${On.getSnapshot()}`;if(Lt===w)return;w=Lt,p.textContent=$o(Ye[ht],Ct),P=Ye[ht],H.apply();let kn=E;if(E=e.theme.overrideTokens("dsh-godbot",Ur(Ye[ht])),typeof kn=="function"&&kn(),Ee.ready)try{localStorage.setItem(n,JSON.stringify({theme:Se.theme,accent:Se.accent,motion:Se.motion,layout:Se.layout,effects:Se.effects,width:Se.width,flatWidth:Se.flatWidth,thinking:Se.thinking,defaultBotModel:Se.defaultBotModel,enterToSend:Se.enterToSend}))}catch{}};he();let Q=o.subscribe(he),Te=On.subscribe(he);return()=>{Q(),Te(),Y(),te?.disconnect(),H.clear();try{typeof E=="function"&&E()}finally{delete document.body.dataset.btMotion,delete document.body.dataset.btLayout,delete document.body.dataset.btEffects,document.body.style.removeProperty("--bt-msg-w"),document.body.style.removeProperty("--bt-flat-w"),p.remove()}}};e.effect(()=>{let p={registerShape:Fr,registerTheme:qr,themes:()=>Object.keys(Qn()),shapes:()=>Object.keys(Rr)},w=Array.isArray(window.godbotQueue)?window.godbotQueue:[];window.godbot=p,window.godbotQueue={push:E=>{try{E(p)}catch(P){console.warn("[Godbot] registration",P),Tr("registration",P)}}};for(let E of w)window.godbotQueue.push(E);return()=>{window.godbot===p&&delete window.godbot,delete window.godbotQueue}},"godbot: registry"),e.inject(["shortcuts"],p=>{p.effect(()=>pi(p.shortcuts),"godbot: settings shortcut")});let nn;e.inject(["sidebarRight"],p=>{nn=w=>p.sidebarRight.openResource(`dsh-resource://changes-review/session/${encodeURIComponent(w.sessionId)}/${w.seq}/${w.turn}`),p.effect(()=>()=>{nn=void 0},"godbot: change review opener")});let Nt,on=0;e.effect(()=>()=>{on+=1,clearInterval(Nt)},"godbot: change review timer");let Un=(p,w=60)=>{ee.openSession(p.sessionId);let E=w,P=setInterval(()=>{if(U()===p.sessionId)try{nn(p),clearInterval(P);return}catch{}(E-=1)<=0&&(clearInterval(P),ee.notice(v("This window cannot open the change review")))},100);Nt=P},kt=p=>p.then(async w=>(await K().catch(()=>{}),w)),F=p=>{let w=o.getSnapshot(),E=w.byId[p];if(E!==void 0)return Mt(E);let P=w.roomsById[p];return P===void 0?p:P.sessionId??P.id},ye=p=>{let w=[...o.getSnapshot().agentsById[p]?.sessions??[]];for(let[E,P]of y)P===p&&!w.includes(E)&&w.push(E);return w},et=(p,w)=>ye(p).sort((E,P)=>(w.byId[P]?.updatedAt??0)-(w.byId[E]?.updatedAt??0))[0],rt=p=>{let w=o.getSnapshot();return w.byId[p]!==void 0?w.byId[p]:w.roomsById[p]!==void 0?w.roomsById[p]:Object.values(w.byId).find(E=>Mt(E)===p)??Object.values(w.roomsById).find(E=>(E.sessionId??E.id)===p)},nt=Cc(i,{onSlow:()=>{Promise.resolve(e.sessions.refresh?.()).catch(Gt("refresh sessions"))}});e.effect(()=>()=>nt.end(),"Godbot opening timer");let Rt=p=>{let w=rt(p);nt.begin({target:p,id:w?.id??p,name:w?.name??""})},gt=()=>{nt.end()},St=Fc({list:e.sessions.list,refresh:()=>Promise.resolve(e.sessions.refresh?.()).catch(Gt("refresh sessions")),open:p=>{t.active()&&($=p,e.uiWorkspace.openSession(p))},current:U,begin:Rt,done:gt}),Pt=t.sessionSelection({current:U,waitMs:ha,onEmpty:p=>{if(!t.active())return;let w=o.getSnapshot(),E=p===void 0?void 0:rt(p),P=E===void 0?void 0:w.byId[E.id];if(P!==void 0){ee.landOn(P.id,{botId:P.id,sessionId:p}).catch(Gt("recover empty Bot view"));return}let H=E?.id??w.mainBotId;H&&ee.landOn(H).catch(Gt("recover empty Bot view"))}});e.effect(()=>()=>Pt.dispose(),"Godbot session selection");let Va=700,ju=3e3,zu=15*6e4,xn=new Map,$u=(p,w)=>{xn.get(p)?.stop();let E=Date.now(),P=`new-session:${p}`;nt.begin({target:P,id:p,name:o.getSnapshot().byId[p]?.name??"",note:"new-session"});let H=!1,Y,te=()=>{},he=()=>{H||(H=!0,te(),clearTimeout(Y),xn.get(p)?.stop===he&&xn.delete(p),i.getSnapshot().pendingOpen?.target===P&&nt.end())},Q=()=>{if(H)return;let Ee=o.getSnapshot(),Se=Ee.byId[p],Ye=U(),ht=Ye!==void 0&&(Ee.byId[Ye]!==void 0?Ee.byId[Ye].id!==p:Ee.roomsById[Ye]!==void 0||Ee.agentOf[Ye]!==void 0);if(Se===void 0||ht)return he();let Ct=Mt(Se);if(Ct!==w){he(),Ye!==Ct&&ee.openSession(p);return}let vt=Date.now()-E;(Ee.newSessions?.[p]!=="opening"&&vt>ju||vt>zu)&&(he(),U()===void 0&&ee.landOn(p).catch(Gt("recover Bot view")))},Te=()=>{H||K().catch(()=>{}).finally(()=>{Q(),H||(Y=setTimeout(Te,Va))})};return xn.set(p,{stop:he}),te=o.subscribe(Q),Y=setTimeout(Te,Va),{stop:he}},Ha=p=>{let w=i.getSnapshot();if(w.details===null)return!1;let E=m.getSnapshot();return Pn({viewport:E.viewport,sidebarWidth:E.sidebarWidth,pref:u.getSnapshot(),drawer:w.leftDrawer,panel:{view:p??w.view,yielded:w.panelYield===!0}}).panel==="folded"},Eo=p=>p.panelYield===!0||Ha("browser"),Ka=()=>{let p=o.getSnapshot();if(!t.active()||!p.ready||!p.mainBotId)return;let w=U(),E=t.home(p,w);E&&E!==w&&ee.openSession(E),t.openInitialSettings(ee)},Ja=()=>{if(o.getSnapshot().ready)Ka();else{let p=o.subscribe(()=>{o.getSnapshot().ready&&(p(),Ka())})}},ee={godbot:t,refreshRoster:()=>O(),holdDraftAttachments:(p,w)=>tn.sync(p,w),...$r({call:Ie,after:kt,partFor:F,roster:o,ui:i,live:pe,cards:ze,heldCards:je,turnClock:Ve,panelFolded:Ha,locationRoute:t.locationRoute}),openPart:(p,w)=>{let E=o.getSnapshot().byId[p],P=(E===void 0?void 0:ds(E,w)?.head)??w;return Pt.open(P,St,()=>kt(Ie("bot-open-part",{botId:p,sessionId:P})))},newPart:async p=>{let w=$u(p,F(p));try{let E=await kt(Ie("bot-new-part",{botId:p}));return E!==!0&&w.stop(),E}catch(E){throw w.stop(),E}},openChanges:async p=>{if(p===null||typeof p!="object"||typeof p.sessionId!="string"||!Number.isInteger(p.seq)||!Number.isInteger(p.turn))return;let w=++on;clearInterval(Nt);let E=!1;try{E=await Ie("changes-check",{sessionId:p.sessionId,seq:p.seq})===!0}catch{E=!1}if(w!==on)return;if(!E){ee.notice(v("These changes are no longer available"));return}let P=e.get("workspaceReview");if(P!==void 0){P.set(p);return}if(nn===void 0){ee.notice(v("This window cannot open the change review"));return}Un(p)},learningAnswer:(p,w)=>kt(Ie("learning-answer",{id:p,approve:w})),isAgentSession:p=>I(p),openSession:p=>{if(i.getSnapshot().workBoard&&ee.closeWorkBoard({fromHistory:!!t.locationRoute}),t.locationRoute&&ee.closeSettings({fromHistory:!0}),I(p))return ee.openAgentSession(p);i.set(w=>w.newChat||w.exchange||w.menu||w.palette||w.groupSearch?{...w,newChat:null,exchange:null,menu:null,palette:null,groupSearch:null}:w),z(!1),Pt.open(F(p),St)},openWorkSession:p=>{if(ee.closeWorkBoard({fromHistory:!!t.locationRoute}),p.roomId&&p.botId&&p.sessionId&&Number.isSafeInteger(p.turnId)){ee.openSession(p.roomId),ee.showMemberWork(p.roomId,p.botId,{sessionId:p.sessionId,turn:p.turnId});return}if(p.botId&&p.sessionId)return ee.openPart(p.botId,p.sessionId);let w=p.sessionId??F(p.roomId);z(!1),Pt.open(w,St)},openAgentSession:p=>{i.set(w=>({...w,newChat:null,exchange:null,menu:null,palette:null,groupSearch:null,details:null,view:"details",renaming:!1,tab:null})),z(!0),Pt.open(p,St)},addAgent:async()=>{let p=await kt(Ie("add-agent"));return p?.sessions?.[0]!==void 0&&ee.openAgentSession(p.sessions[0]),p},openAgent:p=>{if(o.getSnapshot().agentsById[p]===void 0)return;let E=e.sessions.list.getSnapshot(),P=et(p,E);if(P===void 0)return ee.newAgentSession(p);ee.openAgentSession(P)},newAgentSession:async p=>{if(o.getSnapshot().agentsById[p]!==void 0)return Jc(k,p,async()=>{let E=e.sessions.list.getSnapshot(),P=et(p,E),H=x.get(p);H!==void 0&&E.byId[H]!==void 0&&x.delete(p);let Y=Kc(E,P,H);if(Y!==void 0)return ee.openAgentSession(Y),Y;let{sessionId:te}=await kt(Ie("agent-session",{agentId:p,workspaceId:A(P)}));return e.sessions.list.getSnapshot().byId[te]===void 0&&x.set(p,te),ee.openAgentSession(te),te})},archiveAgentSession:async(p,w)=>{await kt(Ie("agent-archive",{agentId:p,sessionId:w}));let E=e.sessions.list.getSnapshot();if(Object.values(E.byId??{}).find(Y=>(Y?.retainedBy?.mainView??0)>0)?.id!==w)return;(o.getSnapshot().agentsById[p]?.sessions??[]).length>0?ee.openAgent(p):o.getSnapshot().mainBotId&&ee.openSession(o.getSnapshot().mainBotId)},renameAgentSession:(p,w,E)=>kt(Ie("agent-rename",{agentId:p,sessionId:w,title:E})),beginAgentRename:p=>i.set(w=>({...w,renameAgent:p})),endAgentRename:()=>i.set(p=>p.renameAgent?{...p,renameAgent:null}:p),removeAgent:async p=>{let w=ye(p),E=await kt(Ie("remove-agent",{agentId:p})),P=e.sessions.list.getSnapshot(),H=Object.values(P.byId??{}).find(Y=>(Y?.retainedBy?.mainView??0)>0)?.id;return H!==void 0&&w.includes(H)&&o.getSnapshot().mainBotId&&ee.openSession(o.getSnapshot().mainBotId),E},landOn:async(p,w,E)=>{if(xn.size>0)return;let P=()=>E===void 0||E===gi(e.sessions.list.getSnapshot());if(P())return Pt.recover(()=>{if(!t.active()||!P())return;let H=w?o.getSnapshot().byId[w.botId]:void 0;z(!1),St(H&&Mt(H)!==w.sessionId?Mt(H):F(p))},w?()=>K().catch(()=>{}):void 0)},selectPanel:p=>{e.layout.selectPanel(p)},toggleSidebar:()=>{e.layout.toggleSidebar()},setSidebarPref:p=>{let w=p==="rail"||p==="hidden"?p:"open";d={...d,pref:w,...w==="hidden"?{}:{shown:w}},Fo(d),u.set(w)},toggleLeftHidden:()=>{i.set(p=>p.leftDrawer||p.panelYield?{...p,leftDrawer:!1,panelYield:!1}:p),ee.setSidebarPref(as(u.getSnapshot(),d.shown))},setSidebarWidth:p=>{d={...d,width:p},Fo(d),m.set(w=>w.sidebarWidth===p?w:{...w,sidebarWidth:p})},setLeftDrawer:p=>i.set(w=>w.leftDrawer===p?w:{...w,leftDrawer:p}),setPanelYield:p=>i.set(w=>w.panelYield===p?w:{...w,panelYield:p}),surfaceMode:()=>g.getSnapshot().mode,setSurface:p=>{if(p==="agent")return t.back();p==="bot"&&Ja()},markUnread:p=>T(p,!0),beginVisit:p=>{let w=o.getSnapshot().byId[p]??o.getSnapshot().roomsById[p],E=l[oe(p)]??(w?.createdBy&&Number.isFinite(w.createdAt)?w.createdAt:null);i.set(P=>({...P,visits:{...P.visits,[p]:{seen:E,entered:Date.now()}}}))},endVisit:p=>{ne([p]),i.set(w=>{if(!(p in(w.visits??{})))return w;let E={...w.visits};return delete E[p],{...w,visits:E}})},toggleReaction:(p,w,E)=>{let P=s.update(H=>sl(H,p,w,E),i.getSnapshot().reactions);i.set(H=>({...H,reactions:P}))},clearUnread:p=>T(p,!1)};He&&Object.assign(ee,{openBrowser:p=>{let w=o.getSnapshot().byId[p];w&&(He.ensureTabs(w.id),He.tabs.getSnapshot()[w.id]?.active==null&&He.openTab(w.id),i.set(E=>({...E,details:p,view:"browser",renaming:!1,tab:null,panelYield:Eo(E)})))},browserNewTab:p=>{let w=o.getSnapshot().byId[p];if(!w)return null;He.ensureTabs(w.id);let E=He.openTab(w.id);return i.set(P=>({...P,details:p,view:"browser",renaming:!1,tab:null,panelYield:Eo(P)})),E},browserPick:(p,w)=>{let E=o.getSnapshot().byId[p];E&&(He.activate(E.id,w),i.set(P=>({...P,details:p,view:"browser",panelYield:Eo(P)})))},browserEnsure:p=>He.ensureTabs(p),browserCloseTab:(p,w)=>He.closeTab(p,w),browserActivate:(p,w)=>He.activate(p,w),browserShow:(p,w)=>He.show(p,w),browserNavigate:(p,w)=>He.navigate(p,w),browserCommand:(p,w)=>He.command(p,w),browserFocus:p=>He.focus(p),browserTakeover:Me.views?async p=>{let w=await Ie("browser-takeover",{botId:p});return await Me.views.hold(p,!0),w}:void 0,browserStop:Me.views?async p=>{let w=await Ie("browser-stop",{botId:p});return await Me.views.hold(p,!0),w}:void 0,browserGiveBack:Me.views?async(p,w={})=>{let E=await Ie("browser-give-back",{botId:p,...w});return await Me.views.hold(p,!1),E}:void 0,browserImport:typeof Me.importSources=="function"?{sources:()=>Me.importSources(),pick:()=>Me.importPick(),live:(p,w)=>Me.importLive(p,w),apply:(p,w)=>Me.importApply(`bot:${p}`,w),cancel:p=>Me.importCancel(p)}:null}),ee.signInEntry=()=>e.slots.entries?.("settings.models.sign-in")?.[0]??null,ee.canSignIn=()=>!!ee.signInEntry(),ee.signIn=()=>i.set(p=>({...p,signIn:(p.signIn??0)+1})),ee.closeSignIn=()=>i.set(p=>({...p,signIn:null})),ee.accountT=()=>e.get("locale").bind("settings.account"),ee.hasPlugins=()=>e.get("pluginNavigation")!==void 0,ee.openPlugins=()=>e.get("pluginNavigation")?.openList(),ee.speech=()=>e.get("remote.speech")??void 0,ee.openHarnessOnboarding=p=>h?.openOnboarding(p),ee.voiceSetup=p=>{let w=e.get("pluginNavigation");if(w!==void 0)return{navigate:()=>w.openBundle(Ql)};let E=e.get("remote.speech");return E===void 0||p===void 0?null:{prepare:()=>Zl(E,p)}},ee.closingReply=(p,w)=>{try{let E=e.sessions.binding(p);return E===void 0?null:oc(e.uiConversation.binding(E).target("chat").getSnapshot(),w)}catch{return null}},ee.seatAccount=p=>i.set(w=>w.accountSeated===p?w:{...w,accountSeated:p}),ee.installUpdate=async()=>{let p=await Ie("update-install");G.set(w=>({...w,...p})),$e()},ee.installDshUpdate=async()=>{let p=await Ie("dsh-update-install");G.set(w=>({...w,dsh:p})),$e()};let Ya=async(p,w)=>{if(!G.getSnapshot().restartSubmitting){G.set(E=>({...E,restartSubmitting:!0,restartError:void 0}));try{let E=await Ie(p,w);G.set(P=>({...P,restart:E}))}catch(E){G.set(P=>({...P,restartError:E.message}))}finally{G.set(E=>({...E,restartSubmitting:!1})),$e()}}};ee.restartDsh=(p="when-idle",w=!1)=>Ya("update-restart",w?{mode:p,interrupt:w}:{mode:p}),ee.cancelDshRestart=()=>Ya("update-restart-cancel"),ee.openAppUpdates=async p=>{let w=await qe?.status?.();w&&G.set(E=>({...E,app:w})),Ko(w?.version,p)&&await qe.open()},ee.exportMigrationReadings=()=>Ie("migration-readings"),ee.migrationPreviewStatus=p=>Ie("migration-preview-status",void 0,p,{quiet:!0}),ee.startMigrationPreview=()=>Ie("migration-preview-start"),ee.stopMigrationPreview=()=>Ie("migration-preview-stop"),ee.setUpdateMode=async p=>{let w=await Ie("update-settings",{mode:p});G.set(E=>({...E,...w})),$e()},ee.checkUpdate=async()=>{let p=await Ie("update-check",{fresh:!0});Fe(p),$e()},ee.checkOwnApp=async()=>{await fe?.check?.()},ee.installOwnApp=async()=>{await fe?.install?.()},ee.openOwnApp=async()=>{await fe?.open?.()};let Uu=He?.pages??st({}),Fu=He?.tabs??st({}),qu=He?.holds??st({}),Ut=Yt();typeof Ut?.computer=="function"&&e.effect(()=>{let p=E=>o.getSnapshot().byId[E]?.name??"a Bot",w=()=>{let E=Oe.getSnapshot(),P=te=>p(te),H=te=>Rn(o.getSnapshot().byId[te]),Y=(E.leases??[]).map(te=>({botId:te.botId,name:P(te.botId),app:te.kind==="foreground"?v("In the foreground"):te.appName,label:te.kind==="foreground"?v("{name} \xB7 foreground",{name:P(te.botId)}):`${P(te.botId)} \xB7 ${te.appName}`,color:H(te.botId).color,avatar:H(te.botId).image}));for(let[te,he]of Object.entries(E.bots??{}))he.waitingFor==="user-idle"&&Y.push({botId:te,waiting:!0,name:P(te),app:v("waits for the computer"),label:v("{name} waits for the computer",{name:P(te)}),color:H(te).color,avatar:H(te).image});Ut.computer({rows:Y,labels:{stop:v("Stop"),stopAll:v("Stop all"),letGo:v("Let it continue")}})};return w(),Oe.subscribe(w)},"godbot: computer indicator"),typeof Ut?.computerCursor=="function"&&e.effect(()=>{let p=!1,w=P=>new Promise(H=>setTimeout(H,P));return(async()=>{let P=0;for(;!p;){if(o.getSnapshot().computer?.enabled!==!0){await w(2e3);continue}try{let H=await Ie("computer-cursor-wait",{after:P});for(let Y of H?.events??[])Number.isFinite(Y.seq)&&Y.seq>P&&(P=Y.seq),!(Number.isFinite(Y.t)&&Number.isFinite(H?.now)&&H.now-Y.t>3e3)&&Ut.computerCursor({...Y,color:Rn(o.getSnapshot().byId[Y.botId]).color,avatar:Rn(o.getSnapshot().byId[Y.botId]).image})}catch{await w(2e3)}}})(),()=>{p=!0}},"godbot: computer cursor"),typeof Ut?.idleSeconds=="function"&&e.effect(()=>{let w=setInterval(()=>{let E=o.getSnapshot();E.computer?.enabled===!0&&Wc(Oe.getSnapshot(),E.computer)&&Promise.resolve(Ut.idleSeconds()).then(P=>{Number.isFinite(P)&&Ie("computer-user-active",{idleSeconds:P}).catch(()=>{})}).catch(()=>{})},2e3);return()=>{clearInterval(w)}},"godbot: computer user active"),typeof Ut?.onComputerAction=="function"&&Ut.onComputerAction(({kind:p,botId:w})=>{p==="stop"?ee.computerStop(w):p==="stopall"?ee.computerStop(null,!0):p==="letgo"&&ee.computerAllowForeground(w)});let Ce=()=>({actions:ee,hooks:{roster:o,ui:i,activity:se,work:ie,memoryNews:ke,registry:On,turnClock:Ve,live:pe,computer:Oe,cards:ze,heldCards:je,browserPages:Uu,browserTabs:Fu,browserHolds:qu,surface:g,update:G,frame:m,sidebarPref:u,settingsShellHeld:b}}),Wu=typeof e.uiConversation.userText?.register=="function";e.effect(()=>pl(e,{roster:o,actions:ee}),"godbot: bot command actions"),e.effect(()=>{let p=Dt(Yl,"settings-shell");return h=Jl(e,{face:Ce,actions:ee,ui:i,held:b}),()=>{h?.dispose(),h=null,p()}},"godbot: settings shell");let Gu=p=>({...Ce(),updateQueue:async(w,E)=>await e.sessions.binding(p)?.session?.updateQueue(w,E)??{ok:!1},loadImage:w=>e.uiConversation.imageUrl(p,w)});e.effect(()=>Uc({work:ie,roster:o,shownSession:()=>Object.values(e.sessions.list.getSnapshot().byId??{}).find(p=>(p?.retainedBy?.mainView??0)>0)?.id,openSession:p=>ee.openSession(p)}),"godbot: approval notifications");let Io=p=>{let w=e.sessions.binding(p);if(w===void 0)throw new Error(`godbot: unknown session "${p}"`);let E=e.uiConversation.binding(w).target("chat");return{...Ce(),fileMentions:dc(e,p),keyedHooks:{turnSteps:P=>{let H=E.getSnapshot();if(H===void 0)throw new Error("godbot: Chat target is unavailable");return H.nodes.turnDataSource(Number(P),"assistant-step")},turnUsers:P=>E.getSnapshot().nodes.turnDataSource(Number(P),"user"),turnSteering:P=>E.getSnapshot().nodes.turnDataSource(Number(P),"steering"),turnTriggers:P=>E.getSnapshot().nodes.turnDataSource(Number(P),"turn-trigger"),turnTools:P=>E.getSnapshot().nodes.turnDataSource(Number(P),"tool-call"),turnContext:P=>{let H=E.getSnapshot();if(H===void 0)throw new Error("godbot: Chat target is unavailable");return H.nodes.turnDataSource(Number(P),"context")}}}};ee.turnFacts=p=>{try{let w=e.sessions.binding(p);if(w===void 0)return{turns:void 0,openTurn:void 0};let E=e.uiConversation.binding(w);return{turns:E.target("chat").getSnapshot()?.timeline?.turns,openTurn:E.openTurn.getSnapshot()}}catch{return{turns:void 0,openTurn:void 0}}},ee.watchTurns=(p,w)=>{try{let E=e.sessions.binding(p);if(E===void 0)return()=>{};let P=e.uiConversation.binding(E),H=P.target("chat").subscribe(w),Y=P.openTurn.subscribe(w);return()=>{H(),Y()}}catch{return()=>{}}},ee.steerQueued=async p=>{let w=e.sessions.binding(p)?.session;w!==void 0&&await _i(w)==="failed"&&ee.reportError(new Error(v("Couldn\u2019t steer the queued messages. Try again.")),"steer-queue")},ee.canOpenTerminal=()=>e.get("sidebarRight")!==void 0&&e.get("sidebarRightTabs")?.get("terminal")!==void 0,ee.newTerminal=()=>{ee.closePanel();try{e.get("sidebarRight")?.openTab("terminal")}catch(p){ee.reportError(p,"right-sidebar")}},ee.canOpenFiles=()=>e.get("sidebarRight")!==void 0&&e.get("sidebarRightTabs")?.get("files")!==void 0,ee.openFiles=()=>{ee.closePanel();try{e.get("sidebarRight")?.openTab("files")}catch(p){ee.reportError(p,"right-sidebar")}},e.effect(()=>{let p=e.get("sidebarRight");if(!p)return;let w=po(document),E=zc(Q=>setTimeout(Q,400)),P=()=>{try{p.isExpanded()&&p.toggleExpanded()}catch(Q){ee.reportError(Q,"right-sidebar")}},H=new MutationObserver(()=>{let Q=po(document),Te=Q&&!w;w=Q;let Ee=Te?jc(i.getSnapshot().details!==null,E.pending):null;Ee==="close-drawer"?ee.closePanel():Ee==="collapse-column"&&P()});H.observe(document.documentElement,{subtree:!0,attributes:!0,attributeFilter:Dc});let Y=p.mounted.subscribe(()=>E.moved()),te=i.getSnapshot().details!==null,he=i.subscribe(()=>{let Q=i.getSnapshot().details!==null;Q&&!te&&_c(po(document))==="collapse-column"&&P(),te=Q});return()=>{H.disconnect(),Y(),he()}},"godbot: one right panel");let Je=-100,ge=(p,w,E)=>e.slots.inject(p,()=>e.slots.register({name:p,...w,...w.priority===void 0?{}:{priority:mn(e.slots.entries(p),w)}},E)),Vu=()=>e.slots.inject("conversation.session.header",()=>sc(e.slots,Ce,Pi,Je)),Fn=null,Hu=()=>{let p=e.inject(["inputTriggers"],w=>{w.effect(()=>{let E=w.inputTriggers,P=te=>{let he=e.sessions.binding(te);return he===void 0?void 0:E.sessionOf(he.ctx)},H=te=>P(te)?.launcher.getSnapshot()===Qo,Y=[...qi({roster:o,sessions:e.sessions,launched:H,iconFor:Ui(o)}).map(te=>E.registerSource(te)),t.installSlash(E,o,ee,P),E.registerSource(Wi({roster:o,actions:ee}))];return Fn={controllerOf:P},()=>{Fn=null;for(let te of Y)te()}},"godbot: @ menu")});return()=>p.dispose()};ee.canReferenceChat=()=>Fn!==null,ee.referenceChat=(p,w)=>{let E=Fn?.controllerOf(p);E===void 0||w===void 0||E.toggleSource(Qo,{trigger:"@",query:"",quoted:!1,position:"inline",span:w})};let Ku=()=>{let p=i.getSnapshot().details,w=()=>{let P=i.getSnapshot(),H=m.getSnapshot(),Y=P.details!==null&&p===null;p=P.details;let te=Pn({viewport:H.viewport,sidebarWidth:H.sidebarWidth,pref:u.getSnapshot(),drawer:P.leftDrawer===!0,panel:P.details===null?null:{view:P.view,yielded:!1}});P.details===null?P.panelYield&&ee.setPanelYield(!1):!P.panelYield&&Y&&te.panel==="folded"?ee.setPanelYield(!0):P.panelYield&&te.panel==="shown"&&ee.setPanelYield(!1),P.leftDrawer===!0&&te.left!=="drawer"&&ee.setLeftDrawer(!1)},E=[i.subscribe(w),m.subscribe(w),u.subscribe(w)];return()=>{for(let P of E)P()}},Ao=0;ee.holdSettingsLook=()=>{if(Ao>0)return()=>{};let p=()=>{let te=o.getSnapshot();document.body.dataset.btEffects=Uo(te.ready?te.prefs??{}:a)};p();let w=o.getSnapshot(),E=w.ready?w.prefs??{}:a,P=Qn(),H=P[E.theme]??P.deepseek,Y=[o.subscribe(p),...va.map(([te,he])=>Dt(qo(te),`settings-${he}`)),Dt(qo($o(H,Mo(E.accent)?E.accent:void 0)),"settings-theme")];return()=>{delete document.body.dataset.btEffects;for(let te of Y)te()}};let Ju=()=>[()=>(Ao+=1,()=>{Ao-=1}),...va.map(([p,w])=>()=>Dt(p,w)),()=>di(m),()=>Ku(),()=>To(),()=>ge("sidebar.workspaces",{priority:Je,inject:Ce},Jo),()=>ge("sidebar.brand.mark",{priority:Je},vi),()=>ge("sidebar.brand.name",{priority:Je},yi),()=>ge("sidebar.footer.action",{id:"bot-account",order:-200,inject:Ce},mi),()=>ge("settings.trigger",{priority:Je},ui),()=>ge("settings.launcher",{priority:Je,inject:Ce},bi),()=>ge("shell.overlay",{id:"bot-computer",order:40,inject:Ce},xs),()=>ge("shell.overlay",{id:"bot",order:50,inject:Ce},Rc),()=>ge("shell.overlay",{id:"bot-signin",order:55,inject:Ce},Bs),()=>ge("shell.overlay",{id:"bot-toast",order:60,inject:Ce},ii)],Yu=()=>[...od.map(([p,w])=>()=>Dt(p,w)),yr,()=>Co(),()=>Hu(),Vu,()=>ge("conversation.chat.text-interaction",{key:"quote",priority:Je,locale:"messageQuotes",inject:Ce},Qc),()=>ge("conversation.chat.node",{key:"assistant-step",priority:Je,locale:"chat",inject:Io},Xs),()=>ge("conversation.chat.node",{key:"turn-trigger",priority:Je,locale:"chat",inject:Ce},Zs),()=>ge("conversation.chat.node",{key:"tool-call",priority:Je,locale:"chat",inject:Io},oi),()=>ge("conversation.chat.node",{key:"turn-process",priority:Je,locale:"chat",inject:Io},ei),()=>ge("conversation.chat.node",{key:"turn-error",priority:Je,locale:"chat",inject:Ce},Vi),()=>ge("conversation.chat.turnTail",{id:"bot-turn-separators",order:1e3,inject:Ce},ni),()=>ge("conversation.chat.turnTail",{id:"bot-btw",order:800,priority:Je,inject:Ce},Vs),()=>ge("conversation.chat.turnTail",{id:"bot-learning",order:850,priority:Je,inject:Ce},cl),()=>e.slots.inject("deliverables.file.actions",()=>e.slots.register({name:"deliverables.file.actions",id:"bot-file-save",locale:"chat"},cc)),()=>ge("conversation.chat.node",{key:"question-reply",priority:Je,locale:"chat"},Cs),()=>ge("conversation.chat.node",{key:"compaction",priority:Je,locale:"chat"},bs),()=>ge("conversation.chat.node",{key:"context",priority:Je,locale:"chat",inject:Ce},ti),...Hs(Wu)?[()=>Ks(e.slots,()=>{let p=["user","steering"].map(w=>ge("conversation.chat.node",{key:w,priority:Je,locale:"chat",inject:Ce},Ys));return()=>{for(let w of p)w()}})]:[],...typeof e.uiConversation.userText?.register=="function"?[()=>$c(e.uiConversation.userText,o),()=>ge("conversation.user.text.node",{key:bo,inject:Ce},Js)]:[],()=>ge("conversation.input.permission",{priority:Je},dn),()=>ge("conversation.input.plan",{priority:Je},dn),()=>ge("conversation.input.model",{priority:Je},dn),()=>ge("conversation.composer.dock",{id:"activity",order:0,priority:Je},dn),()=>ge("conversation.composer.dock",{id:"usage",order:1,priority:Je},dn),()=>ge("conversation.composer.dock",{id:"btw",order:2,priority:Je,inject:Ce},Gs),()=>ge("conversation.input.left",{id:"bot-paste",order:-110,inject:Ce},mc),()=>ge("conversation.input.left",{id:"bot-plus",order:-100,inject:Ce},Fi),()=>ge("conversation.input.left",{id:"bot-goal",order:-95,inject:Ce},Di),()=>ge("conversation.input.right",{id:"bot-voice",order:100,inject:Ce},$i),()=>ge("conversation.composer",{priority:Je,select:p=>p.pendingInteraction?.kind==="question"?p.pendingInteraction:null},ms),()=>ge("conversation.input.dock",{id:"bot-paste",order:-130,inject:Ce},gc),()=>ge("conversation.input.dock",{id:"bot-members",order:-120,inject:Ce},Xi),()=>ge("conversation.input.dock",{id:"bot-model",order:-110,inject:Ce},Os),()=>ge("conversation.input.dock",{id:"bot-question",order:-100,inject:Ce},fs),()=>ge("conversation.input.dock",{id:"bot-view",order:-95,inject:Ce},Ns),()=>ge("conversation.input.dock",{id:"bot-secret",order:-90,inject:Ce},Es),()=>ge("conversation.input.dock",{id:"bot-connector",order:-89,inject:Ce},Fs),()=>ge("conversation.input.dock",{id:"bot-mail",order:-88,inject:Ce},qs),()=>ge("conversation.input.dock",{id:"bot-handoff",order:-85,inject:Ce},hs),()=>ge("conversation.input.dock",{id:"bot-computer-handoff",order:-84,inject:Ce},ws),()=>ge("conversation.input.dock",{id:"bot-computer-app",order:-83,inject:Ce},ys),()=>ge("conversation.input.dock",{id:"bot-learning",order:850,priority:Je,inject:Ce},dl),()=>ge("conversation.input.dock",{id:"queue",order:20,priority:Je,inject:Gu},bl)];e.effect(()=>Dt(ls+hi,"return"),"godbot: return styles"),e.effect(()=>Dt(ks,"computer"),"godbot: computer styles"),ge("sidebar.footer.action",{id:"bot-return",order:-300,inject:Ce},fi),e.effect(()=>{let p,w=()=>{let H=e.sessions.list.getSnapshot(),Y=Object.values(H.byId??{}).find(vt=>(vt?.retainedBy?.mainView??0)>0)?.id,te=I(Y);if(z(te),te&&W(),Pt.observe(Y),Y===p)return;let he=p;p=Y,o.getSnapshot().exchangeTurns[Y]?.length&&K().catch(Gt("refresh conversation visibility"));let Q=$!==null&&Y===$;if(Y!==void 0&&($=null),Q||Y===void 0||g.getSnapshot().mode!=="bot")return;let Te=he!==void 0?N(he):void 0;if(Te===void 0)return;let Ee=o.getSnapshot();if(Ee.byId[Y]!==void 0||Ee.roomsById[Y]!==void 0||N(Y)!==void 0)return;let Se=H.byId[Y];if(Se?.origin==="subagent")return;let Ye=Se?.parentId??Se?.parentSessionId,ht=Ye!==void 0&&N(Ye)===Te;if(Se?.blank!==!0&&!ht)return;y.set(Y,Te),z(!0),Ie("agent-adopt",{agentId:Te,sessionId:Y}).then(()=>K()).catch(vt=>{y.delete(Y),console.warn("[Godbot] agent-adopt",vt),w(),ee.reportError(vt,"agent-adopt")});let Ct=A(Y);H.byId[he]?.blank===!0&&Ct!==void 0&&A(he)!==Ct&&Ie("agent-archive",{agentId:Te,sessionId:he}).then(()=>K()).catch(()=>{})},E=e.sessions.list.subscribe(w),P=o.subscribe(w);return w(),()=>{E(),P()}},"godbot: agent surface"),e.effect(()=>{let p=zl({shell:Ju,conversation:Yu},{onError:(te,he)=>ee.reportError(new Error(v("Bot mode could not be set up here: {error}",{error:he?.message??String(he)})),"surface")}),w=0,E=0,P=()=>{if(!sa(g.getSnapshot()).shell)return;let te=!1,he=!0;try{te=e.slots.entries("sidebar.workspaces").some(Q=>Q.component===Jo),he=e.slots.spec?.("sidebar.workspaces")!==void 0}catch{he=!1}if(!te){if(!he){E<20&&(E+=1,w=setTimeout(P,250));return}E>=3||(E+=1,console.warn("[Godbot] sidebar entry missing after shell mount; remounting"),p.remount("shell"),w=setTimeout(P,250))}},H=()=>{p.reconcile(sa(g.getSnapshot())),clearTimeout(w),E=0,w=setTimeout(P,250)};H(),g.getSnapshot().mode==="bot"&&Ja();let Y=g.subscribe(H);return()=>{Y(),clearTimeout(w),p.dispose()}},"godbot: surface")}var Tb=new Set(["usage","stats","cost","context","config"]);function ya(e){if(typeof e!="string")return;let t=e.trim().replace(/^\//u,"");return Tb.has(t)?t:void 0}function go(e,t){return(e==="claude"||e==="local-claude-code")&&!!ya(t)}var Eb=new Map([["local-claude-code","claude"],["local-codex-cli","codex"],["local-antigravity","antigravity"]]);function sd(e,t,n,a){if(typeof e!="string")return;let o=/^\/([\w-]+)$/u.exec(e.trim())?.[1];if(!o)return;let r=/^godbot-slash:([^:]+):/u.exec(t?.rpcId??"")?.[1];if(r&&n&&r!==n)return;let s=Eb.get(r??n??a);if(s&&go(s,o))return{agent:s,command:o}}function Ib(e){return(e?.model??e?.appliedModel)?.split("/")[0]}function id(e,t,n,a,o){if(!e||t.status!=="settled")return;let r=t.finalNode?.seq,s;for(let i of[n,a,o])for(let d of i)d.kind==="context"&&d.source?.kind!=="bot"&&d.source?.kind!=="schedule"||d.seq<r&&(!s||d.seq>s.seq)&&(s=d);if(s?.source?.kind!=="user"||s.content?.length!==1||s.content[0].type!=="text")return;let c=t.finalNode?.requestConfig?.provider??t.finalNode?.providerMetadata?.provider,l=sd(s.content[0].text,s.source,c,Ib(e));return l&&{...l,seq:r,messageId:t.finalNode?.messageId}}function ld(e,t){if(!t)return e;let n,a,o;return e.map(r=>{if(r.kind==="user")a=r.turn,n=!r.images&&!r.via&&sd(r.text,void 0,"local-claude-code"),o=void 0;else if(r.kind==="bot"&&n&&Number.isInteger(a)&&r.turn===a){if(((n.command==="context"?/^## Context Usage\s/u.test(r.text)&&/\*\*Model:\*\*\s+claude-/u.test(r.text):/^You are currently using your subscription to power your Claude Code usage\b/iu.test(r.text))||n.command==="config"&&/^Usage: \/config key=value/mu.test(r.text))&&(o={...n,seq:r.seq,partId:r.sessionId}),o&&Number.isInteger(r.seq)&&r.seq===o.seq)return{...r,nativeReport:o}}else r.kind!=="bot"&&(n=void 0);return r})}function cd(e,t,n){if(!Number.isInteger(t)||!Array.isArray(e))return;let a=e.findLast(r=>r.type==="event"&&r.event.seq===t);if(a?.event.type!=="assistant/message")return;let o=a.event.data?.message;return n&&o?.id!==n||o?.source?.provider!=="local-claude-code"?null:o.source.replayState?.response?.godbotClaudeSessionUsage}var dt=Re(Pe(),1);var mo=String.raw`\d+(?:\.\d+)?`,gd=String.raw`Current\s+(?:session|week|day|month|hour)(?:\s*\([^()\n]{1,100}\))?`,Ab=new RegExp(String.raw`\b(?=${gd}\s*:?\s*${mo}%\s+used\b)`,"giu"),dd=new RegExp(String.raw`^(${gd})\s*:?\s*(${mo})%\s+used\b(.*)$`,"iu"),wa=/^what['’]s contributing to your usage\?/iu,md=String.raw`Last\s+\d+\s*(?:hours?|days?|weeks?|months?|[hdwm])\b`,Rb=new RegExp(String.raw`\b(?=${md}\s*[·:])`,"giu"),Lb=new RegExp(String.raw`^(${md})(?:\s*[·:]\s*(.*))?$`,"iu"),Ob=new RegExp(String.raw`(?:^|\s)(${mo})%\s+(?=[\p{L}/])`,"gu"),fd=new RegExp(String.raw`^(.+?)\s+(${mo})%$`,"u"),ud=/^You are currently using (?:your subscription|an? API key|API credits)\b/iu,Bb={skills:"Skills",subagents:"Subagents",plugins:"Plugins",sessions:"Sessions"};function pd(e,t,n,a=!1){let o=[...e.matchAll(Ob)];if(a||o.splice(1),!o.length){n.push(e);return}let r=e.slice(0,o[0].index).trim();r&&n.push(r);for(let s=0;s<o.length;s++){let c=o[s],l=e.slice(c.index+c[0].length,o[s+1]?.index).trim(),[i,...d]=l.split(/\s+·\s+/u);t.recommendations.push({percent:Number(c[1]),label:i,detail:d.join(" \xB7 ")})}}function bd(e,t,n){for(let a of e.split(/(?<=%)\s*,\s*/u).map(o=>o.trim()).filter(Boolean)){let o=fd.exec(a);o?t.items.push({label:o[1],percent:Number(o[2])}):/^\+\d+\s+more\b/iu.test(a)?t.more=a:n.push(a)}}function hd(e){if(typeof e!="string"||!e.trim())return null;let n=e.trim().replace(/^<local-command-stdout>([\s\S]*)<\/local-command-stdout>$/u,"$1").replace(/\x1b\[[0-9;]*m/gu,"").trim().replace(Ab,`
`).replace(Rb,`
`).replace(/\b(?=What['’]s contributing to your usage\?|Approximate\s*·|Top (?:skills|subagents|plugins|sessions):)/giu,`
`).split(/\r?\n/u).map(s=>s.trim()).filter(Boolean);if(!n.length||!(ud.test(n[0])||dd.test(n[0])||wa.test(n[0])))return null;let a={raw:e,headline:"",quota:[],notes:[],periods:[],unparsed:[]},o,r;for(let s of n){let c=dd.exec(s),l=Lb.exec(s),i=/^Top (skills|subagents|plugins|sessions):\s*(.*)$/iu.exec(s);if(c&&!o){let d=c[3].replace(/^\s*[·,;—-]?\s*/u,""),u=/^resets\b/iu.test(d)?d.replace(/^resets/iu,"Resets"):"";a.quota.push({label:c[1],percent:Number(c[2]),reset:u}),d&&!u&&a.unparsed.push(d)}else if(ud.test(s)&&!o&&!a.headline)a.headline=s;else if(wa.test(s)){let d=s.replace(wa,"").trim();d&&a.notes.push(d)}else if(/^Approximate\b/iu.test(s)&&!o)a.notes.push(s);else if(l){let d=l[2]??"",u=d.search(/(?:^|\s)\d+(?:\.\d+)?%\s+(?=[\p{L}/])/u);o={label:l[1],totals:(u<0?d:d.slice(0,u)).trim(),recommendations:[],tables:[]},a.periods.push(o),r=void 0,u>=0&&pd(d.slice(u).trim(),o,a.unparsed,!0)}else i&&o?(r={label:Bb[i[1].toLowerCase()],items:[]},o.tables.push(r),bd(i[2],r,a.unparsed)):o&&/^Top [^:]+:/iu.test(s)?(r=void 0,a.unparsed.push(s)):o&&r&&(fd.test(s)||/^\+\d+ more$/iu.test(s))?bd(s,r,a.unparsed):o&&/^\d+(?:\.\d+)?%\s/u.test(s)?pd(s,o,a.unparsed):!o&&/^resets\b/iu.test(s)&&a.quota.length&&!a.quota.at(-1).reset?a.quota.at(-1).reset=s:a.unparsed.push(s)}return a.quota.length||a.periods.length?a:null}var de=Re(Pe(),1);var vd=`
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
`;var we=Re(Pe(),1),en=new Intl.NumberFormat(void 0,{maximumFractionDigits:0}),Pb=new Intl.NumberFormat("en-US",{notation:"compact",maximumFractionDigits:1}),wd=new Intl.NumberFormat("en-US",{style:"currency",currency:"USD",maximumFractionDigits:6}),Mb=[["messages","Messages"],["sessions","Sessions"],["toolCalls","Tool calls"]],fo=[["inputTokens","Input"],["outputTokens","Output"],["cacheReadTokens","Cache read"],["cacheCreationTokens","Cache write"]],yd={missing:"\u8FD9\u53F0\u673A\u5668\u4E0A\u8FD8\u6CA1\u6709 Claude Code \u7684 Stats \u7F13\u5B58\u3002",unsupported:"\u5F53\u524D\u7248\u672C\u7684 Claude Code \u7EDF\u8BA1\u7F13\u5B58\u683C\u5F0F\u6682\u4E0D\u652F\u6301\u3002",empty:"Claude Code \u7684\u7EDF\u8BA1\u7F13\u5B58\u4E2D\u8FD8\u6CA1\u6709\u6D3B\u52A8\u8BB0\u5F55\u3002",unreadable:"\u6682\u65F6\u65E0\u6CD5\u8BFB\u53D6\u8FD9\u53F0\u673A\u5668\u4E0A\u7684 Claude Code \u7EDF\u8BA1\u3002"};function xa({title:e,rows:t,rowKey:n,rowLabel:a,columns:o}){let r=o.filter(([s])=>t.some(c=>Number.isFinite(c[s])));return!t.length||!r.length?null:(0,we.createElement)("section",{className:"gb-stats-table-section"},(0,we.createElement)("h4",null,e),(0,we.createElement)("div",{className:"gb-stats-table-scroll",role:"region","aria-label":e,tabIndex:0},(0,we.createElement)("table",{className:"gb-stats-table","aria-label":e,"data-stats-models":n==="name"||void 0},(0,we.createElement)("thead",null,(0,we.createElement)("tr",null,(0,we.createElement)("th",{scope:"col"},a),r.map(([s,c])=>(0,we.createElement)("th",{key:s,scope:"col"},c)))),(0,we.createElement)("tbody",null,t.map(s=>(0,we.createElement)("tr",{key:s[n]},(0,we.createElement)("th",{scope:"row"},s[n]),r.map(([c,l])=>(0,we.createElement)("td",{key:c,"data-label":l},Number.isFinite(s[c])?(c==="costUsd"?wd:en).format(s[c]):"\u2014"))))))))}function ka(e){let t=Math.floor(e/6e4);if(e<1e3)return e+" ms";if(t<1)return e/1e3+" s";let n=Math.floor(e/1e3)%60;return t<60?t+"m "+n+"s":Math.floor(t/60)+"h "+t%60+"m"}function xd({metrics:e}){let t=e.filter(([,n])=>n!=null);return t.length?(0,we.createElement)("dl",{className:"gb-stats-metrics"},t.map(([n,a])=>(0,we.createElement)("div",{key:n},(0,we.createElement)("dt",null,n),(0,we.createElement)("dd",null,a)))):null}function kd({session:e}){let t=[["API time",Number.isFinite(e.apiDurationMs)?ka(e.apiDurationMs):null],["Session time",Number.isFinite(e.durationMs)?ka(e.durationMs):null],["Lines added",Number.isFinite(e.linesAdded)?"+"+en.format(e.linesAdded):null],["Lines removed",Number.isFinite(e.linesRemoved)?"\u2212"+en.format(e.linesRemoved):null],["API-equivalent cost",Number.isFinite(e.totalCostUsd)?wd.format(e.totalCostUsd):null]];return(0,we.createElement)("details",{className:"gb-usage-session"},(0,we.createElement)("summary",null,"Session"),(0,we.createElement)(xd,{metrics:t}),(0,we.createElement)(xa,{title:"Model usage \xB7 this session",rows:e.models??[],rowKey:"name",rowLabel:"Model",columns:[...fo,["costUsd","USD"]]}))}function Db({data:e}){let[t,n]=(0,we.useState)(7),a=Date.parse(e.asOf+"T00:00:00Z")-(t-1)*864e5,o=new Date(a).toISOString().slice(0,10),r=e.daily.filter(i=>i.date<=e.asOf&&(t===0||i.date>=o)).sort((i,d)=>d.date.localeCompare(i.date)),c=e.models.length>0&&e.models.every(i=>fo.every(([d])=>Number.isFinite(i[d])))?e.models.reduce((i,d)=>fo.reduce((u,[m])=>u+d[m],i),0):null,l=[["Total tokens \xB7 incl. cache",Number.isSafeInteger(c)?(0,we.createElement)("abbr",{title:en.format(c)},Pb.format(c)):null],["Total sessions",Number.isFinite(e.totals.sessions)?en.format(e.totals.sessions):null],["Total messages",Number.isFinite(e.totals.messages)?en.format(e.totals.messages):null],["First session",e.firstSessionDate],["Longest session",[Number.isFinite(e.longest?.durationMs)?ka(e.longest.durationMs):"",Number.isFinite(e.longest?.messages)?en.format(e.longest.messages)+" messages":""].filter(Boolean).join(" \xB7 ")||null]];return(0,we.createElement)("div",{className:"gb-stats-content"},(0,we.createElement)("p",{className:"gb-usage-note"},"\u672C\u673A Claude Code \u7F13\u5B58 \xB7 \u7EDF\u8BA1\u622A\u81F3 ",(0,we.createElement)("time",{dateTime:e.asOf},e.asOf)),(0,we.createElement)(xd,{metrics:l}),e.daily.length>0&&(0,we.createElement)("div",{className:"gb-stats-activity"},(0,we.createElement)("div",{role:"group","aria-label":"Daily activity period",className:"gb-usage-periods"},[[7,"Last 7d"],[30,"Last 30d"],[0,"All time"]].map(([i,d])=>(0,we.createElement)("button",{type:"button",key:i,"aria-pressed":i===t,onClick:()=>n(i)},d))),r.length?(0,we.createElement)(xa,{title:"Daily activity",rows:r,rowKey:"date",rowLabel:"Date",columns:Mb}):(0,we.createElement)("p",{className:"gb-usage-note"},"\u6240\u9009\u65F6\u6BB5\u6CA1\u6709\u8BB0\u5F55\u3002")),(0,we.createElement)(xa,{title:"Model tokens \xB7 all time",rows:e.models,rowKey:"name",rowLabel:"Model",columns:fo}))}function Sd({loadStats:e}){let t=(0,we.useRef)(e);t.current=e;let[n,a]=(0,we.useState)(null),[o,r]=(0,we.useState)(0);return(0,we.useEffect)(()=>{let s=!0;return a(null),Promise.resolve().then(()=>t.current()).then(c=>{s&&a(c??{available:!1,reason:"unreadable"})},()=>{s&&a({available:!1,reason:"unreadable"})}),()=>{s=!1}},[o]),n?n.available?(0,we.createElement)(Db,{data:n}):(0,we.createElement)("div",{className:"gb-stats-error",role:"status"},(0,we.createElement)("p",{className:"gb-usage-note"},yd[n.reason]??yd.unreadable),(0,we.createElement)("button",{type:"button",onClick:()=>r(s=>s+1)},"\u91CD\u65B0\u8BFB\u53D6")):(0,we.createElement)("p",{className:"gb-usage-note",role:"status"},"\u6B63\u5728\u8BFB\u53D6\u672C\u673A\u6D3B\u52A8\u7EDF\u8BA1\u2026")}function _b({label:e,percent:t,reset:n}){return(0,de.createElement)("div",{className:"gb-usage-quota"},(0,de.createElement)("div",{className:"gb-usage-limit"},(0,de.createElement)("strong",null,e),(0,de.createElement)("span",{className:"gb-usage-value"},`${t}% used`)),(0,de.createElement)("meter",{min:0,max:100,value:t,"aria-label":e,"aria-valuetext":`${t}% used`,style:{"--cu-used":Math.max(0,Math.min(100,t))+"%"}}),n&&(0,de.createElement)("div",{className:"gb-usage-reset"},n))}function jb({label:e,items:t,more:n}){return(0,de.createElement)("table",{className:"gb-usage-table","aria-label":e},(0,de.createElement)("thead",null,(0,de.createElement)("tr",null,(0,de.createElement)("th",{scope:"col"},e),(0,de.createElement)("th",{scope:"col"},"% of usage"))),(0,de.createElement)("tbody",null,...t.map((a,o)=>(0,de.createElement)("tr",{key:o},(0,de.createElement)("td",null,a.label),(0,de.createElement)("td",null,`${a.percent}%`))),n&&(0,de.createElement)("tr",null,(0,de.createElement)("td",{colSpan:2,className:"gb-usage-more"},n))))}function Nd({id:e,title:t,labels:n,active:a,onSelect:o,className:r}){function s(c,l){let i;if(c.key==="ArrowLeft")i=(l-1+n.length)%n.length;else if(c.key==="ArrowRight")i=(l+1)%n.length;else if(c.key==="Home")i=0;else if(c.key==="End")i=n.length-1;else return;c.preventDefault(),c.stopPropagation(),o(i),c.currentTarget.parentElement.querySelectorAll('[role="tab"]')[i].focus()}return(0,de.createElement)("div",{className:r,role:"tablist","aria-label":t},n.map((c,l)=>(0,de.createElement)("button",{type:"button",role:"tab",key:c,id:e+"-tab-"+l,"aria-selected":l===a,"aria-controls":e+"-panel-"+l,tabIndex:l===a?0:-1,onClick:()=>o(l),onKeyDown:i=>s(i,l)},c)))}function zb({periods:e,notes:t}){let n=(0,de.useId)(),[a,o]=(0,de.useState)(0),r=Math.min(a,e.length-1),s=e[r];return(0,de.createElement)("section",{className:"gb-usage-breakdown","aria-labelledby":n+"-heading"},(0,de.createElement)("h4",{id:n+"-heading"},"What's contributing to your usage?"),t.map((c,l)=>(0,de.createElement)("p",{className:"gb-usage-note",key:l},c)),(0,de.createElement)(Nd,{id:n,title:"Usage period",labels:e.map(c=>c.label),active:r,onSelect:o,className:"gb-usage-periods"}),e.map((c,l)=>(0,de.createElement)("div",{role:"tabpanel",key:c.label,id:n+"-panel-"+l,"aria-labelledby":n+"-tab-"+l,className:"gb-usage-period",hidden:l!==r,tabIndex:0},l===r&&[s.totals&&(0,de.createElement)("p",{className:"gb-usage-totals",key:"totals"},s.totals),s.recommendations.length>0&&(0,de.createElement)("ul",{className:"gb-usage-advice",key:"advice"},s.recommendations.map((i,d)=>(0,de.createElement)("li",{key:d},(0,de.createElement)("span",{className:"gb-usage-share"},`${i.percent}%`),(0,de.createElement)("span",null,i.label,i.detail&&(0,de.createElement)("span",{className:"gb-usage-detail"}," \xB7 ",i.detail))))),...s.tables.map((i,d)=>(0,de.createElement)(jb,{key:"table-"+d,...i}))])))}function $b({usage:e,sessionUsage:t}){return(0,de.createElement)("div",null,e.headline&&(0,de.createElement)("p",{className:"gb-usage-note"},e.headline),e.quota.length>0&&(0,de.createElement)("div",{className:"gb-usage-quotas"},e.quota.map((n,a)=>(0,de.createElement)(_b,{...n,key:a}))),e.periods.length>0?(0,de.createElement)(zb,{periods:e.periods,notes:e.notes}):e.notes.map((n,a)=>(0,de.createElement)("p",{className:"gb-usage-note",key:a},n)),t&&(0,de.createElement)(kd,{session:t}),(0,de.createElement)("details",{className:"gb-usage-source"},(0,de.createElement)("summary",null,"\u67E5\u770B CLI \u539F\u6587"),(0,de.createElement)("pre",null,e.raw)))}function Cd({usage:e,loadStats:t,initialTab:n="usage",sessionUsage:a,rawOutput:o,elementRef:r}){let s=(0,de.useId)(),[c,l]=(0,de.useState)(n),i=[...e||o?["Usage"]:[],...t?["Stats"]:[]],d=Math.max(0,i.findIndex(u=>u.toLowerCase()===c));return i.length?(0,de.createElement)("section",{ref:r,className:"gb-claude-usage","aria-label":"Claude Code "+i[d],"data-native-command":n==="stats"?"claude-stats":"claude-usage"},(0,de.createElement)("style",null,vd),i.length>1?(0,de.createElement)(Nd,{id:s,title:"Claude Code reports",labels:i,active:d,onSelect:u=>l(i[u].toLowerCase()),className:"gb-usage-nav"}):(0,de.createElement)("header",{className:"gb-usage-heading"},(0,de.createElement)("h3",null,i[0])),i.map((u,m)=>(0,de.createElement)("div",{hidden:m!==d,key:u,...i.length>1?{role:"tabpanel",id:s+"-panel-"+m,"aria-labelledby":s+"-tab-"+m}:{}},d===m&&(u==="Stats"?(0,de.createElement)(Sd,{loadStats:t}):e?(0,de.createElement)($b,{usage:e,sessionUsage:a}):(0,de.createElement)("pre",{className:"gb-usage-verbatim"},o))))):null}var Ub={code:{copyLabel:"\u590D\u5236",copiedLabel:"\u5DF2\u590D\u5236"},footnotes:"\u811A\u6CE8"},Fb=`
.gb-cli-report{box-sizing:border-box;width:100%;min-width:0;padding:14px 16px;border:.5px solid var(--bt-line-2,#85859055);border-radius:12px;background:var(--bt-tag-bg,transparent);color:inherit;overflow-wrap:anywhere}
.gb-cli-report header{font:600 13px/1.5 ui-monospace,monospace;margin-bottom:8px}
.gb-cli-report pre{white-space:pre-wrap;font:13px/1.55 ui-monospace,monospace;overflow-wrap:anywhere;max-width:100%;margin:0}
.gb-cli-report [data-markdown-variant]{max-width:100%;overflow:auto}
.gb-cli-report table{font-variant-numeric:tabular-nums}
.gb-cli-report details{font-size:12px;margin-top:12px}
.gb-cli-report summary{cursor:pointer}
`;function qb(e,t,n,a,o){let r=(0,dt.useRef)(t);r.current=t;let[s,c]=(0,dt.useState)(null),l=a&&e===void 0&&!!t&&!!n;return(0,dt.useEffect)(()=>{if(!l)return;let i=!0,d=()=>r.current().then(m=>{i&&c({key:n,value:m})}).catch(()=>{}),u;return o.current&&globalThis.IntersectionObserver?(u=new IntersectionObserver(m=>{!i||!m.some(g=>g.isIntersecting)||(u.disconnect(),d())}),u.observe(o.current)):d(),()=>{i=!1,u?.disconnect()}},[n,l,o]),e===void 0&&s&&s.key===n?s.value:e}function Td({agent:e,command:t,text:n,loadStats:a,sessionUsage:o,loadSession:r,receiptKey:s}){let c=(0,dt.useRef)(null),l=ya(t),i=(0,dt.useMemo)(()=>["usage","stats","cost"].includes(l)&&hd(n),[l,n]),d=qb(o,r,s,!!i,c);if(!go(e,t))return null;if(i||l==="stats"&&a)return(0,dt.createElement)(Cd,{usage:i,loadStats:a,sessionUsage:d,rawOutput:n,elementRef:c,initialTab:l==="stats"?"stats":"usage"});let u=l==="context"&&/^#{1,3}\s/mu.test(n);return(0,dt.createElement)("section",{className:"gb-cli-report","data-native-command":"claude-"+l,"aria-label":"Claude Code /"+l},(0,dt.createElement)("style",null,Fb),(0,dt.createElement)("header",null,"Claude Code /"+l),u?(0,dt.createElement)(ar,{text:n,labels:Ub,variant:"compact"}):(0,dt.createElement)("pre",null,n),u&&(0,dt.createElement)("details",null,(0,dt.createElement)("summary",null,"\u67E5\u770B\u539F\u59CB\u8F93\u51FA"),(0,dt.createElement)("pre",null,n)))}var ot=Re(Pe(),1);function Ed({initial:e,submit:t,close:n}){let[a,o]=(0,ot.useState)(e?.name??""),[r,s]=(0,ot.useState)(e?.command??""),[c,l]=(0,ot.useState)((e?.args??[]).join(" ")),[i,d]=(0,ot.useState)(""),u=()=>{let m={name:a,command:r,args:c.split(/\s+/).filter(Boolean)};t(m).then(()=>n()).catch(g=>d(g?.message??String(g)))};return(0,ot.createElement)("div",{className:"bt-set-form"},(0,ot.createElement)("label",{className:"bt-set-field"},(0,ot.createElement)("span",null,v("Name")),(0,ot.createElement)("input",{className:"bt-input",value:a,autoFocus:!0,onChange:m=>o(m.target.value)})),(0,ot.createElement)("div",{className:"bt-set-form-row"},(0,ot.createElement)("label",{className:"bt-set-field"},(0,ot.createElement)("span",null,v("Command")),(0,ot.createElement)("input",{className:"bt-input bt-la-code-input",value:r,placeholder:"my-agent",spellCheck:!1,onChange:m=>s(m.target.value)})),(0,ot.createElement)("label",{className:"bt-set-field"},(0,ot.createElement)("span",null,v("Arguments")),(0,ot.createElement)("input",{className:"bt-input bt-la-code-input",value:c,placeholder:"acp",spellCheck:!1,onChange:m=>l(m.target.value)}))),i?(0,ot.createElement)("div",{className:"bt-error",role:"alert"},i):null,(0,ot.createElement)("div",{className:"bt-set-actions bt-set-form-foot"},(0,ot.createElement)("button",{type:"button",className:"bt-soft bt-soft-sm",onClick:n},v("Cancel")),(0,ot.createElement)("button",{type:"button",className:"bt-send bt-soft-sm",onClick:u},v("Save"))))}var Ae=Re(Pe(),1);var Wb=["antigravity","claude","codex"],fn="godbot:sandbox-settings-changed";function Gb(e){let[t,n]=(0,Ae.useState)(null),[a,o]=(0,Ae.useState)("");return(0,Ae.useEffect)(()=>{let r=0;async function s(){let c=++r;try{let l=await e.dispatch({action:"provider-accounts"});c===r&&(n(l),o(""))}catch(l){c===r&&o(l.message)}}return s(),window.addEventListener(fn,s),()=>{r++,window.removeEventListener(fn,s)}},[e]),{catalog:t,error:a}}function Sa(e,t){return e?.providers.find(n=>n.kind===t)}function Vb(e,t,n){return Sa(e,t)?.accounts.find(a=>a.id===n&&a.available)?.workspaces??[]}function Hb({catalog:e,kind:t,accountId:n,onAccount:a,cwd:o,onCwd:r,disabled:s,requireChoice:c=!1}){if(!e?.enabled&&!n)return null;let l=Sa(e,t);if(!l&&!n)return null;let i=l?.accounts.filter(g=>!g.removed&&g.available||g.id===n)??[],d=i.find(g=>g.id===n),u=d?.workspaces??[];function m(g){let b=g.target.value;a(b);let h=i.find(f=>f.id===b)?.workspaces??[];b&&!h.some(f=>f.hostPath===o)&&r(h[0]?.hostPath??"")}return(0,Ae.createElement)("div",{className:"gb-sandbox-fields"},(0,Ae.createElement)("label",{className:"gb-field"},(0,Ae.createElement)("span",null,"\u8FD0\u884C\u8D26\u53F7"),(0,Ae.createElement)("select",{name:"accountProfileId",value:c?"__choose__":n,onChange:m,disabled:s},c&&(0,Ae.createElement)("option",{value:"__choose__",disabled:!0},"\u8BF7\u9009\u62E9\u8FD0\u884C\u8D26\u53F7"),!i.some(g=>g.id===null)&&(0,Ae.createElement)("option",{value:""},"\u672C\u673A\u9ED8\u8BA4"),n&&!d&&(0,Ae.createElement)("option",{value:n},n+"\uFF08\u5F53\u524D\u4E0D\u53EF\u7528\uFF09"),i.map(g=>(0,Ae.createElement)("option",{key:g.id??"local",value:g.id??"",disabled:!g.available},(g.name||(g.local?"\u672C\u673A\u9ED8\u8BA4":g.slotName))+(g.removed?"\uFF08\u5DF2\u79FB\u51FA\uFF09":g.id===l.defaultAccountId?"\uFF08\u9996\u9009\uFF09":""))))),n&&(0,Ae.createElement)("label",{className:"gb-field"},(0,Ae.createElement)("span",null,"\u5BBF\u4E3B\u5171\u4EAB\u76EE\u5F55"),(0,Ae.createElement)("select",{name:"sandboxCwd",value:o,onChange:g=>r(g.target.value),disabled:s||!d?.available},!u.some(g=>g.hostPath===o)&&(0,Ae.createElement)("option",{value:o},o||"\u8BF7\u9009\u62E9\u76EE\u5F55"),u.map(g=>(0,Ae.createElement)("option",{key:g.hostPath,value:g.hostPath},g.hostPath+(g.readOnly?"\uFF08\u53EA\u8BFB\uFF09":"\uFF08\u8BFB\u5199\uFF09"))))),n&&!e?.enabled&&(0,Ae.createElement)("p",{role:"status"},"\u8BF7\u5728\u8BBE\u7F6E \u2192 \u6C99\u7BB1\u542F\u7528\u591A\u8D26\u53F7\u540E\u4F7F\u7528\u6B64\u8D26\u53F7\u3002"))}function Id({client:e,subject:t,kind:n,fullTeam:a=!1,disabled:o,onSave:r}){let{catalog:s,error:c}=Gb(e),l=t.accountProfileId||"",i=(a?t.workDir:t.cwd)||"",[d,u]=(0,Ae.useState)(l),[m,g]=(0,Ae.useState)(i),[b,h]=(0,Ae.useState)(n??""),[f,y]=(0,Ae.useState)(!1),[x,k]=(0,Ae.useState)(!1),[I,N]=(0,Ae.useState)("");if((0,Ae.useEffect)(()=>{u(l),g(i),h(n??""),k(!1),N("")},[t.id,l,i,n]),!s?.enabled&&!l)return c?(0,Ae.createElement)("p",{role:"alert",className:"gb-error"},c):null;let B=d!==l||!!(d&&m!==i)||!!(b&&b!==n);function A(z){let W=z.target.value,oe=Sa(s,W),ne=W===n?l:oe?.defaultAccountId??"";k(W!==n&&oe?.defaultAvailable===!1),h(W),u(ne),g(W===n?i:Vb(s,W,ne)[0]?.hostPath||"")}async function $(){y(!0),N("");try{await r({accountProfileId:d||null,...d&&m?{cwd:m}:{},...a&&b?{kind:b}:{}})}catch(z){N(z.message)}finally{y(!1)}}return(0,Ae.createElement)("section",{className:"gb-sandbox-binding","aria-label":"\u8FD0\u884C\u73AF\u5883"},(0,Ae.createElement)("h3",null,"\u8FD0\u884C\u73AF\u5883"),a&&(0,Ae.createElement)("label",{className:"gb-field"},(0,Ae.createElement)("span",null,"\u63D0\u4F9B\u5546"),(0,Ae.createElement)("select",{value:b,onChange:A,disabled:o||f},!n&&(0,Ae.createElement)("option",{value:""},"\u9009\u62E9\u63D0\u4F9B\u5546"),Wb.map(z=>(0,Ae.createElement)("option",{key:z,value:z},Nr[z]||z)))),(0,Ae.createElement)(Hb,{catalog:s,kind:b,accountId:d,requireChoice:x,onAccount:z=>{u(z),k(!1)},cwd:m,onCwd:g,disabled:o||f}),(c||I)&&(0,Ae.createElement)("p",{role:"alert",className:"gb-error"},c||I),B&&(0,Ae.createElement)("button",{type:"button",className:"bt-soft gb-setting-save",onClick:$,disabled:o||f||x||!!d&&(!s?.enabled||!m)},f?"\u6B63\u5728\u5207\u6362\u2026":t.nativeId||a?"\u5207\u6362\u8FD0\u884C\u73AF\u5883\u5E76\u5F00\u59CB\u65B0\u4F1A\u8BDD":"\u5E94\u7528\u8FD0\u884C\u73AF\u5883"))}var q=Re(Pe(),1);var hn=`.gb-providers{display:grid;gap:18px;min-width:0;color:var(--bt-ink)}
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
`;var Jb={runtime:"Preparing Lima\u2026",vm:"Starting Ubuntu\u2026",keyring:"Preparing the Antigravity keyring\u2026",cli:"Installing the provider CLI\u2026",checking:"Verifying the sandbox and shared folder\u2026",registering:"Saving the sandbox account\u2026"},ho={pending:"Provisioning sandbox",starting:"Starting sandbox",running:"Sandbox running",stopping:"Stopping sandbox",stopped:"Sandbox stopped",deleting:"Deleting sandbox",failed:"Sandbox operation failed",missing:"Sandbox VM missing",unknown:"Sandbox state unavailable",external:"Externally managed"},Yb={start:"Start sandbox",stop:"Stop sandbox",retry:"Retry creation",delete:"Delete sandbox"},Rd=new Set(["pending","starting","stopping","deleting"]),vo={unsupported:"Automatic sandbox creation is available on macOS 14 or later and on x86-64 or ARM64 Linux hosts.","linux-root":"Run the Godbot host as a regular Linux user to create sandboxes.","linux-tools":"Install QEMU, its EFI firmware, OpenSSH, curl, and tar on the Linux host.","linux-kvm":"Give the Linux user running Godbot access to /dev/kvm, then restart the host.","mac-vz":"This Mac host must support hardware virtualization to use Lima.","lima-home":"The host could not resolve the home folder used for sandbox instances.","lima-missing":"No trusted Lima runtime was found for sandbox inspection.","lima-lifecycle-unavailable":"Eligible registered Lima sandboxes can be stopped. Compatible stopped instances can also start on Apple Silicon. Automatic creation is unavailable.","lima-registration":"Godbot could not verify this sandbox registration against its management directory.","lima-backend":"The sandbox virtualization backend or registered filesystem does not match this host.","lima-status":"Godbot could not read the current sandbox state from Lima."};function Qb(e){let[t,n]=(0,q.useState)(null),[a,o]=(0,q.useState)(""),[r,s]=(0,q.useState)(""),[c,l]=(0,q.useState)(!1),[i,d]=(0,q.useState)(0),u=(0,q.useRef)(!1);(0,q.useEffect)(()=>{if(c)return;let b=!0,h=!1,f,y=async()=>{if(clearTimeout(f),!b||h||u.current||document.hidden)return;h=!0;let x=5e3;try{let k=await e.dispatch({action:"sandbox-setup"});if(!b||u.current)return;n(k),o(""),k.sandboxes.some(I=>Rd.has(I.status.state))&&(x=1200)}catch(k){b&&!u.current&&o(k.message)}finally{h=!1,b&&!document.hidden&&(f=setTimeout(y,x))}};return document.addEventListener("visibilitychange",y),y(),()=>{b=!1,clearTimeout(f),document.removeEventListener("visibilitychange",y)}},[e,i,c]);let m=t?.accounts.map(b=>b.id).join(",");(0,q.useEffect)(()=>{m!==void 0&&window.dispatchEvent(new Event(fn))},[m]);async function g(b,h){if(!u.current){u.current=!0,l(!0),s("");try{let f=await e.dispatch({action:b,...h});return b==="sandbox-settings-set"&&n(y=>({...y,...f})),f}catch(f){s(f.message)}finally{u.current=!1,l(!1),d(f=>f+1)}}}return{view:t,saving:c,problem:r||a,change:g,refresh:()=>d(b=>b+1),clearError:()=>s("")}}var jt=(e,t,n={})=>(0,q.createElement)("button",{type:"button",className:"bt-soft bt-soft-sm",onClick:t,...n},v(e)),Ad=e=>(0,q.createElement)("button",{type:"button",className:"gb-pr-back",onClick:e},(0,q.createElement)(dr),v("Back to sandboxes")),Xb=e=>v(ho[e.state]??ho.unknown),Ld=e=>(0,q.createElement)("span",{className:"gb-sandbox-status","data-state":e.state},Xb(e)),Na=(e,t)=>e.kinds.map(n=>t[n]?.name??n).join(" \xB7 ");function Zb({rows:e,byKind:t,inspect:n}){let[a,o]=(0,q.useState)(""),[r,s]=(0,q.useState)(""),c=a.trim().toLowerCase(),l=e.filter(i=>(!r||i.status.state===r)&&(!c||[i.name,i.id,Na(i,t),...i.workspaces.map(d=>d.hostPath)].some(d=>d.toLowerCase().includes(c))));return(0,q.createElement)("section",{className:"gb-pr-section","aria-label":v("Sandbox instances")},e.length?(0,q.createElement)("div",{className:"gb-pr-toolbar"},(0,q.createElement)("input",{type:"search",className:"bt-input",placeholder:v("Search sandboxes"),"aria-label":v("Search sandboxes"),value:a,onChange:i=>o(i.target.value)}),(0,q.createElement)("select",{className:"bt-input",value:r,"aria-label":v("Filter by state"),onChange:i=>s(i.target.value)},(0,q.createElement)("option",{value:""},v("All sandbox states")),Object.entries(ho).map(([i,d])=>(0,q.createElement)("option",{key:i,value:i},v(d))))):null,l.length?(0,q.createElement)("ul",{className:"bt-set-card gb-pr-list"},l.map(i=>(0,q.createElement)("li",{key:i.id,"data-sandbox-id":i.id},(0,q.createElement)("button",{type:"button",className:"gb-pr-row gb-sandbox-row",onClick:()=>n(i.id)},(0,q.createElement)("span",{className:"gb-pr-copy"},(0,q.createElement)("strong",null,i.name),(0,q.createElement)("small",null,Na(i,t)),i.workspaces[0]?(0,q.createElement)("small",{className:"gb-pr-subtitle",title:i.workspaces[0].hostPath},i.workspaces[0].hostPath):null),Ld(i.status))))):(0,q.createElement)("p",{className:"bt-set-card gb-pr-box gb-pr-muted"},v(e.length?"No matching sandboxes.":"No sandboxes registered yet.")))}function eg({initialKind:e,byKind:t,actions:n,run:a,locked:o,create:r}){let[s,c]=(0,q.useState)(e||""),[l,i]=(0,q.useState)(""),[d,u]=(0,q.useState)(""),m=(0,q.useRef)();return(0,q.createElement)("form",{className:"bt-set-card gb-pr-box gb-sandbox-create",onSubmit:b=>{b.preventDefault();let h=JSON.stringify([s,l,d]);m.current?.key!==h&&(m.current={key:h,id:crypto.randomUUID()}),r({kind:s,folder:l,name:d,requestId:m.current.id})}},(0,q.createElement)("h3",null,v("Create a sandbox")),(0,q.createElement)("label",{className:"gb-pr-copy"},v("Sandbox name"),(0,q.createElement)("input",{className:"bt-input",value:d,maxLength:100,placeholder:v("Optional sandbox name"),disabled:o,onChange:b=>u(b.target.value)})),(0,q.createElement)("label",{className:"gb-pr-copy"},v("Provider"),(0,q.createElement)("select",{className:"bt-input",name:"sandboxProvider",value:s,disabled:o,onChange:b=>c(b.target.value)},(0,q.createElement)("option",{value:"",disabled:!0},v("Choose a sandbox provider")),Object.entries(t).map(([b,h])=>(0,q.createElement)("option",{key:b,value:b},h.name)))),(0,q.createElement)("div",{className:"gb-pr-copy"},v("Shared project folder"),(0,q.createElement)(xi,{value:l,actions:n,run:a,onPick:i,wide:!0,disabled:o,fallbackLabel:v("New sandbox workspace")}),l?(0,q.createElement)("small",null,v("The sandbox can read and write the selected folder.")):null),(0,q.createElement)("p",{className:"gb-pr-muted"},v("The first setup downloads Lima, Ubuntu, and the selected CLI. This can take several minutes.")),(0,q.createElement)("div",{className:"gb-pr-actions"},(0,q.createElement)("button",{type:"submit",className:"bt-send bt-soft-sm",disabled:o||!s},v("Create automatically"))))}function tg({row:e,byKind:t,enabled:n,locked:a,openProvider:o,manage:r}){let{status:s}=e,c=s.message||(s.reason==="interrupted"?v("The host stopped during this operation."):vo[s.reason]?v(vo[s.reason]):Rd.has(s.state)&&s.phase?v(Jb[s.phase]??ho[s.state]):null),l=[["Sandbox ID",e.id],["Provider",Na(e,t)],...e.createdAt?[["Sandbox created at",new Date(e.createdAt).toLocaleString()]]:[],...s.updatedAt?[["Last sandbox operation",new Date(s.updatedAt).toLocaleString()]]:[],...e.bindings?[["Bound Bots",String(e.bindings)]]:[]];return(0,q.createElement)("section",{className:"bt-set-card gb-pr-box","data-sandbox-id":e.id},(0,q.createElement)("div",{className:"gb-pr-heading"},(0,q.createElement)("h3",null,e.name),Ld(s)),c?(0,q.createElement)("p",{className:s.state==="failed"?"bt-danger":"gb-pr-muted",role:s.state==="failed"?"alert":"status"},c):null,(0,q.createElement)("dl",{className:"gb-sandbox-fields"},l.map(([i,d])=>(0,q.createElement)(q.Fragment,{key:i},(0,q.createElement)("dt",null,v(i)),(0,q.createElement)("dd",null,d)))),e.workspaces.map(i=>(0,q.createElement)("div",{key:i.hostPath,className:"gb-pr-copy"},(0,q.createElement)("small",null,v("Shared project folder")," \xB7 ",v(i.readOnly?"Read-only folder":"Read and write")),(0,q.createElement)("code",{className:"gb-pr-path"},i.hostPath))),e.active?(0,q.createElement)("p",{className:"gb-pr-muted"},v("This sandbox is in use.")):null,e.stoppedByUser?(0,q.createElement)("p",{className:"gb-pr-muted"},v("Start this sandbox to use its accounts again.")):null,e.attachmentPending?(0,q.createElement)("p",{className:"gb-pr-muted"},v("Add this sandbox in the provider account list.")):null,e.managed?null:(0,q.createElement)("p",{className:"gb-pr-muted"},v("Use the original runtime to manage this registered sandbox.")),(0,q.createElement)("div",{className:"gb-pr-actions"},e.actions.map(i=>jt(Yb[i],()=>r(i),{key:i,disabled:a,...i==="delete"?{className:"bt-soft bt-soft-sm bt-danger"}:{}})),n&&e.registered?e.kinds.map(i=>t[i]&&jt(e.kinds.length===1?"Open provider accounts":t[i].name,()=>o(t[i].route),{key:i})):null))}function Od({client:e,builtins:t,actions:n,initialRoute:a,initialInstance:o,readOnly:r,run:s}){let c=Object.fromEntries(t.filter(oe=>Object.hasOwn(Jn,oe.route)).map(oe=>[Jn[oe.route],oe])),l=Jn[a],[i,d]=(0,q.useState)(o?"detail":l&&!r?"create":"list"),u=o??"",[m,g]=(0,q.useState)(!1),{view:b,saving:h,problem:f,change:y,refresh:x,clearError:k}=Qb(e),I=b?.sandboxes.find(oe=>oe.id===u),N=r||h,B=(oe,ne="")=>{if(oe==="detail")return n.openSettings("sandboxes",{instance:ne});if(i==="detail")return n.openSettings("sandboxes");k(),d(oe)},A=oe=>n.openSettings("local-agents",oe),$=v("Enable sandbox accounts"),z=async oe=>{let ne=await y("sandbox-create",oe);ne&&B("detail",ne.id)},W=async oe=>{if(oe==="delete"&&!m){g(!0);return}let ne=await y("sandbox-manage",{id:u,operation:oe,confirmed:m});oe==="delete"&&ne&&(g(!1),B("list"))};return(0,q.createElement)("div",{className:"gb-providers","data-godbot-sandbox-setup":!0},(0,q.createElement)("style",null,hn),f?(0,q.createElement)("div",{className:"bt-error",role:"alert"},f):null,b?(0,q.createElement)(q.Fragment,null,(0,q.createElement)("div",{className:"bt-set-card gb-pr-toggle"},(0,q.createElement)("span",{className:"gb-pr-copy"},(0,q.createElement)("strong",null,$),(0,q.createElement)("small",null,v("Run each isolated account in its own environment."))),(0,q.createElement)(cn,{on:b.enabled,label:$,disabled:N||b.creating,onChange:oe=>y("sandbox-settings-set",{enabled:oe})})),b.registryIssue?(0,q.createElement)("p",{className:"bt-error",role:"alert"},v("Check the sandbox account registry on the host.")):null,b.issue&&b.enabled?(0,q.createElement)("div",{className:"bt-set-card gb-pr-box gb-pr-muted"},(0,q.createElement)("p",null,v(vo[b.issue]??vo.unsupported)),b.issue==="linux-tools"?(0,q.createElement)("a",{href:"https://lima-vm.io/docs/config/vmtype/qemu/",target:"_blank",rel:"noreferrer"},v("Linux QEMU setup")):null,jt("Refresh",x)):null,i==="create"&&b.enabled&&b.available?(0,q.createElement)(q.Fragment,null,Ad(()=>B("list")),(0,q.createElement)(eg,{initialKind:l,byKind:c,actions:n,run:s,locked:N||b.creating||b.registryIssue,create:z})):i==="detail"?(0,q.createElement)(q.Fragment,null,Ad(()=>B("list")),I?(0,q.createElement)(tg,{row:I,byKind:c,enabled:b.enabled,locked:N,openProvider:A,manage:W}):(0,q.createElement)("p",{className:"gb-pr-muted",role:"status"},v("This sandbox is unavailable."))):(0,q.createElement)(q.Fragment,null,(0,q.createElement)("div",{className:"gb-pr-heading"},(0,q.createElement)("h3",null,v("Sandbox instances")),(0,q.createElement)("div",{className:"gb-pr-actions"},jt("Refresh",x,{disabled:h}),b.enabled&&b.available&&!r?jt("Create a sandbox",()=>B("create"),{className:"bt-send bt-soft-sm",disabled:b.creating||b.registryIssue||h}):null)),(0,q.createElement)(Zb,{rows:b.sandboxes,byKind:c,inspect:oe=>B("detail",oe)}))):(0,q.createElement)(q.Fragment,null,(0,q.createElement)("p",{className:"gb-pr-muted",role:"status"},v("Loading sandboxes\u2026")),f?jt("Refresh",x):null),a?(0,q.createElement)("div",{className:"gb-pr-actions"},jt("Back to provider accounts",()=>A(a))):null,m&&I?(0,q.createElement)(Ft,{title:v("Delete sandbox"),closeLabel:v("Close"),close:()=>g(!1)},(0,q.createElement)("div",{className:"gb-pr-box"},(0,q.createElement)("p",null,I.name),(0,q.createElement)("p",null,v("Deleting removes the virtual machine and its sign-in data. Shared project files are kept.")),f?(0,q.createElement)("p",{role:"alert",className:"bt-danger"},f):null,(0,q.createElement)("div",{className:"gb-pr-actions"},jt("Cancel",()=>g(!1)),jt("Delete sandbox",()=>{W("delete")},{disabled:N,className:"bt-soft bt-soft-sm bt-danger"})))):null)}var R=Re(Pe(),1);var L=Re(Pe(),1);var Bd={today:"\u4ECA\u65E5\uFF08UTC\uFF09",week:"\u8FD1 7 \u5929",month:"\u672C\u6708\uFF08UTC\uFF09"};function Pd(e,t){let n=t===null?"host":"sandbox";return e?.accounts?.find(a=>a.attribution===n&&a.accountId===t)}function zt(e){return!Number.isFinite(e)||e<0?"\u2014":new Intl.NumberFormat("zh-CN").format(e)}function Md(e){if(typeof e.usedPercent=="number"&&Number.isFinite(e.usedPercent)&&e.usedPercent>=0&&e.usedPercent<=100)return{value:e.usedPercent,label:"\u5DF2\u7528"};if(typeof e.remainingPercent=="number"&&Number.isFinite(e.remainingPercent)&&e.remainingPercent>=0&&e.remainingPercent<=100)return{value:e.remainingPercent,label:"\u5269\u4F59"}}function Dd(e,t){let n=t.label||t.id;if(e==="antigravity-statusline"){let o=/^(gemini|3p)-(5h|weekly)$/u.exec(t.id);if(o)return(o[1]==="gemini"?"Gemini":"\u7B2C\u4E09\u65B9\u6A21\u578B")+" \xB7 "+(o[2]==="5h"?"5 \u5C0F\u65F6":"7 \u5929")}let a=t.windowMinutes;if(e==="codex-app-server"&&Number.isSafeInteger(a)&&a>0){let o=a%1440===0?a/1440+" \u5929":a%60===0?a/60+" \u5C0F\u65F6":a+" \u5206\u949F";return n.replace(/ · (?:主要|次要)窗口$/u,"")+" \xB7 "+o}return n}function vn(e){if(!e)return"";let t=new Date(e);return Number.isNaN(t.getTime())?"":t.toLocaleString(void 0,{month:"short",day:"numeric",hour:"2-digit",minute:"2-digit"})}function _d(e=[],t="week"){let n=a=>!!(a.periods?.[t]?.reports||a.periods?.[t]?.unreported);return e.toSorted((a,o)=>Number(n(o))-Number(n(a))||(o.periods?.[t]?.tokens??0)-(a.periods?.[t]?.tokens??0)||+!!o.available-+!!a.available||a.name.localeCompare(o.name,"en")||a.route.localeCompare(o.route,"en"))}function Ca(e,t){return e==null?t?t+"\uFF08\u672C\u673A\uFF09":"\u672C\u673A\u8D26\u53F7":"\u6C99\u7BB1\u8D26\u53F7 \xB7 "+(t||e)}var jd=e=>!!(e?.reports||e?.unreported),zd=(e,t)=>(t.totals.tokens??0)-(e.totals.tokens??0)||(t.totals.unreported??0)-(e.totals.unreported??0)||e.key.localeCompare(t.key,"en");function $d(e,t){let n=[];for(let a of e?.providers??[])for(let o of a.accounts??[]){let r=o.periods?.[t];if(!jd(r))continue;let s=o.attribution==="sandbox"?o.accountId:null;n.push({key:a.route+`
`+(s??""),route:a.route,name:a.name??a.route,account:Ca(s,o.name),totals:r})}return n.sort(zd)}function Ud(e,t){let n=new Map;for(let r of e?.providers??[])for(let s of r.accounts??[])for(let c of s.models??[]){let l=c.periods?.[t];if(!jd(l))continue;let i=r.route+`
`+(c.model??""),d=n.get(i)??{key:i,route:r.route,agent:r.name??r.route,model:c.model??null,totals:{tokens:0,input:0,output:0,cacheRead:0,cacheWrite:0,reports:0,unreported:0}};for(let u of Object.keys(d.totals))d.totals[u]+=Number.isFinite(l[u])?l[u]:0;n.set(i,d)}let a=[...n.values()].sort(zd),o=new Set(a.map(r=>r.route)).size>1;return a.map(r=>({...r,label:(r.model||"\u672A\u6807\u8BB0\u6A21\u578B")+(o?" \xB7 "+r.agent:"")}))}function Fd(e,t,n){if(e)return t.find(a=>a.route===e)??(n?.route===e?{route:e,name:n.name??e,archived:n.archived===!0}:void 0)}var ng={"claude-usage":"Claude Code /usage","codex-app-server":"Codex app-server","antigravity-statusline":"Antigravity \u72B6\u6001\u680F","gemini-cli-model":"Gemini CLI /model"},og={antigravity:"Antigravity",claude:"Claude Code",codex:"Codex",gemini:"Gemini CLI"},ag={unchecked:"\u5C1A\u672A\u540C\u6B65",stale:"\u4E0A\u6B21\u8BFB\u6570","signed-out":"\u8D26\u53F7\u672A\u767B\u5F55",unavailable:"\u6682\u65E0\u989D\u5EA6\u6570\u636E"},rg={"not-authenticated":"\u8BF7\u5148\u767B\u5F55\u5F53\u524D\u8D26\u53F7\uFF0C\u518D\u5237\u65B0\u989D\u5EA6\u3002","not-reported":"\u5F53\u524D\u8D26\u53F7\u672A\u62A5\u544A\u53EF\u7528\u7684\u989D\u5EA6\u7A97\u53E3\u3002","source-unavailable":"\u6682\u65F6\u65E0\u6CD5\u4ECE\u8BE5\u8D26\u53F7\u8BFB\u53D6\u989D\u5EA6\u3002",unsupported:"\u6B64\u63D0\u4F9B\u5546\u672A\u5F00\u653E\u53EF\u8BFB\u53D6\u7684\u5B98\u65B9\u989D\u5EA6\u63A5\u53E3\u3002","identity-changed":"\u767B\u5F55\u8EAB\u4EFD\u5DF2\u53D8\u5316\uFF0C\u8BF7\u5237\u65B0\u5F53\u524D\u8D26\u53F7\u7684\u989D\u5EA6\u3002",expired:"\u4E0A\u6B21\u989D\u5EA6\u8BFB\u6570\u5DF2\u8FC7\u671F\uFF0C\u8BF7\u5237\u65B0\u3002"};function Ta(e,t,n){let[a,o]=(0,L.useState)(null),[r,s]=(0,L.useState)(""),[c,l]=(0,L.useState)(!1),i=(0,L.useRef)(0),d=(0,L.useCallback)(async(u=!1)=>{let m=++i.current;l(!0);try{let g=Date.now()+6e4;for(;m===i.current;){let b=await e("local-agent-usage",n===void 0?{refreshHistory:u}:{refreshHistory:u,botId:n});if(m!==i.current||(o(b),s(""),!u||!b.historyScanning||Date.now()>=g))break;await new Promise(h=>setTimeout(h,700))}}catch(g){m===i.current&&s(g?.message??String(g))}finally{m===i.current&&l(!1)}},[e,n]);return(0,L.useEffect)(()=>{if(t)return d(),()=>{i.current++}},[t,d]),{usage:a,loading:c,error:r,refresh:d}}function Ea({period:e,setPeriod:t}){return(0,L.createElement)("div",{role:"group","aria-label":"\u7528\u91CF\u7EDF\u8BA1\u5468\u671F",className:"gb-pr-periods"},Object.entries(Bd).map(([n,a])=>(0,L.createElement)("button",{key:n,type:"button","data-usage-period":n,"aria-pressed":n===e,onClick:()=>t(n)},a)))}function $t({totals:e}){return e?.reports?(0,L.createElement)("span",null,zt(e.tokens)," token"):(0,L.createElement)("span",{className:"gb-pr-muted"},e?.unreported?"\u672A\u62A5\u544A token \u6570":"\u6682\u65E0\u8BB0\u5F55")}function jn({totals:e}){if(!e?.reports&&!e?.unreported)return null;let t=[];return e.reports&&t.push(zt(e.reports)+" \u6761\u7528\u91CF\u8BB0\u5F55"),e.unreported&&t.push(zt(e.unreported)+" \u6761\u672A\u62A5\u544A token \u6570"),(0,L.createElement)("small",{className:"gb-pr-muted"},t.join(" \xB7 "))}function yo({totals:e}){return e?.reports?(0,L.createElement)("div",{className:"gb-pr-usage-numbers"},[["\u8F93\u5165","input"],["\u8F93\u51FA","output"],["\u7F13\u5B58\u8BFB\u53D6","cacheRead"],["\u7F13\u5B58\u5199\u5165","cacheWrite"]].map(([t,n])=>(0,L.createElement)("span",{key:n},t+" "+zt(e[n])))):null}function Ia({history:e}){if(!Array.isArray(e)||!e.some(n=>n.reports||n.unreported))return null;let t=Math.max(1,...e.map(n=>n.tokens||0));return(0,L.createElement)("details",null,(0,L.createElement)("summary",null,"\u8FD1 7 \u4E2A UTC \u65E5"),(0,L.createElement)("ol",{className:"gb-pr-days"},e.map(n=>(0,L.createElement)("li",{key:n.date},(0,L.createElement)("span",null,n.date.slice(5)),n.reports>0?(0,L.createElement)("progress",{max:t,value:n.tokens,"aria-label":n.date+" token"}):(0,L.createElement)("span"),(0,L.createElement)($t,{totals:n})))))}function qd({row:e,period:t}){let n=e?.periods?.[t];return(0,L.createElement)("div",{className:"gb-pr-usage-local","data-godbot-account-usage":!0},(0,L.createElement)("div",{className:"gb-pr-heading"},(0,L.createElement)("strong",null,"Godbot \u4F1A\u8BDD\u7528\u91CF"),(0,L.createElement)($t,{totals:n})),(n?.reports||n?.unreported)>0&&e.attribution!=="unknown"&&(0,L.createElement)("small",{className:"gb-pr-muted"},"\u6309\u8FD0\u884C\u73AF\u5883\u7D2F\u8BA1\u3002\u540C\u4E00\u73AF\u5883\u66F4\u6362\u767B\u5F55\u8D26\u53F7\u540E\uFF0C\u5386\u53F2\u8BB0\u5F55\u4ECD\u8BA1\u5165\u8FD9\u91CC\u3002"),(0,L.createElement)(jn,{totals:n}),(0,L.createElement)(Ia,{history:e?.history}),(0,L.createElement)(yo,{totals:n}),e?.models?.some(a=>a.periods?.[t]?.reports||a.periods?.[t]?.unreported)&&(0,L.createElement)("details",null,(0,L.createElement)("summary",null,"\u6309\u6A21\u578B\u67E5\u770B"),(0,L.createElement)("ul",{className:"gb-pr-model-totals"},e.models.filter(a=>a.periods?.[t]?.reports||a.periods?.[t]?.unreported).map(a=>(0,L.createElement)("li",{key:a.model},(0,L.createElement)("span",null,a.model||"\u672A\u6807\u8BB0\u6A21\u578B"),(0,L.createElement)($t,{totals:a.periods[t]}))))))}function sg({snapshot:e}){let t=Array.isArray(e.windows)?e.windows:[];return(0,L.createElement)("div",{className:"gb-pr-windows"},t.map(n=>{let a=n.disabled?void 0:Md(n),o=typeof n.remainingAmount=="number"&&Number.isFinite(n.remainingAmount),r=vn(n.resetsAt),s=Dd(e.source,n);return(0,L.createElement)("div",{key:n.id,className:"gb-pr-window","data-quota-window":n.id},(0,L.createElement)("div",{className:"gb-pr-heading"},(0,L.createElement)("span",null,s),(0,L.createElement)("strong",null,n.disabled?"\u672A\u542F\u7528":a?a.label+" "+zt(a.value)+"%":o?"\u5269\u4F59 "+zt(n.remainingAmount):"\u672A\u62A5\u544A\u6BD4\u4F8B")),a&&(0,L.createElement)("progress",{max:100,value:a.value,"aria-label":s+" "+a.label,"data-remaining":a.label==="\u5269\u4F59"?"true":void 0,"data-limited":(a.label==="\u5DF2\u7528"?a.value>=90:a.value<=10)?"true":void 0}),(r||o&&a)&&(0,L.createElement)("small",{className:"gb-pr-muted"},[r&&r+" \u91CD\u7F6E",o&&a&&"\u5269\u4F59\u989D\u5EA6 "+zt(n.remainingAmount)].filter(Boolean).join(" \xB7 ")))}))}function Aa({client:e,kind:t,id:n,disabled:a,readOnly:o}){let[r,s]=(0,L.useState)(null),[c,l]=(0,L.useState)(""),[i,d]=(0,L.useState)(!1),[u,m]=(0,L.useState)(!1),g=(0,L.useRef)(0),b=(0,L.useCallback)(async(N=!1)=>{let B=++g.current;d(N),m(!N),l("");try{let A=await e.dispatch({action:N?"provider-usage-refresh":"provider-usage",kind:t,accountId:n});if(B!==g.current)return;if(A?.kind!==t||A?.accountId!==n)throw Error("\u989D\u5EA6\u6765\u6E90\u4E0E\u6240\u9009\u8D26\u53F7\u4E0D\u4E00\u81F4\u3002");s(A)}catch(A){B===g.current&&l(A?.message??String(A))}finally{B===g.current&&(d(!1),m(!1))}},[e,t,n]);if((0,L.useEffect)(()=>(s(null),t&&b(),()=>{g.current++}),[b,t]),!t)return(0,L.createElement)("div",{className:"gb-pr-usage-official gb-pr-muted"},"\u5B98\u65B9\u989D\u5EA6 \xB7 \u6682\u65E0\u53EF\u8BFB\u53D6\u7684\u63A5\u53E3");let h=r?.status??"unchecked",f=h==="available"||h==="stale",y=f&&r?.credits,x=ng[r?.source]||og[t],k=vn(r?.updatedAt),I=vn(r?.checkedAt);return(0,L.createElement)("section",{className:"gb-pr-usage-official","data-account-quota":!0,"data-quota-status":h,"aria-label":"\u5B98\u65B9\u989D\u5EA6"},(0,L.createElement)("div",{className:"gb-pr-heading"},(0,L.createElement)("strong",null,"\u5B98\u65B9\u989D\u5EA6",x&&(0,L.createElement)("small",{className:"gb-pr-muted"}," \xB7 "+x)),(0,L.createElement)("button",{type:"button",className:"bt-soft bt-soft-sm","data-account-action":"refresh-usage",disabled:a||o||i||u,onClick:()=>b(!0)},i?"\u6B63\u5728\u540C\u6B65\u2026":"\u5237\u65B0\u989D\u5EA6")),r?.plan&&f&&(0,L.createElement)("small",{className:"gb-pr-muted"},r.plan),h!=="available"&&(0,L.createElement)("small",{className:"gb-pr-muted",role:"status"},u?"\u6B63\u5728\u8BFB\u53D6\u5DF2\u4FDD\u5B58\u7684\u989D\u5EA6\u2026":[ag[h],rg[r?.reason]].filter(Boolean).join(" \xB7 ")),f&&r?.windows?.length>0&&(0,L.createElement)(sg,{snapshot:r}),y&&(0,L.createElement)("span",{className:"gb-pr-muted"},y.unlimited?"\u79EF\u5206\u4F59\u989D \xB7 \u4E0D\u9650\u91CF":typeof y.balance=="number"?"\u79EF\u5206\u4F59\u989D \xB7 "+zt(y.balance):y.hasCredits===!0?"\u8D26\u53F7\u6709\u53EF\u7528\u79EF\u5206":y.hasCredits===!1?"\u8D26\u53F7\u65E0\u53EF\u7528\u79EF\u5206":null),(k||I)&&(0,L.createElement)("small",{className:"gb-pr-muted"},[k&&"\u4E0A\u6B21\u540C\u6B65 "+k,I&&r?.checkedAt!==r?.updatedAt&&"\u6700\u8FD1\u68C0\u67E5 "+I].filter(Boolean).join(" \xB7 ")),c&&(0,L.createElement)("small",{className:"bt-error",role:"alert"},c))}function Ra({client:e,route:t,accountId:n,consumption:a,period:o,disabled:r,readOnly:s,identityKey:c=""}){return(0,L.createElement)("div",{className:"gb-pr-account-usage"},(0,L.createElement)(Aa,{key:t+":"+(n??"")+":"+c,client:e,kind:ln(t),id:n,disabled:r,readOnly:s}),(0,L.createElement)(qd,{row:Pd(a,n),period:o}))}function ig({rows:e,client:t,readOnly:n}){let a=e.filter(l=>ln(l.route)),[o,r]=(0,L.useState)(""),s=a.find(l=>l.route===o)??a.find(l=>l.accountCount||l.installed)??a[0];if(!s)return null;let c=s.accounts?.accounts.filter(l=>!l.removed&&(l.local||l.managed||l.inUse||l.identity?.status==="signed-in"))??[{id:null,local:!0,name:"\u672C\u673A",available:s.installed}];return(0,L.createElement)("section",{className:"gb-pr-section","data-official-quota-comparison":!0},(0,L.createElement)("div",{className:"gb-pr-heading"},(0,L.createElement)("h3",null,"\u8D26\u53F7\u989D\u5EA6"),(0,L.createElement)("label",null,(0,L.createElement)("select",{name:"usageProvider",className:"bt-input","aria-label":"\u989D\u5EA6\u63D0\u4F9B\u5546",value:s.route,onChange:l=>r(l.target.value)},a.map(l=>(0,L.createElement)("option",{key:l.route,value:l.route},l.name))))),(0,L.createElement)("div",{className:"bt-set-card"},c.map(l=>(0,L.createElement)("div",{key:s.route+":"+l.id,className:"gb-pr-quota-compare","data-quota-account":l.id??"local"},(0,L.createElement)("strong",null,l.name),(0,L.createElement)(Aa,{key:[l.identity?.email,l.identity?.checkedAt].join("|"),client:t,kind:ln(s.route),id:l.id,disabled:!l.available,readOnly:n})))))}function Wd({rows:e,usage:t,period:n,setPeriod:a,select:o,client:r,readOnly:s,AgentLogo:c,focusRoute:l}){let i=t.usage,d=_d(i?.providers,n),u=Math.max(1,...d.map(m=>m.periods?.[n]?.tokens??0));return(0,L.createElement)("section",{className:"gb-pr-section","data-provider-usage-overview":!0},(0,L.createElement)("div",{className:"gb-pr-heading"},(0,L.createElement)("h3",null,"Godbot \u4F1A\u8BDD\u7528\u91CF"),(0,L.createElement)("button",{type:"button",className:"bt-soft bt-soft-sm",onClick:()=>t.refresh(!s),disabled:t.loading},"\u5237\u65B0\u7EDF\u8BA1")),(0,L.createElement)(Ea,{period:n,setPeriod:a}),t.error&&(0,L.createElement)("small",{className:"bt-error",role:"alert"},t.error),i?.historyScanning&&(0,L.createElement)("small",{className:"gb-pr-muted",role:"status"},"\u6B63\u5728\u8BFB\u53D6\u5386\u53F2\u4F1A\u8BDD\uFF0C\u5F53\u524D\u663E\u793A\u5DF2\u6536\u5F55\u7684\u8BB0\u5F55\u3002"),i?.ledgerStatus==="unavailable"&&(0,L.createElement)("small",{className:"gb-pr-muted",role:"status"},"\u56E2\u961F\u7528\u91CF\u8D26\u672C\u6682\u4E0D\u53EF\u8BFB\uFF0C\u4EE5\u4E0B\u4E3A\u5F53\u524D\u53EF\u53D6\u5F97\u7684\u8BB0\u5F55\u3002"),i&&(0,L.createElement)("div",{className:"bt-set-card gb-pr-box"},(0,L.createElement)("div",{className:"gb-pr-heading"},(0,L.createElement)("strong",null,"\u5168\u90E8\u672C\u5730 Agent"),(0,L.createElement)($t,{totals:i.totals?.[n]})),(0,L.createElement)(yo,{totals:i.totals?.[n]}),(0,L.createElement)(jn,{totals:i.totals?.[n]})),d.length?(0,L.createElement)("ul",{className:"bt-set-card gb-pr-list"},d.map(m=>{let g=m.periods?.[n],b=m.archived?"\u5386\u53F2 Agent":m.available?"":"\u672C\u673A\u672A\u68C0\u6D4B\u5230 CLI";return(0,L.createElement)("li",{key:m.route},(0,L.createElement)("button",{className:"gb-pr-row gb-pr-usage-summary",type:"button","data-usage-provider":m.route,ref:h=>{h&&l.current===m.route&&(h.focus(),l.current=null)},onClick:()=>o(m.route)},(0,L.createElement)(c,{route:m.route,name:m.name,size:28}),(0,L.createElement)("span",{className:"gb-pr-copy"},(0,L.createElement)("strong",null,m.name),b&&(0,L.createElement)("small",{className:"gb-pr-muted"},b),g?.reports>0&&(0,L.createElement)(jn,{totals:g})),(0,L.createElement)("span",{className:"gb-pr-usage-amount"},(0,L.createElement)($t,{totals:g}),g?.tokens>0&&(0,L.createElement)("progress",{max:u,value:g.tokens,"aria-hidden":!0})),(0,L.createElement)("span",{"aria-hidden":!0},"\u203A")))})):!t.error&&(0,L.createElement)("p",{className:"gb-pr-muted",role:"status"},i?"\u6682\u65E0\u672C\u5730 Agent\u3002":"\u6B63\u5728\u8BFB\u53D6\u7EDF\u8BA1\u2026"),i?.asOf&&(0,L.createElement)("small",{className:"gb-pr-muted"},"\u66F4\u65B0\u4E8E "+vn(i.asOf)),(0,L.createElement)(ig,{rows:e,client:r,readOnly:s}))}function Gd({client:e,call:t,AgentLogo:n,botId:a,readOnly:o,openAll:r}){let[s,c]=(0,L.useState)("week"),l=Ta(t,!0,a),i=l.usage,d=i?.agent,u=i?.totals?.[s],m=$d(i,s),g=Ud(i,s),b=d&&Ca(d.accountId,d.accountName);return(0,L.createElement)("div",{className:"gb-providers gb-bot-usage","data-godbot-bot-usage":a},(0,L.createElement)("style",null,hn),d?(0,L.createElement)("div",{className:"gb-pr-title","data-bot-agent":d.route},(0,L.createElement)(n,{route:d.route,name:d.name,size:32}),(0,L.createElement)("span",{className:"gb-pr-copy"},(0,L.createElement)("strong",null,d.name),(0,L.createElement)("small",{"data-bot-agent-account":d.accountId??"local"},["\u5F53\u524D\u8FD0\u884C\u8D26\u53F7",b,!d.available&&"\u5F53\u524D\u4E0D\u53EF\u7528"].filter(Boolean).join(" \xB7 ")))):i&&(0,L.createElement)("p",{className:"gb-pr-muted",role:"status"},"\u8FD9\u4E2A Bot \u5F53\u524D\u6CA1\u6709\u4F7F\u7528\u672C\u5730 Agent\uFF0C\u4E0B\u9762\u662F\u5B83\u4E4B\u524D\u7528\u672C\u5730 Agent \u7684\u8BB0\u5F55\u3002"),(0,L.createElement)("section",{className:"gb-pr-section","data-bot-usage-totals":!0},(0,L.createElement)("div",{className:"gb-pr-heading"},(0,L.createElement)("h3",null,"\u8FD9\u4E2A Bot \u7684\u4F1A\u8BDD\u7528\u91CF"),(0,L.createElement)("button",{type:"button",className:"bt-soft bt-soft-sm","data-usage-action":"refresh",onClick:()=>l.refresh(!o),disabled:l.loading},"\u5237\u65B0\u7EDF\u8BA1")),(0,L.createElement)(Ea,{period:s,setPeriod:c}),l.error&&(0,L.createElement)("small",{className:"bt-error",role:"alert"},l.error),i?.historyScanning&&(0,L.createElement)("small",{className:"gb-pr-muted",role:"status"},"\u6B63\u5728\u8BFB\u53D6\u5386\u53F2\u4F1A\u8BDD\uFF0C\u5F53\u524D\u663E\u793A\u5DF2\u6536\u5F55\u7684\u8BB0\u5F55\u3002"),i?.ledgerStatus==="unavailable"&&(0,L.createElement)("small",{className:"gb-pr-muted",role:"status"},"\u56E2\u961F\u7528\u91CF\u8D26\u672C\u6682\u4E0D\u53EF\u8BFB\uFF0C\u4EE5\u4E0B\u4E3A\u5F53\u524D\u53EF\u53D6\u5F97\u7684\u8BB0\u5F55\u3002"),i?(0,L.createElement)("div",{className:"bt-set-card gb-pr-box"},(0,L.createElement)("div",{className:"gb-bot-usage-total","data-bot-usage-total":s},(0,L.createElement)($t,{totals:u})),(0,L.createElement)(yo,{totals:u}),(0,L.createElement)(jn,{totals:u}),m.length>1&&(0,L.createElement)("details",null,(0,L.createElement)("summary",null,"\u6309 Agent \u548C\u8D26\u53F7\u67E5\u770B"),(0,L.createElement)("ul",{className:"gb-pr-model-totals"},m.map(h=>(0,L.createElement)("li",{key:h.key,"data-bot-usage-agent":h.route},(0,L.createElement)("span",null,h.name+" \xB7 "+h.account),(0,L.createElement)($t,{totals:h.totals}))))),g.length>0&&(0,L.createElement)("details",null,(0,L.createElement)("summary",null,"\u6309\u6A21\u578B\u67E5\u770B"),(0,L.createElement)("ul",{className:"gb-pr-model-totals"},g.map(h=>(0,L.createElement)("li",{key:h.key},(0,L.createElement)("span",null,h.label),(0,L.createElement)($t,{totals:h.totals}))))),(0,L.createElement)(Ia,{history:i.history})):!l.error&&(0,L.createElement)("p",{className:"gb-pr-muted",role:"status"},"\u6B63\u5728\u8BFB\u53D6\u7EDF\u8BA1\u2026"),i?.asOf&&(0,L.createElement)("small",{className:"gb-pr-muted"},"\u5305\u62EC\u5B83\u7684\u79C1\u804A\u3001\u7FA4\u804A\u548C\u66F4\u65E9\u7684\u4F1A\u8BDD\u6BB5\uFF0C\u4E0D\u542B\u5176\u4ED6 Bot\u3002\u66F4\u65B0\u4E8E "+vn(i.asOf))),d?.quotaSupported&&(0,L.createElement)("section",{className:"gb-pr-section","data-bot-quota":!0},(0,L.createElement)(Aa,{key:d.route+":"+(d.accountId??""),client:e,kind:ln(d.route),id:d.accountId,disabled:!d.available,readOnly:o}),(0,L.createElement)("small",{className:"gb-pr-muted"},"\u989D\u5EA6\u5C5E\u4E8E"+b+"\uFF0C\u7528\u540C\u4E00\u8D26\u53F7\u7684\u5176\u4ED6 Bot \u4E5F\u4F1A\u6D88\u8017\u3002")),r&&(0,L.createElement)("button",{type:"button",className:"gb-pr-back gb-bot-usage-all","data-usage-action":"all",onClick:r},"\u67E5\u770B\u5168\u90E8\u672C\u5730 Agent \u7528\u91CF",(0,L.createElement)("span",{"aria-hidden":!0}," \u203A")))}function La({provider:e,period:t,setPeriod:n,usageError:a,history:o=!1,accountList:r=[]}){let s=e?.periods?.[t];if(o){let c=(e?.accounts??[]).filter(l=>(l.attribution==="unknown"||l.attribution==="sandbox"&&!r.some(i=>i.id===l.accountId&&!i.removed))&&(l.periods?.[t]?.reports||l.periods?.[t]?.unreported));return c.length?(0,L.createElement)("details",{className:"gb-pr-extra"},(0,L.createElement)("summary",null,"\u5386\u53F2\u8D26\u53F7\u4E0E\u672A\u5F52\u5C5E\u7684\u8BB0\u5F55"),c.map(l=>(0,L.createElement)("div",{key:l.attribution+":"+l.accountId},(0,L.createElement)("strong",null,l.attribution==="unknown"?"\u672A\u5F52\u5C5E\u8D26\u53F7":l.accountId),(0,L.createElement)(qd,{row:l,period:t})))):null}return(0,L.createElement)("div",{className:"gb-pr-section"},(0,L.createElement)("div",{className:"gb-pr-heading"},(0,L.createElement)("h4",null,"\u63D0\u4F9B\u5546\u4F1A\u8BDD\u7528\u91CF"),(0,L.createElement)($t,{totals:s})),(0,L.createElement)(Ea,{period:t,setPeriod:n}),(0,L.createElement)(yo,{totals:s}),(0,L.createElement)(jn,{totals:s}),(0,L.createElement)(Ia,{history:e?.history}),a&&(0,L.createElement)("small",{className:"bt-error",role:"alert"},a))}var Vd=e=>e?.message||String(e);function ft({children:e,...t}){return(0,R.createElement)("button",{type:"button",className:"bt-soft bt-soft-sm",...t},e)}function Hd({value:e,opened:t}){let[n,a]=(0,R.useState)(!1),[o,r]=(0,R.useState)("");return(0,R.createElement)("div",{className:"gb-pr-commands"},(0,R.createElement)("span",{className:"gb-pr-hint",role:"status"},t?"\u5DF2\u6253\u5F00\u5BBF\u4E3B\u7EC8\u7AEF\uFF0C\u8BF7\u5B8C\u6210\u767B\u5F55\u540E\u6838\u9A8C\u8EAB\u4EFD\u3002":"\u5728\u8FD0\u884C Godbot Host \u7684\u4EA4\u4E92\u7EC8\u7AEF\u767B\u5F55"),(0,R.createElement)("code",{"data-account-login-command":!0},e),(0,R.createElement)("div",{className:"gb-pr-actions"},(0,R.createElement)(ft,{onClick:async()=>{try{await navigator.clipboard.writeText(e),a(!0),r("")}catch{r("\u8BF7\u9009\u4E2D\u4E0A\u65B9\u547D\u4EE4\u5E76\u590D\u5236\u3002")}}},n?"\u5DF2\u590D\u5236":"\u590D\u5236\u547D\u4EE4"),o&&(0,R.createElement)("small",{role:"status"},o)))}function lg({account:e,provider:t,kind:n,change:a,busy:o,readOnly:r,usageProps:s,SignIn:c,route:l,name:i,refresh:d}){let[u,m]=(0,R.useState)(!1),[g,b]=(0,R.useState)(""),[h,f]=(0,R.useState)(null),[y,x]=(0,R.useState)(!1),[k,I]=(0,R.useState)(!1),N=e.local&&typeof c=="function"&&!!l,B=t.defaultAvailable!==!1&&e.id===t.defaultAccountId,A=e.identity??{},$=e.available!==!1,z=A.checkedAt&&new Date(A.checkedAt),W=e.local?"\u672C\u673A":e.slotName,oe=Dr[A.status]??"\u5C1A\u672A\u6838\u9A8C",ne=(ie,Le)=>a("provider-account-"+ie,{kind:n,accountId:e.id,...Le}),se=(ie,Le,J,pe)=>(0,R.createElement)(ft,{"data-account-action":ie,disabled:o||r||pe,onClick:J},Le);return(0,R.createElement)("article",{className:"gb-pr-account","data-account-id":e.id??"local","data-account-default":String(B)},(0,R.createElement)("div",{className:"gb-pr-account-head"},(0,R.createElement)("div",{className:"gb-pr-copy"},(0,R.createElement)("strong",null,e.name||W),(0,R.createElement)("small",{"data-account-identity":!0},[oe,A.email&&A.email!==e.name&&A.email,e.local&&!$&&"\u672C\u673A\u672A\u68C0\u6D4B\u5230 CLI"].filter(Boolean).join(" \xB7 "))),B?(0,R.createElement)("span",{className:"gb-pr-default"},"\u9ED8\u8BA4\u8D26\u53F7"):se("default","\u8BBE\u4E3A\u9ED8\u8BA4",()=>ne("default"),!$)),(0,R.createElement)("div",{className:"gb-pr-actions"},se("check","\u6838\u9A8C\u8EAB\u4EFD",()=>ne("check"),!$),A.status!=="signed-in"&&se("login","\u767B\u5F55",async()=>{if(N){f(null),I(!0);return}let ie=await ne("login",{open:!0});ie&&f(ie)},!$)),(0,R.createElement)("details",{className:"gb-pr-more"},(0,R.createElement)("summary",{"data-account-action":"more"},"\u66F4\u591A\u64CD\u4F5C"),(0,R.createElement)("div",{className:"gb-pr-extra"},!e.local&&(0,R.createElement)("small",{className:"gb-pr-muted"},["\u9694\u79BB\u73AF\u5883",W,e.id].filter(Boolean).join(" \xB7 ")),z&&!Number.isNaN(z.getTime())&&(0,R.createElement)("small",{className:"gb-pr-muted"},"\u4E0A\u6B21\u6838\u9A8C \xB7 "+z.toLocaleString()),(0,R.createElement)("div",{className:"gb-pr-actions"},se("login-command","\u67E5\u770B\u767B\u5F55\u547D\u4EE4",async()=>{let ie=await ne("login");ie&&f(ie)},!$),A.status==="signed-in"&&se("login","\u91CD\u65B0\u767B\u5F55",async()=>{if(N){f(null),I(!0);return}let ie=await ne("login",{open:!0});ie&&f(ie)},!$),!u&&se("edit","\u7F16\u8F91\u540D\u79F0",()=>{b(e.customName??""),m(!0)}),!e.local&&!y&&se("remove","\u79FB\u51FA\u8D26\u53F7\u5217\u8868",()=>x(!0))),y&&(0,R.createElement)("div",{className:"gb-pr-extra"},(0,R.createElement)("small",{className:"gb-pr-muted"},"\u4ECE\u6B64\u63D0\u4F9B\u5546\u7684\u8D26\u53F7\u5217\u8868\u79FB\u51FA\u3002\u6C99\u7BB1\u767B\u5F55\u548C\u5DF2\u6709 Bot \u4F1A\u8BDD\u4F1A\u4FDD\u7559\u3002"),(0,R.createElement)("div",{className:"gb-pr-actions"},se("remove-confirm","\u786E\u8BA4\u79FB\u51FA",()=>ne("remove")),(0,R.createElement)(ft,{disabled:o,onClick:()=>x(!1)},"\u53D6\u6D88"))),u&&(0,R.createElement)("form",{className:"gb-pr-edit",onSubmit:async ie=>{ie.preventDefault(),await ne("save",{name:g.trim()})&&m(!1)}},(0,R.createElement)("label",null,"\u8D26\u53F7\u540D\u79F0",(0,R.createElement)("input",{className:"bt-input",autoFocus:!0,name:"accountAlias",value:g,maxLength:120,placeholder:e.slotName||e.name,disabled:o,onChange:ie=>b(ie.target.value)})),(0,R.createElement)("button",{type:"submit",className:"bt-send bt-soft-sm","data-account-action":"save",disabled:o||r},"\u4FDD\u5B58"),(0,R.createElement)(ft,{onClick:()=>m(!1),disabled:o},"\u53D6\u6D88")),e.workspaces?.length>0&&(0,R.createElement)("div",{className:"gb-pr-paths"},(0,R.createElement)("strong",null,"\u5DF2\u6388\u6743\u76EE\u5F55"),e.workspaces.map(ie=>(0,R.createElement)("div",{key:ie.hostPath},(0,R.createElement)("code",null,ie.hostPath),(0,R.createElement)("small",{className:"gb-pr-muted"},ie.readOnly?" \xB7 \u53EA\u8BFB":" \xB7 \u8BFB\u5199"),(0,R.createElement)("div",null,(0,R.createElement)("code",{className:"gb-pr-muted"},ie.guestPath))))))),(0,R.createElement)(Ra,{...s,accountId:e.id,disabled:!$||o,readOnly:r,identityKey:[A.status,A.email,A.checkedAt].join("|")}),h?.command&&(0,R.createElement)(Hd,{key:h.command,value:h.command,opened:h.opened}),k&&N&&(0,R.createElement)(c,{route:l,name:i,onDone:()=>{ne("check").then(()=>d?.())},onClose:()=>I(!1)}))}function cg({row:e,change:t,busy:n,readOnly:a,enabled:o,usageProps:r,SignIn:s,refresh:c,openSandboxSettings:l}){let[i,d]=(0,R.useState)(!1),[u,m]=(0,R.useState)(""),[g,b]=(0,R.useState)(""),h=e.accounts.accounts,f=h.filter(N=>!N.removed&&(N.local||N.inUse||N.managed||N.identity?.status==="signed-in")),y=h.filter(N=>!f.includes(N)),x=y.find(N=>N.id===u)??y[0],k=y.filter(N=>!N.removed),I=N=>(0,R.createElement)(lg,{key:N.id===null?"host":"slot-"+N.id,account:N,provider:e.accounts,kind:e.kind,change:t,busy:n,readOnly:a,usageProps:r,SignIn:s,route:e.route,name:e.name,refresh:c});return(0,R.createElement)("section",{className:"gb-pr-section"},(0,R.createElement)("div",{className:"gb-pr-heading"},(0,R.createElement)("h4",null,"\u8FD0\u884C\u8D26\u53F7"),!a&&(0,R.createElement)(ft,{"data-agent-action":"add-account",disabled:n||i,onClick:()=>{m(y[0]?.id??""),b(""),d(!0)}},"\u6DFB\u52A0\u8D26\u53F7")),i&&(0,R.createElement)("div",{className:"bt-set-card gb-pr-box"},x?(0,R.createElement)("form",{className:"gb-pr-edit",onSubmit:async N=>{N.preventDefault(),await t("provider-account-save",{kind:e.kind,accountId:x.id,name:g.trim()})&&d(!1)}},(0,R.createElement)("label",null,"\u9694\u79BB\u73AF\u5883",(0,R.createElement)("select",{className:"bt-input",name:"accountSlot",value:x.id,onChange:N=>m(N.target.value)},y.map(N=>(0,R.createElement)("option",{key:N.id,value:N.id},N.slotName)))),(0,R.createElement)("label",null,"\u8D26\u53F7\u540D\u79F0",(0,R.createElement)("input",{className:"bt-input",name:"accountAlias",value:g,onChange:N=>b(N.target.value),maxLength:120,placeholder:"\u53EF\u9009"})),(0,R.createElement)("button",{type:"submit",className:"bt-send bt-soft-sm","data-account-action":"save",disabled:n},"\u4FDD\u5B58"),(0,R.createElement)(ft,{onClick:()=>d(!1),disabled:n},"\u53D6\u6D88")):(0,R.createElement)(R.Fragment,null,(0,R.createElement)("small",{className:"gb-pr-muted",role:"status"},o?v("There is no sandbox available for {provider}. Create one in Sandbox settings.",{provider:e.name}):v("Enable sandbox accounts and create an environment in Sandbox settings.")),(0,R.createElement)("div",{className:"gb-pr-actions"},l&&(0,R.createElement)(ft,{"data-agent-action":"sandbox-settings",onClick:()=>l(e.route)},v("Open Sandbox settings")),(0,R.createElement)(ft,{onClick:()=>d(!1)},"\u5173\u95ED")))),e.accounts.defaultAvailable===!1&&(0,R.createElement)("p",{className:"gb-pr-hint",role:"status"},"\u5F53\u524D\u9ED8\u8BA4\u8D26\u53F7\u5DF2\u4E0D\u53EF\u7528\uFF0C\u8BF7\u91CD\u65B0\u9009\u62E9\u9ED8\u8BA4\u8D26\u53F7\u3002"),(0,R.createElement)("div",{className:"bt-set-card"},f.map(I)),k.length>0&&(0,R.createElement)("details",{className:"gb-pr-missing"},(0,R.createElement)("summary",{"data-agent-action":"show-environments"},"\u53EF\u7528\u9694\u79BB\u73AF\u5883\uFF08"+k.length+"\uFF09"),(0,R.createElement)("div",{className:"bt-set-card"},k.map(I))))}function dg({row:e,AgentLogo:t,AgentForm:n,back:a,section:o,change:r,customAction:s,busy:c,readOnly:l,refresh:i,enabled:d,client:u,consumption:m,period:g,setPeriod:b,usageError:h,SignIn:f,openSandboxSettings:y}){let[x,k]=(0,R.useState)(""),[I,N]=(0,R.useState)(!1),B=typeof f=="function"&&e.signInMethods?.length>0,[A,$]=(0,R.useState)(!1),[z,W]=(0,R.useState)(!1),oe=(0,R.useRef)(null);(0,R.useEffect)(()=>{oe.current?.focus()},[]);let ne=o==="usage"?"\u5168\u90E8\u7528\u91CF":"\u63D0\u4F9B\u5546\u5217\u8868";return(0,R.createElement)("section",{className:"gb-pr-detail","data-provider-detail":e.route,"aria-label":e.name},(0,R.createElement)("button",{type:"button",className:"gb-pr-back",onClick:a,"aria-label":"\u8FD4\u56DE"+ne},(0,R.createElement)(Lo,{name:"back",size:15}),ne),(0,R.createElement)("div",{className:"gb-pr-title"},(0,R.createElement)(t,{route:e.route,name:e.name,size:36}),(0,R.createElement)("h3",{ref:oe,tabIndex:-1},e.name)),(0,R.createElement)(La,{provider:m,period:g,setPeriod:b,usageError:h}),!e.archived&&(0,R.createElement)("section",{className:"gb-pr-section"},(0,R.createElement)("h4",null,e.custom?"\u81EA\u5B9A\u4E49 ACP":"\u672C\u673A CLI"),(0,R.createElement)("div",{className:"bt-set-card gb-pr-box"},e.custom?(0,R.createElement)(R.Fragment,null,(0,R.createElement)("code",{className:"gb-pr-path"},[e.command,...e.args??[]].join(" ")),A?(0,R.createElement)(n,{initial:e,close:()=>$(!1),submit:se=>s("local-agent-update",{id:e.id,...se})}):(0,R.createElement)("div",{className:"gb-pr-actions"},(0,R.createElement)(ft,{"data-agent-action":"edit-custom",disabled:c||l,onClick:()=>$(!0)},"\u7F16\u8F91"),(0,R.createElement)(ft,{"data-agent-action":"remove-custom",disabled:c||l,onClick:async()=>{if(!z)return W(!0);await r("remove-custom",{id:e.id})&&a()}},z?"\u786E\u8BA4\u79FB\u9664":"\u79FB\u9664"),z&&(0,R.createElement)(ft,{onClick:()=>W(!1)},"\u53D6\u6D88"))):(0,R.createElement)(R.Fragment,null,(0,R.createElement)("div",{className:"gb-pr-inline"},(0,R.createElement)("strong",null,e.installed?"\u5DF2\u68C0\u6D4B\u5230":"\u672A\u68C0\u6D4B\u5230"),e.version&&(0,R.createElement)("span",{className:"gb-pr-muted"},e.version)),(0,R.createElement)("code",{className:"gb-pr-path"},e.path||e.command),!e.installed&&(0,R.createElement)("div",{className:"gb-pr-hint"},"\u5B89\u88C5 CLI \u540E\u5237\u65B0\uFF0C\u5373\u53EF\u5728\u672C\u673A\u4F7F\u7528\u3002 ",(0,R.createElement)("a",{href:_r(e.kind),target:"_blank",rel:"noreferrer"},e.kind?"\u5B89\u88C5\u6307\u5357":"\u67E5\u770B ACP \u5B89\u88C5\u76EE\u5F55")),(0,R.createElement)("div",{className:"gb-pr-actions"},(0,R.createElement)(ft,{"data-agent-action":"refresh",disabled:c,onClick:i},"\u5237\u65B0\u68C0\u6D4B"),!e.accounts&&e.installed&&e.signIn&&e.signedIn!==!0&&(0,R.createElement)(ft,{"data-agent-action":"sign-in",onClick:()=>{B?(k(""),N(!0)):k(e.signIn)}},"\u767B\u5F55")),typeof e.signedIn=="boolean"&&(0,R.createElement)("span",{className:"gb-pr-muted"},e.signedIn?"CLI \u5DF2\u767B\u5F55":"CLI \u672A\u767B\u5F55"),x&&(0,R.createElement)(Hd,{value:x}),I&&B&&(0,R.createElement)(f,{route:e.route,name:e.name,command:e.signIn,onDone:()=>{i()},onClose:()=>N(!1)})))),e.accounts?(0,R.createElement)(cg,{row:e,change:r,busy:c,readOnly:l,enabled:d,SignIn:f,refresh:i,openSandboxSettings:y,usageProps:{client:u,route:e.route,consumption:m,period:g}}):(0,R.createElement)(Ra,{client:u,route:e.route,accountId:null,consumption:m,period:g,disabled:!e.installed,readOnly:l}),(0,R.createElement)(La,{provider:m,period:g,history:!0,accountList:e.accounts?.accounts??[]}))}function ug({rows:e,AgentLogo:t,select:n,focusRoute:a}){return(0,R.createElement)("ul",{className:"bt-set-card gb-pr-list"},e.map(o=>{let r=o.accounts,s=r?.defaultAvailable!==!1&&r?.accounts.find(d=>d.id===r.defaultAccountId),c=o.builtin?v("Built-in agent"):s?.id?"\u9996\u9009 \xB7 "+s.name:s?.identity?.email||o.path||(o.custom?o.command:"\u672C\u673A\u672A\u68C0\u6D4B\u5230 CLI"),l=typeof o.signedIn=="boolean"?o.signedIn?"\u672C\u673A\u5DF2\u767B\u5F55":"\u672C\u673A\u672A\u767B\u5F55":"",i=String(o.version??"").replace(/\s*\([^)]*\)\s*$/u,"").trim();return(0,R.createElement)("li",{key:o.route},(0,R.createElement)("button",{type:"button",className:"gb-pr-row","data-provider-route":o.route,ref:d=>{d&&a.current===o.route&&(d.focus(),a.current=null)},onClick:()=>n(o.route)},(0,R.createElement)(t,{route:o.route,name:o.name,size:30}),(0,R.createElement)("span",{className:"gb-pr-copy"},(0,R.createElement)("span",{className:"gb-pr-name"},o.name,i&&(0,R.createElement)("small",{className:"gb-pr-version"},i)),(0,R.createElement)("small",{className:"gb-pr-subtitle",title:c},c)),(0,R.createElement)("span",{className:"gb-pr-row-end"},o.accountCount?o.accountCount+" \u4E2A\u9694\u79BB\u8D26\u53F7":l,(0,R.createElement)("span",{"aria-hidden":!0},"\u203A"))))}))}function Kd({client:e,call:t,builtins:n,AgentLogo:a,AgentForm:o,readOnly:r,SignIn:s,initialSection:c="providers",initialRoute:l="",onNavigate:i,openSandboxSettings:d,builtin:u,builtinSettings:m}){let[g,b]=(0,R.useState)(null),[h,f]=(0,R.useState)(null),[y,x]=(0,R.useState)(!1),[k,I]=(0,R.useState)(""),[N,B]=(0,R.useState)(""),[A,$]=(0,R.useState)(!1),[z,W]=(0,R.useState)(!0),[oe,ne]=(0,R.useState)("week"),se=!!(u&&l===u.route),ie=Ta(t,c==="usage"||!!(l&&!se)),Le=(0,R.useRef)(null),J=(0,R.useRef)(null),pe=(0,R.useRef)(0),Oe=(0,R.useRef)(!1),ve=(0,R.useRef)(!1),ze=(0,R.useCallback)(async(K=!1)=>{let O=++pe.current;W(!0);let[G,Fe]=await Promise.allSettled([t(K?"local-agent-refresh":"local-agents"),e.dispatch({action:"provider-accounts"})]);!ve.current||O!==pe.current||(G.status==="fulfilled"&&b(G.value),Fe.status==="fulfilled"&&f(Fe.value),B([G,Fe].filter($e=>$e.status==="rejected").map($e=>Vd($e.reason)).join(" \xB7 ")),W(!1))},[e,t]);(0,R.useEffect)(()=>{if(se){J.current?.focus();return}return ve.current=!0,ze(),()=>{ve.current=!1,pe.current++}},[ze,se]);async function je(K,O){await t(K,O),await ze()}async function Ve(K,O={}){if(!(Oe.current||r)){Oe.current=!0,$(!0),B("");try{if(K==="remove-custom")return await je("local-agent-remove",O),!0;let G=await e.dispatch({action:K,...O});return ve.current?(K==="provider-account-login"||(++pe.current,f(G),W(!1),window.dispatchEvent(new Event(fn))),G):void 0}catch(G){ve.current&&B(Vd(G))}finally{Oe.current=!1,ve.current&&$(!1)}}}let be=Mr(n,g,h),ke=ie.usage?.providers?.find(K=>K.route===l),Be=Fd(l,be,ke),D=k.trim().toLowerCase(),S=(u?[{...u,builtin:!0},...be]:be).filter(K=>[K.name,K.route,K.command].some(O=>O?.toLowerCase().includes(D))),C=S.filter(K=>K.builtin||K.installed||K.isolated||K.custom||K.kind),_=S.filter(K=>!C.includes(K)),U=K=>i(c,K),Z=()=>{Le.current=l,U("")},le=()=>ze(!0),xe=K=>(0,R.createElement)(ug,{rows:K,AgentLogo:a,select:U,focusRoute:Le});return(0,R.createElement)("div",{className:"gb-providers","data-godbot-provider-agents":!0},(0,R.createElement)("style",null,hn),se?(0,R.createElement)("section",{className:"gb-pr-detail","data-provider-detail":u.route,"aria-label":u.name},(0,R.createElement)("button",{type:"button",className:"gb-pr-back",onClick:Z,"aria-label":v("Back to local agents")},(0,R.createElement)(Lo,{name:"back",size:15}),v("Local agents")),(0,R.createElement)("div",{className:"gb-pr-title"},(0,R.createElement)(a,{route:u.route,name:u.name,size:36}),(0,R.createElement)("h3",{ref:J,tabIndex:-1},u.name)),m()):(0,R.createElement)(R.Fragment,null,N&&(0,R.createElement)("div",{role:"alert",className:"bt-error"},N," ",(0,R.createElement)(ft,{onClick:()=>ze(),disabled:z},"\u91CD\u8BD5")),!Be&&(0,R.createElement)("div",{className:"gb-pr-periods",role:"group","aria-label":"\u672C\u5730 Agent \u89C6\u56FE"},["providers","usage"].map(K=>(0,R.createElement)("button",{key:K,type:"button","data-agent-action":K,"aria-pressed":c===K,onClick:()=>i(K,"")},K==="usage"?"\u7528\u91CF":"\u63D0\u4F9B\u5546"))),Be?(0,R.createElement)(dg,{key:l,row:Be,AgentLogo:a,AgentForm:o,back:Z,section:c,change:Ve,customAction:je,busy:A||z,readOnly:r,refresh:le,SignIn:s,enabled:h?.enabled,client:e,consumption:ke,period:oe,setPeriod:ne,usageError:ie.error,openSandboxSettings:d}):c==="usage"?(0,R.createElement)(Wd,{rows:be,usage:ie,period:oe,setPeriod:ne,select:U,client:e,readOnly:r,AgentLogo:a,focusRoute:Le}):(0,R.createElement)(R.Fragment,null,(0,R.createElement)("div",{className:"gb-pr-heading"},(0,R.createElement)("h3",null,"\u672C\u5730 Agent"),(0,R.createElement)("div",{className:"gb-pr-actions"},(0,R.createElement)(ft,{"data-agent-action":"refresh",onClick:le,disabled:z||A},z?"\u6B63\u5728\u68C0\u6D4B\u2026":"\u5237\u65B0"),!r&&g?.available!==!1&&(0,R.createElement)(ft,{"data-agent-action":"add-custom",onClick:()=>x(!0),disabled:y||A},"\u6DFB\u52A0\u81EA\u5B9A\u4E49 Agent"))),y&&(0,R.createElement)("div",{className:"bt-set-card gb-pr-box"},(0,R.createElement)(o,{close:()=>x(!1),submit:K=>je("local-agent-add",K)})),(0,R.createElement)("div",{className:"gb-pr-toolbar"},(0,R.createElement)("input",{type:"search",className:"bt-input",placeholder:"\u641C\u7D22\u63D0\u4F9B\u5546","aria-label":"\u641C\u7D22\u63D0\u4F9B\u5546",value:k,onChange:K=>I(K.target.value)})),!g&&z?(0,R.createElement)("p",{className:"gb-pr-muted",role:"status"},"\u6B63\u5728\u8BFB\u53D6\u672C\u673A Agent\u2026"):(0,R.createElement)(R.Fragment,null,g?.available===!1&&(0,R.createElement)("p",{className:"gb-pr-muted"},"\u5F53\u524D DSH \u65E0\u6CD5\u6CE8\u518C\u672C\u5730 Agent \u8DEF\u7531\u3002"),C.length>0&&xe(C),_.length>0&&(D?xe(_):(0,R.createElement)("details",{className:"gb-pr-missing"},(0,R.createElement)("summary",null,"\u5176\u4ED6\u5185\u7F6E\u63D0\u4F9B\u5546\uFF08"+_.length+"\uFF09"),xe(_))),!S.length&&(0,R.createElement)("p",{className:"gb-pr-muted"},"\u6CA1\u6709\u5339\u914D\u7684\u63D0\u4F9B\u5546\u3002")))))}var Bt=Re(Pe(),1);function Jd(e,t,n){let[a,o]=(0,Bt.useState)([]),[r,s]=(0,Bt.useState)(!1),[c,l]=(0,Bt.useState)(!1),i=(0,Bt.useRef)(0),d=(0,Bt.useCallback)(async(u=!1)=>{let m=++i.current;l(!0);let[g,b]=await Promise.allSettled([t(u?"local-agent-refresh":"local-agents"),n.dispatch({action:"provider-accounts"})]);m===i.current&&(o(jr(g.value,b.value)),l(!1),s(!0))},[t,n]);return(0,Bt.useEffect)(()=>{if(!e)return;let u=()=>{d()};return u(),window.addEventListener("godbot:sandbox-settings-changed",u),()=>{i.current++,window.removeEventListener("godbot:sandbox-settings-changed",u)}},[e,d]),{agents:a,known:r,scanning:c,refresh:()=>d(!0)}}var Yd=`
.gb-sandbox-binding{display:grid;gap:10px;min-width:0}
.gb-sandbox-binding h3{margin:0;color:var(--bt-ink);font-size:14px}
.gb-sandbox-fields{display:grid;gap:9px;min-width:0}
.gb-sandbox-fields .gb-field,.gb-sandbox-binding>.gb-field{display:grid;gap:5px;min-width:0;font-size:13px}
.gb-sandbox-fields select,.gb-sandbox-binding select{box-sizing:border-box;width:100%;min-width:0;min-height:32px;color:var(--bt-ink);background:var(--bt-main);border:1px solid var(--bt-line-2);border-radius:7px;padding:4px 7px;font:inherit}
.gb-sandbox-binding{padding:12px;border:1px solid var(--bt-line-2);border-radius:10px}
.gb-sandbox-binding>button{justify-self:start}
`;var ut=Re(Pe(),1);function Qd({bot:e,roster:t,actions:n,useLocalAgents:a,runModeNotes:o,avatarAfter:r,AgentLogo:s}){let{agents:c,known:l,scanning:i}=a(!0,n),[d,u]=(0,ut.useState)(""),[m,g]=(0,ut.useState)(""),[b,h]=(0,ut.useState)(!1),[f,y]=(0,ut.useState)(""),{traits:x,reset:k,onPickEffort:I,onPickOption:N}=Rs();if(!l)return(0,ut.createElement)("p",{className:"bt-model-choice-provider",role:"status"},"\u6B63\u5728\u68C0\u67E5\u672C\u673A Agent CLI\u2026");if(!c.length)return null;let B=c.find(W=>W.route===d),A=W=>(t.models??[]).find(oe=>oe.ref===W+"/default")?.name||"CLI \u9ED8\u8BA4\u6A21\u578B",$=W=>{W!==m&&k(),g(W)};async function z(){if(!(!B||B.disabled||i||b)){h(!0),y("");try{await n.godbot.changeProvider(e,B,m,n,r,x)}catch(W){y(W?.message||String(W))}finally{h(!1)}}}return(0,ut.createElement)("section",{className:"bt-model-chips","aria-label":"\u4F7F\u7528\u672C\u673A Agent"},(0,ut.createElement)("div",{className:"bt-model-choice-group"},(0,ut.createElement)("div",{className:"bt-model-choice-provider"},"\u4F7F\u7528\u672C\u673A Agent"),(0,ut.createElement)("div",{className:"bt-model-choice-chips"},c.map(W=>(0,ut.createElement)("button",{key:W.route,type:"button",className:"bt-model-chip",disabled:b||i||W.disabled,title:W.reason||W.accountLabel,"aria-pressed":d===W.route,onClick:()=>{u(W.route),$(W.route+"/default"),y("")}},(0,ut.createElement)(s,{route:W.route,name:W.name,size:18}),W.name," \xB7 ",W.reason||W.accountLabel||A(W.route),W.signedIn===!1?" \xB7 \u672A\u767B\u5F55":null))),B&&(0,ut.createElement)("div",{className:"bt-runmode-confirm"},!B.accountId&&!e.accountProfileId?(0,ut.createElement)(Ls,{bot:{id:e.id,name:e.name,model:m,...x},roster:t,actions:n,wide:!0,inline:!0,onPick:$,onPickEffort:I,onPickOption:N}):null,(0,ut.createElement)("ul",{className:"bt-runmode-notes"},o({bot:e,roster:t,target:m,agent:B}).map(W=>(0,ut.createElement)("li",{key:W},W))),(0,ut.createElement)("button",{type:"button",className:"bt-send",disabled:b,onClick:z},b?"\u6B63\u5728\u4FDD\u5B58\u2026":"\u4F7F\u7528 "+B.name)),f&&(0,ut.createElement)("p",{role:"alert",className:"bt-model-error"},f)))}var at=Re(Pe(),1),pg={ready:"\u5DF2\u8FDE\u63A5",connecting:"\u8FDE\u63A5\u4E2D",error:"\u8FDE\u63A5\u5931\u8D25",pending:"\u7B49\u5F85\u6388\u6743"};function Xd({client:e,bot:t,sessionId:n}){let[a,o]=(0,at.useState)(!1),[r,s]=(0,at.useState)(null),[c,l]=(0,at.useState)("");return(0,at.useEffect)(()=>{if(!a)return;let i=!0,d,u=async()=>{try{let m=await e.dispatch({action:"connector.tools",botId:t.id,sessionId:n});i&&(s(m),l(""))}catch(m){i&&(s(null),l(m.message))}i&&(d=setTimeout(u,3e3))};return u(),()=>{i=!1,clearTimeout(d)}},[e,t.id,n,a]),(0,at.createElement)("details",{className:"bt-drawer-model",onToggle:i=>o(i.currentTarget.open)},(0,at.createElement)("summary",{className:"bt-section-title"},"\u8FDE\u63A5\u5668\u5DE5\u5177"),c&&(0,at.createElement)("p",{role:"alert",className:"gb-error"},c),a&&!r&&!c&&(0,at.createElement)("p",{role:"status"},"\u6B63\u5728\u8BFB\u53D6\u5DE5\u5177\u76EE\u5F55\u2026"),r&&(0,at.createElement)("div",null,(0,at.createElement)("p",null,"\u540E\u7AEF ",r.route||"\u7B49\u5F85\u9009\u62E9\u6A21\u578B"),!r.rows.length&&(0,at.createElement)("p",null,"\u5C1A\u672A\u8FDE\u63A5\u5E94\u7528\u3002"),r.rows.map(bg)))}function bg(e){let t=e.tools.map(n=>{let a=n.reason||(n.listed?"\u6700\u8FD1\u76EE\u5F55\u5DF2\u5217\u51FA":"\u5C1A\u672A\u5728\u5F53\u524D\u76EE\u5F55\u4E2D\u89C2\u6D4B\u5230"),o=n.result&&(0,at.createElement)("small",null," \xB7 \u6700\u8FD1\u8C03\u7528",n.result.error?"\u5931\u8D25":"\u6210\u529F"," ",new Date(n.result.at).toLocaleTimeString());return(0,at.createElement)("li",{key:n.name},(0,at.createElement)("code",null,n.name)," \xB7 ",a,o)});return(0,at.createElement)("section",{key:e.id},(0,at.createElement)("strong",null,e.name," \xB7 ",e.enabled?pg[e.state]??e.state:"\u8BE5\u6210\u5458\u5DF2\u505C\u7528",e.readOnly?" \xB7 \u53EA\u8BFB":""),t.length?(0,at.createElement)("ul",null,t):(0,at.createElement)("p",null,"\u6682\u65E0\u5DF2\u6302\u8F7D\u5DE5\u5177\u3002"))}var ue=Re(Pe(),1);var gg=2e3,mg=1600,fg=24,Zd=`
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
`;function hg({since:e}){let[t,n]=(0,ue.useState)(Date.now);return(0,ue.useEffect)(()=>{let a=setInterval(()=>n(Date.now()),1e3);return()=>clearInterval(a)},[]),Number.isFinite(e)?(0,ue.createElement)("span",{className:"gb-background-clock",title:new Date(e).toLocaleString()},v("Running for {time}",{time:Jr(Math.max(1e3,t-e))})):null}function vg({text:e,label:t}){let[n,a]=(0,ue.useState)(!1);return(0,ue.useEffect)(()=>{if(!n)return;let o=setTimeout(()=>a(!1),mg);return()=>clearTimeout(o)},[n]),(0,ue.createElement)("button",{type:"button",className:"gb-background-action",onClick:()=>{Ri(e).then(()=>a(!0),()=>{})}},n?v("Copied"):t)}function yg({actions:e,sessionId:t,task:n,open:a}){let[o,r]=(0,ue.useState)(a),[s,c]=(0,ue.useState)({}),[l,i]=(0,ue.useState)(0),d=(0,ue.useRef)(null),u=(0,ue.useRef)(!0);(0,ue.useEffect)(()=>{if(!o)return;let g=0,b=new AbortController,h=async()=>{try{let f=await e.backgroundOutput(t,n.id,b.signal);c({answer:f})}catch(f){if(b.signal.aborted)return;c(y=>({answer:y.answer,failed:f?.message||v("Could not read the output")}));return}b.signal.aborted||(g=setTimeout(h,gg))};return h(),()=>{b.abort(),clearTimeout(g)}},[o,t,n.id,l]),(0,ue.useLayoutEffect)(()=>{let g=d.current;g&&u.current&&(g.scrollTop=g.scrollHeight)},[s.answer?.output]);let m=s.answer;return(0,ue.createElement)("details",{className:"gb-background-output",open:o,onToggle:g=>r(g.currentTarget.open)},(0,ue.createElement)("summary",null,v("Recent output")),o&&(m===void 0&&!s.failed?(0,ue.createElement)("p",{className:"gb-background-note",role:"status"},v("Loading\u2026")):(0,ue.createElement)("div",{className:"gb-background-section"},m!==void 0&&(0,ue.createElement)("pre",{ref:d,className:"gb-execution-code",tabIndex:0,"data-gb-background-output":n.id,onScroll:g=>{let b=g.currentTarget;u.current=b.scrollHeight-b.scrollTop-b.clientHeight<fg}},m.output===""?v("No output yet"):m.output),m?.truncated&&(0,ue.createElement)("p",{className:"gb-background-note"},v("Showing the last {size} of {total}",{size:Ho(m.shownBytes),total:Ho(m.totalBytes)})),s.failed&&(0,ue.createElement)("p",{className:"gb-background-error",role:"alert"},s.failed," ",(0,ue.createElement)("button",{type:"button",className:"gb-background-action",onClick:()=>i(g=>g+1)},v("Retry"))))))}function wg({actions:e,sessionId:t,task:n}){let[a,o]=(0,ue.useState)("idle"),[r,s]=(0,ue.useState)(""),c=async()=>{o("stopping"),s("");try{await e.stopBackgroundTask(t,n.id)}catch(l){s(l?.message||v("Could not stop the task")),o("idle")}};return(0,ue.createElement)("div",{className:"gb-background-stop"},a==="confirm"&&(0,ue.createElement)("p",null,v("Stopping ends the command. The Bot is told and may reply.")),a==="idle"&&(0,ue.createElement)("button",{type:"button",className:"gb-background-action","data-danger":"","data-gb-background-stop":n.id,onClick:()=>o("confirm")},v("Stop task")),a==="confirm"&&(0,ue.createElement)("button",{type:"button",className:"gb-background-action","data-danger":"","data-gb-background-confirm":n.id,onClick:c},v("Confirm stop")),a==="confirm"&&(0,ue.createElement)("button",{type:"button",className:"gb-background-action",onClick:()=>o("idle")},v("Cancel")),a==="stopping"&&(0,ue.createElement)("button",{type:"button",className:"gb-background-action",disabled:!0},v("Stopping\u2026")),r&&(0,ue.createElement)("p",{className:"gb-background-error",role:"alert"},r))}function xg({actions:e,sessionId:t,task:n,outputOpen:a,readOnly:o}){let r=ri(n.kind,v),s=si(n,v);return(0,ue.createElement)("li",{className:"gb-background-task","data-kind":n.kind,"data-gb-background-task":n.id},(0,ue.createElement)("div",{className:"gb-background-head"},(0,ue.createElement)("span",{className:"gb-background-kind"},r),(0,ue.createElement)("span",{className:"gb-background-title"},s),n.agent&&(0,ue.createElement)("span",{className:"gb-background-agent"},n.agent),(0,ue.createElement)(hg,{since:n.since})),n.command&&(0,ue.createElement)("section",{className:"gb-background-section"},(0,ue.createElement)("header",null,(0,ue.createElement)("h4",null,v("Command")),(0,ue.createElement)(vg,{text:n.command,label:v("Copy command")})),(0,ue.createElement)("pre",{className:"gb-execution-code",tabIndex:0,"data-gb-background-command":n.id},n.command)),n.output&&(0,ue.createElement)(yg,{actions:e,sessionId:t,task:n,open:a}),n.stop&&!o&&(0,ue.createElement)(wg,{key:n.id,actions:e,sessionId:t,task:n}))}function eu({sessionId:e,useWork:t,readOnly:n,actions:a}){let o=t(c=>JSON.stringify(c.background?.[e]??[])),r=(0,ue.useMemo)(()=>ai({background:{[e]:JSON.parse(o)}},e),[o,e]),s=r.length===1;return(0,ue.createElement)(Ft,{title:v("Background tasks"),close:a.closeBackgroundTasks,closeLabel:v("Close"),wide:!0},(0,ue.createElement)("div",{className:"gb-background","data-gb-background-tasks":e},(0,ue.createElement)("p",{className:"gb-background-note",role:"status"},r.length===0?v("All background tasks have ended"):v("Replies when done")),r.length>0&&(0,ue.createElement)("ul",{className:"gb-background-list"},r.map(c=>(0,ue.createElement)(xg,{key:c.id,actions:a,sessionId:e,task:c,outputOpen:s,readOnly:n})))))}var it=Re(Pe(),1);function kg({source:e,retry:t,navigation:n}){let a=(0,it.useSyncExternalStore)(e.subscribe,e.read,e.read),o=(0,it.useId)();if(!a)return null;let r=a.mode==="starting";return(0,it.createElement)("div",{className:"gb-theme gb-runtime","data-godbot-runtime":a.mode},(0,it.createElement)("dialog",{open:!0,className:"gb-modal","aria-labelledby":o,"aria-busy":r||void 0},(0,it.createElement)("header",{className:"gb-modal-head"},(0,it.createElement)("img",{className:"gb-runtime-mark",src:or,alt:""}),(0,it.createElement)("h2",{id:o},"Godbot \u56E2\u961F")),(0,it.createElement)("div",{className:"gb-modal-body"},r?(0,it.createElement)("p",{className:"gb-runtime-lead",role:"status"},(0,it.createElement)("span",{className:"gb-runtime-spin","aria-hidden":!0}),"\u6B63\u5728\u8FDE\u63A5\u56E2\u961F\u5DE5\u4F5C\u53F0\u2026"):(0,it.createElement)("p",{className:"gb-runtime-lead"},"\u56E2\u961F\u5DE5\u4F5C\u53F0\u6682\u65F6\u65E0\u6CD5\u6253\u5F00"),r?a.message&&(0,it.createElement)("small",null,a.message):(0,it.createElement)("p",{className:"gb-modal-note",role:"alert"},a.message||"\u6CA1\u6709\u6536\u5230 Godbot Host \u7684\u8FD0\u884C\u72B6\u6001\u3002"),(0,it.createElement)("div",{className:"gb-modal-actions"},(0,it.createElement)("button",{type:"button",onClick:n.back},"\u8FD4\u56DE dsh"),!r&&(0,it.createElement)("button",{type:"button",className:"gb-modal-primary",onClick:t},"\u91CD\u65B0\u8FDE\u63A5")))))}function tu(e,t,n,a){let o={mode:"starting"},r=!0,s,c,l=0,i=new Set,d={read:()=>o,subscribe(b){return i.add(b),()=>i.delete(b)}};function u(b){o=b;for(let h of i)h()}let m=e.slots.inject("shell.overlay",()=>e.slots.register({name:"shell.overlay",id:"godbot-runtime",order:100},()=>(0,it.createElement)(kg,{source:d,navigation:n,retry:g})));async function g(){clearTimeout(s),c?.(),c=void 0;let b=++l;u({mode:"starting"});try{let h=await t.snapshot();if(!r||b!==l)return;let f=h.workspaceRuntime??{mode:"unavailable",message:"\u5F53\u524D Godbot Host \u5C1A\u672A\u63D0\u4F9B\u56E2\u961F\u8FD0\u884C\u72B6\u6001\u3002"};f.mode==="embedded"?c=a(y=>{r&&u(y?{mode:"unavailable",message:y.message}:null)}):(u(f),f.mode==="starting"&&(s=setTimeout(g,1300)))}catch(h){r&&b===l&&u({mode:"unavailable",message:h.message||String(h)})}}return g(),()=>{r=!1,clearTimeout(s),c?.(),m(),i.clear()}}function nu(e,t){let n=!0;return(a,o)=>{let r=c=>c&&(a.byId[c]||a.roomsById[c]||a.agentOf[c]);if(!n)return o??a.mainBotId;n=!1;let s=a.byId[e];return s?s.sessionId??s.id??e:[e,o,t].find(r)??a.mainBotId}}var Ge=Re(Pe(),1);var Ue=Re(Pe(),1);var ou={dailyTokens:"\u6BCF\u65E5 token",monthlyTokens:"\u6BCF\u6708 token",dailyUsd:"\u6BCF\u65E5\u4F30\u7B97\u7F8E\u5143",monthlyUsd:"\u6BCF\u6708\u4F30\u7B97\u7F8E\u5143"};function au({client:e,bots:t,models:n}){let[a,o]=(0,Ue.useState)("profile"),[r,s]=(0,Ue.useState)(null),[c,l]=(0,Ue.useState)(""),[i,d]=(0,Ue.useState)(!1);async function u(g,b){d(!0),l("");try{let h=await e.dispatch({action:b?"budget.configure":"budget.view",subject:g,settings:b});s(h),o(g)}catch(h){l(h.message)}finally{d(!1)}}(0,Ue.useEffect)(()=>{u("profile")},[e]);let m=r?.settings;return(0,Ue.createElement)("div",{className:"gb-card"},(0,Ue.createElement)("form",{className:"gb-form",onSubmit:g=>{g.preventDefault(),u(new FormData(g.currentTarget).get("subject"))}},We("\u9002\u7528\u8303\u56F4",(0,Ue.createElement)("select",{name:"subject",defaultValue:a,required:!0},(0,Ue.createElement)("option",{value:"profile"},"\u6574\u4E2A profile"),t.map(g=>(0,Ue.createElement)("option",{key:g.id,value:g.id},g.name)))),(0,Ue.createElement)("button",{disabled:i},"\u67E5\u770B\u7528\u91CF\u4E0E\u8BBE\u7F6E")),c&&(0,Ue.createElement)("p",{role:"alert",className:"gb-error"},c),m&&(0,Ue.createElement)("form",{key:r.subject+"-"+JSON.stringify(m),className:"gb-form",onSubmit:g=>{g.preventDefault();try{let b=new FormData(g.currentTarget),h={stops:b.get("stops")};for(let y of Object.keys(ou))b.get(y)&&(h[y]=Number(b.get(y)));a==="profile"&&(h.rates=JSON.parse(b.get("rates")||"{}"));let f=n.find(y=>y.provider+"/"+y.model===b.get("backup"));f&&(h.backup={provider:f.provider,model:f.model}),u(a,h)}catch(b){l(b.message)}}},(0,Ue.createElement)("p",null,"UTC \u4ECA\u65E5 "+r.daily.tokens+" token \xB7 \u672C\u6708 "+r.monthly.tokens+" token \xB7 \u5DF2\u5B9A\u4EF7\u90E8\u5206\u7EA6 $"+r.monthly.estimatedUsd.toFixed(4)),(0,Ue.createElement)("p",null,"\u672C\u6708\u672A\u5B9A\u4EF7 "+r.monthly.unpricedCalls+" \u6B21\uFF0C\u672A\u62A5\u544A\u7528\u91CF "+r.monthly.unreported+" \u8F6E\u3002"),...(r.deferred??[]).map(g=>(0,Ue.createElement)("p",{key:g.id},g.status==="unknown"?"\u6295\u9012\u7ED3\u679C\u5F85\u6838\u5BF9 \xB7 "+g.sessionId:"\u5DF2\u6682\u7F13 \xB7 "+g.sessionId+" \xB7 "+g.limit+" \xB7 "+new Date(g.resetsAt).toLocaleString())),...(r.fallback??[]).map(g=>(0,Ue.createElement)("p",{key:g.from},g.active?g.from+" \u989D\u5EA6\u5DF2\u7528\u5C3D\uFF0C\u6B63\u5728\u4F7F\u7528 "+g.backup+"\u3002\u4E0B\u6B21\u5C1D\u8BD5\u539F\u6A21\u578B "+new Date(g.until).toLocaleString():g.recoveredAt?"\u5DF2\u6062\u590D "+g.from+" \xB7 "+new Date(g.recoveredAt).toLocaleString():"\u7B49\u5F85\u4E0B\u4E00\u6B21\u8C03\u7528\u6838\u5BF9 "+g.from)),...Object.entries(ou).map(([g,b])=>(0,Ue.createElement)("label",{key:g,className:"gb-field"},b,(0,Ue.createElement)("input",{name:g,type:"number",min:0,step:g.endsWith("Usd")?"any":"1",defaultValue:m[g]??"",placeholder:"\u65E0\u9650\u5236"}))),We("\u8FBE\u5230\u4E0A\u9650\u65F6\u6682\u505C",(0,Ue.createElement)("select",{name:"stops",defaultValue:m.stops??"unattended"},(0,Ue.createElement)("option",{value:"unattended"},"\u65E0\u4EBA\u503C\u5B88\u7684\u65B0\u4EFB\u52A1"),(0,Ue.createElement)("option",{value:"all"},"\u6240\u6709\u65B0\u4EFB\u52A1"))),a==="profile"?We("\u6A21\u578B\u4F30\u4EF7\uFF08\u6BCF\u767E\u4E07 token \u7F8E\u5143\uFF09",(0,Ue.createElement)("textarea",{name:"rates",defaultValue:JSON.stringify(m.rates??{},null,2),placeholder:'{"provider/model":{"input":1,"output":2}}'})):We("\u786E\u8BA4\u6A21\u578B\u989D\u5EA6\u8017\u5C3D\u65F6\u4F7F\u7528",(0,Ue.createElement)("select",{name:"backup",defaultValue:m.backup?m.backup.provider+"/"+m.backup.model:""},(0,Ue.createElement)("option",{value:""},"\u7B49\u5F85\u539F\u6A21\u578B\u6062\u590D"),...n.filter(g=>!g.provider.startsWith("local-")).map(g=>{let b=g.provider+"/"+g.model;return(0,Ue.createElement)("option",{key:b,value:b},b)}))),(0,Ue.createElement)("button",{disabled:i},"\u4FDD\u5B58\u7528\u91CF\u7B56\u7565")))}var _e=Re(Pe(),1);function ru({client:e,team:t}){let[n,a]=(0,_e.useState)(null),[o,r]=(0,_e.useState)(null),[s,c]=(0,_e.useState)(""),[l,i]=(0,_e.useState)(!1),d=(b,h={})=>e.dispatch({action:"automation."+b,teamId:t.id,...h}),u=async()=>a(await d("list")),m=async(b,h)=>{i(!0),c(""),r(null);try{let f=await d(b,h);f.token&&r(f),await u()}catch(f){c(f.message)}finally{i(!1)}},g=(b,h,...f)=>(0,_e.createElement)("form",{className:"gb-form",onSubmit:y=>{y.preventDefault(),l||m(b,h(new FormData(y.currentTarget)))}},...f);return(0,_e.createElement)("details",{className:"gb-card",onToggle:b=>{b.currentTarget.open?u().catch(h=>c(h.message)):r(null)}},(0,_e.createElement)("summary",null,"CI \u51ED\u636E"),(s||n?.listenError)&&(0,_e.createElement)("p",{role:"alert",className:"gb-error"},s||n.listenError),n?.url&&(0,_e.createElement)("p",null,"GODBOT_URL ",(0,_e.createElement)("code",null,n.url)),g("grant",b=>({label:b.get("name"),scopes:b.getAll("scope"),targetId:b.get("targetId")}),We("\u51ED\u636E\u540D\u79F0",(0,_e.createElement)("input",{name:"name",required:!0})),We("\u51ED\u636E\u6267\u884C\u76EE\u6807",(0,_e.createElement)("select",{name:"targetId"},(0,_e.createElement)("option",{value:""},"\u5DE5\u4F5C\u533A\u4EFB\u52A1\u548C\u5DE5\u4F5C\u6D41"),...(n?.targets??[]).map(b=>(0,_e.createElement)("option",{key:b.id,value:b.id},(b.id.startsWith("room/")?"\u7FA4\u804A \xB7 ":"Bot \xB7 ")+b.name)))),yt(...[["run","\u6D3E\u5DE5"],["inspect","\u67E5\u770B\u4E0E\u7B49\u5F85"],["export","\u5BFC\u51FA\u8BC1\u636E"]].map(([b,h])=>(0,_e.createElement)("label",{key:b},(0,_e.createElement)("input",{type:"checkbox",name:"scope",value:b,defaultChecked:!0}),h))),(0,_e.createElement)("button",{type:"submit",disabled:l},"\u7B7E\u53D1\u51ED\u636E")),...(n?.grants??[]).filter(b=>!b.revoked).map(b=>(0,_e.createElement)("div",{key:b.id,className:"gb-row"},(0,_e.createElement)("span",null,b.label+" \xB7 "+b.scopes.join(", ")),De("\u64A4\u9500",()=>{m("revoke",{id:b.id})},{disabled:l}))),...(n?.reviews??[]).map(b=>(0,_e.createElement)("section",{key:b.taskId},(0,_e.createElement)("h4",null,b.title+" \xB7 "+b.targetId+" \xB7 R"+b.revision),(0,_e.createElement)("pre",null,b.evidence),g("fullReview",h=>({runId:b.runId,taskId:b.taskId,revision:b.revision,...Object.fromEntries(h)}),We("\u5904\u7406\u51B3\u5B9A",(0,_e.createElement)("select",{name:"decision"},(0,_e.createElement)("option",{value:"accept"},"\u9A8C\u6536\u672C\u9879\u7ED3\u679C"),(0,_e.createElement)("option",{value:"rework"},"\u9000\u56DE\u5E76\u91CD\u65B0\u6267\u884C\u6574\u6B21\u4EFB\u52A1"))),We("\u9A8C\u6536\u610F\u89C1",(0,_e.createElement)("input",{name:"evidence",required:!0})),(0,_e.createElement)("button",{type:"submit",disabled:l},"\u63D0\u4EA4\u9A8C\u6536")))),De("\u5237\u65B0 CI \u72B6\u6001",()=>{u().catch(b=>c(b.message))}),o&&(0,_e.createElement)("div",{role:"status"},(0,_e.createElement)("p",null,"\u5C06\u4EE5\u4E0B\u51ED\u636E\u4FDD\u5B58\u5230 GODBOT_TOKEN_FILE\u3002\u4EC5\u663E\u793A\u4E00\u6B21\u3002"),(0,_e.createElement)("code",null,o.url),(0,_e.createElement)("pre",{"data-sensitive":!0},o.token),De("\u5DF2\u4FDD\u5B58",()=>r(null))))}var V=Re(Pe(),1);var tt=Re(Pe(),1);function wo(e,t){if(typeof e!="string"||!e.trim())throw new Error(t+" is required");return e.trim()}function Sg(e,t){if(!Array.isArray(e.nodes)||!e.nodes.length)throw new Error("A workflow needs at least one node");if(!Array.isArray(e.edges))throw new Error("Workflow edges must be an array");let n=new Map,a=new Map,o=e.nodes.map(l=>{let i=wo(l?.id,"Node ID");if(n.has(i))throw new Error("Duplicate workflow node ID");if(n.set(i,[]),a.set(i,[]),!t.has(l.ownerId))throw new Error("Workflow node owner does not belong to this team");let d=l.join??"all";if(!["all","any"].includes(d))throw new Error("Workflow join must be all or any");return{id:i,ownerId:l.ownerId,title:wo(l.title,"Node title"),criteria:wo(l.criteria,"Acceptance criteria"),join:d}}),r=e.edges.map(l=>{if(!l||!n.has(l.to)||!a.has(l.from))throw new Error("Workflow edge references an unknown node");if(l.from===l.to)throw new Error("A workflow node cannot depend on itself");let i=n.get(l.to);if(i.some(b=>b.from===l.from))throw new Error("Duplicate workflow edge");let{from:d,to:u,when:m}=l;if(!["accepted","contains","not-contains"].includes(m))throw new Error("Unknown workflow edge condition");if(m!=="accepted"&&(typeof l.value!="string"||!l.value.trim()))throw new Error("A text condition needs a value");let g=m==="accepted"?{from:d,to:u,when:m}:{from:d,to:u,when:m,value:l.value};return i.push(g),a.get(d).push(u),g}),s=new Map(o.map(l=>[l.id,n.get(l.id).length])),c=o.filter(l=>!s.get(l.id)).map(l=>l.id);for(let l of c)for(let i of a.get(l))s.set(i,s.get(i)-1),s.get(i)||c.push(i);if(c.length!==o.length)throw new Error("Workflow dependencies contain a cycle");return{name:wo(e.name,"Workflow name"),nodes:o,edges:r,incoming:n,order:c}}function su(e,t){let{name:n,nodes:a,edges:o}=Sg(e,t);return{name:n,nodes:a,edges:o}}var iu="godbot-workflows/v1";function Oa(e,t,n=a=>a){return{name:n(e.name),nodes:e.nodes.map(({id:a,title:o,criteria:r,ownerId:s,join:c})=>{let l=t.get(s);if(!l)throw new Error("\u8BF7\u9009\u62E9\u6BCF\u4E2A\u5DE5\u4F5C\u6D41\u8282\u70B9\u7684\u8D1F\u8D23\u4EBA\u3002");return{id:a,title:n(o),criteria:n(r),ownerId:l,join:c}}),edges:e.edges.map(({from:a,to:o,when:r,value:s})=>r==="accepted"?{from:a,to:o,when:r}:{from:a,to:o,when:r,value:n(s)})}}function lu(e,t){let n=new Set(e.nodes.map(r=>r.ownerId)),a=new Map,o=[];for(let r of t){if(!n.has(r.id))continue;let s="bot-"+o.length;a.set(r.id,s),o.push({ref:s,name:r.name})}return{format:iu,bots:o,workflows:[Oa(e,a)]}}function cu(e){let t=JSON.parse(e);if(![iu,"godbot-team/v1"].includes(t?.format))throw new Error("\u8BF7\u9009\u62E9 Godbot \u5DE5\u4F5C\u6D41\u6216\u56E2\u961F\u6A21\u677F\u6587\u4EF6\u3002");if(!Array.isArray(t.bots)||!t.bots.length||t.bots.length>256)throw new Error("\u6A21\u677F\u7F3A\u5C11\u6709\u6548\u7684\u6210\u5458\u6E05\u5355\u3002");let n=new Set,a=t.bots.map(({ref:o,name:r})=>{if(typeof o!="string"||!/^[a-z][a-z0-9-]{0,45}$/.test(o)||n.has(o)||typeof r!="string"||!r.trim())throw new Error("\u6A21\u677F\u5305\u542B\u91CD\u590D\u6216\u65E0\u6548\u7684\u6210\u5458\u3002");return n.add(o),{ref:o,name:r}});if(!Array.isArray(t.workflows)||!t.workflows.length||t.workflows.length>100)throw new Error("\u8BF7\u9009\u62E9\u5305\u542B\u5DE5\u4F5C\u6D41\u7684\u6A21\u677F\u6587\u4EF6\u3002");return{bots:a,workflows:t.workflows.map(o=>su(o,n))}}function Ng(e,t){let n=lu(e,t),a=URL.createObjectURL(new Blob([JSON.stringify(n,null,2)],{type:"application/json"})),o=document.createElement("a");o.href=a,o.download="godbot-workflow.json",o.click(),setTimeout(()=>URL.revokeObjectURL(a),1e3)}function du({teamId:e,bots:t,workflow:n,client:a,onImported:o}){let[r,s]=(0,tt.useState)(null),[c,l]=(0,tt.useState)(0),[i,d]=(0,tt.useState)(new Map),[u,m]=(0,tt.useState)(""),[g,b]=(0,tt.useState)(!1),h=(0,tt.useRef)(0),f=(0,tt.useRef)(!1),y=(0,tt.useRef)(null);(0,tt.useEffect)(()=>()=>{h.current++},[e]);let x=r?.workflows[c],k=new Set(x?.nodes.map(A=>A.ownerId)),I=r?.bots.filter(A=>k.has(A.ref))??[];async function N(A){let $=++h.current;if(m(""),s(null),!!A)try{if(A.size>4e6)throw new Error("\u6A21\u677F\u6587\u4EF6\u8D85\u8FC7 4 MB\u3002");let z=cu(await A.text());if($!==h.current)return;s(z),l(0),d(new Map(z.bots.map(W=>[W.ref,t.find(oe=>oe.name===W.name)?.id??""]))),y.current=null}catch(z){$===h.current&&m(z.message)}}async function B(){if(f.current)return;let A=h.current;f.current=!0,b(!0),m("");try{let $=Oa(x,i),z=JSON.stringify([e,$]);y.current?.key!==z&&(y.current={key:z,id:crypto.randomUUID()});let W=await a.dispatch({action:"workflow.save",teamId:e,...$,requestId:y.current.id});if(A!==h.current)return;await o(W),A===h.current&&s(null)}catch($){A===h.current&&m($.message)}finally{f.current=!1,A===h.current&&b(!1)}}return(0,tt.createElement)("div",{className:"gb-stack"},yt(n&&De("\u5BFC\u51FA\u5DE5\u4F5C\u6D41\u6A21\u677F",()=>{try{Ng(n,t),m("")}catch(A){m(A.message)}}),(0,tt.createElement)("label",{className:"gb-workflow-file"},"\u5BFC\u5165\u5DE5\u4F5C\u6D41\u6A21\u677F",(0,tt.createElement)("input",{type:"file",accept:".json,application/json",disabled:g,onChange:A=>{let $=A.target.files[0];A.target.value="",N($)}}))),x&&(0,tt.createElement)("section",{className:"gb-card gb-form","aria-label":"\u5DE5\u4F5C\u6D41\u6A21\u677F\u9884\u89C8"},(0,tt.createElement)("h3",null,"\u5BFC\u5165\u5DE5\u4F5C\u6D41"),r.workflows.length>1?We("\u9009\u62E9\u6A21\u677F\u4E2D\u7684\u5DE5\u4F5C\u6D41",(0,tt.createElement)("select",{value:c,disabled:g,onChange:A=>l(Number(A.target.value))},r.workflows.map((A,$)=>It(String($),A.name)))):(0,tt.createElement)("strong",null,x.name),(0,tt.createElement)("p",null,x.nodes.length+" \u4E2A\u8282\u70B9 \xB7 "+x.edges.length+" \u6761\u8FDE\u7EBF"),I.map(A=>(0,tt.createElement)("label",{key:A.ref,className:"gb-field"},(0,tt.createElement)("span",null,A.name+" \u5BF9\u5E94\u7684 Bot"),(0,tt.createElement)("select",{value:i.get(A.ref)??"",disabled:g,onChange:$=>{let z=$.target.value;d(W=>new Map(W).set(A.ref,z))}},It("","\u9009\u62E9\u8D1F\u8D23 Bot"),t.map($=>It($.id,$.name))))),yt(De("\u4FDD\u5B58\u5BFC\u5165\u7684\u5DE5\u4F5C\u6D41",B,{className:"gb-primary",disabled:g||I.some(A=>!i.get(A.ref))}),De("\u53D6\u6D88\u5BFC\u5165",()=>{s(null),m("")},{disabled:g}))),u&&(0,tt.createElement)("p",{role:"alert",className:"gb-error"},u))}var uu=`.gb-workflows { margin-block-end: 14px; }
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
`;var Pa={accepted:"\u9A8C\u6536\u901A\u8FC7",contains:"\u9A8C\u6536\u8BC1\u636E\u5305\u542B","not-contains":"\u9A8C\u6536\u8BC1\u636E\u4E0D\u5305\u542B"},Tg={all:"\u5168\u90E8\u6761\u4EF6\u6EE1\u8DB3",any:"\u4EFB\u4E00\u6761\u4EF6\u6EE1\u8DB3"},ko={pending:"\u5F85\u6D3E\u5DE5",skipped:"\u5DF2\u8DF3\u8FC7","needs-review":"\u5F85\u9A8C\u6536",running:"\u8FD0\u884C\u4E2D",completed:"\u5DF2\u5B8C\u6210"},yn=()=>({from:"",to:"",when:"accepted",value:""}),So=156,zn=58,$n=72,Ba=34,xo=24;function Eg(e,t){let n=new Map(e.map(u=>[u.id,[]])),a=new Map(e.map(u=>[u.id,0])),o=new Map(e.map(u=>[u.id,0]));for(let u of t)n.get(u.from).push(u.to),a.set(u.to,a.get(u.to)+1);let r=e.filter(u=>!a.get(u.id)).map(u=>u.id);for(let u of r)for(let m of n.get(u))o.set(m,Math.max(o.get(m),o.get(u)+1)),a.set(m,a.get(m)-1),a.get(m)||r.push(m);let s=[];for(let u of e)(s[o.get(u.id)]??=[]).push(u);let c=Math.max(1,...s.map(u=>u.length)),l=new Map;for(let u of t)o.get(u.to)>o.get(u.from)+1&&l.set(u,14+l.size*12);let i=xo+l.size*12,d=new Map;return s.forEach((u,m)=>{u.forEach((g,b)=>d.set(g.id,{x:xo+m*(So+$n),y:i+(b+(c-u.length)/2)*(zn+Ba)}))}),{positions:d,lanes:l,width:xo*2+Math.max(1,s.length)*(So+$n)-$n,height:xo+i+c*(zn+Ba)-Ba}}function Ig(e,t,n){if(!e.some(o=>o.id===n.from)||!e.some(o=>o.id===n.to))return"\u8BF7\u9009\u62E9\u8FDE\u7EBF\u7684\u8D77\u70B9\u548C\u7EC8\u70B9\u3002";if(n.from===n.to)return"\u8D77\u70B9\u548C\u7EC8\u70B9\u4E0D\u80FD\u662F\u540C\u4E00\u8282\u70B9\u3002";if(t.some(o=>o.from===n.from&&o.to===n.to))return"\u8FD9\u4E24\u4E2A\u8282\u70B9\u4E4B\u95F4\u5DF2\u6709\u8FDE\u7EBF\u3002";if(n.when!=="accepted"&&!n.value.trim())return"\u8BF7\u8F93\u5165\u8981\u5339\u914D\u7684\u9A8C\u6536\u8BC1\u636E\u6587\u672C\u3002";let a=new Set([n.to]);for(let o of a){if(o===n.from)return"\u6B64\u8FDE\u7EBF\u4F1A\u5F62\u6210\u5FAA\u73AF\uFF0C\u8BF7\u66F4\u6362\u8282\u70B9\u3002";for(let r of t)r.from===o&&a.add(r.to)}return""}function pu({nodes:e,edges:t,bots:n,selected:a,picking:o,onNode:r,onEdge:s,disabled:c,execution:l}){let{positions:i,lanes:d,width:u,height:m}=(0,V.useMemo)(()=>Eg(e,t),[e,t]),g="gb-arrow-"+(0,V.useId)().replace(/[^a-zA-Z0-9_-]/g,"");return e.length?(0,V.createElement)("div",{className:"gb-flow-scroll",role:"group","aria-label":l?"\u672C\u6B21\u8FD0\u884C\u7684\u8282\u70B9\u56FE":"\u5DE5\u4F5C\u6D41\u8282\u70B9\u56FE",tabIndex:0},(0,V.createElement)("div",{className:"gb-flow-canvas",style:{width:u,height:m}},(0,V.createElement)("svg",{className:"gb-flow-wires",width:u,height:m,"aria-hidden":!0},(0,V.createElement)("defs",null,(0,V.createElement)("marker",{id:g,markerWidth:8,markerHeight:8,refX:7,refY:4,orient:"auto"},(0,V.createElement)("path",{d:"M0,0 L8,4 L0,8 z",fill:"var(--bt-ink-2)"}))),t.map((b,h)=>{let f=i.get(b.from),y=i.get(b.to),x=f.x+So,k=f.y+zn/2,I=y.x-3,N=y.y+zn/2,B=d.get(b),A=B===void 0?`M ${x} ${k} C ${x+$n/2} ${k}, ${I-$n/2} ${N}, ${I} ${N}`:`M ${x} ${k} H ${x+12} V ${B} H ${I-12} V ${N} H ${I}`;return(0,V.createElement)("g",{key:b.from+"/"+b.to},(0,V.createElement)("path",{d:A,fill:"none",stroke:"var(--bt-ink-2)",strokeWidth:1.7,strokeDasharray:b.when==="accepted"?void 0:"5 4",markerEnd:"url(#"+g+")"}),(0,V.createElement)("path",{d:A,fill:"none",stroke:"transparent",strokeWidth:14,className:"gb-flow-hit",style:l?{cursor:"default"}:void 0,onClick:()=>{c||s?.(h)}},(0,V.createElement)("title",null,Pa[b.when]+(b.value?" \xB7 "+b.value:""))))})),e.map(b=>{let h=i.get(b.id),f=l?.get(b.id),y=b.title||"\u672A\u547D\u540D\u8282\u70B9",x=l?ko[f?.status]||An(f?.status):n.find(k=>k.id===b.ownerId)?.name??"\u5F85\u6307\u5B9A\u8D1F\u8D23\u4EBA";return De((0,V.createElement)("span",null,(0,V.createElement)("strong",null,y),(0,V.createElement)("small",null,x)),()=>r(b.id),{key:b.id,className:"gb-flow-node",style:{left:h.x,top:h.y,width:So,height:zn},"aria-label":l?"\u67E5\u770B\u8282\u70B9\u4EFB\u52A1 "+y+" \xB7 "+x:(o?"\u8FDE\u63A5\u5230 ":"\u9009\u62E9\u8282\u70B9 ")+y,"aria-pressed":l?void 0:a===b.id,"data-run-status":f?.status,disabled:c||o===b.id||l&&!f?.taskId})}))):Xt("\u6DFB\u52A0\u7B2C\u4E00\u4E2A\u8282\u70B9\uFF0C\u6307\u5B9A\u8D1F\u8D23 Bot\u548C\u9A8C\u6536\u6807\u51C6\u3002")}function Ag({runs:e,workflow:t,tasks:n,onTask:a,activeId:o,onSelect:r}){let s=e.filter(d=>d.workflowId===t.id),c=s.find(d=>d.id===o)??s[0],l=new Set(n.map(d=>d.id)),i=new Map(c?.nodes.map(d=>[d.nodeId,{status:d.status,taskId:l.has(d.taskId)?d.taskId:null}]));return(0,V.createElement)("section",{className:"gb-stack gb-flow-history","aria-label":"\u5DE5\u4F5C\u6D41\u8FD0\u884C\u8BB0\u5F55"},(0,V.createElement)("h3",null,"\u8FD0\u884C\u8BB0\u5F55"),s.length?(0,V.createElement)(V.Fragment,null,We("\u9009\u62E9\u8FD0\u884C\u8BB0\u5F55",(0,V.createElement)("select",{value:c.id,onChange:d=>r(d.target.value)},s.map(d=>It(d.id,(ao(d.createdAt)||d.id.slice(0,8))+" \xB7 v"+d.workflowRevision+" \xB7 "+(ko[d.status]||An(d.status)))))),(0,V.createElement)("div",{key:"details",className:"gb-stack"},yt(Xo(c.status,ko[c.status]||An(c.status)),(0,V.createElement)("small",null,c.id)),c.definition&&(0,V.createElement)("details",{className:"gb-flow-run-graph"},(0,V.createElement)("summary",null,"\u672C\u6B21\u8FD0\u884C\u7684\u6D41\u7A0B\u56FE"),(0,V.createElement)("small",null,c.name+" \xB7 v"+c.workflowRevision),(0,V.createElement)(pu,{nodes:c.definition.nodes,edges:c.definition.edges,execution:i,onNode:d=>a(i.get(d).taskId)})),(0,V.createElement)("ul",{className:"gb-flow-run-nodes"},c.nodes.map(d=>{let u=n.find(g=>g.id===d.taskId),m=d.title||u?.title||t.nodes.find(g=>g.id===d.nodeId)?.title||d.nodeId;return(0,V.createElement)("li",{key:d.nodeId},(0,V.createElement)("span",null,m),Xo(d.status,ko[d.status]||An(d.status)),d.taskId&&De("\u67E5\u770B\u4EFB\u52A1",()=>a(d.taskId),{"aria-label":"\u67E5\u770B\u4EFB\u52A1 "+m,disabled:!u}))})))):Xt("\u8FD9\u4E2A\u5DE5\u4F5C\u6D41\u8FD8\u6CA1\u6709\u8FD0\u884C\u8BB0\u5F55\u3002"))}function bu({workspace:e,bots:t,tasks:n,client:a,refresh:o,readOnly:r,onTask:s,focusWorkflowId:c,focusRunId:l,onLocate:i}){let[d,u]=(0,V.useState)(null),[m,g]=(0,V.useState)(null),[b,h]=(0,V.useState)(!1),[f,y]=(0,V.useState)(""),[x,k]=(0,V.useState)(yn),[I,N]=(0,V.useState)(null),[B,A]=(0,V.useState)(""),[$,z]=(0,V.useState)(null),[W,oe]=(0,V.useState)(!1),[ne,se]=(0,V.useState)(""),[ie,Le]=(0,V.useState)(""),[J,pe]=(0,V.useState)(""),[Oe,ve]=(0,V.useState)(l??""),[ze,je]=(0,V.useState)(0),[Ve]=(0,V.useState)(()=>{try{return Wt(window.sessionStorage)}catch{return Wt()}}),be=(0,V.useRef)(!1),ke=(0,V.useRef)(!1),Be=(0,V.useRef)(0),D=(0,V.useRef)(!1),T=e.id;(0,V.useEffect)(()=>(be.current=!0,()=>{be.current=!1}),[]),(0,V.useEffect)(()=>{let F=!0,ye;async function et(){let rt=Be.current;try{let nt=await a.dispatch({action:"workflow.list",teamId:T});if(!F||rt!==Be.current)return;u(nt),g(Rt=>Rt??nt.workflows.find(gt=>gt.id===c)??nt.workflows[0]??null),Le("")}catch(nt){F&&rt===Be.current&&Le(nt.message||String(nt))}finally{F&&(ye=setTimeout(et,document.hidden?3e4:3500))}}return et(),()=>{F=!1,clearTimeout(ye)}},[a,T,ze,c]);let S=d?.workflows.find(F=>F.id===m?.id),C=b?m:S??m??d?.workflows[0],_=C?.nodes.find(F=>F.id===f)??C?.nodes[0],U=W||r;function Z(){Be.current++,je(F=>F+1)}D.current=b&&(m.id||m.name||m.nodes.length);function le(F){y(F?.nodes[0]?.id??""),k(yn()),N(null),A(""),z(null),se(""),pe(""),ve("")}function xe(F){let ye=F?d.workflows.find(et=>et.id===F):{name:"",nodes:[],edges:[]};g(ye),h(!F),le(ye),F&&i?.(F)}function K(F){if(b&&(m.id||m.name||m.nodes.length))return z({id:F});xe(F)}function O(F){U||(h(!0),g({...C,...F}),se(""),pe(""))}function G(){let F="node-"+crypto.randomUUID(),ye={id:F,title:"\u8282\u70B9 "+(C.nodes.length+1),ownerId:t.find(et=>et.id===e.leadId)?.id??t[0]?.id??"",criteria:"",join:"all"};O({nodes:[...C.nodes,ye]}),y(F),A("")}function Fe(F){O({nodes:C.nodes.map(ye=>ye.id===_.id?{...ye,...F}:ye)})}function $e(){let F=C.nodes.filter(ye=>ye.id!==_.id);O({nodes:F,edges:C.edges.filter(ye=>ye.from!==_.id&&ye.to!==_.id)}),y(F[0]?.id??""),qe()}function qe(){k(yn()),N(null),A("")}function fe(F){b||O({});let ye=C.edges[F];k({...yn(),...ye}),N(F),A(""),se("")}function Me(F){B?(k({...yn(),from:B,to:F}),A(""),se("")):y(F)}function He(){let F=C.edges.filter((gt,St)=>St!==I),ye=Ig(C.nodes,F,x);if(ye)return se(ye);let{from:et,to:rt,when:nt}=x,Rt={from:et,to:rt,when:nt,...nt==="accepted"?{}:{value:x.value.trim()}};O({edges:I===null?[...F,Rt]:C.edges.map((gt,St)=>St===I?Rt:gt)}),qe()}async function tn(F,ye,et){if(!ke.current){ke.current=!0,oe(!0),pe(""),se("");try{let rt={action:F,teamId:T,...ye},nt=await Ve.begin(rt),Rt=await a.dispatch({...rt,requestId:nt.id});if(Ve.complete(nt),!be.current)return;et(Rt),Z(),o()}catch(rt){be.current&&(se(rt.message||String(rt)),Z())}finally{ke.current=!1,be.current&&oe(!1)}}}function Co(){if(!C.name.trim())return se("\u8BF7\u8F93\u5165\u5DE5\u4F5C\u6D41\u540D\u79F0\u3002");if(!C.nodes.length)return se("\u8BF7\u81F3\u5C11\u6DFB\u52A0\u4E00\u4E2A\u8282\u70B9\u3002");let F=C.nodes.find(gt=>!gt.title.trim()||!gt.criteria.trim()||!t.some(St=>St.id===gt.ownerId));if(F)return y(F.id),se("\u8BF7\u586B\u5199\u6240\u9009\u8282\u70B9\u7684\u540D\u79F0\u3001\u8D1F\u8D23\u4EBA\u548C\u9A8C\u6536\u6807\u51C6\u3002");if(x.from||x.to||I!==null)return se("\u8BF7\u5148\u5E94\u7528\u6216\u53D6\u6D88\u6B63\u5728\u7F16\u8F91\u7684\u8FDE\u7EBF\u3002");let{id:ye,revision:et,name:rt,nodes:nt,edges:Rt}=C;tn("workflow.save",{...ye?{id:ye,expectedRevision:et}:{},name:rt.trim(),nodes:nt,edges:Rt},gt=>{g(gt),u(St=>({workflows:[gt,...(St?.workflows??[]).filter(Pt=>Pt.id!==gt.id)],runs:St?.runs??[]})),h(!1),pe("\u5DF2\u4FDD\u5B58\u5DE5\u4F5C\u6D41 v"+gt.revision),i?.(gt.id)})}function To(){let{id:F,revision:ye}=C;tn("workflow.run",{id:F,expectedRevision:ye},et=>{u(rt=>({workflows:rt.workflows,runs:[et,...rt.runs.filter(nt=>nt.id!==et.id)]})),ve(et.id),pe("\u5DF2\u542F\u52A8\u5DE5\u4F5C\u6D41 v"+ye),i?.(F,et.id)})}function nn(F){u(ye=>({workflows:[F,...(ye?.workflows??[]).filter(et=>et.id!==F.id)],runs:ye?.runs??[]})),D.current||ke.current?z({id:F.id}):(g(F),h(!1),le(F),i?.(F.id)),Z()}let Nt={disabled:U},on=()=>[It("","\u8BF7\u9009\u62E9"),...C.nodes.map(F=>It(F.id,F.title||"\u672A\u547D\u540D\u8282\u70B9"))],Un=b&&S&&S.revision!==C.revision;function kt(F,ye){b||O({}),k({...x,[F]:ye}),se(""),A("")}return(0,V.createElement)("section",{className:"gb-section gb-stack gb-workflows","aria-label":"\u5DE5\u4F5C\u6D41"},(0,V.createElement)("style",null,uu),(0,V.createElement)("div",{className:"gb-sectionhead"},(0,V.createElement)("h2",null,"\u5DE5\u4F5C\u6D41"),yt(De("\u65B0\u5EFA\u5DE5\u4F5C\u6D41",()=>K(""),{disabled:U||!d||!t.length}),C?.id&&De("\u8FD0\u884C\u5DE5\u4F5C\u6D41",To,{className:"gb-primary",disabled:U||b||!!x.from||!!x.to}))),(0,V.createElement)("fieldset",{className:"gb-flow-files",disabled:U},(0,V.createElement)(du,{teamId:T,bots:t,workflow:d?.workflows.find(F=>F.id===C?.id),client:a,onImported:nn})),ie&&(0,V.createElement)("div",{className:"gb-alert",role:"alert"},ie," ",De("\u91CD\u65B0\u52A0\u8F7D",Z)),!d&&!ie&&Xt("\u6B63\u5728\u8BFB\u53D6\u5DE5\u4F5C\u6D41\u2026"),d&&!C&&Xt(t.length?"\u8FD8\u6CA1\u6709\u4FDD\u5B58\u7684\u5DE5\u4F5C\u6D41\u3002":"\u5728 Bot \u8BBE\u7F6E\u4E2D\u521B\u5EFA Bot \u540E\u5373\u53EF\u5206\u914D\u5DE5\u4F5C\u6D41\u8282\u70B9\u3002"),d?.workflows.length>0&&We("\u9009\u62E9\u5DE5\u4F5C\u6D41",(0,V.createElement)("select",{value:C?.id||"",disabled:W,onChange:F=>K(F.target.value)},!C?.id&&It("","\u65B0\u5DE5\u4F5C\u6D41"),d.workflows.map(F=>It(F.id,F.name)))),$&&(0,V.createElement)("div",{className:"gb-alert",role:"alert"},"\u653E\u5F03\u672A\u4FDD\u5B58\u7684\u66F4\u6539\uFF1F",yt(De("\u653E\u5F03\u66F4\u6539",()=>xe($.id)),De("\u7EE7\u7EED\u7F16\u8F91",()=>z(null)))),C&&(0,V.createElement)("div",{className:"gb-stack"},We("\u5DE5\u4F5C\u6D41\u540D\u79F0",(0,V.createElement)("input",{...Nt,value:C.name,onChange:F=>O({name:F.target.value})})),(0,V.createElement)("div",{className:"gb-sectionhead"},(0,V.createElement)("h3",null,"\u8282\u70B9\u4E0E\u8FDE\u7EBF"),De("\u6DFB\u52A0\u8282\u70B9",G,{disabled:U||!t.length})),B&&yt((0,V.createElement)("p",{role:"status"},"\u8BF7\u9009\u62E9\u8FDE\u7EBF\u7684\u7EC8\u70B9\u8282\u70B9\u3002"),De("\u53D6\u6D88\u9009\u62E9",qe)),(0,V.createElement)(pu,{nodes:C.nodes,edges:C.edges,selected:_?.id,bots:t,picking:B,onNode:Me,onEdge:fe,disabled:W}),_&&(0,V.createElement)("div",{className:"gb-flow-panel"},We("\u8282\u70B9\u540D\u79F0",(0,V.createElement)("input",{...Nt,value:_.title,onChange:F=>Fe({title:F.target.value})})),We("\u8D1F\u8D23\u4EBA",(0,V.createElement)("select",{...Nt,value:_.ownerId,onChange:F=>Fe({ownerId:F.target.value})},t.map(F=>It(F.id,F.name)))),We("\u9A8C\u6536\u6807\u51C6",(0,V.createElement)("textarea",{...Nt,value:_.criteria,rows:2,onChange:F=>Fe({criteria:F.target.value})})),We("\u6C47\u5408\u6761\u4EF6",(0,V.createElement)("select",{...Nt,value:_.join??"all",onChange:F=>Fe({join:F.target.value})},Object.entries(Tg).map(([F,ye])=>It(F,ye)))),yt(De("\u4ECE\u6B64\u8282\u70B9\u8FDE\u7EBF",()=>{b||O({}),qe(),A(_.id),k({...yn(),from:_.id})},{disabled:U||C.nodes.length<2}),De("\u5220\u9664\u8282\u70B9",$e,{disabled:U,className:"gb-danger"}))),C.nodes.length>1&&(0,V.createElement)("div",{className:"gb-stack gb-flow-links"},(0,V.createElement)("h3",null,"\u8FDE\u7EBF"),C.edges.length>0&&(0,V.createElement)("ul",{className:"gb-flow-edge-list"},C.edges.map((F,ye)=>{let et=rt=>C.nodes.find(nt=>nt.id===rt)?.title||"\u672A\u547D\u540D\u8282\u70B9";return(0,V.createElement)("li",{key:F.from+"/"+F.to},De(et(F.from)+" \u2192 "+et(F.to)+" \xB7 "+Pa[F.when]+(F.value?" "+F.value:""),()=>fe(ye),{disabled:U,"aria-pressed":I===ye}))})),(0,V.createElement)("div",{className:"gb-flow-panel"},We("\u8D77\u70B9",(0,V.createElement)("select",{...Nt,value:x.from,onChange:F=>kt("from",F.target.value)},on())),We("\u7EC8\u70B9",(0,V.createElement)("select",{...Nt,value:x.to,onChange:F=>kt("to",F.target.value)},on())),We("\u8FDE\u7EBF\u6761\u4EF6",(0,V.createElement)("select",{...Nt,value:x.when,onChange:F=>kt("when",F.target.value)},Object.entries(Pa).map(([F,ye])=>It(F,ye)))),x.when!=="accepted"&&We("\u5339\u914D\u6587\u672C",(0,V.createElement)("input",{...Nt,value:x.value,onChange:F=>kt("value",F.target.value)})),yt(De(I===null?"\u6DFB\u52A0\u8FDE\u7EBF":"\u66F4\u65B0\u8FDE\u7EBF",He,{disabled:U||!x.from||!x.to}),I!==null&&De("\u5220\u9664\u8FDE\u7EBF",()=>{O({edges:C.edges.filter((F,ye)=>ye!==I)}),qe()},{disabled:U}),(I!==null||x.from||x.to)&&De("\u53D6\u6D88\u8FDE\u7EBF\u7F16\u8F91",qe,{disabled:W})))),Un&&(0,V.createElement)("div",{className:"gb-alert",role:"alert"},"\u5DE5\u4F5C\u6D41\u5DF2\u88AB\u66F4\u65B0\u3002",De("\u8F7D\u5165\u6700\u65B0\u7248\u672C",()=>K(S.id))),ne&&(0,V.createElement)("p",{className:"gb-alert",role:"alert"},ne),J&&(0,V.createElement)("p",{role:"status"},J),b&&yt(De("\u4FDD\u5B58\u5DE5\u4F5C\u6D41",Co,{className:"gb-primary",disabled:U||Un}),C.id&&De("\u64A4\u9500\u66F4\u6539",()=>xe(C.id),{disabled:W})),C.id&&!b&&(0,V.createElement)("details",null,(0,V.createElement)("summary",null,"\u4ECE CI \u8FD0\u884C \xB7 v"+C.revision),(0,V.createElement)("code",{className:"gb-flow-command"},"godbot run --workflow "+C.id+" --revision "+C.revision+" --wait")),C.id&&(0,V.createElement)(Ag,{key:C.id,runs:d?.runs??[],workflow:C,tasks:n,activeId:Oe,onTask:s,onSelect:F=>{ve(F),i?.(C.id,F)}})))}var Xe=Re(Pe(),1);var Rg={none:"\u672A\u5171\u4EAB",view:"\u67E5\u770B",chat:"\u804A\u5929\u548C\u4E0A\u4F20",manage:"\u7BA1\u7406\u4E0E\u5BA1\u6279"};function gu({team:e,client:t}){let[n,a]=(0,Xe.useState)(null),[o,r]=(0,Xe.useState)(""),[s,c]=(0,Xe.useState)(""),[l,i]=(0,Xe.useState)(!1),d=(b,h={})=>t.dispatch({action:"automation.people."+b,teamId:e.id,...h});async function u(){a(await d("list"))}async function m(b,h){i(!0),c(""),r("");try{let f=await d(b,h);f.url&&r(f.url),await u()}catch(f){c(f.message)}finally{i(!1)}}let g=b=>(0,Xe.createElement)("form",{key:b.id+JSON.stringify(b.permissions),className:"gb-form",onSubmit:h=>{h.preventDefault();let f=new FormData(h.currentTarget),y=[...f].filter(([x,k])=>x!=="oidcEmail"&&k!=="none");m("permissions",{id:b.id,revision:b.revision??0,permissions:Object.fromEntries(y),...n.sso?{oidcEmail:f.get("oidcEmail")}:{}})}},(0,Xe.createElement)("h4",null,b.name),...n.resources.map(h=>We(h.name+" \xB7 "+{native:"\u539F\u751F",bot:"Bot",room:"\u7FA4"}[h.kind],(0,Xe.createElement)("select",{name:h.id,defaultValue:b.permissions[h.id]||"none"},...Object.entries(Rg).map(([f,y])=>(0,Xe.createElement)("option",{key:f,value:f},y))))),(0,Xe.createElement)("button",{type:"submit",disabled:l},"\u4FDD\u5B58\u6743\u9650"),n.sso&&We("\u7EC4\u7EC7\u8D26\u53F7\u90AE\u7BB1",(0,Xe.createElement)("input",{type:"email",name:"oidcEmail",defaultValue:b.oidcEmail??""})),De("\u751F\u6210\u65B0\u8BBE\u5907\u9080\u8BF7",()=>{m("invite",{id:b.id})},{disabled:l}),De("\u64A4\u9500\u8BE5\u7528\u6237",()=>{m("revoke",{id:b.id})},{disabled:l}));return(0,Xe.createElement)("details",{className:"gb-card",onToggle:b=>{b.currentTarget.open?u().catch(h=>c(h.message)):r("")}},(0,Xe.createElement)("summary",null,"\u591A\u4EBA\u5171\u4EAB\u4E0E\u5BA1\u8BA1"),(0,Xe.createElement)("p",null,"\u6309\u4EBA\u9009\u62E9\u53EF\u89C1\u4F1A\u8BDD\u3002\u5171\u4EAB\u540E\uFF0C\u8BE5\u4F1A\u8BDD\u5DF2\u6709\u7684\u6D88\u606F\u3001\u4EFB\u52A1\u8BC1\u636E\u548C\u9644\u4EF6\u4E5F\u53EF\u8BFB\u53D6\u3002"),s&&(0,Xe.createElement)("p",{role:"alert",className:"gb-error"},s),(0,Xe.createElement)("form",{className:"gb-form",onSubmit:b=>{b.preventDefault();let h=new FormData(b.currentTarget);m("invite",{name:h.get("name"),email:h.get("email")})}},We("\u7528\u6237\u540D\u79F0",(0,Xe.createElement)("input",{name:"name",required:!0,maxLength:100})),n?.sso&&We("\u7EC4\u7EC7\u8D26\u53F7\u90AE\u7BB1",(0,Xe.createElement)("input",{name:"email",type:"email",placeholder:"\u53EF\u9009"})),(0,Xe.createElement)("button",{type:"submit",disabled:l},"\u521B\u5EFA\u4E2A\u4EBA\u9080\u8BF7")),o&&(0,Xe.createElement)("div",{role:"status","data-sensitive":!0},(0,Xe.createElement)("p",null,"\u4E2A\u4EBA\u9080\u8BF7\u53EF\u7528\u4E00\u6B21\uFF0C15 \u5206\u949F\u5185\u6709\u6548\u3002"),(0,Xe.createElement)("code",null,o)),...(n?.people??[]).filter(b=>!b.revoked).map(g),!!n?.audit.length&&(0,Xe.createElement)("details",null,(0,Xe.createElement)("summary",null,"\u64CD\u4F5C\u8BB0\u5F55"),(0,Xe.createElement)("ul",null,...n.audit.map(b=>(0,Xe.createElement)("li",{key:b.id},b.createdAt+" \xB7 "+(n.people.find(h=>h.id===b.actor)?.name??b.actor)+" \xB7 "+b.action+(b.resource?" \xB7 "+b.resource:""))))))}function Lg(e){let[t,n]=(0,Ge.useState)(null),[a,o]=(0,Ge.useState)(""),[r,s]=(0,Ge.useState)(null),[c]=(0,Ge.useState)(()=>{try{return Wt(window.sessionStorage)}catch{return Wt()}}),[l,i]=(0,Ge.useState)([]),d=(0,Ge.useRef)(0),u=(0,Ge.useRef)(new Set),m=(0,Ge.useRef)(!1),g=(0,Ge.useCallback)(async()=>{let h=++d.current;try{let f=await e.dispatch({action:"team-workspace.management"});if(!f?.workspace?.id||!Array.isArray(f.bots)||!Array.isArray(f.tasks))throw new Error("\u5C1A\u672A\u53D6\u5F97 Bot \u56E2\u961F\u7684\u4EFB\u52A1\u677F\u3002");m.current&&h===d.current&&(n(f),o(""))}catch(f){m.current&&h===d.current&&o(f.message||String(f))}},[e]);(0,Ge.useEffect)(()=>{m.current=!0;let h,f=!1,y=async()=>{await g(),f||(h=setTimeout(y,document.hidden?8e3:1300))},x=()=>{document.hidden||g()};return y(),document.addEventListener("visibilitychange",x),()=>{m.current=!1,f=!0,d.current++,clearTimeout(h),document.removeEventListener("visibilitychange",x)}},[g]);let b=async(h,f)=>{let y=`${h.action}/${h.taskId??h.id??h.ownerId??""}`;if(u.current.has(y))return{ok:!1};u.current.add(y),i([...u.current]),s(null);let x;try{let k=await c.begin(h);x=await e.dispatch({...h,requestId:k.id}),c.complete(k)}catch(k){return m.current&&s({message:k.message||String(k),retry:()=>b(h,f)}),{ok:!1}}finally{m.current&&await g(),u.current.delete(y),m.current&&i([...u.current])}return m.current&&f?.(x),{ok:!0,value:x}};return{data:t,refresh:g,run:b,offline:a,error:r,clearError:()=>s(null),pending:l.length>0}}function mu({client:e,actions:t,page:n,focus:a,readOnly:o}){let{data:r,run:s,refresh:c,pending:l,error:i,offline:d,clearError:u}=Lg(e),m=r?.workspace,g=r?.bots??[],b=!!(o||r?.readOnly),h=y=>t.openWorkBoard({taskId:y});function f(y){t.closeSettings(),t.openSession(y.id)}return(0,Ge.createElement)("div",{className:"gb-task-settings gb-stack"},(0,Ge.createElement)("div",{className:"gb-row gb-task-toolbar"},n==="tasks"&&(0,Ge.createElement)("button",{type:"button",className:"bt-soft bt-soft-sm",onClick:()=>t.openWorkBoard(a?.taskId?{taskId:a.taskId}:{})},"\u6253\u5F00\u5DE5\u4F5C\u770B\u677F"),(0,Ge.createElement)("button",{type:"button",className:"bt-soft bt-soft-sm",onClick:c},"\u5237\u65B0"),n==="tasks"&&!b&&(0,Ge.createElement)("button",{type:"button",className:"bt-send bt-soft-sm",onClick:()=>t.openSettings("automation",{kind:"workflow"})},"\u5B89\u6392\u5DE5\u4F5C\u6D41")),d&&(0,Ge.createElement)("div",{className:"gb-alert",role:"status"},"\u8FDE\u63A5\u4E2D\u65AD\uFF0C\u6B63\u5728\u91CD\u8BD5 \xB7 "+d),i&&(0,Ge.createElement)("div",{className:"gb-alert",role:"alert"},(0,Ge.createElement)("span",null,i.message),yt(De("\u91CD\u8BD5\u539F\u8BF7\u6C42",i.retry),De("\u5173\u95ED",u))),m?n==="limits"?!b&&(0,Ge.createElement)(au,{client:e,bots:g,models:r.dshModels??[]}):(0,Ge.createElement)("div",{className:"gb-stack"},(0,Ge.createElement)(vl,{workspace:m,bots:g,tasks:r.tasks,run:s,pending:l,readOnly:b,focusTask:a,openBot:f}),(0,Ge.createElement)(bu,{key:JSON.stringify([a?.workflowId,a?.workflowRunId]),workspace:m,bots:g,tasks:r.tasks,client:e,refresh:c,readOnly:b,focusWorkflowId:a?.workflowId,focusRunId:a?.workflowRunId,onTask:h,onLocate:(y,x)=>t.locationRoute?.navigate(zr("tasks",{workflowId:y,workflowRunId:x}))}),!b&&(0,Ge.createElement)(ru,{client:e,team:m}),!b&&(0,Ge.createElement)(gu,{client:e,team:m})):Xt("\u6B63\u5728\u8BFB\u53D6 Bot \u56E2\u961F\u2026"))}function Ma(e){return Object.values(e.sessions.list.getSnapshot().byId??{}).find(t=>t?.retainedBy?.mainView>0)?.id}function fu({current:e,onEmpty:t,waitMs:n,schedule:a=setTimeout,cancel:o=clearTimeout}){let r,s,c=0,l=!1;function i(){o(s),s=void 0,r=void 0}function d(u){return!l&&(!r||u===r.target)}return{open(u,m,g){if(l)return;let b=++c,h=()=>!l&&c===b,f=e(),y=r?.target===u;i(),(f!==u||y||g!==void 0)&&(r={from:f,target:u});let x=I=>{throw h()&&(i(),g!==void 0&&e()==null&&t(u)),I},k=()=>{if(h()){r&&(s=a(()=>{!h()||!r||(i(),e()==null&&t(u))},n));try{m(u)}catch(I){x(I)}}};return g===void 0?k():g().then(I=>(k(),I),x)},observe(u){r&&u!=null&&u!==r.from&&u!==r.target&&(c+=1,i())},async recover(u,m){let g=e();if(!d(g))return;let b=c;m&&await m(),d(g)&&c===b&&e()===g&&u()},dispose(){l=!0,i()}}}var Og=new Map([["local-claude-code","Claude Code"],["local-codex-cli","Codex"],["local-antigravity","Antigravity"]]),Da=new Set(["model","effort","permissions"]),Bg=3e4,_a=new WeakMap,hu="godbot:bot-goal";function vu(e,t,n,{goalFace:a}={}){let o=new Map,r;try{r=globalThis.sessionStorage}catch{}let s=Wt(r),c=new Map,l=new Map;function i(y){let x=e.getSnapshot(),k=x.byId?.[y.sessionId];if(x.readOnly||!k||x.roomsById?.[y.sessionId]||(k.sessionId??k.id)!==y.sessionId)return;let I=k.model??k.appliedModel??x.defaultModel,N=typeof I=="string"?I.split("/")[0]:void 0,B=Og.get(N);if(B)return{botId:k.id,agent:B,route:N,key:JSON.stringify([k.id,y.sessionId,I,k.workDir,x.workspace])}}function d(y){let x=o.get(y.botId);return x?.key===y.key&&x.expires>Date.now()||(x={key:y.key,expires:1/0},o.set(y.botId,x),x.ready=Promise.resolve().then(()=>n.slashCommands({botId:y.botId})).then(k=>(k=k.filter(I=>I.name!=="goal"),x.commands=k,x.expires=Date.now()+Bg,k),k=>{throw o.get(y.botId)===x&&o.delete(y.botId),k})),x}function u(y,x){if(i(y)?.key!==x.key)throw new Error("Bot \u7684\u8FD0\u884C\u8BBE\u7F6E\u6216\u5BF9\u8BDD\u5DF2\u5207\u6362\uFF0C\u8BF7\u91CD\u65B0\u9009\u62E9\u547D\u4EE4\u3002")}function m(y,x,k){let I=k.name;return{name:I,token:"/"+I+" ",hint:k.inputHint||k.description,async submit(N,B,A){if(u(y,x),A?.length)throw new Error("\u8BF7\u5C06\u9644\u4EF6\u4F5C\u4E3A\u5355\u72EC\u7684\u6D88\u606F\u53D1\u9001\uFF0C\u539F\u751F\u547D\u4EE4\u4EC5\u63A5\u6536\u6587\u672C\u3002");if(k.kind==="terminal")return Da.has(I)&&!N.trim()?(t.openBotDetails(x.botId),{kind:"success"}):I==="status"&&!N.trim()?(t.showDetails(y.sessionId),{kind:"success"}):{kind:"error",text:Da.has(I)?`\u8BF7\u4F7F\u7528 /${I} \u6253\u5F00\u8FD9\u4E2A Bot \u7684\u8BBE\u7F6E\u5E76\u9009\u62E9\u503C\u3002`:`/${I} \u9700\u8981\u5728 ${x.agent} \u7EC8\u7AEF\u4E2D\u4F7F\u7528\u3002`};let $={botId:x.botId,sessionId:y.sessionId,expectedRoute:x.route,name:I,args:N},z=await s.begin($);return await n.runSlash({...$,requestId:z.id}),s.complete(z),{kind:"success"}}}}async function g(y,x){let k=c.get(y.sessionId),I=k&&a?.(),{token:N="goal",...B}=I??{},A=I?await k.resolveClaim("/"+N,x).catch(()=>{}):void 0;if(A===void 0){l.delete(y.sessionId);return}return l.set(y.sessionId,A),{...B,name:"goal",value:hu}}let b=(y,x)=>y?.find(k=>"/"+k.name===x),h=(y,x)=>x==="/goal"&&e.getSnapshot().byId?.[y.sessionId]!==void 0;async function f(y,x,k){let I=i(y);if(!I||!x?.startsWith("/")||x.length<2||h(y,x))return;let N=await d(I).ready;k?.throwIfAborted(),u(y,I);let B=b(N,x);if(B)return m(y,I,B)}return{trigger:"/",name:"godbot-native-agent",order:-100,showGroupTitle:!1,usesHostGoal:h,accepts:y=>!!i(y),attach(y,x){return c.set(y,x),()=>{c.get(y)===x&&(c.delete(y),l.delete(y))}},async candidates(y,{position:x,query:k,signal:I}){let N=i(y);if(!N||x!=="leading")return[];let[B,A]=await Promise.all([d(N).ready,k===""?g(y,I):void 0]);if(I?.throwIfAborted(),i(y)?.key!==N.key)return[];let $=k.toLowerCase(),z=B.filter(oe=>oe.name.toLowerCase().includes($));if($){let oe=({name:ne})=>ne.toLowerCase()===$?0:ne.toLowerCase().startsWith($)?1:2;z.sort((ne,se)=>oe(ne)-oe(se))}let W=z.map(oe=>{let ne=oe.kind!=="terminal"?"":Da.has(oe.name)?"Bot \u8BBE\u7F6E":oe.name==="status"?"\u4F1A\u8BDD\u72B6\u6001":"CLI \u7EC8\u7AEF";return{name:"/"+oe.name,section:N.agent,value:N.key,description:[ne,oe.description].filter(Boolean).join(" \xB7 "),hint:oe.inputHint}});return A?[A,...W]:W},onPick({action:y,session:x,candidate:k}){if(y==="drill")return;if(k.value===hu){let A=l.get(x.sessionId);return A?{claim:A}:void 0}let I=i(x);if(!I||k.value!==I.key)return;let N=o.get(I.botId),B=N?.key===I.key&&b(N.commands,k.name);if(B)return{claim:m(x,I,B)}},matchSpace(y,x){let k=i(y);if(!k)return;let I=o.get(k.botId),N=I?.key===k.key&&b(I.commands,x);if(N)return{claim:m(y,k,N)}},async matchEnter(y,x,k,I){let N=await f(y,x.trim().split(/\s/u,1)[0],k);if(N){if(I?.attachments>0)throw new Error("\u8BF7\u5C06\u9644\u4EF6\u4F5C\u4E3A\u5355\u72EC\u7684\u6D88\u606F\u53D1\u9001\uFF0C\u539F\u751F\u547D\u4EE4\u4EC5\u63A5\u6536\u6587\u672C\u3002");return{claim:N}}},matchClaim:f}}function yu(e,t,n){if(!e)return;let a=_a.get(e);if(a?.source===t)return a.count++,a.release;let o={sessionId:n},r=t.attach?.(n,e),s=e.adjudicate,c=e.resolveClaim,l=e.arbitrate,i=async(f,y,x)=>await t.matchEnter(o,f,y,x)??s.call(e,f,y,x),d=async(f,y)=>await t.matchClaim(o,f,y)??c.call(e,f,y);e.adjudicate=i,e.resolveClaim=d;let u=e.menu?.getSnapshot(),m=!1,g=e.menu?.subscribe(()=>{let f=e.menu.getSnapshot();!f.open||f.generation!==u?.generation?m=!1:f.groups===u.groups&&f.highlight!==u.highlight&&(m=!0);let y=f.groups.find(k=>k.source===t.name),x=u?.groups.some(k=>k.source===t.name&&k.status==="pending");u=f,!m&&x&&y?.status==="ready"&&y.items.length&&f.highlight?.source!==t.name&&e.hover(t.name,0)}),b=(f,y)=>{if(!y&&u?.open&&u.hit?.position==="leading"&&(f==="enter"||f==="tab")){if(f==="enter"&&!m&&t.usesHostGoal(o,"/"+u.hit.query))return"pass";let x=u.groups.find(k=>k.source===t.name);if(!m&&x?.status==="pending"&&t.accepts(o))return"consumed";if(f==="enter"&&u.highlight?.source===t.name&&x?.items[u.highlight.index]?.name==="/"+u.hit.query)return"pass"}return l.call(e,f,y)};l&&(e.arbitrate=b);let h={source:t,count:1,release(){--h.count>0||(g?.(),r?.(),e.adjudicate===i&&(e.adjudicate=s),e.resolveClaim===d&&(e.resolveClaim=c),e.arbitrate===b&&(e.arbitrate=l),_a.delete(e))}};return _a.set(e,h),h.release}var wu=`.gb-automation, .gb-auto-list-view, .gb-auto-editor, .gb-auto-fields, .gb-auto-detail, .gb-auto-history, .gb-auto-issued {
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
.gb-auto-list { container-type: inline-size; overflow: hidden; }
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
.gb-auto-row:focus-visible { outline-offset: -3px; }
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
}
@container (max-width: 36rem) {
  .gb-auto-row { grid-template-columns: auto minmax(0, 1fr) auto auto; gap: 5px 8px; }
  .gb-auto-next { grid-row: 2; grid-column: 2 / 4; text-align: left; }
  .gb-auto-chevron { grid-row: 1; }
}
`;var M=Re(Pe(),1);var ku={person:"\u4EBA\u5DE5",schedule:"\u65E5\u7A0B",workflow:"\u4EBA\u5DE5\u542F\u52A8\u5DE5\u4F5C\u6D41",ci:"CI",webhook:"Webhook",github:"GitHub",handoff:"Bot \u8F6C\u6D3E",service:"\u540E\u53F0\u670D\u52A1",unknown:"\u5F85\u786E\u8BA4",unattended:"\u65E0\u4EBA\u503C\u5B88",any:"\u5168\u90E8\u6765\u6E90"},Ua=({title:e,action:t=null,className:n="",children:a})=>(0,M.createElement)("section",{className:`bt-set-section ${n}`.trim()},t?(0,M.createElement)("div",{className:"bt-la-sec-head"},(0,M.createElement)("h3",null,e),t):e?(0,M.createElement)("h3",null,e):null,(0,M.createElement)("div",{className:"bt-set-card"},a)),Fa=({label:e,hint:t,children:n,className:a=""})=>(0,M.createElement)("div",{className:`bt-set-row ${a}`.trim()},(0,M.createElement)("div",{className:"bt-set-copy"},(0,M.createElement)("span",null,e),t?(0,M.createElement)("span",{className:"bt-set-hint"},t):null),n?(0,M.createElement)("div",{className:"bt-set-control"},n):null);function qa(e,t,n="list"){let[a,o]=(0,M.useState)(),[r,s]=(0,M.useState)(!1),[c,l]=(0,M.useState)(""),i=(0,M.useRef)(!1),d=(0,M.useCallback)((m,g)=>e.dispatch({action:t+"."+m,...g}),[e,t]);(0,M.useEffect)(()=>{let m=!1;return d(n).then(g=>{m||o(g)},g=>{m||l(g.message)}),()=>{m=!0}},[d,n]);async function u(m,g,b){if(!i.current){i.current=!0,s(!0),l("");try{let h=await d(m,g);b?b(h,o):o(h)}catch(h){l(h.message)}finally{i.current=!1,s(!1)}}}return{busy:r,error:c,data:a,perform:u,setError:l}}var xu={title:"\u4EA4\u4ED8\u786E\u8BA4",parameters:{summary:"string"},functions:["bot-status"],view:{type:"stack",children:[{type:"text",text:"{{bot_name}} \u63D0\u4EA4\u4E86\u4EA4\u4ED8\u7ED3\u679C"},{type:"callout",text:"{{summary}}"},{type:"confirm",id:"check-deliverable",confirmLabel:"\u786E\u8BA4",cancelLabel:"\u8981\u6C42\u4FEE\u6539"}]}},wn=e=>JSON.stringify(e,null,2);function Su({client:e,roster:t,Section:n,Row:a}){let o=n??Ua,r=a??Fa,{data:s,busy:c,error:l,setError:i,perform:d}=qa(e,"components"),[u,m]=(0,M.useState)(""),[g,b]=(0,M.useState)(()=>wn(xu)),[h,f]=(0,M.useState)(),y=s?.components.find(I=>I.name===u),x=!!t.readOnly||c||!s;function k(I){try{let N=JSON.parse(g);I==="preview"?d(I,{template:N},f):d(I,{name:u,template:N})}catch{i("\u7EC4\u4EF6\u5B9A\u4E49\u987B\u4E3A\u6709\u6548 JSON")}}return(0,M.createElement)("div",{className:"bt-settings-form"},l&&(0,M.createElement)("p",{role:"alert",className:"bt-danger",style:{margin:"0 0 12px"}},l),s&&(0,M.createElement)(o,{title:"\u4E1A\u52A1\u7EC4\u4EF6"},(0,M.createElement)(r,{label:"\u9009\u62E9\u7EC4\u4EF6",hint:"\u9009\u62E9\u5DF2\u6709\u7EC4\u4EF6\u4FEE\u6539\uFF0C\u6216\u521B\u5EFA\u65B0\u7EC4\u4EF6"},(0,M.createElement)("select",{className:"bt-select","aria-label":"\u9009\u62E9\u7EC4\u4EF6",value:y?u:"",onChange:I=>{let N=s.components.find(B=>B.name===I.target.value);m(N?.name??""),b(wn(N?.draft??xu)),f(void 0)}},(0,M.createElement)("option",{value:""},"\u65B0\u5EFA\u7EC4\u4EF6"),...s.components.map(I=>(0,M.createElement)("option",{key:I.name,value:I.name},I.name+(I.published?" \xB7 v"+I.published.version:" \xB7 \u8349\u7A3F")))))),(0,M.createElement)("form",{className:"bt-automation-form",onSubmit:I=>{I.preventDefault(),k("save")}},(0,M.createElement)(o,{title:y?"\u7F16\u8F91\u7EC4\u4EF6\u5B9A\u4E49":"\u65B0\u5EFA\u7EC4\u4EF6\u5B9A\u4E49"},(0,M.createElement)(r,{label:"\u7EC4\u4EF6\u540D\u79F0",hint:"\u5C0F\u5199\u5B57\u6BCD\u5F00\u5934\uFF0C\u652F\u6301\u5C0F\u5199\u5B57\u6BCD\u3001\u6570\u5B57\u4E0E\u8FDE\u5B57\u7B26"},(0,M.createElement)("input",{className:"bt-input","aria-label":"\u7EC4\u4EF6\u540D\u79F0",value:u,onChange:I=>m(I.target.value),required:!0,pattern:"[a-z][a-z0-9-]*",maxLength:40})),(0,M.createElement)("div",{className:"bt-set-row bt-set-paste"},(0,M.createElement)("div",{className:"bt-set-copy"},(0,M.createElement)("span",null,"\u7EC4\u4EF6\u5B9A\u4E49"),(0,M.createElement)("span",{className:"bt-set-hint"},"JSON \u683C\u5F0F\u7684\u7EC4\u4EF6\u89C6\u56FE\u4E0E\u53C2\u6570\u5B9A\u4E49")),(0,M.createElement)("textarea",{rows:12,className:"bt-input bt-input-area","aria-label":"\u7EC4\u4EF6\u5B9A\u4E49",value:g,onChange:I=>{b(I.target.value),f(void 0)},spellCheck:!1})),(0,M.createElement)("div",{className:"bt-automation-form-foot"},(0,M.createElement)("button",{type:"button",className:"bt-soft bt-soft-sm",disabled:x,onClick:()=>k("preview")},"\u9884\u89C8\u5B9A\u4E49"),(0,M.createElement)("button",{type:"submit",className:"bt-send bt-soft-sm",disabled:x},"\u4FDD\u5B58\u8349\u7A3F")),h&&(0,M.createElement)("div",{style:{padding:"12px 16px",borderTop:"0.5px solid var(--bt-line)"}},(0,M.createElement)(Ss,{title:h.title,view:h.view,busy:!0})))),y&&(0,M.createElement)(o,{title:"\u53D1\u5E03\u4E0E\u6388\u6743"},(0,M.createElement)(r,{label:"\u53D1\u5E03\u72B6\u6001",hint:"\u53EA\u6709\u5DF2\u53D1\u5E03\u7684\u7EC4\u4EF6\u7248\u672C\u53EF\u5728\u4F1A\u8BDD\u6216\u5DE5\u4F5C\u6D41\u4E2D\u88AB\u6E32\u67D3"},(0,M.createElement)("span",{role:"status",className:"bt-set-hint",style:{fontWeight:600}},y.published?"\u5DF2\u53D1\u5E03 v"+y.published.version:"\u8349\u7A3F\u5F85\u53D1\u5E03")),(0,M.createElement)("div",{className:"bt-automation-form-foot"},(0,M.createElement)("button",{type:"button",className:"bt-send bt-soft-sm",disabled:x,onClick:()=>d("publish",{name:u})},"\u53D1\u5E03\u5DF2\u4FDD\u5B58\u8349\u7A3F"),y.published&&(0,M.createElement)("button",{type:"button",className:"bt-soft bt-soft-sm bt-danger",disabled:x,onClick:()=>d("unpublish",{name:u})},"\u4E0B\u67B6\u7EC4\u4EF6")),(0,M.createElement)("form",{key:wn([u,y.bots,y.allowedFunctions]),className:"bt-automation-form",onSubmit:I=>{I.preventDefault();let N=new FormData(I.currentTarget);d("grants",{name:u,bots:N.getAll("bot"),functions:N.getAll("function")})}},(0,M.createElement)("fieldset",{disabled:x,style:{border:0,padding:0,margin:0,display:"contents"}},(0,M.createElement)(r,{label:"\u5141\u8BB8\u4F7F\u7528\u7684 Bot",hint:"\u52FE\u9009\u5141\u8BB8\u8C03\u7528\u6B64\u7EC4\u4EF6\u6E32\u67D3\u5361\u7247\u7684 Bot"},(0,M.createElement)("div",{className:"bt-browser-action-list"},t.bots.map(I=>(0,M.createElement)("label",{key:I.id,className:"bt-browser-action-choice"},(0,M.createElement)("input",{type:"checkbox",name:"bot",value:I.id,defaultChecked:y.bots.includes(I.id)}),I.name)))),(0,M.createElement)(r,{label:"\u6570\u636E\u51FD\u6570\u6388\u6743",hint:"\u5141\u8BB8\u6B64\u7EC4\u4EF6\u6267\u884C\u63D2\u69FD\u66FF\u6362\u7684\u6570\u636E\u51FD\u6570"},(0,M.createElement)("div",{className:"bt-browser-action-list"},s.functions.map(I=>(0,M.createElement)("label",{key:I.id,className:"bt-browser-action-choice"},(0,M.createElement)("input",{type:"checkbox",name:"function",value:I.id,defaultChecked:y.allowedFunctions.includes(I.id)}),I.title+" \xB7 "+Object.keys(I.slots).map(N=>"{{"+N+"}}").join("\u3001"))))),(0,M.createElement)("div",{className:"bt-automation-form-foot"},(0,M.createElement)("button",{type:"submit",className:"bt-send bt-soft-sm"},"\u4FDD\u5B58\u6388\u6743"))))))}var Mg={name:"",origin:"unattended",tool:"changes",effect:"ask",enabled:!0},ja={allow:"\u7EE7\u7EED\u73B0\u6709\u6743\u9650\u68C0\u67E5",ask:"\u9700\u8981\u6279\u51C6",deny:"\u62D2\u7EDD"};function za(e,t,n,a){return(0,M.createElement)("select",{name:e,className:"bt-select","aria-label":a,defaultValue:n},...t.map(o=>(0,M.createElement)("option",{key:o,value:o},ku[o]??(o||"\u5168\u90E8\u6765\u6E90"))))}function $a(e,t,n,a,o){return(0,M.createElement)("select",{name:t,className:"bt-select","aria-label":o,defaultValue:n??""},(0,M.createElement)("option",{value:""},a),...e.map(r=>(0,M.createElement)("option",{key:r.id,value:r.id},r.name)))}function Dg(e){let t=URL.createObjectURL(new Blob([wn(e)],{type:"application/json"})),n=document.createElement("a");n.href=t,n.download="godbot-execution-audit.json",n.click(),setTimeout(()=>URL.revokeObjectURL(t),1e4)}function Nu({client:e,roster:t,Section:n,Row:a}){let o=n??Ua,r=a??Fa,{data:s,error:c,busy:l,perform:i}=qa(e,"governance","view"),[d,u]=(0,M.useState)(),[m,g]=(0,M.useState)(),[b,h]=(0,M.useState)({}),f=s?.rules.find(k=>k.id===d)??Mg,y=s?.origins??[],x=!!t.readOnly||l||!s;return(0,M.createElement)("div",{className:"bt-settings-form"},c&&(0,M.createElement)("p",{role:"alert",className:"bt-danger",style:{margin:"0 0 12px"}},c),s&&(0,M.createElement)(o,{title:"\u6267\u884C\u7B56\u7565\u89C4\u5219"},(0,M.createElement)(r,{label:"\u9009\u62E9\u89C4\u5219",hint:"\u9009\u62E9\u5DF2\u6709\u89C4\u5219\u4FEE\u6539\u6216\u521B\u5EFA\u65B0\u89C4\u5219"},(0,M.createElement)("select",{className:"bt-select","aria-label":"\u89C4\u5219",value:d??"",onChange:k=>u(k.target.value||void 0)},(0,M.createElement)("option",{value:""},"\u65B0\u5EFA\u89C4\u5219"),...s.rules.map(k=>(0,M.createElement)("option",{key:k.id,value:k.id},k.name+(k.enabled?"":" \xB7 \u5DF2\u505C\u7528")))))),(0,M.createElement)("form",{key:wn(f),className:"bt-automation-form",onSubmit:k=>{k.preventDefault();let I=new FormData(k.currentTarget);i("save",{id:d,rule:{...Object.fromEntries(I),enabled:I.has("enabled")}})}},(0,M.createElement)(o,{title:d?"\u7F16\u8F91\u89C4\u5219":"\u65B0\u5EFA\u89C4\u5219"},(0,M.createElement)("fieldset",{disabled:x,style:{border:0,padding:0,margin:0,display:"contents"}},(0,M.createElement)(r,{label:"\u89C4\u5219\u540D\u79F0",hint:"\u4FBF\u4E8E\u8BC6\u522B\u8BE5\u62E6\u622A\u6216\u653E\u884C\u7B56\u7565\u7684\u540D\u79F0"},(0,M.createElement)("input",{name:"name",className:"bt-input","aria-label":"\u89C4\u5219\u540D\u79F0",defaultValue:f.name,required:!0,maxLength:100})),(0,M.createElement)(r,{label:"\u53D1\u8D77\u6765\u6E90",hint:"\u9650\u5236\u89E6\u53D1\u8C03\u7528\u7684\u6765\u6E90\u73AF\u5883"},za("origin",["any","unattended",...y],f.origin,"\u53D1\u8D77\u6765\u6E90")),(0,M.createElement)(r,{label:"\u5E94\u7528\u4E8E Bot",hint:"\u9650\u5236\u6B64\u89C4\u5219\u751F\u6548\u7684\u7279\u5B9A Bot\uFF0C\u7559\u7A7A\u5E94\u7528\u4E8E\u5168\u90E8 Bot"},$a(t.bots,"botId",f.botId,"\u5168\u90E8 Bot","\u5E94\u7528\u4E8E Bot")),(0,M.createElement)(r,{label:"\u5DE5\u5177",hint:"\u5339\u914D\u7684\u5DE5\u5177\u540D\u79F0\uFF0C\u4F8B\u5982 remember\u3001changes \u6216 *"},(0,M.createElement)("input",{name:"tool",className:"bt-input","aria-label":"\u5DE5\u5177",defaultValue:f.tool,placeholder:"changes\u3001* \u6216\u5DE5\u5177\u540D\u79F0",required:!0})),(0,M.createElement)(r,{label:"\u76EE\u6807",hint:"\u5339\u914D\u8C03\u7528\u7684\u76EE\u6807\uFF0C\u5982\u7F51\u5740\u6216\u5BF9\u8C61\u6807\u8BC6\uFF08\u53EF\u9009\uFF09"},(0,M.createElement)("input",{name:"target",className:"bt-input","aria-label":"\u76EE\u6807",defaultValue:f.target,placeholder:"\u53EF\u9009\uFF0C\u4F8B\u5982 https://example.com"})),(0,M.createElement)(r,{label:"\u51B3\u5B9A",hint:"\u547D\u4E2D\u89C4\u5219\u65F6\u7684\u6267\u884C\u52A8\u4F5C"},(0,M.createElement)("select",{name:"effect",className:"bt-select","aria-label":"\u51B3\u5B9A",defaultValue:f.effect},(0,M.createElement)("option",{value:"ask"},"\u8981\u6C42\u6279\u51C6"),(0,M.createElement)("option",{value:"deny"},"\u7981\u6B62"))),(0,M.createElement)(r,{label:"\u89C4\u5219\u72B6\u6001",hint:"\u542F\u7528\u6216\u505C\u7528\u6B64\u6761\u89C4\u5219"},(0,M.createElement)("label",{className:"bt-browser-action-choice"},(0,M.createElement)("input",{type:"checkbox",name:"enabled",defaultChecked:f.enabled}),"\u542F\u7528")),(0,M.createElement)("div",{className:"bt-automation-form-foot"},(0,M.createElement)("button",{type:"submit",className:"bt-send bt-soft-sm"},"\u4FDD\u5B58\u89C4\u5219"),d&&(0,M.createElement)("button",{type:"button",className:"bt-soft bt-soft-sm bt-danger",onClick:()=>i("remove",{id:d},(k,I)=>{u(void 0),I(k)})},"\u5220\u9664\u89C4\u5219"))))),(0,M.createElement)("form",{className:"bt-automation-form",onSubmit:k=>{k.preventDefault(),i("preview",Object.fromEntries(new FormData(k.currentTarget)),g)}},(0,M.createElement)(o,{title:"\u9884\u89C8\u89C4\u5219\u7ED3\u679C"},(0,M.createElement)(r,{label:"\u53D1\u8D77\u6765\u6E90"},za("origin",y,"schedule","\u9884\u89C8\u53D1\u8D77\u6765\u6E90")),(0,M.createElement)(r,{label:"Bot"},$a(t.bots,"botId","","\u8BF7\u9009\u62E9 Bot","\u9884\u89C8 Bot")),(0,M.createElement)(r,{label:"\u5DE5\u5177\u540D\u79F0"},(0,M.createElement)("input",{name:"tool",className:"bt-input","aria-label":"\u5DE5\u5177\u540D\u79F0",defaultValue:"browser_click",required:!0})),(0,M.createElement)(r,{label:"\u76EE\u6807"},(0,M.createElement)("input",{name:"target",className:"bt-input","aria-label":"\u9884\u89C8\u76EE\u6807",placeholder:"\u53EF\u9009"})),(0,M.createElement)("div",{className:"bt-automation-form-foot"},(0,M.createElement)("button",{type:"submit",className:"bt-soft bt-soft-sm",disabled:l||!s},"\u67E5\u770B\u5339\u914D"),m&&(0,M.createElement)("p",{role:"status",className:"bt-set-hint",style:{fontWeight:600}},ja[m.decision]+(m.reason?" \xB7 "+m.reason:""))))),(0,M.createElement)(o,{title:"\u6267\u884C\u5BA1\u8BA1"},(0,M.createElement)("form",{className:"bt-automation-form",onSubmit:k=>{k.preventDefault();let I=Object.fromEntries(new FormData(k.currentTarget));h(I),i("view",I)}},(0,M.createElement)(r,{label:"\u6765\u6E90"},za("origin",["","unattended",...y],"","\u5BA1\u8BA1\u6765\u6E90")),(0,M.createElement)(r,{label:"\u51B3\u5B9A"},(0,M.createElement)("select",{name:"decision",className:"bt-select","aria-label":"\u5BA1\u8BA1\u51B3\u5B9A"},(0,M.createElement)("option",{value:""},"\u5168\u90E8\u51B3\u5B9A"),...Object.entries(ja).map(([k,I])=>(0,M.createElement)("option",{key:k,value:k},I)))),(0,M.createElement)(r,{label:"Bot"},$a(t.bots,"botId","","\u5168\u90E8 Bot","\u5BA1\u8BA1 Bot")),(0,M.createElement)("div",{className:"bt-automation-form-foot"},(0,M.createElement)("button",{type:"submit",className:"bt-soft bt-soft-sm",disabled:l},"\u7B5B\u9009\u548C\u5237\u65B0"),(0,M.createElement)("button",{type:"button",className:"bt-soft bt-soft-sm",disabled:l,onClick:()=>i("export",b,Dg)},"\u5BFC\u51FA\u5BA1\u8BA1 JSON"))),(s?.audit??[]).length>0?(0,M.createElement)("div",{style:{padding:"8px 16px",display:"grid",gap:"8px",borderTop:"0.5px solid var(--bt-line)"}},s.audit.map(k=>(0,M.createElement)("p",{key:k.id,className:"bt-set-hint",style:{margin:0,fontSize:"12px"}},ao(k.time)+" \xB7 "+(t.byId[k.botId]?.name??k.botId)+" \xB7 "+(ku[k.origin.kind]??k.origin.kind)+" \xB7 "+k.name+" \xB7 "+(k.effect??ja[k.decision])+(k.reason?" \xB7 "+k.reason:"")))):(0,M.createElement)("p",{className:"bt-set-hint",style:{padding:"12px 16px",margin:0}},"\u6682\u65E0\u5BA1\u8BA1\u8BB0\u5F55")))}function Cu({client:e,roster:t,actions:n,Section:a,Row:o}){let r=a??Ua,s=o??Fa,{data:c,busy:l,error:i,perform:d}=qa(e,"remote-agents"),[u,m]=(0,M.useState)(""),g=c?.agents.find(h=>h.id===u),b=!!t.readOnly||l||!c;return(0,M.createElement)("div",{className:"bt-settings-form"},i&&(0,M.createElement)("p",{role:"alert",className:"bt-danger",style:{margin:"0 0 12px"}},i),c&&(0,M.createElement)(r,{title:"\u8FDC\u7A0B Agent \u5217\u8868"},(0,M.createElement)(s,{label:"\u9009\u62E9 Agent",hint:"\u9009\u62E9\u5DF2\u6709 Agent \u8FDB\u884C\u914D\u7F6E\uFF0C\u6216\u6CE8\u518C\u65B0 Agent"},(0,M.createElement)("select",{className:"bt-select","aria-label":"\u8FDC\u7A0B Agent",value:u,onChange:h=>m(h.target.value)},(0,M.createElement)("option",{value:""},"\u6CE8\u518C\u8FDC\u7A0B Agent"),...c.agents.map(h=>(0,M.createElement)("option",{key:h.id,value:h.id},h.name))))),(0,M.createElement)("form",{key:wn(g),className:"bt-automation-form",onSubmit:h=>{h.preventDefault();let f=h.currentTarget,y=new FormData(f),x=y.get("token").trim(),k={id:g?.id,name:y.get("name"),endpoint:y.get("endpoint"),...y.has("clear")?{token:""}:x?{token:x}:{}};d("save",k,(I,N)=>{m(g?.id??I.agents.at(-1)?.id??""),f.reset(),N(I)})}},(0,M.createElement)(r,{title:g?"\u7F16\u8F91\u8FDC\u7A0B Agent":"\u6CE8\u518C\u8FDC\u7A0B Agent"},(0,M.createElement)("fieldset",{disabled:b,style:{border:0,padding:0,margin:0,display:"contents"}},(0,M.createElement)(s,{label:"\u540D\u79F0",hint:"\u8BBE\u7F6E\u8BE5\u8FDC\u7A0B Agent \u5728\u56E2\u961F\u4E2D\u5C55\u793A\u7684\u540D\u79F0"},(0,M.createElement)("input",{name:"name",className:"bt-input","aria-label":"\u540D\u79F0",defaultValue:g?.name,required:!0,maxLength:100})),(0,M.createElement)(s,{label:"AG-UI \u8FD0\u884C\u5730\u5740",hint:"\u517C\u5BB9 AG-UI \u534F\u8BAE\u7684\u670D\u52A1\u7AEF\u70B9 URL"},(0,M.createElement)("input",{name:"endpoint",type:"url",className:"bt-input","aria-label":"AG-UI \u8FD0\u884C\u5730\u5740",defaultValue:g?.endpoint,required:!0,placeholder:"https://agent.example.com/ag-ui"})),(0,M.createElement)(s,{label:"Bearer \u51ED\u636E",hint:g?.usesToken?"\u5DF2\u914D\u7F6E\u51ED\u636E\uFF0C\u7559\u7A7A\u5219\u4FDD\u7559":"\u8BBF\u95EE\u8BE5\u7AEF\u70B9\u6240\u9700\u7684 Authorization Bearer Token\uFF08\u53EF\u9009\uFF09"},(0,M.createElement)("input",{name:"token",type:"password",className:"bt-input","aria-label":"Bearer \u51ED\u636E",autoComplete:"off",placeholder:g?.usesToken?"\u5DF2\u914D\u7F6E\uFF0C\u7559\u7A7A\u4FDD\u7559":"\u53EF\u9009"})),g?.usesToken&&(0,M.createElement)(s,{label:"\u6E05\u9664\u51ED\u636E",hint:"\u4FDD\u5B58\u65F6\u6E05\u9664\u5DF2\u6709\u51ED\u636E"},(0,M.createElement)("label",{className:"bt-browser-action-choice"},(0,M.createElement)("input",{name:"clear",type:"checkbox"}),"\u6E05\u9664\u5DF2\u6709\u51ED\u636E")),(0,M.createElement)("div",{className:"bt-automation-form-foot"},(0,M.createElement)("button",{type:"submit",className:"bt-send bt-soft-sm"},g?"\u4FDD\u5B58":"\u6CE8\u518C"),g&&(0,M.createElement)("button",{type:"button",className:"bt-soft bt-soft-sm bt-danger",onClick:()=>d("remove",{id:g.id},(h,f)=>{m(""),f(h)})},"\u79FB\u9664"))))),g&&(0,M.createElement)(r,{title:"\u4F7F\u7528\u5F15\u5BFC"},(0,M.createElement)(s,{label:"\u5728 Bot \u4E2D\u542F\u7528",hint:`\u5728 Bot \u7684\u6A21\u578B\u8BBE\u7F6E\u4E2D\u9009\u62E9\u300C${g.name}\u300D`},(0,M.createElement)("button",{type:"button",className:"bt-soft bt-soft-sm",onClick:()=>n.openSettings("bots")},"\u6253\u5F00 Bot \u8BBE\u7F6E"))))}var _g=Kt(()=>import("./lazy-terminals-D64VRI6Q.js").then(e=>({default:e.TerminalPanel}))),Iu="dsh.godbot.bot-session.v1",Tu=Object.entries(Ms).map(([e,{name:t,command:n}])=>({route:e,name:t,command:n})),jg=`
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
`;function zg(e,t,n,a){let{botId:o,sessionId:r}=t??{},[s,c]=(0,Ke.useState)();return(0,Ke.useEffect)(()=>{if(!o||!r||a)return;let l,i=!0,d=!1;async function u(){if(!d){d=!0,clearTimeout(l);try{let g=await e.terminalStatus({botId:o,sessionId:r});i&&c(g.active?r:void 0)}catch{}d=!1,i&&(l=setTimeout(u,document.hidden?1e4:n?2e3:4e3))}}let m=()=>{document.hidden||u()};return document.addEventListener("visibilitychange",m),u(),()=>{i=!1,clearTimeout(l),document.removeEventListener("visibilitychange",m)}},[e,o,r,n,!!a]),a?t!=null&&a[r]===!0:t!=null&&s===r}function $g(){try{return sessionStorage.getItem(Iu)}catch{return null}}function Eu(e){if(e)try{sessionStorage.setItem(Iu,e)}catch{}}function Ug({ctx:e,client:t,report:n,text:a,bot:o,sessionId:r}){let s=n.partId??r,{seq:c,messageId:l}=n,i=s&&e.sessions.binding(s)?.eventSource?.getSnapshot().entries,d=cd(i,c,l),u=o?.id,m=JSON.stringify([u,s,c,l]),g=u&&s&&Number.isInteger(c)?()=>t.claudeReportSession({botId:u,sessionId:s,seq:c,messageId:l}):void 0,h=o&&(o.sessionId??o.id)===r&&(o.model??o.appliedModel)?.split("/")[0]==="local-claude-code"?()=>t.claudeStats({botId:u,sessionId:r}):void 0;return(0,Ke.createElement)(Td,{...n,text:a,loadStats:h,sessionUsage:d,loadSession:g,receiptKey:m})}function Wa(){let e=Qt(jg+Kn+Zd+Yd+wu,"team-controls");return()=>e.remove()}function Au(e,t,n,a){return tu(e,t,n,o=>Fg(e,t,n,a,o))}function Fg(e,t,n,a,o){let r=nu(typeof a=="string"?a:void 0,$g()),s=a?.settings,c=a?.workBoard,l=!0,i,d=f=>i?.byId[f]?.id??i?.roomsById[f]?.id,m=document.querySelector('[class*="_sidebarCol"]')?.parentElement?.hasAttribute("data-sidebar-collapsed"),g={active:()=>l,manageLocale:n.manageLocale,locationRoute:n.locationRoute,sessionSelection:fu,clusterButton:n.clusterButton,back:n.back,turnReport:id,earlierReports:ld,renderReport:(f,y,x,k)=>(0,Ke.createElement)(Ug,{ctx:e,client:t,report:f,text:y,bot:x,sessionId:k}),...fl(t),browserDrawerPane(f,y,x,k){return(0,Ke.createElement)(ml,{client:t,bot:f,sessionId:y,roster:x,actions:k})},useNativeTerminalActive:(f,y,x,k)=>zg(t,Yo(f,y,x),k,x?.nativeTerminals),nativePane(f,y,x,k,I,N,B){let A=Yo(f,y,x);return A?(0,Ke.createElement)(Jt,{fallback:(0,Ke.createElement)(Et,{variant:"panel",label:v("Loading\u2026")})},(0,Ke.createElement)(_g,{client:t,target:{...A,workItemId:B},close:k,mode:I,onModeChange:$=>N.showDetails(y,Bi[$],B),openWork:$=>N.openWorkBoard({id:$})})):(0,Ke.createElement)("p",{role:"status"},"\u8BF7\u9009\u62E9\u5F53\u524D Bot \u7684 CLI \u4F1A\u8BDD\u3002")},useExecutionTools:(f,y,x,k)=>wr(t,f,y,x,k),inlineExecution:(f,y,x,k,I,N,B)=>(0,Ke.createElement)(xr,{key:f,client:t,botId:y,sessionId:x,turn:k,running:I,events:N,openWorkItem:B}),memberProcess:({key:f,botId:y,sessionId:x,turn:k,running:I,openWorkItem:N})=>(0,Ke.createElement)(kr,{key:f,client:t,botId:y,sessionId:x,turn:k,running:I,openWorkItem:N}),delegatedTools:(f,y,x)=>(0,Ke.createElement)(Sr,{key:JSON.stringify([f.sessionId,f.turn]),client:t,...f,useWork:y,close:x}),backgroundTasks:(f,y,x,k)=>(0,Ke.createElement)(eu,{key:f.sessionId,sessionId:f.sessionId,useWork:y,readOnly:k,actions:x}),providerAgents:({readOnly:f,...y})=>(0,Ke.createElement)(Kd,{client:t,call:Ie,builtins:Tu,AgentLogo:Go,AgentForm:Ed,readOnly:f,SignIn:f?void 0:Ds,...y}),botAgentUsage:f=>(0,Ke.createElement)(Gd,{client:t,call:Ie,AgentLogo:Go,...f}),sandboxSettings:f=>(0,Ke.createElement)(Od,{client:t,builtins:Tu,...f}),taskSettings:(f,y,x,k)=>(0,Ke.createElement)(mu,{client:t,actions:x,page:f,focus:y,readOnly:k}),automations:()=>t.dispatch({action:"automation.setup.view"}),conversationSchedules:f=>(0,Ke.createElement)(Zo,{client:t,...f}),platformSettings(f,y,x,k,I={}){return f==="automation"?(0,Ke.createElement)(Zo,{key:JSON.stringify(k),client:t,roster:y,actions:x,initial:k}):(0,Ke.createElement)("div",{className:"gb-platform"},(0,Ke.createElement)({components:Su,governance:Nu,"remote-agents":Cu}[f],{client:t,roster:y,actions:x,initial:k,...I}))},useProviderChoices:(f,y)=>Jd(f,y,t),async changeProvider(f,y,x,k,I,N){if(y?.disabled||!y&&x.startsWith("local-"))throw new Error("\u8FD0\u884C\u8D26\u53F7\u5DF2\u53D8\u5316\uFF0C\u8BF7\u91CD\u65B0\u9009\u62E9\u63D0\u4F9B\u5546\u3002");let B={"local-antigravity":"antigravity","local-claude-code":"claude","local-codex-cli":"codex"}[y?.route];return y?.accountId||f.accountProfileId&&B?k.afterSandboxBinding(t.dispatch({action:"sandbox-bot-bind",botId:f.id,kind:y.kind??B,accountProfileId:y.accountId??null,...y.cwd?{cwd:y.cwd}:{}})):k.updateBot(f.id,{model:x,changeEngine:!0,...N,...I(f,x)})},openInitialSettings(f){if(c){let x=c;c=null,f.openWorkBoard(x)}if(!s)return;let y=s;s=null,f.openSettings(y)},sandboxBinding(f,y,x){if(y.readOnly)return null;let k=(f.appliedModel??f.model??"").split("/")[0],I=f.sandboxKind??{"local-antigravity":"antigravity","local-claude-code":"claude","local-codex-cli":"codex"}[k];return(0,Ke.createElement)(Id,{key:"sandbox-"+f.id,client:t,subject:f,kind:I,fullTeam:!0,onSave:N=>x.afterSandboxBinding(t.dispatch({action:"sandbox-bot-bind",botId:f.id,...N}))})},connectorTools:f=>(0,Ke.createElement)(Xd,{key:"connector-tools-"+f.id,client:t,bot:f,sessionId:f.sessionId??f.id}),startCli:f=>(0,Ke.createElement)(Qd,{...f,key:f.bot.id}),installSlash(f,y,x,k){let I=vu(y,x,t,{goalFace:()=>({label:v("Goal"),description:v("Set a goal. The Bot keeps working until it is done"),icon:hr,token:Wn().toLowerCase().startsWith("zh")?"\u76EE\u6807":"goal"})}),N=f.registerSource(I);return x.bindGodbotSlash=B=>yu(k(B),I,B),()=>{delete x.bindGodbotSlash,N()}},home(f,y){return i=f,r(f,y)},navigation(f,y,x){return i=y,(0,Ke.createElement)(yl,{client:t,wide:f,computerButton:n.computerButton,onInbox:n.onInbox,onTransfer:n.onTransfer,onAutomation:()=>x.openSettings("automation"),onBack:n.back,onWorkBoard:()=>x.openWorkBoard(),onWork:()=>x.openWorkBoard({filters:{tab:"mine"}})})}},b=e.plugin({inject:nd,apply(f){if(l)try{rd(f,g),f.effect(Wa,"Godbot team styles"),o()}catch(y){throw o(y),y}}}),h=e.sessions.list.subscribe(()=>{let f=Ma(e);(d(f)||i?.agentOf[f])&&Eu(f)});return()=>{l=!1,h();let f=Ma(e);(d(f)||i?.agentOf[f])&&Eu(f),b.dispose();let y=document.querySelector('[class*="_sidebarCol"]')?.parentElement;y&&m!=null&&!y.hasAttribute("data-sidebar-drawer")&&y.hasAttribute("data-sidebar-collapsed")!==m&&e.layout.toggleSidebar()}}var Ru=`/* Base controls. Every selector sits wholly inside :where(), so it has zero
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
`;var xt=Re(Pe(),1);var Hg=(0,xt.lazy)(()=>import("./computer-panels-AZW6XBDU.js").then(e=>({default:e.ClusterPanel})));function Pu(e){let t=(0,xt.useSyncExternalStore)(ro,bn),n=pn(t),a=e.cardId||"",o=Mn(e.cardId?"Dispatch to worker":"Worker cluster");return(0,xt.createElement)(xt.Fragment,null,(0,xt.createElement)("div",null,(0,xt.createElement)("button",{type:"button",className:"wb-btn",onClick:()=>_t({panel:"cluster",cluster:a?"dispatch":"",clusterCard:a})},o)),a&&n.panel==="cluster"&&n.clusterCard===a?(0,xt.createElement)(xt.Suspense,{fallback:(0,xt.createElement)(Et,{variant:"panel",overlay:!0,label:v("Loading\u2026")})},(0,xt.createElement)(Hg,{...e,activeView:n.cluster,close:()=>_t({panel:""},{replace:!0,backToPanelParent:!0}),onView:s=>_t({panel:"cluster",cluster:s}),boardHref:s=>xl(t,{hash:s,panel:""})})):null)}var No={fromHistory:!0};function Ga(e,t){let n=Dn(e,t);if(!n)return null;let a=n.botId??n.roomId;return a?jo(a,n.sessionId):jo(n.sessionId)}function Kg(e,t,n){let a=n.chat??(n.legacySession?{sessionId:n.legacySession}:null);if(!a)return;let o=(d,u)=>Object.hasOwn(d,u)?d[u]:void 0,r=o(t.byId,a.sessionId),s=o(t.roomsById,a.sessionId),c=r??s;if(!c&&!o(t.agentOf,a.sessionId))return;let l=c?.sessionId??c?.id??a.sessionId,i=o(r?t.byId:t.roomsById,a.partId);c&&a.partId&&a.partId!==l&&i===c?(e.sessions.setMainSession(c.id),e.sessions.setViewedPart(c.id,a.partId)):e.uiWorkspace.openSession(l)}function Mu(e,t){let n,a,o=()=>{},r,s=!1,c=()=>r?.hooks?.roster.getSnapshot(),l=()=>e.sessions.activeTarget.getSnapshot(),i=(d,u)=>{!s||!d||d===n||(n=d,a=void 0,t(d,u))};return{navigate:i,close:()=>i(Ga(c(),l())??Yn),receive(d){d!==n&&(n=d,a=d,o())},bind(){s=!0;let d,u,m=l(),g=!1,b=!0,h=()=>{g=!1;let k=c();if(!b||!k?.ready)return;let{actions:I}=r;if(a!==void 0){let $=zo(a);if(a=void 0,$.workBoard?I.openWorkBoard($.workBoard,No):$.settings?I.openSettings($.settings.page,$.settings.id,No):(I.closeWorkBoard(No),I.closeSettings(No),Kg(e,k,$)),m=l(),$.workBoard||$.settings)return;let z=Ga(k,m);z&&i(z,{replace:!0});return}let N=l(),B=r.hooks.ui.getSnapshot();if(B.workBoard||B.settings){m=N;return}let A=n===Yn||n==="";(N!==m||A)&&(m=N,i(Ga(k,N),{replace:A}))};o=()=>{g||(g=!0,queueMicrotask(h))};let f=()=>{r=e.slots.entries("sidebar.workspaces")[0]?.inject?.();let k=r?.hooks?.roster;k!==u&&(d?.(),u=k,d=k?.subscribe(o)),o()},y=e.slots.subscribe("sidebar.workspaces",f),x=e.sessions.activeTarget.subscribe(o);return f(),()=>{b=!1,s=!1,o=()=>{},x(),y(),d?.(),r=void 0}}}}var Jg=(0,j.lazy)(()=>import("./RemoteWorkspace-LNZZMEZ2.js").then(e=>({default:e.RemoteWorkspace}))),Yg=(0,j.lazy)(()=>import("./WorkspaceReview-ZB3CBHXE.js").then(e=>({default:e.WorkspaceReview}))),Qg=Object.freeze({wide:!0}),Du={en:{label:"Color scheme",system:"Follow system",light:"Light",dark:"Dark"},zh:{label:"\u663E\u793A\u6A21\u5F0F",system:"\u8DDF\u968F\u7CFB\u7EDF",light:"\u6D45\u8272",dark:"\u6DF1\u8272"},"zh-TW":{label:"\u986F\u793A\u6A21\u5F0F",system:"\u8DDF\u96A8\u7CFB\u7D71",light:"\u6DFA\u8272",dark:"\u6DF1\u8272"}};function _u({ctx:e}){let[t,n]=(0,j.useState)(tr),a=e.get("locale"),o=(0,j.useSyncExternalStore)(a.subscribe,()=>a.getLocale().active,()=>a.getLocale().active),r=Du[o]??Du.en,s=c=>{n(c);try{localStorage.setItem(er,c)}catch{}nr(c),e.emit("theme/change")};return(0,j.createElement)("div",{className:"bt-set-row","data-standalone-appearance":""},(0,j.createElement)("div",{className:"bt-set-copy"},(0,j.createElement)("span",null,r.label)),(0,j.createElement)("div",{className:"bt-set-control"},(0,j.createElement)("select",{className:"bt-select","aria-label":r.label,value:t,onChange:c=>s(c.target.value)},(0,j.createElement)("option",{value:"system"},r.system),(0,j.createElement)("option",{value:"light"},r.light),(0,j.createElement)("option",{value:"dark"},r.dark))))}function Xg({ctx:e,snapshot:t,hostIdentity:n}){let a=e.get("locale"),o=(0,j.useSyncExternalStore)(a.subscribe,()=>a.getLocale().active,()=>a.getLocale().active);return(0,j.createElement)(j.Fragment,null,(0,j.createElement)("div",{className:"bt-set-row","data-standalone-locale":""},(0,j.createElement)("div",{className:"bt-set-copy"},(0,j.createElement)("span",null,"\u754C\u9762\u8BED\u8A00 (Language)"),(0,j.createElement)("span",{className:"bt-set-hint"},"\u5B9E\u65F6\u5207\u6362\u5DE5\u4F5C\u53F0\u8BED\u8A00")),(0,j.createElement)("div",{className:"bt-set-control"},(0,j.createElement)("select",{className:"bt-select","aria-label":"\u754C\u9762\u8BED\u8A00",value:o.startsWith("en")?"en":o==="zh-TW"?"zh-TW":"zh",onChange:r=>a.setLanguage(r.target.value)},(0,j.createElement)("option",{value:"zh"},"\u7B80\u4F53\u4E2D\u6587"),(0,j.createElement)("option",{value:"zh-TW"},"\u7E41\u9AD4\u4E2D\u6587"),(0,j.createElement)("option",{value:"en"},"English")))),(0,j.createElement)("div",{className:"bt-set-row","data-host-identity":""},(0,j.createElement)("div",{className:"bt-set-copy"},(0,j.createElement)("span",null,"\u5BBF\u4E3B\u6784\u5EFA\u6807\u8BC6 (Host identity)"),(0,j.createElement)("span",{className:"bt-set-hint"},`version=${n?.version??t?.version??"unknown"} \xB7 build=${n?.buildId??"unknown"} \xB7 assets=${String(n?.clientSha256??"").slice(0,12)||"n/a"}`))))}function Zg({ctx:e,useRoster:t}){let n=t(a=>a);return(0,j.useEffect)(()=>{n?.ready&&e.sessions.syncFromSnapshot(n.bots,n.rooms,n.partActivity,n.agents,n.partTitles)},[e,n]),null}function em({ctx:e,feed:t,client:n,hostIdentity:a}){let o=(0,j.useMemo)(()=>{let g=e.slots.entries("sidebar.workspaces")[0],b=typeof g?.inject=="function"?g.inject():null,h=b?.hooks?.roster,f=b?.hooks?.ui,y=b?.actions,x=I=>b?.hooks?.[I]?Ro(b.hooks[I]):void 0,k={useRoster:x("roster"),useWork:x("work"),useCards:x("cards"),useHeldCards:x("heldCards"),workStore:b?.hooks?.work};return{rosterStore:h,uiStore:f,actions:y,hooks:k}},[e,e.slots.getVersion("sidebar.workspaces")]),r=(0,j.useSyncExternalStore)(o.rosterStore?.subscribe??(()=>()=>{}),o.rosterStore?.getSnapshot??(()=>Ln),o.rosterStore?.getSnapshot??(()=>Ln)),s=(0,j.useMemo)(()=>{let m=o.uiStore;return m?Ro(m):(g=b=>b)=>g({})},[o.uiStore]),c=(0,j.useSyncExternalStore)(e.sessions.activeTarget.subscribe,e.sessions.activeTarget.getSnapshot,e.sessions.activeTarget.getSnapshot);(0,j.useEffect)(()=>{if(r?.ready){e.sessions.syncFromSnapshot(r.bots,r.rooms,r.partActivity,r.agents,r.partTitles);let m=e.sessions.list.getSnapshot();if(!Object.values(m.byId).find(b=>(b?.retainedBy?.mainView??0)>0)?.id&&r.mainBotId){let b=r.byId[r.mainBotId];e.sessions.setMainSession(b?.sessionId??r.mainBotId)}}},[e,r]);let l=o.hooks.workStore;(0,j.useEffect)(()=>{if(!l)return;let m=()=>e.sessions.syncRunning(l.getSnapshot()?.turns);return m(),l.subscribe(m)},[e,l,r?.ready]);let i=Dn(r,c)?.sessionId;(0,j.useEffect)(()=>{e.sessions.setCompletionUnread(i,!1)},[e,i]),(0,j.useEffect)(()=>{if(!(!t||!o.rosterStore))return t.subscribe("notice",m=>{if(m?.kind!=="message"&&m?.kind!=="group")return;let g=Dn(o.rosterStore.getSnapshot(),e.sessions.activeTarget.getSnapshot());m.sessionId!==g?.sessionId&&e.sessions.setCompletionUnread(m.sessionId,!0)})},[e,t,o.rosterStore]);let d=(0,j.useMemo)(()=>({...o.actions??{},godbot:{...o.actions?.godbot??{},updateSessionMeta:e.sessions.updateSessionMeta,hostIdentity:a}}),[o.actions,e,a]),u=(0,j.useCallback)(m=>{let g=c?.sessionId||m;g&&e.sessions.setViewedPart(g,null)},[c?.sessionId,e]);return(0,j.createElement)(wl,{roster:r,rosterStore:o.rosterStore,hooks:o.hooks,activeTarget:c,client:n,actions:d,useUi:s,feed:t,onResetPart:u})}function t0(e){let{ctx:t}=e,n=(0,j.useSyncExternalStore)(ro,bn),a=pn(n),o=(0,j.useMemo)(()=>Cr(t.connection),[t]),r=(0,j.useCallback)(h=>{let f=pn(bn()),y=!h||h==="workbenches"&&["desktop","cluster"].includes(f.panel);_t({panel:h},{replace:y,backToPanelParent:y})},[]),s=(0,j.useCallback)(()=>r("workbenches"),[r]),c=(0,j.useCallback)(()=>r("inbox"),[r]),l=(0,j.useCallback)(()=>r("transfer"),[r]),i=(0,j.useCallback)(h=>{let f=pn(bn());_t({hash:ta(h.id,h.id===f.peerId?f.hash:void 0),panel:"",localHash:f.isRemote?void 0:f.hash},{replace:f.panel==="workbenches"})},[]),d=hl(a.panel==="workbenches",{peerId:a.peerId,location:n,onSelected:i}),u=(0,j.useCallback)((h,f)=>_t({hash:h},f),[]),m=(0,j.useCallback)((h,f)=>u(ta(a.peerId,h),f),[u,a.peerId]),g=()=>{let h=window.history.state?.godbotLocalHash,f=typeof h=="string"&&h.startsWith("#")?h:"#/godbot";_t({hash:f,panel:""},{replace:a.panel==="workbenches"})},b=d.selectedPeer;return(0,j.useLayoutEffect)(()=>qn(t.get("locale")),[t]),(0,j.useEffect)(()=>{let h=Qt(Ru+Kn+Lu+Ou+Bu,"workspace-controls");return()=>h.remove()},[]),(0,j.useLayoutEffect)(()=>{if(!a.isRemote)return;let h=ad(),f=Wa();return()=>{f(),h()}},[a.isRemote]),(0,j.createElement)(j.Fragment,null,a.isRemote?b?(0,j.createElement)(j.Suspense,{fallback:(0,j.createElement)(Et,{variant:"boot",title:b.name||v("Remote workbench"),label:v("Connecting\u2026")})},(0,j.createElement)(Jg,{key:b.id,selection:d,manage:s,local:g,colorSchemeControl:(0,j.createElement)(_u,{ctx:t}),launchSessions:()=>r("remote-session"),route:a.hash,onNavigate:m})):(0,j.createElement)(tm,{route:a,selection:d,openPicker:s,goLocal:g}):(0,j.createElement)(nm,{...e,client:o,openPicker:s,openInbox:c,openTransfer:l,hash:a.hash,navigateHash:u}),(0,j.createElement)(Sl,{client:o,route:a,setPage:r,selection:d,goLocal:g}))}function tm({route:e,selection:t,openPicker:n,goLocal:a}){let o=!e.peerId||t.restoreError,r=t.choices.find(c=>c.id===e.peerId)?.name,s=(0,j.createElement)(j.Fragment,null,t.restoreError&&(0,j.createElement)("button",{type:"button",className:"bt-soft",onClick:t.retry},v("Refresh")),(0,j.createElement)("button",{type:"button",className:"bt-soft",onClick:n},Mn("Remote Access")),(0,j.createElement)("button",{type:"button",className:"bt-soft",onClick:a},Mn("This device")));return(0,j.createElement)(ea,{"data-godbot-remote-workbench":"",header:(0,j.createElement)("h1",null,r||v("Remote workbench"))},o?(0,j.createElement)("div",{className:"gb-sv-empty"},(0,j.createElement)("p",{role:"alert"},t.restoreError?Nn(t.restoreError):v("Connection unavailable")),(0,j.createElement)("div",{className:"gb-chat-tools"},s)):(0,j.createElement)(Et,{variant:"boot",contained:!0,title:r||v("Remote workbench"),label:v("Connecting\u2026"),actions:s}))}function nm({ctx:e,feed:t,snapshot:n,hostIdentity:a,baseHooks:o,client:r,openPicker:s,openInbox:c,openTransfer:l,hash:i,navigateHash:d}){let[u,m]=(0,j.useState)(!1),g=(0,j.useMemo)(()=>Xa(e.slots,o),[e.slots,o]),b=(0,j.useMemo)(()=>Mu(e,d),[e,d]);(0,j.useLayoutEffect)(()=>b.receive(i),[b,i]),(0,j.useLayoutEffect)(()=>{let z=e.slots.register({name:"conversation.session.header",priority:0,inject:()=>{let ie=e.sessions.activeTarget.getSnapshot();return{sessionId:ie?.partId||ie?.sessionId||"",hooks:o}}},()=>null),W=e.slots.register({name:"settings.general.item",id:"color-scheme",order:1},()=>(0,j.createElement)(_u,{ctx:e})),oe=e.slots.register({name:"settings.general.item",id:"standalone-info",order:2},()=>(0,j.createElement)(Xg,{ctx:e,snapshot:n,hostIdentity:a})),ne=b.bind(),se=Au(e,r,{manageLocale:!1,locationRoute:b,clusterButton:ie=>(0,j.createElement)(Pu,ie),computerButton:()=>(0,j.createElement)(kl,{onOpen:s}),onInbox:c,onTransfer:l});return m(!0),()=>{m(!1),ne(),se?.(),oe(),W(),z()}},[e,r,o,n,a,s,c,l,b]);let h=(0,j.useSyncExternalStore)(e.sessions.activeTarget.subscribe,e.sessions.activeTarget.getSnapshot,e.sessions.activeTarget.getSnapshot),f=h?.partId||h?.sessionId||"",y=(0,j.useSyncExternalStore)(z=>e.slots.subscribe("sidebar.workspaces",z),()=>e.slots.getVersion("sidebar.workspaces"),()=>e.slots.getVersion("sidebar.workspaces")),x=(0,j.useSyncExternalStore)(z=>e.slots.subscribe("sidebar.settings",z),()=>e.slots.getVersion("sidebar.settings"),()=>e.slots.getVersion("sidebar.settings")),I=e.slots.entries("sidebar.workspaces")[0]?.inject?.()?.hooks?.roster,N=(0,j.useMemo)(()=>({wide:!0,renderSlot:g}),[g]),B=(0,j.useMemo)(()=>f?{sessionId:f}:null,[f]),A=e.get("workspaceReview"),$=(0,j.useSyncExternalStore)(A.subscribe,()=>A.getSnapshot()!==null,()=>A.getSnapshot()!==null);return(0,j.createElement)(j.Fragment,null,(0,j.createElement)(ea,{sidebar:(0,j.createElement)(j.Fragment,null,(0,j.createElement)(Sn,{slots:e.slots,name:"sidebar.workspaces",baseHooks:o,props:Qg}),(0,j.createElement)("div",{className:"gb_footArea"},(0,j.createElement)("div",{className:"gb_footerActions"}),(0,j.createElement)("div",{className:"gb_settingsArea"},(0,j.createElement)(Sn,{slots:e.slots,name:"sidebar.settings",baseHooks:o,props:N})))),header:(0,j.createElement)(j.Fragment,null,(0,j.createElement)("div",{className:"gb_headerLeading"}),B?(0,j.createElement)(Sn,{slots:e.slots,name:"conversation.session.header",baseHooks:o,props:B}):null)},u?(0,j.createElement)(em,{ctx:e,feed:t,client:r,hostIdentity:a}):(0,j.createElement)(Et,{variant:"boot",contained:!0,title:"Godbot",label:v("Setting up your Main Bot\u2026")})),(0,j.createElement)(Sn,{slots:e.slots,name:"shell.overlay",baseHooks:o}),$?(0,j.createElement)(j.Suspense,{fallback:(0,j.createElement)(Et,{variant:"panel",overlay:!0,label:v("Loading\u2026")})},(0,j.createElement)(Yg,{state:A})):null,I&&!u?(0,j.createElement)(Zg,{ctx:e,useRoster:z=>(0,j.useSyncExternalStore)(I.subscribe,()=>z(I.getSnapshot()),()=>z(I.getSnapshot()))}):null)}function n0(e){return Za(e)}export{t0 as AppShell,nr as applyColorScheme,n0 as createAppBaseHooks,tr as readColorSchemePref};
