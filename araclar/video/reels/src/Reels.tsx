// Epoksi Düğme reels: sahneler art arda, aralarında kısa çapraz geçiş.
import React from "react";
import { TransitionSeries, linearTiming } from "@remotion/transitions";
import { fade } from "@remotion/transitions/fade";
import { sahneSuresi } from "./ortak";
import { Adim, Giris, Guvenlik, Ipucu, Kapanis, Malzemeler } from "./sahneler";
import { FPS } from "./tema";

export const GECIS = 9; // kare

export const SAHNELER: { ad: string; isim: string; taban: number; C: React.FC }[] = [
  { ad: "01-giris", isim: "Giriş", taban: 5, C: Giris },
  { ad: "02-malzeme", isim: "Malzemeler", taban: 5, C: Malzemeler },
  { ad: "03-guvenlik", isim: "Güvenlik", taban: 6.5, C: Guvenlik },
  { ad: "04-adim1", isim: "Adım 1 Döküm", taban: 7, C: () => <Adim k={0} /> },
  { ad: "05-adim2", isim: "Adım 2 Kür", taban: 7, C: () => <Adim k={1} /> },
  { ad: "06-adim3", isim: "Adım 3 Delik", taban: 7, C: () => <Adim k={2} /> },
  { ad: "07-adim4", isim: "Adım 4 Zımpara", taban: 7, C: () => <Adim k={3} /> },
  { ad: "90-ipucu", isim: "İpucu", taban: 4, C: Ipucu },
  { ad: "99-kapanis", isim: "Kapanış", taban: 4.5, C: Kapanis },
];

export const toplamSure = () => SAHNELER.reduce((s, x) => s + sahneSuresi(x.ad, x.taban, FPS), 0) - GECIS * (SAHNELER.length - 1);

export const Reels: React.FC = () => (
  <TransitionSeries>
    {SAHNELER.map((s, i) => (
      <React.Fragment key={s.ad}>
        {i > 0 ? <TransitionSeries.Transition presentation={fade()} timing={linearTiming({ durationInFrames: GECIS })} /> : null}
        <TransitionSeries.Sequence name={s.isim} durationInFrames={sahneSuresi(s.ad, s.taban, FPS)}>
          <s.C />
        </TransitionSeries.Sequence>
      </React.Fragment>
    ))}
  </TransitionSeries>
);
