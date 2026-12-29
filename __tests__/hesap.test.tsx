// İsteğe bağlı e-posta girişi: uygulama hesapsız açılır, giriş Atölyem → Hesap'tan; kod akışı, bülten onayı (boş gelir), profil + onay kaydı, şifreli test girişi
import { beforeEach, describe, expect, jest, test } from "@jest/globals";
import AsyncStorage from "@react-native-async-storage/async-storage";
import { fireEvent, render, screen, waitFor } from "@testing-library/react-native";
import App from "../App";
import { epostaGecerli, KVKK_SURUM } from "../src/hesap";

jest.mock("react-native-safe-area-context", () => require("react-native-safe-area-context/jest/mock").default);
jest.mock("@react-native-async-storage/async-storage", () =>
  require("@react-native-async-storage/async-storage/jest/async-storage-mock"),
);

const { durum, supabase } = require("../test-yardim/supabaseSahte");

// Uygulamayı açar, Atölyem → Hesap → Giriş yap ile giriş ekranına gider
async function girisEkraninaGit() {
  await render(<App />);
  await fireEvent.press((await screen.findAllByText("Atölyem")).at(-1)!);
  await fireEvent.press(await screen.findByText("Giriş yap"));
  await screen.findByLabelText("E-posta adresi");
}

beforeEach(async () => {
  await AsyncStorage.clear();
  durum.oturum = null;
  durum.profil = null;
  durum.yazilan = [];
});

describe("e-posta doğrulama", () => {
  test("geçerli ve geçersiz adresler", () => {
    expect(epostaGecerli("ali@ornek.com")).toBe(true);
    expect(epostaGecerli(" ali@ornek.com.tr ")).toBe(true);
    expect(epostaGecerli("ali@ornek")).toBe(false);
    expect(epostaGecerli("ali ornek.com")).toBe(false);
  });
});

describe("giriş akışı", () => {
  test("hesap olmadan uygulama doğrudan açılır; Atölyem'de çıkış/silme yerine giriş önerilir", async () => {
    await render(<App />);
    expect(await screen.findByText("Bugün ne yapıyoruz?")).toBeTruthy();
    expect(screen.queryByLabelText("E-posta adresi")).toBeNull();
    await fireEvent.press(screen.getAllByText("Atölyem").at(-1)!);
    expect(await screen.findByText("Giriş yap")).toBeTruthy();
    expect(screen.queryByText("Çıkış yap")).toBeNull();
    expect(screen.queryByText("Hesabımı sil")).toBeNull();
  });

  test("giriş ekranından vazgeçilip geri dönülür; bülten kutusu yok (İYS kaydı yok)", async () => {
    await girisEkraninaGit();
    expect(screen.queryByRole("checkbox")).toBeNull();
    await fireEvent.press(screen.getByLabelText("Geri"));
    await waitFor(() => expect(screen.queryByLabelText("E-posta adresi")).toBeNull());
  });

  test("oturum var ama profil yoksa uygulama yine açılır; kayıt Atölyem'den tamamlanır", async () => {
    durum.oturum = { user: { id: "yarim", email: "yarim@ornek.com" } };
    await render(<App />);
    expect(await screen.findByText("Bugün ne yapıyoruz?")).toBeTruthy();
    await fireEvent.press(screen.getAllByText("Atölyem").at(-1)!);
    await fireEvent.press(await screen.findByText("Hesabını tamamla"));
    await fireEvent.press(await screen.findByText("Devam et"));
    await waitFor(() => expect(screen.queryByText("Hesabını tamamla")).toBeNull());
    expect(durum.profil?.kvkk_surum).toBe(KVKK_SURUM);
    expect(screen.getByText("yarim@ornek.com")).toBeTruthy();
  });

  test("kod gönder → doğrula → profil ve onay kayıtları yazılır, Atölyem'e dönülür", async () => {
    await girisEkraninaGit();
    await fireEvent.changeText(await screen.findByLabelText("E-posta adresi"), "Ayse@Ornek.com");
    await fireEvent.press(screen.getByText("Kod gönder"));
    expect(supabase.auth.signInWithOtp).toHaveBeenCalledWith(
      expect.objectContaining({ email: "ayse@ornek.com" }),
    );

    await fireEvent.changeText(await screen.findByLabelText("Giriş kodu"), "123456");
    await fireEvent.press(screen.getByText("Doğrula"));
    // Giriş ekranı kapanır, Atölyem'de hesap görünür
    expect(await screen.findByText("Çıkış yap")).toBeTruthy();
    expect(screen.getByText("ayse@ornek.com")).toBeTruthy();

    const profil = durum.yazilan.find((y: unknown[]) => y[0] === "profiller");
    expect(profil[2]).toEqual(expect.objectContaining({ bulten_onay: false, kvkk_surum: KVKK_SURUM }));
    const onaylar = durum.yazilan.find((y: unknown[]) => y[0] === "onay_kayitlari")[2];
    expect(onaylar.map((o: { tur: string }) => o.tur)).toEqual(["kvkk_aydinlatma"]);
  });

  test("hatalı kod uyarı gösterir, giriş ekranında kalınır", async () => {
    await girisEkraninaGit();
    await fireEvent.changeText(await screen.findByLabelText("E-posta adresi"), "ali@ornek.com");
    await fireEvent.press(screen.getByText("Kod gönder"));
    await fireEvent.changeText(await screen.findByLabelText("Giriş kodu"), "000000");
    await fireEvent.press(screen.getByText("Doğrula"));
    expect(await screen.findByText("Kod hatalı ya da süresi dolmuş. Yeni kod iste.")).toBeTruthy();
    expect(screen.getByLabelText("Giriş kodu")).toBeTruthy();
  });

  test("şifreli test hesabı girişi; bülten onayı hep 'hayır'", async () => {
    await girisEkraninaGit();
    await fireEvent.press(await screen.findByText("Şifreyle giriş (test hesabı)"));
    await fireEvent.changeText(screen.getByLabelText("E-posta adresi"), "inceleme@protyp.app");
    await fireEvent.changeText(screen.getByLabelText("Şifre"), "gizli-sifre");
    await fireEvent.press(screen.getAllByText("Giriş yap").at(-1)!); // başlık da aynı yazı; düğme en sonda
    expect(await screen.findByText("Çıkış yap")).toBeTruthy();
    await waitFor(() => expect(durum.profil?.bulten_onay).toBe(false));
  });
});
