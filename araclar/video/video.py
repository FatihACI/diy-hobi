# Protyp proje videosu: uygulamadaki adım çizimlerinden animasyon (1920×1080, 30 fps).
# Kullanım: python3 video.py [kare <sahne> <saniye> | sahne <ad> | hepsi]
import json
import math
import os
import random
import subprocess
import sys

import cairo

from cizim import KAGIT, belirme_oranlari, sahne

W, H, FPS = 1920, 1080, 30
BURADA = os.path.dirname(os.path.abspath(__file__))
VERI = json.load(open(os.path.join(BURADA, "veri.json")))
P = VERI["proje"]


def hex2(h, a=1.0):
    h = h.lstrip("#")
    return (int(h[0:2], 16) / 255, int(h[2:4], 16) / 255, int(h[4:6], 16) / 255, a)


MOR = hex2("#6D28D9")
MOR_ACIK = hex2("#F1EBFE")
YAZI = hex2("#111827")
YAZI2 = hex2("#6B7280")
ZEMIN = hex2("#F6F7F9")
KART = hex2("#FFFFFF")
KAGIT_CIZGI = hex2("#EDE7DA")
UYARI = hex2("#B45309")
UYARI_ACIK = hex2("#FEF3C7")
RECINE = (0.545, 0.36, 0.965)  # #8B5CF6
ALTIN = (0.96, 0.62, 0.04)

BASLIK_FONT = "Poppins"
GOVDE_FONT = "Inter"


# ---------- yardımcılar ----------
def ease(x):
    x = max(0.0, min(1.0, x))
    return x * x * (3 - 2 * x)


def ease_out(x):
    x = max(0.0, min(1.0, x))
    return 1 - (1 - x) ** 3


def aralik(t, a, b):
    return 0.0 if t <= a else 1.0 if t >= b else (t - a) / (b - a)


def renk(ctx, c):
    ctx.set_source_rgba(*c) if len(c) == 4 else ctx.set_source_rgb(*c)


def yuvarlak(ctx, x, y, w, h, r):
    ctx.new_sub_path()
    ctx.arc(x + w - r, y + r, r, -math.pi / 2, 0)
    ctx.arc(x + w - r, y + h - r, r, 0, math.pi / 2)
    ctx.arc(x + r, y + h - r, r, math.pi / 2, math.pi)
    ctx.arc(x + r, y + r, r, math.pi, 3 * math.pi / 2)
    ctx.close_path()


def font(ctx, aile, boy, kalin=False):
    ctx.select_font_face(aile, cairo.FONT_SLANT_NORMAL, cairo.FONT_WEIGHT_BOLD if kalin else cairo.FONT_WEIGHT_NORMAL)
    ctx.set_font_size(boy)


def sar(ctx, metin, genislik):
    satirlar, s = [], ""
    for k in metin.split():
        dene = (s + " " + k).strip()
        if ctx.text_extents(dene).x_advance > genislik and s:
            satirlar.append(s)
            s = k
        else:
            s = dene
    if s:
        satirlar.append(s)
    return satirlar


def yaz(ctx, x, y, metin, c, alfa=1.0):
    ctx.move_to(x, y)
    renk(ctx, (*c[:3], c[3] * alfa if len(c) == 4 else alfa))
    ctx.show_text(metin)


def paragraf(ctx, x, y, metin, genislik, aile, boy, c, satir=1.35, kalin=False, alfa=1.0):
    font(ctx, aile, boy, kalin)
    for i, s in enumerate(sar(ctx, metin, genislik)):
        yaz(ctx, x, y + i * boy * satir, s, c, alfa)
    return y + len(sar(ctx, metin, genislik)) * boy * satir


def golgeli_kart(ctx, x, y, w, h, r, dolgu, alfa=1.0):
    for i, a in ((10, 0.035), (5, 0.04)):
        yuvarlak(ctx, x, y + i, w, h, r)
        ctx.set_source_rgba(0.1, 0.1, 0.2, a * alfa)
        ctx.fill()
    yuvarlak(ctx, x, y, w, h, r)
    renk(ctx, (*dolgu[:3], dolgu[3] * alfa))
    ctx.fill()


def cip(ctx, x, y, metin, dolgu, yazi_renk, boy=30, alfa=1.0):
    font(ctx, GOVDE_FONT, boy, True)
    w = ctx.text_extents(metin).x_advance + boy * 1.2
    h = boy * 1.9
    yuvarlak(ctx, x, y, w, h, h / 2)
    renk(ctx, (*dolgu[:3], dolgu[3] * alfa))
    ctx.fill()
    yaz(ctx, x + boy * 0.6, y + h * 0.68, metin, yazi_renk, alfa)
    return x + w


LOGO = cairo.ImageSurface.create_from_png(os.path.join(BURADA, "logo-1024.png"))
IKON = cairo.ImageSurface.create_from_png(os.path.join(BURADA, "icon-512.png"))


def resim(ctx, surf, x, y, genislik, alfa=1.0):
    s = genislik / surf.get_width()
    ctx.save()
    ctx.translate(x, y)
    ctx.scale(s, s)
    ctx.set_source_surface(surf, 0, 0)
    ctx.paint_with_alpha(alfa)
    ctx.restore()


def ust_bant(ctx, alfa=1.0):
    resim(ctx, IKON, 70, 44, 64, alfa)
    font(ctx, BASLIK_FONT, 30, True)
    yaz(ctx, 150, 88, "Protyp", MOR, alfa)
    font(ctx, GOVDE_FONT, 26)
    yaz(ctx, 262, 87, "·  " + P["ad"], YAZI2, alfa)


def zemin(ctx):
    renk(ctx, ZEMIN)
    ctx.paint()


# ---------- sahne çizim alanı (kâğıt kart) ----------
VB_W, VB_H = VERI["vb"]["en"], VERI["vb"]["boy"]
KX, KY, KW = 90, 170, 1040
KH = KW * VB_H / VB_W  # 650
OLCEK = KW / VB_W


def kagit_kart(ctx, alfa=1.0):
    golgeli_kart(ctx, KX, KY, KW, KH, 28, (*KAGIT, 1.0), alfa)
    yuvarlak(ctx, KX, KY, KW, KH, 28)
    ctx.set_source_rgba(*KAGIT_CIZGI[:3], alfa)
    ctx.set_line_width(2)
    ctx.stroke()


def sahne_baslat(ctx):
    ctx.save()
    yuvarlak(ctx, KX, KY, KW, KH, 28)
    ctx.clip()
    ctx.translate(KX, KY)
    ctx.scale(OLCEK, OLCEK)


ADIMLAR = [sahne(a) for a in VERI["adim"]]
KAPAK = sahne(VERI["kapak"]) if VERI.get("kapak") else None


def ciz_hepsi(ctx, cizgiler, oranlar, donusum=None, atla=()):
    for i, (c, o) in enumerate(zip(cizgiler, oranlar)):
        if i in atla:
            continue
        if donusum and i in donusum:
            ctx.save()
            donusum[i](ctx)
            c.ciz(ctx, o)
            ctx.restore()
        else:
            c.ciz(ctx, o)


def recine_dolgu(ctx, x, y, w, h, alfa=0.55, seed=0, parilti=True):
    ctx.rectangle(x, y, w, h)
    ctx.set_source_rgba(*RECINE, alfa)
    ctx.fill()
    if parilti and h > 1:
        r = random.Random(seed)
        for _ in range(int(w * 0.5)):
            px, py = x + r.random() * w, y + r.random() * h
            ctx.arc(px, py, 0.45 + r.random() * 0.5, 0, 2 * math.pi)
            c = ALTIN if r.random() < 0.6 else (1, 1, 1)
            ctx.set_source_rgba(*c, 0.9 * min(1, alfa / 0.55))
            ctx.fill()


# ---------- adım eylemleri (bu projeye özel) ----------
BELIRME = 1.4  # sn: çizimin çizilerek belirmesi


def adim1_dokum(ctx, t, sure):
    # Kalıba renkli reçine dök: bardak 4 göze sırayla gezer
    cz = ADIMLAR[0]
    ilerleme = ease(t / BELIRME)
    oran = belirme_oranlari(cz, ilerleme)
    gozler = [(40, 72), (80, 112), (120, 152), (160, 192)]
    ta = t - BELIRME
    adim = 1.05
    seviye = []
    for k, _ in enumerate(gozler):
        seviye.append(ease(aralik(ta, k * adim + 0.35, k * adim + 1.0)))
    # bardak konumu
    hedefx = [((a + b) / 2) - 70 for a, b in gozler]
    if ta <= 0:
        dx = hedefx[0]
        dx *= ease(aralik(t, BELIRME * 0.6, BELIRME))
    else:
        k = min(int(ta // adim), 3)
        f = ease(aralik(ta - k * adim, 0, 0.35))
        onceki = hedefx[k - 1] if k > 0 else hedefx[0]
        dx = onceki + (hedefx[k] - onceki) * f
        if ta > 4 * adim:
            dx = hedefx[3] + (40) * ease(aralik(ta, 4 * adim, 4 * adim + 0.5))
    # göz dolguları (kalıbın üstüne, bardağın altına)
    for i in (0, 1, 2):
        cz[i].ciz(ctx, oran[i])
    for k, (a, b) in enumerate(gozler):
        h = 18 * seviye[k]
        if h > 0:
            recine_dolgu(ctx, a + 1, 123 - h, b - a - 2, h, seed=k)
    # akış (dökülürken)
    dokuluyor = ta > 0 and ta < 4 * adim and (ta % adim) > 0.35
    ctx.save()
    ctx.translate(dx, 0)
    cz[3].ciz(ctx, oran[3])
    if dokuluyor:
        k = int(ta // adim)
        alt = 123 - 18 * seviye[k]
        ctx.move_to(70, 60)
        ctx.curve_to(66, 70, 70, 80, 70, alt)
        ctx.set_source_rgba(*RECINE, 0.85)
        ctx.set_line_width(2.6)
        ctx.stroke()
    elif ta <= 0:
        cz[4].ciz(ctx, oran[4])
    ctx.restore()


def adim2_kur(ctx, t, sure):
    cz = ADIMLAR[1]
    oran = belirme_oranlari(cz, ease(t / BELIRME))
    ta = t - BELIRME
    gozler = [(50, 77), (85, 112), (120, 147), (155, 182)]
    kur = ease(aralik(ta, 0.3, 3.4))  # 0 ıslak → 1 sertleşti
    cikar = ease(aralik(ta, 3.8, 5.0))
    for i in (0, 1, 2):
        cz[i].ciz(ctx, oran[i])
    for k, (a, b) in enumerate(gozler):
        if k == 0 and cikar > 0:
            continue
        recine_dolgu(ctx, a + 1, 115, b - a - 2, 12.5, alfa=0.45 + 0.35 * kur, seed=k)
        if kur < 1:  # ıslak parıltı
            ctx.move_to(a + 4, 117)
            ctx.line_to(a + 10, 117)
            ctx.set_source_rgba(1, 1, 1, 0.8 * (1 - kur))
            ctx.set_line_width(1.2)
            ctx.stroke()
    # lamba: iner, yanar
    inis = -26 * (1 - ease(aralik(t, BELIRME * 0.4, BELIRME + 0.3)))
    ctx.save()
    ctx.translate(0, inis)
    acik = aralik(ta, 0.2, 0.5) * (1 - aralik(ta, 3.5, 3.8))
    if acik > 0:
        nab = 0.75 + 0.25 * math.sin(ta * 9)
        g = cairo.RadialGradient(119, 104, 4, 119, 104, 70)
        g.add_color_stop_rgba(0, 0.62, 0.45, 1.0, 0.45 * acik * nab)
        g.add_color_stop_rgba(1, 0.62, 0.45, 1.0, 0)
        ctx.rectangle(40, 60, 160, 80)
        ctx.set_source(g)
        ctx.fill()
    cz[3].ciz(ctx, oran[3])
    if acik > 0:
        ctx.set_dash([3, 3], -ta * 14)
        for x1, x2 in ((94, 90), (119, 119), (144, 148), (106, 104), (132, 134)):
            ctx.move_to(x1, 72)
            ctx.line_to(x2, 102)
        ctx.set_source_rgba(0.49, 0.23, 0.93, 0.9 * acik)
        ctx.set_line_width(1.1)
        ctx.stroke()
        ctx.set_dash([])
    else:
        cz[4].ciz(ctx, oran[4])
    ctx.restore()
    # çıkan düğme
    if cikar > 0:
        a, b = gozler[0]
        ctx.save()
        ctx.translate((a + b) / 2, 121 - 34 * cikar)
        ctx.rotate(-0.35 * cikar)
        cx = (b - a - 2) / 2
        ctx.arc(0, 0, 12, 0, 2 * math.pi)
        ctx.set_source_rgba(*KAGIT, 1)
        ctx.fill_preserve()
        ctx.set_source_rgba(*RECINE, 0.8)
        ctx.fill_preserve()
        ctx.set_source_rgba(0.17, 0.17, 0.17, 0.85)
        ctx.set_line_width(1.6)
        ctx.stroke()
        rr = random.Random(3)
        for _ in range(10):
            ang, rad = rr.random() * 6.28, rr.random() * 10
            ctx.arc(math.cos(ang) * rad, math.sin(ang) * rad, 0.7, 0, 6.28)
            ctx.set_source_rgba(*ALTIN, 0.9)
            ctx.fill()
        ctx.restore()
        _ = cx
    # durum yazısı (sahne içinde)
    if 0.2 < ta < 3.8:
        ctx.save()
        font(ctx, GOVDE_FONT, 7.5, True)
        yaz(ctx, 176, 30, "UV kürleniyor", MOR, min(1, aralik(ta, 0.2, 0.6)) * (1 - aralik(ta, 3.4, 3.8)))
        ctx.new_path()
        ctx.arc(170, 27.5, 3.2, -math.pi / 2, -math.pi / 2 + 2 * math.pi * kur)
        ctx.set_source_rgba(*MOR[:3], 1 - aralik(ta, 3.4, 3.8))
        ctx.set_line_width(1.4)
        ctx.stroke()
        ctx.restore()


def _dugme_mor(ctx, x, y, r):
    ctx.arc(x, y, r - 0.9, 0, 2 * math.pi)
    ctx.set_source_rgba(*RECINE, 0.6)
    ctx.fill()
    rr = random.Random(int(x))
    for _ in range(int(r * 0.9)):
        ang, rad = rr.random() * 6.28, rr.random() * (r - 3)
        ctx.arc(x + math.cos(ang) * rad, y + math.sin(ang) * rad, 0.6, 0, 6.28)
        ctx.set_source_rgba(*ALTIN, 0.85)
        ctx.fill()


def adim3_delik(ctx, t, sure):
    cz = ADIMLAR[2]
    oran = belirme_oranlari(cz, ease(t / BELIRME))
    ta = t - BELIRME
    cz[0].ciz(ctx, oran[0])
    cz[1].ciz(ctx, oran[1])
    if oran[1] >= 1:
        _dugme_mor(ctx, 100, 100, 30)
    cz[2].ciz(ctx, oran[2])
    # matkap hareketi: delik 1 (x108) → kalk → delik 2 (x92)
    asagi1 = ease(aralik(ta, 0.2, 0.7)) * (1 - ease(aralik(ta, 1.9, 2.3)))
    kay = ease(aralik(ta, 2.3, 2.8))
    asagi2 = ease(aralik(ta, 2.8, 3.3)) * (1 - ease(aralik(ta, 4.5, 4.9)))
    delik1 = ta > 1.5
    delik2 = ta > 4.1
    titrer = (0.2 < ta < 1.9) or (2.8 < ta < 4.5)
    jx = math.sin(ta * 80) * 0.45 if titrer else 0
    jy = math.cos(ta * 95) * 0.3 if titrer else 0
    for (x, y), var, ilerle in (((108, 100), delik1, aralik(ta, 0.7, 1.5)), ((92, 100), delik2, aralik(ta, 3.3, 4.1))):
        if ilerle > 0:
            ctx.arc(x, y, 2.2 * min(1, ilerle * 1.2), 0, 6.28)
            ctx.set_source_rgba(0.17, 0.17, 0.17, 0.85)
            ctx.fill()
    ctx.save()
    ctx.translate(-16 * kay + jx, 4 * (asagi1 + asagi2) + jy)
    donus = int(ta * 30) % 2 if titrer else 0
    for i in range(3, 8):
        if i == 4 and donus:
            ctx.save()
            ctx.translate(216, 0)
            ctx.scale(-1, 1)
            cz[i].ciz(ctx, oran[i])
            ctx.restore()
        else:
            cz[i].ciz(ctx, oran[i])
    ctx.restore()
    # talaş
    if titrer:
        rr = random.Random(int(ta * 20))
        ox = 108 - 16 * kay
        for _ in range(5):
            ctx.arc(ox + rr.uniform(-6, 6), 100 + rr.uniform(-3, 3), 0.6, 0, 6.28)
            ctx.set_source_rgba(*RECINE, 0.7)
            ctx.fill()
    _ = delik1, delik2


def adim4_zimpara(ctx, t, sure):
    cz = ADIMLAR[3]
    oran = belirme_oranlari(cz, ease(t / BELIRME))
    ta = t - BELIRME
    cz[0].ciz(ctx, oran[0])
    for idx, (x, y) in ((1, (80, 100)), (3, (140, 100))):
        cz[idx].ciz(ctx, oran[idx])
        if oran[idx] >= 1:
            _dugme_mor(ctx, x, y, 20)
        cz[idx + 1].ciz(ctx, oran[idx + 1])
    git = ease(aralik(ta, 0.1, 0.8))
    don = ease(aralik(ta, 4.4, 5.0))
    sur = aralik(ta, 0.8, 4.4)
    salin = math.sin(sur * math.pi * 8) * 10 if 0 < sur < 1 else 0
    dx = (-48 * git) * (1 - don) + salin * (1 - don)
    dy = (27 * git) * (1 - don)
    ctx.save()
    ctx.translate(dx, dy)
    cz[5].ciz(ctx, oran[5])
    cz[6].ciz(ctx, oran[6])
    ctx.restore()
    if 0 < sur < 1:
        rr = random.Random(int(ta * 15))
        for _ in range(6):
            ctx.arc(140 + rr.uniform(-16, 16), 80 + rr.uniform(0, 22), 0.55, 0, 6.28)
            ctx.set_source_rgba(0.5, 0.45, 0.6, 0.6)
            ctx.fill()
    if ta > 4.6:  # pürüzsüz kenar parıltısı
        a = aralik(ta, 4.6, 5.0)
        for cx in (80, 140):
            ctx.arc(cx, 100, 17, -2.4, -1.6)
            ctx.set_source_rgba(1, 1, 1, 0.9 * a)
            ctx.set_line_width(1.8)
            ctx.stroke()


EYLEMLER = [adim1_dokum, adim2_kur, adim3_delik, adim4_zimpara]


# ---------- sahneler ----------
def s_giris(ctx, t, sure):
    zemin(ctx)
    a = ease(aralik(t, 0, 0.5))
    ust_bant(ctx, a)
    # kapak çizimi (160×160)
    kx, ky, ks = 1180, 210, 600
    golgeli_kart(ctx, kx, ky, ks, ks, 36, (*KAGIT, 1), a)
    if KAPAK:
        ctx.save()
        ctx.translate(kx + 40, ky + 40)
        ctx.scale((ks - 80) / 160, (ks - 80) / 160)
        oran = belirme_oranlari(KAPAK, ease(aralik(t, 0.3, 2.6)))
        for i, (c, o) in enumerate(zip(KAPAK, oran)):
            c.ciz(ctx, o)
            if i in (0, 3) and o >= 1:
                ctx.save()
                yolc = c
                from cizim import yol

                yol(ctx, yolc.d)
                ctx.set_source_rgba(*RECINE, 0.5 * ease(aralik(t, 2.4, 3.2)))
                ctx.fill()
                ctx.restore()
        ctx.restore()
    # başlık
    y0 = 360
    b = ease_out(aralik(t, 0.4, 1.2))
    ctx.save()
    ctx.translate(0, 30 * (1 - b))
    font(ctx, GOVDE_FONT, 34, True)
    yaz(ctx, 130, y0 - 70, "Epoksi Reçine", MOR, b)
    yb = paragraf(ctx, 126, y0 + 30, P["ad"], 960, BASLIK_FONT, 96, YAZI, satir=1.08, kalin=True, alfa=b)
    ctx.restore()
    c = ease_out(aralik(t, 1.0, 1.7))
    yo = paragraf(ctx, 130, yb + 30, P["ozet"], 900, GOVDE_FONT, 40, YAZI2, alfa=c)
    d = ease_out(aralik(t, 1.5, 2.2))
    x = cip(ctx, 130, yo + 20, P["zorluk"], (0.086, 0.64, 0.29, 0.14), hex2("#15803D"), alfa=d)
    x = cip(ctx, x + 16, yo + 20, P["sure"], MOR_ACIK, MOR, alfa=d)
    cip(ctx, x + 16, yo + 20, f"{len(P['adimlar'])} adım", hex2("#E9EBEF"), YAZI, alfa=d)


def s_malzeme(ctx, t, sure):
    zemin(ctx)
    ust_bant(ctx)
    a = ease_out(aralik(t, 0, 0.5))
    font(ctx, BASLIK_FONT, 72, True)
    yaz(ctx, 130, 250, "Malzemeler", YAZI, a)
    font(ctx, GOVDE_FONT, 34)
    yaz(ctx, 130, 310, "Uygulamadaki listeyle aynı · fiyatlar Protyp'te", YAZI2, a)
    ms = P["malzemeler"]
    for i, m in enumerate(ms):
        b = ease_out(aralik(t, 0.5 + i * 0.45, 1.0 + i * 0.45))
        y = 370 + i * 118
        ctx.save()
        ctx.translate(60 * (1 - b), 0)
        golgeli_kart(ctx, 130, y, 1660, 96, 22, KART, b)
        # onay kutusu
        tik = ease(aralik(t, 0.9 + i * 0.45, 1.2 + i * 0.45))
        yuvarlak(ctx, 160, y + 26, 44, 44, 12)
        renk(ctx, (*MOR[:3], b * (0.15 + 0.85 * tik)))
        ctx.fill()
        if tik > 0:
            ctx.move_to(171, y + 48)
            ctx.line_to(180, y + 58)
            ctx.line_to(194, y + 38)
            ctx.set_source_rgba(1, 1, 1, tik)
            ctx.set_line_width(5)
            ctx.set_line_cap(cairo.LINE_CAP_ROUND)
            ctx.stroke()
        font(ctx, GOVDE_FONT, 40, True)
        yaz(ctx, 236, y + 62, m["ad"], YAZI, b)
        font(ctx, GOVDE_FONT, 36)
        w = ctx.text_extents(m["miktar"]).x_advance
        yaz(ctx, 1750 - w, y + 61, m["miktar"], YAZI2, b)
        if m.get("arac"):
            font(ctx, GOVDE_FONT, 26, True)
            ad_w = (lambda: (font(ctx, GOVDE_FONT, 40, True), ctx.text_extents(m["ad"]).x_advance)[1])()
            cip(ctx, 236 + ad_w + 20, y + 24, "alet", hex2("#E9EBEF"), YAZI2, boy=24, alfa=b)
        ctx.restore()


def s_guvenlik(ctx, t, sure):
    zemin(ctx)
    ust_bant(ctx)
    a = ease_out(aralik(t, 0, 0.5))
    golgeli_kart(ctx, 130, 220, 1660, 640, 36, UYARI_ACIK, a)
    # uyarı üçgeni
    ctx.save()
    ctx.translate(230, 335)
    s = 0.9 + 0.1 * ease_out(aralik(t, 0.1, 0.6))
    ctx.scale(s, s)
    ctx.move_to(0, -52)
    ctx.line_to(56, 44)
    ctx.line_to(-56, 44)
    ctx.close_path()
    ctx.set_source_rgba(*UYARI[:3], a)
    ctx.fill()
    font(ctx, BASLIK_FONT, 64, True)
    yaz(ctx, -9, 32, "!", (1, 1, 1, 1), a)
    ctx.restore()
    font(ctx, BASLIK_FONT, 72, True)
    yaz(ctx, 320, 360, "Önce güvenlik", UYARI, a)
    y = 500
    for i, g in enumerate(P["guvenlik"]):
        b = ease_out(aralik(t, 0.6 + i * 0.9, 1.2 + i * 0.9))
        ctx.arc(222, y - 14, 9, 0, 6.28)
        ctx.set_source_rgba(*UYARI[:3], b)
        ctx.fill()
        y = paragraf(ctx, 260, y, g, 1430, GOVDE_FONT, 44, YAZI, satir=1.4, alfa=b) + 40


def s_adim(k):
    adim = P["adimlar"][k]
    n = len(P["adimlar"])

    def f(ctx, t, sure):
        zemin(ctx)
        ust_bant(ctx)
        kagit_kart(ctx)
        sahne_baslat(ctx)
        EYLEMLER[k](ctx, t, sure)
        ctx.restore()
        # sağ panel
        x = 1200
        a = ease_out(aralik(t, 0.15, 0.7))
        ctx.save()
        ctx.translate(40 * (1 - a), 0)
        cip(ctx, x, 230, f"ADIM {k + 1} / {n}", MOR, (1, 1, 1, 1), boy=30, alfa=a)
        yb = paragraf(ctx, x, 400, adim["baslik"], 640, BASLIK_FONT, 92, YAZI, satir=1.1, kalin=True, alfa=a)
        b = ease_out(aralik(t, 0.5, 1.1))
        paragraf(ctx, x, yb + 30, adim["aciklama"], 620, GOVDE_FONT, 46, YAZI2, satir=1.4, alfa=b)
        ctx.restore()
        # ilerleme çubuğu
        bx, by, bw = 1200, 880, 620
        seg = (bw - (n - 1) * 14) / n
        for i in range(n):
            yuvarlak(ctx, bx + i * (seg + 14), by, seg, 12, 6)
            ctx.set_source_rgba(*MOR[:3], 0.15)
            ctx.fill()
            dol = 1 if i < k else (aralik(t, 0, sure) if i == k else 0)
            if dol > 0:
                yuvarlak(ctx, bx + i * (seg + 14), by, max(12, seg * dol), 12, 6)
                renk(ctx, MOR)
                ctx.fill()

    return f


def s_ipucu(ctx, t, sure):
    zemin(ctx)
    ust_bant(ctx)
    a = ease_out(aralik(t, 0, 0.5))
    golgeli_kart(ctx, 260, 300, 1400, 480, 36, MOR_ACIK, a)
    font(ctx, BASLIK_FONT, 60, True)
    yaz(ctx, 340, 420, "İpucu", MOR, a)
    b = ease_out(aralik(t, 0.4, 1.0))
    y = 520
    for ip in P["ipuclari"]:
        y = paragraf(ctx, 340, y, ip, 1240, GOVDE_FONT, 50, YAZI, satir=1.4, alfa=b) + 30


def s_kapanis(ctx, t, sure):
    zemin(ctx)
    a = ease_out(aralik(t, 0, 0.6))
    resim(ctx, LOGO, (W - 860) / 2, 170 + 20 * (1 - a), 860, a)
    b = ease_out(aralik(t, 0.5, 1.1))
    font(ctx, BASLIK_FONT, 54, True)
    m = "Malzeme listesi ve güncel fiyatlar"
    yaz(ctx, (W - ctx.text_extents(m).x_advance) / 2, 700, m, YAZI, b)
    font(ctx, BASLIK_FONT, 54, True)
    m2 = "Protyp uygulamasında"
    yaz(ctx, (W - ctx.text_extents(m2).x_advance) / 2, 780, m2, MOR, b)
    c = ease_out(aralik(t, 1.0, 1.6))
    font(ctx, GOVDE_FONT, 34)
    m3 = "Evde yapılabilen 400 hobi projesi · adım adım"
    yaz(ctx, (W - ctx.text_extents(m3).x_advance) / 2, 860, m3, YAZI2, c)


ADIM_SURE = 7.0
SAHNELER = (
    [("01-giris", s_giris, 5.0), ("02-malzeme", s_malzeme, 3.0 + 0.45 * len(P["malzemeler"])), ("03-guvenlik", s_guvenlik, 6.5)]
    + [(f"{4 + k:02d}-adim{k + 1}", s_adim(k), ADIM_SURE) for k in range(len(P["adimlar"]))]
    + [("90-ipucu", s_ipucu, 4.0), ("99-kapanis", s_kapanis, 4.5)]
)
GECIS = 0.4  # sn: önceki sahnenin son karesinden çapraz geçiş


def kare(fn, t, sure):
    surf = cairo.ImageSurface(cairo.FORMAT_RGB24, W, H)
    ctx = cairo.Context(surf)
    fn(ctx, t, sure)
    return surf


def sahne_render(i, cikis_dizini):
    ad, fn, sure = SAHNELER[i]
    onceki = None
    if i > 0:
        _, pfn, psure = SAHNELER[i - 1]
        onceki = kare(pfn, psure - 1 / FPS, psure)
    hedef = os.path.join(cikis_dizini, ad + ".mp4")
    gecici = os.path.join(cikis_dizini, ad + ".tmp.mp4")
    cmd = [
        "ffmpeg", "-y", "-loglevel", "error", "-f", "rawvideo", "-pix_fmt", "bgra", "-s", f"{W}x{H}", "-r", str(FPS),
        "-i", "-", "-c:v", "libx264", "-crf", "18", "-preset", "veryfast", "-pix_fmt", "yuv420p", gecici,
    ]
    p = subprocess.Popen(cmd, stdin=subprocess.PIPE)
    nkare = int(round(sure * FPS))
    for f in range(nkare):
        t = f / FPS
        surf = kare(fn, t, sure)
        if onceki is not None and t < GECIS:
            ctx = cairo.Context(surf)
            ctx.set_source_surface(onceki, 0, 0)
            ctx.paint_with_alpha(1 - ease(t / GECIS))
        surf.flush()
        p.stdin.write(bytes(surf.get_data()))
    p.stdin.close()
    if p.wait() != 0:
        raise SystemExit(f"ffmpeg hata: {ad}")
    os.replace(gecici, hedef)
    return hedef


if __name__ == "__main__":
    mod = sys.argv[1] if len(sys.argv) > 1 else "hepsi"
    os.makedirs("cikti", exist_ok=True)
    if mod == "kare":
        i, t = int(sys.argv[2]), float(sys.argv[3])
        ad, fn, sure = SAHNELER[i]
        kare(fn, t, sure).write_to_png(f"cikti/kare-{ad}-{t:.1f}.png")
        print(f"cikti/kare-{ad}-{t:.1f}.png")
    elif mod == "sahne":
        print(sahne_render(int(sys.argv[2]), "cikti"))
    elif mod == "liste":
        for i, (ad, _, s) in enumerate(SAHNELER):
            print(i, ad, s)
