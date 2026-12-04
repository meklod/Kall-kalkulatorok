// KALL: notification-only worker; no offline cache of operational data.
self.addEventListener("install",event=>event.waitUntil(self.skipWaiting()));
self.addEventListener("activate",event=>event.waitUntil(self.clients.claim()));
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