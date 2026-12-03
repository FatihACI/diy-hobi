// Sahnelerin ortak parçaları: noktalı kâğıt zemin, marka bandı, anlatım sesi, alttaki anlatıcı
import React from "react";
import { Audio, Video } from "@remotion/media";
import { AbsoluteFill, Img, Sequence, staticFile, useCurrentFrame, useVideoConfig } from "remotion";
import { ANLATIM } from "./Altyazi";
import { BASLA, BASLIK, R, W } from "./tema";
import anlaticiCfg from "./data/anlatici.json";
import { MUREKKEP, Tanimlar } from "./renkli";
import { rastgele } from "./yardimci";

export const useSaniye = () => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();
  return frame / fps;
};

export const Zemin: React.FC<{ children?: React.ReactNode }> = ({ children }) => (
  <AbsoluteFill
    style={{
      backgroundColor: R.kagit,
      backgroundImage: "radial-gradient(rgba(109,40,217,0.12) 2.2px, transparent 2.6px)",
      backgroundSize: "40px 40px",
      backgroundPosition: "-2px -2px",
    }}
  >
    {children}
  </AbsoluteFill>
);

export const MarkaBandi: React.FC<{ alfa?: number }> = ({ alfa = 1 }) => (
  <div style={{ position: "absolute", left: 60, top: 70, display: "flex", alignItems: "center", gap: 14, opacity: alfa }}>
    <Img src={staticFile("icon-512.png")} style={{ width: 72, height: 72 }} />
    <span style={{ fontFamily: BASLIK, fontWeight: 700, fontSize: 38, color: R.mor }}>Protyp</span>
  </div>
);

export const Anlatim: React.FC<{ ad: string }> = ({ ad }) => {
  const { fps } = useVideoConfig();
  return (
    <Sequence from={Math.round(BASLA * fps)} name={`Ses ${ad}`} layout="none">
      <Audio src={staticFile(`ses/${ad}.wav`)} />
    </Sequence>
  );
};

/** Alttaki anlatıcı: avatar servisinden gelen konuşan karakter videosu (public/anlatici/<ad>.mp4).
 *  Video yoksa yerinde bitmiş ürün (parlak düğmeler) döner. Ses ayrı (Anlatim), video sessiz oynar. */
export const Anlatici: React.FC<{ ad: string }> = ({ ad }) => {
  const t = useSaniye();
  if (ANLATICI_CFG.video) {
    return (
      <div style={{ position: "absolute", left: 0, right: 0, bottom: 0, height: ANLATICI.yukseklik, overflow: "hidden" }}>
        <Video src={staticFile(`anlatici/${ad}.mp4`)} muted objectFit="cover" style={{ width: "100%", height: "100%" }} />
      </div>
    );
  }
  return (
    <svg width={W} height={ANLATICI.yukseklik} viewBox="0 0 240 180" style={{ position: "absolute", left: 0, bottom: 0 }}>
      <Tanimlar />
      <ellipse cx={120} cy={150} rx={80} ry={8} fill="#3A2412" opacity={0.18} filter="url(#bulanik)" />
      <g transform={`translate(95 95) rotate(${-8 + 6 * Math.sin(t * 1.2)})`}>
        <BuyukDugme r={38} delik={4} />
      </g>
      <g transform={`translate(160 118) rotate(${10 + 5 * Math.sin(t * 1.5 + 1)})`}>
        <BuyukDugme r={26} delik={2} />
      </g>
    </svg>
  );
};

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

export const ANLATICI = { yukseklik: 760 };
const ANLATICI_CFG = anlaticiCfg as { video: boolean };

/** Sahne süresi: anlatım + nefes payı, en az taban */
export const sahneSuresi = (ad: string, taban: number, fps: number) => Math.round(Math.max(taban, BASLA + ANLATIM[ad].sure + 0.9) * fps);
