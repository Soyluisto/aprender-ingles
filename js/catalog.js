// Las piezas de equipo del juego: qué suelta cada mazmorra y qué guarda cada jefe. Reglas en items.js; dibujos en tools/item_art.py.
// Cada pieza es "Nombre:stat principal". Su id es mazmorra_tipo+número (crypt_head1): añade las nuevas al final para no cambiar los ids.
export const COMMON_DROPS = {
  crypt: {
    head: "Hood of What-If:agi|Skullcap of If-Only:def|Widow's Veil:int|Gravekeeper's Hat:luck",
    shoulders: "Gravedigger's Mantle:def|Bonecage Spaulders:hp|Raven Shoulders:agi",
    chest: "Leather Armour:hp|Shroud of the Third Kind:int|Ribcage Mail:def|Mourning Coat:agi",
    bracers: "Mourner's Gloves:focus|Bone Knuckles:str|Wraps of Regret:int",
    belt: "Shroud Belt:hp|Coffin-Nail Belt:str|Rosary Cord:int",
    legs: "Undertaker's Trousers:agi|Bone Greaves:def|Tattered Leggings:luck",
    boots: "Cryptwalker Boots:agi|Muddy Grave Boots:hp|Silent Pallbearers:focus",
    ring: "Ring of Regret:int|Bone Band:def|Ring of Unlit Candles:focus|Widow's Ring:hp",
    trinket: "Locket of Old Wishes:int|Skull Charm:str|Unlucky Penny:luck",
    onehand: "Conditional Blade:str|Gravestone Mace:hp|Mourning Star:focus",
    dagger: "Unless Dagger:agi|Embalmer's Knife:focus", shield: "Coffin Lid:def|Crypt Warden's Shield:hp",
    great: "Katana of Inversion:str|Sexton's Scythe:focus", staff: "Wishbone Staff:int|Candlelight Staff:luck",
  },
  desert: {
    head: "Nemes of Yesterday:int|Sun-Bleached Turban:agi|Guard's Plumed Helm:str|Sandstorm Hood:focus",
    shoulders: "Sunstone Pauldrons:str|Jackal Shoulders:agi|Mantle of Long Ago:int",
    chest: "Scales of the Perfect Tense:def|Tomb Guard's Mail:hp|Desert Leathers:agi|Priest's Vestment:int",
    bracers: "Bronze Armbands:str|Bandage Wraps:hp|Falconer's Glove:focus",
    belt: "Sash of the Seven Days:luck|Bronze Girdle:def|Waterskin Belt:hp",
    legs: "Dune Trousers:agi|Bronze Greaves:def|Pilgrim's Kilt:luck",
    boots: "Boots of Used-To:focus|Dune Striders:agi|Temple Sandals:int",
    ring: "Ring of the Hours:focus|Ring of the Nile:hp|Sun Signet:str|Ring of Tomorrow:luck",
    trinket: "Scarab of Already:luck|Eye of Noon:focus|Pyramid Pendant:def",
    onehand: "Past Simple Hammer:str|Axe of the Perfect:str|Scimitar of Since:agi",
    dagger: "Sting of the Scorpion:agi|Obelisk Shard:str", shield: "Sundial Shield:def|Royal Tomb Shield:hp",
    great: "Pharaoh's Glaive:str|Halberd of the Hours:focus", staff: "Serpent Staff:int|Staff of the Rising Sun:focus",
  },
  forge: {
    head: "Helm of the Article:def|Smith's Bandana:str|Horned Forge Helm:hp|Goggled Cap:focus",
    shoulders: "Anvil Pauldrons:str|Cinder Shoulders:int|Riveted Spaulders:def",
    chest: "Smith's Ringmail:str|Apron of the Apprentice:luck|Molten Scale:def|Ember Leathers:agi",
    bracers: "Gauntlets of -Ing:str|Heatproof Gloves:hp|Tongs-Bearer's Mitts:focus",
    belt: "Toolbelt of Linkers:str|Chain Belt:def|Bellows Belt:hp",
    legs: "Greaves of Word Order:def|Scorched Trousers:agi|Ironworker's Legs:hp",
    boots: "Ember Boots:hp|Steel Toecaps:def|Slag Stompers:str",
    ring: "Ring of Comparison:str|Red-Hot Ring:int|Iron Band:def|Ring of Quenching:hp",
    trinket: "Spark in a Cage:int|Medal of the Guild:luck|Hammer Charm:str",
    onehand: "Quantifier Blade:str|Hot Iron:int|Journeyman's Axe:hp",
    dagger: "Slag Shiv:str|Tempered Stiletto:focus", shield: "Furnace Door:hp|Rivet Buckler:def",
    great: "The Relative Cleaver:str|Sledge of Common Errors:hp", staff: "Poker of Embers:int|Bellows Rod:hp",
  },
  vault: {
    head: "Visor of Nobody:focus|Informant's Hat:luck|Silent Hood:agi|Winged Helm of Rumour:str",
    shoulders: "Anonymous Epaulettes:luck|Shadow Mantle:agi|Vaultguard Plates:def",
    chest: "Plate of the Passive:def|Spy's Jacket:agi|Coat of Hidden Agents:focus|Silver Hauberk:hp",
    bracers: "Reported Bracers:agi|Forger's Gloves:luck|Vault Gauntlets:def",
    belt: "Causative Sash:focus|Keyring Belt:luck|Belt of Denial:def",
    legs: "Shadow Trousers:agi|Plated Alibi:def|Courtier's Hose:int",
    boots: "Soundless Slippers:agi|Vaultguard Boots:def|Boots Left Behind:luck",
    ring: "Ring of Hearsay:luck|Ring of the Unnamed:agi|Black Signet:str|Mirror Ring:def",
    trinket: "Whisper Locket:agi|Blank Medallion:def|Token of Silence:focus",
    onehand: "Rapier of Short Answers:focus|Sabre of the Subject:agi|Mace of Emphasis:str",
    dagger: "Agentless Blade:agi|Letter Opener:luck", shield: "Shield of No Witnesses:agi|Polished Mirror:def",
    great: "Executioner's Cleft:str|Double-Edged Statement:agi", staff: "Staff of Indirect Speech:int|Sceptre of Orders:str",
  },
  deep: {
    head: "Hat of Perhaps:int|Diver's Helm:hp|Sea-Green Cap:luck|Finned Helm:def",
    shoulders: "Coral Pauldrons:hp|Seaweed Mantle:int|Barnacle Plates:def",
    chest: "Mail of the Modals:hp|Sharkskin Vest:agi|Tidecaller's Coat:int|Nacre Plate:def",
    bracers: "Netmaker's Gloves:luck|Coral Bracers:hp|Cuffs of Evidence:int",
    belt: "Belt of Knots:luck|Anchor Belt:hp|Eelskin Belt:agi",
    legs: "Tidal Greaves:hp|Wader's Trousers:agi|Scaled Leggings:def",
    boots: "Boots of Must:def|Barefoot Charm:luck|Driftwood Clogs:hp",
    ring: "Ring of Deduction:int|Ice Ring:def|Bubble Ring:hp|Ring of the Undertow:agi",
    trinket: "Pearl of Maybe:hp|Crescent Tide:int|Message in a Bottle:luck",
    onehand: "Cutlass of Can't-Be:agi|Coral Club:hp|Harpoon of Proof:str",
    dagger: "Fishbone Knife:agi|Icicle:int", shield: "Turtle Shield:hp|Shield of Reefs:def",
    great: "Glaive of Question Tags:str|Anchor of Certainty:hp", staff: "Driftwood Staff:int|Lighthouse Rod:focus",
  },
  library: {
    head: "Reader's Hat:luck|Scribe's Feather Cap:focus|Professor's Hat:int|Helm of the Index:def",
    shoulders: "Bookbinder's Mantle:int|Vellum Shoulders:luck|Shelf Brackets:def",
    chest: "Scholar's Coat:int|Librarian's Waistcoat:luck|Hardback Cuirass:def|Dust Jacket:agi",
    bracers: "Ink-Stained Cuffs:int|Page-Turner's Gloves:agi|White Archive Gloves:focus",
    belt: "Bookmark Belt:luck|Strap of Satchels:hp|Ribbon of Chapters:int",
    legs: "Footnote Trousers:int|Reading-Room Slacks:focus|Bound Leather Legs:def",
    boots: "Hush Boots:agi|Ladder Climbers:str|Wool Slippers:hp",
    ring: "Ring of Synonyms:luck|Ring of Prefixes:int|Ring of Suffixes:focus|Library Card Ring:hp",
    trinket: "Golden Bookmark:int|Inkdrop Amulet:focus|Wax Seal:def",
    onehand: "Quill Sword:int|Paperweight Mace:hp|Sword of Collocation:str",
    dagger: "Paper Knife:focus|Broken Nib:int", shield: "Encyclopaedia, Volume A:int|Reading-Desk Lid:def",
    great: "The Long Sentence:str|Book-Press Hammer:hp", staff: "Staff of Word Formation:int|Lamp of Late Reading:luck",
  },
  gaze: {
    head: "Cutter's Cap:int|Miner's Candle Hat:luck|Stone-Proof Helm:def|Hood of the Lookaway:agi",
    shoulders: "Pebble Pauldrons:def|Spore Mantle:int|Rockhide Shoulders:hp",
    chest: "Gnome Chain Shirt:def|Tunneller's Jacket:agi|Apron of Many Pockets:luck|Mirror Plate:hp",
    bracers: "Cutter's Gloves:focus|Chisel Guards:str|Lantern Bracers:int",
    belt: "Tool Belt:luck|Rope Belt:agi|Gem Pouch Belt:focus",
    legs: "Crawler Trousers:agi|Slate Greaves:def|Patched Breeches:hp",
    boots: "Soft-Step Boots:agi|Ore Boots:def|Damp Cave Boots:hp",
    ring: "Ring of the Averted Eye:agi|Chip Ring:luck|Amethyst Band:int|Stone Ring:def",
    trinket: "Lucky Pebble:luck|Pocket Mirror:def|Glow Cap Charm:int",
    onehand: "Gnome Hammer-Blade:str|Pry Sword:agi|Crystal Mace:str",
    dagger: "Cutting Knife:agi|Lens Pick:focus",
    shield: "Polished Buckler:def|Door of a Small House:hp",
    great: "Tunnel Glaive:str|Two-Ended Pick:str",
    staff: "Cap-Wood Staff:int|Lamp Staff:int",
  },
};
// Lo que solo suelta cada jefe: tres épicas y dos legendarias. [id, nombre, tipo, stat principal, efecto]
export const UNIQUES = {
  boss_asmodeus: [
    ["scythe", "Scythe of Lost Words", "great", "str", { heal: 2 }], ["hadnot_ring", "Signet of the Unsaid", "ring", "int", { spell: 1.2 }], ["hadnot_boots", "Too-Late Boots", "boots", "agi", { dodge: 4 }],
    ["hadnot_crown", "Crown of Unlived Lives", "head", "int", { spell: 1.3, dodge: 5 }], ["hadnot_sword", "Had-I-Known", "onehand", "str", { dmg: 1.2, crit: 1 }]],
  boss_dragon: [
    ["dragon", "Third Conditional Armour", "chest", "hp", { taken: 0.9 }], ["ossifer_shield", "If-Only Bulwark", "shield", "def", { heal: 1 }], ["ossifer_claws", "Wishbone Claws", "bracers", "str", { dmg: 1.08 }],
    ["ossifer_helm", "Skull of the Would-Be King", "head", "hp", { heal: 2, taken: 0.9 }], ["ossifer_blade", "Dragonbone Regret", "great", "str", { dmg: 1.2, xp: 3 }]],
  boss_khufu: [
    ["khufu_legs", "Wrappings of Has-Been", "legs", "hp", { heal: 1 }], ["khufu_staff", "Crook of Three Thousand Years", "staff", "int", { cast: 1.35 }], ["khufu_ring", "Ring of the First Dynasty", "ring", "str", { xp: 3 }],
    ["khufu_mask", "Mask of the Eternal Present", "head", "def", { taken: 0.88, xp: 5 }], ["khufu_mail", "Golden Sarcophagus", "chest", "def", { taken: 0.85, heal: 2 }]],
  boss_hours: [
    ["hours_ring", "Ring of Not Yet", "ring", "agi", { dodge: 4 }], ["hours_dagger", "The Second Hand", "dagger", "focus", { mana: 1.15 }], ["hours_belt", "Belt of Borrowed Time", "belt", "hp", { taken: 0.92 }],
    ["hours_glass", "The Last Minute", "trinket", "luck", { mana: 1.3, dodge: 5 }], ["hours_scythe", "By the Time You Read This", "great", "focus", { crit: 1, dmg: 1.15 }]],
  boss_forge: [
    ["forge_maul", "Maul of Stop Doing", "great", "str", { dmg: 1.12 }], ["forge_girdle", "Girdle of the Furnace", "belt", "hp", { taken: 0.92 }], ["forge_boots", "Boots That Remember Burning", "boots", "str", { dmg: 1.08 }],
    ["forge_engine", "The Thermic Infinitive", "onehand", "str", { dmg: 1.2, spell: 1.2 }], ["forge_heart", "Heart of the Forge", "trinket", "hp", { heal: 3, spell: 1.2 }]],
  boss_iron: [
    ["iron_shoulders", "Chains of Clauses", "shoulders", "def", { taken: 0.92 }], ["iron_shield", "The Relative Wall", "shield", "def", { ward: true }], ["iron_legs", "Legs Which Never Bend", "legs", "def", { taken: 0.94 }],
    ["iron_gauntlets", "Hands of the Grammarian", "bracers", "str", { dmg: 1.12, crit: 1 }], ["iron_helm", "Whose Helm Is This?", "head", "def", { taken: 0.88, ward: true }]],
  boss_faceless: [
    ["golden", "Blade of the Subjunctive", "great", "str", { dmg: 1.1 }], ["queen_boots", "Steps Not Taken", "boots", "agi", { dodge: 4 }], ["queen_ring", "Ring Given by No One", "ring", "luck", { xp: 3 }],
    ["queen_veil", "Veil of the Faceless", "head", "agi", { taken: 0.88, dodge: 6 }], ["queen_gown", "Gown of the Forgotten Queen", "chest", "agi", { dodge: 6, spell: 1.2 }]],
  boss_voice: [
    ["staff", "Orator's Staff", "staff", "int", { cast: 1.35 }], ["voice_trinket", "Echo on a Chain", "trinket", "int", { spell: 1.2 }], ["voice_belt", "Belt of Borrowed Quotes", "belt", "luck", { mana: 1.15 }],
    ["voice_blades", "He Said, She Said", "pair", "agi", { dmg: 1.15, mana: 1.25 }], ["voice_mantle", "Mantle of a Thousand Voices", "shoulders", "int", { cast: 1.3, mana: 1.2 }]],
  boss_sphinx: [
    ["sphinx_claws", "Claws of Can't-Have", "bracers", "str", { crit: 1 }], ["crystal", "Crystal Clarity", "chest", "def", { taken: 0.9 }], ["sphinx_legs", "Haunches of the Sphinx", "legs", "agi", { dodge: 4 }],
    ["sphinx_ring", "The Riddle", "ring", "int", { cast: 1.3, spell: 1.25 }], ["sphinx_dagger", "The Only Possible Answer", "dagger", "focus", { crit: 1, dmg: 1.12 }]],
  boss_might: [
    ["might_crown", "Drowned Crown", "head", "int", { mana: 1.15 }], ["might_belt", "The Tide That Might Turn", "belt", "hp", { heal: 1 }], ["might_trident", "Trident of the Deep Doubt", "onehand", "str", { spell: 1.2 }],
    ["might_staff", "Eye of the Oracle", "staff", "int", { mana: 1.3, spell: 1.3 }], ["might_shield", "Shell of the World Turtle", "shield", "hp", { taken: 0.85, ward: true }]],
  boss_archivist: [
    ["trident", "Pen of Collocations", "onehand", "int", { xp: 3 }], ["archivist_mantle", "Mantle of Other Words", "shoulders", "int", { spell: 1.15 }], ["archivist_ring", "Ring of Fine Print", "ring", "focus", { crit: 1 }],
    ["archivist_book", "The Unabridged", "shield", "int", { ward: true, cast: 1.3, xp: 5 }], ["archivist_staff", "The Last Word", "staff", "int", { cast: 1.5, spell: 1.25 }]],
  boss_idiom: [
    ["shadowplate", "Armour of Quiet Shadows", "chest", "agi", { heal: 1 }], ["idiom_boots", "Cold Feet", "boots", "agi", { dodge: 4 }], ["idiom_shoulders", "Chip on the Shoulder", "shoulders", "str", { dmg: 1.08 }],
    ["idiom_legs", "Break a Leg", "legs", "luck", { dmg: 1.12, heal: 2 }], ["idiom_axe", "Axe to Grind", "great", "str", { dmg: 1.25, heal: 2 }]],
  // jefes de las zonas del mundo (world-data.js)
  boss_ummora: [
    ["ummora_bucket", "The Bucket That Came Back", "head", "def", { taken: 0.92 }], ["ummora_belt", "Belt of the Last Two Days", "belt", "hp", { heal: 1 }], ["ummora_ring", "Ring of the Well Rim", "ring", "int", { spell: 1.2 }],
    ["ummora_chest", "Cuirass of the Long Thirst", "chest", "hp", { taken: 0.86, heal: 2 }], ["ummora_fang", "Lullaby's End", "great", "str", { dmg: 1.2, cast: 1.25 }]],
  boss_garner: [
    ["garner_ring", "Ring of the Second Helping", "ring", "luck", { xp: 3 }], ["garner_belt", "Belt of Nine and One", "belt", "hp", { heal: 1 }], ["garner_mantle", "Mantle of Unpaid Harvests", "shoulders", "int", { cast: 1.15 }],
    ["garner_crown", "The Empty Chair's Guest", "head", "def", { taken: 0.88, heal: 2 }], ["garner_sickle", "Enough", "onehand", "str", { dmg: 1.2, crit: 1 }]],
  boss_candlemaw: [
    ["maw_belt", "Belt of the Last Anchor", "belt", "def", { taken: 0.92 }], ["maw_boots", "Boots of the Deep End", "boots", "agi", { dodge: 4 }], ["maw_shield", "The Hull It Didn't Finish", "shield", "def", { ward: true }],
    ["maw_lamp", "A Window in the Dark", "trinket", "int", { cast: 1.3, mana: 1.2 }], ["maw_harpoon", "One Bite Too Many", "great", "str", { dmg: 1.2, heal: 2 }]],
  boss_poorly: [
    ["poorly_ring", "Ring of the Third Relapse", "ring", "hp", {"heal": 1}], ["poorly_belt", "Belt of Loosened Rules", "belt", "def", {"taken": 0.92}],
    ["poorly_cap", "The Patient's Nightcap", "head", "int", {"mana": 1.15}], ["poorly_bell", "What the Doctor Found", "trinket", "hp", {"heal": 3, "spell": 1.2}],
    ["poorly_mace", "Take Twice Daily", "onehand", "str", {"dmg": 1.2, "heal": 2}]],
  boss_hearken: [
    ["hearken_beard", "Three Hundred Winters' Beard", "shoulders", "def", {"taken": 0.92}], ["hearken_ring", "Somebody Else's Summer", "ring", "focus", {"xp": 3}],
    ["hearken_boots", "Boots That Have Never Left", "boots", "hp", {"heal": 1}], ["hearken_heart", "A Thousand Borrowed Lives", "trinket", "int", {"heal": 2, "mana": 1.25}],
    ["hearken_staff", "Tell Me Another", "staff", "int", {"cast": 1.4, "xp": 5}]],
  boss_makeroom: [
    ["makeroom_belt", "Belt of One More Room", "belt", "hp", {"heal": 1}], ["makeroom_ring", "Ring with a Light On", "ring", "luck", {"xp": 3}],
    ["makeroom_legs", "Legs of the Foundations", "legs", "def", {"taken": 0.94}], ["makeroom_shield", "The Door Is Always Open", "shield", "hp", {"taken": 0.86, "ward": true}],
    ["makeroom_mace", "A Roof over Your Head", "great", "str", {"dmg": 1.25, "heal": 1}]],
  boss_oatbreaker: [
    ["oat_bridle", "The Bridle Nobody Holds", "belt", "str", {"dmg": 1.08}], ["oat_boots", "Boots of the Charge", "boots", "agi", {"dodge": 4}],
    ["oat_pauldrons", "Pauldrons of the Burning Mane", "shoulders", "str", {"crit": 1}], ["oat_helm", "The Marshal Who Wasn't There", "head", "def", {"taken": 0.88, "dodge": 4}],
    ["oat_sword", "You Said That You Would", "great", "str", {"dmg": 1.2, "boss": 0.88}]],
  boss_encore: [
    ["encore_gloves", "The Slow Applause", "bracers", "int", {"cast": 1.15}], ["encore_belt", "Belt of the Front Row", "belt", "luck", {"xp": 3}],
    ["encore_shoes", "Shoes for Leaving Early", "boots", "agi", {"dodge": 4}], ["encore_hat", "The Unforgettable Hat", "head", "luck", {"xp": 5, "spell": 1.25}],
    ["encore_cane", "One More Time", "staff", "int", {"cast": 1.4, "mana": 1.2}]],
  boss_ottomaq: [
    ["otto_gloves", "Hands That Dug the Lakes", "bracers", "str", {"dmg": 1.08}], ["otto_ring", "Ring of Nine Thousand Steps", "ring", "agi", {"dodge": 3}],
    ["otto_belt", "Belt of Small Orders", "belt", "int", {"spell": 1.12}], ["otto_chest", "The Top of the Pyramid", "chest", "def", {"taken": 0.86, "heal": 1}],
    ["otto_shovel", "Do Not Dig", "great", "str", {"dmg": 1.25, "ward": true}]],
  boss_shareholder: [
    ["share_boots", "Boots of the Quiet Majority", "boots", "agi", {"dodge": 4}], ["share_belt", "Silken Dividend", "belt", "luck", {"xp": 3}],
    ["share_ring", "The Controlling Interest", "ring", "focus", {"crit": 1}], ["share_cloak", "Mantle of Perfect Silence", "shoulders", "def", {"taken": 0.88, "dodge": 4}],
    ["share_dagger", "The Final Notice", "dagger", "agi", {"dmg": 1.2, "crit": 1}]],
  boss_crake: [
    ["crake_tag", "Number Forty-One", "trinket", "focus", {"xp": 3}], ["crake_gloves", "Gloves for Other People's Pockets", "bracers", "luck", {"crit": 1}],
    ["crake_belt", "Belt of Small Secrets", "belt", "int", {"spell": 1.12}], ["crake_coat", "The Coat Nobody Came Back For", "chest", "hp", {"taken": 0.88, "dodge": 4}],
    ["crake_needle", "A Stitch in the Dark", "dagger", "agi", {"dmg": 1.18, "crit": 2}]],
  boss_everard: [
    ["everard_ring", "A Promise With a Hole in It", "ring", "luck", {"crit": 1}], ["everard_boots", "Boots Nobody Looked At", "boots", "agi", {"dodge": 3}],
    ["everard_crown", "Crown of the Evergreen", "head", "int", {"spell": 1.14}], ["everard_coat", "The Coat of Borrowed Leaves", "chest", "hp", {"taken": 0.88, "xp": 3}],
    ["everard_broom", "The Sweeper's Other Broom", "great", "str", {"dmg": 1.2, "crit": 1}]],
  boss_everaloft: [
    ["ever_ring", "The Last Link", "ring", "focus", {"xp": 3}], ["ever_belt", "Belt of Dropped Ballast", "belt", "hp", {"taken": 0.93}],
    ["ever_helm", "Helm of the High Cold", "head", "def", {"taken": 0.92}], ["ever_legs", "Stormscale Trousers", "legs", "agi", {"dodge": 4, "crit": 1}],
    ["ever_spear", "What Came Down", "great", "str", {"dmg": 1.2, "crit": 1}]],
  boss_ogon: [
    ["ogon_trinket", "A Very Small Warning", "trinket", "focus", {"xp": 3}], ["ogon_belt", "The Rope That Rang", "belt", "str", {"dmg": 1.08}],
    ["ogon_helm", "Helm of the Ninth Night", "head", "def", {"taken": 0.92}], ["ogon_chest", "Three Hundred Years of Bronze", "chest", "hp", {"taken": 0.87}],
    ["ogon_club", "The Missing Tongue", "great", "str", {"dmg": 1.21, "crit": 1}]],
  boss_copy: [
    ["copy_tag", "Label Number Forty", "trinket", "focus", {"xp": 4}], ["copy_gloves", "Hands That Were Lent", "bracers", "luck", {"crit": 2}],
    ["copy_helm", "Crown of the Fair Copy", "head", "int", {"spell": 1.14}], ["copy_coat", "The Director's Other Coat", "chest", "hp", {"taken": 0.88, "heal": 1}],
    ["copy_pen", "Twenty Times the Same Line", "staff", "int", {"cast": 1.35, "mana": 1.1}]],
  boss_hrodda: [
    ["hrodda_level", "The Honest Bubble", "trinket", "focus", {"xp": 4}], ["hrodda_boots", "Boots That Leave It Flat", "boots", "def", {"taken": 0.93}],
    ["hrodda_helm", "Helm of the Last Survey", "head", "hp", {"taken": 0.92}], ["hrodda_coat", "A Coat Without a Crease", "chest", "def", {"taken": 0.86}],
    ["hrodda_mallet", "The Final Correction", "great", "str", {"dmg": 1.23, "crit": 1}]],
  boss_ocelline: [
    ["ocel_ring", "The Note She Stole", "ring", "int", {"mana": 1.2}], ["ocel_crown", "The Borrowed Crown", "head", "luck", {"crit": 2}],
    ["ocel_mantle", "Mantle of a Thousand Eyes", "shoulders", "agi", {"dodge": 4}], ["ocel_chest", "Wax and Good Manners", "chest", "hp", {"taken": 0.87}],
    ["ocel_wand", "Why Not Stop?", "onehand", "int", {"spell": 1.2, "crit": 1}]],
  boss_residuum: [
    ["resi_label", "Unclaimed Since Tuesday", "trinket", "focus", {"xp": 4}], ["resi_ring", "A Key to Somebody's Door", "ring", "luck", {"crit": 2}],
    ["resi_helm", "The Light Left On", "head", "int", {"spell": 1.14}], ["resi_chest", "A Cell With a View", "chest", "def", {"taken": 0.85}],
    ["resi_keys", "Four Hundred Front Doors", "onehand", "agi", {"dmg": 1.22, "crit": 1}]],
  boss_pentimento: [
    ["pent_ring", "First Coat", "ring", "hp", {"taken": 0.95}], ["pent_belt", "Belt of Second Thoughts", "belt", "focus", {"xp": 4}],
    ["pent_mask", "The Better Half", "head", "luck", {"crit": 2}], ["pent_dress", "A Robe Left for Tomorrow", "chest", "int", {"spell": 1.15, "taken": 0.93}],
    ["pent_knife", "What Was Underneath", "dagger", "agi", {"dmg": 1.23, "crit": 2}]],
  boss_lonemark: [
    ["lone_eye", "Eleven Years of Light", "trinket", "focus", {"xp": 5}], ["lone_boots", "Boots of the Long Fall", "boots", "agi", {"dodge": 5}],
    ["lone_crown", "Crown of Wrong Predictions", "head", "int", {"spell": 1.17, "mana": 1.1}], ["lone_chest", "What the Sky Dropped", "chest", "hp", {"taken": 0.84, "heal": 1}],
    ["lone_sword", "The Second Star", "great", "str", {"dmg": 1.28, "crit": 2}]],
  boss_gazer: [
    ["gazer_boots", "Boots That Never Stay", "boots", "agi", { dodge: 4 }], ["gazer_mantle", "Mantle of Closed Eyes", "shoulders", "int", { cast: 1.3 }], ["gazer_ring", "The Last Blink", "ring", "focus", { crit: 1 }],
    ["gazer_mail", "Hide of the Collector", "chest", "def", { taken: 0.88 }], ["gazer_staff", "Staff of the Unblinking", "staff", "int", { spell: 1.3, mana: 1.2 }]],
  boss_cutter: [
    ["cutter_belt", "Belt of Fine Tools", "belt", "luck", { mana: 1.15 }], ["cutter_gloves", "Odran's Steady Hands", "bracers", "focus", { crit: 1 }], ["cutter_helm", "Jeweller's Lens", "head", "int", { cast: 1.3 }],
    ["cutter_shield", "The Perfect Facet", "shield", "def", { taken: 0.85, ward: true }], ["cutter_hammer", "Hammer of the Last Cut", "onehand", "str", { dmg: 1.15 }]],
};
/** Premios de las misiones de cada zona: [id, nombre, tipo, stat, rareza, poder]. */
export const QUEST_GEAR = {
  mogun: [
    ["mogun_boots", "Goatherd's Stubborn Boots", "boots", "hp", "uncommon"], ["mogun_ring", "Ring of the Honest Debt", "ring", "luck", "rare"],
    ["mogun_bead", "Witness's Bead", "trinket", "focus", "rare"], ["mogun_shield", "Wellkeeper's Bronze Shield", "shield", "def", "epic", { ward: true }]],
  tenth: [
    ["tenth_vest", "Quilted Strawguard", "chest", "hp", "uncommon"], ["tenth_ladle", "Ladle of Second Helpings", "onehand", "str", "uncommon"],
    ["tenth_ring", "Fair-Weight Ring", "ring", "focus", "rare"], ["tenth_staff", "The Last Sheaf", "staff", "int", "epic", { cast: 1.3 }]],
  isles: [
    ["isles_charm", "Tidebell Charm", "trinket", "luck", "uncommon"], ["isles_coat", "Nevermind Greatcoat", "chest", "agi", "rare"],
    ["isles_ring", "Chartmaker's Ring", "ring", "int", "rare"], ["isles_blade", "Saltglass, the Strait Opener", "great", "str", "epic", { dmg: 1.12 }]],
  knee: [
    ["knee_belt", "Mender's Bottle Belt", "belt", "hp", "uncommon"], ["knee_boots", "Sprott's Unasked-For Boots", "boots", "agi", "uncommon"],
    ["knee_ring", "Ring of the Second Opinion", "ring", "focus", "rare"], ["knee_staff", "Thrush's Bedside Manner", "staff", "int", "epic", {"heal": 2}]],
  fjord: [
    ["fjord_compass", "Pathfinder's Bone Compass", "trinket", "focus", "uncommon"], ["fjord_mittens", "Long Night Mittens", "bracers", "hp", "uncommon"],
    ["fjord_hood", "Keeper's Storm Hood", "head", "def", "rare"], ["fjord_harpoon", "Oathkeeper's Harpoon", "great", "str", "epic", {"dmg": 1.12}]],
  gill: [
    ["gill_boots", "Surveyor's Mudproof Boots", "boots", "agi", "uncommon"], ["gill_bracers", "Waxguard Bracers", "bracers", "def", "uncommon"],
    ["gill_ring", "Ring of the Second Impression", "ring", "focus", "rare"], ["gill_mantle", "Mantle of the Deep Hollow", "shoulders", "hp", "epic", {"taken": 0.92}]],
  steppe: [
    ["steppe_belt", "Twin-Knot Belt", "belt", "hp", "uncommon"], ["steppe_boots", "Long Ride Boots", "boots", "agi", "rare"],
    ["steppe_ring", "Reed-Rider's Ring", "ring", "int", "rare"], ["steppe_lance", "Lance of the Kept Word", "great", "str", "epic", {"dmg": 1.12}]],
  fair: [
    ["fair_ring", "Ring-Tosser's Band", "ring", "luck", "uncommon"], ["fair_slippers", "Netless Walker's Slippers", "boots", "agi", "rare"],
    ["fair_stub", "Seat Thirteen Stub", "trinket", "focus", "rare"], ["fair_mantle", "Mantle of the Settled Debt", "shoulders", "def", "epic", {"taken": 0.92}]],
  omek: [
    ["omek_boots", "Dry-Season Boots", "boots", "agi", "uncommon"], ["omek_band", "Stairwarden's Headband", "head", "int", "rare"],
    ["omek_ladle", "Ladle of Plain Speaking", "trinket", "focus", "rare"], ["omek_staff", "Last Word of Omekutal", "staff", "int", "epic", {"cast": 1.15}]],
  skar: [
    ["skar_helm", "Refuge Nine Helmet", "head", "def", "rare"], ["skar_bracers", "Brakeman's Bracers", "bracers", "str", "uncommon"],
    ["skar_ring", "Frayed Cable Ring", "ring", "luck", "rare"], ["skar_maul", "Queen Vein Maul", "great", "str", "epic", {"dmg": 1.12}]],
  umber: [
    ["umber_boots", "Softstep Boots", "boots", "agi", "uncommon"], ["umber_pin", "Locke's Lamp Pin", "trinket", "focus", "rare"],
    ["umber_gavel", "Tidebell Gavel", "onehand", "str", "rare"], ["umber_pole", "Lamplighter's Last Pole", "staff", "int", "epic", {"cast": 1.15}]],
  russet: [
    ["russet_ring", "Ring of the Loose Clause", "ring", "luck", "uncommon"], ["russet_boots", "Boots of the Contrary River", "boots", "agi", "rare"],
    ["russet_cuffs", "Cuffs of Polite Suspicion", "bracers", "focus", "rare"], ["russet_letter", "The Letter of the Law", "great", "str", "epic", {"crit": 3}]],
  harrow: [
    ["harrow_belt", "Margery's Rivet Belt", "belt", "def", "rare"], ["harrow_pendant", "Stormglass Pendant", "trinket", "int", "rare"],
    ["harrow_bracers", "Signaller's Bracers", "bracers", "agi", "rare"], ["harrow_mantle", "Everhold Mantle", "shoulders", "hp", "epic", {"dodge": 3}]],
  kasumine: [
    ["kasumine_bracers", "Bracers of the Unshot Arrow", "bracers", "agi", "rare"], ["kasumine_charm", "Foxfire Charm", "trinket", "luck", "rare"],
    ["kasumine_ring", "Ring of Kind Regards", "ring", "int", "rare"], ["kasumine_mantle", "Mantle of the Ninth Night", "shoulders", "def", "epic", {"xp": 4}]],
  ommery: [
    ["ommery_sash", "Ward Sister's Sash", "belt", "hp", "uncommon"], ["ommery_dibber", "Nettie's Quiet Dibber", "dagger", "agi", "rare"],
    ["ommery_cuffs", "Blotting-Paper Cuffs", "bracers", "int", "rare"], ["ommery_staff", "Evergreen Grafting Staff", "staff", "int", "epic", {"heal": 2}]],
  haldrun: [
    ["haldrun_mantle", "Moot-Caller's Mantle", "shoulders", "luck", "uncommon"], ["haldrun_grips", "Windlass Grips", "bracers", "str", "rare"],
    ["haldrun_belt", "Oskmar's Thumb Ring", "belt", "hp", "rare"], ["haldrun_breaker", "Cornice Breaker", "great", "str", "epic", {"crit": 3}]],
  ozmerell: [
    ["ozme_pauldrons", "Combe's Smoked Pauldrons", "shoulders", "def", "uncommon"], ["ozme_ring", "Ring of the Reluctant Heir", "ring", "luck", "rare"],
    ["ozme_seal", "The Blotted Seal", "trinket", "focus", "rare"], ["ozme_maul", "Humbreaker, the Unpersuaded Maul", "great", "str", "epic", {"dmg": 1.1}]],
  ombrel: [
    ["ombrel_lid", "Posset's Spare Lid", "shield", "def", "rare"], ["ombrel_boots", "Lineman's Rubber Boots", "boots", "agi", "rare"],
    ["ombrel_loupe", "Corrector's Loupe", "trinket", "focus", "rare"], ["ombrel_clause", "The Final Clause", "great", "int", "epic", {"spell": 1.12}]],
  tarrow: [
    ["tarrow_bracers", "Frame-Joiner's Bracers", "bracers", "def", "rare"], ["tarrow_mantle", "Skyprimer's Mantle", "shoulders", "int", "rare"],
    ["tarrow_loupe", "Connoisseur's Loupe", "trinket", "luck", "rare"], ["tarrow_brush", "The Last Brushstroke", "staff", "int", "epic", {"cast": 1.2}]],
  orrow: [
    ["orrow_belt", "Crane's Counterweight", "belt", "str", "rare"], ["orrow_boots", "Last Cart Boots", "boots", "hp", "rare"],
    ["orrow_ring", "Ring of Honest Doubt", "ring", "focus", "rare"], ["orrow_staff", "Staff of the Second Star", "staff", "int", "epic", {"cast": 1.25}]],
};
/** Piezas de antes de que hubiera catálogo, para convertir las partidas guardadas. */
export const LEGACY = {
  hammer: "desert_onehand1", axe: "desert_onehand2", rapier: "vault_onehand1", katana: "crypt_great1", leather: "crypt_chest1",
  robe: "library_chest1", mail: "deep_chest1", plate: "vault_chest1",
};
