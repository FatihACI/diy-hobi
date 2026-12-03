// Otomatik üretildi (oto_yaz.py): zincir-bakim
import veri from "../../data/projeler/zincir-bakim/veri.json";
import anlatim from "../../data/projeler/zincir-bakim/anlatim.json";
import anlatici from "../../data/projeler/zincir-bakim/anlatici.json";
import { otoProje } from "../otomatik";

export const zincirBakim = otoProje({
  id: "zincir-bakim",
  baslik: {"once": "Bisiklet", "vurgu": "zinciri", "sonra": "temizle ve yağla"},
  guvenlikKisa: [["Fren diski", "yağ bulaştırma"], ["Basınçlı su yok", "rulmanlara su kaçar"], ["Fazla yağı sil", "dışta toz toplar"]],
  renkler: ["#374151", "#9CA3AF", "#F59E0B", "#1F2937"],
  dis: [],
  hareket: {"0": "bas", "1": "bas", "4": "dok"},
  veri,
  anlatim,
  anlatici,
});
