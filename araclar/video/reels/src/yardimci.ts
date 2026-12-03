// Zamanlama yardımcıları (saniye tabanlı) + tohumlu rastgele
export const kis = (x: number) => Math.max(0, Math.min(1, x));
export const ease = (x: number) => {
  const v = kis(x);
  return v * v * (3 - 2 * v);
};
export const easeOut = (x: number) => 1 - (1 - kis(x)) ** 3;
export const aralik = (t: number, a: number, b: number) => (t <= a ? 0 : t >= b ? 1 : (t - a) / (b - a));
export type Nokta = [number, number];
export const lerp = (a: Nokta, b: Nokta, f: number): Nokta => [a[0] + (b[0] - a[0]) * f, a[1] + (b[1] - a[1]) * f];

export function rastgele(tohum: number) {
  let s = tohum >>> 0;
  return () => {
    s += 0x6d2b79f5;
    let t = s;
    t = Math.imul(t ^ (t >>> 15), t | 1);
    t ^= t + Math.imul(t ^ (t >>> 7), t | 61);
    return ((t ^ (t >>> 14)) >>> 0) / 4294967296;
  };
}
