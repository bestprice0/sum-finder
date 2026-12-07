/* Sum Finder lesson engine. Lessons register themselves with LRN.reg(id, def). Opened from the home cards: openLearn(id). */
(function(){
'use strict';
if(window.LRN)return;
const store={
  get(k,d){try{const v=localStorage.getItem(k);return v===null?d:JSON.parse(v);}catch(e){return d;}},
  set(k,v){try{localStorage.setItem(k,JSON.stringify(v));}catch(e){}}
};
const rnd=(a,b)=>a+Math.floor(Math.random()*(b-a+1));
const pick=a=>a[rnd(0,a.length-1)];
function shuffle(a){a=a.slice();for(let i=a.length-1;i>0;i--){const j=rnd(0,i);const t=a[i];a[i]=a[j];a[j]=t;}return a;}
const LESSONS={};

/* ---------- sound + voice ---------- */
let ac=null,enV=null;
function tone(f,t,d,type,vol){
  try{const o=ac.createOscillator(),g=ac.createGain();o.type=type||'sine';o.frequency.value=f;
    g.gain.setValueAtTime(vol||.18,ac.currentTime+t);g.gain.exponentialRampToValueAtTime(.001,ac.currentTime+t+d);
    o.connect(g);g.connect(ac.destination);o.start(ac.currentTime+t);o.stop(ac.currentTime+t+d+.02);}catch(e){}
}
function sfx(k){
  if(!store.get('sf-sound',true))return;
  try{ac=ac||new (window.AudioContext||window.webkitAudioContext)();if(ac.state==='suspended')ac.resume();
    if(k==='ok'){tone(660,0,.14);tone(880,.12,.2);}
    else if(k==='bad'){tone(200,0,.25,'sawtooth',.12);}
    else if(k==='win'){[523,659,784,1047].forEach((f,i)=>tone(f,i*.11,.24));}
  }catch(e){}
}
function pickEn(){
  try{const vs=speechSynthesis.getVoices().filter(v=>/^en/i.test(v.lang));let best=null,bs=-1;
    for(const v of vs){let sc=0;const n=v.name||'';
      if(/siri/i.test(n)&&/(voice\s*)?4\b/i.test(n))sc+=100;else if(/siri/i.test(n))sc+=40;
      if(/^en[-_]US$/i.test(v.lang))sc+=10;if(/premium|enhanced/i.test(n))sc+=30;
      if(sc>bs){bs=sc;best=v;}}
    enV=best;}catch(e){}
}
try{speechSynthesis.onvoiceschanged=pickEn;}catch(e){}
const clean=t=>String(t).replace(/¢/g,' cents').replace(/&/g,' and ').replace(/\s+/g,' ').trim();
let sayTok=0;
function say(t){
  if(!t||!store.get('sf-sound',true)||!store.get('sf-voice',true))return;
  try{const ss=window.speechSynthesis;if(!ss)return;if(!enV)pickEn();
    const tok=++sayTok;
    if(ss.speaking||ss.pending)ss.cancel();
    // a "|" in a line means: say the first part, wait about two seconds, then say the next part
    const parts=String(t).split('|').map(clean).filter(Boolean);
    const run=i=>{if(tok!==sayTok||i>=parts.length)return;
      const u=new SpeechSynthesisUtterance(parts[i]);u.lang='en-US';if(enV)u.voice=enV;u.rate=.9;u.volume=1;
      if(i+1<parts.length){let nx=false;const go=()=>{if(nx)return;nx=true;setTimeout(()=>run(i+1),1900);};u.onend=go;u.onerror=go;}
      ss.speak(u);};
    run(0);}catch(e){}
}
function hush(){try{sayTok++;window.speechSynthesis.cancel();}catch(e){}}

/* ---------- screen ---------- */
const CSS=`
#lrn{position:fixed;inset:0;z-index:40;display:none;flex-direction:column;align-items:center;gap:clamp(6px,1.4vh,14px);padding:calc(env(safe-area-inset-top) + 12px) 14px calc(env(safe-area-inset-bottom) + 12px);background:linear-gradient(180deg,#ffd51a 0%,#27cdf2 62%,#f05fa0 100%);color:#14315e;font-family:-apple-system,"SF Pro Rounded","Segoe UI",system-ui,Roboto,Arial,sans-serif;-webkit-user-select:none;user-select:none;-webkit-tap-highlight-color:transparent;touch-action:manipulation;overflow:hidden}
#lrn.on{display:flex}
#lrn *{box-sizing:border-box}
#lrn button{font:inherit;color:inherit;cursor:pointer;border:0}
.lr-top{width:min(96vw,900px);display:flex;align-items:center;gap:10px}
.lr-back{width:48px;height:48px;border-radius:50%;background:#fff;box-shadow:0 5px 0 rgba(0,0,0,.2);font-size:26px;font-weight:900;color:#4f46e5}
.lr-title{flex:1;font-size:clamp(22px,4vmin,34px);font-weight:900;color:#fff;text-shadow:0 3px 0 rgba(20,49,94,.35)}
.lr-step{background:#fff;border-radius:16px;padding:6px 14px;font-weight:900;font-size:clamp(14px,2.4vmin,20px);box-shadow:0 4px 0 rgba(0,0,0,.2)}
.lr-prompt{width:min(96vw,900px);background:#fff;border:3px solid #ff9a00;border-radius:20px;padding:10px 16px;font-weight:900;font-size:clamp(17px,3vmin,27px);text-align:center;line-height:1.25;box-shadow:0 5px 0 rgba(0,0,0,.18)}
.lr-pic{flex:1;min-height:0;width:min(96vw,900px);background:#fff;border-radius:26px;box-shadow:0 8px 0 rgba(0,0,0,.2);display:flex;align-items:center;justify-content:center;overflow:hidden;padding:8px}
.lr-pic>svg,.lr-pic>div.big{max-width:100%;max-height:100%;width:100%;height:100%}
.lr-pic .big{display:flex;align-items:center;justify-content:center;font-size:clamp(70px,22vmin,200px)}
.lr-opts{width:min(96vw,900px);display:flex;flex-wrap:wrap;gap:clamp(8px,1.8vmin,16px);justify-content:center;align-items:stretch}
#lrn .lr-opt{flex:1 1 clamp(150px,28%,300px);max-width:380px;min-height:clamp(76px,14vmin,130px);background:#fff;border-radius:22px;box-shadow:0 7px 0 rgba(0,0,0,.22);font-weight:900;font-size:clamp(26px,5.4vmin,54px);line-height:1.15;text-align:center;overflow-wrap:anywhere;padding:10px 16px;box-sizing:border-box;display:flex;align-items:center;justify-content:center;gap:6px}
.lr-opt svg{width:100%;max-height:clamp(70px,18vmin,150px);height:auto}
#lrn.nopic .lr-opts{flex:1;align-content:center}
#lrn.nopic .lr-opt{min-height:clamp(100px,18vmin,170px);font-size:clamp(30px,6.4vmin,60px)}
.lr-opt.pic{padding:6px}
.lr-opt.wide{flex:1 1 28%;max-width:none}
.lr-opt.wide svg{max-height:clamp(120px,30vmin,300px)}
.lr-opt:active{transform:translateY(3px);box-shadow:0 4px 0 rgba(0,0,0,.22)}
.lr-opt.good{background:#86efac;outline:5px solid #16a34a}
.lr-opt.bad{background:#fecaca;opacity:.55;outline:4px solid #dc2626}
.lr-opt.big1{flex:1 1 60%;max-width:420px}
.lr-msg{min-height:1.5em;width:min(96vw,900px);text-align:center;font-weight:900;font-size:clamp(16px,2.8vmin,24px);color:#fff;text-shadow:0 2px 0 rgba(20,49,94,.45)}
.lr-msg.good{color:#fff;background:#16a34a;border-radius:16px;padding:6px 12px;text-shadow:none}
.lr-btns{display:flex;gap:12px;justify-content:center;min-height:56px}
.lr-go{background:#ff9a00;color:#fff;border-radius:22px;padding:12px 34px;font-weight:900;font-size:clamp(20px,3.6vmin,32px);box-shadow:0 7px 0 #b86a00}
.lr-go:active{transform:translateY(3px);box-shadow:0 4px 0 #b86a00}
.lr-hear{background:rgba(255,255,255,.7);border-radius:22px;padding:12px 20px;font-weight:900;font-size:clamp(16px,2.8vmin,24px);box-shadow:0 5px 0 rgba(0,0,0,.18)}
.lr-gone{display:none!important}
.lr-sh{animation:lrsh .35s}
@keyframes lrsh{0%,100%{transform:translateX(0)}25%{transform:translateX(-8px)}75%{transform:translateX(8px)}}
.fr{display:inline-flex;flex-direction:column;align-items:center;line-height:1.05;font-weight:900;vertical-align:middle}
.fr b{font-weight:900;padding:0 8px}.fr i{display:block;height:4px;width:100%;background:currentColor;border-radius:2px;margin:2px 0}
.lr-build{width:100%;display:flex;flex-direction:column;align-items:center;gap:8px}
.lr-total{background:#fff;border-radius:18px;padding:4px 22px;font-weight:900;font-size:clamp(26px,5vmin,44px);min-width:140px;text-align:center}
.lr-tray{min-height:54px;width:100%;display:flex;gap:4px;justify-content:center;flex-wrap:wrap}
.lr-tray svg{width:clamp(38px,8vmin,64px);height:auto}
.lr-row{display:flex;gap:10px;flex-wrap:wrap;justify-content:center;width:100%}
.lr-sm{background:#fff;border-radius:18px;box-shadow:0 5px 0 rgba(0,0,0,.2);font-weight:900;font-size:clamp(16px,3vmin,26px);padding:8px 16px;min-height:52px;display:flex;align-items:center;justify-content:center;gap:6px}
.lr-sm svg{width:clamp(44px,9vmin,70px);height:auto}
.lr-sm:active{transform:translateY(3px)}
.lr-conf{position:fixed;inset:0;pointer-events:none;z-index:50;overflow:hidden}
.lr-conf i{position:absolute;top:-20px;width:12px;height:18px;border-radius:3px;animation:lrfall 2.6s linear forwards}
@keyframes lrfall{to{transform:translateY(110vh) rotate(540deg);opacity:.9}}
.lr-stars{font-size:clamp(40px,10vmin,90px);letter-spacing:6px}
@media (prefers-reduced-motion:reduce){#lrn *{animation:none!important}}
`;
let root=null,S=null;
const $=s=>root.querySelector(s);
function build(){
  if(root)return;
  const st=document.createElement('style');st.textContent=CSS;document.head.appendChild(st);
  root=document.createElement('div');root.id='lrn';
  root.innerHTML=`<div class="lr-top"><button class="lr-back" id="lrBack" aria-label="Back">&#8592;</button><div class="lr-title" id="lrTitle"></div><div class="lr-step" id="lrStep"></div></div>
<div class="lr-prompt" id="lrPrompt"></div><div class="lr-pic" id="lrPic"></div><div class="lr-opts" id="lrOpts"></div><div class="lr-msg" id="lrMsg"></div>
<div class="lr-btns"><button class="lr-hear" id="lrHear">&#128266; Hear it</button><button class="lr-go lr-gone" id="lrGo">Got it &#9654;</button></div><div class="lr-conf" id="lrConf"></div>`;
  document.body.appendChild(root);
  $('#lrBack').addEventListener('click',()=>{if(S&&S.mode&&S.mode!=='menu'){menu();}else close();});
  $('#lrHear').addEventListener('click',()=>{if(S&&S.say)say(S.say);});
  $('#lrGo').addEventListener('click',()=>{if(S&&S.onGo)S.onGo();});
}
function close(){hush();stopT();if(window.SFV)SFV.idx=-1;if(root)root.classList.remove('on');S=null;}
let timers=[];
function addT(id){timers.push(id);return id;}
function stopT(){timers.forEach(clearInterval);timers.forEach(clearTimeout);timers=[];}
function confetti(){
  const c=['#fde047','#22c55e','#38bdf8','#f472b6','#fb923c','#a78bfa'];
  $('#lrConf').innerHTML=Array.from({length:70},()=>`<i style="left:${rnd(0,100)}%;background:${c[rnd(0,5)]};animation-delay:${(Math.random()*.8).toFixed(2)}s;animation-duration:${(2+Math.random()*1.6).toFixed(2)}s"></i>`).join('');
  setTimeout(()=>{if(root)$('#lrConf').innerHTML='';},4500);
}
function paint(o){
  stopT();
  $('#lrTitle').textContent=S.L.emoji+' '+S.L.title;
  $('#lrStep').textContent=o.step||'';
  $('#lrStep').style.display=o.step?'':'none';
  $('#lrPrompt').innerHTML=o.text||'';
  $('#lrPrompt').style.display=o.text?'':'none';
  const pic=$('#lrPic');
  pic.onpointerdown=pic.onpointermove=pic.onpointerup=pic.onpointercancel=null;pic.style.touchAction='';pic.style.cursor='';
  root.classList.toggle('nopic',!o.pic);
  if(o.pic){pic.style.display='';pic.innerHTML=typeof o.pic==='function'?o.pic():o.pic;}else{pic.style.display='none';pic.innerHTML='';}
  const op=$('#lrOpts');op.innerHTML='';
  const m=$('#lrMsg');m.textContent=o.msg||'';m.className='lr-msg';
  const g=$('#lrGo');g.classList.toggle('lr-gone',!o.go);if(o.go){g.innerHTML=o.go;}
  S.onGo=o.onGo||null;S.say=o.say||'';
  $('#lrHear').classList.toggle('lr-gone',!o.say);
  return op;
}
/* ---------- menu ---------- */
function menu(){
  hush();
  S.mode='menu';
  const L=S.L,best=store.get('sf-L-'+L.id+'-best',null);
  const op=paint({text:L.blurb||'',pic:'<div class="big">'+L.emoji+'</div>',say:L.title});
  const b1=btn('&#128214; Learn it','lr-opt');b1.onclick=()=>startLearn();
  const b2=btn('&#11088; Quiz me'+(best!==null?'<br><small style="font-size:.6em">best '+best+'/10</small>':''),'lr-opt');b2.onclick=()=>startQuiz();
  op.appendChild(b1);op.appendChild(b2);
  say('Let us learn about '+L.title+'.');
}
function fitOpts(op){
  const bs=[].slice.call(op.querySelectorAll('.lr-opt')).filter(b=>!b.querySelector('svg')&&!/\s/.test(b.textContent.trim()));
  if(!bs.length)return;
  let fs=Math.min.apply(null,bs.map(b=>parseFloat(getComputedStyle(b).fontSize)));
  const over=b=>{const cs=getComputedStyle(b),r=document.createRange();r.selectNodeContents(b);return r.getBoundingClientRect().width>b.clientWidth-parseFloat(cs.paddingLeft)-parseFloat(cs.paddingRight)-2;};
  bs.forEach(b=>{b.style.whiteSpace='nowrap';b.style.fontSize=fs+'px';});
  let n=0;while(bs.some(over)&&fs>14&&n++<60){fs-=2;bs.forEach(b=>b.style.fontSize=fs+'px');}
}
function armAuto(adv,idx){
  const SS=S;if(!SS||!SS.quiz)return;clearTimeout(SS.autoT);
  SS.autoT=setTimeout(()=>{if(S===SS&&S.i===idx&&S.onGo===adv&&S.mode==='quiz')adv();},5000);
}
function btn(h,c){const b=document.createElement('button');b.className=c;b.innerHTML=h;return b;}
/* ---------- steps ---------- */
function runSteps(steps,quiz){
  S.steps=steps;S.i=0;S.score=0;S.quiz=quiz;S.mode=quiz?'quiz':'learn';
  showStep();
}
function showStep(){
  hush();if(S)clearTimeout(S.autoT);
  $('#lrConf').innerHTML='';
  const st=S.steps[S.i];
  /* two-voice lessons: one voice per step (question, hint, right and wrong all use it); the voice alternates from step to step */
  if(window.SFV){if(S.L&&S.L.alt){S.vi=(S.vi==null?(Math.random()<.5?0:1):1-S.vi);SFV.idx=S.vi;}else SFV.idx=-1;}
  if(!st){return quizDone();}
  const n=S.steps.length,label=(S.quiz?'Question ':'')+(S.i+1)+'/'+n;
  const adv=()=>{clearTimeout(S.autoT);S.i++;if(S.i>=S.steps.length){S.quiz?quizDone():learnDone();}else showStep();};
  if(st.t==='info'){
    paint({step:label,text:st.text||st.say,pic:st.pic,say:st.say,go:'Got it &#9654;',onGo:adv});
    setTimeout(()=>say(st.say),150);
    if(st.after)st.after($('#lrPic'),addT);
    return;
  }
  const wrong=[];let done=false;
  if(st.t==='q'){
    const op=paint({step:label,text:st.text||st.say,pic:st.pic,say:st.say});
    const wide=st.opts.length<=3&&st.opts.every(o=>/^\s*<svg/.test(o.h));
    shuffle(st.opts).forEach(o=>{
      const b=btn(o.h,'lr-opt'+(/^\s*<svg/.test(o.h)?' pic':'')+(wide?' wide':''));
      b.onclick=()=>{
        if(done||b.classList.contains('bad'))return;
        if(o.ok){
          done=true;b.classList.add('good');sfx('ok');
          if(S.quiz&&!wrong.length)S.score++;
          const m=$('#lrMsg');m.textContent=st.right||'Yes! That is right!';m.className='lr-msg good';
          say(st.right||'Yes! That is right!');
          const g=$('#lrGo');g.classList.remove('lr-gone');g.innerHTML=(S.i>=S.steps.length-1?'Finish':'Next')+' &#9654;';S.onGo=adv;armAuto(adv,S.i);
        }else{
          b.classList.add('bad');wrong.push(1);sfx('bad');b.classList.add('lr-sh');
          const t=st.hint||'Not quite. Try again!';$('#lrMsg').textContent=t;say(t);
        }
      };
      op.appendChild(b);
    });
    requestAnimationFrame(()=>fitOpts(op));setTimeout(()=>fitOpts(op),300);
    setTimeout(()=>say(st.say),150);
    return;
  }
  if(st.t==='custom'){ // custom(ctx) draws into the opts area and calls ctx.right() when solved, ctx.wrong(msg) on a miss
    const op=paint({step:label,text:st.text||st.say,pic:st.pic,say:st.say});
    const ctx={op,pic:$('#lrPic'),addT,rnd,
      wrong(t){wrong.push(1);sfx('bad');$('#lrMsg').textContent=t||'Not quite. Try again!';say(t||'Not quite. Try again!');},
      right(t){if(done)return;done=true;sfx('ok');if(S.quiz&&!wrong.length)S.score++;const m=$('#lrMsg');m.textContent=t||'Yes! That is right!';m.className='lr-msg good';say(t||'Yes! That is right!');
        const g=$('#lrGo');g.classList.remove('lr-gone');g.innerHTML=(S.i>=S.steps.length-1?'Finish':'Next')+' &#9654;';S.onGo=adv;armAuto(adv,S.i);}};
    st.draw(ctx);
    setTimeout(()=>say(st.say),150);
  }
}
function learnDone(){
  S.mode='done';
  store.set('sf-L-'+S.L.id+'-learned',true);
  const op=paint({text:'&#127881; You finished the lesson!',pic:'<div class="big">&#11088;</div>',say:'Great job! You finished the lesson. Now try the quiz!'});
  const b1=btn('&#11088; Quiz me','lr-opt');b1.onclick=()=>startQuiz();
  const b2=btn('&#128214; Learn again','lr-opt');b2.onclick=()=>startLearn();
  op.appendChild(b1);op.appendChild(b2);
  say('Great job! You finished the lesson. Now try the quiz!');confetti();sfx('win');
}
function quizDone(){
  S.mode='done';
  const sc=S.score,n=S.steps.length,old=store.get('sf-L-'+S.L.id+'-best',null);
  if(old===null||sc>old)store.set('sf-L-'+S.L.id+'-best',sc);
  const stars=sc>=n*.9?3:sc>=n*.7?2:sc>=n*.4?1:0;
  const msg='You got '+sc+' out of '+n+'!';
  const op=paint({text:msg,pic:'<div class="big"><span class="lr-stars">'+'&#11088;'.repeat(stars)+'&#9734;'.repeat(3-stars)+'</span></div>',say:msg+(stars>=2?' Awesome!':' Keep practicing!')});
  const b1=btn('&#128260; Play again','lr-opt');b1.onclick=()=>startQuiz();
  const b2=btn('&#128214; Learn it','lr-opt');b2.onclick=()=>startLearn();
  op.appendChild(b1);op.appendChild(b2);
  say(msg+(stars>=2?' Awesome!':' Keep practicing!'));
  if(stars>=2){confetti();sfx('win');}else sfx('ok');
}
function startLearn(){runSteps(S.L.learn(),false);}
function startQuiz(){runSteps(S.L.quiz(),true);}
function open(id){
  const L=LESSONS[id];if(!L){return;}
  build();S={L,mode:'menu',i:0};root.classList.add('on');menu();
}
window.LRN={reg(id,def){def.id=id;LESSONS[id]=def;},rnd,pick,shuffle,btn,sfx,say,store,open};
window.openLearn=open;
})();
