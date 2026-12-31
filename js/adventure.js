// Vistas del modo aventura (#/aventura): campamento, combates, salas especiales y boss. Las puertas de las mazmorras van aparte (#/mazmorras) y se llega desde Vell.
import { EXERCISES } from "./content.js";
import * as R from "./rpg.js";
import { endOuting } from "./world.js";
import { ZONES } from "./world-data.js";
import { isGuardianFloor, newWing, towerRecord, WING } from "./tower.js";
import { closeWord } from "./lookup.js";
import { englishLevel, hasLevel } from "./levels.js";
import { scrambleBody } from "./scramble.js";
import { startOf, typeBody } from "./typebox.js";
import { bestSlot, diffHtml, dropsHtml, gearHtml, itemBody, wireGear } from "./gearview.js";
import { bossPic, createScene, heroLayers, heroPic, sprite } from "./scene.js";
import { campPicture, createRoam } from "./roam.js";
import { MONSTERS } from "./monsters.js";
import { near } from "./levels.js";
import { lookImage, lookOf } from "./dungeon-look.js";
import { DUNGEON_MAPS } from "./dungeon-maps.js";
import * as music from "./music.js";

const rnd = Math.random;
const byId = (id) => EXERCISES.find((e) => e.id === id);
const today = () => new Date().toLocaleDateString("sv-SE");

let ctx, $app, esc; // utilidades que presta app.js

/** ctx = { app, esc, check, blank, fmtPrompt, typeLabel, explain, recordAnswer, getStats, save, lessonFor, words, reviewWord, attachMic, stopMic, judge } */
export function renderAdventure(context) {
  ctx = context; $app = ctx.app; esc = ctx.esc;
  clearInterval(timer);
  const rpg = ctx.getStats().rpg;
  if (!rpg.hero) return renderHeroPicker();
  if (rpg.run && location.hash.includes("sala=1")) return renderRun();
  if (location.hash.includes("mazmorras")) return renderGates();
  renderCamp();
  if (location.hash.includes("equipo=1")) setTimeout(() => document.getElementById("gear")?.scrollIntoView()); // desde la forja del pueblo
}
export const env = (c = ctx) => ({ exercises: EXERCISES, mistakes: c.getStats().mistakes, topicStats: c.getStats().topics, skillStats: c.getStats().skills, level: englishLevel(c.getStats()), words: c.words(), day: today(), rnd });
export const enterRun = () => { location.hash = "#/aventura?sala=1"; };
/** Botín como casilla: un consumible (su id), una pieza de equipo o { left: id } si el consumible no cabía. */
export const itemSlot = (it) => `<div class="slot">${lootBody(it)}</div>`;
const fullNote = (id) => `You can't carry more than ${R.ITEMS[id].max}, so this one stays behind.`;
const lootBody = (it) => (it.left ? `<span class="left">${sprite(it.left, 48)}</span><b>${R.ITEMS[it.left].name}</b><small>${fullNote(it.left)}</small>` : typeof it === "string" ? `${sprite(it, 48)}<b>${R.ITEMS[it].name}</b><small>${R.ITEMS[it].desc}</small>` : itemBody(it));

/** Resumen para la portada. */
export function heroBanner({ rpg, ...stats }) {
  const { level, into, need } = R.levelInfo(rpg.xp), run = rpg.run;
  const label = !rpg.hero ? "Create your hero" : run ? "Continue the expedition" : hasLevel(stats) ? "Go on an adventure" : "Take the level test";
  return `<a class="rpg window hero-banner" href="#/aventura${rpg.hero && run ? "?sala=1" : ""}">
    ${rpg.hero ? heroPic(rpg.hero, rpg.look) : sprite("ui_sword", 64)}
    <span class="rank" title="Hunter rank">${R.rankOf(rpg)}</span>
    <span class="grow"><b class="pix">${rpg.hero ? `${R.HEROES[rpg.hero].name} · Level ${level}` : "Your adventure starts here"}</b>
      <span class="meter xp"><i style="width:${(into / need) * 100}%"></i></span><small>${into}/${need} XP. ${R.nextGoal(rpg)}</small></span>
    <span class="btn primary">⚔️ ${label}</span></a>`;
}

// ---------------------------------------------------------------- elegir héroe
function renderHeroPicker() {
  const rpg = ctx.getStats().rpg;
  let look = R.HERO_LOOKS[rpg.look] ? rpg.look : "warrior";
  const draw = () => {
    $app.innerHTML = `<div class="rpg panel">
    <h2 class="pix">Choose your hero</h2>
    <p>First choose a class, then a hero. It only changes how you look: what counts is your English, and your weapon decides your powers. You can change whenever you like.</p>
    <div class="looks" role="group" aria-label="Class">${Object.entries(R.HERO_LOOKS).map(([id, name]) => `<button class="btn ${id === look ? "primary" : ""}" data-look="${id}" aria-pressed="${id === look}">${name}</button>`).join("")}</div>
    <div class="heroes">${Object.entries(R.HEROES).map(([id, h]) => `<button class="slot" data-hero="${id}">${heroPic(id, look)}<b>${h.name}</b></button>`).join("")}</div></div>`;
    $app.querySelectorAll("[data-look]").forEach((b) => (b.onclick = () => { look = b.dataset.look; draw(); $app.querySelector(`[data-look=${look}]`).focus(); }));
    $app.querySelectorAll("[data-hero]").forEach((b) => (b.onclick = () => { Object.assign(rpg, { hero: b.dataset.hero, look }); ctx.save(); renderCamp(); window.scrollTo(0, 0); }));
  };
  draw();
}

// ---------------------------------------------------------------- campamento
const towerPic = `<img class="spr" src="img/tower.png" width="96" height="128" alt="">`;
/** Aviso del test de nivel, si falta, y la expedición en curso, si la hay. */
const pendingHtml = (run, placed) => `${placed ? "" : `<div class="rpg panel gate-card active">${sprite("ui_progress", 64)}<div class="grow"><h3 class="pix">The Awakening</h3>
      <p>${run ? "After this expedition the gates close" : "The gates stay closed"} until the System knows how much English you speak. It is a five-minute test, and your hunter keeps the level they have.</p>
      <a class="btn ${run ? "" : "primary"}" href="#/nivel">Take the level test</a></div></div>`}
    ${run ? `<div class="rpg panel gate-card active">${run.floor ? towerPic : sprite(R.dungeonOf(run.dungeon).gate, 64)}<div class="grow"><h3 class="pix">Expedition in progress: ${esc(runName(run))}</h3>
      <p>${run.floor || run.map ? "" : `Room ${run.step + 1} of ${run.steps.length}, `}${run.hp} health left.</p>
      <button class="btn primary" id="resume">⚔️ Continue</button> ${run.zone ? "" : `<button class="btn" id="quit">Abandon</button>`}</div></div>` : ""}`;
function wirePending(rpg, redraw) {
  const { run } = rpg;
  if (!run) return;
  document.getElementById("resume").onclick = enterRun;
  const quit = document.getElementById("quit"); // de una pelea fuera de Vell solo se sale volviendo a la ciudad
  if (quit) quit.onclick = () => { // dos toques, para no perder la expedición sin querer
    if (!quit.dataset.sure) { quit.dataset.sure = 1; quit.textContent = "Sure? You keep XP and items"; return; }
    rpg.run = null; ctx.save(); redraw();
  };
}
function renderCamp() {
  ctx.forgeExercises();
  const stats = ctx.getStats(), placed = hasLevel(stats), english = englishLevel(stats);
  const rpg = stats.rpg, h = R.heroStats(rpg), xp = R.levelInfo(rpg.xp);
  $app.innerHTML = `
    <div class="rpg panel hero-card">
      ${heroPic(rpg.hero, rpg.look, 96)}
      <div class="grow">
        <h2 class="pix"><span class="rank" title="Hunter rank">${R.rankOf(rpg)}</span> ${R.HEROES[rpg.hero].name} · Level ${h.level}</h2>
        <span class="meter xp"><i style="width:${(xp.into / xp.need) * 100}%"></i></span>
        <small>${xp.into}/${xp.need} XP to level ${h.level + 1}. ${esc(R.nextGoal(rpg))}</small>
        <p class="stats"><span>❤️ ${h.maxHp}</span><span>⚔️ ${h.str}</span><span>🔮 ${h.int}</span></p>
        ${placed ? `<p class="stats english-link"><a href="#/progreso">🎓 English level ${english}</a></p>` : ""}<button class="btn small" data-jump="gear">🎒 Equipment</button> <button class="btn small" id="change-hero">Change hero</button>
      </div>
    </div>
    ${pendingHtml(rpg.run, placed)}
    <div class="rpg panel gate-card">${sprite("ui_home", 64)}<div class="grow"><h3 class="pix">Vell</h3>
      <p>${rpg.trip?.out ? "You are out on a mission, and the road is waiting." : "The town between the dungeons and everything else. There is a market, a tavern and a forge, and at the gate there is one sealed envelope a day with your name on it."}</p><a class="btn primary" href="#/mundo">${rpg.trip?.out ? "🗺️ Back to the map" : "🏘️ Go to Vell"}</a></div></div>
    ${rpg.boons.length ? `<p class="rpg boons">Runes for your next expedition: ${rpg.boons.map((b) => `<b title="${R.BOONS[b].desc}">${R.BOONS[b].name}</b>`).join(", ")}</p>` : ""}
    ${gearHtml(rpg)}
    <div class="rpg panel"><h3 class="pix">Supplies</h3>
      <div class="bag">${Object.entries(R.ITEMS).map(([id, it]) => `<div class="bag-item ${rpg.items[id] ? "" : "none"}">${sprite(id, 48)}<div><b>${it.name} ×${rpg.items[id]}${it.max ? ` <span class="muted">(max ${it.max})</span>` : ""}</b><small>${it.desc}</small></div></div>`).join("")}</div>
    </div>`;
  wireGear($app, rpg, () => { ctx.save(); const y = scrollY; renderCamp(); scrollTo(0, y); });
  $app.querySelector("[data-jump]").onclick = () => document.getElementById("gear").scrollIntoView({ behavior: "smooth" });
  document.getElementById("change-hero").onclick = renderHeroPicker;
  wirePending(rpg, renderCamp);
}

// ---------------------------------------------------------------- puertas de las mazmorras (#/mazmorras)
function renderGates() {
  ctx.forgeExercises();
  const stats = ctx.getStats(), placed = hasLevel(stats), english = englishLevel(stats), { rpg } = stats, h = R.heroStats(rpg), { run } = rpg, exam = R.examFor(rpg);
  const depthPick = (id) => { const max = R.DUNGEONS[id] ? R.maxDepth(rpg, id) : 1; return max < 2 ? "" : `<label class="depth">Depth <select data-depth="${id}">${Array.from({ length: max }, (_, i) => `<option ${i + 1 === max ? "selected" : ""}>${i + 1}</option>`).join("")}</select> <small>${R.depthNote(max)}</small></label>`; };
  const gate = (id, d) => {
    const length = R.LENGTHS[d.length], locked = h.level < d.level, wins = rpg.cleared[id] || 0, paid = id === "red" && rpg.redDay === today();
    return `<div class="rpg panel gate-card ${locked ? "locked" : ""}">${sprite(d.gate, 64)}
      <div class="grow"><h3 class="pix">${esc(d.name)} <span class="rank small" title="${id === "exam" ? "Rank you can reach" : "Suggested rank"}">${id === "exam" ? exam : R.rankAt(d.level)}</span></h3>
        <p class="length"><b>${length.name}</b> · ${length.rooms}${length.note ? `. ${length.note}` : ""}</p><p>${esc(d.intro)}</p><p><small>Trains ${esc(R.trainsAt(d, EXERCISES, english))}.${wins ? ` Cleared ${wins} ${wins === 1 ? "time" : "times"}.` : ""}${paid ? " Today's bonus is already yours." : ""}</small></p>
        ${R.DUNGEONS[id] ? dropsHtml(rpg, id) : ""}
        ${locked ? `<p class="lock">🔒 Opens at level ${d.level}</p>` : run || !placed ? "" : `${depthPick(id)}<button class="btn primary" data-enter="${id}">⚔️ Enter</button>`}</div></div>`;
  };
  const floors = (n) => (n ? `floor ${n}` : "none yet");
  const tower = () => {
    const rec = towerRecord(rpg, today()), here = run?.dungeon === "tower";
    return `<div class="rpg panel gate-card tower">${towerPic}
      <div class="grow"><h3 class="pix">${R.TOWER.name}</h3><p class="length"><b>Endless</b> · one life, weekly record</p><p>${R.TOWER.intro}</p>
        <p class="stats"><span>🏆 This week: <b>${floors(rec.floor)}</b></span>${rec.last ? `<span>Last week: ${floors(rec.last)}</span>` : ""}<span>Best ever: ${floors(rec.best)}</span></p>
        <details class="drops"><summary>How it works</summary><p>Every ${WING} floors the place, the enemies and the topics change, and a guardian blocks the stairs. Beat it to rest or choose a rune.</p>
          <p>Potions don't work here. If you carry a shield, it blocks one hit every ${WING} floors. When you fall, the climb is over, but you keep your XP, your loot and your record.</p>
          <p>Each guardian pays extra shards the first time you beat it each week.</p></details>
        ${here || run || !placed ? "" : `<button class="btn primary" data-enter="tower">⚔️ Start climbing</button>`}</div></div>`;
  };
  $app.innerHTML = `
    <div class="session-head"><a href="#/mundo">← Back to Vell</a></div>
    <h2>The Old Crypt</h2>
    ${pendingHtml(run, placed)}
    ${tower()}
    <p class="muted">Rooms, enemies, omens and bosses change every time you go in.</p>
    <div class="gates">${exam ? gate("exam", R.EXAM) : ""}${gate("red", R.RED_GATE)}${Object.entries(R.DUNGEONS).map(([id, d]) => gate(id, d)).join("")}</div>`;
  $app.querySelectorAll("[data-depth]").forEach((s) => (s.onchange = () => { s.nextElementSibling.textContent = R.depthNote(+s.value); }));
  $app.querySelectorAll("[data-enter]").forEach((b) => (b.onclick = () => { R.startRun(rpg, b.dataset.enter, env(), +$app.querySelector(`[data-depth="${b.dataset.enter}"]`)?.value || 1); ctx.save(); enterRun(); }));
  wirePending(rpg, renderGates);
}

// ---------------------------------------------------------------- expedición
let scene, timer;
const placeName = (run) => (run.zone ? ZONES[run.zone].name : R.dungeonOf(run.dungeon).name);
const runName = (run) => (run.zone ? placeName(run) : R.dungeonOf(run.dungeon).name) + (run.floor ? `, floor ${run.floor}` : run.depth > 1 ? `, depth ${run.depth}` : "");
function renderRun() {
  const { run } = ctx.getStats().rpg;
  $app.innerHTML = `<div class="rpg run">
    <div class="session-head"><a href="${outside(run) ? "#/mundo" : "#/aventura"}">✕ Exit</a><span class="pix">${esc(placeName(run))}</span><span id="room"></span>${run.map ? `<button id="mute" class="mute"></button>` : ""}</div>
    <div class="stage"><canvas id="scene" role="img" aria-label="Dungeon scene"></canvas>
      <img id="camp" src="img/campfire.png" width="256" height="256" alt="Your hero rests by a campfire outside the boss door" hidden>
      <div class="hud foe" id="foe-hud"></div><div class="hud me" id="me-hud"></div></div>
    <p class="omen" id="omen"></p>
    <div id="map-hp" class="map-hp"></div>
    <p id="goal" class="muted"></p>
    <div id="roam" class="roam" hidden></div>
    <div id="bag" class="quick"></div><div id="panel" class="panel"></div></div>`;
  scene = createScene(document.getElementById("scene"));
  const mute = document.getElementById("mute");
  if (mute) {
    const paint = (off) => { mute.textContent = off ? "🔇" : "🔊"; mute.setAttribute("aria-label", off ? "Turn the music on" : "Turn the music off"); };
    paint(music.isMuted());
    mute.onclick = () => paint(music.toggleMute());
  }
  drawRoom();
}

function drawHud() {
  const { rpg } = ctx.getStats(), { run } = rpg, st = R.stepOf(run), max = R.heroStats(rpg).maxHp, trait = run.foe && R.TRAITS[st.trait];
  document.getElementById("room").textContent = run.map ? DUNGEON_MAPS[run.dungeon].floors[run.map.floor].name : `${run.floor ? `Floor ${run.floor}` : `${run.depth > 1 ? `Depth ${run.depth} · ` : "Room "}${run.step + 1}/${run.steps.length}`}`;
  if (run.steps.length === 1) document.getElementById("room").textContent = "";
  const omen = R.OMENS[run.omen], line = document.getElementById("omen"); // en la torre el presagio cambia con cada ala
  line.hidden = (run.map ? run.phase === "map" || run.map.floor > 0 : !(run.floor ? newWing(run) : run.step === 0)) && !run.boons.length;
  line.innerHTML = `<b>${omen.name}.</b> ${omen.desc}${run.boons.length ? ` Runes: ${run.boons.map((b) => R.BOONS[b].name.replace("Rune of ", "")).join(", ")}.` : ""}`;
  const bar = (v, m, cls) => `<span class="meter ${cls}" role="img" aria-label="${v} of ${m} health"><i style="width:${(v / m) * 100}%"></i><em>${v}/${m}</em></span>`;
  document.getElementById("foe-hud").innerHTML = run.foe ? `<b class="pix">${st.boss || st.guardian || st.elite ? "👑 " : ""}${esc(st.name)}</b>${bar(run.foe.hp, run.foe.max, "foe")}${trait ? `<small title="${trait.desc}">${trait.name}: ${trait.desc.toLowerCase()}</small>` : ""}` : "";
  document.getElementById("me-hud").innerHTML = `${bar(run.hp, max, "hp")}<span class="meter mana" role="img" aria-label="Mana ${Math.min(100, run.mana || 0)}%" title="Mana: at 100% you cast your spell"><i style="width:${Math.min(100, run.mana || 0)}%"></i></span>${run.combo > 1 ? `<b class="pix combo">Combo ×${run.combo}</b>` : ""}`;
  document.getElementById("map-hp").innerHTML = run.phase === "map" ? bar(run.hp, max, "hp") : "";
  const ex = byId(run.q?.id), bag = document.getElementById("bag");
  bag.innerHTML = run.foe || run.phase === "map" ? (run.foe ? ["potion", "scroll", "aegis"] : ["potion"]).map((id) =>
    `<button class="slot" data-use="${id}" title="${id === "potion" && run.floor ? "Potions don't work in the tower." : R.ITEMS[id].desc}" ${R.canUse(rpg, id, ex) ? "" : "disabled"}>${sprite(id, 32)}<span>${{ potion: "Potion", scroll: "Hint", aegis: "Shield" }[id]} ×${rpg.items[id]}</span></button>`).join("") : "";
  bag.querySelectorAll("[data-use]").forEach((b) => (b.onclick = () => {
    const field = () => document.querySelector("#panel input, #panel textarea"), before = run.hp, typed = field()?.value;
    if (!R.useItem(rpg, b.dataset.use, ex, rnd)) return;
    if (run.hp > before) scene.heal(run.hp - before);
    ctx.save();
    if (run.phase === "map") return drawHud(); // el plano sigue donde estaba
    drawRoom();
    if (field() && typed) field().value = typed;
  }));
}

const CAMP_HERO = "human_m"; // la ilustración de la hoguera es de este personaje; los demás siguen viendo la escena dibujada
const PROPS = { chest: "gold", camp: "camp", shrine: "shrine", trap: "trap" };
function drawRoom() {
  clearInterval(timer); ctx.stopMic(); closeWord();
  const { rpg } = ctx.getStats(), { run } = rpg, st = R.stepOf(run), roam = document.getElementById("roam"), walking = run.phase === "map";
  roam.innerHTML = ""; roam.hidden = !walking; // al vaciarlo, la vista anterior del plano deja de pintarse
  document.querySelector(".run .stage").hidden = walking;
  document.getElementById("goal").hidden = !walking;
  // solo las mazmorras andadas tienen música; en el combate con el boss cambia
  if (run.map) music.play(!walking && st.boss && run.phase !== "slain" ? "boss" : run.dungeon);
  else music.stop();
  if (walking) return drawMap(roam);
  const look = run.map && lookOf(run.dungeon); // en las mazmorras andadas, el fondo y los objetos son los suyos
  scene.set({
    hero: heroLayers(rpg, run.shield), foe: (run.map && !st.boss && MONSTERS[st.sprite] ? `mon:${st.sprite}` : R.spriteOf(run)) || null, theme: run.theme, prop: PROPS[st.type] || null,
    back: look ? lookImage(run.dungeon, "bg") : null,
    propImage: look && st.type === "trap" && look.trap ? lookImage(run.dungeon, "trap") : look && st.type === "camp" && run.dungeon === "deep" ? lookImage(run.dungeon, "light") : null,
    rage: !!run.foe && run.foe.hp > 0 && R.enraged(run), dead: run.phase === "slain", down: run.phase === "lost",
  });
  if (run.phase === "ask" && run.q.id && !byId(run.q.id)) R.nextQuestion(rpg, env()); // el ejercicio ya no existe
  const camp = run.phase === "camp" && !!run.steps[run.step + 1]?.boss && rpg.hero === CAMP_HERO; // solo en la antecámara del boss
  const picture = document.getElementById("camp");
  if (camp && run.map) picture.src = campPicture(run.dungeon);
  picture.hidden = !camp; document.getElementById("scene").hidden = camp;
  drawHud();
  ({
    ask: drawQuestion, answered: drawFeedback, slain: st.boss ? drawVictory : drawFeedback, lost: drawDefeat,
    chest: drawChest, shrine: drawShrine, landing: drawLanding, camp: drawCampfire, cast: drawCast, castdone: drawVerdict,
  })[run.phase]();
}
const panel = (html) => { const p = document.getElementById("panel"); p.innerHTML = html; return p; };
const go = (id, fn) => { const b = document.getElementById(id); b.onclick = fn; b.focus({ preventScroll: true }); };
const outside = (run) => run.dungeon === "world", lastRoom = (run) => outside(run) && run.step === run.steps.length - 1;
const nextRoom = () => {
  if (lastRoom(ctx.getStats().rpg.run)) return leave();
  const { rpg } = ctx.getStats();
  if (rpg.run.map) Object.assign(rpg.run, { phase: "map", foe: null, q: null, last: null, cast: null, trap: null }); // de vuelta al plano
  else R.advance(rpg, env());
  ctx.save(); scene.clear(); drawRoom();
};
const nextTurn = () => { R.nextTurn(ctx.getStats().rpg, env()); ctx.save(); drawRoom(); };
const fine = () => matchMedia("(pointer: fine)").matches;

// ---------------------------------------------------------------- preguntas
function questionHead(q, ex) {
  const label = q.kind === "bank" ? ctx.typeLabel[ex.type] : { scramble: "Put the sentence back together", judge: "Is this sentence correct?", recall: "Remember your flashcard" }[q.kind];
  return `<span class="tag">${ex ? `${esc(ex.topic)} · ${ex.level} · ` : ""}${label}</span>${q.undead ? ` <span class="tag undead">💀 An old mistake returns</span>` : ""}`;
}
/** Pregunta del banco, igual en el turno normal y en el plan B del golpe final. */
function bankBody(p, ex, q, onAnswer, label = "Attack") {
  p.insertAdjacentHTML("beforeend", `<div class="prompt">${ctx.fmtPrompt(ex.q)}</div>${q.hint ? `<p class="hint">📜 It starts with: <b>${esc(q.hint)}</b></p>` : ""}
    ${q.options ? `<div class="options">${q.options.map((o) => `<button class="opt">${esc(o)}</button>`).join("")}</div>` : ""}`);
  if (q.options) p.querySelectorAll(".opt").forEach((b) => (b.onclick = () => onAnswer(ctx.check(b.textContent, [...ex.answer, ...ctx.alsoRight({ ex })]) !== "no", b.textContent)));
  else {
    typeBody(p, { label, start: startOf(ex), focus: fine() }, (v) => onAnswer(ctx.check(v, [...ex.answer, ...ctx.alsoRight({ ex })]) !== "no", v));
    if (label !== "Answer") p.insertAdjacentHTML("beforeend", "<small>Typed answers hit harder.</small>");
  }
}

function drawQuestion() {
  const { run } = ctx.getStats().rpg, { q } = run, ex = byId(q.id), p = panel("");
  if (run.trap) p.insertAdjacentHTML("beforeend", `<h3 class="pix">${run.trap.calm ? "Question" : lookOf(run.map && run.dungeon).trapName} ${run.trap.n + 1}/${run.trap.of}</h3>${run.trap.calm ? `<p>${run.ok} right so far. You need ${R.stepOf(run).need}.</p>` : `<p>${lookOf(run.map && run.dungeon).trapWait}</p><span class="meter timer"><i id="timer" style="width:100%"></i></span>`}`);
  p.insertAdjacentHTML("beforeend", questionHead(q, ex));
  if (q.kind === "bank") bankBody(p, ex, q, answer, run.trap ? "Answer" : "Attack");
  if (q.kind === "judge") {
    p.insertAdjacentHTML("beforeend", `<div class="prompt">${esc(q.shown)}</div><div class="options two"><button class="opt" data-v="1">✔️ Correct</button><button class="opt" data-v="">❌ Wrong</button></div>`);
    p.querySelectorAll(".opt").forEach((b) => (b.onclick = () => answer(!!b.dataset.v === q.right, b.dataset.v ? "Correct" : "Wrong")));
    if (run.trap && !run.trap.calm) startTimer();
  }
  if (q.kind === "recall") {
    const w = q.word, hidden = ctx.blank(w.example, w.front), gap = hidden.includes("gap") ? hidden : ""; // sin hueco, el ejemplo daría la respuesta
    p.insertAdjacentHTML("beforeend", `<div class="prompt"><b>${esc(w.back)}</b>${gap ? `<br><span class="muted">${gap}</span>` : ""}</div>
      ${q.hint ? `<p class="hint">📜 It starts with: <b>${esc(q.hint)}</b></p>` : ""}`);
    const opts = { fuzzy: true, optionalTo: true };
    typeBody(p, { label: "Attack", focus: fine() }, (v) => { const main = ctx.check(v, [w.front], opts) !== "no"; answer(main || ctx.check(v, ctx.alsoRight({ word: w }), opts) !== "no", v, !main); });
  }
  if (q.kind === "scramble") scrambleBody(p, q, esc, (ok, s) => answer(ok || !!ctx.reviewed(`s:${ex.id}`, s)?.valid, s));
}
function startTimer() {
  const end = Date.now() + R.TRAP_SECONDS * 1000, bar = document.getElementById("timer");
  timer = setInterval(() => {
    if (!bar.isConnected) return clearInterval(timer); // se cambió de pantalla
    const left = Math.max(0, end - Date.now());
    bar.style.width = `${left / R.TRAP_SECONDS / 10}%`;
    if (!left) answer(false, "Too slow");
  }, 100);
}

// Último fallo, por si la segunda revisión lo acepta: cómo estaba la expedición, cómo repetir el turno y cómo devolver los puntos.
let missed = null;
/** Devuelve la expedición a como estaba antes del fallo y resuelve el turno como acierto. */
function overturn(m, live, reason) {
  const { rpg } = ctx.getStats();
  // Si ya se ha seguido jugando, el combate se queda como está, pero los puntos se devuelven.
  if (!live || missed !== m || rpg.run !== m.run) { m.points(0); return ctx.toast("You were right: points returned"); }
  missed = null;
  rpg.run = m.before;
  const last = m.redo();
  last.reviewed = reason;
  settle(last, () => m.points(last.xp));
  m.fx(last);
}
/** Botón de segunda revisión bajo la solución. */
function secondReview() {
  const box = document.getElementById("second"), m = missed;
  if (box && m && m.run === ctx.getStats().rpg.run) ctx.reviewBox(box, { ...m.about, input: m.run.last.input, onValid: (live, reason) => overturn(m, live, reason) });
}

function answer(ok, input, alt = false) {
  const { rpg } = ctx.getStats(), { run } = rpg, { q } = run, ex = byId(q.id);
  if (run.phase !== "ask") return;
  const before = ok || q.kind === "judge" ? null : structuredClone(run);
  const last = R.resolveAnswer(rpg, ex, ok, input, rnd);
  if (ok && alt) last.alt = true;
  missed = before && {
    run, before, about: q.word ? { word: q.word } : { ex, ...(q.kind === "scramble" ? { sentence: q.sentence } : {}) },
    redo: () => R.resolveAnswer(rpg, ex, true, input, rnd), fx: hitFx,
  };
  settle(last, () => {
    if (q.word) {
      const points = ctx.recordAnswer("vocab", ok, null, last.xp, { skill: "recall" }), undo = ctx.reviewWord(q.word, !ok ? 0 : alt ? 1 : 2);
      if (missed) missed.points = (xp) => { points(xp); undo?.(); };
    } else { // acertar un verdadero o falso puede ser suerte: no borra el fallo pendiente
      const points = ctx.recordAnswer(ex.cat, ok, ok && q.kind === "judge" ? null : ex.id, last.xp, { ex, skill: { scramble: "order", judge: "judge" }[q.kind] });
      if (missed) missed.points = points;
    }
  });
  hitFx(last);
}
function hitFx(last) {
  const { run } = ctx.getStats().rpg, { ok } = last;
  if (!run.foe) return ok || run.trap?.calm ? null : scene.foeHits(last.dmg, last.blocked, last.dodged);
  if (ok) { scene.heroHits(last.dmg, last.crit, run.phase === "slain"); if (last.spell) scene.spell(last.spell); } else scene.foeHits(last.dmg, last.blocked, last.dodged);
}
function milestones({ phase, last }) {
  const slain = phase === "slain", st = R.stepOf(ctx.getStats().rpg.run), boss = slain && (st.boss || st.guardian);
  ctx.progress({ foes: slain ? 1 : 0, boss: boss ? 1 : 0, perfect: last.judge && last.verdict === "correct" ? 1 : 0 });
}
/** Guarda, repinta y sube la vista para que se vea el golpe. */
function settle(last, record) {
  const { rpg } = ctx.getStats(), { run } = rpg;
  if (run.phase === "slain" && R.stepOf(run).boss && run.dungeon === "red" && rpg.redDay !== today()) { rpg.redDay = today(); last.xp += 100; last.daily = true; }
  record();
  milestones(run);
  ctx.save(); drawRoom();
  const { top } = document.querySelector(".run").getBoundingClientRect();
  if (top < 0) scrollBy({ top, behavior: "smooth" });
}

/** Respuesta distinta de la esperada que también vale, con el porqué de la IA si la ha revisado. */
const alsoRight = (l) => (l.alt || l.reviewed ? `<div>“${esc(l.input)}” is right too.</div>${l.reviewed ? `<p class="explain">🤖 ${esc(l.reviewed.en)}</p>` : ""}` : "");
const spellLine = (l) => (l.spell ? ` <span style="color:${l.spell.color}">🔮 ${l.spell.name}: ${l.spell.dmg} more${l.spell.heal ? ` and +${l.spell.heal} health` : ""}.</span>` : "");
/** Botín del combate; el equipo que no te has puesto se puede poner desde aquí. */
const lootActions = (rpg, ids) => ids.map((it) => {
  const mine = typeof it !== "string" && rpg.bag.find((i) => i.id === it.id);
  if (!mine) return itemSlot(it);
  const worn = R.isWorn(rpg, mine), slot = bestSlot(rpg, mine);
  return `<div class="slot">${itemBody(mine)}${worn ? `<small class="worn">Equipped</small>` : `${diffHtml(rpg, mine, slot)}<button class="btn small" data-loot="${mine.id}">Equip</button>`}</div>`;
}).join("");
function wireLoot(ids) {
  document.querySelectorAll("[data-loot]").forEach((b) => (b.onclick = () => {
    const { rpg } = ctx.getStats(), it = rpg.bag.find((i) => i.id === +b.dataset.loot);
    if (!it) return;
    R.equip(rpg, it, bestSlot(rpg, it)); ctx.save();
    b.closest(".loot").innerHTML = lootActions(rpg, ids); wireLoot(ids);
    scene.set({ hero: heroLayers(rpg, rpg.run.shield), dead: true }); drawHud();
  }));
}
const lootList = (ids) => `<div class="loot">${lootActions(ctx.getStats().rpg, ids)}</div>`;

function solution(q, ex, l) {
  const also = alsoRight(l);
  if (q.kind === "recall") return `${also}${l.ok ? "" : `<div>Your answer: ${esc(l.input)}</div>`}<div><b>${esc(q.word.front)}</b>: ${esc(q.word.back)}</div>${q.word.example ? `<p class="explain"><i>${esc(q.word.example)}</i></p>` : ""}`;
  if (q.kind === "judge") return `<div>${q.right ? "The sentence was correct" : "The right version"}: <b>${esc(q.fixed)}</b></div>${ctx.explain(ex)}`;
  return `<div>Answer: <b>${esc(q.kind === "scramble" ? q.sentence : ex.answer[0])}</b></div>${also}${l.ok ? "" : `<div>Your answer: ${esc(l.input)}</div>`}${ctx.explain(ex)}`;
}
/** Cambio de fase del boss: se enfurece, saca algo nuevo o está a punto de caer. */
const phaseText = (l, st) => `${l.rage || l.turn ? `<p class="rage pix">${esc(l.rage ? st.rage.text : l.turn)}</p>` : ""}${l.stun ? `<p class="rage pix gold">${esc(st.stunText)} ${esc(st.name)} loses the next blow.</p>` : ""}${l.staggered ? `<p class="rage pix gold">${esc(st.name)} is on its knees. Finish it with your own words!</p>` : ""}`;
function drawFeedback() {
  const { rpg } = ctx.getStats(), { run } = rpg, { q, last: l } = run, ex = byId(q.id), st = R.stepOf(run), slain = run.phase === "slain", lesson = !l.ok && ex && ctx.lessonFor(ex);
  const headline = run.trap?.calm ? (l.ok ? "✅ That is right." : "❌ Not quite.") : run.trap ? (l.ok ? `✅ ${lookOf(run.map && run.dungeon).trapDodge}` : l.dodged ? "💨 Wrong, but you jump aside in time." : l.blocked ? "🛡️ Wrong, but your shield takes the hit." : `❌ ${lookOf(run.map && run.dungeon).trapHit} for ${l.dmg}.`)
    : l.ok ? `✅ Correct! ${l.crit ? "Critical hit for" : "You deal"} ${l.dmg} damage.` : l.dodged ? "💨 You missed, but you dodge the counterattack." : l.blocked ? "🛡️ You missed, but your shield takes the hit." : `❌ You missed and lose ${l.dmg} health.`;
  const more = st.boss && run.finish ? "⚔️ Prepare the final blow" : st.boss && run.round >= 3 ? "🗣️ Your own words" : slain && run.floor ? (st.guardian ? "To the landing" : `Climb to floor ${run.floor + 1}`) : slain || run.trap?.done ? (lastRoom(run) ? "Back to the map" : run.map ? "Go on" : "To the next room") : "Next";
  panel(`${q.kind === "bank" ? `<div class="prompt small">${ctx.fmtPrompt(ex.q)}</div>` : q.kind === "judge" ? `<div class="prompt small">${esc(q.shown)}</div>` : ""}
    <div class="feedback ${l.ok ? "good" : "bad"}"><b>${headline}${l.heal ? ` +${l.heal} health.` : ""}${l.leech ? ` It drains ${l.leech} health.` : ""}${l.flood ? ` ${esc(st.floodText)}: −${l.flood} health.` : ""}${spellLine(l)}</b>
      ${solution(q, ex, l)}
      ${lesson ? `<p><a href="#/lecciones?id=${lesson.id}" target="_blank" rel="noopener">📖 Lesson: ${esc(lesson.title)}</a></p>` : ""}<div id="second"></div></div>
    ${phaseText(l, st)}${run.trap?.calm && run.trap.done ? `<h3 class="pix ${run.ok >= st.need ? "gold" : ""}">${run.ok} of ${run.trap.of} right${run.ok >= st.need ? "" : `. You needed ${st.need}`}</h3>` : ""}
    ${slain && run.floor ? `<p class="rage pix gold">Floor ${run.floor} cleared${l.record ? ". New record!" : isGuardianFloor(run.floor + 1) ? ". A guardian waits upstairs." : ""}</p>` : ""}
    ${slain ? `<h3 class="pix">${esc(st.name)} defeated! +${l.xp} XP${l.shards ? `, +${l.shards} rune ${l.shards > 1 ? "shards" : "shard"}` : ""}</h3>${l.bonus ? `<p>${l.bonus} of those shards are for beating this guardian for the first time this week.</p>` : ""}${l.loot.length ? lootList(l.loot) : ""}` : ""}
    <button class="btn primary" id="next">${more} ↵</button>`);
  go("next", slain || run.trap?.done ? nextRoom : nextTurn);
  if (slain) wireLoot(l.loot);
  secondReview();
}

// ---------------------------------------------------------------- golpe con frase propia
function drawCast() {
  const { rpg } = ctx.getStats(), { run } = rpg, { cast } = run, w = cast.word, st = R.stepOf(run);
  if (cast.ex) { // plan B: un ejercicio escrito
    const ex = byId(cast.ex), p = panel(`<h3 class="pix ${cast.finisher ? "gold" : ""}">${cast.finisher ? "Final blow" : "Power strike"}</h3>${questionHead({ kind: "bank" }, ex)}`);
    return bankBody(p, ex, { kind: "bank" }, (ok, input) => {
      if (run.phase !== "cast") return;
      const before = ok ? null : structuredClone(run), last = R.resolveCast(rpg, ok ? "minor" : "wrong", input, rnd);
      missed = before && { run, before, about: { ex }, redo: () => R.resolveCast(rpg, "minor", input, rnd), fx: castFx };
      settle(last, () => { const points = ctx.recordAnswer(ex.cat, ok, ex.id, last.xp); if (missed) missed.points = points; });
      castFx(last);
    }, "Strike");
  }
  const p = panel(`<h3 class="pix ${cast.finisher ? "gold" : ""}">${cast.finisher ? `Final blow: finish ${esc(st.name)}` : `${esc(st.name)} is stunned. Strike with your own words!`}</h3>
    <p>Write a sentence of your own with <b class="word">${esc(w.front)}</b> <span class="muted">(${esc(w.back)})</span>.</p>
    ${cast.finisher ? `<p class="needs">It must also use <b>${esc(cast.needs)}</b>.${run.tries ? " Small mistakes are allowed this time." : " Only a perfect sentence is a fatality."}</p>`
      : `<p class="muted">Perfect: critical hit. Small mistakes: normal hit. Wrong use: ${esc(st.name)} strikes back.</p>`}
    <div class="sentence-row"><textarea id="cast" rows="3" maxlength="300" placeholder="Write or dictate your sentence…" autocapitalize="sentences"></textarea><button class="btn mic" id="cast-mic" type="button" title="Dictate with the microphone">🎤</button></div>
    <p class="error" id="cast-err" role="alert"></p>
    <button class="btn primary" id="strike">⚔️ Strike</button> <button class="btn ghost" id="swap">Give me an exercise instead</button>`);
  const ta = p.querySelector("#cast"), err = p.querySelector("#cast-err"), btn = p.querySelector("#strike");
  ctx.attachMic(p.querySelector("#cast-mic"), ta);
  if (fine()) ta.focus({ preventScroll: true });
  const swap = () => { R.castFallback(rpg, env()); ctx.save(); drawRoom(); };
  p.querySelector("#swap").onclick = swap;
  btn.onclick = async () => {
    const text = ta.value.trim(), plain = (s) => s.toLowerCase().replace(/[^a-z ]/g, "").trim();
    err.textContent = "";
    if (text.split(/\s+/).length < 4) { err.textContent = "Write a full sentence, at least four words."; return; }
    if (w.example && plain(text) === plain(w.example)) { err.textContent = "That's the example on your card. Write one of your own."; return; }
    btn.disabled = ta.disabled = true; btn.textContent = "The rune is judging your sentence…";
    let r;
    try { r = await ctx.judge({ level: englishLevel(ctx.getStats()), word: w.front, meaning: w.back, sentence: text, needs: cast.needs || "" }); } catch (e) {
      if (!btn.isConnected) return;
      btn.disabled = ta.disabled = false; btn.textContent = "⚔️ Try again";
      err.textContent = `The rune is silent: ${e.message}`; return;
    }
    if (rpg !== ctx.getStats().rpg || rpg.run !== run || run.cast !== cast || run.phase !== "cast") return; // se abandonó mientras tanto
    const verdict = r.verdict === "correct" && cast.needs && !r.structure_ok ? "minor" : r.verdict;
    const last = R.resolveCast(rpg, verdict, text, rnd);
    last.judge = r;
    if (!btn.isConnected) { ctx.recordAnswer("vocab", last.ok, null, last.xp, { skill: "write" }); milestones(run); ctx.reviewWord(w, { correct: 3, minor: 2, wrong: 0 }[verdict]); return ctx.save(); }
    settle(last, () => { ctx.recordAnswer("vocab", last.ok, null, last.xp, { skill: "write" }); ctx.reviewWord(w, { correct: 3, minor: 2, wrong: 0 }[verdict]); });
    castFx(last);
  };
}
function castFx(l) {
  if (l.fatality) scene.fatality();
  else if (l.held) scene.miss();
  else if (l.ok) { scene.heroHits(l.dmg, l.crit || l.kill, l.kill); if (l.spell) scene.spell(l.spell); }
  else scene.foeHits(l.dmg, l.blocked, l.dodged);
}
/** Lo que dice la IA de la frase, con la corrección siempre a la vista. */
function verdictBox(l, cast) {
  const r = l.judge, ex = cast.ex && byId(cast.ex);
  if (ex) return `<div class="feedback ${l.ok ? "good" : "bad"}"><div>Answer: <b>${esc(ex.answer[0])}</b></div>${alsoRight(l)}${l.ok ? "" : `<div>Your answer: ${esc(l.input)}</div>`}${ctx.explain(ex)}<div id="second"></div></div>`;
  return `<div class="feedback ${l.verdict === "correct" ? "good" : l.ok ? "soft" : "bad"}">
    <div>${l.verdict === "correct" ? "" : `<s>${esc(l.input)}</s><br>`}<b>${esc(r.corrected || l.input)}</b></div>
    <p class="explain">${esc(r.explanation)}</p>${cast.needs && !r.structure_ok ? `<p class="explain">Missing: ${esc(cast.needs)}.</p>` : ""}
    ${r.explanation_es ? `<details class="es"><summary>🇪🇸 En español</summary><p>${esc(r.explanation_es)}</p></details>` : ""}
    ${r.better ? `<p class="explain">💡 More advanced: <i>${esc(r.better)}</i></p>` : ""}</div>`;
}
function drawVerdict() {
  const { run } = ctx.getStats().rpg, l = run.last, st = R.stepOf(run);
  const title = l.held ? `Good, but not perfect. ${st.name} holds on.` : !l.ok ? (l.dodged ? "The strike fails, but you dodge the answer." : l.blocked ? "The strike fails, but your shield holds." : `The strike fails. ${st.name} hits back for ${l.dmg}.`)
    : l.crit ? `Perfect sentence! Critical hit for ${l.dmg}.` : `Hit for ${l.dmg}.`;
  panel(`<h3 class="pix ${l.crit ? "gold" : ""}">${esc(title)}${spellLine(l)}</h3>${verdictBox(l, run.cast)}
    ${phaseText(l, st)}
    <button class="btn primary" id="next">${l.staggered ? "⚔️ Prepare the final blow" : "Next"} ↵</button>`);
  go("next", nextTurn);
  secondReview();
}

// ---------------------------------------------------------------- salas especiales
function drawChest() {
  const { rpg } = ctx.getStats();
  const p = panel(`<h3 class="pix">A treasure with no owner</h3>${rpg.run.map?.floor === 0 ? "<p><b>You also found a key.</b></p>" : ""}<p>You can only take one thing.</p>
    <div class="slots">${rpg.run.choices.map((it) => (typeof it === "string" && R.isFull(rpg, it) ? { left: it } : it)).map((it, i) => `<button class="slot" data-pick="${i}" ${it.left ? "disabled" : ""}>${lootBody(it)}${typeof it === "string" || it.left ? "" : diffHtml(rpg, it, bestSlot(rpg, it))}</button>`).join("")}</div>`);
  p.querySelectorAll("[data-pick]").forEach((b) => (b.onclick = () => {
    if (rpg.run.phase !== "chest") return;
    R.gain(rpg, rpg.run.choices[b.dataset.pick]); nextRoom();
  }));
}
function drawShrine() {
  const { run } = ctx.getStats().rpg;
  const p = panel(`<h3 class="pix">A silent shrine</h3><p>Choose one rune. It lasts until you leave the dungeon.</p>
    <div class="slots">${run.choices.map((id) => `<button class="slot" data-pick="${id}"><b>${R.BOONS[id].name}</b><small>${R.BOONS[id].desc}</small></button>`).join("")}</div>`);
  p.querySelectorAll("[data-pick]").forEach((b) => (b.onclick = () => {
    if (run.phase !== "shrine") return;
    R.takeBoon(run, b.dataset.pick); nextRoom();
  }));
}
/** Rellano de la torre, tras cada guardián: descansar o una runa. */
function drawLanding() {
  const { rpg } = ctx.getStats(), { run } = rpg, max = R.heroStats(rpg).maxHp;
  const p = panel(`<h3 class="pix">A landing on the stairs</h3><p>You have ${run.hp} of ${max} health. There is time for one thing before floor ${run.floor + 1}, and the place will change again.</p>
    <div class="slots">${run.choices.map((id) => (id === "rest" ? `<button class="slot" data-pick="rest">${sprite("fire0", 48)}<b>Rest</b><small>Recover half your health.</small></button>`
      : `<button class="slot" data-pick="${id}"><b>${R.BOONS[id].name}</b><small>${R.BOONS[id].desc}</small></button>`)).join("")}</div><p class="muted">Runes last until you fall.</p>`);
  p.querySelectorAll("[data-pick]").forEach((b) => (b.onclick = () => {
    if (run.phase !== "landing") return;
    const { hp } = run, id = b.dataset.pick;
    if (id === "rest") R.rest(rpg); else R.takeBoon(run, id);
    const healed = run.hp - hp;
    nextRoom(); if (healed) scene.heal(healed);
  }));
}
function drawCampfire() {
  const { rpg } = ctx.getStats(), next = rpg.run.steps[rpg.run.step + 1]; // en las largas hay otra hoguera a mitad de camino
  const look = lookOf(rpg.run.map && rpg.run.dungeon);
  panel(`<h3 class="pix">${next.boss ? look.restTitle : look.restHalf}</h3><p>You rest and recover half your health. ${next.boss ? `Behind the door you hear: “${esc(next.door)}”` : "The way ahead is still long."}</p>
    <button class="btn primary" id="rest">${look.restButton} ${next.boss && !rpg.run.map ? "Rest and face the boss" : "Rest and go on"}</button>`);
  go("rest", () => { const { hp } = rpg.run; R.rest(rpg); const healed = rpg.run.hp - hp; nextRoom(); if (healed) scene.heal(healed); });
}

function summary(run) {
  const review = run.failed.map(byId).filter(Boolean);
  return `<p>${run.ok} right out of ${run.total}.</p>
    ${review.length ? `<h3 class="pix">To review</h3><ul class="review">${review.map((e) => `<li>${ctx.fmtPrompt(e.q)}<br><b>${esc(e.answer[0])}</b></li>`).join("")}</ul>` : ""}`;
}
// ---------------------------------------------------------------- la mazmorra, andando
function drawMap(el) {
  const { rpg } = ctx.getStats(), { run } = rpg, bossStep = run.steps.find((s) => s.boss), max = () => R.heroStats(rpg).maxHp;
  drawHud();
  panel("");
  const nameOf = (it) => (typeof it === "string" ? R.ITEMS[it].name : it.name || "a new piece of gear");
  createRoam(el, {
    run, rnd, save: ctx.save, leave,
    level: { A1: "a", A2: "a", B1: "a", B2: "b" }[env().level] || "c",
    skin: R.heroSheet(rpg.hero, rpg.look),
    bossSprite: R.secondForm(run) ? `${bossStep.sprite}_2` : bossStep.sprite,
    hud: (place, goal) => { document.getElementById("room").textContent = place; document.getElementById("goal").textContent = goal; },
    room: (i) => { R.enterRoom(rpg, i, env()); ctx.save(); scene.clear(); drawRoom(); window.scrollTo(0, 0); },
    respawn: () => R.addStraggler(run, rnd),
    hurt: (part) => { run.hp = Math.max(1, run.hp - Math.round(max() * part)); ctx.save(); drawHud(); },
    give: (ids) => {
      const all = ids.map((id) => R.gain(rpg, id)), got = all.filter((it) => !it.left).map(nameOf), full = all.filter((it) => it.left).map((it) => R.ITEMS[it.left].name);
      ctx.save(); drawHud();
      return [got.length ? `You got: ${got.join(" and ")}.` : "", full.length ? `Your bag is full: you can't carry another ${full.join(" or ")}.` : ""].filter(Boolean).join(" ");
    },
    spoils: () => lootList(run.last?.loot || []),
    wire: () => wireLoot(run.last?.loot || []),
    ask: (box, done) => askAloud(box, run, done),
  });
}
/** Una pregunta del banco fuera del combate (presos, piedras con secreto): a tu nivel y, antes, de lo que peor llevas. */
function askAloud(box, run, done) {
  const { rpg, mistakes } = ctx.getStats(), bank = near(EXERCISES, env().level).filter((e) => e.type === "mc" && e.options && !run.used.includes(e.id));
  const lanes = [bank.filter((e) => mistakes.includes(e.id)), bank.filter((e) => run.topics.includes(e.topic)), bank];
  const pool = lanes.find((l, i) => l.length && (i > 0 || rnd() < 0.5)) || near(EXERCISES, env().level).filter((e) => e.type === "mc" && e.options);
  const ex = pool[Math.floor(rnd() * pool.length)];
  run.used.push(ex.id);
  box.innerHTML = `<span class="tag">${esc(ex.topic)} · ${ex.level}</span><div class="prompt">${ctx.fmtPrompt(ex.q)}</div>
    <div class="options">${[...ex.options].sort(() => rnd() - 0.5).map((o) => `<button class="opt">${esc(o)}</button>`).join("")}</div>`;
  const options = box.querySelectorAll(".opt");
  options.forEach((b) => (b.onclick = () => {
    const ok = ctx.check(b.textContent, [...ex.answer, ...ctx.alsoRight({ ex })]) !== "no";
    ctx.recordAnswer(ex.cat, ok, ex.id, ok ? 5 : 1, { ex });
    run.total++; if (ok) run.ok++; else run.failed.push(ex.id);
    rpg.recent.push(ex.id);
    ctx.save();
    options.forEach((o) => (o.disabled = true));
    box.insertAdjacentHTML("beforeend", `<div class="feedback ${ok ? "good" : "bad"}"><b>${ok ? "Right!" : `Not quite. The answer is “${esc(ex.answer[0])}”.`}</b>${ctx.explain(ex)}</div><button class="btn primary">Continue</button>`);
    box.lastElementChild.onclick = () => done(ok);
    box.lastElementChild.scrollIntoView({ block: "nearest" });
  }));
}

const leave = () => {
  const { rpg } = ctx.getStats(), out = outside(rpg.run);
  if (out) endOuting(rpg);
  rpg.run = null; ctx.save(); location.hash = out ? "#/mundo" : "#/mazmorras";
};

function drawVictory() {
  const { run } = ctx.getStats().rpg, st = R.stepOf(run), l = run.last;
  panel(`<div class="center"><h2 class="pix gold">${l.fatality ? "Fatality" : "Victory!"}</h2><p>${esc(st.name)} has fallen. +${l.xp} XP${l.daily ? ", with the Red Gate bonus of the day" : ""}, +${l.shards || 0} rune shards</p>
    ${l.rank ? `<p class="rage pix gold">You are now a rank ${l.rank} hunter!</p>` : ""}${l.deeper ? `<p><b>Depth ${l.deeper}</b> is now open in this dungeon.</p>` : ""}</div>
    ${verdictBox(l, run.cast)}${run.map ? `<p class="center">The treasure is waiting in the chest at the end of the hall.</p>` : lootList(l.loot)}${summary(run)}<div class="center"><button class="btn primary" id="leave">${run.map ? "Walk on" : outside(run) ? "Back to the map" : "Back to the crypt with the loot"}</button></div>`);
  go("leave", run.map ? () => { run.map.slain = true; Object.assign(run, { phase: "map", foe: null, q: null }); ctx.save(); scene.clear(); drawRoom(); } : leave);
  wireLoot(l.loot);
}
function drawDefeat() {
  const { run } = ctx.getStats().rpg, l = run.last;
  const rec = run.floor && towerRecord(ctx.getStats().rpg, today()), done = run.floor - 1;
  panel(`<div class="center"><h2 class="pix">You have fallen</h2>${rec ? `<p class="rage pix gold">${done ? `You cleared ${done} ${done === 1 ? "floor" : "floors"}` : "The first floor was too much this time"}</p>
      <p>${done && done >= rec.floor ? "That is your record this week." : rec.floor ? `Your record this week is floor ${rec.floor}.` : "You can start again whenever you like."}</p>` : ""}<p>${outside(run) && !ctx.getStats().rpg.trip?.won ? "You keep your XP, but you lose what you found on this mission, and it starts again from the beginning." : "You keep your XP and items."} What you got wrong will come looking for you.</p></div>
    ${run.cast ? verdictBox(l, run.cast) : `<div class="feedback bad">${solution(run.q, byId(run.q.id), l)}<div id="second"></div></div>`}${summary(run)}
    <div class="center"><button class="btn primary" id="leave">${outside(run) ? "Wake up in Vell" : "Back to the crypt"}</button></div>`);
  go("leave", leave);
  secondReview();
}
