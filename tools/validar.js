#!/usr/bin/env node
/* Comprueba la coherencia de los contenidos sin abrir el navegador:
   cuentos, banco léxico, cuestionarios y narración.   node tools/validar.js */
const fs=require('fs'),vm=require('vm'),path=require('path'),R=path.join(__dirname,'..');
const T=require(path.join(R,'js/texto.js')); const E=[],A=[]; const lee=f=>fs.readFileSync(path.join(R,f),'utf8');
const ctx={window:{},TEXTO:T}; ctx.window.TEXTO=T; vm.createContext(ctx);
const D=['data/gramatica.js','data/en.js','data/fr.js','data/es.js','data/relatos.js','data/sintaxis.js','data/examenes.js','data/banco.js','data/cuentos/de.js','data/cuentos/en.js','data/cuentos/fr.js','data/cuentos/es.js','data/cuentos/tiempos.js','data/ilustraciones.js'];
vm.runInContext(D.filter(f=>fs.existsSync(path.join(R,f))).map(lee).join('\n;')+`;Object.assign(window,{RECORTES,CUENTOS,BANCO,EN,FR,ES,NARRA:typeof NARRA!=='undefined'?NARRA:{},G:[].concat(GRAM0,GRAM1,GRAM2,GRAM3,GRAM4,GRAM5,GRAM6,GRAM7),ST:[].concat(ST1,ST2,ST3,ST_X00,ST_X01,ST_X02,ST_X03,ST_X04,ST_X05,ST_X06,ST_X07,ST_X08,ST_X09,ST_X10,ST_X11,ST_X12)});`,ctx);
const W=ctx.window, U={de:W.G,en:W.EN.U,fr:W.FR.U,es:W.ES.U}, NV=['A1','A2','B1','B2','C1','C2'];
/* cuentos */
const ids=new Set(); let nC=0;
for(const l in W.CUENTOS) for(const c of W.CUENTOS[l]){ nC++; const f=m=>E.push(c.id+': '+m);
  if(ids.has(c.id)) f('id repetido'); ids.add(c.id); if(!NV.includes(c.n)) f('nivel '+c.n); if(!U[l].some(u=>u.id===c.g)) f('unidad de gramática inexistente: '+c.g);
  const k=W.RECORTES.C[c.id]; if(!k) f('sin recorte en data/ilustraciones.js'); else { if(!k[2]) f('recorte sin texto alternativo'); k[1].forEach(b=>{ if(!W.RECORTES.L[b]) f('libro sin crédito: '+b); }); } if(!fs.existsSync(path.join(R,'biblioteca/recortes',c.id+'.webp'))) f('falta la imagen');
  c.q.forEach(q=>{ const o=q.split('|'); if(o.length!==4||new Set(o).size!==4) f('pregunta: '+q); }); if(c.s.length<5) f('menos de cinco sucesos');
  c.p.forEach(p=>{ if(!/^[^=≠]+[=≠][^=≠]+$/.test(p)) f('par: '+p); }); c.f.forEach(x=>{ const o=x.split('|'), m=o[0].match(/~([^~]+)~/); if(o.length!==3||!m) f('corrección: '+x); else if(m[1]===o[1]) f('el error coincide con la solución: '+x); });
  if(/\[[^\]|]*\]|\]\w*\[/.test(c.x)) f('marca de glosa mal cerrada'); const g=T.glosas(c.x); if(g.length<10) f('menos de diez glosas');
  if(new Set(g.map(x=>x.f+x.g)).size!==g.length) A.push(c.id+': glosa repetida');
  const n=T.parrafos(c.x).reduce((a,p)=>a+T.frases(T.plano(p)).length,0), t=W.NARRA[c.id]; if(!t) A.push(c.id+': sin narración'); else if(t.length!==n+2) f('la narración no corresponde al texto: regenere con tools/narrar.py --id '+c.id+' --forzar ('+t.length+' ≠ '+(n+2)+')'); }
/* banco */
for(const n of NV){ W.BANCO.lex[n].split('\n').forEach(r=>{ if(r.split('|').length!==4) E.push('banco '+n+': '+r); }); for(const l of ['de','en','fr','es']) W.BANCO.sa[l][n].split(';').forEach(p=>{ if(!/^[^=≠]+[=≠][^=≠]+$/.test(p)) E.push('banco sa '+l+' '+n+': '+p); }); }
/* cuestionarios */
let nQ=0; for(const l in U) for(const u of U[l]) (u.q||[]).forEach(q=>{ nQ++; const p=q.split('|'); if(p.length!==7) E.push(u.id+': campos ('+p.length+') '+q.slice(0,80)); else if(!(+p[5]>=0&&+p[5]<4)) E.push(u.id+': índice '+q.slice(0,80)); else if(new Set(p.slice(1,5).map(s=>s.trim())).size<4) E.push(u.id+': opciones repetidas: '+q.slice(0,120)); });
W.ST.forEach(s=>(s.korr||[]).forEach(k=>{ const p=k.split('|'); if(p.length<3||!/~[^~]+~/.test(p[0])) E.push('relato '+s.id+': '+k.slice(0,90)); })); W.ST.forEach(s=>(s.q||[]).forEach(q=>{ const p=q.split('|'); if(p.length!==6||!(+p[4]>=0&&+p[4]<3)||new Set(p.slice(1,4)).size<3) E.push('relato '+s.id+': '+q.slice(0,90)); }));
for(const l of ['en','fr','es']) U[l].forEach(u=>(u.pre||[]).forEach(p=>{ if(!U[l].some(x=>x.id===p)) E.push(u.id+': requisito inexistente '+p); }));
console.log(nC+' cuentos · '+nQ+' preguntas de gramática · '+W.ST.length+' relatos'); A.forEach(x=>console.log('  aviso  '+x)); E.forEach(x=>console.log('  ERROR  '+x)); console.log(E.length?E.length+' errores':'✓ contenidos coherentes'); process.exit(E.length?1:0);
