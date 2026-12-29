// Little cut-outs, drawn in the same 100-unit space as the original furniture.
const wings=[
  ['Прачечная','hamper','sock','hanger','#84dfde'],
  ['Балкон','perch','bird','f10','#9ad9ff'],
  ['Гардеробная','closet','hat','sweater','#ffafce'],
  ['Мастерская','palette','vase','clay','#ffcf80'],
  ['Сад','tree','puddle','leaf','#8fdb9a'],
  ['Чердак','chest','ghost','bag','#ca966e'],
  ['Игровая','bounceMat','slideToy','pool','#c6a9ff'],
  ['Комната фантазий','rocket','ship','planet','#7066c7']
]
Object.assign(objectNames,{
 hamper:'Корзина с бельём',sock:'Утащить носки',hanger:'Бельевая верёвка',perch:'Кормушка',bird:'Догнать птичку',f10:'Цветочный горшок',
 closet:'Шкаф',hat:'Примерить шляпы',sweater:'Залезть в рукав',palette:'Порисовать',vase:'Опрокинуть краски',clay:'Слепить котика',
 tree:'Забраться на дерево',puddle:'Попрыгать в луже',leaf:'Поймать листочек',chest:'Найти клад',ghost:'Привидение',bag:'Шуршащий пакет',
 bounceMat:'Батут',slideToy:'Горка',pool:'Бассейн с шариками',rocket:'В космос!',ship:'Пиратский корабль',planet:'Невесомость'
})
;(()=>{
 const red='#ff636f',blue='#6ac9ff',cream='#fff4c4',pink='#ff9cc3',mint='#51d6b5',gold='#ffbb35',plum='#735697',wood='#cf7748'
 const p=(c,d)=>'<path fill="'+c+'" d="'+d+'"/>'
 const r=(c,x,y,w,h,t=6)=>'<rect fill="'+c+'" x="'+x+'" y="'+y+'" width="'+w+'" height="'+h+'" rx="'+t+'"/>'
 const c=(f,x,y,a)=>'<circle fill="'+f+'" cx="'+x+'" cy="'+y+'" r="'+a+'"/>'
 const line=d=>p('none',d)
 const smile=line('M39 54Q50 68 61 54')+c(plum,34,44,2)+c(plum,66,44,2)
 const stripes=line('M28 52L31 76M50 52V76M72 52L69 76')
 const balls=[red,gold,mint,pink,blue,plum,gold].map((f,i)=>c(f,16+i*11,48-(i%3)*9,11)).join('')
 const box=r(wood,10,40,80,48)+r(gold,6,38,88,11)
 const shirt=p(red,'M34 14L7 28 3 55 21 62 26 49 24 88H76L74 49 79 62 97 55 93 28 66 14Q50 38 34 14Z')+line('M24 72H76')
 const sprig=p(mint,'M48 80Q-4 36 83 11Q98 63 48 80Z')+line('M22 94L68 38M52 59L51 44M52 59L68 58')
 Object.assign(propInk,{
 labyrinth:r(cream,5,5,90,90,12)+line('M24 7V45H63V28M42 8V24M80 5V68H43V93M24 93V65H6M64 68V88')+c(red,60,24,9)+c(mint,24,62,9),
 mapHouse:r(cream,13,39,74,52)+p(red,'M3 43L50 5 97 43 90 54 50 24 10 54Z')+r(blue,24,52,18,19)+r(mint,54,49,26,42)+c(gold,61,72,2),
 diary:r(plum,7,10,84,82,12)+r(cream,14,6,77,78,10)+r(mint,12,16,79,76,10)+line('M26 17V91')+p(gold,'M58 31L65 46 81 48 69 60 72 76 58 68 43 76 46 60 35 48 51 46Z'),
 hamper:p(blue,'M12 50Q1 19 24 26Q22 2 47 17Q76 5 76 29Q95 24 87 50Z')+p(gold,'M7 39H93L83 89H17Z')+stripes+r(cream,3,33,94,12)+p(pink,'M30 33Q31 14 60 32V62Q47 75 30 63Z'),
 hanger:line('M39 19C40 1 66 5 58 20L50 27V36L7 61Q3 68 17 68H83Q97 68 93 61L50 36')+r(mint,23,58,27,34)+r(pink,56,58,20,28),
 perch:box+r(cream,23,28,54,45)+c(plum,50,54,14)+p(red,'M3 38L50 4 97 38 90 46 50 20 10 46Z')+r(gold,29,70,42,10),
 closet:r(wood,11,7,78,87)+r(pink,16,10,33,72)+r(gold,51,10,33,72)+c(cream,40,49,4)+c(cream,60,49,4)+line('M27 21V36M62 21V36'),
 sweater:shirt+smile,
 palette:p(cream,'M23 84C-12 64 6 13 48 9S104 50 78 53Q59 52 66 72T23 84Z')+[red,gold,mint,blue,plum].map((f,i)=>c(f,[23,32,53,75,31][i],[48,28,24,35,69][i],8)).join('')+p(wood,'M44 76L84 10Q98 4 93 19L53 82Z')+p(red,'M52 73Q62 93 28 95Q37 67 52 73Z'),
 clay:r(plum,9,65,84,24,11)+r(mint,14,45,77,22,10)+p(pink,'M22 46L20 9 40 22H60L80 9 78 46Z')+c(plum,41,33,2)+c(plum,59,33,2),
 tree:p(wood,'M32 94L43 50 25 26 49 47 78 23 57 56 68 94Z')+p('#62cf63','M24 61C-4 62-4 23 23 27Q35-14 66 14Q78 13 79 30C111 32 96 81 57 57Q41 73 24 61Z')+c(red,23,43,7)+c(red,59,22,7)+c(red,77,48,7),
 leaf:sprig,puddle:p(blue,'M25 51Q46 28 64 51Q99 48 96 71Q82 91 54 80Q28 94 18 76Q-13 65 25 51Z')+line('M21 63H37M61 69H79')+p(mint,'M48 10Q23 40 47 40Q72 40 48 10Z'),
 chest:r(wood,10,16,80,62,20)+box+line('M25 24V85M75 24V85')+r(gold,39,37,22,25)+c(plum,50,48,3),
 ghost:p('#fffdf7','M10 88Q18 76 16 42Q20-5 63 12C90 20 76 63 93 85L73 76 60 90 44 77 30 90Z')+smile,
 bag:line('M32 41V24C32 0 68 0 68 24V41')+p(gold,'M14 30H86L92 87H8Z')+smile,
 bounceMat:line('M12 55V82M88 55V82M50 65V94')+p(mint,'M5 43H95V58C93 85 7 85 5 58Z')+'<ellipse cx="50" cy="43" rx="45" ry="20" fill="#795ac0" stroke="#432449"/>'+p(gold,'M48 30L54 40H73L58 46 65 55 49 50 32 55 39 46 26 40H43Z'),
 slideToy:line('M10 89L28 21H47L30 89M19 54H37M16 70H34')+p(red,'M26 16H52Q61 63 95 71V88Q48 88 38 33H21Z')+c(gold,39,19,13),
 pool:balls+p(blue,'M4 45Q50 60 96 45L90 84Q49 98 10 84Z')+r(mint,3,48,94,13)+line('M30 69L38 78 49 69 60 78 70 69'),
 rocket:p(gold,'M38 66Q32 86 50 97Q69 89 62 66Z')+p(red,'M30 43L8 72 8 88 40 73H60L92 88 92 72 70 43Z')+p(cream,'M29 70Q18 27 50 4Q82 27 71 70Z')+p(red,'M32 24Q39 11 50 4Q62 11 68 24Z')+c(blue,50,45,12),
 ship:line('M48 70V6')+p(cream,'M43 14L8 55H43Z')+p(red,'M53 14Q90 20 90 55H53Z')+p(wood,'M3 61H97L74 90H23Z')+c(gold,32,73,4)+c(gold,66,73,4),
 planet:c(pink,50,50,33)+c(red,37,34,8)+c(cream,64,61,9)+p(gold,'M17 49Q-9 73 33 54L80 34Q98 24 95 39C85 58 0 92 5 68Q5 58 17 49Z'),
 fan:r(mint,27,77,46,15)+r(cream,43,55,14,23)+c(blue,50,40,35)+p(cream,'M50 40Q14 15 43 12Q58 13 50 40Q88 18 78 48Q71 60 50 40Q54 79 31 61Q21 50 50 40Z')+c(gold,50,40,6),
 car:r(red,5,45,90,34,14)+r(gold,23,26,55,26)+c(plum,24,78,13)+c(plum,76,78,13)+c(cream,24,78,5)+c(cream,76,78,5),
 cucumber:p('#83d94c','M8 77Q55 67 64 20C70-9 98 6 92 27Q78 83 22 93Q4 98 8 77Z')+line('M34 76L36 79M64 57L67 59M77 26L81 27'),
 cake:r(pink,9,48,82,40)+r(cream,9,58,82,13)+r(cream,19,34,62,22)+r(blue,46,18,8,19)+p(gold,'M50 3Q37 18 50 18Q63 18 50 3Z')+c(red,30,31,6)+c(red,70,31,6),
 slipper:p(pink,'M6 67Q4 41 36 39Q79 7 94 37Q100 56 51 83H18Q6 83 6 67Z')+p(cream,'M39 42Q69 18 81 37Q86 46 60 62Z')+c(cream,26,42,11),
 mirror:r(gold,42,60,16,35)+c(pink,50,37,33)+c(blue,50,37,25)+line('M37 39L52 23M48 43L58 33'),
 flyBug:c(cream,28,35,20)+c(cream,72,35,20)+c(plum,50,56,25)+c(cream,41,45,10)+c(cream,59,45,10)+c(plum,42,46,2)+c(plum,58,46,2)
 })
})()
