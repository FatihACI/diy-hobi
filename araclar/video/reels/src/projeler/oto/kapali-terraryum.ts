// Otomatik üretildi (oto_yaz.py): kapali-terraryum
import veri from "../../data/projeler/kapali-terraryum/veri.json";
import anlatim from "../../data/projeler/kapali-terraryum/anlatim.json";
import anlatici from "../../data/projeler/kapali-terraryum/anlatici.json";
import { otoProje } from "../otomatik";

export const kapaliTerraryum = otoProje({
  id: "kapali-terraryum",
  baslik: {"once": "Kapalı", "vurgu": "yosun", "sonra": "terraryumu yap"},
  guvenlikKisa: [["Eldiven", "toprakla çalışırken"], ["Doğaya saygı", "korunan alandan yosun toplama"], ["Güneşe koyma", "kavanoz fırına döner"]],
  renkler: ["#DCEFF9", "#9CA3AF", "#1F2937", "#6B4F3A", "#4E8F3A", "#86C46B"],
  dis: [],
  hareket: {},
  veri,
  anlatim,
  anlatici,
});
