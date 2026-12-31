/* =====================================================================
   VOZ · una sola puerta de entrada al audio
   1. Narración pregrabada con voces neuronales libres (biblioteca/audio,
      generada por tools/narrar.py): cuentos y banco de palabras.
   2. Si no hay grabación, la mejor voz instalada en el dispositivo.
      Los navegadores devuelven muchas voces por lengua y la primera suele ser
      la más robótica: aquí se puntúan (neuronales y «mejoradas» primero;
      eSpeak, compactas y de efectos al final) y se puede elegir otra en Ajustes.
   ===================================================================== */
(function(){
const REG={de:'de-DE',en:'en-GB',fr:'fr-FR',es:'es-CO'};
const OK='speechSynthesis' in window;
const pref={}; try{ Object.assign(pref,JSON.parse(localStorage.getItem('da-voces')||'{}')); }catch(e){}
function puntos(v,reg){
  const n=v.name+' '+(v.voiceURI||''), a=v.lang.replace('_','-').toLowerCase(), r=reg.toLowerCase(); let p=0;
  if(a===r) p+=12; else if(r.startsWith('es')&&/^es-(419|mx|us|co|ar|cl|pe)/.test(a)&&!/es-es/.test(r)) p+=8;
  if(/natural|neural|wavenet|studio|journey/i.test(n)) p+=60;
  if(/premium/i.test(n)) p+=55; if(/enhanced|mejorada|erweitert|améliorée/i.test(n)) p+=45;
  if(/google/i.test(n)) p+=30; if(/siri/i.test(n)) p+=30; if(/online/i.test(n)) p+=10;
  if(/compact|espeak|mbrola|festival|pico/i.test(n)) p-=40;
  if(/\b(eddy|flo|grandma|grandpa|reed|rocko|sandy|shelley|albert|bad news|bahh|bells|boing|bubbles|cellos|fred|jester|junior|kathy|organ|ralph|superstar|trinoids|whisper|wobble|zarvox)\b/i.test(n)) p-=60;
  return p;
}
function lista(l,reg){ if(!OK) return []; reg=reg||REG[l]||l; return (speechSynthesis.getVoices()||[]).filter(v=>v.lang.slice(0,2).toLowerCase()===l).map(v=>[puntos(v,reg),v]).sort((a,b)=>b[0]-a[0]).map(x=>x[1]); }
function mejor(l,reg){ const L=lista(l,reg); return (pref[l]&&!reg&&L.find(v=>v.name===pref[l]))||L[0]||null; }
let clip=null, turno=0;
function para(){ turno++; if(clip){ clip.a.pause(); clearInterval(clip.t); clip=null; } if(OK) try{ speechSynthesis.cancel(); }catch(e){} }
function sintetiza(t,l,o,yo){
  if(!OK){ if(o.fin) o.fin(); return; }
  const reg=o.reg||(l.length>2?l:null), b=l.slice(0,2), u=new SpeechSynthesisUtterance(String(t).replace(/<[^>]+>/g,' '));
  const v=mejor(b,reg); u.lang=reg||(v?v.lang:REG[b]||b); if(v) u.voice=v; u.rate=o.vel||.94;
  u.onend=u.onerror=()=>{ if(yo===turno&&o.fin) o.fin(); };
  try{ speechSynthesis.speak(u); }catch(e){ if(o.fin) o.fin(); }
}
/* banco de palabras: se descarga entero una vez por lengua (unos 2 MB) y se reproduce desde memoria,
   de modo que funciona aunque el servidor no admita peticiones parciales (Range) */
const BAN={};
function banco(b){
  if(BAN[b]) return BAN[b]; const B=BAN[b]={a:new Audio(),ok:false}; const url='biblioteca/audio/voces-'+b+'.mp3';
  B.p=(location.protocol.startsWith('http')?fetch(url).then(r=>{ if(!r.ok) throw 0; return r.blob(); }).then(x=>URL.createObjectURL(x)):Promise.resolve(url))
   .then(u=>new Promise((si,no)=>{ B.a.preload='auto'; B.a.onloadeddata=()=>{ B.ok=true; si(); }; B.a.onerror=no; B.a.src=u; }));
  B.p.catch(()=>{ B.mal=true; }); return B;
}
/* di(texto, lengua, {vel, reg, fin}): reproduce la grabación si existe; si no, sintetiza */
function di(t,l,o){
  o=o||{}; para(); const yo=turno, b=(l||'de').slice(0,2);
  const S=typeof SONIDOS!=='undefined'&&SONIDOS[b]&&(!o.reg||o.reg==='es-CO')?SONIDOS[b][TEXTO.norm(t)]:null;
  const B=S&&banco(b); if(!B||B.mal){ sintetiza(t,l||'de',o,yo); return; }
  const falla=()=>{ if(yo===turno){ clip=null; sintetiza(t,l,o,yo); } };
  const toca=()=>{ if(yo!==turno) return; const a=B.a; a.currentTime=S[0]; a.playbackRate=o.vel&&o.vel<.8?.8:1;
    clip={a,fin:null,t:0}; const c=clip; a.play().then(()=>{ if(yo!==turno) return; c.t=setInterval(()=>{ if(a.currentTime>=S[1]||a.ended){ clearInterval(c.t); a.pause(); if(clip===c) clip=null; if(yo===turno&&o.fin) o.fin(); } },25); }).catch(falla); };
  if(B.ok) toca(); else B.p.then(toca).catch(falla);
}
window.VOZ={di,prepara:l=>{ if(typeof SONIDOS!=='undefined'&&SONIDOS[l]) banco(l); },para,lista,mejor,REG,preferida:l=>pref[l]||'',elige(l,n){ if(n) pref[l]=n; else delete pref[l]; try{ localStorage.setItem('da-voces',JSON.stringify(pref)); }catch(e){} }};
if(OK){ speechSynthesis.getVoices(); }
window.addEventListener('pagehide',para);
})();
