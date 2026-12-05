// KALL TEST: service worker deliberately disabled. Never access or clear production caches.
self.addEventListener("install",()=>self.skipWaiting());
self.addEventListener("activate",event=>event.waitUntil(self.registration.unregister()));
