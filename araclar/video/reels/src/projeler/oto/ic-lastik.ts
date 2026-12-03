// Otomatik üretildi (oto_yaz.py): ic-lastik
import veri from "../../data/projeler/ic-lastik/veri.json";
import anlatim from "../../data/projeler/ic-lastik/anlatim.json";
import anlatici from "../../data/projeler/ic-lastik/anlatici.json";
import { otoProje } from "../otomatik";

export const icLastik = otoProje({
  id: "ic-lastik",
  baslik: {"once": "Bisiklette", "vurgu": "patlak lastik", "sonra": "tamiri"},
  guvenlikKisa: [["Maksimum basınç", "yanakta yazanı aşma"], ["Frenleri dene", "tekerleği taktıktan sonra"], ["Bezle tara", "cam parmağı kesmesin"]],
  renkler: ["#1F2937", "#9CA3AF", "#374151", "#F97316", "#60A5FA"],
  dis: [],
  hareket: {"0": "bas", "1": "bas", "2": "bas", "5": "bas", "6": "bas"},
  veri,
  anlatim,
  anlatici,
});
