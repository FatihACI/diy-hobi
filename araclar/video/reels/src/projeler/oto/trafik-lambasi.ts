// Otomatik üretildi (oto_yaz.py): trafik-lambasi
import veri from "../../data/projeler/trafik-lambasi/veri.json";
import anlatim from "../../data/projeler/trafik-lambasi/anlatim.json";
import anlatici from "../../data/projeler/trafik-lambasi/anlatici.json";
import { otoProje } from "../otomatik";

export const trafikLambasi = otoProje({
  id: "trafik-lambasi",
  baslik: {"once": "Arduino ile", "vurgu": "trafik", "sonra": "lambası yap"},
  guvenlikKisa: [["Direnç şart", "LED'i dirençsiz bağlama"], ["USB çıkar", "devre kurarken"], ["Kontrol et", "kabloları gözle takip et"]],
  renkler: ["#0EA5E9", "#F3F4F6", "#EF4444", "#FBBF24", "#22C55E"],
  dis: [],
  hareket: {"0": "bas", "1": "bas", "2": "bas", "3": "bas", "4": "bas", "5": "bas", "6": "bas"},
  veri,
  anlatim,
  anlatici,
});
