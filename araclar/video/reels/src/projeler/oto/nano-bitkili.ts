// Otomatik üretildi (oto_yaz.py): nano-bitkili
import veri from "../../data/projeler/nano-bitkili/veri.json";
import anlatim from "../../data/projeler/nano-bitkili/anlatim.json";
import anlatici from "../../data/projeler/nano-bitkili/anlatici.json";
import { otoProje } from "../otomatik";

export const nanoBitkili = otoProje({
  id: "nano-bitkili",
  baslik: {"once": "Bitkili", "vurgu": "nano", "sonra": "akvaryum kur"},
  guvenlikKisa: [["Fişi çek", "suya el sokmadan önce"], ["Damlama halkası", "kablo prizden aşağı sarksın"], ["Kaçak akım", "röleli prize bağla"]],
  renkler: ["#BFE3FA", "#6B4F3A", "#4E8F3A", "#9CA3AF", "#86C46B"],
  dis: [],
  hareket: {},
  veri,
  anlatim,
  anlatici,
});
