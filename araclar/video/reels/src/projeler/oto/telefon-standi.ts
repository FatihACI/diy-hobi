// Otomatik üretildi (oto_yaz.py): telefon-standi
import veri from "../../data/projeler/telefon-standi/veri.json";
import anlatim from "../../data/projeler/telefon-standi/anlatim.json";
import anlatici from "../../data/projeler/telefon-standi/anlatici.json";
import { otoProje } from "../otomatik";

export const telefonStandi = otoProje({
  id: "telefon-standi",
  baslik: {"once": "3D yazıcıda", "vurgu": "telefon", "sonra": "standı bas"},
  guvenlikKisa: [["Spatula", "hep kendinden uzağa it"], ["Sıcak nozül", "baskıda dokunma"], ["Gözetim", "yazıcıyı yalnız bırakma"]],
  renkler: ["#374151", "#22C55E", "#9CA3AF", "#60A5FA", "#E5E7EB"],
  dis: [],
  hareket: {"0": "bas", "1": "bas", "2": "bas", "3": "bas"},
  veri,
  anlatim,
  anlatici,
});
