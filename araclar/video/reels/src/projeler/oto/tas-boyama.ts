// Otomatik üretildi (oto_yaz.py): tas-boyama
import veri from "../../data/projeler/tas-boyama/veri.json";
import anlatim from "../../data/projeler/tas-boyama/anlatim.json";
import anlatici from "../../data/projeler/tas-boyama/anlatici.json";
import { otoProje } from "../otomatik";

export const tasBoyama = otoProje({
  id: "tas-boyama",
  baslik: {"once": "Mandala", "vurgu": "taş", "sonra": "boyama"},
  guvenlikKisa: [["Satın alınmış taş", "kıyıdan toplama yasak olabilir"], ["Tam kurut", "nemli taşa boya tutmaz"], ["Sabır", "katlar arasında bekle"]],
  renkler: ["#1E3A8A", "#94A3B8", "#F472B6", "#FCD34D", "#34D399", "#F8FAFC"],
  dis: [],
  hareket: {"2": "bas", "3": "bas", "4": "bas"},
  veri,
  anlatim,
  anlatici,
});
