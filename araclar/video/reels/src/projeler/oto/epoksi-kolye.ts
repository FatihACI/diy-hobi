// Otomatik üretildi (oto_yaz.py): epoksi-kolye
import veri from "../../data/projeler/epoksi-kolye/veri.json";
import anlatim from "../../data/projeler/epoksi-kolye/anlatim.json";
import anlatici from "../../data/projeler/epoksi-kolye/anlatici.json";
import { otoProje } from "../otomatik";

export const epoksiKolye = otoProje({
  id: "epoksi-kolye",
  baslik: {"once": "Kuru çiçekli", "vurgu": "reçine", "sonra": "kolye ucu yap"},
  guvenlikKisa: [["UV ışık", "lambaya doğrudan bakma"], ["Eldiven", "reçineyle hep eldivenle"], ["Havalandır", "kürlenirken yemek yeme"]],
  renkler: ["url(#silikon)", "url(#recine)", "#F472B6", "#FDE68A", "#94A3B8"],
  dis: [],
  hareket: {},
  veri,
  anlatim,
  anlatici,
});
