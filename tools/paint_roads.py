#!/usr/bin/env python3
"""Pinta caminos de tierra en un mapa del mundo que no los trae: solo encima de la arena, sin tapar edificios.

Uso: python3 tools/paint_roads.py mapa_original.png img/world-mogun.png   (el original es el que sale del generador de imágenes)
"""
import random
import sys
from PIL import Image, ImageDraw

# Trazados en píxeles del mapa (384x512). Los mismos que `roads` en js/world-mogun.js, donde el dibujo no tenía camino.
ROADS = [
    [(193, 345), (226, 372), (236, 425), (226, 470), (196, 482)],
    [(196, 482), (238, 487), (262, 466), (318, 446)],
    [(338, 446), (342, 394), (332, 350)],
    [(64, 356), (62, 385), (68, 420)],
    [(64, 336), (64, 296), (78, 252), (96, 212)],
    [(96, 212), (72, 172), (60, 126), (54, 70)],
    [(96, 72), (128, 58), (150, 62), (172, 72)],
    [(96, 212), (108, 262), (148, 297), (190, 282)],
    [(312, 166), (296, 138), (306, 112), (320, 70)],
]
FILL, SHADE, EDGE = (171, 113, 57), (150, 95, 48), (120, 72, 38)
WIDTH = 11


def smooth(pts, n=12):
    """Curva Catmull-Rom que pasa por todos los puntos."""
    p, out = [pts[0], *pts, pts[-1]], []
    for i in range(1, len(p) - 2):
        a, b, c, d = p[i - 1:i + 3]
        for k in range(n):
            t = k / n
            out.append(tuple(0.5 * (2 * b[j] + (c[j] - a[j]) * t + (2 * a[j] - 5 * b[j] + 4 * c[j] - d[j]) * t * t + (3 * b[j] - a[j] - 3 * c[j] + d[j]) * t ** 3) for j in (0, 1)))
    return [*out, pts[-1]]


def main(src, dst):
    img, rnd = Image.open(src).convert("RGB"), random.Random(7)
    mask = Image.new("L", img.size, 0)
    draw = ImageDraw.Draw(mask)
    for road in ROADS:
        for x, y in smooth(road):
            r = WIDTH / 2 + rnd.uniform(-0.8, 0.8)
            draw.ellipse((x - r, y - r, x + r, y + r), fill=255)
    px, m, out = img.load(), mask.load(), img.copy()
    o, (w, h) = out.load(), img.size

    def sand(x, y):  # arena clara u oscura, lisa: ni piedra, ni madera, ni sal
        r, g, b = px[x, y]
        return r > 120 and r - b > 70 and 25 < r - g < 90

    for y in range(1, h - 1):
        for x in range(1, w - 1):
            if not m[x, y] or not sum(sand(i, j) for i in (x - 1, x, x + 1) for j in (y - 1, y, y + 1)) >= 8:
                continue
            border = not (m[x - 1, y] and m[x + 1, y] and m[x, y - 1] and m[x, y + 1])
            o[x, y] = EDGE if border else SHADE if rnd.random() < 0.05 else FILL
    out.save(dst)


main(*sys.argv[1:3])
