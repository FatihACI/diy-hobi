// Altın 40 için otomatik adım animasyonu: uygulamadaki adım çizimi renkli çizilerek gelir,
// çizimdeki alet grubu (hazirla.py → g.alet) adımın fiiline göre hareket eder, eldivenli kol aleti tutar.
import React from "react";
import { AletDefs, Bahce, Damar } from "../aletler";
import type { CizgiVeri } from "../Cizgi";
import { belirmeOranlari } from "../Cizgi";
import { Atolye, Golge, Kol, MUREKKEP, Tanimlar } from "../renkli";
import { aralik, ease, lerp, type Nokta } from "../yardimci";
import type { Anlatim, Efekt, ProjeTanim, Veri } from "./tip";

type OCizgi = CizgiVeri & { k?: [number, number, number, number]; a?: number };
type Grup = { alet: number[]; ok: number[]; ana: number; tut: Nokta | null };
type OCizim = { cizgiler: OCizgi[]; g?: Grup };

export type Hareket = "testere" | "matkap" | "sur" | "ciz" | "dok" | "bas";

export type OtoAyar = {
  id: string;
  baslik: ProjeTanim["baslik"];
  guvenlikKisa: [string, string][];
  /** Dolgulu parçalar için sırayla kullanılan renkler / gradient url'leri */
  renkler: string[];
  /** Dış mekân sahnesi olacak adımlar (0 tabanlı) */
  dis?: number[];
  /** Adım fiilini elle zorla (indeks → hareket) */
  hareket?: Record<number, Hareket>;
  veri: unknown;
  anlatim: unknown;
  anlatici: { video: boolean };
};

const ZEMIN = "M8 134 Q120 130 232 135";
const BELIRME = 1.6;
const OMUZ: Nokta = [262, -38];
const DINLEN: Nokta = [250, -12];

const ANAHTAR: [Hareket, RegExp][] = [
  ["dok", /dök|döküp|doldur|akıt|boşalt/],
  ["matkap", /matkap|delik|del[ei]?|vida|tornavida|sık/],
  ["sur", /zımpara|sür|boya|fırça|vernik|yağla|sil|ovala|cila|parlat|temizle|sprey|ıslat|sula/],
  ["testere", /testere|kes|maket bıçağı|makas|kırp/],
  ["ciz", /çiz|işaret|ölç|cetvel|şablon|yaz/],
];

export function hareketBul(metin: string): Hareket {
  const m = metin.toLocaleLowerCase("tr");
  for (const [h, r] of ANAHTAR) if (r.test(m)) return h;
  return "bas";
}

const SES: Record<Hareket, string> = {
  testere: "sfx/testere.wav",
  matkap: "sfx/matkap.wav",
  sur: "sfx/zimpara.wav",
  ciz: "sfx/kayma.wav",
  dok: "sfx/dokum.wav",
  bas: "sfx/klik.wav",
};

/** Hareket ofseti (viewBox birimi) ve dönüş (derece) */
function ofset(h: Hareket, t: number, a: number): { dx: number; dy: number; don: number; titre: number } {
  const r = (a * Math.PI) / 180;
  switch (h) {
    case "testere": {
      const s = Math.sin(t * 11) * 4;
      return { dx: Math.cos(r) * s, dy: Math.sin(r) * s, don: 0, titre: 0.25 };
    }
    case "matkap": {
      const dal = (1 - Math.cos(t * 2.4)) * 1.5;
      return { dx: Math.sin(t * 70) * 0.35, dy: dal, don: 0, titre: 0.5 };
    }
    case "sur": {
      const s = Math.sin(t * 6) * 7;
      return { dx: s, dy: Math.abs(Math.cos(t * 6)) * -1, don: 0, titre: 0.2 };
    }
    case "ciz": {
      const s = Math.sin(t * 1.6) * 9;
      return { dx: Math.cos(r) * s, dy: Math.sin(r) * s, don: 0, titre: 0.1 };
    }
    case "dok":
      return { dx: 0, dy: 0, don: -14 * ease(Math.min(1, t / 0.8)), titre: 0.15 };
    default: {
      const b = Math.max(0, Math.sin(t * 3.2)) * 2.2;
      return { dx: 0, dy: b, don: 0, titre: 0.15 };
    }
  }
}

const ALET_RENK = ["url(#turuncu)", "url(#metal)", "url(#koyu)"];

const Parcam: React.FC<{ c: OCizgi; oran: number; dolgu?: string; renk?: string; kimlik: string; alfa?: number }> = ({ c, oran, dolgu, renk = MUREKKEP, kimlik, alfa = 1 }) => {
  if (oran <= 0) return null;
  const w = (c.w ?? 1.4) * 0.85;
  const dol = Math.max(0, Math.min(1, (oran - 0.55) / 0.45));
  const ciz = c.kesik ? { strokeDasharray: "3 2.4", opacity: oran } : oran < 1 ? { pathLength: 1, strokeDasharray: "1 1", strokeDashoffset: 1 - oran } : {};
  const k = c.k;
  const damar = dolgu === "url(#cam)" && k && k[2] > 8 && k[3] > 8;
  return (
    <g opacity={alfa}>
      {dolgu ? <path d={c.d} fill={dolgu} fillOpacity={dol} /> : null}
      {damar && k ? (
        <g opacity={dol}>
          <clipPath id={kimlik}>
            <path d={c.d} />
          </clipPath>
          <g clipPath={`url(#${kimlik})`}>
            <Damar x={k[0]} y={k[1]} w={k[2]} h={k[3]} tohum={k[0] + k[1]} dikey={k[3] > k[2]} />
          </g>
        </g>
      ) : null}
      {dolgu && dol > 0 && k && k[2] > 10 ? (
        <path d={`M${k[0] + 2.5} ${k[1] + 2.2} L${k[0] + k[2] * 0.4} ${k[1] + 2.2}`} stroke="#fff" strokeOpacity={0.45 * dol} strokeWidth={1} strokeLinecap="round" />
      ) : null}
      <path d={c.d} fill="none" stroke={renk} strokeOpacity={0.92} strokeWidth={w} strokeLinecap="round" strokeLinejoin="round" {...ciz} />
    </g>
  );
};

function kutuMerkez(k?: [number, number, number, number]): Nokta {
  return k ? [k[0] + k[2] / 2, k[1] + k[3] / 2] : [120, 80];
}

function adimFabrika(V: Veri, k: number, renkler: string[], dis: boolean, zorla?: Hareket): React.FC<{ t: number }> {
  const cizim = V.adim[k] as unknown as OCizim;
  const cz = cizim.cizgiler;
  const g: Grup = cizim.g ?? { alet: [], ok: [], ana: 0, tut: null };
  const a = V.proje.adimlar[k];
  const h = zorla ?? hareketBul(`${a.baslik} ${a.aciklama}`);
  const aletSet = new Set(g.alet);
  const okSet = new Set(g.ok);
  const gorunen = cz.map((c, i) => ({ c, i })).filter(({ c }) => c.d !== ZEMIN);
  // renk ataması
  const dolgular: Record<number, string> = {};
  let r = 0,
    ar = 0;
  gorunen.forEach(({ c, i }) => {
    if (!c.dolgu) return;
    dolgular[i] = aletSet.has(i) ? ALET_RENK[ar++ % ALET_RENK.length] : renkler[r++ % renkler.length];
  });
  const enBuyukAlet = g.alet.length ? g.alet.reduce((m, i) => ((cz[i].k?.[2] ?? 0) * (cz[i].k?.[3] ?? 0) > (cz[m].k?.[2] ?? 0) * (cz[m].k?.[3] ?? 0) ? i : m), g.alet[0]) : -1;
  const eksen = enBuyukAlet >= 0 ? (cz[enBuyukAlet].a ?? 0) : 0;
  const anaK = cz[g.ana]?.k;
  const hedef: Nokta = g.tut ?? (anaK ? [anaK[0] + anaK[2] * 0.7, anaK[1] + Math.min(anaK[3] * 0.35, 12)] : [150, 60]);
  const golge = (() => {
    const ks = gorunen.filter(({ i }) => !aletSet.has(i) && !okSet.has(i)).map(({ c }) => c.k).filter(Boolean) as [number, number, number, number][];
    if (!ks.length) return null;
    const x0 = Math.min(...ks.map((q) => q[0])),
      x1 = Math.max(...ks.map((q) => q[0] + q[2])),
      y1 = Math.max(...ks.map((q) => q[1] + q[3]));
    return y1 > 110 ? { x: (x0 + x1) / 2, y: Math.min(136, y1 + 1.5), rx: (x1 - x0) / 2 } : null;
  })();
  const sira = gorunen.map(({ c }) => c);

  const Sahne: React.FC<{ t: number }> = ({ t }) => {
    const oranlar = belirmeOranlari(sira, ease(Math.min(1, t / BELIRME)));
    const ta = Math.max(0, t - BELIRME);
    const aktif = t > BELIRME;
    const o = aktif ? ofset(h, ta, eksen) : { dx: 0, dy: 0, don: 0, titre: 0.15 };
    const giris = ease(aralik(t, 0.5, BELIRME));
    const aletTr = `translate(${o.dx} ${o.dy}) rotate(${o.don} ${hedef[0]} ${hedef[1]})`;
    const ellerHedef: Nokta = g.alet.length ? [hedef[0] + o.dx, hedef[1] + o.dy] : h === "sur" && anaK ? [kutuMerkez(anaK)[0] + o.dx * 1.4, anaK[1] + 3 + o.dy] : [hedef[0] + o.dx, hedef[1] + o.dy];
    const el = lerp(DINLEN, ellerHedef, giris);
    const uzak = Math.hypot(el[0] - OMUZ[0], el[1] - OMUZ[1]);
    const L = Math.max(92, uzak / 2 + 6);
    const kam = 1 + 0.035 * ease(Math.min(1, t / 6));
    const tozlar = aktif && (h === "testere" || h === "matkap" || h === "sur");
    return (
      <g>
        <Tanimlar />
        <AletDefs />
        {dis ? <Bahce /> : <Atolye />}
        <g transform={`translate(120 80) scale(${kam}) translate(-120 -80)`}>
          {golge ? <Golge x={golge.x} y={golge.y} rx={golge.rx} a={0.22 * oranlar[0]} /> : null}
          {gorunen.map(({ c, i }, j) => {
            if (aletSet.has(i)) return null;
            const ok = okSet.has(i);
            const nabiz = ok && aktif ? 0.55 + 0.45 * Math.sin(ta * 5) : 1;
            return <Parcam key={i} c={c} oran={oranlar[j]} dolgu={dolgular[i]} renk={ok ? "#6D28D9" : MUREKKEP} kimlik={`o${k}-${i}`} alfa={nabiz} />;
          })}
          {tozlar
            ? Array.from({ length: 10 }, (_, q) => {
                const f = (ta * 1.7 + q / 10) % 1;
                const bx = (g.alet.length ? hedef[0] - 25 : (anaK ? kutuMerkez(anaK)[0] : 120)) + Math.sin(q * 7.1) * 10;
                const by = (anaK ? anaK[1] + anaK[3] * 0.4 : 90) + f * 18;
                return <circle key={q} cx={bx + Math.sin(q + f * 3) * 4} cy={by} r={0.7 * (1 - f) + 0.2} fill={h === "sur" ? "#E9D5B5" : "#C79A63"} opacity={0.8 * (1 - f)} />;
              })
            : null}
          {g.alet.length ? (
            <g transform={aletTr} opacity={ease(aralik(t, BELIRME * 0.55, BELIRME))}>
              {g.alet.map((i) => (
                <Parcam key={i} c={cz[i]} oran={1} dolgu={dolgular[i]} kimlik={`a${k}-${i}`} />
              ))}
            </g>
          ) : null}
          <Kol omuz={OMUZ} el={el} t={t} titre={o.titre} l1={L} l2={L * 0.9} />
        </g>
      </g>
    );
  };
  (Sahne as unknown as { hareket: Hareket }).hareket = h;
  return Sahne;
}

function bitmisFabrika(V: Veri, renkler: string[]): React.FC<{ t: number }> {
  const kaynak = (V.kapak ?? V.adim[V.adim.length - 1]) as unknown as OCizim;
  const cz = kaynak.cizgiler.filter((c) => c.d !== ZEMIN);
  let r = 0;
  const dol = cz.map((c) => (c.dolgu ? renkler[r++ % renkler.length] : undefined));
  return ({ t }) => {
    const bob = Math.sin(t * 1.6) * 2;
    const don = Math.sin(t * 0.9) * 2;
    return (
      <g>
        <Tanimlar />
        <AletDefs />
        <ellipse cx={120} cy={166} rx={70} ry={4} fill="#3A2412" opacity={0.16} />
        <g transform={`translate(0 ${18 + bob}) rotate(${don} 120 80)`}>
          {cz.map((c, i) => (
            <Parcam key={i} c={c} oran={1} dolgu={dol[i]} kimlik={`b-${i}`} />
          ))}
        </g>
        {[0, 1, 2].map((q) => {
          const f = (t * 0.6 + q / 3) % 1;
          return <path key={q} d="M0 -4 L1 -1 L4 0 L1 1 L0 4 L-1 1 L-4 0 L-1 -1 Z" transform={`translate(${60 + q * 60} ${40 + Math.sin(q * 3) * 20}) scale(${Math.sin(f * Math.PI)})`} fill="#FCD34D" />;
        })}
      </g>
    );
  };
}

export function otoProje(a: OtoAyar): ProjeTanim {
  const V = a.veri as Veri;
  const n = V.proje.adimlar.length;
  const adimlar = Array.from({ length: n }, (_, k) => adimFabrika(V, k, a.renkler, (a.dis ?? []).includes(k), a.hareket?.[k]));
  const efektler: Efekt[][] = adimlar.map((A) => {
    const h = (A as unknown as { hareket: Hareket }).hareket;
    if (h === "bas") return [["sfx/klik.wav", BELIRME + 0.45, 0.25, 0.35]];
    if (h === "dok") return [["sfx/dokum.wav", BELIRME + 0.2, 2.0, 0.35]];
    return [[SES[h], BELIRME + 0.1, 2.6, h === "ciz" ? 0.3 : 0.25]];
  });
  return {
    id: a.id,
    baslik: a.baslik,
    guvenlikKisa: a.guvenlikKisa,
    adimlar,
    efektler,
    Bitmis: bitmisFabrika(V, a.renkler),
    veri: V,
    anlatim: a.anlatim as Anlatim,
    anlatici: a.anlatici,
  };
}
