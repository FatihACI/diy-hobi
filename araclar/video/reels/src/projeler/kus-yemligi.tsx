// Pet Şişeden Kuş Yemliği (Altın 40): 4 adım. Şekiller uygulamadaki adım çiziminden; kol ekran dışından uzanır.
import React from "react";
import veri from "../data/projeler/kus-yemligi/veri.json";
import anlatim from "../data/projeler/kus-yemligi/anlatim.json";
import anlatici from "../data/projeler/kus-yemligi/anlatici.json";
import { Atolye, Golge, Kol, MUREKKEP, Parca, Tanimlar, yay } from "../renkli";
import { aralik, ease, lerp, rastgele, type Nokta } from "../yardimci";
import type { Anlatim, Efekt, ProjeTanim, Veri } from "./tip";

const V = veri as unknown as Veri;
const A = V.adim;
const BELIRME = 1.2;
const belir = (t: number, i: number, n: number) => ease(aralik(t, (i / n) * BELIRME * 0.7, (i / n) * BELIRME * 0.7 + BELIRME * 0.5));

// ---------- ortak çizimler ----------
const Defs: React.FC = () => (
  <defs>
    <linearGradient id="sise" x1="0" y1="0" x2="1" y2="0">
      <stop offset="0" stopColor="#E0F2FE" stopOpacity="0.75" />
      <stop offset="0.35" stopColor="#FFFFFF" stopOpacity="0.55" />
      <stop offset="1" stopColor="#BAE6FD" stopOpacity="0.7" />
    </linearGradient>
    <linearGradient id="kapakMavi" x1="0" y1="0" x2="0" y2="1">
      <stop offset="0" stopColor="#60A5FA" />
      <stop offset="1" stopColor="#1D4ED8" />
    </linearGradient>
    <linearGradient id="kasik" x1="0" y1="0" x2="0" y2="1">
      <stop offset="0" stopColor="#E8C08A" />
      <stop offset="1" stopColor="#B07B45" />
    </linearGradient>
    <linearGradient id="gok" x1="0" y1="0" x2="0" y2="1">
      <stop offset="0" stopColor="#BFE3FA" />
      <stop offset="1" stopColor="#EAF6FD" />
    </linearGradient>
    <linearGradient id="cim" x1="0" y1="0" x2="0" y2="1">
      <stop offset="0" stopColor="#86C46B" />
      <stop offset="1" stopColor="#4E8F3A" />
    </linearGradient>
    <linearGradient id="kagitBardak" x1="0" y1="0" x2="1" y2="0">
      <stop offset="0" stopColor="#FDE68A" />
      <stop offset="1" stopColor="#F59E0B" />
    </linearGradient>
  </defs>
);

const Bahce: React.FC = () => (
  <g>
    <rect x={0} y={0} width={240} height={150} fill="url(#gok)" />
    <circle cx={205} cy={28} r={11} fill="#FDE68A" opacity={0.8} />
    <path d="M0 108 Q40 92 90 104 Q140 90 190 102 Q220 96 240 104 L240 150 L0 150 Z" fill="#A7D58F" opacity={0.7} />
    <path d="M0 133 Q120 129 240 134 L240 150 L0 150 Z" fill="url(#cim)" />
    {Array.from({ length: 26 }, (_, i) => (
      <path key={i} d={`M${i * 9.5 + 2} 136 l1.2 -4 l1.2 4`} fill="none" stroke="#3F7A2D" strokeWidth={0.6} strokeOpacity={0.6} />
    ))}
  </g>
);

/** Tohum karışımı: siyah ayçiçeği, sarı darı, kahve buğday */
const Tohumlar: React.FC<{ x: number; y: number; w: number; h: number; tohum: number; yogun?: number }> = ({ x, y, w, h, tohum, yogun = 0.9 }) => {
  if (h <= 0) return null;
  const r = rastgele(tohum);
  const n = Math.floor(w * h * yogun * 0.12);
  return (
    <g>
      <rect x={x} y={y} width={w} height={h} fill="#E9C46A" opacity={0.85} />
      {Array.from({ length: n }, (_, i) => {
        const c = r();
        return (
          <ellipse
            key={i}
            cx={x + r() * w}
            cy={y + r() * h}
            rx={c < 0.3 ? 1.1 : 0.7}
            ry={c < 0.3 ? 0.55 : 0.6}
            transform={`rotate(${r() * 180} ${x + r() * w} ${y + r() * h})`}
            fill={c < 0.3 ? "#2B2B2B" : c < 0.65 ? "#F4D35E" : "#B5835A"}
          />
        );
      })}
    </g>
  );
};

/** Maket bıçağı: (x,y) bıçak ucu, aci: sapın yönü (derece) */
const Bicak: React.FC<{ x: number; y: number; aci?: number }> = ({ x, y, aci = -35 }) => (
  <g transform={`translate(${x} ${y}) rotate(${aci})`}>
    <path d="M0 0 L9 -2.6 L9 2 Z" fill="url(#metal)" stroke={MUREKKEP} strokeWidth={0.7} strokeLinejoin="round" />
    <rect x={9} y={-3.2} width={26} height={6.4} rx={2.4} fill="#FACC15" stroke={MUREKKEP} strokeWidth={0.8} />
    <rect x={14} y={-1} width={14} height={2} rx={1} fill="#A16207" opacity={0.5} />
  </g>
);
const bicakSap = (x: number, y: number, aci = -35): Nokta => {
  const r = (aci * Math.PI) / 180;
  return [x + Math.cos(r) * 24, y + Math.sin(r) * 24];
};

const Kus: React.FC<{ x: number; y: number; s?: number; gaga?: number; kanat?: number; yon?: 1 | -1 }> = ({ x, y, s = 1, gaga = 0, kanat = 0, yon = -1 }) => (
  <g transform={`translate(${x} ${y}) scale(${s * yon} ${s})`}>
    <path d="M-2 -6 Q-12 -9 -15 -4 L-10 -3 Z" fill="#7C5A3A" stroke={MUREKKEP} strokeWidth={0.6} />
    <ellipse cx={0} cy={-6} rx={8} ry={6} fill="#A47148" stroke={MUREKKEP} strokeWidth={0.8} />
    <ellipse cx={1.5} cy={-4} rx={5} ry={3.6} fill="#F5E6CC" />
    <g transform={`rotate(${gaga * 25} 5 -11)`}>
      <circle cx={6} cy={-11} r={4.5} fill="#A47148" stroke={MUREKKEP} strokeWidth={0.8} />
      <circle cx={7.3} cy={-12} r={0.9} fill="#1F2937" />
      <path d="M10 -11.5 L13.5 -10.5 L10 -9.6 Z" fill="#F59E0B" stroke={MUREKKEP} strokeWidth={0.5} />
    </g>
    <path d={`M-4 -8 Q-1 ${-14 - kanat * 6} 4 -7`} fill="#7C5A3A" stroke={MUREKKEP} strokeWidth={0.6} />
    <path d="M0 0 L0 3 M2 0 L2 3" stroke="#F59E0B" strokeWidth={0.7} />
  </g>
);

const Kasik: React.FC<{ cubuk: string; hazne?: string; dx?: number; dy?: number }> = ({ cubuk, hazne, dx = 0, dy = 0 }) => (
  <g transform={`translate(${dx} ${dy})`}>
    <path d={cubuk} stroke={MUREKKEP} strokeWidth={3.6} strokeLinecap="round" />
    <path d={cubuk} stroke="url(#kasik)" strokeWidth={2.4} strokeLinecap="round" />
    {hazne ? <path d={hazne} fill="url(#kasik)" stroke={MUREKKEP} strokeWidth={0.9} strokeLinejoin="round" /> : null}
  </g>
);

const Sise: React.FC<{ govde: string; kapak: string; etiket?: string; oran?: number; ici?: React.ReactNode }> = ({ govde, kapak, etiket, oran = 1, ici }) => {
  const id = `sk${govde.length}`;
  return (
    <g opacity={oran}>
      <clipPath id={id}>
        <path d={govde} />
      </clipPath>
      <path d={govde} fill="url(#sise)" />
      {ici ? <g clipPath={`url(#${id})`}>{ici}</g> : null}
      <path d={govde} fill="none" stroke={MUREKKEP} strokeWidth={1.3} strokeLinejoin="round" />
      {etiket ? <path d={etiket} stroke="#fff" strokeOpacity={0.9} strokeWidth={2} strokeLinecap="round" /> : null}
      <path d={kapak} fill="url(#kapakMavi)" stroke={MUREKKEP} strokeWidth={1} />
    </g>
  );
};

// ---------- 1. Kaşık deliklerini aç ----------
const Adim1: React.FC<{ t: number }> = ({ t }) => {
  const cz = A[0].cizgiler;
  const ta = t - BELIRME;
  const delik1 = aralik(ta, 0.7, 1.3);
  const delik2 = aralik(ta, 1.8, 2.4);
  const kesiyor = (ta > 0.6 && ta < 1.3) || (ta > 1.7 && ta < 2.4);
  const j = kesiyor ? Math.sin(ta * 60) * 0.6 : 0;
  // bıçak: gel → delik1 → delik2 → çekil
  const b0: Nokta = [180, 60];
  const h1: Nokta = [100, 98.6];
  const h2: Nokta = [140, 105.3];
  let uc = b0;
  if (ta < 0.6) uc = lerp(b0, h1, ease(aralik(ta, 0, 0.6)));
  else if (ta < 1.4) uc = h1;
  else if (ta < 1.75) uc = lerp(h1, h2, ease(aralik(ta, 1.4, 1.75)));
  else if (ta < 2.45) uc = h2;
  else uc = lerp(h2, [230, 40], ease(aralik(ta, 2.45, 2.9)));
  uc = [uc[0] + j, uc[1] + j * 0.5];
  const bicakGorunur = ta < 2.9;
  // kaşık: sağdan eksen boyunca kayarak girer
  const ilerle = 1 - yay(aralik(ta, 2.9, 4.2));
  const ex = 72 / 73,
    ey = 12 / 73;
  const sx = ilerle * 80 * ex,
    sy = ilerle * 80 * ey;
  const elKasik: Nokta = [162 + sx, 110 + sy];
  const el = ta < 2.9 ? bicakSap(uc[0], uc[1]) : lerp([230, 40], elKasik, ease(aralik(ta, 2.9, 3.2)));
  return (
    <g>
      <Defs />
      <Tanimlar />
      <Atolye />
      <Golge x={120} y={133} rx={26} ry={2.6} />
      {ta > 2.9 ? <Kasik cubuk="M84 96 L156 108" hazne={cz[5].d} dx={sx} dy={sy} /> : null}
      <Sise govde={cz[1].d} kapak={cz[2].d} etiket={cz[3].d} oran={belir(t, 0, 2)} />
      {[
        [h1, delik1],
        [h2, delik2],
      ].map(([p, f], i) => {
        const [x, y] = p as Nokta;
        const v = f as number;
        return v > 0 ? <ellipse key={i} cx={x} cy={y} rx={2.6 * v} ry={2 * v} fill="#1E3A5F" opacity={0.75} /> : <circle key={i} cx={x} cy={y} r={2.5} fill="none" stroke="#DC2626" strokeWidth={0.6} strokeDasharray="1.5 1" opacity={belir(t, 1, 2)} />;
      })}
      {kesiyor
        ? Array.from({ length: 6 }, (_, i) => {
            const r = rastgele(Math.floor(ta * 30) + i);
            return <path key={i} d={`M${uc[0]} ${uc[1]} l${(r() - 0.5) * 8} ${-r() * 5}`} stroke="#E0F2FE" strokeWidth={0.6} />;
          })
        : null}
      {bicakGorunur ? <Bicak x={uc[0]} y={uc[1]} /> : null}
      <Kol omuz={[262, -38]} el={el} l1={95} l2={85} t={t} titre={0.25} />
    </g>
  );
};

// ---------- 2. Yem deliğini büyüt (büyüteç görünümü) ----------
const Adim2: React.FC<{ t: number }> = ({ t }) => {
  const ta = t - BELIRME;
  const r = 4 + 4 * ease(aralik(ta, 0.4, 2.6));
  const aci = ta * 6;
  const kesiyor = ta > 0.4 && ta < 2.6;
  const merkez: Nokta = [124, 84];
  const uc: Nokta = kesiyor ? [merkez[0] + Math.cos(aci) * r, merkez[1] + Math.sin(aci) * r] : ta < 0.4 ? lerp([175, 45], [merkez[0] + r, merkez[1]], ease(aralik(ta, 0, 0.4))) : lerp([merkez[0] + r, merkez[1]], [215, 30], ease(aralik(ta, 2.6, 3.0)));
  const akis = aralik(ta, 3.0, 5.2);
  return (
    <g>
      <Defs />
      <Tanimlar />
      <Atolye />
      <g opacity={belir(t, 0, 2)}>
        <circle cx={120} cy={76} r={50} fill="#EAF6FD" />
        <circle cx={120} cy={76} r={50} fill="url(#sise)" />
        <clipPath id="mercek">
          <circle cx={120} cy={76} r={49} />
        </clipPath>
        <g clipPath="url(#mercek)">
          <Kasik cubuk="M70 96 L172 100" />
          {akis > 0
            ? Array.from({ length: 22 }, (_, i) => {
                const rr = rastgele(200 + i);
                const t0 = rr() * 1.6;
                const f = aralik(akis * 2.2, t0 / 1.6, t0 / 1.6 + 0.4);
                if (f <= 0) return null;
                const hedef: Nokta = [116 + rr() * 22, 95.5 - rr() * 1.8];
                const p = lerp([merkez[0] + (rr() - 0.5) * 3, merkez[1] + 2], hedef, f);
                const c = rr();
                return <ellipse key={i} cx={p[0]} cy={p[1]} rx={1.4} ry={0.8} fill={c < 0.3 ? "#2B2B2B" : c < 0.65 ? "#F4D35E" : "#B5835A"} />;
              })
            : null}
          <circle cx={merkez[0]} cy={merkez[1]} r={r} fill="#1E3A5F" opacity={0.8} />
          <circle cx={merkez[0]} cy={merkez[1]} r={r} fill="none" stroke="#fff" strokeWidth={0.6} strokeOpacity={0.6} />
        </g>
        <circle cx={120} cy={76} r={50} fill="none" stroke={MUREKKEP} strokeWidth={3} />
        <circle cx={120} cy={76} r={53} fill="none" stroke="#9CA3AF" strokeWidth={2.4} />
        <path d="M84 44 A48 48 0 0 1 120 28" stroke="#fff" strokeWidth={2.2} strokeOpacity={0.8} fill="none" strokeLinecap="round" />
        <text x={120} y={140} textAnchor="middle" fontSize={7} fontWeight={700} fill="#1E3A5F" fontFamily="Inter, sans-serif">
          ≈ 8 mm
        </text>
      </g>
      {kesiyor
        ? Array.from({ length: 5 }, (_, i) => {
            const rr = rastgele(Math.floor(ta * 25) + i);
            return <circle key={i} cx={uc[0] + (rr() - 0.5) * 6} cy={uc[1] + rr() * 5} r={0.5} fill="#BAE6FD" stroke="#7DD3FC" strokeWidth={0.2} />;
          })
        : null}
      {ta < 3.0 ? <Bicak x={uc[0]} y={uc[1]} aci={-50} /> : null}
      <Kol omuz={[262, -38]} el={ta < 3.0 ? bicakSap(uc[0], uc[1], -50) : lerp(bicakSap(215, 30, -50), [250, -10], ease(aralik(ta, 3.0, 3.6)))} l1={95} l2={85} t={t} titre={0.2} />
    </g>
  );
};

// ---------- 3. İkinci kaşık + süzme delikleri ----------
const Adim3: React.FC<{ t: number }> = ({ t }) => {
  const cz = A[2].cizgiler;
  const ta = t - BELIRME;
  const don = ease(aralik(ta, 0, 1.2)); // şişe 90° döner (etiket kayar)
  const giris2 = yay(aralik(ta, 1.4, 2.2));
  const delikler: Nokta[] = [
    [110, 129],
    [120, 130],
    [130, 129],
  ];
  const delikZaman = [2.6, 3.2, 3.8];
  const aktif = delikZaman.findIndex((d) => ta > d - 0.35 && ta < d + 0.25);
  const bicakUc: Nokta = aktif >= 0 ? delikler[aktif] : ta < 2.25 ? [175, 125] : [200, 140];
  const el: Nokta =
    ta < 1.3
      ? [140 + 8 * Math.sin(don * Math.PI), 70] // şişeyi çevirir
      : ta < 2.3
        ? [124, 66 - 6 * (1 - giris2)]
        : bicakSap(bicakUc[0], bicakUc[1], -20);
  const damla = aralik(ta, 4.1, 4.9);
  return (
    <g>
      <Defs />
      <Tanimlar />
      <Atolye />
      <Golge x={120} y={133} rx={26} ry={2.6} />
      <Kasik cubuk="M84 110 L156 120" />
      <Sise govde={cz[1].d} kapak={cz[2].d} oran={belir(t, 0, 2)} />
      {/* dönme: etiket şeridi sağa kayar */}
      <clipPath id="etiketKirp">
        <rect x={101} y={50} width={38} height={75} />
      </clipPath>
      <g clipPath="url(#etiketKirp)">
        <path d={`M${104 + don * 30} 52 L${104 + don * 30} 122`} stroke="#fff" strokeOpacity={0.9 * (1 - don)} strokeWidth={2} />
        <path d={`M${104 - 30 + don * 30} 52 L${104 - 30 + don * 30} 122`} stroke="#fff" strokeOpacity={0.9 * don} strokeWidth={2} />
      </g>
      <Parca c={cz[7]} oran={ease(aralik(ta, 0, 1.0))} opak={1 - aralik(ta, 1.2, 1.6)} />
      {giris2 > 0 ? (
        <g transform={`translate(120 76) scale(${giris2}) translate(-120 -76)`}>
          <path d="M120 76 L120 60" stroke={MUREKKEP} strokeWidth={3.6} strokeLinecap="round" />
          <path d="M120 76 L120 60" stroke="url(#kasik)" strokeWidth={2.4} strokeLinecap="round" />
          <ellipse cx={120} cy={77} rx={6} ry={5} fill="url(#kasik)" stroke={MUREKKEP} strokeWidth={0.9} />
          <ellipse cx={120} cy={78} rx={3.5} ry={2.6} fill="#B07B45" opacity={0.6} />
        </g>
      ) : null}
      {delikler.map(([x, y], i) =>
        ta > delikZaman[i] ? <circle key={i} cx={x} cy={y} r={1.3} fill="#1E3A5F" opacity={0.8} /> : null,
      )}
      {damla > 0 && damla < 1 ? <ellipse cx={120} cy={131 + damla * 8} rx={1.2} ry={1.7} fill="#60A5FA" opacity={1 - damla} /> : null}
      {ta > 2.25 && ta < 4.3 ? <Bicak x={bicakUc[0]} y={bicakUc[1]} aci={-20} /> : null}
      <Kol omuz={[262, -38]} el={ta < 4.3 ? el : lerp(el, [250, -10], ease(aralik(ta, 4.3, 4.8)))} l1={95} l2={85} t={t} titre={0.2} />
    </g>
  );
};

// ---------- 4. Doldur ve as ----------
const Adim4: React.FC<{ t: number }> = ({ t }) => {
  const cz = A[3].cizgiler;
  const ta = t - BELIRME;
  const dolum = ease(aralik(ta, 0.3, 2.5));
  const dokuyor = ta > 0.2 && ta < 2.5;
  const ip = ease(aralik(ta, 2.7, 3.2));
  const kalk = -5 * ease(aralik(ta, 3.0, 3.4));
  const sal = ta > 3.3 ? 4 * Math.sin((ta - 3.3) * 2.6) * Math.exp(-(ta - 3.3) * 0.25) : 0;
  const kusGel = aralik(ta, 3.8, 4.7);
  const kusP = lerp([260, 40], [150, 116], ease(kusGel));
  const gaga = ta > 4.9 ? Math.max(0, Math.sin((ta - 4.9) * 9)) : 0;
  const bardakEgim = dokuyor ? -40 : -5;
  const bardakAgiz: Nokta = [113, 28];
  const el: Nokta = ta < 2.6 ? [bardakAgiz[0] + 14, bardakAgiz[1] - 6] : lerp([127, 22], [250, -20], ease(aralik(ta, 2.6, 3.0)));
  return (
    <g>
      <Defs />
      <Tanimlar />
      <Bahce />
      {/* dal */}
      <path d={cz[1].d} stroke="#5B3A1E" strokeWidth={5} strokeLinecap="round" fill="none" />
      <path d={cz[1].d} stroke="#8B5A2B" strokeWidth={3} strokeLinecap="round" fill="none" />
      {[30, 70, 170, 205].map((x, i) => (
        <ellipse key={x} cx={x} cy={16 + (i % 2) * 2} rx={7} ry={3.5} transform={`rotate(${i % 2 ? 25 : -20} ${x} ${17})`} fill="#5FA34A" stroke="#2F6B22" strokeWidth={0.6} />
      ))}
      <g transform={`rotate(${sal} 120 13)`}>
        {ip > 0 ? <path d="M120 13 L120 30" stroke="#9A6B3E" strokeWidth={1.1} pathLength={1} strokeDasharray="1 1" strokeDashoffset={1 - ip} /> : null}
        <g transform={`translate(0 ${kalk})`}>
          <Golge x={120} y={135 - kalk} rx={22 * (1 + kalk / 20)} ry={2.4} a={0.2} />
          <Kasik cubuk="M84 110 L156 120" />
          <Sise
            govde={cz[3].d}
            kapak={cz[4].d}
            etiket={cz[5].d}
            oran={belir(t, 0, 2)}
            ici={<Tohumlar x={100} y={132 - 70 * dolum} w={40} h={70 * dolum} tohum={11} />}
          />
          {kusGel >= 1 ? <Kus x={kusP[0]} y={kusP[1] - kalk} gaga={gaga} /> : null}
        </g>
      </g>
      {dokuyor
        ? Array.from({ length: 14 }, (_, i) => {
            const r = rastgele(i + 70);
            const f = (ta * 2.4 + r()) % 1;
            const p = lerp([bardakAgiz[0] + 2, bardakAgiz[1] + 2], [120 + (r() - 0.5) * 3, 44 + 80 * (1 - dolum)], f);
            const c = r();
            return <ellipse key={i} cx={p[0]} cy={p[1]} rx={1.1} ry={0.65} fill={c < 0.3 ? "#2B2B2B" : c < 0.65 ? "#F4D35E" : "#B5835A"} />;
          })
        : null}
      {ta < 2.9 ? (
        <g transform={`rotate(${bardakEgim} ${bardakAgiz[0]} ${bardakAgiz[1]})`} opacity={1 - aralik(ta, 2.6, 2.9)}>
          <path d={`M${bardakAgiz[0]} ${bardakAgiz[1]} L${bardakAgiz[0] + 22} ${bardakAgiz[1] - 3} L${bardakAgiz[0] + 20} ${bardakAgiz[1] - 18} L${bardakAgiz[0] + 2} ${bardakAgiz[1] - 16} Z`} fill="url(#kagitBardak)" stroke={MUREKKEP} strokeWidth={0.9} />
        </g>
      ) : null}
      {kusGel > 0 && kusGel < 1 ? <Kus x={kusP[0]} y={kusP[1]} kanat={Math.sin(ta * 40)} /> : null}
      <Kol omuz={[262, -38]} el={el} l1={95} l2={85} t={t} titre={0.2} />
    </g>
  );
};

// ---------- bitmiş ürün (alt kısım) ----------
const Bitmis: React.FC<{ t: number }> = ({ t }) => {
  const cz = A[3].cizgiler;
  const sal = 3 * Math.sin(t * 1.4);
  const gaga = Math.max(0, Math.sin(t * 6));
  return (
    <g transform="translate(0 18)">
      <Defs />
      <path d={cz[1].d} stroke="#5B3A1E" strokeWidth={5} strokeLinecap="round" fill="none" />
      <path d={cz[1].d} stroke="#8B5A2B" strokeWidth={3} strokeLinecap="round" fill="none" />
      <g transform={`rotate(${sal} 120 13)`}>
        <path d="M120 13 L120 25" stroke="#9A6B3E" strokeWidth={1.1} />
        <g transform="translate(0 -5)">
          <Kasik cubuk="M84 110 L156 120" />
          <Sise govde={cz[3].d} kapak={cz[4].d} etiket={cz[5].d} ici={<Tohumlar x={100} y={62} w={40} h={70} tohum={11} />} />
          <Kus x={150} y={116} gaga={gaga} />
          <Kus x={88} y={106} s={0.9} yon={1} gaga={Math.max(0, Math.sin(t * 5 + 2))} />
        </g>
      </g>
    </g>
  );
};

const EFEKTLER: Efekt[][] = [
  [
    ["sfx/kesik.wav", BELIRME + 0.6, 0.7, 0.4],
    ["sfx/kesik.wav", BELIRME + 1.7, 0.7, 0.4],
    ["sfx/kayma.wav", BELIRME + 2.9, 1.0, 0.35],
  ],
  [
    ["sfx/kesik.wav", BELIRME + 0.4, 0.7, 0.35],
    ["sfx/kesik.wav", BELIRME + 1.2, 0.7, 0.35],
    ["sfx/kesik.wav", BELIRME + 1.9, 0.7, 0.35],
    ["sfx/tohum.wav", BELIRME + 3.0, 2.0, 0.3],
  ],
  [
    ["sfx/kayma.wav", BELIRME + 0.0, 1.0, 0.3],
    ["sfx/pop.wav", BELIRME + 1.5, 0.4, 0.4],
    ["sfx/klik.wav", BELIRME + 2.6, 0.25, 0.4],
    ["sfx/klik.wav", BELIRME + 3.2, 0.25, 0.4],
    ["sfx/klik.wav", BELIRME + 3.8, 0.25, 0.4],
  ],
  [
    ["sfx/tohum.wav", BELIRME + 0.3, 2.2, 0.35],
    ["sfx/cik.wav", BELIRME + 4.6, 0.8, 0.45],
    ["sfx/cik.wav", BELIRME + 5.6, 0.8, 0.35],
  ],
];

export const kusYemligi: ProjeTanim = {
  id: "kus-yemligi",
  baslik: { once: "Pet şişeden", vurgu: "kuş", sonra: "yemliği yap" },
  guvenlikKisa: [
    ["Kesimi yetişkin yapar", "çocuk yem doldurur, asar"],
    ["Ayda bir yıka", "sabunlu su, hastalığı önler"],
    ["Kedilerden uzak as", "1,5–2 m yükseğe"],
  ],
  adimlar: [Adim1, Adim2, Adim3, Adim4],
  efektler: EFEKTLER,
  Bitmis,
  veri: V,
  anlatim: anlatim as unknown as Anlatim,
  anlatici,
};
