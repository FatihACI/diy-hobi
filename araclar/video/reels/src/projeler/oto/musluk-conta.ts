// Otomatik üretildi (oto_yaz.py): musluk-conta
import veri from "../../data/projeler/musluk-conta/veri.json";
import anlatim from "../../data/projeler/musluk-conta/anlatim.json";
import anlatici from "../../data/projeler/musluk-conta/anlatici.json";
import { otoProje } from "../otomatik";

export const muslukConta = otoProje({
  id: "musluk-conta",
  baslik: {"once": "Damlayan", "vurgu": "musluğun", "sonra": "contasını değiştir"},
  guvenlikKisa: [["Suyu kapat", "vanayı kapatmadan sökme"], ["Sıcak su", "soğumasını bekle"], ["Gideri tıka", "vida kaçmasın"]],
  renkler: ["url(#metal)", "#D1D5DB", "#60A5FA", "#EF4444", "#1F2937"],
  dis: [],
  hareket: {"0": "bas", "3": "bas", "5": "bas"},
  veri,
  anlatim,
  anlatici,
});
