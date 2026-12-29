// Reglas del mundo explorable (sin DOM). El contenido está en world-data.js, world-vell.js y world-road.js, y el estado en stats.rpg:
//   trip    la misión de hoy: { day, quest, zone, n: intentos gastados, out: está fuera de Vell, won, before: cómo estaba la zona al salir,
//           got y shards: lo ganado fuera, spent: lo pagado, given: regalos de la misión ya dados, dog }
//   world   la zona de las Marches y zones, las demás: lo que se recuerda (misiones y decisiones) y por dónde vas en esta salida
// Todo se sincroniza con el resto de la partida y empieza de nuevo con ella.
import { DUNGEONS, gain, heroStats, levelOf, OMENS, POTION, startOuting } from "./rpg.js";
import { BASES, makeItem, pickBase } from "./items.js";
import { topicsNear, weakSpots } from "./levels.js";
import { shuffled } from "./quiz.js";
import { eventsOf, QUESTS, ZONES } from "./world-data.js";
import { CHOICES, DOGS, FINDS, FORK, ROAD, roadLines } from "./world-road.js";
import { VELL } from "./world-vell.js";

const HOME = "marches";
const DAILY = { foe: 45, chest: 15, event: 25, shrine: 5, quiet: 10 }; // lo que puede haber en un punto con daily que no sea de la misión, en %
export const TRIES = 3;          // intentos por misión y día
export const TURNS = 6;          // mensajes por conversación
export const PASS = 2;           // objetivos que bastan para que salga bien
const EVENT_HURT = 12, SHOP = { potion: 5, scroll: 4, aegis: 6 }, OFFER = 0.6, ELITE_BACK = 0.35; // ELITE_BACK = probabilidad de que vuelva un semijefe vencido

/** Azar repetible: con la misma semilla sale lo mismo en todos tus dispositivos. */
function seeded(text) {
  let a = 0;
  for (const c of text) a = (Math.imul(a, 31) + c.charCodeAt(0)) | 0;
  return () => { a = (a + 0x6d2b79f5) | 0; let t = Math.imul(a ^ (a >>> 15), 1 | a); t = (t + Math.imul(t ^ (t >>> 7), 61 | t)) ^ t; return ((t ^ (t >>> 14)) >>> 0) / 4294967296; };
}
/** Elige una clave de { clave: peso en % }; lo que falte hasta 100 es "quiet". */
function draw(weights, rnd) {
  let n = rnd() * 100;
  for (const [k, w] of Object.entries(weights)) if ((n -= w) < 0) return k;
  return "quiet";
}
const pick = (list, rnd) => list[Math.floor(rnd() * list.length)];

// ---------------------------------------------------------------- mapa de cada zona
/** Une los puntos de una zona con sus caminos: { points, near, lines }. Cada camino [a, b, paradas, trazado en px] añade puntos pequeños (road). */
function chart({ points, roads }) {
  const all = { ...points }, near = Object.fromEntries(Object.keys(points).map((id) => [id, []])), lines = [];
  for (const [a, b, stops, via = []] of roads) {
    const px = ({ x, y }) => [x * 3.84, y * 5.12], line = [px(points[a]), ...via, px(points[b])];
    const long = line.slice(1).map(([x, y], i) => Math.hypot(x - line[i][0], y - line[i][1])), total = long.reduce((s, n) => s + n, 0);
    let last = a, piece = [line[0]], walked = 0, k = 1;
    const link = (id, end) => { near[last].push(id); (near[id] ||= []).push(last); lines.push({ a: last, b: id, pts: [...piece, end] }); piece = [end]; last = id; };
    long.forEach((len, i) => {
      for (; k <= stops && (total * k) / (stops + 1) <= walked + len; k++) {
        const t = ((total * k) / (stops + 1) - walked) / len, at = [0, 1].map((j) => line[i][j] + (line[i + 1][j] - line[i][j]) * t), id = `${a}~${b}~${k}`;
        all[id] = { name: "The road", x: at[0] / 3.84, y: at[1] / 5.12, road: true };
        link(id, at);
      }
      walked += len;
      if (i < long.length - 1) piece.push(line[i + 1]);
    });
    link(b, line.at(-1));
  }
  return { points: all, near, lines };
}
const CHARTS = Object.fromEntries(Object.entries(ZONES).map(([id, z]) => [id, chart(z)]));

const zoneId = (w) => w.zone || HOME;
export const zoneOf = (w) => ZONES[zoneId(w)];
export const pointsOf = (w) => CHARTS[zoneId(w)].points;
export const linesOf = (w) => CHARTS[zoneId(w)].lines;
const near = (w, id) => CHARTS[zoneId(w)].near[id];
const stateOf = (rpg, zone) => {
  const w = zone === HOME ? (rpg.world ||= { zone, quests: {} }) : ((rpg.zones ||= {})[zone] ||= { zone, quests: {} });
  w.zone = zone;
  return w;
};
/** Estado de la zona de la expedición. passed = puntos superados; done = lo ya hecho; hp = % de vida; found = lo que acabas de encontrar. */
export function worldOf(rpg) {
  const w = stateOf(rpg, rpg.trip.zone), points = pointsOf(w);
  if (w.at && !points[w.at]) { // el mapa ha cambiado con la expedición en marcha: vuelve al último punto que sigue existiendo
    w.passed = w.passed.filter((id) => points[id]);
    w.at = w.passed.at(-1) || zoneOf(w).start;
    delete w.found;
  }
  return w;
}

/** Lo que hay en cada punto en esta salida: { cross: { type: "foe", foe }, …, omen, elites }. Solo se enseña al llegar. */
export function planOf(rpg, w) {
  const zone = zoneOf(w), rnd = seeded(`${zoneId(w)} ${w.seed}`), foes = DUNGEONS[zone.dungeon].foes, all = Object.values(zone.points).flatMap((p) => p.foes || []), plan = {};
  const events = shuffled(eventsOf(zoneId(w)), rnd), dogs = shuffled(DOGS, rnd), doubts = shuffled(CHOICES, rnd);
  for (const [id, p] of Object.entries(pointsOf(w))) {
    if (!p.daily && !p.road && !p.fork) continue;
    const type = p.fork && rnd() * 100 < FORK ? "choice" : draw(p.daily ? DAILY : ROAD, rnd), here = (plan[id] = { type });
    if (type === "foe") here.foe = pick(p.foes || (all.length ? all : foes), rnd);
    if (type === "event") { here.event = events.shift(); if (!here.event) here.type = "quiet"; }
    if (type === "dog") { here.event = dogs.shift(); if (!here.event) here.type = "quiet"; }
    if (type === "choice") { here.event = doubts.shift(); if (!here.event) here.type = "quiet"; }
    if (type === "item") here.item = pick(FINDS, rnd);
    if (type === "shards") here.shards = 1 + Math.floor(rnd() * 3);
    if (["quiet", "item", "shards", "bump"].includes(here.type)) here.text = pick(roadLines(zoneId(w), here.type), rnd);
  }
  const omen = pick(Object.keys(OMENS), rnd);
  // Un semijefe espera en su sitio hasta que lo vences; después solo vuelve algunas veces.
  const elites = (zone.elites || []).filter((e) => { const back = rnd() < ELITE_BACK; return !w.done.includes(e.sprite) && !(e.unless && w[e.unless[0]] === e.unless[1]) && (back || !rpg.bosses[e.sprite]); });
  return { points: plan, omen, elites };
}
/** Texto de un punto, que puede cambiar con lo que decidiste. */
export const pointText = (w, id) => pointsOf(w)[id].later?.findLast(([key, value]) => w[key] === value)?.[2] || pointsOf(w)[id].text;

// ---------------------------------------------------------------- Vell: la misión del día, salir y volver
const finished = (w, q) => !!(w.quests[q]?.wins || w.quests[q]?.done);
const zoneOfQuest = (q) => Object.keys(ZONES).find((z) => ZONES[z].quests.includes(q));
/** Misiones que podrían tocar: las que faltan y ya se pueden hacer; con todo hecho, cualquiera. Nunca la última que salió. */
function choices(rpg) {
  const all = Object.keys(ZONES).flatMap((z) => { const w = stateOf(rpg, z); return ZONES[z].quests.map((id) => ({ id, w })); }).filter(({ id }) => id !== rpg.trip?.quest);
  const open = all.filter(({ id, w }) => (QUESTS[id].after || []).every((q) => finished(w, q)) && (!QUESTS[id].hunt || lairOf(rpg, w).state !== "over"));
  const fresh = open.filter(({ id, w }) => !finished(w, id));
  return (fresh.length ? fresh : open.filter(({ id }) => !QUESTS[id].hunt)).map(({ id }) => id);
}
/** La misión de hoy, distinta para cada jugador. Si sigues fuera desde ayer, sigue siendo aquella hasta que vuelvas. */
export function tripOf(rpg, day) {
  if (rpg.trip && (rpg.trip.out || rpg.trip.day === day)) return rpg.trip;
  rpg.luck ||= Math.random().toString(36).slice(2, 10); // lo que hace que a cada jugador le toque otra cosa
  const quest = pick(choices(rpg), seeded(`${rpg.luck} ${day}`));
  return (rpg.trip = { day, quest, zone: zoneOfQuest(quest), n: 0, out: false, won: false });
}
export const triesLeft = (trip) => (trip.won ? 0 : TRIES - trip.n);
/** Sale por la puerta: gasta un intento y la misión empieza desde el principio, con toda la vida. */
export function depart(rpg) {
  const { trip } = rpg, w = stateOf(rpg, trip.zone), { start } = zoneOf(w), wins = w.quests[trip.quest]?.wins || (finished(w, trip.quest) ? 1 : 0);
  for (const k of ["day", "talk", "found", "note", "quest", "fell"]) delete w[k];
  Object.assign(w, { at: start, passed: [start], done: [], hp: 100, seed: Math.random().toString(36).slice(2, 10) });
  for (const q in w.quests) if (!w.quests[q].done) delete w.quests[q];
  for (const k of ["fell", "left"]) delete trip[k];
  Object.assign(trip, { n: trip.n + 1, out: true, before: structuredClone(w), worn: { ...rpg.worn }, got: [], shards: 0, spent: 0, given: trip.given || [], dog: false });
  w.quests[trip.quest] = { step: 0, stars: 0, wins };
  return w;
}
/** Deja la zona como estaba al salir: la misión no ha pasado. */
function undo(rpg) {
  const { trip } = rpg, w = worldOf(rpg);
  for (const k in w) delete w[k];
  Object.assign(w, trip.before);
}
function home(rpg) {
  const { trip } = rpg;
  if (!trip.won) undo(rpg);
  delete worldOf(rpg).talk;
  trip.out = false; rpg.vell = "gate"; rpg.run = null;
  delete trip.before; delete trip.worn;
}
/** La misión se queda a medias: se pierde todo lo encontrado fuera y se devuelve lo que pagaste en ella. Si llevabas puesto algo de lo perdido, vuelves con el equipo con el que saliste. */
function lose(rpg) {
  const { trip } = rpg;
  for (const it of trip.got) if (typeof it === "string") rpg.items[it] = Math.max(0, rpg.items[it] - 1);
  const lost = trip.got.filter((it) => typeof it !== "string").map((it) => it.id);
  rpg.bag = rpg.bag.filter((i) => !lost.includes(i.id));
  if (Object.values(rpg.worn).some((id) => lost.includes(id))) rpg.worn = Object.fromEntries(Object.entries(trip.worn || rpg.worn).filter(([, id]) => rpg.bag.some((i) => i.id === id)));
  rpg.shards = Math.max(0, rpg.shards - trip.shards + trip.spent);
}
/** Caer: despiertas en Vell sin lo encontrado y la misión empieza de nuevo si quedan intentos. */
function fall(rpg) {
  if (!rpg.trip.won) lose(rpg);
  rpg.trip.fell = true;
  home(rpg);
}
/** Volver a Vell. Con la misión sin terminar se pierde lo mismo que al caer. */
export function goHome(rpg) {
  const { trip } = rpg;
  if (!trip.won) {
    if (rpg.run?.zone) pocket(rpg);
    lose(rpg);
    trip.left = true;
  }
  home(rpg);
}
/** Apunta en la expedición lo ganado en una pelea. */
function pocket({ trip, run }) { trip.got.push(...run.loot.filter((it) => !it.left)); trip.shards += run.earned || 0; }
/** Lo encontrado fuera que se perdería al volver ahora: { items, shards }. */
export const haul = ({ trip, run }) => ({ items: trip.got.length + (run?.zone ? run.loot.length : 0), shards: trip.shards + (run?.zone ? run.earned || 0 : 0) });

/** Decisiones que abaratan el mercado: [zona, decisión, valor, lo que se lee]. */
const FRIENDS = [["mogun", "goat", "win", "Marn's cousins charge you like family."], ["tenth", "supper", "village", "The farmers of Umberwick charge you like family."], ["isles", "deal", "garrow", "The sailors of Halfprice Harbour charge you like family."],
  ["knee", "clay", "village", "The people of Kneedeep charge you like family."],
  ["fjord", "brenna", "open", "The people of Cutrope Camp have spoken well of you, and the market charges you like family."],
  ["gill", "map", "blank", "The people of Tallowhatch tell everybody about the hole in your map, and the market charges you like family."],
  ["steppe", "words", "exact", "On the steppe they sing about somebody who repeats things exactly, and both clans leave the good price on the table for you."],
  ["fair", "net", "take", "The artists haven't forgotten who ran through the fair with a net on their shoulder. For you there is always an artists' price."],
  ["omek", "recipe", "hornets", "In the camp they know that you helped Nemmi with her best recipe. Everybody laughs when you arrive, and they give you the good price."],
  ["skar", "pay", "assembly", "At Skarrow everybody has been paid because of you. The price that they give you is the price for members."],
  ["umber", "receipt", "drop", "In Umberlack they remember who sent Magnus Threlkeld to make ropes. Everybody gives you the price for friends."],
  ["russet", "hand", "cards", "Lady Medlar has told everybody about your four queens. At court you are a friend, and friends get a friend's price."],
  ["harrow", "load", "twice", "The people of Slantwick sell their jam here, and they have told everybody who came back for them. You pay what a neighbour pays."],
  ["kasumine", "offering", "fox", "The fox who keeps the shop has heard about you from Lady Ninefold. You pay the price for friends. You try not to think about what the friends paid."],
  ["ommery", "feverwort", "plant", "The shopkeeper has a cousin in Ommery, and the cousin has had the fever, and now the cousin hasn't. You are given the price that is given to family."],
  ["haldrun", "verdict", "share", "Two giants have carried the shopkeeper's roof back from where the wind had left it. They argued the whole way. You pay the price for a friend of the family."],
  ["ozmerell", "queen", "mellis", "The shopkeeper buys honey from Queen Mellis, and the hive has voted that you should pay less. It was a close vote. One bee said no, on principle."],
  ["ombrel", "letters", "keep", "“This is the one whose trolley told me to be nice,” says the shopkeeper. You pay the price for friends. You're also called something very rude, which seems to be part of it."],
  ["tarrow", "hand", "quiet", "“Ah, it's our expert!” says the shopkeeper. “It IS a Tarrow, isn't it?” It is what you said. You pay the special price, and you don't look at the wall."],
  ["orrow", "evac", "doubt", "“You're the one who said ‘perhaps’,” says the shopkeeper. They've known you for a week, and they give you the price that they give each other."]];
/** El mercado de Vell: { potion: precio, … }, con una oferta al día. friend = quién te vende más barato, si alguien lo hace. */
export function marketOf(rpg, day) {
  const offer = pick(Object.keys(SHOP), seeded(`market ${day}`)), friend = FRIENDS.find(([zone, key, value]) => rpg.zones?.[zone]?.[key] === value)?.[3];
  return { offer, friend, prices: Object.fromEntries(Object.entries(SHOP).map(([id, n]) => [id, Math.ceil(n * (id === offer ? OFFER : friend ? 0.8 : 1))])) };
}
export function buy(rpg, id, cost) { rpg.shards -= cost; gain(rpg, id); }
export const rumourOf = (day) => pick(VELL.rumours, seeded(`tavern ${day}`));
/** Lo que has terminado en cada zona: [{ zone, quests: [id], … }]. Lo demás no se enseña. */
export const recordOf = (rpg) => Object.keys(ZONES).map((z) => ({ zone: ZONES[z], quests: ZONES[z].quests.filter((q) => finished(stateOf(rpg, z), q)) })).filter((z) => z.quests.length);

// ---------------------------------------------------------------- moverse
/** Se puede ir a un punto ya superado o al siguiente de un camino que sale de uno superado. */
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
/** ¿La misión tiene algo pendiente en este punto? */
export const busyAt = (w, id) => { const c = current(w); return !!c && c.step.at === id && c.step.type !== "lair" && !(c.step.type === "clue" && c.state.read); };
/** ¿Hay un enemigo delante? Entonces no se puede ir a ningún sitio sin pelear. */
export function cornered(rpg, w) {
  if (rpg.run?.zone) return true;
  if (busyAt(w, w.at)) { const { step, state } = current(w); return step.type === "fight" && !state.won; }
  return planOf(rpg, w).points[w.at]?.type === "foe" && !w.passed.includes(w.at);
}
/** Llega a un punto. Lo que pasa solo (un hallazgo, un tropiezo, nada) se resuelve aquí y queda en w.found. */
export function arrive(rpg, w, id) {
  w.at = id;
  delete w.found;
  if (w.passed.includes(id) || busyAt(w, id)) return;
  const here = planOf(rpg, w).points[id];
  if (!here) return pass(w, id);
  if (!here.text) return; // hay que hacer algo antes de seguir
  w.found = { type: here.type, text: here.text };
  if (here.type === "item") w.found.items = give(rpg, { items: [here.item] }).items;
  if (here.type === "shards") w.found.shards = give(rpg, { shards: here.shards }).shards;
  if (here.type === "bump") hurt(w);
  finishPoint(w);
}
/** Marca como hecho lo del punto actual y abre el camino. */
export function finishPoint(w) { if (!w.done.includes(w.at)) w.done.push(w.at); pass(w, w.at); }

// ---------------------------------------------------------------- misiones
const stepAt = (w, id, n, failed) => {
  const raw = QUESTS[id].steps[n];
  if (!raw) return null;
  const step = raw.by ? { ...raw, ...(raw.by[w[raw.on || "side"]] || raw.by.other || Object.values(raw.by)[0]) } : raw;
  return failed && step.lose ? { at: step.at, on: step.on, ...step.lose } : step;
};
/** Misión de la expedición, con su paso ya adaptado a lo que elegiste antes, o null si está terminada. */
export function current(w) {
  const id = Object.keys(w.quests).find((q) => !w.quests[q].done && w.quests[q].step !== undefined);
  return id ? { id, quest: QUESTS[id], state: w.quests[id], step: stepAt(w, id, w.quests[id].step, w.quests[id].failed) } : null;
}
/** Punto del mapa al que lleva la misión, o null si hay que deducirlo. */
export const questPoint = (w) => { const c = current(w); return !c ? null : c.step.type === "clue" && c.state.read ? null : c.step.at; };

const merge = (a, b = {}) => ({ xp: a.xp + (b.xp || 0), shards: a.shards + (b.shards || 0), items: [...a.items, ...(b.items || [])] });
/** Entrega { xp, shards, items } y lo devuelve; la XP la suma quien llama, que es quien avisa de subidas de nivel. */
export function give(rpg, prize) {
  const got = merge({ xp: 0, shards: 0, items: [] }, prize), { trip } = rpg;
  rpg.shards += got.shards;
  got.items = got.items.map((i) => gain(rpg, i));
  if (trip?.out) { trip.shards += got.shards; trip.got.push(...got.items.filter((i) => !i.left)); }
  return got;
}
/** Regalo de una decisión de la misión. En los intentos siguientes ya no se repite. */
export function giftOf(rpg, w, choice) {
  const { id, state } = current(w), key = `${id}:${state.step}`;
  if (!choice.gift || rpg.trip.given.includes(key)) return null;
  rpg.trip.given.push(key);
  return give(rpg, choice.gift);
}
/** Pasa al paso siguiente. Si era el último, cierra la misión y devuelve el premio. */
export function advanceQuest(rpg, w, stars = 0, rnd = Math.random) {
  const { quest, state, id } = current(w);
  state.stars += stars;
  do state.step++; while (stepAt(w, id, state.step)?.skip);
  for (const k of ["read", "won", "failed", "missed"]) delete state[k];
  finishPoint(w); // resolver un paso de misión también abre el camino
  if (state.step < quest.steps.length) return null;
  state.done = true; state.wins = (state.wins || 0) + 1;
  rpg.trip.won = true;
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
export function pay(rpg, amount) { const paid = Math.min(rpg.shards, amount); rpg.shards -= paid; if (rpg.trip?.out) rpg.trip.spent += paid; return paid; }

// ---------------------------------------------------------------- salidas y vida
const heal = (w, hp) => { w.hp = Math.max(5, Math.min(100, hp)); };
/** En una expedición solo curan las pociones. */
export const canDrink = (rpg, w) => rpg.items.potion > 0 && w.hp < 100 && !rpg.run;
export function drink(rpg, w) { if (canDrink(rpg, w)) { rpg.items.potion--; heal(w, Math.round(w.hp + POTION * 100)); } }
export const hurt = (w) => heal(w, w.hp - EVENT_HURT);
/** De qué salen las preguntas de una expedición: { weak: los temas que peor llevas, all: todos los de tu nivel }. */
export function focusOf({ exercises, level, topicStats }) {
  const all = topicsNear(exercises, level);
  return { weak: weakSpots(topicStats, all), all };
}
/** Sale del mapa a pelear o a una prueba, con las mismas salas y reglas que las mazmorras. goal = para qué: { quest } | { prep } | { elite } | { lair } | nada (lo del día). */
function go(rpg, w, what, goal, env) {
  const zone = zoneOf(w), { weak, all } = focusOf(env);
  startOuting(rpg, what, { zone: zoneId(w), at: w.at, goal, home: zone.dungeon, theme: zone.theme, topics: weak.length ? weak : all, tailored: true, omen: planOf(rpg, w).omen, health: w.hp / 100, power: goal?.power || 1, length: goal?.length }, env);
}
export function startPoint(rpg, w, plan, env) {
  const here = plan.points[w.at];
  go(rpg, w, here.type === "foe" ? { foes: [here.foe] } : { chest: true }, null, env);
  if (here.type === "foe" && rpg.trip.dog) { rpg.run.shield = rpg.run.barked = true; rpg.trip.dog = false; } // el perro avisa a tiempo y se va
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
  if (!lair || !finished(w, lair.after)) return { state: "hidden" };
  const has = { ...w.flags };
  for (const [id, { when }] of Object.entries(lair.prep)) if (when) has[id] = when.slice(1).includes(w[when[0]]);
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
/** El combate contra el boss cambia con lo que llevas (effect de cada ayuda): shell quita la coraza, flood evita el daño de cada turno y stun lo aturde en cada fase. mood = una decisión que le cambia la vida y el ataque. */
export function startLair(rpg, w, env) {
  const { foe, power, has } = lairOf(rpg, w), { weak, all } = focusOf(env), { prep } = zoneOf(w).lair;
  const safe = (effect) => Object.keys(prep).some((id) => prep[id].effect === effect && has[id]), mood = Object.entries(foe.mood || {}).map(([key, by]) => by[w[key]])[0] || {};
  const phases = foe.phases.map(({ shell, flood, dry, ...p }) => ({ ...p, ...(dry && safe("flood") ? { text: dry } : {}), ...(shell && !safe("shell") ? { shell } : {}), ...(flood && !safe("flood") ? { flood } : {}) }));
  const boss = { ...foe, hp: Math.round(foe.hp * (mood.hp || 1)), atk: Math.round(foe.atk * (mood.atk || 1)), phases, stun: safe("stun"), rage: { ...foe.rage, topics: (weak.length ? weak : shuffled(all, env.rnd)).slice(0, 3) } };
  go(rpg, w, { boss }, { lair: true, power, length: "long" }, env);
}

export const setFlag = (w, id) => { (w.flags ||= {})[id] = true; };
/** Al volver de una pelea o una prueba. Caer es volver a empezar la misión. */
export function endOuting(rpg) {
  const { run, trip } = rpg;
  if (!run || !trip?.out || run.zone !== trip.zone) return;
  const w = worldOf(rpg), { goal } = run;
  pocket(rpg);
  if (run.phase === "lost") return fall(rpg);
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
