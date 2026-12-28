const version='cats-v15'
const files=["./antics.js","./antics.css","./home.js","./home.css","./memories.js","./chapters.js","./","./fun.css","./toys.js","./mischief.js","./studio.js","./discover.css","./discover.js","./sound.js","./cats.wav","./192.png","./512.png","./app.webmanifest","./bath.webp","./bed.webp","./box0.webp","./box1.webp","./box2.webp","./cartoon.js","./face0.webp","./face1.webp","./face2.webp","./face3.webp","./face4.webp","./face5.webp","./food0.webp","./food1.webp","./game.js","./index.html","./kitchen.webp","./leap0.webp","./leap1.webp","./mashka.webp","./play.js","./activities.css","./care.js","./race.js","./search.js","./prop0.webp","./prop1.webp","./prop2.webp","./prop3.webp","./room.webp","./run0.webp","./run1.webp","./silly.webp","./smile0.webp","./smile1.webp","./sock.webp","./sofa.webp","./style.css","./tail0.webp","./tail1.webp"]
for(let id=0;id<49;id++)files.push('./voice/'+id+'.mp3')
self.oninstall=e=>e.waitUntil(caches.open(version).then(c=>c.addAll(files.map(path=>new Request(path,{cache:'reload'})))).then(()=>self.skipWaiting()))
self.onactivate=e=>e.waitUntil(caches.keys().then(keys=>Promise.all(keys.filter(k=>k.startsWith('cats-')&&k!==version).map(k=>caches.delete(k)))).then(()=>self.clients.claim()))
self.onfetch=e=>{
  if(e.request.method==='GET') e.respondWith(caches.match(e.request).then(hit=>hit||fetch(e.request)))
}
