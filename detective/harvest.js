import {routes} from './routes.js?v=38.0.0';
import {assignment} from './ledger.js?v=39.0.0';
import {interviews} from './interviews.js?v=38.0.0';
import {seasons,seasonFor,taipeiMonth,source,checked,cropsIn,crop,town,origin,garnish,toppings,dishTitle,matched,secret} from './harvest-data.js?v=41.0.0';
import {ingredientArt,kitchenArt} from './kitchen-art.js?v=41.0.0';

const art=f=>`<span class="hv-fruit" aria-hidden="true">${ingredientArt(f)}</span>`;
const nav=(id,title,style='')=>`<a class="hv-btn ${style}" href="#${id}">${title}</a>`;
const format=m=>m.month+' 月 · '+dishTitle(m);
const home='harvest';
const goal=(m,d)=>home+'-'+m+(d?'-'+d.id:'');
const options=(ds,selected)=>ds.map(d=>`<option value="${d.id}" ${d===selected?'selected':''}>${d.name} · ${interviews[assignment(d).id].speaker}</option>`).join('');
function stock(m,pantry){
  const info=pantry.basket(m),prev=pantry.plate(m);
  return `<div class="hv-stock"><div><b>${m} 月菜籃 · ${info.length} 樣</b>
    ${info.length?`<div class="hv-row">${info.map(f=>`<span>${art(f)}${f.name}</span>`).join('')}</div>`:'<span>問食材、破一案，就能回家做菜。舊章也算。</span>'}</div>
    ${info.length?nav('cook-'+m,pantry.draft(m)?.phase?'繼續做菜 →':'和阿嬤做菜 →','hv-go'):''}
    ${prev?nav('table-'+m,'回味這一桌','hv-quiet'):''}</div>`;
}
export function harvestRoute(id){
  const match=/^(harvest|cook|table|special)(?:-(1[0-2]|[1-9])(?:-([a-z-]+))?)?$/.exec(id);
  if(!match)return null;
  return {view:match[1],month:Number(match[2])||taipeiMonth(),place:town(match[3])};
}
export function harvestInvite(pantry,d){
  const trip=pantry.trip(),m=trip&&!d?trip.month:taipeiMonth();
  const previous=pantry.basket(m),f=trip&&!d?crop(trip.fruit):cropsIn(m).find(f=>d&&f.places.includes(d.id))||cropsIn(m)[0];
  return `<a class="hv-invite" href="#${goal(m,d)}">${art(f)}<span><b>${d?'到'+d.name+'提菜籃':'阿嬤的四季菜籃'}</b>
     <small>${trip&&!d?'繼續找'+town(trip.area).name+'的'+f.name:previous.length?m+' 月已收 '+previous.length+' 樣 · 回家做菜':m+' 月 · 找食材，破案回家做菜'}</small></span><b>→</b></a>`;
}
export function renderVisit(root,pantry,c){
  const r=pantry.at(c);
  if(!r)return;
  const f=crop(r.fruit),d=town(r.area),s=origin(f,d),speaker=interviews[c.id].speaker;
  const ready=pantry.solved(d);
  const intro=s===d?'就在這裡收成':s.name+'送來的食材';
  root.innerHTML=`<div class="hv-drop">${art(f)}<div><b>${r.month} 月 · ${f.name}</b><small>${intro}　·　${ready?'這區已破案':'破案後裝進菜籃'}</small></div></div>
    ${r.spoke?`<p>${speaker}「${f.voice}」</p>`:''}
    ${!r.spoke?`<button class="hv-btn" data-ask-food>問${speaker}，${f.name}有什麼故事？</button>`:
      ready?`<button class="hv-btn hv-go" data-keep-food>收下${f.name}，回菜籃 →</button>`:'<small>食材先替你留著。聽完委託、找齊物證，再回來領。</small>'}`;
  const ask=root.querySelector('[data-ask-food]'),keep=root.querySelector('[data-keep-food]');
  if(ask)ask.onclick=()=>{
    pantry.speak(c);renderVisit(root,pantry,c);
    root.querySelector('button')?.focus({preventScroll:true});
    root.scrollIntoView({block:'nearest'});
  };
  if(keep)keep.onclick=()=>{
    const m=pantry.collect(c);
    if(m)location.hash=goal(m);
    else location.hash=home;
  };
}
function visitButton(f,d,pantry){
  return `<button class="hv-btn hv-go" data-pick-food="${f.id}">${pantry.solved(d)?'找'+interviews[assignment(d).id].speaker+'取貨':'去'+d.name+'辦案'} →</button>`;
}
export function mountHarvest(app,{view,month:m,place},pantry){
  if(view==='cook'&&pantry.basket(m).length){cook(app,m,pantry);return}
  const now=taipeiMonth(),season=seasonFor(m),trip=pantry.trip(),basket=pantry.basket(m);
  const active=trip?.month===m&&!place?trip:null;
  const priority=f=>active?.fruit===f.id?-9:place&&f.places.includes(place.id)?-4:basket.includes(f)?2:0;
  const list=cropsIn(m).sort((a,b)=>priority(a)-priority(b));
  const first=active?town(active.area):place;
  if(active&&!crop(active.fruit).places.includes(first.id))place=first;
  const months=pantry.months();
  const specials=months.filter(n=>pantry.special(n));
  const note=secret(m),got=specials.includes(m);
  app.innerHTML=`<section class="hv" data-season="${season.id}">
    <header class="hv-head"><div><small>四季食堂　／　台南 37 區</small><h1>阿嬤的四季菜籃</h1></div>${nav('dining','回食堂')}</header>
    <div class="hv-rail">${seasons.map(s=>{
      const month=s===season?m:s.months.includes(now)?now:s.months[1];
      return `<a href="#${goal(month,place)}" data-quarter="${s.id}" aria-current="${s===season}">${s.name}<small>${s.months[0]}–${s.months[2]} 月</small></a>`;
    }).join('')}</div>
    <nav class="hv-months" aria-label="選擇故事月份">${season.months.map(k=>
      `<a href="#${goal(k,place)}" aria-current="${k===m}">${k} 月${k===now?'・本月':''}${months.includes(k)?' ✓':''}</a>`).join('')}
      ${m!==now?nav(goal(now,place),'本月','hv-quiet'):''}</nav>
    <div class="hv-banner"><div><span class="hv-portrait" aria-hidden="true">${art(list[0])}</span><p>${season.opener}</p></div>${stock(m,pantry)}</div>
    <details class="hv-secret"><summary>${got?'✦ 已解開 · '+note.name:'✧ '+m+' 月食材謎語，猜猜阿嬤的私房菜'}</summary>
      <p>${got?note.memory:note.hint}</p>
      ${got?nav('special-'+m,'再嚐這道私房菜 →'):'<small>找到兩樣放進同一碗，剉冰或甜湯都行。</small>'}
    </details>
    <div class="hv-controls"><div><h2>${place?place.name+'的菜籃':m+' 月，去哪裡找食材？'}</h2>
      <p>${place?'先列在地產物，其他食材由街坊從標示的產區帶來。':'點食材下的區名能換產地，也可以指定一區，請街坊代帶。'}</p></div>
      <label>想去哪一區？<select data-town-pick><option value="">所有產區</option>${routes.map(r=>`<optgroup label="${r.name}">${options(r.places,place)}</optgroup>`).join('')}</select></label>
    </div>
    <div class="hv-grid">${list.map(f=>{
      const d=place||(active?.fruit===f.id?first:town(f.places[0])),src=origin(f,d);
      const why=basket.includes(f)?'✓ 已入籃':active?.fruit===f.id?'繼續委託':d===src?'產地':'街坊代帶';
      const when=f.months[0]+(f.months[0]>f.months.at(-1)?' 月至隔年 ':'–')+f.months.at(-1)+' 月';
      return `<article data-fruit="${f.id}"><div class="hv-drop">${art(f)}<div><small>${why}</small><h3>${f.name}</h3></div></div>
        <small>常見 ${when}</small>
        ${place?`<p>${supplyText(d,f)}</p>`:`<label>產區<select data-origin aria-label="${f.name}的產區">${options(f.places.map(town),d)}</select></label>`}
        <div data-trip>${visitButton(f,d,pantry)}</div>
      </article>`;
    }).join('')}</div>
    <section class="hv-book"><h2>阿嬤的菜簿　${months.length} / 12 月</h2>
      <p>每月記下最後一桌，猜中的私房菜另外珍藏。食材留在當月菜籃，可以再做一道。</p>
      ${months.length?`<div class="hv-album">${months.map(n=>nav('table-'+n,format(pantry.plate(n))+' →')).join('')}</div>`:''}
      ${specials.length?`<h3>私房菜　${specials.length} / 12</h3><div class="hv-album">${specials.map(n=>nav('special-'+n,'✦ '+n+' 月 · '+secret(n).name)).join('')}</div>`:''}
    </section>
    <div class="hv-notes">依台灣月份開場，可自由換季。月份採<a target="_blank" rel="noopener noreferrer" href="${source}">臺南市農業局農產分布及產期 ↗</a>所列常見產期或盛產期，實際採收看天候。芒果採改良種，洋香瓜採 1–2 月盛產期。${checked} 查核。居民代帶與料理為虛構故事。${pantry.durable?'菜籃存於這個瀏覽器。':'無法使用儲存空間，菜籃只在本頁保留。'}</div>
    <footer>${nav('map','回辦案地圖')+nav('letters','四封信與大案 →')}</footer>
  </section>`;
  app.querySelector('[data-town-pick]').onchange=e=>{location.hash=goal(m,town(e.target.value))};
  for(const card of app.querySelectorAll('[data-fruit]')){
    const f=crop(card.dataset.fruit),picker=card.querySelector('select');
    let d=place||town(picker.value);
    if(picker)picker.onchange=()=>{
      d=town(picker.value);
      card.querySelector('[data-trip]').innerHTML=visitButton(f,d,pantry);
    };
    card.onclick=e=>{
      if(!e.target.closest('[data-pick-food]'))return;
      if(pantry.begin(m,f.id,d.id))location.hash='walk-'+assignment(d).id;
    };
  }
}
function supplyText(d,f){
  const src=origin(f,d);
  return (d===src?'在地採收':'來自'+src.name)+' · '+interviews[assignment(d).id].speaker;
}

function cook(app,m,pantry){
  const foods=pantry.basket(m),season=seasonFor(m);
  const fallback=season.id==='summer'?'ice':'warm';
  let state=pantry.draft(m)||{month:m,ids:[foods[0].id],style:fallback,garnish:toppings(fallback)[0],phase:0};
  const draw=(error='',done=false)=>{
    const cold=state.style==='ice',items=state.ids.map(crop),phase=done?3:state.phase;
    const menu={...state,season:season.id,ingredients:items};
    const next=cold?'先鋪一層剉冰':'讓甜湯底煨出香氣';
    const names=items.map(f=>f.name).join('、');
    const action=(n,text,cls='')=>`<button class="hv-btn ${cls}" data-do="${n}">${text}</button>`;
    const choose=(id,title)=>`<button class="hv-btn" aria-pressed="${id===state.style}" data-style="${id}">${title}</button>`;
    const prize=done&&matched(menu)?secret(m):null;
    const lines=['挑一兩樣就好，阿嬤把食材都處理好了。',cold?'先把碗底鋪得像座小山，最後再加果料。':'先把甜湯底煨香，配好的食材最後再放。',cold?'冰堆好了。來，讓這碗冰有你的味道。':'小安，把碗捧穩了。最後想添什麼？',prize?prize.memory:'把這一碗端到桌上，趁大家還在，有個故事想跟你說。'];
    const opts=phase===0?`<div class="hv-pick">${foods.map(f=>`<button data-use="${f.id}" aria-pressed="${items.includes(f)}">${art(f)}<span>${f.name}</span></button>`).join('')}</div>
      <div class="hv-actions">${choose('ice','沁涼剉冰')+choose('warm','暖甜湯')}</div>
      ${action('prep','跟阿嬤一起備料 →','hv-go')}`:
      phase===1?(cold?action('right',next)+action('wrong','把果料壓在碗底'):action('wrong','先把全部果料倒下去')+action('right',next)):
      phase===2?toppings(state.style).map(g=>action(g,'添上'+garnish[g])).join(''):
      nav('table-'+m,'把'+dishTitle(menu)+'端上桌 →','hv-go');
    app.innerHTML=`<section class="hv hv-kitchen" data-season="${season.id}" data-phase="${phase}">
      <header class="hv-head"><div><small>${season.name}季　／　${m} 月菜單</small><h1>跟阿嬤一起做菜</h1></div>${nav(goal(m),'回菜籃')}</header>
      <div class="hv-grid-kitchen">
        <div class="hv-scene"><div aria-hidden="true">${kitchenArt(menu,phase)}</div>
          <div class="hv-progress">${['挑食材','做底料','選配料','上桌'].map((s,i)=>`<span aria-current="${phase===i}">${i<phase?'✓':i+1} ${s}</span>`).join('')}</div>
        </div>
        <div class="hv-order"><h2 tabindex="-1">${['想做哪一味？','小安，先做什麼？','最後一匙交給你','做好了！'][phase]}</h2>
          ${prize?`<b class="hv-prize">✦ 猜中私房菜 · ${prize.name}</b>`:''}
          <p>阿嬤「${lines[phase]}」</p>
          ${phase===1?`<p class="hv-tip">${items.map(f=>f.prep).join('')}</p>`:''}
          ${error?`<p class="hv-tip" role="alert">${error}</p>`:''}
          <div class="hv-opts">${opts}</div>
          ${phase? action('reset','重新搭配','hv-quiet'):''}
        </div>
      </div>
      <div class="hv-book"><b>今晚還有${season.sides}和暖心湯</b><p>${names}，跟著小安回到阿嬤的餐桌。每月保留最後一道作品。</p></div>
    </section>`;
    const panel=app.querySelector('.hv');
    panel.onclick=e=>{
      const b=e.target.closest('button');if(!b)return;
      const {style,use,do:op}=b.dataset;
      let msg='',finished=false;
      if(use){
        if(state.ids.includes(use)){
          if(state.ids.length===1)msg='留一樣當主角吧！先選另一樣，就能換掉它。';
          else state.ids=state.ids.filter(id=>id!==use);
        }else if(state.ids.length<2)state.ids.push(use);
        else msg='碗裡已經有兩樣了。先點一樣放回菜籃，再選新的。';
      }else if(style){state.style=style;state.garnish=toppings(style)[0]}
      else if(op==='reset')state.phase=0;
      else if(op==='prep')state.phase=1;
      else if(op==='right')state.phase=2;
      else if(op==='wrong')msg=cold?'果料會被冰蓋住，看不到你挑的顏色了。先鋪冰，再放果料。':'好香的食材先留著，讓鍋裡的湯底先熱起來。';
      else if(toppings(state.style).includes(op)){
        state.garnish=op;finished=!!pantry.finish(m,op);
        if(!finished){location.hash=goal(m);return}
      }
      if(!finished)pantry.prepare(state);
      const top=window.scrollY;draw(msg,finished);
      if(use||style){
        const button=app.querySelector(use?'[data-use="'+use+'"]':'[data-style="'+style+'"]');
        button?.focus({preventScroll:true});window.scrollTo(0,top);
      }else{
        app.querySelector('.hv-order h2').focus({preventScroll:true});
        window.scrollTo(0,0);
      }
    };
  };
  draw();
}
