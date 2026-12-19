import * as THREE from 'three';

// A story diorama just offshore. It is neither a district nor a business listing.
export function makeInnMarker(k){
  const p=new THREE.Group(),tile=0xc85b3f,beam=0x78402e,cream=0xffe1a0,jade=0x287264;
  const box=(...a)=>k.box(p,...a);
  k.post(p,0x317470,0,-.91,0,4.78,1.45);
  k.post(p,0xebbc75,0,-.15,0,4.88,.34);
  k.post(p,0xffe4ac,0,.04,0,4.62,.15);
  for(let i=-3;i<=3;i++)box(0xc28654,i*.48,.17,3,.45,.15,2.43);
  box(cream,0,1.54,-.48,5.5,2.8,3.95);
  box(beam,0,1.19,1.55,1.45,2.11,.14);
  box(0xffb349,0,1.19,1.66,1.02,1.9,.11);
  for(const s of [-1,1]){
    box(beam,s*2.68,1.51,1.7,.24,2.8,.24);
    box(jade,s*1.7,1.51,1.56,1.22,1.39,.13);
    box(cream,s*1.7,1.51,1.64,.1,1.41,.12);
    box(beam,s*1.7,.79,1.64,1.47,.17,.28);
    box(tile,0,3.39,-.46+s*1.27,6.54,.25,2.97).rotation.x=s*.43;
    for(let i=-6;i<=6;i++)box(0xdf7852,i*.505,3.52,-.46+s*1.27,.104,.1,2.97).rotation.x=s*.43;
    k.rod(p,beam,[s*1.96,2.79,2.16],[s*1.96,1.59,2.16],.048);
    k.oval(p,0xf24e30,s*1.96,2.06,2.16,.36,.49,.36);
    k.post(p,0xf7b436,s*1.96,1.52,2.16,.068,.24);
    k.taper(p,tile,s*3.26,.48,1.35,.47,.68,.47);
    k.rock(p,0x719652,s*3.26,1,1.35,.71,.72,.71,true);
  }
  box(beam,0,4.07,-.46,6.75,.21,.29);
  box(jade,0,2.7,2.26,2.69,.8,.18);
  k.letters(p,'四季食堂',0,2.7,2.365,2.28,.58);
  // A short wooden footbridge connects the story platform to the coast.
  const deck=k.group(p,0,0,0);deck.rotation.y=.43;
  for(let i=0;i<9;i++)k.box(deck,i%2?0xb67849:0xca915f,4.62+i*.44,.12,0,.42,.18,1.66);
  for(const z of [-.8,.8]){
    for(const x of [4.72,6.35,7.98])k.post(deck,beam,x,-.37,z,.095,2.45);
    k.box(deck,0x9a5e3e,6.34,.71,z,3.43,.105,.11);
  }
  const inn=k.bake(p);
  inn.position.set(-40.5,0,29.3);inn.userData.dining=true;
  return inn;
}
