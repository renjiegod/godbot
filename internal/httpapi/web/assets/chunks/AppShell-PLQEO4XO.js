import{$a as xl,A as Zs,Aa as tl,B as dn,Ba as nl,C as ei,Ca as un,D as Vo,Da as ol,E as ti,Ea as al,F as ni,Fa as rl,G as oi,Ga as sl,H as ai,Ha as il,I as Ho,Ia as ll,Ja as cl,K as li,Ka as dl,La as ul,Ma as pl,N as Jo,Na as bl,Oa as gl,P as ci,Pa as hl,Q as di,Qa as Zo,R as ui,Ra as Bn,S as pi,T as bi,U as gi,V as mi,W as fi,X as hi,Y as vi,Ya as vl,Z as Ei,Za as ea,_ as Ri,_a as wl,a as hr,b as Kn,c as vr,ca as Oi,d as yr,da as Pi,e as wr,ea as Mi,f as xr,fa as Bi,g as jr,ga as Di,h as as,ha as _i,i as rs,ia as ji,j as Fo,ja as zi,k as Qt,ka as $i,l as Dt,la as Qo,m as ss,ma as Ui,n as is,na as qi,o as cs,oa as Fi,p as ds,pa as Wi,q as Fs,qa as Gi,r as Ws,ra as Vi,s as Gs,sa as Hi,t as Vs,ta as Ki,u as Hs,ua as Ji,v as Ks,va as Yi,w as Js,wa as Qi,x as Ys,xa as Xi,y as Qs,ya as Zi,z as Xs,za as el}from"./chunk-75ST5XOU.js";import{a as At,b as Zr,c as es,h as ts,j as Pn,l as ns,n as os,o as qo,p as Yo,q as Li}from"./chunk-P2L2RMVB.js";import{A as fl,D as pn,E as ta,J as yl,K as bn,L as ro,M as _t,a as kr,b as In,c as Sr,d as Wt,e as Ii,h as Ai,p as ml,t as De,u as We,v as It,w as Xo,x as yt,y as Xt,z as ao}from"./chunk-QSUU57RA.js";import{a as Yn,d as _r,e as jo,f as zo}from"./chunk-Q7ESSNCL.js";import{a as Qa,b as Xa,c as Za}from"./chunk-B3Y3MYBT.js";import{a as Ro,b as Ja,c as kn,e as Ya}from"./chunk-Y4K7WSMB.js";import"./chunk-72RWITD6.js";import{a as Mn}from"./chunk-DZOFY5YC.js";import{b as ki,d as Si,f as Ni,i as Ci,k as Ti}from"./chunk-DF7WD3PG.js";import{$a as Es,$b as Us,Ab as Ds,B as Uo,Bc as xi,Ca as hs,Cb as _s,D as Fr,E as Wr,Ea as vs,F as Vr,Gb as js,Ha as ys,Ia as ws,Ib as cn,J as Xn,Ja as xs,M as Hr,Ma as ks,Na as Ss,Nb as zs,Oa as Ns,Q as Bt,S as Kr,Sa as Cs,Ua as Ts,Zb as $s,a as Yt,ac as qs,b as st,c as Rn,d as Rr,dc as Ko,e as Lr,f as Or,ga as ls,gb as Is,hb as As,hc as ri,i as Jn,ib as Rs,ic as si,j as Pr,k as Mr,l as Br,lb as Ls,m as Dr,mb as Os,nb as Ps,oa as Vt,ob as ln,oc as ii,pa as us,qa as ps,qc as yi,rc as wi,s as $o,sb as Ms,t as zr,ta as bs,u as Ln,ub as Go,v as $r,va as gs,w as Ur,x as Qn,xa as ms,ya as fs,yb as Bs,z as qr}from"./chunk-WL33ONUC.js";import{A as Do,B as _o,D as Gr,G as Ot,H as Wo,J as oo,d as Bo,f as Cr,g as Tr,h as Er,q as An,r as Ir,y as Ar}from"./chunk-VJNPPGJH.js";import{a as qt}from"./chunk-KW7G6VIT.js";import{Aa as Yr,Ca as Qr,D as dr,Da as Xr,Ea as sn,F as ur,Fa as no,H as Cn,I as Oo,K as Po,L as Tn,O as Mo,P as pr,Q as br,R as En,S as gr,W as rn,Y as mr,Z as fr,a as Ft,b as Vn,ca as Nr,d as an,da as Gt,e as sr,f as ir,i as Nn,j as lr,k as cr,la as Se,ma as Zn,pa as eo,qa as to,r as Hn,sa as On,ya as Jr}from"./chunk-HFF6ZSTX.js";import{a as Ka}from"./chunk-VXFZBI2C.js";import"./chunk-6LAT5ADO.js";import{a as Et}from"./chunk-JRWSSUZC.js";import{a as er,f as Kt,g as Jt}from"./chunk-35BLS5Z4.js";import{a as Lo}from"./chunk-JZIGDEJK.js";import{b as tr,g as nr,h as Gn,i as or,j as ar,k as rr}from"./chunk-CZAIFAME.js";import{a as Me,c as Fn,d as h,e as Sn,f as Wn}from"./chunk-X5FHB7CA.js";import{b as Re}from"./chunk-6DHFEWGX.js";var j=Re(Me(),1);var Ke=Re(Me(),1);var kl=["--bt-skin-main","--bt-skin-sidebar","--bt-skin-card"],Qu=/^#([0-9a-f]{3,4}|[0-9a-f]{6}|[0-9a-f]{8})$/i,Xu=/^rgba?\(\s*([\d.]+)[\s,]+([\d.]+)[\s,]+([\d.]+)(?:\s*[,/]\s*([\d.]+)(%?))?\s*\)$/i;function Dn(e){let t=String(e??"").trim(),n=Qu.exec(t);if(n!==null){let o=n[1],r=c=>{let l=o.length<=4?o[c]+o[c]:o.slice(c*2,c*2+2);return Number.parseInt(l,16)},s=o.length===4||o.length===8?r(3)/255:1;return{r:r(0),g:r(1),b:r(2),a:s}}let a=Xu.exec(t);if(a!==null){let o=a[4]===void 0?1:a[5]==="%"?Number(a[4])/100:Number(a[4]);return{r:Number(a[1]),g:Number(a[2]),b:Number(a[3]),a:Math.max(0,Math.min(1,o))}}}var so=e=>Math.max(0,Math.min(255,Math.round(e))).toString(16).padStart(2,"0"),io=({r:e,g:t,b:n},a)=>`#${so(e)}${so(t)}${so(n)}${so(a*255)}`,Sl=e=>Dn(e)?.a??1;function Zu({main:e,sidebar:t,colors:n},{minAlpha:a=.7}={}){let o={},r=l=>Math.min(1,Math.max(l,a)),s=Sl(e),c=Sl(t);if(s<1){let l=r(s);o["--bt-skin-main"]=io(Dn(n.main)??{r:252,g:252,b:252},l),o["--bt-skin-card"]=io(Dn(n.card)??{r:255,g:255,b:255},l)}return c<1&&(o["--bt-skin-sidebar"]=io(Dn(n.sidebar)??{r:247,g:247,b:247},r(c))),o}function Nl(e,t,{minAlpha:n=.7}={}){let a=e?.body;if(a===void 0)return{};let r=a.hasAttribute?.("data-ds-dark-theme")===!0?t.dark:t.light,s={main:r.bg,sidebar:r.sidebar,card:r.card},c=e.defaultView?.getComputedStyle?.(a),l=i=>{let d=c?.getPropertyValue?.(i)?.trim()??"";if(d===""||Dn(d)!==void 0)return d;let p=e.createElement("canvas");p.width=p.height=1;let m=p.getContext("2d");m.fillStyle=d,m.fillRect(0,0,1,1);let[g,b,v,f]=m.getImageData(0,0,1,1).data;return io({r:g,g:b,b:v},f/255)};return Zu({main:l("--dsw-alias-bg-base"),sidebar:l("--dsw-specific-sidebar-fill"),colors:s},{minAlpha:n})}function Cl(e,t){let n=e?.body;return{apply:()=>{if(n===void 0)return;let o=t()??{};for(let r of kl)o[r]===void 0?n.style.removeProperty(r):n.style.getPropertyValue?.(r)!==o[r]&&n.style.setProperty(r,o[r])},clear(){if(n!==void 0)for(let o of kl)n.style.removeProperty(o)}}}var re=Re(Me(),1);var Ul=Re(Ka(),1);var bt=Re(Me(),1);var na=At.notify;function Tl({before:e,after:t,viewing:n,focused:a,enabled:o,muted:r,group:s}){if(e===void 0||o!==!0||r===!0||n===!0&&a===!0)return;let c=e?.pendingInteraction!==void 0;if(t?.pendingInteraction!==void 0&&(!c||t.pendingInteraction!==e.pendingInteraction))return"question";if(s!==!0&&t?.completionUnread===!0&&e?.completionUnread!==!0)return"reply"}function El({title:e,kind:t}){let n=String(e??"").trim().slice(0,60),a=h(t==="question"?"Waiting for your answer":"A new reply is waiting");return{title:n===""?"Godbot":n,body:a}}function Il(e){try{let t=JSON.parse(e??"null");if(t===null||typeof t!="object")return{enabled:!0,muted:{}};let n=t.muted!==null&&typeof t.muted=="object"?Object.fromEntries(Object.entries(t.muted).filter(([,a])=>a===!0)):{};return{enabled:t.enabled!==!1,muted:n}}catch{return{enabled:!0,muted:{}}}}function Al(e,t){let n=typeof t.enabled=="boolean"?t.enabled:e.enabled,a={...e.muted};return t.mute!==void 0&&(t.mute.on===!0?a[t.mute.id]=!0:delete a[t.mute.id]),{enabled:n,muted:a}}function Rl(e){let t=0;for(let n of e??[])(n.unread===!0||n.pending===!0)&&(t+=1);return t}function Ll({statuses:e,roster:t,approvals:n=[]}){let a=[];for(let[o,r]of[[!1,t.bots??[]],[!0,t.rooms??[]]])for(let s of r){let c=s.sessionId??s.id,l=e?.get(c),i=t.questions?.[c],d=n.filter(g=>o?g.roomId===s.id:g.roomId===void 0&&g.botId===s.id),p=l?.pendingInteraction,m=[...i?[`question:${i.id}`]:[],...d.map(g=>`approval:${g.id}`),...p!==void 0?[`interaction:${p?.id??p?.kind??"pending"}`]:[]].sort();l===void 0&&m.length===0||a.push({id:s.id,sessionId:c,name:s.name,group:o,unread:l?.completionUnread===!0,pending:m.length>0,status:{...l,pendingInteraction:m.length>0?m.join("|"):void 0}})}return a}var ep=e=>Promise.resolve(co()?.notify?.(e)).catch(()=>{}),co=()=>typeof window>"u"?void 0:Yt(),aa=()=>Il(typeof localStorage>"u"?null:localStorage.getItem(na)),tp=e=>{try{localStorage.setItem(na,JSON.stringify(e))}catch{}return e},oa=new Set,lo=aa();function np(){let[,e]=(0,bt.useState)(0);return(0,bt.useEffect)(()=>{let t=()=>e(n=>n+1);return oa.add(t),()=>{oa.delete(t)}},[]),lo}function Ol(e){lo=tp(Al(lo,e));for(let t of oa)t();return lo}function Pl({useSessions:e,useSessionStatus:t,useRoster:n,useWork:a,actions:o}){let r=a(d=>d),s=n(d=>d),c=t(d=>d),l=e(d=>Object.values(d.byId).find(p=>(p?.retainedBy?.mainView??0)>0)?.id??null),i=(0,bt.useRef)(new Map);return(0,bt.useEffect)(()=>{co()?.onOpenSession?.(p=>{o.openSession?.(p)})},[]),(0,bt.useEffect)(()=>{let d=aa(),p=document.hasFocus?.()!==!1&&document.visibilityState!=="hidden",m=Ll({statuses:c,roster:s,approvals:r.approvals}),g=new Map;for(let b of m){let{id:v,sessionId:f,name:y,group:x,status:S}=b,I=i.current.get(v);g.set(v,S);let N=Tl({before:I,after:S,viewing:l===f,focused:p,enabled:d.enabled,muted:d.muted[v]===!0,group:x});N!==void 0&&ep({sessionId:v,...El({title:y,kind:N})})}i.current=g,co()?.setBadge?.(Rl(m))},[c,l,s,r]),null}function Ml(){let e=np(),[t,n]=(0,bt.useState)(void 0);(0,bt.useEffect)(()=>{let o=!1;return Promise.resolve(co()?.notifyStatus?.()).then(r=>{o||n(r)}).catch(()=>{}),()=>{o=!0}},[]);let a=t==="denied";return(0,bt.createElement)("div",{className:"bt-set-row"},(0,bt.createElement)("div",{className:"bt-set-copy"},(0,bt.createElement)("span",null,h("Notifications")),(0,bt.createElement)("span",{className:"bt-set-hint"},h("Tell me when a Bot answers while I am looking elsewhere.")),a?(0,bt.createElement)("span",{className:"bt-set-hint bt-danger",role:"alert"},h("System notifications are turned off for Godbot. Unread marks still show them.")):null),(0,bt.createElement)("div",{className:"bt-set-control"},(0,bt.createElement)(cn,{label:h("Notifications"),on:e.enabled===!0,onChange:o=>Ol({enabled:o})})))}function ra(e){return aa().muted[e]===!0}function Bl(e){return Ol({mute:{id:e,on:!ra(e)}})}function sa({mode:e,plain:t=!1}){return{shell:e==="bot",conversation:e==="bot"&&!t}}var gn=["shell","conversation"];function Dl(e,t){for(let n of[...e].reverse())try{n?.()}catch(a){console.warn(`[Godbot] ${t}`,a)}}function _l(e,{onError:t}={}){let n={shell:[],conversation:[]},a=c=>{let l=n[c];n[c]=[],Dl(l,`withdraw ${c}`)},o=c=>{let l=[];try{for(let i of e[c]())i&&l.push(i());return n[c]=l,!0}catch(i){return Dl(l,`roll back ${c}`),console.warn(`[Godbot] install ${c}`,i),t?.(c,i),!1}},r={},s={reconcile(c){r=c;for(let l of[...gn].reverse())c[l]||a(l);for(let l of gn)if(!(!c[l]||n[l].length>0)&&!o(l))break},remount(c,l=r){if(gn.includes(c)){for(let i of gn.slice(gn.indexOf(c)+1))a(i);a(c),s.reconcile(l)}},dispose(){for(let c of[...gn].reverse())a(c)}};return s}function mn(e,{priority:t,key:n,id:a}){if(t===void 0)return;let o=e.filter(r=>(n===void 0||r.options?.key===n)&&(a===void 0||r.options?.id===a)).map(r=>(r.options?.priority??0)-1);return Math.min(t,...o)}var op=Kt(()=>import("./settings-EYD5NDJS.js").then(e=>({default:e.SettingsDialog}))),ap={"settings.launcher":{kind:"single",scope:"root"},"settings.trigger":{kind:"single",scope:"root"},"settings.header":{kind:"single",scope:"root"},"settings.action":{kind:"list",scope:"root"},"settings.close":{kind:"single",scope:"root"},"settings.section":{kind:"list",scope:"root"},"settings.section.icon":{kind:"list",scope:"root",inline:!0},"settings.onboarding":{kind:"list",scope:"root"},"settings.general.item":{kind:"list",scope:"root"}},rp=new Set(["welcome-notice"]),sp=160,ip=2e3,lp=800,ql=new Set(["checking","downloading","verifying","installing"]);function la(e){let t=e,n=new Set;return{getSnapshot:()=>t,subscribe:a=>(n.add(a),()=>n.delete(a)),set:a=>{t=typeof a=="function"?a(t):a;for(let o of[...n])o()}}}var cp=e=>(typeof e=="function"?e():e)??"";function ia(e,t,n,a){let o=-1,r=-1,s=[];return{getSnapshot:()=>{let c=e.getVersion(n),l=t()?.getSnapshot?.()?.revision??0;return(c!==o||l!==r)&&(o=c,r=l,s=a(e.entries(n))),s},subscribe:c=>{let l=[e.subscribe(n,c)],i=t();return typeof i?.subscribe=="function"&&l.push(i.subscribe(c)),()=>{for(let d of l)d()}}}}var Fl=(e,t)=>e.order-t.order,dp=e=>e.map(t=>({id:t.options.id??"",order:t.options.order??0,label:cp(t.options.label)})).sort(Fl),Wl=e=>e.map(t=>({id:t.options.id??"",order:t.options.order??0})).sort(Fl),up=e=>Wl(e).filter(t=>!rp.has(t.id));function pp(e){let t=la({failed:!1,opening:!1}),n=!0,a=!1,o=e?.subscribe(r=>{n&&(a=!0,t.set(s=>({...s,presentation:r,failed:!1})))});return e?.status().then(r=>{n&&!a&&t.set(s=>({...s,presentation:r}))},()=>{n&&!a&&t.set(r=>({...r,failed:!0}))}),{store:t,open:()=>{let r=t.getSnapshot();!n||e===void 0||r.opening||ql.has(r.presentation?.phase)||(t.set({...r,opening:!0}),e.open().catch(()=>{n&&t.set(s=>({...s,failed:!0}))}).finally(()=>{n&&t.set(s=>({...s,opening:!1}))}))},dispose:()=>{n=!1,o?.()}}}function bp(e){let t=Object.values(e?.byId??{}).find(n=>(n?.retainedBy?.mainView??0)>0);return e?.phase==="ready"&&(t===void 0||t.blank===!0)}function gp({steps:e,requested:t,active:n,completed:a}){return t!==void 0?e.find(o=>o.id===t):n?e.find(o=>!a.has(o.id)):void 0}function mp(e){let[t,n]=(0,re.useState)(!1),[a,o]=(0,re.useState)(!1),r=(0,re.useRef)(e),s=(0,re.useRef)(void 0);return(0,re.useLayoutEffect)(()=>{let c=r.current;if(r.current=e,e!=="connected"){n(!1);return}(c==="disconnected"||c==="connecting")&&n(!0)},[e]),(0,re.useLayoutEffect)(()=>{if(!t||a)return;let c=setTimeout(()=>n(!1),ip);return()=>clearTimeout(c)},[t,a]),(0,re.useLayoutEffect)(()=>{if(e==="connecting"){s.current=Date.now();return}let c=s.current;if(c===void 0)return;s.current=void 0;let l=lp-(Date.now()-c);if(l<=0)return;o(!0);let i=setTimeout(()=>o(!1),l);return()=>{clearTimeout(i),o(!1)}},[e]),e==="connecting"||a?"connecting":e==="disconnected"?"disconnected":t?"recovered":void 0}var jl={check:"Could not check for updates. Try again later.","check-network":"Could not check for updates. Check your connection and try again.",download:"Could not download the update. Try again.","download-network":"Could not download the update. Check your connection and try again.",install:"Could not install the update. Try again later.","install-network":"Could not install the update. Check your connection and try again.","stop-failed":"Tasks could not stop safely, so the update was not installed. Try again later.","tasks-changed":"New tasks started. Confirm again to stop them and update.","tasks-unavailable":"Task status is not available. Try again when the workspace is ready.","fullscreen-timeout":"Could not leave full screen. Leave full screen and try again."};function Gl(e){let{presentation:t,failed:n}=e;if(n||t===void 0)return{label:h("Retry update"),detail:h("Retry update")};let a={idle:"",checking:h("Checking for updates\u2026"),available:h("New version"),downloading:h("{percent}%",{percent:t.percent??0}),verifying:h("Verifying the update\u2026"),installing:h("Getting ready to restart\u2026"),ready:h("Install and restart"),error:h("Retry update")}[t.phase]??"";return t.phase==="checking"||t.phase==="verifying"||t.phase==="installing"?{label:a,detail:t.version??a}:t.phase==="error"?{label:a,detail:h(jl[t.failure??"install"]??jl.install)}:t.phase==="downloading"&&t.version!==void 0?{label:a,detail:h("Downloading the update: {percent}%, version {version}",{percent:t.percent??0,version:t.version})}:{label:a,detail:t.version===void 0?a:h("{label}: {version}",{label:a,version:t.version})}}var Vl=e=>e.failed||e.presentation!==void 0&&e.presentation.phase!=="idle";function fp({view:e,hidden:t,onOpen:n}){if(t||!Vl(e))return null;let a=Gl(e),o=e.failed||e.presentation?.phase==="error",r=e.opening||ql.has(e.presentation?.phase);return(0,re.createElement)(Gn,{label:a.detail,side:"top"},(0,re.createElement)("button",{type:"button",className:"bt-dsh-update","aria-label":a.label,"aria-disabled":r,onClick:()=>{r||n()}},(0,re.createElement)("span",{className:"bt-dsh-update-icon","aria-hidden":!0},o?(0,re.createElement)("span",{className:"bt-dsh-update-dot"}):r?(0,re.createElement)(rr,{size:14,className:"bt-spin"}):(0,re.createElement)(ar,{size:14})),(0,re.createElement)("span",null,a.label)))}function hp({useDesktopUpdate:e,useConnectionState:t}){let n=e(r=>r),a=t(r=>r);if((a==="disconnected"||a==="connecting")&&n.presentation?.phase!=="installing"||!Vl(n))return null;let o=Gl(n);return(0,re.createElement)(Gn,{label:o.detail,side:"right"},(0,re.createElement)("span",{role:"img","aria-label":o.label,className:"bt-dsh-update-badge"}))}function vp({wide:e}){return(0,re.createElement)(re.Fragment,null,(0,re.createElement)(Cn),e?(0,re.createElement)("span",{className:"bt-settings-trigger-label"},h("Settings")):null)}function yp(e){let{wide:t,renderSlot:n,actions:a,useUi:o,useRoster:r,useUpdate:s,useSessions:c,useSections:l,useGeneralItems:i,useOnboardingSteps:d,useOnboardingRequest:p,useConnectionState:m,useDesktopUpdate:g,useSettingsShortcut:b,reconnect:v,openDesktopUpdate:f,openOnboarding:y,finishOnboarding:x,holdSeat:S}=e,I=o(B=>B.settings),N=r(B=>B),M=l(B=>B),A=i(B=>B),$=d(B=>B),z=p(B=>B),W=m(B=>B),oe=g(B=>B),ne=b(B=>B),se=c(bp),[ie,Le]=(0,re.useState)(()=>new Set);(0,re.useEffect)(()=>{se||Le(new Set)},[se]);let Y=gp({steps:$,requested:z,active:se,completed:ie}),be=(0,re.useRef)(Y);(0,re.useEffect)(()=>{let B=be.current===void 0&&Y!==void 0;be.current=Y,B&&I&&a.closeSettings()},[Y,I]);let Oe=B=>{x(),Le(T=>T.has(B)?T:new Set([...T,B]))},ve=mp(W),ze=oe.presentation?.phase==="installing",[je,Ve]=sn(I,sp),ge=!!je;(0,re.useEffect)(()=>ge?a.holdSettingsLook?.():void 0,[ge]),(0,re.useLayoutEffect)(()=>S?.(),[]);let ke=I!=null,Pe=()=>a.openSettings("general");return(0,re.createElement)(re.Fragment,null,(0,re.createElement)("div",{className:"bt-settings-row","data-rail":t?void 0:""},n("settings.launcher",{wide:t,settingsOpen:ke,openSettings:Pe,openOnboarding:y,...ne?.keys?.length?{settingsShortcut:{keys:ne.keys,aria:ne.aria}}:{}},{fallback:(0,re.createElement)(Gn,{disabled:ke,label:h("Settings"),shortcutKeys:ne?.keys},(0,re.createElement)("button",{type:"button",className:"bt-settings-trigger","aria-label":h("Settings"),"aria-keyshortcuts":ne?.aria,"aria-haspopup":"dialog","aria-expanded":ke,onClick:Pe},n("settings.trigger",{wide:t})))}),(0,re.createElement)(or,{state:t&&!ze?ve:void 0,disconnectedLabel:h("Connection lost. Refresh to retry"),connectingLabel:h("Reconnecting"),recoveredLabel:h("Connected"),reconnectActionLabel:h("Connection lost. Reconnect now"),restartActionLabel:h("Connection dropped and retrying. Reconnect now"),onReconnect:v}),t?(0,re.createElement)(fp,{view:oe,hidden:ve!==void 0&&!ze,onOpen:f}):null),je?(0,Ul.createPortal)((0,re.createElement)(Jt,{fallback:(0,re.createElement)(Et,{variant:"panel",overlay:!0,label:h("Loading\u2026")})},(0,re.createElement)(op,{page:je.page,id:je.id,roster:N,actions:a,useUpdate:s,leaving:Ve,dsh:{sections:M,items:A,renderSlot:n}})),document.body):null,Y!==void 0?n("settings.onboarding",{stepId:Y.id,explicit:z!==void 0,complete:()=>Oe(Y.id),openSection:B=>{x(),a.openSettings(...wp(B))}},{only:Y.id}):null)}function wp(e){return e==="general"?["general"]:e==="models"?["models"]:["dsh",e]}function zl(e,t,n){let a=e?.version!==t?.version?"version":"commit";return[e?.[a]??n,t?.[a]??n]}function $l({label:e,from:t,to:n,done:a}){return(0,re.createElement)(re.Fragment,null,(0,re.createElement)("span",{className:"bt-release-label"},e),(0,re.createElement)("span",{className:`bt-release-name${a?" bt-release-faded":""}`},t),(0,re.createElement)("span",{"aria-hidden":!0,className:`bt-release-line${a?" bt-release-done":""}`}),(0,re.createElement)("span",{className:`bt-release-name${a?"":" bt-release-faded"}`},n))}function xp({useReleaseChange:e,dismissRelease:t,reloadPage:n}){let a=e(i=>i);if(a==null)return null;let o=h("Unknown"),[r,s]=zl(a.previous,a.host,o),[c,l]=zl(a.page,a.host,o);return(0,re.createElement)(qt,{title:h("The service version changed"),close:t,closeLabel:h("Not now"),dismissOnBackdrop:!0},(0,re.createElement)("p",null,h("This page paused live updates. Reload to load the new version.")),(0,re.createElement)("div",{className:"bt-release-grid"},(0,re.createElement)($l,{label:h("Service"),from:r,to:s,done:!0}),(0,re.createElement)($l,{label:h("Page"),from:c,to:l,done:!1})),(0,re.createElement)("div",{className:"gb-modal-actions bt-release-actions"},(0,re.createElement)("button",{type:"button",onClick:t},h("Not now")),(0,re.createElement)("button",{type:"button",className:"gb-modal-primary",onClick:n},h("Reload to load the new version"))))}function kp({useDocument:e,openDocument:t,loadDocument:n}){let a=e(o=>o);return(0,re.useEffect)(()=>{n()},[]),a.status!=="ready"?null:(0,re.createElement)("div",{className:"bt-doc-action"},a.error?(0,re.createElement)("span",{className:"bt-danger bt-set-hint",role:"alert"},h("Could not open the settings file")):null,(0,re.createElement)("button",{type:"button",className:"bt-soft bt-soft-sm",disabled:a.opening,onClick:t},h("Open settings file")))}function Sp(e,t){let n=la({status:"idle",opening:!1,error:null}),a=null,o=()=>{let r=e.getSnapshot();if(r.view===void 0){r.error!==null&&r.error!==void 0&&n.set(s=>({...s,status:"unavailable",error:r.error}));return}n.set(s=>({...s,status:r.view.hasDocument?"ready":"unavailable",error:null}))};return{store:n,load:async()=>{a??=e.subscribe(o),n.set(r=>({...r,status:r.status==="ready"?"ready":"loading",error:null})),await e.ensure(),o()},open:async()=>{let r=n.getSnapshot();if(!(r.status!=="ready"||r.opening)){n.set(s=>({...s,opening:!0,error:null}));try{let s=await t();s.ok||n.set(c=>({...c,error:s.error?.message??"failed"}))}catch(s){n.set(c=>({...c,error:String(s?.message??s)}))}finally{n.set(s=>({...s,opening:!1}))}}},dispose:()=>{a?.(),a=null}}}function Np({useDeveloperTools:e,setEnabled:t}){let n=e(c=>c),[a,o]=(0,re.useState)(!1),[r,s]=(0,re.useState)(!1);return(0,re.createElement)("div",{className:"bt-set-row"},(0,re.createElement)("div",{className:"bt-set-copy"},(0,re.createElement)("span",null,h("Show code work view")),r?(0,re.createElement)("span",{className:"bt-set-hint bt-danger",role:"alert"},h("Could not save. Try again.")):null),(0,re.createElement)("div",{className:"bt-set-control"},(0,re.createElement)(cn,{label:h("Show code work view"),on:n===!0,disabled:a||n===void 0,onChange:c=>{o(!0),s(!1),Promise.resolve(t(c)).catch(()=>s(!0)).finally(()=>o(!1))}})))}function Cp(e){let t=0;return{hold:()=>{t+=1,e?.set(!0);let n=!1;return()=>{n||(n=!0,t-=1,t===0&&e?.set(!1))}}}}function Hl(e,{face:t,actions:n,ui:a,held:o}){let r=e.slots,s=()=>e.get("locale"),c=la(void 0),l=N=>{n.closeSettings(),c.set(N)},i=()=>c.set(void 0),d=globalThis.dshDesktop,p=pp(d?.protocolVersion===1?d.updates:void 0),m={getSnapshot:()=>e.get("connection")?.state.getSnapshot(),subscribe:N=>e.get("connection")?.state.subscribe(N)??(()=>{})},g={getSnapshot:()=>e.get("shortcuts")?.catalog.getSnapshot().find(N=>N.id==="settings.open"),subscribe:N=>e.get("shortcuts")?.catalog.subscribe(N)??(()=>{})},b=ia(r,s,"settings.section",dp),v=ia(r,s,"settings.general.item",Wl),f=ia(r,s,"settings.onboarding",up),y=Cp(o),x=()=>{let N=t();return{...N,reconnect:()=>e.get("connection")?.reconnect(),openDesktopUpdate:()=>p.open(),openOnboarding:l,finishOnboarding:i,holdSeat:y.hold,hooks:{...N.hooks,sections:b,generalItems:v,onboardingSteps:f,onboardingRequest:c,connectionState:m,desktopUpdate:p.store,settingsShortcut:g}}},S=[()=>p.dispose(),r.inject("sidebar.settings",()=>{let N;try{N=r.register({name:"sidebar.settings",inject:x,children:ap},yp)}catch(A){return console.warn("[Godbot] DSH settings shell is on; Godbot settings show its own pages only",A),()=>{}}let M=r.inject("settings.trigger",()=>r.register({name:"settings.trigger"},vp));return()=>{M(),N()}})];d?.protocolVersion===1&&S.push(r.inject("sidebar.toggle.badge",()=>r.register({name:"sidebar.toggle.badge",inject:()=>({hooks:{desktopUpdate:p.store,connectionState:m}})},hp)));let I=[e.inject(["shortcuts"],N=>{N.effect(()=>N.shortcuts.register({id:"settings.open",label:()=>h("Open settings"),aliases:["settings","preferences"],defaults:{"desktop:macos":{code:"Comma",modifiers:["primary"]},"desktop:windows":{code:"Comma",modifiers:["primary"]},"desktop:linux":{code:"Comma",modifiers:["primary"]},"web:macos":{code:"Comma",modifiers:["primary","alt"]},"web:windows":{code:"Comma",modifiers:["primary","alt"]}},regions:["page","editable","terminal"],modals:["settings"],resolve:({modal:M})=>a.getSnapshot().settings?{status:"handled",run:()=>n.closeSettings()}:M!==null&&M!=="settings"?{status:"blocked",reason:"modal"}:{status:"handled",run:()=>n.openSettings("general")}}),"godbot: settings command")}),e.inject(["modules"],N=>{let M="shell.overlay",A="host-release-change";N.effect(()=>r.inject(M,()=>r.register({name:M,id:A,priority:mn(r.entries(M),{id:A,priority:-100}),inject:()=>({dismissRelease:()=>N.modules.entries.dismissRelease(),reloadPage:()=>globalThis.location.reload(),hooks:{releaseChange:N.modules.entries.releaseChange}})},xp)),"godbot: host release prompt")}),e.effect(()=>r.inject("settings.general.item",()=>r.register({name:"settings.general.item",id:"notifications",order:5},Ml)),"godbot: notifications row"),e.inject(["configForms"],N=>{N.effect(()=>r.inject("settings.general.item",()=>r.register({name:"settings.general.item",id:"developer-tools",order:15,inject:()=>({hooks:{developerTools:N.configForms.developerTools.enabled},setEnabled:async M=>{let A=N.configForms.get("ui-settings"),$=A.getSnapshot().value?.enabled,z=Date.now();await N.configForms.developerTools.setEnabled(M),$!==void 0&&$!==M&&A.getSnapshot().value?.enabled===M&&e.get("productAnalytics")?.track("code_work_view_toggle",{is_enabled:M},z)}})},Np)),"godbot: code work view row")}),e.inject(["remote","remote.settings","configForms"],N=>{N.remote.$host?.isLoopback&&N.effect(()=>{let M=Sp(N.configForms.describe(),()=>N.remote.settings.openSettingsDocument()),A=r.inject("settings.action",()=>r.register({name:"settings.action",id:"open-document",order:0,inject:()=>({hooks:{document:M.store},openDocument:()=>{M.open()},loadDocument:()=>{M.load()}})},kp));return()=>{A(),M.dispose()}},"godbot: settings file action")})];return{openOnboarding:l,dispose:()=>{for(let N of I)N.dispose();for(let N of S)N()}}}var Kl=`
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
`;var Jl="@deepseek-ai/dsh-experimental-voice-input-bundle",Yl=new Set(["ready","standby","waking"]);async function da(e){let t=await e.catalog();if(!t?.ok)throw new Error(t?.error?.message??"Speech catalog failed");let n=t.value,a=n.providers.find(o=>o.id===n.selection.providerId);return{catalog:n,usable:Yl.has(a?.preparation?.phase)}}async function Ql(e,t){try{return(await e.prepare(t))?.ok!==!1}catch{return!1}}function Xl(e){let t=e.providers.find(a=>a.id===e.selection.providerId)?.preparation;return t===void 0?{state:"done",failed:!1}:Yl.has(t.phase)?{state:"usable"}:t.phase==="failed"||t.phase==="cancelled"||t.phase==="unprepared"?{state:"done",failed:t.phase==="failed"}:{state:"waiting",pct:t.phase==="downloading"&&t.totalBytes?Math.floor(t.completedBytes/t.totalBytes*100):void 0}}function Tp(e,t=16e3){let n=new Uint8Array(44+e.length*2),a=new DataView(n.buffer),o=(r,s)=>{for(let c=0;c<s.length;c+=1)n[r+c]=s.charCodeAt(c)};return o(0,"RIFF"),a.setUint32(4,36+e.length*2,!0),o(8,"WAVEfmt "),a.setUint32(16,16,!0),a.setUint16(20,1,!0),a.setUint16(22,1,!0),a.setUint32(24,t,!0),a.setUint32(28,t*2,!0),a.setUint16(32,2,!0),a.setUint16(34,16,!0),o(36,"data"),a.setUint32(40,e.length*2,!0),e.forEach((r,s)=>{let c=Math.max(-1,Math.min(1,r));a.setInt16(44+s*2,c<0?Math.round(c*32768):Math.round(c*32767),!0)}),n}function Ep(e){let t="";for(let n=0;n<e.length;n+=32768)t+=String.fromCharCode(...e.subarray(n,n+32768));return btoa(t)}var ca=(e,t)=>Object.assign(new Error(e),{kind:e,cause:t});async function Zl(){let e=navigator.mediaDevices;if(!e?.getUserMedia||typeof MediaRecorder>"u")throw ca("unavailable");let t;try{t=await e.getUserMedia({audio:{echoCancellation:!0,noiseSuppression:!0},video:!1})}catch(i){throw ca(i?.name==="NotAllowedError"?"blocked":"failed",i)}let n=new AudioContext,a=n.createAnalyser();a.fftSize=512,n.createMediaStreamSource(t).connect(a);let o=new Float32Array(a.fftSize),r=new MediaRecorder(t),s=[];r.ondataavailable=i=>{i.data.size>0&&s.push(i.data)},r.start();let c=!1,l=()=>{c||(c=!0,r.state!=="inactive"&&r.stop(),t.getTracks().forEach(i=>i.stop()),n.close().catch(()=>{}))};return{level(){if(c)return 0;a.getFloatTimeDomainData(o);let i=0;for(let d of o)i+=d*d;return Math.min(1,Math.sqrt(i/o.length)*4)},cancel:l,async finish(i){if(c||r.state==="inactive")return l(),null;try{await new Promise(v=>{r.onstop=v,r.stop()}),t.getTracks().forEach(v=>v.stop());let d=new Blob(s,{type:r.mimeType});if(d.size===0)return null;let p=await n.decodeAudioData(await d.arrayBuffer()),m=Math.max(1,Math.floor(Math.min(p.duration,i)*16e3)),g=new OfflineAudioContext(1,m,16e3),b=g.createBufferSource();return b.buffer=p,b.connect(g.destination),b.start(),Tp((await g.startRendering()).getChannelData(0))}finally{l()}}}}async function ec(e,t,n,a){if(n.byteLength>t.maxAudioBytes)throw ca("too-long");let o=await e.transcribe({audioBase64:Ep(n),...t.selection},a);if(!o?.ok)throw Object.assign(new Error(o?.error?.message??"Transcription failed"),{kind:"service"});return String(o.value?.text??"").trim()}function tc(e,t){let n=e?.timeline?.turns?.get(t);if(n===void 0)return;let a=n.data?.get("turn-tail")?.closing;if(a!==void 0)return a===null?"":(a.blocks??[]).filter(o=>o.kind==="text"&&o.text.trim()!=="").map(o=>o.text).join(`

`)}function nc({loud:e=.12,quiet:t=.06,quietMs:n=1200}={}){let a=0,o=0;return(r,s)=>r>=e?(a||=s,o=0,"speech"):a?(r<t&&(o||=s),o&&s-o>=n?"done":"speech"):"waiting"}var oc=e=>e.find(t=>t.store&&typeof t.inject=="function");function Ip(e,t){let n=oc(e);return{...n?{store:n.store}:{},inject:(...a)=>{let o=n?.inject(...a)??{},r=t();return{...o,...r,hooks:{...o.hooks,...r.hooks}}}}}function ac(e,t,n,a){let o="conversation.session.header",r,s,c=()=>{let i=e.entries(o).filter(p=>p.component!==n),d=oc(i);s&&r===d||(s?.(),r=d,s=e.register({name:o,priority:mn(i,{priority:a}),...Ip(i,t)},n))},l=e.subscribe(o,c);try{c()}catch(i){throw l(),i}return()=>{l(),s?.()}}var Zt=Re(Me(),1);function rc(e){if(typeof e!="string"||!e.includes("?"))return null;let t=new URLSearchParams(e.slice(e.indexOf("?")+1)),n=t.get("sessionId"),a=t.get("seq"),o=t.get("index"),r=a===null?NaN:Number(a),s=o===null?NaN:Number(o);return typeof n!="string"||n===""||!Number.isInteger(r)||!Number.isInteger(s)?null:{sessionId:n,seq:r,index:s}}function sc({actionUrl:e,available:t=!0,pending:n=!1}){let[a,o]=(0,Zt.useState)(!1),[r,s]=(0,Zt.useState)(null),c=rc(e);return c===null?null:(0,Zt.createElement)("span",{className:"bt-file-save"},(0,Zt.createElement)("button",{type:"button",className:"bt-soft bt-soft-sm",disabled:a||n||t!==!0,onClick:()=>{o(!0),s(null),(async()=>{let i=[],d;for await(let g of tr(Se,c))i.push(g.data),d=g;let p=URL.createObjectURL(new Blob(i,{type:d.mime})),m=Object.assign(document.createElement("a"),{href:p,download:d.name});document.body.append(m),m.click(),m.remove(),setTimeout(()=>URL.revokeObjectURL(p),1e4)})().catch(i=>s(i?.message??h("Could not save this file"))).finally(()=>o(!1))}},a?h("Saving\u2026"):h("Save")),r===null?null:(0,Zt.createElement)("span",{className:"bt-set-hint",role:"alert"},r))}function ic(e,t){return(n,a)=>e?.get?.("chatFileMentions")?.forClosing(n,t,a)}var Qe=Re(Me(),1);var wt=Re(Ka(),1);var ae=Re(Me(),1);var Ap=160,ua=2,Rp=220,pa=180,Lp=e=>[...new Set(String(e??"").toLowerCase().split(/\s+/).filter(Boolean))];function ba(e,t){let n=String(e??"");if(t.length===0)return n;let a=new RegExp(`(${t.map(o=>o.replace(/[.*+?^${}()|[\]\\]/g,"\\$&")).join("|")})`,"giu");return n.split(a).map((o,r)=>r%2===1?(0,ae.createElement)("mark",{key:r},o):o)}function Op(e,t){let n=String(e??"");if(n.length<=pa)return n;let a=n.toLowerCase(),o=t.reduce((s,c)=>{let l=a.indexOf(c);return l>=0&&(s<0||l<s)?l:s},-1),r=Math.max(0,(o<0?0:o)-60);return`${r>0?"\u2026":""}${n.slice(r,r+pa)}${r+pa<n.length?"\u2026":""}`}var ga=(e,t)=>e?.botId===void 0?h("You"):t.byId[e.botId]?.name??e?.name??h("a Bot");function lc({line:e,roster:t,terms:n,className:a}){return(0,ae.createElement)("div",{className:a},(0,ae.createElement)("div",{className:"bt-gs-meta"},(0,ae.createElement)("span",{className:"bt-gs-author"},ga(e,t)),Number.isFinite(e.time)?(0,ae.createElement)("span",{className:"bt-gs-when"},Xn(e.time)):null),(0,ae.createElement)("div",{className:"bt-gs-line"},ba(e.text,n)))}function Pp({hit:e,roster:t,terms:n,back:a}){return(0,ae.createElement)("div",{className:"bt-gs-detail"},(0,ae.createElement)("button",{type:"button",className:"bt-gs-back",onClick:a},(0,ae.createElement)("span",{className:"bt-gs-back-ico","aria-hidden":!0},(0,ae.createElement)(cr)),h("Back to results")),(0,ae.createElement)("div",{className:"bt-gs-meta"},(0,ae.createElement)("span",{className:"bt-gs-author"},ga(e,t)),Number.isFinite(e.time)?(0,ae.createElement)("span",{className:"bt-gs-when"},Xn(e.time)):null),(0,ae.createElement)("div",{className:"bt-gs-full"},ba(e.text,n)),e.before!==void 0||e.after!==void 0?(0,ae.createElement)("div",{className:"bt-gs-context","aria-label":h("Around this message")},(0,ae.createElement)("div",{className:"bt-gs-context-label"},h("Around this message")),e.before!==void 0?(0,ae.createElement)(lc,{line:e.before,roster:t,terms:n,className:"bt-gs-ctx"}):null,e.after!==void 0?(0,ae.createElement)(lc,{line:e.after,roster:t,terms:n,className:"bt-gs-ctx"}):null):null)}function cc({room:e,roster:t,token:n,actions:a}){let[o,r]=(0,ae.useState)(""),[s,c]=(0,ae.useState)(null),[l,i]=(0,ae.useState)(!1),[d,p]=(0,ae.useState)(!1),[m,g]=(0,ae.useState)(null),[b,v]=(0,ae.useState)(null),[f,y]=(0,ae.useState)(null),[x,S]=(0,ae.useState)(!1),I=(0,ae.useRef)(null),N=(0,ae.useRef)(0),M=(0,ae.useRef)(null),A=()=>{x||(S(!0),setTimeout(()=>a.closeGroupSearch(n),Ap))};Vt(A);let $=Lp(o),z=o.trim();(0,ae.useEffect)(()=>{let Y=++N.current;if(M.current?.abort(),z.length<ua){c(null),i(!1),p(!1),g(null),v(null);return}p(!1),v(null);let be=new AbortController,Oe=setTimeout(()=>{i(!0),Se("group-search",{roomId:e.id,query:z},be.signal).then(ve=>{Y===N.current&&(c({query:z,results:Array.isArray(ve?.results)?ve.results:[],hasMore:ve?.hasMore===!0}),i(!1),g(null))},ve=>{ve?.name==="AbortError"||Y!==N.current||(i(!1),g(ve))})},Rp);return()=>{clearTimeout(Oe),be.abort(),M.current?.abort()}},[z,e.id]),(0,ae.useEffect)(()=>{y(null)},[z]);let W=s?.results??[],oe=()=>{if(d||s?.query!==z||s?.hasMore!==!0)return;let Y=W.at(-1)?.seq,be=Number.isInteger(Y)?{before:Y}:{offset:W.length},Oe=N.current,ve=new AbortController;return M.current?.abort(),M.current=ve,p(!0),v(null),Se("group-search",{roomId:e.id,query:z,...be},ve.signal).then(ze=>{if(Oe!==N.current)return;let je=Array.isArray(ze?.results)?ze.results:[];c(Ve=>{let ge=new Set((Ve?.results??[]).map(Pe=>Pe.seq).filter(Pe=>Pe!==void 0)),ke=je.filter(Pe=>Pe.seq===void 0||!ge.has(Pe.seq));return{query:Ve?.query??z,results:[...Ve?.results??[],...ke],hasMore:ze?.hasMore===!0}}),p(!1)},ze=>{ze?.name==="AbortError"||Oe!==N.current||(p(!1),v(ze))})},ne=f!==null?(0,ae.createElement)(Pp,{hit:f,roster:t,terms:$,back:()=>y(null)}):z.length<ua?(0,ae.createElement)("div",{className:"bt-palette-empty"},(0,ae.createElement)("span",{className:"bt-palette-empty-icon","aria-hidden":!0},(0,ae.createElement)(Vn)),(0,ae.createElement)("span",{className:"bt-palette-empty-label"},h("Search this group\u2019s messages")),(0,ae.createElement)("span",{className:"bt-palette-empty-hint"},h("Type at least two characters"))):m!==null?(0,ae.createElement)("div",{className:"bt-palette-empty"},(0,ae.createElement)("span",{className:"bt-palette-empty-label"},Sn(m?.message??m))):W.length===0?(0,ae.createElement)("div",{className:"bt-palette-empty"},l?(0,ae.createElement)("span",{className:"bt-palette-empty-label"},h("Searching\u2026")):[(0,ae.createElement)("span",{className:"bt-palette-empty-icon",key:"ico","aria-hidden":!0},(0,ae.createElement)(Vn)),(0,ae.createElement)("span",{className:"bt-palette-empty-label",key:"label"},h("No messages found")),(0,ae.createElement)("span",{className:"bt-palette-empty-hint",key:"hint"},h("Try a different word"))]):W.map((Y,be)=>(0,ae.createElement)("button",{key:`${Y.seq??be}`,type:"button",className:"bt-gs-row",onClick:()=>y(Y)},(0,ae.createElement)("div",{className:"bt-gs-meta"},(0,ae.createElement)("span",{className:"bt-gs-author"},ga(Y,t)),Number.isFinite(Y.time)?(0,ae.createElement)("span",{className:"bt-gs-when"},Xn(Y.time)):null),(0,ae.createElement)("div",{className:"bt-gs-snippet"},ba(Op(Y.text,$),$)))),se=s?.query===z,ie=se&&s?.hasMore===!0?(0,ae.createElement)("button",{type:"button",className:"bt-soft bt-soft-sm",disabled:d,onClick:()=>{oe()}},h("Load more")):null,Le=se&&f===null&&m===null&&z.length>=ua&&W.length>0?(0,ae.createElement)("div",{className:"bt-gs-foot"},(0,ae.createElement)("span",null,W.length===1?h("1 match"):h("{count} matches",{count:W.length})),ie!==null||b!==null?(0,ae.createElement)("span",{className:"bt-gs-foot-side"},b!==null?(0,ae.createElement)("span",null,Sn(b?.message??b)):null,ie):null):null;return(0,ae.createElement)("div",{className:"bt-palette-layer","data-leaving":x||void 0},(0,ae.createElement)("div",{className:"bt-backdrop",onMouseDown:A}),(0,ae.createElement)("div",{className:"bt-palette bt-gs",role:"dialog","aria-modal":!0,"aria-label":h("Search this group")},(0,ae.createElement)("div",{className:"bt-palette-head"},(0,ae.createElement)("span",{className:"bt-palette-glyph","aria-hidden":!0},(0,ae.createElement)(Vn)),(0,ae.createElement)("input",{ref:I,autoFocus:!0,value:o,"aria-label":h("Search this group"),placeholder:h("Search messages in {name}",{name:e.name}),onChange:Y=>r(Y.target.value)}),o!==""?(0,ae.createElement)("button",{type:"button",className:"bt-palette-clear","aria-label":h("Clear search"),onClick:()=>{r(""),y(null),I.current?.focus()}},(0,ae.createElement)(Nn)):(0,ae.createElement)("button",{type:"button",className:"bt-palette-clear","aria-label":h("Close"),onClick:A},(0,ae.createElement)(Nn))),(0,ae.createElement)("div",{className:"bt-gs-body","aria-live":"polite"},ne),Le))}var ce=Re(Me(),1);var ct=Re(Me(),1);var Mp=1500,dc=[],Bp=[],Dp=3e3,ma=e=>typeof e=="string"&&e.length>Mp?e:null,_p=e=>`Pasted text (${e.length} characters).txt`,jp=(e,t)=>e.attachmentId===null||t.includes(e.attachmentId);function zp(e){let t=e.querySelector('[data-slot="conversation.input.attachments"] [role="group"]');return t===null?[]:[...t.children].map(n=>{let a=n.querySelector("img[alt]")?.getAttribute("alt")??"";return a!==""?a:n.querySelector("[title]")?.getAttribute("title")??""})}function $p(e,t,n){if(n.length!==t.length)return[];let a=new Set;for(let r of e)r.attachmentId!==null&&a.add(r.attachmentId);let o=[];for(let r of e){if(r.attachmentId!==null||!r.name)continue;let s=n.findIndex((c,l)=>c===r.name&&!a.has(t[l]));s!==-1&&(a.add(t[s]),o.push({blockId:r.id,attachmentId:t[s]}))}return o}function Up({block:e,inputActions:t,draft:n=""}){let a=e?.text??"";return a===""||!t?!1:(e.attachmentId&&typeof t.removeAttachment=="function"&&t.removeAttachment(e.attachmentId),typeof t.insertText=="function"&&t.insertText(a,t.captureInsertion())||t.setDraft?.(`${n}${a}`),!0)}function qp({event:e,card:t,sessionId:n,actions:a}){if((e.clipboardData?.files?.length??0)>0)return null;let o=ma(e.clipboardData?.getData("text/plain")??"");if(o===null)return null;let r=t.querySelector("input[type=file]");if(r==null)return null;let s=new File([o],_p(o),{type:"text/plain"});e.preventDefault(),e.stopPropagation();let c=new DataTransfer;return c.items.add(s),r.files=c.files,r.dispatchEvent(new Event("change",{bubbles:!0})),a.addPaste(n,o,s.name),s.name}function fa({text:e,onPutBack:t,onRemove:n}){return(0,ct.createElement)("div",{className:"bt-paste-card"},(0,ct.createElement)("span",{className:"bt-paste-icon","aria-hidden":!0},(0,ct.createElement)(ur)),(0,ct.createElement)("span",{className:"bt-paste-label"},h("Pasted text \xB7 {count} characters",{count:e.length.toLocaleString()})),t===void 0?null:(0,ct.createElement)("button",{type:"button",className:"bt-paste-put",title:h("Put back into the box"),onClick:t},h("Put back")),(0,ct.createElement)("button",{type:"button",className:"bt-paste-x","aria-label":h("Remove pasted text"),title:h("Remove pasted text"),onClick:n},"\xD7"))}function uc({sessionId:e,inputActions:t,useUi:n,useInput:a,actions:o}){let r=n(l=>l.paste?.[e])??dc,s=a?.(l=>l.draft)??"";if(r.length===0)return null;let c=l=>{l.attachmentId&&typeof t?.removeAttachment=="function"&&t.removeAttachment(l.attachmentId),o.removePaste(e,[l.id])};return(0,ct.createElement)("div",{className:"bt-paste-dock"},r.map(l=>(0,ct.createElement)(fa,{key:l.id,text:l.text,onPutBack:()=>{Up({block:l,inputActions:t,draft:s})&&o.removePaste(e,[l.id])},onRemove:()=>c(l)})))}function pc({sessionId:e,inputActions:t,useInput:n,useUi:a,actions:o}){let r=(0,ct.useRef)(null),s=a(i=>i.paste?.[e])??dc,c=n?.(i=>i.attachmentIds)??Bp,l=(0,ct.useRef)({blocks:s,ids:c});return l.current={blocks:s,ids:c},(0,ct.useEffect)(()=>{if(!s.some(m=>m.attachmentId===null))return;let i=r.current?.closest("[data-composer-card]");if(i==null)return;let d=()=>{let{blocks:m,ids:g}=l.current;if(!m.some(v=>v.attachmentId===null))return;let b=$p(m,g,zp(i));b.length>0&&o.linkPastes(e,b)};d();let p=new MutationObserver(d);return p.observe(i,{childList:!0,subtree:!0}),()=>p.disconnect()},[c,s]),(0,ct.useEffect)(()=>{let i=l.current.blocks.filter(d=>!jp(d,c));i.length>0&&o.removePaste(e,i.map(d=>d.id))},[c]),(0,ct.useEffect)(()=>{let i=s.filter(p=>p.attachmentId===null);if(i.length===0)return;let d=setTimeout(()=>{for(let p of i){let m=l.current.blocks.find(g=>g.id===p.id);m===void 0||m.attachmentId!==null||(t?.insertText?.(p.text,t?.captureInsertion?.()),o.removePaste(e,[p.id]))}},Dp);return()=>clearTimeout(d)},[s]),(0,ct.useEffect)(()=>{let i=r.current?.closest("[data-composer-card]");if(i==null)return;let d=()=>{for(let m of s)if(m.attachmentId!==null)for(let g of i.querySelectorAll("[title]"))g.getAttribute("title")===m.name&&g.setAttribute("data-bt-paste","")};d();let p=new MutationObserver(d);return p.observe(i,{childList:!0,subtree:!0}),()=>p.disconnect()},[s,c]),(0,ct.useEffect)(()=>{let i=r.current?.closest("[data-composer-card]");if(i==null)return;let d=p=>{qp({event:p,card:i,sessionId:e,actions:o})};return i.addEventListener("paste",d,!0),()=>i.removeEventListener("paste",d,!0)},[e]),(0,ct.createElement)("span",{ref:r,className:"bt-paste-guard","aria-hidden":!0})}var bc=`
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
`;function gc({mode:e,sectionId:t=null,paneLeft:n,roster:a,actions:o}){let[r,s]=(0,ce.useState)(""),[c,l]=(0,ce.useState)([]),[i,d]=(0,ce.useState)(e==="group"),[p,m]=(0,ce.useState)(null),[g,b]=(0,ce.useState)(""),[v,f]=(0,ce.useState)(null),[y,x]=(0,ce.useState)(!1),[S,I]=(0,ce.useState)(""),[N,M]=(0,ce.useState)(0),[A,$]=(0,ce.useState)(e==="create"?{name:"",fromList:!1,sectionId:t}:null),z=(0,ce.useRef)(null),W=(0,ce.useRef)(null),oe=()=>`${g}${v?.text??""}`,ne=()=>o.closeOverlay();Vt(ne);let se=r.trim().toLowerCase(),ie=a.bots.filter(L=>!c.includes(L.id)&&L.id!==p&&(se===""||L.name.toLowerCase().includes(se)||(L.role??"").toLowerCase().includes(se))),Le=i&&p===null,Y=a.bots.some(L=>L.name.toLowerCase()===se),be=c.map(L=>a.byId[L]).filter(Boolean),Oe=async L=>{if(!y){I(""),x(!0);try{await L()}catch(G){I(G?.message??String(G))}finally{x(!1)}}},ve=L=>{l(G=>[...G,L.id]),s(""),M(0),z.current?.focus()},ze=L=>{m(L.id),s(""),M(0),z.current?.focus()},je=L=>Oe(async()=>{if(Le){ze(L);return}if(i||c.length>0){ve(L);return}(L.hidden||t&&L.sectionId!==t)&&await o.setFlags(L.id,{...L.hidden?{hidden:!1}:{},...t?{sectionId:t}:{}}),oe().trim()&&await o.send(L.id,oe().trim()),o.openSession(L.id),ne()}),Ve=()=>{y||(I(""),$({name:r.trim()!==""&&!Y?r.trim():"",fromList:!0,sectionId:t}))},ge=L=>{ne(),o.openSession(L.id),o.openBotDetails(L.id)},ke=async()=>{if(p===null||c.length===0)return;let L=oe().trim(),G=await o.createRoom([p,...c],{admin:p,...t?{sectionId:t}:{},...L?{}:{greet:!0}});L&&await o.send(G.id,L),o.openSession(G.id),ne()},Pe=()=>Oe(ke),B=()=>Oe(async()=>{let L=oe().trim();if(i&&p!==null){await ke();return}if(L===""||c.length===0)return;if(c.length===1){t&&await o.setFlags(c[0],{sectionId:t}),await o.send(c[0],L),o.openSession(c[0]),ne();return}let G=await o.createRoom(c,t?{sectionId:t}:{});await o.send(G.id,L),o.openSession(G.id),ne()}),T=[];!i&&c.length===0&&e!=="search"&&se===""&&(T.push({key:"new",icon:(0,ce.createElement)(Ft),label:h("Create new Bot"),run:Ve}),T.push({key:"group",icon:(0,ce.createElement)(an),label:h("Create group chat"),run:()=>{d(!0),M(0),z.current?.focus()}}),(a.agents??[]).length===0&&o.addAgent&&T.push({key:"agent",icon:(0,ce.createElement)(is,{size:16}),label:h("Add DSH Agent"),run:()=>Oe(async()=>{await o.addAgent(),ne()})}));for(let L of ie)T.push({key:L.id,bot:L,label:L.name,hint:Le?h("Make admin"):i||c.length>0?h("Add to group chat"):void 0,run:()=>je(L)});se!==""&&!Y&&e!=="search"&&T.push({key:"create",icon:(0,ce.createElement)(Ft),label:h("Create new Bot \u201C{name}\u201D",{name:r.trim()}),run:Ve});let k=Math.min(N,Math.max(T.length-1,0)),C=T.map(L=>L.key).join(`
`),D=Yr(`${k}
${C}`,{axis:"y",...Jr});Qr(D.box,C,"[data-flip]");let U=(0,ce.useRef)(null);if(Xr(U,C),A)return(0,ce.createElement)("div",{className:"bt-pane",style:{left:n}},(0,ce.createElement)(ki,{roster:a,actions:o,start:A,brief:oe().trim(),canGoBack:A.fromList,onBack:A.fromList?()=>{$(null),setTimeout(()=>z.current?.focus())}:ne,onCreated:ge}));let Z=p===null?void 0:a.byId[p],le=Z?[Z,...be]:be,xe=le.length>0?h("Message {name}",{name:le.map(L=>L.name).join(h(" and "))}):h("Message Bot"),K=()=>{c.length>0?l(L=>L.slice(0,-1)):p!==null&&m(null)};return(0,ce.createElement)("div",{className:"bt-pane",style:{left:n}},(0,ce.createElement)("div",{className:"bt-newchat",role:"dialog","aria-label":e==="search"?h("Search"):h("New chat")},(0,ce.createElement)("div",{className:"bt-to"},(0,ce.createElement)("span",{className:"bt-to-label"},h("To:")),Z?(0,ce.createElement)("span",{key:Z.id,className:"bt-token bt-token-admin",title:h("Admin")},(0,ce.createElement)(Ot,{bot:Z,size:16}),Z.name,(0,ce.createElement)(Wo),(0,ce.createElement)("button",{type:"button","aria-label":h("Remove {name}",{name:Z.name}),onClick:()=>m(null)},"\xD7")):null,Le?(0,ce.createElement)("span",{className:"bt-to-star","aria-hidden":!0},(0,ce.createElement)(Wo)):null,be.map(L=>(0,ce.createElement)("span",{key:L.id,className:"bt-token"},(0,ce.createElement)(Ot,{bot:L,size:16}),L.name,(0,ce.createElement)("button",{type:"button","aria-label":h("Remove {name}",{name:L.name}),onClick:()=>l(G=>G.filter(qe=>qe!==L.id))},"\xD7"))),(0,ce.createElement)("input",{ref:z,autoFocus:!0,value:r,"aria-label":h("Recipient"),placeholder:e==="search"?h("Search Bots\u2026"):Le?h("Choose the group admin"):i?h("Who to chat with\u2026"):h("Start a chat with\u2026"),onChange:L=>{s(L.target.value),M(0)},onKeyDown:L=>{L.nativeEvent.isComposing||(L.key==="ArrowDown"?(L.preventDefault(),M(Math.min(k+1,T.length-1))):L.key==="ArrowUp"?(L.preventDefault(),M(Math.max(k-1,0))):L.key==="Enter"&&T[k]?(L.preventDefault(),T[k].run()):L.key==="Backspace"&&r===""&&K())}}),i&&p!==null?(0,ce.createElement)("button",{type:"button",className:"bt-send bt-to-create",disabled:y||c.length===0,title:c.length===0?h("Add at least one more Bot"):void 0,onClick:Pe},h("Create group chat")):null,(0,ce.createElement)("button",{type:"button",className:"bt-x","aria-label":h("Close new chat"),onClick:ne},"\xD7")),(0,ce.createElement)("div",{ref:U,className:"bt-drop"},(0,ce.createElement)("div",{ref:D.box,role:"listbox","aria-label":h("Recipients"),className:"bt-drop-list"},(0,ce.createElement)("span",{ref:D.thumb,className:"bt-thumb","aria-hidden":!0}),T.length===0?(0,ce.createElement)("div",{className:"bt-hint"},e==="search"?h("No Bots match"):h("Type a name to create a Bot")):T.map((L,G)=>(0,ce.createElement)("button",{key:L.key,type:"button",role:"option",className:"bt-option","aria-selected":G===k,"data-flip":L.key,onMouseEnter:()=>M(G),onClick:L.run},L.bot?(0,ce.createElement)(Ot,{bot:L.bot,size:22}):(0,ce.createElement)("span",{className:"bt-option-icon"},L.icon),(0,ce.createElement)("span",{className:"bt-option-label"},L.label),L.hint&&G===k?(0,ce.createElement)("span",{className:"bt-option-hint"},L.hint):null)))),(0,ce.createElement)("div",{className:"bt-nc-spacer"}),S?(0,ce.createElement)("div",{className:"bt-error"},S):null,(0,ce.createElement)("div",{className:"bt-nc-compose"},v===null?null:(0,ce.createElement)("div",{className:"bt-paste-dock"},(0,ce.createElement)(fa,{text:v.text,onPutBack:()=>{b(L=>`${L}${v.text}`),f(null),W.current?.focus()},onRemove:()=>f(null)})),(0,ce.createElement)("div",{className:"bt-nc-card"},(0,ce.createElement)("span",{className:"bt-nc-plus","aria-hidden":!0},(0,ce.createElement)(Ft)),(0,ce.createElement)("textarea",{ref:W,rows:1,value:g,placeholder:xe,"aria-label":xe,onChange:L=>b(L.target.value),onPaste:L=>{if((L.clipboardData?.files?.length??0)>0)return;let G=ma(L.clipboardData?.getData("text/plain")??"");G!==null&&(L.preventDefault(),f({text:G}))},onKeyDown:L=>{L.key==="Enter"&&ps(a.prefs)&&!L.shiftKey&&!L.nativeEvent.isComposing&&(L.preventDefault(),B())}}),(0,ce.createElement)("button",{type:"button",className:"bt-nc-send","aria-label":h("Send message"),disabled:y||oe().trim()===""||c.length===0,onClick:B},(0,ce.createElement)(sr))))))}var fe=Re(Me(),1);var Fp=e=>Kr(e).replace(/```[\s\S]*?```/g," ").replace(/\[([^\]]*)\]\([^)]*\)/g,"$1").replace(/[*_`#>|~-]+/g," ").replace(/\s+/g," ").trim(),mc={listening:"Listening",thinking:"Thinking",speaking:"Speaking",paused:"Paused",setup:"Voice input needs its speech model",preparing:"Preparing voice input\u2026",unsupported:"Voice chat is not available in this browser"},fc={blocked:"Microphone access is blocked",unavailable:"Voice chat is not available in this browser","too-long":"That was too long to recognize"};function Wp(e,t,n){let a=()=>{},o=!1,r=()=>{if(o)return;let s=e();s!==void 0&&(o=!0,a(),n(s))};return a=t(r),r(),()=>{o=!0,a()}}function Gp(e){let[t,n]=(0,fe.useState)(0);return(0,fe.useEffect)(()=>{if(!e||!navigator.mediaDevices?.getUserMedia)return;let a=null,o=null,r=0,s=!1;return navigator.mediaDevices.getUserMedia({audio:!0}).then(c=>{if(s){c.getTracks().forEach(m=>m.stop());return}a=c,o=new AudioContext;let l=o.createAnalyser();l.fftSize=256,o.createMediaStreamSource(c).connect(l);let i=new Uint8Array(l.frequencyBinCount),d=0,p=()=>{l.getByteTimeDomainData(i);let m=0;for(let g of i)m+=((g-128)/128)**2;d=d*.8+Math.min(1,Math.sqrt(m/i.length)*4)*.2,n(Math.round(d*100)/100),r=requestAnimationFrame(p)};p()}).catch(()=>{}),()=>{s=!0,cancelAnimationFrame(r),a?.getTracks().forEach(c=>c.stop()),o?.close().catch(()=>{}),n(0)}},[e]),t}function hc({sessionId:e,paneLeft:t,roster:n,actions:a,useSessions:o,useSessionStatus:r}){let s=n.byId[e],c=n.roomsById[e],l=s?.name??c?.name??h("Bot"),i=r(k=>k.get(e)?.running===!0),d=o(k=>{let C=k.projectionsBySession?.[e]?.values?.turnOutline??k.byId[e]?.projectionValues?.turnOutline,D=Array.isArray(C)?C[C.length-1]:void 0;return D?`${C.length}|${D.turn}`:"0|"}),[p]=(0,fe.useState)(()=>a.speech()),[m,g]=(0,fe.useState)(p?"starting":Di()?"listening":"unsupported"),[b,v]=(0,fe.useState)(null),[f,y]=(0,fe.useState)(""),[x,S]=(0,fe.useState)(""),[I,N]=(0,fe.useState)(""),[M,A]=(0,fe.useState)(0),[$,z]=(0,fe.useState)(0),W=(0,fe.useRef)(null),oe=(0,fe.useRef)(d);oe.current=d;let ne=(0,fe.useRef)(0),se=(0,fe.useRef)(null),ie=(0,fe.useCallback)(()=>{ne.current+=1,se.current?.abort(),se.current=null,window.speechSynthesis?.cancel()},[]);(0,fe.useLayoutEffect)(()=>ie,[e,ie]);let Le=()=>{ie(),a.closeVoice()};Vt(Le);let Y=k=>{let C=ne.current;y(k),g("thinking"),W.current=oe.current.split("|")[0],a.send(e,k.trim()).catch(()=>{ne.current===C&&g("listening")})},be=_i((k,C)=>{y(k),C&&(be.stop(),Y(k))});(0,fe.useEffect)(()=>{if(!I)return;let k=setTimeout(()=>N(""),2600);return()=>clearTimeout(k)},[I]),(0,fe.useEffect)(()=>{if(!p)return;let k=!0;return da(p).then(({catalog:C,usable:D})=>{k&&(v(C),g(D?"listening":"setup"))},()=>{k&&g("setup")}),()=>{k=!1}},[p]);let Oe=m==="listening";(0,fe.useEffect)(()=>{if(p||!Oe||be.listening)return;let k=setTimeout(()=>be.start({continuous:!1,onEnd:()=>{}}),250);return()=>clearTimeout(k)},[Oe,be.listening]),(0,fe.useEffect)(()=>{m!=="listening"&&be.stop()},[m]),(0,fe.useEffect)(()=>{if(!p||!b||!Oe)return;let k=ne.current,C=null,D=0,U=!1,Z=0,le=nc(),xe=Math.max(1,b.maxDurationSeconds-1)*1e3,K=async L=>{if(ne.current!==k){L.cancel();return}let G=new AbortController;se.current=G;let{signal:qe}=G;qe.addEventListener("abort",L.cancel,{once:!0}),g("transcribing");try{let $e=await L.finish(b.maxDurationSeconds);if(qe.aborted)return;let Fe=$e?await ec(p,b,$e,qe):"";if(qe.aborted)return;Fe?Y(Fe):g("listening")}catch($e){if(qe.aborted)return;N(h(fc[$e?.kind]??"Couldn't hear that")),g("listening")}finally{qe.removeEventListener("abort",L.cancel),se.current===G&&(se.current=null)}};return Zl().then(L=>{if(U||ne.current!==k){L.cancel();return}C=L;let G=performance.now(),qe=()=>{let $e=performance.now(),Fe=C.level();Z=Z*.8+Fe*.2,A(Math.round(Z*100)/100);let he=le(Fe,$e);if(he==="done"||he==="speech"&&$e-G>=xe){let Be=C;C=null,A(0),K(Be);return}if(he==="waiting"&&$e-G>=xe){z(Be=>Be+1);return}D=requestAnimationFrame(qe)};qe()},L=>{U||ne.current!==k||(N(h(fc[L?.kind]??"Couldn't hear that")),g("paused"))}),()=>{U=!0,cancelAnimationFrame(D),C?.cancel(),A(0)}},[p,b,Oe,$,e]),(0,fe.useEffect)(()=>{if(m!=="thinking"||i||W.current===null)return;let k=d.slice(0,d.indexOf("|")),C=Number(d.slice(d.indexOf("|")+1));if(k===W.current)return;let D=U=>{W.current=null;let Z=Fp(U);if(S(Z),y(""),!window.speechSynthesis||!Z){g("listening");return}let le=new SpeechSynthesisUtterance(Z);le.lang=/[\u3400-\u9fff]/.test(Z)?"zh-CN":"en-US";let xe=C.current;le.onend=()=>{C.current===xe&&g(K=>K==="speaking"?"listening":K)},le.onerror=le.onend,g("speaking"),window.speechSynthesis.cancel(),window.speechSynthesis.speak(le)};return Wp(()=>a.closingReply(e,C),U=>a.watchTurns(e,U),U=>{if(U===null){W.current=null,g("listening");return}D(U)})},[m,i,d]);let ve=Gp(!p&&m==="listening"&&be.listening),ze=p?M:ve,je=m==="thinking"||m==="transcribing"?"thinking":m==="speaking"?"sending":"idle",Ve=m==="unsupported"||m==="setup"||m==="starting"||m==="preparing",ge=()=>{if(m==="paused"){g("listening");return}ie(),g("paused")};(0,fe.useEffect)(()=>{if(m!=="preparing"||!p)return;let k=!1,C,D=async()=>{try{let{catalog:U}=await da(p);if(k)return;v(U);let Z=Xl(U);if(Z.state==="usable"){g("listening");return}if(Z.state==="done"){g("setup"),Z.failed&&N(h("Couldn't prepare voice input"));return}N(Z.pct===void 0?"":h("Downloading the speech model\u2026 {pct}%",{pct:Z.pct}))}catch{if(!k){g("setup");return}}C=setTimeout(D,1500)};return C=setTimeout(D,800),()=>{k=!0,clearTimeout(C)}},[m,p]);let ke=m==="setup"?a.voiceSetup(b?.selection?.providerId):null,Pe=()=>{if(ke?.navigate){Le(),ke.navigate();return}let k=++ne.current;g("preparing"),Promise.resolve(ke.prepare()).then(C=>{ne.current===k&&C===!1&&(g("setup"),N(h("Couldn't prepare voice input")))})},B=m==="speaking"?x:f,T=I||be.note;return(0,fe.createElement)("div",{className:"bt-pane bt-voice-pane",style:{left:t}},(0,fe.createElement)("div",{className:"bt-voice-stage",role:"dialog","aria-label":h("Voice chat with {name}",{name:l}),"data-phase":m==="transcribing"?"thinking":m},(0,fe.createElement)("div",{className:"bt-voice-orb",style:{"--bt-level":ze}},(0,fe.createElement)("span",{className:"bt-voice-ring","aria-hidden":!0}),(0,fe.createElement)("span",{className:"bt-voice-ring bt-voice-ring-2","aria-hidden":!0}),s?(0,fe.createElement)(Ot,{bot:s,size:112,state:je,live:!0,gaze:m==="listening"}):c?(0,fe.createElement)(oo,{room:c,roster:n,size:112}):null),(0,fe.createElement)("div",{className:"bt-voice-name"},l),(0,fe.createElement)("div",{className:"bt-voice-status",role:"status"},m==="thinking"?(0,fe.createElement)(Vo,null,h("Thinking\u2026")):m==="transcribing"?(0,fe.createElement)(Vo,null,h("Recognizing\u2026")):mc[m]?h(mc[m]):""),(0,fe.createElement)("div",{className:"bt-voice-caption",key:`${m}:${B.slice(0,12)}`},B),ke?(0,fe.createElement)("button",{type:"button",className:"bt-voice-setup",onClick:Pe},h("Set up voice input")):null,T?(0,fe.createElement)("div",{className:"bt-voice-note"},T):null),(0,fe.createElement)("div",{className:"bt-voice-bar"},(0,fe.createElement)("button",{type:"button",className:"bt-voice-btn","aria-pressed":m==="paused",disabled:Ve,"aria-label":m==="paused"?h("Resume listening"):h("Pause"),onClick:ge},(0,fe.createElement)(ir,{size:20}),m==="paused"?(0,fe.createElement)("span",{className:"bt-voice-slash","aria-hidden":!0}):null),(0,fe.createElement)("button",{type:"button",className:"bt-voice-btn bt-voice-end","aria-label":h("End voice chat"),onClick:Le},(0,fe.createElement)(Nn))))}var X=Re(Me(),1);var Vp=["blue","orange","green","violet","rose"];function vc(e,t,n){return[...(t.sections??[]).map(o=>[o.name,rn,()=>n.setFlags(e.id,{sectionId:e.sectionId===o.id?null:o.id}),!1,e.sectionId===o.id]),e.sectionId?[h("Remove from section"),rn,()=>n.setFlags(e.id,{sectionId:null})]:null,[h("Move to new section\u2026"),Ft,async()=>{let o=await n.saveSection({items:[e.id]});o?.id&&n.beginSectionRename(o.id)}]].filter(Boolean)}function yc({menu:e,roster:t,actions:n,useWork:a,leaving:o=!1}){Vt(()=>n.closeMenu());let r=(0,X.useRef)(null),s=(0,X.useRef)(typeof document>"u"?null:document.activeElement);(0,X.useEffect)(()=>{let S=N=>{(!(N.target instanceof Element)||!N.target.closest(".bt-menu"))&&n.closeMenu()},I=N=>{no(r.current,N,s.current)};return window.addEventListener("mousedown",S),window.addEventListener("keydown",I,!0),()=>{window.removeEventListener("mousedown",S),window.removeEventListener("keydown",I,!0)}},[]);let[c,l]=(0,X.useState)({left:e.x,top:e.y}),i=to();(0,X.useLayoutEffect)(()=>{let S=r.current?.getBoundingClientRect();S&&l({left:Math.max(8,Math.min(e.x,window.innerWidth-S.width-8)),top:Math.max(8,Math.min(e.y,eo()-S.height-8))})},[e.x,e.y,i]);let d=t.byId[e.id],p=a(S=>JSON.stringify(d?S.waiting?.[d.id]??null:null)),m=(0,X.useMemo)(()=>JSON.parse(p),[p]);if(e.kind==="agent"||e.kind==="agent-session")return(0,X.createElement)(Kp,{menu:e,roster:t,actions:n,leaving:o});if(e.kind==="section"||e.kind==="section-add")return(0,X.createElement)(Hp,{menu:e,roster:t,actions:n,leaving:o});let g=t.roomsById[e.id],b=d??g;if(b===void 0)return null;let v=Rr(t,e.id),f=t.mainBotId===e.id,y=(t.mainBotIds??[]).length,x=[[d&&Ei(t,d)==="ready"?[h("New session"),fr,()=>(n.openSession(d.id),n.newPart(d.id))]:null],[f?null:[b.pinned?h("Unpin"):h("Pin"),Oo,()=>n.setFlags(e.id,{pinned:!b.pinned})],[h("Mark as Unread"),Po,()=>n.markUnread(e.id)],[ra(b.id)?h("Unmute notifications"):h("Mute notifications"),Po,()=>Bl(b.id)]],f?[]:vc(b,t,n),[d?[h("Rename Bot"),Tn,()=>n.renameBot(d.id)]:null,d?[h("Details"),Cn,()=>n.openBotDetails(d.id)]:null,g?[h("Group settings"),Cn,()=>n.openSettings("groups",g.id)]:null,g?[h("Rename group"),Tn,()=>n.renameBot(g.id)]:null,d?[h("Duplicate"),gr,async()=>{let S=await n.duplicateBot(d.id);n.openSession(S.id)}]:null,d&&!v?[h("Make Main Bot"),Mo,()=>n.setMain(d.id,!0)]:null,d&&v&&y>1?[h("Remove Main Bot role"),Mo,()=>n.setMain(d.id,!1)]:null],[[h("Copy conversation ID"),pr,()=>navigator.clipboard?.writeText(d?Bt(d):e.id)]],d?(m?.waits??[]).map(S=>[h("Give up waiting for {name}",{name:S.name??h("a Bot")}),dr,()=>n.abandonWork(S.id)]):[],[v?null:[h("Hide from sidebar"),br,()=>n.setFlags(e.id,{hidden:!0})],v?null:[g?h("Delete group"):h("Delete"),En,()=>d?n.deleteBot(d.id):n.deleteRoom(e.id),!0]]].map(S=>S.filter(Boolean)).filter(S=>S.length>0);return(0,X.createElement)("div",{ref:r,className:"bt-menu",role:"menu","aria-label":h("{name} actions",{name:d?.name??g.name}),style:c,"data-leaving":o||void 0},x.map((S,I)=>(0,X.createElement)(X.Fragment,{key:I},I>0?(0,X.createElement)("div",{className:"bt-menu-sep",role:"separator"}):null,S.map(([N,M,A,$,z])=>(0,X.createElement)("button",{key:N,type:"button",role:"menuitem",className:$?"bt-danger":void 0,onClick:()=>{n.closeMenu(),Promise.resolve(A()).catch(W=>n.reportError(W,"menu"))}},(0,X.createElement)(M),(0,X.createElement)("span",{className:"bt-menu-label"},N),z?(0,X.createElement)("span",{className:"bt-menu-check"},(0,X.createElement)(Hn)):null)))))}function Hp({menu:e,roster:t,actions:n,leaving:a}){let o=(0,X.useRef)(null),r=(0,X.useRef)(typeof document>"u"?null:document.activeElement);(0,X.useEffect)(()=>{let g=b=>{no(o.current,b,r.current)};return window.addEventListener("keydown",g,!0),()=>window.removeEventListener("keydown",g,!0)},[]);let[s,c]=(0,X.useState)({left:e.x,top:e.y}),l=to();(0,X.useLayoutEffect)(()=>{let g=o.current?.getBoundingClientRect();g&&c({left:Math.max(8,Math.min(e.x,window.innerWidth-g.width-8)),top:Math.max(8,Math.min(e.y,eo()-g.height-8))})},[e.x,e.y,l]);let i=t.sections??[],d=i.findIndex(g=>g.id===e.id),p=i[d];if(p===void 0)return null;if(e.kind==="section-add"){let g=[...t.bots.filter(b=>b.id!==t.mainBotId&&!b.hidden).map(b=>({kind:"bot",item:b})),...t.rooms.filter(b=>!b.hidden).map(b=>({kind:"room",item:b}))];return(0,X.createElement)("div",{ref:o,className:"bt-menu bt-sec-add-menu",role:"menu","aria-label":h("Add to {name}",{name:p.name}),style:s,"data-leaving":a||void 0},(0,X.createElement)("button",{type:"button",role:"menuitem",onClick:()=>{n.closeMenu(),n.openNewChat("create",p.id)}},(0,X.createElement)(Ft),(0,X.createElement)("span",{className:"bt-menu-label"},h("Create new Bot"))),(0,X.createElement)("button",{type:"button",role:"menuitem",onClick:()=>{n.closeMenu(),n.openNewChat("group",p.id)}},(0,X.createElement)(an),(0,X.createElement)("span",{className:"bt-menu-label"},h("Create group chat"))),g.length>0?(0,X.createElement)(X.Fragment,null,(0,X.createElement)("div",{className:"bt-menu-sep",role:"separator"}),(0,X.createElement)("div",{className:"bt-menu-sub-head"},h("Add existing")),(0,X.createElement)("div",{className:"bt-sec-add-list"},g.map(({kind:b,item:v})=>{let f=v.sectionId===p.id,y=v.sectionId&&!f?i.find(x=>x.id===v.sectionId)?.name:void 0;return(0,X.createElement)("button",{key:v.id,type:"button",role:"menuitem",onClick:()=>{n.closeMenu(),Promise.resolve(n.setFlags(v.id,{sectionId:f?null:p.id})).catch(x=>n.reportError(x,"menu"))}},b==="room"?(0,X.createElement)(oo,{room:v,roster:t,size:18}):(0,X.createElement)(Ot,{bot:v,size:18}),(0,X.createElement)("span",{className:"bt-menu-label"},v.name),f?(0,X.createElement)("span",{className:"bt-menu-check"},(0,X.createElement)(Hn)):y?(0,X.createElement)("span",{className:"bt-menu-hint"},y):null)}))):null)}let m=g=>{let b=i.map(y=>y.id),v=d+g;if(v<0||v>=b.length)return;let[f]=b.splice(d,1);b.splice(v,0,f),Promise.resolve(n.reorderSections(b)).catch(y=>n.reportError(y,"menu"))};return(0,X.createElement)("div",{ref:o,className:"bt-menu",role:"menu","aria-label":h("{name} actions",{name:p.name}),style:s,"data-leaving":a||void 0},(0,X.createElement)("button",{type:"button",role:"menuitem",onClick:()=>{n.closeMenu(),n.beginSectionRename(p.id)}},(0,X.createElement)(Tn),(0,X.createElement)("span",{className:"bt-menu-label"},h("Rename section"))),(0,X.createElement)("button",{type:"button",role:"menuitem",onClick:()=>n.openSectionContext(p.id)},(0,X.createElement)(rn),(0,X.createElement)("span",{className:"bt-menu-label"},h("Section description and memory"))),(0,X.createElement)("button",{type:"button",role:"menuitem",onClick:()=>{n.closeMenu(),n.openNewChat("create",p.id)}},(0,X.createElement)(Ft),(0,X.createElement)("span",{className:"bt-menu-label"},h("Create new Bot"))),(0,X.createElement)("div",{className:"bt-menu-sep",role:"separator"}),(0,X.createElement)("div",{className:"bt-menu-sub-head"},h("Section color")),(0,X.createElement)("div",{className:"bt-menu-colors"},(0,X.createElement)("button",{type:"button",className:"bt-menu-color-dot","aria-label":h("None"),title:h("None"),"aria-pressed":!p.color,style:{background:"var(--bt-hover)"},onClick:()=>{n.closeMenu(),Promise.resolve(n.saveSection({id:p.id,color:null})).catch(g=>n.reportError(g,"menu"))}}),Vp.map(g=>(0,X.createElement)("button",{key:g,type:"button",className:"bt-menu-color-dot","aria-label":h(g[0].toUpperCase()+g.slice(1)),title:h(g[0].toUpperCase()+g.slice(1)),"aria-pressed":p.color===g,style:{background:Cr(g)},onClick:()=>{n.closeMenu(),Promise.resolve(n.saveSection({id:p.id,color:g})).catch(b=>n.reportError(b,"menu"))}}))),d>0?(0,X.createElement)("button",{type:"button",role:"menuitem",onClick:()=>{n.closeMenu(),m(-1)}},(0,X.createElement)(rn),(0,X.createElement)("span",{className:"bt-menu-label"},h("Move section up"))):null,d<i.length-1?(0,X.createElement)("button",{type:"button",role:"menuitem",onClick:()=>{n.closeMenu(),m(1)}},(0,X.createElement)(rn),(0,X.createElement)("span",{className:"bt-menu-label"},h("Move section down"))):null,(0,X.createElement)("div",{className:"bt-menu-sep",role:"separator"}),(0,X.createElement)("button",{type:"button",role:"menuitem",className:"bt-danger",onClick:()=>{n.closeMenu(),Promise.resolve(n.deleteSection(p.id)).catch(g=>n.reportError(g,"menu"))}},(0,X.createElement)(En),(0,X.createElement)("span",{className:"bt-menu-label"},h("Ungroup section"))))}function Kp({menu:e,roster:t,actions:n,leaving:a}){let o=(0,X.useRef)(null),r=(0,X.useRef)(typeof document>"u"?null:document.activeElement);(0,X.useEffect)(()=>{let p=m=>{no(o.current,m,r.current)};return window.addEventListener("keydown",p,!0),()=>window.removeEventListener("keydown",p,!0)},[]);let[s,c]=(0,X.useState)({left:e.x,top:e.y}),l=to();(0,X.useLayoutEffect)(()=>{let p=o.current?.getBoundingClientRect();p&&c({left:Math.max(8,Math.min(e.x,window.innerWidth-p.width-8)),top:Math.max(8,Math.min(e.y,eo()-p.height-8))})},[e.x,e.y,l]);let i=t.agentsById[e.kind==="agent"?e.id:e.agentId];if(i===void 0)return null;let d=e.kind==="agent"?[[[i.pinned?h("Unpin"):h("Pin"),Oo,()=>n.setFlags(i.id,{pinned:!i.pinned})]],vc(i,t,n),[[h("Remove DSH Agent"),En,()=>n.removeAgent(i.id),!0]]].filter(p=>p.length>0):[[[h("Rename"),Tn,()=>n.beginAgentRename(e.id)]],[[h("Archive"),En,()=>n.archiveAgentSession(i.id,e.id),!0]]];return(0,X.createElement)("div",{ref:o,className:"bt-menu",role:"menu","aria-label":e.kind==="agent"?"DSH Agent":h("Session actions"),style:s,"data-leaving":a||void 0},d.map((p,m)=>(0,X.createElement)(X.Fragment,{key:m},m>0?(0,X.createElement)("div",{className:"bt-menu-sep",role:"separator"}):null,p.map(([g,b,v,f,y])=>(0,X.createElement)("button",{key:g,type:"button",role:"menuitem",className:f?"bt-danger":void 0,onClick:()=>{n.closeMenu(),Promise.resolve(v()).catch(x=>console.warn("[Godbot]",x))}},(0,X.createElement)(b),(0,X.createElement)("span",{className:"bt-menu-label"},g),y?(0,X.createElement)("span",{className:"bt-menu-check"},(0,X.createElement)(Hn)):null)))))}var Ce=Re(Me(),1);function wc({section:e,actions:t,readOnly:n,memoryEnabled:a}){let[o,r]=(0,Ce.useState)(e.description??""),[s,c]=(0,Ce.useState)(null),[l,i]=(0,Ce.useState)(null),[d,p]=(0,Ce.useState)(null),[m,g]=(0,Ce.useState)(!1),[b,v]=(0,Ce.useState)(""),f=()=>{m||t.closeSectionContext()};(0,Ce.useEffect)(()=>{if(!a)return;let N=!0;return t.sectionMemory("memory-view",e.id).then(M=>{N&&c(M)},M=>{N&&v(M?.message??String(M))}),()=>{N=!1}},[t,e.id,a]);let y=async(N,M)=>{g(!0),v("");try{M(await N())}catch(A){v(A?.message??String(A))}finally{g(!1)}},x=(N,M)=>y(()=>t.sectionMemory(N,e.id,M),A=>{c(A),i(null),p(null)}),S=()=>i({text:"",topic:""}),I=N=>{if(N.preventDefault(),m||!l?.text.trim())return;let M=l.text.trim();return l.entry?x("memory-edit",{text:l.entry.text,topic:l.entry.topic,next:M}):x("memory-add",{text:M,topic:l.topic.trim()||null})};return(0,Ce.createElement)(qt,{title:h("Section context for {name}",{name:e.name}),close:f,closeLabel:h("Close")},(0,Ce.createElement)("div",{className:"gb-section-context","data-godbot-section-context":e.id},(0,Ce.createElement)("button",{type:"button",className:"bt-soft",onClick:()=>t.openWorkBoard({filters:{section:e.id}})},h("Show section board")),(0,Ce.createElement)("label",{className:"gb-section-field"},h("Section description"),(0,Ce.createElement)("textarea",{className:"bt-input bt-input-area",rows:4,maxLength:4e3,value:o,readOnly:n||m,onChange:N=>r(N.target.value)})),(0,Ce.createElement)("p",{className:"bt-set-hint"},h("The section description and memory are available to every Bot in this section.")),n?null:(0,Ce.createElement)("button",{type:"button",className:"bt-soft bt-soft-sm",disabled:m||o.trim()===(e.description??""),onClick:()=>{y(()=>t.saveSection({id:e.id,description:o}),N=>r(N.description??""))}},h("Save description")),(0,Ce.createElement)("h3",null,h("Shared section memory")),a?null:(0,Ce.createElement)("p",null,h("Memory is turned off on this host")),a&&s===null&&!b?(0,Ce.createElement)("p",{role:"status"},h("Loading\u2026")):null,s?.entries.length===0?(0,Ce.createElement)("p",null,h("Nothing saved yet")):null,s?.entries.length?(0,Ce.createElement)("ul",{className:"gb-section-entries"},s.entries.map((N,M)=>(0,Ce.createElement)("li",{key:N.id||M},(0,Ce.createElement)("div",null,N.topic?(0,Ce.createElement)("small",null,N.topic):null,(0,Ce.createElement)("div",null,N.text)),!n&&(0,Ce.createElement)("div",{className:"gb-section-actions"},(0,Ce.createElement)("button",{type:"button",className:"bt-soft bt-soft-sm",disabled:m,onClick:()=>{p(null),i({entry:N,text:N.text,topic:N.topic??""})}},h("Edit")),(0,Ce.createElement)("button",{type:"button",className:"bt-soft bt-soft-sm",disabled:m,onClick:()=>d===M?void x("memory-forget",{text:N.text,topic:N.topic}):p(M)},h(d===M?"Confirm removal":"Remove")))))):null,s&&!n&&!l?(0,Ce.createElement)("button",{type:"button",className:"bt-soft bt-soft-sm",disabled:m,onClick:S},h("Add")):null,l?(0,Ce.createElement)("form",{className:"gb-section-editor",onSubmit:I},!l.entry&&(0,Ce.createElement)("label",{className:"gb-section-field"},h("Memory topic"),(0,Ce.createElement)("input",{className:"bt-input",value:l.topic,disabled:m,onChange:N=>i({...l,topic:N.target.value})})),(0,Ce.createElement)("label",{className:"gb-section-field"},h("Memory entry"),(0,Ce.createElement)("textarea",{className:"bt-input bt-input-area",rows:3,autoFocus:!0,maxLength:s?.limits?.entry,disabled:m,value:l.text,onChange:N=>i({...l,text:N.target.value})})),(0,Ce.createElement)("div",{className:"gb-section-actions"},(0,Ce.createElement)("button",{type:"button",className:"bt-soft bt-soft-sm",disabled:m,onClick:()=>i(null)},h("Cancel")),(0,Ce.createElement)("button",{type:"submit",className:"bt-soft bt-soft-sm",disabled:m||!l.text.trim()},h("Save")))):null,b?(0,Ce.createElement)("p",{className:"gb-failover-error",role:"alert"},b):null))}var xc=`
.gb-section-context{display:grid;gap:10px;color:var(--bt-ink)}
.gb-section-context h3,.gb-section-context p{margin:0}
.gb-section-context button{justify-self:start}
.gb-section-field,.gb-section-editor{display:grid;gap:6px;min-width:0}
.gb-section-field textarea{width:100%;box-sizing:border-box;resize:vertical}
.gb-section-entries{padding:0;margin:0;list-style:none}
.gb-section-entries li{display:grid;gap:6px;border-bottom:1px solid var(--bt-line-2);padding:8px 0;overflow-wrap:anywhere}
.gb-section-entries small{color:var(--bt-ink-3)}
.gb-section-actions{display:flex;flex-wrap:wrap;justify-content:flex-end;gap:6px}
`;var Ht=Re(Me(),1);var ha=5e3;function Jp(e,t){return!e||e.target!==t||e.slow===!0?e??null:{...e,slow:!0}}function kc(e,{waitMs:t=ha,schedule:n=setTimeout,clear:a=clearTimeout,onSlow:o}={}){let r=null,s=()=>{r!==null&&(a(r),r=null)};return{begin(c){e.set(i=>({...i,pendingOpen:c})),s();let l=c?.target;r=n(()=>{r=null;let i=!1;e.set(d=>{let p=Jp(d.pendingOpen,l);return i=p!==d.pendingOpen,i?{...d,pendingOpen:p}:d}),i&&o?.()},t)},end(){s(),e.set(c=>c.pendingOpen===null?c:{...c,pendingOpen:null})}}}function Sc({pending:e,current:t,roster:n}){if(!e||e.target===void 0||t===e.target)return null;let a=n?.byId?.[e.id],o=n?.roomsById?.[e.id];return{id:e.id,name:a?.name??o?.name??e.name??"",bot:a,group:o!==void 0,slow:e.slow===!0,note:e.note}}function Nc({model:e,column:t}){return e===null?null:(0,Ht.createElement)("div",{className:"bt-opening",style:{left:`${t}px`},role:"status","aria-live":"polite"},(0,Ht.createElement)("div",{className:"bt-opening-card"},(0,Ht.createElement)("span",{className:"bt-opening-mark"},e.bot?(0,Ht.createElement)(Ot,{bot:e.bot,size:44}):(0,Ht.createElement)(an)),e.name?(0,Ht.createElement)("span",{className:"bt-opening-name"},e.name):null,(0,Ht.createElement)("span",{className:"bt-opening-note"},h(e.note==="new-session"?"Starting a new session\u2026":e.slow?"Still opening\u2026":"Opening\u2026"))))}var Cc=`
.bt-opening{position:fixed;top:var(--dsh-frame-chrome-top,0px);right:0;bottom:0;z-index:30;display:grid;place-items:center;background:var(--bt-main);color:var(--bt-ink);font-family:var(--bt-font);animation:bt-opening-in .12s ease-out}
.bt-opening-card{display:flex;flex-direction:column;align-items:center;gap:10px;max-width:60vw;min-width:0}
.bt-opening-mark{display:inline-flex;align-items:center;justify-content:center;width:44px;height:44px;color:var(--bt-ink-3)}
.bt-opening-name{font-size:15px;font-weight:600;line-height:20px;max-width:100%;overflow:hidden;text-overflow:ellipsis;white-space:nowrap}
.bt-opening-note{font-size:13px;line-height:18px;color:var(--bt-ink-3)}
@keyframes bt-opening-in{from{opacity:0}to{opacity:1}}
`;var Yp=Kt(()=>import("./work-board-AOLFB5FR.js").then(e=>({default:e.WorkBoard}))),Qp=Kt(()=>import("./settings-EYD5NDJS.js").then(e=>({default:e.SettingsDialog}))),Tc=160,Xp=120;function Ec({useRoster:e,useUi:t,useSessions:n,useSessionStatus:a,useActivity:o,useWork:r,useRegistry:s,useBrowserPages:c,useBrowserTabs:l,useBrowserHolds:i,useUpdate:d,useFrame:p,useSidebarPref:m,useSettingsShellHeld:g,actions:b}){let v=e(ge=>ge),f=t(ge=>ge);s(ge=>ge);let y=p?p(ge=>ge):{viewport:window.innerWidth,sidebarWidth:ts,collapsedWidth:0},x=m?m(ge=>ge):"open",S=n(ge=>Object.values(ge.byId).find(ke=>(ke?.retainedBy?.mainView??0)>0)?.id??null),I=(0,Qe.useRef)(S);(0,Qe.useEffect)(()=>{I.current!==S&&(I.current=S,S&&b.followPanel?.(S),f.delegatedTools&&b.closeDelegatedTools(),f.backgroundTasks&&b.closeBackgroundTasks())},[S]);let N=f.details?{id:f.details,view:f.view??"details",renaming:f.renaming,tab:f.tab,side:f.side,work:f.work,terminalWorkItem:f.terminalWorkItem}:null,M=Pn({viewport:y.viewport,sidebarWidth:y.sidebarWidth,pref:x,drawer:f.leftDrawer===!0,panel:N?{view:N.view,yielded:f.panelYield===!0}:null}),A=N!==null&&M.panel!=="folded"?N:null,[$,z]=(0,Qe.useState)(A);(0,Qe.useEffect)(()=>{if(A){z(A);return}let ge=setTimeout(()=>z(null),Zn()?0:el);return()=>clearTimeout(ge)},[f.details,f.view,f.renaming,f.tab,f.work,f.terminalWorkItem,A===null]);let W=A??$,oe=g?g(ge=>ge):!1,[ne,se]=sn(oe?null:f.settings,Tc),ie=ge=>{let ke=v.byId[ge];if(ke)return{id:ke.id,name:ke.name};let Pe=v.roomsById[ge];return Pe?{id:Pe.id,name:Pe.name,group:!0}:null},[Le,Y]=sn(f.memory&&ie(f.memory)?f.memory:null,Tc),be=Le?ie(Le):null,Oe=(v.sections??[]).find(ge=>ge.id===f.sectionContext),[ve,ze]=sn(f.menu,Xp),je=Sc({pending:f.pendingOpen??null,current:S,roster:v}),Ve=(0,Qe.createElement)(Et,{variant:"panel",overlay:!0,label:h("Loading\u2026")});return(0,Qe.createElement)(Qe.Fragment,null,f.workBoard?(0,wt.createPortal)((0,Qe.createElement)(Jt,{fallback:Ve},(0,Qe.createElement)(Yp,{key:f.workBoard.token,initial:f.workBoard,actions:b,roster:v,column:M.column})),document.body):null,(0,Qe.createElement)(Pl,{key:"godbot:notifications",useSessions:n,useSessionStatus:a,useRoster:e,useWork:r,actions:b}),je?(0,wt.createPortal)((0,Qe.createElement)(Nc,{model:je,column:M.column}),document.body):null,W?(0,wt.createPortal)((0,Qe.createElement)(tl,{pane:W,leaving:A===null,room:M.room,overlay:M.panel==="overlay",roster:v,actions:b,useSessions:n,useSessionStatus:a,useActivity:o,useWork:r,useBrowserTabs:l,useBrowserPages:c,useBrowserHolds:i}),document.body):null,f.newChat?(0,wt.createPortal)((0,Qe.createElement)(gc,{key:`${f.newChat}:${f.newChatSection??""}`,mode:f.newChat,sectionId:f.newChatSection??null,paneLeft:M.column,roster:v,actions:b}),document.body):null,f.palette?(0,wt.createPortal)((0,Qe.createElement)(Vi,{key:f.palette.token,start:f.palette.query,token:f.palette.token,roster:v,actions:b,useSessions:n}),document.body):null,f.groupSearch&&v.roomsById[f.groupSearch.roomId]?(0,wt.createPortal)((0,Qe.createElement)(cc,{key:f.groupSearch.token,room:v.roomsById[f.groupSearch.roomId],roster:v,token:f.groupSearch.token,actions:b}),document.body):null,f.exchange?(0,wt.createPortal)((0,Qe.createElement)(Hi,{pair:f.exchange,paneLeft:M.column,roster:v,actions:b}),document.body):null,f.delegatedTools?(0,wt.createPortal)(b.godbot.delegatedTools?.(f.delegatedTools,r,b.closeDelegatedTools),document.body):null,f.backgroundTasks?(0,wt.createPortal)(b.godbot.backgroundTasks?.(f.backgroundTasks,r,b,!!v.readOnly),document.body):null,f.voice?(0,wt.createPortal)((0,Qe.createElement)(hc,{key:f.voice,sessionId:f.voice,paneLeft:M.column,roster:v,actions:b,useSessions:n,useSessionStatus:a}),document.body):null,ve?(0,wt.createPortal)((0,Qe.createElement)(yc,{key:`${ve.kind??""}:${ve.id}:${ve.x}:${ve.y}`,menu:ve,roster:v,actions:b,useWork:r,leaving:ze}),document.body):null,ne?(0,wt.createPortal)((0,Qe.createElement)(Jt,{fallback:Ve},(0,Qe.createElement)(Qp,{page:ne.page,id:ne.id,roster:v,actions:b,useUpdate:d,leaving:se})),document.body):null,Oe?(0,wt.createPortal)((0,Qe.createElement)(wc,{key:Oe.id,section:Oe,actions:b,readOnly:!!v.readOnly,memoryEnabled:v.memory!==!1}),document.body):null,be?(0,wt.createPortal)((0,Qe.createElement)(Ki,{key:be.id,owner:be,actions:b,leaving:Y}),document.body):null)}var Zp={chars:4e5,nodes:15e4,depth:400,ms:1500,items:3e3,tableRows:5e3,tableCols:30,frameDepth:3};function eb(e){let t=performance.now(),n=new Set(["script","style","noscript","template","head","title","meta","link","svg","object","embed","audio","video","source","track","map","datalist","option","optgroup"]),a='a[href], button, input:not([type=hidden]), textarea, select, summary, [role=button], [role=link], [role=tab], [role=menuitem], [role=checkbox], [role=switch], [role=radio], [contenteditable=""], [contenteditable=true]',o={a:"link",button:"button",select:"select",textarea:"textbox",summary:"button"},r={checkbox:"checkbox",radio:"radio",submit:"button",button:"button",reset:"button",image:"button",search:"searchbox",range:"slider",file:"button",color:"button"},s=new Set(["checkbox","radio","submit","button","reset","image","file","color"]),c=/(^|[-_\s])(cvv|cvc|csc|cc-?(num|number|csc|exp)|card-?(num|number)|otp|one-?time-?code|pin)([-_\s]|$)/i,l=/^(block|flex|grid|list-item|table|flow-root|table-caption|table-row-group|table-header-group|table-footer-group|table-row|-webkit-box)$/,i=/^(inline-block|inline-flex|inline-grid|inline-table|table-cell|-webkit-inline-box)$/,d=/^(ul|ol|table|pre|blockquote|h[1-6]|code|details)$/,p=[],m=[],g={nodes:0,frames:0},b=0,v="",f=B=>String(B||"").replace(/\s+/g," ").trim(),y=B=>{if(B.localName!=="input"&&B.localName!=="textarea")return!1;let T=String(B.getAttribute("autocomplete")||"").toLowerCase();return B.type==="password"||/(^|\s)(cc-|one-time-code)/.test(T)||c.test(`${B.getAttribute("name")||""} ${B.id||""}`)},x=(B,T="")=>B===""?"":(m.push(B),`

${m.length-1}${T}

`),S=B=>B.replace(/\u0001(\d+)[\u0002\u0003]/g,(T,k)=>S(m[Number(k)])),I=B=>B.split(`
`).map(T=>T.replace(/[ \t\f\v\u00a0\u2028\u2029]+/g," ").trim().replace(/^· /,"")).join(`
`).replace(/\n{3,}/g,`

`).replace(/\u0003\n\n(?=\u0001\d+\u0003)/g,`
`).trim(),N=B=>S(I(B)),M=B=>N(B).replace(/\s*\n+\s*/g," ").trim(),A=B=>(B.ownerDocument.defaultView||window).getComputedStyle(B),$=B=>{if(B.shadowRoot)return B.shadowRoot.childNodes;if(B.localName==="slot"&&typeof B.assignedNodes=="function"){let T=B.assignedNodes();if(T.length>0)return T}return B.childNodes},z=()=>v?!0:(b>e.chars?v=`the text passed ${e.chars} characters`:g.nodes>e.nodes?v=`the page has more than ${e.nodes} nodes`:g.nodes%512===0&&performance.now()-t>e.ms&&(v=`reading took longer than ${e.ms} ms`),v!==""),W=B=>B.getAttribute("role")||o[B.localName]||(B.localName==="input"?r[B.type]||"textbox":B.isContentEditable?"textbox":B.localName),oe=B=>{let T=B.getBoundingClientRect();return T.width>0&&T.height>0},ne=(B,T)=>{if(p.length>=e.items||T.visibility!=="visible"||!B.matches(a)||!oe(B))return null;let k={role:W(B)},C=y(B);return B.href&&(k.href=String(B.href)),(B.localName==="input"||B.localName==="textarea")&&!C&&!s.has(B.type)&&B.value&&(k.value=String(B.value).slice(0,120)),B.localName==="select"&&B.selectedOptions?.length&&(k.value=f([...B.selectedOptions].map(D=>D.label||D.text).join(", ")).slice(0,120)),B.checked&&(k.checked=!0),B.disabled&&(k.disabled=!0),p.push(k),{item:k,number:p.length,secret:C}},se=(B,T,k)=>f(B.getAttribute("aria-label")||T||(B.localName==="input"&&!k&&s.has(B.type)?B.value:"")||B.getAttribute("placeholder")||B.title||B.getAttribute("alt")||B.querySelector?.("img[alt]")?.alt||B.getAttribute("name")||"").slice(0,80),ie=(B,T)=>{let k=Math.max(2,...(B.match(/`{3,}/g)||[]).map(D=>D.length)),C="`".repeat(k+1);return`${C}${T}
${B.replace(/\n+$/,"")}
${C}`},Le=B=>{let T=`${B.className||""} ${B.querySelector?.("code")?.className||""}`;return/(?:^|\s)(?:lang|language)-([\w+#.-]+)/.exec(T)?.[1]||""},Y=(B,T)=>{let k=B.localName==="ol",C=k&&Number(B.getAttribute("start")||1)||1,D=[];for(let U of $(B)){if(z())break;if(U.nodeType!==1||U.localName!=="li"){let L=N(Ve(U,T));L&&D.push(L);continue}let Z=A(U);if(Z.display==="none")continue;let le=N(je(U,{...T,depth:T.depth+1,shown:Z.visibility==="visible"}));le.includes("```")||(le=le.replace(/\n{2,}/g,`
`));let xe=k?`${C++}. `:"- ";if(le==="")continue;let K=" ".repeat(xe.length);D.push(le.split(`
`).map((L,G)=>(G===0?xe:L?K:"")+L).join(`
`))}return x(D.join(`
`))},be=(B,T)=>N(je(B,T)).replace(/\n+/g," <br> ").replace(/\|/g,"\\|"),Oe=(B,T)=>{let k=B.getAttribute("role");return k==="presentation"||k==="none"||B.querySelector("table")?!0:!T.some(C=>C.cells.length>1)},ve=(B,T)=>{let k=[...B.rows].filter(K=>A(K).display!=="none"),C=B.caption?M(je(B.caption,T)):"";if(Oe(B,k))return k.map(K=>[...K.cells].map(L=>`

${je(L,T)}

`).join("")).join("");let D=[],U=[],Z=0;for(let K of k.slice(0,e.tableRows+1)){if(z())break;let L=[],G=0,qe=()=>{for(;U[G]?.left>0;)L[G]=U[G].text,U[G].left-=1,G+=1};for(let $e of K.cells){if(qe(),A($e).display==="none")continue;let Fe=be($e,T),he=Math.max(1,Math.min(e.tableCols,Number($e.colSpan)||1)),Be=Math.max(1,Math.min(e.tableRows,Number($e.rowSpan)||1));for(let He=0;He<he;He+=1)L[G]=He===0?Fe:"",Be>1&&(U[G]={text:He===0?Fe:"",left:Be-1}),G+=1}qe(),Z=Math.max(Z,L.length),D.push(L)}if(Z=Math.min(Z,e.tableCols),D.length===0||Z===0)return C?`

${C}

`:"";let le=K=>`| ${Array.from({length:Z},(L,G)=>K[G]??"").join(" | ")} |`,xe=[le(D[0]),`|${" --- |".repeat(Z)}`,...D.slice(1).map(le)];return k.length>e.tableRows+1&&xe.push(`\u2026 (table cut: ${k.length-e.tableRows-1} more rows)`),`${C?`

Table: ${C}`:""}${x(xe.join(`
`))}`},ze=(B,T)=>{let k=null;try{k=B.contentDocument}catch{k=null}let C=(()=>{try{return k?.location?.href||B.src||B.getAttribute("src")||"about:blank"}catch{return B.src||"about:blank"}})();if(!k)return`

[iframe (cross-origin, not readable): ${C}]

`;if(T.frames>=e.frameDepth)return`

[iframe (nested too deep, not read): ${C}]

`;g.frames+=1;let D=f(B.title||k.title),U=k.body?N(je(k.body,{...T,frames:T.frames+1,depth:T.depth+1,shown:!0,pre:!1})):"";return x(`[iframe: ${D?`${D} (${C})`:C}]
${U||"(no text)"}
[iframe end]`)};function je(B,T){let k="";for(let C of $(B)){if(z())break;k+=Ve(C,T)}return k}function Ve(B,T){if(g.nodes+=1,B.nodeType===3){if(!T.shown)return"";let he=B.data.replace(/[\u0000-\u0008\u000b\u000c\u000e-\u001f]/g,""),Be=T.pre?he:he.replace(/[\t\n\r ]+/g," ");return b+=Be.length,Be}if(B.nodeType!==1)return"";let k=B,C=k.localName;if(n.has(C)||T.depth>e.depth||z())return"";let D=A(k),U=D.display;if(U==="none"||D.contentVisibility==="hidden")return"";let Z=D.visibility==="visible",le=String(D.whiteSpace||"").startsWith("pre")||D.whiteSpace==="break-spaces",xe={...T,depth:T.depth+1,shown:Z};if(U==="contents"&&!d.test(C)&&!k.matches(a))return je(k,xe);if(D.overflowX!=="visible"||D.overflowY!=="visible"){let he=k.getBoundingClientRect();if(he.width===0||he.height===0)return""}if(C==="br")return`
`;if(C==="hr")return`

---

`;if(C==="img"){let he=f(k.getAttribute("alt"));return Z&&he?`[image: ${he}]`:""}if(C==="canvas"){let he=k.getBoundingClientRect();return he.width>=200&&he.height>=100?`

[canvas: drawn content, not readable]

`:""}if(C==="iframe"||C==="frame"){let he=k.getBoundingClientRect();return C==="iframe"&&(he.width<2||he.height<2)?"":ze(k,xe)}let K=ne(k,D),L=K?`[#${K.number}]`:"";if(C==="input"||C==="textarea"||C==="select")return K&&(K.item.name=se(k,C==="select"?"":k.labels?.[0]?f(k.labels[0].textContent):"",K.secret)),L?` ${L} `:"";let G;if(C==="pre"){let he=Z?String(k.innerText||k.textContent||""):"";b+=he.length,G=he.trim()?x(ie(he,Le(k))):""}else if(C==="table")G=ve(k,xe);else if(C==="ul"||C==="ol")G=Y(k,xe);else if(C==="details"&&!k.open){let he=[...k.children].find(Be=>Be.localName==="summary");G=he?Ve(he,xe):""}else G=je(k,{...xe,pre:le});K&&(K.item.name=se(k,M(G),K.secret));let qe=/^h([1-6])$/.exec(C)?.[1]||(k.getAttribute("role")==="heading"?k.getAttribute("aria-level")||"2":"");if(qe){let he=M(G);return he?`

${"#".repeat(Math.min(6,Number(qe)||2))} ${he}${L}

`:L}if(C==="code"&&!T.pre){let he=M(G);if(!he)return L;let Be=he.includes("`")?"``":"`";return`${Be}${he}${Be}${L}`}if(C==="blockquote"){let he=N(G);return he?x(he.split(`
`).map(Be=>Be?`> ${Be}`:">").join(`
`)):""}let $e=G.trimEnd().length,Fe=L?`${G.slice(0,$e)}${L}${G.slice($e)}`:G;return T.pre&&!l.test(U)?Fe:le&&l.test(U)&&C!=="pre"?x(S(Fe).replace(/[ \t]+$/gm,"").replace(/\n{3,}/g,`

`).replace(/^\n+|\s+$/g,""),""):l.test(U)?`

${Fe}

`:i.test(U)?` ${Fe} `:C==="li"?` \xB7 ${Fe}`:Fe}let ge=document.body,ke="";ge&&(ke=N(Ve(ge,{depth:0,frames:0,shown:!0,pre:!1})).replace(/\u00a0/g," ")),ke.length>e.chars&&(ke=ke.slice(0,e.chars),v||=`the text passed ${e.chars} characters`);let Pe={url:location.href,title:document.title,lang:document.documentElement.lang||"",description:document.querySelector('meta[name="description"]')?.content||"",selection:String(getSelection()||"").slice(0,4e3),format:"markdown",text:ke,items:p,stats:{...g,ms:Math.round(performance.now()-t)}};return v&&(Pe.truncated=v),Pe}var tb=(e=Zp)=>`(${eb})(${JSON.stringify(e)})`,Ic=tb();var nb=At.browsers,ob=6,ab=1e4,rb=3e3,sb=200,uo={left:0,top:0,width:800,height:600},ib="https://www.bing.com/search?q=",lb=`(() => {
  const meta = key => document.querySelector('meta[name="' + key + '"],meta[property="' + key + '"]')?.content ?? ''
  const paragraph = [...document.querySelectorAll('main p, article p, p')].map(node => node.innerText ?? '').find(text => text.trim().length > 40) ?? ''
  const text = meta('description') || meta('og:description') || paragraph || document.body?.innerText || ''
  return text.replace(/\\s+/g, ' ').trim().slice(0, 200)
})()`,cb={url:"",title:"",favicon:null,loading:!1,canGoBack:!1,canGoForward:!1,error:null,live:!1,excerpt:""};function db(e,t,n){let a=new Map,o={url:"",title:"",loading:!1,canGoBack:!1,canGoForward:!1},r=(s,c={})=>{for(let l of a.get(s)??[])l({type:s,...c})};return{isAppViewProxy:!0,style:{},dataset:{},addEventListener(s,c,l={}){a.set(s,[...a.get(s)??[],c]),l.signal?.addEventListener("abort",()=>this.removeEventListener(s,c),{once:!0})},removeEventListener(s,c){a.set(s,(a.get(s)??[]).filter(l=>l!==c))},setAttribute(){},remove(){e.views.place(n,null,!1)},getURL(){return o.url},getTitle(){return o.title},isLoading(){return o.loading},canGoBack(){return o.canGoBack},canGoForward(){return o.canGoForward},loadURL(s){return e.views.navigate(t,n,s)},executeJavaScript(s){return e.views.read(t,n,s)},goBack(){return e.views.command(t,n,"back")},goForward(){return e.views.command(t,n,"forward")},reload(){return e.views.command(t,n,"reload")},stop(){return e.views.command(t,n,"stop")},focus(){return e.views.focus(t,n)},update(s){Object.assign(o,s),r("did-navigate"),r("did-stop-loading"),r("page-title-updated"),o.loading||r("dom-ready")}}}var ub=/^(169\.254\.\d+\.\d+|\[fd00:ec2::254\]|metadata\.google\.internal)$/i,Ac="Cloud metadata addresses do not open here.",Rc=e=>URL.canParse(e)&&ub.test(new URL(e).hostname);function pb(e){let t=String(e??"").trim();if(t==="")return null;if(/^[a-z][a-z\d+.-]*:\/\//i.test(t))return/^https?:\/\//i.test(t)&&URL.canParse(t)?new URL(t).href:null;if(/^(about|javascript|data|file|blob|chrome|devtools|view-source):/i.test(t))return null;let n=t.split(/[/?#]/)[0],a=/^(localhost|127(\.\d+){3}|10(\.\d+){3}|192\.168(\.\d+){2}|172\.(1[6-9]|2\d|3[01])(\.\d+){2}|\[[\da-f:]+\])(:\d+)?$/i.test(n);return!/\s/.test(t)&&(a||/^[^\s.]+(\.[^\s.]+)+(:\d+)?$/.test(n))&&URL.canParse(`http://${t}`)?new URL(`${a?"http":"https"}://${t}`).href:`${ib}${encodeURIComponent(t)}`}function Lc({bridge:e,createSource:t,storage:n=globalThis.localStorage,document:a=globalThis.document,guestFactory:o}){let r=new Map,s=new Map,c=t({}),l=t({}),i=t({}),d=un(nb,n),p=d.read(),m=new Set,g,b=null,v=null,f=!1,y=0,x=!1,S=0,I=o??(e.views?({botId:T,tabId:k})=>({element:db(e,T,k),appView:!0}):({document:T})=>({element:T.createElement("webview"),appView:!1})),N=e.views?.subscribe?.(T=>{if(x)return;let{botId:k,tabId:C}=T??{};if(!k||!C)return;if(T.type==="closed"){r.get(C)?.stop(),r.delete(C),s.delete(C),c.set(Z=>{let le=Z[k];if(!le)return Z;let xe=le.ids.filter(K=>K!==C);if(xe.length===0){let K={...Z};return delete K[k],K}return{...Z,[k]:{ids:xe,active:le.active===C?xe.at(-1):le.active}}}),l.set(Z=>{let{[C]:le,...xe}=Z;return xe}),z(k);return}s.has(C)||s.set(C,k),T.type==="created"&&(W(k),c.set(U=>{let Z=U[k]??{ids:[],active:null};return Z.ids.includes(C)?U:{...U,[k]:{ids:[...Z.ids,C],active:C}}}),A(C,{url:T.url??"",title:T.title??"",live:!0}),z(k),be(C));let D=r.get(C);D?.appView&&(D.botAttached=T.botAttached===!0,D.ready=T.loading!==!0,D.element.update(T),D.ready&&(ie(D),se(C))),A(C,T)}),M=(T,k)=>p[T]?.tabs?.find(C=>C.id===k),A=(T,k)=>l.set(C=>{let D=s.get(T);return{...C,[T]:{...cb,...M(D,T),...C[T],...k}}}),$=(T,k)=>{p=d.update(C=>ol(C,T,k),p)},z=T=>{let k=c.getSnapshot()[T],C=l.getSnapshot();$(T,k&&{tabs:k.ids.map(D=>({id:D,url:C[D]?.url??"",title:C[D]?.title??""})),active:k.active})},W=T=>{if(c.getSnapshot()[T]!==void 0)return;let k=p[T]?.tabs??[],C=k.map(U=>U.id),D=C.includes(p[T]?.active)?p[T].active:C.at(-1)??null;for(let U of k)s.set(U.id,T);c.set(U=>({...U,[T]:{ids:C,active:D}}));for(let U of k)A(U.id,{url:U.url??"",title:U.title??"",live:!1})},oe=()=>(g?.isConnected||(g=a.createElement("div"),g.className="bt-browser-layer",Object.assign(g.style,{position:"fixed",inset:"0",zIndex:"41",pointerEvents:"none"}),a.body.append(g)),g),ne=T=>{let k=v??uo;if(T.appView){e.views.place(T.tabId,k,b===T.tabId&&f&&!!v);return}Object.assign(T.element.style,{left:`${k.left}px`,top:`${k.top}px`,width:`${k.width}px`,height:`${k.height}px`,visibility:b===T.tabId&&f&&v?"visible":"hidden"})};async function se(T){let k=r.get(T);if(k===void 0||!k.ready||!/^https?:/i.test(k.element.getURL()))return!1;let C,D=new Promise(U=>{C=setTimeout(()=>U(""),rb)});try{let U=await Promise.race([k.element.executeJavaScript(lb),D]);return typeof U!="string"||U===""||r.get(T)!==k?!1:(A(T,{excerpt:U}),!0)}catch{return!1}finally{clearTimeout(C)}}let ie=T=>{let{element:k}=T;if(!T.ready)return;let C=k.getURL();if(C.startsWith("about:blank#"))return;T.fresh&&(k.clearHistory(),T.fresh=!1);let D=k.getTitle();A(T.tabId,{url:C,title:D,loading:k.isLoading(),canGoBack:k.canGoBack(),canGoForward:k.canGoForward(),live:!0}),z(T.botId)};async function Le(T){let k=s.get(T),C=await I({bridge:e,document:a,botId:k,tabId:T});if(x)return;let D=l.getSnapshot()[T]?.url||M(k,T)?.url,U=C.appView?void 0:await e.acquire(`bot:${k}`);if(x){U&&await e.release(U.lease).catch(()=>{});return}if(C.appView&&(await e.views.create(k,T,D??""),x)){await e.views.place(T,v??uo,!1).catch(()=>{});return}let Z=C.element;Z.dataset.sidebarBrowserFrame="webview",Object.assign(Z.style,{position:"fixed",display:"flex",border:"0",pointerEvents:"auto",background:"#fff"}),Z.dataset.btBrowser=T,C.appView||(Z.setAttribute("name",U.lease),Z.setAttribute("partition",U.partition),Z.setAttribute("allowpopups",""),Z.setAttribute("src",`about:blank#${U.lease}`));let le={botId:k,tabId:T,element:Z,lease:U?.lease,appView:C.appView,botAttached:!1,ready:!1,fresh:!C.appView,pending:C.appView?void 0:D,usedAt:Date.now()},xe=new AbortController;le.stop=()=>xe.abort();let{signal:K}=xe;if(!C.appView){let L=e.onOpenRequested(U.lease,G=>{ze(k,G)});K.addEventListener("abort",L,{once:!0})}Z.addEventListener("dom-ready",()=>{if(le.ready=!0,ie(le),le.pending){let L=le.pending;le.pending=void 0,Z.loadURL(L).catch(()=>{})}},{signal:K});for(let L of["did-navigate","did-navigate-in-page","did-start-loading","did-stop-loading","page-title-updated"])Z.addEventListener(L,()=>ie(le),{signal:K});if(Z.addEventListener("did-stop-loading",()=>{se(T)},{signal:K}),Z.addEventListener("page-favicon-updated",L=>{let G=L.favicons?.[0];typeof G=="string"&&G.startsWith("data:")&&A(T,{favicon:G})},{signal:K}),Z.addEventListener("did-start-navigation",L=>{if(L.isMainFrame){if(Rc(L.url)){Z.stop(),A(T,{loading:!1,error:Ac});return}A(T,{loading:!0,error:null})}},{signal:K}),Z.addEventListener("did-fail-load",L=>{L.isMainFrame&&L.errorCode!==-3&&A(T,{loading:!1,error:L.errorDescription||`Error ${L.errorCode}`})},{signal:K}),Z.addEventListener("render-process-gone",()=>{r.get(T)!==void 0&&(ve(T),A(T,{loading:!1,error:"The page crashed."}))},{signal:K}),r.set(T,le),C.appView||oe().append(Z),ne(le),A(T,{live:!0,loading:!!le.pending}),C.appView){let L=(await e.views.sync(k)).find(G=>G.tabId===T);if(x||r.get(T)!==le)return;L&&(le.botAttached=L.botAttached===!0,Z.update(L))}return le}let Y=new Map;function be(T){if(x)return Promise.resolve(void 0);let k=r.get(T);if(k)return Promise.resolve(k);let C=Y.get(T);return C===void 0&&(C=Le(T).catch(D=>{x||(console.warn("[Godbot] browser acquire",D),A(T,{loading:!1,error:String(D?.message??D)}))}).finally(()=>Y.delete(T)),Y.set(T,C),C.then(()=>Oe())),C}function Oe(){let T=[...r.values()].filter(k=>!k.appView&&!k.botAttached&&k.tabId!==b).sort((k,C)=>k.usedAt-C.usedAt);for(;[...r.values()].filter(k=>!k.appView).length>ob&&T.length>0;)ve(T.shift().tabId)}async function ve(T){let k=r.get(T);if(k!==void 0){if(k.appView){await e.views.place(T,v??uo,!1);return}r.delete(T),k.stop(),k.element.remove(),A(T,{live:!1,loading:!1}),await e.release(k.lease).catch(C=>console.warn("[Godbot] browser release",C))}}function ze(T,k){W(T);let C=`t${Date.now().toString(36)}-${++S}`;return s.set(C,T),c.set(D=>{let U=D[T]??{ids:[],active:null};return{...D,[T]:{ids:[...U.ids,C],active:C}}}),A(C,{url:"",title:"",live:!1}),typeof k=="string"&&k!==""&&Pe(C,k),z(T),C}async function je(T,k){let C=c.getSnapshot()[T];C===void 0||!C.ids.includes(k)||(await Y.get(k)?.catch(()=>{}),b===k&&await ke(null),r.get(k)?.appView?(await e.views.close(T,k),r.get(k)?.stop(),r.delete(k)):await ve(k),c.set(D=>{let U=D[T];if(U===void 0||!U.ids.includes(k))return D;let Z=U.ids.indexOf(k),le=U.ids.filter(L=>L!==k),xe=U.active===k?le[Math.min(Z,le.length-1)]??null:U.active,K={...D};return le.length===0?delete K[T]:K[T]={ids:le,active:xe},K}),s.delete(k),l.set(D=>{if(D[k]===void 0)return D;let{[k]:U,...Z}=D;return Z}),z(T))}function Ve(T,k){W(T);let C=c.getSnapshot()[T];C===void 0||!C.ids.includes(k)||C.active===k||(c.set(D=>({...D,[T]:{...C,active:k}})),z(T))}let ge=T=>c.getSnapshot()[T]?.active??null;async function ke(T,k=null){if(x)return;if(T!==null&&T===b&&f&&k!==null){v=k;let D=r.get(T);D&&ne(D),clearTimeout(y),y=setTimeout(()=>{for(let U of r.values())ne(U)},sb);return}b=T,k&&(v=k),f=T!==null&&k!==null;for(let D of r.values())ne(D);if(T===null)return;let C=await be(T);C===void 0||x||b!==T||r.get(T)!==C||(C.usedAt=Date.now(),ne(C))}async function Pe(T,k){if(x)return!1;let C=pb(k);if(C===null||Rc(C))return A(T,{error:C===null?"Only http and https addresses open here.":Ac}),!1;let D=await be(T);return D===void 0||x||r.get(T)!==D?!1:(A(T,{url:C,loading:!0,error:null}),z(s.get(T)),D.ready?D.element.loadURL(C).catch(()=>{}):D.pending=C,!0)}async function B(T){W(T);for(let k of c.getSnapshot()[T]?.ids??[])await Y.get(k)?.catch(()=>{}),b===k&&await ke(null),r.get(k)?.appView?(await e.views.close(T,k),r.get(k)?.stop(),r.delete(k)):await ve(k),s.delete(k),l.set(C=>{if(C[k]===void 0)return C;let{[k]:D,...U}=C;return U});c.set(k=>{if(k[T]===void 0)return k;let{[T]:C,...D}=k;return D}),$(T,void 0),m.delete(T),await e.forget?.(`bot:${T}`)?.catch(k=>console.warn("[Godbot] browser forget",k))}return{tabs:c,pages:l,holds:i,setHolds(T){i.set(T&&typeof T=="object"?T:{})},ensureTabs:W,openTab:ze,closeTab:je,activate:Ve,preview:se,show:ke,navigate:Pe,command(T,k){let C=r.get(T);C?.ready&&(k==="back"&&C.element.canGoBack()?C.element.goBack():k==="forward"&&C.element.canGoForward()?C.element.goForward():k==="reload"?C.element.reload():k==="stop"&&C.element.stop())},focus(T){r.get(T)?.element.focus()},openPages(){let T={},k=l.getSnapshot();for(let[C,D]of Object.entries(c.getSnapshot())){let U=D.active,Z=U?r.get(U):void 0,le=U?k[U]:void 0;Z?.ready&&le?.url&&(T[C]={url:le.url,title:le.title})}return T},async read(T){let k=ge(T),C=k?r.get(k):void 0;if(!C?.ready)throw new Error("This Bot has no browser page open.");let D,U=new Promise((Z,le)=>{D=setTimeout(()=>le(new Error("The page took too long to read.")),ab)});try{return await Promise.race([C.element.executeJavaScript(Ic),U])}finally{clearTimeout(D)}},noteRead(T){let k=ge(T);k&&A(k,{readAt:Date.now()})},release:ve,forget:B,retain(T){let k=new Set(T),C=new Set([...Object.keys(c.getSnapshot()),...Object.keys(p),...s.values(),...m]);for(let D of r.values())C.add(D.botId);for(let D of k)m.add(D);return Promise.all([...C].filter(D=>!k.has(D)).map(B))},dispose(){if(!x){x=!0,clearTimeout(y);for(let T of r.values())T.appView?(r.delete(T.tabId),T.stop(),e.views.place(T.tabId,v??uo,!1).catch(()=>{})):ve(T.tabId);N?.(),g?.remove()}}}}var bb=e=>new Promise(t=>setTimeout(t,e));function Oc({browsers:e,post:t,clientId:n=globalThis.crypto.randomUUID(),retryMs:a=1e3}){let o=!1,r,s="",c=new Map,l=async({id:p,botId:m})=>{let g=c.get(p);g===void 0&&(g=(async()=>{try{let b={id:p,ok:!0,page:await e.read(m)};return e.noteRead(m),b}catch(b){return{id:p,ok:!1,error:b instanceof Error?b.message:String(b)}}})(),c.set(p,g),c.size>200&&c.delete(c.keys().next().value)),await t("browser-result",await g).catch(b=>console.warn("[Godbot] browser result",b))},i=async()=>{let p=0;for(;!o;){r=new AbortController;let m=e.openPages();s=JSON.stringify(m);try{let g=await t("browser-wait",{clientId:n,open:m},r.signal);e.setHolds?.(g?.holds),p=0;let b=Array.isArray(g)?g:g?.requests;for(let v of Array.isArray(b)?b:[])l(v)}catch{if(o)return;if(r.signal.aborted)continue;p+=1,await bb(Math.min(3e4,a*2**Math.min(p,5)))}}},d=e.pages.subscribe(()=>{JSON.stringify(e.openPages())!==s&&r?.abort()});return i(),()=>{o=!0,d(),r?.abort()}}var Pc=["data-rightbar-collapsed","data-rightbar-fullscreen"];function po(e){return e.querySelector("[data-rightbar-fullscreen]")?!0:e.querySelector("[data-rightbar-collapsed]")?!1:e.querySelector("[data-rightbar-col]")!==null}function Mc(e){return e?"collapse-column":null}function Bc(e,t){return e?t?"collapse-column":"close-drawer":null}function Dc(e){let t=null;return{moved(){let n=t={};e(()=>{t===n&&(t=null)})},get pending(){return t!==null}}}var bo="bot-mention",gb=5;function mb(e){let t=e.filter(n=>n?.name);return{id:bo,order:gb,match(n,a,o){if(t.length===0)return;let r=o.read("sessionLabels")??[],s=Gr(n,t,{references:r}).find(c=>c.bot!==void 0&&c.start>=a);if(s!==void 0)return{id:bo,start:s.start,end:s.end,data:{botId:s.bot.id,label:n.slice(s.start+1,s.end)}}}}}function _c(e,t){let n,a,o=()=>{let s=t.getSnapshot().bots??[],c=JSON.stringify(s.filter(l=>l?.name).map(l=>[l.id,l.name]));c!==n&&(n=c,a?.(),a=e.register(mb(s)))};o();let r=t.subscribe(o);return()=>{r(),a?.()}}function jc({work:e,roster:t,shownSession:n,openSession:a,since:o=Date.now()}){if(typeof window<"u"&&typeof Yt()?.notify=="function")return()=>{};let r=new Set,s=()=>{let c=e.getSnapshot().approvals??[];for(let l of r)c.some(i=>i.id===l)||r.delete(l);if(!(typeof Notification!="function"||Notification.permission!=="granted"))for(let l of c){if(r.has(l.id)||(r.add(l.id),(l.at??0)<o))continue;let i=l.roomId??l.sessionId;if(document.visibilityState==="visible"&&n()===i)continue;let{byId:d,roomsById:p}=t.getSnapshot(),m=l.roomId?p[l.roomId]:void 0,g=new Notification(h("{name} is waiting for your approval",{name:d[l.botId]?.name??h("A Bot")}),{body:[m?.name,l.tool].filter(Boolean).join(" \xB7 "),tag:`godbot-approval-${l.id}`});g.onclick=()=>{window.focus(),a(l.roomId??l.botId),g.close()}}};return s(),e.subscribe(s)}function zc({list:e,open:t,refresh:n,current:a,begin:o,done:r}){let s=()=>{};return c=>{s(),s=()=>{};let l=()=>e.getSnapshot().byId?.[c]!==void 0;if(l()){t(c);return}let i=a?.();o?.(c);let d=!0,p=()=>{d&&(d=!1,s=()=>{},r?.(c))},m=e.subscribe(()=>{if(a?.()!==i){m(),p();return}l()&&(m(),p(),t(c))});s=()=>{m(),p()},n?.()}}function $c(e,t){let n=Math.min(Math.max(t,0),8);return Math.min(e*2**n,Math.max(e,5e3))}function Uc(e,t){return Object.values(e?.bots??{}).some(n=>n?.waitingFor==="user-idle")||Object.values(t?.bots??{}).some(n=>n?.level==="foreground")}var qc=["pointermove","pointerdown","keydown","wheel","touchstart"],Fc=["animationstart","animationcancel","animationend"],fb=e=>e?.effect?.getTiming?.().iterations===1/0,hb=e=>{let t=e??null;for(;t?.ownerSVGElement;)t=t.ownerSVGElement;return t};function Wc({doc:e=document,win:t=window,restMs:n=3e4,now:a=()=>Date.now()}={}){if(typeof e?.getAnimations!="function")return()=>{};let o=new Map,r=new Set,s=new Map,c=new WeakMap,l=a(),i=e.hidden===!0,d=0,p=!1,m=!1,g=A=>!i&&c.get(o.get(A))!==!1,b=()=>{for(let A of o.keys())g(A)?r.delete(A)&&A.playState==="paused"&&A.play():A.playState==="running"&&(A.pause(),r.add(A))},v=typeof t.IntersectionObserver=="function"?new t.IntersectionObserver(A=>{for(let $ of A)c.set($.target,$.isIntersecting);b()}):null,f=A=>{let $=s.get(A)??0;s.set(A,$+1),$===0&&v?.observe(A)},y=A=>{let $=(s.get(A)??1)-1;if($>0){s.set(A,$);return}s.delete(A),c.delete(A),v?.unobserve(A)},x=()=>{if(p=!1,m)return;let A=new Set(e.getAnimations().filter(fb));for(let[$,z]of o)A.has($)||(o.delete($),r.delete($)&&$.playState==="paused"&&$.play(),z&&y(z));for(let $ of A){if(o.has($))continue;let z=hb($.effect?.target);o.set($,z),z&&f(z)}b()},S=()=>{p||(p=!0,Promise.resolve().then(x))},I=()=>{d=0;let A=l+n-a();if(A>0){d=t.setTimeout(I,A);return}i=!0,x()},N=()=>{l=a(),d||(d=t.setTimeout(I,n)),i&&e.hidden!==!0&&(i=!1,x())},M=()=>{e.hidden===!0?(i=!0,x()):N()};for(let A of qc)t.addEventListener(A,N,{capture:!0,passive:!0});t.addEventListener("focus",N),e.addEventListener("visibilitychange",M);for(let A of Fc)e.addEventListener(A,S,!0);return d=t.setTimeout(I,n),x(),()=>{m=!0;for(let A of qc)t.removeEventListener(A,N,{capture:!0});t.removeEventListener("focus",N),e.removeEventListener("visibilitychange",M);for(let A of Fc)e.removeEventListener(A,S,!0);d&&t.clearTimeout(d),v?.disconnect();for(let A of r)A.playState==="paused"&&A.play();r.clear(),o.clear(),s.clear()}}function Gc(e,t,n){return n!==void 0&&e.byId[n]===void 0?n:t!==void 0&&e.byId[t]?.blank===!0?t:void 0}function Vc(e,t,n){let a=e.get(t);if(a!==void 0)return a;let r=Promise.resolve().then(n).finally(()=>{e.get(t)===r&&e.delete(t)});return e.set(t,r),r}var Ze=Re(Me(),1);var vb=e=>e.replace(/\r\n?/gu,`
`).split(`
`).map(t=>`> ${t}`).join(`
`),Hc=(e,t)=>t.trim()?`${e}

${t.trim()}`:e,yb=(e,t)=>vb(Hc(e,t)),wb=e=>e.key==="Enter"&&!e.shiftKey&&!e.isComposing&&e.keyCode!==229?e.ctrlKey||e.metaKey?"send":"add":null;function xb(e,t,n){return e.insertQuote(Hc(t,n))}function Kc({sessionId:e,dismiss:t,readText:n,clearSelection:a,inputActions:o,useSession:r,useRoster:s,actions:c,t:l}){let i=r(Y=>!Y.removed&&(Y.subagent===null||Y.subagent.address.mode==="continuable"&&Y.subagent.parentAvailable===!0)),d=s(Y=>Y.byId[e]!==void 0||Y.roomsById[e]!==void 0),[p,m]=(0,Ze.useState)(!1),[g,b]=(0,Ze.useState)(null),[v,f]=(0,Ze.useState)(""),[y,x]=(0,Ze.useState)(!1),[S,I]=(0,Ze.useState)(!1),N=(0,Ze.useRef)(null),M=(0,Ze.useRef)(!1),A=(0,Ze.useRef)(null);if((0,Ze.useEffect)(()=>{i||t()},[i,t]),(0,Ze.useEffect)(()=>{!d||!i||!p||(N.current?.focus(),typeof window<"u"&&window.dispatchEvent(new Event("resize")))},[d,i,p]),(0,Ze.useEffect)(()=>()=>clearTimeout(A.current),[]),!i)return null;let $=()=>{a(),I(!0),clearTimeout(A.current),A.current=setTimeout(t,Zn()?0:160)},z=()=>{a(),t()},W=()=>g??n(),oe=()=>{let Y=n();if(Y===null){t();return}o.insertQuote(Y)&&z()},ne=()=>{let Y=n();if(Y===null){t();return}b(Y),m(!0)},se=()=>{let Y=W();if(Y===null){$();return}S||xb(o,Y,v)&&$()},ie=async()=>{let Y=W();if(Y===null){$();return}if(!(M.current||S)){M.current=!0,x(!0);try{await c.send(e,yb(Y,v)),$()}catch(be){c.reportError(be,"text-annotation"),x(!1),M.current=!1,N.current?.focus()}}},Le=Y=>{if(Y.key==="Escape"){Y.preventDefault(),Y.stopPropagation(),$();return}let be=wb(Y);be!==null&&(Y.preventDefault(),Y.stopPropagation(),be==="add"?se():ie())};return d?p?(0,Ze.createElement)("section",{className:"bt-annotation","aria-label":h("Annotate quote"),"data-leaving":S||void 0,onPointerDown:Y=>Y.stopPropagation()},(0,Ze.createElement)("label",{className:"bt-annotation-label",htmlFor:"bt-annotation-field"},h("Annotation")),(0,Ze.createElement)("blockquote",{className:"bt-annotation-quote"},W()),(0,Ze.createElement)("textarea",{id:"bt-annotation-field",ref:N,value:v,rows:3,placeholder:h("Add an annotation\u2026"),"aria-label":h("Annotation"),disabled:y||S,onChange:Y=>f(Y.target.value),onKeyDown:Le}),(0,Ze.createElement)("div",{className:"bt-annotation-actions"},(0,Ze.createElement)("button",{type:"button",className:"bt-annotation-add",disabled:y||S,onClick:se,title:h("Add quote and annotation to the composer \xB7 Enter")},h("Add")),(0,Ze.createElement)("button",{type:"button",className:"bt-annotation-send",disabled:y||S,onClick:()=>{ie()},title:h("Send quote and annotation \xB7 Ctrl+Enter")},y?h("Sending\u2026"):h("Send")))):(0,Ze.createElement)("div",{className:"bt-selection-actions"},(0,Ze.createElement)("button",{type:"button",className:"bt-selection-action","aria-label":l("quote.add"),onPointerDown:Y=>Y.preventDefault(),onClick:oe},l("quote.add")),(0,Ze.createElement)("button",{type:"button",className:"bt-selection-action bt-quote-annotate","aria-label":h("Annotate"),onPointerDown:Y=>Y.preventDefault(),onClick:ne},h("Annotate"))):(0,Ze.createElement)("button",{type:"button",className:"bt-quote-plain","aria-label":l("quote.add"),onPointerDown:Y=>Y.preventDefault(),onClick:oe},l("quote.add"))}var Jc=`
.bt-selection-actions{display:inline-flex;align-items:stretch;overflow:hidden;border-radius:10px;background:var(--dsw-alias-button-floating-fill,var(--bt-card));border:1px solid var(--bt-line-2);box-shadow:var(--dsw-elevation-panel,var(--bt-glass-shadow));animation:bt-annotation-in ${On.duration}ms ${On.easing},bt-annotation-veil .12s ease-out}
.bt-selection-action{display:inline-flex;align-items:center;gap:5px;height:30px;border:0;border-radius:0;margin:0;padding:0 12px;background:transparent;color:var(--dsw-alias-label-primary,var(--bt-ink));font:500 13px/18px var(--bt-font);cursor:pointer;white-space:nowrap;touch-action:manipulation;transition:background-color .12s ease}
.bt-selection-action+.bt-selection-action{border-left:1px solid var(--bt-line)}
.bt-selection-action:focus-visible,.bt-selection-action:hover{background:var(--dsw-alias-button-floating-hover,var(--bt-hover));outline:none}
.bt-quote-plain{corner-shape:round;background:var(--dsw-alias-button-floating-fill,var(--bt-card));--dsw-elevation-stroke-color:var(--dsw-alias-border-l3);box-shadow:var(--dsw-elevation-panel,var(--bt-glass-shadow));color:var(--dsw-alias-label-primary,var(--bt-ink));font:var(--dsw-font-xs-13,13px var(--bt-font));cursor:pointer;border:none;border-radius:999px;padding:5px 10px}
.bt-quote-plain:focus-visible,.bt-quote-plain:hover{background:var(--dsw-alias-button-floating-hover,var(--bt-hover))}
.bt-annotation{display:flex;flex-direction:column;gap:8px;width:min(360px,calc(100vw - 32px));box-sizing:border-box;padding:12px;background:var(--bt-card);border:.5px solid var(--bt-line-2);border-radius:12px;box-shadow:var(--bt-glass-shadow);color:var(--bt-ink);font:13px/18px var(--bt-font);animation:bt-annotation-in ${On.duration}ms ${On.easing},bt-annotation-veil .14s ease-out}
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
`;var Yc=`body[data-gb-conversation] {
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
`;var Qc=`/* Unified page & view loading transition styles.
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
`;var Nb="godbotDraftAttachments";function Xc(e){let t=new Map,n=a=>{let o=t.get(a);if(o!==void 0){t.delete(a);try{o.release()}catch{}}};return{sync(a,o){if(!(typeof a!="string"||a===""))if(o>0){if(t.has(a)||typeof e?.retain!="function")return;try{let r=e.retain(a,{source:Nb});Promise.resolve(r?.ready).catch(()=>n(a)),t.set(a,r)}catch{}}else n(a)},prune(a){if(a?.phase!=="ready"||!Array.isArray(a.ids))return;let o=new Set(a.ids);for(let r of[...t.keys()])o.has(r)||n(r)},held:()=>[...t.keys()],dispose(){for(let a of[...t.keys()])n(a)}}}var Zc=["sessions","uiWorkspace","uiConversation","slots","theme","layout"],va=[[as,"shell"],[vi,"sidebar"],[Ts+qs+Ni,"secrets"],[cl,"learning"],[Os+Es+wi+zs+Ds+_s+xc+Ti+Bs+xi+js,"models"],[Si,"usage"],[Ji,"schedules"],[si,"feedback"],[ii,"about"],[Qi+Zi,"members"],[Xi,"tasks"],[bc,"paste"],[Cc,"opening"],[Ci,"im"],[ds,"goal"],[Pi,"bot-goal"],[Js,"user-messages"],[Ns,"widgets"],[cs,"changes"],[fs,"handoff"],[Ai,"copy-id"],[Fi,"side"],[nl,"browser"],[Qc,"loading-transition"]],ed=[[rs,"conversation"],[Yc,"conversation-layout"],[Ri,"session-menu"],[Gi,"turn-errors"],[pl,"queue"],[Jc,"text-annotation"]];function td(){let e=[...va,...ed].map(([t,n])=>Dt(t,n));return()=>{for(let t of e)t()}}function nd(e,t){t.manageLocale!==!1&&e.effect(()=>Fn(e.get("locale")),"godbot: interface copy"),es();let n=At.prefs,a=Zr(),o=st({...Rn,prefs:a}),r=un(At.unread),s=un(At.reactions),c=un(At.seen),l=c.read(),i=st({details:null,view:"details",renaming:!1,tab:null,side:null,newChat:null,exchange:null,menu:null,voice:null,palette:null,quote:null,paste:{},pendingOpen:null,settings:null,memory:null,toast:null,signIn:null,renameAgent:null,unread:r.read(),reactions:s.read(),visits:{},panelYield:!1,leftDrawer:!1,bootFailed:!1,goalCompose:null,goalOpen:null}),d=os(),p=st(d.pref),m=st({viewport:typeof window>"u"?0:window.innerWidth,sidebarWidth:d.width,collapsedWidth:0,collapsed:!1}),g=st({mode:"bot",plain:!1}),b=st(!1),v=null,f=new Set;try{f=new Set(JSON.parse(localStorage.getItem(At.agentSessions)??"[]"))}catch{f=new Set}let y=new Map,x=new Map,S=new Map,I=u=>Or(o.getSnapshot(),f,u)||y.has(u),N=u=>o.getSnapshot().agentOf[u]??y.get(u),M=e.get("workspaces"),A=u=>(M?.list?.getSnapshot()?.items??[]).find(E=>E.sessionIds?.includes(u))?.workspaceId,$=null,z=u=>g.set(w=>w.plain===u?w:{...w,plain:u}),W=()=>i.set(u=>u.details||u.renaming?{...u,details:null,view:"details",renaming:!1,tab:null}:u),oe=u=>o.getSnapshot().byId?.[u]?.id??o.getSnapshot().roomsById?.[u]?.id??u,ne=u=>{l=c.update(w=>sl(w,u.map(oe),Date.now()),l)};e.effect(()=>{let u=()=>ne(Object.keys(i.getSnapshot().visits??{}));return window.addEventListener("pagehide",u),()=>window.removeEventListener("pagehide",u)},"godbot: remember visits on page hide"),e.effect(()=>{let u=w=>{w.storageArea===localStorage&&((w.key===null||w.key===r.key)&&i.set(E=>({...E,unread:r.read(E.unread)})),(w.key===null||w.key===s.key)&&i.set(E=>({...E,reactions:s.read(E.reactions)})),(w.key===null||w.key===c.key)&&(l=c.read(l)))};return window.addEventListener("storage",u),()=>window.removeEventListener("storage",u)},"godbot: follow other windows");let se=st({}),ie=st({bots:{},approvals:[]}),Le="",Y,be=st({}),Oe=st({}),ve="{}",ze=st({}),je=st({}),Ve=st({}),ge="{}",ke=st({}),Pe,B=u=>{let w=JSON.stringify(u);if(w===Pe)return;let E=Pe===void 0;Pe=w,ke.set(P=>Object.fromEntries(Object.entries(u).map(([V,J])=>[V,P[V]?.at===J.at?P[V]:{...J,seen:E?0:Date.now()}])))},T=(u,w)=>{let E=r.update(P=>rl(P,u,w),i.getSnapshot().unread);i.set(P=>JSON.stringify(P.unread)===JSON.stringify(E)?P:{...P,unread:E})},k=new Set,C=0,D=0,U=()=>Object.values(e.sessions.list.getSnapshot().byId??{}).find(u=>(u?.retainedBy?.mainView??0)>0)?.id,Z=new Map,le=[["partsRunning",{}],["agentRoutes",{}],["botGoalWaits",{}],["nativeTerminals",null],["newSessions",{}],["emptyParts",{}],["partTitles",{}],["partActivity",{}],["secretStore",{}],["secrets",[]],["connectors",[]],["capabilityStatuses",{}],["phone",null],["learning",{}],["learningSettled",{}],["btwCards",{}],["sideChats",{}],["imStatus",{}],["imVia",{}]],xe=u=>{for(let[w,E]of le)Z.set(w,JSON.stringify(u?.[w]??E))},K=async()=>{let u=++C,w=o.getSnapshot(),E=await Se("state",{since:w.revision,models:w.modelsKey??"",live:Y,locale:Wn(),sessionOrder:!0,chatSessionId:U(),agentRouting:!0});if(u<D)return;D=u;let P=Y;if(E.liveKey!==void 0&&(Y=E.liveKey),E.activity!==void 0){let Q=JSON.stringify(E.activity);Q!==ge&&(ge=Q,se.set(E.activity))}if(E.work!==void 0){let Q=JSON.stringify(E.work);Q!==Le&&(Le=Q,ie.set(E.work))}if(E.computerLive!==void 0){let Q=JSON.stringify(E.computerLive);Q!==ve&&(ve=Q,Oe.set(E.computerLive))}E.memoryNews!==void 0&&B(E.memoryNews);let V=o.getSnapshot(),J={};for(let[Q,Ee]of le){if(E[Q]===void 0)continue;let Ie=JSON.stringify(E[Q]),Ne=Z.get(Q)??JSON.stringify(V[Q]??Ee);Ie!==Ne&&(Z.set(Q,Ie),J[Q]=E[Q])}if(E.readOnly!==void 0&&(E.readOnly??null)!==(V.readOnly??null)&&(J.readOnly=E.readOnly,i.set(Q=>Q.sectionView?{...Q,sectionView:void 0}:Q)),Object.keys(J).length>0&&V.ready&&o.set({...V,...J}),E.unchanged||E.revision===V.revision&&E.modelsKey===V.modelsKey)return E.liveKey!==void 0&&E.liveKey!==P;Object.keys(l).length===0&&ne([...E.bots,...E.rooms].map(Q=>Q.id));let te=Lr(E);xe(te),o.set(te);try{let Q=(E.agents??[]).flatMap(Ee=>Ee.sessions??[]);localStorage.setItem(At.agentSessions,JSON.stringify(Q)),f=new Set(Q)}catch{}let ue=e.sessions.list.getSnapshot().byId??{};for(let Q of y.keys())(o.getSnapshot().agentOf[Q]!==void 0||ue[Q]===void 0)&&y.delete(Q);for(let[Q,Ee]of x)(ue[Ee]!==void 0||o.getSnapshot().agentOf[Ee]!==Q)&&x.delete(Q);for(let Q of[...E.bots.map(Bt),...E.rooms.map(Ee=>Ee.sessionId??Ee.id)])k.has(Q)||(k.add(Q),Promise.resolve(e.sessions.refreshProjections?.(Q)).catch(Gt("refresh projections")));return!0},L=()=>{};e.effect(()=>{let u=e.get("connection"),w=typeof u?.feed?.subscribe=="function"?u.feed:null,E=typeof u?.state?.getSnapshot=="function"?u.state:null,P=()=>E?.getSnapshot?.()==="disconnected",V=()=>w!==null&&E?.getSnapshot?.()==="connected",J=!1,te=!1,ue=!1,Q,Ee=0,Ie=0,Ne=()=>{clearTimeout(Q),Q=void 0,!J&&(Q=setTimeout(Ye,document.hidden?3e4:1e4))},Ye=async()=>{if(clearTimeout(Q),Q=void 0,te||J)return;te=!0,ue=!1;let lt=!1;try{Ie=await K()?0:Ie+1,Ee=0,i.set(pt=>pt.bootFailed?{...pt,bootFailed:!1}:pt)}catch(pt){lt=!0,J||(console.warn("[Godbot] state",pt),pt?.code==="HTTP_404"&&(Ee+=1,Ee>=10&&!o.getSnapshot().ready&&i.set(Lt=>Lt.bootFailed?Lt:{...Lt,bootFailed:!0})))}finally{te=!1}if(!J){if(ue){Q=setTimeout(Ye,0);return}if(w){(P()||lt&&!o.getSnapshot().ready)&&Ne();return}Q=setTimeout(Ye,$c(document.hidden?1e4:1500,Ie))}},ht=(lt=!1)=>{!lt&&document.hidden||(Ie=0,te?ue=!0:Ye())},Ct=()=>{document.hidden||V()||ht(!1)},vt=V(),Tt=w?.subscribe(["revision","live","hello"],(lt,pt)=>{pt==="hello"&&!vt&&(vt=!0,o.getSnapshot().ready||te)||ht(!0)}),mt=E?.subscribe?.(()=>{J||(P()?!te&&Q===void 0&&Ne():(clearTimeout(Q),Q=void 0))});return L=()=>ht(!0),document.addEventListener("visibilitychange",Ct),Ye(),()=>{J=!0,L=()=>{},clearTimeout(Q),Tt?.(),mt?.(),document.removeEventListener("visibilitychange",Ct)}},"godbot: roster poll");let G=st({available:!1,phase:"idle"}),qe=u=>{let w=G.getSnapshot(),E=w.restart?.boot;if(E&&u.restart?.boot&&E!==u.restart.boot&&(w.canRestartDsh||w.restart.phase)){window.location.reload();return}G.set(P=>({...u,phase:u.phase==="installed"&&Ko(u.current,u.installed)?"updated":u.phase,app:P.app,ownApp:P.ownApp,restartError:P.restartError,restartSubmitting:P.restartSubmitting}))},$e=()=>{};e.effect(()=>{let u=e.get("connection"),w=typeof u?.feed?.subscribe=="function"?u.feed:null,E=typeof u?.state?.getSnapshot=="function"?u.state:null,P=()=>E?.getSnapshot?.()==="disconnected",V=()=>w!==null&&E?.getSnapshot?.()==="connected",J=new AbortController,te=!1,ue=!1,Q,Ee=0,Ie=async()=>{if(clearTimeout(Q),Q=void 0,!J.signal.aborted){if(te){ue=!0;return}te=!0,ue=!1;try{let Tt=AbortSignal.any([J.signal,AbortSignal.timeout(3e4)]),mt=await Se("update-check",{fresh:!1},Tt,{quiet:!0}).catch(()=>null);mt&&(Ne=Date.now()),!J.signal.aborted&&!ue&&(mt?(qe(mt),Ee=mt.restart?.phase==="restarting"?Ee||Date.now()+6e4:0):G.getSnapshot().restart?.phase==="restarting"&&(Ee||=Date.now()+6e4,Date.now()>Ee&&!G.getSnapshot().restartError&&G.set(lt=>({...lt,restartError:h(lt.source==="archive"?"Godbot did not reconnect. Restart its service, then reload this page.":"DSH did not reconnect. Restart it from the terminal, then reload this page.")}))))}finally{if(te=!1,!J.signal.aborted)if(ue)Q=setTimeout(Ie,0);else{let{phase:Tt,checking:mt,dsh:lt,restart:pt,canRestartDsh:Lt}=G.getSnapshot(),xn=mt||lt?.checking||Tt==="installing"||Tt==="downloading"||lt?.phase==="installing";if(w)pt?.phase?Q=setTimeout(Ie,1e3):xn?Q=setTimeout(Ie,5e3):P()&&(Q=setTimeout(Ie,document.hidden?6e4:3e4));else{let Yu=pt?.phase?1e3:document.hidden?6e4:Lt||xn?2e3:15e3;Q=setTimeout(Ie,Yu)}}}}},Ne=0,Ye=()=>{document.hidden||!V()&&Date.now()-Ne>6e4&&Ie()},ht=V(),Ct=w?.subscribe(["update","hello","live"],(Tt,mt)=>{if(mt==="hello"&&!ht){ht=!0;return}if(mt==="live"){let{canRestartDsh:lt,restart:pt}=G.getSnapshot();if(!lt||pt?.phase)return}Ie()}),vt=E?.subscribe?.(()=>{if(!J.signal.aborted)if(P())!te&&Q===void 0&&(Q=setTimeout(Ie,document.hidden?6e4:3e4));else{let{phase:Tt,checking:mt,dsh:lt,restart:pt}=G.getSnapshot(),Lt=mt||lt?.checking||Tt==="installing"||Tt==="downloading"||lt?.phase==="installing";!pt?.phase&&!Lt&&(clearTimeout(Q),Q=void 0)}});return $e=Ie,document.addEventListener("visibilitychange",Ye),window.addEventListener("online",Ye),Ie(),()=>{J.abort(),clearTimeout(Q),$e=()=>{},Ct?.(),vt?.(),document.removeEventListener("visibilitychange",Ye),window.removeEventListener("online",Ye)}},"godbot: update check");let Fe=window.dshDesktop?.protocolVersion===1?window.dshDesktop.updates??null:null;Fe?.status&&Fe.subscribe&&e.effect(()=>{let u=!1,w=P=>{!u&&P&&G.set(V=>({...V,app:P}))};Fe.status().then(w,()=>{});let E=Fe.subscribe(w);return()=>{u=!0,E?.()}},"godbot: app update status");let he=globalThis.godbotApp?.updates??null;he?.state&&he.subscribe&&e.effect(()=>{let u=!1,w=P=>{!u&&P&&G.set(V=>({...V,ownApp:P}))};he.state().then(w,()=>{});let E=he.subscribe(w);return()=>{u=!0,E?.()}},"godbot: own app update state");let Be=(window.dshDesktop?.protocolVersion===1?window.dshDesktop.browser:Yt()?.browser)??null,He=Be?Lc({bridge:Be,createSource:st}):null;He&&e.effect(()=>{let u=null,w=()=>{let P=o.getSnapshot();if(!P.ready)return;let V=P.browser===!0;V&&!u&&(u=Oc({browsers:He,post:Se})),!V&&u&&(u(),u=null),He.retain(P.bots.map(J=>J.id)),i.set(J=>J.details&&J.view==="browser"&&(!V||!P.byId[J.details])?{...J,view:"details"}:J)};w();let E=o.subscribe(w);return()=>{E(),u?.(),He.dispose()}},"godbot: Bot browsers");let tn=Xc(e.sessions);e.effect(()=>{let u=e.sessions.list.subscribe(()=>tn.prune(e.sessions.list.getSnapshot()));return()=>{u(),tn.dispose()}},"godbot: draft attachments"),e.effect(()=>()=>{Ar.clear()},"godbot: character markup"),e.effect(()=>Wc(),"godbot: motion rest");let Co=()=>{let u=Qt("","mentions"),w="",E=()=>{let J=o.getSnapshot().bots.map(te=>{let ue=`.bt-bubble a[href="${Vr}${te.id}"]`,Q=/\s/.test(te.name)?"":`:is([class*="_userRow"],.bt-uhost) [data-ref-chip="file"][title="@${te.name.replace(/["\\]/g,"\\$&")}" i]`,Ee=An(te),Ie=Q?`${ue}::before,${Q}::before`:`${ue}::before`,Ne=Ee.image?`${Ie}{background:center/cover url("${Ee.image}");-webkit-mask:none;mask:none;border-radius:50%}`:`${Ie}{background:${Er(Ee.color)};-webkit-mask-image:${Do(Ee.shape)};mask-image:${Do(Ee.shape)}}`,Ye=Q?`${Q}{color:inherit;font-weight:600}${Q}>svg{display:none}${Q}::before{content:"";display:inline-block;flex:none;width:16px;height:16px;margin-right:3px;vertical-align:-3px;-webkit-mask:${_o} center/contain no-repeat;mask:${_o} center/contain no-repeat}`:"";return`${ue}{color:${Tr(Ee.color)}}${Ye}${Ne}`}).join(`
`);J!==w&&(u.textContent=w=J)};E();let P=o.subscribe(E),V=Ln.subscribe(E);return()=>{P(),V(),u.remove()}},To=()=>{let u=Qt("","theme"),w="",E=null,P=null,V=Cl(document,()=>P===null?{}:Nl(document,P)),J=e.on("theme/change",()=>V.apply()),te=typeof MutationObserver=="function"?new MutationObserver(()=>V.apply()):null;te!==null&&(te.observe(document.body,{attributes:!0,attributeFilter:["style","data-ds-dark-theme"]}),te.observe(document.documentElement,{attributes:!0,attributeFilter:["style","class"]}),te.observe(document.head,{childList:!0,subtree:!0,characterData:!0}));let ue=()=>{let Ie=o.getSnapshot(),Ne=Ie.ready?Ie.prefs??{}:a,Ye=Qn(),ht=Ye[Ne.theme]?Ne.theme:"deepseek",Ct=Bo(Ne.accent)?Ne.accent:void 0,vt=Ne.motion==="quiet"||Ne.motion==="lively"?Ne.motion:"normal",Tt=qr(Ne),mt=Uo(Ne),lt=Fr(Ne),pt=Wr(Ne);document.body.dataset.btMotion=vt,document.body.dataset.btLayout=Tt,document.body.dataset.btEffects=mt,document.body.style.setProperty("--bt-msg-w",String(lt/100)),document.body.style.setProperty("--bt-flat-w",String(pt/100));let Lt=`${ht}|${Ct??""}|${vt}|${Tt}|${mt}|${lt}|${pt}|${Ln.getSnapshot()}`;if(Lt===w)return;w=Lt,u.textContent=$o(Ye[ht],Ct),P=Ye[ht],V.apply();let xn=E;if(E=e.theme.overrideTokens("dsh-godbot",zr(Ye[ht])),typeof xn=="function"&&xn(),Ie.ready)try{localStorage.setItem(n,JSON.stringify({theme:Ne.theme,accent:Ne.accent,motion:Ne.motion,layout:Ne.layout,effects:Ne.effects,width:Ne.width,flatWidth:Ne.flatWidth,thinking:Ne.thinking,defaultBotModel:Ne.defaultBotModel,enterToSend:Ne.enterToSend}))}catch{}};ue();let Q=o.subscribe(ue),Ee=Ln.subscribe(ue);return()=>{Q(),Ee(),J(),te?.disconnect(),V.clear();try{typeof E=="function"&&E()}finally{delete document.body.dataset.btMotion,delete document.body.dataset.btLayout,delete document.body.dataset.btEffects,document.body.style.removeProperty("--bt-msg-w"),document.body.style.removeProperty("--bt-flat-w"),u.remove()}}};e.effect(()=>{let u={registerShape:$r,registerTheme:Ur,themes:()=>Object.keys(Qn()),shapes:()=>Object.keys(Ir)},w=Array.isArray(window.godbotQueue)?window.godbotQueue:[];window.godbot=u,window.godbotQueue={push:E=>{try{E(u)}catch(P){console.warn("[Godbot] registration",P),Nr("registration",P)}}};for(let E of w)window.godbotQueue.push(E);return()=>{window.godbot===u&&delete window.godbot,delete window.godbotQueue}},"godbot: registry"),e.inject(["shortcuts"],u=>{u.effect(()=>di(u.shortcuts),"godbot: settings shortcut")});let nn;e.inject(["sidebarRight"],u=>{nn=w=>u.sidebarRight.openResource(`dsh-resource://changes-review/session/${encodeURIComponent(w.sessionId)}/${w.seq}/${w.turn}`),u.effect(()=>()=>{nn=void 0},"godbot: change review opener")});let Nt,on=0;e.effect(()=>()=>{on+=1,clearInterval(Nt)},"godbot: change review timer");let Un=(u,w=60)=>{ee.openSession(u.sessionId);let E=w,P=setInterval(()=>{if(U()===u.sessionId)try{nn(u),clearInterval(P);return}catch{}(E-=1)<=0&&(clearInterval(P),ee.notice(h("This window cannot open the change review")))},100);Nt=P},kt=u=>u.then(async w=>(await K().catch(()=>{}),w)),q=u=>{let w=o.getSnapshot(),E=w.byId[u];if(E!==void 0)return Bt(E);let P=w.roomsById[u];return P===void 0?u:P.sessionId??P.id},ye=u=>{let w=[...o.getSnapshot().agentsById[u]?.sessions??[]];for(let[E,P]of y)P===u&&!w.includes(E)&&w.push(E);return w},et=(u,w)=>ye(u).sort((E,P)=>(w.byId[P]?.updatedAt??0)-(w.byId[E]?.updatedAt??0))[0],rt=u=>{let w=o.getSnapshot();return w.byId[u]!==void 0?w.byId[u]:w.roomsById[u]!==void 0?w.roomsById[u]:Object.values(w.byId).find(E=>Bt(E)===u)??Object.values(w.roomsById).find(E=>(E.sessionId??E.id)===u)},nt=kc(i,{onSlow:()=>{Promise.resolve(e.sessions.refresh?.()).catch(Gt("refresh sessions"))}});e.effect(()=>()=>nt.end(),"Godbot opening timer");let Rt=u=>{let w=rt(u);nt.begin({target:u,id:w?.id??u,name:w?.name??""})},gt=()=>{nt.end()},St=zc({list:e.sessions.list,refresh:()=>Promise.resolve(e.sessions.refresh?.()).catch(Gt("refresh sessions")),open:u=>{t.active()&&($=u,e.uiWorkspace.openSession(u))},current:U,begin:Rt,done:gt}),Mt=t.sessionSelection({current:U,waitMs:ha,onEmpty:u=>{if(!t.active())return;let w=o.getSnapshot(),E=u===void 0?void 0:rt(u),P=E===void 0?void 0:w.byId[E.id];if(P!==void 0){ee.landOn(P.id,{botId:P.id,sessionId:u}).catch(Gt("recover empty Bot view"));return}let V=E?.id??w.mainBotId;V&&ee.landOn(V).catch(Gt("recover empty Bot view"))}});e.effect(()=>()=>Mt.dispose(),"Godbot session selection");let Fa=700,_u=3e3,ju=15*6e4,wn=new Map,zu=(u,w)=>{wn.get(u)?.stop();let E=Date.now(),P=`new-session:${u}`;nt.begin({target:P,id:u,name:o.getSnapshot().byId[u]?.name??"",note:"new-session"});let V=!1,J,te=()=>{},ue=()=>{V||(V=!0,te(),clearTimeout(J),wn.get(u)?.stop===ue&&wn.delete(u),i.getSnapshot().pendingOpen?.target===P&&nt.end())},Q=()=>{if(V)return;let Ie=o.getSnapshot(),Ne=Ie.byId[u],Ye=U(),ht=Ye!==void 0&&(Ie.byId[Ye]!==void 0?Ie.byId[Ye].id!==u:Ie.roomsById[Ye]!==void 0||Ie.agentOf[Ye]!==void 0);if(Ne===void 0||ht)return ue();let Ct=Bt(Ne);if(Ct!==w){ue(),Ye!==Ct&&ee.openSession(u);return}let vt=Date.now()-E;(Ie.newSessions?.[u]!=="opening"&&vt>_u||vt>ju)&&(ue(),U()===void 0&&ee.landOn(u).catch(Gt("recover Bot view")))},Ee=()=>{V||K().catch(()=>{}).finally(()=>{Q(),V||(J=setTimeout(Ee,Fa))})};return wn.set(u,{stop:ue}),te=o.subscribe(Q),J=setTimeout(Ee,Fa),{stop:ue}},Wa=u=>{let w=i.getSnapshot();if(w.details===null)return!1;let E=m.getSnapshot();return Pn({viewport:E.viewport,sidebarWidth:E.sidebarWidth,pref:p.getSnapshot(),drawer:w.leftDrawer,panel:{view:u??w.view,yielded:w.panelYield===!0}}).panel==="folded"},Eo=u=>u.panelYield===!0||Wa("browser"),Ga=()=>{let u=o.getSnapshot();if(!t.active()||!u.ready||!u.mainBotId)return;let w=U(),E=t.home(u,w);E&&E!==w&&ee.openSession(E),t.openInitialSettings(ee)},Va=()=>{if(o.getSnapshot().ready)Ga();else{let u=o.subscribe(()=>{o.getSnapshot().ready&&(u(),Ga())})}},ee={godbot:t,refreshRoster:()=>L(),async readModelList(u,w){if(u){let J=await Se("local-agent-models",{route:u,fresh:!0},void 0,{quiet:!0});if(!w())return;let te=o.getSnapshot().models.find(ue=>ue.provider===u)?.providerName??u;return L(),{models:J.map(ue=>({...ue,ref:`${u}/${ue.id}`,provider:u,providerName:te,input:ue.input??ue.inputModalities}))}}let E=await Se("models",{includeModels:!0},void 0,{quiet:!0});if(!w())return;if(Array.isArray(E?.models))return L(),E;await K();let{models:P,defaultModel:V}=o.getSnapshot();return{models:P,defaultModel:V}},holdDraftAttachments:(u,w)=>tn.sync(u,w),...jr({call:Se,after:kt,partFor:q,roster:o,ui:i,live:be,cards:ze,heldCards:je,turnClock:Ve,panelFolded:Wa,locationRoute:t.locationRoute}),openPart:(u,w)=>{let E=o.getSnapshot().byId[u],P=(E===void 0?void 0:ls(E,w)?.head)??w;return Mt.open(P,St,()=>kt(Se("bot-open-part",{botId:u,sessionId:P})))},newPart:async u=>{let w=zu(u,q(u));try{let E=await kt(Se("bot-new-part",{botId:u}));return E!==!0&&w.stop(),E}catch(E){throw w.stop(),E}},openChanges:async u=>{if(u===null||typeof u!="object"||typeof u.sessionId!="string"||!Number.isInteger(u.seq)||!Number.isInteger(u.turn))return;let w=++on;clearInterval(Nt);let E=!1;try{E=await Se("changes-check",{sessionId:u.sessionId,seq:u.seq})===!0}catch{E=!1}if(w!==on)return;if(!E){ee.notice(h("These changes are no longer available"));return}let P=e.get("workspaceReview");if(P!==void 0){P.set(u);return}if(nn===void 0){ee.notice(h("This window cannot open the change review"));return}Un(u)},learningAnswer:(u,w)=>kt(Se("learning-answer",{id:u,approve:w})),isAgentSession:u=>I(u),openSession:u=>{if(i.getSnapshot().workBoard&&ee.closeWorkBoard({fromHistory:!!t.locationRoute}),t.locationRoute&&ee.closeSettings({fromHistory:!0}),I(u))return ee.openAgentSession(u);i.set(w=>w.newChat||w.exchange||w.menu||w.palette||w.groupSearch?{...w,newChat:null,exchange:null,menu:null,palette:null,groupSearch:null}:w),z(!1),Mt.open(q(u),St)},openWorkSession:u=>{if(ee.closeWorkBoard({fromHistory:!!t.locationRoute}),u.roomId&&u.botId&&u.sessionId&&Number.isSafeInteger(u.turnId)){ee.openSession(u.roomId),ee.showMemberWork(u.roomId,u.botId,{sessionId:u.sessionId,turn:u.turnId});return}if(u.botId&&u.sessionId)return ee.openPart(u.botId,u.sessionId);let w=u.sessionId??q(u.roomId);z(!1),Mt.open(w,St)},openAgentSession:u=>{i.set(w=>({...w,newChat:null,exchange:null,menu:null,palette:null,groupSearch:null,details:null,view:"details",renaming:!1,tab:null})),z(!0),Mt.open(u,St)},addAgent:async()=>{let u=await kt(Se("add-agent"));return u?.sessions?.[0]!==void 0&&ee.openAgentSession(u.sessions[0]),u},openAgent:u=>{if(o.getSnapshot().agentsById[u]===void 0)return;let E=e.sessions.list.getSnapshot(),P=et(u,E);if(P===void 0)return ee.newAgentSession(u);ee.openAgentSession(P)},newAgentSession:async u=>{if(o.getSnapshot().agentsById[u]!==void 0)return Vc(S,u,async()=>{let E=e.sessions.list.getSnapshot(),P=et(u,E),V=x.get(u);V!==void 0&&E.byId[V]!==void 0&&x.delete(u);let J=Gc(E,P,V);if(J!==void 0)return ee.openAgentSession(J),J;let{sessionId:te}=await kt(Se("agent-session",{agentId:u,workspaceId:A(P)}));return e.sessions.list.getSnapshot().byId[te]===void 0&&x.set(u,te),ee.openAgentSession(te),te})},archiveAgentSession:async(u,w)=>{await kt(Se("agent-archive",{agentId:u,sessionId:w}));let E=e.sessions.list.getSnapshot();if(Object.values(E.byId??{}).find(J=>(J?.retainedBy?.mainView??0)>0)?.id!==w)return;(o.getSnapshot().agentsById[u]?.sessions??[]).length>0?ee.openAgent(u):o.getSnapshot().mainBotId&&ee.openSession(o.getSnapshot().mainBotId)},renameAgentSession:(u,w,E)=>kt(Se("agent-rename",{agentId:u,sessionId:w,title:E})),beginAgentRename:u=>i.set(w=>({...w,renameAgent:u})),endAgentRename:()=>i.set(u=>u.renameAgent?{...u,renameAgent:null}:u),removeAgent:async u=>{let w=ye(u),E=await kt(Se("remove-agent",{agentId:u})),P=e.sessions.list.getSnapshot(),V=Object.values(P.byId??{}).find(J=>(J?.retainedBy?.mainView??0)>0)?.id;return V!==void 0&&w.includes(V)&&o.getSnapshot().mainBotId&&ee.openSession(o.getSnapshot().mainBotId),E},landOn:async(u,w,E)=>{if(wn.size>0)return;let P=()=>E===void 0||E===pi(e.sessions.list.getSnapshot());if(P())return Mt.recover(()=>{if(!t.active()||!P())return;let V=w?o.getSnapshot().byId[w.botId]:void 0;z(!1),St(V&&Bt(V)!==w.sessionId?Bt(V):q(u))},w?()=>K().catch(()=>{}):void 0)},selectPanel:u=>{e.layout.selectPanel(u)},toggleSidebar:()=>{e.layout.toggleSidebar()},setSidebarPref:u=>{let w=u==="rail"||u==="hidden"?u:"open";d={...d,pref:w,...w==="hidden"?{}:{shown:w}},qo(d),p.set(w)},toggleLeftHidden:()=>{i.set(u=>u.leftDrawer||u.panelYield?{...u,leftDrawer:!1,panelYield:!1}:u),ee.setSidebarPref(ns(p.getSnapshot(),d.shown))},setSidebarWidth:u=>{d={...d,width:u},qo(d),m.set(w=>w.sidebarWidth===u?w:{...w,sidebarWidth:u})},setLeftDrawer:u=>i.set(w=>w.leftDrawer===u?w:{...w,leftDrawer:u}),setPanelYield:u=>i.set(w=>w.panelYield===u?w:{...w,panelYield:u}),surfaceMode:()=>g.getSnapshot().mode,setSurface:u=>{if(u==="agent")return t.back();u==="bot"&&Va()},markUnread:u=>T(u,!0),beginVisit:u=>{let w=o.getSnapshot().byId[u]??o.getSnapshot().roomsById[u],E=l[oe(u)]??(w?.createdBy&&Number.isFinite(w.createdAt)?w.createdAt:null);i.set(P=>({...P,visits:{...P.visits,[u]:{seen:E,entered:Date.now()}}}))},endVisit:u=>{ne([u]),i.set(w=>{if(!(u in(w.visits??{})))return w;let E={...w.visits};return delete E[u],{...w,visits:E}})},toggleReaction:(u,w,E)=>{let P=s.update(V=>al(V,u,w,E),i.getSnapshot().reactions);i.set(V=>({...V,reactions:P}))},clearUnread:u=>T(u,!1)};He&&Object.assign(ee,{openBrowser:u=>{let w=o.getSnapshot().byId[u];w&&(He.ensureTabs(w.id),He.tabs.getSnapshot()[w.id]?.active==null&&He.openTab(w.id),i.set(E=>({...E,details:u,view:"browser",renaming:!1,tab:null,panelYield:Eo(E)})))},browserNewTab:u=>{let w=o.getSnapshot().byId[u];if(!w)return null;He.ensureTabs(w.id);let E=He.openTab(w.id);return i.set(P=>({...P,details:u,view:"browser",renaming:!1,tab:null,panelYield:Eo(P)})),E},browserPick:(u,w)=>{let E=o.getSnapshot().byId[u];E&&(He.activate(E.id,w),i.set(P=>({...P,details:u,view:"browser",panelYield:Eo(P)})))},browserEnsure:u=>He.ensureTabs(u),browserCloseTab:(u,w)=>He.closeTab(u,w),browserActivate:(u,w)=>He.activate(u,w),browserShow:(u,w)=>He.show(u,w),browserNavigate:(u,w)=>He.navigate(u,w),browserCommand:(u,w)=>He.command(u,w),browserFocus:u=>He.focus(u),browserTakeover:Be.views?async u=>{let w=await Se("browser-takeover",{botId:u});return await Be.views.hold(u,!0),w}:void 0,browserStop:Be.views?async u=>{let w=await Se("browser-stop",{botId:u});return await Be.views.hold(u,!0),w}:void 0,browserGiveBack:Be.views?async(u,w={})=>{let E=await Se("browser-give-back",{botId:u,...w});return await Be.views.hold(u,!1),E}:void 0,browserImport:typeof Be.importSources=="function"?{sources:()=>Be.importSources(),pick:()=>Be.importPick(),live:(u,w)=>Be.importLive(u,w),apply:(u,w)=>Be.importApply(`bot:${u}`,w),cancel:u=>Be.importCancel(u)}:null}),ee.signInEntry=()=>e.slots.entries?.("settings.models.sign-in")?.[0]??null,ee.canSignIn=()=>!!ee.signInEntry(),ee.signIn=()=>i.set(u=>({...u,signIn:(u.signIn??0)+1})),ee.closeSignIn=()=>i.set(u=>({...u,signIn:null})),ee.accountT=()=>e.get("locale").bind("settings.account"),ee.hasPlugins=()=>e.get("pluginNavigation")!==void 0,ee.openPlugins=()=>e.get("pluginNavigation")?.openList(),ee.speech=()=>e.get("remote.speech")??void 0,ee.openHarnessOnboarding=u=>v?.openOnboarding(u),ee.voiceSetup=u=>{let w=e.get("pluginNavigation");if(w!==void 0)return{navigate:()=>w.openBundle(Jl)};let E=e.get("remote.speech");return E===void 0||u===void 0?null:{prepare:()=>Ql(E,u)}},ee.closingReply=(u,w)=>{try{let E=e.sessions.binding(u);return E===void 0?null:tc(e.uiConversation.binding(E).target("chat").getSnapshot(),w)}catch{return null}},ee.seatAccount=u=>i.set(w=>w.accountSeated===u?w:{...w,accountSeated:u}),ee.installUpdate=async()=>{let u=await Se("update-install");G.set(w=>({...w,...u})),$e()},ee.installDshUpdate=async()=>{let u=await Se("dsh-update-install");G.set(w=>({...w,dsh:u})),$e()};let Ha=async(u,w)=>{if(!G.getSnapshot().restartSubmitting){G.set(E=>({...E,restartSubmitting:!0,restartError:void 0}));try{let E=await Se(u,w);G.set(P=>({...P,restart:E}))}catch(E){G.set(P=>({...P,restartError:E.message}))}finally{G.set(E=>({...E,restartSubmitting:!1})),$e()}}};ee.restartDsh=(u="when-idle",w=!1)=>Ha("update-restart",w?{mode:u,interrupt:w}:{mode:u}),ee.cancelDshRestart=()=>Ha("update-restart-cancel"),ee.openAppUpdates=async u=>{let w=await Fe?.status?.();w&&G.set(E=>({...E,app:w})),Ko(w?.version,u)&&await Fe.open()},ee.exportMigrationReadings=()=>Se("migration-readings"),ee.migrationPreviewStatus=u=>Se("migration-preview-status",void 0,u,{quiet:!0}),ee.startMigrationPreview=()=>Se("migration-preview-start"),ee.stopMigrationPreview=()=>Se("migration-preview-stop"),ee.setUpdateMode=async u=>{let w=await Se("update-settings",{mode:u});G.set(E=>({...E,...w})),$e()},ee.checkUpdate=async()=>{let u=await Se("update-check",{fresh:!0});qe(u),$e()},ee.checkOwnApp=async()=>{await he?.check?.()},ee.installOwnApp=async()=>{await he?.install?.()},ee.openOwnApp=async()=>{await he?.open?.()};let $u=He?.pages??st({}),Uu=He?.tabs??st({}),qu=He?.holds??st({}),Ut=Yt();typeof Ut?.computer=="function"&&e.effect(()=>{let u=E=>o.getSnapshot().byId[E]?.name??"a Bot",w=()=>{let E=Oe.getSnapshot(),P=te=>u(te),V=te=>An(o.getSnapshot().byId[te]),J=(E.leases??[]).map(te=>({botId:te.botId,name:P(te.botId),app:te.kind==="foreground"?h("In the foreground"):te.appName,label:te.kind==="foreground"?h("{name} \xB7 foreground",{name:P(te.botId)}):`${P(te.botId)} \xB7 ${te.appName}`,color:V(te.botId).color,avatar:V(te.botId).image}));for(let[te,ue]of Object.entries(E.bots??{}))ue.waitingFor==="user-idle"&&J.push({botId:te,waiting:!0,name:P(te),app:h("waits for the computer"),label:h("{name} waits for the computer",{name:P(te)}),color:V(te).color,avatar:V(te).image});Ut.computer({rows:J,labels:{stop:h("Stop"),stopAll:h("Stop all"),letGo:h("Let it continue")}})};return w(),Oe.subscribe(w)},"godbot: computer indicator"),typeof Ut?.computerCursor=="function"&&e.effect(()=>{let u=!1,w=P=>new Promise(V=>setTimeout(V,P));return(async()=>{let P=0;for(;!u;){if(o.getSnapshot().computer?.enabled!==!0){await w(2e3);continue}try{let V=await Se("computer-cursor-wait",{after:P});for(let J of V?.events??[])Number.isFinite(J.seq)&&J.seq>P&&(P=J.seq),!(Number.isFinite(J.t)&&Number.isFinite(V?.now)&&V.now-J.t>3e3)&&Ut.computerCursor({...J,color:An(o.getSnapshot().byId[J.botId]).color,avatar:An(o.getSnapshot().byId[J.botId]).image})}catch{await w(2e3)}}})(),()=>{u=!0}},"godbot: computer cursor"),typeof Ut?.idleSeconds=="function"&&e.effect(()=>{let w=setInterval(()=>{let E=o.getSnapshot();E.computer?.enabled===!0&&Uc(Oe.getSnapshot(),E.computer)&&Promise.resolve(Ut.idleSeconds()).then(P=>{Number.isFinite(P)&&Se("computer-user-active",{idleSeconds:P}).catch(()=>{})}).catch(()=>{})},2e3);return()=>{clearInterval(w)}},"godbot: computer user active"),typeof Ut?.onComputerAction=="function"&&Ut.onComputerAction(({kind:u,botId:w})=>{u==="stop"?ee.computerStop(w):u==="stopall"?ee.computerStop(null,!0):u==="letgo"&&ee.computerAllowForeground(w)});let Te=()=>({actions:ee,hooks:{roster:o,ui:i,activity:se,work:ie,memoryNews:ke,registry:Ln,turnClock:Ve,live:be,computer:Oe,cards:ze,heldCards:je,browserPages:$u,browserTabs:Uu,browserHolds:qu,surface:g,update:G,frame:m,sidebarPref:p,settingsShellHeld:b}}),Fu=typeof e.uiConversation.userText?.register=="function";e.effect(()=>dl(e,{roster:o,actions:ee}),"godbot: bot command actions"),e.effect(()=>{let u=Dt(Kl,"settings-shell");return v=Hl(e,{face:Te,actions:ee,ui:i,held:b}),()=>{v?.dispose(),v=null,u()}},"godbot: settings shell");let Wu=u=>({...Te(),updateQueue:async(w,E)=>await e.sessions.binding(u)?.session?.updateQueue(w,E)??{ok:!1},loadImage:w=>e.uiConversation.imageUrl(u,w)});e.effect(()=>jc({work:ie,roster:o,shownSession:()=>Object.values(e.sessions.list.getSnapshot().byId??{}).find(u=>(u?.retainedBy?.mainView??0)>0)?.id,openSession:u=>ee.openSession(u)}),"godbot: approval notifications");let Io=u=>{let w=e.sessions.binding(u);if(w===void 0)throw new Error(`godbot: unknown session "${u}"`);let E=e.uiConversation.binding(w).target("chat");return{...Te(),fileMentions:ic(e,u),keyedHooks:{turnSteps:P=>{let V=E.getSnapshot();if(V===void 0)throw new Error("godbot: Chat target is unavailable");return V.nodes.turnDataSource(Number(P),"assistant-step")},turnUsers:P=>E.getSnapshot().nodes.turnDataSource(Number(P),"user"),turnSteering:P=>E.getSnapshot().nodes.turnDataSource(Number(P),"steering"),turnTriggers:P=>E.getSnapshot().nodes.turnDataSource(Number(P),"turn-trigger"),turnTools:P=>E.getSnapshot().nodes.turnDataSource(Number(P),"tool-call"),turnContext:P=>{let V=E.getSnapshot();if(V===void 0)throw new Error("godbot: Chat target is unavailable");return V.nodes.turnDataSource(Number(P),"context")}}}};ee.turnFacts=u=>{try{let w=e.sessions.binding(u);if(w===void 0)return{turns:void 0,openTurn:void 0};let E=e.uiConversation.binding(w);return{turns:E.target("chat").getSnapshot()?.timeline?.turns,openTurn:E.openTurn.getSnapshot()}}catch{return{turns:void 0,openTurn:void 0}}},ee.watchTurns=(u,w)=>{try{let E=e.sessions.binding(u);if(E===void 0)return()=>{};let P=e.uiConversation.binding(E),V=P.target("chat").subscribe(w),J=P.openTurn.subscribe(w);return()=>{V(),J()}}catch{return()=>{}}},ee.steerQueued=async u=>{let w=e.sessions.binding(u)?.session;w!==void 0&&await Bi(w)==="failed"&&ee.reportError(new Error(h("Couldn\u2019t steer the queued messages. Try again.")),"steer-queue")},ee.canOpenTerminal=()=>e.get("sidebarRight")!==void 0&&e.get("sidebarRightTabs")?.get("terminal")!==void 0,ee.newTerminal=()=>{ee.closePanel();try{e.get("sidebarRight")?.openTab("terminal")}catch(u){ee.reportError(u,"right-sidebar")}},ee.canOpenFiles=()=>e.get("sidebarRight")!==void 0&&e.get("sidebarRightTabs")?.get("files")!==void 0,ee.openFiles=()=>{ee.closePanel();try{e.get("sidebarRight")?.openTab("files")}catch(u){ee.reportError(u,"right-sidebar")}},e.effect(()=>{let u=e.get("sidebarRight");if(!u)return;let w=po(document),E=Dc(Q=>setTimeout(Q,400)),P=()=>{try{u.isExpanded()&&u.toggleExpanded()}catch(Q){ee.reportError(Q,"right-sidebar")}},V=new MutationObserver(()=>{let Q=po(document),Ee=Q&&!w;w=Q;let Ie=Ee?Bc(i.getSnapshot().details!==null,E.pending):null;Ie==="close-drawer"?ee.closePanel():Ie==="collapse-column"&&P()});V.observe(document.documentElement,{subtree:!0,attributes:!0,attributeFilter:Pc});let J=u.mounted.subscribe(()=>E.moved()),te=i.getSnapshot().details!==null,ue=i.subscribe(()=>{let Q=i.getSnapshot().details!==null;Q&&!te&&Mc(po(document))==="collapse-column"&&P(),te=Q});return()=>{V.disconnect(),J(),ue()}},"godbot: one right panel");let Je=-100,me=(u,w,E)=>e.slots.inject(u,()=>e.slots.register({name:u,...w,...w.priority===void 0?{}:{priority:mn(e.slots.entries(u),w)}},E)),Gu=()=>e.slots.inject("conversation.session.header",()=>ac(e.slots,Te,Oi,Je)),qn=null,Vu=()=>{let u=e.inject(["inputTriggers"],w=>{w.effect(()=>{let E=w.inputTriggers,P=te=>{let ue=e.sessions.binding(te);return ue===void 0?void 0:E.sessionOf(ue.ctx)},V=te=>P(te)?.launcher.getSnapshot()===Qo,J=[...Ui({roster:o,sessions:e.sessions,launched:V,iconFor:zi(o)}).map(te=>E.registerSource(te)),t.installSlash(E,o,ee,P),E.registerSource(qi({roster:o,actions:ee}))];return qn={controllerOf:P},()=>{qn=null;for(let te of J)te()}},"godbot: @ menu")});return()=>u.dispose()};ee.canReferenceChat=()=>qn!==null,ee.referenceChat=(u,w)=>{let E=qn?.controllerOf(u);E===void 0||w===void 0||E.toggleSource(Qo,{trigger:"@",query:"",quoted:!1,position:"inline",span:w})};let Hu=()=>{let u=i.getSnapshot().details,w=()=>{let P=i.getSnapshot(),V=m.getSnapshot(),J=P.details!==null&&u===null;u=P.details;let te=Pn({viewport:V.viewport,sidebarWidth:V.sidebarWidth,pref:p.getSnapshot(),drawer:P.leftDrawer===!0,panel:P.details===null?null:{view:P.view,yielded:!1}});P.details===null?P.panelYield&&ee.setPanelYield(!1):!P.panelYield&&J&&te.panel==="folded"?ee.setPanelYield(!0):P.panelYield&&te.panel==="shown"&&ee.setPanelYield(!1),P.leftDrawer===!0&&te.left!=="drawer"&&ee.setLeftDrawer(!1)},E=[i.subscribe(w),m.subscribe(w),p.subscribe(w)];return()=>{for(let P of E)P()}},Ao=0;ee.holdSettingsLook=()=>{if(Ao>0)return()=>{};let u=()=>{let te=o.getSnapshot();document.body.dataset.btEffects=Uo(te.ready?te.prefs??{}:a)};u();let w=o.getSnapshot(),E=w.ready?w.prefs??{}:a,P=Qn(),V=P[E.theme]??P.deepseek,J=[o.subscribe(u),...va.map(([te,ue])=>Dt(Fo(te),`settings-${ue}`)),Dt(Fo($o(V,Bo(E.accent)?E.accent:void 0)),"settings-theme")];return()=>{delete document.body.dataset.btEffects;for(let te of J)te()}};let Ku=()=>[()=>(Ao+=1,()=>{Ao-=1}),...va.map(([u,w])=>()=>Dt(u,w)),()=>li(m),()=>Hu(),()=>To(),()=>me("sidebar.workspaces",{priority:Je,inject:Te},Jo),()=>me("sidebar.brand.mark",{priority:Je},fi),()=>me("sidebar.brand.name",{priority:Je},hi),()=>me("sidebar.footer.action",{id:"bot-account",order:-200,inject:Te},bi),()=>me("settings.trigger",{priority:Je},ci),()=>me("settings.launcher",{priority:Je,inject:Te},ui),()=>me("shell.overlay",{id:"bot-computer",order:40,inject:Te},ys),()=>me("shell.overlay",{id:"bot",order:50,inject:Te},Ec),()=>me("shell.overlay",{id:"bot-signin",order:55,inject:Te},Ls),()=>me("shell.overlay",{id:"bot-toast",order:60,inject:Te},ri)],Ju=()=>[...ed.map(([u,w])=>()=>Dt(u,w)),hr,()=>Co(),()=>Vu(),Gu,()=>me("conversation.chat.text-interaction",{key:"quote",priority:Je,locale:"messageQuotes",inject:Te},Kc),()=>me("conversation.chat.node",{key:"assistant-step",priority:Je,locale:"chat",inject:Io},Ys),()=>me("conversation.chat.node",{key:"turn-trigger",priority:Je,locale:"chat",inject:Te},Qs),()=>me("conversation.chat.node",{key:"tool-call",priority:Je,locale:"chat",inject:Io},ti),()=>me("conversation.chat.node",{key:"turn-process",priority:Je,locale:"chat",inject:Io},Xs),()=>me("conversation.chat.node",{key:"turn-error",priority:Je,locale:"chat",inject:Te},Wi),()=>me("conversation.chat.turnTail",{id:"bot-turn-separators",order:1e3,inject:Te},ei),()=>me("conversation.chat.turnTail",{id:"bot-btw",order:800,priority:Je,inject:Te},Ws),()=>me("conversation.chat.turnTail",{id:"bot-learning",order:850,priority:Je,inject:Te},il),()=>e.slots.inject("deliverables.file.actions",()=>e.slots.register({name:"deliverables.file.actions",id:"bot-file-save",locale:"chat"},sc)),()=>me("conversation.chat.node",{key:"question-reply",priority:Je,locale:"chat"},Ss),()=>me("conversation.chat.node",{key:"compaction",priority:Je,locale:"chat"},us),()=>me("conversation.chat.node",{key:"context",priority:Je,locale:"chat",inject:Te},Zs),...Gs(Fu)?[()=>Vs(e.slots,()=>{let u=["user","steering"].map(w=>me("conversation.chat.node",{key:w,priority:Je,locale:"chat",inject:Te},Ks));return()=>{for(let w of u)w()}})]:[],...typeof e.uiConversation.userText?.register=="function"?[()=>_c(e.uiConversation.userText,o),()=>me("conversation.user.text.node",{key:bo,inject:Te},Hs)]:[],()=>me("conversation.input.permission",{priority:Je},dn),()=>me("conversation.input.plan",{priority:Je},dn),()=>me("conversation.input.model",{priority:Je},dn),()=>me("conversation.composer.dock",{id:"activity",order:0,priority:Je},dn),()=>me("conversation.composer.dock",{id:"usage",order:1,priority:Je},dn),()=>me("conversation.composer.dock",{id:"btw",order:2,priority:Je,inject:Te},Fs),()=>me("conversation.input.left",{id:"bot-paste",order:-110,inject:Te},pc),()=>me("conversation.input.left",{id:"bot-plus",order:-100,inject:Te},$i),()=>me("conversation.input.left",{id:"bot-goal",order:-95,inject:Te},Mi),()=>me("conversation.input.right",{id:"bot-voice",order:100,inject:Te},ji),()=>me("conversation.composer",{priority:Je,select:u=>u.pendingInteraction?.kind==="question"?u.pendingInteraction:null},bs),()=>me("conversation.input.dock",{id:"bot-paste",order:-130,inject:Te},uc),()=>me("conversation.input.dock",{id:"bot-members",order:-120,inject:Te},Yi),()=>me("conversation.input.dock",{id:"bot-model",order:-110,inject:Te},Rs),()=>me("conversation.input.dock",{id:"bot-question",order:-100,inject:Te},gs),()=>me("conversation.input.dock",{id:"bot-view",order:-95,inject:Te},ks),()=>me("conversation.input.dock",{id:"bot-secret",order:-90,inject:Te},Cs),()=>me("conversation.input.dock",{id:"bot-connector",order:-89,inject:Te},$s),()=>me("conversation.input.dock",{id:"bot-mail",order:-88,inject:Te},Us),()=>me("conversation.input.dock",{id:"bot-handoff",order:-85,inject:Te},ms),()=>me("conversation.input.dock",{id:"bot-computer-handoff",order:-84,inject:Te},vs),()=>me("conversation.input.dock",{id:"bot-computer-app",order:-83,inject:Te},hs),()=>me("conversation.input.dock",{id:"bot-learning",order:850,priority:Je,inject:Te},ll),()=>me("conversation.input.dock",{id:"queue",order:20,priority:Je,inject:Wu},ul)];e.effect(()=>Dt(ss+mi,"return"),"godbot: return styles"),e.effect(()=>Dt(ws,"computer"),"godbot: computer styles"),me("sidebar.footer.action",{id:"bot-return",order:-300,inject:Te},gi),e.effect(()=>{let u,w=()=>{let V=e.sessions.list.getSnapshot(),J=Object.values(V.byId??{}).find(vt=>(vt?.retainedBy?.mainView??0)>0)?.id,te=I(J);if(z(te),te&&W(),Mt.observe(J),J===u)return;let ue=u;u=J,o.getSnapshot().exchangeTurns[J]?.length&&K().catch(Gt("refresh conversation visibility"));let Q=$!==null&&J===$;if(J!==void 0&&($=null),Q||J===void 0||g.getSnapshot().mode!=="bot")return;let Ee=ue!==void 0?N(ue):void 0;if(Ee===void 0)return;let Ie=o.getSnapshot();if(Ie.byId[J]!==void 0||Ie.roomsById[J]!==void 0||N(J)!==void 0)return;let Ne=V.byId[J];if(Ne?.origin==="subagent")return;let Ye=Ne?.parentId??Ne?.parentSessionId,ht=Ye!==void 0&&N(Ye)===Ee;if(Ne?.blank!==!0&&!ht)return;y.set(J,Ee),z(!0),Se("agent-adopt",{agentId:Ee,sessionId:J}).then(()=>K()).catch(vt=>{y.delete(J),console.warn("[Godbot] agent-adopt",vt),w(),ee.reportError(vt,"agent-adopt")});let Ct=A(J);V.byId[ue]?.blank===!0&&Ct!==void 0&&A(ue)!==Ct&&Se("agent-archive",{agentId:Ee,sessionId:ue}).then(()=>K()).catch(()=>{})},E=e.sessions.list.subscribe(w),P=o.subscribe(w);return w(),()=>{E(),P()}},"godbot: agent surface"),e.effect(()=>{let u=_l({shell:Ku,conversation:Ju},{onError:(te,ue)=>ee.reportError(new Error(h("Bot mode could not be set up here: {error}",{error:ue?.message??String(ue)})),"surface")}),w=0,E=0,P=()=>{if(!sa(g.getSnapshot()).shell)return;let te=!1,ue=!0;try{te=e.slots.entries("sidebar.workspaces").some(Q=>Q.component===Jo),ue=e.slots.spec?.("sidebar.workspaces")!==void 0}catch{ue=!1}if(!te){if(!ue){E<20&&(E+=1,w=setTimeout(P,250));return}E>=3||(E+=1,console.warn("[Godbot] sidebar entry missing after shell mount; remounting"),u.remount("shell"),w=setTimeout(P,250))}},V=()=>{u.reconcile(sa(g.getSnapshot())),clearTimeout(w),E=0,w=setTimeout(P,250)};V(),g.getSnapshot().mode==="bot"&&Va();let J=g.subscribe(V);return()=>{J(),clearTimeout(w),u.dispose()}},"godbot: surface")}var Cb=new Set(["usage","stats","cost","context","config"]);function ya(e){if(typeof e!="string")return;let t=e.trim().replace(/^\//u,"");return Cb.has(t)?t:void 0}function go(e,t){return(e==="claude"||e==="local-claude-code")&&!!ya(t)}var Tb=new Map([["local-claude-code","claude"],["local-codex-cli","codex"],["local-antigravity","antigravity"]]);function od(e,t,n,a){if(typeof e!="string")return;let o=/^\/([\w-]+)$/u.exec(e.trim())?.[1];if(!o)return;let r=/^godbot-slash:([^:]+):/u.exec(t?.rpcId??"")?.[1];if(r&&n&&r!==n)return;let s=Tb.get(r??n??a);if(s&&go(s,o))return{agent:s,command:o}}function Eb(e){return(e?.model??e?.appliedModel)?.split("/")[0]}function ad(e,t,n,a,o){if(!e||t.status!=="settled")return;let r=t.finalNode?.seq,s;for(let i of[n,a,o])for(let d of i)d.kind==="context"&&d.source?.kind!=="bot"&&d.source?.kind!=="schedule"||d.seq<r&&(!s||d.seq>s.seq)&&(s=d);if(s?.source?.kind!=="user"||s.content?.length!==1||s.content[0].type!=="text")return;let c=t.finalNode?.requestConfig?.provider??t.finalNode?.providerMetadata?.provider,l=od(s.content[0].text,s.source,c,Eb(e));return l&&{...l,seq:r,messageId:t.finalNode?.messageId}}function rd(e,t){if(!t)return e;let n,a,o;return e.map(r=>{if(r.kind==="user")a=r.turn,n=!r.images&&!r.via&&od(r.text,void 0,"local-claude-code"),o=void 0;else if(r.kind==="bot"&&n&&Number.isInteger(a)&&r.turn===a){if(((n.command==="context"?/^## Context Usage\s/u.test(r.text)&&/\*\*Model:\*\*\s+claude-/u.test(r.text):/^You are currently using your subscription to power your Claude Code usage\b/iu.test(r.text))||n.command==="config"&&/^Usage: \/config key=value/mu.test(r.text))&&(o={...n,seq:r.seq,partId:r.sessionId}),o&&Number.isInteger(r.seq)&&r.seq===o.seq)return{...r,nativeReport:o}}else r.kind!=="bot"&&(n=void 0);return r})}function sd(e,t,n){if(!Number.isInteger(t)||!Array.isArray(e))return;let a=e.findLast(r=>r.type==="event"&&r.event.seq===t);if(a?.event.type!=="assistant/message")return;let o=a.event.data?.message;return n&&o?.id!==n||o?.source?.provider!=="local-claude-code"?null:o.source.replayState?.response?.godbotClaudeSessionUsage}var dt=Re(Me(),1);var mo=String.raw`\d+(?:\.\d+)?`,ud=String.raw`Current\s+(?:session|week|day|month|hour)(?:\s*\([^()\n]{1,100}\))?`,Ib=new RegExp(String.raw`\b(?=${ud}\s*:?\s*${mo}%\s+used\b)`,"giu"),id=new RegExp(String.raw`^(${ud})\s*:?\s*(${mo})%\s+used\b(.*)$`,"iu"),wa=/^what['’]s contributing to your usage\?/iu,pd=String.raw`Last\s+\d+\s*(?:hours?|days?|weeks?|months?|[hdwm])\b`,Ab=new RegExp(String.raw`\b(?=${pd}\s*[·:])`,"giu"),Rb=new RegExp(String.raw`^(${pd})(?:\s*[·:]\s*(.*))?$`,"iu"),Lb=new RegExp(String.raw`(?:^|\s)(${mo})%\s+(?=[\p{L}/])`,"gu"),bd=new RegExp(String.raw`^(.+?)\s+(${mo})%$`,"u"),ld=/^You are currently using (?:your subscription|an? API key|API credits)\b/iu,Ob={skills:"Skills",subagents:"Subagents",plugins:"Plugins",sessions:"Sessions"};function cd(e,t,n,a=!1){let o=[...e.matchAll(Lb)];if(a||o.splice(1),!o.length){n.push(e);return}let r=e.slice(0,o[0].index).trim();r&&n.push(r);for(let s=0;s<o.length;s++){let c=o[s],l=e.slice(c.index+c[0].length,o[s+1]?.index).trim(),[i,...d]=l.split(/\s+·\s+/u);t.recommendations.push({percent:Number(c[1]),label:i,detail:d.join(" \xB7 ")})}}function dd(e,t,n){for(let a of e.split(/(?<=%)\s*,\s*/u).map(o=>o.trim()).filter(Boolean)){let o=bd.exec(a);o?t.items.push({label:o[1],percent:Number(o[2])}):/^\+\d+\s+more\b/iu.test(a)?t.more=a:n.push(a)}}function gd(e){if(typeof e!="string"||!e.trim())return null;let n=e.trim().replace(/^<local-command-stdout>([\s\S]*)<\/local-command-stdout>$/u,"$1").replace(/\x1b\[[0-9;]*m/gu,"").trim().replace(Ib,`
`).replace(Ab,`
`).replace(/\b(?=What['’]s contributing to your usage\?|Approximate\s*·|Top (?:skills|subagents|plugins|sessions):)/giu,`
`).split(/\r?\n/u).map(s=>s.trim()).filter(Boolean);if(!n.length||!(ld.test(n[0])||id.test(n[0])||wa.test(n[0])))return null;let a={raw:e,headline:"",quota:[],notes:[],periods:[],unparsed:[]},o,r;for(let s of n){let c=id.exec(s),l=Rb.exec(s),i=/^Top (skills|subagents|plugins|sessions):\s*(.*)$/iu.exec(s);if(c&&!o){let d=c[3].replace(/^\s*[·,;—-]?\s*/u,""),p=/^resets\b/iu.test(d)?d.replace(/^resets/iu,"Resets"):"";a.quota.push({label:c[1],percent:Number(c[2]),reset:p}),d&&!p&&a.unparsed.push(d)}else if(ld.test(s)&&!o&&!a.headline)a.headline=s;else if(wa.test(s)){let d=s.replace(wa,"").trim();d&&a.notes.push(d)}else if(/^Approximate\b/iu.test(s)&&!o)a.notes.push(s);else if(l){let d=l[2]??"",p=d.search(/(?:^|\s)\d+(?:\.\d+)?%\s+(?=[\p{L}/])/u);o={label:l[1],totals:(p<0?d:d.slice(0,p)).trim(),recommendations:[],tables:[]},a.periods.push(o),r=void 0,p>=0&&cd(d.slice(p).trim(),o,a.unparsed,!0)}else i&&o?(r={label:Ob[i[1].toLowerCase()],items:[]},o.tables.push(r),dd(i[2],r,a.unparsed)):o&&/^Top [^:]+:/iu.test(s)?(r=void 0,a.unparsed.push(s)):o&&r&&(bd.test(s)||/^\+\d+ more$/iu.test(s))?dd(s,r,a.unparsed):o&&/^\d+(?:\.\d+)?%\s/u.test(s)?cd(s,o,a.unparsed):!o&&/^resets\b/iu.test(s)&&a.quota.length&&!a.quota.at(-1).reset?a.quota.at(-1).reset=s:a.unparsed.push(s)}return a.quota.length||a.periods.length?a:null}var de=Re(Me(),1);var md=`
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
`;var we=Re(Me(),1),en=new Intl.NumberFormat(void 0,{maximumFractionDigits:0}),Pb=new Intl.NumberFormat("en-US",{notation:"compact",maximumFractionDigits:1}),hd=new Intl.NumberFormat("en-US",{style:"currency",currency:"USD",maximumFractionDigits:6}),Mb=[["messages","Messages"],["sessions","Sessions"],["toolCalls","Tool calls"]],fo=[["inputTokens","Input"],["outputTokens","Output"],["cacheReadTokens","Cache read"],["cacheCreationTokens","Cache write"]],fd={missing:"\u8FD9\u53F0\u673A\u5668\u4E0A\u8FD8\u6CA1\u6709 Claude Code \u7684 Stats \u7F13\u5B58\u3002",unsupported:"\u5F53\u524D\u7248\u672C\u7684 Claude Code \u7EDF\u8BA1\u7F13\u5B58\u683C\u5F0F\u6682\u4E0D\u652F\u6301\u3002",empty:"Claude Code \u7684\u7EDF\u8BA1\u7F13\u5B58\u4E2D\u8FD8\u6CA1\u6709\u6D3B\u52A8\u8BB0\u5F55\u3002",unreadable:"\u6682\u65F6\u65E0\u6CD5\u8BFB\u53D6\u8FD9\u53F0\u673A\u5668\u4E0A\u7684 Claude Code \u7EDF\u8BA1\u3002"};function xa({title:e,rows:t,rowKey:n,rowLabel:a,columns:o}){let r=o.filter(([s])=>t.some(c=>Number.isFinite(c[s])));return!t.length||!r.length?null:(0,we.createElement)("section",{className:"gb-stats-table-section"},(0,we.createElement)("h4",null,e),(0,we.createElement)("div",{className:"gb-stats-table-scroll",role:"region","aria-label":e,tabIndex:0},(0,we.createElement)("table",{className:"gb-stats-table","aria-label":e,"data-stats-models":n==="name"||void 0},(0,we.createElement)("thead",null,(0,we.createElement)("tr",null,(0,we.createElement)("th",{scope:"col"},a),r.map(([s,c])=>(0,we.createElement)("th",{key:s,scope:"col"},c)))),(0,we.createElement)("tbody",null,t.map(s=>(0,we.createElement)("tr",{key:s[n]},(0,we.createElement)("th",{scope:"row"},s[n]),r.map(([c,l])=>(0,we.createElement)("td",{key:c,"data-label":l},Number.isFinite(s[c])?(c==="costUsd"?hd:en).format(s[c]):"\u2014"))))))))}function ka(e){let t=Math.floor(e/6e4);if(e<1e3)return e+" ms";if(t<1)return e/1e3+" s";let n=Math.floor(e/1e3)%60;return t<60?t+"m "+n+"s":Math.floor(t/60)+"h "+t%60+"m"}function vd({metrics:e}){let t=e.filter(([,n])=>n!=null);return t.length?(0,we.createElement)("dl",{className:"gb-stats-metrics"},t.map(([n,a])=>(0,we.createElement)("div",{key:n},(0,we.createElement)("dt",null,n),(0,we.createElement)("dd",null,a)))):null}function yd({session:e}){let t=[["API time",Number.isFinite(e.apiDurationMs)?ka(e.apiDurationMs):null],["Session time",Number.isFinite(e.durationMs)?ka(e.durationMs):null],["Lines added",Number.isFinite(e.linesAdded)?"+"+en.format(e.linesAdded):null],["Lines removed",Number.isFinite(e.linesRemoved)?"\u2212"+en.format(e.linesRemoved):null],["API-equivalent cost",Number.isFinite(e.totalCostUsd)?hd.format(e.totalCostUsd):null]];return(0,we.createElement)("details",{className:"gb-usage-session"},(0,we.createElement)("summary",null,"Session"),(0,we.createElement)(vd,{metrics:t}),(0,we.createElement)(xa,{title:"Model usage \xB7 this session",rows:e.models??[],rowKey:"name",rowLabel:"Model",columns:[...fo,["costUsd","USD"]]}))}function Bb({data:e}){let[t,n]=(0,we.useState)(7),a=Date.parse(e.asOf+"T00:00:00Z")-(t-1)*864e5,o=new Date(a).toISOString().slice(0,10),r=e.daily.filter(i=>i.date<=e.asOf&&(t===0||i.date>=o)).sort((i,d)=>d.date.localeCompare(i.date)),c=e.models.length>0&&e.models.every(i=>fo.every(([d])=>Number.isFinite(i[d])))?e.models.reduce((i,d)=>fo.reduce((p,[m])=>p+d[m],i),0):null,l=[["Total tokens \xB7 incl. cache",Number.isSafeInteger(c)?(0,we.createElement)("abbr",{title:en.format(c)},Pb.format(c)):null],["Total sessions",Number.isFinite(e.totals.sessions)?en.format(e.totals.sessions):null],["Total messages",Number.isFinite(e.totals.messages)?en.format(e.totals.messages):null],["First session",e.firstSessionDate],["Longest session",[Number.isFinite(e.longest?.durationMs)?ka(e.longest.durationMs):"",Number.isFinite(e.longest?.messages)?en.format(e.longest.messages)+" messages":""].filter(Boolean).join(" \xB7 ")||null]];return(0,we.createElement)("div",{className:"gb-stats-content"},(0,we.createElement)("p",{className:"gb-usage-note"},"\u672C\u673A Claude Code \u7F13\u5B58 \xB7 \u7EDF\u8BA1\u622A\u81F3 ",(0,we.createElement)("time",{dateTime:e.asOf},e.asOf)),(0,we.createElement)(vd,{metrics:l}),e.daily.length>0&&(0,we.createElement)("div",{className:"gb-stats-activity"},(0,we.createElement)("div",{role:"group","aria-label":"Daily activity period",className:"gb-usage-periods"},[[7,"Last 7d"],[30,"Last 30d"],[0,"All time"]].map(([i,d])=>(0,we.createElement)("button",{type:"button",key:i,"aria-pressed":i===t,onClick:()=>n(i)},d))),r.length?(0,we.createElement)(xa,{title:"Daily activity",rows:r,rowKey:"date",rowLabel:"Date",columns:Mb}):(0,we.createElement)("p",{className:"gb-usage-note"},"\u6240\u9009\u65F6\u6BB5\u6CA1\u6709\u8BB0\u5F55\u3002")),(0,we.createElement)(xa,{title:"Model tokens \xB7 all time",rows:e.models,rowKey:"name",rowLabel:"Model",columns:fo}))}function wd({loadStats:e}){let t=(0,we.useRef)(e);t.current=e;let[n,a]=(0,we.useState)(null),[o,r]=(0,we.useState)(0);return(0,we.useEffect)(()=>{let s=!0;return a(null),Promise.resolve().then(()=>t.current()).then(c=>{s&&a(c??{available:!1,reason:"unreadable"})},()=>{s&&a({available:!1,reason:"unreadable"})}),()=>{s=!1}},[o]),n?n.available?(0,we.createElement)(Bb,{data:n}):(0,we.createElement)("div",{className:"gb-stats-error",role:"status"},(0,we.createElement)("p",{className:"gb-usage-note"},fd[n.reason]??fd.unreadable),(0,we.createElement)("button",{type:"button",onClick:()=>r(s=>s+1)},"\u91CD\u65B0\u8BFB\u53D6")):(0,we.createElement)("p",{className:"gb-usage-note",role:"status"},"\u6B63\u5728\u8BFB\u53D6\u672C\u673A\u6D3B\u52A8\u7EDF\u8BA1\u2026")}function Db({label:e,percent:t,reset:n}){return(0,de.createElement)("div",{className:"gb-usage-quota"},(0,de.createElement)("div",{className:"gb-usage-limit"},(0,de.createElement)("strong",null,e),(0,de.createElement)("span",{className:"gb-usage-value"},`${t}% used`)),(0,de.createElement)("meter",{min:0,max:100,value:t,"aria-label":e,"aria-valuetext":`${t}% used`,style:{"--cu-used":Math.max(0,Math.min(100,t))+"%"}}),n&&(0,de.createElement)("div",{className:"gb-usage-reset"},n))}function _b({label:e,items:t,more:n}){return(0,de.createElement)("table",{className:"gb-usage-table","aria-label":e},(0,de.createElement)("thead",null,(0,de.createElement)("tr",null,(0,de.createElement)("th",{scope:"col"},e),(0,de.createElement)("th",{scope:"col"},"% of usage"))),(0,de.createElement)("tbody",null,...t.map((a,o)=>(0,de.createElement)("tr",{key:o},(0,de.createElement)("td",null,a.label),(0,de.createElement)("td",null,`${a.percent}%`))),n&&(0,de.createElement)("tr",null,(0,de.createElement)("td",{colSpan:2,className:"gb-usage-more"},n))))}function xd({id:e,title:t,labels:n,active:a,onSelect:o,className:r}){function s(c,l){let i;if(c.key==="ArrowLeft")i=(l-1+n.length)%n.length;else if(c.key==="ArrowRight")i=(l+1)%n.length;else if(c.key==="Home")i=0;else if(c.key==="End")i=n.length-1;else return;c.preventDefault(),c.stopPropagation(),o(i),c.currentTarget.parentElement.querySelectorAll('[role="tab"]')[i].focus()}return(0,de.createElement)("div",{className:r,role:"tablist","aria-label":t},n.map((c,l)=>(0,de.createElement)("button",{type:"button",role:"tab",key:c,id:e+"-tab-"+l,"aria-selected":l===a,"aria-controls":e+"-panel-"+l,tabIndex:l===a?0:-1,onClick:()=>o(l),onKeyDown:i=>s(i,l)},c)))}function jb({periods:e,notes:t}){let n=(0,de.useId)(),[a,o]=(0,de.useState)(0),r=Math.min(a,e.length-1),s=e[r];return(0,de.createElement)("section",{className:"gb-usage-breakdown","aria-labelledby":n+"-heading"},(0,de.createElement)("h4",{id:n+"-heading"},"What's contributing to your usage?"),t.map((c,l)=>(0,de.createElement)("p",{className:"gb-usage-note",key:l},c)),(0,de.createElement)(xd,{id:n,title:"Usage period",labels:e.map(c=>c.label),active:r,onSelect:o,className:"gb-usage-periods"}),e.map((c,l)=>(0,de.createElement)("div",{role:"tabpanel",key:c.label,id:n+"-panel-"+l,"aria-labelledby":n+"-tab-"+l,className:"gb-usage-period",hidden:l!==r,tabIndex:0},l===r&&[s.totals&&(0,de.createElement)("p",{className:"gb-usage-totals",key:"totals"},s.totals),s.recommendations.length>0&&(0,de.createElement)("ul",{className:"gb-usage-advice",key:"advice"},s.recommendations.map((i,d)=>(0,de.createElement)("li",{key:d},(0,de.createElement)("span",{className:"gb-usage-share"},`${i.percent}%`),(0,de.createElement)("span",null,i.label,i.detail&&(0,de.createElement)("span",{className:"gb-usage-detail"}," \xB7 ",i.detail))))),...s.tables.map((i,d)=>(0,de.createElement)(_b,{key:"table-"+d,...i}))])))}function zb({usage:e,sessionUsage:t}){return(0,de.createElement)("div",null,e.headline&&(0,de.createElement)("p",{className:"gb-usage-note"},e.headline),e.quota.length>0&&(0,de.createElement)("div",{className:"gb-usage-quotas"},e.quota.map((n,a)=>(0,de.createElement)(Db,{...n,key:a}))),e.periods.length>0?(0,de.createElement)(jb,{periods:e.periods,notes:e.notes}):e.notes.map((n,a)=>(0,de.createElement)("p",{className:"gb-usage-note",key:a},n)),t&&(0,de.createElement)(yd,{session:t}),(0,de.createElement)("details",{className:"gb-usage-source"},(0,de.createElement)("summary",null,"\u67E5\u770B CLI \u539F\u6587"),(0,de.createElement)("pre",null,e.raw)))}function kd({usage:e,loadStats:t,initialTab:n="usage",sessionUsage:a,rawOutput:o,elementRef:r}){let s=(0,de.useId)(),[c,l]=(0,de.useState)(n),i=[...e||o?["Usage"]:[],...t?["Stats"]:[]],d=Math.max(0,i.findIndex(p=>p.toLowerCase()===c));return i.length?(0,de.createElement)("section",{ref:r,className:"gb-claude-usage","aria-label":"Claude Code "+i[d],"data-native-command":n==="stats"?"claude-stats":"claude-usage"},(0,de.createElement)("style",null,md),i.length>1?(0,de.createElement)(xd,{id:s,title:"Claude Code reports",labels:i,active:d,onSelect:p=>l(i[p].toLowerCase()),className:"gb-usage-nav"}):(0,de.createElement)("header",{className:"gb-usage-heading"},(0,de.createElement)("h3",null,i[0])),i.map((p,m)=>(0,de.createElement)("div",{hidden:m!==d,key:p,...i.length>1?{role:"tabpanel",id:s+"-panel-"+m,"aria-labelledby":s+"-tab-"+m}:{}},d===m&&(p==="Stats"?(0,de.createElement)(wd,{loadStats:t}):e?(0,de.createElement)(zb,{usage:e,sessionUsage:a}):(0,de.createElement)("pre",{className:"gb-usage-verbatim"},o))))):null}var $b={code:{copyLabel:"\u590D\u5236",copiedLabel:"\u5DF2\u590D\u5236"},footnotes:"\u811A\u6CE8"},Ub=`
.gb-cli-report{box-sizing:border-box;width:100%;min-width:0;padding:14px 16px;border:.5px solid var(--bt-line-2,#85859055);border-radius:12px;background:var(--bt-tag-bg,transparent);color:inherit;overflow-wrap:anywhere}
.gb-cli-report header{font:600 13px/1.5 ui-monospace,monospace;margin-bottom:8px}
.gb-cli-report pre{white-space:pre-wrap;font:13px/1.55 ui-monospace,monospace;overflow-wrap:anywhere;max-width:100%;margin:0}
.gb-cli-report [data-markdown-variant]{max-width:100%;overflow:auto}
.gb-cli-report table{font-variant-numeric:tabular-nums}
.gb-cli-report details{font-size:12px;margin-top:12px}
.gb-cli-report summary{cursor:pointer}
`;function qb(e,t,n,a,o){let r=(0,dt.useRef)(t);r.current=t;let[s,c]=(0,dt.useState)(null),l=a&&e===void 0&&!!t&&!!n;return(0,dt.useEffect)(()=>{if(!l)return;let i=!0,d=()=>r.current().then(m=>{i&&c({key:n,value:m})}).catch(()=>{}),p;return o.current&&globalThis.IntersectionObserver?(p=new IntersectionObserver(m=>{!i||!m.some(g=>g.isIntersecting)||(p.disconnect(),d())}),p.observe(o.current)):d(),()=>{i=!1,p?.disconnect()}},[n,l,o]),e===void 0&&s&&s.key===n?s.value:e}function Sd({agent:e,command:t,text:n,loadStats:a,sessionUsage:o,loadSession:r,receiptKey:s}){let c=(0,dt.useRef)(null),l=ya(t),i=(0,dt.useMemo)(()=>["usage","stats","cost"].includes(l)&&gd(n),[l,n]),d=qb(o,r,s,!!i,c);if(!go(e,t))return null;if(i||l==="stats"&&a)return(0,dt.createElement)(kd,{usage:i,loadStats:a,sessionUsage:d,rawOutput:n,elementRef:c,initialTab:l==="stats"?"stats":"usage"});let p=l==="context"&&/^#{1,3}\s/mu.test(n);return(0,dt.createElement)("section",{className:"gb-cli-report","data-native-command":"claude-"+l,"aria-label":"Claude Code /"+l},(0,dt.createElement)("style",null,Ub),(0,dt.createElement)("header",null,"Claude Code /"+l),p?(0,dt.createElement)(nr,{text:n,labels:$b,variant:"compact"}):(0,dt.createElement)("pre",null,n),p&&(0,dt.createElement)("details",null,(0,dt.createElement)("summary",null,"\u67E5\u770B\u539F\u59CB\u8F93\u51FA"),(0,dt.createElement)("pre",null,n)))}var ot=Re(Me(),1);function Nd({initial:e,submit:t,close:n}){let[a,o]=(0,ot.useState)(e?.name??""),[r,s]=(0,ot.useState)(e?.command??""),[c,l]=(0,ot.useState)((e?.args??[]).join(" ")),[i,d]=(0,ot.useState)(""),p=()=>{let m={name:a,command:r,args:c.split(/\s+/).filter(Boolean)};t(m).then(()=>n()).catch(g=>d(g?.message??String(g)))};return(0,ot.createElement)("div",{className:"bt-set-form"},(0,ot.createElement)("label",{className:"bt-set-field"},(0,ot.createElement)("span",null,h("Name")),(0,ot.createElement)("input",{className:"bt-input",value:a,autoFocus:!0,onChange:m=>o(m.target.value)})),(0,ot.createElement)("div",{className:"bt-set-form-row"},(0,ot.createElement)("label",{className:"bt-set-field"},(0,ot.createElement)("span",null,h("Command")),(0,ot.createElement)("input",{className:"bt-input bt-la-code-input",value:r,placeholder:"my-agent",spellCheck:!1,onChange:m=>s(m.target.value)})),(0,ot.createElement)("label",{className:"bt-set-field"},(0,ot.createElement)("span",null,h("Arguments")),(0,ot.createElement)("input",{className:"bt-input bt-la-code-input",value:c,placeholder:"acp",spellCheck:!1,onChange:m=>l(m.target.value)}))),i?(0,ot.createElement)("div",{className:"bt-error",role:"alert"},i):null,(0,ot.createElement)("div",{className:"bt-set-actions bt-set-form-foot"},(0,ot.createElement)("button",{type:"button",className:"bt-soft bt-soft-sm",onClick:n},h("Cancel")),(0,ot.createElement)("button",{type:"button",className:"bt-send bt-soft-sm",onClick:p},h("Save"))))}var Ae=Re(Me(),1);var Fb=["antigravity","claude","codex"],fn="godbot:sandbox-settings-changed";function Wb(e){let[t,n]=(0,Ae.useState)(null),[a,o]=(0,Ae.useState)("");return(0,Ae.useEffect)(()=>{let r=0;async function s(){let c=++r;try{let l=await e.dispatch({action:"provider-accounts"});c===r&&(n(l),o(""))}catch(l){c===r&&o(l.message)}}return s(),window.addEventListener(fn,s),()=>{r++,window.removeEventListener(fn,s)}},[e]),{catalog:t,error:a}}function Sa(e,t){return e?.providers.find(n=>n.kind===t)}function Gb(e,t,n){return Sa(e,t)?.accounts.find(a=>a.id===n&&a.available)?.workspaces??[]}function Vb({catalog:e,kind:t,accountId:n,onAccount:a,cwd:o,onCwd:r,disabled:s,requireChoice:c=!1}){if(!e?.enabled&&!n)return null;let l=Sa(e,t);if(!l&&!n)return null;let i=l?.accounts.filter(g=>!g.removed&&g.available||g.id===n)??[],d=i.find(g=>g.id===n),p=d?.workspaces??[];function m(g){let b=g.target.value;a(b);let v=i.find(f=>f.id===b)?.workspaces??[];b&&!v.some(f=>f.hostPath===o)&&r(v[0]?.hostPath??"")}return(0,Ae.createElement)("div",{className:"gb-sandbox-fields"},(0,Ae.createElement)("label",{className:"gb-field"},(0,Ae.createElement)("span",null,"\u8FD0\u884C\u8D26\u53F7"),(0,Ae.createElement)("select",{name:"accountProfileId",value:c?"__choose__":n,onChange:m,disabled:s},c&&(0,Ae.createElement)("option",{value:"__choose__",disabled:!0},"\u8BF7\u9009\u62E9\u8FD0\u884C\u8D26\u53F7"),!i.some(g=>g.id===null)&&(0,Ae.createElement)("option",{value:""},"\u672C\u673A\u9ED8\u8BA4"),n&&!d&&(0,Ae.createElement)("option",{value:n},n+"\uFF08\u5F53\u524D\u4E0D\u53EF\u7528\uFF09"),i.map(g=>(0,Ae.createElement)("option",{key:g.id??"local",value:g.id??"",disabled:!g.available},(g.name||(g.local?"\u672C\u673A\u9ED8\u8BA4":g.slotName))+(g.removed?"\uFF08\u5DF2\u79FB\u51FA\uFF09":g.id===l.defaultAccountId?"\uFF08\u9996\u9009\uFF09":""))))),n&&(0,Ae.createElement)("label",{className:"gb-field"},(0,Ae.createElement)("span",null,"\u5BBF\u4E3B\u5171\u4EAB\u76EE\u5F55"),(0,Ae.createElement)("select",{name:"sandboxCwd",value:o,onChange:g=>r(g.target.value),disabled:s||!d?.available},!p.some(g=>g.hostPath===o)&&(0,Ae.createElement)("option",{value:o},o||"\u8BF7\u9009\u62E9\u76EE\u5F55"),p.map(g=>(0,Ae.createElement)("option",{key:g.hostPath,value:g.hostPath},g.hostPath+(g.readOnly?"\uFF08\u53EA\u8BFB\uFF09":"\uFF08\u8BFB\u5199\uFF09"))))),n&&!e?.enabled&&(0,Ae.createElement)("p",{role:"status"},"\u8BF7\u5728\u8BBE\u7F6E \u2192 \u6C99\u7BB1\u542F\u7528\u591A\u8D26\u53F7\u540E\u4F7F\u7528\u6B64\u8D26\u53F7\u3002"))}function Cd({client:e,subject:t,kind:n,fullTeam:a=!1,disabled:o,onSave:r}){let{catalog:s,error:c}=Wb(e),l=t.accountProfileId||"",i=(a?t.workDir:t.cwd)||"",[d,p]=(0,Ae.useState)(l),[m,g]=(0,Ae.useState)(i),[b,v]=(0,Ae.useState)(n??""),[f,y]=(0,Ae.useState)(!1),[x,S]=(0,Ae.useState)(!1),[I,N]=(0,Ae.useState)("");if((0,Ae.useEffect)(()=>{p(l),g(i),v(n??""),S(!1),N("")},[t.id,l,i,n]),!s?.enabled&&!l)return c?(0,Ae.createElement)("p",{role:"alert",className:"gb-error"},c):null;let M=d!==l||!!(d&&m!==i)||!!(b&&b!==n);function A(z){let W=z.target.value,oe=Sa(s,W),ne=W===n?l:oe?.defaultAccountId??"";S(W!==n&&oe?.defaultAvailable===!1),v(W),p(ne),g(W===n?i:Gb(s,W,ne)[0]?.hostPath||"")}async function $(){y(!0),N("");try{await r({accountProfileId:d||null,...d&&m?{cwd:m}:{},...a&&b?{kind:b}:{}})}catch(z){N(z.message)}finally{y(!1)}}return(0,Ae.createElement)("section",{className:"gb-sandbox-binding","aria-label":"\u8FD0\u884C\u73AF\u5883"},(0,Ae.createElement)("h3",null,"\u8FD0\u884C\u73AF\u5883"),a&&(0,Ae.createElement)("label",{className:"gb-field"},(0,Ae.createElement)("span",null,"\u63D0\u4F9B\u5546"),(0,Ae.createElement)("select",{value:b,onChange:A,disabled:o||f},!n&&(0,Ae.createElement)("option",{value:""},"\u9009\u62E9\u63D0\u4F9B\u5546"),Fb.map(z=>(0,Ae.createElement)("option",{key:z,value:z},kr[z]||z)))),(0,Ae.createElement)(Vb,{catalog:s,kind:b,accountId:d,requireChoice:x,onAccount:z=>{p(z),S(!1)},cwd:m,onCwd:g,disabled:o||f}),(c||I)&&(0,Ae.createElement)("p",{role:"alert",className:"gb-error"},c||I),M&&(0,Ae.createElement)("button",{type:"button",className:"bt-soft gb-setting-save",onClick:$,disabled:o||f||x||!!d&&(!s?.enabled||!m)},f?"\u6B63\u5728\u5207\u6362\u2026":t.nativeId||a?"\u5207\u6362\u8FD0\u884C\u73AF\u5883\u5E76\u5F00\u59CB\u65B0\u4F1A\u8BDD":"\u5E94\u7528\u8FD0\u884C\u73AF\u5883"))}var F=Re(Me(),1);var hn=`.gb-providers{display:grid;gap:18px;min-width:0;color:var(--bt-ink)}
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
`;var Kb={runtime:"Preparing Lima\u2026",vm:"Starting Ubuntu\u2026",keyring:"Preparing the Antigravity keyring\u2026",cli:"Installing the provider CLI\u2026",checking:"Verifying the sandbox and shared folder\u2026",registering:"Saving the sandbox account\u2026"},ho={pending:"Provisioning sandbox",starting:"Starting sandbox",running:"Sandbox running",stopping:"Stopping sandbox",stopped:"Sandbox stopped",deleting:"Deleting sandbox",failed:"Sandbox operation failed",missing:"Sandbox VM missing",unknown:"Sandbox state unavailable",external:"Externally managed"},Jb={start:"Start sandbox",stop:"Stop sandbox",retry:"Retry creation",delete:"Delete sandbox"},Ed=new Set(["pending","starting","stopping","deleting"]),vo={unsupported:"Automatic sandbox creation is available on macOS 14 or later and on x86-64 or ARM64 Linux hosts.","linux-root":"Run the Godbot host as a regular Linux user to create sandboxes.","linux-tools":"Install QEMU, its EFI firmware, OpenSSH, curl, and tar on the Linux host.","linux-kvm":"Give the Linux user running Godbot access to /dev/kvm, then restart the host.","mac-vz":"This Mac host must support hardware virtualization to use Lima.","lima-home":"The host could not resolve the home folder used for sandbox instances.","lima-missing":"No trusted Lima runtime was found for sandbox inspection.","lima-lifecycle-unavailable":"Eligible registered Lima sandboxes can be stopped. Compatible stopped instances can also start on Apple Silicon. Automatic creation is unavailable.","lima-registration":"Godbot could not verify this sandbox registration against its management directory.","lima-backend":"The sandbox virtualization backend or registered filesystem does not match this host.","lima-status":"Godbot could not read the current sandbox state from Lima."};function Yb(e){let[t,n]=(0,F.useState)(null),[a,o]=(0,F.useState)(""),[r,s]=(0,F.useState)(""),[c,l]=(0,F.useState)(!1),[i,d]=(0,F.useState)(0),p=(0,F.useRef)(!1);(0,F.useEffect)(()=>{if(c)return;let b=!0,v=!1,f,y=async()=>{if(clearTimeout(f),!b||v||p.current||document.hidden)return;v=!0;let x=5e3;try{let S=await e.dispatch({action:"sandbox-setup"});if(!b||p.current)return;n(S),o(""),S.sandboxes.some(I=>Ed.has(I.status.state))&&(x=1200)}catch(S){b&&!p.current&&o(S.message)}finally{v=!1,b&&!document.hidden&&(f=setTimeout(y,x))}};return document.addEventListener("visibilitychange",y),y(),()=>{b=!1,clearTimeout(f),document.removeEventListener("visibilitychange",y)}},[e,i,c]);let m=t?.accounts.map(b=>b.id).join(",");(0,F.useEffect)(()=>{m!==void 0&&window.dispatchEvent(new Event(fn))},[m]);async function g(b,v){if(!p.current){p.current=!0,l(!0),s("");try{let f=await e.dispatch({action:b,...v});return b==="sandbox-settings-set"&&n(y=>({...y,...f})),f}catch(f){s(f.message)}finally{p.current=!1,l(!1),d(f=>f+1)}}}return{view:t,saving:c,problem:r||a,change:g,refresh:()=>d(b=>b+1),clearError:()=>s("")}}var jt=(e,t,n={})=>(0,F.createElement)("button",{type:"button",className:"bt-soft bt-soft-sm",onClick:t,...n},h(e)),Td=e=>(0,F.createElement)("button",{type:"button",className:"gb-pr-back",onClick:e},(0,F.createElement)(lr),h("Back to sandboxes")),Qb=e=>h(ho[e.state]??ho.unknown),Id=e=>(0,F.createElement)("span",{className:"gb-sandbox-status","data-state":e.state},Qb(e)),Na=(e,t)=>e.kinds.map(n=>t[n]?.name??n).join(" \xB7 ");function Xb({rows:e,byKind:t,inspect:n}){let[a,o]=(0,F.useState)(""),[r,s]=(0,F.useState)(""),c=a.trim().toLowerCase(),l=e.filter(i=>(!r||i.status.state===r)&&(!c||[i.name,i.id,Na(i,t),...i.workspaces.map(d=>d.hostPath)].some(d=>d.toLowerCase().includes(c))));return(0,F.createElement)("section",{className:"gb-pr-section","aria-label":h("Sandbox instances")},e.length?(0,F.createElement)("div",{className:"gb-pr-toolbar"},(0,F.createElement)("input",{type:"search",className:"bt-input",placeholder:h("Search sandboxes"),"aria-label":h("Search sandboxes"),value:a,onChange:i=>o(i.target.value)}),(0,F.createElement)("select",{className:"bt-input",value:r,"aria-label":h("Filter by state"),onChange:i=>s(i.target.value)},(0,F.createElement)("option",{value:""},h("All sandbox states")),Object.entries(ho).map(([i,d])=>(0,F.createElement)("option",{key:i,value:i},h(d))))):null,l.length?(0,F.createElement)("ul",{className:"bt-set-card gb-pr-list"},l.map(i=>(0,F.createElement)("li",{key:i.id,"data-sandbox-id":i.id},(0,F.createElement)("button",{type:"button",className:"gb-pr-row gb-sandbox-row",onClick:()=>n(i.id)},(0,F.createElement)("span",{className:"gb-pr-copy"},(0,F.createElement)("strong",null,i.name),(0,F.createElement)("small",null,Na(i,t)),i.workspaces[0]?(0,F.createElement)("small",{className:"gb-pr-subtitle",title:i.workspaces[0].hostPath},i.workspaces[0].hostPath):null),Id(i.status))))):(0,F.createElement)("p",{className:"bt-set-card gb-pr-box gb-pr-muted"},h(e.length?"No matching sandboxes.":"No sandboxes registered yet.")))}function Zb({initialKind:e,byKind:t,actions:n,run:a,locked:o,create:r}){let[s,c]=(0,F.useState)(e||""),[l,i]=(0,F.useState)(""),[d,p]=(0,F.useState)(""),m=(0,F.useRef)();return(0,F.createElement)("form",{className:"bt-set-card gb-pr-box gb-sandbox-create",onSubmit:b=>{b.preventDefault();let v=JSON.stringify([s,l,d]);m.current?.key!==v&&(m.current={key:v,id:crypto.randomUUID()}),r({kind:s,folder:l,name:d,requestId:m.current.id})}},(0,F.createElement)("h3",null,h("Create a sandbox")),(0,F.createElement)("label",{className:"gb-pr-copy"},h("Sandbox name"),(0,F.createElement)("input",{className:"bt-input",value:d,maxLength:100,placeholder:h("Optional sandbox name"),disabled:o,onChange:b=>p(b.target.value)})),(0,F.createElement)("label",{className:"gb-pr-copy"},h("Provider"),(0,F.createElement)("select",{className:"bt-input",name:"sandboxProvider",value:s,disabled:o,onChange:b=>c(b.target.value)},(0,F.createElement)("option",{value:"",disabled:!0},h("Choose a sandbox provider")),Object.entries(t).map(([b,v])=>(0,F.createElement)("option",{key:b,value:b},v.name)))),(0,F.createElement)("div",{className:"gb-pr-copy"},h("Shared project folder"),(0,F.createElement)(yi,{value:l,actions:n,run:a,onPick:i,wide:!0,disabled:o,fallbackLabel:h("New sandbox workspace")}),l?(0,F.createElement)("small",null,h("The sandbox can read and write the selected folder.")):null),(0,F.createElement)("p",{className:"gb-pr-muted"},h("The first setup downloads Lima, Ubuntu, and the selected CLI. This can take several minutes.")),(0,F.createElement)("div",{className:"gb-pr-actions"},(0,F.createElement)("button",{type:"submit",className:"bt-send bt-soft-sm",disabled:o||!s},h("Create automatically"))))}function eg({row:e,byKind:t,enabled:n,locked:a,openProvider:o,manage:r}){let{status:s}=e,c=s.message||(s.reason==="interrupted"?h("The host stopped during this operation."):vo[s.reason]?h(vo[s.reason]):Ed.has(s.state)&&s.phase?h(Kb[s.phase]??ho[s.state]):null),l=[["Sandbox ID",e.id],["Provider",Na(e,t)],...e.createdAt?[["Sandbox created at",new Date(e.createdAt).toLocaleString()]]:[],...s.updatedAt?[["Last sandbox operation",new Date(s.updatedAt).toLocaleString()]]:[],...e.bindings?[["Bound Bots",String(e.bindings)]]:[]];return(0,F.createElement)("section",{className:"bt-set-card gb-pr-box","data-sandbox-id":e.id},(0,F.createElement)("div",{className:"gb-pr-heading"},(0,F.createElement)("h3",null,e.name),Id(s)),c?(0,F.createElement)("p",{className:s.state==="failed"?"bt-danger":"gb-pr-muted",role:s.state==="failed"?"alert":"status"},c):null,(0,F.createElement)("dl",{className:"gb-sandbox-fields"},l.map(([i,d])=>(0,F.createElement)(F.Fragment,{key:i},(0,F.createElement)("dt",null,h(i)),(0,F.createElement)("dd",null,d)))),e.workspaces.map(i=>(0,F.createElement)("div",{key:i.hostPath,className:"gb-pr-copy"},(0,F.createElement)("small",null,h("Shared project folder")," \xB7 ",h(i.readOnly?"Read-only folder":"Read and write")),(0,F.createElement)("code",{className:"gb-pr-path"},i.hostPath))),e.active?(0,F.createElement)("p",{className:"gb-pr-muted"},h("This sandbox is in use.")):null,e.stoppedByUser?(0,F.createElement)("p",{className:"gb-pr-muted"},h("Start this sandbox to use its accounts again.")):null,e.attachmentPending?(0,F.createElement)("p",{className:"gb-pr-muted"},h("Add this sandbox in the provider account list.")):null,e.managed?null:(0,F.createElement)("p",{className:"gb-pr-muted"},h("Use the original runtime to manage this registered sandbox.")),(0,F.createElement)("div",{className:"gb-pr-actions"},e.actions.map(i=>jt(Jb[i],()=>r(i),{key:i,disabled:a,...i==="delete"?{className:"bt-soft bt-soft-sm bt-danger"}:{}})),n&&e.registered?e.kinds.map(i=>t[i]&&jt(e.kinds.length===1?"Open provider accounts":t[i].name,()=>o(t[i].route),{key:i})):null))}function Ad({client:e,builtins:t,actions:n,initialRoute:a,initialInstance:o,readOnly:r,run:s}){let c=Object.fromEntries(t.filter(oe=>Object.hasOwn(Jn,oe.route)).map(oe=>[Jn[oe.route],oe])),l=Jn[a],[i,d]=(0,F.useState)(o?"detail":l&&!r?"create":"list"),p=o??"",[m,g]=(0,F.useState)(!1),{view:b,saving:v,problem:f,change:y,refresh:x,clearError:S}=Yb(e),I=b?.sandboxes.find(oe=>oe.id===p),N=r||v,M=(oe,ne="")=>{if(oe==="detail")return n.openSettings("sandboxes",{instance:ne});if(i==="detail")return n.openSettings("sandboxes");S(),d(oe)},A=oe=>n.openSettings("local-agents",oe),$=h("Enable sandbox accounts"),z=async oe=>{let ne=await y("sandbox-create",oe);ne&&M("detail",ne.id)},W=async oe=>{if(oe==="delete"&&!m){g(!0);return}let ne=await y("sandbox-manage",{id:p,operation:oe,confirmed:m});oe==="delete"&&ne&&(g(!1),M("list"))};return(0,F.createElement)("div",{className:"gb-providers","data-godbot-sandbox-setup":!0},(0,F.createElement)("style",null,hn),f?(0,F.createElement)("div",{className:"bt-error",role:"alert"},f):null,b?(0,F.createElement)(F.Fragment,null,(0,F.createElement)("div",{className:"bt-set-card gb-pr-toggle"},(0,F.createElement)("span",{className:"gb-pr-copy"},(0,F.createElement)("strong",null,$),(0,F.createElement)("small",null,h("Run each isolated account in its own environment."))),(0,F.createElement)(cn,{on:b.enabled,label:$,disabled:N||b.creating,onChange:oe=>y("sandbox-settings-set",{enabled:oe})})),b.registryIssue?(0,F.createElement)("p",{className:"bt-error",role:"alert"},h("Check the sandbox account registry on the host.")):null,b.issue&&b.enabled?(0,F.createElement)("div",{className:"bt-set-card gb-pr-box gb-pr-muted"},(0,F.createElement)("p",null,h(vo[b.issue]??vo.unsupported)),b.issue==="linux-tools"?(0,F.createElement)("a",{href:"https://lima-vm.io/docs/config/vmtype/qemu/",target:"_blank",rel:"noreferrer"},h("Linux QEMU setup")):null,jt("Refresh",x)):null,i==="create"&&b.enabled&&b.available?(0,F.createElement)(F.Fragment,null,Td(()=>M("list")),(0,F.createElement)(Zb,{initialKind:l,byKind:c,actions:n,run:s,locked:N||b.creating||b.registryIssue,create:z})):i==="detail"?(0,F.createElement)(F.Fragment,null,Td(()=>M("list")),I?(0,F.createElement)(eg,{row:I,byKind:c,enabled:b.enabled,locked:N,openProvider:A,manage:W}):(0,F.createElement)("p",{className:"gb-pr-muted",role:"status"},h("This sandbox is unavailable."))):(0,F.createElement)(F.Fragment,null,(0,F.createElement)("div",{className:"gb-pr-heading"},(0,F.createElement)("h3",null,h("Sandbox instances")),(0,F.createElement)("div",{className:"gb-pr-actions"},jt("Refresh",x,{disabled:v}),b.enabled&&b.available&&!r?jt("Create a sandbox",()=>M("create"),{className:"bt-send bt-soft-sm",disabled:b.creating||b.registryIssue||v}):null)),(0,F.createElement)(Xb,{rows:b.sandboxes,byKind:c,inspect:oe=>M("detail",oe)}))):(0,F.createElement)(F.Fragment,null,(0,F.createElement)("p",{className:"gb-pr-muted",role:"status"},h("Loading sandboxes\u2026")),f?jt("Refresh",x):null),a?(0,F.createElement)("div",{className:"gb-pr-actions"},jt("Back to provider accounts",()=>A(a))):null,m&&I?(0,F.createElement)(qt,{title:h("Delete sandbox"),closeLabel:h("Close"),close:()=>g(!1)},(0,F.createElement)("div",{className:"gb-pr-box"},(0,F.createElement)("p",null,I.name),(0,F.createElement)("p",null,h("Deleting removes the virtual machine and its sign-in data. Shared project files are kept.")),f?(0,F.createElement)("p",{role:"alert",className:"bt-danger"},f):null,(0,F.createElement)("div",{className:"gb-pr-actions"},jt("Cancel",()=>g(!1)),jt("Delete sandbox",()=>{W("delete")},{disabled:N,className:"bt-soft bt-soft-sm bt-danger"})))):null)}var R=Re(Me(),1);var O=Re(Me(),1);var Rd={today:"\u4ECA\u65E5\uFF08UTC\uFF09",week:"\u8FD1 7 \u5929",month:"\u672C\u6708\uFF08UTC\uFF09"};function Ld(e,t){let n=t===null?"host":"sandbox";return e?.accounts?.find(a=>a.attribution===n&&a.accountId===t)}function zt(e){return!Number.isFinite(e)||e<0?"\u2014":new Intl.NumberFormat("zh-CN").format(e)}function Od(e){if(typeof e.usedPercent=="number"&&Number.isFinite(e.usedPercent)&&e.usedPercent>=0&&e.usedPercent<=100)return{value:e.usedPercent,label:"\u5DF2\u7528"};if(typeof e.remainingPercent=="number"&&Number.isFinite(e.remainingPercent)&&e.remainingPercent>=0&&e.remainingPercent<=100)return{value:e.remainingPercent,label:"\u5269\u4F59"}}function Pd(e,t){let n=t.label||t.id;if(e==="antigravity-statusline"){let o=/^(gemini|3p)-(5h|weekly)$/u.exec(t.id);if(o)return(o[1]==="gemini"?"Gemini":"\u7B2C\u4E09\u65B9\u6A21\u578B")+" \xB7 "+(o[2]==="5h"?"5 \u5C0F\u65F6":"7 \u5929")}let a=t.windowMinutes;if(e==="codex-app-server"&&Number.isSafeInteger(a)&&a>0){let o=a%1440===0?a/1440+" \u5929":a%60===0?a/60+" \u5C0F\u65F6":a+" \u5206\u949F";return n.replace(/ · (?:主要|次要)窗口$/u,"")+" \xB7 "+o}return n}function vn(e){if(!e)return"";let t=new Date(e);return Number.isNaN(t.getTime())?"":t.toLocaleString(void 0,{month:"short",day:"numeric",hour:"2-digit",minute:"2-digit"})}function Md(e=[],t="week"){let n=a=>!!(a.periods?.[t]?.reports||a.periods?.[t]?.unreported);return e.toSorted((a,o)=>Number(n(o))-Number(n(a))||(o.periods?.[t]?.tokens??0)-(a.periods?.[t]?.tokens??0)||+!!o.available-+!!a.available||a.name.localeCompare(o.name,"en")||a.route.localeCompare(o.route,"en"))}function Ca(e,t){return e==null?t?t+"\uFF08\u672C\u673A\uFF09":"\u672C\u673A\u8D26\u53F7":"\u6C99\u7BB1\u8D26\u53F7 \xB7 "+(t||e)}var Bd=e=>!!(e?.reports||e?.unreported),Dd=(e,t)=>(t.totals.tokens??0)-(e.totals.tokens??0)||(t.totals.unreported??0)-(e.totals.unreported??0)||e.key.localeCompare(t.key,"en");function _d(e,t){let n=[];for(let a of e?.providers??[])for(let o of a.accounts??[]){let r=o.periods?.[t];if(!Bd(r))continue;let s=o.attribution==="sandbox"?o.accountId:null;n.push({key:a.route+`
`+(s??""),route:a.route,name:a.name??a.route,account:Ca(s,o.name),totals:r})}return n.sort(Dd)}function jd(e,t){let n=new Map;for(let r of e?.providers??[])for(let s of r.accounts??[])for(let c of s.models??[]){let l=c.periods?.[t];if(!Bd(l))continue;let i=r.route+`
`+(c.model??""),d=n.get(i)??{key:i,route:r.route,agent:r.name??r.route,model:c.model??null,totals:{tokens:0,input:0,output:0,cacheRead:0,cacheWrite:0,reports:0,unreported:0}};for(let p of Object.keys(d.totals))d.totals[p]+=Number.isFinite(l[p])?l[p]:0;n.set(i,d)}let a=[...n.values()].sort(Dd),o=new Set(a.map(r=>r.route)).size>1;return a.map(r=>({...r,label:(r.model||"\u672A\u6807\u8BB0\u6A21\u578B")+(o?" \xB7 "+r.agent:"")}))}function zd(e,t,n){if(e)return t.find(a=>a.route===e)??(n?.route===e?{route:e,name:n.name??e,archived:n.archived===!0}:void 0)}var tg={"claude-usage":"Claude Code /usage","codex-app-server":"Codex app-server","antigravity-statusline":"Antigravity \u72B6\u6001\u680F","gemini-cli-model":"Gemini CLI /model"},ng={antigravity:"Antigravity",claude:"Claude Code",codex:"Codex",gemini:"Gemini CLI"},og={unchecked:"\u5C1A\u672A\u540C\u6B65",stale:"\u4E0A\u6B21\u8BFB\u6570","signed-out":"\u8D26\u53F7\u672A\u767B\u5F55",unavailable:"\u6682\u65E0\u989D\u5EA6\u6570\u636E"},ag={"not-authenticated":"\u8BF7\u5148\u767B\u5F55\u5F53\u524D\u8D26\u53F7\uFF0C\u518D\u5237\u65B0\u989D\u5EA6\u3002","not-reported":"\u5F53\u524D\u8D26\u53F7\u672A\u62A5\u544A\u53EF\u7528\u7684\u989D\u5EA6\u7A97\u53E3\u3002","source-unavailable":"\u6682\u65F6\u65E0\u6CD5\u4ECE\u8BE5\u8D26\u53F7\u8BFB\u53D6\u989D\u5EA6\u3002",unsupported:"\u6B64\u63D0\u4F9B\u5546\u672A\u5F00\u653E\u53EF\u8BFB\u53D6\u7684\u5B98\u65B9\u989D\u5EA6\u63A5\u53E3\u3002","identity-changed":"\u767B\u5F55\u8EAB\u4EFD\u5DF2\u53D8\u5316\uFF0C\u8BF7\u5237\u65B0\u5F53\u524D\u8D26\u53F7\u7684\u989D\u5EA6\u3002",expired:"\u4E0A\u6B21\u989D\u5EA6\u8BFB\u6570\u5DF2\u8FC7\u671F\uFF0C\u8BF7\u5237\u65B0\u3002"};function Ta(e,t,n){let[a,o]=(0,O.useState)(null),[r,s]=(0,O.useState)(""),[c,l]=(0,O.useState)(!1),i=(0,O.useRef)(0),d=(0,O.useCallback)(async(p=!1)=>{let m=++i.current;l(!0);try{let g=Date.now()+6e4;for(;m===i.current;){let b=await e("local-agent-usage",n===void 0?{refreshHistory:p}:{refreshHistory:p,botId:n});if(m!==i.current||(o(b),s(""),!p||!b.historyScanning||Date.now()>=g))break;await new Promise(v=>setTimeout(v,700))}}catch(g){m===i.current&&s(g?.message??String(g))}finally{m===i.current&&l(!1)}},[e,n]);return(0,O.useEffect)(()=>{if(t)return d(),()=>{i.current++}},[t,d]),{usage:a,loading:c,error:r,refresh:d}}function Ea({period:e,setPeriod:t}){return(0,O.createElement)("div",{role:"group","aria-label":"\u7528\u91CF\u7EDF\u8BA1\u5468\u671F",className:"gb-pr-periods"},Object.entries(Rd).map(([n,a])=>(0,O.createElement)("button",{key:n,type:"button","data-usage-period":n,"aria-pressed":n===e,onClick:()=>t(n)},a)))}function $t({totals:e}){return e?.reports?(0,O.createElement)("span",null,zt(e.tokens)," token"):(0,O.createElement)("span",{className:"gb-pr-muted"},e?.unreported?"\u672A\u62A5\u544A token \u6570":"\u6682\u65E0\u8BB0\u5F55")}function _n({totals:e}){if(!e?.reports&&!e?.unreported)return null;let t=[];return e.reports&&t.push(zt(e.reports)+" \u6761\u7528\u91CF\u8BB0\u5F55"),e.unreported&&t.push(zt(e.unreported)+" \u6761\u672A\u62A5\u544A token \u6570"),(0,O.createElement)("small",{className:"gb-pr-muted"},t.join(" \xB7 "))}function yo({totals:e}){return e?.reports?(0,O.createElement)("div",{className:"gb-pr-usage-numbers"},[["\u8F93\u5165","input"],["\u8F93\u51FA","output"],["\u7F13\u5B58\u8BFB\u53D6","cacheRead"],["\u7F13\u5B58\u5199\u5165","cacheWrite"]].map(([t,n])=>(0,O.createElement)("span",{key:n},t+" "+zt(e[n])))):null}function Ia({history:e}){if(!Array.isArray(e)||!e.some(n=>n.reports||n.unreported))return null;let t=Math.max(1,...e.map(n=>n.tokens||0));return(0,O.createElement)("details",null,(0,O.createElement)("summary",null,"\u8FD1 7 \u4E2A UTC \u65E5"),(0,O.createElement)("ol",{className:"gb-pr-days"},e.map(n=>(0,O.createElement)("li",{key:n.date},(0,O.createElement)("span",null,n.date.slice(5)),n.reports>0?(0,O.createElement)("progress",{max:t,value:n.tokens,"aria-label":n.date+" token"}):(0,O.createElement)("span"),(0,O.createElement)($t,{totals:n})))))}function $d({row:e,period:t}){let n=e?.periods?.[t];return(0,O.createElement)("div",{className:"gb-pr-usage-local","data-godbot-account-usage":!0},(0,O.createElement)("div",{className:"gb-pr-heading"},(0,O.createElement)("strong",null,"Godbot \u4F1A\u8BDD\u7528\u91CF"),(0,O.createElement)($t,{totals:n})),(n?.reports||n?.unreported)>0&&e.attribution!=="unknown"&&(0,O.createElement)("small",{className:"gb-pr-muted"},"\u6309\u8FD0\u884C\u73AF\u5883\u7D2F\u8BA1\u3002\u540C\u4E00\u73AF\u5883\u66F4\u6362\u767B\u5F55\u8D26\u53F7\u540E\uFF0C\u5386\u53F2\u8BB0\u5F55\u4ECD\u8BA1\u5165\u8FD9\u91CC\u3002"),(0,O.createElement)(_n,{totals:n}),(0,O.createElement)(Ia,{history:e?.history}),(0,O.createElement)(yo,{totals:n}),e?.models?.some(a=>a.periods?.[t]?.reports||a.periods?.[t]?.unreported)&&(0,O.createElement)("details",null,(0,O.createElement)("summary",null,"\u6309\u6A21\u578B\u67E5\u770B"),(0,O.createElement)("ul",{className:"gb-pr-model-totals"},e.models.filter(a=>a.periods?.[t]?.reports||a.periods?.[t]?.unreported).map(a=>(0,O.createElement)("li",{key:a.model},(0,O.createElement)("span",null,a.model||"\u672A\u6807\u8BB0\u6A21\u578B"),(0,O.createElement)($t,{totals:a.periods[t]}))))))}function rg({snapshot:e}){let t=Array.isArray(e.windows)?e.windows:[];return(0,O.createElement)("div",{className:"gb-pr-windows"},t.map(n=>{let a=n.disabled?void 0:Od(n),o=typeof n.remainingAmount=="number"&&Number.isFinite(n.remainingAmount),r=vn(n.resetsAt),s=Pd(e.source,n);return(0,O.createElement)("div",{key:n.id,className:"gb-pr-window","data-quota-window":n.id},(0,O.createElement)("div",{className:"gb-pr-heading"},(0,O.createElement)("span",null,s),(0,O.createElement)("strong",null,n.disabled?"\u672A\u542F\u7528":a?a.label+" "+zt(a.value)+"%":o?"\u5269\u4F59 "+zt(n.remainingAmount):"\u672A\u62A5\u544A\u6BD4\u4F8B")),a&&(0,O.createElement)("progress",{max:100,value:a.value,"aria-label":s+" "+a.label,"data-remaining":a.label==="\u5269\u4F59"?"true":void 0,"data-limited":(a.label==="\u5DF2\u7528"?a.value>=90:a.value<=10)?"true":void 0}),(r||o&&a)&&(0,O.createElement)("small",{className:"gb-pr-muted"},[r&&r+" \u91CD\u7F6E",o&&a&&"\u5269\u4F59\u989D\u5EA6 "+zt(n.remainingAmount)].filter(Boolean).join(" \xB7 ")))}))}function Aa({client:e,kind:t,id:n,disabled:a,readOnly:o}){let[r,s]=(0,O.useState)(null),[c,l]=(0,O.useState)(""),[i,d]=(0,O.useState)(!1),[p,m]=(0,O.useState)(!1),g=(0,O.useRef)(0),b=(0,O.useCallback)(async(N=!1)=>{let M=++g.current;d(N),m(!N),l("");try{let A=await e.dispatch({action:N?"provider-usage-refresh":"provider-usage",kind:t,accountId:n});if(M!==g.current)return;if(A?.kind!==t||A?.accountId!==n)throw Error("\u989D\u5EA6\u6765\u6E90\u4E0E\u6240\u9009\u8D26\u53F7\u4E0D\u4E00\u81F4\u3002");s(A)}catch(A){M===g.current&&l(A?.message??String(A))}finally{M===g.current&&(d(!1),m(!1))}},[e,t,n]);if((0,O.useEffect)(()=>(s(null),t&&b(),()=>{g.current++}),[b,t]),!t)return(0,O.createElement)("div",{className:"gb-pr-usage-official gb-pr-muted"},"\u5B98\u65B9\u989D\u5EA6 \xB7 \u6682\u65E0\u53EF\u8BFB\u53D6\u7684\u63A5\u53E3");let v=r?.status??"unchecked",f=v==="available"||v==="stale",y=f&&r?.credits,x=tg[r?.source]||ng[t],S=vn(r?.updatedAt),I=vn(r?.checkedAt);return(0,O.createElement)("section",{className:"gb-pr-usage-official","data-account-quota":!0,"data-quota-status":v,"aria-label":"\u5B98\u65B9\u989D\u5EA6"},(0,O.createElement)("div",{className:"gb-pr-heading"},(0,O.createElement)("strong",null,"\u5B98\u65B9\u989D\u5EA6",x&&(0,O.createElement)("small",{className:"gb-pr-muted"}," \xB7 "+x)),(0,O.createElement)("button",{type:"button",className:"bt-soft bt-soft-sm","data-account-action":"refresh-usage",disabled:a||o||i||p,onClick:()=>b(!0)},i?"\u6B63\u5728\u540C\u6B65\u2026":"\u5237\u65B0\u989D\u5EA6")),r?.plan&&f&&(0,O.createElement)("small",{className:"gb-pr-muted"},r.plan),v!=="available"&&(0,O.createElement)("small",{className:"gb-pr-muted",role:"status"},p?"\u6B63\u5728\u8BFB\u53D6\u5DF2\u4FDD\u5B58\u7684\u989D\u5EA6\u2026":[og[v],ag[r?.reason]].filter(Boolean).join(" \xB7 ")),f&&r?.windows?.length>0&&(0,O.createElement)(rg,{snapshot:r}),y&&(0,O.createElement)("span",{className:"gb-pr-muted"},y.unlimited?"\u79EF\u5206\u4F59\u989D \xB7 \u4E0D\u9650\u91CF":typeof y.balance=="number"?"\u79EF\u5206\u4F59\u989D \xB7 "+zt(y.balance):y.hasCredits===!0?"\u8D26\u53F7\u6709\u53EF\u7528\u79EF\u5206":y.hasCredits===!1?"\u8D26\u53F7\u65E0\u53EF\u7528\u79EF\u5206":null),(S||I)&&(0,O.createElement)("small",{className:"gb-pr-muted"},[S&&"\u4E0A\u6B21\u540C\u6B65 "+S,I&&r?.checkedAt!==r?.updatedAt&&"\u6700\u8FD1\u68C0\u67E5 "+I].filter(Boolean).join(" \xB7 ")),c&&(0,O.createElement)("small",{className:"bt-error",role:"alert"},c))}function Ra({client:e,route:t,accountId:n,consumption:a,period:o,disabled:r,readOnly:s,identityKey:c=""}){return(0,O.createElement)("div",{className:"gb-pr-account-usage"},(0,O.createElement)(Aa,{key:t+":"+(n??"")+":"+c,client:e,kind:ln(t),id:n,disabled:r,readOnly:s}),(0,O.createElement)($d,{row:Ld(a,n),period:o}))}function sg({rows:e,client:t,readOnly:n}){let a=e.filter(l=>ln(l.route)),[o,r]=(0,O.useState)(""),s=a.find(l=>l.route===o)??a.find(l=>l.accountCount||l.installed)??a[0];if(!s)return null;let c=s.accounts?.accounts.filter(l=>!l.removed&&(l.local||l.managed||l.inUse||l.identity?.status==="signed-in"))??[{id:null,local:!0,name:"\u672C\u673A",available:s.installed}];return(0,O.createElement)("section",{className:"gb-pr-section","data-official-quota-comparison":!0},(0,O.createElement)("div",{className:"gb-pr-heading"},(0,O.createElement)("h3",null,"\u8D26\u53F7\u989D\u5EA6"),(0,O.createElement)("label",null,(0,O.createElement)("select",{name:"usageProvider",className:"bt-input","aria-label":"\u989D\u5EA6\u63D0\u4F9B\u5546",value:s.route,onChange:l=>r(l.target.value)},a.map(l=>(0,O.createElement)("option",{key:l.route,value:l.route},l.name))))),(0,O.createElement)("div",{className:"bt-set-card"},c.map(l=>(0,O.createElement)("div",{key:s.route+":"+l.id,className:"gb-pr-quota-compare","data-quota-account":l.id??"local"},(0,O.createElement)("strong",null,l.name),(0,O.createElement)(Aa,{key:[l.identity?.email,l.identity?.checkedAt].join("|"),client:t,kind:ln(s.route),id:l.id,disabled:!l.available,readOnly:n})))))}function Ud({rows:e,usage:t,period:n,setPeriod:a,select:o,client:r,readOnly:s,AgentLogo:c,focusRoute:l}){let i=t.usage,d=Md(i?.providers,n),p=Math.max(1,...d.map(m=>m.periods?.[n]?.tokens??0));return(0,O.createElement)("section",{className:"gb-pr-section","data-provider-usage-overview":!0},(0,O.createElement)("div",{className:"gb-pr-heading"},(0,O.createElement)("h3",null,"Godbot \u4F1A\u8BDD\u7528\u91CF"),(0,O.createElement)("button",{type:"button",className:"bt-soft bt-soft-sm",onClick:()=>t.refresh(!s),disabled:t.loading},"\u5237\u65B0\u7EDF\u8BA1")),(0,O.createElement)(Ea,{period:n,setPeriod:a}),t.error&&(0,O.createElement)("small",{className:"bt-error",role:"alert"},t.error),i?.historyScanning&&(0,O.createElement)("small",{className:"gb-pr-muted",role:"status"},"\u6B63\u5728\u8BFB\u53D6\u5386\u53F2\u4F1A\u8BDD\uFF0C\u5F53\u524D\u663E\u793A\u5DF2\u6536\u5F55\u7684\u8BB0\u5F55\u3002"),i?.ledgerStatus==="unavailable"&&(0,O.createElement)("small",{className:"gb-pr-muted",role:"status"},"\u56E2\u961F\u7528\u91CF\u8D26\u672C\u6682\u4E0D\u53EF\u8BFB\uFF0C\u4EE5\u4E0B\u4E3A\u5F53\u524D\u53EF\u53D6\u5F97\u7684\u8BB0\u5F55\u3002"),i&&(0,O.createElement)("div",{className:"bt-set-card gb-pr-box"},(0,O.createElement)("div",{className:"gb-pr-heading"},(0,O.createElement)("strong",null,"\u5168\u90E8\u672C\u5730 Agent"),(0,O.createElement)($t,{totals:i.totals?.[n]})),(0,O.createElement)(yo,{totals:i.totals?.[n]}),(0,O.createElement)(_n,{totals:i.totals?.[n]})),d.length?(0,O.createElement)("ul",{className:"bt-set-card gb-pr-list"},d.map(m=>{let g=m.periods?.[n],b=m.archived?"\u5386\u53F2 Agent":m.available?"":"\u672C\u673A\u672A\u68C0\u6D4B\u5230 CLI";return(0,O.createElement)("li",{key:m.route},(0,O.createElement)("button",{className:"gb-pr-row gb-pr-usage-summary",type:"button","data-usage-provider":m.route,ref:v=>{v&&l.current===m.route&&(v.focus(),l.current=null)},onClick:()=>o(m.route)},(0,O.createElement)(c,{route:m.route,name:m.name,size:28}),(0,O.createElement)("span",{className:"gb-pr-copy"},(0,O.createElement)("strong",null,m.name),b&&(0,O.createElement)("small",{className:"gb-pr-muted"},b),g?.reports>0&&(0,O.createElement)(_n,{totals:g})),(0,O.createElement)("span",{className:"gb-pr-usage-amount"},(0,O.createElement)($t,{totals:g}),g?.tokens>0&&(0,O.createElement)("progress",{max:p,value:g.tokens,"aria-hidden":!0})),(0,O.createElement)("span",{"aria-hidden":!0},"\u203A")))})):!t.error&&(0,O.createElement)("p",{className:"gb-pr-muted",role:"status"},i?"\u6682\u65E0\u672C\u5730 Agent\u3002":"\u6B63\u5728\u8BFB\u53D6\u7EDF\u8BA1\u2026"),i?.asOf&&(0,O.createElement)("small",{className:"gb-pr-muted"},"\u66F4\u65B0\u4E8E "+vn(i.asOf)),(0,O.createElement)(sg,{rows:e,client:r,readOnly:s}))}function qd({client:e,call:t,AgentLogo:n,botId:a,readOnly:o,openAll:r}){let[s,c]=(0,O.useState)("week"),l=Ta(t,!0,a),i=l.usage,d=i?.agent,p=i?.totals?.[s],m=_d(i,s),g=jd(i,s),b=d&&Ca(d.accountId,d.accountName);return(0,O.createElement)("div",{className:"gb-providers gb-bot-usage","data-godbot-bot-usage":a},(0,O.createElement)("style",null,hn),d?(0,O.createElement)("div",{className:"gb-pr-title","data-bot-agent":d.route},(0,O.createElement)(n,{route:d.route,name:d.name,size:32}),(0,O.createElement)("span",{className:"gb-pr-copy"},(0,O.createElement)("strong",null,d.name),(0,O.createElement)("small",{"data-bot-agent-account":d.accountId??"local"},["\u5F53\u524D\u8FD0\u884C\u8D26\u53F7",b,!d.available&&"\u5F53\u524D\u4E0D\u53EF\u7528"].filter(Boolean).join(" \xB7 ")))):i&&(0,O.createElement)("p",{className:"gb-pr-muted",role:"status"},"\u8FD9\u4E2A Bot \u5F53\u524D\u6CA1\u6709\u4F7F\u7528\u672C\u5730 Agent\uFF0C\u4E0B\u9762\u662F\u5B83\u4E4B\u524D\u7528\u672C\u5730 Agent \u7684\u8BB0\u5F55\u3002"),(0,O.createElement)("section",{className:"gb-pr-section","data-bot-usage-totals":!0},(0,O.createElement)("div",{className:"gb-pr-heading"},(0,O.createElement)("h3",null,"\u8FD9\u4E2A Bot \u7684\u4F1A\u8BDD\u7528\u91CF"),(0,O.createElement)("button",{type:"button",className:"bt-soft bt-soft-sm","data-usage-action":"refresh",onClick:()=>l.refresh(!o),disabled:l.loading},"\u5237\u65B0\u7EDF\u8BA1")),(0,O.createElement)(Ea,{period:s,setPeriod:c}),l.error&&(0,O.createElement)("small",{className:"bt-error",role:"alert"},l.error),i?.historyScanning&&(0,O.createElement)("small",{className:"gb-pr-muted",role:"status"},"\u6B63\u5728\u8BFB\u53D6\u5386\u53F2\u4F1A\u8BDD\uFF0C\u5F53\u524D\u663E\u793A\u5DF2\u6536\u5F55\u7684\u8BB0\u5F55\u3002"),i?.ledgerStatus==="unavailable"&&(0,O.createElement)("small",{className:"gb-pr-muted",role:"status"},"\u56E2\u961F\u7528\u91CF\u8D26\u672C\u6682\u4E0D\u53EF\u8BFB\uFF0C\u4EE5\u4E0B\u4E3A\u5F53\u524D\u53EF\u53D6\u5F97\u7684\u8BB0\u5F55\u3002"),i?(0,O.createElement)("div",{className:"bt-set-card gb-pr-box"},(0,O.createElement)("div",{className:"gb-bot-usage-total","data-bot-usage-total":s},(0,O.createElement)($t,{totals:p})),(0,O.createElement)(yo,{totals:p}),(0,O.createElement)(_n,{totals:p}),m.length>1&&(0,O.createElement)("details",null,(0,O.createElement)("summary",null,"\u6309 Agent \u548C\u8D26\u53F7\u67E5\u770B"),(0,O.createElement)("ul",{className:"gb-pr-model-totals"},m.map(v=>(0,O.createElement)("li",{key:v.key,"data-bot-usage-agent":v.route},(0,O.createElement)("span",null,v.name+" \xB7 "+v.account),(0,O.createElement)($t,{totals:v.totals}))))),g.length>0&&(0,O.createElement)("details",null,(0,O.createElement)("summary",null,"\u6309\u6A21\u578B\u67E5\u770B"),(0,O.createElement)("ul",{className:"gb-pr-model-totals"},g.map(v=>(0,O.createElement)("li",{key:v.key},(0,O.createElement)("span",null,v.label),(0,O.createElement)($t,{totals:v.totals}))))),(0,O.createElement)(Ia,{history:i.history})):!l.error&&(0,O.createElement)("p",{className:"gb-pr-muted",role:"status"},"\u6B63\u5728\u8BFB\u53D6\u7EDF\u8BA1\u2026"),i?.asOf&&(0,O.createElement)("small",{className:"gb-pr-muted"},"\u5305\u62EC\u5B83\u7684\u79C1\u804A\u3001\u7FA4\u804A\u548C\u66F4\u65E9\u7684\u4F1A\u8BDD\u6BB5\uFF0C\u4E0D\u542B\u5176\u4ED6 Bot\u3002\u66F4\u65B0\u4E8E "+vn(i.asOf))),d?.quotaSupported&&(0,O.createElement)("section",{className:"gb-pr-section","data-bot-quota":!0},(0,O.createElement)(Aa,{key:d.route+":"+(d.accountId??""),client:e,kind:ln(d.route),id:d.accountId,disabled:!d.available,readOnly:o}),(0,O.createElement)("small",{className:"gb-pr-muted"},"\u989D\u5EA6\u5C5E\u4E8E"+b+"\uFF0C\u7528\u540C\u4E00\u8D26\u53F7\u7684\u5176\u4ED6 Bot \u4E5F\u4F1A\u6D88\u8017\u3002")),r&&(0,O.createElement)("button",{type:"button",className:"gb-pr-back gb-bot-usage-all","data-usage-action":"all",onClick:r},"\u67E5\u770B\u5168\u90E8\u672C\u5730 Agent \u7528\u91CF",(0,O.createElement)("span",{"aria-hidden":!0}," \u203A")))}function La({provider:e,period:t,setPeriod:n,usageError:a,history:o=!1,accountList:r=[]}){let s=e?.periods?.[t];if(o){let c=(e?.accounts??[]).filter(l=>(l.attribution==="unknown"||l.attribution==="sandbox"&&!r.some(i=>i.id===l.accountId&&!i.removed))&&(l.periods?.[t]?.reports||l.periods?.[t]?.unreported));return c.length?(0,O.createElement)("details",{className:"gb-pr-extra"},(0,O.createElement)("summary",null,"\u5386\u53F2\u8D26\u53F7\u4E0E\u672A\u5F52\u5C5E\u7684\u8BB0\u5F55"),c.map(l=>(0,O.createElement)("div",{key:l.attribution+":"+l.accountId},(0,O.createElement)("strong",null,l.attribution==="unknown"?"\u672A\u5F52\u5C5E\u8D26\u53F7":l.accountId),(0,O.createElement)($d,{row:l,period:t})))):null}return(0,O.createElement)("div",{className:"gb-pr-section"},(0,O.createElement)("div",{className:"gb-pr-heading"},(0,O.createElement)("h4",null,"\u63D0\u4F9B\u5546\u4F1A\u8BDD\u7528\u91CF"),(0,O.createElement)($t,{totals:s})),(0,O.createElement)(Ea,{period:t,setPeriod:n}),(0,O.createElement)(yo,{totals:s}),(0,O.createElement)(_n,{totals:s}),(0,O.createElement)(Ia,{history:e?.history}),a&&(0,O.createElement)("small",{className:"bt-error",role:"alert"},a))}var Fd=e=>e?.message||String(e);function ft({children:e,...t}){return(0,R.createElement)("button",{type:"button",className:"bt-soft bt-soft-sm",...t},e)}function Wd({value:e,opened:t}){let[n,a]=(0,R.useState)(!1),[o,r]=(0,R.useState)("");return(0,R.createElement)("div",{className:"gb-pr-commands"},(0,R.createElement)("span",{className:"gb-pr-hint",role:"status"},t?"\u5DF2\u6253\u5F00\u5BBF\u4E3B\u7EC8\u7AEF\uFF0C\u8BF7\u5B8C\u6210\u767B\u5F55\u540E\u6838\u9A8C\u8EAB\u4EFD\u3002":"\u5728\u8FD0\u884C Godbot Host \u7684\u4EA4\u4E92\u7EC8\u7AEF\u767B\u5F55"),(0,R.createElement)("code",{"data-account-login-command":!0},e),(0,R.createElement)("div",{className:"gb-pr-actions"},(0,R.createElement)(ft,{onClick:async()=>{try{await navigator.clipboard.writeText(e),a(!0),r("")}catch{r("\u8BF7\u9009\u4E2D\u4E0A\u65B9\u547D\u4EE4\u5E76\u590D\u5236\u3002")}}},n?"\u5DF2\u590D\u5236":"\u590D\u5236\u547D\u4EE4"),o&&(0,R.createElement)("small",{role:"status"},o)))}function ig({account:e,provider:t,kind:n,change:a,busy:o,readOnly:r,usageProps:s,SignIn:c,route:l,name:i,refresh:d}){let[p,m]=(0,R.useState)(!1),[g,b]=(0,R.useState)(""),[v,f]=(0,R.useState)(null),[y,x]=(0,R.useState)(!1),[S,I]=(0,R.useState)(!1),N=e.local&&typeof c=="function"&&!!l,M=t.defaultAvailable!==!1&&e.id===t.defaultAccountId,A=e.identity??{},$=e.available!==!1,z=A.checkedAt&&new Date(A.checkedAt),W=e.local?"\u672C\u673A":e.slotName,oe=Mr[A.status]??"\u5C1A\u672A\u6838\u9A8C",ne=(ie,Le)=>a("provider-account-"+ie,{kind:n,accountId:e.id,...Le}),se=(ie,Le,Y,be)=>(0,R.createElement)(ft,{"data-account-action":ie,disabled:o||r||be,onClick:Y},Le);return(0,R.createElement)("article",{className:"gb-pr-account","data-account-id":e.id??"local","data-account-default":String(M)},(0,R.createElement)("div",{className:"gb-pr-account-head"},(0,R.createElement)("div",{className:"gb-pr-copy"},(0,R.createElement)("strong",null,e.name||W),(0,R.createElement)("small",{"data-account-identity":!0},[oe,A.email&&A.email!==e.name&&A.email,e.local&&!$&&"\u672C\u673A\u672A\u68C0\u6D4B\u5230 CLI"].filter(Boolean).join(" \xB7 "))),M?(0,R.createElement)("span",{className:"gb-pr-default"},"\u9ED8\u8BA4\u8D26\u53F7"):se("default","\u8BBE\u4E3A\u9ED8\u8BA4",()=>ne("default"),!$)),(0,R.createElement)("div",{className:"gb-pr-actions"},se("check","\u6838\u9A8C\u8EAB\u4EFD",()=>ne("check"),!$),A.status!=="signed-in"&&se("login","\u767B\u5F55",async()=>{if(N){f(null),I(!0);return}let ie=await ne("login",{open:!0});ie&&f(ie)},!$)),(0,R.createElement)("details",{className:"gb-pr-more"},(0,R.createElement)("summary",{"data-account-action":"more"},"\u66F4\u591A\u64CD\u4F5C"),(0,R.createElement)("div",{className:"gb-pr-extra"},!e.local&&(0,R.createElement)("small",{className:"gb-pr-muted"},["\u9694\u79BB\u73AF\u5883",W,e.id].filter(Boolean).join(" \xB7 ")),z&&!Number.isNaN(z.getTime())&&(0,R.createElement)("small",{className:"gb-pr-muted"},"\u4E0A\u6B21\u6838\u9A8C \xB7 "+z.toLocaleString()),(0,R.createElement)("div",{className:"gb-pr-actions"},se("login-command","\u67E5\u770B\u767B\u5F55\u547D\u4EE4",async()=>{let ie=await ne("login");ie&&f(ie)},!$),A.status==="signed-in"&&se("login","\u91CD\u65B0\u767B\u5F55",async()=>{if(N){f(null),I(!0);return}let ie=await ne("login",{open:!0});ie&&f(ie)},!$),!p&&se("edit","\u7F16\u8F91\u540D\u79F0",()=>{b(e.customName??""),m(!0)}),!e.local&&!y&&se("remove","\u79FB\u51FA\u8D26\u53F7\u5217\u8868",()=>x(!0))),y&&(0,R.createElement)("div",{className:"gb-pr-extra"},(0,R.createElement)("small",{className:"gb-pr-muted"},"\u4ECE\u6B64\u63D0\u4F9B\u5546\u7684\u8D26\u53F7\u5217\u8868\u79FB\u51FA\u3002\u6C99\u7BB1\u767B\u5F55\u548C\u5DF2\u6709 Bot \u4F1A\u8BDD\u4F1A\u4FDD\u7559\u3002"),(0,R.createElement)("div",{className:"gb-pr-actions"},se("remove-confirm","\u786E\u8BA4\u79FB\u51FA",()=>ne("remove")),(0,R.createElement)(ft,{disabled:o,onClick:()=>x(!1)},"\u53D6\u6D88"))),p&&(0,R.createElement)("form",{className:"gb-pr-edit",onSubmit:async ie=>{ie.preventDefault(),await ne("save",{name:g.trim()})&&m(!1)}},(0,R.createElement)("label",null,"\u8D26\u53F7\u540D\u79F0",(0,R.createElement)("input",{className:"bt-input",autoFocus:!0,name:"accountAlias",value:g,maxLength:120,placeholder:e.slotName||e.name,disabled:o,onChange:ie=>b(ie.target.value)})),(0,R.createElement)("button",{type:"submit",className:"bt-send bt-soft-sm","data-account-action":"save",disabled:o||r},"\u4FDD\u5B58"),(0,R.createElement)(ft,{onClick:()=>m(!1),disabled:o},"\u53D6\u6D88")),e.workspaces?.length>0&&(0,R.createElement)("div",{className:"gb-pr-paths"},(0,R.createElement)("strong",null,"\u5DF2\u6388\u6743\u76EE\u5F55"),e.workspaces.map(ie=>(0,R.createElement)("div",{key:ie.hostPath},(0,R.createElement)("code",null,ie.hostPath),(0,R.createElement)("small",{className:"gb-pr-muted"},ie.readOnly?" \xB7 \u53EA\u8BFB":" \xB7 \u8BFB\u5199"),(0,R.createElement)("div",null,(0,R.createElement)("code",{className:"gb-pr-muted"},ie.guestPath))))))),(0,R.createElement)(Ra,{...s,accountId:e.id,disabled:!$||o,readOnly:r,identityKey:[A.status,A.email,A.checkedAt].join("|")}),v?.command&&(0,R.createElement)(Wd,{key:v.command,value:v.command,opened:v.opened}),S&&N&&(0,R.createElement)(c,{route:l,name:i,onDone:()=>{ne("check").then(()=>d?.())},onClose:()=>I(!1)}))}function lg({row:e,change:t,busy:n,readOnly:a,enabled:o,usageProps:r,SignIn:s,refresh:c,openSandboxSettings:l}){let[i,d]=(0,R.useState)(!1),[p,m]=(0,R.useState)(""),[g,b]=(0,R.useState)(""),v=e.accounts.accounts,f=v.filter(N=>!N.removed&&(N.local||N.inUse||N.managed||N.identity?.status==="signed-in")),y=v.filter(N=>!f.includes(N)),x=y.find(N=>N.id===p)??y[0],S=y.filter(N=>!N.removed),I=N=>(0,R.createElement)(ig,{key:N.id===null?"host":"slot-"+N.id,account:N,provider:e.accounts,kind:e.kind,change:t,busy:n,readOnly:a,usageProps:r,SignIn:s,route:e.route,name:e.name,refresh:c});return(0,R.createElement)("section",{className:"gb-pr-section"},(0,R.createElement)("div",{className:"gb-pr-heading"},(0,R.createElement)("h4",null,"\u8FD0\u884C\u8D26\u53F7"),!a&&(0,R.createElement)(ft,{"data-agent-action":"add-account",disabled:n||i,onClick:()=>{m(y[0]?.id??""),b(""),d(!0)}},"\u6DFB\u52A0\u8D26\u53F7")),i&&(0,R.createElement)("div",{className:"bt-set-card gb-pr-box"},x?(0,R.createElement)("form",{className:"gb-pr-edit",onSubmit:async N=>{N.preventDefault(),await t("provider-account-save",{kind:e.kind,accountId:x.id,name:g.trim()})&&d(!1)}},(0,R.createElement)("label",null,"\u9694\u79BB\u73AF\u5883",(0,R.createElement)("select",{className:"bt-input",name:"accountSlot",value:x.id,onChange:N=>m(N.target.value)},y.map(N=>(0,R.createElement)("option",{key:N.id,value:N.id},N.slotName)))),(0,R.createElement)("label",null,"\u8D26\u53F7\u540D\u79F0",(0,R.createElement)("input",{className:"bt-input",name:"accountAlias",value:g,onChange:N=>b(N.target.value),maxLength:120,placeholder:"\u53EF\u9009"})),(0,R.createElement)("button",{type:"submit",className:"bt-send bt-soft-sm","data-account-action":"save",disabled:n},"\u4FDD\u5B58"),(0,R.createElement)(ft,{onClick:()=>d(!1),disabled:n},"\u53D6\u6D88")):(0,R.createElement)(R.Fragment,null,(0,R.createElement)("small",{className:"gb-pr-muted",role:"status"},o?h("There is no sandbox available for {provider}. Create one in Sandbox settings.",{provider:e.name}):h("Enable sandbox accounts and create an environment in Sandbox settings.")),(0,R.createElement)("div",{className:"gb-pr-actions"},l&&(0,R.createElement)(ft,{"data-agent-action":"sandbox-settings",onClick:()=>l(e.route)},h("Open Sandbox settings")),(0,R.createElement)(ft,{onClick:()=>d(!1)},"\u5173\u95ED")))),e.accounts.defaultAvailable===!1&&(0,R.createElement)("p",{className:"gb-pr-hint",role:"status"},"\u5F53\u524D\u9ED8\u8BA4\u8D26\u53F7\u5DF2\u4E0D\u53EF\u7528\uFF0C\u8BF7\u91CD\u65B0\u9009\u62E9\u9ED8\u8BA4\u8D26\u53F7\u3002"),(0,R.createElement)("div",{className:"bt-set-card"},f.map(I)),S.length>0&&(0,R.createElement)("details",{className:"gb-pr-missing"},(0,R.createElement)("summary",{"data-agent-action":"show-environments"},"\u53EF\u7528\u9694\u79BB\u73AF\u5883\uFF08"+S.length+"\uFF09"),(0,R.createElement)("div",{className:"bt-set-card"},S.map(I))))}function cg({row:e,AgentLogo:t,AgentForm:n,back:a,section:o,change:r,customAction:s,busy:c,readOnly:l,refresh:i,enabled:d,client:p,consumption:m,period:g,setPeriod:b,usageError:v,SignIn:f,openSandboxSettings:y}){let[x,S]=(0,R.useState)(""),[I,N]=(0,R.useState)(!1),M=typeof f=="function"&&e.signInMethods?.length>0,[A,$]=(0,R.useState)(!1),[z,W]=(0,R.useState)(!1),oe=(0,R.useRef)(null);(0,R.useEffect)(()=>{oe.current?.focus()},[]);let ne=o==="usage"?"\u5168\u90E8\u7528\u91CF":"\u63D0\u4F9B\u5546\u5217\u8868";return(0,R.createElement)("section",{className:"gb-pr-detail","data-provider-detail":e.route,"aria-label":e.name},(0,R.createElement)("button",{type:"button",className:"gb-pr-back",onClick:a,"aria-label":"\u8FD4\u56DE"+ne},(0,R.createElement)(Lo,{name:"back",size:15}),ne),(0,R.createElement)("div",{className:"gb-pr-title"},(0,R.createElement)(t,{route:e.route,name:e.name,size:36}),(0,R.createElement)("h3",{ref:oe,tabIndex:-1},e.name)),(0,R.createElement)(La,{provider:m,period:g,setPeriod:b,usageError:v}),!e.archived&&(0,R.createElement)("section",{className:"gb-pr-section"},(0,R.createElement)("h4",null,e.custom?"\u81EA\u5B9A\u4E49 ACP":"\u672C\u673A CLI"),(0,R.createElement)("div",{className:"bt-set-card gb-pr-box"},e.custom?(0,R.createElement)(R.Fragment,null,(0,R.createElement)("code",{className:"gb-pr-path"},[e.command,...e.args??[]].join(" ")),A?(0,R.createElement)(n,{initial:e,close:()=>$(!1),submit:se=>s("local-agent-update",{id:e.id,...se})}):(0,R.createElement)("div",{className:"gb-pr-actions"},(0,R.createElement)(ft,{"data-agent-action":"edit-custom",disabled:c||l,onClick:()=>$(!0)},"\u7F16\u8F91"),(0,R.createElement)(ft,{"data-agent-action":"remove-custom",disabled:c||l,onClick:async()=>{if(!z)return W(!0);await r("remove-custom",{id:e.id})&&a()}},z?"\u786E\u8BA4\u79FB\u9664":"\u79FB\u9664"),z&&(0,R.createElement)(ft,{onClick:()=>W(!1)},"\u53D6\u6D88"))):(0,R.createElement)(R.Fragment,null,(0,R.createElement)("div",{className:"gb-pr-inline"},(0,R.createElement)("strong",null,e.installed?"\u5DF2\u68C0\u6D4B\u5230":"\u672A\u68C0\u6D4B\u5230"),e.version&&(0,R.createElement)("span",{className:"gb-pr-muted"},e.version)),(0,R.createElement)("code",{className:"gb-pr-path"},e.path||e.command),!e.installed&&(0,R.createElement)("div",{className:"gb-pr-hint"},"\u5B89\u88C5 CLI \u540E\u5237\u65B0\uFF0C\u5373\u53EF\u5728\u672C\u673A\u4F7F\u7528\u3002 ",(0,R.createElement)("a",{href:Br(e.kind),target:"_blank",rel:"noreferrer"},e.kind?"\u5B89\u88C5\u6307\u5357":"\u67E5\u770B ACP \u5B89\u88C5\u76EE\u5F55")),(0,R.createElement)("div",{className:"gb-pr-actions"},(0,R.createElement)(ft,{"data-agent-action":"refresh",disabled:c,onClick:i},"\u5237\u65B0\u68C0\u6D4B"),!e.accounts&&e.installed&&e.signIn&&e.signedIn!==!0&&(0,R.createElement)(ft,{"data-agent-action":"sign-in",onClick:()=>{M?(S(""),N(!0)):S(e.signIn)}},"\u767B\u5F55")),typeof e.signedIn=="boolean"&&(0,R.createElement)("span",{className:"gb-pr-muted"},e.signedIn?"CLI \u5DF2\u767B\u5F55":"CLI \u672A\u767B\u5F55"),x&&(0,R.createElement)(Wd,{value:x}),I&&M&&(0,R.createElement)(f,{route:e.route,name:e.name,command:e.signIn,onDone:()=>{i()},onClose:()=>N(!1)})))),e.accounts?(0,R.createElement)(lg,{row:e,change:r,busy:c,readOnly:l,enabled:d,SignIn:f,refresh:i,openSandboxSettings:y,usageProps:{client:p,route:e.route,consumption:m,period:g}}):(0,R.createElement)(Ra,{client:p,route:e.route,accountId:null,consumption:m,period:g,disabled:!e.installed,readOnly:l}),(0,R.createElement)(La,{provider:m,period:g,history:!0,accountList:e.accounts?.accounts??[]}))}function dg({rows:e,AgentLogo:t,select:n,focusRoute:a}){return(0,R.createElement)("ul",{className:"bt-set-card gb-pr-list"},e.map(o=>{let r=o.accounts,s=r?.defaultAvailable!==!1&&r?.accounts.find(d=>d.id===r.defaultAccountId),c=o.builtin?h("Built-in agent"):s?.id?"\u9996\u9009 \xB7 "+s.name:s?.identity?.email||o.path||(o.custom?o.command:"\u672C\u673A\u672A\u68C0\u6D4B\u5230 CLI"),l=typeof o.signedIn=="boolean"?o.signedIn?"\u672C\u673A\u5DF2\u767B\u5F55":"\u672C\u673A\u672A\u767B\u5F55":"",i=String(o.version??"").replace(/\s*\([^)]*\)\s*$/u,"").trim();return(0,R.createElement)("li",{key:o.route},(0,R.createElement)("button",{type:"button",className:"gb-pr-row","data-provider-route":o.route,ref:d=>{d&&a.current===o.route&&(d.focus(),a.current=null)},onClick:()=>n(o.route)},(0,R.createElement)(t,{route:o.route,name:o.name,size:30}),(0,R.createElement)("span",{className:"gb-pr-copy"},(0,R.createElement)("span",{className:"gb-pr-name"},o.name,i&&(0,R.createElement)("small",{className:"gb-pr-version"},i)),(0,R.createElement)("small",{className:"gb-pr-subtitle",title:c},c)),(0,R.createElement)("span",{className:"gb-pr-row-end"},o.accountCount?o.accountCount+" \u4E2A\u9694\u79BB\u8D26\u53F7":l,(0,R.createElement)("span",{"aria-hidden":!0},"\u203A"))))}))}function Gd({client:e,call:t,builtins:n,AgentLogo:a,AgentForm:o,readOnly:r,SignIn:s,initialSection:c="providers",initialRoute:l="",onNavigate:i,openSandboxSettings:d,builtin:p,builtinSettings:m}){let[g,b]=(0,R.useState)(null),[v,f]=(0,R.useState)(null),[y,x]=(0,R.useState)(!1),[S,I]=(0,R.useState)(""),[N,M]=(0,R.useState)(""),[A,$]=(0,R.useState)(!1),[z,W]=(0,R.useState)(!0),[oe,ne]=(0,R.useState)("week"),se=!!(p&&l===p.route),ie=Ta(t,c==="usage"||!!(l&&!se)),Le=(0,R.useRef)(null),Y=(0,R.useRef)(null),be=(0,R.useRef)(0),Oe=(0,R.useRef)(!1),ve=(0,R.useRef)(!1),ze=(0,R.useCallback)(async(K=!1)=>{let L=++be.current;W(!0);let[G,qe]=await Promise.allSettled([t(K?"local-agent-refresh":"local-agents"),e.dispatch({action:"provider-accounts"})]);!ve.current||L!==be.current||(G.status==="fulfilled"&&b(G.value),qe.status==="fulfilled"&&f(qe.value),M([G,qe].filter($e=>$e.status==="rejected").map($e=>Fd($e.reason)).join(" \xB7 ")),W(!1))},[e,t]);(0,R.useEffect)(()=>{if(se){Y.current?.focus();return}return ve.current=!0,ze(),()=>{ve.current=!1,be.current++}},[ze,se]);async function je(K,L){await t(K,L),await ze()}async function Ve(K,L={}){if(!(Oe.current||r)){Oe.current=!0,$(!0),M("");try{if(K==="remove-custom")return await je("local-agent-remove",L),!0;let G=await e.dispatch({action:K,...L});return ve.current?(K==="provider-account-login"||(++be.current,f(G),W(!1),window.dispatchEvent(new Event(fn))),G):void 0}catch(G){ve.current&&M(Fd(G))}finally{Oe.current=!1,ve.current&&$(!1)}}}let ge=Pr(n,g,v),ke=ie.usage?.providers?.find(K=>K.route===l),Pe=zd(l,ge,ke),B=S.trim().toLowerCase(),k=(p?[{...p,builtin:!0},...ge]:ge).filter(K=>[K.name,K.route,K.command].some(L=>L?.toLowerCase().includes(B))),C=k.filter(K=>K.builtin||K.installed||K.isolated||K.custom||K.kind),D=k.filter(K=>!C.includes(K)),U=K=>i(c,K),Z=()=>{Le.current=l,U("")},le=()=>ze(!0),xe=K=>(0,R.createElement)(dg,{rows:K,AgentLogo:a,select:U,focusRoute:Le});return(0,R.createElement)("div",{className:"gb-providers","data-godbot-provider-agents":!0},(0,R.createElement)("style",null,hn),se?(0,R.createElement)("section",{className:"gb-pr-detail","data-provider-detail":p.route,"aria-label":p.name},(0,R.createElement)("button",{type:"button",className:"gb-pr-back",onClick:Z,"aria-label":h("Back to local agents")},(0,R.createElement)(Lo,{name:"back",size:15}),h("Local agents")),(0,R.createElement)("div",{className:"gb-pr-title"},(0,R.createElement)(a,{route:p.route,name:p.name,size:36}),(0,R.createElement)("h3",{ref:Y,tabIndex:-1},p.name)),m()):(0,R.createElement)(R.Fragment,null,N&&(0,R.createElement)("div",{role:"alert",className:"bt-error"},N," ",(0,R.createElement)(ft,{onClick:()=>ze(),disabled:z},"\u91CD\u8BD5")),!Pe&&(0,R.createElement)("div",{className:"gb-pr-periods",role:"group","aria-label":"\u672C\u5730 Agent \u89C6\u56FE"},["providers","usage"].map(K=>(0,R.createElement)("button",{key:K,type:"button","data-agent-action":K,"aria-pressed":c===K,onClick:()=>i(K,"")},K==="usage"?"\u7528\u91CF":"\u63D0\u4F9B\u5546"))),Pe?(0,R.createElement)(cg,{key:l,row:Pe,AgentLogo:a,AgentForm:o,back:Z,section:c,change:Ve,customAction:je,busy:A||z,readOnly:r,refresh:le,SignIn:s,enabled:v?.enabled,client:e,consumption:ke,period:oe,setPeriod:ne,usageError:ie.error,openSandboxSettings:d}):c==="usage"?(0,R.createElement)(Ud,{rows:ge,usage:ie,period:oe,setPeriod:ne,select:U,client:e,readOnly:r,AgentLogo:a,focusRoute:Le}):(0,R.createElement)(R.Fragment,null,(0,R.createElement)("div",{className:"gb-pr-heading"},(0,R.createElement)("h3",null,"\u672C\u5730 Agent"),(0,R.createElement)("div",{className:"gb-pr-actions"},(0,R.createElement)(ft,{"data-agent-action":"refresh",onClick:le,disabled:z||A},z?"\u6B63\u5728\u68C0\u6D4B\u2026":"\u5237\u65B0"),!r&&g?.available!==!1&&(0,R.createElement)(ft,{"data-agent-action":"add-custom",onClick:()=>x(!0),disabled:y||A},"\u6DFB\u52A0\u81EA\u5B9A\u4E49 Agent"))),y&&(0,R.createElement)("div",{className:"bt-set-card gb-pr-box"},(0,R.createElement)(o,{close:()=>x(!1),submit:K=>je("local-agent-add",K)})),(0,R.createElement)("div",{className:"gb-pr-toolbar"},(0,R.createElement)("input",{type:"search",className:"bt-input",placeholder:"\u641C\u7D22\u63D0\u4F9B\u5546","aria-label":"\u641C\u7D22\u63D0\u4F9B\u5546",value:S,onChange:K=>I(K.target.value)})),!g&&z?(0,R.createElement)("p",{className:"gb-pr-muted",role:"status"},"\u6B63\u5728\u8BFB\u53D6\u672C\u673A Agent\u2026"):(0,R.createElement)(R.Fragment,null,g?.available===!1&&(0,R.createElement)("p",{className:"gb-pr-muted"},"\u5F53\u524D DSH \u65E0\u6CD5\u6CE8\u518C\u672C\u5730 Agent \u8DEF\u7531\u3002"),C.length>0&&xe(C),D.length>0&&(B?xe(D):(0,R.createElement)("details",{className:"gb-pr-missing"},(0,R.createElement)("summary",null,"\u5176\u4ED6\u5185\u7F6E\u63D0\u4F9B\u5546\uFF08"+D.length+"\uFF09"),xe(D))),!k.length&&(0,R.createElement)("p",{className:"gb-pr-muted"},"\u6CA1\u6709\u5339\u914D\u7684\u63D0\u4F9B\u5546\u3002")))))}var Pt=Re(Me(),1);function Vd(e,t,n){let[a,o]=(0,Pt.useState)([]),[r,s]=(0,Pt.useState)(!1),[c,l]=(0,Pt.useState)(!1),i=(0,Pt.useRef)(0),d=(0,Pt.useCallback)(async(p=!1)=>{let m=++i.current;l(!0);let[g,b]=await Promise.allSettled([t(p?"local-agent-refresh":"local-agents"),n.dispatch({action:"provider-accounts"})]);m===i.current&&(o(Dr(g.value,b.value)),l(!1),s(!0))},[t,n]);return(0,Pt.useEffect)(()=>{if(!e)return;let p=()=>{d()};return p(),window.addEventListener("godbot:sandbox-settings-changed",p),()=>{i.current++,window.removeEventListener("godbot:sandbox-settings-changed",p)}},[e,d]),{agents:a,known:r,scanning:c,refresh:()=>d(!0)}}var Hd=`
.gb-sandbox-binding{display:grid;gap:10px;min-width:0}
.gb-sandbox-binding h3{margin:0;color:var(--bt-ink);font-size:14px}
.gb-sandbox-fields{display:grid;gap:9px;min-width:0}
.gb-sandbox-fields .gb-field,.gb-sandbox-binding>.gb-field{display:grid;gap:5px;min-width:0;font-size:13px}
.gb-sandbox-fields select,.gb-sandbox-binding select{box-sizing:border-box;width:100%;min-width:0;min-height:32px;color:var(--bt-ink);background:var(--bt-main);border:1px solid var(--bt-line-2);border-radius:7px;padding:4px 7px;font:inherit}
.gb-sandbox-binding{padding:12px;border:1px solid var(--bt-line-2);border-radius:10px}
.gb-sandbox-binding>button{justify-self:start}
`;var ut=Re(Me(),1);function Kd({bot:e,roster:t,actions:n,useLocalAgents:a,runModeNotes:o,avatarAfter:r,AgentLogo:s}){let{agents:c,known:l,scanning:i}=a(!0,n),[d,p]=(0,ut.useState)(""),[m,g]=(0,ut.useState)(""),[b,v]=(0,ut.useState)(!1),[f,y]=(0,ut.useState)(""),{traits:x,reset:S,onPickEffort:I,onPickOption:N}=Is();if(!l)return(0,ut.createElement)("p",{className:"bt-model-choice-provider",role:"status"},"\u6B63\u5728\u68C0\u67E5\u672C\u673A Agent CLI\u2026");if(!c.length)return null;let M=c.find(W=>W.route===d),A=W=>(t.models??[]).find(oe=>oe.ref===W+"/default")?.name||"CLI \u9ED8\u8BA4\u6A21\u578B",$=W=>{W!==m&&S(),g(W)};async function z(){if(!(!M||M.disabled||i||b)){v(!0),y("");try{await n.godbot.changeProvider(e,M,m,n,r,x)}catch(W){y(W?.message||String(W))}finally{v(!1)}}}return(0,ut.createElement)("section",{className:"bt-model-chips","aria-label":"\u4F7F\u7528\u672C\u673A Agent"},(0,ut.createElement)("div",{className:"bt-model-choice-group"},(0,ut.createElement)("div",{className:"bt-model-choice-provider"},"\u4F7F\u7528\u672C\u673A Agent"),(0,ut.createElement)("div",{className:"bt-model-choice-chips"},c.map(W=>(0,ut.createElement)("button",{key:W.route,type:"button",className:"bt-model-chip",disabled:b||i||W.disabled,title:W.reason||W.accountLabel,"aria-pressed":d===W.route,onClick:()=>{p(W.route),$(W.route+"/default"),y("")}},(0,ut.createElement)(s,{route:W.route,name:W.name,size:18}),W.name," \xB7 ",W.reason||W.accountLabel||A(W.route),W.signedIn===!1?" \xB7 \u672A\u767B\u5F55":null))),M&&(0,ut.createElement)("div",{className:"bt-runmode-confirm"},!M.accountId&&!e.accountProfileId?(0,ut.createElement)(As,{bot:{id:e.id,name:e.name,model:m,...x},roster:t,actions:n,wide:!0,inline:!0,onPick:$,onPickEffort:I,onPickOption:N}):null,(0,ut.createElement)("ul",{className:"bt-runmode-notes"},o({bot:e,roster:t,target:m,agent:M}).map(W=>(0,ut.createElement)("li",{key:W},W))),(0,ut.createElement)("button",{type:"button",className:"bt-send",disabled:b,onClick:z},b?"\u6B63\u5728\u4FDD\u5B58\u2026":"\u4F7F\u7528 "+M.name)),f&&(0,ut.createElement)("p",{role:"alert",className:"bt-model-error"},f)))}var at=Re(Me(),1),ug={ready:"\u5DF2\u8FDE\u63A5",connecting:"\u8FDE\u63A5\u4E2D",error:"\u8FDE\u63A5\u5931\u8D25",pending:"\u7B49\u5F85\u6388\u6743"};function Jd({client:e,bot:t,sessionId:n}){let[a,o]=(0,at.useState)(!1),[r,s]=(0,at.useState)(null),[c,l]=(0,at.useState)("");return(0,at.useEffect)(()=>{if(!a)return;let i=!0,d,p=async()=>{try{let m=await e.dispatch({action:"connector.tools",botId:t.id,sessionId:n});i&&(s(m),l(""))}catch(m){i&&(s(null),l(m.message))}i&&(d=setTimeout(p,3e3))};return p(),()=>{i=!1,clearTimeout(d)}},[e,t.id,n,a]),(0,at.createElement)("details",{className:"bt-drawer-model",onToggle:i=>o(i.currentTarget.open)},(0,at.createElement)("summary",{className:"bt-section-title"},"\u8FDE\u63A5\u5668\u5DE5\u5177"),c&&(0,at.createElement)("p",{role:"alert",className:"gb-error"},c),a&&!r&&!c&&(0,at.createElement)("p",{role:"status"},"\u6B63\u5728\u8BFB\u53D6\u5DE5\u5177\u76EE\u5F55\u2026"),r&&(0,at.createElement)("div",null,(0,at.createElement)("p",null,"\u540E\u7AEF ",r.route||"\u7B49\u5F85\u9009\u62E9\u6A21\u578B"),!r.rows.length&&(0,at.createElement)("p",null,"\u5C1A\u672A\u8FDE\u63A5\u5E94\u7528\u3002"),r.rows.map(pg)))}function pg(e){let t=e.tools.map(n=>{let a=n.reason||(n.listed?"\u6700\u8FD1\u76EE\u5F55\u5DF2\u5217\u51FA":"\u5C1A\u672A\u5728\u5F53\u524D\u76EE\u5F55\u4E2D\u89C2\u6D4B\u5230"),o=n.result&&(0,at.createElement)("small",null," \xB7 \u6700\u8FD1\u8C03\u7528",n.result.error?"\u5931\u8D25":"\u6210\u529F"," ",new Date(n.result.at).toLocaleTimeString());return(0,at.createElement)("li",{key:n.name},(0,at.createElement)("code",null,n.name)," \xB7 ",a,o)});return(0,at.createElement)("section",{key:e.id},(0,at.createElement)("strong",null,e.name," \xB7 ",e.enabled?ug[e.state]??e.state:"\u8BE5\u6210\u5458\u5DF2\u505C\u7528",e.readOnly?" \xB7 \u53EA\u8BFB":""),t.length?(0,at.createElement)("ul",null,t):(0,at.createElement)("p",null,"\u6682\u65E0\u5DF2\u6302\u8F7D\u5DE5\u5177\u3002"))}var pe=Re(Me(),1);var bg=2e3,gg=1600,mg=24,Yd=`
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
`;function fg({since:e}){let[t,n]=(0,pe.useState)(Date.now);return(0,pe.useEffect)(()=>{let a=setInterval(()=>n(Date.now()),1e3);return()=>clearInterval(a)},[]),Number.isFinite(e)?(0,pe.createElement)("span",{className:"gb-background-clock",title:new Date(e).toLocaleString()},h("Running for {time}",{time:Hr(Math.max(1e3,t-e))})):null}function hg({text:e,label:t}){let[n,a]=(0,pe.useState)(!1);return(0,pe.useEffect)(()=>{if(!n)return;let o=setTimeout(()=>a(!1),gg);return()=>clearTimeout(o)},[n]),(0,pe.createElement)("button",{type:"button",className:"gb-background-action",onClick:()=>{Ii(e).then(()=>a(!0),()=>{})}},n?h("Copied"):t)}function vg({actions:e,sessionId:t,task:n,open:a}){let[o,r]=(0,pe.useState)(a),[s,c]=(0,pe.useState)({}),[l,i]=(0,pe.useState)(0),d=(0,pe.useRef)(null),p=(0,pe.useRef)(!0);(0,pe.useEffect)(()=>{if(!o)return;let g=0,b=new AbortController,v=async()=>{try{let f=await e.backgroundOutput(t,n.id,b.signal);c({answer:f})}catch(f){if(b.signal.aborted)return;c(y=>({answer:y.answer,failed:f?.message||h("Could not read the output")}));return}b.signal.aborted||(g=setTimeout(v,bg))};return v(),()=>{b.abort(),clearTimeout(g)}},[o,t,n.id,l]),(0,pe.useLayoutEffect)(()=>{let g=d.current;g&&p.current&&(g.scrollTop=g.scrollHeight)},[s.answer?.output]);let m=s.answer;return(0,pe.createElement)("details",{className:"gb-background-output",open:o,onToggle:g=>r(g.currentTarget.open)},(0,pe.createElement)("summary",null,h("Recent output")),o&&(m===void 0&&!s.failed?(0,pe.createElement)("p",{className:"gb-background-note",role:"status"},h("Loading\u2026")):(0,pe.createElement)("div",{className:"gb-background-section"},m!==void 0&&(0,pe.createElement)("pre",{ref:d,className:"gb-execution-code",tabIndex:0,"data-gb-background-output":n.id,onScroll:g=>{let b=g.currentTarget;p.current=b.scrollHeight-b.scrollTop-b.clientHeight<mg}},m.output===""?h("No output yet"):m.output),m?.truncated&&(0,pe.createElement)("p",{className:"gb-background-note"},h("Showing the last {size} of {total}",{size:Ho(m.shownBytes),total:Ho(m.totalBytes)})),s.failed&&(0,pe.createElement)("p",{className:"gb-background-error",role:"alert"},s.failed," ",(0,pe.createElement)("button",{type:"button",className:"gb-background-action",onClick:()=>i(g=>g+1)},h("Retry"))))))}function yg({actions:e,sessionId:t,task:n}){let[a,o]=(0,pe.useState)("idle"),[r,s]=(0,pe.useState)(""),c=async()=>{o("stopping"),s("");try{await e.stopBackgroundTask(t,n.id)}catch(l){s(l?.message||h("Could not stop the task")),o("idle")}};return(0,pe.createElement)("div",{className:"gb-background-stop"},a==="confirm"&&(0,pe.createElement)("p",null,h("Stopping ends the command. The Bot is told and may reply.")),a==="idle"&&(0,pe.createElement)("button",{type:"button",className:"gb-background-action","data-danger":"","data-gb-background-stop":n.id,onClick:()=>o("confirm")},h("Stop task")),a==="confirm"&&(0,pe.createElement)("button",{type:"button",className:"gb-background-action","data-danger":"","data-gb-background-confirm":n.id,onClick:c},h("Confirm stop")),a==="confirm"&&(0,pe.createElement)("button",{type:"button",className:"gb-background-action",onClick:()=>o("idle")},h("Cancel")),a==="stopping"&&(0,pe.createElement)("button",{type:"button",className:"gb-background-action",disabled:!0},h("Stopping\u2026")),r&&(0,pe.createElement)("p",{className:"gb-background-error",role:"alert"},r))}function wg({actions:e,sessionId:t,task:n,outputOpen:a,readOnly:o}){let r=oi(n.kind,h),s=ai(n,h);return(0,pe.createElement)("li",{className:"gb-background-task","data-kind":n.kind,"data-gb-background-task":n.id},(0,pe.createElement)("div",{className:"gb-background-head"},(0,pe.createElement)("span",{className:"gb-background-kind"},r),(0,pe.createElement)("span",{className:"gb-background-title"},s),n.agent&&(0,pe.createElement)("span",{className:"gb-background-agent"},n.agent),(0,pe.createElement)(fg,{since:n.since})),n.command&&(0,pe.createElement)("section",{className:"gb-background-section"},(0,pe.createElement)("header",null,(0,pe.createElement)("h4",null,h("Command")),(0,pe.createElement)(hg,{text:n.command,label:h("Copy command")})),(0,pe.createElement)("pre",{className:"gb-execution-code",tabIndex:0,"data-gb-background-command":n.id},n.command)),n.output&&(0,pe.createElement)(vg,{actions:e,sessionId:t,task:n,open:a}),n.stop&&!o&&(0,pe.createElement)(yg,{key:n.id,actions:e,sessionId:t,task:n}))}function Qd({sessionId:e,useWork:t,readOnly:n,actions:a}){let o=t(c=>JSON.stringify(c.background?.[e]??[])),r=(0,pe.useMemo)(()=>ni({background:{[e]:JSON.parse(o)}},e),[o,e]),s=r.length===1;return(0,pe.createElement)(qt,{title:h("Background tasks"),close:a.closeBackgroundTasks,closeLabel:h("Close"),wide:!0},(0,pe.createElement)("div",{className:"gb-background","data-gb-background-tasks":e},(0,pe.createElement)("p",{className:"gb-background-note",role:"status"},r.length===0?h("All background tasks have ended"):h("Replies when done")),r.length>0&&(0,pe.createElement)("ul",{className:"gb-background-list"},r.map(c=>(0,pe.createElement)(wg,{key:c.id,actions:a,sessionId:e,task:c,outputOpen:s,readOnly:n})))))}var it=Re(Me(),1);function xg({source:e,retry:t,navigation:n}){let a=(0,it.useSyncExternalStore)(e.subscribe,e.read,e.read),o=(0,it.useId)();if(!a)return null;let r=a.mode==="starting";return(0,it.createElement)("div",{className:"gb-theme gb-runtime","data-godbot-runtime":a.mode},(0,it.createElement)("dialog",{open:!0,className:"gb-modal","aria-labelledby":o,"aria-busy":r||void 0},(0,it.createElement)("header",{className:"gb-modal-head"},(0,it.createElement)("img",{className:"gb-runtime-mark",src:er,alt:""}),(0,it.createElement)("h2",{id:o},"Godbot \u56E2\u961F")),(0,it.createElement)("div",{className:"gb-modal-body"},r?(0,it.createElement)("p",{className:"gb-runtime-lead",role:"status"},(0,it.createElement)("span",{className:"gb-runtime-spin","aria-hidden":!0}),"\u6B63\u5728\u8FDE\u63A5\u56E2\u961F\u5DE5\u4F5C\u53F0\u2026"):(0,it.createElement)("p",{className:"gb-runtime-lead"},"\u56E2\u961F\u5DE5\u4F5C\u53F0\u6682\u65F6\u65E0\u6CD5\u6253\u5F00"),r?a.message&&(0,it.createElement)("small",null,a.message):(0,it.createElement)("p",{className:"gb-modal-note",role:"alert"},a.message||"\u6CA1\u6709\u6536\u5230 Godbot Host \u7684\u8FD0\u884C\u72B6\u6001\u3002"),(0,it.createElement)("div",{className:"gb-modal-actions"},(0,it.createElement)("button",{type:"button",onClick:n.back},"\u8FD4\u56DE dsh"),!r&&(0,it.createElement)("button",{type:"button",className:"gb-modal-primary",onClick:t},"\u91CD\u65B0\u8FDE\u63A5")))))}function Xd(e,t,n,a){let o={mode:"starting"},r=!0,s,c,l=0,i=new Set,d={read:()=>o,subscribe(b){return i.add(b),()=>i.delete(b)}};function p(b){o=b;for(let v of i)v()}let m=e.slots.inject("shell.overlay",()=>e.slots.register({name:"shell.overlay",id:"godbot-runtime",order:100},()=>(0,it.createElement)(xg,{source:d,navigation:n,retry:g})));async function g(){clearTimeout(s),c?.(),c=void 0;let b=++l;p({mode:"starting"});try{let v=await t.snapshot();if(!r||b!==l)return;let f=v.workspaceRuntime??{mode:"unavailable",message:"\u5F53\u524D Godbot Host \u5C1A\u672A\u63D0\u4F9B\u56E2\u961F\u8FD0\u884C\u72B6\u6001\u3002"};f.mode==="embedded"?c=a(y=>{r&&p(y?{mode:"unavailable",message:y.message}:null)}):(p(f),f.mode==="starting"&&(s=setTimeout(g,1300)))}catch(v){r&&b===l&&p({mode:"unavailable",message:v.message||String(v)})}}return g(),()=>{r=!1,clearTimeout(s),c?.(),m(),i.clear()}}function Zd(e,t){let n=!0;return(a,o)=>{let r=c=>c&&(a.byId[c]||a.roomsById[c]||a.agentOf[c]);if(!n)return o??a.mainBotId;n=!1;let s=a.byId[e];return s?s.sessionId??s.id??e:[e,o,t].find(r)??a.mainBotId}}var Ge=Re(Me(),1);var Ue=Re(Me(),1);var eu={dailyTokens:"\u6BCF\u65E5 token",monthlyTokens:"\u6BCF\u6708 token",dailyUsd:"\u6BCF\u65E5\u4F30\u7B97\u7F8E\u5143",monthlyUsd:"\u6BCF\u6708\u4F30\u7B97\u7F8E\u5143"};function tu({client:e,bots:t,models:n}){let[a,o]=(0,Ue.useState)("profile"),[r,s]=(0,Ue.useState)(null),[c,l]=(0,Ue.useState)(""),[i,d]=(0,Ue.useState)(!1);async function p(g,b){d(!0),l("");try{let v=await e.dispatch({action:b?"budget.configure":"budget.view",subject:g,settings:b});s(v),o(g)}catch(v){l(v.message)}finally{d(!1)}}(0,Ue.useEffect)(()=>{p("profile")},[e]);let m=r?.settings;return(0,Ue.createElement)("div",{className:"gb-card"},(0,Ue.createElement)("form",{className:"gb-form",onSubmit:g=>{g.preventDefault(),p(new FormData(g.currentTarget).get("subject"))}},We("\u9002\u7528\u8303\u56F4",(0,Ue.createElement)("select",{name:"subject",defaultValue:a,required:!0},(0,Ue.createElement)("option",{value:"profile"},"\u6574\u4E2A profile"),t.map(g=>(0,Ue.createElement)("option",{key:g.id,value:g.id},g.name)))),(0,Ue.createElement)("button",{disabled:i},"\u67E5\u770B\u7528\u91CF\u4E0E\u8BBE\u7F6E")),c&&(0,Ue.createElement)("p",{role:"alert",className:"gb-error"},c),m&&(0,Ue.createElement)("form",{key:r.subject+"-"+JSON.stringify(m),className:"gb-form",onSubmit:g=>{g.preventDefault();try{let b=new FormData(g.currentTarget),v={stops:b.get("stops")};for(let y of Object.keys(eu))b.get(y)&&(v[y]=Number(b.get(y)));a==="profile"&&(v.rates=JSON.parse(b.get("rates")||"{}"));let f=n.find(y=>y.provider+"/"+y.model===b.get("backup"));f&&(v.backup={provider:f.provider,model:f.model}),p(a,v)}catch(b){l(b.message)}}},(0,Ue.createElement)("p",null,"UTC \u4ECA\u65E5 "+r.daily.tokens+" token \xB7 \u672C\u6708 "+r.monthly.tokens+" token \xB7 \u5DF2\u5B9A\u4EF7\u90E8\u5206\u7EA6 $"+r.monthly.estimatedUsd.toFixed(4)),(0,Ue.createElement)("p",null,"\u672C\u6708\u672A\u5B9A\u4EF7 "+r.monthly.unpricedCalls+" \u6B21\uFF0C\u672A\u62A5\u544A\u7528\u91CF "+r.monthly.unreported+" \u8F6E\u3002"),...(r.deferred??[]).map(g=>(0,Ue.createElement)("p",{key:g.id},g.status==="unknown"?"\u6295\u9012\u7ED3\u679C\u5F85\u6838\u5BF9 \xB7 "+g.sessionId:"\u5DF2\u6682\u7F13 \xB7 "+g.sessionId+" \xB7 "+g.limit+" \xB7 "+new Date(g.resetsAt).toLocaleString())),...(r.fallback??[]).map(g=>(0,Ue.createElement)("p",{key:g.from},g.active?g.from+" \u989D\u5EA6\u5DF2\u7528\u5C3D\uFF0C\u6B63\u5728\u4F7F\u7528 "+g.backup+"\u3002\u4E0B\u6B21\u5C1D\u8BD5\u539F\u6A21\u578B "+new Date(g.until).toLocaleString():g.recoveredAt?"\u5DF2\u6062\u590D "+g.from+" \xB7 "+new Date(g.recoveredAt).toLocaleString():"\u7B49\u5F85\u4E0B\u4E00\u6B21\u8C03\u7528\u6838\u5BF9 "+g.from)),...Object.entries(eu).map(([g,b])=>(0,Ue.createElement)("label",{key:g,className:"gb-field"},b,(0,Ue.createElement)("input",{name:g,type:"number",min:0,step:g.endsWith("Usd")?"any":"1",defaultValue:m[g]??"",placeholder:"\u65E0\u9650\u5236"}))),We("\u8FBE\u5230\u4E0A\u9650\u65F6\u6682\u505C",(0,Ue.createElement)("select",{name:"stops",defaultValue:m.stops??"unattended"},(0,Ue.createElement)("option",{value:"unattended"},"\u65E0\u4EBA\u503C\u5B88\u7684\u65B0\u4EFB\u52A1"),(0,Ue.createElement)("option",{value:"all"},"\u6240\u6709\u65B0\u4EFB\u52A1"))),a==="profile"?We("\u6A21\u578B\u4F30\u4EF7\uFF08\u6BCF\u767E\u4E07 token \u7F8E\u5143\uFF09",(0,Ue.createElement)("textarea",{name:"rates",defaultValue:JSON.stringify(m.rates??{},null,2),placeholder:'{"provider/model":{"input":1,"output":2}}'})):We("\u786E\u8BA4\u6A21\u578B\u989D\u5EA6\u8017\u5C3D\u65F6\u4F7F\u7528",(0,Ue.createElement)("select",{name:"backup",defaultValue:m.backup?m.backup.provider+"/"+m.backup.model:""},(0,Ue.createElement)("option",{value:""},"\u7B49\u5F85\u539F\u6A21\u578B\u6062\u590D"),...n.filter(g=>!g.provider.startsWith("local-")).map(g=>{let b=g.provider+"/"+g.model;return(0,Ue.createElement)("option",{key:b,value:b},b)}))),(0,Ue.createElement)("button",{disabled:i},"\u4FDD\u5B58\u7528\u91CF\u7B56\u7565")))}var _e=Re(Me(),1);function nu({client:e,team:t}){let[n,a]=(0,_e.useState)(null),[o,r]=(0,_e.useState)(null),[s,c]=(0,_e.useState)(""),[l,i]=(0,_e.useState)(!1),d=(b,v={})=>e.dispatch({action:"automation."+b,teamId:t.id,...v}),p=async()=>a(await d("list")),m=async(b,v)=>{i(!0),c(""),r(null);try{let f=await d(b,v);f.token&&r(f),await p()}catch(f){c(f.message)}finally{i(!1)}},g=(b,v,...f)=>(0,_e.createElement)("form",{className:"gb-form",onSubmit:y=>{y.preventDefault(),l||m(b,v(new FormData(y.currentTarget)))}},...f);return(0,_e.createElement)("details",{className:"gb-card",onToggle:b=>{b.currentTarget.open?p().catch(v=>c(v.message)):r(null)}},(0,_e.createElement)("summary",null,"CI \u51ED\u636E"),(s||n?.listenError)&&(0,_e.createElement)("p",{role:"alert",className:"gb-error"},s||n.listenError),n?.url&&(0,_e.createElement)("p",null,"GODBOT_URL ",(0,_e.createElement)("code",null,n.url)),g("grant",b=>({label:b.get("name"),scopes:b.getAll("scope"),targetId:b.get("targetId")}),We("\u51ED\u636E\u540D\u79F0",(0,_e.createElement)("input",{name:"name",required:!0})),We("\u51ED\u636E\u6267\u884C\u76EE\u6807",(0,_e.createElement)("select",{name:"targetId"},(0,_e.createElement)("option",{value:""},"\u5DE5\u4F5C\u533A\u4EFB\u52A1\u548C\u5DE5\u4F5C\u6D41"),...(n?.targets??[]).map(b=>(0,_e.createElement)("option",{key:b.id,value:b.id},(b.id.startsWith("room/")?"\u7FA4\u804A \xB7 ":"Bot \xB7 ")+b.name)))),yt(...[["run","\u6D3E\u5DE5"],["inspect","\u67E5\u770B\u4E0E\u7B49\u5F85"],["export","\u5BFC\u51FA\u8BC1\u636E"]].map(([b,v])=>(0,_e.createElement)("label",{key:b},(0,_e.createElement)("input",{type:"checkbox",name:"scope",value:b,defaultChecked:!0}),v))),(0,_e.createElement)("button",{type:"submit",disabled:l},"\u7B7E\u53D1\u51ED\u636E")),...(n?.grants??[]).filter(b=>!b.revoked).map(b=>(0,_e.createElement)("div",{key:b.id,className:"gb-row"},(0,_e.createElement)("span",null,b.label+" \xB7 "+b.scopes.join(", ")),De("\u64A4\u9500",()=>{m("revoke",{id:b.id})},{disabled:l}))),...(n?.reviews??[]).map(b=>(0,_e.createElement)("section",{key:b.taskId},(0,_e.createElement)("h4",null,b.title+" \xB7 "+b.targetId+" \xB7 R"+b.revision),(0,_e.createElement)("pre",null,b.evidence),g("fullReview",v=>({runId:b.runId,taskId:b.taskId,revision:b.revision,...Object.fromEntries(v)}),We("\u5904\u7406\u51B3\u5B9A",(0,_e.createElement)("select",{name:"decision"},(0,_e.createElement)("option",{value:"accept"},"\u9A8C\u6536\u672C\u9879\u7ED3\u679C"),(0,_e.createElement)("option",{value:"rework"},"\u9000\u56DE\u5E76\u91CD\u65B0\u6267\u884C\u6574\u6B21\u4EFB\u52A1"))),We("\u9A8C\u6536\u610F\u89C1",(0,_e.createElement)("input",{name:"evidence",required:!0})),(0,_e.createElement)("button",{type:"submit",disabled:l},"\u63D0\u4EA4\u9A8C\u6536")))),De("\u5237\u65B0 CI \u72B6\u6001",()=>{p().catch(b=>c(b.message))}),o&&(0,_e.createElement)("div",{role:"status"},(0,_e.createElement)("p",null,"\u5C06\u4EE5\u4E0B\u51ED\u636E\u4FDD\u5B58\u5230 GODBOT_TOKEN_FILE\u3002\u4EC5\u663E\u793A\u4E00\u6B21\u3002"),(0,_e.createElement)("code",null,o.url),(0,_e.createElement)("pre",{"data-sensitive":!0},o.token),De("\u5DF2\u4FDD\u5B58",()=>r(null))))}var H=Re(Me(),1);var tt=Re(Me(),1);function wo(e,t){if(typeof e!="string"||!e.trim())throw new Error(t+" is required");return e.trim()}function kg(e,t){if(!Array.isArray(e.nodes)||!e.nodes.length)throw new Error("A workflow needs at least one node");if(!Array.isArray(e.edges))throw new Error("Workflow edges must be an array");let n=new Map,a=new Map,o=e.nodes.map(l=>{let i=wo(l?.id,"Node ID");if(n.has(i))throw new Error("Duplicate workflow node ID");if(n.set(i,[]),a.set(i,[]),!t.has(l.ownerId))throw new Error("Workflow node owner does not belong to this team");let d=l.join??"all";if(!["all","any"].includes(d))throw new Error("Workflow join must be all or any");return{id:i,ownerId:l.ownerId,title:wo(l.title,"Node title"),criteria:wo(l.criteria,"Acceptance criteria"),join:d}}),r=e.edges.map(l=>{if(!l||!n.has(l.to)||!a.has(l.from))throw new Error("Workflow edge references an unknown node");if(l.from===l.to)throw new Error("A workflow node cannot depend on itself");let i=n.get(l.to);if(i.some(b=>b.from===l.from))throw new Error("Duplicate workflow edge");let{from:d,to:p,when:m}=l;if(!["accepted","contains","not-contains"].includes(m))throw new Error("Unknown workflow edge condition");if(m!=="accepted"&&(typeof l.value!="string"||!l.value.trim()))throw new Error("A text condition needs a value");let g=m==="accepted"?{from:d,to:p,when:m}:{from:d,to:p,when:m,value:l.value};return i.push(g),a.get(d).push(p),g}),s=new Map(o.map(l=>[l.id,n.get(l.id).length])),c=o.filter(l=>!s.get(l.id)).map(l=>l.id);for(let l of c)for(let i of a.get(l))s.set(i,s.get(i)-1),s.get(i)||c.push(i);if(c.length!==o.length)throw new Error("Workflow dependencies contain a cycle");return{name:wo(e.name,"Workflow name"),nodes:o,edges:r,incoming:n,order:c}}function ou(e,t){let{name:n,nodes:a,edges:o}=kg(e,t);return{name:n,nodes:a,edges:o}}var au="godbot-workflows/v1";function Oa(e,t,n=a=>a){return{name:n(e.name),nodes:e.nodes.map(({id:a,title:o,criteria:r,ownerId:s,join:c})=>{let l=t.get(s);if(!l)throw new Error("\u8BF7\u9009\u62E9\u6BCF\u4E2A\u5DE5\u4F5C\u6D41\u8282\u70B9\u7684\u8D1F\u8D23\u4EBA\u3002");return{id:a,title:n(o),criteria:n(r),ownerId:l,join:c}}),edges:e.edges.map(({from:a,to:o,when:r,value:s})=>r==="accepted"?{from:a,to:o,when:r}:{from:a,to:o,when:r,value:n(s)})}}function ru(e,t){let n=new Set(e.nodes.map(r=>r.ownerId)),a=new Map,o=[];for(let r of t){if(!n.has(r.id))continue;let s="bot-"+o.length;a.set(r.id,s),o.push({ref:s,name:r.name})}return{format:au,bots:o,workflows:[Oa(e,a)]}}function su(e){let t=JSON.parse(e);if(![au,"godbot-team/v1"].includes(t?.format))throw new Error("\u8BF7\u9009\u62E9 Godbot \u5DE5\u4F5C\u6D41\u6216\u56E2\u961F\u6A21\u677F\u6587\u4EF6\u3002");if(!Array.isArray(t.bots)||!t.bots.length||t.bots.length>256)throw new Error("\u6A21\u677F\u7F3A\u5C11\u6709\u6548\u7684\u6210\u5458\u6E05\u5355\u3002");let n=new Set,a=t.bots.map(({ref:o,name:r})=>{if(typeof o!="string"||!/^[a-z][a-z0-9-]{0,45}$/.test(o)||n.has(o)||typeof r!="string"||!r.trim())throw new Error("\u6A21\u677F\u5305\u542B\u91CD\u590D\u6216\u65E0\u6548\u7684\u6210\u5458\u3002");return n.add(o),{ref:o,name:r}});if(!Array.isArray(t.workflows)||!t.workflows.length||t.workflows.length>100)throw new Error("\u8BF7\u9009\u62E9\u5305\u542B\u5DE5\u4F5C\u6D41\u7684\u6A21\u677F\u6587\u4EF6\u3002");return{bots:a,workflows:t.workflows.map(o=>ou(o,n))}}function Sg(e,t){let n=ru(e,t),a=URL.createObjectURL(new Blob([JSON.stringify(n,null,2)],{type:"application/json"})),o=document.createElement("a");o.href=a,o.download="godbot-workflow.json",o.click(),setTimeout(()=>URL.revokeObjectURL(a),1e3)}function iu({teamId:e,bots:t,workflow:n,client:a,onImported:o}){let[r,s]=(0,tt.useState)(null),[c,l]=(0,tt.useState)(0),[i,d]=(0,tt.useState)(new Map),[p,m]=(0,tt.useState)(""),[g,b]=(0,tt.useState)(!1),v=(0,tt.useRef)(0),f=(0,tt.useRef)(!1),y=(0,tt.useRef)(null);(0,tt.useEffect)(()=>()=>{v.current++},[e]);let x=r?.workflows[c],S=new Set(x?.nodes.map(A=>A.ownerId)),I=r?.bots.filter(A=>S.has(A.ref))??[];async function N(A){let $=++v.current;if(m(""),s(null),!!A)try{if(A.size>4e6)throw new Error("\u6A21\u677F\u6587\u4EF6\u8D85\u8FC7 4 MB\u3002");let z=su(await A.text());if($!==v.current)return;s(z),l(0),d(new Map(z.bots.map(W=>[W.ref,t.find(oe=>oe.name===W.name)?.id??""]))),y.current=null}catch(z){$===v.current&&m(z.message)}}async function M(){if(f.current)return;let A=v.current;f.current=!0,b(!0),m("");try{let $=Oa(x,i),z=JSON.stringify([e,$]);y.current?.key!==z&&(y.current={key:z,id:crypto.randomUUID()});let W=await a.dispatch({action:"workflow.save",teamId:e,...$,requestId:y.current.id});if(A!==v.current)return;await o(W),A===v.current&&s(null)}catch($){A===v.current&&m($.message)}finally{f.current=!1,A===v.current&&b(!1)}}return(0,tt.createElement)("div",{className:"gb-stack"},yt(n&&De("\u5BFC\u51FA\u5DE5\u4F5C\u6D41\u6A21\u677F",()=>{try{Sg(n,t),m("")}catch(A){m(A.message)}}),(0,tt.createElement)("label",{className:"gb-workflow-file"},"\u5BFC\u5165\u5DE5\u4F5C\u6D41\u6A21\u677F",(0,tt.createElement)("input",{type:"file",accept:".json,application/json",disabled:g,onChange:A=>{let $=A.target.files[0];A.target.value="",N($)}}))),x&&(0,tt.createElement)("section",{className:"gb-card gb-form","aria-label":"\u5DE5\u4F5C\u6D41\u6A21\u677F\u9884\u89C8"},(0,tt.createElement)("h3",null,"\u5BFC\u5165\u5DE5\u4F5C\u6D41"),r.workflows.length>1?We("\u9009\u62E9\u6A21\u677F\u4E2D\u7684\u5DE5\u4F5C\u6D41",(0,tt.createElement)("select",{value:c,disabled:g,onChange:A=>l(Number(A.target.value))},r.workflows.map((A,$)=>It(String($),A.name)))):(0,tt.createElement)("strong",null,x.name),(0,tt.createElement)("p",null,x.nodes.length+" \u4E2A\u8282\u70B9 \xB7 "+x.edges.length+" \u6761\u8FDE\u7EBF"),I.map(A=>(0,tt.createElement)("label",{key:A.ref,className:"gb-field"},(0,tt.createElement)("span",null,A.name+" \u5BF9\u5E94\u7684 Bot"),(0,tt.createElement)("select",{value:i.get(A.ref)??"",disabled:g,onChange:$=>{let z=$.target.value;d(W=>new Map(W).set(A.ref,z))}},It("","\u9009\u62E9\u8D1F\u8D23 Bot"),t.map($=>It($.id,$.name))))),yt(De("\u4FDD\u5B58\u5BFC\u5165\u7684\u5DE5\u4F5C\u6D41",M,{className:"gb-primary",disabled:g||I.some(A=>!i.get(A.ref))}),De("\u53D6\u6D88\u5BFC\u5165",()=>{s(null),m("")},{disabled:g}))),p&&(0,tt.createElement)("p",{role:"alert",className:"gb-error"},p))}var lu=`.gb-workflows { margin-block-end: 14px; }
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
`;var Ma={accepted:"\u9A8C\u6536\u901A\u8FC7",contains:"\u9A8C\u6536\u8BC1\u636E\u5305\u542B","not-contains":"\u9A8C\u6536\u8BC1\u636E\u4E0D\u5305\u542B"},Cg={all:"\u5168\u90E8\u6761\u4EF6\u6EE1\u8DB3",any:"\u4EFB\u4E00\u6761\u4EF6\u6EE1\u8DB3"},ko={pending:"\u5F85\u6D3E\u5DE5",skipped:"\u5DF2\u8DF3\u8FC7","needs-review":"\u5F85\u9A8C\u6536",running:"\u8FD0\u884C\u4E2D",completed:"\u5DF2\u5B8C\u6210"},yn=()=>({from:"",to:"",when:"accepted",value:""}),So=156,jn=58,zn=72,Pa=34,xo=24;function Tg(e,t){let n=new Map(e.map(p=>[p.id,[]])),a=new Map(e.map(p=>[p.id,0])),o=new Map(e.map(p=>[p.id,0]));for(let p of t)n.get(p.from).push(p.to),a.set(p.to,a.get(p.to)+1);let r=e.filter(p=>!a.get(p.id)).map(p=>p.id);for(let p of r)for(let m of n.get(p))o.set(m,Math.max(o.get(m),o.get(p)+1)),a.set(m,a.get(m)-1),a.get(m)||r.push(m);let s=[];for(let p of e)(s[o.get(p.id)]??=[]).push(p);let c=Math.max(1,...s.map(p=>p.length)),l=new Map;for(let p of t)o.get(p.to)>o.get(p.from)+1&&l.set(p,14+l.size*12);let i=xo+l.size*12,d=new Map;return s.forEach((p,m)=>{p.forEach((g,b)=>d.set(g.id,{x:xo+m*(So+zn),y:i+(b+(c-p.length)/2)*(jn+Pa)}))}),{positions:d,lanes:l,width:xo*2+Math.max(1,s.length)*(So+zn)-zn,height:xo+i+c*(jn+Pa)-Pa}}function Eg(e,t,n){if(!e.some(o=>o.id===n.from)||!e.some(o=>o.id===n.to))return"\u8BF7\u9009\u62E9\u8FDE\u7EBF\u7684\u8D77\u70B9\u548C\u7EC8\u70B9\u3002";if(n.from===n.to)return"\u8D77\u70B9\u548C\u7EC8\u70B9\u4E0D\u80FD\u662F\u540C\u4E00\u8282\u70B9\u3002";if(t.some(o=>o.from===n.from&&o.to===n.to))return"\u8FD9\u4E24\u4E2A\u8282\u70B9\u4E4B\u95F4\u5DF2\u6709\u8FDE\u7EBF\u3002";if(n.when!=="accepted"&&!n.value.trim())return"\u8BF7\u8F93\u5165\u8981\u5339\u914D\u7684\u9A8C\u6536\u8BC1\u636E\u6587\u672C\u3002";let a=new Set([n.to]);for(let o of a){if(o===n.from)return"\u6B64\u8FDE\u7EBF\u4F1A\u5F62\u6210\u5FAA\u73AF\uFF0C\u8BF7\u66F4\u6362\u8282\u70B9\u3002";for(let r of t)r.from===o&&a.add(r.to)}return""}function cu({nodes:e,edges:t,bots:n,selected:a,picking:o,onNode:r,onEdge:s,disabled:c,execution:l}){let{positions:i,lanes:d,width:p,height:m}=(0,H.useMemo)(()=>Tg(e,t),[e,t]),g="gb-arrow-"+(0,H.useId)().replace(/[^a-zA-Z0-9_-]/g,"");return e.length?(0,H.createElement)("div",{className:"gb-flow-scroll",role:"group","aria-label":l?"\u672C\u6B21\u8FD0\u884C\u7684\u8282\u70B9\u56FE":"\u5DE5\u4F5C\u6D41\u8282\u70B9\u56FE",tabIndex:0},(0,H.createElement)("div",{className:"gb-flow-canvas",style:{width:p,height:m}},(0,H.createElement)("svg",{className:"gb-flow-wires",width:p,height:m,"aria-hidden":!0},(0,H.createElement)("defs",null,(0,H.createElement)("marker",{id:g,markerWidth:8,markerHeight:8,refX:7,refY:4,orient:"auto"},(0,H.createElement)("path",{d:"M0,0 L8,4 L0,8 z",fill:"var(--bt-ink-2)"}))),t.map((b,v)=>{let f=i.get(b.from),y=i.get(b.to),x=f.x+So,S=f.y+jn/2,I=y.x-3,N=y.y+jn/2,M=d.get(b),A=M===void 0?`M ${x} ${S} C ${x+zn/2} ${S}, ${I-zn/2} ${N}, ${I} ${N}`:`M ${x} ${S} H ${x+12} V ${M} H ${I-12} V ${N} H ${I}`;return(0,H.createElement)("g",{key:b.from+"/"+b.to},(0,H.createElement)("path",{d:A,fill:"none",stroke:"var(--bt-ink-2)",strokeWidth:1.7,strokeDasharray:b.when==="accepted"?void 0:"5 4",markerEnd:"url(#"+g+")"}),(0,H.createElement)("path",{d:A,fill:"none",stroke:"transparent",strokeWidth:14,className:"gb-flow-hit",style:l?{cursor:"default"}:void 0,onClick:()=>{c||s?.(v)}},(0,H.createElement)("title",null,Ma[b.when]+(b.value?" \xB7 "+b.value:""))))})),e.map(b=>{let v=i.get(b.id),f=l?.get(b.id),y=b.title||"\u672A\u547D\u540D\u8282\u70B9",x=l?ko[f?.status]||In(f?.status):n.find(S=>S.id===b.ownerId)?.name??"\u5F85\u6307\u5B9A\u8D1F\u8D23\u4EBA";return De((0,H.createElement)("span",null,(0,H.createElement)("strong",null,y),(0,H.createElement)("small",null,x)),()=>r(b.id),{key:b.id,className:"gb-flow-node",style:{left:v.x,top:v.y,width:So,height:jn},"aria-label":l?"\u67E5\u770B\u8282\u70B9\u4EFB\u52A1 "+y+" \xB7 "+x:(o?"\u8FDE\u63A5\u5230 ":"\u9009\u62E9\u8282\u70B9 ")+y,"aria-pressed":l?void 0:a===b.id,"data-run-status":f?.status,disabled:c||o===b.id||l&&!f?.taskId})}))):Xt("\u6DFB\u52A0\u7B2C\u4E00\u4E2A\u8282\u70B9\uFF0C\u6307\u5B9A\u8D1F\u8D23 Bot\u548C\u9A8C\u6536\u6807\u51C6\u3002")}function Ig({runs:e,workflow:t,tasks:n,onTask:a,activeId:o,onSelect:r}){let s=e.filter(d=>d.workflowId===t.id),c=s.find(d=>d.id===o)??s[0],l=new Set(n.map(d=>d.id)),i=new Map(c?.nodes.map(d=>[d.nodeId,{status:d.status,taskId:l.has(d.taskId)?d.taskId:null}]));return(0,H.createElement)("section",{className:"gb-stack gb-flow-history","aria-label":"\u5DE5\u4F5C\u6D41\u8FD0\u884C\u8BB0\u5F55"},(0,H.createElement)("h3",null,"\u8FD0\u884C\u8BB0\u5F55"),s.length?(0,H.createElement)(H.Fragment,null,We("\u9009\u62E9\u8FD0\u884C\u8BB0\u5F55",(0,H.createElement)("select",{value:c.id,onChange:d=>r(d.target.value)},s.map(d=>It(d.id,(ao(d.createdAt)||d.id.slice(0,8))+" \xB7 v"+d.workflowRevision+" \xB7 "+(ko[d.status]||In(d.status)))))),(0,H.createElement)("div",{key:"details",className:"gb-stack"},yt(Xo(c.status,ko[c.status]||In(c.status)),(0,H.createElement)("small",null,c.id)),c.definition&&(0,H.createElement)("details",{className:"gb-flow-run-graph"},(0,H.createElement)("summary",null,"\u672C\u6B21\u8FD0\u884C\u7684\u6D41\u7A0B\u56FE"),(0,H.createElement)("small",null,c.name+" \xB7 v"+c.workflowRevision),(0,H.createElement)(cu,{nodes:c.definition.nodes,edges:c.definition.edges,execution:i,onNode:d=>a(i.get(d).taskId)})),(0,H.createElement)("ul",{className:"gb-flow-run-nodes"},c.nodes.map(d=>{let p=n.find(g=>g.id===d.taskId),m=d.title||p?.title||t.nodes.find(g=>g.id===d.nodeId)?.title||d.nodeId;return(0,H.createElement)("li",{key:d.nodeId},(0,H.createElement)("span",null,m),Xo(d.status,ko[d.status]||In(d.status)),d.taskId&&De("\u67E5\u770B\u4EFB\u52A1",()=>a(d.taskId),{"aria-label":"\u67E5\u770B\u4EFB\u52A1 "+m,disabled:!p}))})))):Xt("\u8FD9\u4E2A\u5DE5\u4F5C\u6D41\u8FD8\u6CA1\u6709\u8FD0\u884C\u8BB0\u5F55\u3002"))}function du({workspace:e,bots:t,tasks:n,client:a,refresh:o,readOnly:r,onTask:s,focusWorkflowId:c,focusRunId:l,onLocate:i}){let[d,p]=(0,H.useState)(null),[m,g]=(0,H.useState)(null),[b,v]=(0,H.useState)(!1),[f,y]=(0,H.useState)(""),[x,S]=(0,H.useState)(yn),[I,N]=(0,H.useState)(null),[M,A]=(0,H.useState)(""),[$,z]=(0,H.useState)(null),[W,oe]=(0,H.useState)(!1),[ne,se]=(0,H.useState)(""),[ie,Le]=(0,H.useState)(""),[Y,be]=(0,H.useState)(""),[Oe,ve]=(0,H.useState)(l??""),[ze,je]=(0,H.useState)(0),[Ve]=(0,H.useState)(()=>{try{return Wt(window.sessionStorage)}catch{return Wt()}}),ge=(0,H.useRef)(!1),ke=(0,H.useRef)(!1),Pe=(0,H.useRef)(0),B=(0,H.useRef)(!1),T=e.id;(0,H.useEffect)(()=>(ge.current=!0,()=>{ge.current=!1}),[]),(0,H.useEffect)(()=>{let q=!0,ye;async function et(){let rt=Pe.current;try{let nt=await a.dispatch({action:"workflow.list",teamId:T});if(!q||rt!==Pe.current)return;p(nt),g(Rt=>Rt??nt.workflows.find(gt=>gt.id===c)??nt.workflows[0]??null),Le("")}catch(nt){q&&rt===Pe.current&&Le(nt.message||String(nt))}finally{q&&(ye=setTimeout(et,document.hidden?3e4:3500))}}return et(),()=>{q=!1,clearTimeout(ye)}},[a,T,ze,c]);let k=d?.workflows.find(q=>q.id===m?.id),C=b?m:k??m??d?.workflows[0],D=C?.nodes.find(q=>q.id===f)??C?.nodes[0],U=W||r;function Z(){Pe.current++,je(q=>q+1)}B.current=b&&(m.id||m.name||m.nodes.length);function le(q){y(q?.nodes[0]?.id??""),S(yn()),N(null),A(""),z(null),se(""),be(""),ve("")}function xe(q){let ye=q?d.workflows.find(et=>et.id===q):{name:"",nodes:[],edges:[]};g(ye),v(!q),le(ye),q&&i?.(q)}function K(q){if(b&&(m.id||m.name||m.nodes.length))return z({id:q});xe(q)}function L(q){U||(v(!0),g({...C,...q}),se(""),be(""))}function G(){let q="node-"+crypto.randomUUID(),ye={id:q,title:"\u8282\u70B9 "+(C.nodes.length+1),ownerId:t.find(et=>et.id===e.leadId)?.id??t[0]?.id??"",criteria:"",join:"all"};L({nodes:[...C.nodes,ye]}),y(q),A("")}function qe(q){L({nodes:C.nodes.map(ye=>ye.id===D.id?{...ye,...q}:ye)})}function $e(){let q=C.nodes.filter(ye=>ye.id!==D.id);L({nodes:q,edges:C.edges.filter(ye=>ye.from!==D.id&&ye.to!==D.id)}),y(q[0]?.id??""),Fe()}function Fe(){S(yn()),N(null),A("")}function he(q){b||L({});let ye=C.edges[q];S({...yn(),...ye}),N(q),A(""),se("")}function Be(q){M?(S({...yn(),from:M,to:q}),A(""),se("")):y(q)}function He(){let q=C.edges.filter((gt,St)=>St!==I),ye=Eg(C.nodes,q,x);if(ye)return se(ye);let{from:et,to:rt,when:nt}=x,Rt={from:et,to:rt,when:nt,...nt==="accepted"?{}:{value:x.value.trim()}};L({edges:I===null?[...q,Rt]:C.edges.map((gt,St)=>St===I?Rt:gt)}),Fe()}async function tn(q,ye,et){if(!ke.current){ke.current=!0,oe(!0),be(""),se("");try{let rt={action:q,teamId:T,...ye},nt=await Ve.begin(rt),Rt=await a.dispatch({...rt,requestId:nt.id});if(Ve.complete(nt),!ge.current)return;et(Rt),Z(),o()}catch(rt){ge.current&&(se(rt.message||String(rt)),Z())}finally{ke.current=!1,ge.current&&oe(!1)}}}function Co(){if(!C.name.trim())return se("\u8BF7\u8F93\u5165\u5DE5\u4F5C\u6D41\u540D\u79F0\u3002");if(!C.nodes.length)return se("\u8BF7\u81F3\u5C11\u6DFB\u52A0\u4E00\u4E2A\u8282\u70B9\u3002");let q=C.nodes.find(gt=>!gt.title.trim()||!gt.criteria.trim()||!t.some(St=>St.id===gt.ownerId));if(q)return y(q.id),se("\u8BF7\u586B\u5199\u6240\u9009\u8282\u70B9\u7684\u540D\u79F0\u3001\u8D1F\u8D23\u4EBA\u548C\u9A8C\u6536\u6807\u51C6\u3002");if(x.from||x.to||I!==null)return se("\u8BF7\u5148\u5E94\u7528\u6216\u53D6\u6D88\u6B63\u5728\u7F16\u8F91\u7684\u8FDE\u7EBF\u3002");let{id:ye,revision:et,name:rt,nodes:nt,edges:Rt}=C;tn("workflow.save",{...ye?{id:ye,expectedRevision:et}:{},name:rt.trim(),nodes:nt,edges:Rt},gt=>{g(gt),p(St=>({workflows:[gt,...(St?.workflows??[]).filter(Mt=>Mt.id!==gt.id)],runs:St?.runs??[]})),v(!1),be("\u5DF2\u4FDD\u5B58\u5DE5\u4F5C\u6D41 v"+gt.revision),i?.(gt.id)})}function To(){let{id:q,revision:ye}=C;tn("workflow.run",{id:q,expectedRevision:ye},et=>{p(rt=>({workflows:rt.workflows,runs:[et,...rt.runs.filter(nt=>nt.id!==et.id)]})),ve(et.id),be("\u5DF2\u542F\u52A8\u5DE5\u4F5C\u6D41 v"+ye),i?.(q,et.id)})}function nn(q){p(ye=>({workflows:[q,...(ye?.workflows??[]).filter(et=>et.id!==q.id)],runs:ye?.runs??[]})),B.current||ke.current?z({id:q.id}):(g(q),v(!1),le(q),i?.(q.id)),Z()}let Nt={disabled:U},on=()=>[It("","\u8BF7\u9009\u62E9"),...C.nodes.map(q=>It(q.id,q.title||"\u672A\u547D\u540D\u8282\u70B9"))],Un=b&&k&&k.revision!==C.revision;function kt(q,ye){b||L({}),S({...x,[q]:ye}),se(""),A("")}return(0,H.createElement)("section",{className:"gb-section gb-stack gb-workflows","aria-label":"\u5DE5\u4F5C\u6D41"},(0,H.createElement)("style",null,lu),(0,H.createElement)("div",{className:"gb-sectionhead"},(0,H.createElement)("h2",null,"\u5DE5\u4F5C\u6D41"),yt(De("\u65B0\u5EFA\u5DE5\u4F5C\u6D41",()=>K(""),{disabled:U||!d||!t.length}),C?.id&&De("\u8FD0\u884C\u5DE5\u4F5C\u6D41",To,{className:"gb-primary",disabled:U||b||!!x.from||!!x.to}))),(0,H.createElement)("fieldset",{className:"gb-flow-files",disabled:U},(0,H.createElement)(iu,{teamId:T,bots:t,workflow:d?.workflows.find(q=>q.id===C?.id),client:a,onImported:nn})),ie&&(0,H.createElement)("div",{className:"gb-alert",role:"alert"},ie," ",De("\u91CD\u65B0\u52A0\u8F7D",Z)),!d&&!ie&&Xt("\u6B63\u5728\u8BFB\u53D6\u5DE5\u4F5C\u6D41\u2026"),d&&!C&&Xt(t.length?"\u8FD8\u6CA1\u6709\u4FDD\u5B58\u7684\u5DE5\u4F5C\u6D41\u3002":"\u5728 Bot \u8BBE\u7F6E\u4E2D\u521B\u5EFA Bot \u540E\u5373\u53EF\u5206\u914D\u5DE5\u4F5C\u6D41\u8282\u70B9\u3002"),d?.workflows.length>0&&We("\u9009\u62E9\u5DE5\u4F5C\u6D41",(0,H.createElement)("select",{value:C?.id||"",disabled:W,onChange:q=>K(q.target.value)},!C?.id&&It("","\u65B0\u5DE5\u4F5C\u6D41"),d.workflows.map(q=>It(q.id,q.name)))),$&&(0,H.createElement)("div",{className:"gb-alert",role:"alert"},"\u653E\u5F03\u672A\u4FDD\u5B58\u7684\u66F4\u6539\uFF1F",yt(De("\u653E\u5F03\u66F4\u6539",()=>xe($.id)),De("\u7EE7\u7EED\u7F16\u8F91",()=>z(null)))),C&&(0,H.createElement)("div",{className:"gb-stack"},We("\u5DE5\u4F5C\u6D41\u540D\u79F0",(0,H.createElement)("input",{...Nt,value:C.name,onChange:q=>L({name:q.target.value})})),(0,H.createElement)("div",{className:"gb-sectionhead"},(0,H.createElement)("h3",null,"\u8282\u70B9\u4E0E\u8FDE\u7EBF"),De("\u6DFB\u52A0\u8282\u70B9",G,{disabled:U||!t.length})),M&&yt((0,H.createElement)("p",{role:"status"},"\u8BF7\u9009\u62E9\u8FDE\u7EBF\u7684\u7EC8\u70B9\u8282\u70B9\u3002"),De("\u53D6\u6D88\u9009\u62E9",Fe)),(0,H.createElement)(cu,{nodes:C.nodes,edges:C.edges,selected:D?.id,bots:t,picking:M,onNode:Be,onEdge:he,disabled:W}),D&&(0,H.createElement)("div",{className:"gb-flow-panel"},We("\u8282\u70B9\u540D\u79F0",(0,H.createElement)("input",{...Nt,value:D.title,onChange:q=>qe({title:q.target.value})})),We("\u8D1F\u8D23\u4EBA",(0,H.createElement)("select",{...Nt,value:D.ownerId,onChange:q=>qe({ownerId:q.target.value})},t.map(q=>It(q.id,q.name)))),We("\u9A8C\u6536\u6807\u51C6",(0,H.createElement)("textarea",{...Nt,value:D.criteria,rows:2,onChange:q=>qe({criteria:q.target.value})})),We("\u6C47\u5408\u6761\u4EF6",(0,H.createElement)("select",{...Nt,value:D.join??"all",onChange:q=>qe({join:q.target.value})},Object.entries(Cg).map(([q,ye])=>It(q,ye)))),yt(De("\u4ECE\u6B64\u8282\u70B9\u8FDE\u7EBF",()=>{b||L({}),Fe(),A(D.id),S({...yn(),from:D.id})},{disabled:U||C.nodes.length<2}),De("\u5220\u9664\u8282\u70B9",$e,{disabled:U,className:"gb-danger"}))),C.nodes.length>1&&(0,H.createElement)("div",{className:"gb-stack gb-flow-links"},(0,H.createElement)("h3",null,"\u8FDE\u7EBF"),C.edges.length>0&&(0,H.createElement)("ul",{className:"gb-flow-edge-list"},C.edges.map((q,ye)=>{let et=rt=>C.nodes.find(nt=>nt.id===rt)?.title||"\u672A\u547D\u540D\u8282\u70B9";return(0,H.createElement)("li",{key:q.from+"/"+q.to},De(et(q.from)+" \u2192 "+et(q.to)+" \xB7 "+Ma[q.when]+(q.value?" "+q.value:""),()=>he(ye),{disabled:U,"aria-pressed":I===ye}))})),(0,H.createElement)("div",{className:"gb-flow-panel"},We("\u8D77\u70B9",(0,H.createElement)("select",{...Nt,value:x.from,onChange:q=>kt("from",q.target.value)},on())),We("\u7EC8\u70B9",(0,H.createElement)("select",{...Nt,value:x.to,onChange:q=>kt("to",q.target.value)},on())),We("\u8FDE\u7EBF\u6761\u4EF6",(0,H.createElement)("select",{...Nt,value:x.when,onChange:q=>kt("when",q.target.value)},Object.entries(Ma).map(([q,ye])=>It(q,ye)))),x.when!=="accepted"&&We("\u5339\u914D\u6587\u672C",(0,H.createElement)("input",{...Nt,value:x.value,onChange:q=>kt("value",q.target.value)})),yt(De(I===null?"\u6DFB\u52A0\u8FDE\u7EBF":"\u66F4\u65B0\u8FDE\u7EBF",He,{disabled:U||!x.from||!x.to}),I!==null&&De("\u5220\u9664\u8FDE\u7EBF",()=>{L({edges:C.edges.filter((q,ye)=>ye!==I)}),Fe()},{disabled:U}),(I!==null||x.from||x.to)&&De("\u53D6\u6D88\u8FDE\u7EBF\u7F16\u8F91",Fe,{disabled:W})))),Un&&(0,H.createElement)("div",{className:"gb-alert",role:"alert"},"\u5DE5\u4F5C\u6D41\u5DF2\u88AB\u66F4\u65B0\u3002",De("\u8F7D\u5165\u6700\u65B0\u7248\u672C",()=>K(k.id))),ne&&(0,H.createElement)("p",{className:"gb-alert",role:"alert"},ne),Y&&(0,H.createElement)("p",{role:"status"},Y),b&&yt(De("\u4FDD\u5B58\u5DE5\u4F5C\u6D41",Co,{className:"gb-primary",disabled:U||Un}),C.id&&De("\u64A4\u9500\u66F4\u6539",()=>xe(C.id),{disabled:W})),C.id&&!b&&(0,H.createElement)("details",null,(0,H.createElement)("summary",null,"\u4ECE CI \u8FD0\u884C \xB7 v"+C.revision),(0,H.createElement)("code",{className:"gb-flow-command"},"godbot run --workflow "+C.id+" --revision "+C.revision+" --wait")),C.id&&(0,H.createElement)(Ig,{key:C.id,runs:d?.runs??[],workflow:C,tasks:n,activeId:Oe,onTask:s,onSelect:q=>{ve(q),i?.(C.id,q)}})))}var Xe=Re(Me(),1);var Ag={none:"\u672A\u5171\u4EAB",view:"\u67E5\u770B",chat:"\u804A\u5929\u548C\u4E0A\u4F20",manage:"\u7BA1\u7406\u4E0E\u5BA1\u6279"};function uu({team:e,client:t}){let[n,a]=(0,Xe.useState)(null),[o,r]=(0,Xe.useState)(""),[s,c]=(0,Xe.useState)(""),[l,i]=(0,Xe.useState)(!1),d=(b,v={})=>t.dispatch({action:"automation.people."+b,teamId:e.id,...v});async function p(){a(await d("list"))}async function m(b,v){i(!0),c(""),r("");try{let f=await d(b,v);f.url&&r(f.url),await p()}catch(f){c(f.message)}finally{i(!1)}}let g=b=>(0,Xe.createElement)("form",{key:b.id+JSON.stringify(b.permissions),className:"gb-form",onSubmit:v=>{v.preventDefault();let f=new FormData(v.currentTarget),y=[...f].filter(([x,S])=>x!=="oidcEmail"&&S!=="none");m("permissions",{id:b.id,revision:b.revision??0,permissions:Object.fromEntries(y),...n.sso?{oidcEmail:f.get("oidcEmail")}:{}})}},(0,Xe.createElement)("h4",null,b.name),...n.resources.map(v=>We(v.name+" \xB7 "+{native:"\u539F\u751F",bot:"Bot",room:"\u7FA4"}[v.kind],(0,Xe.createElement)("select",{name:v.id,defaultValue:b.permissions[v.id]||"none"},...Object.entries(Ag).map(([f,y])=>(0,Xe.createElement)("option",{key:f,value:f},y))))),(0,Xe.createElement)("button",{type:"submit",disabled:l},"\u4FDD\u5B58\u6743\u9650"),n.sso&&We("\u7EC4\u7EC7\u8D26\u53F7\u90AE\u7BB1",(0,Xe.createElement)("input",{type:"email",name:"oidcEmail",defaultValue:b.oidcEmail??""})),De("\u751F\u6210\u65B0\u8BBE\u5907\u9080\u8BF7",()=>{m("invite",{id:b.id})},{disabled:l}),De("\u64A4\u9500\u8BE5\u7528\u6237",()=>{m("revoke",{id:b.id})},{disabled:l}));return(0,Xe.createElement)("details",{className:"gb-card",onToggle:b=>{b.currentTarget.open?p().catch(v=>c(v.message)):r("")}},(0,Xe.createElement)("summary",null,"\u591A\u4EBA\u5171\u4EAB\u4E0E\u5BA1\u8BA1"),(0,Xe.createElement)("p",null,"\u6309\u4EBA\u9009\u62E9\u53EF\u89C1\u4F1A\u8BDD\u3002\u5171\u4EAB\u540E\uFF0C\u8BE5\u4F1A\u8BDD\u5DF2\u6709\u7684\u6D88\u606F\u3001\u4EFB\u52A1\u8BC1\u636E\u548C\u9644\u4EF6\u4E5F\u53EF\u8BFB\u53D6\u3002"),s&&(0,Xe.createElement)("p",{role:"alert",className:"gb-error"},s),(0,Xe.createElement)("form",{className:"gb-form",onSubmit:b=>{b.preventDefault();let v=new FormData(b.currentTarget);m("invite",{name:v.get("name"),email:v.get("email")})}},We("\u7528\u6237\u540D\u79F0",(0,Xe.createElement)("input",{name:"name",required:!0,maxLength:100})),n?.sso&&We("\u7EC4\u7EC7\u8D26\u53F7\u90AE\u7BB1",(0,Xe.createElement)("input",{name:"email",type:"email",placeholder:"\u53EF\u9009"})),(0,Xe.createElement)("button",{type:"submit",disabled:l},"\u521B\u5EFA\u4E2A\u4EBA\u9080\u8BF7")),o&&(0,Xe.createElement)("div",{role:"status","data-sensitive":!0},(0,Xe.createElement)("p",null,"\u4E2A\u4EBA\u9080\u8BF7\u53EF\u7528\u4E00\u6B21\uFF0C15 \u5206\u949F\u5185\u6709\u6548\u3002"),(0,Xe.createElement)("code",null,o)),...(n?.people??[]).filter(b=>!b.revoked).map(g),!!n?.audit.length&&(0,Xe.createElement)("details",null,(0,Xe.createElement)("summary",null,"\u64CD\u4F5C\u8BB0\u5F55"),(0,Xe.createElement)("ul",null,...n.audit.map(b=>(0,Xe.createElement)("li",{key:b.id},b.createdAt+" \xB7 "+(n.people.find(v=>v.id===b.actor)?.name??b.actor)+" \xB7 "+b.action+(b.resource?" \xB7 "+b.resource:""))))))}function Rg(e){let[t,n]=(0,Ge.useState)(null),[a,o]=(0,Ge.useState)(""),[r,s]=(0,Ge.useState)(null),[c]=(0,Ge.useState)(()=>{try{return Wt(window.sessionStorage)}catch{return Wt()}}),[l,i]=(0,Ge.useState)([]),d=(0,Ge.useRef)(0),p=(0,Ge.useRef)(new Set),m=(0,Ge.useRef)(!1),g=(0,Ge.useCallback)(async()=>{let v=++d.current;try{let f=await e.dispatch({action:"team-workspace.management"});if(!f?.workspace?.id||!Array.isArray(f.bots)||!Array.isArray(f.tasks))throw new Error("\u5C1A\u672A\u53D6\u5F97 Bot \u56E2\u961F\u7684\u4EFB\u52A1\u677F\u3002");m.current&&v===d.current&&(n(f),o(""))}catch(f){m.current&&v===d.current&&o(f.message||String(f))}},[e]);(0,Ge.useEffect)(()=>{m.current=!0;let v,f=!1,y=async()=>{await g(),f||(v=setTimeout(y,document.hidden?8e3:1300))},x=()=>{document.hidden||g()};return y(),document.addEventListener("visibilitychange",x),()=>{m.current=!1,f=!0,d.current++,clearTimeout(v),document.removeEventListener("visibilitychange",x)}},[g]);let b=async(v,f)=>{let y=`${v.action}/${v.taskId??v.id??v.ownerId??""}`;if(p.current.has(y))return{ok:!1};p.current.add(y),i([...p.current]),s(null);let x;try{let S=await c.begin(v);x=await e.dispatch({...v,requestId:S.id}),c.complete(S)}catch(S){return m.current&&s({message:S.message||String(S),retry:()=>b(v,f)}),{ok:!1}}finally{m.current&&await g(),p.current.delete(y),m.current&&i([...p.current])}return m.current&&f?.(x),{ok:!0,value:x}};return{data:t,refresh:g,run:b,offline:a,error:r,clearError:()=>s(null),pending:l.length>0}}function pu({client:e,actions:t,page:n,focus:a,readOnly:o}){let{data:r,run:s,refresh:c,pending:l,error:i,offline:d,clearError:p}=Rg(e),m=r?.workspace,g=r?.bots??[],b=!!(o||r?.readOnly),v=y=>t.openWorkBoard({taskId:y});function f(y){t.closeSettings(),t.openSession(y.id)}return(0,Ge.createElement)("div",{className:"gb-task-settings gb-stack"},(0,Ge.createElement)("div",{className:"gb-row gb-task-toolbar"},n==="tasks"&&(0,Ge.createElement)("button",{type:"button",className:"bt-soft bt-soft-sm",onClick:()=>t.openWorkBoard(a?.taskId?{taskId:a.taskId}:{})},"\u6253\u5F00\u5DE5\u4F5C\u770B\u677F"),(0,Ge.createElement)("button",{type:"button",className:"bt-soft bt-soft-sm",onClick:c},"\u5237\u65B0"),n==="tasks"&&!b&&(0,Ge.createElement)("button",{type:"button",className:"bt-send bt-soft-sm",onClick:()=>t.openSettings("automation",{kind:"workflow"})},"\u5B89\u6392\u5DE5\u4F5C\u6D41")),d&&(0,Ge.createElement)("div",{className:"gb-alert",role:"status"},"\u8FDE\u63A5\u4E2D\u65AD\uFF0C\u6B63\u5728\u91CD\u8BD5 \xB7 "+d),i&&(0,Ge.createElement)("div",{className:"gb-alert",role:"alert"},(0,Ge.createElement)("span",null,i.message),yt(De("\u91CD\u8BD5\u539F\u8BF7\u6C42",i.retry),De("\u5173\u95ED",p))),m?n==="limits"?!b&&(0,Ge.createElement)(tu,{client:e,bots:g,models:r.dshModels??[]}):(0,Ge.createElement)("div",{className:"gb-stack"},(0,Ge.createElement)(fl,{workspace:m,bots:g,tasks:r.tasks,run:s,pending:l,readOnly:b,focusTask:a,openBot:f}),(0,Ge.createElement)(du,{key:JSON.stringify([a?.workflowId,a?.workflowRunId]),workspace:m,bots:g,tasks:r.tasks,client:e,refresh:c,readOnly:b,focusWorkflowId:a?.workflowId,focusRunId:a?.workflowRunId,onTask:v,onLocate:(y,x)=>t.locationRoute?.navigate(_r("tasks",{workflowId:y,workflowRunId:x}))}),!b&&(0,Ge.createElement)(nu,{client:e,team:m}),!b&&(0,Ge.createElement)(uu,{client:e,team:m})):Xt("\u6B63\u5728\u8BFB\u53D6 Bot \u56E2\u961F\u2026"))}function Ba(e){return Object.values(e.sessions.list.getSnapshot().byId??{}).find(t=>t?.retainedBy?.mainView>0)?.id}function bu({current:e,onEmpty:t,waitMs:n,schedule:a=setTimeout,cancel:o=clearTimeout}){let r,s,c=0,l=!1;function i(){o(s),s=void 0,r=void 0}function d(p){return!l&&(!r||p===r.target)}return{open(p,m,g){if(l)return;let b=++c,v=()=>!l&&c===b,f=e(),y=r?.target===p;i(),(f!==p||y||g!==void 0)&&(r={from:f,target:p});let x=I=>{throw v()&&(i(),g!==void 0&&e()==null&&t(p)),I},S=()=>{if(v()){r&&(s=a(()=>{!v()||!r||(i(),e()==null&&t(p))},n));try{m(p)}catch(I){x(I)}}};return g===void 0?S():g().then(I=>(S(),I),x)},observe(p){r&&p!=null&&p!==r.from&&p!==r.target&&(c+=1,i())},async recover(p,m){let g=e();if(!d(g))return;let b=c;m&&await m(),d(g)&&c===b&&e()===g&&p()},dispose(){l=!0,i()}}}var Lg=new Map([["local-claude-code","Claude Code"],["local-codex-cli","Codex"],["local-antigravity","Antigravity"]]),Da=new Set(["model","effort","permissions"]),Og=3e4,_a=new WeakMap,gu="godbot:bot-goal";function mu(e,t,n,{goalFace:a}={}){let o=new Map,r;try{r=globalThis.sessionStorage}catch{}let s=Wt(r),c=new Map,l=new Map;function i(y){let x=e.getSnapshot(),S=x.byId?.[y.sessionId];if(x.readOnly||!S||x.roomsById?.[y.sessionId]||(S.sessionId??S.id)!==y.sessionId)return;let I=S.model??S.appliedModel??x.defaultModel,N=typeof I=="string"?I.split("/")[0]:void 0,M=Lg.get(N);if(M)return{botId:S.id,agent:M,route:N,key:JSON.stringify([S.id,y.sessionId,I,S.workDir,x.workspace])}}function d(y){let x=o.get(y.botId);return x?.key===y.key&&x.expires>Date.now()||(x={key:y.key,expires:1/0},o.set(y.botId,x),x.ready=Promise.resolve().then(()=>n.slashCommands({botId:y.botId})).then(S=>(S=S.filter(I=>I.name!=="goal"),x.commands=S,x.expires=Date.now()+Og,S),S=>{throw o.get(y.botId)===x&&o.delete(y.botId),S})),x}function p(y,x){if(i(y)?.key!==x.key)throw new Error("Bot \u7684\u8FD0\u884C\u8BBE\u7F6E\u6216\u5BF9\u8BDD\u5DF2\u5207\u6362\uFF0C\u8BF7\u91CD\u65B0\u9009\u62E9\u547D\u4EE4\u3002")}function m(y,x,S){let I=S.name;return{name:I,token:"/"+I+" ",hint:S.inputHint||S.description,async submit(N,M,A){if(p(y,x),A?.length)throw new Error("\u8BF7\u5C06\u9644\u4EF6\u4F5C\u4E3A\u5355\u72EC\u7684\u6D88\u606F\u53D1\u9001\uFF0C\u539F\u751F\u547D\u4EE4\u4EC5\u63A5\u6536\u6587\u672C\u3002");if(S.kind==="terminal")return Da.has(I)&&!N.trim()?(t.openBotDetails(x.botId),{kind:"success"}):I==="status"&&!N.trim()?(t.showDetails(y.sessionId),{kind:"success"}):{kind:"error",text:Da.has(I)?`\u8BF7\u4F7F\u7528 /${I} \u6253\u5F00\u8FD9\u4E2A Bot \u7684\u8BBE\u7F6E\u5E76\u9009\u62E9\u503C\u3002`:`/${I} \u9700\u8981\u5728 ${x.agent} \u7EC8\u7AEF\u4E2D\u4F7F\u7528\u3002`};let $={botId:x.botId,sessionId:y.sessionId,expectedRoute:x.route,name:I,args:N},z=await s.begin($);return await n.runSlash({...$,requestId:z.id}),s.complete(z),{kind:"success"}}}}async function g(y,x){let S=c.get(y.sessionId),I=S&&a?.(),{token:N="goal",...M}=I??{},A=I?await S.resolveClaim("/"+N,x).catch(()=>{}):void 0;if(A===void 0){l.delete(y.sessionId);return}return l.set(y.sessionId,A),{...M,name:"goal",value:gu}}let b=(y,x)=>y?.find(S=>"/"+S.name===x),v=(y,x)=>x==="/goal"&&e.getSnapshot().byId?.[y.sessionId]!==void 0;async function f(y,x,S){let I=i(y);if(!I||!x?.startsWith("/")||x.length<2||v(y,x))return;let N=await d(I).ready;S?.throwIfAborted(),p(y,I);let M=b(N,x);if(M)return m(y,I,M)}return{trigger:"/",name:"godbot-native-agent",order:-100,showGroupTitle:!1,usesHostGoal:v,accepts:y=>!!i(y),attach(y,x){return c.set(y,x),()=>{c.get(y)===x&&(c.delete(y),l.delete(y))}},async candidates(y,{position:x,query:S,signal:I}){let N=i(y);if(!N||x!=="leading")return[];let[M,A]=await Promise.all([d(N).ready,S===""?g(y,I):void 0]);if(I?.throwIfAborted(),i(y)?.key!==N.key)return[];let $=S.toLowerCase(),z=M.filter(oe=>oe.name.toLowerCase().includes($));if($){let oe=({name:ne})=>ne.toLowerCase()===$?0:ne.toLowerCase().startsWith($)?1:2;z.sort((ne,se)=>oe(ne)-oe(se))}let W=z.map(oe=>{let ne=oe.kind!=="terminal"?"":Da.has(oe.name)?"Bot \u8BBE\u7F6E":oe.name==="status"?"\u4F1A\u8BDD\u72B6\u6001":"CLI \u7EC8\u7AEF";return{name:"/"+oe.name,section:N.agent,value:N.key,description:[ne,oe.description].filter(Boolean).join(" \xB7 "),hint:oe.inputHint}});return A?[A,...W]:W},onPick({action:y,session:x,candidate:S}){if(y==="drill")return;if(S.value===gu){let A=l.get(x.sessionId);return A?{claim:A}:void 0}let I=i(x);if(!I||S.value!==I.key)return;let N=o.get(I.botId),M=N?.key===I.key&&b(N.commands,S.name);if(M)return{claim:m(x,I,M)}},matchSpace(y,x){let S=i(y);if(!S)return;let I=o.get(S.botId),N=I?.key===S.key&&b(I.commands,x);if(N)return{claim:m(y,S,N)}},async matchEnter(y,x,S,I){let N=await f(y,x.trim().split(/\s/u,1)[0],S);if(N){if(I?.attachments>0)throw new Error("\u8BF7\u5C06\u9644\u4EF6\u4F5C\u4E3A\u5355\u72EC\u7684\u6D88\u606F\u53D1\u9001\uFF0C\u539F\u751F\u547D\u4EE4\u4EC5\u63A5\u6536\u6587\u672C\u3002");return{claim:N}}},matchClaim:f}}function fu(e,t,n){if(!e)return;let a=_a.get(e);if(a?.source===t)return a.count++,a.release;let o={sessionId:n},r=t.attach?.(n,e),s=e.adjudicate,c=e.resolveClaim,l=e.arbitrate,i=async(f,y,x)=>await t.matchEnter(o,f,y,x)??s.call(e,f,y,x),d=async(f,y)=>await t.matchClaim(o,f,y)??c.call(e,f,y);e.adjudicate=i,e.resolveClaim=d;let p=e.menu?.getSnapshot(),m=!1,g=e.menu?.subscribe(()=>{let f=e.menu.getSnapshot();!f.open||f.generation!==p?.generation?m=!1:f.groups===p.groups&&f.highlight!==p.highlight&&(m=!0);let y=f.groups.find(S=>S.source===t.name),x=p?.groups.some(S=>S.source===t.name&&S.status==="pending");p=f,!m&&x&&y?.status==="ready"&&y.items.length&&f.highlight?.source!==t.name&&e.hover(t.name,0)}),b=(f,y)=>{if(!y&&p?.open&&p.hit?.position==="leading"&&(f==="enter"||f==="tab")){if(f==="enter"&&!m&&t.usesHostGoal(o,"/"+p.hit.query))return"pass";let x=p.groups.find(S=>S.source===t.name);if(!m&&x?.status==="pending"&&t.accepts(o))return"consumed";if(f==="enter"&&p.highlight?.source===t.name&&x?.items[p.highlight.index]?.name==="/"+p.hit.query)return"pass"}return l.call(e,f,y)};l&&(e.arbitrate=b);let v={source:t,count:1,release(){--v.count>0||(g?.(),r?.(),e.adjudicate===i&&(e.adjudicate=s),e.resolveClaim===d&&(e.resolveClaim=c),e.arbitrate===b&&(e.arbitrate=l),_a.delete(e))}};return _a.set(e,v),v.release}var hu=`.gb-automation, .gb-auto-list-view, .gb-auto-editor, .gb-auto-fields, .gb-auto-detail, .gb-auto-history, .gb-auto-issued {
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
`;var _=Re(Me(),1);var yu={person:"\u4EBA\u5DE5",schedule:"\u65E5\u7A0B",workflow:"\u4EBA\u5DE5\u542F\u52A8\u5DE5\u4F5C\u6D41",ci:"CI",webhook:"Webhook",github:"GitHub",handoff:"Bot \u8F6C\u6D3E",service:"\u540E\u53F0\u670D\u52A1",unknown:"\u5F85\u786E\u8BA4",unattended:"\u65E0\u4EBA\u503C\u5B88",any:"\u5168\u90E8\u6765\u6E90"},wu=({title:e,action:t=null,className:n="",children:a})=>(0,_.createElement)("section",{className:`bt-set-section ${n}`.trim()},t?(0,_.createElement)("div",{className:"bt-la-sec-head"},(0,_.createElement)("h3",null,e),t):e?(0,_.createElement)("h3",null,e):null,(0,_.createElement)("div",{className:"bt-set-card"},a)),xu=({label:e,hint:t,children:n,className:a=""})=>(0,_.createElement)("div",{className:`bt-set-row ${a}`.trim()},(0,_.createElement)("div",{className:"bt-set-copy"},(0,_.createElement)("span",null,e),t?(0,_.createElement)("span",{className:"bt-set-hint"},t):null),n?(0,_.createElement)("div",{className:"bt-set-control"},n):null);function ku(e,t,n="list"){let[a,o]=(0,_.useState)(),[r,s]=(0,_.useState)(!1),[c,l]=(0,_.useState)(""),i=(0,_.useRef)(!1),d=(0,_.useCallback)((m,g)=>e.dispatch({action:t+"."+m,...g}),[e,t]);(0,_.useEffect)(()=>{let m=!1;return d(n).then(g=>{m||o(g)},g=>{m||l(g.message)}),()=>{m=!0}},[d,n]);async function p(m,g,b){if(!i.current){i.current=!0,s(!0),l("");try{let v=await d(m,g);b?b(v,o):o(v)}catch(v){l(v.message)}finally{i.current=!1,s(!1)}}}return{busy:r,error:c,data:a,perform:p,setError:l}}var vu={title:"\u4EA4\u4ED8\u786E\u8BA4",parameters:{summary:"string"},functions:["bot-status"],view:{type:"stack",children:[{type:"text",text:"{{bot_name}} \u63D0\u4EA4\u4E86\u4EA4\u4ED8\u7ED3\u679C"},{type:"callout",text:"{{summary}}"},{type:"confirm",id:"check-deliverable",confirmLabel:"\u786E\u8BA4",cancelLabel:"\u8981\u6C42\u4FEE\u6539"}]}},$n=e=>JSON.stringify(e,null,2);function Su({client:e,roster:t,Section:n,Row:a}){let o=n??wu,r=a??xu,{data:s,busy:c,error:l,setError:i,perform:d}=ku(e,"components"),[p,m]=(0,_.useState)(""),[g,b]=(0,_.useState)(()=>$n(vu)),[v,f]=(0,_.useState)(),y=s?.components.find(I=>I.name===p),x=!!t.readOnly||c||!s;function S(I){try{let N=JSON.parse(g);I==="preview"?d(I,{template:N},f):d(I,{name:p,template:N})}catch{i("\u7EC4\u4EF6\u5B9A\u4E49\u987B\u4E3A\u6709\u6548 JSON")}}return(0,_.createElement)("div",{className:"bt-settings-form"},l&&(0,_.createElement)("p",{role:"alert",className:"bt-danger",style:{margin:"0 0 12px"}},l),s&&(0,_.createElement)(o,{title:"\u4E1A\u52A1\u7EC4\u4EF6"},(0,_.createElement)(r,{label:"\u9009\u62E9\u7EC4\u4EF6",hint:"\u9009\u62E9\u5DF2\u6709\u7EC4\u4EF6\u4FEE\u6539\uFF0C\u6216\u521B\u5EFA\u65B0\u7EC4\u4EF6"},(0,_.createElement)("select",{className:"bt-select","aria-label":"\u9009\u62E9\u7EC4\u4EF6",value:y?p:"",onChange:I=>{let N=s.components.find(M=>M.name===I.target.value);m(N?.name??""),b($n(N?.draft??vu)),f(void 0)}},(0,_.createElement)("option",{value:""},"\u65B0\u5EFA\u7EC4\u4EF6"),...s.components.map(I=>(0,_.createElement)("option",{key:I.name,value:I.name},I.name+(I.published?" \xB7 v"+I.published.version:" \xB7 \u8349\u7A3F")))))),(0,_.createElement)("form",{className:"bt-automation-form",onSubmit:I=>{I.preventDefault(),S("save")}},(0,_.createElement)(o,{title:y?"\u7F16\u8F91\u7EC4\u4EF6\u5B9A\u4E49":"\u65B0\u5EFA\u7EC4\u4EF6\u5B9A\u4E49"},(0,_.createElement)(r,{label:"\u7EC4\u4EF6\u540D\u79F0",hint:"\u5C0F\u5199\u5B57\u6BCD\u5F00\u5934\uFF0C\u652F\u6301\u5C0F\u5199\u5B57\u6BCD\u3001\u6570\u5B57\u4E0E\u8FDE\u5B57\u7B26"},(0,_.createElement)("input",{className:"bt-input","aria-label":"\u7EC4\u4EF6\u540D\u79F0",value:p,onChange:I=>m(I.target.value),required:!0,pattern:"[a-z][a-z0-9-]*",maxLength:40})),(0,_.createElement)("div",{className:"bt-set-row bt-set-paste"},(0,_.createElement)("div",{className:"bt-set-copy"},(0,_.createElement)("span",null,"\u7EC4\u4EF6\u5B9A\u4E49"),(0,_.createElement)("span",{className:"bt-set-hint"},"JSON \u683C\u5F0F\u7684\u7EC4\u4EF6\u89C6\u56FE\u4E0E\u53C2\u6570\u5B9A\u4E49")),(0,_.createElement)("textarea",{rows:12,className:"bt-input bt-input-area","aria-label":"\u7EC4\u4EF6\u5B9A\u4E49",value:g,onChange:I=>{b(I.target.value),f(void 0)},spellCheck:!1})),(0,_.createElement)("div",{className:"bt-automation-form-foot"},(0,_.createElement)("button",{type:"button",className:"bt-soft bt-soft-sm",disabled:x,onClick:()=>S("preview")},"\u9884\u89C8\u5B9A\u4E49"),(0,_.createElement)("button",{type:"submit",className:"bt-send bt-soft-sm",disabled:x},"\u4FDD\u5B58\u8349\u7A3F")),v&&(0,_.createElement)("div",{style:{padding:"12px 16px",borderTop:"0.5px solid var(--bt-line)"}},(0,_.createElement)(xs,{title:v.title,view:v.view,busy:!0})))),y&&(0,_.createElement)(o,{title:"\u53D1\u5E03\u4E0E\u6388\u6743"},(0,_.createElement)(r,{label:"\u53D1\u5E03\u72B6\u6001",hint:"\u53EA\u6709\u5DF2\u53D1\u5E03\u7684\u7EC4\u4EF6\u7248\u672C\u53EF\u5728\u4F1A\u8BDD\u6216\u5DE5\u4F5C\u6D41\u4E2D\u88AB\u6E32\u67D3"},(0,_.createElement)("span",{role:"status",className:"bt-set-hint",style:{fontWeight:600}},y.published?"\u5DF2\u53D1\u5E03 v"+y.published.version:"\u8349\u7A3F\u5F85\u53D1\u5E03")),(0,_.createElement)("div",{className:"bt-automation-form-foot"},(0,_.createElement)("button",{type:"button",className:"bt-send bt-soft-sm",disabled:x,onClick:()=>d("publish",{name:p})},"\u53D1\u5E03\u5DF2\u4FDD\u5B58\u8349\u7A3F"),y.published&&(0,_.createElement)("button",{type:"button",className:"bt-soft bt-soft-sm bt-danger",disabled:x,onClick:()=>d("unpublish",{name:p})},"\u4E0B\u67B6\u7EC4\u4EF6")),(0,_.createElement)("form",{key:$n([p,y.bots,y.allowedFunctions]),className:"bt-automation-form",onSubmit:I=>{I.preventDefault();let N=new FormData(I.currentTarget);d("grants",{name:p,bots:N.getAll("bot"),functions:N.getAll("function")})}},(0,_.createElement)("fieldset",{disabled:x,style:{border:0,padding:0,margin:0,display:"contents"}},(0,_.createElement)(r,{label:"\u5141\u8BB8\u4F7F\u7528\u7684 Bot",hint:"\u52FE\u9009\u5141\u8BB8\u8C03\u7528\u6B64\u7EC4\u4EF6\u6E32\u67D3\u5361\u7247\u7684 Bot"},(0,_.createElement)("div",{className:"bt-browser-action-list"},t.bots.map(I=>(0,_.createElement)("label",{key:I.id,className:"bt-browser-action-choice"},(0,_.createElement)("input",{type:"checkbox",name:"bot",value:I.id,defaultChecked:y.bots.includes(I.id)}),I.name)))),(0,_.createElement)(r,{label:"\u6570\u636E\u51FD\u6570\u6388\u6743",hint:"\u5141\u8BB8\u6B64\u7EC4\u4EF6\u6267\u884C\u63D2\u69FD\u66FF\u6362\u7684\u6570\u636E\u51FD\u6570"},(0,_.createElement)("div",{className:"bt-browser-action-list"},s.functions.map(I=>(0,_.createElement)("label",{key:I.id,className:"bt-browser-action-choice"},(0,_.createElement)("input",{type:"checkbox",name:"function",value:I.id,defaultChecked:y.allowedFunctions.includes(I.id)}),I.title+" \xB7 "+Object.keys(I.slots).map(N=>"{{"+N+"}}").join("\u3001"))))),(0,_.createElement)("div",{className:"bt-automation-form-foot"},(0,_.createElement)("button",{type:"submit",className:"bt-send bt-soft-sm"},"\u4FDD\u5B58\u6388\u6743"))))))}var Mg={name:"",origin:"unattended",tool:"changes",effect:"ask",enabled:!0},ja={allow:"\u7EE7\u7EED\u73B0\u6709\u6743\u9650\u68C0\u67E5",ask:"\u9700\u8981\u6279\u51C6",deny:"\u62D2\u7EDD"};function za(e,t,n,a){return(0,_.createElement)("select",{name:e,className:"bt-select","aria-label":a,defaultValue:n},...t.map(o=>(0,_.createElement)("option",{key:o,value:o},yu[o]??(o||"\u5168\u90E8\u6765\u6E90"))))}function $a(e,t,n,a,o){return(0,_.createElement)("select",{name:t,className:"bt-select","aria-label":o,defaultValue:n??""},(0,_.createElement)("option",{value:""},a),...e.map(r=>(0,_.createElement)("option",{key:r.id,value:r.id},r.name)))}function Bg(e){let t=URL.createObjectURL(new Blob([$n(e)],{type:"application/json"})),n=document.createElement("a");n.href=t,n.download="godbot-execution-audit.json",n.click(),setTimeout(()=>URL.revokeObjectURL(t),1e4)}function Nu({client:e,roster:t,Section:n,Row:a}){let o=n??wu,r=a??xu,{data:s,error:c,busy:l,perform:i}=ku(e,"governance","view"),[d,p]=(0,_.useState)(),[m,g]=(0,_.useState)(),[b,v]=(0,_.useState)({}),f=s?.rules.find(S=>S.id===d)??Mg,y=s?.origins??[],x=!!t.readOnly||l||!s;return(0,_.createElement)("div",{className:"bt-settings-form"},c&&(0,_.createElement)("p",{role:"alert",className:"bt-danger",style:{margin:"0 0 12px"}},c),s&&(0,_.createElement)(o,{title:"\u6267\u884C\u7B56\u7565\u89C4\u5219"},(0,_.createElement)(r,{label:"\u9009\u62E9\u89C4\u5219",hint:"\u9009\u62E9\u5DF2\u6709\u89C4\u5219\u4FEE\u6539\u6216\u521B\u5EFA\u65B0\u89C4\u5219"},(0,_.createElement)("select",{className:"bt-select","aria-label":"\u89C4\u5219",value:d??"",onChange:S=>p(S.target.value||void 0)},(0,_.createElement)("option",{value:""},"\u65B0\u5EFA\u89C4\u5219"),...s.rules.map(S=>(0,_.createElement)("option",{key:S.id,value:S.id},S.name+(S.enabled?"":" \xB7 \u5DF2\u505C\u7528")))))),(0,_.createElement)("form",{key:$n(f),className:"bt-automation-form",onSubmit:S=>{S.preventDefault();let I=new FormData(S.currentTarget);i("save",{id:d,rule:{...Object.fromEntries(I),enabled:I.has("enabled")}})}},(0,_.createElement)(o,{title:d?"\u7F16\u8F91\u89C4\u5219":"\u65B0\u5EFA\u89C4\u5219"},(0,_.createElement)("fieldset",{disabled:x,style:{border:0,padding:0,margin:0,display:"contents"}},(0,_.createElement)(r,{label:"\u89C4\u5219\u540D\u79F0",hint:"\u4FBF\u4E8E\u8BC6\u522B\u8BE5\u62E6\u622A\u6216\u653E\u884C\u7B56\u7565\u7684\u540D\u79F0"},(0,_.createElement)("input",{name:"name",className:"bt-input","aria-label":"\u89C4\u5219\u540D\u79F0",defaultValue:f.name,required:!0,maxLength:100})),(0,_.createElement)(r,{label:"\u53D1\u8D77\u6765\u6E90",hint:"\u9650\u5236\u89E6\u53D1\u8C03\u7528\u7684\u6765\u6E90\u73AF\u5883"},za("origin",["any","unattended",...y],f.origin,"\u53D1\u8D77\u6765\u6E90")),(0,_.createElement)(r,{label:"\u5E94\u7528\u4E8E Bot",hint:"\u9650\u5236\u6B64\u89C4\u5219\u751F\u6548\u7684\u7279\u5B9A Bot\uFF0C\u7559\u7A7A\u5E94\u7528\u4E8E\u5168\u90E8 Bot"},$a(t.bots,"botId",f.botId,"\u5168\u90E8 Bot","\u5E94\u7528\u4E8E Bot")),(0,_.createElement)(r,{label:"\u5DE5\u5177",hint:"\u5339\u914D\u7684\u5DE5\u5177\u540D\u79F0\uFF0C\u4F8B\u5982 remember\u3001changes \u6216 *"},(0,_.createElement)("input",{name:"tool",className:"bt-input","aria-label":"\u5DE5\u5177",defaultValue:f.tool,placeholder:"changes\u3001* \u6216\u5DE5\u5177\u540D\u79F0",required:!0})),(0,_.createElement)(r,{label:"\u76EE\u6807",hint:"\u5339\u914D\u8C03\u7528\u7684\u76EE\u6807\uFF0C\u5982\u7F51\u5740\u6216\u5BF9\u8C61\u6807\u8BC6\uFF08\u53EF\u9009\uFF09"},(0,_.createElement)("input",{name:"target",className:"bt-input","aria-label":"\u76EE\u6807",defaultValue:f.target,placeholder:"\u53EF\u9009\uFF0C\u4F8B\u5982 https://example.com"})),(0,_.createElement)(r,{label:"\u51B3\u5B9A",hint:"\u547D\u4E2D\u89C4\u5219\u65F6\u7684\u6267\u884C\u52A8\u4F5C"},(0,_.createElement)("select",{name:"effect",className:"bt-select","aria-label":"\u51B3\u5B9A",defaultValue:f.effect},(0,_.createElement)("option",{value:"ask"},"\u8981\u6C42\u6279\u51C6"),(0,_.createElement)("option",{value:"deny"},"\u7981\u6B62"))),(0,_.createElement)(r,{label:"\u89C4\u5219\u72B6\u6001",hint:"\u542F\u7528\u6216\u505C\u7528\u6B64\u6761\u89C4\u5219"},(0,_.createElement)("label",{className:"bt-browser-action-choice"},(0,_.createElement)("input",{type:"checkbox",name:"enabled",defaultChecked:f.enabled}),"\u542F\u7528")),(0,_.createElement)("div",{className:"bt-automation-form-foot"},(0,_.createElement)("button",{type:"submit",className:"bt-send bt-soft-sm"},"\u4FDD\u5B58\u89C4\u5219"),d&&(0,_.createElement)("button",{type:"button",className:"bt-soft bt-soft-sm bt-danger",onClick:()=>i("remove",{id:d},(S,I)=>{p(void 0),I(S)})},"\u5220\u9664\u89C4\u5219"))))),(0,_.createElement)("form",{className:"bt-automation-form",onSubmit:S=>{S.preventDefault(),i("preview",Object.fromEntries(new FormData(S.currentTarget)),g)}},(0,_.createElement)(o,{title:"\u9884\u89C8\u89C4\u5219\u7ED3\u679C"},(0,_.createElement)(r,{label:"\u53D1\u8D77\u6765\u6E90"},za("origin",y,"schedule","\u9884\u89C8\u53D1\u8D77\u6765\u6E90")),(0,_.createElement)(r,{label:"Bot"},$a(t.bots,"botId","","\u8BF7\u9009\u62E9 Bot","\u9884\u89C8 Bot")),(0,_.createElement)(r,{label:"\u5DE5\u5177\u540D\u79F0"},(0,_.createElement)("input",{name:"tool",className:"bt-input","aria-label":"\u5DE5\u5177\u540D\u79F0",defaultValue:"browser_click",required:!0})),(0,_.createElement)(r,{label:"\u76EE\u6807"},(0,_.createElement)("input",{name:"target",className:"bt-input","aria-label":"\u9884\u89C8\u76EE\u6807",placeholder:"\u53EF\u9009"})),(0,_.createElement)("div",{className:"bt-automation-form-foot"},(0,_.createElement)("button",{type:"submit",className:"bt-soft bt-soft-sm",disabled:l||!s},"\u67E5\u770B\u5339\u914D"),m&&(0,_.createElement)("p",{role:"status",className:"bt-set-hint",style:{fontWeight:600}},ja[m.decision]+(m.reason?" \xB7 "+m.reason:""))))),(0,_.createElement)(o,{title:"\u6267\u884C\u5BA1\u8BA1"},(0,_.createElement)("form",{className:"bt-automation-form",onSubmit:S=>{S.preventDefault();let I=Object.fromEntries(new FormData(S.currentTarget));v(I),i("view",I)}},(0,_.createElement)(r,{label:"\u6765\u6E90"},za("origin",["","unattended",...y],"","\u5BA1\u8BA1\u6765\u6E90")),(0,_.createElement)(r,{label:"\u51B3\u5B9A"},(0,_.createElement)("select",{name:"decision",className:"bt-select","aria-label":"\u5BA1\u8BA1\u51B3\u5B9A"},(0,_.createElement)("option",{value:""},"\u5168\u90E8\u51B3\u5B9A"),...Object.entries(ja).map(([S,I])=>(0,_.createElement)("option",{key:S,value:S},I)))),(0,_.createElement)(r,{label:"Bot"},$a(t.bots,"botId","","\u5168\u90E8 Bot","\u5BA1\u8BA1 Bot")),(0,_.createElement)("div",{className:"bt-automation-form-foot"},(0,_.createElement)("button",{type:"submit",className:"bt-soft bt-soft-sm",disabled:l},"\u7B5B\u9009\u548C\u5237\u65B0"),(0,_.createElement)("button",{type:"button",className:"bt-soft bt-soft-sm",disabled:l,onClick:()=>i("export",b,Bg)},"\u5BFC\u51FA\u5BA1\u8BA1 JSON"))),(s?.audit??[]).length>0?(0,_.createElement)("div",{style:{padding:"8px 16px",display:"grid",gap:"8px",borderTop:"0.5px solid var(--bt-line)"}},s.audit.map(S=>(0,_.createElement)("p",{key:S.id,className:"bt-set-hint",style:{margin:0,fontSize:"12px"}},ao(S.time)+" \xB7 "+(t.byId[S.botId]?.name??S.botId)+" \xB7 "+(yu[S.origin.kind]??S.origin.kind)+" \xB7 "+S.name+" \xB7 "+(S.effect??ja[S.decision])+(S.reason?" \xB7 "+S.reason:"")))):(0,_.createElement)("p",{className:"bt-set-hint",style:{padding:"12px 16px",margin:0}},"\u6682\u65E0\u5BA1\u8BA1\u8BB0\u5F55")))}var Dg=Kt(()=>import("./lazy-terminals-2TOESJCA.js").then(e=>({default:e.TerminalPanel}))),Eu="dsh.godbot.bot-session.v1",Cu=Object.entries(Ps).map(([e,{name:t,command:n}])=>({route:e,name:t,command:n})),_g=`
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
`;function jg(e,t,n,a){let{botId:o,sessionId:r}=t??{},[s,c]=(0,Ke.useState)();return(0,Ke.useEffect)(()=>{if(!o||!r||a)return;let l,i=!0,d=!1;async function p(){if(!d){d=!0,clearTimeout(l);try{let g=await e.terminalStatus({botId:o,sessionId:r});i&&c(g.active?r:void 0)}catch{}d=!1,i&&(l=setTimeout(p,document.hidden?1e4:n?2e3:4e3))}}let m=()=>{document.hidden||p()};return document.addEventListener("visibilitychange",m),p(),()=>{i=!1,clearTimeout(l),document.removeEventListener("visibilitychange",m)}},[e,o,r,n,!!a]),a?t!=null&&a[r]===!0:t!=null&&s===r}function zg(){try{return sessionStorage.getItem(Eu)}catch{return null}}function Tu(e){if(e)try{sessionStorage.setItem(Eu,e)}catch{}}function $g({ctx:e,client:t,report:n,text:a,bot:o,sessionId:r}){let s=n.partId??r,{seq:c,messageId:l}=n,i=s&&e.sessions.binding(s)?.eventSource?.getSnapshot().entries,d=sd(i,c,l),p=o?.id,m=JSON.stringify([p,s,c,l]),g=p&&s&&Number.isInteger(c)?()=>t.claudeReportSession({botId:p,sessionId:s,seq:c,messageId:l}):void 0,v=o&&(o.sessionId??o.id)===r&&(o.model??o.appliedModel)?.split("/")[0]==="local-claude-code"?()=>t.claudeStats({botId:p,sessionId:r}):void 0;return(0,Ke.createElement)(Sd,{...n,text:a,loadStats:v,sessionUsage:d,loadSession:g,receiptKey:m})}function Ua(){let e=Qt(_g+Kn+Yd+Hd+hu,"team-controls");return()=>e.remove()}function Iu(e,t,n,a){return Xd(e,t,n,o=>Ug(e,t,n,a,o))}function Ug(e,t,n,a,o){let r=Zd(typeof a=="string"?a:void 0,zg()),s=a?.settings,c=a?.workBoard,l=!0,i,d=f=>i?.byId[f]?.id??i?.roomsById[f]?.id,m=document.querySelector('[class*="_sidebarCol"]')?.parentElement?.hasAttribute("data-sidebar-collapsed"),g={active:()=>l,manageLocale:n.manageLocale,locationRoute:n.locationRoute,sessionSelection:bu,clusterButton:n.clusterButton,back:n.back,turnReport:ad,earlierReports:rd,renderReport:(f,y,x,S)=>(0,Ke.createElement)($g,{ctx:e,client:t,report:f,text:y,bot:x,sessionId:S}),...gl(t),browserDrawerPane(f,y,x,S){return(0,Ke.createElement)(bl,{client:t,bot:f,sessionId:y,roster:x,actions:S})},useNativeTerminalActive:(f,y,x,S)=>jg(t,Yo(f,y,x),S,x?.nativeTerminals),nativePane(f,y,x,S,I,N,M){let A=Yo(f,y,x);return A?(0,Ke.createElement)(Jt,{fallback:(0,Ke.createElement)(Et,{variant:"panel",label:h("Loading\u2026")})},(0,Ke.createElement)(Dg,{client:t,target:{...A,workItemId:M},close:S,mode:I,onModeChange:$=>N.showDetails(y,Li[$],M),openWork:$=>N.openWorkBoard({id:$})})):(0,Ke.createElement)("p",{role:"status"},"\u8BF7\u9009\u62E9\u5F53\u524D Bot \u7684 CLI \u4F1A\u8BDD\u3002")},useExecutionTools:(f,y,x,S)=>vr(t,f,y,x,S),inlineExecution:(f,y,x,S,I,N,M)=>(0,Ke.createElement)(yr,{key:f,client:t,botId:y,sessionId:x,turn:S,running:I,events:N,openWorkItem:M}),memberProcess:({key:f,botId:y,sessionId:x,turn:S,running:I,openWorkItem:N})=>(0,Ke.createElement)(wr,{key:f,client:t,botId:y,sessionId:x,turn:S,running:I,openWorkItem:N}),delegatedTools:(f,y,x)=>(0,Ke.createElement)(xr,{key:JSON.stringify([f.sessionId,f.turn]),client:t,...f,useWork:y,close:x}),backgroundTasks:(f,y,x,S)=>(0,Ke.createElement)(Qd,{key:f.sessionId,sessionId:f.sessionId,useWork:y,readOnly:S,actions:x}),providerAgents:({readOnly:f,...y})=>(0,Ke.createElement)(Gd,{client:t,call:Se,builtins:Cu,AgentLogo:Go,AgentForm:Nd,readOnly:f,SignIn:f?void 0:Ms,...y}),botAgentUsage:f=>(0,Ke.createElement)(qd,{client:t,call:Se,AgentLogo:Go,...f}),sandboxSettings:f=>(0,Ke.createElement)(Ad,{client:t,builtins:Cu,...f}),taskSettings:(f,y,x,S)=>(0,Ke.createElement)(pu,{client:t,actions:x,page:f,focus:y,readOnly:S}),automations:()=>t.dispatch({action:"automation.setup.view"}),conversationSchedules:f=>(0,Ke.createElement)(Zo,{client:t,...f}),platformSettings(f,y,x,S,I={}){return f==="automation"?(0,Ke.createElement)(Zo,{key:JSON.stringify(S),client:t,roster:y,actions:x,initial:S}):(0,Ke.createElement)("div",{className:"gb-platform"},(0,Ke.createElement)({components:Su,governance:Nu}[f],{client:t,roster:y,actions:x,initial:S,...I}))},useProviderChoices:(f,y)=>Vd(f,y,t),async changeProvider(f,y,x,S,I,N){if(y?.disabled||!y&&x.startsWith("local-"))throw new Error("\u8FD0\u884C\u8D26\u53F7\u5DF2\u53D8\u5316\uFF0C\u8BF7\u91CD\u65B0\u9009\u62E9\u63D0\u4F9B\u5546\u3002");let M={"local-antigravity":"antigravity","local-claude-code":"claude","local-codex-cli":"codex"}[y?.route];return y?.accountId||f.accountProfileId&&M?S.afterSandboxBinding(t.dispatch({action:"sandbox-bot-bind",botId:f.id,kind:y.kind??M,accountProfileId:y.accountId??null,...y.cwd?{cwd:y.cwd}:{}})):S.updateBot(f.id,{model:x,changeEngine:!0,...N,...I(f,x)})},openInitialSettings(f){if(c){let x=c;c=null,f.openWorkBoard(x)}if(!s)return;let y=s;s=null,f.openSettings(y)},sandboxBinding(f,y,x){if(y.readOnly)return null;let S=(f.appliedModel??f.model??"").split("/")[0],I=f.sandboxKind??{"local-antigravity":"antigravity","local-claude-code":"claude","local-codex-cli":"codex"}[S];return(0,Ke.createElement)(Cd,{key:"sandbox-"+f.id,client:t,subject:f,kind:I,fullTeam:!0,onSave:N=>x.afterSandboxBinding(t.dispatch({action:"sandbox-bot-bind",botId:f.id,...N}))})},connectorTools:f=>(0,Ke.createElement)(Jd,{key:"connector-tools-"+f.id,client:t,bot:f,sessionId:f.sessionId??f.id}),startCli:f=>(0,Ke.createElement)(Kd,{...f,key:f.bot.id}),installSlash(f,y,x,S){let I=mu(y,x,t,{goalFace:()=>({label:h("Goal"),description:h("Set a goal. The Bot keeps working until it is done"),icon:mr,token:Wn().toLowerCase().startsWith("zh")?"\u76EE\u6807":"goal"})}),N=f.registerSource(I);return x.bindGodbotSlash=M=>fu(S(M),I,M),()=>{delete x.bindGodbotSlash,N()}},home(f,y){return i=f,r(f,y)},navigation(f,y,x){return i=y,(0,Ke.createElement)(hl,{client:t,wide:f,computerButton:n.computerButton,onInbox:n.onInbox,onTransfer:n.onTransfer,onAutomation:()=>x.openSettings("automation"),onBack:n.back,onWorkBoard:()=>x.openWorkBoard(),onWork:()=>x.openWorkBoard({filters:{tab:"mine"}})})}},b=e.plugin({inject:Zc,apply(f){if(l)try{nd(f,g),f.effect(Ua,"Godbot team styles"),o()}catch(y){throw o(y),y}}}),v=e.sessions.list.subscribe(()=>{let f=Ba(e);(d(f)||i?.agentOf[f])&&Tu(f)});return()=>{l=!1,v();let f=Ba(e);(d(f)||i?.agentOf[f])&&Tu(f),b.dispose();let y=document.querySelector('[class*="_sidebarCol"]')?.parentElement;y&&m!=null&&!y.hasAttribute("data-sidebar-drawer")&&y.hasAttribute("data-sidebar-collapsed")!==m&&e.layout.toggleSidebar()}}var Au=`/* Base controls. Every selector sits wholly inside :where(), so it has zero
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
`;var Ru=`.gb-modal {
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
`;var Lu=`.gb-inbox-section {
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
`;var Ou=`/* DSH mounts this overlay while a team workspace starts or cannot start. Its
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
`;var xt=Re(Me(),1);var Vg=(0,xt.lazy)(()=>import("./computer-panels-HZNZYHPB.js").then(e=>({default:e.ClusterPanel})));function Pu(e){let t=(0,xt.useSyncExternalStore)(ro,bn),n=pn(t),a=e.cardId||"",o=Mn(e.cardId?"Dispatch to worker":"Worker cluster");return(0,xt.createElement)(xt.Fragment,null,(0,xt.createElement)("div",null,(0,xt.createElement)("button",{type:"button",className:"wb-btn",onClick:()=>_t({panel:"cluster",cluster:a?"dispatch":"",clusterCard:a})},o)),a&&n.panel==="cluster"&&n.clusterCard===a?(0,xt.createElement)(xt.Suspense,{fallback:(0,xt.createElement)(Et,{variant:"panel",overlay:!0,label:h("Loading\u2026")})},(0,xt.createElement)(Vg,{...e,activeView:n.cluster,close:()=>_t({panel:""},{replace:!0,backToPanelParent:!0}),onView:s=>_t({panel:"cluster",cluster:s}),boardHref:s=>yl(t,{hash:s,panel:""})})):null)}var No={fromHistory:!0};function qa(e,t){let n=Bn(e,t);if(!n)return null;let a=n.botId??n.roomId;return a?jo(a,n.sessionId):jo(n.sessionId)}function Hg(e,t,n){let a=n.chat??(n.legacySession?{sessionId:n.legacySession}:null);if(!a)return;let o=(d,p)=>Object.hasOwn(d,p)?d[p]:void 0,r=o(t.byId,a.sessionId),s=o(t.roomsById,a.sessionId),c=r??s;if(!c&&!o(t.agentOf,a.sessionId))return;let l=c?.sessionId??c?.id??a.sessionId,i=o(r?t.byId:t.roomsById,a.partId);c&&a.partId&&a.partId!==l&&i===c?(e.sessions.setMainSession(c.id),e.sessions.setViewedPart(c.id,a.partId)):e.uiWorkspace.openSession(l)}function Mu(e,t){let n,a,o=()=>{},r,s=!1,c=()=>r?.hooks?.roster.getSnapshot(),l=()=>e.sessions.activeTarget.getSnapshot(),i=(d,p)=>{!s||!d||d===n||(n=d,a=void 0,t(d,p))};return{navigate:i,close:()=>i(qa(c(),l())??Yn),receive(d){d!==n&&(n=d,a=d,o())},bind(){s=!0;let d,p,m=l(),g=!1,b=!0,v=()=>{g=!1;let S=c();if(!b||!S?.ready)return;let{actions:I}=r;if(a!==void 0){let $=zo(a);if(a=void 0,$.workBoard?I.openWorkBoard($.workBoard,No):$.settings?I.openSettings($.settings.page,$.settings.id,No):(I.closeWorkBoard(No),I.closeSettings(No),Hg(e,S,$)),m=l(),$.workBoard||$.settings)return;let z=qa(S,m);z&&i(z,{replace:!0});return}let N=l(),M=r.hooks.ui.getSnapshot();if(M.workBoard||M.settings){m=N;return}let A=n===Yn||n==="";(N!==m||A)&&(m=N,i(qa(S,N),{replace:A}))};o=()=>{g||(g=!0,queueMicrotask(v))};let f=()=>{r=e.slots.entries("sidebar.workspaces")[0]?.inject?.();let S=r?.hooks?.roster;S!==p&&(d?.(),p=S,d=S?.subscribe(o)),o()},y=e.slots.subscribe("sidebar.workspaces",f),x=e.sessions.activeTarget.subscribe(o);return f(),()=>{b=!1,s=!1,o=()=>{},x(),y(),d?.(),r=void 0}}}}var Kg=(0,j.lazy)(()=>import("./RemoteWorkspace-UG5BTTX4.js").then(e=>({default:e.RemoteWorkspace}))),Jg=(0,j.lazy)(()=>import("./WorkspaceReview-GYVUQNWK.js").then(e=>({default:e.WorkspaceReview}))),Yg=Object.freeze({wide:!0}),Bu={en:{label:"Color scheme",system:"Follow system",light:"Light",dark:"Dark"},zh:{label:"\u663E\u793A\u6A21\u5F0F",system:"\u8DDF\u968F\u7CFB\u7EDF",light:"\u6D45\u8272",dark:"\u6DF1\u8272"},"zh-TW":{label:"\u986F\u793A\u6A21\u5F0F",system:"\u8DDF\u96A8\u7CFB\u7D71",light:"\u6DFA\u8272",dark:"\u6DF1\u8272"}};function Du({ctx:e}){let[t,n]=(0,j.useState)(Xa),a=e.get("locale"),o=(0,j.useSyncExternalStore)(a.subscribe,()=>a.getLocale().active,()=>a.getLocale().active),r=Bu[o]??Bu.en,s=c=>{n(c);try{localStorage.setItem(Qa,c)}catch{}Za(c),e.emit("theme/change")};return(0,j.createElement)("div",{className:"bt-set-row","data-standalone-appearance":""},(0,j.createElement)("div",{className:"bt-set-copy"},(0,j.createElement)("span",null,r.label)),(0,j.createElement)("div",{className:"bt-set-control"},(0,j.createElement)("select",{className:"bt-select","aria-label":r.label,value:t,onChange:c=>s(c.target.value)},(0,j.createElement)("option",{value:"system"},r.system),(0,j.createElement)("option",{value:"light"},r.light),(0,j.createElement)("option",{value:"dark"},r.dark))))}function Qg({ctx:e,snapshot:t,hostIdentity:n}){let a=e.get("locale"),o=(0,j.useSyncExternalStore)(a.subscribe,()=>a.getLocale().active,()=>a.getLocale().active);return(0,j.createElement)(j.Fragment,null,(0,j.createElement)("div",{className:"bt-set-row","data-standalone-locale":""},(0,j.createElement)("div",{className:"bt-set-copy"},(0,j.createElement)("span",null,"\u754C\u9762\u8BED\u8A00 (Language)"),(0,j.createElement)("span",{className:"bt-set-hint"},"\u5B9E\u65F6\u5207\u6362\u5DE5\u4F5C\u53F0\u8BED\u8A00")),(0,j.createElement)("div",{className:"bt-set-control"},(0,j.createElement)("select",{className:"bt-select","aria-label":"\u754C\u9762\u8BED\u8A00",value:o.startsWith("en")?"en":o==="zh-TW"?"zh-TW":"zh",onChange:r=>a.setLanguage(r.target.value)},(0,j.createElement)("option",{value:"zh"},"\u7B80\u4F53\u4E2D\u6587"),(0,j.createElement)("option",{value:"zh-TW"},"\u7E41\u9AD4\u4E2D\u6587"),(0,j.createElement)("option",{value:"en"},"English")))),(0,j.createElement)("div",{className:"bt-set-row","data-host-identity":""},(0,j.createElement)("div",{className:"bt-set-copy"},(0,j.createElement)("span",null,"\u5BBF\u4E3B\u6784\u5EFA\u6807\u8BC6 (Host identity)"),(0,j.createElement)("span",{className:"bt-set-hint"},`version=${n?.version??t?.version??"unknown"} \xB7 build=${n?.buildId??"unknown"} \xB7 assets=${String(n?.clientSha256??"").slice(0,12)||"n/a"}`))))}function Xg({ctx:e,useRoster:t}){let n=t(a=>a);return(0,j.useEffect)(()=>{n?.ready&&e.sessions.syncFromSnapshot(n.bots,n.rooms,n.partActivity,n.agents,n.partTitles)},[e,n]),null}function Zg({ctx:e,feed:t,client:n,hostIdentity:a}){let o=(0,j.useMemo)(()=>{let g=e.slots.entries("sidebar.workspaces")[0],b=typeof g?.inject=="function"?g.inject():null,v=b?.hooks?.roster,f=b?.hooks?.ui,y=b?.actions,x=I=>b?.hooks?.[I]?Ro(b.hooks[I]):void 0,S={useRoster:x("roster"),useWork:x("work"),useCards:x("cards"),useHeldCards:x("heldCards"),workStore:b?.hooks?.work};return{rosterStore:v,uiStore:f,actions:y,hooks:S}},[e,e.slots.getVersion("sidebar.workspaces")]),r=(0,j.useSyncExternalStore)(o.rosterStore?.subscribe??(()=>()=>{}),o.rosterStore?.getSnapshot??(()=>Rn),o.rosterStore?.getSnapshot??(()=>Rn)),s=(0,j.useMemo)(()=>{let m=o.uiStore;return m?Ro(m):(g=b=>b)=>g({})},[o.uiStore]),c=(0,j.useSyncExternalStore)(e.sessions.activeTarget.subscribe,e.sessions.activeTarget.getSnapshot,e.sessions.activeTarget.getSnapshot);(0,j.useEffect)(()=>{if(r?.ready){e.sessions.syncFromSnapshot(r.bots,r.rooms,r.partActivity,r.agents,r.partTitles);let m=e.sessions.list.getSnapshot();if(!Object.values(m.byId).find(b=>(b?.retainedBy?.mainView??0)>0)?.id&&r.mainBotId){let b=r.byId[r.mainBotId];e.sessions.setMainSession(b?.sessionId??r.mainBotId)}}},[e,r]);let l=o.hooks.workStore;(0,j.useEffect)(()=>{if(!l)return;let m=()=>e.sessions.syncRunning(l.getSnapshot()?.turns);return m(),l.subscribe(m)},[e,l,r?.ready]);let i=Bn(r,c)?.sessionId;(0,j.useEffect)(()=>{e.sessions.setCompletionUnread(i,!1)},[e,i]),(0,j.useEffect)(()=>{if(!(!t||!o.rosterStore))return t.subscribe("notice",m=>{if(m?.kind!=="message"&&m?.kind!=="group")return;let g=Bn(o.rosterStore.getSnapshot(),e.sessions.activeTarget.getSnapshot());m.sessionId!==g?.sessionId&&e.sessions.setCompletionUnread(m.sessionId,!0)})},[e,t,o.rosterStore]);let d=(0,j.useMemo)(()=>({...o.actions??{},godbot:{...o.actions?.godbot??{},updateSessionMeta:e.sessions.updateSessionMeta,hostIdentity:a}}),[o.actions,e,a]),p=(0,j.useCallback)(m=>{let g=c?.sessionId||m;g&&e.sessions.setViewedPart(g,null)},[c?.sessionId,e]);return(0,j.createElement)(vl,{roster:r,rosterStore:o.rosterStore,hooks:o.hooks,activeTarget:c,client:n,actions:d,useUi:s,feed:t,onResetPart:p})}function Zx(e){let{ctx:t}=e,n=(0,j.useSyncExternalStore)(ro,bn),a=pn(n),o=(0,j.useMemo)(()=>Sr(t.connection),[t]),r=(0,j.useCallback)(v=>{let f=pn(bn()),y=!v||v==="workbenches"&&["desktop","cluster"].includes(f.panel);_t({panel:v},{replace:y,backToPanelParent:y})},[]),s=(0,j.useCallback)(()=>r("workbenches"),[r]),c=(0,j.useCallback)(()=>r("inbox"),[r]),l=(0,j.useCallback)(()=>r("transfer"),[r]),i=(0,j.useCallback)(v=>{let f=pn(bn());_t({hash:ta(v.id,v.id===f.peerId?f.hash:void 0),panel:"",localHash:f.isRemote?void 0:f.hash},{replace:f.panel==="workbenches"})},[]),d=ml(a.panel==="workbenches",{peerId:a.peerId,location:n,onSelected:i}),p=(0,j.useCallback)((v,f)=>_t({hash:v},f),[]),m=(0,j.useCallback)((v,f)=>p(ta(a.peerId,v),f),[p,a.peerId]),g=()=>{let v=window.history.state?.godbotLocalHash,f=typeof v=="string"&&v.startsWith("#")?v:"#/godbot";_t({hash:f,panel:""},{replace:a.panel==="workbenches"})},b=d.selectedPeer;return(0,j.useLayoutEffect)(()=>Fn(t.get("locale")),[t]),(0,j.useEffect)(()=>{let v=Qt(Au+Kn+Ru+Lu+Ou,"workspace-controls");return()=>v.remove()},[]),(0,j.useLayoutEffect)(()=>{if(!a.isRemote)return;let v=td(),f=Ua();return()=>{f(),v()}},[a.isRemote]),(0,j.createElement)(j.Fragment,null,a.isRemote?b?(0,j.createElement)(j.Suspense,{fallback:(0,j.createElement)(Et,{variant:"boot",title:b.name||h("Remote workbench"),label:h("Connecting\u2026")})},(0,j.createElement)(Kg,{key:b.id,selection:d,manage:s,local:g,colorSchemeControl:(0,j.createElement)(Du,{ctx:t}),launchSessions:()=>r("remote-session"),route:a.hash,onNavigate:m})):(0,j.createElement)(em,{route:a,selection:d,openPicker:s,goLocal:g}):(0,j.createElement)(tm,{...e,client:o,openPicker:s,openInbox:c,openTransfer:l,hash:a.hash,navigateHash:p}),(0,j.createElement)(xl,{client:o,route:a,setPage:r,selection:d,goLocal:g}))}function em({route:e,selection:t,openPicker:n,goLocal:a}){let o=!e.peerId||t.restoreError,r=t.choices.find(c=>c.id===e.peerId)?.name,s=(0,j.createElement)(j.Fragment,null,t.restoreError&&(0,j.createElement)("button",{type:"button",className:"bt-soft",onClick:t.retry},h("Refresh")),(0,j.createElement)("button",{type:"button",className:"bt-soft",onClick:n},Mn("Remote Access")),(0,j.createElement)("button",{type:"button",className:"bt-soft",onClick:a},Mn("This device")));return(0,j.createElement)(ea,{"data-godbot-remote-workbench":"",header:(0,j.createElement)("h1",null,r||h("Remote workbench"))},o?(0,j.createElement)("div",{className:"gb-sv-empty"},(0,j.createElement)("p",{role:"alert"},t.restoreError?Sn(t.restoreError):h("Connection unavailable")),(0,j.createElement)("div",{className:"gb-chat-tools"},s)):(0,j.createElement)(Et,{variant:"boot",contained:!0,title:r||h("Remote workbench"),label:h("Connecting\u2026"),actions:s}))}function tm({ctx:e,feed:t,snapshot:n,hostIdentity:a,baseHooks:o,client:r,openPicker:s,openInbox:c,openTransfer:l,hash:i,navigateHash:d}){let[p,m]=(0,j.useState)(!1),g=(0,j.useMemo)(()=>Ja(e.slots,o),[e.slots,o]),b=(0,j.useMemo)(()=>Mu(e,d),[e,d]);(0,j.useLayoutEffect)(()=>b.receive(i),[b,i]),(0,j.useLayoutEffect)(()=>{let z=e.slots.register({name:"conversation.session.header",priority:0,inject:()=>{let ie=e.sessions.activeTarget.getSnapshot();return{sessionId:ie?.partId||ie?.sessionId||"",hooks:o}}},()=>null),W=e.slots.register({name:"settings.general.item",id:"color-scheme",order:1},()=>(0,j.createElement)(Du,{ctx:e})),oe=e.slots.register({name:"settings.general.item",id:"standalone-info",order:2},()=>(0,j.createElement)(Qg,{ctx:e,snapshot:n,hostIdentity:a})),ne=b.bind(),se=Iu(e,r,{manageLocale:!1,locationRoute:b,clusterButton:ie=>(0,j.createElement)(Pu,ie),computerButton:()=>(0,j.createElement)(wl,{onOpen:s}),onInbox:c,onTransfer:l});return m(!0),()=>{m(!1),ne(),se?.(),oe(),W(),z()}},[e,r,o,n,a,s,c,l,b]);let v=(0,j.useSyncExternalStore)(e.sessions.activeTarget.subscribe,e.sessions.activeTarget.getSnapshot,e.sessions.activeTarget.getSnapshot),f=v?.partId||v?.sessionId||"",y=(0,j.useSyncExternalStore)(z=>e.slots.subscribe("sidebar.workspaces",z),()=>e.slots.getVersion("sidebar.workspaces"),()=>e.slots.getVersion("sidebar.workspaces")),x=(0,j.useSyncExternalStore)(z=>e.slots.subscribe("sidebar.settings",z),()=>e.slots.getVersion("sidebar.settings"),()=>e.slots.getVersion("sidebar.settings")),I=e.slots.entries("sidebar.workspaces")[0]?.inject?.()?.hooks?.roster,N=(0,j.useMemo)(()=>({wide:!0,renderSlot:g}),[g]),M=(0,j.useMemo)(()=>f?{sessionId:f}:null,[f]),A=e.get("workspaceReview"),$=(0,j.useSyncExternalStore)(A.subscribe,()=>A.getSnapshot()!==null,()=>A.getSnapshot()!==null);return(0,j.createElement)(j.Fragment,null,(0,j.createElement)(ea,{sidebar:(0,j.createElement)(j.Fragment,null,(0,j.createElement)(kn,{slots:e.slots,name:"sidebar.workspaces",baseHooks:o,props:Yg}),(0,j.createElement)("div",{className:"gb_footArea"},(0,j.createElement)("div",{className:"gb_footerActions"}),(0,j.createElement)("div",{className:"gb_settingsArea"},(0,j.createElement)(kn,{slots:e.slots,name:"sidebar.settings",baseHooks:o,props:N})))),header:(0,j.createElement)(j.Fragment,null,(0,j.createElement)("div",{className:"gb_headerLeading"}),M?(0,j.createElement)(kn,{slots:e.slots,name:"conversation.session.header",baseHooks:o,props:M}):null)},p?(0,j.createElement)(Zg,{ctx:e,feed:t,client:r,hostIdentity:a}):(0,j.createElement)(Et,{variant:"boot",contained:!0,title:"Godbot",label:h("Setting up your Main Bot\u2026")})),(0,j.createElement)(kn,{slots:e.slots,name:"shell.overlay",baseHooks:o}),$?(0,j.createElement)(j.Suspense,{fallback:(0,j.createElement)(Et,{variant:"panel",overlay:!0,label:h("Loading\u2026")})},(0,j.createElement)(Jg,{state:A})):null,I&&!p?(0,j.createElement)(Xg,{ctx:e,useRoster:z=>(0,j.useSyncExternalStore)(I.subscribe,()=>z(I.getSnapshot()),()=>z(I.getSnapshot()))}):null)}function e0(e){return Ya(e)}export{Zx as AppShell,Za as applyColorScheme,e0 as createAppBaseHooks,Xa as readColorSchemePref};
