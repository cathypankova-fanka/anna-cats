const $ = id => document.getElementById(id)
const hero = $('hero'), again = $('again')
const names = {mashka:'Машка', silly:'Силли'}
const motion = !matchMedia('(prefers-reduced-motion: reduce)').matches
let target = -1, player, drag, busy = false
const boxes = ['Сердечко','Звезда','Рыбка'].map((label,i)=>{
  const box = document.createElement('button')
  box.className = 'box'
  box.ariaLabel = label
  box.innerHTML = '<img alt="" src="box'+i+'.webp"><div class="slot"><img alt=""></div><img class="front" alt="" src="box'+i+'.webp">'
  box.onclick = ()=>check(i)
  $('boxes').append(box)
  return box
})
document.querySelectorAll('[data-cat]').forEach(button=>button.onclick=()=>{
  player = button.dataset.cat
  hero.firstChild.src = art(player)
  hero.ariaLabel = names[player]
  $('menu').hidden = true
  $('game').hidden = false
  library()
})
function clearParty(){
  document.querySelectorAll(".friend,.spark").forEach(el=>el.remove())
}
function stop(){
  drag = null
  hero.style.transform = ''
  hero.classList.remove('drag')
}
function move(el,frames,time){
  if(motion) el.animate(frames,{duration:time,easing:'ease-in-out'})
}
function party(){
    for(let n=0;n<18;n++){
      const star = document.createElement('div')
      star.className = "spark"
      star.textContent = '⭐'
      star.style.cssText = 'position:absolute;pointer-events:none;top:-15%;font-size:7vmin;left:'+Math.random()*94+'%'
      if(motion){
        $('game').append(star)
        star.animate({transform:['translateY(0)','translateY(125dvh) rotate(360deg)']},1100+Math.random()*1200).onfinish=()=>star.remove()
      }
    }

}
hero.onpointerdown = e=>{
  if(drag || busy) return
  hero.setPointerCapture(e.pointerId)
  drag = {id:e.pointerId,x:e.clientX,y:e.clientY}
  hero.classList.add('drag')
}
hero.onpointermove = e=>{
  if(e.pointerId!==drag?.id) return
  hero.style.transform = 'translate('+(e.clientX-drag.x)+'px,'+(e.clientY-drag.y)+'px)'
}
hero.onpointerup = e=>{
  if(e.pointerId!==drag?.id) return
  const tapped = Math.hypot(e.clientX-drag.x,e.clientY-drag.y)<10
  stop()
  if(tapped) return hint()
  const i = boxes.findIndex(box=>{
    const r = box.getBoundingClientRect()
    return e.clientX>=r.left && e.clientX<=r.right && e.clientY>=r.top-r.height*.45 && e.clientY<=r.bottom+12
  })
  if(i>=0) check(i)
}
function hint(){
  move(boxes[target],{rotate:['0deg','-6deg','6deg','0deg']},540)
  move(hero,{translate:['-50% 0','-50% -12%','-50% 0']},320)
}
hero.onclick = e=>{if(!e.detail) hint()}
hero.onpointercancel = stop
window.addEventListener('resize',stop)
if('serviceWorker' in navigator) navigator.serviceWorker.register('./sw.js').catch(console.warn)
function round(){
  busy=true
  hero.hidden=false
  document.querySelectorAll('.friend').forEach(el=>el.remove())
  target=Math.floor(Math.random()*3)
  boxes.forEach((box,i)=>{
    box.className='box'
    box.style.transform=''
    box.style.transition=''
    box.querySelector('.slot img').src=art(other)
  })
  const chosen=boxes[target]
  chosen.classList.add('showCat')
  const slots=boxes.map(el=>el.getBoundingClientRect())
  const order=[0,1,2]
  function shuffle(n){
    chosen.classList.remove('showCat')
    if(!n||!motion){
      busy=false
      if(!level||!motion)chosen.classList.add('hiding')
      return
    }
    const j=(target+1+Math.floor(Math.random()*2))%3
    ;[order[j],order[target]]=[order[target],order[j]]
    boxes.forEach((box,i)=>{
      const a=slots[i],b=slots[order[i]]
      box.style.transition='transform .62s ease-in-out'
      box.style.transform='translate('+(b.left-a.left)+'px,'+(b.top-a.top)+'px)'
    })
    later(()=>shuffle(n-1),750)
  }
  later(()=>shuffle(level),1250)
}
function check(i){
  if(busy||drag||locked)return
  busy=true
  const box=boxes[i]
  if(i!==target){
    box.querySelector('.slot img').src=src('prop'+Math.floor(rand(0,4)))
    box.classList.add('showCat')
    react(1)
    hint()
    later(()=>{box.classList.remove('showCat');busy=false},880)
    return
  }
  box.className='box found'
  const friend=hero.firstChild.cloneNode()
  friend.src=art(player,0);box.querySelector('.slot img').src=art(other,0)
  friend.className='friend'
  box.querySelector('.slot').append(friend)
  hero.hidden=true
  if(!hit())later(round,1150)
}
window.addEventListener('resize',()=>{
  if(typeof mode!=='undefined'&&mode===2&&!locked)start(mode,level)
})
