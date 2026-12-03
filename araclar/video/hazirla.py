# Altın 40 projesini otomatik video için hazırlar: anlatim_uret (metin + veri) ve veri.json'a çizgi analizi ekler.
# Kullanım: python3 hazirla.py <altin40.json> <id> <reels-kök>
#   her çizgiye k=[x,y,w,h], a=ana eksen açısı (derece); her adıma g={alet:[i..], ok:[i..], ana:i, tut:[x,y]}
import json
import math
import os
import subprocess
import sys

sys.path.insert(0, os.path.dirname(os.path.abspath(__file__)))
from cizim import Cizgi  # noqa: E402

ZEMIN = "M8 134 Q120 130 232 135"


def analiz(c):
    z = Cizgi(c)
    pts = [p for parca, _ in z.parcalar for p in parca]
    if not pts:
        return [0, 0, 0, 0], 0, []
    xs, ys = [p[0] for p in pts], [p[1] for p in pts]
    k = [min(xs), min(ys), max(xs) - min(xs), max(ys) - min(ys)]
    mx, my = sum(xs) / len(xs), sum(ys) / len(ys)
    sxx = sum((x - mx) ** 2 for x in xs)
    syy = sum((y - my) ** 2 for y in ys)
    sxy = sum((x - mx) * (y - my) for x, y in zip(xs, ys))
    a = math.degrees(0.5 * math.atan2(2 * sxy, sxx - syy))
    return [round(v, 1) for v in k], round(a, 1), pts


def _kesisir(k, u, pay=3):
    return not (k[0] > u[0] + u[2] + pay or k[0] + k[2] < u[0] - pay or k[1] > u[1] + u[3] + pay or k[1] + k[3] < u[1] - pay)


def _birlesim(ks):
    x0 = min(k[0] for k in ks); y0 = min(k[1] for k in ks)
    x1 = max(k[0] + k[2] for k in ks); y1 = max(k[1] + k[3] for k in ks)
    return [x0, y0, x1 - x0, y1 - y0]


def adim_grubu(cz):
    n = len(cz)
    alan = [c["k"][2] * c["k"][3] for c in cz]
    enb = max(alan) if alan else 1
    tum = _birlesim([c["k"] for c in cz if c["d"] != ZEMIN] or [[0, 0, 1, 1]])
    aday = []
    i = n - 1
    while i >= 0 and cz[i]["d"] != ZEMIN and not cz[i].get("kesik") and (cz[i].get("dolgu") or alan[i] < 0.15 * enb):
        aday.append(i)
        i -= 1
    cekirdek = [x for x in aday if cz[x].get("dolgu")]
    alet, oklar = [], []
    if cekirdek:
        u = _birlesim([cz[x]["k"] for x in cekirdek])
        alet = sorted(x for x in aday if x in cekirdek or _kesisir(cz[x]["k"], u))
        oklar = sorted(x for x in aday if x not in alet)
        geri = [x for x in range(n) if x not in alet and cz[x]["d"] != ZEMIN and x not in oklar]
        ua = u[2] * u[3]
        if not geri or ua > 0.55 * tum[2] * tum[3] or len(alet) > max(5, 0.6 * n):
            alet, oklar = [], sorted(aday) if not geri else []
            if not geri:
                oklar = []
    else:
        oklar = sorted(aday)
    kalan = [x for x in range(n) if x not in alet and x not in oklar and cz[x]["d"] != ZEMIN]
    ana = max(kalan, key=lambda x: alan[x]) if kalan else 0
    if not alet:
        # sonda değil ama çizimde duran küçük dolgulu alet (fırça, zımpara takozu...)
        ak = cz[ana]["k"]
        aday2 = [x for x in kalan if x != ana and cz[x].get("dolgu") and not cz[x].get("kesik") and alan[x] < 0.2 * alan[ana]
                 and (cz[x]["k"][0] + cz[x]["k"][2] / 2 > ak[0] + ak[2] * 0.5 or cz[x]["k"][1] + cz[x]["k"][3] < ak[1] + 4)]
        if aday2:
            s0 = max(aday2, key=lambda x: (cz[x]["k"][0] + cz[x]["k"][2] / 2) - (cz[x]["k"][1] + cz[x]["k"][3] / 2))
            u = cz[s0]["k"]
            alet = sorted([s0] + [x for x in kalan if x not in (s0, ana) and not cz[x].get("dolgu") and not cz[x].get("kesik") and alan[x] < 0.1 * alan[ana] and _kesisir(cz[x]["k"], u, 1.5)])
    tut = None
    if alet:
        pts = [p for x in alet for p in cz[x]["_p"]]
        p = max(pts, key=lambda p: p[0] - p[1])
        tut = [round(p[0], 1), round(p[1], 1)]
    return {"alet": alet, "ok": oklar, "ana": ana, "tut": tut}


def isle(veri):
    for s in veri["adim"] or []:
        for c in s["cizgiler"]:
            c["k"], c["a"], c["_p"] = analiz(c)
        s["g"] = adim_grubu(s["cizgiler"])
        for c in s["cizgiler"]:
            del c["_p"]
    if veri.get("kapak"):
        for c in veri["kapak"]["cizgiler"]:
            c["k"], c["a"], _ = analiz(c)
    return veri


if __name__ == "__main__":
    kaynak, pid, kok = sys.argv[1], sys.argv[2], sys.argv[3]
    ek = [a for a in sys.argv[4:] if a.startswith("--")]
    subprocess.run([sys.executable, os.path.join(os.path.dirname(os.path.abspath(__file__)), "anlatim_uret.py"), kaynak, pid, kok, *ek], check=True, stdout=subprocess.DEVNULL)
    yol = os.path.join(kok, "src", "data", "projeler", pid, "veri.json")
    v = isle(json.load(open(yol)))
    json.dump(v, open(yol, "w"), ensure_ascii=False)
    for i, s in enumerate(v["adim"]):
        print(i, s["g"])
