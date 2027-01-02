/* =====================================================================
   CORRECTOR · ortografía y gramática básica con LanguageTool (código abierto)
   API pública y gratuita: https://dev.languagetool.org/public-http-api
   Condiciones que respeta este módulo: solo POST, solo cuando el usuario lo
   pide (nunca automático), tope propio de 12 consultas por minuto (el del
   servicio es 20), 5 000 caracteres por texto, enlace visible sin «nofollow»
   y aviso de que el texto sale del navegador.
   Con mucho tráfico conviene un servidor propio: cambie CORRECTOR.url.
   ===================================================================== */
(function(){
const COD={de:'de-DE',en:'en-GB',fr:'fr',es:'es'}, MAX=5000, TOPE=12;
const e=s=>TEXTO.esc(s); let marcas=[];
const API={url:'https://api.languagetool.org/v2/check',
 async revisa(txt,l){
  const t=Date.now(); marcas=marcas.filter(x=>t-x<60000); if(marcas.length>=TOPE) throw {lim:1}; marcas.push(t);
  const c=new AbortController(), id=setTimeout(()=>c.abort(),12000);
  try{
    const r=await fetch(API.url,{method:'POST',headers:{'Content-Type':'application/x-www-form-urlencoded',Accept:'application/json'},body:new URLSearchParams({text:txt.slice(0,MAX),language:COD[l]||l,motherTongue:'es'}),signal:c.signal});
    if(r.status===429) throw {lim:1}; if(!r.ok) throw {est:r.status};
    return (await r.json()).matches||[];
  } finally { clearTimeout(id); }
 },
 /* monta el área de escritura dentro de el */
 monta(el,{l,consigna,clave}){
  const K=clave?'da-borr-'+clave:''; let prev=''; try{ if(K) prev=localStorage.getItem(K)||''; }catch(x){}
  el.innerHTML=(consigna?'<p class="co-cons">'+e(consigna)+'</p>':'')+'<textarea class="co-ta" lang="'+l+'" spellcheck="true" rows="8" maxlength="'+MAX+'" aria-label="'+e(consigna||UI.t('g_escribe'))+'">'+e(prev)+'</textarea>'
   +'<div class="co-bar"><button class="ac-btn pri co-go">'+UI.t('corregir')+'</button><span class="co-n"></span></div><div class="co-res" aria-live="polite"></div>'
   +'<p class="co-av">'+UI.t('corrAviso')+' <a href="https://languagetool.org" target="_blank" rel="noopener">languagetool.org</a></p>';
  const ta=el.querySelector('.co-ta'), res=el.querySelector('.co-res'), n=el.querySelector('.co-n'), go=el.querySelector('.co-go');
  const cuenta=()=>{ n.textContent=(ta.value.match(/\p{L}+/gu)||[]).length+' '+UI.t('palabras'); }; cuenta();
  ta.oninput=()=>{ cuenta(); res.innerHTML=''; try{ if(K) localStorage.setItem(K,ta.value); }catch(x){} };
  const pinta=M=>{
    if(!M.length){ res.innerHTML='<p class="co-ok">'+UI.t('corrOk')+'</p>'; return; }
    res.innerHTML='<ol class="co-l">'+M.map((m,i)=>'<li><code>'+e(ta.value.substr(m.offset,m.length))+'</code> <span>'+e(m.message)+'</span>'+(m.replacements||[]).slice(0,3).map(r=>' <button class="ac-chip" data-i="'+i+'" data-r="'+e(r.value)+'">'+e(r.value)+'</button>').join('')+'</li>').join('')+'</ol>';
    res.querySelectorAll('[data-r]').forEach(b=>b.onclick=()=>{ const m=M[+b.dataset.i], r=b.dataset.r, d=r.length-m.length;
      ta.value=ta.value.slice(0,m.offset)+r+ta.value.slice(m.offset+m.length); cuenta(); try{ if(K) localStorage.setItem(K,ta.value); }catch(x){}
      pinta(M.filter(x=>x!==m).map(x=>x.offset>m.offset?{...x,offset:x.offset+d}:x)); });
  };
  go.onclick=async()=>{ if(!ta.value.trim()){ ta.focus(); return; } go.disabled=true; res.innerHTML='<p>…</p>';
    try{ pinta(await API.revisa(ta.value,l)); }catch(x){ res.innerHTML='<p class="co-no">'+UI.t(x&&x.lim?'corrLim':'corrNo')+'</p>'; } go.disabled=false; };
 }};
window.CORRECTOR=API;
})();
