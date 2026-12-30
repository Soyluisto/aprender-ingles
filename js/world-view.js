// Pantallas del mundo (#/mundo): la ciudad de Vell, el mapa de la expedición, lo que hay en cada punto y las conversaciones de las misiones.
// Los combates y cofres usan la pantalla de las mazmorras (adventure.js) y vuelven aquí al terminar.
import * as W from "./world.js";
import { QUESTS } from "./world-data.js";
import { VELL } from "./world-vell.js";
import { BOONS, isFull, ITEMS, OMENS } from "./rpg.js";
import { enterRun, env, itemSlot, renderAdventure } from "./adventure.js";
import { BASES, KINDS, RARITY } from "./items.js";
import { englishLevel, hasLevel } from "./levels.js";
import { UOE } from "./bank.js";
import { closeWord, readable } from "./lookup.js";
import { shuffled } from "./quiz.js";
import { bossPic, createScene, heroLayers, itemIcon, sprite } from "./scene.js";

let ctx, $app, esc, waiting = null; // waiting = conversación que espera la respuesta de la IA
const $ = (id) => document.getElementById(id);
const rpgNow = () => ctx.getStats().rpg, world = () => W.worldOf(rpgNow());
const easy = () => ["A1", "A2", "B1"].includes(englishLevel(ctx.getStats())), middle = () => englishLevel(ctx.getStats()) === "B2";
/** Texto en la versión que toca al nivel de inglés. */
const say = (t) => (Array.isArray(t) ? t[easy() ? 0 : t.length > 2 && !middle() ? 2 : 1] : t);
const save = () => ctx.save();
/** Un personaje, un enemigo o un jefe, que va en su propia imagen. */
const face = (icon, size = 48) => (icon.startsWith("boss_") ? bossPic(icon, size * 2) : sprite(icon, size));

export function renderWorld(context) {
  ctx = context; $app = ctx.app; esc = ctx.esc;
  closeWord(); ctx.stopMic();
  if (!rpgNow().hero) return renderAdventure(ctx); // primero, elegir héroe
  if (!hasLevel(ctx.getStats())) {
    $app.innerHTML = `<div class="rpg panel gate-card active">${sprite("ui_progress", 64)}<div class="grow"><h3 class="pix">The Awakening</h3><p>The people out there will speak to you at your level, so take the five-minute test first.</p><a class="btn primary" href="#/nivel">Take the level test</a></div></div>`;
    return;
  }
  const before = rpgNow().trip, trip = W.tripOf(rpgNow(), ctx.today());
  if (trip !== before) save(); // el sobre de hoy es el mismo en todos tus dispositivos
  if (!trip.out) return renderVell();
  const w = world();
  if (w.talk && (W.current(w)?.id !== w.talk.quest || W.current(w).state.step !== w.talk.step)) w.talk = null; // la misión ha cambiado desde entonces
  if (w.talk && location.hash.includes("hablar=1")) return renderTalk();
  if (unread(w)) return renderIntro();
  renderMap();
}

// ---------------------------------------------------------------- Vell
const at = ({ x, y }) => `left:${x}%;top:${y}%`;
const walker = (style) => `<span class="walker" id="walker" style="${style}">${sprite(heroLayers(rpgNow()), 32)}</span>`;
let walking = false;
/** Mueve al héroe por una lista de posiciones. Devuelve false si se ha cambiado de pantalla por el camino. */
async function walk(stops) {
  const el = $("walker"), calm = matchMedia("(prefers-reduced-motion: reduce)").matches;
  walking = true;
  for (const p of stops) {
    if (!el.isConnected) break;
    el.style.cssText = p;
    if (!calm) await new Promise((r) => setTimeout(r, 330));
  }
  walking = false;
  return el.isConnected;
}
function renderVell() {
  const rpg = rpgNow(), here = (rpg.vell ||= "gate"), { points, hub } = VELL;
  W.tripOf(rpg, ctx.today()); // si has vuelto pasada la medianoche, ya hay otro sobre
  $app.innerHTML = `<div class="rpg world">
    <h2>${VELL.name}</h2>
    <div class="map"><img src="${VELL.map}" width="384" height="512" alt="Map of the town of ${VELL.name}">
      ${Object.entries(points).map(([id, p]) => `<button class="spot town ${id === "gate" && W.triesLeft(rpg.trip) ? "goal" : ""}" style="${at(p)}" data-go="${id}" aria-label="${esc(p.name)}${here === id ? ": you are here" : ""}">${sprite(p.icon, 32)}<span class="label">${esc(p.name)}</span></button>`).join("")}${walker(at(points[here]))}</div>
    <div id="place"></div></div>`;
  $app.querySelectorAll("[data-go]").forEach((b) => (b.onclick = async () => {
    const id = b.dataset.go;
    if (walking) return;
    if (id !== here) {
      if (!(await walk([`left:${hub[0]}%;top:${hub[1]}%`, at(points[id])]))) return;
      rpg.vell = id; save();
      const y = scrollY; renderVell(); scrollTo(0, y);
    }
    showPlace();
  }));
  drawTown(here, points[here]);
}
function drawTown(id, p) {
  const [icon, name] = p.npc, extra = { gate: gateHtml, market: marketHtml, guild: guildHtml, tavern: () => `<p class="feedback soft">${esc(W.rumourOf(ctx.today()))}</p>` }[id]?.() || "";
  $("place").innerHTML = `<div class="panel"><h3 class="pix">${esc(p.name)}</h3>${who(icon, name, p.text)}${extra}${p.go ? `<div class="row">${p.go.map(([href, label]) => `<a class="btn primary" href="${href}">${label}</a>`).join(" ")}</div>` : ""}</div>`;
  if ($("depart")) $("depart").onclick = () => { ctx.forgeExercises(); W.depart(rpgNow()); save(); renderIntro(); scrollTo(0, 0); };
  $app.querySelectorAll("[data-buy]").forEach((b) => (b.onclick = () => {
    const rpg = rpgNow(), item = b.dataset.buy;
    W.buy(rpg, item, W.marketOf(rpg, ctx.today()).prices[item]); save();
    ctx.toast(`You bought a ${ITEMS[item].name.toLowerCase()}`);
    drawTown(id, p);
  }));
}
/** La puerta: un sobre cerrado al día. Hasta que no sales no se sabe ni qué misión es ni dónde. */
function gateHtml() {
  const rpg = rpgNow(), { trip } = rpg, left = W.triesLeft(trip), q = QUESTS[trip.quest];
  const news = trip.won ? `<p class="feedback good"><b>${esc(q.title)}: done.</b> Odo stamps your envelope. “Tomorrow there will be another one.”</p>`
    : trip.left ? `<p class="feedback bad">You turned back. What you had found stayed on the road, and the mission starts again from the beginning.</p>`
    : trip.fell ? `<p class="feedback bad">You wake up in Vell with a headache. What you had found is gone, and the mission starts again from the beginning.</p>` : "";
  if (trip.won) return news;
  if (!left) return `${news}<p><b>No attempts left today.</b> Odo shuts the gate. “Come back tomorrow. It will be a different envelope.”</p>`;
  const tries = `<p><b>${left} of ${W.TRIES} attempts left today.</b> If you fall, or if you turn back, you lose what you have found and the mission starts again from the beginning.</p>`;
  const envelope = trip.n ? `<p>Today's mission: <b class="pix">${esc(q.title)}</b></p>` : `<p>“Here is yours,” says Odo. The envelope is sealed. You can open it on the other side of the gate, and not before.</p>`;
  const bag = `<p class="supplies">${["potion", "scroll", "aegis"].map((id) => `<span>${sprite(id, 24)} ${ITEMS[id].name} ×${rpg.items[id]}</span>`).join("")}</p>`;
  return `${news}${envelope}${tries}<p class="muted">Out there nothing heals you except potions, and there is nowhere to buy them. You are carrying:</p>${bag}
    ${rpg.run ? `<p class="muted">You have a dungeon expedition in progress. Finish it first.</p><a class="btn" href="#/aventura?sala=1">⚔️ Continue the expedition</a>` : `<button class="btn primary" id="depart">🚪 ${trip.n ? "Try again" : "Take the envelope and go"}</button>`}`;
}
function marketHtml() {
  const rpg = rpgNow(), { offer, friend, prices } = W.marketOf(rpg, ctx.today());
  return `<p>You have <b>${rpg.shards}</b> rune shards.${friend ? ` ${friend}` : ""}</p><div class="slots">${Object.entries(prices).map(([id, n]) => `<div class="slot">${sprite(id, 48)}<b>${ITEMS[id].name}</b><small>${ITEMS[id].desc}</small><small>You carry ${rpg.items[id]} of ${ITEMS[id].max}</small>
    <button class="btn small" data-buy="${id}" ${isFull(rpg, id) || rpg.shards < n ? "disabled" : ""}>${n} shards${id === offer ? " · today's offer" : ""}</button></div>`).join("")}</div>`;
}
function guildHtml() {
  const record = W.recordOf(rpgNow());
  return record.length ? record.map(({ zone, quests }) => `<h4>${esc(zone.name)}</h4><ul class="missions">${quests.map((id) => `<li class="done">✔ <b>${esc(QUESTS[id].title)}</b></li>`).join("")}</ul>`).join("")
    : `<p class="muted">Your page is still blank. Marlow has already sharpened a pencil.</p>`;
}

// ---------------------------------------------------------------- la carta de la misión
/** La misión acaba de empezar y todavía no se ha leído la carta. */
const unread = (w) => { const c = W.current(w); return !!c && !c.state.briefed && c.state.step === 0 && w.passed.length === 1; };
const letterHtml = (q) => `<div class="scroll-text">${readable(say(q.intro))}</div><p>Marlow, Guild of Vell</p><p><b>Your mission:</b> ${esc(q.about)}</p>`;
function renderIntro() {
  const w = world(), zone = W.zoneOf(w), { quest, state } = W.current(w);
  $app.innerHTML = `<div class="rpg world"><h2>${esc(quest.title)}</h2>
    <div class="panel"><p class="muted">✉️ Outside the gate, you open the envelope. Touch any word to see what it means.</p><div class="feedback soft">${letterHtml(quest)}</div>
      <p><b>Where you are going: ${esc(zone.name)}.</b> ${esc(zone.intro)}</p>
      <button class="btn primary" id="begin">🗺️ Start the mission</button></div></div>`;
  $("begin").onclick = () => { state.briefed = true; save(); renderMap(); scrollTo(0, 0); };
}

// ---------------------------------------------------------------- mapa de la expedición
const EVENT_LOOK = { chest: "gold", event: "ui_talk", choice: "ui_talk", shrine: "shrine", dog: "dog_hound", item: "potion", shards: "gold", bump: "trap" };
/** Icono de un punto en el que ya has estado. */
function look(w, plan, id) {
  const here = plan.points[id], p = W.pointsOf(w)[id], elite = plan.elites.find((e) => e.at === id);
  if (elite) return "skull_axe";
  if (p.lair) return W.lairOf(rpgNow(), w).state === "over" ? p.over : p.icon;
  return here?.type === "foe" ? here.foe[1] : p.road || p.fork ? EVENT_LOOK[here?.type] : (!w.done.includes(id) && EVENT_LOOK[here?.type]) || (p.icon === "ui_mistakes" ? "lantern" : p.icon);
}
const spot = (w, id) => at(W.pointsOf(w)[id]);

function renderMap() {
  const rpg = rpgNow(), w = world(), zone = W.zoneOf(w), plan = W.planOf(rpg, w), c = W.current(w), goal = W.questPoint(w), omen = OMENS[plan.omen], points = W.pointsOf(w), { trip } = rpg;
  const been = (id) => w.passed.includes(id) || w.at === id;
  const marker = (id) => {
    const p = points[id], seen = been(id), open = W.canReach(w, id), small = p.road || p.fork, icon = seen && look(w, plan, id);
    const label = [seen ? p.name : small ? "Somewhere on the road, not visited yet" : "Unknown place", !open && "you can't get there yet", goal === id && "your mission goes there", w.at === id && "you are here"].filter(Boolean).join(", ");
    return `<button class="spot ${small ? "small" : ""} ${open ? "" : "locked"} ${seen ? "seen" : ""} ${goal === id ? "goal" : ""}" style="${spot(w, id)}" data-go="${id}" aria-label="${esc(label)}">${icon ? sprite(icon, small ? 16 : 32) : seen ? "" : "?"}</button>`;
  };
  const line = ({ a, b, pts }) => `<polyline class="${w.passed.includes(a) && w.passed.includes(b) ? "walked" : W.canReach(w, a) && W.canReach(w, b) && (w.passed.includes(a) || w.passed.includes(b)) ? "open" : ""}" points="${pts.map((p) => p.map((n) => n.toFixed(1)).join()).join(" ")}"/>`;
  $app.innerHTML = `<div class="rpg world">
    <h2>${esc(zone.name)}</h2>
    <div class="panel tracker">${tracker(c, w)}</div>
    <div class="map"><img src="${zone.map}" width="384" height="512" alt="Map of ${esc(zone.name)}"><svg viewBox="0 0 384 512" aria-hidden="true">${W.linesOf(w).map(line).join("")}</svg>
      ${Object.keys(points).map(marker).join("")}${walker(spot(w, w.at))}</div>
    <div class="vitals"><span class="meter hp" role="img" aria-label="${w.hp}% health"><i style="width:${w.hp}%"></i><em>${w.hp}%</em></span><button class="btn small" id="drink" ${W.canDrink(rpg, w) ? "" : "disabled"}>${sprite("potion", 24)} Drink a potion (${rpg.items.potion})</button></div>
    <p class="omen">Tonight: <b>${omen.name}.</b> ${omen.desc}${trip.dog ? " 🐾 A dog is walking with you. It will warn you before the next fight on the road." : ""}</p><p class="omen">🎯 ${focusLine()}</p>
    <div id="place"></div>
    <div class="leave" id="leave-box"><button class="btn ${trip.won ? "primary" : "ghost"}" id="home">🏠 ${trip.won ? "Return to Vell" : "Turn back to Vell"}</button></div></div>`;
  $app.querySelectorAll("[data-go]").forEach((b) => (b.onclick = () => go(b.dataset.go)));
  $("drink").onclick = () => { W.drink(rpg, w); save(); const y = scrollY; renderMap(); scrollTo(0, y); };
  $("home").onclick = () => (trip.won ? leaveMap() : warn());
  drawPlace();
}
const leaveMap = () => { W.goHome(rpgNow()); save(); renderVell(); scrollTo(0, 0); showPlace(); };
/** Antes de volver a medias, lo que se pierde. */
function warn() {
  const { trip } = rpgNow(), { items, shards } = W.haul(rpgNow()), left = W.triesLeft(trip);
  const found = [items && `${items} ${items > 1 ? "objects" : "object"}`, shards && `${shards} rune ${shards > 1 ? "shards" : "shard"}`].filter(Boolean).join(" and ");
  $("leave-box").innerHTML = `<div class="feedback bad" role="alert"><p><b>Turn back now?</b></p><ul><li>You lose all your progress in this mission.</li><li>You lose ${found ? `what you have found out here: ${found}` : "anything you have found out here"}. You keep your XP.</li><li>It uses up this attempt. ${left ? `You will have ${left} left today.` : "It is your last one, so there will be a different mission tomorrow."}</li></ul>
    <button class="btn primary" id="stay">Keep going</button> <button class="btn" id="sure">Turn back and lose it</button></div>`;
  $("stay").onclick = () => { const y = scrollY; renderMap(); scrollTo(0, y); };
  $("sure").onclick = leaveMap;
  $("leave-box").scrollIntoView({ block: "nearest", behavior: "smooth" });
}
function focusLine() {
  const { weak } = W.focusOf(env(ctx));
  return `Questions here are ${englishLevel(ctx.getStats())} level${weak.length ? ` and come mostly from what you get wrong: <b>${weak.map((t) => esc(t.toLowerCase())).join(", ")}</b>.` : ". Once you have made a few mistakes, they will come mostly from those topics."}`;
}
function tracker(c, w) {
  const { trip } = rpgNow(), q = QUESTS[trip.quest], lair = W.lairOf(rpgNow(), w);
  const head = `<small>Attempt ${trip.n} of ${W.TRIES}</small><p><b class="pix">${esc(q.title)}</b><br>`;
  if (!c) return `${head}<b>Mission complete.</b> ${lair.state === "waiting" ? `${esc(lair.pending)} <b>${esc(W.pointsOf(w)[W.zoneOf(w).lair.at].name)}</b>. You can face it now, or go home and wait for the day it is your turn.` : "You can go home whenever you like."}</p>`;
  const text = c.step.type === "clue" && c.state.read ? "Work out where the postman is hiding, go there and search" : c.step.go;
  return `${head}${esc(text)}.</p>${c.state.read ? `<button class="btn small" id="reread">Read the clue again</button>` : ""}<details class="letter"><summary>✉️ Read the introduction again</summary>${letterHtml(c.quest)}</details>${rewardHtml(c.quest.reward)}`;
}
const rewardHtml = ({ xp, shards, items, piece, gear }) => `<p class="reward"><b>Reward:</b> ${xp} XP, ${shards} rune shards ${items.map((i) => `<span title="${esc(ITEMS[i].name)}">${sprite(i, 24)}<span class="sr">${esc(ITEMS[i].name)}</span></span>`).join("")}${piece ? ` <span class="piece">${itemIcon(piece, 24)} <b class="${BASES[piece].rarity}">${esc(BASES[piece].name)}</b> <small>${KINDS[BASES[piece].kind].name.toLowerCase()}, ${RARITY[BASES[piece].rarity].name.toLowerCase()}</small></span>` : gear ? ` and a <b class="${gear}">${RARITY[gear].name.toLowerCase()} piece of gear</b>` : ""}</p>`;

async function go(id) {
  const w = world(), rpg = rpgNow();
  if (walking) return;
  if (id === w.at) return showPlace();
  if (W.cornered(rpg, w)) { ctx.toast("Something is standing in your way. You have to fight it"); return showPlace(); }
  const path = W.canReach(w, id) ? W.pathTo(w, id) : null;
  if (!path) return ctx.toast("You can only follow the roads, one point at a time");
  if (!(await walk(path.map((p) => spot(w, p))))) return; // se ha cambiado de pantalla por el camino
  W.arrive(rpg, w, id); save();
  const y = scrollY; renderMap(); scrollTo(0, y); showPlace();
}
const showPlace = () => $("place").scrollIntoView({ block: "nearest", behavior: "smooth" });

// ---------------------------------------------------------------- lo que hay en el punto
function drawPlace(extra = "") {
  const rpg = rpgNow(), w = world(), p = W.pointsOf(w)[w.at], plan = W.planOf(rpg, w), box = $("place"), c = W.current(w);
  const text = p.road ? (w.found ? "" : w.passed.includes(w.at) ? "You have already been along here." : "") : W.pointText(w, w.at);
  box.innerHTML = `<div class="panel"><h3 class="pix">${esc(p.name)}</h3>${text ? `<p>${esc(text)}</p>` : ""}${foundHtml(w)}${extra}
    <div id="mission"></div><div id="special"></div><div id="today"></div></div>`;
  if ($("reread")) $("reread").onclick = () => { drawClue(c, true); $("mission").scrollIntoView({ block: "center", behavior: "smooth" }); };
  drawMission(c, w);
  drawSpecial(w, plan, c);
  drawToday(w, p, plan);
}
/** Lo que ha pasado solo al llegar: un hallazgo, un tropiezo o nada. */
function foundHtml({ found }) {
  if (!found) return "";
  const got = [found.shards && `+${found.shards} rune ${found.shards > 1 ? "shards" : "shard"}`, found.type === "bump" && "You lose some health"].filter(Boolean).join("");
  return `<p>${esc(found.text)}</p>${got ? `<p class="${found.type === "bump" ? "error" : "xp-gain"}">${got}</p>` : ""}${found.items?.length ? `<div class="loot">${found.items.map(itemSlot).join("")}</div>` : ""}`;
}
const running = `<p class="muted">You have an expedition in progress. Finish it first.</p><a class="btn" href="#/aventura?sala=1">⚔️ Continue the expedition</a>`;
/** Botón que sale del mapa a pelear o a una prueba. */
function outingButton(id, label, start) {
  if (rpgNow().run) return running;
  setTimeout(() => { if ($(id)) $(id).onclick = () => { ctx.forgeExercises(); start(env(ctx)); save(); enterRun(); }; });
  return `<button class="btn primary" id="${id}">${label}</button>`;
}
const who = (icon, name, text) => `<div class="who">${icon ? face(icon) : ""}<div>${name ? `<b>${esc(name)}</b>` : ""}<p>${esc(text)}</p></div></div>`;
/** Resultado de la última prueba fallida, una sola vez. */
function failNote(w, text) { if (w.note !== false) return ""; delete w.note; save(); return `<p class="feedback bad">${esc(text)}</p>`; }

/** Lo que no es ni la misión ni lo del día: el semijefe, el boss de la zona y las ayudas que faltan contra él. */
function drawSpecial(w, plan, c) {
  const rpg = rpgNow(), box = $("special"), busy = W.busyAt(w, w.at), lair = W.lairOf(rpg, w), prep = W.prepHere(rpg, w), elite = w.passed.includes(w.at) && plan.elites.find((e) => e.at === w.at);
  let html = "";
  if (elite && !busy) html += `<div class="feedback soft">${who(elite.sprite, elite.name, elite.text)}<p class="muted">Optional fight. Much tougher than a normal enemy, and it always drops a rare piece.</p>${outingButton("elite", "⚔️ Fight", (e) => W.startElite(rpg, w, elite, e))}</div>`;
  if (prep) html += `${failNote(w, prep.lost)}<div class="feedback soft"><p>${esc(prep.text)}</p>${outingButton("prep", `🎯 ${esc(prep.again)} (3 questions)`, (e) => W.startPrep(rpg, w, prep, e))}</div>`;
  if (w.note === true) { delete w.note; save(); html += `<p class="feedback good">✅ You have what you came for.</p>`; }
  if (W.pointsOf(w)[w.at].lair && lair.state !== "hidden" && !busy) {
    if (lair.state === "beaten") { box.innerHTML = html + `<div id="fate"></div>`; return drawFate(w, lair.end); }
    html += lair.state === "over" ? `<div class="feedback soft"><p>If you want to measure yourself again, the story of that night can still be fought.</p>${outingButton("lair", "👑 Fight it again", (e) => W.startLair(rpg, w, e))}</div>`
      : `<div class="feedback soft"><p>${esc(lair.text)}</p><p class="muted">${esc(lair.warning)}</p><ul class="prep">${lair.prep.map((p) => `<li class="${p.has ? "has" : ""}">${p.has ? "✔" : "✘"} ${esc(p.text)}</li>`).join("")}</ul>${outingButton("lair", `👑 ${esc(lair.go)}`, (e) => W.startLair(rpg, w, e))}</div>`;
  }
  box.innerHTML = html;
}
function drawFate(w, end) {
  question($("fate"), end, (choice) => { w[end.save] = choice.id; const gift = W.give(rpgNow(), choice.gift), hunt = W.current(w)?.step.type === "lair", prize = hunt && W.advanceQuest(rpgNow(), w, 0); if (prize) ctx.addXp(prize.xp); save(); return prizeHtml(gift) + (prize ? questEnd(prize) : ""); });
}

function drawMission(c, w) {
  if (!c) return;
  const { step, state } = c, box = $("mission");
  if (step.type === "clue" && state.read) {
    if (!w.passed.includes(w.at) || w.at === step.at || W.pointsOf(w)[w.at].road || W.pointsOf(w)[w.at].fork) return;
    box.innerHTML = `<div class="feedback soft"><p>Is this where the postman is hiding?</p><button class="btn primary" id="search">🔎 Search here</button></div>`;
    $("search").onclick = () => {
      if (w.at === step.target) { W.advanceQuest(rpgNow(), w, state.missed ? 0 : 1); save(); renderMap(); return drawPlace(`<p class="feedback good"><b>✅ You found him.</b> ${esc(step.solved)}</p>`); }
      state.missed = (state.missed || 0) + 1; save();
      box.innerHTML = `<p class="feedback bad">${esc(step.miss)}</p>`;
    };
    return;
  }
  if (w.at !== step.at || step.type === "lair") return;
  if (step.type === "clue") return drawClue(c);
  if (step.type === "fight" || step.type === "trial") return drawStep(box, w, c);
  if (step.type === "talk") {
    box.innerHTML = `<div class="feedback soft who">${face(step.npc.sprite)}<div><p><b>${esc(step.npc.name)}</b> is here.</p><button class="btn primary" id="talk">💬 ${w.talk ? "Continue the conversation" : "Talk"}</button></div></div>`;
    $("talk").onclick = () => { if (!w.talk) { W.startTalk(w, step); save(); } location.hash = "#/mundo?hablar=1"; };
    return;
  }
  question(box, step, (choice) => {
    const rpg = rpgNow();
    if (step.type === "read") ctx.recordAnswer("reading", choice.ok, null, choice.ok ? 5 : 0);
    if (step.save) w[step.save] = choice.id;
    if (step.flag && choice.ok) W.setFlag(w, step.flag);
    if (choice.cost) W.pay(rpg, choice.cost);
    const gift = W.giftOf(rpg, w, choice), prize = W.advanceQuest(rpg, w, choice.ok ? 1 : 0);
    if (prize) ctx.addXp(prize.xp);
    save();
    return (gift ? prizeHtml(gift) : "") + (prize ? questEnd(prize) : "");
  });
}
/** Pelea o prueba de una misión: antes de ir, o ya de vuelta con el resultado. */
function drawStep(box, w, { step, state }) {
  const rpg = rpgNow(), rival = step.elite ? [step.elite.name, step.elite.sprite] : step.foes?.[0], icon = rival?.[1] || step.npc?.sprite;
  const finish = (text, ok) => {
    const prize = W.advanceQuest(rpg, w, ok && step.type === "trial" ? 1 : 0);
    if (prize) ctx.addXp(prize.xp);
    save();
    box.innerHTML = `<div class="feedback ${ok ? "good" : "soft"}"><p>${esc(text)}</p></div>${prize ? questEnd(prize) : ""}<button class="btn primary" id="on">Continue</button>`;
    $("on").onclick = () => { renderMap(); showPlace(); };
  };
  if (state.won) return finish(state.won === "yes" ? step.won : step.lost, state.won === "yes");
  const label = step.type === "trial" ? `🎯 Answer ${step.of} questions` : `⚔️ Fight${step.foes?.length > 1 ? ` (${step.foes.length} enemies)` : ""}`;
  box.innerHTML = `${failNote(w, step.lost || "")}<div class="feedback soft">${who(icon, rival?.[0] || step.npc?.name, step.text)}${step.type === "trial" ? `<p class="muted">You need ${step.need} right answers. There is no time limit, and mistakes cost no health.</p>` : ""}
    ${outingButton("step", label, (e) => W.startStep(rpg, w, e))}${step.flee && !rpg.run ? ` <button class="btn" id="flee">${esc(step.flee.text)}</button>` : ""}</div>`;
  if ($("flee")) $("flee").onclick = () => { Object.assign(w, step.flee.set); finish(step.flee.result, false); };
}
function drawClue({ step, state }, again = false) {
  const box = $("mission");
  box.innerHTML = `<div class="feedback soft"><div class="who">${sprite(step.npc.sprite, 48)}<b>${esc(step.npc.name)}</b></div><div class="scroll-text">${readable(say(step.text))}</div>
    ${again || state.read ? "" : `<p><b>Where is he? Go to that point on the map and search it.</b></p><button class="btn primary" id="got">I'll find him</button>`}</div>`;
  if ($("got")) $("got").onclick = () => { state.read = true; W.finishPoint(world()); save(); renderMap(); $app.querySelector(".map").scrollIntoView({ behavior: "smooth" }); };
}
/** Texto con una pregunta. onPick guarda lo elegido y devuelve el HTML del premio. */
function question(box, { npc, prop, title, text, question: ask, choices }, onPick) {
  const { shards } = rpgNow(), icon = npc?.sprite || npc || prop;
  box.innerHTML = `<div class="feedback soft">${icon ? `<div class="who">${face(icon)}<b>${esc(npc?.name || title || "")}</b></div>` : ""}<div class="scroll-text">${readable(say(text))}</div>
    <p><b>${esc(ask)}</b></p><div class="options">${shuffled(choices, Math.random).map((c) => `<button class="opt" data-c="${choices.indexOf(c)}" ${c.cost > shards ? "disabled" : ""}>${esc(c.text)}${c.cost ? ` <small>(you have ${shards})</small>` : ""}</button>`).join("")}</div></div>`;
  box.querySelectorAll("[data-c]").forEach((b) => (b.onclick = () => {
    const c = choices[+b.dataset.c], prize = onPick(c);
    box.innerHTML = `<div class="feedback ${c.ok === undefined ? "soft" : c.ok ? "good" : "bad"}"><p>➤ ${esc(c.text)}</p><p>${c.ok === undefined ? "" : c.ok ? "✅ " : "❌ "}${esc(c.result)}</p></div>${prize}<button class="btn primary" id="on">Continue</button>`;
    $("on").onclick = () => { renderMap(); showPlace(); };
    box.scrollIntoView({ block: "nearest", behavior: "smooth" });
  }));
}
const prizeHtml = ({ xp, shards, items, boon }) => {
  const extra = [xp && `+${xp} XP`, shards && `+${shards} rune shards`].filter(Boolean).join(", ");
  return `${extra ? `<p class="xp-gain">${extra}</p>` : ""}${items.length ? `<div class="loot">${items.map(itemSlot).join("")}</div>` : ""}${boon ? `<p>You carry the <b>${BOONS[boon].name}</b> into your next dungeon: ${BOONS[boon].desc}</p>` : ""}`;
};
const questEnd = (prize) => `<h3 class="pix gold">Mission complete: ${esc(QUESTS[prize.quest].title)}</h3>${prize.epilogue ? `<p>${esc(prize.epilogue)}</p>` : ""}${prize.best ? "<p>You did it brilliantly, so there is something extra.</p>" : ""}${prizeHtml(prize)}`;

function drawToday(w, p, plan) {
  const rpg = rpgNow(), here = plan.points[w.at], box = $("today");
  if (!here || w.found || W.busyAt(w, w.at) || w.done.includes(w.at)) return; // primero, lo de la misión
  if (here.type === "event") {
    const e = here.event;
    return question(box, e, (c) => {
      ctx.recordAnswer("reading", c.ok, null, c.ok ? 10 : 0);
      const got = c.ok ? W.give(rpg, e.prize) : null;
      if (!c.ok) W.hurt(w);
      W.finishPoint(w); save();
      return got ? prizeHtml(got) : `<p class="error">You lose some health.</p>`;
    });
  }
  if (here.type === "dog" || here.type === "choice") { // sin respuesta buena ni mala: cada decisión tiene su resultado
    return question(box, here.event, (c) => {
      if (c.join) rpg.trip.dog = true;
      if (c.hurt) W.hurt(w);
      const got = c.prize && W.give(rpg, c.prize);
      W.finishPoint(w); save();
      return `${got ? prizeHtml(got) : ""}${c.hurt ? `<p class="error">You lose some health.</p>` : ""}`;
    });
  }
  if (here.type === "shrine") {
    const offer = shuffled(Object.keys(BOONS).filter((b) => !rpg.boons.includes(b)), Math.random).slice(0, 2);
    box.innerHTML = `<p>${sprite("shrine", 32)} The shrine offers a rune for your next dungeon.</p><div class="slots">${offer.map((b) => `<button class="slot" data-b="${b}"><b>${BOONS[b].name}</b><small>${BOONS[b].desc}</small></button>`).join("")}</div>${offer.length ? "" : `<button class="btn" data-b="">Go on</button>`}`;
    box.querySelectorAll("[data-b]").forEach((b) => (b.onclick = () => { if (b.dataset.b) rpg.boons.push(b.dataset.b); W.finishPoint(w); save(); renderMap(); showPlace(); }));
    return;
  }
  const foe = here.type === "foe";
  box.innerHTML = `<div class="who">${sprite(foe ? here.foe[1] : "gold", 48)}<p>${foe ? `<b>${esc(here.foe[0])}</b> blocks the way. There is no way round.${rpg.trip.dog ? " Your dog heard it first, so you are ready: the first blow won't touch you." : ""}` : "<b>A chest</b>, and a very suspicious floor around it."}</p></div>${outingButton("fight", foe ? "⚔️ Fight" : "🗝️ Cross the trap and open it", (e) => W.startPoint(rpg, w, plan, e))}`;
}

// ---------------------------------------------------------------- conversación
let scene;
function renderTalk() {
  const rpg = rpgNow(), w = world(), { step } = W.current(w);
  $app.innerHTML = `<div class="rpg run talk"><div class="session-head"><a href="#/mundo">✕ Exit</a><span class="pix">${esc(step.npc.name)}</span><span id="left"></span></div>
    <div class="stage"><canvas id="scene" role="img" aria-label="${esc(step.npc.name)} and your hero"></canvas></div>
    <ul class="goals" id="goals" aria-label="Goals of the conversation"></ul>
    <div class="msgs" id="msgs" aria-live="polite"></div><div id="reply"></div></div>`;
  scene = createScene($("scene"));
  scene.set({ hero: heroLayers(rpg), foe: step.npc.sprite, theme: ["town", "gate", "market"].includes(w.at) ? "town" : W.zoneOf(w).theme });
  drawTalk();
}
function drawTalk(draft = "", error = "") {
  const w = world(), { talk } = w, { step } = W.current(w), busy = waiting === talk;
  if (!$("msgs")) return;
  $("left").textContent = talk.status !== "open" ? "" : `${(talk.script ? step.script.length : W.TURNS) - talk.turns} left`;
  $("goals").innerHTML = step.goals.map((g) => `<li class="${talk.met.includes(g.id) ? "done" : ""}">${talk.met.includes(g.id) ? "✔" : "◇"} ${esc(g.text)}</li>`).join("")
    + (step.price ? `<li class="price">${talk.status === "won" ? "Agreed" : "Price"}: ${W.priceOf(talk, step) < step.price ? `<s>${step.price}</s> ` : ""}<b>${W.priceOf(talk, step)} shards</b></li>` : "");
  const note = (n) => (!n ? "" : n.verdict === "correct" ? `<div class="note good">✅ ${n.why ? esc(n.why) : "Good English."}</div>`
    : `<div class="note">${n.better ? `<b>${esc(n.better)}</b><br>` : ""}${esc(n.why)}${n.why_es ? `<details class="es"><summary>🇪🇸 En español</summary><p>${esc(n.why_es)}</p></details>` : ""}</div>`);
  $("msgs").innerHTML = `<div class="msg tutor">${esc(say(step.open))}</div>${talk.history.map((h) => `<div class="msg ${h.role === "user" ? "user" : "tutor"}">${esc(h.text)}</div>${note(h.note)}`).join("")}${busy ? `<div class="msg tutor typing">…</div>` : ""}`;
  const box = $("reply");
  if (talk.status === "won") return drawWon(box, w, step);
  if (talk.status === "lost") {
    box.innerHTML = `<div class="panel"><p>${esc(step.fail)}</p><p class="muted">You need at least ${W.PASS} of the ${step.goals.length} goals. What you learned stays with you.</p><button class="btn primary" id="again">Try again</button> <a class="btn" href="#/mundo">Back to the map</a></div>`;
    if (step.lose) { $("again").textContent = "⚔️ Face the consequences"; $("again").onclick = () => { W.current(w).state.failed = true; w.talk = null; save(); location.hash = "#/mundo"; }; return; }
    $("again").onclick = () => { const { script } = talk; W.startTalk(w, step); if (script) world().talk.script = true; save(); drawTalk(); scrollTo(0, 0); };
    return;
  }
  if (talk.script) return drawScript(box, w, step);
  box.innerHTML = `<p class="error" role="alert">${esc(error)}</p>
    <form class="chat-input"><textarea id="line" rows="2" maxlength="400" aria-label="Your message" placeholder="Say it in your own words…" ${busy ? "disabled" : ""}></textarea><button class="btn mic" id="line-mic" type="button" title="Dictate with the microphone" ${busy ? "disabled" : ""}>🎤</button><button class="btn primary" ${busy ? "disabled" : ""}>Send</button></form>
    ${step.price && talk.met.length >= W.PASS ? `<button class="btn small" id="accept" ${busy ? "disabled" : ""}>🤝 Take it for ${W.priceOf(talk, step)} shards</button> ` : ""}<button class="btn small ghost" id="to-script" ${busy ? "disabled" : ""}>Choose from written answers instead</button>`;
  const ta = $("line"), form = box.querySelector("form");
  ta.value = draft;
  if (!busy) ctx.attachMic($("line-mic"), ta);
  if (matchMedia("(pointer: fine)").matches) ta.focus({ preventScroll: true });
  ta.onkeydown = (e) => { if (e.key === "Enter" && !e.shiftKey && !e.isComposing) { e.preventDefault(); form.requestSubmit(); } };
  form.onsubmit = (e) => { e.preventDefault(); const text = ta.value.trim(); if (text && !waiting) send(w, step, text); };
  if ($("accept")) $("accept").onclick = () => { if (waiting) return; talk.status = "won"; save(); drawTalk(); showEnd(); };
  $("to-script").onclick = () => { W.startTalk(w, step).script = true; save(); drawTalk(); };
}
const showEnd = () => ($("reply")?.lastElementChild)?.scrollIntoView({ block: "end", behavior: "smooth" });

/** En las zonas a medida, el personaje intenta que uses lo que peor llevas. */
function practice(w) {
  const topic = W.focusOf(env(ctx)).weak.find((t) => !UOE.includes(t));
  return topic ? ` If it fits naturally, the character's questions should make the player use: ${topic.toLowerCase()}.` : "";
}
async function send(w, step, text) {
  const { talk } = w, stats = ctx.getStats(), said = { role: "user", text };
  ctx.stopMic();
  talk.history.push(said); waiting = talk;
  drawTalk(); showEnd();
  let r, error = "";
  try {
    r = await ctx.npc({
      level: englishLevel(stats), npc: { name: step.npc.name, persona: step.npc.persona }, scene: step.scene + practice(w), met: talk.met,
      goals: step.goals.map(({ id, rule }) => ({ id, rule })), history: [{ role: "npc", text: say(step.open) }, ...talk.history.map((h) => ({ role: h.role, text: h.text }))],
      ...(step.price ? { haggle: { price: W.priceOf(talk, step), lowest: step.lowest, last: talk.turns === W.TURNS - 1 } } : {}),
    });
    if (!r?.reply || !Array.isArray(r.met)) throw new Error("the answer came out broken");
  } catch (e) { error = `${step.npc.name} didn't hear you: ${e.message}. You can try again or choose from written answers.`; }
  waiting = null;
  if (stats !== ctx.getStats() || world().talk !== talk) return; // otra cuenta, partida nueva u otra conversación
  if (error) { talk.history.pop(); save(); return drawTalk(text, error); }
  const verdict = ["correct", "minor", "wrong"].includes(r.verdict) ? r.verdict : "minor";
  said.note = { verdict, better: r.better, why: verdict === "correct" ? "" : r.why, why_es: r.why_es };
  talk.history.push({ role: "npc", text: r.reply });
  W.scoreTurn(talk, step, r.met, W.hearPrice(talk, step, r));
  ctx.recordAnswer("vocab", verdict !== "wrong", null, { correct: 15, minor: 8, wrong: 0 }[verdict], { skill: "write" });
  ctx.progress({ perfect: verdict === "correct" ? 1 : 0 });
  save(); drawTalk(); showEnd();
}

/** La misma escena con respuestas escritas: sin IA, sin conexión o para quien prefiera elegir. */
function drawScript(box, w, step) {
  const { talk } = w, turn = step.script[talk.turns], line = say(W.scriptLine(talk, step).say), options = Array.isArray(turn.options) ? turn.options : ((middle() && turn.options.mid) || turn.options[easy() ? "easy" : "full"]);
  box.innerHTML = `<div class="panel"><div class="scroll-text"><p>${esc(line)}</p></div><div class="options">${shuffled(options, Math.random).map((o) => `<button class="opt" data-o="${options.indexOf(o)}">${esc(o.text)}</button>`).join("")}</div></div>`;
  box.querySelectorAll("[data-o]").forEach((b) => (b.onclick = () => {
    const o = options[+b.dataset.o];
    talk.history.push({ role: "npc", text: line }, { role: "user", text: o.text, note: { verdict: o.ok ? "correct" : "wrong", why: o.why } });
    ctx.recordAnswer("grammar", o.ok, null, o.ok ? 5 : 0, { skill: "choose" });
    W.scoreTurn(talk, step, o.ok ? [step.goals[talk.turns].id] : []);
    if (step.price && talk.status !== "lost") {
      const next = W.scriptLine(talk, step);
      talk.price = next.price;
      if (talk.status === "won") talk.history.push({ role: "npc", text: next.say });
    }
    save(); drawTalk(); showEnd();
  }));
}
function drawWon(box, w, step) {
  const { talk } = w, cost = Math.min(W.priceOf(talk, step), rpgNow().shards);
  box.innerHTML = `<div class="panel"><p>${esc(say(step.end))}</p>${step.price ? `<p>You pay <b>${cost} rune shards</b>${cost < W.priceOf(talk, step) ? ", which is all you have. Silas sighs and takes them" : ""}.</p>` : ""}<button class="btn primary" id="done">Continue</button></div>`;
  $("done").onclick = () => {
    const rpg = rpgNow();
    if (w.talk !== talk) return;
    if (step.price) W.pay(rpg, W.priceOf(talk, step));
    const prize = W.advanceQuest(rpg, w, talk.met.length);
    w.talk = null;
    if (prize) ctx.addXp(prize.xp);
    save();
    if (!prize) { location.hash = "#/mundo"; return; }
    box.innerHTML = `<div class="panel center">${questEnd(prize)}<a class="btn primary" href="#/mundo">🗺️ Back to the map</a></div>`;
    showEnd();
  };
}
