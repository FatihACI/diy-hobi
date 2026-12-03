# Proje verisinden anlatım metni üretir (birinci ağız, Türkçe sayı/birim okunuşu).
# Kullanım: python3 anlatim_uret.py <altin40.json> <proje-id> <reels-kök>
#   → <reels>/src/data/projeler/<id>/metin.json (elle düzeltilebilir) + veri.json
import json
import os
import re
import sys

BIR = ["", "bir", "iki", "üç", "dört", "beş", "altı", "yedi", "sekiz", "dokuz"]
ON = ["", "on", "yirmi", "otuz", "kırk", "elli", "altmış", "yetmiş", "seksen", "doksan"]


def sayi(n: int) -> str:
    if n == 0:
        return "sıfır"
    s = []
    if n >= 1000:
        b = n // 1000
        s.append(("" if b == 1 else sayi(b) + " ") + "bin")
        n %= 1000
    if n >= 100:
        y = n // 100
        s.append(("" if y == 1 else BIR[y] + " ") + "yüz")
        n %= 100
    if n >= 10:
        s.append(ON[n // 10])
        n %= 10
    if n:
        s.append(BIR[n])
    return " ".join(x for x in s if x)


def ondalik(m: str) -> str:
    tam, _, kes = m.partition(",")
    if kes == "5":
        return sayi(int(tam)) + " buçuk"
    if kes:
        return sayi(int(tam)) + " virgül " + " ".join(sayi(int(c)) if c != "0" else "sıfır" for c in kes) if len(kes) > 1 else sayi(int(tam)) + " virgül " + sayi(int(kes))
    return sayi(int(tam))


BIRIM = {
    "mm": "milimetre",
    "cm": "santimetre",
    "m": "metre",
    "km": "kilometre",
    "g": "gram",
    "gr": "gram",
    "kg": "kilogram",
    "ml": "mililitre",
    "L": "litre",
    "l": "litre",
    "lt": "litre",
    "dk": "dakika",
    "sn": "saniye",
    "sa": "saat",
    "W": "vat",
    "V": "volt",
    "mAh": "miliamper saat",
    "Ω": "ohm",
    "°C": "derece",
    "°": "derece",
    "%": "yüzde",
    "x": "çarpı",
    "×": "çarpı",
}
NUM = r"\d+(?:,\d+)?"


def oku(metin: str) -> str:
    t = metin
    t = re.sub(r"\(([^)]*)\)", r", \1,", t)  # parantez → duraklama
    t = t.replace("Ø", "çap ").replace("≈", "yaklaşık ").replace("~", "yaklaşık ")
    # yüzde önde okunur
    t = re.sub(rf"%\s?({NUM})", lambda m: "yüzde " + ondalik(m.group(1)), t)
    # aralık + birim: 6–8 cm
    birimler = "|".join(sorted(map(re.escape, BIRIM), key=len, reverse=True))

    def aralik(m):
        a, b, u = m.group(1), m.group(2), m.group(3) or ""
        return f"{ondalik(a)} ile {ondalik(b)}" + (" " + BIRIM[u] if u else "")

    t = re.sub(rf"({NUM})\s?[–-]\s?({NUM})\s?({birimler})?(?![\wçğıöşü])", aralik, t)

    def tek(m):
        a, u = m.group(1), m.group(2) or ""
        return ondalik(a) + (" " + BIRIM[u] if u else "")

    t = re.sub(rf"({NUM})\s?({birimler})?(?![\wçğıöşü])", tek, t)
    t = re.sub(r"\s*/\s*", " ya da ", t)
    t = t.replace("+", " artı ").replace("’", "").replace("'", "")
    t = re.sub(r"\s+,", ",", t)
    t = re.sub(r",\s*,", ",", t)
    t = re.sub(r"\s{2,}", " ", t).strip()
    return t


def cumleler(s: str, n: int) -> str:
    parca = re.split(r"(?<=[.!?])\s+", s.strip())
    return " ".join(parca[:n])


def kucuk(s: str) -> str:
    return s.replace("I", "ı").replace("İ", "i").lower()


def ayikla(liste, n):
    """Birbirini tekrar eden güvenlik cümlelerinden yalnız ilkini al."""
    out = []
    for g in liste:
        k = set(re.findall(r"\w{4,}", kucuk(g)))
        if all(len(k & (ko := set(re.findall(r"\w{4,}", kucuk(o))))) < 0.6 * max(1, min(len(k), len(ko))) for o in out):
            out.append(g)
    return out[:n]


def uret(p: dict) -> dict:
    sira = ["Birinci", "İkinci", "Üçüncü", "Dördüncü", "Beşinci", "Altıncı", "Yedinci", "Sekizinci", "Dokuzuncu", "Onuncu"]
    m = {}
    m["01-giris"] = oku(f"Merhaba! Bugün {p['ad'].lower()} yapıyoruz. {p['zorluk']} bir proje, süresi {p['sure']}.")
    adlar = [kucuk(re.sub(r"\s*\(.*?\)", "", x["ad"])) for x in p["malzemeler"]]
    malz = ", ".join(adlar[:-1]) + " ve " + adlar[-1] if len(adlar) > 1 else adlar[0]
    m["02-malzeme"] = oku(f"İhtiyacımız olanlar: {malz}.")
    m["03-guvenlik"] = oku("Önce güvenlik. " + " ".join(ayikla(p["guvenlik"], 3)))
    n = len(p["adimlar"])
    for i, a in enumerate(p["adimlar"]):
        on = "Son adım" if i == n - 1 and n > 2 else f"{sira[i]} adım"
        m[f"{4 + i:02d}-adim{i + 1}"] = oku(f"{on}: {a['baslik']}. {cumleler(a['aciklama'], 2)}")
    if p.get("ipuclari"):
        m["90-ipucu"] = oku("Küçük bir ipucu: " + p["ipuclari"][0])
    m["99-kapanis"] = "Malzeme listesi ve güncel fiyatlar Protyp uygulamasında. Bir sonraki projede görüşürüz!"
    return m


if __name__ == "__main__":
    kaynak, pid, kok = sys.argv[1], sys.argv[2], sys.argv[3]
    d = json.load(open(kaynak))
    kayit = next(x for x in d["projeler"] if x["proje"]["id"] == pid)
    hedef = os.path.join(kok, "src", "data", "projeler", pid)
    os.makedirs(hedef, exist_ok=True)
    metin_yol = os.path.join(hedef, "metin.json")
    if os.path.exists(metin_yol) and "--yeniden" not in sys.argv:
        print("metin.json var (elle düzeltilmiş olabilir), dokunulmadı")
    else:
        json.dump(uret(kayit["proje"]), open(metin_yol, "w"), ensure_ascii=False, indent=1)
    sys.path.insert(0, os.path.dirname(os.path.abspath(__file__)))
    from cizim import Cizgi

    for s in kayit["adim"] or []:
        for c in s["cizgiler"]:
            c["L"] = round(max(Cizgi(c).uzunluk, 1), 1)
    if kayit.get("kapak"):
        for c in kayit["kapak"]["cizgiler"]:
            c["L"] = round(max(Cizgi(c).uzunluk, 1), 1)
    json.dump({"vb": d["vb"], **kayit}, open(os.path.join(hedef, "veri.json"), "w"), ensure_ascii=False)
    for k, v in json.load(open(metin_yol)).items():
        print(k, "|", v)
