#!/usr/bin/env python3
"""Genera img/atlas.png, js/atlas.js y los iconos de la app a partir de los tiles de Dungeon Crawl Stone Soup.

Uso: python3 tools/build_atlas.py RUTA/source/rltiles   (necesita Pillow)
Para añadir un sprite: una línea más en TILES y volver a ejecutarlo.
"""
import json, sys
from pathlib import Path
from PIL import Image, ImageDraw

SRC, ROOT, COLS, T = Path(sys.argv[1]), Path(__file__).resolve().parent.parent, 12, 32
TILES = {
    # enemigos
    "goblin": "mon/humanoids/goblin", "skelet": "mon/undead/skeletal_warrior", "orc_warrior": "mon/humanoids/orcs/orc_warrior",
    "necromancer": "mon/undead/ancient_lich", "boss_asmodeus": "mon/unique/asmodeus",
    **{Path(f).name: f"mon/{f}" for f in (
        "undead/ghoul", "undead/vampire", "undead/wraith", "undead/mummy", "undead/pharaoh_ant", "undead/death_scarab", "undead/guardian_mummy",
        "undead/royal_mummy", "undead/shadow", "undead/phantom", "undead/flayed_ghost", "undead/silent_spectre", "undead/shadow_wraith", "undead/drowned_soul",
        "nonliving/ushabti", "nonliving/fire_elemental", "nonliving/iron_golem", "nonliving/molten_gargoyle", "nonliving/crystal_tome", "nonliving/earthen_tome",
        "nonliving/frostbound_tome", "nonliving/crystal_guardian", "demons/iron_imp", "demons/efreet", "demons/reaper", "demons/ice_devil",
        "demihumanoids/guardian_serpent", "demihumanoids/harpy", "demihumanoids/salamander", "demihumanoids/tengu_conjurer")},
    # jefes
    "boss_dragon": "mon/undead/bone_dragon", "boss_khufu": "mon/unique/khufu", "boss_hours": "mon/demons/tzitzimitl", "boss_faceless": "mon/unique/ereshkigal",
    "boss_voice": "mon/unique/gloorx_vloq", "boss_sphinx": "mon/demihumanoids/sphinx", "boss_might": "mon/unique/lom_lobon", "boss_forge": "mon/unique/cerebov",
    "boss_iron": "mon/unique/dispater", "boss_archivist": "mon/unique/nikola", "boss_idiom": "mon/unique/mnoleg",
    # personajes de las historias
    "npc_guide": "mon/unique/sonja", "npc_clerk": "mon/unique/josephine", "npc_noble": "mon/unique/frederick", "npc_witch": "mon/unique/enchantress",
    "npc_monk": "mon/unique/boris", "npc_scholar": "mon/unique/kirke", "npc_thief": "mon/unique/maurice", "npc_cat": "player/felids/cat4",
    # muñeco: razas, pelo, ropa
    **{f"base_{r}": f"player/base/{r}" for r in ("human_m", "human_f", "elf_m", "elf_f", "dwarf_m", "dwarf_f", "minotaur_m", "draconian_red_m")},
    "hair_brown": "player/hair/short_brown", "hair_long": "player/hair/fem_red", "hair_elf_m": "player/hair/elf_white", "hair_elf_f": "player/hair/elf_yellow",
    "hair_dwarf": "player/hair/short_red", "hair_dwarf_f": "player/hair/pigtails_brown", "beard": "player/beard/full_red",
    "pants": "player/legs/pants_black", "boots": "player/boots/middle_brown3", "cloak": "player/cloak/red",
    "doll_tunic": "player/body/shirt_blue", "doll_leather": "player/body/leather_armour", "doll_mail": "player/body/chainmail", "doll_dragon": "player/body/dragonarm_gold",
    "doll_rusty": "player/hand1/short_sword", "doll_hammer": "player/hand1/large_mace", "doll_axe": "player/hand1/war_axe",
    "doll_rapier": "player/hand1/rapier", "doll_staff": "player/hand1/staff_mage", "doll_trident": "player/hand1/trident_elec", "doll_scythe": "player/hand1/scythe2",
    "doll_robe": "player/body/robe_black_gold", "doll_plate": "player/body/plate", "doll_crystal": "player/body/crystal_plate", "doll_shadowplate": "player/body/dragonarm_shadow",
    "doll_katana": "player/hand1/katana_slant", "doll_golden": "player/hand1/blessed_blade", "doll_shield": "player/hand2/kite_shield_knight_blue",
    # objetos
    "potion": "item/potion/ruby", "scroll": "item/scroll/scroll-blue", "aegis": "item/armour/shields/kite_shield3", "amulet": "item/amulet/golden",
    "rusty": "item/weapon/short_sword1", "hammer": "item/weapon/mace_large1", "axe": "item/weapon/war_axe2", "katana": "item/weapon/falchion2", "golden": "item/weapon/blessed_blade",
    "tunic": "item/armour/robe1", "leather": "item/armour/leather_armour1", "mail": "item/armour/chain_mail1", "dragon": "item/armour/gold_dragon_armour",
    "rapier": "item/weapon/rapier1", "staff": "item/staff/staff05", "trident": "item/weapon/trident2", "scythe": "item/weapon/scythe2",
    "robe": "item/armour/robe_art1", "plate": "item/armour/plate1", "crystal": "item/armour/crystal_plate", "shadowplate": "item/armour/shadow_dragon_armour",
    # escenario
    **{f"wall{i}": f"dngn/wall/catacombs{i}" for i in range(4)}, "wall_torch": "dngn/wall/crypt3", "wall_skull": "dngn/wall/catacombs15",
    **{f"floor{i}": f"dngn/floor/cobble_blood{i + 1}" for i in range(4)}, "gate": "dngn/gateways/enter_crypt",
    **{f"fire{i}": f"dngn/altars/makhleb_flame{i + 1}" for i in range(4)}, "gold": "item/gold/25",
    **{f"{t}_wall{i}": f"dngn/wall/{f}" for t, fs in {
        "desert": ("sandstone_wall0", "sandstone_wall1", "tomb0", "tomb1"), "vault": ("vault_stone00", "vault_stone01", "vault_stone10", "vault_stone03"),
        "deep": ("cobalt_stone01", "cobalt_stone02", "cobalt_stone03", "cobalt_stone10"), "forge": ("lab-metal0", "lab-metal1", "lab-metal2", "lab-metal0"),
        "library": ("vault_stone12", "vault_stone13", "vault_stone12", "vault_stone00"), "wild": ("lair0", "lair1", "lair2", "lair3"),
        "town": ("brick_gray0", "brick_gray1", "brick_gray2", "brick_gray3"),
    }.items() for i, f in enumerate(fs)},
    **{f"{t}_floor{i}": f"dngn/floor/{f}{i + o}" for t, (f, o) in {
        "desert": ("sandstone_floor", 0), "vault": ("rect_gray", 0), "deep": ("crystal_floor", 0), "forge": ("volcanic_floor", 0),
        "library": ("mosaic", 0), "wild": ("lair", 0), "town": ("pebble_brown", 0),
    }.items() for i in range(4)},
    "gate_desert": "dngn/gateways/enter_tomb", "gate_vault": "dngn/gateways/enter_pandemonium", "gate_deep": "dngn/gateways/enter_elf",
    "gate_forge": "dngn/gateways/volcano_portal", "gate_library": "dngn/gateways/zig_portal", "gate_red": "dngn/gateways/wizlab_portal1", "gate_town": "dngn/gateways/enter_temple",
    "shrine": "dngn/altars/zin", "trap": "dngn/traps/spear", "lantern": "item/misc/misc_lamp", "lantern_out": "item/misc/misc_lamp_inert", "door": "dngn/doors/closed_door",
    # iconos de la interfaz
    "ui_home": "dngn/gateways/portal", "ui_train": "mon/statues/training_dummy", "ui_talk": "item/misc/misc_horn", "ui_cards": "dngn/altars/nemelex1",
    "ui_read": "item/book/light_brown", "ui_progress": "gui/startup/high_scores", "ui_settings": "gui/startup/tutorial",
    "ui_grammar": "dngn/altars/sif_muna1", "ui_lessons": "item/book/metal_blue", "ui_uoe": "dngn/altars/pakellas2", "ui_vocab": "item/misc/misc_crystal",
    "ui_mistakes": "mon/undead/curse_skull", "ui_type": "item/rod/rod05", "ui_match": "item/misc/misc_orb2",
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
assert len(tall) <= COLS, "los sprites altos no caben en una sola fila"

def icon(size, tile, radius):
    """Icono de la app: la espada delante del portal, a escala entera para que el píxel quede limpio."""
    im = Image.new("RGBA", (size, size), (7, 11, 26, 255))
    for name, k in (("ui_home", 1), ("golden", 1)):
        t = imgs[name].resize((tile * k,) * 2, Image.NEAREST)
        im.alpha_composite(t, ((size - t.width) // 2, (size - t.height) // 2))
    if radius:
        mask = Image.new("L", (size * 4,) * 2, 0)
        ImageDraw.Draw(mask).rounded_rectangle((0, 0, size * 4 - 1, size * 4 - 1), radius * 4, fill=255)
        im.putalpha(mask.resize((size, size)))
    return im
for file, args in {"icon-512": (512, 448, 96), "icon-192": (192, 160, 36), "icon-maskable-512": (512, 320, 0), "apple-touch-icon": (180, 160, 0), "favicon-64": (64, 64, 12)}.items():
    icon(*args).save(ROOT / f"icons/{file}.png", optimize=True)

(ROOT / "img").mkdir(exist_ok=True)
atlas.save(ROOT / "img/atlas.png", optimize=True)
body = ",\n  ".join(f"{k}: {json.dumps(v)}" for k, v in pos.items())
(ROOT / "js/atlas.js").write_text(
    "// Generado por tools/build_atlas.py: no editar a mano. [columna, fila, alto en casillas]\n"
    f"export const TILE = {T};\nexport const ATLAS_COLS = {COLS};\nexport const ATLAS_ROWS = {atlas.height // T};\nexport const ATLAS = {{\n  {body},\n}};\n")
print(len(pos), atlas.size)
