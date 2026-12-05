// KALL application shell: no API, token or operational response caching.
const SHELL_CACHE="kall-app-shell-v1";
const scope=self.registration.scope;
const shell=new URL("index.html",scope).href;
const staticNames=["index.html","manifest.webmanifest","kall-app-icon.svg","apple-touch-icon-v4.png"];
const allowed=new Set(staticNames.map(n=>new URL(n,scope).pathname));
self.addEventListener("install",event=>event.waitUntil((async()=>{
 const cache=await caches.open(SHELL_CACHE);
 const response=await fetch(shell,{cache:"reload"});
 if(!response.ok)throw Error("Application shell unavailable");
 await cache.put(shell,response);
 await Promise.all(staticNames.slice(1).map(async name=>{try{const u=new URL(name,scope).href;const r=await fetch(u,{cache:"reload"});if(r.ok)await cache.put(u,r);}catch{}}));
 await self.skipWaiting();
})()));
self.addEventListener("activate",event=>event.waitUntil((async()=>{
 for(const key of await caches.keys())if(key.startsWith("kall-app-shell-")&&key!==SHELL_CACHE)await caches.delete(key);
 await self.clients.claim();
})()));
self.addEventListener("fetch",event=>{
 const req=event.request,u=new URL(req.url);
 if(req.method!=="GET"||u.origin!==self.location.origin||!u.href.startsWith(scope))return;
 const nav=req.mode==="navigate"&&(u.pathname===new URL(scope).pathname||u.pathname===new URL(shell).pathname);
 if(!nav&&!allowed.has(u.pathname))return;
 const key=nav?shell:new URL(u.pathname,u.origin).href;
 event.respondWith((async()=>{
  const cache=await caches.open(SHELL_CACHE);
  try{
   const response=await fetch(req);
   if(response.ok){await cache.put(key,response.clone());return response;}
   if(response.status<500)return response;
  }catch{}
  return await cache.match(key)||new Response("A KALL alkalmazás első megnyitásához internetkapcsolat szükséges.",{status:503,headers:{"Content-Type":"text/plain; charset=utf-8"}});
 })());
});
self.addEventListener("push",event=>{
 let p={};try{p=event.data?.json()||{};}catch{}
 event.waitUntil(self.registration.showNotification(p.title||"KALL Kalkulátorok",{
  body:p.body||"A töltési idő lejárt. Ellenőrizd a kamiontöltést.",
  tag:p.tag||"kall-loading",icon:new URL("kall-app-icon.svg",self.registration.scope).href,
  badge:new URL("kall-app-icon.svg",self.registration.scope).href,
  data:{url:self.registration.scope}
 }));
});
self.addEventListener("notificationclick",event=>{
 event.notification.close();
 event.waitUntil((async()=>{
  const target=self.registration.scope;
  const windows=await self.clients.matchAll({type:"window",includeUncontrolled:true});
  for(const client of windows)if(client.url.startsWith(target)&&"focus" in client)return client.focus();
  return self.clients.openWindow(target);
 })());
});