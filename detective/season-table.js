// Local to layTable. The host supplies the table offset, steam and serving animation.
const porcelain=0xffedca, jade=0x237449, pea=0x81b737, chili=0xe43224;
const seasons={
  spring:{rim:0x327c62,trim:0xea7896,sides:['春筍炒青蔬','三色蛋']},
  summer:{rim:0x11678c,trim:0x75d6cd,sides:['涼拌小黃瓜','香煎魚']},
  autumn:{rim:0x95411f,trim:0xf0a327,sides:['南瓜菇蔬','滷豆干']},
  winter:{rim:0x37497b,trim:0xd34636,sides:['白菜香菇','紅燒肉']}
};

// An inverted taper gives the stoneware a small foot and a wide, flared lip.
function ware(k,g,color,y,rx,h,rz=rx){
  k.taper(g,color,0,y,0,rx,h,rz).rotation.z=Math.PI;
}
function dish(k,p,x,z,angle,palette){
  const g=k.group(p,x,0,z);
  g.rotation.y=angle;
  ware(k,g,palette.rim,.816,.345,.054,.263);
  ware(k,g,porcelain,.843,.308,.014,.23);
  for(const end of [-1,1]){
    k.rock(g,palette.trim,end*.314,.847,0,.021,.009,.051);
  }
  return g;
}
function leaf(k,g,x,y,z,turn,length,color){
  const m=k.rock(g,color,x,y,z,length,.035,length*.52,true);
  m.rotation.y=turn;
  return m;
}
function garnish(k,g,y){
  k.box(g,jade,-.014,y,0,.26,.019,.036).rotation.y=-.37;
  k.box(g,pea,.017,y+.015,.007,.21,.017,.031).rotation.y=.36;
  k.box(g,chili,.054,y+.027,-.011,.089,.019,.036).rotation.y=-.68;
}

function pot(k,p,palette){
  const g=k.group(p);
  ware(k,g,0x512925,.861,.34,.144);
  k.post(g,palette.rim,0,.916,0,.356,.05);
  k.post(g,0xe2a647,0,.94,0,.324,.014);
  k.post(g,0xb85315,0,.947,0,.304,.01);
  for(const s of [-1,1]){
    k.box(g,0x542927,s*.382,.91,0,.13,.052,.118);
    k.box(g,0xc58236,s*.418,.933,0,.043,.028,.12);
  }
  // Leave the centre of the broth clear for the ladle.
  for(const [x,z,a] of [[-.17,.07,.32],[.06,-.18,-.35],[.15,.104,.67]]){
    k.box(g,0xffdc82,x,.963,z,.122,.058,.093).rotation.y=a;
    k.rock(g,0xf16b20,x-.053,.96,z-.074,.052,.04,.046,true);
  }
  leaf(k,g,-.15,.967,-.111,-.74,.092,jade);
  leaf(k,g,.193,.968,-.066,.37,.079,pea);
  leaf(k,g,-.016,.964,.173,.03,.095,jade);
}

function mushroom(k,g,x,z){
  k.rock(g,0x753721,x,.981,z,.098,.065,.089,true);
  for(const a of [-.8,.8])k.box(g,0xffcd86,x,1.039,z,.119,.015,.022).rotation.y=a;
}
function vegetables(k,g,season){
  if(season==='summer'){
    // Thick alternating slices show both the peel and the pale, cut surface.
    for(let i=0;i<6;i++){
      const h=k.group(g,(i%3-1)*.137,.899,i<3?-.073:.066);
      h.rotation.z=-.29;
      k.post(h,0x17633d,0,0,0,.09,.082);
      k.post(h,0xb6dd54,0,.042,0,.067,.009);
    }
    garnish(k,g,.982);
    return;
  }
  for(let i=-1;i<=1;i++){
    const h=k.group(g,i*.126,0,Math.abs(i)*.034);
    h.rotation.y=-i*.44;
    if(season==='autumn'){
      k.box(h,0x324e2b,0,.902,.07,.119,.087,.142);
      k.box(h,0xf8850c,0,.93,.043,.116,.119,.148).rotation.x=.24;
    }else{
      const cabbage=season==='winter';
      leaf(k,h,0,.899,-.071,1.57,.145,cabbage?0xb7cb51:jade);
      leaf(k,h,0,.919,.043,1.57,.135,cabbage?0xffecb0:pea);
      if(!cabbage){
        const shoot=k.peak(h,0xffd573,0,.965,.04,.066,.226,.068);
        shoot.rotation.x=-1.12;
        k.box(h,chili,.039,.982,.102,.069,.026,.034).rotation.y=.55;
      }
    }
  }
  if(season!=='spring'){
    mushroom(k,g,-.092,-.049);
    mushroom(k,g,.098,-.056);
  }
}

function panFish(k,g){
  for(const s of [-1,1]){
    leaf(k,g,.193,.905,s*.046,-s*.58,.107,0xb44624);
  }
  k.oval(g,0xd37b24,-.035,.929,0,.229,.082,.127);
  k.rock(g,0xf5ae43,-.162,.944,0,.099,.079,.116,true);
  k.rock(g,0x372322,-.189,1.012,.032,.026,.016,.026,true);
  for(let i=-1;i<=1;i++){
    k.box(g,0x88311c,i*.068+.005,1.001,0,.022,.016,.138).rotation.y=-.42;
  }
  leaf(k,g,.107,.91,.111,.27,.094,pea);
}
function mainCourse(k,g,season){
  if(season==='summer'){panFish(k,g);return}
  const egg=season==='spring',pork=season==='winter';
  for(const s of [-1,1])leaf(k,g,s*.122,.879,-.064,-s*.63,.15,jade);
  for(let i=-1;i<=1;i++){
    const piece=k.group(g,i*.135,0,Math.abs(i)*.046-.027);
    piece.rotation.y=i*.28;
    k.box(piece,egg?0xef9911:pork?0x832e23:0xa75a24,0,.917,0,.124,.126,.218);
    k.box(piece,egg?0xffcc34:pork?0xffb17b:0xe49845,0,.963,0,.126,.035,.22);
    if(egg){
      k.box(piece,porcelain,0,.98,-.037,.087,.012,.077);
      k.box(piece,0x42312b,0,.982,.056,.071,.014,.066);
    }else if(pork){
      k.box(piece,0xad3821,0,.998,0,.126,.041,.218);
    }
  }
  if(!egg)garnish(k,g,pork?1.027:.989);
}

// Finish the ice at its summit, or float the same topping on the hot syrup.
function topping(k,g,ice,choice){
  const y=ice?1.238:1.064;
  if(choice==='osmanthus'){
    for(const [x,z] of [[-.102,.018],[.015,-.055],[.089,.05]]){
      const h=k.group(g,x,y,z);
      h.rotation.x=ice?.38:.16;
      h.rotation.y=x*6;
      for(const s of [-1,1]){
        k.rock(h,0xffca08,s*.035,0,0,.037,.026,.028,true);
        k.rock(h,0xffaf00,0,0,s*.035,.028,.026,.037,true);
      }
      k.rock(h,0xc24b04,0,.022,0,.024,.016,.024);
    }
  }else if(choice==='pearls'){
    for(const [x,z,c] of [[-.085,.024,0xff4f86],[.079,.039,0xffefad],[.008,-.077,0x51ca92]]){
      k.rock(g,c,x,y+.023,z,.078,.078,.078,true);
      k.rock(g,0xfff5e2,x-.022,y+.081,z+.029,.021,.013,.02);
    }
  }else if(choice==='syrup'){
    const drizzle=[[-.143,-.083],[.124,-.087],[-.109,.023],[.131,.024],[-.097,.126],[.122,.13]];
    const points=drizzle.map(([x,z])=>[x,y+(ice?.013-z*.44:0),z]);
    for(let i=1;i<points.length;i++){
      k.rod(g,0x45170f,points[i-1],points[i],.023);
    }
  }else if(choice==='mint'){
    // The outward tilt makes a raised sprig visible even against white ice.
    for(const s of [-1,1]){
      const h=k.group(g,s*.078,y+.023,.008);
      h.rotation.y=.49*s;
      h.rotation.z=.42*s;
      leaf(k,h,0,0,0,0,.123,s<0?jade:0x52ac25);
      k.box(h,0xb5db58,0,.032,0,.166,.01,.015);
    }
  }else if(ice){
    leaf(k,g,-.028,1.244,-.07,-.39,.083,jade).rotation.z=-.47;
    leaf(k,g,.051,1.245,-.062,.24,.069,pea).rotation.z=.58;
  }else{
    k.box(g,0xffbd46,.008,1.068,.011,.16,.014,.019).rotation.y=.53;
  }
}

function dessert(k,p,ice,colors,choice){
  const g=k.group(p,-.582,0,.382);
  const glaze=ice?0x1979a4:0xa92728;
  k.post(g,glaze,0,.817,0,.168,.056);
  ware(k,g,glaze,.895,.309,.136);
  k.post(g,ice?0x97e8ef:0xe5a139,0,.958,0,.315,.029);
  k.post(g,ice?0xf7ffff:0x742616,0,.973,0,.277,.012);
  if(ice){
    k.rock(g,0xb6e7fb,0,1.011,0,.263,.179,.261,true);
    k.rock(g,0xffffff,0,1.103,0,.192,.14,.19,true);
    for(const s of [-1,1]){
      // Fruit cubes and pearls cascade down opposite sides of the shaved ice.
      for(const [x,y,z] of [[.185,1.047,.056],[.091,1.063,.183],[.111,1.146,.073],[.076,1.202,-.036]]){
        if(s<0)k.box(g,colors[0],-x,y,z,.112,.098,.108).rotation.y=x*4;
        else k.rock(g,colors[1],x,y,z,.069,.065,.069,true);
      }
      k.rock(g,0xf5ffff,s*.204,1.021,-.094,.069,.071,.076);
    }
  }else{
    for(const s of [-1,1]){
      const c=colors[s<0?0:1];
      for(const [x,z] of [[.094,-.126],[.172,.006],[.091,.132]]){
        k.rock(g,c,s*x,.995,z,.081,.074,.08,true);
      }
    }
    for(const z of [-.052,.059])k.rock(g,porcelain,0,1.005,z,.058,.055,.057,true);
  }
  topping(k,g,ice,choice);
}

function fruitCakes(k,g,colors){
  for(const s of [-1,1]){
    const x=s*.129;
    leaf(k,g,x,.87,-.045,-s*.83,.153,jade);
    k.post(g,0xb65720,x,.911,.021,.115,.082);
    k.post(g,0xffbd4a,x,.955,.021,.122,.037);
    k.rock(g,porcelain,x,.983,.021,.103,.055,.104,true);
    k.rock(g,colors[s<0?0:1],x,1.026,.028,.088,.066,.082,true);
    leaf(k,g,x+s*.048,1.078,-.025,.55*s,.061,pea);
  }
}

// The caller bakes this group once per order. No textures or additional materials survive.
export function seasonalSupper(k,p,menu){
  const {season,style,ingredients}=menu;
  const palette=seasons[season];
  const first=ingredients[0], second=ingredients[1]||first;
  const colors=[first.color,second.color];
  const name=ingredients.map(item=>item.name).join('、');
  pot(k,p,palette);
  vegetables(k,dish(k,p,-.582,-.382,.84,palette),season);
  mainCourse(k,dish(k,p,.582,-.382,-.84,palette),season);
  dessert(k,p,style==='ice',colors,menu.garnish);
  fruitCakes(k,dish(k,p,.582,.382,.84,palette),colors);
  return [...palette.sides,'暖心湯',name+(style==='ice'?'刨冰':'暖甜湯'),name+'果點'];
}
