// Otomatik üretildi (oto_yaz.py): park-sensoru
import veri from "../../data/projeler/park-sensoru/veri.json";
import anlatim from "../../data/projeler/park-sensoru/anlatim.json";
import anlatici from "../../data/projeler/park-sensoru/anlatici.json";
import { otoProje } from "../otomatik";

export const parkSensoru = otoProje({
  id: "park-sensoru",
  baslik: {"once": "Ultrasonik", "vurgu": "park", "sonra": "sensörü yap"},
  guvenlikKisa: [["Hobi projesi", "araç güvenliği yerine kullanma"], ["VCC-GND", "ters bağlama, sensör ısınır"], ["USB çıkar", "bağlantı yaparken"]],
  renkler: ["#0EA5E9", "#F3F4F6", "#3B82F6", "#111827", "#FBBF24"],
  dis: [],
  hareket: {"0": "bas", "1": "bas", "2": "bas", "3": "bas", "4": "bas"},
  veri,
  anlatim,
  anlatici,
});
