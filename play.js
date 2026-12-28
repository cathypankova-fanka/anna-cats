const stage=$('stage'), shelf=$('library')
const games=[
  ['Гонки','room','run',race,'🏁'],
  ['Поймай пятки!','bed','sock',feet,''],
  ['Прятки','room','hide',hideAndSeek,''],
  ['Грязные лапки','room','cat',draw,'🐾'],
  ['Диван','sofa','leap',scratch,'🪶'],
  ['Тихо, лапки!','kitchen','food1',steal,'👀'],
  ['Купание','bath','cat',wash,'🫧'],
  ['Причёски','room','cat',salon,'🎀'],
  ['Чистим зубки','bath','smile',teeth,'🪥'],
  ['Лови рыбку!','kitchen','food0',catchFood,''],
  ['Где хвост?','bed','tail',tail,''],
  ['Кручу-верчу','kitchen','cup',cups,''],
  ['Лупа','room','lens',tinyThings,''],
  ['Фонарик','bed','light',torchHunt,''],
  ['Бантик','sofa','bow',bowChase,''],
  ['Пылесос','room','robot',ride],
  ['Лапкой — бац!','kitchen','vase',knock],
  ['Размотай!','bath','roll',paperTrail],
  ['На штору!','room','curtain',climb],
  ['Цветы','room','plant',garden],
  ['Тоннели','room','box',tunnels],
  ['Пол — лава!','sofa','volcano',lava],
  ['На шариках','room','balloon',flight],
  ['Побег мышки','kitchen','mouse',escapeMouse],
  ['Рыбалка','bath','fish',fishing],
  ['Коты в банке','room','jar',liquid],
  ['Распутай!','bed','wool',untangle],
  ['Повторюшка','sofa','paw',copyCat],
  ['Что не так?','room','lamp',changes],
  ['Котозамок','room','castle',castle],
  ['Фотостудия','bed','camera',photo],
  ['Пекарня','kitchen','cookie',bakery]
]
let mode,cat,other,session,frame
const pct=n=>n+'%'
const rand=(a,b)=>a+Math.random()*(b-a)
const src=name=>name+'.webp'
function reset(){
  sound.reset()
  document.querySelectorAll('.homeWorld,.snapBtn,.cinema,.bonusToast,.visitor').forEach(el=>el.remove())
  clearTimeout(moodTimeout)
  stage.onpointercancel=null
  stage.onpointerdown=stage.onpointermove=stage.onlostpointercapture=stage.onpointerup=null
  session?.abort()
  session=new AbortController()
  cancelAnimationFrame(frame)
  clearParty()
  stage.replaceChildren()
  stage.className=''; stage.inert=false; stage.onclick=null; stage.style.pointerEvents=''; document.querySelectorAll('.pet,.prize').forEach(el=>el.remove())
  for(const id of ['stars','library','stage']) $(id).hidden=true
  document.body.style.backgroundImage=''
  $('game').hidden=false
  $('home').ariaLabel='К играм'
}
let shelfPosition
function library(){
  reset()
  mode=-1
  den.fromRoom=false
  cat=Number(player==='silly')
  other=cat?'mashka':'silly'
  $('home').ariaLabel='Выбрать кота'
  shelf.hidden=false
  shelf.replaceChildren()
  const list=inside(shelf,'div','gameList')
  list.innerHTML=games.map(([name,bg,art,fn,icon=''],i)=>{
    const file=art==='cat'?player:art==='tail'?art+(1-cat):['run','leap','smile'].includes(art)?art+cat:art
    let medal='★'.repeat(Math.ceil(saved(i)))
    try{if(!medal&&localStorage.getItem('win-'+player+i)) medal='★★★'}catch{}
    const cover=i>=15?funCover(art):i>=12?discoveryCover(art):art==='cup'?cupCover():art==='hide'?hideCover(other):src(file)
    return '<button style="background-image:url('+src(bg)+')" data-game="'+i+'"><img src="'+cover+'" alt=""><i>'+icon+'</i><em>'+medal+'</em><b>'+name+'</b></button>'
  }).join('')
  // Anchor the list to a game, since rows change from three to four cards on rotation.
  const cards=[...list.children]
  den.banner(list)
  let height,width
  function remember(card){
    shelfPosition={index:+card.dataset.game,offset:(card.offsetTop-list.scrollTop)/height}
  }
  function updateScroll(){
    if(!height||height!==list.clientHeight||width!==list.clientWidth)return
    const limit=list.scrollHeight-height
    const top=clampTo(list.scrollTop,0,limit)
    shelf.style.setProperty('--progress',pct(100*top/(limit||1)))
    if(top===0)shelfPosition=null
    else if(top>=limit-1)shelfPosition={end:true}
    else remember(cards.find(c=>c.offsetTop+c.offsetHeight>top+height/2)||cards.at(-1))
  }
  function layout(){
    if(!list.clientHeight||(height===list.clientHeight&&width===list.clientWidth))return
    height=list.clientHeight;width=list.clientWidth
    shelf.style.setProperty('--thumb',pct(100*height/list.scrollHeight))
    if(shelfPosition?.end)list.scrollTop=list.scrollHeight
    else if(shelfPosition){
      const card=cards[shelfPosition.index]
      list.scrollTop=card.offsetTop-shelfPosition.offset*height
    }else list.scrollTop=0
    updateScroll()
  }
  cards.forEach(card=>card.onclick=()=>{
    remember(card)
    start(+card.dataset.game)
  })
  layout()
  watchSize(list,layout)
  list.onscroll=updateScroll
  const album=make('button','albumLink',0,0,'',shelf)
  album.ariaLabel='Комната с наклейками'
  album.innerHTML='<img alt="" src="prop2.webp"><b>Наклейки</b>'
  album.onclick=stickerRoom
  const swap=make('button','swap',0,0,'',shelf)
  swap.innerHTML='<img alt="" src="'+src(other)+'"><b>⇄ '+names[other]+'</b>'
  swap.onclick=()=>document.querySelector('[data-cat='+other+']').click()
}
$('home').onclick=()=>{
  if(den.fromRoom&&mode!==-1){den.open();return}
  if(mode!==-1){
    library()
    sound.fx('tap')
    return
  }
  reset()
  sound.fx('tap')
  $('game').hidden=true
  $('menu').hidden=false
}
let level, hits, goal, locked, mood, moodTimeout
function saved(i){
  // Half steps are the two new missions between the original sticker checkpoints.
  let progress=0
  try{progress=Number(localStorage.getItem('round-'+player+i))}catch{}
  if(progress===.5||progress===1.5)return progress
  if(i===6||i===8)return careResume(i).chapter
  return [1,2].includes(progress)?progress:0
}
function start(i,step=saved(i),part,automatic=false){
  reset()
  mode=i
  level=step
  locked=false
  hits=0
  goal=1
  $('stars').hidden=false
  const pet=make('button','pet',88,10,'',$('game'))
  pet.ariaLabel='Погладить кота'
  pet.onclick=()=>{
    sound.voice('pet')
    react(0)
    burst(84,17,'💗')
    den.hint()
  }
  mood=inside(pet,'img','mood')
  mood.alt=''
  react(2)
  const [,bg,,play]=games[i]
  document.body.style.backgroundImage='url("'+scenery(bg)+'")'
  stage.hidden=false
  if(!automatic)sound.fx('tap')
  meter()
  if(!Number.isInteger(step))extraChapter()
  else if(i===6||i===8)play(part)
  else if(play===race||play===cups)play(automatic)
  else play()
  den.duringGame(part)
}
function advance(step,part=0){
  locked=true
  stage.inert=true
  // The session cancels this transition if the player leaves during the reaction.
  later(()=>start(mode,step,part,true),1100)
}
function react(kind){
  sound.reaction(kind)
  if(kind!==2&&mode!==2&&motion){
    const exclaim=kind===1?choose(['Ой!','Упс!','Мя?!']):choose(['Мур-р!','Мяу!','Ура!'])
    const word=make('div','comic',79,mode>=12?31:23,exclaim)
    if(mode>=12&&mode<games.length){
      word.classList.add('comicCat')
      const head=inside(word,'img','')
      head.src=art(player,kind)
      word.firstChild.textContent=choose([exclaim,catLines[mode-12][kind]])
    }
    word.previousElementSibling?.classList.contains('comic')&&word.previousElementSibling.remove()
    setTimeout(()=>word.remove(),960)
  }
  for(const el of document.querySelectorAll('.art[data-file]')){
    const file=el.dataset.file||player
    if([player,'run'+cat,'smile'+cat].includes(file))el.src=art(file,kind)
  }
  clearTimeout(moodTimeout)
  mood.src=src('face'+(cat*3+kind))
  move(mood,{scale:[.85,1.22,1],rotate:kind===1?['0deg','-15deg','12deg','0deg']:['0deg','6deg','0deg']},480)
  if(kind!==2)moodTimeout=setTimeout(()=>{if(!locked&&mode!==-1)react(2)},1450)
}
function meter(){
  $('stars').innerHTML=[1,2,3].map(i=>'<span class="'+(i<=Math.ceil(level)?'won':'')+'">★</span>').join('')+
    '<div class="track"><div style="width:'+pct(Math.min(100,hits*100/goal))+'"></div></div>'
  $('stars').ariaLabel='Уровень '+Math.min(5,level*2+1)+' из 5. Выполнено '+hits+' из '+goal
}
function hit(){
  if(locked)return true
  hits++
  if(hits>=goal){finish();return true}
  react(0)
  meter()
  return false
}
function finish(win=true){
  if(locked)return
  locked=true
  session.abort();session=new AbortController()
  document.querySelector('.visitor')?.remove()
  cancelAnimationFrame(frame)
  stage.inert=true
  react(win?0:1)
  const played=level
  if(win){
    sound.fx('win')
    if(mode===6||mode===8)saveCare((Math.floor(played)+1)%3,0)
    if(Number.isInteger(played))unlockSticker(mode,played)
    level=played===2?3:played+.5
    meter()
    den.earn(level===3?5:2)
    try{
      localStorage.setItem('round-'+player+mode,level===3?0:level)
      if(level===3)localStorage.setItem('win-'+player+mode,'1')
    }catch{}
    if(level<3)return advance(level)
    return later(()=>finale(()=>showResult(true,played)),700)
  }
  later(()=>showResult(win,played),1100)
}
function showResult(win,played){
  if(win)party()
  const prize=make('div','prize',50,50,'',$('game'))
  const face=make('img','',0,0,'',prize)
  face.src=mood.src
  face.alt=win?'Ура!':'Попробуем ещё раз?'
  const ribbon=make('div','ribbon',0,0,win?'★'.repeat(level):'↻',prize)
  prize.classList.add('final')
  ribbon.hidden=!win
  const button=make('button','action',0,0,'↻',prize)
  button.ariaLabel='Повторить этап'
  button.onclick=()=>start(mode,played,0)
  if(win){
    const sticker=inside(prize,'button','reward')
    sticker.ariaLabel='Открыть комнату с наклейками'
    sticker.innerHTML='<img alt="" src="'+stickerArt(mode*3+played)+'">'
    sticker.onclick=stickerRoom
    const next=make('button','action next',0,0,'✓',prize)
    next.ariaLabel=den.fromRoom?'Вернуться в дом':'Выбрать игру'
    next.onclick=()=>{den.fromRoom?den.open():library();sound.fx('tap')}
    if([3,4,7].includes(mode)){
      const close=inside(prize,'button','action keepPlaying')
      close.textContent='×'
      close.ariaLabel='Продолжить свободную игру'
      close.onclick=()=>{
        sound.fx('tap')
        close.remove()
        stage.inert=false
        prize.classList.add('mini')
      }
    }
  }
}
function make(tag,cls,x,y,content='',parent=stage){
  const el=document.createElement(tag)
  el.className=cls
  at(el,x,y)
  if(content) el.textContent=content
  parent.append(el)
  return el
}
function at(el,x,y){el.style.left=pct(x);el.style.top=pct(y)}
function picture(file,x,y,size,parent=stage){
  const el=make('img','art',x,y,'',parent)
  el.dataset.file=file; el.src=art(file)
  el.alt=''
  el.style.width=size
  return el
}
function toy(file,x,y,size,label){
  const el=make('button','toy',x,y)
  el.ariaLabel=label
  el.style.width=size
  el.append(new Image())
  el.firstChild.src=art(file)
  el.firstChild.alt=''
  return el
}
function later(fn,ms){
  const signal=session.signal
  const id=setTimeout(()=>{signal.removeEventListener('abort',cancel);fn()},ms)
  const cancel=()=>clearTimeout(id)
  signal.addEventListener('abort',cancel,{once:true})
}
function burst(x,y,mark='✨'){
  const el=make('span','burst',x,y,mark)
  move(el,{transform:['translateY(0)','translateY(-13vmin)'],opacity:[1,0]},750)
  setTimeout(()=>el.remove(),760)
}
function swipe(el,fn){
  let active,last
  function input(e){
    const r=el.getBoundingClientRect()
    const x=(e.clientX-r.left)*100/r.width,y=(e.clientY-r.top)*100/r.height
    if(x<0||x>100||y<0||y>100)return
    if(last && Math.hypot(e.clientX-last.clientX,e.clientY-last.clientY)<6)return
    fn(x,y,last)
    last=e
  }
  el.onpointerdown=e=>{
    if(active!=null)return
    active=e.pointerId
    last=null
    el.setPointerCapture(active)
    input(e)
  }
  el.onpointermove=e=>{if(e.pointerId===active)input(e)}
  el.onlostpointercapture=()=>{active=null}
}
function pounce(x,y){
  sound.fx('jump')
  const jumper=picture('run'+cat,x,y,'min(42vw,42vh)')
  jumper.style.scale=x<50?'-1 1':'1'
  move(jumper,{transform:['translateY(32vh)','translateY(-4vh)','translateY(0)']},370)
  later(()=>jumper.remove(),640)
}
function loop(fn){
  let prev
  function tick(t){
    const dt=prev?Math.min(.06,(t-prev)/1000):0
    prev=t
    if(fn(dt)!==false)frame=requestAnimationFrame(tick)
  }
  frame=requestAnimationFrame(tick)
}
function bar(items,choose){
  const row=make('div','bar',50,89)
  items.forEach((v,i)=>{
    const chip=make('button','chip',0,0,v.startsWith('#')?'':v,row)
    if(v.startsWith('#'))chip.style.background=v
    chip.ariaLabel=(mode===6?['Губка','Душ','Полотенце']:['Грязь','Малина','Море','Солнце','Губка'])[i]||v
    chip.onclick=e=>{
      if(e.isTrusted)sound.fx('tap')
      row.querySelectorAll('button').forEach(b=>b.classList.toggle('picked',chip===b))
      choose(i)
    }
  })
  return row
}
function drawingSurface(paint){
  const sheet=make('canvas','paper',50,50)
  sheet.width=1440;sheet.height=1100
  const ctx=sheet.getContext('2d'),marks=[]
  let ratio
  function render([x,y,...args]){
    ctx.save()
    ctx.translate(x*14.4,y*11)
    ctx.scale(1,ratio)
    paint(ctx,...args)
    ctx.restore()
  }
  // Repaint in screen proportions without replaying hits or sounds.
  function fit(){
    if(!sheet.clientHeight||!sheet.clientWidth)return
    ratio=sheet.clientWidth/sheet.clientHeight*sheet.height/sheet.width
    ctx.clearRect(0,0,sheet.width,sheet.height)
    marks.forEach(render)
  }
  fit()
  watchSize(sheet,fit)
  return {sheet,stamp(...mark){marks.push(mark);render(mark)}}
}
function model(file){
  const wrap=make('div','model',50,50)
  picture(file,50,50,'100%',wrap)
  return wrap
}
function feet(){hunt(true)}
function tail(){hunt(false)}
function hunt(socks){
  goal=8+level*2
  if(socks)make('div','sheet',50,25).style.backgroundImage='url("'+scenery('bed')+'")'
  const hunter=picture(player,50,87,'min(33vw,22vh)')
  let serial=0,failures=0
  function peek(){
    sound.fx('rustle')
    const turn=++serial
    const choices=shuffled([17,50,83])
    let left=socks&&level>0&&hits%3===1?2:1
    const total=Math.min(3,left+level+(hits>=3?1:0))
    const group=[]
    function clear(){
      serial++
      group.forEach(e=>e.remove())
    }
    for(let i=0;i<total;i++){
      const x=choices[i],y=socks?54:rand(34,63)
      const right=i<left
      const file=right?(socks?'sock':'tail'+(1-cat)):choose(['prop1','prop3','prop0','prop2'])
      const obj=toy(file,x,y,right&&socks?'min(26vw,22vh)':'min(29vw,25vh)',right?(socks?'Пятка':'Хвост'):'Игрушка')
      group.push(obj)
      if(right)obj.classList.add(socks?'wiggle':'plume')
      else obj.classList.add('decoy')
      if(x>65)obj.style.scale='-1 1'
      obj.onclick=()=>{
        if(turn!==serial||locked)return
        if(!right){
          react(1);burst(x,y,'💫')
          obj.remove()
          return
        }
        obj.remove()
        pounce(x,y+9)
        at(hunter,x,87)
        burst(x,y,'💗')
        failures=0
        if(--left>0)return
        clear()
        if(!hit())later(peek,1100)
      }
    }
    later(()=>{
      if(turn!==serial)return
      clear()
      failures++
      if(failures===1)react(1)
      later(peek,350)
    },(motion?5600-level*350:8500)+Math.min(failures,3)*1200)
  }
  peek()
}
function orderCard(){
  const card=picture('food0',18,30,'min(20vw,17vh)')
  card.classList.add('order')
  return card
}
function steal(){
  const guard=picture(other,50,39,'min(46vw,36vh)')
  const sign=make('span','sign',77,35)
  const thief=picture(player,16,85,'min(29vw,26vh)')
  const card=orderCard()
  let looking=false,wanted=0,foods=[],remaining=0
  goal=8+level*2
  function turn(){
    if(locked)return
    looking=!looking
    guard.style.transform=looking?'':'translateY(60%) rotate(25deg)'
    guard.style.opacity=looking?1:0
    sign.textContent=looking?'👀':'💤'
    const time=looking?rand(1800,2750):rand(4700,6200)-level*350
    if(!looking)later(()=>{sign.textContent='⏳';sound.fx('rustle')},time-1100)
    later(turn,time)
  }
  function fill(){
    foods.forEach(el=>el.remove())
    foods=[]
    const count=3+level
    const menu=shuffled([0,1,0,1,1]).slice(0,count)
    remaining=count
    for(let i=0;i<count;i++){
      const kind=menu[i]
      const x=12+76*i/(count-1)
      const food=toy('food'+kind,x,64+i%2*9,'min(19vw,20vh)',kind?'Креветка':'Рыбка')
      foods.push(food)
      food.onclick=()=>{
        if(locked)return
        if(looking||kind!==wanted){
          react(1)
          move(guard,{rotate:['0deg','-12deg','10deg','0deg']},520)
          burst(x,62,'💫')
          if(looking&&hits>0){hits--;meter()}
          return
        }
        food.disabled=true
        sound.fx('crunch')
        at(food,16,84)
        later(()=>food.remove(),320)
        move(thief,{scale:[1,1.14,1]},400)
        if(hit())return
        if(--remaining===0)later(fill,680)
        else request()
      }
    }
    request()
  }
  function request(){
    const available=foods.filter(el=>!el.disabled)
    const pick=available[Math.floor(rand(0,available.length))]
    wanted=Number(pick.firstChild.src.includes('food1'))
    card.src=src('food'+wanted)
    move(card,{scale:[.75,1.2,1]},360)
  }
  turn()
  fill()
}
function catchFood(){
  goal=8+level*2
  const catcher=picture(player,50,85,'min(33vw,28vh)')
  const card=orderCard()
  at(card,13,28)
  let cx=50,elapsed=0,items=[],wanted=0
  const arrow=make('div','warning',50,62,'↔')
  swipe(stage,x=>{sound.fx('step');arrow.remove();cx=Math.max(10,Math.min(90,x));at(catcher,cx,85)})
  function spawn(){
    const x=rand(20,83)
    const kind=items.some(o=>o.kind===wanted)?1-wanted:wanted
    const el=picture('food'+kind,x,13,'min(19vw,16vh)')
    el.classList.add('fall')
    items.push({el,x,kind,y:13,phase:rand(0,6)})
  }
  loop(dt=>{
    elapsed-=dt
    if(elapsed<=0){spawn();elapsed=2.25-level*.18}
    for(const o of items){
      o.y+=dt*(15+level*2.5)
      const x=o.x+level*5*Math.sin(o.phase+o.y/15)
      at(o.el,x,o.y)
      if(o.y>71&&Math.abs(cx-x)<13){
        o.el.remove()
        o.y=110
        if(o.kind===wanted){
          sound.fx('crunch')
          burst(x,70,'💛')
          move(catcher,{transform:['translateY(0)','translateY(-5vh)','translateY(0)']},400)
          if(hit())return false
          wanted=level?Math.floor(rand(0,2)):0
          card.src=src('food'+wanted)
        }else{react(1);burst(x,70,'💫')}
      }else if(o.y>98)o.el.remove()
    }
    items=items.filter(o=>o.y<=98)
  })
}
function draw(){
  stage.className='floor'
  const kitten=picture(player,50,73,'min(20vw,18vh)')
  const inks=['#74412d','#d73365','#147eaa','#f9b020','🧽']
  let ink=0,lastX,lastY
  const row=bar(inks,i=>ink=i)
  row.firstChild.click()
  // Trace the suggested shapes with colour-matched prints.
  const paths=[
    [[26,44],[31,34],[42,34],[50,41],[58,34],[69,34],[74,44],[69,53],[60,60],[50,68],[40,60],[31,53]],
    [[16,49],[30,40],[44,34],[59,36],[72,45],[83,35],[83,61],[72,51],[59,60],[44,63],[30,57],[36,45],[54,48],[55,55]],
    Array.from({length:20},(_,i)=>{const a=i*Math.PI/10,r=i%4===0?32:i%2?24:16;return [50+r*Math.sin(a),49-r*.82*Math.cos(a)]})
  ]
  const path=paths[level]
  goal=path.length
  const markers=path.map(([x,y],i)=>{
    const dot=make('div','guide',x,y,'🐾')
    const color=level?Math.floor(i/4)%4:0
    dot.style.background=inks[color]
    dot.dataset.color=color
    return dot
  })
  function cue(){
    const next=markers.find(m=>!m.hidden)
    if(next){
      next.classList.add('pulse')
      row.querySelectorAll('button').forEach((b,i)=>b.classList.toggle('suggest',i===+next.dataset.color))
    }
  }
  cue()
  const {sheet,stamp}=drawingSurface((ctx,color,angle)=>{
    ctx.rotate(angle)
    if(color===4){
      ctx.globalCompositeOperation='destination-out'
      ctx.beginPath();ctx.arc(0,0,85,0,7);ctx.fill()
    }else{
      ctx.fillStyle=inks[color]
      for(const [u,v,r] of [[0,10,19],[-24,-6,8],[-10,-21,9],[10,-21,9],[24,-6,8]]){
        ctx.beginPath();ctx.arc(u,v,r,0,7);ctx.fill()
      }
    }
  })
  swipe(sheet,(x,y,last)=>{
    const a=x*14.4,b=y*11
    if(last&&Math.hypot(a-lastX,b-lastY)<(ink===4?15:36))return
    sound.fx(ink===4?'rub':'step')
    stamp(x,y,ink,Math.atan2(b-lastY,a-lastX)+Math.PI/2||0)
    if(ink!==4){
      markers.forEach((dot,i)=>{
        if(dot.hidden||Math.hypot(path[i][0]-x,path[i][1]-y)>5)return
        if(ink!==+dot.dataset.color){
          row.children[dot.dataset.color].classList.add('suggest')
          return
        }
        dot.hidden=true
        burst(x,y)
        hit()
        cue()
      })
    }
    at(kitten,x,Math.max(14,y-12))
    lastX=a;lastY=b
  })
}
function scratch(){
  const {sheet,stamp}=drawingSurface(ctx=>{
    for(const d of [-33,0,33]){
      ctx.beginPath();ctx.moveTo(d,-29)
      ctx.quadraticCurveTo(d-26,23,d-18,73)
      ctx.strokeStyle='#123343';ctx.lineWidth=12;ctx.stroke()
      ctx.strokeStyle='#ffedc7';ctx.lineWidth=5;ctx.stroke()
    }
  })
  const kitten=picture(player,50,83,'min(33vw,26vh)')
  goal=5+level*2
  let x,y,strokes=0,previous=0
  const mouse=picture('prop1',50,50,'min(24vw,22vh)')
  mouse.classList.add('mouse')
  function scurry(){
    x=rand(16,84);y=rand(30,63)
    at(mouse,x,y)
    mouse.style.scale=x>50?'1':'-1 1'
    strokes=0
    previous=0
  }
  scurry()
  const arrow=make('div','warning',50,22,'🐾 ↕')
  swipe(sheet,(a,b,last)=>{
    if(b<18||b>80)return
    if(last&&Math.abs(b-previous)<3)return
    sound.fx('scratch')
    previous=b
    at(kitten,a,Math.min(85,b+19))
    const near=Math.abs(x-a)<13&&Math.abs(y-b)<13
    stamp(a,b)
    if(!near||locked)return
    arrow.remove()
    burst(a,b,'🪶')
    if(++strokes>=3+level){
      if(hit()){mouse.remove();return}
      scurry()
    }else move(mouse,{rotate:['0deg','24deg','-18deg','0deg']},290)
  })
}
function scrub(wrap,spots,tool,mark,done,passes=2,radius=10){
  const hand=make('span','hand',50,88,tool,wrap)
  const dots=spots.map(([x,y])=>make('span','dot',x,y,mark,wrap))
  dots[0].classList.add('rub')
  const left=spots.map(()=>passes)
  goal=spots.length*passes
  hits=0
  meter()
  swipe(wrap,(x,y)=>{
    sound.fx('comb')
    sound.voice('purr')
    at(hand,x,y)
    let best=-1,d=radius
    spots.forEach(([a,b],i)=>{
      const dist=Math.hypot(x-a,y-b)
      if(left[i]&&dist<d){best=i;d=dist}
    })
    if(best<0)return
    const dot=dots[best]
    dot.style.scale=.46+.54*(--left[best])/passes
    hits++
    meter()
    if(!left[best]){
      dot.hidden=true
      dots.find(el=>!el.hidden)?.classList.add('rub')
      react(0)
      const r=dot.parentElement.getBoundingClientRect(),s=stage.getBoundingClientRect()
      burst((r.left-s.left+r.width*x/100)*100/s.width,(r.top-s.top+r.height*y/100)*100/s.height,tool==='🚿'?'💦':'✨')
    }
    if(hits===goal){
      wrap.onpointerdown=wrap.onpointermove=null
      hand.remove()
      done()
    }
  })
}
function salon(){
  const wrap=model(player)
  const marks=[[25,35],[74,40],[32,50],[65,61],[42,69],[62,84],[18,72]]
  scrub(wrap,marks,'🪮','🍂',()=>{
    const style=make('div','hair',50,19,'',wrap)
    const extras=make('span','clip',66,20,'',wrap)
    const choices=['🌀','🌊','🍡','🎀','🌸','👑']
    const wish=make('div','wish',50,21)
    let cut=-1,clip=-1,wants=[]
    goal=level+2
    hits=0
    meter()
    function request(){
      const last=wants
      do{wants=[Math.floor(rand(0,3)),Math.floor(rand(3,6))]}while(wants.join()===last.join())
      wish.textContent=wants.map(i=>choices[i]).join(' ')
    }
    request()
    const row=bar(choices,i=>{
      sound.fx(i<3?'comb':'bubble')
      if(i<3){
        cut=i
        style.className='hair cut'+i
        style.innerHTML='<i></i>'.repeat(i===2?2:5)
        style.style.color=cat?'#827778':'#cf6727'
      }else{clip=i;extras.textContent=choices[i]}
      if(locked)return
      if(cut===wants[0]&&clip===wants[1]){
        burst(50,40,'💗')
        if(!hit())request()
        else wish.remove()
      }else if(!wants.includes(i))react(1)
    })
    ;[...row.children].forEach((b,i)=>b.ariaLabel=['Кудри','Чёлка','Два пучка','Бант','Цветок','Корона'][i])
  },2+level)
}
