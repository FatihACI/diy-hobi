// Fiyat servisi: fiyat toplayıcının ürettiği fiyatlar.json dosyasını internetten okur,
// telefonda önbelleğe alır (internet yokken de son fiyatlar görünür) ve ekranlara dağıtır.
//
// Adres .env dosyasındaki EXPO_PUBLIC_FIYAT_URL ile verilir. Örnek:
//   EXPO_PUBLIC_FIYAT_URL=https://raw.githubusercontent.com/KULLANICI/diy-hobi/main/fiyat-toplayici/cikti/fiyatlar.json
// Adres yoksa uygulama "Fiyat yakında" gösterir, çökmez.
import AsyncStorage from "@react-native-async-storage/async-storage";
import { Linking } from "react-native";
import { createContext, ReactNode, useCallback, useContext, useEffect, useMemo, useState } from "react";
import { Fiyat, Malzeme, Proje } from "./data/types";
import { tarihDil } from "./i18n";

const ADRES = process.env.EXPO_PUBLIC_FIYAT_URL;
const ONBELLEK = "evde-hobi-fiyatlar-v1";
const TAZELIK_MS = 6 * 60 * 60 * 1000; // 6 saatten eskiyse yeniden indir
const ESKI_MS = 7 * 24 * 60 * 60 * 1000; // 7 günden eski fiyatlarda uyarı göster

// baglantilar: fiyatı gösterilmeyen mağaza linkleri (ör. Amazon: fiyat yalnız resmi API'den gösterilebilir)
export type Baglanti = { magaza: string; url: string };
type Dosya = {
  surum: number;
  guncelleme: string;
  fiyatlar: Record<string, Fiyat[]>;
  baglantilar?: Record<string, Baglanti[]>;
};
type Kayit = { dosya: Dosya; indirilme: number; eski?: boolean; bakis?: number };

// Dosya genelinde tekliflerin kontrol edildiği en son gün (yükleme/hata durumları için).
// Dikkat: her gün güncellenen tek bir XML feed'i bunu hep "bugün" yapar; proje ekranı bu yüzden
// projeTarih() ile o projenin gösterilen fiyatlarının EN ESKİ tarihine bakar.
export function fiyatTarihi(d: Dosya): string {
  let son = "";
  for (const l of Object.values(d.fiyatlar)) for (const f of l) if (f.guncelleme > son) son = f.guncelleme;
  return son || d.guncelleme;
}

// Fiyat tarihi 7 günden eskiyse işaretle (saat okuması render dışında yapılır; bakis proje bazlı kontrol için)
const eskiIsaretle = (k: Kayit): Kayit => {
  const bakis = Date.now();
  return { ...k, bakis, eski: bakis - new Date(fiyatTarihi(k.dosya)).getTime() > ESKI_MS };
};

// Bir projede gösterilen (en ucuz) fiyatların en eskisinin tarihi; fiyatı olmayan projede null
export function projeFiyatTarihi(p: Proje, enUcuz: (m: Malzeme) => Fiyat | undefined): string | null {
  let en: string | null = null;
  for (const m of p.malzemeler) {
    const g = enUcuz(m)?.guncelleme;
    if (g && (en === null || g < en)) en = g;
  }
  return en;
}
export type FiyatDurum = "kapali" | "yukleniyor" | "hazir" | "hata";

type Api = {
  durum: FiyatDurum;
  guncelleme: string | null;
  eskiMi: boolean;
  teklifler: (m: Malzeme) => Fiyat[];
  enUcuz: (m: Malzeme) => Fiyat | undefined;
  // fiyatsız mağaza linkleri; yalnız fiyatı olmayan kalemde gösterilir
  baglantilar: (m: Malzeme) => Baglanti[];
  // toplam: yalnızca sarf malzemeler (aletler çoğu evde var; 3D yazıcı gibi kalemler maliyeti şişirmesin)
  maliyet: (p: Proje) => { toplam: number; fiyatliSayi: number; tumu: number; alet: number };
  // Projedeki fiyatların en eski tarihi ve 7 günden eski olup olmadığı
  projeTarih: (p: Proje) => { tarih: string | null; eski: boolean };
  yenile: () => Promise<void>;
};

const Ctx = createContext<Api | null>(null);

// Gelen dosyanın biçimini doğrula; bozuk veri uygulamayı bozmasın
function gecerliMi(x: any): x is Dosya {
  return (
    x &&
    typeof x.guncelleme === "string" &&
    x.fiyatlar &&
    typeof x.fiyatlar === "object" &&
    Object.values(x.fiyatlar).every(
      (l: any) =>
        Array.isArray(l) &&
        l.every(
          (f: any) =>
            typeof f.fiyat === "number" && f.fiyat > 0 && typeof f.url === "string" && /^https:\/\//.test(f.url),
        ),
    )
  );
}

export function FiyatProvider({ children }: { children: ReactNode }) {
  const [kayit, setKayit] = useState<Kayit | null>(null);
  const [durum, setDurum] = useState<FiyatDurum>(ADRES ? "yukleniyor" : "kapali");

  const indir = useCallback(async () => {
    if (!ADRES) return;
    setDurum("yukleniyor");
    const iptal = new AbortController();
    const zaman = setTimeout(() => iptal.abort(), 10000);
    try {
      // Önbelleği aşmak için başlık değil adres parametresi: "Cache-Control" başlığı web'de
      // CORS ön kontrolüne takılıyor (raw.githubusercontent izin vermiyor), telefonda fark etmez.
      const url = `${ADRES}${ADRES.includes("?") ? "&" : "?"}t=${Date.now()}`;
      const r = await fetch(url, { signal: iptal.signal });
      const j = await r.json();
      if (!gecerliMi(j)) throw new Error("geçersiz fiyat dosyası");
      const yeni = { dosya: j, indirilme: Date.now() };
      setKayit(eskiIsaretle(yeni));
      setDurum("hazir");
      AsyncStorage.setItem(ONBELLEK, JSON.stringify(yeni)).catch(() => {});
    } catch {
      setDurum((d) => (d === "hazir" ? d : "hata")); // önbellek varsa onu göstermeye devam et
    } finally {
      clearTimeout(zaman);
    }
  }, []);

  useEffect(() => {
    (async () => {
      let k: Kayit | null = null;
      try {
        const s = await AsyncStorage.getItem(ONBELLEK);
        if (s) {
          k = JSON.parse(s);
          if (k && gecerliMi(k.dosya)) {
            setKayit(eskiIsaretle(k));
            setDurum("hazir");
          } else k = null;
        }
      } catch {}
      if (!k || Date.now() - k.indirilme > TAZELIK_MS) await indir();
    })();
  }, [indir]);

  // Önce katalog kimliği (surum 2), yoksa eski malzeme kimliği (surum 1 dosyası)
  const teklifler = useCallback(
    (m: Malzeme) => (m.kid && kayit?.dosya.fiyatlar[m.kid]) || kayit?.dosya.fiyatlar[m.id] || [],
    [kayit],
  );
  // En ucuz teklif kimlik başına bir kez hesaplanır (her çağrıda dizi kopyalayıp sıralamak yerine)
  const enUcuzHarita = useMemo(() => {
    const h = new Map<string, Fiyat>();
    for (const [k, l] of Object.entries(kayit?.dosya.fiyatlar ?? {})) {
      let e: Fiyat | undefined;
      for (const f of l) if (!e || f.fiyat < e.fiyat) e = f;
      if (e) h.set(k, e);
    }
    return h;
  }, [kayit]);

  // Fonksiyonlar kayıt değişmedikçe aynı kalır: ekranlardaki useMemo/memo gerçekten işe yarar
  const api = useMemo<Api>(() => {
    const enUcuz = (m: Malzeme) => (m.kid && enUcuzHarita.get(m.kid)) || enUcuzHarita.get(m.id);
    return {
      durum,
      guncelleme: kayit ? fiyatTarihi(kayit.dosya) : null,
      eskiMi: !!kayit?.eski,
      teklifler,
      enUcuz,
      baglantilar: (m: Malzeme): Baglanti[] => {
        const b = kayit?.dosya.baglantilar;
        const l = (m.kid && b?.[m.kid]) || b?.[m.id] || [];
        // Bozuk veri uygulamayı bozmasın: yalnız https bağlantıları
        return Array.isArray(l) ? l.filter((x) => x && typeof x.magaza === "string" && /^https:\/\//.test(x.url)) : [];
      },
      maliyet: (p) => {
        const sarf = p.malzemeler.filter((m) => !m.arac && !m.evde);
        const fiyatli = sarf.filter((m) => enUcuz(m));
        return {
          toplam: fiyatli.reduce((t, m) => t + enUcuz(m)!.fiyat, 0),
          fiyatliSayi: fiyatli.length,
          tumu: sarf.length,
          alet: p.malzemeler.filter((m) => m.arac).reduce((t, m) => t + (enUcuz(m)?.fiyat ?? 0), 0),
        };
      },
      projeTarih: (p) => {
        const tarih = projeFiyatTarihi(p, enUcuz);
        const eski = !!(tarih && kayit?.bakis && kayit.bakis - new Date(tarih).getTime() > ESKI_MS);
        return { tarih, eski };
      },
      yenile: indir,
    };
  }, [durum, kayit, teklifler, enUcuzHarita, indir]);

  return <Ctx.Provider value={api}>{children}</Ctx.Provider>;
}

export const useFiyat = () => {
  const c = useContext(Ctx);
  if (!c) throw new Error("FiyatProvider eksik");
  return c;
};

// Bağlantı açılamazsa (tarayıcı yok, bozuk adres) uygulama yakalanmamış hata vermesin
export const linkAc = (url: string) => {
  Linking.openURL(url).catch(() => {});
};

export const tarihYaz = (iso: string) => tarihDil(iso, true);
