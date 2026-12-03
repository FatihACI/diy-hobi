// Videosu hazır projeler. Yeni proje: src/projeler/<id>.tsx yaz, buraya ekle.
import type { ProjeTanim } from "./tip";
import { epoksiDugme } from "./epoksi-dugme";
import { kusYemligi } from "./kus-yemligi";

export const PROJELER: ProjeTanim[] = [epoksiDugme, kusYemligi];
