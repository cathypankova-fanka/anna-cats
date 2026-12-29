const version='cats-v20'
importScripts('./episodes.js')
const movies=episodes.map(item=>new URL(item.video,self.location).href)
const files=["./antics.js","./antics.css","./home.js","./home.css","./memories.js","./chapters.js","./","./fun.css","./toys.js","./mischief.js","./studio.js","./discover.css","./discover.js","./sound.js","./cats.wav","./192.png","./512.png","./app.webmanifest","./bath.webp","./bed.webp","./box0.webp","./box1.webp","./box2.webp","./cartoon.js","./face0.webp","./face1.webp","./face2.webp","./face3.webp","./face4.webp","./face5.webp","./food0.webp","./food1.webp","./game.js","./index.html","./kitchen.webp","./leap0.webp","./leap1.webp","./mashka.webp","./play.js","./activities.css","./care.js","./race.js","./search.js","./prop0.webp","./prop1.webp","./prop2.webp","./prop3.webp","./room.webp","./run0.webp","./run1.webp","./silly.webp","./smile0.webp","./smile1.webp","./sock.webp","./sofa.webp","./style.css","./tail0.webp","./tail1.webp"]
files.push('./toyTrail.js','./toyTrail.css','./carry.js','./carry.css','./houseArt.js','./houseBook.js','./housePlay.js','./house.css','./episodes.js','./song.js','./song.css','./television.svg',...episodes.map(item=>item.cover))
for(let id=0;id<51;id++)files.push('./voice/'+id+'.mp3')
self.oninstall=e=>e.waitUntil(caches.open(version).then(c=>Promise.all([
  c.addAll(files.map(path=>new Request(path,{cache:'reload'}))),
  // A missing film or insufficient space must not prevent the games installing.
  ...movies.map(url=>c.add(new Request(url,{cache:'reload',priority:'low'})).catch(()=>{}))
])).then(()=>self.skipWaiting()))
self.onactivate=e=>e.waitUntil(caches.keys().then(keys=>Promise.all(keys.filter(k=>k.startsWith('cats-')&&k!==version).map(k=>caches.delete(k)))).then(()=>self.clients.claim()))
// Mobile video players request a few bytes first, then seek within the same file.
async function movieRange(hit,header){
  const range=/^bytes=(\d*)-(\d*)$/.exec(header)
  if(!range||!(range[1]||range[2]))return hit
  const data=await hit.blob(),size=data.size
  const start=range[1]?Number(range[1]):Math.max(0,size-Number(range[2]))
  const end=range[1]&&range[2]?Math.min(Number(range[2]),size-1):size-1
  if(start>end)return new Response(null,{status:416,headers:{'Content-Range':'bytes */'+size}})
  return new Response(data.slice(start,end+1),{status:206,headers:{
    'Content-Type':'video/mp4','Accept-Ranges':'bytes','Content-Length':String(end-start+1),
    'Content-Range':'bytes '+start+'-'+end+'/'+size
  }})
}
self.onfetch=e=>{
  const req=e.request
  if(req.method!=='GET')return
  e.respondWith(caches.match(req).then(hit=>{
    if(!hit)return fetch(req)
    if(movies.includes(req.url)&&req.headers.has('Range'))return movieRange(hit,req.headers.get('Range'))
    return hit
  }))
}
