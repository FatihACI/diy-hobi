import type { NativeStackScreenProps } from "@react-navigation/native-stack";
import { useState } from "react";
import type { LayoutChangeEvent } from "react-native";
import { Pressable, ScrollView, Text, useWindowDimensions, View } from "react-native";
import { useSafeAreaInsets } from "react-native-safe-area-context";
import { AdimCizim, adimCizimVar, KAGIT_RENGI, KAGIT_YAZI, ProjeCizim } from "../cizimler";
import { Ikon, Rozet, tl, ZorlukRozet } from "../components";
import { GeriBildirimDugmeleri, geriBildirimAc } from "../geriBildirim";
import { linkAc, tarihYaz, useFiyat } from "../fiyat";
import { kategoriAraclari } from "../data/araclar";
import { kategoriBul } from "../data/kategoriler";
import { kazanilanlar, ROZETLER } from "../data/rozet";
import { projeBul } from "../data/projeler";
import { IkonAdi, Malzeme, Proje } from "../data/types";
import { RootParams } from "../nav";
import { ProjeVideo } from "../video";
import { ilerlemeAl, useStore } from "../store";
import { bosluk, golge, kose, renk, yazi, stil } from "../theme";
import { sureDil, t, tarihDil, tn, yasDil, yerel } from "../i18n";

type P = NativeStackScreenProps<RootParams, "Proje">;
type Sekme = "Malzemeler" | "Adımlar" | "İpuçları" | "Kod";

export default function ProjeDetay({ route, navigation }: P) {
  const p = projeBul(route.params.id);
  const k = kategoriBul(p.kategoriId);
  const ins = useSafeAreaInsets();
  const st = useStore();
  const [sekme, setSekme] = useState<Sekme>("Malzemeler");
  const sekmeler: Sekme[] = p.kod
    ? ["Malzemeler", "Adımlar", "İpuçları", "Kod"]
    : ["Malzemeler", "Adımlar", "İpuçları"];

  const biten = st.bitenAdimlar[p.id] ?? [];
  const ilerleme = biten.length / p.adimlar.length;
  const fav = st.favoriMi(p.id);
  // "Evde bulunur" kalemler (su, karton, makas…) alışveriş listesine girmez
  const alinacaklar = p.malzemeler.filter((m) => !m.evde);
  const hepsiListede = alinacaklar.every((m) => st.liste[m.kid!] || st.bendeMi(m.kid!));
  // Kullanıcıya özel: "bende var" işaretlenenler hariç, eksikleri almanın maliyeti (alet + sarf)
  const fy = useFiyat();
  const maliyet = fy.maliyet(p);
  const eksikler = p.malzemeler.filter((m) => !st.bendeMi(m.kid!));
  const sanaMaliyet = eksikler.reduce((t, m) => t + (fy.enUcuz(m)?.fiyat ?? 0), 0);
  const bendeSayi = p.malzemeler.length - eksikler.length;
  const araclar = kategoriAraclari(p.kategoriId, p.id);
  const tamam = st.tamamlandiMi(p.id);

  return (
    <View style={{ flex: 1, backgroundColor: renk.arkaPlan }}>
      <ScrollView contentContainerStyle={{ paddingBottom: 120 }}>
        {/* Kapak */}
        <View style={[s.kapak, { paddingTop: ins.top + bosluk.s, borderTopColor: k.renkler[0] }]}>
          <View style={s.ustBar}>
            <Pressable
              accessibilityLabel={t("Geri")}
              accessibilityRole="button"
              onPress={navigation.goBack}
              style={s.yuvarlak}
              hitSlop={10}
            >
              <Ikon name="arrow-left" size={22} color={KAGIT_YAZI} />
            </Pressable>
            <Pressable
              accessibilityLabel={fav ? t("Favorilerden çıkar") : t("Favorilere ekle")}
              accessibilityRole="button"
              onPress={() => st.favoriDegistir(p.id)}
              style={s.yuvarlak}
              hitSlop={10}
            >
              <Ikon name={fav ? "heart" : "heart-outline"} size={22} color={fav ? "#DC2626" : KAGIT_YAZI} />
            </Pressable>
          </View>
          <View style={{ alignItems: "center", marginTop: -bosluk.l }}>
            <ProjeCizim id={p.id} boyut={210} />
          </View>
        </View>

        {/* Başlık kartı */}
        <View style={s.baslikKart}>
          <Text style={[yazi.kucuk, { color: k.renkler[0], fontWeight: "700" }]}>
            {k.ad.toLocaleUpperCase(yerel())}
          </Text>
          <Text style={[yazi.dev, { fontSize: 24 }]}>{p.ad}</Text>
          <Text style={[yazi.govde, { color: renk.yaziIkincil }]}>{p.ozet}</Text>
          <View style={s.bilgiSatir}>
            <Bilgi ikon="signal-cellular-2" etiket={t("Zorluk")}>
              <ZorlukRozet z={p.zorluk} />
            </Bilgi>
            <Bilgi ikon="clock-outline" etiket={t("Süre")}>
              <Text style={s.bilgiDeger}>{sureDil(p.sure)}</Text>
            </Bilgi>
            <Bilgi ikon="cash" etiket={t("Malzeme")}>
              <Text style={s.bilgiDeger}>
                {maliyet.fiyatliSayi ? (maliyet.fiyatliSayi < maliyet.tumu ? "≥ " : "") + tl(maliyet.toplam) : "—"}
              </Text>
            </Bilgi>
          </View>
          <View style={{ flexDirection: "row", gap: 6, flexWrap: "wrap" }}>
            {tamam && <Rozet ikon="trophy" metin={t("Yaptım")} fg={renk.basari} bg={renk.basariAcik} />}
            {p.altin && (
              <Rozet ikon="star" metin={t("Seçkin proje: ayrıntılı anlatım")} fg={renk.vurgu} bg={renk.vurguAcik} />
            )}
            {p.yas && <Rozet ikon="account-child" metin={yasDil(p.yas)} fg={renk.ana} bg={renk.anaAcik} />}
          </View>
        </View>

        {/* Sekmeler */}
        <View style={s.sekmeler} accessibilityRole="tablist">
          {sekmeler.map((x) => (
            <Pressable
              key={x}
              accessibilityRole="tab"
              accessibilityState={{ selected: sekme === x }}
              onPress={() => setSekme(x)}
              style={[s.sekme, sekme === x && s.sekmeAktif]}
            >
              <Text style={[s.sekmeYazi, sekme === x && { color: renk.yazi }]}>{t(x)}</Text>
            </Pressable>
          ))}
        </View>

        <View style={{ paddingHorizontal: bosluk.l }}>
          {sekme === "Malzemeler" && (
            <>
              {(p.zorluk === "Zor" || !!p.yas) && p.guvenlik.length > 0 && (
                <Pressable
                  accessibilityRole="button"
                  onPress={() => setSekme("Adımlar")}
                  style={[s.fiyatNot, { backgroundColor: renk.tehlikeAcik, marginTop: 0, marginBottom: bosluk.l }]}
                >
                  <Ikon name="shield-alert-outline" size={18} color={renk.tehlike} />
                  <Text style={[yazi.kucuk, { flex: 1, color: renk.tehlike }]}>
                    {tn("{n} güvenlik notu var. Malzeme almadan önce okumanı öneririz ›", p.guvenlik.length)}
                  </Text>
                </Pressable>
              )}
              {araclar.map((a) => (
                <Pressable
                  key={a.id}
                  accessibilityRole="button"
                  onPress={() => navigation.navigate("Arac", { id: a.id })}
                  style={s.aracKisayol}
                >
                  <Ikon name={a.ikon} size={18} color={renk.ana} />
                  <Text style={{ flex: 1, color: renk.yazi, fontWeight: "600" }}>
                    {t("Hesapla: {ad}", { ad: t(a.ad) })}
                  </Text>
                  <Ikon name="chevron-right" size={18} color={renk.yaziIkincil} />
                </Pressable>
              ))}
              <MalzemeGrup baslik={t("Malzemeler")} liste={p.malzemeler.filter((m) => !m.arac)} />
              <MalzemeGrup baslik={t("Aletler")} liste={p.malzemeler.filter((m) => m.arac)} />
              {bendeSayi > 0 && sanaMaliyet > 0 && (
                <View style={[s.fiyatNot, { backgroundColor: renk.anaAcik }]}>
                  <Ikon name="home-heart" size={18} color={renk.ana} />
                  <Text style={[yazi.kucuk, { flex: 1, color: renk.ana }]}>
                    {tn("{n} kalem sende var. Eksikleri almak: ≈ {tutar}", bendeSayi, { tutar: tl(sanaMaliyet) })}
                  </Text>
                </View>
              )}
              <FiyatNotu alet={maliyet.alet} p={p} />
            </>
          )}

          {sekme === "Adımlar" && (
            <>
              {/* Güvenlik notları adımlardan önce: kullanıcı işe başlamadan görmeli, ayrı sekmede kaybolmamalı */}
              <Kutu
                ikon="shield-alert-outline"
                baslik={t("Başlamadan önce: güvenlik")}
                fg={renk.tehlike}
                bg={renk.tehlikeAcik}
                satirlar={p.guvenlik}
              />
              <View style={s.ilerlemeKart}>
                <Text style={yazi.altBaslik}>
                  {t("{a} / {b} adım tamamlandı", { a: biten.length, b: p.adimlar.length })}
                </Text>
                <View style={s.ilerlemeBar}>
                  <View style={[s.ilerlemeDolu, { width: `${ilerleme * 100}%`, backgroundColor: k.renkler[0] }]} />
                </View>
              </View>
              {p.adimlar.map((a, i) => {
                const ok = biten.includes(i);
                return (
                  <Pressable
                    key={i}
                    accessibilityRole="checkbox"
                    accessibilityState={{ checked: ok }}
                    accessibilityLabel={t("Adım {n}: {baslik}", { n: i + 1, baslik: a.baslik })}
                    onPress={() => st.adimDegistir(p.id, i)}
                    style={[s.adim, ok && { opacity: 0.6 }]}
                  >
                    {adimCizimVar(p.id, i) && <AdimSahne projeId={p.id} sira={i} />}
                    <View style={s.adimSatir}>
                      <View style={[s.adimNo, { backgroundColor: ok ? renk.basari : k.renkler[0] }]}>
                        {ok ? <Ikon name="check" size={16} color="#fff" /> : <Text style={s.adimNoYazi}>{i + 1}</Text>}
                      </View>
                      <View style={{ flex: 1, gap: 4 }}>
                        <Text style={[yazi.altBaslik, ok && { textDecorationLine: "line-through" }]}>{a.baslik}</Text>
                        <Text style={yazi.govde}>{a.aciklama}</Text>
                        {a.sure && (
                          <View style={s.adimSure}>
                            <Ikon name="clock-outline" size={12} color={renk.yaziIkincil} />
                            <Text style={yazi.kucuk}>{sureDil(a.sure)}</Text>
                          </View>
                        )}
                        {a.kontrol && (
                          <View style={s.kontrol}>
                            <Ikon name="check-decagram-outline" size={16} color={renk.basari} />
                            <Text style={[yazi.kucuk, { flex: 1, color: renk.yazi }]}>
                              <Text style={{ fontWeight: "700", color: renk.basari }}>{t("Doğru mu?")} </Text>
                              {a.kontrol}
                            </Text>
                          </View>
                        )}
                      </View>
                    </View>
                  </Pressable>
                );
              })}
              <ProjeVideo proje={p} />
            </>
          )}

          {sekme === "İpuçları" && (
            <>
              {!!p.sikHatalar?.length && (
                <Kutu
                  ikon="alert-circle-outline"
                  baslik={t("Sık yapılan hatalar")}
                  fg={renk.tehlike}
                  bg={renk.kart}
                  satirlar={p.sikHatalar}
                />
              )}
              <Kutu
                ikon="lightbulb-on-outline"
                baslik={t("Usta ipuçları")}
                fg={renk.uyari}
                bg={renk.uyariAcik}
                satirlar={p.ipuclari}
              />
            </>
          )}

          {sekme === "Kod" && p.kod && (
            <ScrollView horizontal style={s.kod} contentContainerStyle={{ padding: bosluk.l }}>
              <Text style={s.kodYazi} selectable>
                {p.kod}
              </Text>
            </ScrollView>
          )}

          {/* Her sekmenin sonunda: projeyi yapan kişi hangi sekmede olursa olsun bulsun */}
          <YaptimKart p={p} hepsiBitti={biten.length === p.adimlar.length} />
        </View>
      </ScrollView>

      {/* Alt aksiyon çubuğu */}
      <View style={[s.altBar, { paddingBottom: ins.bottom + bosluk.m }]}>
        <Pressable
          disabled={hepsiListede}
          onPress={() =>
            st.listeyeEkle(
              p.id,
              alinacaklar.map((m) => m.kid!),
            )
          }
          style={({ pressed }) => [
            s.anaBtn,
            { backgroundColor: hepsiListede ? renk.basari : renk.ana, opacity: pressed ? 0.9 : 1 },
          ]}
        >
          <Ikon name={hepsiListede ? "check-circle" : "cart-plus"} size={20} color="#fff" />
          <Text style={s.anaBtnYazi}>{hepsiListede ? t("Tüm malzemeler listede") : t("Malzemeleri listeye ekle")}</Text>
        </Pressable>
      </View>
    </View>
  );
}

// "Bu projeyi yaptım" + yapınca kısa kutlama ve tek dokunuşla geri bildirim
function YaptimKart({ p, hepsiBitti }: { p: Proje; hepsiBitti: boolean }) {
  const st = useStore();
  const tamam = st.tamamlandiMi(p.id);
  const [yeniRozet, setYeniRozet] = useState<string[]>([]);
  const degistir = () => {
    if (tamam) setYeniRozet([]);
    else {
      // Bu tamamlamayla kazanılacak rozetler (kutlama mesajı için)
      const once = new Set(kazanilanlar(ilerlemeAl(st)));
      const sonra = kazanilanlar(
        ilerlemeAl({ ...st, tamamlanan: { ...st.tamamlanan, [p.id]: new Date().toISOString() } }),
      );
      setYeniRozet(sonra.filter((id) => !once.has(id)).map((id) => t(ROZETLER.find((x) => x.id === id)!.ad)));
    }
    st.tamamlaDegistir(p.id);
  };

  if (!tamam)
    return (
      <View style={s.yaptimKart}>
        <Text style={yazi.altBaslik}>{t("Bitirdin mi?")}</Text>
        <Pressable
          accessibilityRole="button"
          onPress={degistir}
          style={({ pressed }) => [s.yaptimBtn, hepsiBitti && s.yaptimBtnDolu, { opacity: pressed ? 0.85 : 1 }]}
        >
          <Ikon name="trophy-outline" size={20} color={hepsiBitti ? "#fff" : renk.basari} />
          <Text style={[s.yaptimYazi, hepsiBitti && { color: "#fff" }]}>{t("Bu projeyi yaptım")}</Text>
        </Pressable>
        <Pressable
          accessibilityRole="button"
          accessibilityHint={t("E-posta uygulaman açılır")}
          onPress={() => geriBildirimAc(t("Hata veya öneri"), p)}
          hitSlop={8}
          style={{ alignSelf: "center", paddingVertical: bosluk.s }}
        >
          <Text style={{ color: renk.ana, fontWeight: "600" }}>{t("Hata bildir veya öneri yaz")}</Text>
        </Pressable>
      </View>
    );

  return (
    <View style={[s.yaptimKart, { borderColor: renk.basari }]}>
      <View style={{ flexDirection: "row", alignItems: "center", gap: bosluk.s }}>
        <Ikon name="trophy" size={24} color={renk.basari} />
        <View style={{ flex: 1 }}>
          <Text style={yazi.altBaslik}>{t("Eline sağlık!")}</Text>
          <Text style={yazi.kucuk}>{t("Bu projeyi yaptın · {tarih}", { tarih: tarihDil(st.tamamlanan[p.id]) })}</Text>
        </View>
        <Pressable
          accessibilityRole="button"
          accessibilityLabel={t("Tamamlandı işaretini geri al")}
          onPress={degistir}
          hitSlop={12}
        >
          <Text style={{ color: renk.yaziIkincil, fontWeight: "600" }}>{t("Geri al")}</Text>
        </Pressable>
      </View>
      {yeniRozet.length > 0 && (
        <View style={s.kutlama}>
          <Ikon name="party-popper" size={18} color={renk.uyari} />
          <Text style={[yazi.kucuk, { flex: 1, color: renk.yazi }]}>
            {t("Yeni rozet:")} <Text style={{ fontWeight: "700" }}>{yeniRozet.join(", ")}</Text>. {t("Atölyem'de gör.")}
          </Text>
        </View>
      )}
      <Text style={yazi.govde}>{t("Nasıl geçti? Seç, e-postayla bize yaz.")}</Text>
      <GeriBildirimDugmeleri
        proje={p}
        secenekler={[
          { ikon: "emoticon-happy-outline", konu: t("Kolay oldu") },
          { ikon: "emoticon-confused-outline", konu: t("Zorlandım") },
          { ikon: "lightbulb-on-outline", konu: t("Önerim var") },
        ]}
      />
    </View>
  );
}

function Bilgi({ ikon, etiket, children }: { ikon: IkonAdi; etiket: string; children: React.ReactNode }) {
  return (
    <View style={s.bilgi}>
      <View style={{ flexDirection: "row", alignItems: "center", gap: 4 }}>
        <Ikon name={ikon} size={14} color={renk.yaziIkincil} />
        <Text style={yazi.kucuk}>{etiket}</Text>
      </View>
      {children}
    </View>
  );
}

function MalzemeGrup({ baslik, liste }: { baslik: string; liste: Malzeme[] }) {
  const st = useStore();
  const fy = useFiyat();
  const [acik, setAcik] = useState<string | null>(null);
  // Dar ekranda (<360 dp) malzeme adı sıkışmasın: "Bende var?" yalnız ikon, "Fiyat yakında" iki satıra kırılır
  const dar = useWindowDimensions().width < 360;
  if (!liste.length) return null;
  return (
    <View style={{ marginBottom: bosluk.l }}>
      <View style={s.grupBaslik}>
        <Text style={yazi.altBaslik}>
          {baslik} ({liste.length})
        </Text>
        {liste.some((m) => fy.enUcuz(m)) && <Text style={yazi.kucuk}>{t("Örnek fiyat")}</Text>}
      </View>
      <View style={s.liste}>
        {liste.map((m, i) => {
          const teklifler = [...fy.teklifler(m)].sort((x, y) => x.fiyat - y.fiyat);
          const f = teklifler[0];
          const bag = !f && !m.evde ? fy.baglantilar(m)[0] : undefined;
          const listede = !!st.liste[m.kid!];
          const bende = st.bendeMi(m.kid!);
          const genis = acik === m.id && teklifler.length > 1;
          return (
            <View key={m.id} style={i > 0 && s.ayrac}>
              <Pressable style={s.malzeme} disabled={teklifler.length < 2} onPress={() => setAcik(genis ? null : m.id)}>
                <View style={{ flex: 1, opacity: bende ? 0.55 : 1 }}>
                  <Text style={[yazi.govde, { fontWeight: "600" }, bende && { textDecorationLine: "line-through" }]}>
                    {m.ad}
                  </Text>
                  <Text style={yazi.kucuk}>
                    {m.miktar}
                    {teklifler.length > 1 ? ` · ${tn("{n} mağaza", teklifler.length)} ${genis ? "▴" : "▾"}` : ""}
                  </Text>
                </View>
                {f ? (
                  <Pressable onPress={() => linkAc(f.url)} style={{ alignItems: "flex-end" }} hitSlop={6}>
                    <Text style={s.fiyat}>{tl(f.fiyat)}</Text>
                    <Text style={s.magaza}>{f.magaza} ›</Text>
                  </Pressable>
                ) : bag ? (
                  <Pressable onPress={() => linkAc(bag.url)} style={{ alignItems: "flex-end" }} hitSlop={6}>
                    <Text style={[yazi.kucuk, { fontStyle: "italic" }]}>{t("Mağazada gör")}</Text>
                    <Text style={s.magaza}>{bag.magaza} ›</Text>
                  </Pressable>
                ) : (
                  <Text style={[yazi.kucuk, { fontStyle: "italic", textAlign: "right", maxWidth: dar ? 64 : 96 }]}>
                    {m.evde ? t("Evde bulunur") : t("Fiyat yakında")}
                  </Text>
                )}
                <Pressable
                  accessibilityRole="checkbox"
                  accessibilityState={{ checked: bende }}
                  accessibilityLabel={t("{ad}: bende var", { ad: m.ad })}
                  onPress={() => st.bendeDegistir(m.kid!)}
                  hitSlop={8}
                  style={[s.bendeBtn, bende && { backgroundColor: renk.anaAcik, borderColor: renk.ana }]}
                >
                  <Ikon
                    name={bende ? "home-heart" : listede ? "cart-check" : "home-outline"}
                    size={16}
                    color={bende ? renk.ana : listede ? renk.basari : renk.yaziIkincil}
                  />
                  {!dar && (
                    <Text style={[s.bendeYazi, bende && { color: renk.ana }]}>
                      {bende ? t("Bende") : t("Bende var?")}
                    </Text>
                  )}
                </Pressable>
              </Pressable>
              {genis &&
                teklifler.slice(1).map((tk) => (
                  <Pressable key={tk.magaza} onPress={() => linkAc(tk.url)} style={s.teklif}>
                    <Text style={[yazi.kucuk, { flex: 1 }]}>{tk.magaza}</Text>
                    <Text style={{ fontWeight: "700", color: renk.yazi }}>{tl(tk.fiyat)}</Text>
                    <Ikon name="open-in-new" size={14} color={renk.yaziIkincil} />
                  </Pressable>
                ))}
            </View>
          );
        })}
      </View>
    </View>
  );
}

function FiyatNotu({ alet, p }: { alet: number; p: Proje }) {
  const fy = useFiyat();
  // Tarih: bu projede gösterilen fiyatların en eskisi (her gün güncellenen tek bir feed tümünü "taze" göstermesin)
  const pt = fy.projeTarih(p);
  let metin = t(
    "Fiyatlar örnektir: her malzeme için güvenilir bir mağazadaki uygun bir ürünün fiyatı gösterilir. Daha ucuzu veya pahalısı bulunabilir. Üstteki malzeme maliyeti yalnızca sarf malzemeleri kapsar ve her kalemden bir paket alındığını varsayar; kargo hariçtir.",
  );
  if (alet > 0) metin += "\n" + t("Elinde olmayan aletler için ek: yaklaşık {tutar}.", { tutar: tl(alet) });
  // Amazon Ortaklar Programı açıklaması (zorunlu)
  metin += "\n" + t("Bir Amazon Ortağı olarak Protyp, uygun alışverişlerden kazanç elde eder.");
  let renkNot: string = renk.yaziIkincil;
  if (fy.durum === "kapali") metin = t("Fiyat servisi henüz bağlanmadı. Fiyatlar yakında burada görünecek.");
  else if (fy.durum === "yukleniyor" && !fy.guncelleme) metin = t("Fiyatlar yükleniyor…");
  else if (fy.durum === "hata" && !fy.guncelleme) metin = t("Fiyatlara ulaşılamadı. İnternet bağlantını kontrol et.");
  else if (pt.tarih) {
    metin += "\n" + t("Son güncelleme: {tarih}.", { tarih: tarihYaz(pt.tarih) });
    if (pt.eski) {
      metin += " " + t("Fiyatlar bir haftadan eski; mağazada değişmiş olabilir.");
      renkNot = renk.uyari;
    }
  }
  return (
    <View style={s.fiyatNot}>
      <Ikon name="information-outline" size={18} color={renkNot} />
      <Text style={[yazi.kucuk, { flex: 1, color: renkNot }]}>{metin}</Text>
      {fy.durum === "hata" && (
        <Pressable onPress={fy.yenile} hitSlop={8}>
          <Text style={{ color: renk.ana, fontWeight: "700" }}>{t("Tekrar dene")}</Text>
        </Pressable>
      )}
    </View>
  );
}

function Kutu({
  ikon,
  baslik,
  fg,
  bg,
  satirlar,
}: {
  ikon: IkonAdi;
  baslik: string;
  fg: string;
  bg: string;
  satirlar: string[];
}) {
  return (
    <View style={[s.kutu, { backgroundColor: bg }]}>
      <View style={{ flexDirection: "row", alignItems: "center", gap: 8, marginBottom: bosluk.s }}>
        <Ikon name={ikon} size={20} color={fg} />
        <Text style={[yazi.altBaslik, { color: fg }]}>{baslik}</Text>
      </View>
      {satirlar.map((t, i) => (
        <View key={i} style={{ flexDirection: "row", gap: 8, marginTop: 6 }}>
          <Text style={{ color: fg, fontWeight: "700" }}>•</Text>
          <Text style={[yazi.govde, { flex: 1 }]}>{t}</Text>
        </View>
      ))}
    </View>
  );
}

const s = stil(() => ({
  adimSure: { flexDirection: "row", alignItems: "center", gap: 4, marginTop: 2 },
  kontrol: {
    flexDirection: "row",
    gap: 6,
    alignItems: "flex-start",
    backgroundColor: renk.basariAcik,
    borderRadius: kose.s,
    padding: bosluk.s,
    marginTop: 4,
  },
  bendeBtn: {
    flexDirection: "row",
    alignItems: "center",
    gap: 3,
    paddingHorizontal: 6,
    paddingVertical: 4,
    borderRadius: 12,
    borderWidth: 1,
    borderColor: renk.cizgi,
  },
  bendeYazi: { fontSize: 10, fontWeight: "600", color: renk.yaziIkincil },
  kapak: { paddingHorizontal: bosluk.l, paddingBottom: 40, backgroundColor: KAGIT_RENGI, borderTopWidth: 4 },
  ustBar: { flexDirection: "row", justifyContent: "space-between" },
  yuvarlak: {
    width: 40,
    height: 40,
    borderRadius: 20,
    backgroundColor: "#fff",
    borderWidth: 1,
    borderColor: renk.kagitCizgi,
    alignItems: "center",
    justifyContent: "center",
  },
  baslikKart: {
    backgroundColor: renk.kart,
    marginHorizontal: bosluk.l,
    marginTop: -32,
    borderRadius: kose.l,
    padding: bosluk.l,
    gap: bosluk.s,
    ...golge,
  },
  bilgiSatir: {
    flexDirection: "row",
    borderTopWidth: 1,
    borderColor: renk.cizgi,
    paddingTop: bosluk.m,
    marginTop: bosluk.xs,
  },
  bilgi: { flex: 1, gap: 6 },
  bilgiDeger: { fontSize: 14, fontWeight: "700", color: renk.yazi },
  sekmeler: { flexDirection: "row", margin: bosluk.l, backgroundColor: renk.yuzey2, borderRadius: kose.m, padding: 4 },
  sekme: { flex: 1, paddingVertical: 10, borderRadius: kose.s, alignItems: "center" },
  sekmeAktif: { backgroundColor: renk.kart, ...golge },
  sekmeYazi: { fontWeight: "600", color: renk.yaziIkincil, fontSize: 13 },
  liste: { backgroundColor: renk.kart, borderRadius: kose.m, ...golge },
  malzeme: { flexDirection: "row", alignItems: "center", gap: bosluk.m, padding: bosluk.m },
  teklif: {
    flexDirection: "row",
    alignItems: "center",
    gap: bosluk.s,
    paddingHorizontal: bosluk.m,
    paddingVertical: 10,
    marginLeft: bosluk.m,
    borderTopWidth: 1,
    borderColor: renk.cizgi,
  },
  ayrac: { borderTopWidth: 1, borderColor: renk.cizgi },
  fiyat: { fontWeight: "800", color: renk.basari, fontSize: 15 },
  magaza: { color: renk.bilgi, fontSize: 12 },
  fiyatNot: { flexDirection: "row", gap: 8, alignItems: "flex-start" },
  ilerlemeKart: {
    backgroundColor: renk.kart,
    borderRadius: kose.m,
    padding: bosluk.m,
    gap: bosluk.s,
    marginBottom: bosluk.m,
    ...golge,
  },
  ilerlemeBar: { height: 8, borderRadius: 4, backgroundColor: renk.cizgi, overflow: "hidden" },
  ilerlemeDolu: { height: 8, borderRadius: 4 },
  grupBaslik: {
    flexDirection: "row",
    justifyContent: "space-between",
    alignItems: "center",
    marginBottom: bosluk.s,
  },
  yaptimKart: {
    backgroundColor: renk.kart,
    borderRadius: kose.l,
    borderWidth: 1,
    borderColor: renk.cizgi,
    padding: bosluk.l,
    gap: bosluk.m,
    marginTop: bosluk.xl,
  },
  yaptimBtn: {
    flexDirection: "row",
    alignItems: "center",
    justifyContent: "center",
    gap: 8,
    minHeight: 48,
    borderRadius: kose.m,
    borderWidth: 1.5,
    borderColor: renk.basari,
  },
  yaptimBtnDolu: { backgroundColor: renk.basari },
  yaptimYazi: { color: renk.basari, fontWeight: "700", fontSize: 16 },
  kutlama: {
    flexDirection: "row",
    alignItems: "center",
    gap: 6,
    backgroundColor: renk.uyariAcik,
    borderRadius: kose.s,
    padding: bosluk.s,
  },
  aracKisayol: {
    flexDirection: "row",
    alignItems: "center",
    gap: bosluk.s,
    backgroundColor: renk.kart,
    borderRadius: kose.m,
    padding: bosluk.m,
    marginBottom: bosluk.l,
    borderWidth: 1,
    borderColor: renk.cizgi,
  },
  adim: {
    gap: bosluk.m,
    backgroundColor: renk.kart,
    borderRadius: kose.m,
    padding: bosluk.m,
    marginBottom: bosluk.s,
    ...golge,
  },
  adimSatir: { flexDirection: "row", gap: bosluk.m },
  sahne: { backgroundColor: KAGIT_RENGI, borderRadius: kose.s, overflow: "hidden", alignItems: "center" },
  adimNo: { width: 30, height: 30, borderRadius: 15, alignItems: "center", justifyContent: "center" },
  adimNoYazi: { color: "#fff", fontWeight: "800" },
  kutu: { borderRadius: kose.m, padding: bosluk.l, marginBottom: bosluk.m },
  kod: { backgroundColor: "#0F172A", borderRadius: kose.m },
  kodYazi: { color: "#E2E8F0", fontFamily: "monospace", fontSize: 12, lineHeight: 18 },
  altBar: {
    position: "absolute",
    left: 0,
    right: 0,
    bottom: 0,
    backgroundColor: renk.kart,
    paddingHorizontal: bosluk.l,
    paddingTop: bosluk.m,
    borderTopWidth: 1,
    borderColor: renk.cizgi,
  },
  anaBtn: {
    height: 52,
    borderRadius: kose.m,
    flexDirection: "row",
    alignItems: "center",
    justifyContent: "center",
    gap: 8,
  },
  anaBtnYazi: { color: "#fff", fontWeight: "700", fontSize: 16 },
}));

// Adım kartının üstündeki karakalem sahne: kart genişliğine göre ölçeklenir
function AdimSahne({ projeId, sira }: { projeId: string; sira: number }) {
  const [en, setEn] = useState(0);
  return (
    <View
      style={s.sahne}
      onLayout={(e: LayoutChangeEvent) => setEn(Math.round(e.nativeEvent.layout.width))}
      accessible
      accessibilityLabel={t("Adım {n} çizimi", { n: sira + 1 })}
    >
      {en > 0 && <AdimCizim projeId={projeId} sira={sira} genislik={en} />}
    </View>
  );
}
