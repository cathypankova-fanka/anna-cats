// Each visit has three checkpoints for the stars and smaller playable steps.
const visits={
  8:[['Осмотри зубки','Убери крошки'],['Почисти щёткой','Смой пену'],['Отполируй зубки','Проверь улыбку']],
  6:[['Найди кота','Посади в ванну'],['Намыль шерсть','Потри губкой','Смой пену'],['Вытри полотенцем','Угости кота']]
}
function careResume(i){
  try{
    const data=JSON.parse(localStorage.getItem('visit-'+player+i))
    if(visits[i][data?.chapter]?.[data.part])return data
  }catch{}
  return {chapter:0,part:0}
}
function saveCare(chapter,part){
  try{localStorage.setItem('visit-'+player+mode,JSON.stringify({chapter,part}))}catch{}
}
function visit(part,fn){
  const list=visits[mode],chapter=level
  const resume=careResume(mode)
  part??=resume.chapter===level?resume.part:0
  const index=list.slice(0,level).flat().length+part
  const title=list[level][part]
  let complete=false
  const task=make('div','careTask',50,21)
  const label=inside(task,'strong','')
  label.textContent=title
  const dots=inside(task,'div','steps')
  list.flat().forEach((_,n)=>inside(dots,'i',n<index?'done':n===index?'current':''))
  function done(){
    if(complete)return
    complete=true
    dots.children[index].className='done'
    hits=goal
    meter()
    react(0)
    if(part+1===list[chapter].length){
      later(()=>finish(),1350)
      return
    }
    saveCare(chapter,part+1)
    label.textContent='Готово!'
    const next=make('button','action proceed',86,87,'➜')
    next.ariaLabel=list[chapter][part+1]
    next.onclick=()=>start(mode,chapter,part+1)
  }
  fn(index,done,label)
}

const instruments=[
  '<path stroke="#453051" stroke-width="19" d="M37 37L89 89"/><path stroke="#1dbbab" stroke-width="12" d="M37 37L89 89"/><circle cx="32" cy="32" r="28" fill="#abeaf5" fill-opacity=".54"/><path stroke="white" stroke-width="6" d="M14 30Q17 16 32 14"/>',
  '<path fill="#abd7ed" d="M9 34L75 61Q102 74 87 90Q78 96 65 78L9 34ZM33 8L90 67 83 84Z"/><path stroke="#4987b8" d="M65 66L76 56M72 74L83 64"/>',
  '<path fill="#fffdf8" d="M7 39V13H53V39"/><path stroke="#58b9d1" d="M17 16V35M27 16V35M37 16V35M47 16V35"/><path fill="#fb595b" d="M6 32H54Q61 32 68 45L96 78Q101 96 83 93L52 49H8Q-1 44 6 32Z"/><path stroke="#ffb772" stroke-width="5" d="M70 56L88 80"/>',
  '<path fill="#cef5ff" d="M27 38L56 9 89 40 77 52 55 31 39 48Z"/><path fill="#5a89e7" d="M69 51L88 32 99 84 80 91Z"/><path stroke="#12bbf2" stroke-width="6" d="M25 42L7 53M30 50L17 69M39 52L38 71"/>',
  '<path fill="#aa74e9" d="M26 40L42 18 98 77Q93 100 74 93Z"/><circle fill="#ffdf94" cx="30" cy="30" r="25"/><path fill="none" stroke="#fd754c" stroke-width="6" d="M46 30a16 16 0 1 1-16-16q15 0 6 18"/>',
  '<path fill="#ffc244" d="M27 47L51 25 96 76Q103 96 77 96Z"/><path fill="#ffe895" d="M5 45L43 5 61 24 24 63Z"/><path fill="#fff" d="M10 40L41 10 51 20 20 51Z"/>',
  '<rect x="8" y="12" width="82" height="76" rx="26" fill="#ed6796"/><rect x="9" y="9" width="81" height="60" rx="23" fill="#ffabcd"/><ellipse cx="49" cy="38" rx="23" ry="14" fill="#ffe7f3"/>',
  '<path fill="#ffa73c" d="M6 27Q10 1 36 14Q50 22 66 12Q96 1 94 32Q84 50 95 69Q96 94 68 88Q50 79 31 88Q0 98 6 68Q17 51 6 27Z"/><path fill="#ffdd58" d="M6 24Q4 6 33 12Q50 22 68 11Q96 4 94 28Q86 40 91 56Q91 74 69 70Q43 60 29 70Q9 74 9 54Z"/><g fill="#e4802e" stroke="none"><circle cx="31" cy="34" r="8"/><circle cx="59" cy="47" r="5"/><circle cx="73" cy="28" r="7"/></g>',
  '<path fill="#8ad2ff" d="M51 34L91 3 98 18 59 51Z"/><path fill="#b5ecff" d="M15 23Q59 7 72 56Z"/><path stroke="#0079c7" stroke-width="6" d="M22 39L4 69M35 46L15 85M46 56L28 93M57 63L42 93"/>',
  '<rect x="7" y="13" width="85" height="75" rx="13" fill="#64c8c0"/><rect x="7" y="9" width="85" height="63" rx="12" fill="#9cf6dd"/><path stroke="#fff9d8" stroke-width="10" d="M25 13V68M74 13V68"/>'
]
const toolArt=i=>svg('0 0 104 104',instruments[i])
const sparkle='<path d="M50 0Q52 45 100 50Q53 55 50 100Q43 56 0 50Q44 44 50 0" fill="#fff778" stroke="#ffb537" stroke-width="5"/>'
const suds='<g stroke="#66b6d6" stroke-width="3" fill="#f3ffff"><circle cx="35" cy="51" r="30"/><circle cx="71" cy="55" r="23"/><circle cx="60" cy="25" r="16"/></g><path stroke="white" stroke-width="7" d="M20 46L28 37"/>'
const germ='<g stroke="#335058"><path d="M10 50H90M50 10V90M16 16L84 84M16 84L84 16" stroke-width="9"/><circle cx="50" cy="50" r="34" fill="#99df61"/><g fill="white"><circle cx="37" cy="43" r="10"/><circle cx="61" cy="43" r="10"/></g><path d="M36 42v4m23-4v4M39 65q11-10 21 0" fill="none"/></g>'
const crumbs='<path fill="#b87537" d="M13 21L53 14 67 42 36 71 8 60Z"/><path fill="#f5a244" d="M58 62L82 45 96 76 74 91Z"/><path stroke="#ffe298" stroke-width="7" d="M24 33l12-5"/>'
const coat=[
  '<path fill="#965537" stroke="#743e39" d="M28 34Q45 2 65 34Q100 36 83 63Q81 92 58 79Q27 95 25 72Q-6 55 28 34Z"/><circle cx="78" cy="18" r="7" fill="#965537"/>',
  '<path fill="#ffbada" stroke="#c95697" d="M19 54Q26 26 47 43Q66 9 83 41Q99 53 73 66Q57 81 30 74Z"/><circle cx="26" cy="23" r="9" fill="#ffebfa"/>',
  suds,
  '<path fill="#4fcafa" stroke="#266bc1" d="M50 8Q79 43 79 63a29 29 0 0 1-58 0Q21 43 50 8Z"/><path stroke="white" stroke-width="8" d="M35 64L38 53"/>',
  sparkle
].map(item=>svg('0 0 100 100',item))
function patientFace(){
  const fur=cat?'#aabdd6':'#ffa544',stripe=cat?'#66748e':'#c55128'
  const half=s=>`<g transform="translate(320 0) scale(${s} 1)">
   <path fill="${fur}" d="M62 164L182 25 190 44 213 6 225 45 243 22 223 214Z"/>
   <path fill="#ff9da7" d="M107 154L199 69 195 193Z"/></g>`
  const eye=s=>`<g transform="translate(${320+s*100} 223)"><g class="eyelid">
   <ellipse fill="white" rx="61" ry="64"/><circle r="46" cy="10" fill="${cat?'#ffbf39':'#a2df5f'}"/>
   <ellipse fill="#251931" cy="13" rx="28" ry="38"/><circle fill="white" stroke="none" cx="-13" cy="-6" r="14"/>
   </g><path fill="none" stroke-width="13" d="M-39 -74Q0 -96 39 -74"/></g>`
  return svg('0 0 640 610',`<g stroke-width="9">${half(-1)+half(1)}
   <path fill="${fur}" d="M63 233Q93 85 320 92Q553 83 578 240L622 270 575 289 632 320 574 354 609 389 563 404Q548 592 320 601Q94 593 75 404L31 389 66 354 8 320 65 289 18 270Z"/>
   <path fill="${stripe}" stroke="none" d="M251 101L289 144 288 98 320 155 351 98 352 144 389 101Q315 90 251 101M62 245L140 275 54 273M579 245L500 275 586 273"/>
   <path fill="#fff1cd" stroke="none" d="M76 319Q181 331 320 263Q459 331 564 319Q558 590 320 594Q82 590 76 319"/>
   ${eye(-1)+eye(1)}
   <path fill="#ff7386" d="M287 285Q320 270 353 285Q320 342 287 285Z"/>
   <path stroke-width="6" d="M136 312L12 284M125 333L8 343M504 312L628 284M515 333L632 343"/>
   <rect x="91" y="331" width="458" height="238" rx="68" fill="#682342"/>
   <ellipse cx="320" cy="480" rx="138" ry="47" fill="#f6788f"/>
   </g>`,'.eyelid{animation:blink 4s infinite}@keyframes blink{0%,91%,100%{transform:scaleY(1)}95%{transform:scaleY(.04)}}')
}

// One independently tracked button per tooth or patch of fur. A continuous
// stroke earns work by distance travelled, never by device event frequency.
function treat(wrap,targets,tool,passes,onClean,done){
  const cursor=inside(wrap,'img','implement')
  cursor.src=toolArt(tool)
  cursor.alt=''
  const areas=targets.map(el=>({el,work:0}))
  goal=areas.length
  hits=0
  meter()
  let active,last
  function hint(){
    const next=areas.find(a=>a.work<passes)
    if(!next)return
    next.el.classList.add('attend')
    cursor.style.left=next.el.style.left
    cursor.style.top=next.el.style.top
  }
  function work(area,amount){
    if(area.work>=passes)return
    sound.fx(['clink','tap','brush','water','comb','spark','bubble','rub','water','rub'][tool])
    if(tool===7||tool===9)sound.voice('purr')
    area.work=Math.min(passes,area.work+amount)
    const el=area.el
    el.style.setProperty('--clean',area.work/passes)
    el.style.setProperty('--arc',pct(100*area.work/passes))
    if(area.work<passes)return
    el.disabled=true
    el.classList.remove('attend')
    el.classList.add('treated')
    onClean(el)
    const a=el.getBoundingClientRect(),b=stage.getBoundingClientRect()
    burst(100*(a.x+a.width/2-b.x)/b.width,100*(a.y-b.y)/b.height,tool===8?'💦':'✨')
    hits=areas.filter(a=>a.work===passes).length
    sound.fx('bubble')
    meter()
    if(hits%3===0)react(0)
    if(areas.every(a=>a.work===passes)){
      wrap.onpointerdown=wrap.onpointermove=wrap.onlostpointercapture=null
      cursor.remove()
      done()
    }else if(active==null)hint()
  }
  function touch(e){
    const bounds=wrap.getBoundingClientRect()
    const x=e.clientX,y=e.clientY
    const dist=last?Math.hypot(x-last.x,y-last.y):0
    cursor.style.left=pct(100*(x-bounds.x)/bounds.width)
    cursor.style.top=pct(100*(y-bounds.y)/bounds.height)
    for(const area of areas){
      if(area.work>=passes)continue
      const r=area.el.getBoundingClientRect()
      if(x>=r.left&&x<=r.right&&y>=r.top&&y<=r.bottom){
        const amount=last?Math.min(1,dist/(r.width*.62)):1
        work(area,amount)
        break
      }
    }
    last={x,y}
  }
  wrap.onpointerdown=e=>{
    if(active!=null)return
    sound.fx('tap')
    active=e.pointerId
    wrap.setPointerCapture(active)
    last=null
    touch(e)
  }
  wrap.onpointermove=e=>{if(e.pointerId===active)touch(e)}
  wrap.onlostpointercapture=()=>{active=null;hint()}
  for(const a of areas)a.el.onclick=e=>{if(!e.detail)work(a,1)}
  hint()
}

function teeth(part){
  visit(part,(step,done,label)=>{
    stage.className='clinic'
    const face=make('div','patient',50,54)
    const portrait=inside(face,'img','portrait')
    portrait.src=patientFace()
    portrait.alt=names[player]
    const all=[]
    const dirt=['',crumbs,germ,suds,'', '']
    for(let i=0;i<8;i++){
      const el=make('button','tooth',25.25+i%4*16.5,i<4?63.9:83,'',face)
      el.ariaLabel=(i<4?'Верхний зуб ':'Нижний зуб ')+(i%4+1)
      el.dataset.row=i<4?'top':'bottom'
      const mark=inside(el,'img','film')
      mark.alt=''
      if(dirt[step])mark.src=svg('0 0 100 100',dirt[step])
      else mark.hidden=true
      all.push(el)
    }
    function begin(){
      face.dataset.tool=step
      const tool=make('div','toolDock',50,90)
      inside(tool,'img','').src=toolArt(step)
      treat(face,all,step,[1,2,6,3,5,1][step],el=>{
        const mark=el.firstChild
        mark.hidden=false
        mark.src=svg('0 0 100 100',[crumbs,germ,suds,sparkle,sparkle,sparkle][step])
      },()=>{
        tool.remove()
        portrait.classList.add('purr')
        done()
      })
    }
    if(step===2){
      label.textContent='Выбери пасту'
      const pastes=bar(['🍓','🫐','🍏'],i=>{
        face.style.setProperty('--paste',['#ffb3cf','#b0d8ff','#b3f4bb'][i])
        label.textContent=visits[8][1][0]
        pastes.remove()
        begin()
      })
      ;['Клубничная','Черничная','Яблочная'].forEach((name,i)=>pastes.children[i].ariaLabel=name)
    }else begin()
  })
}

function carry(el,to,finishDrop){
  let active,origin
  function drop(){
    el.onpointerdown=el.onpointermove=el.onpointerup=el.onclick=null
    el.disabled=true
    el.style.transform=''
    finishDrop()
  }
  el.onpointerdown=e=>{
    if(active!=null)return
    sound.fx('rustle')
    active=e.pointerId
    el.setPointerCapture(active)
    origin=e
  }
  el.onpointermove=e=>{
    if(e.pointerId===active)el.style.transform='translate('+(e.clientX-origin.clientX)+'px,'+(e.clientY-origin.clientY)+'px)'
  }
  el.onpointerup=e=>{
    if(e.pointerId!==active)return
    const r=to.getBoundingClientRect()
    const tap=Math.hypot(e.clientX-origin.clientX,e.clientY-origin.clientY)<10
    if(tap||(e.clientX>=r.left&&e.clientX<=r.right&&e.clientY>=r.top&&e.clientY<=r.bottom))drop()
    else react(1)
  }
  el.onlostpointercapture=()=>{active=null;el.style.transform=''}
  el.onclick=e=>{if(!e.detail)drop()}
}
function wash(part){
  visit(part,(step,done)=>{
    if(step===0){
      stage.querySelector('strong').textContent=cat?'Найди Силли':'Найди Машку'
      return hideAndSeek(done)
    }
    stage.className='bathing'
    const tub=make('div','basin',50,72)
    const body=make('div','bather',50,51)
    const catImage=inside(body,'img','art')
    catImage.dataset.file=player
    catImage.src=art(player)
    catImage.alt=names[player]
    if(step===1){
      at(tub,68,67)
      tub.classList.add('waiting')
      body.hidden=true
      const kitty=toy(player,21,59,'min(37vw,36vh)','В ванну')
      kitty.classList.add('carry')
      const arrow=make('span','bathArrow',43,56,'➜')
      carry(kitty,tub,()=>{
        arrow.remove()
        move(kitty,{left:['21%','48%','68%'],top:['59%','33%','58%']},640)
        at(kitty,68,58)
        later(()=>{
          kitty.remove()
          at(tub,50,72)
          tub.classList.remove('waiting')
          body.hidden=false
          sound.fx('splash')
          burst(63,66,'💦')
          done()
        },660)
      })
      return
    }
    if(step===6){
      tub.remove()
      at(body,50,49)
      const treats=[0,1].map(i=>toy('food'+i,32+i*36,86,'min(25vw,19vh)',i?'Креветка':'Рыбка'))
      const arrow=make('span','bathArrow',50,83,'↑')
      treats.forEach(el=>carry(el,body,()=>{
        const x=el.style.left
        treats.forEach(t=>{if(t!==el)t.remove()})
        arrow.remove()
        move(el,{left:[x,'50%','50%'],top:['86%','45%','45%'],scale:[1,.8,0]},850)
        later(()=>{el.remove();sound.fx('crunch');burst(62,39,'💗');done()},850)
      }))
      return
    }
    const tools=[6,7,8,9]
    const spots=[[26,42],[72,42],[36,57],[63,57],[49,69],[31,76],[67,76]]
    const patches=spots.map(([x,y],i)=>{
      const el=make('button','patch',x,y,'',body)
      el.ariaLabel='Шёрстка '+(i+1)
      const mark=inside(el,'img','')
      mark.src=coat[step-2]
      mark.alt=''
      return el
    })
    const row=bar(tools.map(()=>''),i=>{
      if(i!==step-2){react(1);return}
      row.remove()
      treat(body,patches,tools[i],[2,5,3,4][i],el=>{
        el.firstChild.src=coat[i+1]
      },()=>{
        if(step===4)burst(28,55,'💦')
        move(body,{rotate:['0deg','-6deg','6deg','-5deg','0deg']},600)
        done()
      })
    })
    ;[...row.children].forEach((el,i)=>{
      inside(el,'img','').src=toolArt(tools[i])
      el.ariaLabel=['Мыло','Губка','Душ','Полотенце'][i]
      el.classList.toggle('suggest',i===step-2)
    })
    for(let i=0;i<7;i++)make('div','bubble',rand(6,94),rand(28,81)).style.animationDelay=-i*.6+'s'
  })
}
