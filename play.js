const stage=$('stage'), shelf=$('library')
const games=[
  ['Гонки','room','run',race,'🏁'],
  ['Поймай пятки!','bed','sock',feet,''],
  ['Прятки','room','box0',null,''],
  ['Грязные лапки','room','cat',draw,'🐾'],
  ['Диван','sofa','leap',scratch,'🪶'],
  ['Тихо, лапки!','kitchen','food1',steal,'👀'],
  ['Купание','bath','cat',wash,'🫧'],
  ['Причёски','room','cat',salon,'🎀'],
  ['Чистим зубки','bath','smile',teeth,'🪥'],
  ['Лови рыбку!','kitchen','food0',catchFood,''],
  ['Где хвост?','bed','tail',tail,'']
]
let mode,cat,other,points,session,frame
const pct=n=>n+'%'
const rand=(a,b)=>a+Math.random()*(b-a)
const src=name=>name+'.webp'
function reset(){
  stage.onpointerdown=stage.onpointermove=stage.onlostpointercapture=null
  session?.abort()
  session=new AbortController()
  cancelAnimationFrame(frame)
  clearParty()
  stop()
  stage.replaceChildren()
  stage.className=''
  for(const id of ['boxes','hero','again','stars','library','stage']) $(id).hidden=true
  document.body.style.backgroundImage=''
  $('game').hidden=false
  $('home').ariaLabel='К играм'
}
function library(){
  reset()
  mode=-1
  cat=Number(player==='silly')
  other=cat?'mashka':'silly'
  $('home').ariaLabel='Выбрать кота'
  shelf.hidden=false
  shelf.innerHTML=games.map(([name,bg,art,fn,icon],i)=>{
    const file=art==='cat'?player:art==='tail'?art+(1-cat):['run','leap','smile'].includes(art)?art+cat:art
    let medal=''
    try{if(localStorage.getItem('win-'+player+i)) medal='⭐'}catch{}
    return '<button style="background-image:url('+src(bg)+')" data-game="'+i+'"><img src="'+src(file)+'" alt=""><i>'+icon+'</i><em>'+medal+'</em><b>'+name+'</b></button>'
  }).join('')
  shelf.querySelectorAll('button').forEach(el=>el.onclick=()=>start(+el.dataset.game))
  const swap=make('button','swap',0,0,'',shelf)
  swap.innerHTML='<img alt="" src="'+src(other)+'"><b>⇄ '+names[other]+'</b>'
  swap.onclick=()=>document.querySelector('[data-cat='+other+']').click()
}
$('home').onclick=()=>{
  if(mode!==-1) return library()
  reset()
  $('game').hidden=true
  $('menu').hidden=false
}
function start(i){
  reset()
  mode=i
  points=0
  $('stars').hidden=false
  const [,bg,,play]=games[i]
  if(!play){
    $('boxes').hidden=false
    try{score=Number(localStorage.getItem('stars-'+player))%3||0}catch{score=0}
    return round()
  }
  document.body.style.backgroundImage='url('+src(bg)+')'
  stage.hidden=false
  progress(0)
  play()
}
function badge(){
  try{localStorage.setItem('win-'+player+mode,'1')}catch{}
}
function progress(n=points+1){
  if(points===3)return
  points=n
  $('stars').innerHTML=[1,2,3].map(i=>'<span class="'+(i<=n?'won':'')+'">★</span>').join('')
  $('stars').ariaLabel='Звёзды '+n+' из 3'
  if(n===3){badge();party();replay()}
}
function replay(){
  const el=make('button','replay',90,12,'↻')
  el.ariaLabel='Сначала'
  el.onclick=()=>start(mode)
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
  el.src=src(file)
  el.alt=''
  el.style.width=size
  return el
}
function toy(file,x,y,size,label){
  const el=make('button','toy',x,y)
  el.ariaLabel=label
  el.style.width=size
  el.append(new Image())
  el.firstChild.src=src(file)
  el.firstChild.alt=''
  return el
}
function later(fn,ms){
  const id=setTimeout(fn,ms)
  session.signal.addEventListener('abort',()=>clearTimeout(id),{once:true})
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
  const jumper=picture('run'+cat,x,y,'min(42vw,42vh)')
  jumper.style.scale=x<50?'-1 1':'1'
  move(jumper,{transform:['translateY(32vh)','translateY(-4vh)','translateY(0)']},370)
  later(()=>jumper.remove(),640)
}
function feet(){
  const sheet=make('div','sheet',50,25)
  let pair=[]
  function peek(){
    pair.forEach(el=>el.remove())
    const x=rand(25,75)
    pair=(points===1||Math.random()<.35?[-1,1]:[0]).map(side=>{
      const pos=x+side*11
      const foot=toy('sock',pos,54,'min(24vw,22vh)','Поймать пятку')
      if(side===-1)foot.style.scale='-1 1'
      foot.classList.add('wiggle')
      foot.onclick=()=>{
        foot.remove()
        pair=pair.filter(f=>f!==foot)
        burst(pos,57,'💗')
        pounce(pos,67)
        if(pair.length)return
        progress()
        if(points<3)later(peek,750)
      }
      return foot
    })
    move(sheet,{translate:['-50% -50%','-50% -53%','-50% -50%']},400)
  }
  picture(player,50,87,'min(35vw,23vh)')
  peek()
}
function tail(){
  let turn=0
  const plume=toy('tail'+(1-cat),50,50,'min(36vw,30vh)','Поймать хвост')
  plume.classList.add('plume')
  picture(player,50,86,'min(34vw,23vh)')
  function hop(){
    const x=rand(20,80),y=rand(38,63)
    const id=++turn
    at(plume,x,y)
    plume.onclick=()=>{
      plume.hidden=true
      pounce(x,y)
      burst(x,y)
      progress()
      if(points<3)later(()=>{plume.hidden=false;hop()},700)
      else picture(other,x,y,'min(42vw,37vh)')
    }
    later(()=>{if(!plume.hidden&&turn===id)hop()},2600)
  }
  // One timer moves the tail, even after a catch.
  hop()
}
function steal(){
  const guard=picture(other,50,39,'min(46vw,36vh)')
  const sign=make('span','sign',75,35)
  const thief=picture(player,18,84,'min(32vw,26vh)')
  let looking=false
  function turn(){
    if(points===3)return
    looking=!looking
    guard.style.transform=looking?'':'translateY(75%) rotate(35deg)'
    guard.style.opacity=looking?1:0
    sign.textContent=looking?'👀':'💤'
    later(turn,looking?1600:3100)
  }
  turn()
  for(let i=0;i<3;i++){
    const food=toy('food'+(i%2),28+i*22,68,'min(22vw,21vh)','Стащить кусочек')
    food.onclick=()=>{
      if(looking){
        burst(50,35,'🙀')
        move(guard,{rotate:['0deg','-10deg','10deg','0deg']},400)
        return
      }
      food.disabled=true
      at(food,18,84)
      later(()=>food.remove(),320)
      move(thief,{scale:[1,1.14,1]},400)
      progress()
    }
  }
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
function catchFood(){
  const catcher=picture(player,50,84,'min(32vw,29vh)')
  const bite=toy('food0',30,20,'min(25vw,19vh)','Поймать')
  let x=30,y=20,cx=50
  swipe(stage,(a,b)=>{
    if(points<3){cx=Math.max(12,Math.min(88,a));at(catcher,cx,84)}
  })
  function caught(){
    if(points===3)return
    burst(x,y,'💛')
    progress()
    if(points===3)bite.remove()
    x=rand(15,85);y=16
    bite.firstChild.src=src('food'+points%2)
  }
  bite.onclick=caught
  loop(dt=>{
    if(points===3)return false
    y+=dt*(18+points*3)
    if(y>69&&Math.abs(cx-x)<16)caught()
    if(y>94){x=rand(15,85);y=15}
    at(bite,x,y)
  })
}
function race(){
  const me=picture('run'+cat,16,68,'min(29vw,30vh)')
  const rival=picture('run'+(1-cat),16,42,'min(29vw,30vh)')
  const flag=make('div','flag',91,53,'🏁')
  const paw=make('button','action',50,88,'🐾')
  paw.ariaLabel='Бежать и прыгать'
  const ball=make('span','ball',98,72,'🧶')
  let a=0,b=0,t=0,jump=0,dist=24,room=0
  function go(){
    if(jump<=.35)jump=.82
    if(t)return
    loop(dt=>{
      t+=dt
      jump=Math.max(0,jump-dt)
      a+=dt*(jump>0?10:6)
      b+=dt*8.15
      const spot=16+64*a/100
      at(me,spot,68-15*Math.sin(jump/.82*Math.PI))
      at(rival,16+64*b/100,42)
      const extended=Math.floor(t*6)%2 || jump>.5
      me.src=src((extended?'run':'leap')+cat)
      rival.src=src((extended?'leap':'run')+(1-cat))
      at(ball,spot+(dist-a)*3,72)
      if(a>=dist){
        if(jump<.09){a-=3;burst(spot,63,'💫')}
        else burst(spot,60)
        dist+=27
      }
      if(a>33*(room+1)&&room<2){
        document.body.style.backgroundImage='url('+src(['kitchen','bed'][room++])+')'
      }
      if(Math.max(a,b)>=100){
        ball.remove();paw.remove();flag.remove()
        const won=a>=b
        at(me,won?73:30,66)
        at(rival,won?30:73,42)
        make('span','sign',73,won?48:24,'👑')
        progress(won?3:1)
        if(!won)replay()
        return false
      }
    })
  }
  stage.onclick=go
  session.signal.onabort=()=>stage.onclick=null
}
function bar(items,choose){
  const row=make('div','bar',50,89)
  items.forEach((v,i)=>{
    const chip=make('button','chip',0,0,v.startsWith('#')?'':v,row)
    if(v.startsWith('#'))chip.style.background=v
    chip.ariaLabel=['Грязь','Малина','Море','Солнце','Губка'][i]||v
    chip.onclick=()=>{
      row.querySelectorAll('button').forEach(b=>b.classList.toggle('picked',chip===b))
      choose(i)
    }
  })
  return row
}
function canvas(){
  const sheet=make('canvas','paper',50,50)
  sheet.width=1440;sheet.height=1100
  return sheet.getContext('2d')
}
function draw(){
  stage.className='floor'
  const ctx=canvas(), kitten=picture(player,50,68,'min(21vw,19vh)')
  const inks=['#74412d','#d73365','#147eaa','#f9b020','🧽']
  let ink=0,lastX,lastY,count=0
  bar(inks,i=>ink=i).firstChild.click()
  swipe(ctx.canvas,(x,y,last)=>{
    const a=x*14.4,b=y*11
    if(last&&Math.hypot(a-lastX,b-lastY)<(ink===4?20:70))return
    ctx.save()
    ctx.translate(a,b)
    ctx.scale(1,ctx.canvas.clientWidth/ctx.canvas.clientHeight*1100/1440)
    ctx.rotate(Math.atan2(b-lastY,a-lastX)+Math.PI/2||0)
    ctx.fillStyle=inks[ink]
    if(ink===4){
      ctx.globalCompositeOperation='destination-out'
      ctx.beginPath();ctx.arc(0,0,85,0,7);ctx.fill()
    }else{
      for(const [u,v,r] of [[0,10,19],[-24,-6,8],[-10,-21,9],[10,-21,9],[24,-6,8]]){
        ctx.beginPath();ctx.arc(u,v,r,0,7);ctx.fill()
      }
      if(++count%6===0)progress()
    }
    ctx.restore()
    at(kitten,x,Math.max(12,y-11))
    lastX=a;lastY=b
  })
}
function scratch(){
  const ctx=canvas()
  const kitten=picture(player,50,83,'min(38vw,29vh)')
  let n=0
  swipe(ctx.canvas,(x,y,last)=>{
    if(y<18||y>78)return
    const a=x*14.4,b=y*11
    ctx.lineCap='round'
    for(const d of [-30,0,30]){
      ctx.beginPath()
      ctx.moveTo(a+d,b)
      ctx.quadraticCurveTo(a+d-22,b+55,a+d-15,b+97)
      ctx.strokeStyle='#113845';ctx.lineWidth=11;ctx.stroke()
      ctx.strokeStyle='#ffe2ab';ctx.lineWidth=5;ctx.stroke()
    }
    at(kitten,x,Math.min(85,y+21))
    if(!last||++n%4===0)burst(x,y,'🪶')
    if(!last||n%12===0)progress()
  })
}
function model(file){
  const wrap=make('div','model',50,50)
  picture(file,50,50,'100%',wrap)
  return wrap
}
function scrub(wrap,spots,tool,mark,done){
  const hand=make('span','hand',50,88,tool,wrap)
  const dots=spots.map(([x,y])=>make('span','dot',x,y,mark,wrap))
  swipe(wrap,(x,y)=>{
    at(hand,x,y)
    dots.forEach((dot,i)=>{
      const [a,b]=spots[i]
      if(dot.hidden||Math.hypot(x-a,y-b)>14)return
      dot.hidden=true
      burst(a,b,tool==='🚿'?'💦':'✨')
    })
    if(dots.every(d=>d.hidden)){
      wrap.onpointerdown=wrap.onpointermove=null
      hand.remove()
      done()
    }
  })
}
function wash(){
  const wrap=model(player)
  const spots=[[36,49],[62,50],[45,69],[70,77],[29,84]]
  function step(i){
    const tool=['🧽','🚿','🧻'][i]
    const row=bar(['🧽','🚿','🧻'],()=>{})
    ;[...row.children].forEach((el,n)=>{el.disabled=true;el.classList.toggle('picked',i===n)})
    scrub(wrap,spots,tool,['🟤','🫧','💧'][i],()=>{
      row.remove()
      progress()
      if(i<2)later(()=>step(i+1),250)
      else move(wrap,{rotate:['0deg','-6deg','6deg','-5deg','0deg']},600)
    })
  }
  step(0)
}
function teeth(){
  const wrap=model('smile'+cat)
  wrap.classList.add('mouth')
  const offset=cat?0:3
  const dirt=[[40,64],[49,66],[58,65],[46,77],[55,77]]
  const crumbs=dirt.map(([x,y])=>make('span','crumb',x+offset,y,'',wrap))
  const brush=make('span','hand',67,81,'🪥',wrap)
  swipe(wrap,(x,y)=>{
    at(brush,x,y)
    crumbs.forEach((c,i)=>{
      if(!c.hidden&&Math.hypot(x-dirt[i][0]-offset,y-dirt[i][1])<8){
        c.hidden=true
        burst(x,y,'🫧')
        progress(Math.ceil(crumbs.filter(v=>v.hidden).length*3/5))
      }
    })
    if(points===3){brush.remove();wrap.onpointerdown=wrap.onpointermove=null}
  })
}
function salon(){
  const wrap=model(player)
  scrub(wrap,[[28,47],[70,46],[53,63]],'🪮','🍂',()=>{
    progress()
    const style=make('div','hair',cat?48:55,20,'',wrap)
    const extras=make('span','clip',cat?60:68,19,'',wrap)
    const choices=['🌀','🌊','🍡','🎀','🌸','👑']
    const row=bar(choices,i=>{
      if(i<3){
        style.className='hair cut'+i
        style.innerHTML='<i></i>'.repeat(i===2?2:5)
        style.style.color=cat?'#827778':'#cf6727'
      }else extras.textContent=choices[i]
      progress(1+Number(!!style.children.length)+Number(!!extras.textContent))
    })
    ;[...row.children].forEach((b,i)=>b.ariaLabel=['Кудри','Чёлка','Два пучка','Бант','Цветок','Корона'][i])
  })
}
