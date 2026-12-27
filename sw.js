const NAMA='jejak-1',ISI=['./','index.html','manifest.webmanifest','icon-192.png','icon-512.png'];
self.addEventListener('install',e=>{e.waitUntil(caches.open(NAMA).then(c=>c.addAll(ISI)));self.skipWaiting()});
self.addEventListener('activate',e=>e.waitUntil(caches.keys().then(k=>Promise.all(k.filter(n=>n.startsWith('jejak-')&&n!==NAMA).map(n=>caches.delete(n)))).then(()=>self.clients.claim())));
// utamakan versi terbaru dari internet, pakai simpanan saat luring
self.addEventListener('fetch',e=>{if(e.request.method!=='GET'||!e.request.url.startsWith(self.registration.scope))return;
 e.respondWith(fetch(e.request).then(r=>{if(r.ok){const s=r.clone();caches.open(NAMA).then(c=>c.put(e.request,s))}return r}).catch(()=>caches.match(e.request,{ignoreSearch:true}).then(r=>r||caches.match('./'))))});
