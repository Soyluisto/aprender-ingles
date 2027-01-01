#!/usr/bin/env python3
"""Genera img/atlas.png, js/atlas.js y los iconos de la app a partir de los tiles de Dungeon Crawl Stone Soup.

Uso: python3 tools/build_atlas.py RUTA/source/rltiles   (necesita Pillow)
Para añadir un sprite: una línea más en TILES y volver a ejecutarlo. El equipo sale de js/catalog.js con los dibujos de item_art.py; necesita node.
"""
import colorsys, json, subprocess, sys
from pathlib import Path
from PIL import Image, ImageDraw, ImageEnhance
from item_art import ART, SHORT

SRC, ROOT, COLS, T = Path(sys.argv[1]), Path(__file__).resolve().parent.parent, 24, 32
ICONS = ROOT / "tools/icons"  # iconos hechos con PixelLab: 32x32 los de mazmorra, 64x64 los de jefe
TILES = {
    # enemigos
    "goblin": "mon/humanoids/goblin", "skelet": "mon/undead/skeletal_warrior", "orc_warrior": "mon/humanoids/orcs/orc_warrior",
    "necromancer": "mon/undead/ancient_lich",
    **{Path(f).name: f"mon/{f}" for f in (
        "undead/ghoul", "undead/vampire", "undead/wraith", "undead/mummy", "undead/pharaoh_ant", "undead/death_scarab", "undead/guardian_mummy",
        "undead/royal_mummy", "undead/shadow", "undead/phantom", "undead/flayed_ghost", "undead/silent_spectre", "undead/shadow_wraith", "undead/drowned_soul",
        "nonliving/ushabti", "nonliving/fire_elemental", "nonliving/iron_golem", "nonliving/molten_gargoyle", "nonliving/crystal_tome", "nonliving/earthen_tome",
        "nonliving/frostbound_tome", "nonliving/crystal_guardian", "demons/iron_imp", "demons/efreet", "demons/reaper", "demons/ice_devil",
        "demihumanoids/guardian_serpent", "demihumanoids/harpy", "demihumanoids/salamander", "demihumanoids/tengu_conjurer")},
    # los jefes no salen de aquí: cada uno es un PNG de 96x96 en img/bosses
    "floating_eye": "mon/eyes/floating_eye", "steelbarb_worm": "mon/animals/steelbarb_worm", "tentacled_monstrosity": "mon/aberrations/tentacled_monstrosity",
    "unseen_horror": "mon/aberrations/unseen_horror", "deep_troll": "mon/humanoids/deep_troll", "wandering_mushroom": "mon/fungi_plants/wandering_mushroom",
    "quicksilver_ooze": "mon/amorphous/quicksilver_ooze",
    # personajes de las historias
    "npc_guide": "mon/unique/sonja", "npc_clerk": "mon/unique/josephine", "npc_noble": "mon/unique/frederick", "npc_witch": "mon/unique/enchantress",
    "npc_monk": "mon/unique/boris", "npc_scholar": "mon/unique/kirke", "npc_thief": "mon/unique/maurice", "npc_cat": "player/felids/cat4",
    # muñeco: razas, pelo, ropa
    **{f"base_{r}": f"player/base/{r}" for r in ("human_m", "human_f", "elf_m", "elf_f", "dwarf_m", "dwarf_f", "minotaur_m", "draconian_red_m", "orc_m", "orc_f")},
    "hair_brown": "player/hair/short_brown", "hair_long": "player/hair/fem_red", "hair_elf_m": "player/hair/elf_white", "hair_elf_f": "player/hair/elf_yellow",
    "hair_dwarf": "player/hair/short_red", "hair_dwarf_f": "player/hair/pigtails_brown", "hair_orc_m": "player/hair/short_black", "hair_orc_f": "player/hair/long_black", "beard": "player/beard/full_red",
    "pants": "player/legs/pants_black", "boots": "player/boots/middle_brown3", "cloak": "player/cloak/red",
    "doll_tunic": "player/body/shirt_blue", "doll_rusty": "player/hand1/short_sword", "doll_shield": "player/hand2/kite_shield_knight_blue",
    # objetos
    "potion": "item/potion/ruby", "scroll": "item/scroll/scroll-blue", "aegis": "item/armour/shields/kite_shield3", "amulet": "item/amulet/golden",
    "rusty": "item/weapon/short_sword1", "tunic": "item/armour/robe1", "ui_sword": "item/weapon/blessed_blade",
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
    # desierto de Mogun Okro
    "gnoll": "mon/humanoids/gnoll", "scorpion": "mon/animals/emperor_scorpion", "wight": "mon/undead/wight", "shop": "dngn/shops/shop_general",
    "well_dry": "dngn/dry_fountain", "well": "dngn/sparkling_fountain", "mural": "dngn/vaults/gravestone_writing1", "skull_axe": "dngn/statues/statue_axe",
    # campos de Tenthsheaf
    "grain_thief": "mon/humanoids/kobold", "plague_rat": "mon/animals/green_rat", "carrion_crow": "UNUSED/monsters/raven", "grave_sign": "dngn/vaults/gravestone_blank",
    # Shortchange Isles
    "cliff_siren": "mon/demihumanoids/merfolk/merfolk_siren", "harpooner": "mon/demihumanoids/merfolk/merfolk_javelineer", "young_kraken": "mon/aquatic/kraken_head",
    # The Ailing Mangroves of Kneedeep
    "mangrove_croc": "mon/animals/alligator", "bloodleech": "mon/animals/tyrant_leech", "bog_body": "mon/undead/bog_body", "mudwife": "mon/demihumanoids/fenstrider_witch", "mangrove_viper": "mon/animals/water_moccasin", "bunyip": "mon/animals/bunyip", "fever_mosquito": "mon/animals/vampire_mosquito",
    # The Fjord of Tallowmourn
    "winter_wolf": "mon/animals/wolf", "frost_giant": "mon/humanoids/giants/frost_giant", "rime_drake": "mon/dragons/rime_drake", "cave_bear": "mon/animals/polar_bear", "wendigo": "mon/demons/wendigo",
    # The Soft Hollows of Sombergill
    "fungal_stalker": "mon/fungi_plants/wandering_mushroom", "deathcap_brute": "mon/fungi_plants/deathcap", "deep_dwarf": "mon/humanoids/deep_dwarf", "boulder_beetle": "mon/animals/boulder_beetle", "acid_ooze": "mon/amorphous/acid_blob", "pale_elf": "mon/humanoids/elves/deep_elf_blademaster", "cave_bat": "mon/animals/bat",
    # The Long Grass of Tarn Ovoy
    "steppe_worg": "mon/animals/warg", "centaur_raider": "mon/demihumanoids/taurs/centaur_warrior-melee", "necrophage": "mon/undead/necrophage", "crag_wyvern": "mon/dragons/wyvern", "war_minotaur": "mon/demihumanoids/minotaur", "standard_bearer": "mon/undead/phantasmal_warrior", "yaktaur": "mon/demihumanoids/taurs/yaktaur",
    # The Fair of Hollow Penny
    "phantom_clown": "mon/humanoids/humans/killer_klown_blue", "cleaver_clown": "mon/humanoids/humans/killer_klown_red", "debt_imp": "mon/demons/white_imp", "chained_bear": "mon/animals/black_bear", "manticore": "mon/animals/manticore", "satyr_piper": "mon/demihumanoids/satyr", "two_headed_ogre": "mon/humanoids/two_headed_ogre",
    # The Nine Thousand Stairs of Omekutal
    "anaconda": "mon/animals/anaconda", "giant_hornet": "mon/animals/hornet", "vampire_bat": "mon/animals/vampire_bat", "tarantula": "mon/animals/tarantella",
    # The Unpaid Depths of Skarrow
    "earth_elemental": "mon/nonliving/earth_elemental", "firedamp_wisp": "mon/demons/smoke_demon", "quarry_troll": "mon/humanoids/iron_troll", "stone_gargoyle": "mon/nonliving/gargoyle", "ore_slime": "mon/amorphous/rockslime",
    # The Unlit Quays of Umberlack
    "rat_pack": "mon/animals/rat", "canal_eel": "mon/aquatic/electric_eel", "vanishing_passenger": "mon/undead/ghost",
    # The Court of Russet Courtesies
    "spiteful_pixie": "mon/humanoids/spriggans/spriggan_air_mage", "leshy": "UNUSED/monsters/leshy", "thorn_knight": "mon/humanoids/spriggans/spriggan_defender", "hobgoblin_usurer": "mon/humanoids/hobgoblin", "faun_duelist": "mon/demihumanoids/faun", "changeling": "mon/humanoids/boggart", "vine_stalker": "mon/fungi_plants/vine_stalker", "npc_oak": "mon/fungi_plants/treant",
    # The Unmoored Isles of Harrowgale
    "air_elemental": "mon/nonliving/air_elemental", "cloud_drake": "mon/dragons/wind_drake", "sky_beast": "mon/animals/sky_beast", "razor_shrike": "mon/animals/caustic_shrike", "raiju": "mon/animals/raiju",
    # The Silent Peaks of Kasumine
    "tengu_warrior": "mon/demihumanoids/tengu_warrior", "foxfire_spirit": "UNUSED/monsters/fox", "spider_bride": "mon/demihumanoids/jorogumo",
    # The Glasswild of Ommery
    "maneater_blossom": "UNUSED/monsters/plants/flytrap_plant_open_morph_mellow", "deathshead_moth": "mon/animals/moth_of_wrath", "thorn_hunter": "mon/fungi_plants/thorn_hunter", "volatile_ooze": "mon/amorphous/azure_jelly", "stitched_abomination": "mon/nonliving/flesh_golem",
    # The Grudging Heights of Haldrun
    "exiled_fire_giant": "mon/humanoids/giants/fire_giant", "rock_giant": "mon/humanoids/giants/stone_giant", "catoblepas": "mon/animals/catoblepas", "bridge_troll": "mon/humanoids/troll", "ettin": "mon/humanoids/giants/ettin",
    # The Amber Throat of Ozmerell
    "ant_raider": "mon/demihumanoids/formicid", "soldier_bee": "mon/animals/killer_bee", "blade_wasp": "mon/animals/spark_wasp", "canyon_lizard": "mon/animals/komodo_dragon",
    # The Vacant City of Ombrel Vack
    "lightning_spire": "mon/statues/lightning_spire", "arc_golem": "mon/nonliving/electric_golem", "rust_devil": "mon/demons/rust_devil", "loose_lightning": "mon/nonliving/ball_lightning", "forged_servitor": "mon/nonliving/spellforged_servitor", "iron_elemental": "mon/nonliving/iron_elemental", "boiler_drake": "mon/dragons/steam_dragon",
    # The Unfinished Country of Osmund Tarrow
    "unfinished_dragon": "player/transform/dragon_form_pale", "ink_imp": "mon/demons/shadow_imp", "vanitas_skull": "mon/undead/flying_skull",
    # The Scar of Orrowmere
    "chaos_spawn": "mon/demons/chaos_spawn1", "astral_horror": "mon/abyss/thrashing_horror", "wretched_star": "mon/abyss/wretched_star", "crater_mutant": "mon/aberrations/very_ugly_thing",
    # caminos entre puntos del mundo
    "dog_hound": "mon/animals/hound", "dog_jackal": "mon/animals/jackal", "dog_wolf": "mon/animals/wolf",
}
# El mismo tile en otro tono: (tile, grado de color)
HUES = {"dust_devil": ("mon/nonliving/twister1", 40), "sandworm": ("mon/animals/worm", 35), "salt_basilisk": ("mon/animals/basilisk", 45),
    "blood_orc": ("mon/humanoids/orcs/orc_warrior", 0), "lamia": ("mon/demihumanoids/naga/naga_mage", 35),
    "blood_boar": ("mon/animals/hell_hog", 0),
    "press_ganger": ("mon/humanoids/ogre", 200), "reef_crab": ("mon/animals/fire_crab", 15), "powder_goblin": ("mon/humanoids/goblin", 200), "sea_serpent": ("mon/animals/sea_snake", 190),
    "swamp_troll": ("mon/humanoids/deep_troll", 95),
    "draugr": ("mon/undead/ancient_champion", 205), "snow_troll": ("mon/humanoids/troll", 205), "corpse_candle": ("mon/nonliving/will_o_the_wisp", 205),
    "carrion_grub": ("mon/animals/elephant_slug", 45), "infested_miner": ("mon/undead/bloated_husk", 95),
    "grey_orc": ("mon/humanoids/orcs/orc_knight", 215),
    "serpent_guard": ("mon/demihumanoids/naga/naga_warrior", 130), "jade_golem": ("mon/nonliving/guardian_golem", 140),
    "powder_kobold": ("mon/humanoids/kobold_brigand", 20), "crystal_widow": ("mon/animals/redback", 140), "knocker": ("UNUSED/monsters/gnome", 25), "cuelebre": ("mon/dragons/lindwurm", 110),
    "halfogre_docker": ("mon/humanoids/ogre_mage", 30), "springheel": ("mon/demons/hellion", 215), "quay_banshee": ("mon/undead/flayed_ghost", 150),
    "withered_dryad": ("mon/humanoids/dryad", 20),
    "storm_harpy": ("mon/demihumanoids/harpy", 215), "gremlin": ("mon/demons/crimson_imp", 110),
    "kappa": ("mon/animals/snapping_turtle", 100),
    "homunculus": ("mon/demons/quasit", 25), "greenhouse_spider": ("mon/animals/wolf_spider", 100), "screaming_mandrake": ("UNUSED/monsters/unborn", 40), "overgrown_corpse": ("mon/undead/zombies/zombie_human", 100),
    "red_cyclops": ("mon/humanoids/giants/cyclops", 10),
    "amber_golem": ("mon/nonliving/crystal_guardian", 38), "honey_slime": ("mon/amorphous/slime_creature", 42), "honeyhide_bear": ("mon/animals/black_bear", 30),
    "brass_bailiff": ("mon/nonliving/peacekeeper", 38), "scrap_goblin": ("mon/humanoids/goblin", 35),
    "pigment_slime": ("mon/amorphous/slime_creature3", 300), "turpentine_elemental": ("mon/nonliving/water_elemental", 60),
    "watching_orb": ("UNUSED/monsters/eye_of_draining", 280), "meteor_golem": ("mon/nonliving/guardian_golem", 280), "void_orc_sorcerer": ("mon/humanoids/orcs/orc_sorcerer", 280), "chupacabras": ("mon/animals/howler", 100)}
# Personajes montados con las capas del muñeco (rltiles/player), de atrás hacia delante.
PEOPLE = {
    "npc_nahli": "base/human3_f legs/skirt_red boots/middle_brown body/robe_yellow hair/long_black cloak/scarf_cyan",
    "npc_besko": "base/human3_m legs/pants_short_brown boots/short_brown body/animal_skin beard/short_black head/turban_white hand1/quarterstaff",
    "npc_marn": "base/human2_m legs/pants_brown boots/middle_brown body/shirt_white1 beard/garibaldi_brown head/bandana_ybrown hand1/knife",
    "npc_ilvane": "base/elf_f legs/pants_brown boots/middle_ybrown body/leather_green hair/ponytail_yellow head/hat_explorer",
    "npc_amri": "base/human3_f legs/pants_brown boots/middle_brown body/leather_armour3 hair/short_black cloak/scarf_red hand1/spear2",
    "npc_yusk": "base/human2_m legs/skirt_red boots/middle_gold body/robe_red_gold beard/full_black head/turban_purple",
    "npc_idrel": "base/human_f legs/pants_brown boots/middle_ybrown body/coat_red hair/fem_white cloak/scarf_white",
    "tomb_robber": "base/human_m legs/pants_brown body/leather_armour2 head/turban_white hand1/scimitar",
    "caravan_guard": "base/human2_m legs/pants_black body/scalemail head/turban_brown hand1/spear2 hand2/buckler_round",
    "npc_tibb": "base/human_f legs/skirt_blue boots/middle_brown body/shirt_check hair/short_brown cloak/scarf_white hand1/quarterstaff",
    "npc_hal": "base/human2_m legs/pants_short_darkbrown boots/short_brown body/shirt_vest beard/full_white head/straw",
    "npc_crouch": "base/human_m legs/pants_l_white boots/middle_gray body/shirt_white1 beard/garibaldi_white head/cap_blue",
    "npc_hettie": "base/human_f legs/skirt_blue body/robe_purple hair/long_white cloak/scarf_white hand1/staff_plain",
    "npc_dorrit": "base/human2_f legs/skirt_red boots/middle_brown body/shirt_white2 hair/short_red head/band_white hand1/quarterstaff",
    "npc_maud": "base/human3_f legs/pants_darkgreen boots/middle_brown3 body/shirt_blue hair/long_black head/straw",
    "scarecrow": "base/human_m legs/pants_brown body/shirt_check head/straw hand1/sickle",
    "redcap": "base/gnome_m legs/pants_red body/leather_short head/cone_red hand1/axe_blood",
    "pumpkin_reaper": "cloak/black base/human_m legs/pants_black body/robe_black head/pumpkin hand1/scythe",
    "lady_noon": "base/human_f body/dress_white hair/long_white hand1/sickle",
    "lantern_procession": "base/human_m body/robe_white head/hood_white hand1/staff_mage",
    "npc_marta": "base/human2_f legs/pants_brown boots/middle_brown body/shirt_vest hair/short_red cloak/scarf_white",
    "npc_percy": "base/human_m legs/pants_l_white boots/middle_gold body/robe_red_gold hair/short_yellow head/feather_white",
    "npc_tull": "base/human3_m legs/pants_black boots/middle_gray body/coat_black hair/short_white head/cap_black1",
    "npc_latch": "base/halfling_m legs/pants_orange body/shirt_hawaii hair/short_brown beard/stubble_black",
    "npc_garrow": "base/human3_f legs/pants_l_white boots/middle_brown3 body/coat_red hair/short_black head/hat_black hand1/scimitar2",
    "npc_pook": "base/human_m legs/pants_blue boots/short_brown2 body/robe_yellow beard/full_white head/hood_ybrown",
    "npc_fenn": "base/human_f legs/skirt_blue body/robe_blue_white hair/fem_white hand1/staff_plain",
    "npc_jory": "base/human_m legs/pants_short_brown body/shirt_check hair/short_brown",
    "buccaneer": "base/human_m legs/pants_blue body/shirt_white1 beard/short_black head/bandana_ybrown hand1/scimitar2",
    "smuggler": "base/human2_m legs/pants_brown body/coat_black head/hat_black hand1/triple_crossbow",
    "deckhand": "../mon/undead/skeletons/skeleton_humanoid_medium head/bandana_ybrown hand1/scimitar",
    "greenteeth": "base/merfolk_f body/vines hair/green hand1/hook",
    "plague_doctor": "base/human_m legs/pants_black body/robe_black head/hat_black hand1/dagger",
    "npc_corvin": "base/human_m legs/pants_brown boots/short_brown body/robe_green hair/short_red",
    "npc_clay": "base/human3_f legs/skirt_green body/animal_skin hair/long_black hand1/staff_organic",
    "npc_sprott": "base/human2_m legs/pants_blue boots/middle_brown body/pj beard/full_white head/cap_blue",
    "npc_posy": "base/human_f legs/skirt_white body/robe_white hair/short_brown head/healer",
    "npc_mabry": "base/human2_f legs/skirt_red body/shirt_white2 hair/pigtails_brown hand1/knife",
    "npc_halda": "base/human3_f legs/pants_black body/robe_red_gold hair/fem_white",
    "npc_hask": "base/human2_m legs/pants_darkgreen boots/middle_brown3 body/jacket2 beard/stubble_black head/hat_explorer hand1/quarterstaff",
    "npc_oda": "base/human_f legs/skirt_blue body/robe_green_gold hair/long_white cloak/scarf_green",
    "cutrope_axeman": "base/human3_m legs/pants_brown body/animal_skin beard/full_red head/viking_brown1 hand1/axe_double",
    "ivory_poacher": "base/human_m legs/pants_darkgreen body/leather_heavy head/hood_white hand1/bow",
    "npc_sanna": "base/human_f legs/pants_blue boots/middle_brown body/coat_black hair/short_yellow head/cap_blue",
    "npc_osk": "base/human_m legs/pants_brown boots/middle_brown body/jacket3 beard/garibaldi_brown head/bear",
    "npc_orla": "base/human2_f legs/pants_black boots/middle_brown2 body/shirt_blue hair/fem_white cloak/scarf_magenta",
    "npc_ketil": "cloak/gray base/human2_m legs/pants_brown body/animal_skin beard/full_white hair/long_white hand1/staff",
    "npc_edvin": "base/human_m legs/pants_blue boots/short_brown body/shirt_check beard/short_white head/cap_black1",
    "npc_brenna": "base/human3_f legs/pants_brown boots/middle_brown3 body/animal_skin hair/pigtail_red",
    "npc_joren": "base/draconian_white_m boots/middle_brown body/shirt_blue head/hood_white cloak/scarf_red",
    "npc_teacher": "base/human_f legs/skirt_blue body/shirt_white1 hair/part2_red cloak/scarf_green",
    "npc_ottoline": "base/human_f legs/pants_brown boots/middle_brown body/coat_red hair/topknot2 hand1/quarterstaff",
    "npc_humphrey": "base/human_m legs/pants_darkgreen boots/short_brown body/shirt_vest beard/medium_brown head/straw",
    "npc_pottle": "base/human_f legs/skirt_red body/robe_purple hair/fem_white cloak/scarf_magenta head/feather_red",
    "npc_dross": "base/human2_f legs/skirt_white body/robe_white hair/short_black head/healer",
    "npc_meredith": "base/human_f legs/skirt_green body/dress_green hair/fem_black cloak/scarf_white",
    "npc_albie": "base/halfling_m legs/pants_brown body/shirt_check beard/stubble_black head/hood_green",
    "npc_tamsin": "base/human_f legs/pants_black boots/middle_brown body/coat_black hair/short_black cloak/scarf_red",
    "oathbreaker_knight": "base/human_m cloak/black legs/leg_armour02 body/plate_black head/full_black hand1/lance hand2/tower_shield_long_red",
    "hireling_sword": "base/human2_m legs/pants_brown boots/middle_brown body/chainmail head/helm_plume hand1/long_sword_slant",
    "npc_maelis": "base/human_f legs/skirt_blue boots/middle_brown body/robe_blue hair/long_red cloak/blue head/feather_blue",
    "npc_corva": "base/human2_f legs/skirt_red body/robe_red2 hair/long_black cloak/red head/crown_gold1",
    "npc_maro": "base/human3_m legs/pants_brown boots/middle_brown body/shirt_blue beard/full_brown head/band_blue",
    "npc_wick": "base/halfling_m legs/pants_short_brown body/shirt_white2 hair/short_yellow",
    "npc_yeva": "base/human_f legs/pants_darkgreen boots/long_red body/leather_jacket hair/ponytail_yellow cloak/scarf_red",
    "npc_sefa": "base/human_f body/robe_white hair/long_white cloak/white hand1/staff_plain",
    "npc_kesh": "base/human_m legs/pants_black boots/short_brown body/coat_black hair/short_black beard/garibaldi_black hand2/misc/book_yellow",
    "npc_borric": "base/human_m body/robe_brown2 beard/full_white head/hood_red",
    "npc_ilka": "base/human3_f legs/pants_brown boots/middle_brown body/leather_green hair/pigtails_brown cloak/scarf_cyan",
    "npc_holl": "base/human2_m legs/pants_black boots/middle_brown3 body/leather_metal hair/short_white beard/short_white",
    "knife_thrower": "base/human_f legs/pants_red boots/middle_brown body/mesh_black head/ninja_black hand1/dagger hand2/misc/dagger",
    "possessed_doll": "base/halfling_f body/dress_white hair/ribbons_black hand1/knife",
    "fortune_teller": "base/human2_f body/robe_purple head/turban_purple hand1/staff_skull",
    "npc_tobin": "base/human_m legs/pants_brown boots/middle_brown3 body/coat_black hair/short_brown beard/short_brown cloak/scarf_green",
    "npc_mercer": "base/human_m legs/pants_black boots/short_brown body/robe_black_gold beard/garibaldi_white head/hat_black",
    "npc_zella": "base/human_f legs/pants_l_white boots/mesh_white body/china_red hair/pigtail_red",
    "npc_ossery": "base/human2_f legs/pants_black body/robe_of_night hair/fem_black cloak/magenta head/hat_black",
    "npc_pim": "base/halfling_m legs/pants_short_darkbrown body/shirt_vest hair/short_red head/cap_black1",
    "relic_hunter": "base/human_m legs/pants_brown boots/middle_brown body/leather_jacket head/hat_explorer hand1/whip",
    "jungle_troll": "base/troll_m legs/loincloth_red body/neck hair/troll hand1/spear_three",
    "stair_cultist": "base/human_m body/robe_red head/hood_red hand1/knife",
    "trophy_bow": "base/human3_m legs/pants_darkgreen boots/middle_brown body/leather_green head/hat_archer hand1/arbalest",
    "npc_dunna": "base/human2_f legs/pants_brown boots/middle_brown3 body/shirt_check hair/knot_red head/bandana_ybrown",
    "npc_ilse": "base/human_f legs/pants_blue boots/middle_brown2 body/shirt_white2 hair/brown1 head/cap_blue hand1/hand_axe",
    "npc_tamaq": "base/halfling_f legs/skirt_green body/robe_green hair/short_white hand1/staff_large",
    "npc_nemmi": "base/human3_f legs/skirt_white body/shirt_white1 hair/fem_black cloak/scarf_red head/healer",
    "npc_selwyn": "base/human_f legs/pants_brown boots/middle_brown body/leather_short hair/short_yellow head/hat_explorer2 hand2/misc/book_red",
    "npc_sault": "base/human_m legs/pants_black boots/short_brown body/coat_red hair/short_black beard/garibaldi_black head/hat_black",
    "renegade_miner": "base/human_m legs/pants_brown boots/short_brown body/shirt_vest head/helm_gimli hand1/pick_axe",
    "npc_ila": "base/human3_f legs/pants_darkgreen boots/middle_brown3 body/leather_jacket hair/short_black head/iron1",
    "npc_bersa": "base/dwarf_f legs/pants_brown boots/middle_brown body/shirt_check hair/pigtail_red head/bandana_ybrown hand1/rod_hammer",
    "npc_nell": "base/halfling_f legs/skirt_blue body/shirt_white1 hair/pigtails_yellow hand2/misc/lantern",
    "npc_paskell": "base/human_m legs/pants_black boots/short_brown body/coat_black hair/short_brown beard/short_brown head/hat_black hand2/misc/book_green",
    "npc_greta": "base/human2_f legs/pants_red boots/middle_brown body/leather_red hair/short_yellow cloak/scarf_white hand1/misc/lantern",
    "hush_cutthroat": "cloak/gray base/human_m legs/pants_black boots/short_brown body/leather_stud head/hood_gray hand1/dagger_slant2",
    "corrupt_constable": "base/human2_m legs/pants_blue boots/short_brown body/armour_blue_gold head/cap_blue hand1/club_two",
    "resurrection_man": "base/human3_m legs/pants_brown boots/short_brown body/coat_black beard/stubble_black head/hat_black hand1/pick_axe",
    "red_mary": "base/human_f body/bloody hair/long_black",
    "npc_winnie": "base/human2_f legs/skirt_green body/shirt_check hair/short_white cloak/scarf_red head/bandana_ybrown",
    "npc_thora": "base/dwarf_f legs/pants_brown boots/middle_brown body/leather_heavy hair/fem_red hand1/rod_hammer",
    "npc_edwina": "base/human_f legs/skirt_blue body/shirt_white2 hair/knot_red hand2/misc/book_blue",
    "npc_pym": "base/human2_m legs/pants_black boots/short_brown body/coat_red hair/short_black beard/garibaldi_black head/hat_black",
    "npc_linus": "base/human_m legs/pants_black boots/short_brown body/coat_black hair/short_yellow cloak/scarf_white",
    "npc_silvan": "base/elf_m legs/pants_brown boots/short_brown body/shirt_vest hair/short_red head/cap_black1 hand1/misc/lantern",
    "npc_ada": "base/human3_f legs/pants_blue boots/middle_brown body/armour_blue_gold hair/short_black",
    "npc_arkwell": "base/human_f legs/skirt_red body/shirt_white1 hair/short_white",
    "npc_judge": "base/human3_m body/robe_black_red hair/short_white beard/short_white",
    "npc_keeper": "base/dwarf_m legs/pants_blue boots/short_brown body/shirt_check beard/short_white head/cap_blue",
    "ford_washer": "base/vampire_f body/robe_gray2 hair/long_white cloak/scarf_red",
    "npc_quince": "base/elf_f legs/skirt_green body/shirt_white1 hair/elf_white head/bandana_ybrown",
    "npc_ferry": "base/human3_f legs/skirt_blue body/robe_blue_white hair/long_black cloak/scarf_cyan hand1/quarterstaff",
    "npc_tansel": "base/gnome_m legs/pants_brown boots/short_brown body/leather_short hair/short_red hand1/hand_axe",
    "npc_medlar": "base/elf_f body/dress_green hair/elf_red head/crown_gold1 hand1/dagger",
    "npc_nessa": "base/human_f legs/pants_blue boots/middle_gold body/coat_red hair/short_black head/feather_red hand2/misc/book_white",
    "npc_tam": "base/human_m legs/pants_brown boots/short_brown body/shirt_check hair/short_brown",
    "sky_corsair": "cloak/red base/human_m legs/pants_blue boots/short_brown body/jacket2 head/band_red hand1/falchion",
    "corsair_mage": "base/human2_m body/robe_blue beard/short_white head/wizard_blue hand1/staff_ring_blue",
    "windward_duelist": "cloak/white base/human_f legs/leg_armour04 boots/mesh_white body/plate2 head/feather_white hand1/rapier",
    "npc_moll": "base/dwarf_f legs/pants_brown boots/short_brown body/leather_heavy hair/fem_red head/bandana_ybrown hand1/rod_hammer",
    "npc_bettany": "base/human2_f legs/skirt_red body/shirt_white1 hair/curly_yellow",
    "npc_perrin": "base/halfling_m legs/pants_darkgreen body/shirt_check hair/short_brown head/straw hand1/quarterstaff",
    "npc_sabeth": "cloak/red base/human3_f legs/pants_black boots/middle_brown body/coat_black hair/long_black head/hat_black hand1/scimitar",
    "npc_isaura": "base/human_f legs/pants_blue boots/middle_gold body/coat_red hair/short_white head/cap_blue",
    "npc_odalind": "base/human2_f legs/skirt_blue body/robe_blue_white hair/long_white cloak/scarf_white hand2/misc/book_blue",
    "npc_hesper": "base/human3_f legs/skirt_white body/shirt_white2 hair/knot_red head/bandana_ybrown",
    "npc_villager": "base/human_m legs/pants_brown boots/short_brown body/shirt_blue hair/short_brown cloak/scarf_green",
    "slit_mouthed": "base/human_f body/china_red2 hair/long_black head/taiso_white hand1/short_sword_two",
    "masterless_sword": "base/human_m legs/skirt_blue body/karate2 hair/topknot hand1/katana_slant",
    "hollow_samurai": "base/shadow legs/leg_armour04 body/dragonarm_red head/iron_red hand1/katana_slant",
    "vowless_monk": "base/human2_m legs/skirt_red body/monk_black hand1/quarterstaff2",
    "red_oni": "base/ogre_m legs/loincloth_red head/horns2 hand1/giant_club_spike",
    "snow_bride": "base/human_f body/robe_white_blue hair/long_white hand1/staff_ring_blue",
    "npc_goro": "base/human2_m legs/pants_blue body/vest_red hair/short_black beard/short_black head/straw hand1/quarterstaff",
    "npc_itsue": "base/human3_f legs/pants_brown boots/short_brown body/leather_heavy hair/long_white head/band_red hand1/rod_hammer",
    "npc_hanae": "base/human2_f legs/skirt_white body/karate hair/long_black hand1/bow",
    "npc_sayo": "base/human_f body/robe_green hair/fem_white hand2/misc/lantern",
    "npc_jisen": "base/human_m body/monk_blue beard/full_white hand1/quarterstaff",
    "npc_ofuji": "base/human2_f legs/skirt_green body/china_red hair/chopsticks",
    "npc_nao": "base/halfling_m body/monk_blue",
    "mad_gardener": "base/human_m legs/pants_darkgreen body/leather_short head/hat_explorer2 hand1/scythe_slant",
    "npc_nettie": "base/halfling_f legs/skirt_green body/shirt_check hair/fem_white head/straw hand2/misc/lantern",
    "npc_lasky": "base/human2_m legs/pants_brown boots/short_brown body/jacket2 beard/full_white head/cap_blue",
    "npc_rusk": "base/human3_f body/robe_white2 hair/short_black head/bandana_ybrown",
    "npc_blunt": "cloak/yellow base/dwarf_m legs/pants_black boots/middle_brown body/coat_red beard/garibaldi_white hand2/misc/book_green",
    "npc_amos": "base/human_m legs/pants_blue boots/short_brown body/shirt_white1 hair/short_red",
    "npc_enoch": "base/human2_m body/robe_green beard/full_white head/taiso_white",
    "highland_bandit": "cloak/green base/human_m legs/pants_brown body/leather_metal beard/full_brown head/hood_ybrown hand1/war_axe",
    "dwarf_sapper": "base/dwarf_m legs/pants_brown body/ringmail2 beard/full_red head/iron2 hand1/great_mace",
    "npc_runa": "base/human3_f legs/skirt_blue body/shirt_white1 hair/fem_white head/bandana_ybrown hand2/misc/lantern",
    "npc_gorm": "base/ogre_m legs/pants_brown body/leather_short beard/full_brown hand1/giant_club_plain",
    "npc_ulla": "base/ogre_f legs/skirt_green body/leather_jacket hair/long_yellow",
    "npc_tove": "base/human_f legs/pants_brown boots/short_brown body/leather_stud hair/short_yellow cloak/scarf_red hand1/rod_hammer",
    "npc_nob": "base/troll_m legs/pants_blue body/vest_red head/cap_black1",
    "amber_smuggler": "base/human2_m legs/pants_orange body/leather_red cloak/scarf_magenta head/cap_black1 hand1/falchion2",
    "stick_firebrand": "base/human_f legs/pants_brown body/vest_red hair/fem_red hand1/rod_ruby",
    "hive_knight": "cloak/yellow base/human_m legs/leg_armour01 body/dragonarm_gold head/full_gold hand1/halberd",
    "npc_reek": "base/human_m legs/pants_darkgreen body/shirt_check beard/stubble_black head/straw hand1/quarterstaff",
    "npc_mellis": "base/halfling_f body/robe_yellow hair/long_yellow head/crown_gold1 hand1/quarterstaff",
    "npc_hadrow": "base/human2_m legs/pants_brown boots/short_brown body/jacket2 hair/short_white beard/short_white hand2/misc/lantern",
    "npc_combe": "cloak/yellow base/human3_f legs/leg_armour01 boots/middle_brown body/leather_metal hair/short_black hand1/spear",
    "npc_candler": "base/dwarf_m legs/pants_black body/coat_red beard/full_brown head/feather_white",
    "blackeyed_child": "base/halfling_m legs/pants_black body/shirt_black hair/short_black",
    "npc_lull": "base/gargoyle_f body/robe_white2 head/bandana_ybrown hand1/short_sword_two",
    "npc_stamp": "base/gargoyle_f body/robe_blue head/feather_white hand1/rod_hammer",
    "npc_farthing": "base/gargoyle_m legs/pants_black body/coat_black hand1/quarterstaff",
    "npc_farthing2": "cloak/red base/gargoyle_brown_m legs/pants_black body/coat_red head/hat_black",
    "gilded_duelist": "cloak/red base/human_m legs/leg_armour03 body/dragonarm_yellow head/helm_plume hand1/great_sword_slant",
    "crying_boy": "base/halfling_m legs/pants_blue body/shirt_white1 hair/short_yellow",
    "battle_soldier": "base/human2_m legs/leg_armour00 body/half_plate2 head/iron1 hand1/halberd2 hand2/kite_shield_knight_rw",
    "npc_jasper": "base/human_m legs/pants_brown boots/short_brown body/shirt_check hair/short_red",
    "npc_agnes": "base/human_f legs/skirt_green boots/short_brown body/shirt_white2 hair/long_red",
    "npc_lunt": "base/human2_f legs/skirt_blue boots/short_brown body/leather_short hair/knot_red head/bandana_ybrown",
    "npc_bisk": "base/human3_m legs/pants_black boots/short_brown body/shirt_blue hair/short_brown beard/short_brown head/cap_blue",
    "npc_fray": "base/human_f legs/skirt_red body/coat_black hair/fem_black",
    "npc_fisher": "base/human2_m legs/pants_orange body/china_red beard/full_white head/straw hand1/quarterstaff",
    "downfaller_zealot": "base/human_m body/robe_black_gold head/hood_black2 hand1/morningstar",
    "crater_looter": "base/human3_m legs/pants_black body/leather_armour head/ninja_black hand1/club_three",
    "npc_harl": "base/dwarf_m legs/pants_brown boots/short_brown body/leather_heavy beard/full_red hand1/rod_hammer",
    "npc_goodwin": "base/human2_m legs/pants_darkgreen boots/short_brown body/shirt_check beard/short_white head/straw",
    "npc_bastian": "base/human_m legs/pants_black boots/short_brown body/coat_black hair/short_brown",
    "npc_philippa": "base/human3_f legs/pants_brown boots/short_brown body/shirt_white1 hair/ponytail_yellow",
    "npc_bryony": "base/human2_f legs/pants_brown boots/middle_brown body/leather_jacket head/hat_explorer hair/long_red",
    "npc_hester": "base/human_f legs/skirt_red boots/short_brown body/shirt_black hair/long_black",
    "npc_dilys": "base/human_f legs/skirt_blue body/shirt_blue hair/long_white head/hood_gray",
    "npc_thrale": "cloak/black base/human_m body/robe_blue_white beard/full_white hand1/quarterstaff2",
}
# casi negros, sin color
GREY = {"barghest": "mon/animals/doom_hound",
    "npc_mole": "mon/animals/quokka",
    "cat_sith": "player/felids/cat1",
    "npc_drowse": "mon/animals/killer_bee",
    "smudge_hound": "mon/animals/hell_hound", "charcoal_treant": "mon/fungi_plants/treant"}

pos, cell, imgs = {}, 0, {}
for name, path in TILES.items():
    imgs[name] = Image.open(SRC / f"{path}.png").convert("RGBA")
for f in sorted((ROOT / "tools/foes").glob("*.png")): imgs[f.stem] = Image.open(f).convert("RGBA")  # enemigos de 32x32 hechos con PixelLab: no están en Crawl

def in_hue(im, degrees):
    """Todo el dibujo en un solo tono, con sus luces y sombras."""
    out = im.copy()
    for y in range(im.height):
        for x in range(im.width):
            r, g, b, a = im.getpixel((x, y))
            if a:
                _, s, v = colorsys.rgb_to_hsv(r / 255, g / 255, b / 255)
                out.putpixel((x, y), (*(round(255 * c) for c in colorsys.hsv_to_rgb(degrees / 360, max(0.45, s * 0.9), v)), a))
    return out
for name, (path, degrees) in HUES.items(): imgs[name] = in_hue(Image.open(SRC / f"{path}.png").convert("RGBA"), degrees)
for name, path in GREY.items():
    im = Image.open(SRC / f"{path}.png").convert("RGBA")
    imgs[name] = Image.merge("RGBA", (*[im.convert("L").point(lambda v: round(v * 0.5))] * 3, im.getchannel("A")))
for name, layers in PEOPLE.items():
    imgs[name] = Image.new("RGBA", (T, T))
    for layer in layers.split():
        im = Image.open(SRC / f"player/{layer}.png").convert("RGBA")
        imgs[name].alpha_composite(im, ((T - im.width) // 2, T - im.height))
for name in ("scarecrow",): imgs[name] = in_hue(imgs[name], 45)
imgs["blood_boar"] = ImageEnhance.Brightness(imgs["blood_boar"]).enhance(0.62)

# ---------------------------------------------------------------- equipo
# Cada pieza da dos dibujos: su icono y "doll_<id>", la pieza puesta sobre el muñeco de 32x32. Los de jefe salen siempre de su propio icono.
FOLDER = {"head": "head", "chest": "body", "bracers": "gloves", "boots": "boots", "onehand": "hand1", "dagger": "hand1", "great": "hand1", "staff": "hand1", "shield": "hand2"}
rgb = lambda c: tuple(int(c[i:i + 2], 16) for i in (1, 3, 5)) if isinstance(c, str) else c
def shade(c, f): return tuple(max(0, min(255, round(v * f))) for v in rgb(c))
def tint(im, color, match=False):
    """Cambia el color y respeta luces, sombras y contorno. match: también tan claro u oscuro como el color."""
    h, s, v0 = colorsys.rgb_to_hsv(*(v / 255 for v in rgb(color)))
    out, gain = im.copy(), max(0.4, v0 * 1.3) if match else 0.55 + 0.6 * v0
    for y in range(im.height):
        for x in range(im.width):
            *c, a = im.getpixel((x, y))
            if a and max(c) > 30:
                v = max(c) / 255
                out.putpixel((x, y), (*(round(255 * k) for k in colorsys.hsv_to_rgb(h, s * (1 - max(0, v - 0.8) * 2.5), min(1, v * gain))), a))
    return out
def tile(im):
    out = Image.new("RGBA", (T, T))
    out.alpha_composite(im, ((T - im.width) // 2, T - im.height))
    return out
def load(spec, base):
    path, _, color = spec.partition("@")
    im = Image.open(base(path)).convert("RGBA")
    return tint(im, color) if color else im
def player(kind, spec):
    root = SRC / "player" / FOLDER[kind]
    return load(spec, lambda p: next(iter(sorted(root.rglob(f"{p}.png"), key=lambda f: len(f.parts)))))
def clean(im, least=20):
    """Quita motas sueltas y semitransparencias que deja la IA."""
    im = im.copy(); px, seen = im.load(), set()
    for y in range(im.height):
        for x in range(im.width):
            px[x, y] = (*px[x, y][:3], 255) if px[x, y][3] > 110 else (0, 0, 0, 0)
    for y in range(im.height):
        for x in range(im.width):
            if (x, y) in seen or not px[x, y][3]: continue
            blob, todo = [], [(x, y)]; seen.add((x, y))
            while todo:
                a, b = todo.pop(); blob.append((a, b))
                for n in [(a + i, b + j) for i in (-1, 0, 1) for j in (-1, 0, 1)]:
                    if 0 <= n[0] < im.width and 0 <= n[1] < im.height and n not in seen and px[n][3]: seen.add(n); todo.append(n)
            if len(blob) < least * im.width / 32: [px.__setitem__(p, (0, 0, 0, 0)) for p in blob]
    return im
def palette(im):
    """(color principal, color de adorno) de un icono."""
    counts = {}
    for r, g, b, a in im.convert("RGBA").get_flattened_data():
        if a > 110 and max(r, g, b) > 45: counts.setdefault((r // 40, g // 40, b // 40), []).append((r, g, b))
    mean = lambda l: tuple(sum(c[i] for c in l) // len(l) for i in range(3))
    sat = lambda c: (max(c) - min(c)) / 255
    groups = sorted(((len(l), mean(l)) for l in counts.values()), reverse=True)
    main = max(groups[:6], key=lambda g: g[0] * (0.6 + sat(g[1])))[1]
    far = lambda c: sum(abs(a - b) for a, b in zip(c, main))
    return main, max(groups, key=lambda g: g[0] ** 0.5 * (0.2 + sat(g[1])) * max(g[1]) * min(far(g[1]), 220))[1]
def dots(points):
    im = Image.new("RGBA", (T, T))
    for p, c in points.items(): im.putpixel(p, (*rgb(c), 255))
    return im
def mirrored(points): return dots({**points, **{(31 - x, y): c for (x, y), c in points.items()}})
def draw_belt(main, trim):
    return dots({**{(x, y): shade(main, f) for x in range(12, 20) for y, f in ((17, 1.1), (18, 0.7))}, (15, 17): trim, (16, 17): shade(trim, 1.3), (15, 18): shade(trim, 0.7), (16, 18): trim})
def draw_shoulders(main, trim, shape):
    rows = {0: {8: (9, 11), 9: (8, 12), 10: (8, 12), 11: (8, 10)}, 1: {7: (8, 10), 8: (7, 12), 9: (7, 12), 10: (7, 11), 11: (7, 8)}, 2: {5: (7, 7), 6: (7, 8), 7: (7, 10), 8: (7, 12), 9: (7, 12), 10: (7, 11), 11: (8, 9)}}[shape]
    pts, top = {}, min(rows)
    for y, (a, b) in rows.items():
        for x in range(a, b + 1): pts[x, y] = shade(main, 1.35 - 0.2 * (y - top))
    ys = max(rows)
    if shape: pts.update({(x, 10): trim for x in range(rows[10][0], rows[10][1] + 1)}); pts[9, 8] = shade(trim, 1.3)
    edge = {(x + i, y + j) for x, y in pts for i, j in ((-1, 0), (1, 0), (0, -1), (0, 1))} - set(pts)
    pts.update({p: (0, 0, 0) for p in edge if p[0] < 13 and p[1] <= ys + 1})
    return mirrored(pts)
def draw_pendant(main, gem, big):
    chain = shade(main, 1)
    pts = {(14, 9): chain, (17, 9): chain, (15, 10): chain, (16, 10): chain, (15, 11): gem, (16, 11): shade(gem, 1.4), (15, 12): shade(gem, 0.7), (16, 12): gem}
    if big: pts.update({(14, 11): main, (17, 11): main, (14, 12): main, (17, 12): main, (15, 13): main, (16, 13): shade(main, 0.7)})
    return dots(pts)
def fit(im, w, h, cx, top=None, bottom=None):
    """Reduce un dibujo a w x h como mucho, con contorno negro, y lo coloca sobre el muñeco."""
    im = im.crop(im.getbbox()); k = min(w / im.width, h / im.height)
    small = im.resize((max(1, round(im.width * k)), max(1, round(im.height * k))), Image.BOX)
    small = Image.merge("RGBA", (*ImageEnhance.Contrast(ImageEnhance.Color(small.convert("RGB")).enhance(1.5)).enhance(1.3).split(), small.getchannel("A")))
    out = Image.new("RGBA", (T, T)); x0 = round(cx + 0.5 - small.width / 2); y0 = top if top is not None else bottom + 1 - small.height
    on = {}
    for y in range(small.height):
        for x in range(small.width):
            *c, a = small.getpixel((x, y))
            if a > 105 and 0 <= x + x0 < T and 0 <= y + y0 < T: on[x + x0, y + y0] = shade(c, 1.15)
    for x, y in {(x + i, y + j) for x, y in on for i, j in ((-1, 0), (1, 0), (0, -1), (0, 1))} - set(on):
        if 0 <= x < T and 0 <= y < T: out.putpixel((x, y), (0, 0, 0, 255))
    for p, c in on.items(): out.putpixel(p, (*c, 255))
    return out
def upright(im, turn, length, bottom):
    big = im.resize((im.width * 4,) * 2, Image.NEAREST).rotate(turn, Image.NEAREST, expand=True)
    return fit(big, 13, length, 6, bottom=bottom)
# Hacia dónde apunta cada arma de jefe en su icono: grados para ponerla de pie.
TURN = {"scythe": -45, "hadnot_sword": -135, "ossifer_blade": -135, "forge_engine": -135, "golden": -135, "sphinx_dagger": -135, "trident": -135}
TURN.update({"forge_great2": -45, "vault_onehand3": -135, "deep_dagger1": -135, "library_dagger2": -135, "deep_great2": 0})
# Ancho, alto y última fila de lo que se lleva en la cabeza; lo normal es un casco que la tapa entera.
HEADS = {"hadnot_crown": (9, 7, 4), "might_crown": (9, 7, 4), "queen_veil": (14, 14, 13), "khufu_mask": (12, 12, 12), "crypt_head3": (9, 7, 4), "crypt_head4": (12, 6, 4), "desert_head1": (10, 10, 10), "desert_head2": (9, 5, 4), "deep_head3": (10, 5, 4)}
def worn(name, kind, icon, n):
    main, trim = palette(icon)
    if kind == "belt": return draw_belt(main, trim)
    if kind == "shoulders": return draw_shoulders(main, trim, n)
    if kind == "trinket": return draw_pendant(main, trim, n == 2)
    if kind == "ring": return dots({(7, 17): trim, (7, 16): shade(trim, 1.4)})
    if kind == "legs": return tint(tile(player_any("legs", ("pants_l_white", "leg_armour02", "leg_armour01")[n])), main, True)
    if kind == "bracers": return tint(tile(player("bracers", "glove_white")), main, True)
    if kind == "boots": return tint(tile(player("boots", "long_white")), main, True)
    if kind == "head": w, h, b = HEADS.get(name, (10, 10, 10)); return fit(icon, w, h, 15.5, bottom=b)
    if kind == "chest": return fit(icon, 17, 22, 15.5, top=8) if name in ("queen_gown", "crypt_chest4") else fit(icon, 15, 14, 15.5, top=8)
    if kind == "shield": return fit(icon, 11, 13, 25, bottom=24)
    if kind == "pair":
        blade = tile(player("dagger", "scimitar")); out = tint(blade, "#d8304a")
        out.alpha_composite(tint(blade, "#3f8fe8").transpose(Image.FLIP_LEFT_RIGHT)); return out
    length, bottom = {"great": (28, 29), "staff": (28, 29), "onehand": (19, 21), "dagger": (13, 20)}[kind]
    return upright(icon, TURN.get(name, 45), length, bottom)
def player_any(folder, name): return Image.open(SRC / f"player/{folder}/{name}.png").convert("RGBA")

for o in ("base_orc_m", "base_orc_f"): imgs[o] = tint(imgs[o], "#6da33c")  # el orco de Crawl es pardo; aquí son verdes, como su dibujo

BASES = json.loads(subprocess.check_output(["node", "--input-type=module", "-e", f'import {{ BASES }} from "{(ROOT / "js/items.js").as_uri()}"; console.log(JSON.stringify(BASES))']))
order, big = {}, {}
for name, b in BASES.items():
    if name in ("rusty", "tunic"): continue
    kind = b["kind"]
    if b.get("boss"):
        icon = big[name] = clean(Image.open(ICONS / f"{name}.png").convert("RGBA"))
        doll = worn(name, kind, icon, 2)
    elif b.get("quest"): # premios de misión: icono propio de 32x32
        icon = imgs[name] = clean(Image.open(ICONS / f"{name}.png").convert("RGBA"), 6)
        doll = worn(name, kind, icon, 1)
    else:
        i = order[b["dungeon"], kind] = order.get((b["dungeon"], kind), -1) + 1
        specs = ART[b["dungeon"]].get(kind)
        look, _, body = (specs.split("|")[i] if specs else "*").partition(">")
        icon = clean(Image.open(ICONS / f"{name}.png").convert("RGBA"), 6) if look[0] == "*" else tile(load(look, lambda p: SRC / "item" / SHORT[p[0]] / f"{p[2:]}.png"))
        imgs[name] = icon
        # Si el icono es propio, la pieza puesta sale de él; si es de rltiles, tiene su pareja dibujada.
        doll = tile(player(kind, body)) if body and look[0] != "*" else worn(name, kind, icon, i % 3)
    imgs[f"doll_{name}"] = doll
    if kind == "dagger": imgs[f"doll_{name}_off"] = doll.transpose(Image.FLIP_LEFT_RIGHT)
    if kind == "ring": imgs[f"doll_{name}_2"] = doll.transpose(Image.FLIP_LEFT_RIGHT)

BIG_COLS = 10
sheet = Image.new("RGBA", (BIG_COLS * 64, -(-len(big) // BIG_COLS) * 64))
big_pos = {}
for i, (name, im) in enumerate(big.items()):
    big_pos[name] = [i % BIG_COLS, i // BIG_COLS]; sheet.paste(im, (big_pos[name][0] * 64, big_pos[name][1] * 64))

# Los sprites altos van al final, cada uno en dos filas.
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
    for name, k in (("ui_home", 1), ("ui_sword", 1)):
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
sheet.save(ROOT / "img/uniques.png", optimize=True)
big_body = ",\n  ".join(f"{k}: {json.dumps(v)}" for k, v in big_pos.items())
body = ",\n  ".join(f"{k}: {json.dumps(v)}" for k, v in pos.items())
(ROOT / "js/atlas.js").write_text(
    "// Generado por tools/build_atlas.py: no editar a mano. [columna, fila, alto en casillas]\n"
    f"export const TILE = {T};\nexport const ATLAS_COLS = {COLS};\nexport const ATLAS_ROWS = {atlas.height // T};\nexport const ATLAS = {{\n  {body},\n}};\n"
    f"// Iconos de 64x64 de las piezas de jefe, en img/uniques.png: [columna, fila]\nexport const BIG_COLS = {BIG_COLS};\nexport const BIG_ROWS = {sheet.height // 64};\nexport const BIG = {{\n  {big_body},\n}};\n")
print(len(pos), atlas.size)
