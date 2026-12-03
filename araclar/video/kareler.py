# Adım sahnelerinin orta karelerini yazdırır: python3 kareler.py <id> [ofset_sn=3.5]
import json, sys
kok = "/home/claude/reels-test/protyp-reels/src/data/projeler/"
pid = sys.argv[1]; of = float(sys.argv[2]) if len(sys.argv) > 2 else 3.5
an = json.load(open(kok + pid + "/anlatim.json"))
v = json.load(open(kok + pid + "/veri.json"))
n = len(v["proje"]["adimlar"])
ads = [("01-giris", 5), ("02-malzeme", 5), ("03-guvenlik", 6.5)] + [(f"{4+k:02d}-adim{k+1}", 7) for k in range(n)]
if "90-ipucu" in an: ads.append(("90-ipucu", 4))
ads.append(("99-kapanis", 4.5))
t = 0; out = []; top = 0
for ad, tb in ads:
    d = round(max(tb, 0.35 + an.get(ad, {}).get("sure", 0) + 0.9) * 30)
    if "adim" in ad: out.append(t + round(of * 30))
    t += d - 9
print(",".join(map(str, out)), "toplam", (t + 9) / 30)
