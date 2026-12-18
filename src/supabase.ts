// Supabase istemcisi (AB / Frankfurt sunucusu). Oturum telefonda AsyncStorage'da saklanır.
// Anahtar "publishable" türündendir: uygulamaya gömülmesi güvenlidir; erişimi veritabanındaki RLS kuralları sınırlar.
import "react-native-url-polyfill/auto";
import AsyncStorage from "@react-native-async-storage/async-storage";
import { createClient } from "@supabase/supabase-js";
import { AppState } from "react-native";
import { SUPABASE_ANAHTAR, SUPABASE_URL } from "./sabitler";

export const supabase = createClient(SUPABASE_URL, SUPABASE_ANAHTAR, {
  auth: {
    storage: AsyncStorage,
    autoRefreshToken: true,
    persistSession: true,
    detectSessionInUrl: false,
  },
});

// Uygulama ön plandayken oturum yenilenir, arka plandayken durur
AppState.addEventListener("change", (durum) => {
  if (durum === "active") supabase.auth.startAutoRefresh();
  else supabase.auth.stopAutoRefresh();
});
