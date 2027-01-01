#!/usr/bin/env python3
# -*- coding: utf-8 -*-
"""Compone los recortes de la biblioteca a partir de grabados de dominio público.

Uso:  python tools/recortes.py            # todos
      python tools/recortes.py es-cid B2  # solo algunos

Requiere Pillow, NumPy y SciPy. Las láminas proceden de ediciones de Project Gutenberg
(copia en github.com/GITenberg) y se guardan en tools/.recortes/ la primera vez.
Cada receta: fondo, disco (color, x, y, radio), jirón (tipo, x, y, alto, giro) y piezas
(libro, archivo, modo, x, y, alto, giro, opciones). Modos: v = viñeta recortada a tijera,
r = lámina rectangular, o = óvalo. Los créditos y textos alternativos están en data/ilustraciones.js.
"""
import sys, urllib.request
from concurrent.futures import ProcessPoolExecutor
from pathlib import Path
from urllib.parse import quote
import numpy as np
from PIL import Image,ImageDraw,ImageFilter,ImageChops
from scipy import ndimage as N
RAIZ=Path(__file__).resolve().parent.parent; CACHE=RAIZ/'tools/.recortes'; SALIDA=RAIZ/'biblioteca/recortes'
LIBROS={
 10148:('The-Merry-Adventures-of-Robin-Hood_10148',['10148-h/images/']),
 14591:('Faust_14591',['14591-h/images/']),
 17034:('English-Fairy-Tales_17034',['17034-h/images/']),
 18155:('The-Story-of-the-Three-Little-Pigs_18155',['18155-h/images/']),
 18343:('The-Pied-Piper-of-Hamelin_18343',['18343-h/images/']),
 19068:('Household-Stories-by-the-Brothers-Grimm_19068',['19068-h/images/']),
 19209:('The-Andes-and-the-Amazon--13-Or-Across-the-Continent-of-South-America_19209',['19209-h/images/']),
 21943:('Peter-Schlemihl_21943',['21943-h/images/']),
 25357:('A-Hundred-Fables-of-La-Fontaine_25357',['25357-h/images/']),
 29021:('The-Fairy-Tales-of-Charles-Perrault_29021',['29021-h/images/']),
 34845:('The-Evolution-of-Fashion_34845',['34845-h/images/']),
 36677:('Sea-Monsters-Unmasked-and-Sea-Fables-Explained_36677',['36677-h/images/']),
 37529:('The-Adventures-of-Puss-in-BootsMarks-s-Edition_37529',['37529-h/images/']),
 38724:('The-Dance-of-DeathParticularly-on-Those-Ascribed-to-Macaber-and-Hans-Holbein_38724',['38724-h/images/']),
 42324:('Frankenstein--Or-The-Modern-Prometheus_42324',['42324-h/images/']),
 42508:('Curious-Creatures-in-Zoology_42508',['42508-h/images/']),
 42824:('Scenes-and-Characters-of-the-Middle-AgesThird-Edition_42824',['42824-h/images/']),
 46:('A-Christmas-Carol_46',['46-h/images/']),
 48800:('Chap-books-of-the-Eighteenth-Century-With-Facsimiles-Notes-and-Introduction_48800',['48800-h/images/']),
 49380:('Godey-s-Lady-s-Book-Philadelphia-V-48-January-1854_49380',['49380-h/images/']),
 50398:('Aventures-de-Baron-de-Munchausen_50398',['50398-h/images/']),
 52612:('Travels-and-adventures-in-South-and-Central-America-First-series-Life-in-the-Llanos-of-Venezu__52612',['52612-h/images/']),
 53080:('The-Myths-of-Mexico-Peru_53080',['53080-h/images/']),
 54873:('Vingt-mille-lieues-sous-les-mers_54873',['54873-h/images/']),
 55676:('Told-by-Uncle-Remus-New-Stories-of-the-Old-Plantation_55676',['55676-h/images/']),
 56054:('Les-trois-mousquetaires-Volume-1-of-2_56054',['56054-h/images/']),
 5921:('The-History-of-Don-Quixote-Volume-1-Complete_5921',['5921-h/images/']),
 59859:('Candide-ou-L-optimisme_59859',['59859-h/images/']),
 59924:('The-Arts-in-the-Middle-Ages-and-at-the-Period-of-the-Renaissance_59924',['59924-h/images/']),
 69091:('The-Pampas-and-Andes-A-Thousand-Miles-Walk-Across-South-America_69091',['69091-h/images/']),
 70891:('0x152uvres-completes-de-Victor-Hugo-Volume-20-b-Notre-Dame-de-Paris-Tome-1_70891',['70891-h/images/']),
 74277:('Beauty-and-the-beast-b-An-old-tale-new-told-with-pictures_74277',['74277-h/images/']),
}
T=dict(ocre='#dcbf83',papel='#e7d6ac',salvia='#aab790',teja='#c27853',azul='#8ea6b3',rosa='#d8ab9b',noche='#3b4763',mostaza='#d2a044',vino='#7c3a3a',mar='#5f8a92',gris='#b9b2a2',verde='#5f7a58')
def rgb(h): h=T.get(h,h).lstrip('#'); return np.array([int(h[i:i+2],16) for i in (0,2,4)],float)
def abre(i,f,crop=None):
    """abre la lámina f del libro i (la descarga la primera vez) o la n.º f de «Alicia»"""
    if i=='A':
        a=Image.open(RAIZ/'biblioteca/alice/img'/f'{f}.webp').convert('RGBA'); b=Image.new('RGB',a.size,'#fff'); b.paste(a,(0,0),a); return b
    o=CACHE/str(i)/f
    if not o.exists():
        o.parent.mkdir(parents=True,exist_ok=True); rep,dirs=LIBROS[i]
        for d in dirs:
            try:
                with urllib.request.urlopen('https://raw.githubusercontent.com/GITenberg/'+quote(rep)+'/master/'+quote(d+f),timeout=60) as r: o.write_bytes(r.read()); break
            except OSError: pass
        else: raise SystemExit(f'No se pudo descargar {f} del libro {i}')
    im=Image.open(o).convert('RGB')
    if crop: w,h=im.size; im=im.crop((int(crop[0]*w),int(crop[1]*h),int(crop[2]*w),int(crop[3]*h)))
    return im
def ruido(w,h,s,esc,rng):
    a=rng.normal(0,1,(h//esc+2,w//esc+2)); z=np.asarray(Image.fromarray(a.astype('f')).resize((w,h),Image.BICUBIC)); return z*s
def papel(w,h,col,rng,f=1.):
    a=np.ones((h,w,3))*(rgb(col)*.9+rgb('papel')*.1); n=ruido(w,h,5*f,1,rng)*.5+ruido(w,h,4*f,6,rng)+ruido(w,h,7*f,60,rng); return np.clip(a+n[...,None],0,255)
def tinta(im,pap='#f7efdb',ink='#221a12',color=False):
    """lleva el grabado a tinta sepia sobre papel; conserva el color si lo tiene"""
    a=np.asarray(im).astype(float); g=a.mean(2); lo,hi=np.percentile(g,1),np.percentile(g,92 if g.mean()>110 else 99.5)
    if color: k=np.clip((a-lo)/(hi-lo+1e-6),0,1); return k*.93*rgb(pap)+ (1-k)*rgb(ink)*.9
    k=np.clip((g-lo)/(hi-lo+1e-6),0,1)**.9; return k[...,None]*rgb(pap)+(1-k[...,None])*rgb(ink)
def escala(im,alto): w,h=im.size; return im.resize((max(1,round(w*alto/h)),round(alto)),Image.LANCZOS)
def vin(im,alto,bord=7,cie=9,thr=46,quita=None,**k):
    """recorte a tijera de una viñeta: tinta → cierre → contorno suavizado con borde de papel"""
    im=escala(im,alto); p=bord*3; w,h=im.size; a=np.asarray(im).astype(float); g=a.mean(2)
    fon=np.median(np.concatenate([g[:4].ravel(),g[-4:].ravel(),g[:,:4].ravel(),g[:,-4:].ravel()])); fon=max(fon,np.percentile(g,85))
    m=np.pad(g<fon-thr,p); m=N.binary_closing(N.binary_opening(m,iterations=1) if k.get('limpia') else m,iterations=cie)|m
    m=N.binary_fill_holes(m); m=N.binary_opening(m,iterations=3); l,n=N.label(m)
    if n: s=N.sum(m,l,range(1,n+1)); m=np.isin(l,[i+1 for i,x in enumerate(s) if x>s.max()*k.get('resto',.12)])
    m=N.binary_fill_holes(m)
    if quita:
        d=Image.new('L',m.shape[::-1],0); ImageDraw.Draw(d).polygon([(p+x*w,p+y*h) for x,y in quita],fill=255); m&=~(np.asarray(d)>0)
    m=N.gaussian_filter(N.binary_dilation(m,iterations=bord).astype(float),bord*.9)
    al=np.clip((m-.5)*9+.5,0,1)
    t=tinta(im,color=k.get('color'),pap=k.get('pap','#f7efdb')); c=np.ones(al.shape+(3,))*rgb(k.get('pap','#f7efdb')); c[p:p+h,p:p+w]=t
    return np.dstack([c,al*255])
def rec(im,alto,rng,marg=8,roto=False,**k):
    """lámina recortada: rectángulo de cortes irregulares (o borde rasgado)"""
    im=escala(im,alto); w,h=im.size; W,H=w+2*marg,h+2*marg; c=np.ones((H,W,3))*rgb('#f7efdb'); c[marg:marg+h,marg:marg+w]=tinta(im,color=k.get('color'))
    d=Image.new('L',(W*2,H*2),0); j=lambda v:v+rng.uniform(0,5)
    if roto:
        P=[];
        for x in range(0,W,5): P.append((x,rng.uniform(0,7)))
        for y in range(0,H,5): P.append((W-rng.uniform(0,7),y))
        for x in range(W,0,-5): P.append((x,H-rng.uniform(0,7)))
        for y in range(H,0,-5): P.append((rng.uniform(0,7),y))
    else: P=[(j(0),j(0)),(W*.5,j(0)*.6),(W-j(0),j(0)),(W-j(0)*.6,H*.5),(W-j(0),H-j(0)),(W*.45,H-j(0)*.6),(j(0),H-j(0))]
    ImageDraw.Draw(d).polygon([(x*2,y*2) for x,y in P],fill=255); return np.dstack([c,np.asarray(d.resize((W,H),Image.LANCZOS)).astype(float)])
def ova(im,alto,**k):
    im=escala(im,alto); w,h=im.size; d=Image.new('L',(w*2,h*2),0); ImageDraw.Draw(d).ellipse((4,4,w*2-4,h*2-4),fill=255); return np.dstack([tinta(im,color=k.get('color')),np.asarray(d.resize((w,h),Image.LANCZOS)).astype(float)])
def pega(B,o,cx,cy,rot=0,som=1.):
    im=Image.fromarray(np.clip(o,0,255).astype('uint8'),'RGBA').rotate(rot,Image.BICUBIC,expand=True); W,H=B.size; x,y=round(cx*W-im.width/2),round(cy*H-im.height/2)
    if som:
        s=Image.new('L',B.size,0); s.paste(im.getchannel('A'),(x+4,y+6)); s=s.filter(ImageFilter.GaussianBlur(6)).point(lambda v:int(v*.42*som)); B.paste(Image.new('RGB',B.size,(38,24,10)),(0,0),s)
    B.paste(im,(x,y),im)
TX={'t':(59924,'ill_355_sml.jpg'),'m':(59924,'ill_144_sml.jpg'),'b':(59924,'ill_360_sml.jpg'),'p':(54873,'imx028.jpg')}   # jirones: gótica, música, gótica 2, mapa
def compone(id,sp,W,H):
    rng=np.random.default_rng(sum(map(ord,id))*7); ac,circ,tx,its=sp; B=Image.fromarray(papel(W,H,ac,rng).astype('uint8'))
    if tx:
        q,cx,cy,al,rot=tx; im=abre(*TX[q]); pap='#e9dcbd' if ac!='papel' else '#f3ead2'; o=rec(im,al*H,rng,10,True); o[...,:3]=o[...,:3]*.5+.5*rgb(pap)*(o[...,:3].mean(2,keepdims=True)/255*.35+.7); pega(B,o,cx,cy,rot,.7)
    if circ:
        col,cx,cy,r=circ; R=int(r*H); S=R*2; d=Image.new('L',(S*2,S*2),0); ImageDraw.Draw(d).ellipse((2,2,S*2-2,S*2-2),fill=255); c=papel(S,S,col,rng,.8)
        yy,xx=np.mgrid[0:S,0:S]; tr=((xx+yy)%7<1.2)|((xx-yy)%7<1.2); c[tr]*=.93; pega(B,np.dstack([c,np.asarray(d.resize((S,S),Image.LANCZOS))]),cx,cy,0,.5)
    for it in its:
        i,k,modo,cx,cy,al,rot=it[:7]; o=it[7] if len(it)>7 else {}; im=abre(i,k,o.get('crop'))
        if o.get('esp'): im=im.transpose(Image.FLIP_LEFT_RIGHT)
        kw={a:b for a,b in o.items() if a not in('crop','esp')}
        pega(B,vin(im,al*H,**kw) if modo=='v' else ova(im,al*H,**kw) if modo=='o' else rec(im,al*H,rng,**kw),cx,cy,rot)
    a=np.asarray(B).astype(float); yy,xx=np.mgrid[0:H,0:W]; v=1-.16*(((xx/W-.5)**2+(yy/H-.5)**2)*2)**1.2; a*=v[...,None]; a+=rng.normal(0,1.1,(H,W,1)); return Image.fromarray(np.clip(a,0,255).astype('uint8'))
# ---------- recetas ----------
CUENTOS={
 'de-rotkaeppchen':('verde',('teja', 0.72, 0.42, 0.36),('t', 0.9, 0.3, 0.8, 6),[
  (29021, 'image_026.jpg', 'r', 0.33, 0.5, 0.9, -2, dict(color=True, crop=(0.03, 0.02, 0.97, 0.98))),
  (49380, 'i_067.jpg', 'v', 0.77, 0.7, 0.42, 5),
 ]),
 'de-stadtmusikanten':('mostaza',('papel', 0.5, 0.5, 0.45),('m', 0.2, 0.5, 0.6, -6),[
  (5921, 'c30e.jpg', 'v', 0.3, 0.66, 0.62, 0, dict(crop=(0.05, 0.14, 0.97, 0.95), thr=70)),
  (50398, 'raspe_067.jpg', 'v', 0.72, 0.76, 0.36, -2, dict(crop=(0, 0, 1, 0.94))),
  (42508, 'i_155.jpg', 'v', 0.7, 0.46, 0.34, 3),
  (56054, 'im-006.jpg', 'v', 0.5, 0.24, 0.42, -3, dict(crop=(0.18, 0, 0.72, 0.66))),
 ]),
 'de-dornroeschen':('rosa',('salvia', 0.3, 0.5, 0.42),('t', 0.15, 0.4, 0.7, -7),[
  (19068, 'illus-003.jpg', 'r', 0.66, 0.5, 0.93, 2, dict(crop=(0.06, 0.17, 0.94, 0.84))),
  (74277, 'fig12.jpg', 'v', 0.2, 0.6, 0.66, -6),
 ]),
 'de-schneiderlein':('azul',('mostaza', 0.34, 0.5, 0.43),('t', 0.86, 0.35, 0.8, 5),[
  (19068, 'illus-134.jpg', 'o', 0.34, 0.5, 0.86, -3),
  (19068, 'illus-206.jpg', 'v', 0.74, 0.66, 0.42, 4),
 ]),
 'de-rattenfaenger':('papel',('mar', 0.62, 0.46, 0.4),('m', 0.78, 0.3, 0.6, 5),[
  (18343, 'img41th.jpg', 'v', 0.58, 0.56, 0.86, 0, dict(color=True)),
  (17034, 'illus-130.jpg', 'v', 0.15, 0.78, 0.3, 0, dict(crop=(0, 0, 0.5, 1), esp=True)),
 ]),
 'de-eulenspiegel':('teja',('papel', 0.36, 0.46, 0.42),('t', 0.84, 0.5, 0.9, 4),[
  (50398, 'raspe_141.jpg', 'v', 0.36, 0.54, 0.92, -2),
  (25357, 'i077.jpg', 'r', 0.78, 0.52, 0.72, 5, dict(crop=(0.05, 0.04, 0.95, 0.9))),
 ]),
 'de-muenchhausen':('azul',None,None,[
  (50398, 'raspe_043.jpg', 'o', 0.2, 0.34, 0.6, 0, dict(crop=(0.02, 0.14, 0.98, 0.8))),
  (50398, 'raspe_034.jpg', 'v', 0.6, 0.53, 0.72, -2, dict(crop=(0, 0, 0.99, 0.97))),
 ]),
 'de-sandmann':('noche',('mostaza', 0.36, 0.36, 0.3),('t', 0.9, 0.5, 0.9, -4),[
  (50398, 'raspe_114.jpg', 'v', 0.35, 0.53, 0.9, 0),
  (49380, 'i_091a.jpg', 'v', 0.76, 0.56, 0.66, 4),
 ]),
 'de-kaltes-herz':('verde',('papel', 0.38, 0.44, 0.42),('b', 0.9, 0.4, 0.8, 5),[
  (50398, 'raspe_077.jpg', 'v', 0.36, 0.52, 0.92, 0),
  (14591, 'Illus-191.jpg', 'v', 0.77, 0.5, 0.5, 6),
 ]),
 'de-undine':('mar',('papel', 0.34, 0.4, 0.34),('b', 0.1, 0.5, 0.7, -5),[
  (19068, 'illus-146.jpg', 'r', 0.38, 0.5, 0.92, -2, dict(crop=(0.06, 0.17, 0.94, 0.83))),
  (42508, 'i_249.jpg', 'v', 0.76, 0.68, 0.4, -8),
 ]),
 'de-schlemihl':('gris',('mostaza', 0.7, 0.36, 0.3),('b', 0.9, 0.6, 0.8, 6),[
  (21943, 'p0s.jpg', 'r', 0.34, 0.5, 0.92, -2, dict(crop=(0.02, 0.02, 0.98, 0.98))),
  (21943, 'p72s.jpg', 'r', 0.76, 0.54, 0.74, 4, dict(crop=(0.03, 0.04, 0.97, 0.96))),
 ]),
 'de-faust':('vino',None,('t', 0.84, 0.4, 0.9, 5),[
  (48800, 'i_b_043-500.jpg', 'r', 0.4, 0.5, 0.82, -2, dict(crop=(0.01, 0.02, 0.99, 0.98))),
  (48800, 'i_b_056-400.jpg', 'v', 0.81, 0.6, 0.62, 3),
 ]),
 'de-schimmelreiter':('mar',('papel', 0.62, 0.34, 0.3),None,[
  (50398, 'raspe_147.jpg', 'r', 0.3, 0.72, 0.5, -3),
  (50398, 'raspe_035.jpg', 'v', 0.62, 0.5, 0.94, 0, dict(thr=34, crop=(0, 0, 0.98, 0.96))),
 ]),
 'en-three-pigs':('salvia',('teja', 0.3, 0.44, 0.38),('t', 0.88, 0.3, 0.7, 6),[
  (18155, 'img001.jpg', 'v', 0.33, 0.46, 0.78, -2, dict(cie=14)),
  (18155, 'img005.jpg', 'v', 0.74, 0.66, 0.6, 2),
 ]),
 'en-goldilocks':('ocre',('verde', 0.3, 0.4, 0.34),('t', 0.1, 0.4, 0.7, -5),[
  (17034, 'illus-021.jpg', 'r', 0.37, 0.52, 0.78, -3, dict(crop=(0.01, 0.02, 0.99, 0.98))),
  (17034, 'illus-1-tb.jpg', 'r', 0.79, 0.5, 0.72, 4, dict(color=True)),
 ]),
 'en-beanstalk':('salvia',('papel', 0.72, 0.4, 0.36),('t', 0.92, 0.5, 0.8, 5),[
  (17034, 'illus-7-tb.jpg', 'r', 0.3, 0.5, 0.92, -2, dict(color=True)),
  (17034, 'illus-137.jpg', 'v', 0.72, 0.6, 0.56, 3),
 ]),
 'en-selfish-giant':('rosa',('verde', 0.38, 0.5, 0.42),('t', 0.9, 0.4, 0.8, 4),[
  (17034, 'illus-091.jpg', 'v', 0.37, 0.54, 0.82, 0),
  (74277, 'fig12.jpg', 'v', 0.81, 0.52, 0.78, 6),
 ]),
 'en-christmas-carol':('vino',None,('t', 0.5, 0.5, 0.9, -3),[
  (46, '05.jpg', 'r', 0.3, 0.5, 0.94, -2, dict(color=True, crop=(0.05, 0.02, 0.96, 0.94))),
  (46, '01.jpg', 'r', 0.73, 0.52, 0.78, 4, dict(color=True, crop=(0.03, 0.02, 0.97, 0.89))),
 ]),
 'en-robin-hood':('verde',('papel', 0.68, 0.42, 0.38),('t', 0.1, 0.5, 0.8, -4),[
  (10148, '004.jpg', 'r', 0.3, 0.5, 0.88, -3, dict(crop=(0.02, 0.01, 0.98, 0.94))),
  (59924, 'ill_068_sml.jpg', 'v', 0.73, 0.52, 0.92, 1),
 ]),
 'en-jekyll':('gris',('vino', 0.68, 0.42, 0.36),('b', 0.88, 0.5, 0.9, 5),[
  (54873, 'im085.jpg', 'r', 0.28, 0.5, 0.92, -3, dict(crop=(0.02, 0.02, 0.98, 0.98))),
  (29021, 'image_108.jpg', 'v', 0.68, 0.52, 0.92, 0),
 ]),
 'en-frankenstein':('noche',None,('b', 0.84, 0.45, 0.9, 6),[
  (42324, 'illus1.jpg', 'r', 0.36, 0.5, 0.95, -2),
  (54873, 'im106.jpg', 'r', 0.76, 0.54, 0.72, 5),
 ]),
 'en-sleepy-hollow':('noche',('mostaza', 0.6, 0.36, 0.32),None,[
  (42824, 'img030.jpg', 'v', 0.17, 0.52, 0.9, -3),
  (59924, 'ill_087_sml.jpg', 'v', 0.62, 0.54, 0.92, 0, dict(quita=[(0.3, -0.1), (0.3, 0.1), (0.53, 0.145), (0.62, 0.13), (0.75, -0.1)])),
 ]),
 'en-telltale':('vino',('papel', 0.34, 0.5, 0.36),('b', 0.84, 0.5, 0.95, -4),[
  (59924, 'ill_139_sml.jpg', 'v', 0.35, 0.52, 0.94, -2),
  (14591, 'Illus-191.jpg', 'v', 0.74, 0.52, 0.62, 5),
 ]),
 'en-hamlet':('azul',('noche', 0.34, 0.46, 0.4),('b', 0.88, 0.4, 0.8, 5),[
  (34845, 'i065.jpg', 'v', 0.33, 0.52, 0.94, 0),
  (38724, 'img054.jpg', 'r', 0.73, 0.54, 0.8, 4, dict(crop=(0.02, 0.02, 0.98, 0.98))),
 ]),
 'en-moby-dick':('mar',('papel', 0.3, 0.3, 0.27),None,[
  (36677, 'frontispiece.jpg', 'v', 0.29, 0.42, 0.66, -3),
  (36677, 'fig02_026.jpg', 'v', 0.65, 0.68, 0.6, 3),
 ]),
 'fr-cendrillon':('rosa',('azul', 0.72, 0.44, 0.36),('m', 0.12, 0.4, 0.6, -6),[
  (29021, 'image_102.jpg', 'r', 0.33, 0.5, 0.93, -2),
  (50398, 'raspe_045.jpg', 'v', 0.75, 0.56, 0.74, 2),
 ]),
 'fr-cigale':('salvia',('mostaza', 0.35, 0.46, 0.4),('m', 0.8, 0.3, 0.6, 5),[
  (74277, 'fig2.jpg', 'v', 0.37, 0.56, 0.74, -2),
  (25357, 'i004.jpg', 'r', 0.79, 0.5, 0.72, 4, dict(crop=(0.02, 0.02, 0.98, 0.72))),
 ]),
 'fr-chat-botte':('mostaza',('azul', 0.7, 0.4, 0.3),('t', 0.9, 0.4, 0.8, 5),[
  (37529, 'p004-illus.jpg', 'r', 0.34, 0.5, 0.84, -3, dict(color=True)),
  (37529, 'p007-illus.jpg', 'r', 0.77, 0.55, 0.64, 4, dict(color=True)),
 ]),
 'fr-belle-bete':('verde',('rosa', 0.74, 0.44, 0.34),('t', 0.92, 0.4, 0.7, 4),[
  (74277, 'fig19.jpg', 'r', 0.33, 0.5, 0.93, -2, dict(color=True)),
  (74277, 'fig4.jpg', 'v', 0.77, 0.54, 0.82, 4),
 ]),
 'fr-vingt-mille':('mar',None,('p', 0.82, 0.42, 0.95, 7),[
  (54873, 'im104.jpg', 'r', 0.33, 0.5, 0.94, -2),
  (36677, 'fig02_032.jpg', 'v', 0.77, 0.68, 0.5, -6),
 ]),
 'fr-mousquetaires':('teja',('papel', 0.5, 0.5, 0.47),('t', 0.1, 0.4, 0.8, -5),[
  (56054, 'im-016.jpg', 'v', 0.52, 0.54, 0.9, 0, dict(crop=(0, 0, 1, 0.95))),
 ]),
 'fr-notre-dame':('gris',('vino', 0.34, 0.4, 0.36),('t', 0.5, 0.3, 0.7, 3),[
  (59924, 'ill_275_sml.jpg', 'v', 0.33, 0.51, 0.95, 0),
  (70891, 'dessin-03.jpg', 'r', 0.75, 0.52, 0.8, 4, dict(crop=(0.02, 0.02, 0.98, 0.98))),
 ]),
 'fr-venus-ille':('verde',('papel', 0.3, 0.44, 0.38),('b', 0.88, 0.5, 0.9, 5),[
  (36677, 'fig02_004.jpg', 'v', 0.3, 0.52, 0.95, -1),
  (19068, 'illus-042.jpg', 'v', 0.69, 0.52, 0.72, 4),
 ]),
 'fr-candide':('ocre',('verde', 0.72, 0.42, 0.34),('t', 0.88, 0.3, 0.8, 5),[
  (59859, 'candide04.jpg', 'r', 0.31, 0.5, 0.93, -2),
  (59859, 'candide33.jpg', 'v', 0.73, 0.58, 0.74, 2, dict(thr=26, cie=7)),
 ]),
 'fr-tristan':('azul',('mostaza', 0.24, 0.3, 0.22),('m', 0.82, 0.3, 0.6, 6),[
  (42824, 'img145.jpg', 'v', 0.44, 0.56, 0.8, -2, dict(crop=(0, 0, 1, 0.97))),
  (59924, 'ill_106_sml.jpg', 'v', 0.84, 0.68, 0.5, 5),
 ]),
 'fr-bovary':('rosa',('gris', 0.3, 0.46, 0.4),('b', 0.88, 0.4, 0.9, 4),[
  (34845, 'i009.jpg', 'v', 0.3, 0.52, 0.94, -1),
  (56054, 'im-116.jpg', 'v', 0.7, 0.58, 0.76, 3),
 ]),
 'fr-cleves':('vino',None,('t', 0.86, 0.5, 0.95, 4),[
  (56054, 'im-123.jpg', 'v', 0.34, 0.51, 0.95, 0, dict(crop=(0, 0, 1, 0.97))),
  (59924, 'ill_071_sml.jpg', 'v', 0.76, 0.53, 0.88, 2),
 ]),
 'es-tio-conejo':('mostaza',('verde', 0.72, 0.5, 0.38),('t', 0.1, 0.4, 0.7, -5),[
  (55676, 'illus26.jpg', 'r', 0.3, 0.5, 0.88, -3, dict(crop=(0.03, 0.03, 0.97, 0.97))),
  (19209, '309tb.png', 'v', 0.71, 0.54, 0.84, 2),
 ]),
 'es-ratita':('rosa',('papel', 0.3, 0.56, 0.36),('t', 0.88, 0.3, 0.7, 5),[
  (17034, 'illus-130.jpg', 'v', 0.3, 0.58, 0.68, 0, dict(crop=(0, 0, 0.6, 1))),
  (42508, 'i_155.jpg', 'v', 0.72, 0.56, 0.56, 2, dict(esp=True)),
 ]),
 'es-dorado':('verde',None,None,[
  (50398, 'raspe_043.jpg', 'o', 0.72, 0.3, 0.56, 0, dict(crop=(0.02, 0.14, 0.98, 0.8))),
  (52612, 'illus-b136b_sml.jpg', 'r', 0.58, 0.74, 0.48, 2),
  (19209, '305tb.png', 'v', 0.17, 0.45, 0.72, -4),
 ]),
 'es-pano':('teja',('mostaza', 0.36, 0.4, 0.36),('t', 0.1, 0.4, 0.8, -4),[
  (59924, 'ill_178_sml.jpg', 'v', 0.34, 0.51, 0.95, 0),
  (59924, 'ill_039_sml.jpg', 'r', 0.75, 0.4, 0.62, 4),
  (19068, 'illus-206.jpg', 'v', 0.74, 0.83, 0.26, -3),
 ]),
 'es-quijote':('ocre',('papel', 0.66, 0.4, 0.36),None,[
  (5921, 'p003.jpg', 'r', 0.3, 0.5, 0.94, -2),
  (5921, 'c25e.jpg', 'v', 0.72, 0.42, 0.56, 3, dict(thr=70, crop=(0.08, 0, 0.98, 0.9))),
  (5921, 'c37e.jpg', 'v', 0.84, 0.76, 0.44, 5, dict(thr=70)),
 ]),
 'es-popol-vuh':('teja',None,None,[
  (53080, 'p166.jpg', 'r', 0.5, 0.35, 0.56, -2, dict(color=True)),
  (19209, '309tb.png', 'v', 0.24, 0.7, 0.52, -3, dict(esp=True)),
  (19209, '221tb.png', 'v', 0.74, 0.71, 0.5, 3),
 ]),
 'es-animas':('noche',('papel', 0.72, 0.36, 0.28),('b', 0.9, 0.6, 0.8, 5),[
  (38724, 'img036.jpg', 'r', 0.32, 0.5, 0.94, -2, dict(crop=(0.02, 0.02, 0.98, 0.98))),
  (59924, 'ill_157_sml.jpg', 'v', 0.74, 0.42, 0.56, 4, dict(crop=(0.34, 0, 0.68, 1))),
 ]),
 'es-cid':('mostaza',('papel', 0.5, 0.44, 0.42),('t', 0.12, 0.4, 0.8, -4),[
  (59924, 'ill_062_sml.jpg', 'v', 0.54, 0.53, 0.94, 0),
 ]),
 'es-maria':('salvia',None,('b', 0.88, 0.5, 0.9, 4),[
  (19209, '004.png', 'r', 0.37, 0.46, 0.72, -2),
  (49380, 'i_007.jpg', 'v', 0.76, 0.54, 0.94, 1),
 ]),
 'es-vida-sueno':('gris',('noche', 0.7, 0.44, 0.38),('b', 0.1, 0.5, 0.8, -4),[
  (59924, 'ill_283_sml.jpg', 'v', 0.34, 0.48, 0.86, -2),
  (34845, 'i054b.jpg', 'v', 0.74, 0.55, 0.82, 2),
 ]),
 'es-celestina':('ocre',('vino', 0.72, 0.42, 0.34),('t', 0.88, 0.5, 0.9, 4),[
  (48800, 'i_b_037a-450.jpg', 'r', 0.38, 0.5, 0.84, -3),
  (59924, 'ill_106_sml.jpg', 'v', 0.82, 0.6, 0.54, 6),
 ]),
 'es-martin-fierro':('papel',('teja', 0.34, 0.34, 0.27),None,[
  (69091, '002.jpg', 'v', 0.5, 0.53, 0.84, 0, dict(thr=60)),
 ]),
 'de-alice':('salvia',('teja', 0.3, 0.44, 0.36),('t', 0.9, 0.35, 0.8, 5),[
  ('A', 2, 'v', 0.28, 0.52, 0.92, -2),
  ('A', 23, 'v', 0.7, 0.54, 0.9, 3),
 ]),
}
NIVELES={
 'A1':('salvia',('mostaza', 0.5, 0.26, 0.14),None,[
  (56054, 'im-006.jpg', 'v', 0.5, 0.27, 0.27, 0),
  (74277, 'fig24.jpg', 'v', 0.48, 0.7, 0.4, 0),
 ]),
 'A2':('rosa',('papel', 0.5, 0.42, 0.2),('m', 0.5, 0.2, 0.26, -5),[
  (42824, 'img082.jpg', 'v', 0.5, 0.58, 0.74, 0),
 ]),
 'B1':('ocre',('azul', 0.5, 0.38, 0.2),('p', 0.5, 0.28, 0.5, 4),[
  (42824, 'img041.jpg', 'v', 0.5, 0.6, 0.68, 0),
 ]),
 'B2':('azul',('papel', 0.5, 0.28, 0.16),None,[
  (59924, 'ill_283_sml.jpg', 'v', 0.5, 0.3, 0.34, -2),
  (42824, 'img115.jpg', 'v', 0.5, 0.72, 0.37, 0, dict(crop=(0, 0, 1, 0.975))),
 ]),
 'C1':('teja',None,('t', 0.5, 0.24, 0.44, -3),[
  (59924, 'ill_133_sml.jpg', 'v', 0.5, 0.3, 0.4, 3),
  (59924, 'ill_302_sml.jpg', 'r', 0.5, 0.72, 0.38, -2, dict(crop=(0.02, 0.02, 0.98, 0.98))),
 ]),
 'C2':('noche',None,None,[
  (50398, 'raspe_043.jpg', 'o', 0.5, 0.27, 0.38, 0, dict(crop=(0.02, 0.14, 0.98, 0.8))),
  (59924, 'ill_212_sml.jpg', 'v', 0.49, 0.73, 0.36, 0),
 ]),
}

def uno(a):
    id,sp,W,H=a; f=SALIDA/f'{id}.webp'; compone(id,sp,W,H).save(f,quality=72,method=6); return f.stat().st_size
if __name__=='__main__':
    q=sys.argv[1:]; SALIDA.mkdir(parents=True,exist_ok=True)
    A=[(i,s,750,500) for i,s in CUENTOS.items()]+[('n'+i,s,360,780) for i,s in NIVELES.items()]
    A=[a for a in A if not q or a[0] in q or a[0][1:] in q]
    for a in A:
        for it in a[1][3]: abre(it[0],it[1])
    for k in TX.values(): abre(*k)
    with ProcessPoolExecutor() as ex: print(len(A),'imágenes,',sum(ex.map(uno,A))//1024,'KB')
