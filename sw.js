/* Service worker: network first, cache as a fallback for offline use.
 * Bump C for every release. Files listed in PRE are cached on install (missing ones are skipped). */
const C="zvoz-v40";
const PRE=["/","/index.html","/i18n.js","/xmas.js","/obce/zoznam.js","/obce/cana.js","/obce/geca.js","/obce/valaliky.js","/obce/zdana.js","/obce/trstene-pri-hornade.js","/obce/hviezdoslavov.js","/cana/","/geca/","/valaliky/","/zdana/","/trstene-pri-hornade/","/hviezdoslavov/","/icon-192.png","/badge-96.png"];
self.addEventListener("install",e=>{self.skipWaiting();e.waitUntil(caches.open(C).then(c=>Promise.all(PRE.map(u=>c.add(u).catch(()=>{})))))});
self.addEventListener("activate",e=>e.waitUntil(caches.keys().then(k=>Promise.all(k.filter(x=>x!=C).map(x=>caches.delete(x)))).then(()=>self.clients.claim())));
self.addEventListener("fetch",e=>{const r=e.request,u=new URL(r.url);if(r.method!="GET"||u.origin!==location.origin||u.pathname.startsWith("/api/"))return;
e.respondWith(fetch(r).then(res=>{if(res.ok){const cp=res.clone();caches.open(C).then(c=>c.put(r,cp))}return res}).catch(()=>caches.match(r,{ignoreSearch:true}).then(m=>m||caches.match("/index.html"))))});

/* ---- push notifications: text comes ready from netlify/functions/push-send.mjs ---- */
self.addEventListener("push",e=>{let m={};try{m=e.data.json()}catch(x){}
e.waitUntil(self.registration.showNotification(m.title||"Zvoz odpadu",{body:m.body||"",lang:m.lang||"sk",tag:m.tag||"zvoz",icon:"/icon-192.png",badge:"/badge-96.png",data:{url:m.url||"/"}}))});
self.addEventListener("notificationclick",e=>{e.notification.close();const url=new URL((e.notification.data||{}).url||"/",location.origin).href;
e.waitUntil(self.clients.matchAll({type:"window",includeUncontrolled:true}).then(cs=>{const c=cs.find(x=>new URL(x.url).origin==location.origin);return c?c.focus():self.clients.openWindow(url)}))});
/* the browser replaced the subscription on its own: move the saved choices to the new one */
self.addEventListener("pushsubscriptionchange",e=>e.waitUntil((async()=>{const old=e.oldSubscription;let s=e.newSubscription;
if(!s){const k=(await(await fetch("/api/push")).json()).key;s=await self.registration.pushManager.subscribe({userVisibleOnly:true,applicationServerKey:k})}
if(old&&s)await fetch("/api/push",{method:"POST",headers:{"content-type":"application/json"},body:JSON.stringify({sub:s,old:old.endpoint})})})().catch(()=>{})));
