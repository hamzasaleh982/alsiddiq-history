self.addEventListener('install',e=>{e.waitUntil(caches.open('hifzi-v1').then(c=>c.addAll(['./','index.html','manifest.json','quran.json','icon192.png','icon512.png'])));self.skipWaiting()});
self.addEventListener('activate',e=>{e.waitUntil(self.clients.claim())});
self.addEventListener('fetch',e=>{e.respondWith(caches.match(e.request).then(r=>r||fetch(e.request)))});
