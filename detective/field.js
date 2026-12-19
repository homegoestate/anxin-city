import { cases } from './cases.js?v=38.0.0';
import { interviews } from './interviews.js?v=38.0.0';
import { districtShapes } from '../atlas/geometry.js';
import { routes, byStop } from './routes.js?v=38.0.0';
import {harvestInvite,renderVisit} from './harvest.js?v=41.0.0';
import { streetFood } from './tour.js?v=38.0.0';

const destinations=[...new Set(cases.map(c=>interviews[c.id].stop))];
const at=stop=>cases.filter(c=>interviews[c.id].stop===stop);
const district=id=>at(id)[0].district;
const shortName=s=>district(s).length===2?district(s):district(s).slice(0,-1);
const stopOf=c=>interviews[c.id].stop;
const areas=[{id:'main',name:'經典七區',stops:destinations.slice(0,7)},...routes.map(r=>({id:r.id,name:r.name,stops:r.places.map(d=>d.stop.id)}))];
const walking=id=>cases.find(c=>'walk-'+c.id===id);
export const fieldRoute=id=>id==='map'||destinations.some(s=>'map-'+s===id)||!!walking(id);
const letters='ABC';
const lane='../first-day/lantern/assets/';
const stopLink=s=>'../?start=life&scene='+s+'&arrive=street';
const labelOffsets=[[-35,-65],[-84,21],[51,30],[53,-38],[10,-65],[-32,-46],[52,33]];
const clamp=(x,a,b)=>Math.max(a,Math.min(x,b));

export function mountField(app,{done,archive,pantry,img,showFind,assign,complete}){
  const reduced=matchMedia('(prefers-reduced-motion: reduce)');
  let paused=reduced.matches, disposed=false, world, mode='loading', route, current, area, phase, position;
  let region=areas[0], visibleStops=region.stops, wide=false;
  let found, asked, lastReply, pins=[], markers=[], timer, sequence=0;
  app.classList.add('is-field');
  app.innerHTML=`<section class="field" aria-label="小安的台南辦案地圖">
  <div class="field-view">
    <canvas class="field-canvas" aria-hidden="true"></canvas>
    <div class="field-poster" hidden></div>
    <svg class="connect" aria-hidden="true"></svg>
    <div class="field-pins"></div>
    <div class="field-nav"><a href="../?start=life" data-whole>← 台南散步</a><button data-motion></button></div>
    <div class="field-banner" role="status"></div>
    <div class="field-loading"><img src="${lane}xiaoan-happy.webp" alt=""><p>陪小安走進台南…</p><button class="plain" data-lite>改用插畫模式</button></div>
  </div>
  <div class="casebook" tabindex="-1"></div>
  </section>`;
  const q=s=>app.querySelector(s), stage=q('.field-view'), canvas=q('canvas'), book=q('.casebook'), layer=q('.field-pins'), wires=q('.connect'), poster=q('.field-poster'), banner=q('.field-banner'), loading=q('.field-loading');
  stage.insertAdjacentHTML('beforeend','<small class="field-scale">街景為行政區縮影</small>');
  const stageLink=q('[data-whole]');
  function here(){return !disposed && current && phase!=='map'}
  function tell(text){banner.textContent=text;banner.hidden=!text}
  function revealStreet(){
    if(stage.getBoundingClientRect().top<0)stage.scrollIntoView({block:'start'});
  }
  function panel(html){
    book.innerHTML=html;
    book.scrollTop=0;
  }
  function setPause(next){
    paused=next;
    q('[data-motion]').textContent=paused?'▷ 動起來':'Ⅱ 暫停';
    q('[data-motion]').setAttribute('aria-pressed',String(paused));
    world?.setPaused(paused);
    stage.classList.toggle('frozen',paused);
  }
  function clearPins(){
    layer.replaceChildren();wires.replaceChildren();markers=[];pins=[];
  }
  function placePins(rows){
    if(phase!=='map'||disposed||!pins.length)return;
    const w=stage.clientWidth,h=stage.clientHeight,occupied=[];
    pins.forEach(({id,button,line,dot},i)=>{
      const point=rows.find(r=>r.id===id);
      const hide=!point?.visible;
      button.hidden=hide;
      line.toggleAttribute('hidden',hide);dot.toggleAttribute('hidden',hide);
      if(hide)return;
      const {x,y}=point, [dx,dy]=labelOffsets[i%labelOffsets.length];
      const bw=button.offsetWidth/2+2;
      let best;
      for(const [ox,oy] of [[dx,dy],[dx,-dy],[0,-62],[0,60],[-87,-33],[87,39],[-67,73],[69,-80],[-92,0],[92,0],[12,105],[-12,-105]]){
        const px=clamp(x+ox,bw,w-bw),py=clamp(y+oy,82,h-25);
        const overlaps=occupied.filter(([cx,cy,b])=>Math.abs(px-cx)<bw+b+3&&Math.abs(py-cy)<46).length;
        const score=overlaps*1000+Math.hypot(px-x-dx,py-y-dy);
        if(!best||best.score>score)best={px,py,score};
      }
      if(best.score>=1000){
        for(let px=bw;px<=w-bw;px+=10)for(let py=80;py<h-22;py+=7){
          if(occupied.some(([cx,cy,b])=>Math.abs(px-cx)<bw+b+3&&Math.abs(py-cy)<46))continue;
          const score=Math.hypot(px-x,py-y);
          if(score<best.score)best={px,py,score};
        }
      }
      const {px,py}=best;
      occupied.push([px,py,bw]);button.style.left=px+'px';button.style.top=py+'px';
      for(const [k,v] of Object.entries({x1:x,y1:y,x2:px,y2:py}))line.setAttribute(k,v);
      dot.setAttribute('cx',x);dot.setAttribute('cy',y);
    });
  }
  function pinSet(){
    clearPins();
    layer.innerHTML=visibleStops.map(id=>`<button data-zone="${id}" aria-pressed="${area===id}" hidden>${shortName(id)}<span>${at(id).every(c=>done.has(c.id))?'✓':at(id).length}</span></button>`).join('');
    wires.innerHTML=visibleStops.map(()=>'<g><line hidden/><circle r="4" hidden/></g>').join('');
    pins=visibleStops.map((id,i)=>({id,button:layer.children[i],line:wires.children[i].firstElementChild,dot:wires.children[i].lastElementChild}));
  }
  function locate(rows){
    if(phase!=='search'||disposed)return;
    const w=stage.clientWidth,h=stage.clientHeight;
    for(const [i,el] of markers.entries()){
      const pt=rows.find(r=>r.index===i);
      el.hidden=!pt?.visible;
      if(el.hidden)continue;
      el.style.left=clamp(pt.x,24,w-24)+'px';el.style.top=clamp(pt.y-5,52,h-6)+'px';
    }
  }
  function markFound(){
    for(const [i,el] of markers.entries()){
      el.setAttribute('aria-label',letters[i]+' '+interviews[current.id].places[i]+(found.has(i)?'，已發現':''));
      el.textContent=found.has(i)?'✓':letters[i];
      el.classList.toggle('collected',found.has(i));
    }
  }
  function illustrated(){
    if(disposed||mode!=='illustrated')return;
    if(phase==='map'){
      const w=stage.clientWidth,h=stage.clientHeight;
      const width=Math.min(w/431,h/472);
      const dx=w/2-255*width,dy=h*.5-342*width;
      poster.innerHTML=`<svg width="100%" height="100%" aria-hidden="true"><g transform="translate(${dx} ${dy}) scale(${width})">
      ${districtShapes.map((d,i)=>`<path d="${d.path}" stroke="#86957b" stroke-width=".8" fill="${visibleStops.some(s=>district(s)===d.name)?'#f4c775':['#ccd7b3','#b5cc9e','#e8dbac'][i%3]}"/>`).join('')}</g></svg>`;
      placePins(visibleStops.map(id=>{const d=districtShapes.find(d=>d.name===district(id));return {id,x:dx+d.x*width,y:dy+d.y*width,visible:true}}));
    }else{
      if(!poster.querySelector('.paper-player')){
        poster.innerHTML=`<img class="paper-scene" src="${img(current)}" alt=""><img class="paper-player" src="${lane}xiaoan-happy.webp" alt="小安">`;
      }
      if(phase==='search'){
        const w=stage.clientWidth,h=stage.clientHeight;
        locate([.18,.50,.82].map((v,index)=>({index,x:w*v,y:h*.69,visible:true})));
      }
    }
  }
  function paperWalk(x,cb){
    clearTimeout(timer);
    const token=sequence;
    const person=poster.querySelector('.paper-player');
    if(person)person.style.left=x+'%';
    timer=setTimeout(()=>{if(!disposed&&sequence===token)cb()},paused?0:520);
  }
  function neighborhood(id,requested){
    if(!destinations.includes(id))return;
    const prevRegion=region;
    if(requested)region=requested;
    else if(!region.stops.includes(id))region=areas.find(r=>r.id===byStop(id).region);
    // A single view never needs more than seven district tags, including on small phones.
    const start=region.stops.length>7&&region.stops.indexOf(id)>=6?6:0;
    const group=region.stops.length>7?region.stops.slice(start,start+6):region.stops;
    const refocus=prevRegion!==region||!pins.length||!visibleStops.includes(id);
    area=id;
    if(refocus){
      visibleStops=group;wide=false;pinSet();
      if(world)world.focusRegion(visibleStops);else illustrated();
    }
    for(const p of pins)p.button.setAttribute('aria-pressed',String(p.id===id));
    const d=byStop(id);
    panel(`<div class="field-strip"><small>台南 37 區偵探巡迴</small><b>已破 ${cases.filter(c=>done.has(c.id)).length} / ${cases.length} 案</b></div>
      <div class="tr-links"><a href="#dining" class="inn-field">四季食堂</a><a href="#tour-${d.region}">巡迴冊 ${archive.book.collected.length}/37</a><a href="#passport" class="field-book">主線護照 ${archive.book.stamps.length}/7</a></div>
      <div class="tr-map-top"><select aria-label="切換辦案路線" data-region>${areas.map(r=>`<option value="${r.id}" ${region===r?'selected':''}>${r.name} · ${r.stops.length} 區</option>`).join('')}</select><button class="tr-pick" data-random>隨機接案 ↗</button></div>
      <div class="zone-list">${region.stops.map(s=>`<button data-zone="${s}" aria-pressed="${id===s}">${shortName(s)}</button>`).join('')}</div>
      <div class="jobs">${at(id).map(c=>`<a href="#walk-${c.id}"><img alt="" src="${img(c)}"><div><small>${done.has(c.id)?'✓ 已破案 · ':''}${interviews[c.id].speaker}・${c.place}</small><strong>${c.title}</strong></div><b>出發<br>→</b></a>`).join('')}</div>
      ${harvestInvite(pantry,d)}
      ${streetFood(d)}
      <div class="field-row"><a class="plain" href="${stopLink(id)}">逛逛${district(id)} →</a><button class="plain" data-overview aria-pressed="${wide}">${wide?'聚焦辦案區':'全市視角'}</button></div>`);
    book.querySelector('[data-region]').onchange=e=>{
      const next=areas.find(a=>a.id===e.target.value);
      const target=next.stops.find(s=>at(s).some(c=>!done.has(c.id)))||next.stops[0];
      neighborhood(target,next);
      book.querySelector('[data-region]').focus({preventScroll:true});
      revealStreet();
    };
  }
  function arrive(){
    if(!here()||phase!=='walk')return;
    phase='meet';tell('');
    const t=interviews[current.id];
    const url=world?.portraitFor('resident');
    position=url||lane+'xiaoan-calm.webp';
    meet();
  }
  function meet(){
    const t=interviews[current.id];
    panel(`<div class="field-strip"><small>01　街坊委託　/　${current.district}</small><a href="#${current.id}">桌上辦案</a></div>
      <h1>${current.title}</h1>
      <div class="field-speech"><img src="${position}" alt=""><div><b>${t.speaker}　·　${current.place}</b><p>${lastReply===null?t.welcome:t.questions[lastReply].reply}</p></div></div>
      ${pantry.at(current)?'<section class="hv-visit" aria-live="polite"></section>':''}
      <div class="field-ask">${t.questions.map((question,i)=>`<button data-question="${i}" aria-pressed="${i===lastReply}">${asked.has(i)?'✓ ':''}${question.ask}</button>`).join('')}</div>
      ${asked.size?'<button class="act accept" data-accept>接下委託，去找線索 →</button>':'<p class="field-note">選一句話，聽聽委託人怎麼說。</p>'}
      ${streetFood(byStop(t.stop))}`);
    if(pantry.at(current))renderVisit(book.querySelector('.hv-visit'),pantry,current);
  }
  function beginSearch(){
    if(phase!=='meet'||!asked.size)return;
    phase='search';
    layer.innerHTML=[0,1,2].map(i=>`<button data-seek="${i}" hidden></button>`).join('');
    markers=[...layer.children];
    markFound();searchPanel();revealStreet();
    if(mode==='3d')world.setEvidence(current.clues.map(c=>c.kind));
    else illustrated();
  }
  function searchPanel(){
    const t=interviews[current.id];
    panel(`<div class="field-strip"><small>02　現場搜索　/　${current.place}</small><b>已找 ${found.size} / 3</b></div>
      <h2>${found.size===3?'物證都到齊了！':current.task}</h2>
      <p class="field-note">${found.size===3?'帶回比對桌，挑出關鍵的兩件。':'點街上的字母，讓小安走過去。三處都查過再比對。'}</p>
      <div class="found-row">${t.places.map((name,i)=>`<button data-seek="${i}" class="${found.has(i)?'checked':''}"><b>${letters[i]}</b>${found.has(i)?current.clues[i].title:name}</button>`).join('')}</div>
      ${found.size===3?'<button class="act accept" data-desk>回到比對桌 →</button>':'<button data-recall class="plain">再聽一次委託 →</button>'}`);
  }
  function inspect(i){
    if(!here()||phase!=='search'||!current.clues[i]||app.ownerDocument.querySelector('#evidence[open]'))return;
    tell('');
    const local=sequence;
    found.add(i);
    markFound();
    searchPanel();
    showFind(current,i,()=>{
      if(!disposed && local===sequence && phase==='search'){
        const next=book.querySelector('[data-desk], [data-seek]:not(.checked)');
        next?.focus({preventScroll:true});
        if(next && next.getBoundingClientRect().bottom>innerHeight)next.scrollIntoView({block:'nearest'});
      }
    });
  }
  function seek(i){
    if(phase!=='search'||!current.clues[i])return;
    revealStreet();
    tell('小安正走向'+interviews[current.id].places[i]+'…');
    if(mode==='illustrated')paperWalk([18,50,82][i],()=>inspect(i));
    else if(!world.walkToEvidence(i))tell('等小安走穩，再點一次。');
  }
  function loadRoute(){
    if(disposed||!route||mode==='loading')return;
    const c=walking(route);
    if(world&&current&&phase==='search')world.setEvidence([]);
    stageLink.textContent=c?'← 辦案地圖':'← 台南散步';
    stageLink.href=c?'#map-'+stopOf(c):'../?start=life';
    loading.hidden=true;
    clearPins();tell('');poster.replaceChildren();
    if(!c){
      if(world&&current)world.overview();
      phase='map';current=null;
      const start=destinations.find(s=>'map-'+s===route)||stopOf(archive.book.next||archive.book.nextTour||cases[0]);
      neighborhood(start,route==='map'&&areas[0].stops.includes(start)?areas[0]:areas.find(a=>a.id===byStop(start).region));
      return;
    }
    current=c;assign(c);found=new Set();asked=new Set();lastReply=null;
    phase='walk';
    const t=interviews[c.id];
    panel(`<small>往${c.district}出發</small><h1>${c.title}</h1><p>${c.lead}</p><button class="plain" data-skip>直接到${t.speaker}身邊 →</button>`);
    tell('小安去找'+t.speaker+'…');
    if(world)world.walkTo(t.stop,'resident');
    else{illustrated();paperWalk(66,arrive)}
  }
  function lite(){
    if(disposed||mode==='illustrated')return;
    const previous=phase;
    mode='illustrated';
    const old=world;world=null;old?.destroy();
    poster.hidden=false;canvas.hidden=true;
    stage.dataset.mode=mode;
    if(previous==='search'||previous==='meet'){
      illustrated();tell('改用插畫，接著查案');return;
    }
    loadRoute();
  }
  function navigate(id){
    sequence++;clearTimeout(timer);
    route=id;
    loadRoute();
  }
  function action(e){
    const b=e.target.closest('button');
    if(!b||disposed)return;
    const d=b.dataset;
    if('lite' in d)return lite();
    if('motion' in d)return setPause(!paused);
    if(d.zone){
      neighborhood(d.zone);
      if(book.querySelector('.jobs')?.getBoundingClientRect().top>innerHeight-65)book.scrollIntoView({block:'nearest'});
      return;
    }
    if('random' in d){
      const fresh=destinations.filter(s=>s!==area&&at(s).every(c=>!done.has(c.id)));
      const pool=fresh.length?fresh:destinations.filter(s=>s!==area);
      const target=pool[Math.floor(Math.random()*pool.length)];
      location.hash='walk-'+(at(target).find(c=>!done.has(c.id))||at(target)[0]).id;
      return;
    }
    if('overview' in d){
      if(!world){location.href='../?start=life';return}
      wide=!wide;
      world.focusRegion(wide?[]:visibleStops);
      b.setAttribute('aria-pressed',String(wide));b.textContent=wide?'聚焦辦案區':'全市視角';return;
    }
    if('skip' in d&&phase==='walk'){
      if(world){world.street(stopOf(current));world.setPaused(true);world.walkTo(stopOf(current),'resident');world.setPaused(paused)}
      else{clearTimeout(timer);arrive()}
    }
    if('question' in d&&phase==='meet'){
      lastReply=+d.question;asked.add(lastReply);meet();
      book.querySelector('[data-question="'+lastReply+'"]').focus({preventScroll:true});
    }
    if('accept' in d)beginSearch();
    if('seek' in d)seek(+d.seek);
    if('desk' in d&&phase==='search'&&found.size===3)complete(current);
    if('recall' in d&&phase==='search'){
      world?.setEvidence([]);clearTimeout(timer);clearPins();tell('');
      phase='meet';meet();revealStreet();
    }
  }
  function resident(id){
    if(phase==='map')neighborhood(id);
    else if(phase==='search')book.querySelector('[data-recall]')?.click();
  }
  function destroy(){
    disposed=true;clearTimeout(timer);
    world?.destroy();world=null;
    observer.disconnect();app.classList.remove('is-field');app.removeEventListener('click',action);
    reduced.removeEventListener('change',motionChanged);
  }
  function motionChanged(){setPause(reduced.matches)}
  const observer=new ResizeObserver(illustrated);
  observer.observe(stage);
  app.addEventListener('click',action);
  setPause(paused);
  reduced.addEventListener('change',motionChanged);
  import('../life-world.js?v=40.0.0').then(({createLifeWorld})=>{
    if(disposed||mode!=='loading')return;
    world=createLifeWorld({canvas,onDining:()=>location.hash="dining",onChoose:resident,onResident:resident,onSelectLabels:placePins,onFieldPoints:locate,onInspect:inspect,
      onArrive:id=>{if(current&&id===stopOf(current))arrive()},onError:lite});
    mode='3d';stage.dataset.mode=mode;setPause(paused);loadRoute();
  }).catch(lite);
  return {navigate,destroy};
}
