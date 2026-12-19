// A quiet, ready-to-eat New Year's table for the detective's Tainan reunion
// scene.  The model kit deliberately stays primitive-only so the caller can
// bake each empty group independently and keep mobile draw/triangle cost low.

const tableWood = 0x8b4936;
const redwood = 0x9f4f3b;
const redwoodDark = 0x5d2e2b;
const woodHighlight = 0xc4764f;
const gold = 0xd9a24b;
const ivory = 0xfff0cf;
const rice = 0xfff7dc;
const broth = 0x9a4b31;
const green = 0x3f8050;
const leafLight = 0x74a75c;
const chili = 0xd84d36;

const TAU = Math.PI * 2;
const tableTop = 0.78;

function horizontalRing(k, p, color, x, y, z, rx, rz, tube = 0.72) {
  const ring = k.hoop(p, color, x, y, z, rx, rz, tube);
  // TorusGeometry is born in the XY plane; turn it into a tabletop ring.
  ring.rotation.x = Math.PI / 2;
  return ring;
}

function platter(k, p, x, z, rx, rz, edge = redwoodDark) {
  // The lower lip stays just above the wood top: no food dish sinks into the
  // tabletop when the table and feast groups are baked together.
  k.oval(p, edge, x, 0.802, z, rx, 0.034, rz);
  k.oval(p, ivory, x, 0.824, z, rx * 0.88, 0.022, rz * 0.88);
  horizontalRing(k, p, gold, x, 0.842, z, rx * 0.82, rz * 0.82, 0.56);
}

function bowl(k, p, x, z, radius = 0.17, body = ivory, band = redwood) {
  k.post(p, body, x, 0.862, z, radius, 0.074);
  horizontalRing(k, p, band, x, 0.901, z, radius * 0.95, radius * 0.95, 0.58);
  k.oval(p, rice, x, 0.914, z, radius * 0.70, 0.018, radius * 0.70);
}

function placeSetting(k, p, a, index) {
  const r = 1.14;
  const x = Math.sin(a) * r;
  const z = Math.cos(a) * r;
  const settingBand = index % 2 ? chili : redwood;
  platter(k, p, x, z, 0.235, 0.235, settingBand);
  bowl(k, p, x, z, 0.155, ivory, settingBand);

  // Two slim lacquered chopsticks sit outward from the bowl, parallel to the
  // table edge.  Their spacing reads clearly even on a small phone screen.
  const tx = Math.cos(a);
  const tz = -Math.sin(a);
  const cx = Math.sin(a) * 1.30;
  const cz = Math.cos(a) * 1.30;
  for (const offset of [-0.052, 0.052]) {
    k.rod(
      p,
      index % 2 ? gold : redwoodDark,
      [cx + tx * (offset - 0.18), 0.927, cz + tz * (offset - 0.18)],
      [cx + tx * (offset + 0.18), 0.927, cz + tz * (offset + 0.18)],
      0.012
    );
  }
  // A tiny sauce dish completes the place setting without crowding the food.
  const sx = Math.sin(a) * 1.03 + tx * 0.22;
  const sz = Math.cos(a) * 1.03 + tz * 0.22;
  k.post(p, index % 2 ? 0xe1b05a : 0xc95a43, sx, 0.852, sz, 0.072, 0.046);
  k.oval(p, 0x6c382d, sx, 0.878, sz, 0.049, 0.012, 0.049);
}

function stool(k, p, a) {
  const x = Math.sin(a) * 2;
  const z = Math.cos(a) * 2;
  // The top of the round seat is exactly .44 above the ground.
  k.post(p, redwood, x, 0.385, z, 0.34, 0.11);
  k.post(p, redwoodDark, x, 0.441, z, 0.306, 0.012);
  k.oval(p, woodHighlight, x, 0.448, z, 0.235, 0.010, 0.235);
  k.post(p, redwoodDark, x, 0.215, z, 0.12, 0.23);
  k.post(p, redwoodDark, x, 0.067, z, 0.235, 0.072);
  for (let j = 0; j < 3; j++) {
    const legAngle = a + j * TAU / 3;
    k.rod(
      p,
      redwoodDark,
      [x + Math.cos(legAngle) * 0.21, 0.34, z + Math.sin(legAngle) * 0.21],
      [x + Math.cos(legAngle) * 0.14, 0.105, z + Math.sin(legAngle) * 0.14],
      0.032
    );
  }
  k.oval(p, gold, x, 0.456, z, 0.028, 0.010, 0.028);
}

function tableNumber(k, p) {
  // A flat lacquered card at the front of the centre leaves the soup's exact
  // centre clear.  letters() provides a real baked "06", rather than a mesh
  // approximation that would be unreadable at a distance.
  k.box(p, redwoodDark, 0, 0.795, 0.56, 0.44, 0.030, 0.25);
  k.box(p, 0xf4d990, 0, 0.814, 0.56, 0.36, 0.016, 0.19);
  const label = k.letters(p, '06', 0, 0.827, 0.56, 0.255, 0.135, redwoodDark);
  label.rotation.x = -Math.PI / 2;
}

/**
 * Builds the furniture and six waiting place settings in local coordinates.
 * p is intentionally untouched by a bake; the caller owns the final bake and
 * can move the resulting group as one object.
 */
export function layTable(k, p) {
  // Round redwood table: a 1.45 radius top whose upper surface is y=.78.
  k.post(p, tableWood, 0, 0.72, 0, 1.45, 0.12);
  k.post(p, woodHighlight, 0, 0.784, 0, 1.34, 0.010);
  horizontalRing(k, p, redwoodDark, 0, 0.775, 0, 1.40, 1.40, 0.72);
  horizontalRing(k, p, gold, 0, 0.666, 0, 1.28, 1.28, 0.35);

  // A stout central pedestal and three low feet keep the broad tabletop clear
  // for the shared dishes.
  k.post(p, redwoodDark, 0, 0.37, 0, 0.22, 0.58);
  k.post(p, redwoodDark, 0, 0.065, 0, 0.55, 0.11);
  for (let i = 0; i < 3; i++) {
    const a = i * TAU / 3;
    k.rod(p, redwoodDark, [0, 0.13, 0], [Math.sin(a) * 0.48, 0.12, Math.cos(a) * 0.48], 0.045);
  }

  const settings = [];
  for (let i = 0; i < 6; i++) {
    const a = (i + 0.5) * Math.PI / 3;
    stool(k, p, a);
    placeSetting(k, p, a, i);
    settings.push({ angle: a, x: Math.sin(a) * 2, z: Math.cos(a) * 2, seatHeight: 0.44 });
  }
  tableNumber(k, p);
  return { seats: settings, tableNumber: '06' };
}

function wholeFish(k, p) {
  // The fish points along the tangent of its platter, keeping its long body
  // away from both the soup and the lower-left place setting.
  const g = k.group(p, -0.68, 0, -0.45);
  g.rotation.y = -2.31;
  platter(k, g, 0, 0, 0.58, 0.24, 0x873d32);
  k.oval(g, 0xd89a57, 0, 0.970, 0, 0.45, 0.125, 0.155);
  k.oval(g, 0xedbd73, -0.34, 0.986, 0, 0.17, 0.115, 0.14);
  const tail = k.peak(g, 0xc87346, 0.475, 0.968, 0, 0.17, 0.26, 0.20);
  tail.rotation.z = Math.PI / 2;
  const fin = k.peak(g, 0xb25b3d, 0.02, 1.082, 0, 0.095, 0.20, 0.075);
  fin.rotation.z = Math.PI;
  k.oval(g, 0x352720, -0.49, 1.018, 0.132, 0.024, 0.024, 0.015);
  k.rod(g, 0x9b4c35, [-0.34, 0.999, 0.13], [-0.25, 1.049, 0.15], 0.013);
  k.rod(g, green, [-0.26, 1.105, -0.045], [0.29, 1.105, 0.04], 0.014);
  k.rod(g, leafLight, [-0.19, 1.122, 0.075], [0.14, 1.122, 0.065], 0.010);
  for (const x of [-0.07, 0.10]) {
    const ginger = k.rod(g, 0xe8b05d, [x, 1.125, -0.09], [x + 0.11, 1.125, -0.045], 0.009);
    ginger.rotation.y = 0.16;
  }
}

function chicken(k, p) {
  const g = k.group(p, 0.68, 0, 0.45);
  platter(k, g, 0, 0, 0.30, 0.255, 0x9b4938);
  const pieces = [
    [-0.14, 0.01, 0.17, 0.12, 0.13, -0.13],
    [0.02, 0.065, 0.18, 0.13, 0.14, 0.05],
    [0.15, -0.01, 0.145, 0.11, 0.13, 0.17],
    [-0.02, -0.11, 0.14, 0.10, 0.12, -0.26],
  ];
  for (const [x, z, sx, sy, sz, turn] of pieces) {
    const meat = k.rock(g, 0xf3d7a4, x, 0.934, z, sx, sy, sz, true);
    meat.rotation.y = turn;
    const skin = k.oval(g, 0xdca15e, x, 1.026, z + 0.012, sx * 0.78, 0.018, sz * 0.50);
    skin.rotation.y = turn;
  }
  // Ginger, scallion and a small red-chili accent make the plain white meat
  // read as Taiwanese white-cut chicken rather than generic bread.
  k.rod(g, green, [-0.20, 1.075, -0.10], [0.15, 1.075, 0.09], 0.012);
  k.rod(g, leafLight, [-0.12, 1.090, 0.10], [0.18, 1.090, 0.03], 0.010);
  k.oval(g, chili, 0.18, 1.095, -0.11, 0.035, 0.018, 0.020);
}

function shrimpPiece(k, p, x, z, turn) {
  const dx = Math.cos(turn) * 0.095;
  const dz = -Math.sin(turn) * 0.095;
  const body = k.oval(p, 0xe9794e, x, 0.927, z, 0.135, 0.052, 0.065);
  body.rotation.y = turn;
  const head = k.oval(p, 0xf19c5c, x - dx, 0.932, z - dz, 0.070, 0.058, 0.072);
  head.rotation.y = turn;
  const tail = k.rock(p, 0xc94d3e, x + dx, 0.928, z + dz, 0.066, 0.047, 0.072, true);
  tail.rotation.y = turn;
  k.rod(p, 0xa64639, [x - dx * 0.25, 0.965, z - dz * 0.25], [x + dx * 0.85, 0.965, z + dz * 0.85], 0.009);
}

function shrimp(k, p) {
  const g = k.group(p, 0.68, 0, -0.45);
  platter(k, g, 0, 0, 0.30, 0.235, 0x8d3c32);
  for (const [x, z, turn] of [
    [-0.12, -0.07, -0.25],
    [0.09, -0.10, 0.65],
    [0.12, 0.08, -0.72],
    [-0.08, 0.10, 1.10],
  ]) shrimpPiece(k, g, x, z, turn);
  k.rock(g, green, -0.18, 0.925, 0.00, 0.10, 0.030, 0.06, true);
  k.rock(g, leafLight, 0.17, 0.925, 0.00, 0.09, 0.030, 0.05, true);
}

function greens(k, p) {
  const g = k.group(p, -0.68, 0, 0.45);
  platter(k, g, 0, 0, 0.30, 0.255, 0x4b7444);
  const leaves = [
    [-0.15, -0.08, 0.22, 0.12, -0.42],
    [0.00, -0.04, 0.20, 0.13, 0.06],
    [0.14, 0.02, 0.19, 0.12, 0.45],
    [-0.07, 0.12, 0.18, 0.11, -0.78],
    [0.12, 0.12, 0.15, 0.10, 0.82],
  ];
  for (const [x, z, sx, sy, turn] of leaves) {
    const leaf = k.rock(g, leafLight, x, 0.947, z, sx, sy, 0.075, true);
    leaf.rotation.y = turn;
    const stem = k.oval(g, 0xd8cf8f, x, 0.925, z - 0.045, sx * 0.32, 0.075, 0.045);
    stem.rotation.y = turn;
  }
  k.rod(g, green, [-0.20, 1.082, -0.02], [0.16, 1.082, 0.04], 0.013);
  k.oval(g, chili, 0.02, 1.081, -0.14, 0.030, 0.016, 0.018);
}

function soup(k, p) {
  // Kept at (0,0) by design: the caller adds the warm steam above this pot.
  const g = k.group(p, 0, 0, 0);
  k.post(g, 0x873f31, 0, 0.858, 0, 0.36, 0.14);
  horizontalRing(k, g, gold, 0, 0.904, 0, 0.34, 0.34, 0.68);
  k.oval(g, broth, 0, 0.920, 0, 0.295, 0.019, 0.295);
  k.rod(g, redwoodDark, [-0.35, 0.875, 0], [-0.45, 0.875, 0], 0.035);
  k.rod(g, redwoodDark, [0.35, 0.875, 0], [0.45, 0.875, 0], 0.035);
  for (const [x, z, c] of [
    [-0.13, -0.02, 0xffd88b],
    [0.08, 0.08, 0xf4c56d],
    [0.03, -0.13, 0xffe6a2],
  ]) k.oval(g, c, x, 0.951, z, 0.053, 0.036, 0.053);
  k.rod(g, leafLight, [-0.18, 0.968, 0.10], [0.19, 0.968, 0.12], 0.010);
  k.rod(g, green, [-0.12, 0.974, -0.15], [0.08, 0.974, -0.10], 0.009);
}

/**
 * Builds the food in its own local group.  It deliberately leaves the soup
 * centred at x=0,z=0 and does not add steam, animation, or characters.
 * Returns the human-readable dish names so the host can expose them in UI or
 * accessibility text without inspecting the baked geometry.
 */
export function serveFeast(k, p) {
  wholeFish(k, p);
  chicken(k, p);
  shrimp(k, p);
  greens(k, p);
  soup(k, p);
  return ['清蒸整尾魚', '白斬雞', '蒜香蝦', '蒜炒青蔬', '暖心湯'];
}
