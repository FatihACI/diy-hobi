// Otomatik üretildi (oto_yaz.py): epoksi-altlik
import veri from "../../data/projeler/epoksi-altlik/veri.json";
import anlatim from "../../data/projeler/epoksi-altlik/anlatim.json";
import anlatici from "../../data/projeler/epoksi-altlik/anlatici.json";
import { otoProje } from "../otomatik";

export const epoksiAltlik = otoProje({
  id: "epoksi-altlik",
  baslik: {"once": "Okyanus desenli", "vurgu": "epoksi", "sonra": "bardak altlığı"},
  guvenlikKisa: [["Nitril eldiven", "reçineye çıplak elle dokunma"], ["Havalandır", "kapalı ortamda çalışma"], ["Sıcak koyma", "epoksi ısıyla iz alır"]],
  renkler: ["url(#silikon)", "#1E3A8A", "#14B8A6", "#F8FAFC", "#F5D08A"],
  dis: [],
  hareket: {},
  veri,
  anlatim,
  anlatici,
});
