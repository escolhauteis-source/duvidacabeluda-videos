"""Uso: python3 render.py tema.json narracao.mp3 saida.mp4 [t1,t2,...]  (com tempos = só gera prévias JPG)
tema.json: {"key":"polvo","title":"O polvo tem <span>3 corações?</span>",
 "palette":["#071a2e","#0d2d4a",["#7c4dff","#00bcd4","#ff4d8d"]],
 "sentences":["frase 1", "..."], "keys":"palavras destacadas na legenda"}
cenas: arquivo cenas_<key>.js ao lado, definindo SCENES.<key> = [ {build(){...}, update(lt,r,cue){...}}, ... ] (1 cena por frase)"""
import sys, json, subprocess, os, shutil, re
import numpy as np
from playwright.sync_api import sync_playwright
HERE = os.path.dirname(os.path.abspath(__file__)); FPS = 30

def norm(w): return re.sub(r"[^\wÀ-ÿ]", "", w.lower())
def intervals(audio):
    raw = subprocess.check_output(["ffmpeg", "-v", "error", "-i", audio, "-ac", "1", "-ar", "16000", "-f", "s16le", "-"])
    y = np.frombuffer(raw, np.int16).astype(np.float32) / 32768; hop = 256; n = len(y) // hop
    db = 20 * np.log10(np.sqrt((y[:n * hop].reshape(n, hop) ** 2).mean(1) + 1e-12)); on = db > db.max() - 32
    iv, st = [], None
    for i, v in enumerate(on):
        if v and st is None: st = i
        if not v and st is not None: iv.append([st * hop / 16000, i * hop / 16000]); st = None
    if st is not None: iv.append([st * hop / 16000, n * hop / 16000])
    m = []
    for a, b in iv:
        if m and a - m[-1][1] < 0.12: m[-1][1] = b
        else: m.append([a, b])
    return [(a, b) for a, b in m if b - a > 0.05]
def mapper(iv, s, e):
    seg = [(max(a, s), min(b, e)) for a, b in iv if b > s and a < e]; tot = sum(b - a for a, b in seg) or (e - s)
    def at(f):
        t = f * tot
        for a, b in seg:
            if t <= b - a: return a + t
            t -= b - a
        return e
    return at
def timing(sents, keystr, audio):
    iv = intervals(audio); lens = [len(s) for s in sents]; at = mapper(iv, iv[0][0], iv[-1][1])
    gaps = [(iv[i][1], iv[i + 1][0]) for i in range(len(iv) - 1)]; bounds = []; acc = 0; tot = sum(lens); used = -1
    # 1º: se as n-1 maiores pausas batem com o esperado, usa elas (pausas de fim de frase são as maiores)
    exp = []; ac = 0
    for L in lens[:-1]: ac += L; exp.append(at(ac / tot))
    top = sorted(sorted(range(len(gaps)), key=lambda g: gaps[g][1] - gaps[g][0], reverse=True)[:len(sents) - 1])
    if len(top) == len(sents) - 1 and all(abs((gaps[g][0] + gaps[g][1]) / 2 - e) < 2.5 for g, e in zip(top, exp)):
        bounds = [gaps[g] for g in top]
    else:
        for i in range(len(sents) - 1):
            acc += lens[i]; T = at(acc / tot); best = None
            for gi, (ga, gb) in enumerate(gaps):
                if gi <= used: continue
                d = abs((ga + gb) / 2 - T)
                if best is None or d < best[0]: best = (d, gi)
            if best and best[0] < 1.2: used = best[1]; bounds.append(gaps[best[1]])
            else: bounds.append((T, T))
    starts = [iv[0][0]] + [b for _, b in bounds]; ends = [a for a, _ in bounds] + [iv[-1][1]]
    keys = set(norm(k) for k in keystr.split()); out = []
    for s, e, txt in zip(starts, ends, sents):
        words = txt.split(); m = mapper(iv, s, e); wl = [len(norm(w)) + 1 for w in words]; T = sum(wl); a = 0; ws = []
        for w, L in zip(words, wl):
            ws.append(dict(w=w, n=norm(w), s=round(m(a / T), 3), e=round(m((a + L) / T), 3), k=norm(w) in keys)); a += L
        out.append(dict(s=round(s, 3), e=round(e, 3), text=txt, words=ws))
    return out

def main(cfg_path, audio, out, frames=None):
    cfg = json.load(open(cfg_path)); key = cfg["key"]
    dur = float(subprocess.check_output(["ffprobe", "-v", "error", "-show_entries", "format=duration", "-of", "csv=p=0", audio]).decode())
    a, b, bl = cfg["palette"]
    data = dict(key=key, dur=dur, sentences=timing(cfg["sentences"], cfg.get("keys", ""), audio),
                theme=dict(title=cfg["title"], base=f"linear-gradient(170deg,{a} 0%,{b} 55%,{a} 100%)", blobs=[f"radial-gradient(circle,{c} 0%,transparent 70%)" for c in bl]))
    scenes = "const SCENES = {};\n" + open(os.path.join(os.path.dirname(os.path.abspath(cfg_path)), f"cenas_{key}.js")).read()
    html = open(f"{HERE}/page.html").read().replace("/*ENGINE*/", open(f"{HERE}/engine.js").read()).replace("/*SCENES*/", scenes).replace("/*DATA*/", json.dumps(data, ensure_ascii=False))
    pth = f"{HERE}/_{key}.html"; open(pth, "w").write(html)
    with sync_playwright() as p:
        br = p.chromium.launch(executable_path=shutil.which("google-chrome") or None)
        pg = br.new_page(viewport={"width": 1080, "height": 1920}); errs = []
        pg.on("pageerror", lambda e: errs.append(str(e))); pg.on("console", lambda m: m.type == "error" and errs.append(m.text))
        pg.goto("file://" + pth); pg.evaluate("window.ready")
        if frames is not None:
            for t in frames: pg.evaluate(f"renderAt({t})"); pg.screenshot(path=f"prev_{key}_{t}.jpg", type="jpeg", quality=80)
            print("errs", errs, "sentence starts", [s["s"] for s in data["sentences"]]); br.close(); return
        tmp = out[:-4] + ".tmp.mp4"
        ff = subprocess.Popen(["ffmpeg", "-y", "-loglevel", "error", "-f", "image2pipe", "-framerate", str(FPS), "-c:v", "mjpeg", "-i", "-", "-i", audio,
                               "-map", "0:v", "-map", "1:a", "-c:v", "libx264", "-preset", "veryfast", "-crf", "19", "-pix_fmt", "yuv420p",
                               "-c:a", "aac", "-b:a", "192k", "-shortest", "-movflags", "+faststart", tmp], stdin=subprocess.PIPE)
        for i in range(int(dur * FPS + 0.999)):
            pg.evaluate(f"renderAt({i / FPS})"); ff.stdin.write(pg.screenshot(type="jpeg", quality=92))
        ff.stdin.close(); rc = ff.wait(); br.close(); print("errs", errs[:5])
        if rc == 0: shutil.move(tmp, out)
        print(key, "rc", rc)

if __name__ == "__main__":
    fr = [float(x) for x in sys.argv[4].split(",")] if len(sys.argv) > 4 else None
    main(sys.argv[1], sys.argv[2], sys.argv[3], fr)
