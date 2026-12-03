// Uygulamanın renkleri ve yazı tipleri (src/theme.ts ile aynı değerler)
import { loadFont as poppins } from "@remotion/google-fonts/Poppins";
import { loadFont as inter } from "@remotion/google-fonts/Inter";

export const BASLIK = poppins("normal", { weights: ["700", "800"], subsets: ["latin", "latin-ext"] }).fontFamily;
export const GOVDE = inter("normal", { weights: ["400", "600", "700"], subsets: ["latin", "latin-ext"] }).fontFamily;

export const R = {
  mor: "#6D28D9",
  morAcik: "#F1EBFE",
  yazi: "#111827",
  yazi2: "#6B7280",
  kart: "#FFFFFF",
  kagit: "#FBF8F1",
  kagitCizgi: "#EDE7DA",
  kalem: "#2B2B2B",
  uyari: "#B45309",
  uyariAcik: "#FEF3C7",
  recine: "#8B5CF6",
  altin: "#F59E0B",
  eldiven: "#BFDBFE",
  ten: "#FAE6D1",
  onluk: "#EDE4FF",
  sac: "#45383A",
};

export const FPS = 30;
export const W = 1080;
export const H = 1920;
export const BASLA = 0.35; // sn: sahne başından anlatıma kadar
