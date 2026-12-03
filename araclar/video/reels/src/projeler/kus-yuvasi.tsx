// Ahşap Kuş Yuvası (Altın 40): 6 adım. Şekiller uygulamadaki adım çiziminden; kol ekran dışından uzanır.
import React from "react";
import veri from "../data/projeler/kus-yuvasi/veri.json";
import anlatim from "../data/projeler/kus-yuvasi/anlatim.json";
import anlatici from "../data/projeler/kus-yuvasi/anlatici.json";
import { AletDefs, Bahce, Damar, Kus, Matkap, Olcu, Talas, Testere, matkapSap, testereSap } from "../aletler";
import { Atolye, Golge, Kol, MUREKKEP, Tanimlar, yay } from "../renkli";
import { aralik, ease, lerp, type Nokta } from "../yardimci";
import type { Anlatim, Efekt, ProjeTanim, Veri } from "./tip";

const V = veri as unknown as Veri;
const A = V.adim;
const BELIRME = 1.2;
const belir = (t: number, i: number, n: number) => ease(aralik(t, (i / n) * BELIRME * 0.7, (i / n) * BELIRME * 0.7 + BELIRME * 0.5));
const OMUZ: Nokta = [262, -38];

const Tahta: React.FC<{ d: string; kutu?: [number, number, number, number]; tohum?: number; dikey?: boolean; alfa?: number }> = ({ d, kutu, tohum = 1, dikey, alfa = 1 }) => (
  <g opacity={alfa}>
    <path d={d} fill="url(#cam)" />
    {kutu ? (
      <g>
        <clipPath id={`tk${tohum}`}>
          <path d={d} />
        </clipPath>
        <g clipPath={`url(#tk${tohum})`}>
          <Damar x={kutu[0]} y={kutu[1]} w={kutu[2]} h={kutu[3]} tohum={tohum} dikey={dikey} />
        </g>
      </g>
    ) : null}
    <path d={d} fill="none" stroke={MUREKKEP} strokeWidth={1.3} strokeLinejoin="round" />
  </g>
);

const Sahne: React.FC<{ children: React.ReactNode; dis?: boolean }> = ({ children, dis }) => (
  <g>
    <Tanimlar />
    <AletDefs />
    {dis ? <Bahce /> : <Atolye />}
    {children}
  </g>
);

// ---------- 1. Parçaları ölçüp kes ----------
const KESIK = [44, 74, 100, 126, 146, 184];
const PARCA: [number, number, string][] = [
  [14, 44, "ön"],
  [44, 74, "arka"],
  [74, 100, "yan"],
  [100, 126, "yan"],
  [126, 146, "taban"],
  [146, 184, "çatı"],
  [184, 226, "artık"],
];
const Adim1: React.FC<{ t: number }> = ({ t }) => {
  const ta = t - BELIRME;
  const kesimler = [184, 146, 100];
  const kesimSure = 0.9;
  const k = Math.min(2, Math.max(0, Math.floor(ta / kesimSure)));
  const yerel = ta - k * kesimSure;
  const kesiyor = ta > 0 && ta < 3 * kesimSure && yerel > 0.2;
  const ileri = kesiyor ? Math.sin(yerel * 22) * 5 : 0;
  const hedefX = ta < 0 ? 200 : ta < 3 * kesimSure ? kesimler[k] : lerp([100, 0], [215, 0], ease(aralik(ta, 3 * kesimSure, 3 * kesimSure + 0.4)))[0];
  const aci = -18;
  const r = (aci * Math.PI) / 180;
  const uc: Nokta = [hedefX + Math.cos(r) * ileri - 2, 70 + Math.sin(r) * ileri + (kesiyor ? Math.min(1, yerel * 3) * 6 : 0)];
  const ayril = ease(aralik(ta, 3 * kesimSure + 0.2, 3 * kesimSure + 0.9));
  const etiket = ease(aralik(ta, 3 * kesimSure + 0.7, 3 * kesimSure + 1.2));
  const testereGorunur = ta < 3 * kesimSure + 0.4;
  return (
    <Sahne>
      <Golge x={120} y={106} rx={108} ry={2.5} a={0.22} />
      {PARCA.map(([a, b, ad], i) => {
        const dx = (i - 3) * 4 * ayril;
        return (
          <g key={i} transform={`translate(${dx} 0)`} opacity={belir(t, 0, 2)}>
            <Tahta d={`M${a} 70 L${b} 70 L${b} 104 L${a} 104 Z`} kutu={[a, 70, b - a, 34]} tohum={i + 3} dikey />
            {etiket > 0 ? (
              <text x={(a + b) / 2} y={90} textAnchor="middle" fontSize={6} fontWeight={700} fill="#7C4A22" opacity={etiket} fontFamily="Inter, sans-serif">
                {ad}
              </text>
            ) : null}
          </g>
        );
      })}
      {ayril < 0.05 ? (
        <path d={KESIK.map((x) => `M${x} 70 L${x} 104`).join(" ")} stroke="#B45309" strokeWidth={0.8} strokeDasharray="3 2" opacity={belir(t, 1, 2)} />
      ) : null}
      {kesimler.map((x, i) => (ta > i * kesimSure + 0.2 && ayril < 0.05 ? <path key={x} d={`M${x} 70 L${x} ${70 + 34 * Math.min(1, (ta - i * kesimSure - 0.2) / 0.6)}`} stroke="#5A3A1E" strokeWidth={1.2} /> : null))}
      {kesiyor ? <Talas t={ta} x={uc[0] + 2} y={104} adet={14} yayilma={6} tohum={k + 1} /> : null}
      {testereGorunur ? <Testere x={uc[0]} y={uc[1]} aci={aci} /> : null}
      <Kol omuz={OMUZ} el={testereGorunur ? testereSap(uc[0], uc[1], aci) : [250, -10]} t={t} titre={0.2} l1={95} l2={85} />
    </Sahne>
  );
};

// ---------- 2. Giriş deliği ----------
const Adim2: React.FC<{ t: number }> = ({ t }) => {
  const cz = A[1].cizgiler;
  const ta = t - BELIRME;
  const in_ = ease(aralik(ta, 0.6, 1.1));
  const delme = aralik(ta, 1.1, 3.2);
  const cik = ease(aralik(ta, 3.3, 3.8));
  const donuyor = delme > 0 && delme < 1;
  const uc: Nokta = [120 + (donuyor ? Math.sin(ta * 70) * 0.35 : 0), 60 - 40 * (1 - in_) - 50 * cik];
  return (
    <Sahne>
      <Golge x={120} y={133} rx={44} ry={2.5} />
      <Tahta d={cz[1].d} kutu={[80, 14, 80, 118]} tohum={21} dikey alfa={belir(t, 0, 2)} />
      {delme > 0 ? (
        <g>
          <circle cx={120} cy={60} r={9} fill="none" stroke="#5A3A1E" strokeWidth={1.4} strokeDasharray={`${56.5 * Math.min(1, delme * 1.4)} 60`} transform="rotate(-90 120 60)" />
          <circle cx={120} cy={60} r={9} fill="#2B1A0E" opacity={ease(aralik(delme, 0.6, 1))} />
        </g>
      ) : (
        <path d="M116 60 L124 60 M120 56 L120 64" stroke="#B45309" strokeWidth={0.9} opacity={belir(t, 1, 2)} />
      )}
      <Olcu x1={172} y1={34} x2={172} y2={60} yazi="6 cm" alfa={ease(aralik(ta, 0.1, 0.5)) * (1 - cik)} />
      <Olcu x1={111} y1={76} x2={129} y2={76} yazi="Ø32" alfa={ease(aralik(ta, 3.4, 3.8))} />
      {donuyor ? <Talas t={ta} x={120} y={66} adet={16} yayilma={10} tohum={4} /> : null}
      {cik < 1 ? <Matkap x={uc[0]} y={uc[1]} aci={90} donuyor={donuyor} t={ta} uc="panc" s={1.1} /> : null}
      <Kol omuz={OMUZ} el={cik < 1 ? matkapSap(uc[0], uc[1], 90, 1.1) : [250, -10]} t={t} titre={donuyor ? 0.5 : 0.2} l1={95} l2={85} />
    </Sahne>
  );
};

// ---------- 3. Havalandırma ve drenaj ----------
const DELIK3: [number, number, number][] = [
  [46, 40, 2.6],
  [60, 40, 2.6],
  [74, 40, 2.6],
  [142, 82, 2.4],
  [178, 82, 2.4],
  [142, 114, 2.4],
  [178, 114, 2.4],
];
const Adim3: React.FC<{ t: number }> = ({ t }) => {
  const cz = A[2].cizgiler;
  const ta = t - BELIRME;
  const adim = 0.5;
  const k = Math.min(DELIK3.length - 1, Math.max(0, Math.floor(ta / adim)));
  const yerel = ta - k * adim;
  const bitti = ta > DELIK3.length * adim;
  const onceki = DELIK3[Math.max(0, k - 1)];
  const hedef = DELIK3[k];
  const p = ta < 0 ? lerp([200, 10], [hedef[0], hedef[1]], ease(aralik(t, 0.4, BELIRME))) : bitti ? lerp([DELIK3[6][0], DELIK3[6][1]], [235, -10], ease(aralik(ta, DELIK3.length * adim, DELIK3.length * adim + 0.4))) : lerp([onceki[0], onceki[1]], [hedef[0], hedef[1]], ease(aralik(yerel, 0, 0.18)));
  const delyor = !bitti && ta > 0 && yerel > 0.18;
  const uc: Nokta = [p[0] + (delyor ? Math.sin(ta * 80) * 0.3 : 0), p[1] + (delyor ? 1.2 : 0)];
  return (
    <Sahne>
      <Golge x={60} y={127} rx={32} ry={2.2} />
      <Golge x={160} y={127} rx={32} ry={2.2} />
      <Tahta d={cz[1].d} kutu={[30, 30, 60, 96]} tohum={31} dikey alfa={belir(t, 0, 2)} />
      <Tahta d={cz[3].d} kutu={[130, 70, 60, 56]} tohum={32} alfa={belir(t, 1, 2)} />
      <text x={60} y={118} textAnchor="middle" fontSize={6} fontWeight={700} fill="#7C4A22" fontFamily="Inter, sans-serif" opacity={belir(t, 1, 2)}>
        yan
      </text>
      <text x={160} y={100} textAnchor="middle" fontSize={6} fontWeight={700} fill="#7C4A22" fontFamily="Inter, sans-serif" opacity={belir(t, 1, 2)}>
        taban
      </text>
      {DELIK3.map(([x, y, r], i) => {
        const f = aralik(ta, i * adim + 0.2, i * adim + 0.45);
        return f > 0 ? <circle key={i} cx={x} cy={y} r={r * f} fill="#2B1A0E" /> : <circle key={i} cx={x} cy={y} r={r} fill="none" stroke="#B45309" strokeWidth={0.6} strokeDasharray="1.2 1" />;
      })}
      {delyor ? <Talas t={ta} x={uc[0]} y={uc[1] + 2} adet={8} yayilma={5} tohum={k + 7} /> : null}
      {!bitti || ta < DELIK3.length * adim + 0.4 ? <Matkap x={uc[0]} y={uc[1]} aci={90} donuyor={delyor} t={ta} s={0.9} /> : null}
      <Kol omuz={OMUZ} el={matkapSap(uc[0], uc[1], 90, 0.9)} t={t} titre={delyor ? 0.4 : 0.2} l1={95} l2={85} />
    </Sahne>
  );
};

// ---------- 4. Kutuyu birleştir ----------
const Adim4: React.FC<{ t: number }> = ({ t }) => {
  const cz = A[3].cizgiler;
  const ta = t - BELIRME;
  const gel = yay(aralik(ta, 0, 0.9));
  const vidalar: Nokta[] = [
    [87, 117],
    [153, 117],
  ];
  const vSure = 1.1;
  const k = Math.min(1, Math.max(0, Math.floor((ta - 1.1) / vSure)));
  const yerel = ta - 1.1 - k * vSure;
  const vidaliyor = ta > 1.1 && ta < 1.1 + 2 * vSure && yerel > 0.25;
  const aci = 135;
  const hedef = vidalar[k];
  const p: Nokta = ta < 1.1 ? lerp([215, 60], hedef, ease(aralik(ta, 0.6, 1.1))) : ta < 1.1 + 2 * vSure ? (yerel < 0.25 && k > 0 ? lerp(vidalar[0], hedef, ease(yerel / 0.25)) : hedef) : lerp(vidalar[1], [230, 30], ease(aralik(ta, 1.1 + 2 * vSure, 1.1 + 2 * vSure + 0.4)));
  const uc: Nokta = [p[0] + (vidaliyor ? Math.sin(ta * 60) * 0.25 : 0), p[1]];
  const vida = (i: number) => aralik(ta, 1.1 + i * vSure + 0.25, 1.1 + i * vSure + 1.0);
  return (
    <Sahne>
      <Golge x={120} y={126} rx={66} ry={2.6} />
      <g transform={`translate(${20 - 34 * (1 - gel)} 0)`}>
        <Tahta d={cz[2].d} kutu={[60, 46, 14, 64]} tohum={41} dikey />
      </g>
      <g transform={`translate(${-20 + 34 * (1 - gel)} 0)`}>
        <Tahta d={cz[3].d} kutu={[166, 46, 14, 64]} tohum={42} dikey />
      </g>
      <Tahta d={cz[1].d} kutu={[80, 110, 80, 14]} tohum={43} />
      <g opacity={1 - aralik(ta, 0.6, 1.0)}>
        <path d={cz[4].d} stroke="#6D28D9" strokeWidth={1.2} fill="none" />
        <path d={cz[5].d} stroke="#6D28D9" strokeWidth={1.2} fill="none" />
      </g>
      {vidalar.map(([x, y], i) => {
        const f = vida(i);
        return f > 0 ? (
          <g key={i}>
            <circle cx={x} cy={y} r={2.2} fill="url(#metal)" stroke={MUREKKEP} strokeWidth={0.5} />
            <path d={`M${x - 1.4} ${y} L${x + 1.4} ${y} M${x} ${y - 1.4} L${x} ${y + 1.4}`} stroke="#374151" strokeWidth={0.5} transform={`rotate(${f * 720} ${x} ${y})`} />
          </g>
        ) : null;
      })}
      {ta < 1.1 + 2 * vSure + 0.4 ? <Matkap x={uc[0]} y={uc[1]} aci={aci} donuyor={vidaliyor} t={ta} uc="bits" s={0.9} /> : null}
      <Kol omuz={OMUZ} el={matkapSap(uc[0], uc[1], aci, 0.9)} t={t} titre={vidaliyor ? 0.4 : 0.2} l1={95} l2={85} />
    </Sahne>
  );
};

// ---------- 5. Çatıyı menteşeyle tak ----------
const Adim5: React.FC<{ t: number }> = ({ t }) => {
  const cz = A[4].cizgiler;
  const ta = t - BELIRME;
  const ac = ta < 1.6 ? ease(aralik(ta, 0.2, 1.2)) : 1 - yay(aralik(ta, 1.8, 2.8));
  const aci = -38 * ac;
  const mx = 156,
    my = 54;
  const on: Nokta = [74, 24];
  const r = (aci * Math.PI) / 180;
  const el: Nokta = [mx + (on[0] - mx) * Math.cos(r) - (on[1] - my) * Math.sin(r), my + (on[0] - mx) * Math.sin(r) + (on[1] - my) * Math.cos(r)];
  const yagmur = aralik(ta, 3.0, 6);
  return (
    <Sahne>
      <Golge x={120} y={133} rx={42} ry={2.5} />
      <Tahta d={cz[1].d} kutu={[84, 54, 72, 78]} tohum={51} dikey />
      <circle cx={120} cy={76} r={8} fill="#2B1A0E" stroke={MUREKKEP} strokeWidth={1.2} />
      <g transform={`rotate(${aci} ${mx} ${my})`}>
        <Tahta d={cz[3].d} kutu={[72, 20, 84, 38]} tohum={52} />
      </g>
      <circle cx={mx} cy={my} r={3} fill="url(#metal)" stroke={MUREKKEP} strokeWidth={1} />
      <path d={cz[5].d} stroke="#6D28D9" strokeWidth={1.1} fill="none" opacity={ease(aralik(ta, 0.1, 0.4)) * (1 - aralik(ta, 2.6, 3))} />
      {yagmur > 0
        ? Array.from({ length: 10 }, (_, i) => {
            const f = (yagmur * 3 + i / 10) % 1;
            const x = 80 + (i * 37) % 76;
            const yuzeyY = 21 + ((x - 74) / 82) * 33;
            const y = f < 0.5 ? 0 + (yuzeyY - 0) * (f / 0.5) : yuzeyY;
            const kayX = f < 0.5 ? x : x - (x - 72) * ((f - 0.5) / 0.3);
            const dus = f > 0.8 ? (f - 0.8) / 0.2 : 0;
            return <ellipse key={i} cx={f > 0.8 ? 70 : kayX} cy={f > 0.8 ? 24 + dus * 100 : f < 0.5 ? y : 21 + ((kayX - 74) / 82) * 33 - 2} rx={0.9} ry={1.5} fill="#60A5FA" opacity={0.85} />;
          })
        : null}
      <Olcu x1={72} y1={34} x2={84} y2={34} yazi="saçak" alfa={ease(aralik(ta, 3.2, 3.6))} />
      <Kol omuz={OMUZ} el={ta < 3.0 ? el : lerp(el, [250, -10], ease(aralik(ta, 3.0, 3.4)))} t={t} titre={0.2} l1={95} l2={85} />
    </Sahne>
  );
};

// ---------- 6. 2–4 m yükseğe as ----------
const Adim6: React.FC<{ t: number }> = ({ t }) => {
  const cz = A[5].cizgiler;
  const ta = t - BELIRME;
  const kalk = 50 * (1 - yay(aralik(ta, 0, 1.2)));
  const kusF = aralik(ta, 3.0, 4.4);
  const kusP = lerp([250, 20], [124, 44], ease(kusF));
  const kusS = 0.55 * (1 - aralik(kusF, 0.85, 1));
  const kedi = ease(aralik(ta, 2.0, 2.4));
  return (
    <Sahne dis>
      <path d="M70 134 L76 4 L92 4 L96 134 Z" fill="url(#kabuk)" stroke={MUREKKEP} strokeWidth={1.4} />
      <path d={cz[2].d} stroke="#3E2715" strokeWidth={0.8} fill="none" />
      <g transform={`translate(0 ${kalk})`}>
        <path d={cz[6].d} stroke="#78350F" strokeWidth={2.2} />
        <Tahta d={cz[3].d} kutu={[110, 17, 28, 49]} tohum={61} dikey />
        <path d="M104 34 L124 14.6 L144 34 L141 36 L124 19 L107 36 Z" fill="url(#camKoyu)" stroke={MUREKKEP} strokeWidth={1.1} strokeLinejoin="round" />
        <circle cx={124} cy={44} r={4.5} fill="#2B1A0E" stroke={MUREKKEP} strokeWidth={1} />
      </g>
      <Olcu x1={160} y1={30} x2={160} y2={134} yazi="2–4 m" alfa={ease(aralik(ta, 1.3, 1.8))} />
      <g opacity={kedi} transform={`translate(212 24) scale(${1 + 0.08 * Math.sin(ta * 6) * kedi})`}>
        <circle r={12} fill="#fff" stroke="#DC2626" strokeWidth={1.6} />
        <path d="M-6 4 L-6 -3 L-3 -7 L-1 -3 L1 -3 L3 -7 L6 -3 L6 4 Q0 8 -6 4 Z" fill="#6B7280" />
        <path d="M-8 -8 L8 8" stroke="#DC2626" strokeWidth={2} />
      </g>
      {kusF > 0 && kusS > 0.02 ? <Kus x={kusP[0]} y={kusP[1]} s={kusS} kanat={kusF < 0.85 ? Math.sin(ta * 40) : 0} /> : null}
      <Kol omuz={OMUZ} el={ta < 1.4 ? [140, 50 + kalk] : lerp([140, 50], [250, -10], ease(aralik(ta, 1.4, 1.8)))} t={t} titre={0.2} l1={95} l2={85} />
    </Sahne>
  );
};

// ---------- bitmiş ürün ----------
const Bitmis: React.FC<{ t: number }> = ({ t }) => {
  const bak = Math.max(0, Math.sin(t * 1.3));
  return (
    <g>
      <AletDefs />
      <rect x={114} y={110} width={12} height={60} fill="url(#kabuk)" stroke={MUREKKEP} strokeWidth={1.2} />
      <g transform="translate(120 70) scale(1.6) translate(-124 -42)">
        <path d="M110 66 L110 30 L124 17.4 L138 30 L138 66 Z" fill="url(#cam)" stroke={MUREKKEP} strokeWidth={1.2} strokeLinejoin="round" />
        <path d="M104 34 L124 14.6 L144 34 L141 36 L124 19 L107 36 Z" fill="url(#camKoyu)" stroke={MUREKKEP} strokeWidth={1.1} strokeLinejoin="round" />
        <circle cx={124} cy={44} r={4.5} fill="#2B1A0E" stroke={MUREKKEP} strokeWidth={1} />
        <clipPath id="yuvaDelik">
          <circle cx={124} cy={44} r={4.4} />
        </clipPath>
        <g clipPath="url(#yuvaDelik)">
          <g transform={`translate(${123} ${51 - 4 * bak})`}>
            <circle cx={1} cy={-6} r={3.2} fill="#A47148" />
            <circle cx={2} cy={-6.8} r={0.6} fill="#111" />
            <path d="M4 -6.6 L6 -6 L4 -5.4 Z" fill="#F59E0B" />
          </g>
        </g>
      </g>
      <Kus x={168} y={150} s={1.1} gaga={Math.max(0, Math.sin(t * 5))} />
    </g>
  );
};

const EFEKTLER: Efekt[][] = [
  [0, 1, 2].map((k) => ["sfx/testere.wav", BELIRME + k * 0.9 + 0.2, 0.7, 0.35] as Efekt),
  [["sfx/matkap.wav", BELIRME + 1.1, 2.1, 0.3]],
  DELIK3.map((_, i) => ["sfx/matkap.wav", BELIRME + i * 0.5 + 0.18, 0.32, 0.25] as Efekt),
  [
    ["sfx/klik.wav", BELIRME + 0.8, 0.25, 0.4],
    ["sfx/matkap.wav", BELIRME + 1.35, 0.75, 0.28],
    ["sfx/matkap.wav", BELIRME + 2.45, 0.75, 0.28],
  ],
  [
    ["sfx/klik.wav", BELIRME + 2.6, 0.25, 0.45],
    ["sfx/yagmur.wav", BELIRME + 3.0, 3.0, 0.25],
  ],
  [
    ["sfx/cik.wav", BELIRME + 3.2, 0.8, 0.4],
    ["sfx/cik.wav", BELIRME + 4.2, 0.8, 0.35],
  ],
];

export const kusYuvasi: ProjeTanim = {
  id: "kus-yuvasi",
  baslik: { once: "Ahşap", vurgu: "kuş", sonra: "yuvası yap" },
  guvenlikKisa: [
    ["Gözlük + işkence", "keserken ve delerken"],
    ["İçini boyama", "boya, vernik kuşlara zararlı"],
    ["Sağlam merdiven", "asarken yanında biri olsun"],
  ],
  adimlar: [Adim1, Adim2, Adim3, Adim4, Adim5, Adim6],
  efektler: EFEKTLER,
  Bitmis,
  veri: V,
  anlatim: anlatim as unknown as Anlatim,
  anlatici,
};
