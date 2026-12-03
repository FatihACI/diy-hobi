// Otomatik üretildi (oto_yaz.py): taki-tabagi
import veri from "../../data/projeler/taki-tabagi/veri.json";
import anlatim from "../../data/projeler/taki-tabagi/anlatim.json";
import anlatici from "../../data/projeler/taki-tabagi/anlatici.json";
import { otoProje } from "../otomatik";

export const takiTabagi = otoProje({
  id: "taki-tabagi",
  baslik: {"once": "Kilden", "vurgu": "takı", "sonra": "tabağı yap"},
  guvenlikKisa: [["Sadece dekor", "yiyecek için uygun değil"], ["Yavaş kurut", "güneş ve kalorifer yok"], ["Islak bez yok", "kuru kili ıslatma"]],
  renkler: ["#F5F0E8", "#E7D8C9", "#F2C94C", "#B5C9C3", "#E9B8A7"],
  dis: [],
  hareket: {},
  veri,
  anlatim,
  anlatici,
});
