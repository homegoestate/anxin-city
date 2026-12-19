import * as THREE from 'three';
import {createModelKit,makePerson} from '../life-models.js?v=28.0.0';
import {idlePose,stepPose} from '../life-crowd.js?v=31.0.0';
import {buildInn,buildFront} from './inn-model.js?v=40.0.0';
import {seasonalSupper} from './season-table.js?v=41.0.0';
import {layTable,serveFeast} from './banquet.js?v=40.0.0';
import {makeGrandma,seatPose} from './grandma.js?v=40.0.0';

const clamp=x=>Math.max(0,Math.min(1,x));
const mix=(a,b,t)=>a+(b-a)*t;
function ease(x){const t=clamp(x);return t*t*(3-2*t)}
const circle=(a,r)=>[Math.sin(a)*r,.15+Math.cos(a)*r];
const chair=i=>(i+.5)*Math.PI/3;
const look=(x,z)=>Math.atan2(x,z);
// A clear aisle outside the six stools, including the corner behind the table.
function around(x,z,tx,tz){
  const start=look(x,z-.15),end=look(tx,tz-.15);
  const turn=look(Math.sin(end-start),Math.cos(end-start));
  const n=Math.max(1,Math.ceil(Math.abs(turn)/.32)),path=[];
  for(let i=0;i<=n;i++)path.push(circle(start+turn*i/n,2.7));
  path.push([tx,tz]);
  return path;
}
const marks={window:[-3.55,1.87,-3.2],cabinet:[0,1.86,-3.2],plan:[3.55,1.88,-3.2],table:[0,.84,.15]};
const stops={window:[-3.35,-2.35],cabinet:[0,-2.42],plan:[3.38,-2.35],table:[0,2.55],
  grandma:[-.52,-2.49],coast:[-3.06,-.9],city:[-3.2,1.38],plains:[3.13,1.32],hills:[3.12,-.88]};
export function openRoom(canvas,{onPins,onPick,onLost,menu}){
  const context=canvas.getContext('webgl2',{alpha:true,antialias:true,powerPreference:'low-power'});
  if(!context)throw new Error('Use illustrated room');
  const renderer=new THREE.WebGLRenderer({canvas,context,alpha:true,antialias:true,powerPreference:'low-power'});
  renderer.setPixelRatio(Math.min(devicePixelRatio||1,1.75));
  const scene=new THREE.Scene(),camera=new THREE.OrthographicCamera(-8,8,6,-6,.1,70);
  const light=new THREE.DirectionalLight(0xffe7c3,2.03);
  light.position.set(-5,9,7);
  scene.add(new THREE.HemisphereLight(0xfff6e8,0xe9b699,1.89),light);
  const glow=new THREE.PointLight(0xffb14c,6,7);
  glow.position.set(0,2.35,.1);scene.add(glow);
  const k=createModelKit();
  function bake(f,z=0){
    const g=new THREE.Group();f(k,g);const mesh=k.bake(g);
    mesh.position.z=z;scene.add(mesh);return mesh;
  }
  bake(buildInn);
  const front=bake(buildFront);
  bake(layTable,.15);
  const food=bake(menu?(kit,p)=>seasonalSupper(kit,p,menu):serveFeast,.15);
  food.visible=false;
  const serving=bake((kit,g)=>{
    kit.oval(g,0xe98c26,0,0,0,.132,.021,.132);
    kit.oval(g,0xffd589,.03,.013,.012,.051,.025,.032);
    kit.oval(g,0x4b8a46,-.042,.021,-.015,.03,.013,.052);
  });
  serving.visible=false;
  let served=-1;
  const lane=bake((kit,g)=>{
    kit.box(g,0xb07450,0,-.21,6.33,11,.36,6.31);
    for(let j=0;j<10;j++)for(let i=0;i<18;i++)
      kit.box(g,[0xd59671,0xedb487,0xe9ae7f,0xefbc96][(i*7+j*j)%4],(i-8.5)*.61,-.024,3.48+j*.63,.595,.045,.618);
    for(const x of [-1.78,1.78])kit.box(g,0x9c5031,x,.006,5.93,.086,.01,5.5);
    for(const x of [-3.46,3.46]){
      kit.box(g,0x996244,x,.18,6.77,1.72,.36,.64);
      for(let i=-3;i<=3;i++){
        kit.rock(g,i%2?0x3e805b:0x83a456,x+i*.22,.43,6.77,.24,.39,.3,true);
        kit.oval(g,i%2?0xffda6f:0xf36f44,x+i*.22,.8,6.81,.106,.094,.11);
      }
    }
  });
  const dust=new THREE.Group();scene.add(dust);
  const mist=new THREE.MeshBasicMaterial({color:0xfff9d9,transparent:true,opacity:.53,depthWrite:false});
  const puff=new THREE.SphereGeometry(1,8,5);
  for(let i=0;i<8;i++)dust.add(new THREE.Mesh(puff,mist));
  const cast={};
  const shade=new THREE.MeshBasicMaterial({color:0x5d301f,transparent:true,opacity:.21,depthWrite:false});
  const disc=new THREE.CircleGeometry(.48,24);
  function shadowAt(x,z,scale){
    const spot=new THREE.Mesh(disc,shade);
    spot.rotation.x=-Math.PI/2;spot.position.set(x+.07,.009,z+.025);spot.scale.setScalar(scale);
    scene.add(spot);
  }
  shadowAt(0,.15,3.14);
  for(let i=0;i<6;i++)shadowAt(...circle(chair(i),2),.73);
  function add(id,rig,x,z,a,seat){
    const shadow=new THREE.Mesh(disc,shade);
    shadow.rotation.x=-Math.PI/2;shadow.position.set(.05,.019,.02);shadow.scale.y=.72;
    rig.root.add(shadow);rig.root.position.set(x,0,z);rig.root.rotation.y=a;
    rig.root.scale.setScalar(id==='grandma'?.82:.76);scene.add(rig.root);
    cast[id]={rig,seat,x,z,a,path:[],phase:seat,turn:a};
  }
  add('player',makePerson(k,'player',true),-1.06,5.63,.5,0);
  add('grandma',makeGrandma(k),-1.68,-1.84,.42,3);
  add('coast',makePerson(k,'beimen-evening',true,1),-4.26,-.97,.64,4);
  add('city',makePerson(k,'anping-afternoon',true,1),-4.3,1.54,.94,5);
  add('plains',makePerson(k,'dongshan-afternoon',true,1),4.26,1.53,-.88,1);
  add('hills',makePerson(k,'yujing-morning',true),4.23,-1.04,-.68,2);
  k.releaseSources();
  const actors=Object.values(cast),hero=cast.player,reduced=matchMedia('(prefers-reduced-motion: reduce)');
  let tasting=false;
  const joins=row=>!tasting||row===hero||row===cast.grandma;
  let view='street',width=1,height=1,paused=false,time=0,shift=0,sit=0,last=0,raf=0,callback=null,dead=false;
  const coords={},pt=new THREE.Vector3();
  let lastShift=-1,lastSit=-1;
  function frameCamera(){
    if(lastShift===shift&&lastSit===sit)return;
    lastShift=shift;lastSit=sit;
    const t=ease(shift),s=ease(sit);
    const aim=new THREE.Vector3(0,mix(2.23,1.02,t)-s*.33,mix(3.04,-.34,t)+s*.48);
    camera.position.set(mix(2.68,1.02,t)+s*1.36,mix(7.7,16.3,t),mix(22,15,t)).add(aim);
    camera.lookAt(aim);
    const ratio=width/height,span=Math.max(mix(9.5,8.65,t)-s*3,mix(14.02,12.12,t)/ratio-s*4.8/ratio);
    camera.top=span/2;camera.bottom=-span/2;camera.right=span*ratio/2;camera.left=-camera.right;
    camera.updateProjectionMatrix();camera.updateMatrixWorld();
    function pin(id,x,y,z){
      pt.set(x,y,z).project(camera);coords[id]=[(pt.x+1)*width/2,(1-pt.y)*height/2];
    }
    for(const [id,row] of Object.entries(cast))pin(id,row.x,1.69,row.z);
    for(const [id,val]of Object.entries(marks))pin(id,...val);
    onPins(coords);
  }
  function move(row,dt){
    let d=dt*4.9;
    const {root}=row.rig,v=root.position;
    while(row.path.length&&d>0){
      const [x,z]=row.path[0],dx=x-v.x,dz=z-v.z,dist=Math.hypot(dx,dz);
      if(dist>.0001)root.rotation.y=look(dx,dz);
      row.phase+=Math.min(d,dist)*3.94;
      if(dist>d){v.x+=d*dx/dist;v.z+=d*dz/dist;break}
      d-=dist;v.set(x,0,z);row.path.shift();
    }
    if(row.path.length)stepPose(row.rig,row.phase);
    else{
      root.rotation.y=row.turn;
      idlePose(row.rig,time+row.seat*1.3);
      if((view==='meal'||sit>0)&&joins(row))seatPose(row.rig,time,sit,row.seat*1.14);
    }
  }
  function draw(dt){
    const still=paused||reduced.matches;
    if(still)dt=20;
    else time+=dt;
    for(const row of actors)move(row,dt);
    if(view==='enter'&&hero.rig.root.position.z<3.22){
      front.visible=lane.visible=false;
      shift=clamp(shift+dt*1.35);
    }
    if(view==='seat'&&actors.every(row=>!row.path.length)){
      sit=clamp(sit+dt*1.3);
      food.visible=true;food.scale.setScalar(.6+ease(sit)*.4);
      if(still)for(const row of actors)if(joins(row))seatPose(row.rig,time,1,row.seat*1.14);
    }
    dust.visible=food.visible;
    if(served>=0){
      served=clamp(served+dt*1.15);
      const t=ease(served),[x,z]=circle(chair(cast.grandma.seat),1.14*t);
      serving.position.set(x,mix(1.2,.942,t)+.74*Math.sin(t*Math.PI),z);
      serving.scale.setScalar(1+.6*Math.sin(t*Math.PI));
    }
    if(dust.visible)dust.children.forEach((m,i)=>{
      const t=(i*.131+time*.52)%1;
      const atBowl=served===1&&i%3===0;
      m.position.set(Math.cos(i*2+time)*.128+(atBowl?serving.position.x:0),(atBowl?1:1.15)+t*.72,(atBowl?serving.position.z:.15)+.09*Math.sin(i*7));
      m.scale.set(.038,.093,.036).multiplyScalar(Math.sin(t*Math.PI));
    });
    if(view==='enter'&&shift===1&&!hero.path.length||view==='walk'&&!hero.path.length||view==='seat'&&sit===1){
      view=sit===1?'meal':'room';
      const fn=callback;callback=null;fn?.();
    }
    frameCamera();
    renderer.render(scene,camera);
  }
  function animate(now){
    raf=0;if(dead||document.hidden)return;
    const dt=now-last;
    if(dt>=39||!last){last=now;draw(Math.min(.105,dt*.001))}
    if(!paused&&!reduced.matches)raf=requestAnimationFrame(animate);
  }
  function refresh(){
    if(dead)return;
    cancelAnimationFrame(raf);last=0;draw(0);
    if(!document.hidden&&!paused&&!reduced.matches)raf=requestAnimationFrame(animate);
  }
  function resize(){
    lastShift=-1;
    width=canvas.clientWidth||1;height=canvas.clientHeight||1;
    renderer.setSize(width,height,false);refresh();
  }
  function pick(e){
    if(view==='street'){onPick('enter');return}
    if(view!=='room')return;
    let nearest=null,dist=Math.max(26,width*.069);
    for(const [id,[x,y]] of Object.entries(coords)){
      if(id==='player')continue;
      const delta=Math.hypot(x-e.offsetX,y+(cast[id]?width*.056:0)-e.offsetY);
      if(delta<dist){nearest=id;dist=delta}
    }
    if(nearest)onPick(nearest);
  }
  function lost(e){e.preventDefault();onLost()}
  const watcher=new ResizeObserver(resize);watcher.observe(canvas);
  canvas.addEventListener('click',pick);canvas.addEventListener('webglcontextlost',lost);
  document.addEventListener('visibilitychange',refresh);reduced.addEventListener('change',refresh);
  resize();
  return {
    walk(id,fn){
      callback=fn;
      if(id==='enter'){
        view='enter';hero.path=[[0,4.05],[0,2.72]];hero.turn=-.52;
      }else if(id==='feast'||id==='taste'){
        tasting=id==='taste';
        view='seat';
        for(const row of actors){
          if(!joins(row))continue;
          const angle=chair(row.seat),end=circle(angle,2),v=row.rig.root.position;
          row.path=row===hero?around(v.x,v.z,...end):[end];
          row.turn=angle+Math.PI;
        }
      }else{
        const [x,z]=stops[id],v=hero.rig.root.position;
        const target=cast[id]?[cast[id].x,0,cast[id].z]:marks[id];
        view='walk';hero.path=around(v.x,v.z,x,z);hero.turn=look(target[0]-x,target[2]-z);
        for(const row of actors)if(row!==hero)row.turn=row===cast[id]?look(x-row.x,z-row.z):row.a;
      }
      refresh();
    },
    serve(){served=0;serving.visible=true;refresh()},
    pause(flag){paused=flag;refresh()},
    destroy(){
      dead=true;cancelAnimationFrame(raf);watcher.disconnect();
      document.removeEventListener('visibilitychange',refresh);reduced.removeEventListener('change',refresh);
      canvas.removeEventListener('click',pick);canvas.removeEventListener('webglcontextlost',lost);
      const assets=new Set();
      scene.traverse(obj=>{if(obj.isMesh){assets.add(obj.geometry);assets.add(obj.material);if(obj.material.map)assets.add(obj.material.map)}});
      for(const asset of assets)asset.dispose();
      renderer.dispose();
    }
  };
}
