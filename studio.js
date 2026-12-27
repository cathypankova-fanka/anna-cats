// Fit each flexible cat into a container with the matching silhouette.
function liquid(){
  adventure(4+level,({field,node,img,button,guide,drag,fx,win,oops,delay,round})=>{
    const shapes=['jar','box','f1','f2','pot','f6']
    const set=shuffled(shapes).slice(0,3+level)
    const layouts=[[22,25],[76,25],[50,46],[17,58],[84,58]]
    const bins=set.map((id,i)=>{
      const [x,y]=layouts[i],el=img(id,x,y,23)
      return {id,x,y,el}
    })
    let order=shuffled(bins),current,kitty,spin=0,busy=false
    const turn=node('go',78,84,'↻','button')
    function offer(){
      busy=false
      current=order.pop()
      const name=order.length%2?player:other
      const angle=level?choose([90,180,270]):0
      spin=angle
      turn.hidden=!level
      const tip=guide(level?'Поверни и посели':'Найди домик',[current.id])
      const silhouette=img(current.id,50,82,21,'dim')
      kitty=img(name,50,82,16,'top')
      const axis=img('paw',50,73,6,'top')
      function rotate(){
        for(const e of [kitty,silhouette])e.style.rotate=spin+'deg'
        at(axis,50+9*Math.sin(spin*Math.PI/180),82-9*Math.cos(spin*Math.PI/180))
      }
      rotate()
      turn.onclick=()=>{
        if(busy)return
        spin=(spin+90)%360;rotate();sound.fx('bounce')
      }
      function home(){
        at(kitty,50,82);at(silhouette,50,82);rotate()
      }
      drag(kitty,(x,y)=>{
        if(busy)return
        at(kitty,x,y);at(silhouette,x,y);at(axis,x+9*Math.sin(spin*Math.PI/180),y-9*Math.cos(spin*Math.PI/180))
      },(x,y)=>{
        if(busy)return
        if(!near(x,y,current.x,current.y,16)||spin!==0){
          home();oops(kitty)
          if(spin!==0)move(turn,{scale:[1,1.3,1]},480)
          else move(current.el,{rotate:['0deg','12deg','-10deg','0deg']},600)
          return
        }
        busy=true
        kitty.className='bit';silhouette.remove();axis.remove()
        at(kitty,current.x,current.y-3)
        const wide=['box','f1','f2','pot'].includes(current.id)
        kitty.style.transform=wide?'scale(1.24,.68)':'scale(.77,1.08)'
        move(kitty,{scale:[.5,1.3,.84,1],rotate:['0deg','-12deg','0deg']},690)
        if(current.id==='jar'){
          current.el.style.zIndex=2;current.el.style.opacity=.57
        }else{
          const lip=img(current.id,current.x,current.y,23,'top')
          lip.style.clipPath='inset(59% 0 0)'
        }
        fx(current.x,current.y,'💗','squish');sound.voice('meow',name)
        if(!order.length)win(kitty)
        else delay(860,offer)
      })
    }
    offer()
  })
}

function untangle(){
  adventure(3+level,({field,guide,node,img,drag,fx,win,feel,delay,round})=>{
    const a=img(player,39,50,20),b=img(other,61,50,20)
    const layer=pathLayer(field)
    const n=5+level+round%2
    const dots=Array.from({length:n},(_,i)=>[50+37*Math.sin(i*2*Math.PI/n),51-32*Math.cos(i*2*Math.PI/n)])
    dots.forEach(([x,y])=>node('peg',x,y))
    const order=Array.from({length:n},(_,i)=>i)
    function cross([a,b],[c,d]){
      const side=([x,y],[u,v],[p,q])=>(u-x)*(q-y)-(v-y)*(p-x)
      return side(a,b,c)*side(a,b,d)<0&&side(c,d,a)*side(c,d,b)<0
    }
    function segments(){return order.map((k,i)=>[dots[k],dots[order[(i+1)%n]]])}
    function conflicts(lines){
      const red=new Set()
      lines.forEach((s,i)=>lines.forEach((t,j)=>{if(i<j&&cross(s,t)){red.add(i);red.add(j)}}))
      return red
    }
    do{order.splice(0,n,...shuffled(order))}while(conflicts(segments()).size<3)
    const yarn=order.map((k,i)=>{
      const ball=img('wool',...dots[k],14,'top')
      ball.style.filter='hue-rotate('+i*57+'deg)'
      drag(ball,(x,y)=>{
        at(ball,x,y);sound.fx('thread');redraw(i,[x,y])
      },(x,y)=>{
        const j=order.findIndex(m=>near(x,y,...dots[m],15))
        if(j>=0&&i!==j){
          ;[order[i],order[j]]=[order[j],order[i]]
          fly(yarn[j],...dots[order[j]],380,7)
          sound.fx('bounce');feel(i%2?a:b)
        }
        at(ball,...dots[order[i]])
        if(redraw()===0){
          layer.style.opacity=.25
          fx(50,49,'💞','rustle');sound.voice('purr')
          win(a)
        }else if(j===-1)sound.fx('oops')
      })
      return ball
    })
    function redraw(index=-1,p){
      const lines=segments()
      if(index!==-1){
        lines[index][0]=p
        lines[(index+n-1)%n][1]=p
      }
      const red=conflicts(lines)
      layer.innerHTML=lines.map((l,i)=>linePath(l,'#622747',2.2)+linePath(l,red.has(i)?'#ff4363':'#56f5ab',1.1)).join('')
      return red.size
    }
    guide('Меняй клубки местами',['wool'])
    redraw()
    // Show one useful swap after a pause.
    function hint(){
      let best=conflicts(segments()).size,pair
      for(let i=0;i<n;i++)for(let j=i+1;j<n;j++){
        ;[order[i],order[j]]=[order[j],order[i]]
        const value=conflicts(segments()).size
        if(value<best){best=value;pair=[i,j]}
        ;[order[i],order[j]]=[order[j],order[i]]
      }
      pair?.forEach(i=>move(yarn[i],{scale:[1,1.45,1,1.45,1]},1500))
      delay(9000,hint)
    }
    delay(8500,hint)
  })
}

function copyCat(){
  adventure(4+level,({node,img,button,guide,change,fx,win,oops,delay,round})=>{
    const leader=img(other,26,43,38),pupil=img(player,74,43,38)
    const icons=['paw','t6','tail'+cat,'t8','t0','t2'].slice(0,4+level)
    const sequence=Array.from({length:3+level+round%2},()=>Math.floor(rand(0,icons.length)))
    let index=0,playing=false
    const tiles=icons.map((id,i)=>button(id,(i+.5)*100/icons.length,81,Math.min(16,87/icons.length),()=>repeat(i),'tile'))
    const replay=node('go',50,45,'↻','button')
    function action(el,i,name){
      const effects=['step','clink','rustle','jump','squish','bounce']
      sound.fx(effects[i])
      if(i===1||i===4)sound.voice(i===1?'trill':'meow',name)
      const mark=img(icons[i],el===leader?26:74,20,12,'top')
      change(el,name,i%2)
      const gestures=[{rotate:['0deg','-24deg','0deg']},{scale:[1,1.22,1]},{transform:['scaleX(1)','scaleX(-1)','scaleX(1)']},{transform:['translateY(0)','translateY(-9cqh)','translateY(0)']},{rotate:['0deg','360deg']},{transform:['scaleY(1)','scaleY(.5)','scaleY(1)']}]
      move(el,gestures[i],530)
      tiles[i].classList.add('focus')
      delay(565,()=>{mark.remove();change(el,name);tiles[i].classList.remove('focus')})
    }
    function demo(){
      if(playing)return
      playing=true;index=0
      replay.disabled=true;guide('Запомни!',[other])
      sequence.forEach((i,j)=>delay(490+j*900,()=>action(leader,i,other)))
      delay(490+sequence.length*900,()=>{
        playing=false;replay.disabled=false;guide('Повтори!  0 / '+sequence.length,[player])
      })
    }
    function repeat(i){
      if(playing)return
      if(sequence[index]!==i){
        oops(pupil);playing=true
        delay(700,()=>{playing=false;demo()})
        return
      }
      playing=true;action(pupil,i,player)
      guide('Повтори!  '+(++index)+' / '+sequence.length,[player])
      delay(590,()=>{if(index===sequence.length)win(pupil);else playing=false})
    }
    replay.onclick=demo
    demo()
  })
}

function changes(){
  adventure(4+level,({field,node,guide,img,button,win,oops,fx,feel,delay,round})=>{
    const kitty=img(player,16,14,15)
    const shadow=node('lightsOut',50,50)
    shadow.hidden=true
    const peek=node('go',84,12,'💡','button')
    const props=shuffled(furniture.map((_,i)=>'f'+i))
    const count=9+level*3,cols=3+level
    const diffs=shuffled(Array.from({length:count},(_,i)=>i)).slice(0,2+level)
    let ready=false,left=diffs.length
    const tiles=props.slice(0,count).map((id,i)=>button(id,13+(i%cols)*74/(cols-1),32+Math.floor(i/cols)*25,Math.min(20,82/cols),el=>{
      if(!ready||el.disabled)return
      if(!diffs.includes(i)){oops(kitty);return}
      el.disabled=true;el.classList.add('fixed')
      fx(parseFloat(el.style.left),parseFloat(el.style.top),'✨','clink');feel(kitty)
      if(--left===0)win(kitty)
      else request()
    },'tile'))
    const replacements=shuffled(['robot','f17','vase','cookie','t7','camera','pot','f3'].filter(k=>!props.slice(0,count).includes(k)))
    function request(){guide('Что изменилось?  '+left,['lamp'])}
    function reveal(){
      diffs.forEach((i,n)=>tiles[i].firstChild.src=propURL(replacements[n]))
      ready=true;shadow.hidden=true;request()
    }
    peek.onclick=()=>{
      if(!ready)return
      ready=false;sound.fx('switch')
      diffs.forEach(i=>tiles[i].firstChild.src=propURL(props[i]))
      guide('Было…')
      delay(2500,reveal)
    }
    guide('Запомни комнату')
    delay(4900+level*800,()=>{
      shadow.hidden=false;sound.fx('switch');sound.voice('oops',other)
      delay(380,()=>sound.fx('crash'))
      delay(1250,reveal)
    })
  })
}

function castle(){
  adventure(3,({field,node,img,button,guide,drag,win,delay,fx,change,feel,oops,round})=>{
    const ids=['f6','tube','bridge','f7','castle','box','f16','f14','f10','f15']
    const cells=Array.from({length:12},(_,i)=>[17+i%4*22,19+Math.floor(i/4)*21])
    const parts={},storage='cat-town-'+player
    let built=0,busy=false,selected=0,page=0
    const tasks=shuffled(ids.slice(0,5+2*level)).slice(0,3+level)
    const cats=[img(player,16,68,14,'top'),img(other,83,68,14,'top')]
    const go=node('go',81,5,'▶','button')
    const erase=node('go',19,5,'↶','button')
    const undo=[]
    function put(i,key){
      parts[i]?.remove();delete parts[i]
      if(key)parts[i]=img(key,...cells[i],19)
    }
    try{
      const cached=JSON.parse(localStorage.getItem(storage)||'{}')
      cells.forEach((_,i)=>{if(ids.includes(cached[i]))put(i,cached[i])})
    }catch{}
    function save(){
      try{localStorage.setItem(storage,JSON.stringify(Object.fromEntries(Object.entries(parts).map(([k,v])=>[k,v.dataset.key]))))}catch{}
    }
    function prompt(){
      if(built<tasks.length)guide('Построй',[tasks[built]])
      else guide('Зови котов!')
      go.classList.toggle('focus',built>=tasks.length)
      more.classList.toggle('focus',built<tasks.length&&Math.floor(ids.indexOf(tasks[built])/5)!==page)
    }
    function place(i,key){
      if(busy||!key)return
      if(parts[i]?.dataset.key===key&&key!==tasks[built]){feel(parts[i]);return}
      undo.push([i,parts[i]?.dataset.key,built])
      put(i,key);save()
      fx(...cells[i],'🔨','knock')
      if(key===tasks[built]){
        built++;feel(cats[built%2]);sound.voice('trill')
        prompt()
      }
    }
    cells.forEach(([x,y],i)=>{
      const pad=node('buildPad',x,y,'','button')
      pad.ariaLabel='Место '+(i+1)
      pad.onclick=()=>place(i,ids[selected])
    })
    erase.onclick=()=>{
      if(!undo.length||busy)return
      const [i,key,num]=undo.pop()
      built=num;put(i,key);save();prompt();sound.fx('slip')
    }
    function palette(){
      field.querySelectorAll('.block').forEach(el=>el.remove())
      ids.slice(page*5,page*5+5).forEach((key,n)=>{
        const x=16+n*17
        const part=img(key,x,83,14,'tile block top')
        part.classList.toggle('focus',selected===ids.indexOf(key))
        drag(part,(a,b)=>{at(part,a,b)},(a,b)=>{
          selected=ids.indexOf(key)
          const i=cells.findIndex(c=>near(a,b,...c,12))
          if(i>=0)place(i,key)
          palette()
        })
      })
      const need=tasks[built]
      more.classList.toggle('focus',!!need&&Math.floor(ids.indexOf(need)/5)!==page)
    }
    const more=node('go',94,83,'›','button')
    more.onclick=()=>{page=1-page;palette();sound.fx('slide')}
    palette();prompt()
    go.onclick=()=>{
      if(busy)return
      const route=Object.keys(parts)
      if(!route.length){oops(cats[0]);return}
      busy=true
      const turns=Math.max(5,route.length)
      for(let j=0;j<turns;j++)delay(600*j,()=>{
        cats.forEach((kit,i)=>{
          const k=route[(i?turns-j:j)%route.length]
          const [x,y]=cells[k]
          fly(kit,x+i*4-2,y-5,540)
          feel(parts[k])
          change(kit,i?other:player,j%3===0?0:2)
        })
        sound.fx('jump')
      })
      delay(turns*600,()=>{
        busy=false
        if(built===tasks.length)win(cats[0],'knock')
        else prompt()
      })
    }
  })
}

function photo(){
  adventure(3+level,({field,guide,node,img,button,change,win,feel,oops,fx,delay,round})=>{
    const back=node('backdrop',50,43)
    const cats=[img(player,30,46,34),img(other,70,46,34)]
    const styles=['crown','hat','glasses','t0','flower','t8']
    const wishes=shuffled(styles).slice(0,2)
    const worn=[null,null],looks=[2,2]
    const dress=[null,null]
    let selected=0,scene=round%3,printing=false
    const papers=['room','bed','kitchen']
    const sceneryButton=node('go',10,10,'☀','button')
    function decorate(){
      back.style.backgroundImage='url("'+scenery(papers[scene])+'")'
      sound.fx('slide')
    }
    sceneryButton.onclick=()=>{scene=(scene+1)%3;decorate()}
    decorate()
    const boxes=cats.map((el,i)=>{
      const frame=node('poseBox',i?70:30,44,'','button')
      frame.ariaLabel=names[i?other:player]
      frame.onclick=()=>{
        selected=i;prompt();sound.voice('trill',i?other:player)
        looks[i]=(looks[i]+1)%3;change(el,i?other:player,looks[i]);move(el,{scale:[1,1.08,1]},390)
      }
      return frame
    })
    const shutter=button('camera',50,84,17,snap,'tile')
    function prompt(){
      boxes.forEach((b,i)=>b.classList.toggle('selectedCat',i===selected))
      if(wishes.every((v,i)=>worn[i]===v)){
        guide('Поймай улыбки!',['camera']);shutter.classList.add('focus')
      }else{
        guide('Наряди котов',wishes);shutter.classList.remove('focus')
      }
    }
    styles.forEach((key,i)=>button(key,[8,22,36,64,78,92][i],84,12,()=>{
      if(printing)return
      const k=selected
      dress[k]?.remove()
      worn[k]=key
      const y=key==='glasses'?42:key==='t0'?54:30
      dress[k]=img(key,k?70:30,46,key==='glasses'?28:18,'top')
      const offset=key==='glasses'?-5:key==='t0'?6:-12
      dress[k].style.marginTop='calc('+offset+' * min(1cqw,1.35cqh))'
      if(key===wishes[k]){fx(k?70:30,y,'💗');selected=1-k}
      else sound.fx('squish')
      prompt()
    },'tile'))
    function pose(){
      if(printing)return
      const index=Math.floor(rand(0,2))
      looks[index]=looks[index]===1?0:choose([0,2,1])
      change(cats[index],index?other:player,looks[index])
      move(cats[index],{rotate:['0deg','-7deg','6deg','0deg']},580)
      delay(1500-level*180,pose)
    }
    prompt();delay(1300,pose)
    function snap(){
      if(printing)return
      sound.fx('camera')
      if(!wishes.every((v,i)=>worn[i]===v)){
        selected=worn[0]===wishes[0]?1:0;prompt();oops(cats[selected]);return
      }
      if(looks.includes(1)){
        const k=looks.indexOf(1)
        fx(k?70:30,38,'🤧','paper');looks[k]=0
        change(cats[k],k?other:player,0)
        return
      }
      printing=true
      const image=svg('0 0 400 320','<image href="'+scenery(papers[scene])+'" width="400" height="320" preserveAspectRatio="xMidYMid slice"/>'+cats.map((el,i)=>{
        const x=i?211:21,k=worn[i]
        return '<image href="'+el.src+'" x="'+x+'" y="72" width="168" height="190"/><image href="'+propURL(k)+'" x="'+(x+18)+'" y="'+(k==='glasses'?72:k==='t0'?136:6)+'" width="132" height="130"/>'
      }).join(''))
      const pic=img('camera',50,45,56,'print top')
      pic.src=image
      try{localStorage.setItem('picture-'+player,image)}catch{}
      delay(1600,()=>win(cats[0],'camera'))
    }
    const album=node('go',89,10,'▣','button')
    album.ariaLabel='Последнее фото'
    try{album.hidden=!localStorage.getItem('picture-'+player)}catch{album.hidden=true}
    album.onclick=()=>{
      const pic=img('camera',50,45,56,'print top')
      pic.src=localStorage.getItem('picture-'+player)
      sound.fx('paper');delay(2400,()=>pic.remove())
    }
  })
}

function bakery(){
  adventure(3+level,({field,node,img,button,guide,drag,change,win,fx,delay,feel,oops,animate,round})=>{
    const chef=img(player,23,26,24),thief=img(other,82,26,21)
    const table=node('bakeTable',50,64)
    const dough=img('cookie',50,58,33,'dough')
    const tool=img('paw',50,53,15,'top')
    let phase=0,strokes=0,previous=null
    guide('Меси лапками',['paw'])
    drag(table,(x,y)=>{
      if(phase>1||!near(x,y,50,59,28)||previous&&near(x,y,...previous,6))return
      previous=[x,y]
      at(tool,x,y)
      dough.style.transform='scale('+(1+strokes*.024)+','+(1+strokes*.01)+') rotate('+strokes*3+'deg)'
      move(dough,{scale:[1,.88,1]},210)
      sound.fx(phase?'roll':'squish')
      if(++strokes%4===0)feel(chef)
      if(strokes<7+level*2)return
      if(!phase){
        phase++;strokes=0;change(tool,'pin');guide('Раскатай тесто',['pin'])
      }else{
        phase++;tool.remove();table.onpointerdown=null;cut()
      }
    },()=>previous=null)
    function cut(){
      const shapes=['paw','fish','t8','mouse']
      const wanted=choose(shapes)
      guide('Выбери форму',[wanted])
      const molds=shapes.map((key,i)=>button(key,20+i*20,84,13,()=>{
        if(key!==wanted){oops(chef);return}
        molds.forEach(el=>el.remove());sound.fx('knock')
        dough.remove()
        const biscuit=img(key,50,60,24,'biscuit')
        fx(50,56,'💨','paper')
        delay(700,()=>bake(biscuit))
      },'tile'))
    }
    function bake(biscuit){
      const oven=img('oven',50,45,46)
      biscuit.classList.add('top');at(biscuit,50,49);biscuit.style.width='16vmin'
      const bar=node('thermo',50,82),needle=inside(bar,'i','')
      const take=node('go',83,82,'✓','button')
      guide('Жми на зелёном',['oven'])
      let t=0,baked=false
      animate(dt=>{
        if(baked)return
        t+=dt
        const pos=50-48*Math.cos(t*(1.4+level*.38))
        needle.style.left=pct(pos)
        biscuit.style.opacity=String(.72+pos*.0028)
      })
      take.onclick=()=>{
        if(baked)return
        if(Math.abs(parseFloat(needle.style.left)-50)>17){
          fx(52,30,'💨','pop');oops(chef);return
        }
        baked=true;oven.remove();bar.remove();take.remove();sound.fx('clink')
        biscuit.style.width='31vmin';at(biscuit,50,54)
        ice(biscuit)
      }
    }
    function ice(biscuit){
      const colors=['#ff648a','#6fe4df','#ffd058','#b77deb']
      const order=Array.from({length:5+level},()=>Math.floor(rand(0,4)))
      const tip=guide('Укрась по порядку')
      const pearls=order.map(i=>{const el=inside(tip,'i','pearl');el.style.background=colors[i];return el})
      let i=0
      colors.forEach((color,k)=>{
        const b=node('tile pick icing',21+k*19,82,'','button')
        b.style.background=color
        b.onclick=()=>{
          if(i===order.length)return
          if(order[i]!==k){oops(chef);return}
          pearls[i].style.opacity='.18'
          const p=node('pearl top',50+Math.sin(i*6.28/order.length)*8,54-Math.cos(i*6.28/order.length)*8)
          p.style.background=color
          sound.fx('bubble')
          if(++i===3){fly(thief,67,38);sound.voice('trill',other)}
          if(i===order.length){
            fly(thief,51,47);fx(50,52,'💗','crunch')
            delay(550,()=>{biscuit.remove();feel(thief);win(chef,'crunch')})
          }
        }
      })
    }
  })
}
