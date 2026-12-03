// Otomatik üretildi (oto_yaz.py): bluetooth-araba
import veri from "../../data/projeler/bluetooth-araba/veri.json";
import anlatim from "../../data/projeler/bluetooth-araba/anlatim.json";
import anlatici from "../../data/projeler/bluetooth-araba/anlatici.json";
import { otoProje } from "../otomatik";

export const bluetoothAraba = otoProje({
  id: "bluetooth-araba",
  baslik: {"once": "Telefonla", "vurgu": "kumandalı", "sonra": "Arduino araba"},
  guvenlikKisa: [["Pil yönü", "ters takma, kısa devre ısınır"], ["Lehim", "havalandırma ve stand"], ["Lityum pil", "korumalı pil, şişmişi kullanma"]],
  renkler: ["#FBBF24", "#0EA5E9", "#EF4444", "#111827", "#F3F4F6"],
  dis: [],
  hareket: {},
  veri,
  anlatim,
  anlatici,
});
