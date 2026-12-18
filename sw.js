const cache='wind-journey-v2'
self.addEventListener('install',e=>e.waitUntil(caches.open(cache).then(c=>c.addAll(['./','./index.html','./style.css','./bundle.js','./sky.svg','./app.webmanifest','./192.png','./512.png','./180.png'])).then(()=>self.skipWaiting())))
self.addEventListener('activate',e=>e.waitUntil(caches.keys().then(keys=>Promise.all(keys.filter(k=>k.startsWith('wind-journey-')&&k!==cache).map(k=>caches.delete(k)))).then(()=>self.clients.claim())))
self.addEventListener('fetch',e=>{if(e.request.method==='GET'&&e.request.url.startsWith(self.registration.scope))e.respondWith(caches.open(cache).then(async c=>await c.match(e.request,{ignoreSearch:true})||fetch(e.request)))})

