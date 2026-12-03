# Sahne başına Türkçe anlatım (piper, CC0 ses) + ağız hareketi için ses zarfı.
import json
import os
import wave

import numpy as np

BURADA = os.path.dirname(os.path.abspath(__file__))
SES = os.environ.get("PROTYP_SES", "fahrettin")
BASLA = 0.35  # sn: sahne başından anlatıma kadar
FPS = 30

METIN = {
    "01-giris": "Merhaba! Bugün epoksi reçineyle kendi düğmelerimizi yapıyoruz. Kolay bir proje: yarım saat çalışma, sonra yirmi dört saat bekleme.",
    "02-malzeme": "İhtiyacımız olanlar: düğme silikon kalıbı, otuz gram U V reçine, sim ya da pigment, bir el matkabı ve bir buçuk milimetrelik matkap ucu.",
    "03-guvenlik": "Önce güvenlik. Reçineyle nitril eldivenle ve havalandırılmış bir ortamda çalışıyorum. Cildime bulaşırsa sabunlu suyla yıkarım, alkol ya da inceltici kullanmam. Delerken koruyucu gözlük takıyorum ve parçayı elle değil, sabitleyerek tutuyorum.",
    "04-adim1": "Birinci adım: döküm. Simli reçineyi kalıbın gözlerine tek tek döküyorum.",
    "05-adim2": "İkinci adım: kür. U V lambayı kalıbın üstüne koyuyorum, reçine ışıkta sertleşiyor. Sertleşince düğmeyi kalıptan çıkarıyorum.",
    "06-adim3": "Üçüncü adım: delik. Kalıpta delik yoksa, el matkabıyla iki ya da dört delik açıyorum.",
    "07-adim4": "Son adım: kenarları ince zımparayla düzeltiyorum. İşte düğmelerimiz hazır!",
    "90-ipucu": "Küçük bir ipucu: delik açarken düğmeyi bir tahta parçasına bastırarak tut.",
    "99-kapanis": "Malzeme listesi ve güncel fiyatlar Protyp uygulamasında. Bir sonraki projede görüşürüz!",
}


def sentezle(cikti_dizini="ses-cikti"):
    from piper import PiperVoice

    os.makedirs(os.path.join(BURADA, cikti_dizini), exist_ok=True)
    voice = PiperVoice.load(os.path.join(BURADA, "ses", f"tr_TR-{SES}-medium.onnx"))
    bilgi = {}
    for ad, metin in METIN.items():
        yol = os.path.join(BURADA, cikti_dizini, f"{ad}.wav")
        with wave.open(yol, "wb") as w:
            voice.synthesize_wav(metin, w)
        with wave.open(yol) as w:
            n, sr = w.getnframes(), w.getframerate()
            x = np.frombuffer(w.readframes(n), dtype=np.int16).astype(np.float32) / 32768
        adim = sr // FPS
        rms = np.array([np.sqrt(np.mean(x[i : i + adim] ** 2)) for i in range(0, len(x), adim)])
        ref = np.percentile(rms[rms > 0.005], 90) if (rms > 0.005).any() else 1
        zarf = np.clip(rms / ref, 0, 1)
        # yumuşat: hızlı açıl, yavaş kapan
        out, v = [], 0.0
        for z in zarf:
            v = z if z > v else v * 0.6 + z * 0.4
            out.append(round(float(v), 3))
        bilgi[ad] = {"sure": n / sr, "zarf": out, "sr": sr}
    json.dump(bilgi, open(os.path.join(BURADA, cikti_dizini, "bilgi.json"), "w"))
    return bilgi


if __name__ == "__main__":
    b = sentezle()
    for k, v in b.items():
        print(k, round(v["sure"], 2))
