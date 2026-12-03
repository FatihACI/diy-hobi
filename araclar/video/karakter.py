# Anlatıcı karakter ("Usta"): karakalem tarzı, mor önlük. Kollar hedef noktaya (alet sapı) uzanır (2 eklemli ters kinematik).
import math

KALEM = (0.17, 0.17, 0.17)
KAGIT = (0xFB / 255, 0xF8 / 255, 0xF1 / 255)
ONLUK = (0.93, 0.89, 1.0)
MOR = (0.427, 0.157, 0.851)
ELDIVEN = (0.75, 0.86, 0.996)  # nitril eldiven (açık mavi)
TEN = (0.98, 0.9, 0.82)

OMUZ_Y = -74
OMUZ_X = 17
KOL1, KOL2 = 25, 25  # üst kol, ön kol (karakter birimi)


def _cizgi(ctx, w, a=0.88):
    # kalem: silik ikinci iz + ana çizgi
    p = ctx.copy_path()
    ctx.save()
    ctx.translate(0.6, 0.5)
    ctx.new_path()
    ctx.append_path(p)
    ctx.set_source_rgba(*KALEM, 0.3)
    ctx.set_line_width(w * 0.7)
    ctx.stroke()
    ctx.restore()
    ctx.new_path()
    ctx.append_path(p)
    ctx.set_source_rgba(*KALEM, a)
    ctx.set_line_width(w)
    ctx.stroke()


def _dolu(ctx, renk, w=1.4):
    p = ctx.copy_path()
    ctx.set_source_rgb(*renk)
    ctx.fill()
    ctx.append_path(p)
    _cizgi(ctx, w)


def ik(sx, sy, tx, ty, l1=KOL1, l2=KOL2):
    dx, dy = tx - sx, ty - sy
    d = max(abs(l1 - l2) + 0.01, min(l1 + l2 - 0.01, math.hypot(dx, dy)))
    a = math.atan2(dy, dx)
    b = math.acos(max(-1, min(1, (l1 * l1 + d * d - l2 * l2) / (2 * l1 * d))))
    secenek = []
    for s in (1, -1):
        ex, ey = sx + math.cos(a + s * b) * l1, sy + math.sin(a + s * b) * l1
        secenek.append((ey, ex))
    ey, ex = max(secenek)  # dirsek aşağıda
    hx, hy = ex + math.cos(math.atan2(ty - ey, tx - ex)) * l2, ey + math.sin(math.atan2(ty - ey, tx - ex)) * l2
    return (ex, ey), (hx, hy)


def govde(ctx, cx, by, s=1.0, agiz=0.0, goz=1.0, gozluk=False, bak=0.0):
    """Gövde + baş (kollar ayrı çizilir: önlerinde nesne olabilir). by: masa çizgisi (gövde tabanı)."""
    ctx.save()
    ctx.translate(cx, by)
    ctx.scale(s, s)
    ctx.set_line_cap(1)
    ctx.set_line_join(1)
    # gövde
    ctx.move_to(-OMUZ_X - 1, OMUZ_Y + 2)
    ctx.curve_to(-OMUZ_X - 5, OMUZ_Y + 20, -22, -30, -22, 0)
    ctx.line_to(22, 0)
    ctx.curve_to(22, -30, OMUZ_X + 5, OMUZ_Y + 20, OMUZ_X + 1, OMUZ_Y + 2)
    ctx.curve_to(8, OMUZ_Y - 5, -8, OMUZ_Y - 5, -OMUZ_X - 1, OMUZ_Y + 2)
    ctx.close_path()
    _dolu(ctx, KAGIT, 1.6)
    # önlük
    ctx.move_to(-11, -64)
    ctx.line_to(11, -64)
    ctx.line_to(14, 0)
    ctx.line_to(-14, 0)
    ctx.close_path()
    _dolu(ctx, ONLUK, 1.3)
    ctx.move_to(-9, -64)
    ctx.line_to(-5, OMUZ_Y - 4)
    ctx.move_to(9, -64)
    ctx.line_to(5, OMUZ_Y - 4)
    _cizgi(ctx, 1.1)
    # cep + ampul işareti
    ctx.rectangle(-7, -40, 14, 10)
    _cizgi(ctx, 1.0)
    ctx.arc(0, -52, 3.2, 0, 2 * math.pi)
    ctx.set_source_rgb(*MOR)
    ctx.fill()
    ctx.rectangle(-1.4, -49.5, 2.8, 2.2)
    ctx.fill()
    # boyun
    ctx.rectangle(-4, -83, 8, 8)
    _dolu(ctx, TEN, 1.2)
    # baş
    hy = -97 - 0.5 * agiz
    hx = bak
    ctx.arc(hx, hy, 13, 0, 2 * math.pi)
    _dolu(ctx, TEN, 1.6)
    # kulaklar
    for sx in (-1, 1):
        ctx.arc(hx + sx * 13, hy + 1, 2.6, 0, 2 * math.pi)
        _dolu(ctx, TEN, 1.1)
    ctx.arc(hx, hy, 13, 0, 2 * math.pi)
    _dolu(ctx, TEN, 1.6)
    # saç
    ctx.move_to(hx - 13.2, hy - 1)
    ctx.curve_to(hx - 14, hy - 17, hx + 12, hy - 20, hx + 13.4, hy - 3)
    ctx.curve_to(hx + 9, hy - 9, hx + 5, hy - 7, hx + 2, hy - 10)
    ctx.curve_to(hx - 2, hy - 6, hx - 7, hy - 8, hx - 9, hy - 6)
    ctx.curve_to(hx - 11, hy - 5, hx - 12.5, hy - 3, hx - 13.2, hy - 1)
    ctx.close_path()
    _dolu(ctx, (0.27, 0.22, 0.2), 1.3)
    # gözler (kırpma: goz 0 → çizgi)
    for sx in (-1, 1):
        ex, ey = hx + sx * 4.6 + bak * 0.15, hy - 1
        if goz > 0.2:
            ctx.save()
            ctx.translate(ex, ey)
            ctx.scale(1, goz)
            ctx.arc(0, 0, 1.5, 0, 2 * math.pi)
            ctx.restore()
            ctx.set_source_rgba(*KALEM, 0.95)
            ctx.fill()
        else:
            ctx.move_to(ex - 1.6, ey)
            ctx.line_to(ex + 1.6, ey)
            _cizgi(ctx, 1.0)
        # kaş
        ctx.move_to(ex - 2.4, ey - 3.4 - 0.5 * agiz)
        ctx.curve_to(ex - 1, ey - 5.2 - 0.5 * agiz, ex + 1, ey - 5.2 - 0.5 * agiz, ex + 2.4, ey - 3.6 - 0.5 * agiz)
        _cizgi(ctx, 1.0)
    # burun
    ctx.move_to(hx + 0.5, hy + 0.5)
    ctx.line_to(hx - 0.8, hy + 4)
    ctx.line_to(hx + 0.8, hy + 4.2)
    _cizgi(ctx, 0.8)
    # ağız
    my = hy + 7.5
    if agiz > 0.08:
        d = 1.0 + 3.2 * agiz
        ctx.move_to(hx - 3.6, my - 0.6)
        ctx.curve_to(hx - 1.2, my + 0.2, hx + 1.2, my + 0.2, hx + 3.6, my - 0.6)
        ctx.curve_to(hx + 3.2, my + d, hx - 3.2, my + d, hx - 3.6, my - 0.6)
        ctx.close_path()
        ctx.set_source_rgba(0.42, 0.14, 0.14, 0.92)
        ctx.fill()
    else:
        ctx.move_to(hx - 3.5, my - 0.5)
        ctx.curve_to(hx - 1.5, my + 2, hx + 1.5, my + 2, hx + 3.5, my - 0.5)
        _cizgi(ctx, 1.0)
    # koruyucu gözlük
    if gozluk:
        ctx.move_to(hx - 10, hy - 4)
        ctx.line_to(hx + 10, hy - 4)
        ctx.line_to(hx + 9, hy + 2.5)
        ctx.curve_to(hx + 4, hy + 4, hx + 1, hy + 2, hx, hy + 1)
        ctx.curve_to(hx - 1, hy + 2, hx - 4, hy + 4, hx - 9, hy + 2.5)
        ctx.close_path()
        ctx.set_source_rgba(0.75, 0.9, 1.0, 0.45)
        ctx.fill_preserve()
        _cizgi(ctx, 1.2)
        ctx.move_to(hx - 10, hy - 2)
        ctx.line_to(hx - 13, hy - 1)
        ctx.move_to(hx + 10, hy - 2)
        ctx.line_to(hx + 13, hy - 1)
        _cizgi(ctx, 1.0)
    ctx.restore()


def kol(ctx, cx, by, s, taraf, hedef, eldiven=True):
    """taraf: -1 sol omuz, +1 sağ omuz. hedef: sahne koordinatında el noktası (None: aşağı sarkık)."""
    sx, sy = cx + taraf * OMUZ_X * s, by + OMUZ_Y * s
    if hedef is None:
        hedef = (cx + taraf * 15 * s, by - 34 * s)  # el belde
    (ex, ey), (hx, hy) = ik(sx, sy, hedef[0], hedef[1], KOL1 * s, KOL2 * s)
    ctx.save()
    ctx.set_line_cap(1)
    ctx.set_line_join(1)
    for w, renk, a in ((9.0, KALEM, 0.85), (6.4, KAGIT, 1.0)):
        ctx.move_to(sx, sy)
        ctx.line_to(ex, ey)
        ctx.line_to(hx, hy)
        ctx.set_line_width(w * s)
        ctx.set_source_rgba(*renk, a)
        ctx.stroke()
    ctx.arc(hx, hy, 4.2 * s, 0, 2 * math.pi)
    ctx.set_source_rgb(*(ELDIVEN if eldiven else TEN))
    ctx.fill_preserve()
    ctx.set_source_rgba(*KALEM, 0.85)
    ctx.set_line_width(1.3 * s)
    ctx.stroke()
    ctx.restore()
    return hx, hy


def el_salla(t, cx, by, s):
    a = math.sin(t * 9) * 0.35
    return (cx + 30 * s + math.sin(a) * 6 * s, by - 106 * s + math.cos(a) * 3 * s)
