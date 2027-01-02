import { useMemo, useState } from "react";
import { FlatList, Pressable, ScrollView, Text, View } from "react-native";
import { useSafeAreaInsets } from "react-native-safe-area-context";
import { Arama, Bolum, Bos, Ikon, KategoriKart, ProjeKart } from "../components";
import { KATEGORILER } from "../data/kategoriler";
import { projeAra } from "../data/ara";
import { kategoriProjeleri, PROJELER, sonEklenenler } from "../data/projeler";
import { linkAc } from "../fiyat";
import { useNav } from "../nav";
import { GIZLILIK_URL, GIZLILIK_URL_EN } from "../sabitler";
import { bosluk, renk, yazi, stil } from "../theme";
import { aktifDil, t, tn } from "../i18n";

const SAYFA = 30;

// "Yeni başlayanlar için": her gün farklı 5 kolay proje (hep aynı 5 proje görünmesin)
const KOLAYLAR = PROJELER.filter((p) => p.zorluk === "Kolay");
// Altın 40: ayrıntılı anlatımlı projeler. Hepsi listelenir, her gün farklı projeyle başlar
const SECKINLER = PROJELER.filter((p) => p.altin);
const gunSayisi = () => Math.floor(Date.now() / 86400000);
function gununSeckinleri() {
  const bas = (gunSayisi() * 3) % SECKINLER.length;
  return [...SECKINLER.slice(bas), ...SECKINLER.slice(0, bas)];
}
function gununKolaylari() {
  const gun = gunSayisi();
  const bas = (gun * 5) % KOLAYLAR.length;
  return [...KOLAYLAR, ...KOLAYLAR].slice(bas, bas + 5);
}

export default function Kesfet() {
  const nav = useNav();
  const ust = useSafeAreaInsets().top;
  const [q, setQ] = useState("");

  const sonuc = useMemo(() => projeAra(q), [q]);
  // Tek harfte ~400 kart (her biri SVG çizim) birden çizilmesin: 30'ar 30'ar göster
  const [limit, setLimit] = useState(SAYFA);
  const ara = (t: string) => {
    setQ(t);
    setLimit(SAYFA);
  };

  const [seckinler] = useState(gununSeckinleri);
  const [onecikan] = useState(gununKolaylari);
  const yeni = useMemo(() => sonEklenenler(6), []);

  return (
    <ScrollView
      style={{ backgroundColor: renk.arkaPlan }}
      contentContainerStyle={{ paddingTop: ust + bosluk.l, paddingBottom: bosluk.xxl }}
    >
      <View style={s.yatayPad}>
        <Text style={s.selam}>{t("Bugün ne yapıyoruz?")}</Text>
        <Text style={yazi.dev}>Protyp</Text>
        <View style={{ height: bosluk.l }} />
        <Arama deger={q} degis={ara} />
      </View>

      {q.trim() ? (
        <View style={[s.yatayPad, { gap: bosluk.m, marginTop: bosluk.l }]}>
          <Text style={yazi.kucuk}>{tn("{n} sonuç", sonuc.length)}</Text>
          {sonuc.length === 0 && (
            <Bos ikon="magnify-close" baslik={t("Sonuç yok")} metin={t("Farklı bir kelime dene.")} />
          )}
          {sonuc.slice(0, limit).map((p) => (
            <ProjeKart key={p.id} p={p} onPress={() => nav.navigate("Proje", { id: p.id })} />
          ))}
          {sonuc.length > limit && (
            <Pressable accessibilityRole="button" onPress={() => setLimit((l) => l + SAYFA)} style={s.dahaFazla}>
              <Text style={{ color: renk.ana, fontWeight: "700" }}>
                {t("Daha fazla göster ({n})", { n: sonuc.length - limit })}
              </Text>
            </Pressable>
          )}
        </View>
      ) : (
        <>
          {/* Altın 40 açılışta ilk sırada */}
          <View style={s.yatayPad}>
            <Text style={s.seckinBaslik}>{tn("{n} seçkin proje", SECKINLER.length)}</Text>
            <Text style={s.seckinAlt}>
              {t("En ayrıntılı anlatımlar: adım süreleri, kontrol noktaları ve sık yapılan hatalar.")}
            </Text>
          </View>
          <FlatList
            horizontal
            showsHorizontalScrollIndicator={false}
            data={seckinler}
            keyExtractor={(p) => p.id}
            contentContainerStyle={{ paddingHorizontal: bosluk.l, gap: bosluk.m, paddingBottom: 6 }}
            renderItem={({ item }) => (
              <ProjeKart yatay p={item} onPress={() => nav.navigate("Proje", { id: item.id })} />
            )}
          />
          <View style={s.yatayPad}>
            <Pressable
              accessibilityRole="button"
              onPress={() => nav.navigate("Bulucu")}
              style={({ pressed }) => [s.bulucu, { opacity: pressed ? 0.9 : 1 }]}
            >
              <View style={s.bulucuIkon}>
                <Ikon name="head-question-outline" size={26} color="#fff" />
              </View>
              <View style={{ flex: 1 }}>
                <Text style={[yazi.altBaslik, { color: "#fff" }]}>{t("Ne yapsam?")}</Text>
                <Text style={{ color: "rgba(255,255,255,0.9)", fontSize: 13 }}>
                  {t("4 soruyu cevapla, sana uygun projeyi bulalım")}
                </Text>
              </View>
              <Ikon name="chevron-right" size={24} color="#fff" />
            </Pressable>
            <Bolum baslik={t("Kategoriler")} />
          </View>
          <FlatList
            horizontal
            showsHorizontalScrollIndicator={false}
            data={KATEGORILER}
            keyExtractor={(k) => k.id}
            contentContainerStyle={{ paddingHorizontal: bosluk.l, gap: bosluk.m }}
            renderItem={({ item }) => (
              <KategoriKart
                k={item}
                sayi={kategoriProjeleri(item.id).length}
                onPress={() => nav.navigate("Kategori", { id: item.id })}
              />
            )}
          />

          <View style={s.yatayPad}>
            <Bolum baslik={t("Yeni başlayanlar için")} />
          </View>
          <FlatList
            horizontal
            showsHorizontalScrollIndicator={false}
            data={onecikan}
            keyExtractor={(p) => p.id}
            contentContainerStyle={{ paddingHorizontal: bosluk.l, gap: bosluk.m, paddingBottom: 6 }}
            renderItem={({ item }) => (
              <ProjeKart yatay p={item} onPress={() => nav.navigate("Proje", { id: item.id })} />
            )}
          />

          <View style={s.yatayPad}>
            <Bolum baslik={t("Son eklenenler")} />
          </View>
          <View style={[s.yatayPad, { gap: bosluk.m }]}>
            {yeni.map((p) => (
              <ProjeKart key={p.id} p={p} onPress={() => nav.navigate("Proje", { id: p.id })} />
            ))}
          </View>
        </>
      )}
      <Pressable accessibilityRole="link" onPress={() => linkAc(aktifDil() === "en" ? GIZLILIK_URL_EN : GIZLILIK_URL)} style={s.altBilgi} hitSlop={8}>
        <Text style={s.altBilgiYazi}>{t("Gizlilik politikası")}</Text>
      </Pressable>
    </ScrollView>
  );
}

const s = stil(() => ({
  yatayPad: { paddingHorizontal: bosluk.l },
  altBilgi: { alignSelf: "center", marginTop: bosluk.xl, padding: bosluk.s },
  altBilgiYazi: { color: renk.yaziIkincil, fontSize: 13, textDecorationLine: "underline" },
  dahaFazla: { alignItems: "center", paddingVertical: bosluk.m },
  bulucu: {
    flexDirection: "row",
    alignItems: "center",
    gap: bosluk.m,
    backgroundColor: renk.ana,
    borderRadius: 16,
    padding: bosluk.l,
    marginTop: bosluk.l,
  },
  bulucuIkon: {
    width: 44,
    height: 44,
    borderRadius: 22,
    backgroundColor: "rgba(255,255,255,0.2)",
    alignItems: "center",
    justifyContent: "center",
  },
  seckinBaslik: { ...yazi.baslik, marginTop: bosluk.xl },
  seckinAlt: { ...yazi.kucuk, marginTop: 2, marginBottom: bosluk.m },
  selam: { ...yazi.kucuk, fontSize: 14, marginBottom: 2 },
}));
