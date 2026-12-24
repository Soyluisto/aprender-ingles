#!/usr/bin/env python3
"""Genera img/atlas.png y js/atlas.js a partir de los tiles de Dungeon Crawl Stone Soup.

Uso: python3 tools/build_atlas.py RUTA/source/rltiles   (necesita Pillow)
Para añadir un sprite: una línea más en TILES y volver a ejecutarlo.
"""
import json, sys
from pathlib import Path
from PIL import Image

SRC, ROOT, COLS, T = Path(sys.argv[1]), Path(__file__).resolve().parent.parent, 12, 32
TILES = {
    # enemigos
    "goblin": "mon/humanoids/goblin", "skelet": "mon/undead/skeletal_warrior", "orc_warrior": "mon/humanoids/orcs/orc_warrior",
    "necromancer": "mon/undead/ancient_lich", "boss_asmodeus": "mon/unique/asmodeus",
    # muñeco: razas, pelo, ropa
    **{f"base_{r}": f"player/base/{r}" for r in ("human_m", "human_f", "elf_m", "elf_f", "dwarf_m", "dwarf_f", "minotaur_m", "draconian_red_m")},
    "hair_brown": "player/hair/short_brown", "hair_long": "player/hair/fem_red", "hair_elf_m": "player/hair/elf_white", "hair_elf_f": "player/hair/elf_yellow",
    "hair_dwarf": "player/hair/short_red", "hair_dwarf_f": "player/hair/pigtails_brown", "beard": "player/beard/full_red",
    "pants": "player/legs/pants_black", "boots": "player/boots/middle_brown3", "cloak": "player/cloak/red",
    "doll_tunic": "player/body/shirt_blue", "doll_leather": "player/body/leather_armour", "doll_mail": "player/body/chainmail", "doll_dragon": "player/body/dragonarm_gold",
    "doll_rusty": "player/hand1/short_sword", "doll_hammer": "player/hand1/large_mace", "doll_axe": "player/hand1/war_axe",
    "doll_katana": "player/hand1/katana_slant", "doll_golden": "player/hand1/blessed_blade", "doll_shield": "player/hand2/kite_shield_knight_blue",
    # objetos
    "potion": "item/potion/ruby", "scroll": "item/scroll/scroll-blue", "aegis": "item/armour/shields/kite_shield3", "amulet": "item/amulet/golden",
    "rusty": "item/weapon/short_sword1", "hammer": "item/weapon/mace_large1", "axe": "item/weapon/war_axe2", "katana": "item/weapon/falchion2", "golden": "item/weapon/blessed_blade",
    "tunic": "item/armour/robe1", "leather": "item/armour/leather_armour1", "mail": "item/armour/chain_mail1", "dragon": "item/armour/gold_dragon_armour",
    # escenario
    **{f"wall{i}": f"dngn/wall/catacombs{i}" for i in range(4)}, "wall_torch": "dngn/wall/crypt3", "wall_skull": "dngn/wall/catacombs15",
    **{f"floor{i}": f"dngn/floor/cobble_blood{i + 1}" for i in range(4)}, "gate": "dngn/gateways/enter_crypt",
    **{f"fire{i}": f"effect/cloud_fire{i}" for i in range(2)}, "gold": "item/gold/25",
}

pos, cell, imgs = {}, 0, {}
for name, path in TILES.items():
    imgs[name] = Image.open(SRC / f"{path}.png").convert("RGBA")
# Los sprites altos (jefes) van al final, cada uno en dos filas.
short = [n for n in imgs if imgs[n].height <= T]
tall = [n for n in imgs if imgs[n].height > T]
rows = -(-len(short) // COLS)
atlas = Image.new("RGBA", (COLS * T, (rows + (2 if tall else 0)) * T))
def put(name, x, y, h):
    im = imgs[name]
    assert im.width <= T and im.height <= h, (name, im.size)
    atlas.paste(im, (x * T + (T - im.width) // 2, y * T + h - im.height))
    pos[name] = [x, y] if h == T else [x, y, 2]
for i, n in enumerate(short): put(n, i % COLS, i // COLS, T)
for i, n in enumerate(tall): put(n, i, rows, 2 * T)

(ROOT / "img").mkdir(exist_ok=True)
atlas.save(ROOT / "img/atlas.png", optimize=True)
body = ",\n  ".join(f"{k}: {json.dumps(v)}" for k, v in pos.items())
(ROOT / "js/atlas.js").write_text(
    "// Generado por tools/build_atlas.py: no editar a mano. [columna, fila, alto en casillas]\n"
    f"export const TILE = {T};\nexport const ATLAS_COLS = {COLS};\nexport const ATLAS_ROWS = {atlas.height // T};\nexport const ATLAS = {{\n  {body},\n}};\n")
print(len(pos), atlas.size)
