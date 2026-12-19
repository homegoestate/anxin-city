import { tourBanner, tourRoute, mountTour, tourReward, streetFood } from './tour.js?v=38.0.0';
import { byDistrict, routes, scenery } from './routes.js?v=38.0.0';
import { seal } from './seals.js?v=38.0.0';
import { cases, matches } from './cases.js?v=38.0.0';
import { openArchive } from './archive.js?v=38.0.0';
import { openLetters, accepts } from './ledger.js?v=39.0.0';
import {openPantry} from './pantry.js?v=41.0.0';
import {mountHarvest,harvestRoute,harvestInvite,renderVisit} from './harvest.js?v=41.0.0';
import { mountDining } from './dining.js?v=41.0.0';
import { mountSupper, supperInvite } from './supper.js?v=40.0.0';
import { mountPassport, previewBook, reward } from './passport.js?v=38.0.0';
import { mountFinale } from './finale.js?v=38.0.0';
import { mountLife } from './life.js';
import { mountPair } from './pair.js';
import { interviews } from './interviews.js?v=38.0.0';
import { fieldRoute, mountField } from './field.js?v=41.0.0';
import { companionTools } from '../tool-routes.js';
import { lineMessage, lineProfile, officialLine, officialWebsite } from '../service-hub.js';

const app=document.querySelector('#app'), modal=document.querySelector('#evidence');
let store;
try {store=window.localStorage}catch{}
const archive=openArchive(store);
const ledger=openLetters(store,archive);
const {done}=archive;
const pantry=openPantry(store,archive);
function save(id) {
  archive.finish(id);
  saveNote();
}
function saveNote(){
  document.querySelector('#save-note').textContent=archive.durable&&ledger.durable?
    '本機保存破案、集章、來信與解謎關卡進度。雙人答案、試住金額不存檔。換瀏覽器、裝置或清除資料無法帶走護照。':
    '目前無法使用本機儲存，護照進度只保留到關閉或重新整理本頁。';
}
const lane='../first-day/lantern/assets/';
const pictures=['assets/market-story','first-day/handover/garage','first-day/daylife-morning','assets/anping-story','fucheng/assets/shennong','first-day/daylife-afternoon','first-day/daylife-evening','fucheng/assets/south-gate','assets/scenery-hills','assets/scenery-coast'];
const tools={map:{name:'台南房產地圖',url:officialWebsite+'tainan-map/'},...companionTools};
const esc=s=>String(s).replaceAll('&','&amp;').replaceAll('<','&lt;').replaceAll('>','&gt;').replaceAll('"','&quot;');
const external=(url,label,css='')=>`<a class="${css}" target="_blank" rel="noopener noreferrer" href="${esc(url)}">${esc(label)} ↗</a>`;
const no=c=>String(cases.indexOf(c)+1).padStart(2,'0');
const img=c=>`../${pictures[cases.indexOf(c)]||'assets/'+scenery[byDistrict(c.district).region]}.webp`;
function toolBar(){
  return `<section class="toolbox"><h2>帶著問題，繼續查</h2><div>
  <a href="../?start=assess">買房評估 →</a>${Object.values(tools).map(t=>external(t.url,t.name)).join('')}
  <a href="../?view=city">安心城人生任務 →</a>${external(officialWebsite,'兩所官網')}</div>
  <small>房貸與賣屋工具沿用 LINE 好友驗證。試算請另行填寫，遊戲資料不會帶過去。</small></section>`;
}
function focusPage(){
  app.focus({preventScroll:true});
  window.scrollTo(0,0);
}
function go(id){
  if(location.hash==='#'+id) route();
  else location.hash=id;
}
function home(){
  const next=archive.book.next||archive.book.nextTour, num=cases.filter(c=>done.has(c.id)).length;
  const entry=next||cases[0];
  app.innerHTML=`<section class="poster">
   <div class="cast" aria-hidden="true"><img src="${lane}xiaoan-happy.webp" alt=""><img src="${lane}yang-happy.webp" alt=""></div>
   <div class="invitation"><div class="eyebrow">臺南市　✦　37 區・40 案</div>
   <h1><span>楊代書的</span>不動產偵探社</h1>
   <p>${!num?'阿雯的尾款就要匯出，手機卻跳出一句<br>「帳號換了！」你會先查哪兩樣東西？':next?'下一件委託來自'+entry.district+'。<br>'+entry.title:'37 區・40 案都解開了。<br>換個決定，看看故事會走到哪裡？'}</p>
   <div class="visit-actions"><a class="act visit-map" href="#map">和小安上街查案　→</a>
   <a class="act gold" href="#${entry.id}">桌上辦案</a></div>
   </div>
  </section>
  ${tourBanner(archive.book)}
  ${harvestInvite(pantry)}
  ${supperInvite(ledger)}
  ${previewBook(archive.book)}
  <div class="sidegames">
   <a href="#pair"><img src="${lane}momo-happy.webp" alt=""><div><small>${done.has('pair')?'✓ 已完成':'雙人一起玩'}</small><strong>買房默契大考驗</strong></div><span>→</span></a>
   <a href="#life"><img src="${lane}aho-happy.webp" alt=""><div><small>${done.has('life')?'✓ 已完成':'選家庭・算生活費'}</small><strong>台南試住 30 天</strong></div><span>→</span></a>
  </div>
  <section aria-label="自由選案"><div class="section-head"><h2>今天想查哪一案？</h2><b id="count">已破 ${num} / ${cases.length}</b></div>
  <div class="tr-route"><p>從主線開始，或挑一條路線看案件。</p><select class="tr-select" aria-label="按路線挑案件">
   <option value="main">經典七區 · 十案</option>${routes.map(r=>`<option value="${r.id}">${r.name}</option>`).join('')}<option value="all">全部 40 案</option></select></div>
  <div class="folders"></div></section>
  ${toolBar()}`;
  const select=app.querySelector('.tr-select');
  select.value=entry.ref?byDistrict(entry.district).region:'main';
  const show=()=>{
    const list=cases.filter(c=>select.value==='all'||(select.value==='main'?!c.ref:byDistrict(c.district).region===select.value));
    app.querySelector('.folders').innerHTML=list.map(c=>`<a class="folder" href="#${c.id}"><div><img loading="lazy" src="${img(c)}" alt="">${c.ref?`<i class="tr-folder">${seal(byDistrict(c.district))}</i>`:''}<span>${c.district}</span>${done.has(c.id)?'<b>已破案</b>':''}</div><small>案件　${no(c)}</small><strong>${c.title}</strong></a>`).join('');
  };
  select.onchange=show;show();
}
let dining,item, picks, peeked, field, onSite=false;
const cover=(step)=>`<div class="case-head"><img src="${img(item)}" alt=""><div><small>案件 ${no(item)}　 /　${item.district}・${item.place}</small><h1>${item.title}</h1></div></div>
<ol class="steps">${['找物證','做決定','看解答'].map((s,i)=>`<li ${step===i?'aria-current="step"':''}>${i<step?'✓':'0'+(i+1)}　${s}</li>`).join('')}</ol>`;
const letters=['A','B','C'];
function prop(c){
  return `<i class="prop ${c.kind}" aria-hidden="true"><i></i><i></i><i></i></i>`;
}
const detail=(c)=>`<div class="sheet ${c.kind}">${c.lines.map(line=>`<p>${line}</p>`).join('')}</div>`;
function cards(){
  return picks.map(i=>`<button type="button" data-open="${i}"><strong>${letters[i]}　${item.clues[i].title}</strong>${detail(item.clues[i])}<small>點我查看或移除</small></button>`).join('');
}
function exhibit(c) {
  if(item.id==='parking' && c.kind==='photo') return '<img class="garage" src="../first-day/handover/garage.webp" alt="現場照片，停車格旁的柱子寫著 B，地面寫著 12">';
  const art={
    'parking-map':`<rect x="16" y="12" width="288" height="110" rx="4" fill="#22525b"/><path d="M35 108V47H285V108M118 47V108M202 47V108" stroke="white" fill="none" stroke-width="2"/><rect x="120" y="48" width="80" height="60" fill="#f8c774"/><g fill="white"><text x="160" y="36">A 棟　／　B1</text><text x="76" y="85">11</text><text x="160" y="85" fill="#153e39">12</text><text x="243" y="85">13</text></g>`,
    'lane-map':`<rect x="10" y="9" width="127" height="114" fill="#e3eccf"/><path d="M143 7H240V124H143Z" fill="#d38b64"/><path d="M245 7H316V124H245Z" fill="#415956"/><path d="M61 85H279m-10-9 10 9-10 9" stroke="#633b25" stroke-width="8" fill="none"/><path d="M61 85H279m-10-9 10 9-10 9" stroke="#fff7da" stroke-width="4" fill="none"/><text x="72" y="40">院子</text><text x="72" y="64">36 地號</text><text x="191" y="40">紅磚巷</text><text x="191" y="64">37 地號</text><text x="281" y="51" fill="white">馬路</text>`,
    'heritage-photo':`<path d="M115 0Q86 70 178 38T154 0" stroke="#b54a2b" fill="none" stroke-width="4"/><g stroke="#b07c30" fill="none" stroke-width="10"><circle cx="127" cy="46" r="18"/><path d="M116 61L69 111M91 89l13 14M76 103l12 12"/><circle cx="165" cy="43" r="18"/><path d="M171 60l21 58M180 90l20-6M186 106l18-6"/></g><g transform="translate(198 47) rotate(-14)"><rect width="85" height="45" rx="9" fill="#ce9853"/><text x="43" y="30">前門</text></g>`,
    'rooftop-file':`<path d="M41 108V18H252V108H126V78M126 18V54M60 28H107M60 40H107M60 52H107M60 64H107M60 76H107" stroke="#22525b" stroke-width="3" fill="none"/><path d="M252 39V85" stroke="#4294b7" stroke-width="9"/><text x="80" y="99">樓梯</text><text x="189" y="70">儲藏室</text><text x="287" y="70">東 →</text>`,
    'rooftop-photo':`<rect width="320" height="132" fill="#e6cfae"/><path d="M0 110H320V132H0Z" fill="#b78058"/><rect x="66" y="10" width="88" height="58" fill="#acdbea" stroke="#386d9e" stroke-width="6"/><path d="M110 10V70M66 39H154" stroke="#386d9e" stroke-width="4"/><rect x="31" y="78" width="157" height="37" rx="6" fill="#765239"/><rect x="32" y="74" width="155" height="25" rx="7" fill="#789777"/><rect x="41" y="70" width="38" height="16" rx="7" fill="white"/><rect x="204" y="17" width="94" height="98" rx="6" fill="#956344"/><path d="M251 17V115" stroke="#553121" stroke-width="3"/><rect x="188" y="24" width="110" height="28" fill="#ffefcf"/><text x="243" y="45">小兒子房</text>`
  }[item.id+'-'+c.kind];
  return art?`<svg class="drawing" viewBox="0 0 320 132" text-anchor="middle" aria-hidden="true">${art}</svg>`:'';
}
function showFind(c,i,finished){
  const evidence=c.clues[i];
  modal.innerHTML=`<div class="modal-head"><small>現場發現　${letters[i]}　/　${c.district}</small><button data-close aria-label="收起物證">×</button></div>
    <h2 id="clue-title">${evidence.title}</h2>${exhibit(evidence)}${detail(evidence)}
    <div class="tip"><img src="${lane}xiaoan-calm.webp" alt="小安"><p>${interviews[c.id].found[i]}</p></div>
    <div class="actions"><button class="act" data-take>收進小安的筆記　✓</button></div>`;
  modal.querySelectorAll('button').forEach(btn=>btn.onclick=()=>modal.close());
  modal.addEventListener('close',finished,{once:true});
  modal.showModal();
  modal.scrollTop=0;
}
function inspect(i){
  const c=item.clues[i], selected=picks.includes(i);
  peeked.add(i);
  modal.innerHTML=`<div class="modal-head"><small>物證 ${letters[i]}　/　案件 ${no(item)}</small><button data-close aria-label="關閉物證">×</button></div>
    <h2 id="clue-title">${c.title}</h2>${exhibit(c)}${detail(c)}
    <div class="tip"><img src="${lane}xiaoan-calm.webp" alt="小安"><p>${c.note}</p></div>
    <div class="actions">${selected?'<button class="act" data-pick>從比對移除</button>':picks.length<2?'<button class="act" data-pick>放入比對　＋</button>':picks.map(n=>`<button class="act" data-swap="${n}">換掉 ${letters[n]}</button>`).join('')}
    <button class="plain" data-close>先放回去</button></div>`;
  modal.showModal();
  modal.scrollTop=0;
  modal.querySelectorAll('[data-close]').forEach(b=>b.onclick=()=>modal.close());
  modal.querySelectorAll('[data-pick],[data-swap]').forEach(b=>b.onclick=()=>{
    if(selected) picks=picks.filter(k=>k!==i);
    else if(b.hasAttribute('data-swap')) picks[picks.indexOf(+b.dataset.swap)]=i;
    else picks.push(i);
    modal.close();
    investigate();
    const target=app.querySelector(picks.length===2?'[data-check]':`.objects [data-open="${i}"]`);
    target.focus({preventScroll:true});
    target.scrollIntoView({block:'nearest'});
  });
}
function investigate(){
  const ready=picks.length===2;
  app.innerHTML=`<article class="filecase">${cover(0)}
  ${onSite?'<p class="lead">三件物證都找到了。把最有關係的兩件放在一起，看看哪裡不對。</p>':`<a class="join-street" href="#walk-${item.id}">去${item.district}現場，和${interviews[item.id].speaker}聊聊 →</a><p class="lead">${item.lead}</p>`}
  ${streetFood(byDistrict(item.district))}
  <div class="felt"><h2>${item.task}</h2><p>點開物證，選兩件放入比對。</p>
    <div class="objects">${item.clues.map((c,i)=>`<button data-open="${i}" aria-pressed="${picks.includes(i)}">${prop(c)}<strong>${letters[i]} · ${c.title}</strong><small>${picks.includes(i)?'✓ 已放入':peeked.has(i)?'再查看':'放大看'}</small></button>`).join('')}</div>
  </div>
  <div class="compare"><h2>比對桌　${picks.length} / 2</h2><button class="act" data-check ${ready?'':'disabled'}>比對線索　→</button></div>
  <div role="status" class="hint"></div>
  <div class="papers">${cards()}</div>
  <a class="plain" href="${onSite?'#map':'#home'}">← 換一件委託</a></article>`;
  app.querySelectorAll('[data-open]').forEach(b=>b.onclick=()=>inspect(+b.dataset.open));
  app.querySelector('[data-check]').onclick=()=>{
    if(matches(item,picks)) return decide();
    const hint=app.querySelector('.hint');
    const other=item.clues.find((_,i)=>!picks.includes(i));
    hint.innerHTML=`<b>還少一條線索</b><p>${item.clues[picks.find(i=>!item.pair.includes(i))].note}</p><button class="plain">翻翻「${other.title}」 →</button>`;
    hint.querySelector('button').onclick=()=>inspect(item.clues.indexOf(other));
    hint.scrollIntoView({block:'nearest'});
  };
}
function decide(attempt){
  const retry=attempt!==undefined;
  app.innerHTML=`<article class="filecase">${cover(1)}
  <div class="insight"><b>兩件物證對上了</b><p>${item.deduction}</p></div>
  <h2>${item.question}</h2>
  ${retry?`<div class="consequence"><small>你選了「${item.choices[attempt].title}」</small><p>${item.choices[attempt].feedback}</p><button class="act" data-rewind>↶　倒帶，再選一次</button></div>`:
  `<div class="options">${item.choices.map((o,i)=>`<button data-choice="${i}"><b>${letters[i]}</b>${o.title}<span>→</span></button>`).join('')}</div>`}
  <button class="plain" data-back>← 回到比對桌</button></article>`;
  app.querySelector('[data-back]').onclick=()=>{investigate();focusPage()};
  if(retry) app.querySelector('[data-rewind]').onclick=()=>decide();
  else app.querySelectorAll('[data-choice]').forEach(b=>b.onclick=()=>{
    const i=+b.dataset.choice;
    if(i===item.correct) solved();
    else decide(i);
  });
  focusPage();
}
function copyLink(btn){
  const url=location.href;
  const reveal=()=>{const el=document.createElement('input');el.setAttribute('aria-label','案件網址，長按複製');el.readOnly=true;el.value=url;btn.replaceWith(el);el.select()};
  if(!navigator.clipboard) return reveal();
  navigator.clipboard.writeText(url).then(()=>btn.textContent='已複製本案網址 ✓',reveal);
}
function solved(){
  const before=archive.book;
  save(item.id);
  const next=cases.find(c=>!done.has(c.id)), tool=tools[item.tool];
  const msg=`您好，我在安心城玩了「${item.title}」。${item.ask}`;
  app.innerHTML=`<article class="filecase">${cover(2)}
  <div class="insight success"><b>破案！</b><p>${item.choices[item.correct].feedback}</p></div>
  <aside class="yang-note"><img src="${lane}yang-calm.webp" alt=""><div><b>楊代書・現場解說</b><p>${interviews[item.id].debrief}</p></div></aside>
  ${pantry.at(item)?'<section class="hv-visit" aria-live="polite"></section>':harvestInvite(pantry,byDistrict(item.district))}
  ${supperInvite(ledger,byDistrict(item.district).region)}
  ${item.ref?tourReward(item,before,archive.book,done,onSite):reward(item,before,archive.book,onSite)+tourBanner(archive.book)}
  <a href="#map" class="join-street">回台南地圖，找下一件委託 →</a>
  <section class="agency"><div class="tip"><img src="${lane}yang-happy.webp" alt="楊代書"><div><small>宏國地政 × 易丞地政</small><h2>如果你來問，我們會怎麼查？</h2></div></div>
  <p>勾選想帶去問的項目，下面的提問會跟著改。</p>
  ${item.office.map((s,i)=>`<label><input type="checkbox" data-step="${i}"><span>${s}</span></label>`).join('')}
  <div class="ask"><p id="draft">${msg}</p>
  ${external(lineMessage(msg),'帶著問題到官方 LINE','act to-line')}
  <small>開啟 ${officialLine} 後，由你確認並送出。請勿傳送帳號、證件或契約。</small>
  ${external(lineProfile,'查看官方帳號','plain')}</div></section>
  <div class="references"><strong>這一案還能看</strong>
  ${external(item.source.url,item.source.label)}
  ${external('../atlas/?district='+byDistrict(item.district).id,item.district+'生活地圖')}
  ${item.id==='parking'?'<a href="../first-day/handover/">跟小安到地下室點交 →</a>':''}
  ${item.id==='fraud'?external('https://165.npa.gov.tw/','165 全民防騙網'):
    item.ref&&item.tool==='property'?'<a href="../first-day/handover/">跟小安練習交屋點交 →</a>':external(tool.url,tool.name)}
  ${item.id==='gift'?'<small>傳承工具可試算遺產稅，生前贈與要另外核對。</small>':''}</div>
  <div class="actions"><a class="act" href="#${next?(onSite?'walk-':'')+next.id:'pair'}">${next?'下一案・'+next.title:'四十案完成！挑戰雙人默契'} →</a>
  <button class="plain" data-again>↶ 重玩本案</button><button class="plain" data-share>複製案件網址</button></div>
  </article>${toolBar()}`;
  if(pantry.at(item))renderVisit(app.querySelector('.hv-visit'),pantry,item);
  const checks=[...app.querySelectorAll('[data-step]')];
  for(const box of checks) box.onchange=()=>{
    const list=checks.filter(b=>b.checked).map(b=>item.office[+b.dataset.step]);
    const q=msg+(list.length?'\n想請教查核步驟\n'+list.map(s=>'・'+s).join('\n'):'');
    app.querySelector('#draft').textContent=q;
    app.querySelector('.to-line').href=lineMessage(q);
  };
  app.querySelector('[data-again]').onclick=route;
  app.querySelector('[data-share]').onclick=e=>copyLink(e.currentTarget);
  saveNote();
  focusPage();
}
function route(){
  if(modal.open) modal.close();
  archive.merge();saveNote();
  const id=location.hash.slice(1);
  document.querySelector('#pass-link').hidden=id==='passport';
  dining?.destroy();dining=null;
  onSite=fieldRoute(id);
  if(onSite){
    document.querySelector('#desk-link').hidden=false;
    document.title='小安的台南辦案地圖｜楊代書的不動產偵探社';
    if(!field) field=mountField(app,{done,archive,pantry,img,showFind,assign(c){item=c},complete(c){
      field.destroy();field=null;
      item=c;picks=[];peeked=new Set([0,1,2]);investigate();focusPage();
    }});
    field.navigate(id);focusPage();return;
  }
  field?.destroy();field=null;
  const market=harvestRoute(id);
  if(market||id==='dining'){
    const dish=market?.view==='table'?pantry.plate(market.month):market?.view==='special'?pantry.special(market.month):null;
    if(market&&!dish){
      document.querySelector('#desk-link').hidden=false;
      document.title='阿嬤的四季菜籃｜台南 37 區・宏國地政 × 易丞地政';
      mountHarvest(app,market,pantry);focusPage();return;
    }
    document.querySelector('#desk-link').hidden=false;
    document.title='阿嬤的四季食堂・3D 小劇場｜宏國地政 × 易丞地政';
    dining=mountDining(app,{ledger,store,pantry,menu:dish||pantry.plate(),autoTable:!!dish});
    focusPage();return;
  }
  if(accepts(id)){
    document.querySelector('#desk-link').hidden=false;
    document.title='阿嬤的四季食堂｜台南偵探巡迴・宏國地政 × 易丞地政';
    mountSupper(app,{ledger,id,focusPage,saveNote,toolBar});
    return;
  }
  if(tourRoute(id)){
    document.querySelector('#desk-link').hidden=false;
    document.title='台南 37 區偵探巡迴｜宏國地政 × 易丞地政';
    mountTour(app,{archive,modal,id});
    app.querySelector('.tr-log').insertAdjacentHTML('afterend',supperInvite(ledger));
    focusPage();return;
  }
  if(id==='passport'||id==='finale'){
    document.querySelector('#desk-link').hidden=false;
    document.title=(id==='passport'?'小安的辦案護照':'海風小屋的第七頁')+'｜楊代書的不動產偵探社';
    const render=id==='passport'?mountPassport:mountFinale;
    render(app,{archive,modal,focusPage,saveNote,toolBar});
    if(id==='passport')app.insertAdjacentHTML('afterbegin',supperInvite(ledger));
    focusPage();return;
  }
  item=cases.find(c=>c.id===id);
  const sub=id==='life'||id==='pair';
  document.querySelector('#desk-link').hidden=!item&&!sub;
  document.title=(item?item.title:sub?id==='pair'?'買房默契大考驗':'台南試住 30 天':'楊代書的不動產偵探社')+'｜宏國地政 × 易丞地政';
  if(sub){
    const root=document.createElement('div');
    app.replaceChildren(root);
    const mount=id==='life'?mountLife:mountPair;
    mount(root,{go:target=>{if(id==='pair'&&target==='life')save(id);go(target)},finish:()=>{save(id);go('home')}});
  }else if(item){
    picks=[];peeked=new Set();investigate();
  }else home();
  focusPage();
}
window.addEventListener('hashchange',route);
saveNote();
route();
