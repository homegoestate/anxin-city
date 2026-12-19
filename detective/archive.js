import { classicCases as cases, cases as all, progress } from './cases.js?v=38.0.0';

// The notebook belongs to the fictional finale. Its references never replace a local case's facts.
export const routeBook=[
  {district:'中西區',stamp:'紅印案號',note:'小晴把兩份資料放在水仙宮市場的攤桌上。她指著雙方簽過的封面，紅印旁的案號是「海風 061」。'},
  {district:'安平區',stamp:'地下室柱子',note:'小晴爸爸又去地下室看了一次。這回他把柱子和地面一起拍了下來，A 棟、地下 1 樓、12 號。'},
  {district:'東區',stamp:'清單上的數量',note:'樹下那張成交明細夾著另一份影本。小晴的海風小屋只附一席車位，多出的一席是別戶的。'},
  {district:'歸仁區',stamp:'門口那條線',note:'阿信照著清單，沿著門檻畫了一條紅線。門外木椅是借來的，沒列在本次交付範圍。屋裡的黃吊燈要留下。'},
  {district:'玉井區',stamp:'芒果箱底的貼紙',note:'阿禾把小晴交給他的設備清冊翻到背面。冷藏櫃登記的末三碼是 317，顏色相同也要核對號碼。'},
  {district:'北門區',stamp:'雨後速寫',note:'阿海在雨停後畫了一扇窗，窗框下有一道褐色水痕。他特別註記，這裡還沒查明原因，要再約一次。'},
  {district:'新化區',stamp:'騎樓下的回條',note:'小晴在老街找到約定的便條。屋主負責聯絡師傅，雙方約在 12 日下午一起複查，要各留一份有日期的照片和紀錄。'}
];
export const finalName='海風小屋的第七頁';
export const stages=['核對交屋袋','現場找不同','補上第七頁'];
// The seven-district campaign and its medals never depend on future side cases.
export const tourKey='anxin.detective.tour.v1';
const extra=new Set(all.filter(c=>!cases.includes(c)).map(c=>c.id));
export const stampKey='anxin.detective.completed.v1';
export const finalKey='anxin.detective.seabreeze.v1';
export const missions=district=>cases.filter(c=>c.district===district);
export function logbook(done,chapter=0){
  const stamps=routeBook.filter(r=>missions(r.district).some(c=>done.has(c.id)));
  const count=cases.filter(c=>done.has(c.id)).length;
  const missing=routeBook.filter(r=>!stamps.includes(r));
  const next=missing.length?missions(missing[0].district)[0]:cases.find(c=>!done.has(c.id));
  const unlocked=!missing.length;
  const stage=unlocked&&Number.isInteger(chapter)&&chapter>=0&&chapter<=stages.length?chapter:0;
  const solved=stage===stages.length;
  const ranks=['見習偵探','街坊探員','線索專員','跨區探長','不動產調查員','金牌調查員'];
  const level=solved?(count===cases.length?6:5):stamps.length>=5?4:stamps.length>=3?3:stamps.length>=1?2:1;
  const goal=[1,3,5][level-1];
  const hint=goal?`再集 ${goal-stamps.length} 區，升為${ranks[level]}`:
    !unlocked?`再集 ${missing.length} 區，解鎖跨區大案`:!solved?'解開第七頁，升為不動產調查員':
    level===5?`再破 ${cases.length-count} 案，拿到金牌`:'經典七區、十案與終章全部完成';
  const collected=[...new Set(all.filter(c=>done.has(c.id)).map(c=>c.district))];
  const nextTour=all.find(c=>!collected.includes(c.district))||all.find(c=>!done.has(c.id));
  return {stamps,count,missing,next,unlocked,stage,solved,level,rank:ranks[level-1],hint,collected,nextTour};
}

// Separating new stamps keeps a cached older site from replacing them when it saves a classic case.
export function openArchive(storage){
  const done=new Set();
  let chapter=0, durable=!!storage;
  function merge(){
    if(durable)try{
      for(const id of progress(storage.getItem(stampKey)))if(!extra.has(id))done.add(id);
      for(const id of progress(storage.getItem(tourKey)))if(extra.has(id))done.add(id);
      const stored=storage.getItem(finalKey);
      if(stored && /^[1-3]$/.test(stored)&&logbook(done).unlocked)chapter=Math.max(chapter,Number(stored));
    }catch{durable=false}
  }
  merge();
  return {
    done,merge,
    get durable(){return durable},
    get book(){return logbook(done,chapter)},
    finish(id){
      merge();
      if(!all.some(c=>id===c.id)&&!['pair','life'].includes(id))return;
      done.add(id);
      if(durable)try{
        const side=extra.has(id);
        storage.setItem(side?tourKey:stampKey,JSON.stringify([...done].filter(k=>extra.has(k)===side)));
      }catch{durable=false}
    },
    advance(n){
      merge();
      if(!logbook(done).unlocked||n!==chapter+1||n>stages.length)return false;
      chapter=n;
      if(durable)try{storage.setItem(finalKey,String(chapter))}catch{durable=false}
      return true;
    }
  };
}
