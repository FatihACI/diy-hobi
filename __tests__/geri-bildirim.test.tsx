// "Bu projeyi yaptım", geri bildirim e-postası ve açılıştaki seçkin projeler
import { afterEach, expect, jest, test } from "@jest/globals";
import { fireEvent, render, screen, waitFor } from "@testing-library/react-native";
import { Alert, Linking } from "react-native";
import App from "../App";
import { projeBul } from "../src/data/projeler";
import { geriBildirimAdresi } from "../src/geriBildirim";
import { dilAyarla } from "../src/i18n";

jest.mock("react-native-safe-area-context", () => require("react-native-safe-area-context/jest/mock").default);
jest.mock("@react-native-async-storage/async-storage", () =>
  require("@react-native-async-storage/async-storage/jest/async-storage-mock"),
);

afterEach(() => {
  dilAyarla("tr");
  jest.restoreAllMocks();
});

const p = projeBul("ahsap-araba");
const coz = (adres: string) => {
  const u = new URL(adres);
  return { kime: u.pathname, konu: u.searchParams.get("subject"), govde: u.searchParams.get("body")! };
};

test("e-posta: proje adı, kimliği ve sürüm hazır yazılı; özel karakterler bozulmaz", () => {
  const m = coz(geriBildirimAdresi("Boya & vernik? %50", p));
  expect(m.kime).toBe("protyp.app@gmail.com");
  expect(m.konu).toBe(`Protyp: ${p.ad} – Boya & vernik? %50`);
  expect(m.govde).toContain(`${p.ad} (ahsap-araba)`);
  expect(m.govde).toMatch(/Protyp \d+\.\d+\.\d+ · android .* · tr/);
  dilAyarla("en");
  expect(coz(geriBildirimAdresi("x")).govde).toContain("Write your message here:");
});

test("açılışta seçkinler; proje yapıldı işareti, geri bildirim ve geri alma", async () => {
  const ac = jest.spyOn(Linking, "openURL").mockResolvedValue(true as never);
  await render(<App />);
  expect(await screen.findByText("40 seçkin proje")).toBeTruthy();

  await fireEvent.changeText(screen.getByPlaceholderText("Proje, malzeme veya kategori ara"), p.ad);
  await fireEvent.press((await screen.findAllByText(p.ad))[0]);
  // Düğme ilk açılan sekmede de var (Adımlar'a girmek gerekmez)
  await fireEvent.press(await screen.findByText("Bu projeyi yaptım"));
  expect(await screen.findByText("Eline sağlık!")).toBeTruthy();
  expect(screen.queryByText("Bu projeyi yaptım")).toBeNull();

  await fireEvent.press(screen.getByText("Zorlandım"));
  expect(coz(ac.mock.calls[0][0]).konu).toBe(`Protyp: ${p.ad} – Zorlandım`);

  // E-posta uygulaması yoksa adres gösterilir
  const uyari = jest.spyOn(Alert, "alert").mockImplementation(() => {});
  ac.mockRejectedValueOnce(new Error("yok") as never);
  await fireEvent.press(screen.getByText("Önerim var"));
  await waitFor(() => expect(uyari.mock.calls[0][1]).toContain("protyp.app@gmail.com"));

  await fireEvent.press(screen.getByLabelText("Tamamlandı işaretini geri al"));
  expect(await screen.findByText("Bu projeyi yaptım")).toBeTruthy();
});
