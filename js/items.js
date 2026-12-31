// Catálogo de equipo y reglas de las stats (sin DOM). Lo usan el combate (rpg.js) y las pantallas (adventure.js).
import { COMMON_DROPS, QUEST_GEAR, UNIQUES } from "./catalog.js";
export { UNIQUES };

// ---------------------------------------------------------------- stats
// unit = lo que da una tirada de stat en una pieza común de nivel 1.
export const STATS = {
  hp: { name: "Health", icon: "❤️", unit: 3, desc: "How much damage you can take." },
  str: { name: "Strength", icon: "⚔️", unit: 0.8, desc: "Damage of every right answer." },
  int: { name: "Intelligence", icon: "🔮", unit: 0.8, desc: "Damage of your spell." },
  agi: { name: "Agility", icon: "💨", unit: 1, desc: "Chance to dodge when you miss, up to 30%." },
  def: { name: "Defence", icon: "🛡️", unit: 1, desc: "Less damage from every hit, up to 50%." },
  focus: { name: "Focus", icon: "🎯", unit: 2.5, desc: "Stronger critical hits." },
  luck: { name: "Luck", icon: "🍀", unit: 2, desc: "Better chance of rare gear." },
};
const KEYS = Object.keys(STATS);
/** Cuánto vale una stat a cada nivel. Los porcentajes se calculan contra esto: el equipo viejo se va quedando corto. */
export const growth = (level) => 1 + 0.08 * (level - 1);
export const MAX_DODGE = 30, MAX_BLOCK = 50;

// ---------------------------------------------------------------- piezas
export const RARITY = {
  common: { name: "Common", stats: 1, mult: 1, shards: 1 }, uncommon: { name: "Uncommon", stats: 2, mult: 1.15, shards: 2 },
  rare: { name: "Rare", stats: 3, mult: 1.3, shards: 4 }, epic: { name: "Epic", stats: 4, mult: 1.5, shards: 9 },
  legendary: { name: "Legendary", stats: 5, mult: 1.75, shards: 20 },
};
const RANKED = Object.keys(RARITY);
// Huecos del personaje. En "main" y "off" cabe más de un tipo (ver KINDS).
export const SLOTS = {
  head: "Head", shoulders: "Shoulders", chest: "Chest", bracers: "Bracers", belt: "Belt", legs: "Trousers", boots: "Boots",
  trinket: "Trinket", ring1: "Ring", ring2: "Ring", main: "Main hand", off: "Off hand",
};
// main = cuánto pesa la stat principal; both = ocupa las dos manos.
export const KINDS = {
  ...Object.fromEntries(["head", "shoulders", "bracers", "belt", "legs", "boots", "trinket"].map((k) => [k, { name: SLOTS[k], slots: [k], main: 1 }])),
  chest: { name: "Chest", slots: ["chest"], main: 1.5 }, ring: { name: "Ring", slots: ["ring1", "ring2"], main: 1 },
  onehand: { name: "One-handed weapon", slots: ["main"], main: 2 }, dagger: { name: "Dagger", slots: ["main", "off"], main: 1.5 },
  shield: { name: "Shield", slots: ["off"], main: 2 }, great: { name: "Two-handed weapon", slots: ["main"], main: 3.2, both: true },
  staff: { name: "Staff", slots: ["main"], main: 3.2, both: true }, pair: { name: "Twin blades", slots: ["main"], main: 3.2, both: true },
};
// Estilo de combate según lo que llevas en las manos. spell = fuerza del hechizo sobre la Inteligencia.
export const STYLES = {
  great: { name: "Warrior", desc: "Your hits do 15% more damage.", dmg: 1.15, form: "Quake", spell: 2.2, extra: "It hits hard." },
  staff: { name: "Mage", desc: "+35% damage with your own sentences and 20% more mana.", cast: 1.35, mana: 1.2, form: "Storm", spell: 3, extra: "The strongest spell." },
  daggers: { name: "Assassin", desc: "Critical hits come one answer sooner.", crit: 1, form: "Flurry", spell: 1.6, extra: "Your next right answer is critical." },
  shield: { name: "Guardian", desc: "Blocks the first hit of every fight.", guard: true, form: "Aegis", spell: 1.5, heal: 0.15, extra: "It also restores 15% of your health." },
  single: { name: "Duellist", desc: "One weapon and a free hand: 10% more mana.", mana: 1.1, form: "Bolt", spell: 2, extra: "Quick and simple." },
};

/** Lo que suelta cada mazmorra, ya con id: { crypt: [[id, nombre, tipo, stat], …] }. */
export const DROPS = Object.fromEntries(Object.entries(COMMON_DROPS).map(([d, kinds]) => [d,
  Object.entries(kinds).flatMap(([kind, list]) => list.split("|").map((row, i) => [`${d}_${kind}${i + 1}`, row.slice(0, row.lastIndexOf(":")), kind, row.slice(row.lastIndexOf(":") + 1)]))]));
const LEGENDARIES = 2; // las últimas de cada jefe
const STARTERS = [["rusty", "Rusty Sword", "onehand", "str"], ["tunic", "Travel Tunic", "chest", "hp"]];
/** Todas las piezas: { id: { name, kind, main, perk, rarity, dungeon | boss | quest } }. */
export const BASES = {};
const addBase = ([id, name, kind, main, perk], from) => { BASES[id] = { name, kind, main, perk, ...from }; };
STARTERS.forEach((b) => addBase(b, { rarity: "common" }));
// En cada tipo la primera pieza es la más sencilla y la última la más trabajada, y su rareza va con el dibujo.
const TIERS = { 4: ["common", "uncommon", "rare", "rare"], 3: ["common", "uncommon", "rare"], dagger: ["common", "rare"], staff: ["common", "rare"], shield: ["uncommon", "rare"], great: ["uncommon", "rare"] };
for (const dungeon in DROPS) DROPS[dungeon].forEach((b, _, all) => {
  const same = all.filter((x) => x[2] === b[2]);
  addBase(b, { dungeon, rarity: (TIERS[b[2]] || TIERS[same.length])[same.indexOf(b)] });
});
for (const boss in UNIQUES) UNIQUES[boss].forEach((b, i, a) => addBase(b, { boss, rarity: i >= a.length - LEGENDARIES ? "legendary" : "epic" }));
for (const quest in QUEST_GEAR) QUEST_GEAR[quest].forEach(([id, name, kind, main, rarity, perk]) => addBase([id, name, kind, main, perk], { quest, rarity }));

const PERKS = {
  dmg: (v) => `+${pct(v)}% damage`, spell: (v) => `+${pct(v)}% spell damage`, cast: (v) => `+${pct(v)}% damage with your own sentences`, mana: (v) => `+${pct(v)}% mana`,
  taken: (v) => `${-pct(v)}% less damage taken`, boss: (v) => `Bosses start with ${-pct(v)}% less health`, heal: (v) => `+${v} health per right answer`, xp: (v) => `+${v} XP per right answer`,
  crit: () => "Critical hits come one answer sooner", dodge: (v) => `+${v}% dodge`, ward: () => "You enter every dungeon with a rune shield",
};
const pct = (v) => Math.round((v - 1) * 100);
export const perkText = (perk) => Object.entries(perk || {}).map(([k, v]) => PERKS[k](v)).join(", ");

// ---------------------------------------------------------------- botín
// Probabilidad de equipo y reparto de rarezas. Las épicas y legendarias son cosa de los jefes.
export const LOOT = {
  foe: { chance: 0.15, odds: { common: 60, uncommon: 28, rare: 12 } },
  elite: { chance: 0.25, odds: { common: 45, uncommon: 35, rare: 20 } },
  chest: { chance: 1, odds: { common: 45, uncommon: 35, rare: 20 } },
  boss: { chance: 1, odds: { uncommon: 40, rare: 40, epic: 17, legendary: 3 } },
  trueBoss: { chance: 1, odds: { uncommon: 20, rare: 45, epic: 29, legendary: 6 } },
};
// La segunda pieza de un jefe depende de lo larga que sea la mazmorra (LENGTHS en rpg.js); con fatality es segura.
export const PITY = { epic: 8, legendary: 30 }; // jefes seguidos sin ver una hasta que cae seguro
const roll = (list, weight, rnd) => { let r = rnd() * list.reduce((s, x) => s + weight(x), 0); return list.find((x) => (r -= weight(x)) < 0) ?? list.at(-1); };

/** Bono de Suerte: 1.2 = un 20 % más de probabilidad relativa de rara o mejor. */
export function rollRarity(source, luck, rnd, twice = false) {
  const { odds } = LOOT[source], one = () => roll(Object.keys(odds), (r) => odds[r] * (RANKED.indexOf(r) >= 2 ? luck : 1), rnd);
  const a = one(), b = twice ? one() : a;
  return RANKED.indexOf(b) > RANKED.indexOf(a) ? b : a;
}
/** Pieza que corresponde a una rareza: de la mazmorra o, si es épica o legendaria, del jefe. fav = tipos que aún no tienes. */
export function pickBase(rarity, dungeon, boss, rnd, fav = () => false) {
  const from = RANKED.indexOf(rarity) >= RANKED.indexOf("epic") ? UNIQUES[boss] : DROPS[dungeon];
  return roll(from.filter(([id]) => BASES[id].rarity === rarity), (b) => (fav(b[2], b[0]) ? 2 : 1), rnd)[0];
}
const amount = (stat, level, rarity, weight, luck) => Math.max(1, Math.round(STATS[stat].unit * RARITY[rarity].mult * weight * growth(level) * luck));
/** Pieza nueva: { base, rarity, level, stats, plus }. */
export function makeItem(base, rarity, level, rnd) {
  const { kind, main } = BASES[base], others = KEYS.filter((k) => k !== main).map((k) => [rnd(), k]).sort((a, b) => a[0] - b[0]).map((x) => x[1]);
  const stats = {}, vary = () => 0.9 + rnd() * 0.2;
  [main, ...others.slice(0, RARITY[rarity].stats - 1)].forEach((k, i) => { stats[k] = amount(k, level, rarity, i ? 1 : KINDS[kind].main, vary()); });
  return { base, rarity, level, stats, plus: 0 };
}
// Nombre con apellido según la segunda stat, para distinguir dos piezas del mismo tipo.
const SURNAME = { hp: "Sturdy", str: "Brutal", int: "Arcane", agi: "Swift", def: "Solid", focus: "Keen", luck: "Lucky" };
export function itemName(it) {
  const b = BASES[it.base], second = !b.boss && !b.quest && Object.keys(it.stats)[1];
  return `${second ? `${SURNAME[second]} ` : ""}${second ? b.name.replace(/^The /, "") : b.name}${it.plus ? ` +${it.plus}` : ""}`;
}
/** Stats con lo sumado en la forja: un 10 % más por mejora (mínimo un punto en la principal). */
export const itemStats = (it) => Object.fromEntries(Object.entries(it.stats).map(([k, v], i) => [k, Math.max(Math.round(v * (1 + 0.1 * it.plus)), i ? v : v + it.plus)]));
/** Valor aproximado de una pieza, para ordenar la mochila. */
export const itemScore = (it) => Object.entries(itemStats(it)).reduce((s, [k, v]) => s + v / STATS[k].unit, 0) + 2 * Object.keys(BASES[it.base].perk || {}).length;
export const byScore = (a, b) => itemScore(b) - itemScore(a);
export const rarityRank = (r) => RANKED.indexOf(r);

// ---------------------------------------------------------------- personaje
// Cada raza da su elemento al hechizo; la forma la pone el arma.
export const ELEMENTS = {
  human: { name: "Radiant", color: "#ffe28a" }, elf: { name: "Moonlit", color: "#9fc6ff" }, dwarf: { name: "Thunder", color: "#ffd23f" },
  orc: { name: "Savage", color: "#9be25a" },
  minotaur: { name: "Stone", color: "#d9a066" }, draconian: { name: "Flame", color: "#ff7a3c" },
};
export const wornItem = (rpg, slot) => (rpg.worn[slot] && rpg.bag.find((i) => i.id === rpg.worn[slot])) || null;
export const wornItems = (rpg) => Object.keys(SLOTS).map((s) => wornItem(rpg, s)).filter(Boolean);
export function styleOf(rpg) {
  const kind = (s) => BASES[wornItem(rpg, s)?.base]?.kind, main = kind("main"), off = kind("off");
  if (KINDS[main]?.both) return main === "pair" ? "daggers" : main;
  return off === "shield" ? "shield" : main === "dagger" && off === "dagger" ? "daggers" : "single";
}
export const spellOf = (rpg) => { const e = ELEMENTS[(rpg.hero || "human").split("_")[0]], s = STYLES[styleOf(rpg)]; return { name: `${e.name} ${s.form}`, color: e.color, power: s.spell, heal: s.heal || 0 }; };
/** Totales del personaje. Basta con esto (y styleOf) para resolver un combate sin preguntas. */
export function totals(rpg, level) {
  const g = growth(level), atk = 10 + (level - 1) * 0.8, out = { hp: 40 + (level - 1) * 3, str: atk, int: atk, agi: 5 * g, def: 5 * g, focus: 0, luck: 0 };
  for (const k of KEYS) out[k] += (rpg.points?.[k] || 0) * pointValue(k);
  for (const it of wornItems(rpg)) for (const [k, v] of Object.entries(itemStats(it))) out[k] += v;
  const dodge = wornItems(rpg).reduce((s, it) => s + (BASES[it.base].perk?.dodge || 0), 0);
  for (const k of KEYS) out[k] = Math.round(out[k]);
  return { ...out, dodge: Math.min(MAX_DODGE, Math.round(out.agi / g) + dodge), block: Math.min(MAX_BLOCK, Math.round(out.def / g)), crit: 2 + out.focus / g / 100, fortune: 1 + (2 * out.luck) / g / 100 };
}
export const pointValue = (k) => ({ hp: 3, focus: 2, luck: 2 })[k] || 1;
/** Un punto cada dos niveles. */
export const freePoints = (rpg, level) => Math.floor(level / 2) - Object.values(rpg.points || {}).reduce((s, n) => s + n, 0);
