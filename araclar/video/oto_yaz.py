# Otomatik proje yapılandırması: metin.json + projeler/oto/<id>.ts yazar, oto/hepsi.ts listesini yeniler.
# Kullanım: python3 oto_yaz.py <reels-kök> <ayar.json>   (ayar: {id, metin{}, baslik[3], guvenlik[[k,a]x3], renkler[], dis[], hareket{}})
import json, os, sys
kok, ayar = sys.argv[1], json.load(open(sys.argv[2]))
for a in ayar:
    pid = a["id"]
    d = os.path.join(kok, "src/data/projeler", pid)
    json.dump(a["metin"], open(os.path.join(d, "metin.json"), "w"), ensure_ascii=False, indent=1)
    if not os.path.exists(os.path.join(d, "anlatici.json")):
        json.dump({"video": False}, open(os.path.join(d, "anlatici.json"), "w"))
    deg = "".join(w.capitalize() if i else w for i, w in enumerate(pid.split("-")))
    ts = f'''// Otomatik üretildi (oto_yaz.py): {pid}
import veri from "../../data/projeler/{pid}/veri.json";
import anlatim from "../../data/projeler/{pid}/anlatim.json";
import anlatici from "../../data/projeler/{pid}/anlatici.json";
import {{ otoProje }} from "../otomatik";

export const {deg} = otoProje({{
  id: "{pid}",
  baslik: {json.dumps(dict(zip(["once", "vurgu", "sonra"], a["baslik"])), ensure_ascii=False)},
  guvenlikKisa: {json.dumps(a["guvenlik"], ensure_ascii=False)},
  renkler: {json.dumps(a["renkler"])},
  dis: {json.dumps(a.get("dis", []))},
  hareket: {json.dumps(a.get("hareket", {}))},
  veri,
  anlatim,
  anlatici,
}});
'''
    open(os.path.join(kok, "src/projeler/oto", pid + ".ts"), "w").write(ts)
od = os.path.join(kok, "src/projeler/oto")
ids = sorted(f[:-3] for f in os.listdir(od) if f.endswith(".ts") and f != "hepsi.ts")
cam = lambda p: "".join(w.capitalize() if i else w for i, w in enumerate(p.split("-")))
s = "// Otomatik üretildi: oto/ altındaki tüm projeler\nimport type { ProjeTanim } from \"../tip\";\n"
s += "".join(f'import {{ {cam(p)} }} from "./{p}";\n' for p in ids)
s += f"\nexport const OTO: ProjeTanim[] = [{', '.join(cam(p) for p in ids)}];\n"
open(os.path.join(od, "hepsi.ts"), "w").write(s)
print("oto:", ids)
