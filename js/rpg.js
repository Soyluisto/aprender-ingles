// Reglas del modo aventura (sin DOM): niveles, objetos, mazmorras y combate.
// Todo el progreso vive en stats.rpg, así que se sincroniza como el resto de estadísticas.
import { buildBank, canJudge, pickQuestion, shuffled } from "./quiz.js";
import { starsOf } from "./quests.js";
import { BASES, KINDS, LOOT, makeItem, PITY, pickBase, RARITY, rarityRank, rollRarity, SLOTS, spellOf, STYLES, styleOf, totals, wornItem, wornItems } from "./items.js";
import { LEGACY } from "./catalog.js";
import { BREATH, clearFloor, climb, countClimb, hardness, newWing } from "./tower.js";
import { DUNGEON_MAPS } from "./dungeon-maps.js";
import { mixLevels, near, skillWeights, strength, topicsNear, weakTopics } from "./levels.js";

// ---------------------------------------------------------------- niveles
const XP_OK = 10, XP_FAIL = 2, XP_HARD = { C1: 5, C2: 8 }, XP_TYPED = 5;
export const xpFor = (ex, ok) =>
  !ok ? XP_FAIL : XP_OK + (XP_HARD[ex?.level] || 0) + (ex && ex.type !== "mc" ? XP_TYPED : 0);
// Cada nivel cuesta más que el anterior y no hay tope: 100, 320, 650, 1060… Los primeros caen el
// primer día; el 20 pide unas 30 horas de práctica y el 30, unas 90.
const needFor = (level) => Math.round(10 * level ** 1.7) * 10;
export function levelInfo(xp) {
  let level = 1, into = xp;
  while (into >= needFor(level)) into -= needFor(level++);
  return { level, into, need: needFor(level) };
}
export const levelOf = (xp) => levelInfo(xp).level;
const xpAt = (level) => { let xp = 0; for (let l = 1; l < level; l++) xp += needFor(l); return xp; };
/** Curva antigua (50·n·(n-1)), solo para convertir partidas: se conserva el nivel y lo avanzado en él. */
function convertXp(old) {
  const level = Math.floor((1 + Math.sqrt(1 + old / 12.5)) / 2), from = 50 * level * (level - 1);
  return Math.round(xpAt(level) + ((old - from) / (100 * level)) * needFor(level));
}

// Rango de cazador: el nivel da derecho a examinarse y el examen (EXAM) es lo que hace subir.
export const RANKS = [["E", 1], ["D", 4], ["C", 8], ["B", 13], ["A", 20], ["S", 30], ["SS", 45], ["SSS", 60]];
const rankIndex = (level) => RANKS.findLastIndex(([, min]) => level >= min);
export const rankAt = (level) => RANKS[rankIndex(level)][0];
export const rankOf = (rpg) => RANKS[rpg.rank][0];
export const examFor = (rpg) => (rankIndex(levelOf(rpg.xp)) > rpg.rank ? RANKS[rpg.rank + 1][0] : null);
/** Lo próximo que se abre, para tenerlo siempre a la vista. */
export function nextGoal(rpg) {
  if (examFor(rpg)) return `Your rank ${examFor(rpg)} exam is waiting.`;
  const level = levelOf(rpg.xp), exam = RANKS[rpg.rank + 1];
  const goals = Object.values(DUNGEONS).filter((d) => d.level > level).map((d) => [d.level, d.name]);
  if (exam) goals.push([exam[1], `the rank ${exam[0]} exam`]);
  const next = Math.min(...goals.map(([l]) => l));
  return goals.length ? `Level ${next} opens ${goals.filter(([l]) => l === next).map(([, n]) => n).join(" and ")}.` : "There is always a deeper floor.";
}
/** Premio por subir de nivel. */
export function levelReward(rpg, from, to) {
  const shards = (to - from) * 3, amulet = Math.floor(to / 5) > Math.floor(from / 5);
  rpg.shards += shards;
  if (amulet) rpg.items.amulet++;
  return `+${shards} rune shards${amulet ? " and a streak amulet" : ""}`;
}
export const QUEST_XP = 50; // premio por cumplir el objetivo diario

// ---------------------------------------------------------------- consumibles y héroes
// max = cuántos se pueden llevar a la vez; sin max no hay tope
export const ITEMS = {
  potion: { name: "Health potion", desc: "Restores 40% of your health.", max: 4 },
  scroll: { name: "Hint scroll", desc: "Removes two options or shows how the answer starts.", max: 5 },
  aegis: { name: "Rune shield", desc: "Blocks the next hit completely.", max: 2 },
  amulet: { name: "Streak amulet", desc: "Used automatically: saves your streak if you miss a day." },
};
export const POTION = 0.4; // parte de la vida que devuelve una poción
export const HEROES = { // capas propias de cada raza (ver heroLayers en scene.js)
  human_m: { name: "Human", hair: ["hair_brown"] }, human_f: { name: "Human", hair: ["hair_long"] },
  elf_m: { name: "Elf", hair: ["hair_elf_m"] }, elf_f: { name: "Elf", hair: ["hair_elf_f"] },
  dwarf_m: { name: "Dwarf", hair: ["beard", "hair_dwarf"] }, dwarf_f: { name: "Dwarf", hair: ["hair_dwarf_f"] },
  orc_m: { name: "Orc", hair: ["hair_orc_m"] }, orc_f: { name: "Orc", hair: ["hair_orc_f"] },
  minotaur_m: { name: "Minotaur", hair: [] }, draconian_red_m: { name: "Draconian", hair: [] },
};
/** El aspecto se elige junto a la raza y no depende del arma. img/heroes/<raza>-<oficio>.png: 4 vistas de 64x64 (frente, derecha, espalda, izquierda). */
export const HERO_LOOKS = { warrior: "Warrior", mage: "Mage", assassin: "Assassin" };
export const heroSheet = (hero, look) => `img/heroes/${hero}-${HERO_LOOKS[look] ? look : "warrior"}.png`;

// ---------------------------------------------------------------- mazmorras
// Para añadir una mazmorra basta con otra entrada aquí. Cada expedición baraja salas, enemigos y boss.
//   foes: [nombre, sprite, rasgo?]   finishers: lo que debe llevar la frase del golpe final
//   Las mazmorras preguntan de todo, al nivel del jugador. topics (y trains) solo si una debe centrarse en unos temas.
//   finishers: la frase final se sortea entre las de todas las mazmorras.
export const TRAITS = {
  tough: { name: "Tough", desc: "More health, weaker hits", hp: 1.3, atk: 0.8 },
  fierce: { name: "Fierce", desc: "Hits hard, less health", hp: 0.8, atk: 1.3 },
  armoured: { name: "Armoured", desc: "Only typed answers do full damage", hp: 0.9, atk: 1, armour: 0.6 },
  leech: { name: "Leech", desc: "Heals when it hits you", hp: 1, atk: 0.9, leech: true },
};
// Longitud de cada mazmorra. El premio del boss (xp, shards, second = segunda pieza, twice = la mejor de dos tiradas) va con lo que cuesta llegar a él.
export const LENGTHS = {
  short: { name: "Short", rooms: "5 rooms", xp: 0.7, shards: -1, second: 0 },
  medium: { name: "Medium", rooms: "7 or 8 rooms", xp: 1, shards: 0, second: 0.35 },
  long: { name: "Long", rooms: "11 or 12 rooms", xp: 1.6, shards: 3, second: 0.75, twice: true, note: "Two campfires and a richer boss." },
};
export const ALL_KINDS = "every kind of English, at your level";
export const DUNGEONS = {
  crypt: {
    name: "Crypt of the Conditional", level: 1, power: 1, length: "short", theme: "crypt", gate: "gate",
    intro: "Beneath the old library something keeps repeating: “If I had known…”. Nobody has come back to finish the sentence.",
    foes: [["If-Goblin", "goblin", "fierce"], ["Remorseful Skeleton", "skelet"], ["Ghoul of Regret", "ghoul", "leech"], ["Impatient Orc", "orc_warrior", "tough"],
      ["Wishbinder", "necromancer", "armoured"], ["Count Unless", "vampire", "leech"], ["Wraith of What-If", "wraith"]],
    bosses: [
      { name: "Lord Hadnot", sprite: "boss_asmodeus", door: "Had I known you were coming…",
        rage: { text: "“Had you only stayed away…” Lord Hadnot flies into a rage!" },
        finishers: ["a third conditional (If I had…, I would have…)", "an inverted conditional (Had I…, …)"] },
      { name: "Ossifer, the Would-Be Dragon", sprite: "boss_dragon", door: "I wish you had stayed outside…",
        rage: { text: "The bones rattle: “If only you had run!” Ossifer burns with regret!" },
        finishers: ["“I wish” or “If only” about the past", "a mixed conditional (If I had…, I would … now)"] },
    ],
  },
  desert: {
    name: "Temple of Hours", level: 1, power: 1, length: "medium", theme: "desert", gate: "gate_desert",
    intro: "In this temple yesterday has not finished and tomorrow has already happened. The guards only respect people who use the right tense.",
    foes: [["Unfinished Mummy", "mummy"], ["Guardian of Yesterday", "guardian_mummy", "tough"], ["Clockwork Scarab", "death_scarab", "armoured"], ["Pharaoh's Ant", "pharaoh_ant", "fierce"],
      ["Royal Has-Been", "royal_mummy", "leech"], ["Ushabti of Tomorrow", "ushabti", "armoured"]],
    bosses: [
      { name: "Pharaoh Hasbeen", sprite: "boss_khufu", door: "I have been waiting for three thousand years…",
        rage: { text: "“I had ruled for centuries before you were born!” The Pharaoh rises in fury!" },
        finishers: ["the past perfect (had done)", "the present perfect continuous (have been doing)"] },
      { name: "The Hour-Eater", sprite: "boss_hours", door: "By the time you open this door, you will have lost…",
        rage: { text: "The Hour-Eater swallows the present. It moves faster than your eyes!" },
        finishers: ["the future perfect (will have done)", "the future continuous (will be doing)"] },
    ],
  },
  forge: {
    name: "The Word Forge", level: 2, power: 1.05, length: "medium", theme: "forge", gate: "gate_forge",
    intro: "Here sentences are hammered into shape. One loose article, one bent preposition, and the whole blade breaks.",
    foes: [["Ember of Doing", "fire_elemental", "fierce"], ["Iron Infinitive", "iron_golem", "tough"], ["Salamander Which-Is", "salamander"], ["Molten Quantifier", "molten_gargoyle", "armoured"],
      ["Imp of Wrong Articles", "iron_imp", "fierce"], ["Efreet However", "efreet", "leech"]],
    bosses: [
      { name: "Forgemaster Verboten", sprite: "boss_forge", door: "Remember to knock. I remember knocking…",
        rage: { text: "“No more breathing, then!” The Forgemaster raises his hammer!" },
        finishers: ["a verb followed by -ing (avoid doing, stop doing…)", "“so that” or “in order to”"] },
      { name: "The Iron Grammarian", sprite: "boss_iron", door: "The person whose name is on this door is waiting…",
        rage: { text: "The Iron Grammarian swings chain after chain!" },
        finishers: ["a relative clause with commas (…, which…)", "“although” or “despite”"] },
    ],
  },
  vault: {
    name: "Hall of the Faceless", level: 4, power: 1.1, length: "short", theme: "vault", gate: "gate_vault",
    intro: "Mistakes were made here, and nobody says by whom. Everything is reported, everything is passive, and no one shows a face.",
    foes: [["Shadow of the Agent", "shadow"], ["Reported Phantom", "phantom", "leech"], ["Flayed Informant", "flayed_ghost", "fierce"], ["Silent Spectre", "silent_spectre", "armoured"],
      ["Wraith of Hearsay", "shadow_wraith", "leech"], ["Shadowed Reaper", "reaper", "fierce"]],
    bosses: [
      { name: "The Faceless Queen", sprite: "boss_faceless", door: "It is said that nobody has ever left…",
        rage: { text: "“You will be forgotten.” The Faceless Queen strikes from the shadows!" },
        finishers: ["a passive form (was done, is being done…)", "“have/get something done”"] },
      { name: "The Second-Hand Voice", sprite: "boss_voice", door: "She told me you would come…",
        rage: { text: "A thousand voices scream at once, and the hall shakes!" },
        finishers: ["reported speech (she told me that…)", "an emphatic sentence starting with “What…” or “It was…”"] },
    ],
  },
  deep: {
    name: "The Oracle's Depths", level: 6, power: 1.15, length: "long", theme: "deep", gate: "gate_deep",
    intro: "The Oracle never says yes or no. It might, it must, it can't have been. Those who guess without evidence stay below.",
    foes: [["Drowned Maybe", "drowned_soul"], ["Serpent of Must-Not", "guardian_serpent", "fierce"], ["Harpy of Tags", "harpy", "leech"], ["Crystal Certainty", "crystal_guardian", "armoured"],
      ["Tengu of Perhaps", "tengu_conjurer"], ["Ice Devil of Doubt", "ice_devil", "tough"]],
    bosses: [
      { name: "The Sphinx of Must-Have", sprite: "boss_sphinx", door: "You must have taken a wrong turn…",
        rage: { text: "“You can't have come this far alone!” The Sphinx shows its claws!" },
        finishers: ["“must have” or “can't have” + participle", "“should have” + participle"] },
      { name: "Almight, the Drowned Oracle", sprite: "boss_might", door: "You might survive this, mightn't you?",
        rage: { text: "The water rises. Almight stops being polite, doesn't it?" },
        finishers: ["“might have” or “could have” + participle", "a question tag (…, isn't it?)"] },
    ],
  },
  library: {
    name: "The Shifting Library", level: 8, power: 1.2, length: "long", theme: "library", gate: "gate_library",
    intro: "Every book here says the same thing in different words. The Archivist collects readers who cannot tell the difference.",
    foes: [["Crystal Tome", "crystal_tome", "armoured"], ["Earthen Tome", "earthen_tome", "tough"], ["Frostbound Tome", "frostbound_tome", "fierce"], ["Lost Footnote", "phantom"],
      ["Ink Shadow", "shadow", "leech"], ["Silent Librarian", "silent_spectre"]],
    bosses: [
      { name: "Archivist Paraphrase", sprite: "boss_archivist", door: "In other words, turn back…",
        rage: { text: "“To put it another way: suffer!” The Archivist rewrites the room!" },
        finishers: ["a linking word such as “whereas”, “unless” or “even though”", "a sentence of at least twelve words with two clauses"] },
      { name: "The Idiom That Should Not Be", sprite: "boss_idiom", door: "Break a leg. Both, if possible…",
        rage: { text: "It bites off more than you can chew!" },
        finishers: ["a phrasal verb as well as your word", "an idiom or a strong collocation as well as your word"] },
    ],
  },
  gaze: {
    name: "The Unblinking Deep", level: 14, power: 1.3, length: "medium", plan: "delve", theme: "vault", gate: "gate_deep",
    intro: "Far under the mountains, the gnomes of Glintholm cut gems. One night their lamps went out. Now there are new stone statues on the road, and all of them are looking back.",
    foes: [["Eyeling", "floating_eye", "fierce"], ["Tunnel Gnawer", "steelbarb_worm", "armoured"], ["Cave Strangler", "tentacled_monstrosity", "tough"], ["Hanging Cloak", "unseen_horror"],
      ["Grimlock Hunter", "deep_troll", "fierce"], ["Cap Walker", "wandering_mushroom"], ["Silver Ooze", "quicksilver_ooze", "leech"]],
    bosses: [
      { name: "Vhorrum, the Lidless Collector", sprite: "boss_gazer", door: "Come closer. Let me look at you…",
        rage: { text: "“Stand still!” All the eyes open at once!" },
        finishers: ["a phrasal verb about looking (look away, look out…)", "a sentence with “as soon as” or “until”"] },
      { name: "Master Odran", sprite: "boss_cutter", door: "Hold still. I only need your eyes for my work…",
        rage: { text: "“My masterpiece is not finished!” The crystal in his face burns!" },
        finishers: ["a comparative or a superlative", "“because” or “so that” to say why"] },
    ],
  },
};
// La puerta roja se construye cada vez: temas que peor llevas y criaturas de cualquier sitio.
export const RED_GATE = { name: "Red Gate", level: 1, power: 1.1, length: "short", gate: "gate_red", trains: "whatever you get wrong most",
  intro: "It opens somewhere different every day, and it knows your weak spots. The first clear of the day pays extra." };
// Examen de ascenso: mezcla tus temas flojos con un boss de cualquier mazmorra y pega más fuerte en cada rango.
export const EXAM = { name: "Rank Exam", level: 1, power: 1.15, length: "medium", gate: "ui_progress", trains: "your weakest topics, against stronger enemies",
  intro: "The System wants proof. Win this expedition and your rank goes up. If you fall, you can try again whenever you like." };
// Combates y cofres del mundo explorable (world.js), con la fuerza de la primera mazmorra.
const WORLD = { name: "Exploring the world", level: 1, power: 1, length: "short", gate: "gate_town" };
// La Torre Infinita: sus pisos, su dificultad y su récord están en tower.js.
export const TOWER = { name: "The Endless Tower", power: 1,
  intro: "Nobody knows how many floors it has. Each one is harder than the last, and you only get one life. The record starts again every Monday." };
export const dungeonOf = (id) => DUNGEONS[id] || { exam: EXAM, tower: TOWER, world: WORLD }[id] || RED_GATE;

// Profundidad: vencer al boss abre el piso siguiente, sin límite. Más fuerza, más XP y más fragmentos.
export const DEPTH = { power: 0.1, xp: 0.2 };
export const maxDepth = (rpg, id) => rpg.depth[id] || 1;
export const depthNote = (n) => (n === 1 ? "Normal enemies." : `Enemies +${Math.round((n - 1) * DEPTH.power * 100)}%, defeat XP +${Math.round((n - 1) * DEPTH.xp * 100)}%.${n >= 5 ? " The boss has a trait." : n >= 3 ? " Every enemy has a trait." : ""}${n >= 3 ? " The boss shows its true form." : ""}`);

// Lo que se pide en el golpe final por debajo de B2; a partir de ahí, los finishers de cada boss.
const EASY_FINISHERS = {
  A1: ["the verb “be” (am, is or are)", "a negative (don't, doesn't, isn't…)", "“and”, “but” or “because”"],
  A2: ["the past simple (went, saw, worked…)", "“going to” for a plan", "“because” or “so”", "a comparative (bigger than, more expensive than…)"],
  B1: ["the present perfect (have/has done)", "a first conditional (If I have…, I will…)", "“while” or “when” in a story about the past", "“who”, “which” or “where” to join two ideas"],
};
/** Lo que entrena una mazmorra a cada nivel. */
export const trainsAt = (d, exercises, level) => {
  if (!d.topics) return d.trains || ALL_KINDS;
  if (!EASY_FINISHERS[level]) return d.trains;
  const topics = d.topics.filter((t) => exercises.some((e) => e.topic === t && e.level === level));
  return (topics.length ? topics : d.topics.filter((t) => near(exercises, level).some((e) => e.topic === t))).map((t) => t.toLowerCase()).join(", ") || d.trains;
};

// Reglas especiales que pueden caer en una expedición. weights cambia qué ejercicios salen.
export const OMENS = {
  calm: { name: "Calm Night", desc: "You start with a rune shield.", shield: true },
  blood: { name: "Blood Moon", desc: "Enemies hit 20% harder, but every right answer gives +5 XP.", taken: 1.2, xp: 5 },
  echoes: { name: "Night of Echoes", desc: "Your flashcards come back to life much more often.", weights: { recall: 50 } },
  broken: { name: "Broken Tablets", desc: "Many sentences are in pieces. Put them back together.", weights: { scramble: 45 } },
  liars: { name: "Night of Liars", desc: "Half of what they tell you is wrong. Spot it.", weights: { judge: 45 } },
  ink: { name: "Ink Tide", desc: "Your hits do 15% more damage, and so do theirs.", dmg: 1.15, taken: 1.15 },
};
// Runas que se eligen en los santuarios o se ganan en las historias; duran una expedición.
export const BOONS = {
  fury: { name: "Rune of Fury", desc: "+25% damage.", dmg: 1.25 },
  ward: { name: "Rune of Warding", desc: "25% less damage taken.", taken: 0.75 },
  life: { name: "Rune of Life", desc: "+3 health per right answer.", heal: 3 },
  focus: { name: "Rune of Focus", desc: "Critical hits one answer sooner.", crit: 1 },
  voice: { name: "Rune of the Voice", desc: "+40% damage with your own sentences.", cast: 1.4 },
  insight: { name: "Rune of Insight", desc: "+3 XP per right answer.", xp: 3 },
};

// ---------------------------------------------------------------- estado
export function ensureRpg(stats) {
  if (stats.rpg) {
    const r = stats.rpg;
    r.boons ||= []; r.stories ||= { done: {}, titles: [] };
    if (r.run && !r.run.steps) r.run = null; // expedición de la primera versión, sin salas aleatorias
    if (r.curve !== 2) { // partidas anteriores a la curva larga: nadie pierde nivel ni rango
      r.xp = convertXp(r.xp); r.curve = 2;
      r.rank = rankIndex(levelOf(r.xp));
      Object.assign(r, progress(stats));
      for (const id in r.cleared) if (DUNGEONS[id]) r.depth[id] = 2;
    }
    if (!r.bag) convertGear(r);
    for (const id in ITEMS) if (isFull(r, id)) r.items[id] = ITEMS[id].max; // partidas de antes del tope: lo que sobra se pierde
    return r;
  }
  // Lo que ya se había practicado antes de existir la aventura también cuenta.
  const xp = Object.values(stats.answered).reduce((s, a) => s + a.ok * XP_OK + (a.total - a.ok) * XP_FAIL, 0);
  return newGame(stats, xp);
}
/** Partida desde cero. El nivel de inglés, las tarjetas y los puntos débiles no se tocan: no son parte de la partida. */
export function newGame(stats, xp = 0) {
  const rpg = (stats.rpg = {
    xp, hero: null, items: { potion: 2, scroll: 2, aegis: 0, amulet: 0 }, ...noGear(),
    cleared: {}, frozen: stats.rpg?.frozen || [], run: null,
    boons: [], stories: { done: {}, titles: [] }, curve: 2, rank: 0, ...progress(stats),
  });
  for (const id of ["rusty", "tunic"]) gain(rpg, makeItem(id, "common", 1, () => 0.5));
  return rpg;
}
/** Personaje suelto (un rival, una prueba): pieces = [[base, rareza?], …]; las que no caben juntas se quedan sin poner. */
export function buildHero(hero, level, pieces, rnd = () => 0.5) {
  const rpg = { hero, xp: xpAt(level), items: {}, run: null, ...noGear() };
  for (const [base, rarity] of pieces) gain(rpg, makeItem(base, rarity || BASES[base].rarity, level, rnd));
  return rpg;
}
// bag = piezas { id, base, rarity, level, stats, plus }; worn = { hueco: id }; found = las que has visto; dry = jefes seguidos sin épica o legendaria
const noGear = () => ({ bag: [], worn: {}, nextId: 1, points: {}, found: [], dry: { epic: 0, legendary: 0 } });
/** Partidas de cuando solo había arma y armadura: cada pieza conserva sus mejoras y sigue puesta. */
function convertGear(r) {
  const { gear = [], weapon, armor, forge = {} } = r, level = levelOf(r.xp);
  Object.assign(r, noGear(), { run: null });
  for (const old of [weapon, armor, ...gear.filter((g) => g !== weapon && g !== armor)]) {
    const base = LEGACY[old] || old;
    if (BASES[base]) gain(r, { ...makeItem(base, BASES[base].boss || ["rusty", "tunic"].includes(old) ? BASES[base].rarity : "rare", level, () => 0.5), plus: forge[old] || 0 });
  }
  for (const k of ["gear", "weapon", "armor", "forge"]) delete r[k];
}
// Lo que llegó con la curva larga: fragmentos, forja, profundidad, trofeos, temas dominados y ejercicios recientes.
const progress = (stats) => ({
  shards: 0, depth: {}, bosses: {}, recent: [],
  stars: Object.fromEntries(Object.entries(stats.topics || {}).map(([k, t]) => [k, starsOf(t)])),
});
export const forgeCost = ({ plus: n }) => Math.round(4 + n * 3 + n * n / 2);
export function reforge(rpg, item) {
  const cost = forgeCost(item);
  if (rpg.shards < cost) return false;
  rpg.shards -= cost;
  keepHealth(rpg, () => item.plus++);
  return true;
}
/** Fragmentos que da una pieza al desmontarla: según su rareza, más la mitad de lo gastado en mejorarla. */
export function scrapValue(item) {
  let spent = 0;
  for (let plus = 0; plus < item.plus; plus++) spent += forgeCost({ plus });
  return RARITY[item.rarity].shards + Math.floor(spent / 2);
}
export const isWorn = (rpg, item) => Object.values(rpg.worn).includes(item.id);
export function dismantle(rpg, items) {
  const gone = items.filter((i) => !isWorn(rpg, i)), shards = gone.reduce((n, i) => n + scrapValue(i), 0);
  rpg.bag = rpg.bag.filter((i) => !gone.includes(i));
  rpg.shards += shards;
  if (rpg.trip?.out) { // lo que se saca de piezas encontradas en la misión se pierde con ella
    const found = [...rpg.trip.got, ...(rpg.run?.zone ? rpg.run.loot : [])].map((i) => i.id);
    rpg.trip.shards += gone.filter((i) => found.includes(i.id)).reduce((n, i) => n + scrapValue(i), 0);
  }
  return shards;
}
/** Reparte un punto de nivel (freePoints en items.js dice cuántos quedan). */
export const spendPoint = (rpg, stat) => keepHealth(rpg, () => { rpg.points[stat] = (rpg.points[stat] || 0) + 1; });

export const heroStats = (rpg) => { const level = levelOf(rpg.xp), t = totals(rpg, level); return { level, ...t, maxHp: t.hp }; };
/** Suma de equipo, estilo, runas y presagio. MULT multiplican y SUM suman. */
const MULT = ["dmg", "taken", "cast", "spell", "mana"], SUM = ["heal", "xp", "crit"];
export function mods(rpg) {
  const out = { weights: {}, ...Object.fromEntries([...MULT.map((k) => [k, 1]), ...SUM.map((k) => [k, 0])]) }, run = rpg.run;
  const { dmg, cast, mana, crit } = STYLES[styleOf(rpg)];
  const all = [{ dmg, cast, mana, crit }, ...wornItems(rpg).map((i) => BASES[i.base].perk), OMENS[run?.omen], ...(run?.boons || []).map((b) => BOONS[b])];
  for (const m of all.filter(Boolean)) {
    for (const k of MULT) out[k] *= m[k] || 1;
    for (const k of SUM) out[k] += m[k] || 0;
    Object.assign(out.weights, m.weights);
  }
  return out;
}
// Los enemigos crecen al ritmo del héroe y dan por hecho un equipo normal: la ventaja la dan las piezas buenas y acertar.
const FOE_GROWTH = 0.1, FOE_HP = 1.28, FOE_ATK = 1.15;
const depthOf = (run) => run.depth || 1;
const lengthOf = (run) => LENGTHS[run.length || dungeonOf(run.dungeon).length];
/** Imagen del boss: desde la profundidad 3 y en los exámenes sale su segunda forma (boss_…_2.png). */
export const secondForm = (run) => depthOf(run) >= 3 || run.dungeon === "exam";
export const spriteOf = (run) => { const st = stepOf(run); return st.boss && secondForm(run) ? `${st.sprite}_2` : st.sprite; };
const scale = (rpg) => (1 + FOE_GROWTH * (levelOf(rpg.xp) - 1)) * (rpg.run.power || dungeonOf(rpg.run.dungeon).power + (rpg.run.dungeon === "exam" ? rpg.rank * 0.03 : 0)) * (1 + (depthOf(rpg.run) - 1) * DEPTH.power);

/** Si ayer no se practicó pero la racha seguía viva, gasta un amuleto. Devuelve true si lo usó. */
export function protectStreak(stats, dayKey) {
  const r = stats.rpg, active = new Set([...stats.days, ...r.frozen]);
  if (!r.items.amulet || active.has(dayKey(0)) || active.has(dayKey(1)) || !active.has(dayKey(2))) return false;
  r.items.amulet--; r.frozen.push(dayKey(1));
  return true;
}

// ---------------------------------------------------------------- expedición
const pick = (a, rnd) => a[Math.floor(rnd() * a.length)];
export const stepOf = (run) => run.steps[run.step];
export const enraged = (run) => !!stepOf(run).rage && run.foe.hp <= run.foe.max * (stepOf(run).rage.at || 0.5);
/** Fase de un boss que cambia durante el combate (phases: [{ at: parte de vida con la que empieza, text, shell?, flood? }]). */
const NO_PHASE = {}, phaseOf = (run) => stepOf(run).phases?.findLast((p) => run.foe.hp <= run.foe.max * p.at) || NO_PHASE;
const ROUNDS_PER_CAST = 3; // cada cuántas preguntas toca una frase propia contra el boss
export const TRAP_SECONDS = 15;

// Salas antes de la última hoguera y el boss. delve = mazmorra de muchas plantas, con un enemigo como poco en cada una. ramp = cuánto se endurece cada enemigo respecto al anterior.
const PLANS = {
  short: (rnd) => ({ ramp: 2, kinds: ["foe", pick(["chest", "shrine", "trap"], rnd), "foe"] }),
  medium: (rnd) => {
    const [first, ...others] = shuffled(["chest", pick(["shrine", "trap"], rnd), ...(rnd() < 0.4 ? ["foe"] : [])], rnd);
    return { ramp: 1, kinds: ["foe", first, "foe", ...others, "foe"] };
  },
  delve: (rnd) => ({ ramp: 0.9, kinds: ["foe", "foe", "foe", "chest", "foe", "foe", pick(["shrine", "trap"], rnd)] }),
  long: (rnd) => {
    const [a, b, c] = shuffled(["chest", "shrine", "trap"], rnd);
    return { ramp: 0.6, kinds: ["foe", a, "foe", b, "foe", "camp", "foe", c, "foe", ...(rnd() < 0.4 ? ["foe"] : [])] };
  },
};
/** Sala con un enemigo [nombre, sprite, rasgo?]. grown = cuánto se ha endurecido respecto al primero. */
function foeRoom([name, sprite, own], grown = 0, spare) {
  const trait = own || spare, t = TRAITS[trait] || { hp: 1, atk: 1 };
  return { type: "foe", name, sprite, trait, hp: Math.round((18 + 4.8 * grown) * t.hp), atk: Math.round((9 + 1.5 * grown) * t.atk) };
}
function layout(foes, boss, rnd, depth, length) {
  const anyTrait = () => pick(Object.keys(TRAITS), rnd);
  const beasts = shuffled(foes, rnd), { ramp, kinds } = PLANS[length](rnd);
  let n = 0;
  const rooms = kinds.map((type) => {
    if (type !== "foe") return { type };
    const beast = beasts[n % beasts.length];
    return foeRoom(beast, ramp * n++, depth >= 3 ? anyTrait() : undefined);
  });
  const trait = depth >= 5 ? anyTrait() : undefined, t = TRAITS[trait] || { hp: 1, atk: 1 };
  return [...rooms, { type: "camp" }, { type: "foe", boss: true, hp: Math.round(92 * t.hp), atk: Math.round(14 * t.atk), trait, ...boss }];
}

const freshRun = (rpg) => ({ boons: rpg.boons, step: -1, hp: heroStats(rpg).maxHp, mana: 0, combo: 0, shield: wornItems(rpg).some((i) => BASES[i.base].perk?.ward),
  used: [], usedWords: [], castWords: [], failed: [], ok: 0, total: 0, loot: [] });
/** env = { exercises, mistakes, words, topicStats, skillStats, level, day, rnd } */
export function startRun(rpg, dungeon, env, depth = 1) {
  if (dungeon === "tower") {
    rpg.run = { dungeon, floor: 0, wings: [], steps: [], ...freshRun(rpg) };
    rpg.boons = [];
    countClimb(rpg, env.day);
    advance(rpg, env);
    return rpg.run;
  }
  const { rnd } = env, all = Object.values(DUNGEONS), red = !DUNGEONS[dungeon], d = red ? pick(all, rnd) : DUNGEONS[dungeon];
  const boss = pick(d.bosses, rnd), topics = red ? weakTopics(env.topicStats, rnd, topicsNear(env.exercises, env.level)) : d.topics || topicsNear(env.exercises, env.level);
  const steps = layout(red ? all.flatMap((x) => x.foes) : d.foes, red ? { ...boss, rage: { ...boss.rage, topics: topics.slice(0, 3) } } : boss, rnd, depth, dungeonOf(dungeon).plan || dungeonOf(dungeon).length);
  const omen = pick(Object.keys(OMENS), rnd), fresh = freshRun(rpg);
  rpg.run = {
    dungeon, depth, home: Object.keys(DUNGEONS).find((id) => DUNGEONS[id] === d), theme: d.theme, topics, steps, omen, ...fresh, shield: fresh.shield || !!OMENS[omen].shield,
  };
  rpg.boons = [];
  if (DUNGEONS[dungeon]) enterMap(rpg.run);
  else advance(rpg, env);
  return rpg.run;
}
/** Las mazmorras se andan (roam.js): las salas se reparten por las plantas de exploración; la última hoguera va a la antecámara y el boss a su sala. */
function enterMap(run) {
  const rooms = run.steps.map((_, i) => i).slice(0, -2), depth = DUNGEON_MAPS[run.dungeon].floors.length - 2;
  // primero los enemigos, uno por planta, y luego lo demás, para que ninguna quede vacía
  const place = Array.from({ length: depth }, () => []), foes = rooms.filter((i) => run.steps[i].type === "foe"), rest = rooms.filter((i) => run.steps[i].type !== "foe");
  if (depth === 2) { const half = Math.ceil(rooms.length / 2); place[0] = rooms.slice(0, half); place[1] = rooms.slice(half); }
  else {
    const floors = DUNGEON_MAPS[run.dungeon].floors.slice(0, depth), chestFloor = floors.findLastIndex((f) => f.map.join("").includes("C")); // un cofre solo se abre donde hay uno
    foes.forEach((i, n) => place[n % depth].push(i));
    rest.forEach((i, n) => place[run.steps[i].type === "chest" ? chestFloor : depth - 1 - (n % depth)].push(i));
  }
  Object.assign(run, { step: 0, phase: "map", foe: null, q: null, map: { floor: 0, place, floors: place.map(() => null), done: [], pulled: [], barrels: [], since: 0 } });
}
/** El héroe ha llegado en el plano a la sala i: empieza su combate, cofre, runa, trampa u hoguera. */
export function enterRoom(rpg, i, env) {
  const run = rpg.run;
  if (run.steps[i].type !== "foe") run.map.done.push(i);
  run.step = i - 1;
  advance(rpg, env);
}
/** Con la planta limpia aparece otro enemigo: no deja botín ni experiencia, para que no se pueda exprimir. Devuelve su índice. */
export function addStraggler(run, rnd) {
  const beasts = run.steps.filter((s) => s.type === "foe" && !s.boss && !s.again);
  return beasts.length ? run.steps.push({ ...pick(beasts, rnd), again: true }) - 1 : null;
}
const ELITE = { hp: 6, atk: 3.2 }; // un semijefe frente a un enemigo normal
/** Pelea o prueba de una expedición (world.js): enemigos seguidos, un semijefe, un boss, una prueba de preguntas sin enemigo o un cofre con trampa.
 *  No gasta las runas guardadas para la próxima mazmorra. */
export function startOuting(rpg, { foes, elite, boss, trial }, { health, ...where }, env) {
  const fresh = freshRun(rpg);
  let steps = [{ type: "trap" }, { type: "chest" }];
  if (foes) steps = foes.map((f, i) => foeRoom(f, i));
  if (elite) { const room = foeRoom([elite.name, elite.sprite, elite.trait]); steps = [{ ...room, elite: true, hp: Math.round(room.hp * ELITE.hp), atk: Math.round(room.atk * ELITE.atk) }]; }
  if (boss) steps = [{ type: "foe", boss: true, ...boss }];
  if (trial) steps = [{ type: "trial", ...trial }];
  rpg.run = { dungeon: "world", depth: 1, steps, ...where, ...fresh, boons: [], shield: fresh.shield || !!OMENS[where.omen].shield, hp: Math.max(1, Math.round(fresh.hp * health)) };
  advance(rpg, env);
  return rpg.run;
}

/** Pasa a la siguiente sala. */
export function advance(rpg, env) {
  const run = rpg.run, held = run.guard;
  if (run.dungeon === "tower") { run.day = env.day; climb(rpg, env.rnd); run.topics = DUNGEONS[run.home].topics || topicsNear(env.exercises, env.level); }
  Object.assign(run, { step: run.step + 1, last: null, foe: null, q: null, cast: null, trap: null, round: 0, finish: false, tries: 0, clean: true, guard: false });
  const st = stepOf(run);
  if (st.type === "foe") {
    const hp = Math.round(st.hp * FOE_HP * scale(rpg));
    run.foe = { hp, max: hp };
    run.guard = !!STYLES[styleOf(rpg)].guard && (!run.floor || newWing(run) || !!held); // en la torre, un bloqueo por ala: con uno por combate no se caería nunca
    nextQuestion(rpg, env);
  } else if (st.type === "chest") {
    run.phase = "chest";
    run.choices = [drop(rpg, "chest", env.rnd), "aegis", "scroll"];
  } else if (st.type === "shrine") {
    run.phase = "shrine";
    run.choices = shuffled(Object.keys(BOONS).filter((b) => !run.boons.includes(b)), env.rnd).slice(0, 3);
  } else if (st.type === "trap") {
    run.trap = { n: 0, of: 3 };
    nextQuestion(rpg, env);
  } else if (st.type === "trial") { // una prueba: sin tiempo y sin golpes, pero hay que acertar unas cuantas
    run.trap = { n: 0, of: st.of, calm: true };
    nextQuestion(rpg, env);
  } else if (st.type === "landing") {
    run.phase = "landing"; // las frases propias no salen en la torre, así que su runa tampoco
    run.choices = ["rest", ...shuffled(Object.keys(BOONS).filter((b) => b !== "voice" && !run.boons.includes(b)), env.rnd).slice(0, 2)];
  } else run.phase = "camp";
}
export function takeBoon(run, id) { run.boons.push(id); }

/** Siguiente turno del combate: otra pregunta o, contra el boss, una frase propia. */
export function nextTurn(rpg, env) {
  const run = rpg.run;
  if (stepOf(run).boss && (run.finish || run.round >= ROUNDS_PER_CAST)) startCast(rpg, env);
  else nextQuestion(rpg, env);
}

/** Preguntas a medida: de cada diez, unas seis de los temas que peor llevas, dos de fallos sin arreglar y dos de lo demás. */
function tailored(run, exercises, { mistakes, rnd }) {
  const fresh = exercises.filter((e) => !run.used.includes(e.id)), old = (e) => mistakes.includes(e.id), weak = (e) => run.topics.includes(e.topic);
  const lanes = [fresh.filter((e) => weak(e) && !old(e)), fresh.filter(old), fresh.filter((e) => !weak(e) && !old(e))], roll = rnd();
  return [lanes[roll < 0.6 ? 0 : roll < 0.8 ? 1 : 2], ...lanes, exercises].find((l) => l.length);
}
const VOCAB_SHARE = 0.2;
export function nextQuestion(rpg, env) {
  const run = rpg.run, { mistakes, words, level, topicStats = {}, rnd } = env, exercises = near(env.exercises, level);
  const topics = (run.foe && enraged(run) && stepOf(run).rage.topics) || run.topics;
  let pool = run.tailored && topics === run.topics ? tailored(run, exercises, env) : exercises.filter((e) => topics.includes(e.topic));
  // Fase del boss con pocas preguntas: cuando se gastan, vuelve a valer toda la mazmorra.
  if (pool.every((e) => run.used.includes(e.id))) pool = exercises.filter((e) => run.topics.includes(e.topic));
  // Lo que salió en expediciones recientes descansa, salvo que esté pendiente de arreglar.
  const rested = pool.filter((e) => !run.used.includes(e.id) && (!rpg.recent.includes(e.id) || mistakes.includes(e.id)));
  if (rested.length >= 6) pool = rested;
  // Mazmorra agotada a tu nivel: antes otros temas que repetir.
  if (pool.every((e) => run.used.includes(e.id))) { const other = exercises.filter((e) => !run.used.includes(e.id)); if (other.length) pool = other; }
  const hard = hardness(run), typed = pool.filter((e) => e.type !== "mc" && !run.used.includes(e.id));
  if (hard && typed.length >= 6 && rnd() < hard * 0.6) pool = typed;
  pool = mixLevels(pool.filter((e) => !run.used.includes(e.id)), level, rnd, hard).concat(pool.filter((e) => run.used.includes(e.id)));
  let weights = mods(rpg).weights;
  if (run.trap?.calm) weights = { ...weights, recall: 0 };
  else if (run.trap) {
    const judge = pool.filter((e) => canJudge(e) && !run.used.includes(e.id));
    pool = judge.length ? judge : exercises.filter(canJudge);
    weights = { bank: 0, scramble: 0, recall: 0, judge: 1 };
  }
  // En las mazmorras, una de cada cinco preguntas es de vocabulario de uso diario, siempre de elegir opción.
  const open = DUNGEONS[run.dungeon === "tower" ? run.home : run.dungeon];
  const vocab = open && !open.topics && !run.trap && rnd() < VOCAB_SHARE
    ? mixLevels(exercises.filter((e) => e.topic === "Everyday vocabulary" && e.type === "mc" && !run.used.includes(e.id) && !rpg.recent.includes(e.id)), level, rnd) : [];
  run.q = vocab.length ? buildBank(vocab[Math.floor(rnd() * vocab.length)], rnd) : pickQuestion({ exercises: pool, mistakes, words, used: run.used, usedWords: run.usedWords, failed: run.failed, last: run.trap && !run.trap.calm ? null : run.q, weights,
    boost: run.trap && !run.trap.calm ? {} : skillWeights(env.skillStats), strengthOf: (e) => strength(topicStats[e.topic]), rnd });
  run.cast = null; run.last = null; run.phase = "ask";
  if (run.q.id && !run.used.includes(run.q.id)) { run.used.push(run.q.id); rpg.recent = [...rpg.recent.filter((id) => id !== run.q.id), run.q.id].slice(-120); }
  if (run.q.word) run.usedWords.push(run.q.word.front);
}

// Fuerza del golpe según lo que cuesta: escribir pega más que elegir.
const POWER = { mc: 1, judge: 0.8, scramble: 1.25, recall: 1.5 };
const powerOf = (q, ex) => POWER[q.kind === "bank" ? ex.type : q.kind] ?? 1.5;
const roll = (n, rnd) => Math.max(1, Math.round(n * (0.9 + rnd() * 0.2)));

// El boss nunca muere de un golpe normal: se queda a 1 y pide el golpe final.
function strike(rpg, dmg, mana, rnd) {
  const run = rpg.run, st = stepOf(run), was = enraged(run), phase = phaseOf(run);
  dmg = run.last.dmg = Math.round(dmg * (phase.shell || 1)); // coraza: mientras dure, todo le hace menos
  const magic = Math.round(charge(rpg, mana, rnd) * (phase.shell || 1));
  if (run.last.spell) run.last.spell.dmg = magic;
  run.foe.hp = Math.max(st.boss ? 1 : 0, run.foe.hp - dmg - magic);
  if (st.boss && run.foe.hp === 1 && !run.finish) run.finish = run.last.staggered = true;
  run.last.rage = !was && !run.finish && enraged(run);
  if (phaseOf(run) !== phase && !run.finish) {
    if (!run.last.rage) run.last.turn = phaseOf(run).text;
    if (st.stun) run.guard = run.last.stun = true; // aturdido: su próximo golpe no llega
  }
}
// Cada acierto carga maná. Al llenarse, el mismo golpe lanza el hechizo de tu arma con el elemento de tu raza.
export const MANA = 100;
const MANA_GAIN = 30, MANA_TYPED = 40, MANA_PERFECT = 60;
function charge(rpg, mana, rnd) {
  const run = rpg.run, m = mods(rpg);
  run.mana = Math.min(MANA * 1.5, (run.mana || 0) + Math.round(mana * m.mana));
  if (run.mana < MANA) return 0;
  run.mana -= MANA;
  const spell = spellOf(rpg), stats = heroStats(rpg), dmg = roll(stats.int * spell.power * m.spell * m.dmg, rnd);
  const heal = Math.min(Math.round(stats.maxHp * spell.heal), stats.maxHp - run.hp);
  run.hp += heal;
  if (styleOf(rpg) === "daggers") run.sharp = true;
  run.last.spell = { name: spell.name, color: spell.color, dmg, heal };
  return dmg;
}
function getHit(rpg, atk, rnd) {
  const run = rpg.run, st = stepOf(run);
  run.combo = 0; run.clean = false;
  if (rnd() * 100 < heroStats(rpg).dodge) { run.last.dodged = true; return; }
  if (run.guard) { run.guard = false; run.last.blocked = true; return; }
  if (run.shield) { run.shield = false; run.last.blocked = true; return; }
  run.last.dmg = roll(atk * FOE_ATK * scale(rpg) * mods(rpg).taken * (1 - heroStats(rpg).block / 100) * (run.foe && enraged(run) ? 1.25 : 1), rnd);
  run.hp = Math.max(0, run.hp - run.last.dmg);
  if (TRAITS[st.trait]?.leech && run.foe) { run.last.leech = Math.min(6, run.foe.max - run.foe.hp); run.foe.hp += run.last.leech; }
}
function slay(rpg, rnd) {
  const run = rpg.run, st = stepOf(run), last = run.last;
  run.foe.hp = 0; run.phase = "slain";
  if (run.dungeon === "tower") return slayInTower(rpg, rnd);
  last.loot = st.boss ? bossLoot(rpg, rnd) : [];
  if (st.again) return void (last.shards = 0);
  if (!st.boss) {
    const source = st.trait ? "elite" : "foe";
    if (rnd() < LOOT[source].chance) last.loot.push(drop(rpg, source, rnd, run.clean));
    if (rnd() < 0.5) last.loot.push(pick(["potion", "potion", "scroll", "aegis"], rnd));
  }
  if (st.elite) last.loot = [drop(rpg, "elite", rnd, true, "rare"), pick(["potion", "scroll", "aegis"], rnd)];
  if (st.boss) for (const k in rpg.dry) rpg.dry[k] = last.loot.some((i) => rarityRank(i.rarity) >= rarityRank(k)) ? 0 : rpg.dry[k] + 1;
  if (last.fatality) last.loot.push("potion");
  const depth = depthOf(run), exam = run.dungeon === "exam", length = lengthOf(run);
  last.xp += Math.round((st.boss ? 100 * length.xp + (last.fatality ? 50 : 0) : st.elite ? 60 : 10) * (1 + (depth - 1) * DEPTH.xp));
  last.shards = st.boss ? 3 + depth + length.shards : st.elite ? 4 : rnd() < 0.4 ? 1 : 0;
  if (st.elite) rpg.bosses[st.sprite] = (rpg.bosses[st.sprite] || 0) + 1;
  if (st.boss) {
    rpg.cleared[run.dungeon] = (rpg.cleared[run.dungeon] || 0) + 1;
    for (const k of new Set([st.sprite, spriteOf(run)])) rpg.bosses[k] = (rpg.bosses[k] || 0) + 1;
    if (DUNGEONS[run.dungeon] && depth >= maxDepth(rpg, run.dungeon)) last.deeper = rpg.depth[run.dungeon] = depth + 1;
    if (exam && examFor(rpg)) { rpg.rank++; last.rank = rankOf(rpg); last.xp += 100 * rpg.rank; last.shards += 5; }
  }
  rpg.shards += last.shards; run.earned = (run.earned || 0) + last.shards;
  last.loot = last.loot.map((l) => gain(rpg, l));
}

/** En la torre cada piso superado se apunta, da un respiro y paga más cuanto más alto. Lo épico y lo legendario siguen siendo de los jefes de mazmorra. */
function slayInTower(rpg, rnd) {
  const { run } = rpg, { last } = run, { guardian, trait } = stepOf(run), max = heroStats(rpg).maxHp;
  const { xp, shards, ...news } = clearFloor(rpg, run.day), source = trait ? "elite" : "foe";
  last.loot = guardian ? [drop(rpg, "chest", rnd, true)] : rnd() < LOOT[source].chance ? [drop(rpg, source, rnd)] : [];
  if (rnd() < 0.3) last.loot.push(pick(["potion", "scroll", "aegis"], rnd));
  last.xp += xp; last.shards = shards || (rnd() < 0.4 ? 1 : 0);
  Object.assign(last, news);
  const breath = Math.min(max - run.hp, Math.round(max * BREATH));
  run.hp += breath; last.heal = (last.heal || 0) + breath;
  rpg.shards += last.shards;
  last.loot = last.loot.map((l) => gain(rpg, l));
}

/** Resuelve el turno tras responder. La XP extra (last.xp) la suma recordAnswer. */
export function resolveAnswer(rpg, ex, ok, input, rnd) {
  const run = rpg.run, st = stepOf(run), m = mods(rpg), q = run.q;
  const last = (run.last = { ok, input, dmg: 0, xp: ok ? m.xp : 0 });
  run.total++; run.round++;
  if (ok) {
    run.ok++; run.combo++;
    if (q.id) run.failed = run.failed.filter((id) => id !== q.id);
    if (m.heal) { const max = heroStats(rpg).maxHp; last.heal = Math.min(m.heal, max - run.hp); run.hp += last.heal; }
    if (run.foe) {
      last.crit = !!run.sharp || run.combo % Math.max(2, 3 - m.crit) === 0;
      run.sharp = false;
      const power = powerOf(q, ex), armour = power < 1.5 ? TRAITS[st.trait]?.armour || 1 : 1;
      const hero = heroStats(rpg);
      strike(rpg, roll(hero.str * power * armour * m.dmg * (last.crit ? hero.crit : 1), rnd), power > 1 ? MANA_TYPED : MANA_GAIN, rnd);
    }
  } else {
    if (q.id && !run.failed.includes(q.id)) run.failed.push(q.id);
    if (run.trap?.calm) run.combo = 0;
    else getHit(rpg, run.trap ? 9 : st.atk, rnd);
  }
  if (run.foe && phaseOf(run).flood && run.hp > 1) { last.flood = Math.min(run.hp - 1, Math.round(heroStats(rpg).maxHp * phaseOf(run).flood)); run.hp -= last.flood; }
  run.phase = "answered";
  if (run.hp <= 0) run.phase = "lost";
  else if (run.trap) { if (++run.trap.n >= run.trap.of) run.trap.done = true; }
  else if (run.foe.hp <= 0) slay(rpg, rnd);
  return last;
}

// ---------------------------------------------------------------- golpe con frase propia
export function startCast(rpg, { words, level, rnd }) {
  const run = rpg.run, st = stepOf(run);
  let pool = words.filter((w) => !run.castWords.includes(w.front));
  if (!pool.length) pool = words;
  const due = pool.filter((w) => w.due), word = pick(due.length ? due : pool, rnd);
  run.castWords.push(word.front);
  run.q = null; run.last = null; run.phase = "cast";
  run.cast = { word, finisher: !!run.finish, needs: run.finish ? pick(EASY_FINISHERS[level] || (DUNGEONS[run.dungeon] && !DUNGEONS[run.dungeon].topics ? Object.values(DUNGEONS).flatMap((d) => d.bosses.flatMap((b) => b.finishers)) : st.finishers), rnd) : null };
}
/** Cambia la frase por un ejercicio escrito difícil: si la IA no responde o no salen ideas. */
export function castFallback(rpg, { exercises, level, rnd }) {
  const run = rpg.run, typed = near(exercises, level).filter((e) => e.type !== "mc" && [...run.topics, "Key word transformation", "Open cloze"].includes(e.topic));
  const fresh = typed.filter((e) => !run.used.includes(e.id)), ex = pick(fresh.length ? fresh : typed, rnd);
  run.used.push(ex.id);
  run.cast.ex = ex.id;
}
/** verdict: "correct" crítico, "minor" golpe normal, "wrong" contraataque. */
export function resolveCast(rpg, verdict, input, rnd) {
  const run = rpg.run, { cast } = run, m = mods(rpg), hero = heroStats(rpg);
  const last = (run.last = { ok: verdict !== "wrong", verdict, input, dmg: 0, xp: { correct: 25, minor: 12, wrong: 0 }[verdict] });
  run.total++; run.round = 0; run.phase = "castdone";
  if (last.ok) run.ok++;
  if (verdict === "wrong") {
    getHit(rpg, stepOf(run).atk * (cast.finisher ? 1.2 : 1), rnd);
    if (run.hp <= 0) run.phase = "lost";
  } else if (cast.finisher) {
    // Perfecta = fatality. Con pequeños fallos el boss aguanta, salvo que ya lo hayas intentado o sea un ejercicio.
    last.fatality = verdict === "correct" && !cast.ex;
    if (last.fatality || cast.ex || run.tries) { last.dmg = run.foe.hp; last.kill = true; slay(rpg, rnd); }
    else last.held = true;
  } else {
    last.crit = verdict === "correct";
    // Con tus propias frases pega la mejor de las dos: también los magos.
    strike(rpg, roll(Math.max(hero.str, hero.int) * (last.crit ? 1 + hero.crit : 1.6) * m.dmg * m.cast, rnd), last.crit ? MANA_PERFECT : MANA_TYPED, rnd);
  }
  if (cast.finisher) { run.tries++; run.round = ROUNDS_PER_CAST - 1; }
  return last;
}

/** Una pieza al azar de lo que puede salir aquí. A más profundidad, más nivel. */
function drop(rpg, source, rnd, twice = false, atLeast = null) {
  const run = rpg.run, { level, fortune } = heroStats(rpg), boss = source.toLowerCase().includes("boss") ? stepOf(run).sprite : null;
  let rarity = rollRarity(source, fortune, rnd, twice);
  if (atLeast && rarityRank(rarity) < rarityRank(atLeast)) rarity = atLeast;
  // Sale el doble lo que llena un hueco vacío o, entre las de jefe, lo que aún no has visto.
  const fav = (kind, id) => (BASES[id].boss ? !rpg.found.includes(id) : KINDS[kind].slots.some((s) => !rpg.worn[s]) && !(rpg.worn.main && kind === "shield" && twoHanded(rpg)));
  return makeItem(pickBase(rarity, run.home, boss, rnd, fav), rarity, level + 2 * (depthOf(run) - 1), rnd);
}
function bossLoot(rpg, rnd) {
  const { run } = rpg, source = secondForm(run) ? "trueBoss" : "boss", length = lengthOf(run);
  const sure = ["legendary", "epic"].find((r) => rpg.dry[r] + 1 >= PITY[r]);
  const loot = [drop(rpg, source, rnd, length.twice, sure)];
  if (run.last.fatality || rnd() < length.second) loot.push(drop(rpg, source, rnd));
  return [...loot, "amulet"];
}
export const BAG_MAX = 120;
/** ¿Llevas ya el máximo de este consumible? */
export const isFull = (rpg, id) => rpg.items[id] >= (ITEMS[id].max ?? Infinity);
/** Guarda un consumible (su id) o una pieza de equipo. Lo que va en un hueco vacío se pone solo. Devuelve lo guardado, o { left: id } si no cabía. */
export function gain(rpg, it) {
  if (typeof it === "string") {
    if (isFull(rpg, it)) return { left: it };
    rpg.items[it]++;
  } else {
    it.id = rpg.nextId++;
    rpg.bag.push(it);
    if (!rpg.found.includes(it.base)) { rpg.found.push(it.base); it.fresh = true; }
    const slot = KINDS[BASES[it.base].kind].slots.find((s) => !rpg.worn[s]);
    if (slot && !(slot === "off" && twoHanded(rpg)) && !(KINDS[BASES[it.base].kind].both && rpg.worn.off)) equip(rpg, it, slot);
    if (rpg.bag.length > BAG_MAX) { // mochila llena: se desmonta la peor
      const worst = rpg.bag.filter((i) => i !== it && !isWorn(rpg, i)).sort((a, b) => rarityRank(a.rarity) - rarityRank(b.rarity) || a.level - b.level)[0];
      dismantle(rpg, [worst]);
    }
  }
  rpg.run?.loot.push(typeof it === "string" ? it : { ...it });
  return it;
}
const twoHanded = (rpg) => { const w = wornItem(rpg, "main"); return !!w && !!KINDS[BASES[w.base].kind].both; };
// Más vida máxima también suma a la vida actual; menos, la recorta.
function keepHealth(rpg, change) {
  const before = heroStats(rpg).maxHp;
  change();
  const max = heroStats(rpg).maxHp;
  if (rpg.run && rpg.run.phase !== "lost") rpg.run.hp = Math.min(max, rpg.run.hp + Math.max(0, max - before));
}
/** Huecos donde cabe una pieza. */
export const slotsFor = (item) => KINDS[BASES[item.base].kind].slots;
/** Hueco que usaría una pieza: uno vacío o, si no hay, el de la peor de las que lleva puestas. */
export function bestSlot(rpg, item, score) {
  const slots = slotsFor(item);
  if (BASES[item.base].kind === "dagger" && twoHanded(rpg)) return "main";
  return slots.find((s) => !rpg.worn[s]) || [...slots].sort((a, b) => score(wornItem(rpg, a)) - score(wornItem(rpg, b)))[0];
}
/** Piezas que habría que quitarse para poner esta en ese hueco. */
export function displaced(rpg, item, slot) {
  const out = [wornItem(rpg, slot)];
  if (KINDS[BASES[item.base].kind].both) out.push(wornItem(rpg, "off"));
  if (slot === "off" && twoHanded(rpg)) out.push(wornItem(rpg, "main"));
  return out.filter((i) => i && i.id !== item.id);
}
export function equip(rpg, item, slot = slotsFor(item)[0]) {
  keepHealth(rpg, () => {
    const off = [item, ...displaced(rpg, item, slot)].map((i) => i.id);
    for (const s in SLOTS) if (off.includes(rpg.worn[s])) delete rpg.worn[s];
    rpg.worn[slot] = item.id;
    delete item.fresh;
  });
}
export const unequip = (rpg, slot) => keepHealth(rpg, () => { delete rpg.worn[slot]; });
/** Cómo quedarían las stats con esa pieza puesta: { stat: diferencia }. */
export function compare(rpg, item, slot) {
  const now = heroStats(rpg), copy = structuredClone({ ...rpg, run: null });
  const mine = copy.bag.find((i) => i.id === item.id) || { ...item, id: -1 }; // las del cofre aún no son tuyas
  if (mine.id === -1) copy.bag.push(mine);
  equip(copy, mine, slot);
  const then = heroStats(copy);
  return Object.fromEntries(["hp", "str", "int", "agi", "def", "focus", "luck"].map((k) => [k, then[k] - now[k]]).filter(([, d]) => d));
}

export function canUse(rpg, id, ex) {
  const run = rpg.run;
  if (!rpg.items[id] || !["ask", "cast", ...(id === "potion" ? ["map"] : [])].includes(run?.phase)) return false;
  if (id === "potion") return run.dungeon !== "tower" && run.hp < heroStats(rpg).maxHp;
  if (id === "aegis") return !run.shield;
  const { q } = run;
  if (id === "scroll" && q) return q.kind === "recall" ? !q.hint : q.kind === "bank" && !q.hint && (!q.options || q.options.length > 2) && !!ex;
  return false;
}
export function useItem(rpg, id, ex, rnd) {
  if (!canUse(rpg, id, ex)) return false;
  const run = rpg.run;
  rpg.items[id]--;
  if (id === "potion") { const max = heroStats(rpg).maxHp; run.hp = Math.min(max, run.hp + Math.round(max * POTION)); }
  if (id === "aegis") run.shield = true;
  if (id === "scroll") {
    const { q } = run;
    if (q.options) {
      const keep = pick(q.options.filter((o) => !ex.answer.includes(o)), rnd);
      q.options = q.options.filter((o) => ex.answer.includes(o) || o === keep);
    } else {
      const words = (q.word?.front.replace(/^to /, "") || ex.answer[0]).split(" ");
      q.hint = words.length > 1 ? words.slice(0, Math.ceil(words.length / 3)).join(" ") + " …" : words[0].slice(0, 2) + "…";
    }
  }
  return true;
}
export function rest(rpg) {
  const max = heroStats(rpg).maxHp;
  rpg.run.hp = Math.min(max, rpg.run.hp + Math.round(max * 0.5));
}
