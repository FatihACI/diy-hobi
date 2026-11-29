# Fiyat girme öncelik listesi

Otomatik üretildi: `npm run oncelik` · 2026-11-29

- Katalog kalemi: **1387** · fiyatlı: **325**
- Malzeme satırı kapsamı: **769 / 1925** (%39.9)
- Tüm malzemelerinin fiyatı bilinen proje: **76 / 400**

Nasıl girilir: `veri/manuel.csv` → `katalogId;mağaza;fiyat;ürün-linki;tarih`. Link **ürün sayfası** olmalı (kategori/arama sayfası değil).
Alet olan kalemlerde (⚒) en uygun fiyatlı güvenilir ürünü seç; sarf malzemede en küçük uygun paketi seç.

## 1) Altın 40 için eksik fiyatlar (7 kalem · tam fiyatlı: 33/40)

Hedef: seçkin projelerin tamamında fiyat. Önce bunları gir.

| katalogId | Ad | Tür |
|---|---|---|
| `aa-pil` | AA pil | sarf |
| `ahsap-tekerlek-40-mm` | Ahşap tekerlek Ø40 mm | sarf |
| `ara-halka` | Ara halka (jump ring) | sarf |
| `kenar-yuvarlatici` | Kenar yuvarlatıcı | ⚒ alet |
| `silikon-cubuk` | Silikon çubuk | sarf |
| `toz-maskesi` | Toz maskesi | ⚒ alet |
| `zimpara-takozu` | Zımpara takozu | ⚒ alet |

## 2) Genel öncelik (en çok projeyi etkileyen ilk 100)

| # | katalogId | Ad | Proje | Tür |
|---|---|---|---|---|
| 1 | `dikis-ignesi` | Dikiş iğnesi (2 adet) | 8 | ⚒ alet |
| 2 | `ara-halka` | Ara halka (jump ring) | 4 | sarf |
| 3 | `koruyucu-gozluk` | Koruyucu gözlük | 5 | ⚒ alet |
| 4 | `matkap-ucu-8-mm` | Matkap ucu Ø8 mm | 4 | ⚒ alet |
| 5 | `lehim-teli` | Lehim teli | 4 | sarf |
| 6 | `silikon-cubuk` | Silikon çubuk | 3 | sarf |
| 7 | `boncuk` | Boncuk (isteğe bağlı) | 3 | sarf |
| 8 | `toz-maskesi` | Toz maskesi | 3 | ⚒ alet |
| 9 | `darbeli-matkap` | Darbeli matkap | 3 | ⚒ alet |
| 10 | `kalin-bitkisel-deri-3-mm` | Kalın bitkisel deri 3 mm | 3 | sarf |
| 11 | `matkap-ucu-seti` | Matkap ucu seti | 3 | ⚒ alet |
| 12 | `sunger` | Sünger | 3 | sarf |
| 13 | `zimpara-120-240` | Zımpara 120/240 | 3 | sarf |
| 14 | `aa-pil` | AA pil | 2 | sarf |
| 15 | `ahsap-pano-30-30-cm` | Ahşap pano 30×30 cm | 2 | sarf |
| 16 | `ahsap-tekerlek-40-mm` | Ahşap tekerlek Ø40 mm | 2 | sarf |
| 17 | `kenar-yuvarlatici` | Kenar yuvarlatıcı | 2 | ⚒ alet |
| 18 | `makrome-ipi-3-mm` | Makrome ipi 3 mm | 2 | sarf |
| 19 | `plastik-spatula` | Plastik spatula | 2 | ⚒ alet |
| 20 | `vantuz` | Vantuz | 2 | sarf |
| 21 | `2-kanalli-kumanda-alici` | 2 kanallı kumanda + alıcı | 2 | ⚒ alet |
| 22 | `akvaryum-hava-pompasi` | Akvaryum hava pompası | 2 | ⚒ alet |
| 23 | `astar` | Astar | 2 | sarf |
| 24 | `bahce-topragi` | Bahçe toprağı | 2 | sarf |
| 25 | `bitkisel-tabakli-deri` | Bitkisel tabaklı deri (krom değil) | 2 | sarf |
| 26 | `citcit-seti` | Çıtçıt seti | 2 | sarf |
| 27 | `d-halka` | D-halka | 2 | sarf |
| 28 | `deri-cilasi` | Deri cilası (resolene benzeri) | 2 | sarf |
| 29 | `drenaj-filesi` | Drenaj filesi | 2 | sarf |
| 30 | `drenaj-tasi` | Drenaj taşı | 2 | sarf |
| 31 | `duz-taslar` | Düz taşlar | 2 | sarf |
| 32 | `gonye-testere` | Gönye testere | 2 | ⚒ alet |
| 33 | `hassas-terazi` | Hassas terazi | 2 | ⚒ alet |
| 34 | `kablo-boru-dedektoru` | Kablo-boru dedektörü | 2 | ⚒ alet |
| 35 | `kalin-mukavva` | Kalın mukavva (taban ve şablon) | 2 | sarf |
| 36 | `kece` | Keçe (kırmızı, beyaz, siyah) | 2 | sarf |
| 37 | `kenar-kirici` | Kenar kırıcı | 2 | ⚒ alet |
| 38 | `kesilmeye-dayanikli-eldiven` | Kesilmeye dayanıklı eldiven | 2 | ⚒ alet |
| 39 | `kilit` | Kilit | 2 | sarf |
| 40 | `kontrplak-9-mm` | Kontrplak 9 mm (kavak veya huş) | 2 | sarf |
| 41 | `led-ampul` | LED ampul (düşük ısı) | 2 | sarf |
| 42 | `maskeleme-bandi` | Maskeleme bandı | 2 | sarf |
| 43 | `mikro-servo` | Mikro servo (dümen) | 2 | sarf |
| 44 | `nakis-ipi` | Nakış ipi (göz) | 2 | sarf |
| 45 | `nakis-ipligi` | Nakış ipliği | 2 | sarf |
| 46 | `pamuk` | Pamuk | 2 | sarf |
| 47 | `pamuklu-ip` | Pamuklu ip (4 kalınlık) | 2 | sarf |
| 48 | `paslanmaz-vida` | Paslanmaz vida | 2 | sarf |
| 49 | `pense` | Pense | 2 | ⚒ alet |
| 50 | `percin-cakma-seti` | Perçin çakma seti | 2 | ⚒ alet |
| 51 | `perlit` | Perlit | 2 | sarf |
| 52 | `ponpon-yapici` | Ponpon yapıcı | 2 | ⚒ alet |
| 53 | `saglam-ip` | Sağlam ip | 2 | sarf |
| 54 | `shea-yagi` | Shea yağı | 2 | sarf |
| 55 | `silikon-yagi` | Silikon yağı (hücre için, isteğe bağlı) | 2 | sarf |
| 56 | `sivi-yag` | Sıvı yağ (kalıp ayırıcı) | 2 | sarf |
| 57 | `su-gecirmez-vernik` | Su geçirmez vernik | 2 | sarf |
| 58 | `taki-yapistiricisi` | Takı yapıştırıcısı | 2 | sarf |
| 59 | `tealight-mum` | Tealight mum (metal kaplı) | 2 | sarf |
| 60 | `tillandsia` | Tillandsia (hava bitkisi) | 2 | sarf |
| 61 | `toka` | Toka | 2 | sarf |
| 62 | `torf` | Torf | 2 | sarf |
| 63 | `tornavida-seti` | Tornavida seti | 2 | ⚒ alet |
| 64 | `uclu-igne-no-6` | Üçlü iğne no. 6 | 2 | sarf |
| 65 | `vida` | Vida | 2 | sarf |
| 66 | `yagli-kagit` | Yağlı kağıt | 2 | sarf |
| 67 | `yun-ip` | Yün ip (saç için) | 2 | sarf |
| 68 | `zeytinyagi` | Zeytinyağı | 2 | sarf |
| 69 | `zimba` | Zımba | 2 | ⚒ alet |
| 70 | `10-k-direnc` | 10 kΩ direnç | 1 | sarf |
| 71 | `9-v-pil` | 9 V pil | 1 | sarf |
| 72 | `9-v-pil-klipsi` | 9 V pil klipsi (jaklı) | 1 | sarf |
| 73 | `ahsap-boyasi` | Ahşap boyası (isteğe bağlı) | 1 | sarf |
| 74 | `ahsap-fitil-metal-tutucu` | Ahşap fitil + metal tutucu | 1 | sarf |
| 75 | `ahsap-kasik` | Ahşap kaşık (işlenmemiş) | 1 | sarf |
| 76 | `ahsap-kesme-tahtasi` | Ahşap kesme tahtası | 1 | sarf |
| 77 | `ahsap-kulp-halkasi` | Ahşap kulp halkası | 1 | sarf |
| 78 | `akrilik-veya-pamuk-ip` | Akrilik veya pamuk ip (çeşitli renk) | 1 | sarf |
| 79 | `aktif-buzzer-5-v` | Aktif buzzer 5 V | 1 | sarf |
| 80 | `akvaryum-makasi` | Akvaryum makası | 1 | ⚒ alet |
| 81 | `akvaryum-sifonu` | Akvaryum sifonu (çan uçlu) | 1 | ⚒ alet |
| 82 | `ayni-tur-tas` | Aynı tür taş (seiryu, ejder taşı) | 1 | sarf |
| 83 | `bakir-veya-gumus-kaplama-tel-0-8-mm` | Bakır veya gümüş kaplama tel 0,8 mm | 1 | sarf |
| 84 | `balata-ayirici-veya-plastik-levye` | Balata ayırıcı veya plastik levye | 1 | ⚒ alet |
| 85 | `bisiklet-sampuani` | Bisiklet şampuanı | 1 | sarf |
| 86 | `bisiklet-yag-sokucu` | Bisiklet yağ sökücü (biyobozunur) | 1 | sarf |
| 87 | `bitki-tabletleri` | Bitki tabletleri (gübre) | 1 | sarf |
| 88 | `cetvel-veya-mezura` | Cetvel veya mezura | 1 | ⚒ alet |
| 89 | `civi-ve-cekic` | Çivi ve çekiç | 1 | ⚒ alet |
| 90 | `corap-sisi-4-mm` | Çorap şişi 4 mm (5'li) | 1 | ⚒ alet |
| 91 | `cubuk` | Çubuk (sabitleme) | 1 | sarf |
| 92 | `derin-saksi` | Derin saksı (30 cm+) | 1 | sarf |
| 93 | `direnc-4-7-k` | Direnç 4,7 kΩ | 1 | sarf |
| 94 | `drone-simulatoru` | Drone simülatörü (ücretsiz veya ücretli) | 1 | sarf |
| 95 | `ds18b20-su-gecirmez-sicaklik-sensoru` | DS18B20 su geçirmez sıcaklık sensörü | 1 | sarf |
| 96 | `duz-yuvarlak-tas` | Düz yuvarlak taş | 1 | sarf |
| 97 | `el-feneri` | El feneri | 1 | ⚒ alet |
| 98 | `elektrik-bandi` | Elektrik bandı | 1 | sarf |
| 99 | `eski-cd-dvd` | Eski CD/DVD | 1 | sarf |
| 100 | `eski-komodin-veya-mdf-18-mm` | Eski komodin veya MDF 18 mm | 1 | sarf |
