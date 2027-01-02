#!/usr/bin/env node
/* Prueba de extremo a extremo (requiere Playwright y un servidor local):
     python -m http.server 8123 &   node tools/probar.js http://localhost:8123/index.html
   Recorre los cuentos, resuelve todas las actividades en 4 lenguas × 6 niveles y
   comprueba historial, impresión, corrector (con respuesta simulada) y ancho en móvil. */
let pw; try{ pw=require('playwright'); }catch(e){ pw=require(process.env.PLAYWRIGHT||'/opt/npm-tools/node_modules/playwright'); }
const URL0=process.argv[2]||'http://localhost:8123/index.html'; const F=[]; const mal=(...a)=>{ F.push(a.join(' ')); console.log('  FALLO ',...a); };
(async()=>{
 const b=await pw.chromium.launch(), c=await b.newContext({viewport:{width:1200,height:800}}), p=await c.newPage();
 p.on('pageerror',e=>mal('excepción:',e.message,(e.stack||'').split('\n')[1]||''));
 await p.route('**/api.languagetool.org/**',r=>r.fulfill({contentType:'application/json',body:JSON.stringify({matches:[{message:'Prueba',offset:0,length:3,replacements:[{value:'Uno'}]}]})}));
 await p.goto(URL0); await p.waitForTimeout(500);
 /* 1 · cuentos: la división en frases del lector es la de la narración y no se pierde texto */
 const r1=await p.evaluate(()=>{ const o=[]; for(const c of BIBLIOTECA.todos){ xGo('cuentos','c:'+c.id); const F=[...document.querySelectorAll('.bb-tx .frs')].map(x=>x.textContent), P=TEXTO.parrafos(c.x).flatMap(q=>TEXTO.frases(TEXTO.plano(q))); if(F.join('§')!==P.join('§')) o.push(c.id+' texto'); if(document.querySelectorAll('.bbg').length!==TEXTO.glosas(c.x).length) o.push(c.id+' glosas'); if(typeof NARRA!=='undefined'&&NARRA[c.id]&&NARRA[c.id].length!==F.length+2) o.push(c.id+' narración'); if(/undefined|NaN|\[object/.test(document.querySelector('#m-bib2').innerText)) o.push(c.id+' undefined'); if(BIBLIOTECA.htmlPDF(c.id).includes('undefined')) o.push(c.id+' pdf'); } return o; });
 r1.forEach(x=>mal(x));
 /* 2 · actividades: se resuelven dentro de la página con la solución conocida */
 const r2=await p.evaluate(async()=>{
  const o=[], esp=ms=>new Promise(r=>setTimeout(r,ms)), box=document.createElement('div'); document.body.appendChild(box); VOZ.di=()=>{}; const st=window.setTimeout; window.setTimeout=(f,ms,...a)=>st(f,Math.min(ms||0,1),...a);
  let n=0; const una=async(k,D,op,id)=>{ n++; let fin=null; try{ JUEGOS.monta(k,box,D,{...op,fin:(a,b)=>{ fin=[a,b]; }}); }catch(e){ o.push(id+' '+e.message); return; } const q=s=>box.querySelector(s), qa=s=>[...box.querySelectorAll(s)];
   if(/undefined|NaN|\[object/.test(box.innerText)) o.push(id+' undefined');
   try{
    if(k==='quiz'){ if(!D.length) throw Error('vacío'); if(q('.kq-go')) q('.kq-go').click(); let s=0; while(!fin&&s++<30){ const t=q('.kq-p').textContent, d=D.find(x=>x.p===t), B=qa('.kq-b'); if(B.some((x,n)=>x.querySelector('b').textContent!=='abcdef'[n])) throw Error('opciones sin letra'); const n=B.findIndex(x=>+x.dataset.j===d.c), m=q('.kq-pt'), a=m&&m.textContent; document.body.dispatchEvent(new KeyboardEvent('keydown',{key:'abcdef'[n],bubbles:true})); if(!B[n].classList.contains('si')) throw Error('la tecla no responde'); if(m&&m.textContent===a) throw Error('el marcador no suma'); q('.ac-fb button').click(); } }
    else if(k==='pares'||k==='sa'){ if(D.length<4) throw Error('pocos pares: '+D.length); for(const x of qa('.pa-i')){ x.click(); qa('.pa-d').find(y=>!y.disabled&&D[+y.dataset.k].b===D[+x.dataset.k].b).click(); } await esp(8); }
    else if(k==='memo'){ if(D.length<4) throw Error('pocas'); for(const d of D){ const c=qa('.me-c').filter(x=>!x.classList.contains('v')); const a=c.find(x=>x.querySelector('.me-f').textContent===d.a&&x.querySelector('[lang]')), b2=c.find(x=>x!==a&&x.querySelector('.me-f').textContent===d.b&&!x.querySelector('[lang]')); a.click(); b2.click(); } await esp(8); }
    else if(k==='huecos'){ const G=D.tr.filter(x=>x[0]==='§').map(x=>x.slice(1)); if(G.length<3) throw Error('huecos: '+G.length); qa('.hu-g').forEach((g,i)=>{ qa('.hu-b .ac-chip').find(x=>!x.disabled&&x.textContent===G[i]).click(); g.click(); }); q('.ac-btn').click(); }
    else if(k==='caza'){ if(D.q.length<3) throw Error('caza: '+D.q.length); for(const x of D.q){ const w=qa('.ca-w').find(y=>{ const t=TEXTO.norm(y.textContent); return TEXTO.norm(x.f).split(' ').includes(t.replace(/^(l|d|qu|j|n|s|m|c)'/,''))||t===TEXTO.norm(x.f); }); if(!w) throw Error('no está «'+x.f+'»'); w.click(); } }
    else if(k==='orden'){ if(D.length<3) throw Error('pocas: '+D.length); for(const s of D){ for(const w of s.split(' ')) [...q('.or-b').children].find(x=>x.textContent===w).click(); q('.pri').click(); q('.ac-fb .ac-btn').click(); } }
    else if(k==='sucesos'){ D.forEach((_,i)=>qa('.su button').find(x=>+x.dataset.k===i).click()); }
    else if(k==='corrige'||k==='dictado'){ for(const s of D){ q('input').value=k==='corrige'?s.split('|')[1]:s; q('form').requestSubmit(); q('.ac-fb button').click(); } }
    else if(k==='letras'){ if(D.length<4) throw Error('pocas'); for(const d of D){ for(const x of d.a) [...q('.le-b').children].find(y=>y.textContent===x).click(); q('.ac-fb button').click(); } }
    else if(k==='clas'){ if(D.it.length<6) throw Error('pocas: '+D.it.length); for(const x of D.it){ qa('.cl-c button')[x[1]].click(); await esp(5); } }
    else if(k==='escribe'){ window.setTimeout=st; q('.co-ta').value='uno dos'; q('.co-go').click(); await esp(60); const r=q('[data-r]'); if(!r) throw Error('corrector'); r.click(); if(q('.co-ta').value!=='Uno dos') throw Error('sustitución'); window.setTimeout=(f,ms,...a)=>st(f,Math.min(ms||0,1),...a); return; }
    if(!fin) throw Error('sin final'); if(fin[0]!==fin[1]) throw Error('puntuación '+fin);
   }catch(e){ o.push(id+' '+k+': '+e.message); } };
  for(const l of ['de','en','fr','es']){ IDIOMAS.set(l,true); for(const nv of ['A1','A2','B1','B2','C1','C2']) for(const k of JUEGOS.LISTA.filter(k=>k!=='escribe'||nv==='B1')) for(let v=0;v<(k==='huecos'||k==='caza'?4:1);v++){ const r=JUEGOS.datos(k,l,nv); await una(k,r.D,{l},l+' '+nv); } }
  box.remove(); window.setTimeout=st; return {o,n}; });
 console.log(r2.n+' actividades resueltas'); r2.o.forEach(x=>mal(x));
 /* 3 · actividades de cada cuento desde su propia página */
 const r3=await p.evaluate(async()=>{ const o=[]; let n=0; for(const c of BIBLIOTECA.todos){ xGo('cuentos','c:'+c.id); for(const b of document.querySelectorAll('.bb-ab')){ n++; try{ b.click(); }catch(e){ o.push(c.id+' '+b.dataset.a+' '+e.message); } const t=document.querySelector('#bbAct').innerText; if(t.length<20||/undefined|NaN/.test(t)) o.push(c.id+' '+b.dataset.a+' vacío'); } } return {o,n}; });
 console.log(r3.n+' actividades de cuento abiertas'); r3.o.forEach(x=>mal(x));
 /* 4 · impresión, historial y equivalencias entre lenguas */
 const r4=await p.evaluate(async()=>{ const o=[]; let pr=0; window.print=()=>{ pr++; window.dispatchEvent(new Event('afterprint')); }; IDIOMAS.set('de',true); goDestino('lectura'); stOpen(0); stPDF(ST[0]); await new Promise(r=>setTimeout(r,400)); if(pr!==1) o.push('imprimir'); if(document.body.classList.contains('printing')) o.push('queda en modo impresión'); IDIOMAS.set('fr',true); goDestino('temas'); if(page!=='xtemas') o.push('temas en francés → '+page); return o; }); r4.forEach(x=>mal(x));
 await p.goto(URL0+'#/es/cuentos/-/c%3Aes-quijote'); await p.waitForTimeout(300); if(!/Quijote/.test(await p.title())) mal('enlace directo',await p.title()); await p.click('.bb-cab [data-s]'); await p.waitForTimeout(150); await p.goBack(); await p.waitForTimeout(200); if(!/c%3Aes-quijote/.test(p.url())) mal('atrás del navegador',p.url());
 /* 4b · ajustes: se abren desde las tres entradas, se aplican, se recuerdan y migran el tema de la versión 7.0 */
 { const k=await (await b.newContext()).newPage(); k.on('pageerror',e=>mal('ajustes:',e.message)); await k.goto(URL0); await k.evaluate(()=>localStorage.setItem('deutsch-atelier:lectura',JSON.stringify({paper:'blanco',size:110}))); await k.reload(); await k.waitForTimeout(300);
  const est=()=>k.evaluate(()=>({...rdGet(),t:document.documentElement.dataset.theme})); let e=await est(); if(e.paper!=='crema'||e.size!==110) mal('migración de ajustes',JSON.stringify(e));
  for(const [h,sel] of [['#/de/portada/-/l%3Ade','[data-e="aju"]'],['#/de/curso','#btnAjustes'],['#/es/cuentos/-/c%3Aes-cid','.bb-cab [data-aju]']]){ await k.goto('about:blank'); await k.goto(URL0+h); await k.waitForTimeout(300); await k.click(sel); if(!await k.isVisible('dialog.aj')) mal('ajustes no se abre en',h); await k.keyboard.press('Escape'); }
  await k.click('.bb-cab [data-aju]'); await k.click('[data-v="negro"]'); await k.click('[data-z="5"]'); await k.click('[data-v="justify"]'); await k.reload(); await k.waitForTimeout(300); e=await est(); if(e.paper!=='negro'||e.t!=='dark'||e.size!==115||e.align!=='justify') mal('los ajustes no se recuerdan',JSON.stringify(e));
  const f=await k.evaluate(()=>[...document.querySelectorAll('.esc img')].filter(i=>!i.complete||!i.naturalWidth).length); if(f) mal('recortes sin cargar:',f); }
 /* 4c · iconos: cada entrada de los menús tiene dibujo propio y ningún rótulo se sale de la barra */
 { const k=await (await b.newContext({viewport:{width:1366,height:900}})).newPage(); k.on('pageerror',e=>mal('iconos:',e.message));
  for(const h of ['#/de/home','#/en/xhome','#/fr/xhome','#/es/xhome','#/de/lnhome']){ await k.goto('about:blank'); await k.goto(URL0+h); await k.waitForTimeout(300);
   const r=await k.evaluate(()=>{ const m=[]; NAV.forEach(n=>[n,...(n.hijos||[])].forEach(x=>{ if(!IC[x.ic]&&!IC[MINI[x.go]]) m.push(x.t); })); Object.entries(MINI).forEach(([a,c])=>{ if(!IC[c]) m.push(a+'→'+c); }); document.querySelectorAll('.navgrp').forEach(g=>{ if(g.scrollWidth>g.clientWidth+1) m.push('desborda: '+g.textContent); }); document.querySelectorAll('svg[data-ic]').forEach(s=>{ if(!s.childElementCount) m.push('vacío: '+s.dataset.ic); }); if(document.body.innerHTML.includes('>undefined<')) m.push('icono undefined'); return m; }); if(r.length) mal('iconos en',h,r.join(', ')); } }
 /* 5 · todas las páginas en móvil: sin desbordamiento horizontal */
 const m=await (await b.newContext({viewport:{width:375,height:760}})).newPage(); m.on('pageerror',e=>mal('móvil:',e.message)); await m.goto(URL0); await m.waitForTimeout(400);
 const pags=await m.evaluate(()=>Object.keys(PAGES)); for(const l of ['de','en','fr','es']){ await m.evaluate(l=>IDIOMAS.set(l,true),l); for(const g of pags){ const d=await m.evaluate(g=>{ goDestino(g); return document.documentElement.scrollWidth-innerWidth; },g); if(d>1) mal('desborda '+d+' px en móvil:',l,g); } }
 for(const s of ['n:A1','m:B1','c:de-faust','c:en-hamlet']){ const d=await m.evaluate(s=>{ xGo('cuentos',s); return document.documentElement.scrollWidth-innerWidth; },s); if(d>1) mal('desborda',d,s); }
 await b.close(); console.log(F.length?F.length+' fallos':'✓ todo correcto'); process.exit(F.length?1:0);
})();
