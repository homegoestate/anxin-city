import * as THREE from 'three';
import { sceneryArt, sceneryRegion } from './scenery-profile.js?v=32.0.0';

const lighting = {
  coast: { sky:0xffefdf, bounce:0xafbfc1, sun:0xffd49f, haze:0xe2c8b1 },
  hills: { sky:0xe4f3f4, bounce:0xb2bb97, sun:0xffe3b4, haze:0xc8d8bf },
  plain: { sky:0xf4f2dd, bounce:0xb1b78d, sun:0xffe2ae, haze:0xdad7af },
  town:  { sky:0xf1f5ee, bounce:0xc4ad9b, sun:0xffe4bc, haze:0xd8cfbc }
};

export function streetLighting(place) {
  return lighting[sceneryRegion(place)];
}

// The painting occupies a curved, world-anchored horizon. Its central panel
// faces the entrance and the far side panels mirror at their shared edges.
// A short transparent edge lets the actual ground and far trees meet the art.
function cyclorama(place) {
  const position=[],uv=[],colors=[],index=[],radius=32, count=78;
  const region=sceneryRegion(place);
  const base=region==='coast'&&!['beimen-evening','jiangjun-morning'].includes(place.id)?.59:
    region==='hills'?.53:region==='plain'?.46:.435;
  const rows=[[-2,base-.02,0],[.25,base,.25],[1.45,base+.06,1],[10.7,.985,1],[13,1,1],[18,1,0]];
  for(let j=0;j<rows.length;j++){
    const [y,v,alpha]=rows[j];
    for(let i=0;i<=count;i++){
      const theta=-Math.PI+i/count*Math.PI*2;
      const stripe=(theta+.16)/(2*Math.PI/3)+.5;
      const u=1-Math.abs(((stripe%2+2)%2)-1);
      position.push(radius*Math.sin(theta),y,-radius*Math.cos(theta));
      uv.push(u,v);colors.push(1,1,1,alpha);
      if(i&&j){
        const b=j*(count+1)+i,a=b-count-1;
        index.push(a-1,a,b,a-1,b,b-1);
      }
    }
  }
  const geometry=new THREE.BufferGeometry();
  geometry.setAttribute('position',new THREE.Float32BufferAttribute(position,3));
  geometry.setAttribute('uv',new THREE.Float32BufferAttribute(uv,2));
  geometry.setAttribute('color',new THREE.Float32BufferAttribute(colors,4));
  geometry.setIndex(index);
  return geometry;
}

function shoreBirds() {
  // Two creased wings per bird catch different evening light.
  const positions=[],colors=[];
  const wing=(points,shade)=>{
    const c=new THREE.Color(shade);
    for(const point of points){positions.push(...point);colors.push(c.r,c.g,c.b);}
  };
  for(const [x,y,z,size] of [[-6,4.8,-18,.64],[-4.4,5.31,-19,.53],[-3.1,5.07,-18.5,.42],[5.6,4.66,-21,.46],[7.0,5.08,-21.5,.54]]){
    for(const side of [-1,1]){
      const tip=[x+side*size,y+size*.14,z-.08];
      const wrist=[x+side*size*.42,y+size*.31,z+.06];
      const base=[x,y,z+.02],back=[x+side*size*.35,y+size*.16,z+.17];
      wing([tip,wrist,back],0x7f7779);wing([base,back,wrist],0x626c70);
    }
  }
  const geo=new THREE.BufferGeometry();
  geo.setAttribute('position',new THREE.Float32BufferAttribute(positions,3));
  geo.setAttribute('color',new THREE.Float32BufferAttribute(colors,3));
  return new THREE.Mesh(geo,new THREE.MeshBasicMaterial({vertexColors:true,side:THREE.DoubleSide}));
}

export function mountStreetHorizon(detail,place,invalidate) {
  const region=sceneryRegion(place),birds=region==='coast'?shoreBirds():null;
  if(birds){birds.name='濱海鳥群';birds.raycast=()=>{};detail.add(birds);}
  let active=true,wall;
  const image=new Image();
  image.decoding='async';
  image.onload=()=>{
    if(!active)return;
    const map=new THREE.Texture(image);
    map.colorSpace=THREE.SRGBColorSpace;map.needsUpdate=true;
    const material=new THREE.MeshBasicMaterial({
      map,vertexColors:true,fog:false,transparent:true,depthWrite:false,
      side:THREE.DoubleSide,forceSinglePass:true
    });
    wall=new THREE.Mesh(cyclorama(place),material);
    wall.name='街區遠景';wall.userData.scenery=region;
    wall.renderOrder=-5;wall.raycast=()=>{};
    detail.add(wall);invalidate();
  };
  image.src=new URL(sceneryArt(place),import.meta.url).href;
  return {
    update(t){
      if(birds){
        birds.position.x=Math.sin(t*.085)*1.7;
        birds.position.y=Math.sin(t*.19)*.15;
      }
    },
    dispose(){
      active=false;image.onload=null;
      // The street disposer owns all attached mesh materials and textures.
    }
  };
}
