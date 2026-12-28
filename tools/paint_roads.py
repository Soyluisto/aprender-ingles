#!/usr/bin/env python3
"""Pinta caminos de tierra en un mapa del mundo que no los trae: solo encima del suelo, sin tapar edificios.

Uso: python3 tools/paint_roads.py zona mapa_original.png img/world-zona.png   (el original es el que sale del generador de imágenes)
"""
import random
import sys
from PIL import Image, ImageDraw

# Trazados en píxeles del mapa (384x512). Los mismos que `roads` en js/world-<zona>.js, donde el dibujo no tenía camino. colors = relleno, sombra y borde.
MAPS = {
    "mogun": {
        "roads": [
            [(193, 345), (226, 372), (236, 425), (226, 470), (196, 482)],
            [(196, 482), (238, 487), (262, 466), (318, 446)],
            [(338, 446), (342, 394), (332, 350)],
            [(64, 356), (62, 385), (68, 420)],
            [(64, 336), (64, 296), (78, 252), (96, 212)],
            [(96, 212), (72, 172), (60, 126), (54, 70)],
            [(96, 72), (128, 58), (150, 62), (172, 72)],
            [(96, 212), (108, 262), (148, 297), (190, 282)],
            [(312, 166), (296, 138), (306, 112), (320, 70)],
        ],
        "colors": ((171, 113, 57), (150, 95, 48), (120, 72, 38)), "width": 11,
    },
    "tenth": {
        "roads": [
            [(46, 290), (18, 290), (12, 236), (14, 160), (29, 106)],
            [(46, 102), (64, 103)],
            [(82, 104), (90, 150), (100, 200), (138, 206)],
            [(98, 78), (130, 72), (185, 62), (194, 62)],
            [(240, 156), (240, 100)],
            [(244, 174), (262, 192), (292, 206), (312, 206)],
            [(332, 206), (336, 226)],
            [(284, 254), (308, 262)],
        ],
        "colors": ((226, 190, 126), (214, 174, 108), (140, 84, 60)), "width": 12, "join": True,  # se une a los caminos del dibujo sin pintar su borde encima
    },
}


def smooth(pts, n=12):
    """Curva Catmull-Rom que pasa por todos los puntos."""
    p, out = [pts[0], *pts, pts[-1]], []
    for i in range(1, len(p) - 2):
        a, b, c, d = p[i - 1:i + 3]
        for k in range(n):
            t = k / n
            out.append(tuple(0.5 * (2 * b[j] + (c[j] - a[j]) * t + (2 * a[j] - 5 * b[j] + 4 * c[j] - d[j]) * t * t + (3 * b[j] - a[j] - 3 * c[j] + d[j]) * t ** 3) for j in (0, 1)))
    return [*out, pts[-1]]


def main(zone, src, dst):
    roads, (fill, shade, edge), width = (MAPS[zone][k] for k in ("roads", "colors", "width"))
    img, rnd = Image.open(src).convert("RGB"), random.Random(7)
    mask = Image.new("L", img.size, 0)
    draw = ImageDraw.Draw(mask)
    for road in roads:
        for x, y in smooth(road):
            r = width / 2 + rnd.uniform(-0.8, 0.8)
            draw.ellipse((x - r, y - r, x + r, y + r), fill=255)
    px, m, out = img.load(), mask.load(), img.copy()
    o, (w, h) = out.load(), img.size

    def sand(x, y):  # suelo claro u oscuro, liso: ni piedra, ni madera, ni sal
        r, g, b = px[x, y]
        return r > 120 and r - b > 70 and 25 < r - g < 90

    for y in range(1, h - 1):
        for x in range(1, w - 1):
            if not m[x, y] or not sum(sand(i, j) for i in (x - 1, x, x + 1) for j in (y - 1, y, y + 1)) >= 8:
                continue
            if MAPS[zone].get("join") and sum(abs(a - b) for a, b in zip(px[x, y], fill)) < 40:
                continue
            border = not (m[x - 1, y] and m[x + 1, y] and m[x, y - 1] and m[x, y + 1])
            o[x, y] = edge if border else shade if rnd.random() < 0.05 else fill
    out.save(dst)


main(*sys.argv[1:4])
