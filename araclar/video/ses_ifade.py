# Anlatımı ifade ifade sentezler: ifade sınırları kesin, kelime zamanları ifade içinde harf sayısına göre.
# Kullanım: python3 ses_ifade.py <reels-kök> <proje-id>  (metin: src/data/projeler/<id>/metin.json)
# Çıktı: public/ses/<id>/<sahne>.wav + src/data/projeler/<id>/anlatim.json (süre, kelimeler [Caption], ağız zarfı)
import json
import os
import re
import sys
import wave

import numpy as np
from piper import PiperVoice

from seslendirme import SES

BURADA = os.path.dirname(os.path.abspath(__file__))
FPS = 30
ARA = 0.10  # ifadeler arası ek sessizlik (sn)


def ifadeler(metin):
    out, parca = [], []
    for k in metin.split():
        parca.append(k)
        if (re.search(r"[.!?:,]$", k) and len(parca) >= 2) or len(parca) >= 5:
            out.append(parca)
            parca = []
    if parca:
        out.append(parca)
    return out


def kirp(x, esik=0.01):
    """Baştaki/sondaki sessizliği at (kelime zamanlarını hizalamak için)."""
    idx = np.where(np.abs(x) > esik)[0]
    if len(idx) == 0:
        return x
    return x[max(0, idx[0] - 200) : idx[-1] + 400]


def main(hedef, pid):
    pdir = os.path.join(hedef, "src", "data", "projeler", pid)
    METIN = json.load(open(os.path.join(pdir, "metin.json")))
    voice = PiperVoice.load(os.path.join(BURADA, "ses", f"tr_TR-{SES}-medium.onnx"))
    sr = voice.config.sample_rate
    os.makedirs(os.path.join(hedef, "public", "ses", pid), exist_ok=True)
    sonuc = {}
    for ad, metin in METIN.items():
        parcalar, kelimeler = [], []
        t = 0.0
        for g in ifadeler(metin):
            ses = []
            for chunk in voice.synthesize(" ".join(g)):
                ses.append(chunk.audio_float_array)
            x = kirp(np.concatenate(ses))
            sure = len(x) / sr
            agirlik = [len(re.sub(r"[^\wçğıöşüÇĞİÖŞÜ]", "", k)) + 1 for k in g]
            top = sum(agirlik)
            tk = t
            for k, a in zip(g, agirlik):
                d = sure * a / top
                kelimeler.append(
                    {"text": " " + k, "startMs": round(tk * 1000), "endMs": round((tk + d) * 1000), "timestampMs": None, "confidence": None}
                )
                tk += d
            sonda = re.search(r"[.!?]$", g[-1])
            bosluk = ARA + (0.25 if sonda else 0.08 if re.search(r"[,:]$", g[-1]) else 0)
            parcalar += [x, np.zeros(int(bosluk * sr), dtype=np.float32)]
            t += sure + bosluk
        x = np.concatenate(parcalar)
        x = x / max(1e-6, np.abs(x).max()) * 0.9
        with wave.open(os.path.join(hedef, "public", "ses", pid, f"{ad}.wav"), "wb") as w:
            w.setnchannels(1)
            w.setsampwidth(2)
            w.setframerate(sr)
            w.writeframes((x * 32767).astype(np.int16).tobytes())
        adim = sr // FPS
        rms = np.array([np.sqrt(np.mean(x[i : i + adim] ** 2)) for i in range(0, len(x), adim)])
        ref = np.percentile(rms[rms > 0.01], 90) if (rms > 0.01).any() else 1
        z, v = [], 0.0
        for r in np.clip(rms / ref, 0, 1):
            v = r if r > v else v * 0.6 + r * 0.4
            z.append(round(float(v), 2))
        sonuc[ad] = {"sure": round(len(x) / sr, 3), "kelimeler": kelimeler, "zarf": z}
        print(ad, round(len(x) / sr, 2), len(kelimeler))
    json.dump(sonuc, open(os.path.join(pdir, "anlatim.json"), "w"), ensure_ascii=False)


if __name__ == "__main__":
    main(sys.argv[1], sys.argv[2])
