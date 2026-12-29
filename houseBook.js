// Each recipe lists the objects to bring together, the resulting prop and its action.
const discoveries=[
 ['box robot','car','ride','Коробкоход'],
 ['tub fan','fluff','shower','Снежная ванна'],
 ['wool robot','wool','wrap','Клубкопылесос'],
 ['bag silly','ghost','boo','Шуршащий монстр'],
 ['f14 fan','t4','shower','Перьевая метель'],
 ['lamp mirror','torchDot','twins','Два зайчика'],
 ['box f14 f14','castle','build','Подушечный замок'],
 ['f14 mashka silly','f14','squish','Теснота'],
 ['box balloon','rocket','launch','Полетели!'],
 ['couch ship','ship','ride','Диван на волнах'],
 ['wool sock','sweater','hat','Бабушкин свитер'],
 ['sock sock','slipper','hat','Тапочек на ухо'],
 ['hamper robot','hamper','ride','Гонка с бельём'],
 ['hamper fan','sock','shower','Носковый ураган'],
 ['hamper wool','wool','wrap','Запутанная стирка'],
 ['hat bird','bird','hat','Живая шляпа'],
 ['hat mouse','mouse','twins','Фокус с мышками'],
 ['hat flower','flower','shower','Букет из цилиндра'],
 ['hat crown','crown','hat','Ваше Мурчество'],
 ['sweater balloon','balloon','launch','Летучий рукав'],
 ['jar lamp','torchDot','shower','Банка светлячков'],
 ['jar cookie','cookie','build','Печеньковая башня'],
 ['oven fish','cake','build','Рыбный торт'],
 ['fridge cucumber','cucumber','boo','Зелёный сюрприз'],
 ['cookie cookie','cookie','squish','Одно на двоих'],
 ['tub ship','ship','ride','Морская качка'],
 ['tub roll','soapBall','shower','Банная вечеринка'],
 ['brush mirror','glasses','hat','Профессор усов'],
 ['roll robot','roll','wrap','Бумажная дорожка'],
 ['tree balloon','balloon','shower','Дерево шариков'],
 ['tree leaf','leaf','shower','Листопад'],
 ['puddle lamp','star','twins','Отражённые звёзды'],
 ['puddle vase','flower','build','Волшебный росток'],
 ['palette paw','paw','shower','Фейерверк следов'],
 ['palette clay','mashka','build','Пластилиновая Машка'],
 ['chest ghost','ghost','boo','Бабайка в сундуке'],
 ['chest mirror','gold','shower','Золотой дождь'],
 ['bounceMat t2','t2','twins','Двойной отскок'],
 ['pool fan','t2','shower','Ливень из мячей'],
 ['rocket planet','planet','launch','Привет с Луны'],
 ['couch f6','castle','build','Тайный штаб'],
 ['bed lamp','ghost','boo','Страшилка на ночь']
].map(([keys,result,act,title])=>({keys:keys.split(' '),result,act,title}))
const mishaps=[
 ['Шарики!','balloon'],['Тыгыдык','paw'],['Муха','flyBug'],['Бумажная буря','roll'],
 ['Огурец!','cucumber'],['Печенье растёт','cookie'],['Наводнение','soapBall'],
 ['Секрет под диваном','sock'],['Привидение','ghost'],['Доставка','box']
]
// Location, target, repeats, gesture, recipient. The child can resume a story at any scene.
const houseStories=[
 ['Кто съел торт?','cake',[
  [1,'fluff',4],[0,'paw',6],[0,'cake',1,'hide'],[2,'mashka',3,'chase'],[6,'silly',3,'chase'],[3,'fluff',8,'wash'],[1,'cake',2,'give','mashka']]],
 ['Пропавший тапочек','slipper',[
  [2,'paw',5],[4,'sock',5,'chase'],[6,'slipper',1,'hide'],[9,'silly',4,'chase'],[0,'slipper',2,'give','mashka']]],
 ['Шорох на чердаке','ghost',[
  [2,'torchDot',5,'chase'],[9,'paw',6],[9,'ghost',3,'hide'],[9,'mouse',4,'chase'],[0,'f14',2,'give','silly']]],
 ['Машкин день рождения','cake',[
  [5,'flower',5],[7,'t0',4,'give','box'],[1,'cookie',5,'give','oven'],[10,'balloon',6,'chase'],[0,'cake',1,'give','mashka'],[0,'f8',3,'hide']]],
 ['Любимая мышка','mouse',[
  [0,'wool',4],[4,'mouse',2,'hide'],[5,'paw',5],[8,'leaf',6,'chase'],[8,'mouse',4,'chase'],[2,'mouse',1,'give','silly']]],
 ['Пушистый Новый год','tree',[
  [9,'chest',2,'hide'],[7,'t0',4,'give','tree'],[0,'balloon',5,'give','tree'],[0,'star',1,'give','tree'],[11,'fluff',7,'chase'],[0,'f8',3,'give','tree']]]
]
function makeHandbook({data,save,open,rooms,button,pic,overlay,closePanel,earn,play}){
 const tabs=['Комнаты','Истории','Секреты','Проказы']
 data.chapters??={}
 function book(page,delivery){
   if(page===4){maze();return}
   const panel=overlay(delivery?'Куда отнести?':tabs[page]+(page===2?' '+data.found.length+'/'+discoveries.length:''))
   panel.classList.add('handbook')
   const nav=inside(panel,'div','bookTabs')
   if(delivery){
     nav.classList.add('parcelRoute')
     pic(nav,delivery.key);inside(nav,'span','').textContent='→';pic(nav,'mapHouse')
   }else ['mapHouse','diary','star','balloon'].forEach((key,i)=>{
     const tab=button(nav,key,tabs[i],()=>book(i),'bookTab')
     inside(tab,'span','').textContent=tabs[i]
     tab.classList.toggle('chosen',page===i)
   })
   const list=inside(panel,'div','bookGrid page'+page)
   function tile(i,label,key,fn,won=false){
     const card=button(list,null,label,fn,'bookTile')
     card.dataset.entry=i
     card.style.setProperty('--paper',['#80dfcc','#ffb8ac','#a3ccff','#dbc0ff','#ffe38a'][i%5])
     pic(card,key,'tileHero')
     inside(card,'strong','').textContent=label
     if(won)pic(card,'star','wonStar')
     return card
   }
   const trail=toyTrail(data)
   if(page===0)rooms.forEach(([name,key,items],i)=>{
     const card=tile(i,name,key,()=>{if(delivery){delivery.send(i);return}data.room=i;save();open()},data.room===i)
     pic(card,items[1][0],'leftToy');pic(card,items[2][0],'rightToy')
     if(trail?.room===i)pic(card,'paw','mapTrack')
   })
   if(page===1)houseStories.forEach(([name,key,steps],i)=>{
     const card=tile(i,name,key,()=>story(i),data.finished.includes(i))
     pic(card,i%2?'silly':'mashka','leftToy')
     if(data.chapters[i]!=null)inside(card,'b','stepTag').textContent=(data.chapters[i]+1)+' / '+steps.length
   })
   if(page===2)discoveries.forEach(({keys,result,title},i)=>{
     const got=data.found.includes(i)
     const card=tile(i,got?title:'?',result,()=>{closePanel();play().mix(i)},got)
     if(!got)card.classList.add('unseen')
     const guide=inside(card,'span','recipe')
     keys.forEach((key,k)=>{if(k)inside(guide,'b','').textContent='+';pic(guide,key)})
   })
   if(page===3){
     const card=tile('trail',trail?'По следам!':'Кто стащил?',trail?.item.key||'wool',()=>{closePanel();play().pursuit()})
     pic(card,'mashka','leftToy');pic(card,'silly','rightToy')
     pic(card,'paw','mapTrack')
     mishaps.forEach(([name,key],i)=>tile(i,name,key,()=>{closePanel();play().event(i)}))
   }
 }
 function story(id){
   const [label,cover,steps]=houseStories[id]
   let step=data.chapters[id]||0
   const panel=overlay(label)
   panel.classList.add('storyBook')
   const stage=inside(panel,'div','storyBoard')
   const cue=51+2*(id+2)
   sound.narrate(cue+Number(id===3||id===4))
   function scene(){
     data.chapters[id]=step;save()
     stage.replaceChildren()
     const [room,key,count,action='find',to]=steps[step]
     stage.dataset.action=action
     stage.style.setProperty('--paper',wings[room-4]?.[4]||['#ffce99','#95dfda','#dbc8ff','#8bd2ef'][room])
     stage.dataset.story=id
     stage.dataset.location=room
     const guide=inside(stage,'div','stepGuide')
     pic(guide,rooms[room][1])
     inside(guide,'b','').textContent=(step+1)+' / '+steps.length
     pic(guide,key)
     if(to){inside(guide,'b','').textContent='→';pic(guide,to)}
     const meter=inside(guide,'span','')
     const field=inside(stage,'div','storyField')
     const place=(parent,k,x,y,cls)=>{const a=pic(parent,k,cls);at(a,x,y);return a}
     rooms[room][2].forEach(([k],i)=>place(field,k,[50,17,83][i],[33,27,27][i],'setProp'))
     const bothNames=['mashka','silly']
     const cats=bothNames.map((k,i)=>place(field,k,i?76:24,72,'storyCat'))
     if(action==='chase'&&['mashka','silly'].includes(key))cats[Number(key==='silly')].hidden=true
     let left=count,locked=false
     function score(el){
       if(locked||!el.isConnected)return
       sound.fx(left>1?'pop':'win');sound.voice('trill',left%2?'silly':'mashka')
       const cat=cats[left%2]
       if(motion)cat.animate({rotate:['0deg','12deg','-7deg','0deg'],scale:[1,1.14,1]},410)
       left--
       meter.textContent=(count-left)+' / '+count
       if(!left){
         locked=true
         for(let i=0;i<9;i++)place(field,'star',rand(5,95),rand(8,89),'storySpark')
         later(()=>{if(stage.isConnected){if(++step<steps.length)scene();else finish()}},840)
       }
     }
     meter.textContent='0 / '+count
     function target(k,x,y,fn,cls=''){
       const el=button(field,k,label,()=>fn(el),'storyTarget '+cls)
       at(el,x,y);return el
     }
     if(action==='hide'){
       const slots=[[13,26],[38,23],[63,26],[87,26],[30,71],[68,71]]
       let turns=0
       const uncover=()=>{
         field.querySelectorAll('.hiding').forEach(el=>el.remove())
         const win=Math.floor(rand(0,6))
         slots.forEach(([x,y],j)=>{
           const box=target(choose(['box','f6','hamper','f14','chest']),x,y,el=>{
             if(locked||turns>0)return
             if(j!==win){el.disabled=true;el.style.opacity=.32;sound.fx('knock');return}
             el.firstChild.src=propURL(key);score(el);turns++
             if(left)later(()=>{if(field.isConnected){turns=0;uncover()}},570)
           },'hiding')
           if(j===win)pic(box,key,'peek')
         })
       };uncover()
     }else if(action==='give'){
       const goal=place(field,to,72,48,'recipient')
       cats.forEach((c,i)=>{
         if(to===bothNames[i])c.hidden=true
         c.style.width='min(24cqw,35cqh)';at(c,i?45:16,82)
       })
       const el=target(key,20,55,()=>{},'parcel')
       el.onpointerdown=e=>{if(locked)return;el.setPointerCapture(e.pointerId)}
       el.onpointermove=e=>{
         if(!el.hasPointerCapture(e.pointerId))return
         const r=field.getBoundingClientRect()
         at(el,clampTo((e.clientX-r.left)*100/r.width,6,94),clampTo((e.clientY-r.top)*100/r.height,8,90))
       }
       el.onpointerup=e=>{
         const r=goal.getBoundingClientRect()
         if(!locked&&el.hasPointerCapture(e.pointerId)&&e.clientX>=r.left-14&&e.clientX<=r.right+14&&e.clientY>r.top-14&&e.clientY<r.bottom+14){
           score(el);place(field,key,rand(61,82),key==='star'?16:rand(34,66),'decoration')
         }
         if(left)at(el,20,rand(32,74));else el.remove()
       }
       el.onpointercancel=()=>at(el,20,55)
     }else if(action==='chase'){
       const next=()=>{if(!field.isConnected)return
         target(key,rand(14,86),rand(20,80),el=>{score(el);el.remove();if(left)later(next,220)},'runner')}
       next()
     }else{
       const wash=action==='wash'
       if(wash)cats.forEach(c=>{c.style.width='min(44%,77cqh)';c.style.top='53%'})
       const slots=shuffled([[13,22],[38,18],[62,21],[85,26],[16,68],[39,78],[65,72],[88,67],[50,45],[28,47],[75,46],[9,44]])
       const collect=el=>{score(el);el.remove()}
       for(let j=0;j<(wash?count:12);j++){
         const [x,y]=wash?[24+(j%2)*52+(j%4>1?6:-6),j<4?39:62]:slots[j]
         const right=j<count
         target(right?key:choose(['leaf','star','t2','sock','cheese','t0','t4'].filter(k=>k!==key)),x,y,el=>{
           if(right)collect(el)
           else{el.style.opacity=.24;el.disabled=true;sound.fx('knock')}
         },wash?'foamSpot':'')
       }
       if(wash)field.onpointermove=e=>{
         const dot=document.elementFromPoint(e.clientX,e.clientY)?.closest('.foamSpot')
         if(e.buttons&&dot&&field.contains(dot))collect(dot)
       }
     }
   }
   function finish(){
     delete data.chapters[id]
     if(!data.finished.includes(id)){data.finished.push(id);earn(8)}
     save();sound.narrate(cue+Number(id!==3&&id!==4))
     stage.replaceChildren();stage.dataset.action='done'
     const end=inside(stage,'div','storyEnd')
     for(const k of ['mashka',cover,'silly'])pic(end,k)
     button(end,'diary','Истории',()=>book(1))
   }
   scene()
 }
 // Three little mazes. Each board is a spanning tree, so the fish is always reachable.
 function maze(){
   const panel=overlay('Лабиринт')
   panel.classList.add('storyBook')
   const game=inside(panel,'div','mazeGame')
   let round=0
   function build(){
     game.replaceChildren()
     const wide=game.clientWidth>game.clientHeight
     const w=wide?6+round:4+round,h=wide?4:6+round
     const tiles=[],seen=new Set(),stack=[0],paths=Array.from({length:w*h},()=>[])
     const field=inside(game,'div','mazeTileMap')
     field.style.gridTemplateColumns='repeat('+w+',1fr)'
     field.style.gridTemplateRows='repeat('+h+',1fr)'
     const steps=[[1,'right','left'],[-1,'left','right'],[w,'bottom','top'],[-w,'top','bottom']]
     let pos=0,won=false
     const canGo=(i,d)=>i+d>=0&&i+d<w*h&&(d!==1||i%w<w-1)&&(d!==-1||i%w!==0)
     for(let i=0;i<w*h;i++){
       const tile=inside(field,'button','labCell')
       tile.dataset.cell=i
       tile.ariaLabel='Лапка '+(i+1)
       tile.onclick=()=>walk(i);tile.onpointerdown=()=>walk(i)
       tiles.push(tile)
     }
     seen.add(0)
     while(stack.length){
       const i=stack.at(-1),options=steps.filter(([d])=>canGo(i,d)&&!seen.has(i+d))
       if(!options.length){stack.pop();continue}
       const [d,edge,back]=choose(options),j=i+d
       seen.add(j);stack.push(j);paths[i].push(j);paths[j].push(i)
       tiles[i].style.setProperty('border-'+edge+'-color','transparent')
       tiles[j].style.setProperty('border-'+back+'-color','transparent')
     }
     const cat=pic(tiles[0],round===1?'silly':'mashka','mazeKitty')
     pic(tiles.at(-1),'fish','mazeFish')
     for(let i=0;i<3;i++)pic(field.parentNode,i<=round?'star':'paw','roundGem gem'+i)
     function walk(i){
       if(won||i===pos||!paths[pos].includes(i))return
       tiles[pos].classList.add('visited');pos=i;tiles[pos].append(cat);sound.fx('step')
       if(pos===tiles.length-1){
         won=true;sound.fx('win');sound.voice('trill')
         field.querySelector('.mazeFish').remove()
         later(()=>{if(!game.isConnected)return
           if(++round<3)build()
           else{closePanel();earn(6);play().event(0)}
         },930)
       }
     }
     field.onpointermove=e=>{
       const cell=document.elementFromPoint(e.clientX,e.clientY)?.closest('.labCell')
       if(e.buttons&&cell&&field.contains(cell))walk(+cell.dataset.cell)
     }
   }
   build()
 }

 return book
}
