#!/usr/bin/env python3
"""Graba el banco de palabras: un MP3 por lengua (biblioteca/audio/voces-xx.mp3) con el léxico de
las actividades, los sucesos de los cuentos (dictado) y los lemas de los glosarios, más el índice
data/cuentos/sonidos.js {texto normalizado: [inicio, fin]}.

    python tools/narrar_banco.py --modelos RUTA [--lengua de]
"""
import argparse, json, re, subprocess
from pathlib import Path
import numpy as np
from narrar import motores, limpia, ROOT, OUT

IDX = ROOT / "data" / "cuentos" / "sonidos.js"
NODE = """
const vm=require('vm'),fs=require('fs'),T=require('./js/texto.js');let s=fs.readFileSync('data/banco.js','utf8');
for(const l of['de','en','fr','es'])s+=fs.readFileSync('data/cuentos/'+l+'.js','utf8');s+=fs.readFileSync('data/sintaxis.js','utf8');
vm.runInThisContext(s+';globalThis.C=CUENTOS;globalThis.B=BANCO;globalThis.S=SATZ');const o={};
['es','de','en','fr'].forEach((l,k)=>{const m=new Map(),a=t=>{t=t.replace(/ \\((f|Pl)\\.\\)$/,'');const n=T.norm(t);if(n&&!m.has(n))m.set(n,t);};
 for(const n in B.lex)B.lex[n].split('\\n').forEach(r=>a(r.split('|')[k]));for(const c of C[l]){c.s.forEach(x=>{a(x);});T.glosas(c.x).forEach(g=>a(g.l));}
 if(l==='de')for(const n in S)S[n].forEach(x=>{if(x.r.split(' ').length<12&&!/[?!:;«„“»–]/.test(x.r))a(x.r)});o[l]=[...m];});console.log(JSON.stringify(o));"""
VOZ = {"de": ("de", 0), "en": ("en", 21), "fr": ("fr", 30), "es": ("es-419", 29)}

def main():
    ap = argparse.ArgumentParser(); ap.add_argument("--modelos", required=True); ap.add_argument("--lengua"); a = ap.parse_args()
    todo = json.loads(subprocess.run(["node", "-e", NODE], cwd=ROOT, capture_output=True, text=True, check=True).stdout)
    S = {}
    if IDX.exists():
        S = json.loads(re.search(r"SONIDOS=(\{.*\});", IDX.read_text(encoding="utf-8"), re.S).group(1))
    eng = motores(Path(a.modelos))
    for l, items in todo.items():
        if a.lengua and l != a.lengua: continue
        k, sid = VOZ[l]; e = eng(k); sr = e.sample_rate; buf, n, idx = [np.zeros(int(sr * .3), np.float32)], int(sr * .3), {}
        for clave, txt in items:
            x = limpia(re.sub(r"[()]", " ", txt), l)
            w = np.array(e.generate(x, sid=sid, speed=.82).samples, dtype=np.float32)
            v = np.where(np.abs(w) > .012)[0]                       # recorta el silencio de los extremos
            if len(v): w = w[max(0, v[0] - int(sr * .04)): v[-1] + int(sr * .12)]
            w = w / max(1e-6, float(np.abs(w).max())) * .85
            idx[clave] = [round(n / sr, 2), round((n + len(w)) / sr + .04, 2)]
            p = np.zeros(int(sr * .35), np.float32); buf += [w, p]; n += len(w) + len(p)
        OUT.mkdir(parents=True, exist_ok=True)
        subprocess.run(["ffmpeg", "-y", "-loglevel", "error", "-f", "f32le", "-ar", str(sr), "-ac", "1", "-i", "-", "-codec:a", "libmp3lame", "-b:a", "32k", "-ar", "22050", str(OUT / f"voces-{l}.mp3")], input=np.concatenate(buf).tobytes(), check=True)
        S[l] = idx
        IDX.write_text("/* Generado por tools/narrar_banco.py: posición de cada palabra o frase en biblioteca/audio/voces-xx.mp3 */\nconst SONIDOS=" + json.dumps(S, ensure_ascii=False, separators=(",", ":")) + ";\n", encoding="utf-8")
        print(l, len(items), "%.0f s" % (n / sr), flush=True)

if __name__ == "__main__":
    main()
