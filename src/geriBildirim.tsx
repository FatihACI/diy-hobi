// Geri bildirim: sunucu yok. Kullanıcının kendi e-posta uygulamasında hazır doldurulmuş bir mesaj açılır;
// ne gönderildiğini kullanıcı görür ve göndermeye kendisi karar verir.
import { Alert, Linking, Platform, Pressable, Text, View } from "react-native";
import uygulama from "../app.json";
import { Ikon } from "./components";
import type { IkonAdi, Proje } from "./data/types";
import { aktifDil, t } from "./i18n";
import { ILETISIM_EPOSTA } from "./sabitler";
import { bosluk, kose, renk, stil } from "./theme";

// konu: çevrilmiş kısa metin (ör. t("Zorlandım")). Proje kimliği dilden bağımsız olduğu için ayrıca yazılır.
export function geriBildirimAdresi(konu: string, proje?: Proje): string {
  const baslik = `Protyp: ${proje ? `${proje.ad} – ` : ""}${konu}`;
  const govde = [
    t("Mesajını buraya yaz:"),
    "",
    "",
    "",
    "---",
    ...(proje ? [`${proje.ad} (${proje.id})`] : []),
    `Protyp ${uygulama.expo.version} · ${Platform.OS} ${Platform.Version ?? ""} · ${aktifDil()}`,
  ].join("\r\n");
  return `mailto:${ILETISIM_EPOSTA}?subject=${encodeURIComponent(baslik)}&body=${encodeURIComponent(govde)}`;
}

export const geriBildirimAc = (konu: string, proje?: Proje) =>
  Linking.openURL(geriBildirimAdresi(konu, proje)).catch(() =>
    // Telefonda e-posta uygulaması yoksa sessiz kalma, adresi göster
    Alert.alert(
      t("E-posta uygulaması açılamadı"),
      t("Bize şu adresten yazabilirsin: {eposta}", { eposta: ILETISIM_EPOSTA }),
    ),
  );

export function GeriBildirimDugmeleri({
  secenekler,
  proje,
}: {
  secenekler: { ikon: IkonAdi; konu: string }[];
  proje?: Proje;
}) {
  return (
    <View style={s.satir}>
      {secenekler.map((x) => (
        <Pressable
          key={x.konu}
          accessibilityRole="button"
          accessibilityHint={t("E-posta uygulaman açılır")}
          onPress={() => geriBildirimAc(x.konu, proje)}
          style={({ pressed }) => [s.dugme, { opacity: pressed ? 0.8 : 1 }]}
        >
          <Ikon name={x.ikon} size={18} color={renk.ana} />
          <Text style={s.yazi}>{x.konu}</Text>
        </Pressable>
      ))}
    </View>
  );
}

const s = stil(() => ({
  satir: { flexDirection: "row", flexWrap: "wrap", gap: bosluk.s },
  dugme: {
    flexDirection: "row",
    alignItems: "center",
    gap: 6,
    minHeight: 44,
    paddingHorizontal: bosluk.m,
    borderRadius: kose.m,
    backgroundColor: renk.anaAcik,
  },
  yazi: { color: renk.ana, fontWeight: "700" },
}));
