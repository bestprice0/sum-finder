/* Sum Finder lessons: Money, Fractions, Clock, Measurement */
(function(){
'use strict';
const {rnd,pick,shuffle,btn,sfx}=window.LRN;
const INK='#14315e';
const uniq=(a)=>a.filter((v,i)=>a.indexOf(v)===i);
const fr=(k,n)=>`<span class="fr"><b>${k}</b><i></i><b>${n}</b></span>`;
/* choose count distinct wrong numbers near the right answer */
function numOpts(right,fmt,pool,count){
  count=count||4;let w=uniq((pool||[]).filter(v=>v!==right&&v>=0));
  w=shuffle(w).slice(0,count-1);
  let t=0;while(w.length<count-1&&t++<50){const v=Math.max(1,right+rnd(-12,12));if(v!==right&&w.indexOf(v)<0)w.push(v);}
  return shuffle([{h:fmt(right),ok:true}].concat(w.map(v=>({h:fmt(v),ok:false}))));
}

/* ================= MONEY ================= */
const CN={
  penny:{r:39,f:'#c8794c',e:'#8b4a28',w:['ONE','CENT'],v:1,n:'penny',ridge:false,fs:11},
  nickel:{r:43.5,f:'#d5dbe1',e:'#8793a0',w:['FIVE','CENTS'],v:5,n:'nickel',ridge:false,fs:11},
  dime:{r:36.5,f:'#e0e6eb',e:'#8793a0',w:['ONE','DIME'],v:10,n:'dime',ridge:true,fs:11},
  quarter:{r:49,f:'#d0d7de',e:'#8793a0',w:['QUARTER','DOLLAR'],v:25,n:'quarter',ridge:true,fs:10}
};
const cents=v=>v>=100?'$'+(v/100).toFixed(2):v+'¢';
function coinArt(k,c){
  const e=c.e,s=c.r/49,B=`fill="${e}" stroke="none"`;
  let a='';
  if(k==='quarter'){ // eagle, feathered wings raised
    const fe=(ang,L,w)=>`<path d="M0,0 C${w},-${L*0.25} ${w},-${L*0.8} 0,-${L} C-${w},-${L*0.8} -${w},-${L*0.25} 0,0Z" transform="rotate(${ang})" ${B}/>`;
    const wing=`<g transform="translate(7,-4)">`+[[30,30,4.6],[48,33,4.8],[66,33,4.8],[84,31,4.6],[102,27,4.2]].map(f=>fe(f[0],f[1],f[2])).join('')+`<path d="M-2,4 C0,-6 8,-8 14,-4 L6,8Z" ${B}/></g>`;
    a=wing+`<g transform="scale(-1,1)">${wing}</g>`+
      `<path d="M-9,-8 H9 V6 C9,14 4,18 0,22 C-4,18 -9,14 -9,6Z" ${B}/>`+
      `<path d="M-7,-2 H7 M-7,3 H7 M-5,8 H5" stroke="${c.f}" stroke-width="1.5" opacity=".7"/>`+
      `<path d="M-5,-9 C-6,-20 -3,-24 2,-24 C6,-24 8,-21 7,-18 L13,-15 L7,-13 C6,-10 5,-9 5,-9Z" ${B}/>`+
      `<circle cx="1.5" cy="-19" r="1.3" fill="${c.f}"/>`+
      `<path d="M-8,20 L-15,33 L-6,29 L-2,35 L0,30 L2,35 L6,29 L15,33 L8,20Z" ${B}/>`;
    return `<g transform="scale(${s*0.95}) translate(0,-2)">${a}</g>`;
  }
  if(k==='penny'){ // Lincoln profile
    a=`<path d="M-24,34 C-22,24 -14,19 -6,16 L-5,9 C-10,5 -13,-2 -12,-10 C-12,-20 -5,-27 4,-26 C10,-25 13,-20 12,-14 L16,-6 C17,-4 15,-3 13,-3 C14,0 13,2 11,3 C12,5 11,7 10,8 C13,10 12,14 10,17 C8,19 6,19 4,19 L8,24 C12,28 18,31 24,34Z" ${B}/>`+
      `<path d="M-6,16 L2,18 L-1,24 Z M10,19 L2,18 L5,25 Z" fill="${c.f}" opacity=".85"/>`+
      `<path d="M-4,-10 C-8,-18 -4,-24 3,-23 C-2,-20 -2,-14 -4,-10Z" fill="${c.f}" opacity=".45"/>`+
      `<path d="M10,3 C7,6 4,10 4,14 C6,16 9,16 10,17" fill="none" stroke="${c.f}" stroke-width="1.3" opacity=".6"/>`+
      `<circle cx="7" cy="-9" r="1.2" fill="${c.f}"/>`;
    return `<g transform="scale(${s*1.15}) translate(0,-2)">${a}</g>`;
  }
  if(k==='nickel'){ // Monticello house with dome
    a=`<path d="M-8,-12 A8,8 0 0 1 8,-12Z" ${B}/><rect x="-1" y="-24" width="2" height="6" ${B}/>`+
      `<rect x="-9" y="-12" width="18" height="4" ${B}/>`+
      `<path d="M-26,-4 L0,-14 L26,-4Z" ${B}/>`+
      `<rect x="-24" y="-3" width="48" height="4" ${B}/>`+
      [-20,-10,0,10,20].map(x=>`<rect x="${x-2}" y="1" width="4" height="17" ${B}/>`).join('')+
      `<rect x="-28" y="18" width="56" height="5" ${B}/><rect x="-31" y="23" width="62" height="3" ${B}/>`;
    return `<g transform="scale(${s*0.95}) translate(0,-1)">${a}</g>`;
  }
  // dime: torch with olive and oak branches
  a=`<path d="M0,-27 C9,-17 7,-9 2,-5 C4,-10 0,-12 -2,-8 C-8,-12 -6,-19 0,-27Z" ${B}/>`+
    `<path d="M-7,-5 H7 L4,0 H-4Z" ${B}/><path d="M-3,0 H3 L5,25 H-5Z" ${B}/>`+
    `<path d="M-14,24 C-30,16 -34,-2 -28,-16" fill="none" stroke="${e}" stroke-width="2.4"/>`+
    `<path d="M14,24 C30,16 34,-2 28,-16" fill="none" stroke="${e}" stroke-width="2.4"/>`+
    [[-31,-11],[-32,-2],[-28,7],[-21,15]].map(p=>`<ellipse cx="${p[0]}" cy="${p[1]}" rx="4.6" ry="2.4" transform="rotate(-50 ${p[0]} ${p[1]})" ${B}/>`).join('')+
    [[31,-11],[32,-2],[28,7],[21,15]].map(p=>`<circle cx="${p[0]}" cy="${p[1]}" r="3" ${B}/>`).join('');
  return `<g transform="scale(${s*1.05}) translate(0,-1)">${a}</g>`;
}
function coinG(k,x,y,sc){
  // real coin photos (coins/<name>.png), sized by each coin's true relative diameter
  const c=CN[k];sc=sc||1;
  return `<g transform="translate(${x},${y}) scale(${sc})"><circle r="${c.r}" cy="2.5" fill="rgba(0,0,0,.2)"/><image href="coins/${k}.png" x="${-c.r}" y="${-c.r}" width="${c.r*2}" height="${c.r*2}"/></g>`;
}
const coinSVG=k=>`<svg viewBox="0 0 100 100" xmlns="http://www.w3.org/2000/svg">${coinG(k,50,50,1)}</svg>`;
function billG(x,y,sc){
  return `<g transform="translate(${x},${y}) scale(${sc||1})"><rect x="-80" y="-36" width="160" height="72" rx="6" fill="#bfe3b4" stroke="#3f7d3a" stroke-width="4"/><rect x="-70" y="-27" width="140" height="54" rx="3" fill="none" stroke="#3f7d3a" stroke-width="2"/><ellipse rx="22" ry="22" fill="#e1f3da" stroke="#3f7d3a" stroke-width="3"/><text y="8" font-size="26" font-weight="900" fill="#2f6a2b" text-anchor="middle">$1</text><text x="-52" y="-12" font-size="13" font-weight="900" fill="#2f6a2b" text-anchor="middle">1</text><text x="52" y="22" font-size="13" font-weight="900" fill="#2f6a2b" text-anchor="middle">1</text></g>`;
}
/* a row of coins; labels under each (strings) optional */
function coinRow(list,labels,scale){
  const sc=scale||1,n=list.length,cell=100*sc+8,cy=50*sc+4,h=cy+50*sc+4+(labels?40:0);
  let s=`<svg viewBox="0 0 ${n*cell} ${h}" xmlns="http://www.w3.org/2000/svg">`;
  list.forEach((k,i)=>{const cx=cell*i+cell/2;s+=coinG(k,cx,cy,sc);
    if(labels)s+=`<text x="${cx}" y="${cy+50*sc+34}" font-size="${Math.min(30,cell/3.1)}" font-weight="900" fill="${INK}" text-anchor="middle">${labels[i]}</text>`;});
  return s+'</svg>';
}
const SIZES={penny:1,nickel:1,dime:1,quarter:1};
const total=list=>list.reduce((a,k)=>a+CN[k].v,0);
const ORDER=['quarter','dime','nickel','penny'];
function randGroup(max,minN,maxN){
  for(let t=0;t<200;t++){
    const n=rnd(minN,maxN),g=[];for(let i=0;i<n;i++)g.push(pick(ORDER));
    g.sort((a,b)=>ORDER.indexOf(a)-ORDER.indexOf(b));
    if(total(g)<=max)return g;
  }
  return ['dime','nickel','penny'];
}
const sayCoin=k=>({penny:'penny',nickel:'nickel',dime:'dime',quarter:'quarter'})[k];
const countSay=g=>{let s=0,t=[];g.forEach(k=>{s+=CN[k].v;t.push(s);});return 'Count from the biggest coin: '+t.join(', ')+'. That is '+s+' cents!';};
function buildStep(target,text){
  return {t:'custom',say:'Make '+target+' cents. Tap the coins to add them up.',text:text||'Make <b>'+target+'¢</b>. Tap coins to add them up.',
    pic:'<div class="big">&#128176;</div>',
    draw(ctx){
      let coins=[];
      const wrap=document.createElement('div');wrap.className='lr-build';
      const tot=document.createElement('div');tot.className='lr-total';
      const tray=document.createElement('div');tray.className='lr-tray';
      const row=document.createElement('div');row.className='lr-row';
      const upd=()=>{tot.textContent=total(coins)+'¢';tray.innerHTML=coins.map(k=>coinSVG(k)).join('');ctx.pic.innerHTML=`<svg viewBox="0 0 300 120" xmlns="http://www.w3.org/2000/svg"><text x="150" y="82" font-size="64" font-weight="900" fill="${INK}" text-anchor="middle">${total(coins)}¢</text><text x="150" y="112" font-size="20" font-weight="800" fill="#6b7f99" text-anchor="middle">goal: ${target}¢</text></svg>`;};
      ['quarter','dime','nickel','penny'].forEach(k=>{
        const b=document.createElement('button');b.className='lr-sm';b.innerHTML=coinSVG(k)+'<span>'+CN[k].v+'¢</span>';
        b.onclick=()=>{
          if(total(coins)>=target)return;
          coins.push(k);sfx('ok');upd();
          const t=total(coins);
          if(t===target){ctx.right('You made '+target+' cents! Great counting!');}
          else if(t>target){ctx.wrong('That is too much. Let us start over.');setTimeout(()=>{coins=[];upd();},900);}
        };row.appendChild(b);});
      const clr=document.createElement('button');clr.className='lr-sm';clr.innerHTML='Clear';clr.onclick=()=>{coins=[];upd();};row.appendChild(clr);
      wrap.appendChild(tray);wrap.appendChild(row);ctx.op.appendChild(wrap);upd();
    }};
}
function moneyQuiz(){
  const q=[];
  const mk={
    id(){const v=pick([1,5,10,25]);const k=ORDER.find(x=>CN[x].v===v);
      return {t:'q',say:'Which coin is worth '+v+' cents?',text:'Which coin is worth <b>'+v+'¢</b>?',opts:shuffle(ORDER).map(x=>({h:coinSVG(x),ok:x===k})),right:'Yes! The '+k+' is worth '+v+' cents.',hint:'Not quite. Look at the words on the coin.'};},
    val(){const k=pick(ORDER);return {t:'q',say:'How much is this coin worth?',pic:coinSVG(k),opts:[1,5,10,25].map(v=>({h:v+'¢',ok:v===CN[k].v})),right:'Yes! A '+k+' is worth '+CN[k].v+' cents.'};},
    nm(){const k=pick(ORDER);return {t:'q',say:'What is the name of this coin?',pic:coinSVG(k),opts:ORDER.map(x=>({h:x[0].toUpperCase()+x.slice(1),ok:x===k})),right:'Yes! It is a '+k+'.'};},
    cnt(){const g=randGroup(80,2,5),t=total(g);
      const pool=[t+1,t-1,t+5,t-5,t+10,t-10,t+2,t-2];
      return {t:'q',say:'How much money is this?',pic:coinRow(g),opts:numOpts(t,cents,pool),right:'Yes! '+countSay(g),hint:'Count from the biggest coin. Add each coin.'};},
    more(){let a,b,ta,tb,t=0;do{a=randGroup(60,1,4);b=randGroup(60,1,4);ta=total(a);tb=total(b);}while(ta===tb&&t++<50);
      const ok=ta>tb?0:1;
      return {t:'q',say:'Which pile of coins is worth more?',opts:[{h:coinRow(a,null,.8),ok:ok===0},{h:coinRow(b,null,.8),ok:ok===1}],right:'Yes! '+(ta>tb?ta+' cents is more than '+tb:tb+' cents is more than '+ta)+'.',hint:'Add up each pile and compare.'};},
    trade(){const T=[['pennies make a nickel',5],['pennies make a dime',10],['nickels make a dime',2],['nickels make a quarter',5],['dimes make a dollar',10],['quarters make a dollar',4],['pennies make a dollar',100]];
      const p=pick(T.slice(0,6));return {t:'q',say:'How many '+p[0]+'?',text:'How many <b>'+p[0]+'</b>?',opts:numOpts(p[1],String,[2,4,5,10,20,25,3,100]).map(o=>o),right:'Yes! '+p[1]+' '+p[0]+'.'};},
    bld(){const g=randGroup(75,2,4);const t=total(g);return buildStep(t);}
  };
  ['id','val','cnt','nm','cnt','more','trade','trade','bld','bld'].forEach(k=>q.push(mk[k]()));
  return shuffle(q.slice(0,8)).concat(q.slice(8));
}
window.LRN.reg('money',{title:'Money',emoji:'💰',blurb:'Learn the penny, nickel, dime and quarter, and count coins.',
  learn(){return [
    {t:'info',say:'This is a penny. A penny is worth 1 cent. Pennies are brown, the color of copper.',text:'<b>Penny</b> = 1¢',pic:coinRow(['penny'],['1¢'],1.3)},
    {t:'info',say:'This is a nickel. A nickel is worth 5 cents. It is silver, and bigger than a penny. Its edge is smooth.',text:'<b>Nickel</b> = 5¢',pic:coinRow(['nickel'],['5¢'],1.3)},
    {t:'info',say:'This is a dime. A dime is worth 10 cents. It is the smallest coin, even smaller than a penny! Its edge has little bumps.',text:'<b>Dime</b> = 10¢',pic:coinRow(['dime'],['10¢'],1.3)},
    {t:'info',say:'This is a quarter. A quarter is worth 25 cents. It is the biggest coin we use. Its edge has little bumps too.',text:'<b>Quarter</b> = 25¢',pic:coinRow(['quarter'],['25¢'],1.3)},
    {t:'info',say:'A dollar bill is worth 100 cents. 100 pennies make 1 dollar!',text:'<b>Dollar</b> = 100¢',pic:`<svg viewBox="0 0 220 110" xmlns="http://www.w3.org/2000/svg">${billG(110,55,1.2)}</svg>`},
    {t:'info',say:'Here are all four coins. From smallest to biggest: dime, penny, nickel, quarter. But size does not tell the worth! The dime is the smallest, and it is worth more than the penny and the nickel.',text:'Smallest to biggest',pic:coinRow(['dime','penny','nickel','quarter'],['10¢','1¢','5¢','25¢'])},
    {t:'q',say:'Which coin is the smallest size?',opts:ORDER.map(k=>({h:coinSVG(k),ok:k==='dime'})),right:'Yes! The dime is the smallest coin.',hint:'Look for the littlest coin.'},
    {t:'q',say:'How many cents is a nickel worth?',opts:[1,5,10,25].map(v=>({h:v+'¢',ok:v===5})),right:'Yes! A nickel is worth 5 cents.'},
    {t:'info',say:'5 pennies make 1 nickel. Count them: 1, 2, 3, 4, 5.',text:'5 pennies = 1 nickel',pic:`<svg viewBox="0 0 590 130" xmlns="http://www.w3.org/2000/svg">${[0,1,2,3,4].map(i=>coinG('penny',55+i*88,60,.8)).join('')}<text x="480" y="75" font-size="40" font-weight="900" fill="${INK}" text-anchor="middle">=</text>${coinG('nickel',530,60,.78)}</svg>`},
    {t:'q',say:'How many pennies make a nickel?',opts:[2,3,5,10].map(v=>({h:String(v),ok:v===5})),right:'Yes! 5 pennies make a nickel.'},
    {t:'info',say:'2 nickels make 1 dime. 5 and 5 more is 10.',text:'2 nickels = 1 dime',pic:`<svg viewBox="0 0 400 130" xmlns="http://www.w3.org/2000/svg">${coinG('nickel',60,62,.85)}${coinG('nickel',160,62,.85)}<text x="238" y="76" font-size="44" font-weight="900" fill="${INK}" text-anchor="middle">=</text>${coinG('dime',320,62,.95)}</svg>`},
    {t:'info',say:'To count coins, start with the biggest coin and count up. Quarter, 25. Dime, 35. Nickel, 40. Penny, 41. That is 41 cents!',text:'Count from the biggest coin',pic:coinRow(['quarter','dime','nickel','penny'],['25¢','35¢','40¢','41¢'])},
    {t:'q',say:'How much money is this?',pic:coinRow(['dime','nickel','nickel']),opts:[15,20,25,30].map(v=>({h:v+'¢',ok:v===20})),right:'Yes! 10, 15, 20. That is 20 cents.'},
    buildStep(30),
    buildStep(41)
  ];},
  quiz:moneyQuiz});

/* ================= FRACTIONS ================= */
const FILL='#ffa726',NAMEF={2:'half',3:'third',4:'fourth'};
const PLF={2:'halves',3:'thirds',4:'fourths'};
const pl=(k,n)=>k>1?PLF[n]:NAMEF[n];
const fsay=(k,n)=>({1:'one',2:'two',3:'three'})[k]+' '+pl(k,n);
function pie(n,k,cx,cy,r){
  cx=cx||50;cy=cy||50;r=r||44;let s='';
  if(n===1)return `<circle cx="${cx}" cy="${cy}" r="${r}" fill="${k?FILL:'#fff'}" stroke="${INK}" stroke-width="3.5"/>`;
  for(let i=0;i<n;i++){
    const a0=(-90+i*360/n)*Math.PI/180,a1=(-90+(i+1)*360/n)*Math.PI/180;
    const x0=cx+r*Math.cos(a0),y0=cy+r*Math.sin(a0),x1=cx+r*Math.cos(a1),y1=cy+r*Math.sin(a1);
    s+=`<path d="M${cx},${cy} L${x0.toFixed(2)},${y0.toFixed(2)} A${r},${r} 0 ${360/n>180?1:0} 1 ${x1.toFixed(2)},${y1.toFixed(2)} Z" fill="${i<k?FILL:'#fff'}" stroke="${INK}" stroke-width="3.5" stroke-linejoin="round"/>`;
  }
  return s;
}
function bar(n,k,x,y,w,h){
  x=x||5;y=y||12;w=w||150;h=h||40;let s='';
  for(let i=0;i<n;i++)s+=`<rect x="${x+i*w/n}" y="${y}" width="${w/n}" height="${h}" fill="${i<k?FILL:'#fff'}" stroke="${INK}" stroke-width="3.5" stroke-linejoin="round"/>`;
  return s;
}
const pieSVG=(n,k)=>`<svg viewBox="0 0 100 100" xmlns="http://www.w3.org/2000/svg">${pie(n,k)}</svg>`;
const barSVG=(n,k)=>`<svg viewBox="0 0 160 64" xmlns="http://www.w3.org/2000/svg">${bar(n,k)}</svg>`;
const shapeSVG=(shape,n,k)=>shape==='bar'?barSVG(n,k):pieSVG(n,k);
function unequalPie(){return `<svg viewBox="0 0 100 100" xmlns="http://www.w3.org/2000/svg"><circle cx="50" cy="50" r="44" fill="#fff" stroke="${INK}" stroke-width="3.5"/><path d="M72,11.9 A44,44 0 0 1 72,88.1 Z" fill="${FILL}"/><line x1="72" y1="11.9" x2="72" y2="88.1" stroke="${INK}" stroke-width="3.5"/><circle cx="50" cy="50" r="44" fill="none" stroke="${INK}" stroke-width="3.5"/></svg>`;}
function fracOpts(k,n,list){
  return shuffle(list).map(([a,b])=>({h:fr(a,b),ok:a===k&&b===n}));
}
function fracPool(k,n){const c=[[1,2],[1,3],[2,3],[1,4],[2,4],[3,4]].filter(p=>!(p[0]===k&&p[1]===n));return [[k,n]].concat(shuffle(c).slice(0,3));}
function fractionsQuiz(){
  const q=[],mk={
    read(){const n=pick([2,3,4]),k=rnd(1,n-1),sh=pick(['pie','bar']);
      return {t:'q',say:'What fraction is shaded?',pic:shapeSVG(sh,n,k),opts:fracOpts(k,n,fracPool(k,n)),right:'Yes! '+fsay(k,n)+'. '+k+' of the '+n+' equal parts are shaded.',hint:'Count the shaded parts on top. Count all the parts on the bottom.'};},
    pic(){const n=pick([2,3,4]),k=rnd(1,n-1);const sh=pick(['pie','bar']);
      const alts=shuffle([[2,1],[3,1],[4,1],[3,2],[4,2],[4,3]].filter(p=>!(p[0]===n&&p[1]===k))).slice(0,2);
      return {t:'q',say:'Which picture shows '+fsay(k,n)+'?',text:'Which picture shows '+fr(k,n)+'?',opts:[{h:shapeSVG(sh,n,k),ok:true}].concat(alts.map(p=>({h:shapeSVG(sh,p[0],p[1]),ok:false}))),right:'Yes! That picture shows '+fsay(k,n)+'.'};},
    big(){const ds=shuffle([2,3,4]).slice(0,2);const a=ds[0],b=ds[1];const bigger=Math.min(a,b);
      return {t:'q',say:'Which slice is bigger?',text:'Which slice is <b>bigger</b>?',
        pic:`<svg viewBox="0 0 240 135" xmlns="http://www.w3.org/2000/svg">${pie(a,1,60,52,44)}${pie(b,1,180,52,44)}<text x="60" y="124" font-size="22" font-weight="900" text-anchor="middle" fill="${INK}">1/${a}</text><text x="180" y="124" font-size="22" font-weight="900" text-anchor="middle" fill="${INK}">1/${b}</text></svg>`,
        opts:[{h:fr(1,a),ok:a===bigger},{h:fr(1,b),ok:b===bigger}],right:'Yes! When a pizza is cut into fewer pieces, each piece is bigger.',hint:'Fewer pieces means bigger pieces.'};},
    eq(){const eq=Math.random()<.5;const n=pick([2,4]);
      return {t:'q',say:'Is this shape cut into equal parts?',pic:eq?pieSVG(n,1):unequalPie(),opts:[{h:'Yes',ok:eq},{h:'No',ok:!eq}],right:eq?'Yes! All the parts are the same size.':'Right! The parts are not the same size, so they are not equal.',hint:'Equal means every part is the same size.'};},
    words(){const w=pick([['half',2],['third',3],['fourth',4]]);
      return {t:'q',say:'A '+w[0]+' means the whole is cut into how many equal parts?',text:'A <b>'+w[0]+'</b> means the whole is cut into how many equal parts?',opts:[2,3,4,5].map(v=>({h:String(v),ok:v===w[1]})),right:'Yes! A '+w[0]+' means '+w[1]+' equal parts.'};},
    name(){const n=pick([2,3,4]);const nm={2:'half',3:'third',4:'fourth'}[n];
      return {t:'q',say:'Which fraction is one '+nm+'?',text:'Which fraction is one <b>'+nm+'</b>?',opts:[2,3,4,5].map(v=>({h:fr(1,v),ok:v===n})),right:'Yes! One '+nm+' is 1 out of '+n+' equal parts.'};}
  };
  ['read','read','pic','pic','big','eq','words','name','read','pic'].forEach(k=>q.push(mk[k]()));
  return shuffle(q);
}
window.LRN.reg('fractions',{alt:1,title:'Fractions',emoji:'🍕',blurb:'Wholes, halves, thirds and fourths. Learn how to read a fraction.',
  learn(){return [
    {t:'info',say:'This pizza is a whole. A whole means all of it, nothing is missing.',text:'A <b>whole</b>',pic:`<svg viewBox="0 0 100 100" xmlns="http://www.w3.org/2000/svg">${pie(1,1)}</svg>`},
    {t:'info',say:'Cut the pizza into 2 equal parts. Each part is one half. Two halves make a whole.',text:'<b>Halves</b>: 2 equal parts',pic:`<svg viewBox="0 0 220 120" xmlns="http://www.w3.org/2000/svg">${pie(2,1,60,55,46)}<text x="60" y="118" font-size="16" font-weight="900" text-anchor="middle" fill="${INK}">one half</text>${pie(2,2,160,55,46)}<text x="160" y="118" font-size="16" font-weight="900" text-anchor="middle" fill="${INK}">two halves</text></svg>`.replace('viewBox="0 0 220 120"','viewBox="0 0 240 125"')},
    {t:'info',say:'Cut the pizza into 3 equal parts. Each part is one third. Three thirds make a whole.',text:'<b>Thirds</b>: 3 equal parts',pic:`<svg viewBox="0 0 240 125" xmlns="http://www.w3.org/2000/svg">${pie(3,1,60,55,46)}<text x="60" y="118" font-size="16" font-weight="900" text-anchor="middle" fill="${INK}">one third</text>${pie(3,3,180,55,46)}<text x="180" y="118" font-size="16" font-weight="900" text-anchor="middle" fill="${INK}">three thirds</text></svg>`},
    {t:'info',say:'Cut the pizza into 4 equal parts. Each part is one fourth. You can also say one quarter. Four fourths make a whole.',text:'<b>Fourths</b> (quarters): 4 equal parts',pic:`<svg viewBox="0 0 240 125" xmlns="http://www.w3.org/2000/svg">${pie(4,1,60,55,46)}<text x="60" y="118" font-size="16" font-weight="900" text-anchor="middle" fill="${INK}">one fourth</text>${pie(4,4,180,55,46)}<text x="180" y="118" font-size="16" font-weight="900" text-anchor="middle" fill="${INK}">four fourths</text></svg>`},
    {t:'info',say:'The parts must be equal. Equal means exactly the same size. On the left, the pieces are not the same size. On the right, they are equal.',text:'Parts must be <b>equal</b>',pic:`<svg viewBox="0 0 250 125" xmlns="http://www.w3.org/2000/svg"><g transform="translate(5,0) scale(1.05)">${unequalPie().replace(/<\/?svg[^>]*>/g,'')}</g><text x="58" y="120" font-size="16" font-weight="900" fill="#b91c1c" text-anchor="middle">not equal</text><g transform="translate(140,0) scale(1.05)">${pie(2,1)}</g><text x="190" y="120" font-size="16" font-weight="900" fill="#15803d" text-anchor="middle">equal</text></svg>`},
    {t:'q',say:'Is this shape cut into equal parts?',pic:unequalPie(),opts:[{h:'Yes',ok:false},{h:'No',ok:true}],right:'Right! The parts are not the same size.'},
    {t:'info',say:'A fraction has two numbers. The bottom number tells how many equal parts in all. The top number tells how many parts are shaded. Here, 3 out of 4 parts are shaded. That is three fourths.',text:'The top: shaded. The bottom: all the parts.',
      pic:`<svg viewBox="0 0 260 120" xmlns="http://www.w3.org/2000/svg">${pie(4,3,60,60,50)}<text x="190" y="52" font-size="52" font-weight="900" fill="${FILL}" text-anchor="middle">3</text><line x1="160" y1="62" x2="220" y2="62" stroke="${INK}" stroke-width="6" stroke-linecap="round"/><text x="190" y="112" font-size="52" font-weight="900" fill="${INK}" text-anchor="middle">4</text></svg>`},
    {t:'q',say:'What fraction is shaded?',pic:pieSVG(3,1),opts:fracOpts(1,3,[[1,3],[1,2],[2,3],[1,4]]),right:'Yes! One third. 1 of the 3 equal parts is shaded.'},
    {t:'q',say:'Which picture shows one fourth?',text:'Which picture shows '+fr(1,4)+'?',opts:[{h:pieSVG(4,1),ok:true},{h:pieSVG(2,1),ok:false},{h:pieSVG(3,1),ok:false}],right:'Yes! One of four equal parts.'},
    {t:'q',say:'What fraction is shaded?',pic:barSVG(4,3),opts:fracOpts(3,4,[[3,4],[1,4],[3,3],[2,4]]),right:'Yes! Three fourths. 3 of the 4 parts are shaded.'},
    {t:'q',say:'Which slice is bigger, one half or one fourth?',text:'Which slice is <b>bigger</b>?',pic:`<svg viewBox="0 0 220 110" xmlns="http://www.w3.org/2000/svg">${pie(2,1,50,50,42)}${pie(4,1,170,50,42)}</svg>`,opts:[{h:fr(1,2),ok:true},{h:fr(1,4),ok:false}],right:'Yes! One half is bigger than one fourth. Fewer pieces means bigger pieces.'}
  ];},
  quiz:fractionsQuiz});

/* ================= CLOCK ================= */
function clockSVG(h,m,o){
  o=o||{};const cx=140,cy=140;
  const pt=(a,L)=>[cx+L*Math.sin(a*Math.PI/180),cy-L*Math.cos(a*Math.PI/180)];
  let s=`<svg viewBox="0 0 280 ${o.legend?335:280}" xmlns="http://www.w3.org/2000/svg"><circle cx="${cx}" cy="${cy}" r="112" fill="#fff" stroke="${INK}" stroke-width="7"/>`;
  for(let i=0;i<60;i++){const a=i*6,p1=pt(a,i%5?104:98),p2=pt(a,108);s+=`<line x1="${p1[0].toFixed(1)}" y1="${p1[1].toFixed(1)}" x2="${p2[0].toFixed(1)}" y2="${p2[1].toFixed(1)}" stroke="${INK}" stroke-width="${i%5?1.5:3}"/>`;}
  for(let i=1;i<=12;i++){const p=pt(i*30,80);s+=`<text x="${p[0].toFixed(1)}" y="${(p[1]+9).toFixed(1)}" font-size="26" font-weight="900" fill="${INK}" text-anchor="middle">${i}</text>`;
    if(o.ring){const q=pt(i*30,127);s+=`<text x="${q[0].toFixed(1)}" y="${(q[1]+5).toFixed(1)}" font-size="15" font-weight="900" fill="#e11d48" text-anchor="middle">${(i*5)%60}</text>`;}}
  if(!o.nohands){
    const ha=(h%12)*30+m*.5,ma=m*6,hp=pt(ha,52),mp=pt(ma,86);
    if(!o.onlymin)s+=`<line x1="${cx}" y1="${cy}" x2="${hp[0].toFixed(1)}" y2="${hp[1].toFixed(1)}" stroke="${INK}" stroke-width="11" stroke-linecap="round"/>`;
    s+=`<line x1="${cx}" y1="${cy}" x2="${mp[0].toFixed(1)}" y2="${mp[1].toFixed(1)}" stroke="#e11d48" stroke-width="6" stroke-linecap="round"/>`;
    if(o.knobs){ // round handles on the tips so the hands can be dragged
      if(!o.onlymin)s+=`<circle cx="${hp[0].toFixed(1)}" cy="${hp[1].toFixed(1)}" r="12" fill="${INK}" stroke="#fff" stroke-width="3"/>`;
      s+=`<circle cx="${mp[0].toFixed(1)}" cy="${mp[1].toFixed(1)}" r="12" fill="#e11d48" stroke="#fff" stroke-width="3"/>`;
    }
  }
  s+=`<circle cx="${cx}" cy="${cy}" r="8" fill="${INK}"/>`;
  if(o.legend)s+=`<line x1="40" y1="300" x2="76" y2="300" stroke="${INK}" stroke-width="11" stroke-linecap="round"/><text x="88" y="307" font-size="19" font-weight="900" fill="${INK}">short hand = hour</text><line x1="40" y1="326" x2="76" y2="326" stroke="#e11d48" stroke-width="6" stroke-linecap="round"/><text x="88" y="333" font-size="19" font-weight="900" fill="#e11d48">long hand = minutes</text>`;
  return s+'</svg>';
}
const tm=(h,m)=>h+':'+(m<10?'0':'')+m;
const saytm=(h,m)=>m===0?h+" o'clock":m===30?'half past '+h:m===15?'quarter past '+h:m===45?'quarter to '+(h%12+1):h+' '+(m<10?'oh '+m:m);
function timeOpts(h,m){
  const set=[tm(h,m)];
  const swap=(m/5>=1&&m/5<=12)?tm(m/5,(h*5)%60):null;
  if(swap&&set.indexOf(swap)<0)set.push(swap);
  [[h,(m+5)%60],[h,(m+55)%60],[h%12+1,m],[(h+10)%12+1,m],[h,(m+30)%60],[h,(m+10)%60]].forEach(p=>{const t=tm(p[0],p[1]);if(set.length<4&&set.indexOf(t)<0)set.push(t);});
  return shuffle(set).map(t=>({h:t,ok:t===tm(h,m)}));
}
function setClockStep(h,m,text){
  return {t:'custom',say:'Set the clock to '+saytm(h,m)+'. Use the buttons to move the hands.',text:text||'Set the clock to <b>'+tm(h,m)+'</b>',
    pic:clockSVG(12,0,{ring:true}),
    draw(ctx){
      let ch=12,cm=0;
      const upd=()=>{ctx.pic.innerHTML=clockSVG(ch,cm,{ring:true,knobs:true});};
      /* drag the hands: grab the round knob (or the hand) and turn it; hours snap to the hour, minutes snap to every 5 */
      const pic=ctx.pic;pic.style.touchAction='none';pic.style.cursor='grab';
      const dif=(a,b)=>Math.abs(((a-b+540)%360)-180);
      const where=e=>{const sv=pic.querySelector('svg');if(!sv)return null;const r=sv.getBoundingClientRect(),s=Math.min(r.width,r.height)/280;
        const dx=e.clientX-(r.left+r.width/2),dy=e.clientY-(r.top+r.height/2);
        return {d:Math.hypot(dx,dy)/s,a:(Math.atan2(dx,-dy)*180/Math.PI+360)%360};};
      let grab=null;
      pic.onpointerdown=e=>{const w=where(e);if(!w||w.d>135||w.d<8)return;
        const ha=(ch%12)*30+cm*.5,ma=cm*6;
        grab=w.d>62?'m':(dif(w.a,ma)<14&&w.d>38?'m':(dif(w.a,ha)<=dif(w.a,ma)||w.d<=62?'h':'m'));
        try{pic.setPointerCapture(e.pointerId);}catch(x){}
        e.preventDefault();pic.onpointermove(e);};
      pic.onpointermove=e=>{if(!grab)return;const w=where(e);if(!w)return;
        if(grab==='m'){const v=(Math.round(w.a/30)*5)%60;if(v!==cm){cm=v;upd();}}
        else{let v=Math.round(((w.a-cm*.5+360)%360)/30)%12;v=v===0?12:v;if(v!==ch){ch=v;upd();}}
        e.preventDefault();};
      pic.onpointerup=pic.onpointercancel=()=>{grab=null;};
      const row=document.createElement('div');row.className='lr-row';
      const B=(t,f)=>{const b=document.createElement('button');b.className='lr-sm';b.innerHTML=t;b.onclick=()=>{f();sfx('ok');upd();};row.appendChild(b);};
      B('Hour &#9650;',()=>{ch=ch%12+1;});B('Hour &#9660;',()=>{ch=(ch+10)%12+1;});
      B('Minutes +5',()=>{cm=(cm+5)%60;});B('Minutes &minus;5',()=>{cm=(cm+55)%60;});
      const ok=document.createElement('button');ok.className='lr-go';ok.style.fontSize='clamp(18px,3vmin,26px)';ok.style.padding='10px 24px';ok.innerHTML='Check &#10003;';
      ok.onclick=()=>{
        if(ch===h&&cm===m)ctx.right('Yes! The clock says '+tm(h,m)+'.');
        else if(ch!==h)ctx.wrong('Check the hour. The short hand should point to '+h+'.');
        else ctx.wrong('Check the minutes. The long hand should be on '+(m/5)+', that is '+m+' minutes.');
      };row.appendChild(ok);
      ctx.op.appendChild(row);
      const tip=document.createElement('div');tip.style.cssText='margin-top:6px;font-weight:800;opacity:.7;font-size:clamp(14px,2.4vmin,20px);text-align:center';tip.textContent='You can also drag the round handles on the hands!';ctx.op.appendChild(tip);
      upd();
    }};
}
function clockQuiz(){
  const q=[];
  const rt=()=>{const h=rnd(1,12),m=pick([0,5,10,15,20,25,30,35,40,45,50,55]);return [h,m];};
  const readQ=()=>{const [h,m]=rt();return {t:'q',say:'What time does the clock show?',pic:clockSVG(h,m),opts:timeOpts(h,m),right:'Yes! It is '+tm(h,m)+'.',hint:'The short hand is the hour. Count by fives for the minutes.'};};
  const pickQ=()=>{const [h,m]=rt();
    const alts=[[h,(m+rnd(1,5)*5)%60],[(h%12)+rnd(1,5),m]].map(p=>[((p[0]-1)%12)+1,p[1]]);
    const opts=[{h:clockSVG(h,m),ok:true}].concat(alts.filter(p=>!(p[0]===h&&p[1]===m)).map(p=>({h:clockSVG(p[0],p[1]),ok:false})));
    return {t:'q',say:'Which clock shows '+saytm(h,m)+'?',text:'Which clock shows <b>'+tm(h,m)+'</b>?',opts:opts,right:'Yes! That clock shows '+tm(h,m)+'.'};};
  const setQ=()=>{const [h,m]=rt();return setClockStep(h,m);};
  const minQ=()=>{const k=rnd(1,11);return {t:'q',say:'The long hand points to '+k+'. How many minutes is that?',text:'The long hand points to <b>'+k+'</b>. How many minutes?',
    pic:clockSVG(12,k*5,{ring:true,onlymin:true}),
    opts:numOpts(k*5,String,[k*5+5,k*5-5,k,k*5+10,k*5-10]),right:'Yes! '+k+' times 5 is '+(k*5)+' minutes.',hint:'Count by fives: 5, 10, 15...'};};
  ['read','read','pick','read','min','pick','read','set','set','read'].forEach(k=>q.push({read:readQ,pick:pickQ,set:setQ,min:minQ}[k]()));
  const s=shuffle(q.filter(x=>x.t!=='custom')),c=q.filter(x=>x.t==='custom');
  return s.slice(0,4).concat([c[0]],s.slice(4,7),[c[1]],s.slice(7));
}
window.LRN.reg('clock',{title:'Clock',emoji:'🕒',blurb:'Read the clock and set the hands. Count the minutes by fives.',
  learn(){return [
    {t:'info',say:'A clock has two hands. The short hand tells the hour. The long hand tells the minutes. This clock says 3 o\'clock.',text:'Two hands: <b>hour</b> and <b>minutes</b>',pic:clockSVG(3,0,{legend:true})},
    {t:'info',say:'When the long hand points straight up at the 12, it is o\'clock. The short hand points to the hour. This says 7 o\'clock.',text:"Long hand on 12 = <b>o'clock</b>",pic:clockSVG(7,0)},
    {t:'info',say:'When the long hand points down at the 6, it is half past the hour. This says 3 thirty. That is 30 minutes after 3.',text:'Long hand on 6 = <b>:30</b> (half past)',pic:clockSVG(3,30)},
    {t:'info',say:'Long hand on the 3 is 15 minutes, a quarter past. Long hand on the 9 is 45 minutes, a quarter to the next hour. You already know these!',text:'On the 3 = <b>:15</b>. On the 9 = <b>:45</b>.',pic:`<svg viewBox="0 0 580 290" xmlns="http://www.w3.org/2000/svg"><g>${clockSVG(3,15).replace(/<\/?svg[^>]*>/g,'')}</g><g transform="translate(300,0)">${clockSVG(3,45).replace(/<\/?svg[^>]*>/g,'')}</g></svg>`},
    {t:'info',say:'Now the minutes between! Each number on the clock is 5 more minutes. The 1 is 5 minutes. The 2 is 10 minutes. The 3 is 15. Count by fives all the way around: 5, 10, 15, 20, 25, 30, 35, 40, 45, 50, 55, and back to the top, 0 minutes.',text:'Count by <b>fives</b>: each number is 5 more minutes',pic:clockSVG(12,0,{ring:true,nohands:true})},
    {t:'q',say:'The long hand points to the 4. How many minutes is that?',text:'The long hand points to the <b>4</b>. How many minutes?',pic:clockSVG(12,20,{ring:true}),opts:[4,15,20,25].map(v=>({h:String(v),ok:v===20})),right:'Yes! 4 times 5 is 20 minutes.',hint:'Count by fives: 5, 10, 15, 20.'},
    {t:'q',say:'What time does the clock show?',pic:clockSVG(4,25,{ring:true}),opts:timeOpts(4,25),right:'Yes! The short hand is just past the 4, and the long hand is on the 5, that is 25 minutes. It is 4 25.'},
    {t:'info',say:'Reading a clock is two steps. First look at the short hand for the hour. Then look at the long hand and count by fives for the minutes. This clock says 8 40.',text:'1) hour hand  2) count by fives',pic:clockSVG(8,40)},
    {t:'q',say:'What time does the clock show?',pic:clockSVG(10,10),opts:timeOpts(10,10),right:'Yes! It is 10:10.'},
    {t:'q',say:'What time does the clock show?',pic:clockSVG(6,35),opts:timeOpts(6,35),right:'Yes! It is 6:35.'},
    setClockStep(2,0),
    setClockStep(5,35)
  ];},
  quiz:clockQuiz});

/* ================= MEASUREMENT ================= */
function ruler(L,o){
  o=o||{};const W=400,x0=20,u=45,n=8;
  let s=`<svg viewBox="0 0 400 150" xmlns="http://www.w3.org/2000/svg">`;
  if(L){
    const len=L*u,col=o.col||'#facc15';
    s+=`<rect x="${x0}" y="26" width="12" height="30" rx="3" fill="#f9a8d4" stroke="${INK}" stroke-width="3"/>`+
       `<rect x="${x0+12}" y="26" width="${len-12-22}" height="30" fill="${col}" stroke="${INK}" stroke-width="3"/>`+
       `<polygon points="${x0+len-22},26 ${x0+len},41 ${x0+len-22},56" fill="#fde7c0" stroke="${INK}" stroke-width="3" stroke-linejoin="round"/><polygon points="${x0+len-7},35 ${x0+len},41 ${x0+len-7},47" fill="${INK}"/>`+
       (o.guide?`<line x1="${x0+len}" y1="56" x2="${x0+len}" y2="76" stroke="#e11d48" stroke-width="3" stroke-dasharray="5 4"/>`:'');
  }
  s+=`<rect x="${x0-6}" y="78" width="${n*u+12}" height="58" rx="6" fill="#fde68a" stroke="${INK}" stroke-width="4"/>`;
  for(let i=0;i<=n*2;i++){const x=x0+i*u/2,h=i%2?10:20;s+=`<line x1="${x}" y1="78" x2="${x}" y2="${78+(i%2?h:h+6)}" stroke="${INK}" stroke-width="${i%2?1.5:3}"/>`;}
  for(let i=0;i<=n;i++)s+=`<text x="${x0+i*u}" y="128" font-size="20" font-weight="900" fill="${INK}" text-anchor="middle">${i}</text>`;
  s+=`<text x="${n*u+28}" y="148" font-size="13" font-weight="900" fill="#6b7f99" text-anchor="end">inches</text>`;
  return s+'</svg>';
}
const UNIT_ITEMS={
  inches:[['a pencil','✏️'],['a crayon','🖍️'],['an ant','🐜'],['a paper clip','📎'],['a key','🔑']],
  feet:[['a door','🚪'],['a bed','🛏️'],['a couch','🛋️'],['a bike','🚲']],
  yards:[['a football field','🏈'],['a soccer field','⚽']],
  miles:[['a road trip to another city','🚗'],['an airplane trip','✈️'],['a train ride','🚆']]
};
function measureQuiz(){
  const q=[],U=['inches','feet','yards','miles'];
  const mk={
    ruler(){const L=rnd(1,7);return {t:'q',say:'How long is the pencil?',pic:ruler(L,{col:pick(['#facc15','#60a5fa','#34d399','#fb7185']),guide:true}),opts:numOpts(L,v=>v+' in',[L+1,L-1,L+2,L-2,8,7]),right:'Yes! The pencil is '+L+' inches long.',hint:'Line up the left end with the 0. Read where the tip ends.'};},
    unit(){const u=pick(U);const it=pick(UNIT_ITEMS[u]);
      const others=shuffle(U.filter(x=>x!==u)).slice(0,3);
      return {t:'q',say:'Which unit is best for measuring '+it[0]+'?',text:it[1]+' Which unit is <b>best</b> for measuring '+it[0]+'?',opts:[{h:u[0].toUpperCase()+u.slice(1),ok:true}].concat(others.map(x=>({h:x[0].toUpperCase()+x.slice(1),ok:false}))),right:'Yes! We measure '+it[0]+' in '+u+'.'};},
    longer(){const P=[['1 foot','1 inch',0],['1 yard','1 foot',0],['1 mile','1 yard',0],['1 foot','1 yard',1],['1 inch','1 foot',1],['1 yard','1 mile',1]];const p=pick(P);
      const ask=Math.random()<.5;const a=p[0],b=p[1],longerIsA=p[2]===0;
      const good=ask?(longerIsA?a:b):(longerIsA?b:a);
      return {t:'q',say:'Which is '+(ask?'longer':'shorter')+': '+a+' or '+b+'?',text:'Which is <b>'+(ask?'longer':'shorter')+'</b>?',opts:[{h:a,ok:a===good},{h:b,ok:b===good}],right:'Yes! '+good+' is '+(ask?'longer':'shorter')+'.',hint:'Inches are small. Feet are bigger. Yards are bigger. Miles are the biggest.'};},
    conv(){const c=pick([['inches are in 1 foot',12,[10,12,6,3]],['feet are in 1 yard',3,[2,3,4,12]]]);
      return {t:'q',say:'How many '+c[0]+'?',text:'How many <b>'+c[0]+'</b>?',opts:c[2].map(v=>({h:String(v),ok:v===c[1]})),right:'Yes! '+c[1]+' '+c[0]+'.'};}
  };
  ['ruler','unit','ruler','unit','longer','conv','ruler','unit','longer','conv'].forEach(k=>q.push(mk[k]()));
  return shuffle(q);
}
window.LRN.reg('measure',{title:'Measuring',emoji:'📏',blurb:'Inches, feet, yards and miles. Learn to read a ruler.',
  learn(){return [
    {t:'info',say:'We measure how long things are. For short things, we use inches. A ruler has numbers. Each space between the numbers is 1 inch.',text:'Short things are measured in <b>inches</b>',pic:ruler(0)},
    {t:'info',say:'To measure, line up one end of the object with the zero on the ruler. Then look at the number where the other end stops. This pencil stops at the 4, so it is 4 inches long.',text:'Start at <b>0</b>. Read where it ends.',pic:ruler(4,{guide:true})},
    {t:'q',say:'How long is the pencil?',pic:ruler(6,{col:'#60a5fa',guide:true}),opts:[5,6,7,8].map(v=>({h:v+' in',ok:v===6})),right:'Yes! 6 inches.',hint:'Where does the tip end?'},
    {t:'info',say:'12 inches make 1 foot. A ruler is usually 1 foot long. We use feet for bigger things, like a bed or a door.',text:'<b>12 inches = 1 foot</b>',pic:`<svg viewBox="0 0 360 170" xmlns="http://www.w3.org/2000/svg"><rect x="10" y="40" width="340" height="50" rx="6" fill="#fde68a" stroke="${INK}" stroke-width="4"/>${Array.from({length:13},(_,i)=>`<line x1="${10+i*340/12}" y1="40" x2="${10+i*340/12}" y2="${i%12?62:72}" stroke="${INK}" stroke-width="3"/>`).join('')}<text x="180" y="82" font-size="22" font-weight="900" fill="${INK}" text-anchor="middle">12 inches</text><path d="M10,110 H350" stroke="#e11d48" stroke-width="5"/><path d="M10,100 V120 M350,100 V120" stroke="#e11d48" stroke-width="5"/><text x="180" y="150" font-size="24" font-weight="900" fill="#e11d48" text-anchor="middle">1 foot</text></svg>`},
    {t:'info',say:'3 feet make 1 yard. A yard is about as long as a big step for a grown up, or a baseball bat. We use yards for even bigger things, like a football field.',text:'<b>3 feet = 1 yard</b>',pic:`<svg viewBox="0 0 360 150" xmlns="http://www.w3.org/2000/svg">${[0,1,2].map(i=>`<rect x="${10+i*115}" y="30" width="110" height="40" rx="6" fill="#fde68a" stroke="${INK}" stroke-width="4"/><text x="${65+i*115}" y="58" font-size="22" font-weight="900" fill="${INK}" text-anchor="middle">1 foot</text>`).join('')}<path d="M10,100 H350 M10,90 V110 M350,90 V110" stroke="#e11d48" stroke-width="5" fill="none"/><text x="180" y="138" font-size="24" font-weight="900" fill="#e11d48" text-anchor="middle">1 yard</text></svg>`},
    {t:'info',say:'For very long distances, like a drive to another city, we use miles. A mile is a long, long way. You could walk a mile in about 20 minutes.',text:'Long trips are measured in <b>miles</b>',pic:`<svg viewBox="0 0 360 150" xmlns="http://www.w3.org/2000/svg"><rect x="0" y="95" width="360" height="40" fill="#9ca3af"/><path d="M0,115 H360" stroke="#fff" stroke-width="4" stroke-dasharray="22 16"/><text x="60" y="80" font-size="56" text-anchor="middle">🚗</text><text x="300" y="80" font-size="56" text-anchor="middle">🏖️</text><text x="180" y="40" font-size="28" font-weight="900" fill="${INK}" text-anchor="middle">1 mile, 2 miles, 3 miles...</text></svg>`},
    {t:'q',say:'Which unit is best for measuring a pencil?',text:'✏️ Which unit is <b>best</b> for measuring a pencil?',opts:['Inches','Feet','Miles'].map(v=>({h:v,ok:v==='Inches'})),right:'Yes! A pencil is short, so we use inches.'},
    {t:'q',say:'Which unit is best for measuring a football field?',text:'🏈 Which unit is <b>best</b> for measuring a football field?',opts:['Inches','Yards','Miles'].map(v=>({h:v,ok:v==='Yards'})),right:'Yes! Yards are good for big fields.'},
    {t:'q',say:'Which unit is best for measuring a road trip to another city?',text:'🚗 Which unit is <b>best</b> for a road trip to another city?',opts:['Inches','Feet','Miles'].map(v=>({h:v,ok:v==='Miles'})),right:'Yes! Long trips are measured in miles.'},
    {t:'q',say:'Which is longer, one foot or one yard?',text:'Which is <b>longer</b>?',opts:[{h:'1 foot',ok:false},{h:'1 yard',ok:true}],right:'Yes! A yard is 3 feet, so a yard is longer.'}
  ];},
  quiz:measureQuiz});
})();
