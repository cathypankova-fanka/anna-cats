// The same furniture silhouettes are used for navigation, play and decorating.
;['probe','mirrorTool','brush','waterTool','sparkleTool','check','soap','sponge','shower','towel'].forEach((key,i)=>spriteCache.set(key,toolArt(i)))
Object.assign(propInk,{
 finishFlag:'<path stroke-width="8" d="M22 93V8"/><path fill="#f54257" d="M22 10H93L75 35L93 59H22Z"/><path fill="#fff" d="M34 22H51V39H34ZM51 39H68V56H51Z"/>',
 gold:'<path fill="#f49623" d="M66 49Q84 39 92 25V75Q84 62 66 53M34 32L49 15L65 36M34 68L49 85L65 64"/><ellipse fill="#ffdb39" cx="41" cy="50" rx="35" ry="24"/><circle fill="#fff" cx="25" cy="46" r="9"/><circle cx="23" cy="45" r="3"/><path fill="#ff9a17" d="M45 39Q54 50 45 61L63 50Z"/>',
 couch:'<rect x="8" y="23" width="84" height="55" rx="14" fill="#22a9a0"/><path stroke="#176777" d="M50 24V52"/><rect x="4" y="50" width="92" height="29" rx="10" fill="#82e6c4"/><path d="M8 80V88M92 80V88" stroke-width="8"/><path fill="#ffbd43" d="M18 34L40 39L35 60L12 54Z"/><rect x="7" y="60" width="86" height="14" rx="7" fill="#51cecf"/>',
 fridge:'<rect x="19" y="4" width="62" height="92" rx="10" fill="#78e0d9"/><path d="M19 38H81M30 17V27M30 50V72" stroke-width="6"/><path fill="#fff4b6" d="M48 22L67 17L72 39L53 44Z"/><circle fill="#ff5575" cx="55" cy="21" r="4"/>',
 bed:'<rect x="8" y="16" width="84" height="62" rx="12" fill="#ce6985"/><rect x="14" y="30" width="72" height="41" rx="11" fill="#fff3cd"/><path fill="#a197f8" d="M10 49Q50 42 90 49L98 79H2Z"/><path stroke="#ffda60" d="M10 62H90M30 49L25 79M70 49L75 79"/><path d="M10 80V90M90 80V90" stroke-width="7"/>',
 tub:'<path fill="none" stroke-width="6" d="M14 54V24Q14 5 31 16"/><circle fill="#fff" cx="36" cy="21" r="7"/><path fill="#fff" d="M8 53Q14 17 42 39Q67 7 76 41Q88 27 93 55Z"/><path fill="#75cefc" d="M6 48H94Q89 88 71 88H29Q11 86 6 48Z"/><rect fill="white" x="3" y="43" width="94" height="12" rx="6"/><path d="M23 90V95M77 90V95"/>',
 cape:'<path fill="#f44a5e" d="M28 20Q50 39 72 20L93 89L63 81L50 93L35 82L7 89Z"/><path fill="#ffdc40" d="M51 34L40 56H51L43 76L65 51H53L61 34Z"/>',
 bowtie:'<path fill="#12d3d8" d="M50 48Q3 3 6 50Q3 97 50 52Q97 97 94 50Q97 3 50 48Z"/><rect fill="#ffbc47" x="39" y="38" width="22" height="26" rx="7"/>'
})

const den=(()=>{
  const items=[
    ['crown','Корона',6,'hat'],['hat','Цилиндр',4,'hat'],['t0','Бантик',3,'hat'],['glasses','Очки',5,'eyes'],
    ['cape','Суперкот',8,'suit'],['bowtie','Бабочка',4,'suit'],
    ['f0','Кресло',5],['f6','Домик',6],['f14','Лежанка',4],['f17','Аквариум',9],
    ['f10','Цветок',3],['lamp','Лампа',3],['castle','Башня',10],['tube','Тоннель',4],['bridge','Мостик',4],
    ['t2','Мячик',2,'toy'],['mouse','Мышка',3,'toy'],['wool','Клубок',3,'toy'],['robot','Робот',7,'toy'],
    ['cookie','Печенье',2,'food'],['cheese','Сыр',1,'food'],['fish','Рыбка',1,'food']
  ]
  const rooms=[
    ['Гостиная','couch',[['couch',4],['f6',2],['robot',15]]],
    ['Кухня','fridge',[['fridge',5],['oven',31],['jar',11]]],
    ['Спальня','bed',[['bed',1],['lamp',13],['wool',26]]],
    ['Ванная','tub',[['tub',6],['brush',8],['roll',17]]],
    ...wings.map(([label,center,left,right])=>[label,center,[[center],[left],[right]]])
  ]
  const walls=['#ffc591','#8adace','#cbb8fb','#88d8f3','#ffabc5','#f8e696']
  const rugs=['#ef6374','#50b7b1','#8c76d3','#ffac30']
  const fresh=()=>({fish:12,owns:['t2','f14','f10'],mashka:{},silly:{},secret:[],room:0,light:0,gifts:0,
    rooms:rooms.map((_,i)=>({wall:i%walls.length,rug:i%rugs.length,decor:[]}))})
  let life
  let data=fresh()
  try{const saved=JSON.parse(localStorage.getItem('cat-flat'));if(saved?.rooms?.length>=4){
      data={...data,...saved,rooms:data.rooms.map((room,i)=>saved.rooms[i]||room)}
      if(!data.rooms[data.room])data.room=0
    }}catch{}
  data.found??=[]
  data.finished??=[]
  const handbook=makeHandbook({data,save,open,rooms,button,pic,overlay,closePanel,earn,play:()=>{if(editing){editing=false;draw()}return life}})
  let world,scene,dock,active,editing,focus,panel,balance,tip,actors,noticeTimer
  function save(){
    try{localStorage.setItem('cat-flat',JSON.stringify(data))}catch{say('Не удалось сохранить')}
    if(balance)balance.textContent=data.fish
  }
  function pic(parent,key,cls=''){
    const el=inside(parent,'img',cls)
    el.src=propURL(key);el.alt=''
    return el
  }
  function button(parent,key,label,fn,cls='denBtn'){
    const b=inside(parent,'button',cls)
    b.ariaLabel=label;b.title=label
    if(key)pic(b,key)
    b.onclick=()=>{sound.fx('tap');fn(b)}
    return b
  }
  function banner(list){
    const link=button(list,'f6','Дом Машки и Силли',open,'denBanner')
    inside(link,'strong','').textContent='Дом котов'
    pic(link,player);pic(link,other)
    const money=inside(link,'span','wallet')
    pic(money,'gold')
    inside(money,'span','').textContent=data.fish
    list.prepend(link)
  }
  function say(text){
    if(!tip?.isConnected)return
    clearTimeout(noticeTimer)
    tip.textContent=text;tip.hidden=false
    noticeTimer=setTimeout(()=>tip.hidden=true,2300)
  }
  function earn(n){
    data.fish+=n;save()
    const badge=inside(world?.isConnected?world:$('game'),'div','bonusToast')
    pic(badge,'gold');inside(badge,'span','').textContent='+'+n
    later(()=>badge.remove(),1000)
  }
  function hint(){
    const bonus=!Number.isInteger(level)
    const kind=stories[mode]?.[level===.5?2:3]
    sound.narrate(bonus?32+Object.keys(extraTips).indexOf(kind):mode)
  }
  function duringGame(part){
    const capture=button($('game'),'camera','Сделать фото',()=>memories.snap(stage),'snapBtn')
    capture.setAttribute('data-skip','')
    document.querySelector('.pet').ariaLabel='Погладить кота и повторить подсказку'
    if((level===0&&!part)||!Number.isInteger(level))later(hint,530)
    else if(level===1&&!part&&Math.random()<.5)later(()=>sound.narrate(47),1200)
    // The second cat peeks out of the portrait with a hidden prize.
    function visit(){
      if(locked||!capture.isConnected)return
      const pet=document.querySelector('.pet')
      if(!pet)return
      const secret=!data.secret.includes(mode)
      const guest=button(pet.parentNode,other,secret?'Поймай золотую рыбку':'Кто выглянул?',el=>{
        el.remove()
        if(secret){data.secret.push(mode);earn(3);sound.narrate(42)}
        else sound.voice('trill',other)
        sound.fx('spark');burst(86,18,'💗')
      },'visitor')
      if(secret)pic(guest,'gold')
      later(()=>guest.remove(),5300)
      later(visit,rand(19000,32000))
    }
    later(visit,rand(6200,10300))
  }
  function dress(parent,name){
    for(const slot of ['suit','eyes','hat']){
      const key=data[name][slot]
      if(key)pic(parent,key,'garment '+slot+' '+key)
    }
  }
  function instant(name,emotion=2){
    let el=actors[name]
    if(!el)return
    el.firstChild.src=art(name,emotion)
    el.classList.remove('walking','sleeping')
    clearTimeout(el.returnTimer)
    if(emotion!==2)el.returnTimer=setTimeout(()=>{if(el.isConnected)el.firstChild.src=art(name)},1600)
  }
  function bounce(el){
    move(el,{transform:['translateY(0)','translateY(-8vmin) rotate(-12deg)','translateY(0) scale(1.13,.87)','translateY(0)']},540)
  }
  function actor(name,x,y){
    const el=inside(scene,'button','houseCat')
    el.ariaLabel=names[name];el.dataset.catName=name
    actors[name]=el
    at(el,x,y);pic(el,name);dress(el,name)
    let strokes=0,nose=0,last=-Infinity
    function touch(e){
      if(editing||e.timeStamp-last<100)return
      const r=el.getBoundingClientRect(),v=(e.clientY-r.y)/r.height
      last=e.timeStamp
      focus=name
      const u=(e.clientX-r.left)/r.width
      if(v<.28){
        instant(name,1);sound.fx('rustle')
        move(el.firstChild,{rotate:['0deg',u<.5?'-14deg':'14deg','0deg']},340)
      }else if(v>.5&&v<.65){
        instant(name,0);sound.voice('purr',name)
        move(el,{scale:['1','0.9 1.16','1']},860)
        if(++strokes%3===0&&name==='mashka')sound.narrate(71)
      }else if(v<.51&&(Math.abs(u-.5)<.1||++nose>=3)){
        nose=0;instant(name,1);sound.narrate(name==='silly'?40:45)
        move(el,{rotate:['0deg','-13deg','17deg','-22deg','0deg'],scale:[1,.8,1.23,1]},660)
        confetti(el,'💦')
      }else if(v>=.65&&++strokes>=2){
        strokes=0;instant(name,0);sound.narrate(name==='silly'?choose([46,72]):41);bounce(el)
        for(const side of ['left','right']){
          const paw=pic(el,'paw','hug '+side)
          later(()=>paw.remove(),1250)
        }
      }else{
        instant(name,0);sound.voice(v<.58?'trill':'pet',name)
        confetti(el,'💗')
      }
    }
    life.bindCat(el,name,touch)
    el.onclick=e=>{if(!e.detail){focus=name;instant(name,0);sound.voice('pet',name)}}
    return el
  }
  function confetti(el,text){
    const mark=inside(el,'span','heartFloat')
    mark.textContent=text;later(()=>mark.remove(),1000)
  }
  function period(){
    if(data.light)return data.light
    const hour=new Date().getHours()
    return hour<7||hour>=21?3:hour>=17?2:1
  }
  function sky(){
    world.dataset.period=period()
    world.querySelector('.dayDial').textContent=['🕒','☀️','🌇','🌙'][data.light]
    world.querySelector('.skyOrb').textContent=['','☀️','🌤️','🌙'][period()]
  }
  function open(delivery){
    reset();mode=-2;den.fromRoom=false;locked=false
    $('game').hidden=true
    focus=player;editing=false;panel=null
    world=inside(document.querySelector('main'),'section','homeWorld')
    world.ariaLabel='Дом Машки и Силли'
    const nav=inside(world,'div','roomNav')
    const back=button(nav,null,'Все игры',library)
    back.textContent='☰'
    rooms.slice(0,4).forEach(([name,key],i)=>{
      const el=button(nav,key,name,()=>{data.room=i;save();open()})
      el.dataset.destination=i
      el.classList.toggle('here',i===data.room)
    })
    button(nav,'mapHouse','Все комнаты',()=>handbook(0),'denBtn allRooms').dataset.destination='map'
    const money=button(nav,'gold','Магазин',shop,'denBtn wallet')
    balance=inside(money,'span','')
    balance.textContent=data.fish
    scene=inside(world,'div','apartment')
    dock=inside(world,'div','roomDock')
    tip=inside(world,'div','homeTip');tip.hidden=true
    active=data.rooms[data.room]
    draw()
    if(delivery?.key){
      const arrival=[...scene.querySelectorAll('.myThing,.loose')].find(el=>el.cargo===delivery)
      if(arrival&&motion)arrival.animate({transform:['scale(.5) rotate(-23deg)','scale(1.2) rotate(9deg)','none'],
        filter:['drop-shadow(0 0 3vmin gold)','drop-shadow(0 0 2vmin white)','none']},{duration:790})
    }
    if(!data.met){data.met=true;save();later(()=>{if(!panel)sound.narrate(39)},350)}
  }
  function draw(){
    life?.dispose();life=null
    scene.replaceChildren();dock.replaceChildren();actors={}
    scene.onpointerdown=null
    world.classList.toggle('editing',editing)
    world.querySelectorAll('.clueRoom').forEach(el=>el.classList.remove('clueRoom'))
    scene.style.setProperty('--wall',walls[active.wall])
    scene.style.setProperty('--rug',rugs[active.rug])
    world.dataset.room=data.room
    const wing=wings[data.room-4]
    if(wing)scene.style.setProperty('--wall',active.painted?walls[active.wall]:wing[4])
    scene.classList.toggle('annex',!!wing)
    const braid=inside(scene,'div','pennants')
    for(let i=0;i<13;i++)inside(braid,'i','').style.background=['#f65e64','#fff09c','#50c5bb','#bb8bdd'][i%4]
    const glow=inside(scene,'div','pendant')
    pic(glow,'lamp')
    const windowEl=inside(scene,'div','skyWindow')
    inside(windowEl,'span','skyOrb')
    inside(windowEl,'span','town')
    inside(scene,'div','woodFloor')
    inside(scene,'div','carpet')
    const gamesHere=rooms[data.room][2]
    if(!editing&&data.room<4)quest()
    gamesHere.forEach(([key,id],i)=>{
      const item=make('div','furnishing place'+i,[50,16,84][i],[40,36,36][i],'',scene)
      const obj=button(item,key,objectNames[key],()=>{},'roomObject')
      obj.dataset.life=key
      obj.disabled=editing
      if(id===undefined)return
      const play=button(item,null,games[id][0],()=>{
        den.fromRoom=true;start(id)
      },'goPlay')
      play.textContent='▶'
    })
    active.decor.forEach((v,i)=>placed(v,i))
    if(editing){
      const paint=button(dock,null,'Поменять обои',()=>{active.painted=true;active.wall=(active.wall+1)%walls.length;save();draw()})
      paint.textContent='🎨'
      const rug=button(dock,null,'Поменять ковёр',()=>{active.rug=(active.rug+1)%rugs.length;save();draw()})
      rug.style.background=rugs[active.rug];rug.textContent='◉'
      button(dock,'f0','Мои вещи',inventory)
      const done=button(dock,null,'Готово',()=>{editing=false;save();draw()})
      done.textContent='✓';done.classList.add('here')
    }else{
      life=bringToLife({scene,actors,rooms,open,say,handbook,data,save,earn,instant,confetti,pic,period,sky,
        selected:()=>focus,select:name=>focus=name,blocked:()=>!!panel||editing})
      const tv=button(scene,null,'Телевизор — мультики',()=>tvShows(overlay('Мультики')),'television')
      inside(tv,'img','').src='television.svg'
      if(data.room===10)button(scene,'labyrinth','Лабиринт',()=>handbook(4),'mazeDoor')
      actor('mashka',26,70);actor('silly',74,70)
      const gift=button(scene,'f8','Открыть сюрприз',surprise,'giftBox')
      at(gift,50,78)
      gift.addEventListener('pointerdown',life.interrupt)
      button(dock,'crown','Магазин и гардероб',shop)
      button(dock,'f0','Обставить комнату',()=>{editing=true;draw();say('Тяни вещи лапкой')})
      button(dock,'camera','Сделать фото',()=>memories.snap(scene))
      const gallery=button(dock,null,'Мой фотоальбом',()=>memories.album(overlay('Фотоальбом')))
      gallery.textContent='🖼️'
      const time=button(dock,null,'Время суток',()=>{
        data.light=(data.light+1)%4;save();sky();say(['По часам','Утро','Вечер','Ночь'][data.light])
        sound.fx('switch')
      },'denBtn dayDial')
      const audio=button(dock,null,'Звук',el=>{
        $('sound').click()
        el.textContent=$('sound').getAttribute('aria-pressed')==='true'?'🔊':'🔇'
      })
      audio.textContent=$('sound').getAttribute('aria-pressed')==='true'?'🔊':'🔇'
      button(dock,'diary','Истории, секреты и проказы',()=>handbook(1),'denBtn journal')
      sky()
      life.begin()
    }
  }
  // The missing mouse leaves a trail from room to room.
  function quest(){
    data.trail??=[]
    if(data.trail.includes(data.room)){
      const left=rooms.findIndex((_,i)=>!data.trail.includes(i))
      world.querySelectorAll('.roomNav button')[left+1]?.classList.add('clueRoom')
      return
    }
    const hide=button(scene,'mouse','Поймай мышку во всех комнатах',el=>{
      el.disabled=true
      sound.fx('rush');sound.voice('trill')
      el.style.zIndex=7
      fly(el,56,60,650,26)
      data.trail.push(data.room)
      if(data.trail.length===4){
        data.trail=[]
        earn(8);say('Все четыре мышки!');sound.narrate(42)
      }else{
        save()
        say('🐭  '+data.trail.length+' / 4')
        const left=rooms.findIndex((_,i)=>!data.trail.includes(i))
        world.querySelectorAll('.roomNav button')[left+1]?.classList.add('clueRoom')
        sound.narrate(43)
      }
      later(()=>el.remove(),720)
    },'mouseGuest')
    at(hide,[33,63,38,61][data.room],[12,17,14,9][data.room])
  }
  function placed(v,i){
    const el=button(scene,v.key,items.find(it=>it[0]===v.key)?.[1],()=>{},'myThing')
    el.dataset.life=v.key;el.cargo=v
    at(el,v.x,v.y)
    el.style.width='min('+v.w+'%, '+v.w*1.35+'cqh)'
    if(!editing)return
    el.onpointerdown=e=>{el.setPointerCapture(e.pointerId);el.style.zIndex=8}
    el.onpointermove=e=>{
      if(!el.hasPointerCapture(e.pointerId))return
      const r=scene.getBoundingClientRect()
      v.x=clampTo((e.clientX-r.left)*100/r.width,v.w/2,100-v.w/2)
      v.y=clampTo((e.clientY-r.top)*100/r.height,15,82)
      at(el,v.x,v.y)
    }
    el.onlostpointercapture=()=>{el.style.zIndex='';save()}
    const remove=button(scene,null,'Убрать в кладовку',()=>{active.decor.splice(i,1);save();draw()},'removeThing')
    remove.textContent='×';el.append(remove)
    remove.onpointerdown=e=>e.stopPropagation()
  }
  function closePanel(){
    if(panel)sound.reset()
    panel?.remove();panel=null
    scene.inert=dock.inert=false
    world.querySelector('.roomNav').inert=false
  }
  function overlay(title){
    life?.interrupt()
    closePanel()
    panel=inside(world,'section','shopPanel')
    scene.inert=dock.inert=true
    world.querySelector('.roomNav').inert=true
    const header=inside(panel,'header','')
    inside(header,'strong','').textContent=title
    const wallet=inside(header,'span','wallet')
    pic(wallet,'gold');inside(wallet,'span','').textContent=data.fish
    button(header,null,'Закрыть',closePanel,'denBtn closePanel').textContent='×'
    return panel
  }
  function addDecor(key,type){
    const [x,y]=freeFloorSpot(active)
    active.decor.push({key,x,y,w:type?14:23})
  }
  function inventory(){
    const list=inside(overlay('Кладовка'),'div','wares')
    for(const [key,name,,type] of items){
      if(type&&type!=='toy'||!data.owns.includes(key))continue
      button(list,key,name,()=>{
        if(active.decor.length>=16){say('Убери одну вещь');return}
        addDecor(key,type)
        save();closePanel();draw()
      },'product')
    }
    const add=button(list,null,'В магазин',shop,'product')
    add.textContent='＋'
  }
  function shop(){
    const box=overlay('Лавка котов')
    const fitting=inside(box,'div','fitting')
    for(const name of ['mashka','silly']){
      const catBtn=button(fitting,name,names[name],()=>{focus=name;shop();sound.voice('trill',name)},'modelCat')
      catBtn.classList.toggle('chosen',name===focus);dress(catBtn,name)
    }
    const list=inside(box,'div','wares')
    for(const [key,name,price,type] of items){
      const own=data.owns.includes(key)
      const equipped=data[focus][type]===key
      const el=button(list,key,name,()=>{
        if(!own){
          if(data.fish<price){say('За игры дают рыбок!');sound.fx('oops');return}
          data.fish-=price
          if(type!=='food')data.owns.push(key)
          sound.fx('clink')
        }
        if(type==='food'){
          save();editing=false;closePanel();draw()
          const snack=pic(scene,key,'snack')
          at(snack,50,45);fly(snack,parseFloat(actors[focus].style.left),68,640)
          later(()=>{
            if(!snack.isConnected)return
            snack.remove();sound.fx('crunch');instant(focus,0);confetti(actors[focus],'💗')
          },650)
        }else if(['hat','eyes','suit'].includes(type)){
          data[focus][type]=equipped?null:key
          save();draw()
          const top=list.scrollTop
          shop();panel.querySelector('.wares').scrollTop=top
          if(!equipped)sound.voice('trill',focus)
        }else{
          if(active.decor.length<16){
            addDecor(key,type)
            editing=true;save();closePanel();draw();say('Тяни вещь лапкой')
          }else{save();say('Вещь в кладовке');shop()}
        }
      },'product')
      el.dataset.item=key
      const tag=inside(el,'span','cost')
      if(own)tag.textContent=equipped?'✓':type==='toy'||!type?'＋':'♡'
      else{pic(tag,'gold');inside(tag,'span','').textContent=price}
      if(equipped)el.classList.add('chosen')
    }
  }
  function surprise(el){
    const type=data.gifts++%4
    save();sound.fx('pop')
    el.disabled=true
    if(type===0||type===3){
      const free=items.filter(([key,,,type])=>type==='toy'&&!data.owns.includes(key))
      const gift=type===3&&free.length?choose(free)[0]:'gold'
      if(gift==='gold'){earn(3);say('+3 🐟');sound.narrate(42)}
      else{data.owns.push(gift);save();say('Новая игрушка в кладовке!')}
      el.firstChild.src=propURL(gift);bounce(el)
    }else if(type===1){
      el.firstChild.src=art(other,1);bounce(el);sound.narrate(44)
      instant(other,1);bounce(actors[other])
    }else{
      sound.narrate(48)
      let count=3;el.disabled=false
      el.onclick=()=>{
        el.style.scale=.8+count*.1;el.firstChild.style.filter='hue-rotate('+count*74+'deg)'
        sound.fx('pop');bounce(el)
        if(!--count){el.disabled=true;el.firstChild.src=propURL('gold');earn(5);later(()=>{if(el.isConnected)draw()},1550)}
      }
      return
    }
    later(()=>{el.firstChild.src=propURL('f8');el.disabled=false},3700)
  }
  return {open,banner,hint,duringGame,earn,fromRoom:false}
})()
