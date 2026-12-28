// La Torre Infinita (sin DOM): pisos sin fin con una sola vida y récord semanal. El combate es el de rpg.js.
// Cada cinco pisos forman un ala con el ambiente, los enemigos y los temas de una mazmorra, y la cierra un guardián.
//   rpg.tower = { week, floor, last, best, climbs }   floor = récord de esta semana, last = el de la anterior, best = el de siempre
import { DUNGEONS, OMENS, TRAITS } from "./rpg.js";
import { mondayOf } from "./quests.js";
import { shuffled } from "./quiz.js";

export const WING = 5;        // pisos por ala
export const BREATH = 0.08;   // vida que se recupera al superar cada piso
// Los golpes crecen más que la vida, y cada vez más deprisa: los combates no se alargan y tarde o temprano se cae.
const HP = { base: 18, grow: 0.04, speed: 0 }, ATK = { base: 9, grow: 0.07, speed: 0.007 };
const GUARDIAN = { hp: 2, atk: 1.2 };
const TRUE_FORM = 15;         // desde este piso los ecos salen con su segunda forma

const pick = (a, rnd) => a[Math.floor(rnd() * a.length)];
export const isGuardianFloor = (floor) => floor % WING === 0;
export const newWing = (run) => run.floor % WING === 1;
/** De 0 a 1: cuánto se endurece el inglés (más preguntas del nivel siguiente y menos de elegir). */
export const hardness = (run) => (run.floor ? Math.min(1, (run.floor - 1) / 25) : 0);

/** Prepara el siguiente paso: otro piso o, tras un guardián, el rellano. */
export function climb(rpg, rnd) {
  const { run } = rpg;
  if (run.steps[0]?.guardian) { run.steps = [{ type: "landing" }]; run.step = -1; return; }
  run.floor++;
  if (newWing(run)) enterWing(run, rnd);
  run.steps = [isGuardianFloor(run.floor) ? guardian(rpg, rnd) : foe(run, rnd)];
  run.step = -1;
}
function enterWing(run, rnd) {
  // Pasan las seis mazmorras antes de repetir, y nunca dos alas iguales seguidas.
  if (!run.wings.length) run.wings = shuffled(Object.keys(DUNGEONS).filter((id) => id !== run.home), rnd);
  const id = run.wings.shift(), d = DUNGEONS[id];
  Object.assign(run, { home: id, theme: d.theme, topics: d.topics, beasts: shuffled(d.foes, rnd), omen: pick(Object.keys(OMENS).filter((o) => o !== run.omen), rnd) });
  if (OMENS[run.omen].shield) run.shield = true;
}
const grown = ({ base, grow, speed }, floor) => base * (1 + grow * (floor - 1) + speed * (floor - 1) ** 2);
function foe(run, rnd, extra = { hp: 1, atk: 1 }) {
  const [name, sprite, own] = run.beasts[(run.floor - 1) % WING], trait = own || (run.floor > 2 * WING ? pick(Object.keys(TRAITS), rnd) : undefined), t = TRAITS[trait] || { hp: 1, atk: 1 };
  return { type: "foe", name, sprite, trait, hp: Math.round(grown(HP, run.floor) * t.hp * extra.hp), atk: Math.round(grown(ATK, run.floor) * t.atk * extra.atk) };
}
/** El eco de un jefe que ya hayas vencido en su mazmorra; si no hay ninguno, un capitán, para no desvelar jefes. */
function guardian(rpg, rnd) {
  const { run } = rpg, known = DUNGEONS[run.home].bosses.filter((b) => rpg.bosses[b.sprite]), base = foe(run, rnd, GUARDIAN);
  if (!known.length) return { ...base, guardian: true, name: `Captain ${base.name}` };
  const { name, sprite, rage } = pick(known, rnd);
  return { ...base, guardian: true, name: `Echo of ${name}`, sprite: run.floor >= TRUE_FORM ? `${sprite}_2` : sprite, rage };
}

// ---------------------------------------------------------------- récord
const NONE = { week: "", floor: 0, last: 0, best: 0, climbs: 0 };
function weekBefore(monday) { const d = new Date(`${monday}T12:00:00`); d.setDate(d.getDate() - 1); return mondayOf(d.toLocaleDateString("sv-SE")); }
/** Récords vistos desde un día AAAA-MM-DD. El de la semana vuelve a cero cada lunes. */
export function towerRecord(rpg, day) {
  const rec = { ...NONE, ...rpg.tower }, week = mondayOf(day);
  return rec.week === week ? rec : { ...rec, week, floor: 0, last: rec.week === weekBefore(week) ? rec.floor : 0 };
}
export const countClimb = (rpg, day) => { const rec = towerRecord(rpg, day); rpg.tower = { ...rec, climbs: rec.climbs + 1 }; };
/** Apunta un piso superado y devuelve su premio: { xp, shards, record?, bonus? }. */
export function clearFloor(rpg, day) {
  const { floor } = rpg.run, rec = towerRecord(rpg, day), guard = isGuardianFloor(floor), wing = floor / WING;
  const out = guard ? { xp: 30 + 3 * floor, shards: 1 + wing } : { xp: 10 + Math.floor(floor / 2), shards: 0 };
  // Cada guardián paga un extra la primera vez de cada semana.
  if (guard && floor > rec.floor) { out.bonus = 2 + wing; out.shards += out.bonus; }
  if (floor > rec.floor) rec.floor = floor;
  if (floor > rec.best) { out.record = rec.best > 0; rec.best = floor; }
  rpg.tower = rec;
  return out;
}
