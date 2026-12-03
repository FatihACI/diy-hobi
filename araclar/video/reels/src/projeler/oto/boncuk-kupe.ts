// Otomatik üretildi (oto_yaz.py): boncuk-kupe
import veri from "../../data/projeler/boncuk-kupe/veri.json";
import anlatim from "../../data/projeler/boncuk-kupe/anlatim.json";
import anlatici from "../../data/projeler/boncuk-kupe/anlatici.json";
import { otoProje } from "../otomatik";

export const boncukKupe = otoProje({
  id: "boncuk-kupe",
  baslik: {"once": "Damla", "vurgu": "boncuk", "sonra": "küpe yap"},
  guvenlikKisa: [["Nikel alerjisi", "cerrahi çelik kanca"], ["Tel ucu", "keserken yüzünü uzak tut"], ["Yana aç", "halkayı dışa açma"]],
  renkler: ["#60A5FA", "#F472B6", "#FCD34D", "#A78BFA", "#CBD5E1"],
  dis: [],
  hareket: {"0": "bas", "2": "bas", "3": "bas", "4": "bas", "5": "bas"},
  veri,
  anlatim,
  anlatici,
});
