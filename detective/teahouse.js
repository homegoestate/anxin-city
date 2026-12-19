// Original, dependency-free vector scenes for the Four Letters detective story.
// The SVGs intentionally avoid defs, ids, images, text and external resources so
// a scene can be embedded repeatedly as an image or a data URI without collisions.

const C = {
  ink: '#49332c',
  paper: '#fff2ce',
  cream: '#fff8df',
  shadow: '#704638',
  terracotta: '#c45136',
  red: '#b64232',
  tile: '#d86943',
  tileLight: '#ee8b55',
  ochre: '#e4ad4e',
  gold: '#f4ca66',
  sunset: '#ef9a55',
  sky: '#f5c77a',
  sea: '#5eafb1',
  seaDark: '#2e6d72',
  teal: '#2f6c65',
  green: '#6f914d',
  leaf: '#80a653',
  moss: '#58784e',
  blue: '#4b8fa8',
  blueDark: '#376a80',
  plum: '#70455a',
  wood: '#a96a43',
  woodDark: '#70442f',
  wall: '#e6cca0',
  wallLight: '#f1dcb0',
  path: '#b97e59',
  night: '#234c52'
};

const path = (d, fill = 'none', stroke = C.ink, width = 2.4, extra = '') =>
  `<path d="${d}" fill="${fill}" stroke="${stroke}" stroke-width="${width}"${extra}/>`;
const rect = (x, y, width, height, fill = 'none', stroke = C.ink, sw = 2.4, rx = 0, extra = '') =>
  `<rect x="${x}" y="${y}" width="${width}" height="${height}" rx="${rx}" fill="${fill}" stroke="${stroke}" stroke-width="${sw}"${extra}/>`;
const circle = (cx, cy, r, fill = 'none', stroke = C.ink, sw = 2.4, extra = '') =>
  `<circle cx="${cx}" cy="${cy}" r="${r}" fill="${fill}" stroke="${stroke}" stroke-width="${sw}"${extra}/>`;
const ellipse = (cx, cy, rx, ry, fill = 'none', stroke = C.ink, sw = 2.4, extra = '') =>
  `<ellipse cx="${cx}" cy="${cy}" rx="${rx}" ry="${ry}" fill="${fill}" stroke="${stroke}" stroke-width="${sw}"${extra}/>`;
const line = (x1, y1, x2, y2, stroke = C.ink, sw = 2.4, extra = '') =>
  `<line x1="${x1}" y1="${y1}" x2="${x2}" y2="${y2}" stroke="${stroke}" stroke-width="${sw}"${extra}/>`;
const polygon = (points, fill = 'none', stroke = C.ink, sw = 2.4, extra = '') =>
  `<polygon points="${points}" fill="${fill}" stroke="${stroke}" stroke-width="${sw}"${extra}/>`;
const group = (content, transform = '', extra = '') =>
  `<g${transform ? ` transform="${transform}"` : ''}${extra}>${content}</g>`;
const repeat = (count, fn) => Array.from({length: count}, (_, index) => fn(index)).join('');

function svg(width, height, body) {
  return `<svg xmlns="http://www.w3.org/2000/svg" width="${width}" height="${height}" viewBox="0 0 ${width} ${height}" preserveAspectRatio="xMidYMid meet" aria-hidden="true" stroke-linecap="round" stroke-linejoin="round">${body}</svg>`;
}

function terrazzoSpecks() {
  const dots = [
    [205, 186, 3, C.wood], [231, 219, 2, C.terracotta], [258, 177, 2, C.teal],
    [284, 201, 3, C.ochre], [316, 188, 2, C.wood], [345, 216, 2, C.terracotta],
    [463, 185, 3, C.ochre], [495, 204, 2, C.teal], [526, 179, 2, C.wood],
    [553, 229, 3, C.terracotta], [216, 258, 2, C.teal], [244, 286, 3, C.ochre],
    [474, 270, 2, C.wood], [519, 289, 3, C.teal], [567, 263, 2, C.ochre],
    [191, 302, 2, C.terracotta], [293, 300, 2, C.wood], [446, 303, 2, C.terracotta]
  ];
  return dots.map(([x, y, r, fill]) => circle(x, y, r, fill, 'none', 0)).join('');
}

function tiledRoof(x, y, width, rows, color = C.terracotta) {
  let out = '';
  for (let row = 0; row < rows; row += 1) {
    const inset = row * 5;
    const top = y + row * 8;
    const span = width - inset * 2;
    out += path(`M${x + inset} ${top}Q${x + inset + span / 2} ${top - 8} ${x + width - inset} ${top}`, 'none', color, 2.1);
    for (let col = 0; col < 5; col += 1) {
      const px = x + inset + (span * (col + 0.5)) / 5;
      out += line(px, top - 1, px - 3, top + 7, C.tileLight, 1.45);
    }
  }
  return out;
}

function windowBox(x, y, width, height, light = C.sea, frame = C.woodDark) {
  return [
    rect(x, y, width, height, light, frame, 3.2, 2),
    rect(x + 5, y + 5, width - 10, height - 10, C.cream, frame, 1.5, 1, ' fill-opacity=".62"'),
    line(x + width / 2, y + 3, x + width / 2, y + height - 3, frame, 2),
    line(x + 3, y + height / 2, x + width - 3, y + height / 2, frame, 2),
    line(x + 8, y + 9, x + width - 8, y + height - 8, C.paper, 1.1, ' opacity=".72"')
  ].join('');
}

function lantern(x, y, scale = 1) {
  const body = [
    line(18, 0, 18, 10, C.ink, 2),
    path('M8 10Q18 5 28 10L32 17L29 48Q18 55 7 48L4 17Z', C.red, C.ink, 2.5),
    path('M7 17Q18 22 30 17M7 27Q18 32 30 27M8 38Q18 43 29 38', 'none', C.gold, 2),
    line(18, 49, 18, 61, C.ink, 2),
    path('M12 60Q18 66 24 60', C.gold, C.ink, 1.7),
    line(15, 61, 13, 68, C.red, 1.5),
    line(18, 61, 18, 70, C.red, 1.5),
    line(21, 61, 23, 68, C.red, 1.5)
  ].join('');
  return group(body, `translate(${x} ${y}) scale(${scale})`);
}

function plant(x, y, scale = 1, flip = false) {
  const body = [
    path('M12 20Q25 13 39 20L35 47Q25 54 15 47Z', C.terracotta, C.ink, 2.3),
    path('M17 26Q25 22 33 26M16 34Q25 30 34 34', 'none', C.tileLight, 1.2),
    line(25, 20, 25, -12, C.moss, 2),
    path('M25 8Q8 9 7-4Q19-8 25 8Z', C.green, C.ink, 2),
    path('M25 1Q38-7 44 4Q39 14 25 1Z', C.leaf, C.ink, 2),
    path('M25 -8Q14-18 18-28Q30-25 25-8Z', C.green, C.ink, 2),
    path('M26 15Q43 11 47 23Q38 31 26 15Z', C.leaf, C.ink, 2),
    circle(8, -4, 2.2, C.gold, C.ink, 1),
    circle(43, 4, 2.2, C.terracotta, C.ink, 1)
  ].join('');
  return group(body, `translate(${x} ${y}) scale(${flip ? -scale : scale} ${scale})`);
}

function familyTable() {
  const people = [
    group([
      circle(300, 243, 16, C.gold, C.ink, 2.4),
      path('M285 241Q300 219 315 240Q310 231 300 229Q290 230 285 241Z', C.woodDark, C.ink, 2),
      path('M282 263Q300 251 318 263L325 296H276Z', C.teal, C.ink, 2.5),
      circle(294, 244, 1.5, C.ink, 'none', 0), circle(306, 244, 1.5, C.ink, 'none', 0),
      path('M295 251Q300 255 305 251', 'none', C.terracotta, 1.4)
    ].join('')),
    group([
      circle(379, 236, 17, C.ochre, C.ink, 2.4),
      path('M362 236Q379 209 396 236Q392 223 380 221Q368 223 362 236Z', C.plum, C.ink, 2),
      path('M361 260Q379 250 397 260L409 299H349Z', C.red, C.ink, 2.5),
      circle(373, 237, 1.5, C.ink, 'none', 0), circle(385, 237, 1.5, C.ink, 'none', 0),
      path('M373 246Q379 250 385 246', 'none', C.terracotta, 1.4)
    ].join('')),
    group([
      circle(460, 246, 14, C.sunset, C.ink, 2.3),
      path('M447 245Q460 226 473 245Q468 234 460 234Q452 235 447 245Z', C.woodDark, C.ink, 2),
      path('M444 266Q460 256 476 266L483 300H437Z', C.green, C.ink, 2.5),
      circle(455, 246, 1.4, C.ink, 'none', 0), circle(465, 246, 1.4, C.ink, 'none', 0),
      path('M455 253Q460 256 465 253', 'none', C.terracotta, 1.3)
    ].join(''))
  ].join('');
  const table = [
    ellipse(358, 302, 142, 30, C.wood, C.ink, 3.1),
    path('M216 302Q358 334 500 302L485 333Q359 360 231 333Z', C.woodDark, C.ink, 3),
    ellipse(358, 302, 122, 21, C.wood, C.tileLight, 1.6),
    line(284, 324, 272, 370, C.woodDark, 8), line(432, 324, 444, 370, C.woodDark, 8),
    line(284, 324, 272, 370, C.ink, 2), line(432, 324, 444, 370, C.ink, 2),
    ellipse(360, 293, 37, 12, C.cream, C.ink, 2.3),
    path('M328 293Q360 319 392 293L388 306Q360 325 332 306Z', C.paper, C.ink, 2.2),
    path('M340 291Q350 281 360 291Q370 281 380 291', 'none', C.gold, 2.3),
    circle(357, 291, 2.3, C.terracotta, C.ink, 1), circle(369, 292, 2.1, C.green, C.ink, 1),
    ellipse(286, 300, 17, 6, C.gold, C.ink, 1.8), ellipse(432, 301, 17, 6, C.sea, C.ink, 1.8),
    line(280, 289, 306, 282, C.woodDark, 2.3), line(423, 284, 448, 292, C.woodDark, 2.3),
    path('M352 266Q346 258 353 251Q360 244 356 236M368 266Q375 258 368 249Q361 242 366 233', 'none', C.cream, 2.2, ' opacity=".86"')
  ].join('');
  return people + table;
}

function houseArt() {
  const distantLeft = [
    rect(31, 202, 118, 112, C.wallLight, C.ink, 2.5),
    path('M20 206L90 163L161 206L151 218H31Z', C.tile, C.ink, 3),
    tiledRoof(35, 198, 111, 2, C.tileLight),
    windowBox(52, 233, 27, 39, C.blue, C.woodDark), windowBox(101, 233, 27, 39, C.blue, C.woodDark),
    rect(77, 275, 25, 39, C.wood, C.ink, 2.2),
    line(34, 291, 147, 291, C.wood, 1.6)
  ].join('');
  const distantRight = [
    rect(589, 192, 102, 122, C.wall, C.ink, 2.5),
    path('M575 198L638 155L704 198L693 211H588Z', C.red, C.ink, 3),
    tiledRoof(592, 192, 96, 2, C.tileLight),
    windowBox(610, 226, 25, 37, C.sea, C.woodDark), windowBox(650, 226, 25, 37, C.sea, C.woodDark),
    rect(629, 270, 25, 44, C.woodDark, C.ink, 2.2),
    path('M594 278Q638 265 687 279', 'none', C.terracotta, 2)
  ].join('');
  const roof = [
    path('M139 155L381 44L622 155L599 177H165Z', C.terracotta, C.ink, 4),
    path('M164 155L381 64L598 155', 'none', C.tileLight, 4),
    tiledRoof(172, 143, 417, 5, C.tileLight),
    path('M147 155Q380 178 616 155L602 178Q380 194 162 178Z', C.red, C.ink, 3),
    path('M204 142L381 73L558 142L530 152H230Z', C.wallLight, C.ink, 2.5),
    circle(381, 112, 24, C.sea, C.ink, 2.5),
    circle(381, 112, 15, C.paper, C.woodDark, 1.7),
    line(381, 97, 381, 127, C.woodDark, 1.8), line(367, 112, 395, 112, C.woodDark, 1.8)
  ].join('');
  const facade = [
    rect(174, 169, 428, 148, C.wall, C.ink, 3.3),
    rect(194, 183, 388, 132, C.wallLight, 'none', 0),
    terrazzoSpecks(),
    windowBox(208, 203, 72, 73, C.sea, C.woodDark),
    windowBox(490, 203, 72, 73, C.sea, C.woodDark),
    path('M201 196Q245 180 287 196L281 207Q245 198 208 207Z', C.wood, C.ink, 2.2),
    path('M483 196Q525 180 569 196L562 207Q523 198 490 207Z', C.wood, C.ink, 2.2),
    rect(328, 176, 106, 140, C.ochre, C.ink, 3.4, 2),
    rect(338, 185, 86, 122, C.gold, C.woodDark, 2.2, 2, ' fill-opacity=".84"'),
    line(381, 185, 381, 307, C.woodDark, 2.4),
    line(338, 234, 424, 234, C.woodDark, 2), line(338, 274, 424, 274, C.woodDark, 2),
    circle(369, 253, 3.5, C.gold, C.ink, 1.4), circle(393, 253, 3.5, C.gold, C.ink, 1.4),
    path('M325 177Q381 159 437 177L430 188Q381 174 332 188Z', C.woodDark, C.ink, 2.5),
    path('M302 313H461L449 332H314Z', C.path, C.ink, 2.4),
    line(317, 319, 445, 319, C.cream, 1.6), line(324, 326, 438, 326, C.cream, 1.6)
  ].join('');
  const roofLights = [
    path('M335 208L375 193L419 209L419 299L335 299Z', C.sunset, 'none', 0, ' opacity=".20"'),
    path('M184 170H596', 'none', C.cream, 2, ' opacity=".7"'),
    path('M177 309Q376 323 601 309', 'none', C.shadow, 2.2, ' opacity=".42"')
  ].join('');
  const street = [
    path('M0 310Q93 294 184 310T376 310T566 307T720 312V384H0Z', C.path, 'none', 0),
    path('M0 337Q143 321 276 338T548 336T720 339', 'none', C.wood, 2),
    path('M29 363Q114 346 193 364M517 365Q612 345 702 364', 'none', C.wood, 2),
    line(98, 384, 143, 340, C.wood, 1.3), line(570, 384, 612, 343, C.wood, 1.3),
    circle(68, 348, 3, C.gold, C.ink, 1), circle(642, 346, 3, C.gold, C.ink, 1),
    path('M17 319Q41 306 66 319', 'none', C.cream, 2, ' opacity=".7"'),
    path('M634 320Q661 306 691 320', 'none', C.cream, 2, ' opacity=".7"')
  ].join('');
  const sunset = [
    path('M25 301C35 205 93 102 214 70C328 40 459 55 575 88C663 114 704 191 694 306Z', C.sky, 'none', 0),
    circle(551, 96, 38, C.gold, 'none', 0, ' opacity=".93"'),
    circle(551, 96, 54, 'none', C.sunset, 3, ' opacity=".46"'),
    path('M86 162Q148 114 224 96M602 135Q649 154 683 198', 'none', C.cream, 2.1, ' opacity=".72"'),
    path('M275 95Q322 78 368 83M426 78Q464 79 497 90', 'none', C.cream, 1.8, ' opacity=".65"')
  ].join('');
  const streetPlants = [
    plant(72, 302, 1.15), plant(641, 304, 1.08, true),
    path('M91 296Q104 266 117 296', 'none', C.moss, 2),
    path('M612 299Q601 268 588 298', 'none', C.moss, 2),
    circle(109, 277, 7, C.green, C.ink, 2), circle(599, 279, 7, C.leaf, C.ink, 2),
    circle(122, 288, 6, C.leaf, C.ink, 2), circle(586, 290, 6, C.green, C.ink, 2)
  ].join('');
  return svg(720, 384, [
    sunset,
    distantLeft,
    distantRight,
    street,
    roof,
    facade,
    roofLights,
    lantern(133, 129, 0.95),
    lantern(610, 132, 0.7),
    streetPlants,
    familyTable(),
    plant(24, 326, 0.86),
    plant(695, 326, 0.82, true),
    path('M112 323Q127 311 142 323M578 323Q593 311 608 323', 'none', C.ink, 2)
  ].join(''));
}

function stampShell(accent, content) {
  const perforations = repeat(16, index => {
    const angle = (index * 22.5 * Math.PI) / 180;
    const x = 80 + Math.cos(angle) * 69;
    const y = 80 + Math.sin(angle) * 69;
    return circle(x.toFixed(1), y.toFixed(1), 1.8, accent, 'none', 0);
  });
  return svg(160, 160, [
    circle(80, 80, 72, C.paper, C.ink, 3),
    circle(80, 80, 66, 'none', accent, 1.6, ' stroke-dasharray="2.5 4"'),
    perforations,
    content,
    circle(80, 80, 61, 'none', C.cream, 1.1, ' opacity=".86"')
  ].join(''));
}

function coastStamp() {
  const scene = [
    path('M20 99Q47 86 78 98T140 98V134H20Z', C.sea, C.ink, 2.2),
    path('M23 111Q36 104 49 111T75 111T101 111T135 111M27 123Q40 117 52 123T79 123T106 123T134 123', 'none', C.cream, 2),
    circle(119, 42, 14, C.gold, C.terracotta, 2),
    path('M25 69Q45 52 64 66T101 65T135 76', 'none', C.paper, 2, ' opacity=".78"'),
    rect(42, 37, 76, 69, C.blueDark, C.ink, 3.2, 2),
    rect(51, 45, 58, 52, C.seaDark, C.ink, 2, 1),
    path('M52 78Q65 69 77 78T101 78T109 76V97H52Z', C.sea, C.ink, 1.6),
    path('M52 87Q65 80 78 87T103 87T109 85', 'none', C.cream, 1.7),
    rect(37, 46, 14, 56, C.blue, C.ink, 2.5, 1),
    rect(109, 46, 14, 56, C.blue, C.ink, 2.5, 1),
    line(42, 55, 47, 51, C.paper, 1.2), line(42, 66, 47, 62, C.paper, 1.2),
    line(113, 55, 118, 51, C.paper, 1.2), line(113, 66, 118, 62, C.paper, 1.2),
    line(80, 45, 80, 98, C.cream, 2), line(51, 70, 109, 70, C.cream, 2),
    path('M42 106Q80 99 118 106', 'none', C.woodDark, 2),
    path('M58 105Q80 112 102 105', 'none', C.ink, 1.5),
    path('M55 113Q64 101 73 113L71 124H57Z', C.terracotta, C.ink, 2),
    path('M62 108Q63 91 74 88M69 104Q82 93 89 91', 'none', C.green, 2),
    path('M64 99Q54 96 55 87Q65 87 68 98Z', C.leaf, C.ink, 1.6),
    path('M75 97Q83 86 92 92Q90 102 75 97Z', C.green, C.ink, 1.6)
  ].join('');
  return stampShell(C.blue, scene);
}

function cityStamp() {
  const skyline = [
    path('M22 111V71H44V61H61V84H79V51H99V74H117V62H138V111Z', C.teal, C.ink, 2.2),
    repeat(4, row => line(29, 78 + row * 8, 36, 78 + row * 8, C.gold, 1.7)),
    repeat(3, row => line(86, 61 + row * 9, 94, 61 + row * 9, C.ochre, 1.7)),
    repeat(3, row => line(123, 72 + row * 8, 130, 72 + row * 8, C.gold, 1.7)),
    path('M20 111Q78 102 140 111V133H20Z', C.path, C.ink, 2),
    line(27, 121, 135, 121, C.wood, 1.6)
  ].join('');
  const key = group([
    circle(42, 101, 17, C.gold, C.ink, 3),
    circle(42, 101, 7, C.paper, C.ink, 2.3),
    path('M53 91L106 38L118 50L65 103L54 103Z', C.gold, C.ink, 3),
    path('M103 41L123 27L132 36L118 50Z', C.ochre, C.ink, 3),
    path('M116 30L126 20L136 30L132 36', C.gold, C.ink, 2.5),
    line(93, 54, 107, 68, C.terracotta, 2), line(85, 62, 99, 76, C.terracotta, 2)
  ].join(''), 'rotate(-4 80 80)');
  const shine = [path('M24 46Q34 35 43 39M113 102Q125 95 136 99', 'none', C.paper, 2, ' opacity=".85"')].join('');
  return stampShell(C.ochre, skyline + shine + key);
}

function plainsStamp() {
  const field = [
    path('M20 96Q48 79 80 94T140 95V136H20Z', C.green, C.ink, 2.2),
    path('M20 107Q50 94 80 107T140 106', 'none', C.gold, 3),
    path('M20 121Q51 108 80 121T140 120', 'none', C.leaf, 3),
    repeat(6, index => line(31 + index * 21, 117, 25 + index * 21, 134, C.ochre, 1.4)),
    circle(39, 43, 15, C.gold, C.terracotta, 2),
    path('M26 61Q53 49 76 61M97 55Q117 48 137 59', 'none', C.paper, 2, ' opacity=".82"')
  ].join('');
  const table = [
    ellipse(80, 94, 48, 15, C.wood, C.ink, 3),
    path('M32 94Q80 111 128 94L121 116Q80 131 39 116Z', C.woodDark, C.ink, 3),
    ellipse(80, 94, 39, 9, C.wood, C.tileLight, 1.5),
    ellipse(80, 89, 17, 6, C.cream, C.ink, 1.8),
    path('M64 89Q80 101 96 89L93 97Q80 108 67 97Z', C.paper, C.ink, 1.8),
    path('M72 87Q76 78 81 87Q86 77 90 87', 'none', C.cream, 2),
    circle(76, 89, 2, C.red, C.ink, 1), circle(85, 89, 2, C.green, C.ink, 1),
    line(49, 109, 43, 135, C.woodDark, 6), line(111, 109, 117, 135, C.woodDark, 6),
    line(49, 109, 43, 135, C.ink, 1.8), line(111, 109, 117, 135, C.ink, 1.8),
    path('M25 92Q21 78 31 70Q37 80 32 93Z', C.leaf, C.ink, 2),
    path('M135 93Q139 78 129 70Q123 80 128 93Z', C.green, C.ink, 2),
    line(29, 93, 29, 66, C.moss, 2), line(131, 93, 131, 66, C.moss, 2)
  ].join('');
  return stampShell(C.green, field + table);
}

function hillsStamp() {
  const mountain = [
    path('M18 91L48 60L68 78L98 45L142 94V134H18Z', C.moss, C.ink, 2.2),
    path('M20 106Q56 89 84 103T140 99V135H20Z', C.green, C.ink, 2),
    path('M25 119Q73 106 137 119', 'none', C.leaf, 3),
    circle(44, 40, 13, C.gold, C.terracotta, 2)
  ].join('');
  const house = [
    rect(51, 78, 60, 45, C.wallLight, C.ink, 2.8),
    path('M43 80L81 54L120 80L112 89H51Z', C.red, C.ink, 3),
    tiledRoof(52, 75, 59, 3, C.tileLight),
    windowBox(60, 91, 16, 20, C.sea, C.woodDark),
    rect(85, 94, 15, 29, C.wood, C.ink, 2),
    line(52, 116, 110, 116, C.terracotta, 2)
  ].join('');
  const fruitTrees = [
    line(39, 113, 39, 69, C.woodDark, 6), line(125, 113, 125, 69, C.woodDark, 6),
    circle(28, 62, 17, C.green, C.ink, 2.2), circle(48, 57, 19, C.leaf, C.ink, 2.2),
    circle(130, 59, 19, C.green, C.ink, 2.2), circle(112, 60, 17, C.leaf, C.ink, 2.2),
    circle(35, 54, 3, C.terracotta, C.ink, 1), circle(54, 64, 3, C.gold, C.ink, 1),
    circle(121, 51, 3, C.terracotta, C.ink, 1), circle(137, 66, 3, C.gold, C.ink, 1),
    path('M24 119Q80 108 137 119', 'none', C.ochre, 2)
  ].join('');
  return stampShell(C.terracotta, mountain + house + fruitTrees);
}

function envelope(x, y, width, height, fill, fold = C.ink, angle = 0) {
  const body = [
    rect(0, 0, width, height, fill, fold, 2.4, 2),
    path(`M0 0L${width / 2} ${height * .58}L${width} 0`, C.paper, fold, 1.8, ' opacity=".86"'),
    path(`M0 ${height}L${width * .38} ${height * .48}M${width} ${height}L${width * .62} ${height * .48}`, 'none', fold, 1.7),
    line(width * .12, height * .19, width * .3, height * .19, C.paper, 1.3, ' opacity=".8"')
  ].join('');
  return group(body, `translate(${x} ${y}) rotate(${angle} ${width / 2} ${height / 2})`);
}

function wholeStamp() {
  const bowl = [
    ellipse(80, 97, 29, 10, C.cream, C.ink, 2.5),
    path('M51 96Q54 119 80 123Q106 119 109 96', C.terracotta, C.ink, 2.7),
    path('M58 96Q80 105 102 96', 'none', C.gold, 2),
    path('M67 91Q61 80 68 74Q75 68 72 59M82 91Q90 80 83 72Q76 64 82 54M91 91Q97 81 93 75', 'none', C.cream, 2.2),
    circle(70, 94, 2.6, C.green, C.ink, 1), circle(84, 94, 2.6, C.gold, C.ink, 1)
  ].join('');
  const roof = [
    path('M57 66L80 51L103 66L98 72H62Z', C.red, C.ink, 2.2),
    path('M64 65L80 55L96 65', 'none', C.tileLight, 2)
  ].join('');
  const accents = [
    envelope(21, 26, 40, 28, C.blue, C.blueDark, -8),
    envelope(99, 25, 40, 28, C.ochre, C.woodDark, 8),
    envelope(19, 108, 42, 28, C.green, C.moss, 8),
    envelope(99, 108, 42, 28, C.terracotta, C.red, -8)
  ].join('');
  return stampShell(C.red, accents + roof + bowl + line(42, 101, 52, 91, C.woodDark, 2.2) + line(108, 101, 119, 91, C.woodDark, 2.2));
}

const scenes = {
  house: houseArt,
  coast: coastStamp,
  city: cityStamp,
  plains: plainsStamp,
  hills: hillsStamp,
  whole: wholeStamp
};

export function supperArt(id = 'house') {
  return (scenes[id] || scenes.house)();
}
