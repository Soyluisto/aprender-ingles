import * as store from "./store.js";
import { CATEGORIES, EXERCISES, BUILTIN_DECKS, READING_SOURCES, WRITING_PROMPTS } from "./content.js";
import { LESSONS, lessonById, recommendLessons } from "./lessons.js";
import { ensureRpg, levelOf, protectStreak, QUEST_XP, rankOf, xpFor } from "./rpg.js";
import { heroBanner, renderAdventure } from "./adventure.js";
import { sprite } from "./scene.js";

// ---------------------------------------------------------------- utilidades
const $app = document.getElementById("app");
const esc = (s = "") => String(s).replace(/[&<>"']/g, (c) => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" }[c]));
const shuffle = (a) => { a = [...a]; for (let i = a.length - 1; i > 0; i--) { const j = Math.floor(Math.random() * (i + 1)); [a[i], a[j]] = [a[j], a[i]]; } return a; };
const today = () => new Date().toLocaleDateString("sv-SE"); // YYYY-MM-DD local
const dayIndex = () => Math.floor(Date.now() / 86400000);

// Aviso grande del Sistema: subidas de nivel, rango y misiones. Si hay varios, salen en fila.
let notices = Promise.resolve();
function systemNotice(title, text) {
  notices = notices.then(() => new Promise((done) => {
    const n = document.createElement("div");
    n.className = "notice window"; n.setAttribute("role", "status");
    n.innerHTML = `<b class="pix">${esc(title)}</b><span>${esc(text)}</span>`;
    document.body.appendChild(n);
    setTimeout(() => { n.remove(); done(); }, 2600);
  }));
}

function toast(msg) {
  const t = document.createElement("div");
  t.className = "toast"; t.textContent = msg;
  document.body.appendChild(t);
  setTimeout(() => t.remove(), 2600);
}

export function normalize(s) {
  return String(s).toLowerCase()
    .replace(/[’‘`´]/g, "'")
    .replace(/\bcan't\b/g, "cannot").replace(/\bcan not\b/g, "cannot")
    .replace(/\bwon't\b/g, "will not").replace(/\bshan't\b/g, "shall not")
    .replace(/n't\b/g, " not").replace(/'ll\b/g, " will").replace(/'m\b/g, " am")
    .replace(/'re\b/g, " are").replace(/'ve\b/g, " have")
    .replace(/[.,!?;:"()]/g, " ")
    .replace(/\s+/g, " ").trim();
}
function lev(a, b) {
  const m = a.length, n = b.length; const d = Array.from({ length: m + 1 }, (_, i) => [i]);
  for (let j = 1; j <= n; j++) d[0][j] = j;
  for (let i = 1; i <= m; i++) for (let j = 1; j <= n; j++)
    d[i][j] = Math.min(d[i - 1][j] + 1, d[i][j - 1] + 1, d[i - 1][j - 1] + (a[i - 1] === b[j - 1] ? 0 : 1));
  return d[m][n];
}
// Devuelve "ok" | "almost" | "no"
export function check(input, answers, { fuzzy = false, optionalTo = false } = {}) {
  let x = normalize(input);
  const variants = (a) => { const n = normalize(a); return optionalTo && n.startsWith("to ") ? [n, n.slice(3)] : [n]; };
  if (optionalTo && x.startsWith("to ")) x = x.slice(3);
  const all = answers.flatMap(variants);
  if (all.includes(x)) return "ok";
  if (fuzzy && x.length > 4 && all.some((a) => lev(a, x) <= 1)) return "almost";
  return "no";
}

// ---------------------------------------------------------------- estado
let cards = [];
let stats = store.defaultStats();
let mode = "local";

function recordAnswer(cat, ok, exerciseId, extraXp = 0) {
  const a = (stats.answered[cat] ||= { ok: 0, total: 0 });
  a.total++; if (ok) a.ok++;
  const d = today();
  if (!stats.days.includes(d)) stats.days.push(d);
  if (stats.today.date !== d) stats.today = { date: d, count: 0 };
  stats.today.count++;
  const ex = exerciseId && EXERCISES.find((e) => e.id === exerciseId);
  if (ex) { // acierto por tema, para recomendar lecciones
    const t = ((stats.topics ||= {})[ex.topic] ||= { ok: 0, total: 0 });
    t.total++; if (ok) t.ok++;
  }
  if (exerciseId) {
    const has = stats.mistakes.includes(exerciseId);
    if (!ok && !has) stats.mistakes.push(exerciseId);
    if (ok && has) stats.mistakes = stats.mistakes.filter((m) => m !== exerciseId);
  }
  // Toda la práctica, esté o no en una mazmorra, hace subir de nivel al héroe.
  const before = levelOf(stats.rpg.xp);
  stats.rpg.xp += xpFor(ex, ok) + extraXp;
  if (stats.today.count >= (stats.goal || 20) && stats.rpg.quest !== d) {
    stats.rpg.quest = d; stats.rpg.xp += QUEST_XP;
    systemNotice("Misión diaria completada", `Recompensa: +${QUEST_XP} XP`);
  }
  const level = levelOf(stats.rpg.xp);
  if (level > before) {
    const up = rankOf(level) !== rankOf(before);
    systemNotice("¡Has subido de nivel!", up ? `Nivel ${level}. Asciendes a rango ${rankOf(level)}.` : `Ahora eres nivel ${level}.`);
  }
  store.saveStats(stats);
}
const dayKey = (ago) => { const d = new Date(); d.setDate(d.getDate() - ago); return d.toLocaleDateString("sv-SE"); };
function streak() {
  // Los días salvados con un amuleto no suman, pero tampoco cortan la racha.
  const set = new Set(stats.days), frozen = new Set(stats.rpg.frozen); let n = 0;
  for (let i = set.has(today()) ? 0 : 1; set.has(dayKey(i)) || frozen.has(dayKey(i)); i++) if (set.has(dayKey(i))) n++;
  return n;
}
const todayCount = () => (stats.today.date === today() ? stats.today.count : 0);
const dueCards = () => cards.filter((c) => new Date(c.due) <= new Date());
const decks = () => [...new Set(cards.map((c) => c.deck))].sort();

// Repetición espaciada (SM-2 simplificado). r: 0 otra vez, 1 difícil, 2 bien, 3 fácil
function schedule(c, r) {
  const now = Date.now();
  if (r === 0) {
    c.reps = 0; c.interval_days = 0; c.ease = Math.max(1.3, c.ease - 0.2);
    c.due = new Date(now + 10 * 60000).toISOString();
  } else {
    if (r === 1) c.ease = Math.max(1.3, c.ease - 0.15);
    if (r === 3) c.ease = c.ease + 0.15;
    const iv = c.reps === 0 ? [0, 1, 1, 3][r] : c.reps === 1 ? [0, 3, 4, 7][r]
      : Math.round(c.interval_days * (r === 1 ? 1.2 : r === 2 ? c.ease : c.ease * 1.3));
    c.reps++; c.interval_days = iv;
    c.due = new Date(now + iv * 86400000).toISOString();
  }
  return c;
}

// ---------------------------------------------------------------- arranque
async function boot() {
  $app.innerHTML = `<p class="muted center">Cargando…</p>`;
  try {
    const r = await store.init();
    mode = r.mode;
    if (mode === "cloud" && !r.user) return renderLogin();
    await loadData();
    route();
  } catch (e) {
    console.error(e);
    $app.innerHTML = `<div class="card"><h2>Error al iniciar</h2><p>${esc(e.message)}</p></div>`;
  }
}
async function loadData() {
  [cards, stats] = await Promise.all([store.listCards(), store.getStats()]);
  ensureRpg(stats);
  if (protectStreak(stats, dayKey)) { store.saveStats(stats); toast("🧿 Tu amuleto ha salvado la racha de ayer"); }
  document.getElementById("nav").hidden = false;
  document.getElementById("mode-badge").textContent = mode === "cloud" ? "☁️ Sincronizado" : "💾 Modo local";
}

function renderLogin() {
  document.getElementById("nav").hidden = true;
  $app.innerHTML = `
    <div class="card narrow center login">
      ${sprite("ui_home", 96, "pulse")}
      <h2>Solo English Leveling</h2>
      <p class="muted">El portal solo se abre para cuentas autorizadas.</p>
      <form id="login">
        <label>Email <input name="email" type="email" required autocomplete="username"></label>
        <label>Contraseña <input name="password" type="password" required autocomplete="current-password"></label>
        <button class="btn primary" type="submit">Cruzar el portal</button>
        <p id="login-err" class="error"></p>
      </form>
    </div>`;
  document.getElementById("login").onsubmit = async (e) => {
    e.preventDefault();
    const f = new FormData(e.target);
    try {
      await store.signIn(f.get("email"), f.get("password"));
      await loadData(); location.hash = "#/hoy"; route();
    } catch (err) {
      document.getElementById("login-err").textContent = "No se pudo entrar: " + err.message;
    }
  };
}

const routes = {
  hoy: renderHome, tarjetas: renderCards, practicar: renderPractice, hablar: renderTalk,
  leer: renderReading, progreso: renderProgress, ajustes: renderSettings,
  lecciones: renderLessons, aventura: () => renderAdventure(adventureCtx),
};
function route() {
  if (window.speechSynthesis) speechSynthesis.cancel();
  stopLive();
  const name = (location.hash.replace("#/", "") || "hoy").split("?")[0];
  document.querySelectorAll("#nav a").forEach((a) => a.classList.toggle("active", a.getAttribute("href") === "#/" + name));
  (routes[name] || renderHome)();
  window.scrollTo(0, 0);
}
window.addEventListener("hashchange", () => { if (mode === "local" || store.currentUser()) route(); });
// Si se pulsa un enlace al mismo hash en el que ya estamos, volver a pintar la vista.
document.addEventListener("click", (e) => {
  const a = e.target.closest('a[href^="#/"]');
  if (a && a.getAttribute("href") === location.hash) { e.preventDefault(); route(); }
});

// Lo que el modo aventura necesita de la app.
const adventureCtx = {
  app: $app, esc, check, fmtPrompt, recordAnswer,
  get typeLabel() { return TYPE_LABEL; },
  getStats: () => stats, save: () => store.saveStats(stats),
  lessonFor: (e) => LESSONS.find((l) => l.topics[0] === e.topic),
};

// ---------------------------------------------------------------- HOY
function renderHome() {
  const due = dueCards().length;
  const src = READING_SOURCES[dayIndex() % READING_SOURCES.length];
  const prompt = WRITING_PROMPTS[dayIndex() % WRITING_PROMPTS.length];
  const goal = stats.goal || 20, done = todayCount();
  $app.innerHTML = `
    ${heroBanner(stats.rpg)}
    <section class="card quest">
      <h3>Misión diaria${done >= goal ? ` <span class="done">Completada</span>` : ""}</h3>
      <div class="quest-row"><span>Responde ${goal} preguntas</span><b>${Math.min(done, goal)}/${goal}</b></div>
      <div class="bar"><i style="width:${Math.min(100, (done / goal) * 100)}%"></i></div>
      <p class="muted">Recompensa: +${QUEST_XP} XP. Llevas ${streak()} ${streak() === 1 ? "día seguido" : "días seguidos"} practicando.</p>
    </section>
    <h2>Elige un portal</h2>
    <div class="tiles">
      <a class="tile" href="#/practicar?cat=vocab&mode=flip&deck=__due">${sprite("ui_cards", 64)}<b>Repasar tarjetas</b><span>${due} pendientes</span></a>
      <a class="tile" href="#/practicar?cat=grammar">${sprite("ui_grammar", 64)}<b>Gramática</b><span>Condicionales, inversión, modales…</span></a>
      <a class="tile" href="#/lecciones">${sprite("ui_lessons", 64)}<b>Lecciones de gramática</b><span>${lessonsHint()}</span></a>
      <a class="tile" href="#/practicar?cat=uoe">${sprite("ui_uoe", 64)}<b>Use of English</b><span>Transformaciones, word formation…</span></a>
      <a class="tile" href="#/practicar?cat=vocab">${sprite("ui_vocab", 64)}<b>Vocabulario</b><span>Escribir, opción múltiple, parejas</span></a>
      ${stats.mistakes.length ? `<a class="tile warn" href="#/practicar?cat=mistakes">${sprite("ui_mistakes", 64)}<b>Repasar mis fallos</b><span>${stats.mistakes.length} ejercicios</span></a>` : ""}
      <a class="tile" href="#/hablar">${sprite("ui_talk", 64)}<b>Hablar con el tutor</b><span>Entrevista, reunión, small talk…</span></a>
      <a class="tile" href="#/leer">${sprite("ui_read", 64)}<b>Leer</b><span>Artículo del día</span></a>
    </div>
    <div class="card">
      <h3>Lectura sugerida: ${esc(src.name)}</h3>
      <p>${esc(src.tip)}</p>
      <a class="btn" href="${esc(src.url)}" target="_blank" rel="noopener">Abrir</a>
      <a class="btn ghost" href="#/leer">Más lecturas</a>
    </div>
    <div class="card">
      <h3>Reto de escritura</h3>
      <p>${esc(prompt)}</p>
      <p class="muted">Escríbelo y llévalo a tu próxima clase para corregirlo con tu profesor.</p>
    </div>`;
}

// ---------------------------------------------------------------- TARJETAS
function renderCards() {
  const ds = decks();
  const byDeck = Object.fromEntries(ds.map((d) => [d, cards.filter((c) => c.deck === d)]));
  $app.innerHTML = `
    <h2>Mis tarjetas <span class="muted">(${cards.length})</span></h2>
    <div class="card">
      <h3>Nueva tarjeta</h3>
      <form id="add" class="form-grid">
        <label>Inglés <input name="front" required placeholder="to tackle"></label>
        <label>Significado <input name="back" required placeholder="abordar, afrontar"></label>
        <label class="wide">Ejemplo (opcional) <input name="example" placeholder="We need to tackle this issue now."></label>
        <label>Mazo <input name="deck" list="decklist" value="${esc(ds[0] || "General")}"></label>
        <datalist id="decklist">${ds.map((d) => `<option value="${esc(d)}">`).join("")}</datalist>
        <button class="btn primary" type="submit">Añadir</button>
      </form>
      <details>
        <summary>Añadir muchas a la vez</summary>
        <p class="muted">Una por línea: <code>inglés ; significado ; ejemplo</code> (el ejemplo es opcional). También vale pegar desde Excel con tabuladores.</p>
        <textarea id="bulk" rows="6" placeholder="to mull over ; reflexionar ; I need to mull it over."></textarea>
        <label>Mazo <input id="bulk-deck" list="decklist" value="${esc(ds[0] || "General")}"></label>
        <button class="btn" id="bulk-btn">Añadir todas</button>
      </details>
    </div>

    ${ds.length ? "" : `<p class="muted">Aún no tienes tarjetas. Crea alguna o añade uno de los mazos incluidos.</p>`}
    ${ds.map((d) => `
      <details class="card deck">
        <summary><b>${esc(d)}</b> <span class="muted">${byDeck[d].length} tarjetas · ${byDeck[d].filter((c) => new Date(c.due) <= new Date()).length} para repasar</span>
          <a class="btn small" href="#/practicar?cat=vocab&deck=${encodeURIComponent(d)}">Practicar</a></summary>
        <table class="cards">
          ${byDeck[d].map((c) => `<tr data-id="${c.id}">
            <td><b>${esc(c.front)}</b></td><td>${esc(c.back)}</td><td class="muted">${esc(c.example)}</td>
            <td class="actions"><button class="icon" data-edit="${c.id}" title="Editar">✏️</button><button class="icon" data-del="${c.id}" title="Borrar">🗑️</button></td></tr>`).join("")}
        </table>
      </details>`).join("")}

    <h3>Mazos incluidos</h3>
    <p class="muted">Añádelos a tus tarjetas para que entren en la repetición espaciada, o practícalos directamente.</p>
    <div class="tiles">
      ${Object.entries(BUILTIN_DECKS).map(([name, list]) => `
        <div class="tile static"><b>${esc(name)}</b><span>${list.length} palabras</span>
          <div class="row"><button class="btn small" data-import="${esc(name)}">Añadir a mis tarjetas</button>
          <a class="btn small ghost" href="#/practicar?cat=vocab&deck=${encodeURIComponent("📚 " + name)}">Practicar</a></div></div>`).join("")}
    </div>`;

  document.getElementById("add").onsubmit = async (e) => {
    e.preventDefault();
    const f = Object.fromEntries(new FormData(e.target));
    const c = store.newCard(f);
    await persist([c]);
    toast("Tarjeta añadida");
    renderCards();
    document.querySelector("#add [name=front]").focus();
  };
  document.getElementById("bulk-btn").onclick = async () => {
    const deck = document.getElementById("bulk-deck").value || "General";
    const list = document.getElementById("bulk").value.split("\n").map((l) => l.split(/\t|;/).map((s) => s.trim()))
      .filter((p) => p[0] && p[1]).map(([front, back, example]) => store.newCard({ deck, front, back, example }));
    if (!list.length) return toast("No he encontrado líneas válidas");
    await persist(list); toast(`${list.length} tarjetas añadidas`); renderCards();
  };
  $app.querySelectorAll("[data-import]").forEach((b) => (b.onclick = async () => {
    const name = b.dataset.import;
    const existing = new Set(cards.filter((c) => c.deck === name).map((c) => c.front));
    const list = BUILTIN_DECKS[name].filter(([f]) => !existing.has(f)).map(([front, back, example]) => store.newCard({ deck: name, front, back, example }));
    if (!list.length) return toast("Ya tienes este mazo");
    await persist(list); toast(`Mazo añadido (${list.length})`); renderCards();
  }));
  $app.querySelectorAll("[data-del]").forEach((b) => (b.onclick = async (e) => {
    e.preventDefault();
    const id = b.dataset.del;
    await store.deleteCards([id]); cards = cards.filter((c) => c.id !== id);
    b.closest("tr").remove(); toast("Tarjeta borrada");
  }));
  $app.querySelectorAll("[data-edit]").forEach((b) => (b.onclick = (e) => {
    e.preventDefault();
    const c = cards.find((x) => x.id === b.dataset.edit);
    const tr = b.closest("tr");
    tr.innerHTML = `<td><input value="${esc(c.front)}" data-f="front"></td><td><input value="${esc(c.back)}" data-f="back"></td>
      <td><input value="${esc(c.example)}" data-f="example"><input value="${esc(c.deck)}" data-f="deck" title="Mazo"></td>
      <td class="actions"><button class="icon" data-save>💾</button></td>`;
    tr.querySelector("[data-save]").onclick = async () => {
      tr.querySelectorAll("[data-f]").forEach((i) => (c[i.dataset.f] = i.value.trim()));
      await persist([c]); toast("Guardado"); renderCards();
    };
  }));
}

async function persist(list) {
  try {
    await store.saveCards(list);
    for (const c of list) { const i = cards.findIndex((x) => x.id === c.id); if (i >= 0) cards[i] = c; else cards.push(c); }
  } catch (e) { toast("Error al guardar: " + e.message); throw e; }
}

// ---------------------------------------------------------------- PRACTICAR
function params() { return Object.fromEntries(new URLSearchParams(location.hash.split("?")[1] || "")); }

function renderPractice() {
  const p = params();
  if (p.lesson && lessonById(p.lesson)) {
    const l = lessonById(p.lesson);
    return startExercises(shuffle(EXERCISES.filter((e) => l.topics.includes(e.topic))).slice(0, 10), { cat: "lesson", hard: false, title: l.title });
  }
  if (p.cat === "mistakes") return startExercises(EXERCISES.filter((e) => stats.mistakes.includes(e.id)), { cat: "mistakes", hard: false, title: "Repasar fallos" });
  if (p.cat === "vocab" && p.deck && p.mode) return startVocab(p.deck, p.mode, p.dir || "en-es", p.sent ? p.sent === "1" : sentencesPref());
  const cat = p.cat || "vocab";
  const tabs = Object.entries(CATEGORIES).map(([k, v]) => `<a class="tab ${k === cat ? "active" : ""}" href="#/practicar?cat=${k}">${v}</a>`).join("");

  if (cat === "vocab") {
    const options = [
      `<option value="__due">⏰ Tarjetas pendientes de repaso (${dueCards().length})</option>`,
      `<option value="__all">Todas mis tarjetas (${cards.length})</option>`,
      ...decks().map((d) => `<option ${p.deck === d ? "selected" : ""}>${esc(d)}</option>`),
      ...Object.keys(BUILTIN_DECKS).map((d) => `<option ${p.deck === "📚 " + d ? "selected" : ""}>📚 ${esc(d)}</option>`),
    ].join("");
    $app.innerHTML = `<div class="tabs">${tabs}</div>
      <div class="card">
        <label>Mazo <select id="deck">${options}</select></label>
        <h3>Elige el juego</h3>
        <div class="tiles">
          <button class="tile" data-mode="flip">${sprite("ui_cards", 64)}<b>Flashcards</b><span>Voltea, puntúa y escribe una frase. Repetición espaciada.</span></button>
          <button class="tile" data-mode="type">${sprite("ui_type", 64)}<b>Escribe la palabra</b><span>Ves el significado y el ejemplo; escribes en inglés. (Difícil)</span></button>
          <button class="tile" data-mode="mc">${sprite("ui_vocab", 64)}<b>Opción múltiple</b><span>Elige el significado correcto. (Intermedio)</span></button>
          <button class="tile" data-mode="match">${sprite("ui_match", 64)}<b>Parejas</b><span>Empareja inglés y español contra reloj.</span></button>
        </div>
        <label class="inline"><input type="checkbox" id="rev"> Al revés (español → inglés) en flashcards y opción múltiple</label>
        <label class="inline"><input type="checkbox" id="sent" ${sentencesPref() ? "checked" : ""}> ✍️ Flashcards: escribir o dictar una frase con cada palabra (la IA las corrige al final)</label>
      </div>`;
    $app.querySelectorAll("[data-mode]").forEach((b) => (b.onclick = () => {
      const deck = document.getElementById("deck").value;
      const dir = document.getElementById("rev").checked ? "es-en" : "en-es";
      const sent = document.getElementById("sent").checked ? "1" : "0";
      localStorage.setItem(SENT_PREF, sent);
      location.hash = `#/practicar?cat=vocab&deck=${encodeURIComponent(deck)}&mode=${b.dataset.mode}&dir=${dir}&sent=${sent}`;
    }));
    return;
  }

  const pool = EXERCISES.filter((e) => e.cat === cat);
  const topics = [...new Set(pool.map((e) => e.topic))];
  $app.innerHTML = `<div class="tabs">${tabs}</div>
    <div class="card">
      <div class="form-grid">
        <label>Nivel <select id="level"><option value="">Todos</option><option value="B2">Intermedio (B2)</option><option value="C1">Difícil (C1)</option></select></label>
        <label>Tema <select id="topic"><option value="">Todos los temas</option>${topics.map((t) => `<option>${esc(t)}</option>`).join("")}</select></label>
        <label>Preguntas <select id="n"><option>10</option><option>5</option><option>20</option></select></label>
      </div>
      <label class="inline"><input type="checkbox" id="hard"> Modo difícil: sin opciones, todo escribiendo</label>
      <button class="btn primary" id="go">Empezar</button>
      <p class="muted">${pool.length} ejercicios disponibles en esta categoría.</p>
    </div>
    ${cat === "grammar" ? `<div class="card"><h3>¿No tienes claro un tema?</h3><p>Lee la explicación antes de practicar.</p><a class="btn" href="#/lecciones">Ver lecciones de gramática</a></div>` : ""}`;
  document.getElementById("go").onclick = () => {
    const lv = document.getElementById("level").value, tp = document.getElementById("topic").value;
    const n = +document.getElementById("n").value;
    const list = shuffle(pool.filter((e) => (!lv || e.level === lv) && (!tp || e.topic === tp))).slice(0, n);
    startExercises(list, { cat, hard: document.getElementById("hard").checked, title: CATEGORIES[cat] });
  };
}

// --- sesión genérica de preguntas
function runSession(title, items, onDone) {
  let i = 0, ok = 0; const wrong = [];
  const next = () => {
    if (i >= items.length) return summary();
    const it = items[i];
    $app.innerHTML = `<div class="session">
      <div class="session-head"><a href="#/practicar" class="muted">✕ Salir</a><span>${esc(title)}</span><span>${i + 1}/${items.length}</span></div>
      <div class="bar"><i style="width:${(i / items.length) * 100}%"></i></div>
      <div class="card q">${it.tag ? `<span class="tag">${esc(it.tag)}</span>` : ""}<div class="prompt">${it.prompt}</div><div id="ans"></div><div id="fb"></div></div></div>`;
    const ans = document.getElementById("ans"), fb = document.getElementById("fb");
    const finish = (result, extra = "") => {
      const good = result !== "no";
      if (good) ok++; else wrong.push(it);
      it.onResult?.(good);
      fb.innerHTML = `<div class="feedback ${good ? "good" : "bad"}">
        ${result === "ok" ? "✅ ¡Correcto!" : result === "almost" ? "🟡 Casi: revisa la ortografía." : "❌ No es correcto."} <span class="xp-gain">+${xpFor(it.ex, good)} XP</span>
        <div>Respuesta: <b>${esc(it.answers[0])}</b></div>${extra}${it.explain ? `<p class="explain">${esc(it.explain)}</p>` : ""}
        ${!good && it.lesson ? `<p><a href="#/lecciones?id=${it.lesson.id}" target="_blank" rel="noopener">📖 Lección: ${esc(it.lesson.title)}</a></p>` : ""}
        <button class="btn primary" id="next">Siguiente ↵</button></div>`;
      const nb = document.getElementById("next"); nb.focus();
      nb.onclick = () => { i++; next(); };
    };
    if (it.options) {
      ans.innerHTML = `<div class="options">${it.options.map((o) => `<button class="opt">${esc(o)}</button>`).join("")}</div>`;
      ans.querySelectorAll(".opt").forEach((b) => (b.onclick = () => {
        ans.querySelectorAll(".opt").forEach((x) => { x.disabled = true; if (it.answers.includes(x.textContent)) x.classList.add("right"); });
        const good = it.answers.includes(b.textContent);
        if (!good) b.classList.add("wrong");
        finish(good ? "ok" : "no");
      }));
    } else {
      ans.innerHTML = `<form class="type"><input autocomplete="off" autocapitalize="off" spellcheck="false" placeholder="Escribe tu respuesta"><button class="btn primary">Comprobar</button></form>`;
      const f = ans.querySelector("form"), inp = f.querySelector("input"); inp.focus();
      f.onsubmit = (e) => {
        e.preventDefault(); if (!inp.value.trim()) return;
        inp.disabled = true; f.querySelector("button").disabled = true;
        const r = check(inp.value, it.answers, it.checkOpts);
        inp.classList.add(r === "no" ? "wrong" : "right");
        finish(r, r === "no" ? `<div class="muted">Tu respuesta: ${esc(inp.value)}</div>` : "");
      };
    }
  };
  const summary = () => {
    onDone?.();
    const pct = items.length ? Math.round((ok / items.length) * 100) : 0;
    $app.innerHTML = `<div class="card center">
      <h2>${pct >= 80 ? "🎉" : pct >= 50 ? "👍" : "💪"} ${ok}/${items.length} correctas</h2>
      <p class="muted">${pct}% de acierto</p>
      ${wrong.length ? `<h3>Para repasar</h3><ul class="review">${wrong.map((w) => `<li>${w.prompt}<br><b>${esc(w.answers[0])}</b></li>`).join("")}</ul>` : ""}
      <a class="btn primary" href="#/practicar">Otra ronda</a> <a class="btn ghost" href="#/hoy">Inicio</a></div>`;
    if (location.hash.includes("mode=") || location.hash.includes("cat=mistakes") || location.hash.includes("lesson=")) history.replaceState(null, "", "#/practicar");
  };
  if (!items.length) {
    $app.innerHTML = `<div class="card center"><p>No hay nada que practicar aquí ahora mismo.</p><a class="btn" href="#/practicar">Volver</a></div>`;
    return;
  }
  next();
}

function fmtPrompt(q) { return esc(q).replace(/___/g, '<span class="gap">_____</span>').replace(/\n/g, "<br>"); }
const TYPE_LABEL = { mc: "Elige la opción", gap: "Completa el hueco", transform: "Transforma usando la palabra clave (2-5 palabras)", wordform: "Forma la palabra correcta", error: "Corrige el error y escribe la frase entera" };

function startExercises(list, { cat, hard, title }) {
  const items = list.map((e) => ({
    tag: `${e.topic} · ${e.level} · ${TYPE_LABEL[e.type]}${hard && e.type === "mc" ? " (escríbela)" : ""}`,
    prompt: fmtPrompt(e.q),
    options: e.type === "mc" && !hard ? shuffle(e.options) : null,
    answers: e.answer,
    explain: e.explain,
    lesson: LESSONS.find((l) => l.topics[0] === e.topic),
    ex: e,
    onResult: (ok) => recordAnswer(e.cat, ok, e.id),
  }));
  runSession(title, items);
}

// --- vocabulario
function deckCards(deck) {
  if (deck === "__due") return dueCards();
  if (deck === "__all") return cards;
  if (deck.startsWith("📚 ")) {
    const name = deck.slice(3);
    return (BUILTIN_DECKS[name] || []).map(([front, back, example], k) => ({ id: "b" + k, deck: name, front, back, example, builtin: true }));
  }
  return cards.filter((c) => c.deck === deck);
}
function blank(example, front) {
  if (!example) return "";
  const word = front.replace(/^to\s+/i, "").split(/\s+/)[0];
  const stem = word.length > 4 ? word.slice(0, -1) : word;
  const re = new RegExp(`\\b${stem.replace(/[.*+?^${}()|[\]\\]/g, "\\$&")}\\w*`, "gi");
  return esc(example).replace(re, '<span class="gap">_____</span>');
}

function startVocab(deck, mode, dir, sentences = sentencesPref()) {
  let list = deckCards(deck);
  const label = deck === "__due" ? "Repaso" : deck === "__all" ? "Todas" : deck;
  if (!list.length) {
    $app.innerHTML = `<div class="card center"><p>${deck === "__due" ? "¡No tienes tarjetas pendientes! Vuelve mañana o practica otro mazo." : "Este mazo está vacío."}</p><a class="btn" href="#/practicar?cat=vocab">Volver</a></div>`;
    return;
  }
  list = shuffle(list).slice(0, mode === "match" ? 6 : 20);
  const pool = [...cards, ...Object.values(BUILTIN_DECKS).flat().map(([front, back]) => ({ front, back }))];
  const rev = dir === "es-en";
  const upd = (c, r) => { if (!c.builtin) { schedule(c, r); store.saveCards([c]).catch((e) => toast(e.message)); } };

  if (mode === "flip") return flipSession(label, list, rev, upd, sentences);
  if (mode === "match") return matchGame(label, list);

  const items = list.map((c) => {
    if (mode === "type") {
      return {
        tag: "Escribe la palabra en inglés",
        prompt: `<b>${esc(c.back)}</b>${c.example ? `<p class="example">${blank(c.example, c.front)}</p>` : ""}`,
        answers: [c.front], checkOpts: { fuzzy: true, optionalTo: true },
        onResult: (ok) => { recordAnswer("vocab", ok); upd(c, ok ? 2 : 0); },
      };
    }
    const key = rev ? "front" : "back";
    const distract = shuffle(pool.filter((x) => x[key] !== c[key]).map((x) => x[key]));
    const opts = shuffle([c[key], ...[...new Set(distract)].slice(0, 3)]);
    return {
      tag: rev ? "¿Cómo se dice en inglés?" : "¿Qué significa?",
      prompt: `<b class="big">${esc(rev ? c.back : c.front)}</b>${!rev && c.example ? `<p class="example">${esc(c.example)}</p>` : ""}`,
      options: opts, answers: [c[key]],
      onResult: (ok) => { recordAnswer("vocab", ok); upd(c, ok ? 2 : 0); },
    };
  });
  runSession(label, items);
}

// --- micrófono
// Con login: graba el audio (sin cortes hasta que pulsas ⏹️) y Gemini lo transcribe en el servidor.
// En modo local: reconocimiento de voz del navegador (Chrome/Edge/Safari).
const SpeechRec = window.SpeechRecognition || window.webkitSpeechRecognition;
const canRecord = () => mode === "cloud" && !!navigator.mediaDevices?.getUserMedia && !!window.MediaRecorder;
const MAX_REC_SECONDS = 120;
let activeRec = null; // { btn, stop(), cancel() }
function stopMic() { try { activeRec?.cancel(); } catch { /* ya parado */ } activeRec = null; }
function attachMic(btn, ta) {
  if (canRecord()) return attachRecorder(btn, ta);
  if (!SpeechRec) { btn.hidden = true; return; }
  btn.onclick = (e) => {
    e.preventDefault();
    if (activeRec?.btn === btn) return stopMic();
    stopMic();
    const rec = new SpeechRec();
    rec.lang = "en-GB"; rec.interimResults = true; rec.continuous = true;
    const base = ta.value.trim() ? ta.value.trimEnd() + " " : "";
    rec.onresult = (ev) => { let t = ""; for (const r of ev.results) t += r[0].transcript; ta.value = base + t; };
    rec.onerror = (ev) => { if (ev.error === "not-allowed") toast("Permite el micrófono para dictar"); else if (ev.error !== "no-speech" && ev.error !== "aborted") toast("Error del micrófono: " + ev.error); };
    rec.onend = () => { if (activeRec?.btn === btn) activeRec = null; btn.classList.remove("rec"); btn.textContent = "🎤"; };
    activeRec = { btn, stop: () => rec.stop(), cancel: () => rec.stop() }; rec.start();
    btn.classList.add("rec"); btn.textContent = "⏹️";
  };
}
function attachRecorder(btn, ta) {
  btn.title = "Grabar (pulsa otra vez para terminar)";
  const reset = () => { btn.classList.remove("rec", "busy"); btn.textContent = "🎤"; btn.disabled = false; };
  btn.onclick = async (e) => {
    e.preventDefault();
    if (activeRec?.btn === btn) return activeRec.stop();
    stopMic();
    let stream;
    try { stream = await navigator.mediaDevices.getUserMedia({ audio: { echoCancellation: true, noiseSuppression: true } }); }
    catch { return toast("Permite el micrófono para grabar"); }
    const mime = ["audio/webm;codecs=opus", "audio/webm", "audio/mp4", "audio/ogg;codecs=opus"].find((m) => MediaRecorder.isTypeSupported?.(m)) || "";
    const rec = new MediaRecorder(stream, mime ? { mimeType: mime, audioBitsPerSecond: 32000 } : undefined);
    const chunks = []; let cancelled = false; const t0 = Date.now();
    rec.ondataavailable = (ev) => { if (ev.data.size) chunks.push(ev.data); };
    const timer = setInterval(() => {
      const secs = Math.round((Date.now() - t0) / 1000);
      btn.textContent = `⏹️ ${secs}s`;
      if (secs >= MAX_REC_SECONDS && rec.state !== "inactive") rec.stop();
    }, 500);
    rec.onstop = async () => {
      clearInterval(timer); stream.getTracks().forEach((t) => t.stop());
      if (activeRec?.btn === btn) activeRec = null;
      if (cancelled) return reset();
      btn.classList.remove("rec"); btn.classList.add("busy"); btn.textContent = "⏳"; btn.disabled = true;
      try {
        const blob = new Blob(chunks, { type: rec.mimeType || mime || "audio/webm" });
        if (blob.size < 1500) throw new Error("No se ha oído nada; mantén la grabación mientras hablas");
        const text = await store.transcribe(blob);
        if (!text) toast("No se ha entendido nada; prueba otra vez");
        else if (document.body.contains(ta)) { ta.value = (ta.value.trim() ? ta.value.trimEnd() + " " : "") + text; ta.focus(); }
      } catch (err) { toast(err.message); }
      if (document.body.contains(btn)) reset();
    };
    activeRec = {
      btn,
      stop: () => { if (rec.state !== "inactive") rec.stop(); },
      cancel: () => { cancelled = true; if (rec.state !== "inactive") rec.stop(); },
    };
    rec.start(250);
    btn.classList.add("rec"); btn.textContent = "⏹️ 0s";
  };
}

const SENT_PREF = "ai_sentences_pref";
const sentencesPref = () => localStorage.getItem(SENT_PREF) !== "0";

function flipSession(label, list, rev, upd, withSentences) {
  let i = 0, known = 0; const written = [];
  const end = () => {
    stopMic(); document.onkeydown = null;
    history.replaceState(null, "", "#/practicar?cat=vocab");
    $app.innerHTML = `<div class="card center"><h2>✅ Ronda terminada</h2><p>${known}/${list.length} las sabías.</p>
      ${written.length ? "" : `<a class="btn primary" href="#/practicar?cat=vocab">Otra ronda</a> <a class="btn ghost" href="#/hoy">Inicio</a>`}</div>
      ${written.length ? `<div id="corr"></div>` : ""}`;
    if (written.length) correctionView(document.getElementById("corr"), written);
  };
  const show = () => {
    stopMic();
    if (i >= list.length) return end();
    const c = list[i];
    const front = rev ? c.back : c.front, back = rev ? c.front : c.back;
    $app.innerHTML = `<div class="session">
      <div class="session-head"><a href="#/practicar?cat=vocab" class="muted">✕ Salir</a><span>${esc(label)}</span><span>${i + 1}/${list.length}</span></div>
      <div class="bar"><i style="width:${(i / list.length) * 100}%"></i></div>
      <div class="flip" id="flip"><div class="face"><b class="big">${esc(front)}</b><p class="muted">Piensa la respuesta y pulsa para girar</p></div></div>
      ${withSentences ? `<div class="sentence">
        <label for="sent">✍️ Usa <b>${esc(c.front)}</b> en una frase tuya ${rev ? "(primero adivina la palabra)" : ""} <span class="muted">— opcional, la IA la corrige al final</span></label>
        <div class="sentence-row"><textarea id="sent" rows="2" placeholder="Escribe o dicta tu frase en inglés…" autocapitalize="sentences"></textarea>
        <button class="btn mic" id="mic" title="Dictar con el micrófono">🎤</button></div></div>` : ""}
      <div id="rate">${withSentences ? `<button class="btn primary" id="turn">Girar tarjeta</button>` : ""}</div></div>`;
    const flip = document.getElementById("flip");
    const ta = document.getElementById("sent");
    if (ta) { attachMic(document.getElementById("mic"), ta); document.getElementById("turn").onclick = () => reveal(); }
    const reveal = () => {
      if (flip.classList.contains("open")) return;
      flip.classList.add("open");
      flip.innerHTML = `<div class="face"><b class="big">${esc(front)}</b><hr><b>${esc(back)}</b>${c.example ? `<p class="example">${esc(c.example)}</p>` : ""}</div>`;
      document.getElementById("rate").innerHTML = `<div class="rate">
        <button class="btn bad" data-r="0">Otra vez<small>1</small></button>
        <button class="btn" data-r="1">Difícil<small>2</small></button>
        <button class="btn good" data-r="2">Bien<small>3</small></button>
        <button class="btn" data-r="3">Fácil<small>4</small></button></div>`;
      document.querySelectorAll("[data-r]").forEach((b) => (b.onclick = () => rate(+b.dataset.r)));
    };
    const rate = (r) => {
      const s = ta?.value.trim();
      if (s) written.push({ card: c, word: c.front, meaning: c.back, sentence: s });
      if (r >= 2) known++; recordAnswer("vocab", r > 0); upd(c, r); i++; show();
    };
    flip.onclick = () => reveal();
    document.onkeydown = (e) => {
      if (!document.getElementById("flip")) { document.onkeydown = null; return; }
      const typing = e.target.closest?.("textarea, input");
      if (typing) { if (e.key === "Enter" && (e.ctrlKey || e.metaKey)) { e.preventDefault(); reveal(); } return; }
      if (e.key === " " && !flip.classList.contains("open")) { e.preventDefault(); reveal(); }
      else if (flip.classList.contains("open") && ["1", "2", "3", "4"].includes(e.key)) rate(+e.key - 1);
    };
  };
  show();
}

// --- corrección de frases con IA al terminar la ronda
const VERDICT = { correct: ["✅", "Correcta", "good"], minor: ["🟡", "Casi: pequeños fallos", "warn"], wrong: ["❌", "Hay que corregirla", "bad"] };
async function correctionView(box, written) {
  box.innerHTML = `<div class="card center"><h3>🤖 Corrigiendo tus ${written.length} frase${written.length > 1 ? "s" : ""}…</h3><p class="muted">Tarda unos segundos.</p></div>`;
  let results;
  try {
    results = await store.correctSentences(written.map(({ word, meaning, sentence }) => ({ word, meaning, sentence })));
  } catch (e) {
    box.innerHTML = `<div class="card"><h3>No se pudieron corregir las frases</h3><p class="error">${esc(e.message)}</p>
      <ul class="review">${written.map((w) => `<li><b>${esc(w.word)}</b>: ${esc(w.sentence)}</li>`).join("")}</ul>
      <button class="btn primary" id="retry">Reintentar</button> <a class="btn ghost" href="#/practicar?cat=vocab">Otra ronda</a></div>`;
    document.getElementById("retry").onclick = () => correctionView(box, written);
    return;
  }
  const byIndex = Object.fromEntries((results || []).map((r) => [r.index, r]));
  const okCount = written.filter((_, k) => byIndex[k]?.verdict === "correct").length;
  box.innerHTML = `<h2>🤖 Corrección de tus frases <span class="muted">(${okCount}/${written.length} perfectas)</span></h2>
    ${written.map((w, k) => {
      const r = byIndex[k];
      if (!r) return `<div class="card corr"><b>${esc(w.word)}</b><p>${esc(w.sentence)}</p><p class="muted">Sin corrección.</p></div>`;
      const [icon, txt, cls] = VERDICT[r.verdict] || VERDICT.minor;
      const changed = r.corrected && r.corrected.trim() !== w.sentence.trim();
      return `<div class="card corr ${cls}">
        <div class="corr-head"><b>${esc(w.word)}</b> <span class="muted">${esc(w.meaning)}</span><span class="verdict">${icon} ${txt}</span></div>
        <p class="said">${changed ? `<s>${esc(w.sentence)}</s>` : esc(w.sentence)}</p>
        ${changed ? `<p class="fixed">✔️ ${esc(r.corrected)}</p>` : ""}
        ${r.meaning_ok ? "" : `<p class="error">⚠️ La palabra no está usada con el significado correcto.</p>`}
        <p class="explain">${esc(r.explanation)}</p>
        ${r.better ? `<p class="muted">💡 Más natural: <i>${esc(r.better)}</i></p>` : ""}
        ${!w.card.builtin && r.meaning_ok ? `<button class="btn small" data-ex="${k}">Guardar como ejemplo de la tarjeta</button>` : ""}
      </div>`;
    }).join("")}
    <div class="center"><a class="btn primary" href="#/practicar?cat=vocab">Otra ronda</a> <a class="btn ghost" href="#/hoy">Inicio</a></div>`;
  box.querySelectorAll("[data-ex]").forEach((b) => (b.onclick = async () => {
    const k = +b.dataset.ex, w = written[k], r = byIndex[k];
    w.card.example = (r.corrected || w.sentence).trim();
    try { await persist([w.card]); b.textContent = "✓ Guardado"; b.disabled = true; } catch { /* persist ya avisa */ }
  }));
}

function matchGame(label, list) {
  const start = Date.now(); let sel = null, done = 0, errors = 0;
  const left = shuffle(list.map((c, k) => ({ k, t: c.front }))), right = shuffle(list.map((c, k) => ({ k, t: c.back })));
  $app.innerHTML = `<div class="session">
    <div class="session-head"><a href="#/practicar?cat=vocab" class="muted">✕ Salir</a><span>${esc(label)} · Parejas</span><span id="timer">0s</span></div>
    <div class="match"><div>${left.map((x) => `<button class="opt" data-k="${x.k}" data-s="l">${esc(x.t)}</button>`).join("")}</div>
    <div>${right.map((x) => `<button class="opt" data-k="${x.k}" data-s="r">${esc(x.t)}</button>`).join("")}</div></div></div>`;
  const timer = setInterval(() => { const t = document.getElementById("timer"); if (!t) return clearInterval(timer); t.textContent = Math.round((Date.now() - start) / 1000) + "s"; }, 500);
  $app.querySelectorAll(".match .opt").forEach((b) => (b.onclick = () => {
    if (b.disabled) return;
    if (!sel || sel.dataset.s === b.dataset.s) { sel?.classList.remove("sel"); sel = b; b.classList.add("sel"); return; }
    if (sel.dataset.k === b.dataset.k) {
      [sel, b].forEach((x) => { x.classList.remove("sel"); x.classList.add("right"); x.disabled = true; });
      done++; recordAnswer("vocab", true);
      if (done === list.length) {
        clearInterval(timer);
        const secs = Math.round((Date.now() - start) / 1000);
        setTimeout(() => {
          $app.innerHTML = `<div class="card center"><h2>🔗 ¡Completado en ${secs}s!</h2><p>${errors} errores.</p>
            <a class="btn primary" href="#/practicar?cat=vocab">Otra ronda</a> <a class="btn ghost" href="#/hoy">Inicio</a></div>`;
          history.replaceState(null, "", "#/practicar?cat=vocab");
        }, 400);
      }
    } else {
      errors++; recordAnswer("vocab", false);
      const a = sel; [a, b].forEach((x) => x.classList.add("wrong"));
      setTimeout(() => [a, b].forEach((x) => x.classList.remove("wrong", "sel")), 500);
    }
    sel = null;
  }));
}

// ---------------------------------------------------------------- HABLAR (tutor IA)
const SCENARIOS = [
  { id: "interview", icon: "💼", title: "Entrevista de trabajo", sub: "Te entrevistan para un puesto en una empresa internacional",
    prompt: "Job interview at an international company for a role in the learner's field. You are the interviewer. Ask about their experience, strengths and weaknesses, a difficult situation they handled, and why they want the job. Ask follow-up questions." },
  { id: "client", icon: "🤝", title: "Reunión con un cliente", sub: "Un cliente preocupado por los retrasos del proyecto",
    prompt: "Video call with a client. You are the client, reviewing the progress of a project the learner is responsible for. You are polite but worried about delays and costs, and you want clear answers and next steps." },
  { id: "negotiate", icon: "📅", title: "Negociar con tu jefe", sub: "Pides más plazo o más recursos",
    prompt: "One-to-one meeting. You are the learner's manager. The learner needs to negotiate a deadline extension or more resources. Be reasonable but push back a little and ask them to justify their request." },
  { id: "smalltalk", icon: "☕", title: "Small talk", sub: "Pausa del café con un compañero británico",
    prompt: "Coffee break small talk with a new British colleague. Chat casually about the weekend, hobbies, travel, food, and work life. Be warm and curious." },
  { id: "presentation", icon: "📊", title: "Preguntas tras una presentación", sub: "Defiende tu proyecto ante un directivo",
    prompt: "The learner has just presented a project at work. You are a senior stakeholder asking challenging but fair follow-up questions about goals, risks, budget and results." },
  { id: "free", icon: "💬", title: "Conversación libre", sub: "Tu día, tus planes, la actualidad",
    prompt: "Free conversation. Ask the learner about their day, plans, opinions and current topics. Adapt to what they say and keep it interesting." },
];
let talk = null; // { scenario, title, level, words, voice, history: [{role, text}], busy }

function speak(text) {
  if (!window.speechSynthesis || !talk?.voice) return;
  speechSynthesis.cancel();
  const u = new SpeechSynthesisUtterance(text);
  const voices = speechSynthesis.getVoices();
  u.voice = voices.find((v) => v.lang === "en-GB") || voices.find((v) => v.lang?.startsWith("en")) || null;
  u.lang = u.voice?.lang || "en-GB"; u.rate = 0.95;
  speechSynthesis.speak(u);
}

function renderTalk() {
  if (talk?.history.length && !talk.ended && !talk.isLive) return renderChat();
  const custom = localStorage.getItem("ai_talk_custom") || "";
  $app.innerHTML = `
    <h2>Hablar con el tutor</h2>
    <p class="muted">Conversa en inglés escribiendo o con el micrófono 🎤. El tutor no te corrige durante la charla: al terminar te da tus errores corregidos y vocabulario útil.</p>
    <div class="card">
      <div class="seg" role="radiogroup">
        <label><input type="radio" name="t-mode" value="chat" ${localStorage.getItem("ai_talk_mode") !== "live" ? "checked" : ""}><span>💬 <b>Chat</b><small>Escribes o grabas, y el tutor responde por escrito y en voz alta.</small></span></label>
        <label><input type="radio" name="t-mode" value="live" ${localStorage.getItem("ai_talk_mode") === "live" ? "checked" : ""}><span>📞 <b>Llamada</b><small>Conversación hablada en tiempo real, como una videollamada (Gemini Live).</small></span></label>
      </div>
      <div class="form-grid">
        <label>Nivel <select id="t-level"><option value="B2">Intermedio (B2)</option><option value="C1">Avanzado (C1)</option></select></label>
      </div>
      <label class="inline"><input type="checkbox" id="t-voice" ${localStorage.getItem("ai_talk_voice") !== "0" ? "checked" : ""}> 🔊 Leer en voz alta las respuestas del tutor</label>
      <label class="inline"><input type="checkbox" id="t-words" ${dueCards().length ? "checked" : "disabled"}> 🃏 Intentar que use mis palabras pendientes de repaso (${dueCards().length})</label>
    </div>
    <h3>Elige una situación</h3>
    <div class="tiles">
      ${SCENARIOS.map((sc) => `<button class="tile" data-sc="${sc.id}">${sc.icon}<b>${esc(sc.title)}</b><span>${esc(sc.sub)}</span></button>`).join("")}
    </div>
    <div class="card">
      <h3>O inventa tu propia situación</h3>
      <textarea id="t-custom" rows="2" placeholder="Ej.: Soy jefe de proyecto y llamo a un proveedor porque un pedido llega tarde.">${esc(custom)}</textarea>
      <button class="btn primary" id="t-custom-go">Empezar</button>
    </div>
    ${mode === "local" ? `<p class="error">El tutor necesita la versión con login (no funciona en modo local).</p>` : ""}`;
  const start = (title, prompt) => {
    const voice = document.getElementById("t-voice").checked;
    localStorage.setItem("ai_talk_voice", voice ? "1" : "0");
    const words = document.getElementById("t-words").checked ? shuffle(dueCards()).slice(0, 8).map((c) => c.front) : [];
    const live = document.querySelector("[name=t-mode]:checked").value === "live";
    localStorage.setItem("ai_talk_mode", live ? "live" : "chat");
    talk = { title, scenario: prompt, level: document.getElementById("t-level").value, words, voice, history: [], busy: false, isLive: live };
    if (live) return renderLive();
    renderChat(); tutorTurn();
  };
  $app.querySelectorAll("[data-sc]").forEach((b) => (b.onclick = () => {
    const sc = SCENARIOS.find((x) => x.id === b.dataset.sc); start(`${sc.icon} ${sc.title}`, sc.prompt);
  }));
  document.getElementById("t-custom-go").onclick = () => {
    const txt = document.getElementById("t-custom").value.trim();
    if (!txt) return toast("Describe la situación");
    localStorage.setItem("ai_talk_custom", txt);
    start("✏️ Mi situación", `Role-play this situation described by the learner (it may be in Spanish; you speak English): ${txt}`);
  };
}

function renderChat() {
  $app.innerHTML = `<div class="session chat">
    <div class="session-head"><a href="#/hablar" id="t-quit" class="muted">✕ Salir</a><span>${esc(talk.title)}</span><button class="btn small primary" id="t-end">Terminar y corregir</button></div>
    <div id="msgs" class="msgs"></div>
    <form id="t-form" class="chat-input">
      <textarea id="t-in" rows="2" placeholder="Escribe o dicta tu respuesta en inglés… (Enter para enviar)" autocapitalize="sentences"></textarea>
      <button class="btn mic" id="t-mic" title="Dictar con el micrófono">🎤</button>
      <button class="btn primary" id="t-send" title="Enviar">➤</button>
    </form>
    <p class="muted chat-hint">🎤 Pulsa para grabar y otra vez para terminar. Revisa el texto y envía.</p></div>`;
  drawMsgs();
  const ta = document.getElementById("t-in");
  attachMic(document.getElementById("t-mic"), ta);
  document.getElementById("t-form").onsubmit = (e) => { e.preventDefault(); sendTalk(); };
  ta.onkeydown = (e) => { if (e.key === "Enter" && !e.shiftKey) { e.preventDefault(); sendTalk(); } };
  document.getElementById("t-end").onclick = () => endTalk();
  document.getElementById("t-quit").onclick = (e) => {
    if (talk.history.some((t) => t.role === "user") && !confirmQuit()) { e.preventDefault(); return; }
    talk = null;
  };
}
// Salir sin corregir: segunda pulsación en 3 s para confirmar (sin diálogos del navegador)
let quitArmed = 0;
function confirmQuit() {
  if (Date.now() - quitArmed < 3000) return true;
  quitArmed = Date.now(); toast("Pulsa otra vez ✕ para salir sin corrección"); return false;
}

function drawMsgs() {
  const box = document.getElementById("msgs"); if (!box) return;
  box.innerHTML = talk.history.map((t, k) => `<div class="msg ${t.role}">${esc(t.text)}${t.role === "tutor" && window.speechSynthesis && !talk.isLive ? ` <button class="icon say" data-say="${k}" title="Escuchar">🔊</button>` : ""}</div>`).join("")
    + (talk.busy ? `<div class="msg tutor typing">…</div>` : "")
    + (talk.error ? `<div class="msg error">${esc(talk.error)} <button class="btn small" id="t-retry">Reintentar</button></div>` : "");
  box.querySelectorAll("[data-say]").forEach((b) => (b.onclick = () => { const v = talk.voice; talk.voice = true; speak(talk.history[+b.dataset.say].text); talk.voice = v; }));
  document.getElementById("t-retry")?.addEventListener("click", () => tutorTurn());
  box.scrollTop = box.scrollHeight;
  window.scrollTo(0, document.body.scrollHeight);
  const send = document.getElementById("t-send"); if (send) send.disabled = talk.busy;
}

async function tutorTurn() {
  const t = talk; t.busy = true; t.error = null; drawMsgs();
  try {
    const { reply } = await store.tutor({ action: "reply", scenario: t.scenario, level: t.level, words: t.words, history: t.history });
    if (talk !== t) return;
    t.history.push({ role: "tutor", text: reply }); speak(reply);
  } catch (e) { if (talk === t) t.error = e.message; }
  if (talk === t) { t.busy = false; drawMsgs(); }
}

function sendTalk() {
  const ta = document.getElementById("t-in");
  const text = ta.value.trim();
  if (!text || talk.busy) return;
  stopMic(); if (window.speechSynthesis) speechSynthesis.cancel();
  talk.history.push({ role: "user", text }); ta.value = "";
  tutorTurn(); ta.focus();
}

// --- modo Llamada (Gemini Live)
let liveCall = null;
function stopLive() { try { liveCall?.hangup(); } catch { /* ya colgada */ } liveCall = null; }
const LIVE_STATE = {
  connecting: ["⏳", "Conectando…"], ready: ["🎙️", "Pulsa el botón y habla"], listening: ["🔴", "Te escucho… pulsa otra vez al terminar"],
  thinking: ["💭", "El tutor está pensando…"], speaking: ["🔊", "El tutor está hablando (pulsa para interrumpir)"],
};
function renderLive() {
  const t = talk;
  $app.innerHTML = `<div class="session chat live">
    <div class="session-head"><a href="#/hablar" id="t-quit" class="muted">✕ Salir</a><span>📞 ${esc(t.title)}</span><button class="btn small primary" id="t-end">Colgar y corregir</button></div>
    <div class="live-box">
      <button class="live-btn" id="live-btn" disabled>⏳</button>
      <p id="live-state" class="muted">Conectando…</p>
      <label class="inline small"><input type="checkbox" id="live-subs" checked> Mostrar subtítulos</label>
    </div>
    <div id="msgs" class="msgs"></div></div>`;
  drawMsgs();
  const btn = document.getElementById("live-btn"), stateEl = document.getElementById("live-state");
  const msgs = document.getElementById("msgs");
  document.getElementById("live-subs").onchange = (e) => msgs.classList.toggle("hidden-subs", !e.target.checked);
  document.getElementById("t-end").onclick = () => endTalk();
  document.getElementById("t-quit").onclick = (e) => {
    if (t.history.some((x) => x.role === "user") && !confirmQuit()) { e.preventDefault(); return; }
    stopLive(); talk = null;
  };
  const setState = (st) => {
    if (talk !== t) return;
    const [icon, txt] = LIVE_STATE[st] || LIVE_STATE.ready;
    btn.textContent = icon; stateEl.textContent = txt;
    btn.disabled = st === "connecting"; btn.classList.toggle("on", st === "listening");
  };
  // Subtítulos e historial (para la corrección final)
  let cur = { user: null, tutor: null };
  const onText = (role, text) => {
    if (talk !== t || !text) return;
    if (role === "user") {
      if (!cur.user) {
        cur.user = { role: "user", text: "" };
        const k = cur.tutor ? t.history.indexOf(cur.tutor) : -1;
        if (k >= 0) t.history.splice(k, 0, cur.user); else t.history.push(cur.user);
      }
      cur.user.text += text;
    } else {
      if (!cur.tutor) { cur.tutor = { role: "tutor", text: "" }; t.history.push(cur.tutor); }
      cur.tutor.text += text;
    }
    drawMsgs();
  };
  btn.onclick = () => {
    if (!liveCall) return;
    if (liveCall.isTalking()) liveCall.stopTalking();
    else { cur = { user: null, tutor: null }; liveCall.startTalking(); }
  };
  (async () => {
    try {
      const [{ startLive }, { token, model }] = await Promise.all([
        import("./live.js"),
        store.tutor({ action: "live_token", scenario: t.scenario, level: t.level, words: t.words }),
      ]);
      if (talk !== t) return;
      liveCall = await startLive({
        token, model, onState: setState, onText,
        onTurnEnd: () => { cur.tutor = null; t.history.forEach((h) => (h.text = h.text.replace(/\s+/g, " ").trim())); drawMsgs(); },
        onClose: (reason) => {
          liveCall = null;
          if (talk !== t || t.ended) return;
          stateEl.textContent = reason ? `La llamada se ha cortado: ${reason}` : "Llamada terminada";
          btn.disabled = true; btn.textContent = "📴";
        },
      });
      if (talk !== t) return stopLive();
      liveCall.greet(); setState("thinking");
    } catch (e) {
      if (talk !== t) return;
      stopLive();
      stateEl.innerHTML = `<span class="error">${esc(e?.name === "NotAllowedError" ? "Permite el micrófono para hacer la llamada" : e.message || String(e))}</span>`;
      btn.textContent = "📴";
    }
  })();
}

async function endTalk() {
  stopMic(); stopLive(); if (window.speechSynthesis) speechSynthesis.cancel();
  if (!talk.history.some((t) => t.role === "user")) { talk = null; return renderTalk(); }
  const t = talk; t.ended = true;
  $app.innerHTML = `<div class="card center"><h3>🤖 Revisando tu conversación…</h3><p class="muted">Tarda unos segundos.</p></div>`;
  let fb;
  try { fb = await store.tutor({ action: "feedback", scenario: t.scenario, level: t.level, history: t.history }); }
  catch (e) {
    $app.innerHTML = `<div class="card"><h3>No se pudo revisar la conversación</h3><p class="error">${esc(e.message)}</p>
      <button class="btn primary" id="t-again">Reintentar</button> <button class="btn ghost" id="t-back">Volver a la conversación</button></div>`;
    document.getElementById("t-again").onclick = () => endTalk();
    document.getElementById("t-back").onclick = () => { t.ended = false; renderChat(); };
    return;
  }
  const d = today(); if (!stats.days.includes(d)) { stats.days.push(d); store.saveStats(stats); }
  const said = t.history.filter((x) => x.role === "user").length;
  $app.innerHTML = `
    <h2>Tu conversación: ${esc(t.title)}</h2>
    <div class="card"><p>${esc(fb.summary)}</p><p class="muted">${said} intervenci${said === 1 ? "ón tuya" : "ones tuyas"} · ${fb.mistakes.length} cosa${fb.mistakes.length === 1 ? "" : "s"} a mejorar</p></div>
    ${fb.mistakes.length ? `<h3>Correcciones</h3>${fb.mistakes.map((m) => `<div class="card corr warn">
      <p class="said"><s>${esc(m.original)}</s></p><p class="fixed">✔️ ${esc(m.corrected)}</p><p class="explain">${esc(m.explanation)}</p></div>`).join("")}`
      : `<div class="card corr good"><p>✅ ¡Sin errores destacables! Prueba el nivel C1 o una situación más difícil.</p></div>`}
    ${fb.vocabulary.length ? `<h3>📚 Vocabulario útil</h3>
      <div class="card"><table class="cards">${fb.vocabulary.map((v, k) => `<tr><td><b>${esc(v.english)}</b></td><td>${esc(v.spanish)}</td><td class="muted">${esc(v.example)}</td>
        <td class="actions"><button class="btn small" data-add="${k}">➕ Tarjeta</button></td></tr>`).join("")}</table>
        <button class="btn" id="t-addall">Añadir todas al mazo "Conversación"</button></div>` : ""}
    <details class="card"><summary>Ver la conversación completa</summary>
      <div class="msgs static">${t.history.map((x) => `<div class="msg ${x.role}">${esc(x.text)}</div>`).join("")}</div></details>
    <div class="center"><a class="btn primary" href="#/hablar">Nueva conversación</a> <a class="btn ghost" href="#/hoy">Inicio</a></div>`;
  talk = null;
  const addVocab = async (list, btns) => {
    const existing = new Set(cards.map((c) => c.front.toLowerCase()));
    const fresh = list.filter((v) => !existing.has(v.english.toLowerCase()));
    if (fresh.length) await persist(fresh.map((v) => store.newCard({ deck: "Conversación", front: v.english, back: v.spanish, example: v.example })));
    btns.forEach((b) => { b.disabled = true; b.textContent = "✓ Añadida"; });
    toast(fresh.length ? `${fresh.length} tarjeta${fresh.length > 1 ? "s" : ""} añadida${fresh.length > 1 ? "s" : ""}` : "Ya las tenías");
  };
  $app.querySelectorAll("[data-add]").forEach((b) => (b.onclick = () => addVocab([fb.vocabulary[+b.dataset.add]], [b])));
  document.getElementById("t-addall")?.addEventListener("click", (e) => addVocab(fb.vocabulary, [...$app.querySelectorAll("[data-add]"), e.target]));
}

// ---------------------------------------------------------------- LEER
async function renderReading() {
  const prompt = WRITING_PROMPTS[dayIndex() % WRITING_PROMPTS.length];
  $app.innerHTML = `
    <h2>Lecturas</h2>
    <div class="card" id="wiki"><p class="muted">Buscando el artículo destacado de hoy…</p></div>
    <div class="card">
      <h3>➕ Guardar una palabra nueva</h3>
      <p class="muted">¿Encontraste algo interesante leyendo? Guárdalo en el mazo "Lecturas".</p>
      <form id="quick" class="form-grid">
        <label>Inglés <input name="front" required></label>
        <label>Significado <input name="back" required></label>
        <label class="wide">Frase donde la viste <input name="example"></label>
        <button class="btn primary">Guardar</button>
      </form>
    </div>
    <h3>Fuentes recomendadas (B2-C1)</h3>
    <div class="tiles">${READING_SOURCES.map((s) => `
      <a class="tile" href="${esc(s.url)}" target="_blank" rel="noopener"><b>${esc(s.name)}</b><span>${esc(s.tip)}</span><small class="muted">${esc(s.level)} · ${s.tags.map(esc).join(", ")}</small></a>`).join("")}</div>
    <div class="card"><h3>Después de leer</h3><p>Resume el artículo en 5 frases usando 3 palabras nuevas. O prueba el reto de hoy:</p><p><i>${esc(prompt)}</i></p></div>
    ${stats.readings.length ? `<div class="card"><h3>Has leído</h3><ul>${stats.readings.slice(-10).reverse().map((r) => `<li><a href="${esc(r.url)}" target="_blank" rel="noopener">${esc(r.title)}</a> <span class="muted">${esc(r.date)}</span></li>`).join("")}</ul></div>` : ""}`;

  document.getElementById("quick").onsubmit = async (e) => {
    e.preventDefault();
    const f = Object.fromEntries(new FormData(e.target));
    await persist([store.newCard({ ...f, deck: "Lecturas" })]);
    e.target.reset(); toast("Guardada en el mazo Lecturas");
  };

  const box = document.getElementById("wiki");
  try {
    const d = new Date();
    const url = `https://en.wikipedia.org/api/rest_v1/feed/featured/${d.getFullYear()}/${String(d.getMonth() + 1).padStart(2, "0")}/${String(d.getDate()).padStart(2, "0")}`;
    const data = await (await fetch(url)).json();
    const tfa = data.tfa;
    const most = (data.mostread?.articles || []).filter((a) => !/^(Main_Page|Special:)/.test(a.title)).slice(0, 5);
    const art = (a) => ({ title: a.normalizedtitle || a.titles?.normalized || a.title, url: a.content_urls?.desktop?.page });
    box.innerHTML = `
      ${tfa ? `<h3>⭐ Artículo destacado de hoy (Wikipedia)</h3>
        <div class="article">${tfa.thumbnail ? `<img src="${esc(tfa.thumbnail.source)}" alt="">` : ""}
        <div><b>${esc(art(tfa).title)}</b><p>${esc(tfa.extract)}</p>
        <a class="btn" href="${esc(art(tfa).url)}" target="_blank" rel="noopener" data-read="0">Leer artículo</a></div></div>` : ""}
      ${most.length ? `<h4>🔥 Lo más leído hoy</h4><ul>${most.map((a, k) => `<li><a href="${esc(art(a).url)}" target="_blank" rel="noopener" data-read="${k + 1}">${esc(art(a).title)}</a> <span class="muted">${esc(a.description || "")}</span></li>`).join("")}</ul>` : ""}`;
    const all = [tfa, ...most];
    box.querySelectorAll("[data-read]").forEach((a) => a.addEventListener("click", () => {
      const it = art(all[+a.dataset.read]);
      if (!stats.readings.some((r) => r.url === it.url)) { stats.readings.push({ ...it, date: today() }); store.saveStats(stats); }
    }));
  } catch {
    box.innerHTML = `<p class="muted">No se pudo cargar el artículo del día. Prueba con las fuentes de abajo.</p>`;
  }
}

// ---------------------------------------------------------------- LECCIONES
function lessonsHint() {
  const recs = recommendLessons(EXERCISES, stats.mistakes, stats.topics);
  return recs.length ? `Te recomiendo: ${recs[0].lesson.title.split(":")[0]}` : "Explicaciones para leer";
}

function renderLessons() {
  const p = params();
  if (p.id && lessonById(p.id)) return renderLesson(lessonById(p.id));
  const read = stats.lessonsRead || {};
  const recs = recommendLessons(EXERCISES, stats.mistakes, stats.topics).slice(0, 4);
  const reason = (r) => {
    const parts = [];
    if (r.pending) parts.push(`${r.pending} ${r.pending === 1 ? "fallo pendiente" : "fallos pendientes"}`);
    if (r.total) parts.push(`${Math.round(((r.total - r.wrong) / r.total) * 100)}% de acierto en ${r.total}`);
    return parts.join(" · ");
  };
  const tile = (l, sub) => `<a class="tile" href="#/lecciones?id=${l.id}">${l.emoji}<b>${esc(l.title)}</b><span>${esc(sub || l.summary)}</span>${read[l.id] ? `<small class="muted">✓ Leída</small>` : ""}</a>`;
  $app.innerHTML = `
    <h2>Lecciones de gramática</h2>
    <div class="card">
      <h3>Recomendadas según tus fallos</h3>
      ${recs.length ? `<div class="tiles">${recs.map((r) => `<a class="tile warn" href="#/lecciones?id=${r.lesson.id}">${r.lesson.emoji}<b>${esc(r.lesson.title)}</b><span>${esc(reason(r))}</span></a>`).join("")}</div>`
        : `<p class="muted">Todavía no hay fallos registrados. Haz ejercicios de gramática y aquí te diré qué lecciones repasar.</p>
           <a class="btn" href="#/practicar?cat=grammar">Hacer ejercicios</a>`}
    </div>
    <h3>Todas las lecciones</h3>
    <div class="tiles">${LESSONS.map((l) => tile(l)).join("")}</div>`;
}

function renderLesson(l) {
  const byTopic = EXERCISES.filter((e) => l.topics.includes(e.topic));
  const failed = byTopic.filter((e) => stats.mistakes.includes(e.id));
  const ts = l.topics.map((t) => ({ t, s: (stats.topics || {})[t] })).filter((x) => x.s?.total);
  const idx = LESSONS.indexOf(l);
  const prev = LESSONS[idx - 1], next = LESSONS[idx + 1];
  $app.innerHTML = `<article class="lesson-view">
    <p><a href="#/lecciones" class="muted">← Todas las lecciones</a></p>
    <h2>${l.emoji} ${esc(l.title)}</h2>
    <p class="muted">${esc(l.summary)}</p>
    ${ts.length ? `<p>${ts.map(({ t, s }) => `<span class="tag">${esc(t)}: ${Math.round((s.ok / s.total) * 100)}% de acierto (${s.total})</span>`).join(" ")}</p>` : ""}
    <div class="card lesson-body">${l.body}</div>
    ${failed.length ? `<div class="card"><h3>❌ Tus fallos en este tema (${failed.length})</h3>
      <ul class="review">${failed.map((e) => `<li>${fmtPrompt(e.q)}<br><b>${esc(e.answer[0])}</b>${e.explain ? `<br><span class="muted">${esc(e.explain)}</span>` : ""}</li>`).join("")}</ul></div>` : ""}
    <div class="card center">
      <p>¿Lo tienes? Ponlo a prueba con ${Math.min(10, byTopic.length)} ejercicios de este tema.</p>
      ${byTopic.length ? `<a class="btn primary" href="#/practicar?lesson=${l.id}">🎯 Practicar este tema</a>` : ""}
    </div>
    <p class="row">${prev ? `<a class="btn ghost" href="#/lecciones?id=${prev.id}">← ${esc(prev.title)}</a>` : ""}
      ${next ? `<a class="btn ghost" href="#/lecciones?id=${next.id}" style="margin-left:auto">${esc(next.title)} →</a>` : ""}</p>
  </article>`;
  if (!(stats.lessonsRead ||= {})[l.id]) { stats.lessonsRead[l.id] = today(); store.saveStats(stats); }
}

// ---------------------------------------------------------------- PROGRESO
function renderProgress() {
  const row = (k, name) => {
    const a = stats.answered[k] || { ok: 0, total: 0 };
    const pct = a.total ? Math.round((a.ok / a.total) * 100) : 0;
    return `<tr><td>${name}</td><td>${a.total}</td><td><div class="bar"><i style="width:${pct}%"></i></div></td><td>${pct}%</td></tr>`;
  };
  const mistakes = EXERCISES.filter((e) => stats.mistakes.includes(e.id));
  const mature = cards.filter((c) => c.interval_days >= 21).length;
  $app.innerHTML = `
    <h2>Progreso</h2>
    <section class="grid3">
      <div class="stat"><b>${streak()}</b><span>días seguidos</span></div>
      <div class="stat"><b>${stats.days.length}</b><span>días practicados</span></div>
      <div class="stat"><b>${cards.length}</b><span>tarjetas (${mature} dominadas)</span></div>
    </section>
    <div class="card"><h3>Acierto por categoría</h3>
      <table class="progress"><tr><th></th><th>Respuestas</th><th></th><th></th></tr>
      ${row("grammar", "Gramática")}${row("uoe", "Use of English")}${row("vocab", "Vocabulario")}</table></div>
    <div class="card"><h3>Ejercicios fallados (${mistakes.length})</h3>
      ${mistakes.length ? `<ul>${mistakes.map((e) => `<li><span class="tag">${esc(e.topic)}</span> ${fmtPrompt(e.q)}</li>`).join("")}</ul>
      <a class="btn primary" href="#/practicar?cat=mistakes">Repasar fallos</a>` : `<p class="muted">Nada pendiente. Cuando falles un ejercicio aparecerá aquí hasta que lo aciertes.</p>`}</div>
    <div class="card"><h3>Lecturas (${stats.readings.length})</h3>
      ${stats.readings.length ? `<ul>${stats.readings.slice(-15).reverse().map((r) => `<li><a href="${esc(r.url)}" target="_blank" rel="noopener">${esc(r.title)}</a> <span class="muted">${esc(r.date)}</span></li>`).join("")}</ul>` : `<p class="muted">Aún no has abierto artículos desde la sección Leer.</p>`}</div>`;
}

// ---------------------------------------------------------------- AJUSTES
function renderSettings() {
  const u = store.currentUser();
  $app.innerHTML = `
    <h2>Ajustes</h2>
    <div class="card">
      <h3>Cuenta</h3>
      ${mode === "cloud" ? `<p>Has entrado como <b>${esc(u?.email)}</b>. Tus datos se sincronizan entre dispositivos.</p>
        <form id="pw" class="row"><input type="password" name="pw" minlength="8" placeholder="Nueva contraseña" required autocomplete="new-password"><button class="btn">Cambiar contraseña</button></form>
        <button class="btn ghost" id="logout">Cerrar sesión</button>`
      : `<p>Estás en <b>modo local</b>: los datos se guardan solo en este navegador. Para sincronizar entre dispositivos y proteger el acceso con login, sigue la guía <a href="https://github.com/Soyluisto/aprender-ingles/blob/main/SETUP.md" target="_blank" rel="noopener">SETUP.md</a>.</p>`}
    </div>
    <div class="card">
      <h3>Objetivo diario</h3>
      <label class="row">Respuestas al día <input type="number" id="goal" min="5" max="200" value="${stats.goal || 20}" style="width:6em"><button class="btn" id="goal-btn">Guardar</button></label>
    </div>
    <div class="card">
      <h3>Copia de seguridad</h3>
      <button class="btn" id="export">Exportar tarjetas (CSV)</button>
      <label class="btn ghost">Importar CSV <input type="file" id="import" accept=".csv,.txt" hidden></label>
      <p class="muted">Formato: mazo;inglés;significado;ejemplo</p>
    </div>`;
  document.getElementById("goal-btn").onclick = () => { stats.goal = +document.getElementById("goal").value || 20; store.saveStats(stats); toast("Objetivo guardado"); };
  document.getElementById("export").onclick = () => {
    const q = (s) => `"${String(s ?? "").replace(/"/g, '""')}"`;
    const csv = "deck;front;back;example\n" + cards.map((c) => [c.deck, c.front, c.back, c.example].map(q).join(";")).join("\n");
    const a = document.createElement("a");
    a.href = URL.createObjectURL(new Blob([csv], { type: "text/csv" })); a.download = `tarjetas-${today()}.csv`; a.click();
  };
  document.getElementById("import").onchange = async (e) => {
    const text = await e.target.files[0].text();
    const rows = text.split(/\r?\n/).slice(1).map((l) => (l.match(/("([^"]|"")*"|[^;]*)(;|$)/g) || []).map((x) => x.replace(/;$/, "").replace(/^"|"$/g, "").replace(/""/g, '"')));
    const list = rows.filter((r) => r[1] && r[2]).map(([deck, front, back, example]) => store.newCard({ deck: deck || "Importadas", front, back, example }));
    await persist(list); toast(`${list.length} tarjetas importadas`);
  };
  if (mode === "cloud") {
    document.getElementById("logout").onclick = async () => { await store.signOut(); cards = []; renderLogin(); };
    document.getElementById("pw").onsubmit = async (e) => {
      e.preventDefault();
      try { await store.changePassword(new FormData(e.target).get("pw")); toast("Contraseña cambiada"); e.target.reset(); }
      catch (err) { toast("Error: " + err.message); }
    };
  }
}

document.querySelectorAll("[data-spr]").forEach((el) => (el.outerHTML = sprite(el.dataset.spr, 32)));
boot();
