#!/usr/bin/env python3
"""Genera la narración de la biblioteca con voces neuronales libres (sin servicios de pago).

    python tools/narrar.py --modelos RUTA            # todos los cuentos que falten
    python tools/narrar.py --modelos RUTA --id de-faust --forzar

Voces: alemán   Piper «thorsten-high» (datos CC0)
       inglés, francés, español   Kokoro-82M v1.0 (Apache 2.0)
       los cuentos con v:'es-419' usan pronunciación americana (seseo)
Requisitos: pip install "sherpa-onnx==1.12.26" numpy · Node · ffmpeg
Modelos: https://github.com/k2-fsa/sherpa-onnx/releases/tag/tts-models
Salida: biblioteca/audio/<id>.mp3 y data/cuentos/tiempos.js (segundo en que empieza cada frase;
        la frase 0 es el título), que el lector usa para resaltar la frase que suena.
"""
import argparse, glob, json, re, subprocess, sys
from pathlib import Path
import numpy as np
import sherpa_onnx as so

ROOT = Path(__file__).resolve().parent.parent
OUT = ROOT / "biblioteca" / "audio"
TIEMPOS = ROOT / "data" / "cuentos" / "tiempos.js"
VEL = {"A1": .70, "A2": .75, "B1": .82, "B2": .88, "C1": .93, "C2": .95}  # más lento cuanto más bajo el nivel
NODE = """
const vm=require('vm'),fs=require('fs'),T=require('./js/texto.js');let s='';
for(const l of['de','en','fr','es'])s+=fs.readFileSync('data/cuentos/'+l+'.js','utf8');
vm.runInThisContext(s+';globalThis.C=CUENTOS');const o=[];
for(const l in C)for(const t of C[l])o.push({id:t.id,l,v:t.v||'',n:t.n,t:t.t,p:T.parrafos(t.x).map(p=>T.frases(T.plano(p)))});
console.log(JSON.stringify(o));"""

def limpia(s, l):
    s = re.sub(r"[«»„“”\"]", " ", s).replace("’", "'").replace("‘", " ")
    s = re.sub(r"^\s*[–—-]\s*", "", s)
    s = re.sub(r"\s*[–—]\s*", ", ", s)
    if l == "fr":
        s = re.sub(r"\bM\.\s", "Monsieur ", s).replace("Mlle ", "Mademoiselle ").replace("Mme ", "Madame ")
    if l == "en":
        s = re.sub(r"\bMr\b", "Mister", s); s = re.sub(r"\bDr\b", "Doctor", s)
    s = re.sub(r"\s+([,.;:!?])", r"\1", s)
    s = re.sub(r",\s*([,.;:!?])", r"\1", s)
    return re.sub(r"\s+", " ", s).strip()

def motores(mod: Path):
    cache = {}
    def get(k):
        if k in cache: return cache[k]
        if k == "de":
            d = mod / "vits-piper-de_DE-thorsten-high"
            m = so.OfflineTtsModelConfig(vits=so.OfflineTtsVitsModelConfig(model=glob.glob(str(d / "*.onnx"))[0], tokens=str(d / "tokens.txt"), data_dir=str(d / "espeak-ng-data")), num_threads=2)
        else:
            d = mod / "kokoro-multi-lang-v1_0"
            m = so.OfflineTtsModelConfig(kokoro=so.OfflineTtsKokoroModelConfig(model=str(d / "model.onnx"), voices=str(d / "voices.bin"), tokens=str(d / "tokens.txt"), data_dir=str(d / "espeak-ng-data"), dict_dir=str(d / "dict"), lexicon=str(d / "lexicon-gb-en.txt") if k == "en" else "", lang="" if k == "en" else k), num_threads=2)
        cache[k] = so.OfflineTts(so.OfflineTtsConfig(model=m)); return cache[k]
    return get
# voces de Kokoro: 21 bf_emma · 26 bm_george · 28 ef_dora · 29 em_alex · 30 ff_siwis
SID = {"en": [21, 26], "fr": [30], "es": [28, 29], "es-419": [29, 28], "de": [0]}

def main():
    ap = argparse.ArgumentParser()
    ap.add_argument("--modelos", required=True); ap.add_argument("--id"); ap.add_argument("--forzar", action="store_true")
    a = ap.parse_args()
    tales = json.loads(subprocess.run(["node", "-e", NODE], cwd=ROOT, capture_output=True, text=True, check=True).stdout)
    OUT.mkdir(parents=True, exist_ok=True)
    T = {}
    if TIEMPOS.exists():
        T = json.loads(re.search(r"NARRA=(\{.*\});", TIEMPOS.read_text(encoding="utf-8"), re.S).group(1))
    eng = motores(Path(a.modelos))
    for i, t in enumerate(tales):
        if a.id and t["id"] != a.id: continue
        mp3 = OUT / (t["id"] + ".mp3")
        if mp3.exists() and t["id"] in T and not a.forzar: continue
        k = t["v"] or t["l"]; e = eng(k); sid = SID[k][i % len(SID[k])]; sr = e.sample_rate
        buf, ini, n = [], [], 0
        def di(s, pausa):
            nonlocal n
            ini.append(round(n / sr, 2))
            x = limpia(s, t["l"])
            w = np.array(e.generate(x, sid=sid, speed=VEL[t["n"]]).samples, dtype=np.float32) if re.search(r"\w", x) else np.zeros(1, np.float32)
            s0 = np.zeros(int(sr * pausa), np.float32)
            buf.extend([w, s0]); n += len(w) + len(s0)
        di(t["t"], 1.0)
        for p in t["p"]:
            for j, f in enumerate(p): di(f, .85 if j == len(p) - 1 else .32)
        pcm = np.concatenate(buf); pcm = pcm / max(1e-6, float(np.abs(pcm).max())) * .89
        subprocess.run(["ffmpeg", "-y", "-loglevel", "error", "-f", "f32le", "-ar", str(sr), "-ac", "1", "-i", "-", "-codec:a", "libmp3lame", "-b:a", "32k", "-ar", "22050", "-metadata", "title=" + t["t"], str(mp3)], input=pcm.tobytes(), check=True)
        T[t["id"]] = ini + [round(n / sr, 2)]
        cab = "/* Generado por tools/narrar.py: segundo en que empieza cada frase (0 = título) y duración total. */\n"
        TIEMPOS.write_text(cab + "const NARRA=" + json.dumps(T, separators=(",", ":")) + ";\n", encoding="utf-8")
        print(t["id"], "%.0f s" % (n / sr), flush=True)

if __name__ == "__main__":
    main()
