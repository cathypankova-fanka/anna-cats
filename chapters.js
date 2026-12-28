// Every story has two interludes. Props double as picture instructions and film props.
const stories=[
 ['Меняй дорожки и перепрыгивай коробки','mouse box star robot sock t2','path','dash','Срежь путь к мышке','Обгони мышек','Мышка обогнала всех!'],
 ['Поймай пятки под одеялом','sock f14 t0 t2 t4 f4','pairs','peek','Что под подушкой?','Пятки прячутся!','А носок-то мой!'],
 ['Ищи хвост или ушки за вещами','friend f6 f0 f4 f8 box','peek','path','Кто выглянул?','К тайнику за коробками','Так меня не видно?'],
 ['Оставляй следы нужного цвета','paw flower t3 t0 t6 star','trace','mirror','Обведи лапками','Повтори отпечатки','Я тоже художник!'],
 ['Проведи лапой по дивану за мышкой','mouse f0 wool t4 paw f14','dash','trace','Поймай мышек','Процарапай узор','Вот теперь красиво!'],
 ['Хватай еду, когда никто не смотрит','cheese cookie fish t7 t1 flower','sort','peek','Разбери всё со стола','Лови сыр!','Это сыр сам прыгнул!'],
 ['Помоги коту принять ванну','t7 soap sponge shower towel drop','pairs','sort','Собери пары для ванны','Разложи банные вещи','Дождик в ванной!'],
 ['Расчеши кота и повтори причёску','t0 crown hat flower glasses t4','sort','mirror','Разбери украшения','Запомни наряд','Всё на голову!'],
 ['Обработай каждый зубик','brush probe mirrorTool waterTool sparkleTool drop','pairs','trace','Собери набор врача','Наведи блеск','Ослепительная улыбка!'],
 ['Веди кота под падающими рыбками','fish cheese cookie t7 t8 t2','dash','sort','Рыбки уплывают','Разнеси обед','И ещё одну!'],
 ['Лови хвостик под одеялом','tailX f14 sock t4 t1 t2','peek','trace','Найди хвост','Куда вильнул хвост?','А это чей хвост?'],
 ['Следи за стаканом со вкусняшкой','jar cookie star cheese fish t2','mirror','pairs','Запомни порядок','Что под стаканами?','А у меня два!'],
 ['Води лупой и ищи игрушки с картинки','t0 t1 t2 t3 t4 t5','pairs','dash','Найди близнецов','Лови беглецов','Огромная мышь!'],
 ['Освети обоих котов фонариком','friend lamp star t6 t7 f4','path','peek','Иди к свету','Кто в темноте?','Я светлячок!'],
 ['Води бантиком по следам лапок','t0 wool t4 t2 mouse t6','trace','dash','Распутай ленту','Догони бантики','Бантик поймал меня!'],
 ['Управляй пылесосом пальцем','robot wool t1 t4 sock t2','path','sort','Проедь между вещами','Разбери находки','Самый быстрый диван!'],
 ['Смахни вещи в корзинку по порядку','vase flower t2 t6 t4 t7','sort','mirror','Всё по местам','Что упадёт первым?','Я только лапкой!'],
 ['Тяни бумагу к лапке','roll paw wool t0 sock box','trace','path','Намотай узор','Разнеси рулоны','Я пушистая мумия!'],
 ['Лови бабочку на шторе','t8 curtain t4 flower t0 t6','dash','path','Стая бабочек','К самой верхушке','Лечу за бабочкой!'],
 ['Разрой землю, посади и полей цветы','flower worm pot drop t8 plant','peek','sort','Поймай цветочки','Всё для сада','Усы проросли!'],
 ['Поворачивай коробки, соедини тоннель','tube box bridge f6 mouse star','path','pairs','Найди выход','Парные тоннели','Кажется, я поезд!'],
 ['Прыгай на островки за рыбкой','fish volcano f14 f7 box star','path','mirror','Найди мостики','Повтори прыжки','Лава щекочется!'],
 ['Добавляй и убирай шарики, лови звёзды','balloon cloud star t8 t4 t6','trace','dash','Лети по петлям','Поймай шарики','Кот на орбите!'],
 ['Отнеси сыр в норку, прячься от котов','cheese mouse tube box f6 friend','peek','path','Где мой сыр?','Проберись к сыру','Мышка угостила!'],
 ['Поймай нужную рыбку и тяни наверх','fish t7 drop star t6 worm','dash','pairs','Лови рыбок','Двойной улов','Кто кого поймал?'],
 ['Поверни кота лапками вниз и найди домик','jar box pot f6 f1 f2','sort','pairs','Подбери домики','Одинаковые укрытия','Усы не влезли!'],
 ['Меняй клубки местами, распутай нитки','wool t0 t4 t2 t6 mouse','trace','path','Протяни нитку','Найди конец нитки','Новый свитер!'],
 ['Запомни картинки и повтори по порядку','paw t0 t2 t4 t6 t7','pairs','mirror','Найди пары','Танец лапок','А так умеешь?'],
 ['Запомни комнату и найди изменения','lamp f3 f10 vase f0 f11','mirror','peek','Как всё стояло?','Лампа убежала','Всё вверх дном!'],
 ['Строй по картинке и зови котов','castle bridge f6 tube f7 f15','pairs','path','Найди детали','Дорога к башне','Король коробок!'],
 ['Наряди котов и сфотографируй улыбки','camera hat crown t0 glasses flower','sort','peek','Разложи костюмы','Лови фотоаппарат','В кадре хвост!'],
 ['Замеси тесто, вырежи печенье и укрась','cookie pin oven star fish flower','trace','mirror','Обведи глазурью','Повтори украшения','Печенье размером с кота!']
]
function storyProps(i){
  return stories[i][1].split(' ').map(key=>key==='friend'?other:key==='tailX'?'tail'+(1-cat):key)
}
const extraTips={
 path:'Веди кота по дорожке к флажку. Собери все подарки.',
 trace:'Веди лапку по светящимся точкам.',
 mirror:'Запомни, что загорится, и нажми в том же порядке.',
 pairs:'Переворачивай картинки и найди все пары.',
 sort:'Перетащи картинку к такой же.',
 dash:'Лови то, что на картинке сверху.',
 peek:'Лови то, что на картинке, пока оно не спряталось.'
}
function extraChapter(){
  const hard=level===1.5,story=stories[mode],kind=story[hard?3:2],props=storyProps(mode)
  const title=story[hard?5:4]
  adventure(kind==='pairs'?2:3,({field,node,img,button,guide,win,fx,feel,oops,delay,round,live,animate})=>{
    field.classList.add('chapter',kind+'Scene')
    const hardRound=hard||round>0
    const cue=guide(title,['peek','dash'].includes(kind)?[props[0]]:[])
    const board=node('playBoard',50,51)
    const size=hardRound?4:3
    function tile(key,act,index){
      const el=button(key,0,0,15,act,'storyTile')
      board.append(el)
      el.dataset.pos=index
      return el
    }
    function pop(el){
      sound.fx('clink')
      move(el,{scale:[1,1.22,1],rotate:['0deg','-9deg','8deg','0deg']},390)
    }
    function finishRound(el){
      sound.voice('trill')
      fx(50,45,'💫')
      win(el)
    }
    if(kind==='pairs'){
      const items=shuffled(props).slice(0,hardRound?6:4)
      let first,busy=true,left=items.length
      board.style.setProperty('--cols',4)
      const cards=shuffled([...items,...items]).map((key,i)=>tile(key,el=>{
        if(busy||first===el||el.disabled)return
        el.classList.remove('back');pop(el)
        if(!first){first=el;return}
        busy=true
        const pair=first.dataset.key===key
        if(pair){
          first.disabled=el.disabled=true
          if(!--left){finishRound(el);return}
          sound.fx('bubble')
        }else oops(el)
        delay(pair?280:980,()=>{
          if(!pair){el.classList.add('back');first.classList.add('back')}
          first=null;busy=false
        })
      },i))
      delay(2400,()=>{cards.forEach(c=>c.classList.add('back'));busy=false;sound.fx('slide')})
    }else if(kind==='mirror'){
      board.style.setProperty('--cols',3)
      const keys=shuffled(props)
      let order=Array.from({length:3+round+Number(hard)},()=>Math.floor(rand(0,6)))
      let busy=true,pos=0
      const cards=keys.map((key,i)=>tile(key,el=>{
        if(busy)return
        if(i!==order[pos]){oops(el);busy=true;delay(920,replay);return}
        pop(el);pos++;cue.textContent=title+'  '+pos+' / '+order.length
        if(pos===order.length){busy=true;finishRound(el)}
      },i))
      const repeat=node('repeatNotes',90,5,'↻','button')
      repeat.ariaLabel='Показать ещё раз'
      repeat.onclick=()=>{if(!busy)replay()}
      function replay(){
        busy=true;pos=0;cue.textContent='Запомни!'
        order.forEach((v,i)=>{
          delay(540+i*950,()=>{cards[v].classList.add('lit');pop(cards[v])})
          delay(1250+i*950,()=>cards[v].classList.remove('lit'))
        })
        delay(530+950*order.length,()=>{busy=false;cue.textContent=title;sound.fx('bubble')})
      }
      replay()
    }else if(kind==='sort'){
      const keys=shuffled(props).slice(0,size),order=shuffled(keys.concat(keys,hard?keys:[]))
      let busy=false,source
      board.remove()
      const slots=keys.map((key,i)=>button(key,(i+.5)*100/size,34,21,el=>drop(el),'slotTile'))
      function drop(slot){
        if(busy)return
        if(!slot||source.dataset.key!==slot.dataset.key){
          oops(source);at(source,50,73);return
        }
        busy=true;pop(slot)
        fly(source,parseFloat(slot.style.left),34)
        if(!order.length){finishRound(slot);return}
        delay(490,()=>{source.remove();serve()})
      }
      function serve(){
        busy=false
        source=img(order.pop(),50,73,23,'delivery')
        source.style.pointerEvents='auto'
        source.onpointerdown=e=>{
          if(busy)return
          source.setPointerCapture(e.pointerId)
          sound.fx('thread')
        }
        source.onpointermove=e=>{
          if(!source.hasPointerCapture(e.pointerId))return
          const r=field.getBoundingClientRect()
          at(source,(e.clientX-r.left)*100/r.width,(e.clientY-r.top)*100/r.height)
        }
        source.onpointerup=e=>{
          if(!source.hasPointerCapture(e.pointerId))return
          drop(slots.find(el=>{
            const r=el.getBoundingClientRect()
            return e.clientX>r.left-7&&e.clientX<r.right+7&&e.clientY>r.top-15&&e.clientY<r.bottom+15
          }))
        }
        source.onpointercancel=()=>at(source,50,73)
      }
      serve()
      img(player,17,75,19,'bob')
      img(other,83,75,19,'bob')
    }else if(kind==='path'||kind==='trace'){
      // A guaranteed connected route. Adjacent steps work with both drags and taps.
      const trace=kind==='trace',cols=hardRound?5:4,rows=4
      const paths=trace?[
        [1,2,3,7,11,15,14,13,12,8,4,0],[0,1,2,3,4,9,14,19,18,17,16,15,10,5,6,7,8,13,12,11],
        [0,5,10,15,16,11,6,1,2,7,12,17,18,13,8,3,4,9,14,19],
        [0,1,2,3,4,9,8,7,6,5,10,11,12,13,14,19,18,17,16,15]
      ]:null
      const walk=[0]
      if(!trace){
        let atCol=0
        for(let r=0;r<rows;r++){
          const to=atCol<cols/2?cols-1-(Math.random()<.5?1:0):Math.floor(rand(0,2))
          while(atCol!==to){atCol+=Math.sign(to-atCol);walk.push(r*cols+atCol)}
          if(r<rows-1)walk.push((r+1)*cols+atCol)
        }
      }
      const route=trace?paths[cols===4?0:1+(round+mode)%3]:walk
      if(Math.random()<.5)route.reverse()
      board.style.setProperty('--cols',cols)
      board.classList.add('roadMap')
      const prizes=new Set(route.filter((_,k)=>k>0&&k%3===0&&k<route.length-1))
      let pos=0,done=false
      const end=route.at(-1)
      const cells=Array.from({length:cols*rows},(_,i)=>{
        const key=trace?'paw':i===end?'finishFlag':prizes.has(i)?props[0]:route.includes(i)?'paw':props[1]
        const el=tile(key,()=>step(i),i)
        if(!route.includes(i))el.classList.add('wall')
        if(trace)el.style.setProperty('--ink',['#fc687a','#feba40','#60ddcf','#b794fb'][round+Number(hard)])
        return el
      })
      const runner=inside(cells[route[0]],'img','miniRunner')
      runner.src=propURL(trace?props[0]:player)
      function light(){
        cells.forEach(el=>el.classList.remove('lit'))
        cells[route[pos]].append(runner)
        cells[route[pos]].classList.add('passed')
        if(trace)cells[route[pos+1]]?.classList.add('lit')
        else{
          const next=route.find(i=>prizes.has(i))??end
          cells[next].classList.add('lit')
        }
      }
      function step(i){
        if(done||i===route[pos]||!live())return
        const a=route[pos]
        const dist=Math.abs(a%cols-i%cols)+Math.abs(Math.floor(a/cols)-Math.floor(i/cols))
        if(dist!==1||!route.includes(i)||trace&&route[pos+1]!==i){
          sound.fx('oops');return
        }
        pos=route.indexOf(i)
        sound.fx('step')
        if(prizes.delete(i)&&!trace){pop(cells[i]);cells[i].classList.add('empty')}
        light()
        if(i===end&&(trace||!prizes.size)){done=true;finishRound(cells[i])}
      }
      board.onpointerdown=e=>{board.setPointerCapture(e.pointerId);visitCell(e)}
      board.onpointermove=e=>{if(board.hasPointerCapture(e.pointerId))visitCell(e)}
      function visitCell(e){
        const el=document.elementFromPoint(e.clientX,e.clientY)?.closest('.storyTile')
        if(el&&board.contains(el))step(+el.dataset.pos)
      }
      light()
    }else{
      board.remove()
      const peek=kind==='peek'
      let score=0,need=6+round+Number(hard),drift
      if(!peek)animate(dt=>drift?.(dt))
      function batch(){
        const count=peek?(hardRound?6:4):4
        const target=Math.floor(rand(0,count))
        const cols=peek?count/2:1
        const group=[]
        let gone=false
        function clear(){
          gone=true;group.forEach(el=>el.remove())
        }
        for(let i=0;i<count;i++){
          const key=i===target?props[0]:choose(props.slice(1))
          const x=peek?(i%cols+.5)*100/cols:rand(17,83)
          const y=peek?31+Math.floor(i/cols)*39:22+i*19
          const el=button(key,x,y,peek?24:16,el=>{
            if(gone)return
            if(i!==target){oops(el);el.disabled=true;return}
            clear();score++;fx(parseFloat(el.style.left),y)
            cue.firstChild.textContent=title+' '+score+' / '+need
            if(score===need)finishRound(cue)
            else delay(430,batch)
          },peek?'holeTile':'movingPrize')
          el.drift=choose([-1,1])*rand(11,hardRound?26:19)
          group.push(el)
        }
        if(!peek)drift=dt=>{
          if(gone)return
          group.forEach(el=>{
            let x=parseFloat(el.style.left)+dt*el.drift
            if(x<11||x>89)el.drift*=-1
            el.style.left=pct(clampTo(x,11,89))
          })
        }
        else delay(hardRound?4000:5200,()=>{if(!gone){clear();sound.fx('rustle');delay(380,batch)}})
      }
      batch()
    }
  })
}
