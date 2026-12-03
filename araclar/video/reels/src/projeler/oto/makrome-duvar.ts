// Otomatik üretildi (oto_yaz.py): makrome-duvar
import veri from "../../data/projeler/makrome-duvar/veri.json";
import anlatim from "../../data/projeler/makrome-duvar/anlatim.json";
import anlatici from "../../data/projeler/makrome-duvar/anlatici.json";
import { otoProje } from "../otomatik";

export const makromeDuvar = otoProje({
  id: "makrome-duvar",
  baslik: {"once": "Makrome", "vurgu": "duvar", "sonra": "süsü yap"},
  guvenlikKisa: [["Makas", "kapalı ve çocuklardan uzak"], ["Göz hizası", "çubuğu asarak çalış"], ["Eşit gerginlik", "düğümleri aynı sık"]],
  renkler: ["#C2A27C", "#F5E6D3", "#E8D5BE"],
  dis: [],
  hareket: {"0": "bas", "1": "bas", "2": "bas", "3": "bas", "4": "bas", "5": "bas", "6": "testere"},
  veri,
  anlatim,
  anlatici,
});
