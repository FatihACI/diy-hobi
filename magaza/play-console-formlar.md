# Play Console formları — hazır cevaplar

Hazırlandı: 1 Aralık 2026. **29 Aralık 2026: e-posta girişi isteğe bağlı oldu (18 Aralık'taki zorunlu giriş kaldırıldı); 2, 6 ve 10. bölüm buna göre güncellendi.** Uygulamanın gerçek durumuna göre (kod: `app.json`, `src/sentry.ts`, `docs/gizlilik.html`). Kod değişirse (reklam, analiz, hesap, yeni SDK) bu cevaplar da değişmeli.
Play Console'da yol: **Uygulama içeriği (App content)** sayfası. Parantez içi İngilizce alan adları.

## 1. Gizlilik politikası (Privacy policy)
- URL: `https://fatihaci.github.io/diy-hobi/gizlilik.html`
- (EN sayfa: `/privacy.html` — Play tek URL istiyor; TR sayfası EN'e bağlantı veriyor, yeterli.)

## 2. Uygulama erişimi (App access)
- **"İşlevlerin tamamı veya bir kısmı kısıtlı" (All or some functionality is restricted)** — uygulamanın tamamı girişsiz kullanılır, yalnız Atölyem → Hesap bölümündeki hesap işlemleri (çıkış, hesap silme) giriş ister. İnceleyen bunları da görebilsin diye test hesabını yine veriyoruz.
- Talimat ekle (Add instructions): ad "İnceleme hesabı", kullanıcı adı `protyp.app+inceleme@gmail.com` (Supabase panelinde **şifreli ve onaylı** kullanıcı olarak oluşturuldu, 18.12.2026), şifre: panelde verdiğin şifre. Açıklama: "Uygulama hesap olmadan kullanılabilir. Hesap bölümünü denemek için: Atölyem sekmesi → en altta Hesap → 'Giriş yap'. Açılan ekranda altta 'Şifreyle giriş (test hesabı)' bağlantısına dokunun, e-posta ve şifreyi girip 'Giriş yap'a basın. İsteyen kullanıcılar e-postalarına gelen kodla giriş yapar."

## 3. Reklamlar (Ads)
- **Hayır, uygulamam reklam içermiyor.**
- Reklam kimliği (Advertising ID) beyanı: **Hayır, kullanmıyor.** `app.json`'da `AD_ID` izni engellendi (bu turda eklendi) → yayın derlemesinin manifest'inde olmamalı; AAB yüklenince Play uyarı verirse buraya bak.

## 4. İçerik derecelendirmesi (Content rating — IARC anketi)
- E-posta: protyp.app@gmail.com
- Kategori: **"Referans, Haber veya Eğitim" (Reference, News, or Educational)**. (Olmazsa "Diğer tüm uygulama türleri".)
- Şiddet, kan, korku, cinsellik, çıplaklık, küfür, uyuşturucu/alkol/tütün, kumar, nefret söylemi: **hepsi Hayır.**
- Kullanıcılar birbiriyle iletişim kurabiliyor mu / içerik paylaşabiliyor mu: **Hayır.** (Paylaş butonu yalnızca telefonun paylaşım menüsünü açar; uygulama içinde kullanıcı içeriği yok.)
- Kullanıcının konumunu başkalarıyla paylaşıyor mu: **Hayır.**
- Dijital ürün satın alma: **Hayır.**
- Sınırsız internet erişimi / tarayıcı: **Hayır** (bağlantılar uygulama dışında, tarayıcıda/YouTube'da açılır).
- Beklenen sonuç: PEGI 3 / Herkes (Everyone). Not: kesici alet, ısı, kimyasal içeren projeler var ama bunlar eğitim/talimat içeriği; şiddet değil.

## 5. Hedef kitle ve içerik (Target audience and content)
- Hedef yaş grupları: **13–15, 16–17, 18 ve üzeri.** (13 altı seçilirse Aileler (Families) politikası devreye girer: ek SDK/veri kuralları, öğretmen onayı vb. İlk yayında seçme.)
- "Uygulamanız çocukların ilgisini çekebilir mi?" (Could your store listing unintentionally appeal to children?): **Hayır** — açıklama: "Hobi/kendin yap rehberi; kesici alet, ısı ve kimyasal içeren projelerde yetişkin gözetimi uyarısı var. Hedef kitle gençler ve yetişkinler." Google yine de sorarsa ekran görüntülerinde çocuk odaklı görsel olmamasına dikkat.

## 6. Veri güvenliği (Data safety) — en önemli form
Durum: yayın sürümünde **Sentry çökme raporu açık olacak** (DSN girilince). DSN girilmezse çökme raporu gitmez; o zaman ilk üç satır kalkar, ama hesap açanlar için e-posta ve kullanıcı kimliği satırları yine kalır. Aşağıdaki cevaplar **Sentry açık** hâli içindir.

**Genel sorular**
| Soru | Cevap |
|---|---|
| Uygulama zorunlu kullanıcı verisi topluyor veya paylaşıyor mu? | **Evet** |
| Toplanan tüm veriler aktarımda şifreleniyor mu? (encrypted in transit) | **Evet** (HTTPS) |
| Hesap oluşturma yöntemi | **Kullanıcı adı ve diğer kimlik doğrulama** → e-posta + tek kullanımlık kod (OTP) |
| Hesap silme bağlantısı (Delete account URL) | `https://fatihaci.github.io/diy-hobi/hesap-silme.html` |
| Kullanıcılar verilerinin silinmesini isteyebilir mi? | **Evet** — uygulamada Atölyem → Hesap → Hesabımı sil; ya da hesap silme sayfası / e-posta |

**Veri türleri** (yalnız bunlar işaretlenir)
| Veri türü | Toplanıyor | Paylaşılıyor | Zorunlu mu | Amaç |
|---|---|---|---|---|
| Uygulama bilgileri ve performans → **Kilitlenme günlükleri** (Crash logs) | Evet | **Hayır*** | Zorunlu | Analiz (Analytics) |
| Uygulama bilgileri ve performans → **Teşhis bilgileri** (Diagnostics) | Evet | **Hayır*** | Zorunlu | Analiz |
| Cihaz veya diğer kimlikler (Device or other IDs) | **Evet (temkinli)**** | Hayır | Zorunlu | Analiz |
| Kişisel bilgiler → **E-posta adresi** (Email address) | Evet | Hayır*** | **İsteğe bağlı** (yalnız hesap açanlar) | Uygulama işlevselliği; Hesap yönetimi |
| Kişisel bilgiler → **Kullanıcı kimlikleri** (User IDs) | Evet | Hayır*** | **İsteğe bağlı** (yalnız hesap açanlar) | Hesap yönetimi; Uygulama işlevselliği |

\* Sentry "hizmet sağlayıcı" (service provider): veriyi bizim adımıza işliyor. Play tanımına göre hizmet sağlayıcıya aktarım **paylaşım sayılmaz**.
\*\* Sentry, çökmesiz oturum oranı (`enableAutoSessionTracking`) için rastgele bir kurulum kimliği üretir; kişiyle ilişkili değil ama Play'in "cihaz veya diğer kimlikler" tanımına girebilir. Temkinli cevap: işaretle. İstemezsen alternatif: `src/sentry.ts`'te `enableAutoSessionTracking: false` yap → bu satır kalkar, sadece çökme raporu kalır (oturum oranını kaybedersin). Karar senin; varsayılan önerim **işaretle, kodu değiştirme**.

\*\*\* Supabase (hesap/veritabanı, AB-Frankfurt) ve e-posta gönderim hizmeti "hizmet sağlayıcı" → paylaşım sayılmaz.

**İşaretlenmeyenler** (hepsi Hayır): konum, kişisel bilgiler (ad, adres, telefon), finansal bilgi, sağlık, mesajlar, fotoğraf/video, ses, dosyalar, takvim, kişiler, uygulama etkinliği (etkileşimler, arama geçmişi), web geçmişi.
- Favoriler, alışveriş listesi, "bende var", dil ayarı **yalnızca telefonda** kalıyor → toplanmış sayılmaz.
- Fiyat dosyası indirme (GitHub) ve video kapakları (YouTube): kullanıcı verisi gönderilmiyor → beyan gerekmez.

## 7. Diğer beyanlar (hepsi Hayır / Uygulanamaz)
- Haber uygulaması (News app): **Hayır**
- COVID-19 izleme/durum: **Hayır**
- Devlet uygulaması (Government app): **Hayır**
- Finansal özellikler (Financial features): **Yok**
- Sağlık uygulaması (Health apps): **Hayır**
- Hassas izinler (konum, SMS, arama kaydı, tüm dosyalar, erişilebilirlik): **Yok** — uygulama yalnız internet izni kullanıyor.

## 8. Mağaza ayarları (Store settings)
- Uygulama/oyun: **Uygulama**
- Kategori: **Yaşam Tarzı (Lifestyle)** önerim. Alternatif: Eğitim (Education) — Eğitim seçilirse Google çocuk kitlesi açısından daha dikkatli bakabilir.
- Etiketler (tags): DIY / Kendin yap, Hobiler, El işi (Play'in listesinden en yakın 5'i)
- İletişim e-postası: protyp.app@gmail.com · Web sitesi: `https://fatihaci.github.io/diy-hobi/` (isteğe bağlı) · Telefon: boş bırakılabilir

## 9. Yüklemeden önce kontrol listesi
- [ ] Sentry DSN `eas env`'e girildi mi? (Girilmediyse Veri güvenliği formunda yalnız e-posta ve kullanıcı kimliği satırları kalmalı)
- [ ] Yayın AAB'sinin manifest'inde `AD_ID`, depolama, kamera, konum izni yok (Play Console → Uygulama paketi gezgini → İzinler)
- [ ] Gizlilik sayfası açılıyor
- [ ] Mağaza görselleri: `magaza/gorseller/` (ikon, öne çıkan görsel TR/EN) + telefondan ekran görüntüleri
- [ ] Mağaza metni: `magaza/play-store.md`

## 10. Hesap ve KVKK (29 Aralık 2026)
- Giriş **isteğe bağlı**, Atölyem → Hesap'tan: e-posta + kod (Supabase Auth), şifreli giriş yalnız inceleme/test hesabı için.
- Sunucuda: `profiller` (e-posta, dil, KVKK metin sürümü, bülten onayı) + `onay_kayitlari` (onay/ret geçmişi). RLS açık; herkes yalnız kendi satırını görür. `hesabi_sil()` kullanıcıyı ve tüm verisini siler.
- Metinler: `docs/kvkk.html`, `docs/kvkk-en.html`, `docs/hesap-silme.html`; gizlilik TR/EN güncellendi. Veri sorumlusu (Mehmet Fatih ACI, 06490 Ankara) ve e-posta hizmeti (Google/Gmail) yazıldı; yayından önce açık adres veya P.K. eklenmeli.
- **Bülten onayı kaldırıldı (18.12.2026):** İYS kaydı MERSİS istiyor, şirket yok. Uygulama yalnız giriş kodu gönderir; tanıtım/bülten e-postası yok. Şahıs şirketi + İYS kaydı olunca kutucuk geri eklenir (`hesap.tsx` altyapısı ve `bulten_onay` sütunu duruyor).
- Yurt dışına aktarım (Supabase, e-posta hizmeti, Sentry): KVKK m.9 standart sözleşme + Kurum'a bildirim gerekiyor → avukatla netleştir.
