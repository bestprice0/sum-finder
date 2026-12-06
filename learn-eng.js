/* Sum Finder lessons: Nouns/Verbs/Adjectives, Punctuation, Sight words, Rhymes, Word problems */
(function(){
'use strict';
const {rnd,pick,shuffle,sfx}=window.LRN;
const INK='#14315e',ORG='#e11d48';
const uniq=a=>a.filter((v,i)=>a.indexOf(v)===i);
const esc=s=>String(s).replace(/&/g,'&amp;').replace(/</g,'&lt;');
const cap=s=>s[0].toUpperCase()+s.slice(1);
const art=w=>/^[aeiou]/i.test(w)?'an':'a';
const Art=w=>cap(art(w));
function emo(list,fs){ // [[emoji,label],...]
  fs=fs||72;const n=list.length,ml=Math.max.apply(null,list.map(p=>(p[1]||'').length)),cell=Math.max(150,fs*2,ml*20+36);
  let s=`<svg viewBox="0 0 ${n*cell} ${fs+90}" xmlns="http://www.w3.org/2000/svg">`;
  list.forEach((p,i)=>{const cx=cell*i+cell/2;
    s+=`<text x="${cx}" y="${fs+4}" font-size="${fs}" text-anchor="middle">${p[0]}</text>`;
    if(p[1])s+=`<text x="${cx}" y="${fs+52}" font-size="34" font-weight="900" fill="${INK}" text-anchor="middle">${esc(p[1])}</text>`;});
  return s+'</svg>';
}
function bigText(parts,fs){ // parts: [[text,color],...] on one line
  fs=fs||56;
  return `<svg viewBox="0 0 800 150" xmlns="http://www.w3.org/2000/svg"><text x="400" y="92" font-size="${fs}" font-weight="900" fill="${INK}" text-anchor="middle" xml:space="preserve">${parts.map(p=>`<tspan fill="${p[1]||INK}">${esc(p[0])}</tspan>`).join('')}</text></svg>`;
}
function wordOpts(right,pool,count){
  const w=shuffle(uniq(pool).filter(x=>x!==right)).slice(0,(count||4)-1);
  return shuffle([{h:right,ok:true}].concat(w.map(x=>({h:x,ok:false}))));
}

/* ================= NOUNS, VERBS, ADJECTIVES ================= */
const NOUNS=['dog','cat','girl','boy','school','tree','ball','car','park','apple','house','teacher','bird','pizza','book','frog'];
const VERBS=['run','jump','eat','swim','read','sing','play','draw','climb','throw','sleep','write'];
const ADJS=['big','small','red','happy','soft','fast','tall','cold','hot','funny','loud','blue'];
const SENT=[ // word, tag: n noun, v verb, a adjective, o other
  [['The','o'],['big','a'],['dog','n'],['runs.','v']],
  [['A','o'],['red','a'],['ball','n'],['rolls.','v']],
  [['The','o'],['happy','a'],['girl','n'],['sings.','v']],
  [['My','o'],['cat','n'],['sleeps.','v']],
  [['The','o'],['tall','a'],['boy','n'],['jumps.','v']],
  [['A','o'],['small','a'],['bird','n'],['sings.','v']],
  [['The','o'],['funny','a'],['clown','n'],['dances.','v']],
  [['Mom','n'],['bakes','v'],['a','o'],['tasty','a'],['cake.','n']],
  [['The','o'],['cold','a'],['wind','n'],['blows.','v']],
  [['We','o'],['eat','v'],['soft','a'],['bread.','n']],
  [['The','o'],['fast','a'],['car','n'],['zooms.','v']],
  [['My','o'],['brother','n'],['kicks','v'],['the','o'],['ball.','n']],
  [['The','o'],['teacher','n'],['reads','v'],['a','o'],['long','a'],['book.','n']],
  [['A','o'],['little','a'],['frog','n'],['hops.','v']],
  [['Dad','n'],['drives','v'],['the','o'],['blue','a'],['truck.','n']],
  [['The','o'],['kids','n'],['play','v'],['games.','n']],
  [['She','o'],['paints','v'],['a','o'],['pretty','a'],['picture.','n']],
  [['The','o'],['loud','a'],['drum','n'],['booms.','v']],
  [['A','o'],['hungry','a'],['bear','n'],['eats','v'],['fish.','n']],
  [['The','o'],['sleepy','a'],['puppy','n'],['yawns.','v']]
];
const SENTPIC=['🐕💨','🔴','👧🎶','🐱💤','👦⬆️','🐦🎶','🤡💃','👩‍🍳🍰','🌬️🥶','🍞😋','🏎️💨','⚽🦵','👩‍🏫📖','🐸','🚙','🧒🎮','🎨🖼️','🥁💥','🐻🐟','🐶🥱']; // one picture per sentence, same order as SENT
const KIND={n:['noun','a word for a person, place, or thing'],v:['verb','an action word'],a:['adjective','a word that describes a noun']};
function sentStep(sent,kind,text){
  const nm=KIND[kind][0];
  return {t:'custom',say:'Touch the '+nm+' in the sentence. '+sent.map(w=>w[0]).join(' '),text:text||'Touch a <b>'+nm+'</b> in the sentence.',
    pic:'<div class="big" style="font-size:clamp(46px,12vmin,104px)">'+(SENTPIC[SENT.indexOf(sent)]||({n:'🐶',v:'🏃',a:'🌈'})[kind])+'</div>',
    draw(ctx){
      const row=document.createElement('div');row.className='lr-row';
      sent.forEach(w=>{const b=document.createElement('button');b.className='lr-sm';b.style.fontSize='clamp(22px,5vmin,42px)';b.textContent=w[0];
        b.onclick=()=>{
          if(b.dataset.done)return;
          if(w[1]===kind){b.style.background='#86efac';b.dataset.done=1;ctx.right('Yes! '+w[0].replace(/[.,!?]/g,'')+' is '+art(nm)+' '+nm+'. '+Art(nm)+' '+nm+' is '+KIND[kind][1]+'.');}
          else{b.style.background='#fecaca';b.style.opacity='.6';ctx.wrong('Not quite. '+Art(nm)+' '+nm+' is '+KIND[kind][1]+'. Try another word.');}
        };row.appendChild(b);});
      ctx.op.appendChild(row);
    }};
}
function posQuiz(){
  const q=[];
  const word=()=>{const k=pick(['n','v','a']);const bank={n:NOUNS,v:VERBS,a:ADJS}[k];const w=pick(bank);
    const others=shuffle(['n','v','a'].filter(x=>x!==k)).map(x=>pick({n:NOUNS,v:VERBS,a:ADJS}[x]));
    return {t:'q',say:'Which word is '+art(KIND[k][0])+' '+KIND[k][0]+'?',text:'Which word is '+art(KIND[k][0])+' <b>'+KIND[k][0]+'</b>?',opts:[{h:w,ok:true}].concat(others.map(x=>({h:x,ok:false}))),right:'Yes! '+cap(w)+' is '+art(KIND[k][0])+' '+KIND[k][0]+'. '+Art(KIND[k][0])+' '+KIND[k][0]+' is '+KIND[k][1]+'.',hint:'Not quite. '+Art(KIND[k][0])+' '+KIND[k][0]+' is '+KIND[k][1]+'. Try another word.'};};
  const sent=()=>{const s=pick(SENT);const kinds=uniq(s.map(w=>w[1]).filter(x=>x!=='o'));return sentStep(s,pick(kinds));};
  const what=()=>{const k=pick(['n','v','a']);const w=pick({n:NOUNS,v:VERBS,a:ADJS}[k]);
    return {t:'q',say:'Is the word '+w+' a noun, a verb, or an adjective?',text:'Is <b>'+w+'</b> a noun, a verb, or an adjective?',pic:bigText([[w,ORG]],96),opts:[['n','Noun'],['v','Verb'],['a','Adjective']].map(p=>({h:p[1],ok:p[0]===k})),right:'Yes! '+cap(w)+' is '+art(KIND[k][0])+' '+KIND[k][0]+'.',hint:'Noun: person, place, thing. Verb: action. Adjective: describes.'};};
  ['word','sent','what','sent','word','what','sent','word','sent','what'].forEach(k=>q.push({word,sent,what}[k]()));
  return q;
}
window.LRN.reg('pos',{alt:1,title:'Nouns, Verbs, Adjectives',emoji:'📝',blurb:'Learn what nouns, verbs and adjectives are, then find them in sentences.',
  learn(){return [
    {t:'info',say:'A noun is a word for a person, a place, or a thing. Girl is a noun. House is a noun. Dog is a noun.',text:'A <b>noun</b> is a person, place, or thing',pic:emo([['👧','girl'],['🏠','house'],['🐶','dog']])},
    {t:'q',say:'Which word is a noun?',text:'Which word is a <b>noun</b>?',opts:[{h:'run',ok:false},{h:'cat',ok:true},{h:'big',ok:false}],right:'Yes! Cat is a noun. It is a thing you can see.'},
    {t:'info',say:'A verb is an action word. It tells what someone does. Run is a verb. Jump is a verb. Eat is a verb.',text:'A <b>verb</b> is an action word',pic:emo([['🏃','run'],['🤸','jump'],['🍽️','eat']])},
    {t:'q',say:'Which word is a verb?',text:'Which word is a <b>verb</b>?',opts:[{h:'swim',ok:true},{h:'tree',ok:false},{h:'soft',ok:false}],right:'Yes! Swim is a verb. It is something you do.'},
    {t:'info',say:'An adjective describes a noun. It tells us more about it, like how it looks, feels, or sounds. Big elephant. Red apple. Soft kitten.',text:'An <b>adjective</b> describes a noun',pic:emo([['🐘','big elephant'],['🍎','red apple'],['🐱','soft kitten']])},
    {t:'q',say:'Which word is an adjective?',text:'Which word is an <b>adjective</b>?',opts:[{h:'happy',ok:true},{h:'jump',ok:false},{h:'park',ok:false}],right:'Yes! Happy describes how someone feels.'},
    {t:'info',say:'Let us find them in a sentence. The big dog runs. The is a small helper word. Big is an adjective, it describes the dog. Dog is a noun. Runs is a verb.',text:'<span style="color:#6d28d9">The</span> <span style="color:#16a34a">big</span> <span style="color:#2563eb">dog</span> <span style="color:#e11d48">runs.</span>',
      pic:`<svg viewBox="0 0 800 190" xmlns="http://www.w3.org/2000/svg"><text x="400" y="90" font-size="62" font-weight="900" text-anchor="middle"><tspan fill="${INK}">The </tspan><tspan fill="#16a34a">big </tspan><tspan fill="#2563eb">dog </tspan><tspan fill="${ORG}">runs.</tspan></text><text x="402" y="150" font-size="30" font-weight="900" text-anchor="middle"><tspan fill="#16a34a">adjective</tspan><tspan fill="${INK}">    </tspan><tspan fill="#2563eb">noun</tspan><tspan fill="${INK}">    </tspan><tspan fill="${ORG}">verb</tspan></text></svg>`},
    sentStep(SENT[0],'v'),
    sentStep(SENT[1],'a'),
    sentStep(SENT[2],'n'),
    sentStep(SENT[7],'v')
  ];},
  quiz:posQuiz});

/* ================= PUNCTUATION ================= */
const PS=(sym,lab)=>'<span style="font-size:2.8em;line-height:1;font-weight:900">'+sym+'</span>'+(lab?'<small style="font-size:.55em;display:block">'+lab+'</small>':'');
const TELL=['I like pizza','The dog is big','We play at the park','My mom bakes cookies','It is a sunny day','The bird can fly','I have a red ball','School is fun','He rides a bike','The cat sleeps'];
const ASK=['Do you like pizza','Where is my hat','What is your name','Can we play outside','Who is that','How old are you','Is it time for lunch','Why is the sky blue','Do you have a pencil','When does school start'];
const WOW=['Wow, that is huge','Look out','I won the game','Happy birthday','That is so funny','Stop right there','We did it','What a big storm','I love this song','Yay, it is snowing'];
function punctQuiz(){
  const q=[];
  const end=()=>{const k=pick(['.','?','!']);const sent=pick({'.':TELL,'?':ASK,'!':WOW}[k]);
    return {t:'q',say:'What mark goes at the end? '+sent,text:'What goes at the end?',pic:bigText([[sent],['___',ORG]],52),opts:[['.','period'],['?','question mark'],['!','exclamation mark']].map(p=>({h:PS(p[0],p[1]),ok:p[0]===k})),
      right:'Yes! '+({'.':'A period ends a telling sentence.','?':'A question mark ends an asking sentence.','!':'An exclamation mark shows strong feeling.'})[k],hint:'Telling: period. Asking: question mark. Strong feeling: exclamation mark.'};};
  const name=()=>{const k=pick([['.','period','Which mark ends a telling sentence?'],['?','question mark','Which mark ends a question?'],['!','exclamation mark','Which mark shows a strong feeling?']]);
    return {t:'q',say:k[2],text:k[2],opts:[['.','Period'],['?','Question mark'],['!','Exclamation mark']].map(p=>({h:p[1],ok:p[0]===k[0]})),right:'Yes! That is the '+k[1]+'.'};};
  const comma=()=>{const L=pick([['red','blue','green'],['apples','pears','plums'],['cats','dogs','birds'],['hats','socks','shoes']]);
    const good='I like '+L[0]+', '+L[1]+', and '+L[2]+'.',bad='I like '+L[0]+' '+L[1]+' and '+L[2]+'.';
    return {t:'q',say:'Which sentence uses commas correctly in the list?',text:'Which sentence uses <b>commas</b> in the list?',opts:[{h:good,ok:true},{h:bad,ok:false}],right:'Yes! Commas go between the things in a list.'};};
  const quote=()=>{const w=pick([['Mom','Time for bed'],['Dad','Let us go'],['My teacher','Please sit down'],['Grandma','Dinner is ready']]);
    const good=w[0]+' said, “'+w[1]+'.”',bad=w[0]+' said, '+w[1]+'.';
    return {t:'q',say:'Which sentence uses quotation marks correctly?',text:'Which sentence uses <b>quotation marks</b> correctly?',opts:[{h:good,ok:true},{h:bad,ok:false}],right:'Yes! Quotation marks go around the exact words someone says.'};};
  ['end','end','name','end','comma','end','quote','end','name','comma'].forEach(k=>q.push({end,name,comma,quote}[k]()));
  return q;
}
window.LRN.reg('punct',{title:'Punctuation',emoji:'❗',blurb:'Periods, question marks, exclamation marks, commas and quotation marks.',
  learn(){return [
    {t:'info',say:'Punctuation marks are little signs that help us read. They tell us when to stop, ask, or get excited. Let us learn five of them.',text:'Little signs that help us read',pic:bigText([['.  ?  !  ,  “ ”',ORG]],86)},
    {t:'info',say:'A period ends a telling sentence. I like pizza.',text:'<b>Period</b> . ends a telling sentence',pic:bigText([['I like pizza'],['.',ORG]],64)},
    {t:'info',say:'A question mark ends a question, an asking sentence. Do you like pizza?',text:'<b>Question mark</b> ? ends a question',pic:bigText([['Do you like pizza'],['?',ORG]],60)},
    {t:'info',say:'An exclamation mark shows strong feeling, like surprise or excitement. Wow, that is big!',text:'<b>Exclamation mark</b> ! shows strong feeling',pic:bigText([['Wow, that is big'],['!',ORG]],60)},
    {t:'q',say:'What goes at the end? The dog is big.',text:'What goes at the end?',pic:bigText([['The dog is big'],['___',ORG]],56),opts:[{h:PS('.'),ok:true},{h:PS('?'),ok:false},{h:PS('!'),ok:false}],right:'Yes! It is a telling sentence, so it ends with a period.'},
    {t:'q',say:'What goes at the end? Where is my hat?',text:'What goes at the end?',pic:bigText([['Where is my hat'],['___',ORG]],56),opts:[{h:PS('.'),ok:false},{h:PS('?'),ok:true},{h:PS('!'),ok:false}],right:'Yes! It is an asking sentence, so it ends with a question mark.'},
    {t:'q',say:'What goes at the end? We won the game!',text:'What goes at the end?',pic:bigText([['We won the game'],['___',ORG]],56),opts:[{h:PS('.'),ok:false},{h:PS('?'),ok:false},{h:PS('!'),ok:true}],right:'Yes! It shows excitement, so it ends with an exclamation mark.'},
    {t:'info',say:'A comma is a little pause. We put commas between things in a list. I like red, blue, and green.',text:'<b>Comma</b> , is a little pause. Use it in lists.',pic:bigText([['I like red'],[',',ORG],[' blue'],[',',ORG],[' and green.']],52)},
    {t:'info',say:'Quotation marks go around the exact words someone says. Mom said, quote, Time for bed, end quote.',text:'<b>Quotation marks</b> “ ” go around spoken words',pic:bigText([['Mom said, '],['“',ORG],['Time for bed.'],['”',ORG]],50)},
    {t:'q',say:'Which sentence uses commas in the list correctly?',text:'Which sentence uses <b>commas</b> correctly?',opts:[{h:'I like hats, socks, and shoes.',ok:true},{h:'I like hats socks and shoes.',ok:false}],right:'Yes! Commas go between the things in a list.'},
    {t:'q',say:'Which sentence uses quotation marks correctly?',text:'Which uses <b>quotation marks</b> correctly?',opts:[{h:'Dad said, “Let us go.”',ok:true},{h:'Dad said, Let us go.',ok:false}],right:'Yes! The quotation marks go around the words Dad said out loud.'}
  ];},
  quiz:punctQuiz});

/* ================= SIGHT WORDS ================= */
const SIGHT=[['television','📺'],['couch','🛋️'],['basketball','🏀'],['because',''],['through',''],['together','👫'],['different',''],['people','🧑‍🤝‍🧑'],['animal','🐾'],['friend','🤝'],['always',''],['around',''],['answer',''],['enough',''],['great',''],['beautiful','🌸'],['thought',''],['someone',''],['sometimes',''],['wherever',''],['favorite','⭐'],['family','👪'],['important',''],['mountain','⛰️']];
function misspell(w){
  const outs=[];
  for(let t=0;t<30&&outs.length<3;t++){
    let a=w.split(''),i=rnd(1,a.length-2),m=rnd(0,2),x;
    if(m===0){x=a.slice();const tmp=x[i];x[i]=x[i+1]||x[i-1];if(i+1<x.length)x[i+1]=tmp;}
    else if(m===1){x=a.slice();x.splice(i,1);}
    else{x=a.slice();x.splice(i,0,a[i]);}
    const r=x.join('');if(r!==w&&outs.indexOf(r)<0)outs.push(r);
  }
  return outs;
}
const spell=w=>w.toUpperCase().split('').join(', ');
function wordCard(w,e){
  return `<svg viewBox="0 0 800 260" xmlns="http://www.w3.org/2000/svg">${e?`<text x="400" y="110" font-size="100" text-anchor="middle">${e}</text>`:''}<text x="400" y="${e?218:150}" font-size="${w.length>9?84:100}" font-weight="900" fill="${INK}" text-anchor="middle">${w}</text></svg>`;
}
function sightQuiz(){
  const q=[],ws=shuffle(SIGHT);
  const listen=(w)=>({t:'q',say:'Can you find the word?|'+w[0]+'.',text:'Listen. Tap the word you hear.',opts:wordOpts(w[0],SIGHT.map(x=>x[0]),4),right:cap(w[0])+' is correct.',hint:'Tap Hear it to listen again.'});
  const spelled=(w)=>({t:'q',say:'Which one is the correct spelling for the word '+w[0]+'?',text:'Which word is spelled <b>correctly</b>?',pic:w[1]?'<div class="big" style="font-size:clamp(60px,16vmin,130px)">'+w[1]+'</div>':null,opts:[{h:w[0],ok:true}].concat(misspell(w[0]).map(x=>({h:x,ok:false}))),right:cap(w[0])+' is correct. It is spelled '+spell(w[0])+'.'});
  ws.slice(0,10).forEach((w,i)=>q.push(i%2?spelled(w):listen(w)));
  return q;
}
window.LRN.reg('sight',{title:'Sight Words',emoji:'👁️',blurb:'Words to know by sight: television, because, together and more.',
  learn(){return SIGHT.slice(0,12).map(w=>({t:'info',say:w[0]+'. '+spell(w[0])+'. '+w[0]+'.',text:'Read it, spell it, say it!',pic:wordCard(w[0],w[1])}));},
  quiz:sightQuiz});

/* ================= RHYMES / WORD FAMILIES ================= */
const FAM={at:['cat','hat','bat','rat','mat','sat'],an:['can','fan','man','pan','ran','van'],ig:['big','pig','dig','wig','fig'],og:['dog','log','frog','fog'],ot:['hot','pot','dot','not','cot'],un:['sun','run','fun','bun'],ake:['cake','lake','make','take','bake','snake'],ing:['ring','sing','king','wing','swing'],ell:['bell','well','shell','tell'],ight:['light','night','fight','right','tight']};
function rhymeQuiz(){
  const q=[],keys=Object.keys(FAM);
  const rhy=()=>{const k=pick(keys),w=shuffle(FAM[k]);const base=w[0],good=w[1];
    const others=shuffle(keys.filter(x=>x!==k)).slice(0,3).map(x=>pick(FAM[x]));
    return {t:'q',say:'Which word rhymes with '+base+'?',text:'Which word <b>rhymes</b> with <b>'+base+'</b>?',opts:[{h:good,ok:true}].concat(others.map(x=>({h:x,ok:false}))),right:'Yes! '+base+' and '+good+' rhyme. They both end in "'+k+'".',hint:'Rhyming words end with the same sound.'};};
  const odd=()=>{const k=pick(keys),w=shuffle(FAM[k]).slice(0,3);const k2=pick(keys.filter(x=>x!==k));const out=pick(FAM[k2]);
    return {t:'q',say:'Which word does not rhyme with the others? '+w.join(', ')+', '+out,text:'Which word does <b>not</b> rhyme?',opts:w.map(x=>({h:x,ok:false})).concat([{h:out,ok:true}]),right:'Yes! '+out+' does not rhyme with '+w.join(', ')+'.',hint:'Say the words out loud. Which one sounds different at the end?'};};
  const fam=()=>{const k=pick(keys);const w=pick(FAM[k]);
    return {t:'q',say:'Which word family does the word '+w+' belong to?',text:'Which word family does the word <b>'+w+'</b> belong to?',opts:wordOpts('-'+k,keys.map(x=>'-'+x),4),right:'Yes! '+w+' is in the -'+k+' family.',hint:'Look at the last letters of the word.'};};
  ['rhy','rhy','odd','fam','rhy','odd','fam','rhy','odd','fam'].forEach(k=>q.push({rhy,odd,fam}[k]()));
  return q;
}
window.LRN.reg('rhyme',{title:'Rhymes',emoji:'🎵',blurb:'Words that sound the same at the end, and word families.',
  learn(){return [
    {t:'info',say:'Rhyming words sound the same at the end. Cat and hat rhyme. Listen: cat, hat.',text:'<b>Cat</b> and <b>hat</b> rhyme',pic:emo([['🐱','cat'],['🎩','hat']])},
    {t:'info',say:'Dog and log rhyme. Bee and tree rhyme. Sun and bun rhyme.',text:'More rhymes',pic:emo([['🐶','dog'],['🪵','log'],['🐝','bee'],['🌳','tree']],60)},
    {t:'q',say:'Which word rhymes with cat?',text:'Which word rhymes with <b>cat</b>?',opts:[{h:'hat',ok:true},{h:'dog',ok:false},{h:'sun',ok:false}],right:'Yes! Cat and hat rhyme.'},
    {t:'info',say:'Words that end with the same letters are a word family. Cat, hat, bat, and rat are in the A T family. They all end with A T.',text:'The <b>-at</b> family',pic:emo([['🐱','cat'],['🎩','hat'],['🦇','bat'],['🐀','rat']],60)},
    {t:'info',say:'Sun, run, fun, and bun are in the U N family. They all end with U N.',text:'The <b>-un</b> family',pic:emo([['☀️','sun'],['🏃','run'],['🎉','fun'],['🍞','bun']],60)},
    {t:'q',say:'Which word does not rhyme with the others? cat, hat, dog',text:'Which word does <b>not</b> rhyme?',opts:[{h:'cat',ok:false},{h:'hat',ok:false},{h:'dog',ok:true}],right:'Yes! Dog does not rhyme with cat and hat.'},
    {t:'q',say:'Which word family does the word pig belong to?',text:'Which word family does the word <b>pig</b> belong to?',opts:[{h:'-ig',ok:true},{h:'-at',ok:false},{h:'-un',ok:false}],right:'Yes! Pig is in the -ig family, with big, dig, and wig.'}
  ];},
  quiz:rhymeQuiz});

/* ================= WORD PROBLEMS ================= */
const THINGS=[['🍎','apples'],['⚽','balls'],['🚗','cars'],['🍪','cookies'],['🐟','fish'],['📚','books'],['⭐','stars'],['🎈','balloons'],['🐦','birds'],['🍓','strawberries']];
const KIDS=['Havoc','Haven','Mom','Dad','Max','Ava','Leo','Mia'];
function itemRow(e,n,x0,y,gone,sz,bg){
  sz=sz||44;let s='';
  const per=Math.min(n,10),xs=(520-per*sz)/2;
  for(let i=0;i<n;i++){const x=xs+(i%10)*sz,yy=y+Math.floor(i/10)*(sz+4);
    if(bg)s+=`<circle cx="${x+(sz-6)*.5}" cy="${yy-(sz-6)*.36}" r="${(sz-6)*.58}" fill="${bg}"/>`;
    s+=`<text x="${x}" y="${yy}" font-size="${sz-6}" opacity="${i>=n-(gone||0)?.22:1}">${e}</text>`;
    if(i>=n-(gone||0))s+=`<line x1="${x}" y1="${yy-sz+10}" x2="${x+sz-8}" y2="${yy+2}" stroke="#dc2626" stroke-width="6" stroke-linecap="round"/>`;}
  return s;
}
function wpPic(e,a,b,kind){
  const sz=a+b>14?36:44;
  if(kind==='total')return `<svg viewBox="0 0 520 ${(a>10||b>10)?170:130}" xmlns="http://www.w3.org/2000/svg">${itemRow(e,a,8,sz+6,0,sz,'#fca5a5')}${itemRow(e,b,8,sz+6+(Math.ceil(a/10)*(sz+4))+8,0,sz,'#93c5fd')}</svg>`; // red group on red discs, blue group on blue discs
  if(kind==='add')return `<svg viewBox="0 0 520 ${(a>10||b>10)?150:110}" xmlns="http://www.w3.org/2000/svg">${itemRow(e,a,8,sz+6,0,sz)}${itemRow(e,b,8,sz+6+(Math.ceil(a/10)*(sz+4))+8,0,sz)}</svg>`;
  if(kind==='sub')return `<svg viewBox="0 0 520 ${a>10?130:90}" xmlns="http://www.w3.org/2000/svg">${itemRow(e,a,8,sz+6,b,sz)}</svg>`;
  return `<svg viewBox="0 0 520 ${(a>10||b>10)?170:130}" xmlns="http://www.w3.org/2000/svg">${itemRow(e,a,8,sz+6,0,sz)}${itemRow(e,b,8,sz+6+(Math.ceil(a/10)*(sz+4))+10,0,sz)}</svg>`;
}
function wpOpts(ans,wrongSwap){
  const pool=uniq([ans+1,ans-1,ans+2,ans-2,wrongSwap,ans+10,ans-10].filter(v=>v!==ans&&v>=0));
  return shuffle([{h:String(ans),ok:true}].concat(shuffle(pool).slice(0,3).map(v=>({h:String(v),ok:false}))));
}
function wpQ(kind){
  const th=pick(THINGS),e=th[0],nm=th[1],who=pick(KIDS),who2=pick(KIDS.filter(k=>k!==who));
  let a,b,ans,text,hint,right;
  if(kind==='add'){a=rnd(3,12);b=rnd(2,9);ans=a+b;text=`${who} has ${a} ${nm}. ${who2} gives ${who==='Mom'||who==='Mia'||who==='Ava'?'her':'him'} ${b} more. How many ${nm} does ${who} have now?`;right=`Yes! ${a} + ${b} = ${ans}.`;hint='More means we put together. Add the two numbers.';return {t:'q',say:text,text:text,pic:wpPic(e,a,b,'add'),opts:wpOpts(ans,Math.abs(a-b)),right,hint};}
  if(kind==='sub'){a=rnd(8,18);b=rnd(2,Math.min(9,a-1));ans=a-b;text=`${who} has ${a} ${nm}. ${who} gives away ${b}. How many ${nm} are left?`;right=`Yes! ${a} − ${b} = ${ans}.`;hint='Gives away means take away. Subtract.';return {t:'q',say:text,text:text,pic:wpPic(e,a,b,'sub'),opts:wpOpts(ans,a+b),right,hint};}
  if(kind==='total'){a=rnd(3,10);b=rnd(3,10);ans=a+b;text=`There are ${a} red ${nm} and ${b} blue ${nm}. How many ${nm} in all?`;right=`Yes! ${a} + ${b} = ${ans} in all.`;hint='In all means add them together.';return {t:'q',say:text,text:text,pic:wpPic(e,a,b,'total'),opts:wpOpts(ans,Math.abs(a-b)),right,hint};}
  a=rnd(8,15);b=rnd(3,a-2);ans=a-b;text=`${who} has ${a} ${nm}. ${who2} has ${b} ${nm}. How many more does ${who} have?`;right=`Yes! ${a} − ${b} = ${ans} more.`;hint='How many more means compare. Subtract the smaller from the bigger.';return {t:'q',say:text,text:text,pic:wpPic(e,a,b,'cmp'),opts:wpOpts(ans,a+b),right,hint};
}
function wpQuiz(){return ['add','sub','total','cmp','add','sub','total','cmp','add','sub'].map(wpQ);}
window.LRN.reg('wordprob',{title:'Word Problems',emoji:'🧩',blurb:'Read the story, find the numbers, then add or subtract.',
  learn(){return [
    {t:'info',say:'A word problem is a little math story. Read it slowly. Find the numbers. Then ask: are we putting things together, or taking some away?',text:'1) Read  2) Find the numbers  3) Add or subtract',pic:emo([['📖','read'],['🔢','numbers'],['➕','or ➖']],64)},
    {t:'info',say:'Clue words help! In all, altogether, and more mean add. Left, gives away, and fewer mean subtract.',text:'<b>Add:</b> in all, more, altogether<br><b>Subtract:</b> left, gives away, fewer',pic:`<svg viewBox="0 0 700 170" xmlns="http://www.w3.org/2000/svg"><text x="170" y="75" font-size="80" font-weight="900" fill="#16a34a" text-anchor="middle">+</text><text x="170" y="130" font-size="28" font-weight="900" fill="${INK}" text-anchor="middle">in all, more</text><text x="530" y="75" font-size="80" font-weight="900" fill="${ORG}" text-anchor="middle">−</text><text x="530" y="130" font-size="28" font-weight="900" fill="${INK}" text-anchor="middle">left, gives away</text></svg>`},
    {t:'q',say:'Havoc has 5 apples. Haven gives him 3 more. How many apples does Havoc have now?',text:'Havoc has 5 apples. Haven gives him 3 more. How many apples does Havoc have now?',pic:wpPic('🍎',5,3,'add'),opts:[{h:'8',ok:true},{h:'2',ok:false},{h:'7',ok:false},{h:'9',ok:false}],right:'Yes! More means put together. 5 + 3 = 8.',hint:'More means add.'},
    {t:'q',say:'Haven has 9 cookies. She eats 4. How many cookies are left?',text:'Haven has 9 cookies. She eats 4. How many cookies are left?',pic:wpPic('🍪',9,4,'sub'),opts:[{h:'5',ok:true},{h:'13',ok:false},{h:'4',ok:false},{h:'6',ok:false}],right:'Yes! Left means take away. 9 − 4 = 5.',hint:'Left means subtract. See the crossed out cookies?'},
    {t:'q',say:'There are 6 red balloons and 7 blue balloons. How many balloons in all?',text:'There are 6 red balloons and 7 blue balloons. How many balloons in all?',pic:wpPic('🎈',6,7,'total'),opts:[{h:'13',ok:true},{h:'1',ok:false},{h:'12',ok:false},{h:'14',ok:false}],right:'Yes! In all means add. 6 + 7 = 13.',hint:'In all means add.'},
    wpQ('add'),wpQ('sub'),wpQ('cmp')
  ];},
  quiz:wpQuiz});
})();
