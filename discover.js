// The same little drawings appear in the toy pile, the clues and the album.
const ribbonArt='<path fill="#ed3366" d="M47 48Q26 26 11 30Q-3 49 12 70Q26 74 47 54L24 87L42 82L50 57L67 91L75 75L55 52Q82 78 91 66Q101 48 89 28Q76 26 53 46Z"/><path stroke="#ffafa3" fill="none" d="M15 38L34 44M66 44L85 35"/><path fill="#ffe064" d="M39 42Q48 36 59 42L60 57Q51 63 39 58Z"/>'
const playthings=[
  ['Бантик',ribbonArt],
  ['Мышка','<path fill="none" stroke="#dc4f76" d="M60 62Q96 88 93 50T77 31"/><path fill="#b9a2ff" d="M5 63Q18 22 51 31Q77 39 72 66Q35 81 5 63Z"/><circle cx="47" cy="33" r="15" fill="#ffabb7"/><circle cx="27" cy="49" r="4"/><circle cx="8" cy="63" r="5" fill="#f45379"/>'],
  ['Мячик','<circle cx="50" cy="50" r="41" fill="#ffcb42"/><path fill="#ff565d" d="M18 25Q44 40 77 19Q90 31 90 43Q47 67 10 54Q8 38 18 25"/><path fill="#19c9bc" d="M18 76Q50 84 89 61Q65 110 18 76"/><ellipse fill="#fff" stroke="none" cx="30" cy="36" rx="8" ry="11"/>'],
  ['Рыбка','<path fill="#41cfd2" d="M70 45L93 22L89 53L96 78L68 62Q34 92 5 53Q22 12 70 45Z"/><path fill="#ffbc54" d="M31 31L40 14L57 34M32 73L48 86L55 70"/><path fill="none" d="M40 43Q46 52 39 62M54 45L58 52L53 60"/><circle cx="24" cy="48" r="5"/>'],
  ['Пёрышко','<path fill="#fa6392" d="M21 74Q11 36 41 22L43 37L52 16Q70 5 88 10L78 43L59 48L77 53Q59 80 21 74Z"/><path fill="none" d="M8 93L72 25"/><path stroke="#fff4af" d="M31 62L69 25"/>'],
  ['Клубочек','<circle cx="46" cy="44" r="37" fill="#a574ee"/><path fill="none" d="M17 65Q30 34 71 21M25 73Q31 54 78 30M10 43L36 18L62 25M43 58L71 67M48 49L79 59M41 79Q72 96 81 80T96 83"/><path stroke="#fdd7fc" d="M19 48L35 35"/>'],
  ['Бубенчик','<circle cx="50" cy="18" r="12" fill="#fa9461"/><circle cx="50" cy="55" r="35" fill="#ffcd33"/><path d="M11 53H89M50 72V89"/><circle cx="50" cy="72" r="6"/><path stroke="#fff" d="M32 39L39 33"/>'],
  ['Утёнок','<path fill="#ffda38" d="M32 55C-2 15 71 -5 62 45Q79 55 91 40Q99 94 37 84Q6 77 32 55Z"/><path fill="#ffa13b" d="M21 32L4 36L24 47Z"/><circle cx="35" cy="30" r="4"/><path fill="#ffc040" d="M41 58Q48 78 73 58Z"/>'],
  ['Бабочка','<path fill="#ff8853" d="M50 49C-7 -29 -4 57 26 56C1 87 36 97 50 61C66 98 99 84 77 56C106 55 106 -27 50 49Z"/><path d="M50 67V37L36 18M50 37L64 18"/><circle cx="24" cy="36" r="8" fill="#ffef82"/><circle cx="76" cy="36" r="8" fill="#ffef82"/>']
].map(([name,body])=>({name,body,url:svg('0 0 100 100',body)}))
const glassArt='<path stroke="#48213e" stroke-width="26" d="M104 108L161 165"/><path stroke="#ef5859" stroke-width="17" d="M104 108L161 165"/><circle fill="#ffb331" stroke-width="6" cx="68" cy="68" r="61"/><circle fill="#9bf5ff" stroke-width="5" cx="68" cy="68" r="49"/><path stroke="white" fill="none" stroke-width="9" d="M30 59Q37 34 59 30"/>'
const torchArt='<rect x="17" y="38" width="46" height="88" rx="15" fill="#ed5573"/><path fill="#f7a628" d="M17 44L5 19H75L63 44Z"/><rect x="4" y="7" width="72" height="16" rx="6" fill="#fff9a7"/><rect x="29" y="56" width="22" height="24" rx="8" fill="#67dfcf"/><path stroke="#fceba5" d="M26 104H54"/>'
function discoveryCover(id){
  if(id==='lens')return svg('0 0 180 180',glassArt+'<g transform="translate(29 30) scale(.8)">'+playthings[1].body+'</g>')
  if(id==='light')return svg('0 0 205 180','<path fill="#fff8b6" opacity=".88" stroke="none" d="M13 21Q73 -9 145 13L161 124L119 147Z"/><image href="'+art(player)+'" x="47" y="10" width="80" height="94"/><g transform="translate(108 97) rotate(-35) scale(.75)">'+torchArt+'</g>')
  return svg('0 0 220 165','<path fill="none" d="M177 0Q122 38 170 57"/><image href="'+art("run"+cat)+'" x="3" y="67" width="150" height="94"/><g transform="translate(115 4)">'+ribbonArt+'</g>')
}
function funnyAnimal(n){
  const fur=['#fba268','#f8e6e9','#d1946f','#93d88a','#ffce63','#9dd6e2','#f8a5bf','#bd9ae7'][n]
  const ear=['M18 44L12 8L43 27','M20 38Q7 -20 36 13L42 35','M20 48Q-7 11 40 24','M14 47Q2 12 37 24','M22 43L6 10L49 26','M21 33C-1 6 -4 77 22 69','M24 50Q-9 5 36 24','M31 38L8 16L15 63'][n]
  const muzzle=['<path d="M43 58H57L50 66Z"/>','<path fill="white" d="M41 62H59V77H41Z"/><path d="M50 63V77"/>','<ellipse cx="50" cy="61" rx="15" ry="10" fill="#ffe3ad"/>','<path fill="none" d="M28 61Q50 80 72 61"/>','<path fill="#ff7448" d="M40 58L50 71L60 58Z"/>','<path fill="'+fur+'" d="M41 55Q30 94 59 89L56 77L60 55"/>','<ellipse cx="50" cy="62" rx="16" ry="10" fill="#ff7999"/><path d="M44 60V64M56 60V64"/>','<path fill="#ffb945" d="M43 56L50 69L57 56Z"/>'][n]
  return svg('0 0 100 100','<g fill="'+fur+'"><path d="'+ear+'"/><path transform="translate(100) scale(-1 1)" d="'+ear+'"/><ellipse cx="50" cy="54" rx="40" ry="33"/></g><g fill="white"><circle cx="32" cy="46" r="12"/><circle cx="68" cy="46" r="12"/></g><path stroke-width="9" d="M36 45v1m28 -1v1"/>'+muzzle+'<path stroke="#f36a78" stroke-width="5" d="M20 63h5m50 0h5"/>')
}
const clampTo=(v,lo,hi)=>Math.max(lo,Math.min(v,hi))
function watchSize(el,fn){
  const watcher=new ResizeObserver(fn)
  watcher.observe(el)
  session.signal.addEventListener('abort',()=>watcher.disconnect())
}
function taskStrip(items,hint){
  const strip=make('div','checklist',50,92)
  return items.map(({url,name},i)=>{
    const b=inside(strip,'button','sample')
    b.ariaLabel='Подсказка — '+name
    inside(b,'img','').src=url
    b.onclick=()=>{if(!locked&&!b.disabled){sound.fx('bubble');hint(i)}}
    return b
  })
}
// A tap points straight at the object. Slower passes also let the child collect
// a find without lifting a finger.
function explore(el,point,collect,release){
  let active,last
  function input(e){
    const r=el.getBoundingClientRect()
    last={
      x:clampTo(e.clientX-r.left-el.clientLeft,0,el.clientWidth),
      y:clampTo(e.clientY-r.top-el.clientTop,0,el.clientHeight)
    }
    point(last)
  }
  el.onpointerdown=e=>{
    if(active!=null||locked)return
    active=e.pointerId
    el.setPointerCapture(active)
    sound.fx('tap')
    input(e)
  }
  el.onpointermove=e=>{if(active===e.pointerId&&!locked)input(e)}
  el.onpointerup=e=>{
    if(active!==e.pointerId||locked)return
    input(e)
    collect(last)
  }
  el.onlostpointercapture=()=>{active=null;release()}
}

function tinyThings(){
  stage.className='discover pile'
  const board=make('div','heap',50,50)
  const paper=inside(board,'canvas','scatter')
  const lens=inside(board,'div','loupe')
  const zoom=inside(lens,'canvas','')
  const dot=inside(board,'i','aim')
  const palette=['#ffedb9','#c9efe3','#f7d8f1']
  board.style.backgroundColor=palette[level]
  const wanted=shuffled(playthings).slice(0,4+level)
  goal=wanted.length
  meter()
  const stock=[...furniture.map(f=>svg('0 0 160 140',f[3])),...Array.from({length:8},(_,n)=>funnyAnimal(n)),art('sock'),art('tail0'),art('tail1')]
  // Average the two tile sizes, then fit that spacing to the board.
  const area=board.clientWidth*board.clientHeight
  const largePitch=Math.sqrt(area/[108,156,216][level])
  const smallPitch=[14,12,10][level]*clampTo(Math.min(board.clientWidth,board.clientHeight)/460,1,1.22)
  const pitch=(largePitch+smallPitch)/2
  const count=Math.max(playthings.length,Math.round(area/(pitch*pitch)))
  const pieces=shuffled([...playthings.map(t=>t.url),...Array.from({length:count-playthings.length},()=>choose(stock))])
  const images=new Map()
  const fields=pieces.map(url=>{
    if(!images.has(url)){
      const img=new Image()
      img.src=url
      images.set(url,img)
    }
    return {img:images.get(url),id:wanted.findIndex(t=>t.url===url),dx:rand(-.09,.09),dy:rand(-.1,.1),angle:rand(-.4,.4),scale:rand(.8,1)}
  })
  const targets=fields.filter(f=>f.id>=0)
  let w,h,rows,unit,radius,zoomFactor,hover,dwell,trail,focus,loaded=false
  const rowStart=row=>Math.floor(row*fields.length/rows)
  const samples=taskStrip(wanted,i=>{
    const f=targets.find(o=>o.id===i)
    const ring=inside(board,'div','hintRing')
    at(ring,f.x/w*100,f.y/h*100)
    later(()=>ring.remove(),2100)
  })
  function render(ctx,x,y,m,sizeX,sizeY){
    ctx.fillStyle=palette[level]
    ctx.fillRect(0,0,sizeX,sizeY)
    ctx.save()
    ctx.translate(sizeX/2,sizeY/2)
    ctx.scale(m,m)
    ctx.translate(-x,-y)
    // Only visit the rows under the moving lens. The full board stays cached.
    const halfHeight=sizeY/(2*m)+unit
    const first=rowStart(Math.max(0,Math.floor((y-halfHeight)*rows/h)))
    const end=rowStart(Math.min(rows,Math.ceil((y+halfHeight)*rows/h)))
    for(let i=first;i<end;i++){
      const f=fields[i]
      if(Math.abs(x-f.x)>sizeX/(2*m)+unit)continue
      const d=unit*f.scale
      ctx.save()
      ctx.translate(f.x,f.y)
      ctx.rotate(f.angle)
      ctx.fillStyle='#be774b30'
      ctx.beginPath();ctx.ellipse(0,d*.3,d*.38,d*.12,0,0,7);ctx.fill()
      if(!f.found)ctx.drawImage(f.img,-d/2,-d/2,d,d)
      else{
        ctx.strokeStyle='#159585'
        ctx.lineWidth=d*.09
        ctx.beginPath();ctx.moveTo(-d*.2,0);ctx.lineTo(0,d*.2);ctx.lineTo(d*.25,-d*.2);ctx.stroke()
      }
      ctx.restore()
    }
    ctx.restore()
  }
  function paint(){
    render(paper.getContext('2d'),w/2,h/2,1,w,h)
  }
  function drawLens(){
    const {u,v}=focus
    // Sample the exact touch point, but keep the glass inside the board.
    // The finger clearance fades continuously towards both vertical edges.
    const lift=Math.min(48,radius*.6,(h-2*radius)*.2)
    const x=radius+u*(w-2*radius)
    const y=radius+v*(h-2*radius)-4*v*(1-v)*lift
    at(lens,x/w*100,y/h*100)
    at(dot,u*100,v*100)
    render(zoom.getContext('2d'),u*w,v*h,zoomFactor,radius*2,radius*2)
  }
  function layout(){
    if(!loaded||!board.isConnected)return
    const width=board.clientWidth,height=board.clientHeight
    if(!width||!height||(width===w&&height===h))return
    clearTimeout(dwell)
    hover=null
    w=width;h=height
    rows=Math.max(1,Math.round(Math.sqrt(fields.length*h/w)))
    unit=Math.min(w/Math.ceil(fields.length/rows),h/rows)
    radius=Math.min(w*.23,h*.26,150)
    zoomFactor=clampTo(radius*.57/unit,3,6)
    lens.style.width=radius*2+'px'
    for(const [el,a,b] of [[paper,w,h],[zoom,radius*2,radius*2]]){
      // Draw the lens directly from the vector art, never from the tiny preview.
      const ratio=Math.min(el===paper ? 1.25 : 2,devicePixelRatio)
      el.width=Math.round(a*ratio);el.height=Math.round(b*ratio)
      el.getContext('2d').scale(ratio,ratio)
    }
    for(let row=0;row<rows;row++){
      const first=rowStart(row),end=rowStart(row+1)
      for(let i=first;i<end;i++){
        const f=fields[i]
        f.x=(i-first+.5+f.dx)*w/(end-first)
        f.y=(row+.5+f.dy)*h/rows
      }
    }
    paint()
    if(!focus){
      const distance=f=>Math.hypot(f.x-w*.5,f.y-h*.48)
      const first=fields.reduce((a,b)=>distance(a)<distance(b)?a:b)
      focus={u:first.x/w,v:first.y/h}
      dot.hidden=true
    }
    drawLens()
  }
  function nearest(p){
    let best,d=Math.min(radius*.8/zoomFactor,Math.max(14,unit*.8))
    for(const f of targets){
      if(f.found)continue
      const gap=Math.hypot(p.x-f.x,p.y-f.y)
      if(gap<d){best=f;d=gap}
    }
    return best
  }
  function found(f){
    if(!f||locked||f.found)return
    f.found=true
    trail=true
    samples[f.id].disabled=true
    sound.voice('trill')
    move(samples[f.id],{scale:[1,1.3,1],rotate:['0deg','12deg','-10deg','0deg']},540)
    sound.fx('bubble')
    paint()
    drawLens()
    const gift=inside(board,'img','pickedUp')
    gift.src=f.img.src
    at(gift,f.x/w*100,f.y/h*100)
    setTimeout(()=>gift.remove(),850)
    hit()
  }
  function stop(){
    clearTimeout(dwell)
    hover=null
    trail=false
  }
  session.signal.addEventListener('abort',stop)
  Promise.all([...images.values()].map(img=>img.decode())).then(()=>{
    if(!board.isConnected)return
    loaded=true
    layout()
    watchSize(board,layout)
    explore(board,p=>{
      focus={u:p.x/board.clientWidth,v:p.y/board.clientHeight}
      dot.hidden=false
      sound.fx('scan')
      drawLens()
      const next=nearest(p)
      if(hover===next)return
      clearTimeout(dwell)
      hover=next
      if(next){sound.fx('clink');move(mood,{rotate:['0deg','-17deg','0deg']},530)}
      if(next)dwell=setTimeout(()=>found(next),440)
    },p=>{
      const f=nearest(p)
      if(f)found(f)
      else if(!trail){react(1);sound.voice('oops')}
    },stop)
  })
}

function torchHunt(){
  stage.className='discover night'
  const room=make('div','nightRoom',50,50)
  const props=inside(room,'div','nightProps')
  const shade=inside(room,'div','shade')
  const torch=inside(room,'img','torch')
  torch.src=svg('0 0 80 130',torchArt)
  const who=[player,other]
  const targets=taskStrip(who.map(name=>({name:names[name],url:art(name)})),hint)
  const strip=targets[0].parentNode
  const bulbs=inside(strip,'div','bulbs')
  goal=(level+2)*2
  for(let n=0;n<goal/2;n++)inside(bulbs,'i','')
  meter()
  let places,cats,beam,waiting=false,active=false,dwell=0,under,previous=[]
  let beamX,beamY
  function hint(i){
    if(waiting)return
    sound.voice('meow',who[i])
    const blink=inside(shade,'i','blinkEyes')
    const {x,y}=cats[i]
    at(blink,x,y)
    later(()=>blink.remove(),1450)
  }
  function aim(p){
    const w=room.clientWidth,h=room.clientHeight
    if(!w||!h)return
    const x=p.x/w*100,y=p.y/h*100
    beamX=x;beamY=y
    shade.style.setProperty('--beam',beam+'px at '+x+'% '+y+'%')
    at(torch,x,y)
    torch.style.scale=x>72?'-1 1':'1'
    if(!active||waiting)return
    const next=cats.find(c=>!c.found&&Math.hypot((c.x-x)*w/100,(c.y-y)*h/100-c.size*.15)<Math.max(beam*.69,c.size*.4))
    if(next!==under){
      under=next;dwell=0
      if(next){
        sound.voice('trill',who[next.id]);sound.fx('spark')
        move(next.kitty,{scale:[1,1.24,1],rotate:['0deg','-12deg','0deg']},540)
      }
    }
    torch.classList.toggle('warm',!!next)
  }
  function layout(){
    const w=room.clientWidth,h=room.clientHeight
    if(!w||!h)return
    beam=Math.min(w,h)*[.24,.21,.18][level]
    const cols=Math.round(Math.sqrt(places.length*w/h)),rows=Math.ceil(places.length/cols)
    const size=Math.min(w/cols,h/rows)
    places.forEach((f,i)=>{
      const row=Math.floor(i/cols),count=Math.min(places.length-row*cols,cols)
      f.x=(i%cols+.5+f.dx)*100/count
      f.y=(row+.52+f.dy)*100/rows
      at(f.el,f.x,f.y)
      f.size=size*.91
      f.el.style.width=f.size+'px'
    })
    aim({x:w*beamX/100,y:h*beamY/100})
  }
  function nextRoom(){
    beamX=50;beamY=51
    props.replaceChildren()
    shade.replaceChildren()
    room.classList.remove('lit')
    room.style.backgroundImage='url("'+[playroom(2),scenery('bed'),scenery('kitchen')][(level+hits/2)%3]+'")'
    targets.forEach(b=>b.disabled=false)
    const list=shuffled(furniture.concat(furniture))
    places=list.slice(0,[12,18,24][level]).map((f,i)=>{
      const el=inside(props,'div','nightSpot')
      const furnitureImg=inside(el,'img','furniture')
      furnitureImg.src=svg('0 0 160 140',f[3])
      if(i%4===0)inside(el,'img','nightPet').src=funnyAnimal(i/4)
      return {el,dx:rand(-.08,.08),dy:rand(-.05,.07),i}
    })
    const options=shuffled(places.filter(f=>!previous.includes(f.i)))
    cats=who.map((name,i)=>{
      const f=options.pop()
      f.el.querySelector('.nightPet')?.remove()
      f.kitty=inside(f.el,'img','nightPet')
      f.kitty.src=art(name)
      f.id=i
      return f
    })
    previous=cats.map(f=>f.i)
    layout()
    under=null;waiting=false
    const count=hits
    later(()=>{
      if(count===hits&&!waiting)hint(choose([0,1]))
    },9500)
  }
  function find(c){
    if(!c||locked||waiting||c.found)return
    under=null
    torch.classList.remove('warm')
    torch.classList.add('caughtBeam')
    c.found=true
    c.el.classList.add('rescued')
    c.kitty.src=art(who[c.id],0)
    targets[c.id].disabled=true
    sound.voice('meow',who[c.id])
    sound.fx('spark')
    const sparkle=inside(room,'img','pickedUp')
    sparkle.src=art(who[c.id],0)
    at(sparkle,c.x,c.y)
    later(()=>sparkle.remove(),900)
    if(cats.every(f=>f.found)){
      bulbs.children[Math.floor(hits/2)].classList.add('on')
      waiting=true
      room.classList.add('lit')
      sound.fx('switch');sound.voice('purr')
      if(!hit())later(nextRoom,1800)
    }else hit()
  }
  nextRoom()
  watchSize(room,layout)
  explore(room,p=>{
    if(!active)sound.fx('switch')
    active=true;aim(p)
  },()=>{
    if(under)find(under)
    else if(!waiting&&!torch.classList.contains('caughtBeam')){react(1);sound.fx('rustle')}
  },()=>{
    torch.classList.remove('caughtBeam')
    active=false;under=null;dwell=0;torch.classList.remove('warm')
  })
  loop(dt=>{
    if(under&&active&&!waiting&&(dwell+=dt)>.56)find(under)
    return !locked
  })
}

function bowChase(){
  stage.className='discover chase'
  document.body.style.backgroundImage='url("'+playroom(level)+'")'
  const floor=make('div','playMat',50,56)
  const marker=inside(floor,'div','pawGoal')
  marker.innerHTML='<i></i><i></i><i></i><i></i><b></b>'
  const shade=inside(floor,'div','pawShadow')
  const kitten=inside(floor,'img','chaser')
  const cord=inside(floor,'div','cord')
  cord.innerHTML='<svg width="100%" height="100%"><path stroke="#7d2846" stroke-width="6" fill="none"/><path stroke="#ffb169" stroke-dasharray="6 6" stroke-width="3" fill="none"/></svg>'
  const bow=inside(floor,'img','ribbonToy')
  bow.src=playthings[0].url
  const trail=Array.from({length:5},()=>inside(floor,'i','glint'))
  let w,h,u,x,y,tx,ty,bx,by,vx=0,vy=0,facing=1,step=0,pose,pounce,hold=0
  let moved=0,remaining,target,started=false,t=0,lastX,lastY,tease=0
  let name=player
  goal=5+level
  meter()
  function show(state){
    if(pose===state)return
    pose=state
    kitten.src=state==='sit'?art(name):state==='hug'?art(name,0):art('run'+Number(name==='silly'),state==='miss'?1:2)
    kitten.classList.toggle('seated',state==='sit'||state==='hug')
  }
  function place(el,a,b){at(el,a*100/w,b*100/h)}
  function setTarget(){
    let a,b
    for(let i=0;i<20;i++){
      a=rand(.14,.86)*w;b=rand(.23,.84)*h
      if(Math.hypot(a-bx,b-by)>.47*u)break
    }
    target={a,b}
    marker.hidden=false
    place(marker,a,b)
    marker.classList.toggle('bonus',!remaining)
  }
  function resetChase(){
    moved=0
    started=false
    remaining=level
    lastX=bx;lastY=by
    name=level===2&&hits%2?other:player
    show('sit')
    setTarget()
  }
  function layout(){
    const a=floor.clientWidth,b=floor.clientHeight
    if(!a||!b||(w===a&&h===b))return
    if(!w){
      w=a;h=b;u=Math.min(w,h)
      x=w*.28;y=h*.71
      tx=bx=w*.68;ty=by=h*.4
      resetChase()
      return
    }
    // Keep the current paw, chase and jump when the play area changes shape.
    const sx=a/w,sy=b/h
    x*=sx;y*=sy;bx*=sx;by*=sy
    tx*=sx;ty*=sy;vx*=sx;vy*=sy
    lastX*=sx;lastY*=sy
    target.a*=sx;target.b*=sy
    if(pounce){
      pounce.x*=sx;pounce.y*=sy
      pounce.toX*=sx;pounce.toY*=sy
    }
    moved*=Math.min(a,b)/u
    w=a;h=b;u=Math.min(w,h)
    place(marker,target.a,target.b)
  }
  layout()
  watchSize(floor,layout)
  function tug(p){
    if(hold>0)return
    if(!started){sound.voice('trill',name);move(kitten,{scale:[1,.8,1]},340)}
    sound.fx('thread')
    started=true
    tx=clampTo(p.x,.09*u,w-.09*u)
    ty=clampTo(p.y,.15*u,h-.1*u)
  }
  explore(floor,tug,()=>{},()=>{})
  function caught(){
    hold=1.15
    pounce=null
    x=clampTo(bx,.11*u,w-.11*u);y=clampTo(by+.06*u,.16*u,h-.12*u)
    tx=bx=x;ty=by=y+.025*u
    vx=0;vy=0
    show('hug')
    marker.hidden=true
    sound.fx('bounce')
    sound.voice('pet',name)
    move(kitten,{rotate:['0deg','-14deg','15deg','0deg']},620)
    burst(x/w*100,12+y/h*77,'💗')
    hit()
  }
  function hunt(dt){
    if(hold>0){
      hold-=dt
      if(hold<=0)resetChase()
      return 0
    }
    if(!started){
      kitten.style.rotate=clampTo((bx-x)/u*9,-10,10)+'deg'
      return 0
    }
    kitten.style.rotate='0deg'
    // Damped motion lets the ribbon swing past a quick turn.
    for(let left=dt;left>0;left-=.012){
      const d=Math.min(left,.012)
      vx+=((tx-bx)*210-22*vx)*d
      vy+=((ty-by)*210-22*vy)*d
      bx+=vx*d;by+=vy*d
    }
    moved+=Math.hypot(bx-lastX,by-lastY)
    lastX=bx;lastY=by
    if(!marker.hidden&&(Math.hypot(target.a-bx,target.b-by)<.135*u||(!remaining&&moved>.26*u))){
      if(remaining>0){
        sound.voice('trill',name);sound.fx('clink')
        remaining--
        burst(target.a/w*100,12+target.b/h*88,'✨')
        sound.fx('bubble')
      }
      if(remaining)setTarget()
      else marker.hidden=true
    }
    if(pounce){
      const jump=pounce
      jump.time+=dt
      const k=Math.min(1,jump.time/.48)
      x=jump.x+(jump.toX-jump.x)*k
      y=jump.y+(jump.toY-jump.y)*k
      if(k===1){
        pounce=null
        if(Math.hypot(bx-x,by-y)<u*.163)caught()
        else{show('miss');react(1);sound.fx('step');tease=.4}
      }
      return motion?Math.sin(k*Math.PI)*u*.17:0
    }
    if(tease>0){tease-=dt;return 0}
    const dx=bx-x,dy=by-y,dist=Math.hypot(dx,dy)
    if(Math.abs(dx)>u*.04)facing=Math.sign(dx)
    if(dist<u*.31&&marker.hidden){
      pounce={time:0,x,y,toX:bx,toY:by}
      sound.fx('jump')
      show('run')
      return 0
    }
    if(dist>u*.205){
      show('run')
      step-=dt
      if(step<=0){sound.fx('run');step=.32}
      const speed=(.45+level*.085)*u
      const travel=Math.min(speed*dt,dist)/dist
      x+=dx*travel;y+=dy*travel
    }else show('sit')
    return 0
  }
  loop(dt=>{
    t+=dt
    const lift=hunt(dt)
    place(shade,x,y+.095*u)
    place(kitten,x,y-lift)
    shade.style.scale=1-lift/u*2
    kitten.style.scale=kitten.classList.contains('seated')?'1':facing+' 1'
    const bob=!started&&motion?Math.sin(t*4)*u*.026:0
    const endY=by+bob
    place(bow,bx,endY)
    bow.style.rotate=(motion?clampTo(vx/u*18,-48,48)+Math.sin(t*6)*10:0)+'deg'
    const swing=clampTo(vx*.09,-u*.26,u*.26)
    const path='M'+(w*.5)+' -'+(.18*h)+' Q'+(bx-swing)+' '+(endY*.45+u*.16)+' '+bx+' '+endY
    for(const line of cord.firstChild.children)line.setAttribute('d',path)
    trail.forEach((star,i)=>{
      star.hidden=marker.hidden||!motion
      if(star.hidden)return
      const k=(t*.45+i/5)%1
      place(star,bx+(target.a-bx)*k,endY+(target.b-endY)*k)
    })
    return !locked
  })
}
