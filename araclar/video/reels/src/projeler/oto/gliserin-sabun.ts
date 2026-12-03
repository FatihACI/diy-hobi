// Otomatik üretildi (oto_yaz.py): gliserin-sabun
import veri from "../../data/projeler/gliserin-sabun/veri.json";
import anlatim from "../../data/projeler/gliserin-sabun/anlatim.json";
import anlatici from "../../data/projeler/gliserin-sabun/anlatici.json";
import { otoProje } from "../otomatik";

export const gliserinSabun = otoProje({
  id: "gliserin-sabun",
  baslik: {"once": "Eritip dökme", "vurgu": "gliserin", "sonra": "sabun yap"},
  guvenlikKisa: [["Sıcak baz", "dökmeyi yetişkin yapsın"], ["Alkol sprey", "ateşten uzak"], ["Kaynatma", "kısa aralıklarla erit"]],
  renkler: ["url(#silikon)", "#C4B5FD", "#A78BFA", "#FDE68A", "#E0F2FE"],
  dis: [],
  hareket: {},
  veri,
  anlatim,
  anlatici,
});
