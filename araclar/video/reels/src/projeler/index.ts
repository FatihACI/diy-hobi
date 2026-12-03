// Videosu hazır projeler. Yeni proje: src/projeler/<id>.tsx yaz, buraya ekle.
import type { ProjeTanim } from "./tip";
import { epoksiDugme } from "./epoksi-dugme";
import { kusYemligi } from "./kus-yemligi";
import { kusYuvasi } from "./kus-yuvasi";
import { OTO } from "./oto/hepsi";

export const PROJELER: ProjeTanim[] = [epoksiDugme, kusYemligi, kusYuvasi, ...OTO];
