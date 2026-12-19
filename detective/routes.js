import { coast } from './coast.js?v=38.0.0';
import { plains } from './plains.js?v=38.0.0';
import { hills } from './hills.js?v=38.0.0';
import { lifeStops, tourRegions } from '../district-tour-data.js?v=27.0.0';
import { tainanDistricts } from '../tainan-data.js';
import { districtBites, foodSources } from '../almanac-data.js';

const guides={
  rent:{label:'內政部不動產資訊平台 · 住宅租賃契約書範本',url:'https://pip.moi.gov.tw/v3/g/scrg0302.aspx'},
  family:{label:'臺南市政府地政局 · 如何辦理繼承登記',url:'https://land.tainan.gov.tw/cp.aspx?n=31885'},
  house:{label:'內政部不動產資訊平台 · 成屋買賣契約書範本與附件',url:'https://pip.moi.gov.tw/v3/g/scrg0302.aspx'},
  view:{label:'行政院人事行政總處 · 購屋看屋注意事項',url:'https://www.dgpa.gov.tw/Uploads/public/Attachment/571123313059.pdf#page=5'}
};
const oldTastes = {
  'west-central':['碗粿','市場的推車聲一停，我就知道可以歇口氣了。用竹片沿著碗緣劃一圈，整塊碗粿就鬆開了。'],
  anping:['蝦捲','我會先把蝦捲折成兩半，聽那聲喀滋。巷口風大，紙袋握緊，等下帶你抬頭找劍獅。'],
  east:['清蒸蝦仁肉圓','紅磚牆邊的樹影慢慢往前移。走到肚子餓了，我就想吃一顆熱熱的肉圓，留點醬拌最後一口。'],
  guiren:['釋迦','花苗要留點空間，才不會壓傷。釋迦也一樣，回家擱到微微變軟，再掰成一瓣一瓣和家人分。'],
  xinhua:['綠竹筍','老街的騎樓走到尾，晚餐也想好了。冰過的筍子切成一口大，先嚐嚐筍尖的甜。'],
  yujing:['芒果冰','在市場繞一圈，我們家三個人喜歡的芒果都不一樣。這碗先別拌，猜猜哪一塊香氣最濃？'],
  beimen:['虱目魚','日頭掉到鹽堆後面，我就想回家吃魚肚粥。外婆總把薑絲擱在碗邊，讓我們自己添。']
};
export const localCases=[...coast,...plains,...hills];
const lookup=id=>localCases.find(c=>c.id===id);
export const districts=lifeStops.map(stop=>{
  const id=stop.districtId, place=tainanDistricts.find(d=>d.id===id);
  const entry=lookup(id), bite=districtBites[id];
  const [food,flavor]=entry?[entry.food,entry.flavor]:oldTastes[id];
  return {id,name:stop.name,region:place.region,stop,food,flavor,bite,source:foodSources[bite.source],fact:stop.fact||place.feature};
});
export const routes=tourRegions.map(r=>({id:r.id,name:r.name,places:r.stops.map(stop=>districts.find(d=>d.id===stop.districtId))}));
export const byDistrict=name=>districts.find(d=>d.name===name);
export const byStop=stop=>districts.find(d=>d.stop.id===stop);
export const scenery={coast:'scenery-coast',plains:'scenery-plain',city:'scenery-town',hills:'scenery-hills'};
export const tourCases=localCases.map(c=>{
  const d=districts.find(d=>d.id===c.id);
  return {...c,district:d.name,place:d.stop.title,source:guides[c.ref]};
});
export const tourInterviews=Object.fromEntries(tourCases.map(c=>{
  const stop=byDistrict(c.district).stop;
  return [c.id,{stop:stop.id,speaker:stop.resident,welcome:c.welcome,questions:c.questions,
    places:c.clues.map(e=>e.spot),found:c.clues.map(e=>e.note),debrief:c.debrief}];
}));
