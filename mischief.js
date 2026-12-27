// Drive the vacuum across a different room on each run.
function ride(){
  adventure(3+level,({field,guide,node,img,animate,drag,fx,win,oops,feel,delay,round})=>{
    node('floorboard',50,53)
    let x=15,y=80,tx=x,ty=y,vx=0,vy=0,time=0,stunned=0,driving=false,hitch=false
    const spots=shuffled([[14,27],[37,25],[62,26],[86,27],[15,53],[38,54],[62,54],[86,51],[37,79],[64,79],[86,79]])
    const things=spots.map(([a,b],i)=>{
      const key=i<6+level?['sock','t2','t5'][(i+round)%3]:i===9?other:choose(['f15','f3','f5'])
      return {a,b,key,item:img(key,a,b,i<6+level?12:17,'bob'),target:i<6+level}
    })
    const orders=shuffled(things.filter(o=>o.target))
    const rider=img(player,x,y,19),bot=img('robot',x,y,22)
    rider.style.marginTop='-3cqh'
    const buddy=things[9]
    const tail=img('tail'+(1-cat),buddy.a,buddy.b,10,'top')
    tail.hidden=true
    function request(){
      const wanted=orders[0].key
      guide('Собери',[wanted])
      for(const o of orders)o.item.classList.toggle('focus',o.key===wanted)
    }
    request()
    drag(field,(a,b)=>{tx=clampTo(a,7,93);ty=clampTo(b,21,86);driving=true})
    animate(dt=>{
      time+=dt;stunned-=dt
      if(driving&&stunned<0){
        vx+=((tx-x)*11-vx*5)*dt;vy+=((ty-y)*11-vy*5)*dt
        if(Math.hypot(vx,vy)>7)sound.fx('motor')
      }
      x=clampTo(x+vx*dt,6,94);y=clampTo(y+vy*dt,21,86)
      if(!hitch&&driving){
        buddy.a+=(x-buddy.a)*dt*.21;buddy.b+=(y-buddy.b)*dt*.21
        at(buddy.item,buddy.a,buddy.b)
      }
      at(bot,x,y+3);at(rider,x,y-6)
      rider.style.rotate=clampTo(vx*.26,-24,24)+'deg'
      if(hitch){
        at(buddy.item,x+7,y-10)
        at(tail,x-6,y+5)
      }
      if(!driving||stunned>0)return
      for(const o of things){
        if(o.gone||!near(x,y,o.a,o.b,10))continue
        if(o===buddy){
          hitch=true;o.gone=true
          buddy.item.classList.add('top')
          sound.voice('trill',other);fx(x,y,'💕');feel(rider)
          delay(1800,()=>{
            tail.hidden=false
            move(tail,{rotate:['70deg','-28deg','75deg','-20deg'],scale:[1,.62,1,.48]},850)
            fx(x,y,'💨','motor');oops(buddy.item)
            delay(860,()=>{tail.hidden=true;fx(x,y,'💗','pop')})
          })
        }else if(o.target&&o.key===orders[0].key){
          o.gone=true;orders.splice(orders.indexOf(o),1)
          move(o.item,{scale:[1.2,.1],rotate:['0deg','350deg']},340)
          delay(340,()=>o.item.remove())
          fx(x,y,'💨','rush');feel(rider);sound.voice('trill')
          if(!orders.length){win(rider);return}
          request()
        }else if(!o.target){
          o.gone=true;stunned=.43;vx*=-.6;vy*=-.6
          fly(o.item,clampTo(o.a+rand(-19,19),7,93),87)
          o.item.classList.add('dim')
          fx(x,y,'💥','crash');oops(rider)
        }
      }
    })
  })
}

function knock(){
  adventure(3+level,({guide,node,img,button,animate,fx,win,oops,feel,delay,round})=>{
    const kitty=img(player,50,24,22)
    node('shelfTop',50,44)
    const toys=shuffled(['vase','t2','f12','f4','t7','cookie']).slice(0,4+level)
    const stuff=toys.map((key,i)=>{
      const x=10+i*80/(toys.length-1)
      return {x,key,el:button(key,x,36,13,()=>push(i))}
    })
    const tub=img('f1',50,83,23)
    const spy=img(other,10,78,16,'bob')
    let time=0,bx=50,falling=null,score=0,pause=false
    function request(){guide('В корзинку  '+score+' / '+toys.length,[stuff.find(o=>!o.done).key])}
    request()
    function push(i){
      if(falling||pause||stuff[i].done)return
      const o=stuff[i]
      fly(kitty,o.x,24,330,6)
      if(o!==stuff.find(a=>!a.done)){oops(kitty);fx(o.x,30,'💫','oops');return}
      falling={o,t:0}
      sound.fx('clink')
      stuff.slice(i+1).forEach(({el},j)=>delay(j*90,()=>{
        move(el,{rotate:['0deg','32deg','-10deg','0deg']},370)
        sound.fx('clink')
      }))
    }
    animate(dt=>{
      time+=dt*(falling ? .29 : 1)
      bx=50+39*Math.sin(time*(.72+level*.17)+round)
      at(tub,bx,83)
      at(spy,92-bx*.85,76)
      if(!falling)return
      const {o}=falling
      falling.t+=dt
      const t=Math.min(1,falling.t/.63)
      at(o.el,o.x,36+43*t*t)
      o.el.style.rotate=t*295+'deg'
      if(t<1)return
      falling=null
      if(Math.abs(bx-o.x)<19-level*2){
        o.done=true;o.el.remove();score++
        fx(bx,73,'💥','crash');feel(kitty);sound.voice('trill')
        if(o.key==='vase'){
          for(let j=0;j<7;j++){
            const chunk=node('shard',bx,77)
            fly(chunk,clampTo(bx+rand(-23,23),4,96),89,610,rand(14,32))
            delay(720,()=>chunk.remove())
          }
        }else if(o.key==='t2'){feel(spy,false);fly(spy,bx,70,630,19)}
        else if(o.key==='f12')sound.fx('knock')
        if(score===toys.length)win(kitty)
        else request()
      }else{
        pause=true;fx(o.x,75,'💨','bounce');oops(spy)
        o.el.style.rotate='';fly(o.el,o.x,36,590,26)
        delay(610,()=>pause=false)
      }
    })
  })
}

function paperTrail(){
  adventure(3+level,({guide,img,node,field,drag,fx,win,feel,delay,round})=>{
    guide('Тяни бумагу к лапке',['paw'])
    const path=pathLayer(field)
    const coords=shuffled([[14,25],[50,24],[85,26],[13,55],[49,53],[86,55],[30,82],[73,82]])
    const route=coords.map(([x,y],i)=>img(i===7?other:'f'+[0,2,4,10,13,6,17][i],x,y,20))
    const roll=img('roll',50,82,17,'top')
    const kitty=img(player,39,76,15,'top')
    const paw=img('paw',0,0,10,'focus top')
    let pts=[[50,82]],i=0,last=[50,82],busy=false
    const targets=[]
    for(let n=0;n<6+level;n++){
      const [x,y]=coords[n]
      const sign=(n+round)%2?1:-1
      targets.push([x-sign*9,y+6],[x+sign*9,y-7])
    }
    targets.push(coords[7])
    at(paw,...targets[0])
    drag(field,(x,y)=>{
      if(busy)return
      x=clampTo(x,4,96);y=clampTo(y,12,91)
      if(!near(x,y,...last,2)){sound.fx('paper');last=[x,y]}
      at(roll,x,y);at(kitty,x>50?x-9:x+9,y-5)
      roll.style.rotate=(x+y)*8+'deg'
      if(near(x,y,...targets[i],11)){
        pts.push(targets[i]);i++
        fx(x,y,'✧','rustle')
        if(i===targets.length){
          busy=true;paw.remove()
          const [a,b]=coords[7]
          for(let j=0;j<4;j++){
            const strip=node('mummy',a,b-3+2*j)
            strip.style.rotate=(j%2?7:-9)+'deg'
          }
          feel(route[7],false);sound.voice('oops',other)
          delay(700,()=>win(kitty,'paper'))
        }else{
          at(paw,...targets[i])
          if(i%3===0){sound.voice('trill');feel(kitty)}
        }
      }
      const line=pts.concat([[x,y]])
      path.innerHTML=linePath(line,'#714366',3.3)+linePath(line,'#fffcf0',2.8)+linePath(line,'#dbbcc7',.36,'1 3')
    })
  })
}

function climb(){
  adventure(3+level,({field,guide,node,img,button,fx,win,oops,delay,animate,round})=>{
    field.classList.add('drapes')
    const kitty=img(player,50,82,21,'top')
    const friend=img(other,84,82,17,'bob')
    let step=0,time=0,paused=false,choice=0
    const count=7+level*2
    const bugs=[0,1,2].map((_,i)=>{
      const el=button('t8',0,0,15,()=>jump(i))
      el.style.filter='hue-rotate('+i*106+'deg)'
      return el
    })
    function request(){
      choice=Math.floor(rand(0,3))
      const cue=guide('Лови  '+step+' / '+count,['t8'])
      cue.lastChild.style.filter=bugs[choice].style.filter
      bugs.forEach((b,i)=>b.classList.toggle('focus',i===choice&&!level))
    }
    request()
    function jump(i){
      if(paused)return
      paused=true
      const a=parseFloat(bugs[i].style.left),b=parseFloat(bugs[i].style.top)
      sound.fx('jump')
      if(i!==choice){
        step=Math.max(0,step-1);oops(kitty)
        fly(kitty,50,82-step*57/count,420,4)
        fx(a,b,'💨','slip')
      }else{
        step++
        fly(kitty,a,82-step*57/count,440)
        bugs[i].hidden=true
        fx(a,b,'✨','bubble')
        field.style.backgroundPositionY=step*6+'px'
        if(step%2===0)sound.voice('trill')
      }
      delay(510,()=>{
        if(step===count){
          fly(friend,53,70);field.classList.add('sag')
          delay(550,()=>win(kitty,'paper'));return
        }
        bugs.forEach(b=>b.hidden=false)
        request();paused=false
      })
    }
    animate(dt=>{
      time+=dt
      bugs.forEach((el,i)=>at(el,18+i*32+Math.sin(time*(1+level*.45)+i+round)*9,67-step*57/count+Math.cos(time*2+i)*4))
    })
  })
}

function garden(){
  adventure(3+level,({guide,node,img,button,fx,win,oops,feel,delay,drag,round})=>{
    const kitty=img(player,19,55,33)
    const pot=img('pot',57,65,41)
    const buddy=img(other,88,31,20)
    const dirt=node('dirt',56,47)
    const paw=img('paw',30,46,13,'top')
    guide('Разрой землю',['paw'])
    let dug=0,last=[0,0],phase=0
    drag(dirt,(x,y)=>{
      if(phase||!near(x,y,56,47,24)||near(x,y,...last,3))return
      last=[x,y];dug++
      at(paw,x,y);fx(x,y,'🟤','scratch')
      dirt.style.scale=1-dug*.037
      if(dug%4===0){
        feel(kitty)
        const trinket=img(choose(['t2','t5','t6','t1','star']),x,y,11,'top')
        fly(trinket,rand(12,89),85,670,32);sound.fx('clink')
        delay(1000,()=>trinket.remove())
      }
      if(dug>=9+level*3){
        phase=1;paw.remove();dirt.remove()
        guide('Поймай червячков',['worm'])
        hunt()
      }
    },()=>last=[0,0])
    let caught=0
    function hunt(){
      const [x,y]=choose([[43,39],[65,40],[82,61],[31,73],[55,26]])
      const worm=button('worm',x,y,17,()=>{
        worm.remove();fx(x,y,'🌱','bounce');feel(buddy,false);sound.voice('trill')
        if(++caught<4+level)delay(420,hunt)
        else plant()
      },'wink top')
      delay(2300-level*250,()=>{
        if(!worm.isConnected)return
        worm.remove();oops(kitty);hunt()
      })
    }
    function plant(){
      guide('Посади и полей',['flower','drop'])
      const bloom=img('flower',18,81,20,'focus')
      drag(bloom,(x,y)=>at(bloom,x,y),(x,y)=>{
        if(!near(x,y,57,51,23)){at(bloom,18,81);oops(kitty);return}
        bloom.onpointerdown=null;bloom.className='bit'
        at(bloom,57,39)
        let water=0
        const rain=button('drop',83,64,15,()=>{
          fx(59,38,'💦','water')
          bloom.style.scale=1+(++water)*.18
          at(bloom,57,39-water*1.6)
          if(water===5){
            rain.remove();feel(buddy);fx(52,24,'🌸')
            win(kitty,'splash')
          }
        },'focus')
      })
    }
  })
}

function tunnels(){
  adventure(3+level,({field,node,img,guide,fx,win,delay,round})=>{
    guide('Поворачивай коробки',['box'])
    const cols=3+level,rows=3
    const grid=node('pipes',50,52)
    grid.style.setProperty('--cols',cols)
    // Each column visits one more row before leaving towards the right.
    const delta=[[0,-1],[1,0],[0,1],[-1,0]]
    let y=round%3
    const track=[]
    for(let x=0;x<cols;x++){
      const end=choose([0,1,2].filter(v=>v!==y))
      for(;;){
        track.push([x,y])
        if(y===end)break
        y+=Math.sign(end-y)
      }
    }
    const idx=([x,y])=>y*cols+x
    const dirs=(p,q)=>delta.findIndex(([a,b])=>p[0]+a===q[0]&&p[1]+b===q[1])
    const links={}
    track.forEach((p,i)=>links[idx(p)]=[i?dirs(p,track[i-1]):3,i===track.length-1?1:dirs(p,track[i+1])])
    const runner=img('run'+cat,7,50,14,'top')
    const house=img('f6',93,50,14)
    const cellPos=([a,b])=>[50+((a+.5)/cols-.5)*100*grid.clientWidth/field.clientWidth,52+((b+.5)/rows-.5)*100*grid.clientHeight/field.clientHeight]
    const gates=()=>{
      if(solved)return
      const [x0,y0]=cellPos([-.5,track[0][1]])
      at(runner,x0-7,y0)
      const [x1,y1]=cellPos([cols-.5,y])
      at(house,x1+7,y1)
    }
    const cells=[]
    let solved=false
    for(let j=0;j<rows*cols;j++){
      const pair=links[j]||[0,choose([1,2])]
      const el=inside(grid,'button','pipe')
      el.ariaLabel='Поверни тоннель '+(j+1)
      const route=pair.map(d=>'M50 50L'+(50+delta[d][0]*54)+' '+(50+delta[d][1]*54)).join('')
      el.innerHTML='<svg viewBox="0 0 100 100" preserveAspectRatio="none"><path fill="#f3ab53" d="M0 0H100V100H0Z"/><path d="'+route+'" stroke="#8e4a35" stroke-width="46" stroke-linecap="round"/><path d="'+route+'" stroke="#ffe199" stroke-width="31" stroke-linecap="round"/></svg>'
      let rot=links[j]&&j%3===0?0:Math.floor(rand(1,4))
      if(j===idx(track[0]))while(pair.some(d=>(d+rot)%4===3))rot++
      const turn=()=>{
        el.firstChild.style.rotate=rot*90+'deg'
        cells[j]={el,ports:pair.map(d=>(d+rot)%4)}
      }
      turn()
      el.onclick=()=>{
        if(solved)return
        rot++;turn();sound.fx('clink');check()
      }
    }
    function check(){
      const route=[]
      cells.forEach(c=>c.el.classList.remove('litPipe','focus'))
      let [x,b]=track[0],entry=3
      while(x>=0&&x<cols&&b>=0&&b<rows&&route.length<cells.length){
        const {el,ports}=cells[idx([x,b])]
        if(!ports.includes(entry)){el.classList.add('focus');return}
        el.classList.add('litPipe')
        route.push([x,b])
        const d=ports.find(v=>v!==entry)
        x+=delta[d][0];b+=delta[d][1];entry=(d+2)%4
      }
      if(x!==cols||b!==y){
        const last=route[route.length-1]
        if(last)cells[idx(last)].el.classList.add('focus')
        return
      }
      solved=true
      sound.voice('trill')
      route.forEach(([a,b],n)=>delay(n*260,()=>{
        fly(runner,...cellPos([a,b]),250,2);sound.fx('step')
      }))
      delay(route.length*260,()=>{
        const [u,v]=cellPos([cols-.5,y])
        fly(runner,u+6,v)
        fx(u,v,'💨','rush')
        delay(530,()=>win(runner))
      })
    }
    gates()
    const resize=new ResizeObserver(()=>{if(!grid.isConnected)resize.disconnect();else gates()})
    resize.observe(grid)
    session.signal.addEventListener('abort',()=>resize.disconnect(),{once:true})
    check()
  })
}

function lava(){
  adventure(3+level,({field,guide,node,img,button,animate,fx,win,oops,delay,round})=>{
    field.classList.add('hot')
    const kitty=img(player,16,76,15,'top')
    const rival=img(other,82,28,13,'top')
    let time=0,current=8,points=0,paused=false,occupied=3
    const platforms=Array.from({length:12},(_,i)=>{
      const x=14+i%4*24,y=25+Math.floor(i/4)*27
      const el=button(choose(['f7','f14','f2','f0']),x,y,18,()=>hop(i))
      return {x,y,el}
    })
    const treat=img('fish',50,50,11,'bob')
    const targetCount=4+level
    let dest
    function request(){
      dest=choose(platforms.map((_,i)=>i).filter(i=>i!==occupied&&distance(i)>=2))
      guide('Прыгай к рыбке  '+points+' / '+targetCount,['fish'])
      update()
    }
    function distance(i){return Math.abs(current%4-i%4)+Math.abs(Math.floor(current/4)-Math.floor(i/4))}
    function update(){
      platforms.forEach(({el},j)=>el.classList.toggle('focus',distance(j)===1&&j!==occupied))
    }
    function hop(i){
      if(paused)return
      if(distance(i)!==1||i===occupied){
        oops(i===occupied?rival:kitty);fx(platforms[i].x,platforms[i].y,'🔥','slip');return
      }
      paused=true
      const old=platforms[current]
      const {x,y}=platforms[i];current=i
      fly(kitty,x,y-6,410,12);sound.fx('jump')
      move(old.el,{transform:['translateY(0)','translateY(5vh)','translateY(0)'],opacity:[1,.34,1]},1200)
      update()
      delay(430,()=>{
        if(current===dest){
          fx(x,y,'💛','crunch');sound.voice('trill')
          if(++points===targetCount){treat.remove();win(kitty);return}
          occupied=choose(platforms.map((_,j)=>j).filter(j=>distance(j)>=2))
          fly(rival,platforms[occupied].x,platforms[occupied].y-6)
          request()
        }
        paused=false
      })
    }
    request()
    animate(dt=>{
      time+=dt
      platforms.forEach((p,i)=>{
        p.y=25+Math.floor(i/4)*27+Math.sin(time*(1+.6*level)+i+round)*(2+level)
        at(p.el,p.x,p.y)
      })
      const t=platforms[dest]
      at(treat,t.x,t.y-7)
      if(!paused)at(kitty,platforms[current].x,platforms[current].y-6)
      if(Math.floor(time*6)!==Math.floor((time-dt)*6)&&motion){
        const b=node('ember',rand(2,98),98)
        delay(1200,()=>b.remove())
      }
    })
  })
}

function flight(){
  adventure(2+level,({field,node,img,button,guide,fx,win,oops,animate,delay})=>{
    field.classList.add('sky')
    for(let i=0;i<5;i++)img('cloud',11+i*20,rand(13,73),rand(16,25),'dim bob')
    const strings=pathLayer(field)
    const kitty=img(player,23,60,19)
    const balls=Array.from({length:5},(_,i)=>{
      const el=img('balloon',23,30,10.5)
      el.style.filter='hue-rotate('+i*57+'deg)'
      el.classList.add('draggable')
      el.onclick=()=>{if(count>1){adjust(-1);fx(23,y-13,'💥','pop')}}
      return el
    })
    let count=3,y=60,velocity=0,active=false,points=0,time=0
    const total=6+level
    const cargo=[]
    function adjust(d){
      active=true
      count=clampTo(count+d,1,5)
      velocity+=d*13
      sound.fx(d>0?'inflate':'pop')
      if(count===1||count===5)sound.voice('trill')
    }
    for(const d of [-1,1]){
      const b=node('go flightKey',d>0?68:32,86,d>0?'+  ↑':'−  ↓','button')
      b.onclick=()=>adjust(d)
    }
    function spawn(){
      const target=choose([34,49,65])
      const candy=img('star',92,target,13,'focus')
      const cloud=img('z7',92,target<50?69:30,13,'bob')
      cargo.push({candy,cloud,x:92,target})
    }
    function prompt(){guide('Собери  '+points+' / '+total,['star'])}
    spawn();prompt()
    animate(dt=>{
      time+=dt
      velocity+=((count-3)*20-velocity*2.7)*dt
      y=clampTo(y-velocity*dt,29,72)
      at(kitty,23,y)
      let threads=''
      balls.forEach((el,i)=>{
        el.hidden=i>=count
        const x=23+(i-(count-1)/2)*8+Math.sin(time+i)
        const top=y-13-(i%2)*4
        at(el,x,top)
        if(!el.hidden)threads+=linePath([[x,top+3],[23,y]],'#843454',.43)
      })
      strings.innerHTML=threads
      if(!active)return
      for(const o of cargo){
        o.x-=dt*(15+level*3)
        at(o.candy,o.x,o.target);at(o.cloud,o.x,o.target<50?69:30)
        if(o.x<24){
          o.candy.remove();o.cloud.remove();cargo.shift()
          if(Math.abs(y-o.target)<13){
            fx(28,y,'✨','bubble');sound.voice('trill')
            if(++points===total){win(kitty);return}
            prompt()
          }else{
            oops(kitty);fx(24,y,'💨','pop')
            count=3;velocity=0
          }
          spawn()
        }
      }
    })
  })
}

function escapeMouse(){
  adventure(3+level,({guide,node,img,drag,animate,fx,win,feel,oops,delay,round})=>{
    const room=node('floorboard',50,52)
    const mouse=img('mouse',15,79,14,'top')
    const cats=[player,other].map((name,i)=>({x:84,y:25+54*i,el:img('run'+Number(name==='silly'),84,25+54*i,19)}))
    const holes=[[24,32],[77,65]]
    img('f1',50,48,17,'dim')
    holes.forEach(([x,y])=>img('tube',x,y,19))
    const food=shuffled([[12,21],[46,27],[84,41],[30,55],[53,80],[90,83],[13,69],[62,50]]).slice(0,6+level)
    const cheese=img('cheese',...food[0],13,'focus')
    let x=15,y=79,a=x,b=y,active=false,immune=0
    function steer(u,v){active=true;a=clampTo(u,6,94);b=clampTo(v,19,86)}
    guide('Утащи сыр в норку',['cheese','tube'])
    drag(room,steer)
    let carrying=false
    animate(dt=>{
      if(!active)return
      immune-=dt
      const d=Math.hypot(a-x,b-y)||1
      x+=(a-x)*Math.min(1,dt*62/d);y+=(b-y)*Math.min(1,dt*62/d)
      at(mouse,x,y);mouse.style.scale=a<x?'-1 1':'1'
      const safe=holes.some(h=>near(x,y,...h,10))
      if(!carrying&&near(x,y,...food[0],9)){
        carrying=true;fx(x,y,'💛','crunch')
      }
      if(carrying){
        at(cheese,x+3,y-6)
        if(safe){
          carrying=false;food.shift();fx(x,y,'🧀','clink')
          if(!food.length){win(mouse);return}
          at(cheese,...food[0])
        }
      }
      cats.forEach((c,i)=>{
        const dist=Math.hypot(c.x-x,c.y-y)||1
        const speed=(7+2*level+i)*dt/dist
        c.x=clampTo(c.x+(x-c.x)*speed*(safe?-1:1),8,92)
        c.y=clampTo(c.y+(y-c.y)*speed*(safe?-1:1),20,85)
        c.el.style.scale=x<c.x?'-1 1':'1';at(c.el,c.x,c.y)
        if(!c.nap&&near(c.x,c.y,50,48,8)){
          c.nap=true
          fx(50,44,'💫','crash');feel(c.el,false)
          move(c.el,{rotate:['0deg','230deg','385deg','360deg']},950)
          c.x=10+i*80;c.y=23+i*50
          delay(3500,()=>c.nap=false)
        }else if(!safe&&dist<9&&immune<=0){
          immune=2;feel(c.el);sound.voice('meow',i?other:player)
          fx(x,y,'💫','bounce')
          if(carrying){carrying=false;at(cheese,...food[0])}
          c.x=100-x;c.y=100-y
        }
      })
    })
  })
}

function fishing(){
  adventure(3+level,({field,guide,node,img,drag,fx,win,oops,feel,animate,round})=>{
    field.classList.add('pond')
    const kitty=img(player,50,22,16)
    const rope=pathLayer(field)
    const paw=img('paw',50,33,12,'top')
    const fish=Array.from({length:4+level},(_,i)=>{
      const x=rand(7,93),y=40+46*i/(3+level)
      const el=img(i%2?'fish':'t7',x,y,15)
      el.style.filter='hue-rotate('+Math.floor(i/2)*113+'deg)'
      return {x,y,el,v:(i%2?-1:1)*rand(12,21+level*6)}
    })
    let time=0,x=50,y=33,held=null,score=0,wanted
    function request(){
      wanted=choose(fish.filter(o=>o!==wanted))
      const label=guide('Вытащи наверх  '+score+' / '+(5+level),[wanted.el.dataset.key])
      label.lastChild.style.filter=wanted.el.style.filter
    }
    request()
    function dip(a,b){
      x=a;y=b
      if(held&&b<29){
        fx(x,29,'💦','splash');feel(kitty);sound.voice('trill')
        held.x=10;held=null
        if(++score===5+level)win(kitty)
        else request()
      }
    }
    drag(field,dip,()=>{
      if(held){oops(kitty);held.x=x;held=null;sound.fx('splash')}
      else if(y>34&&near(x,y,wanted.x,wanted.y,10)){
        held=wanted
        dip(x,23)
      }
      y=33
    })
    let cooldown=0
    animate(dt=>{
      time+=dt;cooldown-=dt;at(kitty,x,20);at(paw,x,y)
      rope.innerHTML=linePath([[x,22],[x,y]],cat?'#827993':'#dc752e',3.3)
      fish.forEach((o,i)=>{
        if(o===held){at(o.el,x,y+3);return}
        o.x+=dt*o.v
        if(o.x<5||o.x>95){o.v*=-1;o.x=clampTo(o.x,5,95)}
        const b=o.y+Math.sin(time*2+i)*3
        at(o.el,o.x,b);o.el.style.scale=o.v>0?'-1 1':'1'
        if(!held&&cooldown<=0&&y>34&&near(o.x,b,x,y,10)){
          if(o===wanted){held=o;fx(x,y,'🫧','water')}
          else{cooldown=.5;fx(x,y,'💦','splash');oops(kitty);o.v*=-1}
        }
      })
    })
  })
}
