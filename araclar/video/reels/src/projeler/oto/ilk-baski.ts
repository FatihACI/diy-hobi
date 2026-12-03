// Otomatik üretildi (oto_yaz.py): ilk-baski
import veri from "../../data/projeler/ilk-baski/veri.json";
import anlatim from "../../data/projeler/ilk-baski/anlatim.json";
import anlatici from "../../data/projeler/ilk-baski/anlatici.json";
import { otoProje } from "../otomatik";

export const ilkBaski = otoProje({
  id: "ilk-baski",
  baslik: {"once": "3D yazıcıda", "vurgu": "tabla ayarı", "sonra": "ve ilk baskı"},
  guvenlikKisa: [["200 °C nozül", "çalışırken dokunma"], ["Gözetim", "uzun süre yalnız bırakma"], ["Havalandır", "baskı odasını"]],
  renkler: ["#374151", "#F97316", "#9CA3AF", "#60A5FA", "#E5E7EB"],
  dis: [],
  hareket: {"0": "bas", "4": "bas", "5": "bas"},
  veri,
  anlatim,
  anlatici,
});
