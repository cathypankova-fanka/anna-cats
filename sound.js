// The five voices share one small PCM bank, also available in the offline cache.
const sound = (() => {
  const button = $('sound')
  const clips = [[0,1.10],[1.15,.93],[2.13,.92],[3.10,.53],[3.68,3.35]]
  let enabled=true, ctx, bus, noise, bank, loading, generation=0, voiceUntil=0, lastSil=1
  let currentVoice,lastInput=0,lastNod=0
  const playing=new Set(), last=new Map()
  try { enabled=localStorage.getItem('cats-audio')!=='off' } catch {}
  const bytes=fetch('./cats.wav').then(r=>r.ok?r.arrayBuffer():null).catch(()=>null)
  function show(){
    button.setAttribute('aria-pressed',String(enabled))
    button.ariaLabel=enabled?'Выключить звук':'Включить звук'
  }
  function activate(){
    lastInput=performance.now()
    if(!enabled || document.hidden)return
    if(!ctx){
      const Audio=window.AudioContext||window.webkitAudioContext
      if(!Audio)return
      try{ctx=new Audio()}catch{return}
      bus=ctx.createGain()
      bus.gain.value=.78
      bus.connect(ctx.destination)
      noise=ctx.createBuffer(1,ctx.sampleRate,ctx.sampleRate)
      const wave=noise.getChannelData(0)
      for(let i=0;i<wave.length;i++)wave[i]=Math.random()*2-1
      loading=bytes.then(data=>data?ctx.decodeAudioData(data):null)
        .then(decoded=>bank=decoded).catch(()=>null)
    }
    if(ctx.state!=='running')ctx.resume().catch(()=>{})
  }
  // Play bundled ElevenLabs clips through the same mute and cancellation path as the cats.
  const lines=new Map()
  let speechId=0,talking
  // Recording offsets in seconds. Line numbers >= 51 alternate Mashka and Silly.
  const cues=[
    [0,2.163,3.839,6.483,8.175,9.995,13.055,14.635,16.199,18.811,20.463,22.743,24.423,26.503,28.079,29.455,30.88],
    [0,1.115,2.411,4.099,5.711,7.983,9.451,11.447,13.599,15.675,17.055,19.679,21.395,22.627,24.315,26.155,28.24]
  ]
  async function narrate(id,done){
    const who=(id-51)%2,n=Math.floor((id-51)/2)
    if(n>=0)id=49+who
    if(!ready()||!Number.isInteger(id))return
    const ticket=++speechId
    if(talking){talking.stop();talking=null}
    try{
      if(!lines.has(id)){
        if(lines.size>=8)lines.delete(lines.keys().next().value)
        lines.set(id,fetch('./voice/'+id+'.mp3').then(r=>r.arrayBuffer()).then(buf=>ctx.decodeAudioData(buf)))
      }
      const buffer=await lines.get(id)
      if(ticket!==speechId||!ready())return
      const node=ctx.createBufferSource()
      node.buffer=buffer
      node.connect(bus)
      output(node)
      talking=node
      if(done)node.onended=()=>{
        playing.delete(node)
        if(ticket===speechId&&ready())done()
      }
      if(n>=0)node.start(0,cues[who][n],cues[who][n+1]-cues[who][n])
      else node.start()
    }catch{lines.delete(id)}
  }
  function reset(){
    speechId++;talking=null
    generation++
    currentVoice=null
    voiceUntil=0
    last.clear()
    for(const node of playing)node.stop()
    playing.clear()
  }
  function ready(){return enabled&&ctx&&!document.hidden&&ctx.state!=='closed'}
  function allow(key,seconds){
    if(!ready()||ctx.currentTime-(last.get(key)??-Infinity)<seconds)return false
    last.set(key,ctx.currentTime)
    return true
  }
  function output(node){
    playing.add(node)
    node.onended=()=>playing.delete(node)
  }
  function playClip(id,rate,volume,priority){
    if(!ready())return
    if(!bank){
      const ticket=generation
      loading.then(ok=>{if(ok&&ticket===generation)playClip(id,rate,volume,priority)})
      return
    }
    if(ctx.currentTime<voiceUntil){
      if(!priority||currentVoice.id===id)return
      currentVoice.gain.gain.setTargetAtTime(0,ctx.currentTime,.008)
    }
    const node=ctx.createBufferSource(), gain=ctx.createGain()
    const [start,duration]=clips[id]
    node.buffer=bank
    node.playbackRate.value=rate
    gain.gain.value=volume
    node.connect(gain).connect(bus)
    output(node)
    node.start(0,start,duration)
    currentVoice={id,gain}
    voiceUntil=ctx.currentTime+duration/rate+.17
  }
  function voice(kind,who=player){
    if(!ready())return
    const young=who==='silly'
    const variation=.965+Math.random()*.07
    if(kind==='purr'||kind==='pet')playClip(4,(young?1.09:.95)*variation,.79,kind==='pet')
    else if(kind==='oops'||kind==='trill')playClip(3,(young?1.19:.92)*variation*(kind==='oops'?1.13:1),.59)
    else{
      if(young)lastSil=3-lastSil
      playClip(young?lastSil:0,(young?1.05:.89)*variation,.52)
    }
  }

  // Short, non-musical Foley gestures: filtered noise and curved pitch sweeps.
  function fx(name){
    if(name==='rustle'&&performance.now()-lastInput>16000)return
    if(motion&&performance.now()-lastNod>360&&
        ['step','brush','comb','scratch','rub','water','slip','jump','bubble','crunch','splash'].includes(name)){
      const pet=document.querySelector('.pet')
      if(pet)move(pet,{scale:[1,1.08,1],rotate:['0deg',Math.random()<.5?'6deg':'-6deg','0deg']},290)
      lastNod=performance.now()
    }
    if(!allow(name,({motor:.38,paper:.23,thread:.16,scan:.32,squish:.13,roll:.18,step:.11,brush:.115,comb:.13,scratch:.13,rub:.16,water:.19,slip:.16,slide:.24})[name]??.072))return
    const now=ctx.currentTime, pitch=.92+Math.random()*.16
    function pulse(hz,end,len,level,delay=0,texture=false){
      const t=now+delay
      const gain=ctx.createGain(), node=texture?ctx.createBufferSource():ctx.createOscillator()
      let freq
      if(texture){
        node.buffer=noise
        const filter=ctx.createBiquadFilter()
        filter.type='bandpass'
        filter.Q.value=1.1
        node.connect(filter).connect(gain)
        freq=filter.frequency
      }else{
        node.type='sine'
        node.connect(gain)
        freq=node.frequency
      }
      freq.setValueAtTime(hz*pitch,t)
      freq.exponentialRampToValueAtTime(end*pitch,t+len)
      gain.gain.setValueAtTime(.0001,t)
      gain.gain.exponentialRampToValueAtTime(level,t+Math.min(.018,len*.14))
      gain.gain.exponentialRampToValueAtTime(.0001,t+len)
      gain.connect(bus)
      output(node)
      if(texture)node.start(t,Math.random()*.32)
      else node.start(t)
      node.stop(t+len+.01)
    }
    const swish=(a,b,d,v,s=0)=>pulse(a,b,d,v,s,true)
    switch(name){
      case 'motor':swish(270,390,.54,.085);pulse(121,155,.53,.044);break
      case 'crash':for(let i=0;i<5;i++){swish(3300,340,.23,.22,i*.05);pulse(rand(460,1600),340,.14,.07,i*.06)}break
      case 'paper':swish(2350,800,.23,.2);swish(990,2300,.19,.14,.12);break
      case 'inflate':swish(480,2100,.54,.17);pulse(320,1080,.37,.09);break
      case 'pop':pulse(1190,107,.13,.16);swish(2100,180,.19,.24);break
      case 'squish':pulse(480,140,.18,.11);pulse(190,425,.11,.08,.105);break
      case 'roll':swish(550,830,.24,.14);pulse(140,90,.16,.07);break
      case 'knock':pulse(240,110,.18,.15);swish(1300,390,.14,.25);break
      case 'switch':swish(1950,900,.085,.24);pulse(970,410,.083,.11,.046);break
      case 'camera':swish(2300,880,.13,.22);swish(1350,420,.15,.28,.14);pulse(1280,1710,.17,.06,.22);break
      case 'thread':pulse(230,520,.12,.038);swish(1450,380,.21,.08);break
      case 'scan':swish(600,1800,.28,.055);pulse(410,730,.16,.028);break
      case 'tap': pulse(560,280,.1,.095); break
      case 'run': pulse(165,85,.12,.064);swish(720,240,.12,.036);pulse(210,98,.1,.049,.097);break
      case 'step': pulse(220,95,.09,.13);swish(840,210,.08,.07);break
      case 'slip': swish(1200,330,.18,.12);pulse(410,180,.15,.06);break
      case 'jump': pulse(230,920,.28,.14);swish(470,1900,.24,.08);break
      case 'rush': swish(290,2400,.56,.21);pulse(170,830,.47,.095);break
      case 'bounce': pulse(355,102,.24,.17);pulse(520,175,.12,.1,.14);break
      case 'scratch': for(let i=0;i<3;i++)swish(2950,430,.096,.27,i*.038);break
      case 'comb': for(let i=0;i<5;i++)pulse(730-i*65,260,.055,.05,.024*i);swish(2300,800,.18,.1);break
      case 'brush': swish(3400,1400,.125,.18);swish(1700,2950,.09,.11,.08);break
      case 'rub': swish(600,1800,.21,.17);swish(1700,580,.13,.12,.11);break
      case 'water': swish(3300,1450,.38,.16);pulse(420,1090,.09,.075,.05);break
      case 'splash':swish(630,2400,.57,.28);for(let i=0;i<7;i++)pulse(280+Math.random()*320,1250,.125,.125,i*.057);break
      case 'bubble':pulse(390,980,.12,.14);pulse(660,1510,.1,.08,.082);break
      case 'crunch':for(let i=0;i<3;i++){swish(3200,480,.106,.23,i*.093);pulse(185,110,.095,.105,i*.093)}break
      case 'clink':pulse(1160,990,.19,.075);pulse(1700,1680,.12,.042);pulse(480,280,.09,.09);break
      case 'slide':swish(460,1240,.4,.17);swish(1060,380,.31,.16,.22);break
      case 'rustle':swish(1500,440,.32,.13);swish(720,1840,.2,.08,.09);break
      case 'spark':pulse(820,1040,.23,.067);pulse(1500,1570,.21,.038,.06);break
      case 'win':for(let i=0;i<8;i++)pulse(340+Math.random()*510,950+Math.random()*900,.18,.08,i*.063);break
      case 'oops':pulse(315,124,.25,.115);break
    }
  }
  function reaction(kind){
    if(kind===2)return
    fx(kind===1?'oops':'spark')
    if(!allow('cat',1.8))return
    if(kind===1)voice('oops')
    else if([6,7,8].includes(mode))voice('purr')
    else voice(Math.random()<.54?'trill':'meow')
  }
  document.addEventListener('pointerdown',activate,true)
  document.addEventListener('keydown',activate,true)
  document.addEventListener('click',activate,true)
  document.addEventListener('visibilitychange',()=>{if(document.hidden)reset()})
  window.addEventListener('pagehide',reset)
  button.onclick=()=>{
    enabled=!enabled
    try{localStorage.setItem('cats-audio',enabled?'on':'off')}catch{}
    show()
    reset()
    if(enabled){activate();voice('trill')}
  }
  show()
  return {fx,voice,reaction,reset,narrate}
})()
