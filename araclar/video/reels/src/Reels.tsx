// Bir projenin reels videosu: giriş → malzeme → güvenlik → adımlar → ipucu → kapanış, aralarında kısa geçiş.
import React from "react";
import { TransitionSeries, linearTiming } from "@remotion/transitions";
import { fade } from "@remotion/transitions/fade";
import { ProjeSaglayici } from "./baglam";
import { sahneSuresi } from "./ortak";
import { PROJELER } from "./projeler";
import type { ProjeTanim } from "./projeler/tip";
import { Adim, Giris, Guvenlik, Ipucu, Kapanis, Malzemeler, adimAdi } from "./sahneler";
import { FPS } from "./tema";

export const GECIS = 9; // kare

type Sahne = { ad: string; isim: string; taban: number; C: React.FC };

export function sahneler(p: ProjeTanim): Sahne[] {
  const adimlar = p.adimlar.map((_, k) => ({
    ad: adimAdi(k),
    isim: `Adım ${k + 1} ${p.veri.proje.adimlar[k].baslik}`,
    taban: 7,
    C: () => <Adim k={k} />,
  }));
  return [
    { ad: "01-giris", isim: "Giriş", taban: 5, C: Giris },
    { ad: "02-malzeme", isim: "Malzemeler", taban: 5, C: Malzemeler },
    { ad: "03-guvenlik", isim: "Güvenlik", taban: 6.5, C: Guvenlik },
    ...adimlar,
    ...(p.anlatim["90-ipucu"] ? [{ ad: "90-ipucu", isim: "İpucu", taban: 4, C: Ipucu }] : []),
    { ad: "99-kapanis", isim: "Kapanış", taban: 4.5, C: Kapanis },
  ];
}

export const toplamSure = (p: ProjeTanim) => {
  const s = sahneler(p);
  return s.reduce((t, x) => t + sahneSuresi(p.anlatim, x.ad, x.taban, FPS), 0) - GECIS * (s.length - 1);
};

export const projeBul = (id: string) => {
  const p = PROJELER.find((x) => x.id === id);
  if (!p) throw new Error(`Proje yok: ${id}`);
  return p;
};

export const Reels: React.FC<{ id: string }> = ({ id }) => {
  const proje = projeBul(id);
  return (
  <ProjeSaglayici proje={proje}>
    <TransitionSeries>
      {sahneler(proje).map((s, i) => (
        <React.Fragment key={s.ad}>
          {i > 0 ? <TransitionSeries.Transition presentation={fade()} timing={linearTiming({ durationInFrames: GECIS })} /> : null}
          <TransitionSeries.Sequence name={s.isim} durationInFrames={sahneSuresi(proje.anlatim, s.ad, s.taban, FPS)}>
            <s.C />
          </TransitionSeries.Sequence>
        </React.Fragment>
      ))}
    </TransitionSeries>
  </ProjeSaglayici>
  );
};
