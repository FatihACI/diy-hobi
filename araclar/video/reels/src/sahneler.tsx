// Reels sahneleri (1080×1920): üstte bilgi / adım sahnesi, ortada altyazı, altta anlatıcı.
import React from "react";
import { Audio } from "@remotion/media";
import { Easing, Img, Interactive, Sequence, interpolate, staticFile, useCurrentFrame, useVideoConfig } from "remotion";
import veri from "./data/veri.json";
import { ADIM_SAHNELERI, ADIM_SESLERI } from "./adimlar";
import { Altyazi, ANLATIM } from "./Altyazi";
import { Anlatici, Anlatim, MarkaBandi, Zemin, useSaniye } from "./ortak";
import { BASLA, BASLIK, GOVDE, R, W } from "./tema";

type Proje = {
  ad: string;
  sure: string;
  zorluk: string;
  malzemeler: { ad: string; miktar: string }[];
  adimlar: { baslik: string; aciklama: string }[];
  ipuclari: string[];
};
const P = (veri as unknown as { proje: Proje }).proje;

const giris = (frame: number, fps: number, bas = 0, sure = 0.6) =>
  interpolate(frame, [bas * fps, (bas + sure) * fps], [0, 1], { extrapolateLeft: "clamp", extrapolateRight: "clamp", easing: Easing.bezier(0.16, 1, 0.3, 1) });

// ---------- 1. Giriş ----------
export const Giris: React.FC = () => {
  const ad = "01-giris";
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();
  return (
    <Zemin>
      <Anlatim ad={ad} />
      <MarkaBandi alfa={giris(frame, fps)} />
      <Interactive.Div
        name="Kategori"
        style={{ position: "absolute", left: 80, top: 255, fontFamily: GOVDE, fontWeight: 700, fontSize: 42, color: R.mor, letterSpacing: 1, opacity: giris(frame, fps) }}
      >
        EPOKSİ REÇİNE · {P.zorluk.toLocaleUpperCase("tr")}
      </Interactive.Div>
      <Interactive.Div
        name="Başlık"
        style={{
          position: "absolute",
          left: 74,
          top: 320,
          fontFamily: BASLIK,
          fontWeight: 800,
          fontSize: 124,
          lineHeight: 1.08,
          color: R.yazi,
          opacity: giris(frame, fps, 0.3, 0.7),
          translate: interpolate(frame, [0.3 * fps, 1.0 * fps], ["0px 40px", "0px 0px"], {
            extrapolateLeft: "clamp",
            extrapolateRight: "clamp",
            easing: Easing.bezier(0.16, 1, 0.3, 1),
          }),
        }}
      >
        Evde <span style={{ background: R.mor, color: "#fff", borderRadius: 30, padding: "0 18px" }}>epoksi</span>
        <br />
        düğme yap
      </Interactive.Div>
      <Interactive.Div
        name="Süre"
        style={{
          position: "absolute",
          left: 80,
          top: 640,
          fontFamily: GOVDE,
          fontWeight: 700,
          fontSize: 40,
          color: R.mor,
          background: R.morAcik,
          borderRadius: 40,
          padding: "10px 26px",
          opacity: giris(frame, fps, 0.9),
        }}
      >
        {P.sure}
      </Interactive.Div>
      <Altyazi ad={ad} y={1040} />
      <Anlatici ad={ad} />
    </Zemin>
  );
};

// ---------- 2. Malzemeler ----------
export const Malzemeler: React.FC = () => {
  const ad = "02-malzeme";
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();
  const k = ANLATIM[ad].kelimeler;
  const bas = BASLA + (k[2]?.startMs ?? 1000) / 1000;
  const son = BASLA + k[k.length - 1].startMs / 1000;
  const n = P.malzemeler.length;
  return (
    <Zemin>
      <Anlatim ad={ad} />
      <MarkaBandi />
      <Interactive.Div name="Başlık" style={{ position: "absolute", left: 74, top: 200, fontFamily: BASLIK, fontWeight: 800, fontSize: 88, color: R.yazi, opacity: giris(frame, fps) }}>
        Malzemeler
      </Interactive.Div>
      {P.malzemeler.map((m, i) => {
        const ti = bas + ((son - bas) * i * 0.92) / Math.max(1, n - 1);
        const b = giris(frame, fps, ti - 0.15, 0.45);
        return (
          <div
            key={i}
            style={{
              position: "absolute",
              left: 74,
              top: 350 + i * 128,
              width: 932,
              height: 106,
              borderRadius: 26,
              background: R.kart,
              boxShadow: "0 8px 20px rgba(26,26,51,0.07)",
              display: "flex",
              alignItems: "center",
              padding: "0 34px 0 30px",
              gap: 26,
              opacity: b,
              translate: `${-60 * (1 - b)}px 0px`,
            }}
          >
            <div style={{ width: 50, height: 50, borderRadius: 14, background: R.mor, color: "#fff", display: "flex", alignItems: "center", justifyContent: "center", fontSize: 34, fontWeight: 800 }}>✓</div>
            <div style={{ flex: 1, fontFamily: GOVDE, fontWeight: 700, fontSize: 44, color: R.yazi }}>{m.ad}</div>
            <div style={{ fontFamily: GOVDE, fontSize: 38, color: R.yazi2 }}>{m.miktar}</div>
          </div>
        );
      })}
      <Altyazi ad={ad} y={1060} />
      <Anlatici ad={ad} />
    </Zemin>
  );
};

// ---------- 3. Güvenlik ----------
const KISA_GUVENLIK: [string, string][] = [
  ["Nitril eldiven", "+ havalandırma"],
  ["Cilde bulaşırsa", "sabunlu su (alkol değil)"],
  ["Delerken gözlük", "parça sabit, elde değil"],
];
export const Guvenlik: React.FC = () => {
  const ad = "03-guvenlik";
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();
  const k = ANLATIM[ad].kelimeler;
  return (
    <Zemin>
      <Anlatim ad={ad} />
      <MarkaBandi />
      <div style={{ position: "absolute", left: 74, top: 200, width: 932, height: 760, borderRadius: 36, background: R.uyariAcik, boxShadow: "0 8px 20px rgba(26,26,51,0.07)", opacity: giris(frame, fps) }}>
        <div style={{ position: "absolute", left: 50, top: 60, display: "flex", alignItems: "center", gap: 26 }}>
          <svg width={110} height={96} viewBox="-55 -52 110 96">
            <path d="M0 -50 L54 42 L-54 42 Z" fill={R.uyari} />
            <text x={0} y={30} textAnchor="middle" fontSize={62} fontWeight={800} fill="#fff" fontFamily={BASLIK}>
              !
            </text>
          </svg>
          <span style={{ fontFamily: BASLIK, fontWeight: 800, fontSize: 70, color: R.uyari }}>Önce güvenlik</span>
        </div>
        {KISA_GUVENLIK.map(([b1, b2], i) => {
          const ti = BASLA + k[Math.floor(k.length * (0.12 + 0.3 * i))].startMs / 1000;
          const b = giris(frame, fps, ti - 0.1, 0.5);
          return (
            <div key={i} style={{ position: "absolute", left: 50, top: 240 + i * 165, display: "flex", gap: 26, opacity: b, translate: `${40 * (1 - b)}px 0px` }}>
              <div style={{ width: 56, height: 56, borderRadius: 28, background: R.uyari, color: "#fff", fontFamily: BASLIK, fontWeight: 800, fontSize: 32, display: "flex", alignItems: "center", justifyContent: "center", flexShrink: 0 }}>
                {i + 1}
              </div>
              <div>
                <div style={{ fontFamily: GOVDE, fontWeight: 700, fontSize: 50, color: R.yazi }}>{b1}</div>
                <div style={{ fontFamily: GOVDE, fontSize: 40, color: R.yazi2 }}>{b2}</div>
              </div>
            </div>
          );
        })}
      </div>
      <Altyazi ad={ad} y={1060} />
      <Anlatici ad={ad} />
    </Zemin>
  );
};

// ---------- 4–7. Adımlar ----------
const S_Y = 470;
const S_H = (W * 150) / 240;
export const Adim: React.FC<{ k: number }> = ({ k }) => {
  const ad = `0${4 + k}-adim${k + 1}`;
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();
  const t = useSaniye();
  const Sahne = ADIM_SAHNELERI[k];
  const n = P.adimlar.length;
  const adim = P.adimlar[k];
  return (
    <Zemin>
      <Anlatim ad={ad} />
      <MarkaBandi />
      <div style={{ position: "absolute", left: 74, top: 190, display: "flex", gap: 16 }}>
        {Array.from({ length: n }, (_, i) => (
          <div
            key={i}
            style={{
              width: 74,
              height: 60,
              borderRadius: 30,
              background: i === k ? R.mor : i < k ? "rgba(109,40,217,0.25)" : "rgba(26,26,38,0.08)",
              color: i === k ? "#fff" : R.yazi2,
              fontFamily: BASLIK,
              fontWeight: 800,
              fontSize: 34,
              display: "flex",
              alignItems: "center",
              justifyContent: "center",
            }}
          >
            {i + 1}
          </div>
        ))}
      </div>
      <Interactive.Div
        name="Adım başlığı"
        style={{
          position: "absolute",
          left: 74,
          top: 290,
          fontFamily: BASLIK,
          fontWeight: 800,
          fontSize: 108,
          color: R.yazi,
          opacity: giris(frame, fps, 0.1),
          translate: interpolate(frame, [0.1 * fps, 0.7 * fps], ["0px 30px", "0px 0px"], {
            extrapolateLeft: "clamp",
            extrapolateRight: "clamp",
            easing: Easing.bezier(0.16, 1, 0.3, 1),
          }),
        }}
      >
        {adim.baslik}
      </Interactive.Div>
      <svg
        width={W}
        height={S_H}
        viewBox="0 0 240 150"
        style={{ position: "absolute", left: 40, top: S_Y, width: W - 80, height: S_H * ((W - 80) / W), borderRadius: 36, boxShadow: "0 18px 40px rgba(58,36,18,0.18)" }}
      >
        <Sahne t={t} />
      </svg>
      {ADIM_SESLERI[k].map(([src, bas, sure, ses], i) => (
        <Sequence key={i} from={Math.round(bas * fps)} durationInFrames={Math.round(sure * fps)} name={`Efekt ${src}`} layout="none">
          <Audio src={staticFile(src)} volume={ses} />
        </Sequence>
      ))}
      <Altyazi ad={ad} y={1280} />
      <Interactive.Div
        name="Adım açıklaması"
        style={{ position: "absolute", left: 80, right: 80, top: 1530, fontFamily: GOVDE, fontSize: 44, lineHeight: 1.35, color: R.yazi2, opacity: giris(frame, fps, 0.6) }}
      >
        {adim.aciklama}
      </Interactive.Div>
    </Zemin>
  );
};

// ---------- İpucu ----------
export const Ipucu: React.FC = () => {
  const ad = "90-ipucu";
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();
  return (
    <Zemin>
      <Anlatim ad={ad} />
      <MarkaBandi />
      <div style={{ position: "absolute", left: 74, top: 260, width: 932, borderRadius: 36, background: R.morAcik, padding: "60px 66px", opacity: giris(frame, fps) }}>
        <div style={{ fontFamily: BASLIK, fontWeight: 800, fontSize: 70, color: R.mor }}>İpucu</div>
        {P.ipuclari.map((ip, i) => (
          <div key={i} style={{ marginTop: 26, fontFamily: GOVDE, fontWeight: 700, fontSize: 56, lineHeight: 1.35, color: R.yazi, opacity: giris(frame, fps, 0.3) }}>
            {ip}
          </div>
        ))}
      </div>
      <Altyazi ad={ad} y={1060} />
      <Anlatici ad={ad} />
    </Zemin>
  );
};

// ---------- Kapanış ----------
export const Kapanis: React.FC = () => {
  const ad = "99-kapanis";
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();
  return (
    <Zemin>
      <Anlatim ad={ad} />
      <Img src={staticFile("logo-1024.png")} style={{ position: "absolute", left: 140, top: 200, width: 800, opacity: giris(frame, fps), translate: `0px ${20 * (1 - giris(frame, fps))}px` }} />
      <Interactive.Div
        name="Kapanış metni"
        style={{ position: "absolute", left: 80, right: 80, top: 660, textAlign: "center", fontFamily: BASLIK, fontWeight: 800, fontSize: 64, lineHeight: 1.3, color: R.yazi, opacity: giris(frame, fps, 0.5) }}
      >
        Malzeme listesi ve
        <br />
        güncel fiyatlar
        <br />
        <span style={{ color: R.mor }}>Protyp&apos;te</span>
      </Interactive.Div>
      <Altyazi ad={ad} y={1060} />
      <Anlatici ad={ad} />
    </Zemin>
  );
};
