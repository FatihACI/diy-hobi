import React from "react";
import { Composition } from "remotion";
import { PROJELER } from "./projeler";
import { Reels, toplamSure } from "./Reels";
import { FPS, H, W } from "./tema";

// Her proje bir kompozisyon: id = proje kimliği (ör. kus-yemligi)
export const RemotionRoot: React.FC = () => (
  <>
    {PROJELER.map((p) => (
      <Composition key={p.id} id={p.id} component={Reels} defaultProps={{ id: p.id }} width={W} height={H} fps={FPS} durationInFrames={toplamSure(p)} />
    ))}
  </>
);
