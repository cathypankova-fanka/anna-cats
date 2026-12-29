// A hidden toy stays in its destination room's loose list, with its hiding place.
// There is only one trail at a time. The backpack and purchased decor are private.
function toyTrail(data){
  for(const [room,state] of data.rooms.entries()){
    const item=state.loose?.find(toy=>toy.hideout)
    if(item)return {room,item}
  }
}

function catThieves({scene,actors,rooms,data,save,open,carry,earn,pic,active,extra,after,
  schedule,interrupt,clear,animate,prop,pos,arc,bob,shake,face,paw,wear,dash,bits,partner,instant,
  confetti,catchable,speak}){
  const choices=['t2','wool','mouse','sock','t0','flower','balloon','star','f14','fish','crown','hat','t7','slipper']
  const surprises=['sock','t2','mouse','wool','balloon','flower']
  const home=scene.parentNode
  const map=home.querySelector('.allRooms')
  let hidden,clue,spot,source,held
  function reset(){
    delete scene.dataset.thief
    source?.classList.remove('borrowed')
    source=null
    held=null
    scene.classList.remove('inPursuit','tuckingAway')
    spot?.classList.remove('sniffHere')
  }
  function forget(){
    clue?.remove();clue=null
    if(spot){
      spot.querySelector('.toyPeek')?.remove()
      spot.classList.remove('hasStash','sniffHere')
      spot.ariaLabel=spot.title
      delete spot.uncover
      spot=null
    }
    home.querySelectorAll('.scentMark').forEach(el=>el.remove())
    hidden=null
  }
  function finish(ms){
    after(ms,clear)
    schedule(ms+1400)
  }
  function prints(x,y,u,v){
    for(let i=1;i<=6;i++)after(i*85,()=>{
      const k=i/7,mark=prop('paw',x+(u-x)*k,y+(v-y)*k+(i%2?2:-2),6,'trailPrint')
      mark.style.rotate=(Math.atan2(v-y,u-x)*180/Math.PI+90)+'deg'
      animate(mark,{opacity:[0,1,1,0]},1700)
      after(1700,()=>mark.remove())
    })
  }
  function mount(){
    forget()
    hidden=toyTrail(data)
    if(!hidden)return
    const {room,item}=hidden
    const nav=home.querySelector('[data-destination="'+room+'"]')
    for(const button of [map,nav])if(button)pic(button,'paw','scentMark')
    if(room===data.room){
      spot=scene.querySelectorAll('.roomObject')[item.hideout.slot]
      const peek=inside(spot,'span','toyPeek')
      pic(peek,item.key)
      spot.classList.add('hasStash')
      spot.ariaLabel='Найти игрушку. '+spot.title
      spot.uncover=recover
      return
    }
    clue=inside(scene,'button','followTrail')
    clue.ariaLabel='Искать игрушку. '+rooms[room][0]
    pic(clue,item.key,'missingToy')
    pic(clue,'paw','scentPaw')
    inside(clue,'span','').textContent='➜'
    pic(clue,rooms[room][1],'trailRoom')
    clue.onclick=follow
  }
  function follow(){
    if(!active()||!hidden)return
    if(hidden.room===data.room){hint();return}
    data.room=hidden.room
    save();open();sound.fx('run')
  }
  function mouth(who,key,onCatch){
    held?.remove()
    held=extra(pic(actors[who],key,'stolenToy'))
    if(onCatch)catchable(held,'pop',onCatch)
    return held
  }
  function letGo(){held?.remove();held=null}
  function hint(){
    if(!active()||!spot)return
    carry.dismiss();interrupt()
    scene.dataset.act='sniff'
    const [x,y]=pos(spot)
    const seeker=partner(hidden.item.hideout.thief)
    face(seeker,1,'?')
    prints(...actors[seeker].home,x,y)
    after(650,()=>{spot.classList.add('sniffHere');shake(spot);sound.fx('rustle')})
    finish(2450)
  }

  // On first entering the destination, the culprit runs in and stuffs the prize away.
  function arrive(){
    if(!spot||!hidden.item.hideout.arriving)return
    const {item}=hidden
    const {thief}=item.hideout,friend=partner(thief)
    item.hideout.arriving=false;save()
    scene.dataset.act='tuck'
    scene.classList.add('tuckingAway')
    const [x,y]=pos(spot)
    const side=x>50?-12:112
    at(actors[thief],side,67)
    dash(thief,clampTo(x,18,82),y+9,930,13,22)
    mouth(thief,item.key,recover)
    prints(side,67,x,y+12)
    after(960,()=>{
      letGo();paw(thief,x);bob(spot);sound.fx('rustle')
      scene.classList.remove('tuckingAway')
      face(friend,1,'?')
    })
    after(1350,()=>{
      dash(thief,...actors[thief].home,770,17)
      shake(spot);sound.voice('trill',thief)
    })
    after(2170,()=>{face(thief,0,'🤫');confetti(actors[friend],'❓')})
    finish(3250)
  }
  function recover(){
    if(!active()||!spot||!hidden)return
    const {item}=hidden,thief=item.hideout.thief
    const friend=partner(thief),[x,y]=pos(spot)
    carry.dismiss();interrupt();forget()
    const toy=carry.unhide(item)
    if(!toy)return
    scene.dataset.act='recovered'
    earn(2)
    sound.fx('win');bits('star',x,y,9)
    face(thief,1,'?!');face(friend,0,'♥')
    const [u,v]=pos(toy)
    at(toy,x,y)
    arc(toy,u,v,720,20,360)
    after(750,()=>{
      paw(friend,u);bob(toy);sound.voice('purr',friend)
      const reward=extra(inside(scene,'div','newSecret trailReward'))
      pic(reward,friend);pic(reward,item.key);pic(reward,thief)
      after(1410,()=>reward.remove())
    })
    after(1150,()=>{wear(thief,choose(['sock','flower','t0']));face(thief,0,'💗')})
    finish(2850)
  }

  // A second cat proudly fetches the wrong thing. Only the cats' own props
  // can travel off-screen, and the original hiding place stays put.
  function decoy(){
    if(!hidden||data.broughtDecoy||data.rooms[data.room].loose.length>=16)return
    for(const key of shuffled(surprises.filter(k=>k!==hidden.item.key))){
      const from=data.rooms.findIndex(r=>r.loose?.some(v=>v.houseToy&&v.key===key))
      if(from===data.room)continue
      if(from>=0)return {key,from,spare:data.rooms[from].loose.find(v=>v.houseToy&&v.key===key)}
      const shelf=roomFinds.findIndex((keys,i)=>i!==data.room&&keys.includes(key))
      if(shelf>=0)return {key,from:shelf}
    }
  }
  function doorway(room,x){
    const door=extra(inside(scene,'div','escapeDoor'))
    at(door,x,55);pic(door,rooms[room][1])
    animate(door,{scale:['.1','1.1','1']},420)
    return door
  }
  function run(){
    if(!active())return
    carry.dismiss();interrupt()
    const turn=data.raidTurn||0
    const thief=turn%2?'silly':'mashka',owner=partner(thief)
    const variant=turn%3
    const eligible=[...scene.querySelectorAll('.loose')].filter(el=>choices.includes(el.cargo.key))
    const destinations=data.rooms.flatMap((r,i)=>i!==data.room&&(r.loose?.length||0)<16?[i]:[])
    // If a hunt is in progress, play tug-of-war instead of moving the goal.
    const leaving=!hidden&&destinations.length>0
    const dest=leaving?choose(destinations):null
    // Prefer a new loose toy from this room. The cats have a small rotating
    // set of their own for empty rooms, with at most one spare per kind.
    const local=eligible.filter(el=>!el.cargo.houseToy&&el.cargo.key!==data.lastTaken)
    const pool=surprises.filter(k=>k!==data.lastTaken)
    const index=(data.toyIndex||0)%surprises.length
    const next=surprises[index]===data.lastTaken?choose(pool):surprises[index]
    if(leaving)source=local.length?choose(local):eligible.find(el=>el.cargo.houseToy&&el.cargo.key===next)
    const spare=leaving&&!source?data.rooms.flatMap(r=>r.loose||[]).find(v=>v.houseToy&&v.key===next):null
    const wrong=decoy()
    const key=source?.cargo.key||(leaving?next:wrong?.key||choose(pool))
    const [x,y]=source?pos(source):[50,55]
    const side=actors[owner].home[0],other=100-side
    const exit=side>50?92:8
    data.raidTurn=turn+1;save()
    scene.dataset.act=leaving?'steal':'tug'
    scene.dataset.thief=thief
    scene.classList.add('inPursuit')
    source?.classList.add('borrowed')
    const toy=prop(key,wrong?exit:x,wrong?55:y,14,'frontProp')
    const intercept=()=>{
      if(!active())return
      interrupt()
      scene.dataset.act='intercept'
      face(thief,1,'?!');face(owner,0,'♥');sound.voice('oops',thief)
      const hat=wear(thief,key)
      animate(hat,{rotate:['-23deg','25deg','-10deg','0deg']},810)
      after(590,()=>{paw(owner,other);bits('star',other,55);sound.fx('bounce')})
      finish(2100)
    }
    if(wrong){
      const door=doorway(wrong.from,exit)
      at(actors[owner],exit,56)
      after(810,()=>door.remove())
    }
    catchable(toy,'pop',intercept)
    sound.fx('rustle')
    dash(owner,side,61,570,8,26)
    arc(toy,side,60,650,13,270)
    after(670,()=>{
      toy.remove();mouth(owner,key,intercept)
      face(owner,0,'♥');sound.voice('trill',owner)
      if(thief==='mashka'){
        instant(thief,0)
        actors[thief].classList.add('acting','sleeping')
        confetti(actors[thief],'💤')
      }else{
        shake(actors[thief]);confetti(actors[thief],'!')
      }
    })
    after(1250,()=>{
      dash(thief,side>50?55:45,62,570,14,23)
      sound.fx('jump')
    })
    after(1840,()=>{
      paw(thief,side);letGo()
      const loot=prop(key,side,61,15,'frontProp')
      catchable(loot,'pop',intercept)
      arc(loot,side>50?55:45,61,460,12,320)
      face(owner,1,'?!');sound.fx('pop')
      if(turn%2===0)speak(14)
      else sound.voice('oops',owner)
      after(470,()=>{loot.remove();mouth(thief,key,intercept)})
    })
    after(2380,()=>{
      dash(thief,other,50,680,12,24)
      dash(owner,50,74,650,3,26)
      prints(side,66,other,55);sound.fx('run')
    })
    after(3100,()=>{
      if(variant===0){
        wear(owner,'f14');bits('t4',50,60,9);sound.fx('rustle')
        shake(actors[owner])
      }else if(variant===1){
        const peel=prop('sock',50,83,14)
        arc(peel,other,77,870,6,-340)
        arc(actors[owner],side,74,900,8,350);sound.fx('slip')
      }else{
        wear(owner,'ghost','costume');bits('fluff',50,62)
        paw(owner,other);sound.fx('squish')
      }
      face(thief,0,'!')
    })
    if(!leaving){
      after(3960,()=>{
        letGo()
        const tossed=prop(key,other,55,17,'frontProp')
        arc(tossed,50,47,720,27,540);catchable(tossed,'pop',intercept)
        dash('mashka',37,56,670,16,24);dash('silly',63,56,690,16,24)
        after(740,()=>{
          paw('mashka',63);paw('silly',37);bits('star',50,45)
          face('mashka',1,'!');face('silly',1,'!')
          sound.fx('bounce');shake(tossed)
        })
      })
      if(wrong)after(5150,()=>{
        const dropped=carry.bringDecoy(key,wrong.from,wrong.spare)
        if(!dropped)return
        scene.querySelectorAll('.frontProp.catchMe').forEach(el=>el.remove())
        const [u,v]=pos(dropped)
        at(dropped,50,47);arc(dropped,u,v,560,12,270)
        confetti(actors[owner],'?');sound.fx('squish')
      })
      after(5350,()=>{dash(thief,...actors[thief].home,530);dash(owner,...actors[owner].home,540)})
      finish(6100)
      return
    }
    after(3870,()=>{
      doorway(dest,exit)
      dash(thief,exit,57,970,9,20)
      prints(other,54,exit,55);sound.fx('rush')
      after(430,()=>dash(owner,exit>50?72:28,72,710,10,26))
    })
    after(4880,()=>{
      // Commit only at the door. Touching a cat, changing rooms or closing the
      // app earlier cancels the scene and leaves every toy where it was.
      letGo()
      const slot=Math.floor(rand(0,3))
      const moved=carry.stash(source,spare,key,dest,{thief,slot,arriving:true})
      if(!moved){interrupt();return}
      source=null
      mount()
      actors[thief].classList.add('vanished')
      face(owner,1,'?');sound.fx('knock');bob(clue)
      scene.dataset.act='escaped'
    })
    after(5590,()=>{
      actors[thief].classList.remove('vanished')
      dash(thief,...actors[thief].home,790,18)
      dash(owner,...actors[owner].home,730,6)
      sound.voice('trill',thief)
    })
    finish(6580)
  }
  function automatic(n){
    if((n===1&&!hidden)||n%7===4){run();return true}
    return false
  }
  function begin(){mount();arrive()}
  function play(){if(hidden)follow();else run()}
  function dispose(){reset();forget()}
  return {automatic,begin,reset,dispose,play}
}
