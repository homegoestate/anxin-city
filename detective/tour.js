import {cases} from './cases.js?v=38.0.0';
import {districts,routes,byDistrict} from './routes.js?v=38.0.0';
import {seal} from './seals.js?v=38.0.0';
import {interviews} from './interviews.js?v=38.0.0';

const tours=routes.flatMap(r=>r.places);
const missions=d=>cases.filter(c=>c.district===d.name);
export const visited=(d,done)=>missions(d).some(c=>done.has(c.id));
const badge=d=>`<span class="pp-pin">${seal(d)}</span>`;
const pick=(a)=>a[Math.floor(Math.random()*a.length)];
const short=d=>d.name.length===2?d.name:d.name.slice(0,-1);
const links=(url,text)=>`<a target="_blank" rel="noopener noreferrer" href="${url}">${text} ↗</a>`;
const scene=d=>`../?start=life&scene=${d.stop.id}&arrive=street`;
const track=(places,done)=>places.filter(d=>visited(d,done)).length;
const hasStamp=(book,d)=>book.collected.includes(d.name);
const rNames={coast:'海線',city:'府城',plains:'田野',hills:'山城'};
const rHint={coast:'沿著潟湖去找鹽和海的味道',city:'老街轉個彎，遇見鄰居的日常',plains:'跟著糖鐵，從田裡走到餐桌',hills:'果香、花影，還有山裡的星空'};
const marking=(r,done)=>track(r.places,done)===r.places.length;
const near=(d,done)=>{
  const i=tours.indexOf(d);
  return [...tours.slice(i+1),...tours.slice(0,i)].find(n=>!visited(n,done));
};
export function tourBanner(book,mini=false){
  const qty=book.collected.length;
  return `<a class="tr-banner${mini?' tr-mini':''}" href="#tour"><span class="tr-icons">${['qigu','guantian','dongshan'].map(id=>badge(districts.find(d=>d.id===id))).join('')}</span>
    <span><b>台南 37 區偵探巡迴</b><small>${qty===37?'全市集滿！翻開紀念明信片':qty+' / 37 區　·　猜地名，跟著美食接案'}</small></span><strong>→</strong></a>`;
}
export function streetFood(d){
  return `<details class="tr-food"><summary>${badge(d)}<span>街坊私房話 · ${d.food}</span></summary>
    <p>${d.flavor}</p><p>${d.fact}</p>
    <div>${links(d.source[1],d.source[0])} ${links('../atlas/?district='+d.id,'認識'+d.name)}</div></details>`;
}
export function tourReward(item,before,book,done,onSite){
  const d=byDistrict(item.district),r=routes.find(r=>r.id===d.region),next=near(d,done),fresh=!hasStamp(before,d);
  const qty=book.collected.length,finished=marking(r,done);
  const label=fresh?(qty===37?'台南全市走透透！':finished?r.name+'全線完成':'收到巡迴限定章'):'這枚巡迴章已收藏';
  const first=next?missions(next)[0]:null;
  return `<section class="pp-reward tr-reward ${fresh?'fresh':''}"><div class="pp-intro">${badge(d)}<div>
    <small>${label}　·　${qty} / 37 區</small>
    <h2>${d.name} · ${d.stop.stamp||d.stop.title}</h2>
    <b>${r.name}　${track(r.places,done)} / ${r.places.length}</b></div></div>
    <div class="pp-note"><b>${d.stop.resident}留給小安的話　/　${d.food}</b><p>${d.flavor}</p><p>${d.fact}</p>
    <small>${links(d.source[1],d.source[0])}</small></div>
    <div class="pp-row">${first?`<a class="act" href="#${onSite?'walk-':''}${first.id}">下一站 · ${short(next)}的${next.food} →</a>`:''}
    <a class="${first?'plain':'act'}" href="#tour-${d.region}">${first?'翻閱巡迴冊':'領取全市明信片 →'}</a></div></section>`;
}
const riddles={
 'west-central':'菜籃裡的蔥快掉了！水仙宮市場旁，碗粿等著我。',
 anping:'門楣上的劍獅守著巷子。蝦捲吃完，來一碗豆花。',east:'紅磚拱廊外，我把蒸肉圓的醬留給最後一口。原縣知事官邸在哪裡？',
 guiren:'七甲花田帶回一盆花，家裡還有一瓣瓣的釋迦。',xinhua:'巴洛克風格老街的騎樓下，竹筍和番薯都進了我的袋子。',
 yujing:'青果市場裡果香濃，一碗冰堆滿金黃色的芒果。',beimen:'井仔腳的鹽堆映著夕陽，我想起阿嬤的魚肚粥。',
 jiangjun:'剛吃完一盤綠蘆筍，我把青鯤鯓的鹽田畫成一把扇子。',qigu:'舊北堤上看見黑面琵鷺，回程想吃一份熱蚵嗲。',
 xuejia:'慈濟宮的陶藝裝飾引我停下，夏天再來找西瓜。',jiali:'舊糖廠變成蕭壠文化園區，回家的菜籃多了一根牛蒡。',
 xigang:'慶安宮前聽人講香科，家裡廚房正飄著胡麻香。',annan:'船從四草的綠色樹洞穿過去，上岸再聊虱目魚。',north:'重道崇文坊就在臺南公園，附近找碗牛肉湯暖暖胃。',
 south:'吃一張灣裡蔥油餅，再看黃金海岸的夕陽。',yongkang:'新總圖裡找一本書，翻到想喝牛肉湯的那一頁。',rende:'木造的保安車站等著旅客，籃裡的釋迦等著變軟。',
 xinying:'鐵道文化園區旁聽人說糖鐵，早餐是豆菜麵。',yanshui:'月津港邊走一圈，橋南老街與意麵一起留在記憶裡。',
 houbi:'菁寮老街裡，有人聊起以前一起下田吃割稻飯。',liuying:'來到劉啟祥美術紀念館，我想畫一杯鮮乳。',madou:'月亮圓了，又聞到文旦皮的清香。這裡的柚子特別有名。',
 xiaying:'看完顏水龍紀念公園的拼貼色彩，肚子開始想念鵝肉。',liujia:'赤山龍湖巖旁慢慢走，袋裡裝著幾顆柳橙。',
 guantian:'水田裡藏著一對小牛角，煮熟後剝開，裡頭是白色的。',shanhua:'牛墟裡人來人往，這一站也有紅龍果和胡麻。',xinshi:'參觀南科考古館，回程提著毛豆，還想到白蓮霧。',
 anding:'這一站的胡麻田和蘆筍都入畫了。地名還有讓心平靜的意思。',baihe:'蓮田裡，水上是花，水下藏著一節一節的藕。',dongshan:'沿著 175 咖啡公路上山，杯子旁擺了幾顆龍眼。',danei:'南瀛天文館的星空，配上一杯酪梨牛奶。',shanshang:'紅磚水道博物館裡聽水的故事，回來切一盤鳳梨。',nanxi:'梅嶺的花謝了，接著輪到酸酸的果實登場。',nanhua:'水庫映出山色，果籃裡有芒果也有蜜棗。',zuozhen:'找到化石園區裡的遠古故事，也找到了阿嬤用來蒸魚的破布子。',guanmiao:'麵條跟著陽光一起曬，市場裡還有一碗熱騰騰的魯麵。',longqi:'牛埔農塘邊看泥岩的紋路，餐桌上等著我的是綠竹筍。'
};
export const riddleFor=id=>riddles[id];
function detail(d,modal,done){
  const ready=visited(d,done);
  modal.classList.add('pp-open','tr-dialog');
  modal.innerHTML=`<div class="modal-head"><small>台南偵探巡迴　/　${ready?'已集章':'等你接案'}</small><button type="button" aria-label="關閉地區">×</button></div>
    <div class="pp-intro">${badge(d)}<div><h2 id="clue-title">${d.name}</h2><b>${d.stop.title}</b></div></div>
    <div class="pp-note"><b>${d.stop.resident}　·　${d.food}</b><p>${d.flavor}</p></div>
    ${missions(d).map(c=>`<section class="pp-case"><small>${done.has(c.id)?'✓ 已破案':'街坊委託'} · ${interviews[c.id].speaker}</small><h3>${c.title}</h3>
      <div class="pp-row"><a class="act" href="#walk-${c.id}">走到現場 →</a><a class="plain" href="#${c.id}">桌上辦案</a></div></section>`).join('')}
    <div class="tr-notes"><b>散步時，留意這一處</b><p>${d.fact}</p><small>${d.bite.text}</small>
    <div>${links(d.source[1],d.source[0])}${d.stop.source?.url?links(d.stop.source.url,d.stop.source.title):''}</div>
    <a href="${scene(d)}">逛逛${d.name} →</a>　<a href="#map-${d.stop.id}">辦案地圖 →</a></div>`;
  modal.querySelector('button').onclick=()=>modal.close();
  modal.addEventListener('close',()=>modal.classList.remove('pp-open','tr-dialog'),{once:true});
  modal.showModal();modal.scrollTop=0;
}
function quiz(modal,done,prev){
  const pool=tours.filter(d=>d!==prev),fresh=pool.filter(d=>!visited(d,done)),answer=pick(fresh.length?fresh:pool);
  const decoys=pool.filter(d=>d!==answer),a=pick(decoys),b=pick(decoys.filter(d=>d!==a));
  const options=[a,b];options.splice(Math.floor(Math.random()*3),0,answer);
  modal.classList.add('tr-quiz');
  modal.innerHTML=`<div class="modal-head"><small>小安的美食謎題</small><button aria-label="關閉謎題">×</button></div>
    <img width="92" src="../first-day/lantern/assets/xiaoan-happy.webp" alt="小安">
    <h2 id="clue-title">猜猜我在哪一區？</h2><p>${riddles[answer.id]}</p>
    <div class="tr-options">${options.map(d=>`<button data-guess="${d.id}">${d.name}</button>`).join('')}</div>
    <div role="status" class="tr-status">猜中就能翻開這一站的委託。</div>
    <button class="plain" data-other>換一題 ↻</button>`;
  modal.querySelector('.modal-head button').onclick=()=>modal.close();
  if(!modal.open)modal.addEventListener('close',()=>modal.classList.remove('tr-quiz'),{once:true});
  modal.querySelector('[data-other]').onclick=()=>quiz(modal,done,answer);
  for(const btn of modal.querySelectorAll('[data-guess]'))btn.onclick=()=>{
    const d=districts.find(d=>d.id===btn.dataset.guess),status=modal.querySelector('.tr-status');
    if(d!==answer){
      status.textContent=`${d.name}這一站會遇到「${d.stop.title}」。再猜一次！`;
      btn.disabled=true;return;
    }
    for(const opt of modal.querySelectorAll('[data-guess]'))opt.disabled=true;
    btn.classList.add('tr-got');
    status.innerHTML=`${badge(answer)}<b>猜對了！${answer.name} · ${answer.food}</b><p>${answer.flavor}</p><button class="act" data-see>跟著${answer.stop.resident}接案 →</button>`;
    const see=status.querySelector('[data-see]');
    see.onclick=()=>{modal.close();modal.classList.remove('tr-quiz');detail(answer,modal,done)};
    see.focus({preventScroll:true});see.scrollIntoView({block:'nearest'});
  };
  if(!modal.open)modal.showModal();
  modal.scrollTop=0;modal.querySelector('[data-guess]').focus({preventScroll:true});
}
export const tourRoute=id=>id==='tour'||routes.some(r=>id==='tour-'+r.id);
export function mountTour(app,{archive,modal,id}){
  const done=archive.done,n=archive.book.collected.length;
  let active=routes.find(r=>id==='tour-'+r.id)||routes.find(r=>!marking(r,done))||routes[0],pending=false;
  app.innerHTML=`<article class="tr-page">
    <header class="tr-head"><div class="tr-top"><small>宏國地政 × 易丞地政　／　小安出任務</small>
    <h1>台南 37 區偵探巡迴</h1>
    <p>${n===37?'全市 37 區到齊！留一張自己的台南地圖。':'一區一枚章。先吃一口在地味，再幫街坊查一件事。'}</p></div>
    <div class="tr-head-actions"><button class="act gold" data-quiz>猜美食，抽一站 →</button><a href="#map">走進 3D 地圖</a></div></header>
    <section class="tr-log"><div><b>已集 ${n} / 37 區</b>　<span>${routes.filter(r=>marking(r,done)).length} / 4 條路線</span></div>
      <button data-card-tour>製作明信片 ↗</button></section>
    <div class="tr-tabs">${routes.map(r=>`<button data-area="${r.id}"><b>${r.name}</b><span>${marking(r,done)?'✓ ':''}${track(r.places,done)} / ${r.places.length} 區</span></button>`).join('')}</div>
    <div class="tr-search"><input type="search" aria-label="搜尋全台南的地區、美食、景點或案件" placeholder="找地名或美食" maxlength="32"><button data-todo aria-pressed="false">只看未集章</button></div>
    <div class="tr-summary" aria-live="polite"></div><div class="tr-grid"></div>
    <div class="tr-bottom"><a class="plain" href="#passport">原七區護照與跨區大案 →</a><a class="plain" href="#home">案件簿與試算工具 →</a></div>
    <p class="tr-meta">十件經典委託與三十件新案都能集章。主線等級及《海風小屋的第七頁》仍依原七區計算。地點是故事的相遇處，房屋與人物皆為虛構。</p>
    </article>`;
  const q=s=>app.querySelector(s),input=q('input'),group=q('.tr-grid'),tabs=app.querySelectorAll('[data-area]');
  function show(){
    const term=input.value.trim().replaceAll('台','臺');
    let list=(term?tours:active.places).filter(d=>!pending||!visited(d,done));
    if(term)list=list.filter(d=>[d.name,d.stop.resident,d.food,d.bite.title,d.stop.title,d.flavor,riddles[d.id],...missions(d).flatMap(c=>[c.title,interviews[c.id].speaker])].some(x=>x.replaceAll('台','臺').includes(term)));
    for(const b of tabs)b.setAttribute('aria-pressed',String(!term&&b.dataset.area===active.id));
    q('.tr-summary').textContent=term?'全市找到 '+list.length+' 區':rHint[active.id]+'　·　'+list.length+' 區';
    group.innerHTML=list.map(d=>{
      const earned=visited(d,done),local=missions(d),job=local.find(c=>!done.has(c.id))||local[0];
      return `<button data-town="${d.id}" class="tr-town tr-${d.region}${earned?' tr-earned':''}">
        <span class="tr-scene">${badge(d)}<small>${earned?'✓ 已集章':rNames[d.region]}</small></span>
        <strong>${d.name}</strong><b>${d.food}</b><span>${job.title}</span><i>${earned?'回訪':'看委託'} →</i></button>`;
    }).join('')||`<div class="tr-empty">${term?'換個食物或地名試試看。':'這條路線的章都集到了！'} <button class="plain" data-clear>顯示全部</button></div>`;
  }
  for(const b of tabs)b.onclick=()=>{
    active=routes.find(r=>r.id===b.dataset.area);input.value='';
    history.replaceState(null,'','#tour-'+active.id);show();
  };
  q('[data-todo]').onclick=e=>{pending=!pending;e.currentTarget.setAttribute('aria-pressed',String(pending));show()};
  input.oninput=show;
  group.onclick=e=>{
    const btn=e.target.closest('button');
    if(!btn)return;
    if('clear' in btn.dataset){input.value='';pending=false;q('[data-todo]').setAttribute('aria-pressed','false');show();return}
    detail(districts.find(d=>d.id===btn.dataset.town),modal,done);
  };
  q('[data-quiz]').onclick=()=>quiz(modal,done);
  q('[data-card-tour]').onclick=()=>showCard(modal,done);
  show();
}

// Share a picture of the visitor's collection, never the underlying save, account or answers.
async function showCard(modal,done){
  modal.innerHTML=`<div class="modal-head"><h2 id="clue-title">我的台南巡迴明信片</h2><button aria-label="關閉明信片">×</button></div><div class="tr-picture" role="status">小安正在蓋章…</div>`;
  const out=modal.querySelector('.tr-picture');
  modal.querySelector('button').onclick=()=>modal.close();
  modal.showModal();modal.scrollTop=0;
  try{
    const icons=await Promise.all(tours.map(async d=>{
      const img=new Image();img.src='data:image/svg+xml;charset=utf-8,'+encodeURIComponent(seal(d).replace('width="100%" height="100%"','width="244" height="244"'));
      await img.decode();return img;
    }));
    if(!out.isConnected||!modal.open)return;
    const paper=document.createElement('canvas');paper.width=1080;paper.height=1500;
    const g=paper.getContext('2d'),teal='#12453f',gold='#ffcf77',cream='#fff7df';
    function words(s,x,y,size,color=teal){g.fillStyle=color;g.font='bold '+size+'px "PingFang TC","Microsoft JhengHei",sans-serif';g.textAlign='center';g.fillText(s,x,y)}
    g.fillStyle=teal;g.fillRect(0,0,1080,1500);g.strokeStyle=gold;g.lineWidth=3;g.strokeRect(26,26,1028,1448);
    words('台南 37 區偵探巡迴',540,115,65,cream);
    words('已集 '+track(tours,done)+' / 37 區　 ✦ 　'+routes.filter(r=>marking(r,done)).length+' / 4 條路線',540,177,34,gold);
    g.fillStyle=cream;g.fillRect(48,216,984,1135);
    for(const [i,d] of tours.entries()){
      const x=i<35?135+i%7*135:472+(i-35)*136,y=237+Math.floor(i/7)*184;
      const got=visited(d,done);g.globalAlpha=got?1:.23;
      g.drawImage(icons[i],x-62,y,124,124);g.globalAlpha=1;
      words(short(d),x,y+157,30,got?teal:'#74796f');
      if(got)words('✓',x+49,y+142,24,'#ab4423');
    }
    words('宏國地政 × 易丞地政　｜　不動產安心城',540,1429,34,gold);
    const url=paper.toDataURL('image/png');
    out.innerHTML=`<img src="${url}" alt="台南巡迴集章明信片"><a class="act" download="小安的台南巡迴.png" href="${url}">儲存明信片 ↓</a><small>也可長按圖片儲存。淡色代表還沒取得的章。</small>`;
    modal.scrollTop=0;
  }catch{out.textContent='這台裝置無法製作圖片，仍可關閉視窗後截圖保存巡迴冊。'}
}
