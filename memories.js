// Each film has its own gag, with a different co-star or surprise on replay.
function finale(done){
  const film=inside($('game'),'section','cinema')
  film.style.backgroundImage='url("'+scenery(games[mode][1])+'")'
  const story=stories[mode],props=storyProps(mode)
  const actors=shuffled([player,other])
  const cast=(name,x,y,cls='')=>{
    const el=make('img',cls,x,y,'',film)
    el.src=propURL(name)
    return el
  }
  const a=cast(actors[0],26,64),b=cast(actors[1],74,64)
  const prop=cast(props[0],50,54,'movieProp')
  const line=inside(film,'strong','filmLine')
  line.textContent=story[6]
  const snap=inside(film,'button','denBtn skipFilm snapFilm')
  snap.ariaLabel='Сфотографировать сценку'
  inside(snap,'img','').src=propURL('camera')
  snap.onclick=()=>memories.snap(film)
  const skip=inside(film,'button','denBtn skipFilm')
  skip.textContent='»';skip.ariaLabel='К награде'
  let stopped=false
  function end(){
    if(stopped)return
    stopped=true;film.remove();done()
  }
  skip.onclick=end
  const scene=(fn,ms)=>later(()=>{if(!stopped)fn()},ms)
  const tween=(el,frames,ms)=>{if(motion)el.animate(frames,{duration:ms,easing:'ease-in-out',fill:'forwards'})}
  const jump=el=>tween(el,{transform:['translateY(0)','translateY(-21vmin) rotate(17deg)','translateY(0) scale(1.2,.8)','none']},900)
  const rain=key=>{
    for(let i=0;i<10;i++)scene(()=>{
      const bit=cast(key,rand(6,94),-10,'movieProp')
      bit.style.width=rand(7,15)+'vmin'
      tween(bit,{top:['-12%','116%'],rotate:['-15deg','265deg']},1450)
    },i*85)
  }
  const giant=()=>tween(prop,{scale:[1,.62,3.4,2.4],rotate:['0deg','-22deg','14deg','-10deg']},1550)
  const chase=()=>{
    for(const [who,el] of [[actors[0],a],[actors[1],b]])el.src=art('run'+Number(who==='silly'))
    tween(a,{left:['26%','74%','32%'],top:['64%','45%','62%']},2000)
    tween(b,{left:['74%','28%','78%'],top:['64%','82%','65%']},2000)
    tween(prop,{left:['50%','89%','8%','50%'],top:['54%','29%','33%','54%']},2100)
    sound.fx('rush')
  }
  const hat=()=>{
    tween(prop,{left:['50%','45%','26%'],top:['54%','21%','43%'],rotate:['0deg','348deg','371deg']},1150)
    scene(()=>jump(b),1000)
  }
  const roll=el=>tween(el,{rotate:['0deg','-45deg','376deg','360deg']},1120)
  const flyUp=()=>{
    tween(a,{top:['64%','67%','31%','51%']},2100)
    tween(prop,{left:['50%','26%'],top:['54%','25%','12%','30%']},2100)
    jump(b)
  }
  const wrap=()=>{
    for(let i=0;i<5;i++)scene(()=>{
      const band=inside(film,'div','wrapBand')
      at(band,26,64);band.style.setProperty('--y',13-i*4+'vmin')
      band.style.background=mode===26?'#a78eff':'#fff4d8'
      tween(band,{scale:['.01 1','1 1'],rotate:['0deg',i%2?'7deg':'-8deg']},380)
      sound.fx('paper')
    },205*i)
  }
  const splash=()=>{
    rain('drop');sound.fx('splash')
    if(Math.random()<.5){wrap();jump(b)}
    else{tween(a,{scale:[1,1.8,1.5],rotate:['0deg','-10deg','14deg','0deg']},1350);roll(b)}
  }
  const act=[
    chase,hat,()=>{prop.src=propURL('box');giant();jump(a)},()=>{rain('paw');roll(b)},
    ()=>{chase();rain('wool')},()=>{hat();rain('cheese')},splash,()=>{hat();rain('t0')},
    ()=>{a.src=art('smile'+Number(actors[0]==='silly'));rain('star');jump(b)},
    ()=>{rain('fish');jump(a)},()=>{roll(a);roll(b)},()=>{hat();rain('cookie')},
    giant,()=>{flyUp();rain('star')},()=>{hat();roll(b)},()=>{chase();roll(prop)},
    ()=>{roll(prop);rain('flower')},wrap,()=>{flyUp();rain('t8')},()=>{hat();rain('flower')},
    ()=>{chase();rain('box')},()=>{jump(a);scene(()=>jump(b),450);rain('fish')},
    ()=>{flyUp();rain('balloon')},()=>{giant();jump(a)},()=>{flyUp();rain('drop')},
    ()=>{giant();tween(a,{left:['26%','50%'],scale:[1,.35]},1230)},wrap,
    ()=>{roll(a);scene(()=>roll(b),540)},()=>{roll(film);jump(a)},
    ()=>{hat();rain('crown')},()=>{hat();rain('tail0');sound.fx('camera')},()=>{giant();rain('cookie')}
  ][mode]
  scene(()=>{a.src=art(actors[0],1);sound.voice('trill',actors[0]);jump(a)},100)
  scene(()=>{act();sound.fx('bounce')},650)
  scene(()=>{b.src=art(actors[1],0);sound.narrate(actors[1]==='silly'?choose([44,46]):45)},1490)
  scene(end,4200)
}

// Draw a keepsake from the current sprite positions and canvases. No device camera or uploads.
const memories=(()=>{
  let db,shooting=false
  function store(){
    if(!db)db=new Promise((resolve,reject)=>{
      const req=indexedDB.open('cats-memories',1)
      req.onupgradeneeded=()=>req.result.createObjectStore('photos',{keyPath:'id'})
      req.onsuccess=()=>resolve(req.result)
      req.onerror=()=>reject(req.error)
    })
    return db
  }
  async function access(method,arg){
    const base=await store()
    return new Promise((resolve,reject)=>{
      const transaction=base.transaction('photos',method==='getAll'?'readonly':'readwrite')
      const table=transaction.objectStore('photos')
      const req=arg===undefined?table[method]():table[method](arg)
      transaction.oncomplete=()=>resolve(req.result)
      transaction.onabort=transaction.onerror=()=>reject(transaction.error)
    })
  }
  function message(text){
    const el=inside(document.querySelector('main'),'div','filmLine')
    el.textContent=text;setTimeout(()=>el.remove(),2000)
  }
  async function render(root){
    const base=root.getBoundingClientRect()
    const c=document.createElement('canvas'),s=Math.min(2,1060/Math.max(base.width,base.height))
    c.width=Math.round(base.width*s);c.height=Math.round(base.height*s)
    const ctx=c.getContext('2d')
    ctx.scale(s,s)
    ctx.fillStyle=getComputedStyle(root).getPropertyValue('--wall')||'#ffe3af'
    ctx.fillRect(0,0,base.width,base.height)
    const parts=[]
    function collect(el){
      const r=el.getBoundingClientRect(),css=getComputedStyle(el)
      if(!r.width||!r.height||css.visibility==='hidden'||css.opacity==='0'||el.matches('.tip,.guide,.roundDots,.careTask,.raceHelp,.goPlay,.showDrag,.comic,.repeatNotes,.chip,.bar,.raceButtons,.skipFilm,.filmLine'))return
      const x=r.left-base.left,y=r.top-base.top,w=r.width,h=r.height
      const bg=css.backgroundColor
      if(el.classList.contains('shade')){
        const match=css.getPropertyValue('--beam').match(/([.0-9]+)px at ([.0-9]+)% ([.0-9]+)%/)
        if(match)parts.push(()=>{
          const u=x+w*Number(match[2])/100,v=y+h*Number(match[3])/100
          const spotlight=ctx.createRadialGradient(u,v,0,u,v,Number(match[1]))
          spotlight.addColorStop(0,'#0000');spotlight.addColorStop(.7,'#0002');spotlight.addColorStop(1,'#111033fa')
          ctx.fillStyle=spotlight;ctx.fillRect(x,y,w,h)
        })
      }
      if(bg!=='rgba(0, 0, 0, 0)'&&bg!=='transparent'||el.matches('.woodFloor,.skyWindow')){
        const color=el.matches('.woodFloor')?'#f7b172':el.matches('.skyWindow')?['','#7bddff','#ff9777','#413273'][el.closest('.homeWorld').dataset.period]:bg
        const round=css.borderRadius.includes("%")?Math.min(w,h)*parseFloat(css.borderRadius)/100:parseFloat(css.borderRadius)||0
        parts.push(()=>{ctx.fillStyle=color;ctx.beginPath();ctx.roundRect(x,y,w,h,Math.min(round,w/2,h/2));ctx.fill()})
      }
      if(el.matches('img,canvas')){
        let sprite=el
        if(el.tagName==='CANVAS'){
          sprite=document.createElement('canvas')
          sprite.width=el.width;sprite.height=el.height;sprite.getContext('2d').drawImage(el,0,0)
        }
        const flip=css.scale.startsWith('-')
        parts.push(()=>{
          ctx.save();ctx.translate(x+w/2,y+h/2)
          if(flip)ctx.scale(-1,1)
          const ratio=css.objectFit==='contain'?Math.min(w/(sprite.naturalWidth||w),h/(sprite.naturalHeight||h)):1
          const a=css.objectFit==='contain'?sprite.naturalWidth*ratio:w,b=css.objectFit==='contain'?sprite.naturalHeight*ratio:h
          try{ctx.drawImage(sprite,-a/2,-b/2,a,b)}catch{}
          ctx.restore()
        })
      }else if(!el.children.length&&el.textContent.trim()&&el.tagName!=='svg'){
        const text=el.textContent.trim().slice(0,22),color=css.color,font=css.fontSize
        parts.push(()=>{ctx.fillStyle=color;ctx.font='bold '+font+' sans-serif';ctx.textAlign='center';ctx.textBaseline='middle';ctx.fillText(text,x+w/2,y+h/2,w)})
      }
      if(el.tagName!=='svg')Array.from(el.children).sort((a,b)=>(parseInt(getComputedStyle(a).zIndex)||0)-(parseInt(getComputedStyle(b).zIndex)||0)).forEach(collect)
    }
    collect(root)
    if(root===stage||root.classList.contains('cinema')){
      const image=new Image()
      image.src=scenery(games[mode][1])
      try{
        await image.decode()
        const h=Math.max(base.height,base.width*9/16)
        ctx.drawImage(image,(base.width-h*16/9)/2,(base.height-h)/2,h*16/9,h)
      }catch{}
    }
    parts.forEach(fn=>fn())
    return {id:Date.now(),url:c.toDataURL('image/jpeg',.84),aspect:c.width/c.height,marks:[]}
  }
  async function snap(root){
    if(shooting)return
    shooting=true
    const main=document.querySelector('main')
    sound.fx('camera')
    const flash=inside(main,'div','flashSnap')
    setTimeout(()=>flash.remove(),390)
    try{
      const photo=await render(root)
      await access('put',photo)
      const print=inside(main,'img','previewToast')
      print.src=photo.url
      setTimeout(()=>print.remove(),1300)
    }catch{message('Не удалось сохранить фото')}
    finally{shooting=false}
  }
  async function album(panel){
    let photos
    try{photos=(await access('getAll')).reverse()}catch{message('Не удалось открыть фотоальбом');return}
    document.querySelectorAll('.previewToast').forEach(el=>el.remove())
    const page=inside(panel,'div','photoPage')
    if(!photos.length){page.textContent='Нажми 📷 дома или в игре';return}
    const tools=inside(panel,'div','albumTools')
    let index=0,frame
    const count=panel.querySelector('.wallet')
    function paint(){
      const photo=photos[index]
      count.textContent=(index+1)+' / '+photos.length
      page.replaceChildren()
      frame=inside(page,'div','photoFrame')
      frame.style.aspectRatio=photo.aspect
      const fit=()=>frame.style.width=Math.min(page.clientWidth,page.clientHeight*photo.aspect)+'px'
      fit()
      inside(frame,'img','').src=photo.url
      for(const mark of photo.marks){
        const el=inside(frame,'button','photoMark')
        el.ariaLabel='Передвинь наклейку'
        inside(el,'img','').src=propURL(mark.key);at(el,mark.x,mark.y)
        el.onpointerdown=e=>el.setPointerCapture(e.pointerId)
        el.onpointermove=e=>{
          if(!el.hasPointerCapture(e.pointerId))return
          const r=frame.getBoundingClientRect()
          mark.x=clampTo((e.clientX-r.left)*100/r.width,10,90)
          mark.y=clampTo((e.clientY-r.top)*100/r.height,12,88)
          at(el,mark.x,mark.y)
        }
        el.onlostpointercapture=()=>write(photo)
      }
    }
    function write(photo){access('put',photo).catch(()=>message('Не удалось сохранить наклейку'))}
    function btn(label,icon,fn){
      const el=inside(tools,'button','denBtn')
      el.ariaLabel=label
      if(icon.length>2)inside(el,'img','').src=propURL(icon)
      else el.textContent=icon
      el.onclick=()=>{sound.fx('tap');fn(photos[index]);paint()}
    }
    btn('Предыдущее','‹',()=>index=(index+photos.length-1)%photos.length)
    for(const [key,name] of Object.entries({crown:'корону',paw:'лапку',star:'звезду',glasses:'очки'}))btn('Приклеить '+name,key,photo=>{
      if(photo.marks.length>=20){message('Убери наклейку стрелкой ↶');return}
      photo.marks.push({key,x:rand(24,76),y:rand(22,70)});write(photo)
    })
    btn('Убрать наклейку','↶',photo=>{photo.marks.pop();write(photo)})
    btn('Следующее','›',()=>index=(index+1)%photos.length)
    paint()
    const observer=new ResizeObserver(()=>{if(!panel.isConnected)observer.disconnect();else paint()})
    observer.observe(page)
  }
  return {snap,album}
})()
