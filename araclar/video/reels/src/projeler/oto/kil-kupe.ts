// Otomatik üretildi (oto_yaz.py): kil-kupe
import veri from "../../data/projeler/kil-kupe/veri.json";
import anlatim from "../../data/projeler/kil-kupe/anlatim.json";
import anlatici from "../../data/projeler/kil-kupe/anlatici.json";
import { otoProje } from "../otomatik";

export const kilKupe = otoProje({
  id: "kil-kupe",
  baslik: {"once": "Polimer", "vurgu": "kil", "sonra": "küpe yap"},
  guvenlikKisa: [["Sıcaklığı aşma", "yanan kil zararlı duman çıkarır"], ["Ayrı alet", "kil aletini yemekte kullanma"], ["Havalandır", "pişirirken"]],
  renkler: ["#F9A8D4", "#FDBA74", "#A7F3D0", "#FDE68A", "#F5F5F4"],
  dis: [],
  hareket: {},
  veri,
  anlatim,
  anlatici,
});
