import {files,finale} from './letters.js?v=39.0.0';
import {ids,assignment,need} from './ledger.js?v=39.0.0';
import {postmarks} from './postmarks.js?v=39.0.0';
import {supperArt} from './teahouse.js?v=39.0.0';
import {makeCard} from './supper-card.js?v=39.0.0';
import {seal} from './seals.js?v=38.0.0';
import {lineMessage,officialLine} from '../service-hub.js';

const name='阿嬤的四季食堂';
const art=id=>`<span class="su-art" aria-hidden="true">${supperArt(id)}</span>`;
const target=id=>'#letters-'+id;
const small=k=>k==='whole'?'全台南大案':'隱藏案 0'+(ids.indexOf(k)+1);
const title=k=>k==='whole'?finale:files[k];
const chip=(d)=>`<span class="su-badge" aria-hidden="true">${seal(d)}</span>`;
const readyText=r=>r.step===2?'✓ 已結案':r.step===1?'繼續推理':r.unlocked?'拆開密件':r.clues.length+' / 3 區';
function suggestion(ledger){
  const whole=ledger.get('whole');
  if(whole.unlocked)return whole;
  const open=ids.map(k=>ledger.get(k)).filter(r=>r.step!==2);
  return open.sort((a,b)=>b.step-a.step||b.clues.length-a.clues.length)[0];
}
export function supperInvite(ledger,region=null){
  const whole=ledger.get('whole'),r=region?ledger.get(region,true):suggestion(ledger);
  const which=region&&r.step!==2?r.id:whole.unlocked?'whole':null;
  const recent=region?r.clues.at(-1):null;
  const head=whole.unlocked?(whole.step===2?'四季食堂 · 團圓結局':'已集齊四封信 · 全台南大案'):
    region?r.route.name+' · '+readyText(r):name+' · 隱藏委託';
  const line=whole.unlocked?finale.title:region&&r.step===2?'回食堂看下一封信':
    region&&r.unlocked?files[r.id].title:recent?recent.name+'來信，還差 '+(need-r.clues.length)+' 區':
    '每線破 3 區，串起四案和一場團圓飯';
  return `<a class="su-invite" data-letters href="${which?target(which):'#letters'}">
    ${art(whole.unlocked?'whole':r.id)}<span><b>${head}</b><small>${line}</small></span><strong>→</strong></a>`;
}

export function mountSupper(app,{ledger,id,focusPage,saveNote,toolBar}){
  const key=id.slice('letters-'.length);
  const q=s=>app.querySelector(s),all=s=>app.querySelectorAll(s);
  const info=title(key);
  let replay=false;
  function page(content,back='#letters'){
    app.innerHTML=`<article class="su-book" data-book="${key||'index'}">
      <div class="su-bar"><a href="${back}">← ${back==='#tour'?'37 區巡迴冊':'回四季食堂'}</a><a href="#map">台南辦案地圖 ↗</a></div>
      ${content}
      <p class="su-fine">小安的虛構辦案故事。地名代表寄信的地方，信裡的交屋資料只用於本次遊戲。</p>
    </article>`;
    saveNote();focusPage();
  }
  function header(msg){
    return `<header class="su-top">${art(key)}<div><small>${small(key)}　/　${msg}</small><h1>${info.title}</h1></div></header>`;
  }
  function drawer(){
    const w=ledger.get('whole'),n=w.finished.length;
    return `<a data-grand href="#letters-whole" class="su-grand">${art('whole')}<span>
      <small>${w.unlocked?'四封密件到齊':'已破 '+n+' / 4 件隱藏案'}　·　全台南大案</small><b>${w.unlocked?finale.title:'鎖住的第二頁'}</b>
      <span>${w.step===2?'回味團圓結局':w.unlocked?'回食堂核對交屋單':'破完四案，拼出交屋真相'}</span></span><b>→</b></a>`;
  }
  function hub(){
    const next=suggestion(ledger);
    const whole=ledger.get('whole');
    const number=ids.reduce((s,k)=>s+ledger.get(k).clues.length,0);
    page(`<section class="su-cover">
      <div class="su-scene" role="img" aria-label="夕陽下，四季食堂為團圓飯亮起燈">${supperArt('house')}</div>
      <div class="su-covertext"><small>台南偵探巡迴　／　四封來信</small><h1>${name}</h1>
      <p>${whole.step===2?'阿嬤把小安的碗筷也擺好了。翻翻四封來信，或回去看看最後那一桌。':'「交屋前，阿嬤想再請老朋友吃一次飯。小安，桌上這份文件怪怪的，你來幫我看一下？」'}</p>
      <a class="inn-visit" href="#dining">${whole.step===2?'入席吃團圓飯':'走進 3D 食堂，找阿嬤聊聊'} →</a>
      <a class="act gold" data-start-letter href="${target(next.id)}">${next.id==='whole'?(next.step===2?'再看團圓結局':'挑戰全台南大案'):next.unlocked?readyText(next)+' · '+files[next.id].mark:'從'+next.route.name+'找線索'} →</a></div>
    </section>
    <div class="su-sub"><h2>桌上的四封信</h2><b>${number} / 12 份線索</b></div>
    <p class="su-directions">每條路線任選 <b>3 個不同區</b> 各破一案，居民就會寄來三份物證。舊章也算，同區不重複。四案全破，就能拆開最後一頁。</p>
    <div class="su-covers">${ids.map(k=>{
      const r=ledger.get(k,true);
      return `<a href="${target(k)}" class="su-letter su-${k}" data-letter="${k}">${art(k)}<span>
        <small>${r.route.name}　·　${files[k].skill}</small><b>${files[k].title}</b>
        <span class="su-dots" aria-hidden="true">${[0,1,2].map(i=>`<i class="${i<r.clues.length?'su-ink':''}"></i>`).join('')}</span>
        <strong>${readyText(r)}　→</strong></span></a>`;
    }).join('')}</div>
    ${drawer()}
    <section class="su-brand"><b>宏國地政 × 易丞地政</b><p>每封信都有楊代書陪你拆解，從看屋時的疑問，一路核對到交屋那天。</p><a href="#passport">翻原本的七區護照 →</a></section>`,'#tour');
  }
  const proof=(r,i)=>{
    const d=r.clues[i],p=info.papers[i];
    return `<article class="su-paper"><div class="su-origin">${chip(d)}<div><small>${d.name} · ${d.stop.resident}</small><b>${p[0]}</b></div></div>
      <p class="su-voice">「${postmarks[d.id]}」</p>
      <div class="su-slip"><small>${p[1]}</small><b>${p[2]}</b><span>${p[3]}</span></div></article>`;
  };
  function districtEntry(d){
    const m=assignment(d);
    return `<div class="su-stop">${chip(d)}<div><small>${d.name} · ${d.stop.resident} · ${d.food}</small><b>${m.title}</b>
      <div><a class="act" data-street="${m.id}" href="#walk-${m.id}">走到現場 →</a><a class="plain" data-desk-case="${m.id}" href="#${m.id}">桌上辦案</a></div>
    </div></div>`;
  }
  function collect(r){
    const n=r.clues.length;
    page(`${header(r.route.name)}<p class="su-story">${info.story}</p>
      <div class="su-sub"><h2>還差 ${need-n} 個區的來信</h2><b>${n} / 3 份</b></div>
      <p class="su-directions">從下面任選一區破案，替小安帶回一份線索。收齊三份就能比對。</p>
      <div class="su-sources">${info.papers.map((paper,i)=>`<div>${i<n?chip(r.clues[i]):'<span class="su-empty">✉</span>'}<b>${i<n?r.clues[i].name:'第 '+(i+1)+' 封'}</b><small>${i<n?paper[0]:'等你接案'}</small></div>`).join('')}</div>
      ${n?`<details class="su-notes"><summary>讀已收到的來信與物證（${n}）</summary>${r.clues.map((_,i)=>proof(r,i)).join('')}</details>`:''}
      <div class="su-sub"><h2>下一站去哪裡？</h2><a href="#tour-${key}">看整條路線</a></div>
      <div class="su-stops">${r.remaining.map(districtEntry).join('')}</div>`);
  }
  function advance(n){
    if(!replay)ledger.advance(key,n);
    if(n===1)decision();else result();
  }
  function compare(r){
    const picks=new Set();
    page(`${header('1 / 2 · 比對三封來信')}<p class="su-story">${info.story}</p>
      <h2>${info.compare}</h2><p class="su-directions">選出兩份物證。再點一次可以取消。</p>
      <div class="su-papers">${r.clues.map((_,i)=>`<div>${proof(r,i)}<button data-proof="${i}" aria-pressed="false">＋ 選這份${info.papers[i][0]}</button></div>`).join('')}</div>
      <div class="su-status" role="status"></div>
      <div class="su-check"><button data-compare class="act" disabled>比對物證（0 / 2）</button></div>`);
    const submit=q('[data-compare]'),status=q('.su-status');
    function sync(){
      for(const btn of all('[data-proof]')){
        const i=+btn.dataset.proof,on=picks.has(i);
        btn.setAttribute('aria-pressed',String(on));
        btn.textContent=(on?'✓ 已選 · ':'＋ 選這份')+info.papers[i][0];
      }
      submit.disabled=picks.size!==2;
      submit.textContent='比對物證（'+picks.size+' / 2）';
    }
    for(const btn of all('[data-proof]'))btn.onclick=()=>{
      const i=+btn.dataset.proof;
      status.textContent='';
      if(picks.has(i))picks.delete(i);
      else {if(picks.size===2)picks.delete(picks.values().next().value);picks.add(i)}
      sync();
    };
    submit.onclick=()=>{
      if(info.pair.every(i=>picks.has(i)))advance(1);
      else{
        picks.clear();sync();status.textContent=info.miss+'　再選兩份試試看。';
        status.scrollIntoView({block:'center'});
      }
    };
  }
  function corrections(){
    // Exactly two discrepancies are printed in the mixed-up draft.
    const initial=[0,0,1,1],values=[...initial];
    page(`${header('1 / 2 · 找出兩處錯誤')}<p class="su-story">${finale.story}</p>
    <h2>修正桌上的交接草稿</h2>
    <p class="su-directions">點「看密件」翻閱破案紀錄。每行保留正確的說法，修好再核對。</p>
    <div class="su-lines">${ids.map((k,i)=>{
      const f=files[k],r=ledger.get(k);
      return `<section class="su-line"><div>${art(k)}<b>${f.slot}</b>
      <details><summary>看密件</summary><p>${r.route.name} · ${r.clues.map(d=>d.name).join('、')}<br><b>${f.note}</b></p></details></div>
      <div class="su-switch" role="group" aria-label="${f.slot}">${f.choices.map((s,j)=>`<button data-row="${i}" data-value="${j}" aria-pressed="${j===values[i]}">${s}</button>`).join('')}</div>
      <p class="su-hint"></p></section>`;
    }).join('')}</div><div class="su-status" role="status"></div>
    <div class="su-check"><button data-check-sheet class="act">核對四行 →</button></div>`);
    const status=q('.su-status');
    for(const b of all('[data-row]'))b.onclick=()=>{
      const i=+b.dataset.row;
      values[i]=+b.dataset.value;
      for(const el of all('[data-row="'+i+'"]'))el.setAttribute('aria-pressed',String(el===b));
      b.closest('.su-line').querySelector('.su-hint').textContent='';status.textContent='';
    };
    q('[data-check-sheet]').onclick=()=>{
      let first=null,wrong=0;
      ids.forEach((k,i)=>{
        const el=all('.su-line')[i],match=values[i]===files[k].pick;
        el.querySelector('.su-hint').textContent=match?'':files[k].hint;
        if(!match){wrong++;first=first||el}
      });
      if(!wrong)return advance(1);
      status.textContent='還有 '+wrong+' 行和密件不同。核對後再試，其他選擇會保留。';
      first.scrollIntoView({block:'center'});
    };
  }
  const notes=()=>`<div class="su-notelist">${ids.map(k=>`<div>${art(k)}<span>${files[k].note}</span></div>`).join('')}</div>`;
  function decision(){
    const whole=key==='whole';
    page(`${header(whole?'2 / 2 · 最後一次核對':'2 / 2 · 替小安做決定')}
     ${whole?`<p class="su-story">四行都對上了。阿嬤把訂書針輕輕扳開，請你再看一次。</p>
       <div class="su-docs"><div><small>第一頁　/　委託封面</small><b>四季食堂</b><span>附一頁點交紀錄</span><strong>榕 17　·　1 / 2</strong></div>
       <div><small>第二頁　/　點交紀錄</small><b>四季食堂</b><span>附表四項已核對</span><strong>榕 71　·　2 / 2</strong></div></div><details class="su-notes"><summary>重看修好的四行</summary>${notes()}</details>`:
       `<div class="su-story"><small>小安的筆記</small><p>${info.finding}</p></div><details class="su-notes"><summary>再看兩份關鍵物證</summary>${info.pair.map(i=>proof(ledger.get(key),i)).join('')}</details>`}
     <h2>${info.question}</h2>
     <div class="su-options">${info.options.map(([answer],i)=>`<button data-resolve="${i}"><span>${'ABC'[i]}</span>${answer}</button>`).join('')}</div>
     <div role="status" class="su-status"></div>
     <button class="plain" data-revisit>← ${whole?'重新核對交接草稿':'重選物證'}</button>`);
    q('[data-revisit]').onclick=()=>whole?corrections():compare(ledger.get(key));
    for(const b of all('[data-resolve]'))b.onclick=()=>{
      const i=+b.dataset.resolve;
      if(i===info.right)return advance(2);
      const status=q('.su-status');
      status.innerHTML=`<b>先停一下</b><p>${info.options[i][1]}</p><button class="plain" data-undo>↶ 倒帶，再選一次</button>`;
      q('.su-options').hidden=true;
      q('[data-undo]').onclick=()=>{q('.su-options').hidden=false;status.textContent='';b.focus()};
      q('[data-undo]').focus({preventScroll:true});status.scrollIntoView({block:'center'});
    };
  }
  function result(){
    const whole=key==='whole',r=ledger.get(key),next=suggestion(ledger);
    const services=(whole?ids:[key]).map(k=>files[k]);
    page(`<div class="su-result">
      ${whole?`<div class="su-scene">${supperArt('house')}</div>`:''}
      <div class="su-top">${art(key)}<div><small>${whole?'全台南大案　✦　結案':'密件已收進食堂　·　'+ledger.get('whole').finished.length+' / 4'}</small>
        <h1>${whole?'最後一席，留給小安':info.note}</h1></div></div>
      <p>${info.options[info.right][1]}</p>
      <a class="inn-visit" href="#dining">${whole?'阿嬤開飯了！回 3D 食堂入席':'帶著這封信回 3D 食堂'} →</a>
      ${whole?`<p class="su-last">${info.ending}</p>`:`<small>來自 ${r.clues.map(d=>d.name+'的'+d.stop.resident).join('、')}</small>`}
      </div>
      <aside class="yang-note"><img src="../first-day/lantern/assets/yang-calm.webp" alt=""><div>
        <b>楊代書 · ${info.skill}</b><p>${info.lesson}</p></div></aside>
      ${whole?`<h2>小安的四枚紀念郵票</h2>${notes()}
        <div class="su-center"><button class="act" data-card>製作我的交屋四問結案卡 ↓</button>
        <div class="su-download" role="status"></div><a class="plain" href="#tour">回巡迴冊看 37 區集章 →</a></div>`:
        `<div class="su-next"><a class="act gold" data-next-letter href="${target(next.id)}">${next.id==='whole'?'回食堂 · 全台南大案':'下一站 · '+next.route.name} →</a><a class="plain" href="#letters">看四封信</a></div>`}
      <section class="agency"><div class="tip"><img src="../first-day/lantern/assets/yang-happy.webp" alt=""><div><small>宏國地政 × 易丞地政</small><h2>帶一個問題來問我們</h2></div></div>
        <p>勾選你也碰到的情況，整理成自己的提問。</p>
        ${services.map((f,i)=>`<label><input type="checkbox" data-service="${i}"><span>${f.ask}</span></label>`).join('')}
        <div class="ask"><p data-brief></p><a class="act" data-contact target="_blank" rel="noopener noreferrer">帶著問題到官方 LINE ↗</a>
        <small>開啟 ${officialLine} 後由你確認送出。請勿附證件、地址或契約。</small></div>
        <div class="su-links"><a href="https://homegoestate.github.io/about.html#practice-disclosure" target="_blank" rel="noopener noreferrer">兩所介紹與聯絡方式 ↗</a>
        <a href="https://pip.moi.gov.tw/v3/g/scrg0302.aspx" target="_blank" rel="noopener noreferrer">內政部契約範本 ↗</a></div></section>
      <div class="su-next"><button class="plain" data-retry>↶ 重玩這一案</button><a href="#letters">回四季食堂</a></div>
      ${toolBar()}`);
    function draft(){
      const wants=[...all('[data-service]:checked')].map(el=>services[+el.dataset.service].ask);
      const message='您好，我在安心城玩了《'+name+'》的「'+info.title+'」，想請教交屋前要準備哪些資料？'+(wants.length?'\n'+wants.join('\n'):'');
      q('[data-brief]').textContent=message;q('[data-contact]').href=lineMessage(message);
    }
    draft();
    if(whole)q('[data-card]').onclick=async e=>{
      const btn=e.currentTarget,out=q('.su-download');
      btn.disabled=true;out.textContent='正在蓋上這一趟的郵戳…';
      try{
        const url=await makeCard(ledger);
        if(!out.isConnected)return;
        btn.hidden=true;
        out.innerHTML=`<img src="${url}" alt="交屋四問結案卡，包含本次 12 區的郵戳"><a class="act" href="${url}" download="小安的交屋四問.png">儲存結案卡 ↓</a><small>也可以長按圖片儲存。</small>`;
        out.querySelector('a').focus({preventScroll:true});
        out.scrollIntoView({block:'nearest'});
      }catch{btn.disabled=false;out.textContent='這台裝置無法產生圖片，可以截圖保存上面的四枚郵票。'}
    };
    for(const b of all('[data-service]'))b.onchange=draft;
    q('[data-retry]').onclick=()=>{replay=true;whole?corrections():compare(r)};
  }
  function locked(r){
    const next=suggestion(ledger);
    page(`${header('四封密件 · 已破 '+r.finished.length+' / 4')}
      <p class="su-story">阿嬤說，四封信裡各藏著一個交屋細節。先查完四條路線的隱藏案，再來看看第二頁出了什麼問題。</p>
      <div class="su-locks">${ids.map(k=>`<a href="${target(k)}">${art(k)}<span><b>${files[k].title}</b><small>${r.finished.includes(k)?files[k].note:readyText(ledger.get(k))}</small></span>→</a>`).join('')}</div>
      <p class="su-center"><a class="act" href="${target(next.id)}">繼續 · ${next.route.name} →</a></p>`);
  }
  if(!key)return hub();
  const r=ledger.get(key,true);
  if(!r.unlocked)return key==='whole'?locked(r):collect(r);
  if(r.step===2)return result();
  if(r.step===1)return decision();
  if(key==='whole')return corrections();
  compare(r);
}
