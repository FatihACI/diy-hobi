// Otomatik üretildi (oto_yaz.py): ahsap-araba
import veri from "../../data/projeler/ahsap-araba/veri.json";
import anlatim from "../../data/projeler/ahsap-araba/anlatim.json";
import anlatici from "../../data/projeler/ahsap-araba/anlatici.json";
import { otoProje } from "../otomatik";

export const ahsapAraba = otoProje({
  id: "ahsap-araba",
  baslik: {"once": "Ahşap", "vurgu": "oyuncak", "sonra": "araba yap"},
  guvenlikKisa: [["Mengene", "keserken parçayı elle tutma"], ["EN 71-3 boya", "yalnız oyuncağa uygun boya"], ["Çekme testi", "3 yaş altına tekerlek sağlam olsun"]],
  renkler: ["url(#cam)", "#EF4444", "url(#cam)", "#3B82F6", "#FBBF24"],
  dis: [],
  hareket: {},
  veri,
  anlatim,
  anlatici,
});
