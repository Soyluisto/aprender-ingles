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
    "isles": {  # rutas por el agua: una fila de piedras
        "roads": [
            [(190, 480), (190, 380), (184, 326)],
            [(112, 392), (190, 384), (262, 392)],
            [(42, 352), (34, 308)],
            [(26, 218), (24, 196), (38, 174)],
            [(234, 192), (250, 166)],
            [(334, 346), (352, 322), (356, 298)],
            [(356, 170), (350, 144), (346, 134)],
            [(330, 96), (300, 112)],
            [(248, 112), (228, 96), (206, 84)],
        ],
        "stones": ((226, 232, 232), (160, 172, 178), (18, 44, 58)),
    },
}


MAPS['knee'] = {  # piedras con musgo sobre el agua quieta
    "roads": [
        [(236, 436), (200, 420), (166, 388)], [(96, 398), (76, 352), (60, 312)], [(262, 318), (262, 336), (318, 362)], [(316, 362), (272, 306), (274, 258), (290, 232)],
        [(58, 300), (66, 210)], [(66, 210), (124, 184), (130, 130), (128, 96)], [(66, 210), (132, 214), (168, 192)], [(290, 232), (246, 204), (212, 176)],
        [(290, 232), (334, 192)], [(334, 192), (306, 156), (308, 112), (340, 82)], [(340, 82), (286, 88), (230, 74)], [(198, 160), (230, 74)],
    ],
    "stones": ((150, 164, 120), (92, 108, 78), (18, 38, 30)), "water": (37, 68, 51),
}


MAPS['fjord'] = {  # trozos de hielo sobre el agua negra; las huellas en la nieve van en "fjord_snow"
    "roads": [[(48, 236), (26, 300), (28, 352), (38, 400)], [(170, 436), (112, 432), (60, 410)], [(190, 232), (236, 288), (290, 318), (340, 318)], [(176, 232), (118, 244), (60, 236)]],
    "stones": ((206, 230, 242), (120, 172, 204), (22, 44, 70)), "water": (4, 9, 17), "then": "fjord_snow",
}
MAPS["fjord_snow"] = {
    "roads": [[(340, 210), (364, 188), (364, 142), (340, 118)], [(306, 100), (262, 92), (228, 90)], [(182, 70), (150, 52), (124, 40)]],
    "stones": ((128, 146, 160), (128, 146, 160), (212, 234, 244)), "water": (190, 222, 237),
}


MAPS['gill'] = {  # huellas claras sobre la tierra violeta
    "roads": [
        [(262, 372), (282, 322), (316, 326)], [(72, 408), (50, 352), (40, 312)], [(78, 288), (104, 256), (117, 236)], [(40, 268), (52, 226)], [(117, 236), (150, 262), (166, 280)], [(117, 236), (72, 216)],
        [(117, 236), (158, 202), (184, 178)], [(50, 140), (30, 124), (46, 92)], [(214, 290), (262, 266), (300, 238)], [(322, 246), (318, 298), (322, 330)], [(282, 206), (262, 200), (216, 172)],
    ],
    "stones": ((196, 190, 150), (130, 118, 120), (38, 28, 56)), "water": (57, 45, 79),
}


MAPS['steppe'] = {  # hierba dorada: sendas de tierra clara
    "roads": [
        [(180, 474), (140, 452), (84, 462)], [(176, 474), (184, 414)], [(180, 480), (246, 452), (292, 412)], [(60, 420), (48, 340)], [(80, 396), (116, 372), (164, 354)],
        [(174, 340), (172, 290)], [(300, 380), (332, 326)], [(290, 392), (250, 366), (236, 330)], [(262, 256), (256, 176)], [(200, 252), (244, 262)], [(162, 246), (116, 234)],
        [(240, 128), (222, 96), (196, 84)], [(276, 146), (320, 150)], [(262, 128), (300, 92), (338, 62)], [(346, 64), (345, 110)],
    ],
    "stones": ((222, 190, 140), (164, 128, 80), (92, 70, 40)), "water": (166, 142, 60),
}


MAPS['fair'] = {  # barro violeta: huellas de barro claro
    "roads": [
        [(170, 440), (136, 420), (100, 400)], [(212, 440), (246, 428), (286, 400)], [(170, 348), (136, 362), (104, 380)], [(190, 330), (190, 300)], [(306, 362), (312, 320)], [(66, 356), (58, 326), (72, 296)],
        [(112, 262), (146, 264)], [(232, 260), (276, 256)], [(77, 214), (78, 176)], [(170, 226), (136, 196), (106, 166)], [(304, 226), (290, 200)], [(100, 104), (128, 76), (144, 66)], [(292, 74), (302, 62)], [(276, 56), (248, 62)],
    ],
    "stones": ((150, 122, 126), (96, 74, 88), (44, 32, 50)), "water": (99, 82, 112),
}


MAPS['omek'] = {  # hierba de selva: sendas de tierra ocre
    "roads": [
        [(166, 440), (132, 420), (100, 392)], [(212, 440), (246, 418), (270, 398)], [(164, 352), (118, 356)], [(214, 352), (250, 352)], [(80, 310), (82, 280)], [(318, 300), (334, 276)], [(284, 306), (264, 296), (260, 270)],
        [(136, 232), (160, 232)], [(214, 234), (222, 234)], [(300, 234), (312, 234)], [(80, 182), (76, 122)], [(328, 194), (312, 132)],
    ],
    "stones": ((196, 160, 96), (140, 108, 58), (60, 66, 34)), "water": (94, 144, 54),
}


MAPS['skar'] = {  # roca de mina: huellas de óxido
    "roads": [
        [(194, 412), (194, 372)], [(160, 456), (132, 462), (104, 440)], [(222, 456), (256, 466), (286, 446)], [(194, 326), (192, 290)], [(178, 346), (142, 342)],
        [(210, 350), (268, 352), (300, 350)], [(50, 376), (34, 340), (48, 300)], [(336, 396), (348, 348), (332, 304)], [(276, 256), (246, 256)], [(108, 256), (146, 258)], [(66, 216), (66, 182)],
        [(190, 226), (194, 196)], [(196, 146), (194, 112)], [(110, 72), (140, 86), (156, 84)], [(272, 72), (248, 88), (232, 86)], [(320, 196), (320, 176)],
    ],
    "stones": ((168, 92, 48), (112, 58, 34), (34, 36, 42)), "water": (57, 64, 72),
}


MAPS['umber'] = {  # canales verdes: piedras de muelle
    "roads": [
        [(152, 446), (106, 446)], [(134, 392), (100, 400)], [(140, 372), (120, 345), (112, 335), (90, 300)], [(100, 370), (112, 340)], [(98, 235), (134, 235)], [(246, 235), (282, 235)],
        [(300, 360), (300, 300)], [(76, 186), (76, 130)], [(292, 186), (292, 130)],
    ],
    "stones": ((160, 164, 170), (104, 108, 118), (26, 46, 49)), "water": (50, 89, 70),
}


MAPS['russet'] = {  # hojas de otoño: losas claras
    "roads": [
        [(168, 452), (136, 448), (104, 432)], [(216, 452), (248, 446), (280, 436)], [(80, 392), (66, 366), (70, 344)], [(305, 372), (306, 344)], [(172, 344), (134, 336), (102, 326)], [(214, 344), (252, 336), (284, 316)],
        [(166, 225), (104, 214)], [(218, 225), (262, 216)], [(90, 104), (130, 128), (152, 130)], [(312, 132), (312, 118)], [(73, 226), (73, 248)],
    ],
    "stones": ((236, 214, 168), (176, 140, 92), (110, 74, 36)), "water": (206, 159, 63),
}


MAPS['harrow'] = {  # cielo violeta: rocas sueltas que flotan
    "roads": [
        [(250, 456), (268, 462), (288, 458)], [(330, 384), (331, 372)], [(112, 180), (134, 179), (150, 179)], [(204, 204), (204, 254)], [(258, 178), (274, 170), (292, 160)], [(334, 134), (334, 108)],
        [(250, 72), (268, 90), (300, 80)], [(331, 246), (331, 258)],
    ],
    "stones": ((222, 186, 96), (138, 92, 58), (44, 32, 66)), "water": (79, 60, 108),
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


def stones(zone, src, dst):
    """Piedras sueltas sobre el agua cada pocos píxeles."""
    img, rnd = Image.open(src).convert("RGB"), random.Random(7)
    px, (top, side, dark), out = img.load(), MAPS[zone]["stones"], img.copy()
    o, (w, h) = out.load(), img.size
    wet = MAPS[zone].get("water")  # color del suelo que se cruza con piedras; si falta, cualquier azul verdoso
    like = (lambda c: max(abs(c[i] - wet[i]) for i in range(3)) < 22) if wet else (lambda c: c[2] > c[0] + 25 and c[1] > c[0] + 15)
    water = lambda x, y: 0 <= x < w and 0 <= y < h and like(px[x, y])
    for road in MAPS[zone]["roads"]:
        pts, gone = smooth(road, 40), 0
        for (x0, y0), (x, y) in zip(pts, pts[1:]):
            gone += ((x - x0) ** 2 + (y - y0) ** 2) ** 0.5
            if gone < 13: continue
            gone, cx, cy, rx = 0, round(x), round(y), rnd.choice((3, 4, 4))
            shape = {(i, j) for i in range(-rx, rx + 1) for j in range(-2, 3) if (i / (rx + 0.4)) ** 2 + (j / 2.4) ** 2 <= 1}
            if not all(water(cx + i, cy + j) for i in range(-rx - 1, rx + 2) for j in range(-3, 5)): continue
            for i, j in shape: o[cx + i, cy + j + 2] = dark
            for i, j in shape: o[cx + i, cy + j + 1] = side
            for i, j in shape: o[cx + i, cy + j] = top
    out.save(dst)
    if "then" in MAPS[zone]: stones(MAPS[zone]["then"], dst, dst)  # otro suelo, con otro color


def main(zone, src, dst):
    if "stones" in MAPS[zone]: return stones(zone, src, dst)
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
