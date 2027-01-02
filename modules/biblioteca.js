/* =====================================================================
   BIBLIOTECA · 50 clásicos de dominio público adaptados por nivel
   sub:  ''      elección de nivel a pantalla completa
         n:A2    estante del nivel        m:A2  matriz de contenidos
         c:ID    lectura con narración, glosario y actividades
   Textos en data/cuentos/*.js; recortes en biblioteca/recortes y data/ilustraciones.js.
   ===================================================================== */
(function(){
const e=s=>TEXTO.esc(s), t=k=>UI.t(k), LV=['A1','A2','B1','B2','C1','C2'], LG=['de','en','fr','es'];
const NOM={de:'Deutsch',en:'English',fr:'Français',es:'Español'};
const COD=new Set('de-rattenfaenger de-eulenspiegel de-faust en-robin-hood en-hamlet fr-tristan fr-notre-dame fr-cleves es-pano es-cid es-celestina es-dorado es-popol-vuh es-vida-sueno es-quijote fr-mousquetaires'.split(' '));
const LAM=new Set('de-undine de-kaltes-herz en-christmas-carol'.split(' '));
const ALICE={id:'de-alice',l:'de',n:'A2',t:'Alice im Wunderland',a:'Lewis Carroll',y:'1865',url:'biblioteca/alice/index.html',g:'wechsel'};
const TODO=LG.flatMap(l=>CUENTOS[l].map((c,i)=>Object.assign(c,{l,i})));
const deNivel=n=>{ const r=TODO.filter(c=>c.n===n); if(n==='A2') r.splice(2,0,ALICE); return r; };
const marco=c=>COD.has(c.id)?'codice':(LAM.has(c.id)||c.n==='A1'||c.n==='A2')?'lamina':'grabado';
const total=TODO.length+1;
let F='', player=null;
const host=()=>document.getElementById('m-bib2');
const ir=s=>xGo('cuentos',s);
/* recortes de grabados de dominio público; sin la imagen (versión en un solo archivo) queda el fondo de color */
const RC=id=>RECORTES.C[id]||['#8a5a12',[],''];
const recorte=(id,alt,perez)=>'<span class="esc" style="--ac:'+RC(id)[0]+'"><img src="biblioteca/recortes/'+(LV.includes(id)?'n':'')+id+'.webp" width="'+(LV.includes(id)?'360" height="780':'750" height="500')+'" alt="'+(alt?e(RC(id)[2]):'')+'"'+(perez?' loading="lazy"':'')+' decoding="async" onerror="this.remove()"></span>';
const credito=id=>RC(id)[1].map(n=>{ const l=RECORTES.L[n]; return e(l[0]?l[0]+', ':'')+'<a href="https://www.gutenberg.org/ebooks/'+n+'" target="_blank" rel="noopener"><i>'+e(l[1])+'</i></a> ('+e(l[2])+')'; }).join('; ');
const PROGR=id=>window.PROG?PROG.get('cuento',id):null;
const I={ play:'<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M7 4v16l13-8z"/></svg>', pausa:'<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M7 4h4v16H7zM13 4h4v16h-4z"/></svg>', atras:'<svg viewBox="0 0 24 24" aria-hidden="true"><path d="m15 5-7 7 7 7" fill="none" stroke="currentColor" stroke-width="2"/></svg>' };

/* ---------- 1 · nivel a pantalla completa ---------- */
function vNivel(){
  return '<div class="bb-niv"><header class="fo-cab"><button class="fo-ico" data-port>'+I.atras+'<span>'+t('portada')+'</span></button><b>'+t('biblioteca')+'</b><button class="fo-ico" data-s="m:">'+t('matriz')+'</button></header>'
   +'<h1>'+t('bibT')+'</h1><div class="bb-puertas">'+LV.map((n,i)=>{ const c=deNivel(n); return '<button class="bb-pu p'+i+'" data-s="n:'+n+'"><span class="bb-arco">'+recorte(n)+'</span><b>'+n+'</b><span class="bb-pt">'+t('n_'+n)+'</span><small>'+c.length+' '+t('obras')+'</small></button>'; }).join('')+'</div></div>';
}
/* ---------- 2 · estante ---------- */
function tapa(c){
  const p=PROGR(c.id), al=c===ALICE;
  const dentro=recorte(c.id,0,1)+'<span class="bb-tt" lang="'+c.l+'">'+e(c.t)+'</span><span class="bb-au">'+e(c.a)+' · '+e(c.y)+'</span><span class="bb-me"><i class="lg-t">'+c.l.toUpperCase()+'</i>'+(al?t('larga'):'')+(p!=null?'<i class="bb-ok">✓ '+p+' %</i>':'')+'</span>';
  return al?'<a class="bb-tapa" href="'+c.url+'">'+dentro+'</a>':'<button class="bb-tapa" data-s="c:'+c.id+'">'+dentro+'</button>';
}
const filtro=()=>'<div class="ac-seg bb-fil" role="group" aria-label="'+t('lengua')+'">'+[['',t('todas')]].concat(LG.map(l=>[l,NOM[l]])).map(([k,n])=>'<button data-f="'+k+'" aria-pressed="'+(F===k)+'">'+n+'</button>').join('')+'</div>';
const niveles=(n,p)=>'<nav class="bb-lv" aria-label="'+t('qNivel')+'">'+LV.map(x=>'<button data-s="'+p+':'+x+'"'+(x===n?' aria-current="page"':'')+'>'+x+'</button>').join('')+'</nav>';
function cab(n,p){ return '<header class="fo-cab"><button class="fo-ico" data-s="">'+I.atras+'<span>'+t('biblioteca')+'</span></button>'+niveles(n,p)+'<button class="fo-ico" data-s="'+(p==='n'?'m':'n')+':'+(n||'A1')+'"><span class="lg">'+t(p==='n'?'matriz':'estante')+'</span></button></header>'; }
function vEstante(n){
  const C=deNivel(n).filter(c=>!F||c.l===F);
  return cab(n,'n')+'<div class="fo-c"><div class="bb-tit"><h1>'+n+' <span>'+t('n_'+n)+'</span></h1>'+filtro()+'</div><div class="bb-est">'+C.map(tapa).join('')+'</div></div>';
}
/* ---------- 3 · matriz ---------- */
function gramDe(c){
  if(c.l==='de'){ const g=GRAM.find(x=>x.id===c.g), i=GRAM.indexOf(g), k=window.CAPITULOS?CAPITULOS.de(c.g):[]; return {t:g?g.t:c.g,ir:()=>{ goDestino('temas'); gramTheory(i); },ref:k}; }
  const u=IDIOMAS.data(c.l).U.find(x=>x.id===c.g); return {t:u.t,ir:()=>xGo('xunit','u:'+u.id),ref:u.ref.slice(0,1).map(r=>[r[0],'',r[1]])};
}
const refHTML=R=>R.map(r=>r[2]?'<a href="'+r[2]+'" target="_blank" rel="noopener">'+e(r[0])+'</a>':'<span><i>'+e(r[0])+'</i>'+(r[1]?', '+e(r[1]):'')+'</span>').join('<br>')||'—';
function vMatriz(n){
  const N=n?[n]:LV;
  return cab(n,'m')+'<div class="fo-c"><div class="bb-tit"><h1>'+t('matriz')+(n?' · '+n:'')+' <span>'+(n?t('n_'+n):total+' '+t('obras'))+'</span></h1>'+filtro()+'</div>'
   +N.map(x=>'<section class="bb-mz"><h2>'+x+' · '+t('n_'+x)+'</h2><div class="bb-tw"><table><thead><tr><th>'+t('obra')+'</th><th>'+t('ligada')+'</th><th>'+t('refer')+'</th><th>'+t('vocab')+'</th><th>'+t('escuchar')+'</th><th>PDF</th></tr></thead><tbody>'
    +deNivel(x).filter(c=>!F||c.l===F).map(c=>{ const g=gramDe(c), al=c===ALICE, d=al?0:NARRA[c.id]?NARRA[c.id][NARRA[c.id].length-1]:0;
      return '<tr><td>'+(al?'<a class="bb-ln" href="'+c.url+'">':'<button class="bb-ln" data-s="c:'+c.id+'">')+'<i class="lg-t">'+c.l.toUpperCase()+'</i> <span lang="'+c.l+'">'+e(c.t)+'</span>'+(al?'</a>':'</button>')+'<small>'+e(c.a)+'</small></td><td><button class="bb-ln" data-gr="'+c.id+'">'+e(g.t)+'</button></td><td class="bb-rf">'+refHTML(g.ref)+'</td><td>'+(al?'12 × '+t('glosario').toLowerCase():TEXTO.glosas(c.x).length+' + '+c.p.length+' (=, ≠)')+'</td><td>'+(d?Math.floor(d/60)+':'+String(Math.round(d%60)).padStart(2,'0'):'—')+'</td><td>'+(al?'—':'<button class="bb-ln" data-pdf="'+c.id+'">PDF</button>')+'</td></tr>'; }).join('')
    +'</tbody></table></div><p class="bb-lk"><button class="ac-btn" data-ju="'+x+'">'+t('actividades')+' '+x+'</button></p></section>').join('')+'</div>';
}
/* ---------- 4 · lectura ---------- */
/* marca glosas sin romper la división en frases: las marcas viajan como caracteres privados */
function frasesHTML(p,gl,ini){
  const base=gl.length; const m=p.replace(/\[([^\]|]+)(?:\|([^\]|]+))?\|([^\]]+)\]/g,(_,f,l,g)=>{ gl.push({f,l:l||f,g}); return '\uE000'+(gl.length-1)+'\uE001'+f+'\uE002'; });
  const pl=TEXTO.frases(TEXTO.plano(p)); let i=0, out='';
  pl.forEach((fr,k)=>{ let n=0, s=''; while(n<fr.length||(i<m.length&&m[i]==='\uE002')){ const ch=m[i++]; if(ch===undefined) break;
      if(ch==='\uE000'){ let q=''; while(m[i]!=='\uE001') q+=m[i++]; i++; s+='<span class="bbg" role="button" tabindex="0" data-g="'+q+'">'; }
      else if(ch==='\uE002') s+='</span>'; else { s+=e(ch); n++; } }
    while(i<m.length&&/\s/.test(m[i])) i++;
    out+='<span class="frs" data-i="'+(ini+k)+'">'+s+'</span> '; });
  return {h:out,n:pl.length,base};
}
const ROTA=[['pares','caza','corrige'],['huecos','sucesos','sa'],['dictado','caza','corrige'],['memo','huecos','orden'],['sa','dictado','caza'],['orden','pares','corrige']];
function actosDe(c){ const k=(c.i+LV.indexOf(c.n))%ROTA.length; let r=ROTA[k]; const x=c.s.filter(s=>s.split(' ').length<11).length; if(x<4) r=r.map(q=>q==='orden'?'huecos':q); if(datosDe('memo',c).length<6) r=r.map(q=>q==='memo'?'pares':q); r=[...new Set(r)]; if(!r.includes('sucesos')&&r.length<4) r=['sucesos',...r]; return ['quiz',...r,'escribe']; }
function datosDe(k,c){
  const gl=TEXTO.glosas(c.x), rnd=TEXTO.azar(c.id+k), g6=TEXTO.mezcla(gl.filter((x,i,a)=>a.findIndex(y=>y.g===x.g)===i),rnd);
  const P=TEXTO.parrafos(c.x), j=1+Math.floor(rnd()*Math.max(1,P.length-2)), pas=P.slice(j,j+2).join(' ');
  return {quiz:()=>c.q.map(JUEGOS.cq), sucesos:()=>c.s, pares:()=>g6.slice(0,6).map(x=>({a:x.l,b:x.g})), memo:()=>g6.filter(x=>x.g.length<24&&x.l.length<20).slice(0,6).map(x=>({a:x.l,b:x.g})),
   sa:()=>c.p.map(JUEGOS.csa), corrige:()=>c.f, dictado:()=>TEXTO.mezcla(c.s,rnd).slice(0,3), orden:()=>c.s.map(s=>s.replace(/\.$/,'')).filter(s=>s.split(' ').length<12), huecos:()=>JUEGOS.dHuecos(c,pas), caza:()=>JUEGOS.dCaza(c,pas),
   escribe:()=>({c:t('w_'+c.n),k:c.id})}[k]();
}
const nomAct=k=>k==='quiz'?t('comprension'):t('g_'+k);
function vLectura(id){
  const c=TODO.find(x=>x.id===id); if(!c) return vNivel();
  const P=TEXTO.parrafos(c.x), gl=[]; let n=1; const cuerpo=P.map((p,i)=>{ const r=frasesHTML(p,gl,n); n+=r.n; return '<p'+(i?'':' class="ini"')+'>'+r.h+'</p>'; }).join('');
  const L=deNivel(c.n).filter(x=>x!==ALICE&&x.l===c.l), sig=L[(L.indexOf(c)+1)%L.length]!==c?L[(L.indexOf(c)+1)%L.length]:null, prox=TODO.find(x=>x.l===c.l&&x.n===LV[LV.indexOf(c.n)+1]);
  const s2=(L.indexOf(c)===L.length-1?prox:null)||sig, g=gramDe(c), ac=actosDe(c);
  return '<div class="bb-lib" style="--ac:'+RC(c.id)[0]+'"><header class="fo-cab bb-cab"><button class="fo-ico" data-s="n:'+c.n+'">'+I.atras+'<span>'+c.n+'</span></button>'
   +'<div class="bb-rep" role="group" aria-label="'+t('escuchar')+'"><button class="bb-play" aria-label="'+t('escuchar')+'">'+I.play+'</button><input type="range" class="bb-seek" min="0" max="100" value="0" step="0.1" aria-label="'+t('escuchar')+'"><span class="bb-tm">0:00</span><button class="bb-vel" aria-label="'+t('velocidad')+'">1×</button></div>'
   +'<span class="bb-hz"><button class="fo-ico" data-aju="ad" aria-label="'+t('ajustes')+'">Aa</button><button class="fo-ico" data-pdf="'+c.id+'">PDF</button></span></header>'
   +'<article class="bb-hoja m-'+marco(c)+'" lang="'+c.l+'">'+recorte(c.id,1)
   +'<p class="bb-k">'+NOM[c.l]+' · '+c.n+'</p><h1 class="frs" data-i="0">'+e(c.t)+'</h1><p class="bb-a">'+e(c.a)+' · '+e(c.y)+'</p><div class="bb-orn" aria-hidden="true">❧</div>'
   +'<div class="bb-tx">'+cuerpo+'</div><div class="bb-orn" aria-hidden="true">❦</div></article>'
   +'<div class="fo-c bb-ext"><p class="ac-note">'+t('tocar')+'</p>'
   +'<details class="bb-det"><summary>'+t('glosario')+' <small>'+gl.length+'</small></summary><table class="bb-gl">'+gl.map(x=>'<tr><td lang="'+c.l+'"><b>'+e(x.l)+'</b></td><td>'+e(x.g)+'</td><td><button class="bb-oir" data-o="'+e(x.l)+'" aria-label="'+t('escuchar')+': '+e(x.l)+'">♪</button></td></tr>').join('')+'</table></details>'
   +'<details class="bb-det"><summary>'+t('contexto')+'</summary><p lang="es">'+e(c.c)+'</p><p>'+t('recortes')+': '+credito(c.id)+'.</p><p>'+t('ligada')+': <button class="bb-ln" data-gr="'+c.id+'">'+e(g.t)+'</button></p></details>'
   +'<h2 class="bb-h2">'+t('actividades')+'</h2><div class="bb-acts">'+ac.map((k,i)=>'<button class="bb-ab" data-a="'+k+'" aria-expanded="false">'+JUEGOS.icono(k)+'<span>'+nomAct(k)+'</span></button>').join('')+'</div><div class="bb-act" id="bbAct"></div>'
   +(s2?'<button class="bb-sig" data-s="c:'+s2.id+'"><small>'+t('sigObra')+' · '+s2.n+'</small><b lang="'+s2.l+'">'+e(s2.t)+'</b></button>':'')+'</div></div>';
}
/* ---------- narración sincronizada ---------- */
function Lector(c,el){
  const T=(typeof NARRA!=='undefined'&&NARRA[c.id])||null, F0=[...el.querySelectorAll('.frs')], b=el.querySelector('.bb-play'), sk=el.querySelector('.bb-seek'), tm=el.querySelector('.bb-tm'), vb=el.querySelector('.bb-vel');
  const VS=[1,.85,.7,1.15]; let vi=0, a=null, voz=false, i=0, on=false, act=-1, muerto=false;
  const mmss=s=>Math.floor(s/60)+':'+String(Math.floor(s%60)).padStart(2,'0');
  const ui=()=>{ b.innerHTML=on?I.pausa:I.play; b.setAttribute('aria-label',t(on?'pausa':'escuchar')); };
  const marca=k=>{ if(k===act) return; act=k; F0.forEach(f=>f.classList.toggle('son',+f.dataset.i===k)); const f=F0[k]; if(f&&on){ const r=f.getBoundingClientRect(); if(r.top<90||r.bottom>innerHeight-60) f.scrollIntoView({block:'center',behavior:matchMedia('(prefers-reduced-motion: reduce)').matches?'auto':'smooth'}); } };
  if(T){ a=new Audio('biblioteca/audio/'+c.id+'.mp3'); a.preload='none'; const D=T[T.length-1]; tm.textContent=mmss(D);
    a.ontimeupdate=()=>{ if(!sk.matches(':active')) sk.value=a.currentTime/D*100; tm.textContent=mmss(a.currentTime)+' / '+mmss(D); let k=0; while(k<T.length-2&&T[k+1]<=a.currentTime+.05) k++; if(on) marca(k); };
    a.onended=()=>{ on=false; ui(); marca(-1); };
    a.onerror=()=>{ if(muerto) return; voz=true; a=null; sk.hidden=true; tm.textContent=''; if(on) dice(i); };
  } else { voz=true; sk.hidden=true; tm.textContent=''; }
  function dice(k){ if(muerto||!on) return; if(k>=F0.length){ on=false; i=0; ui(); marca(-1); return; } i=k; marca(k); VOZ.di(F0[k].textContent,c.l,{vel:.94*VS[vi],reg:c.v==='es-419'?'es-CO':undefined,fin:()=>{ if(on&&i===k) dice(k+1); }}); }
  const X={ alterna(){ on=!on; ui(); if(voz){ if(on) dice(i); else VOZ.para(); return; } if(on){ VOZ.para(); a.playbackRate=VS[vi]; const p=a.play(); if(p) p.catch(()=>{ if(a&&!a.error){ on=false; ui(); } }); } else a.pause(); },
   ve(k){ i=k; if(!voz&&a){ a.currentTime=T[k]; marca(k); } else if(on) dice(k); }, sonando:()=>on, fin(){ muerto=true; on=false; if(a){ a.pause(); a.removeAttribute('src'); } VOZ.para(); } };
  b.onclick=X.alterna; sk.oninput=()=>{ if(a) a.currentTime=sk.value/100*T[T.length-1]; };
  vb.onclick=()=>{ vi=(vi+1)%VS.length; vb.textContent=String(VS[vi]).replace('.',',')+'×'; if(a) a.playbackRate=VS[vi]; else if(on) dice(i); };
  return X;
}
let pop=null;
function globo(s,c,g){ if(pop) pop.remove(); pop=document.createElement('div'); pop.className='gl-pop'; pop.setAttribute('role','status'); pop.innerHTML='<b lang="'+c.l+'">'+e(g.l)+'</b><span>'+e(g.g)+'</span><button aria-label="'+t('escuchar')+'">♪</button>'; document.body.appendChild(pop);
  const r=s.getBoundingClientRect(), w=pop.offsetWidth, h=pop.offsetHeight; pop.style.left=Math.max(8,Math.min(innerWidth-w-8,r.left+r.width/2-w/2))+'px'; pop.style.top=(r.top-h-8<60?r.bottom+8:r.top-h-8)+'px';
  pop.querySelector('button').onclick=x=>{ x.stopPropagation(); if(player&&player.sonando()) player.alterna(); VOZ.di(g.l,c.l,{reg:c.v==='es-419'?'es-CO':undefined}); }; }
const quita=()=>{ if(pop){ pop.remove(); pop=null; } };
document.addEventListener('scroll',quita,{passive:true});
document.addEventListener('click',x=>{ if(pop&&!x.target.closest('.bbg,.gl-pop')) quita(); });
document.addEventListener('keydown',x=>{ if(x.key==='Escape') quita(); });
function alambraLectura(el,c){
  (window.requestIdleCallback||setTimeout)(()=>VOZ.prepara(c.l));
  player=Lector(c,el); const gl=TEXTO.glosas(c.x);
  const tx=el.querySelector('.bb-hoja');
  tx.onclick=x=>{ const g=x.target.closest('.bbg'); if(g){ globo(g,c,gl[+g.dataset.g]); return; } const f=x.target.closest('.frs'); if(f&&player.sonando()) player.ve(+f.dataset.i); };
  tx.onkeydown=x=>{ if((x.key==='Enter'||x.key===' ')&&x.target.matches('.bbg')){ x.preventDefault(); globo(x.target,c,gl[+x.target.dataset.g]); } };
  el.querySelectorAll('.bb-oir').forEach(b=>b.onclick=()=>VOZ.di(b.dataset.o,c.l,{reg:c.v==='es-419'?'es-CO':undefined}));
  const caja=el.querySelector('#bbAct'), R={};
  el.querySelectorAll('.bb-ab').forEach(b=>b.onclick=()=>{ const k=b.dataset.a; el.querySelectorAll('.bb-ab').forEach(q=>q.setAttribute('aria-expanded',q===b)); if(player.sonando()) player.alterna();
    const lanza=()=>JUEGOS.monta(k,caja,datosDe(k,c),{l:c.l,v:c.v||c.l,simple:true,otra:k==='escribe'?null:lanza,fin:(ok,n,p)=>{ R[k]=p; b.classList.add('hecho'); const v=Object.values(R); if(window.PROG) PROG.set('cuento',c.id,Math.round(v.reduce((x,y)=>x+y,0)/v.length)); }}); lanza(); caja.scrollIntoView({block:'nearest',behavior:'smooth'}); });
}
/* ---------- cuadernillo imprimible: texto, glosario, ejercicios y soluciones ---------- */
function htmlPDF(id){
  const c=TODO.find(x=>x.id===id), gl=TEXTO.glosas(c.x), P=TEXTO.parrafos(c.x), rn=k=>TEXTO.azar(c.id+k), mz=TEXTO.mezcla, ab='abcdefgh';
  const lang=' lang="'+c.l+'"', h2=s=>'<h2>'+s+'</h2>'; const ps=mz(gl.filter((x,i,a)=>a.findIndex(y=>y.g===x.g)===i),rn('p')).slice(0,6), pb=mz(ps,rn('q')); const su=mz(c.s,rn('s')), sa=c.p.map(JUEGOS.csa), sb=mz(sa,rn('t'));
  const Q=c.q.map(q=>{ const o=q.split('|'); return {p:o[0],c:o[1],o:mz(o.slice(1),rn(o[0]))}; });
  const hu=JUEGOS.dHuecos(c,P.slice(1,3).join(' ')), hg=hu.tr.filter(x=>x[0]==='§').map(x=>x.slice(1)); let k=0;
  return '<div class="cu-pdf"'+lang+' style="--ac:'+RC(c.id)[0]+'"><div class="cu-port">'+recorte(c.id)+'<p class="cu-nv">'+NOM[c.l]+' · '+c.n+'</p><h1>'+e(c.t)+'</h1><p class="cu-a">'+e(c.a)+' · '+e(c.y)+'</p></div>'
   +'<div class="cu-tx">'+P.map(p=>'<p>'+p.replace(/\[([^\]|]+)(?:\|[^\]|]+)?\|([^\]]+)\]/g,(m,f)=>'\uE000'+f+'\uE001').split(/(\uE000[^\uE001]*\uE001)/).map(s=>s[0]==='\uE000'?'<u>'+e(s.slice(1,-1))+'</u><sup>'+(++k)+'</sup>':e(s)).join('')+'</p>').join('')+'</div>'
   +h2(t('glosario'))+'<ol class="cu-gl">'+gl.map(g=>'<li><b>'+e(g.l)+'</b> '+e(g.g)+'</li>').join('')+'</ol>'
   +'<div class="cu-ej">'+h2('1 · '+t('comprension'))+'<ol>'+Q.map(q=>'<li>'+e(q.p)+'<br>'+q.o.map((o,i)=>'<span class="cu-op">'+ab[i]+') '+e(o)+'</span>').join(' ')+'</li>').join('')+'</ol>'
   +h2('2 · '+t('g_sucesos'))+'<ul class="cu-su">'+su.map(s=>'<li><i></i>'+e(s)+'</li>').join('')+'</ul>'
   +h2('3 · '+t('g_pares'))+'<table class="cu-pa">'+ps.map((x,i)=>'<tr><td>'+(i+1)+'. '+e(x.l)+'</td><td>'+ab[i]+') '+e(pb[i].g)+'</td></tr>').join('')+'</table>'
   +h2('4 · '+t('g_huecos'))+'<p class="cu-bk">'+mz(hg.concat(hu.extra),rn('h')).map(e).join(' · ')+'</p><p class="cu-hu">'+hu.tr.map(x=>x[0]==='§'?'<span class="cu-ra"></span>':e(x)).join('')+'</p>'
   +h2('5 · '+t('g_sa'))+'<table class="cu-pa">'+sa.map((x,i)=>'<tr><td>'+(i+1)+'. '+e(x.a)+' '+x.s+'</td><td>'+ab[i]+') '+e(sb[i].b)+'</td></tr>').join('')+'</table>'
   +h2('6 · '+t('g_corrige'))+'<ol>'+c.f.map(f=>'<li>'+e(f.split('|')[0]).replace(/~([^~]+)~/,'<u>$1</u>')+' → <span class="cu-ra"></span></li>').join('')+'</ol>'
   +h2('7 · '+t('g_escribe'))+'<p>'+t('w_'+c.n)+'</p>'+'<div class="cu-ln"></div>'.repeat(8)+'</div>'
   +'<div class="cu-sol">'+h2(t('solucion'))+'<p>1: '+Q.map((q,i)=>(i+1)+ab[q.o.indexOf(q.c)]).join(', ')+' · 2: '+su.map(s=>c.s.indexOf(s)+1).join('-')+' · 3: '+ps.map((x,i)=>(i+1)+ab[pb.indexOf(x)]).join(', ')+' · 4: '+hg.map(e).join(', ')+' · 5: '+sa.map((x,i)=>(i+1)+ab[sb.indexOf(x)]).join(', ')+' · 6: '+c.f.map(f=>e(f.split('|')[1])).join(' / ')+'</p>'
   +'<p class="cu-pie">Deutsch · Atelier · © Juan Fernando Martínez Cristancho. '+t('lema')+'.</p></div></div>';
}
async function pdf(id){
  const u='biblioteca/pdf/'+id+'.pdf';
  if(location.protocol.startsWith('http')&&UI.l()==='es'){ const w=window.open('','_blank'); try{ const r=await fetch(u,{method:'HEAD'}); if(r.ok&&/pdf/.test(r.headers.get('content-type')||'')){ if(w) w.location=new URL(u,location.href).href; else location.href=u; return; } }catch(x){} if(w) w.close(); }
  imprimir(htmlPDF(id));
}
/* ---------- montaje ---------- */
function pinta(sub){
  const el=host(); if(!el) return; if(player){ player.fin(); player=null; } quita(); sub=sub||'';
  const k=sub[0], v=sub.slice(2); let c=null;
  if(k==='n'&&LV.includes(v)){ el.innerHTML=vEstante(v); if(window.PORTADA) PORTADA.nivel(v); } else if(k==='m') el.innerHTML=vMatriz(LV.includes(v)?v:''); else if(k==='c'&&(c=TODO.find(x=>x.id===v))){ el.innerHTML=vLectura(v); alambraLectura(el,c); } else el.innerHTML=vNivel();
  el.dataset.v=k||'0';
  el.querySelectorAll('[data-s]').forEach(b=>b.onclick=()=>{ try{sfx.nav();}catch(x){} ir(b.dataset.s); });
  el.querySelectorAll('[data-f]').forEach(b=>b.onclick=()=>{ F=b.dataset.f; pinta(sub); });
  el.querySelectorAll('[data-port]').forEach(b=>b.onclick=()=>xGo('portada',''));
  el.querySelectorAll('[data-pdf]').forEach(b=>b.onclick=()=>pdf(b.dataset.pdf));
  el.querySelectorAll('[data-gr]').forEach(b=>b.onclick=()=>{ const q=b.dataset.gr==='de-alice'?ALICE:TODO.find(x=>x.id===b.dataset.gr); if(IDIOMAS.get()!==q.l) IDIOMAS.set(q.l,true); gramDe(q).ir(); });
  el.querySelectorAll('[data-ju]').forEach(b=>b.onclick=()=>{ if(window.PORTADA) PORTADA.nivel(b.dataset.ju); if(F&&F!==IDIOMAS.get()) IDIOMAS.set(F,true); xGo('juegos',''); });
}
window.BIBLIOTECA={pinta,htmlPDF,frasesHTML,todos:TODO,total,ALICE,actosDe,filtra:l=>{ F=l||''; },titulo:s=>{ const c=s&&s[0]==='c'&&TODO.find(x=>x.id===s.slice(2)); return c?c.t:t('biblioteca')+(s&&s[2]?' · '+s.slice(2):''); }};
})();
