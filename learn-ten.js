/* Sum Finder lesson: Make Ten (the make-ten strategy for adding) */
(function(){
'use strict';
const {rnd,pick,shuffle}=window.LRN;
const INK='#14315e',RED='#ef4444',BLUE='#3b82f6',GOLD='#f59e0b';

/* ---------- ten frame pictures ---------- */
const PITCH=48,BOX=44;
/* a ten frame at (x,y) with n counters. o.hiEmpty: gold dashes on the empty boxes. o.hi: list of counter positions to ring in gold. o.cls: id prefix so a counter can be tapped. o.col2/o.from: counters from index "from" on use col2 */
function tf(x,y,n,col,o){
  o=o||{};let s='';
  for(let i=0;i<10;i++){
    const cx=x+(i%5)*PITCH,cy=y+Math.floor(i/5)*PITCH;
    const empty=i>=n;
    s+=`<rect x="${cx}" y="${cy}" width="${BOX}" height="${BOX}" rx="7" fill="${empty&&o.hiEmpty?'#fef3c7':'#fff'}" stroke="${empty&&o.hiEmpty?GOLD:INK}" stroke-width="${empty&&o.hiEmpty?4:3}" ${empty&&o.hiEmpty?'stroke-dasharray="7 5"':''}/>`;
    if(!empty){
      const c=(o.from!=null&&i>=o.from)?o.col2:col;
      const ring=o.hi&&o.hi.indexOf(i)>=0;
      s+=`<circle ${o.id?`data-i="${i}" class="${o.id}" style="cursor:pointer"`:''} cx="${cx+BOX/2}" cy="${cy+BOX/2}" r="17" fill="${c}" stroke="${ring?GOLD:'#fff'}" stroke-width="${ring?6:2}"/>`;
    }
  }
  return s;
}
const num=(x,y,t,c,sz)=>`<text x="${x}" y="${y}" font-size="${sz||46}" font-weight="900" fill="${c||INK}" text-anchor="middle" font-family="-apple-system,system-ui,sans-serif">${t}</text>`;
/* two ten frames side by side: a (red) and b (blue), with a sign between */
function pic2(a,b,o){
  o=o||{};
  let s=`<svg viewBox="0 0 560 ${o.cap?215:190}" xmlns="http://www.w3.org/2000/svg">`;
  s+=num(140,52,o.la!=null?o.la:a,RED)+num(420,52,o.lb!=null?o.lb:b,BLUE)+num(280,128,o.sign||'+',INK,56);
  s+=tf(20,70,a,RED,o.A)+tf(300,70,b,BLUE,o.B);
  if(o.cap)s+=num(280,205,o.cap,INK,24);
  return s+'</svg>';
}
function one(n,o){
  o=o||{};
  return `<svg viewBox="0 0 560 190" xmlns="http://www.w3.org/2000/svg">${num(280,52,n,RED)}${tf(160,70,n,RED,o)}</svg>`;
}
/* the pairs that make 10 */
function pairsPic(){
  let s='<svg viewBox="0 0 560 200" xmlns="http://www.w3.org/2000/svg">';
  for(let i=1;i<=5;i++){
    const x=14+(i-1)*108;
    s+=`<rect x="${x}" y="14" width="98" height="172" rx="16" fill="#eef6ff" stroke="${INK}" stroke-width="3"/>`+
       num(x+49,70,i,RED,44)+num(x+49,106,'+',INK,34)+num(x+49,152,10-i,BLUE,44);
  }
  return s+'</svg>';
}
/* 9 + 6: break the 6 into 1 and 5 */
function breakPic(){
  return `<svg viewBox="0 0 560 230" xmlns="http://www.w3.org/2000/svg">`+
    num(150,52,'9',RED,52)+num(230,52,'+',INK,44)+num(310,52,'6',BLUE,52)+
    `<path d="M310 66 L260 108 M310 66 L360 108" stroke="${INK}" stroke-width="4" fill="none"/>`+
    num(260,150,'1',GOLD,52)+num(360,150,'5',BLUE,52)+
    `<text x="280" y="214" font-size="30" font-weight="900" fill="${INK}" text-anchor="middle" font-family="-apple-system,system-ui,sans-serif">9 + 1 = 10, then 10 + 5 = 15</text>`+
    `</svg>`;
}
function stepsPic(){
  const row=(y,n,t)=>`<circle cx="50" cy="${y}" r="26" fill="${GOLD}"/>`+num(50,y+13,n,'#fff',36)+`<text x="96" y="${y+10}" font-size="24" font-weight="900" fill="${INK}" font-family="-apple-system,system-ui,sans-serif">${t}</text>`;
  return `<svg viewBox="0 0 560 230" xmlns="http://www.w3.org/2000/svg">`+
    row(42,1,'Find the bigger number (close to 10)')+row(115,2,'Break the smaller number to make 10')+row(188,3,'Add the ten and the rest')+`</svg>`;
}
const optsN=(right,pool)=>{
  let w=[];(pool||[]).forEach(v=>{if(v!==right&&v>=0&&w.indexOf(v)<0)w.push(v);});
  w=shuffle(w).slice(0,2);
  let t=0;while(w.length<2&&t++<40){const v=Math.max(0,right+rnd(-3,3));if(v!==right&&w.indexOf(v)<0)w.push(v);}
  return shuffle([{h:String(right),ok:true}].concat(w.map(v=>({h:String(v),ok:false}))));
};

/* ---------- tap a counter and send it over to make a ten ---------- */
function moveStep(a,b,say,text,right){
  return {t:'custom',say,text,pic:' ',draw(ctx){
    const pic=ctx.pic;let moved=false;
    const render=()=>{
      pic.innerHTML=`<svg viewBox="0 0 560 190" xmlns="http://www.w3.org/2000/svg">`+
        num(140,52,moved?a+1:a,RED)+num(420,52,moved?b-1:b,BLUE)+num(280,128,'+',INK,56)+
        tf(20,70,moved?a+1:a,RED,{hiEmpty:!moved,from:a,col2:GOLD})+
        tf(300,70,moved?b-1:b,BLUE,{id:moved?'':'tapc'})+`</svg>`;
      if(!moved){
        pic.querySelectorAll('.tapc').forEach(c=>c.addEventListener('click',()=>{
          if(moved)return;moved=true;render();ctx.right(right);
        }));
        pic.querySelectorAll('circle:not(.tapc)').forEach(c=>c.addEventListener('click',()=>ctx.wrong('Tap a counter in the '+b+'.')));
      }
    };
    render();
  }};
}

/* ---------- learn ---------- */
function learn(){return [
  {t:'info',say:'Ten is a very friendly number. It is easy to add with 10. So when we add, we can try to make a ten first. This is called the make ten strategy.',text:'Make a <b>ten</b> first!',pic:one(10)},
  {t:'info',say:'This is a ten frame. It has ten boxes. When every box is full, we have made a ten.',text:'A <b>ten frame</b> has 10 boxes',pic:one(10)},
  {t:'info',say:'This ten frame has 7 counters. There are 3 empty boxes. 7 and 3 make 10.',text:'<b>7 + 3 = 10</b>',pic:one(7,{hiEmpty:true})},
  {t:'q',say:'How many more counters make a ten?',pic:one(6,{hiEmpty:true}),opts:optsN(4,[3,5,2]),right:'Yes! 6 and 4 make 10.',hint:'Count the empty boxes.'},
  {t:'q',say:'How many more counters make a ten?',pic:one(8,{hiEmpty:true}),opts:optsN(2,[1,3,4]),right:'Yes! 8 and 2 make 10.',hint:'Count the empty boxes.'},
  {t:'info',say:'These pairs of numbers make 10. 1 and 9. 2 and 8. 3 and 7. 4 and 6. And 5 and 5.',text:'Pairs that make <b>10</b>',pic:pairsPic()},
  {t:'q',say:'Which pair makes 10?',text:'Which pair makes <b>10</b>?',opts:[{h:'3 + 7',ok:true},{h:'4 + 5',ok:false},{h:'6 + 3',ok:false}],right:'Yes! 3 and 7 make 10.',hint:'Add the two numbers. Do they make 10?'},
  {t:'info',say:'Now we can use ten to add. Let us add 9 plus 6. The 9 is almost a ten. It only needs 1 more.',text:'<b>9 + 6</b> = ?',pic:pic2(9,6,{A:{hiEmpty:true}})},
  moveStep(9,6,'Tap a counter in the 6 to send it over to the 9 and make a ten.','Send <b>1</b> counter to the 9','Yes! The 9 became 10. Now the 6 is just 5.'),
  {t:'info',say:'9 plus 6 is the same as 10 plus 5. And 10 plus 5 is easy. It is 15! So 9 plus 6 equals 15.',text:'<b>9 + 6 = 10 + 5 = 15</b>',pic:pic2(10,5,{A:{from:9,col2:GOLD}})},
  {t:'info',say:'We broke the 6 into 1 and 5. The 1 made the 9 into a ten. Then we added the 5 that was left.',text:'Break the 6 into <b>1</b> and <b>5</b>',pic:breakPic()},
  {t:'info',say:'Here are the steps. One. Find the bigger number. It is closer to ten. Two. Break the smaller number to make a ten. Three. Add the ten and the rest.',text:'The <b>make ten</b> steps',pic:stepsPic()},
  {t:'info',say:'Let us try 8 plus 5 together.',text:'<b>8 + 5</b> = ?',pic:pic2(8,5,{A:{hiEmpty:true}})},
  {t:'q',say:'8 plus 5. How many more does 8 need to make 10?',text:'<b>8 + 5</b>. How many more does 8 need to make 10?',pic:pic2(8,5,{A:{hiEmpty:true}}),opts:optsN(2,[1,3,5]),right:'Yes! 8 needs 2.',hint:'Count the empty boxes.'},
  {t:'q',say:'Take 2 from the 5. How many are left?',text:'Take <b>2</b> from the 5. How many are left?',pic:pic2(8,5,{A:{hiEmpty:true},B:{hi:[3,4]}}),opts:optsN(3,[2,4,5]),right:'Yes! 3 are left.',hint:'Count how many are left.'},
  {t:'q',say:'Now add. 10 plus 3 equals what?',text:'Now add. <b>10 + 3</b> = ?',pic:pic2(10,3,{A:{from:8,col2:GOLD}}),opts:optsN(13,[12,14,11]),right:'Yes! 8 + 5 = 13.',hint:'Add the ten and the rest.'},
  {t:'q',say:'7 plus 6. How many more does 7 need to make 10?',text:'<b>7 + 6</b>. How many more does 7 need to make 10?',pic:pic2(7,6,{A:{hiEmpty:true}}),opts:optsN(3,[2,4,1]),right:'Yes! 7 needs 3.',hint:'Count the empty boxes.'},
  {t:'q',say:'Take 3 from the 6. How many are left?',text:'Take <b>3</b> from the 6. How many are left?',pic:pic2(7,6,{A:{hiEmpty:true},B:{hi:[3,4,5]}}),opts:optsN(3,[2,4,6]),right:'Yes! 3 are left.',hint:'Count how many are left.'},
  {t:'q',say:'Now add. 10 plus 3 equals what?',text:'Now add. <b>10 + 3</b> = ?',pic:pic2(10,3,{A:{from:7,col2:GOLD}}),opts:optsN(13,[12,14,11]),right:'Yes! 7 + 6 = 13.',hint:'Add the ten and the rest.'},
  {t:'q',say:'5 plus 8. Which number is closer to ten?',text:'<b>5 + 8</b>. Which number is closer to ten?',pic:pic2(5,8),opts:[{h:'5',ok:false},{h:'8',ok:true}],right:'Yes! Fill up the 8 to make ten.',hint:'Look for the bigger number.'},
  {t:'info',say:'Teen numbers have a ten hiding inside. Look at 15. It is 10 and 5.',text:'<b>15 = 10 + 5</b>',pic:pic2(10,5,{sign:'+'})},
  {t:'q',say:'13 is 10 and how many?',text:'<b>13</b> is 10 and how many?',pic:pic2(10,3),opts:optsN(3,[2,4,1]),right:'Yes! 13 is 10 and 3.',hint:'Take the ten away.'},
  {t:'q',say:'17 is 10 and how many?',text:'<b>17</b> is 10 and how many?',pic:pic2(10,7),opts:optsN(7,[6,8,3]),right:'Yes! 17 is 10 and 7.',hint:'Take the ten away.'}
];}

/* ---------- quiz ---------- */
function quiz(){
  const q=[];
  const need=()=>{const k=pick([1,2,3,4,5,6,7,8,9]);return {t:'q',say:'How many more counters make a ten?',pic:one(k,{hiEmpty:true}),opts:optsN(10-k,[10-k+1,10-k-1,10-k+2,10-k-2]),right:'Yes! '+k+' and '+(10-k)+' make 10.',hint:'Count the empty boxes.'};};
  const pair=()=>{
    const a=rnd(1,9),b=10-a,wr=[];
    while(wr.length<2){const x=rnd(1,9),y=rnd(1,9);if(x+y!==10&&wr.indexOf(x+' + '+y)<0&&(x+y)>=6&&(x+y)<=14)wr.push(x+' + '+y);}
    const sw=Math.random()<.5;
    return {t:'q',say:'Which pair makes 10?',text:'Which pair makes <b>10</b>?',opts:[{h:(sw?a:b)+' + '+(sw?b:a),ok:true}].concat(wr.map(h=>({h,ok:false}))),right:'Yes! '+a+' and '+b+' make 10.',hint:'Add the two numbers. Do they make 10?'};
  };
  const problem=()=>{
    const a=pick([7,8,9]),nd=10-a,b=rnd(nd+1,a-1),ord=Math.random()<.5,p=ord?a:b,r=ord?b:a; /* a = the bigger number (closer to ten): fill it up. b = the smaller one: break it apart. */
    const left=b-nd;
    return [
      {t:'q',say:p+' plus '+r+'. How many more does '+a+' need to make 10?',text:'<b>'+p+' + '+r+'</b>. How many more does '+a+' need to make 10?',pic:pic2(p,r,ord?{A:{hiEmpty:true}}:{B:{hiEmpty:true}}),opts:optsN(nd,[nd+1,nd-1,nd+2]),right:'Yes! '+a+' needs '+nd+'.',hint:'Count the empty boxes.'},
      {t:'q',say:'Take '+nd+' from the '+b+'. How many are left?',text:'Take <b>'+nd+'</b> from the '+b+'. How many are left?',opts:optsN(left,[left+1,left-1,left+2]),right:'Yes! '+left+' are left.',hint:'Count how many are left.'},
      {t:'q',say:'Now add. 10 plus '+left+' equals what?',text:'Now add. <b>10 + '+left+'</b> = ?',pic:pic2(10,left),opts:optsN(10+left,[10+left+1,10+left-1,10+left+2]),right:'Yes! '+p+' + '+r+' = '+(a+b)+'.',hint:'Add the ten and the rest.'}
    ];
  };
  const teen=()=>{const n=rnd(11,19);return {t:'q',say:n+' is 10 and how many?',text:'<b>'+n+'</b> is 10 and how many?',pic:pic2(10,n-10),opts:optsN(n-10,[n-9,n-11,n-8]),right:'Yes! '+n+' is 10 and '+(n-10)+'.',hint:'Take the ten away.'};};
  q.push(need(),need(),pair(),teen());
  problem().forEach(x=>q.push(x));
  problem().forEach(x=>q.push(x));
  return q;
}

window.LRN.reg('maketen',{title:'Make Ten',emoji:'🔟',blurb:'Make a ten first to add faster. Find the tens hiding in numbers.',learn,quiz});
})();
