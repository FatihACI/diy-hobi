// Otomatik üretildi (oto_yaz.py): makrome-aski
import veri from "../../data/projeler/makrome-aski/veri.json";
import anlatim from "../../data/projeler/makrome-aski/anlatim.json";
import anlatici from "../../data/projeler/makrome-aski/anlatici.json";
import { otoProje } from "../otomatik";

export const makromeAski = otoProje({
  id: "makrome-aski",
  baslik: {"once": "Makrome", "vurgu": "saksı", "sonra": "askısı yap"},
  guvenlikKisa: [["Sağlam kanca", "dübel saksı ve suyu taşısın"], ["Makas", "çocuklardan uzak"], ["Deneyerek ayarla", "saksıyı sepete koyup dene"]],
  renkler: ["#F5E6D3", "#C2A27C", "#D97706", "#6BAF5B"],
  dis: [],
  hareket: {"0": "testere", "1": "bas", "2": "bas", "3": "bas", "4": "bas", "5": "bas", "6": "testere"},
  veri,
  anlatim,
  anlatici,
});
