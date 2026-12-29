// Rooms share props with the games. The actors, their clothes and the scene are live DOM.
const objectNames={
  couch:'Попрыгать на диване',f6:'Спрятаться в домике',robot:'Покататься на пылесосе',
  fridge:'Открыть холодильник',oven:'Испечь печенье',jar:'Заглянуть в банку',
  bed:'Залезть под одеяло',lamp:'Погоняться за огоньком',wool:'Размотать клубок',
  tub:'Устроить пенную ванну',brush:'Щекотная щётка',roll:'Размотать бумагу',
  window:'Открыть окно',flags:'Поиграть с флажками',carpet:'Прокатиться по ковру',
  pendant:'Щёлкнуть лампой',floor:'Пробежать по полу',wall:'Оставить отпечаток лапки'
}
Object.assign(propInk,{
  bird:'<path fill="#298bc9" d="M75 48L95 27L93 59L67 72Z"/><path fill="#69d9ff" d="M14 54Q8 14 42 13Q65 13 68 42L88 51Q77 90 40 86Q15 82 14 54Z"/><path fill="#fff2b5" stroke="none" d="M17 56Q48 42 62 81Q24 92 17 56"/><circle fill="#fff" cx="30" cy="37" r="11"/><circle cx="27" cy="38" r="4"/><path fill="#ffb534" d="M17 44L3 52L19 58Z"/><path fill="#318ce5" d="M47 54Q65 43 82 14Q96 51 65 67Z"/><path d="M36 86L31 93M52 86L55 93"/>',
  soapBall:'<defs><radialGradient id="glass" cx=".35" cy=".35" r=".7"><stop stop-color="#f8ffff" stop-opacity=".45"/><stop offset=".7" stop-color="#abf8ff" stop-opacity=".75"/><stop offset=".92" stop-color="#ffb8ed"/><stop offset="1" stop-color="#fff"/></radialGradient></defs><circle fill="url(#glass)" stroke="#4d82bc" stroke-width="3" cx="50" cy="50" r="46"/><path fill="none" stroke="#fff" stroke-width="9" d="M17 41Q20 24 40 18M67 80L77 72"/><circle fill="white" stroke="none" cx="50" cy="16" r="4"/>',
  fluff:'<path fill="#faf8ff" stroke="#76acca" d="M15 68Q-2 57 13 42Q11 19 36 27Q50 2 72 26Q96 21 93 48Q104 71 80 74Q70 91 54 80Q32 95 27 73Z"/><path fill="none" stroke="#abeafb" stroke-width="6" d="M18 57Q31 75 45 64M51 71Q70 80 74 59"/>',
  openFridge:'<rect x="15" y="6" width="70" height="90" rx="8" fill="#ecffff"/><rect x="22" y="14" width="55" height="73" rx="7" fill="#70c4ce"/><path fill="#ffdb4a" d="M26 40L42 25L54 33V43H26Z"/><path fill="#f97354" d="M28 75Q21 60 37 59Q53 58 47 75Z"/><rect fill="white" x="55" y="52" width="15" height="25" rx="3"/><path stroke="#fff" stroke-width="5" d="M24 46H75M24 79H75"/><path fill="#4ab7b2" d="M82 7L97 15V87L82 96Z"/>',
  torchDot:'<circle cx="50" cy="50" r="45" fill="#ffee73" opacity=".4" stroke="none"/><circle cx="50" cy="50" r="26" fill="#fffdd5" stroke="#ffb123"/><path fill="white" stroke="none" d="M49 1L58 42L97 50L58 60L50 99L41 58L1 50L42 42Z"/>',
  quiltRoll:'<path fill="#8f87e7" d="M8 29Q49 12 92 29L97 84Q52 96 3 84Z"/><path stroke="#fdd679" fill="none" d="M8 46H92M6 69H94M27 27L24 86M51 24V87M74 25L79 88"/><path fill="#fff1d9" d="M8 17Q48 8 92 17L94 35Q49 27 6 35Z"/>'
})

function bringToLife({scene,actors,rooms,open,say,handbook,data,save,earn,instant,confetti,pic,period,sky,selected,select,blocked}){
  const signal=session.signal
  const partner=name=>name==='silly'?'mashka':'silly'
  const timers=new Set(),animations=new Set(),extras=new Set()
  let disposed=false,idle,drag,previous,lastItem,cycles=0
  const lead=selected()
  const deck=[]
  const active=()=>!disposed&&scene.isConnected&&!blocked()&&!document.hidden
  const plus=housePlay({scene,actors,rooms,open,say,handbook,selected,active,data,save,earn,period,instant,pic,confetti,point,pos,
    animate,after,extra,prop,bits,bob,shake,arc,dash,face,paw,wear,ride,chase,hide,bubbles,catchable,
    clear,interrupt,schedule,show,partner})
  function after(ms,fn){
    const t=setTimeout(()=>{timers.delete(t);if(active())fn()},ms)
    timers.add(t)
  }
  function animate(el,frames,duration,easing='ease-in-out'){
    if(!motion)return
    const a=el.animate(frames,{duration,easing})
    animations.add(a)
    a.onfinish=()=>animations.delete(a)
  }
  function schedule(ms){
    clearTimeout(idle)
    if(!disposed)idle=setTimeout(improvise,ms)
  }
  // An input can take over at any moment. Never finish a trick in a different room.
  function clear(){
    plus.reset()
    timers.forEach(t=>clearTimeout(t));timers.clear()
    animations.forEach(a=>a.cancel());animations.clear()
    extras.forEach(el=>el.remove());extras.clear()
    scene.querySelectorAll('.playingWith,.dropHere').forEach(el=>el.classList.remove('playingWith','dropHere'))
    scene.removeAttribute('data-act')
    scene.querySelectorAll('.vanished').forEach(el=>el.classList.remove('vanished'))
    for(const [name,el] of Object.entries(actors)){
      if(el.classList.contains('acting')){
        instant(name)
        el.classList.remove('acting','vanished','gripped')
        el.style.removeProperty('--size')
        el.style.scale=''
        at(el,...el.home)
      }
    }
  }
  function interrupt(){
    if(disposed)return
    clear()
    schedule(4700)
  }
  function dispose(){
    disposed=true;clearTimeout(idle);clear();plus.dispose();scene.onclick=scene.onpointerdown=scene.onpointermove=scene.onpointercancel=scene.onpointerup=null
    scene.removeEventListener('pointerdown',arm,true)
    scene.removeEventListener('click',swallow,true)
    signal.removeEventListener('abort',dispose)
    document.removeEventListener('visibilitychange',visibility)
  }
  function visibility(){if(document.hidden){drag=null;clear()}else schedule(1900)}
  document.addEventListener('visibilitychange',visibility)
  signal.addEventListener('abort',dispose,{once:true})

  function point(e){
    const r=scene.getBoundingClientRect()
    return [clampTo((e.clientX-r.left)*100/r.width,2,98),clampTo((e.clientY-r.top)*100/r.height,2,98)]
  }
  function pos(el){
    const r=scene.getBoundingClientRect(),b=el.getBoundingClientRect()
    return [(b.left+b.width/2-r.left)*100/r.width,(b.top+b.height/2-r.top)*100/r.height]
  }
  function extra(el){extras.add(el);return el}
  function prop(key,x,y,size,cls=''){
    const el=extra(pic(scene,key,'playProp '+cls))
    el.style.setProperty('--size',size)
    at(el,x,y)
    return el
  }
  function bob(el){
    animate(el,{transform:['none','scale(1.13,.77)','translateY(-4vmin) rotate(-8deg)','none']},540)
  }
  function shake(el){
    animate(el,{transform:['none','rotate(12deg)','rotate(-11deg)','rotate(7deg)','rotate(-5deg)','none']},570)
  }
  function arc(el,x,y,ms=670,up=15,spin=0){
    const [a,b]=pos(el)
    at(el,x,y)
    const frames=Array.from({length:13},(_,i)=>{
      const t=i/12
      return {left:pct(a+(x-a)*t),top:pct(b+(y-b)*t-4*up*t*(1-t)),rotate:spin*t+'deg'}
    })
    animate(el,frames,ms,'linear')
  }
  function bits(key,x,y,count=7){
    for(let i=0;i<count;i++){
      const p=prop(key,x,y,rand(3,8),'tinyBit')
      const a=i*2*Math.PI/count
      animate(p,{transform:['scale(.25)','scale(1.2)','scale(.4)'],left:[pct(x),pct(x+17*Math.cos(a))],top:[pct(y),pct(y-10+15*Math.sin(a)),pct(y+9+15*Math.sin(a))],opacity:[1,1,0]},950)
      after(970,()=>p.remove())
    }
  }
  function face(name,emotion,mark){
    instant(name,emotion)
    const el=actors[name]
    if(mark)confetti(el,mark)
    if(emotion===1)shake(el)
    else bob(el)
  }
  function dash(name,x,y,ms=620,up=0,size=30){
    const el=actors[name]
    const start=pos(el)
    instant(name)
    el.classList.add('acting','walking')
    el.style.setProperty('--size',size)
    el.style.scale=x<start[0]?'-1 1':'1'
    el.firstChild.src=art(name==='mashka'?'run0':'run1')
    el.moveId=(el.moveId||0)+1
    const token=el.moveId
    arc(el,x,y,ms,up)
    after(ms,()=>{
      if(el.moveId!==token)return
      el.style.scale=''
      instant(name,0)
      animate(el,{transform:['scale(1.15,.76)','scale(.94,1.08)','none']},310)
    })
  }
  function wear(name,key,cls='headTop'){
    const p=extra(pic(actors[name],key,'comicWear '+cls))
    bob(p)
    return p
  }
  function paw(name,toward){
    const el=actors[name]
    const hand=extra(pic(el,'paw','swatPaw'))
    const side=pos(el)[0]>toward?-1:1
    animate(hand,{left:['50%',pct(50+side*56),'50%'],top:['75%','45%','75%'],rotate:['0deg',side*40+'deg','0deg']},530)
    after(530,()=>hand.remove())
  }
  // The target vanishes on contact. Consume that gesture's click even if WebKit
  // dispatches it to the newly exposed furniture under the finger.
  let popped=false
  const arm=()=>{popped=false}
  const swallow=e=>{if(popped&&e.detail){popped=false;e.preventDefault();e.stopImmediatePropagation()}}
  scene.addEventListener('pointerdown',arm,true)
  scene.addEventListener('click',swallow,true)
  function catchable(p,noise,fn){
    p.classList.add('catchMe')
    p.onpointerdown=e=>{
      if(!e.isPrimary||drag||!active())return
      popped=true
      e.preventDefault()
      e.stopPropagation()
      const [x,y]=pos(p)
      p.remove();sound.fx(noise);bits('star',x,y,4)
      fn?.(x,y)
    }
  }
  function ride(name,other,key,x,y){
    const vehicle=prop(key,x,y,24)
    const start=actors[name].home[0],end=100-start
    const rider=actors[name]
    const lane=scene.clientWidth<scene.clientHeight*.8?61:54
    dash(name,start,lane,550,13,23)
    arc(vehicle,start,lane+Math.min(1.24,scene.clientWidth/scene.clientHeight)*16,550,0)
    after(580,()=>{
      sound.fx('motor')
      vehicle.remove()
      const platform=extra(pic(rider,key,'catRide'))
      if(key!=='robot')platform.style.translate='-50% '+(key==='ship'?'-64%':'-41%')
      arc(rider,end,lane,1300,0)
      dash(other,100-end,76,1050,5)
      after(1310,()=>{
        const [u,v]=pos(platform)
        platform.remove()
        const base=prop(key,u,v,24)
        sound.fx('slip');dash(name,50,54,570,25)
        arc(base,50,70,820,5,-360)
      })
      for(let j=0;j<7;j++)after(j*165,()=>{
        const puff=prop('fluff',pos(platform)[0],pos(platform)[1],7)
        animate(puff,{opacity:[1,0],scale:[1,2]},460)
        after(480,()=>puff.remove())
      })
    })
    after(2560,()=>{face(other,0,'😹');face(name,1,'💫')})
  }
  function chase(name,other,key,x,y){
    const toy=prop(key,x,y,15)
    catchable(toy,'bounce',(u,v)=>show(key,null,other,[u,v]))
    const first=x>=50?21:79
    arc(toy,first,78,690,11,360)
    sound.fx(key==='wool'?'thread':'roll')
    dash(name,first,64,760,12)
    after(760,()=>{
      paw(name,first);sound.fx('bounce')
      arc(toy,100-first,74,850,40,720)
      dash(other,100-first,58,760,14)
    })
    after(1640,()=>{
      paw(other,first);sound.fx('bounce')
      arc(toy,48,47,650,23,-360)
      dash(name,35,61,610,15);dash(other,65,58,610,15)
    })
    after(2340,()=>{
      toy.remove();bits(key==='wool'?'t0':'star',50,41)
      if(key==='wool'){
        for(let i=0;i<4;i++){
          const yarn=extra(inside(scene,'div','yarnLoop'))
          at(yarn,50,60+i*3)
          yarn.style.rotate=(i%2?7:-7)+'deg'
        }
      }else wear(name,key)
      sound.voice('oops',name);face(name,1,'?!');face(other,0,'💗')
    })
  }
  function bubbles(name,other,x,y){
    sound.fx('splash')
    dash(name,clampTo(x,18,82),clampTo(y-5,24,52),530,17,23)
    after(540,()=>{
      wear(name,'fluff')
      sound.voice('trill',name)
      const foam=prop('fluff',x,y+6,30,'frontProp')
      bob(foam)
      for(let i=0;i<10;i++)after(i*180,()=>{
        const bubble=prop('soapBall',x,y,rand(9,17))
        arc(bubble,rand(8,92),rand(9,87),1200,12)
        catchable(bubble,'pop',()=>face(other,0,'♡'))
        after(1650,()=>{if(bubble.isConnected){bubble.remove();sound.fx('bubble')}})
      })
    })
    after(1180,()=>{
      const duck=prop('t7',x,y,13)
      const [u,v]=pos(actors[other])
      arc(duck,u,v-12,710,31,360)
      after(710,()=>{duck.remove();wear(other,'t7');face(other,1,'!');sound.fx('squish')})
    })
  }
  function toss(name,other,key,x,y){
    const thing=prop(key,x,y,15)
    const [a,b]=pos(actors[name]),[c,d]=pos(actors[other])
    arc(thing,a,b-5,600,16,360)
    after(590,()=>{
      sound.fx('bounce');paw(name,c)
      arc(thing,c,d-12,760,33,360)
    })
    after(1350,()=>{
      thing.remove();wear(other,key);sound.voice('trill',other)
      face(other,1,'!');face(name,0,'💗')
      bits(key==='f14'?'t4':'star',c,d-15)
    })
  }

  function foodRaid(name,other,key,x,y){
    const food=key==='oven'?'cookie':key==='jar'?'t3':choose(['cheese','fish'])
    if(key==='fridge')prop('openFridge',x,y,38)
    const morsel=prop(food,x,y,13)
    sound.fx('knock')
    if(key==='oven'){
      animate(morsel,{scale:[.4,1.3,2.4,1]},1080)
      sound.fx('inflate')
    }else if(key==='jar'){
      animate(morsel,{transform:['translateY(0)','translateY(-13vmin)','translateY(0)']},550)
    }
    const waiter=actors[name].home[0]
    dash(name,waiter,61,660,8)
    after(850,()=>{
      paw(name,x);sound.fx('pop')
      arc(morsel,waiter,58,660,22,360)
      if(key==='jar')wear(name,'jar','glassMask')
    })
    after(1510,()=>{
      face(name,1,'!');sound.fx('slide')
      arc(morsel,100-waiter,69,730,26,360)
      dash(other,100-waiter,65,620,12)
    })
    after(2250,()=>{
      morsel.remove();sound.fx('crunch');bits('star',100-waiter,65)
      face(other,0,'♥');paw(name,100-waiter)
      if(key==='oven')wear(other,'fluff')
      else if(key==='fridge')wear(other,'cheese')
    })
  }
  function hide(name,other,key,x,y){
    const u=clampTo(x,18,82),v=clampTo(y,27,64)
    dash(name,u,v,560,16,19)
    after(580,()=>{
      const el=actors[name]
      el.classList.add('vanished')
      const tail=prop('tail'+Number(name==='silly'),u+8,v-4,14)
      const front=prop(key==='bed'?'quiltRoll':'f6',u,v+3,key==='bed'?35:24,'frontProp')
      catchable(tail,'pop',reveal)
      animate(tail,{rotate:['-55deg','25deg','-55deg','25deg','-55deg']},1600)
      sound.fx('rustle')
      dash(other,u>50?u-22:u+22,v+13,720,6,23)
      after(870,()=>{if(front.isConnected){paw(other,u);shake(front);sound.fx('knock')}})
      after(1410,reveal)
      function reveal(){
        if(!front.isConnected)return
        tail.remove();front.remove();el.classList.remove('vanished')
        sound.fx('jump');face(other,1,'!?')
        dash(name,72,61,570,21)
        dash(other,25,68,580,15)
        if(key==='bed')wear(name,'sock')
        else bits('star',u,v)
      }
    })
  }
  function beam(name,other,x,y,key){
    const night=period()===3
    if(key==='pendant')scene.classList.toggle('dimLamp')
    const dot=prop(key==='window'&&!night?'bird':'torchDot',x,y,13)
    const side=name==='mashka'?25:75
    sound.fx('switch')
    const targets=[[side,52],[100-side,72],[47,34],[side,61]]
    targets.forEach(([a,b],i)=>after(650*i,()=>{
      arc(dot,a,b,620,10)
      if(i===2)dash(other,61,52,580,16,26)
      else dash(i===1?other:name,a,b+6,650,13)
      sound.fx('jump')
    }))
    catchable(dot,'spark',()=>{face(other,0,'💗');face(name,1,'!')})
    after(2660,()=>{
      if(!dot.isConnected)return
      dot.remove()
      wear(name,key==='window'&&!night?'bird':'torchDot')
      face(name,1,'?');face(other,0,'♥')
      sound.voice('trill',name)
    })
  }
  function sleep(name,other,x,y){
    dash(name,clampTo(x,18,82),clampTo(y-5,25,62),650,15,20)
    after(680,()=>{
      instant(name,0);actors[name].classList.add('sleeping')
      confetti(actors[name],'💤');sound.voice('purr',name)
      const fluff=prop('t4',...pos(actors[other]),10)
      after(440,()=>arc(fluff,...pos(actors[name]),960,16,320))
      after(1490,()=>{
        fluff.remove();face(name,1,'💦');face(other,0,'!')
        bits('t4',...pos(actors[name]),5);sound.fx('rush')
        if(name==='silly')sound.narrate(40)
      })
    })
  }
  function cross(name,other,key,x,y){
    const u=x>=50?25:75
    const tunnel=key==='tube'
    if(tunnel){
      prop('tube',u,67,26)
      dash(name,x,y,530,7,17)
      after(550,()=>{
        actors[name].classList.add('vanished')
        sound.fx('roll')
        const tail=prop('tail'+Number(name==='silly'),u,57,14)
        shake(tail);face(other,1,'?')
        after(840,()=>{
          actors[name].classList.remove('vanished')
          at(actors[name],u,67);tail.remove()
          dash(name,50,53,600,23);sound.fx('jump')
        })
      })
    }else{
      const bridge=prop('bridge',50,57,44)
      dash(name,28,40,520,18,21);dash(other,72,40,520,18,21)
      after(600,()=>{
        animate(bridge,{rotate:['0deg','12deg','-16deg','9deg','0deg']},1700)
        for(let i=0;i<3;i++)after(i*490,()=>{
          const a=i%2?other:name
          bob(actors[a]);sound.fx('bounce')
          arc(actors[a],i%2?72:28,40,440,14)
        })
      })
    }
    after(2320,()=>{face(name,0,'!');face(other,1,'💫')})
  }
  function floor(name,other,x,y,carpet){
    const u=x>50?77:23
    if(carpet){
      const rug=scene.querySelector('.carpet')
      animate(rug,{left:['8%','15%','-3%','8%'],rotate:['0deg','-6deg','5deg','0deg']},1600)
      sound.fx('slip')
      dash(name,u,56,710,10)
      dash(other,100-u,78,750,7)
      after(760,()=>{face(name,1,'!');face(other,1,'!')})
      after(1480,()=>{dash(name,100-u,74,670,15);dash(other,u,65,710,18);sound.fx('run')})
    }else{
      const [a,b]=pos(actors[name])
      for(let i=0;i<7;i++)after(100*i,()=>{
        const t=(i+1)/7
        const mark=prop('paw',a+(x-a)*t,b+(y-b)*t+(i%2?3:-3),6,'footstep')
        mark.style.rotate=(a>x?-65:65)+'deg'
        sound.fx('step')
      })
      dash(name,clampTo(x,18,82),clampTo(y,58,79),750,3)
      after(830,()=>{face(other,1,'?');paw(other,x)})
    }
  }
  function show(key,el,name,xy,auto=false){
    if(!active()||drag)return
    plus.dismiss();clear()
    const other=partner(name),[x,y]=xy||pos(el)
    scene.dataset.act=key
    if(el){
      el.classList.add('playingWith')
      if(key!=='floor')bob(el)
    }
    if(!auto)sound.fx('tap')
    plus.dialogue(key,auto)
    switch(key){
      case 'fridge':case 'oven':case 'jar':foodRaid(name,other,key,x,y);break
      case 'robot':ride(name,other,key,x,y);break
      case 'wool':case 'mouse':case 't2':chase(name,other,key,x,y);break
      case 'bed':case 'f6':hide(name,other,key,x,y);break
      case 'window':case 'lamp':case 'pendant':beam(name,other,x,y,key);break
      case 'tub':bubbles(name,other,x,y);break
      case 'tube':case 'bridge':cross(name,other,key,x,y);break
      case 'f0':case 'nap':sleep(name,other,x,y);break
      case 'carpet':case 'floor':floor(name,other,x,y,key==='carpet');break
      case 'couch':case 'f14':{
        const u=clampTo(x,21,79)
        dash(name,u,clampTo(y-9,24,63),510,18,24)
        after(530,()=>{
          sound.fx('bounce');bob(el)
          arc(actors[name],u,clampTo(y-10,23,60),750,19)
          bits('t4',x,y,7);toss(name,other,'f14',x,y)
        })
        after(2180,()=>{paw(other,x);bits('t4',...pos(actors[other]),6)})
        break
      }
      case 'roll':{
        sound.fx('paper')
        const [u,v]=pos(actors[name])
        for(let i=0;i<6;i++)after(i*240,()=>{
          const band=extra(inside(actors[name],'span','paperCoil'))
          band.style.bottom=(i*10-2)+'%'
          band.style.rotate=(i%2?6:-5)+'deg'
          animate(band,{scale:['.01 1','1 1']},280)
          shake(actors[name]);sound.fx('paper')
        })
        after(1600,()=>{face(name,1,'!');paw(other,u);bits('fluff',u,v);sound.voice('trill',other)})
        after(2440,()=>{bob(actors[name]);face(other,0,'♥')})
        break
      }
      case 'brush':{
        const brush=prop(key,x,y,12,'frontProp')
        const [u,v]=pos(actors[name])
        arc(brush,u,v,510,9)
        after(520,()=>{
          const grin=extra(pic(actors[name],'smile'+Number(name==='silly'),'toothy'))
          animate(brush,{left:[-6,5,-5,6,-5,5,0].map(d=>pct(u+d))},1450)
          for(let i=0;i<6;i++)after(i*235,()=>{
            sound.fx('brush');const bubble=prop('soapBall',u+rand(-6,6),v,6)
            arc(bubble,u+rand(-15,15),v-rand(18,39),800,4);catchable(bubble,'pop')
          })
          after(1550,()=>{brush.remove();grin.remove();bits('star',u,v);face(name,0,'✨');face(other,1,'!')})
        })
        break
      }
      case 'f17':{
        const fish=prop('fish',x,y,10)
        dash(name,clampTo(x,22,78),clampTo(y+9,26,66),600,16,21)
        after(650,()=>{
          paw(name,x);sound.fx('splash');bits('drop',x,y)
          arc(fish,50,36,780,19,360)
        })
        after(1460,()=>{arc(fish,x,y,800,19);paw(other,x);face(name,1,'?!')})
        after(2260,()=>{fish.remove();sound.fx('splash');bits('drop',x,y);wear(name,'drop')})
        break
      }
      case 'f10':{
        sound.fx('rustle')
        for(let i=0;i<6;i++)after(i*220,()=>{
          const bug=prop(i%2?'t8':'flower',x,y,10)
          arc(bug,rand(12,88),rand(14,50),1300,7,360)
          catchable(bug,'bubble');paw(i%2?name:other,x)
        })
        after(1750,()=>{wear(other,'flower');face(other,0,'♥');sound.voice('trill',other)})
        break
      }
      case 'castle':{
        dash(name,clampTo(x,18,82),clampTo(y-11,19,56),570,12,22)
        after(620,()=>{wear(name,'crown');sound.fx('win');bits('star',x,y)})
        after(1640,()=>{paw(other,x);wear(other,'hat');face(name,1,'!');face(other,0,'♥')})
        break
      }
      case 'flags':{
        const flags=scene.querySelectorAll('.pennants i')
        flags.forEach((flag,i)=>after(i*75,()=>{
          animate(flag,{rotate:['0deg','60deg','-50deg','0deg']},620)
          if(i%4===0)sound.fx('rustle')
        }))
        toss(name,other,'t0',50,8)
        break
      }
      case 'wall':{
        const spot=prop('paw',x,y,11)
        after(380,()=>{arc(spot,...pos(actors[name]),820,10,360);sound.fx('slide')})
        after(1240,()=>{spot.remove();bits('paw',...pos(actors[name]),5);face(name,0,'!')})
        break
      }
      case 'highFive':
        dash(name,35,60,520,12);dash(other,65,60,520,12)
        after(670,()=>{paw(name,65);paw(other,35)})
        after(920,()=>{bits('star',50,58);sound.fx('clink');face(name,0,'💗');face(other,0,'💗')})
        break
      case 'sneeze':
        toss('mashka','silly','t4',x,y)
        after(1510,()=>{sound.narrate(40);shake(actors.silly)})
        after(2680,()=>{bits('fluff',...pos(actors.silly));face('mashka',1,'!');sound.fx('rush')})
        break
      default:plus.perform(key,name,other,x,y,el)
    }
    if(!auto&&key!=='floor')sound.voice('trill',name)
    const end=key==='floor'?1900:3400
    after(end,()=>{
      for(const who of [name,other]){
        const cat=actors[who]
        if(cat.classList.contains('acting'))dash(who,...cat.home,510,5,32)
      }
    })
    after(end+550,clear)
    schedule(end+rand(740,1650))
  }

  function improvise(){
    if(!active()||drag||plus.busy()){schedule(1500);return}
    if(+scene.parentNode.dataset.period!==period())sky()
    // Alternate room-specific pranks with duet scenes and things the child has added.
    const room=[...scene.querySelectorAll('.roomObject')]
    const added=[...scene.querySelectorAll('.myThing')].filter(el=>el.dataset.life!==lastItem)
    const turn=cycles++%4
    const hero=turn===0||turn===3?lead:partner(lead)
    if(plus.automatic(cycles-1,hero))return
    if(turn===1||turn===3){
      const bag=['highFive','sneeze','carpet','window','flags',...(period()===3?['nap','carpet']:['t2','mouse'])]
      const key=choose(bag.filter(k=>k!==previous))
      previous=key
      show(key,scene.querySelector('[data-life="'+key+'"]'),hero,[50,key==='window'?15:54],true)
    }else{
      if(!deck.length){
        deck.push(...shuffled(room))
        if(deck.at(-1).dataset.life===lastItem)deck.reverse()
      }
      const item=turn===2&&added.length?choose(added):deck.pop()
      const key=item.dataset.life
      lastItem=key
      const wish=extra(inside(scene,'button','catWish'))
      const cat=actors[hero]
      wish.ariaLabel=objectNames[key]||item.ariaLabel
      pic(wish,key)
      at(wish,hero==='mashka'?41:59,54)
      animate(cat,{rotate:['0deg','-7deg','6deg','0deg']},810)
      const act=()=>show(key,item,hero,null,true)
      wish.onclick=act
      after(1300,act)
    }
  }
  function below(e){
    for(const node of document.elementsFromPoint(e.clientX,e.clientY)){
      if(!scene.contains(node))continue
      const prize=node.closest('.giftBox:enabled,.mouseGuest:enabled')
      if(prize)return prize
      const target=node.closest('[data-life]')
      if(target&&!target.matches('.carpet,.woodFloor'))return target
      const game=node.closest('.furnishing')
      if(game)return game.querySelector('.roomObject')
    }
  }
  function bindCat(el,name,touch){
    el.home=[parseFloat(el.style.left),parseFloat(el.style.top)]
    el.onpointerdown=e=>{
      if(!e.isPrimary||drag||!active())return
      select(name)
      interrupt()
      el.setPointerCapture(e.pointerId)
      drag={id:e.pointerId,x:e.clientX,y:e.clientY,start:e.timeStamp}
    }
    el.onpointermove=e=>{
      if(drag?.id!==e.pointerId)return
      const dist=Math.hypot(e.clientX-drag.x,e.clientY-drag.y)
      if(!drag.moved&&dist<12)return
      const r=el.getBoundingClientRect()
      if(!drag.moved&&dist<Math.min(r.width*.54,64)&&e.timeStamp-drag.start<350){
        touch(e);drag.stroke=true;return
      }
      if(!drag.moved){
        drag.moved=true
        el.classList.add('acting','gripped')
        instant(name,1);sound.fx('jump')
      }
      drag.path=(drag.path||0)+Math.hypot(e.clientX-(drag.px??drag.x),e.clientY-(drag.py??drag.y))
      drag.px=e.clientX;drag.py=e.clientY
      el.classList.toggle('stretchy',e.clientY<drag.y-36)
      const [x,y]=point(e)
      at(el,clampTo(x,10,90),clampTo(y-6,13,87))
      const target=below(e)
      drag.target?.classList.remove('dropHere')
      target?.classList.add('dropHere')
      drag.target=target
    }
    el.onpointerup=e=>{
      if(drag?.id!==e.pointerId)return
      const {moved,stroke,path=0,x,y}=drag
      drag=null
      if(moved){
        if(path>230&&path>Math.hypot(e.clientX-x,e.clientY-y)*2.6){show('dizzy',null,name,[50,50]);return}
        if(plus.catDrop(el,e))return
        const target=below(e)
        if(target?.matches('.giftBox,.mouseGuest')){interrupt();target.click()}
        else if(target)show(target.dataset.life,target,name)
        else{
          const friend=actors[partner(name)].getBoundingClientRect()
          if(e.clientX>=friend.left&&e.clientX<=friend.right&&e.clientY>=friend.top&&e.clientY<=friend.bottom)
            show(e.clientY<friend.top+friend.height*.44?'tower':'highFive',null,name,[50,50])
          else show('floor',null,name,point(e))
        }
      }else if(!stroke)touch(e)
    }
    el.onlostpointercapture=el.onpointercancel=e=>{
      if(drag?.id===e.pointerId){drag=null;interrupt()}
    }
  }
  function begin(){
    for(const [selector,key] of [['.skyWindow','window'],['.pendant','pendant'],['.pennants','flags'],['.carpet','carpet'],['.woodFloor','floor']]){
      const el=scene.querySelector(selector)
      el.dataset.life=key
      el.tabIndex=0;el.role='button';el.ariaLabel=objectNames[key]
      el.onkeydown=e=>{
        if(e.key==='Enter'||e.key===' '){e.preventDefault();el.click()}
      }
    }
    scene.querySelectorAll('[data-life]').forEach(el=>{
      el.onclick=e=>{
        const key=el.dataset.life
        const xy=e.detail&&['floor','carpet','flags'].includes(key)?point(e):null
        show(key,el,selected(),xy)
      }
    })
    scene.onclick=e=>{if(e.target===scene)show('wall',null,selected(),point(e))}
    schedule(2000)
    plus.begin()
  }
  return {begin,bindCat,dispose,interrupt,event:plus.event,mix:plus.mix,pursuit:plus.pursuit}
}
