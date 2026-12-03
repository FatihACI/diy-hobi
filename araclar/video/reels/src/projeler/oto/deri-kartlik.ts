// Otomatik üretildi (oto_yaz.py): deri-kartlik
import veri from "../../data/projeler/deri-kartlik/veri.json";
import anlatim from "../../data/projeler/deri-kartlik/anlatim.json";
import anlatici from "../../data/projeler/deri-kartlik/anlatici.json";
import { otoProje } from "../otomatik";

export const deriKartlik = otoProje({
  id: "deri-kartlik",
  baslik: {"once": "El dikişli", "vurgu": "deri", "sonra": "kartlık yap"},
  guvenlikKisa: [["Cetvel önde", "bıçakla keserken parmak arkada"], ["Tokmak", "parmaklar zımbadan uzak"], ["Hafif geçiş", "bıçağa bastırma"]],
  renkler: ["#B7793F", "#9A5B2A", "#D4A373", "#7C4A22"],
  dis: [],
  hareket: {"4": "bas", "5": "bas"},
  veri,
  anlatim,
  anlatici,
});
