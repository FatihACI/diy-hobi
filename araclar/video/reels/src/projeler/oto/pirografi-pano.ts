// Otomatik üretildi (oto_yaz.py): pirografi-pano
import veri from "../../data/projeler/pirografi-pano/veri.json";
import anlatim from "../../data/projeler/pirografi-pano/anlatim.json";
import anlatici from "../../data/projeler/pirografi-pano/anlatici.json";
import { otoProje } from "../otomatik";

export const pirografiPano = otoProje({
  id: "pirografi-pano",
  baslik: {"once": "Ahşap yakma", "vurgu": "desenli", "sonra": "pano yap"},
  guvenlikKisa: [["500 °C uç", "kalem hep standında"], ["Boyalı ahşap yok", "MDF ve vernikli yakma"], ["Havalandır", "duman için"]],
  renkler: ["#E8C99B", "url(#cam)", "#8B5E34", "#F5D08A"],
  dis: [],
  hareket: {"3": "ciz", "4": "sur"},
  veri,
  anlatim,
  anlatici,
});
