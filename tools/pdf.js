#!/usr/bin/env node
/* Genera los cuadernillos PDF de la biblioteca (texto, glosario, ejercicios y soluciones).
     python -m http.server 8123 &   node tools/pdf.js [http://localhost:8123/index.html] [id]   */
let pw; try{ pw=require('playwright'); }catch(e){ pw=require(process.env.PLAYWRIGHT||'/opt/npm-tools/node_modules/playwright'); }
const fs=require('fs'), path=require('path'), out=path.join(__dirname,'..','biblioteca','pdf'); fs.mkdirSync(out,{recursive:true});
(async()=>{ const b=await pw.chromium.launch(), p=await b.newPage(); await p.goto(process.argv[2]||'http://localhost:8123/index.html'); await p.waitForTimeout(600);
 const ids=await p.evaluate(()=>BIBLIOTECA.todos.map(c=>[c.id,c.t,c.n])); await p.evaluate(()=>{ window.print=()=>{}; });
 for(const [id,t] of ids){ if(process.argv[3]&&process.argv[3]!==id) continue;
  await p.evaluate(async id=>{ let a=document.getElementById('printArea'); if(!a){ a=document.createElement('div'); a.id='printArea'; document.body.appendChild(a); } a.innerHTML=BIBLIOTECA.htmlPDF(id); document.body.classList.add('printing'); document.title=BIBLIOTECA.titulo('c:'+id); await document.fonts.ready;
   /* la ilustración se incrusta en JPEG: en WebP, Chromium la guarda sin compresión con pérdida y el PDF pesa diez veces más */
   for(const m of a.querySelectorAll('img')){ m.loading='eager'; await m.decode(); const k=document.createElement('canvas'); k.width=m.naturalWidth; k.height=m.naturalHeight; k.getContext('2d').drawImage(m,0,0); m.src=k.toDataURL('image/jpeg',.82); await m.decode(); } },id);
  await p.waitForTimeout(120); await p.pdf({path:path.join(out,id+'.pdf'),format:'A4',preferCSSPageSize:true,printBackground:true,tagged:true}); }
 console.log(fs.readdirSync(out).length+' PDF'); await b.close(); })();
