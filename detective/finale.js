import { classicCases as cases } from './cases.js?v=38.0.0';
import { lineMessage } from '../service-hub.js';
import { stages, finalName } from './archive.js?v=38.0.0';
import { enamel, slips, gate, drawCard } from './passport.js?v=38.0.0';
import { roomArt, hotspots } from './room.js?v=37.0.0';

export const dossiers=[
  ['海風 016','A 棟 B1・12 號','一席','案號最後兩位顛倒了。再看水仙宮市場那張卡。'],
  ['海風 061','B 棟 B1・12 號','一席','12 號也可能出現在別棟。安平那張照片還拍到了什麼？'],
  ['海風 061','A 棟 B1・12 號','一席',''],
  ['海風 061','A 棟 B1・12 號','兩席','案號和位置都對，數量卻多了一席。翻翻東區明細。']
];
const sceneDetails={fridge:'櫃門上的設備貼紙寫著 371。',window:'窗框下有一道褐色痕跡，摸起來有點潮。',chair:'木椅放在門檻外，椅背上掛著「借用」。',lamp:'黃吊燈還掛在原位，開關也正常。'};
export const answers=[
  {title:'誰聯絡師傅？',options:['屋主','小晴爸爸'],right:0,tip:'爸爸負責拍車位。聯絡師傅的人寫在新化回條上。'},
  {title:'什麼時候複查？',options:['等下次下雨','12 日下午'],right:1,tip:'等天氣變化很難安排。雙方已經約好時間，再翻一次回條。'},
  {title:'兩邊各留下什麼？',options:['註明日期的照片與紀錄','一張簽過名的空白頁'],right:0,tip:'空白頁上看不到待查的項目，日後誰還記得問題在哪裡？'}
];
export const correctScene=selected=>selected.size===2&&selected.has('window')&&selected.has('fridge');
const letters='ABCD';
export function mountFinale(app,{archive,focusPage,saveNote,toolBar}){
  const book=archive.book;
  if(!book.unlocked){
    app.innerHTML=`<article class="pp-page pp-locked"><h1>跨區大案還差 ${book.missing.length} 枚章</h1>${gate(book)}
      <h2>還沒到過的街區</h2><div class="pp-todo">${book.missing.map(r=>`<a href="#passport">${enamel(r.district)}<span>${r.district}</span></a>`).join('')}</div>
      <a class="plain" href="#passport">← 看護照，選其他委託</a></article>`;
    return;
  }
  const q=s=>app.querySelector(s);
  let level=book.stage;
  const intro=[
    '交屋前一天，小晴收到四個封面相似的資料袋。只有一袋是她的，裡頭卻少了第七頁。你能先找對袋子嗎？',
    '袋裡的清冊停在第六頁。小晴拿出現場照片，請你找出兩件需要寫進第七頁、再約時間確認的事。',
    '小晴把資料袋翻過來，夾層掉出半張回條。原來第七頁是還沒寫完的複查紀錄。用最後一張卡，把三個空格補齊。'
  ];
  const header=()=>`<div class="pp-nav"><a href="#passport">← 回辦案護照</a><b>跨區大案　${level+1} / 3</b></div>
    <div class="pp-title"><small>臺南七區　✦　終章</small><h1>${finalName}</h1></div>
    <ol class="steps pp-steps">${stages.map((s,i)=>`<li ${i===level?'aria-current="step"':''}>${i<level?'✓ ':''}${s}</li>`).join('')}</ol>
    <p class="pp-lead">${intro[level]}</p>`;
  function render(body){
    app.innerHTML=`<article class="pp-page pp-finale">${header()}${body}
      <section class="pp-answer" role="status" hidden></section></article>`;
    focusPage();
  }
  function hint(message){
    const panel=q('.pp-answer');
    panel.hidden=false;panel.textContent=message;
    panel.scrollIntoView({block:'nearest'});
  }
  function pass(message){
    archive.advance(level+1);
    saveNote();
    const pane=q('.pp-answer');
    pane.hidden=false;pane.classList.add('pp-success');
    pane.innerHTML=`<b>✓ 查證完成</b><p>${message}</p><button data-onward class="act">${level===2?'領取結案徽章':'下一關 · '+stages[level+1]} →</button>`;
    for(const b of app.querySelectorAll('.pp-finale button:not([data-onward])'))b.disabled=true;
    q('[data-onward]').onclick=()=>{level++;play()};
    pane.scrollIntoView({block:'nearest'});
    q('[data-onward]').focus({preventScroll:true});
  }
  function first(){
    render(`${slips([0,1,2])}<h2>哪一袋的三個細節都對上了？</h2>
       <div class="pp-files">${dossiers.map(([name,slot,amount],i)=>`<button data-file="${i}"><span>交屋袋 ${letters[i]}</span><strong>${name}</strong><span>${slot}</span><b>車位${amount}</b></button>`).join('')}</div>`);
    for(const b of app.querySelectorAll('[data-file]'))b.onclick=()=>{
      const msg=dossiers[+b.dataset.file][3];
      for(const el of app.querySelectorAll('[data-file]'))el.setAttribute('aria-pressed',String(el===b));
      if(msg)hint(msg+' 可以直接換一袋試試。');
      else pass('案號、棟別、樓層、車格和數量都一致。小晴拆開袋子，找到一把鑰匙和六頁清冊。');
    };
  }
  function second(){
    const picked=new Set();
    render(`<div class="pp-room">${roomArt}${hotspots.map((h,i)=>`<button aria-pressed="false" aria-label="查看${h.label}" data-spot="${h.id}">${letters[i]}</button>`).join('')}</div>
      <div class="pp-inspect" role="status">點圖上的字母，查看物件並標記。再點一次可取消。</div>
      <div class="pp-pick-list">${hotspots.map((h,i)=>`<button aria-pressed="false" data-tag="${h.id}">${letters[i]} · ${h.label}</button>`).join('')}</div>
      <div class="pp-row"><strong data-tally>已標記 0 / 2</strong><button class="act" data-check-room disabled>核對現場 →</button></div>
      ${slips([3,4,5])}`);
    const buttons=app.querySelectorAll('[data-spot],[data-tag]');
    for(const b of buttons){
      const id=b.dataset.spot||b.dataset.tag;
      if(b.dataset.spot){
        const spot=hotspots.find(h=>h.id===id);
        b.style.left=spot.x+'%';b.style.top=spot.y+'%';
      }
      b.onclick=()=>{
        q('.pp-answer').hidden=true;
        if(picked.has(id))picked.delete(id);
        else if(picked.size<2)picked.add(id);
        else{q('.pp-inspect').textContent='已標記兩處。再點一次原本的選項，就能換一處。';return}
        q('.pp-inspect').textContent=(picked.has(id)?'已標記 · ':'已取消 · ')+sceneDetails[id];
        for(const el of buttons)el.setAttribute('aria-pressed',String(picked.has(el.dataset.spot||el.dataset.tag)));
        q('[data-tally]').textContent='已標記 '+picked.size+' / 2';
        q('[data-check-room]').disabled=picked.size!==2;
      };
    }
    q('[data-check-room]').onclick=()=>{
      if(correctScene(picked))pass('設備清冊是 317，櫃門卻是 371。窗框下還有水痕，先保存現況，原因留待複查。');
      else{
        const msg=picked.has('chair')?'門外木椅是借來的，沒有列在交付範圍。':'清單說要保留黃吊燈，現場也還在。';
        q('.pp-inspect').textContent=msg+' 點回原本的標記就能換一處。';
        q('.pp-room').scrollIntoView({block:'nearest'});
      }
    };
  }
  function third(){
    render(`${slips([6])}<section class="pp-record"><small>海風 061　/　附件 07</small>
      <h2>小晴的複查紀錄</h2>
      <p>待確認　冷藏櫃編號 317／371、窗框水痕。</p>
      ${answers.map(({title,options},i)=>`<fieldset><legend>${title}</legend>${options.map((option,j)=>`<label><input type="radio" name="topic${i}" value="${j}">${option}</label>`).join('')}</fieldset>`).join('')}</section>
      <button class="act" data-finish-file>確認第七頁 →</button>`);
    q('[data-finish-file]').onclick=()=>{
      for(const [i,a] of answers.entries()){
        const el=q('input[name=topic'+i+']:checked');
        if(!el)return hint('還有一格沒填好。'+a.title);
        if(+el.value!==a.right)return hint(a.tip+' 修改這一格就好。');
      }
      pass('屋主聯絡師傅，12 日下午雙方一同複查，各留一份有日期的照片和紀錄。還沒查清楚的地方，現在都有下一步了。');
    };
  }
  function end(){
    const finished=archive.book;
    const msg='您好，我在安心城解開了「海風小屋的第七頁」。我想請教交屋設備編號不同、窗框有水痕時，要準備哪些照片與附件，怎麼留下待確認紀錄？';
    app.innerHTML=`<article class="pp-page"><div class="pp-nav"><a href="#passport">← 辦案護照</a><b>七區集章完成</b></div>
      <section class="pp-victory"><small>跨區大案　✦　結案</small>${enamel('終章')}
        <h1>南方尋家鏡</h1><strong>Lv.${finished.level}　${finished.rank}</strong>
        <p>小晴翻到第七頁，笑著說「這次我知道，哪兩件事還要再回來看了。」</p>
        <button class="act gold" data-card>製作我的結案紀念卡</button></section>
      <aside class="yang-note"><img src="../first-day/lantern/assets/yang-happy.webp" alt=""><div><b>楊代書的結案筆記</b><p>你替小晴比對了資料、看了現場，還把誰負責、什麼時間再看、該留什麼記錄寫清楚。交屋遇到差異，就從這三個問題開始問。</p></div></aside>
      <section class="pp-note"><b>宏國地政 × 易丞地政</b><p>${msg}</p><a class="act" href="${lineMessage(msg)}" target="_blank" rel="noopener noreferrer">帶著問題到官方 LINE ↗</a>
      <small>開啟後由你確認送出。請勿附上帳號、證件或私人契約。</small></section>
      <div class="pp-row">${finished.next?`<a class="act" href="#walk-${finished.next.id}">再破 ${cases.length-finished.count} 件主線案，挑戰金牌 →</a>`:'<a class="act" href="#tour">走遍台南 37 區 →</a>'}
      <button class="plain" data-replay>↶ 重玩終章</button></div>
      ${toolBar()}</article>`;
    q('[data-replay]').onclick=()=>{level=0;play()};
    const btn=q('[data-card]');
    btn.onclick=async()=>{
      btn.disabled=true;
      try{
        const url=await drawCard(finished);
        if(!btn.isConnected)return;
        const card=document.createElement('div');card.className='pp-download';
        card.innerHTML=`<img src="${url}" alt="台南七區辦案紀念卡，${finished.rank}"><a class="act gold" download="小安的辦案護照.png" href="${url}">儲存紀念卡 ↓</a><small>也可長按圖片儲存。卡片不含個人資料。</small>`;
        btn.replaceWith(card);card.scrollIntoView({block:'center'});
      }catch{btn.disabled=false;btn.textContent='請截圖留念，或點此再試'}
    };
    focusPage();
  }
  function play(){[first,second,third,end][level]()}
  play();
}
