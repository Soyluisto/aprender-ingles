// Pantallas del mundo (#/mundo): el mapa, lo que hay en cada punto y las conversaciones de las misiones.
// Los combates y cofres usan la pantalla de las mazmorras (adventure.js) y vuelven aquí al terminar.
import * as W from "./world.js";
import { QUESTS, ZONES } from "./world-data.js";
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
const rpgNow = () => ctx.getStats().rpg, world = () => W.worldOf(rpgNow(), ctx.today());
const easy = () => ["A1", "A2", "B1"].includes(englishLevel(ctx.getStats()));
/** Texto en la versión que toca al nivel de inglés. */
const say = (t) => (Array.isArray(t) ? t[easy() ? 0 : 1] : t);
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
  const w = world();
  if (w.talk && (W.current(w)?.id !== w.talk.quest || W.current(w).state.step !== w.talk.step)) w.talk = null; // la misión ha cambiado desde entonces
  if (w.talk && location.hash.includes("hablar=1")) return renderTalk();
  renderMap();
}

// ---------------------------------------------------------------- mapa
const DAILY_LOOK = { chest: ["gold", "A locked chest"], event: ["ui_talk", "Something unexpected"], shrine: ["shrine", "A silent shrine"] };
function look(w, plan, id) {
  const here = plan.points[id], p = W.pointsOf(w)[id], elite = plan.elites.find((e) => e.at === id);
  if (elite && w.passed.includes(id)) return ["skull_axe", elite.name];
  if (p.lair) return [W.lairOf(rpgNow(), w).state === "over" ? "well" : p.icon, ""];
  if (!here) return [p.icon, ""];
  return here.type === "foe" ? [here.foe[1], here.foe[0]] : DAILY_LOOK[here.type];
}
const spot = (w, id) => `left:${W.pointsOf(w)[id].x}%;top:${W.pointsOf(w)[id].y}%`;

function renderMap() {
  const rpg = rpgNow(), w = world(), zone = W.zoneOf(w), plan = W.dailyPlan(rpg, w), c = W.current(w), goal = W.questPoint(w), omen = OMENS[plan.omen];
  const stops = zone.free && c ? W.routeOf(w, c.id) : [];
  const marker = (id) => {
    const p = zone.points[id], open = W.canReach(w, id), [icon, what] = look(w, plan, id), done = w.done.includes(id), stop = stops.findIndex((s) => s.id === id);
    const notes = [open ? what : "not reachable yet", stop >= 0 && `stop ${stop + 1} of your mission`, done && "done for today", goal === id && "your mission", w.at === id && "you are here"].filter(Boolean).join(", ");
    return `<button class="spot ${open ? "" : "locked"} ${done ? "done" : ""} ${goal === id ? "goal" : ""} ${plan.elites.some((e) => e.at === id) && w.passed.includes(id) ? "elite" : ""}" style="${spot(w, id)}" data-go="${id}" aria-label="${esc(p.name)}${notes ? `: ${esc(notes)}` : ""}">${open ? sprite(icon, 32) : "?"}${stop >= 0 ? `<i class="stop ${stops[stop].state}">${stop + 1}</i>` : ""}</button>`;
  };
  $app.innerHTML = `<div class="rpg world">
    <div class="zones" role="group" aria-label="Lands">${Object.entries(ZONES).map(([id, z]) => `<button class="btn small ${z === zone ? "primary" : ""}" data-zone="${id}" ${z === zone ? `aria-current="true"` : ""}>${esc(z.name)}</button>`).join("")}</div>
    <h2>${esc(zone.name)}</h2>${zone.free && w.at === zone.start ? `<p>${esc(zone.intro)}</p>` : ""}
    <div class="panel tracker">${tracker(c, w)}</div>
    <div class="map"><img src="${zone.map}" width="384" height="512" alt="Map of ${esc(zone.name)}">
      ${Object.keys(zone.points).map(marker).join("")}<span class="walker" id="walker" style="${spot(w, w.at)}">${sprite(heroLayers(rpg), 32)}</span></div>
    <p class="omen">❤️ ${w.hp}% health. Tonight: <b>${omen.name}.</b> ${omen.desc}</p>${zone.tailored ? `<p class="omen">🎯 ${focusLine()}</p>` : ""}
    <div id="place"></div></div>`;
  $app.querySelectorAll("[data-go]").forEach((b) => (b.onclick = () => go(b.dataset.go)));
  $app.querySelectorAll("[data-zone]").forEach((b) => (b.onclick = () => { if (ZONES[b.dataset.zone] === zone || walking) return; W.travel(rpg, b.dataset.zone, ctx.today()); save(); renderMap(); scrollTo(0, 0); }));
  $app.querySelectorAll("[data-quest]").forEach((b) => (b.onclick = () => { W.chooseQuest(w, b.dataset.quest); w.talk = null; save(); const y = scrollY; renderMap(); scrollTo(0, y); }));
  drawPlace();
}
function focusLine() {
  const { weak } = W.focusOf(env(ctx));
  return `Questions here are ${englishLevel(ctx.getStats())} level${weak.length ? ` and come mostly from what you get wrong: <b>${weak.map((t) => esc(t.toLowerCase())).join(", ")}</b>.` : ". Once you have made a few mistakes, they will come mostly from those topics."}`;
}
const about = (q) => (q.code ? `${q.code} · ${q.kind}` : q.kind);
function tracker(c, w) {
  const zone = W.zoneOf(w), list = zone.free ? `<details class="all-missions"><summary>All the missions here</summary>${questList(w, c)}</details>` : "";
  const waiting = W.lairOf(rpgNow(), w).state === "waiting" ? ` But something still has the water. It is at <b>${esc(zone.points[zone.lair.at].name)}</b>, and it can wait until you are ready.` : " The roads still change every morning.";
  if (!c) return `<small>Missions</small><p><b>You have finished every mission here.</b>${waiting}</p>${list}`;
  const text = c.step.type === "clue" && c.state.read ? "Work out where the postman is hiding, go there and search" : c.step.go;
  return `<small>${esc(about(c.quest))}</small><p><b class="pix">${esc(c.quest.title)}</b><br>${esc(text)}.</p>${c.state.read ? `<button class="btn small" id="reread">Read the clue again</button>` : ""}
    ${zone.free ? `${routeHtml(w, c.id)}${rewardHtml(c.quest.reward)}${list}` : ""}`;
}
const routeHtml = (w, id) => `<ol class="route" aria-label="Route">${W.routeOf(w, id).map((s) => `<li class="${s.state}">${esc(W.pointsOf(w)[s.id].name)}</li>`).join("")}</ol>`;
const rewardHtml = ({ xp, shards, items, piece }) => `<p class="reward"><b>Reward:</b> ${xp} XP, ${shards} rune shards ${items.map((i) => `<span title="${esc(ITEMS[i].name)}">${sprite(i, 24)}<span class="sr">${esc(ITEMS[i].name)}</span></span>`).join("")}${piece ? ` <span class="piece">${itemIcon(piece, 24)} <b class="${BASES[piece].rarity}">${esc(BASES[piece].name)}</b> <small>${KINDS[BASES[piece].kind].name.toLowerCase()}, ${RARITY[BASES[piece].rarity].name.toLowerCase()}</small></span>` : ""}</p>`;
function questList(w, c) {
  return `<ul class="missions">${W.zoneOf(w).quests.map((id) => {
    const q = QUESTS[id], status = W.questStatus(w, id), now = c?.id === id;
    return `<li class="${status === "done" ? "done" : now ? "now" : status === "locked" ? "later" : ""}">${status === "done" ? "✔" : now ? "◆" : "◇"} <b>${esc(q.title)}</b> <small>${esc(about(q))}, about ${q.minutes} minutes</small><p>${esc(q.about)}</p>${now ? "" : `${routeHtml(w, id)}${rewardHtml(q.reward)}`}
      ${status === "locked" ? `<small>🔒 Finish the other missions first.</small>` : status === "open" && !now ? `<button class="btn small" data-quest="${id}">Follow this mission</button>` : ""}</li>`;
  }).join("")}</ul>`;
}

let walking = false;
async function go(id) {
  const w = world();
  if (walking) return;
  if (id === w.at) return showPlace();
  const path = W.canReach(w, id) ? W.pathTo(w, id) : null;
  if (!path) return ctx.toast("You can't get there yet. Clear the points on the way first");
  const el = $("walker"), calm = matchMedia("(prefers-reduced-motion: reduce)").matches;
  walking = true;
  for (const p of path) {
    if (!el.isConnected) break;
    el.style.cssText = spot(w, p);
    if (!calm) await new Promise((r) => setTimeout(r, 330));
  }
  walking = false;
  if (!el.isConnected) return; // se ha cambiado de pantalla por el camino
  W.arrive(w, id); save();
  const y = scrollY; renderMap(); scrollTo(0, y); showPlace();
}
const showPlace = () => $("place").scrollIntoView({ block: "nearest", behavior: "smooth" });

// ---------------------------------------------------------------- lo que hay en el punto
function drawPlace(extra = "") {
  const rpg = rpgNow(), w = world(), p = W.pointsOf(w)[w.at], plan = W.dailyPlan(rpg, w), box = $("place"), c = W.current(w);
  const fell = w.fell ? `<p class="feedback soft">${esc(W.zoneOf(w).wake)}</p>` : "";
  if (w.fell) { delete w.fell; save(); }
  box.innerHTML = `<div class="panel"><h3 class="pix">${esc(p.name)}</h3>${fell}<p>${esc(W.pointText(w, w.at))}</p>${extra}
    <div id="mission"></div><div id="special"></div><div id="today"></div></div>`;
  if ($("reread")) $("reread").onclick = () => { drawClue(c, true); $("mission").scrollIntoView({ block: "center", behavior: "smooth" }); };
  drawMission(c, w);
  drawSpecial(w, plan, c);
  drawToday(w, p, plan);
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
  const rpg = rpgNow(), box = $("special"), busy = c?.step.at === w.at, lair = W.lairOf(rpg, w), prep = W.prepHere(rpg, w), elite = plan.elites.find((e) => e.at === w.at);
  let html = "";
  if (elite && !busy) html += `<div class="feedback soft">${who(elite.sprite, elite.name, elite.text)}<p class="muted">Optional fight. Much tougher than a normal enemy, and it always drops a rare piece.</p>${outingButton("elite", "⚔️ Fight", (e) => W.startElite(rpg, w, elite, e))}</div>`;
  if (prep) html += `${failNote(w, prep.lost)}<div class="feedback soft"><p>${esc(prep.text)}</p>${outingButton("prep", `🎯 ${esc(prep.again)} (3 questions)`, (e) => W.startPrep(rpg, w, prep, e))}</div>`;
  if (w.note === true) { delete w.note; save(); html += `<p class="feedback good">✅ You have what you came for.</p>`; }
  if (W.pointsOf(w)[w.at].lair && lair.state !== "hidden" && !busy) {
    if (lair.state === "beaten") { box.innerHTML = html + `<div id="fate"></div>`; return drawFate(w, lair.end); }
    html += lair.state === "over" ? `<div class="feedback soft"><p>If you want to measure yourself again, the story of that night can still be fought.</p>${outingButton("lair", "👑 Fight it again", (e) => W.startLair(rpg, w, e))}</div>`
      : `<div class="feedback soft"><p>${esc(lair.text)}</p><p class="muted">${esc(lair.warning)}</p><ul class="prep">${lair.prep.map((p) => `<li class="${p.has ? "has" : ""}">${p.has ? "✔" : "✘"} ${esc(p.text)}</li>`).join("")}</ul>${outingButton("lair", "👑 Go down and fight", (e) => W.startLair(rpg, w, e))}</div>`;
  }
  box.innerHTML = html;
}
function drawFate(w, end) {
  question($("fate"), end, (choice) => { w[end.save] = choice.id; const gift = W.give(rpgNow(), choice.gift); save(); return prizeHtml(gift); });
}

function drawMission(c, w) {
  if (!c) return;
  const { step, state } = c, box = $("mission");
  if (step.type === "clue" && state.read) {
    if (!w.passed.includes(w.at) || w.at === step.at) return;
    box.innerHTML = `<div class="feedback soft"><p>Is this where the postman is hiding?</p><button class="btn primary" id="search">🔎 Search here</button></div>`;
    $("search").onclick = () => {
      if (w.at === step.target) { W.advanceQuest(rpgNow(), w, state.missed ? 0 : 1); save(); renderMap(); return drawPlace(`<p class="feedback good"><b>✅ You found him.</b> ${esc(step.solved)}</p>`); }
      state.missed = (state.missed || 0) + 1; save();
      box.innerHTML = `<p class="feedback bad">${esc(step.miss)}</p>`;
    };
    return;
  }
  if (w.at !== step.at) return;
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
    const gift = choice.gift && W.give(rpg, choice.gift), prize = W.advanceQuest(rpg, w, choice.ok && W.zoneOf(w).free ? 1 : 0);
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
  if ($("got")) $("got").onclick = () => { state.read = true; save(); renderMap(); $app.querySelector(".map").scrollIntoView({ behavior: "smooth" }); };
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
  const rpg = rpgNow(), here = plan.points[w.at], done = w.done.includes(w.at), run = rpg.run;
  let box = $("today");
  if (w.at === "town") return drawTown(box, w);
  if (p.camp) {
    box.innerHTML = w.hp >= 100 ? `<p class="muted">You are fully rested.</p>` : done && p.camp !== "always" ? `<p class="muted">You have already rested here today.</p>` : `<button class="btn primary" id="rest">🔥 Rest by the fire</button>`;
    if ($("rest")) $("rest").onclick = () => { W.rest(w); save(); renderMap(); showPlace(); };
  }
  if (W.shopAt(w, w.at)) { box.innerHTML = `<div id="shop"></div><div id="daily"></div>`; drawShop($("shop"), w, plan, W.shopAt(w, w.at)); box = $("daily"); }
  if (p.dungeon) { box.innerHTML = `<a class="btn primary" href="#/aventura">⚔️ Go to the dungeon gates</a>`; }
  if (!here || (W.zoneOf(w).free && W.questPoint(w) === w.at)) return; // primero, lo de la misión
  if (done) { box.innerHTML = `<p class="muted">Nothing else here today. It will be different tomorrow.</p>`; return; }
  if (here.type === "event") {
    const e = here.event;
    return question(box, e, (c) => {
      ctx.recordAnswer("reading", c.ok, null, c.ok ? 10 : 0);
      const got = c.ok ? W.give(rpg, e.prize) : null;
      if (!c.ok) W.hurt(w);
      W.finishPoint(w); save();
      return got ? prizeHtml(got) : "";
    });
  }
  if (here.type === "shrine") {
    const offer = shuffled(Object.keys(BOONS).filter((b) => !rpg.boons.includes(b)), Math.random).slice(0, 2);
    box.innerHTML = `<p>${sprite("shrine", 32)} The shrine offers a rune for your next dungeon.</p><div class="slots">${offer.map((b) => `<button class="slot" data-b="${b}"><b>${BOONS[b].name}</b><small>${BOONS[b].desc}</small></button>`).join("")}</div>${offer.length ? "" : `<button class="btn" data-b="">Go on</button>`}`;
    box.querySelectorAll("[data-b]").forEach((b) => (b.onclick = () => { if (b.dataset.b) rpg.boons.push(b.dataset.b); W.finishPoint(w); save(); renderMap(); showPlace(); }));
    return;
  }
  const foe = here.type === "foe";
  box.innerHTML = `<div class="who">${sprite(foe ? here.foe[1] : "gold", 48)}<p>${foe ? `<b>${esc(here.foe[0])}</b> blocks the way.` : "<b>A chest</b>, and a very suspicious floor around it."}</p></div>
    ${run ? `<p class="muted">You have an expedition in progress. Finish it first.</p><a class="btn" href="#/aventura?sala=1">⚔️ Continue the expedition</a>` : `<button class="btn primary" id="fight">${foe ? "⚔️ Fight" : "🗝️ Cross the trap and open it"}</button>`}`;
  if ($("fight")) $("fight").onclick = () => { ctx.forgeExercises(); W.startPoint(rpg, w, plan, env(ctx)); save(); enterRun(); };
}
function drawTown(box, w) {
  const tile = (icon, title, text, attr) => `<${attr.startsWith("href") ? "a" : "button"} class="slot" ${attr}>${sprite(icon, 48)}<b>${title}</b><small>${text}</small></${attr.startsWith("href") ? "a" : "button"}>`;
  box.innerHTML = `<div class="slots">
    ${tile("ui_type", "Guild board", "Your missions", `id="board"`)}
    ${tile("ui_sword", "Forge", "Equip and improve your gear", `href="#/aventura?equipo=1"`)}
    ${tile("ui_talk", "Tavern", "Practise a conversation with the tutor", `href="#/hablar"`)}
    ${tile("fire0", "Inn", w.hp >= 100 ? "You are fully rested" : "Sleep and recover your health", `id="inn" ${w.hp >= 100 || w.done.includes("town") ? "disabled" : ""}`)}</div><div id="log"></div>`;
  $("inn").onclick = () => { W.rest(w); save(); renderMap(); showPlace(); };
  $("board").onclick = () => {
    const now = W.current(w)?.id;
    $("log").innerHTML = `<ul class="missions">${W.zoneOf(w).quests.map((id) => { const q = QUESTS[id], done = w.quests[id]?.done; return `<li class="${done ? "done" : id === now ? "now" : "later"}">${done ? "✔" : id === now ? "◆" : "◇"} <b>${done || id === now ? esc(q.title) : "???"}</b> <small>${esc(q.kind)}, about ${q.minutes} minutes</small></li>`; }).join("")}</ul>`;
  };
}
function drawShop(box, w, plan, { seller, friend }) {
  const rpg = rpgNow(), id = plan.sale, cost = W.price(id, friend), sold = `shop:${w.at}`, done = w.done.includes(sold) || w.done.includes("market"), full = isFull(rpg, id);
  box.innerHTML = `<div class="who">${sprite(id, 48)}<div><p><b>${ITEMS[id].name}</b>, ${cost} shards. You have ${rpg.shards}.<br><small>${ITEMS[id].desc}</small></p>
    ${done ? `<p class="muted">Sold. ${esc(seller)} will have something else tomorrow.</p>` : `<button class="btn" id="buy" ${full || rpg.shards < cost ? "disabled" : ""}>Buy it</button>${full ? `<p class="muted">You already carry as many as you can.</p>` : ""}`}</div></div>`;
  if ($("buy")) $("buy").onclick = () => { W.pay(rpg, cost); W.give(rpg, { items: [id] }); w.done.push(sold); save(); ctx.toast(`You bought a ${ITEMS[id].name.toLowerCase()}`); renderMap(); showPlace(); };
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
  scene.set({ hero: heroLayers(rpg), foe: step.npc.sprite, theme: W.zoneOf(w).tailored ? W.zoneOf(w).theme : w.at === "camp" || W.pointsOf(w)[w.at].daily ? "wild" : "town" });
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
  const topic = W.zoneOf(w).tailored && W.focusOf(env(ctx)).weak.find((t) => !UOE.includes(t));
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
  const { talk } = w, turn = step.script[talk.turns], line = say(W.scriptLine(talk, step).say), options = Array.isArray(turn.options) ? turn.options : turn.options[easy() ? "easy" : "full"];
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
