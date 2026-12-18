import * as THREE from 'three';

// Coordinates use the same local metres as the street's pedestrian network.
// The second pair is a spot beside the exhibit, so 小安 never covers the clue.
const sites = [
  [-3.35, 4.05, -2.32, 3.46],
  [  .48, 5.82,  -.56, 5.72],
  [ 3.92, 4.18,  4.88, 3.65]
];
const navy=0x193d4d, jade=0x12877e, mint=0x8ce6c3, paper=0xfff8de;
const gold=0xffbd45, coral=0xf35f4a, blue=0x70cce0;

// Bake each prop into one mesh. Both the base and the illustration are pickable.
export function makeEvidence(k,kind,index){
  const [x,z,tx,tz]=sites[index], root=new THREE.Group();
  k.post(root,navy,0,.06,0,.51,.12);
  k.post(root,gold,0,.138,0,.48,.046);
  k.post(root,jade,0,.18,0,.422,.046);
  const face=k.group(root,0,.78,0);
  face.rotation.set(-.19,.14,index===1?.075:-.08);
  function tile(c,x,y,z,w,h,r=.035,d=.04){
    const shape=new THREE.Shape(),a=w/2,b=h/2;
    shape.moveTo(-a+r,-b).lineTo(a-r,-b).quadraticCurveTo(a,-b,a,-b+r)
      .lineTo(a,b-r).quadraticCurveTo(a,b,a-r,b).lineTo(-a+r,b)
      .quadraticCurveTo(-a,b,-a,b-r).lineTo(-a,-b+r).quadraticCurveTo(-a,-b,-a+r,-b);
    const geo=new THREE.ExtrudeGeometry(shape,{depth:d,bevelEnabled:false,curveSegments:3});
    k.part(face,geo,c,x,y,z-d/2);
  }
  const dot=(c,x,y,z,r)=>k.oval(face,c,x,y,z,r,r,.027);
  if(kind==='chat'){
    tile(navy,0,0,0,.69,1.12,.12,.18);
    tile(mint,0,0,.099,.56,.91,.075);
    tile(navy,0,.424,.13,.21,.067,.03);
    tile(paper,-.074,.172,.14,.49,.23,.08);
    for(const dx of [-.102,0,.102])dot(jade,dx-.074,.17,.17,.027);
    tile(jade,.10,-.12,.14,.40,.20,.07);
    dot(coral,.283,.45,.17,.144);
    dot(paper,.283,.45,.195,.049);
  }else if(kind==='receipt'){
    tile(coral,0,.32,0,.90,.41,.10,.20);
    tile(navy,0,.28,.112,.78,.12);
    tile(paper,0,-.105,.165,.68,.84);
    for(const y of [.17,.025,-.12])k.box(face,navy,-.035,y,.196,.46,.042,.015);
    k.box(face,coral,.098,-.30,.196,.31,.083,.017);
    for(let i=-2;i<=2;i++)k.box(face,paper,i*.132,-.50,.164,.092,.092,.05).rotation.z=Math.PI/4;
  }else if(kind==='map'){
    for(let i=-1;i<=1;i++){
      const fold=k.group(face,i*.342,0,0);
      fold.rotation.y=i===0?-.30:.30;
      k.box(fold,i===0?0x65bba8:mint,0,0,0,.36,.89,.10);
      k.box(fold,paper,0,i*.10,.056,.38,.11,.018).rotation.z=.30;
      k.box(fold,paper,.06,0,.058,.065,.87,.018);
    }
    k.peak(face,coral,.095,.085,.17,.149,.32,.07).rotation.z=Math.PI;
    dot(coral,.095,.245,.17,.19);
    dot(paper,.095,.245,.20,.079);
  }else if(kind==='letter'){
    tile(coral,0,0,0,1.10,.78,.085,.14);
    tile(paper,0,0,.073,1.01,.69,.065);
    for(const side of [-1,1]){
      k.rod(face,coral,[side*.48,.29,.106],[0,-.072,.106],.032);
      k.rod(face,gold,[side*.48,-.3,.104],[side*.127,.018,.104],.022);
    }
    dot(coral,0,-.044,.135,.124);
    dot(gold,0,-.044,.169,.067);
  }else if(kind==='photo'){
    tile(paper,0,0,0,.96,1.05,.048,.115);
    tile(blue,0,.067,.068,.80,.75);
    dot(gold,.187,.268,.103,.107);
    k.peak(face,jade,-.10,.005,.138,.262,.51,.056);
    k.peak(face,mint,.167,-.07,.16,.204,.36,.062);
    k.box(face,navy,0,-.264,.146,.80,.08,.18);
    k.box(face,coral,0,-.416,.068,.30,.044,.025);
  }else{
    tile(0xd87728,0,0,-.07,1.07,.76,.072,.14);
    tile(0xd87728,-.28,.39,-.07,.49,.24,.065,.14);
    tile(paper,.038,.072,.028,.88,.71);
    k.box(face,jade,.036,.312,.063,.63,.055,.02);
    tile(gold,0,-.114,.104,1.11,.64,.076,.107);
    tile(paper,-.12,-.08,.175,.54,.196);
    dot(coral,.308,-.08,.186,.098);
  }
  const mesh=k.bake(root);
  mesh.position.set(x,.153,z);
  mesh.userData.evidenceIndex=index;
  mesh.castShadow=true;
  mesh.geometry.computeBoundingBox();
  const anchor=new THREE.Vector3(0,mesh.geometry.boundingBox.max.y,0);
  return {mesh,index,anchor,to:[tx,tz],face:Math.atan2(x-tx,z-tz)};
}
