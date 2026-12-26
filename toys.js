const catLines=[
  ['Ага!','Где?!'],['Ку-ку!','Ау!'],['Цап!','Эх!'],
  ['Вжух!','Бум!'],['Бац!','Дзынь!'],['Шур-шур!','Ой!'],['Хвать!','Ух!'],
  ['Клад!','Апчхи!'],['Ту-ту!','Тупик!'],['Прыг!','Горячо!'],['Лечу!','Хлоп!'],
  ['Пи-пи!','Цап!'],['Буль!','Плюх!'],['Влез!','Тесно!'],['Уф!','Узел!'],
  ['Бис!','А?!'],['Нашли!','Кто?!'],['Та-дам!','Ой!'],['Чик!','Апчхи!'],['Ням!','Пых!']
]
// Little stage props, in a common 100 by 100 drawing space.
const propInk={
 star:'<path fill="#ffd539" d="M50 4L65 32L96 39L73 62L79 94L50 78L21 94L27 62L4 39L35 32Z"/><path stroke-width="6" d="M39 45V49M61 45V49"/><path fill="none" d="M43 58Q50 65 57 58"/>',
 robot:'<rect x="4" y="35" width="92" height="46" rx="22" fill="#326499"/><ellipse cx="50" cy="39" rx="46" ry="27" fill="#75e8ea"/><ellipse cx="50" cy="35" rx="33" ry="16" fill="#fff5c3"/><ellipse cx="50" cy="35" rx="12" ry="8" fill="#fd5f61"/><path stroke="#fff4b1" stroke-width="6" d="M37 73H63"/><path d="M9 74L4 88M17 78L13 94M90 74L96 89M82 79L86 94"/>',
 vase:'<path fill="#31bfd7" d="M31 9H69Q57 31 77 45Q96 71 69 92H31Q4 71 23 45Q43 30 31 9Z"/><path stroke="#ffffbd" stroke-width="8" fill="none" d="M34 22H66M20 60Q48 84 80 60"/><ellipse cx="43" cy="44" rx="7" ry="10" fill="white" stroke="none"/>',
 roll:'<path fill="#e1e9fa" d="M13 15L65 8Q97 7 87 48L95 92L38 86L31 52L11 59Z"/><path fill="white" d="M15 14L67 8Q84 7 85 23L32 32L17 56Z"/><ellipse cx="20" cy="36" rx="15" ry="22" fill="#fff"/><ellipse cx="20" cy="36" rx="6" ry="10" fill="#9a644a"/><path stroke-dasharray="4 7" d="M36 64L85 59"/>',
 curtain:'<rect x="9" y="12" width="82" height="79" rx="5" fill="#80e7ff"/><path stroke="white" d="M50 14V89M11 45H85"/><path fill="#ff5179" d="M4 10H43Q41 52 21 58L36 91H6ZM96 10H57Q59 52 79 58L64 91H94Z"/><path stroke-width="7" stroke="#ffce56" d="M6 57H23M77 57H95M4 8H96"/>',
 box:'<path fill="#d78a3b" d="M14 34L49 11L87 28V82L45 95L14 76Z"/><path fill="#ffcf77" d="M14 34L45 48L87 28L50 11Z"/><path fill="#f3a451" d="M45 48L87 28V82L45 95Z"/><path fill="#512535" d="M51 92V67Q62 38 79 55V84Z"/><path fill="#ffffbf" d="M26 27L62 40L74 34L38 20Z"/>',
 volcano:'<path fill="#ae4852" d="M5 89L33 39H67L95 89Z"/><path fill="#ffb02a" d="M33 36H66L82 64Q74 73 59 52Q40 99 40 56Q24 78 21 58Z"/><path stroke="#ff542a" stroke-width="8" d="M49 22V6M32 23L21 12M69 22L82 8"/>',
 balloon:'<path fill="none" d="M47 58Q69 70 48 94"/><path fill="#ff4677" d="M49 68C-27 4 120 -28 55 68L64 76L41 78Z"/><path fill="none" stroke="#fff5c4" stroke-width="8" d="M32 29Q33 18 45 17"/>',
 jar:'<rect x="20" y="8" width="60" height="16" rx="6" fill="#ffab49"/><path d="M24 24H76Q73 35 87 44V80Q86 93 71 93H29Q13 93 13 80V44Q27 36 24 24Z" fill="#79e3fb" fill-opacity=".72"/><path stroke="white" stroke-width="6" d="M26 48V69"/><path fill="#ff7196" d="M52 73Q25 51 51 51Q76 40 52 73Z"/>',
 paw:'<g fill="#fa637f"><ellipse cx="16" cy="41" rx="11" ry="15"/><ellipse cx="37" cy="22" rx="11" ry="15"/><ellipse cx="64" cy="22" rx="11" ry="15"/><ellipse cx="84" cy="41" rx="11" ry="15"/><path d="M50 43C15 45 4 108 50 86C98 107 83 43 50 43Z"/></g>',
 lamp:'<path fill="#ffdc51" d="M37 70C-39 -8 134 -22 64 70Z"/><path fill="#92c5e1" d="M33 69H68L62 90H39Z"/><path fill="none" d="M45 69L35 42L50 54L65 42L55 69M39 80H62"/><path stroke="#fff" stroke-width="6" d="M26 34L34 23"/>',
 castle:'<path fill="#feba60" d="M9 88V28H34V54H65V28H91V88Z"/><path fill="#ff6580" d="M4 31L21 6L39 31ZM61 31L79 6L96 31Z"/><path fill="#884879" d="M38 88V74A12 12 0 0 1 62 74V88Z"/><path d="M21 39V48M79 39V48" stroke-width="8"/>',
 camera:'<rect x="5" y="26" width="90" height="58" rx="13" fill="#ff735b"/><path fill="#ffca55" d="M24 26L30 14H63L70 26Z"/><circle cx="49" cy="55" r="23" fill="#ffedbe"/><circle cx="49" cy="55" r="16" fill="#3883a2"/><circle cx="43" cy="50" r="6" fill="white" stroke="none"/><path d="M76 37H83" stroke-width="6"/>',
 cookie:'<circle cx="50" cy="50" r="44" fill="#dd763e"/><circle cx="50" cy="46" r="40" fill="#ffcd7b"/><path stroke-width="9" d="M30 30l3 2M65 36l2 1M45 57l4 -2M68 68h1M27 67h1M51 19h2"/>',
 crown:'<path fill="#ffcb2f" d="M14 80L5 22L33 47L50 8L68 47L95 20L85 80Z"/><path d="M16 66H84"/><circle cx="50" cy="53" r="8" fill="#f63c66"/>',
 glasses:'<path d="M6 42H94" stroke-width="7"/><g fill="#562e64"><path d="M5 42H44Q26 94 5 42ZM56 42H95Q74 94 56 42Z"/></g><path stroke="white" d="M13 48L20 55M66 48L73 55"/>',
 cheese:'<path fill="#ffce43" d="M7 41L67 15Q94 29 94 48V83L7 72Z"/><path fill="#ffed95" d="M7 41L67 15Q94 29 94 48Z"/><g fill="#ea8735" stroke="none"><circle cx="27" cy="56" r="7"/><circle cx="67" cy="65" r="9"/><circle cx="60" cy="32" r="6"/></g>',
 worm:'<path d="M9 76Q17 44 31 66T57 48T84 23" stroke-width="21" fill="none"/><path d="M9 76Q17 44 31 66T57 48T84 23" stroke="#ff83a6" stroke-width="13" fill="none"/><circle cx="79" cy="27" r="17" fill="#ff83a6"/><path d="M73 23V26M85 23V26M73 34Q79 40 85 34" fill="none"/>',
 flower:'<path stroke="#298455" stroke-width="7" d="M50 50V93M50 80L26 67M50 89L75 70"/><g fill="#ff6285">'+Array.from({length:6},(_,i)=>'<ellipse cx="50" cy="22" rx="15" ry="17" transform="rotate('+60*i+' 50 41)"/>').join('')+'</g><circle cx="50" cy="41" r="18" fill="#ffe266"/>',
 pot:'<path d="M11 27H89L77 91H23Z" fill="#f77652"/><ellipse cx="50" cy="27" rx="43" ry="15" fill="#774338"/><path stroke="#ffea93" stroke-width="7" d="M22 54L40 72L55 53L71 72"/>',
 cloud:'<path fill="white" d="M25 78Q-9 68 10 43L24 42Q28 2 65 21L75 40Q99 35 94 64L75 78Z"/><path stroke-width="6" d="M36 50V54M61 50V54"/>',
 hat:'<path fill="#51285e" d="M25 73L17 12H82L74 73Z"/><rect x="20" y="49" width="60" height="17" fill="#f95b71"/><rect x="5" y="67" width="90" height="15" rx="7" fill="#875bb3"/>',
 oven:'<rect x="7" y="5" width="86" height="90" rx="10" fill="#69ded7"/><rect x="15" y="30" width="70" height="56" rx="7" fill="#652e55"/><path stroke="white" stroke-width="7" d="M31 40H69"/><path stroke-width="10" d="M22 18H23M40 18H41M77 18H78"/>',
 pin:'<g transform="rotate(32 50 50)"><rect x="4" y="43" width="92" height="14" rx="6" fill="#b55031"/><rect x="19" y="32" width="62" height="36" rx="9" fill="#ffd385"/><path stroke="#fff9cd" d="M29 40H69"/></g>',
 tube:'<path d="M8 33H92V72H8Z" fill="#fba75d"/><ellipse cx="14" cy="52" rx="10" ry="20" fill="#652c42"/><ellipse cx="87" cy="52" rx="10" ry="20" fill="#ffc365"/>',
 bridge:'<path fill="none" stroke-width="9" d="M5 31Q50 93 95 31"/><path stroke="#ffbb65" stroke-width="6" d="M13 28V55M31 42V73M50 46V78M69 42V73M87 28V55"/>',
 drop:'<path fill="#49d6ff" d="M50 4C40 29 1 49 23 80Q50 110 77 80C99 49 60 29 50 4Z"/><path stroke="white" stroke-width="8" d="M34 61L38 51"/>'
}
const spriteCache=new Map()
function propURL(key){
  if(spriteCache.has(key))return spriteCache.get(key)
  let url
  if(propInk[key])url=svg('0 0 100 100',propInk[key])
  else if(/^f\d/.test(key))url=svg('0 0 160 140',furniture[+key.slice(1)][3])
  else if(/^t\d/.test(key))url=playthings[+key.slice(1)].url
  else if(/^z\d/.test(key))url=funnyAnimal(+key.slice(1))
  else if(key==='plant')url=propURL('f10')
  else if(['mouse','fish','wool'].includes(key))url=propURL({mouse:'t1',fish:'t3',wool:'t5'}[key])
  else url=art(key)
  spriteCache.set(key,url)
  return url
}
function funCover(key){
  const pair=['curtain','roll','lamp','castle','balloon'].includes(key)?other:player
  return svg('0 0 200 165','<image href="'+art(pair,0)+'" x="4" y="7" width="130" height="151"/><image href="'+propURL(key)+'" transform="rotate(10 144 99)" x="84" y="40" width="114" height="116"/>')
}
function bonusSticker(n){
  const key=games[15+Math.floor(n/3)][2]
  return n%3===0?propURL(key):n%3===1?propURL(['sock','t2','t0','t8','worm','tube','f14','cloud','cheese','drop','z3','f16','glasses','f13','bridge','hat','pin'][Math.floor(n/3)]):funCover(key)
}

// Each round has its own scene. Its timers and animation stop on navigation.
function adventure(rounds,build){
  goal=rounds
  stage.className='fun'
  const key='mission-'+player+'-'+mode+'-'+level
  try{hits=Math.max(0,Math.min(goal-1,Number(localStorage.getItem(key))||0))}catch{}
  meter()
  function begin(){
    stage.replaceChildren()
    const field=make('div','field',50,59)
    let done=false
    const round=hits
    const live=()=>field.isConnected&&!done&&!locked
    function delay(ms,fn){later(()=>{if(live())fn()},ms)}
    function node(cls,x,y,content='',tag='div'){
      return make(tag,'bit '+cls,x,y,content,field)
    }
    function img(name,x,y,width,cls=''){
      const el=node(cls,x,y,'','img')
      el.style.width='min('+width+'cqw,'+(width*1.35)+'cqh)'
      el.alt=''
      change(el,name)
      return el
    }
    function change(el,name,expression=2){
      el.dataset.key=name
      el.src=expression===2?propURL(name):art(name,expression)
    }
    function button(name,x,y,width,act,cls=''){
      const el=node('pick '+cls,x,y,'','button')
      el.style.width='min('+width+'cqw,'+width*1.35+'cqh)'
      el.dataset.key=name
      inside(el,'img','').src=propURL(name)
      el.onclick=()=>{if(live()){sound.fx('tap');act(el)}}
      return el
    }
    function gesture(from,to){
      if(!motion||level||round)return
      const hand=node('showDrag',...from,'👆')
      move(hand,{left:[pct(from[0]),pct(to[0])],top:[pct(from[1]),pct(to[1])],opacity:[0,1,1,0]},1700)
      delay(1680,()=>hand.remove())
      field.addEventListener('pointerdown',()=>hand.remove(),{capture:true,once:true})
    }
    function guide(title,icons=[]){
      field.querySelector('.tip')?.remove()
      const box=node('tip',50,4,title)
      icons.forEach(id=>inside(box,'img','').src=propURL(id))
      return box
    }
    function point(e){
      const r=field.getBoundingClientRect()
      return [clampTo((e.clientX-r.left)*100/r.width,0,100),clampTo((e.clientY-r.top)*100/r.height,0,100)]
    }
    function drag(el,step,end,down){
      let pointer
      el.classList.add('draggable')
      el.onpointerdown=e=>{
        if(!live()||pointer!=null||!e.isPrimary)return
        pointer=e.pointerId
        el.setPointerCapture(pointer)
        sound.fx('tap')
        down?.(...point(e))
        step(...point(e))
      }
      el.onpointermove=e=>{if(pointer===e.pointerId&&live())step(...point(e))}
      el.onpointerup=e=>{
        if(pointer!==e.pointerId)return
        pointer=null
        if(live())end?.(...point(e))
      }
      el.onlostpointercapture=()=>{pointer=null}
    }
    function fx(x,y,text='✨',noise='bubble'){
      sound.fx(noise)
      const mark=node('poof',x,y,text)
      later(()=>mark.remove(),780)
    }
    function feel(el,good=true){
      if(!el)return
      const name=el.dataset.key
      if([player,other,'run0','run1'].includes(name)){
        change(el,name,good?0:1)
        delay(850,()=>{if(name===el.dataset.key)change(el,name)})
      }
      move(el,{rotate:good?['0deg','-11deg','10deg','0deg']:['0deg','22deg','-17deg','0deg'],scale:[1,good?1.18:.82,1]},480)
    }
    function oops(el){
      if(!live())return
      feel(el,false)
      react(1)
    }
    function win(el,noise='spark'){
      if(!live())return
      done=true
      sound.fx(noise)
      feel(el)
      try{localStorage.setItem(key,String((round+1)%goal))}catch{}
      if(!hit())later(begin,1400)
    }
    function animate(fn){
      loop(dt=>{if(!live())return false;fn(dt);return live()})
    }
    const dots=node('roundDots',50,97)
    for(let i=0;i<goal;i++)inside(dots,'i',i<round?'yes':i===round?'now':'')
    build({field,round,node,img,change,button,guide,drag,delay,fx,feel,oops,win,animate,live})
    const arrow={
      15:[[15,80],[37,25]],17:[[50,82],[25,44]],19:[[42,45],[66,51]],
      23:[[15,79],[47,51]],24:[[50,65],[50,19]],25:[[50,82],[23,30]],
      26:[[50,19],[76,61]],29:[[16,83],[40,39]],31:[[36,54],[66,57]]
    }[mode]
    if(arrow){
      const clue=field.querySelector('.tip img')
      const target=mode===17?field.querySelector('[data-key="paw"]'):mode===25&&clue?Array.from(field.querySelectorAll('img.bit')).find(el=>el.src===clue.src):null
      if(target)arrow[1]=[parseFloat(target.style.left),parseFloat(target.style.top)]
      gesture(...arrow)
    }
  }
  begin()
}
function fly(el,x,y,ms=460,up=12){
  const before={left:el.style.left,top:el.style.top}
  at(el,x,y)
  move(el,[before,{left:pct((parseFloat(before.left)+x)/2),top:pct((parseFloat(before.top)+y)/2-up)},{left:pct(x),top:pct(y)}],ms)
}
const near=(x,y,a,b,r)=>Math.hypot(x-a,y-b)<r
function pathLayer(field,cls=''){
  const wrap=make('div','bit wires '+cls,50,50,'',field)
  wrap.innerHTML='<svg viewBox="0 0 100 100" preserveAspectRatio="none"></svg>'
  return wrap.firstChild
}
function linePath(pts,color='#fff8c6',thick=1,dash=''){
  return '<polyline fill="none" stroke="'+color+'" stroke-linecap="round" stroke-linejoin="round" stroke-width="'+thick+'" stroke-dasharray="'+dash+'" points="'+pts.map(p=>p.join(',')).join(' ')+'"/>'
}
