// Pantalla de la Arena (#/arena): tu personaje, los rivales y el combate, que se ve solo. Reglas en arena.js.
import * as A from "./arena.js";
import { HEROES, heroStats } from "./rpg.js";
import { spellOf, STATS, STYLES, styleOf } from "./items.js";
import { createScene, heroLayers, sprite } from "./scene.js";

const BEAT = 950;       // ms entre golpes a velocidad normal
const SEARCH = 1400;    // ms de «buscando rival»
let ctx, $app, esc, timer, speed = 1;

/** ctx = { app, esc, getStats, save }, el mismo que usa la aventura. */
export function renderArena(context) {
  ctx = context; $app = ctx.app; esc = ctx.esc;
  clearTimeout(timer);
  const { rpg } = ctx.getStats();
  if (!rpg.hero) {
    $app.innerHTML = `<div class="rpg panel center"><h2 class="pix">Arena</h2><p>You need a hero before you can fight.</p><a class="btn primary" href="#/aventura">Choose your hero</a></div>`;
    return;
  }
  renderLobby();
}
/** Espera sin seguir si se ha cambiado de pantalla. */
const later = (el, ms, fn) => { clearTimeout(timer); timer = setTimeout(() => el.isConnected && fn(), ms); };
const newSeed = () => Math.floor(Math.random() * 2 ** 32);
const statLine = (rpg) => { const h = { ...heroStats(rpg), hp: A.fighter(rpg).max }; return `<p class="astats">${["hp", "str", "int", "agi", "def"].map((k) => `<span title="${STATS[k].name}">${STATS[k].icon} ${Math.round(h[k])}<span class="sr"> ${STATS[k].name}</span></span>`).join("")}</p>`; };
const about = (rpg) => `${HEROES[rpg.hero].name} ${STYLES[styleOf(rpg)].name}, level ${heroStats(rpg).level}`;

// ---------------------------------------------------------------- vestíbulo
function renderLobby() {
  const { rpg } = ctx.getStats(), rec = A.recordOf(rpg), done = A.RIVALS.filter((r) => rec.beaten[r.id]).length;
  $app.innerHTML = `
    <div class="session-head"><a href="#/mundo">← Back to Vell</a></div>
    <div class="rpg panel hero-card arena-me">${sprite(heroLayers(rpg), 96)}
      <div class="grow"><h2 class="pix">Arena</h2>
        <p>Fights here are automatic. Your stats, your gear and a little luck decide who wins.</p>
        <small>${about(rpg)}</small>${statLine(rpg)}
        <p><b>${rec.won}</b> won, <b>${rec.lost}</b> lost, <b>${done}/${A.RIVALS.length}</b> rivals beaten</p>
        <button class="btn primary" id="find">⚔️ Find a battle</button> <a class="btn" href="#/aventura">Change gear</a></div></div>
    <h2>Rivals</h2>
    <p class="muted">Ten fighters controlled by the game, each one stronger than the last. Challenge anyone you like.</p>
    <ol class="rivals">${A.RIVALS.map((r, i) => {
      const hero = A.rivalHero(r), wins = rec.beaten[r.id] || 0;
      return `<li class="rpg panel rival ${wins ? "beaten" : ""}">${sprite(heroLayers(hero), 64)}
        <div class="grow"><h3 class="pix">${i + 1}. ${esc(r.name)}</h3><small>${about(hero)}</small>${statLine(hero)}
          <button class="btn small" data-rival="${r.id}">Fight</button>${wins ? ` <small class="won">✓ Beaten ${wins} ${wins === 1 ? "time" : "times"}</small>` : ""}</div></li>`;
    }).join("")}</ol>`;
  document.getElementById("find").onclick = search;
  $app.querySelectorAll("[data-rival]").forEach((b) => (b.onclick = () => startFight(A.rivalById(b.dataset.rival))));
}

function search() {
  const { rpg } = ctx.getStats(), rival = A.nextRival(rpg, Math.random);
  $app.innerHTML = `<div class="rpg panel center searching" role="status">${sprite(heroLayers(rpg), 96, "pulse")}<h2 class="pix">Looking for a rival…</h2></div>`;
  window.scrollTo(0, 0);
  later($app.firstElementChild, SEARCH, () => startFight(rival));
}

// ---------------------------------------------------------------- combate
function startFight(rival) {
  const { rpg } = ctx.getStats(), foe = A.rivalHero(rival);
  const result = A.challenge(rpg, rival, newSeed()); // el resultado se apunta ya: salir a mitad no lo cambia
  ctx.save();
  const side = (who, name, hero) => `<div class="fighter ${who ? "foe" : "me"}"><b class="pix">${esc(name)}</b>
    <span class="meter ${who ? "foe" : "hp"}"><i></i><em></em></span><span class="meter mana"><i style="background:${spellOf(hero).color}"></i></span></div>`;
  $app.innerHTML = `<div class="rpg run duel">
    <div class="session-head"><a href="#/arena">✕ Exit</a><span class="pix">Rival ${A.RIVALS.indexOf(rival) + 1} of ${A.RIVALS.length}</span></div>
    <div class="sides">${side(0, "You", rpg)}${side(1, rival.name, foe)}</div>
    <div class="stage"><canvas id="scene" role="img" aria-label="You against ${esc(rival.name)}"></canvas></div>
    <div class="pace" id="pace"><button class="btn small" id="speed"></button><button class="btn small" id="skip">Skip to the end</button></div>
    <div class="panel" id="panel"><p class="say">“${esc(rival.line)}”</p><ul class="blows" id="blows"></ul></div></div>`;
  window.scrollTo(0, 0);
  const box = $app.firstElementChild, scene = createScene(document.getElementById("scene")), blows = document.getElementById("blows");
  scene.set({ hero: heroLayers(rpg), foe: heroLayers(foe), theme: rival.theme });
  const sides = [...box.querySelectorAll(".fighter")].map((el) => ({ hp: el.querySelector(".meter i"), n: el.querySelector("em"), mana: el.querySelector(".mana i") }));
  const bars = (hp, mana) => sides.forEach((s, i) => {
    s.hp.style.width = `${(hp[i] / result.max[i]) * 100}%`; s.n.textContent = `${hp[i]}/${result.max[i]}`; s.mana.style.width = `${mana[i] * 100}%`;
  });
  const say = (html) => { blows.insertAdjacentHTML("afterbegin", `<li>${html}</li>`); while (blows.children.length > 3) blows.lastElementChild.remove(); };
  const pace = document.getElementById("speed"), label = () => { pace.textContent = `Speed ×${speed}`; };
  pace.onclick = () => { speed = speed === 1 ? 2 : 1; label(); };
  label();
  bars(result.max, [0, 0]);
  say(result.first ? `${esc(rival.name)} moves first.` : "You move first.");
  let n = 0;
  const end = () => {
    document.getElementById("pace").remove();
    later(box, 900, () => drawResult(rival, result));
  };
  const step = () => {
    const e = result.events[n++], last = n === result.events.length;
    scene.duel(e, last); bars(e.hp, e.mana); say(describe(e, rival));
    if (last) end(); else later(box, BEAT / speed, step);
  };
  document.getElementById("skip").onclick = () => { n = result.events.length - 1; scene.clear(); clearTimeout(timer); step(); };
  later(box, BEAT, step);
}
function describe(e, rival) {
  const me = !e.who, name = esc(rival.name), who = me ? "You" : name, heal = e.heal ? ` ${me ? "You recover" : `${name} recovers`} ${e.heal} health.` : "";
  if (e.kind === "dodge") return me ? `${name} dodges your attack.` : `You dodge the attack from ${name}.`;
  if (e.kind === "block") return me ? `${name} blocks your first attack.` : `You block the first attack from ${name}.`;
  if (e.kind === "spell") return `🔮 ${who} ${me ? "cast" : "casts"} ${e.name} for <b>${e.dmg}</b>.${heal}`;
  return `${who} ${me ? "hit" : "hits"} ${me ? name : "you"} for <b>${e.dmg}</b>${e.crit ? ", a critical hit!" : "."}${heal}`;
}

function drawResult(rival, { winner, events, firstWin }) {
  const { rpg } = ctx.getStats(), won = winner === 0, next = A.RIVALS[A.RIVALS.indexOf(rival) + 1];
  const row = (label, count) => `<tr><th scope="row">${label}</th><td>${count(0)}</td><td>${count(1)}</td></tr>`;
  const sum = (who, kind) => events.filter((e) => e.who === who && e.kind === kind).reduce((s, e) => s + e.dmg, 0);
  const champion = firstWin && A.RIVALS.every((r) => A.recordOf(rpg).beaten[r.id]);
  document.getElementById("panel").innerHTML = `<h2 class="pix ${won ? "gold" : ""}" role="status">${champion ? "Champion of the Arena!" : won ? "Victory!" : "Defeat"}</h2>
    <p>${won ? (firstWin ? `You beat ${esc(rival.name)} for the first time.` : `You beat ${esc(rival.name)} again.`) : `${esc(rival.name)} was stronger this time. Level up and find better gear in the dungeons, then come back.`}</p>
    <table class="tally"><thead><tr><td></td><th scope="col">You</th><th scope="col">${esc(rival.name)}</th></tr></thead><tbody>
      ${row("Hit damage", (w) => sum(w, "hit"))}${row("Spell damage", (w) => sum(w, "spell"))}
      ${row("Critical hits", (w) => events.filter((e) => e.who === w && e.crit).length)}${row("Dodges", (w) => events.filter((e) => e.who !== w && e.kind === "dodge").length)}</tbody></table>
    ${won && next ? `<button class="btn primary" id="next">⚔️ Fight ${esc(next.name)}</button>` : ""}
    <button class="btn ${won && next ? "" : "primary"}" id="again">Fight again</button> <button class="btn" id="lobby">Back to the Arena</button>`;
  document.getElementById("again").onclick = () => startFight(rival);
  document.getElementById("lobby").onclick = () => { renderLobby(); window.scrollTo(0, 0); };
  if (won && next) document.getElementById("next").onclick = () => startFight(next);
}
