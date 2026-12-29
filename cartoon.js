// Self-contained SVG puppets. All joints use the drawing's local coordinates.
const drawings=new Map()
function svg(view,body,css=''){
  return 'data:image/svg+xml;charset=utf-8,'+encodeURIComponent(`<svg xmlns="http://www.w3.org/2000/svg" viewBox="${view}" stroke="#42243a" stroke-width="4" stroke-linecap="round" stroke-linejoin="round"><style>${css}@media(prefers-reduced-motion:reduce){*{animation:none!important}}</style>${body}</svg>`)
}
function puppet(id,pose='sit',emotion=2,dx=0,dy=0){
  const silver=!!id
  const fur=silver?'#aab7ca':'#fb942f', dark=silver?'#626482':'#bd4b27', light=silver?'#fff9f4':'#ffdf9a'
  const iris=silver?'#ffc248':'#8fc943', side=pose==='run'
  const paw=(x,y,n)=>`<g transform="translate(${x} ${y})"><g class="leg l${n}"><path fill="${fur}" d="M-14 0Q-20 27 -12 47L12 47Q19 27 14 0"/><path fill="${light}" d="M-16 38C-34 61 19 64 18 48Q18 32 -16 38Z"/><path fill="none" stroke-width="2.5" d="M-7 55l2-8m8 9 2-8"/></g></g>`
  const half=s=>`<g transform="translate(120 0) scale(${s} 1)">
    <g class="ear"><path fill="${fur}" d="M24 62Q43 30 74 13L78 3 81 20 89 9 83 29Q88 54 72 88Z"/><path fill="#ff9e99" stroke-width="2" d="M43 57L73 29 69 73Z"/><path fill="${light}" stroke="none" d="M49 73L61 48 62 62 72 54 66 77Z"/></g></g>`
  const eye=s=>`<g transform="translate(${120+s*31} 94) rotate(${s*5})">
    ${emotion===0?'<path fill="none" stroke-width="7" d="M-20 4Q0 -21 20 4"/>':`<g class="blink"><ellipse fill="white" rx="25" ry="${emotion===1?30:25}"/><g transform="translate(${dx} ${dy})"><circle fill="${iris}" cx="${side?7:-s*4}" r="18" stroke-width="2"/><circle fill="#281933" cx="${side?8:-s*4}" r="${emotion===1?15:dx||dy?13:11}" stroke="none"/><circle cx="-5" cy="-8" r="6" fill="white" stroke="none"/></g></g>`}
    <path d="M-16 -32Q-4 -39 10 -32" transform="rotate(${emotion===1?15*s:-16*s})" fill="none" stroke-width="5"/></g>`
  const grin=pose==='smile'
  const mouth=grin?`<path fill="#762644" d="M63 129 Q119 144 177 129Q174 184 120 183Q69 183 63 129"/><path fill="white" d="M64 129Q120 139 176 129L171 149Q120 160 69 149ZM78 162Q120 170 162 162Q154 182 120 182Q86 182 78 162Z"/><path stroke-width="2" d="M95 134v18m25-17v18m25-19v18m-44 15v11m19-11v13m19-13v11"/>`:emotion===1?'<ellipse cx="120" cy="142" rx="12" ry="15" fill="#792341"/>':emotion===0?'<path fill="#892547" d="M96 130Q120 139 144 130Q142 165 120 165Q98 164 96 130Z"/><ellipse cx="120" cy="155" rx="14" ry="10" fill="#ff8597" stroke-width="2"/>':'<path d="M97 127Q106 140 120 127Q136 140 146 124" fill="none"/>'
  const head=`<g class="head">${half(1)+half(-1)}
  <path fill="${fur}" d="M46 69Q120 13 194 69L205 94 222 100 207 113 225 119 201 138 208 145Q166 ${grin?210:176} 120 ${grin?198:177}Q74 176 32 145L39 138 15 119 33 113 18 100 35 94Z"/>
  <path fill="${dark}" stroke="none" d="M91 48L103 69 104 44 117 70 128 43 135 69 151 48Q120 36 91 48M34 93L65 108 31 104M206 93L175 108 209 104"/>
  <path fill="${light}" stroke="none" d="M46 117Q76 127 120 108Q164 127 194 117Q183 ${grin?194:172} 120 ${grin?195:174}Q57 163 46 117"/>
  ${eye(-1)+eye(1)}
  <path fill="#ff8488" d="M108 116Q120 110 132 116Q120 137 108 116Z"/>
  ${mouth}
  <path class="whiskers" stroke-width="2.5" fill="none" d="M76 124L9 112M75 132L5 140M164 124L231 112M165 132L235 140"/>
  <path stroke="#ff8679" stroke-width="6" d="M57 116l8 2m110 0 8-2"/></g>`
  const tail=`<g class="tail"><path fill="${fur}" d="M85 241Q-8 269 17 166Q21 144 10 119L27 127 31 110Q76 140 56 189Q43 223 85 214Z"/><path fill="${dark}" stroke="none" d="M18 168L60 148 60 162ZM16 185L56 173 51 187Z"/></g>`
  const sitting=`${tail}<ellipse cx="122" cy="203" rx="70" ry="54" fill="${fur}"/><path fill="${light}" d="M63 158Q120 127 178 158L155 206 146 194 119 224 94 195 88 206Z"/>${paw(90,198,0)+paw(151,198,1)+head}`
  const run=`<g transform="translate(2 -64)"><g transform="rotate(-52 84 225)">${tail}</g>${paw(108,186,0)+paw(208,186,1)}<ellipse fill="${fur}" cx="151" cy="183" rx="99" ry="43"/>${paw(91,186,1)+paw(184,186,0)}<g transform="translate(151 57) scale(.8)">${head}</g></g>`
  return svg(side?'0 0 348 194':grin?'0 0 240 210':'0 0 240 264',side?run:grin?head:sitting,`
  .blink{animation:blink 3.2s infinite}.ear{transform-origin:60px 67px;animation:ear 2.6s infinite}
  .head{transform-origin:120px 159px;animation:nod ${side?'.28':'2.3'}s ease-in-out infinite alternate}
  .tail{transform-origin:77px 225px;animation:wag .84s ease-in-out infinite alternate}
  .leg{transform-origin:0 0;animation:kick ${side?'.19':'1.4'}s ease-in-out infinite alternate}.l1{animation-direction:alternate-reverse}
  .whiskers{transform-origin:120px 125px;animation:tickle 1.7s ease-in-out infinite alternate}.head>g:nth-child(2) .ear{animation-delay:-.36s}
  @keyframes tickle{to{transform:scale(1.03,.82) rotate(2deg)}}
  @keyframes blink{0%,91%,98%,100%{transform:scaleY(1)}95%{transform:scaleY(.04)}}
  @keyframes ear{0%,78%,100%{transform:rotate(0)}84%{transform:rotate(15deg)}91%{transform:rotate(-8deg)}}
  @keyframes nod{to{transform:${grin?'translateY(1px)':emotion===1?'translateY(-9px) rotate(7deg)':'rotate(-3deg) translateY(3px)'}}}
  @keyframes wag{to{transform:rotate(18deg)}}
  @keyframes kick{from{transform:rotate(${side?-70:-3}deg)}to{transform:rotate(${side?68:5}deg) translateY(${side?0:-6}px)}}`)
}
function art(file,emotion=2){
  const key=file+emotion
  if(!drawings.has(key)){
    let url=src(file)
    if(file==='mashka'||file==='silly')url=puppet(+(file==='silly'),'sit',emotion)
    if(/^(run|leap|smile)/.test(file))url=puppet(+file.slice(-1),file.startsWith('smile')?'smile':'run',emotion)
    if(file.startsWith('tail')){
      const grey=file.endsWith('1')
      url=svg('0 0 120 140',`<path fill="${grey?'#b8c2db':'#ff9928'}" d="M19 137Q-7 87 49 64T78 7L94 14 96 5Q145 55 84 91Q57 106 64 137Z"/><path stroke="${grey?'#687295':'#d65425'}" d="M20 111L60 122M31 87L65 102M61 65L86 85M83 47L106 58" stroke-width="11"/>`)
    }
    if(file==='sock')url=svg('0 0 100 148','<path fill="#ff575e" d="M12 2H69V85Q107 102 91 128Q82 145 56 134L24 118Q12 112 12 96Z"/><path stroke="#fff4c9" stroke-width="13" d="M20 42H61M20 68H61M45 119L58 92"/><path fill="#ffcc47" d="M76 90Q111 106 87 134Q75 146 54 134ZM13 84Q39 83 34 122Q9 116 13 84Z"/><rect x="7" y="3" width="69" height="22" rx="8" fill="#ffca4b"/>')
    drawings.set(key,url)
  }
  return drawings.get(key)
}
function scenery(place){
  const key='room:'+place
  if(drawings.has(key))return drawings.get(key)
  const night=place==='bed',bath=place==='bath',kitchen=place==='kitchen'
  const color=night?'#635a9e':bath?'#99e3df':kitchen?'#ffde91':'#ffb890'
  const wood='<pattern id="wood" width="360" height="90" patternUnits="userSpaceOnUse"><path fill="#f3b475" stroke="#cf825e" d="M0 0H360V90H0Z"/><path stroke="#ffd699" d="M0 6H360M24 28h55m138 25h88"/><ellipse cx="153" cy="69" rx="33" ry="5" stroke="#db945d" fill="none"/></pattern>'
  const quilt='<pattern id="quilt" width="128" height="128" patternUnits="userSpaceOnUse"><path fill="#807dd0" stroke="none" d="M0 0H128V128H0Z"/><path d="M64 0L128 64 64 128 0 64Z" fill="none" stroke="#afa2eb" stroke-width="3" stroke-dasharray="6 6"/><path d="M64 44L69 59 84 64 69 69 64 84 59 69 44 64 59 59Z" fill="#ffe195" stroke="none"/></pattern>'
  const win=`<g transform="translate(662 205)"><rect width="264" height="260" rx="31" fill="${night?'#34326b':'#86daf5'}" stroke="#fff4d8" stroke-width="20"/>${night?'<path fill="#ffe680" stroke="none" d="M89 36a43 43 0 1 0 25 57Q59 99 89 36"/>':'<g class="cloud" stroke="none" fill="#fffdf3"><ellipse cx="100" cy="91" rx="81" ry="24"/><circle cx="87" cy="73" r="32"/><circle cx="132" cy="80" r="24"/></g>'}<path d="M0 132H264M132 0V260" stroke="#fff4d8" stroke-width="14"/><path fill="${night?'#ab77c7':'#f57970'}" d="M-21 -12H53Q55 132 12 171L38 266H-23ZM285 -12H211Q209 132 252 171L226 266H287Z"/></g>`
  const sofa=`<g transform="translate(800 580) scale(${place==='sofa'?2.9:1}) translate(-300 -200)"><rect x="17" width="570" height="310" rx="90" fill="#258b90"/><rect x="34" y="12" width="535" height="230" rx="80" fill="#55c9bc"/><path fill="none" stroke="#359d9d" d="M74 30L285 224M243 18L469 227M371 19L543 174M523 37L322 226M374 25L158 224M238 22L57 176"/><rect x="25" y="196" width="550" height="92" rx="42" fill="#80dfc6"/><rect x="-32" y="136" width="120" height="178" rx="53" fill="#34adac"/><rect x="513" y="136" width="120" height="178" rx="53" fill="#34adac"/></g>`
  let objects=sofa
  if(bath)objects='<path d="M0 0H1600V900H0Z" fill="url(#tile)" stroke="none"/><path fill="#d8effa" d="M365 558H1235Q1210 839 1084 848H516Q390 839 365 558Z"/><rect x="330" y="531" width="940" height="72" rx="36" fill="#fffdf4"/>'
  if(kitchen)objects='<path fill="#64c8aa" d="M0 391H1600V590H0Z"/><path stroke="#fffae8" stroke-width="28" d="M0 389H1600"/><path fill="#e4594c" d="M946 371Q945 263 1026 274L1096 246 1068 309 1064 372Z"/><path fill="url(#wood)" d="M0 513H1600V910H0Z"/>'
  if(night)objects='<rect x="285" y="241" width="1030" height="498" rx="166" fill="#b46dae"/><rect x="464" y="296" width="325" height="209" rx="65" fill="#ffb5c7"/><rect x="815" y="296" width="325" height="209" rx="65" fill="#ffc1cf"/><path fill="url(#quilt)" d="M0 383Q423 332 830 367T1600 382V910H0Z"/>'
  const url=svg('0 0 1600 900',`<defs>${wood+quilt}<pattern id="tile" width="90" height="90" patternUnits="userSpaceOnUse"><rect width="90" height="90" rx="10" stroke="#d3fff2" fill="#92dcd6"/></pattern></defs><rect width="1600" height="900" fill="${color}" stroke="none"/><g stroke="#754058" stroke-width="6">${bath?'':win}<rect y="603" width="1600" height="300" fill="url(#wood)"/>${objects}</g>`,'.cloud{animation:drift 9s infinite alternate}@keyframes drift{to{transform:translateX(65px)}}')
  drawings.set(key,url)
  return url
}
