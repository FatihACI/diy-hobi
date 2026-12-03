// Otomatik üretildi (oto_yaz.py): plastik-maket
import veri from "../../data/projeler/plastik-maket/veri.json";
import anlatim from "../../data/projeler/plastik-maket/anlatim.json";
import anlatici from "../../data/projeler/plastik-maket/anlatici.json";
import { otoProje } from "../otomatik";

export const plastikMaket = otoProje({
  id: "plastik-maket",
  baslik: {"once": "Plastik", "vurgu": "uçak", "sonra": "maketi yap"},
  guvenlikKisa: [["Havalandır", "yapıştırıcı ve sprey astar"], ["Bıçak yönü", "hep vücudundan uzağa"], ["Sabırlı ol", "katlar arasında kurut"]],
  renkler: ["#9CA3AF", "#6B7280", "#60A5FA", "#D1D5DB", "#EF4444"],
  dis: [],
  hareket: {},
  veri,
  anlatim,
  anlatici,
});
