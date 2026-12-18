// Testlerde gerçek Supabase yerine bellek içi sahte istemci (jest.setup.js bağlar).
// Varsayılan: giriş yapılmış, profili olan kullanıcı → uygulama ekranları doğrudan açılır.
// Giriş akışı testleri `durum.oturum = null; durum.profil = null` ile başlar.
/* global jest */
const durum = {
  oturum: { user: { id: "test-kullanici", email: "test@ornek.com" } },
  profil: { eposta: "test@ornek.com", bulten_onay: false, kvkk_surum: "2026-12-18" },
  yazilan: [],
  dinleyici: null,
};

function sorgu(tablo) {
  const zincir = {
    select: () => zincir,
    eq: () => zincir,
    maybeSingle: async () => ({ data: tablo === "profiller" ? durum.profil : null, error: null }),
    upsert: async (v) => {
      durum.yazilan.push([tablo, "upsert", v]);
      if (tablo === "profiller") durum.profil = { eposta: v.eposta, bulten_onay: v.bulten_onay, kvkk_surum: v.kvkk_surum };
      return { error: null };
    },
    insert: async (v) => {
      durum.yazilan.push([tablo, "insert", v]);
      return { error: null };
    },
    update: (v) => {
      durum.yazilan.push([tablo, "update", v]);
      return { eq: async () => ({ error: null }) };
    },
  };
  return zincir;
}

const oturumAc = (email) => {
  durum.oturum = { user: { id: "yeni-kullanici", email } };
  if (durum.dinleyici) durum.dinleyici("SIGNED_IN", durum.oturum);
};

const supabase = {
  auth: {
    getSession: async () => ({ data: { session: durum.oturum } }),
    onAuthStateChange: (fn) => {
      durum.dinleyici = fn;
      return { data: { subscription: { unsubscribe: () => (durum.dinleyici = null) } } };
    },
    signInWithOtp: jest.fn(async () => ({ error: null })),
    verifyOtp: jest.fn(async ({ email, token }) => {
      if (token !== "123456") return { error: new Error("hatalı kod") };
      oturumAc(email);
      return { error: null };
    }),
    signInWithPassword: jest.fn(async ({ email }) => {
      oturumAc(email);
      return { error: null };
    }),
    signOut: jest.fn(async () => {
      durum.oturum = null;
      if (durum.dinleyici) durum.dinleyici("SIGNED_OUT", null);
      return { error: null };
    }),
    startAutoRefresh: () => {},
    stopAutoRefresh: () => {},
  },
  from: sorgu,
  rpc: jest.fn(async () => {
    durum.oturum = null;
    durum.profil = null;
    return { error: null };
  }),
};

module.exports = { supabase, durum };
