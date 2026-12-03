// Bir projenin videosu için gereken her şey: uygulama verisi, anlatım, adım animasyonları ve küçük metinler.
import type React from "react";
import type { Caption } from "@remotion/captions";
import type { CizimVeri } from "../Cizgi";

export type ProjeVeri = {
  id: string;
  ad: string;
  ozet: string;
  sure: string;
  zorluk: string;
  kategoriAd?: string;
  malzemeler: { ad: string; miktar: string }[];
  adimlar: { baslik: string; aciklama: string; sure?: string; kontrol?: string }[];
  ipuclari: string[];
  guvenlik: string[];
};

export type Veri = { vb: { en: number; boy: number }; proje: ProjeVeri; adim: CizimVeri[]; kapak: CizimVeri | null };
export type Anlatim = Record<string, { sure: number; kelimeler: Caption[]; zarf: number[] }>;

/** [dosya (public/ altında), başlangıç sn, süre sn, ses seviyesi] */
export type Efekt = [string, number, number, number];

export type ProjeTanim = {
  id: string;
  /** Giriş başlığı: "Evde <vurgu> <son>" gibi; vurgu mor etiketli */
  baslik: { once: string; vurgu: string; sonra: string };
  /** Güvenlik kartındaki kısa maddeler [kalın, açıklama] */
  guvenlikKisa: [string, string][];
  /** Adım sahneleri (viewBox 0 0 240 150), t = sahne saniyesi */
  adimlar: React.FC<{ t: number }>[];
  efektler: Efekt[][];
  /** Avatar videosu yokken alt kısımda dönen bitmiş ürün (viewBox 0 0 240 180) */
  Bitmis: React.FC<{ t: number }>;
  veri: Veri;
  anlatim: Anlatim;
  anlatici: { video: boolean };
};
