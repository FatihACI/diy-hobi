// Otomatik üretildi (oto_yaz.py): balkon-otlari
import veri from "../../data/projeler/balkon-otlari/veri.json";
import anlatim from "../../data/projeler/balkon-otlari/anlatim.json";
import anlatici from "../../data/projeler/balkon-otlari/anlatici.json";
import { otoProje } from "../otomatik";

export const balkonOtlari = otoProje({
  id: "balkon-otlari",
  baslik: {"once": "Balkonda", "vurgu": "mutfak", "sonra": "otları yetiştir"},
  guvenlikKisa: [["Eldiven", "toprak ve gübrede"], ["Su deliği", "saksıda mutlaka olsun"], ["Nane ayrı", "diğerlerini boğar"]],
  renkler: ["#C2410C", "#6B4F3A", "#6BAF5B", "#4E8F3A", "#9CA3AF"],
  dis: [0, 1, 2, 3, 4],
  hareket: {"0": "dok", "1": "bas", "2": "bas", "3": "dok", "4": "testere"},
  veri,
  anlatim,
  anlatici,
});
