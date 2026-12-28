// Reglas del mundo explorable (sin DOM). El contenido está en world-data.js y el estado en stats.rpg.world,
// así que se sincroniza con el resto de la partida y empieza de nuevo con ella.
import { DUNGEONS, gain, heroStats, levelOf, OMENS, startOuting } from "./rpg.js";
import { makeItem, pickBase } from "./items.js";
import { shuffled } from "./quiz.js";
import { EVENTS, QUESTS, ZONES } from "./world-data.js";

export const ZONE = "marches", zone = ZONES[ZONE], points = zone.points;
const DAILY = ["foe", "foe", "foe", "chest", "event", "shrine"]; // lo que se reparte cada día entre los puntos con daily
export const TURNS = 6;          // mensajes por conversación
export const PASS = 2;           // objetivos que bastan para que salga bien
const EVENT_HURT = 15, FALL_HEALTH = 40, SHOP = { potion: 5, scroll: 4, aegis: 6 };

/** Azar repetible: con la misma semilla (el día) sale lo mismo en todos tus dispositivos. */
function seeded(text) {
  let a = 0;
  for (const c of text) a = (Math.imul(a, 31) + c.charCodeAt(0)) | 0;
  return () => { a = (a + 0x6d2b79f5) | 0; let t = Math.imul(a ^ (a >>> 15), 1 | a); t = (t + Math.imul(t ^ (t >>> 7), 61 | t)) ^ t; return ((t ^ (t >>> 14)) >>> 0) / 4294967296; };
}

/** Estado del mundo, al día. passed = puntos superados alguna vez; done = lo ya hecho hoy; hp = % de vida. */
export function worldOf(rpg, day) {
  const w = (rpg.world ||= { at: zone.start, passed: [zone.start], day: "", done: [], hp: 100, quests: {}, talk: null });
  if (w.day !== day) Object.assign(w, { day, done: [], hp: 100 });
  return w;
}
/** Lo que hay hoy en cada punto: { cross: { type: "foe", foe }, … , omen }. */
export function dailyPlan(day) {
  const rnd = seeded(`${ZONE} ${day}`), ids = Object.keys(points).filter((id) => points[id].daily);
  const kinds = shuffled(DAILY, rnd), foes = shuffled(DUNGEONS[zone.dungeon].foes, rnd), events = shuffled(EVENTS, rnd), plan = {};
  ids.forEach((id, i) => {
    const type = kinds[i % kinds.length];
    plan[id] = { type, ...(type === "foe" ? { foe: foes[i % foes.length] } : type === "event" ? { event: EVENTS.indexOf(events[0]) } : {}) };
  });
  const omens = Object.keys(OMENS), items = Object.keys(SHOP);
  return { points: plan, omen: omens[Math.floor(rnd() * omens.length)], sale: items[Math.floor(rnd() * items.length)] };
}
export const price = (id) => SHOP[id];

// ---------------------------------------------------------------- moverse
const NEIGHBOURS = Object.fromEntries(Object.keys(points).map((id) => [id, []]));
for (const [id, p] of Object.entries(points)) for (const to of p.to) { NEIGHBOURS[id].push(to); NEIGHBOURS[to].push(id); }
/** Se puede ir a un punto si está superado o si toca con uno que lo está. */
export const canReach = (w, id) => w.passed.includes(id) || NEIGHBOURS[id].some((n) => w.passed.includes(n));
/** Camino más corto por puntos superados, sin contar el de salida; null si no se puede llegar. */
export function pathTo(w, id) {
  const from = { [w.at]: null }, queue = [w.at];
  while (queue.length) {
    const at = queue.shift();
    if (at === id) { const path = []; for (let p = id; p !== w.at; p = from[p]) path.unshift(p); return path; }
    if (at !== w.at && !w.passed.includes(at)) continue;
    for (const n of NEIGHBOURS[at]) if (!(n in from)) { from[n] = at; queue.push(n); }
  }
  return null;
}
const pass = (w, id) => { if (!w.passed.includes(id)) w.passed.push(id); };
/** ¿Hay algo que superar antes de seguir desde aquí? */
export const blocked = (w, id) => !w.passed.includes(id);
export function arrive(w, id) {
  w.at = id;
  const p = points[id];
  if (!p.daily && !(p.needs && !w.quests[p.needs]?.done)) pass(w, id);
}
/** Marca como hecho lo de hoy en el punto actual y abre el camino. */
export function finishPoint(w) { if (!w.done.includes(w.at)) w.done.push(w.at); pass(w, w.at); }

// ---------------------------------------------------------------- misiones
/** Misión en curso: la primera de la zona sin terminar, con su paso ya adaptado a lo que elegiste antes. */
export function current(w) {
  const id = zone.quests.find((q) => !w.quests[q]?.done);
  if (!id) return null;
  const state = (w.quests[id] ||= { step: 0, stars: 0 }), raw = QUESTS[id].steps[state.step], choice = w.side || "daughter";
  return { id, quest: QUESTS[id], state, step: raw.by ? { ...raw, ...raw.by[choice] } : raw };
}
/** Punto del mapa al que lleva la misión, o null si hay que deducirlo. */
export const questPoint = (w) => { const c = current(w); return !c ? null : c.step.type === "clue" && c.state.read ? null : c.step.at; };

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
  const { quest, state, id } = current(w);
  state.stars += stars; state.step++; delete state.read;
  if (state.step < quest.steps.length) return null;
  state.done = true;
  if (id === points[w.at].needs) pass(w, w.at);
  const { reward } = quest, best = state.stars >= 3, items = [...reward.items, ...(best ? reward.best : [])];
  if (reward.gear) items.push(makeItem(pickBase(reward.gear, zone.dungeon, null, rnd), reward.gear, levelOf(rpg.xp), rnd));
  const boon = reward.boon?.[w.side];
  const got = give(rpg, { xp: reward.xp + (best ? 30 : 0), shards: reward.shards, items });
  if (boon && !rpg.boons.includes(boon)) { rpg.boons.push(boon); got.boon = boon; }
  return { ...got, quest: id, best, epilogue: quest.epilogue?.[w.side] };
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
/** Combate o cofre del punto actual, con las mismas salas y reglas que las mazmorras. */
export function startPoint(rpg, w, plan, env) {
  const here = plan.points[w.at], d = DUNGEONS[zone.dungeon];
  startOuting(rpg, here.type === "foe" ? { foe: here.foe } : { chest: true }, { home: zone.dungeon, theme: zone.theme, topics: d.topics, omen: plan.omen, health: w.hp / 100 }, env);
}
/** Al volver de una salida. Caer no cuesta nada ganado: despiertas en el pueblo con poca vida. */
export function endOuting(rpg) {
  const w = rpg.world, { run } = rpg;
  if (!w || !run) return;
  if (run.phase === "lost") { w.at = zone.start; w.hp = FALL_HEALTH; w.fell = true; }
  else { heal(w, Math.round((run.hp / heroStats(rpg).maxHp) * 100)); finishPoint(w); }
}
