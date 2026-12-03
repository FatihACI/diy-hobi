// Otomatik üretildi (oto_yaz.py): mikro-yesillik
import veri from "../../data/projeler/mikro-yesillik/veri.json";
import anlatim from "../../data/projeler/mikro-yesillik/anlatim.json";
import anlatici from "../../data/projeler/mikro-yesillik/anlatici.json";
import { otoProje } from "../otomatik";

export const mikroYesillik = otoProje({
  id: "mikro-yesillik",
  baslik: {"once": "Mutfakta", "vurgu": "mikro", "sonra": "yeşillik yetiştir"},
  guvenlikKisa: [["İlaçsız tohum", "filizlendirmeye uygun"], ["Küf", "küflenen tepsiyi tüketme"], ["Alttan sula", "yapraklar kuru kalsın"]],
  renkler: ["#6B4F3A", "#86C46B", "#4E8F3A", "#E5E7EB", "#BFE3FA"],
  dis: [],
  hareket: {"0": "bas", "1": "bas", "2": "bas", "3": "dok", "4": "testere"},
  veri,
  anlatim,
  anlatici,
});
