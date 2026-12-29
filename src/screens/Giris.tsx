// Giriş: e-posta → e-postayla gelen kod (Supabase ayarına göre 6–8 hane) → (ilk kez) KVKK aydınlatma kaydı.
// Giriş isteğe bağlıdır (kullanıcı kararı, 29 Aralık 2026): uygulama hesapsız açılır, bu ekrana Atölyem → Hesap'tan gelinir.
// Bülten onayı İYS kaydı olana kadar kaldırıldı (18 Aralık 2026); hesap.tsx altyapısı duruyor, bulten_onay hep false.
import type { NativeStackScreenProps } from "@react-navigation/native-stack";
import { useEffect, useState } from "react";
import {
  ActivityIndicator,
  KeyboardAvoidingView,
  Platform,
  Pressable,
  ScrollView,
  Text,
  TextInput,
  View,
} from "react-native";
import { useSafeAreaInsets } from "react-native-safe-area-context";
import { Ikon, UstBaslik } from "../components";
import { linkAc } from "../fiyat";
import { epostaGecerli, useHesap } from "../hesap";
import { aktifDil, t } from "../i18n";
import { RootParams } from "../nav";
import { KVKK_URL, KVKK_URL_EN } from "../sabitler";
import { bosluk, kose, renk, stil, yazi } from "../theme";

type Adim = "eposta" | "kod" | "sifre";

export default function Giris({ navigation }: NativeStackScreenProps<RootParams, "Giris">) {
  const h = useHesap();
  const ins = useSafeAreaInsets();
  const [adim, setAdim] = useState<Adim>("eposta");
  const [eposta, setEposta] = useState("");
  const [kod, setKod] = useState("");
  const [sifre, setSifre] = useState("");
  const [istek, setIstek] = useState(false);
  const [hata, setHata] = useState<string | null>(null);
  const profilAdimi = h.durum === "profilYok";
  // Kod doğrulandıktan sonra profil gelene kadar da düğme meşgul kalır
  const mesgul = istek || h.durum === "yukleniyor";

  // Giriş tamamlanınca geldiği ekrana döner
  useEffect(() => {
    if (h.durum === "hazir") navigation.goBack();
  }, [h.durum, navigation]);

  const calistir = async (is: () => Promise<void>, hataMetni: string) => {
    setHata(null);
    setIstek(true);
    try {
      await is();
    } catch {
      setHata(t(hataMetni));
    } finally {
      setIstek(false);
    }
  };

  const kodGonder = () =>
    calistir(async () => {
      if (!epostaGecerli(eposta)) throw new Error("gecersiz");
      await h.kodGonder(eposta);
      setKod("");
      setAdim("kod");
    }, "Kod gönderilemedi. E-posta adresini ve internet bağlantını kontrol et.");

  const kodDogrula = () =>
    calistir(async () => {
      await h.kodDogrula(eposta, kod, false);
    }, "Kod hatalı ya da süresi dolmuş. Yeni kod iste.");

  const sifreIleGir = () =>
    calistir(async () => {
      await h.sifreIleGiris(eposta, sifre, false);
    }, "E-posta veya şifre hatalı.");

  const profilTamamla = () => calistir(() => h.profilOlustur(false), "Kaydedilemedi. İnternet bağlantını kontrol et.");

  const kvkkAc = () => linkAc(aktifDil() === "en" ? KVKK_URL_EN : KVKK_URL);

  const Onaylar = (
    <View style={{ gap: bosluk.m }}>
      <Text style={yazi.kucuk}>
        {t("Devam ederek kişisel verilerinin işlenmesine ilişkin")}{" "}
        <Text accessibilityRole="link" onPress={kvkkAc} style={s.link}>
          {t("KVKK Aydınlatma Metni")}
        </Text>
        {t("'ni okuduğunu kabul edersin.")}
      </Text>
    </View>
  );

  return (
    <KeyboardAvoidingView style={{ flex: 1, backgroundColor: renk.arkaPlan }} behavior={Platform.OS === "ios" ? "padding" : undefined}>
      <ScrollView
        keyboardShouldPersistTaps="handled"
        contentContainerStyle={{
          padding: bosluk.l,
          paddingTop: ins.top + bosluk.l,
          paddingBottom: bosluk.xxl + ins.bottom,
          gap: bosluk.l,
        }}
      >
        <UstBaslik baslik={profilAdimi ? t("Son bir adım") : t("Giriş yap")} geri={navigation.goBack} />

        {profilAdimi ? (
          <>
            <Text style={yazi.govde}>{t("Hesabını tamamlamak için devam et.")}</Text>
            {Onaylar}
            <Buton yazi={t("Devam et")} bas={profilTamamla} mesgul={mesgul} />
          </>
        ) : adim === "eposta" || adim === "sifre" ? (
          <>
            <Text style={yazi.govde}>
              {adim === "sifre"
                ? t("Test hesabı için e-posta ve şifreni gir.")
                : t("Hesap isteğe bağlıdır; uygulamayı girişsiz de kullanabilirsin. E-posta adresini yaz, sana bir giriş kodu göndereceğiz; şifre gerekmez.")}
            </Text>
            <TextInput
              accessibilityLabel={t("E-posta adresi")}
              placeholder={t("E-posta adresi")}
              placeholderTextColor={renk.yaziIkincil}
              value={eposta}
              onChangeText={setEposta}
              autoCapitalize="none"
              autoComplete="email"
              keyboardType="email-address"
              textContentType="emailAddress"
              style={s.girdi}
            />
            {adim === "sifre" && (
              <TextInput
                accessibilityLabel={t("Şifre")}
                placeholder={t("Şifre")}
                placeholderTextColor={renk.yaziIkincil}
                value={sifre}
                onChangeText={setSifre}
                secureTextEntry
                style={s.girdi}
              />
            )}
            {Onaylar}
            {adim === "sifre" ? (
              <Buton yazi={t("Giriş yap")} bas={sifreIleGir} mesgul={mesgul} kapali={!eposta || !sifre} />
            ) : (
              <Buton yazi={t("Kod gönder")} bas={kodGonder} mesgul={mesgul} kapali={!epostaGecerli(eposta)} />
            )}
            <Pressable onPress={() => setAdim(adim === "sifre" ? "eposta" : "sifre")} hitSlop={8}>
              <Text style={[yazi.kucuk, { textAlign: "center" }]}>
                {adim === "sifre" ? t("Kodla giriş yap") : t("Şifreyle giriş (test hesabı)")}
              </Text>
            </Pressable>
          </>
        ) : (
          <>
            <Text style={yazi.govde}>{t("{eposta} adresine gönderilen giriş kodunu yaz.", { eposta: eposta.trim() })}</Text>
            <TextInput
              accessibilityLabel={t("Giriş kodu")}
              placeholder="123456"
              placeholderTextColor={renk.yaziIkincil}
              value={kod}
              onChangeText={(v) => setKod(v.replace(/\D/g, "").slice(0, 8))}
              keyboardType="number-pad"
              autoComplete="one-time-code"
              textContentType="oneTimeCode"
              maxLength={8}
              style={[s.girdi, s.kodGirdi]}
            />
            <Buton yazi={t("Doğrula")} bas={kodDogrula} mesgul={mesgul} kapali={kod.length < 6} />
            <View style={s.satir}>
              <Pressable onPress={kodGonder} hitSlop={8} disabled={mesgul}>
                <Text style={s.link}>{t("Kodu tekrar gönder")}</Text>
              </Pressable>
              <Pressable onPress={() => setAdim("eposta")} hitSlop={8}>
                <Text style={s.link}>{t("E-postayı değiştir")}</Text>
              </Pressable>
            </View>
            <Text style={yazi.kucuk}>{t("Kod gelmediyse istenmeyen (spam) klasörüne bak.")}</Text>
          </>
        )}

        {hata && (
          <View style={s.hata} accessibilityLiveRegion="polite">
            <Ikon name="alert-circle-outline" size={20} color={renk.tehlike} />
            <Text style={[yazi.kucuk, { flex: 1, color: renk.tehlike }]}>{hata}</Text>
          </View>
        )}
      </ScrollView>
    </KeyboardAvoidingView>
  );
}

function Buton({ yazi: y, bas, mesgul, kapali }: { yazi: string; bas: () => void; mesgul: boolean; kapali?: boolean }) {
  const pasif = mesgul || !!kapali;
  return (
    <Pressable
      accessibilityRole="button"
      accessibilityState={{ disabled: pasif, busy: mesgul }}
      disabled={pasif}
      onPress={bas}
      style={[s.btn, pasif && { opacity: 0.5 }]}
    >
      {mesgul ? <ActivityIndicator color="#fff" /> : <Text style={s.btnYazi}>{y}</Text>}
    </Pressable>
  );
}

const s = stil(() => ({
  girdi: {
    backgroundColor: renk.kart,
    borderWidth: 1,
    borderColor: renk.cizgi,
    borderRadius: kose.m,
    paddingHorizontal: bosluk.m,
    paddingVertical: 14,
    fontSize: 16,
    color: renk.yazi,
  },
  kodGirdi: { fontSize: 24, letterSpacing: 8, textAlign: "center" },
  onaySatir: { flexDirection: "row", gap: bosluk.s, alignItems: "flex-start" },
  link: { color: renk.ana, fontWeight: "700" },
  satir: { flexDirection: "row", justifyContent: "space-between" },
  btn: { backgroundColor: renk.ana, paddingVertical: bosluk.m, borderRadius: kose.m, alignItems: "center", minHeight: 50, justifyContent: "center" },
  btnYazi: { color: "#fff", fontWeight: "700", fontSize: 16 },
  hata: {
    flexDirection: "row",
    gap: bosluk.s,
    alignItems: "center",
    backgroundColor: renk.tehlikeAcik,
    borderRadius: kose.m,
    padding: bosluk.m,
  },
}));
