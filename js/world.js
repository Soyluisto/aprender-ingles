// Reglas del mundo explorable (sin DOM). El contenido está en world-data.js y el estado en stats.rpg.world (primera zona)
// y stats.rpg.zones (las demás), así que se sincroniza con el resto de la partida y empieza de nuevo con ella.
import { DUNGEONS, gain, heroStats, levelOf, OMENS, startOuting } from "./rpg.js";
import { BASES, makeItem, pickBase } from "./items.js";
import { topicsNear, weakSpots } from "./levels.js";
import { shuffled } from "./quiz.js";
import { eventsOf, QUESTS, ZONES } from "./world-data.js";

const HOME = "marches";
const DAILY = ["foe", "foe", "foe", "chest", "event", "shrine"]; // lo que se reparte cada día entre los puntos con daily; si hay más puntos, lo demás son enemigos
export const TURNS = 6;          // mensajes por conversación
export const PASS = 2;           // objetivos que bastan para que salga bien
const EVENT_HURT = 15, FALL_HEALTH = 40, SHOP = { potion: 5, scroll: 4, aegis: 6 }, FRIEND_PRICE = 0.6, ELITE_BACK = 0.35; // probabilidad diaria de que vuelva un semijefe vencido

/** Azar repetible: con la misma semilla (el día) sale lo mismo en todos tus dispositivos. */
function seeded(text) {
  let a = 0;
  for (const c of text) a = (Math.imul(a, 31) + c.charCodeAt(0)) | 0;
  return () => { a = (a + 0x6d2b79f5) | 0; let t = Math.imul(a ^ (a >>> 15), 1 | a); t = (t + Math.imul(t ^ (t >>> 7), 61 | t)) ^ t; return ((t ^ (t >>> 14)) >>> 0) / 4294967296; };
}

const zoneId = (w) => w.zone || HOME;
export const zoneOf = (w) => ZONES[zoneId(w)];
export const pointsOf = (w) => zoneOf(w).points;
const newZone = (zone) => ({ zone, at: ZONES[zone].start, passed: [ZONES[zone].start], day: "", done: [], hp: 100, quests: {}, talk: null });
const stateOf = (rpg, zone) => (zone === HOME ? (rpg.world ||= newZone(zone)) : ((rpg.zones ||= {})[zone] ||= newZone(zone)));
/** Estado de la zona en la que estás, al día. passed = puntos superados alguna vez; done = lo ya hecho hoy; hp = % de vida. */
export function worldOf(rpg, day) {
  const w = stateOf(rpg, ZONES[rpg.zone] ? rpg.zone : HOME);
  if (w.day !== day) Object.assign(w, { day, done: [], hp: 100 });
  return w;
}
/** Cambia de zona. La vida viaja contigo. */
export function travel(rpg, zone, day) {
  const { hp } = worldOf(rpg, day);
  rpg.zone = zone;
  worldOf(rpg, day).hp = hp;
}
/** Lo que hay hoy en cada punto: { cross: { type: "foe", foe }, … , omen, elites: semijefes a la vista }. */
export function dailyPlan(rpg, w) {
  const zone = zoneOf(w), { points } = zone, rnd = seeded(`${zoneId(w)} ${w.day}`), ids = Object.keys(points).filter((id) => points[id].daily);
  const kinds = shuffled([...DAILY, ...Array(Math.max(0, ids.length - DAILY.length)).fill("foe")], rnd), foes = shuffled(DUNGEONS[zone.dungeon].foes, rnd), events = eventsOf(zoneId(w)), event = shuffled(events, rnd)[0], plan = {};
  ids.forEach((id, i) => {
    const type = kinds[i % kinds.length], own = points[id].foes;
    plan[id] = { type, ...(type === "foe" ? { foe: own ? own[Math.floor(rnd() * own.length)] : foes[i % foes.length] } : type === "event" ? { event } : {}) };
  });
  const omens = Object.keys(OMENS), items = Object.keys(SHOP), omen = omens[Math.floor(rnd() * omens.length)], sale = items[Math.floor(rnd() * items.length)];
  // Un semijefe espera en su sitio hasta que lo vences; después solo vuelve algunos días.
  const elites = (zone.elites || []).filter((e) => { const back = rnd() < ELITE_BACK; return !w.done.includes(e.sprite) && (back || !rpg.bosses[e.sprite]); });
  return { points: plan, omen, sale, elites };
}
export const price = (id, friend) => (friend ? Math.ceil(SHOP[id] * FRIEND_PRICE) : SHOP[id]);
/** Texto de un punto, que puede cambiar con lo que decidiste. */
export const pointText = (w, id) => pointsOf(w)[id].later?.findLast(([key, value]) => w[key] === value)?.[2] || pointsOf(w)[id].text;
/** Quién vende hoy en este punto, si vende alguien: { seller, friend }. */
export function shopAt(w, id) {
  const { shop, friend } = pointsOf(w)[id];
  if (friend && w[friend[0]] === friend[1]) return { seller: "Marn", friend: true };
  return shop && w.verdict !== "blame" && !(shop.closed && current(w)?.id === shop.closed) ? shop : null;
}

// ---------------------------------------------------------------- moverse
const NEIGHBOURS = Object.fromEntries(Object.entries(ZONES).map(([zone, { points }]) => {
  const near = Object.fromEntries(Object.keys(points).map((id) => [id, []]));
  for (const [id, p] of Object.entries(points)) for (const to of p.to) { near[id].push(to); near[to].push(id); }
  return [zone, near];
}));
const near = (w, id) => NEIGHBOURS[zoneId(w)][id];
/** Se puede ir a un punto si está superado o si toca con uno que lo está. */
export const canReach = (w, id) => w.passed.includes(id) || near(w, id).some((n) => w.passed.includes(n));
/** Camino más corto por puntos superados, sin contar el de salida; null si no se puede llegar. */
export function pathTo(w, id) {
  const from = { [w.at]: null }, queue = [w.at];
  while (queue.length) {
    const at = queue.shift();
    if (at === id) { const path = []; for (let p = id; p !== w.at; p = from[p]) path.unshift(p); return path; }
    if (at !== w.at && !w.passed.includes(at)) continue;
    for (const n of near(w, at)) if (!(n in from)) { from[n] = at; queue.push(n); }
  }
  return null;
}
const pass = (w, id) => { if (!w.passed.includes(id)) w.passed.push(id); };
/** ¿Hay algo que superar antes de seguir desde aquí? */
export const blocked = (w, id) => !w.passed.includes(id);
export function arrive(w, id) {
  w.at = id;
  const p = pointsOf(w)[id];
  if (!p.daily && !(p.needs && !w.quests[p.needs]?.done)) pass(w, id);
}
/** Marca como hecho lo de hoy en el punto actual y abre el camino. */
export function finishPoint(w) { if (!w.done.includes(w.at)) w.done.push(w.at); pass(w, w.at); }

// ---------------------------------------------------------------- misiones
/** Estado de una misión: "done", "open" o "locked". */
export function questStatus(w, id) {
  const { quests, free } = zoneOf(w), done = (q) => !!w.quests[q]?.done;
  if (done(id)) return "done";
  return (free ? (QUESTS[id].after || []).every(done) : quests.find((q) => !done(q)) === id) ? "open" : "locked";
}
const stepAt = (w, id, n, failed) => {
  const raw = QUESTS[id].steps[n];
  if (!raw) return null;
  const step = raw.by ? { ...raw, ...(raw.by[w[raw.on || "side"]] || raw.by.other || Object.values(raw.by)[0]) } : raw;
  return failed && step.lose ? { at: step.at, on: step.on, ...step.lose } : step;
};
/** Misión en curso, con su paso ya adaptado a lo que elegiste antes: la que has marcado o la primera disponible. */
export function current(w) {
  const open = zoneOf(w).quests.filter((q) => questStatus(w, q) === "open"), id = open.includes(w.quest) ? w.quest : open[0];
  if (!id) return null;
  const state = (w.quests[id] ||= { step: 0, stars: 0 });
  return { id, quest: QUESTS[id], state, step: stepAt(w, id, state.step, state.failed) };
}
export function chooseQuest(w, id) { if (questStatus(w, id) === "open") w.quest = id; }
/** Punto del mapa al que lleva la misión, o null si hay que deducirlo. */
export const questPoint = (w) => { const c = current(w); return !c ? null : c.step.type === "clue" && c.state.read ? null : c.step.at; };
/** Ruta de una misión: [{ id, state: "done" | "now" | "later" }]. */
export function routeOf(w, id) {
  const state = w.quests[id], { route } = QUESTS[id], step = state && !state.done && stepAt(w, id, state.step), now = state?.done ? route.length : step ? route.indexOf(step.at) : 0;
  return route.map((p, i) => ({ id: p, state: i < now ? "done" : i === now ? "now" : "later" }));
}

const merge = (a, b = {}) => ({ xp: a.xp + (b.xp || 0), shards: a.shards + (b.shards || 0), items: [...a.items, ...(b.items || [])] });
/** Entrega { xp, shards, items } y lo devuelve; la XP la suma quien llama, que es quien avisa de subidas de nivel. */
export function give(rpg, prize) {
  const got = merge({ xp: 0, shards: 0, items: [] }, prize);
  rpg.shards += got.shards;
  got.items = got.items.map((i) => gain(rpg, i));
  return got;
}
/** Pasa al paso siguiente. Si era el último, cierra la misión y devuelve el premio. */
export function advanceQuest(rpg, w, stars = 0, rnd = Math.random) {
  const { quest, state, id } = current(w), { needs } = pointsOf(w)[w.at];
  state.stars += stars;
  do state.step++; while (stepAt(w, id, state.step)?.skip);
  for (const k of ["read", "won", "failed", "missed"]) delete state[k];
  if (!needs) pass(w, w.at); // resolver un paso de misión también abre el camino
  if (state.step < quest.steps.length) return null;
  state.done = true;
  if (id === needs) pass(w, w.at);
  const { reward } = quest, best = state.stars >= (quest.bestAt || 3), items = [...reward.items, ...(best ? reward.best : [])], level = levelOf(rpg.xp);
  if (reward.gear) items.push(makeItem(pickBase(reward.gear, zoneOf(w).dungeon, null, rnd), reward.gear, level, rnd));
  if (reward.piece) items.push(makeItem(reward.piece, BASES[reward.piece].rarity, level, rnd));
  const boon = reward.boon?.[w.side];
  const got = give(rpg, { xp: reward.xp + (best ? 30 : 0), shards: reward.shards, items });
  if (boon && !rpg.boons.includes(boon)) { rpg.boons.push(boon); got.boon = boon; }
  return { ...got, quest: id, best, epilogue: quest.epilogue?.[w[quest.epilogueOn || "side"]] };
}

// ---------------------------------------------------------------- conversaciones
export function startTalk(w, step) { w.talk = { at: w.at, history: [], met: [], turns: 0, status: "open", script: null, price: step.price || 0, step: current(w).state.step, quest: current(w).id }; return w.talk; }
/** Suma los objetivos conseguidos en un mensaje y mira si la conversación ha terminado. Si hay un precio, termina al cerrar el trato. */
export function scoreTurn(talk, step, met, deal = false) {
  const fresh = step.goals.map((g) => g.id).filter((id) => met.includes(id) && !talk.met.includes(id));
  talk.met.push(...fresh); talk.turns++;
  if (step.price ? deal : talk.met.length === step.goals.length) talk.status = "won";
  else if (talk.turns >= (talk.script ? step.script.length : TURNS)) talk.status = talk.met.length >= PASS ? "won" : "lost";
  return fresh;
}
/** Lo último que ha pedido el vendedor o, con el trato cerrado, lo acordado. Es lo que se enseña y lo que se cobra. */
export const priceOf = (talk, step) => talk.price ?? step.price ?? 0;
const NUMBERS = ["zero", "one", "two", "three", "four", "five", "six", "seven", "eight", "nine", "ten", "eleven", "twelve"];
/** Apunta el precio que ha dicho el personaje. Devuelve si hay trato. */
export function hearPrice(talk, step, { price, deal, reply }) {
  if (!step.price) return false;
  const valid = (n) => Number.isInteger(n) && n > 0 && n <= step.price;
  // Al cerrar el trato manda lo que se lee en el chat: si la frase nombra una sola cifra, es esa. "One" no cuenta, porque suele ser pronombre.
  const said = [...new Set((String(reply).toLowerCase().match(/\d+|[a-z]+/g) || []).map((x) => (/\d/.test(x) ? +x : NUMBERS.indexOf(x))).filter((n) => n > 1))];
  if (deal === true && said.length === 1 && valid(said[0])) talk.price = said[0];
  else if (valid(price)) talk.price = price;
  return deal === true;
}
/** Frase del personaje en la versión con respuestas escritas, según haya ido la respuesta anterior, y el precio que deja dicho. */
export function scriptLine(talk, step) {
  const line = step.script[talk.turns] || step.close, went = !talk.turns || talk.met.includes(step.goals[talk.turns - 1].id);
  const now = NUMBERS[priceOf(talk, step)] || "";
  return went || !line.no ? { say: line.say, price: line.price ?? priceOf(talk, step) }
    : { say: line.no.replace("{price}", now[0]?.toUpperCase() + now.slice(1)), price: priceOf(talk, step) };
}
/** Cobra lo acordado. Si no te llega, el resto queda en nada: nadie se queda atascado por fragmentos. */
export function pay(rpg, amount) { const paid = Math.min(rpg.shards, amount); rpg.shards -= paid; return paid; }

// ---------------------------------------------------------------- salidas y vida
const heal = (w, hp) => { w.hp = Math.max(5, Math.min(100, hp)); };
export const rest = (w) => { w.hp = 100; finishPoint(w); };
export const hurt = (w) => heal(w, w.hp - EVENT_HURT);
/** De qué salen las preguntas de una zona a medida: { weak: los temas que peor llevas, all: todos los de tu nivel }. */
export function focusOf({ exercises, level, topicStats }) {
  const all = topicsNear(exercises, level);
  return { weak: weakSpots(topicStats, all), all };
}
/** Sale del mapa a pelear o a una prueba, con las mismas salas y reglas que las mazmorras. goal = para qué: { quest } | { prep } | { elite } | { lair } | nada (lo del día). */
function go(rpg, w, what, goal, env) {
  const zone = zoneOf(w), { weak, all } = focusOf(env), topics = !zone.tailored ? DUNGEONS[zone.dungeon].topics : weak.length ? weak : all;
  startOuting(rpg, what, { zone: zoneId(w), at: w.at, goal, home: zone.dungeon, theme: zone.theme, topics, tailored: zone.tailored, omen: dailyPlan(rpg, w).omen, health: w.hp / 100, power: goal?.power, length: goal?.length }, env);
}
export function startPoint(rpg, w, plan, env) {
  const here = plan.points[w.at];
  go(rpg, w, here.type === "foe" ? { foes: [here.foe] } : { chest: true }, null, env);
}
export const startElite = (rpg, w, elite, env) => go(rpg, w, { elite }, { elite: elite.sprite }, env);
const trial = ({ of = 3, need = 2, npc }) => ({ of, need, ...(npc ? { name: npc.name, sprite: npc.sprite } : {}) });
/** Pelea o prueba del paso actual de la misión. */
export function startStep(rpg, w, env) {
  const { id, state, step } = current(w);
  go(rpg, w, step.type === "trial" ? { trial: trial(step) } : step.elite ? { elite: step.elite } : { foes: step.foes }, { quest: id, step: state.step }, env);
}

/** El boss de la zona: { state: "hidden" | "waiting" | "beaten" | "over", prep: [{ id, has, text }] }. */
export function lairOf(rpg, w) {
  const { lair } = zoneOf(w);
  if (!lair || !w.quests[lair.after]?.done) return { state: "hidden" };
  const has = { ...w.flags, drum: ["trick", "keep"].includes(w.drum) };
  return { ...lair, state: w[lair.end.save] ? "over" : w.flags?.beaten ? "beaten" : "waiting", has, prep: Object.entries(lair.prep).map(([id, p]) => ({ id, has: !!has[id], text: has[id] ? p.yes : p.no })) };
}
/** Ayuda para el boss que aún falta y se puede conseguir en este punto. */
export function prepHere(rpg, w) {
  const { state, has, prep } = lairOf(rpg, w);
  if (state !== "waiting") return null;
  const id = Object.keys(zoneOf(w).lair.prep).find((k) => zoneOf(w).lair.prep[k].at === w.at && !has[k]);
  return prep && id ? { id, ...zoneOf(w).lair.prep[id] } : null;
}
export const startPrep = (rpg, w, prep, env) => go(rpg, w, { trial: trial(prep) }, { prep: prep.id }, env);
/** El combate contra el boss cambia con lo que llevas: la sal quita la coraza, la compuerta evita la inundación y el tambor lo aturde en cada fase. */
export function startLair(rpg, w, env) {
  const { foe, power, has } = lairOf(rpg, w), { weak, all } = focusOf(env);
  const phases = foe.phases.map(({ shell, flood, dry, ...p }) => ({ ...p, ...(dry && has.sluice ? { text: dry } : {}), ...(shell && !has.salt ? { shell } : {}), ...(flood && !has.sluice ? { flood } : {}) }));
  const boss = { ...foe, phases, stun: has.drum, rage: { ...foe.rage, topics: (weak.length ? weak : shuffled(all, env.rnd)).slice(0, 3) } };
  go(rpg, w, { boss }, { lair: true, power, length: "long" }, env);
}

export const setFlag = (w, id) => { (w.flags ||= {})[id] = true; };
/** Al volver de una salida. Caer no cuesta nada ganado: despiertas en la entrada de la zona con poca vida. */
export function endOuting(rpg) {
  const { run } = rpg;
  if (!run) return;
  const w = stateOf(rpg, run.zone || HOME), { goal } = run;
  if (run.phase === "lost") { w.at = zoneOf(w).start; w.hp = FALL_HEALTH; w.fell = true; return; }
  if (run.at) w.at = run.at; // por si te has movido con la salida a medias
  heal(w, Math.round((run.hp / heroStats(rpg).maxHp) * 100));
  const passed = !run.trap?.calm || run.ok >= run.steps.at(-1).need, flag = (id) => setFlag(w, id);
  if (!goal) return finishPoint(w);
  if (goal.elite) return void w.done.push(goal.elite);
  if (goal.lair) return flag("beaten");
  if (goal.prep) { w.note = passed; return passed && flag(goal.prep); }
  const c = current(w);
  if (c?.id !== goal.quest || c.state.step !== goal.step) return; // la misión ha cambiado desde entonces
  if (c.step.elite) w.done.push(c.step.elite.sprite);
  if (passed) { c.state.won = "yes"; if (c.step.flag) flag(c.step.flag); }
  else if (c.step.soft) c.state.won = "no";
  else w.note = false;
}
