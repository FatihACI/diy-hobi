// Hesap: isteğe bağlı e-posta girişi (6 haneli kod), KVKK aydınlatma kaydı, isteğe bağlı bülten onayı, çıkış ve hesap silme.
// Veri: Supabase "profiller" + "onay_kayitlari" tabloları (RLS: herkes yalnız kendi satırını görür).
import AsyncStorage from "@react-native-async-storage/async-storage";
import type { Session } from "@supabase/supabase-js";
import { createContext, ReactNode, useCallback, useContext, useEffect, useMemo, useRef, useState } from "react";
import { aktifDil } from "./i18n";
import { supabase } from "./supabase";

// Metin değişirse sürüm değişir; kullanıcının hangi metni gördüğü kayda geçer
export const KVKK_SURUM = "2026-12-29";
export const BULTEN_SURUM = "2026-12-18";
const PROFIL_ONBELLEK = "protyp-profil-v1";

export type Profil = { eposta: string; bulten_onay: boolean; kvkk_surum: string };
export type HesapDurumu = "yukleniyor" | "girisYok" | "profilYok" | "hazir";

type HesapDegeri = {
  durum: HesapDurumu;
  eposta: string | null;
  profil: Profil | null;
  kodGonder: (eposta: string) => Promise<void>;
  kodDogrula: (eposta: string, kod: string, bulten: boolean) => Promise<void>;
  sifreIleGiris: (eposta: string, sifre: string, bulten: boolean) => Promise<void>;
  profilOlustur: (bulten: boolean) => Promise<void>;
  bultenDegistir: (deger: boolean) => Promise<void>;
  cikis: () => Promise<void>;
  hesabiSil: () => Promise<void>;
};

const HesapBaglam = createContext<HesapDegeri | null>(null);

export const epostaGecerli = (e: string) => /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/.test(e.trim());

// Profil + onay kayıtlarını yazar; telefona da kopyalar
async function profilYaz(id: string, eposta: string, bulten: boolean): Promise<Profil> {
  const yeni: Profil = { eposta, bulten_onay: bulten, kvkk_surum: KVKK_SURUM };
  const simdi = new Date().toISOString();
  const { error } = await supabase.from("profiller").upsert({
    id,
    ...yeni,
    dil: aktifDil(),
    kvkk_okundu_at: simdi,
    bulten_degisti_at: bulten ? simdi : null,
  });
  if (error) throw error;
  // Bülten onayı şu an sorulmuyor (İYS kaydı yok); yalnız gerçekten verilmişse kaydedilir
  await supabase.from("onay_kayitlari").insert([
    { kullanici_id: id, tur: "kvkk_aydinlatma", deger: true, metin_surum: KVKK_SURUM },
    ...(bulten ? [{ kullanici_id: id, tur: "bulten", deger: true, metin_surum: BULTEN_SURUM }] : []),
  ]);
  AsyncStorage.setItem(PROFIL_ONBELLEK, JSON.stringify({ ...yeni, id })).catch(() => {});
  return yeni;
}

export function HesapProvider({ children }: { children: ReactNode }) {
  const [oturum, setOturum] = useState<Session | null | undefined>(undefined);
  // Profil, hangi kullanıcıya ait olduğuyla birlikte tutulur (kullanıcı değişince eski profil görünmesin)
  const [kayit, setKayit] = useState<{ id: string; profil: Profil | null } | undefined>(undefined);
  // Giriş ekranında seçilen bülten tercihi: oturum açılınca profil bununla oluşturulur
  const bekleyenBulten = useRef<boolean | null>(null);

  // Oturumu dinle
  useEffect(() => {
    let canli = true;
    supabase.auth
      .getSession()
      .then(({ data }) => canli && setOturum(data.session ?? null))
      .catch(() => canli && setOturum(null));
    const { data } = supabase.auth.onAuthStateChange((_olay, s) => setOturum(s ?? null));
    return () => {
      canli = false;
      data.subscription.unsubscribe();
    };
  }, []);

  // Oturum açılınca profili getir (internet yoksa telefondaki kopya kullanılır)
  // Yalnız kullanıcı değişince yeniden getirilir (saatlik oturum yenilemesi ekranı titretmesin)
  const kullanici = oturum?.user?.id;
  const kullaniciEposta = oturum?.user?.email ?? "";
  const profil: Profil | null | undefined = !kullanici ? null : kayit?.id === kullanici ? kayit.profil : undefined;
  const setProfil = useCallback(
    (p: Profil | null) => {
      if (kullanici) setKayit({ id: kullanici, profil: p });
    },
    [kullanici],
  );
  useEffect(() => {
    if (!kullanici) return;
    let canli = true;
    (async () => {
      const kopya = await AsyncStorage.getItem(PROFIL_ONBELLEK).catch(() => null);
      const yerel: (Profil & { id?: string }) | null = kopya ? JSON.parse(kopya) : null;
      const { data, error } = await supabase
        .from("profiller")
        .select("eposta, bulten_onay, kvkk_surum")
        .eq("id", kullanici)
        .maybeSingle();
      if (!canli) return;
      if (error) {
        // Ağ hatası: daha önce bu kullanıcı için profil kaydedildiyse devam
        setKayit({ id: kullanici, profil: yerel && yerel.id === kullanici ? yerel : null });
        return;
      }
      if (!data && bekleyenBulten.current !== null) {
        // Yeni kullanıcı: girişte seçilen tercihle profili oluştur
        const bulten = bekleyenBulten.current;
        bekleyenBulten.current = null;
        const yeni = await profilYaz(kullanici, kullaniciEposta, bulten).catch(() => null);
        if (canli) setKayit({ id: kullanici, profil: yeni });
        return;
      }
      setKayit({ id: kullanici, profil: data ?? null });
      if (data) AsyncStorage.setItem(PROFIL_ONBELLEK, JSON.stringify({ ...data, id: kullanici })).catch(() => {});
    })();
    return () => {
      canli = false;
    };
  }, [kullanici, kullaniciEposta]);

  const kodGonder = useCallback(async (eposta: string) => {
    const { error } = await supabase.auth.signInWithOtp({
      email: eposta.trim().toLowerCase(),
      options: { shouldCreateUser: true },
    });
    if (error) throw error;
  }, []);

  const kodDogrula = useCallback(async (eposta: string, kod: string, bulten: boolean) => {
    bekleyenBulten.current = bulten;
    const { error } = await supabase.auth.verifyOtp({
      email: eposta.trim().toLowerCase(),
      token: kod.trim(),
      type: "email",
    });
    if (error) {
      bekleyenBulten.current = null;
      throw error;
    }
  }, []);

  // Google Play inceleme / test hesabı için şifreli giriş (hesap panelden oluşturulur)
  const sifreIleGiris = useCallback(async (eposta: string, sifre: string, bulten: boolean) => {
    bekleyenBulten.current = bulten;
    const { error } = await supabase.auth.signInWithPassword({ email: eposta.trim().toLowerCase(), password: sifre });
    if (error) {
      bekleyenBulten.current = null;
      throw error;
    }
  }, []);

  // Oturum var ama profil yok (ör. ilk kayıt yarıda kaldı): onay ekranından çağrılır
  const profilOlustur = useCallback(
    async (bulten: boolean) => {
      const u = oturum?.user;
      if (!u) throw new Error("oturum yok");
      setProfil(await profilYaz(u.id, u.email ?? "", bulten));
    },
    [oturum, setProfil],
  );

  const bultenDegistir = useCallback(
    async (deger: boolean) => {
      const u = oturum?.user;
      if (!u || !profil) return;
      const { error } = await supabase
        .from("profiller")
        .update({ bulten_onay: deger, bulten_degisti_at: new Date().toISOString() })
        .eq("id", u.id);
      if (error) throw error;
      await supabase
        .from("onay_kayitlari")
        .insert({ kullanici_id: u.id, tur: "bulten", deger, metin_surum: BULTEN_SURUM });
      const yeni = { ...profil, bulten_onay: deger };
      setProfil(yeni);
      AsyncStorage.setItem(PROFIL_ONBELLEK, JSON.stringify({ ...yeni, id: u.id })).catch(() => {});
    },
    [oturum, profil, setProfil],
  );

  const cikis = useCallback(async () => {
    await AsyncStorage.removeItem(PROFIL_ONBELLEK).catch(() => {});
    await supabase.auth.signOut();
  }, []);

  // Hesap ve sunucudaki tüm veriler silinir (profil + onay kayıtları birlikte gider). Telefondaki listeler kalır.
  const hesabiSil = useCallback(async () => {
    const { error } = await supabase.rpc("hesabi_sil");
    if (error) throw error;
    await AsyncStorage.removeItem(PROFIL_ONBELLEK).catch(() => {});
    await supabase.auth.signOut({ scope: "local" });
  }, []);

  const durum: HesapDurumu =
    oturum === undefined || (oturum && profil === undefined)
      ? "yukleniyor"
      : !oturum
        ? "girisYok"
        : !profil
          ? "profilYok"
          : "hazir";

  const deger = useMemo<HesapDegeri>(
    () => ({
      durum,
      eposta: oturum?.user?.email ?? null,
      profil: profil ?? null,
      kodGonder,
      kodDogrula,
      sifreIleGiris,
      profilOlustur,
      bultenDegistir,
      cikis,
      hesabiSil,
    }),
    [durum, oturum, profil, kodGonder, kodDogrula, sifreIleGiris, profilOlustur, bultenDegistir, cikis, hesabiSil],
  );
  return <HesapBaglam.Provider value={deger}>{children}</HesapBaglam.Provider>;
}

export function useHesap() {
  const d = useContext(HesapBaglam);
  if (!d) throw new Error("useHesap HesapProvider içinde kullanılmalı");
  return d;
}
