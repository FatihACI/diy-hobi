// Otomatik üretildi (oto_yaz.py): ahsap-kutu
import veri from "../../data/projeler/ahsap-kutu/veri.json";
import anlatim from "../../data/projeler/ahsap-kutu/anlatim.json";
import anlatici from "../../data/projeler/ahsap-kutu/anlatici.json";
import { otoProje } from "../otomatik";

export const ahsapKutu = otoProje({
  id: "ahsap-kutu",
  baslik: {"once": "Ahşap", "vurgu": "saklama", "sonra": "kutusu yap"},
  guvenlikKisa: [["İşkence", "keserken parçayı sabitle"], ["Gözlük + maske", "kesim ve zımparada"], ["Ön delik", "vida tahtayı yarmasın"]],
  renkler: ["url(#cam)", "url(#camKoyu)", "url(#cam)"],
  dis: [],
  hareket: {},
  veri,
  anlatim,
  anlatici,
});
