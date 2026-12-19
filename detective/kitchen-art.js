// Four stills of the same kitchen. All coordinates are local to the SVG.
const ink = '#49332c', ivory = '#fff8df', teal = '#2f6c65', red = '#c45136';
const gold = '#f4ca66', honey = '#ec9733', wood = '#ba7042', leaf = '#80a653';
const path = (d, fill = 'none', stroke = ink, w = 2) =>
  `<path d="${d}" fill="${fill}" stroke="${stroke}" stroke-width="${w}"/>`;
const paint = (d, fill) => `<path d="${d}" fill="${fill}"/>`;
const oval = (x, y, rx, ry, fill, stroke = 'none', w = 2) =>
  `<ellipse cx="${x}" cy="${y}" rx="${rx}" ry="${ry}" fill="${fill}" stroke="${stroke}" stroke-width="${w}"/>`;
const at = (x, y, body, rotate = 0, scale = 1) =>
  `<g transform="translate(${x} ${y}) rotate(${rotate}) scale(${scale})">${body}</g>`;
const wash = (amount, body) => `<g opacity="${amount}">${body}</g>`;
const repeat = (n, fn) => Array.from({length:n}, (_, i) => fn(i)).join('');
const svg = (w, h, body) =>
  `<svg xmlns="http://www.w3.org/2000/svg" width="${w}" height="${h}" viewBox="0 0 ${w} ${h}" aria-hidden="true" stroke-linecap="round" stroke-linejoin="round">${body}</svg>`;
const tint = item => /^#[0-9a-f]{6}$/i.test(item.color) ? item.color : gold;

function lotusSlice() {
  return oval(0, 0, 25, 23, '#ffedc2', ink, 2.6)
    + oval(0, 0, 21, 19, 'none', '#e2a777', 1.8)
    + repeat(7, i => at(0, 0, oval(0, -12, 3.2, 5.2, '#ae6642', '#884a36', 1.4), i * 360 / 7))
    + oval(0, 0, 2.5, 2.5, '#ae6642');
}

function starSlice(color) {
  return path('M0-28Q4-27 9-10L28-8Q31-5 14 6L17 25Q16 28 0 16Q-19 29-18 23L-14 6Q-33-8-27-9L-9-10Q-4-28 0-28Z', color, ink, 2.6)
    + repeat(5, i => at(0, 0, paint('M0-21L4-4L0 0Z', '#fff3a2') + oval(-2, -7, 1.5, 2.8, wood), 72*i));
}

// Shared basket icons and prep-board illustrations, on an 80-unit square.
function fruit(item) {
  const c = tint(item);
  const stem = path('M38 27Q40 18 34 9', 'none', ink, 4)
    + path('M38 19Q42 3 64 9Q54 26 38 19Z', leaf, ink, 2.7)
    + path('M42 18L54 13', 'none', teal, 2);
  const shine = path('M22 39Q23 33 30 30', 'none', ivory, 4);
  switch (item.id) {
    case 'pineapple':
      return path('M32 34L14 10Q26 12 32 20L34 4Q42 9 44 20Q49 12 63 8L49 33Z', leaf, ink, 2.8)
        + path('M30 28L24 20M42 28L46 18', 'none', teal, 2.5)
        + path('M17 49Q17 23 40 24Q62 23 63 49Q65 74 41 74Q15 75 17 49Z', c, ink, 3)
        + path('M21 36L53 69M31 28L60 58M46 27L61 43M19 51L39 72M58 36L27 69M49 28L19 58M34 27L19 42M61 51L41 72', 'none', '#b16c29', 2.2)
        + path('M26 35L30 32M34 44L38 41M41 53L45 50', 'none', ivory, 2.8);
    case 'watermelon':
      return at(40, 39, path('M0-31L35 18Q5 50-35 18Z', '#6f9f4f', ink, 3)
        + path('M0-29L30 13Q0 39-30 13Z', '#fff3bf', ink, 2)
        + paint('M0-28L27 10Q0 32-27 10Z', c)
        + path('M0-12V-9M-9 0V3M9 0V3M-16 9V12M15 9V12M0 10V14', 'none', ink, 3)
        + path('M-18 3L-10-9', 'none', ivory, 2.8), -12);
    case 'lychee':
    case 'longan': {
      const lychee = item.id === 'lychee';
      const bunch = lychee ? [[23,42],[49,35],[44,57]] : [[20,38],[49,33],[58,56],[28,59]];
      const skin = lychee ? '#dc5247' : '#c88446';
      const r = lychee ? 17 : 15;
      return path('M22 39L39 15L51 35M37 18L40 49', 'none', ink, 3) + stem
        + bunch.map(([x,y],i) => at(x,y,oval(0,0,r,r,skin,ink,2.6)
          + (i === bunch.length - 1
            ? oval(0,-2,r-3,r-4,ivory,ink,1.8) + oval(2,-3,6,7,ink) + oval(0,-5,2,2,ivory)
            : path('M-9-4L-6-8', 'none', '#ffdd9c', 3)
              + (lychee ? path('M-8 5L-5 3M-1-4L1-6M5 5L8 3', 'none', '#94352c', 2.8) : '')))).join('');
    }
    case 'mango':
      return path('M47 19C79 21 74 62 39 70Q22 76 9 62Q24 58 20 43Q19 16 47 19Z', c, ink, 3)
        + paint('M23 44Q19 14 51 22Q63 26 63 35Q44 24 23 44Z', '#ef7952')
        + path('M22 64Q45 68 58 48', 'none', honey, 4) + stem + shine;
    case 'chestnut':
      return path('M5 19Q21 34 30 29Q37 23 41 29Q53 22 58 30Q68 27 74 17Q79 45 56 48Q51 63 40 67Q27 64 23 49Q2 48 5 19Z', '#673f37', ink, 3)
        + path('M11 32Q14 41 28 42L40 34L51 40Q65 40 70 30M34 46L39 55', 'none', '#b77e5c', 3.4);
    case 'lotus':
      return path('M12 42L22 34Q16 21 32 17L52 7Q68 5 72 26Q75 39 55 47L49 45L38 58Z', '#d4915c', ink, 3)
        + path('M42 15Q56 18 60 37M54 12L61 16', 'none', '#ffce8a', 3)
        + at(31,49,lotusSlice(),-28);
    case 'papaya':
    case 'avocado': {
      const avo = item.id === 'avocado';
      return at(39,40,path('M-13-22C-8-43 13-38 16-17C20-2 32 6 25 20C18 40-16 40-25 21C-32 5-19-4-13-22Z', avo ? '#427348' : '#79a642', ink, 3)
        + path('M-9-18C-5-35 9-32 12-14C16-3 26 11 19 20C10 33-13 31-19 19C-25 5-12-6-9-18Z', c, '#fff0a5', 2)
        + (avo ? oval(0,11,13,14,'#a75a36',ink,2.5) + path('M-8 8L-4 4','none','#ffca83',3)
          : oval(0,7,10,16,'#ffbf61') + repeat(9, i => oval((i%3-1)*5, Math.floor(i/3)*7+(i%3)*2-2, 2.6, 3.2, ink))), 27);
    }
    case 'melon':
      return oval(40,43,30,30,'#9ab857',ink,3)
        + path('M19 25L53 68M31 17L64 57M47 17L67 42M13 41L35 70M59 23L24 66M47 16L15 54M31 17L13 39M67 36L41 71', 'none', ivory, 2.5)
        + path('M30 7L50 9M40 9V16','none',ink,4)
        + path('M18 48Q42 56 74 36Q70 73 40 73Q23 71 18 48Z', c, ink, 2.6)
        + path('M23 56Q43 84 69 48', 'none', '#fff2ab', 3.8);
    case 'starfruit':
      return path('M13 47Q-1 27 39 7L61 17L48 53Z', c, ink, 3)
        + path('M8 29L20 34L39 12M22 44L46 12', 'none', '#a98b2a', 2.5)
        + at(45,44,starSlice(c),7,1.08);
    case 'banana':
      return path('M8 24Q48 44 55 8L64 9L63 21Q80 63 37 71Q14 70 7 54Q15 56 22 55Q10 50 8 24Z', c, ink, 3)
        + path('M19 36Q44 54 59 21Q54 49 22 55M20 61Q55 68 63 37', 'none', '#d18931', 3)
        + path('M57 10L62 11M9 25L11 29M9 55L13 57', 'none', ink, 4);
    case 'apple': // 釋迦
      return path('M38 26L38 10L43 5', 'none', ink, 5)
        + path('M40 75Q10 59 10 37Q10 16 40 20Q69 14 70 37Q71 57 40 75Z', c, ink, 3)
        + [[40,62],[30,54],[50,54],[21,41],[40,44],[59,41],[25,29],[42,29],[55,29]].map(([x,y]) =>
          at(x,y,path('M-9-4Q-9-12 0-10Q10-12 10-3Q9 6 0 11Q-10 6-9-4Z', c, '#436c42', 2.1)
            + path('M-4-4L-1-6', 'none', '#ebf4a8', 2.5))).join('');
    case 'orange':
    case 'mandarin': {
      const small = item.id === 'mandarin';
      return oval(36,43,30,small ? 23 : 29,c,ink,3) + stem + shine
        + (small ? path('M28 27Q36 31 44 27M16 39Q14 49 22 57M55 37Q60 49 52 56', 'none','#d96627',2)
          : at(54,53,oval(0,0,21,21,c,ink,2.8) + oval(0,0,17,17,'none',ivory,3)
            + repeat(8, i => at(0,0,path('M0 0V16','none',ivory,1.6),45*i)),9));
    }
    case 'pomelo':
      return path('M28 24Q39 9 51 24Q77 46 65 63Q58 75 25 71Q3 66 12 44Z',c,ink,3)
        + stem + shine + path('M12 53Q27 71 70 43Q74 76 38 76Q19 73 12 53Z','#eec39f',ink,2.4)
        + path('M18 60Q47 80 66 52','none',ivory,5.2);
    case 'guava':
      return path('M21 24Q28 18 37 25C54 13 72 26 68 44Q71 70 42 73C21 75 5 62 11 44Q7 32 21 24Z',c,ink,3)
        + stem + shine + oval(51,52,21,20,ivory,'#51844c',3.5) + oval(51,52,13,12,'#f8d4a1')
        + repeat(7, i => at(51,52,oval(0,7,1.6,2.4,'#ac7641'),i*360/7));
    default: // 棗子 or another round fruit
      return oval(40,45,28,28,c,ink,3) + stem + shine
        + path('M57 37Q63 50 50 61', 'none','#8ba947',3);
  }
}

export function ingredientArt(ingredient) {
  return svg(80, 80, fruit(ingredient));
}

function flower(x, y, size, color) {
  return at(x, y, repeat(5, i => at(0, 0, oval(0, -4, 2.9, 4, color), i*72))
    + oval(0, 0, 2.3, 2.3, gold), -12, size);
}

function windowGarden(season) {
  const [sky, blossom, green] = ({
    spring: ['#b6e0d6', '#f4867f', '#7fae58'],
    summer: ['#83ced8', '#fff7d1', '#398365'],
    autumn: ['#ffcf86', '#ee753a', '#99983d'],
    winter: ['#b8d4e1', '#d73732', '#52794a']
  })[season];
  return [
    // A view over the tiled roofs, through a painted iron window grille.
    path('M-4-6H82V74H-4Z', sky, '#886245', 6),
    oval(56, 19, 12, 12, ivory),
    paint('M0 35Q20 13 41 34Q62 40 79 24V66H0Z', '#80b69a'),
    paint('M0 50L28 37L69 51L79 48V73H0Z', '#ffe4ae'),
    path('M-2 52L28 36L70 49Q75 51 79 46L79 54Q73 57 65 55L28 43L-2 59Z', red, '#975737', 1.3),
    path('M-2 13H11L24 26L37 13H54L67 26L79 14M24-2V55M67-2V58', 'none', '#538278', 2.2),
    path('M-4 67H87V75H-4', '#c8844c', '#865334', 2),
    paint('M-1 68H84V70H-1Z', '#ffca78'),
    oval(42, 105, 33, 5, '#bd754c'),
    path('M32 81Q28 48 13 32M33 78Q39 53 59 43M32 78Q29 58 38 35', 'none', '#476c47', 2.1),
    path('M29 57Q15 58 8 45Q25 44 29 57ZM31 69Q12 70 10 61Q22 55 31 69ZM35 67Q51 53 61 60Q52 69 35 67ZM38 57Q36 42 49 39Q49 54 38 57Z', green, '#396444', 1.4),
    flower(14, 31, 1.1, blossom), flower(39, 33, .9, blossom), flower(60, 44, .82, blossom),
    path('M21 76H43L42 81Q56 94 44 103Q37 107 21 103Q9 94 22 81Z', teal, '#614432', 1.8),
    path('M21 79H43M20 88Q32 92 45 87M20 93Q35 97 46 92', 'none', '#9ed3b2', 1.8),
    path('M23 84L20 87', 'none', ivory, 2.7)
  ].join('');
}

function kitchen(season) {
  return [
    paint('M0 0H360V180H0Z', '#f9e1b5'),
    path('M0 31H360M0 63H360M98 0V92M130 0V92M162 0V92M194 0V92M226 0V92M258 0V92M290 0V92M322 0V92', 'none', '#e8c89a', 1.4),
    paint('M0 0H181L269 91H0Z', '#ffedc6'),
    wash(.48, path('M77 32H213M77 63H241M98 0V90M130 0V90M162 0V90M194 14V90M226 47V90', 'none', '#e8c89a', 1)),
    path('M0 83H360V95H0Z', '#ad7046', '#90502f', 1.6),
    path('M0 91H360V185H0Z', '#e8a765', '#935035', 2.3),
    paint('M0 93H360V98H0ZM0 126H360V130H0ZM0 166H360V169H0Z', '#ffca80'),
    path('M0 125Q138 127 360 124M0 165Q146 162 360 165M0 107L25 108M16 118Q29 114 82 117M318 110L358 108M307 155Q342 153 356 156M8 159L35 158M99 175L160 174M263 172H292', 'none', '#cc824c', 1.6),
    windowGarden(season),
    // A bamboo sieve and a glazed utensil crock.
    oval(339, 3, 43, 43, '#d79957', '#976039', 2),
    oval(339, 3, 37, 37, '#f5c984', '#a46539', 1.5),
    path('M304 13L327-3M308 23L343-3M315 30L358-3M323 35L361 7M337 39L361 21M305 1L348 37M321-1L359 29M338 0L360 17M303 14L326 36', 'none', '#dca361', 2.2),
    oval(328, 107, 30, 5, '#bf7447'),
    path('M317 83L300 49Q289 44 291 33Q294 27 300 32Q307 36 306 46L324 80Z', '#ce8043', '#69432c', 1.8),
    path('M321 82L321 25Q324 21 327 25L326 82ZM330 81L342 33L348 30L356 36L352 49L343 50L336 82Z', '#eeb05c', '#69432c', 1.8),
    path('M324 28V45M345 36L343 44M350 38L348 45', 'none', '#a96839', 1.4),
    path('M305 66Q325 63 346 66L342 103Q325 112 309 103Z', '#fcf1cf', '#684832', 2),
    paint('M335 68H345L341 102L330 105Z', '#e4c895'),
    path('M306 70Q323 74 345 70M309 97Q322 103 342 97', 'none', teal, 3),
    flower(325, 85, 1.05, red)
  ].join('');
}

function dice(x, y, color, angle, size) {
  return at(x, y, [
    path('M-11-6Q-10-8-8-8L2-11Q5-12 7-10L12-6L11 6Q11 8 8 9L-3 12L-11 7Z', color, ink, 1.6),
    wash(.25, paint('M-10-6L-3-2V11L-10 7ZM-3-2L11-5L10 7L-3 11Z', '#80391f')),
    wash(.35, paint('M-10-6L4-10L11-6L-3-2Z', ivory)),
    path('M-7-6L1-8M-8-2V2', 'none', ivory, 1.8)
  ].join(''), angle, size);
}

function bite(item, x, y, angle = 0, size = 1) {
  const c = tint(item);
  switch (item.id) {
    case 'starfruit': return at(x, y, starSlice(c), angle, size*.5);
    case 'lotus': return at(x, y, lotusSlice(), angle, size*.56);
    case 'banana': return at(x, y, oval(0,0,12,10,c,ink,1.6) + oval(0,-1,10,8,ivory)
      + path('M0 0L-2-3M0 0L4-1M0 0L-1 3','none','#b88546',2), angle, size);
    case 'mandarin': case 'orange': case 'pomelo': case 'melon': case 'jujube':
      return at(x,y,path('M-15-5Q-1-1 15-6C13 12-12 14-15-5Z', item.id==='pomelo'?'#ffdda5':c,ink,1.6)
        + path('M-11-2Q-7 7 3 5', 'none', ivory, 2),angle,size);
    case 'lychee': case 'longan': case 'papaya':
      return at(x,y,oval(0,0,11,10,c,ink,1.6) + wash(.18,paint('M-8 5Q5 8 10-3Q10 14-8 5Z','#884429'))
        + path('M-6-3Q-5-6-2-6','none',ivory,3),angle,size);
    case 'apple': case 'chestnut':
      return at(x,y,path('M-12 2Q-14-9-3-7Q5-16 11-5Q16 5 3 9Q-10 11-12 2Z',item.id==='apple'?ivory:'#ffe1af',ink,1.6)
        + path('M-5-4Q-2 1-7 5', 'none', c, 2.3),angle,size);
    default: return dice(x,y,c,angle,size);
  }
}

function cloth() {
  return [
    path('M61 111L289 104L330 153L37 171Z', '#fff0c2', '#9c5038', 1.6),
    wash(.62,path('M61 119L291 111M46 161L317 145M78 114L62 164M97 114L84 163M275 110L302 151M253 111L277 152', 'none', red, 7)),
    path('M52 138L80 137M47 148L80 147M280 126L305 124M286 136L313 134', 'none', red, 1.4)
  ].join('');
}

function preparation([a,b = a], ice) {
  return [
    cloth(),
    oval(187,140,125,17,'#ac6845'),
    path('M79 79L283 79L306 133Q308 147 296 147L66 153Q53 152 55 137Z', wood, ink, 2.6),
    path('M90 70L271 68Q280 68 284 78L306 130Q308 138 294 139L69 145Q50 145 57 132L77 78Q80 70 90 70Z', '#f6c477', ink, 2.6),
    path('M79 124L129 123M86 129L160 128M212 133L285 131M252 111L280 110M247 116H268M168 74H211', 'none','#d7944c',1.8),
    oval(80,134,9,4,'#9b5733',ink,1.6),
    oval(231,89,35,7,'#ca8246'),
    path('M201 58Q207 93 235 90Q260 89 265 58Z',ivory,ink,2.3),
    path('M206 71Q235 87 259 71','none',teal,3),
    oval(233,58,32,10,ice?'#b5e6e8':'#be672f',ink,2.4),
    ice ? path('M205 57L214 46L221 47L231 38L242 45L247 44L258 57Q234 66 205 57Z','#f6ffff','#518392',1.8)
      + path('M218 54L226 55L231 50M240 55L245 51','none','#a1d8de',2.8)
      : path('M213 57Q221 51 242 54','none',gold,3),
    oval(130,97,36,6,'#d69149'),
    a!==b ? oval(169,99,35,6,'#d69149') : '',
    at(83, 34, fruit(a), -5, .96),
    a!==b ? at(146,32,fruit(b),6,.89) : '',
    ...[[153,101,10],[182,98,-8],[206,104,16],[134,116,-9],[169,120,12],[198,123,-8],[226,120,18]].map(([x,y,r],i)=>
      oval(x+2,y+8,14,5,'#cd8249') + bite(i%2 ? b : a,x,y,r,i%2?1.06:1.15)),
    // Rest the little wooden scoop on the edge of the board.
    at(258,103, path('M-3 0L-5-54Q-5-62 0-62Q5-62 5-55L3 0Z','#d1844c',ink,2.2)
      + oval(0,5,10,15,'#eeaa5f',ink,2.2) + oval(0,5,6,11,wood)
      + path('M-2-45V-11','none','#ffcc80',1.6),42)
  ].join('');
}

function stove() {
  return [
    oval(180,150,98,14,'#ac6746'),
    path('M106 127Q180 144 254 127V146Q246 158 179 159Q115 157 106 146Z',teal,ink,2.5),
    path('M114 134Q178 149 246 134', 'none', '#86baa5', 2.5),
    oval(180,146,21,8,ink),
    paint('M167 150Q162 145 171 141Q171 145 175 145L182 137L187 146L193 142Q198 148 191 151Z', '#fc7837'),
    paint('M174 151L181 144L186 151Z',gold),
    ...[1,-1].map(s=>`<g transform="translate(180 0) scale(${s} 1)">`+
      path('M70 91Q106 72 108 87Q110 97 73 104Z','#cc5036',ink,2.8)
      +path('M77 94Q98 87 99 90L76 98Z','#ffcf7b',ink,1.7)+'</g>'),
    path('M101 83L108 121Q112 142 180 142Q247 142 252 120L259 83Z',red,ink,2.8),
    paint('M107 99Q150 119 241 101L236 124Q227 137 171 137Q109 134 107 112Z','#e86841'),
    path('M115 106L118 117L124 122M130 125L134 127','none','#ffcd8a',4),
    path('M230 129L238 125M240 120L243 108','none','#ac3c2a',2),
    flower(180,123,1.25,ivory),
    path('M168 123Q159 116 151 119Q157 127 168 123ZM192 123Q200 117 209 119Q200 127 192 123Z',ivory,ivory,1),
    oval(180,83,80,24,ivory,ink,2.8)
  ].join('');
}

function porcelain(ice) {
  const blue = ice ? '#287385' : '#ac402c';
  return [
    cloth(),
    oval(183,147,96,14,'#b47b50'),
    oval(180,143,97,15,ivory,ink,2),
    oval(180,142,88,11,'#efcd98',blue,2),
    path('M151 132L152 145Q178 155 208 145L209 132Z',ivory,ink,2.4),
    path('M93 86Q106 144 181 143Q249 143 267 86Z',ivory,ink,2.8),
    paint('M111 107Q160 135 234 113L249 106Q224 145 172 141Q137 139 111 107Z',ice?'#c2e0d6':'#f2d5af'),
    path('M103 101Q177 134 256 101M148 134Q179 144 212 134', 'none',blue,3),
    ...[139,180,221].map((x,i)=>at(x,i===1?126:121,
      flower(0,0,i===1?1.16:.9,red)
      +paint('M-8 1Q-15-7-20-4Q-17 2-8 1ZM8 1Q13-6 19-4Q16 3 8 1Z',teal), [13,0,-13][i])),
    oval(180,86,87,25,ivory,ink,2.8),
    oval(180,86,80,20,ice?'#a5dfe5':'#edb165',blue,2.3)
  ].join('');
}

function crushedIce() {
  return [
    path('M103 86Q105 71 118 70Q122 60 132 61Q137 50 148 52Q152 42 163 44Q170 31 181 39Q193 32 200 45Q213 43 219 56Q229 54 236 67Q249 65 257 85Q250 103 180 106Q114 103 103 86Z','#f8ffff', '#45808b', 2.4),
    paint('M111 90L130 90L135 85L151 91L173 86L191 89L204 83L220 85L230 78L237 80L244 72L255 86Q244 103 181 104Q126 103 111 90Z','#b6e5e7'),
    path('M127 74L133 68L141 69M142 58L152 55M174 47L179 44L185 46M225 65L229 69M202 50L208 53M117 87L123 89M166 97L178 98M217 92L226 89', 'none','#7ebdcf', 2.3)
  ].join('');
}

function soup() {
  return oval(180,84,75,19,'#b45a2b','#873f24',1.8)
    + oval(178,86,70,16,'#e79037')
    + path('M118 86Q123 78 151 75M171 98Q216 100 235 88M220 75L232 78', 'none',gold,2.6)
    + oval(140,91,4,2.6,ivory) + oval(224,87,3,2,ivory);
}

function steam(x, y, size) {
  const curl = 'M0 0C16-12-13-20 3-36';
  return at(x,y,wash(.24,path(curl,'none','#ce8152',7)) + path(curl,'none','#fffdf1',4.4),0,size);
}

function pouring(ice) {
  if (!ice) return [
    path('M165 85L245 14Q253 7 258 14Q262 18 255 23L178 88Z','#d28344',ink,2.5),
    path('M199 60L247 18', 'none','#ffcc7c',2.4),
    path('M156 86C158 60 198 59 192 85Q174 94 156 86Z',wood,ink,2.4),
    path('M161 81Q168 70 180 71', 'none','#ffbb69',2.6),
    path('M151 86Q168 95 197 86M147 90Q163 97 185 95', 'none','#fff3ac',2.4),
    path('M140 59Q154 49 180 50M131 54L140 50M220 56Q231 57 230 65', 'none','#b86735',2.4)
  ].join('');
  return [
    path('M191 26Q199 38 193 52Q203 53 208 57Q212 61 201 65L173 70Q157 73 154 81', 'none','#ad572a',5),
    path('M191 26Q199 38 193 52Q206 54 207 59Q207 63 172 69Q156 72 154 81', 'none','#ffc54a',2.6),
    path('M181 25Q187 4 214 15L268 5Q277 3 279 11Q280 17 270 18L218 23Q201 36 181 25Z',wood,ink,2.4),
    path('M220 18L268 10M188 21Q194 14 203 17', 'none','#ffce83',2.7),
    path('M183 25Q191 32 209 27Q203 31 202 34Q201 41 197 37Q194 29 189 38Q185 39 185 31Z',honey,'#ae592d',1.5),
    oval(187,44,2.4,3.5,honey)
  ].join('');
}

function finish(ice, garnish) {
  if (ice) {
    if (garnish==='mint') return at(179,52,
      path('M0 0Q-25 3-27-16Q-2-19 0 0ZM0 0Q-4-22 18-26Q23-5 0 0Z','#70ac4a','#265d43',2.2)
      + path('M-20-12L0 0L12-19M-10-5L-12-12M6-10L12-11', 'none','#d1e583',1.8));
    return path('M154 53Q169 58 190 50M139 65Q172 75 211 59M124 76Q161 93 229 72M167 95Q199 96 235 85','none','#854125',4.3)
      + path('M145 65L159 68M133 79L153 83M182 94L198 93','none','#e6a451',1.7);
  }
  if (garnish==='pearls') return [[127,84,'#fff4d8'],[160,90,'#ff9b90'],[194,78,'#f9fff3'],[228,87,'#9ace87']].map(([x,y,c])=>
    oval(x,y,8,7,c,'#9f5b32',1.4) + oval(x-2,y-2,2.5,1.6,'white')).join('');
  return [[121,81],[135,90],[161,76],[185,93],[206,83],[222,75],[232,90]].map(([x,y])=>
    flower(x,y,.62,'#ffed76') + oval(x+6,y+1,1.6,1.2,ivory)).join('');
}

function plated() {
  const sparkle = 'M0-13Q2-2 10 0Q2 2 0 13Q-2 2-10 0Q-2-2 0-13Z';
  return [
    ...[[112,38,1.06],[99,56,.49],[253,37,.7],[270,53,1.12]].map(([x,y,s])=>
      at(x,y,path(sparkle,gold,'#ac602b',2),0,s)),
    at(277,121,path('M-5 5L-4-40Q0-50 4-40L5 5Z',ivory,ink,2)
      + oval(0,9,11,18,ivory,ink,2.2) + oval(0,10,7,12,'#bddacf',teal,1.6)
      + path('M-3 14Q-5 8-2 4M-3-31H3','none','#fffef2',2.3),40)
  ].join('');
}

export function kitchenArt(menu, phase) {
  const ice = menu.style === 'ice';
  const [a, b = a] = menu.ingredients;
  const backdrop = kitchen(menu.season);
  if (phase === 0) return svg(360, 180, backdrop + preparation(menu.ingredients, ice));

  const ready = phase === 3;
  const falling = phase === 1;
  const bites = ice
    ? [[159,55,-14],[193,54,15],[137,68,12],[217,69,-21],[177,71,21],[119,84,-19],[237,84,22],[151,87,6],[206,87,17],[178,91,-11]]
    : [[142,76,4],[169,73,-14],[211,75,8],[123,84,-20],[237,84,16],[185,83,-9],[150,90,16],[211,90,7]];
  return svg(360, 180, [
    backdrop,
    ice || ready ? porcelain(ice) : stove(),
    ice ? crushedIce() : soup(),
    ...bites.map(([x,y,r],i)=>falling && i<3 ? '' : bite(i%2 ? a : b,x,y,r,ice ? .92 : .78)),
    falling ? path('M102 20L112 32M111 13L121 26M145 17L153 27M108 49L114 56', 'none','#b66c37',2.7)
      + bite(a,130,23,-24,1.16) + bite(b,153,42,26,1.05) + bite(a,179,ice?51:59,-20,.91) : '',
    phase===2 ? pouring(ice) : '',
    !ice && !falling ? steam(128,62,.85) + steam(ready ? 178 : 160,ready ? 55 : 41,ready ? 1.15 : .86)
      + (ready ? steam(225,61,.92) : '') : '',
    ready ? finish(ice,menu.garnish) + plated() : ''
  ].join(''));
}
