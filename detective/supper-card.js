import {supperArt} from './teahouse.js?v=39.0.0';
import {ids} from './ledger.js?v=39.0.0';

const takeaway={
  coast:['現況','修繕後，有沒有再確認？'],
  city:['委託','今天來的人，能代辦哪些事？'],
  plains:['設備','留下、歸還，各是哪一件？'],
  hills:['範圍','看到的院子，列在約定裡嗎？']
};
async function illustration(key){
  const image=new Image();
  image.src='data:image/svg+xml;charset=utf-8,'+encodeURIComponent(supperArt(key));
  await image.decode();
  return image;
}

// Only fictional postmarks are drawn. No LINE draft, personal inputs or case records.
export async function makeCard(ledger){
  const [house,...stamps]=await Promise.all(['house',...ids].map(illustration));
  const canvas=document.createElement('canvas');
  canvas.width=1080;canvas.height=1560;
  const ctx=canvas.getContext('2d');
  const pine='#12453f',gold='#ffcf77',paper='#fffae9';
  function text(words,x,y,size,color=pine,align='left'){
    ctx.textAlign=align;ctx.fillStyle=color;
    ctx.font=`bold ${size}px "PingFang TC","Microsoft JhengHei","Noto Sans TC",sans-serif`;
    ctx.fillText(words,x,y);
  }
  ctx.fillStyle=pine;ctx.fillRect(0,0,1080,1560);
  ctx.strokeStyle=gold;ctx.lineWidth=3;ctx.strokeRect(21,21,1038,1518);
  text('阿嬤的四季食堂　✦　全台南大案結案',540,84,38,gold,'center');
  ctx.fillStyle=paper;ctx.fillRect(45,120,990,1260);
  ctx.drawImage(house,45,120,990,528);
  text('小安的交屋四問',540,736,64,pine,'center');
  ids.forEach((k,i)=>{
    const y=770+i*150;
    ctx.fillStyle=i%2?'#f9edcf':'#eef0d8';ctx.fillRect(68,y,944,143);
    ctx.drawImage(stamps[i],84,y+6,126,126);
    const [label,question]=takeaway[k];
    text(label,234,y+61,35,'#9c4025');
    text(question,330,y+62,40);
    text(ledger.get(k).clues.map(d=>d.name).join('　·　'),235,y+113,30,'#53625c');
  });
  text('宏國地政 × 易丞地政　｜　不動產安心城',540,1452,40,paper,'center');
  text('homegoestate.github.io/anxin-city/detective/#letters',540,1505,29,gold,'center');
  return canvas.toDataURL('image/png');
}
