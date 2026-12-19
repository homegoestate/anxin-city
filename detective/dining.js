import {routes,districts} from './routes.js?v=38.0.0';
import {ids,assignment,need} from './ledger.js?v=39.0.0';
import {files} from './letters.js?v=39.0.0';
import {postmarks} from './postmarks.js?v=39.0.0';
import {supperArt} from './teahouse.js?v=39.0.0';
import {dishTitle,seasonFor,taipeiMonth,matched,secret} from './harvest-data.js?v=41.0.0';
import {kitchenArt} from './kitchen-art.js?v=41.0.0';
import {finds,courses} from './dining-dialogue.js?v=40.0.0';

const key='anxin.detective.dining.v1';
const all=Object.keys(finds),things=id=>all.find(k=>finds[k].route===id);
const walk=(id,title,cls='')=>`<button class="${cls}" data-go="${id}">${title}</button>`;
const link=(id,title,cls='')=>`<a class="${cls}" href="#${id}">${title} →</a>`;
const stamp=id=>`<span class="dn-stamp" aria-hidden="true">${supperArt(id)}</span>`;
const session=new Set();

export function mountDining(app,{ledger,store,pantry,menu,autoTable}){
  const q=s=>app.querySelector(s),isDone=()=>ledger.get('whole').step===2;
  let durable=!!store,world,pending,gone=false,mode='street',pins='people',paused=false,coords,who;
  const guests={};
  const season=menu&&seasonFor(menu.month);
  const month=pantry.trip()?.month||taipeiMonth();
  const basket=link('harvest-'+month,month+' 月菜籃 · 出門找食材','hv-basket-link');
  let tasting=false;
  for(const r of routes){
    const state=ledger.get(r.id);
    guests[r.id]=state.clues.at(-1)||r.places[0];
  }
  for(const visitor of menu?.guests||[])guests[visitor.region]=visitor;
  function merge(){
    if(!durable)return;
    try{
      const saved=JSON.parse(store.getItem(key)||'[]');
      if(Array.isArray(saved))for(const id of all)if(saved.includes(id))session.add(id);
    }catch{durable=false}
  }
  merge();
  app.innerHTML=`<section class="dn" data-room="street" data-engine="loading" aria-label="四季食堂實境故事">
    <div class="dn-heading"><div><small>台南偵探巡迴　／　特別篇</small><h1>阿嬤的四季食堂</h1></div>
      <a href="#letters" class="dn-book">四封信 <b>${ledger.get('whole').finished.length}/4</b></a></div>
    <div class="dn-grid">
      <div class="dn-left">
        <div class="dn-stage">
          <canvas aria-label="小安走進紅瓦食堂，和阿嬤、四路居民圍坐團圓" role="img"></canvas>
          <div class="dn-still" aria-hidden="true">${supperArt('house')}</div>
          <div class="dn-pins"></div>
          <div class="dn-corner" aria-live="polite">巷口的燈亮了…</div>
          <button data-pause hidden>暫停</button>
        </div>
        <div class="dn-modes" hidden><button data-mode="people">找人聊天</button><button data-mode="clues">找線索 <span></span></button></div>
      </div>
      <div class="dn-side"><div class="dn-talk" aria-live="polite" aria-atomic="true"></div>
        <div class="dn-choice" hidden>
          <label for="dn-who">邀請別區的朋友來聊聊</label>
          <select id="dn-who">${routes.map(r=>`<optgroup label="${r.name}">${r.places.map(d=>`<option value="${d.id}">${d.name} · ${d.stop.resident}｜${d.food}</option>`).join('')}</optgroup>`).join('')}</select>
        </div>
      </div>
    </div>
    <div class="dn-path"></div><footer><a href="../?start=life">← 回安心城地圖</a><a href="#map">去 37 區辦案 →</a></footer>
  </section>`;
  const root=q('.dn'),talk=q('.dn-talk'),layer=q('.dn-pins'),choice=q('.dn-choice'),select=q('#dn-who');
  const sign=q('.dn-corner'),pause=q('[data-pause]'),modes=q('.dn-modes');
  function say(speaker,words,actions='',badge='',extra=''){
    talk.innerHTML=`<div class="dn-said">${badge}<div><h2 tabindex="-1">${speaker}</h2><p>${words}</p></div></div>
      ${extra}<div class="dn-options">${actions}</div>`;
    if(mode!=='street')talk.querySelector('h2').focus({preventScroll:true});
  }
  function routeStatus(){
    const end=ledger.get('whole');
    q('.dn-path').innerHTML=`<div><b>${end.step===2?'四封信已到齊，今晚一起吃飯':end.unlocked?'四封信已到齊，還差最後一頁':'怎麼吃到團圓飯？'}</b>
      <span>${end.step===2?'可以隨時回來，和阿嬤再吃一頓。':'每條路線在 3 個不同區各破一案，解開四封信，再破全台南大案。食堂觀察是額外練習，舊案都算。'}</span></div>
      <div class="dn-steps">${routes.map(r=>{
        const state=ledger.get(r.id);
        return link('letters-'+r.id,r.name+'　'+(state.step===2?'已解開':state.unlocked?'拆信':state.clues.length+'/'+need+' 區'));
      }).join('')}</div>
      ${end.unlocked?link('letters-whole',end.step===2?'回顧大案與交屋四問':'解開阿嬤沒簽的第二頁','dn-gold'):''}
      <small>${durable?'食堂線索存在這個瀏覽器。':'這次找到的食堂線索只在本頁保留。'}食堂為虛構故事場景。</small>`;
  }
  function place(points){
    coords=points;
    if(mode!=='room'||!world)return;
    for(const btn of layer.children){
      const [x,y]=points[btn.dataset.go];
      const a=Math.round(Math.max(btn.offsetWidth/2+4,Math.min(layer.clientWidth-btn.offsetWidth/2-4,x)));
      const object=!!finds[btn.dataset.go];
      const b=Math.round(Math.max(object?72:btn.offsetHeight/2+3,y-(object?1:24)));
      if(btn.offsetLeft!==a)btn.style.left=a+'px';
      if(btn.offsetTop!==b)btn.style.top=b+'px';
    }
  }
  function buttons(){
    layer.innerHTML='';
    modes.hidden=choice.hidden=mode!=='room';
    if(mode!=='room')return;
    q('[data-mode="clues"] span').textContent=session.size+'/4';
    for(const b of modes.children)b.setAttribute('aria-pressed',String(b.dataset.mode===pins));
    layer.innerHTML=(pins==='people'?['grandma',...ids]:all).map(id=>{
      const name=id==='grandma'?'阿嬤':guests[id]?.stop.resident||finds[id]?.label;
      return walk(id,(session.has(id)?'✓ ':'')+name,id==='grandma'?'dn-gran':finds[id]?'dn-obj':'');
    }).join('');
    if(coords)place(coords);
  }
  function guidance(id){
    const st=ledger.get(id),d=guests[id];
    const next=st.remaining.includes(d)?d:st.remaining[0];
    if(st.unlocked)return link('letters-'+id,(st.step===2?'回顧':'拆信')+' · '+files[id].title,'dn-primary');
    return link('walk-'+assignment(next).id,'去'+next.name+'辦案','dn-primary')+link('letters-'+id,'來信 '+st.clues.length+'/'+need);
  }
  function welcome(){
    const end=ledger.get('whole');
    say('阿嬤招手了',end.step===2?'你的碗一直擺在老位置。人都到齊了，進來吃飯囉！':'小安，快進來！交屋前想請大家再聚一聚。四路的朋友都來了，還有幾件事得請你幫忙。',
      walk('enter','跟小安走進食堂 →','dn-primary')+basket+link('letters','翻開四封來信'));
  }
  function grandma(){
    const end=ledger.get('whole'),other=all.find(k=>!session.has(k));
    const action=end.step===2?walk('feast','大家入席，開飯囉！','dn-primary'):
      end.unlocked?link('letters-whole','幫阿嬤看最後一頁','dn-gold'):
      other?walk(finds[other].route,'找'+guests[finds[other].route].stop.resident+'聊聊 →','dn-primary'):link('letters','接著查四封來信','dn-primary');
    say('阿嬤',end.step===2?'來，碗筷齊了。先把案卷擱旁邊，大家過來坐！':
      !other?'四樣記號你都找到了！偷告訴你，我在灶邊藏了兩碗甜湯。看完信，記得再回來。':
      '先坐一下，灶上還在燉湯。點點屋裡的朋友，聽聽他們帶了什麼來。想查東西，就按「找線索」。',
      action+'<button data-switch>找線索</button>'+basket+(menu&&!isDone()?walk('taste','和阿嬤試吃'+dishTitle(menu)):''));
  }
  function chat(id,ask=false){
    who=id;const d=guests[id],k=things(id);
    select.value=d.id;
    const from=ledger.get(id).clues.includes(d);
    say(d.name+' · '+d.stop.resident,ask?finds[k].hint:from?postmarks[d.id]:d.flavor,
      ask?walk(k,'走去看'+finds[k].label+' →','dn-primary')+'<button data-taste>聊聊'+d.food+'</button>':
        '<button class="dn-primary" data-ask>你在食堂發現了什麼？</button>'+link('walk-'+assignment(d).id,'回'+d.name+'辦案'),stamp(id),
      `<small>${from?'帶著信來了':'帶來的家鄉味'}　·　${d.food}</small>`);
  }
  function found(k){
    const f=finds[k],id=f.route,state=ledger.get(id),letters=state.clues.map(d=>d.name).join('、');
    say('✓ '+f.label+'　'+session.size+'/4',f.detail,guidance(id)+walk('grandma','回去找阿嬤'),stamp(id),
      `<details><summary>楊代書的提醒 · ${files[id].skill}</summary><p>${files[id].lesson}</p></details>
      <small>${state.route.name}　·　${letters?'收到'+letters+'來信':'還沒收到信'}</small>`);
  }
  function inspect(k){
    if(session.has(k)){found(k);return}
    const f=finds[k];
    say('小安仔細看 · '+f.label,f.question,f.choices.map((label,i)=>`<button data-look="${k}" data-index="${i}">${label}</button>`).join(''),stamp(f.route),
      '<p class="dn-retry" role="status" hidden></p>');
  }
  function meal(i=0){
    if(menu){
      const guest=menu.guests[0],title=dishTitle(menu);
      if(i===1)world?.serve();
      const lines=[
        ['阿嬤',season.welcome+' 今天還有你做的'+title+'，我想先嚐一口。','幫阿嬤盛一碗湯'],
        ['小安','這次走了'+[...new Set(menu.guests.map(g=>g.name))].join('、')+'。大家一邊聊房子的事，一邊幫我把菜籃裝滿。','聽聽街坊的話'],
        [guest.stop.resident+(tasting?'的字條':''),'給小安，謝謝你來'+guest.name+'幫忙。'+menu.ingredients[0].voice,'聽阿嬤說'],
        ['阿嬤',matched(menu)?secret(menu.month).memory:'下回來，換一樣食材，或是幫我挑個新配料。只要飯桌還在，這裡就有你的位置。','再聽一次']
      ];
      const [speaker,words,label]=lines[i];
      say(speaker,words,`<button data-course="${(i+1)%4}" class="dn-primary">${label}</button>`+
        link('harvest-'+menu.month,'換一道菜')+(tasting?link('letters','辦大案，邀大家入席'):link('letters-whole','做結案卡、問楊代書')),'',
        `<small>${menu.month} 月 · ${title}　／　${season.sides}</small>`);
      return;
    }
    const [speaker,text,button]=courses[i];
    if(i===1)world?.serve();
    const d=guests[who]||guests.city;
    const thanks=`我從${d.name}帶來的${d.food}，也幫你留了一份。${text}`;
    say(i===2?d.stop.resident:speaker,i===2?thanks:text,`<button data-course="${(i+1)%courses.length}" class="dn-primary">${button}</button>`+
      link('letters-whole','做結案卡、問楊代書'),'',
      '<small>宏國地政 × 易丞地政　·　團圓結局</small>');
  }
  function arrive(id){
    if(gone)return;
    pending=null;
    if(id==='enter'&&autoTable){
      autoTable=false;
      mode='room';
      queueMicrotask(()=>go(isDone()?'feast':'taste'));
      return;
    }
    tasting=id==='taste';
    mode=root.dataset.room=id==='feast'||tasting?'meal':'room';
    root.dataset.table=mode==='meal'?(tasting?'taste':'reunion'):'';
    sign.textContent=mode==='meal'?(tasting?'和阿嬤試菜':'團圓飯 · 六人到齊'):'四季食堂 · 屋裡';
    if(mode==='meal'&&menu)q('.dn-still').innerHTML=kitchenArt(menu,3);
    pins=finds[id]?'clues':'people';
    buttons();
    if(mode==='meal')meal();
    else if(id==='grandma'||id==='enter')grandma();
    else if(guests[id])chat(id);
    else inspect(id);
  }
  function go(id){
    if(gone||pending||mode==='meal'||(mode==='street')!==(id==='enter'))return;
    if(id==='feast'&&!isDone()||id==='taste'&&!menu)return;
    pending=id;mode=root.dataset.room='moving';buttons();
    sign.textContent=id==='enter'?'小安推門進來了…':id==='feast'?'大家拉開椅子…':id==='taste'?'阿嬤來試菜囉…':'小安走過去…';
    talk.innerHTML='<p class="dn-wait">'+sign.textContent+'</p>';
    if(matchMedia('(max-width: 800px)').matches&&root.getBoundingClientRect().top<0)root.scrollIntoView({block:'start'});
    if(world)world.walk(id,()=>arrive(id));
    else if(root.dataset.engine==='story')arrive(id);
  }
  function fallback(){
    if(gone)return;
    world?.destroy();world=null;root.dataset.engine='story';pause.hidden=true;
    if(pending)arrive(pending);
    else buttons();
    if(mode==='street')sign.textContent='食堂 · 圖文模式';
  }
  function click(e){
    const b=e.target.closest('button');if(!b)return;
    const d=b.dataset;
    if(d.pause!=null){
      paused=!paused;world?.pause(paused);b.textContent=paused?'播放':'暫停';return;
    }
    if(pending)return;
    if(d.go)go(d.go);
    else if(d.mode||d.switch!=null){
      pins=d.mode||'clues';buttons();
      say(pins==='people'?'聽聽家鄉話':'找找屋裡的記號',pins==='people'?'點名字聊天，也可以從下方邀請別區的朋友。':'點屋裡的物件，跟小安一起找記號。找到四個，回去問阿嬤藏了什麼。',walk('grandma','和阿嬤聊聊'));
    }else if(d.ask!=null||d.taste!=null)chat(who,d.ask!=null);
    else if(d.look){
      const f=finds[d.look];
      if(+d.index!==f.right){
        const msg=q('.dn-retry');msg.hidden=false;msg.textContent=f.retry;
      }else{
        merge();session.add(d.look);
        if(durable)try{store.setItem(key,JSON.stringify([...session]))}catch{durable=false}
        buttons();found(d.look);routeStatus();
      }
    }else if(d.course!=null)meal(+d.course);
  }
  root.addEventListener('click',click);
  select.insertAdjacentHTML('afterbegin','<option value="" disabled selected>挑一位居民 · 全台南 37 區</option>');
  select.onchange=()=>{const d=districts.find(d=>d.id===select.value);if(d){guests[d.region]=d;go(d.region)}};
  routeStatus();welcome();
  if(autoTable)go('enter');
  import('./dining-world.js?v=41.0.0').then(({openRoom})=>{
    if(gone)return;
    world=openRoom(q('canvas'),{menu,onPick:go,onPins:place,onLost:fallback});
    root.dataset.engine='3d';pause.hidden=false;
    if(pending)world.walk(pending,()=>arrive(pending));
    else sign.textContent='黃昏 · 食堂門口';
  }).catch(fallback);
  return {destroy(){gone=true;world?.destroy();root.removeEventListener('click',click)}};
}
