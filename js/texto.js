/* =====================================================================
   TEXTO · utilidades compartidas por la biblioteca, los juegos y
   tools/narrar.py (que las ejecuta con Node): así la división en frases
   del lector coincide siempre con la de la narración pregrabada.
   ===================================================================== */
(function(G){
const RE=/\[([^\]|]+)(?:\|([^\]|]+))?\|([^\]]+)\]/g;
const T=G.TEXTO={
  esc:s=>String(s==null?'':s).replace(/[&<>"']/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c])),
  /* quita las marcas [forma|lema|glosa] */
  plano:s=>s.replace(RE,'$1'),
  glosas(s){ const o=[]; s.replace(RE,(m,f,l,g)=>{ o.push({f,l:l||f,g}); return m; }); return o; },
  parrafos:s=>s.trim().split(/\n\s*\n/),
  /* divide un párrafo (con o sin marcas) en frases, sin cortar «M.» ni «St.» */
  frases(p){
    const out=[]; let i=0;
    const re=/[.!?…]+[»”’"“)]*(?:\s[»])?(?=\s+(?:[–—-]\s*)?[«„“‘"¿¡(—–]?\s?[A-ZÄÖÜÁÉÍÓÚÑÀÂÇÈÊÎÔŒ¿¡«„“‘])/g;
    let m; while((m=re.exec(p))){
      const fin=m.index+m[0].length, antes=p.slice(i,fin);
      if(/(?:^|\s)(?:M|St|Mr|Dr)\.$/.test(antes)) continue;
      out.push(p.slice(i,fin).trim()); i=fin;
    }
    const r=p.slice(i).trim(); if(r) out.push(r);
    return out;
  },
  norm:s=>String(s).toLowerCase().replace(/[’‘`´]/g,"'").replace(/[«»„“”"¿?¡!.,;:…()–—-]/g,' ').replace(/\s+/g,' ').trim(),
  sinTilde:s=>s.normalize('NFD').replace(/[\u0300-\u036f]/g,''),
  /* generador pseudoaleatorio con semilla: mismo orden en pantalla y en papel */
  azar(sem){ let h=2166136261; for(const c of String(sem)){ h^=c.charCodeAt(0); h=Math.imul(h,16777619); }
    return ()=>{ h+=0x6D2B79F5; let t=h; t=Math.imul(t^t>>>15,t|1); t^=t+Math.imul(t^t>>>7,t|61); return ((t^t>>>14)>>>0)/4294967296; }; },
  mezcla(a,rnd){ const r=a.slice(), f=rnd||Math.random; for(let j=r.length-1;j>0;j--){ const k=Math.floor(f()*(j+1)); [r[j],r[k]]=[r[k],r[j]]; } return r; }
};
if(typeof module!=='undefined'&&module.exports) module.exports=T;
})(typeof window!=='undefined'?window:globalThis);
