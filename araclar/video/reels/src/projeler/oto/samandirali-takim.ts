// Otomatik üretildi (oto_yaz.py): samandirali-takim
import veri from "../../data/projeler/samandirali-takim/veri.json";
import anlatim from "../../data/projeler/samandirali-takim/anlatim.json";
import anlatici from "../../data/projeler/samandirali-takim/anlatici.json";
import { otoProje } from "../otomatik";

export const samandiraliTakim = otoProje({
  id: "samandirali-takim",
  baslik: {"once": "", "vurgu": "Şamandıralı", "sonra": "olta takımı kur"},
  guvenlikKisa: [["Av kuralları", "yasak ve boy ölçüsüne bak"], ["Arkana bak", "atışta kimse olmasın"], ["Misina çöpü", "kopanı doğaya bırakma"]],
  renkler: ["#F97316", "#EF4444", "#FBBF24", "#94A3B8", "#60A5FA"],
  dis: [5],
  hareket: {},
  veri,
  anlatim,
  anlatici,
});
