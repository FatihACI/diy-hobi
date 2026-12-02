import { describe, expect, test } from "@jest/globals";
import { ARACLAR, kategoriAraclari } from "../src/data/araclar";
import { PROJELER } from "../src/data/projeler";

const ids = (kat: string, proje?: string) => kategoriAraclari(kat, proje).map((a) => a.id);

describe("proje detayı hesaplayıcı kısayolları", () => {
  test("akvaryum hacmi akvaryum kategorisinde görünür", () => {
    expect(ids("akvaryum")).toContain("akvaryum");
  });

  test("teraryumda yalnız tank/kutu projelerinde görünür", () => {
    expect(ids("terraryum", "hava-bitkisi-duvari")).not.toContain("akvaryum");
    expect(ids("terraryum", "kapali-terraryum")).not.toContain("akvaryum");
    expect(ids("terraryum", "akvaryumdan-terraryum")).toContain("akvaryum");
    expect(ids("terraryum", "biyoaktif-terraryum")).toContain("akvaryum");
  });

  test("araçlara yazılan tek tek proje kimlikleri gerçekten var", () => {
    const var_ = new Set(PROJELER.map((p) => p.id));
    for (const a of ARACLAR) for (const id of a.projeler ?? []) expect(var_.has(id)).toBe(true);
  });
});
