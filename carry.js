// The big fixtures keep their game buttons. Toys on the floor, purchased items
// and items in the backpack each have exactly one owner in the saved house.
Object.assign(propInk,{
 travelPack:'<path d="M37 24V14Q37 3 49 4Q63 3 63 14V24" fill="none" stroke-width="7"/><rect x="4" y="46" width="92" height="41" rx="10" fill="#ffaf35"/><rect x="13" y="14" width="74" height="81" rx="21" fill="#259f9e"/><path d="M14 47V35Q16 14 35 14H65Q87 16 87 36V47Q49 63 14 47Z" fill="#70ead4"/><rect x="24" y="60" width="52" height="27" rx="9" fill="#ffbf3b"/><path d="M24 69H76M63 70V78" fill="none"/><g fill="#fff5c8" stroke-width="2.6"><path d="M38 43Q51 23 62 43Q66 54 51 49Q34 54 38 43Z"/><circle cx="34" cy="33" r="4"/><circle cx="44" cy="26" r="4"/><circle cx="56" cy="26" r="4"/><circle cx="66" cy="33" r="4"/></g>'
})
const roomFinds=[
 ['box','f14'],['cookie','cucumber'],['f14','mirror'],['fan','mirror'],
 ['sock','fan'],['flower','fish'],['crown','bag'],['paw','balloon'],
 ['flower','mouse'],['mouse','box'],['t2','balloon'],['fish','star']
]
const toyLabels={box:'Коробка',f14:'Подушка',cookie:'Печенье',cucumber:'Огурец',mirror:'Зеркало',
 fan:'Вентилятор',flower:'Цветок',fish:'Рыбка',crown:'Корона',paw:'Лапка',balloon:'Шарик',
 mouse:'Мышка',t2:'Мячик',star:'Звезда'}
const toyName=key=>toyLabels[key]||objectNames[key]||'Игрушка'

function freeFloorSpot(dest){
   const items=[...dest.decor,...(dest.loose||[])].filter(v=>!v.hideout&&Number.isFinite(v.x))
   const places=[[50,60],[10,87],[90,87],[38,86],[63,86],[10,54],[90,54],[35,18],[62,21]]
   return places.find(([x,y])=>items.every(v=>Math.hypot(v.x-x,v.y-y)>14))||[rand(25,75),rand(55,88)]
 }

function houseCarry({scene,data,save,open,say,handbook,active,pic,point,selected,show,interrupt,combine,arc,bob,shake}){
 const home=scene.parentNode,room=data.rooms[data.room]
 const pack=data.pack??=[]
 const floor=room.loose??=[]
 const packBtn=inside(home.querySelector('.roomDock'),'button','denBtn backpack')
 packBtn.ariaLabel='Рюкзак и находки'
 pic(packBtn,'travelPack')
 const badge=inside(packBtn,'span','packCount')
 const tray=inside(scene,'div','carryTray')
 const slots=inside(tray,'div','packSlots')
 const shelf=inside(tray,'div','findShelf')
 let drag,partial
 const keyOf=el=>el.dataset.catName||el.dataset.life
 const isCat=el=>!!el.dataset.catName
 const source=el=>el.cargo?.key||keyOf(el)
 function expand(yes){
   tray.hidden=!yes
   packBtn.setAttribute('aria-expanded',String(yes))
 }
 function drawPack(){
   slots.replaceChildren()
   badge.hidden=!pack.length;badge.textContent=pack.length
   for(let i=0;i<4;i++){
     if(pack[i])makeToy(slots,pack[i],'packedToy',pack)
     else pic(slots,'paw','emptyPocket')
   }
 }
 function begin(){
   packBtn.parentNode.append(packBtn)
   for(const el of scene.querySelectorAll('.myThing,.roomObject')){
     if(el.cargo)el.ownerList=room.decor
     bind(el)
   }
   for(const item of floor)if(!item.hideout)makeToy(scene,item,'loose',floor)
   for(const key of roomFinds[data.room])makeToy(shelf,{key},'shelfToy')
   drawPack();expand(false)
   packBtn.onclick=()=>{
     if(!active()||drag)return
     interrupt();expand(tray.hidden);sound.fx('rustle')
   }
 }
 function makeToy(parent,item,cls,list){
   const el=inside(parent,'button',cls)
   el.ariaLabel=toyName(item.key);el.dataset.life=item.key
   pic(el,item.key)
   el.cargo=item;el.ownerList=list
   if(list===floor||list===room.decor)at(el,item.x,item.y)
   if(list===room.decor)el.style.width='min('+item.w+'%, '+item.w*1.35+'cqh)'
   el.onclick=()=>{
     if(parent===slots)place(el)
     else if(parent===shelf)store(el)
     else show(item.key,el,selected())
   }
   bind(el)
   return el
 }
 // Do not change the save until a drop has a valid destination.
 function detach(el){
   if(!el.ownerList)return
   const i=el.ownerList.indexOf(el.cargo)
   if(i>=0)el.ownerList.splice(i,1)
   el.remove()
 }
 function itemFor(el){return el.ownerList?el.cargo:{key:source(el)}}
 function store(el){
   if(el.ownerList===pack)return
   if(pack.length>=4){
     expand(true);shake(slots);sound.fx('knock');say('Рюкзак полон! Достань игрушку')
     return
   }
   const item=itemFor(el)
   delete item.houseToy
   forget();detach(el);pack.push(item);drawPack();save()
   expand(true);bob(packBtn);sound.fx('clink')
 }
 function deposit(el,dest,xy){
   const item=itemFor(el)
   const list=item.w?dest.decor:(dest.loose??=[])
   if(list!==el.ownerList&&list.length>=16){
     sound.fx('knock');shake(packBtn);say('В комнате тесно! Освободи место');return
   }
   delete item.houseToy
   forget();detach(el)
   const [x,y]=xy||freeFloorSpot(dest)
   item.x=clampTo(x,10,90);item.y=clampTo(y,12,89)
   list.push(item)
   return item
 }
 function place(el,xy,from){
   const item=deposit(el,room,xy)
   if(!item)return
   drawPack();expand(false);save()
   const toy=makeToy(scene,item,item.w?'myThing':'loose',item.w?room.decor:floor)
   if(from){at(toy,...from);arc(toy,item.x,item.y,440,9,330)}
   else bob(toy)
   sound.fx('bounce')
 }
 function travel(el,index){
   const send=i=>{
     const delivery=deposit(el,data.rooms[i])
     if(!delivery)return false
     data.room=i;save();open(delivery);sound.fx('slide')
     return true
   }
   if(index==='map')handbook(0,{key:source(el),send})
   else send(Number(index))
 }

 // Match by multiset, including two socks, two cookies or two pillows.
 function match(keys){
   const signature=keys.slice().sort().join(' ')
   const result=discoveries.findIndex(d=>d.keys.slice().sort().join(' ')===signature)
   if(result>=0)return result
   if(keys.includes('f6'))return match(keys.map(k=>k==='f6'?'box':k))
   return -1
 }
 function forget(){
   partial?.badge.remove()
   partial?.target.classList.remove('waitingToy')
   partial=null
 }
 function pendingPair(keys){
   const pair=keys.map(k=>k==='f6'?'box':k)
   return discoveries.some(d=>{
     if(d.keys.length!==3)return false
     const left=d.keys.slice()
     for(const k of pair){
       const index=left.indexOf(k)
       if(index<0)return false
       left.splice(index,1)
     }
     return true
   })
 }
 function attempt(el,target){
   if(!target||target===el)return false
   const k=source(el),t=keyOf(target)
   let answer=-1
   if(partial&&(partial.target===target||partial.target===el)){
     const third=partial.target===el?target:el
     if(!third.ownerList||third.cargo!==partial.first)
       answer=match([...partial.keys,source(third)])
   }
   if(answer<0)answer=match([k,t])
   if(answer>=0){
     forget();expand(false);combine(answer)
     return true
   }
   if(!pendingPair([k,t])||(isCat(el)&&isCat(target)))return false
   interrupt();forget();expand(false)
   const chip=inside(target,'span','almostThere')
   pic(chip,k);inside(chip,'span','').textContent='+'
   target.classList.add('waitingToy')
   partial={target,keys:[k,t],first:el.cargo,badge:chip}
   bob(chip);sound.fx('clink')
   return true
 }
 function catDrop(el,e){
   const target=under(e,el)
   if(!target||!target.matches('.roomObject,.loose,.myThing,.houseCat'))return false
   return attempt(el,target)
 }
 function under(e,el){
   for(const n of document.elementsFromPoint(e.clientX,e.clientY)){
     if(!home.contains(n))continue
     const hit=n.closest('[data-destination],.backpack,.packSlots,.giftBox,.roomObject,.myThing,.loose,.houseCat')
     if(hit&&hit!==el)return hit
   }
 }
 function reset(){
   if(!drag)return
   drag.ghost?.remove()
   drag.target?.classList.remove('carryFocus')
   drag.el.classList.remove('inTransit')
   home.classList.remove('hauling')
   tray.classList.remove('folded')
   drag=null
 }
 function bind(el){
   const click=el.onclick
   let moved=false
   el.onclick=e=>{
     if(moved&&e.detail)return
     if(!active())return
     if(el.uncover){el.uncover();return}
     if(partial?.target===el)forget()
     click(e)
   }
   el.onpointerdown=e=>{
     if(!e.isPrimary||!active()||drag)return
     moved=false
     el.setPointerCapture(e.pointerId)
     drag={el,id:e.pointerId,x:e.clientX,y:e.clientY,t:e.timeStamp}
   }
   el.onpointermove=e=>{
     if(drag?.id!==e.pointerId||drag.el!==el)return
     if(!moved&&Math.hypot(e.clientX-drag.x,e.clientY-drag.y)<9)return
     if(!moved){
       moved=true
       const start=drag
       interrupt();drag=start
       drag.ghost=pic(home,source(el),'haulGhost')
       el.classList.add('inTransit')
       home.classList.add('hauling')
       if(tray.contains(el))tray.classList.add('folded')
       sound.fx('jump')
     }
     const r=home.getBoundingClientRect()
     drag.ghost.style.left=(e.clientX-r.left)+'px'
     drag.ghost.style.top=(e.clientY-r.top)+'px'
     const next=under(e,el)
     if(drag.target!==next){
       drag.target?.classList.remove('carryFocus')
       next?.classList.add('carryFocus')
       drag.target=next
     }
     const dt=Math.max(1,e.timeStamp-drag.t)
     drag.vx=(e.clientX-drag.x)/dt;drag.vy=(e.clientY-drag.y)/dt
     drag.x=e.clientX;drag.y=e.clientY;drag.t=e.timeStamp
   }
   el.onpointerup=e=>{
     if(drag?.id!==e.pointerId||drag.el!==el)return
     const {vx,vy,t}=drag
     const hit=moved&&under(e,el)
     reset()
     if(!moved)return
     if(hit?.dataset.destination!=null){travel(el,hit.dataset.destination);return}
     if(hit?.matches('.backpack,.packSlots')){store(el);return}
     if(hit?.matches('.giftBox')){
       if(el.cargo?.w){store(el);return}
       forget();detach(el);drawPack();save();sound.fx('pop');return
     }
     const r=scene.getBoundingClientRect()
     if(e.clientY<r.top||e.clientY>r.bottom||e.clientX<r.left||e.clientX>r.right)return
     if(attempt(el,hit))return
     if(hit&&isCat(hit)){expand(false);show(source(el),el,keyOf(hit),point(e));return}
     const [x,y]=point(e)
     const toss=!hit&&e.timeStamp-t<80&&Math.hypot(vx,vy)>.8
     const xy=toss?[x+vx*15,y+vy*12]:[x,y-(hit?10:0)]
     place(el,xy,toss?[x,y]:null)
   }
   el.onlostpointercapture=el.onpointercancel=e=>{if(drag?.id===e.pointerId&&drag.el===el)reset()}
 }
 // A prank is a single move between loose lists. The toy is never removed
 // from its source during animation or while the child is carrying it.
 function stash(el,spare,key,index,hideout){
   const dest=data.rooms[index]
   if(!dest||drag||partial||toyTrail(data)||index===data.room)return false
   const list=dest.loose??=[]
   if(list.length>=16)return false
   if(el&&(!el.isConnected||el.ownerList!==floor||!floor.includes(el.cargo)))return false
   const item=el?.cargo||spare||{key,houseToy:true}
   if(el)detach(el)
   if(spare){
     const owner=data.rooms.find(r=>r.loose?.includes(spare))
     if(!owner||!spare.houseToy)return false
     owner.loose.splice(owner.loose.indexOf(spare),1)
   }
   list.push(Object.assign(item,{hideout}))
   data.broughtDecoy=false
   data.lastTaken=key
   if(item.houseToy)data.toyIndex=(data.toyIndex||0)+1
   save()
   return true
 }
 function bringDecoy(key,from,spare){
   if(data.broughtDecoy||floor.length>=16||!toyTrail(data)||drag||partial)return
   if(spare){
     const owner=data.rooms[from].loose
     if(!owner?.includes(spare)||!spare.houseToy||spare.hideout)return
     owner.splice(owner.indexOf(spare),1)
   }
   const [x,y]=freeFloorSpot(room)
   const item=Object.assign(spare||{key,houseToy:true},{x,y})
   floor.push(item);data.broughtDecoy=true
   save()
   return makeToy(scene,item,'loose',floor)
 }
 function unhide(item){
   if(!floor.includes(item)||!item.hideout)return
   const [x,y]=freeFloorSpot(room)
   delete item.hideout
   Object.assign(item,{x,y})
   save()
   return makeToy(scene,item,'loose',floor)
 }
 function dismiss(){forget();expand(false)}
 function dispose(){reset();forget();tray.remove();packBtn.remove()}
 return {begin,reset,dispose,dismiss,stash,bringDecoy,unhide,catDrop,busy:()=>!!drag||!tray.hidden||!!partial}
}
