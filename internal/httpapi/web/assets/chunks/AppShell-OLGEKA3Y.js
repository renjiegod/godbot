import{$ as Ss,$a as Ii,A as ns,Aa as ri,Ab as Fi,B as Kt,Ba as si,C as os,Ca as ii,D as go,Da as li,E as as,Ea as ci,F as rs,Fa as di,G as ss,Ga as ui,H as is,Ha as pi,I as mo,Ia as bi,Ja as Jt,K as us,Ka as gi,La as mi,Ma as fi,Na as hi,O as ho,Oa as vi,Pa as wi,Q as ps,Qa as yi,R as bs,Ra as xi,S as gs,Sa as ki,T as ms,Ta as Si,U as fs,Ua as Ni,V as hs,W as vs,Wa as Ci,X as ws,Xa as Ti,Y as ys,Ya as Rn,Z as xs,Za as Ei,_ as ks,_a as Ln,a as Sa,aa as _s,ab as Ai,b as Sn,bb as yo,c as Na,cb as Ri,d as Ca,db as Li,e as Ta,eb as xo,f as Ea,fa as zs,g as $a,ga as $s,h as sr,ha as Us,hb as Pi,i as ir,ia as Fs,ib as So,j as uo,ja as qs,jb as pn,k as zt,ka as Ws,l as Et,la as Gs,m as lr,ma as Vs,n as dr,na as Hs,o as pr,oa as wo,p as br,pa as Ks,q as Vr,qa as Js,r as Hr,ra as Ys,s as Kr,sa as Qs,sb as Di,t as Jr,ta as Xs,tb as Mi,u as Yr,ua as Zs,v as Qr,va as ei,w as Xr,wa as ti,x as Zr,xa as ni,xb as _i,y as es,ya as oi,yb as No,z as ts,za as ai,zb as Ui}from"./chunk-3BMQPJHQ.js";import{a as Tt,b as tr,c as nr,h as or,j as dn,l as ar,n as rr,o as co,p as vo,q as js}from"./chunk-H6CYTXT3.js";import{A as Bi,D as Bt,E as Co,F as To,G as ji,H as zi,L as $i,M as Pt,N as Bn,O as kt,b as on,c as Ia,d as Rt,e as Ds,h as Ms,p as Oi,t as Ae,u as je,v as xt,w as ko,x as bt,y as $t,z as On}from"./chunk-32O4OHTQ.js";import{a as Cn,d as za,e as ro,f as so}from"./chunk-Q7ESSNCL.js";import{a as sa,b as ia,c as la}from"./chunk-B3Y3MYBT.js";import{a as eo,b as aa,c as tn,e as ra}from"./chunk-E2GMMJNT.js";import"./chunk-Q22WSZCA.js";import{a as un}from"./chunk-324LDSOR.js";import{b as Rs,d as Ls,f as Os,i as Bs,k as Ps}from"./chunk-3Z4P27FT.js";import{$b as fo,Ba as kr,Bb as Ur,Bc as As,Ca as Sr,Da as Nr,Db as An,G as Ja,Ga as Cr,Ha as Tr,Ia as Er,Jb as Fr,K as jt,M as Ya,Ma as Ir,Oa as Ar,Vb as qr,Wa as Rr,Xb as Wr,Yb as Gr,a as an,aa as ur,b as Nn,bb as Lr,c as Ma,cb as Or,d as _a,db as Br,dc as ls,e as ja,ec as cs,gb as Pr,hb as Dr,ia as In,ib as Mr,ja as gr,ka as mr,kc as ds,lc as Ns,m as io,mc as Cs,n as Ua,na as fr,nb as _r,nc as Ts,o as ln,p as Fa,pa as hr,pb as bo,pc as Es,q as qa,qc as Is,r as Tn,ra as vr,sa as wr,t as Wa,tb as jr,v as lo,vb as zr,wa as yr,x as Ga,xb as $r,y as Va,ya as xr,z as Ka}from"./chunk-AKM43HAM.js";import{A as oo,B as ao,C as et,D as sn,I as Pa,J as Da,N as Ha,Q as Ot,R as po,T as cr,d as no,g as Ra,h as La,q as rn,r as Oa,y as Ba}from"./chunk-TTVZZU3X.js";import"./chunk-PEJHVPLT.js";import{A as Za,B as er,C as Ht,a as Aa,b as Lt,j as xe,k as En,q as cn,w as Qa,y as Xa}from"./chunk-HKJ7FO75.js";import"./chunk-6LAT5ADO.js";import{a as ht}from"./chunk-IGJLPNVH.js";import{a as ca,f as Mt,g as _t}from"./chunk-GYBRO7DN.js";import{G as ma,I as fa,Z as ha,b as xn,e as nn,ea as to,f as ua,fa as Vt,g as pa,ga as va,j as ba,k as ga,ma as wa,na as kn,oa as ya,pa as xa,qa as ka}from"./chunk-7F7AQBS7.js";import{a as oa}from"./chunk-NOO4H6OR.js";import{a as qe,c as wn,d as N,e as da,f as yn}from"./chunk-FAQSATI4.js";import{b as _e}from"./chunk-6DHFEWGX.js";var B=_e(qe(),1);var Ke=_e(qe(),1);var qi=["--bt-skin-main","--bt-skin-sidebar","--bt-skin-card"],$d=/^#([0-9a-f]{3,4}|[0-9a-f]{6}|[0-9a-f]{8})$/i,Ud=/^rgba?\(\s*([\d.]+)[\s,]+([\d.]+)[\s,]+([\d.]+)(?:\s*[,/]\s*([\d.]+)(%?))?\s*\)$/i;function bn(e){let t=String(e??"").trim(),o=$d.exec(t);if(o!==null){let n=o[1],r=i=>{let d=n.length<=4?n[i]+n[i]:n.slice(i*2,i*2+2);return Number.parseInt(d,16)},s=n.length===4||n.length===8?r(3)/255:1;return{r:r(0),g:r(1),b:r(2),a:s}}let a=Ud.exec(t);if(a!==null){let n=a[4]===void 0?1:a[5]==="%"?Number(a[4])/100:Number(a[4]);return{r:Number(a[1]),g:Number(a[2]),b:Number(a[3]),a:Math.max(0,Math.min(1,n))}}}var Pn=e=>Math.max(0,Math.min(255,Math.round(e))).toString(16).padStart(2,"0"),Dn=({r:e,g:t,b:o},a)=>`#${Pn(e)}${Pn(t)}${Pn(o)}${Pn(a*255)}`,Wi=e=>bn(e)?.a??1;function Fd({main:e,sidebar:t,colors:o},{minAlpha:a=.7}={}){let n={},r=d=>Math.min(1,Math.max(d,a)),s=Wi(e),i=Wi(t);if(s<1){let d=r(s);n["--bt-skin-main"]=Dn(bn(o.main)??{r:252,g:252,b:252},d),n["--bt-skin-card"]=Dn(bn(o.card)??{r:255,g:255,b:255},d)}return i<1&&(n["--bt-skin-sidebar"]=Dn(bn(o.sidebar)??{r:247,g:247,b:247},r(i))),n}function Gi(e,t,{minAlpha:o=.7}={}){let a=e?.body;if(a===void 0)return{};let r=a.hasAttribute?.("data-ds-dark-theme")===!0?t.dark:t.light,s={main:r.bg,sidebar:r.sidebar,card:r.card},i=e.defaultView?.getComputedStyle?.(a),d=c=>{let p=i?.getPropertyValue?.(c)?.trim()??"";if(p===""||bn(p)!==void 0)return p;let b=e.createElement("canvas");b.width=b.height=1;let g=b.getContext("2d");g.fillStyle=p,g.fillRect(0,0,1,1);let[h,u,S,m]=g.getImageData(0,0,1,1).data;return Dn({r:h,g:u,b:S},m/255)};return Fd({main:d("--dsw-alias-bg-base"),sidebar:d("--dsw-specific-sidebar-fill"),colors:s},{minAlpha:o})}function Vi(e,t){let o=e?.body;return{apply:()=>{if(o===void 0)return;let n=t()??{};for(let r of qi)n[r]===void 0?o.style.removeProperty(r):o.style.getPropertyValue?.(r)!==n[r]&&o.style.setProperty(r,n[r])},clear(){if(o!==void 0)for(let n of qi)o.style.removeProperty(n)}}}var ae=_e(qe(),1);var Xi=_e(oa(),1);function Eo({mode:e,plain:t=!1}){return{shell:e==="bot",conversation:e==="bot"&&!t}}var Yt=["shell","conversation"];function Hi(e,t){for(let o of[...e].reverse())try{o?.()}catch(a){console.warn(`[Godbot] ${t}`,a)}}function Ki(e,{onError:t}={}){let o={shell:[],conversation:[]},a=i=>{let d=o[i];o[i]=[],Hi(d,`withdraw ${i}`)},n=i=>{let d=[];try{for(let c of e[i]())c&&d.push(c());return o[i]=d,!0}catch(c){return Hi(d,`roll back ${i}`),console.warn(`[Godbot] install ${i}`,c),t?.(i,c),!1}},r={},s={reconcile(i){r=i;for(let d of[...Yt].reverse())i[d]||a(d);for(let d of Yt)if(!(!i[d]||o[d].length>0)&&!n(d))break},remount(i,d=r){if(Yt.includes(i)){for(let c of Yt.slice(Yt.indexOf(i)+1))a(c);a(i),s.reconcile(d)}},dispose(){for(let i of[...Yt].reverse())a(i)}};return s}function Qt(e,{priority:t,key:o,id:a}){if(t===void 0)return;let n=e.filter(r=>(o===void 0||r.options?.key===o)&&(a===void 0||r.options?.id===a)).map(r=>(r.options?.priority??0)-1);return Math.min(t,...n)}var qd=Mt(()=>import("./settings-QVYXE5GU.js").then(e=>({default:e.SettingsDialog}))),Wd={"settings.launcher":{kind:"single",scope:"root"},"settings.trigger":{kind:"single",scope:"root"},"settings.header":{kind:"single",scope:"root"},"settings.action":{kind:"list",scope:"root"},"settings.close":{kind:"single",scope:"root"},"settings.section":{kind:"list",scope:"root"},"settings.section.icon":{kind:"list",scope:"root",inline:!0},"settings.onboarding":{kind:"list",scope:"root"},"settings.general.item":{kind:"list",scope:"root"}},Gd=new Set(["welcome-notice"]),Vd=160,Hd=2e3,Kd=800,Zi=new Set(["checking","downloading","verifying","installing"]);function Ao(e){let t=e,o=new Set;return{getSnapshot:()=>t,subscribe:a=>(o.add(a),()=>o.delete(a)),set:a=>{t=typeof a=="function"?a(t):a;for(let n of[...o])n()}}}var Jd=e=>(typeof e=="function"?e():e)??"";function Io(e,t,o,a){let n=-1,r=-1,s=[];return{getSnapshot:()=>{let i=e.getVersion(o),d=t()?.getSnapshot?.()?.revision??0;return(i!==n||d!==r)&&(n=i,r=d,s=a(e.entries(o))),s},subscribe:i=>{let d=[e.subscribe(o,i)],c=t();return typeof c?.subscribe=="function"&&d.push(c.subscribe(i)),()=>{for(let p of d)p()}}}}var el=(e,t)=>e.order-t.order,Yd=e=>e.map(t=>({id:t.options.id??"",order:t.options.order??0,label:Jd(t.options.label)})).sort(el),tl=e=>e.map(t=>({id:t.options.id??"",order:t.options.order??0})).sort(el),Qd=e=>tl(e).filter(t=>!Gd.has(t.id));function Xd(e){let t=Ao({failed:!1,opening:!1}),o=!0,a=!1,n=e?.subscribe(r=>{o&&(a=!0,t.set(s=>({...s,presentation:r,failed:!1})))});return e?.status().then(r=>{o&&!a&&t.set(s=>({...s,presentation:r}))},()=>{o&&!a&&t.set(r=>({...r,failed:!0}))}),{store:t,open:()=>{let r=t.getSnapshot();!o||e===void 0||r.opening||Zi.has(r.presentation?.phase)||(t.set({...r,opening:!0}),e.open().catch(()=>{o&&t.set(s=>({...s,failed:!0}))}).finally(()=>{o&&t.set(s=>({...s,opening:!1}))}))},dispose:()=>{o=!1,n?.()}}}function Zd(e){let t=Object.values(e?.byId??{}).find(o=>(o?.retainedBy?.mainView??0)>0);return e?.phase==="ready"&&(t===void 0||t.blank===!0)}function eu({steps:e,requested:t,active:o,completed:a}){return t!==void 0?e.find(n=>n.id===t):o?e.find(n=>!a.has(n.id)):void 0}function tu(e){let[t,o]=(0,ae.useState)(!1),[a,n]=(0,ae.useState)(!1),r=(0,ae.useRef)(e),s=(0,ae.useRef)(void 0);return(0,ae.useLayoutEffect)(()=>{let i=r.current;if(r.current=e,e!=="connected"){o(!1);return}(i==="disconnected"||i==="connecting")&&o(!0)},[e]),(0,ae.useLayoutEffect)(()=>{if(!t||a)return;let i=setTimeout(()=>o(!1),Hd);return()=>clearTimeout(i)},[t,a]),(0,ae.useLayoutEffect)(()=>{if(e==="connecting"){s.current=Date.now();return}let i=s.current;if(i===void 0)return;s.current=void 0;let d=Kd-(Date.now()-i);if(d<=0)return;n(!0);let c=setTimeout(()=>n(!1),d);return()=>{clearTimeout(c),n(!1)}},[e]),e==="connecting"||a?"connecting":e==="disconnected"?"disconnected":t?"recovered":void 0}var Ji={check:"Could not check for updates. Try again later.","check-network":"Could not check for updates. Check your connection and try again.",download:"Could not download the update. Try again.","download-network":"Could not download the update. Check your connection and try again.",install:"Could not install the update. Try again later.","install-network":"Could not install the update. Check your connection and try again.","stop-failed":"Tasks could not stop safely, so the update was not installed. Try again later.","tasks-changed":"New tasks started. Confirm again to stop them and update.","tasks-unavailable":"Task status is not available. Try again when the workspace is ready.","fullscreen-timeout":"Could not leave full screen. Leave full screen and try again."};function nl(e){let{presentation:t,failed:o}=e;if(o||t===void 0)return{label:N("Retry update"),detail:N("Retry update")};let a={idle:"",checking:N("Checking for updates\u2026"),available:N("New version"),downloading:N("{percent}%",{percent:t.percent??0}),verifying:N("Verifying the update\u2026"),installing:N("Getting ready to restart\u2026"),ready:N("Install and restart"),error:N("Retry update")}[t.phase]??"";return t.phase==="checking"||t.phase==="verifying"||t.phase==="installing"?{label:a,detail:t.version??a}:t.phase==="error"?{label:a,detail:N(Ji[t.failure??"install"]??Ji.install)}:t.phase==="downloading"&&t.version!==void 0?{label:a,detail:N("Downloading the update: {percent}%, version {version}",{percent:t.percent??0,version:t.version})}:{label:a,detail:t.version===void 0?a:N("{label}: {version}",{label:a,version:t.version})}}var ol=e=>e.failed||e.presentation!==void 0&&e.presentation.phase!=="idle";function nu({view:e,hidden:t,onOpen:o}){if(t||!ol(e))return null;let a=nl(e),n=e.failed||e.presentation?.phase==="error",r=e.opening||Zi.has(e.presentation?.phase);return(0,ae.createElement)(kn,{label:a.detail,side:"top"},(0,ae.createElement)("button",{type:"button",className:"bt-dsh-update","aria-label":a.label,"aria-disabled":r,onClick:()=>{r||o()}},(0,ae.createElement)("span",{className:"bt-dsh-update-icon","aria-hidden":!0},n?(0,ae.createElement)("span",{className:"bt-dsh-update-dot"}):r?(0,ae.createElement)(ka,{size:14,className:"bt-spin"}):(0,ae.createElement)(xa,{size:14})),(0,ae.createElement)("span",null,a.label)))}function ou({useDesktopUpdate:e,useConnectionState:t}){let o=e(r=>r),a=t(r=>r);if((a==="disconnected"||a==="connecting")&&o.presentation?.phase!=="installing"||!ol(o))return null;let n=nl(o);return(0,ae.createElement)(kn,{label:n.detail,side:"right"},(0,ae.createElement)("span",{role:"img","aria-label":n.label,className:"bt-dsh-update-badge"}))}function au({wide:e}){return(0,ae.createElement)(ae.Fragment,null,(0,ae.createElement)(fa),e?(0,ae.createElement)("span",{className:"bt-settings-trigger-label"},N("Settings")):null)}function ru(e){let{wide:t,renderSlot:o,actions:a,useUi:n,useRoster:r,useUpdate:s,useSessions:i,useSections:d,useGeneralItems:c,useOnboardingSteps:p,useOnboardingRequest:b,useConnectionState:g,useDesktopUpdate:h,useSettingsShortcut:u,reconnect:S,openDesktopUpdate:m,openOnboarding:v,finishOnboarding:w,holdSeat:x}=e,E=n(O=>O.settings),R=r(O=>O),_=d(O=>O),I=c(O=>O),$=p(O=>O),G=b(O=>O),V=g(O=>O),te=h(O=>O),Z=u(O=>O),re=i(Zd),[ie,Ee]=(0,ae.useState)(()=>new Set);(0,ae.useEffect)(()=>{re||Ee(new Set)},[re]);let ne=eu({steps:$,requested:G,active:re,completed:ie}),pe=(0,ae.useRef)(ne);(0,ae.useEffect)(()=>{let O=pe.current===void 0&&ne!==void 0;pe.current=ne,O&&E&&a.closeSettings()},[ne,E]);let Pe=O=>{w(),Ee(T=>T.has(O)?T:new Set([...T,O]))},ke=tu(V),De=te.presentation?.phase==="installing",[Ie,Ve]=Ht(E,Vd),me=!!Ie;(0,ae.useEffect)(()=>me?a.holdSettingsLook?.():void 0,[me]),(0,ae.useLayoutEffect)(()=>x?.(),[]);let Se=E!=null,Me=()=>a.openSettings("general");return(0,ae.createElement)(ae.Fragment,null,(0,ae.createElement)("div",{className:"bt-settings-row","data-rail":t?void 0:""},o("settings.launcher",{wide:t,settingsOpen:Se,openSettings:Me,openOnboarding:v,...Z?.keys?.length?{settingsShortcut:{keys:Z.keys,aria:Z.aria}}:{}},{fallback:(0,ae.createElement)(kn,{disabled:Se,label:N("Settings"),shortcutKeys:Z?.keys},(0,ae.createElement)("button",{type:"button",className:"bt-settings-trigger","aria-label":N("Settings"),"aria-keyshortcuts":Z?.aria,"aria-haspopup":"dialog","aria-expanded":Se,onClick:Me},o("settings.trigger",{wide:t})))}),(0,ae.createElement)(ya,{state:t&&!De?ke:void 0,disconnectedLabel:N("Connection lost. Refresh to retry"),connectingLabel:N("Reconnecting"),recoveredLabel:N("Connected"),reconnectActionLabel:N("Connection lost. Reconnect now"),restartActionLabel:N("Connection dropped and retrying. Reconnect now"),onReconnect:S}),t?(0,ae.createElement)(nu,{view:te,hidden:ke!==void 0&&!De,onOpen:m}):null),Ie?(0,Xi.createPortal)((0,ae.createElement)(_t,{fallback:(0,ae.createElement)(ht,{variant:"panel",overlay:!0,label:N("Loading\u2026")})},(0,ae.createElement)(qd,{page:Ie.page,id:Ie.id,roster:R,actions:a,useUpdate:s,leaving:Ve,dsh:{sections:_,items:I,renderSlot:o}})),document.body):null,ne!==void 0?o("settings.onboarding",{stepId:ne.id,explicit:G!==void 0,complete:()=>Pe(ne.id),openSection:O=>{w(),a.openSettings(...su(O))}},{only:ne.id}):null)}function su(e){return e==="general"?["general"]:e==="models"?["models"]:["dsh",e]}function Yi(e,t,o){let a=e?.version!==t?.version?"version":"commit";return[e?.[a]??o,t?.[a]??o]}function Qi({label:e,from:t,to:o,done:a}){return(0,ae.createElement)(ae.Fragment,null,(0,ae.createElement)("span",{className:"bt-release-label"},e),(0,ae.createElement)("span",{className:`bt-release-name${a?" bt-release-faded":""}`},t),(0,ae.createElement)("span",{"aria-hidden":!0,className:`bt-release-line${a?" bt-release-done":""}`}),(0,ae.createElement)("span",{className:`bt-release-name${a?"":" bt-release-faded"}`},o))}function iu({useReleaseChange:e,dismissRelease:t,reloadPage:o}){let a=e(c=>c);if(a==null)return null;let n=N("Unknown"),[r,s]=Yi(a.previous,a.host,n),[i,d]=Yi(a.page,a.host,n);return(0,ae.createElement)(Vt,{title:N("The service version changed"),close:t,closeLabel:N("Not now"),dismissOnBackdrop:!0},(0,ae.createElement)("p",null,N("This page paused live updates. Reload to load the new version.")),(0,ae.createElement)("div",{className:"bt-release-grid"},(0,ae.createElement)(Qi,{label:N("Service"),from:r,to:s,done:!0}),(0,ae.createElement)(Qi,{label:N("Page"),from:i,to:d,done:!1})),(0,ae.createElement)("div",{className:"gb-modal-actions bt-release-actions"},(0,ae.createElement)("button",{type:"button",onClick:t},N("Not now")),(0,ae.createElement)("button",{type:"button",className:"gb-modal-primary",onClick:o},N("Reload to load the new version"))))}function lu({useDocument:e,openDocument:t,loadDocument:o}){let a=e(n=>n);return(0,ae.useEffect)(()=>{o()},[]),a.status!=="ready"?null:(0,ae.createElement)("div",{className:"bt-doc-action"},a.error?(0,ae.createElement)("span",{className:"bt-danger bt-set-hint",role:"alert"},N("Could not open the settings file")):null,(0,ae.createElement)("button",{type:"button",className:"bt-soft bt-soft-sm",disabled:a.opening,onClick:t},N("Open settings file")))}function cu(e,t){let o=Ao({status:"idle",opening:!1,error:null}),a=null,n=()=>{let r=e.getSnapshot();if(r.view===void 0){r.error!==null&&r.error!==void 0&&o.set(s=>({...s,status:"unavailable",error:r.error}));return}o.set(s=>({...s,status:r.view.hasDocument?"ready":"unavailable",error:null}))};return{store:o,load:async()=>{a??=e.subscribe(n),o.set(r=>({...r,status:r.status==="ready"?"ready":"loading",error:null})),await e.ensure(),n()},open:async()=>{let r=o.getSnapshot();if(!(r.status!=="ready"||r.opening)){o.set(s=>({...s,opening:!0,error:null}));try{let s=await t();s.ok||o.set(i=>({...i,error:s.error?.message??"failed"}))}catch(s){o.set(i=>({...i,error:String(s?.message??s)}))}finally{o.set(s=>({...s,opening:!1}))}}},dispose:()=>{a?.(),a=null}}}function du({useDeveloperTools:e,setEnabled:t}){let o=e(i=>i),[a,n]=(0,ae.useState)(!1),[r,s]=(0,ae.useState)(!1);return(0,ae.createElement)("div",{className:"bt-set-row"},(0,ae.createElement)("div",{className:"bt-set-copy"},(0,ae.createElement)("span",null,N("Show code work view")),r?(0,ae.createElement)("span",{className:"bt-set-hint bt-danger",role:"alert"},N("Could not save. Try again.")):null),(0,ae.createElement)("div",{className:"bt-set-control"},(0,ae.createElement)(An,{label:N("Show code work view"),on:o===!0,disabled:a||o===void 0,onChange:i=>{n(!0),s(!1),Promise.resolve(t(i)).catch(()=>s(!0)).finally(()=>n(!1))}})))}function uu(e){let t=0;return{hold:()=>{t+=1,e?.set(!0);let o=!1;return()=>{o||(o=!0,t-=1,t===0&&e?.set(!1))}}}}function al(e,{face:t,actions:o,ui:a,held:n}){let r=e.slots,s=()=>e.get("locale"),i=Ao(void 0),d=R=>{o.closeSettings(),i.set(R)},c=()=>i.set(void 0),p=globalThis.dshDesktop,b=Xd(p?.protocolVersion===1?p.updates:void 0),g={getSnapshot:()=>e.get("connection")?.state.getSnapshot(),subscribe:R=>e.get("connection")?.state.subscribe(R)??(()=>{})},h={getSnapshot:()=>e.get("shortcuts")?.catalog.getSnapshot().find(R=>R.id==="settings.open"),subscribe:R=>e.get("shortcuts")?.catalog.subscribe(R)??(()=>{})},u=Io(r,s,"settings.section",Yd),S=Io(r,s,"settings.general.item",tl),m=Io(r,s,"settings.onboarding",Qd),v=uu(n),w=()=>{let R=t();return{...R,reconnect:()=>e.get("connection")?.reconnect(),openDesktopUpdate:()=>b.open(),openOnboarding:d,finishOnboarding:c,holdSeat:v.hold,hooks:{...R.hooks,sections:u,generalItems:S,onboardingSteps:m,onboardingRequest:i,connectionState:g,desktopUpdate:b.store,settingsShortcut:h}}},x=[()=>b.dispose(),r.inject("sidebar.settings",()=>{let R;try{R=r.register({name:"sidebar.settings",inject:w,children:Wd},ru)}catch(I){return console.warn("[Godbot] DSH settings shell is on; Godbot settings show its own pages only",I),()=>{}}let _=r.inject("settings.trigger",()=>r.register({name:"settings.trigger"},au));return()=>{_(),R()}})];p?.protocolVersion===1&&x.push(r.inject("sidebar.toggle.badge",()=>r.register({name:"sidebar.toggle.badge",inject:()=>({hooks:{desktopUpdate:b.store,connectionState:g}})},ou)));let E=[e.inject(["shortcuts"],R=>{R.effect(()=>R.shortcuts.register({id:"settings.open",label:()=>N("Open settings"),aliases:["settings","preferences"],defaults:{"desktop:macos":{code:"Comma",modifiers:["primary"]},"desktop:windows":{code:"Comma",modifiers:["primary"]},"desktop:linux":{code:"Comma",modifiers:["primary"]},"web:macos":{code:"Comma",modifiers:["primary","alt"]},"web:windows":{code:"Comma",modifiers:["primary","alt"]}},regions:["page","editable","terminal"],modals:["settings"],resolve:({modal:_})=>a.getSnapshot().settings?{status:"handled",run:()=>o.closeSettings()}:_!==null&&_!=="settings"?{status:"blocked",reason:"modal"}:{status:"handled",run:()=>o.openSettings("general")}}),"godbot: settings command")}),e.inject(["modules"],R=>{let _="shell.overlay",I="host-release-change";R.effect(()=>r.inject(_,()=>r.register({name:_,id:I,priority:Qt(r.entries(_),{id:I,priority:-100}),inject:()=>({dismissRelease:()=>R.modules.entries.dismissRelease(),reloadPage:()=>globalThis.location.reload(),hooks:{releaseChange:R.modules.entries.releaseChange}})},iu)),"godbot: host release prompt")}),e.effect(()=>r.inject("settings.general.item",()=>r.register({name:"settings.general.item",id:"notifications",order:5},Ss)),"godbot: notifications row"),e.inject(["configForms"],R=>{R.effect(()=>r.inject("settings.general.item",()=>r.register({name:"settings.general.item",id:"developer-tools",order:15,inject:()=>({hooks:{developerTools:R.configForms.developerTools.enabled},setEnabled:async _=>{let I=R.configForms.get("ui-settings"),$=I.getSnapshot().value?.enabled,G=Date.now();await R.configForms.developerTools.setEnabled(_),$!==void 0&&$!==_&&I.getSnapshot().value?.enabled===_&&e.get("productAnalytics")?.track("code_work_view_toggle",{is_enabled:_},G)}})},du)),"godbot: code work view row")}),e.inject(["remote","remote.settings","configForms"],R=>{R.remote.$host?.isLoopback&&R.effect(()=>{let _=cu(R.configForms.describe(),()=>R.remote.settings.openSettingsDocument()),I=r.inject("settings.action",()=>r.register({name:"settings.action",id:"open-document",order:0,inject:()=>({hooks:{document:_.store},openDocument:()=>{_.open()},loadDocument:()=>{_.load()}})},lu));return()=>{I(),_.dispose()}},"godbot: settings file action")})];return{openOnboarding:d,dispose:()=>{for(let R of E)R.dispose();for(let R of x)R()}}}var rl=`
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
`;var sl="@deepseek-ai/dsh-experimental-voice-input-bundle",il=new Set(["ready","standby","waking"]);async function Lo(e){let t=await e.catalog();if(!t?.ok)throw new Error(t?.error?.message??"Speech catalog failed");let o=t.value,a=o.providers.find(n=>n.id===o.selection.providerId);return{catalog:o,usable:il.has(a?.preparation?.phase)}}async function ll(e,t){try{return(await e.prepare(t))?.ok!==!1}catch{return!1}}function cl(e){let t=e.providers.find(a=>a.id===e.selection.providerId)?.preparation;return t===void 0?{state:"done",failed:!1}:il.has(t.phase)?{state:"usable"}:t.phase==="failed"||t.phase==="cancelled"||t.phase==="unprepared"?{state:"done",failed:t.phase==="failed"}:{state:"waiting",pct:t.phase==="downloading"&&t.totalBytes?Math.floor(t.completedBytes/t.totalBytes*100):void 0}}function pu(e,t=16e3){let o=new Uint8Array(44+e.length*2),a=new DataView(o.buffer),n=(r,s)=>{for(let i=0;i<s.length;i+=1)o[r+i]=s.charCodeAt(i)};return n(0,"RIFF"),a.setUint32(4,36+e.length*2,!0),n(8,"WAVEfmt "),a.setUint32(16,16,!0),a.setUint16(20,1,!0),a.setUint16(22,1,!0),a.setUint32(24,t,!0),a.setUint32(28,t*2,!0),a.setUint16(32,2,!0),a.setUint16(34,16,!0),n(36,"data"),a.setUint32(40,e.length*2,!0),e.forEach((r,s)=>{let i=Math.max(-1,Math.min(1,r));a.setInt16(44+s*2,i<0?Math.round(i*32768):Math.round(i*32767),!0)}),o}function bu(e){let t="";for(let o=0;o<e.length;o+=32768)t+=String.fromCharCode(...e.subarray(o,o+32768));return btoa(t)}var Ro=(e,t)=>Object.assign(new Error(e),{kind:e,cause:t});async function dl(){let e=navigator.mediaDevices;if(!e?.getUserMedia||typeof MediaRecorder>"u")throw Ro("unavailable");let t;try{t=await e.getUserMedia({audio:{echoCancellation:!0,noiseSuppression:!0},video:!1})}catch(c){throw Ro(c?.name==="NotAllowedError"?"blocked":"failed",c)}let o=new AudioContext,a=o.createAnalyser();a.fftSize=512,o.createMediaStreamSource(t).connect(a);let n=new Float32Array(a.fftSize),r=new MediaRecorder(t),s=[];r.ondataavailable=c=>{c.data.size>0&&s.push(c.data)},r.start();let i=!1,d=()=>{i||(i=!0,r.state!=="inactive"&&r.stop(),t.getTracks().forEach(c=>c.stop()),o.close().catch(()=>{}))};return{level(){if(i)return 0;a.getFloatTimeDomainData(n);let c=0;for(let p of n)c+=p*p;return Math.min(1,Math.sqrt(c/n.length)*4)},cancel:d,async finish(c){if(i||r.state==="inactive")return d(),null;try{await new Promise(S=>{r.onstop=S,r.stop()}),t.getTracks().forEach(S=>S.stop());let p=new Blob(s,{type:r.mimeType});if(p.size===0)return null;let b=await o.decodeAudioData(await p.arrayBuffer()),g=Math.max(1,Math.floor(Math.min(b.duration,c)*16e3)),h=new OfflineAudioContext(1,g,16e3),u=h.createBufferSource();return u.buffer=b,u.connect(h.destination),u.start(),pu((await h.startRendering()).getChannelData(0))}finally{d()}}}}async function ul(e,t,o,a){if(o.byteLength>t.maxAudioBytes)throw Ro("too-long");let n=await e.transcribe({audioBase64:bu(o),...t.selection},a);if(!n?.ok)throw Object.assign(new Error(n?.error?.message??"Transcription failed"),{kind:"service"});return String(n.value?.text??"").trim()}function pl(e,t){let o=e?.timeline?.turns?.get(t);if(o===void 0)return;let a=o.data?.get("turn-tail")?.closing;if(a!==void 0)return a===null?"":(a.blocks??[]).filter(n=>n.kind==="text"&&n.text.trim()!=="").map(n=>n.text).join(`

`)}function bl({loud:e=.12,quiet:t=.06,quietMs:o=1200}={}){let a=0,n=0;return(r,s)=>r>=e?(a||=s,n=0,"speech"):a?(r<t&&(n||=s),n&&s-n>=o?"done":"speech"):"waiting"}var gl=e=>e.find(t=>t.store&&typeof t.inject=="function");function gu(e,t){let o=gl(e);return{...o?{store:o.store}:{},inject:(...a)=>{let n=o?.inject(...a)??{},r=t();return{...n,...r,hooks:{...n.hooks,...r.hooks}}}}}function ml(e,t,o,a){let n="conversation.session.header",r,s,i=()=>{let c=e.entries(n).filter(b=>b.component!==o),p=gl(c);s&&r===p||(s?.(),r=p,s=e.register({name:n,priority:Qt(c,{priority:a}),...gu(c,t)},o))},d=e.subscribe(n,i);try{i()}catch(c){throw d(),c}return()=>{d(),s?.()}}var Ut=_e(qe(),1);function fl(e){if(typeof e!="string"||!e.includes("?"))return null;let t=new URLSearchParams(e.slice(e.indexOf("?")+1)),o=t.get("sessionId"),a=t.get("seq"),n=t.get("index"),r=a===null?NaN:Number(a),s=n===null?NaN:Number(n);return typeof o!="string"||o===""||!Number.isInteger(r)||!Number.isInteger(s)?null:{sessionId:o,seq:r,index:s}}function hl({actionUrl:e,available:t=!0,pending:o=!1}){let[a,n]=(0,Ut.useState)(!1),[r,s]=(0,Ut.useState)(null),i=fl(e);return i===null?null:(0,Ut.createElement)("span",{className:"bt-file-save"},(0,Ut.createElement)("button",{type:"button",className:"bt-soft bt-soft-sm",disabled:a||o||t!==!0,onClick:()=>{n(!0),s(null),(async()=>{let c=[],p;for await(let h of va(xe,i))c.push(h.data),p=h;let b=URL.createObjectURL(new Blob(c,{type:p.mime})),g=Object.assign(document.createElement("a"),{href:b,download:p.name});document.body.append(g),g.click(),g.remove(),setTimeout(()=>URL.revokeObjectURL(b),1e4)})().catch(c=>s(c?.message??N("Could not save this file"))).finally(()=>n(!1))}},a?N("Saving\u2026"):N("Save")),r===null?null:(0,Ut.createElement)("span",{className:"bt-set-hint",role:"alert"},r))}function vl(e,t){return(o,a)=>e?.get?.("chatFileMentions")?.forClosing(o,t,a)}var We=_e(qe(),1);var gt=_e(oa(),1);var se=_e(qe(),1);var ot=_e(qe(),1);var mu=1500,wl=[],fu=[],hu=3e3,Oo=e=>typeof e=="string"&&e.length>mu?e:null,vu=e=>`Pasted text (${e.length} characters).txt`,wu=(e,t)=>e.attachmentId===null||t.includes(e.attachmentId);function yu(e){let t=e.querySelector('[data-slot="conversation.input.attachments"] [role="group"]');return t===null?[]:[...t.children].map(o=>{let a=o.querySelector("img[alt]")?.getAttribute("alt")??"";return a!==""?a:o.querySelector("[title]")?.getAttribute("title")??""})}function xu(e,t,o){if(o.length!==t.length)return[];let a=new Set;for(let r of e)r.attachmentId!==null&&a.add(r.attachmentId);let n=[];for(let r of e){if(r.attachmentId!==null||!r.name)continue;let s=o.findIndex((i,d)=>i===r.name&&!a.has(t[d]));s!==-1&&(a.add(t[s]),n.push({blockId:r.id,attachmentId:t[s]}))}return n}function ku({block:e,inputActions:t,draft:o=""}){let a=e?.text??"";return a===""||!t?!1:(e.attachmentId&&typeof t.removeAttachment=="function"&&t.removeAttachment(e.attachmentId),typeof t.insertText=="function"&&t.insertText(a,t.captureInsertion())||t.setDraft?.(`${o}${a}`),!0)}function Su({event:e,card:t,sessionId:o,actions:a}){if((e.clipboardData?.files?.length??0)>0)return null;let n=Oo(e.clipboardData?.getData("text/plain")??"");if(n===null)return null;let r=t.querySelector("input[type=file]");if(r==null)return null;let s=new File([n],vu(n),{type:"text/plain"});e.preventDefault(),e.stopPropagation();let i=new DataTransfer;return i.items.add(s),r.files=i.files,r.dispatchEvent(new Event("change",{bubbles:!0})),a.addPaste(o,n,s.name),s.name}function Bo({text:e,onPutBack:t,onRemove:o}){return(0,ot.createElement)("div",{className:"bt-paste-card"},(0,ot.createElement)("span",{className:"bt-paste-icon","aria-hidden":!0},(0,ot.createElement)(ma)),(0,ot.createElement)("span",{className:"bt-paste-label"},N("Pasted text \xB7 {count} characters",{count:e.length.toLocaleString()})),t===void 0?null:(0,ot.createElement)("button",{type:"button",className:"bt-paste-put",title:N("Put back into the box"),onClick:t},N("Put back")),(0,ot.createElement)("button",{type:"button",className:"bt-paste-x","aria-label":N("Remove pasted text"),title:N("Remove pasted text"),onClick:o},"\xD7"))}function yl({sessionId:e,inputActions:t,useUi:o,useInput:a,actions:n}){let r=o(d=>d.paste?.[e])??wl,s=a?.(d=>d.draft)??"";if(r.length===0)return null;let i=d=>{d.attachmentId&&typeof t?.removeAttachment=="function"&&t.removeAttachment(d.attachmentId),n.removePaste(e,[d.id])};return(0,ot.createElement)("div",{className:"bt-paste-dock"},r.map(d=>(0,ot.createElement)(Bo,{key:d.id,text:d.text,onPutBack:()=>{ku({block:d,inputActions:t,draft:s})&&n.removePaste(e,[d.id])},onRemove:()=>i(d)})))}function xl({sessionId:e,inputActions:t,useInput:o,useUi:a,actions:n}){let r=(0,ot.useRef)(null),s=a(c=>c.paste?.[e])??wl,i=o?.(c=>c.attachmentIds)??fu,d=(0,ot.useRef)({blocks:s,ids:i});return d.current={blocks:s,ids:i},(0,ot.useEffect)(()=>{if(!s.some(g=>g.attachmentId===null))return;let c=r.current?.closest("[data-composer-card]");if(c==null)return;let p=()=>{let{blocks:g,ids:h}=d.current;if(!g.some(S=>S.attachmentId===null))return;let u=xu(g,h,yu(c));u.length>0&&n.linkPastes(e,u)};p();let b=new MutationObserver(p);return b.observe(c,{childList:!0,subtree:!0}),()=>b.disconnect()},[i,s]),(0,ot.useEffect)(()=>{let c=d.current.blocks.filter(p=>!wu(p,i));c.length>0&&n.removePaste(e,c.map(p=>p.id))},[i]),(0,ot.useEffect)(()=>{let c=s.filter(b=>b.attachmentId===null);if(c.length===0)return;let p=setTimeout(()=>{for(let b of c){let g=d.current.blocks.find(h=>h.id===b.id);g===void 0||g.attachmentId!==null||(t?.insertText?.(b.text,t?.captureInsertion?.()),n.removePaste(e,[b.id]))}},hu);return()=>clearTimeout(p)},[s]),(0,ot.useEffect)(()=>{let c=r.current?.closest("[data-composer-card]");if(c==null)return;let p=()=>{for(let g of s)if(g.attachmentId!==null)for(let h of c.querySelectorAll("[title]"))h.getAttribute("title")===g.name&&h.setAttribute("data-bt-paste","")};p();let b=new MutationObserver(p);return b.observe(c,{childList:!0,subtree:!0}),()=>b.disconnect()},[s,i]),(0,ot.useEffect)(()=>{let c=r.current?.closest("[data-composer-card]");if(c==null)return;let p=b=>{Su({event:b,card:c,sessionId:e,actions:n})};return c.addEventListener("paste",p,!0),()=>c.removeEventListener("paste",p,!0)},[e]),(0,ot.createElement)("span",{ref:r,className:"bt-paste-guard","aria-hidden":!0})}var kl=`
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
`;function Sl({mode:e,sectionId:t=null,paneLeft:o,roster:a,actions:n}){let[r,s]=(0,se.useState)(""),[i,d]=(0,se.useState)([]),[c,p]=(0,se.useState)(e==="group"),[b,g]=(0,se.useState)(null),[h,u]=(0,se.useState)(""),[S,m]=(0,se.useState)(null),[v,w]=(0,se.useState)(!1),[x,E]=(0,se.useState)(""),[R,_]=(0,se.useState)(0),[I,$]=(0,se.useState)(e==="create"?{name:"",fromList:!1,sectionId:t}:null),G=(0,se.useRef)(null),V=(0,se.useRef)(null),te=()=>`${h}${S?.text??""}`,Z=()=>n.closeOverlay();In(Z);let re=r.trim().toLowerCase(),ie=c&&b===null,Ee=Ns(n.groupBotDirectory,c&&(!ie||i.length>0)),ne=ie?a.bots:[...a.bots,...Ee.bots],pe=ne.filter(j=>(!c||!j.private)&&!i.includes(j.id)&&j.id!==b&&(re===""||j.name.toLowerCase().includes(re)||(j.role??"").toLowerCase().includes(re)||j.phone===!0&&N("Phone Bots").toLowerCase().includes(re))),Pe=ne.some(j=>j.name.toLowerCase()===re),ke=i.map(j=>a.byId[j]??Ee.bots.find(oe=>oe.id===j)).filter(Boolean),De=Ts(b,i,!te().trim()),Ie=i.length+(b?1:0)>=12,Ve=async j=>{if(!v){E(""),w(!0);try{await j()}catch(oe){E(oe?.message??String(oe))}finally{w(!1)}}},me=j=>{Ie||(d(oe=>[...oe,j.id]),s(""),_(0),G.current?.focus())},Se=j=>{g(j),s(""),_(0),G.current?.focus()},Me=j=>Ve(async()=>{if(ie){Se(j.id);return}if(c||i.length>0){me(j);return}(j.hidden||t&&j.sectionId!==t)&&await n.setFlags(j.id,{...j.hidden?{hidden:!1}:{},...t?{sectionId:t}:{}}),te().trim()&&await n.send(j.id,te().trim()),n.openSession(j.id),Z()}),O=()=>{v||(E(""),$({name:r.trim()!==""&&!Pe?r.trim():"",fromList:!0,sectionId:t}))},T=j=>{Z(),n.openSession(j.id),n.openBotDetails(j.id)},y=async()=>{if(!De)return;let j=te().trim(),oe=await n.createRoom(De.ids,{...De.options,...t?{sectionId:t}:{}});j&&await n.send(oe.id,j),n.openSession(oe.id),Z()},k=()=>Ve(y),P=()=>Ve(async()=>{let j=te().trim();if(c){await y();return}if(j===""||i.length===0)return;if(i.length===1){t&&await n.setFlags(i[0],{sectionId:t}),await n.send(i[0],j),n.openSession(i[0]),Z();return}let oe=await n.createRoom(i,t?{sectionId:t}:{});await n.send(oe.id,j),n.openSession(oe.id),Z()}),M=[];!c&&i.length===0&&e!=="search"&&re===""&&(M.push({key:"new",icon:(0,se.createElement)(xn),label:N("Create new Bot"),run:O}),M.push({key:"group",icon:(0,se.createElement)(nn),label:N("Create group chat"),run:()=>{p(!0),_(0),G.current?.focus()}}),(a.agents??[]).length===0&&n.addAgent&&M.push({key:"agent",icon:(0,se.createElement)(dr,{size:16}),label:N("Add DSH Agent"),run:()=>Ve(async()=>{await n.addAgent(),Z()})}));for(let j of Ie?[]:pe)M.push({key:j.id,bot:j,label:j.name,hint:ie?N("Make admin"):c||i.length>0?N("Add to group chat"):void 0,run:()=>Me(j)});ie&&n.groupBotDirectory&&M.push({key:"no-admin",icon:(0,se.createElement)(nn),label:N("No admin"),hint:N("Everyone"),run:()=>Se("")}),re!==""&&!Pe&&e!=="search"&&!Ie&&M.push({key:"create",icon:(0,se.createElement)(xn),label:N("Create new Bot \u201C{name}\u201D",{name:r.trim()}),run:O});let Q=Math.min(R,Math.max(M.length-1,0)),le=M.map(j=>j.key).join(`
`),ve=Xa(`${Q}
${le}`,{axis:"y",...Qa});Za(ve.box,le,"[data-flip]");let q=(0,se.useRef)(null);if(er(q,le),I)return(0,se.createElement)("div",{className:"bt-pane",style:{left:o}},(0,se.createElement)(Rs,{roster:a,actions:n,start:I,brief:te().trim(),canGoBack:I.fromList,onBack:I.fromList?()=>{$(null),setTimeout(()=>G.current?.focus())}:Z,onCreated:T}));let K=b===null?void 0:a.byId[b],ee=K?[K,...ke]:ke,Oe=ee.length>0?N("Message {name}",{name:ee.map(j=>j.name).join(N(" and "))}):N("Message Bot"),Le=()=>{i.length>0?d(j=>j.slice(0,-1)):b!==null&&g(null)};return(0,se.createElement)("div",{className:"bt-pane",style:{left:o}},(0,se.createElement)("div",{className:"bt-newchat",role:"dialog","aria-label":e==="search"?N("Search"):N("New chat")},(0,se.createElement)("div",{className:"bt-to"},(0,se.createElement)("span",{className:"bt-to-label"},N("To:")),K?(0,se.createElement)("span",{key:K.id,className:"bt-token bt-token-admin",title:N("Admin")},(0,se.createElement)(Ot,{bot:K,size:16}),K.name,(0,se.createElement)(po),(0,se.createElement)("button",{type:"button","aria-label":N("Remove {name}",{name:K.name}),onClick:()=>g(null)},"\xD7")):null,b===""?(0,se.createElement)("span",{className:"bt-token"},N("No admin"),(0,se.createElement)("button",{type:"button","aria-label":N("Choose the group admin"),onClick:()=>g(null)},"\xD7")):null,ie?(0,se.createElement)("span",{className:"bt-to-star","aria-hidden":!0},(0,se.createElement)(po)):null,ke.map(j=>(0,se.createElement)("span",{key:j.id,className:"bt-token"},(0,se.createElement)(Ot,{bot:j,size:16}),(0,se.createElement)("span",{title:j.name},j.name),(0,se.createElement)("button",{type:"button","aria-label":N("Remove {name}",{name:j.name}),onClick:()=>d(oe=>oe.filter(Te=>Te!==j.id))},"\xD7"))),(0,se.createElement)("input",{ref:G,autoFocus:!0,value:r,"aria-label":N("Recipient"),placeholder:e==="search"?N("Search Bots\u2026"):ie?N("Choose the group admin"):c?N("Who to chat with\u2026"):N("Start a chat with\u2026"),onChange:j=>{s(j.target.value),_(0)},onKeyDown:j=>{j.nativeEvent.isComposing||(j.key==="ArrowDown"?(j.preventDefault(),_(Math.min(Q+1,M.length-1))):j.key==="ArrowUp"?(j.preventDefault(),_(Math.max(Q-1,0))):j.key==="Enter"&&M[Q]?(j.preventDefault(),M[Q].run()):j.key==="Backspace"&&r===""&&Le())}}),c&&b!==null?(0,se.createElement)("button",{type:"button",className:"bt-send bt-to-create",disabled:v||!De,title:De?void 0:N("A group chat needs at least two Bots"),onClick:k},N("Create group chat")):null,(0,se.createElement)("button",{type:"button",className:"bt-x","aria-label":N("Close new chat"),onClick:Z},"\xD7")),(0,se.createElement)("div",{ref:q,className:"bt-drop"},ie&&n.groupBotDirectory?(0,se.createElement)("div",{className:"bt-set-hint bt-gs-directory"},N("Choose a local admin or select No admin, then add phone Bots or Bots from other computers.")):(0,se.createElement)(Cs,{directory:Ee}),(0,se.createElement)("div",{ref:ve.box,role:"listbox","aria-label":N("Recipients"),className:"bt-drop-list"},(0,se.createElement)("span",{ref:ve.thumb,className:"bt-thumb","aria-hidden":!0}),M.length===0&&!Ie?(0,se.createElement)("div",{className:"bt-hint"},c||e==="search"?N("No Bots match"):N("Type a name to create a Bot")):M.map((j,oe)=>(0,se.createElement)("button",{key:j.key,type:"button",title:j.label,role:"option",className:"bt-option","aria-selected":oe===Q,"data-flip":j.key,onMouseEnter:()=>_(oe),onClick:j.run},j.bot?(0,se.createElement)(Ot,{bot:j.bot,size:22}):(0,se.createElement)("span",{className:"bt-option-icon"},j.icon),(0,se.createElement)("span",{className:"bt-option-label"},j.label),j.hint&&oe===Q?(0,se.createElement)("span",{className:"bt-option-hint"},j.hint):null)))),(0,se.createElement)("div",{className:"bt-nc-spacer"}),x?(0,se.createElement)("div",{className:"bt-error"},x):null,(0,se.createElement)("div",{className:"bt-nc-compose"},S===null?null:(0,se.createElement)("div",{className:"bt-paste-dock"},(0,se.createElement)(Bo,{text:S.text,onPutBack:()=>{u(j=>`${j}${S.text}`),m(null),V.current?.focus()},onRemove:()=>m(null)})),(0,se.createElement)("div",{className:"bt-nc-card"},(0,se.createElement)("span",{className:"bt-nc-plus","aria-hidden":!0},(0,se.createElement)(xn)),(0,se.createElement)("textarea",{ref:V,rows:1,value:h,placeholder:Oe,"aria-label":Oe,onChange:j=>u(j.target.value),onPaste:j=>{if((j.clipboardData?.files?.length??0)>0)return;let oe=Oo(j.clipboardData?.getData("text/plain")??"");oe!==null&&(j.preventDefault(),m({text:oe}))},onKeyDown:j=>{j.key==="Enter"&&mr(a.prefs)&&!j.shiftKey&&!j.nativeEvent.isComposing&&(j.preventDefault(),P())}}),(0,se.createElement)("button",{type:"button",className:"bt-nc-send","aria-label":N("Send message"),disabled:v||te().trim()===""||(c?!De:i.length===0),onClick:P},(0,se.createElement)(ua))))))}var ge=_e(qe(),1);var Nu=e=>Ya(e).replace(/```[\s\S]*?```/g," ").replace(/\[([^\]]*)\]\([^)]*\)/g,"$1").replace(/[*_`#>|~-]+/g," ").replace(/\s+/g," ").trim(),Nl={listening:"Listening",thinking:"Thinking",speaking:"Speaking",paused:"Paused",setup:"Voice input needs its speech model",preparing:"Preparing voice input\u2026",unsupported:"Voice chat is not available in this browser"},Cl={blocked:"Microphone access is blocked",unavailable:"Voice chat is not available in this browser","too-long":"That was too long to recognize"};function Cu(e,t,o){let a=()=>{},n=!1,r=()=>{if(n)return;let s=e();s!==void 0&&(n=!0,a(),o(s))};return a=t(r),r(),()=>{n=!0,a()}}function Tu(e){let[t,o]=(0,ge.useState)(0);return(0,ge.useEffect)(()=>{if(!e||!navigator.mediaDevices?.getUserMedia)return;let a=null,n=null,r=0,s=!1;return navigator.mediaDevices.getUserMedia({audio:!0}).then(i=>{if(s){i.getTracks().forEach(g=>g.stop());return}a=i,n=new AudioContext;let d=n.createAnalyser();d.fftSize=256,n.createMediaStreamSource(i).connect(d);let c=new Uint8Array(d.frequencyBinCount),p=0,b=()=>{d.getByteTimeDomainData(c);let g=0;for(let h of c)g+=((h-128)/128)**2;p=p*.8+Math.min(1,Math.sqrt(g/c.length)*4)*.2,o(Math.round(p*100)/100),r=requestAnimationFrame(b)};b()}).catch(()=>{}),()=>{s=!0,cancelAnimationFrame(r),a?.getTracks().forEach(i=>i.stop()),n?.close().catch(()=>{}),o(0)}},[e]),t}function Tl({sessionId:e,paneLeft:t,roster:o,actions:a,useSessions:n,useSessionStatus:r}){let s=o.byId[e],i=o.roomsById[e],d=s?.name??i?.name??N("Bot"),c=r(y=>y.get(e)?.running===!0),p=n(y=>{let k=y.projectionsBySession?.[e]?.values?.turnOutline??y.byId[e]?.projectionValues?.turnOutline,P=Array.isArray(k)?k[k.length-1]:void 0;return P?`${k.length}|${P.turn}`:"0|"}),[b]=(0,ge.useState)(()=>a.speech()),[g,h]=(0,ge.useState)(b?"starting":qs()?"listening":"unsupported"),[u,S]=(0,ge.useState)(null),[m,v]=(0,ge.useState)(""),[w,x]=(0,ge.useState)(""),[E,R]=(0,ge.useState)(""),[_,I]=(0,ge.useState)(0),[$,G]=(0,ge.useState)(0),V=(0,ge.useRef)(null),te=(0,ge.useRef)(p);te.current=p;let Z=(0,ge.useRef)(0),re=(0,ge.useRef)(null),ie=(0,ge.useCallback)(()=>{Z.current+=1,re.current?.abort(),re.current=null,window.speechSynthesis?.cancel()},[]);(0,ge.useLayoutEffect)(()=>ie,[e,ie]);let Ee=()=>{ie(),a.closeVoice()};In(Ee);let ne=y=>{let k=Z.current;v(y),h("thinking"),V.current=te.current.split("|")[0],a.send(e,y.trim()).catch(()=>{Z.current===k&&h("listening")})},pe=Ws((y,k)=>{v(y),k&&(pe.stop(),ne(y))});(0,ge.useEffect)(()=>{if(!E)return;let y=setTimeout(()=>R(""),2600);return()=>clearTimeout(y)},[E]),(0,ge.useEffect)(()=>{if(!b)return;let y=!0;return Lo(b).then(({catalog:k,usable:P})=>{y&&(S(k),h(P?"listening":"setup"))},()=>{y&&h("setup")}),()=>{y=!1}},[b]);let Pe=g==="listening";(0,ge.useEffect)(()=>{if(b||!Pe||pe.listening)return;let y=setTimeout(()=>pe.start({continuous:!1,onEnd:()=>{}}),250);return()=>clearTimeout(y)},[Pe,pe.listening]),(0,ge.useEffect)(()=>{g!=="listening"&&pe.stop()},[g]),(0,ge.useEffect)(()=>{if(!b||!u||!Pe)return;let y=Z.current,k=null,P=0,M=!1,Q=0,le=bl(),ve=Math.max(1,u.maxDurationSeconds-1)*1e3,q=async K=>{if(Z.current!==y){K.cancel();return}let ee=new AbortController;re.current=ee;let{signal:Oe}=ee;Oe.addEventListener("abort",K.cancel,{once:!0}),h("transcribing");try{let Le=await K.finish(u.maxDurationSeconds);if(Oe.aborted)return;let j=Le?await ul(b,u,Le,Oe):"";if(Oe.aborted)return;j?ne(j):h("listening")}catch(Le){if(Oe.aborted)return;R(N(Cl[Le?.kind]??"Couldn't hear that")),h("listening")}finally{Oe.removeEventListener("abort",K.cancel),re.current===ee&&(re.current=null)}};return dl().then(K=>{if(M||Z.current!==y){K.cancel();return}k=K;let ee=performance.now(),Oe=()=>{let Le=performance.now(),j=k.level();Q=Q*.8+j*.2,I(Math.round(Q*100)/100);let oe=le(j,Le);if(oe==="done"||oe==="speech"&&Le-ee>=ve){let Te=k;k=null,I(0),q(Te);return}if(oe==="waiting"&&Le-ee>=ve){G(Te=>Te+1);return}P=requestAnimationFrame(Oe)};Oe()},K=>{M||Z.current!==y||(R(N(Cl[K?.kind]??"Couldn't hear that")),h("paused"))}),()=>{M=!0,cancelAnimationFrame(P),k?.cancel(),I(0)}},[b,u,Pe,$,e]),(0,ge.useEffect)(()=>{if(g!=="thinking"||c||V.current===null)return;let y=p.slice(0,p.indexOf("|")),k=Number(p.slice(p.indexOf("|")+1));if(y===V.current)return;let P=M=>{V.current=null;let Q=Nu(M);if(x(Q),v(""),!window.speechSynthesis||!Q){h("listening");return}let le=new SpeechSynthesisUtterance(Q);le.lang=/[\u3400-\u9fff]/.test(Q)?"zh-CN":"en-US";let ve=k.current;le.onend=()=>{k.current===ve&&h(q=>q==="speaking"?"listening":q)},le.onerror=le.onend,h("speaking"),window.speechSynthesis.cancel(),window.speechSynthesis.speak(le)};return Cu(()=>a.closingReply(e,k),M=>a.watchTurns(e,M),M=>{if(M===null){V.current=null,h("listening");return}P(M)})},[g,c,p]);let ke=Tu(!b&&g==="listening"&&pe.listening),De=b?_:ke,Ie=g==="thinking"||g==="transcribing"?"thinking":g==="speaking"?"sending":"idle",Ve=g==="unsupported"||g==="setup"||g==="starting"||g==="preparing",me=()=>{if(g==="paused"){h("listening");return}ie(),h("paused")};(0,ge.useEffect)(()=>{if(g!=="preparing"||!b)return;let y=!1,k,P=async()=>{try{let{catalog:M}=await Lo(b);if(y)return;S(M);let Q=cl(M);if(Q.state==="usable"){h("listening");return}if(Q.state==="done"){h("setup"),Q.failed&&R(N("Couldn't prepare voice input"));return}R(Q.pct===void 0?"":N("Downloading the speech model\u2026 {pct}%",{pct:Q.pct}))}catch{if(!y){h("setup");return}}k=setTimeout(P,1500)};return k=setTimeout(P,800),()=>{y=!0,clearTimeout(k)}},[g,b]);let Se=g==="setup"?a.voiceSetup(u?.selection?.providerId):null,Me=()=>{if(Se?.navigate){Ee(),Se.navigate();return}let y=++Z.current;h("preparing"),Promise.resolve(Se.prepare()).then(k=>{Z.current===y&&k===!1&&(h("setup"),R(N("Couldn't prepare voice input")))})},O=g==="speaking"?w:m,T=E||pe.note;return(0,ge.createElement)("div",{className:"bt-pane bt-voice-pane",style:{left:t}},(0,ge.createElement)("div",{className:"bt-voice-stage",role:"dialog","aria-label":N("Voice chat with {name}",{name:d}),"data-phase":g==="transcribing"?"thinking":g},(0,ge.createElement)("div",{className:"bt-voice-orb",style:{"--bt-level":De}},(0,ge.createElement)("span",{className:"bt-voice-ring","aria-hidden":!0}),(0,ge.createElement)("span",{className:"bt-voice-ring bt-voice-ring-2","aria-hidden":!0}),s?(0,ge.createElement)(Ot,{bot:s,size:112,state:Ie,live:!0,gaze:g==="listening"}):i?(0,ge.createElement)(cr,{room:i,roster:o,size:112}):null),(0,ge.createElement)("div",{className:"bt-voice-name"},d),(0,ge.createElement)("div",{className:"bt-voice-status",role:"status"},g==="thinking"?(0,ge.createElement)(go,null,N("Thinking\u2026")):g==="transcribing"?(0,ge.createElement)(go,null,N("Recognizing\u2026")):Nl[g]?N(Nl[g]):""),(0,ge.createElement)("div",{className:"bt-voice-caption",key:`${g}:${O.slice(0,12)}`},O),Se?(0,ge.createElement)("button",{type:"button",className:"bt-voice-setup",onClick:Me},N("Set up voice input")):null,T?(0,ge.createElement)("div",{className:"bt-voice-note"},T):null),(0,ge.createElement)("div",{className:"bt-voice-bar"},(0,ge.createElement)("button",{type:"button",className:"bt-voice-btn","aria-pressed":g==="paused",disabled:Ve,"aria-label":g==="paused"?N("Resume listening"):N("Pause"),onClick:me},(0,ge.createElement)(pa,{size:20}),g==="paused"?(0,ge.createElement)("span",{className:"bt-voice-slash","aria-hidden":!0}):null),(0,ge.createElement)("button",{type:"button",className:"bt-voice-btn bt-voice-end","aria-label":N("End voice chat"),onClick:Ee},(0,ge.createElement)(ba))))}var Dt=_e(qe(),1);var Po=5e3;function Eu(e,t){return!e||e.target!==t||e.slow===!0?e??null:{...e,slow:!0}}function El(e,{waitMs:t=Po,schedule:o=setTimeout,clear:a=clearTimeout,onSlow:n}={}){let r=null,s=()=>{r!==null&&(a(r),r=null)};return{begin(i){e.set(c=>({...c,pendingOpen:i})),s();let d=i?.target;r=o(()=>{r=null;let c=!1;e.set(p=>{let b=Eu(p.pendingOpen,d);return c=b!==p.pendingOpen,c?{...p,pendingOpen:b}:p}),c&&n?.()},t)},end(){s(),e.set(i=>i.pendingOpen===null?i:{...i,pendingOpen:null})}}}function Il({pending:e,current:t,roster:o}){if(!e||e.target===void 0||t===e.target)return null;let a=o?.byId?.[e.id],n=o?.roomsById?.[e.id];return{id:e.id,name:a?.name??n?.name??e.name??"",bot:a,group:n!==void 0,slow:e.slow===!0,note:e.note}}function Al({model:e,column:t}){return e===null?null:(0,Dt.createElement)("div",{className:"bt-opening",style:{left:`${t}px`},role:"status","aria-live":"polite"},(0,Dt.createElement)("div",{className:"bt-opening-card"},(0,Dt.createElement)("span",{className:"bt-opening-mark"},e.bot?(0,Dt.createElement)(Ot,{bot:e.bot,size:44}):(0,Dt.createElement)(nn)),e.name?(0,Dt.createElement)("span",{className:"bt-opening-name"},e.name):null,(0,Dt.createElement)("span",{className:"bt-opening-note"},N(e.note==="new-session"?"Starting a new session\u2026":e.slow?"Still opening\u2026":"Opening\u2026"))))}var Rl=`
.bt-opening{position:fixed;top:var(--dsh-frame-chrome-top,0px);right:0;bottom:0;z-index:30;display:grid;place-items:center;background:var(--bt-main);color:var(--bt-ink);font-family:var(--bt-font);animation:bt-opening-in .12s ease-out}
.bt-opening-card{display:flex;flex-direction:column;align-items:center;gap:10px;max-width:60vw;min-width:0}
.bt-opening-mark{display:inline-flex;align-items:center;justify-content:center;width:44px;height:44px;color:var(--bt-ink-3)}
.bt-opening-name{font-size:15px;font-weight:600;line-height:20px;max-width:100%;overflow:hidden;text-overflow:ellipsis;white-space:nowrap}
.bt-opening-note{font-size:13px;line-height:18px;color:var(--bt-ink-3)}
@keyframes bt-opening-in{from{opacity:0}to{opacity:1}}
`;var Iu=Mt(()=>import("./work-board-Z6E7C53P.js").then(e=>({default:e.WorkBoard}))),Au=Mt(()=>import("./settings-QVYXE5GU.js").then(e=>({default:e.SettingsDialog}))),Ll=160,Ru=120;function Ol({useRoster:e,useUi:t,useSessions:o,useSessionStatus:a,useActivity:n,useWork:r,useRegistry:s,useBrowserPages:i,useBrowserTabs:d,useBrowserHolds:c,useUpdate:p,useFrame:b,useSidebarPref:g,useSettingsShellHeld:h,actions:u}){let S=e(me=>me),m=t(me=>me);s(me=>me);let v=b?b(me=>me):{viewport:window.innerWidth,sidebarWidth:or,collapsedWidth:0},w=g?g(me=>me):"open",x=o(me=>Object.values(me.byId).find(Se=>(Se?.retainedBy?.mainView??0)>0)?.id??null),E=(0,We.useRef)(x);(0,We.useEffect)(()=>{E.current!==x&&(E.current=x,x&&u.followPanel?.(x),m.delegatedTools&&u.closeDelegatedTools(),m.backgroundTasks&&u.closeBackgroundTasks())},[x]);let R=m.details?{id:m.details,view:m.view??"details",renaming:m.renaming,tab:m.tab,side:m.side,work:m.work,terminalWorkItem:m.terminalWorkItem}:null,_=dn({viewport:v.viewport,sidebarWidth:v.sidebarWidth,pref:w,drawer:m.leftDrawer===!0,panel:R?{view:R.view,yielded:m.panelYield===!0}:null}),I=R!==null&&_.panel!=="folded"?R:null,[$,G]=(0,We.useState)(I);(0,We.useEffect)(()=>{if(I){G(I);return}let me=setTimeout(()=>G(null),En()?0:ci);return()=>clearTimeout(me)},[m.details,m.view,m.renaming,m.tab,m.work,m.terminalWorkItem,I===null]);let V=I??$,te=h?h(me=>me):!1,[Z,re]=Ht(te?null:m.settings,Ll),ie=me=>{let Se=S.byId[me];if(Se)return{id:Se.id,name:Se.name};let Me=S.roomsById[me];return Me?{id:Me.id,name:Me.name,group:!0}:null},[Ee,ne]=Ht(m.memory&&ie(m.memory)?m.memory:null,Ll),pe=Ee?ie(Ee):null,Pe=(S.sections??[]).find(me=>me.id===m.sectionContext),[ke,De]=Ht(m.menu,Ru),Ie=Il({pending:m.pendingOpen??null,current:x,roster:S}),Ve=(0,We.createElement)(ht,{variant:"panel",overlay:!0,label:N("Loading\u2026")});return(0,We.createElement)(We.Fragment,null,m.workBoard?(0,gt.createPortal)((0,We.createElement)(_t,{fallback:Ve},(0,We.createElement)(Iu,{key:m.workBoard.token,initial:m.workBoard,actions:u,roster:S,column:_.column})),document.body):null,(0,We.createElement)(ks,{key:"godbot:notifications",useSessions:o,useSessionStatus:a,useRoster:e,useWork:r,actions:u}),Ie?(0,gt.createPortal)((0,We.createElement)(Al,{model:Ie,column:_.column}),document.body):null,V?(0,gt.createPortal)((0,We.createElement)(di,{pane:V,leaving:I===null,room:_.room,overlay:_.panel==="overlay",roster:S,actions:u,useSessions:o,useSessionStatus:a,useActivity:n,useWork:r,useBrowserTabs:d,useBrowserPages:i,useBrowserHolds:c}),document.body):null,m.newChat?(0,gt.createPortal)((0,We.createElement)(Sl,{key:`${m.newChat}:${m.newChatSection??""}`,mode:m.newChat,sectionId:m.newChatSection??null,paneLeft:_.column,roster:S,actions:u}),document.body):null,m.palette?(0,gt.createPortal)((0,We.createElement)(Zs,{key:m.palette.token,start:m.palette.query,token:m.palette.token,roster:S,actions:u,useSessions:o}),document.body):null,m.groupSearch&&S.roomsById[m.groupSearch.roomId]?(0,gt.createPortal)((0,We.createElement)(ei,{key:m.groupSearch.token,room:S.roomsById[m.groupSearch.roomId],roster:S,token:m.groupSearch.token,actions:u}),document.body):null,m.exchange?(0,gt.createPortal)((0,We.createElement)(ti,{pair:m.exchange,paneLeft:_.column,roster:S,actions:u}),document.body):null,m.delegatedTools?(0,gt.createPortal)(u.godbot.delegatedTools?.(m.delegatedTools,r,u.closeDelegatedTools),document.body):null,m.backgroundTasks?(0,gt.createPortal)(u.godbot.backgroundTasks?.(m.backgroundTasks,r,u,!!S.readOnly),document.body):null,m.voice?(0,gt.createPortal)((0,We.createElement)(Tl,{key:m.voice,sessionId:m.voice,paneLeft:_.column,roster:S,actions:u,useSessions:o,useSessionStatus:a}),document.body):null,ke?(0,gt.createPortal)((0,We.createElement)(oi,{key:`${ke.kind??""}:${ke.id}:${ke.x}:${ke.y}`,menu:ke,roster:S,actions:u,useWork:r,leaving:De}),document.body):null,Z?(0,gt.createPortal)((0,We.createElement)(_t,{fallback:Ve},(0,We.createElement)(Au,{page:Z.page,id:Z.id,roster:S,actions:u,useUpdate:p,leaving:re})),document.body):null,Pe?(0,gt.createPortal)((0,We.createElement)(pi,{key:Pe.id,section:Pe,actions:u,readOnly:!!S.readOnly,memoryEnabled:S.memory!==!1}),document.body):null,pe?(0,gt.createPortal)((0,We.createElement)(ni,{key:pe.id,owner:pe,actions:u,leaving:ne}),document.body):null)}var Lu={chars:4e5,nodes:15e4,depth:400,ms:1500,items:3e3,tableRows:5e3,tableCols:30,frameDepth:3};function Ou(e){let t=performance.now(),o=new Set(["script","style","noscript","template","head","title","meta","link","svg","object","embed","audio","video","source","track","map","datalist","option","optgroup"]),a='a[href], button, input:not([type=hidden]), textarea, select, summary, [role=button], [role=link], [role=tab], [role=menuitem], [role=checkbox], [role=switch], [role=radio], [contenteditable=""], [contenteditable=true]',n={a:"link",button:"button",select:"select",textarea:"textbox",summary:"button"},r={checkbox:"checkbox",radio:"radio",submit:"button",button:"button",reset:"button",image:"button",search:"searchbox",range:"slider",file:"button",color:"button"},s=new Set(["checkbox","radio","submit","button","reset","image","file","color"]),i=/(^|[-_\s])(cvv|cvc|csc|cc-?(num|number|csc|exp)|card-?(num|number)|otp|one-?time-?code|pin)([-_\s]|$)/i,d=/^(block|flex|grid|list-item|table|flow-root|table-caption|table-row-group|table-header-group|table-footer-group|table-row|-webkit-box)$/,c=/^(inline-block|inline-flex|inline-grid|inline-table|table-cell|-webkit-inline-box)$/,p=/^(ul|ol|table|pre|blockquote|h[1-6]|code|details)$/,b=[],g=[],h={nodes:0,frames:0},u=0,S="",m=O=>String(O||"").replace(/\s+/g," ").trim(),v=O=>{if(O.localName!=="input"&&O.localName!=="textarea")return!1;let T=String(O.getAttribute("autocomplete")||"").toLowerCase();return O.type==="password"||/(^|\s)(cc-|one-time-code)/.test(T)||i.test(`${O.getAttribute("name")||""} ${O.id||""}`)},w=(O,T="")=>O===""?"":(g.push(O),`

${g.length-1}${T}

`),x=O=>O.replace(/\u0001(\d+)[\u0002\u0003]/g,(T,y)=>x(g[Number(y)])),E=O=>O.split(`
`).map(T=>T.replace(/[ \t\f\v\u00a0\u2028\u2029]+/g," ").trim().replace(/^· /,"")).join(`
`).replace(/\n{3,}/g,`

`).replace(/\u0003\n\n(?=\u0001\d+\u0003)/g,`
`).trim(),R=O=>x(E(O)),_=O=>R(O).replace(/\s*\n+\s*/g," ").trim(),I=O=>(O.ownerDocument.defaultView||window).getComputedStyle(O),$=O=>{if(O.shadowRoot)return O.shadowRoot.childNodes;if(O.localName==="slot"&&typeof O.assignedNodes=="function"){let T=O.assignedNodes();if(T.length>0)return T}return O.childNodes},G=()=>S?!0:(u>e.chars?S=`the text passed ${e.chars} characters`:h.nodes>e.nodes?S=`the page has more than ${e.nodes} nodes`:h.nodes%512===0&&performance.now()-t>e.ms&&(S=`reading took longer than ${e.ms} ms`),S!==""),V=O=>O.getAttribute("role")||n[O.localName]||(O.localName==="input"?r[O.type]||"textbox":O.isContentEditable?"textbox":O.localName),te=O=>{let T=O.getBoundingClientRect();return T.width>0&&T.height>0},Z=(O,T)=>{if(b.length>=e.items||T.visibility!=="visible"||!O.matches(a)||!te(O))return null;let y={role:V(O)},k=v(O);return O.href&&(y.href=String(O.href)),(O.localName==="input"||O.localName==="textarea")&&!k&&!s.has(O.type)&&O.value&&(y.value=String(O.value).slice(0,120)),O.localName==="select"&&O.selectedOptions?.length&&(y.value=m([...O.selectedOptions].map(P=>P.label||P.text).join(", ")).slice(0,120)),O.checked&&(y.checked=!0),O.disabled&&(y.disabled=!0),b.push(y),{item:y,number:b.length,secret:k}},re=(O,T,y)=>m(O.getAttribute("aria-label")||T||(O.localName==="input"&&!y&&s.has(O.type)?O.value:"")||O.getAttribute("placeholder")||O.title||O.getAttribute("alt")||O.querySelector?.("img[alt]")?.alt||O.getAttribute("name")||"").slice(0,80),ie=(O,T)=>{let y=Math.max(2,...(O.match(/`{3,}/g)||[]).map(P=>P.length)),k="`".repeat(y+1);return`${k}${T}
${O.replace(/\n+$/,"")}
${k}`},Ee=O=>{let T=`${O.className||""} ${O.querySelector?.("code")?.className||""}`;return/(?:^|\s)(?:lang|language)-([\w+#.-]+)/.exec(T)?.[1]||""},ne=(O,T)=>{let y=O.localName==="ol",k=y&&Number(O.getAttribute("start")||1)||1,P=[];for(let M of $(O)){if(G())break;if(M.nodeType!==1||M.localName!=="li"){let K=R(Ve(M,T));K&&P.push(K);continue}let Q=I(M);if(Q.display==="none")continue;let le=R(Ie(M,{...T,depth:T.depth+1,shown:Q.visibility==="visible"}));le.includes("```")||(le=le.replace(/\n{2,}/g,`
`));let ve=y?`${k++}. `:"- ";if(le==="")continue;let q=" ".repeat(ve.length);P.push(le.split(`
`).map((K,ee)=>(ee===0?ve:K?q:"")+K).join(`
`))}return w(P.join(`
`))},pe=(O,T)=>R(Ie(O,T)).replace(/\n+/g," <br> ").replace(/\|/g,"\\|"),Pe=(O,T)=>{let y=O.getAttribute("role");return y==="presentation"||y==="none"||O.querySelector("table")?!0:!T.some(k=>k.cells.length>1)},ke=(O,T)=>{let y=[...O.rows].filter(q=>I(q).display!=="none"),k=O.caption?_(Ie(O.caption,T)):"";if(Pe(O,y))return y.map(q=>[...q.cells].map(K=>`

${Ie(K,T)}

`).join("")).join("");let P=[],M=[],Q=0;for(let q of y.slice(0,e.tableRows+1)){if(G())break;let K=[],ee=0,Oe=()=>{for(;M[ee]?.left>0;)K[ee]=M[ee].text,M[ee].left-=1,ee+=1};for(let Le of q.cells){if(Oe(),I(Le).display==="none")continue;let j=pe(Le,T),oe=Math.max(1,Math.min(e.tableCols,Number(Le.colSpan)||1)),Te=Math.max(1,Math.min(e.tableRows,Number(Le.rowSpan)||1));for(let $e=0;$e<oe;$e+=1)K[ee]=$e===0?j:"",Te>1&&(M[ee]={text:$e===0?j:"",left:Te-1}),ee+=1}Oe(),Q=Math.max(Q,K.length),P.push(K)}if(Q=Math.min(Q,e.tableCols),P.length===0||Q===0)return k?`

${k}

`:"";let le=q=>`| ${Array.from({length:Q},(K,ee)=>q[ee]??"").join(" | ")} |`,ve=[le(P[0]),`|${" --- |".repeat(Q)}`,...P.slice(1).map(le)];return y.length>e.tableRows+1&&ve.push(`\u2026 (table cut: ${y.length-e.tableRows-1} more rows)`),`${k?`

Table: ${k}`:""}${w(ve.join(`
`))}`},De=(O,T)=>{let y=null;try{y=O.contentDocument}catch{y=null}let k=(()=>{try{return y?.location?.href||O.src||O.getAttribute("src")||"about:blank"}catch{return O.src||"about:blank"}})();if(!y)return`

[iframe (cross-origin, not readable): ${k}]

`;if(T.frames>=e.frameDepth)return`

[iframe (nested too deep, not read): ${k}]

`;h.frames+=1;let P=m(O.title||y.title),M=y.body?R(Ie(y.body,{...T,frames:T.frames+1,depth:T.depth+1,shown:!0,pre:!1})):"";return w(`[iframe: ${P?`${P} (${k})`:k}]
${M||"(no text)"}
[iframe end]`)};function Ie(O,T){let y="";for(let k of $(O)){if(G())break;y+=Ve(k,T)}return y}function Ve(O,T){if(h.nodes+=1,O.nodeType===3){if(!T.shown)return"";let oe=O.data.replace(/[\u0000-\u0008\u000b\u000c\u000e-\u001f]/g,""),Te=T.pre?oe:oe.replace(/[\t\n\r ]+/g," ");return u+=Te.length,Te}if(O.nodeType!==1)return"";let y=O,k=y.localName;if(o.has(k)||T.depth>e.depth||G())return"";let P=I(y),M=P.display;if(M==="none"||P.contentVisibility==="hidden")return"";let Q=P.visibility==="visible",le=String(P.whiteSpace||"").startsWith("pre")||P.whiteSpace==="break-spaces",ve={...T,depth:T.depth+1,shown:Q};if(M==="contents"&&!p.test(k)&&!y.matches(a))return Ie(y,ve);if(P.overflowX!=="visible"||P.overflowY!=="visible"){let oe=y.getBoundingClientRect();if(oe.width===0||oe.height===0)return""}if(k==="br")return`
`;if(k==="hr")return`

---

`;if(k==="img"){let oe=m(y.getAttribute("alt"));return Q&&oe?`[image: ${oe}]`:""}if(k==="canvas"){let oe=y.getBoundingClientRect();return oe.width>=200&&oe.height>=100?`

[canvas: drawn content, not readable]

`:""}if(k==="iframe"||k==="frame"){let oe=y.getBoundingClientRect();return k==="iframe"&&(oe.width<2||oe.height<2)?"":De(y,ve)}let q=Z(y,P),K=q?`[#${q.number}]`:"";if(k==="input"||k==="textarea"||k==="select")return q&&(q.item.name=re(y,k==="select"?"":y.labels?.[0]?m(y.labels[0].textContent):"",q.secret)),K?` ${K} `:"";let ee;if(k==="pre"){let oe=Q?String(y.innerText||y.textContent||""):"";u+=oe.length,ee=oe.trim()?w(ie(oe,Ee(y))):""}else if(k==="table")ee=ke(y,ve);else if(k==="ul"||k==="ol")ee=ne(y,ve);else if(k==="details"&&!y.open){let oe=[...y.children].find(Te=>Te.localName==="summary");ee=oe?Ve(oe,ve):""}else ee=Ie(y,{...ve,pre:le});q&&(q.item.name=re(y,_(ee),q.secret));let Oe=/^h([1-6])$/.exec(k)?.[1]||(y.getAttribute("role")==="heading"?y.getAttribute("aria-level")||"2":"");if(Oe){let oe=_(ee);return oe?`

${"#".repeat(Math.min(6,Number(Oe)||2))} ${oe}${K}

`:K}if(k==="code"&&!T.pre){let oe=_(ee);if(!oe)return K;let Te=oe.includes("`")?"``":"`";return`${Te}${oe}${Te}${K}`}if(k==="blockquote"){let oe=R(ee);return oe?w(oe.split(`
`).map(Te=>Te?`> ${Te}`:">").join(`
`)):""}let Le=ee.trimEnd().length,j=K?`${ee.slice(0,Le)}${K}${ee.slice(Le)}`:ee;return T.pre&&!d.test(M)?j:le&&d.test(M)&&k!=="pre"?w(x(j).replace(/[ \t]+$/gm,"").replace(/\n{3,}/g,`

`).replace(/^\n+|\s+$/g,""),""):d.test(M)?`

${j}

`:c.test(M)?` ${j} `:k==="li"?` \xB7 ${j}`:j}let me=document.body,Se="";me&&(Se=R(Ve(me,{depth:0,frames:0,shown:!0,pre:!1})).replace(/\u00a0/g," ")),Se.length>e.chars&&(Se=Se.slice(0,e.chars),S||=`the text passed ${e.chars} characters`);let Me={url:location.href,title:document.title,lang:document.documentElement.lang||"",description:document.querySelector('meta[name="description"]')?.content||"",selection:String(getSelection()||"").slice(0,4e3),format:"markdown",text:Se,items:b,stats:{...h,ms:Math.round(performance.now()-t)}};return S&&(Me.truncated=S),Me}var Bu=(e=Lu)=>`(${Ou})(${JSON.stringify(e)})`,Bl=Bu();var Pu=Tt.browsers,Du=6,Mu=1e4,_u=3e3,ju=200,Mn={left:0,top:0,width:800,height:600},zu="https://www.bing.com/search?q=",$u=`(() => {
  const meta = key => document.querySelector('meta[name="' + key + '"],meta[property="' + key + '"]')?.content ?? ''
  const paragraph = [...document.querySelectorAll('main p, article p, p')].map(node => node.innerText ?? '').find(text => text.trim().length > 40) ?? ''
  const text = meta('description') || meta('og:description') || paragraph || document.body?.innerText || ''
  return text.replace(/\\s+/g, ' ').trim().slice(0, 200)
})()`,Uu={url:"",title:"",favicon:null,loading:!1,canGoBack:!1,canGoForward:!1,error:null,live:!1,excerpt:""};function Fu(e,t,o){let a=new Map,n={url:"",title:"",loading:!1,canGoBack:!1,canGoForward:!1},r=(s,i={})=>{for(let d of a.get(s)??[])d({type:s,...i})};return{isAppViewProxy:!0,style:{},dataset:{},addEventListener(s,i,d={}){a.set(s,[...a.get(s)??[],i]),d.signal?.addEventListener("abort",()=>this.removeEventListener(s,i),{once:!0})},removeEventListener(s,i){a.set(s,(a.get(s)??[]).filter(d=>d!==i))},setAttribute(){},remove(){e.views.place(o,null,!1)},getURL(){return n.url},getTitle(){return n.title},isLoading(){return n.loading},canGoBack(){return n.canGoBack},canGoForward(){return n.canGoForward},loadURL(s){return e.views.navigate(t,o,s)},executeJavaScript(s){return e.views.read(t,o,s)},goBack(){return e.views.command(t,o,"back")},goForward(){return e.views.command(t,o,"forward")},reload(){return e.views.command(t,o,"reload")},stop(){return e.views.command(t,o,"stop")},focus(){return e.views.focus(t,o)},update(s){Object.assign(n,s),r("did-navigate"),r("did-stop-loading"),r("page-title-updated"),n.loading||r("dom-ready")}}}var qu=/^(169\.254\.\d+\.\d+|\[fd00:ec2::254\]|metadata\.google\.internal)$/i,Pl="Cloud metadata addresses do not open here.",Dl=e=>URL.canParse(e)&&qu.test(new URL(e).hostname);function Wu(e){let t=String(e??"").trim();if(t==="")return null;if(/^[a-z][a-z\d+.-]*:\/\//i.test(t))return/^https?:\/\//i.test(t)&&URL.canParse(t)?new URL(t).href:null;if(/^(about|javascript|data|file|blob|chrome|devtools|view-source):/i.test(t))return null;let o=t.split(/[/?#]/)[0],a=/^(localhost|127(\.\d+){3}|10(\.\d+){3}|192\.168(\.\d+){2}|172\.(1[6-9]|2\d|3[01])(\.\d+){2}|\[[\da-f:]+\])(:\d+)?$/i.test(o);return!/\s/.test(t)&&(a||/^[^\s.]+(\.[^\s.]+)+(:\d+)?$/.test(o))&&URL.canParse(`http://${t}`)?new URL(`${a?"http":"https"}://${t}`).href:`${zu}${encodeURIComponent(t)}`}function Ml({bridge:e,createSource:t,storage:o=globalThis.localStorage,document:a=globalThis.document,guestFactory:n}){let r=new Map,s=new Map,i=t({}),d=t({}),c=t({}),p=Jt(Pu,o),b=p.read(),g=new Set,h,u=null,S=null,m=!1,v=0,w=!1,x=0,E=n??(e.views?({botId:T,tabId:y})=>({element:Fu(e,T,y),appView:!0}):({document:T})=>({element:T.createElement("webview"),appView:!1})),R=e.views?.subscribe?.(T=>{if(w)return;let{botId:y,tabId:k}=T??{};if(!y||!k)return;if(T.type==="closed"){r.get(k)?.stop(),r.delete(k),s.delete(k),i.set(Q=>{let le=Q[y];if(!le)return Q;let ve=le.ids.filter(q=>q!==k);if(ve.length===0){let q={...Q};return delete q[y],q}return{...Q,[y]:{ids:ve,active:le.active===k?ve.at(-1):le.active}}}),d.set(Q=>{let{[k]:le,...ve}=Q;return ve}),G(y);return}s.has(k)||s.set(k,y),T.type==="created"&&(V(y),i.set(M=>{let Q=M[y]??{ids:[],active:null};return Q.ids.includes(k)?M:{...M,[y]:{ids:[...Q.ids,k],active:k}}}),I(k,{url:T.url??"",title:T.title??"",live:!0}),G(y),pe(k));let P=r.get(k);P?.appView&&(P.botAttached=T.botAttached===!0,P.ready=T.loading!==!0,P.element.update(T),P.ready&&(ie(P),re(k))),I(k,T)}),_=(T,y)=>b[T]?.tabs?.find(k=>k.id===y),I=(T,y)=>d.set(k=>{let P=s.get(T);return{...k,[T]:{...Uu,..._(P,T),...k[T],...y}}}),$=(T,y)=>{b=p.update(k=>gi(k,T,y),b)},G=T=>{let y=i.getSnapshot()[T],k=d.getSnapshot();$(T,y&&{tabs:y.ids.map(P=>({id:P,url:k[P]?.url??"",title:k[P]?.title??""})),active:y.active})},V=T=>{if(i.getSnapshot()[T]!==void 0)return;let y=b[T]?.tabs??[],k=y.map(M=>M.id),P=k.includes(b[T]?.active)?b[T].active:k.at(-1)??null;for(let M of y)s.set(M.id,T);i.set(M=>({...M,[T]:{ids:k,active:P}}));for(let M of y)I(M.id,{url:M.url??"",title:M.title??"",live:!1})},te=()=>(h?.isConnected||(h=a.createElement("div"),h.className="bt-browser-layer",Object.assign(h.style,{position:"fixed",inset:"0",zIndex:"41",pointerEvents:"none"}),a.body.append(h)),h),Z=T=>{let y=S??Mn;if(T.appView){e.views.place(T.tabId,y,u===T.tabId&&m&&!!S);return}Object.assign(T.element.style,{left:`${y.left}px`,top:`${y.top}px`,width:`${y.width}px`,height:`${y.height}px`,visibility:u===T.tabId&&m&&S?"visible":"hidden"})};async function re(T){let y=r.get(T);if(y===void 0||!y.ready||!/^https?:/i.test(y.element.getURL()))return!1;let k,P=new Promise(M=>{k=setTimeout(()=>M(""),_u)});try{let M=await Promise.race([y.element.executeJavaScript($u),P]);return typeof M!="string"||M===""||r.get(T)!==y?!1:(I(T,{excerpt:M}),!0)}catch{return!1}finally{clearTimeout(k)}}let ie=T=>{let{element:y}=T;if(!T.ready)return;let k=y.getURL();if(k.startsWith("about:blank#"))return;T.fresh&&(y.clearHistory(),T.fresh=!1);let P=y.getTitle();I(T.tabId,{url:k,title:P,loading:y.isLoading(),canGoBack:y.canGoBack(),canGoForward:y.canGoForward(),live:!0}),G(T.botId)};async function Ee(T){let y=s.get(T),k=await E({bridge:e,document:a,botId:y,tabId:T});if(w)return;let P=d.getSnapshot()[T]?.url||_(y,T)?.url,M=k.appView?void 0:await e.acquire(`bot:${y}`);if(w){M&&await e.release(M.lease).catch(()=>{});return}if(k.appView&&(await e.views.create(y,T,P??""),w)){await e.views.place(T,S??Mn,!1).catch(()=>{});return}let Q=k.element;Q.dataset.sidebarBrowserFrame="webview",Object.assign(Q.style,{position:"fixed",display:"flex",border:"0",pointerEvents:"auto",background:"#fff"}),Q.dataset.btBrowser=T,k.appView||(Q.setAttribute("name",M.lease),Q.setAttribute("partition",M.partition),Q.setAttribute("allowpopups",""),Q.setAttribute("src",`about:blank#${M.lease}`));let le={botId:y,tabId:T,element:Q,lease:M?.lease,appView:k.appView,botAttached:!1,ready:!1,fresh:!k.appView,pending:k.appView?void 0:P,usedAt:Date.now()},ve=new AbortController;le.stop=()=>ve.abort();let{signal:q}=ve;if(!k.appView){let K=e.onOpenRequested(M.lease,ee=>{De(y,ee)});q.addEventListener("abort",K,{once:!0})}Q.addEventListener("dom-ready",()=>{if(le.ready=!0,ie(le),le.pending){let K=le.pending;le.pending=void 0,Q.loadURL(K).catch(()=>{})}},{signal:q});for(let K of["did-navigate","did-navigate-in-page","did-start-loading","did-stop-loading","page-title-updated"])Q.addEventListener(K,()=>ie(le),{signal:q});if(Q.addEventListener("did-stop-loading",()=>{re(T)},{signal:q}),Q.addEventListener("page-favicon-updated",K=>{let ee=K.favicons?.[0];typeof ee=="string"&&ee.startsWith("data:")&&I(T,{favicon:ee})},{signal:q}),Q.addEventListener("did-start-navigation",K=>{if(K.isMainFrame){if(Dl(K.url)){Q.stop(),I(T,{loading:!1,error:Pl});return}I(T,{loading:!0,error:null})}},{signal:q}),Q.addEventListener("did-fail-load",K=>{K.isMainFrame&&K.errorCode!==-3&&I(T,{loading:!1,error:K.errorDescription||`Error ${K.errorCode}`})},{signal:q}),Q.addEventListener("render-process-gone",()=>{r.get(T)!==void 0&&(ke(T),I(T,{loading:!1,error:"The page crashed."}))},{signal:q}),r.set(T,le),k.appView||te().append(Q),Z(le),I(T,{live:!0,loading:!!le.pending}),k.appView){let K=(await e.views.sync(y)).find(ee=>ee.tabId===T);if(w||r.get(T)!==le)return;K&&(le.botAttached=K.botAttached===!0,Q.update(K))}return le}let ne=new Map;function pe(T){if(w)return Promise.resolve(void 0);let y=r.get(T);if(y)return Promise.resolve(y);let k=ne.get(T);return k===void 0&&(k=Ee(T).catch(P=>{w||(console.warn("[Godbot] browser acquire",P),I(T,{loading:!1,error:String(P?.message??P)}))}).finally(()=>ne.delete(T)),ne.set(T,k),k.then(()=>Pe())),k}function Pe(){let T=[...r.values()].filter(y=>!y.appView&&!y.botAttached&&y.tabId!==u).sort((y,k)=>y.usedAt-k.usedAt);for(;[...r.values()].filter(y=>!y.appView).length>Du&&T.length>0;)ke(T.shift().tabId)}async function ke(T){let y=r.get(T);if(y!==void 0){if(y.appView){await e.views.place(T,S??Mn,!1);return}r.delete(T),y.stop(),y.element.remove(),I(T,{live:!1,loading:!1}),await e.release(y.lease).catch(k=>console.warn("[Godbot] browser release",k))}}function De(T,y){V(T);let k=`t${Date.now().toString(36)}-${++x}`;return s.set(k,T),i.set(P=>{let M=P[T]??{ids:[],active:null};return{...P,[T]:{ids:[...M.ids,k],active:k}}}),I(k,{url:"",title:"",live:!1}),typeof y=="string"&&y!==""&&Me(k,y),G(T),k}async function Ie(T,y){let k=i.getSnapshot()[T];k===void 0||!k.ids.includes(y)||(await ne.get(y)?.catch(()=>{}),u===y&&await Se(null),r.get(y)?.appView?(await e.views.close(T,y),r.get(y)?.stop(),r.delete(y)):await ke(y),i.set(P=>{let M=P[T];if(M===void 0||!M.ids.includes(y))return P;let Q=M.ids.indexOf(y),le=M.ids.filter(K=>K!==y),ve=M.active===y?le[Math.min(Q,le.length-1)]??null:M.active,q={...P};return le.length===0?delete q[T]:q[T]={ids:le,active:ve},q}),s.delete(y),d.set(P=>{if(P[y]===void 0)return P;let{[y]:M,...Q}=P;return Q}),G(T))}function Ve(T,y){V(T);let k=i.getSnapshot()[T];k===void 0||!k.ids.includes(y)||k.active===y||(i.set(P=>({...P,[T]:{...k,active:y}})),G(T))}let me=T=>i.getSnapshot()[T]?.active??null;async function Se(T,y=null){if(w)return;if(T!==null&&T===u&&m&&y!==null){S=y;let P=r.get(T);P&&Z(P),clearTimeout(v),v=setTimeout(()=>{for(let M of r.values())Z(M)},ju);return}u=T,y&&(S=y),m=T!==null&&y!==null;for(let P of r.values())Z(P);if(T===null)return;let k=await pe(T);k===void 0||w||u!==T||r.get(T)!==k||(k.usedAt=Date.now(),Z(k))}async function Me(T,y){if(w)return!1;let k=Wu(y);if(k===null||Dl(k))return I(T,{error:k===null?"Only http and https addresses open here.":Pl}),!1;let P=await pe(T);return P===void 0||w||r.get(T)!==P?!1:(I(T,{url:k,loading:!0,error:null}),G(s.get(T)),P.ready?P.element.loadURL(k).catch(()=>{}):P.pending=k,!0)}async function O(T){V(T);for(let y of i.getSnapshot()[T]?.ids??[])await ne.get(y)?.catch(()=>{}),u===y&&await Se(null),r.get(y)?.appView?(await e.views.close(T,y),r.get(y)?.stop(),r.delete(y)):await ke(y),s.delete(y),d.set(k=>{if(k[y]===void 0)return k;let{[y]:P,...M}=k;return M});i.set(y=>{if(y[T]===void 0)return y;let{[T]:k,...P}=y;return P}),$(T,void 0),g.delete(T),await e.forget?.(`bot:${T}`)?.catch(y=>console.warn("[Godbot] browser forget",y))}return{tabs:i,pages:d,holds:c,setHolds(T){c.set(T&&typeof T=="object"?T:{})},ensureTabs:V,openTab:De,closeTab:Ie,activate:Ve,preview:re,show:Se,navigate:Me,command(T,y){let k=r.get(T);k?.ready&&(y==="back"&&k.element.canGoBack()?k.element.goBack():y==="forward"&&k.element.canGoForward()?k.element.goForward():y==="reload"?k.element.reload():y==="stop"&&k.element.stop())},focus(T){r.get(T)?.element.focus()},openPages(){let T={},y=d.getSnapshot();for(let[k,P]of Object.entries(i.getSnapshot())){let M=P.active,Q=M?r.get(M):void 0,le=M?y[M]:void 0;Q?.ready&&le?.url&&(T[k]={url:le.url,title:le.title})}return T},async read(T){let y=me(T),k=y?r.get(y):void 0;if(!k?.ready)throw new Error("This Bot has no browser page open.");let P,M=new Promise((Q,le)=>{P=setTimeout(()=>le(new Error("The page took too long to read.")),Mu)});try{return await Promise.race([k.element.executeJavaScript(Bl),M])}finally{clearTimeout(P)}},noteRead(T){let y=me(T);y&&I(y,{readAt:Date.now()})},release:ke,forget:O,retain(T){let y=new Set(T),k=new Set([...Object.keys(i.getSnapshot()),...Object.keys(b),...s.values(),...g]);for(let P of r.values())k.add(P.botId);for(let P of y)g.add(P);return Promise.all([...k].filter(P=>!y.has(P)).map(O))},dispose(){if(!w){w=!0,clearTimeout(v);for(let T of r.values())T.appView?(r.delete(T.tabId),T.stop(),e.views.place(T.tabId,S??Mn,!1).catch(()=>{})):ke(T.tabId);R?.(),h?.remove()}}}}var Gu=e=>new Promise(t=>setTimeout(t,e));function _l({browsers:e,post:t,clientId:o=globalThis.crypto.randomUUID(),retryMs:a=1e3}){let n=!1,r,s="",i=new Map,d=async({id:b,botId:g})=>{let h=i.get(b);h===void 0&&(h=(async()=>{try{let u={id:b,ok:!0,page:await e.read(g)};return e.noteRead(g),u}catch(u){return{id:b,ok:!1,error:u instanceof Error?u.message:String(u)}}})(),i.set(b,h),i.size>200&&i.delete(i.keys().next().value)),await t("browser-result",await h).catch(u=>console.warn("[Godbot] browser result",u))},c=async()=>{let b=0;for(;!n;){r=new AbortController;let g=e.openPages();s=JSON.stringify(g);try{let h=await t("browser-wait",{clientId:o,open:g},r.signal);e.setHolds?.(h?.holds),b=0;let u=Array.isArray(h)?h:h?.requests;for(let S of Array.isArray(u)?u:[])d(S)}catch{if(n)return;if(r.signal.aborted)continue;b+=1,await Gu(Math.min(3e4,a*2**Math.min(b,5)))}}},p=e.pages.subscribe(()=>{JSON.stringify(e.openPages())!==s&&r?.abort()});return c(),()=>{n=!0,p(),r?.abort()}}var jl=["data-rightbar-collapsed","data-rightbar-fullscreen"];function _n(e){return e.querySelector("[data-rightbar-fullscreen]")?!0:e.querySelector("[data-rightbar-collapsed]")?!1:e.querySelector("[data-rightbar-col]")!==null}function zl(e){return e?"collapse-column":null}function $l(e,t){return e?t?"collapse-column":"close-drawer":null}function Ul(e){let t=null;return{moved(){let o=t={};e(()=>{t===o&&(t=null)})},get pending(){return t!==null}}}var jn="bot-mention",Vu=5;function Hu(e){let t=e.filter(o=>o?.name);return{id:jn,order:Vu,match(o,a,n){if(t.length===0)return;let r=n.read("sessionLabels")??[],s=Ha(o,t,{references:r}).find(i=>i.bot!==void 0&&i.start>=a);if(s!==void 0)return{id:jn,start:s.start,end:s.end,data:{botId:s.bot.id,label:o.slice(s.start+1,s.end)}}}}}function Fl(e,t){let o,a,n=()=>{let s=t.getSnapshot().bots??[],i=JSON.stringify(s.filter(d=>d?.name).map(d=>[d.id,d.name]));i!==o&&(o=i,a?.(),a=e.register(Hu(s)))};n();let r=t.subscribe(n);return()=>{r(),a?.()}}function ql({work:e,roster:t,shownSession:o,openSession:a,since:n=Date.now()}){if(typeof window<"u"&&typeof an()?.notify=="function")return()=>{};let r=new Set,s=()=>{let i=e.getSnapshot().approvals??[];for(let d of r)i.some(c=>c.id===d)||r.delete(d);if(!(typeof Notification!="function"||Notification.permission!=="granted"))for(let d of i){if(r.has(d.id)||(r.add(d.id),(d.at??0)<n))continue;let c=d.roomId??d.sessionId;if(document.visibilityState==="visible"&&o()===c)continue;let{byId:p,roomsById:b}=t.getSnapshot(),g=d.roomId?b[d.roomId]:void 0,h=new Notification(N("{name} is waiting for your approval",{name:p[d.botId]?.name??N("A Bot")}),{body:[g?.name,d.tool].filter(Boolean).join(" \xB7 "),tag:`godbot-approval-${d.id}`});h.onclick=()=>{window.focus(),a(d.roomId??d.botId),h.close()}}};return s(),e.subscribe(s)}function Wl({list:e,open:t,refresh:o,current:a,begin:n,done:r}){let s=()=>{};return i=>{s(),s=()=>{};let d=()=>e.getSnapshot().byId?.[i]!==void 0;if(d()){t(i);return}let c=a?.();n?.(i);let p=!0,b=()=>{p&&(p=!1,s=()=>{},r?.(i))},g=e.subscribe(()=>{if(a?.()!==c){g(),b();return}d()&&(g(),b(),t(i))});s=()=>{g(),b()},o?.()}}function Gl(e,t){let o=Math.min(Math.max(t,0),8);return Math.min(e*2**o,Math.max(e,5e3))}function Vl(e,t){return Object.values(e?.bots??{}).some(o=>o?.waitingFor==="user-idle")||Object.values(t?.bots??{}).some(o=>o?.level==="foreground")}var Hl=["pointermove","pointerdown","keydown","wheel","touchstart"],Kl=["animationstart","animationcancel","animationend"],Ku=e=>e?.effect?.getTiming?.().iterations===1/0,Ju=e=>{let t=e??null;for(;t?.ownerSVGElement;)t=t.ownerSVGElement;return t};function Jl({doc:e=document,win:t=window,restMs:o=3e4,now:a=()=>Date.now()}={}){if(typeof e?.getAnimations!="function")return()=>{};let n=new Map,r=new Set,s=new Map,i=new WeakMap,d=a(),c=e.hidden===!0,p=0,b=!1,g=!1,h=I=>!c&&i.get(n.get(I))!==!1,u=()=>{for(let I of n.keys())h(I)?r.delete(I)&&I.playState==="paused"&&I.play():I.playState==="running"&&(I.pause(),r.add(I))},S=typeof t.IntersectionObserver=="function"?new t.IntersectionObserver(I=>{for(let $ of I)i.set($.target,$.isIntersecting);u()}):null,m=I=>{let $=s.get(I)??0;s.set(I,$+1),$===0&&S?.observe(I)},v=I=>{let $=(s.get(I)??1)-1;if($>0){s.set(I,$);return}s.delete(I),i.delete(I),S?.unobserve(I)},w=()=>{if(b=!1,g)return;let I=new Set(e.getAnimations().filter(Ku));for(let[$,G]of n)I.has($)||(n.delete($),r.delete($)&&$.playState==="paused"&&$.play(),G&&v(G));for(let $ of I){if(n.has($))continue;let G=Ju($.effect?.target);n.set($,G),G&&m(G)}u()},x=()=>{b||(b=!0,Promise.resolve().then(w))},E=()=>{p=0;let I=d+o-a();if(I>0){p=t.setTimeout(E,I);return}c=!0,w()},R=()=>{d=a(),p||(p=t.setTimeout(E,o)),c&&e.hidden!==!0&&(c=!1,w())},_=()=>{e.hidden===!0?(c=!0,w()):R()};for(let I of Hl)t.addEventListener(I,R,{capture:!0,passive:!0});t.addEventListener("focus",R),e.addEventListener("visibilitychange",_);for(let I of Kl)e.addEventListener(I,x,!0);return p=t.setTimeout(E,o),w(),()=>{g=!0;for(let I of Hl)t.removeEventListener(I,R,{capture:!0});t.removeEventListener("focus",R),e.removeEventListener("visibilitychange",_);for(let I of Kl)e.removeEventListener(I,x,!0);p&&t.clearTimeout(p),S?.disconnect();for(let I of r)I.playState==="paused"&&I.play();r.clear(),n.clear(),s.clear()}}function Yl(e,t,o){return o!==void 0&&e.byId[o]===void 0?o:t!==void 0&&e.byId[t]?.blank===!0?t:void 0}function Ql(e,t,o){let a=e.get(t);if(a!==void 0)return a;let r=Promise.resolve().then(o).finally(()=>{e.get(t)===r&&e.delete(t)});return e.set(t,r),r}var He=_e(qe(),1);var Yu=e=>e.replace(/\r\n?/gu,`
`).split(`
`).map(t=>`> ${t}`).join(`
`),Xl=(e,t)=>t.trim()?`${e}

${t.trim()}`:e,Qu=(e,t)=>Yu(Xl(e,t)),Xu=e=>e.key==="Enter"&&!e.shiftKey&&!e.isComposing&&e.keyCode!==229?e.ctrlKey||e.metaKey?"send":"add":null;function Zu(e,t,o){return e.insertQuote(Xl(t,o))}function Zl({sessionId:e,dismiss:t,readText:o,clearSelection:a,inputActions:n,useSession:r,useRoster:s,actions:i,t:d}){let c=r(ne=>!ne.removed&&(ne.subagent===null||ne.subagent.address.mode==="continuable"&&ne.subagent.parentAvailable===!0)),p=s(ne=>ne.byId[e]!==void 0||ne.roomsById[e]!==void 0),[b,g]=(0,He.useState)(!1),[h,u]=(0,He.useState)(null),[S,m]=(0,He.useState)(""),[v,w]=(0,He.useState)(!1),[x,E]=(0,He.useState)(!1),R=(0,He.useRef)(null),_=(0,He.useRef)(!1),I=(0,He.useRef)(null);if((0,He.useEffect)(()=>{c||t()},[c,t]),(0,He.useEffect)(()=>{!p||!c||!b||(R.current?.focus(),typeof window<"u"&&window.dispatchEvent(new Event("resize")))},[p,c,b]),(0,He.useEffect)(()=>()=>clearTimeout(I.current),[]),!c)return null;let $=()=>{a(),E(!0),clearTimeout(I.current),I.current=setTimeout(t,En()?0:160)},G=()=>{a(),t()},V=()=>h??o(),te=()=>{let ne=o();if(ne===null){t();return}n.insertQuote(ne)&&G()},Z=()=>{let ne=o();if(ne===null){t();return}u(ne),g(!0)},re=()=>{let ne=V();if(ne===null){$();return}x||Zu(n,ne,S)&&$()},ie=async()=>{let ne=V();if(ne===null){$();return}if(!(_.current||x)){_.current=!0,w(!0);try{await i.send(e,Qu(ne,S)),$()}catch(pe){i.reportError(pe,"text-annotation"),w(!1),_.current=!1,R.current?.focus()}}},Ee=ne=>{if(ne.key==="Escape"){ne.preventDefault(),ne.stopPropagation(),$();return}let pe=Xu(ne);pe!==null&&(ne.preventDefault(),ne.stopPropagation(),pe==="add"?re():ie())};return p?b?(0,He.createElement)("section",{className:"bt-annotation","aria-label":N("Annotate quote"),"data-leaving":x||void 0,onPointerDown:ne=>ne.stopPropagation()},(0,He.createElement)("label",{className:"bt-annotation-label",htmlFor:"bt-annotation-field"},N("Annotation")),(0,He.createElement)("blockquote",{className:"bt-annotation-quote"},V()),(0,He.createElement)("textarea",{id:"bt-annotation-field",ref:R,value:S,rows:3,placeholder:N("Add an annotation\u2026"),"aria-label":N("Annotation"),disabled:v||x,onChange:ne=>m(ne.target.value),onKeyDown:Ee}),(0,He.createElement)("div",{className:"bt-annotation-actions"},(0,He.createElement)("button",{type:"button",className:"bt-annotation-add",disabled:v||x,onClick:re,title:N("Add quote and annotation to the composer \xB7 Enter")},N("Add")),(0,He.createElement)("button",{type:"button",className:"bt-annotation-send",disabled:v||x,onClick:()=>{ie()},title:N("Send quote and annotation \xB7 Ctrl+Enter")},v?N("Sending\u2026"):N("Send")))):(0,He.createElement)("div",{className:"bt-selection-actions"},(0,He.createElement)("button",{type:"button",className:"bt-selection-action","aria-label":d("quote.add"),onPointerDown:ne=>ne.preventDefault(),onClick:te},d("quote.add")),(0,He.createElement)("button",{type:"button",className:"bt-selection-action bt-quote-annotate","aria-label":N("Annotate"),onPointerDown:ne=>ne.preventDefault(),onClick:Z},N("Annotate"))):(0,He.createElement)("button",{type:"button",className:"bt-quote-plain","aria-label":d("quote.add"),onPointerDown:ne=>ne.preventDefault(),onClick:te},d("quote.add"))}var ec=`
.bt-selection-actions{display:inline-flex;align-items:stretch;overflow:hidden;border-radius:10px;background:var(--dsw-alias-button-floating-fill,var(--bt-card));border:1px solid var(--bt-line-2);box-shadow:var(--dsw-elevation-panel,var(--bt-glass-shadow));animation:bt-annotation-in ${cn.duration}ms ${cn.easing},bt-annotation-veil .12s ease-out}
.bt-selection-action{display:inline-flex;align-items:center;gap:5px;height:30px;border:0;border-radius:0;margin:0;padding:0 12px;background:transparent;color:var(--dsw-alias-label-primary,var(--bt-ink));font:500 13px/18px var(--bt-font);cursor:pointer;white-space:nowrap;touch-action:manipulation;transition:background-color .12s ease}
.bt-selection-action+.bt-selection-action{border-left:1px solid var(--bt-line)}
.bt-selection-action:focus-visible,.bt-selection-action:hover{background:var(--dsw-alias-button-floating-hover,var(--bt-hover));outline:none}
.bt-quote-plain{corner-shape:round;background:var(--dsw-alias-button-floating-fill,var(--bt-card));--dsw-elevation-stroke-color:var(--dsw-alias-border-l3);box-shadow:var(--dsw-elevation-panel,var(--bt-glass-shadow));color:var(--dsw-alias-label-primary,var(--bt-ink));font:var(--dsw-font-xs-13,13px var(--bt-font));cursor:pointer;border:none;border-radius:999px;padding:5px 10px}
.bt-quote-plain:focus-visible,.bt-quote-plain:hover{background:var(--dsw-alias-button-floating-hover,var(--bt-hover))}
.bt-annotation{display:flex;flex-direction:column;gap:8px;width:min(360px,calc(100vw - 32px));box-sizing:border-box;padding:12px;background:var(--bt-card);border:.5px solid var(--bt-line-2);border-radius:12px;box-shadow:var(--bt-glass-shadow);color:var(--bt-ink);font:13px/18px var(--bt-font);animation:bt-annotation-in ${cn.duration}ms ${cn.easing},bt-annotation-veil .14s ease-out}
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
`;var tc=`body[data-gb-conversation] {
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
`;var nc=`/* Unified page & view loading transition styles.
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
`;var np="godbotDraftAttachments";function oc(e){let t=new Map,o=a=>{let n=t.get(a);if(n!==void 0){t.delete(a);try{n.release()}catch{}}};return{sync(a,n){if(!(typeof a!="string"||a===""))if(n>0){if(t.has(a)||typeof e?.retain!="function")return;try{let r=e.retain(a,{source:np});Promise.resolve(r?.ready).catch(()=>o(a)),t.set(a,r)}catch{}}else o(a)},prune(a){if(a?.phase!=="ready"||!Array.isArray(a.ids))return;let n=new Set(a.ids);for(let r of[...t.keys()])n.has(r)||o(r)},held:()=>[...t.keys()],dispose(){for(let a of[...t.keys()])o(a)}}}var ac=["sessions","uiWorkspace","uiConversation","slots","theme","layout"],Do=[[sr,"shell"],[xs,"sidebar"],[Ar+Gr+Os,"secrets"],[yi,"learning"],[Dr+Rr+Is+Fr+zr+$r+bi+Ps+jr+As+Ur,"models"],[Ls,"usage"],[ai,"schedules"],[cs,"feedback"],[ds,"about"],[si+li,"members"],[ii,"tasks"],[kl,"paste"],[Rl,"opening"],[Bs,"im"],[br,"goal"],[$s,"bot-goal"],[Xr,"user-messages"],[Er,"widgets"],[pr,"changes"],[wr,"handoff"],[Ms,"copy-id"],[Ys,"side"],[ui,"browser"],[nc,"loading-transition"]],rc=[[ir,"conversation"],[tc,"conversation-layout"],[_s,"session-menu"],[Xs,"turn-errors"],[Si,"queue"],[ec,"text-annotation"]];function sc(){let e=[...Do,...rc].map(([t,o])=>Et(t,o));return()=>{for(let t of e)t()}}function ic(e,t){t.manageLocale!==!1&&e.effect(()=>wn(e.get("locale")),"godbot: interface copy"),nr();let o=Tt.prefs,a=tr(),n=et({...sn,prefs:a}),r=Jt(Tt.unread),s=Jt(Tt.reactions),i=Jt(Tt.seen),d=i.read(),c=et({details:null,view:"details",renaming:!1,tab:null,side:null,newChat:null,exchange:null,menu:null,voice:null,palette:null,quote:null,paste:{},pendingOpen:null,settings:null,memory:null,toast:null,signIn:null,renameAgent:null,unread:r.read(),reactions:s.read(),visits:{},panelYield:!1,leftDrawer:!1,bootFailed:!1,goalCompose:null,goalOpen:null}),p=rr(),b=et(p.pref),g=et({viewport:typeof window>"u"?0:window.innerWidth,sidebarWidth:p.width,collapsedWidth:0,collapsed:!1}),h=et({mode:"bot",plain:!1}),u=et(!1),S=null,m=new Set;try{m=new Set(JSON.parse(localStorage.getItem(Tt.agentSessions)??"[]"))}catch{m=new Set}let v=new Map,w=new Map,x=new Map,E=l=>Da(n.getSnapshot(),m,l)||v.has(l),R=l=>n.getSnapshot().agentOf[l]??v.get(l),_=e.get("workspaces"),I=l=>(_?.list?.getSnapshot()?.items??[]).find(C=>C.sessionIds?.includes(l))?.workspaceId,$=null,G=l=>h.set(f=>f.plain===l?f:{...f,plain:l}),V=()=>c.set(l=>l.details||l.renaming?{...l,details:null,view:"details",renaming:!1,tab:null}:l),te=l=>n.getSnapshot().byId?.[l]?.id??n.getSnapshot().roomsById?.[l]?.id??l,Z=l=>{d=i.update(f=>hi(f,l.map(te),Date.now()),d)};e.effect(()=>{let l=()=>Z(Object.keys(c.getSnapshot().visits??{}));return window.addEventListener("pagehide",l),()=>window.removeEventListener("pagehide",l)},"godbot: remember visits on page hide"),e.effect(()=>{let l=f=>{f.storageArea===localStorage&&((f.key===null||f.key===r.key)&&c.set(C=>({...C,unread:r.read(C.unread)})),(f.key===null||f.key===s.key)&&c.set(C=>({...C,reactions:s.read(C.reactions)})),(f.key===null||f.key===i.key)&&(d=i.read(d)))};return window.addEventListener("storage",l),()=>window.removeEventListener("storage",l)},"godbot: follow other windows");let re=et({}),ie=et({bots:{},approvals:[]}),Ee="",ne,pe=et({}),Pe=et({}),ke="{}",De=et({}),Ie=et({}),Ve=et({}),me="{}",Se=et({}),Me,O=l=>{let f=JSON.stringify(l);if(f===Me)return;let C=Me===void 0;Me=f,Se.set(L=>Object.fromEntries(Object.entries(l).map(([F,H])=>[F,L[F]?.at===H.at?L[F]:{...H,seen:C?0:Date.now()}])))},T=(l,f)=>{let C=r.update(L=>fi(L,l,f),c.getSnapshot().unread);c.set(L=>JSON.stringify(L.unread)===JSON.stringify(C)?L:{...L,unread:C})},y=new Set,k=0,P=0,M=()=>Object.values(e.sessions.list.getSnapshot().byId??{}).find(l=>(l?.retainedBy?.mainView??0)>0)?.id,Q=new Map,le=[["partsRunning",{}],["agentRoutes",{}],["botGoalWaits",{}],["nativeTerminals",null],["newSessions",{}],["emptyParts",{}],["partTitles",{}],["partActivity",{}],["forkModes",{}],["sessionForks",{}],["secretStore",{}],["secrets",[]],["connectors",[]],["capabilityStatuses",{}],["phone",null],["learning",{}],["learningSettled",{}],["btwCards",{}],["sideChats",{}],["imStatus",{}],["imVia",{}]],ve=l=>{for(let[f,C]of le)Q.set(f,JSON.stringify(l?.[f]??C))},q=async()=>{let l=++k,f=n.getSnapshot(),C=await xe("state",{since:f.revision,models:f.modelsKey??"",live:ne,locale:yn(),sessionOrder:!0,chatSessionId:M(),agentRouting:!0});if(l<P)return;P=l;let L=ne;if(C.liveKey!==void 0&&(ne=C.liveKey),C.activity!==void 0){let Y=JSON.stringify(C.activity);Y!==me&&(me=Y,re.set(C.activity))}if(C.work!==void 0){let Y=JSON.stringify(C.work);Y!==Ee&&(Ee=Y,ie.set(C.work))}if(C.computerLive!==void 0){let Y=JSON.stringify(C.computerLive);Y!==ke&&(ke=Y,Pe.set(C.computerLive))}C.memoryNews!==void 0&&O(C.memoryNews);let F=n.getSnapshot(),H={};for(let[Y,Ne]of le){if(C[Y]===void 0)continue;let Ce=JSON.stringify(C[Y]),ye=Q.get(Y)??JSON.stringify(F[Y]??Ne);Ce!==ye&&(Q.set(Y,Ce),H[Y]=C[Y])}if(C.readOnly!==void 0&&(C.readOnly??null)!==(F.readOnly??null)&&(H.readOnly=C.readOnly,c.set(Y=>Y.sectionView?{...Y,sectionView:void 0}:Y)),Object.keys(H).length>0&&F.ready&&n.set({...F,...H}),C.unchanged||C.revision===F.revision&&C.modelsKey===F.modelsKey)return C.liveKey!==void 0&&C.liveKey!==L;Object.keys(d).length===0&&Z([...C.bots,...C.rooms].map(Y=>Y.id));let X=Pa(C);ve(X),n.set(X);try{let Y=(C.agents??[]).flatMap(Ne=>Ne.sessions??[]);localStorage.setItem(Tt.agentSessions,JSON.stringify(Y)),m=new Set(Y)}catch{}let de=e.sessions.list.getSnapshot().byId??{};for(let Y of v.keys())(n.getSnapshot().agentOf[Y]!==void 0||de[Y]===void 0)&&v.delete(Y);for(let[Y,Ne]of w)(de[Ne]!==void 0||n.getSnapshot().agentOf[Ne]!==Y)&&w.delete(Y);for(let Y of[...C.bots.map(jt),...C.rooms.map(Ne=>Ne.sessionId??Ne.id)])y.has(Y)||(y.add(Y),Promise.resolve(e.sessions.refreshProjections?.(Y)).catch(Lt("refresh projections")));return!0},K=()=>{};e.effect(()=>{let l=e.get("connection"),f=typeof l?.feed?.subscribe=="function"?l.feed:null,C=typeof l?.state?.getSnapshot=="function"?l.state:null,L=()=>C?.getSnapshot?.()==="disconnected",F=()=>f!==null&&C?.getSnapshot?.()==="connected",H=!1,X=!1,de=!1,Y,Ne=0,Ce=0,ye=()=>{clearTimeout(Y),Y=void 0,!H&&(Y=setTimeout(Fe,document.hidden?3e4:1e4))},Fe=async()=>{if(clearTimeout(Y),Y=void 0,X||H)return;X=!0,de=!1;let nt=!1;try{Ce=await q()?0:Ce+1,Ne=0,c.set(st=>st.bootFailed?{...st,bootFailed:!1}:st)}catch(st){nt=!0,H||(console.warn("[Godbot] state",st),st?.code==="HTTP_404"&&(Ne+=1,Ne>=10&&!n.getSnapshot().ready&&c.set(Nt=>Nt.bootFailed?Nt:{...Nt,bootFailed:!0})))}finally{X=!1}if(!H){if(de){Y=setTimeout(Fe,0);return}if(f){(L()||nt&&!n.getSnapshot().ready)&&ye();return}Y=setTimeout(Fe,Gl(document.hidden?1e4:1500,Ce))}},ut=(nt=!1)=>{!nt&&document.hidden||(Ce=0,X?de=!0:Fe())},wt=()=>{document.hidden||F()||ut(!1)},pt=F(),yt=f?.subscribe(["revision","live","hello"],(nt,st)=>{st==="hello"&&!pt&&(pt=!0,n.getSnapshot().ready||X)||ut(!0)}),lt=C?.subscribe?.(()=>{H||(L()?!X&&Y===void 0&&ye():(clearTimeout(Y),Y=void 0))});return K=()=>ut(!0),document.addEventListener("visibilitychange",wt),Fe(),()=>{H=!0,K=()=>{},clearTimeout(Y),yt?.(),lt?.(),document.removeEventListener("visibilitychange",wt)}},"godbot: roster poll");let ee=et({available:!1,phase:"idle"}),Oe=l=>{let f=ee.getSnapshot(),C=f.restart?.boot;if(C&&l.restart?.boot&&C!==l.restart.boot&&(f.canRestartDsh||f.restart.phase)){window.location.reload();return}ee.set(L=>({...l,phase:l.phase==="installed"&&fo(l.current,l.installed)?"updated":l.phase,app:L.app,ownApp:L.ownApp,restartError:L.restartError,restartSubmitting:L.restartSubmitting}))},Le=()=>{};e.effect(()=>{let l=e.get("connection"),f=typeof l?.feed?.subscribe=="function"?l.feed:null,C=typeof l?.state?.getSnapshot=="function"?l.state:null,L=()=>C?.getSnapshot?.()==="disconnected",F=()=>f!==null&&C?.getSnapshot?.()==="connected",H=new AbortController,X=!1,de=!1,Y,Ne=0,Ce=async()=>{if(clearTimeout(Y),Y=void 0,!H.signal.aborted){if(X){de=!0;return}X=!0,de=!1;try{let yt=AbortSignal.any([H.signal,AbortSignal.timeout(3e4)]),lt=await xe("update-check",{fresh:!1},yt,{quiet:!0}).catch(()=>null);lt&&(ye=Date.now()),!H.signal.aborted&&!de&&(lt?(Oe(lt),Ne=lt.restart?.phase==="restarting"?Ne||Date.now()+6e4:0):ee.getSnapshot().restart?.phase==="restarting"&&(Ne||=Date.now()+6e4,Date.now()>Ne&&!ee.getSnapshot().restartError&&ee.set(nt=>({...nt,restartError:N(nt.source==="archive"?"Godbot did not reconnect. Restart its service, then reload this page.":"DSH did not reconnect. Restart it from the terminal, then reload this page.")}))))}finally{if(X=!1,!H.signal.aborted)if(de)Y=setTimeout(Ce,0);else{let{phase:yt,checking:lt,dsh:nt,restart:st,canRestartDsh:Nt}=ee.getSnapshot(),en=lt||nt?.checking||yt==="installing"||yt==="downloading"||nt?.phase==="installing";if(f)st?.phase?Y=setTimeout(Ce,1e3):en?Y=setTimeout(Ce,5e3):L()&&(Y=setTimeout(Ce,document.hidden?6e4:3e4));else{let zd=st?.phase?1e3:document.hidden?6e4:Nt||en?2e3:15e3;Y=setTimeout(Ce,zd)}}}}},ye=0,Fe=()=>{document.hidden||!F()&&Date.now()-ye>6e4&&Ce()},ut=F(),wt=f?.subscribe(["update","hello","live"],(yt,lt)=>{if(lt==="hello"&&!ut){ut=!0;return}if(lt==="live"){let{canRestartDsh:nt,restart:st}=ee.getSnapshot();if(!nt||st?.phase)return}Ce()}),pt=C?.subscribe?.(()=>{if(!H.signal.aborted)if(L())!X&&Y===void 0&&(Y=setTimeout(Ce,document.hidden?6e4:3e4));else{let{phase:yt,checking:lt,dsh:nt,restart:st}=ee.getSnapshot(),Nt=lt||nt?.checking||yt==="installing"||yt==="downloading"||nt?.phase==="installing";!st?.phase&&!Nt&&(clearTimeout(Y),Y=void 0)}});return Le=Ce,document.addEventListener("visibilitychange",Fe),window.addEventListener("online",Fe),Ce(),()=>{H.abort(),clearTimeout(Y),Le=()=>{},wt?.(),pt?.(),document.removeEventListener("visibilitychange",Fe),window.removeEventListener("online",Fe)}},"godbot: update check");let j=window.dshDesktop?.protocolVersion===1?window.dshDesktop.updates??null:null;j?.status&&j.subscribe&&e.effect(()=>{let l=!1,f=L=>{!l&&L&&ee.set(F=>({...F,app:L}))};j.status().then(f,()=>{});let C=j.subscribe(f);return()=>{l=!0,C?.()}},"godbot: app update status");let oe=globalThis.godbotApp?.updates??null;oe?.state&&oe.subscribe&&e.effect(()=>{let l=!1,f=L=>{!l&&L&&ee.set(F=>({...F,ownApp:L}))};oe.state().then(f,()=>{});let C=oe.subscribe(f);return()=>{l=!0,C?.()}},"godbot: own app update state");let Te=(window.dshDesktop?.protocolVersion===1?window.dshDesktop.browser:an()?.browser)??null,$e=Te?Ml({bridge:Te,createSource:et}):null;$e&&e.effect(()=>{let l=null,f=()=>{let L=n.getSnapshot();if(!L.ready)return;let F=L.browser===!0;F&&!l&&(l=_l({browsers:$e,post:xe})),!F&&l&&(l(),l=null),$e.retain(L.bots.map(H=>H.id)),c.set(H=>H.details&&H.view==="browser"&&(!F||!L.byId[H.details])?{...H,view:"details"}:H)};f();let C=n.subscribe(f);return()=>{C(),l?.(),$e.dispose()}},"godbot: Bot browsers");let qt=oc(e.sessions);e.effect(()=>{let l=e.sessions.list.subscribe(()=>qt.prune(e.sessions.list.getSnapshot()));return()=>{l(),qt.dispose()}},"godbot: draft attachments"),e.effect(()=>()=>{Ba.clear()},"godbot: character markup"),e.effect(()=>Jl(),"godbot: motion rest");let Jn=()=>{let l=zt("","mentions"),f="",C=()=>{let H=n.getSnapshot().bots.map(X=>{let de=`.bt-bubble a[href="${Ka}${X.id}"]`,Y=/\s/.test(X.name)?"":`:is([class*="_userRow"],.bt-uhost) [data-ref-chip="file"][title="@${X.name.replace(/["\\]/g,"\\$&")}" i]`,Ne=rn(X),Ce=Y?`${de}::before,${Y}::before`:`${de}::before`,ye=Ne.image?`${Ce}{background:center/cover url("${Ne.image}");-webkit-mask:none;mask:none;border-radius:50%}`:`${Ce}{background:${La(Ne.color)};-webkit-mask-image:${oo(Ne.shape)};mask-image:${oo(Ne.shape)}}`,Fe=Y?`${Y}{color:inherit;font-weight:600}${Y}>svg{display:none}${Y}::before{content:"";display:inline-block;flex:none;width:16px;height:16px;margin-right:3px;vertical-align:-3px;-webkit-mask:${ao} center/contain no-repeat;mask:${ao} center/contain no-repeat}`:"";return`${de}{color:${Ra(Ne.color)}}${Fe}${ye}`}).join(`
`);H!==f&&(l.textContent=f=H)};C();let L=n.subscribe(C),F=ln.subscribe(C);return()=>{L(),F(),l.remove()}},Yn=()=>{let l=zt("","theme"),f="",C=null,L=null,F=Vi(document,()=>L===null?{}:Gi(document,L)),H=e.on("theme/change",()=>F.apply()),X=typeof MutationObserver=="function"?new MutationObserver(()=>F.apply()):null;X!==null&&(X.observe(document.body,{attributes:!0,attributeFilter:["style","data-ds-dark-theme"]}),X.observe(document.documentElement,{attributes:!0,attributeFilter:["style","class"]}),X.observe(document.head,{childList:!0,subtree:!0,characterData:!0}));let de=()=>{let Ce=n.getSnapshot(),ye=Ce.ready?Ce.prefs??{}:a,Fe=Tn(),ut=Fe[ye.theme]?ye.theme:"deepseek",wt=no(ye.accent)?ye.accent:void 0,pt=ye.motion==="quiet"||ye.motion==="lively"?ye.motion:"normal",yt=Wa(ye),lt=lo(ye),nt=Ga(ye),st=Va(ye);document.body.dataset.btMotion=pt,document.body.dataset.btLayout=yt,document.body.dataset.btEffects=lt,document.body.style.setProperty("--bt-msg-w",String(nt/100)),document.body.style.setProperty("--bt-flat-w",String(st/100));let Nt=`${ut}|${wt??""}|${pt}|${yt}|${lt}|${nt}|${st}|${ln.getSnapshot()}`;if(Nt===f)return;f=Nt,l.textContent=io(Fe[ut],wt),L=Fe[ut],F.apply();let en=C;if(C=e.theme.overrideTokens("dsh-godbot",Ua(Fe[ut])),typeof en=="function"&&en(),Ce.ready)try{localStorage.setItem(o,JSON.stringify({theme:ye.theme,accent:ye.accent,motion:ye.motion,layout:ye.layout,effects:ye.effects,width:ye.width,flatWidth:ye.flatWidth,thinking:ye.thinking,defaultBotModel:ye.defaultBotModel,enterToSend:ye.enterToSend}))}catch{}};de();let Y=n.subscribe(de),Ne=ln.subscribe(de);return()=>{Y(),Ne(),H(),X?.disconnect(),F.clear();try{typeof C=="function"&&C()}finally{delete document.body.dataset.btMotion,delete document.body.dataset.btLayout,delete document.body.dataset.btEffects,document.body.style.removeProperty("--bt-msg-w"),document.body.style.removeProperty("--bt-flat-w"),l.remove()}}};e.effect(()=>{let l={registerShape:Fa,registerTheme:qa,themes:()=>Object.keys(Tn()),shapes:()=>Object.keys(Oa)},f=Array.isArray(window.godbotQueue)?window.godbotQueue:[];window.godbot=l,window.godbotQueue={push:C=>{try{C(l)}catch(L){console.warn("[Godbot] registration",L),Aa("registration",L)}}};for(let C of f)window.godbotQueue.push(C);return()=>{window.godbot===l&&delete window.godbot,delete window.godbotQueue}},"godbot: registry"),e.inject(["shortcuts"],l=>{l.effect(()=>bs(l.shortcuts),"godbot: settings shortcut")});let Wt;e.inject(["sidebarRight"],l=>{Wt=f=>l.sidebarRight.openResource(`dsh-resource://changes-review/session/${encodeURIComponent(f.sessionId)}/${f.seq}/${f.turn}`),l.effect(()=>()=>{Wt=void 0},"godbot: change review opener")});let vt,Gt=0;e.effect(()=>()=>{Gt+=1,clearInterval(vt)},"godbot: change review timer");let hn=(l,f=60)=>{J.openSession(l.sessionId);let C=f,L=setInterval(()=>{if(M()===l.sessionId)try{Wt(l),clearInterval(L);return}catch{}(C-=1)<=0&&(clearInterval(L),J.notice(N("This window cannot open the change review")))},100);vt=L},dt=l=>l.then(async f=>(await q().catch(()=>{}),f)),z=l=>{let f=n.getSnapshot(),C=f.byId[l];if(C!==void 0)return jt(C);let L=f.roomsById[l];return L===void 0?l:L.sessionId??L.id},fe=l=>{let f=[...n.getSnapshot().agentsById[l]?.sessions??[]];for(let[C,L]of v)L===l&&!f.includes(C)&&f.push(C);return f},Je=(l,f)=>fe(l).sort((C,L)=>(f.byId[L]?.updatedAt??0)-(f.byId[C]?.updatedAt??0))[0],Ze=l=>{let f=n.getSnapshot();return f.byId[l]!==void 0?f.byId[l]:f.roomsById[l]!==void 0?f.roomsById[l]:Object.values(f.byId).find(C=>jt(C)===l)??Object.values(f.roomsById).find(C=>(C.sessionId??C.id)===l)},Qe=El(c,{onSlow:()=>{Promise.resolve(e.sessions.refresh?.()).catch(Lt("refresh sessions"))}});e.effect(()=>()=>Qe.end(),"Godbot opening timer");let St=l=>{let f=Ze(l);Qe.begin({target:l,id:f?.id??l,name:f?.name??""})},it=()=>{Qe.end()},ft=Wl({list:e.sessions.list,refresh:()=>Promise.resolve(e.sessions.refresh?.()).catch(Lt("refresh sessions")),open:l=>{t.active()&&($=l,e.uiWorkspace.openSession(l))},current:M,begin:St,done:it}),Ct=t.sessionSelection({current:M,waitMs:Po,onEmpty:l=>{if(!t.active())return;let f=n.getSnapshot(),C=l===void 0?void 0:Ze(l),L=C===void 0?void 0:f.byId[C.id];if(L!==void 0){J.landOn(L.id,{botId:L.id,sessionId:l}).catch(Lt("recover empty Bot view"));return}let F=C?.id??f.mainBotId;F&&J.landOn(F).catch(Lt("recover empty Bot view"))}});e.effect(()=>()=>Ct.dispose(),"Godbot session selection");let Xo=700,Td=3e3,Ed=15*6e4,Zt=new Map,Id=(l,f)=>{Zt.get(l)?.stop();let C=Date.now(),L=`new-session:${l}`;Qe.begin({target:L,id:l,name:n.getSnapshot().byId[l]?.name??"",note:"new-session"});let F=!1,H,X=()=>{},de=()=>{F||(F=!0,X(),clearTimeout(H),Zt.get(l)?.stop===de&&Zt.delete(l),c.getSnapshot().pendingOpen?.target===L&&Qe.end())},Y=()=>{if(F)return;let Ce=n.getSnapshot(),ye=Ce.byId[l],Fe=M(),ut=Fe!==void 0&&(Ce.byId[Fe]!==void 0?Ce.byId[Fe].id!==l:Ce.roomsById[Fe]!==void 0||Ce.agentOf[Fe]!==void 0);if(ye===void 0||ut)return de();let wt=jt(ye);if(wt!==f){de(),Fe!==wt&&J.openSession(l);return}let pt=Date.now()-C;(Ce.newSessions?.[l]!=="opening"&&pt>Td||pt>Ed)&&(de(),M()===void 0&&J.landOn(l).catch(Lt("recover Bot view")))},Ne=()=>{F||q().catch(()=>{}).finally(()=>{Y(),F||(H=setTimeout(Ne,Xo))})};return Zt.set(l,{stop:de}),X=n.subscribe(Y),H=setTimeout(Ne,Xo),{stop:de}},Zo=l=>{let f=c.getSnapshot();if(f.details===null)return!1;let C=g.getSnapshot();return dn({viewport:C.viewport,sidebarWidth:C.sidebarWidth,pref:b.getSnapshot(),drawer:f.leftDrawer,panel:{view:l??f.view,yielded:f.panelYield===!0}}).panel==="folded"},Qn=l=>l.panelYield===!0||Zo("browser"),ea=()=>{let l=n.getSnapshot();if(!t.active()||!l.ready||!l.mainBotId)return;let f=M(),C=t.home(l,f);C&&C!==f&&J.openSession(C),t.openInitialSettings(J)},ta=()=>{if(n.getSnapshot().ready)ea();else{let l=n.subscribe(()=>{n.getSnapshot().ready&&(l(),ea())})}},J={godbot:t,refreshRoster:()=>K(),async readModelList(l,f){if(l){let H=await xe("local-agent-models",{route:l,fresh:!0},void 0,{quiet:!0});if(!f())return;let X=n.getSnapshot().models.find(de=>de.provider===l)?.providerName??l;return K(),{models:H.map(de=>({...de,ref:`${l}/${de.id}`,provider:l,providerName:X,input:de.input??de.inputModalities}))}}let C=await xe("models",{includeModels:!0},void 0,{quiet:!0});if(!f())return;if(Array.isArray(C?.models))return K(),C;await q();let{models:L,defaultModel:F}=n.getSnapshot();return{models:L,defaultModel:F}},holdDraftAttachments:(l,f)=>qt.sync(l,f),...$a({call:xe,after:dt,partFor:z,roster:n,ui:c,live:pe,cards:De,heldCards:Ie,turnClock:Ve,panelFolded:Zo,locationRoute:t.locationRoute}),openPart:(l,f)=>{let C=n.getSnapshot().byId[l],L=(C===void 0?void 0:ur(C,f)?.head)??f;return Ct.open(L,ft,()=>dt(xe("bot-open-part",{botId:l,sessionId:L})))},forkPart:async(l,f,C)=>{let L=await dt(xe("bot-fork-part",{botId:l,sessionId:f,mode:C}));return L?.sessionId&&L.sourceSessionId===f&&z(l)===L.sessionId&&J.openSession(l),L},newPart:async l=>{let f=Id(l,z(l));try{let C=await dt(xe("bot-new-part",{botId:l}));return C!==!0&&f.stop(),C}catch(C){throw f.stop(),C}},openChanges:async l=>{if(l===null||typeof l!="object"||typeof l.sessionId!="string"||!Number.isInteger(l.seq)||!Number.isInteger(l.turn))return;let f=++Gt;clearInterval(vt);let C=!1;try{C=await xe("changes-check",{sessionId:l.sessionId,seq:l.seq})===!0}catch{C=!1}if(f!==Gt)return;if(!C){J.notice(N("These changes are no longer available"));return}let L=e.get("workspaceReview");if(L!==void 0){L.set(l);return}if(Wt===void 0){J.notice(N("This window cannot open the change review"));return}hn(l)},learningAnswer:(l,f)=>dt(xe("learning-answer",{id:l,approve:f})),isAgentSession:l=>E(l),openSession:l=>{if(c.getSnapshot().workBoard&&J.closeWorkBoard({fromHistory:!!t.locationRoute}),t.locationRoute&&J.closeSettings({fromHistory:!0}),E(l))return J.openAgentSession(l);c.set(f=>f.newChat||f.exchange||f.menu||f.palette||f.groupSearch?{...f,newChat:null,exchange:null,menu:null,palette:null,groupSearch:null}:f),G(!1),Ct.open(z(l),ft)},openWorkSession:l=>{if(J.closeWorkBoard({fromHistory:!!t.locationRoute}),l.roomId&&l.botId&&l.sessionId&&Number.isSafeInteger(l.turnId)){J.openSession(l.roomId),J.showMemberWork(l.roomId,l.botId,{sessionId:l.sessionId,turn:l.turnId});return}if(l.botId&&l.sessionId)return J.openPart(l.botId,l.sessionId);let f=l.sessionId??z(l.roomId);G(!1),Ct.open(f,ft)},openAgentSession:l=>{c.set(f=>({...f,newChat:null,exchange:null,menu:null,palette:null,groupSearch:null,details:null,view:"details",renaming:!1,tab:null})),G(!0),Ct.open(l,ft)},addAgent:async()=>{let l=await dt(xe("add-agent"));return l?.sessions?.[0]!==void 0&&J.openAgentSession(l.sessions[0]),l},openAgent:l=>{if(n.getSnapshot().agentsById[l]===void 0)return;let C=e.sessions.list.getSnapshot(),L=Je(l,C);if(L===void 0)return J.newAgentSession(l);J.openAgentSession(L)},newAgentSession:async l=>{if(n.getSnapshot().agentsById[l]!==void 0)return Ql(x,l,async()=>{let C=e.sessions.list.getSnapshot(),L=Je(l,C),F=w.get(l);F!==void 0&&C.byId[F]!==void 0&&w.delete(l);let H=Yl(C,L,F);if(H!==void 0)return J.openAgentSession(H),H;let{sessionId:X}=await dt(xe("agent-session",{agentId:l,workspaceId:I(L)}));return e.sessions.list.getSnapshot().byId[X]===void 0&&w.set(l,X),J.openAgentSession(X),X})},archiveAgentSession:async(l,f)=>{await dt(xe("agent-archive",{agentId:l,sessionId:f}));let C=e.sessions.list.getSnapshot();if(Object.values(C.byId??{}).find(H=>(H?.retainedBy?.mainView??0)>0)?.id!==f)return;(n.getSnapshot().agentsById[l]?.sessions??[]).length>0?J.openAgent(l):n.getSnapshot().mainBotId&&J.openSession(n.getSnapshot().mainBotId)},renameAgentSession:(l,f,C)=>dt(xe("agent-rename",{agentId:l,sessionId:f,title:C})),beginAgentRename:l=>c.set(f=>({...f,renameAgent:l})),endAgentRename:()=>c.set(l=>l.renameAgent?{...l,renameAgent:null}:l),removeAgent:async l=>{let f=fe(l),C=await dt(xe("remove-agent",{agentId:l})),L=e.sessions.list.getSnapshot(),F=Object.values(L.byId??{}).find(H=>(H?.retainedBy?.mainView??0)>0)?.id;return F!==void 0&&f.includes(F)&&n.getSnapshot().mainBotId&&J.openSession(n.getSnapshot().mainBotId),C},landOn:async(l,f,C)=>{if(Zt.size>0)return;let L=()=>C===void 0||C===ms(e.sessions.list.getSnapshot());if(L())return Ct.recover(()=>{if(!t.active()||!L())return;let F=f?n.getSnapshot().byId[f.botId]:void 0;G(!1),ft(F&&jt(F)!==f.sessionId?jt(F):z(l))},f?()=>q().catch(()=>{}):void 0)},selectPanel:l=>{e.layout.selectPanel(l)},toggleSidebar:()=>{e.layout.toggleSidebar()},setSidebarPref:l=>{let f=l==="rail"||l==="hidden"?l:"open";p={...p,pref:f,...f==="hidden"?{}:{shown:f}},co(p),b.set(f)},toggleLeftHidden:()=>{c.set(l=>l.leftDrawer||l.panelYield?{...l,leftDrawer:!1,panelYield:!1}:l),J.setSidebarPref(ar(b.getSnapshot(),p.shown))},setSidebarWidth:l=>{p={...p,width:l},co(p),g.set(f=>f.sidebarWidth===l?f:{...f,sidebarWidth:l})},setLeftDrawer:l=>c.set(f=>f.leftDrawer===l?f:{...f,leftDrawer:l}),setPanelYield:l=>c.set(f=>f.panelYield===l?f:{...f,panelYield:l}),surfaceMode:()=>h.getSnapshot().mode,setSurface:l=>{if(l==="agent")return t.back();l==="bot"&&ta()},markUnread:l=>T(l,!0),beginVisit:l=>{let f=n.getSnapshot().byId[l]??n.getSnapshot().roomsById[l],C=d[te(l)]??(f?.createdBy&&Number.isFinite(f.createdAt)?f.createdAt:null);c.set(L=>({...L,visits:{...L.visits,[l]:{seen:C,entered:Date.now()}}}))},endVisit:l=>{Z([l]),c.set(f=>{if(!(l in(f.visits??{})))return f;let C={...f.visits};return delete C[l],{...f,visits:C}})},toggleReaction:(l,f,C)=>{let L=s.update(F=>mi(F,l,f,C),c.getSnapshot().reactions);c.set(F=>({...F,reactions:L}))},clearUnread:l=>T(l,!1)};$e&&Object.assign(J,{openBrowser:l=>{let f=n.getSnapshot().byId[l];f&&($e.ensureTabs(f.id),$e.tabs.getSnapshot()[f.id]?.active==null&&$e.openTab(f.id),c.set(C=>({...C,details:l,view:"browser",renaming:!1,tab:null,panelYield:Qn(C)})))},browserNewTab:l=>{let f=n.getSnapshot().byId[l];if(!f)return null;$e.ensureTabs(f.id);let C=$e.openTab(f.id);return c.set(L=>({...L,details:l,view:"browser",renaming:!1,tab:null,panelYield:Qn(L)})),C},browserPick:(l,f)=>{let C=n.getSnapshot().byId[l];C&&($e.activate(C.id,f),c.set(L=>({...L,details:l,view:"browser",panelYield:Qn(L)})))},browserEnsure:l=>$e.ensureTabs(l),browserCloseTab:(l,f)=>$e.closeTab(l,f),browserActivate:(l,f)=>$e.activate(l,f),browserShow:(l,f)=>$e.show(l,f),browserNavigate:(l,f)=>$e.navigate(l,f),browserCommand:(l,f)=>$e.command(l,f),browserFocus:l=>$e.focus(l),browserTakeover:Te.views?async l=>{let f=await xe("browser-takeover",{botId:l});return await Te.views.hold(l,!0),f}:void 0,browserStop:Te.views?async l=>{let f=await xe("browser-stop",{botId:l});return await Te.views.hold(l,!0),f}:void 0,browserGiveBack:Te.views?async(l,f={})=>{let C=await xe("browser-give-back",{botId:l,...f});return await Te.views.hold(l,!1),C}:void 0,browserImport:typeof Te.importSources=="function"?{sources:()=>Te.importSources(),pick:()=>Te.importPick(),live:(l,f)=>Te.importLive(l,f),apply:(l,f)=>Te.importApply(`bot:${l}`,f),cancel:l=>Te.importCancel(l)}:null}),J.signInEntry=()=>e.slots.entries?.("settings.models.sign-in")?.[0]??null,J.canSignIn=()=>!!J.signInEntry(),J.signIn=()=>c.set(l=>({...l,signIn:(l.signIn??0)+1})),J.closeSignIn=()=>c.set(l=>({...l,signIn:null})),J.accountT=()=>e.get("locale").bind("settings.account"),J.hasPlugins=()=>e.get("pluginNavigation")!==void 0,J.openPlugins=()=>e.get("pluginNavigation")?.openList(),J.speech=()=>e.get("remote.speech")??void 0,J.openHarnessOnboarding=l=>S?.openOnboarding(l),J.voiceSetup=l=>{let f=e.get("pluginNavigation");if(f!==void 0)return{navigate:()=>f.openBundle(sl)};let C=e.get("remote.speech");return C===void 0||l===void 0?null:{prepare:()=>ll(C,l)}},J.closingReply=(l,f)=>{try{let C=e.sessions.binding(l);return C===void 0?null:pl(e.uiConversation.binding(C).target("chat").getSnapshot(),f)}catch{return null}},J.seatAccount=l=>c.set(f=>f.accountSeated===l?f:{...f,accountSeated:l}),J.installUpdate=async()=>{let l=await xe("update-install");ee.set(f=>({...f,...l})),Le()},J.installDshUpdate=async()=>{let l=await xe("dsh-update-install");ee.set(f=>({...f,dsh:l})),Le()};let na=async(l,f)=>{if(!ee.getSnapshot().restartSubmitting){ee.set(C=>({...C,restartSubmitting:!0,restartError:void 0}));try{let C=await xe(l,f);ee.set(L=>({...L,restart:C}))}catch(C){ee.set(L=>({...L,restartError:C.message}))}finally{ee.set(C=>({...C,restartSubmitting:!1})),Le()}}};J.restartDsh=(l="when-idle",f=!1)=>na("update-restart",f?{mode:l,interrupt:f}:{mode:l}),J.cancelDshRestart=()=>na("update-restart-cancel"),J.openAppUpdates=async l=>{let f=await j?.status?.();f&&ee.set(C=>({...C,app:f})),fo(f?.version,l)&&await j.open()},J.exportMigrationReadings=()=>xe("migration-readings"),J.migrationPreviewStatus=l=>xe("migration-preview-status",void 0,l,{quiet:!0}),J.startMigrationPreview=()=>xe("migration-preview-start"),J.stopMigrationPreview=()=>xe("migration-preview-stop"),J.setUpdateMode=async l=>{let f=await xe("update-settings",{mode:l});ee.set(C=>({...C,...f})),Le()},J.checkUpdate=async()=>{let l=await xe("update-check",{fresh:!0});Oe(l),Le()},J.checkOwnApp=async()=>{await oe?.check?.()},J.installOwnApp=async()=>{await oe?.install?.()},J.openOwnApp=async()=>{await oe?.open?.()};let Ad=$e?.pages??et({}),Rd=$e?.tabs??et({}),Ld=$e?.holds??et({}),At=an();typeof At?.computer=="function"&&e.effect(()=>{let l=C=>n.getSnapshot().byId[C]?.name??"a Bot",f=()=>{let C=Pe.getSnapshot(),L=X=>l(X),F=X=>rn(n.getSnapshot().byId[X]),H=(C.leases??[]).map(X=>({botId:X.botId,name:L(X.botId),app:X.kind==="foreground"?N("In the foreground"):X.appName,label:X.kind==="foreground"?N("{name} \xB7 foreground",{name:L(X.botId)}):`${L(X.botId)} \xB7 ${X.appName}`,color:F(X.botId).color,avatar:F(X.botId).image}));for(let[X,de]of Object.entries(C.bots??{}))de.waitingFor==="user-idle"&&H.push({botId:X,waiting:!0,name:L(X),app:N("waits for the computer"),label:N("{name} waits for the computer",{name:L(X)}),color:F(X).color,avatar:F(X).image});At.computer({rows:H,labels:{stop:N("Stop"),stopAll:N("Stop all"),letGo:N("Let it continue")}})};return f(),Pe.subscribe(f)},"godbot: computer indicator"),typeof At?.computerCursor=="function"&&e.effect(()=>{let l=!1,f=L=>new Promise(F=>setTimeout(F,L));return(async()=>{let L=0;for(;!l;){if(n.getSnapshot().computer?.enabled!==!0){await f(2e3);continue}try{let F=await xe("computer-cursor-wait",{after:L});for(let H of F?.events??[])Number.isFinite(H.seq)&&H.seq>L&&(L=H.seq),!(Number.isFinite(H.t)&&Number.isFinite(F?.now)&&F.now-H.t>3e3)&&At.computerCursor({...H,color:rn(n.getSnapshot().byId[H.botId]).color,avatar:rn(n.getSnapshot().byId[H.botId]).image})}catch{await f(2e3)}}})(),()=>{l=!0}},"godbot: computer cursor"),typeof At?.idleSeconds=="function"&&e.effect(()=>{let f=setInterval(()=>{let C=n.getSnapshot();C.computer?.enabled===!0&&Vl(Pe.getSnapshot(),C.computer)&&Promise.resolve(At.idleSeconds()).then(L=>{Number.isFinite(L)&&xe("computer-user-active",{idleSeconds:L}).catch(()=>{})}).catch(()=>{})},2e3);return()=>{clearInterval(f)}},"godbot: computer user active"),typeof At?.onComputerAction=="function"&&At.onComputerAction(({kind:l,botId:f})=>{l==="stop"?J.computerStop(f):l==="stopall"?J.computerStop(null,!0):l==="letgo"&&J.computerAllowForeground(f)});let we=()=>({actions:J,hooks:{roster:n,ui:c,activity:re,work:ie,memoryNews:Se,registry:ln,turnClock:Ve,live:pe,computer:Pe,cards:De,heldCards:Ie,browserPages:Ad,browserTabs:Rd,browserHolds:Ld,surface:h,update:ee,frame:g,sidebarPref:b,settingsShellHeld:u}}),Od=typeof e.uiConversation.userText?.register=="function";e.effect(()=>xi(e,{roster:n,actions:J}),"godbot: bot command actions"),e.effect(()=>{let l=Et(rl,"settings-shell");return S=al(e,{face:we,actions:J,ui:c,held:u}),()=>{S?.dispose(),S=null,l()}},"godbot: settings shell");let Bd=l=>({...we(),updateQueue:async(f,C)=>await e.sessions.binding(l)?.session?.updateQueue(f,C)??{ok:!1},loadImage:f=>e.uiConversation.imageUrl(l,f)});e.effect(()=>ql({work:ie,roster:n,shownSession:()=>Object.values(e.sessions.list.getSnapshot().byId??{}).find(l=>(l?.retainedBy?.mainView??0)>0)?.id,openSession:l=>J.openSession(l)}),"godbot: approval notifications");let Xn=l=>{let f=e.sessions.binding(l);if(f===void 0)throw new Error(`godbot: unknown session "${l}"`);let C=e.uiConversation.binding(f).target("chat");return{...we(),fileMentions:vl(e,l),keyedHooks:{turnSteps:L=>{let F=C.getSnapshot();if(F===void 0)throw new Error("godbot: Chat target is unavailable");return F.nodes.turnDataSource(Number(L),"assistant-step")},turnUsers:L=>C.getSnapshot().nodes.turnDataSource(Number(L),"user"),turnSteering:L=>C.getSnapshot().nodes.turnDataSource(Number(L),"steering"),turnTriggers:L=>C.getSnapshot().nodes.turnDataSource(Number(L),"turn-trigger"),turnTools:L=>C.getSnapshot().nodes.turnDataSource(Number(L),"tool-call"),turnContext:L=>{let F=C.getSnapshot();if(F===void 0)throw new Error("godbot: Chat target is unavailable");return F.nodes.turnDataSource(Number(L),"context")}}}};J.turnFacts=l=>{try{let f=e.sessions.binding(l);if(f===void 0)return{turns:void 0,openTurn:void 0};let C=e.uiConversation.binding(f);return{turns:C.target("chat").getSnapshot()?.timeline?.turns,openTurn:C.openTurn.getSnapshot()}}catch{return{turns:void 0,openTurn:void 0}}},J.watchTurns=(l,f)=>{try{let C=e.sessions.binding(l);if(C===void 0)return()=>{};let L=e.uiConversation.binding(C),F=L.target("chat").subscribe(f),H=L.openTurn.subscribe(f);return()=>{F(),H()}}catch{return()=>{}}},J.steerQueued=async l=>{let f=e.sessions.binding(l)?.session;f!==void 0&&await Fs(f)==="failed"&&J.reportError(new Error(N("Couldn\u2019t steer the queued messages. Try again.")),"steer-queue")},J.canOpenTerminal=()=>e.get("sidebarRight")!==void 0&&e.get("sidebarRightTabs")?.get("terminal")!==void 0,J.newTerminal=()=>{J.closePanel();try{e.get("sidebarRight")?.openTab("terminal")}catch(l){J.reportError(l,"right-sidebar")}},J.canOpenFiles=()=>e.get("sidebarRight")!==void 0&&e.get("sidebarRightTabs")?.get("files")!==void 0,J.openFiles=()=>{J.closePanel();try{e.get("sidebarRight")?.openTab("files")}catch(l){J.reportError(l,"right-sidebar")}},e.effect(()=>{let l=e.get("sidebarRight");if(!l)return;let f=_n(document),C=Ul(Y=>setTimeout(Y,400)),L=()=>{try{l.isExpanded()&&l.toggleExpanded()}catch(Y){J.reportError(Y,"right-sidebar")}},F=new MutationObserver(()=>{let Y=_n(document),Ne=Y&&!f;f=Y;let Ce=Ne?$l(c.getSnapshot().details!==null,C.pending):null;Ce==="close-drawer"?J.closePanel():Ce==="collapse-column"&&L()});F.observe(document.documentElement,{subtree:!0,attributes:!0,attributeFilter:jl});let H=l.mounted.subscribe(()=>C.moved()),X=c.getSnapshot().details!==null,de=c.subscribe(()=>{let Y=c.getSnapshot().details!==null;Y&&!X&&zl(_n(document))==="collapse-column"&&L(),X=Y});return()=>{F.disconnect(),H(),de()}},"godbot: one right panel");let Ue=-100,be=(l,f,C)=>e.slots.inject(l,()=>e.slots.register({name:l,...f,...f.priority===void 0?{}:{priority:Qt(e.slots.entries(l),f)}},C)),Pd=()=>e.slots.inject("conversation.session.header",()=>ml(e.slots,we,zs,Ue)),vn=null,Dd=()=>{let l=e.inject(["inputTriggers"],f=>{f.effect(()=>{let C=f.inputTriggers,L=X=>{let de=e.sessions.binding(X);return de===void 0?void 0:C.sessionOf(de.ctx)},F=X=>L(X)?.launcher.getSnapshot()===wo,H=[...Ks({roster:n,sessions:e.sessions,launched:F,iconFor:Vs(n)}).map(X=>C.registerSource(X)),t.installSlash(C,n,J,L),C.registerSource(Js({roster:n,actions:J}))];return vn={controllerOf:L},()=>{vn=null;for(let X of H)X()}},"godbot: @ menu")});return()=>l.dispose()};J.canReferenceChat=()=>vn!==null,J.referenceChat=(l,f)=>{let C=vn?.controllerOf(l);C===void 0||f===void 0||C.toggleSource(wo,{trigger:"@",query:"",quoted:!1,position:"inline",span:f})};let Md=()=>{let l=c.getSnapshot().details,f=()=>{let L=c.getSnapshot(),F=g.getSnapshot(),H=L.details!==null&&l===null;l=L.details;let X=dn({viewport:F.viewport,sidebarWidth:F.sidebarWidth,pref:b.getSnapshot(),drawer:L.leftDrawer===!0,panel:L.details===null?null:{view:L.view,yielded:!1}});L.details===null?L.panelYield&&J.setPanelYield(!1):!L.panelYield&&H&&X.panel==="folded"?J.setPanelYield(!0):L.panelYield&&X.panel==="shown"&&J.setPanelYield(!1),L.leftDrawer===!0&&X.left!=="drawer"&&J.setLeftDrawer(!1)},C=[c.subscribe(f),g.subscribe(f),b.subscribe(f)];return()=>{for(let L of C)L()}},Zn=0;J.holdSettingsLook=()=>{if(Zn>0)return()=>{};let l=()=>{let X=n.getSnapshot();document.body.dataset.btEffects=lo(X.ready?X.prefs??{}:a)};l();let f=n.getSnapshot(),C=f.ready?f.prefs??{}:a,L=Tn(),F=L[C.theme]??L.deepseek,H=[n.subscribe(l),...Do.map(([X,de])=>Et(uo(X),`settings-${de}`)),Et(uo(io(F,no(C.accent)?C.accent:void 0)),"settings-theme")];return()=>{delete document.body.dataset.btEffects;for(let X of H)X()}};let _d=()=>[()=>(Zn+=1,()=>{Zn-=1}),...Do.map(([l,f])=>()=>Et(l,f)),()=>us(g),()=>Md(),()=>Yn(),()=>be("sidebar.workspaces",{priority:Ue,inject:we},ho),()=>be("sidebar.brand.mark",{priority:Ue},ws),()=>be("sidebar.brand.name",{priority:Ue},ys),()=>be("sidebar.footer.action",{id:"bot-account",order:-200,inject:we},fs),()=>be("settings.trigger",{priority:Ue},ps),()=>be("settings.launcher",{priority:Ue,inject:we},gs),()=>be("shell.overlay",{id:"bot-computer",order:40,inject:we},kr),()=>be("shell.overlay",{id:"bot",order:50,inject:we},Ol),()=>be("shell.overlay",{id:"bot-signin",order:55,inject:we},Pr),()=>be("shell.overlay",{id:"bot-toast",order:60,inject:we},ls)],jd=()=>[...rc.map(([l,f])=>()=>Et(l,f)),Sa,()=>Jn(),()=>Dd(),Pd,()=>be("conversation.chat.text-interaction",{key:"quote",priority:Ue,locale:"messageQuotes",inject:we},Zl),()=>be("conversation.chat.node",{key:"assistant-step",priority:Ue,locale:"chat",inject:Xn},Zr),()=>be("conversation.chat.node",{key:"turn-trigger",priority:Ue,locale:"chat",inject:we},es),()=>be("conversation.chat.node",{key:"tool-call",priority:Ue,locale:"chat",inject:Xn},as),()=>be("conversation.chat.node",{key:"turn-process",priority:Ue,locale:"chat",inject:Xn},ts),()=>be("conversation.chat.node",{key:"turn-error",priority:Ue,locale:"chat",inject:we},Qs),()=>be("conversation.chat.turnTail",{id:"bot-turn-separators",order:1e3,inject:we},os),()=>be("conversation.chat.turnTail",{id:"bot-btw",order:800,priority:Ue,inject:we},Hr),()=>be("conversation.chat.turnTail",{id:"bot-learning",order:850,priority:Ue,inject:we},vi),()=>e.slots.inject("deliverables.file.actions",()=>e.slots.register({name:"deliverables.file.actions",id:"bot-file-save",locale:"chat"},hl)),()=>be("conversation.chat.node",{key:"question-reply",priority:Ue,locale:"chat"},Tr),()=>be("conversation.chat.node",{key:"compaction",priority:Ue,locale:"chat"},gr),()=>be("conversation.chat.node",{key:"context",priority:Ue,locale:"chat",inject:we},ns),...Kr(Od)?[()=>Jr(e.slots,()=>{let l=["user","steering"].map(f=>be("conversation.chat.node",{key:f,priority:Ue,locale:"chat",inject:we},Qr));return()=>{for(let f of l)f()}})]:[],...typeof e.uiConversation.userText?.register=="function"?[()=>Fl(e.uiConversation.userText,n),()=>be("conversation.user.text.node",{key:jn,inject:we},Yr)]:[],()=>be("conversation.input.permission",{priority:Ue},Kt),()=>be("conversation.input.plan",{priority:Ue},Kt),()=>be("conversation.input.model",{priority:Ue},Kt),()=>be("conversation.composer.dock",{id:"activity",order:0,priority:Ue},Kt),()=>be("conversation.composer.dock",{id:"usage",order:1,priority:Ue},Kt),()=>be("conversation.composer.dock",{id:"btw",order:2,priority:Ue,inject:we},Vr),()=>be("conversation.input.left",{id:"bot-paste",order:-110,inject:we},xl),()=>be("conversation.input.left",{id:"bot-plus",order:-100,inject:we},Hs),()=>be("conversation.input.left",{id:"bot-goal",order:-95,inject:we},Us),()=>be("conversation.input.right",{id:"bot-voice",order:100,inject:we},Gs),()=>be("conversation.composer",{priority:Ue,select:l=>l.pendingInteraction?.kind==="question"?l.pendingInteraction:null},fr),()=>be("conversation.input.dock",{id:"bot-paste",order:-130,inject:we},yl),()=>be("conversation.input.dock",{id:"bot-members",order:-120,inject:we},ri),()=>be("conversation.input.dock",{id:"bot-model",order:-110,inject:we},Br),()=>be("conversation.input.dock",{id:"bot-question",order:-100,inject:we},hr),()=>be("conversation.input.dock",{id:"bot-inbox-block",order:-99,inject:we},Ni),()=>be("conversation.input.dock",{id:"bot-view",order:-95,inject:we},Cr),()=>be("conversation.input.dock",{id:"bot-secret",order:-90,inject:we},Ir),()=>be("conversation.input.dock",{id:"bot-connector",order:-89,inject:we},qr),()=>be("conversation.input.dock",{id:"bot-mail",order:-88,inject:we},Wr),()=>be("conversation.input.dock",{id:"bot-handoff",order:-85,inject:we},vr),()=>be("conversation.input.dock",{id:"bot-computer-handoff",order:-84,inject:we},xr),()=>be("conversation.input.dock",{id:"bot-computer-app",order:-83,inject:we},yr),()=>be("conversation.input.dock",{id:"bot-learning",order:850,priority:Ue,inject:we},wi),()=>be("conversation.input.dock",{id:"queue",order:20,priority:Ue,inject:Bd},ki)];e.effect(()=>Et(lr+vs,"return"),"godbot: return styles"),e.effect(()=>Et(Sr,"computer"),"godbot: computer styles"),be("sidebar.footer.action",{id:"bot-return",order:-300,inject:we},hs),e.effect(()=>{let l,f=()=>{let F=e.sessions.list.getSnapshot(),H=Object.values(F.byId??{}).find(pt=>(pt?.retainedBy?.mainView??0)>0)?.id,X=E(H);if(G(X),X&&V(),Ct.observe(H),H===l)return;let de=l;l=H,n.getSnapshot().exchangeTurns[H]?.length&&q().catch(Lt("refresh conversation visibility"));let Y=$!==null&&H===$;if(H!==void 0&&($=null),Y||H===void 0||h.getSnapshot().mode!=="bot")return;let Ne=de!==void 0?R(de):void 0;if(Ne===void 0)return;let Ce=n.getSnapshot();if(Ce.byId[H]!==void 0||Ce.roomsById[H]!==void 0||R(H)!==void 0)return;let ye=F.byId[H];if(ye?.origin==="subagent")return;let Fe=ye?.parentId??ye?.parentSessionId,ut=Fe!==void 0&&R(Fe)===Ne;if(ye?.blank!==!0&&!ut)return;v.set(H,Ne),G(!0),xe("agent-adopt",{agentId:Ne,sessionId:H}).then(()=>q()).catch(pt=>{v.delete(H),console.warn("[Godbot] agent-adopt",pt),f(),J.reportError(pt,"agent-adopt")});let wt=I(H);F.byId[de]?.blank===!0&&wt!==void 0&&I(de)!==wt&&xe("agent-archive",{agentId:Ne,sessionId:de}).then(()=>q()).catch(()=>{})},C=e.sessions.list.subscribe(f),L=n.subscribe(f);return f(),()=>{C(),L()}},"godbot: agent surface"),e.effect(()=>{let l=Ki({shell:_d,conversation:jd},{onError:(X,de)=>J.reportError(new Error(N("Bot mode could not be set up here: {error}",{error:de?.message??String(de)})),"surface")}),f=0,C=0,L=()=>{if(!Eo(h.getSnapshot()).shell)return;let X=!1,de=!0;try{X=e.slots.entries("sidebar.workspaces").some(Y=>Y.component===ho),de=e.slots.spec?.("sidebar.workspaces")!==void 0}catch{de=!1}if(!X){if(!de){C<20&&(C+=1,f=setTimeout(L,250));return}C>=3||(C+=1,console.warn("[Godbot] sidebar entry missing after shell mount; remounting"),l.remount("shell"),f=setTimeout(L,250))}},F=()=>{l.reconcile(Eo(h.getSnapshot())),clearTimeout(f),C=0,f=setTimeout(L,250)};F(),h.getSnapshot().mode==="bot"&&ta();let H=h.subscribe(F);return()=>{H(),clearTimeout(f),l.dispose()}},"godbot: surface")}var op=new Set(["usage","stats","cost","context","config"]);function Mo(e){if(typeof e!="string")return;let t=e.trim().replace(/^\//u,"");return op.has(t)?t:void 0}function zn(e,t){return(e==="claude"||e==="local-claude-code")&&!!Mo(t)}var ap=new Map([["local-claude-code","claude"],["local-codex-cli","codex"],["local-antigravity","antigravity"],["local-opencode","opencode"]]);function lc(e,t,o,a){if(typeof e!="string")return;let n=/^\/([\w-]+)$/u.exec(e.trim())?.[1];if(!n)return;let r=/^godbot-slash:([^:]+):/u.exec(t?.rpcId??"")?.[1];if(r&&o&&r!==o)return;let s=ap.get(r??o??a);if(s&&zn(s,n))return{agent:s,command:n}}function rp(e){return(e?.model??e?.appliedModel)?.split("/")[0]}function cc(e,t,o,a,n){if(!e||t.status!=="settled")return;let r=t.finalNode?.seq,s;for(let c of[o,a,n])for(let p of c)p.kind==="context"&&p.source?.kind!=="bot"&&p.source?.kind!=="schedule"||p.seq<r&&(!s||p.seq>s.seq)&&(s=p);if(s?.source?.kind!=="user"||s.content?.length!==1||s.content[0].type!=="text")return;let i=t.finalNode?.requestConfig?.provider??t.finalNode?.providerMetadata?.provider,d=lc(s.content[0].text,s.source,i,rp(e));return d&&{...d,seq:r,messageId:t.finalNode?.messageId}}function dc(e,t){if(!t)return e;let o,a,n;return e.map(r=>{if(r.kind==="user")a=r.turn,o=!r.images&&!r.via&&lc(r.text,void 0,"local-claude-code"),n=void 0;else if(r.kind==="bot"&&o&&Number.isInteger(a)&&r.turn===a){if(((o.command==="context"?/^## Context Usage\s/u.test(r.text)&&/\*\*Model:\*\*\s+claude-/u.test(r.text):/^You are currently using your subscription to power your Claude Code usage\b/iu.test(r.text))||o.command==="config"&&/^Usage: \/config key=value/mu.test(r.text))&&(n={...o,seq:r.seq,partId:r.sessionId}),n&&Number.isInteger(r.seq)&&r.seq===n.seq)return{...r,nativeReport:n}}else r.kind!=="bot"&&(o=void 0);return r})}function uc(e,t,o){if(!Number.isInteger(t)||!Array.isArray(e))return;let a=e.findLast(r=>r.type==="event"&&r.event.seq===t);if(a?.event.type!=="assistant/message")return;let n=a.event.data?.message;return o&&n?.id!==o||n?.source?.provider!=="local-claude-code"?null:n.source.replayState?.response?.godbotClaudeSessionUsage}var at=_e(qe(),1);var $n=String.raw`\d+(?:\.\d+)?`,fc=String.raw`Current\s+(?:session|week|day|month|hour)(?:\s*\([^()\n]{1,100}\))?`,sp=new RegExp(String.raw`\b(?=${fc}\s*:?\s*${$n}%\s+used\b)`,"giu"),pc=new RegExp(String.raw`^(${fc})\s*:?\s*(${$n})%\s+used\b(.*)$`,"iu"),_o=/^what['’]s contributing to your usage\?/iu,hc=String.raw`Last\s+\d+\s*(?:hours?|days?|weeks?|months?|[hdwm])\b`,ip=new RegExp(String.raw`\b(?=${hc}\s*[·:])`,"giu"),lp=new RegExp(String.raw`^(${hc})(?:\s*[·:]\s*(.*))?$`,"iu"),cp=new RegExp(String.raw`(?:^|\s)(${$n})%\s+(?=[\p{L}/])`,"gu"),vc=new RegExp(String.raw`^(.+?)\s+(${$n})%$`,"u"),bc=/^You are currently using (?:your subscription|an? API key|API credits)\b/iu,dp={skills:"Skills",subagents:"Subagents",plugins:"Plugins",sessions:"Sessions"};function gc(e,t,o,a=!1){let n=[...e.matchAll(cp)];if(a||n.splice(1),!n.length){o.push(e);return}let r=e.slice(0,n[0].index).trim();r&&o.push(r);for(let s=0;s<n.length;s++){let i=n[s],d=e.slice(i.index+i[0].length,n[s+1]?.index).trim(),[c,...p]=d.split(/\s+·\s+/u);t.recommendations.push({percent:Number(i[1]),label:c,detail:p.join(" \xB7 ")})}}function mc(e,t,o){for(let a of e.split(/(?<=%)\s*,\s*/u).map(n=>n.trim()).filter(Boolean)){let n=vc.exec(a);n?t.items.push({label:n[1],percent:Number(n[2])}):/^\+\d+\s+more\b/iu.test(a)?t.more=a:o.push(a)}}function wc(e){if(typeof e!="string"||!e.trim())return null;let o=e.trim().replace(/^<local-command-stdout>([\s\S]*)<\/local-command-stdout>$/u,"$1").replace(/\x1b\[[0-9;]*m/gu,"").trim().replace(sp,`
`).replace(ip,`
`).replace(/\b(?=What['’]s contributing to your usage\?|Approximate\s*·|Top (?:skills|subagents|plugins|sessions):)/giu,`
`).split(/\r?\n/u).map(s=>s.trim()).filter(Boolean);if(!o.length||!(bc.test(o[0])||pc.test(o[0])||_o.test(o[0])))return null;let a={raw:e,headline:"",quota:[],notes:[],periods:[],unparsed:[]},n,r;for(let s of o){let i=pc.exec(s),d=lp.exec(s),c=/^Top (skills|subagents|plugins|sessions):\s*(.*)$/iu.exec(s);if(i&&!n){let p=i[3].replace(/^\s*[·,;—-]?\s*/u,""),b=/^resets\b/iu.test(p)?p.replace(/^resets/iu,"Resets"):"";a.quota.push({label:i[1],percent:Number(i[2]),reset:b}),p&&!b&&a.unparsed.push(p)}else if(bc.test(s)&&!n&&!a.headline)a.headline=s;else if(_o.test(s)){let p=s.replace(_o,"").trim();p&&a.notes.push(p)}else if(/^Approximate\b/iu.test(s)&&!n)a.notes.push(s);else if(d){let p=d[2]??"",b=p.search(/(?:^|\s)\d+(?:\.\d+)?%\s+(?=[\p{L}/])/u);n={label:d[1],totals:(b<0?p:p.slice(0,b)).trim(),recommendations:[],tables:[]},a.periods.push(n),r=void 0,b>=0&&gc(p.slice(b).trim(),n,a.unparsed,!0)}else c&&n?(r={label:dp[c[1].toLowerCase()],items:[]},n.tables.push(r),mc(c[2],r,a.unparsed)):n&&/^Top [^:]+:/iu.test(s)?(r=void 0,a.unparsed.push(s)):n&&r&&(vc.test(s)||/^\+\d+ more$/iu.test(s))?mc(s,r,a.unparsed):n&&/^\d+(?:\.\d+)?%\s/u.test(s)?gc(s,n,a.unparsed):!n&&/^resets\b/iu.test(s)&&a.quota.length&&!a.quota.at(-1).reset?a.quota.at(-1).reset=s:a.unparsed.push(s)}return a.quota.length||a.periods.length?a:null}var ce=_e(qe(),1);var yc=`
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
`;var he=_e(qe(),1),Ft=new Intl.NumberFormat(void 0,{maximumFractionDigits:0}),up=new Intl.NumberFormat("en-US",{notation:"compact",maximumFractionDigits:1}),kc=new Intl.NumberFormat("en-US",{style:"currency",currency:"USD",maximumFractionDigits:6}),pp=[["messages","Messages"],["sessions","Sessions"],["toolCalls","Tool calls"]],Un=[["inputTokens","Input"],["outputTokens","Output"],["cacheReadTokens","Cache read"],["cacheCreationTokens","Cache write"]],xc={missing:"\u8FD9\u53F0\u673A\u5668\u4E0A\u8FD8\u6CA1\u6709 Claude Code \u7684 Stats \u7F13\u5B58\u3002",unsupported:"\u5F53\u524D\u7248\u672C\u7684 Claude Code \u7EDF\u8BA1\u7F13\u5B58\u683C\u5F0F\u6682\u4E0D\u652F\u6301\u3002",empty:"Claude Code \u7684\u7EDF\u8BA1\u7F13\u5B58\u4E2D\u8FD8\u6CA1\u6709\u6D3B\u52A8\u8BB0\u5F55\u3002",unreadable:"\u6682\u65F6\u65E0\u6CD5\u8BFB\u53D6\u8FD9\u53F0\u673A\u5668\u4E0A\u7684 Claude Code \u7EDF\u8BA1\u3002"};function jo({title:e,rows:t,rowKey:o,rowLabel:a,columns:n}){let r=n.filter(([s])=>t.some(i=>Number.isFinite(i[s])));return!t.length||!r.length?null:(0,he.createElement)("section",{className:"gb-stats-table-section"},(0,he.createElement)("h4",null,e),(0,he.createElement)("div",{className:"gb-stats-table-scroll",role:"region","aria-label":e,tabIndex:0},(0,he.createElement)("table",{className:"gb-stats-table","aria-label":e,"data-stats-models":o==="name"||void 0},(0,he.createElement)("thead",null,(0,he.createElement)("tr",null,(0,he.createElement)("th",{scope:"col"},a),r.map(([s,i])=>(0,he.createElement)("th",{key:s,scope:"col"},i)))),(0,he.createElement)("tbody",null,t.map(s=>(0,he.createElement)("tr",{key:s[o]},(0,he.createElement)("th",{scope:"row"},s[o]),r.map(([i,d])=>(0,he.createElement)("td",{key:i,"data-label":d},Number.isFinite(s[i])?(i==="costUsd"?kc:Ft).format(s[i]):"\u2014"))))))))}function zo(e){let t=Math.floor(e/6e4);if(e<1e3)return e+" ms";if(t<1)return e/1e3+" s";let o=Math.floor(e/1e3)%60;return t<60?t+"m "+o+"s":Math.floor(t/60)+"h "+t%60+"m"}function Sc({metrics:e}){let t=e.filter(([,o])=>o!=null);return t.length?(0,he.createElement)("dl",{className:"gb-stats-metrics"},t.map(([o,a])=>(0,he.createElement)("div",{key:o},(0,he.createElement)("dt",null,o),(0,he.createElement)("dd",null,a)))):null}function Nc({session:e}){let t=[["API time",Number.isFinite(e.apiDurationMs)?zo(e.apiDurationMs):null],["Session time",Number.isFinite(e.durationMs)?zo(e.durationMs):null],["Lines added",Number.isFinite(e.linesAdded)?"+"+Ft.format(e.linesAdded):null],["Lines removed",Number.isFinite(e.linesRemoved)?"\u2212"+Ft.format(e.linesRemoved):null],["API-equivalent cost",Number.isFinite(e.totalCostUsd)?kc.format(e.totalCostUsd):null]];return(0,he.createElement)("details",{className:"gb-usage-session"},(0,he.createElement)("summary",null,"Session"),(0,he.createElement)(Sc,{metrics:t}),(0,he.createElement)(jo,{title:"Model usage \xB7 this session",rows:e.models??[],rowKey:"name",rowLabel:"Model",columns:[...Un,["costUsd","USD"]]}))}function bp({data:e}){let[t,o]=(0,he.useState)(7),a=Date.parse(e.asOf+"T00:00:00Z")-(t-1)*864e5,n=new Date(a).toISOString().slice(0,10),r=e.daily.filter(c=>c.date<=e.asOf&&(t===0||c.date>=n)).sort((c,p)=>p.date.localeCompare(c.date)),i=e.models.length>0&&e.models.every(c=>Un.every(([p])=>Number.isFinite(c[p])))?e.models.reduce((c,p)=>Un.reduce((b,[g])=>b+p[g],c),0):null,d=[["Total tokens \xB7 incl. cache",Number.isSafeInteger(i)?(0,he.createElement)("abbr",{title:Ft.format(i)},up.format(i)):null],["Total sessions",Number.isFinite(e.totals.sessions)?Ft.format(e.totals.sessions):null],["Total messages",Number.isFinite(e.totals.messages)?Ft.format(e.totals.messages):null],["First session",e.firstSessionDate],["Longest session",[Number.isFinite(e.longest?.durationMs)?zo(e.longest.durationMs):"",Number.isFinite(e.longest?.messages)?Ft.format(e.longest.messages)+" messages":""].filter(Boolean).join(" \xB7 ")||null]];return(0,he.createElement)("div",{className:"gb-stats-content"},(0,he.createElement)("p",{className:"gb-usage-note"},"\u672C\u673A Claude Code \u7F13\u5B58 \xB7 \u7EDF\u8BA1\u622A\u81F3 ",(0,he.createElement)("time",{dateTime:e.asOf},e.asOf)),(0,he.createElement)(Sc,{metrics:d}),e.daily.length>0&&(0,he.createElement)("div",{className:"gb-stats-activity"},(0,he.createElement)("div",{role:"group","aria-label":"Daily activity period",className:"gb-usage-periods"},[[7,"Last 7d"],[30,"Last 30d"],[0,"All time"]].map(([c,p])=>(0,he.createElement)("button",{type:"button",key:c,"aria-pressed":c===t,onClick:()=>o(c)},p))),r.length?(0,he.createElement)(jo,{title:"Daily activity",rows:r,rowKey:"date",rowLabel:"Date",columns:pp}):(0,he.createElement)("p",{className:"gb-usage-note"},"\u6240\u9009\u65F6\u6BB5\u6CA1\u6709\u8BB0\u5F55\u3002")),(0,he.createElement)(jo,{title:"Model tokens \xB7 all time",rows:e.models,rowKey:"name",rowLabel:"Model",columns:Un}))}function Cc({loadStats:e}){let t=(0,he.useRef)(e);t.current=e;let[o,a]=(0,he.useState)(null),[n,r]=(0,he.useState)(0);return(0,he.useEffect)(()=>{let s=!0;return a(null),Promise.resolve().then(()=>t.current()).then(i=>{s&&a(i??{available:!1,reason:"unreadable"})},()=>{s&&a({available:!1,reason:"unreadable"})}),()=>{s=!1}},[n]),o?o.available?(0,he.createElement)(bp,{data:o}):(0,he.createElement)("div",{className:"gb-stats-error",role:"status"},(0,he.createElement)("p",{className:"gb-usage-note"},xc[o.reason]??xc.unreadable),(0,he.createElement)("button",{type:"button",onClick:()=>r(s=>s+1)},"\u91CD\u65B0\u8BFB\u53D6")):(0,he.createElement)("p",{className:"gb-usage-note",role:"status"},"\u6B63\u5728\u8BFB\u53D6\u672C\u673A\u6D3B\u52A8\u7EDF\u8BA1\u2026")}function gp({label:e,percent:t,reset:o}){return(0,ce.createElement)("div",{className:"gb-usage-quota"},(0,ce.createElement)("div",{className:"gb-usage-limit"},(0,ce.createElement)("strong",null,e),(0,ce.createElement)("span",{className:"gb-usage-value"},`${t}% used`)),(0,ce.createElement)("meter",{min:0,max:100,value:t,"aria-label":e,"aria-valuetext":`${t}% used`,style:{"--cu-used":Math.max(0,Math.min(100,t))+"%"}}),o&&(0,ce.createElement)("div",{className:"gb-usage-reset"},o))}function mp({label:e,items:t,more:o}){return(0,ce.createElement)("table",{className:"gb-usage-table","aria-label":e},(0,ce.createElement)("thead",null,(0,ce.createElement)("tr",null,(0,ce.createElement)("th",{scope:"col"},e),(0,ce.createElement)("th",{scope:"col"},"% of usage"))),(0,ce.createElement)("tbody",null,...t.map((a,n)=>(0,ce.createElement)("tr",{key:n},(0,ce.createElement)("td",null,a.label),(0,ce.createElement)("td",null,`${a.percent}%`))),o&&(0,ce.createElement)("tr",null,(0,ce.createElement)("td",{colSpan:2,className:"gb-usage-more"},o))))}function Tc({id:e,title:t,labels:o,active:a,onSelect:n,className:r}){function s(i,d){let c;if(i.key==="ArrowLeft")c=(d-1+o.length)%o.length;else if(i.key==="ArrowRight")c=(d+1)%o.length;else if(i.key==="Home")c=0;else if(i.key==="End")c=o.length-1;else return;i.preventDefault(),i.stopPropagation(),n(c),i.currentTarget.parentElement.querySelectorAll('[role="tab"]')[c].focus()}return(0,ce.createElement)("div",{className:r,role:"tablist","aria-label":t},o.map((i,d)=>(0,ce.createElement)("button",{type:"button",role:"tab",key:i,id:e+"-tab-"+d,"aria-selected":d===a,"aria-controls":e+"-panel-"+d,tabIndex:d===a?0:-1,onClick:()=>n(d),onKeyDown:c=>s(c,d)},i)))}function fp({periods:e,notes:t}){let o=(0,ce.useId)(),[a,n]=(0,ce.useState)(0),r=Math.min(a,e.length-1),s=e[r];return(0,ce.createElement)("section",{className:"gb-usage-breakdown","aria-labelledby":o+"-heading"},(0,ce.createElement)("h4",{id:o+"-heading"},"What's contributing to your usage?"),t.map((i,d)=>(0,ce.createElement)("p",{className:"gb-usage-note",key:d},i)),(0,ce.createElement)(Tc,{id:o,title:"Usage period",labels:e.map(i=>i.label),active:r,onSelect:n,className:"gb-usage-periods"}),e.map((i,d)=>(0,ce.createElement)("div",{role:"tabpanel",key:i.label,id:o+"-panel-"+d,"aria-labelledby":o+"-tab-"+d,className:"gb-usage-period",hidden:d!==r,tabIndex:0},d===r&&[s.totals&&(0,ce.createElement)("p",{className:"gb-usage-totals",key:"totals"},s.totals),s.recommendations.length>0&&(0,ce.createElement)("ul",{className:"gb-usage-advice",key:"advice"},s.recommendations.map((c,p)=>(0,ce.createElement)("li",{key:p},(0,ce.createElement)("span",{className:"gb-usage-share"},`${c.percent}%`),(0,ce.createElement)("span",null,c.label,c.detail&&(0,ce.createElement)("span",{className:"gb-usage-detail"}," \xB7 ",c.detail))))),...s.tables.map((c,p)=>(0,ce.createElement)(mp,{key:"table-"+p,...c}))])))}function hp({usage:e,sessionUsage:t}){return(0,ce.createElement)("div",null,e.headline&&(0,ce.createElement)("p",{className:"gb-usage-note"},e.headline),e.quota.length>0&&(0,ce.createElement)("div",{className:"gb-usage-quotas"},e.quota.map((o,a)=>(0,ce.createElement)(gp,{...o,key:a}))),e.periods.length>0?(0,ce.createElement)(fp,{periods:e.periods,notes:e.notes}):e.notes.map((o,a)=>(0,ce.createElement)("p",{className:"gb-usage-note",key:a},o)),t&&(0,ce.createElement)(Nc,{session:t}),(0,ce.createElement)("details",{className:"gb-usage-source"},(0,ce.createElement)("summary",null,"\u67E5\u770B CLI \u539F\u6587"),(0,ce.createElement)("pre",null,e.raw)))}function Ec({usage:e,loadStats:t,initialTab:o="usage",sessionUsage:a,rawOutput:n,elementRef:r}){let s=(0,ce.useId)(),[i,d]=(0,ce.useState)(o),c=[...e||n?["Usage"]:[],...t?["Stats"]:[]],p=Math.max(0,c.findIndex(b=>b.toLowerCase()===i));return c.length?(0,ce.createElement)("section",{ref:r,className:"gb-claude-usage","aria-label":"Claude Code "+c[p],"data-native-command":o==="stats"?"claude-stats":"claude-usage"},(0,ce.createElement)("style",null,yc),c.length>1?(0,ce.createElement)(Tc,{id:s,title:"Claude Code reports",labels:c,active:p,onSelect:b=>d(c[b].toLowerCase()),className:"gb-usage-nav"}):(0,ce.createElement)("header",{className:"gb-usage-heading"},(0,ce.createElement)("h3",null,c[0])),c.map((b,g)=>(0,ce.createElement)("div",{hidden:g!==p,key:b,...c.length>1?{role:"tabpanel",id:s+"-panel-"+g,"aria-labelledby":s+"-tab-"+g}:{}},p===g&&(b==="Stats"?(0,ce.createElement)(Cc,{loadStats:t}):e?(0,ce.createElement)(hp,{usage:e,sessionUsage:a}):(0,ce.createElement)("pre",{className:"gb-usage-verbatim"},n))))):null}var vp={code:{copyLabel:"\u590D\u5236",copiedLabel:"\u5DF2\u590D\u5236"},footnotes:"\u811A\u6CE8"},wp=`
.gb-cli-report{box-sizing:border-box;width:100%;min-width:0;padding:14px 16px;border:.5px solid var(--bt-line-2,#85859055);border-radius:12px;background:var(--bt-tag-bg,transparent);color:inherit;overflow-wrap:anywhere}
.gb-cli-report header{font:600 13px/1.5 ui-monospace,monospace;margin-bottom:8px}
.gb-cli-report pre{white-space:pre-wrap;font:13px/1.55 ui-monospace,monospace;overflow-wrap:anywhere;max-width:100%;margin:0}
.gb-cli-report [data-markdown-variant]{max-width:100%;overflow:auto}
.gb-cli-report table{font-variant-numeric:tabular-nums}
.gb-cli-report details{font-size:12px;margin-top:12px}
.gb-cli-report summary{cursor:pointer}
`;function yp(e,t,o,a,n){let r=(0,at.useRef)(t);r.current=t;let[s,i]=(0,at.useState)(null),d=a&&e===void 0&&!!t&&!!o;return(0,at.useEffect)(()=>{if(!d)return;let c=!0,p=()=>r.current().then(g=>{c&&i({key:o,value:g})}).catch(()=>{}),b;return n.current&&globalThis.IntersectionObserver?(b=new IntersectionObserver(g=>{!c||!g.some(h=>h.isIntersecting)||(b.disconnect(),p())}),b.observe(n.current)):p(),()=>{c=!1,b?.disconnect()}},[o,d,n]),e===void 0&&s&&s.key===o?s.value:e}function Ic({agent:e,command:t,text:o,loadStats:a,sessionUsage:n,loadSession:r,receiptKey:s}){let i=(0,at.useRef)(null),d=Mo(t),c=(0,at.useMemo)(()=>["usage","stats","cost"].includes(d)&&wc(o),[d,o]),p=yp(n,r,s,!!c,i);if(!zn(e,t))return null;if(c||d==="stats"&&a)return(0,at.createElement)(Ec,{usage:c,loadStats:a,sessionUsage:p,rawOutput:o,elementRef:i,initialTab:d==="stats"?"stats":"usage"});let b=d==="context"&&/^#{1,3}\s/mu.test(o);return(0,at.createElement)("section",{className:"gb-cli-report","data-native-command":"claude-"+d,"aria-label":"Claude Code /"+d},(0,at.createElement)("style",null,wp),(0,at.createElement)("header",null,"Claude Code /"+d),b?(0,at.createElement)(wa,{text:o,labels:vp,variant:"compact"}):(0,at.createElement)("pre",null,o),b&&(0,at.createElement)("details",null,(0,at.createElement)("summary",null,"\u67E5\u770B\u539F\u59CB\u8F93\u51FA"),(0,at.createElement)("pre",null,o)))}var Xe=_e(qe(),1);function Ac({initial:e,submit:t,close:o}){let[a,n]=(0,Xe.useState)(e?.name??""),[r,s]=(0,Xe.useState)(e?.command??""),[i,d]=(0,Xe.useState)((e?.args??[]).join(" ")),[c,p]=(0,Xe.useState)(""),b=()=>{let g={name:a,command:r,args:i.split(/\s+/).filter(Boolean)};t(g).then(()=>o()).catch(h=>p(h?.message??String(h)))};return(0,Xe.createElement)("div",{className:"bt-set-form"},(0,Xe.createElement)("label",{className:"bt-set-field"},(0,Xe.createElement)("span",null,N("Name")),(0,Xe.createElement)("input",{className:"bt-input",value:a,autoFocus:!0,onChange:g=>n(g.target.value)})),(0,Xe.createElement)("div",{className:"bt-set-form-row"},(0,Xe.createElement)("label",{className:"bt-set-field"},(0,Xe.createElement)("span",null,N("Command")),(0,Xe.createElement)("input",{className:"bt-input bt-la-code-input",value:r,placeholder:"my-agent",spellCheck:!1,onChange:g=>s(g.target.value)})),(0,Xe.createElement)("label",{className:"bt-set-field"},(0,Xe.createElement)("span",null,N("Arguments")),(0,Xe.createElement)("input",{className:"bt-input bt-la-code-input",value:i,placeholder:"acp",spellCheck:!1,onChange:g=>d(g.target.value)}))),c?(0,Xe.createElement)("div",{className:"bt-error",role:"alert"},c):null,(0,Xe.createElement)("div",{className:"bt-set-actions bt-set-form-foot"},(0,Xe.createElement)("button",{type:"button",className:"bt-soft bt-soft-sm",onClick:o},N("Cancel")),(0,Xe.createElement)("button",{type:"button",className:"bt-send bt-soft-sm",onClick:b},N("Save"))))}var U=_e(qe(),1);var xp={runtime:"Preparing Lima\u2026",vm:"Starting Ubuntu\u2026",keyring:"Preparing the Antigravity keyring\u2026",cli:"Installing the provider CLI\u2026",checking:"Verifying the sandbox and shared folder\u2026",registering:"Saving the sandbox account\u2026"},Fn={pending:"Provisioning sandbox",starting:"Starting sandbox",running:"Sandbox running",stopping:"Stopping sandbox",stopped:"Sandbox stopped",deleting:"Deleting sandbox",failed:"Sandbox operation failed",missing:"Sandbox VM missing",unknown:"Sandbox state unavailable",external:"Externally managed"},kp={start:"Start sandbox",stop:"Stop sandbox",retry:"Retry creation",delete:"Delete sandbox"},Lc=new Set(["pending","starting","stopping","deleting"]),qn={unsupported:"Automatic sandbox creation is available on macOS 14 or later and on x86-64 or ARM64 Linux hosts.","linux-root":"Run the Godbot host as a regular Linux user to create sandboxes.","linux-tools":"Install QEMU, its EFI firmware, OpenSSH, curl, and tar on the Linux host.","linux-kvm":"Give the Linux user running Godbot access to /dev/kvm, then restart the host.","mac-vz":"This Mac host must support hardware virtualization to use Lima.","lima-home":"The host could not resolve the home folder used for sandbox instances.","lima-missing":"No trusted Lima runtime was found for sandbox inspection.","lima-lifecycle-unavailable":"Eligible registered Lima sandboxes can be stopped. Compatible stopped instances can also start on Apple Silicon. Automatic creation is unavailable.","lima-registration":"Godbot could not verify this sandbox registration against its management directory.","lima-backend":"The sandbox virtualization backend or registered filesystem does not match this host.","lima-status":"Godbot could not read the current sandbox state from Lima."};function Sp(e){let[t,o]=(0,U.useState)(null),[a,n]=(0,U.useState)(""),[r,s]=(0,U.useState)(""),[i,d]=(0,U.useState)(!1),[c,p]=(0,U.useState)(0),b=(0,U.useRef)(!1);(0,U.useEffect)(()=>{if(i)return;let u=!0,S=!1,m,v=async()=>{if(clearTimeout(m),!u||S||b.current||document.hidden)return;S=!0;let w=5e3;try{let x=await e.dispatch({action:"sandbox-setup"});if(!u||b.current)return;o(x),n(""),x.sandboxes.some(E=>Lc.has(E.status.state))&&(w=1200)}catch(x){u&&!b.current&&n(x.message)}finally{S=!1,u&&!document.hidden&&(m=setTimeout(v,w))}};return document.addEventListener("visibilitychange",v),v(),()=>{u=!1,clearTimeout(m),document.removeEventListener("visibilitychange",v)}},[e,c,i]);let g=t?.accounts.map(u=>u.id).join(",");(0,U.useEffect)(()=>{g!==void 0&&window.dispatchEvent(new Event(Rn))},[g]);async function h(u,S){if(!b.current){b.current=!0,d(!0),s("");try{let m=await e.dispatch({action:u,...S});return u==="sandbox-settings-set"&&o(v=>({...v,...m})),m}catch(m){s(m.message)}finally{b.current=!1,d(!1),p(m=>m+1)}}}return{view:t,saving:i,problem:r||a,change:h,refresh:()=>p(u=>u+1),clearError:()=>s("")}}var It=(e,t,o={})=>(0,U.createElement)("button",{type:"button",className:"bt-soft bt-soft-sm",onClick:t,...o},N(e)),Rc=e=>(0,U.createElement)("button",{type:"button",className:"gb-pr-back",onClick:e},(0,U.createElement)(ga),N("Back to sandboxes")),Np=e=>N(Fn[e.state]??Fn.unknown),Oc=e=>(0,U.createElement)("span",{className:"gb-sandbox-status","data-state":e.state},Np(e)),$o=(e,t)=>e.kinds.map(o=>t[o]?.name??o).join(" \xB7 ");function Cp({rows:e,byKind:t,inspect:o}){let[a,n]=(0,U.useState)(""),[r,s]=(0,U.useState)(""),i=a.trim().toLowerCase(),d=e.filter(c=>(!r||c.status.state===r)&&(!i||[c.name,c.id,$o(c,t),...c.workspaces.map(p=>p.hostPath)].some(p=>p.toLowerCase().includes(i))));return(0,U.createElement)("section",{className:"gb-pr-section","aria-label":N("Sandbox instances")},e.length?(0,U.createElement)("div",{className:"gb-pr-toolbar"},(0,U.createElement)("input",{type:"search",className:"bt-input",placeholder:N("Search sandboxes"),"aria-label":N("Search sandboxes"),value:a,onChange:c=>n(c.target.value)}),(0,U.createElement)("select",{className:"bt-input",value:r,"aria-label":N("Filter by state"),onChange:c=>s(c.target.value)},(0,U.createElement)("option",{value:""},N("All sandbox states")),Object.entries(Fn).map(([c,p])=>(0,U.createElement)("option",{key:c,value:c},N(p))))):null,d.length?(0,U.createElement)("ul",{className:"bt-set-card gb-pr-list"},d.map(c=>(0,U.createElement)("li",{key:c.id,"data-sandbox-id":c.id},(0,U.createElement)("button",{type:"button",className:"gb-pr-row gb-sandbox-row",onClick:()=>o(c.id)},(0,U.createElement)("span",{className:"gb-pr-copy"},(0,U.createElement)("strong",null,c.name),(0,U.createElement)("small",null,$o(c,t)),c.workspaces[0]?(0,U.createElement)("small",{className:"gb-pr-subtitle",title:c.workspaces[0].hostPath},c.workspaces[0].hostPath):null),Oc(c.status))))):(0,U.createElement)("p",{className:"bt-set-card gb-pr-box gb-pr-muted"},N(e.length?"No matching sandboxes.":"No sandboxes registered yet.")))}function Tp({initialKind:e,byKind:t,actions:o,run:a,locked:n,create:r}){let[s,i]=(0,U.useState)(e||""),[d,c]=(0,U.useState)(""),[p,b]=(0,U.useState)(""),g=(0,U.useRef)();return(0,U.createElement)("form",{className:"bt-set-card gb-pr-box gb-sandbox-create",onSubmit:u=>{u.preventDefault();let S=JSON.stringify([s,d,p]);g.current?.key!==S&&(g.current={key:S,id:crypto.randomUUID()}),r({kind:s,folder:d,name:p,requestId:g.current.id})}},(0,U.createElement)("h3",null,N("Create a sandbox")),(0,U.createElement)("label",{className:"gb-pr-copy"},N("Sandbox name"),(0,U.createElement)("input",{className:"bt-input",value:p,maxLength:100,placeholder:N("Optional sandbox name"),disabled:n,onChange:u=>b(u.target.value)})),(0,U.createElement)("label",{className:"gb-pr-copy"},N("Provider"),(0,U.createElement)("select",{className:"bt-input",name:"sandboxProvider",value:s,disabled:n,onChange:u=>i(u.target.value)},(0,U.createElement)("option",{value:"",disabled:!0},N("Choose a sandbox provider")),Object.entries(t).map(([u,S])=>(0,U.createElement)("option",{key:u,value:u},S.name)))),(0,U.createElement)("div",{className:"gb-pr-copy"},N("Shared project folder"),(0,U.createElement)(Es,{value:d,actions:o,run:a,onPick:c,wide:!0,disabled:n,fallbackLabel:N("New sandbox workspace")}),d?(0,U.createElement)("small",null,N("The sandbox can read and write the selected folder.")):null),(0,U.createElement)("p",{className:"gb-pr-muted"},N("The first setup downloads Lima, Ubuntu, and the selected CLI. This can take several minutes.")),(0,U.createElement)("div",{className:"gb-pr-actions"},(0,U.createElement)("button",{type:"submit",className:"bt-send bt-soft-sm",disabled:n||!s},N("Create automatically"))))}function Ep({row:e,byKind:t,enabled:o,locked:a,openProvider:n,manage:r}){let{status:s}=e,i=s.message||(s.reason==="interrupted"?N("The host stopped during this operation."):qn[s.reason]?N(qn[s.reason]):Lc.has(s.state)&&s.phase?N(xp[s.phase]??Fn[s.state]):null),d=[["Sandbox ID",e.id],["Provider",$o(e,t)],...e.createdAt?[["Sandbox created at",new Date(e.createdAt).toLocaleString()]]:[],...s.updatedAt?[["Last sandbox operation",new Date(s.updatedAt).toLocaleString()]]:[],...e.bindings?[["Bound Bots",String(e.bindings)]]:[]];return(0,U.createElement)("section",{className:"bt-set-card gb-pr-box","data-sandbox-id":e.id},(0,U.createElement)("div",{className:"gb-pr-heading"},(0,U.createElement)("h3",null,e.name),Oc(s)),i?(0,U.createElement)("p",{className:s.state==="failed"?"bt-danger":"gb-pr-muted",role:s.state==="failed"?"alert":"status"},i):null,(0,U.createElement)("dl",{className:"gb-sandbox-fields"},d.map(([c,p])=>(0,U.createElement)(U.Fragment,{key:c},(0,U.createElement)("dt",null,N(c)),(0,U.createElement)("dd",null,p)))),e.workspaces.map(c=>(0,U.createElement)("div",{key:c.hostPath,className:"gb-pr-copy"},(0,U.createElement)("small",null,N("Shared project folder")," \xB7 ",N(c.readOnly?"Read-only folder":"Read and write")),(0,U.createElement)("code",{className:"gb-pr-path"},c.hostPath))),e.active?(0,U.createElement)("p",{className:"gb-pr-muted"},N("This sandbox is in use.")):null,e.stoppedByUser?(0,U.createElement)("p",{className:"gb-pr-muted"},N("Start this sandbox to use its accounts again.")):null,e.attachmentPending?(0,U.createElement)("p",{className:"gb-pr-muted"},N("Add this sandbox in the provider account list.")):null,e.managed?null:(0,U.createElement)("p",{className:"gb-pr-muted"},N("Use the original runtime to manage this registered sandbox.")),(0,U.createElement)("div",{className:"gb-pr-actions"},e.actions.map(c=>It(kp[c],()=>r(c),{key:c,disabled:a,...c==="delete"?{className:"bt-soft bt-soft-sm bt-danger"}:{}})),o&&e.registered?e.kinds.map(c=>t[c]&&It(e.kinds.length===1?"Open provider accounts":t[c].name,()=>n(t[c].route),{key:c})):null))}function Bc({client:e,builtins:t,actions:o,initialRoute:a,initialInstance:n,readOnly:r,run:s}){let i=Object.fromEntries(t.filter(te=>Object.hasOwn(Nn,te.route)).map(te=>[Nn[te.route],te])),d=Nn[a],[c,p]=(0,U.useState)(n?"detail":d&&!r?"create":"list"),b=n??"",[g,h]=(0,U.useState)(!1),{view:u,saving:S,problem:m,change:v,refresh:w,clearError:x}=Sp(e),E=u?.sandboxes.find(te=>te.id===b),R=r||S,_=(te,Z="")=>{if(te==="detail")return o.openSettings("sandboxes",{instance:Z});if(c==="detail")return o.openSettings("sandboxes");x(),p(te)},I=te=>o.openSettings("local-agents",te),$=N("Enable sandbox accounts"),G=async te=>{let Z=await v("sandbox-create",te);Z&&_("detail",Z.id)},V=async te=>{if(te==="delete"&&!g){h(!0);return}let Z=await v("sandbox-manage",{id:b,operation:te,confirmed:g});te==="delete"&&Z&&(h(!1),_("list"))};return(0,U.createElement)("div",{className:"gb-providers","data-godbot-sandbox-setup":!0},(0,U.createElement)("style",null,Ln),m?(0,U.createElement)("div",{className:"bt-error",role:"alert"},m):null,u?(0,U.createElement)(U.Fragment,null,(0,U.createElement)("div",{className:"bt-set-card gb-pr-toggle"},(0,U.createElement)("span",{className:"gb-pr-copy"},(0,U.createElement)("strong",null,$),(0,U.createElement)("small",null,N("Run each isolated account in its own environment."))),(0,U.createElement)(An,{on:u.enabled,label:$,disabled:R||u.creating,onChange:te=>v("sandbox-settings-set",{enabled:te})})),u.registryIssue?(0,U.createElement)("p",{className:"bt-error",role:"alert"},N("Check the sandbox account registry on the host.")):null,u.issue&&u.enabled?(0,U.createElement)("div",{className:"bt-set-card gb-pr-box gb-pr-muted"},(0,U.createElement)("p",null,N(qn[u.issue]??qn.unsupported)),u.issue==="linux-tools"?(0,U.createElement)("a",{href:"https://lima-vm.io/docs/config/vmtype/qemu/",target:"_blank",rel:"noreferrer"},N("Linux QEMU setup")):null,It("Refresh",w)):null,c==="create"&&u.enabled&&u.available?(0,U.createElement)(U.Fragment,null,Rc(()=>_("list")),(0,U.createElement)(Tp,{initialKind:d,byKind:i,actions:o,run:s,locked:R||u.creating||u.registryIssue,create:G})):c==="detail"?(0,U.createElement)(U.Fragment,null,Rc(()=>_("list")),E?(0,U.createElement)(Ep,{row:E,byKind:i,enabled:u.enabled,locked:R,openProvider:I,manage:V}):(0,U.createElement)("p",{className:"gb-pr-muted",role:"status"},N("This sandbox is unavailable."))):(0,U.createElement)(U.Fragment,null,(0,U.createElement)("div",{className:"gb-pr-heading"},(0,U.createElement)("h3",null,N("Sandbox instances")),(0,U.createElement)("div",{className:"gb-pr-actions"},It("Refresh",w,{disabled:S}),u.enabled&&u.available&&!r?It("Create a sandbox",()=>_("create"),{className:"bt-send bt-soft-sm",disabled:u.creating||u.registryIssue||S}):null)),(0,U.createElement)(Cp,{rows:u.sandboxes,byKind:i,inspect:te=>_("detail",te)}))):(0,U.createElement)(U.Fragment,null,(0,U.createElement)("p",{className:"gb-pr-muted",role:"status"},N("Loading sandboxes\u2026")),m?It("Refresh",w):null),a?(0,U.createElement)("div",{className:"gb-pr-actions"},It("Back to provider accounts",()=>I(a))):null,g&&E?(0,U.createElement)(Vt,{title:N("Delete sandbox"),closeLabel:N("Close"),close:()=>h(!1)},(0,U.createElement)("div",{className:"gb-pr-box"},(0,U.createElement)("p",null,E.name),(0,U.createElement)("p",null,N("Deleting removes the virtual machine and its sign-in data. Shared project files are kept.")),m?(0,U.createElement)("p",{role:"alert",className:"bt-danger"},m):null,(0,U.createElement)("div",{className:"gb-pr-actions"},It("Cancel",()=>h(!1)),It("Delete sandbox",()=>{V("delete")},{disabled:R,className:"bt-soft bt-soft-sm bt-danger"})))):null)}var A=_e(qe(),1);var Pc=e=>e?.message||String(e);function ct({children:e,...t}){return(0,A.createElement)("button",{type:"button",className:"bt-soft bt-soft-sm",...t},e)}function Dc({value:e,opened:t}){let[o,a]=(0,A.useState)(!1),[n,r]=(0,A.useState)("");return(0,A.createElement)("div",{className:"gb-pr-commands"},(0,A.createElement)("span",{className:"gb-pr-hint",role:"status"},t?"\u5DF2\u6253\u5F00\u5BBF\u4E3B\u7EC8\u7AEF\uFF0C\u8BF7\u5B8C\u6210\u767B\u5F55\u540E\u6838\u9A8C\u8EAB\u4EFD\u3002":"\u5728\u8FD0\u884C Godbot Host \u7684\u4EA4\u4E92\u7EC8\u7AEF\u767B\u5F55"),(0,A.createElement)("code",{"data-account-login-command":!0},e),(0,A.createElement)("div",{className:"gb-pr-actions"},(0,A.createElement)(ct,{onClick:async()=>{try{await navigator.clipboard.writeText(e),a(!0),r("")}catch{r("\u8BF7\u9009\u4E2D\u4E0A\u65B9\u547D\u4EE4\u5E76\u590D\u5236\u3002")}}},o?"\u5DF2\u590D\u5236":"\u590D\u5236\u547D\u4EE4"),n&&(0,A.createElement)("small",{role:"status"},n)))}function Ip({account:e,provider:t,kind:o,change:a,busy:n,readOnly:r,usageProps:s,SignIn:i,route:d,name:c,refresh:p}){let[b,g]=(0,A.useState)(!1),[h,u]=(0,A.useState)(""),[S,m]=(0,A.useState)(null),[v,w]=(0,A.useState)(!1),[x,E]=(0,A.useState)(!1),R=e.local&&typeof i=="function"&&!!d,_=t.defaultAvailable!==!1&&e.id===t.defaultAccountId,I=e.identity??{},$=e.available!==!1,G=I.checkedAt&&new Date(I.checkedAt),V=e.local?"\u672C\u673A":e.slotName,te=_a[I.status]??"\u5C1A\u672A\u6838\u9A8C",Z=(ie,Ee)=>a("provider-account-"+ie,{kind:o,accountId:e.id,...Ee}),re=(ie,Ee,ne,pe)=>(0,A.createElement)(ct,{"data-account-action":ie,disabled:n||r||pe,onClick:ne},Ee);return(0,A.createElement)("article",{className:"gb-pr-account","data-account-id":e.id??"local","data-account-default":String(_)},(0,A.createElement)("div",{className:"gb-pr-account-head"},(0,A.createElement)("div",{className:"gb-pr-copy"},(0,A.createElement)("strong",null,e.name||V),(0,A.createElement)("small",{"data-account-identity":!0},[te,I.email&&I.email!==e.name&&I.email,e.local&&!$&&"\u672C\u673A\u672A\u68C0\u6D4B\u5230 CLI"].filter(Boolean).join(" \xB7 "))),_?(0,A.createElement)("span",{className:"gb-pr-default"},"\u9ED8\u8BA4\u8D26\u53F7"):re("default","\u8BBE\u4E3A\u9ED8\u8BA4",()=>Z("default"),!$)),(0,A.createElement)("div",{className:"gb-pr-actions"},re("check","\u6838\u9A8C\u8EAB\u4EFD",()=>Z("check"),!$),I.status!=="signed-in"&&re("login","\u767B\u5F55",async()=>{if(R){m(null),E(!0);return}let ie=await Z("login",{open:!0});ie&&m(ie)},!$)),(0,A.createElement)("details",{className:"gb-pr-more"},(0,A.createElement)("summary",{"data-account-action":"more"},"\u66F4\u591A\u64CD\u4F5C"),(0,A.createElement)("div",{className:"gb-pr-extra"},!e.local&&(0,A.createElement)("small",{className:"gb-pr-muted"},["\u9694\u79BB\u73AF\u5883",V,e.id].filter(Boolean).join(" \xB7 ")),G&&!Number.isNaN(G.getTime())&&(0,A.createElement)("small",{className:"gb-pr-muted"},"\u4E0A\u6B21\u6838\u9A8C \xB7 "+G.toLocaleString()),(0,A.createElement)("div",{className:"gb-pr-actions"},re("login-command","\u67E5\u770B\u767B\u5F55\u547D\u4EE4",async()=>{let ie=await Z("login");ie&&m(ie)},!$),I.status==="signed-in"&&re("login","\u91CD\u65B0\u767B\u5F55",async()=>{if(R){m(null),E(!0);return}let ie=await Z("login",{open:!0});ie&&m(ie)},!$),!b&&re("edit","\u7F16\u8F91\u540D\u79F0",()=>{u(e.customName??""),g(!0)}),!e.local&&!v&&re("remove","\u79FB\u51FA\u8D26\u53F7\u5217\u8868",()=>w(!0))),v&&(0,A.createElement)("div",{className:"gb-pr-extra"},(0,A.createElement)("small",{className:"gb-pr-muted"},"\u4ECE\u6B64\u63D0\u4F9B\u5546\u7684\u8D26\u53F7\u5217\u8868\u79FB\u51FA\u3002\u6C99\u7BB1\u767B\u5F55\u548C\u5DF2\u6709 Bot \u4F1A\u8BDD\u4F1A\u4FDD\u7559\u3002"),(0,A.createElement)("div",{className:"gb-pr-actions"},re("remove-confirm","\u786E\u8BA4\u79FB\u51FA",()=>Z("remove")),(0,A.createElement)(ct,{disabled:n,onClick:()=>w(!1)},"\u53D6\u6D88"))),b&&(0,A.createElement)("form",{className:"gb-pr-edit",onSubmit:async ie=>{ie.preventDefault(),await Z("save",{name:h.trim()})&&g(!1)}},(0,A.createElement)("label",null,"\u8D26\u53F7\u540D\u79F0",(0,A.createElement)("input",{className:"bt-input",autoFocus:!0,name:"accountAlias",value:h,maxLength:120,placeholder:e.slotName||e.name,disabled:n,onChange:ie=>u(ie.target.value)})),(0,A.createElement)("button",{type:"submit",className:"bt-send bt-soft-sm","data-account-action":"save",disabled:n||r},"\u4FDD\u5B58"),(0,A.createElement)(ct,{onClick:()=>g(!1),disabled:n},"\u53D6\u6D88")),e.workspaces?.length>0&&(0,A.createElement)("div",{className:"gb-pr-paths"},(0,A.createElement)("strong",null,"\u5DF2\u6388\u6743\u76EE\u5F55"),e.workspaces.map(ie=>(0,A.createElement)("div",{key:ie.hostPath},(0,A.createElement)("code",null,ie.hostPath),(0,A.createElement)("small",{className:"gb-pr-muted"},ie.readOnly?" \xB7 \u53EA\u8BFB":" \xB7 \u8BFB\u5199"),(0,A.createElement)("div",null,(0,A.createElement)("code",{className:"gb-pr-muted"},ie.guestPath))))))),(0,A.createElement)(yo,{...s,accountId:e.id,disabled:!$||n,readOnly:r,identityKey:[I.status,I.email,I.checkedAt].join("|")}),S?.command&&(0,A.createElement)(Dc,{key:S.command,value:S.command,opened:S.opened}),x&&R&&(0,A.createElement)(i,{route:d,name:c,onDone:()=>{Z("check").then(()=>p?.())},onClose:()=>E(!1)}))}function Ap({row:e,change:t,busy:o,readOnly:a,enabled:n,usageProps:r,SignIn:s,refresh:i,openSandboxSettings:d}){let[c,p]=(0,A.useState)(!1),[b,g]=(0,A.useState)(""),[h,u]=(0,A.useState)(""),S=e.accounts.accounts,m=S.filter(R=>!R.removed&&(R.local||R.inUse||R.managed||R.identity?.status==="signed-in")),v=S.filter(R=>!m.includes(R)),w=v.find(R=>R.id===b)??v[0],x=v.filter(R=>!R.removed),E=R=>(0,A.createElement)(Ip,{key:R.id===null?"host":"slot-"+R.id,account:R,provider:e.accounts,kind:e.kind,change:t,busy:o,readOnly:a,usageProps:r,SignIn:s,route:e.route,name:e.name,refresh:i});return(0,A.createElement)("section",{className:"gb-pr-section"},(0,A.createElement)("div",{className:"gb-pr-heading"},(0,A.createElement)("h4",null,"\u8FD0\u884C\u8D26\u53F7"),!a&&(0,A.createElement)(ct,{"data-agent-action":"add-account",disabled:o||c,onClick:()=>{g(v[0]?.id??""),u(""),p(!0)}},"\u6DFB\u52A0\u8D26\u53F7")),c&&(0,A.createElement)("div",{className:"bt-set-card gb-pr-box"},w?(0,A.createElement)("form",{className:"gb-pr-edit",onSubmit:async R=>{R.preventDefault(),await t("provider-account-save",{kind:e.kind,accountId:w.id,name:h.trim()})&&p(!1)}},(0,A.createElement)("label",null,"\u9694\u79BB\u73AF\u5883",(0,A.createElement)("select",{className:"bt-input",name:"accountSlot",value:w.id,onChange:R=>g(R.target.value)},v.map(R=>(0,A.createElement)("option",{key:R.id,value:R.id},R.slotName)))),(0,A.createElement)("label",null,"\u8D26\u53F7\u540D\u79F0",(0,A.createElement)("input",{className:"bt-input",name:"accountAlias",value:h,onChange:R=>u(R.target.value),maxLength:120,placeholder:"\u53EF\u9009"})),(0,A.createElement)("button",{type:"submit",className:"bt-send bt-soft-sm","data-account-action":"save",disabled:o},"\u4FDD\u5B58"),(0,A.createElement)(ct,{onClick:()=>p(!1),disabled:o},"\u53D6\u6D88")):(0,A.createElement)(A.Fragment,null,(0,A.createElement)("small",{className:"gb-pr-muted",role:"status"},n?N("There is no sandbox available for {provider}. Create one in Sandbox settings.",{provider:e.name}):N("Enable sandbox accounts and create an environment in Sandbox settings.")),(0,A.createElement)("div",{className:"gb-pr-actions"},d&&(0,A.createElement)(ct,{"data-agent-action":"sandbox-settings",onClick:()=>d(e.route)},N("Open Sandbox settings")),(0,A.createElement)(ct,{onClick:()=>p(!1)},"\u5173\u95ED")))),e.accounts.defaultAvailable===!1&&(0,A.createElement)("p",{className:"gb-pr-hint",role:"status"},"\u5F53\u524D\u9ED8\u8BA4\u8D26\u53F7\u5DF2\u4E0D\u53EF\u7528\uFF0C\u8BF7\u91CD\u65B0\u9009\u62E9\u9ED8\u8BA4\u8D26\u53F7\u3002"),(0,A.createElement)("div",{className:"bt-set-card"},m.map(E)),x.length>0&&(0,A.createElement)("details",{className:"gb-pr-missing"},(0,A.createElement)("summary",{"data-agent-action":"show-environments"},"\u53EF\u7528\u9694\u79BB\u73AF\u5883\uFF08"+x.length+"\uFF09"),(0,A.createElement)("div",{className:"bt-set-card"},x.map(E))))}function Rp({row:e,AgentLogo:t,AgentForm:o,back:a,section:n,change:r,customAction:s,busy:i,readOnly:d,refresh:c,enabled:p,client:b,consumption:g,period:h,setPeriod:u,usageError:S,SignIn:m,openSandboxSettings:v}){let[w,x]=(0,A.useState)(""),[E,R]=(0,A.useState)(!1),_=typeof m=="function"&&e.signInMethods?.length>0,[I,$]=(0,A.useState)(!1),[G,V]=(0,A.useState)(!1),te=(0,A.useRef)(null);(0,A.useEffect)(()=>{te.current?.focus()},[]);let Z=n==="usage"?"\u5168\u90E8\u7528\u91CF":"\u63D0\u4F9B\u5546\u5217\u8868";return(0,A.createElement)("section",{className:"gb-pr-detail","data-provider-detail":e.route,"aria-label":e.name},(0,A.createElement)("button",{type:"button",className:"gb-pr-back",onClick:a,"aria-label":"\u8FD4\u56DE"+Z},(0,A.createElement)(to,{name:"back",size:15}),Z),(0,A.createElement)("div",{className:"gb-pr-title"},(0,A.createElement)(t,{route:e.route,name:e.name,size:36}),(0,A.createElement)("h3",{ref:te,tabIndex:-1},e.name)),(0,A.createElement)(xo,{provider:g,period:h,setPeriod:u,usageError:S}),!e.archived&&(0,A.createElement)("section",{className:"gb-pr-section"},(0,A.createElement)("h4",null,e.custom?"\u81EA\u5B9A\u4E49 ACP":"\u672C\u673A CLI"),(0,A.createElement)("div",{className:"bt-set-card gb-pr-box"},e.custom?(0,A.createElement)(A.Fragment,null,(0,A.createElement)("code",{className:"gb-pr-path"},[e.command,...e.args??[]].join(" ")),I?(0,A.createElement)(o,{initial:e,close:()=>$(!1),submit:re=>s("local-agent-update",{id:e.id,...re})}):(0,A.createElement)("div",{className:"gb-pr-actions"},(0,A.createElement)(ct,{"data-agent-action":"edit-custom",disabled:i||d,onClick:()=>$(!0)},"\u7F16\u8F91"),(0,A.createElement)(ct,{"data-agent-action":"remove-custom",disabled:i||d,onClick:async()=>{if(!G)return V(!0);await r("remove-custom",{id:e.id})&&a()}},G?"\u786E\u8BA4\u79FB\u9664":"\u79FB\u9664"),G&&(0,A.createElement)(ct,{onClick:()=>V(!1)},"\u53D6\u6D88"))):(0,A.createElement)(A.Fragment,null,(0,A.createElement)("div",{className:"gb-pr-inline"},(0,A.createElement)("strong",null,e.installed?"\u5DF2\u68C0\u6D4B\u5230":"\u672A\u68C0\u6D4B\u5230"),e.version&&(0,A.createElement)("span",{className:"gb-pr-muted"},e.version)),(0,A.createElement)("code",{className:"gb-pr-path"},e.path||e.command),!e.installed&&(0,A.createElement)("div",{className:"gb-pr-hint"},"\u5B89\u88C5 CLI \u540E\u5237\u65B0\uFF0C\u5373\u53EF\u5728\u672C\u673A\u4F7F\u7528\u3002 ",(0,A.createElement)("a",{href:ja(e.kind),target:"_blank",rel:"noreferrer"},e.kind?"\u5B89\u88C5\u6307\u5357":"\u67E5\u770B ACP \u5B89\u88C5\u76EE\u5F55")),(0,A.createElement)("div",{className:"gb-pr-actions"},(0,A.createElement)(ct,{"data-agent-action":"refresh",disabled:i,onClick:c},"\u5237\u65B0\u68C0\u6D4B"),!e.accounts&&e.installed&&e.signIn&&e.signedIn!==!0&&(0,A.createElement)(ct,{"data-agent-action":"sign-in",onClick:()=>{_?(x(""),R(!0)):x(e.signIn)}},"\u767B\u5F55")),typeof e.signedIn=="boolean"&&(0,A.createElement)("span",{className:"gb-pr-muted"},e.signedIn?"CLI \u5DF2\u767B\u5F55":"CLI \u672A\u767B\u5F55"),w&&(0,A.createElement)(Dc,{value:w}),E&&_&&(0,A.createElement)(m,{route:e.route,name:e.name,command:e.signIn,onDone:()=>{c()},onClose:()=>R(!1)})))),e.accounts?(0,A.createElement)(Ap,{row:e,change:r,busy:i,readOnly:d,enabled:p,SignIn:m,refresh:c,openSandboxSettings:v,usageProps:{client:b,route:e.route,consumption:g,period:h}}):(0,A.createElement)(yo,{client:b,route:e.route,accountId:null,consumption:g,period:h,disabled:!e.installed,readOnly:d}),(0,A.createElement)(xo,{provider:g,period:h,history:!0,accountList:e.accounts?.accounts??[]}))}function Lp({rows:e,AgentLogo:t,select:o,focusRoute:a}){return(0,A.createElement)("ul",{className:"bt-set-card gb-pr-list"},e.map(n=>{let r=n.accounts,s=r?.defaultAvailable!==!1&&r?.accounts.find(p=>p.id===r.defaultAccountId),i=n.builtin?N("Built-in agent"):s?.id?"\u9996\u9009 \xB7 "+s.name:s?.identity?.email||n.path||(n.custom?n.command:"\u672C\u673A\u672A\u68C0\u6D4B\u5230 CLI"),d=typeof n.signedIn=="boolean"?n.signedIn?"\u672C\u673A\u5DF2\u767B\u5F55":"\u672C\u673A\u672A\u767B\u5F55":"",c=String(n.version??"").replace(/\s*\([^)]*\)\s*$/u,"").trim();return(0,A.createElement)("li",{key:n.route},(0,A.createElement)("button",{type:"button",className:"gb-pr-row","data-provider-route":n.route,ref:p=>{p&&a.current===n.route&&(p.focus(),a.current=null)},onClick:()=>o(n.route)},(0,A.createElement)(t,{route:n.route,name:n.name,size:30}),(0,A.createElement)("span",{className:"gb-pr-copy"},(0,A.createElement)("span",{className:"gb-pr-name"},n.name,c&&(0,A.createElement)("small",{className:"gb-pr-version"},c)),(0,A.createElement)("small",{className:"gb-pr-subtitle",title:i},i)),(0,A.createElement)("span",{className:"gb-pr-row-end"},n.accountCount?n.accountCount+" \u4E2A\u9694\u79BB\u8D26\u53F7":d,(0,A.createElement)("span",{"aria-hidden":!0},"\u203A"))))}))}function Mc({client:e,call:t,builtins:o,AgentLogo:a,AgentForm:n,readOnly:r,SignIn:s,initialSection:i="providers",initialRoute:d="",onNavigate:c,openSandboxSettings:p,builtin:b,builtinSettings:g}){let[h,u]=(0,A.useState)(null),[S,m]=(0,A.useState)(null),[v,w]=(0,A.useState)(!1),[x,E]=(0,A.useState)(""),[R,_]=(0,A.useState)(""),[I,$]=(0,A.useState)(!1),[G,V]=(0,A.useState)(!0),[te,Z]=(0,A.useState)("week"),re=!!(b&&d===b.route),ie=Ai(t,i==="usage"||!!(d&&!re)),Ee=(0,A.useRef)(null),ne=(0,A.useRef)(null),pe=(0,A.useRef)(0),Pe=(0,A.useRef)(!1),ke=(0,A.useRef)(!1),De=(0,A.useCallback)(async(q=!1)=>{let K=++pe.current;V(!0);let[ee,Oe]=await Promise.allSettled([t(q?"local-agent-refresh":"local-agents"),e.dispatch({action:"provider-accounts"})]);!ke.current||K!==pe.current||(ee.status==="fulfilled"&&u(ee.value),Oe.status==="fulfilled"&&m(Oe.value),_([ee,Oe].filter(Le=>Le.status==="rejected").map(Le=>Pc(Le.reason)).join(" \xB7 ")),V(!1))},[e,t]);(0,A.useEffect)(()=>{if(re){ne.current?.focus();return}return ke.current=!0,De(),()=>{ke.current=!1,pe.current++}},[De,re]);async function Ie(q,K){await t(q,K),await De()}async function Ve(q,K={}){if(!(Pe.current||r)){Pe.current=!0,$(!0),_("");try{if(q==="remove-custom")return await Ie("local-agent-remove",K),!0;let ee=await e.dispatch({action:q,...K});return ke.current?(q==="provider-account-login"||(++pe.current,m(ee),V(!1),window.dispatchEvent(new Event(Rn))),ee):void 0}catch(ee){ke.current&&_(Pc(ee))}finally{Pe.current=!1,ke.current&&$(!1)}}}let me=Ma(o,h,S),Se=ie.usage?.providers?.find(q=>q.route===d),Me=Ii(d,me,Se),O=x.trim().toLowerCase(),y=(b?[{...b,builtin:!0},...me]:me).filter(q=>[q.name,q.route,q.command].some(K=>K?.toLowerCase().includes(O))),k=y.filter(q=>q.builtin||q.installed||q.isolated||q.custom||q.kind),P=y.filter(q=>!k.includes(q)),M=q=>c(i,q),Q=()=>{Ee.current=d,M("")},le=()=>De(!0),ve=q=>(0,A.createElement)(Lp,{rows:q,AgentLogo:a,select:M,focusRoute:Ee});return(0,A.createElement)("div",{className:"gb-providers","data-godbot-provider-agents":!0},(0,A.createElement)("style",null,Ln),re?(0,A.createElement)("section",{className:"gb-pr-detail","data-provider-detail":b.route,"aria-label":b.name},(0,A.createElement)("button",{type:"button",className:"gb-pr-back",onClick:Q,"aria-label":N("Back to local agents")},(0,A.createElement)(to,{name:"back",size:15}),N("Local agents")),(0,A.createElement)("div",{className:"gb-pr-title"},(0,A.createElement)(a,{route:b.route,name:b.name,size:36}),(0,A.createElement)("h3",{ref:ne,tabIndex:-1},b.name)),g()):(0,A.createElement)(A.Fragment,null,R&&(0,A.createElement)("div",{role:"alert",className:"bt-error"},R," ",(0,A.createElement)(ct,{onClick:()=>De(),disabled:G},"\u91CD\u8BD5")),!Me&&(0,A.createElement)("div",{className:"gb-pr-periods",role:"group","aria-label":"\u672C\u5730 Agent \u89C6\u56FE"},["providers","usage"].map(q=>(0,A.createElement)("button",{key:q,type:"button","data-agent-action":q,"aria-pressed":i===q,onClick:()=>c(q,"")},q==="usage"?"\u7528\u91CF":"\u63D0\u4F9B\u5546"))),Me?(0,A.createElement)(Rp,{key:d,row:Me,AgentLogo:a,AgentForm:n,back:Q,section:i,change:Ve,customAction:Ie,busy:I||G,readOnly:r,refresh:le,SignIn:s,enabled:S?.enabled,client:e,consumption:Se,period:te,setPeriod:Z,usageError:ie.error,openSandboxSettings:p}):i==="usage"?(0,A.createElement)(Ri,{rows:me,usage:ie,period:te,setPeriod:Z,select:M,client:e,readOnly:r,AgentLogo:a,focusRoute:Ee}):(0,A.createElement)(A.Fragment,null,(0,A.createElement)("div",{className:"gb-pr-heading"},(0,A.createElement)("h3",null,"\u672C\u5730 Agent"),(0,A.createElement)("div",{className:"gb-pr-actions"},(0,A.createElement)(ct,{"data-agent-action":"refresh",onClick:le,disabled:G||I},G?"\u6B63\u5728\u68C0\u6D4B\u2026":"\u5237\u65B0"),!r&&h?.available!==!1&&(0,A.createElement)(ct,{"data-agent-action":"add-custom",onClick:()=>w(!0),disabled:v||I},"\u6DFB\u52A0\u81EA\u5B9A\u4E49 Agent"))),v&&(0,A.createElement)("div",{className:"bt-set-card gb-pr-box"},(0,A.createElement)(n,{close:()=>w(!1),submit:q=>Ie("local-agent-add",q)})),(0,A.createElement)("div",{className:"gb-pr-toolbar"},(0,A.createElement)("input",{type:"search",className:"bt-input",placeholder:"\u641C\u7D22\u63D0\u4F9B\u5546","aria-label":"\u641C\u7D22\u63D0\u4F9B\u5546",value:x,onChange:q=>E(q.target.value)})),!h&&G?(0,A.createElement)("p",{className:"gb-pr-muted",role:"status"},"\u6B63\u5728\u8BFB\u53D6\u672C\u673A Agent\u2026"):(0,A.createElement)(A.Fragment,null,h?.available===!1&&(0,A.createElement)("p",{className:"gb-pr-muted"},"\u5F53\u524D DSH \u65E0\u6CD5\u6CE8\u518C\u672C\u5730 Agent \u8DEF\u7531\u3002"),k.length>0&&ve(k),P.length>0&&(O?ve(P):(0,A.createElement)("details",{className:"gb-pr-missing"},(0,A.createElement)("summary",null,"\u5176\u4ED6\u5185\u7F6E\u63D0\u4F9B\u5546\uFF08"+P.length+"\uFF09"),ve(P))),!y.length&&(0,A.createElement)("p",{className:"gb-pr-muted"},"\u6CA1\u6709\u5339\u914D\u7684\u63D0\u4F9B\u5546\u3002")))))}var _c=`
.gb-sandbox-binding{display:grid;gap:10px;min-width:0}
.gb-sandbox-binding h3{margin:0;color:var(--bt-ink);font-size:14px}
.gb-sandbox-fields{display:grid;gap:9px;min-width:0}
.gb-sandbox-fields .gb-field,.gb-sandbox-binding>.gb-field{display:grid;gap:5px;min-width:0;font-size:13px}
.gb-sandbox-fields select,.gb-sandbox-binding select{box-sizing:border-box;width:100%;min-width:0;min-height:32px;color:var(--bt-ink);background:var(--bt-main);border:1px solid var(--bt-line-2);border-radius:7px;padding:4px 7px;font:inherit}
.gb-sandbox-binding{padding:12px;border:1px solid var(--bt-line-2);border-radius:10px}
.gb-sandbox-binding>button{justify-self:start}
`;var rt=_e(qe(),1);function jc({bot:e,roster:t,actions:o,useLocalAgents:a,runModeNotes:n,avatarAfter:r,AgentLogo:s}){let{agents:i,known:d,scanning:c}=a(!0,o),[p,b]=(0,rt.useState)(""),[g,h]=(0,rt.useState)(""),[u,S]=(0,rt.useState)(!1),[m,v]=(0,rt.useState)(""),{traits:w,reset:x,onPickEffort:E,onPickOption:R}=Lr();if(!d)return(0,rt.createElement)("p",{className:"bt-model-choice-provider",role:"status"},"\u6B63\u5728\u68C0\u67E5\u672C\u673A Agent CLI\u2026");if(!i.length)return null;let _=i.find(V=>V.route===p),I=V=>(t.models??[]).find(te=>te.ref===V+"/default")?.name||"CLI \u9ED8\u8BA4\u6A21\u578B",$=V=>{V!==g&&x(),h(V)};async function G(){if(!(!_||_.disabled||c||u)){S(!0),v("");try{await o.godbot.changeProvider(e,_,g,o,r,w)}catch(V){v(V?.message||String(V))}finally{S(!1)}}}return(0,rt.createElement)("section",{className:"bt-model-chips","aria-label":"\u4F7F\u7528\u672C\u673A Agent"},(0,rt.createElement)("div",{className:"bt-model-choice-group"},(0,rt.createElement)("div",{className:"bt-model-choice-provider"},"\u4F7F\u7528\u672C\u673A Agent"),(0,rt.createElement)("div",{className:"bt-model-choice-chips"},i.map(V=>(0,rt.createElement)("button",{key:V.route,type:"button",className:"bt-model-chip",disabled:u||c||V.disabled,title:V.reason||V.accountLabel,"aria-pressed":p===V.route,onClick:()=>{b(V.route),$(V.route+"/default"),v("")}},(0,rt.createElement)(s,{route:V.route,name:V.name,size:18}),V.name," \xB7 ",V.reason||V.accountLabel||I(V.route),V.signedIn===!1?" \xB7 \u672A\u767B\u5F55":null))),_&&(0,rt.createElement)("div",{className:"bt-runmode-confirm"},!_.accountId&&!e.accountProfileId?(0,rt.createElement)(Or,{bot:{id:e.id,name:e.name,model:g,...w},roster:t,actions:o,wide:!0,inline:!0,onPick:$,onPickEffort:E,onPickOption:R}):null,(0,rt.createElement)("ul",{className:"bt-runmode-notes"},n({bot:e,roster:t,target:g,agent:_}).map(V=>(0,rt.createElement)("li",{key:V},V))),(0,rt.createElement)("button",{type:"button",className:"bt-send",disabled:u,onClick:G},u?"\u6B63\u5728\u4FDD\u5B58\u2026":"\u4F7F\u7528 "+_.name)),m&&(0,rt.createElement)("p",{role:"alert",className:"bt-model-error"},m)))}var ue=_e(qe(),1);var Op=2e3,Bp=1600,Pp=24,zc=`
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
`;function Dp({since:e}){let[t,o]=(0,ue.useState)(Date.now);return(0,ue.useEffect)(()=>{let a=setInterval(()=>o(Date.now()),1e3);return()=>clearInterval(a)},[]),Number.isFinite(e)?(0,ue.createElement)("span",{className:"gb-background-clock",title:new Date(e).toLocaleString()},N("Running for {time}",{time:Ja(Math.max(1e3,t-e))})):null}function Mp({text:e,label:t}){let[o,a]=(0,ue.useState)(!1);return(0,ue.useEffect)(()=>{if(!o)return;let n=setTimeout(()=>a(!1),Bp);return()=>clearTimeout(n)},[o]),(0,ue.createElement)("button",{type:"button",className:"gb-background-action",onClick:()=>{Ds(e).then(()=>a(!0),()=>{})}},o?N("Copied"):t)}function _p({actions:e,sessionId:t,task:o,open:a}){let[n,r]=(0,ue.useState)(a),[s,i]=(0,ue.useState)({}),[d,c]=(0,ue.useState)(0),p=(0,ue.useRef)(null),b=(0,ue.useRef)(!0);(0,ue.useEffect)(()=>{if(!n)return;let h=0,u=new AbortController,S=async()=>{try{let m=await e.backgroundOutput(t,o.id,u.signal);i({answer:m})}catch(m){if(u.signal.aborted)return;i(v=>({answer:v.answer,failed:m?.message||N("Could not read the output")}));return}u.signal.aborted||(h=setTimeout(S,Op))};return S(),()=>{u.abort(),clearTimeout(h)}},[n,t,o.id,d]),(0,ue.useLayoutEffect)(()=>{let h=p.current;h&&b.current&&(h.scrollTop=h.scrollHeight)},[s.answer?.output]);let g=s.answer;return(0,ue.createElement)("details",{className:"gb-background-output",open:n,onToggle:h=>r(h.currentTarget.open)},(0,ue.createElement)("summary",null,N("Recent output")),n&&(g===void 0&&!s.failed?(0,ue.createElement)("p",{className:"gb-background-note",role:"status"},N("Loading\u2026")):(0,ue.createElement)("div",{className:"gb-background-section"},g!==void 0&&(0,ue.createElement)("pre",{ref:p,className:"gb-execution-code",tabIndex:0,"data-gb-background-output":o.id,onScroll:h=>{let u=h.currentTarget;b.current=u.scrollHeight-u.scrollTop-u.clientHeight<Pp}},g.output===""?N("No output yet"):g.output),g?.truncated&&(0,ue.createElement)("p",{className:"gb-background-note"},N("Showing the last {size} of {total}",{size:mo(g.shownBytes),total:mo(g.totalBytes)})),s.failed&&(0,ue.createElement)("p",{className:"gb-background-error",role:"alert"},s.failed," ",(0,ue.createElement)("button",{type:"button",className:"gb-background-action",onClick:()=>c(h=>h+1)},N("Retry"))))))}function jp({actions:e,sessionId:t,task:o}){let[a,n]=(0,ue.useState)("idle"),[r,s]=(0,ue.useState)(""),i=async()=>{n("stopping"),s("");try{await e.stopBackgroundTask(t,o.id)}catch(d){s(d?.message||N("Could not stop the task")),n("idle")}};return(0,ue.createElement)("div",{className:"gb-background-stop"},a==="confirm"&&(0,ue.createElement)("p",null,N("Stopping ends the command. The Bot is told and may reply.")),a==="idle"&&(0,ue.createElement)("button",{type:"button",className:"gb-background-action","data-danger":"","data-gb-background-stop":o.id,onClick:()=>n("confirm")},N("Stop task")),a==="confirm"&&(0,ue.createElement)("button",{type:"button",className:"gb-background-action","data-danger":"","data-gb-background-confirm":o.id,onClick:i},N("Confirm stop")),a==="confirm"&&(0,ue.createElement)("button",{type:"button",className:"gb-background-action",onClick:()=>n("idle")},N("Cancel")),a==="stopping"&&(0,ue.createElement)("button",{type:"button",className:"gb-background-action",disabled:!0},N("Stopping\u2026")),r&&(0,ue.createElement)("p",{className:"gb-background-error",role:"alert"},r))}function zp({actions:e,sessionId:t,task:o,outputOpen:a,readOnly:n}){let r=ss(o.kind,N),s=is(o,N);return(0,ue.createElement)("li",{className:"gb-background-task","data-kind":o.kind,"data-gb-background-task":o.id},(0,ue.createElement)("div",{className:"gb-background-head"},(0,ue.createElement)("span",{className:"gb-background-kind"},r),(0,ue.createElement)("span",{className:"gb-background-title"},s),o.agent&&(0,ue.createElement)("span",{className:"gb-background-agent"},o.agent),(0,ue.createElement)(Dp,{since:o.since})),o.command&&(0,ue.createElement)("section",{className:"gb-background-section"},(0,ue.createElement)("header",null,(0,ue.createElement)("h4",null,N("Command")),(0,ue.createElement)(Mp,{text:o.command,label:N("Copy command")})),(0,ue.createElement)("pre",{className:"gb-execution-code",tabIndex:0,"data-gb-background-command":o.id},o.command)),o.output&&(0,ue.createElement)(_p,{actions:e,sessionId:t,task:o,open:a}),o.stop&&!n&&(0,ue.createElement)(jp,{key:o.id,actions:e,sessionId:t,task:o}))}function $c({sessionId:e,useWork:t,readOnly:o,actions:a}){let n=t(i=>JSON.stringify(i.background?.[e]??[])),r=(0,ue.useMemo)(()=>rs({background:{[e]:JSON.parse(n)}},e),[n,e]),s=r.length===1;return(0,ue.createElement)(Vt,{title:N("Background tasks"),close:a.closeBackgroundTasks,closeLabel:N("Close"),wide:!0},(0,ue.createElement)("div",{className:"gb-background","data-gb-background-tasks":e},(0,ue.createElement)("p",{className:"gb-background-note",role:"status"},r.length===0?N("All background tasks have ended"):N("Replies when done")),r.length>0&&(0,ue.createElement)("ul",{className:"gb-background-list"},r.map(i=>(0,ue.createElement)(zp,{key:i.id,actions:a,sessionId:e,task:i,outputOpen:s,readOnly:o})))))}var tt=_e(qe(),1);function $p({source:e,retry:t,navigation:o}){let a=(0,tt.useSyncExternalStore)(e.subscribe,e.read,e.read),n=(0,tt.useId)();if(!a)return null;let r=a.mode==="starting";return(0,tt.createElement)("div",{className:"gb-theme gb-runtime","data-godbot-runtime":a.mode},(0,tt.createElement)("dialog",{open:!0,className:"gb-modal","aria-labelledby":n,"aria-busy":r||void 0},(0,tt.createElement)("header",{className:"gb-modal-head"},(0,tt.createElement)("img",{className:"gb-runtime-mark",src:ca,alt:""}),(0,tt.createElement)("h2",{id:n},"Godbot \u56E2\u961F")),(0,tt.createElement)("div",{className:"gb-modal-body"},r?(0,tt.createElement)("p",{className:"gb-runtime-lead",role:"status"},(0,tt.createElement)("span",{className:"gb-runtime-spin","aria-hidden":!0}),"\u6B63\u5728\u8FDE\u63A5\u56E2\u961F\u5DE5\u4F5C\u53F0\u2026"):(0,tt.createElement)("p",{className:"gb-runtime-lead"},"\u56E2\u961F\u5DE5\u4F5C\u53F0\u6682\u65F6\u65E0\u6CD5\u6253\u5F00"),r?a.message&&(0,tt.createElement)("small",null,a.message):(0,tt.createElement)("p",{className:"gb-modal-note",role:"alert"},a.message||"\u6CA1\u6709\u6536\u5230 Godbot Host \u7684\u8FD0\u884C\u72B6\u6001\u3002"),(0,tt.createElement)("div",{className:"gb-modal-actions"},(0,tt.createElement)("button",{type:"button",onClick:o.back},"\u8FD4\u56DE dsh"),!r&&(0,tt.createElement)("button",{type:"button",className:"gb-modal-primary",onClick:t},"\u91CD\u65B0\u8FDE\u63A5")))))}function Uc(e,t,o,a){let n={mode:"starting"},r=!0,s,i,d=0,c=new Set,p={read:()=>n,subscribe(u){return c.add(u),()=>c.delete(u)}};function b(u){n=u;for(let S of c)S()}let g=e.slots.inject("shell.overlay",()=>e.slots.register({name:"shell.overlay",id:"godbot-runtime",order:100},()=>(0,tt.createElement)($p,{source:p,navigation:o,retry:h})));async function h(){clearTimeout(s),i?.(),i=void 0;let u=++d;b({mode:"starting"});try{let S=await t.snapshot();if(!r||u!==d)return;let m=S.workspaceRuntime??{mode:"unavailable",message:"\u5F53\u524D Godbot Host \u5C1A\u672A\u63D0\u4F9B\u56E2\u961F\u8FD0\u884C\u72B6\u6001\u3002"};m.mode==="embedded"?i=a(v=>{r&&b(v?{mode:"unavailable",message:v.message}:null)}):(b(m),m.mode==="starting"&&(s=setTimeout(h,1300)))}catch(S){r&&u===d&&b({mode:"unavailable",message:S.message||String(S)})}}return h(),()=>{r=!1,clearTimeout(s),i?.(),g(),c.clear()}}function Fc(e,t){let o=!0;return(a,n)=>{let r=i=>i&&(a.byId[i]||a.roomsById[i]||a.agentOf[i]);if(!o)return n??a.mainBotId;o=!1;let s=a.byId[e];return s?s.sessionId??s.id??e:[e,n,t].find(r)??a.mainBotId}}var ze=_e(qe(),1);var Be=_e(qe(),1);var qc={dailyTokens:"\u6BCF\u65E5 token",monthlyTokens:"\u6BCF\u6708 token",dailyUsd:"\u6BCF\u65E5\u4F30\u7B97\u7F8E\u5143",monthlyUsd:"\u6BCF\u6708\u4F30\u7B97\u7F8E\u5143"};function Wc({client:e,bots:t,models:o}){let[a,n]=(0,Be.useState)("profile"),[r,s]=(0,Be.useState)(null),[i,d]=(0,Be.useState)(""),[c,p]=(0,Be.useState)(!1);async function b(h,u){p(!0),d("");try{let S=await e.dispatch({action:u?"budget.configure":"budget.view",subject:h,settings:u});s(S),n(h)}catch(S){d(S.message)}finally{p(!1)}}(0,Be.useEffect)(()=>{b("profile")},[e]);let g=r?.settings;return(0,Be.createElement)("div",{className:"gb-card"},(0,Be.createElement)("form",{className:"gb-form",onSubmit:h=>{h.preventDefault(),b(new FormData(h.currentTarget).get("subject"))}},je("\u9002\u7528\u8303\u56F4",(0,Be.createElement)("select",{name:"subject",defaultValue:a,required:!0},(0,Be.createElement)("option",{value:"profile"},"\u6574\u4E2A profile"),t.map(h=>(0,Be.createElement)("option",{key:h.id,value:h.id},h.name)))),(0,Be.createElement)("button",{disabled:c},"\u67E5\u770B\u7528\u91CF\u4E0E\u8BBE\u7F6E")),i&&(0,Be.createElement)("p",{role:"alert",className:"gb-error"},i),g&&(0,Be.createElement)("form",{key:r.subject+"-"+JSON.stringify(g),className:"gb-form",onSubmit:h=>{h.preventDefault();try{let u=new FormData(h.currentTarget),S={stops:u.get("stops")};for(let v of Object.keys(qc))u.get(v)&&(S[v]=Number(u.get(v)));a==="profile"&&(S.rates=JSON.parse(u.get("rates")||"{}"));let m=o.find(v=>v.provider+"/"+v.model===u.get("backup"));m&&(S.backup={provider:m.provider,model:m.model}),b(a,S)}catch(u){d(u.message)}}},(0,Be.createElement)("p",null,"UTC \u4ECA\u65E5 "+r.daily.tokens+" token \xB7 \u672C\u6708 "+r.monthly.tokens+" token \xB7 \u5DF2\u5B9A\u4EF7\u90E8\u5206\u7EA6 $"+r.monthly.estimatedUsd.toFixed(4)),(0,Be.createElement)("p",null,"\u672C\u6708\u672A\u5B9A\u4EF7 "+r.monthly.unpricedCalls+" \u6B21\uFF0C\u672A\u62A5\u544A\u7528\u91CF "+r.monthly.unreported+" \u8F6E\u3002"),...(r.deferred??[]).map(h=>(0,Be.createElement)("p",{key:h.id},h.status==="unknown"?"\u6295\u9012\u7ED3\u679C\u5F85\u6838\u5BF9 \xB7 "+h.sessionId:"\u5DF2\u6682\u7F13 \xB7 "+h.sessionId+" \xB7 "+h.limit+" \xB7 "+new Date(h.resetsAt).toLocaleString())),...(r.fallback??[]).map(h=>(0,Be.createElement)("p",{key:h.from},h.active?h.from+" \u989D\u5EA6\u5DF2\u7528\u5C3D\uFF0C\u6B63\u5728\u4F7F\u7528 "+h.backup+"\u3002\u4E0B\u6B21\u5C1D\u8BD5\u539F\u6A21\u578B "+new Date(h.until).toLocaleString():h.recoveredAt?"\u5DF2\u6062\u590D "+h.from+" \xB7 "+new Date(h.recoveredAt).toLocaleString():"\u7B49\u5F85\u4E0B\u4E00\u6B21\u8C03\u7528\u6838\u5BF9 "+h.from)),...Object.entries(qc).map(([h,u])=>(0,Be.createElement)("label",{key:h,className:"gb-field"},u,(0,Be.createElement)("input",{name:h,type:"number",min:0,step:h.endsWith("Usd")?"any":"1",defaultValue:g[h]??"",placeholder:"\u65E0\u9650\u5236"}))),je("\u8FBE\u5230\u4E0A\u9650\u65F6\u6682\u505C",(0,Be.createElement)("select",{name:"stops",defaultValue:g.stops??"unattended"},(0,Be.createElement)("option",{value:"unattended"},"\u65E0\u4EBA\u503C\u5B88\u7684\u65B0\u4EFB\u52A1"),(0,Be.createElement)("option",{value:"all"},"\u6240\u6709\u65B0\u4EFB\u52A1"))),a==="profile"?je("\u6A21\u578B\u4F30\u4EF7\uFF08\u6BCF\u767E\u4E07 token \u7F8E\u5143\uFF09",(0,Be.createElement)("textarea",{name:"rates",defaultValue:JSON.stringify(g.rates??{},null,2),placeholder:'{"provider/model":{"input":1,"output":2}}'})):je("\u786E\u8BA4\u6A21\u578B\u989D\u5EA6\u8017\u5C3D\u65F6\u4F7F\u7528",(0,Be.createElement)("select",{name:"backup",defaultValue:g.backup?g.backup.provider+"/"+g.backup.model:""},(0,Be.createElement)("option",{value:""},"\u7B49\u5F85\u539F\u6A21\u578B\u6062\u590D"),...o.filter(h=>!h.provider.startsWith("local-")).map(h=>{let u=h.provider+"/"+h.model;return(0,Be.createElement)("option",{key:u,value:u},u)}))),(0,Be.createElement)("button",{disabled:c},"\u4FDD\u5B58\u7528\u91CF\u7B56\u7565")))}var Re=_e(qe(),1);function Gc({client:e,team:t}){let[o,a]=(0,Re.useState)(null),[n,r]=(0,Re.useState)(null),[s,i]=(0,Re.useState)(""),[d,c]=(0,Re.useState)(!1),p=(u,S={})=>e.dispatch({action:"automation."+u,teamId:t.id,...S}),b=async()=>a(await p("list")),g=async(u,S)=>{c(!0),i(""),r(null);try{let m=await p(u,S);m.token&&r(m),await b()}catch(m){i(m.message)}finally{c(!1)}},h=(u,S,...m)=>(0,Re.createElement)("form",{className:"gb-form",onSubmit:v=>{v.preventDefault(),d||g(u,S(new FormData(v.currentTarget)))}},...m);return(0,Re.createElement)("details",{className:"gb-card",onToggle:u=>{u.currentTarget.open?b().catch(S=>i(S.message)):r(null)}},(0,Re.createElement)("summary",null,"CI \u51ED\u636E"),(s||o?.listenError)&&(0,Re.createElement)("p",{role:"alert",className:"gb-error"},s||o.listenError),o?.url&&(0,Re.createElement)("p",null,"GODBOT_URL ",(0,Re.createElement)("code",null,o.url)),h("grant",u=>({label:u.get("name"),scopes:u.getAll("scope"),targetId:u.get("targetId")}),je("\u51ED\u636E\u540D\u79F0",(0,Re.createElement)("input",{name:"name",required:!0})),je("\u51ED\u636E\u6267\u884C\u76EE\u6807",(0,Re.createElement)("select",{name:"targetId"},(0,Re.createElement)("option",{value:""},"\u5DE5\u4F5C\u533A\u4EFB\u52A1\u548C\u5DE5\u4F5C\u6D41"),...(o?.targets??[]).map(u=>(0,Re.createElement)("option",{key:u.id,value:u.id},(u.id.startsWith("room/")?"\u7FA4\u804A \xB7 ":"Bot \xB7 ")+u.name)))),bt(...[["run","\u6D3E\u5DE5"],["inspect","\u67E5\u770B\u4E0E\u7B49\u5F85"],["export","\u5BFC\u51FA\u8BC1\u636E"]].map(([u,S])=>(0,Re.createElement)("label",{key:u},(0,Re.createElement)("input",{type:"checkbox",name:"scope",value:u,defaultChecked:!0}),S))),(0,Re.createElement)("button",{type:"submit",disabled:d},"\u7B7E\u53D1\u51ED\u636E")),...(o?.grants??[]).filter(u=>!u.revoked).map(u=>(0,Re.createElement)("div",{key:u.id,className:"gb-row"},(0,Re.createElement)("span",null,u.label+" \xB7 "+u.scopes.join(", ")),Ae("\u64A4\u9500",()=>{g("revoke",{id:u.id})},{disabled:d}))),...(o?.reviews??[]).map(u=>(0,Re.createElement)("section",{key:u.taskId},(0,Re.createElement)("h4",null,u.title+" \xB7 "+u.targetId+" \xB7 R"+u.revision),(0,Re.createElement)("pre",null,u.evidence),h("fullReview",S=>({runId:u.runId,taskId:u.taskId,revision:u.revision,...Object.fromEntries(S)}),je("\u5904\u7406\u51B3\u5B9A",(0,Re.createElement)("select",{name:"decision"},(0,Re.createElement)("option",{value:"accept"},"\u9A8C\u6536\u672C\u9879\u7ED3\u679C"),(0,Re.createElement)("option",{value:"rework"},"\u9000\u56DE\u5E76\u91CD\u65B0\u6267\u884C\u6574\u6B21\u4EFB\u52A1"))),je("\u9A8C\u6536\u610F\u89C1",(0,Re.createElement)("input",{name:"evidence",required:!0})),(0,Re.createElement)("button",{type:"submit",disabled:d},"\u63D0\u4EA4\u9A8C\u6536")))),Ae("\u5237\u65B0 CI \u72B6\u6001",()=>{b().catch(u=>i(u.message))}),n&&(0,Re.createElement)("div",{role:"status"},(0,Re.createElement)("p",null,"\u5C06\u4EE5\u4E0B\u51ED\u636E\u4FDD\u5B58\u5230 GODBOT_TOKEN_FILE\u3002\u4EC5\u663E\u793A\u4E00\u6B21\u3002"),(0,Re.createElement)("code",null,n.url),(0,Re.createElement)("pre",{"data-sensitive":!0},n.token),Ae("\u5DF2\u4FDD\u5B58",()=>r(null))))}var W=_e(qe(),1);var Ye=_e(qe(),1);function Wn(e,t){if(typeof e!="string"||!e.trim())throw new Error(t+" is required");return e.trim()}function Up(e,t){if(!Array.isArray(e.nodes)||!e.nodes.length)throw new Error("A workflow needs at least one node");if(!Array.isArray(e.edges))throw new Error("Workflow edges must be an array");let o=new Map,a=new Map,n=e.nodes.map(d=>{let c=Wn(d?.id,"Node ID");if(o.has(c))throw new Error("Duplicate workflow node ID");if(o.set(c,[]),a.set(c,[]),!t.has(d.ownerId))throw new Error("Workflow node owner does not belong to this team");let p=d.join??"all";if(!["all","any"].includes(p))throw new Error("Workflow join must be all or any");return{id:c,ownerId:d.ownerId,title:Wn(d.title,"Node title"),criteria:Wn(d.criteria,"Acceptance criteria"),join:p}}),r=e.edges.map(d=>{if(!d||!o.has(d.to)||!a.has(d.from))throw new Error("Workflow edge references an unknown node");if(d.from===d.to)throw new Error("A workflow node cannot depend on itself");let c=o.get(d.to);if(c.some(u=>u.from===d.from))throw new Error("Duplicate workflow edge");let{from:p,to:b,when:g}=d;if(!["accepted","contains","not-contains"].includes(g))throw new Error("Unknown workflow edge condition");if(g!=="accepted"&&(typeof d.value!="string"||!d.value.trim()))throw new Error("A text condition needs a value");let h=g==="accepted"?{from:p,to:b,when:g}:{from:p,to:b,when:g,value:d.value};return c.push(h),a.get(p).push(b),h}),s=new Map(n.map(d=>[d.id,o.get(d.id).length])),i=n.filter(d=>!s.get(d.id)).map(d=>d.id);for(let d of i)for(let c of a.get(d))s.set(c,s.get(c)-1),s.get(c)||i.push(c);if(i.length!==n.length)throw new Error("Workflow dependencies contain a cycle");return{name:Wn(e.name,"Workflow name"),nodes:n,edges:r,incoming:o,order:i}}function Vc(e,t){let{name:o,nodes:a,edges:n}=Up(e,t);return{name:o,nodes:a,edges:n}}var Hc="godbot-workflows/v1";function Uo(e,t,o=a=>a){return{name:o(e.name),nodes:e.nodes.map(({id:a,title:n,criteria:r,ownerId:s,join:i})=>{let d=t.get(s);if(!d)throw new Error("\u8BF7\u9009\u62E9\u6BCF\u4E2A\u5DE5\u4F5C\u6D41\u8282\u70B9\u7684\u8D1F\u8D23\u4EBA\u3002");return{id:a,title:o(n),criteria:o(r),ownerId:d,join:i}}),edges:e.edges.map(({from:a,to:n,when:r,value:s})=>r==="accepted"?{from:a,to:n,when:r}:{from:a,to:n,when:r,value:o(s)})}}function Kc(e,t){let o=new Set(e.nodes.map(r=>r.ownerId)),a=new Map,n=[];for(let r of t){if(!o.has(r.id))continue;let s="bot-"+n.length;a.set(r.id,s),n.push({ref:s,name:r.name})}return{format:Hc,bots:n,workflows:[Uo(e,a)]}}function Jc(e){let t=JSON.parse(e);if(![Hc,"godbot-team/v1"].includes(t?.format))throw new Error("\u8BF7\u9009\u62E9 Godbot \u5DE5\u4F5C\u6D41\u6216\u56E2\u961F\u6A21\u677F\u6587\u4EF6\u3002");if(!Array.isArray(t.bots)||!t.bots.length||t.bots.length>256)throw new Error("\u6A21\u677F\u7F3A\u5C11\u6709\u6548\u7684\u6210\u5458\u6E05\u5355\u3002");let o=new Set,a=t.bots.map(({ref:n,name:r})=>{if(typeof n!="string"||!/^[a-z][a-z0-9-]{0,45}$/.test(n)||o.has(n)||typeof r!="string"||!r.trim())throw new Error("\u6A21\u677F\u5305\u542B\u91CD\u590D\u6216\u65E0\u6548\u7684\u6210\u5458\u3002");return o.add(n),{ref:n,name:r}});if(!Array.isArray(t.workflows)||!t.workflows.length||t.workflows.length>100)throw new Error("\u8BF7\u9009\u62E9\u5305\u542B\u5DE5\u4F5C\u6D41\u7684\u6A21\u677F\u6587\u4EF6\u3002");return{bots:a,workflows:t.workflows.map(n=>Vc(n,o))}}function Fp(e,t){let o=Kc(e,t),a=URL.createObjectURL(new Blob([JSON.stringify(o,null,2)],{type:"application/json"})),n=document.createElement("a");n.href=a,n.download="godbot-workflow.json",n.click(),setTimeout(()=>URL.revokeObjectURL(a),1e3)}function Yc({teamId:e,bots:t,workflow:o,client:a,onImported:n}){let[r,s]=(0,Ye.useState)(null),[i,d]=(0,Ye.useState)(0),[c,p]=(0,Ye.useState)(new Map),[b,g]=(0,Ye.useState)(""),[h,u]=(0,Ye.useState)(!1),S=(0,Ye.useRef)(0),m=(0,Ye.useRef)(!1),v=(0,Ye.useRef)(null);(0,Ye.useEffect)(()=>()=>{S.current++},[e]);let w=r?.workflows[i],x=new Set(w?.nodes.map(I=>I.ownerId)),E=r?.bots.filter(I=>x.has(I.ref))??[];async function R(I){let $=++S.current;if(g(""),s(null),!!I)try{if(I.size>4e6)throw new Error("\u6A21\u677F\u6587\u4EF6\u8D85\u8FC7 4 MB\u3002");let G=Jc(await I.text());if($!==S.current)return;s(G),d(0),p(new Map(G.bots.map(V=>[V.ref,t.find(te=>te.name===V.name)?.id??""]))),v.current=null}catch(G){$===S.current&&g(G.message)}}async function _(){if(m.current)return;let I=S.current;m.current=!0,u(!0),g("");try{let $=Uo(w,c),G=JSON.stringify([e,$]);v.current?.key!==G&&(v.current={key:G,id:crypto.randomUUID()});let V=await a.dispatch({action:"workflow.save",teamId:e,...$,requestId:v.current.id});if(I!==S.current)return;await n(V),I===S.current&&s(null)}catch($){I===S.current&&g($.message)}finally{m.current=!1,I===S.current&&u(!1)}}return(0,Ye.createElement)("div",{className:"gb-stack"},bt(o&&Ae("\u5BFC\u51FA\u5DE5\u4F5C\u6D41\u6A21\u677F",()=>{try{Fp(o,t),g("")}catch(I){g(I.message)}}),(0,Ye.createElement)("label",{className:"gb-workflow-file"},"\u5BFC\u5165\u5DE5\u4F5C\u6D41\u6A21\u677F",(0,Ye.createElement)("input",{type:"file",accept:".json,application/json",disabled:h,onChange:I=>{let $=I.target.files[0];I.target.value="",R($)}}))),w&&(0,Ye.createElement)("section",{className:"gb-card gb-form","aria-label":"\u5DE5\u4F5C\u6D41\u6A21\u677F\u9884\u89C8"},(0,Ye.createElement)("h3",null,"\u5BFC\u5165\u5DE5\u4F5C\u6D41"),r.workflows.length>1?je("\u9009\u62E9\u6A21\u677F\u4E2D\u7684\u5DE5\u4F5C\u6D41",(0,Ye.createElement)("select",{value:i,disabled:h,onChange:I=>d(Number(I.target.value))},r.workflows.map((I,$)=>xt(String($),I.name)))):(0,Ye.createElement)("strong",null,w.name),(0,Ye.createElement)("p",null,w.nodes.length+" \u4E2A\u8282\u70B9 \xB7 "+w.edges.length+" \u6761\u8FDE\u7EBF"),E.map(I=>(0,Ye.createElement)("label",{key:I.ref,className:"gb-field"},(0,Ye.createElement)("span",null,I.name+" \u5BF9\u5E94\u7684 Bot"),(0,Ye.createElement)("select",{value:c.get(I.ref)??"",disabled:h,onChange:$=>{let G=$.target.value;p(V=>new Map(V).set(I.ref,G))}},xt("","\u9009\u62E9\u8D1F\u8D23 Bot"),t.map($=>xt($.id,$.name))))),bt(Ae("\u4FDD\u5B58\u5BFC\u5165\u7684\u5DE5\u4F5C\u6D41",_,{className:"gb-primary",disabled:h||E.some(I=>!c.get(I.ref))}),Ae("\u53D6\u6D88\u5BFC\u5165",()=>{s(null),g("")},{disabled:h}))),b&&(0,Ye.createElement)("p",{role:"alert",className:"gb-error"},b))}var Qc=`.gb-workflows { margin-block-end: 14px; }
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
`;var qo={accepted:"\u9A8C\u6536\u901A\u8FC7",contains:"\u9A8C\u6536\u8BC1\u636E\u5305\u542B","not-contains":"\u9A8C\u6536\u8BC1\u636E\u4E0D\u5305\u542B"},Wp={all:"\u5168\u90E8\u6761\u4EF6\u6EE1\u8DB3",any:"\u4EFB\u4E00\u6761\u4EF6\u6EE1\u8DB3"},Vn={pending:"\u5F85\u6D3E\u5DE5",skipped:"\u5DF2\u8DF3\u8FC7","needs-review":"\u5F85\u9A8C\u6536",running:"\u8FD0\u884C\u4E2D",completed:"\u5DF2\u5B8C\u6210"},Xt=()=>({from:"",to:"",when:"accepted",value:""}),Hn=156,gn=58,mn=72,Fo=34,Gn=24;function Gp(e,t){let o=new Map(e.map(b=>[b.id,[]])),a=new Map(e.map(b=>[b.id,0])),n=new Map(e.map(b=>[b.id,0]));for(let b of t)o.get(b.from).push(b.to),a.set(b.to,a.get(b.to)+1);let r=e.filter(b=>!a.get(b.id)).map(b=>b.id);for(let b of r)for(let g of o.get(b))n.set(g,Math.max(n.get(g),n.get(b)+1)),a.set(g,a.get(g)-1),a.get(g)||r.push(g);let s=[];for(let b of e)(s[n.get(b.id)]??=[]).push(b);let i=Math.max(1,...s.map(b=>b.length)),d=new Map;for(let b of t)n.get(b.to)>n.get(b.from)+1&&d.set(b,14+d.size*12);let c=Gn+d.size*12,p=new Map;return s.forEach((b,g)=>{b.forEach((h,u)=>p.set(h.id,{x:Gn+g*(Hn+mn),y:c+(u+(i-b.length)/2)*(gn+Fo)}))}),{positions:p,lanes:d,width:Gn*2+Math.max(1,s.length)*(Hn+mn)-mn,height:Gn+c+i*(gn+Fo)-Fo}}function Vp(e,t,o){if(!e.some(n=>n.id===o.from)||!e.some(n=>n.id===o.to))return"\u8BF7\u9009\u62E9\u8FDE\u7EBF\u7684\u8D77\u70B9\u548C\u7EC8\u70B9\u3002";if(o.from===o.to)return"\u8D77\u70B9\u548C\u7EC8\u70B9\u4E0D\u80FD\u662F\u540C\u4E00\u8282\u70B9\u3002";if(t.some(n=>n.from===o.from&&n.to===o.to))return"\u8FD9\u4E24\u4E2A\u8282\u70B9\u4E4B\u95F4\u5DF2\u6709\u8FDE\u7EBF\u3002";if(o.when!=="accepted"&&!o.value.trim())return"\u8BF7\u8F93\u5165\u8981\u5339\u914D\u7684\u9A8C\u6536\u8BC1\u636E\u6587\u672C\u3002";let a=new Set([o.to]);for(let n of a){if(n===o.from)return"\u6B64\u8FDE\u7EBF\u4F1A\u5F62\u6210\u5FAA\u73AF\uFF0C\u8BF7\u66F4\u6362\u8282\u70B9\u3002";for(let r of t)r.from===n&&a.add(r.to)}return""}function Xc({nodes:e,edges:t,bots:o,selected:a,picking:n,onNode:r,onEdge:s,disabled:i,execution:d}){let{positions:c,lanes:p,width:b,height:g}=(0,W.useMemo)(()=>Gp(e,t),[e,t]),h="gb-arrow-"+(0,W.useId)().replace(/[^a-zA-Z0-9_-]/g,"");return e.length?(0,W.createElement)("div",{className:"gb-flow-scroll",role:"group","aria-label":d?"\u672C\u6B21\u8FD0\u884C\u7684\u8282\u70B9\u56FE":"\u5DE5\u4F5C\u6D41\u8282\u70B9\u56FE",tabIndex:0},(0,W.createElement)("div",{className:"gb-flow-canvas",style:{width:b,height:g}},(0,W.createElement)("svg",{className:"gb-flow-wires",width:b,height:g,"aria-hidden":!0},(0,W.createElement)("defs",null,(0,W.createElement)("marker",{id:h,markerWidth:8,markerHeight:8,refX:7,refY:4,orient:"auto"},(0,W.createElement)("path",{d:"M0,0 L8,4 L0,8 z",fill:"var(--bt-ink-2)"}))),t.map((u,S)=>{let m=c.get(u.from),v=c.get(u.to),w=m.x+Hn,x=m.y+gn/2,E=v.x-3,R=v.y+gn/2,_=p.get(u),I=_===void 0?`M ${w} ${x} C ${w+mn/2} ${x}, ${E-mn/2} ${R}, ${E} ${R}`:`M ${w} ${x} H ${w+12} V ${_} H ${E-12} V ${R} H ${E}`;return(0,W.createElement)("g",{key:u.from+"/"+u.to},(0,W.createElement)("path",{d:I,fill:"none",stroke:"var(--bt-ink-2)",strokeWidth:1.7,strokeDasharray:u.when==="accepted"?void 0:"5 4",markerEnd:"url(#"+h+")"}),(0,W.createElement)("path",{d:I,fill:"none",stroke:"transparent",strokeWidth:14,className:"gb-flow-hit",style:d?{cursor:"default"}:void 0,onClick:()=>{i||s?.(S)}},(0,W.createElement)("title",null,qo[u.when]+(u.value?" \xB7 "+u.value:""))))})),e.map(u=>{let S=c.get(u.id),m=d?.get(u.id),v=u.title||"\u672A\u547D\u540D\u8282\u70B9",w=d?Vn[m?.status]||on(m?.status):o.find(x=>x.id===u.ownerId)?.name??"\u5F85\u6307\u5B9A\u8D1F\u8D23\u4EBA";return Ae((0,W.createElement)("span",null,(0,W.createElement)("strong",null,v),(0,W.createElement)("small",null,w)),()=>r(u.id),{key:u.id,className:"gb-flow-node",style:{left:S.x,top:S.y,width:Hn,height:gn},"aria-label":d?"\u67E5\u770B\u8282\u70B9\u4EFB\u52A1 "+v+" \xB7 "+w:(n?"\u8FDE\u63A5\u5230 ":"\u9009\u62E9\u8282\u70B9 ")+v,"aria-pressed":d?void 0:a===u.id,"data-run-status":m?.status,disabled:i||n===u.id||d&&!m?.taskId})}))):$t("\u6DFB\u52A0\u7B2C\u4E00\u4E2A\u8282\u70B9\uFF0C\u6307\u5B9A\u8D1F\u8D23 Bot\u548C\u9A8C\u6536\u6807\u51C6\u3002")}function Hp({runs:e,workflow:t,tasks:o,onTask:a,activeId:n,onSelect:r}){let s=e.filter(p=>p.workflowId===t.id),i=s.find(p=>p.id===n)??s[0],d=new Set(o.map(p=>p.id)),c=new Map(i?.nodes.map(p=>[p.nodeId,{status:p.status,taskId:d.has(p.taskId)?p.taskId:null}]));return(0,W.createElement)("section",{className:"gb-stack gb-flow-history","aria-label":"\u5DE5\u4F5C\u6D41\u8FD0\u884C\u8BB0\u5F55"},(0,W.createElement)("h3",null,"\u8FD0\u884C\u8BB0\u5F55"),s.length?(0,W.createElement)(W.Fragment,null,je("\u9009\u62E9\u8FD0\u884C\u8BB0\u5F55",(0,W.createElement)("select",{value:i.id,onChange:p=>r(p.target.value)},s.map(p=>xt(p.id,(On(p.createdAt)||p.id.slice(0,8))+" \xB7 v"+p.workflowRevision+" \xB7 "+(Vn[p.status]||on(p.status)))))),(0,W.createElement)("div",{key:"details",className:"gb-stack"},bt(ko(i.status,Vn[i.status]||on(i.status)),(0,W.createElement)("small",null,i.id)),i.definition&&(0,W.createElement)("details",{className:"gb-flow-run-graph"},(0,W.createElement)("summary",null,"\u672C\u6B21\u8FD0\u884C\u7684\u6D41\u7A0B\u56FE"),(0,W.createElement)("small",null,i.name+" \xB7 v"+i.workflowRevision),(0,W.createElement)(Xc,{nodes:i.definition.nodes,edges:i.definition.edges,execution:c,onNode:p=>a(c.get(p).taskId)})),(0,W.createElement)("ul",{className:"gb-flow-run-nodes"},i.nodes.map(p=>{let b=o.find(h=>h.id===p.taskId),g=p.title||b?.title||t.nodes.find(h=>h.id===p.nodeId)?.title||p.nodeId;return(0,W.createElement)("li",{key:p.nodeId},(0,W.createElement)("span",null,g),ko(p.status,Vn[p.status]||on(p.status)),p.taskId&&Ae("\u67E5\u770B\u4EFB\u52A1",()=>a(p.taskId),{"aria-label":"\u67E5\u770B\u4EFB\u52A1 "+g,disabled:!b}))})))):$t("\u8FD9\u4E2A\u5DE5\u4F5C\u6D41\u8FD8\u6CA1\u6709\u8FD0\u884C\u8BB0\u5F55\u3002"))}function Zc({workspace:e,bots:t,tasks:o,client:a,refresh:n,readOnly:r,onTask:s,focusWorkflowId:i,focusRunId:d,onLocate:c}){let[p,b]=(0,W.useState)(null),[g,h]=(0,W.useState)(null),[u,S]=(0,W.useState)(!1),[m,v]=(0,W.useState)(""),[w,x]=(0,W.useState)(Xt),[E,R]=(0,W.useState)(null),[_,I]=(0,W.useState)(""),[$,G]=(0,W.useState)(null),[V,te]=(0,W.useState)(!1),[Z,re]=(0,W.useState)(""),[ie,Ee]=(0,W.useState)(""),[ne,pe]=(0,W.useState)(""),[Pe,ke]=(0,W.useState)(d??""),[De,Ie]=(0,W.useState)(0),[Ve]=(0,W.useState)(()=>{try{return Rt(window.sessionStorage)}catch{return Rt()}}),me=(0,W.useRef)(!1),Se=(0,W.useRef)(!1),Me=(0,W.useRef)(0),O=(0,W.useRef)(!1),T=e.id;(0,W.useEffect)(()=>(me.current=!0,()=>{me.current=!1}),[]),(0,W.useEffect)(()=>{let z=!0,fe;async function Je(){let Ze=Me.current;try{let Qe=await a.dispatch({action:"workflow.list",teamId:T});if(!z||Ze!==Me.current)return;b(Qe),h(St=>St??Qe.workflows.find(it=>it.id===i)??Qe.workflows[0]??null),Ee("")}catch(Qe){z&&Ze===Me.current&&Ee(Qe.message||String(Qe))}finally{z&&(fe=setTimeout(Je,document.hidden?3e4:3500))}}return Je(),()=>{z=!1,clearTimeout(fe)}},[a,T,De,i]);let y=p?.workflows.find(z=>z.id===g?.id),k=u?g:y??g??p?.workflows[0],P=k?.nodes.find(z=>z.id===m)??k?.nodes[0],M=V||r;function Q(){Me.current++,Ie(z=>z+1)}O.current=u&&(g.id||g.name||g.nodes.length);function le(z){v(z?.nodes[0]?.id??""),x(Xt()),R(null),I(""),G(null),re(""),pe(""),ke("")}function ve(z){let fe=z?p.workflows.find(Je=>Je.id===z):{name:"",nodes:[],edges:[]};h(fe),S(!z),le(fe),z&&c?.(z)}function q(z){if(u&&(g.id||g.name||g.nodes.length))return G({id:z});ve(z)}function K(z){M||(S(!0),h({...k,...z}),re(""),pe(""))}function ee(){let z="node-"+crypto.randomUUID(),fe={id:z,title:"\u8282\u70B9 "+(k.nodes.length+1),ownerId:t.find(Je=>Je.id===e.leadId)?.id??t[0]?.id??"",criteria:"",join:"all"};K({nodes:[...k.nodes,fe]}),v(z),I("")}function Oe(z){K({nodes:k.nodes.map(fe=>fe.id===P.id?{...fe,...z}:fe)})}function Le(){let z=k.nodes.filter(fe=>fe.id!==P.id);K({nodes:z,edges:k.edges.filter(fe=>fe.from!==P.id&&fe.to!==P.id)}),v(z[0]?.id??""),j()}function j(){x(Xt()),R(null),I("")}function oe(z){u||K({});let fe=k.edges[z];x({...Xt(),...fe}),R(z),I(""),re("")}function Te(z){_?(x({...Xt(),from:_,to:z}),I(""),re("")):v(z)}function $e(){let z=k.edges.filter((it,ft)=>ft!==E),fe=Vp(k.nodes,z,w);if(fe)return re(fe);let{from:Je,to:Ze,when:Qe}=w,St={from:Je,to:Ze,when:Qe,...Qe==="accepted"?{}:{value:w.value.trim()}};K({edges:E===null?[...z,St]:k.edges.map((it,ft)=>ft===E?St:it)}),j()}async function qt(z,fe,Je){if(!Se.current){Se.current=!0,te(!0),pe(""),re("");try{let Ze={action:z,teamId:T,...fe},Qe=await Ve.begin(Ze),St=await a.dispatch({...Ze,requestId:Qe.id});if(Ve.complete(Qe),!me.current)return;Je(St),Q(),n()}catch(Ze){me.current&&(re(Ze.message||String(Ze)),Q())}finally{Se.current=!1,me.current&&te(!1)}}}function Jn(){if(!k.name.trim())return re("\u8BF7\u8F93\u5165\u5DE5\u4F5C\u6D41\u540D\u79F0\u3002");if(!k.nodes.length)return re("\u8BF7\u81F3\u5C11\u6DFB\u52A0\u4E00\u4E2A\u8282\u70B9\u3002");let z=k.nodes.find(it=>!it.title.trim()||!it.criteria.trim()||!t.some(ft=>ft.id===it.ownerId));if(z)return v(z.id),re("\u8BF7\u586B\u5199\u6240\u9009\u8282\u70B9\u7684\u540D\u79F0\u3001\u8D1F\u8D23\u4EBA\u548C\u9A8C\u6536\u6807\u51C6\u3002");if(w.from||w.to||E!==null)return re("\u8BF7\u5148\u5E94\u7528\u6216\u53D6\u6D88\u6B63\u5728\u7F16\u8F91\u7684\u8FDE\u7EBF\u3002");let{id:fe,revision:Je,name:Ze,nodes:Qe,edges:St}=k;qt("workflow.save",{...fe?{id:fe,expectedRevision:Je}:{},name:Ze.trim(),nodes:Qe,edges:St},it=>{h(it),b(ft=>({workflows:[it,...(ft?.workflows??[]).filter(Ct=>Ct.id!==it.id)],runs:ft?.runs??[]})),S(!1),pe("\u5DF2\u4FDD\u5B58\u5DE5\u4F5C\u6D41 v"+it.revision),c?.(it.id)})}function Yn(){let{id:z,revision:fe}=k;qt("workflow.run",{id:z,expectedRevision:fe},Je=>{b(Ze=>({workflows:Ze.workflows,runs:[Je,...Ze.runs.filter(Qe=>Qe.id!==Je.id)]})),ke(Je.id),pe("\u5DF2\u542F\u52A8\u5DE5\u4F5C\u6D41 v"+fe),c?.(z,Je.id)})}function Wt(z){b(fe=>({workflows:[z,...(fe?.workflows??[]).filter(Je=>Je.id!==z.id)],runs:fe?.runs??[]})),O.current||Se.current?G({id:z.id}):(h(z),S(!1),le(z),c?.(z.id)),Q()}let vt={disabled:M},Gt=()=>[xt("","\u8BF7\u9009\u62E9"),...k.nodes.map(z=>xt(z.id,z.title||"\u672A\u547D\u540D\u8282\u70B9"))],hn=u&&y&&y.revision!==k.revision;function dt(z,fe){u||K({}),x({...w,[z]:fe}),re(""),I("")}return(0,W.createElement)("section",{className:"gb-section gb-stack gb-workflows","aria-label":"\u5DE5\u4F5C\u6D41"},(0,W.createElement)("style",null,Qc),(0,W.createElement)("div",{className:"gb-sectionhead"},(0,W.createElement)("h2",null,"\u5DE5\u4F5C\u6D41"),bt(Ae("\u65B0\u5EFA\u5DE5\u4F5C\u6D41",()=>q(""),{disabled:M||!p||!t.length}),k?.id&&Ae("\u8FD0\u884C\u5DE5\u4F5C\u6D41",Yn,{className:"gb-primary",disabled:M||u||!!w.from||!!w.to}))),(0,W.createElement)("fieldset",{className:"gb-flow-files",disabled:M},(0,W.createElement)(Yc,{teamId:T,bots:t,workflow:p?.workflows.find(z=>z.id===k?.id),client:a,onImported:Wt})),ie&&(0,W.createElement)("div",{className:"gb-alert",role:"alert"},ie," ",Ae("\u91CD\u65B0\u52A0\u8F7D",Q)),!p&&!ie&&$t("\u6B63\u5728\u8BFB\u53D6\u5DE5\u4F5C\u6D41\u2026"),p&&!k&&$t(t.length?"\u8FD8\u6CA1\u6709\u4FDD\u5B58\u7684\u5DE5\u4F5C\u6D41\u3002":"\u5728 Bot \u8BBE\u7F6E\u4E2D\u521B\u5EFA Bot \u540E\u5373\u53EF\u5206\u914D\u5DE5\u4F5C\u6D41\u8282\u70B9\u3002"),p?.workflows.length>0&&je("\u9009\u62E9\u5DE5\u4F5C\u6D41",(0,W.createElement)("select",{value:k?.id||"",disabled:V,onChange:z=>q(z.target.value)},!k?.id&&xt("","\u65B0\u5DE5\u4F5C\u6D41"),p.workflows.map(z=>xt(z.id,z.name)))),$&&(0,W.createElement)("div",{className:"gb-alert",role:"alert"},"\u653E\u5F03\u672A\u4FDD\u5B58\u7684\u66F4\u6539\uFF1F",bt(Ae("\u653E\u5F03\u66F4\u6539",()=>ve($.id)),Ae("\u7EE7\u7EED\u7F16\u8F91",()=>G(null)))),k&&(0,W.createElement)("div",{className:"gb-stack"},je("\u5DE5\u4F5C\u6D41\u540D\u79F0",(0,W.createElement)("input",{...vt,value:k.name,onChange:z=>K({name:z.target.value})})),(0,W.createElement)("div",{className:"gb-sectionhead"},(0,W.createElement)("h3",null,"\u8282\u70B9\u4E0E\u8FDE\u7EBF"),Ae("\u6DFB\u52A0\u8282\u70B9",ee,{disabled:M||!t.length})),_&&bt((0,W.createElement)("p",{role:"status"},"\u8BF7\u9009\u62E9\u8FDE\u7EBF\u7684\u7EC8\u70B9\u8282\u70B9\u3002"),Ae("\u53D6\u6D88\u9009\u62E9",j)),(0,W.createElement)(Xc,{nodes:k.nodes,edges:k.edges,selected:P?.id,bots:t,picking:_,onNode:Te,onEdge:oe,disabled:V}),P&&(0,W.createElement)("div",{className:"gb-flow-panel"},je("\u8282\u70B9\u540D\u79F0",(0,W.createElement)("input",{...vt,value:P.title,onChange:z=>Oe({title:z.target.value})})),je("\u8D1F\u8D23\u4EBA",(0,W.createElement)("select",{...vt,value:P.ownerId,onChange:z=>Oe({ownerId:z.target.value})},t.map(z=>xt(z.id,z.name)))),je("\u9A8C\u6536\u6807\u51C6",(0,W.createElement)("textarea",{...vt,value:P.criteria,rows:2,onChange:z=>Oe({criteria:z.target.value})})),je("\u6C47\u5408\u6761\u4EF6",(0,W.createElement)("select",{...vt,value:P.join??"all",onChange:z=>Oe({join:z.target.value})},Object.entries(Wp).map(([z,fe])=>xt(z,fe)))),bt(Ae("\u4ECE\u6B64\u8282\u70B9\u8FDE\u7EBF",()=>{u||K({}),j(),I(P.id),x({...Xt(),from:P.id})},{disabled:M||k.nodes.length<2}),Ae("\u5220\u9664\u8282\u70B9",Le,{disabled:M,className:"gb-danger"}))),k.nodes.length>1&&(0,W.createElement)("div",{className:"gb-stack gb-flow-links"},(0,W.createElement)("h3",null,"\u8FDE\u7EBF"),k.edges.length>0&&(0,W.createElement)("ul",{className:"gb-flow-edge-list"},k.edges.map((z,fe)=>{let Je=Ze=>k.nodes.find(Qe=>Qe.id===Ze)?.title||"\u672A\u547D\u540D\u8282\u70B9";return(0,W.createElement)("li",{key:z.from+"/"+z.to},Ae(Je(z.from)+" \u2192 "+Je(z.to)+" \xB7 "+qo[z.when]+(z.value?" "+z.value:""),()=>oe(fe),{disabled:M,"aria-pressed":E===fe}))})),(0,W.createElement)("div",{className:"gb-flow-panel"},je("\u8D77\u70B9",(0,W.createElement)("select",{...vt,value:w.from,onChange:z=>dt("from",z.target.value)},Gt())),je("\u7EC8\u70B9",(0,W.createElement)("select",{...vt,value:w.to,onChange:z=>dt("to",z.target.value)},Gt())),je("\u8FDE\u7EBF\u6761\u4EF6",(0,W.createElement)("select",{...vt,value:w.when,onChange:z=>dt("when",z.target.value)},Object.entries(qo).map(([z,fe])=>xt(z,fe)))),w.when!=="accepted"&&je("\u5339\u914D\u6587\u672C",(0,W.createElement)("input",{...vt,value:w.value,onChange:z=>dt("value",z.target.value)})),bt(Ae(E===null?"\u6DFB\u52A0\u8FDE\u7EBF":"\u66F4\u65B0\u8FDE\u7EBF",$e,{disabled:M||!w.from||!w.to}),E!==null&&Ae("\u5220\u9664\u8FDE\u7EBF",()=>{K({edges:k.edges.filter((z,fe)=>fe!==E)}),j()},{disabled:M}),(E!==null||w.from||w.to)&&Ae("\u53D6\u6D88\u8FDE\u7EBF\u7F16\u8F91",j,{disabled:V})))),hn&&(0,W.createElement)("div",{className:"gb-alert",role:"alert"},"\u5DE5\u4F5C\u6D41\u5DF2\u88AB\u66F4\u65B0\u3002",Ae("\u8F7D\u5165\u6700\u65B0\u7248\u672C",()=>q(y.id))),Z&&(0,W.createElement)("p",{className:"gb-alert",role:"alert"},Z),ne&&(0,W.createElement)("p",{role:"status"},ne),u&&bt(Ae("\u4FDD\u5B58\u5DE5\u4F5C\u6D41",Jn,{className:"gb-primary",disabled:M||hn}),k.id&&Ae("\u64A4\u9500\u66F4\u6539",()=>ve(k.id),{disabled:V})),k.id&&!u&&(0,W.createElement)("details",null,(0,W.createElement)("summary",null,"\u4ECE CI \u8FD0\u884C \xB7 v"+k.revision),(0,W.createElement)("code",{className:"gb-flow-command"},"godbot run --workflow "+k.id+" --revision "+k.revision+" --wait")),k.id&&(0,W.createElement)(Hp,{key:k.id,runs:p?.runs??[],workflow:k,tasks:o,activeId:Pe,onTask:s,onSelect:z=>{ke(z),c?.(k.id,z)}})))}var Ge=_e(qe(),1);var Kp={none:"\u672A\u5171\u4EAB",view:"\u67E5\u770B",chat:"\u804A\u5929\u548C\u4E0A\u4F20",manage:"\u7BA1\u7406\u4E0E\u5BA1\u6279"};function ed({team:e,client:t}){let[o,a]=(0,Ge.useState)(null),[n,r]=(0,Ge.useState)(""),[s,i]=(0,Ge.useState)(""),[d,c]=(0,Ge.useState)(!1),p=(u,S={})=>t.dispatch({action:"automation.people."+u,teamId:e.id,...S});async function b(){a(await p("list"))}async function g(u,S){c(!0),i(""),r("");try{let m=await p(u,S);m.url&&r(m.url),await b()}catch(m){i(m.message)}finally{c(!1)}}let h=u=>(0,Ge.createElement)("form",{key:u.id+JSON.stringify(u.permissions),className:"gb-form",onSubmit:S=>{S.preventDefault();let m=new FormData(S.currentTarget),v=[...m].filter(([w,x])=>w!=="oidcEmail"&&x!=="none");g("permissions",{id:u.id,revision:u.revision??0,permissions:Object.fromEntries(v),...o.sso?{oidcEmail:m.get("oidcEmail")}:{}})}},(0,Ge.createElement)("h4",null,u.name),...o.resources.map(S=>je(S.name+" \xB7 "+{native:"\u539F\u751F",bot:"Bot",room:"\u7FA4"}[S.kind],(0,Ge.createElement)("select",{name:S.id,defaultValue:u.permissions[S.id]||"none"},...Object.entries(Kp).map(([m,v])=>(0,Ge.createElement)("option",{key:m,value:m},v))))),(0,Ge.createElement)("button",{type:"submit",disabled:d},"\u4FDD\u5B58\u6743\u9650"),o.sso&&je("\u7EC4\u7EC7\u8D26\u53F7\u90AE\u7BB1",(0,Ge.createElement)("input",{type:"email",name:"oidcEmail",defaultValue:u.oidcEmail??""})),Ae("\u751F\u6210\u65B0\u8BBE\u5907\u9080\u8BF7",()=>{g("invite",{id:u.id})},{disabled:d}),Ae("\u64A4\u9500\u8BE5\u7528\u6237",()=>{g("revoke",{id:u.id})},{disabled:d}));return(0,Ge.createElement)("details",{className:"gb-card",onToggle:u=>{u.currentTarget.open?b().catch(S=>i(S.message)):r("")}},(0,Ge.createElement)("summary",null,"\u591A\u4EBA\u5171\u4EAB\u4E0E\u5BA1\u8BA1"),(0,Ge.createElement)("p",null,"\u6309\u4EBA\u9009\u62E9\u53EF\u89C1\u4F1A\u8BDD\u3002\u5171\u4EAB\u540E\uFF0C\u8BE5\u4F1A\u8BDD\u5DF2\u6709\u7684\u6D88\u606F\u3001\u4EFB\u52A1\u8BC1\u636E\u548C\u9644\u4EF6\u4E5F\u53EF\u8BFB\u53D6\u3002"),s&&(0,Ge.createElement)("p",{role:"alert",className:"gb-error"},s),(0,Ge.createElement)("form",{className:"gb-form",onSubmit:u=>{u.preventDefault();let S=new FormData(u.currentTarget);g("invite",{name:S.get("name"),email:S.get("email")})}},je("\u7528\u6237\u540D\u79F0",(0,Ge.createElement)("input",{name:"name",required:!0,maxLength:100})),o?.sso&&je("\u7EC4\u7EC7\u8D26\u53F7\u90AE\u7BB1",(0,Ge.createElement)("input",{name:"email",type:"email",placeholder:"\u53EF\u9009"})),(0,Ge.createElement)("button",{type:"submit",disabled:d},"\u521B\u5EFA\u4E2A\u4EBA\u9080\u8BF7")),n&&(0,Ge.createElement)("div",{role:"status","data-sensitive":!0},(0,Ge.createElement)("p",null,"\u4E2A\u4EBA\u9080\u8BF7\u53EF\u7528\u4E00\u6B21\uFF0C15 \u5206\u949F\u5185\u6709\u6548\u3002"),(0,Ge.createElement)("code",null,n)),...(o?.people??[]).filter(u=>!u.revoked).map(h),!!o?.audit.length&&(0,Ge.createElement)("details",null,(0,Ge.createElement)("summary",null,"\u64CD\u4F5C\u8BB0\u5F55"),(0,Ge.createElement)("ul",null,...o.audit.map(u=>(0,Ge.createElement)("li",{key:u.id},u.createdAt+" \xB7 "+(o.people.find(S=>S.id===u.actor)?.name??u.actor)+" \xB7 "+u.action+(u.resource?" \xB7 "+u.resource:""))))))}function Jp(e){let[t,o]=(0,ze.useState)(null),[a,n]=(0,ze.useState)(""),[r,s]=(0,ze.useState)(null),[i]=(0,ze.useState)(()=>{try{return Rt(window.sessionStorage)}catch{return Rt()}}),[d,c]=(0,ze.useState)([]),p=(0,ze.useRef)(0),b=(0,ze.useRef)(new Set),g=(0,ze.useRef)(!1),h=(0,ze.useCallback)(async()=>{let S=++p.current;try{let m=await e.dispatch({action:"team-workspace.management"});if(!m?.workspace?.id||!Array.isArray(m.bots)||!Array.isArray(m.tasks))throw new Error("\u5C1A\u672A\u53D6\u5F97 Bot \u56E2\u961F\u7684\u4EFB\u52A1\u677F\u3002");g.current&&S===p.current&&(o(m),n(""))}catch(m){g.current&&S===p.current&&n(m.message||String(m))}},[e]);(0,ze.useEffect)(()=>{g.current=!0;let S,m=!1,v=async()=>{await h(),m||(S=setTimeout(v,document.hidden?8e3:1300))},w=()=>{document.hidden||h()};return v(),document.addEventListener("visibilitychange",w),()=>{g.current=!1,m=!0,p.current++,clearTimeout(S),document.removeEventListener("visibilitychange",w)}},[h]);let u=async(S,m)=>{let v=`${S.action}/${S.taskId??S.id??S.ownerId??""}`;if(b.current.has(v))return{ok:!1};b.current.add(v),c([...b.current]),s(null);let w;try{let x=await i.begin(S);w=await e.dispatch({...S,requestId:x.id}),i.complete(x)}catch(x){return g.current&&s({message:x.message||String(x),retry:()=>u(S,m)}),{ok:!1}}finally{g.current&&await h(),b.current.delete(v),g.current&&c([...b.current])}return g.current&&m?.(w),{ok:!0,value:w}};return{data:t,refresh:h,run:u,offline:a,error:r,clearError:()=>s(null),pending:d.length>0}}function td({client:e,actions:t,page:o,focus:a,readOnly:n}){let{data:r,run:s,refresh:i,pending:d,error:c,offline:p,clearError:b}=Jp(e),g=r?.workspace,h=r?.bots??[],u=!!(n||r?.readOnly),S=v=>t.openWorkBoard({taskId:v});function m(v){t.closeSettings(),t.openSession(v.id)}return(0,ze.createElement)("div",{className:"gb-task-settings gb-stack"},(0,ze.createElement)("div",{className:"gb-row gb-task-toolbar"},o==="tasks"&&(0,ze.createElement)("button",{type:"button",className:"bt-soft bt-soft-sm",onClick:()=>t.openWorkBoard(a?.taskId?{taskId:a.taskId}:{})},"\u6253\u5F00\u5DE5\u4F5C\u770B\u677F"),(0,ze.createElement)("button",{type:"button",className:"bt-soft bt-soft-sm",onClick:i},"\u5237\u65B0"),o==="tasks"&&!u&&(0,ze.createElement)("button",{type:"button",className:"bt-send bt-soft-sm",onClick:()=>t.openSettings("automation",{kind:"workflow"})},"\u5B89\u6392\u5DE5\u4F5C\u6D41")),p&&(0,ze.createElement)("div",{className:"gb-alert",role:"status"},"\u8FDE\u63A5\u4E2D\u65AD\uFF0C\u6B63\u5728\u91CD\u8BD5 \xB7 "+p),c&&(0,ze.createElement)("div",{className:"gb-alert",role:"alert"},(0,ze.createElement)("span",null,c.message),bt(Ae("\u91CD\u8BD5\u539F\u8BF7\u6C42",c.retry),Ae("\u5173\u95ED",b))),g?o==="limits"?!u&&(0,ze.createElement)(Wc,{client:e,bots:h,models:r.dshModels??[]}):(0,ze.createElement)("div",{className:"gb-stack"},(0,ze.createElement)(Bi,{workspace:g,bots:h,tasks:r.tasks,run:s,pending:d,readOnly:u,focusTask:a,openBot:m}),(0,ze.createElement)(Zc,{key:JSON.stringify([a?.workflowId,a?.workflowRunId]),workspace:g,bots:h,tasks:r.tasks,client:e,refresh:i,readOnly:u,focusWorkflowId:a?.workflowId,focusRunId:a?.workflowRunId,onTask:S,onLocate:(v,w)=>t.locationRoute?.navigate(za("tasks",{workflowId:v,workflowRunId:w}))}),!u&&(0,ze.createElement)(Gc,{client:e,team:g}),!u&&(0,ze.createElement)(ed,{client:e,team:g})):$t("\u6B63\u5728\u8BFB\u53D6 Bot \u56E2\u961F\u2026"))}function Wo(e){return Object.values(e.sessions.list.getSnapshot().byId??{}).find(t=>t?.retainedBy?.mainView>0)?.id}function nd({current:e,onEmpty:t,waitMs:o,schedule:a=setTimeout,cancel:n=clearTimeout}){let r,s,i=0,d=!1;function c(){n(s),s=void 0,r=void 0}function p(b){return!d&&(!r||b===r.target)}return{open(b,g,h){if(d)return;let u=++i,S=()=>!d&&i===u,m=e(),v=r?.target===b;c(),(m!==b||v||h!==void 0)&&(r={from:m,target:b});let w=E=>{throw S()&&(c(),h!==void 0&&e()==null&&t(b)),E},x=()=>{if(S()){r&&(s=a(()=>{!S()||!r||(c(),e()==null&&t(b))},o));try{g(b)}catch(E){w(E)}}};return h===void 0?x():h().then(E=>(x(),E),w)},observe(b){r&&b!=null&&b!==r.from&&b!==r.target&&(i+=1,c())},async recover(b,g){let h=e();if(!p(h))return;let u=i;g&&await g(),p(h)&&i===u&&e()===h&&b()},dispose(){d=!0,c()}}}var Yp=new Map([["local-claude-code","Claude Code"],["local-codex-cli","Codex"],["local-antigravity","Antigravity"],["local-opencode","OpenCode"]]),Go=new Set(["model","effort","permissions"]),Qp=3e4,Vo=new WeakMap,od="godbot:bot-goal";function ad(e,t,o,{goalFace:a}={}){let n=new Map,r;try{r=globalThis.sessionStorage}catch{}let s=Rt(r),i=new Map,d=new Map;function c(v){let w=e.getSnapshot(),x=w.byId?.[v.sessionId];if(w.readOnly||!x||w.roomsById?.[v.sessionId]||(x.sessionId??x.id)!==v.sessionId)return;let E=x.model??x.appliedModel??w.defaultModel,R=typeof E=="string"?E.split("/")[0]:void 0,_=Yp.get(R);if(_)return{botId:x.id,agent:_,route:R,key:JSON.stringify([x.id,v.sessionId,E,x.workDir,w.workspace])}}function p(v){let w=n.get(v.botId);return w?.key===v.key&&w.expires>Date.now()||(w={key:v.key,expires:1/0},n.set(v.botId,w),w.ready=Promise.resolve().then(()=>o.slashCommands({botId:v.botId})).then(x=>(x=x.filter(E=>E.name!=="goal"),w.commands=x,w.expires=Date.now()+Qp,x),x=>{throw n.get(v.botId)===w&&n.delete(v.botId),x})),w}function b(v,w){if(c(v)?.key!==w.key)throw new Error("Bot \u7684\u8FD0\u884C\u8BBE\u7F6E\u6216\u5BF9\u8BDD\u5DF2\u5207\u6362\uFF0C\u8BF7\u91CD\u65B0\u9009\u62E9\u547D\u4EE4\u3002")}function g(v,w,x){let E=x.name;return{name:E,token:"/"+E+" ",hint:x.inputHint||x.description,async submit(R,_,I){if(b(v,w),I?.length)throw new Error("\u8BF7\u5C06\u9644\u4EF6\u4F5C\u4E3A\u5355\u72EC\u7684\u6D88\u606F\u53D1\u9001\uFF0C\u539F\u751F\u547D\u4EE4\u4EC5\u63A5\u6536\u6587\u672C\u3002");if(x.kind==="terminal")return Go.has(E)&&!R.trim()?(t.openBotDetails(w.botId),{kind:"success"}):E==="status"&&!R.trim()?(t.showDetails(v.sessionId),{kind:"success"}):{kind:"error",text:Go.has(E)?`\u8BF7\u4F7F\u7528 /${E} \u6253\u5F00\u8FD9\u4E2A Bot \u7684\u8BBE\u7F6E\u5E76\u9009\u62E9\u503C\u3002`:`/${E} \u9700\u8981\u5728 ${w.agent} \u7EC8\u7AEF\u4E2D\u4F7F\u7528\u3002`};let $={botId:w.botId,sessionId:v.sessionId,expectedRoute:w.route,name:E,args:R},G=await s.begin($);return await o.runSlash({...$,requestId:G.id}),s.complete(G),{kind:"success"}}}}async function h(v,w){let x=i.get(v.sessionId),E=x&&a?.(),{token:R="goal",..._}=E??{},I=E?await x.resolveClaim("/"+R,w).catch(()=>{}):void 0;if(I===void 0){d.delete(v.sessionId);return}return d.set(v.sessionId,I),{..._,name:"goal",value:od}}let u=(v,w)=>v?.find(x=>"/"+x.name===w),S=(v,w)=>w==="/goal"&&e.getSnapshot().byId?.[v.sessionId]!==void 0;async function m(v,w,x){let E=c(v);if(!E||!w?.startsWith("/")||w.length<2||S(v,w))return;let R=await p(E).ready;x?.throwIfAborted(),b(v,E);let _=u(R,w);if(_)return g(v,E,_)}return{trigger:"/",name:"godbot-native-agent",order:-100,showGroupTitle:!1,usesHostGoal:S,accepts:v=>!!c(v),attach(v,w){return i.set(v,w),()=>{i.get(v)===w&&(i.delete(v),d.delete(v))}},async candidates(v,{position:w,query:x,signal:E}){let R=c(v);if(!R||w!=="leading")return[];let[_,I]=await Promise.all([p(R).ready,x===""?h(v,E):void 0]);if(E?.throwIfAborted(),c(v)?.key!==R.key)return[];let $=x.toLowerCase(),G=_.filter(te=>te.name.toLowerCase().includes($));if($){let te=({name:Z})=>Z.toLowerCase()===$?0:Z.toLowerCase().startsWith($)?1:2;G.sort((Z,re)=>te(Z)-te(re))}let V=G.map(te=>{let Z=te.kind!=="terminal"?"":Go.has(te.name)?"Bot \u8BBE\u7F6E":te.name==="status"?"\u4F1A\u8BDD\u72B6\u6001":"CLI \u7EC8\u7AEF";return{name:"/"+te.name,section:R.agent,value:R.key,description:[Z,te.description].filter(Boolean).join(" \xB7 "),hint:te.inputHint}});return I?[I,...V]:V},onPick({action:v,session:w,candidate:x}){if(v==="drill")return;if(x.value===od){let I=d.get(w.sessionId);return I?{claim:I}:void 0}let E=c(w);if(!E||x.value!==E.key)return;let R=n.get(E.botId),_=R?.key===E.key&&u(R.commands,x.name);if(_)return{claim:g(w,E,_)}},matchSpace(v,w){let x=c(v);if(!x)return;let E=n.get(x.botId),R=E?.key===x.key&&u(E.commands,w);if(R)return{claim:g(v,x,R)}},async matchEnter(v,w,x,E){let R=await m(v,w.trim().split(/\s/u,1)[0],x);if(R){if(E?.attachments>0)throw new Error("\u8BF7\u5C06\u9644\u4EF6\u4F5C\u4E3A\u5355\u72EC\u7684\u6D88\u606F\u53D1\u9001\uFF0C\u539F\u751F\u547D\u4EE4\u4EC5\u63A5\u6536\u6587\u672C\u3002");return{claim:R}}},matchClaim:m}}function rd(e,t,o){if(!e)return;let a=Vo.get(e);if(a?.source===t)return a.count++,a.release;let n={sessionId:o},r=t.attach?.(o,e),s=e.adjudicate,i=e.resolveClaim,d=e.arbitrate,c=async(m,v,w)=>await t.matchEnter(n,m,v,w)??s.call(e,m,v,w),p=async(m,v)=>await t.matchClaim(n,m,v)??i.call(e,m,v);e.adjudicate=c,e.resolveClaim=p;let b=e.menu?.getSnapshot(),g=!1,h=e.menu?.subscribe(()=>{let m=e.menu.getSnapshot();!m.open||m.generation!==b?.generation?g=!1:m.groups===b.groups&&m.highlight!==b.highlight&&(g=!0);let v=m.groups.find(x=>x.source===t.name),w=b?.groups.some(x=>x.source===t.name&&x.status==="pending");b=m,!g&&w&&v?.status==="ready"&&v.items.length&&m.highlight?.source!==t.name&&e.hover(t.name,0)}),u=(m,v)=>{if(!v&&b?.open&&b.hit?.position==="leading"&&(m==="enter"||m==="tab")){if(m==="enter"&&!g&&t.usesHostGoal(n,"/"+b.hit.query))return"pass";let w=b.groups.find(x=>x.source===t.name);if(!g&&w?.status==="pending"&&t.accepts(n))return"consumed";if(m==="enter"&&b.highlight?.source===t.name&&w?.items[b.highlight.index]?.name==="/"+b.hit.query)return"pass"}return d.call(e,m,v)};d&&(e.arbitrate=u);let S={source:t,count:1,release(){--S.count>0||(h?.(),r?.(),e.adjudicate===c&&(e.adjudicate=s),e.resolveClaim===p&&(e.resolveClaim=i),e.arbitrate===u&&(e.arbitrate=d),Vo.delete(e))}};return Vo.set(e,S),S.release}var sd=`.gb-automation, .gb-auto-list-view, .gb-auto-editor, .gb-auto-fields, .gb-auto-detail, .gb-auto-history, .gb-auto-issued {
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
`;var D=_e(qe(),1);var ld={person:"\u4EBA\u5DE5",schedule:"\u65E5\u7A0B",workflow:"\u4EBA\u5DE5\u542F\u52A8\u5DE5\u4F5C\u6D41",ci:"CI",webhook:"Webhook",github:"GitHub",handoff:"Bot \u8F6C\u6D3E",service:"\u540E\u53F0\u670D\u52A1",unknown:"\u5F85\u786E\u8BA4",unattended:"\u65E0\u4EBA\u503C\u5B88",any:"\u5168\u90E8\u6765\u6E90"},cd=({title:e,action:t=null,className:o="",children:a})=>(0,D.createElement)("section",{className:`bt-set-section ${o}`.trim()},t?(0,D.createElement)("div",{className:"bt-la-sec-head"},(0,D.createElement)("h3",null,e),t):e?(0,D.createElement)("h3",null,e):null,(0,D.createElement)("div",{className:"bt-set-card"},a)),dd=({label:e,hint:t,children:o,className:a=""})=>(0,D.createElement)("div",{className:`bt-set-row ${a}`.trim()},(0,D.createElement)("div",{className:"bt-set-copy"},(0,D.createElement)("span",null,e),t?(0,D.createElement)("span",{className:"bt-set-hint"},t):null),o?(0,D.createElement)("div",{className:"bt-set-control"},o):null);function ud(e,t,o="list"){let[a,n]=(0,D.useState)(),[r,s]=(0,D.useState)(!1),[i,d]=(0,D.useState)(""),c=(0,D.useRef)(!1),p=(0,D.useCallback)((g,h)=>e.dispatch({action:t+"."+g,...h}),[e,t]);(0,D.useEffect)(()=>{let g=!1;return p(o).then(h=>{g||n(h)},h=>{g||d(h.message)}),()=>{g=!0}},[p,o]);async function b(g,h,u){if(!c.current){c.current=!0,s(!0),d("");try{let S=await p(g,h);u?u(S,n):n(S)}catch(S){d(S.message)}finally{c.current=!1,s(!1)}}}return{busy:r,error:i,data:a,perform:b,setError:d}}var id={title:"\u4EA4\u4ED8\u786E\u8BA4",parameters:{summary:"string"},functions:["bot-status"],view:{type:"stack",children:[{type:"text",text:"{{bot_name}} \u63D0\u4EA4\u4E86\u4EA4\u4ED8\u7ED3\u679C"},{type:"callout",text:"{{summary}}"},{type:"confirm",id:"check-deliverable",confirmLabel:"\u786E\u8BA4",cancelLabel:"\u8981\u6C42\u4FEE\u6539"}]}},fn=e=>JSON.stringify(e,null,2);function pd({client:e,roster:t,Section:o,Row:a}){let n=o??cd,r=a??dd,{data:s,busy:i,error:d,setError:c,perform:p}=ud(e,"components"),[b,g]=(0,D.useState)(""),[h,u]=(0,D.useState)(()=>fn(id)),[S,m]=(0,D.useState)(),v=s?.components.find(E=>E.name===b),w=!!t.readOnly||i||!s;function x(E){try{let R=JSON.parse(h);E==="preview"?p(E,{template:R},m):p(E,{name:b,template:R})}catch{c("\u7EC4\u4EF6\u5B9A\u4E49\u987B\u4E3A\u6709\u6548 JSON")}}return(0,D.createElement)("div",{className:"bt-settings-form"},d&&(0,D.createElement)("p",{role:"alert",className:"bt-danger",style:{margin:"0 0 12px"}},d),s&&(0,D.createElement)(n,{title:"\u4E1A\u52A1\u7EC4\u4EF6"},(0,D.createElement)(r,{label:"\u9009\u62E9\u7EC4\u4EF6",hint:"\u9009\u62E9\u5DF2\u6709\u7EC4\u4EF6\u4FEE\u6539\uFF0C\u6216\u521B\u5EFA\u65B0\u7EC4\u4EF6"},(0,D.createElement)("select",{className:"bt-select","aria-label":"\u9009\u62E9\u7EC4\u4EF6",value:v?b:"",onChange:E=>{let R=s.components.find(_=>_.name===E.target.value);g(R?.name??""),u(fn(R?.draft??id)),m(void 0)}},(0,D.createElement)("option",{value:""},"\u65B0\u5EFA\u7EC4\u4EF6"),...s.components.map(E=>(0,D.createElement)("option",{key:E.name,value:E.name},E.name+(E.published?" \xB7 v"+E.published.version:" \xB7 \u8349\u7A3F")))))),(0,D.createElement)("form",{className:"bt-automation-form",onSubmit:E=>{E.preventDefault(),x("save")}},(0,D.createElement)(n,{title:v?"\u7F16\u8F91\u7EC4\u4EF6\u5B9A\u4E49":"\u65B0\u5EFA\u7EC4\u4EF6\u5B9A\u4E49"},(0,D.createElement)(r,{label:"\u7EC4\u4EF6\u540D\u79F0",hint:"\u5C0F\u5199\u5B57\u6BCD\u5F00\u5934\uFF0C\u652F\u6301\u5C0F\u5199\u5B57\u6BCD\u3001\u6570\u5B57\u4E0E\u8FDE\u5B57\u7B26"},(0,D.createElement)("input",{className:"bt-input","aria-label":"\u7EC4\u4EF6\u540D\u79F0",value:b,onChange:E=>g(E.target.value),required:!0,pattern:"[a-z][a-z0-9-]*",maxLength:40})),(0,D.createElement)("div",{className:"bt-set-row bt-set-paste"},(0,D.createElement)("div",{className:"bt-set-copy"},(0,D.createElement)("span",null,"\u7EC4\u4EF6\u5B9A\u4E49"),(0,D.createElement)("span",{className:"bt-set-hint"},"JSON \u683C\u5F0F\u7684\u7EC4\u4EF6\u89C6\u56FE\u4E0E\u53C2\u6570\u5B9A\u4E49")),(0,D.createElement)("textarea",{rows:12,className:"bt-input bt-input-area","aria-label":"\u7EC4\u4EF6\u5B9A\u4E49",value:h,onChange:E=>{u(E.target.value),m(void 0)},spellCheck:!1})),(0,D.createElement)("div",{className:"bt-automation-form-foot"},(0,D.createElement)("button",{type:"button",className:"bt-soft bt-soft-sm",disabled:w,onClick:()=>x("preview")},"\u9884\u89C8\u5B9A\u4E49"),(0,D.createElement)("button",{type:"submit",className:"bt-send bt-soft-sm",disabled:w},"\u4FDD\u5B58\u8349\u7A3F")),S&&(0,D.createElement)("div",{style:{padding:"12px 16px",borderTop:"0.5px solid var(--bt-line)"}},(0,D.createElement)(Nr,{title:S.title,view:S.view,busy:!0})))),v&&(0,D.createElement)(n,{title:"\u53D1\u5E03\u4E0E\u6388\u6743"},(0,D.createElement)(r,{label:"\u53D1\u5E03\u72B6\u6001",hint:"\u53EA\u6709\u5DF2\u53D1\u5E03\u7684\u7EC4\u4EF6\u7248\u672C\u53EF\u5728\u4F1A\u8BDD\u6216\u5DE5\u4F5C\u6D41\u4E2D\u88AB\u6E32\u67D3"},(0,D.createElement)("span",{role:"status",className:"bt-set-hint",style:{fontWeight:600}},v.published?"\u5DF2\u53D1\u5E03 v"+v.published.version:"\u8349\u7A3F\u5F85\u53D1\u5E03")),(0,D.createElement)("div",{className:"bt-automation-form-foot"},(0,D.createElement)("button",{type:"button",className:"bt-send bt-soft-sm",disabled:w,onClick:()=>p("publish",{name:b})},"\u53D1\u5E03\u5DF2\u4FDD\u5B58\u8349\u7A3F"),v.published&&(0,D.createElement)("button",{type:"button",className:"bt-soft bt-soft-sm bt-danger",disabled:w,onClick:()=>p("unpublish",{name:b})},"\u4E0B\u67B6\u7EC4\u4EF6")),(0,D.createElement)("form",{key:fn([b,v.bots,v.allowedFunctions]),className:"bt-automation-form",onSubmit:E=>{E.preventDefault();let R=new FormData(E.currentTarget);p("grants",{name:b,bots:R.getAll("bot"),functions:R.getAll("function")})}},(0,D.createElement)("fieldset",{disabled:w,style:{border:0,padding:0,margin:0,display:"contents"}},(0,D.createElement)(r,{label:"\u5141\u8BB8\u4F7F\u7528\u7684 Bot",hint:"\u52FE\u9009\u5141\u8BB8\u8C03\u7528\u6B64\u7EC4\u4EF6\u6E32\u67D3\u5361\u7247\u7684 Bot"},(0,D.createElement)("div",{className:"bt-browser-action-list"},t.bots.map(E=>(0,D.createElement)("label",{key:E.id,className:"bt-browser-action-choice"},(0,D.createElement)("input",{type:"checkbox",name:"bot",value:E.id,defaultChecked:v.bots.includes(E.id)}),E.name)))),(0,D.createElement)(r,{label:"\u6570\u636E\u51FD\u6570\u6388\u6743",hint:"\u5141\u8BB8\u6B64\u7EC4\u4EF6\u6267\u884C\u63D2\u69FD\u66FF\u6362\u7684\u6570\u636E\u51FD\u6570"},(0,D.createElement)("div",{className:"bt-browser-action-list"},s.functions.map(E=>(0,D.createElement)("label",{key:E.id,className:"bt-browser-action-choice"},(0,D.createElement)("input",{type:"checkbox",name:"function",value:E.id,defaultChecked:v.allowedFunctions.includes(E.id)}),E.title+" \xB7 "+Object.keys(E.slots).map(R=>"{{"+R+"}}").join("\u3001"))))),(0,D.createElement)("div",{className:"bt-automation-form-foot"},(0,D.createElement)("button",{type:"submit",className:"bt-send bt-soft-sm"},"\u4FDD\u5B58\u6388\u6743"))))))}var Zp={name:"",origin:"unattended",tool:"changes",effect:"ask",enabled:!0},Ho={allow:"\u7EE7\u7EED\u73B0\u6709\u6743\u9650\u68C0\u67E5",ask:"\u9700\u8981\u6279\u51C6",deny:"\u62D2\u7EDD"};function Ko(e,t,o,a){return(0,D.createElement)("select",{name:e,className:"bt-select","aria-label":a,defaultValue:o},...t.map(n=>(0,D.createElement)("option",{key:n,value:n},ld[n]??(n||"\u5168\u90E8\u6765\u6E90"))))}function Jo(e,t,o,a,n){return(0,D.createElement)("select",{name:t,className:"bt-select","aria-label":n,defaultValue:o??""},(0,D.createElement)("option",{value:""},a),...e.map(r=>(0,D.createElement)("option",{key:r.id,value:r.id},r.name)))}function eb(e){let t=URL.createObjectURL(new Blob([fn(e)],{type:"application/json"})),o=document.createElement("a");o.href=t,o.download="godbot-execution-audit.json",o.click(),setTimeout(()=>URL.revokeObjectURL(t),1e4)}function bd({client:e,roster:t,Section:o,Row:a}){let n=o??cd,r=a??dd,{data:s,error:i,busy:d,perform:c}=ud(e,"governance","view"),[p,b]=(0,D.useState)(),[g,h]=(0,D.useState)(),[u,S]=(0,D.useState)({}),m=s?.rules.find(x=>x.id===p)??Zp,v=s?.origins??[],w=!!t.readOnly||d||!s;return(0,D.createElement)("div",{className:"bt-settings-form"},i&&(0,D.createElement)("p",{role:"alert",className:"bt-danger",style:{margin:"0 0 12px"}},i),s&&(0,D.createElement)(n,{title:"\u6267\u884C\u7B56\u7565\u89C4\u5219"},(0,D.createElement)(r,{label:"\u9009\u62E9\u89C4\u5219",hint:"\u9009\u62E9\u5DF2\u6709\u89C4\u5219\u4FEE\u6539\u6216\u521B\u5EFA\u65B0\u89C4\u5219"},(0,D.createElement)("select",{className:"bt-select","aria-label":"\u89C4\u5219",value:p??"",onChange:x=>b(x.target.value||void 0)},(0,D.createElement)("option",{value:""},"\u65B0\u5EFA\u89C4\u5219"),...s.rules.map(x=>(0,D.createElement)("option",{key:x.id,value:x.id},x.name+(x.enabled?"":" \xB7 \u5DF2\u505C\u7528")))))),(0,D.createElement)("form",{key:fn(m),className:"bt-automation-form",onSubmit:x=>{x.preventDefault();let E=new FormData(x.currentTarget);c("save",{id:p,rule:{...Object.fromEntries(E),enabled:E.has("enabled")}})}},(0,D.createElement)(n,{title:p?"\u7F16\u8F91\u89C4\u5219":"\u65B0\u5EFA\u89C4\u5219"},(0,D.createElement)("fieldset",{disabled:w,style:{border:0,padding:0,margin:0,display:"contents"}},(0,D.createElement)(r,{label:"\u89C4\u5219\u540D\u79F0",hint:"\u4FBF\u4E8E\u8BC6\u522B\u8BE5\u62E6\u622A\u6216\u653E\u884C\u7B56\u7565\u7684\u540D\u79F0"},(0,D.createElement)("input",{name:"name",className:"bt-input","aria-label":"\u89C4\u5219\u540D\u79F0",defaultValue:m.name,required:!0,maxLength:100})),(0,D.createElement)(r,{label:"\u53D1\u8D77\u6765\u6E90",hint:"\u9650\u5236\u89E6\u53D1\u8C03\u7528\u7684\u6765\u6E90\u73AF\u5883"},Ko("origin",["any","unattended",...v],m.origin,"\u53D1\u8D77\u6765\u6E90")),(0,D.createElement)(r,{label:"\u5E94\u7528\u4E8E Bot",hint:"\u9650\u5236\u6B64\u89C4\u5219\u751F\u6548\u7684\u7279\u5B9A Bot\uFF0C\u7559\u7A7A\u5E94\u7528\u4E8E\u5168\u90E8 Bot"},Jo(t.bots,"botId",m.botId,"\u5168\u90E8 Bot","\u5E94\u7528\u4E8E Bot")),(0,D.createElement)(r,{label:"\u5DE5\u5177",hint:"\u5339\u914D\u7684\u5DE5\u5177\u540D\u79F0\uFF0C\u4F8B\u5982 remember\u3001changes \u6216 *"},(0,D.createElement)("input",{name:"tool",className:"bt-input","aria-label":"\u5DE5\u5177",defaultValue:m.tool,placeholder:"changes\u3001* \u6216\u5DE5\u5177\u540D\u79F0",required:!0})),(0,D.createElement)(r,{label:"\u76EE\u6807",hint:"\u5339\u914D\u8C03\u7528\u7684\u76EE\u6807\uFF0C\u5982\u7F51\u5740\u6216\u5BF9\u8C61\u6807\u8BC6\uFF08\u53EF\u9009\uFF09"},(0,D.createElement)("input",{name:"target",className:"bt-input","aria-label":"\u76EE\u6807",defaultValue:m.target,placeholder:"\u53EF\u9009\uFF0C\u4F8B\u5982 https://example.com"})),(0,D.createElement)(r,{label:"\u51B3\u5B9A",hint:"\u547D\u4E2D\u89C4\u5219\u65F6\u7684\u6267\u884C\u52A8\u4F5C"},(0,D.createElement)("select",{name:"effect",className:"bt-select","aria-label":"\u51B3\u5B9A",defaultValue:m.effect},(0,D.createElement)("option",{value:"ask"},"\u8981\u6C42\u6279\u51C6"),(0,D.createElement)("option",{value:"deny"},"\u7981\u6B62"))),(0,D.createElement)(r,{label:"\u89C4\u5219\u72B6\u6001",hint:"\u542F\u7528\u6216\u505C\u7528\u6B64\u6761\u89C4\u5219"},(0,D.createElement)("label",{className:"bt-browser-action-choice"},(0,D.createElement)("input",{type:"checkbox",name:"enabled",defaultChecked:m.enabled}),"\u542F\u7528")),(0,D.createElement)("div",{className:"bt-automation-form-foot"},(0,D.createElement)("button",{type:"submit",className:"bt-send bt-soft-sm"},"\u4FDD\u5B58\u89C4\u5219"),p&&(0,D.createElement)("button",{type:"button",className:"bt-soft bt-soft-sm bt-danger",onClick:()=>c("remove",{id:p},(x,E)=>{b(void 0),E(x)})},"\u5220\u9664\u89C4\u5219"))))),(0,D.createElement)("form",{className:"bt-automation-form",onSubmit:x=>{x.preventDefault(),c("preview",Object.fromEntries(new FormData(x.currentTarget)),h)}},(0,D.createElement)(n,{title:"\u9884\u89C8\u89C4\u5219\u7ED3\u679C"},(0,D.createElement)(r,{label:"\u53D1\u8D77\u6765\u6E90"},Ko("origin",v,"schedule","\u9884\u89C8\u53D1\u8D77\u6765\u6E90")),(0,D.createElement)(r,{label:"Bot"},Jo(t.bots,"botId","","\u8BF7\u9009\u62E9 Bot","\u9884\u89C8 Bot")),(0,D.createElement)(r,{label:"\u5DE5\u5177\u540D\u79F0"},(0,D.createElement)("input",{name:"tool",className:"bt-input","aria-label":"\u5DE5\u5177\u540D\u79F0",defaultValue:"browser_click",required:!0})),(0,D.createElement)(r,{label:"\u76EE\u6807"},(0,D.createElement)("input",{name:"target",className:"bt-input","aria-label":"\u9884\u89C8\u76EE\u6807",placeholder:"\u53EF\u9009"})),(0,D.createElement)("div",{className:"bt-automation-form-foot"},(0,D.createElement)("button",{type:"submit",className:"bt-soft bt-soft-sm",disabled:d||!s},"\u67E5\u770B\u5339\u914D"),g&&(0,D.createElement)("p",{role:"status",className:"bt-set-hint",style:{fontWeight:600}},Ho[g.decision]+(g.reason?" \xB7 "+g.reason:""))))),(0,D.createElement)(n,{title:"\u6267\u884C\u5BA1\u8BA1"},(0,D.createElement)("form",{className:"bt-automation-form",onSubmit:x=>{x.preventDefault();let E=Object.fromEntries(new FormData(x.currentTarget));S(E),c("view",E)}},(0,D.createElement)(r,{label:"\u6765\u6E90"},Ko("origin",["","unattended",...v],"","\u5BA1\u8BA1\u6765\u6E90")),(0,D.createElement)(r,{label:"\u51B3\u5B9A"},(0,D.createElement)("select",{name:"decision",className:"bt-select","aria-label":"\u5BA1\u8BA1\u51B3\u5B9A"},(0,D.createElement)("option",{value:""},"\u5168\u90E8\u51B3\u5B9A"),...Object.entries(Ho).map(([x,E])=>(0,D.createElement)("option",{key:x,value:x},E)))),(0,D.createElement)(r,{label:"Bot"},Jo(t.bots,"botId","","\u5168\u90E8 Bot","\u5BA1\u8BA1 Bot")),(0,D.createElement)("div",{className:"bt-automation-form-foot"},(0,D.createElement)("button",{type:"submit",className:"bt-soft bt-soft-sm",disabled:d},"\u7B5B\u9009\u548C\u5237\u65B0"),(0,D.createElement)("button",{type:"button",className:"bt-soft bt-soft-sm",disabled:d,onClick:()=>c("export",u,eb)},"\u5BFC\u51FA\u5BA1\u8BA1 JSON"))),(s?.audit??[]).length>0?(0,D.createElement)("div",{style:{padding:"8px 16px",display:"grid",gap:"8px",borderTop:"0.5px solid var(--bt-line)"}},s.audit.map(x=>(0,D.createElement)("p",{key:x.id,className:"bt-set-hint",style:{margin:0,fontSize:"12px"}},On(x.time)+" \xB7 "+(t.byId[x.botId]?.name??x.botId)+" \xB7 "+(ld[x.origin.kind]??x.origin.kind)+" \xB7 "+x.name+" \xB7 "+(x.effect??Ho[x.decision])+(x.reason?" \xB7 "+x.reason:"")))):(0,D.createElement)("p",{className:"bt-set-hint",style:{padding:"12px 16px",margin:0}},"\u6682\u65E0\u5BA1\u8BA1\u8BB0\u5F55")))}var tb=Mt(()=>import("./lazy-terminals-TPILJY34.js").then(e=>({default:e.TerminalPanel}))),fd="dsh.godbot.bot-session.v1",gd=Object.entries(Mr).map(([e,{name:t,command:o}])=>({route:e,name:t,command:o})),nb=`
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
`;function ob(e,t,o,a){let{botId:n,sessionId:r}=t??{},[s,i]=(0,Ke.useState)();return(0,Ke.useEffect)(()=>{if(!n||!r||a)return;let d,c=!0,p=!1;async function b(){if(!p){p=!0,clearTimeout(d);try{let h=await e.terminalStatus({botId:n,sessionId:r});c&&i(h.active?r:void 0)}catch{}p=!1,c&&(d=setTimeout(b,document.hidden?1e4:o?2e3:4e3))}}let g=()=>{document.hidden||b()};return document.addEventListener("visibilitychange",g),b(),()=>{c=!1,clearTimeout(d),document.removeEventListener("visibilitychange",g)}},[e,n,r,o,!!a]),a?t!=null&&a[r]===!0:t!=null&&s===r}function ab(){try{return sessionStorage.getItem(fd)}catch{return null}}function md(e){if(e)try{sessionStorage.setItem(fd,e)}catch{}}function rb({ctx:e,client:t,report:o,text:a,bot:n,sessionId:r}){let s=o.partId??r,{seq:i,messageId:d}=o,c=s&&e.sessions.binding(s)?.eventSource?.getSnapshot().entries,p=uc(c,i,d),b=n?.id,g=JSON.stringify([b,s,i,d]),h=b&&s&&Number.isInteger(i)?()=>t.claudeReportSession({botId:b,sessionId:s,seq:i,messageId:d}):void 0,S=n&&(n.sessionId??n.id)===r&&(n.model??n.appliedModel)?.split("/")[0]==="local-claude-code"?()=>t.claudeStats({botId:b,sessionId:r}):void 0;return(0,Ke.createElement)(Ic,{...o,text:a,loadStats:S,sessionUsage:p,loadSession:h,receiptKey:g})}function Yo(){let e=zt(nb+Sn+zc+_c+sd,"team-controls");return()=>e.remove()}function hd(e,t,o,a){return Uc(e,t,o,n=>sb(e,t,o,a,n))}function sb(e,t,o,a,n){let r=Fc(typeof a=="string"?a:void 0,ab()),s=a?.settings,i=a?.workBoard,d=!0,c,p=m=>c?.byId[m]?.id??c?.roomsById[m]?.id,g=document.querySelector('[class*="_sidebarCol"]')?.parentElement?.hasAttribute("data-sidebar-collapsed"),h={active:()=>d,manageLocale:o.manageLocale,locationRoute:o.locationRoute,sessionSelection:nd,clusterButton:o.clusterButton,back:o.back,turnReport:cc,earlierReports:dc,renderReport:(m,v,w,x)=>(0,Ke.createElement)(rb,{ctx:e,client:t,report:m,text:v,bot:w,sessionId:x}),...Ti(t),browserDrawerPane(m,v,w,x){return(0,Ke.createElement)(Ci,{client:t,bot:m,sessionId:v,roster:w,actions:x})},useNativeTerminalActive:(m,v,w,x)=>ob(t,vo(m,v,w),x,w?.nativeTerminals),nativePane(m,v,w,x,E,R,_){let I=vo(m,v,w);return I?(0,Ke.createElement)(_t,{fallback:(0,Ke.createElement)(ht,{variant:"panel",label:N("Loading\u2026")})},(0,Ke.createElement)(tb,{client:t,target:{...I,workItemId:_},close:x,mode:E,onModeChange:$=>R.showDetails(v,js[$],_),openWork:$=>R.openWorkBoard({id:$})})):(0,Ke.createElement)("p",{role:"status"},"\u8BF7\u9009\u62E9\u5F53\u524D Bot \u7684 CLI \u4F1A\u8BDD\u3002")},useExecutionTools:(m,v,w,x)=>Na(t,m,v,w,x),inlineExecution:(m,v,w,x,E,R,_)=>(0,Ke.createElement)(Ca,{key:m,client:t,botId:v,sessionId:w,turn:x,running:E,events:R,openWorkItem:_}),memberProcess:({key:m,botId:v,sessionId:w,turn:x,running:E,openWorkItem:R})=>(0,Ke.createElement)(Ta,{key:m,client:t,botId:v,sessionId:w,turn:x,running:E,openWorkItem:R}),delegatedTools:(m,v,w)=>(0,Ke.createElement)(Ea,{key:JSON.stringify([m.sessionId,m.turn]),client:t,...m,useWork:v,close:w}),backgroundTasks:(m,v,w,x)=>(0,Ke.createElement)($c,{key:m.sessionId,sessionId:m.sessionId,useWork:v,readOnly:x,actions:w}),providerAgents:({readOnly:m,...v})=>(0,Ke.createElement)(Mc,{client:t,call:xe,builtins:gd,AgentLogo:bo,AgentForm:Ac,readOnly:m,SignIn:m?void 0:_r,...v}),botAgentUsage:m=>(0,Ke.createElement)(Li,{client:t,call:xe,AgentLogo:bo,...m}),sandboxSettings:m=>(0,Ke.createElement)(Bc,{client:t,builtins:gd,...m}),taskSettings:(m,v,w,x)=>(0,Ke.createElement)(td,{client:t,actions:w,page:m,focus:v,readOnly:x}),automations:()=>t.dispatch({action:"automation.setup.view"}),conversationSchedules:m=>(0,Ke.createElement)(So,{client:t,...m}),platformSettings(m,v,w,x,E={}){return m==="automation"?(0,Ke.createElement)(So,{key:JSON.stringify(x),client:t,roster:v,actions:w,initial:x}):(0,Ke.createElement)("div",{className:"gb-platform"},(0,Ke.createElement)({components:pd,governance:bd}[m],{client:t,roster:v,actions:w,initial:x,...E}))},...Ei(t,xe),openInitialSettings(m){if(i){let w=i;i=null,m.openWorkBoard(w)}if(!s)return;let v=s;s=null,m.openSettings(v)},startCli:m=>(0,Ke.createElement)(jc,{...m,key:m.bot.id}),installSlash(m,v,w,x){let E=ad(v,w,t,{goalFace:()=>({label:N("Goal"),description:N("Set a goal. The Bot keeps working until it is done"),icon:ha,token:yn().toLowerCase().startsWith("zh")?"\u76EE\u6807":"goal"})}),R=m.registerSource(E);return w.bindGodbotSlash=_=>rd(x(_),E,_),()=>{delete w.bindGodbotSlash,R()}},home(m,v){return c=m,r(m,v)},navigation(m,v,w){return c=v,(0,Ke.createElement)(Pi,{client:t,wide:m,computerButton:o.computerButton,onInbox:o.onInbox,onTransfer:o.onTransfer,onAutomation:()=>w.openSettings("automation"),onBack:o.back,onWorkBoard:()=>w.openWorkBoard(),onWork:()=>w.openWorkBoard({filters:{tab:"mine"}})})}},u=e.plugin({inject:ac,apply(m){if(d)try{ic(m,h),m.effect(Yo,"Godbot team styles"),n()}catch(v){throw n(v),v}}}),S=e.sessions.list.subscribe(()=>{let m=Wo(e);(p(m)||c?.agentOf[m])&&md(m)});return()=>{d=!1,S();let m=Wo(e);(p(m)||c?.agentOf[m])&&md(m),u.dispose();let v=document.querySelector('[class*="_sidebarCol"]')?.parentElement;v&&g!=null&&!v.hasAttribute("data-sidebar-drawer")&&v.hasAttribute("data-sidebar-collapsed")!==g&&e.layout.toggleSidebar()}}var vd=`/* Base controls. Every selector sits wholly inside :where(), so it has zero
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
`;var wd=`.gb-modal {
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
`;var yd=`.gb-inbox-section {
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
`;var xd=`/* DSH mounts this overlay while a team workspace starts or cannot start. Its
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
`;var mt=_e(qe(),1);var ub=(0,mt.lazy)(()=>import("./computer-panels-O34OPFOT.js").then(e=>({default:e.ClusterPanel})));function kd(e){let t=(0,mt.useSyncExternalStore)(Bn,Pt),o=Bt(t),a=e.cardId||"",n=un(e.cardId?"Dispatch to worker":"Worker cluster");return(0,mt.createElement)(mt.Fragment,null,(0,mt.createElement)("div",null,(0,mt.createElement)("button",{type:"button",className:"wb-btn",onClick:()=>kt({panel:"cluster",cluster:a?"dispatch":"",clusterCard:a})},n)),a&&o.panel==="cluster"&&o.clusterCard===a?(0,mt.createElement)(mt.Suspense,{fallback:(0,mt.createElement)(ht,{variant:"panel",overlay:!0,label:N("Loading\u2026")})},(0,mt.createElement)(ub,{...e,activeView:o.cluster,close:()=>kt({panel:""},{replace:!0,backToPanelParent:!0}),onView:s=>kt({panel:"cluster",cluster:s}),boardHref:s=>$i(t,{hash:s,panel:""})})):null)}var Kn={fromHistory:!0};function Qo(e,t){let o=pn(e,t);if(!o)return null;let a=o.botId??o.roomId;return a?ro(a,o.sessionId):ro(o.sessionId)}function pb(e,t,o){let a=o.chat??(o.legacySession?{sessionId:o.legacySession}:null);if(!a)return;let n=(p,b)=>Object.hasOwn(p,b)?p[b]:void 0,r=n(t.byId,a.sessionId),s=n(t.roomsById,a.sessionId),i=r??s;if(!i&&!n(t.agentOf,a.sessionId))return;let d=i?.sessionId??i?.id??a.sessionId,c=n(r?t.byId:t.roomsById,a.partId);i&&a.partId&&a.partId!==d&&c===i?(e.sessions.setMainSession(i.id),e.sessions.setViewedPart(i.id,a.partId)):e.uiWorkspace.openSession(d)}function Sd(e,t){let o,a,n=()=>{},r,s=!1,i=()=>r?.hooks?.roster.getSnapshot(),d=()=>e.sessions.activeTarget.getSnapshot(),c=(p,b)=>{!s||!p||p===o||(o=p,a=void 0,t(p,b))};return{navigate:c,close:()=>c(Qo(i(),d())??Cn),receive(p){p!==o&&(o=p,a=p,n())},bind(){s=!0;let p,b,g=d(),h=!1,u=!0,S=()=>{h=!1;let x=i();if(!u||!x?.ready)return;let{actions:E}=r;if(a!==void 0){let $=so(a);if(a=void 0,$.workBoard?E.openWorkBoard($.workBoard,Kn):$.settings?E.openSettings($.settings.page,$.settings.id,Kn):(E.closeWorkBoard(Kn),E.closeSettings(Kn),pb(e,x,$)),g=d(),$.workBoard||$.settings)return;let G=Qo(x,g);G&&c(G,{replace:!0});return}let R=d(),_=r.hooks.ui.getSnapshot();if(_.workBoard||_.settings){g=R;return}let I=o===Cn||o==="";(R!==g||I)&&(g=R,c(Qo(x,R),{replace:I}))};n=()=>{h||(h=!0,queueMicrotask(S))};let m=()=>{r=e.slots.entries("sidebar.workspaces")[0]?.inject?.();let x=r?.hooks?.roster;x!==b&&(p?.(),b=x,p=x?.subscribe(n)),n()},v=e.slots.subscribe("sidebar.workspaces",m),w=e.sessions.activeTarget.subscribe(n);return m(),()=>{u=!1,s=!1,n=()=>{},w(),v(),p?.(),r=void 0}}}}var bb=(0,B.lazy)(()=>import("./RemoteWorkspace-DN2DJCQE.js").then(e=>({default:e.RemoteWorkspace}))),gb=(0,B.lazy)(()=>import("./RemoteWorkspace-DN2DJCQE.js").then(e=>({default:e.PhoneWorkspace}))),mb=(0,B.lazy)(()=>import("./WorkspaceReview-LHPTXPZK.js").then(e=>({default:e.WorkspaceReview}))),fb=Object.freeze({wide:!0}),Nd={en:{label:"Color scheme",system:"Follow system",light:"Light",dark:"Dark"},zh:{label:"\u663E\u793A\u6A21\u5F0F",system:"\u8DDF\u968F\u7CFB\u7EDF",light:"\u6D45\u8272",dark:"\u6DF1\u8272"},"zh-TW":{label:"\u986F\u793A\u6A21\u5F0F",system:"\u8DDF\u96A8\u7CFB\u7D71",light:"\u6DFA\u8272",dark:"\u6DF1\u8272"}};function Cd({ctx:e}){let[t,o]=(0,B.useState)(ia),a=e.get("locale"),n=(0,B.useSyncExternalStore)(a.subscribe,()=>a.getLocale().active,()=>a.getLocale().active),r=Nd[n]??Nd.en,s=i=>{o(i);try{localStorage.setItem(sa,i)}catch{}la(i),e.emit("theme/change")};return(0,B.createElement)("div",{className:"bt-set-row","data-standalone-appearance":""},(0,B.createElement)("div",{className:"bt-set-copy"},(0,B.createElement)("span",null,r.label)),(0,B.createElement)("div",{className:"bt-set-control"},(0,B.createElement)("select",{className:"bt-select","aria-label":r.label,value:t,onChange:i=>s(i.target.value)},(0,B.createElement)("option",{value:"system"},r.system),(0,B.createElement)("option",{value:"light"},r.light),(0,B.createElement)("option",{value:"dark"},r.dark))))}function hb({ctx:e,snapshot:t,hostIdentity:o}){let a=e.get("locale"),n=(0,B.useSyncExternalStore)(a.subscribe,()=>a.getLocale().active,()=>a.getLocale().active);return(0,B.createElement)(B.Fragment,null,(0,B.createElement)("div",{className:"bt-set-row","data-standalone-locale":""},(0,B.createElement)("div",{className:"bt-set-copy"},(0,B.createElement)("span",null,"\u754C\u9762\u8BED\u8A00 (Language)"),(0,B.createElement)("span",{className:"bt-set-hint"},"\u5B9E\u65F6\u5207\u6362\u5DE5\u4F5C\u53F0\u8BED\u8A00")),(0,B.createElement)("div",{className:"bt-set-control"},(0,B.createElement)("select",{className:"bt-select","aria-label":"\u754C\u9762\u8BED\u8A00",value:n.startsWith("en")?"en":n==="zh-TW"?"zh-TW":"zh",onChange:r=>a.setLanguage(r.target.value)},(0,B.createElement)("option",{value:"zh"},"\u7B80\u4F53\u4E2D\u6587"),(0,B.createElement)("option",{value:"zh-TW"},"\u7E41\u9AD4\u4E2D\u6587"),(0,B.createElement)("option",{value:"en"},"English")))),(0,B.createElement)("div",{className:"bt-set-row","data-host-identity":""},(0,B.createElement)("div",{className:"bt-set-copy"},(0,B.createElement)("span",null,"\u5BBF\u4E3B\u6784\u5EFA\u6807\u8BC6 (Host identity)"),(0,B.createElement)("span",{className:"bt-set-hint"},`version=${o?.version??t?.version??"unknown"} \xB7 build=${o?.buildId??"unknown"} \xB7 assets=${String(o?.clientSha256??"").slice(0,12)||"n/a"}`))))}function vb({ctx:e,useRoster:t}){let o=t(a=>a);return(0,B.useEffect)(()=>{o?.ready&&e.sessions.syncFromSnapshot(o.bots,o.rooms,o.partActivity,o.agents,o.partTitles)},[e,o]),null}function wb({ctx:e,feed:t,client:o,hostIdentity:a}){let n=(0,B.useMemo)(()=>{let h=e.slots.entries("sidebar.workspaces")[0],u=typeof h?.inject=="function"?h.inject():null,S=u?.hooks?.roster,m=u?.hooks?.ui,v=u?.actions,w=E=>u?.hooks?.[E]?eo(u.hooks[E]):void 0,x={useRoster:w("roster"),useWork:w("work"),useCards:w("cards"),useHeldCards:w("heldCards"),workStore:u?.hooks?.work};return{rosterStore:S,uiStore:m,actions:v,hooks:x}},[e,e.slots.getVersion("sidebar.workspaces")]),r=(0,B.useSyncExternalStore)(n.rosterStore?.subscribe??(()=>()=>{}),n.rosterStore?.getSnapshot??(()=>sn),n.rosterStore?.getSnapshot??(()=>sn)),s=(0,B.useMemo)(()=>{let g=n.uiStore;return g?eo(g):(h=u=>u)=>h({})},[n.uiStore]),i=(0,B.useSyncExternalStore)(e.sessions.activeTarget.subscribe,e.sessions.activeTarget.getSnapshot,e.sessions.activeTarget.getSnapshot);(0,B.useEffect)(()=>{if(r?.ready){e.sessions.syncFromSnapshot(r.bots,r.rooms,r.partActivity,r.agents,r.partTitles);let g=e.sessions.list.getSnapshot();if(!Object.values(g.byId).find(u=>(u?.retainedBy?.mainView??0)>0)?.id&&r.mainBotId){let u=r.byId[r.mainBotId];e.sessions.setMainSession(u?.sessionId??r.mainBotId)}}},[e,r]);let d=n.hooks.workStore;(0,B.useEffect)(()=>{if(!d)return;let g=()=>e.sessions.syncRunning(d.getSnapshot()?.turns);return g(),d.subscribe(g)},[e,d,r?.ready]);let c=pn(r,i)?.sessionId;(0,B.useEffect)(()=>{e.sessions.setCompletionUnread(c,!1)},[e,c]),(0,B.useEffect)(()=>{if(!(!t||!n.rosterStore))return t.subscribe("notice",g=>{if(g?.kind!=="message"&&g?.kind!=="group")return;let h=pn(n.rosterStore.getSnapshot(),e.sessions.activeTarget.getSnapshot());g.sessionId!==h?.sessionId&&e.sessions.setCompletionUnread(g.sessionId,!0)})},[e,t,n.rosterStore]);let p=(0,B.useMemo)(()=>({...n.actions??{},godbot:{...n.actions?.godbot??{},updateSessionMeta:e.sessions.updateSessionMeta,hostIdentity:a}}),[n.actions,e,a]),b=(0,B.useCallback)(g=>{let h=i?.sessionId||g;h&&e.sessions.setViewedPart(h,null)},[i?.sessionId,e]);return(0,B.createElement)(_i,{roster:r,rosterStore:n.rosterStore,hooks:n.hooks,activeTarget:i,client:o,actions:p,useUi:s,feed:t,onResetPart:b})}function Pw(e){let{ctx:t}=e,o=(0,B.useSyncExternalStore)(Bn,Pt),a=Bt(o),n=(0,B.useMemo)(()=>Ia(t.connection),[t]),r=(0,B.useCallback)(w=>{let x=Bt(Pt()),E=!w||w==="workbenches"&&["desktop","cluster"].includes(x.panel);kt({panel:w},{replace:E,backToPanelParent:E})},[]),s=(0,B.useCallback)(()=>r("workbenches"),[r]),i=(0,B.useCallback)(()=>r("inbox"),[r]),d=(0,B.useCallback)(()=>r("transfer"),[r]),c=(0,B.useCallback)(w=>{let x=Bt(Pt());kt({hash:Co(w.id,w.id===x.peerId?x.hash:void 0),panel:"",localHash:x.isRemote?void 0:x.hash},{replace:x.panel==="workbenches"})},[]),p=Oi(a.panel==="workbenches",{peerId:a.peerId,location:o,onSelected:c}),b=(0,B.useCallback)((w,x)=>kt({hash:w},x),[]),g=(0,B.useCallback)((w,x)=>b(Co(a.peerId,w),x),[b,a.peerId]),h=a.isRemote?a.peerId:void 0,u=(0,B.useCallback)((w,x)=>{let E=Bt(Pt());E.isPhone&&E.workspace===a.workspace&&(E.isRemote?E.peerId:void 0)===h&&b(To(a.workspace,w,h),x)},[b,a.workspace,h]),S=(0,B.useCallback)(w=>{let x=Bt(Pt());(x.isRemote?x.peerId:void 0)!==h||x.workspace!==a.workspace||kt({hash:To(w.workspace,zi(w.id),h),panel:"",localHash:x.isPhone||x.isRemote?void 0:x.hash,phoneParent:x.isRemote&&!x.isPhone?{peerId:x.peerId,hash:x.hash}:void 0})},[h,a.workspace]),m=()=>{let w=window.history.state?.godbotLocalHash,x=typeof w=="string"&&w.startsWith("#")?w:"#/godbot";kt({hash:x,panel:""},{replace:a.panel==="workbenches"})},v=p.selectedPeer;return(0,B.useLayoutEffect)(()=>wn(t.get("locale")),[t]),(0,B.useEffect)(()=>{let w=zt(vd+Sn+wd+yd+xd,"workspace-controls");return()=>w.remove()},[]),(0,B.useLayoutEffect)(()=>{if(!a.isRemote&&!a.isPhone)return;let w=sc(),x=Yo();return()=>{x(),w()}},[a.isRemote,a.isPhone]),(0,B.createElement)(B.Fragment,null,a.isPhone&&(!a.isRemote||v)?(0,B.createElement)(B.Suspense,{fallback:(0,B.createElement)(ht,{variant:"boot",title:"Godbot",label:N("Loading\u2026")})},(0,B.createElement)(gb,{key:[a.peerId,a.workspace].join("/"),workspace:a.workspace,route:a.hash,remote:a.isRemote?v:null,onNavigate:u,onOpen:S,local:()=>kt({hash:ji(a,window.history.state),panel:""})})):a.isRemote?v?(0,B.createElement)(B.Suspense,{fallback:(0,B.createElement)(ht,{variant:"boot",title:v.name||N("Remote workbench"),label:N("Connecting\u2026")})},(0,B.createElement)(bb,{key:v.id,selection:p,manage:s,local:m,onOpen:S,colorSchemeControl:(0,B.createElement)(Cd,{ctx:t}),launchSessions:()=>r("remote-session"),route:a.hash,onNavigate:g})):(0,B.createElement)(yb,{route:a,selection:p,openPicker:s,goLocal:m}):(0,B.createElement)(xb,{...e,client:n,openPhone:S,openPicker:s,openInbox:i,openTransfer:d,hash:a.hash,navigateHash:b}),(0,B.createElement)(Fi,{client:n,route:a,setPage:r,selection:p,goLocal:m}))}function yb({route:e,selection:t,openPicker:o,goLocal:a}){let n=!e.peerId||t.restoreError,r=t.choices.find(i=>i.id===e.peerId)?.name,s=(0,B.createElement)(B.Fragment,null,t.restoreError&&(0,B.createElement)("button",{type:"button",className:"bt-soft",onClick:t.retry},N("Refresh")),(0,B.createElement)("button",{type:"button",className:"bt-soft",onClick:o},un("Remote Access")),(0,B.createElement)("button",{type:"button",className:"bt-soft",onClick:a},un("This device")));return(0,B.createElement)(No,{"data-godbot-remote-workbench":"",header:(0,B.createElement)("h1",null,r||N("Remote workbench"))},n?(0,B.createElement)("div",{className:"gb-sv-empty"},(0,B.createElement)("p",{role:"alert"},t.restoreError?da(t.restoreError):N("Connection unavailable")),(0,B.createElement)("div",{className:"gb-chat-tools"},s)):(0,B.createElement)(ht,{variant:"boot",contained:!0,title:r||N("Remote workbench"),label:N("Connecting\u2026"),actions:s}))}function xb({ctx:e,feed:t,snapshot:o,hostIdentity:a,baseHooks:n,client:r,openPhone:s,openPicker:i,openInbox:d,openTransfer:c,hash:p,navigateHash:b}){let[g,h]=(0,B.useState)(!1),[u,S]=(0,B.useState)(!1),m=(0,B.useMemo)(()=>aa(e.slots,n),[e.slots,n]),v=(0,B.useMemo)(()=>Sd(e,b),[e,b]);(0,B.useLayoutEffect)(()=>v.receive(p),[v,p]),(0,B.useLayoutEffect)(()=>{let Z=e.slots.register({name:"conversation.session.header",priority:0,inject:()=>{let pe=e.sessions.activeTarget.getSnapshot();return{sessionId:pe?.partId||pe?.sessionId||"",hooks:n}}},()=>null),re=e.slots.register({name:"settings.general.item",id:"color-scheme",order:1},()=>(0,B.createElement)(Cd,{ctx:e})),ie=e.slots.register({name:"settings.general.item",id:"standalone-info",order:2},()=>(0,B.createElement)(hb,{ctx:e,snapshot:o,hostIdentity:a})),Ee=v.bind(),ne=hd(e,r,{manageLocale:!1,locationRoute:v,clusterButton:pe=>(0,B.createElement)(kd,pe),computerButton:({wide:pe})=>(0,B.createElement)(B.Fragment,null,(0,B.createElement)(Di,{wide:pe,onOpen:()=>S(!0)}),(0,B.createElement)(Ui,{onOpen:i})),onInbox:d,onTransfer:c});return h(!0),()=>{h(!1),Ee(),ne?.(),ie(),re(),Z()}},[e,r,n,o,a,i,d,c,v]);let w=(0,B.useSyncExternalStore)(e.sessions.activeTarget.subscribe,e.sessions.activeTarget.getSnapshot,e.sessions.activeTarget.getSnapshot),x=w?.partId||w?.sessionId||"",E=(0,B.useSyncExternalStore)(Z=>e.slots.subscribe("sidebar.workspaces",Z),()=>e.slots.getVersion("sidebar.workspaces"),()=>e.slots.getVersion("sidebar.workspaces")),R=(0,B.useSyncExternalStore)(Z=>e.slots.subscribe("sidebar.settings",Z),()=>e.slots.getVersion("sidebar.settings"),()=>e.slots.getVersion("sidebar.settings")),I=e.slots.entries("sidebar.workspaces")[0]?.inject?.()?.hooks?.roster,$=(0,B.useMemo)(()=>({wide:!0,renderSlot:m}),[m]),G=(0,B.useMemo)(()=>x?{sessionId:x}:null,[x]),V=e.get("workspaceReview"),te=(0,B.useSyncExternalStore)(V.subscribe,()=>V.getSnapshot()!==null,()=>V.getSnapshot()!==null);return(0,B.createElement)(B.Fragment,null,(0,B.createElement)(No,{sidebar:(0,B.createElement)(B.Fragment,null,(0,B.createElement)(tn,{slots:e.slots,name:"sidebar.workspaces",baseHooks:n,props:fb}),(0,B.createElement)("div",{className:"gb_footArea"},(0,B.createElement)("div",{className:"gb_footerActions"}),(0,B.createElement)("div",{className:"gb_settingsArea"},(0,B.createElement)(tn,{slots:e.slots,name:"sidebar.settings",baseHooks:n,props:$})))),header:(0,B.createElement)(B.Fragment,null,(0,B.createElement)("div",{className:"gb_headerLeading"}),G?(0,B.createElement)(tn,{slots:e.slots,name:"conversation.session.header",baseHooks:n,props:G}):null)},g?(0,B.createElement)(wb,{ctx:e,feed:t,client:r,hostIdentity:a}):(0,B.createElement)(ht,{variant:"boot",contained:!0,title:"Godbot",label:N("Setting up your Main Bot\u2026")})),(0,B.createElement)(tn,{slots:e.slots,name:"shell.overlay",baseHooks:n}),u&&(0,B.createElement)(Mi,{close:()=>S(!1),onOpen:s}),te?(0,B.createElement)(B.Suspense,{fallback:(0,B.createElement)(ht,{variant:"panel",overlay:!0,label:N("Loading\u2026")})},(0,B.createElement)(mb,{state:V})):null,I&&!g?(0,B.createElement)(vb,{ctx:e,useRoster:Z=>(0,B.useSyncExternalStore)(I.subscribe,()=>Z(I.getSnapshot()),()=>Z(I.getSnapshot()))}):null)}function Dw(e){return ra(e)}export{Pw as AppShell,la as applyColorScheme,Dw as createAppBaseHooks,ia as readColorSchemePref};
