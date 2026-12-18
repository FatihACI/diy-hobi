// Testler varsayılan olarak Türkçe telefonda çalışır (dil "Sistem" seçiliyken Türkçe açılır)
/* global jest */
jest.mock("expo-localization", () => ({
  getLocales: () => [{ languageCode: "tr", languageTag: "tr-TR" }],
}));

// Supabase istemcisi testlerde sahtesiyle değişir (ağ yok); bkz. test-yardim/supabaseSahte.js
jest.mock("./src/supabase", () => require("./test-yardim/supabaseSahte"));
