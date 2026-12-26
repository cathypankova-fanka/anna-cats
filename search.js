// Each prop has a clear place along its silhouette for an ear or a tail.
// Coordinates are in the same 160 x 140 drawing as the object.
const furniture=[
  ['Кресло',80,19,`
    <path fill="#97543e" d="M25 105h18l-4 30H25ZM115 105h18v30h-13Z"/>
    <rect x="22" y="17" width="116" height="99" rx="33" fill="#ef5870"/>
    <path fill="#ff8792" d="M35 88V49Q36 25 64 26H98Q126 26 126 55V88Z"/>
    <path stroke="#b84260" d="M55 43l9 9m-9 0 9-9m32 0 9 9m-9 0 9-9"/>
    <rect x="22" y="78" width="116" height="43" rx="14" fill="#bf395c"/>
    <rect x="23" y="75" width="114" height="25" rx="12" fill="#ffb799"/>
    <path fill="#f36474" d="M10 105V76a15 15 0 1 1 30 0v42H23Z M150 105V76a15 15 0 1 0-30 0v42h17Z"/>`],
  ['Корзина с бельём',82,42,`
    <path fill="#80cbea" d="M21 68Q5 28 40 31Q59 5 78 35Q113 8 118 36Q148 31 139 71Z"/>
    <path fill="#f5ba52" d="M12 60H148L133 131H27Z"/><path stroke="#bf6a35" d="M33 78l7 40m15-40 4 40m20-40v40m24-40-4 40m27-40-7 40M26 97H134"/>
    <rect x="6" y="51" width="148" height="17" rx="8" fill="#ffda86"/>
    <path fill="#d978b2" d="M79 50Q99 22 117 50V90Q116 111 86 100H62Q48 81 77 76Z"/>
    <path stroke="#ffe8ad" stroke-width="8" d="M90 62h19"/>`],
  ['Чемодан',46,43,`
    <rect x="55" y="20" width="50" height="30" rx="10" fill="none" stroke-width="10"/>
    <rect x="10" y="40" width="140" height="90" rx="16" fill="#477ad3"/>
    <rect x="12" y="42" width="136" height="72" rx="15" fill="#7fb6f8"/>
    <path fill="#db8147" d="M31 40h16v90H31Zm82 0h16v90h-16Z"/>
    <rect x="26" y="71" width="26" height="16" rx="3" fill="#ffce54"/><rect x="108" y="71" width="26" height="16" rx="3" fill="#ffce54"/>
    <path fill="#ffdc50" stroke="white" d="M74 63L85 74 101 73 94 87 100 101 83 98 70 106 69 91 56 82 71 77Z"/>`],
  ['Тумбочка',80,20,`
    <path fill="#a45743" d="M26 108h16v26H26Zm92 0h16v26h-16Z"/>
    <rect x="20" y="30" width="120" height="89" rx="6" fill="#c16046"/>
    <rect x="27" y="37" width="106" height="36" rx="7" fill="#ffb365"/><rect x="27" y="77" width="106" height="36" rx="7" fill="#f79254"/>
    <circle cx="80" cy="55" r="7" fill="#ffec89"/><circle cx="80" cy="95" r="7" fill="#ffec89"/>
    <rect x="10" y="19" width="140" height="18" rx="7" fill="#ffcb7c"/>`],
  ['Мишка',80,29,`
    <g fill="#bf794e"><circle cx="80" cy="94" r="39"/><circle cx="40" cy="28" r="20"/><circle cx="120" cy="28" r="20"/>
    <circle cx="38" cy="92" r="17"/><circle cx="122" cy="92" r="17"/>
    <ellipse cx="80" cy="52" rx="50" ry="40" fill="#df9e5e"/><circle cx="44" cy="117" r="18"/><circle cx="116" cy="117" r="18"/></g>
    <ellipse cx="80" cy="65" rx="24" ry="16" fill="#ffe5ab"/>
    <g fill="#37203a"><circle cx="58" cy="46" r="4"/><circle cx="102" cy="46" r="4"/><ellipse cx="80" cy="60" rx="8" ry="5"/></g>
    <path fill="#e74a57" d="M80 99L58 89V111L80 99 102 111V89Z"/>`],
  ['Книги',85,37,`
    <g fill="#fff4c9"><rect x="19" y="99" width="128" height="31" rx="10"/><rect x="11" y="68" width="121" height="31" rx="10"/><rect x="36" y="37" width="103" height="31" rx="10"/></g>
    <path stroke-width="9" stroke="#27a59e" fill="none" d="M145 99H32Q7 114 32 130H145"/>
    <path stroke-width="9" stroke="#ff6778" fill="none" d="M12 68H119Q147 83 119 99H12"/>
    <path stroke-width="9" stroke="#9667d7" fill="none" d="M137 37H43Q20 52 43 68H137"/>
    <path fill="#ffc143" d="M56 82H76V115L66 104 56 115Z"/>`],
  ['Домик для кота',81,29,`
    <path fill="#ffcf60" d="M25 61H135V131H25Z"/>
    <path fill="#f06a50" d="M8 62L79 9 152 62 141 75 79 32 18 76Z"/>
    <path fill="#61354a" d="M53 131V97a27 27 0 1 1 54 0V131Z"/>
    <path fill="#fff5bb" d="M80 69Q51 46 80 50Q109 46 80 69Z"/>`],
  ['Пуфик',80,48,`
    <rect x="13" y="55" width="134" height="70" rx="30" fill="#498faf"/>
    <ellipse cx="80" cy="65" rx="68" ry="27" fill="#7ee0d6"/>
    <ellipse cx="80" cy="65" rx="54" ry="17" fill="none" stroke="#fffcd1" stroke-dasharray="6 8"/>
    <path fill="#ffca68" d="M44 88H96V132L82 122 70 132 58 122 44 131Z"/>`],
  ['Подарок',48,43,`
    <rect x="19" y="53" width="122" height="78" rx="7" fill="#99c85b"/>
    <path fill="#ff808b" d="M80 50C-25 23 62 -22 80 50C101 -23 186 24 80 50Z"/>
    <rect x="10" y="41" width="140" height="29" rx="6" fill="#bce677"/>
    <path fill="#f95374" d="M65 41H95V131H65Z"/><path stroke="#fef8e4" stroke-dasharray="2 16" stroke-width="8" d="M33 89h24m47 0h24m-91 23h21m47 0h24"/>`],
  ['Игрушечный автобус',80,43,`
    <rect x="7" y="34" width="146" height="83" rx="21" fill="#ffb433"/>
    <path fill="#a9e3ed" d="M20 50h34v34H20Zm47 0h30v34H67Zm44 0h23l9 34h-32Z"/>
    <path stroke="#e96835" stroke-width="7" d="M14 96H144"/>
    <g fill="#47374d"><circle cx="39" cy="116" r="18"/><circle cx="122" cy="116" r="18"/></g>
    <g fill="#e6f4f6"><circle cx="39" cy="116" r="9"/><circle cx="122" cy="116" r="9"/></g>`],
  ['Цветок',80,22,`
    <path fill="#4ca760" d="M80 90Q4 89 9 45Q45 33 65 71Q26 9 69 11Q94 11 82 66Q103 1 137 24Q142 46 103 66Q148 40 151 70Q121 94 80 90Z"/>
    <path fill="#ef7146" d="M37 78H123L112 131H48Z"/><rect x="31" y="72" width="98" height="17" rx="7" fill="#ffad6e"/>
    <path d="M50 104L64 116 80 104 96 116 110 104" stroke="#ffde88" fill="none" stroke-width="6"/>`],
  ['Глобус',80,31,`
    <path d="M80 80V120M50 128H110" stroke-width="14"/><path stroke="#bd7455" stroke-width="7" d="M80 80V120M50 128H110"/>
    <circle cx="80" cy="60" r="51" fill="#5ec5fa"/>
    <path fill="#9ad463" d="M46 23L61 43 84 44 77 64 57 66 44 55 31 50Q32 37 46 23ZM112 22L89 38 107 52 130 48ZM96 68L76 81 87 108 105 93Z"/>
    <path fill="none" stroke-width="6" d="M27 19Q-20 100 82 119Q127 120 137 87"/>`],
  ['Барабан',80,57,`
    <path fill="#dd4866" d="M17 53V116Q78 143 143 116V53Z"/>
    <path d="M22 111L44 69 66 121 91 74 116 117 137 69" stroke="#ffdb6a" stroke-width="7" fill="none"/>
    <ellipse cx="80" cy="55" rx="65" ry="21" fill="#ffdc97"/>
    <path d="M36 22L108 54M122 16L66 54" stroke-width="7"/><circle cx="108" cy="54" r="8" fill="#6eddcf"/><circle cx="66" cy="54" r="8" fill="#6eddcf"/>`],
  ['Рюкзак',80,34,`
    <rect x="60" y="8" width="40" height="32" rx="12" stroke-width="9" fill="none"/>
    <rect x="17" y="68" width="126" height="56" rx="10" fill="#804db1"/>
    <rect x="31" y="23" width="98" height="109" rx="28" fill="#bb84ee"/>
    <rect x="43" y="76" width="74" height="47" rx="10" fill="#fa92bf"/>
    <path d="M44 89H117M100 89V103" fill="none"/>
    <path d="M80 67C28 35 81 35 80 48C90 32 129 38 80 67" fill="#fff3ad"/>`],
  ['Подушки',80,44,`
    <path fill="#ec7d91" d="M10 81Q66 67 148 72Q133 98 150 128Q79 110 9 132Q19 110 10 81Z"/>
    <path fill="#ffdf72" d="M25 25Q84 47 143 24Q127 62 143 91Q78 78 20 100Q37 60 25 25Z"/>
    <path fill="#ff9255" d="M65 47Q54 79 106 58Q77 97 52 70Q46 56 65 47Z"/>
    <path fill="white" d="M100 42L103 51 115 52 104 56 101 64 98 56 89 52 98 49Z"/>`],
  ['Ящик с кубиками',79,51,`
    <path fill="#a987ec" d="M15 66L20 26 66 31 61 68Z"/><path fill="#68c7c1" d="M49 55L89 8 126 55Z"/>
    <circle cx="123" cy="47" r="21" fill="#ff6964"/>
    <rect x="11" y="54" width="138" height="76" rx="10" fill="#ea9552"/>
    <path d="M12 73H147M14 107H146" stroke="#a2513b"/><rect x="57" y="81" width="46" height="14" rx="7" fill="#623749"/>`],
  ['Клубки',79,50,`
    <circle cx="80" cy="54" r="39" fill="#f27f98"/><circle cx="44" cy="77" r="34" fill="#b698f3"/><circle cx="114" cy="78" r="33" fill="#ffc355"/>
    <path d="M16 82Q43 38 66 64M45 28Q93 32 105 64M94 61L129 85" fill="none" stroke="#fff1d8"/>
    <path fill="#d48b52" d="M6 80H154L132 129H28Z"/>
    <path d="M21 95H139M31 112H129" stroke="#ffca76" stroke-width="7"/>`],
  ['Аквариум',80,39,`
    <path fill="#a5eaff" d="M37 25H123Q180 91 113 128H47Q-20 91 37 25Z"/>
    <path fill="#40bbd6" d="M23 56Q44 43 88 55T140 56Q161 99 112 127H47Q3 101 23 56Z"/>
    <path fill="#ff923e" d="M97 83Q56 42 39 85Q60 120 97 86L120 105V68Z"/><circle cx="59" cy="81" r="4"/>
    <ellipse cx="80" cy="24" rx="48" ry="9" fill="#d4ffff"/><path d="M30 64L28 79M32 91L37 101" stroke="white" stroke-width="6"/>`]
]

function choose(list){return list[Math.floor(Math.random()*list.length)]}
function shuffled(list){
  const copy=list.slice()
  for(let i=copy.length-1;i>0;i--){
    const j=Math.floor(Math.random()*(i+1))
    ;[copy[i],copy[j]]=[copy[j],copy[i]]
  }
  return copy
}
function playroom(l){
  const sky=['#89dcf6','#ffab83','#394379'][l]
  const wall=['#ffdfae','#ffd29d','#ab9dcc'][l]
  const floor=['#eeac70','#e9a47b','#a6809d'][l]
  return svg('0 0 1000 1000',`
    <defs>
      <pattern id="stripes" width="70" height="70" patternUnits="userSpaceOnUse"><rect width="34" height="70" fill="#fff" opacity=".14" stroke="none"/></pattern>
      <pattern id="boards" width="540" height="162" patternUnits="userSpaceOnUse"><path d="M0 0H540M0 81H540M85 0V81M353 81V162" stroke="#984852" stroke-width="3"/><path stroke="#fff1bc" d="M0 7H540M0 88H540M178 28h92m-113 0h5m206 107h90"/></pattern>
    </defs>
    <path fill="${wall}" d="M0 0H1000V1000H0Z"/><rect width="1000" height="435" fill="url(#stripes)" stroke="none"/>
    <path fill="${floor}" d="M0 417H1000V1000H0Z"/>
    <path fill="${floor}" stroke="none" d="M0 338H1000V1000H0Z"/>
    <rect y="338" width="1000" height="662" fill="url(#boards)" opacity=".37"/>
    <g transform="translate(0 11) scale(1 .78)">
    <path stroke="#884e50" fill="#ffefc3" d="M0 392H1000V420H0Z"/>
    <rect x="331" y="115" width="338" height="244" rx="26" stroke="#995350" stroke-width="10" fill="${sky}"/>
    <g id="sun"><circle cx="564" cy="205" r="44" stroke="none" fill="#fff5a2"/>
    ${l===2?'<circle cx="582" cy="189" r="42" stroke="none" fill="#394379"/>':''}
    </g><path fill="${l===2?'#60688b':'#81c498'}" stroke="none" d="M336 272Q394 206 509 278Q615 212 664 254V350H336Z"/>
    <path stroke="#fff4dd" stroke-width="13" d="M499 116V355M332 248H667"/>
    <path fill="#35a8aa" stroke="#4d4159" d="M310 102H410Q410 209 355 258L384 356H304Z M690 102H590Q590 209 645 258L616 356H696Z"/>
    <path d="M305 260H360M640 260H695" stroke-width="16" stroke="#ffce50"/>
    </g><path d="M0 75Q170 185 351 58T685 65T1000 63" fill="none" stroke="#985548"/>
    ${[54,128,208,277,728,802,881,960].map((x,i)=>'<path d="M'+x+' '+[105,125,124,101,94,115,113,89][i]+'l24 43 21-45Z" fill="'+['#f3776a','#ffd05f','#57bfa9','#ea90b7'][i%4]+'"/>').join('')}
    <ellipse cx="505" cy="758" rx="459" ry="211" fill="#934353" opacity=".32" stroke="none"/>
    <ellipse cx="500" cy="740" rx="457" ry="210" fill="${['#80d4c3','#ef90a2','#82a8d7'][l]}" stroke="#775468" stroke-width="5"/>
    <ellipse cx="500" cy="740" rx="429" ry="188" fill="none" stroke="#fff4c4" stroke-dasharray="14 12" stroke-width="7"/>
  `).replace('%3Csvg%20','%3Csvg%20preserveAspectRatio%3D%22none%22%20')
}

function hideAndSeek(onFound){
  const seeker=onFound?other:player
  const hiddenCat=onFound?player:other
  stage.className='seek'
  document.body.style.backgroundImage='url("'+playroom(level)+'")'
  document.body.style.backgroundSize='100% 100%'
  session.signal.addEventListener('abort',()=>document.body.style.backgroundSize='')
  goal=onFound?1:4+level
  meter()
  const area=make('div','den',50,50)
  const hero=toy(seeker,50,89,'min(25vw,19vh)','Подсказать, где '+names[hiddenCat])
  hero.className='detective'
  hero.firstChild.className='art'
  hero.firstChild.dataset.file=seeker
  const lens=inside(hero,'span','lens')
  lens.ariaHidden=true
  let chosen,previous,spots=[],busy=false,drag,hintId=0
  const count=[8,11,15][level]
  function arrange(){
    const w=area.clientWidth,h=area.clientHeight
    const ratio=w/h
    // Reserve a gap in the middle of the front row for the detective.
    const rows=ratio>1.3?[[4,4],[6,5],[5,6,4]][level]:
      ratio>.76?[[3,3,2],[4,4,3],[5,5,5]][level]:
      [[3,3,2],[3,3,3,2],[4,4,4,3]][level]
    const band=h*.77/rows.length
    let index=0
    rows.forEach((columns,row)=>{
      const front=row===rows.length-1
      const gap=front?Math.min(w*.29,h*.245):0
      const cell=(w*.97-gap)/columns
      const split=Math.ceil(columns/2)
      const leftCount=front?split:columns
      for(let j=0;j<columns;j++){
        const right=front&&j>=leftCount
        const dx=front?(w*.97-gap)/2/(right?columns-split:leftCount):cell
        const x=w*.015+(right?(w*.97+gap)/2:0)+(j+.5-(right?leftCount:0))*dx
        const item=spots[index++]
        const width=Math.min(dx*.95,band*1.03)*item.zoom
        const y=h*.196+band*(row+.89+item.dy)
        Object.assign(item.el.style,{
          width:width+'px',height:(width*.875)+'px',
          left:(x+dx*item.dx)+'px',top:y+'px'
        })
      }
    })
  }
  const observer=new ResizeObserver(arrange)
  session.signal.addEventListener('abort',()=>observer.disconnect())
  function hint(){
    if(busy||locked)return
    sound.voice('trill',hiddenCat)
    const id=++hintId,el=chosen.el
    el.classList.add('look')
    move(hero,{rotate:['0deg','-12deg','7deg','0deg']},480)
    later(()=>{if(id===hintId)el.classList.remove('look')},1600)
  }
  function next(){
    busy=false
    hero.hidden=false
    hero.firstChild.src=art(seeker)
    area.replaceChildren()
    const previousName=chosen?.el.ariaLabel
    spots=shuffled(furniture).slice(0,count).map(([name,x,y,body])=>{
      const el=make('button','hideout',0,0,'',area)
      el.ariaLabel=name
      const prop=make('img','furnishing',0,0,'',el)
      prop.alt=''
      prop.src=svg('0 0 160 140',body)
      el.style.setProperty('--anchor',pct(x/1.6))
      el.style.setProperty('--rim',pct(y/1.4))
      const item={el,dx:rand(-.04,.04),dy:rand(-.052,.065),zoom:rand(.83,1)}
      el.onclick=()=>inspect(item)
      return item
    })
    arrange()
    const candidates=spots.filter(({el})=>el.ariaLabel!==previousName&&
      (!previous||Math.hypot((el.offsetLeft-previous.x)/area.clientWidth,(el.offsetTop-previous.y)/area.clientHeight)>.27))
    chosen=choose(candidates.length?candidates:spots)
    const clue=inside(chosen.el,'span','clue')
    const tail=Math.random()<.42
    clue.classList.add(tail?'striped':'ears','difficulty'+level)
    const bit=make('img','',0,0,'',clue)
    bit.src=art(tail?'tail'+Number(hiddenCat==='silly'):hiddenCat)
    bit.alt=''
    const current=chosen
    later(()=>{if(current===chosen&&!busy)lens.classList.add('nudge')},8500)
    lens.classList.remove('nudge')
  }
  function inspect(item){
    if(locked||busy||drag||item.el.disabled)return
    sound.fx('rustle')
    const el=item.el
    busy=true
    if(item!==chosen){
      el.disabled=true
      el.classList.add('checked')
      const surprise=inside(el,'img','surprise')
      surprise.src=src('prop'+Math.floor(rand(0,4)))
      surprise.alt=''
      move(el.firstChild,{rotate:['0deg','-11deg','10deg','0deg']},420)
      react(1)
      later(()=>{busy=false},470)
      later(()=>surprise.remove(),1000)
      return
    }
    previous={x:el.offsetLeft,y:el.offsetTop}
    sound.voice('meow',hiddenCat)
    el.classList.add('caught')
    el.querySelector('.clue').remove()
    hero.hidden=true
    const friends=inside(el,'span','friends')
    for(const f of [player,other]){
      const img=make('img','',0,0,'',friends)
      img.src=art(f,0)
      img.alt=''
    }
    react(0)
    if(onFound)onFound()
    else later(()=>{if(!hit())next()},1390)
  }
  hero.onpointerdown=e=>{
    if(busy||drag||locked)return
    hero.setPointerCapture(e.pointerId)
    drag={id:e.pointerId,x:e.clientX,y:e.clientY}
  }
  hero.onpointermove=e=>{
    if(drag?.id!==e.pointerId)return
    sound.fx('step')
    hero.style.transform='translate('+(e.clientX-drag.x)+'px,'+(e.clientY-drag.y)+'px)'
  }
  hero.onpointerup=e=>{
    if(drag?.id!==e.pointerId)return
    const tap=Math.hypot(e.clientX-drag.x,e.clientY-drag.y)<10
    drag=null
    hero.style.transform=''
    if(tap)return hint()
    const target=document.elementsFromPoint(e.clientX,e.clientY)
    const item=spots.find(s=>target.includes(s.el))
    if(item)inspect(item)
  }
  hero.onlostpointercapture=()=>{hero.style.transform='';drag=null}
  hero.onclick=e=>{if(!e.detail)hint()}
  next()
  observer.observe(area)
}

function inside(parent,tag,cls){
  const el=document.createElement(tag)
  el.className=cls
  parent.append(el)
  return el
}
function hideCover(friend){
  return svg('0 0 230 216','<image x="45" y="0" width="140" height="154" href="'+art(friend)+'"/><g transform="translate(34 70)">'+furniture[0][3]+'</g><g transform="translate(2 101) scale(.8)">'+furniture[5][3]+'</g><g transform="translate(126 118) scale(.66)">'+furniture[4][3]+'</g>')
}
function cupShape(){
  return `<defs>
    <linearGradient id="glass"><stop stop-color="#b3244e"/><stop offset=".2" stop-color="#ff656a"/><stop offset=".52" stop-color="#ff534b"/><stop offset="1" stop-color="#b52551"/></linearGradient>
  </defs>
  <path d="M37 24Q80 13 123 24L144 141Q82 161 16 141Z" fill="url(#glass)" stroke-width="5"/>
  <path d="M32 53Q80 65 128 53L131 66Q79 80 29 66Z" fill="#ffcc58" stroke-width="3"/>
  <path d="M43 40L30 124" stroke="#fff8da" opacity=".54" stroke-width="7"/>
  <ellipse cx="80" cy="24" rx="43" ry="12" fill="#ff9a8b"/>
  <ellipse cx="80" cy="24" rx="30" ry="6" fill="#d24256" stroke="none"/>
  <path d="M12 133Q80 148 148 133Q156 141 148 149Q80 165 12 149Q4 140 12 133Z" fill="#ffe584"/>
  <g fill="#fff3c9" stroke="none">
    <path d="M61 111Q80 84 99 111Q111 130 81 123Q49 130 61 111"/>
    <ellipse cx="55" cy="99" rx="6" ry="9" transform="rotate(-27 55 99)"/>
    <ellipse cx="105" cy="99" rx="6" ry="9" transform="rotate(27 105 99)"/>
    <ellipse cx="72" cy="89" rx="6" ry="9"/><ellipse cx="88" cy="89" rx="6" ry="9"/>
  </g>`
}
function cupCover(){
  return svg('0 0 345 194',[0,2,1].map(i=>'<g transform="translate('+(i*101)+' '+(i===1?22:0)+') scale('+(i===1?1:.86)+')">'+cupShape()+'</g>').join(''))
}

function cups(automatic=false){
  goal=3+level
  meter()
  stage.className='cups'
  const perch=make('div','perch',34,28)
  const opponent=picture(other,34,28,'min(25vw,23vh)')
  make('div','table',50,76)
  make('div','tray',50,65)
  const seeker=picture(player,50,89,'min(30vw,19vh)')
  const snack=picture('food0',50,65,'min(18vw,16vh)')
  snack.classList.add('snack')
  const begin=make('button','action shuffle',72,89,'▶')
  begin.ariaLabel='Перемешать стаканы'
  const labels=['Левый стакан','Средний стакан','Правый стакан']
  const positions=[18,50,82]
  const glass=svg('0 0 160 160',cupShape())
  const items=positions.map(x=>{
    const el=make('button','cup',x,62)
    const img=make('img','',0,0,'',el)
    img.src=glass
    img.alt=''
    el.onclick=()=>guess(el)
    return el
  })
  let winner,ready=false,misses=0,last=-1
  function pose(emotion){
    opponent.src=art(other,emotion)
    move(opponent,{rotate:['0deg','-10deg','8deg','0deg']},540)
  }
  function place(){
    items.forEach((el,i)=>{
      at(el,positions[i],62)
      el.ariaLabel=labels[i]
      el.style.zIndex=''
    })
  }
  function present(autoShuffle){
    ready=false
    perch.hidden=false
    react(2)
    at(opponent,34,28)
    pose(2)
    place()
    items.forEach(el=>{el.disabled=true;el.classList.add('lift')})
    winner=choose(items.filter((el,i)=>i!==last))
    snack.src=src('food'+Math.floor(rand(0,2)))
    snack.hidden=false
    at(snack,positions[items.indexOf(winner)],66)
    snack.classList.add('shine')
    begin.hidden=false
    begin.onclick=e=>{
      if(begin.hidden)return
      begin.hidden=true
      if(e)sound.fx('tap')
      later(()=>sound.fx('clink'),420)
      items.forEach(el=>el.classList.remove('lift'))
      snack.classList.remove('shine')
      later(()=>{
        at(opponent,50,35)
        perch.hidden=true
        snack.hidden=true
        mix([2,4,6][level]+hits%2,null)
      },590)
    }
    if(autoShuffle)later(begin.onclick,3000)
  }
  function mix(remaining,previous){
    if(!remaining){
      sound.fx('spark')
      at(snack,positions[items.indexOf(winner)],66)
      items.forEach(el=>el.disabled=false)
      ready=true
      stage.classList.add('pick')
      return
    }
    const pairs=[[0,1],[1,2],[0,2]]
    const first=!previous
    const pair=choose(pairs.filter(([a,b])=>{
      if(first)return items[a]===winner||items[b]===winner
      return a!==previous[0]||b!==previous[1]
    }))
    const [a,b]=pair
    const fake=level===2&&remaining===3&&!misses&&motion
    const speed=[1600,1340,1140][level]+Math.min(3,misses)*200
    const time=speed+(b-a-1)*180
    sound.fx('slide')
    ;[a,b].forEach((index,n)=>{
      const el=items[index]
      const from=pct(positions[index]),to=pct(positions[n?a:b])
      el.style.zIndex=n?'2':'3'
      const mid={left:pct((positions[a]+positions[b])/2),top:motion?(n?'49%':'75%'):'62%',scale:motion?(n?.83:1.09):1}
      const path=[{left:from,top:'62%',scale:1},mid,{left:fake?from:to,top:'62%',scale:1}]
      el.animate(path,{duration:time,easing:'ease-in-out',fill:'forwards'})
    })
    later(()=>{
      items[a].getAnimations().forEach(anim=>anim.cancel())
      items[b].getAnimations().forEach(anim=>anim.cancel())
      if(!fake)[items[a],items[b]]=[items[b],items[a]]
      place()
      sound.fx('clink')
      later(()=>mix(remaining-1,pair),160)
    },time)
  }
  function guess(picked){
    if(!ready||locked)return
    ready=false
    stage.classList.remove('pick')
    items.forEach(el=>el.disabled=true)
    const right=picked===winner
    last=items.indexOf(winner)
    snack.hidden=false
    picked.classList.add('lift')
    sound.fx('clink')
    perch.hidden=false
    at(opponent,34,28)
    pose(right?1:0)
    react(right?0:1)
    if(right){
      misses=0
      burst(positions[last],58,'✨')
      later(()=>{
        snack.classList.add('eaten')
        sound.fx('crunch')
        at(snack,50,89)
        move(seeker,{scale:[1,1.18,1]},480)
      },610)
    }else{
      misses++
      later(()=>{sound.fx('clink');winner.classList.add('lift');snack.classList.add('shine')},710)
    }
    later(()=>{
      if(right&&hit())return
      snack.classList.remove('eaten')
      present(right)
    },right?1500:2400)
  }
  present(automatic)
}

// A shared playroom retains the arrangement when switching cats.
const rewards=[
  'run0','run1','prop0', 'sock','prop3',4, 0,10,6,
  5,15,12, 'prop1',14,7, 'food0','food1',17,
  1,16,2, 13,'face0','face3', 'smile0','smile1',11,
  9,3,8, 'tail0','tail1','prop2', 'cup','mashka','silly',
  'lens','toy1','toy3','light','toy6','toy5','toy2','toy4','bow',...Array.from({length:51},(_,n)=>n)
]
function stickerArt(id){
  const key=rewards[id]
  if(id>=45)return bonusSticker(id-45)
  if(id>=36)return key.startsWith('toy')?playthings[+key.slice(3)].url:discoveryCover(key)
  if(typeof key==='number')return svg('0 0 160 140',furniture[key][3])
  return key==='cup'?cupCover():art(key,0)
}
let stickers={}
try{
  stickers=JSON.parse(localStorage.getItem('playroom')||'{}')
  for(let i=0;i<rewards.length/3;i++){
    for(const name of Object.keys(names)){
      const n=localStorage.getItem('win-'+name+i)?3:Number(localStorage.getItem('round-'+name+i))
      for(let j=0;j<Math.min(n,3);j++)stickers[i*3+j]??=null
    }
  }
}catch{}
function saveStickers(){
  try{localStorage.setItem('playroom',JSON.stringify(stickers))}catch{}
}
function unlockSticker(game,step){
  stickers[game*3+step]??=null
  saveStickers()
}
function stickerRoom(){
  reset()
  sound.fx('spark')
  mode=games.length
  stage.hidden=false
  stage.className='album'
  document.body.style.backgroundImage='url("'+playroom(0)+'")'
  document.body.style.backgroundSize='100% 100%'
  session.signal.addEventListener('abort',()=>document.body.style.backgroundSize='')
  const strip=make('div','stickerStrip',50,89)
  const total=Object.keys(stickers).length
  make('div','tally',50,8,'★ '+total+' / '+rewards.length)
  function put(button,x,y){
    x=Math.min(90,Math.max(10,x))
    y=Math.min(71,Math.max(21,y))
    at(button,x,y)
    stickers[button.dataset.id]=[x,y]
  }
  function placeSticker(id,x,y){
    const button=make('button','stuck',x,y)
    button.dataset.id=id
    button.ariaLabel='Наклейка '+(id+1)
    button.innerHTML='<img alt="" src="'+stickerArt(id)+'">'
    put(button,x,y)
    return button
  }
  for(const [id,coords] of Object.entries(stickers)){
    if(coords)placeSticker(+id,...coords)
  }
  let drag
  function begin(e,id,el){
    if(drag||!e.isPrimary)return
    sound.fx('rustle')
    stage.setPointerCapture(e.pointerId)
    drag={id,pointer:e.pointerId,x:e.clientX,y:e.clientY,el}
    if(el)stage.append(el)
  }
  stage.onpointerdown=e=>{
    const button=e.target.closest('.stuck')
    if(button)begin(e,+button.dataset.id,button)
  }
  stage.onpointermove=e=>{
    if(!drag||drag.pointer!==e.pointerId)return
    const r=stage.getBoundingClientRect()
    const x=(e.clientX-r.left)*100/r.width,y=(e.clientY-r.top)*100/r.height
    if(!drag.el&&y<79){
      drag.el=stage.querySelector('.stuck[data-id="'+drag.id+'"]')||placeSticker(drag.id,x,y)
      stage.append(drag.el)
    }
    if(drag.el){
      put(drag.el,x,y)
      drag.el.classList.toggle('packing',y>81)
    }
  }
  stage.onlostpointercapture=()=>{
    if(!drag)return
    sound.fx('bubble')
    if(!drag.el){
      const el=stage.querySelector('.stuck[data-id="'+drag.id+'"]')
      if(el){stage.append(el);move(el,{scale:[1,1.4,1]},550)}
      else placeSticker(drag.id,rand(24,76),rand(28,66))
    }else if(drag.el.classList.contains('packing')){
      drag.el.remove()
      stickers[drag.id]=null
    }
    saveStickers()
    drag=null
  }
  const pages=Math.ceil(rewards.length/4)
  let page=0
  function display(){
    sound.fx('tap')
    strip.replaceChildren()
    const back=make('button','page',0,0,'‹',strip)
    back.ariaLabel='Назад'
    back.onclick=()=>{page=(page+pages-1)%pages;display()}
    const ids=rewards.map((_,i)=>i).sort((a,b)=>Number(b in stickers)-Number(a in stickers))
    for(const id of ids.slice(page*4,page*4+4)){
      const b=make('button','decal',0,0,'',strip)
      b.disabled=!(id in stickers)
      b.ariaLabel=(b.disabled?'Открыть в игре ':'Наклейка из игры ')+games[Math.floor(id/3)][0]
      b.innerHTML='<img alt="" src="'+stickerArt(id)+'">'
      b.onpointerdown=e=>begin(e,id,null)
      b.onclick=e=>{
        if(e.detail)return
        const el=stage.querySelector('.stuck[data-id="'+id+'"]')
        if(el){stage.append(el);move(el,{scale:[1,1.4,1]},550)}
        else{placeSticker(id,rand(24,76),rand(28,66));saveStickers()}
      }
    }
    const next=make('button','page',0,0,'›',strip)
    next.ariaLabel='Вперёд'
    next.onclick=()=>{page=(page+1)%pages;display()}
  }
  display()
  if(!total){
    const gift=make('button','emptyAlbum',50,47,'🎁')
    gift.ariaLabel='Сыграть и получить первую наклейку'
    gift.onclick=()=>start(2)
  }
}
