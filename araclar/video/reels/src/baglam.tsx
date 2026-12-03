// Aktif projenin tanımı (veri, anlatım, animasyonlar) tüm sahnelere bağlamla ulaşır.
import React, { createContext, useContext } from "react";
import type { ProjeTanim } from "./projeler/tip";

const Baglam = createContext<ProjeTanim | null>(null);

export const ProjeSaglayici: React.FC<{ proje: ProjeTanim; children: React.ReactNode }> = ({ proje, children }) => (
  <Baglam.Provider value={proje}>{children}</Baglam.Provider>
);

export const useProje = () => {
  const p = useContext(Baglam);
  if (!p) throw new Error("ProjeSaglayici eksik");
  return p;
};
