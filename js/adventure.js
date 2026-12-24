// Vistas del modo aventura (#/aventura): campamento, mazmorra, combates, cofres y boss.
import { EXERCISES } from "./content.js";
import * as R from "./rpg.js";
import { createScene, heroLayers, sprite } from "./scene.js";

const rnd = Math.random;
const byId = (id) => EXERCISES.find((e) => e.id === id);
const itemInfo = (id) => R.ITEMS[id] || R.GEAR[id];
const bonus = (g) => (g.atk ? `+${g.atk} ataque` : g.hp ? `+${g.hp} vida` : "Equipo inicial");
const rarityTag = (g) => `<span class="rarity ${g.rarity}">${R.RARITY[g.rarity]}</span>`;

let ctx, $app, esc; // utilidades que presta app.js

/** ctx = { app, esc, check, fmtPrompt, typeLabel, recordAnswer, getStats, save, lessonFor } */
export function renderAdventure(context) {
  ctx = context; $app = ctx.app; esc = ctx.esc;
  const rpg = ctx.getStats().rpg;
  if (!rpg.hero) return renderHeroPicker();
  if (rpg.run && location.hash.includes("sala=1")) return renderRun();
  renderCamp();
}
const env = () => ({ exercises: EXERCISES, mistakes: ctx.getStats().mistakes, rnd });
const enterRun = () => { location.hash = "#/aventura?sala=1"; };

/** Resumen para la portada. */
export function heroBanner(rpg) {
  const { level, into, need } = R.levelInfo(rpg.xp), run = rpg.run;
  const label = !rpg.hero ? "Crea tu héroe" : run ? "Continuar la expedición" : "Entrar en la mazmorra";
  return `<a class="rpg window hero-banner" href="#/aventura${rpg.hero && run ? "?sala=1" : ""}">
    ${rpg.hero ? sprite(heroLayers(rpg), 64) : sprite("golden", 64)}
    <span class="rank" title="Rango de cazador">${R.rankOf(level)}</span>
    <span class="grow"><b class="pix">${rpg.hero ? `${R.HEROES[rpg.hero].name} · Nivel ${level}` : "Tu aventura empieza aquí"}</b>
      <span class="meter xp"><i style="width:${(into / need) * 100}%"></i></span><small>${into}/${need} XP</small></span>
    <span class="btn primary">⚔️ ${label}</span></a>`;
}

// ---------------------------------------------------------------- elegir héroe
function renderHeroPicker() {
  const rpg = ctx.getStats().rpg, preview = (hero) => sprite(heroLayers({ ...rpg, hero }), 64);
  $app.innerHTML = `<div class="rpg panel">
    <h2 class="pix">Elige tu héroe</h2>
    <p>Todos luchan igual: lo que cuenta es tu inglés. Puedes cambiarlo cuando quieras.</p>
    <div class="heroes">${Object.entries(R.HEROES).map(([id, h]) => `<button class="slot" data-hero="${id}">${preview(id)}<b>${h.name}</b></button>`).join("")}</div></div>`;
  $app.querySelectorAll("[data-hero]").forEach((b) => (b.onclick = () => { rpg.hero = b.dataset.hero; ctx.save(); renderCamp(); window.scrollTo(0, 0); }));
}

// ---------------------------------------------------------------- campamento
function renderCamp() {
  const rpg = ctx.getStats().rpg, h = R.heroStats(rpg), xp = R.levelInfo(rpg.xp);
  const gear = (slot) => rpg.gear.filter((g) => R.GEAR[g].slot === slot).map((g) => {
    const it = R.GEAR[g], on = rpg[slot] === g;
    return `<button class="slot ${on ? "on" : ""}" data-gear="${g}" aria-pressed="${on}">${sprite(g, 48)}<b>${esc(it.name)}</b>${rarityTag(it)}<small>${bonus(it)}${on ? " · puesta" : ""}</small></button>`;
  }).join("");
  $app.innerHTML = `
    <div class="rpg panel hero-card">
      ${sprite(heroLayers(rpg), 96)}
      <div class="grow">
        <h2 class="pix"><span class="rank" title="Rango de cazador">${R.rankOf(h.level)}</span> ${R.HEROES[rpg.hero].name} · Nivel ${h.level}</h2>
        <span class="meter xp"><i style="width:${(xp.into / xp.need) * 100}%"></i></span>
        <small>${xp.into}/${xp.need} XP para el nivel ${h.level + 1}. Todo lo que practicas en la app suma.</small>
        <p class="stats"><span>❤️ ${h.maxHp} vida</span><span>⚔️ ${Math.round(h.atk)} ataque</span></p>
        <button class="btn small" id="change-hero">Cambiar de héroe</button>
      </div>
    </div>
    ${Object.entries(R.DUNGEONS).map(([id, d]) => {
      const active = rpg.run?.dungeon === id, wins = rpg.cleared[id] || 0;
      return `<div class="rpg panel dungeon-card">
        <div class="gate">${sprite("gate", 96)}</div>
        <div class="grow"><h2 class="pix">${esc(d.name)}</h2><p>${esc(d.intro)}</p>
          <p><small>Entrena: condicionales, condicionales mixtos, wish e inversión. Unas 15-20 preguntas.${wins ? ` Boss derrotado ${wins} ${wins === 1 ? "vez" : "veces"}.` : ""}</small></p>
          ${active ? `<button class="btn primary" id="resume">⚔️ Continuar (sala ${rpg.run.step + 1} de ${d.steps.length})</button> <button class="btn" id="quit">Abandonar</button>`
            : `<button class="btn primary" data-enter="${id}">⚔️ Entrar</button>`}</div></div>`;
    }).join("")}
    <div class="rpg panel"><h3 class="pix">Mochila</h3>
      <div class="bag">${Object.entries(R.ITEMS).map(([id, it]) => `<div class="bag-item ${rpg.items[id] ? "" : "none"}">${sprite(id, 48)}<div><b>${it.name} ×${rpg.items[id]}</b><small>${it.desc}</small></div></div>`).join("")}</div>
      <h3 class="pix">Armas</h3><div class="slots">${gear("weapon")}</div>
      <h3 class="pix">Armaduras</h3><div class="slots">${gear("armor")}</div></div>`;
  $app.querySelectorAll("[data-gear]").forEach((b) => (b.onclick = () => { R.equip(rpg, b.dataset.gear); ctx.save(); const y = scrollY; renderCamp(); scrollTo(0, y); }));
  $app.querySelectorAll("[data-enter]").forEach((b) => (b.onclick = () => { R.startRun(rpg, b.dataset.enter, env()); ctx.save(); enterRun(); }));
  document.getElementById("change-hero").onclick = renderHeroPicker;
  if (rpg.run) {
    document.getElementById("resume").onclick = enterRun;
    const quit = document.getElementById("quit");
    quit.onclick = () => { // dos toques, para no perder la expedición sin querer
      if (!quit.dataset.sure) { quit.dataset.sure = 1; quit.textContent = "¿Seguro? Conservas XP y objetos"; return; }
      rpg.run = null; ctx.save(); renderCamp();
    };
  }
}

// ---------------------------------------------------------------- expedición
let scene;
function renderRun() {
  const rpg = ctx.getStats().rpg, d = R.DUNGEONS[rpg.run.dungeon];
  $app.innerHTML = `<div class="rpg run">
    <div class="session-head"><a href="#/aventura">✕ Salir</a><span class="pix">${esc(d.name)}</span><span id="room"></span></div>
    <div class="stage"><canvas id="scene" role="img" aria-label="Escena de la mazmorra"></canvas>
      <div class="hud foe" id="foe-hud"></div><div class="hud me" id="me-hud"></div></div>
    <div id="bag" class="quick"></div><div id="panel" class="panel"></div></div>`;
  scene = createScene(document.getElementById("scene"));
  drawRoom();
}

function drawHud() {
  const rpg = ctx.getStats().rpg, run = rpg.run, d = R.DUNGEONS[run.dungeon], st = R.stepOf(run), max = R.heroStats(rpg).maxHp;
  document.getElementById("room").textContent = `Sala ${run.step + 1}/${d.steps.length}`;
  const bar = (v, m, cls) => `<span class="meter ${cls}" role="img" aria-label="${v} de ${m} de vida"><i style="width:${(v / m) * 100}%"></i><em>${v}/${m}</em></span>`;
  document.getElementById("foe-hud").innerHTML = run.foe ? `<b class="pix">${st.boss ? "👑 " : ""}${esc(st.name)}</b>${bar(run.foe.hp, run.foe.max, "foe")}` : "";
  document.getElementById("me-hud").innerHTML = `${bar(run.hp, max, "hp")}${run.combo > 1 ? `<b class="pix combo">Racha ×${run.combo}</b>` : ""}`;
  const ex = byId(run.q), bag = document.getElementById("bag");
  bag.innerHTML = run.foe ? ["potion", "scroll", "aegis"].map((id) =>
    `<button class="slot" data-use="${id}" title="${R.ITEMS[id].desc}" ${R.canUse(rpg, id, ex) ? "" : "disabled"}>${sprite(id, 32)}<span>${{ potion: "Poción", scroll: "Pista", aegis: "Escudo" }[id]} ×${rpg.items[id]}</span></button>`).join("") : "";
  bag.querySelectorAll("[data-use]").forEach((b) => (b.onclick = () => {
    const before = run.hp, typed = document.querySelector("#panel input")?.value;
    if (!R.useItem(rpg, b.dataset.use, ex, rnd)) return;
    if (run.hp > before) scene.heal(run.hp - before);
    ctx.save(); drawRoom();
    const inp = document.querySelector("#panel input"); if (inp && typed) inp.value = typed;
  }));
}

function drawRoom() {
  const rpg = ctx.getStats().rpg, run = rpg.run, st = R.stepOf(run);
  scene.set({
    hero: heroLayers(rpg, run.shield), foe: st.sprite || null, rage: !!run.foe && run.foe.hp > 0 && R.enraged(run),
    prop: st.type === "chest" ? "gold" : st.type === "camp" ? "camp" : null,
    dead: run.phase === "slain", down: run.phase === "lost",
  });
  if (run.phase === "ask" && !byId(run.q)) R.nextQuestion(rpg, env()); // el ejercicio ya no existe
  drawHud();
  ({ ask: drawQuestion, answered: drawFeedback, slain: st.boss ? drawVictory : drawFeedback, lost: drawDefeat, chest: drawChest, camp: drawCampfire })[run.phase]();
}
const panel = (html) => { const p = document.getElementById("panel"); p.innerHTML = html; return p; };
const go = (id, fn) => { const b = document.getElementById(id); b.onclick = fn; b.focus({ preventScroll: true }); };
const nextRoom = () => { const rpg = ctx.getStats().rpg; R.advance(rpg, env()); ctx.save(); scene.clear(); drawRoom(); };

function drawQuestion() {
  const run = ctx.getStats().rpg.run, ex = byId(run.q);
  const p = panel(`<span class="tag">${esc(ex.topic)} · ${ex.level} · ${ctx.typeLabel[ex.type]}</span>${run.undead ? ` <span class="tag undead">💀 Un fallo que vuelve</span>` : ""}
    <div class="prompt">${ctx.fmtPrompt(ex.q)}</div>${run.hint ? `<p class="hint">📜 Empieza por: <b>${esc(run.hint)}</b></p>` : ""}
    ${run.options ? `<div class="options">${run.options.map((o) => `<button class="opt">${esc(o)}</button>`).join("")}</div>`
      : `<form class="type"><input autocomplete="off" autocapitalize="off" spellcheck="false" aria-label="Tu respuesta" placeholder="Escribe tu respuesta"><button class="btn primary">Atacar</button></form>
         <small>Escribir la respuesta golpea más fuerte.</small>`}`);
  if (run.options) p.querySelectorAll(".opt").forEach((b) => (b.onclick = () => answer(ex, ex.answer.includes(b.textContent), b.textContent)));
  else {
    const inp = p.querySelector("input");
    if (matchMedia("(pointer: fine)").matches) inp.focus({ preventScroll: true });
    p.querySelector("form").onsubmit = (e) => { e.preventDefault(); if (inp.value.trim()) answer(ex, ctx.check(inp.value, ex.answer) !== "no", inp.value); };
  }
}

function answer(ex, ok, input) {
  const rpg = ctx.getStats().rpg;
  if (rpg.run.phase !== "ask") return;
  const last = R.resolveAnswer(rpg, ex, ok, input, rnd);
  ctx.recordAnswer(ex.cat, ok, ex.id, last.xp); // también da la XP y guarda
  drawRoom();
  const top = document.querySelector(".run").getBoundingClientRect().top;
  if (top < 0) scrollBy({ top, behavior: "smooth" }); // en el móvil, que se vea el golpe
  if (ok) scene.heroHits(last.dmg, last.crit, rpg.run.phase === "slain");
  else scene.foeHits(last.dmg, last.blocked);
}

const lootList = (ids) => `<div class="loot">${ids.map((id) => { const it = itemInfo(id); return `<div class="slot">${sprite(id, 48)}<b>${esc(it.name)}</b>${it.slot ? `${rarityTag(it)}<small>${bonus(it)}</small>` : `<small>${it.desc}</small>`}</div>`; }).join("")}</div>`;

function drawFeedback() {
  const rpg = ctx.getStats().rpg, run = rpg.run, ex = byId(run.q), l = run.last, slain = run.phase === "slain", lesson = !l.ok && ctx.lessonFor(ex);
  const headline = l.ok ? `✅ ¡Correcto! ${l.crit ? "Golpe crítico de" : "Haces"} ${l.dmg} de daño.` : l.blocked ? "🛡️ Has fallado, pero el escudo para el golpe." : `❌ Has fallado y pierdes ${l.dmg} de vida.`;
  panel(`<div class="prompt small">${ctx.fmtPrompt(ex.q)}</div>
    <div class="feedback ${l.ok ? "good" : "bad"}"><b>${headline}</b>
      <div>Respuesta: <b>${esc(ex.answer[0])}</b></div>${l.ok ? "" : `<div>Tu respuesta: ${esc(l.input)}</div>`}
      <p class="explain">${esc(ex.explain)}</p>
      ${lesson ? `<p><a href="#/lecciones?id=${lesson.id}" target="_blank" rel="noopener">📖 Lección: ${esc(lesson.title)}</a></p>` : ""}</div>
    ${l.rage ? `<p class="rage pix">${esc(R.stepOf(run).rage.text)}</p>` : ""}
    ${slain ? `<h3 class="pix">¡${esc(R.stepOf(run).name)} derrotado! +${l.xp} XP</h3>${l.loot.length ? lootList(l.loot) : ""}` : ""}
    <button class="btn primary" id="next">${slain ? "Avanzar a la siguiente sala" : "Siguiente"} ↵</button>`);
  go("next", slain ? nextRoom : () => { R.nextQuestion(rpg, env()); ctx.save(); drawRoom(); });
}

function drawChest() {
  const rpg = ctx.getStats().rpg;
  const p = panel(`<h3 class="pix">Un tesoro sin dueño</h3><p>Solo puedes llevarte una cosa.</p>
    <div class="slots">${rpg.run.choices.map((id) => { const it = itemInfo(id); return `<button class="slot" data-pick="${id}">${sprite(id, 48)}<b>${esc(it.name)}</b>${it.slot ? `${rarityTag(it)}<small>${bonus(it)}</small>` : `<small>${it.desc}</small>`}</button>`; }).join("")}</div>`);
  p.querySelectorAll("[data-pick]").forEach((b) => (b.onclick = () => {
    if (rpg.run.phase !== "chest") return;
    R.gain(rpg, b.dataset.pick); nextRoom();
  }));
}

function drawCampfire() {
  const rpg = ctx.getStats().rpg;
  panel(`<h3 class="pix">Una hoguera antes del final</h3><p>Descansas y recuperas la mitad de la vida. Detrás de la puerta se oye: «Had I known you were coming…»</p>
    <button class="btn primary" id="rest">🔥 Descansar e ir a por el boss</button>`);
  go("rest", () => { const hp = rpg.run.hp; R.rest(rpg); nextRoom(); if (rpg.run.hp > hp) scene.heal(rpg.run.hp - hp); });
}

function summary(run) {
  const review = run.failed.map(byId).filter(Boolean);
  return `<p>${run.ok} de ${run.total} respuestas correctas.</p>
    ${review.length ? `<h3 class="pix">Para repasar</h3><ul class="review">${review.map((e) => `<li>${ctx.fmtPrompt(e.q)}<br><b>${esc(e.answer[0])}</b></li>`).join("")}</ul>` : ""}`;
}
const leave = () => { ctx.getStats().rpg.run = null; ctx.save(); location.hash = "#/aventura"; };

function drawVictory() {
  const run = ctx.getStats().rpg.run, st = R.stepOf(run);
  panel(`<div class="center"><h2 class="pix gold">¡Victoria!</h2><p>${esc(st.name)} ha caído. +${run.last.xp} XP</p></div>
    ${lootList(run.last.loot)}${summary(run)}<div class="center"><button class="btn primary" id="leave">Volver al campamento con el botín</button></div>`);
  go("leave", leave);
}
function drawDefeat() {
  const run = ctx.getStats().rpg.run, ex = byId(run.q);
  panel(`<div class="center"><h2 class="pix">Has caído</h2><p>Conservas la XP y los objetos. Lo que has fallado volverá a buscarte.</p></div>
    ${ex ? `<p class="explain">${esc(ex.explain)}</p>` : ""}${summary(run)}
    <div class="center"><button class="btn primary" id="leave">Volver al campamento</button></div>`);
  go("leave", leave);
}
