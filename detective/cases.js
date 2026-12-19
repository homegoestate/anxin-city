import {tourCases} from './routes.js?v=38.0.0';
import {frontierCases} from './frontier.js?v=37.0.0';
import {stories} from './stories.js';

const fraud={
 id:'fraud', district:'中西區',place:'水仙宮市場',
 title:'匯款前的最後一則訊息',
 lead:'市場正要收攤，阿雯收到一則催促：「尾款的帳號換了，快匯！」她的手停在確認鍵上。你先看哪裡？',
 task:'找出可以核對「錢要匯給誰」的兩件物證。',
 clues:[
  {kind:'chat',title:'新訊息',lines:['16:48　新加入的聯絡人','原本的帳戶今天不能用。','改匯給陳先生，尾碼 617。','有問題打我剛傳的電話！'],note:'這是新聯絡人指定的收款人，身分還沒核實。'},
  {kind:'receipt',title:'搬家收據',lines:['午安搬家行','紙箱十個・膠帶兩捲','收訖　現金 450 元','備註　週六早上搬運'],note:'搬家費已經付清。這張收據能證明尾款該匯到哪裡嗎？'},
  {kind:'file',title:'簽約留存本',lines:['買賣契約附件・第 3 頁','項目　交屋尾款','收款　約定價金專戶','帳戶末三碼　283'],note:'這份雙方留存的附件，記下簽約時約定的收款方式。'}
 ],pair:[0,2],
 deduction:'附件寫的是專戶 283，新訊息卻要匯給個人 617。兩份資料對不上，還不能確認是誰發的訊息。',
 question:'阿雯快按下匯款了，你怎麼做？',
 choices:[
  {title:'用新訊息裡的電話問一次',feedback:'電話那端回答「對呀，改了」。但電話和新帳號來自同一人，還缺一次獨立查證。'},
  {title:'先停下，用簽約時留的電話確認',feedback:'阿雯從原本的資料找到承辦窗口。對方沒有接獲變更，她留下訊息並透過 165 查證，尾款還在手上。'},
  {title:'先試匯一小筆，看能不能入帳',feedback:'即使錢匯得進去，也無法證明收款人有權收這筆尾款。阿雯連試匯的錢都可能拿不回來。'}
 ],correct:1,
 office:['把原約定、收款戶名和新通知逐一比對。','透過原先確認的窗口，核實身分與變更依據。','留下查證紀錄和付款期限，疑似詐騙先向 165 查證。'],
 ask:'如果交屋前突然收到換帳號的訊息，該帶哪些付款約定來核對？',tool:'map',
 source:{label:'宜蘭地政事務所・防詐查證提醒',url:'https://ilanland.e-land.gov.tw/News_Content.aspx?n=17911&s=401274&sms=16356'}
};
const parking={
 id:'parking',district:'安平區',place:'運河邊的地下室',title:'兩個 12 號車位',
 lead:'小晴的爸爸推著紙箱，已經找到 12 號。小安看了看柱子，又翻開手上的圖。「爸，等一下！」',
 task:'哪兩件物證能核對現場和約定的棟別？',
 clues:[
  {kind:'photo',title:'現場照片',lines:['停車場入口標示　字母代表棟別','柱面　B 棟','樓層　B1','地面　12 號'],note:'地面只寫數字。抬頭看看柱面，才能知道小晴站在哪一棟。'},
  {kind:'map',title:'契約附圖',lines:['停車空間配置圖','A 棟　地下 1 樓','11　｜　12　｜　13','約定車格　12 號'],note:'圖首的棟別、樓層和框選的車格，要放在一起讀。'},
  {kind:'letter',title:'電梯預約單',lines:['搬家梯已保留','週六　09:00–11:00','請於一樓向管理員報到'],note:'預約單說明搬家安排，沒有記載車格位置。'}
 ],pair:[0,1], deduction:'都是地下 1 樓的 12 號，但照片在 B 棟，契約附圖指向 A 棟。要先找到約定的位置。',
 question:'推車還在手上，你會先做什麼？',
 choices:[
  {title:'號碼相同，就先在這裡卸貨',feedback:'鄰居拿著 B 棟的資料走過來了。爸爸把紙箱搬回推車，才想起還沒比對棟別。'},
  {title:'只在點交單寫「車位一格」',feedback:'換班後，管理員問起當時看的是哪一格。只留下數量，沒有人說得清現場位置。'},
  {title:'拍下差異，帶圖到 A 棟再核對',feedback:'小晴請對方一起對照棟別和位置，把照片與待確認項目留在點交紀錄裡。爸爸終於能放心放下推車。'}
 ],correct:2,office:['比對契約附件、配置圖與現場棟別、樓層及編號。','把不同之處連同照片和雙方說明記下來。','列明待確認事項、回覆對象與複查時間。'],
 ask:'如果現場的車格編號和契約相同，棟別卻不同，點交時要怎麼記錄？',tool:'map',
 source:{label:'臺中市法制局・驗屋點交與圖說核對',url:'https://www.taichung.gov.tw/2286092/post'}
};
const price={
 id:'price',district:'東區',place:'榕樹下的看屋約會',title:'便宜三百萬的那一戶',
 lead:'阿成看到同一社區的兩筆成交，興奮地說：「樓下便宜了三百萬！」你發現照片上兩家的客廳看起來一樣大。',
 task:'找出能拆開兩筆成交總價的兩份資料。',
 clues:[
  {kind:'letter',title:'看屋筆記',lines:['上午十點　客廳很亮','走到公園約五分鐘','喜歡陽台的樹影'],note:'這些是阿成的生活觀察，還看不出總價裡包含哪些項目。'},
  {kind:'file',title:'六樓明細',lines:['同社區　六樓','成交總價　1,500 萬元','含兩席車位，合計 300 萬元','扣除車位後面積　30 坪'],note:'這筆有把車位價格單獨列出，記下房屋以外的項目。'},
  {kind:'receipt',title:'五樓明細',lines:['同社區　五樓','成交總價　1,200 萬元','車位　無','建物移轉面積　30 坪'],note:'看一下這戶有沒有一起買車位。'}
 ],pair:[1,2],deduction:'六樓 1,500 萬元扣掉車位 300 萬元，與沒買車位的五樓同為 1,200 萬元。這組資料中，價差正好是兩席車位的價格。',
 question:'阿成問你，五樓真的撿到便宜了嗎？',
 choices:[
  {title:'先拆車位，再查成交時間和屋況',feedback:'扣除車位後兩筆都是每坪 40 萬元。阿成拿這個起點去看樓層、屋況和交易日期，沒有急著喊價。'},
  {title:'總價少三百萬，當然比較划算',feedback:'阿成也需要兩個車位。等他開始另找車位，才發現一開始比較的東西不一樣。'},
  {title:'同社區每戶都能照這個單價出價',feedback:'同社區也可能有不同樓層、屋況和交易條件。兩筆假設成交，還不足以決定另一戶的價格。'}
 ],correct:0,office:['先核對成交日期、樓層和交易備註。','確認車位價格、面積能否分開計算。','把還缺的屋況與交易條件列出來，再一起比較。'],
 ask:'同社區兩筆成交，一戶含車位、一戶沒有，能陪我核對可以比較的項目嗎？',tool:'map',
 source:{label:'內政部・實價登錄單價怎麼算',url:'https://lvr.land.moi.gov.tw/jsp/qa.jsp'}
};
const all=[fraud,parking,price,...stories,...frontierCases];
const originalOrder=['fraud','parking','price','loan','heritage','lane','rooftop','gift','mango','salt'];
export const classicCases=originalOrder.map(id=>all.find(c=>c.id===id));
export const cases=[...classicCases,...tourCases];
export const caseOrder=cases.map(c=>c.id);
export const matches=(item,picks)=>picks.length===2 && item.pair.every(i=>picks.includes(i));
export const tools=['map','loan','property','inheritance'];
export function progress(raw){
 try {
  const ids=JSON.parse(raw);
  return new Set(Array.isArray(ids)?ids.filter(id=>[...caseOrder,'life','pair'].includes(id)):[]);
 }catch{return new Set()}
}
