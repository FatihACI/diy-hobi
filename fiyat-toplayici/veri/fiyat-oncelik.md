# Fiyat girme öncelik listesi

Otomatik üretildi: `npm run oncelik` · 2026-11-29

- Katalog kalemi: **1387** · fiyatlı: **356**
- Malzeme satırı kapsamı: **842 / 1925** (%43.7)
- Tüm malzemelerinin fiyatı bilinen proje: **84 / 400**

Nasıl girilir: `veri/manuel.csv` → `katalogId;mağaza;fiyat;ürün-linki;tarih`. Link **ürün sayfası** olmalı (kategori/arama sayfası değil).
Alet olan kalemlerde (⚒) en uygun fiyatlı güvenilir ürünü seç; sarf malzemede en küçük uygun paketi seç.

## 1) Altın 40 için eksik fiyatlar (2 kalem · tam fiyatlı: 38/40)

Hedef: seçkin projelerin tamamında fiyat. Önce bunları gir.

| katalogId | Ad | Tür |
|---|---|---|
| `ahsap-tekerlek-40-mm` | Ahşap tekerlek Ø40 mm | sarf |
| `zimpara-takozu` | Zımpara takozu | ⚒ alet |

## 2) Genel öncelik (en çok projeyi etkileyen ilk 100)

| # | katalogId | Ad | Proje | Tür |
|---|---|---|---|---|
| 1 | `boncuk` | Boncuk (isteğe bağlı) | 3 | sarf |
| 2 | `kablo-boru-dedektoru` | Kablo-boru dedektörü | 2 | ⚒ alet |
| 3 | `kalin-bitkisel-deri-3-mm` | Kalın bitkisel deri 3 mm | 3 | sarf |
| 4 | `zeytinyagi` | Zeytinyağı | 2 | sarf |
| 5 | `zimpara-120-240` | Zımpara 120/240 | 3 | sarf |
| 6 | `ahsap-pano-30-30-cm` | Ahşap pano 30×30 cm | 2 | sarf |
| 7 | `ahsap-tekerlek-40-mm` | Ahşap tekerlek Ø40 mm | 2 | sarf |
| 8 | `makrome-ipi-3-mm` | Makrome ipi 3 mm | 2 | sarf |
| 9 | `pamuk` | Pamuk | 2 | sarf |
| 10 | `vantuz` | Vantuz | 2 | sarf |
| 11 | `2-kanalli-kumanda-alici` | 2 kanallı kumanda + alıcı | 2 | ⚒ alet |
| 12 | `bitkisel-tabakli-deri` | Bitkisel tabaklı deri (krom değil) | 2 | sarf |
| 13 | `citcit-seti` | Çıtçıt seti | 2 | sarf |
| 14 | `deri-cilasi` | Deri cilası (resolene benzeri) | 2 | sarf |
| 15 | `drenaj-filesi` | Drenaj filesi | 2 | sarf |
| 16 | `drenaj-tasi` | Drenaj taşı | 2 | sarf |
| 17 | `duz-taslar` | Düz taşlar | 2 | sarf |
| 18 | `gonye-testere` | Gönye testere | 2 | ⚒ alet |
| 19 | `kalin-mukavva` | Kalın mukavva (taban ve şablon) | 2 | sarf |
| 20 | `kece` | Keçe (kırmızı, beyaz, siyah) | 2 | sarf |
| 21 | `kesilmeye-dayanikli-eldiven` | Kesilmeye dayanıklı eldiven | 2 | ⚒ alet |
| 22 | `kilit` | Kilit | 2 | sarf |
| 23 | `kontrplak-9-mm` | Kontrplak 9 mm (kavak veya huş) | 2 | sarf |
| 24 | `led-ampul` | LED ampul (düşük ısı) | 2 | sarf |
| 25 | `mikro-servo` | Mikro servo (dümen) | 2 | sarf |
| 26 | `nakis-ipi` | Nakış ipi (göz) | 2 | sarf |
| 27 | `nakis-ipligi` | Nakış ipliği | 2 | sarf |
| 28 | `pamuklu-ip` | Pamuklu ip (4 kalınlık) | 2 | sarf |
| 29 | `paslanmaz-vida` | Paslanmaz vida | 2 | sarf |
| 30 | `pense` | Pense | 2 | ⚒ alet |
| 31 | `percin-cakma-seti` | Perçin çakma seti | 2 | ⚒ alet |
| 32 | `ponpon-yapici` | Ponpon yapıcı | 2 | ⚒ alet |
| 33 | `saglam-ip` | Sağlam ip | 2 | sarf |
| 34 | `shea-yagi` | Shea yağı | 2 | sarf |
| 35 | `silikon-yagi` | Silikon yağı (hücre için, isteğe bağlı) | 2 | sarf |
| 36 | `sivi-yag` | Sıvı yağ (kalıp ayırıcı) | 2 | sarf |
| 37 | `su-gecirmez-vernik` | Su geçirmez vernik | 2 | sarf |
| 38 | `taki-yapistiricisi` | Takı yapıştırıcısı | 2 | sarf |
| 39 | `tealight-mum` | Tealight mum (metal kaplı) | 2 | sarf |
| 40 | `tillandsia` | Tillandsia (hava bitkisi) | 2 | sarf |
| 41 | `toka` | Toka | 2 | sarf |
| 42 | `torf` | Torf | 2 | sarf |
| 43 | `tornavida-seti` | Tornavida seti | 2 | ⚒ alet |
| 44 | `uclu-igne-no-6` | Üçlü iğne no. 6 | 2 | sarf |
| 45 | `yagli-kagit` | Yağlı kağıt | 2 | sarf |
| 46 | `yun-ip` | Yün ip (saç için) | 2 | sarf |
| 47 | `zimba` | Zımba | 2 | ⚒ alet |
| 48 | `10-k-direnc` | 10 kΩ direnç | 1 | sarf |
| 49 | `ahsap-boyasi` | Ahşap boyası (isteğe bağlı) | 1 | sarf |
| 50 | `ahsap-fitil-metal-tutucu` | Ahşap fitil + metal tutucu | 1 | sarf |
| 51 | `ahsap-kasik` | Ahşap kaşık (işlenmemiş) | 1 | sarf |
| 52 | `ahsap-kesme-tahtasi` | Ahşap kesme tahtası | 1 | sarf |
| 53 | `ahsap-kulp-halkasi` | Ahşap kulp halkası | 1 | sarf |
| 54 | `ahsap-raf-tahtasi-40-15-cm` | Ahşap raf tahtası 40×15 cm (4 delikli) | 1 | sarf |
| 55 | `ahsap-tahta-18-mm` | Ahşap tahta 18 mm | 1 | sarf |
| 56 | `akrep-yelkovan-saat-mekanizmasi-seti` | Akrep yelkovan + saat mekanizması seti | 1 | sarf |
| 57 | `akrilik-veya-pamuk-ip` | Akrilik veya pamuk ip (çeşitli renk) | 1 | sarf |
| 58 | `aktif-buzzer-5-v` | Aktif buzzer 5 V | 1 | sarf |
| 59 | `akvaryum-makasi` | Akvaryum makası | 1 | ⚒ alet |
| 60 | `akvaryum-sifonu` | Akvaryum sifonu (çan uçlu) | 1 | ⚒ alet |
| 61 | `ayarli-pense` | Ayarlı pense | 1 | ⚒ alet |
| 62 | `ayni-tur-tas` | Aynı tür taş (seiryu, ejder taşı) | 1 | sarf |
| 63 | `bakir-veya-gumus-kaplama-tel-0-8-mm` | Bakır veya gümüş kaplama tel 0,8 mm | 1 | sarf |
| 64 | `balata-ayirici-veya-plastik-levye` | Balata ayırıcı veya plastik levye | 1 | ⚒ alet |
| 65 | `bisiklet-sampuani` | Bisiklet şampuanı | 1 | sarf |
| 66 | `bisiklet-yag-sokucu` | Bisiklet yağ sökücü (biyobozunur) | 1 | sarf |
| 67 | `bitki-tabletleri` | Bitki tabletleri (gübre) | 1 | sarf |
| 68 | `bitkisel-deri-1-2-mm` | Bitkisel deri 1,2 mm | 1 | sarf |
| 69 | `bitkisel-tabaklanmis-deri-1-2-mm` | Bitkisel tabaklanmış deri 1,2 mm | 1 | sarf |
| 70 | `cetvel-veya-mezura` | Cetvel veya mezura | 1 | ⚒ alet |
| 71 | `civi-ve-cekic` | Çivi ve çekiç | 1 | ⚒ alet |
| 72 | `corap-sisi-4-mm` | Çorap şişi 4 mm (5'li) | 1 | ⚒ alet |
| 73 | `cubuk` | Çubuk (sabitleme) | 1 | sarf |
| 74 | `defne-yagi` | Defne yağı | 1 | sarf |
| 75 | `derin-saksi` | Derin saksı (30 cm+) | 1 | sarf |
| 76 | `direnc-4-7-k` | Direnç 4,7 kΩ | 1 | sarf |
| 77 | `drone-simulatoru` | Drone simülatörü (ücretsiz veya ücretli) | 1 | sarf |
| 78 | `ds18b20-su-gecirmez-sicaklik-sensoru` | DS18B20 su geçirmez sıcaklık sensörü | 1 | sarf |
| 79 | `duz-yuvarlak-tas` | Düz yuvarlak taş | 1 | sarf |
| 80 | `el-feneri` | El feneri | 1 | ⚒ alet |
| 81 | `elektrik-bandi` | Elektrik bandı | 1 | sarf |
| 82 | `eski-cd-dvd` | Eski CD/DVD | 1 | sarf |
| 83 | `eski-komodin-veya-mdf-18-mm` | Eski komodin veya MDF 18 mm | 1 | sarf |
| 84 | `eski-pamuklu-tisort` | Eski pamuklu tişört | 1 | sarf |
| 85 | `forstner-uc-12-mm` | Forstner uç Ø12 mm | 1 | ⚒ alet |
| 86 | `gidon-bandi-seti` | Gidon bandı seti (tıpa ve bitiş bandı dahil) | 1 | sarf |
| 87 | `hali-bitkisi` | Halı bitkisi (ör. Eleocharis, Monte Carlo) | 1 | sarf |
| 88 | `harf-damga-seti` | Harf damga seti | 1 | ⚒ alet |
| 89 | `igne` | İğne | 1 | sarf |
| 90 | `ince-firca` | İnce fırça | 1 | ⚒ alet |
| 91 | `jig-basligi-3-10-g` | Jig başlığı 3–10 g | 1 | sarf |
| 92 | `jut-ip` | Jüt ip | 1 | sarf |
| 93 | `kablo-uc-kapagi` | Kablo uç kapağı | 1 | sarf |
| 94 | `kalin-corap-yunu` | Kalın çorap yünü | 1 | sarf |
| 95 | `kalin-yun-ip` | Kalın yün ip | 1 | sarf |
| 96 | `kanatli-somun-vida` | Kanatlı somun + vida | 1 | sarf |
| 97 | `kapakli-plastik-bidon-60-100-l` | Kapaklı plastik bidon 60–100 L | 1 | sarf |
| 98 | `kapakli-plastik-kova` | Kapaklı plastik kova | 1 | sarf |
| 99 | `kapasitif-toprak-nem-sensoru-v1-2` | Kapasitif toprak nem sensörü v1.2 | 1 | sarf |
| 100 | `kase` | Kase (kalıp) | 1 | sarf |
