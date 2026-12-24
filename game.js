const $ = id => document.getElementById(id)
const hero = $('hero'), again = $('again')
const names = {mashka:'Машка', silly:'Силли'}
const motion = !matchMedia('(prefers-reduced-motion: reduce)').matches
let target = -1, player, score, drag, busy = false
const boxes = ['Сердечко','Звезда','Рыбка'].map((label,i)=>{
  const box = document.createElement('button')
  box.className = 'box'
  box.ariaLabel = label
  box.innerHTML = '<img alt="" src="box'+i+'.webp"><div class="slot"><img alt=""></div><img class="front" alt="" src="box'+i+'.webp">'
  box.onclick = ()=>check(i)
  $('boxes').append(box)
  return box
})
function paint(){
  $('stars').innerHTML = [0,1,2].map(i=>'<span class="'+(i<score?'won':'')+'">★</span>').join('')
  $('stars').ariaLabel = 'Звёзды '+score+' из 3'
  try { localStorage.setItem('stars-'+player,score) } catch {}
}
function round(){
  clearParty()
  busy = false
  again.hidden = true
  hero.hidden = false
  const other = player==='silly'?'mashka':'silly'
  target = target<0 ? Math.floor(Math.random()*3) : (target+1+Math.floor(Math.random()*2))%3
  boxes.forEach((box,i)=>{
    box.className = i===target?'box hiding':'box'
    box.querySelector('.slot img').src = other+'.webp'
  })
  paint()
}
document.querySelectorAll('[data-cat]').forEach(button=>button.onclick=()=>{
  player = button.dataset.cat
  score = 0
  try { score = Number(localStorage.getItem('stars-'+player))%3 || 0 } catch {}
  hero.firstChild.src = player+'.webp'
  hero.ariaLabel = names[player]
  $('menu').hidden = true
  $('game').hidden = false
  round()
})
function clearParty(){
  document.querySelectorAll(".friend,.spark").forEach(el=>el.remove())
}
function stop(){
  drag = null
  hero.style.transform = ''
  hero.classList.remove('drag')
}
$('home').onclick = ()=>{
  clearParty()
  stop()
  $('game').hidden = true
  $('menu').hidden = false
}
again.onclick = ()=>{
  if(score===3) score = 0
  round()
}
function move(el,frames,time){
  if(motion) el.animate(frames,{duration:time,easing:'ease-in-out'})
}
function check(i){
  if(busy || drag) return
  const box = boxes[i]
  if(i!==target){
    move(box,{rotate:['0deg','-9deg','8deg','-5deg','0deg']},430)
    move(boxes[target],{translate:['0','0 -12%','0']},550)
    return
  }
  busy = true
  box.className = 'box found'
  const friend = hero.firstChild.cloneNode()
  friend.className = "friend"
  box.querySelector(".slot").append(friend)
  move(box,{translate:['0','0 -9%','0'],rotate:['0deg','5deg','-4deg','0deg']},460)
  score++
  paint()
  hero.hidden = true
  again.hidden = false
  if(score===3){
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
