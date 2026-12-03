// Sahnelerin ortak parçaları: noktalı kâğıt zemin, marka bandı, anlatım sesi, alttaki anlatıcı
import React from "react";
import { Audio, Video } from "@remotion/media";
import { AbsoluteFill, Img, Sequence, staticFile, useCurrentFrame, useVideoConfig } from "remotion";
import { useProje } from "./baglam";
import type { Anlatim as AnlatimVeri } from "./projeler/tip";
import { BASLA, BASLIK, R, W } from "./tema";
import { Tanimlar } from "./renkli";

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
  const { id } = useProje();
  return (
    <Sequence from={Math.round(BASLA * fps)} name={`Ses ${ad}`} layout="none">
      <Audio src={staticFile(`ses/${id}/${ad}.wav`)} />
    </Sequence>
  );
};

/** Alttaki anlatıcı: avatar servisinden gelen konuşan karakter videosu (public/anlatici/<id>/<ad>.mp4).
 *  Video yoksa yerinde projenin bitmiş ürünü döner. Ses ayrı (Anlatim), video sessiz oynar. */
export const Anlatici: React.FC<{ ad: string }> = ({ ad }) => {
  const t = useSaniye();
  const { id, anlatici, Bitmis } = useProje();
  if (anlatici.video) {
    return (
      <div style={{ position: "absolute", left: 0, right: 0, bottom: 0, height: ANLATICI.yukseklik, overflow: "hidden" }}>
        <Video src={staticFile(`anlatici/${id}/${ad}.mp4`)} muted objectFit="cover" style={{ width: "100%", height: "100%" }} />
      </div>
    );
  }
  return (
    <svg width={W} height={ANLATICI.yukseklik} viewBox="0 0 240 180" style={{ position: "absolute", left: 0, bottom: 0 }}>
      <Tanimlar />
      <ellipse cx={120} cy={150} rx={80} ry={8} fill="#3A2412" opacity={0.18} filter="url(#bulanik)" />
      <Bitmis t={t} />
    </svg>
  );
};

export const ANLATICI = { yukseklik: 760 };

/** Sahne süresi: anlatım + nefes payı, en az taban */
export const sahneSuresi = (anlatim: AnlatimVeri, ad: string, taban: number, fps: number) => Math.round(Math.max(taban, BASLA + (anlatim[ad]?.sure ?? 0) + 0.9) * fps);
