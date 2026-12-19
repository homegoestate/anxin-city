// Four Seasons, Tainan. Both halves share a world origin at the dining room.
// The caller bakes each half separately so the facade can lift off in one go.
const beam=0x613e32, walnut=0x815038, cedar=0xab6842, pine=0xc58a5b, brass=0xf3b955;
const lime=0xf2d7a6, milk=0xffefcd, jade=0x34766c, darkJade=0x295453, red=0xc54532;
const sides=[-1,1], clay=[0xbf6248,0xca7051,0xb55a43,0xd27a57,0xc3674b];
const foliage=[0x3a7957,0x63924f,0x88aa56,0x4e8961,0x91ac57];

// A stroke in the local XY plane. Used like a brush on the map and envelopes.
function stroke(k,p,c,x,y,u,v,z,w=.021){
  k.box(p,c,(x+u)/2,(y+v)/2,z,Math.hypot(u-x,v-y)+.008,w,.009).rotation.z=Math.atan2(v-y,u-x);
}
function frame(k,p,c,x,y,z,w,h,b,d){
  for(const s of sides){
    k.box(p,c,x,y+s*(h-b)/2,z,w,b,d);
    k.box(p,c,x+s*(w-b)/2,y,z,b,h-2*b,d);
  }
}
function bricks(k,p,x,z,width,rows,base=0){
  const n=Math.ceil(width/.435),w=width/n;
  k.box(p,0xe2ad86,x,base+rows*.098,z-.025,width,rows*.196,.05);
  for(let j=0;j<rows;j++){
    const offset=j%2*.5;
    for(let i=0;i<n+offset;i++){
      const l=Math.max(0,i-offset),r=Math.min(n,i+1-offset);
      k.box(p,clay[(i*3+j+i*j)%clay.length],x+((r+l)-n)*w/2,base+.098+j*.196,z+.009,
        (r-l)*w-.013,.181,.032);
    }
  }
}
function plant(k,p,x,y,z,size,pot,blossom){
  const q=k.group(p,x,y,z);
  q.scale.setScalar(size);
  k.post(q,0x644834,0,.034,0,.206,.065);
  k.taper(q,pot,0,.245,0,.254,.39,.254).rotation.z=Math.PI;
  k.post(q,milk,0,.35,0,.248,.032);
  k.post(q,pot,0,.438,0,.273,.083);
  k.post(q,0x654639,0,.483,0,.227,.012);
  for(let j=0;j<13;j++){
    const angle=j*2.4, h=.72+(j%5)*.09, span=.12+(j%3)*.07;
    const a=k.group(q,0,0,0);
    a.rotation.y=angle;
    k.rock(a,foliage[j%5],span,h,0,.102,(h-.46)*.95,.117).rotation.z=-(.28+span*1.1);
    if(blossom && j%4===0){
      k.rod(a,foliage[0],[0,.48,0],[span,h+.14,0],.014);
      for(let n=0;n<5;n++){
        const t=n*Math.PI*.4;
        k.rock(a,blossom,span+Math.sin(t)*.06,h+.14+Math.cos(t)*.06,.025,.06,.061,.055);
      }
      k.rock(a,brass,span,h+.14,.071,.052,.052,.05);
    }
  }
}

function paving(k,p){
  // Fine-set stone, with a double border of glazed floral encaustic tiles.
  k.box(p,0xa78a70,0,-.112,-.15,11,.18,6.7);
  const base=[0xe8cea5,0xedd6ae,0xefd8b4,0xe7cda8,0xf1dab5];
  const dx=11/18,dz=6.7/11;
  for(let j=0;j<11;j++)for(let i=0;i<18;i++){
    const x=(i-8.5)*dx,z=(j-5)*dz-.15;
    const border=(i===1||i===16)?j>0&&j<10:(j===1||j===9)&&i>1&&i<16;
    k.box(p,border?0xd5caa3:base[(i*3+j*j+i*j)%5],x,-.012,z,dx-.012,.024,dz-.012);
    if(border){
      const tile=k.group(p,x,0,z);
      if((i===1||i===16)&&j>1&&j<9)tile.rotation.y=Math.PI/2;
      for(const s of sides){
        if((i===1||i===16)&&(j===1||j===9)){
          k.box(tile,jade,(i===1?-1:1)*.273,.002,0,.039,.004,dx);
          k.box(tile,jade,0,.002,(j===1?-1:1)*.273,dx,.004,.039);
          break;
        }
        k.box(tile,jade,0,.002,s*.273,dx,.004,.039);
      }
      for(const a of sides)for(const b of sides){
        k.box(tile,(i+j)%2?0x568c7d:0xca7851,a*.094,.004,b*.094,.135,.005,.135).rotation.y=Math.PI/4;
      }
      k.box(tile,milk,0,.007,0,.114,.005,.114).rotation.y=Math.PI/4;
      k.box(tile,0xdb9d4f,0,.01,0,.061,.005,.061);
    }else if(i>1&&i<16&&j>1&&j<9){
      k.box(p,0xc5aa81,x+dx/2,.003,z+dz/2,.058,.006,.058).rotation.y=Math.PI/4;
    }
  }

  // The short arcade gives way to a staggered, grey-green lane.
  k.box(p,0x887e70,0,-.125,5.6,20,.17,4.8);
  const stone=[0xb5b3a0,0xbab7a5,0xc3beab,0xb4ad9d,0xb9b6a7];
  for(let j=0;j<8;j++)for(let i=0;i<20+j%2;i++){
    const l=Math.max(-10,i-10-j%2*.5),r=Math.min(10,i-9-j%2*.5);
    k.box(p,j<3?base[(i+j*2)%5]:stone[(i*2+j+i*j)%5],(l+r)/2,-.023,3.5+j*.6,r-l-.018,.044,.587);
  }
  for(let i=0;i<25;i++)k.box(p,0x8f9384,(i-12)*.8,.003,5,.789,.016,.155);
  for(const s of sides){
    k.box(p,darkJade,s*3.68,.002,3.86,4.74,.008,.105);
    k.box(p,0xb76440,s*3.68,.002,3.97,4.74,.008,.042);
  }
}

function blueWindow(k,p){
  const q=k.group(p,-3.55,1.85,-3.465);
  const blue=0x36688a, sky=0x99d9de, trim=0x5292af;
  k.box(q,blue,0,0,0,2.39,1.93,.10);
  k.box(q,sky,0,0,.06,2.18,1.74,.045);
  // A few layers of sky, clouds and the top of a tree, behind the muntins.
  k.box(q,0xc1e4cf,0,-.42,.087,2.17,.84,.014);
  for(const [x,y,w,h] of [[-.56,.43,.27,.084],[-.42,.5,.137,.113],[.64,.24,.34,.06]]){
    k.rock(q,0xfff6df,x,y,.103,w,h,.018,true);
  }
  k.oval(q,0xffdf8c,.68,.51,.102,.167,.167,.02);
  for(const [i,x] of [-.89,-.64,-.24,.23,.44,.89].entries()){
    k.rock(q,foliage[2+i%3],x,-.56+(i%3)*.095,.121,.39,.3+i%2*.17,.025,true);
  }
  frame(k,q,blue,0,0,.142,2.38,1.93,.115,.094);
  frame(k,q,trim,0,0,.173,2.18,1.75,.046,.061);
  for(const x of [-.52,0,.52])k.box(q,blue,x,0,.155,x===0?.094:.047,1.67,.071);
  for(const y of [-.28,.29])k.box(q,blue,0,y,.157,2.1,.044,.076);
  k.box(q,brass,0,-.139,.212,.16,.044,.057);
  for(const s of sides){
    const shutter=k.group(q,s*1.16,0,.083);
    shutter.rotation.y=-s*.27;
    k.box(shutter,blue,s*.196,0,0,.39,1.84,.076);
    for(let j=0;j<10;j++)k.box(shutter,trim,s*.196,.735-j*.165,.048,.313,.119,.051).rotation.x=.26;
  }
  k.box(q,blue,0,-.97,.14,2.58,.143,.353);
  k.box(q,trim,0,-.908,.142,2.63,.053,.374);
  k.box(q,blue,0,1.007,.082,2.65,.102,.237);
  k.box(q,milk,-.836,.652,.217,.316,.269,.028);
  k.letters(q,'B',-.836,.652,.238,.543,.261,'#225476');
  k.rock(q,0x6093a2,.69,-.867,.218,.192,.013,.086,true);
  for(const [x,h] of [[.637,.091],[.732,.058]]){
    k.oval(q,0x5c92ac,x,-.94,.32,.027,h,.02);
  }
  plant(k,q,-.71,-.878,.214,.45,red,0xffc54a);
}

function pigeonholes(k,p){
  const q=k.group(p,0,0,-3.278);
  // A short apothecary chest with a shallow open sorting rack on top.
  for(const s of sides)for(const t of sides)k.box(q,beam,s*1.054,.135,t*.174,.159,.27,.16);
  k.box(q,beam,0,.724,0,2.33,1.14,.448);
  k.box(q,walnut,0,.209,.009,2.43,.122,.489);
  for(let i=-1;i<=1;i++)for(let j=0;j<3;j++){
    const x=i*.725,y=.43+.319*j;
    k.box(q,(i+j)%2?cedar:0xa65f40,x,y,.246,.688,.288,.081);
    k.box(q,walnut,x,y,.294,.278,.117,.02);
    k.box(q,brass,x,y,.307,.224,.088,.015);
    k.box(q,milk,x,y+.012,.319,.148,.044,.012);
    k.box(q,beam,x,y-.047,.331,.139,.032,.055);
  }
  k.box(q,cedar,0,1.286,.012,2.49,.13,.543);
  k.box(q,pine,0,1.354,.017,2.52,.038,.562);
  k.box(q,beam,0,1.914,-.142,2.29,1.11,.134);
  for(const s of sides){
    k.box(q,walnut,s*1.108,1.89,.032,.092,1.13,.375);
    k.box(q,pine,s*1.108,1.89,.221,.066,1.096,.018);
  }
  for(const y of [1.53,2.097,2.438]){
    k.box(q,cedar,0,y,.035,2.302,.083,.408);
    k.box(q,pine,0,y+.026,.247,2.315,.026,.032);
  }
  for(const x of [-.362,.362])k.box(q,walnut,x,1.982,.022,.054,.873,.347);
  for(let i=-1;i<=1;i++){
    const x=i*.716;
    for(let j=0;j<3;j++){
      k.box(q,[0xaf8a5d,milk,jade][j],x+(j-1)*.028,2.165+.058*j,.069,.46+j*.036,.052,.227);
    }
    const e=k.group(q,x,1.826,.126);
    e.rotation.z=i*.065;
    k.box(e,[0xffe3aa,0xfff1cb,0xf9d2ae][i+1],0,0,0,.577,.399,.045);
    for(const s of sides){
      stroke(k,e,0xad7251,s*.281,.191,0,-.036,.032,.022);
      stroke(k,e,0xc99464,s*.277,-.19,s*.079,.015,.033,.013);
    }
    k.post(e,[0x417e74,red,0x4e7892][i+1],0,-.03,.047,.069,.029).rotation.x=Math.PI/2;
    k.box(e,brass,0,-.032,.067,.047,.047,.014).rotation.z=.785;
    k.box(q,cedar,x,1.593,.201,.668,.079,.068);
  }
  k.box(q,walnut,0,2.49,.012,2.492,.113,.49);
  k.box(q,pine,0,2.55,.018,2.53,.043,.504);
  // The clock is tucked under the tie beam, above the three letters.
  const c=k.group(q,0,2.891,-.05);
  for(const [r,z,col] of [[.317,0,beam],[.274,.041,brass],[.244,.063,milk]]){
    k.post(c,col,0,0,z,r,.052).rotation.x=Math.PI/2;
  }
  for(let j=0;j<12;j++){
    const a=j*Math.PI/6;
    k.box(c,walnut,-.202*Math.sin(a),.202*Math.cos(a),.094,.017,j%3===0?.057:.027,.011).rotation.z=a;
  }
  stroke(k,c,beam,0,0,-.096,.073,.102,.031);
  stroke(k,c,beam,0,0,.128,.09,.106,.021);
}

function yardSketch(k,p){
  const q=k.group(p,3.55,1.848,-3.412);
  k.box(q,beam,0,0,0,2.56,1.946,.14);
  frame(k,q,pine,0,0,.083,2.513,1.899,.071,.056);
  k.box(q,0xfcecbe,0,0,.079,2.33,1.723,.04);
  frame(k,q,0xdca96f,0,0,.104,2.184,1.588,.017,.009);
  // Wall, red tile roof and courtyard. Deliberately leave the sketch unnumbered.
  for(const [x,y,u,v] of [[-.94,.49,.94,.49],[.94,.49,.94,-.53],[.94,-.53,.274,-.53],
    [-.254,-.53,-.94,-.53],[-.94,-.53,-.94,.49]]){
    stroke(k,q,0x947958,x,y,u,v,.116,.033);
  }
  k.box(q,0xe9bc7b,-.383,-.04,.123,.709,.484,.019);
  frame(k,q,walnut,-.383,-.04,.141,.716,.493,.028,.012);
  for(let j=0;j<6;j++)k.box(q,j%2?0xc2533c:0xd36a49,-.382,.159+j*.044,.153,.881-j*.065,.052,.022);
  stroke(k,q,walnut,-.84,.13,-.655,.424,.172,.03);
  stroke(k,q,walnut,.079,.13,-.113,.424,.172,.03);
  stroke(k,q,walnut,-.685,.415,-.083,.415,.173,.025);
  k.box(q,walnut,-.30,-.12,.16,.151,.304,.018);
  k.box(q,0x6a9ea0,-.571,-.069,.16,.139,.143,.02);
  stroke(k,q,milk,-.642,-.068,-.504,-.068,.176);
  stroke(k,q,milk,-.57,-.141,-.57,.005,.176);
  for(const s of sides)stroke(k,q,walnut,.511,-.274,.511+s*.095,.13,.126,.038);
  for(const [x,y,r,col] of [[.368,.115,.18,0x719962],[.661,.13,.173,0x73964e],[.531,.258,.181,0x9bb266]]){
    k.rock(q,col,x,y,.14,r,r*.933,.018,true);
  }
  for(const [x,y] of [[.409,.156],[.615,.084],[.538,.309],[.316,.054]])k.rock(q,0xf7af3f,x,y,.172,.036,.049,.018);
  for(const y of [-.187,-.242])stroke(k,q,cedar,.602,y,.842,y,.153,.033);
  for(const x of [.633,.806])stroke(k,q,walnut,x,-.24,x,-.317,.152,.023);
  for(const [x,y] of [[-.246,-.355],[-.13,-.41],[-.036,-.489],[.025,-.616]])k.rock(q,0xc1a274,x,y,.138,.055,.033,.018);
  for(const x of [-.264,.264])k.box(q,red,x,-.529,.152,.072,.137,.02);
  k.letters(q,'院子',-.788,.653,.129,.506,.253,'#71503b');
  for(const s of sides)for(const t of sides)k.post(q,brass,s*1.20,t*.887,.117,.037,.034).rotation.x=Math.PI/2;
}

function sconce(k,p,x){
  const q=k.group(p,x,2.633,-3.143);
  k.box(q,beam,0,.401,-.079,.086,.097,.438);
  k.post(q,beam,0,.268,.068,.019,.273);
  k.taper(q,jade,0,.046,.068,.27,.169,.27);
  k.post(q,darkJade,0,-.031,.068,.278,.039);
  k.oval(q,0xffcb68,0,-.142,.068,.183,.207,.183);
  k.oval(q,0xffedac,0,-.184,.103,.164,.174,.162);
}

export function buildInn(k,p){
  paving(k,p);
  k.box(p,lime,0,1.799,-3.6,11,3.598,.225);
  bricks(k,p,0,-3.446,10.87,4);
  for(const [y,h,d,c] of [[.084,.168,.176,beam],[.817,.101,.138,walnut],[.881,.035,.159,pine],
    [3.308,.122,.172,cedar],[3.48,.224,.215,beam],[3.604,.062,.253,pine]]){
    k.box(p,c,0,y,-3.398,11.1,h,d);
  }
  for(const s of sides){
    for(const xx of [1.762,5.365]){
      const x=s*xx;
      k.box(p,walnut,x,1.733,-3.376,.192,3.456,.206);
      k.box(p,cedar,x-.024,1.773,-3.267,.078,3.128,.018);
      k.box(p,beam,x,.172,-3.36,.246,.344,.256);
      k.box(p,pine,x,.328,-3.36,.259,.052,.267);
      for(let j=0;j<3;j++)k.box(p,j===1?pine:walnut,x,3.105+j*.069,-3.311,.31+.136*j,.065,.28);
    }
    sconce(k,p,s*1.762);
    const wall=k.group(p,s*5.454,0,0);
    wall.rotation.y=-s*Math.PI/2;
    k.box(wall,lime,-s*.175,.377,0,6.55,.75,.158);
    bricks(k,wall,-s*.175,.117,6.55,4);
    k.box(wall,beam,-s*.175,.083,.141,6.55,.155,.094);
    k.box(wall,cedar,-s*.175,.818,.042,6.55,.097,.282);
    for(const z of [-2.925,-.115,2.84]){
      k.box(p,walnut,s*5.393,.45,z,.322,.9,.193);
      k.box(p,pine,s*5.393,.915,z,.348,.047,.236);
    }
    plant(k,p,s*5.112,.005,-2.545,.713,s<0?jade:0xb34d36,s>0?0xffbf4e:null);
    plant(k,p,s*5.119,.005,2.419,.692,s<0?0xad4e37:jade,s<0?0xffcd5d:null);
  }
  blueWindow(k,p);
  pigeonholes(k,p);
  yardSketch(k,p);
}

function lantern(k,p,x,size){
  const q=k.group(p,x,3.516,4.033);
  q.scale.setScalar(size);
  k.post(q,beam,0,-.153,0,.018,.306);
  k.oval(q,red,0,-.674,0,.307,.426,.307);
  k.oval(q,0xed6031,0,-.674,.016,.28,.405,.3);
  for(let j=-2;j<=2;j++){
    const r=.306*Math.sqrt(1-(j*.132/.426)**2);
    k.post(q,0xd34929,0,-.674+j*.132,.009,r+.003,.015);
  }
  for(const s of sides){
    k.post(q,beam,0,-.674+s*.418,0,.151,.072);
    k.post(q,brass,0,-.674+s*.366,0,.178,.038);
  }
  k.post(q,brass,0,-1.163,0,.04,.128);
  k.taper(q,0xf5a938,0,-1.281,0,.063,.171,.063);
  for(const t of [-.05,0,.05])k.post(q,red,t,-1.341,0,.012,.11);
}

function frontage(k,p,s){
  const q=k.group(p,s*3.41,0,3.20);
  k.box(q,lime,0,1.772,0,4.22,3.546,.184);
  bricks(k,q,0,.127,4.203,4);
  k.box(q,beam,0,.086,.166,4.22,.172,.175);
  k.box(q,walnut,0,.783,.193,4.22,.123,.188);
  k.box(q,pine,0,.854,.196,4.245,.045,.214);
  // The front hall's blue A window is distinct from the rear kitchen's B.
  const sash=s<0?0x3c7080:darkJade, trim=s<0?0x6093a0:jade;
  k.box(q,walnut,0,1.938,.14,3.395,2.205,.131);
  for(const a of sides){
    const bay=k.group(q,a*.783,1.891,.215);
    k.box(bay,sash,0,0,0,1.522,1.901,.082);
    for(let j=0;j<3;j++)for(let i=0;i<3;i++){
      k.box(bay,[0xf6b458,0xffd577,0xffe4a0][j],(i-1)*.442,-.256+j*.443,.049,.397,.414,.031);
    }
    for(const x of [-.215,.215])k.box(bay,trim,x,.185,.072,.036,1.317,.032);
    for(const y of [-.041,.409])k.box(bay,trim,0,y,.074,1.338,.031,.039);
    frame(k,bay,trim,0,.181,.075,1.401,1.407,.061,.062);
    for(let j=0;j<5;j++){
      k.box(bay,trim,(j-2)*.267,-.727,.054,.224,.274,.04);
      k.box(bay,sash,(j-2)*.267,-.727,.082,.142,.143,.031).rotation.z=.785;
    }
    k.box(bay,pine,0,-.521,.081,1.407,.062,.064);
    k.box(bay,brass,-a*.69,-.327,.113,.054,.153,.086);
  }
  for(const x of [-1.646,0,1.646])k.box(q,walnut,x,1.923,.306,.121,2.154,.131);
  k.box(q,cedar,0,.951,.281,3.627,.144,.396);
  k.box(q,pine,0,1.032,.289,3.655,.041,.413);
  k.box(q,beam,0,2.948,.29,3.585,.154,.252);
  // A five-panel indigo valance with a pale hem and small diamond stitches.
  for(let i=-2;i<=2;i++){
    const x=i*.625,h=.351+(i%2===0?.046:0);
    k.box(q,i%2===0?jade:0x326b63,x,2.90-h/2,.409,.601,h,.049);
    k.box(q,0xf1d392,x,2.944-h,.435,.602,.026,.012);
    k.box(q,0xe6ce93,x,2.766,.437,.11,.11,.014).rotation.z=.785;
    k.box(q,jade,x,2.766,.447,.061,.061,.009).rotation.z=.785;
  }
  k.box(q,pine,0,2.938,.41,3.388,.079,.098);
  if(s<0){
    k.box(q,milk,-1.12,2.311,.324,.31,.257,.028);
    k.letters(q,'A',-1.12,2.311,.344,.543,.26,'#225476');
  }
  for(const x of [1.35,5.338]){
    const col=k.group(p,s*x,0,3.411);
    k.box(col,beam,0,1.767,0,.292,3.533,.336);
    k.box(col,walnut,0,1.744,.153,.223,3.235,.109);
    k.box(col,0x6c6958,0,.164,0,.296,.33,.379);
    k.box(col,pine,0,.35,0,.294,.061,.371);
    for(let j=0;j<3;j++){
      k.box(col,[cedar,pine,beam][j],0,3.133+.085*j,.124,.328+j*.131,.084,.456+j*.12);
    }
    k.box(col,walnut,0,3.414,.314,.222,.154,.895);
  }
  const strip=k.group(p,s*1.357,1.544,3.636);
  k.box(strip,red,0,0,0,.299,1.916,.036);
  frame(k,strip,0xef9952,0,0,.022,.262,1.871,.012,.008);
  const verse=s<0?'四季平安':'迎春接福';
  for(let i=0;i<4;i++)k.letters(strip,verse[i],0,.608-i*.404,.036,.553,.282,'#ffdf86');
  lantern(k,p,s*2.067,1.076);
  lantern(k,p,s*4.847,.846);
}

function roof(k,p){
  // Clay roll tiles over slightly concave slopes. The end caps rise at both
  // verges, and the ridge is finished with a course of pale lime mortar.
  const width=11.88, count=46, tile=width/count, centre=-.04, run=4.29;
  const ridge=5.022, eaves=3.69, fall=ridge-eaves;
  for(const s of sides){
    const end=centre+s*run;
    k.box(p,beam,0,eaves-.126,end-s*.089,width-.052,.208,.272);
    k.box(p,cedar,0,eaves-.104,end+s*.04,width,.091,.067);
    for(let i=0;i<count;i++){
      const x=(i+.5-count/2)*tile,t=Math.pow(Math.abs(2*x/width),6);
      const c=[0xc5593f,0xb74931,0xc35537,0xd26543,0xb94c32][(i*3+i%3)%5];
      const y1=ridge+.14*t, y2=eaves+fall*.372+.17*t, y3=eaves+.217*t;
      const points=[[y1,centre],[y2,centre+s*run*.51],[y3,end]];
      for(let j=0;j<2;j++){
        const [a,b]=points[j],[u,v]=points[j+1],length=Math.hypot(a-u,b-v);
        const slab=k.box(p,c,x,(a+u)/2,(b+v)/2,tile+.007,.143,length+.044);
        slab.rotation.x=Math.atan((a-u)/(v-b));
        k.rod(p,i%3?0xd86743:0xe07a50,[x,a+.09,b],[x,u+.09,v],.072);
        for(let n=1;n<5;n++){
          const f=n/5;
          k.box(p,0xa74534,x,a+(u-a)*f+.071,b+(v-b)*f,tile,.023,.018).rotation.x=slab.rotation.x;
        }
      }
      k.post(p,0x9c3c2b,x,y3+.079,end+s*.027,.088,.081).rotation.x=Math.PI/2;
      k.post(p,0xe47b4e,x,y3+.079,end+s*.074,.049,.022).rotation.x=Math.PI/2;
      k.box(p,beam,x,y3-.094,end-s*.091,tile+.004,.133,.145);
      if(s===1&&i%2===0)k.box(p,pine,x,y3-.201,end-.267,.114,.147,.525).rotation.x=.14;
    }
  }
  for(const s of sides){
    // The upper gables and lateral walls disappear with the roof.
    k.box(p,lime,s*5.456,2.21,-.157,.164,2.754,6.723);
    for(let i=0;i<28;i++){
      const z=-3.50+(i+.5)*.246,r=Math.abs(z-centre)/run;
      const h=1.49*(1-1.19*r+.19*r*r);
      k.box(p,0xe4b67f,s*5.456,3.551+h/2,z,.164,h,.248);
    }
    for(const z of [-3.36,-.115,3.065])k.box(p,walnut,s*5.491,2.205,z,.227,2.803,.192);
    k.box(p,beam,s*5.505,3.53,-.161,.22,.149,6.759);
    k.box(p,walnut,s*5.504,2.031,-1.637,.206,1.712,2.131);
    for(let j=0;j<8;j++)k.box(p,jade,s*5.615,1.349+j*.192,-1.637,.071,.151,1.904);
    k.box(p,beam,s*5.49,.822,-.166,.214,.128,6.721);
  }
  for(let j=-13;j<=13;j++){
    const x=j*.448,y=ridge+.137*Math.pow(Math.abs(j/13),6);
    k.box(p,0xeec89b,x,y+.146,centre,.454,.196,.26);
    k.rod(p,0x973e2a,[x-.234,y+.262,centre],[x+.234,y+.262,centre],.147);
  }
}

function plaque(k,p){
  const q=k.group(p,0,3.066,4.194);
  for(const s of sides)k.box(q,beam,s*1.18,.414,0,.092,.358,.099);
  k.box(q,beam,0,0,0,3.341,.961,.177);
  frame(k,q,cedar,0,0,.096,3.271,.925,.063,.051);
  k.box(q,darkJade,0,0,.099,3.115,.763,.042);
  frame(k,q,brass,0,0,.123,3.064,.709,.019,.021);
  for(const s of sides)for(const t of sides){
    k.box(q,brass,s*1.398,t*.224,.144,.135,.031,.021);
    k.box(q,brass,s*1.342,t*.272,.146,.028,.125,.02);
  }
  for(let i=0;i<4;i++)k.letters(q,'四季食堂'[i],(i-1.5)*.627,0,.162,1.315,.645,'#ffdf93');
}

function cycle(k,p){
  const q=k.group(p,4.101,.006,4.304);
  q.rotation.y=-.155;
  q.rotation.x=.083;
  for(const x of [-.617,.617]){
    k.hoop(q,0x3e4039,x,.378,0,.355,.355,.357);
    k.hoop(q,0xe5ce98,x,.378,0,.321,.321,.258);
    for(let n=0;n<6;n++){
      const a=Math.PI*n/6;
      stroke(k,q,0x907f68,x-.314*Math.cos(a),.378-.314*Math.sin(a),
        x+.314*Math.cos(a),.378+.314*Math.sin(a),.005,.012);
    }
    k.post(q,beam,x,.378,.013,.052,.069).rotation.x=Math.PI/2;
  }
  for(const [x,y,u,v] of [[-.617,.378,-.34,1.133],[-.46,.795,.099,.356],[-.466,.762,.229,.709],
    [.099,.356,.617,.378],[.617,.378,.223,.813],[.1,.356,.267,.942]]){
    k.rod(q,jade,[x,y,.041],[u,v,.041],.032);
  }
  k.oval(q,walnut,.268,.958,.031,.163,.054,.091);
  k.hoop(q,walnut,.099,.356,.08,.123,.123,.126);
  k.rod(q,beam,[.099,.356,.088],[.059,.219,.088],.014);
  k.box(q,beam,.065,.219,.115,.124,.035,.065);
  k.rod(q,beam,[-.34,1.133,-.197],[-.34,1.133,.229],.022);
  k.box(q,pine,-.694,.924,0,.381,.273,.414);
  for(let n=0;n<3;n++)k.box(q,0xdba467,-.694,.851+n*.073,0,.397,.045,.43);
  k.box(q,walnut,-.694,1.067,0,.415,.047,.448);
  for(let n=0;n<7;n++){
    const x=-.694+Math.sin(n*2)*.12,y=1.083+(n%3)*.045,z=Math.cos(n*2)*.149;
    k.rock(q,foliage[n%4],x,y,z,.073,.164,.081).rotation.z=Math.sin(n)*.603;
    if(n%2===0)k.rock(q,n%4?0xffbd49:0xfe7461,x,y+.129,z,.081,.077,.076,true);
  }
}

function mango(k,p){
  const tree=k.group(p,-5.779,0,4.175);
  k.taper(tree,0xb55b43,0,.274,0,.495,.542,.495).rotation.x=Math.PI;
  k.post(tree,0x944733,0,.502,0,.546,.145);
  k.post(tree,beam,0,.581,0,.468,.043);
  k.rod(tree,walnut,[0,.513,0],[-.174,1.796,-.103],.134);
  k.rod(tree,walnut,[-.122,1.346,-.08],[.398,2.066,.053],.091);
  k.rod(tree,walnut,[-.128,1.411,-.063],[-.68,2.15,-.129],.093);
  const clusters=[[-.65,2.174,-.101,.716],[.424,2.106,.071,.608],[.051,2.516,-.316,.738],
    [-.178,2.589,.209,.693],[-.812,2.609,.119,.612],[-.381,2.941,-.112,.652]];
  clusters.forEach(([x,y,z,r],i)=>{
    k.rock(tree,foliage[i%5],x,y,z,r,r*.813,r*.913,true);
    k.rock(tree,foliage[(i+1)%5],x-.17,y+.178,z+.215,r*.749,r*.615,r*.768,true);
  });
  for(const [x,y,z] of [[-.629,2.051,.489],[.436,1.882,.539],[-.171,2.456,.829],[-.842,2.829,.663],
    [-.964,2.229,.499],[.234,2.815,.613],[.161,2.071,.563]]){
    k.rock(tree,0xf5ac38,x,y,z,.092,.135,.083,true).rotation.z=-.26;
    k.rock(tree,0x41784c,x+.066,y+.109,z+.011,.094,.027,.051).rotation.z=.283;
  }
}

export function buildFront(k,p){
  for(const s of sides)frontage(k,p,s);
  // Lintel only. There is no threshold, curtain, or transparent door hitbox.
  k.box(p,beam,0,3.091,3.214,2.716,.939,.235);
  k.box(p,cedar,0,2.636,3.353,2.735,.11,.13);
  for(let i=-5;i<=5;i++)k.box(p,0xffcf71,i*.208,2.971,3.354,.138,.44,.051);
  k.box(p,walnut,0,3.457,3.375,11.22,.212,.361);
  k.box(p,pine,0,3.377,3.593,11.225,.042,.126);
  roof(k,p);
  plaque(k,p);
  mango(k,p);
  cycle(k,p);
  plant(k,p,-4.981,.008,4.333,1.034,jade,0xffcb5d);
  plant(k,p,-4.469,.007,4.102,.742,0xc36541,null);
  plant(k,p,5.239,.008,3.956,1.159,0xaa573b,0xff8857);
  plant(k,p,5.649,.008,4.308,.734,jade,null);
  plant(k,p,1.924,.007,3.815,.911,0xb75c40,0xffc841);
  // A leaning chalkboard, beyond the clear door jambs.
  const board=k.group(p,-2.249,.021,4.195);
  board.rotation.y=.209;
  board.rotation.x=-.139;
  for(const s of sides)k.box(board,walnut,.412*s,.653,0,.083,1.306,.109);
  k.box(board,darkJade,0,.787,0,.796,1.005,.088);
  frame(k,board,pine,0,.787,.061,.872,1.044,.061,.061);
  for(const s of sides)k.rod(board,walnut,[s*.351,1.257,-.021],[s*.351,.077,-.643],.037);
  for(let i=0;i<3;i++)k.letters(board,'營業中'[i],0,1.042-i*.255,.076,.617,.301,'#fff2cc');
}
