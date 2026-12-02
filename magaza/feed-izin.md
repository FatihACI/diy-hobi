# Niş mağaza XML feed izni — liste + e-posta taslakları

Durum: 2026-11-29 hazırlandı. **Gönderim: Fatih, protyp.app@gmail.com'dan.** Claude göndermez.

Amaç: Trendyol/Hepsiburada dışı niş mağazalardan izinli ürün feed'i (XML/CSV/JSON) almak → `fiyat-toplayici` "izinli XML feed" kaynağı olarak ekle → manuel.csv yükü azalır, fiyatlar günlük güncellenir.

## Mağaza listesi

İletişim bilgileri sitelerden 2026-11-29'da okundu; göndermeden önce bir kez göz at.

| # | Mağaza | Kategori (Protyp projeleri) | Site | E-posta | Telefon / WhatsApp | Öncelik |
|---|---|---|---|---|---|---|
| 1 | Motorobit (İnfotek Elektronik) | Elektronik, Arduino, sensör | motorobit.com | info@motorobit.com | — | Yüksek (zaten CSV'de kaynak) |
| 2 | direnc.net (İNT-EL) | Elektronik, komponent | direnc.net | destek@direnc.net | — | Yüksek |
| 3 | Robotistan | Elektronik, robotik, 3D | robotistan.com | (form) | +90 850 766 0 425 | Yüksek — iletişim formundan |
| 4 | Maketistan | Maket, boya, diorama | maketistan.com | bilgi@maketistan.com | 0850 532 24 25 | Orta |
| 5 | Hobimodels | Maket, airbrush | hobimodels.com | info@hobimodels.com | +90 532 294 82 95 | Orta |
| 6 | Poyrish | Mum, sabun | poyrish.com | iletisim@poyrish.com | +90 531 329 1932 | Orta |
| 7 | Mum Tedarik | Mum, sabun | mumtedarik.com | — | 0501 483 41 44 (WA) | Orta — WhatsApp |
| 8 | Cage Art Studio | Mum, epoksi/sanat | cagearts.com | (iletişim sayfası) | +90 850 309 45 24 (WA) | Orta |
| 9 | Kuzey Boncuk | Takı, Miyuki | takimalzemelerim.com | — | 0850 302 29 11 (WA) | Orta — WhatsApp |
| 10 | Aktaş Hobi | Takı, makrome, keçe | aktashobi.com | — | 0850 242 24 10 (WA) | Orta — WhatsApp |
| 11 | Deri Malzemeleri | Deri hobi | derimalzeme.com | — | 0538 440 91 69 (WA) | Orta — WhatsApp |
| 12 | El ve Deri Sanatları | Deri, vegetal | elvederisanatlari.com | (site açılmadı, elle bak) | — | Düşük |
| 13 | Akvaryum Bitkicim | Akvaryum, bitki | akvaryumbitkicim.com | — | +90 553 908 19 51 (WA) | Düşük |
| 14 | Sakura Akvaryum | Akvaryum, karides | sakuraakvaryum.com | (gizli, sitede bak) | 0542 637 02 96 | Düşük |

Sıra önerisi: 1–2–4–5–6 (e-posta var) → sonra WhatsApp grubu (7, 9, 10, 11, 13) → formlar (3, 8, 12, 14).

## Ana e-posta şablonu

**Konu:** Protyp uygulaması — ürünleriniz için ürün feed'i (XML) izni

Merhaba [Mağaza] ekibi,

Ben Fatih; evde yapılabilecek hobi projelerini adım adım anlatan **Protyp** adlı ücretsiz bir Android uygulaması geliştiriyorum. Her projede kullanıcıya bir malzeme listesi gösteriyor ve her malzeme için güvenilir mağazalardaki güncel fiyatı ürün sayfasına bağlantıyla birlikte veriyoruz. Satış uygulamada olmuyor; kullanıcı "Satın al"a dokunduğunda doğrudan sizin ürün sayfanıza gidiyor.

[KİŞİSEL SATIR]

Fiyatları doğru ve güncel tutmak için sitenizden izinsiz veri çekmek yerine sizden izin istemeyi tercih ediyorum. Mümkünse:

1. Ürün feed'inizin adresi (XML, CSV veya JSON — ör. Google Merchant / Akakçe / Cimri için kullandığınız feed olabilir), ya da
2. Sitenizdeki fiyat ve stok bilgisini günde en fazla bir kez okumamız için yazılı izin.

Kullanacağımız alanlar yalnızca: ürün adı, fiyat, stok durumu, ürün bağlantısı ve görsel. Mağaza adınız kaynak olarak görünür; istemediğiniz bir kullanım olursa bildirmeniz yeterli, hemen kaldırırım. Bir ortaklık (affiliate) programınız varsa bağlantılarda onu da kullanabilirim.

Uygulama yayına hazırlık aşamasında; isterseniz ekran görüntüsü veya test sürümü gönderebilirim.

Teşekkürler, iyi çalışmalar.

Fatih
Protyp — protyp.app@gmail.com

## Kişisel satırlar ([KİŞİSEL SATIR] yerine)

- **Motorobit:** Elektronik projelerimizde (Arduino, sensör, motor sürücü) birkaç ürününüzü zaten kaynak olarak gösteriyoruz; feed ile tüm listeyi doğru tutmak istiyoruz.
- **direnc.net:** Elektronik projelerimizdeki direnç, kondansatör, modül ve kablo kalemleri için geniş ürün yelpazeniz çok uygun.
- **Robotistan:** Robotik ve elektronik projelerimizde (Arduino, servo, sensör, 3D yazıcı malzemesi) ürünleriniz sık sık doğrudan eşleşiyor.
- **Maketistan:** Maket ve diorama projelerimizde Tamiya/Vallejo boya, astar, macun ve el aletleri için sizi kaynak göstermek istiyoruz.
- **Hobimodels:** Maket projelerimizdeki boya, maskeleme, maket bıçağı ve airbrush kalemleri için ürünleriniz birebir uyuyor.
- **Poyrish:** Mum ve sabun yapım projelerimizde soya wax, esans, fitil ve kalıp kalemleri için sizi kaynak göstermek istiyoruz.
- **Mum Tedarik:** Mum ve sabun projelerimizdeki wax, esans, fitil ve başlangıç setleri için ürünleriniz uygun.
- **Cage Art Studio:** Mum yapımı projelerimizde wax, fitil, termometre ve eritme kazanı kalemleri için ürünleriniz uygun.
- **Kuzey Boncuk:** Takı projelerimizde Miyuki boncuk, ip, iğne ve takı aletleri için yetkili satış noktası olarak sizi göstermek istiyoruz.
- **Aktaş Hobi:** Takı, makrome ve keçe projelerimizdeki ip, boncuk ve tel kalemleri için ürün yelpazeniz çok uygun.
- **Deri Malzemeleri:** Deri hobi projelerimizde vegetal deri, mumlu ip, saraç iğnesi ve başlangıç setleri için sizi kaynak göstermek istiyoruz.
- **El ve Deri Sanatları:** Deri projelerimizde vegetal deri ve deri el aletleri için sizi kaynak göstermek istiyoruz.
- **Akvaryum Bitkicim:** Akvaryum projelerimizde canlı bitki, moss ve zemin malzemeleri için sizi kaynak göstermek istiyoruz.
- **Sakura Akvaryum:** Akvaryum/aquascaping projelerimizde karides, bitki ve bakım ürünleri için sizi kaynak göstermek istiyoruz.

## WhatsApp / form kısa sürümü

Merhaba, ben Fatih. Evde hobi projelerini anlatan ücretsiz Protyp uygulamasını geliştiriyorum; her projede malzeme listesi ve güvenilir mağazaların fiyatını, ürün sayfasına bağlantıyla gösteriyoruz (satış sizin sitenizde). [Kategori] projelerimiz için ürünlerinizi kaynak göstermek istiyoruz. Fiyatları izinsiz çekmek yerine sormak istedim: Google Merchant / Akakçe tarzı bir ürün feed'iniz (XML/CSV) var mı, ya da fiyat-stok bilgisini günde bir kez okumamıza izin verir misiniz? Ayrıntı için protyp.app@gmail.com. Teşekkürler!

## Takip

| Mağaza | Gönderildi | Cevap | Feed URL / izin | Not |
|---|---|---|---|---|
| Motorobit | 2 Aralık 2026 (e-posta) | | | |
| direnc.net | 2 Aralık 2026 (e-posta) | | | |
| Maketistan | 2 Aralık 2026 (e-posta) | | | |
| Hobimodels | 2 Aralık 2026 (e-posta) | | | |
| Poyrish | 2 Aralık 2026 (e-posta) | | | |

Cevap gelince: feed URL'sini `fiyat-toplayici` kaynaklarına ekle, eşleşme kurallarını `eslesme.json`'a yaz, izin e-postasını sakla (kanıt).
