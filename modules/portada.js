/* =====================================================================
   PORTADA · entrada sencilla y registro de las páginas a pantalla completa
   sub:  ''      elección de lengua       l:de   inicio de la lengua
   Las cuatro esquinas: Biblioteca (arriba izq.), Cultura (arriba der.),
   Ajustes (abajo izq.) y Lingüística (abajo der.).
   Todo lo demás (barra lateral, cursos, léxico…) sigue en «Todo el contenido».
   ===================================================================== */
(function(){
const e=s=>TEXTO.esc(s), t=k=>UI.t(k), LV=['A1','A2','B1','B2','C1','C2'], LG=['de','en','fr','es'], NOM={de:'Deutsch',en:'English',fr:'Français',es:'Español'};
let NIVEL='A1', visto=false; try{ const n=localStorage.getItem('da-nivel'); if(LV.includes(n)) NIVEL=n; visto=!!localStorage.getItem('da-visto'); }catch(x){}
const ponNivel=n=>{ NIVEL=n; if(typeof nvCur!=='undefined') nvCur=n; try{ localStorage.setItem('da-nivel',n); }catch(x){} };
const FOCO={portada:'port',cuentos:'bib2',juegos:'jueg'};
/* ---------- registro ---------- */
Object.assign(PAGES,{portada:['Portada','fo','port'],cuentos:['Biblioteca','fo','bib2'],juegos:['Actividades','fo','jueg']});
Object.keys(FOCO).forEach(k=>{ const id=FOCO[k]; SECS.push(id); if(!document.getElementById('m-'+id)){ const s=document.createElement('section'); s.id='m-'+id; s.className='hide foco'; document.querySelector('.content').prepend(s); } });
PAGES.home[0]='Resumen'; PAGES.xhome[0]='Resumen';
Object.assign(IC,{pt:'<path d="M4 21V9l8-6 8 6v12z"/><path d="M9 21v-6a3 3 0 0 1 6 0v6"/>',bb:'<path d="M4 4h4v16H4zM10 4h4v16h-4z"/><path d="m16 5 3.600-.8 3 15-3.600.8z"/>',jg:'<rect x="3" y="3" width="18" height="18" rx="4"/><circle cx="8.500" cy="8.500" r="1.300"/><circle cx="15.500" cy="15.500" r="1.300"/><circle cx="12" cy="12" r="1.300"/>'});
Object.assign(MINI,{portada:'pt',cuentos:'bb',juegos:'jg'}); Object.assign(COLOR,{cuentos:'#c9a227',juegos:'#84dcc0'});
Object.assign(RECT,{cuentos:['Biblioteca','50 clásicos adaptados'],juegos:['Actividades','Doce dinámicas']});
/* barra lateral: portada, biblioteca y actividades encabezan el menú de cualquier lengua y enfoque */
const _sn=sideNav; sideNav=function(){ if(!NAV[0]||NAV[0].go!=='portada'){ NAV.unshift({t:'Portada',go:'portada',ic:'pt'},{t:'Biblioteca',go:'cuentos',ic:'bb'},{t:'Actividades',go:'juegos',ic:'jg'}); const h=NAV.find(n=>n.go==='home'||n.go==='xhome'); if(h) h.t='Resumen'; } _sn(); };
const b0=document.getElementById('brandBtn'); if(b0) b0.onclick=()=>xGo('portada','');

/* ---------- banderas: dos países por lengua, porque ninguna variedad es la norma por defecto ---------- */
const BD={
 de:'<path fill="#2b2b2b" d="M0 0h40v13.300H0z"/><path fill="#d3352f" d="M0 13.300h40v13.400H0z"/><path fill="#f2bd3a" d="M0 26.700h40V40H0z"/>', at:'<path fill="#c8353c" d="M0 0h40v40H0z"/><path fill="#fff" d="M0 13.300h40v13.400H0z"/>',
 gb:'<path fill="#33477f" d="M0 0h40v40H0z"/><path stroke="#fff" stroke-width="8" d="M0 0l40 40M40 0 0 40"/><path stroke="#c8353c" stroke-width="3" d="M0 0l40 40M40 0 0 40"/><path fill="#fff" d="M14 0h12v40H14zM0 14h40v12H0z"/><path fill="#c8353c" d="M17 0h6v40h-6zM0 17h40v6H0z"/>', us:'<path fill="#fff" d="M0 0h40v40H0z"/><path fill="#c23b42" d="M0 0h40v4.400H0zM0 8.900h40v4.400H0zM0 17.800h40v4.400H0zM0 26.700h40v4.400H0zM0 35.600h40V40H0z"/><path fill="#33477f" d="M0 0h20v22.200H0z"/><g fill="#fff"><circle cx="5" cy="5" r="1.500"/><circle cx="14" cy="5" r="1.500"/><circle cx="9.500" cy="11" r="1.500"/><circle cx="5" cy="17" r="1.500"/><circle cx="14" cy="17" r="1.500"/></g>',
 fr:'<path fill="#33477f" d="M0 0h13.300v40H0z"/><path fill="#fff" d="M13.300 0h13.400v40H13.300z"/><path fill="#c8353c" d="M26.700 0H40v40H26.700z"/>', qc:'<path fill="#2f5fa8" d="M0 0h40v40H0z"/><path fill="#fff" d="M16 0h8v40h-8zM0 16h40v8H0z"/><g fill="#fff"><path d="M8 3l3 5-3 5-3-5zM32 3l3 5-3 5-3-5zM8 27l3 5-3 5-3-5zM32 27l3 5-3 5-3-5z"/></g>',
 co:'<path fill="#f2c430" d="M0 0h40v20H0z"/><path fill="#33477f" d="M0 20h40v10H0z"/><path fill="#c8353c" d="M0 30h40v10H0z"/>', es:'<path fill="#c8353c" d="M0 0h40v40H0z"/><path fill="#f2c430" d="M0 10h40v20H0z"/>'};
const PAR={de:['de','at'],en:['gb','us'],fr:['fr','qc'],es:['co','es']}; let nb=0;
function bandera(l){ const id='bd'+(nb++), [a,b]=PAR[l]; return '<svg class="pt-bd" viewBox="0 0 40 40" aria-hidden="true"><defs><clipPath id="'+id+'"><circle cx="20" cy="20" r="19"/></clipPath><clipPath id="'+id+'b"><path d="M40 0V40H0z"/></clipPath></defs><g clip-path="url(#'+id+')">'+BD[a]+'<g clip-path="url(#'+id+'b)">'+BD[b]+'</g><path d="M40 0 0 40" stroke="#fff" stroke-width="1.600"/></g><circle cx="20" cy="20" r="19" fill="none" stroke="rgba(0,0,0,.14)"/></svg>'; }
const ES={bib:'<path d="M4 4h4v16H4zM10 4h4v16h-4z"/><path d="m16 5 3.600-.8 3 15-3.600.8z"/>',cul:'<circle cx="12" cy="12" r="9"/><path d="M3 12h18M12 3c3.500 3 3.500 15 0 18M12 3c-3.500 3-3.500 15 0 18"/>',aju:'<path d="M4 7h9M17 7h3M4 17h3M11 17h9"/><circle cx="15" cy="7" r="2"/><circle cx="9" cy="17" r="2"/>',lin:'<path d="M12 4v4M12 8 6 13M12 8l6 5M6 13v3M18 13v3"/><circle cx="12" cy="4" r="1.500"/><circle cx="6" cy="18" r="1.800"/><circle cx="18" cy="18" r="1.800"/>'};
const esq=(k,p,n)=>'<button class="esq '+p+'" data-e="'+k+'"><svg viewBox="0 0 24 24" aria-hidden="true">'+ES[k]+'</svg><span>'+n+'</span></button>';
const esquinas=()=>esq('bib','ai',t('biblioteca'))+esq('cul','ad',t('cultura'))+esq('aju','bi',t('ajustes'))+esq('lin','bd',t('ling'));

function vLenguas(){
  const l=IDIOMAS.get();
  return '<div class="pt">'+esquinas()+'<div class="pt-c"><p class="pt-m"><img src="'+(document.querySelector('.brand .seal')||{}).src+'" alt="" width="54" height="54">Atelier</p><h1>'+t('qLengua')+'</h1><div class="pt-l">'
   +LG.map(k=>'<button class="pt-p" data-l="'+k+'">'+bandera(k)+'<span>'+t(k)+'</span></button>').join('')+'</div>'
   +'<p class="pt-n">A1 – C2 · '+t('gratis')+'</p>'+(visto?'<button class="pt-s" data-l="'+l+'">'+t('seguir')+': '+t(l)+' '+NIVEL+' ›</button>':'')+'</div></div>';
}
const IT={leer:'<path d="M12 6c-2-1.500-4.400-2.100-8-1.900v13.900c3.600-.2 6 .4 8 1.900 2-1.500 4.400-2.100 8-1.900V4.100c-3.600-.2-6 .4-8 1.900zM12 6v14"/>',jugar:'<rect x="3.500" y="3.500" width="17" height="17" rx="4"/><circle cx="8.500" cy="8.500" r="1.200"/><circle cx="12" cy="12" r="1.200"/><circle cx="15.500" cy="15.500" r="1.200"/>',gram:'<path d="M4 6h16M4 12h10M4 18h13"/><path d="m17 10 3 2-3 2"/>',escribir:'<path d="M12 20h9"/><path d="M16.400 3.600a2.100 2.100 0 1 1 3 3L7 19l-4 1 1-4z"/>'};
function vInicio(l){
  return '<div class="pt">'+esquinas()+'<div class="pt-c"><button class="pt-lg" data-l="">'+bandera(l)+'<span>'+t(l)+'</span><small>'+t('cambiar')+'</small></button><h1>'+t('qNivel')+'</h1>'
   +'<div class="pt-v" role="group" aria-label="'+t('qNivel')+'">'+LV.map(n=>'<button data-n="'+n+'" aria-pressed="'+(n===NIVEL)+'">'+n+'</button>').join('')+'</div><p class="pt-n"><span id="ptNv">'+t('n_'+NIVEL)+'</span> · <button class="pt-tx" data-g="test">'+t('nose')+'</button></p>'
   +'<div class="pt-g">'+['leer','jugar','gram','escribir'].map(k=>'<button class="pt-k k-'+k+'" data-g="'+k+'"><svg viewBox="0 0 24 24" aria-hidden="true">'+IT[k]+'</svg><b>'+t(k)+'</b><small>'+t(k+'D')+'</small></button>').join('')+'</div>'
   +'<p class="pt-r">'+[['itin','itin'],['conj','conj'],['dic','dic'],['todo','todo']].map(([k,n])=>'<button class="pt-tx" data-g="'+k+'">'+t(n)+'</button>').join('')+'</p></div></div>';
}
function lleva(g){
  const l=IDIOMAS.get(), de=l==='de', n=NIVEL;
  ({leer:()=>{ BIBLIOTECA.filtra(l); xGo('cuentos','n:'+n); }, jugar:()=>xGo('juegos',''), escribir:()=>xGo('juegos','j:escribe'), gram:()=>{ if(de) goNivel(n,'temas'); else xGo('xnivel','n:'+n); },
    test:()=>goDestino(de?'examen':'xexam'), itin:()=>xGo('curso','c:'+n), conj:()=>goDestino('conj'), dic:()=>goDestino(de?'buscar':'xdic'), todo:()=>goDestino(de?'home':'xhome')})[g]();
}
/* ---------- esquinas ---------- */
let D=null;
function panel(lado,tit,html){
  if(!D){ D=document.createElement('dialog'); D.className='es-p'; document.body.appendChild(D); D.addEventListener('click',x=>{ if(x.target===D) D.close(); }); D.addEventListener('close',()=>VOZ.para()); }
  D.className='es-p '+lado; D.setAttribute('aria-label',tit); D.innerHTML='<div class="es-h"><h2>'+tit+'</h2><button class="es-x" aria-label="'+t('cerrar')+'">✕</button></div><div class="es-c">'+html+'</div>'; D.querySelector('.es-x').onclick=()=>D.close(); if(!D.open) D.showModal(); return D;
}
const az=a=>a[Math.floor(Math.random()*a.length)], lang4=l=>'<div class="ac-seg" role="group" aria-label="'+t('lengua')+'">'+LG.map(k=>'<button data-cl="'+k+'" aria-pressed="'+(k===l)+'">'+NOM[k]+'</button>').join('')+'</div>';
function cultura(l){
  const C=CULT[l], f=az(C.voc.filas), ex=[['pcult',t('paises')]].concat(l==='de'?[['oest','Österreich'],['schw','Schweiz']]:[]);
  const p=panel('ad',t('cultura'),lang4(l)+'<section class="es-s"><h3>'+t('sabias')+'</h3><p class="es-g" lang="es">'+e(az(C.sabias))+'</p><button class="pt-tx" data-ot>'+t('otra')+' ↻</button></section><section class="es-s"><h3>'+t('variedad')+'</h3><table class="es-t">'+C.voc.cab.map((h,i)=>'<tr><th>'+e(h)+'</th><td>'+e(f[i]||'—')+'</td></tr>').join('')+'</table></section><div class="es-b">'+ex.map(([k,n])=>'<button class="ac-btn" data-go="'+k+'">'+n+'</button>').join('')+'</div>');
  p.querySelectorAll('[data-cl]').forEach(b=>b.onclick=()=>cultura(b.dataset.cl)); p.querySelector('[data-ot]').onclick=()=>cultura(l);
  p.querySelectorAll('[data-go]').forEach(b=>b.onclick=()=>{ p.close(); if(IDIOMAS.get()!==l) IDIOMAS.set(l,true); goDestino(b.dataset.go); });
}
function linguistica(){
  const r=az(SWADESH), o=[['es',r[0]],['de',r[1]],['en',r[2]],['fr',r[3]]];
  const p=panel('bd',t('ling'),'<section class="es-s"><h3>'+t('cuatro')+'</h3><div class="es-4">'+o.map(([k,w])=>'<button data-w="'+k+'" lang="'+k+'"><small>'+k.toUpperCase()+'</small><b>'+e(w)+'</b></button>').join('')+'</div>'+(r[4]?'<p class="es-g" lang="es">'+e(r[4])+'</p>':'')+'<button class="pt-tx" data-ot>'+t('otra')+' ↻</button></section><section class="es-s"><h3>'+t('explorar')+'</h3><div class="es-ch">'+LING.areas.map(([k,n])=>'<button class="ac-chip" data-ar="'+k+'">'+e(n)+'</button>').join('')+'</div></section><section class="es-s"><h3>'+t('herr')+'</h3><div class="es-ch">'+[['arbol','Árbol sintáctico'],['afi','AFI'],['seg','Segmentador'],['kwic','KWIC'],['swadesh','Swadesh']].map(([k,n])=>'<button class="ac-chip" data-to="'+k+'">'+n+'</button>').join('')+'</div></section>');
  p.querySelector('[data-ot]').onclick=linguistica; p.querySelectorAll('[data-w]').forEach(b=>b.onclick=()=>VOZ.di(b.querySelector('b').textContent,b.dataset.w));
  p.querySelectorAll('[data-ar]').forEach(b=>b.onclick=()=>{ p.close(); xGo('lnarea','a:'+b.dataset.ar); }); p.querySelectorAll('[data-to]').forEach(b=>b.onclick=()=>{ p.close(); xGo('lntool','t:'+b.dataset.to); });
}
function ajustes(){
  const osc=document.documentElement.dataset.theme==='dark';
  const p=panel('bi',t('ajustes'),'<section class="es-s"><h3>'+t('idioma')+'</h3><div class="ac-seg">'+LG.map(k=>'<button data-ui="'+k+'" aria-pressed="'+(UI.l()===k)+'">'+NOM[k]+'</button>').join('')+'</div></section>'
   +'<section class="es-s"><h3>'+t('voz')+'</h3>'+LG.map(l=>'<label class="es-vz"><span>'+NOM[l]+'</span><select data-vz="'+l+'"><option value="">'+t('vozAuto')+'</option>'+VOZ.lista(l).slice(0,12).map(v=>'<option'+(VOZ.preferida(l)===v.name?' selected':'')+' value="'+e(v.name)+'">'+e(v.name)+' ('+v.lang+')</option>').join('')+'</select><button class="bb-oir" data-pr="'+l+'" aria-label="'+t('escuchar')+' '+NOM[l]+'">♪</button></label>').join('')+'</section><label class="ac-chk"><input type="checkbox" id="esTm"'+(osc?' checked':'')+'> '+t('tema')+'</label><div class="es-b"><button class="ac-btn" data-pg>'+t('progreso')+'</button></div>');
  p.querySelectorAll('[data-ui]').forEach(b=>b.onclick=()=>{ INTERFAZ.set(b.dataset.ui); refresca(); ajustes(); });
  p.querySelectorAll('[data-vz]').forEach(s=>s.onchange=()=>VOZ.elige(s.dataset.vz,s.value));
  p.querySelectorAll('[data-pr]').forEach(b=>b.onclick=()=>VOZ.di({de:'Schön, dass Sie da sind.',en:'It is lovely to have you here.',fr:'Je suis ravi de vous accueillir.',es:'Qué gusto tenerle por aquí.'}[b.dataset.pr],b.dataset.pr));
  p.querySelector('#esTm').onchange=x=>{ if(window.rdSet) rdSet({...rdGet(),paper:x.target.checked?'negro':'blanco'}); else { ti=x.target.checked?1:0; applyTheme(); } };
  p.querySelector('[data-pg]').onclick=()=>{ p.close(); goDestino('pprog'); };
}
function pinta(sub){
  const el=document.getElementById('m-port'), l=sub&&sub[0]==='l'&&LG.includes(sub.slice(2))?sub.slice(2):'';
  if(l&&IDIOMAS.get()!==l) IDIOMAS.set(l,true);
  if(l&&!visto){ visto=true; try{ localStorage.setItem('da-visto','1'); }catch(x){} }
  el.innerHTML=l?vInicio(l):vLenguas();
  el.querySelectorAll('[data-l]').forEach(b=>b.onclick=()=>{ const k=b.dataset.l; if(k&&k!==IDIOMAS.get()) IDIOMAS.set(k,true); xGo('portada',k?'l:'+k:''); });
  el.querySelectorAll('[data-n]').forEach(b=>b.onclick=()=>{ ponNivel(b.dataset.n); son(); el.querySelectorAll('[data-n]').forEach(q=>q.setAttribute('aria-pressed',q===b)); el.querySelector('#ptNv').textContent=t('n_'+NIVEL); });
  el.querySelectorAll('[data-g]').forEach(b=>b.onclick=()=>lleva(b.dataset.g));
  el.querySelectorAll('[data-e]').forEach(b=>b.onclick=()=>({bib:()=>{ BIBLIOTECA.filtra(''); xGo('cuentos',''); },cul:()=>cultura(IDIOMAS.get()),aju:ajustes,lin:linguistica})[b.dataset.e]());
}
const son=()=>{ try{ sfx.tap(); }catch(x){} };
/* ---------- actividades ---------- */
let jv=0;
function pintaJ(sub){
  const el=document.getElementById('m-jueg'), l=IDIOMAS.get(), k=sub&&sub[0]==='j'?sub.slice(2):''; jv++; VOZ.para();
  const cab='<header class="fo-cab"><button class="fo-ico" data-v><svg viewBox="0 0 24 24" aria-hidden="true"><path d="m15 5-7 7 7 7" fill="none" stroke="currentColor" stroke-width="2"/></svg><span>'+(k?t('actividades'):t('portada'))+'</span></button><nav class="bb-lv" aria-label="'+t('qNivel')+'">'+LV.map(n=>'<button data-n="'+n+'"'+(n===NIVEL?' aria-current="page"':'')+'>'+n+'</button>').join('')+'</nav><label class="fo-lg"><span class="sr">'+t('lengua')+'</span><select data-lg>'+LG.map(x=>'<option value="'+x+'"'+(x===l?' selected':'')+'>'+NOM[x]+'</option>').join('')+'</select></label></header>';
  if(!k||!JUEGOS.LISTA.includes(k)){
    el.innerHTML=cab+'<div class="fo-c"><div class="bb-tit"><h1>'+t('actividades')+' <span>'+NOM[l]+' · '+NIVEL+'</span></h1></div><div class="ju-g">'+JUEGOS.LISTA.map(x=>{ const p=window.PROG?PROG.get('juego',l+'-'+NIVEL+'-'+x):null; return '<button class="ju-t" data-j="'+x+'">'+JUEGOS.icono(x)+'<b>'+t('g_'+x)+'</b><small>'+t('g_'+x+'D')+'</small>'+(p!=null?'<i class="bb-ok">✓ '+p+' %</i>':'')+'</button>'; }).join('')+'</div></div>';
  } else {
    el.innerHTML=cab+'<div class="fo-c ju-c"><div class="bb-tit"><h1>'+t('g_'+k)+' <span>'+NOM[l]+' · '+NIVEL+'</span></h1></div><div id="juCaja"></div><p class="ju-f"></p></div>';
    const caja=el.querySelector('#juCaja'), pie=el.querySelector('.ju-f');
    const ronda=()=>{ const r=JUEGOS.datos(k,l,NIVEL); pie.innerHTML=r.texto?'<button class="pt-tx" data-c="'+r.texto.id+'">'+t('leer')+': «'+e(r.texto.t)+'» ›</button>':''; pie.querySelectorAll('[data-c]').forEach(b=>b.onclick=()=>xGo('cuentos','c:'+b.dataset.c));
      JUEGOS.monta(k,caja,r.D,{l,v:r.v||l,otra:k==='escribe'?null:ronda,fin:(a,n,p)=>{ if(window.PROG) PROG.set('juego',l+'-'+NIVEL+'-'+k,p); }}); };
    ronda();
  }
  el.querySelector('[data-v]').onclick=()=>k?xGo('juegos',''):xGo('portada','l:'+l);
  el.querySelectorAll('[data-n]').forEach(b=>b.onclick=()=>{ ponNivel(b.dataset.n); pintaJ(sub); });
  el.querySelector('[data-lg]').onchange=x=>{ IDIOMAS.set(x.target.value,true); xGo('juegos',sub||''); pintaJ(sub); };
  el.querySelectorAll('[data-j]').forEach(b=>b.onclick=()=>xGo('juegos','j:'+b.dataset.j));
}
/* ---------- enrutado ---------- */
const subAct=p=>{ const h=HIST.pila[HIST.i]; return h&&h.go===p?h.sub:''; };
function monta(p){ const s=subAct(p); (p==='portada'?pinta:p==='cuentos'?BIBLIOTECA.pinta:pintaJ)(s); titulo(p,s); }
function titulo(p,s){ document.title=(p==='cuentos'?BIBLIOTECA.titulo(s):p==='juegos'?t(s?'g_'+s.slice(2):'actividades'):t('lema'))+' · Atelier'; }
const _gm=goMode;
goMode=function(p){
  const antes=document.documentElement.classList.contains('en-foco'); if(p!=='cuentos') BIBLIOTECA_calla();
  _gm(p); const f=!!FOCO[page]; document.documentElement.classList.toggle('en-foco',f);
  if(!f&&FOCO[navSel]){ navSel=page; sideNav(); }
  if(f){ navSel=page; monta(page); } else if(antes) document.title=(PAGES[page]?PAGES[page][0]+' · ':'')+'Atelier';
};
/* restauración desde el LMS: el subestado llega después de abrir la página */
Object.keys(FOCO).forEach(p=>{ HSUB[p]=s=>{ if(subAct(p)!==s) xGo(p,s); }; });
function BIBLIOTECA_calla(){ const s=document.getElementById('m-bib2'); if(s&&s.dataset.v==='c'&&page==='cuentos'){ BIBLIOTECA.pinta(''); } }
function refresca(){ if(FOCO[page]) monta(page); }
/* en inglés, francés y español, las páginas que solo tienen contenido alemán llevan a su equivalente */
const EQ={nivel:'xnivel',temas:'xtemas',examen:'xexam',immers:'xvid',buscar:'xdic',home:'xhome'};
const _gd=goDestino; goDestino=function(g){ return _gd(IDIOMAS.get()!=='de'&&EQ[g]?EQ[g]:g); };
window.PORTADA={nivel:ponNivel,actual:()=>NIVEL,refresca,FOCO,bandera};
sideNav();
})();
