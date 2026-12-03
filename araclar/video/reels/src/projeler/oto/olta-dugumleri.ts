// Otomatik üretildi (oto_yaz.py): olta-dugumleri
import veri from "../../data/projeler/olta-dugumleri/veri.json";
import anlatim from "../../data/projeler/olta-dugumleri/anlatim.json";
import anlatici from "../../data/projeler/olta-dugumleri/anlatici.json";
import { otoProje } from "../otomatik";

export const oltaDugumleri = otoProje({
  id: "olta-dugumleri",
  baslik: {"once": "Temel", "vurgu": "balıkçı", "sonra": "düğümleri"},
  guvenlikKisa: [["İğne ucu", "sıkarken penseyle tut"], ["Islat", "kuru misina zayıflar"], ["Test et", "sertçe çekip dene"]],
  renkler: ["#94A3B8", "#60A5FA", "#F97316", "#E5E7EB"],
  dis: [],
  hareket: {"0": "bas", "1": "bas", "2": "bas", "3": "bas", "4": "testere"},
  veri,
  anlatim,
  anlatici,
});
