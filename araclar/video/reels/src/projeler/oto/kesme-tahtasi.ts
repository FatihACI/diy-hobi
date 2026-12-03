// Otomatik üretildi (oto_yaz.py): kesme-tahtasi
import veri from "../../data/projeler/kesme-tahtasi/veri.json";
import anlatim from "../../data/projeler/kesme-tahtasi/anlatim.json";
import anlatici from "../../data/projeler/kesme-tahtasi/anlatici.json";
import { otoProje } from "../otomatik";

export const kesmeTahtasi = otoProje({
  id: "kesme-tahtasi",
  baslik: {"once": "Masif", "vurgu": "kesme", "sonra": "tahtası yap"},
  guvenlikKisa: [["Vernik yok", "sadece gıdaya uygun yağ"], ["Maske + gözlük", "zımpara ve kesimde"], ["Yağlı bez", "açıkta serip kurut"]],
  renkler: ["url(#cam)", "url(#camKoyu)", "#F5D08A"],
  dis: [],
  hareket: {},
  veri,
  anlatim,
  anlatici,
});
