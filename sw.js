const version='cats-v1'
const files=['./','./index.html','./style.css','./game.js','./app.webmanifest','./192.png','./512.png','./room.webp','./mashka.webp','./silly.webp','./box0.webp','./box1.webp','./box2.webp']
self.oninstall=e=>e.waitUntil(caches.open(version).then(c=>c.addAll(files)).then(()=>self.skipWaiting()))
self.onactivate=e=>e.waitUntil(caches.keys().then(keys=>Promise.all(keys.filter(k=>k.startsWith('cats-')&&k!==version).map(k=>caches.delete(k)))).then(()=>self.clients.claim()))
self.onfetch=e=>{
  if(e.request.method==='GET') e.respondWith(caches.match(e.request).then(hit=>hit||fetch(e.request)))
}
