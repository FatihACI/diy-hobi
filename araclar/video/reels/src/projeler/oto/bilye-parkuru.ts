// Otomatik üretildi (oto_yaz.py): bilye-parkuru
import veri from "../../data/projeler/bilye-parkuru/veri.json";
import anlatim from "../../data/projeler/bilye-parkuru/anlatim.json";
import anlatici from "../../data/projeler/bilye-parkuru/anlatici.json";
import { otoProje } from "../otomatik";

export const bilyeParkuru = otoProje({
  id: "bilye-parkuru",
  baslik: {"once": "Karton", "vurgu": "bilye", "sonra": "parkuru yap"},
  guvenlikKisa: [["Yetişkin işi", "maket bıçağı ve sıcak silikon"], ["Küçük bilye", "3 yaş altına boğulma riski"], ["Sıcak uç", "tabancayı standında beklet"]],
  renkler: ["#D9A066", "#C08552", "#F59E0B", "#60A5FA", "#E5C29F"],
  dis: [],
  hareket: {},
  veri,
  anlatim,
  anlatici,
});
