# uso: python3 dummy.py tema.json saida.wav  -> áudio provisório (tom) com a duração estimada de cada frase
import json, sys, wave, numpy as np
c = json.load(open(sys.argv[1])); sr = 22050; segs = [np.zeros(int(.2 * sr))]
for s in c['sentences']:
    t = np.arange(int(len(s) / 17 * sr)) / sr; segs += [0.3 * np.sin(2 * np.pi * 220 * t), np.zeros(int(.45 * sr))]
a = (np.concatenate(segs) * 32767).astype(np.int16)
w = wave.open(sys.argv[2], 'wb'); w.setnchannels(1); w.setsampwidth(2); w.setframerate(sr); w.writeframes(a.tobytes()); w.close()
