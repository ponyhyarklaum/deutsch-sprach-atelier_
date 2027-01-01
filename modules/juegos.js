/* =====================================================================
   ACTIVIDADES · doce dinámicas para las cuatro lenguas
   JUEGOS.monta(tipo, el, datos, {l, fin}) dibuja una actividad en `el` y
   llama a fin(aciertos, total). Las usan la página «Actividades» y cada
   cuento de la biblioteca. JUEGOS.datos(tipo, l, nivel) prepara una ronda
   nueva con el material de la app (unidades, banco léxico y cuentos).
   Todas funcionan con teclado: los elementos accionables son <button>.
   ===================================================================== */
(function(){
const e=s=>TEXTO.esc(s), t=k=>UI.t(k), mz=TEXTO.mezcla, LV=['A1','A2','B1','B2','C1','C2'];
const son=k=>{ try{ sfx[k](); }catch(x){} };
const icono={
 quiz:'<path d="M4 4h7v7H4zM13 13h7v7h-7z"/><circle cx="16.5" cy="7.5" r="3.5"/><path d="M7.5 13 11 20H4z"/>', pares:'<circle cx="5" cy="6" r="2.4"/><circle cx="5" cy="18" r="2.4"/><circle cx="19" cy="6" r="2.4"/><circle cx="19" cy="18" r="2.4"/><path d="M7.4 6.8 16.6 17M7.4 17.2 16.6 7"/>',
 memo:'<rect x="3" y="5" width="8" height="12" rx="1.6"/><rect x="13" y="7" width="8" height="12" rx="1.6"/><path d="M7 9v4M5 11h4"/>', sa:'<path d="M5 8h14M5 13h14M8 18 16 3"/>', huecos:'<path d="M3 6h18M3 12h5M16 12h5M3 18h11"/><rect x="9.5" y="9.5" width="5" height="5" rx="1"/>',
 caza:'<circle cx="10.5" cy="10.5" r="6.5"/><path d="m15.5 15.5 5 5M8 10.5h5"/>', orden:'<path d="M3 7h5M10 7h4M16 7h5M3 13h8M13 13h8"/><path d="m9 19 3 2 3-2"/>', sucesos:'<path d="M10 5h11M10 12h11M10 19h11"/><path d="M4 3.5v4M3 11h2.5L3 14h2.6M3 17.5h2.4l-1.4 1.6 1.4 1.4H3"/>',
 corrige:'<path d="M4 7h10M4 12h7M4 17h9"/><path d="m16 11 5 5M21 11l-5 5"/>', dictado:'<path d="M4 9v6h4l5 4V5L8 9H4z"/><path d="M17 8.5a5 5 0 0 1 0 7M19.6 6a8.5 8.5 0 0 1 0 12"/>', letras:'<rect x="3" y="8" width="7" height="8" rx="1.4"/><rect x="14" y="5" width="7" height="8" rx="1.4"/><path d="M5 14l1.5-4L8 14M16 11V7h1.6a1 1 0 0 1 0 2H16h2a1 1 0 0 1 0 2z"/>',
 clas:'<path d="M3 5h7v6H3zM14 5h7v6h-7zM8.500 15h7v5h-7z"/>', escribe:'<path d="M12 20h9"/><path d="M16.4 3.6a2.1 2.1 0 1 1 3 3L7 19l-4 1 1-4z"/>'};
const LISTA=['quiz','pares','memo','sa','huecos','caza','orden','sucesos','corrige','dictado','letras','clas','escribe'];
const vacio=el=>{ el.innerHTML='<p class="ac-note">—</p>'; };
const barra=(i,n)=>'<div class="ac-prog" role="progressbar" aria-label="'+t('progreso')+'" aria-valuemin="0" aria-valuemax="'+n+'" aria-valuenow="'+i+'"><i style="width:'+(i/n*100)+'%"></i></div>';
/* igualdad tolerante con mayúsculas, comillas, puntuación y transcripciones ae/oe/ue/ss del alemán */
const igual=(a,b,l)=>{ const n=TEXTO.norm; if(n(a)===n(b)) return 2; const f=s=>l==='de'?n(s).replace(/ä/g,'ae').replace(/ö/g,'oe').replace(/ü/g,'ue').replace(/ß/g,'ss'):TEXTO.sinTilde(n(s)).replace(/œ/g,'oe'); return f(a)===f(b)?1:0; };

const A={
 /* datos: [{p,o:[…],c,x}] */
 quiz(el,D,o){
  let i=0,ok=0,pts=0,ra=0,mx=0,eq=1,re=true,PT=[0],T=null,ini=0; const S=20;
  const formas=['▲','◆','●','■'];
  function portada(){
    if(o.simple){ re=false; pinta(); return; }
    el.innerHTML='<div class="kq-ini"><p>'+D.length+' × '+t('pregunta').toLowerCase()+'</p><div class="ac-seg" role="group" aria-label="'+t('equipos')+'">'+[1,2,3,4].map(n=>'<button data-eq="'+n+'" aria-pressed="'+(n===eq)+'">'+(n===1?t('solo'):n+' '+t('equipos').toLowerCase())+'</button>').join('')+'</div><label class="ac-chk"><input type="checkbox"'+(re?' checked':'')+'> '+t('reloj')+' ('+S+' s)</label><button class="ac-btn pri kq-go">'+t('jugar')+'</button></div>';
    el.querySelectorAll('[data-eq]').forEach(b=>b.onclick=()=>{ eq=+b.dataset.eq; portada(); });
    el.querySelector('input').onchange=x=>{ re=x.target.checked; };
    el.querySelector('.kq-go').onclick=()=>{ PT=Array(eq).fill(0); pinta(); };
  }
  function pinta(){
    clearInterval(T); if(i>=D.length){ if(ok/D.length>=.7) son('win'); o.fin(ok,D.length,eq>1?PT.map((p,k)=>'<span><b>'+(k+1)+'</b> '+p+'</span>').join(''):(o.simple?'':pts+' '+t('puntos')+' · '+t('racha')+' '+mx)); return; }
    const q=D[i], ord=mz(q.o.map((_,j)=>j));
    el.innerHTML='<div class="kqz"><div class="kq-top"><span>'+t('pregunta')+' '+(i+1)+' / '+D.length+'</span>'+(eq>1?'<span class="kq-eq">'+t('turno')+' '+(i%eq+1)+'</span>':'')+(o.simple?'':'<span>'+(eq>1?PT.join(' · '):pts)+' '+t('puntos')+'</span>')+'</div>'
     +(re?'<div class="kq-t"><i></i></div>':barra(i,D.length))+'<h3 class="kq-p" lang="'+o.l+'">'+e(q.p)+'</h3><div class="kq-o">'+ord.map((j,k)=>'<button class="kq-b k'+k+'" data-j="'+j+'" lang="'+o.l+'"><span aria-hidden="true">'+formas[k%4]+'</span>'+e(q.o[j])+'</button>').join('')+'</div><div class="ac-fb" aria-live="polite"></div></div>';
    ini=performance.now();
    if(re){ const b=el.querySelector('.kq-t i'); T=setInterval(()=>{ if(!el.isConnected){ clearInterval(T); return; } const r=1-(performance.now()-ini)/(S*1000); b.style.width=Math.max(0,r*100)+'%'; if(r<=0) resp(-1); },100); }
    el.querySelectorAll('.kq-b').forEach(b=>b.onclick=()=>resp(+b.dataset.j));
    if(i&&!o.simple) el.querySelector('.kq-b').focus({preventScroll:true});
  }
  function resp(j){
    clearInterval(T); const q=D[i], bien=j===q.c, s=(performance.now()-ini)/1000;
    if(bien){ ok++; ra++; mx=Math.max(mx,ra); const g=500+(re?Math.round(500*Math.max(0,1-s/S)):0)+Math.min(ra-1,5)*50; pts+=g; PT[i%eq]+=g; son('ok'); } else { ra=0; son('no'); }
    el.querySelectorAll('.kq-b').forEach(b=>{ b.disabled=true; const k=+b.dataset.j; b.classList.add(k===q.c?'si':k===j?'mal':'gris'); });
    el.querySelector('.ac-fb').innerHTML='<p class="'+(bien?'ok':'no')+'">'+(bien?'✓':'✗')+(q.x?' '+e(q.x):bien?'':' '+t('solucion')+': '+e(q.o[q.c]))+'</p><button class="ac-btn pri">'+t('siguiente')+'</button>';
    const n=el.querySelector('.ac-fb button'); n.onclick=()=>{ i++; pinta(); }; n.focus({preventScroll:true});
  }
  portada();
 },
 /* datos: [{a,b,s?}] · s = signo «=» o «≠» */
 pares(el,D,o){
  let sel=null,ok=0,mal=0,fallos=new Set(); const R=mz(D.map((_,k)=>k)), I=mz(D.map((_,k)=>k));
  el.innerHTML='<p class="ac-ins">'+t('enPares')+'</p><div class="pa"><div>'+I.map(k=>'<button class="pa-i" data-k="'+k+'" lang="'+o.l+'" aria-pressed="false">'+(D[k].s?'<em>'+D[k].s+'</em>':'')+e(D[k].a)+'</button>').join('')+'</div><div>'+R.map(k=>'<button class="pa-d" data-k="'+k+'"'+(D[k].s?' lang="'+o.l+'"':'')+'>'+e(D[k].b)+'</button>').join('')+'</div></div>';
  const izq=el.querySelectorAll('.pa-i'), der=el.querySelectorAll('.pa-d'); let sd=null;
  function une(){ if(!sel||!sd) return; const a=sel,b=sd; sel=sd=null; [a,b].forEach(x=>{ x.classList.remove('sel'); if(x.classList.contains('pa-i')) x.setAttribute('aria-pressed','false'); });
    if(D[+a.dataset.k].b===D[+b.dataset.k].b){ ok++; son('ok'); [a,b].forEach(x=>{ x.classList.add('ok'); x.disabled=true; }); if(ok===D.length) setTimeout(()=>o.fin(D.length-fallos.size,D.length),350); }
    else { mal++; fallos.add(a.dataset.k); son('no'); [a,b].forEach(x=>{ x.classList.add('mal'); setTimeout(()=>x.classList.remove('mal'),500); }); } }
  izq.forEach(b=>b.onclick=()=>{ izq.forEach(x=>{ x.classList.toggle('sel',x===b); x.setAttribute('aria-pressed',x===b); }); sel=b; if(!D[+b.dataset.k].s||o.oir) VOZ.di(D[+b.dataset.k].a,o.v||o.l); une(); });
  der.forEach(b=>b.onclick=()=>{ der.forEach(x=>x.classList.toggle('sel',x===b)); sd=b; une(); });
 },
 memo(el,D,o){
  const C=mz(D.flatMap((d,k)=>[{k,x:d.a,l:1},{k,x:d.b}])); let ab=[],hal=0,int=0,bloq=false;
  el.innerHTML='<div class="me">'+C.map((c,i)=>'<button class="me-c" data-i="'+i+'" aria-label="'+(i+1)+'"><span class="me-d" aria-hidden="true">❦</span><span class="me-f"'+(c.l?' lang="'+o.l+'"':'')+'>'+e(c.x)+'</span></button>').join('')+'</div><p class="ac-note me-n" aria-live="polite"></p>';
  const nota=el.querySelector('.me-n');
  el.querySelectorAll('.me-c').forEach(b=>b.onclick=()=>{ const c=C[+b.dataset.i]; if(bloq||b.classList.contains('v')) return; b.classList.add('v'); b.setAttribute('aria-label',c.x); son('flip'); if(c.l) VOZ.di(c.x,o.v||o.l); ab.push(b);
    if(ab.length<2) return; int++; const [p,q]=ab, bien=C[+p.dataset.i].k===C[+q.dataset.i].k&&!!C[+p.dataset.i].l!==!!C[+q.dataset.i].l; ab=[]; nota.textContent=int+' ↻';
    if(bien){ hal++; son('ok'); p.classList.add('ok'); q.classList.add('ok'); if(hal===D.length) setTimeout(()=>o.fin(Math.max(0,Math.min(D.length,D.length*2-Math.round(int/1.5))),D.length,int+' ↻'),500); }
    else { bloq=true; setTimeout(()=>{ [p,q].forEach(x=>{ x.classList.remove('v'); x.setAttribute('aria-label',String(+x.dataset.i+1)); }); bloq=false; },1100); } });
 },
 /* datos: {tr:[texto,'§palabra',…], bank:[…]} */
 huecos(el,D,o){
  let sel=null; const G=D.tr.filter(x=>x[0]==='§').map(x=>x.slice(1)); let k=0;
  el.innerHTML='<p class="ac-ins">'+t('enHuecos')+'</p><div class="hu-b">'+mz(G.concat(D.extra||[])).map((w,i)=>'<button class="ac-chip" data-i="'+i+'" lang="'+o.l+'">'+e(w)+'</button>').join('')+'</div><p class="hu-t" lang="'+o.l+'">'+D.tr.map(x=>x[0]==='§'?'<button class="hu-g" data-g="'+(k++)+'" aria-label="'+(k)+'">&nbsp;</button>':e(x)).join('')+'</p><button class="ac-btn pri">'+t('comprobar')+'</button><div class="ac-fb" aria-live="polite"></div>';
  const ch=el.querySelectorAll('.hu-b .ac-chip'), gs=el.querySelectorAll('.hu-g');
  const pon=(g,c)=>{ if(g._c) g._c.disabled=false; g._c=c; g.textContent=c.textContent; c.disabled=true; c.classList.remove('sel'); g.classList.remove('sel','ok','mal'); sel=null; son('place'); };
  ch.forEach(c=>c.onclick=()=>{ const g=el.querySelector('.hu-g.sel'); if(g){ pon(g,c); return; } ch.forEach(x=>x.classList.toggle('sel',x===c&&sel!==c)); sel=sel===c?null:c; });
  gs.forEach(g=>g.onclick=()=>{ if(sel){ pon(g,sel); return; } if(g._c){ g._c.disabled=false; g._c=null; g.innerHTML='&nbsp;'; g.classList.remove('ok','mal'); return; } gs.forEach(x=>x.classList.toggle('sel',x===g)); });
  el.querySelector('.ac-btn').onclick=x=>{ let ok=0; gs.forEach((g,i)=>{ const b=g._c&&g._c.textContent===G[i]; if(b) ok++; g.classList.add(b?'ok':'mal'); if(!b) g.title=G[i]; });
    son(ok===G.length?'win':'no'); x.target.remove(); el.querySelector('.ac-fb').innerHTML=ok<G.length?'<p>'+t('solucion')+': <span lang="'+o.l+'">'+G.map(e).join(' · ')+'</span></p>':''; o.fin(ok,G.length); };
 },
 /* datos: {txt, q:[{f,g}]} */
 caza(el,D,o){
  let i=0,ok=0,f=0;
  el.innerHTML='<p class="ac-ins">'+t('busque')+': <b class="ca-q"></b> <span class="ca-n"></span></p><p class="ca-t" lang="'+o.l+'">'+D.txt.split(/(\s+)/).map(w=>/\S/.test(w)?'<button class="ca-w">'+e(w)+'</button>':' ').join('')+'</p>';
  const Q=el.querySelector('.ca-q'), N=el.querySelector('.ca-n'), ws=[...el.querySelectorAll('.ca-w')];
  const pone=()=>{ f=0; Q.textContent=D.q[i].g; N.textContent=(i+1)+' / '+D.q.length; };
  ws.forEach(b=>b.onclick=()=>{ if(i>=D.q.length) return; const b2=TEXTO.norm(b.textContent).replace(/^(l|d|qu|j|n|s|m|c)'/,''), m=TEXTO.norm(D.q[i].f).split(' ').includes(b2)||TEXTO.norm(D.q[i].f)===TEXTO.norm(b.textContent);
    if(m){ b.classList.add('ok'); if(!f) ok++; son('ok'); i++; } else { f++; son('no'); b.classList.add('mal'); setTimeout(()=>b.classList.remove('mal'),450); if(f<3) return; ws.filter(w=>TEXTO.norm(D.q[i].f).split(' ').includes(TEXTO.norm(w.textContent).replace(/^(l|d|qu|j|n|s|m|c)'/,''))).slice(0,1).forEach(w=>w.classList.add('sol')); i++; }
    if(i<D.q.length) pone(); else { Q.textContent='✓'; N.textContent=''; o.fin(ok,D.q.length); } });
  pone();
 },
 /* datos: ['frase', …] */
 orden(el,D,o){
  let i=0,ok=0;
  function pinta(){ if(i>=D.length){ o.fin(ok,D.length); return; }
    const W=D[i].split(' '); let m; do{ m=mz(W.map((_,k)=>k)); }while(W.length>2&&m.every((x,k)=>x===k));
    el.innerHTML=barra(i,D.length)+'<div class="or-a" lang="'+o.l+'" aria-live="polite"></div><div class="or-b" lang="'+o.l+'">'+m.map(k=>'<button class="ac-chip" data-k="'+k+'">'+e(W[k])+'</button>').join('')+'</div><div class="ac-row"><button class="ac-btn pri">'+t('comprobar')+'</button><button class="ac-btn or-x">'+t('borrar')+'</button></div><div class="ac-fb" aria-live="polite"></div>';
    const a=el.querySelector('.or-a'), b=el.querySelector('.or-b');
    el.querySelectorAll('.ac-chip').forEach(c=>c.onclick=()=>{ (c.parentElement===b?a:b).appendChild(c); son('place'); });
    el.querySelector('.or-x').onclick=()=>[...a.children].forEach(c=>b.appendChild(c));
    el.querySelector('.pri').onclick=()=>{ if(b.children.length) return; const s=[...a.children].map(c=>c.textContent).join(' '), bien=s===D[i]; if(bien) ok++; son(bien?'ok':'no'); a.classList.add(bien?'ok':'mal'); el.querySelector('.ac-row').remove();
      el.querySelectorAll('.ac-chip').forEach(c=>c.disabled=true); el.querySelector('.ac-fb').innerHTML=(bien?'':'<p>'+t('solucion')+': <b lang="'+o.l+'">'+e(D[i])+'</b></p>')+'<button class="ac-btn pri">'+t('siguiente')+'</button>'; VOZ.di(D[i],o.v||o.l); const n=el.querySelector('.ac-fb .ac-btn'); n.onclick=()=>{ i++; pinta(); }; n.focus({preventScroll:true}); }; }
  pinta();
 },
 /* datos: ['suceso', …] en orden */
 sucesos(el,D,o){
  let n=0,fallos=0; const m=mz(D.map((_,k)=>k));
  el.innerHTML='<p class="ac-ins">'+t('enOrden')+'</p><div class="su">'+m.map(k=>'<button data-k="'+k+'" lang="'+o.l+'"><i>·</i><span>'+e(D[k])+'</span></button>').join('')+'</div>';
  el.querySelectorAll('.su button').forEach(b=>b.onclick=()=>{ if(+b.dataset.k===n){ b.querySelector('i').textContent=++n; b.classList.add('ok'); b.disabled=true; son('ok'); if(n===D.length) o.fin(Math.max(0,D.length-fallos),D.length); } else { fallos++; son('no'); b.classList.add('mal'); setTimeout(()=>b.classList.remove('mal'),450); } });
 },
 /* datos: ['frase con ~error~|forma|explicación'] */
 corrige(el,D,o){
  let i=0,ok=0;
  function pinta(){ if(i>=D.length){ o.fin(ok,D.length); return; }
    const [f,c,x]=D[i].split('|');
    el.innerHTML=barra(i,D.length)+'<p class="ac-ins">'+t('enCorr')+'</p><p class="cr-f" lang="'+o.l+'">'+e(f).replace(/~([^~]+)~/,'<mark>$1</mark>')+'</p><form class="ac-form"><input lang="'+o.l+'" autocomplete="off" autocapitalize="off" spellcheck="false" aria-label="'+t('g_corrigeD')+'"><button class="ac-btn pri">'+t('comprobar')+'</button></form><div class="ac-fb" aria-live="polite"></div>';
    const inp=el.querySelector('input'); if(i) inp.focus({preventScroll:true});
    el.querySelector('form').onsubmit=ev=>{ ev.preventDefault(); if(!inp.value.trim()||inp.disabled) return; const r=igual(inp.value,c,o.l), bien=r===2; if(bien) ok++; son(bien?'ok':'no'); inp.disabled=true; inp.classList.add(bien?'ok':'mal'); el.querySelector('form .ac-btn').remove();
      el.querySelector('.ac-fb').innerHTML='<p class="'+(bien?'ok':'no')+'">'+(bien?'✓':'✗')+' <b lang="'+o.l+'">'+e(c)+'</b>. '+e(x||'')+'</p><button class="ac-btn pri">'+t('siguiente')+'</button>'; const n=el.querySelector('.ac-fb button'); n.onclick=()=>{ i++; pinta(); }; setTimeout(()=>n.focus({preventScroll:true}),0); }; }
  pinta();
 },
 /* datos: ['frase', …] */
 dictado(el,D,o){
  let i=0,ok=0;
  function pinta(){ if(i>=D.length){ o.fin(ok,D.length); return; }
    el.innerHTML=barra(i,D.length)+'<div class="ac-row di-r"><button class="ac-btn pri di-p">▶ '+t('escuchar')+'</button><button class="ac-btn di-l">0,8×</button></div><form class="ac-form"><input lang="'+o.l+'" autocomplete="off" autocapitalize="off" spellcheck="false" aria-label="'+t('g_dictadoD')+'"><button class="ac-btn pri">'+t('comprobar')+'</button></form><div class="ac-fb" aria-live="polite"></div>';
    const inp=el.querySelector('input'); const di=v=>{ VOZ.di(D[i],o.v||o.l,{vel:v}); inp.focus({preventScroll:true}); };
    el.querySelector('.di-p').onclick=()=>di(.94); el.querySelector('.di-l').onclick=()=>di(.7); if(i) di(.94);
    el.querySelector('form').onsubmit=ev=>{ ev.preventDefault(); if(!inp.value.trim()||inp.disabled) return; const r=igual(inp.value,D[i],o.l); if(r===2) ok++; son(r===2?'ok':'no'); inp.disabled=true; inp.classList.add(r===2?'ok':'mal'); el.querySelector('form .ac-btn').remove();
      const mio=TEXTO.norm(inp.value).split(' '); el.querySelector('.ac-fb').innerHTML='<p lang="'+o.l+'" class="di-s">'+D[i].split(' ').map(w=>mio.includes(TEXTO.norm(w))?e(w):'<mark>'+e(w)+'</mark>').join(' ')+'</p><button class="ac-btn pri">'+t('siguiente')+'</button>'; const n=el.querySelector('.ac-fb button'); n.onclick=()=>{ i++; pinta(); }; setTimeout(()=>n.focus({preventScroll:true}),0); }; }
  pinta();
 },
 /* datos: [{a palabra, b pista}] */
 letras(el,D,o){
  let i=0,ok=0;
  function pinta(){ if(i>=D.length){ o.fin(ok,D.length); return; }
    const {a,b}=D[i], L=[...a]; let m; do{ m=mz(L.map((_,k)=>k)); }while(L.length>2&&m.map(k=>L[k]).join('')===a);
    el.innerHTML=barra(i,D.length)+'<p class="le-p">'+e(b)+'</p><div class="or-a le-a" lang="'+o.l+'"></div><div class="or-b le-b" lang="'+o.l+'">'+m.map(k=>'<button class="ac-chip le">'+e(L[k])+'</button>').join('')+'</div><div class="ac-row"><button class="ac-btn le-h">'+t('pista')+'</button></div><div class="ac-fb" aria-live="polite"></div>'; let ay=false;
    const A2=el.querySelector('.le-a'), B=el.querySelector('.le-b');
    const mira=()=>{ if(B.children.length) return; const s=[...A2.children].map(c=>c.textContent).join(''), bien=s===a; if(!bien){ son('no'); A2.classList.add('mal'); setTimeout(()=>A2.classList.remove('mal'),500); return; }
      if(!ay) ok++; son('ok'); A2.classList.add('ok'); el.querySelectorAll('.ac-chip').forEach(c=>c.disabled=true); VOZ.di(D[i].d||a,o.v||o.l); el.querySelector('.ac-row').remove(); el.querySelector('.ac-fb').innerHTML='<button class="ac-btn pri">'+t('siguiente')+'</button>'; const n=el.querySelector('.ac-fb button'); n.onclick=()=>{ i++; pinta(); }; n.focus({preventScroll:true}); };
    el.querySelectorAll('.le').forEach(c=>c.onclick=()=>{ (c.parentElement===B?A2:B).appendChild(c); son('place'); mira(); });
    el.querySelector('.le-h').onclick=()=>{ ay=true; [...A2.children].forEach(c=>B.appendChild(c)); for(const x of L.slice(0,Math.ceil(L.length/2))){ const c=[...B.children].find(q=>q.textContent===x); if(c) A2.appendChild(c); } mira(); }; }
  pinta();
 },
 /* datos: {cats:[…], it:[[palabra,índice]]} */
 clas(el,D,o){
  let i=0,ok=0;
  function pinta(){ if(i>=D.it.length){ o.fin(ok,D.it.length); return; } const [w,c,x]=D.it[i];
    el.innerHTML=barra(i,D.it.length)+'<p class="ac-ins">'+t('enClas')+'</p><p class="cl-w" lang="'+o.l+'">'+e(w)+'</p><div class="cl-c">'+D.cats.map((k,j)=>'<button data-j="'+j+'">'+e(k)+'</button>').join('')+'</div>';
    el.querySelectorAll('.cl-c button').forEach(b=>b.onclick=()=>{ const bien=+b.dataset.j===c; if(bien) ok++; son(bien?'ok':'no'); el.querySelectorAll('.cl-c button').forEach(q=>{ q.disabled=true; if(+q.dataset.j===c) q.classList.add('ok'); }); if(!bien) b.classList.add('mal'); VOZ.di(x||w,o.v||o.l); setTimeout(()=>{ i++; if(el.isConnected) pinta(); },bien?750:1600); }); }
  pinta();
 },
 escribe(el,D,o){ CORRECTOR.monta(el,{l:o.l,consigna:D.c,clave:D.k}); }
};
A.sa=A.pares;

/* ---------- material ---------- */
const col=l=>({es:0,de:1,en:2,fr:3})[l];
function lex(l,n){ const a=UI.apoyo(l); return BANCO.lex[n].split('\n').map(r=>{ const c=r.split('|'); return {a:c[col(l)].replace(/ \(f\.\)$/,''),b:c[col(a)].replace(/ \(f\.\)$/,'')}; }); }
function cuentos(l,n){ return CUENTOS[l].filter(c=>c.n===n); }
const toma=(a,n)=>mz(a).slice(0,n);
function preguntas(l,n){
  const U=l==='de'?GRAM.filter(g=>g.lvl===n):(IDIOMAS.data(l).U.filter(u=>u.lvl===n)), P=[];
  U.forEach(u=>u.q.forEach(q=>{ const p=q.split('|'); if(p.length>=6&&new Set(p.slice(1,5)).size===4) P.push({p:p[0],o:p.slice(1,5),c:+p[5],x:p[6]}); }));
  const v=new Set(); return mz(P).filter(q=>!v.has(q.p)&&v.add(q.p)); /* sin enunciados repetidos en la misma ronda */
}
const cq=q=>{ const p=q.split('|'); return {p:p[0],o:p.slice(1),c:0}; };
const csa=s=>{ const m=s.match(/^(.*?)([=≠])(.*)$/); return {a:m[1],b:m[3],s:m[2]}; };
function trozo(c,max){ /* pasaje de 2 párrafos como mucho, con glosas suficientes */
  const P=TEXTO.parrafos(c.x), j=Math.floor(Math.random()*P.length); let s=P[j], k=j;
  while(TEXTO.glosas(s).length<4&&k+1<P.length) s+=' '+P[++k]; k=j; while(TEXTO.glosas(s).length<4&&k>0) s=P[--k]+' '+s; return s;
}
function dHuecos(c,s){ const g=TEXTO.glosas(s), us=new Set(g.map(x=>x.f)); const tr=[]; let i=0, n=0; const re=/\[([^\]|]+)(?:\|[^\]]+)\]/g; let m;
  while((m=re.exec(s))){ if(n>=7) break; tr.push(s.slice(i,m.index),'§'+m[1]); i=m.index+m[0].length; n++; } tr.push(TEXTO.plano(s.slice(i)));
  const extra=toma(TEXTO.glosas(c.x).map(x=>x.f).filter(f=>!us.has(f)),2); return {tr:tr.filter(Boolean),extra}; }
function dCaza(c,s){ const pl=TEXTO.plano(s), q=toma(TEXTO.glosas(s).filter(x=>!/\s/.test(x.f)),5); return {txt:pl,q}; }
function datos(k,l,n){
  const C=cuentos(l,n), c=C[Math.floor(Math.random()*C.length)], v=c.v&&l==='es'?c.v:'';
  const D={
   quiz:()=>toma(preguntas(l,n),10), pares:()=>{ const s=new Set(); return toma(lex(l,n),30).filter(x=>!s.has(x.b)&&s.add(x.b)).slice(0,6); }, memo:()=>toma(lex(l,n).filter(x=>x.a.length<19&&x.b.length<21&&x.a!==x.b),6),
   sa:()=>{ const s=new Set(); return toma(BANCO.sa[l][n].split(';').concat(C.flatMap(x=>x.p)).map(csa),30).filter(x=>!s.has(x.b)&&!s.has(x.a)&&s.add(x.b)&&s.add(x.a)).slice(0,6); },
   huecos:()=>dHuecos(c,trozo(c)), caza:()=>{ let d=dCaza(c,trozo(c)); for(let i=0;i<12&&d.q.length<3;i++) d=dCaza(c,trozo(c)); return d; },
   orden:()=>toma(C.flatMap(x=>x.s).concat(l==='de'?SATZ[n].map(x=>x.r):[]).map(s=>s.replace(/[.]$/,'')).filter(s=>{ const w=s.split(' ').length; return w>3&&w<12&&!/[?!:;«„“»–]/.test(s); }),5),
   sucesos:()=>c.s, corrige:()=>toma(C.flatMap(x=>x.f).concat(l==='de'?ST.filter(s=>s.lvl===n).flatMap(s=>s.korr||[]):[]),5),
   dictado:()=>toma(C.flatMap(x=>x.s),4),
   letras:()=>toma(lex(l,n).map(x=>({d:x.a,a:x.a.replace(/^(der|die|das|the|to|le|la|les|un|une|el|los|las) |^l’/i,''),b:x.b})).filter(x=>!/[\s’-]/.test(x.a)&&x.a.length>3&&x.a.length<13),5),
   clas(){
    if(l==='en'){ const r=BANCO.vreg.en[n]; return {cats:['Regular','Irregular'],it:toma(r.Regular.map(w=>[w,0]).concat(r.Irregular.map(w=>[w,1])),10)}; }
    if(l==='de') return {cats:['der','die','das'],it:toma(lex(l,n).filter(x=>/^(der|die|das) /.test(x.a)).map(x=>[x.a.slice(4),['der','die','das'].indexOf(x.a.slice(0,3)),x.a]),10)};
    const re=l==='fr'?/^(?:(le|un) |(la|une) )/:/^(?:(el) |(la) )/; return {cats:[t('masc'),t('fem')],it:toma(lex(l,n).filter(x=>re.test(x.a)&&x.a!=='el agua').map(x=>{ const m=x.a.match(re); return [x.a.replace(re,''),m[1]?0:1,x.a]; }),10)}; },
   escribe:()=>({c:t('w_'+n)+(['A1','A2','B1','B2'].includes(n)?' ('+c.t+')':''),k:l+'-'+n})
  }[k]();
  return {D,c,v,texto:['huecos','caza','sucesos','escribe'].includes(k)?c:null};
}
window.JUEGOS={LISTA,A,datos,cq,csa,dHuecos,dCaza,lex,igual,icono:k=>'<svg viewBox="0 0 24 24" aria-hidden="true">'+icono[k]+'</svg>',
 /* actividad con cabecera de resultado */
 monta(k,el,D,o){
  if(['pares','memo','orden','dictado','letras','clas'].includes(k)) VOZ.prepara(o.l);
  const caja=document.createElement('div'); caja.className='ac-caja t-'+k; el.innerHTML=''; el.appendChild(caja);
  const fin=(ok,n,extra)=>{ const pct=n?Math.round(ok/n*100):0; const r=document.createElement('div'); r.className='ac-fin'; r.setAttribute('role','status');
    r.innerHTML='<b>'+ok+' / '+n+'</b><span>'+t('aciertos')+(extra?' · '+extra:'')+'</span><div class="ac-est" aria-hidden="true">'+[40,70,95].map(x=>'<i'+(pct>=x?' class="on"':'')+'>★</i>').join('')+'</div>'+(o.otra?'<button class="ac-btn pri ac-otra">'+t('repetir')+'</button>':'');
    if(['quiz','orden','corrige','dictado','letras','clas','memo'].includes(k)) caja.innerHTML=''; caja.appendChild(r); if(o.otra) r.querySelector('.ac-otra').onclick=o.otra; if(o.fin) o.fin(ok,n,pct); };
  A[k](caja,D,{...o,fin});
 }};
})();
