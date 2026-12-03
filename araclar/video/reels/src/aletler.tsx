// Projeler arasında ortak aletler ve sahne parçaları (viewBox birimiyle): matkap, testere, vidalama, talaş, kuş, bahçe.
import React from "react";
import { MUREKKEP } from "./renkli";
import { rastgele, type Nokta } from "./yardimci";

export const AletDefs: React.FC = () => (
  <defs>
    <linearGradient id="cam" x1="0" y1="0" x2="0" y2="1">
      <stop offset="0" stopColor="#F3D9AE" />
      <stop offset="1" stopColor="#DDAE73" />
    </linearGradient>
    <linearGradient id="camKoyu" x1="0" y1="0" x2="1" y2="0">
      <stop offset="0" stopColor="#D9A66A" />
      <stop offset="1" stopColor="#B98549" />
    </linearGradient>
    <linearGradient id="gok" x1="0" y1="0" x2="0" y2="1">
      <stop offset="0" stopColor="#BFE3FA" />
      <stop offset="1" stopColor="#EAF6FD" />
    </linearGradient>
    <linearGradient id="cim" x1="0" y1="0" x2="0" y2="1">
      <stop offset="0" stopColor="#86C46B" />
      <stop offset="1" stopColor="#4E8F3A" />
    </linearGradient>
    <linearGradient id="kirmizi" x1="0" y1="0" x2="0" y2="1">
      <stop offset="0" stopColor="#F87171" />
      <stop offset="1" stopColor="#B91C1C" />
    </linearGradient>
    <linearGradient id="kabuk" x1="0" y1="0" x2="1" y2="0">
      <stop offset="0" stopColor="#6B4423" />
      <stop offset="0.5" stopColor="#8B5E34" />
      <stop offset="1" stopColor="#5A3A1E" />
    </linearGradient>
  </defs>
);

/** Ahşap damar çizgileri (dikdörtgen içinde) */
export const Damar: React.FC<{ x: number; y: number; w: number; h: number; tohum: number; dikey?: boolean }> = ({ x, y, w, h, tohum, dikey }) => {
  const r = rastgele(tohum);
  const n = Math.max(2, Math.floor((dikey ? w : h) / 7));
  return (
    <g opacity={0.35}>
      {Array.from({ length: n }, (_, i) => {
        const k = ((i + 0.5) / n) * (dikey ? w : h);
        const s = (r() - 0.5) * 3;
        return dikey ? (
          <path key={i} d={`M${x + k} ${y + 1} Q${x + k + s} ${y + h / 2} ${x + k - s * 0.5} ${y + h - 1}`} fill="none" stroke="#9C6B36" strokeWidth={0.5} />
        ) : (
          <path key={i} d={`M${x + 1} ${y + k} Q${x + w / 2} ${y + k + s} ${x + w - 1} ${y + k - s * 0.5}`} fill="none" stroke="#9C6B36" strokeWidth={0.5} />
        );
      })}
    </g>
  );
};

/** Akü matkap. (x,y) = uç noktası, aci: matkabın baktığı yön (90 = aşağı), donuyor: uç spirali kayar */
export const Matkap: React.FC<{ x: number; y: number; aci?: number; donuyor?: boolean; t?: number; uc?: "matkap" | "panc" | "bits"; s?: number }> = ({
  x,
  y,
  aci = 90,
  donuyor,
  t = 0,
  uc = "matkap",
  s = 1,
}) => (
  // yerel: uç (0,0), gövde -x yönünde değil; matkap ekseni +x → uç. Döndürme ile hizalanır.
  <g transform={`translate(${x} ${y}) rotate(${aci - 90}) scale(${s})`}>
    {/* uç */}
    {uc === "panc" ? (
      <g>
        <rect x={-6} y={-8} width={12} height={8} fill="url(#metal)" stroke={MUREKKEP} strokeWidth={0.7} />
        <path d="M-6 0 l1.5 1.5 l1.5 -1.5 l1.5 1.5 l1.5 -1.5 l1.5 1.5 l1.5 -1.5 l1.5 1.5 l1.5 -1.5" fill="none" stroke="#4B5563" strokeWidth={0.6} />
        <path d="M0 0 L0 3" stroke="#9CA3AF" strokeWidth={1} />
      </g>
    ) : (
      <g>
        <path d="M0 0 L0 -14" stroke="url(#metal)" strokeWidth={uc === "bits" ? 1.8 : 1.6} strokeLinecap="round" />
        <path d="M-0.8 -2 L0.8 -4.5 M-0.8 -5 L0.8 -7.5 M-0.8 -8 L0.8 -10.5" stroke="#6B7280" strokeWidth={0.5} transform={donuyor ? `translate(0 ${-((t * 30) % 3)})` : undefined} />
      </g>
    )}
    {/* mandren */}
    <path d="M-3.5 -14 L3.5 -14 L4.5 -21 L-4.5 -21 Z" fill="#374151" stroke={MUREKKEP} strokeWidth={0.7} />
    {/* gövde */}
    <path d="M-7 -21 L7 -21 L8 -40 Q8 -44 4 -44 L-14 -44 Q-18 -44 -18 -40 L-18 -36 Q-18 -32 -14 -32 L-7 -32 Z" fill="url(#turuncu)" stroke={MUREKKEP} strokeWidth={0.9} strokeLinejoin="round" />
    {/* sap + batarya */}
    <path d="M-14 -32 L-8 -32 L-6 -12 L-12 -12 Z" fill="url(#koyu)" stroke={MUREKKEP} strokeWidth={0.8} />
    <rect x={-16} y={-12} width={12} height={6} rx={1.5} fill="#1F2937" stroke={MUREKKEP} strokeWidth={0.8} />
    <rect x={-4} y={-40} width={8} height={3} rx={1} fill="#fff" opacity={0.35} />
    {donuyor ? <path d="M7 -10 A8 3 0 0 1 -7 -10" fill="none" stroke="#9CA3AF" strokeWidth={0.5} strokeDasharray="1.5 1.5" strokeDashoffset={-t * 40} /> : null}
  </g>
);
/** Matkap sapının dünya koordinatı (el için) */
export const matkapSap = (x: number, y: number, aci = 90, s = 1): Nokta => {
  const r = ((aci - 90) * Math.PI) / 180;
  const lx = -10 * s,
    ly = -24 * s;
  return [x + lx * Math.cos(r) - ly * Math.sin(r), y + lx * Math.sin(r) + ly * Math.cos(r)];
};

/** El testeresi: (x,y) bıçak ucu, aci: bıçağın yönü (derece), sap sağda */
export const Testere: React.FC<{ x: number; y: number; aci?: number }> = ({ x, y, aci = -20 }) => (
  <g transform={`translate(${x} ${y}) rotate(${aci})`}>
    <path d="M0 0 L62 -6 L62 4 L0 3 Z" fill="url(#metal)" stroke={MUREKKEP} strokeWidth={0.8} strokeLinejoin="round" />
    <path d={Array.from({ length: 20 }, (_, i) => `${i === 0 ? "M" : "L"}${i * 3} ${3 + (i % 2) * 1.6}`).join(" ")} fill="none" stroke="#4B5563" strokeWidth={0.5} />
    <path d="M60 -8 L76 -8 Q82 -8 82 -2 L82 4 Q82 10 76 10 L60 10 Z" fill="url(#kirmizi)" stroke={MUREKKEP} strokeWidth={0.9} />
    <rect x={66} y={-3} width={10} height={6} rx={2.5} fill="#7F1D1D" />
  </g>
);
export const testereSap = (x: number, y: number, aci = -20): Nokta => {
  const r = (aci * Math.PI) / 180;
  return [x + 72 * Math.cos(r) - 1 * Math.sin(r), y + 72 * Math.sin(r) + 1 * Math.cos(r)];
};

/** Talaş/toz: kısa ömürlü yerçekimli parçacıklar */
export const Talas: React.FC<{ t: number; x: number; y: number; renk?: string; adet?: number; yayilma?: number; tohum?: number }> = ({
  t,
  x,
  y,
  renk = "#E2B97F",
  adet = 12,
  yayilma = 8,
  tohum = 1,
}) => (
  <>
    {Array.from({ length: adet }, (_, i) => {
      const r = rastgele(tohum * 100 + i);
      const omur = 0.5 + r() * 0.4;
      const f = (t + r() * omur) % omur;
      const px = x + (r() - 0.5) * yayilma * 2.2 * f;
      const py = y - r() * 10 * f + 30 * f * f;
      return <rect key={i} x={px} y={py} width={0.9 + r()} height={0.6} fill={renk} opacity={0.85 * (1 - f / omur)} transform={`rotate(${r() * 180} ${px} ${py})`} />;
    })}
  </>
);

export const Kus: React.FC<{ x: number; y: number; s?: number; gaga?: number; kanat?: number; yon?: 1 | -1 }> = ({ x, y, s = 1, gaga = 0, kanat = 0, yon = -1 }) => (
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

export const Bahce: React.FC = () => (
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

/** Ölçü oku + etiket */
export const Olcu: React.FC<{ x1: number; y1: number; x2: number; y2: number; yazi: string; alfa?: number }> = ({ x1, y1, x2, y2, yazi, alfa = 1 }) => {
  const mx = (x1 + x2) / 2,
    my = (y1 + y2) / 2;
  return (
    <g opacity={alfa}>
      <path d={`M${x1} ${y1} L${x2} ${y2}`} stroke="#6D28D9" strokeWidth={0.9} markerStart="" />
      <circle cx={x1} cy={y1} r={1.2} fill="#6D28D9" />
      <circle cx={x2} cy={y2} r={1.2} fill="#6D28D9" />
      <rect x={mx - 11} y={my - 5} width={22} height={10} rx={5} fill="#fff" stroke="#6D28D9" strokeWidth={0.6} />
      <text x={mx} y={my + 2.6} textAnchor="middle" fontSize={6.5} fontWeight={700} fill="#6D28D9" fontFamily="Inter, sans-serif">
        {yazi}
      </text>
    </g>
  );
};
