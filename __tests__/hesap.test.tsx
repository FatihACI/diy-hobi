// Zorunlu e-posta girişi: kod akışı, bülten onayı (boş gelir), profil + onay kaydı, şifreli test girişi
import { beforeEach, describe, expect, jest, test } from "@jest/globals";
import AsyncStorage from "@react-native-async-storage/async-storage";
import { fireEvent, render, screen, waitFor } from "@testing-library/react-native";
import { Text } from "react-native";
import { epostaGecerli, HesapProvider, useHesap } from "../src/hesap";
import Giris from "../src/screens/Giris";

jest.mock("react-native-safe-area-context", () => require("react-native-safe-area-context/jest/mock").default);
jest.mock("@react-native-async-storage/async-storage", () =>
  require("@react-native-async-storage/async-storage/jest/async-storage-mock"),
);

const { durum, supabase } = require("../test-yardim/supabaseSahte");

function Kapi() {
  const h = useHesap();
  if (h.durum === "yukleniyor") return <Text>yükleniyor</Text>;
  if (h.durum !== "hazir") return <Giris />;
  return <Text>Uygulama açık: {h.eposta}</Text>;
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
  test("oturum yoksa uygulama yerine giriş ekranı açılır; bülten kutusu boş gelir", async () => {
    await render(
      <HesapProvider>
        <Kapi />
      </HesapProvider>,
    );
    expect(await screen.findByText("Protyp'e hoş geldin")).toBeTruthy();
    expect(screen.queryByText(/Uygulama açık/)).toBeNull();
    const kutu = screen.getByRole("checkbox");
    expect(kutu.props.accessibilityState.checked).toBe(false);
  });

  test("kod gönder → doğrula → profil ve onay kayıtları yazılır, uygulama açılır", async () => {
    await render(
      <HesapProvider>
        <Kapi />
      </HesapProvider>,
    );
    await fireEvent.changeText(await screen.findByLabelText("E-posta adresi"), "Ayse@Ornek.com");
    await fireEvent.press(screen.getByRole("checkbox"));
    await fireEvent.press(screen.getByText("Kod gönder"));
    expect(supabase.auth.signInWithOtp).toHaveBeenCalledWith(
      expect.objectContaining({ email: "ayse@ornek.com" }),
    );

    await fireEvent.changeText(await screen.findByLabelText("Giriş kodu"), "123456");
    await fireEvent.press(screen.getByText("Doğrula"));
    expect(await screen.findByText(/Uygulama açık: ayse@ornek.com/)).toBeTruthy();

    const profil = durum.yazilan.find((y: unknown[]) => y[0] === "profiller");
    expect(profil[2]).toEqual(expect.objectContaining({ bulten_onay: true, kvkk_surum: "2026-12-18" }));
    const onaylar = durum.yazilan.find((y: unknown[]) => y[0] === "onay_kayitlari")[2];
    expect(onaylar.map((o: { tur: string }) => o.tur)).toEqual(["kvkk_aydinlatma", "bulten"]);
  });

  test("hatalı kod uyarı gösterir, uygulama açılmaz", async () => {
    await render(
      <HesapProvider>
        <Kapi />
      </HesapProvider>,
    );
    await fireEvent.changeText(await screen.findByLabelText("E-posta adresi"), "ali@ornek.com");
    await fireEvent.press(screen.getByText("Kod gönder"));
    await fireEvent.changeText(await screen.findByLabelText("Giriş kodu"), "000000");
    await fireEvent.press(screen.getByText("Doğrula"));
    expect(await screen.findByText("Kod hatalı ya da süresi dolmuş. Yeni kod iste.")).toBeTruthy();
    expect(screen.queryByText(/Uygulama açık/)).toBeNull();
  });

  test("şifreli test hesabı girişi; bülten seçilmezse onay 'hayır' kaydedilir", async () => {
    await render(
      <HesapProvider>
        <Kapi />
      </HesapProvider>,
    );
    await fireEvent.press(await screen.findByText("Şifreyle giriş (test hesabı)"));
    await fireEvent.changeText(screen.getByLabelText("E-posta adresi"), "inceleme@protyp.app");
    await fireEvent.changeText(screen.getByLabelText("Şifre"), "gizli-sifre");
    await fireEvent.press(screen.getByText("Giriş yap"));
    expect(await screen.findByText(/Uygulama açık/)).toBeTruthy();
    await waitFor(() => expect(durum.profil?.bulten_onay).toBe(false));
  });
});
