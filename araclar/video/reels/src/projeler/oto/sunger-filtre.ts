// Otomatik üretildi (oto_yaz.py): sunger-filtre
import veri from "../../data/projeler/sunger-filtre/veri.json";
import anlatim from "../../data/projeler/sunger-filtre/anlatim.json";
import anlatici from "../../data/projeler/sunger-filtre/anlatici.json";
import { otoProje } from "../otomatik";

export const sungerFiltre = otoProje({
  id: "sunger-filtre",
  baslik: {"once": "Akvaryum için", "vurgu": "sünger", "sonra": "filtre yap"},
  guvenlikKisa: [["Çek valf", "su pompaya geri akmasın"], ["Gözlük + mengene", "delerken"], ["Fişi çek", "suya el sokmadan önce"]],
  renkler: ["#E5E7EB", "#FBBF24", "#60A5FA", "#94A3B8", "#BFE3FA"],
  dis: [],
  hareket: {},
  veri,
  anlatim,
  anlatici,
});
