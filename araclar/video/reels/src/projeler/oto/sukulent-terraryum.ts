// Otomatik üretildi (oto_yaz.py): sukulent-terraryum
import veri from "../../data/projeler/sukulent-terraryum/veri.json";
import anlatim from "../../data/projeler/sukulent-terraryum/anlatim.json";
import anlatici from "../../data/projeler/sukulent-terraryum/anlatici.json";
import { otoProje } from "../otomatik";

export const sukulentTerraryum = otoProje({
  id: "sukulent-terraryum",
  baslik: {"once": "Açık", "vurgu": "sukulent", "sonra": "terraryumu yap"},
  guvenlikKisa: [["Kalın eldiven", "kaktüsleri böyle tut"], ["Az su", "drenaj deliği yok"], ["Bir hafta bekle", "dikimden sonra sulama"]],
  renkler: ["#DCEFF9", "#9CA3AF", "#8B6A4F", "#F5D08A", "#6BAF5B", "#4E8F3A"],
  dis: [],
  hareket: {},
  veri,
  anlatim,
  anlatici,
});
