// Otomatik üretildi (oto_yaz.py): deri-anahtarlik
import veri from "../../data/projeler/deri-anahtarlik/veri.json";
import anlatim from "../../data/projeler/deri-anahtarlik/anlatim.json";
import anlatici from "../../data/projeler/deri-anahtarlik/anlatici.json";
import { otoProje } from "../otomatik";

export const deriAnahtarlik = otoProje({
  id: "deri-anahtarlik",
  baslik: {"once": "Harf damgalı", "vurgu": "deri", "sonra": "anahtarlık"},
  guvenlikKisa: [["Sert zemin", "tokmakla çalışırken"], ["Tek vuruş", "damga gölge yapmasın"], ["Isıyla kurutma", "deri çatlar"]],
  renkler: ["#B7793F", "#D4A373", "#94A3B8", "#9A5B2A"],
  dis: [],
  hareket: {"2": "bas", "5": "bas"},
  veri,
  anlatim,
  anlatici,
});
