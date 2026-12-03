// Uygulamadaki karakalem çizgisi: koyu ana çizgi + hafif kaymış silik çizgi. oran<1: çizilerek belirme.
import React from "react";
import { R } from "./tema";

export type CizgiVeri = { d: string; w?: number; dolgu?: boolean; kesik?: boolean; L?: number };
export type CizimVeri = { cizgiler: CizgiVeri[] };

export const Cizgi: React.FC<{ c: CizgiVeri; oran?: number; dolguRenk?: string }> = ({ c, oran = 1, dolguRenk = R.kagit }) => {
  if (oran <= 0) return null;
  const w = c.w ?? 1.4;
  const dolgu = c.dolgu ? Math.max(0, Math.min(1, (oran - 0.6) / 0.4)) : 0;
  // kesik çizgide çizilme yerine solma (dasharray kesikliğe ayrılmış)
  const ciz = c.kesik
    ? { strokeDasharray: "3 3", opacity: oran }
    : oran < 1
      ? { pathLength: 1, strokeDasharray: "1 1", strokeDashoffset: 1 - oran }
      : {};
  return (
    <g>
      {c.dolgu ? <path d={c.d} fill={dolguRenk} fillOpacity={dolgu} stroke="none" /> : null}
      <path
        d={c.d}
        transform="translate(0.9 0.7)"
        fill="none"
        stroke={R.kalem}
        strokeOpacity={0.3}
        strokeWidth={w * 0.7}
        strokeLinecap="round"
        strokeLinejoin="round"
        {...ciz}
      />
      <path d={c.d} fill="none" stroke={R.kalem} strokeOpacity={0.88} strokeWidth={w} strokeLinecap="round" strokeLinejoin="round" {...ciz} />
    </g>
  );
};

/** Toplam uzunluğa göre sırayla çizilme: her çizgi için 0..1 */
export function belirmeOranlari(cizgiler: CizgiVeri[], ilerleme: number) {
  const top = cizgiler.reduce((s, c) => s + (c.L ?? 50), 0);
  let hedef = top * ilerleme;
  return cizgiler.map((c) => {
    const L = c.L ?? 50;
    const o = Math.max(0, Math.min(1, hedef / L));
    hedef -= L;
    return o;
  });
}
