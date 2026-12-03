// Otomatik üretildi (oto_yaz.py): depron-planor
import veri from "../../data/projeler/depron-planor/veri.json";
import anlatim from "../../data/projeler/depron-planor/anlatim.json";
import anlatici from "../../data/projeler/depron-planor/anlatici.json";
import { otoProje } from "../otomatik";

export const depronPlanor = otoProje({
  id: "depron-planor",
  baslik: {"once": "Elle atılan", "vurgu": "depron", "sonra": "planör yap"},
  guvenlikKisa: [["Hedef seç", "insana, hayvana atma"], ["Yetişkin keser", "maket bıçağı"], ["Kurşun", "sonra elini yıka"]],
  renkler: ["#F3F4F6", "#60A5FA", "#F97316", "#E5E7EB"],
  dis: [6, 7],
  hareket: {},
  veri,
  anlatim,
  anlatici,
});
