// Renkli/gölgeli sahne parçaları: malzeme renkleri (degrade), yumuşak gölge, atölye zemini, gerçekçi kollar (haki gömlek + nitril eldiven).
import React from "react";
import type { CizgiVeri } from "./Cizgi";
import type { Nokta } from "./yardimci";

export const MUREKKEP = "#3A2F2A"; // kontur: koyu kahve (siyah yerine, daha sıcak)

export const Tanimlar: React.FC = () => (
  <defs>
    <linearGradient id="duvar" x1="0" y1="0" x2="0" y2="1">
      <stop offset="0" stopColor="#F6F0E6" />
      <stop offset="1" stopColor="#E9DDCB" />
    </linearGradient>
    <linearGradient id="masa" x1="0" y1="0" x2="0" y2="1">
      <stop offset="0" stopColor="#D2A06A" />
      <stop offset="1" stopColor="#A06A38" />
    </linearGradient>
    <linearGradient id="silikon" x1="0" y1="0" x2="0" y2="1">
      <stop offset="0" stopColor="#FBC3D6" />
      <stop offset="1" stopColor="#E487AA" />
    </linearGradient>
    <linearGradient id="silikonGoz" x1="0" y1="0" x2="0" y2="1">
      <stop offset="0" stopColor="#D56F96" />
      <stop offset="1" stopColor="#F2A9C3" />
    </linearGradient>
    <linearGradient id="recine" x1="0" y1="0" x2="1" y2="1">
      <stop offset="0" stopColor="#C4B5FD" />
      <stop offset="0.5" stopColor="#8B5CF6" />
      <stop offset="1" stopColor="#5B21B6" />
    </linearGradient>
    <linearGradient id="bardak" x1="0" y1="0" x2="1" y2="0">
      <stop offset="0" stopColor="#FFFFFF" stopOpacity="0.95" />
      <stop offset="1" stopColor="#DCE7F3" stopOpacity="0.9" />
    </linearGradient>
    <linearGradient id="plastik" x1="0" y1="0" x2="0" y2="1">
      <stop offset="0" stopColor="#FFFFFF" />
      <stop offset="1" stopColor="#CBD2DB" />
    </linearGradient>
    <linearGradient id="turuncu" x1="0" y1="0" x2="1" y2="1">
      <stop offset="0" stopColor="#FDBA74" />
      <stop offset="1" stopColor="#EA580C" />
    </linearGradient>
    <linearGradient id="metal" x1="0" y1="0" x2="1" y2="0">
      <stop offset="0" stopColor="#6B7280" />
      <stop offset="0.45" stopColor="#E5E7EB" />
      <stop offset="1" stopColor="#4B5563" />
    </linearGradient>
    <linearGradient id="koyu" x1="0" y1="0" x2="1" y2="0">
      <stop offset="0" stopColor="#4B5563" />
      <stop offset="1" stopColor="#1F2937" />
    </linearGradient>
    <linearGradient id="zimpara" x1="0" y1="0" x2="0" y2="1">
      <stop offset="0" stopColor="#EED6A8" />
      <stop offset="1" stopColor="#C9A36B" />
    </linearGradient>
    <linearGradient id="gomlek" x1="0" y1="0" x2="1" y2="1">
      <stop offset="0" stopColor="#6E7C55" />
      <stop offset="1" stopColor="#47523A" />
    </linearGradient>
    <linearGradient id="eldiven" x1="0" y1="0" x2="1" y2="1">
      <stop offset="0" stopColor="#DCEBFF" />
      <stop offset="1" stopColor="#93C5FD" />
    </linearGradient>
    <filter id="bulanik" x="-50%" y="-50%" width="200%" height="200%">
      <feGaussianBlur stdDeviation="2.2" />
    </filter>
    <filter id="parilti" x="-50%" y="-50%" width="200%" height="200%">
      <feGaussianBlur stdDeviation="4" />
    </filter>
  </defs>
);

/** Atölye: duvar + ahşap masa (masa çizgisi y≈134) */
export const Atolye: React.FC = () => (
  <g>
    <rect x={0} y={0} width={240} height={150} fill="url(#duvar)" />
    <path d="M0 133 Q120 129 240 134 L240 150 L0 150 Z" fill="url(#masa)" />
    <path d="M0 133 Q120 129 240 134" fill="none" stroke="#7C4A22" strokeWidth={1.2} strokeOpacity={0.7} />
    {[139, 144, 148].map((y, i) => (
      <path key={y} d={`M${-5 + i * 30} ${y} Q${70 + i * 9} ${y - 1.5} ${140 + i * 5} ${y} T${260} ${y - 0.5}`} fill="none" stroke="#8B5A2B" strokeOpacity={0.25} strokeWidth={0.6} />
    ))}
  </g>
);

export const Golge: React.FC<{ x: number; y: number; rx: number; ry?: number; a?: number }> = ({ x, y, rx, ry = 2.6, a = 0.28 }) => (
  <ellipse cx={x} cy={y} rx={rx} ry={ry} fill="#3A2412" opacity={a} filter="url(#bulanik)" />
);

/** Renkli parça: verinin şekli, istenen dolgu, sıcak kontur. oran<1: belirerek gelir */
export const Parca: React.FC<{ c: CizgiVeri; dolgu?: string; oran?: number; kontur?: number; opak?: number }> = ({ c, dolgu, oran = 1, kontur, opak = 1 }) => {
  if (oran <= 0) return null;
  const w = kontur ?? (c.w ?? 1.4) * 0.8;
  const dol = Math.max(0, Math.min(1, (oran - 0.5) / 0.5));
  const ciz = c.kesik ? { strokeDasharray: "3 3", opacity: oran } : oran < 1 ? { pathLength: 1, strokeDasharray: "1 1", strokeDashoffset: 1 - oran } : {};
  return (
    <g opacity={opak}>
      {dolgu ? <path d={c.d} fill={dolgu} fillOpacity={dol} stroke="none" /> : null}
      <path d={c.d} fill="none" stroke={MUREKKEP} strokeOpacity={0.9} strokeWidth={w} strokeLinecap="round" strokeLinejoin="round" {...ciz} />
    </g>
  );
};

/** Parlak sıvı yüzey: dalgalı üst kenarlı reçine dolgusu */
export const Sivi: React.FC<{ x: number; y: number; w: number; h: number; t: number; dalga: number; tohum: number; sim?: boolean; alfa?: number }> = ({
  x,
  y,
  w,
  h,
  t,
  dalga,
  tohum,
  sim = true,
  alfa = 0.92,
}) => {
  if (h <= 0.2) return null;
  const n = 8;
  let ust = "";
  for (let i = 0; i <= n; i++) {
    const px = x + (w * i) / n;
    const py = y + Math.sin(t * 9 + i * 1.3 + tohum) * dalga;
    ust += `${i === 0 ? "M" : "L"}${px.toFixed(2)} ${py.toFixed(2)} `;
  }
  const d = `${ust} L${x + w} ${y + h} L${x} ${y + h} Z`;
  const r = mulberry(tohum + 7);
  return (
    <g opacity={alfa}>
      <path d={d} fill="url(#recine)" />
      {sim
        ? Array.from({ length: Math.floor(w * 0.45) }, (_, i) => (
            <circle key={i} cx={x + r() * w} cy={y + 1 + r() * Math.max(0, h - 1.5)} r={0.35 + r() * 0.45} fill={r() < 0.65 ? "#FCD34D" : "#FFFFFF"} opacity={0.95} />
          ))
        : null}
      <path d={`M${x + 2} ${y + 1.6} L${x + w * 0.45} ${y + 1.2}`} stroke="#fff" strokeOpacity={0.75} strokeWidth={0.9} strokeLinecap="round" />
    </g>
  );
};

function mulberry(a: number) {
  let s = a >>> 0;
  return () => {
    s += 0x6d2b79f5;
    let t = s;
    t = Math.imul(t ^ (t >>> 15), t | 1);
    t ^= t + Math.imul(t ^ (t >>> 7), t | 61);
    return ((t ^ (t >>> 14)) >>> 0) / 4294967296;
  };
}

/** Kol: ekran dışındaki omuzdan (omuz) hedefe; haki gömlek kolu + eldivenli el (avuç hedefte) */
export const Kol: React.FC<{ omuz: Nokta; el: Nokta; l1?: number; l2?: number; kalinlik?: number; titre?: number; t?: number }> = ({
  omuz,
  el,
  l1 = 80,
  l2 = 70,
  kalinlik = 15,
  titre = 0,
  t = 0,
}) => {
  const hx0 = el[0] + Math.sin(t * 7.3) * titre,
    hy0 = el[1] + Math.cos(t * 6.1) * titre;
  const [sx, sy] = omuz;
  const dx = hx0 - sx,
    dy = hy0 - sy;
  const d = Math.max(Math.abs(l1 - l2) + 0.01, Math.min(l1 + l2 - 0.01, Math.hypot(dx, dy)));
  const a = Math.atan2(dy, dx);
  const b = Math.acos(Math.max(-1, Math.min(1, (l1 * l1 + d * d - l2 * l2) / (2 * l1 * d))));
  // dirsek dışa/yukarı (omuz sağ üstte)
  const e1: Nokta = [sx + Math.cos(a - b) * l1, sy + Math.sin(a - b) * l1];
  const e2: Nokta = [sx + Math.cos(a + b) * l1, sy + Math.sin(a + b) * l1];
  const [ex, ey] = e1[0] > e2[0] ? e1 : e2;
  const ang = Math.atan2(hy0 - ey, hx0 - ex);
  const hx = ex + Math.cos(ang) * l2,
    hy = ey + Math.sin(ang) * l2;
  const kolD = `M${sx} ${sy} L${ex} ${ey} L${hx - Math.cos(ang) * 6} ${hy - Math.sin(ang) * 6}`;
  const derece = (ang * 180) / Math.PI;
  return (
    <g>
      <path d={kolD} fill="none" stroke={MUREKKEP} strokeWidth={kalinlik + 1.6} strokeLinecap="round" strokeLinejoin="round" />
      <path d={kolD} fill="none" stroke="url(#gomlek)" strokeWidth={kalinlik} strokeLinecap="round" strokeLinejoin="round" />
      {/* kıvrım gölgesi */}
      <path d={`M${ex} ${ey} L${(ex + hx) / 2} ${(ey + hy) / 2}`} stroke="#2F3826" strokeOpacity={0.35} strokeWidth={kalinlik * 0.25} strokeLinecap="round" />
      <g transform={`translate(${hx} ${hy}) rotate(${derece})`}>
        {/* manşet */}
        <rect x={-9} y={-kalinlik * 0.42} width={4} height={kalinlik * 0.84} rx={1.5} fill="#B9C6E8" stroke={MUREKKEP} strokeWidth={0.8} />
        {/* avuç + başparmak + parmaklar */}
        <ellipse cx={0} cy={0} rx={7.5} ry={6} fill="url(#eldiven)" stroke={MUREKKEP} strokeWidth={0.9} />
        <ellipse cx={1} cy={-6} rx={4} ry={2.3} transform="rotate(-30 1 -6)" fill="url(#eldiven)" stroke={MUREKKEP} strokeWidth={0.8} />
        {[-3, 0, 3].map((y) => (
          <path key={y} d={`M5 ${y} q4 0.5 5.5 ${y * 0.15 + 1.2}`} fill="none" stroke={MUREKKEP} strokeWidth={0.6} strokeOpacity={0.7} />
        ))}
      </g>
    </g>
  );
};

/** Hafif yaylanan geçiş (aşma + oturma) */
export const yay = (x: number) => {
  const v = Math.max(0, Math.min(1, x));
  return 1 - Math.exp(-6 * v) * Math.cos(9 * v);
};
