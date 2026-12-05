"""Generate stylised aerial renders of sports venues (not real places).

Usage: python -I render_courts.py <out_dir>
Writes JPEGs plus pins.json (court centres as % of the image, for tappable labels).
"""
import json
import sys

import numpy as np
from PIL import Image, ImageDraw
from scipy.ndimage import gaussian_filter, rotate as nd_rotate

SS = 2  # supersampling
OUT = sys.argv[1]


def c(rgb):
    return np.array(rgb, np.float32) / 255.0


class Scene:
    def __init__(self, wm, hm, W, H, seed):
        self.Wo, self.Ho = W, H
        self.W, self.H = W * SS, H * SS
        self.ppm = self.W / wm
        self.rng = np.random.default_rng(seed)
        self.img = np.zeros((self.H, self.W, 3), np.float32)
        self.keepout = np.zeros((self.H, self.W), np.float32)

    def m(self, v):
        return v * self.ppm

    def noise(self, scale_m):
        n = gaussian_filter(self.rng.standard_normal((self.H, self.W)).astype(np.float32), max(self.m(scale_m), 0.6))
        return n / (n.std() + 1e-6)

    def mask(self, fn):
        im = Image.new("L", (self.W, self.H), 0)
        fn(ImageDraw.Draw(im), self.m)
        return np.asarray(im, np.float32) / 255.0

    def paint(self, mask, col, alpha=1.0):
        a = (mask * alpha)[..., None]
        self.img = self.img * (1 - a) + (col if np.ndim(col) == 3 else c(col)[None, None, :]) * a

    def shadow(self, mask, dx, dy, blur, strength):
        sh = np.roll(np.roll(mask, int(self.m(dy)), 0), int(self.m(dx)), 1)
        sh = gaussian_filter(sh, self.m(blur))
        self.img *= (1 - strength * sh)[..., None]

    def textured(self, base, stripe_w=None, axis=0, amp=0.05, grain=0.03, mottle=0.05, offset=0.0):
        n = 1 + grain * self.noise(0.03) + 0.02 * self.noise(0.4) + mottle * self.noise(5)
        if stripe_w:
            idx = np.arange(self.W if axis == 0 else self.H) / self.ppm
            band = np.where(((idx - offset) // stripe_w) % 2 == 0, 1 + amp, 1 - amp).astype(np.float32)
            band = gaussian_filter(band, self.m(0.08))
            n = n * (band[None, :] if axis == 0 else band[:, None])
        return c(base)[None, None, :] * n[..., None]

    def lines(self, fn, width_m, alpha=0.9, col=(244, 246, 240)):
        mk = self.mask(lambda d, m: fn(d, m, max(1, int(m(width_m)))))
        mk = gaussian_filter(mk, 0.6)
        self.paint(mk, col, alpha)

    # ---------- elements ----------
    def trees(self, count, region, rmin=1.6, rmax=3.6, col=(30, 62, 40)):
        x0, y0, x1, y1 = region
        circles = []
        tries = 0
        while len(circles) < count and tries < count * 40:
            tries += 1
            x, y = self.rng.uniform(x0, x1), self.rng.uniform(y0, y1)
            r = self.rng.uniform(rmin, rmax)
            px, py = int(self.m(x)), int(self.m(y))
            if 0 <= px < self.W and 0 <= py < self.H and self.keepout[py, px] > 0:
                continue
            circles.append((x, y, r))

        def draw(d, m):
            for x, y, r in circles:
                for _ in range(5):  # lumpy canopy
                    ox, oy = self.rng.normal(0, r * 0.28, 2)
                    rr = r * self.rng.uniform(0.55, 0.8)
                    d.ellipse([m(x + ox - rr), m(y + oy - rr), m(x + ox + rr), m(y + oy + rr)], fill=255)

        mk = gaussian_filter(self.mask(draw), self.m(0.12))
        self.shadow(mk, 1.4, 1.8, 0.7, 0.55)
        tex = self.textured(col, grain=0.12, mottle=0.18)
        hl = np.clip(mk - np.roll(np.roll(mk, int(self.m(0.5)), 0), int(self.m(0.5)), 1), 0, 1)
        self.paint(mk, tex)
        self.paint(hl, (92, 132, 78), 0.35)

    def keep(self, x0, y0, x1, y1, pad=1.5):
        mk = self.mask(lambda d, m: d.rectangle([m(x0 - pad), m(y0 - pad), m(x1 + pad), m(y1 + pad)], fill=255))
        self.keepout = np.maximum(self.keepout, mk)

    def padel(self, x, y, turf=(36, 96, 84), vertical=False):
        L, Wd = 20.0, 10.0
        w, h = (Wd, L) if vertical else (L, Wd)
        self.keep(x, y, x + w, y + h)
        court = self.mask(lambda d, m: d.rectangle([m(x), m(y), m(x + w), m(y + h)], fill=255))
        self.shadow(court, 0.5, 0.7, 0.4, 0.45)
        self.paint(court, self.textured(turf, grain=0.06, mottle=0.03))

        def mk_lines(d, m, lw):
            if vertical:
                for sy in (y + 3.05, y + 16.95):
                    d.line([m(x), m(sy), m(x + w), m(sy)], fill=255, width=lw)
                d.line([m(x + 5), m(y + 3.05), m(x + 5), m(y + 16.95)], fill=255, width=lw)
            else:
                for sx in (x + 3.05, x + 16.95):
                    d.line([m(sx), m(y), m(sx), m(y + h)], fill=255, width=lw)
                d.line([m(x + 3.05), m(y + 5), m(x + 16.95), m(y + 5)], fill=255, width=lw)

        self.lines(mk_lines, 0.07)
        # net
        net = self.mask(lambda d, m: d.line(
            [m(x), m(y + 10), m(x + w), m(y + 10)] if vertical else [m(x + 10), m(y), m(x + 10), m(y + h)],
            fill=255, width=max(1, int(m(0.09)))))
        self.shadow(net, 0.35, 0.45, 0.12, 0.5)
        self.paint(net, (18, 26, 22), 0.85)
        # glass + mesh walls with posts
        wall = self.mask(lambda d, m: d.rectangle([m(x), m(y), m(x + w), m(y + h)], outline=255, width=max(2, int(m(0.22)))))
        self.paint(wall, (214, 232, 226), 0.55)
        posts = self.mask(lambda d, m: [d.rectangle([m(px - 0.12), m(py - 0.12), m(px + 0.12), m(py + 0.12)], fill=255)
                                        for px in np.arange(x, x + w + 0.01, 2.5) for py in (y, y + h)] +
                                       [d.rectangle([m(px - 0.12), m(py - 0.12), m(px + 0.12), m(py + 0.12)], fill=255)
                                        for py in np.arange(y, y + h + 0.01, 2.5) for px in (x, x + w)])
        self.shadow(posts, 0.6, 0.8, 0.15, 0.4)
        self.paint(posts, (24, 30, 28), 0.9)
        return (x + w / 2, y + h / 2)

    def pitch(self, x, y, L, Wd, grass=(60, 116, 66), stripe=3.0, kind="soccer", surround=1.5, vertical=False):
        w, h = (Wd, L) if vertical else (L, Wd)
        self.keep(x - surround, y - surround, x + w + surround, y + h + surround)
        apron = self.mask(lambda d, m: d.rectangle([m(x - surround), m(y - surround), m(x + w + surround), m(y + h + surround)], fill=255))
        self.shadow(apron, 0.4, 0.6, 0.5, 0.35)
        if kind == "futsal":
            self.paint(apron, self.textured((40, 66, 52), grain=0.02, mottle=0.03))
            field = self.textured(grass, grain=0.015, mottle=0.04)
            gloss = gaussian_filter(self.noise(8), 2) * 0.0
            self.paint(self.mask(lambda d, m: d.rectangle([m(x), m(y), m(x + w), m(y + h)], fill=255)), field + gloss[..., None])
        else:
            self.paint(apron, self.textured(tuple(int(v * 0.86) for v in grass), stripe_w=stripe,
                                            axis=1 if vertical else 0, amp=0.05, offset=x))
            self.paint(self.mask(lambda d, m: d.rectangle([m(x), m(y), m(x + w), m(y + h)], fill=255)),
                       self.textured(grass, stripe_w=stripe, axis=1 if vertical else 0, amp=0.07, offset=x))

        cr = 3.0 if kind == "futsal" else 5.5
        box_d, box_w = (6.0, 10.0) if kind == "futsal" else (6.5, 14.0)
        lw = 0.08 if kind == "futsal" else 0.12

        def mk(d, m, lw_px):
            d.rectangle([m(x), m(y), m(x + w), m(y + h)], outline=255, width=lw_px)
            cx, cy = x + w / 2, y + h / 2
            if vertical:
                d.line([m(x), m(cy), m(x + w), m(cy)], fill=255, width=lw_px)
                for gy, s in ((y, 1), (y + h, -1)):
                    yb = gy + s * box_d
                    if kind == "futsal":
                        d.rounded_rectangle([m(cx - box_w / 2), m(min(gy, yb)), m(cx + box_w / 2), m(max(gy, yb))], radius=m(4), outline=255, width=lw_px)
                    else:
                        d.rectangle([m(cx - box_w / 2), m(min(gy, yb)), m(cx + box_w / 2), m(max(gy, yb))], outline=255, width=lw_px)
            else:
                d.line([m(cx), m(y), m(cx), m(y + h)], fill=255, width=lw_px)
                for gx, s in ((x, 1), (x + w, -1)):
                    xb = gx + s * box_d
                    if kind == "futsal":
                        d.rounded_rectangle([m(min(gx, xb)), m(cy - box_w / 2), m(max(gx, xb)), m(cy + box_w / 2)], radius=m(4), outline=255, width=lw_px)
                    else:
                        d.rectangle([m(min(gx, xb)), m(cy - box_w / 2), m(max(gx, xb)), m(cy + box_w / 2)], outline=255, width=lw_px)
            d.ellipse([m(cx - cr), m(cy - cr), m(cx + cr), m(cy + cr)], outline=255, width=lw_px)
            d.ellipse([m(cx - 0.25), m(cy - 0.25), m(cx + 0.25), m(cy + 0.25)], fill=255)

        self.lines(mk, lw)
        # goals
        gw, gd = (3.0, 1.0) if kind == "futsal" else (5.0, 1.6)
        cx, cy = x + w / 2, y + h / 2

        def goals(d, m):
            lwp = max(2, int(m(0.14)))
            if vertical:
                d.rectangle([m(cx - gw / 2), m(y - gd), m(cx + gw / 2), m(y)], outline=255, width=lwp)
                d.rectangle([m(cx - gw / 2), m(y + h), m(cx + gw / 2), m(y + h + gd)], outline=255, width=lwp)
            else:
                d.rectangle([m(x - gd), m(cy - gw / 2), m(x), m(cy + gw / 2)], outline=255, width=lwp)
                d.rectangle([m(x + w), m(cy - gw / 2), m(x + w + gd), m(cy + gw / 2)], outline=255, width=lwp)

        g = self.mask(goals)
        self.shadow(g, 0.5, 0.7, 0.2, 0.5)
        self.paint(g, (250, 250, 246), 0.95)
        return (cx, cy)

    def ball(self, x, y, r=0.22):
        b = self.mask(lambda d, m: d.ellipse([m(x - r), m(y - r), m(x + r), m(y + r)], fill=255))
        self.shadow(b, 0.5, 0.65, 0.12, 0.6)
        self.paint(gaussian_filter(b, 1), (250, 250, 246))

    def path(self, x0, y0, x1, y1, col=(164, 168, 156)):
        mk = self.mask(lambda d, m: d.rectangle([m(x0), m(y0), m(x1), m(y1)], fill=255))
        self.paint(mk, self.textured(col, grain=0.05, mottle=0.04))

    def lights(self, points, ambient=0.42, strength=0.9, spread=9.0, warm=(1.0, 0.97, 0.88), heads=True):
        yy, xx = np.mgrid[0:self.H, 0:self.W].astype(np.float32)
        lm = np.full((self.H, self.W), ambient, np.float32)
        for px, py in points:
            d2 = (xx - self.m(px)) ** 2 + (yy - self.m(py)) ** 2
            lm += strength * np.exp(-d2 / (2 * self.m(spread) ** 2))
        self.img *= np.clip(lm, 0, 1.25)[..., None] * np.array(warm, np.float32)[None, None, :]
        for px, py in (points if heads else []):  # lamp heads with bloom
            d2 = (xx - self.m(px)) ** 2 + (yy - self.m(py)) ** 2
            self.img += (0.9 * np.exp(-d2 / (2 * self.m(0.35) ** 2)) + 0.18 * np.exp(-d2 / (2 * self.m(2.2) ** 2)))[..., None] * np.array([1, 0.97, 0.86], np.float32)

    def finish(self, name, vignette=0.38, rot=0.0, lift=(14, 26, 20)):
        img = self.img
        if rot:
            img = np.stack([nd_rotate(img[..., i], rot, reshape=False, order=1, mode="mirror") for i in range(3)], -1)
        h, w = img.shape[:2]
        yy, xx = np.mgrid[0:h, 0:w].astype(np.float32)
        r2 = ((xx / w - 0.5) ** 2 + (yy / h - 0.5) ** 2) / 0.5
        img = img * (1 - vignette * r2)[..., None]
        img = np.clip(img, 0, 1)
        img = img * img * (3 - 2 * img) * 0.35 + img * 0.65  # gentle S-curve
        img = img + c(lift)[None, None, :] * (1 - img) * 0.6  # lift shadows toward deep green
        out = Image.fromarray((np.clip(img, 0, 1) * 255).astype(np.uint8)).resize((self.Wo, self.Ho), Image.LANCZOS)
        out.save(f"{OUT}/{name}", quality=86, optimize=True, progressive=True)
        print("wrote", name)

    def pct(self, pt, rot=0.0):
        x, y = self.m(pt[0]) / self.W, self.m(pt[1]) / self.H
        if rot:
            a = np.deg2rad(rot)
            dx, dy = (x - 0.5) * self.W, (y - 0.5) * self.H
            x = 0.5 + (dx * np.cos(a) + dy * np.sin(a)) / self.W
            y = 0.5 + (-dx * np.sin(a) + dy * np.cos(a)) / self.H
        return [round(float(x) * 100, 1), round(float(y) * 100, 1)]


pins = {}
W, H = 1200, 900

# v1 Kemang Sport Hub: indoor hall, 2 padel + 2 futsal
s = Scene(64, 48, W, H, 11)
s.paint(np.ones((s.H, s.W), np.float32), s.textured((34, 44, 40), grain=0.03, mottle=0.06))
p1 = s.padel(8, 5)
p2 = s.padel(36, 5)
f1 = s.pitch(4, 24, 26, 16, grass=(58, 104, 76), kind="futsal", surround=1.2)
f2 = s.pitch(34, 24, 26, 16, grass=(58, 104, 76), kind="futsal", surround=1.2)
s.ball(46.5, 31.2)
s.lights([(18, 10), (46, 10), (17, 32), (47, 32)], ambient=0.62, strength=0.5, spread=12)
s.finish("venue-kemang.jpg")
pins["v1"] = {"c1": s.pct(p1), "c2": s.pct(p2), "c3": s.pct(f1), "c4": s.pct(f2)}

# v2 BSD Arena: outdoor park, mini soccer + padel under canopy, trees
s = Scene(64, 48, W, H, 22)
s.paint(np.ones((s.H, s.W), np.float32), s.textured((52, 92, 56), grain=0.08, mottle=0.12))
s.path(0, 41.5, 64, 44.5)
ms = s.pitch(5, 11, 36, 22, grass=(66, 124, 70), stripe=3.0)
pd = s.padel(49, 9, vertical=True)
s.keep(0, 41.5, 64, 44.5, pad=0.5)
s.trees(26, (0, 0, 64, 48))
s.finish("venue-bsd.jpg")
pins["v2"] = {"c5": s.pct(pd), "c6": s.pct(ms)}

# v3 Pancoran: night, mini soccer + futsal under floodlights
s = Scene(64, 48, W, H, 33)
s.paint(np.ones((s.H, s.W), np.float32), s.textured((40, 62, 48), grain=0.06, mottle=0.1))
ms = s.pitch(4, 8, 36, 22, grass=(64, 122, 70), stripe=3.0)
fs = s.pitch(47, 6, 26, 14, grass=(58, 104, 76), kind="futsal", vertical=True, surround=1.0)
s.path(0, 37, 64, 40)
s.keep(0, 37, 64, 40, pad=0.5)
s.trees(14, (0, 40, 64, 48), col=(26, 52, 36))
s.ball(23.6, 18.4)
s.lights([(2.2, 6.2), (41.8, 6.2), (2.2, 31.8), (41.8, 31.8), (45.5, 4.5), (62.5, 34.5)], ambient=0.3, strength=0.75, spread=10)
s.finish("venue-pancoran.jpg", vignette=0.5)
pins["v3"] = {"c7": s.pct(ms), "c8": s.pct(fs)}

# v4 Tarantula: one mini soccer pitch, rotated, surrounded by trees
s = Scene(64, 48, W, H, 44)
s.paint(np.ones((s.H, s.W), np.float32), s.textured((48, 86, 52), grain=0.08, mottle=0.14))
ms = s.pitch(13, 12, 38, 24, grass=(70, 128, 72), stripe=3.2)
s.ball(31.5, 24.6)
s.trees(34, (0, 0, 64, 48), col=(28, 58, 38))
s.finish("venue-tarantula.jpg", rot=-12)
pins["v4"] = {"c9": s.pct(ms, rot=-12)}

# Promo 1: futsal night league, close crop on centre circle
s = Scene(30, 22.5, W, H, 55)
s.paint(np.ones((s.H, s.W), np.float32), s.textured((30, 40, 36)))
s.pitch(-6, 2.5, 36, 17.5, grass=(56, 102, 74), kind="futsal", surround=1.0)
s.ball(13.2, 10.6, r=0.3)
s.lights([(6, 5), (20, 17)], ambient=0.38, strength=0.75, spread=7, heads=False)
s.finish("promo-night-futsal.jpg", vignette=0.55)

# Promo 2: morning pitch, corner with long shadows
s = Scene(30, 22.5, W, H, 66)
s.paint(np.ones((s.H, s.W), np.float32), s.textured((54, 96, 56), grain=0.08, mottle=0.1))
s.pitch(6, 5, 40, 26, grass=(78, 136, 76), stripe=2.6)
s.trees(9, (0, 0, 30, 4.2), col=(34, 66, 42))
s.trees(6, (0, 0, 5, 22.5), col=(34, 66, 42))
s.lights([(26, 4)], ambient=0.9, strength=0.25, spread=16, warm=(1.04, 1.0, 0.9), heads=False)
s.finish("promo-morning.jpg", vignette=0.3, lift=(20, 30, 18))

# Welcome hero (portrait): centre circle and ball, dramatic light
s = Scene(24, 30, 1080, 1350, 77)
s.paint(np.ones((s.H, s.W), np.float32), s.textured((60, 116, 66)))
s.pitch(-14, -5, 52, 40, grass=(62, 120, 68), stripe=3.0, vertical=True, surround=0)
s.ball(13.4, 16.6, r=0.3)
s.lights([(18, 8)], ambient=0.55, strength=0.6, spread=11, heads=False)
s.finish("welcome-hero.jpg", vignette=0.45)

json.dump(pins, open(f"{OUT}/pins.json", "w"), indent=1)
print(json.dumps(pins))
