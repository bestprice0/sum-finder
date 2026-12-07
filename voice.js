/* Recorded voice clips for Sum Finder. Plays a clip when the app speaks a line that has one; otherwise the iPad voice speaks it. */
(function(){
'use strict';
var ss=window.speechSynthesis;if(!ss)return;
var CLIPS={},clipEl=null,clipTok=0,unlocked=false;
var key=function(t){return String(t||'').toLowerCase().replace(/[^a-z0-9]/g,'');};
var PACK={};
var compose=(function(){var root={};
/* Builds a spoken line out of short recorded pieces when there is no recording of the whole line.
   compose(text) -> list of pieces [{k:lookup text, t:spoken text}] or null. */
(function(root){
'use strict';
var ONES=['zero','one','two','three','four','five','six','seven','eight','nine','ten','eleven','twelve','thirteen','fourteen','fifteen','sixteen','seventeen','eighteen','nineteen'];
var TENS=['','','twenty','thirty','forty','fifty','sixty','seventy','eighty','ninety'];
function nw(n){n=+n;if(n<20)return ONES[n];if(n===100)return 'one hundred';var t=TENS[Math.floor(n/10)],o=n%10;return o?t+'-'+ONES[o]:t;}
function P(t,k){return {k:k||t,t:t};}
function N(n){return {k:'num '+(+n),t:nw(n)+','};}
function MIN(m){m=+m;if(m===0)return [P("o'clock")];if(m<10)return [P('oh'),N(m)];return [N(m)];}
var ENDS={at:'at',an:'an',ig:'ig',og:'og',ot:'ot',un:'un',ake:'ake',ing:'ing',ell:'ell',ight:'ite'};
function E(e){return {k:'ending '+e,t:ENDS[e]||e};}
function W(w){return {k:'word '+w,t:w};}
function L(s){return s.split(/\s*,\s*(?:and\s+)?/).filter(Boolean);}
var R=[
 [/^Which word rhymes with (\w+)\?$/,function(m){return [P('Which word rhymes with'),W(m[1])];}],
 [/^Which word does not rhyme with the others\? (.+)$/,function(m){return [P('Which word does not rhyme with the others')].concat(L(m[1]).map(W));}],
 [/^Yes! (\w+) and (\w+) rhyme\. They both end in "(\w+)"\.$/,function(m){return [P('Yes!'),W(m[1]),P('and'),W(m[2]),P('rhyme.'),P('They both end in'),E(m[3])];}],
 [/^Yes! (\w+) does not rhyme with (.+)\.$/,function(m){return [P('Yes!'),W(m[1]),P('does not rhyme with')].concat(L(m[2]).map(W));}],
 [/^Which word family does the word (\w+) belong to\?$/,function(m){return [P('Which word family does the word'),W(m[1]),P('belong to?')];}],
 [/^Yes! (\w+) is in the -(\w+) family\.$/,function(m){return [P('Yes!'),W(m[1]),P('is in the'),E(m[2]),P('family.')];}],
 [/^There are (\d+) red (\w+) and (\d+) blue \2\. How many \2 in all\?$/,function(m){return [P('There are'),N(m[1]),P('red '+m[2]+' and'),N(m[3]),P('blue '+m[2]+'.'),P('How many '+m[2]+' in all?')];}],
 [/^(\w+) has (\d+) (\w+)\. \1 gives away (\d+)\. How many \3 are left\?$/,function(m){return [P(m[1]+' has'),N(m[2]),P(m[3]+'.'),P(m[1]+' gives away'),N(m[4]),P('How many '+m[3]+' are left?')];}],
 [/^(\w+) has (\d+) (\w+)\. (\w+) has (\d+) \3\. How many more does \1 have\?$/,function(m){return [P(m[1]+' has'),N(m[2]),P(m[3]+'.'),P(m[4]+' has'),N(m[5]),P(m[3]+'.'),P('How many more does'),P(m[1]+' have?')];}],
 [/^(\w+) has (\d+) (\w+)\. (\w+) gives (him|her) (\d+) more\. How many \3 does \1 have now\?$/,function(m){return [P(m[1]+' has'),N(m[2]),P(m[3]+'.'),P(m[4]+' gives '+m[5]),N(m[6]),P('more.'),P('How many '+m[3]+' does'),P(m[1]+' have now?')];}],
 [/^Yes! (\d+) \+ (\d+) = (\d+)( in all)?\.$/,function(m){var a=[P('Yes!'),N(m[1]),P('plus'),N(m[2]),P('equals'),N(m[3])];if(m[4])a.push(P('in all.'));return a;}],
 [/^Yes! (\d+) − (\d+) = (\d+)( more)?\.$/,function(m){var a=[P('Yes!'),N(m[1]),P('minus'),N(m[2]),P('equals'),N(m[3])];if(m[4])a.push(P('more.'));return a;}],
 [/^Yes! (\d+) cents is more than (\d+)\.$/,function(m){return [P('Yes!'),N(m[1]),P('cents is more than'),N(m[2])];}],
 [/^Make (\d+) cents\. Tap the coins to add them up\.$/,function(m){return [P('Make'),N(m[1]),P('cents.'),P('Tap the coins to add them up.')];}],
 [/^Yes! Count from the biggest coin: ([\d, ]+)\. That is (\d+) cents!$/,function(m){return [P('Yes!'),P('Count from the biggest coin')].concat(m[1].split(/\s*,\s*/).map(N),[P('That is'),N(m[2]),P('cents!')]);}],
 [/^Yes! It is (\d+):(\d+)\.$/,function(m){return [P('Yes!'),P('It is'),N(m[1])].concat(MIN(m[2]));}],
 [/^Yes! That clock shows (\d+):(\d+)\.$/,function(m){return [P('Yes!'),P('That clock shows'),N(m[1])].concat(MIN(m[2]));}],
 [/^Which clock shows (\d+) (oh )?(\d+)\?$/,function(m){return [P('Which clock shows'),N(m[1])].concat(m[2]?[P('oh'),N(m[3])]:MIN(m[3]));}],
 [/^Which clock shows (\d+) o'clock\?$/,function(m){return [P('Which clock shows'),N(m[1]),P("o'clock?")];}],
 [/^Which clock shows (quarter past|quarter to|half past) (\d+)\?$/,function(m){return [P('Which clock shows '+m[1]),N(m[2])];}],
 [/^Set the clock to (\d+) (oh )?(\d+)\. Use the buttons to move the hands\.$/,function(m){return [P('Set the clock to'),N(m[1])].concat(m[2]?[P('oh'),N(m[3])]:MIN(m[3]),[P('Use the buttons to move the hands.')]);}],
 [/^Set the clock to (\d+) o'clock\. Use the buttons to move the hands\.$/,function(m){return [P('Set the clock to'),N(m[1]),P("o'clock."),P('Use the buttons to move the hands.')];}],
 [/^Set the clock to (quarter past|quarter to|half past) (\d+)\. Use the buttons to move the hands\.$/,function(m){return [P('Set the clock to '+m[1]),N(m[2]),P('Use the buttons to move the hands.')];}],
 [/^You got (\d+) out of (\d+)!(?: (Awesome!|Keep practicing!))?$/,function(m){var a=[P('You got'),N(m[1]),P('out of'),N(m[2])];if(m[3])a.push(P(m[3]));return a;}],
 [/^Yes! (\d+) and (\d+) make (\d+)\.$/,function(m){return [P('Yes!'),N(m[1]),P('and'),N(m[2]),P('make'),N(m[3])];}],
 [/^(\d+) plus (\d+)\. How many more does (\d+) need to make 10\?$/,function(m){return [N(m[1]),P('plus'),N(m[2]),P('How many more does'),N(m[3]),P('need to make ten?')];}],
 [/^Yes! (\d+) needs (\d+)\.$/,function(m){return [P('Yes!'),N(m[1]),P('needs'),N(m[2])];}],
 [/^Take (\d+) from the (\d+)\. How many are left\?$/,function(m){return [P('Take'),N(m[1]),P('from the'),N(m[2]),P('How many are left?')];}],
 [/^Yes! (\d+) are left\.$/,function(m){return [P('Yes!'),N(m[1]),P('are left.')];}],
 [/^Now add\. 10 plus (\d+) equals what\?$/,function(m){return [P('Now add. Ten plus','now add ten plus'),N(m[1]),P('equals what?')];}],
 [/^(\d+) is 10 and how many\?$/,function(m){return [N(m[1]),P('is ten and how many?')];}],
 [/^Yes! (\d+) is 10 and (\d+)\.$/,function(m){return [P('Yes!'),N(m[1]),P('is ten and'),N(m[2])];}],
 [/^Yes! (\d+) times (\d+) is (\d+) minutes\.$/,function(m){return [P('Yes!'),N(m[1]),P('times'),N(m[2]),P('is'),N(m[3]),P('minutes.')];}]
];
function compose(text){
  text=String(text||'').trim();
  for(var i=0;i<R.length;i++){var m=R[i][0].exec(text);if(m)return R[i][1](m);}
  return null;
}
compose.nw=nw;
if(typeof module!=='undefined'&&module.exports)module.exports=compose;else root.SFCompose=compose;
})(root);return root.SFCompose;

})();
/* A line can have one recording (a file name) or several: [female, male, default]. SFV.idx says which voice this step uses:
   0 = female, 1 = male, -1 = the default (the older single recording if there is one, otherwise the female). */
var SFV=window.SFV={idx:-1};
function choose(v){
  if(!v)return null;
  if(typeof v==='string')return v;
  var i=SFV.idx;
  if(i===0||i===1)return v[i]||v[1-i]||v[2]||null;
  return v[2]||v[0]||v[1]||null;
}
function loadPacks(list){
  if(!list||!list.length)return;
  list.reduce(function(p,n){return p.then(function(){return fetch(n).then(function(r){return r.ok?r.json():{};}).then(function(j){for(var k in j)PACK[k]=j[k];}).catch(function(){});});},Promise.resolve());
}
try{fetch('clips.json').then(function(r){return r.ok?r.json():{};}).then(function(j){j=j||{};var pk=j.__packs;delete j.__packs;CLIPS=j;loadPacks(pk);}).catch(function(){});}catch(e){}
function el(){if(!clipEl){clipEl=new Audio();clipEl.preload='auto';}return clipEl;}
function stopClip(){clipTok++;if(clipEl){try{clipEl.onended=null;clipEl.onerror=null;clipEl.pause();}catch(e){}}}
// iOS only lets audio start after a real tap: warm the audio element up on the first taps
function unlock(){
  if(unlocked)return;
  try{
    var a=el();
    a.src='data:audio/wav;base64,UklGRiQAAABXQVZFZm10IBAAAAABAAEAQB8AAIA+AAACABAAZGF0YQAAAAA=';
    var p=a.play();
    if(p&&p.then)p.then(function(){unlocked=true;a.pause();}).catch(function(){});else unlocked=true;
  }catch(e){}
}
['click','touchend','pointerdown'].forEach(function(t){document.addEventListener(t,unlock,{passive:true});});
var origSpeak=ss.speak.bind(ss),origCancel=ss.cancel.bind(ss);
var MISS=[];
function logMiss(t){
  try{
    t=String(t||'').trim();if(!t||MISS.indexOf(t)>=0)return;
    var a=JSON.parse(localStorage.getItem('sf-miss')||'[]');
    if(a.indexOf(t)<0){a.push(t);if(a.length>400)a.shift();localStorage.setItem('sf-miss',JSON.stringify(a));}
    MISS.push(t);
  }catch(e){}
}
function playClip(file,u){playSeq([file],u);}
function playSeq(files,u){
  stopClip();
  var tok=++clipTok,a=el(),done=false,i=0;
  var back=function(){if(done||tok!==clipTok)return;done=true;origSpeak(u);};
  var next=function(){
    if(done||tok!==clipTok)return;
    if(i>=files.length){done=true;if(u.onend)u.onend({});return;}
    var f=files[i++];
    try{
      a.src=PACK[f]?('data:audio/mpeg;base64,'+PACK[f]):('clips/'+f);
      a.volume=typeof u.volume==='number'?u.volume:1;
      var p=a.play();
      if(p&&p.catch)p.catch(back);
    }catch(e){back();}
  };
  a.onended=next;
  a.onerror=back;
  if(u.onstart)u.onstart({});
  next();
}
// Build a line out of recorded pieces when there is no recording of the whole line
function composeFiles(text){
  try{
    var ps=compose(text);if(!ps)return null;
    var out=[];
    for(var i=0;i<ps.length;i++){var f=choose(CLIPS[key(ps[i].k)]);if(!f)return null;out.push(f);}
    return out;
  }catch(e){return null;}
}
ss.speak=function(u){
  try{
    stopClip();
    var lang=u.lang||'';
    if(/^en/i.test(lang)){
      var f=choose(CLIPS[key(u.text)]);
      if(f){playClip(f,u);return;}
      var fs=composeFiles(u.text);
      if(fs){playSeq(fs,u);return;}
      if(Object.keys(CLIPS).length)logMiss(u.text);
    }
  }catch(e){}
  origSpeak(u);
};
ss.cancel=function(){stopClip();origCancel();};
// triple-tap the title to see which spoken lines had no recording
var taps=[];
document.addEventListener('click',function(e){
  if(!e.target||!e.target.closest||!e.target.closest('#home h1'))return;
  var n=Date.now();taps=taps.filter(function(x){return n-x<900;});taps.push(n);
  if(taps.length<3)return;
  taps=[];
  var a=[];try{a=JSON.parse(localStorage.getItem('sf-miss')||'[]');}catch(x){}
  var d=document.createElement('div');
  d.style.cssText='position:fixed;inset:0;z-index:99999;background:rgba(255,255,255,.97);color:#14315e;padding:18px;overflow:auto;font:15px/1.4 -apple-system,system-ui,sans-serif';
  d.innerHTML='<b>Lines with no recording ('+a.length+')</b> <button id="sfmClose" style="margin-left:10px">Close</button> <button id="sfmClear">Clear</button><ol style="margin-top:10px"></ol>';
  var ol=d.querySelector('ol');a.forEach(function(t){var li=document.createElement('li');li.textContent=t;ol.appendChild(li);});
  d.querySelector('#sfmClose').onclick=function(){d.remove();};
  d.querySelector('#sfmClear').onclick=function(){try{localStorage.removeItem('sf-miss');}catch(x){}d.remove();};
  document.body.appendChild(d);
});
})();
