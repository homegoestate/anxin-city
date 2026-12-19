import * as THREE from 'three';

// The canteen grandma is deliberately made from the same low-poly primitives as
// the street residents.  Her local front is +Z and her feet sit on y=0 before
// the caller applies the shared .76 character scale.
const skin = 0xe7a17e;
const skinLight = 0xf2bc95;
const blush = 0xd9786b;
const hair = 0xb9b9b1;
const hairLight = 0xe3e0d4;
const hairShadow = 0x777d7a;
const frame = 0x4a5150;
const eye = 0x302d32;
const lip = 0x9d4c50;
const blouse = 0xc85d58;
const blouseDark = 0x984b4d;
const skirt = 0x365867;
const apron = 0xf4e2b5;
const apronBlue = 0x5b9184;
const apronRed = 0xd86b59;
const shoe = 0x765345;
const sole = 0x4c3d39;
const gold = 0xd39c4d;

const clamp01 = value => Math.min(1, Math.max(0, Number.isFinite(value) ? value : 0));
const smooth = value => {
  const t = clamp01(value);
  return t * t * (3 - 2 * t);
};

function buildFace(k, head) {
  // Hair is put down first so the face and the tiny facial planes remain crisp.
  k.oval(head, hair, 0, .19, -.10, .34, .36, .30);
  k.oval(head, hair, -.28, .035, -.055, .15, .27, .17);
  k.oval(head, hair, .28, .035, -.055, .15, .27, .17);

  k.oval(head, skin, 0, 0, .025, .465, .455, .365);
  k.oval(head, skinLight, 0, -.185, .055, .30, .22, .265);
  for (const side of [-1, 1]) {
    k.oval(head, skinLight, side * .425, -.025, .025, .09, .16, .12);
    k.oval(head, blush, side * .285, -.072, .285, .092, .042, .025);
  }

  // A parted silver fringe and a few raised strands make the bun readable from
  // a distance without hiding the glasses.
  for (const [x, y, z, w, h, r] of [
    [-.20, .225, .195, .18, .12, -.26],
    [.02, .245, .198, .16, .11, .05],
    [.19, .215, .195, .18, .12, .25]
  ]) {
    const lock = k.oval(head, hairLight, x, y, z, w, h, .16);
    lock.rotation.z = r;
  }
  for (const [x, y, z, r] of [[-.27, .31, -.015, -.48], [-.09, .36, -.03, -.22], [.12, .35, -.03, .25], [.29, .29, -.02, .48]]) {
    const lock = k.oval(head, hairShadow, x, y, z, .075, .17, .09);
    lock.rotation.z = r;
  }

  // Silver hair bun with a small red cloth flower, a familiar Taiwanese
  // kitchen silhouette rather than a generic elderly head.
  const bun = k.group(head, .02, .385, -.105);
  k.rock(bun, hair, -.12, .015, 0, .18, .16, .16, true);
  k.rock(bun, hairLight, .055, .045, -.015, .205, .17, .17, true);
  k.rock(bun, hairShadow, .17, -.015, .005, .13, .13, .13, true);
  k.hoop(bun, gold, .02, .02, .115, .14, .11, .018);
  k.oval(bun, apronRed, .02, -.02, .15, .07, .055, .035);
  for (const angle of [0, Math.PI / 2, Math.PI, Math.PI * 1.5]) {
    const petal = k.oval(bun, apronRed, .02 + Math.cos(angle) * .078, -.02 + Math.sin(angle) * .052, .15, .045, .034, .022);
    petal.rotation.z = angle;
  }

  // Fine side hair and a visible hairpin give the bun a layered edge.
  for (const side of [-1, 1]) {
    const lock = k.oval(head, hair, side * .33, .105, -.03, .095, .25, .12);
    lock.rotation.z = -side * .18;
    k.rod(head, gold, [side * .24, .31, .205], [side * .33, .43, .01], .014);
  }

  // Eyes are set behind the frames, with a single warm highlight each.
  for (const side of [-1, 1]) {
    const brow = k.oval(head, hairShadow, side * .165, .154, .306, .078, .022, .021);
    brow.rotation.z = side * .10;
    k.oval(head, eye, side * .165, .045, .347, .046, .058, .024);
    k.oval(head, 0xfff1d4, side * .151, .061, .366, .014, .018, .009);
    k.hoop(head, frame, side * .165, .045, .365, .125, .094, .016);
  }
  k.rod(head, frame, [-.045, .045, .366], [.045, .045, .366], .014);
  k.rod(head, frame, [-.286, .045, .346], [-.222, .045, .346], .012);
  k.rod(head, frame, [.222, .045, .346], [.286, .045, .346], .012);

  // Nose, smile, and a soft lower-lip plane give her a face with depth rather
  // than a single flat decal.
  k.oval(head, skinLight, 0, -.025, .385, .048, .075, .052);
  k.oval(head, skin, 0, -.076, .392, .048, .034, .026);
  const smile = k.part(head, k.smileMark, lip, 0, -.125, .365, .105, .071, 1);
  smile.rotation.set(.18, 0, 0);
  k.oval(head, 0xc75d5b, 0, -.168, .367, .064, .018, .015);
}

function buildApron(k, torso) {
  // The cream bib sits in front of a coral blouse and dark teal skirt.
  k.taper(torso, blouse, 0, 1.20, 0, .36, .62, .255);
  k.oval(torso, blouseDark, 0, .91, -.005, .41, .22, .25);
  k.taper(torso, skirt, 0, .77, 0, .45, .34, .29);
  k.taper(torso, skirt, 0, .61, 0, .35, .24, .26);

  const bib = k.box(torso, apron, 0, 1.26, .265, .34, .34, .065);
  bib.rotation.z = -.015;
  k.box(torso, apron, 0, 1.01, .255, .48, .39, .07);
  k.box(torso, apronBlue, 0, 1.015, .299, .43, .027, .018);
  k.box(torso, apronBlue, 0, 1.115, .299, .43, .027, .018);
  k.box(torso, apronBlue, 0, .92, .299, .43, .027, .018);
  for (const x of [-.16, -.055, .055, .16]) k.box(torso, apronBlue, x, 1.02, .300, .024, .30, .018);

  // Crossed straps and a waist tie are modelled as separate rounded rods.
  k.rod(torso, apron, [-.17, 1.50, .245], [.03, 1.14, .285], .032);
  k.rod(torso, apron, [.17, 1.50, .245], [-.03, 1.14, .285], .032);
  k.box(torso, apronRed, 0, .855, .31, .55, .055, .035);
  for (const side of [-1, 1]) {
    const knot = k.oval(torso, apronRed, side * .255, .825, .318, .10, .062, .035);
    knot.rotation.z = side * .42;
  }
  k.oval(torso, gold, 0, .855, .337, .032, .032, .018);

  // A pocket and tiny floral/check pattern identify the apron even at crowd
  // distance, while staying within the game's simple geometric language.
  k.box(torso, apronRed, 0, .925, .342, .20, .12, .026);
  k.box(torso, apron, 0, .944, .356, .17, .085, .015);
  for (const [x, y, c] of [
    [-.135, 1.30, apronRed], [.135, 1.30, apronBlue],
    [-.135, 1.16, apronBlue], [.135, 1.16, apronRed],
    [-.215, .98, apronBlue], [.215, .98, apronRed]
  ]) {
    k.oval(torso, c, x, y, .348, .027, .027, .012);
    k.oval(torso, 0xfff3c9, x + .025, y + .017, .354, .015, .015, .008);
  }
}

function buildArm(k, arm, side) {
  const upper = new THREE.Group();
  const sleeve = k.oval(upper, blouse, side * .045, -.105, .025, .145, .19, .145);
  sleeve.rotation.z = side * .18;
  k.rod(upper, blouseDark, [side * .065, -.18, .055], [side * .115, -.245, .16], .064);
  const forearm = k.oval(upper, skinLight, side * .105, -.285, .255, .082, .19, .092);
  forearm.rotation.z = side * .17;
  k.oval(upper, skin, side * .11, -.395, .402, .094, .095, .105);
  k.oval(upper, skinLight, side * .11, -.438, .414, .052, .034, .035);
  // Three little finger pads make the hands read when they lift toward the bowl.
  for (const dx of [-.032, 0, .032]) k.oval(upper, skinLight, side * (.11 + dx), -.438, .453, .018, .034, .017);
  arm.add(k.bake(upper));
}

export function makeGrandma(k) {
  const root = new THREE.Group();
  const body = k.group(root);
  const legs = [];
  const arms = [];

  const torso = new THREE.Group();
  buildApron(k, torso);
  const collar = k.oval(torso, apron, 0, 1.50, .13, .19, .075, .12);
  collar.rotation.z = Math.PI;
  const neck = k.oval(torso, skin, 0, 1.54, .01, .11, .14, .11);
  neck.rotation.z = Math.PI;
  const head = k.group(torso, 0, 1.805, .015);
  buildFace(k, head);
  body.add(k.bake(torso));

  // Separate thigh and shin pivots keep the sitting pose grounded and let the
  // same rig still accept the crowd's ordinary leg swing.
  for (const [index, side] of [-1, 1].entries()) {
    const leg = k.group(body, side * .17, .75, 0);
    const thighPivot = new THREE.Group();
    const thigh = new THREE.Group();
    k.taper(thigh, skirt, 0, -.14, 0, .15, .32, .14);
    k.oval(thigh, skirt, 0, -.285, .025, .13, .11, .13);
    thighPivot.add(k.bake(thigh));

    const shinPivot = new THREE.Group();
    shinPivot.position.y = -.29;
    const shin = new THREE.Group();
    k.taper(shin, skirt, 0, -.18, 0, .112, .38, .10);
    k.oval(shin, skinLight, 0, -.355, .012, .105, .065, .10);
    k.oval(shin, shoe, 0, -.385, .095, .17, .082, .225);
    k.box(shin, sole, 0, -.461, .105, .17, .035, .215);
    shinPivot.add(k.bake(shin));
    thighPivot.add(shinPivot);
    leg.add(thighPivot);
    leg.userData.thigh = thighPivot;
    leg.userData.shin = shinPivot;
    leg.userData.index = index;
    legs.push(leg);
  }

  for (const [index, side] of [-1, 1].entries()) {
    const arm = k.group(body, side * .35, 1.31, .005);
    buildArm(k, arm, side);
    arm.userData.side = side;
    arm.userData.index = index;
    arms.push(arm);
  }

  // Keep this exact shape compatible with makePerson and the existing crowd
  // idle/step helpers.  The root itself is intentionally never animated here.
  return {root, body, legs, arms, carried: -1, lean: 0};
}

/**
 * Animate a grandma from standing (amount=0) to a grounded round-stool seat
 * (amount=1).  The caller owns root position, yaw and .76 scale; this function
 * only animates the rig's body, limbs, and baked child pivots.
 */
export function seatPose(rig, time = 0, amount = 1, phase = 0) {
  const sit = smooth(amount);
  const clock = (Number.isFinite(time) ? time : 0) + (Number.isFinite(phase) ? phase : 0);
  const breath = Math.sin(clock * 1.69);
  const sway = Math.sin(clock * .80);
  const nod = Math.sin(clock * 1.17 + .65);

  // The local drop is about .18; after the shared .76 scale the hip settles
  // naturally over a y=.44 stool while the feet remain on the same ground.
  rig.body.position.set(
    sway * .008,
    -.18 * sit + (breath + 1) * .004 * (1 - sit * .45),
    .024 * sit
  );
  rig.body.rotation.set(
    -.105 * sit + nod * .014 * sit,
    sway * .018 * (1 - sit * .35),
    sway * .012 * (1 - sit * .25)
  );

  for (let i = 0; i < rig.legs.length; i++) {
    const leg = rig.legs[i];
    const side = i === 0 ? -1 : 1;
    const knee = Math.sin(clock * 1.32 + i * Math.PI) * .025 * sit;
    // makePerson's legs are rooted at (±.158,.698,-.005), while grandma has
    // her own segmented pivots.  Cache the original pivot once and only adjust
    // y for the seat; never collapse an existing character's x/z leg spacing.
    const base = leg.userData.seatBase || {
      x: leg.position.x,
      y: leg.position.y,
      z: leg.position.z
    };
    leg.userData.seatBase = base;
    const hasKnee = Boolean(leg.userData?.thigh && leg.userData?.shin);
    leg.position.set(base.x, base.y + .04 * sit, base.z);
    if (hasKnee) {
      leg.rotation.set(Math.sin(clock * .9 + i * 1.3) * .015 * (1 - sit), 0, 0);
      leg.userData.thigh.rotation.x = -1.05 * sit + knee;
      leg.userData.shin.rotation.x = .11 * sit - knee * .35;
      // Preserve a slight asymmetric knee angle so a row of diners does not
      // look mechanically mirrored, without lifting a shoe off the ground.
      leg.userData.thigh.rotation.z = side * .018 * sit;
    } else {
      // makePerson has one baked lower-leg mesh, so lean that entire segment
      // toward the table.  Its foot vector rises as it rotates; the .04 y
      // compensation and the body's .18 drop keep the sole near y=0.
      leg.rotation.set(
        -.58 * sit + Math.sin(clock * .9 + i * 1.3) * .015 * (1 - sit),
        0,
        0
      );
    }
  }

  // Hands alternate between the bowl/table and her smiling mouth.  The arm
  // roots remain attached to the shoulders, so there is no root teleport or
  // scale change during the transition.
  for (let i = 0; i < rig.arms.length; i++) {
    const arm = rig.arms[i];
    const side = i === 0 ? -1 : 1;
    const beat = Math.sin(clock * 1.42 + phase * .37 + i * Math.PI);
    const eat = sit * Math.max(0, beat) ** 2;
    const rest = (1 - sit) * Math.sin(clock * 1.5 + i * 1.4) * .025;
    arm.rotation.set(
      -.075 + rest - 1.42 * eat,
      0,
      side * (.045 + .18 * eat)
    );
  }
}
