/* =====================================================================
   ESCENAS · ilustraciones propias de la biblioteca (SVG, siluetas de papel)
   ESCENA.svg('paleta|fondo|motivo:x,motivo:x', {marco}) → <svg>
   Todo se dibuja con formas originales: ni imágenes de terceros ni descargas.
   Los motivos se apoyan en el suelo (y = 0) y crecen hacia arriba.
   ===================================================================== */
(function(){
/* cielo alto, cielo bajo, plano lejano, plano medio, suelo, figura, luz, acento */
const PAL={
 noche:['#1b2444','#5a5f8f','#39426e','#27305a','#141a33','#0b0f20','#f6e3a8','#c8553d'],
 alba:['#f3c98b','#fbe9c8','#c9a27a','#8d7b5a','#5a5a3c','#2c2a22','#fff3cf','#b3362b'],
 rosa:['#e8b7b0','#f9e6dc','#c99a9d','#96707f','#5d4256','#2f2030','#fff1df','#b0304a'],
 ocre:['#e2b365','#f7e5bd','#c08f4f','#96683a','#5f3f26','#2a1b12','#fff0c4','#8e2f22'],
 verde:['#a9c29a','#e9efcf','#7f9f7b','#4f7558','#2c4a3a','#13241d','#fbf3c6','#c06a2b'],
 mar:['#9fc3cf','#e8efe6','#6f9fb0','#3f7488','#1f4a5f','#0e2430','#fff2cc','#c8553d'],
 nieve:['#93a9c4','#e6edf4','#b9c8da','#8da2ba','#f5f8fb','#1f2b3d','#ffe9a8','#a8323a']
};
const P=(d,f,x)=>'<path d="'+d+'"'+(f?' fill="'+f+'"':'')+(x||'')+'/>';
const C=(x,y,r,f)=>'<circle cx="'+x+'" cy="'+y+'" r="'+r+'"'+(f?' fill="'+f+'"':'')+'/>';
const E=(x,y,a,b,f,t)=>'<ellipse cx="'+x+'" cy="'+y+'" rx="'+a+'" ry="'+b+'"'+(f?' fill="'+f+'"':'')+(t?' transform="'+t+'"':'')+'/>';
const L=(d,w,s)=>'<path d="'+d+'" fill="none" stroke="'+(s||'currentColor')+'" stroke-width="'+w+'" stroke-linecap="round" stroke-linejoin="round"/>';

/* persona: cuerpo de capa o falda, cabeza y tocado (usa la paleta de la escena en curso) */
let ACT=null;
function gente(o){
  const c=ACT;
  const h=o.h||62, an=o.an||17, cu=o.color||'currentColor';
  let s=P('M'+(-an)+' 0Q'+(-an*.75)+' '+(-h*.45)+' -6 '+(-h*.72)+'L6 '+(-h*.72)+'Q'+(an*.75)+' '+(-h*.45)+' '+an+' 0Z',cu)+C(0,-h*.82,h*.115);
  if(o.piernas) s=P('M-8 0L-7 '+(-h*.38)+'L7 '+(-h*.38)+'L9 0L3 0L0 '+(-h*.3)+'L-3 0Z')+P('M-10 '+(-h*.34)+'L-7 '+(-h*.72)+'L7 '+(-h*.72)+'L10 '+(-h*.34)+'Z',cu)+C(0,-h*.82,h*.115);
  const y=-h*.9;
  if(o.capucha) s+=P('M-9 '+(y+14)+'Q-11 '+(y-6)+' 2 '+(y-9)+'Q12 '+(y-2)+' 9 '+(y+15)+'Q4 '+(y+2)+' -9 '+(y+14)+'Z',cu);
  if(o.sombrero) s+=P('M-12 '+y+'L12 '+y+'L6 '+(y-3)+'L5 '+(y-12)+'L-5 '+(y-12)+'L-6 '+(y-3)+'Z');
  if(o.pluma) s+=P('M-15 '+(y+1)+'Q0 '+(y-8)+' 15 '+(y+1)+'Q2 '+(y-3)+' -15 '+(y+1)+'Z')+L('M4 '+(y-4)+'Q12 '+(y-18)+' 20 '+(y-10),3,c.ac);
  if(o.corona) s+=P('M-7 '+(y+1)+'L-8 '+(y-9)+'L-3 '+(y-4)+'L0 '+(y-11)+'L3 '+(y-4)+'L8 '+(y-9)+'L7 '+(y+1)+'Z',c.luz);
  if(o.pelo) s+=P('M-8 '+(y+3)+'Q0 '+(y-9)+' 8 '+(y+3)+'Q12 '+(y+20)+' 7 '+(y+27)+'L5 '+(y+8)+'Q0 '+(y+1)+' -5 '+(y+8)+'L-7 '+(y+27)+'Q-12 '+(y+20)+' -8 '+(y+3)+'Z');
  if(o.brazo) s+=L('M5 '+(-h*.62)+'L'+o.brazo,4.5);
  return s+(o.mas||'');
}
/* cuadrúpedo: tamaño, cuello, orejas, cola */
function bestia(o){
  const k=o.k||1, c=o.cuello||8, lh=o.patas||20, b=o.barriga||11, w=o.largo||22;
  const hx=w+4+(o.cab||0), hy=-lh-b-c;
  let s=E(0,-lh-b*.6,w,b)+P('M'+(w*.45)+' '+(-lh-b*1.3)+'L'+(hx-4)+' '+(hy-3)+'L'+(hx+5)+' '+(hy+5)+'L'+(w*.95)+' '+(-lh-2)+'Z')+E(hx+2,hy,o.hr||8,(o.hr||8)*.8)+E(hx+(o.hocico||9),hy+2,(o.hocico||9)*.8,4);
  [-w*.75,-w*.5,w*.45,w*.72].forEach((x,i)=>{ s+=P('M'+(x-2.6)+' '+(-lh-4)+'L'+(x-2+(i%2?1:-1))+' 0L'+(x+3+(i%2?1:-1))+' 0L'+(x+3)+' '+(-lh-4)+'Z'); });
  const oj=o.oreja||'pico';
  if(oj==='pico') s+=P('M'+(hx-5)+' '+(hy-4)+'L'+(hx-4)+' '+(hy-15)+'L'+(hx+2)+' '+(hy-6)+'ZM'+(hx+1)+' '+(hy-5)+'L'+(hx+4)+' '+(hy-14)+'L'+(hx+7)+' '+(hy-4)+'Z');
  if(oj==='larga') s+=E(hx-3,hy-13,2.8,11,'','rotate(-14 '+(hx-3)+' '+(hy-13)+')')+E(hx+4,hy-13,2.8,11,'','rotate(8 '+(hx+4)+' '+(hy-13)+')');
  if(oj==='redonda') s+=C(hx-4,hy-7,3.6)+C(hx+4,hy-7,3.6);
  if(oj==='caida') s+=E(hx-4,hy+3,3.2,7);
  const x=-w, y=-lh-b*.8;
  s+={alta:L('M'+x+' '+y+'q-14 -6 -12 -24',4.5),tupida:P('M'+(x+4)+' '+(y-3)+'Q'+(x-20)+' '+(y-2)+' '+(x-24)+' '+(y+16)+'Q'+(x-8)+' '+(y+14)+' '+(x+3)+' '+(y+7)+'Z'),fina:L('M'+x+' '+y+'q-8 6 -7 18',3),corta:C(x-1,y-2,4),rizo:L('M'+x+' '+y+'q-7 -2 -5 -7t5 2',2.6)}[o.cola||'fina'];
  return '<g transform="scale('+k+')">'+s+(o.mas||'')+'</g>';
}
const caballo={k:1.05,largo:26,patas:30,barriga:11,cuello:20,cab:4,hr:7,hocico:12,oreja:'pico',cola:'tupida'};
const torre=(w,h,c,f)=>P('M'+(-w)+' 0V'+(-h)+'H'+w+'V0Z',f)+P('M'+(-w-3)+' '+(-h)+'v-9h5v4h5v-4h'+(2*w-14)+'v4h5v-4h5v9Z',f)+P('M-3 '+(-h*.6)+'v-9q3 -5 6 0v9Z',c.luz);
const cono=(x,y,w,h,f)=>P('M'+(x-w)+' '+y+'L'+x+' '+(y-h)+'L'+(x+w)+' '+y+'Z',f);

const M={
 nina:c=>gente({h:54,an:18,color:c.ac,capucha:1})+L('M12 -22q7 0 7 7',2)+P('M12 -15h14l-3 10h-8Z'),
 hombre:c=>gente({h:66,piernas:1,sombrero:1,brazo:'16 -24'}), dama:c=>gente({h:66,an:24,pelo:1,color:c.ac}),
 mujer:c=>gente({h:58,an:21,capucha:1})+L('M18 0L17 -44',3), rey:c=>gente({h:68,an:20,corona:1,color:c.ac})+L('M18 0L18 -56',2.4)+C(18,-59,4,c.luz),
 caballero:c=>gente({h:68,an:15,sombrero:1})+L('M14 -46L22 -22',4), gigante:c=>'<g transform="scale(1.95)">'+gente({h:64,an:16,piernas:1,brazo:'20 -30'})+L('M20 -30L26 -58',5)+'</g>',
 flautista:c=>gente({h:66,piernas:1,color:c.ac,pluma:1})+L('M4 -50L26 -42',3,c.luz)+L('M4 -42L18 -42',4),
 bufon:c=>gente({h:64,piernas:1,color:c.ac})+P('M-8 -56Q-20 -78 -26 -62Q-18 -66 -8 -48ZM8 -56Q20 -78 26 -62Q18 -66 8 -48Z',c.ac)+C(-26,-60,3,c.luz)+C(26,-60,3,c.luz)+L('M6 -40L26 -34',4)+'<ellipse cx="32" cy="-40" rx="7" ry="10" fill="'+c.luz+'" stroke="currentColor" stroke-width="2.5"/>',
 arquero:c=>gente({h:66,piernas:1,color:c.ac,pluma:1})+L('M4 -44L24 -44',4)+L('M24 -72Q44 -44 24 -16',2.6)+L('M24 -72L10 -44L24 -16',1)+L('M8 -44L44 -44',1.6,c.luz),
 mosquetero:c=>gente({h:68,an:20,pluma:1,color:c.ac})+L('M10 -40L34 -56',2.2,c.luz)+L('M12 -46L16 -38',2.4),
 jorobado:c=>P('M-20 0Q-26 -46 -4 -50Q14 -50 16 -30L14 0Z')+C(14,-44,8)+L('M10 -30L24 -10',5),
 fantasma:c=>'<g opacity=".88" fill="'+c.luz+'">'+P('M-20 0Q-22 -70 0 -76Q22 -70 20 0Q14 -8 9 0Q4 -9 0 0Q-5 -9 -9 0Q-14 -8 -20 0Z')+'</g>'+C(-5,-56,2.4)+C(6,-56,2.4)+L('M-14 -28q14 9 30 -2',3),
 sombra:c=>'<g opacity=".82" transform="scale(1.55)">'+gente({h:66,an:16,sombrero:1})+L('M12 -44L26 -30',4)+L('M26 -34L30 0',2.4)+'</g>',
 estatua:c=>P('M-20 0h40v-14h-40Z',c.far)+'<g transform="translate(0 -14)">'+gente({h:80,an:14})+L('M5 -50L22 -72',5)+C(23,-74,3,c.luz)+'</g>',
 bestia:c=>gente({h:74,an:24,color:c.ac})+C(0,-62,14)+P('M-12 -70L-20 -90L-4 -76ZM12 -70L20 -90L4 -76Z')+C(-5,-64,1.8,c.luz)+C(5,-64,1.8,c.luz),
 lobo:c=>bestia({k:1.15,largo:24,patas:21,barriga:10,cuello:8,hocico:12,cola:'tupida'})+C(33,-47,1.6,c.luz),
 perro:c=>bestia({k:.95,oreja:'caida',cola:'alta',cuello:9}), gato:c=>bestia({k:.72,largo:18,hocico:4,cola:'alta',cuello:7}),
 burro:c=>bestia({k:1.15,largo:24,patas:25,cuello:13,oreja:'larga',hocico:11}), cerdo:c=>bestia({k:.8,largo:22,patas:12,barriga:14,cuello:-2,hocico:9,oreja:'pico',cola:'rizo'}),
 oso:c=>bestia({k:1.25,largo:25,patas:15,barriga:16,cuello:5,hr:10,oreja:'redonda',cola:'corta'}),
 tigre:c=>bestia({k:1.35,largo:27,patas:17,barriga:11,cuello:4,hr:9,hocico:8,oreja:'redonda',cola:'alta',mas:L('M-16 -34v14M-8 -36v17M0 -36v17M8 -36v16',2.4,c.ac)}),
 conejo:c=>P('M-16 0Q-22 -26 0 -28Q14 -26 14 0Z')+C(10,-34,9)+E(6,-52,3.4,13,'','rotate(-10 6 -52)')+E(14,-52,3.4,13,'','rotate(12 14 -52)')+C(-17,-9,5,c.luz)+C(13,-35,1.4,c.luz),
 raton:c=>P('M-14 0Q-14 -17 4 -17Q17 -15 19 -4L16 0Z')+C(6,-17,5)+L('M-14 -3q-14 2 -16 -10',2)+C(13,-9,1.3,c.luz),
 gatobotas:c=>gente({h:58,piernas:1,color:c.ac})+P('M-9 -56L-10 -68L-3 -60ZM9 -56L10 -68L3 -60Z')+P('M-17 -61Q0 -74 17 -61Q0 -66 -17 -61Z')+L('M4 -66q10 -12 17 -3',3,c.luz)+P('M-11 0L-9 -16H-2L-3 0ZM11 0L9 -16H2L3 0Z',c.luz)+L('M-10 -22q-18 0 -16 -22',4),
 gallo:c=>P('M-20 -30Q-26 -46 -16 -52Q-12 -38 0 -34L8 -48L17 -44Q16 -14 -2 -12Q-16 -14 -20 -30Z')+P('M8 -48q-1 -9 4 -7q2 -5 5 0q5 -1 3 7Z',c.ac)+P('M17 -45l8 2l-8 3Z',c.luz)+L('M-4 -12V0M4 -12V0',2.6),
 buho:c=>L('M-26 0H30',4)+P('M-13 -2Q-19 -40 0 -44Q19 -40 13 -2Z')+P('M-12 -38L-13 -50L-3 -43ZM12 -38L13 -50L3 -43Z')+C(-5,-33,4.6,c.luz)+C(5,-33,4.6,c.luz)+C(-5,-33,1.8)+C(5,-33,1.8)+P('M-2 -28h4l-2 5Z',c.ac),
 ave:c=>'<g transform="translate(0 -120)">'+P('M0 0Q-14 -20 -40 -14Q-22 -8 -12 6Q-2 14 4 8L20 6L8 1Q18 -22 40 -24Q14 -28 0 0Z')+'</g>',
 hormiga:c=>E(-16,-12,11,8)+C(-1,-13,5.5)+C(11,-16,6.5)+L('M-6 -10L-14 0M0 -9L0 0M4 -10L13 0M14 -21L20 -30M11 -22L13 -32',2)+P('M-9 -20q8 -12 16 0q-8 6 -16 0Z',c.luz),
 cigarra:c=>'<g transform="translate(0 -40) rotate(-24)">'+E(0,0,20,7)+C(20,-1,6.5)+E(-7,-6,21,6,c.luz)+L('M24 -6L33 -16M22 -7L27 -19',1.8)+'</g>'+L('M-40 -28Q0 -18 44 -34',4),
 jinete:c=>bestia(caballo)+'<g transform="translate(-2 -46)">'+P('M-8 0Q-26 6 -30 18Q-18 4 -6 -20L7 -22L9 2L14 18L8 18L2 4Z',c.ac)+C(1,-28,6.5)+P('M-8 -32H11L6 -35L5 -41H-3L-4 -35Z')+L('M4 -16L20 -12',4)+'</g>',
 casa:c=>P('M-28 0V-30H28V0Z')+P('M-36 -28L0 -60L36 -28Z',c.ac)+P('M14 -46v-15h8v22Z')+P('M-18 -9v-12h11v12ZM7 -9v-12h11v12Z',c.luz)+L('M18 -64q-6 -8 1 -14t1 -14',2.4,c.luz),
 torre:c=>torre(15,96,c)+cono(0,-104,19,26,c.ac),
 castillo:c=>'<g>'+torre(12,66,c)+'<g transform="translate(-30 0)">'+torre(9,50,c)+cono(0,-58,12,22,c.ac)+'</g><g transform="translate(30 0)">'+torre(9,50,c)+cono(0,-58,12,22,c.ac)+'</g>'+P('M-22 0V-30H22V0Z')+P('M-7 0v-13q7 -9 14 0V0Z',c.luz)+'</g>',
 catedral:c=>P('M-34 0V-96H-10V-70H10V-96H34V0Z')+P('M-34 -96h3v-7h4v7h4v-7h4v7h4v-7h4v7h1ZM10 -96h3v-7h4v7h4v-7h4v7h4v-7h4v7h1Z')+C(0,-46,9,c.luz)+L('M0 -55V-37M-9 -46H9M-6 -52L6 -40M6 -52L-6 -40',1.3)+P('M-6 0v-14q6 -10 12 0V0ZM-27 0v-12q5 -9 10 0V0ZM17 0v-12q5 -9 10 0V0Z',c.luz)+P('M-26 -62v-16q4 -6 8 0v16ZM18 -62v-16q4 -6 8 0v16Z',c.luz),
 molino:c=>P('M-15 0L-10 -58H10L15 0Z')+cono(0,-57,13,18,c.ac)+'<g transform="translate(0 -60) rotate(20)">'+[0,90,180,270].map(a=>'<g transform="rotate('+a+')">'+L('M0 0V-42',2.4)+P('M1 -8H10V-41H1Z',c.luz,' opacity=".9"')+'</g>').join('')+'</g>',
 piramide:c=>P('M-62 0H62L54 -14H-54ZM-50 -16H50L42 -30H-42ZM-38 -32H38L30 -46H-30ZM-26 -48H26L18 -62H-18Z')+P('M-14 -63V-80H14V-63Z')+P('M-18 -80H18L12 -88H-12Z',c.ac)+P('M-7 0L-4 -62H4L7 0Z',c.luz,' opacity=".75"'),
 puente:c=>P('M-46 0Q0 -34 46 0L46 -9Q0 -44 -46 -9Z')+L('M-40 -14v-16M-20 -24v-16M0 -28v-16M20 -24v-16M40 -14v-16M-40 -30Q0 -60 40 -30',2.6),
 ventana:c=>P('M-26 -30V-84Q0 -116 26 -84V-30Z',c.luz)+L('M-26 -30V-84Q0 -116 26 -84V-30ZM0 -30V-100M-26 -58H26',3.6),
 arbol:c=>P('M-6 0Q-2 -30 -18 -50L-12 -52Q-4 -42 -1 -44Q2 -62 -4 -78L2 -79Q6 -62 5 -46Q12 -50 18 -62L23 -58Q12 -34 8 0Z')+[[-20,-60,18],[2,-86,22],[24,-66,17],[4,-64,18]].map(a=>C(a[0],a[1],a[2],c.near)).join(''),
 pino:c=>P('M-3 0V-14H3V0Z')+cono(0,-10,24,34)+cono(0,-30,19,32)+cono(0,-50,13,30),
 rosa:c=>L('M0 0Q-5 -30 0 -58',3.4,c.near)+P('M-1 -24q-18 -2 -20 -14q16 -2 20 14ZM0 -34q16 -4 18 -16q-15 0 -18 16Z',c.near)+C(0,-66,14,c.ac)+L('M-6 -66q0 -8 7 -7t5 8t-9 4M-13 -62q5 12 17 9',2,c.luz),
 judia:c=>L('M0 0Q-26 -40 0 -80T0 -160T10 -230',7,c.near)+[[-14,-34],[14,-62],[-14,-104],[13,-140],[-10,-176]].map(([x,y],i)=>P('M'+x/3+' '+y+'q'+(x*1.7)+' -20 '+(x*2.4)+' 4q'+(-x)+' 12 '+(-x*2.4)+' -4Z',c.near)).join(''),
 calabaza:c=>E(-10,-14,12,14,c.ac)+E(10,-14,12,14,c.ac)+E(0,-14,10,16,c.ac)+L('M0 -29q0 -8 7 -10',3.6)+P('M-9 -18l5 -6l3 7ZM9 -18l-5 -6l-3 7ZM-9 -10q9 9 18 0l-4 0l-2 3l-3 -3l-3 3Z',c.luz),
 zapato:c=>P('M-22 -4Q-24 -26 -16 -28Q-10 -14 6 -12Q22 -10 24 -2L24 0H4Q-6 -12 -14 -12L-15 0H-20Z',c.luz)+L('M-22 -4Q-24 -26 -16 -28Q-10 -14 6 -12Q22 -10 24 -2L24 0H4Q-6 -12 -14 -12L-15 0H-20Z',1.4),
 corazon:c=>'<g transform="translate(0 -92)">'+P('M0 24Q-26 4 -20 -10Q-12 -22 0 -8Q12 -22 20 -10Q26 4 0 24Z',c.ac)+L('M-4 -8l5 9l-6 6l5 10',1.8,c.luz)+'</g>',
 corona:c=>'<g transform="translate(0 -84)">'+P('M-24 14L-28 -14L-13 0L0 -22L13 0L28 -14L24 14Z',c.luz)+C(-28,-16,3,c.ac)+C(0,-25,3.4,c.ac)+C(28,-16,3,c.ac)+P('M-24 17H24v5H-24Z',c.luz)+'</g>',
 oro:c=>P('M-20 0Q-28 -24 -8 -30L-12 -40H12L8 -30Q28 -24 20 0Z')+L('M-9 -30H9',2.6,c.luz)+C(-22,-4,5,c.luz)+C(-30,-3,4,c.luz)+C(24,-4,5,c.luz)+C(0,-14,7,c.luz),
 libro:c=>P('M-30 -4Q-14 -14 0 -4Q14 -14 30 -4V-34Q14 -44 0 -34Q-14 -44 -30 -34Z',c.luz)+L('M-30 -4Q-14 -14 0 -4Q14 -14 30 -4V-34Q14 -44 0 -34Q-14 -44 -30 -34ZM0 -4V-34M-24 -27q9 -5 18 0M-24 -20q9 -5 18 0M6 -27q9 -5 18 0M6 -20q9 -5 18 0',1.7)+P('M-34 0H34V-3H-34Z'),
 vela:c=>P('M-6 0V-36H6V0Z',c.luz)+C(0,-50,20,c.luz).replace('/>',' opacity=".25"/>')+P('M0 -60Q8 -46 0 -40Q-8 -46 0 -60Z',c.ac)+P('M-14 0H14V-4H-14Z'),
 copa:c=>P('M-15 -46H15Q14 -22 3 -19V-6H11V0H-11V-6H-3V-19Q-14 -22 -15 -46Z',c.luz)+E(0,-46,15,3.6,c.ac),
 espada:c=>'<g transform="translate(0 -4) rotate(8)">'+P('M-3 -20L-2 -92L0 -98L2 -92L3 -20Z',c.luz)+P('M-14 -20H14V-15H-14Z')+P('M-2.4 -15H2.4V-2H-2.4Z')+C(0,0,4,c.ac)+'</g>',
 anillo:c=>'<g transform="translate(0 -74)"><circle r="15" fill="none" stroke="'+c.luz+'" stroke-width="5"/>'+P('M-7 -17L0 -29L7 -17L0 -11Z',c.ac)+'</g>',
 craneo:c=>P('M-18 -20Q-20 -46 0 -47Q20 -46 18 -20L12 -14L11 -2H-11L-12 -14Z',c.luz)+C(-7,-25,5)+C(7,-25,5)+P('M-2 -15L0 -20L2 -15Z')+L('M-6 -9v6M0 -9v6M6 -9v6',1.6),
 ojo:c=>'<g transform="translate(0 -96)">'+P('M-30 0Q0 -26 30 0Q0 26 -30 0Z',c.luz)+C(0,0,11,c.far)+C(0,0,5)+L('M-30 0Q0 -26 30 0',2.6)+'</g>',
 pelota:c=>C(0,-14,14,c.ac)+L('M-13 -18Q0 -8 13 -18M-6 -26Q-2 -14 -7 -2M7 -26Q2 -14 7 -2',1.6),
 guitarra:c=>'<g transform="translate(0 -4) rotate(18)">'+E(0,-13,15,13,c.ac)+E(0,-33,11,10,c.ac)+P('M-2.6 -40H2.6V-82H-2.6Z')+P('M-5 -82H5V-92H-5Z')+C(0,-24,4.6)+L('M-1 -8V-84M1 -8V-84',.7,c.luz)+'</g>',
 barco:c=>P('M-36 -12H36L26 4H-28Z')+L('M0 -12V-78M-20 -12V-58',2.8)+P('M3 -74Q34 -48 28 -20H3Z',c.luz)+P('M-22 -56Q-40 -38 -36 -20H-22ZM-3 -72Q-20 -48 -18 -20H-3Z',c.luz)+P('M0 -78h14l-4 4l4 4H0Z',c.ac),
 balsa:c=>P('M-60 -4Q0 8 60 -4L54 6Q0 16 -54 6Z')+[-40,-24,26,42].map(x=>'<g transform="translate('+x+' -4) scale(.6)">'+gente({h:58,an:12})+L('M12 -34L20 22',4)+'</g>').join('')+'<g transform="translate(0 -4)" fill="'+c.luz+'">'+gente({h:70,an:13,color:c.luz})+P('M-15 -60Q0 -92 15 -60L8 -64Q0 -72 -8 -64Z',c.ac)+'</g>',
 ballena:c=>P('M-62 6Q-66 -36 -18 -44Q36 -46 58 -14Q66 -22 64 -40Q74 -34 78 -44Q84 -20 66 -6Q50 14 0 14Q-46 16 -62 6Z',c.luz)+C(-40,-14,2.4)+L('M-62 -2Q-44 2 -30 -4',1.8)+L('M-30 -46q-4 -14 -14 -14M-28 -46q2 -16 12 -17',2.6,c.sky2),
 submarino:c=>'<g transform="translate(0 28)">'+P('M-70 0Q-50 -20 0 -20Q50 -20 66 0Q50 20 0 20Q-50 20 -70 0Z')+P('M-12 -19V-31H14V-19Z')+[-34,-12,12,34].map(x=>C(x,-1,6,c.luz)).join('')+P('M64 0L82 -13V13Z',c.ac)+P('M-70 0L-112 -20V22Z',c.luz,' opacity=".25"')+'</g>',
 pulpo:c=>'<g transform="translate(0 40)">'+P('M-17 0Q-24 -44 0 -48Q24 -44 17 0Z',c.ac)+C(-6,-16,4,c.luz)+C(7,-16,4,c.luz)+C(-6,-16,1.7)+C(7,-16,1.7)+L('M-14 -2Q-40 8 -34 26M-7 0Q-20 22 -8 34M2 0Q6 22 18 32M9 0Q30 10 26 28M14 -4Q44 -4 46 14',5.4,c.ac)+'</g>',
 pez:c=>'<g transform="translate(0 44)">'+E(0,0,15,8,c.luz)+P('M13 0L26 -9V9Z',c.luz)+C(-7,-2,1.6)+'</g>',
 luna:c=>'<g transform="translate(0 -168)">'+C(0,0,30,c.luz).replace('/>',' opacity=".2"/>')+C(0,0,20,c.luz)+'</g>',
 sol:c=>'<g transform="translate(0 -150)">'+C(0,0,21,c.ac)+C(0,0,31,c.ac).replace('/>',' opacity=".22"/>')+'</g>',
 estrellas:c=>'<g transform="translate(0 -170)" fill="'+c.luz+'">'+[[0,0,3],[30,-14,2],[-24,14,2],[56,10,3],[92,-10,2],[130,6,2.4],[170,-14,2]].map(a=>C(a[0],a[1],a[2])).join('')+'</g>',
 rayo:c=>P('M-4 -214L16 -168L4 -170L22 -112L-12 -158L2 -156Z',c.luz)
};
const CIELO=new Set(['luna','sol','estrellas','rayo']);

function fondo(f,c,rnd){
  const n=(a,b)=>a+(b-a)*rnd(); let s='';
  const loma=(y,a,col)=>{ let d='M0 260V'+y; for(let x=0;x<400;x+=100) d+='Q'+(x+50)+' '+(y+(rnd()>.5?-a:a*.5)).toFixed(0)+' '+(x+100)+' '+(y+n(-6,6)).toFixed(0); return P(d+'V260Z',col); };
  const pinos=(y,k,col,m)=>{ let r=''; for(let i=0;i<m;i++){ const x=(i+rnd()*.8)*400/m, h=k*n(.7,1.25); r+='<g transform="translate('+x.toFixed(0)+' '+(y+n(-3,5)).toFixed(0)+') scale('+h.toFixed(2)+')" fill="'+col+'">'+cono(0,0,17,34)+cono(0,-19,13,30)+cono(0,-36,9,26)+'</g>'; } return r; };
  if(f==='bosque') s=pinos(196,1.5,c.far,13)+loma(196,8,c.far)+pinos(212,1.9,c.mid,8)+loma(210,8,c.mid);
  else if(f==='nieve') s=loma(176,22,c.far)+pinos(200,1.1,c.mid,9)+loma(200,10,c.mid);
  else if(f==='montana') s=P('M0 200L60 96L104 150L160 62L232 160L290 90L400 200Z',c.far)+P('M141 92L160 62L182 92L170 88L160 98L150 88Z',c.luz,' opacity=".85"')+loma(190,16,c.mid);
  else if(f==='ciudad'){ let x=-10; while(x<400){ const w=n(26,46), h=n(38,82); s+=P('M'+x.toFixed(0)+' 214V'+(214-h).toFixed(0)+'l'+(w/2).toFixed(0)+' '+(-n(14,30)).toFixed(0)+'l'+(w/2).toFixed(0)+' '+n(14,20).toFixed(0)+'V214Z',rnd()>.5?c.far:c.mid); if(rnd()>.3) s+=P('M'+(x+w/2-4).toFixed(0)+' '+(214-h*.55).toFixed(0)+'v-10h7v10Z',c.luz,' opacity=".9"'); x+=w-3; } }
  else if(f==='castillo') s=loma(188,14,c.far)+'<g transform="translate(200 200) scale(1.7)" color="'+c.mid+'" fill="'+c.mid+'" opacity=".9">'+M.castillo({...c,ac:c.far})+'</g>'+loma(206,6,c.mid);
  else if(f==='mar'){ const ola=(y,col)=>{ let d='M0 260V'+y; for(let x=0;x<400;x+=25) d+='q12.5 -9 25 0'; return P(d+'V260Z',col); }; s=ola(176,c.far)+ola(196,c.mid); }
  else if(f==='interior') s=P('M0 0H400V260H0Z',c.mid)+P('M0 206H400V260H0Z',c.near)+P('M250 206V92Q290 40 330 92V206Z',c.sky2,' opacity=".28"')+L('M0 206H400',2,c.far)+[40,80,120,160,200,240,280,320,360].map(x=>L('M'+x+' 0V206',.6,c.far)).join('');
  else if(f==='selva'){ s=loma(180,20,c.far); for(let i=0;i<9;i++){ const x=i*50, h=n(60,130); s+=L('M'+x+' 220Q'+(x+n(-14,14)).toFixed(0)+' '+(220-h/2).toFixed(0)+' '+(x+8)+' '+(220-h).toFixed(0),5,c.mid); for(let a=0;a<6;a++) s+=E(x+8,220-h,30,6,c.mid,'rotate('+(a*30-75)+' '+(x+8)+' '+(220-h).toFixed(0)+') translate(20 0)'); } }
  else if(f==='pampa') s=loma(200,3,c.far)+loma(208,3,c.mid);
  else s=loma(172,20,c.far)+loma(196,13,c.mid);
  return s;
}
function escena(spec,sem){
  const [p,f,m]=spec.split('|'), a=PAL[p]||PAL.ocre, rnd=TEXTO.azar(sem||spec);
  const c={sky1:a[0],sky2:a[1],far:a[2],mid:a[3],near:a[4],fig:a[5],luz:a[6],ac:a[7]};
  ACT=c;
  const id='g'+Math.floor(rnd()*1e9).toString(36);
  let s='<defs><linearGradient id="'+id+'" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="'+c.sky1+'"/><stop offset="1" stop-color="'+c.sky2+'"/></linearGradient></defs><rect width="400" height="260" fill="url(#'+id+')"/>';
  const L2=(m||'').split(',').filter(Boolean).map(x=>{ const [k,q]=x.split(':'); return [k,+q||200]; });
  const pon=([k,x])=>M[k]?'<g transform="translate('+x+' 232)" color="'+c.fig+'" fill="'+c.fig+'">'+M[k](c)+'</g>':'';
  s+=L2.filter(x=>CIELO.has(x[0])).map(pon).join('')+fondo(f,c,rnd);
  if(f==='mar'){ s+=L2.filter(x=>!CIELO.has(x[0])).map(x=>pon(x).replace(' 232)',' 206)')).join(''); let d='M0 260V222'; for(let x=0;x<400;x+=40) d+='q20 -13 40 0'; s+=P(d+'V260Z',c.near,' opacity=".86"'); }
  else { if(f!=='interior') s+=P('M0 260V230Q100 220 200 229T400 228V260Z',c.near); s+=L2.filter(x=>!CIELO.has(x[0])).map(pon).join(''); }
  if(f==='nieve') for(let i=0;i<46;i++) s+=C((rnd()*400).toFixed(0),(rnd()*225).toFixed(0),(rnd()*1.7+.7).toFixed(1),'#fff');
  return {s,c};
}
/* marcos: códice (orla con roleos), lámina (arco de cuento) y grabado (doble filete) */
function marco(t,c){
  if(t==='lamina') return P('M0 0H400V260H0ZM16 244H384V92Q384 16 308 16H92Q16 16 16 92Z','#f6ead0',' fill-rule="evenodd"')+L('M16 244H384V92Q384 16 308 16H92Q16 16 16 92Z',2.4,c.ac)+L('M22 238H378V94Q378 22 306 22H94Q22 22 22 94Z',.9,c.ac)+[[24,24,1,1],[376,24,-1,1]].map(a=>'<g transform="translate('+a[0]+' '+a[1]+') scale('+a[2]+' '+a[3]+')">'+L('M-12 34Q-14 -12 34 -12M-10 20Q-2 -2 20 -10M-4 6q8 -1 9 7',1.6,c.ac)+C(-7,-7,3.6,c.ac)+'</g>').join('');
  if(t==='grabado') return '<rect x="5" y="5" width="390" height="250" fill="none" stroke="#f6ead0" stroke-width="10"/><rect x="10.5" y="10.5" width="379" height="239" fill="none" stroke="'+c.fig+'" stroke-width="2"/><rect x="15" y="15" width="370" height="230" fill="none" stroke="'+c.fig+'" stroke-width=".8"/>'+[[15,15],[385,15],[15,245],[385,245]].map(a=>'<rect x="'+(a[0]-6)+'" y="'+(a[1]-6)+'" width="12" height="12" fill="#f6ead0" stroke="'+c.fig+'"/>'+C(a[0],a[1],2.6,c.ac)).join('');
  let s=P('M0 0H400V260H0ZM22 22V238H378V22Z','#f3e2b6',' fill-rule="evenodd"')+'<rect x="2" y="2" width="396" height="256" fill="none" stroke="#b8862f" stroke-width="2.4"/><rect x="22" y="22" width="356" height="216" fill="none" stroke="#b8862f" stroke-width="2.4"/>';
  const hoja=(x,y,r,i)=>'<g transform="translate('+x+' '+y+') rotate('+r+')">'+L('M-20 0Q-10 '+(i%2?-9:9)+' 0 0T20 0',1.5,'#4f6b45')+E(-9,i%2?5:-5,4.4,2.3,'#4f6b45')+E(9,i%2?-5:5,4.4,2.3,'#4f6b45')+C(0,0,2.7,i%3?c.ac:'#2f5d8a')+'</g>';
  for(let i=0;i<9;i++){ const x=40+i*40; s+=hoja(x,12,0,i)+hoja(x,248,0,i+1); }
  for(let i=0;i<5;i++){ const y=50+i*40; s+=hoja(12,y,90,i)+hoja(388,y,90,i+1); }
  return s+[[12,12],[388,12],[12,248],[388,248]].map(a=>'<rect x="'+(a[0]-8)+'" y="'+(a[1]-8)+'" width="16" height="16" rx="2" fill="'+c.ac+'" stroke="#b8862f"/>'+C(a[0],a[1],3,'#f3e2b6')).join('');
}
window.ESCENA={
  svg(spec,o){ o=o||{}; const e=escena(spec,o.sem); return '<svg class="esc" viewBox="0 0 400 260" '+(o.alt?'role="img" aria-label="'+TEXTO.esc(o.alt)+'"':'aria-hidden="true"')+' preserveAspectRatio="xMidYMid '+(o.corta?'slice':'meet')+'">'+e.s+(o.marco?marco(o.marco,e.c):'')+'</svg>'; },
  acento:spec=>(PAL[spec.split('|')[0]]||PAL.ocre)[7], motivos:Object.keys(M)
};
})();
