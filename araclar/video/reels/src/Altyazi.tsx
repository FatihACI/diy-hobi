// Kelime kelime altyazı (TikTok tarzı sayfalar). Okunan kelime mor etiketle vurgulanır.
import React, { useMemo } from "react";
import { createTikTokStyleCaptions, type Caption } from "@remotion/captions";
import { Interactive, useCurrentFrame, useVideoConfig } from "remotion";
import anlatim from "./data/anlatim.json";
import { BASLA, BASLIK, R } from "./tema";

type Anlatim = Record<string, { sure: number; kelimeler: Caption[]; zarf: number[] }>;
export const ANLATIM = anlatim as unknown as Anlatim;

const SAYFA_MS = 1500; // bir sayfada en fazla bu kadar sürelik kelime

export const Altyazi: React.FC<{ ad: string; y: number }> = ({ ad, y }) => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();
  const { pages } = useMemo(
    () =>
      createTikTokStyleCaptions({
        captions: ANLATIM[ad].kelimeler.map((c) => ({ ...c, startMs: c.startMs + BASLA * 1000, endMs: c.endMs + BASLA * 1000 })),
        combineTokensWithinMilliseconds: SAYFA_MS,
      }),
    [ad],
  );
  const ms = (frame / fps) * 1000;
  const sayfa = [...pages].reverse().find((p) => p.startMs <= ms);
  if (!sayfa || ms > sayfa.startMs + sayfa.durationMs + 400) return null;
  return (
    <Interactive.Div
      name="Altyazı"
      style={{
        position: "absolute",
        left: 80,
        right: 80,
        top: y,
        textAlign: "center",
        fontFamily: BASLIK,
        fontWeight: 800,
        fontSize: 64,
        lineHeight: 1.35,
        color: R.yazi,
        whiteSpace: "pre-wrap",
      }}
    >
      {sayfa.tokens.map((tk, i) => {
        const aktif = tk.fromMs <= ms && tk.toMs > ms;
        const bosluk = tk.text.match(/^\s*/)?.[0] ?? "";
        return (
          <React.Fragment key={i}>
            {bosluk}
            <span
              style={{
                background: aktif ? R.mor : "transparent",
                color: aktif ? "#fff" : R.yazi,
                borderRadius: 18,
                padding: "0 10px",
                margin: "0 -10px",
                boxDecorationBreak: "clone",
              }}
            >
              {tk.text.trimStart()}
            </span>
          </React.Fragment>
        );
      })}
    </Interactive.Div>
  );
};
