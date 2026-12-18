export const badgeNames = {
  '中西區':'水仙宮菜攤', '安平區':'安平守護劍獅', '東區':'知事官邸', '歸仁區':'七甲花開',
  '新化區':'老街拱廊', '玉井區':'玉井芒果籃', '北門區':'鹽田晚霞', '終章':'南方尋家鏡'
};

// Solid enamel colours and struck edges. Every copy can share the same document.
const ink='#493331', bronze='#905025', gold='#ffc356', gleam='#fff0a2', cream='#fff9de';
const red='#ee5342', jade='#118470', pine='#154849';
const path=(d,fill,stroke='none',weight=2.5)=>
  `<path d="${d}" fill="${fill}" stroke="${stroke}" stroke-width="${weight}"/>`;
const line=(d,stroke=ink,weight=2.5)=>path(d,'none',stroke,weight);
const dot=(x,y,r,fill,stroke='none',weight=2.5)=>
  `<circle cx="${x}" cy="${y}" r="${r}" fill="${fill}" stroke="${stroke}" stroke-width="${weight}"/>`;
const group=(transform,art)=>`<g transform="${transform}">${art}</g>`;
const mirror=art=>art+group('translate(128 0) scale(-1 1)',art);
const inset=(scale,art)=>group(`translate(64 64) scale(${scale}) translate(-64 -64)`,art);
const star=(x,y,r,c=gleam)=>group(`translate(${x} ${y}) scale(${r/10})`,
  path('M0-10Q1-1 9 0Q1 1 0 10Q-1 1-9 0Q-1-1 0-10Z',c,c,1.3));

function pin(shape,base,scene) {
  return group('translate(0 2)',path(shape,bronze,ink,3.4))+
    path(shape,gold,ink,3)+inset(.956,path(shape,'#e99737',gleam,2.7))+
    inset(.94,`<path d="${shape}" fill="none" stroke="#ffffde" stroke-width="3.2" stroke-dasharray="14 6 3 77 8 113"/>`)+
    inset(.896,path(shape,'#ffe490',bronze,1.7))+
    inset(.852,path(shape,base,ink,2.5))+scene;
}

function market(){
  const awning=Array.from({length:5},(_,i)=>{
    const x=29+14*i, left=21+17.2*i;
    return path(`M${x} 34h14L${left+17.2} 52v3a8.6 8 0 0 1-17.2 0v-3Z`,
      i%2 ? cream : red,ink,2.1)+
      line(`M${left+2.5} 52h12.2`,i%2?'#e9c38e':'#ff9673',2.6);
  }).join('');
  return pin('M24 10H104Q117 10 117 24V87Q117 102 103 107L71 119Q64 122 57 119L25 107Q11 102 11 87V24Q11 10 24 10Z',
    '#91e2cc',
    star(36,26,4,cream)+star(87,25,5,cream)+dot(76,24,2,cream)+
    path('M28 50H100V85H28Z','#b76534',ink)+path('M35 51H93V81H35Z',pine,ink)+
    path('M50 84Q27 81 31 69Q32 63 41 67Q39 56 49 60Q54 61 53 68Q60 62 63 71L59 82Z','#61c748',ink)+
    line('M38 71L48 79L47 67M48 79L55 72','#d4f994',2.8)+
    dot(76,71,9,'#ffbc32',ink)+dot(64,75,9,red,ink)+dot(85,77,9,red,ink)+
    path('M57 66L63 68L66 63L67 68L72 69L66 72Z','#8ee05b',pine,1.4)+
    line('M60 75l1-1M82 75l1-1',cream,2.7)+
    path('M29 81H99L94 95L66 105H62L34 95Z','#ec8637',ink)+
    path('M25 79H103V86H25Z',gold,ink)+
    line('M42 88V95M53 88V99M75 88V99M86 88V95','#af5025',3.2)+
    path('M57 87H71L68 95H60Z',cream,bronze,1.7)+
    awning+line('M31 34H97',ink,3)+line('M31 37H97','#fff3ca',1.8)+
    line('M26 44L27.6 40M62 41V45','#ffb497',2.7));
}

function lion(){
  const side=path('M34 52C17 49 15 29 27 29Q38 28 42 39Z','#f77836',ink)+
    path('M32 45Q24 42 26 35Q35 34 36 40Z','#8d3832',ink,1.7)+
    path('M55 34C44 23 29 37 32 50Q17 54 26 70Q15 88 36 91C34 104 52 107 57 99L65 107V32Z','#d7402e',ink)+
    path('M34 69Q28 57 43 45H64V94Q47 103 39 88Z','#ffb632',ink)+
    dot(47,59,12,cream,ink,2.6)+dot(49,60,7,pine,ink,1.6)+dot(47,57,2.6,cream)+
    path('M60 48Q49 35 39 40Q32 43 36 49Q41 45 48 49Q59 55 60 48Z','#fff3c5',ink)+
    path('M59 70Q49 62 40 69Q32 76 42 84H64V74Z',cream,ink)+
    line('M46 74h1M53 77h1',bronze,2.8);
  return pin('M48 9Q64-2 80 9Q102 6 109 26Q126 37 120 57Q129 77 113 91Q110 113 88 114Q65 130 40 114Q18 113 15 91Q-1 77 8 57Q2 37 19 26Q26 6 48 9Z',
    '#18677b',
    mirror(side)+path('M62 44H66V67H62Z','#ffb632')+
    path('M51 40Q39 35 44 26Q50 15 59 23Q69 10 78 25Q87 28 77 40L64 48Z',red,ink)+
    path('M64 22L73 32L64 42L55 32Z',gold,ink,2)+dot(64,32,3.7,jade)+
    path('M54 66Q54 61 64 63Q74 61 74 66L67 73Q64 75 61 73Z',pine,ink)+
    line('M60 65H64',cream,2)+
    path('M47 80Q48 100 64 99Q80 100 81 80Z','#902732',ink)+
    path('M56 92Q64 86 72 92Q64 100 56 92Z','#ff8075')+
    path('M32 78H106L118 83L106 88H32Z','#b1e3ed',ink)+
    line('M39 81H106',cream,2.8)+path('M13 77H32V89H13Q6 83 13 77Z',red,ink)+
    path('M28 73Q33 69 36 73L34 82L36 93Q32 97 28 93Z',gold,ink)+
    line('M19 79V87',gold,3)+
    mirror(path('M43 77H53Q52 85 48 89Q44 85 43 77Z',cream,ink,2))+
    star(23,60,5)+star(105,54,6));
}

function mansion(){
  const wing=path('M24 53H54V90H24Z','#dd674b',ink)+
    path('M17 55L32 38H57V55Z','#236f75',ink)+
    line('M33 42L26 50M44 42L39 50','#76b5ac',2.4)+
    line('M25 59H52M25 73H52M25 87H52',cream,3.3)+
    path('M30 71V65A5 5 0 0 1 40 65V71ZM30 87V82A5 5 0 0 1 40 82V87Z',pine,cream,2)+
    line('M35 65V70M35 81V86','#8cd7cc',1.6);
  return pin('M64 4Q79 4 89 14L114 39Q123 48 123 62Q123 75 114 84L86 112Q76 121 64 121Q52 121 42 112L14 84Q5 75 5 62Q5 48 14 39L39 14Q49 4 64 4Z',
    '#91d7ed',
    dot(65,32,16,'#fff1ae')+star(28,64,6,cream)+
    mirror(wing)+
    path('M45 89V44L64 29L83 44V89Z','#c54a38',ink)+
    path('M40 45L64 25L88 45L84 50L64 34L44 50Z',cream,ink)+
    line('M45 54H83M45 71H83M48 88V56M80 88V56',cream,3.6)+
    dot(64,46,4.7,pine,cream,2.4)+
    path('M54 68V62Q57 54 62 62V68ZM66 68V62Q71 54 74 62V68ZM55 89V81A9 8 0 0 1 73 81V89Z',pine,cream,2.2)+
    line('M64 78V89','#91d7ed',2)+
    path('M32 89H96L91 95H37Z','#ffe3a0',ink)+
    line('M50 100H78',pine,3)+mirror(star(37,32,5,cream)));
}

function flower(x,y,scale,color){
  const petals=[0,72,144,216,288].map(a=>group(`rotate(${a})`,
    path('M-5 2Q-15-8-9-16Q0-25 9-16Q15-8 5 2',color,ink,2.3))).join('');
  return group(`translate(${x} ${y}) scale(${scale})`,petals+
    line('M-6-11Q-4-16 1-15',cream,2.7)+dot(0,0,8,gold,ink)+dot(-2,-2,2.5,gleam));
}

function garden(){
  return pin('M42 14C52 0 76 0 86 14Q111 11 114 39C127 50 127 72 116 83Q117 107 92 110Q66 132 36 110Q11 107 12 83C1 72 1 50 14 39Q17 11 42 14Z',
    '#a99bdc',
    star(31,38,6,cream)+star(93,33,5)+star(104,76,5,cream)+
    path('M64 102L35 65Q59 67 64 102Q66 69 93 65Z','#66c764',pine,3)+
    line('M64 99V49M64 95L37 62M64 95L91 62',pine,4)+
    flower(38,61,.91,'#ffad6d')+flower(90,59,.91,'#fff3d3')+flower(64,42,1.23,'#ff6a8a')+
    mirror(path('M62 94Q33 98 28 76Q56 74 62 94Z','#58c977',pine)+
      line('M42 83L60 93','#176f58',2.5))+
    mirror(path('M64 94Q45 80 44 92Q42 105 64 97Z',red,ink))+
    path('M59 96L53 105L61 104L64 99L68 105L76 106L69 95Z',red,ink)+dot(64,95,6,gold,ink));
}

function arcade(){
  const bay=(x,y)=>group(`translate(${x} ${y})`,
    path('M-10 0V-17A10 10 0 0 1 10-17V0Z','#853a33',cream,4)+
    path('M-6 0V-14A8 8 0 0 1 9-14V0Z',pine)+
    line('M-11-16h3M8-16h3',gold,3.6));
  return pin('M10 59C10 28 34 5 64 5S118 28 118 59V102Q118 116 104 116H24Q10 116 10 102Z',
    '#ffc476',
    star(36,39,5,cream)+star(95,42,5,cream)+
    path('M23 94V52H39Q44 44 51 46V35L64 25L77 35V46Q84 44 89 52H105V94Z','#cb5239',ink)+
    path('M21 50H36Q38 41 48 42V34Q64 15 80 34V42Q90 41 92 50H107V56H87Q84 46 74 48V37Q64 27 54 37V48Q44 46 41 56H21Z',cream,ink)+
    dot(64,45,6,pine,cream,2.8)+
    line('M32 59H96',bronze,2.3)+
    bay(37,94)+bay(91,94)+bay(64,93)+
    path('M20 58H108V64H20Z',gold,ink)+
    path('M20 91H108V98H20Z','#e68a48',ink)+
    line('M26 94H100',gleam,2.5)+
    mirror(line('M26 64V71',ink,2)+path('M19 77Q19 70 26 70Q33 70 33 77Q33 84 26 84Q19 84 19 77Z',red,ink,2)+
      line('M24 73L23 77M26 85V88',gleam,2.4))+
    line('M46 103H82',bronze,2.6));
}

function mango(x,y,angle,color){
  return group(`translate(${x} ${y}) rotate(${angle})`,
    path('M0-18C16-23 23-3 13 12C7 21-12 23-16 13C-20 4-11-14 0-18Z',color,ink,2.8)+
    path('M-14 12Q6 16 14-6Q18 14-3 17Q-12 17-14 12Z','#ef7229')+
    line('M-9 0Q-7-8 0-11',gleam,4)+line('M5-18L6-22',pine,3.2));
}

function fruit(){
  return pin('M48 8Q64 1 80 8L109 25Q120 31 120 44V81Q120 94 109 100L77 117Q64 125 51 117L19 100Q8 94 8 81V44Q8 31 19 25Z',
    '#57cbae',
    line('M26 75Q29 26 64 26Q99 26 102 75',ink,8)+
    line('M26 75Q29 26 64 26Q99 26 102 75',gold,3.5)+
    mango(62,48,15,'#ff7761')+mango(39,61,-36,'#ffbc31')+mango(84,60,4,'#ff9a28')+
    path('M51 37Q38 19 24 37Q36 53 51 37Z','#8acd42',pine)+
    path('M70 32Q82 14 100 32Q89 46 70 32Z','#70bc4c',pine)+
    line('M34 36L49 37M72 32L89 31',pine,2)+
    mango(61,71,28,'#ffcb36')+
    path('M23 72H105L91 94Q64 106 37 94Z','#d8752c',ink)+
    line('M33 82H95M39 90H89',gold,3.5)+
    line('M41 76L48 95M56 78L58 97M72 78L70 97M87 76L80 95',bronze,3.6)+
    path('M24 68H104Q110 68 108 75Q107 78 102 78H26Q19 78 20 72Q20 68 24 68Z','#ffbe51',ink)+
    line('M26 71H49M55 71H60',gleam,2.7)+star(22,48,5,cream)+star(104,43,5,cream));
}

function coast(){
  return pin('M64 5A58 58 0 1 1 63.99 5Z','#a991d3',
    path('M16 55Q33 44 64 46Q95 43 112 56Q114 70 108 82L20 82Q14 68 16 55Z','#fa9182')+
    dot(64,59,25,'#ffcd43',ink)+dot(64,59,20,'#ffe96d')+
    line('M27 55H48M39 62H57M80 49H102M89 55H98',cream,3.7)+
    path('M15 68H113Q107 107 64 112Q21 107 15 68Z','#4aafb1',pine,2.2)+
    path('M55 70H73L83 107Q66 114 45 107Z','#ff9f69')+
    line('M50 73H77M56 87H71M55 96H78M61 104H69','#ffea93',3.3)+
    line('M19 81H109M29 94H98M52 70L34 99M77 70L93 100',pine,3)+
    path('M16 76L35 50L55 76ZM68 82L90 53L110 82Z',cream,pine,2.6)+
    path('M35 55L51 74H29ZM90 58L106 80H82Z','#9dd4ea')+
    line('M35 28Q40 28 44 34Q47 27 53 27M73 25Q78 25 80 29Q82 24 87 24',ink,2.6)+
    star(64,20,4,cream)+star(38,89,5,cream));
}

function finale(){
  return pin('M58 7Q64 0 70 7L82 18L100 17Q112 15 111 28L110 45L122 59Q126 63 122 68L110 82L111 99Q112 111 100 110L82 109L70 120Q64 126 58 120L46 109L28 110Q16 111 17 99L18 82L6 68Q2 63 6 59L18 45L17 28Q16 15 28 17L46 18Z',
    '#164555',
    mirror(star(33,32,5)+star(24,65,5,cream))+star(65,21,6)+star(43,101,5)+
    line('M74 74L98 98',ink,20)+line('M74 74L98 98','#ef8a2c',15)+line('M76 74L99 97',gold,11)+
    line('M82 82L96 96',gleam,3)+line('M80 91L91 80',ink,3)+
    dot(55,56,34,'#e48629',ink,3)+dot(55,54,32,gold,bronze,1.8)+
    dot(55,54,26,'#97e7db',ink,2.7)+
    path('M34 64Q51 53 76 63Q56 91 34 64Z',jade)+
    path('M40 51L56 39L71 51V68H40Z',cream,ink)+
    path('M35 51L56 34L64 41V36H70V46L76 51L72 56L56 43L39 56Z',red,ink)+
    path('M51 68V60A5 5 0 0 1 61 60V68Z',jade,ink,2.2)+
    line('M29 42Q35 28 49 26M53 26H56',cream,3.4)+
    star(94,39,13,gold)+star(94,39,6,cream)+star(99,62,5,cream)+star(33,91,7)+star(63,103,7));
}

const designs = {
  '中西區':market, '安平區':lion, '東區':mansion, '歸仁區':garden,
  '新化區':arcade, '玉井區':fruit, '北門區':coast, '終章':finale
};

export function badgeArt(district){
  if (!Object.prototype.hasOwnProperty.call(designs,district)) return '';
  return `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 128 128" width="100%" height="100%" aria-hidden="true" stroke-linejoin="round" stroke-linecap="round">${designs[district]()}</svg>`;
}
