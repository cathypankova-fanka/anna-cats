const $ = id => document.getElementById(id)
const names = {mashka:'Машка', silly:'Силли'}
const motion = !matchMedia('(prefers-reduced-motion: reduce)').matches
let player
document.querySelectorAll('[data-cat]').forEach(button=>button.onclick=()=>{
  player = button.dataset.cat
  $('menu').hidden = true
  $('game').hidden = false
  library()
  sound.voice('hello')
})
function clearParty(){
  document.querySelectorAll('.spark').forEach(el=>el.remove())
}
function move(el,frames,time){
  if(motion) el.animate(frames,{duration:time,easing:'ease-in-out'})
}
function party(){
  if(!motion)return
  for(let n=0;n<18;n++){
    const star=document.createElement('div')
    star.className='spark'
    star.textContent='⭐'
    star.style.cssText='position:absolute;pointer-events:none;top:-15%;font-size:7vmin;left:'+Math.random()*94+'%'
    $('game').append(star)
    star.animate({transform:['translateY(0)','translateY(125dvh) rotate(360deg)']},1100+Math.random()*1200).onfinish=()=>star.remove()
  }
}
if('serviceWorker' in navigator) navigator.serviceWorker.register('./sw.js').catch(console.warn)
