// Otomatik üretildi (oto_yaz.py): peri-bahcesi
import veri from "../../data/projeler/peri-bahcesi/veri.json";
import anlatim from "../../data/projeler/peri-bahcesi/anlatim.json";
import anlatici from "../../data/projeler/peri-bahcesi/anlatici.json";
import { otoProje } from "../otomatik";

export const periBahcesi = otoProje({
  id: "peri-bahcesi",
  baslik: {"once": "Saksıda", "vurgu": "peri", "sonra": "bahçesi yap"},
  guvenlikKisa: [["El yıka", "toprakla çalıştıktan sonra"], ["Zararlı bitki", "çocuk ve hayvandan uzak"], ["Sıcak silikon", "yetişkin gözetiminde"]],
  renkler: ["#C2410C", "#6B4F3A", "#6BAF5B", "#F5D08A", "#9CA3AF", "#EF4444"],
  dis: [],
  hareket: {"0": "bas", "2": "bas", "3": "bas", "4": "bas", "6": "dok"},
  veri,
  anlatim,
  anlatici,
});
