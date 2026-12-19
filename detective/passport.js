import {tourBanner} from './tour.js?v=38.0.0';
import { classicCases as cases } from './cases.js?v=38.0.0';
import { badgeArt, badgeNames } from './badges.js?v=37.0.0';
import { routeBook, finalName, missions, stages } from './archive.js?v=38.0.0';

const face='../first-day/lantern/assets/xiaoan-happy.webp';
export const enamel=d=>`<span class="pp-pin" aria-hidden="true">${badgeArt(d)}</span>`;
const keyName=row=>badgeNames[row.district];
const earned=(book,row)=>book.stamps.includes(row);
const rowFor=d=>routeBook.find(r=>r.district===d);
const action=book=>book.solved?'查看結案紀念卡':book.stage?'繼續終章第 '+(book.stage+1)+' 關':'打開第七頁';
export function previewBook(book){
  return `<a href="#passport" class="pp-preview">
    <span class="pp-stack">${[...book.stamps,...book.missing].slice(0,3).map(r=>enamel(r.district)).join('')}</span>
    <span><b>經典辦案護照　${book.stamps.length}/7</b><small>Lv.${book.level}　${book.rank} · ${book.unlocked?action(book):'集章解鎖跨區大案'}</small></span>
    <strong>→</strong></a>`;
}
export function reward(item,before,book,walking){
  const row=rowFor(item.district),fresh=!earned(before,row);
  const label=fresh?'獲得限定徽章':book.count>before.count?'同區新案完成':'本區徽章已收藏';
  const promote=book.level>before.level;
  const link=!book.unlocked&&book.next?`<a class="act" href="#${walking?'walk-':''}${book.next.id}">前往${book.next.district}集章 →</a>`:
    `<a class="act" href="#finale">${action(book)} →</a>`;
  return `<section class="pp-reward ${fresh?'fresh':''}">
    <div class="pp-intro">${enamel(item.district)}<div><small>${label} · ${book.stamps.length} / 7</small>
    <h2>${item.district}・${keyName(row)}</h2>
    <b>${promote?'升級！ ':''}Lv.${book.level}　${book.rank}</b></div></div>
    <div class="pp-note"><b>跨區大案的線索　/　${row.stamp}</b><p>${row.note}</p></div>
    <div class="pp-row">${link}<a class="plain" href="#passport">翻閱護照</a></div></section>`;
}
export function slips(indices){
  return `<div class="pp-slips">${indices.map(i=>{
    const row=routeBook[i];
    return `<div>${enamel(row.district)}<div><strong>${row.district} · ${row.stamp}</strong><p>${row.note}</p></div></div>`;
  }).join('')}</div>`;
}
export function gate(book){
  return `<section class="pp-gate"><div class="${book.solved?'':'pp-mystery'}">${enamel('終章')}</div>
    <div><small>跨區大案　/　${book.solved?'已結案':book.unlocked?'已開放':'還差 '+book.missing.length+' 區'}</small>
    <h2>${finalName}</h2>
    <p>${book.solved?'小晴收好點交紀錄。回去看看你的辦案紀念卡。':book.unlocked?'小晴的交屋袋混進了別戶的資料。用七張線索卡，替她找回正確的一頁。':'每區破一案，收齊七枚徽章。小晴的交屋袋裡，藏著最後一份委託。'}</p>
    <a class="act" href="${book.unlocked?'#finale':'#walk-'+book.next.id}">${book.unlocked?action(book):'去'+book.next.district+'接案'} →</a>
    ${!book.unlocked?`<a class="plain" href="#${book.next.id}">桌上辦案</a>`:''}</div></section>`;
}
function showDistrict(row,archive,modal){
  const has=earned(archive.book,row);
  modal.classList.add('pp-open');
  modal.innerHTML=`<div class="modal-head"><small>台南辦案護照　/　${row.district}</small><button type="button" aria-label="關閉徽章">×</button></div>
    <div class="pp-intro">${enamel(row.district)}<div><small>${has?'已取得限定徽章':'徽章預覽 · 任選一案完成'}</small><h2 id="clue-title">${keyName(row)}</h2></div></div>
    ${has?`<div class="pp-note"><b>第七頁線索　/　${row.stamp}</b><p>${row.note}</p></div>`:'<p>找到三件物證，做出判斷後，徽章和一張跨區線索卡就會收到護照裡。</p>'}
    ${missions(row.district).map(c=>`<section class="pp-case">
      <strong>${archive.done.has(c.id)?'✓ ':''}${c.title}</strong>
      <div class="pp-row"><a class="act" href="#walk-${c.id}">走到現場 →</a><a class="plain" href="#${c.id}">桌上辦案</a></div></section>`).join('')}
    ${archive.book.unlocked?'<a class="plain" href="#finale">前往跨區大案 →</a>':''}`;
  modal.querySelector('button').onclick=()=>modal.close();
  modal.addEventListener('close',()=>modal.classList.remove('pp-open'),{once:true});
  modal.showModal();modal.scrollTop=0;
}
export function mountPassport(app,{archive,modal}){
  const book=archive.book;
  app.innerHTML=`<article class="pp-page">
    <section class="pp-cover"><div>
      <small>臺南　✦　宏國地政 × 易丞地政</small>
      <h1>小安的辦案護照</h1>
      <div class="pp-level"><b>Lv.${book.level}</b> ${book.rank}</div>
      <div class="pp-track" aria-hidden="true">${routeBook.map((_,i)=>`<i class="${i<book.stamps.length?'pp-fill':''}"></i>`).join('')}</div>
      <p>${book.hint}</p></div><img src="${face}" alt=""></section>
    ${tourBanner(book)}
    <div class="pp-nav"><a href="#map">← 台南辦案地圖</a><b>主線已破 ${book.count} / ${cases.length} 案</b></div>
    <section class="pp-collection"><div class="pp-row"><h2>七區主線徽章</h2><strong>${book.stamps.length} / 7 區</strong></div>
    <p>下列七區各破一案就能解鎖終章。點徽章接案或翻看線索卡。</p>
    <div class="pp-grid">${routeBook.map((row,i)=>{
      const has=earned(book,row);
      return `<button data-badge="${i}" class="${has?'pp-earned':''}">${enamel(row.district)}
        <strong>${row.district}</strong><span>${keyName(row)}</span><small>${has?'✓ 看線索':'去接案 →'}</small></button>`;
    }).join('')}
    <a href="#finale" class="${book.solved?'pp-earned':'pp-secret'}">
      ${enamel('終章')}<strong>跨區大案</strong><span>${book.solved?badgeNames['終章']:'第七頁'}</span>
      <small>${book.solved?'✓ 已結案':book.unlocked?'挑戰 →':'七區解鎖'}</small></a></div></section>
    ${gate(book)}
    ${book.unlocked&&book.next?`<a class="join-street" href="#walk-${book.next.id}">還能再破案・${book.next.title} →</a>`:''}
    <p class="pp-caption">原本的破案章已計入。街上和桌上辦案都能集章，重玩同一案不重複計分。</p>
    </article>`;
  for(const b of app.querySelectorAll('[data-badge]'))b.onclick=()=>showDistrict(routeBook[+b.dataset.badge],archive,modal);
}

// Draw in the visitor's browser. The keepsake contains preset art and game achievements only.
export async function drawCard(book){
  const surface=document.createElement('canvas');
  surface.width=1080;surface.height=1350;
  const g=surface.getContext('2d');
  const icons=await Promise.all([...routeBook.map(r=>r.district),'終章'].map(async d=>{
    const image=new Image();
    image.src='data:image/svg+xml;charset=utf-8,'+encodeURIComponent(badgeArt(d).replace('width="100%" height="100%"','width="380" height="380"'));
    await image.decode();return image;
  }));
  const cream='#fff7df',teal='#123e37',gold='#ffcc76',red='#994422';
  function words(text,x,y,size,color=teal){
    g.fillStyle=color;
    g.font='bold '+size+'px "PingFang TC","Microsoft JhengHei",sans-serif';
    g.textAlign='center';g.fillText(text,x,y,935);
  }
  g.fillStyle=teal;g.fillRect(0,0,1080,1350);
  g.strokeStyle=gold;g.lineWidth=4;g.strokeRect(29,29,1022,1292);
  g.setLineDash([8,10]);g.lineWidth=2;g.strokeRect(44,44,992,1262);
  words('臺 南　 ✦　 楊 代 書 的 不 動 產 偵 探 社',540,125,37,gold);
  g.drawImage(icons[7],377,157,326,326);
  words('Lv.'+book.level+'   '+book.rank,540,567,76,cream);
  words('《'+finalName+'》 破案紀念',540,652,42,gold);
  g.fillStyle=cream;g.fillRect(76,705,928,450);
  for(const [i,r] of routeBook.entries()){
    const x=i<4?206+i*222:318+(i-4)*222,y=i<4?723:942;
    g.drawImage(icons[i],x-79,y,158,158);
    words(r.district,x,y+192,32,red);
  }
  words('台南七區全收集　·　完成 '+book.count+' 件地方委託',540,1213,32,cream);
  words('宏國地政 × 易丞地政　｜　不動產安心城',540,1275,31,gold);
  return surface.toDataURL('image/png');
}
