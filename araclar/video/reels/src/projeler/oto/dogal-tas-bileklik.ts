// Otomatik üretildi (oto_yaz.py): dogal-tas-bileklik
import veri from "../../data/projeler/dogal-tas-bileklik/veri.json";
import anlatim from "../../data/projeler/dogal-tas-bileklik/anlatim.json";
import anlatici from "../../data/projeler/dogal-tas-bileklik/anlatici.json";
import { otoProje } from "../otomatik";

export const dogalTasBileklik = otoProje({
  id: "dogal-tas-bileklik",
  baslik: {"once": "Doğal taş", "vurgu": "elastik", "sonra": "bileklik yap"},
  guvenlikKisa: [["Küçük boncuk", "3 yaş altına boğulma riski"], ["Önceden ger", "ip sonradan gevşemesin"], ["Az yapıştırıcı", "tek damla"]],
  renkler: ["#A78BFA", "#F472B6", "#60A5FA", "#FCD34D", "#E5E7EB"],
  dis: [],
  hareket: {"0": "ciz", "1": "bas", "2": "bas", "3": "bas", "4": "bas", "5": "testere"},
  veri,
  anlatim,
  anlatici,
});
