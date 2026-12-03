import React from "react";
import { Composition, Folder } from "remotion";
import { Reels, SAHNELER, toplamSure } from "./Reels";
import { sahneSuresi } from "./ortak";
import { FPS, H, W } from "./tema";

export const RemotionRoot: React.FC = () => (
  <>
    <Folder name="Sahneler">
      {SAHNELER.map((s) => (
        <Composition key={s.ad} id={`S${s.ad}`} component={s.C} width={W} height={H} fps={FPS} durationInFrames={sahneSuresi(s.ad, s.taban, FPS)} />
      ))}
    </Folder>
    <Composition id="EpoksiDugme" component={Reels} width={W} height={H} fps={FPS} durationInFrames={toplamSure()} />
  </>
);
