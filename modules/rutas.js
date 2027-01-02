/* =====================================================================
   RUTAS · cada página tiene dirección propia (#/lengua/página/detalle)
   Permite compartir enlaces, marcar favoritos y usar los botones Atrás y
   Adelante del navegador, que antes sacaban al usuario de la web.
   Dentro de un LMS (iframe SCORM) no se toca el historial.
   ===================================================================== */
(function(){
let api=false; try{ api=!!window.SCORM_ACTIVO||window.parent!==window; }catch(e){ api=true; }
const dir=h=>'#/'+[h.lang||'de',h.go,h.niv||'-',encodeURIComponent(h.sub||'')].join('/').replace(/\/-\/$/,'').replace(/\/$/,'');
function lee(s){ const p=(s||'').replace(/^#\/?/,'').split('/'); if(!['de','en','fr','es'].includes(p[0])||!PAGES[p[1]]) return null; let sub=''; try{ sub=decodeURIComponent(p[3]||''); }catch(e){} return {lang:p[0],go:p[1],niv:p[2]&&p[2]!=='-'&&NIVI[p[2]]!=null?p[2]:'',sub}; }
function abre(r){
  if(LANGAPI.get()!==r.lang) LANGAPI.set(r.lang,true);
  if(r.niv&&r.go!=='nivel') goNivel(r.niv,r.go);
  else if(PORTADA.FOCO[r.go]||/^(curso|lnarea|lntool|x)/.test(r.go)) xGo(r.go,r.sub);
  else { goDestino(r.go); if(r.sub&&HSUB[r.go]) HSUB[r.go](r.sub); }
}
let mudo=false;
if(!api){
  const _hp=histPush, _hi=histIr;
  histPush=function(est){ const a=HIST.pila[HIST.i], n=HIST.pila.length; _hp(est); const h=HIST.pila[HIST.i]; if(!h||h===a||mudo||HIST.bloq) return;
    h.id=h.id||Math.random().toString(36).slice(2); const nuevo=HIST.pila.length>n||(a&&HIST.pila.includes(a)); history[nuevo&&a?'pushState':'replaceState']({id:h.id},'',dir(h)); };
  histIr=function(d){ const j=HIST.i+d; if(j<0||j>=HIST.pila.length) return; history.go(d); };
  window.addEventListener('popstate',ev=>{ const id=ev.state&&ev.state.id, j=id?HIST.pila.findIndex(h=>h.id===id):-1;
    if(j>=0){ if(j!==HIST.i) _hi(j-HIST.i); return; } const r=lee(location.hash); if(r){ mudo=true; try{ abre(r); const h=HIST.pila[HIST.i]; if(h){ h.id=Math.random().toString(36).slice(2); history.replaceState({id:h.id},'',dir(h)); } } finally { mudo=false; } } });
}
/* arranque: dirección compartida o portada */
HIST.pila=[]; HIST.i=-1; HIST.tick=false; const r=lee(location.hash);
if(r) abre(r); else xGo('portada','');
if(/^x?home$/.test(navSel)&&page!==navSel) navSel=page;
sideNav();
window.RUTAS={dir,lee};
})();
