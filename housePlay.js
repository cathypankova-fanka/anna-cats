function housePlay({scene,actors,selected,active,data,save,earn,period,instant,pic,confetti,point,pos,
  animate,after,extra,prop,bits,bob,shake,arc,dash,face,paw,wear,ride,chase,hide,bubbles,catchable,
  clear,interrupt,schedule,show,partner}){
 let pointer,hold,last,recipe,lastEvent=-1,lastTalk=-9000
 const turn={mashka:0,silly:0}
 const loose=[],eyes=new Map()
 const a=actors
 const both=['mashka','silly']
 function speak(index,first=0,reply=true){
   const id=51+index*2
   lastTalk=performance.now()
   sound.narrate(id+first,reply?()=>{if(active())sound.narrate(id+1-first)}:null)
 }
 function reset(){
   pointer?.copy?.classList.remove('lifted')
   pointer=null;recipe=null
   clearTimeout(hold)
   scene.querySelectorAll('.sniff,.eager,.stretchy,.spooked').forEach(el=>el.classList.remove('sniff','eager','stretchy','spooked'))
   scene.querySelectorAll('.loose').forEach(el=>el.classList.remove('dropHere'))
   for(const name of both)if(a[name]?.firstChild?.dataset.looking){
     a[name].firstChild.removeAttribute('data-looking')
     instant(name)
   }
 }
 function perform(key,name,other,x,y,el){
   const self=a[name],friend=a[other],u=clampTo(x,18,82)
   const jump=()=>{sound.fx('jump');dash(name,u,47,660,17,23)}
   const spray=k=>{sound.fx('pop');bits(k,u,35,12);face(other,1,'!')}
   switch(key){
     case 'hamper':ride(name,other,key,x,y);break
     case 'hanger':case 'sock':
       for(let j=0;j<6;j++)after(j*280,()=>{
         const s=prop('sock',j*15+13,24,10,'frontProp')
         s.style.filter='hue-rotate('+60*j+'deg)'
         arc(s,j%2?25:73,64,960,9,335);sound.fx('rustle')
         catchable(s,'pop',()=>face(name,0,'♥'))
       })
       after(1970,()=>{wear(other,'sock');paw(name,75)})
       break
     case 'perch':case 'bird':case 'leaf':case 'puddle':
       if(key==='puddle'){
         for(let j=0;j<4;j++)after(620*j,()=>{
           dash(j%2?other:name,u,54,470,16,24)
           after(460,()=>{bits('drop',u,56);sound.fx('splash');dash(j%2?other:name,j%2?77:23,73,520,8)})
         })
       }else{
         const toy=prop(key==='leaf'?'leaf':'bird',u,26,13)
         ;[20,78,43].forEach((v,j)=>after(j*840,()=>{
           if(!toy.isConnected)return
           arc(toy,v,38,800,17,key==='leaf'?300:0)
           dash(j%2?other:name,v,50,830,16);sound.fx('jump')
         }))
         catchable(toy,'spark',()=>{wear(name,key==='leaf'?'leaf':'bird');face(other,1,'?')})
       }
       break
     case 'closet':case 'hat':
       for(let i=0;i<5;i++)after(i*490,()=>{
         const who=i%2?other:name
         a[who].querySelector('.tryHat')?.remove()
         wear(who,choose(['hat','crown','sock','t0','jar','flower']),'tryHat')
         face(who,i%2,'✨');sound.fx('switch')
       })
       break
     case 'sweater':case 'bag':case 'ghost':
       jump()
       after(720,()=>{
         wear(name,key,'costume')
         dash(other,x>50?18:82,68,550,33);sound.fx('rustle');sound.voice('oops',other)
         arc(self,50,68,880,14,22);after(1050,()=>face(other,1,'!?'))
       })
       break
     case 'palette':case 'vase':case 'clay':
       jump()
       after(730,()=>{
         spray('paw')
         if(key==='clay'){
           const cat=prop(name,50,48,23,'frontProp')
           cat.style.filter='hue-rotate(110deg)';animate(cat,{scale:['1 .12','.6 1.24','1 1']},1250)
         }else{
           let stamps=0
           const stamp=(v,w)=>{
             if(++stamps>65)return
             const mark=prop('paw',v,w,9,'frontProp')
             mark.style.filter='hue-rotate('+stamps*49+'deg)';bob(mark);sound.fx('squish')
           }
           const canvas=extra(inside(scene,'div','paintArea'))
           canvas.onpointermove=canvas.onpointerdown=e=>{if(e.buttons)stamp(...point(e))}
           for(let j=0;j<8;j++)after(j*150,()=>stamp(12+11*j,57+9*Math.sin(j)))
         }
       })
       break
     case 'tree':
       dash(name,50,27,800,10,19)
       after(840,()=>{shake(el);spray('leaf');paw(name,15)})
       after(1630,()=>{dash(name,26,70,970,7);wear(other,'leaf');sound.fx('slip')})
       break
     case 'chest':jump();after(680,()=>{spray('gold');wear(name,'crown');wear(other,'hat');sound.fx('win')});break
     case 'bounceMat':case 'pool':
       for(let j=0;j<5;j++)after(j*520,()=>{
         dash(j%2?other:name,j%2?60:40,41,510,rand(14,32),19)
         bob(el);sound.fx('bounce')
         if(key==='pool')bits('t2',50,40)
       })
       break
     case 'slideToy':
       both.forEach((who,i)=>after(i*790,()=>{
         dash(who,20,22,510,9,18)
         after(520,()=>{arc(a[who],67,73,880,0,350);sound.fx('slide')})
         after(1410,()=>{face(who,i,'!');dash(who,i?28:82,67,520,7)})
       }))
       break
     case 'rocket':case 'planet':case 'ship':
       if(key==='ship'){ride(name,other,'ship',x,y);break}
       both.forEach((who,i)=>{
         dash(who,i?69:31,37,980,15,20)
         after(990,()=>{arc(a[who],i?31:69,55,1750,23,i?360:-360);bits('star',i?65:35,28)})
       })
       if(key==='rocket')animate(el,{transform:['translateY(0)','translateY(18%)','translateY(-165%)','translateY(0)']},3100)
       sound.fx('rush');break
     case 'tower':
       dash(other,50,72,540,4,27);dash(name,50,72-Math.min(1.24,scene.clientWidth/scene.clientHeight)*26,670,24,23)
       after(710,()=>{face(other,1,'?!');face(name,0,'✨');sound.fx('bounce')})
       after(1800,()=>{arc(self,22,67,790,10,-315);face(other,0,'♥')})
       break
     case 'dizzy':
       animate(self,{transform:['rotate(0)','rotate(650deg)','rotate(745deg)','rotate(345deg)','rotate(360deg)']},1700)
       after(1490,()=>{bits('star',...pos(self));face(name,1,'?!');sound.narrate(68)})
       break
     case 'pounce':
       both.forEach((who,i)=>{
         a[who].classList.add('eager')
         animate(a[who],{rotate:['0deg','-5deg','5deg','-5deg','5deg','0deg']},600)
         after(610,()=>dash(who,clampTo(x+(i?12:-12),14,86),clampTo(y,24,78),560,14,24))
       })
       after(1160,()=>{sound.fx('jump');bits('paw',x,y);face(other,1,'!')})
       break
     case 'hug':
       dash(name,41,61,650,6);dash(other,59,61,680,6)
       after(730,()=>{face(name,0,'💗');face(other,0,'💗');sound.voice('purr',name);paw(other,41);paw(name,59)})
       break
     case 'snack':
       for(let j=0;j<3;j++)after(j*760,()=>{
         const food=prop(['fish','cheese','cookie'][j],50,40,13,'frontProp')
         arc(food,self.home[0],68,580,13,340)
         after(590,()=>{food.remove();sound.fx('crunch');face(name,0,'♥')})
       })
       break
     case 'prank':
       if(name==='mashka'){
         const k=turn[name]++%4
         if(k===0){
           const vase=prop('vase',49,37,16)
           prop('bridge',50,46,36);dash(name,33,36,510,18,19)
           after(740,()=>{paw(name,50);arc(vase,74,78,760,9,460);sound.fx('slide')})
           after(1520,()=>{bits('flower',74,74);sound.fx('knock');face(other,1,'!')})
         }else if(k===1){
           dash(other,46,41,750,13);dash(name,74,70,830,8)
           after(870,()=>{face(name,0,'♥');face(other,1,'?');speak(9)})
         }else if(k===2){
           instant(name,0);self.classList.add('sleeping','acting');speak(8,0,false)
           after(1390,()=>{paw(other,26);confetti(self,'💤')})
         }else{wear(name,choose(['hamper','jar','sock','t7']));speak(12)}
       }else{
         const k=turn[name]++%4
         if(!k){const tail=prop('tail1',60,65,21);shake(tail);dash(name,80,40,670,28);after(790,()=>{face(name,1,'?!');sound.narrate(60)})}
         if(k===1){dash(name,84,29,730,18,23);after(760,()=>{arc(self,84,73,1450,0,160);sound.fx('slip')})}
         if(k===2){dash(name,51,60,650,24,23);after(690,()=>{wear(name,'box','costume');animate(self,{rotate:['0deg','15deg','-15deg','15deg','0deg']},1530);speak(1,1)})}
         if(k===3){for(let j=0;j<4;j++)after(j*640,()=>{dash(other,22,67,470,15);after(220,()=>dash(name,74,69,550,23))})
           after(2920,()=>{face(name,1,'!');wear(name,'f14')})}
       }
       break
   }
 }
 function dialogue(key,auto){
   if(performance.now()-lastTalk<8500||auto&&Math.random()<.54)return
   if(['bed','f6','bag'].includes(key))speak(1,1)
   else if(['vase','robot','roll','oven','chest'].includes(key))speak(choose([0,13]))
   else if(['wool','mouse','t2','bounceMat','slideToy','rocket'].includes(key))speak(choose([11,14]))
   else if(['hat','closet','castle','f10'].includes(key))speak(12)
   else if(['ghost','jar','planet'].includes(key))speak(15)
 }
 function automatic(n,who){
   if(n%7===5){event(choose(mishaps.map((_,i)=>i).filter(i=>i!==lastEvent)));return true}
   if(n%7===3){
     show('prank',null,Math.floor(n/7)%2?'silly':'mashka',[50,50],true)
     return true
   }
   if(n%7!==1)return false
   const [key,icon]=choose([['snack','fish'],['nap','f14'],['t2','t2'],['hug','paw'],['tub','soapBall'],['prank','ghost']])
   const wish=extra(inside(scene,'button','catWish need'))
   wish.ariaLabel=names[who];pic(wish,icon);at(wish,who==='mashka'?29:71,52)
   const answer=()=>show(key,null,who,[50,43],true)
   wish.onclick=()=>{answer();after(510,()=>{confetti(a[who],'💞');sound.voice('purr',who)})}
   after(4200,answer)
   return true
 }
 function finish(ms=4200){
   after(ms,clear);schedule(ms+1500)
 }
 function event(i){
   interrupt();lastEvent=i;scene.dataset.act='event'+i
   const key=mishaps[i][1]
   if(i===1||i===2||i===4||i===8)speak(15)
   else if(i===9)speak(1,1)
   else speak(choose([0,13]))
   const mess=key
   const big=prop(key,50,i===7?48:38,i===5?22:29,'frontProp')
   if(i===5)animate(big,{scale:[.2,2.4,2.6,.6]},2790)
   if(i===4){at(big,38,73);a.silly.classList.add('spooked');dash('silly',74,48,930,39);sound.fx('jump')}
   if(i===8)wear('mashka','ghost','costume')
   if(i===9){dash('mashka',46,44,600,22,19);dash('silly',54,49,670,24,18);bob(big)}
   if(i===6||i===0)for(let k=0;k<19;k++)after(k*90,()=>{
     const foam=prop(key,rand(5,95),94,rand(11,23))
     arc(foam,rand(9,91),rand(5,72),1650,2);catchable(foam,'pop')
   })
   if(i===3)for(let j=0;j<6;j++)after(j*310,()=>{
     const band=extra(inside(scene,'span','paperCoil unroll'));band.style.top=pct(11+j*13)
     band.style.rotate=(j%2?14:-14)+'deg';animate(band,{scale:['0 1','1 1']},340);sound.fx('paper')
   })
   if(i===7){const sofa=prop('couch',50,41,35);arc(sofa,50,25,810,6);bits('sock',50,59,13)}
   if(i!==9&&i!==4)for(let j=0;j<4;j++)after(j*670,()=>{
     const x=j%2?22:78
     if(i===2)arc(big,x,32,590,12)
     dash('mashka',x,i===2?47:65,590,i===1?2:16,25)
     dash('silly',100-x,75,640,i===8?29:9,25);sound.fx(i===1?'run':'bounce')
     if(i===1)scene.querySelectorAll('.roomObject').forEach(shake)
   })
   after(2800,()=>{
     big.remove()
     scene.querySelectorAll('.unroll,.costume,.playProp').forEach(el=>el.remove())
     const goals=shuffled([[13,27],[39,31],[63,18],[86,42],[15,66],[41,76],[63,61],[84,83]])
     let remaining=goals.length
     const bin=extra(inside(scene,'div','collectHint'))
     pic(bin,'hamper');const meter=inside(bin,'span','');meter.textContent='0 / 8'
     for(const [x,y] of goals){
       const obj=prop(mess,x,y,13,'mess')
       catchable(obj,i===0||i===6?'pop':'squish',()=>{
         meter.textContent=(9-remaining)+' / 8'
         if(!--remaining){
           bin.remove();sound.fx('win');earn(2);face('mashka',0,'♥');face('silly',0,'♥')
           finish(1040)
         }
       })
     }
   })
   finish(27000)
 }
 function combine(i){
   interrupt()
   const {result:k,act}=discoveries[i]
   scene.dataset.act='discovery'+i
   if(!data.found.includes(i)){data.found.push(i);earn(3)}
   sound.fx('win');bits('star',50,40)
   const obj=prop(k,50,45,26,'frontProp')
   if(act==='ride'){obj.remove();ride(selected(),partner(selected()),k,50,44)}
   if(act==='shower')for(let j=0;j<24;j++)after(j*105,()=>{
     const piece=prop(k,rand(6,94),10,rand(8,15))
     if(k==='paw')piece.style.filter='hue-rotate('+j*43+'deg)'
     arc(piece,rand(10,90),rand(50,88),1080,6,365);catchable(piece,'pop')
     if(j%6===0)dash(both[j%4?1:0],j%4?68:32,65,620,19)
   })
   if(act==='wrap'){
     for(let j=0;j<7;j++)after(j*330,()=>{
       const band=extra(inside(scene,'div',k==='roll'?'paperCoil unroll':'yarnLoop'))
       band.style.top=pct(32+j*8);if(k!=='roll')band.style.left='50%'
       band.style.rotate=(j%2?13:-13)+'deg';animate(band,{scale:['0 1','1 1']},310)
       sound.fx('rustle');shake(a[both[j%2]])
     })
   }
   if(act==='twins'){
     const twin=prop(k,50,45,15,'frontProp')
     for(let j=0;j<4;j++)after(j*760,()=>{
       const x=j%2?18:82
       arc(obj,x,56,710,29,270);arc(twin,100-x,69,730,26,330)
       dash('mashka',x,63,760,8,23);dash('silly',100-x,76,760,10,23)
       sound.fx('bounce')
     })
   }
   if(act==='squish'){
     at(obj,50,76)
     dash('mashka',45,57,750,14,24);dash('silly',55,58,810,19,23)
     after(840,()=>{shake(a.mashka);shake(a.silly);speak(9)})
     after(2100,()=>dash('silly',81,70,630,23))
   }
   if(act==='boo'){
     animate(obj,{scale:[0,1.8,1,1.4]},1800)
     both.forEach((who,j)=>{a[who].classList.add('spooked');dash(who,j?85:15,56,900,35,23)})
     speak(15)
   }
   if(act==='build'){
     animate(obj,{scale:[0,.4,1.65,1.42]},1700)
     for(let j=0;j<3;j++)after(j*420,()=>{sound.fx('knock');bits('star',50,55-j*9)})
     after(1520,()=>{wear(selected(),'crown');paw(partner(selected()),50)})
   }
   if(act==='hat'){obj.remove();wear(selected(),k);speak(12);face(selected(),0,'♥');face(partner(selected()),1,'?')}
   if(act==='launch'){arc(obj,50,10,2700,5,360);both.forEach((who,j)=>dash(who,j?70:30,34,1700,16,24));speak(11)}
   finish(4400)
 }
 function mix(i){
   interrupt();clearTimeout(hold)
   recipe=i
   const keys=discoveries[i].keys
   const tray=extra(inside(scene,'div','combineTray'))
   const nest=inside(tray,'div','mixBowl')
   pic(nest,'star')
   const exit=inside(tray,'button','quitMix');exit.textContent='×';exit.onclick=interrupt
   let left=keys.length
   keys.forEach((key,j)=>{
     const item=inside(tray,'button','mixBit')
     pic(item,key);item.style.left=pct(keys.length===2?(j?81:19):[15,50,85][j])
     item.style.top=pct(keys.length===3&&j===1?73:34)
     function join(){
       if(!item.isConnected||item.disabled)return
       sound.fx('clink');item.disabled=true;item.style.left='50%';item.style.top='34%'
       item.style.scale=.53;item.style.opacity=.6
       if(!--left)after(280,()=>combine(i))
     }
     const origin=[item.style.left,item.style.top]
     let start
     item.onpointerdown=e=>{
       if(!item.disabled){item.setPointerCapture(e.pointerId);start=e}
     }
     item.onpointermove=e=>{
       if(!item.hasPointerCapture(e.pointerId))return
       const r=tray.getBoundingClientRect()
       at(item,clampTo((e.clientX-r.left)*100/r.width,6,94),clampTo((e.clientY-r.top)*100/r.height,8,90))
     }
     item.onpointercancel=()=>{[item.style.left,item.style.top]=origin}
     item.onpointerup=e=>{
       if(!item.hasPointerCapture(e.pointerId))return
       const r=nest.getBoundingClientRect()
       const tap=Math.hypot(start.clientX-e.clientX,start.clientY-e.clientY)<14
       if(tap||Math.hypot(e.clientX-r.left-r.width/2,e.clientY-r.top-r.height/2)<r.width*.83)join()
       else{item.onpointercancel();bob(nest)}
     }
     item.onclick=e=>{if(!e.detail)join()}
   })
 }
 function keyOf(el){return el.dataset.life||el.dataset.catName}
 function attach(item){
   let suppress=false
   const tap=item.onclick
   item.onclick=e=>{if(suppress&&e.detail){suppress=false;return}tap(e)}
   item.onpointerdown=e=>{
     if(!e.isPrimary||!active())return
     suppress=false
     pointer={item,x:e.clientX,y:e.clientY,t:e.timeStamp}
     item.setPointerCapture(e.pointerId)
   }
   item.onpointermove=e=>{
     if(pointer?.item!==item||!item.hasPointerCapture(e.pointerId))return
     if(!suppress&&Math.hypot(e.clientX-pointer.x,e.clientY-pointer.y)<10)return
     if(!suppress){
       suppress=true
       const old=pointer
       interrupt();pointer=old
       if(item.classList.contains('loose'))pointer.copy=item
       else{
         const copy=inside(scene,'button','loose')
         const k=keyOf(item);copy.dataset.life=k;pic(copy,k)
         copy.ariaLabel=item.ariaLabel
         copy.onclick=()=>show(k,copy,selected())
         attach(copy);loose.push(copy)
         if(loose.length>9)loose.shift().remove()
         pointer.copy=copy
       }
       pointer.copy.classList.add('lifted')
       sound.fx('jump')
     }
     const [x,y]=point(e);at(pointer.copy,x,y)
     pointer.vx=(e.clientX-pointer.x)/Math.max(1,e.timeStamp-pointer.t)
     pointer.vy=(e.clientY-pointer.y)/Math.max(1,e.timeStamp-pointer.t)
     pointer.x=e.clientX;pointer.y=e.clientY;pointer.t=e.timeStamp
   }
   item.onpointerup=e=>{
     if(pointer?.item!==item)return
     const {copy,vx,vy,t}=pointer;pointer=null
     if(!copy)return
     const hits=document.elementsFromPoint(e.clientX,e.clientY)
     if(hits.some(n=>n.closest('.giftBox'))){copy.remove();sound.fx('pop');return}
     const target=hits.map(n=>n.closest('.roomObject,.myThing,.loose,.houseCat')).find(n=>n&&n!==copy&&n!==item)
     copy.classList.remove('lifted')
     if(target){
       const pair=[keyOf(item),keyOf(target)].sort().join(' ')
       let id=discoveries.findIndex(d=>d.keys.slice().sort().join(' ')===pair)
       // The little house also serves as a cardboard box in free play.
       if(pair==='f6 robot')id=0
       if(pair==='f14 f6'||pair==='f14 mashka'||pair==='f14 silly'){
         copy.remove()
         mix(pair==='f14 f6'?6:7)
         return
       }
       if(id>=0){copy.remove();if(target.matches('.loose'))target.remove();combine(id);return}
       if(target.dataset.catName){copy.remove();show(keyOf(item),item,target.dataset.catName);return}
     }
     const [x,y]=target?pos(target):point(e)
     const force=!target&&e.timeStamp-t<105
     const u=clampTo(x+(force?vx*19:0),10,90),v=clampTo(y+(target?-10:force?vy*12:0),10,89)
     arc(copy,u,v,520,force?16:4,force?350:0);sound.fx('bounce')
     if(motion)copy.animate({scale:['1','1','1.24 .76','1']},650)
   }
   item.onpointercancel=()=>{pointer?.copy?.classList.remove('lifted');pointer=null}
 }
 function look(e){
   if(e.buttons&&last&&Math.hypot(e.clientX-last.x,e.clientY-last.y)>10)clearTimeout(hold)
   if(!active()||!motion||scene.dataset.act||recipe!=null)return
   const [x,y]=point(e)
   for(const name of both){
     const el=a[name]
     if(el.matches('.acting,.sleeping,.walking'))continue
     const dx=Math.round(clampTo((x-el.home[0])/18,-1,1))*5,dy=Math.round(clampTo((y-63)/22,-1,1))*4
     const k=name+dx+','+dy
     if(!eyes.has(k))eyes.set(k,puppet(Number(name==='silly'),'sit',2,dx,dy))
     if(el.firstChild.getAttribute('src')!==eyes.get(k))el.firstChild.src=eyes.get(k)
     el.firstChild.dataset.looking=1
   }
 }
 function begin(){
   for(const obj of scene.querySelectorAll('.myThing,.roomObject'))attach(obj)
   scene.onpointermove=look
   scene.onpointerdown=e=>{
     if(!e.isPrimary||!active())return
     look(e)
     if(e.target!==scene&&!e.target.closest('.woodFloor,.carpet'))return
     last={x:e.clientX,y:e.clientY,at:e.timeStamp,xy:point(e)}
     hold=setTimeout(()=>{if(active()&&last){last.fired=true;show('pounce',null,selected(),last.xy)}},720)
   }
   scene.onpointercancel=()=>{clearTimeout(hold);last=null}
   scene.onpointerup=e=>{
     clearTimeout(hold)
     if(!last)return
     if(Math.hypot(e.clientX-last.x,e.clientY-last.y)>70&&e.timeStamp-last.at<530){
       last.fired=true;show('pounce',null,selected(),point(e))
     }
     if(last.fired){
       const stop=ev=>{ev.stopImmediatePropagation();scene.removeEventListener('click',stop,true)}
       scene.addEventListener('click',stop,true)
       setTimeout(()=>scene.removeEventListener('click',stop,true),350)
     }
     last=null
   }
   const windowEl=scene.querySelector('.skyWindow')
   for(const side of ['left','right'])inside(windowEl,'span','drape '+side)
   const sky=inside(windowEl,'span','weather')
   function change(){
     sky.replaceChildren()
     sky.dataset.kind=period()===3?'fireflies':choose(['rain','snow','sun'])
     for(let i=0;i<14;i++){
       const dot=inside(sky,'i','')
       dot.style.left=pct(rand(0,100));dot.style.animationDelay=-rand(0,4)+'s'
     }
   }
   change()
   windowEl.addEventListener('click',change)
   scene.parentNode.querySelector('.dayDial').addEventListener('click',change)
   if(data.room>=4){
     const decor=inside(scene,'div','surround')
     const k=['sock','flower','t0','paw','leaf','star','balloon','planet'][data.room-4]
     for(let i=0;i<7;i++)pic(decor,k)
   }
 }
 return {perform,automatic,dialogue,reset,event,mix,begin,busy:()=>!!pointer||recipe!=null}
}
