self.addEventListener('install',e=>{e.waitUntil(caches.open('faraj-v1').then(c=>c.addAll(['./','index.html','manifest.json'])));self.skipWaiting()});
self.addEventListener('fetch',e=>{e.respondWith(caches.match(e.request).then(r=>r||fetch(e.request).then(res=>{const c=res.clone();caches.open('faraj-v1').then(x=>x.put(e.request,c));return res})))});
