function race(automatic=false){
  stage.className='rally'
  const track=make('div','course',50,50)
  const lanes=[29,50,71]
  const namesOfLanes=['Верхняя дорожка','Средняя дорожка','Нижняя дорожка']
  const rows=lanes.map((y,i)=>{
    const lane=make('button','lane',50,y,'',track)
    lane.ariaLabel=namesOfLanes[i]
    return lane
  })
  const finishLine=inside(track,'div','finishLine')
  const runner=picture('run'+cat,22,50,'min(29vw,30vh)',track)
  const opponent=picture('run'+(1-cat),22,29,'min(26vw,27vh)',track)
  runner.classList.add('runner')
  opponent.classList.add('rival')
  const board=make('div','rank',50,86)
  const markers=[cat,1-cat].map((id,i)=>{
    const marker=inside(board,'img','marker')
    marker.src=src('face'+(id*3+2))
    marker.alt=names[id?'silly':'mashka']
    marker.style.top=i?'75%':'25%'
    return marker
  })
  const help=make('div','raceHelp',50,38,['↕  Дорожки     🐾  Прыжок','Поймай мышку!  🐭','Берегись клубка!  🧶'][level])
  const controls=make('div','raceButtons',50,91)
  const buttons=['↑','▶','↓'].map((symbol,i)=>{
    const button=inside(controls,'button','chip')
    button.textContent=symbol
    button.ariaLabel=['Выше','Старт','Ниже'][i]
    return button
  })
  const jumpButton=buttons[1]
  const waves=10+level*2
  const gap=4.5-level*.25
  const flight=1.55
  const state={lane:1,rival:0,jump:0,boost:0,lead:0,started:false,stars:0,finished:false}
  let objects=[],elapsed=0,passed=0,wave=0,rivalMoved=false
  const stars=make('div','rallyStars',50,15)
  function showStars(){
    stars.textContent='★'.repeat(state.stars)+'☆'.repeat(3-state.stars)
  }
  showStars()
  goal=waves
  meter()
  function lane(i){
    if(locked||state.finished)return
    if(i!==state.lane)sound.fx(i<0||i>2?'bounce':'slip')
    state.lane=Math.max(0,Math.min(2,i))
    rows.forEach((row,n)=>row.classList.toggle('selected',n===state.lane))
  }
  lane(1)
  function leap(){
    if(!state.jump){state.jump=flight;sound.fx('jump')}
  }
  function run(){
    if(locked||state.finished)return
    if(state.started){leap();return}
    state.started=true
    sound.voice('trill')
    sound.fx('rush')
    help.remove()
    jumpButton.textContent='🐾'
    jumpButton.ariaLabel='Прыгнуть'
    track.classList.add('moving')
    spawn()
    loop(tick)
  }
  buttons[0].onclick=()=>lane(state.lane-1)
  buttons[2].onclick=()=>lane(state.lane+1)
  jumpButton.onclick=run
  if(automatic)later(()=>{if(!state.started)run()},1400)
  let down
  track.onpointerdown=e=>{down=e;track.setPointerCapture(e.pointerId)}
  track.onpointerup=e=>{
    if(down?.pointerId!==e.pointerId||locked)return
    const dy=e.clientY-down.clientY
    const r=track.getBoundingClientRect()
    const n=Math.round(((e.clientY-r.y)*100/r.height-29)/21)
    if(Math.abs(dy)>r.height*.07)lane(state.lane+Math.sign(dy))
    else if(state.started&&n===state.lane)leap()
    else lane(n)
    if(!state.started)run()
    down=null
  }
  rows.forEach((row,i)=>row.onclick=e=>{if(!e.detail){lane(i);if(!state.started)run()}})
  window.addEventListener('keydown',e=>{
    if(!['ArrowUp','ArrowDown',' '].includes(e.key)||locked)return
    e.preventDefault()
    if(e.key===' ')run()
    else lane(state.lane+(e.key==='ArrowUp'?-1:1))
  },{signal:session.signal})
  function spawn(){
    const room=Math.floor(wave*3/waves)
    document.body.style.backgroundImage='url("'+scenery(['room','kitchen','bed'][(room+level)%3])+'")'
    const order=shuffled([0,1,2])
    const mouse=level===1?wave%2===1:wave%4===3
    const rolling=level===2&&!mouse&&wave%2===0
    const types=[mouse?'prop1':'prop2',rolling?'prop0':choose(['box0','prop0','prop3'])]
    if(level>0&&wave%3!==0)types.push(choose(['box1','prop0','prop3']))
    objects=types.map((file,i)=>{
      const el=picture(file,103,lanes[order[i]],'min(16vw,14vh)',track)
      el.classList.add('obstacle')
      return {el,lane:order[i],bonus:i===0,mouse:i===0&&mouse,rolling:i===1&&rolling}
    })
    rivalMoved=false
    wave++
  }
  function resolve(){
    const choice=objects.find(o=>o.lane===state.lane)
    const good=choice?.bonus
    const missed=choice&&!good&&Math.sin(Math.PI*state.jump/flight)<.22
    const rivalChoice=objects.find(o=>o.lane===state.rival)
    const rivalTrip=rivalChoice&&!rivalChoice.bonus
    let gain=good?(choice.mouse?6:3):missed?-4:1
    gain+=rivalTrip?2:rivalChoice?.bonus?-2:0
    if(good){
      state.stars+=choice.mouse?2:1
      if(state.stars>=3){
        sound.fx('rush')
        state.stars-=3
        state.boost=2.4
        gain+=4
        burst(36,lanes[state.lane],'🚀')
      }else burst(28,lanes[state.lane],choice.mouse?'💗':'✨')
      showStars()
      react(0)
    }else if(missed){
      sound.fx('bounce')
      react(1)
      burst(25,lanes[state.lane],'💫')
      move(runner,{rotate:['0deg','-24deg','10deg','0deg']},540)
    }else if(choice){sound.fx('spark');burst(26,lanes[state.lane],'✨')}
    if(rivalTrip)move(opponent,{rotate:['0deg','-24deg','0deg']},620)
    state.lead=Math.min(13,Math.max(-13,state.lead+gain))
    objects.forEach(o=>o.el.remove())
    objects=[]
    hits=++passed
    meter()
    if(passed===waves){
      state.finished=true
      const win=state.lead>0
      at(win?runner:opponent,54,lanes[win?state.lane:state.rival])
      finishLine.style.left='50%'
      burst(54,lanes[win?state.lane:state.rival]-7,'👑')
      track.classList.remove('moving')
      jumpButton.classList.remove('ready')
      finish(win)
      return false
    }
    spawn()
    return true
  }
  let stride=0
  function tick(dt){
    elapsed+=dt
    stride-=dt
    if(stride<=0&&state.jump===0){
      sound.fx('run')
      stride=state.boost>0?.25:.35
    }
    if(state.jump>0&&state.jump<=dt)sound.fx('step')
    state.jump=Math.max(0,state.jump-dt)
    state.boost=Math.max(0,state.boost-dt)
    const remaining=gap-elapsed
    const y=lanes[state.lane]
    const x=24+(state.boost>0?5*state.boost/2.4:0)
    const distance=remaining*(74/gap)
    const mouse=objects[0].mouse
    if(!rivalMoved&&remaining<gap*.53){
      rivalMoved=true
      state.rival=Math.random()<.4+.12*level?objects[0].lane:Math.floor(rand(0,3))
    }
    if(mouse&&level>0&&remaining<gap*.72&&!objects[0].moved){
      const first=objects[0],last=objects[1]
      ;[first.lane,last.lane]=[last.lane,first.lane]
      first.moved=true
    }
    const ball=objects[1]
    if(ball.rolling){
      if(motion)ball.el.style.rotate=(-elapsed*230)+'deg'
      if(!ball.moved&&remaining<gap*.62){
        const swap=objects[2]||objects[0]
        ;[ball.lane,swap.lane]=[swap.lane,ball.lane]
        ball.moved=true
      }
    }
    if(wave===waves)finishLine.style.left=pct(50+distance)
    const sameLane=state.lane===state.rival
    objects.forEach(o=>at(o.el,x+distance+7,lanes[o.lane]))
    track.classList.toggle('together',sameLane)
    const lift=Math.sin(Math.PI*state.jump/flight)
    at(runner,x,y+(sameLane?5:0)-13*lift)
    at(opponent,Math.max(10,24-state.lead-(sameLane?14*lift:0)),lanes[state.rival]-(sameLane?5:0))
    runner.classList.toggle('turbo',state.boost>0)
    jumpButton.classList.toggle('ready',remaining<1.28&&remaining>.18&&objects.some(o=>o.lane===state.lane&&!o.bonus))
    const fraction=(passed+elapsed/gap)/waves
    markers.forEach((m,i)=>m.style.left=pct(Math.max(0,Math.min(100,fraction*96+(i?-1:1)*state.lead*.36))))
    if(remaining>0)return true
    elapsed=0
    return resolve()
  }
}
