import {districts} from './routes.js?v=38.0.0';
import {marketCrops,foodSources} from '../almanac-data.js';

// Recurring growing seasons, not an inventory or a promise of a harvest.
// Districts and months reuse the almanac and the Agriculture Bureau's table.
export const checked='2026-12-19';
export const source=foodSources.farm[1];
export const seasons=[
 {id:'spring',name:'春',months:[3,4,5],opener:'春風一吹，阿嬤把竹籃掛上門把。「幫我挑一樣，留點酸香配今天的蛋。」',sides:'春筍炒青蔬、三色蛋',welcome:'竹筍脆，蛋又嫩，阿嬤說這樣配著吃，才像春天。'},
 {id:'summer',name:'夏',months:[6,7,8],opener:'巷口蟬聲響起，阿嬤從櫥櫃拿出大花碗。「回來先洗把臉，咱們做一碗消暑的。」',sides:'涼拌小黃瓜、香煎魚',welcome:'煎魚還在滋滋響。小安把桌子挪到窗邊，讓晚風也來坐。'},
 {id:'autumn',name:'秋',months:[9,10,11],opener:'傍晚，灶邊飄出南瓜香。「小安，去看看誰家收成了？也問問厝裡的事辦得怎樣。」',sides:'南瓜菇蔬、滷豆干',welcome:'豆干吸飽了滷汁。阿嬤把最大的那塊南瓜夾進小安的碗裡。'},
 {id:'winter',name:'冬',months:[12,1,2],opener:'阿嬤在窗邊畫了個圓。「天涼了，去找街坊帶點甜的回來，灶火替你留著。」',sides:'白菜香菇、紅燒肉',welcome:'白菜煨軟了，紅燒肉也入味了。阿嬤把碗往你手裡一塞，暖暖的。'}
];
export const seasonFor=month=>seasons.find(s=>s.months.includes(month));
export const taipeiMonth=(now=new Date())=>Number(new Intl.DateTimeFormat('en-US',{timeZone:'Asia/Taipei',month:'numeric'}).format(now));
const data=[
 ['pineapple','鳳梨','#ffbe24','鳳梨的香味藏不住。我小時候跟著大人上市場，還沒看到攤子，鼻子先到了。','金黃的果肉留幾片，最後再放，吃起來才有兩種口感。'],
 ['watermelon','西瓜','#f66858','小時候分西瓜，大家都盯著中間那一口。我偷偷留了一塊給阿嬤。','阿嬤把紅瓤切成小方塊，說這個留到最後放才好看。'],
 ['lychee','荔枝','#f9dfab','這串荔枝還帶著葉子。小安，挑顆飽滿的，剝開那聲「啵」最好聽了。','阿嬤把去籽的荔枝果肉一瓣瓣拆開，留住清甜。'],
 ['mango','改良種芒果','#ff9624','這籃芒果一路香到巷口。阿嬤最愛一半壓成果泥，一半切丁，兩種都放才過癮。','果泥抹碗底，果丁堆上頭，這一口有兩種芒果香。'],
 ['longan','龍眼','#eac994','光是剝一串龍眼就能坐著聊半天。阿嬤總會多拿一隻空碗讓我裝殼。','一顆顆去籽，圓滾滾的龍眼肉在碗裡像小燈籠。',[6,7,8,9],['dongshan','nanxi','nanhua','liujia']],
 ['pomelo','文旦','#d4df66','阿嬤剝柚子有一手，整圈皮摘下來像一頂小帽子。我以前真的戴著走回家。','把柚肉輕輕掰散，最後撒一把，酸甜一粒粒蹦出來。'],
 ['chestnut','菱角','#cf9969','菱角兩頭翹，像不像水牛角？阿嬤要我把煮熟、剝好殼的那一包交給你。','熟菱角捏成兩半，一半鬆鬆綿綿，一半留著嚼。'],
 ['lotus','蓮藕','#ebb48f','這是阿嬤託我帶的熟蓮藕。你從切面往裡瞧，孔洞像不像巷子裡的花窗？','蜜過的藕片要留一片完整的，擱在碗邊像朵小花。'],
 ['orange','柳橙','#ff8821','我在灶邊剝柳橙，阿嬤在院子裡就喊，記得留兩瓣給我喔！','阿嬤說留幾瓣橙肉，輕輕把汁擠在上頭。'],
 ['papaya','木瓜','#ff8654','阿嬤教我用湯匙挖小圓球。挖到最後，碗裡像裝著一串橘色的珠子。','小安掌心托著木瓜，阿嬤一下子挖出好幾顆小金球。'],
 ['melon','洋香瓜','#a0d466','上回阿嬤剖瓜，巷口的小孩都跑進來探頭。這次你也趕快送去，別把香味都帶走啦。','薄薄一片瓜肉沿著碗緣捲起來，像阿嬤習慣別在耳邊的花。',[1,2]],
 ['starfruit','楊桃','#efd44c','你看，楊桃沿著腰切開就是星星。上回阿嬤在我的碗裡放了整整五顆。','讓星星浮在最上面，端菜前，數一數小安切了幾顆。'],
 ['guava','芭樂','#9dca5e','你喜歡脆的還是軟一點的？阿嬤每次都說隨便，可是第一個拿走的永遠是脆的。','脆芭樂切小丁，讓每一匙都有一聲喀滋。'],
 ['banana','香蕉','#f6d35f','以前帶香蕉去學校，最怕書包一壓。現在我都把它放在菜籃最上面。','等別的都準備好，阿嬤才把香蕉切成一枚枚小月亮。',[10,11,12,1],['baihe','nanhua','zuozhen','yujing']],
 ['mandarin','椪柑','#f68d24','我一邊剝椪柑、一邊聽你說，手指都是柑橘香。哪，這半顆帶給阿嬤。','沿著果瓣一瓣瓣分開，這一碗有了冬天的顏色。',[10,11,12],['dongshan','baihe']],
 ['jujube','棗子','#b2d251','我家吃棗子，大家都愛比誰咬得最響。這一顆特地留給小安。','阿嬤把去籽的青棗切薄片，排一圈，像窗台上的嫩葉。',[11,12,1,2],['yujing','nanxi','guanmiao','nanhua']],
 ['apple','釋迦','#c9da93','熟釋迦捧在手裡，一人掰一小瓣。別急，阿嬤那份也有留。','籽已經挑掉了，鬆軟的白果肉最後再輕輕放。'],
 ['avocado','酪梨','#92bf4a','我家習慣把酪梨壓成泥，湯匙往下一抹，就像攤開一小塊綠色的田。','阿嬤留幾塊酪梨丁，其餘壓成一抹柔柔的綠。']
];
export const crops=data.map(([id,label,color,voice,prep,months,places])=>{
  const original=marketCrops.find(c=>c.name===label);
  return {id,name:id==='mango'?'芒果':label,color,voice,prep,months:months||original.months,places:places||original.districts};
});
export const cropsIn=m=>crops.filter(c=>c.months.includes(m));
export const town=id=>districts.find(d=>d.id===id);
export const crop=id=>crops.find(f=>f.id===id);
export function origin(f,d){
  return f.places.includes(d.id)?d:town(f.places[0]);
}
export const garnish={
  osmanthus:'桂花',pearls:'彩色小湯圓',syrup:'黑糖',mint:'薄荷'
};
export const toppings=style=>style==='warm'?['osmanthus','pearls']:['syrup','mint'];
export const dishTitle=m=>{
  const main=m.ingredients.map(f=>f.name).join('・')+(m.style==='ice'?'剉冰':'甜湯');
  return m.garnish==='pearls'?main+'配小湯圓':garnish[m.garnish]+main;
};

// A family story for each month. Both preparations count.
const recipes=[
 ['melon','starfruit','鹽田摘星','北門的瓜，網紋像漁網。再找一顆橫切開會變星星的果子。','以前你把星星排成一艘船，說要划到北門去看夕陽。'],
 ['jujube','orange','金玉迎春','一顆是關廟脆脆的綠果子，一顆是六甲能榨汁的小太陽。','你說想把過年的好運帶走，阿嬤就把這碗做得金黃又翠綠。'],
 ['starfruit','papaya','灶腳的星空','楠西的星星落在一艘橘色小船上。小船剖開，裡面還有一堆黑珍珠。','以前停電，你拿手電筒照著這碗，說天上的星星都掉下來了。'],
 ['pineapple','watermelon','一片紅，一片金','一個在關廟戴著尖尖的冠冕，一個在善化穿著綠條紋的衣服。','你把紅的留給阿公，因為他那時候最愛坐在門口啃一片西瓜。'],
 ['lychee','pineapple','白玉金磚','白河的紅殼裡藏白玉，關廟的金磚上頭長著一撮葉子。','小時候你總愛把白玉塞進金磚中間，一口咬下，果汁滴得滿手。'],
 ['pineapple','mango','兩個太陽','一顆外皮像一格一格的磚牆，另一顆是玉井最想拿來做冰的金黃果實。','你在巷口曬了一身太陽，跑回來說，阿嬤，我的碗裡也有太陽！'],
 ['mango','longan','樹下的琥珀','先到玉井找那股濃濃的果香，再去東山找一串披著褐色小外套的圓果。','阿公搬小板凳到樹下剝龍眼，你坐在旁邊吃，剝好一顆就少一顆。'],
 ['pomelo','mango','柚見夏天','麻豆那顆，剝完皮能當小帽子。另一樣到玉井找，果肉像夕陽。','你戴著柚子帽坐在門口，硬說吃完最後一口芒果，夏天才算過完。'],
 ['pomelo','longan','一碗月光','麻豆的果肉能拆成小小水滴，東山的果肉剝開像小月亮。','你問我月亮為什麼跟著你回家。阿嬤說，因為牠也想吃團圓飯。'],
 ['lotus','chestnut','水田雙寶','白河水底有一排小花窗，官田水面藏著一對牛角。','以前阿公用藕片當望遠鏡，隔著那些洞洞找你，你就笑到躲不住。'],
 ['banana','papaya','月牙小舟','左鎮有一串彎彎的月牙，大內有一艘裝著黑籽的橘色小船。','你用湯匙當船槳，硬要替這艘小船划到阿嬤的碗裡。'],
 ['chestnut','orange','冬陽照菱田','一樣在官田水田裡長角，一樣在六甲枝頭掛得像小太陽。','冬天放學你總把手藏在袖口裡。我端出這碗，那兩隻小手就伸出來了。']
];
export function secret(m){
  const [a,b,name,hint,memory]=recipes[m-1];
  return {ids:[a,b],name,hint,memory};
}
export function matched(menu){
  return secret(menu.month).ids.every(id=>menu.ingredients.some(f=>f.id===id));
}
