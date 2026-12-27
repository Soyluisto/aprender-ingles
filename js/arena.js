// Arena (sin DOM): combates 1 contra 1 automáticos, sin preguntas de inglés.
// Las stats, el equipo y los hechizos son los mismos de las mazmorras. fight() solo necesita dos personajes y una
// semilla, y con los mismos datos da siempre el mismo combate: servirá igual cuando el rival sea otro jugador.
import { spellOf, STYLES, styleOf } from "./items.js";
import { buildHero, heroStats, mods } from "./rpg.js";

const HP = 2.2;              // más vida que en las mazmorras, para que el combate dure
const MANA_HIT = 30, MANA_FULL = 100, HITS_PER_CRIT = 3;
const LUCKY = 0.05;          // crítico por sorpresa; la Suerte lo sube
const SUDDEN_DEATH = 24;     // a partir de este turno cada golpe es más fuerte: ningún combate se eterniza
const MAX_TURNS = 200;

/** Azar repetible (mulberry32). */
export function seeded(seed) {
  let a = seed >>> 0;
  return () => {
    a = (a + 0x6d2b79f5) >>> 0;
    let t = Math.imul(a ^ (a >>> 15), 1 | a);
    t = (t + Math.imul(t ^ (t >>> 7), 61 | t)) ^ t;
    return ((t ^ (t >>> 14)) >>> 0) / 4294967296;
  };
}

/** Un personaje listo para pelear. Las runas y presagios de una expedición a medias no cuentan aquí. */
export function fighter(rpg) {
  const solo = { ...rpg, run: null }, s = heroStats(solo), m = mods(solo), hp = Math.round(s.maxHp * HP);
  return {
    max: hp, hp, str: s.str * m.dmg, int: s.int * m.dmg * m.spell, agi: s.agi, dodge: s.dodge / 100,
    taken: m.taken * (1 - s.block / 100), crit: s.crit, critEvery: Math.max(2, HITS_PER_CRIT - m.crit), lucky: LUCKY + (s.fortune - 1) / 2,
    mana: 0, perHit: MANA_HIT * m.mana, heal: m.heal, spell: spellOf(solo), guard: !!STYLES[styleOf(solo)].guard, ready: styleOf(solo) === "daggers",
    streak: 0, sure: false,
  };
}

/**
 * Combate entero entre dos personajes. Devuelve { winner: 0 | 1, max, first, events }, con un suceso por golpe:
 * { who, kind: "hit" | "dodge" | "block" | "spell", dmg, crit, heal, name, color, hp: [a, b], mana: [a, b] }.
 */
export function fight(a, b, seed) {
  const rnd = seeded(seed), f = [fighter(a), fighter(b)], events = [];
  const vary = () => 0.8 + rnd() * 0.4;
  const first = rnd() < f[0].agi / (f[0].agi + f[1].agi) ? 0 : 1;
  const log = (who, kind, data = {}) => events.push({ who, kind, ...data, hp: f.map((x) => x.hp), mana: f.map((x) => Math.min(1, x.mana / MANA_FULL)) });
  const mend = (x, amount) => { const was = x.hp; x.hp = Math.min(x.max, x.hp + Math.round(amount)); return x.hp - was; };
  for (let turn = 0; turn < MAX_TURNS && f[0].hp && f[1].hp; turn++) {
    const who = (first + turn) % 2, me = f[who], foe = f[1 - who], rush = 1 + Math.max(0, turn - SUDDEN_DEATH) * 0.1;
    const harm = (raw) => { const dmg = Math.max(1, Math.round(raw * vary() * foe.taken * rush)); foe.hp = Math.max(0, foe.hp - dmg); return dmg; };
    if (foe.guard) { foe.guard = false; log(who, "block"); continue; }
    if (rnd() < foe.dodge) { me.streak = 0; log(who, "dodge"); continue; }
    const lucky = rnd() < me.lucky, crit = me.sure || lucky || ++me.streak >= me.critEvery;
    if (crit) { me.streak = 0; me.sure = false; }
    const dmg = harm(me.str * (crit ? me.crit : 1));
    me.mana += me.perHit;
    log(who, "hit", { dmg, crit, heal: mend(me, me.heal) });
    if (foe.hp && me.mana >= MANA_FULL) { // el hechizo no se puede esquivar
      me.mana -= MANA_FULL; me.sure = me.ready;
      const { name, color, power, heal } = me.spell, hit = harm(me.int * power);
      log(who, "spell", { name, color, dmg: hit, heal: mend(me, me.max * heal) });
    }
  }
  return { winner: f[0].hp / f[0].max >= f[1].hp / f[1].max ? 0 : 1, max: f.map((x) => x.max), first, events };
}

// ---------------------------------------------------------------- rivales
// Diez rivales del juego, de menos a más, mientras no haya otros jugadores. Solo llevan piezas de mazmorra:
// las de jefe se descubren jugando. fav = stat en la que gastan sus puntos de nivel.
export const RIVALS = [
  { id: "timmy", name: "Timmy Typo", hero: "human_m", level: 1, fav: "hp", theme: "town", line: "I practised this speach all morning.", gear: ["crypt_legs3"] },
  { id: "greta", name: "Greta Get-Up", hero: "dwarf_f", level: 2, fav: "hp", theme: "town", line: "I get up, I get ready, I get you.",
    gear: ["desert_onehand1", "crypt_chest1", "crypt_boots2"] },
  { id: "robin", name: "Robin Ought-To", hero: "elf_m", level: 3, fav: "agi", theme: "wild", line: "You ought to run. I certainly would.",
    gear: ["crypt_dagger1", "deep_dagger1", "desert_chest3", "crypt_boots1", "crypt_head1"] },
  { id: "bruna", name: "Bruna Because", hero: "minotaur_m", level: 4, fav: "str", theme: "forge", line: "Why am I going to win? Because.",
    gear: ["forge_great1", "forge_chest1", "forge_shoulders1", "forge_belt1", "forge_bracers1"] },
  { id: "edith", name: "Edith Already", hero: "human_f", level: 6, fav: "int", theme: "desert", line: "I have already won. You just haven't noticed yet.",
    gear: ["desert_staff1", "desert_chest4", "desert_head1", "desert_shoulders3", "desert_boots3", "crypt_ring1"] },
  { id: "walter", name: "Walter Whereas", hero: "dwarf_m", level: 8, fav: "def", theme: "crypt", line: "You are brave, whereas I am armoured.",
    gear: ["forge_onehand1", "crypt_shield1", "forge_chest3", "forge_head1", "forge_shoulders3", "forge_boots2"] },
  { id: "sable", name: "Sable Unseen", hero: "elf_f", level: 11, fav: "focus", theme: "vault", line: "It is said that nobody saw me coming.",
    gear: ["vault_dagger1", "library_dagger1", "vault_head3", "vault_shoulders2", "vault_chest2", "vault_bracers1", "library_legs2", "vault_boots1", "desert_ring1", "library_ring3", "desert_trinket2"] },
  { id: "cinder", name: "Cinder If-Not-When", hero: "draconian_red_m", level: 14, fav: "int", theme: "forge", line: "If you burn, it will be a first conditional.",
    gear: ["forge_staff1", "deep_chest3", "forge_shoulders2", "library_head3", "library_bracers1", "library_belt3", "library_legs1", "forge_ring2", "deep_ring1", "forge_trinket1"] },
  { id: "marguerite", name: "Dame Marguerite Moreover", hero: "human_f", level: 16, fav: "str", theme: "library", line: "I am stronger than you. Moreover, I am better dressed.",
    gear: ["library_onehand3", "library_shield2", "vault_head4", "library_shoulders1", "vault_chest1", "vault_bracers3", "library_belt1", "library_boots1", "library_ring1"] },
  { id: "nevermore", name: "Nevermore the Undefeated", hero: "minotaur_m", level: 20, fav: "str", theme: "deep", line: "Never have I lost. Never will I.",
    gear: ["library_great1", "forge_head3", "forge_shoulders1", "forge_chest3", "forge_bracers1", "forge_belt3", "vault_legs2", "vault_boots2", "vault_ring3", "forge_ring3", "vault_trinket2"] },
];
export const rivalById = (id) => RIVALS.find((r) => r.id === id);
const built = {};
/** Personaje de un rival, con la misma forma que stats.rpg. */
export function rivalHero(r) {
  if (!built[r.id]) {
    built[r.id] = buildHero(r.hero, r.level, r.gear.map((base) => [base]));
    built[r.id].points = { [r.fav]: Math.floor(r.level / 2) };
  }
  return built[r.id];
}

// ---------------------------------------------------------------- marcador
/** Victorias por rival, y totales. Vive en stats.rpg.arena, así que empieza de cero con cada partida nueva. */
export const recordOf = (rpg) => (rpg.arena ||= { won: 0, lost: 0, beaten: {} });
/** Rival que toca: el primero sin vencer y, cuando han caído todos, uno cualquiera. */
export const nextRival = (rpg, rnd) => RIVALS.find((r) => !recordOf(rpg).beaten[r.id]) || RIVALS[Math.floor(rnd() * RIVALS.length)];
/** Pelea contra un rival y apunta el resultado. */
export function challenge(rpg, rival, seed) {
  const result = fight(rpg, rivalHero(rival), seed), rec = recordOf(rpg);
  if (result.winner === 0) { rec.won++; result.firstWin = !rec.beaten[rival.id]; rec.beaten[rival.id] = (rec.beaten[rival.id] || 0) + 1; } else rec.lost++;
  return result;
}
