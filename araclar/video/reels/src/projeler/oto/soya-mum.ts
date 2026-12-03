// Otomatik üretildi (oto_yaz.py): soya-mum
import veri from "../../data/projeler/soya-mum/veri.json";
import anlatim from "../../data/projeler/soya-mum/anlatim.json";
import anlatici from "../../data/projeler/soya-mum/anlatici.json";
import { otoProje } from "../otomatik";

export const soyaMum = otoProje({
  id: "soya-mum",
  baslik: {"once": "Kavanozda", "vurgu": "kokulu", "sonra": "soya mumu yap"},
  guvenlikKisa: [["Gözetimsiz bırakma", "benmari kullan, ateşte eritme"], ["Su dökme", "mum yangınında kapağı kapat"], ["Evcil hayvan", "bazı esanslar zararlı"]],
  renkler: ["#E0F2FE", "#FEF3C7", "#F5F5F4", "#FDE68A", "#94A3B8"],
  dis: [],
  hareket: {},
  veri,
  anlatim,
  anlatici,
});
