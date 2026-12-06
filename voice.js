/* Recorded voice clips for Sum Finder. Plays a clip when the app speaks a line that has one; otherwise the iPad voice speaks it. */
(function(){
'use strict';
var ss=window.speechSynthesis;if(!ss)return;
var CLIPS={},clipEl=null,clipTok=0,unlocked=false;
var key=function(t){return String(t||'').toLowerCase().replace(/[^a-z0-9]/g,'');};
var PACK={};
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
function playClip(file,u){
  stopClip();
  var tok=++clipTok,a=el(),done=false;
  var back=function(){if(done||tok!==clipTok)return;done=true;origSpeak(u);};
  a.onended=function(){if(done||tok!==clipTok)return;done=true;if(u.onend)u.onend({});};
  a.onerror=back;
  try{
    a.src=PACK[file]?('data:audio/mpeg;base64,'+PACK[file]):('clips/'+file);
    a.volume=typeof u.volume==='number'?u.volume:1;
    var p=a.play();
    if(p&&p.catch)p.catch(back);
    if(u.onstart)u.onstart({});
  }catch(e){back();}
}
ss.speak=function(u){
  try{
    stopClip();
    var lang=u.lang||'';
    if(/^en/i.test(lang)){
      var f=choose(CLIPS[key(u.text)]);
      if(f){playClip(f,u);return;}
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
