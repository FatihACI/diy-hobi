// Otomatik üretildi (oto_yaz.py): duvar-tamir
import veri from "../../data/projeler/duvar-tamir/veri.json";
import anlatim from "../../data/projeler/duvar-tamir/anlatim.json";
import anlatici from "../../data/projeler/duvar-tamir/anlatici.json";
import { otoProje } from "../otomatik";

export const duvarTamir = otoProje({
  id: "duvar-tamir",
  baslik: {"once": "Duvardaki", "vurgu": "delik ve çatlak", "sonra": "tamiri"},
  guvenlikKisa: [["Toz maskesi", "zımparalarken"], ["Sigortayı kapat", "priz yakınında"], ["İnce katlar", "kalın kat çöker"]],
  renkler: ["#F3F4F6", "#E5E7EB", "#D1D5DB", "#60A5FA", "#94A3B8"],
  dis: [],
  hareket: {"1": "sur", "2": "sur"},
  veri,
  anlatim,
  anlatici,
});
