# Protyp dikey reels (1080×1920): üstte bilgi kartı / adım sahnesi, kelime kelime vurgulu altyazı, altta anlatıcı.
# Kullanım: python3 reel.py [kare <i> <sn> | sahne <i> | liste]
import math
import os
import re
import subprocess
import sys

import cairo

import video as V
from cizim import KAGIT, belirme_oranlari
from seslendirme import BASLA, METIN

W, H, FPS = 1080, 1920, 30
MOR, YAZI, YAZI2 = V.MOR, V.YAZI, V.YAZI2
ease, ease_out, aralik = V.ease, V.ease_out, V.aralik
P = V.P


def zemin(ctx):
    ctx.set_source_rgb(*KAGIT)
    ctx.paint()
    ctx.set_source_rgba(0.43, 0.16, 0.85, 0.10)
    for y in range(18, H, 40):
        for x in range(18, W, 40):
            ctx.arc(x, y, 2.2, 0, 2 * math.pi)
            ctx.fill()


def ust_bant(ctx, alfa=1.0):
    V.resim(ctx, V.IKON, 60, 70, 72, alfa)
    V.font(ctx, V.BASLIK_FONT, 36, True)
    V.yaz(ctx, 146, 118, "Protyp", MOR, alfa)


# ---------- kelime kelime altyazı ----------
def ifadeler(metin):
    kelimeler = metin.split()
    parca, out = [], []
    for k in kelimeler:
        parca.append(k)
        if re.search(r"[.!?:,]$", k) and len(parca) >= 3 or len(parca) >= 5:
            out.append(parca)
            parca = []
    if parca:
        out.append(parca)
    return out


def zamanlama(ad):
    """Kelime başlangıç zamanları (sahne saniyesi): harf sayısı + noktalama duraklamasıyla orantılı."""
    sure = V.BILGI[ad]["sure"]
    gruplar = ifadeler(METIN[ad])
    agirlik = []
    for g in gruplar:
        for k in g:
            agirlik.append(len(k) + 2 + (5 if re.search(r"[.!?]$", k) else 3 if re.search(r"[,:]$", k) else 0))
    top = sum(agirlik)
    t, zam = BASLA + 0.1, []
    i = 0
    for gi, g in enumerate(gruplar):
        for k in g:
            zam.append((gi, k, t))
            t += sure * 0.96 * agirlik[i] / top
            i += 1
    return gruplar, zam


ALTYAZI = {ad: zamanlama(ad) for ad in METIN}


def altyazi(ctx, ad, t, y, genislik=960, boy=62):
    gruplar, zam = ALTYAZI[ad]
    aktif = None
    for j, (gi, k, t0) in enumerate(zam):
        if t >= t0:
            aktif = j
    if aktif is None:
        return
    gi = zam[aktif][0]
    kelimeler = [(j, k) for j, (g, k, _) in enumerate(zam) if g == gi]
    V.font(ctx, V.BASLIK_FONT, boy, True)
    bosluk = ctx.text_extents(" ").x_advance
    satirlar, s, sw = [], [], 0
    for j, k in kelimeler:
        w = ctx.text_extents(k).x_advance
        if s and sw + bosluk + w > genislik:
            satirlar.append((s, sw))
            s, sw = [], 0
        sw += (bosluk if s else 0) + w
        s.append((j, k, w))
    if s:
        satirlar.append((s, sw))
    for li, (sat, sw) in enumerate(satirlar):
        x = (W - sw) / 2
        yy = y + li * boy * 1.3
        for j, k, w in sat:
            t0 = zam[j][2]
            gorun = ease_out(aralik(t, t0 - 0.02, t0 + 0.15))
            if gorun <= 0:
                x += w + bosluk
                continue
            if j == aktif:
                V.yuvarlak(ctx, x - 14, yy - boy * 0.86, w + 28, boy * 1.18, 18)
                ctx.set_source_rgba(*MOR[:3], 1)
                ctx.fill()
                V.yaz(ctx, x, yy - 6 * (1 - gorun), k, (1, 1, 1, 1))
            else:
                V.yaz(ctx, x, yy, k, YAZI, gorun)
            x += w + bosluk


def anlatici(ctx, t, u, sol=None, sag=None, cx=W / 2 + 40, by=2110, s=7.6):
    u.sayfa(ctx, t, cx, by, s, sol=sol, sag=sag)


# ---------- sahneler ----------
def r_giris(ad, u):
    def f(ctx, t, sure):
        zemin(ctx)
        a = ease_out(aralik(t, 0, 0.5))
        ust_bant(ctx, a)
        V.font(ctx, V.GOVDE_FONT, 40, True)
        V.yaz(ctx, 80, 300, "EPOKSİ REÇİNE · KOLAY", MOR, a)
        b = ease_out(aralik(t, 0.3, 1.0))
        ctx.save()
        ctx.translate(0, 40 * (1 - b))
        V.font(ctx, V.BASLIK_FONT, 120, True)
        V.yaz(ctx, 74, 440, "Evde", YAZI, b)
        x = 74 + ctx.text_extents("Evde ").x_advance
        V.yuvarlak(ctx, x - 16, 340, ctx.text_extents("epoksi").x_advance + 32, 130, 30)
        ctx.set_source_rgba(*MOR[:3], b)
        ctx.fill()
        V.yaz(ctx, x, 440, "epoksi", (1, 1, 1, 1), b)
        V.yaz(ctx, 74, 580, "düğme yap", YAZI, b)
        ctx.restore()
        c = ease_out(aralik(t, 0.9, 1.5))
        V.cip(ctx, 80, 640, P["sure"], V.MOR_ACIK, MOR, boy=38, alfa=c)
        # kapak düğmeleri sağ üstte, dönerek
        if V.KAPAK:
            from cizim import yol

            ctx.save()
            ctx.translate(800, 820)
            ctx.rotate(0.15 * math.sin(t * 1.3))
            ctx.scale(2.6, 2.6)
            ctx.translate(-80, -80)
            oran = belirme_oranlari(V.KAPAK, ease(aralik(t, 0.4, 2.2)))
            for i, (cz, o) in enumerate(zip(V.KAPAK, oran)):
                cz.ciz(ctx, o)
                if i in (0, 3) and o >= 1:
                    yol(ctx, cz.d)
                    ctx.set_source_rgba(*V.RECINE, 0.5)
                    ctx.fill()
            ctx.restore()
        altyazi(ctx, ad, t, 1060)
        selam = aralik(t, 0.5, 3.5) * (1 - aralik(t, 3.3, 3.9))
        cx, by, s = W / 2 + 40, 2110, 7.6
        anlatici(
            ctx, t, u,
            sag=lambda tt: V.lerp((cx + 15 * s, by - 34 * s), V.el_salla(tt, cx, by, s), ease(min(1, selam * 4))),
        )

    return f


def r_malzeme(ad, u):
    def f(ctx, t, sure):
        zemin(ctx)
        ust_bant(ctx)
        a = ease_out(aralik(t, 0, 0.4))
        V.font(ctx, V.BASLIK_FONT, 84, True)
        V.yaz(ctx, 74, 290, "Malzemeler", YAZI, a)
        ms = P["malzemeler"]
        _, zam = ALTYAZI[ad]
        # her malzeme, adı söylendiğinde gelir: sırayla ilk kelimesinin zamanı yaklaşık
        n = len(ms)
        bas = zam[2][2] if len(zam) > 2 else 1.0
        son = zam[-1][2]
        for i, m in enumerate(ms):
            ti = bas + (son - bas) * i / max(1, n - 1) * 0.92
            b = ease_out(aralik(t, ti - 0.15, ti + 0.3))
            y = 350 + i * 128
            ctx.save()
            ctx.translate(-60 * (1 - b), 0)
            V.golgeli_kart(ctx, 74, y, 932, 106, 26, V.KART, b)
            V.yuvarlak(ctx, 104, y + 30, 48, 48, 14)
            ctx.set_source_rgba(*MOR[:3], b)
            ctx.fill()
            ctx.move_to(116, y + 55)
            ctx.line_to(126, y + 65)
            ctx.line_to(142, y + 44)
            ctx.set_source_rgba(1, 1, 1, b)
            ctx.set_line_width(5)
            ctx.set_line_cap(1)
            ctx.stroke()
            V.font(ctx, V.GOVDE_FONT, 44, True)
            V.yaz(ctx, 180, y + 68, m["ad"], YAZI, b)
            V.font(ctx, V.GOVDE_FONT, 38)
            w = ctx.text_extents(m["miktar"]).x_advance
            V.yaz(ctx, 970 - w, y + 67, m["miktar"], YAZI2, b)
            ctx.restore()
        altyazi(ctx, ad, t, 1060)
        cx, by, s = W / 2 + 40, 2110, 7.6
        anlatici(ctx, t, u, sol=lambda tt: (cx - 44 * s, by - 96 * s + math.sin(tt * 2) * 3 * s))

    return f


def r_guvenlik(ad, u):
    def f(ctx, t, sure):
        zemin(ctx)
        ust_bant(ctx)
        a = ease_out(aralik(t, 0, 0.4))
        V.golgeli_kart(ctx, 74, 200, 932, 760, 36, V.UYARI_ACIK, a)
        ctx.save()
        ctx.translate(160, 300)
        ctx.move_to(0, -50)
        ctx.line_to(54, 42)
        ctx.line_to(-54, 42)
        ctx.close_path()
        ctx.set_source_rgba(*V.UYARI[:3], a)
        ctx.fill()
        V.font(ctx, V.BASLIK_FONT, 62, True)
        V.yaz(ctx, -9, 30, "!", (1, 1, 1, 1), a)
        ctx.restore()
        V.font(ctx, V.BASLIK_FONT, 70, True)
        V.yaz(ctx, 240, 325, "Önce güvenlik", V.UYARI, a)
        y = 440
        kisa = [
            ("Nitril eldiven", "+ havalandırma"),
            ("Cilde bulaşırsa", "sabunlu su (alkol değil)"),
            ("Delerken gözlük", "parça sabit, elde değil"),
        ]
        _, zam = ALTYAZI[ad]
        n = len(zam)
        for i, (b1, b2) in enumerate(kisa):
            ti = zam[int(n * (0.12 + 0.3 * i))][2]
            b = ease_out(aralik(t, ti - 0.1, ti + 0.4))
            ctx.save()
            ctx.translate(40 * (1 - b), 0)
            ctx.arc(150, y + 40, 26, 0, 2 * math.pi)
            ctx.set_source_rgba(*V.UYARI[:3], b)
            ctx.fill()
            V.font(ctx, V.BASLIK_FONT, 32, True)
            V.yaz(ctx, 140, y + 52, str(i + 1), (1, 1, 1, 1), b)
            V.font(ctx, V.GOVDE_FONT, 50, True)
            V.yaz(ctx, 200, y + 50, b1, YAZI, b)
            V.font(ctx, V.GOVDE_FONT, 40)
            V.yaz(ctx, 200, y + 104, b2, YAZI2, b)
            ctx.restore()
            y += 165
        altyazi(ctx, ad, t, 1060)
        cx, by, s = W / 2 + 40, 2110, 7.6
        anlatici(ctx, t, u, sol=lambda tt: (cx - 44 * s, by - 96 * s + math.sin(tt * 2) * 3 * s))

    return f


SX, SY = 0, 470
SOLCEK = W / V.VB_W  # 4.5
SH = V.VB_H * SOLCEK  # 675


def r_adim(k, ad):
    adim = P["adimlar"][k]
    n = len(P["adimlar"])
    u = V.Usta(ad, V.GOZLUK[k])

    def f(ctx, t, sure):
        zemin(ctx)
        ust_bant(ctx)
        a = ease_out(aralik(t, 0.1, 0.6))
        # adım numaraları (pill)
        x = 74
        for i in range(n):
            akt = i == k
            V.yuvarlak(ctx, x, 190, 74, 60, 30)
            if akt:
                ctx.set_source_rgba(*MOR[:3], 1)
            elif i < k:
                ctx.set_source_rgba(*MOR[:3], 0.25)
            else:
                ctx.set_source_rgba(0.1, 0.1, 0.15, 0.08)
            ctx.fill()
            V.font(ctx, V.BASLIK_FONT, 34, True)
            V.yaz(ctx, x + 27, 233, str(i + 1), (1, 1, 1, 1) if akt else YAZI2)
            x += 90
        ctx.save()
        ctx.translate(0, 30 * (1 - a))
        V.font(ctx, V.BASLIK_FONT, 104, True)
        V.yaz(ctx, 74, 395, adim["baslik"], YAZI, a)
        ctx.restore()
        # sahne kartı (tam genişlik kâğıt)
        ctx.save()
        ctx.rectangle(SX, SY, W, SH)
        ctx.set_source_rgb(*KAGIT)
        ctx.fill_preserve()
        ctx.set_source_rgba(*V.KAGIT_CIZGI[:3], 1)
        ctx.set_line_width(3)
        ctx.stroke()
        ctx.rectangle(SX, SY, W, SH)
        ctx.clip()
        ctx.translate(SX, SY)
        ctx.scale(SOLCEK, SOLCEK)
        V.EYLEMLER[k](ctx, t, sure, u)
        ctx.restore()
        altyazi(ctx, ad, t, 1290)
        # adım açıklaması (uygulamadaki metin)
        b = ease_out(aralik(t, 0.6, 1.2))
        V.paragraf(ctx, 74, 1560, adim["aciklama"], 930, V.GOVDE_FONT, 44, YAZI2, alfa=b)

    return f


def r_ipucu(ad, u):
    def f(ctx, t, sure):
        zemin(ctx)
        ust_bant(ctx)
        a = ease_out(aralik(t, 0, 0.4))
        V.golgeli_kart(ctx, 74, 260, 932, 560, 36, V.MOR_ACIK, a)
        V.font(ctx, V.BASLIK_FONT, 70, True)
        V.yaz(ctx, 140, 400, "İpucu", MOR, a)
        b = ease_out(aralik(t, 0.3, 0.9))
        for ip in P["ipuclari"]:
            V.paragraf(ctx, 140, 510, ip, 800, V.GOVDE_FONT, 56, YAZI, satir=1.35, kalin=True, alfa=b)
        altyazi(ctx, ad, t, 1060)
        cx, by, s = W / 2 + 40, 2110, 7.6
        anlatici(ctx, t, u, sol=lambda tt: (cx - 44 * s, by - 96 * s + math.sin(tt * 2) * 3 * s))

    return f


def r_kapanis(ad, u):
    def f(ctx, t, sure):
        zemin(ctx)
        a = ease_out(aralik(t, 0, 0.6))
        V.resim(ctx, V.LOGO, 140, 200 + 20 * (1 - a), 800, a)
        b = ease_out(aralik(t, 0.5, 1.1))
        V.font(ctx, V.BASLIK_FONT, 60, True)
        for i, (m, c) in enumerate((("Malzeme listesi ve", YAZI), ("güncel fiyatlar", YAZI), ("Protyp'te", MOR))):
            V.yaz(ctx, (W - ctx.text_extents(m).x_advance) / 2, 720 + i * 80, m, c, b)
        altyazi(ctx, ad, t, 1060)
        cx, by, s = W / 2 + 40, 2110, 7.6
        anlatici(ctx, t, u, sag=(lambda tt: V.el_salla(tt, cx, by, s)) if t > 2.0 else None)

    return f


SAHNELER = []
for ad, _, sure in V.SAHNELER:
    if ad == "01-giris":
        fn = r_giris(ad, V.Usta(ad))
    elif ad == "02-malzeme":
        fn = r_malzeme(ad, V.Usta(ad))
    elif ad == "03-guvenlik":
        fn = r_guvenlik(ad, V.Usta(ad, gozluk=True))
    elif "adim" in ad:
        fn = r_adim(int(ad.split("adim")[1]) - 1, ad)
    elif ad == "90-ipucu":
        fn = r_ipucu(ad, V.Usta(ad))
    else:
        fn = r_kapanis(ad, V.Usta(ad))
    SAHNELER.append((ad, fn, sure))
GECIS = 0.3


def kare(fn, t, sure):
    surf = cairo.ImageSurface(cairo.FORMAT_RGB24, W, H)
    fn(cairo.Context(surf), t, sure)
    return surf


def sahne_render(i, d="cikti-reel"):
    ad, fn, sure = SAHNELER[i]
    onceki = None
    if i > 0:
        _, pfn, ps = SAHNELER[i - 1]
        onceki = kare(pfn, ps - 1 / FPS, ps)
    hedef, gecici = os.path.join(d, ad + ".mp4"), os.path.join(d, ad + ".tmp.mp4")
    p = subprocess.Popen(
        ["ffmpeg", "-y", "-loglevel", "error", "-f", "rawvideo", "-pix_fmt", "bgra", "-s", f"{W}x{H}", "-r", str(FPS),
         "-i", "-", "-c:v", "libx264", "-crf", "19", "-preset", "veryfast", "-pix_fmt", "yuv420p", gecici],
        stdin=subprocess.PIPE,
    )
    for f in range(int(round(sure * FPS))):
        t = f / FPS
        surf = kare(fn, t, sure)
        if onceki is not None and t < GECIS:
            c = cairo.Context(surf)
            c.set_source_surface(onceki, 0, 0)
            c.paint_with_alpha(1 - ease(t / GECIS))
        surf.flush()
        p.stdin.write(bytes(surf.get_data()))
    p.stdin.close()
    if p.wait():
        raise SystemExit("ffmpeg hata " + ad)
    os.replace(gecici, hedef)


if __name__ == "__main__":
    os.makedirs("cikti-reel", exist_ok=True)
    m = sys.argv[1]
    if m == "kare":
        i, t = int(sys.argv[2]), float(sys.argv[3])
        ad, fn, s = SAHNELER[i]
        yol = f"cikti-reel/kare-{ad}-{t:.1f}.png"
        kare(fn, t, s).write_to_png(yol)
        print(yol)
    elif m == "sahne":
        sahne_render(int(sys.argv[2]))
    elif m == "liste":
        for i, (ad, _, s) in enumerate(SAHNELER):
            print(i, ad, s)
