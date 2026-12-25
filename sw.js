const version='cats-v2'
const files=["./","./192.png","./512.png","./app.webmanifest","./bath.webp","./bed.webp","./box0.webp","./box1.webp","./box2.webp","./food0.webp","./food1.webp","./game.js","./index.html","./kitchen.webp","./leap0.webp","./leap1.webp","./mashka.webp","./play.js","./room.webp","./run0.webp","./run1.webp","./silly.webp","./smile0.webp","./smile1.webp","./sock.webp","./sofa.webp","./style.css","./tail0.webp","./tail1.webp"]
self.oninstall=e=>e.waitUntil(caches.open(version).then(c=>c.addAll(files)).then(()=>self.skipWaiting()))
self.onactivate=e=>e.waitUntil(caches.keys().then(keys=>Promise.all(keys.filter(k=>k.startsWith('cats-')&&k!==version).map(k=>caches.delete(k)))).then(()=>self.clients.claim()))
self.onfetch=e=>{
  if(e.request.method==='GET') e.respondWith(caches.match(e.request).then(hit=>hit||fetch(e.request)))
}
