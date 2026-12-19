import {cases} from './cases.js?v=38.0.0';
import {town,crop,seasonFor,matched,toppings} from './harvest-data.js?v=41.0.0';

// Only fictional, allowlisted game choices. Cases and old letters remain authoritative.
export const pantryKey='anxin.detective.pantry.v1.';
export function openPantry(store,archive){
  let durable=!!store;
  const cache=new Map();
  const read=k=>{
    if(durable)try{
      const s=store.getItem(pantryKey+k);
      if(s&&s.length<100000)cache.set(k,JSON.parse(s));
    }catch(e){if(!(e instanceof SyntaxError))durable=false}
    return cache.get(k);
  };
  function put(k,value){
    cache.set(k,value);
    if(durable)try{store.setItem(pantryKey+k,JSON.stringify(value))}catch{durable=false}
  }
  const solved=d=>cases.some(c=>c.district===d.name&&archive.done.has(c.id));
  const valid=r=>r&&crop(r.fruit)?.months.includes(r.month)&&!!town(r.area);
  const same=(a,b)=>a.month===b.month&&a.fruit===b.fruit&&a.area===b.area;
  const trip=()=>{const r=read('trip');return valid(r)?r:null};
  const unpack=r=>({month:r.month,fruit:r.fruit,area:r.area});
  function stash(){
    const rows=read('basket');
    return Array.isArray(rows)?rows.filter(r=>valid(r)&&solved(town(r.area))).map(unpack):[];
  }
  function basket(m){
    const rows=stash().filter(r=>r.month===m);
    return [...new Set(rows.reverse().map(r=>r.fruit))].map(crop);
  }
  function validRecipe(r){
    if(!r||!seasonFor(r.month)||!['ice','warm'].includes(r.style)||!toppings(r.style).includes(r.garnish))return false;
    if(!Array.isArray(r.ids)||r.ids.length<1||r.ids.length>2||new Set(r.ids).size!==r.ids.length)return false;
    return r.ids.every(id=>crop(id)?.months.includes(r.month));
  }
  function menu(r){
    if(!validRecipe(r))return null;
    const stashRows=stash();
    const rows=r.ids.map((f,i)=>stashRows.find(row=>row.month===r.month&&row.fruit===f&&row.area===r.areas?.[i]));
    if(!rows.every(Boolean))return null;
    return {season:seasonFor(r.month).id,month:r.month,ingredients:r.ids.map(crop),guests:rows.map(row=>town(row.area)),style:r.style,garnish:r.garnish};
  }
  function draft(m){
    const r=read('prep'+m);
    if(!r||r.month!==m||!validRecipe(r)||![0,1,2].includes(r.phase))return null;
    const foods=basket(m);
    if(r.ids.some(id=>!foods.includes(crop(id))))return null;
    return {month:m,ids:r.ids,style:r.style,garnish:r.garnish,phase:r.phase};
  }
  return {
    get durable(){return durable},trip,solved,basket,stash,draft,
    begin(month,fruit,area){
      const r={month,fruit,area};
      if(!valid(r))return false;
      const old=trip();
      if(!old||!same(r,old))put('trip',{...r,spoke:false});
      return true;
    },
    at(c){
      const r=trip();
      return r&&town(r.area).name===c.district?r:null;
    },
    speak(c){
      const r=this.at(c);if(!r)return false;
      put('trip',{...unpack(r),spoke:true});return true;
    },
    collect(c){
      archive.merge();
      const r=this.at(c);
      if(!r||r.spoke!==true||!solved(town(r.area)))return false;
      const rows=stash().filter(row=>!same(row,r));
      put('basket',[...rows,unpack(r)]);put('trip',null);
      const choices=basket(r.month);
      const style=seasonFor(r.month).id==='summer'?'ice':'warm';
      this.prepare({month:r.month,ids:choices.slice(0,2).map(f=>f.id),style,garnish:toppings(style)[0],phase:0});
      return r.month;
    },
    prepare(r){
      if(!validRecipe(r)||![0,1,2].includes(r.phase))return false;
      const foods=basket(r.month);
      if(!r.ids.every(id=>foods.includes(crop(id))))return false;
      put('prep'+r.month,{month:r.month,ids:[...r.ids],style:r.style,garnish:r.garnish,phase:r.phase});return true;
    },
    finish(m,topping){
      const r=draft(m);
      if(r?.phase!==2||!toppings(r.style).includes(topping))return null;
      const rows=stash().reverse().filter(t=>t.month===m);
      const recipe={month:m,ids:r.ids,style:r.style,garnish:topping,areas:r.ids.map(f=>rows.find(t=>t.fruit===f).area)};
      const plate=menu(recipe);
      if(!plate)return null;
      put('dish'+m,recipe);put('latest',m);
      if(matched(plate))put('special'+m,recipe);
      this.prepare({...r,phase:0,garnish:topping});
      return plate;
    },
    plate(m=read('latest')){
      if(!seasonFor(m))return null;
      const r=read('dish'+m);
      return r?.month===m?menu(r):null;
    },
    special(m){
      const r=read('special'+m);
      const plate=seasonFor(m)&&r?.month===m&&menu(r);
      return plate&&matched(plate)?plate:null;
    },
    months(){return Array.from({length:12},(_,i)=>i+1).filter(m=>!!this.plate(m))}
  };
}
