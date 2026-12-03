// Epoksi düğme: 4 adım sahnesi (viewBox 0 0 240 150), renkli/gölgeli. Şekiller uygulamadaki adım çiziminden;
// aleti ekran dışından uzanan kol (haki gömlek + nitril eldiven) tutar. Her sahne t (sn) alır.
import React from "react";
import veri from "../data/projeler/epoksi-dugme/veri.json";
import anlatim from "../data/projeler/epoksi-dugme/anlatim.json";
import anlatici from "../data/projeler/epoksi-dugme/anlatici.json";
import { Atolye, Golge, Kol, MUREKKEP, Parca, Sivi, Tanimlar, yay } from "../renkli";
import { aralik, ease, lerp, rastgele, type Nokta } from "../yardimci";
import type { Anlatim, Efekt, ProjeTanim, Veri } from "./tip";

const V = veri as unknown as Veri;
const ADIMLAR = V.adim;
const BELIRME = 1.2;

/** Nesnelerin belirme oranı (sırayla, 0..1) */
const belir = (t: number, i: number, n: number) => ease(aralik(t, (i / n) * BELIRME * 0.7, (i / n) * BELIRME * 0.7 + BELIRME * 0.5));

const Toz: React.FC<{ t: number; x: number; y: number; renk: string; adet?: number; yayilma?: number; tohum: number }> = ({ t, x, y, renk, adet = 10, yayilma = 8, tohum }) => {
  // yerçekimli parçacıklar: her biri kısa ömürlü, sürekli yeniden doğar
  return (
    <>
      {Array.from({ length: adet }, (_, i) => {
        const r = rastgele(tohum * 100 + i);
        const omur = 0.5 + r() * 0.4;
        const faz = (t + r() * omur) % omur;
        const vx = (r() - 0.5) * yayilma * 2.2;
        const vy = -r() * 10;
        const px = x + vx * faz;
        const py = y + vy * faz + 0.5 * 60 * faz * faz;
        return <circle key={i} cx={px} cy={py} r={0.45 + r() * 0.4} fill={renk} opacity={0.8 * (1 - faz / omur)} />;
      })}
    </>
  );
};

// ---------- 1. Döküm ----------
const GOZ1: Nokta[] = [
  [40, 72],
  [80, 112],
  [120, 152],
  [160, 192],
];
export const Adim1: React.FC<{ t: number }> = ({ t }) => {
  const cz = ADIMLAR[0].cizgiler;
  const ta = t - BELIRME;
  const adim = 1.15;
  const seviye = GOZ1.map((_, k) => ease(aralik(ta, k * adim + 0.4, k * adim + 1.1)));
  const hedefx = GOZ1.map(([a, b]) => (a + b) / 2 - 70);
  let dx: number;
  let dy = 0;
  let egim = 0; // derece: dökerken öne eğilir
  if (ta <= 0) dx = hedefx[0] * ease(aralik(t, 0.5, BELIRME));
  else {
    const k = Math.min(Math.floor(ta / adim), 3);
    const f = yay(aralik(ta - k * adim, 0, 0.4));
    const onceki = k > 0 ? hedefx[k - 1] : hedefx[0];
    dx = onceki + (hedefx[k] - onceki) * f;
    const yerel = ta - k * adim;
    egim = ta < 4 * adim ? -10 * ease(aralik(yerel, 0.3, 0.45)) * (1 - ease(aralik(yerel, 1.0, 1.12))) : 0;
    const geri = ease(aralik(ta, 4 * adim, 4 * adim + 0.8));
    dx = dx + (30 - dx) * geri;
    dy = -8 * Math.sin(Math.PI * geri);
  }
  const dokuluyor = ta > 0 && ta < 4 * adim && ta % adim > 0.38 && ta % adim < 1.05;
  const k = Math.max(0, Math.min(3, Math.floor(ta / adim)));
  const yuzey = 123 - 18 * seviye[k];
  // bardak ağzı (70,60) etrafında eğilir; el bardağın arkasında
  const agiz: Nokta = [70 + dx, 60 + dy];
  const elYerel: Nokta = [117, 38];
  const r = (egim * Math.PI) / 180;
  const el: Nokta = [
    agiz[0] + (elYerel[0] - 70) * Math.cos(r) - (elYerel[1] - 60) * Math.sin(r),
    agiz[1] + (elYerel[0] - 70) * Math.sin(r) + (elYerel[1] - 60) * Math.cos(r),
  ];
  const sal = Math.sin(t * 13) * 1.1;
  return (
    <g>
      <Tanimlar />
      <Atolye />
      <Golge x={120} y={132} rx={96} ry={3.2} />
      <Parca c={cz[1]} dolgu="url(#silikon)" oran={belir(t, 0, 3)} />
      <Parca c={cz[2]} dolgu="url(#silikonGoz)" oran={belir(t, 1, 3)} />
      {GOZ1.map(([a, b], i) => (
        <Sivi key={i} x={a + 0.6} y={123.4 - 18.8 * seviye[i]} w={b - a - 1.2} h={18.8 * seviye[i]} t={t} dalga={0.9 * (1 - aralik(ta, i * adim + 1.1, i * adim + 2.2))} tohum={i} />
      ))}
      {dokuluyor ? (
        <g>
          <path
            d={`M${agiz[0]} ${agiz[1]} C${agiz[0] - 3 + sal} ${agiz[1] + 12} ${agiz[0] + 1 - sal} ${(agiz[1] + yuzey) / 2 + 8} ${agiz[0] + sal * 0.4} ${yuzey}`}
            fill="none"
            stroke="url(#recine)"
            strokeWidth={2.4 + Math.sin(t * 21) * 0.3}
            strokeLinecap="round"
          />
          <ellipse cx={agiz[0]} cy={yuzey} rx={3 + Math.sin(t * 17)} ry={0.9} fill="#C4B5FD" opacity={0.9} />
        </g>
      ) : null}
      <g transform={`rotate(${egim} ${agiz[0]} ${agiz[1]}) translate(${dx} ${dy})`}>
        <Parca c={cz[3]} dolgu="url(#bardak)" oran={belir(t, 2, 3)} />
        {/* bardaktaki reçine, azalarak */}
        <path d="M82 52 L112 34 L119 45 L88 60 Z" fill="url(#recine)" opacity={0.85 * (1 - 0.6 * aralik(ta, 0, 4 * adim))} />
      </g>
      <Kol omuz={[262, -38]} el={el} l1={95} l2={85} t={t} titre={0.3} />
    </g>
  );
};

// ---------- 2. Kür ----------
const GOZ2: Nokta[] = [
  [50, 77],
  [85, 112],
  [120, 147],
  [155, 182],
];
export const Adim2: React.FC<{ t: number }> = ({ t }) => {
  const cz = ADIMLAR[1].cizgiler;
  const ta = t - BELIRME;
  const kur = ease(aralik(ta, 0.4, 3.4));
  const cikar = aralik(ta, 3.9, 5.0);
  const inis = -30 * (1 - yay(aralik(t, 0.5, BELIRME + 0.4)));
  const acik = aralik(ta, 0.3, 0.45) * (1 - aralik(ta, 3.5, 3.65));
  const nab = 0.8 + 0.2 * Math.sin(ta * 10);
  const dugme: Nokta = [(GOZ2[0][0] + GOZ2[0][1]) / 2, 121 - 40 * yay(cikar)];
  const elLamba: Nokta = [150, 59 + inis];
  const el = ta < 3.4 ? elLamba : lerp(elLamba, [dugme[0] + 2, dugme[1] - 6], ease(aralik(ta, 3.4, 3.9)));
  return (
    <g>
      <Tanimlar />
      <Atolye />
      {acik > 0 ? <ellipse cx={119} cy={118} rx={80 * nab} ry={26} fill="#A78BFA" opacity={0.35 * acik} filter="url(#parilti)" /> : null}
      <Golge x={120} y={134} rx={84} ry={3} />
      <Parca c={cz[1]} dolgu="url(#silikon)" oran={belir(t, 0, 3)} />
      <Parca c={cz[2]} dolgu="url(#silikonGoz)" oran={belir(t, 1, 3)} />
      {GOZ2.map(([a, b], k) =>
        k === 0 && cikar > 0 ? null : (
          <g key={k}>
            <Sivi x={a + 0.6} y={114.6} w={b - a - 1.2} h={12.8} t={t} dalga={0.5 * (1 - kur)} tohum={k} />
            {/* sertleştikçe opaklaşır, parlak çizgi kaybolur */}
            <rect x={a + 0.6} y={114.6} width={b - a - 1.2} height={12.8} fill="#4C1D95" opacity={0.18 * kur} />
          </g>
        ),
      )}
      <g transform={`translate(0 ${inis})`}>
        <Golge x={119} y={102} rx={46} ry={2} a={0.18 * (1 - acik)} />
        <Parca c={cz[3]} dolgu="url(#plastik)" oran={belir(t, 2, 3)} />
        <rect x={86} y={96} width={66} height={3} rx={1.5} fill={acik > 0 ? "#C4B5FD" : "#9CA3AF"} opacity={0.9} />
        {acik > 0 ? (
          <path
            d="M94 100 L88 112 M106 100 L104 112 M119 100 L119 112 M132 100 L134 112 M144 100 L150 112"
            stroke="#7C3AED"
            strokeOpacity={0.8 * acik}
            strokeWidth={1.1}
            strokeDasharray="2.5 3"
            strokeDashoffset={-ta * 16}
            strokeLinecap="round"
          />
        ) : null}
      </g>
      {cikar > 0 ? (
        <g transform={`translate(${dugme[0]} ${dugme[1]}) rotate(${-25 * ease(cikar)})`}>
          <Golge x={0} y={14} rx={10} ry={1.6} a={0.2 * (1 - cikar)} />
          <circle r={12} fill="url(#recine)" stroke={MUREKKEP} strokeWidth={1.2} />
          {Array.from({ length: 12 }, (_, i) => {
            const r = rastgele(40 + i);
            const a = r() * 6.28,
              d = r() * 10;
            return <circle key={i} cx={Math.cos(a) * d} cy={Math.sin(a) * d} r={0.6} fill="#FCD34D" />;
          })}
          <path d="M-7 -6 A9 9 0 0 1 2 -9.5" stroke="#fff" strokeOpacity={0.8} strokeWidth={1.2} fill="none" strokeLinecap="round" />
        </g>
      ) : null}
      <Kol omuz={[262, -38]} el={el} l1={95} l2={85} t={t} titre={0.25} />
      {acik > 0 || (ta > 0.3 && ta < 3.7) ? (
        <g opacity={aralik(ta, 0.3, 0.6) * (1 - aralik(ta, 3.4, 3.7))}>
          <rect x={10} y={12} width={64} height={16} rx={8} fill="#fff" opacity={0.92} />
          <circle cx={19} cy={20} r={4} fill="none" stroke="#E9D5FF" strokeWidth={1.6} />
          <path d={arc(19, 20, 4, kur)} fill="none" stroke="#6D28D9" strokeWidth={1.6} strokeLinecap="round" />
          <text x={27} y={23} fontSize={7} fontWeight={700} fill="#6D28D9" fontFamily="Inter, sans-serif">
            UV kür
          </text>
        </g>
      ) : null}
    </g>
  );
};

function arc(x: number, y: number, r: number, f: number) {
  const a0 = -Math.PI / 2,
    a1 = a0 + 2 * Math.PI * Math.min(0.999, Math.max(0.001, f));
  return `M${x + r * Math.cos(a0)} ${y + r * Math.sin(a0)} A${r} ${r} 0 ${a1 - a0 > Math.PI ? 1 : 0} 1 ${x + r * Math.cos(a1)} ${y + r * Math.sin(a1)}`;
}

const DugmeRecine: React.FC<{ x: number; y: number; r: number; parla?: number }> = ({ x, y, r, parla = 0 }) => (
  <g>
    <circle cx={x} cy={y} r={r - 0.6} fill="url(#recine)" />
    {Array.from({ length: Math.floor(r * 1.1) }, (_, i) => {
      const rr = rastgele(Math.floor(x) * 10 + i);
      const a = rr() * 6.28,
        d = rr() * (r - 3);
      return <circle key={i} cx={x + Math.cos(a) * d} cy={y + Math.sin(a) * d} r={0.55} fill={rr() < 0.7 ? "#FCD34D" : "#fff"} opacity={0.9} />;
    })}
    <path d={`M${x - r * 0.62} ${y - r * 0.45} A${r * 0.8} ${r * 0.8} 0 0 1 ${x + r * 0.1} ${y - r * 0.78}`} stroke="#fff" strokeOpacity={0.55 + 0.4 * parla} strokeWidth={1.2 + parla} fill="none" strokeLinecap="round" />
  </g>
);

// ---------- 3. Delik ----------
export const Adim3: React.FC<{ t: number }> = ({ t }) => {
  const cz = ADIMLAR[2].cizgiler;
  const ta = t - BELIRME;
  const asagi1 = ease(aralik(ta, 0.2, 0.7)) * (1 - ease(aralik(ta, 1.9, 2.3)));
  const kay = ease(aralik(ta, 2.3, 2.8));
  const asagi2 = ease(aralik(ta, 2.8, 3.3)) * (1 - ease(aralik(ta, 4.5, 4.9)));
  const titrer = (ta > 0.2 && ta < 1.9) || (ta > 2.8 && ta < 4.5);
  const jx = titrer ? Math.sin(ta * 80) * 0.4 : 0;
  const jy = titrer ? Math.cos(ta * 95) * 0.25 : 0;
  const mx = -16 * kay + jx,
    my = 4 * (asagi1 + asagi2) + jy;
  const el: Nokta = [130 + mx, 82 + my];
  const delik = (f: number) => Math.min(1, f * 1.2);
  return (
    <g>
      <Tanimlar />
      <Atolye />
      {/* altta hurda tahta */}
      <rect x={58} y={127} width={88} height={6} rx={1} fill="#E2C08D" stroke={MUREKKEP} strokeWidth={0.8} />
      <Golge x={100} y={128} rx={34} ry={2.5} />
      <g opacity={belir(t, 0, 2)}>
        <DugmeRecine x={100} y={100} r={30} />
        <circle cx={100} cy={100} r={30} fill="none" stroke={MUREKKEP} strokeWidth={1.3} />
      </g>
      <Parca c={cz[2]} oran={belir(t, 1, 2)} />
      {(
        [
          [108, 100, aralik(ta, 0.7, 1.5)],
          [92, 100, aralik(ta, 3.3, 4.1)],
        ] as const
      ).map(([x, y, f], i) =>
        f > 0 ? (
          <g key={i}>
            <circle cx={x} cy={y} r={2.3 * delik(f)} fill="#2A1B3D" />
            <circle cx={x - 0.5} cy={y - 0.5} r={1.1 * delik(f)} fill="#E2C08D" opacity={0.7} />
          </g>
        ) : null,
      )}
      <g transform={`translate(${mx} ${my})`} opacity={belir(t, 1, 2)}>
        <Golge x={116} y={100} rx={10} ry={1.4} a={0.15} />
        <path d="M108 96 L108 78" stroke="url(#metal)" strokeWidth={2.6} strokeLinecap="round" />
        <path d="M108 94 L110 91 L106 88 L110 85 L106 82" fill="none" stroke="#6B7280" strokeWidth={0.7} strokeDasharray="2 1.2" strokeDashoffset={titrer ? -ta * 40 : 0} />
        <Parca c={cz[5]} dolgu="url(#metal)" />
        <Parca c={cz[6]} dolgu="url(#turuncu)" />
        <rect x={102} y={54} width={22} height={3} rx={1.5} fill="#fff" opacity={0.45} />
        <Parca c={cz[7]} dolgu="url(#koyu)" />
      </g>
      {titrer ? <Toz t={ta} x={108 - 16 * kay} y={99} renk="#A78BFA" adet={12} yayilma={7} tohum={3} /> : null}
      <Kol omuz={[280, 30]} el={el} l1={90} l2={80} t={t} titre={titrer ? 0.5 : 0.2} />
    </g>
  );
};

// ---------- 4. Zımpara ----------
export const Adim4: React.FC<{ t: number }> = ({ t }) => {
  const cz = ADIMLAR[3].cizgiler;
  const ta = t - BELIRME;
  const git = ease(aralik(ta, 0.1, 0.8));
  const don = ease(aralik(ta, 4.4, 5.0));
  const sur = aralik(ta, 0.8, 4.4);
  const salin = sur > 0 && sur < 1 ? Math.sin(sur * Math.PI * 8) * 10 : 0;
  const dx = -48 * git * (1 - don) + salin * (1 - don);
  const dy = 27 * git * (1 - don);
  const egim = sur > 0 && sur < 1 ? Math.cos(sur * Math.PI * 8) * 4 : 0;
  const el: Nokta = [190 + dx, 42 + dy];
  const parla = aralik(ta, 4.6, 5.0);
  return (
    <g>
      <Tanimlar />
      <Atolye />
      {(
        [
          [1, 80],
          [3, 140],
        ] as const
      ).map(([idx, x], i) => (
        <g key={idx} opacity={belir(t, i, 3)}>
          <Golge x={x} y={121} rx={20} ry={2.2} />
          <DugmeRecine x={x} y={100} r={20} parla={parla} />
          <circle cx={x} cy={100} r={20} fill="none" stroke={MUREKKEP} strokeWidth={1.3} />
          <Parca c={cz[idx + 1]} dolgu="#2A1B3D" />
        </g>
      ))}
      <g transform={`translate(${dx} ${dy}) rotate(${egim} 190 46)`} opacity={belir(t, 2, 3)}>
        <Parca c={cz[5]} dolgu="url(#zimpara)" />
        {Array.from({ length: 30 }, (_, i) => {
          const r = rastgele(500 + i);
          return <circle key={i} cx={171 + r() * 38} cy={41 + r() * 10} r={0.35} fill="#8B6A3E" opacity={0.6} />;
        })}
      </g>
      {sur > 0 && sur < 1 ? <Toz t={ta} x={140 + salin * 0.6} y={81} renk="#C4B5FD" adet={14} yayilma={14} tohum={9} /> : null}
      <Kol omuz={[262, -38]} el={el} l1={95} l2={85} t={t} titre={0.25} />
    </g>
  );
};


/** Adım ses efektleri: [dosya, başlangıç sn, süre sn, ses] */
const EFEKTLER: Efekt[][] = [
  [0, 1, 2, 3].map((k) => ["sfx/dokum.wav", BELIRME + k * 1.15 + 0.38, 0.67, 0.35] as Efekt),
  [
    ["sfx/klik.wav", BELIRME + 0.25, 0.3, 0.5],
    ["sfx/uv.wav", BELIRME + 0.3, 3.2, 0.25],
    ["sfx/pop.wav", BELIRME + 3.95, 0.4, 0.55],
  ],
  [
    ["sfx/matkap.wav", BELIRME + 0.2, 1.7, 0.3],
    ["sfx/matkap.wav", BELIRME + 2.8, 1.7, 0.3],
  ],
  [["sfx/zimpara.wav", BELIRME + 0.8, 3.6, 0.35]],
];

// Bitmiş ürün: iki parlak düğme (avatar videosu yokken alt kısımda)
const BuyukDugme: React.FC<{ r: number; delik: number }> = ({ r, delik }) => {
  const rr = rastgele(r);
  const d = delik === 4 ? [[-0.22, -0.22], [0.22, -0.22], [-0.22, 0.22], [0.22, 0.22]] : [[-0.22, 0], [0.22, 0]];
  return (
    <g>
      <circle r={r} fill="url(#recine)" stroke={MUREKKEP} strokeWidth={1.6} />
      <circle r={r * 0.82} fill="none" stroke="#4C1D95" strokeOpacity={0.35} strokeWidth={1.2} />
      {Array.from({ length: Math.floor(r * 1.4) }, (_, i) => {
        const a = rr() * 6.28,
          q = rr() * (r - 4);
        return <circle key={i} cx={Math.cos(a) * q} cy={Math.sin(a) * q} r={0.5 + rr() * 0.5} fill={rr() < 0.7 ? "#FCD34D" : "#fff"} opacity={0.9} />;
      })}
      {d.map(([x, y], i) => (
        <circle key={i} cx={x * r} cy={y * r} r={r * 0.08} fill="#2A1B3D" />
      ))}
      <path d={`M${-r * 0.65} ${-r * 0.4} A${r * 0.8} ${r * 0.8} 0 0 1 ${r * 0.05} ${-r * 0.78}`} stroke="#fff" strokeOpacity={0.8} strokeWidth={2.2} fill="none" strokeLinecap="round" />
    </g>
  );
};
const Bitmis: React.FC<{ t: number }> = ({ t }) => (
  <g>
    <g transform={`translate(95 95) rotate(${-8 + 6 * Math.sin(t * 1.2)})`}>
      <BuyukDugme r={38} delik={4} />
    </g>
    <g transform={`translate(160 118) rotate(${10 + 5 * Math.sin(t * 1.5 + 1)})`}>
      <BuyukDugme r={26} delik={2} />
    </g>
  </g>
);

export const epoksiDugme: ProjeTanim = {
  id: "epoksi-dugme",
  baslik: { once: "Evde", vurgu: "epoksi", sonra: "düğme yap" },
  guvenlikKisa: [
    ["Nitril eldiven", "+ havalandırma"],
    ["Cilde bulaşırsa", "sabunlu su (alkol değil)"],
    ["Delerken gözlük", "parça sabit, elde değil"],
  ],
  adimlar: [Adim1, Adim2, Adim3, Adim4],
  efektler: EFEKTLER,
  Bitmis,
  veri: V,
  anlatim: anlatim as unknown as Anlatim,
  anlatici,
};
