/* =====================================================================
   AJUSTES · un solo panel para toda la web: tema, letra, tamaño,
   interlineado, márgenes, alineación, idioma de la interfaz y voces.
   Se abre desde la esquina de la portada, la barra del aula y el lector
   (cualquier botón con data-aju). Se recuerda en el navegador y, dentro
   de Moodle, en el intento SCORM (rdGet / rdSet).
   ===================================================================== */
(function(){
const KEY='deutsch-atelier:lectura', H=document.documentElement, LG=['es','de','en','fr'], NOM={de:'Deutsch',en:'English',fr:'Français',es:'Español'};
const DEF={v:2,paper:'crema',font:'original',size:100,lh:'normal',margin:'normal',align:'left'};
const TEMAS={crema:['#fbf8f2','#23201c'],blanco:['#ffffff','#1b1917'],sepia:['#f1e6cd','#3b2c1e'],verde:['#e4ecdd','#1f2b1e'],negro:['#14120f','#f1eadc']};
const LETRA={original:['Original',null],times:['Times','"Times New Roman",Tinos,Times,serif'],georgia:['Georgia','Georgia,"Times New Roman",serif'],palatino:['Palatino','"Palatino Linotype","Book Antiqua",Palatino,serif'],inter:['Sans',"'InterV',-apple-system,BlinkMacSystemFont,'Segoe UI',system-ui,sans-serif"]};
const LH={compacto:1.4,normal:1.62,amplio:1.95}, MARG={estrecho:['1320px','940px'],normal:['1120px','780px'],amplio:['860px','620px']};
let st={...DEF};
/* hasta la versión 7.0 el tema inicial era «blanco» y se guardaba aunque nadie lo hubiera elegido */
const sana=o=>{ const s={...DEF,...(o||{})}; if(o&&!o.v&&s.paper==='blanco') s.paper=DEF.paper; if(!TEMAS[s.paper]) s.paper=DEF.paper; if(!LETRA[s.font]) s.font='original'; if(!LH[s.lh]) s.lh='normal'; if(!MARG[s.margin]) s.margin='normal'; s.size=Math.max(85,Math.min(140,+s.size||100)); s.v=2; return s; };
try{ st=sana(JSON.parse(localStorage.getItem(KEY)||'null')); }catch(e){}
function aplica(){
  H.dataset.tema=st.paper; H.dataset.theme=st.paper==='negro'?'dark':'light';
  const m=document.querySelector('meta[name="theme-color"]'); if(m) m.content=TEMAS[st.paper][0];
  const f=LETRA[st.font][1], S=H.style;
  ['--ui','--news','--rd-font'].forEach(k=>f?S.setProperty(k,f):S.removeProperty(k));
  S.setProperty('--rd-lh',LH[st.lh]); S.setProperty('--rd-zoom',st.size/100); S.setProperty('--rd-width',MARG[st.margin][0]); S.setProperty('--rd-hoja',MARG[st.margin][1]);
  if(st.align==='justify') H.dataset.align='justify'; else delete H.dataset.align;
  try{ localStorage.setItem(KEY,JSON.stringify(st)); }catch(e){}
}
window.rdGet=()=>({...st});
window.rdSet=o=>{ st=sana(o); aplica(); };
const PRUEBA={de:'Schön, dass Sie da sind.',en:'It is lovely to have you here.',fr:'Je suis ravi de vous accueillir.',es:'Qué gusto tenerle por aquí.'};
function abre(lado){
  const t=UI.t, e=TEXTO.esc, sec=(k,h)=>'<section class="es-s"><h3 id="aj-'+k+'">'+t(k)+'</h3>'+h+'</section>';
  const seg=(k,ops)=>'<div class="ac-seg aj-seg" role="group" aria-labelledby="aj-'+({font:'letra',lh:'inter',margin:'marg',align:'alin'})[k]+'">'+ops.map(([v,n,f])=>'<button data-k="'+k+'" data-v="'+v+'" aria-pressed="'+(st[k]===v)+'"'+(f?" style='font-family:"+f.replace(/'/g,'')+"'":'')+'>'+n+'</button>').join('')+'</div>';
  const p=PORTADA.panel(lado||'ad',t('ajustes'),
    sec('tema','<div class="aj-t" role="group" aria-labelledby="aj-tema">'+Object.keys(TEMAS).map(k=>'<button data-k="paper" data-v="'+k+'" aria-pressed="'+(st.paper===k)+'"><i style="background:'+TEMAS[k][0]+';color:'+TEMAS[k][1]+'" aria-hidden="true">Aa</i>'+t('t_'+k)+'</button>').join('')+'</div>')
   +sec('letra',seg('font',Object.entries(LETRA).map(([k,[n,f]])=>[k,n,f]))+'<div class="aj-z"><button data-z="-5" aria-label="'+t('menor')+'">A−</button><input type="range" min="85" max="140" step="5" value="'+st.size+'" aria-label="'+t('tamano')+'"><output>'+st.size+' %</output><button data-z="5" aria-label="'+t('mayor')+'">A+</button></div>')
   +'<div class="aj-2">'+sec('inter',seg('lh',[['compacto',t('a_comp')],['normal',t('a_norm')],['amplio',t('a_amp')]]))+sec('marg',seg('margin',[['estrecho',t('a_est')],['normal',t('a_norm')],['amplio',t('a_amp')]]))
   +sec('alin',seg('align',[['left',t('a_izq')],['justify',t('a_just')]]))+'</div>'
   +sec('idioma','<div class="ac-seg aj-seg">'+LG.map(k=>'<button data-ui="'+k+'" aria-pressed="'+(UI.l()===k)+'">'+NOM[k]+'</button>').join('')+'</div>')
   +'<details class="es-s aj-v"><summary>'+t('voz')+'</summary>'+LG.map(l=>'<div class="es-vz"><label for="vz-'+l+'">'+NOM[l]+'</label><select id="vz-'+l+'" data-vz="'+l+'"><option value="">'+t('vozAuto')+'</option>'+VOZ.lista(l).slice(0,12).map(v=>'<option'+(VOZ.preferida(l)===v.name?' selected':'')+' value="'+e(v.name)+'">'+e(v.name)+' ('+v.lang+')</option>').join('')+'</select><button class="bb-oir" data-pr="'+l+'" aria-label="'+t('escuchar')+' '+NOM[l]+'">♪</button></div>').join('')+'</details>'
   +'<div class="es-b"><button class="ac-btn" data-pg>'+t('progreso')+'</button><button class="ac-btn" data-df>'+t('defecto')+'</button></div>');
  p.classList.add('aj');
  const marca=()=>{ p.querySelectorAll('[data-k]').forEach(b=>b.setAttribute('aria-pressed',st[b.dataset.k]===b.dataset.v)); p.querySelector('.aj-z input').value=st.size; p.querySelector('output').textContent=st.size+' %'; };
  const pon=(k,v)=>{ st[k]=v; aplica(); marca(); };
  p.querySelectorAll('[data-k]').forEach(b=>b.onclick=()=>pon(b.dataset.k,b.dataset.v));
  p.querySelectorAll('[data-z]').forEach(b=>b.onclick=()=>pon('size',Math.max(85,Math.min(140,st.size+ +b.dataset.z))));
  p.querySelector('.aj-z input').oninput=x=>pon('size',+x.target.value);
  p.querySelectorAll('[data-ui]').forEach(b=>b.onclick=()=>{ INTERFAZ.set(b.dataset.ui); PORTADA.refresca(); abre(lado); D(p,'[data-ui="'+b.dataset.ui+'"]'); });
  p.querySelectorAll('[data-vz]').forEach(s=>s.onchange=()=>VOZ.elige(s.dataset.vz,s.value));
  p.querySelectorAll('[data-pr]').forEach(b=>b.onclick=()=>VOZ.di(PRUEBA[b.dataset.pr],b.dataset.pr));
  p.querySelector('[data-pg]').onclick=()=>{ p.close(); goDestino('pprog'); };
  p.querySelector('[data-df]').onclick=()=>{ st={...DEF}; aplica(); marca(); };
}
const D=(p,s)=>{ const b=p.querySelector(s); if(b) b.focus(); };
document.addEventListener('click',x=>{ const b=x.target.closest('[data-aju]'); if(b) abre(b.dataset.aju); });
aplica();
window.AJUSTES={abre};
})();
