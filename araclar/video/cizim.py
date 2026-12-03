# Uygulamadaki karakalem çizim verisini (SVG path d) cairo ile çizer; "çizilerek belirme" için kısmi çizim destekler.
import math
import re

import cairo

KALEM = (0x2B / 255, 0x2B / 255, 0x2B / 255)
KAGIT = (0xFB / 255, 0xF8 / 255, 0xF1 / 255)

_TOK = re.compile(r"[MLQTACZHVmlqtaczhv]|-?(?:\d+\.?\d*|\.\d+)(?:e-?\d+)?")


def _arc(ctx, x1, y1, rx, ry, phi, fa, fs, x2, y2):
    # SVG uç nokta yayı → merkez parametreleri (SVG 1.1 F.6.5); phi=0 varsayılır
    if rx == 0 or ry == 0:
        ctx.line_to(x2, y2)
        return
    rx, ry = abs(rx), abs(ry)
    dx, dy = (x1 - x2) / 2, (y1 - y2) / 2
    lam = dx * dx / (rx * rx) + dy * dy / (ry * ry)
    if lam > 1:
        s = math.sqrt(lam)
        rx, ry = rx * s, ry * s
    num = rx * rx * ry * ry - rx * rx * dy * dy - ry * ry * dx * dx
    den = rx * rx * dy * dy + ry * ry * dx * dx
    k = math.sqrt(max(0.0, num / den)) if den else 0
    if fa == fs:
        k = -k
    cxp, cyp = k * rx * dy / ry, -k * ry * dx / rx
    cx, cy = cxp + (x1 + x2) / 2, cyp + (y1 + y2) / 2

    def ang(ux, uy, vx, vy):
        a = math.atan2(ux * vy - uy * vx, ux * vx + uy * vy)
        return a

    t1 = ang(1, 0, (dx - cxp) / rx, (dy - cyp) / ry)
    dt = ang((dx - cxp) / rx, (dy - cyp) / ry, (-dx - cxp) / rx, (-dy - cyp) / ry)
    if not fs and dt > 0:
        dt -= 2 * math.pi
    elif fs and dt < 0:
        dt += 2 * math.pi
    ctx.save()
    ctx.translate(cx, cy)
    ctx.scale(rx, ry)
    if dt > 0:
        ctx.arc(0, 0, 1, t1, t1 + dt)
    else:
        ctx.arc_negative(0, 0, 1, t1, t1 + dt)
    ctx.restore()


def yol(ctx, d):
    """SVG path d → cairo yolu (M L H V Q T C A Z, büyük/küçük)."""
    t = _TOK.findall(d)
    i = 0
    cx = cy = sx = sy = 0.0
    qx = qy = None  # son kuadratik kontrol (T için)
    cmd = None

    def num():
        nonlocal i
        v = float(t[i])
        i += 1
        return v

    while i < len(t):
        if t[i].isalpha():
            cmd = t[i]
            i += 1
        rel = cmd.islower()
        c = cmd.upper()
        ox, oy = (cx, cy) if rel else (0.0, 0.0)
        if c == "M":
            cx, cy = num() + ox, num() + oy
            sx, sy = cx, cy
            ctx.move_to(cx, cy)
            cmd = "l" if rel else "L"
            qx = None
        elif c == "L":
            cx, cy = num() + ox, num() + oy
            ctx.line_to(cx, cy)
            qx = None
        elif c == "H":
            cx = num() + (cx if rel else 0)
            ctx.line_to(cx, cy)
            qx = None
        elif c == "V":
            cy = num() + (cy if rel else 0)
            ctx.line_to(cx, cy)
            qx = None
        elif c in "QT":
            if c == "Q":
                x1, y1 = num() + ox, num() + oy
            else:
                x1, y1 = (2 * cx - qx, 2 * cy - qy) if qx is not None else (cx, cy)
            x, y = num() + ox, num() + oy
            ctx.curve_to(cx + 2 / 3 * (x1 - cx), cy + 2 / 3 * (y1 - cy), x + 2 / 3 * (x1 - x), y + 2 / 3 * (y1 - y), x, y)
            qx, qy = x1, y1
            cx, cy = x, y
        elif c == "C":
            a, b, e, f, x, y = num() + ox, num() + oy, num() + ox, num() + oy, num() + ox, num() + oy
            ctx.curve_to(a, b, e, f, x, y)
            cx, cy = x, y
            qx = None
        elif c == "A":
            rx, ry, phi, fa, fs = num(), num(), num(), num(), num()
            x, y = num() + ox, num() + oy
            _arc(ctx, cx, cy, rx, ry, phi, int(fa), int(fs), x, y)
            cx, cy = x, y
            qx = None
        elif c == "Z":
            ctx.close_path()
            cx, cy = sx, sy
            qx = None


class Cizgi:
    """Bir çizgiyi önceden düzleştirir: kısmi (oran) çizim için."""

    def __init__(self, veri):
        self.d = veri["d"]
        self.w = veri.get("w", 1.4)
        self.dolgu = bool(veri.get("dolgu"))
        self.kesik = bool(veri.get("kesik"))
        s = cairo.ImageSurface(cairo.FORMAT_A8, 4, 4)
        c = cairo.Context(s)
        c.scale(6, 6)  # düzleştirme toleransı aygıt biriminde → ince düzleştirme
        yol(c, self.d)
        self.parcalar = []  # [(noktalar, kapali)]
        cur = None
        for tip, p in c.copy_path_flat():
            if tip == cairo.PATH_MOVE_TO:
                cur = [p]
                self.parcalar.append([cur, False])
            elif tip == cairo.PATH_LINE_TO:
                cur.append(p)
            elif tip == cairo.PATH_CLOSE_PATH and cur:
                cur.append(cur[0])
                self.parcalar[-1][1] = True
        self.uzunluk = sum(
            math.dist(a, b) for pts, _ in self.parcalar for a, b in zip(pts, pts[1:])
        )

    def _kismi(self, ctx, oran):
        kalan = self.uzunluk * oran
        for pts, _ in self.parcalar:
            if kalan <= 0:
                break
            ctx.move_to(*pts[0])
            for a, b in zip(pts, pts[1:]):
                L = math.dist(a, b)
                if L >= kalan:
                    f = kalan / L if L else 0
                    ctx.line_to(a[0] + (b[0] - a[0]) * f, a[1] + (b[1] - a[1]) * f)
                    kalan = 0
                    break
                ctx.line_to(*b)
                kalan -= L

    def ciz(self, ctx, oran=1.0, renk=KALEM, alfa=1.0, dolgu_renk=KAGIT):
        if oran <= 0:
            return
        if self.dolgu:
            yol(ctx, self.d)
            ctx.set_source_rgba(*dolgu_renk, alfa * min(1, max(0, (oran - 0.6) / 0.4)))
            ctx.fill()
        ctx.set_line_cap(cairo.LINE_CAP_ROUND)
        ctx.set_line_join(cairo.LINE_JOIN_ROUND)
        ctx.set_dash([3, 3] if self.kesik else [])
        # silik ikinci çizgi (kalem titremesi), uygulamadaki gibi
        for dx, dy, w, a in ((0.9, 0.7, self.w * 0.7, 0.3), (0, 0, self.w, 0.88)):
            ctx.save()
            ctx.translate(dx, dy)
            if oran >= 1:
                yol(ctx, self.d)
            else:
                self._kismi(ctx, oran)
            ctx.set_line_width(w)
            ctx.set_source_rgba(*renk, a * alfa)
            ctx.stroke()
            ctx.restore()
        ctx.set_dash([])


def sahne(veri):
    return [Cizgi(c) for c in veri["cizgiler"]]


def belirme_oranlari(cizgiler, ilerleme):
    """Toplam uzunluğa göre sırayla çizilme: her çizgi için 0..1 oran."""
    toplam = sum(max(c.uzunluk, 1) for c in cizgiler)
    hedef = toplam * ilerleme
    out = []
    for c in cizgiler:
        L = max(c.uzunluk, 1)
        out.append(max(0.0, min(1.0, hedef / L)))
        hedef -= L
    return out
