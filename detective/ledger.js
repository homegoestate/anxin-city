import {routes} from './routes.js?v=38.0.0';
import {cases} from './cases.js?v=38.0.0';

export const ids=routes.map(r=>r.id);
export const need=3;
export const letterKey='anxin.detective.supper.v1.';
const regions=new Map(routes.map(r=>[r.id,r]));
const mission=new Map(cases.map(c=>[c.id,c]));
export const accepts=id=>id==='letters'||[...ids,'whole'].some(k=>id==='letters-'+k);
export const assignment=d=>cases.find(c=>c.district===d.name);
const validStep=n=>[0,1,2].includes(n)?n:0;
function parse(s){
  if(!s||s.length>1200)return {};
  try{return JSON.parse(s)||{}}catch{return {}}
}
// A case is issued only once per district. District IDs are frozen to the envelopes
// so that reloading a mix of classic and tour saves never moves a letter.
export function openLetters(storage,archive){
  let durable=!!storage;
  const memory=new Map();
  function read(id){
    if(durable)try{return parse(storage.getItem(letterKey+id))}catch{durable=false}
    return {};
  }
  function write(id,next){
    memory.set(id,next);
    if(durable)try{storage.setItem(letterKey+id,JSON.stringify(next))}catch{durable=false}
  }
  function get(id,remember=false){
    if(!regions.has(id)&&id!=='whole')return null;
    const stored=read(id),live=memory.get(id)||{};
    const step=Math.max(validStep(stored.step),validStep(live.step));
    if(id==='whole'){
      const finished=ids.filter(k=>get(k).step===2);
      const unlocked=finished.length===ids.length;
      const state={id,unlocked,step:unlocked?step:0,finished};
      memory.set(id,{step:state.step});
      return state;
    }
    const route=regions.get(id);
    const have=new Map();
    for(const caseId of archive.done){
      const d=route.places.find(p=>p.name===mission.get(caseId)?.district);
      if(d)have.set(d.id,d);
    }
    const prior=arr=>Array.isArray(arr)?arr.filter(i=>have.has(i)):[];
    const order=[...new Set([...prior(stored.order),...prior(live.order),...have.keys()])].slice(0,need);
    const unlocked=order.length===need;
    const rec={order,step:unlocked?step:0};
    memory.set(id,rec);
    if(remember&&order.length&&JSON.stringify(stored.order)!==JSON.stringify(order))write(id,rec);
    return {id,route,unlocked,step:rec.step,clues:order.map(k=>have.get(k)),
      earned:[...have.values()],remaining:route.places.filter(p=>!have.has(p.id))};
  }
  return {
    get,get durable(){return durable},
    advance(id,n){
      archive.merge();
      const r=get(id);
      if(!r?.unlocked||n!==r.step+1||n>2)return false;
      write(id,{...memory.get(id),step:n});
      return true;
    }
  };
}
