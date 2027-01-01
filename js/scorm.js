/* ===================== SCORM 1.2 · puente con Moodle =====================
   - Busca la API del LMS (ventanas padre / opener).
   - Marca el intento como "incomplete" al entrar y "completed" tras visitar
     tres secciones distintas (o 5 minutos de uso).
   - Guarda en cmi.suspend_data el progreso (cuestionarios de gramática,
     simulacros) y la última página, y lo restaura al volver.
   - Sin LMS (abierto como archivo suelto) funciona igual, sin registrar nada. */
(function(){
  function findAPI(w){ var n=0; while(w && !w.API && w.parent && w.parent!==w && n<12){ w=w.parent; n++; } return w && w.API ? w.API : null; }
  var api=findAPI(window) || (window.opener ? findAPI(window.opener) : null);
  var t0=Date.now(), ok=false, finished=false, visited={}, last='';
  function get(k){ try{ return api.LMSGetValue(k)||''; }catch(e){ return ''; } }
  function set(k,v){ try{ return api.LMSSetValue(k,String(v)); }catch(e){} }
  function commit(){ try{ api.LMSCommit(''); }catch(e){} }
  if(api){ try{ ok=api.LMSInitialize('')+''==='true'; }catch(e){} }
  window.SCORM_ACTIVO=ok;
  if(!ok) return;
  var st=get('cmi.core.lesson_status');
  if(st==='not attempted' || st==='') set('cmi.core.lesson_status','incomplete');
  /* suspend_data admite 4096 caracteres en SCORM 1.2. Formato v2: cada identificador se guarda
     como una huella de 4 signos y cada nota como un signo (décimas), de modo que cabe todo el
     progreso de las cuatro lenguas. Se siguen leyendo los intentos guardados con el formato v1. */
  function hu(t){ var h=2166136261; for(var i=0;i<t.length;i++){ h^=t.charCodeAt(i); h=Math.imul(h,16777619); } return ('000'+(h>>>0).toString(36)).slice(-4); }
  function dec(v){ return Math.min(10,Math.round((+v||0)/10)).toString(36); }
  function empaca(o){ var r=''; for(var k in (o||{})) if(o[k]!=null&&o[k]!==false) r+=hu(k)+dec(o[k]===true?100:o[k]); return r; }
  function mapa(ids){ var m={}; ids.forEach(function(x){ m[hu(x)]=x; }); return m; }
  function abre(t,ids,f){ var m=mapa(ids); for(var i=0;i+5<=(t||'').length;i+=5){ var id=m[t.substr(i,4)]; if(id) f(id,parseInt(t[i+4],36)*10); } }
  function celdas(){ var r=[]; try{ ['de','en','fr','es'].forEach(function(l){ ['A1','A2','B1','B2','C1','C2'].forEach(function(n){ JUEGOS.LISTA.forEach(function(k){ r.push(l+'-'+n+'-'+k); }); }); }); }catch(e){} return r; }
  function unidades(){ var r=[]; try{ ['en','fr','es'].forEach(function(l){ IDIOMAS.data(l).U.forEach(function(u){ r.push(u.id); }); }); }catch(e){} return r; }
  function snapshot(){
    var g={}; try{ for(var k in GSTAT) g[k]=GSTAT[k].best; }catch(e){}
    var P=window.PROG?PROG.todo():{}, un=unidades(), q={}; un.forEach(function(k){ if((P.quiz||{})[k]!=null) q[k]=P.quiz[k]; });
    var ex=[]; try{ for(var k2 in EXDONE) if(EXDONE[k2]) ex.push(k2); }catch(e){}
    var j=celdas().map(function(k){ var v=(P.juego||{})[k]; return v==null?'-':dec(v); }).join('').replace(/-+$/,'');
    var h={}; try{ var e=HIST.pila[HIST.i]; if(e) h={go:e.go,niv:e.niv||'',sub:e.sub||'',l:e.lang||'de'}; }catch(e2){}
    var d={v:2,p:h,e:ex,g:empaca(g),s:empaca(typeof STDONE!=='undefined'?STDONE:{}),q:empaca(q),c:empaca(P.cuento),j:j,th:(document.documentElement.dataset.theme||'light'),rd:(window.rdGet?window.rdGet():null)};
    /* si algún día no cupiera, se prescinde de lo menos importante: nunca se corta el JSON */
    var t=JSON.stringify(d); ['rd','j','q'].forEach(function(k){ if(t.length>4000){ delete d[k]; t=JSON.stringify(d); } }); return t;
  }
  function save(){ var s=snapshot(); if(s!==last){ set('cmi.suspend_data',s); last=s; commit(); } }
  function restore(){
    var raw=get('cmi.suspend_data'); if(!raw) return; var d; try{ d=JSON.parse(raw); }catch(e){ return; }
    try{ (d.e||[]).forEach(function(k){ EXDONE[k]=true; }); }catch(e){}
    if(d.v===2){ try{
      abre(d.g,GRAM.map(function(t){return t.id;}),function(k,v){ GSTAT[k]={best:v}; });
      abre(d.s,ST.map(function(t){return t.id;}),function(k){ STDONE[k]=true; });
      if(window.PROG){ abre(d.q,unidades(),function(k,v){ PROG.set('quiz',k,v); }); abre(d.c,BIBLIOTECA.todos.map(function(c){return c.id;}),function(k,v){ PROG.set('cuento',k,v); });
        var ce=celdas(); (d.j||'').split('').forEach(function(x,i){ if(x!=='-'&&ce[i]) PROG.set('juego',ce[i],parseInt(x,36)*10); }); } }catch(e){}
    } else {
      try{ for(var k in (d.g||{})) GSTAT[k]={best:d.g[k]}; (d.s||[]).forEach(function(k3){ STDONE[k3]=true; }); }catch(e){}
    }
    try{ if(d.rd && window.rdSet) window.rdSet(d.rd); else if(d.th==='dark' && window.rdSet) window.rdSet({v:2,paper:'negro'}); }catch(e){}
    try{ if(d.p && d.p.l && d.p.l!==LANGAPI.get() && LANGAPI.set) LANGAPI.set(d.p.l,true); }catch(e){}
    try{ if(d.p && d.p.go && d.p.go!=='home' && d.p.go!=='xhome' && d.p.go!=='portada'){ navSel=d.p.niv?d.p.niv+':'+d.p.go:d.p.go;
         if(d.p.niv) goNivel(d.p.niv,d.p.go); else goDestino(d.p.go);
         if(d.p.sub && HSUB[d.p.go]) HSUB[d.p.go](d.p.sub); sideNav(); }
         /* sin página anterior se queda en la portada */ }catch(e){}
    last=raw;
  }
  function complete(){ if(get('cmi.core.lesson_status')!=='completed'){ set('cmi.core.lesson_status','completed'); commit(); } }
  function hms(ms){ var s=Math.round(ms/1000), h=Math.floor(s/3600), m=Math.floor(s%3600/60), x=s%60;
    function p(n,l){ n=String(n); while(n.length<l) n='0'+n; return n; } return p(h,4)+':'+p(m,2)+':'+p(x,2); }
  function finish(){ if(finished) return; finished=true; save(); set('cmi.core.session_time',hms(Date.now()-t0));
    set('cmi.core.exit','suspend'); commit(); try{ api.LMSFinish(''); }catch(e){} }
  window.addEventListener('load',function(){
    restore();
    setInterval(function(){
      try{ HIST.pila.forEach(function(e){ if(['home','xhome','portada'].indexOf(e.go)<0) visited[e.go]=1; }); }catch(x){}
      if(Object.keys(visited).length>=3 || Date.now()-t0>300000) complete();
      save();
    },10000);
  });
  window.addEventListener('pagehide',finish);
  window.addEventListener('beforeunload',finish);
})();
