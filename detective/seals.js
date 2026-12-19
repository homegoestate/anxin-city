import {badgeArt} from './badges.js?v=37.0.0';

// A tiny enamel scene for each stop. No external fonts, images or SVG ids are needed.
const ink='#48312b', cream='#fffae3', gold='#ffbc3a',red='#e45135',jade='#168475',pine='#104c4c',lime='#a2cc55',
  blue='#55c5cd',pink='#ff87a0',wood='#ca7843',plum='#713e65';
const p=(d,f=cream,s=ink,w=2.7)=>`<path d="${d}" fill="${f}" stroke="${s}" stroke-width="${w}"/>`;
const l=(d,s=ink,w=2.6)=>p(d,'none',s,w);
const c=(x,y,r,f=cream,s=ink,w=2.6)=>`<circle cx="${x}" cy="${y}" r="${r}" fill="${f}" stroke="${s}" stroke-width="${w}"/>`;
const box=(x,y,w,h,f,r=3)=>`<rect x="${x}" y="${y}" width="${w}" height="${h}" rx="${r}" fill="${f}" stroke="${ink}" stroke-width="2.8"/>`;
const g=(t,s)=>`<g transform="${t}">${s}</g>`;
const flip=s=>s+g('translate(128 0) scale(-1 1)',s);
const rep=(n,fn)=>Array.from({length:n},(_,i)=>fn(i)).join('');
const shine=(x,y,r=7)=>g(`translate(${x} ${y}) scale(${r/10})`,p('M0-10Q1-1 9 0Q1 1 0 10Q-1 1-9 0Q-1-1 0-10',cream,cream,1.5));
const plume=l('M49 50c-12-12 10-12 1-24M66 47c-10-11 9-13 4-24M81 48c-7-9 13-11 6-20',cream,4);
const water=l('M29 82q8 6 16 0t16 0t16 0t16 0M42 92q7 5 14 0t14 0t14 0',cream,3);
const bowl=(body,meal)=>p('M29 59Q34 95 64 95Q94 95 99 59',body)+box(52,91,24,6,cream)+p('M29 58C32 42 94 42 99 58C96 73 32 73 29 58',meal)+l('M38 72Q64 81 90 72',cream,3)+c(64,83,4,gold);
const leaf=p('M65 44Q61 20 87 24Q87 45 65 44',lime)+l('M65 44l13-12');
const flower=(x,y,r,f)=>g(`translate(${x} ${y}) scale(${r/20})`,rep(5,i=>g(`rotate(${i*72})`,p('M0 0Q-16-7-9-16Q0-26 9-16Q16-7 0 0',f)))+c(0,0,5,gold));
const sun=c(78,46,17,gold)+l('M67 42l4-6 5-1',cream,3);
const roof=p('M23 53L64 29L105 53L99 58H29Z',red)+l('M39 50L64 36L89 50',gold);
const panes=rep(3,i=>box(41+i*17,60,12,15,blue,1));
const motif={
 jiangjun:()=>sun+p('M20 69L57 47L98 72L70 100Z',jade)+p('M20 69L57 47L98 72L70 100Z','#80d1ce')+
   l('M57 47L70 100M38 78L81 61M43 56L83 86M32 63L92 79',cream,3)+p('M27 70L45 41L61 70Z')+p('M65 81L79 57L94 81Z')+l('M45 43L49 66M79 61L82 77','#e8b76e'),
 qigu:()=>water+l('M60 68l-7 17M70 68v14',ink,3)+p('M96 53Q90 80 60 75Q40 72 49 55Q58 41 49 37Q38 33 39 44L26 47L32 36Q44 16 59 28Q72 36 63 54Q78 48 96 53')+
   p('M44 39Q28 42 20 52Q20 58 27 56L45 43',pine)+c(44,37,3,ink)+l('M59 61Q70 69 86 57M66 68L78 66','#78bfb8',3),
 xuejia:()=>box(33,33,62,62,'#337da2',10)+g('rotate(45 64 64)',box(40,40,48,48,cream,5))+flower(64,64,22,red)+flip(c(42,42,4,gold)+c(42,86,4,gold)),
 jiali:()=>box(32,53,64,35,'#d8724c',1)+p('M25 54L44 35L63 53L82 35L103 54Z',red)+box(39,64,14,24,cream,1)+box(69,64,20,24,pine,1)+c(44,48,4,blue)+c(82,48,4,blue)+l('M27 89H101M39 96H89')+l('M57 62h7m-7 9h7m-7 9h7',gold,3),
 xigang:()=>box(36,52,56,32,red,2)+box(49,51,30,33,gold,2)+p('M22 45Q47 50 64 26Q81 50 106 45L94 57H34Z',red)+c(64,29,5,gold)+l('M26 84H102M31 90H97',ink,4)+flip(l('M31 54V72',wood,3)+c(31,65,6,gold))+c(64,68,7,red),
 annan:()=>p('M19 53Q55 66 109 53L97 78Q62 110 31 84Z',jade,'none')+flip(p('M30 74L36 52L26 46L29 38L42 50L58 36L61 44L43 57L43 76Z',wood)+c(39,42,14,lime)+c(51,36,11,jade))+
   p('M40 76L90 69Q81 92 56 87Z',red)+l('M48 80L82 75',gold,3)+l('M46 94Q63 98 76 92',cream,3),
 north:()=>flip(box(35,44,10,45,cream,1)+box(31,83,18,8,wood,1)+l('M35 48L54 64V53'))+box(31,48,66,9,gold,1)+p('M25 40L47 36L64 27L81 36L103 40L95 48H33Z',jade)+box(51,37,26,13,red,2)+l('M58 43H70',gold,3)+l('M26 91H102'),
 south:()=>sun+p('M18 62Q44 54 63 69T110 58L100 84Q58 120 22 76Z',blue,'none')+water+p('M42 64L46 82H73L84 64Z',red)+p('M60 30V60H32Z',cream)+p('M65 39V60H81Z',gold),
 yongkang:()=>p('M64 47Q52 35 29 36V84Q51 83 64 96Q77 83 99 84V36Q76 35 64 47Z',red)+flip(p('M64 44Q54 32 35 31V78Q48 75 64 87Z',cream)+l('M42 45l15 5M42 54l15 5M42 63l15 5',wood,3))+p('M72 39L83 34V61L77 56L72 63Z',jade),
 rende:()=>box(32,51,64,34,wood,2)+roof+panes+box(39,85,50,6,cream)+c(64,47,10,cream)+l('M64 41V47L70 49')+flip(l('M49 91L44 99')),
 xinying:()=>box(38,35,52,53,red,9)+box(32,76,64,13,cream,3)+box(42,44,44,23,blue,4)+l('M64 44V66M35 89H93M46 90L39 97M82 90L89 97')+flip(c(43,77,6,gold))+c(64,32,8,gold)+l('M47 56l8-7m15 9 8-8',cream,3),
 yanshui:()=>bowl(red,gold)+p('M47 55Q51 33 60 44Q74 31 82 53L78 59Z',cream)+l('M64 54Q64 35 78 40L83 54M59 58Q58 34 73 34L78 42',gold,4)+l('M50 40L91 24M54 43L96 30',ink,3)+c(47,55,4,lime),
 houbi:()=>bowl(jade,cream)+p('M34 57Q34 46 45 46Q45 37 54 39Q61 27 70 36Q86 29 90 53Q90 62 34 57',cream)+l('M51 46l4-1M66 42l4 3M78 51l4 1M62 54l-3-1','#c3a072',3)+g('rotate(-30 68 60)',leaf),
 liuying:()=>p('M50 27H78V45L88 56V91Q83 102 40 94V56L50 44Z')+box(47,26,34,12,red)+box(40,57,48,28,blue)+p('M64 60Q45 81 64 81Q83 81 64 60',cream)+l('M48 48L53 41','#87c4da',3),
 madou:()=>p('M48 46C57 27 71 29 79 48C116 77 91 101 63 98C28 103 21 69 48 46Z',lime)+leaf+l('M53 50Q38 62 41 76',cream,4)+c(75,83,3,jade,'none')+c(83,78,2,jade,'none'),
 xiaying:()=>p('M89 53Q85 81 57 80Q37 83 34 64Q32 51 45 48Q54 45 51 37Q46 25 59 24Q76 26 68 48Q65 61 89 53Z')+p('M50 32L33 37L51 41Z',gold)+c(58,32,2,ink)+l('M49 62Q60 74 78 61',wood)+water,
 liujia:()=>p('M46 38Q65 30 85 43Q32 48 39 23Z',lime)+c(64,68,31,'#ff8c2e')+c(64,68,25,gold,cream,3)+rep(8,i=>g(`rotate(${45*i} 64 68)`,l('M64 44V68',cream,2.4)))+c(64,68,4,cream,cream),
 guantian:()=>water+p('M27 46Q29 64 46 59L53 48Q64 37 76 49L84 57Q98 65 101 42Q108 83 76 75Q64 90 50 75Q20 80 27 46Z',plum)+l('M51 64Q58 45 73 56','#f9b379',4)+c(68,39,4,gold),
 shanhua:()=>p('M40 44L28 41L35 56Q22 82 48 94Q82 108 92 74L100 49L87 54L83 30L65 41L52 27Z',pink)+p('M37 69Q35 42 63 48Q88 42 87 69Q78 92 57 88Q43 86 37 69Z',cream)+rep(8,i=>g(`rotate(${45*i} 63 67)`,c(62,56,2,ink,'none')))+c(64,66,2,ink),
 xinshi:()=>leaf+p('M59 32Q44 31 43 49L31 80Q32 86 41 86Q47 98 64 91Q77 98 88 86Q97 89 98 79L84 48Q78 30 59 32Z','#fff4b0')+l('M53 41Q48 49 45 69',cream,5)+l('M44 84Q51 76 65 84Q78 76 87 84','#b95748',3),
 anding:()=>l('M64 94V33',pine,4)+flip(p('M62 79Q26 85 33 50Q56 50 62 79',lime)+l('M43 62L62 79')+p('M62 60Q43 56 44 35Q65 38 62 60',jade))+flower(64,34,13,cream)+c(64,92,4,gold),
 baihe:()=>water+flip(p('M65 80Q38 84 25 54Q57 55 65 80Z',cream)+p('M65 80Q33 65 40 37Q68 46 65 80Z',pink))+p('M64 78Q41 51 64 27Q87 51 64 78',pink)+c(64,74,7,gold),
 dongshan:()=>plume+box(78,55,20,20,cream,8)+p('M32 51H85Q85 87 60 87Q32 87 32 51Z',cream)+p('M32 51C32 39 85 39 85 51C85 63 32 63 32 51Z','#854427')+l('M28 88Q63 100 96 88',ink,4)+flower(60,70,9,red),
 danei:()=>shine(83,29)+shine(98,46,5)+l('M60 61L43 93M60 61L79 93M60 61V96',ink,5)+g('rotate(-31 62 55)',box(27,50,17,10,wood)+box(40,44,55,22,cream)+box(83,40,12,30,jade)+box(55,45,8,20,gold))+c(61,67,6,red),
 shanshang:()=>box(33,44,62,42,'#c96743',2)+roof+rep(3,i=>g(`translate(${i*17} 0)`,p('M40 83V66a6 6 0 0 1 12 0V83Z',blue)))+l('M31 88H97M44 96H84',cream,4),
 nanxi:()=>l('M27 81L61 64L80 36M57 66L89 73',ink,6)+flower(53,48,22,cream)+flower(81,69,17,pink)+flower(38,79,11,cream),
 nanhua:()=>sun+p('M19 70L42 32L61 51L77 40L108 65L84 79H39Z',jade)+p('M20 67Q58 61 106 68L96 81Q70 107 36 90Z',blue,'none')+water+p('M29 67L41 88L59 82L51 64Z',cream),
 zuozhen:()=>p('M81 85Q45 112 30 71Q21 43 51 32Q86 17 99 62L90 71L72 65Z','#f9c281')+l('M89 67C78 28 36 39 44 66C49 84 77 80 70 62C67 54 54 59 59 67M45 33L52 46M30 49L43 55M30 68L45 66M46 90L52 76M71 90L67 76M70 29L67 43M87 37L77 46M96 51L86 55')+shine(89,79),
 guanmiao:()=>flip(l('M37 41L29 87M37 41L49 90',wood,5))+box(25,38,78,9,red)+rep(11,i=>l(`M${42+i*4.5} 44q-3 18 0 ${32+i%3*3}`,i%2?gold:cream,4))+p('M43 86Q64 75 89 86L83 96H46Z',jade)+l('M43 86H89'),
 longqi:()=>sun+p('M20 70L43 37L60 62L70 46L103 80L75 100H51Z','#ca927a')+p('M44 87L62 57L84 85L63 97Z','#ffdb95')+l('M43 43L37 70M62 61L60 84M71 51L87 75',cream,3)+l('M43 88Q61 95 83 88',jade,5)
};
export function seal(d){
  if(!motif[d.id])return badgeArt(d.name);
  const bg={coast:'#9dddde',plains:'#ffdf8c',city:'#ffc897',hills:'#bde3a5'}[d.region];
  return `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 128 128" width="100%" height="100%" aria-hidden="true" stroke-linecap="round" stroke-linejoin="round">${c(64,66,58,wood)}${c(64,63,58,gold)}${c(64,63,53,'#eb8836',cream,2)}${c(64,63,49,bg)}${c(64,63,46,'none',cream,1.8)}${l('M17 40Q27 20 46 15',cream,3)}${motif[d.id]()}${shine(92,36,5)}${shine(32,76,4)}${c(64,110,4,red,ink,2)}</svg>`;
}
