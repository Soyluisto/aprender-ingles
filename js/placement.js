// Test de nivel (#/nivel): fija el nivel de inglés de A1 a C2. Reglas en levels.js.
import { EXERCISES } from "./content.js";
import { LEVEL_INFO, LEVELS, createTest, englishLevel, finishTest, hasLevel, nextLevel, setLevel, testAnswer, testQuestion, weaknessTable } from "./levels.js";
import { levelOf } from "./rpg.js";
import { closeWord } from "./lookup.js";
import { sprite } from "./scene.js";

let ctx, $app, esc;
const rnd = Math.random;
const mix = (a) => a.map((x) => [rnd(), x]).sort((x, y) => x[0] - y[0]).map((x) => x[1]);
const levelPick = (id, current) => `<select id="${id}" aria-label="English level">${LEVELS.map((l) => `<option value="${l}" ${l === current ? "selected" : ""}>${l} · ${LEVEL_INFO[l].name}</option>`).join("")}</select>`;

/** ctx = { app, esc, getStats, save, today, toast, fmtPrompt }. Con #/nivel?up=1 solo se prueba el nivel siguiente. */
export function renderPlacement(context) {
  ctx = context; $app = ctx.app; esc = ctx.esc;
  const stats = ctx.getStats(), current = englishLevel(stats), up = location.hash.includes("up=1") && hasLevel(stats) && nextLevel(current);
  $app.innerHTML = `<div class="rpg panel placement">
    ${sprite("ui_progress", 96)}
    <h2 class="pix">${up ? `Can you handle ${up}?` : "The Awakening"}</h2>
    <p>${up ? `Pass this block and your exercises move up from ${current} to ${up}. If you don't, nothing changes and you can try again whenever you like.`
      : "Before the gates open, the System measures your English, from A1 to C2. The questions get harder or easier depending on your answers."}</p>
    <p>${up ? "" : "It takes about five minutes. "}If you don't know an answer, say so: guessing would only give you exercises that are too hard.</p>
    ${up ? "" : `<p class="muted">Your English level decides which exercises you get. It has nothing to do with your hunter's level: everybody starts at level 1.</p>`}
    <button class="btn primary" id="start">Begin the test</button>
    ${up ? "" : `<details><summary>I already know my level</summary><div class="row">${levelPick("own", hasLevel(stats) ? current : "B1")}<button class="btn" id="own-go">Use this level</button></div></details>`}</div>`;
  document.getElementById("start").onclick = () => run(createTest(EXERCISES, rnd, up ? { start: up, passed: current } : { start: hasLevel(stats) ? current : undefined }), current);
  document.getElementById("own-go")?.addEventListener("click", () => {
    setLevel(stats, document.getElementById("own").value, ctx.today(), "hand"); ctx.save();
    ctx.toast(`English level set to ${englishLevel(stats)}`); location.hash = "#/aventura";
  });
}

function run(test, before) {
  closeWord();
  const ex = testQuestion(test), n = test.log.length + 1;
  $app.innerHTML = `<div class="session placement-run">
    <div class="session-head"><a href="#/aventura" class="muted">✕ Exit</a><span>Level test</span><span>Question ${n}</span></div>
    <div class="card q"><div class="prompt">${ctx.fmtPrompt(ex.q)}</div>
      <div class="options">${mix(ex.options).map((o) => `<button class="opt">${esc(o)}</button>`).join("")}<button class="opt unsure">I don't know</button></div></div></div>`;
  $app.querySelectorAll(".opt").forEach((b) => (b.onclick = () => {
    testAnswer(test, !b.classList.contains("unsure") && ex.answer.includes(b.textContent));
    if (test.result) finish(test, before); else run(test, before);
  }));
  window.scrollTo(0, 0);
}

function finish(test, before) {
  const stats = ctx.getStats(), first = !hasLevel(stats);
  finishTest(stats, test, ctx.today()); ctx.save();
  const level = test.result, tested = {}, ok = test.log.filter((l) => l.ok).length;
  for (const l of test.log) (tested[l.ex.topic] ||= { ok: 0, total: 0, r: "" }).r += l.ok ? 1 : 0;
  const rows = weaknessTable(tested), good = rows.filter((x) => x.rate === 1).map((x) => x.name), bad = rows.filter((x) => x.rate < 1).map((x) => x.name);
  const wrong = test.log.filter((l) => !l.ok).map((l) => l.ex);
  $app.innerHTML = `<div class="rpg panel placement">
    <p>${first ? "The System has measured you." : level === before ? "Your level stays the same." : `Your English level changes from ${before} to ${level}.`}</p>
    <div class="cefr pix">${level}</div><h2 class="pix">${LEVEL_INFO[level].name}</h2>
    <p>${LEVEL_INFO[level].can}</p><p class="muted">${ok} right out of ${test.log.length}. It is an estimate for choosing your exercises, not an official certificate.</p>
    ${good.length ? `<p><b>You did well in:</b> ${esc(good.join(", "))}.</p>` : ""}${bad.length ? `<p><b>To train:</b> ${esc(bad.join(", "))}.</p>` : ""}
    <p>${first ? `Your hunter is level ${levelOf(stats.rpg.xp)}. ` : ""}From now on most exercises are ${level}, with a few easier and a few harder.</p>
    <a class="btn primary" href="#/aventura">⚔️ To the gates</a> <a class="btn" href="#/progreso">See my weak spots</a>
    ${wrong.length ? `<details><summary>See the ${wrong.length} I missed</summary><ul class="review">${wrong.map((e) => `<li><span class="tag">${e.level} · ${esc(e.topic)}</span> ${ctx.fmtPrompt(e.q)}<br><b>${esc(e.answer[0])}</b></li>`).join("")}</ul></details>` : ""}</div>`;
  window.scrollTo(0, 0);
}
export { levelPick };
