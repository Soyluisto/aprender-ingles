import * as store from "./store.js";
import { CATEGORIES, EXERCISES, BUILTIN_DECKS, deckLevel, WRITING_PROMPTS } from "./content.js";
import { PROMPTS_EASY } from "./bank.js";
import { englishLevel, hasLevel, LEVEL_INFO, levelHint, LEVELS, near, nextLevel, recordStats, setLevel, skillOf, SKILLS, STATUS, topicsNear, weakTopics, weaknessTable } from "./levels.js";
import { levelPick, renderPlacement } from "./placement.js";
import { buildScramble, canScramble } from "./quiz.js";
import { scrambleBody } from "./scramble.js";
import { startOf, typeBody } from "./typebox.js";
import { LESSONS, lessonById, recommendLessons } from "./lessons.js";
import { ensureRpg, examFor, levelOf, levelReward, newGame, protectStreak, QUEST_XP, xpFor } from "./rpg.js";
import { dailyMissions, MISSION_REWARD, MISSIONS, STARS, starsOf, starWin, track, WEEK, weekDays, weekWin } from "./quests.js";
import { accepted, cardKey, check, overlaps, reviewed, sameMeaning } from "./answers.js";
import { reviewBox } from "./review.js";
import { mount, refill, unseen } from "./fresh.js";
import { heroBanner, renderAdventure } from "./adventure.js";
import * as music from "./music.js";
import { renderArena } from "./arena-view.js";
import { sprite } from "./scene.js";
import { EXPLAIN_EN } from "./explain-en.js";
import { closeWord, installLookup } from "./lookup.js";
import { renderStories } from "./story.js";
import { renderWorld } from "./world-view.js";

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
    // En mitad de un combate espera a que se vea el golpe.
    setTimeout(() => { document.body.appendChild(n); setTimeout(() => { n.remove(); done(); }, 2600); }, document.querySelector(".run .stage") ? 1800 : 0);
  }));
}

function toast(msg) {
  const t = document.createElement("div");
  t.className = "toast"; t.textContent = msg;
  document.body.appendChild(t);
  setTimeout(() => t.remove(), 2600);
}

// ---------------------------------------------------------------- estado
let cards = [];
let stats = store.defaultStats();
let mode = "local";

/**
 * Apunta una respuesta. Si era un fallo, devuelve la función que lo da por bueno cuando la segunda revisión lo acepta.
 * about = { ex, skill }: el ejercicio para la tabla de temas aunque no se pase su id, y cómo se ha respondido (SKILLS).
 */
function recordAnswer(cat, ok, exerciseId, extraXp = 0, about = {}) {
  const a = (stats.answered[cat] ||= { ok: 0, total: 0 });
  a.total++; if (ok) a.ok++;
  const d = today();
  if (!stats.days.includes(d)) stats.days.push(d);
  if (stats.today.date !== d) stats.today = { date: d, count: 0 };
  stats.today.count++;
  const ex = exerciseId && EXERCISES.find((e) => e.id === exerciseId);
  if (ex?.made) ex.seen = 1;
  // Tabla de puntos débiles: por tema, por forma de responder y por nivel.
  const of = ex || about.ex;
  const mend = recordStats(stats, ok, { topic: of?.topic, level: of?.level, skill: about.skill || (of && skillOf(of)) });
  const old = !!exerciseId && stats.mistakes.includes(exerciseId), fixed = ok && old;
  if (exerciseId) {
    const has = stats.mistakes.includes(exerciseId);
    if (!ok && !has) stats.mistakes.push(exerciseId);
    if (ok && has) stats.mistakes = stats.mistakes.filter((m) => m !== exerciseId);
  }
  // Toda la práctica, esté o no en una mazmorra, hace subir de nivel al héroe.
  const quest = stats.today.count >= (stats.goal || 20) && stats.rpg.quest !== d;
  if (quest) {
    stats.rpg.quest = d;
    systemNotice("Daily quest complete", `Reward: +${QUEST_XP} XP`);
  }
  addXp(xpFor(ex, ok) + extraXp + (quest ? QUEST_XP : 0));
  reward([...(ex && ok ? starWin(stats, ex.topic) : []), ...weekWin(stats, d)]);
  progress({ cards: cat === "vocab" ? 1 : 0, typed: ok && ex && ex.type !== "mc" ? 1 : 0, fix: fixed ? 1 : 0, topic: ok ? ex?.topic : null });
  store.saveStats(stats);
  if (ok) return null;
  const mine = stats;
  return (bonusXp = 0) => {
    if (mine !== stats) return; // ha entrado otra persona
    a.ok++;
    mend();
    if (exerciseId) stats.mistakes = stats.mistakes.filter((m) => m !== exerciseId);
    addXp(xpFor(ex, true) - xpFor(ex, false) + bonusXp);
    if (ex) reward(starWin(stats, ex.topic));
    progress({ typed: ex && ex.type !== "mc" ? 1 : 0, fix: old ? 1 : 0, topic: ex?.topic });
    store.saveStats(stats);
  };
}
/** Avances de las misiones del día: { typed, cards, fix, perfect, foes, boss, story, topic }. */
const progress = (events) => reward(track(stats, events, today()));
function reward(wins) {
  for (const w of wins) {
    stats.rpg.shards += w.shards;
    systemNotice(w.title, `${w.text}. +${w.xp} XP, +${w.shards} rune shards`);
    addXp(w.xp);
  }
}
function addXp(xp) {
  const before = levelOf(stats.rpg.xp);
  stats.rpg.xp += xp;
  const level = levelOf(stats.rpg.xp);
  if (level > before) {
    const had = stats.rpg.examSeen, exam = examFor(stats.rpg), gift = levelReward(stats.rpg, before, level);
    systemNotice("Level up!", `You are now level ${level}. ${gift}.`);
    if (exam && had !== exam) { stats.rpg.examSeen = exam; systemNotice("Rank exam open", `Prove you are rank ${exam} in the Adventure camp.`); }
  }
}
const dayKey = (ago) => { const d = new Date(); d.setDate(d.getDate() - ago); return d.toLocaleDateString("sv-SE"); };
function streak() {
  // Los días salvados con un amuleto no suman, pero tampoco cortan la racha.
  const set = new Set(stats.days), frozen = new Set(stats.rpg.frozen); let n = 0;
  for (let i = set.has(today()) ? 0 : 1; set.has(dayKey(i)) || frozen.has(dayKey(i)); i++) if (set.has(dayKey(i))) n++;
  return n;
}
/** Pide ejercicios nuevos en segundo plano; si no se puede, la app sigue con los que tiene. */
async function forgeExercises() {
  if (mode !== "cloud") return;
  const mine = stats, fresh = await refill(mine, today(), store.makeExercises);
  if (!fresh.length || mine !== stats) return;
  store.saveStats(stats);
  toast(`✨ ${fresh.length} new exercises made for you: ${[...new Set(fresh.map((e) => e.topic))].join(", ")}`);
  if (/^(#\/hoy)?$/.test(location.hash)) route();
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
  $app.innerHTML = `<p class="muted center">Loading…</p>`;
  try {
    const r = await store.init();
    mode = r.mode;
    if (mode === "cloud" && !r.user) return renderLogin();
    await enter();
  } catch (e) {
    console.error(e);
    $app.innerHTML = `<div class="card"><h2>Could not start</h2><p>${esc(e.message)}</p></div>`;
  }
}
/** Con sesión iniciada: si el email está aprobado se entra; si no, a la sala de espera. */
async function enter(hash) {
  if (mode === "cloud" && !(await store.isApproved())) return renderWaiting();
  await loadData();
  if (hash) location.hash = hash;
  route();
  checkRequests();
}
let admin = false;
/** Para el administrador: marca Settings cuando hay alguien esperando. */
async function checkRequests() {
  admin = await store.isAdmin();
  if (!admin) return mark(0);
  if (location.hash.startsWith("#/ajustes")) renderPeople();
  try {
    const waiting = (await store.listPeople()).filter((p) => p.status === "pending").length;
    mark(waiting);
    if (waiting) toast(`🔔 ${waiting} waiting for your approval (Settings)`);
  } catch (e) { console.error(e); }
}
const mark = (n) => document.querySelector('#nav a[href="#/ajustes"]').classList.toggle("alert", n > 0);

function renderWaiting() {
  document.getElementById("nav").hidden = true;
  $app.innerHTML = `
    <div class="card narrow center login">
      ${sprite("ui_home", 96, "pulse")}
      <h2>Waiting for approval</h2>
      <p>You signed in as <b>${esc(store.currentUser().email)}</b>.</p>
      <p class="muted">The owner has to let you in. Come back later.</p>
      <p><button class="btn primary" id="again">Check again</button></p>
      <p><button class="btn ghost" id="out">Use another account</button></p>
    </div>`;
  document.getElementById("again").onclick = async () => {
    if (await store.isApproved()) await enter("#/hoy"); else toast("Not approved yet");
  };
  document.getElementById("out").onclick = async () => { await store.signOut(); renderLogin(); };
}

async function renderPeople() {
  const box = document.getElementById("people");
  if (!box) return;
  box.hidden = false;
  let people;
  try { people = await store.listPeople(); } catch (e) { box.innerHTML = `<h3>People</h3><p class="error">${esc(e.message)}</p>`; return; }
  const row = (p, buttons) => `<li><span>${esc(p.email)}</span> <span class="row">${buttons}</span></li>`;
  const btn = (p, allow, label, cls) => `<button class="btn ${cls}" data-email="${esc(p.email)}" data-allow="${allow ? 1 : 0}">${label}</button>`;
  const group = (title, list, buttons) => list.length ? `<h4>${title}</h4><ul class="people">${list.map((p) => row(p, buttons(p))).join("")}</ul>` : "";
  const of = (s) => people.filter((p) => p.status === s);
  box.innerHTML = `<h3>People</h3>
    ${of("pending").length ? "" : `<p class="muted">Nobody is waiting.</p>`}
    ${group("Waiting", of("pending"), (p) => btn(p, true, "Accept", "primary") + btn(p, false, "Reject", "ghost"))}
    ${group("With access", of("approved"), (p) => btn(p, false, "Remove access", "ghost"))}
    ${group("Rejected", of("rejected"), (p) => btn(p, true, "Accept", "ghost"))}`;
  mark(of("pending").length);
  box.querySelectorAll("button[data-email]").forEach((b) => (b.onclick = async () => {
    b.disabled = true;
    try { await store.setAccess(b.dataset.email, b.dataset.allow === "1"); await renderPeople(); }
    catch (e) { toast("Error: " + e.message); b.disabled = false; }
  }));
}

async function loadData() {
  [cards, stats] = await Promise.all([store.listCards(), store.getStats()]);
  ensureRpg(stats); mount(stats);
  if (protectStreak(stats, dayKey)) { store.saveStats(stats); toast("🧿 Your amulet saved yesterday's streak"); }
  document.getElementById("nav").hidden = false;
  document.getElementById("mode-badge").textContent = mode === "cloud" ? "☁️ Synced" : "💾 Local mode";
}

function renderLogin() {
  document.getElementById("nav").hidden = true;
  $app.innerHTML = `
    <div class="card narrow center login">
      ${sprite("ui_home", 96, "pulse")}
      <h2>Dungeon of Tongues</h2>
      <p class="muted">The portal only opens for authorised accounts.</p>
      ${store.hasGoogle() ? `<p><button class="btn primary" type="button" id="google">Continue with Google</button></p><p class="muted">or with email and password</p>` : ""}
      <form id="login">
        <label>Email <input name="email" type="email" required autocomplete="username"></label>
        <label>Password <input name="password" type="password" required autocomplete="current-password"></label>
        <button class="btn ${store.hasGoogle() ? "" : "primary"}" type="submit">Enter the portal</button>
        <p id="login-err" class="error">${esc(store.loginError())}</p>
      </form>
    </div>`;
  const google = document.getElementById("google");
  if (google) google.onclick = () => store.signInWithGoogle().catch((err) => { document.getElementById("login-err").textContent = "Could not sign in: " + err.message; });
  document.getElementById("login").onsubmit = async (e) => {
    e.preventDefault();
    const f = new FormData(e.target);
    try {
      await store.signIn(f.get("email"), f.get("password"));
      await enter("#/hoy");
    } catch (err) {
      document.getElementById("login-err").textContent = "Could not sign in: " + err.message;
    }
  };
}

const routes = {
  hoy: renderHome, tarjetas: renderCards, practicar: renderPractice, hablar: renderTalk,
  leer: () => renderStories(adventureCtx), progreso: renderProgress, ajustes: renderSettings,
  lecciones: renderLessons, aventura: () => renderAdventure(adventureCtx), mazmorras: () => renderAdventure(adventureCtx), nivel: () => renderPlacement(adventureCtx), arena: () => renderArena(adventureCtx), mundo: () => renderWorld(adventureCtx),
};
function route() {
  if (window.speechSynthesis) speechSynthesis.cancel();
  stopLive(); closeWord();
  const name = (location.hash.replace("#/", "") || "hoy").split("?")[0];
  document.querySelectorAll("#nav a").forEach((a) => a.classList.toggle("active", a.getAttribute("href") === "#/" + (["mundo", "mazmorras", "arena"].includes(name) ? "aventura" : name)));
  if (!(name === "aventura" && location.hash.includes("sala=1"))) music.stop();
  (routes[name] || renderHome)();
  window.scrollTo(0, 0);
}
window.addEventListener("hashchange", () => { if (!document.getElementById("nav").hidden) route(); });
// Si se pulsa un enlace al mismo hash en el que ya estamos, volver a pintar la vista.
document.addEventListener("click", (e) => {
  const a = e.target.closest('a[href^="#/"]');
  if (a && a.getAttribute("href") === location.hash) { e.preventDefault(); route(); }
});

// Explicación en inglés, con la española plegada como ayuda.
function explain(ex) {
  const en = EXPLAIN_EN[ex.id] || ex.en;
  return !en ? `<p class="explain">${esc(ex.explain)}</p>` : `<p class="explain">${esc(en)}</p>${ex.explain ? `<details class="es" ${["A1", "A2"].includes(englishLevel(stats)) ? "open" : ""}><summary>🇪🇸 En español</summary><p>${esc(ex.explain)}</p></details>` : ""}`;
}
// Palabras para el juego: las tarjetas propias y, si hay pocas, las de los mazos incluidos.
function gameWords() {
  const now = new Date(), mine = cards.map((c) => ({ id: c.id, front: c.front, back: c.back, example: c.example || "", due: new Date(c.due) <= now }));
  if (mine.length >= 12) return mine;
  const have = new Set(mine.map((c) => c.front.toLowerCase()));
  return [...mine, ...near(Object.keys(BUILTIN_DECKS).map((name) => ({ name, level: deckLevel(name) })), englishLevel(stats)).flatMap((d) => BUILTIN_DECKS[d.name]).filter(([f]) => !have.has(f.toLowerCase())).map(([front, back, example]) => ({ front, back, example, due: false }))];
}
/** Una palabra usada en el juego cuenta como repaso de su tarjeta (r como en schedule). Devuelve cómo deshacer un fallo. */
function reviewWord(word, r) {
  const c = word.id && cards.find((x) => x.id === word.id);
  if (!c || (r && new Date(c.due) > new Date())) return null; // acertarla antes de tiempo no la aleja
  const undo = undoable(c);
  persist([schedule(c, r)]);
  return undo;
}
/** Otra palabra con el mismo significado vale, pero la de la tarjeta no ha salido: vuelve pronto (r = 1). */
function undoable(c) {
  const { ease, interval_days, reps, due } = c;
  return () => persist([schedule(Object.assign(c, { ease, interval_days, reps, due }), 1)]);
}
const allWords = () => [...cards, ...Object.values(BUILTIN_DECKS).flat().map(([front, back]) => ({ front, back }))];
/** Respuestas que valen además de la del ejercicio o la tarjeta, sin gastar IA. */
const alsoRight = ({ ex, word }) => (ex ? accepted(stats, ex.id) : [...sameMeaning(word, allWords()), ...accepted(stats, cardKey(word))]);

// Lo que el modo aventura y las historias necesitan de la app.
const adventureCtx = {
  app: $app, esc, check, fmtPrompt, recordAnswer, alsoRight, reviewed: (key, input) => reviewed(stats, key, input),
  reviewBox: (box, opts) => reviewBox(box, { stats, save: () => store.saveStats(stats), ask: mode === "cloud" ? store.reviewAnswer : null, ...opts }),
  get typeLabel() { return TYPE_LABEL; },
  getStats: () => stats, save: () => store.saveStats(stats),
  explain, blank, attachMic, stopMic, today, toast, words: gameWords, judge: store.judgeSentence, story: store.storyAI, npc: store.npcTalk,
  reviewWord, addXp, progress, forgeExercises,
  lessonFor: (e) => LESSONS.find((l) => l.topics[0] === e.topic),
};

// Tocar una palabra desconocida en cualquier texto la busca y permite guardarla.
installLookup({
  translate: store.translateWord,
  define: (items) => store.defineWords(items, englishLevel(stats)),
  findCard: (front) => cards.find((c) => c.front.toLowerCase() === front.toLowerCase()),
  addCard: (f) => persist([store.newCard({ deck: "New words", ...f })]),
});

// ---------------------------------------------------------------- HOY
function renderHome() {
  const due = dueCards().length;
  const level = englishLevel(stats), prompts = ["A1", "A2", "B1"].includes(level) ? PROMPTS_EASY : WRITING_PROMPTS, prompt = prompts[dayIndex() % prompts.length];
  const weak = weaknessTable(stats.topics).filter((x) => x.status === "weak" || x.status === "mid");
  const goal = stats.goal || 20, done = todayCount();
  forgeExercises();
  const missions = dailyMissions(stats, today()), week = Math.min(WEEK.days, weekDays(stats, today()));
  $app.innerHTML = `
    ${heroBanner(stats)}
    ${levelNote()}
    <section class="card quest">
      <h3>Daily quest${done >= goal ? ` <span class="done">Complete</span>` : ""}</h3>
      <div class="quest-row"><span>Answer ${goal} questions</span><b>${Math.min(done, goal)}/${goal}</b></div>
      <div class="bar"><i style="width:${Math.min(100, (done / goal) * 100)}%"></i></div>
      <p class="muted">Reward: +${QUEST_XP} XP. Streak: ${streak()} ${streak() === 1 ? "day" : "days"}.</p>
      <h3>Today's missions</h3>
      ${missions.map((m) => { const { n, href, text } = MISSIONS[m.id], ok = m.got >= n; return `<a class="quest-row mission ${ok ? "done" : ""}" href="${typeof href === "string" ? href : href(m)}"><span>${ok ? "✔" : "◇"} ${esc(text(m))}</span><b>${m.got}/${n}</b></a>`; }).join("")}
      <p class="muted">Each one: +${MISSION_REWARD.xp} XP and ${MISSION_REWARD.shards} rune shards. New missions every day.</p>
      <div class="quest-row"><span>Weekly raid: practise on ${WEEK.days} days</span><b>${week}/${WEEK.days}</b></div>
      <div class="bar"><i style="width:${(week / WEEK.days) * 100}%"></i></div>
    </section>
    <h2>Choose a portal</h2>
    <div class="tiles">
      <a class="tile" href="#/practicar?cat=vocab&mode=flip&deck=__due">${sprite("ui_cards", 64)}<b>Review cards</b><span>${due} due</span></a>
      ${unseen(stats).length ? `<a class="tile" href="#/practicar?cat=fresh">${sprite("scroll", 64)}<b>Fresh exercises</b><span>${unseen(stats).length} made for your weak spots</span></a>` : ""}
      ${weak.length ? `<a class="tile warn" href="#/practicar?cat=weak">${sprite("ui_mistakes", 64)}<b>Train my weak spots</b><span>${esc(weak.slice(0, 3).map((x) => x.name).join(", "))}</span></a>` : ""}
      <a class="tile" href="#/practicar?cat=grammar">${sprite("ui_grammar", 64)}<b>Grammar</b><span>${esc(topicsNear(EXERCISES.filter((e) => e.cat === "grammar" && e.level === level), level).slice(0, 3).join(", "))}…</span></a>
      <a class="tile" href="#/lecciones">${sprite("ui_lessons", 64)}<b>Grammar lessons</b><span>${lessonsHint()}</span></a>
      <a class="tile" href="#/practicar?cat=uoe">${sprite("ui_uoe", 64)}<b>Use of English</b><span>${esc(topicsNear(EXERCISES.filter((e) => e.cat === "uoe"), level).slice(0, 3).join(", "))}…</span></a>
      <a class="tile" href="#/practicar?cat=vocab">${sprite("ui_vocab", 64)}<b>Vocabulary</b><span>Type it, multiple choice, pairs</span></a>
      ${stats.mistakes.length ? `<a class="tile warn" href="#/practicar?cat=mistakes">${sprite("ui_mistakes", 64)}<b>Fix my mistakes</b><span>${stats.mistakes.length} exercises</span></a>` : ""}
      <a class="tile" href="#/mundo">${sprite("ui_home", 64)}<b>Vell</b><span>The town, and one mission a day</span></a>
      <a class="tile" href="#/hablar">${sprite("ui_talk", 64)}<b>Talk to the tutor</b><span>Interview, meeting, small talk…</span></a>
      <a class="tile" href="#/leer">${sprite("ui_read", 64)}<b>Stories</b><span>Read, choose, survive</span></a>
    </div>
    <div class="card">
      <h3>Writing challenge</h3>
      <p>${esc(prompt)}</p>
      <p class="muted">Write it and take it to your next class so your teacher can correct it.</p>
    </div>`;
}

// ---------------------------------------------------------------- TARJETAS
function renderCards() {
  const ds = decks();
  const byDeck = Object.fromEntries(ds.map((d) => [d, cards.filter((c) => c.deck === d)]));
  $app.innerHTML = `
    <h2>My cards <span class="muted">(${cards.length})</span></h2>
    <div class="card">
      <h3>New card</h3>
      <form id="add" class="form-grid">
        <label>English <input name="front" required placeholder="to tackle"></label>
        <label>Meaning <input name="back" placeholder="Leave it empty to look it up"></label>
        <label class="wide">Example (optional) <input name="example" placeholder="We need to tackle this issue now."></label>
        <label>Deck <input name="deck" list="decklist" value="${esc(ds[0] || "General")}"></label>
        <datalist id="decklist">${ds.map((d) => `<option value="${esc(d)}">`).join("")}</datalist>
        <button class="btn primary" type="submit">Add</button>
        <p class="wide muted" id="add-msg" role="status">Don't know what a word means? Leave the meaning empty and the app finds it for you.</p>
      </form>
      <details>
        <summary>Add many at once</summary>
        <p class="muted">One per line: <code>English ; meaning ; example</code> (the example is optional). Lines with only the word are looked up for you, up to 20 at a time. You can also paste tab-separated rows from Excel.</p>
        <textarea id="bulk" rows="6" placeholder="to mull over ; reflexionar ; I need to mull it over."></textarea>
        <label>Deck <input id="bulk-deck" list="decklist" value="${esc(ds[0] || "General")}"></label>
        <button class="btn" id="bulk-btn">Add all</button>
      </details>
    </div>

    ${ds.length ? "" : `<p class="muted">You have no cards yet. Create some, or add one of the decks below.</p>`}
    ${ds.map((d) => `
      <details class="card deck">
        <summary><b>${esc(d)}</b> <span class="muted">${byDeck[d].length} cards · ${byDeck[d].filter((c) => new Date(c.due) <= new Date()).length} due</span>
          <a class="btn small" href="#/practicar?cat=vocab&deck=${encodeURIComponent(d)}">Practise</a></summary>
        <table class="cards">
          ${byDeck[d].map((c) => `<tr data-id="${c.id}">
            <td><b>${esc(c.front)}</b></td><td>${esc(c.back)}</td><td class="muted">${esc(c.example)}</td>
            <td class="actions"><button class="icon" data-edit="${c.id}" title="Edit">✏️</button><button class="icon" data-del="${c.id}" title="Delete">🗑️</button></td></tr>`).join("")}
        </table>
      </details>`).join("")}

    <h3>Built-in decks</h3>
    <p class="muted">Add them to your cards so they enter spaced repetition, or practise them directly.</p>
    <div class="tiles">
      ${Object.entries(BUILTIN_DECKS).map(([name, list]) => `
        <div class="tile static"><b>${esc(name)}</b><span>${list.length} words</span>
          <div class="row"><button class="btn small" data-import="${esc(name)}">Add to my cards</button>
          <a class="btn small ghost" href="#/practicar?cat=vocab&deck=${encodeURIComponent("📚 " + name)}">Practise</a></div></div>`).join("")}
    </div>`;

  document.getElementById("add").onsubmit = async (e) => {
    e.preventDefault();
    let f = Object.fromEntries(new FormData(e.target));
    const btn = e.target.querySelector("[type=submit]"), typed = f.front.trim();
    if (!f.back.trim()) {
      btn.disabled = true; btn.textContent = "Looking it up…";
      try { [f] = await withMeanings([f]); } catch (err) {
        btn.disabled = false; btn.textContent = "Add";
        document.getElementById("add-msg").textContent = `Couldn't look it up: ${err.message}. You can write the meaning yourself.`;
        return;
      }
    }
    await persist([store.newCard(f)]);
    if (!btn.isConnected) return toast("Card added");
    renderCards();
    document.getElementById("add-msg").innerHTML = `✅ Added <b>${esc(f.front)}</b>: ${esc(f.back)}${f.front !== typed ? ` <span class="muted">(you wrote “${esc(typed)}”)</span>` : ""}`;
    document.querySelector("#add [name=front]").focus();
  };
  document.getElementById("bulk-btn").onclick = async (e) => {
    const deck = document.getElementById("bulk-deck").value || "General", btn = e.target;
    let list = document.getElementById("bulk").value.split("\n").map((l) => l.split(/\t|;/).map((s) => s.trim()))
      .filter((p) => p[0]).map(([front, back = "", example = ""]) => ({ deck, front, back, example }));
    if (!list.length) return toast("No valid lines found");
    if (list.filter((f) => !f.back).length > 20) return toast("Up to 20 words without a meaning at a time");
    btn.disabled = true; btn.textContent = "Adding…";
    try { list = await withMeanings(list); } catch (err) { btn.disabled = false; btn.textContent = "Add all"; return toast(`Couldn't look them up: ${err.message}`); }
    await persist(list.map(store.newCard)); toast(`${list.length} cards added`);
    if (btn.isConnected) renderCards();
  };
  $app.querySelectorAll("[data-import]").forEach((b) => (b.onclick = async () => {
    const name = b.dataset.import;
    const existing = new Set(cards.filter((c) => c.deck === name).map((c) => c.front));
    const list = BUILTIN_DECKS[name].filter(([f]) => !existing.has(f)).map(([front, back, example]) => store.newCard({ deck: name, front, back, example }));
    if (!list.length) return toast("You already have this deck");
    await persist(list); toast(`Deck added (${list.length})`); renderCards();
  }));
  $app.querySelectorAll("[data-del]").forEach((b) => (b.onclick = async (e) => {
    e.preventDefault();
    const id = b.dataset.del;
    await store.deleteCards([id]); cards = cards.filter((c) => c.id !== id);
    b.closest("tr").remove(); toast("Card deleted");
  }));
  $app.querySelectorAll("[data-edit]").forEach((b) => (b.onclick = (e) => {
    e.preventDefault();
    const c = cards.find((x) => x.id === b.dataset.edit);
    const tr = b.closest("tr");
    tr.innerHTML = `<td><input value="${esc(c.front)}" data-f="front"></td><td><input value="${esc(c.back)}" data-f="back"></td>
      <td><input value="${esc(c.example)}" data-f="example"><input value="${esc(c.deck)}" data-f="deck" title="Deck"></td>
      <td class="actions"><button class="icon" data-save>💾</button></td>`;
    tr.querySelector("[data-save]").onclick = async () => {
      tr.querySelectorAll("[data-f]").forEach((i) => (c[i.dataset.f] = i.value.trim()));
      await persist([c]); toast("Saved"); renderCards();
    };
  }));
}

/** Rellena con la IA las tarjetas sin significado. Si no encuentra alguna, no se guarda ninguna. */
async function withMeanings(list) {
  const empty = list.filter((f) => !f.back.trim());
  if (!empty.length) return list;
  const found = await store.defineWords(empty.map((f) => ({ word: f.front, sentence: f.example })), englishLevel(stats));
  const bad = empty.filter((_, i) => !found[i].es).map((f) => f.front);
  if (bad.length) throw new Error(`no meaning found for “${bad.join("”, “")}”`);
  return list.map((f) => { const r = found[empty.indexOf(f)]; return r ? { ...f, front: r.base || f.front, back: r.es, example: f.example || r.example } : f; });
}

async function persist(list) {
  try {
    await store.saveCards(list);
    for (const c of list) { const i = cards.findIndex((x) => x.id === c.id); if (i >= 0) cards[i] = c; else cards.push(c); }
  } catch (e) { toast("Could not save: " + e.message); throw e; }
}

// ---------------------------------------------------------------- PRACTICAR
/** n ejercicios al azar de tu nivel; si no llegan, se completan con los más cercanos. */
function forLevel(list, n) {
  const mine = LEVELS.indexOf(englishLevel(stats)), far = (e) => Math.abs(LEVELS.indexOf(e.level) - mine);
  return shuffle(shuffle(list).sort((a, b) => far(a) - far(b)).slice(0, n));
}
function params() { return Object.fromEntries(new URLSearchParams(location.hash.split("?")[1] || "")); }

function renderPractice() {
  const p = params();
  if (p.lesson && lessonById(p.lesson)) {
    const l = lessonById(p.lesson);
    return startExercises(forLevel(EXERCISES.filter((e) => l.topics.includes(e.topic)), 10), { cat: "lesson", hard: false, title: l.title });
  }
  if (p.cat === "fresh") return startExercises(shuffle(unseen(stats)).slice(0, 10), { cat: "fresh", hard: false, title: "Fresh exercises" });
  if (p.topic) return startExercises(forLevel(EXERCISES.filter((e) => e.topic === p.topic), 10), { cat: "topic", hard: false, title: p.topic });
  if (p.cat === "weak") {
    const topics = weakTopics(stats.topics, Math.random, topicsNear(EXERCISES, englishLevel(stats))).slice(0, 4);
    return startExercises(shuffle(topics.flatMap((t) => forLevel(EXERCISES.filter((e) => e.topic === t), 3))).slice(0, 10), { cat: "weak", hard: false, title: "My weak spots" });
  }
  if (p.cat === "order") return startExercises(forLevel(EXERCISES.filter(canScramble), 10), { cat: "order", hard: false, order: true, title: SKILLS.order });
  if (p.cat === "mistakes") return startExercises(EXERCISES.filter((e) => stats.mistakes.includes(e.id)), { cat: "mistakes", hard: false, title: "Fix my mistakes" });
  if (p.cat === "vocab" && p.deck && p.mode) return startVocab(p.deck, p.mode, p.dir || "en-es", p.sent ? p.sent === "1" : sentencesPref());
  const cat = p.cat || "vocab";
  const tabs = Object.entries(CATEGORIES).map(([k, v]) => `<a class="tab ${k === cat ? "active" : ""}" href="#/practicar?cat=${k}">${v}</a>`).join("");

  if (cat === "vocab") {
    const options = [
      `<option value="__due">⏰ Cards due for review (${dueCards().length})</option>`,
      `<option value="__all">All my cards (${cards.length})</option>`,
      ...decks().map((d) => `<option ${p.deck === d ? "selected" : ""}>${esc(d)}</option>`),
      ...Object.keys(BUILTIN_DECKS).map((d) => `<option ${p.deck === "📚 " + d ? "selected" : ""}>📚 ${esc(d)}</option>`),
    ].join("");
    $app.innerHTML = `<div class="tabs">${tabs}</div>
      <div class="card">
        <label>Deck <select id="deck">${options}</select></label>
        <h3>Choose a game</h3>
        <div class="tiles">
          <button class="tile" data-mode="flip">${sprite("ui_cards", 64)}<b>Flashcards</b><span>Flip, rate and write a sentence. Spaced repetition.</span></button>
          <button class="tile" data-mode="type">${sprite("ui_type", 64)}<b>Type the word</b><span>You see the meaning and an example; you type the English. (Hard)</span></button>
          <button class="tile" data-mode="mc">${sprite("ui_vocab", 64)}<b>Multiple choice</b><span>Choose the right meaning. (Medium)</span></button>
          <button class="tile" data-mode="match">${sprite("ui_match", 64)}<b>Pairs</b><span>Match English and Spanish against the clock.</span></button>
        </div>
        <label class="inline"><input type="checkbox" id="rev"> Reverse (Spanish → English) in flashcards and multiple choice</label>
        <label class="inline"><input type="checkbox" id="sent" ${sentencesPref() ? "checked" : ""}> ✍️ Flashcards: write or dictate a sentence with each word (the AI corrects them at the end)</label>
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
  const level = englishLevel(stats), count = (l) => pool.filter((e) => e.level === l).length;
  $app.innerHTML = `<div class="tabs">${tabs}</div>
    <div class="card">
      <div class="form-grid">
        <label>Level <select id="level">${LEVELS.filter(count).map((l) => `<option value="${l}" ${l === level ? "selected" : ""}>${l} · ${LEVEL_INFO[l].name}${l === level && hasLevel(stats) ? " (your level)" : ""}</option>`).join("")}<option value="">All levels</option></select></label>
        <label>Topic <select id="topic"></select></label>
        <label>Questions <select id="n"><option>10</option><option>5</option><option>20</option></select></label>
      </div>
      <label class="inline"><input type="checkbox" id="hard"> Hard mode: no options, type everything</label>
      <button class="btn primary" id="go">Start</button>
      <p class="muted" id="count" role="status"></p>
    </div>
    ${cat === "grammar" ? `<div class="card"><h3>Not sure about a topic?</h3><p>Read the explanation before you practise.</p><a class="btn" href="#/lecciones">See grammar lessons</a></div>` : ""}`;
  const lvSel = document.getElementById("level"), tpSel = document.getElementById("topic");
  const chosen = () => pool.filter((e) => (!lvSel.value || e.level === lvSel.value) && (!tpSel.value || e.topic === tpSel.value));
  const showCount = () => { document.getElementById("count").textContent = `${chosen().length} exercises available.`; };
  const fillTopics = () => {
    const had = tpSel.value, topics = [...new Set(pool.filter((e) => !lvSel.value || e.level === lvSel.value).map((e) => e.topic))].sort();
    tpSel.innerHTML = `<option value="">All topics</option>${topics.map((t) => `<option ${t === had ? "selected" : ""}>${esc(t)}</option>`).join("")}`;
    showCount();
  };
  lvSel.onchange = fillTopics; tpSel.onchange = showCount; fillTopics();
  document.getElementById("go").onclick = () => {
    const n = +document.getElementById("n").value, list = shuffle(chosen()).slice(0, n);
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
      <div class="session-head"><a href="#/practicar" class="muted">✕ Exit</a><span>${esc(title)}</span><span>${i + 1}/${items.length}</span></div>
      <div class="bar"><i style="width:${(i / items.length) * 100}%"></i></div>
      <div class="card q">${it.tag ? `<span class="tag">${esc(it.tag)}</span>` : ""}<div class="prompt">${it.prompt}</div><div id="ans"></div><div id="fb"></div></div></div>`;
    const ans = document.getElementById("ans"), fb = document.getElementById("fb");
    const finish = (result, input, alt = false) => {
      const good = result !== "no";
      if (good) ok++; else wrong.push(it);
      const overturn = it.onResult?.(good, alt);
      const extra = alt ? `<div>“${esc(input)}” is right too.</div>` : good ? "" : `<div class="muted">Your answer: ${esc(input)}</div>`;
      fb.innerHTML = `<div class="feedback ${good ? "good" : "bad"}">
        <span id="verdict">${result === "ok" ? "✅ Correct!" : result === "almost" ? "🟡 Almost: check the spelling." : "❌ Not quite."}</span> <span class="xp-gain">+${xpFor(it.ex, good)} XP</span>
        <div>Answer: <b>${esc(it.answers[0])}</b></div>${extra}${it.ex ? explain(it.ex) : ""}<div id="second"></div>
        ${!good && it.lesson ? `<p><a href="#/lecciones?id=${it.lesson.id}" target="_blank" rel="noopener">📖 Lesson: ${esc(it.lesson.title)}</a></p>` : ""}
        <button class="btn primary" id="next">Next ↵</button></div>`;
      const nb = document.getElementById("next"); nb.focus();
      nb.onclick = () => { i++; next(); };
      if (!good && it.about) adventureCtx.reviewBox(document.getElementById("second"), {
        ...it.about, input, onValid: (live) => {
          ok++; wrong.splice(wrong.indexOf(it), 1); overturn?.();
          if (!live) return toast(`“${input}” was right too: points returned`);
          fb.firstElementChild.classList.replace("bad", "good");
          fb.querySelector("#verdict").textContent = "✅ Your answer counts.";
          fb.querySelector(".xp-gain").textContent = `+${xpFor(it.ex, true)} XP`;
        },
      });
    };
    if (it.scramble) scrambleBody(ans, it.scramble, esc, (good, said) => { const alt = !good && !!reviewed(stats, `s:${it.ex.id}`, said)?.valid; finish(good || alt ? "ok" : "no", said, alt); });
    else if (it.options) {
      ans.innerHTML = `<div class="options">${it.options.map((o) => `<button class="opt">${esc(o)}</button>`).join("")}</div>`;
      ans.querySelectorAll(".opt").forEach((b) => (b.onclick = () => {
        ans.querySelectorAll(".opt").forEach((x) => { x.disabled = true; if (it.answers.includes(x.textContent)) x.classList.add("right"); });
        const main = it.answers.includes(b.textContent), alt = !main && !!it.about && check(b.textContent, alsoRight(it.about)) === "ok";
        b.classList.add(main || alt ? "right" : "wrong");
        finish(main || alt ? "ok" : "no", b.textContent, alt);
      }));
    } else {
      typeBody(ans, { label: "Check", start: startOf(it.ex) }, (text, inp) => {
        let r = check(text, it.answers, it.checkOpts), alt = false;
        if (r === "no" && it.about) { r = check(text, alsoRight(it.about), it.checkOpts); alt = r !== "no"; }
        inp.classList.add(r === "no" ? "wrong" : "right");
        finish(r, text, alt);
      });
    }
  };
  const summary = () => {
    onDone?.();
    const pct = items.length ? Math.round((ok / items.length) * 100) : 0;
    $app.innerHTML = `<div class="card center">
      <h2>${pct >= 80 ? "🎉" : pct >= 50 ? "👍" : "💪"} ${ok}/${items.length} correct</h2>
      <p class="muted">${pct}% accuracy</p>
      ${wrong.length ? `<h3>To review</h3><ul class="review">${wrong.map((w) => `<li>${w.prompt || esc(w.tag)}<br><b>${esc(w.answers[0])}</b></li>`).join("")}</ul>` : ""}
      <a class="btn primary" href="#/practicar">Another round</a> <a class="btn ghost" href="#/hoy">Home</a></div>`;
    if (location.hash.includes("mode=") || location.hash.includes("cat=mistakes") || /cat=(fresh|weak|order)|topic=/.test(location.hash) || location.hash.includes("lesson=")) history.replaceState(null, "", "#/practicar");
  };
  if (!items.length) {
    $app.innerHTML = `<div class="card center"><p>There is nothing to practise here right now.</p><a class="btn" href="#/practicar">Back</a></div>`;
    return;
  }
  next();
}

function fmtPrompt(q) { return esc(q).replace(/___/g, '<span class="gap">_____</span>').replace(/\n/g, "<br>"); }
const TYPE_LABEL = { mc: "Choose the option", gap: "Fill in the gap", transform: "Rewrite using the key word (2-5 words)", wordform: "Form the right word", error: "Edit to fix the mistake" };

function startExercises(list, { cat, hard, title, order }) {
  const items = list.map((e) => (order ? orderItem(e) : {
    tag: `${e.topic} · ${e.level} · ${TYPE_LABEL[e.type]}${hard && e.type === "mc" ? " (type it)" : ""}`,
    prompt: fmtPrompt(e.q),
    options: e.type === "mc" && !hard ? shuffle(e.options) : null,
    answers: e.answer,
    ex: e, about: { ex: e },
    lesson: LESSONS.find((l) => l.topics[0] === e.topic),
    onResult: (ok) => recordAnswer(e.cat, ok, e.id, 0, hard && e.type === "mc" ? { skill: "type" } : {}),
  }));
  runSession(title, items);
}
/** Ordenar la frase de un ejercicio. Fallar aquí cuenta para la tabla, pero no deja pendiente el ejercicio original. */
function orderItem(e) {
  const q = buildScramble(e, Math.random);
  return { tag: `${e.topic} · ${e.level} · Put the sentence back together`, prompt: "", scramble: q, answers: [q.sentence], ex: e, about: { ex: e, sentence: q.sentence }, onResult: (ok) => recordAnswer(e.cat, ok, null, 0, { ex: e, skill: "order" }) };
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
  const label = deck === "__due" ? "Review" : deck === "__all" ? "All cards" : deck;
  if (!list.length) {
    $app.innerHTML = `<div class="card center"><p>${deck === "__due" ? "No cards due! Come back tomorrow or practise another deck." : "This deck is empty."}</p><a class="btn" href="#/practicar?cat=vocab">Back</a></div>`;
    return;
  }
  list = shuffle(list).slice(0, mode === "match" ? 6 : 20);
  const pool = allWords();
  const rev = dir === "es-en";
  const upd = (c, r) => {
    if (c.builtin) return null;
    const undo = undoable(c);
    schedule(c, r); store.saveCards([c]).catch((e) => toast(e.message));
    return undo;
  };
  const onResult = (c, skill) => (ok, alt) => { const overturn = recordAnswer("vocab", ok, null, 0, { skill }), undo = upd(c, !ok ? 0 : alt ? 1 : 2); return () => { overturn?.(); undo?.(); }; };

  if (mode === "flip") return flipSession(label, list, rev, upd, sentences);
  if (mode === "match") return matchGame(label, list);

  const items = list.map((c) => {
    if (mode === "type") {
      return {
        tag: "Type the word in English",
        prompt: `<b>${esc(c.back)}</b>${c.example ? `<p class="example">${blank(c.example, c.front)}</p>` : ""}`,
        answers: [c.front], checkOpts: { fuzzy: true, optionalTo: true }, about: { word: c },
        onResult: onResult(c, "recall"),
      };
    }
    const key = rev ? "front" : "back";
    const distract = shuffle(pool.filter((x) => x[key] !== c[key] && !overlaps(x.back, c.back)).map((x) => x[key]));
    const opts = shuffle([c[key], ...[...new Set(distract)].slice(0, 3)]);
    return {
      tag: rev ? "How do you say it in English?" : "What does it mean?",
      prompt: `<b class="big">${esc(rev ? c.back : c.front)}</b>${!rev && c.example ? `<p class="example">${esc(c.example)}</p>` : ""}`,
      options: opts, answers: [c[key]],
      onResult: onResult(c),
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
    rec.onerror = (ev) => { if (ev.error === "not-allowed") toast("Allow the microphone to dictate"); else if (ev.error !== "no-speech" && ev.error !== "aborted") toast("Microphone error: " + ev.error); };
    rec.onend = () => { music.hold(false); if (activeRec?.btn === btn) activeRec = null; btn.classList.remove("rec"); btn.textContent = "🎤"; };
    activeRec = { btn, stop: () => rec.stop(), cancel: () => rec.stop() }; rec.start();
    music.hold(true);
    btn.classList.add("rec"); btn.textContent = "⏹️";
  };
}
function attachRecorder(btn, ta) {
  btn.title = "Record (press again to stop)";
  const reset = () => { btn.classList.remove("rec", "busy"); btn.textContent = "🎤"; btn.disabled = false; };
  btn.onclick = async (e) => {
    e.preventDefault();
    if (activeRec?.btn === btn) return activeRec.stop();
    stopMic();
    music.hold(true); // que la música no se cuele en la grabación
    let stream;
    try { stream = await navigator.mediaDevices.getUserMedia({ audio: { echoCancellation: true, noiseSuppression: true } }); }
    catch { music.hold(false); return toast("Allow the microphone to record"); }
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
      music.hold(false);
      if (activeRec?.btn === btn) activeRec = null;
      if (cancelled) return reset();
      btn.classList.remove("rec"); btn.classList.add("busy"); btn.textContent = "⏳"; btn.disabled = true;
      try {
        const blob = new Blob(chunks, { type: rec.mimeType || mime || "audio/webm" });
        if (blob.size < 1500) throw new Error("Nothing was heard; keep recording while you speak");
        const text = await store.transcribe(blob);
        if (!text) toast("Nothing was understood; try again");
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
    $app.innerHTML = `<div class="card center"><h2>✅ Round complete</h2><p>You knew ${known} of ${list.length}.</p>
      ${written.length ? "" : `<a class="btn primary" href="#/practicar?cat=vocab">Another round</a> <a class="btn ghost" href="#/hoy">Home</a>`}</div>
      ${written.length ? `<div id="corr"></div>` : ""}`;
    if (written.length) correctionView(document.getElementById("corr"), written);
  };
  const show = () => {
    stopMic();
    if (i >= list.length) return end();
    const c = list[i];
    const front = rev ? c.back : c.front, back = rev ? c.front : c.back;
    $app.innerHTML = `<div class="session">
      <div class="session-head"><a href="#/practicar?cat=vocab" class="muted">✕ Exit</a><span>${esc(label)}</span><span>${i + 1}/${list.length}</span></div>
      <div class="bar"><i style="width:${(i / list.length) * 100}%"></i></div>
      <div class="flip" id="flip"><div class="face"><b class="big">${esc(front)}</b><p class="muted">Think of the answer, then tap to flip</p></div></div>
      ${withSentences ? `<div class="sentence">
        <label for="sent">✍️ Use <b>${esc(c.front)}</b> in a sentence of your own ${rev ? "(guess the word first)" : ""} <span class="muted">(optional, the AI corrects it at the end)</span></label>
        <div class="sentence-row"><textarea id="sent" rows="2" placeholder="Write or dictate your sentence…" autocapitalize="sentences"></textarea>
        <button class="btn mic" id="mic" title="Dictate with the microphone">🎤</button></div></div>` : ""}
      <div id="rate">${withSentences ? `<button class="btn primary" id="turn">Flip card</button>` : ""}</div></div>`;
    const flip = document.getElementById("flip");
    const ta = document.getElementById("sent");
    if (ta) { attachMic(document.getElementById("mic"), ta); document.getElementById("turn").onclick = () => reveal(); }
    const reveal = () => {
      if (flip.classList.contains("open")) return;
      flip.classList.add("open");
      flip.innerHTML = `<div class="face"><b class="big">${esc(front)}</b><hr><b>${esc(back)}</b>${c.example ? `<p class="example">${esc(c.example)}</p>` : ""}</div>`;
      document.getElementById("rate").innerHTML = `<div class="rate">
        <button class="btn bad" data-r="0">Again<small>1</small></button>
        <button class="btn" data-r="1">Hard<small>2</small></button>
        <button class="btn good" data-r="2">Good<small>3</small></button>
        <button class="btn" data-r="3">Easy<small>4</small></button></div>`;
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
const VERDICT = { correct: ["✅", "Perfect", "good"], minor: ["🟡", "Almost: small slips", "warn"], wrong: ["❌", "Needs fixing", "bad"] };
async function correctionView(box, written) {
  box.innerHTML = `<div class="card center"><h3>🤖 Checking your ${written.length} sentence${written.length > 1 ? "s" : ""}…</h3><p class="muted">This takes a few seconds.</p></div>`;
  let results;
  try {
    results = await store.correctSentences(written.map(({ word, meaning, sentence }) => ({ word, meaning, sentence })), englishLevel(stats));
  } catch (e) {
    box.innerHTML = `<div class="card"><h3>The sentences could not be checked</h3><p class="error">${esc(e.message)}</p>
      <ul class="review">${written.map((w) => `<li><b>${esc(w.word)}</b>: ${esc(w.sentence)}</li>`).join("")}</ul>
      <button class="btn primary" id="retry">Try again</button> <a class="btn ghost" href="#/practicar?cat=vocab">Another round</a></div>`;
    document.getElementById("retry").onclick = () => correctionView(box, written);
    return;
  }
  const byIndex = Object.fromEntries((results || []).map((r) => [r.index, r]));
  const okCount = written.filter((_, k) => byIndex[k]?.verdict === "correct").length;
  progress({ perfect: okCount }); store.saveStats(stats);
  box.innerHTML = `<h2>🤖 Your sentences, corrected <span class="muted">(${okCount}/${written.length} perfect)</span></h2>
    ${written.map((w, k) => {
      const r = byIndex[k];
      if (!r) return `<div class="card corr"><b>${esc(w.word)}</b><p>${esc(w.sentence)}</p><p class="muted">No correction.</p></div>`;
      const [icon, txt, cls] = VERDICT[r.verdict] || VERDICT.minor;
      const changed = r.corrected && r.corrected.trim() !== w.sentence.trim();
      return `<div class="card corr ${cls}">
        <div class="corr-head"><b>${esc(w.word)}</b> <span class="muted">${esc(w.meaning)}</span><span class="verdict">${icon} ${txt}</span></div>
        <p class="said">${changed ? `<s>${esc(w.sentence)}</s>` : esc(w.sentence)}</p>
        ${changed ? `<p class="fixed">✔️ ${esc(r.corrected)}</p>` : ""}
        ${r.meaning_ok ? "" : `<p class="error">⚠️ The word is not used with the right meaning.</p>`}
        <p class="explain">${esc(r.explanation)}</p>
        ${r.better ? `<p class="muted">💡 More natural: <i>${esc(r.better)}</i></p>` : ""}
        ${!w.card.builtin && r.meaning_ok ? `<button class="btn small" data-ex="${k}">Save as the card's example</button>` : ""}
      </div>`;
    }).join("")}
    <div class="center"><a class="btn primary" href="#/practicar?cat=vocab">Another round</a> <a class="btn ghost" href="#/hoy">Home</a></div>`;
  box.querySelectorAll("[data-ex]").forEach((b) => (b.onclick = async () => {
    const k = +b.dataset.ex, w = written[k], r = byIndex[k];
    w.card.example = (r.corrected || w.sentence).trim();
    try { await persist([w.card]); b.textContent = "✓ Saved"; b.disabled = true; } catch { /* persist ya avisa */ }
  }));
}

function matchGame(label, list) {
  const start = Date.now(); let sel = null, done = 0, errors = 0;
  const left = shuffle(list.map((c, k) => ({ k, t: c.front }))), right = shuffle(list.map((c, k) => ({ k, t: c.back })));
  $app.innerHTML = `<div class="session">
    <div class="session-head"><a href="#/practicar?cat=vocab" class="muted">✕ Exit</a><span>${esc(label)} · Pairs</span><span id="timer">0s</span></div>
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
          $app.innerHTML = `<div class="card center"><h2>🔗 Done in ${secs}s!</h2><p>${errors} mistakes.</p>
            <a class="btn primary" href="#/practicar?cat=vocab">Another round</a> <a class="btn ghost" href="#/hoy">Home</a></div>`;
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
  { id: "interview", icon: "💼", title: "Job interview", sub: "You are interviewed for a role at an international company",
    prompt: "Job interview at an international company for a role in the learner's field. You are the interviewer. Ask about their experience, strengths and weaknesses, a difficult situation they handled, and why they want the job. Ask follow-up questions." },
  { id: "client", icon: "🤝", title: "Client meeting", sub: "A client worried about project delays",
    prompt: "Video call with a client. You are the client, reviewing the progress of a project the learner is responsible for. You are polite but worried about delays and costs, and you want clear answers and next steps." },
  { id: "negotiate", icon: "📅", title: "Negotiate with your boss", sub: "You need more time or more resources",
    prompt: "One-to-one meeting. You are the learner's manager. The learner needs to negotiate a deadline extension or more resources. Be reasonable but push back a little and ask them to justify their request." },
  { id: "smalltalk", icon: "☕", title: "Small talk", sub: "Coffee break with a British colleague",
    prompt: "Coffee break small talk with a new British colleague. Chat casually about the weekend, hobbies, travel, food, and work life. Be warm and curious." },
  { id: "presentation", icon: "📊", title: "Questions after a presentation", sub: "Defend your project in front of an executive",
    prompt: "The learner has just presented a project at work. You are a senior stakeholder asking challenging but fair follow-up questions about goals, risks, budget and results." },
  { id: "free", icon: "💬", title: "Free conversation", sub: "Your day, your plans, the news",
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
    <h2>Talk to the tutor</h2>
    <p class="muted">Chat in English by typing or with the microphone 🎤. The tutor does not correct you during the conversation: at the end you get your mistakes corrected and useful vocabulary.</p>
    <div class="card">
      <div class="seg" role="radiogroup">
        <label><input type="radio" name="t-mode" value="chat" checked><span>💬 <b>Chat</b><small>You type or record, and the tutor answers in writing and out loud.</small></span></label>
        <label id="t-live" hidden><input type="radio" name="t-mode" value="live"><span>📞 <b>Call</b><small>A spoken conversation in real time, like a phone call (Gemini Live).</small></span></label>
      </div>
      <div class="form-grid">
        <label>Level ${levelPick("t-level", englishLevel(stats))}</label>
      </div>
      <label class="inline"><input type="checkbox" id="t-voice" ${localStorage.getItem("ai_talk_voice") !== "0" ? "checked" : ""}> 🔊 Read the tutor's answers aloud</label>
      <label class="inline"><input type="checkbox" id="t-words" ${dueCards().length ? "checked" : "disabled"}> 🃏 Try to make me use my words due for review (${dueCards().length})</label>
    </div>
    <h3>Choose a situation</h3>
    <div class="tiles">
      ${SCENARIOS.map((sc) => `<button class="tile" data-sc="${sc.id}">${sc.icon}<b>${esc(sc.title)}</b><span>${esc(sc.sub)}</span></button>`).join("")}
    </div>
    <div class="card">
      <h3>Or make up your own situation</h3>
      <textarea id="t-custom" rows="2" placeholder="E.g. I'm a project manager and I'm calling a supplier because an order is late.">${esc(custom)}</textarea>
      <button class="btn primary" id="t-custom-go">Start</button>
    </div>
    ${mode === "local" ? `<p class="error">The tutor needs the signed-in version (it does not work in local mode).</p>` : ""}`;
  // La opción de llamada solo aparece si la cuenta la tiene activada
  const liveOpt = document.getElementById("t-live");
  store.canCall().then((ok) => {
    if (!ok || !liveOpt.isConnected) return;
    liveOpt.hidden = false;
    if (localStorage.getItem("ai_talk_mode") === "live") liveOpt.querySelector("input").checked = true;
  });
  const start = (title, prompt) => {
    const voice = document.getElementById("t-voice").checked;
    localStorage.setItem("ai_talk_voice", voice ? "1" : "0");
    const words = document.getElementById("t-words").checked ? shuffle(dueCards()).slice(0, 8).map((c) => c.front) : [];
    const live = document.querySelector("[name=t-mode]:checked").value === "live";
    if (!liveOpt.hidden) localStorage.setItem("ai_talk_mode", live ? "live" : "chat");
    talk = { title, scenario: prompt, level: document.getElementById("t-level").value, words, voice, history: [], busy: false, isLive: live };
    if (live) return renderLive();
    renderChat(); tutorTurn();
  };
  $app.querySelectorAll("[data-sc]").forEach((b) => (b.onclick = () => {
    const sc = SCENARIOS.find((x) => x.id === b.dataset.sc); start(`${sc.icon} ${sc.title}`, sc.prompt);
  }));
  document.getElementById("t-custom-go").onclick = () => {
    const txt = document.getElementById("t-custom").value.trim();
    if (!txt) return toast("Describe the situation");
    localStorage.setItem("ai_talk_custom", txt);
    start("✏️ My situation", `Role-play this situation described by the learner (it may be in Spanish; you speak English): ${txt}`);
  };
}

function renderChat() {
  $app.innerHTML = `<div class="session chat">
    <div class="session-head"><a href="#/hablar" id="t-quit" class="muted">✕ Exit</a><span>${esc(talk.title)}</span><button class="btn small primary" id="t-end">Finish and correct</button></div>
    <div id="msgs" class="msgs"></div>
    <form id="t-form" class="chat-input">
      <textarea id="t-in" rows="2" placeholder="Write or dictate your answer… (Enter to send)" autocapitalize="sentences"></textarea>
      <button class="btn mic" id="t-mic" title="Dictate with the microphone">🎤</button>
      <button class="btn primary" id="t-send" title="Send">➤</button>
    </form>
    <p class="muted chat-hint">🎤 Press to record and press again to stop. Check the text and send it.</p></div>`;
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
  quitArmed = Date.now(); toast("Press ✕ again to leave without corrections"); return false;
}

function drawMsgs() {
  const box = document.getElementById("msgs"); if (!box) return;
  box.innerHTML = talk.history.map((t, k) => `<div class="msg ${t.role}">${esc(t.text)}${t.role === "tutor" && window.speechSynthesis && !talk.isLive ? ` <button class="icon say" data-say="${k}" title="Listen">🔊</button>` : ""}</div>`).join("")
    + (talk.busy ? `<div class="msg tutor typing">…</div>` : "")
    + (talk.error ? `<div class="msg error">${esc(talk.error)} <button class="btn small" id="t-retry">Try again</button></div>` : "");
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
  connecting: ["⏳", "Connecting…"], ready: ["🎙️", "Press the button and speak"], listening: ["🔴", "Listening… press again when you finish"],
  thinking: ["💭", "The tutor is thinking…"], speaking: ["🔊", "The tutor is speaking (press to interrupt)"],
};
function renderLive() {
  const t = talk;
  $app.innerHTML = `<div class="session chat live">
    <div class="session-head"><a href="#/hablar" id="t-quit" class="muted">✕ Exit</a><span>📞 ${esc(t.title)}</span><button class="btn small primary" id="t-end">Hang up and correct</button></div>
    <div class="live-box">
      <button class="live-btn" id="live-btn" disabled>⏳</button>
      <p id="live-state" class="muted">Connecting…</p>
      <label class="inline small"><input type="checkbox" id="live-subs" checked> Show subtitles</label>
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
          stateEl.textContent = reason ? `The call was cut off: ${reason}` : "Call ended";
          btn.disabled = true; btn.textContent = "📴";
        },
      });
      if (talk !== t) return stopLive();
      liveCall.greet(); setState("thinking");
    } catch (e) {
      if (talk !== t) return;
      stopLive();
      stateEl.innerHTML = `<span class="error">${esc(e?.name === "NotAllowedError" ? "Allow the microphone to make the call" : e.message || String(e))}</span>`;
      btn.textContent = "📴";
    }
  })();
}

async function endTalk() {
  stopMic(); stopLive(); if (window.speechSynthesis) speechSynthesis.cancel();
  if (!talk.history.some((t) => t.role === "user")) { talk = null; return renderTalk(); }
  const t = talk; t.ended = true;
  $app.innerHTML = `<div class="card center"><h3>🤖 Reviewing your conversation…</h3><p class="muted">This takes a few seconds.</p></div>`;
  let fb;
  try { fb = await store.tutor({ action: "feedback", scenario: t.scenario, level: t.level, history: t.history }); }
  catch (e) {
    $app.innerHTML = `<div class="card"><h3>The conversation could not be reviewed</h3><p class="error">${esc(e.message)}</p>
      <button class="btn primary" id="t-again">Try again</button> <button class="btn ghost" id="t-back">Back to the conversation</button></div>`;
    document.getElementById("t-again").onclick = () => endTalk();
    document.getElementById("t-back").onclick = () => { t.ended = false; renderChat(); };
    return;
  }
  const d = today(); if (!stats.days.includes(d)) { stats.days.push(d); store.saveStats(stats); }
  const said = t.history.filter((x) => x.role === "user").length;
  $app.innerHTML = `
    <h2>Your conversation: ${esc(t.title)}</h2>
    <div class="card"><p>${esc(fb.summary)}</p><p class="muted">You spoke ${said} time${said === 1 ? "" : "s"} · ${fb.mistakes.length} thing${fb.mistakes.length === 1 ? "" : "s"} to improve</p></div>
    ${fb.mistakes.length ? `<h3>Corrections</h3>${fb.mistakes.map((m) => `<div class="card corr warn">
      <p class="said"><s>${esc(m.original)}</s></p><p class="fixed">✔️ ${esc(m.corrected)}</p><p class="explain">${esc(m.explanation)}</p></div>`).join("")}`
      : `<div class="card corr good"><p>✅ No notable mistakes! Try ${nextLevel(t.level) ? `level ${nextLevel(t.level)} or ` : ""}a harder situation.</p></div>`}
    ${fb.vocabulary.length ? `<h3>📚 Useful vocabulary</h3>
      <div class="card"><table class="cards">${fb.vocabulary.map((v, k) => `<tr><td><b>${esc(v.english)}</b></td><td>${esc(v.spanish)}</td><td class="muted">${esc(v.example)}</td>
        <td class="actions"><button class="btn small" data-add="${k}">➕ Card</button></td></tr>`).join("")}</table>
        <button class="btn" id="t-addall">Add all to the "Conversation" deck</button></div>` : ""}
    <details class="card"><summary>See the full conversation</summary>
      <div class="msgs static">${t.history.map((x) => `<div class="msg ${x.role}">${esc(x.text)}</div>`).join("")}</div></details>
    <div class="center"><a class="btn primary" href="#/hablar">New conversation</a> <a class="btn ghost" href="#/hoy">Home</a></div>`;
  talk = null;
  const addVocab = async (list, btns) => {
    const existing = new Set(cards.map((c) => c.front.toLowerCase()));
    const fresh = list.filter((v) => !existing.has(v.english.toLowerCase()));
    if (fresh.length) await persist(fresh.map((v) => store.newCard({ deck: "Conversation", front: v.english, back: v.spanish, example: v.example })));
    btns.forEach((b) => { b.disabled = true; b.textContent = "✓ Added"; });
    toast(fresh.length ? `${fresh.length} card${fresh.length > 1 ? "s" : ""} added` : "You already had them");
  };
  $app.querySelectorAll("[data-add]").forEach((b) => (b.onclick = () => addVocab([fb.vocabulary[+b.dataset.add]], [b])));
  document.getElementById("t-addall")?.addEventListener("click", (e) => addVocab(fb.vocabulary, [...$app.querySelectorAll("[data-add]"), e.target]));
}

// ---------------------------------------------------------------- LECCIONES
function lessonsHint() {
  const recs = recommendLessons(EXERCISES, stats.mistakes, stats.topics);
  return recs.length ? `Recommended: ${recs[0].lesson.title.split(":")[0]}` : "Explanations to read";
}

function renderLessons() {
  const p = params();
  if (p.id && lessonById(p.id)) return renderLesson(lessonById(p.id));
  const read = stats.lessonsRead || {};
  const recs = recommendLessons(EXERCISES, stats.mistakes, stats.topics).slice(0, 4);
  const reason = (r) => {
    const parts = [];
    if (r.pending) parts.push(`${r.pending} ${r.pending === 1 ? "mistake to fix" : "mistakes to fix"}`);
    if (r.total) parts.push(`${Math.round(((r.total - r.wrong) / r.total) * 100)}% accuracy over ${r.total}`);
    return parts.join(" · ");
  };
  const level = englishLevel(stats), topics = new Set(EXERCISES.filter((e) => e.level === level).map((e) => e.topic)), mine = (l) => topics.has(l.topics[0]);
  const tile = (l, sub) => `<a class="tile" href="#/lecciones?id=${l.id}">${l.emoji}<b>${esc(l.title)}</b><span>${esc(sub || l.summary)}</span>${read[l.id] ? `<small class="muted">✓ Read</small>` : ""}</a>`;
  $app.innerHTML = `
    <h2>Grammar lessons</h2><p class="muted">The explanations are in Spanish, so the tricky points are clear. The examples are in English.</p>
    <div class="card">
      <h3>Recommended from your mistakes</h3>
      ${recs.length ? `<div class="tiles">${recs.map((r) => `<a class="tile warn" href="#/lecciones?id=${r.lesson.id}">${r.lesson.emoji}<b>${esc(r.lesson.title)}</b><span>${esc(reason(r))}</span></a>`).join("")}</div>`
        : `<p class="muted">No mistakes recorded yet. Do some grammar exercises and I will suggest lessons here.</p>
           <a class="btn" href="#/practicar?cat=grammar">Do exercises</a>`}
    </div>
    <h3>Lessons for your level (${level})</h3>
    <div class="tiles">${LESSONS.filter(mine).map((l) => tile(l)).join("")}</div>
    <h3>Other lessons</h3>
    <div class="tiles">${LESSONS.filter((l) => !mine(l)).map((l) => tile(l)).join("")}</div>`;
}

function renderLesson(l) {
  const byTopic = EXERCISES.filter((e) => l.topics.includes(e.topic));
  const failed = byTopic.filter((e) => stats.mistakes.includes(e.id));
  const ts = l.topics.map((t) => ({ t, s: (stats.topics || {})[t] })).filter((x) => x.s?.total);
  const idx = LESSONS.indexOf(l);
  const prev = LESSONS[idx - 1], next = LESSONS[idx + 1];
  $app.innerHTML = `<article class="lesson-view">
    <p><a href="#/lecciones" class="muted">← All lessons</a></p>
    <h2>${l.emoji} ${esc(l.title)}</h2>
    <p class="muted">${esc(l.summary)}</p>
    ${ts.length ? `<p>${ts.map(({ t, s }) => `<span class="tag">${esc(t)}: ${Math.round((s.ok / s.total) * 100)}% accuracy (${s.total})</span>`).join(" ")}</p>` : ""}
    <div class="card lesson-body">${l.body}</div>
    ${failed.length ? `<div class="card"><h3>❌ Your mistakes in this topic (${failed.length})</h3>
      <ul class="review">${failed.map((e) => `<li>${fmtPrompt(e.q)}<br><b>${esc(e.answer[0])}</b>${explain(e)}</li>`).join("")}</ul></div>` : ""}
    <div class="card center">
      <p>Got it? Test yourself with ${Math.min(10, byTopic.length)} exercises on this topic.</p>
      ${byTopic.length ? `<a class="btn primary" href="#/practicar?lesson=${l.id}">🎯 Practise this topic</a>` : ""}
    </div>
    <p class="row">${prev ? `<a class="btn ghost" href="#/lecciones?id=${prev.id}">← ${esc(prev.title)}</a>` : ""}
      ${next ? `<a class="btn ghost" href="#/lecciones?id=${next.id}" style="margin-left:auto">${esc(next.title)} →</a>` : ""}</p>
  </article>`;
  if (!(stats.lessonsRead ||= {})[l.id]) { stats.lessonsRead[l.id] = today(); store.saveStats(stats); }
}

// ---------------------------------------------------------------- PROGRESO
/** Aviso cuando los ejercicios de tu nivel se te quedan cortos o te van grandes. */
function levelNote() {
  const hint = levelHint(stats), level = englishLevel(stats);
  if (hint === "up") return `<div class="card level-note"><b>${level} is getting easy for you.</b> <span>Prove you can handle ${nextLevel(level)}.</span> <a class="btn primary small" href="#/nivel?up=1">Try ${nextLevel(level)}</a></div>`;
  if (hint === "down") return `<div class="card level-note"><b>${level} looks hard right now.</b> <span>Take the test again, or go down a level in Settings.</span> <a class="btn small" href="#/nivel">Take the test</a></div>`;
  return "";
}
function weakRows(table, label, link) {
  return weaknessTable(table).filter((x) => x.status !== "none").map((x) => `<tr class="${x.status}"><td>${esc(label(x.name))}</td><td><div class="bar"><i style="width:${Math.round(x.rate * 100)}%"></i></div></td><td>${Math.round(x.rate * 100)}%</td>
    <td><span class="status">${STATUS[x.status]}</span></td><td>${link(x.name) ? `<a class="btn small" href="${link(x.name)}">Practise</a>` : ""}</td></tr>`).join("");
}
const SKILL_LINK = { order: "#/practicar?cat=order", recall: "#/practicar?cat=vocab", type: "#/practicar?cat=uoe", choose: "#/practicar?cat=grammar", fix: "#/practicar?cat=grammar", judge: "#/mazmorras", write: "#/practicar?cat=vocab" };
function weaknessCards() {
  const topics = weakRows(stats.topics, (t) => t, (t) => `#/practicar?topic=${encodeURIComponent(t)}`), skills = weakRows(stats.skills, (k) => SKILLS[k], (k) => SKILL_LINK[k]);
  const level = englishLevel(stats), e = stats.english;
  const few = weaknessTable(stats.topics).filter((x) => x.status === "none").map((x) => x.name);
  return `<div class="card english"><div class="cefr pix">${hasLevel(stats) ? level : "?"}</div><div><h3>${hasLevel(stats) ? `Your English: ${LEVEL_INFO[level].name}` : "Your English level"}</h3>
      <p>${hasLevel(stats) ? `${LEVEL_INFO[level].can} <span class="muted">${e.by === "test" ? "Measured by the test" : "Chosen by you"} on ${e.date}.</span>` : "Take the test and the app will choose exercises for you, from A1 to C2."}</p>
      <a class="btn ${hasLevel(stats) ? "" : "primary"}" href="#/nivel">${hasLevel(stats) ? "Take the test again" : "Take the level test"}</a>${hasLevel(stats) && nextLevel(level) ? `<a class="btn" href="#/nivel?up=1">Try ${nextLevel(level)}</a>` : ""}</div></div>
    <div class="card"><h3>Weak spots by topic</h3>
      ${topics ? `<p class="muted">Based on your last 20 answers in each topic, worst first. The dungeons and the new exercises use this table to choose what you get.</p><a class="btn primary" href="#/practicar?cat=weak">Train my weak spots</a><table class="weakness">${topics}</table>` : `<p class="muted">Nothing here yet. Take the test or do some exercises.</p>`}
      ${few.length ? `<p class="muted">Not enough answers yet to judge: ${esc(few.join(", "))}.</p>` : ""}</div>
    ${skills ? `<div class="card"><h3>Weak spots by type of exercise</h3><table class="weakness">${skills}</table></div>` : ""}`;
}
function masteryRow(topic) {
  const t = stats.topics?.[topic] || { ok: 0, total: 0 }, stars = Math.max(starsOf(t), stats.rpg.stars[topic] || 0), next = STARS[stars];
  const note = !next ? "Mastered" : t.ok < next[0] ? `${t.ok}/${next[0]} right` : `Reach ${Math.round(next[1] * 100)}% accuracy`;
  return `<div><span>${esc(topic)}</span><span class="stars" role="img" aria-label="${stars} of ${STARS.length} stars">${"★".repeat(stars)}<i>${"★".repeat(STARS.length - stars)}</i></span><small class="muted">${note}</small></div>`;
}
function renderProgress() {
  const row = (k, name) => {
    const a = stats.answered[k] || { ok: 0, total: 0 };
    const pct = a.total ? Math.round((a.ok / a.total) * 100) : 0;
    return `<tr><td>${name}</td><td>${a.total}</td><td><div class="bar"><i style="width:${pct}%"></i></div></td><td>${pct}%</td></tr>`;
  };
  const mistakes = EXERCISES.filter((e) => stats.mistakes.includes(e.id));
  const mature = cards.filter((c) => c.interval_days >= 21).length;
  $app.innerHTML = `
    <h2>Progress</h2>
    <section class="grid3">
      <div class="stat"><b>${streak()}</b><span>day streak</span></div>
      <div class="stat"><b>${stats.days.length}</b><span>days practised</span></div>
      <div class="stat"><b>${cards.length}</b><span>cards (${mature} mastered)</span></div>
    </section>
    ${weaknessCards()}
    <div class="card"><h3>Accuracy by category</h3>
      <table class="progress"><tr><th></th><th>Answers</th><th></th><th></th></tr>
      ${row("grammar", "Grammar")}${row("uoe", "Use of English")}${row("vocab", "Vocabulary")} ${row("reading", "Reading")}</table></div>
    <div class="card"><h3>Topic mastery</h3>
      <p class="muted">Right answers earn up to five stars per topic, and every star pays XP and rune shards. Later stars also ask for accuracy.</p>
      <div class="mastery">${[...new Set([...topicsNear(EXERCISES, englishLevel(stats)), ...Object.keys(stats.topics || {})])].sort((a, b) => (stats.topics?.[b]?.ok || 0) - (stats.topics?.[a]?.ok || 0)).map(masteryRow).join("")}</div></div>
    <div class="card"><h3>Exercises to fix (${mistakes.length})</h3>
      ${mistakes.length ? `<ul>${mistakes.map((e) => `<li><span class="tag">${esc(e.topic)}</span> ${fmtPrompt(e.q)}</li>`).join("")}</ul>
      <a class="btn primary" href="#/practicar?cat=mistakes">Fix my mistakes</a>` : `<p class="muted">Nothing pending. When you miss an exercise it stays here until you get it right.</p>`}</div>
    <div class="card"><h3>Stories</h3>
      <p>${Object.keys(stats.rpg.stories.done).length} chapters and ${stats.rpg.stories.quests || 0} side quests finished.</p>
      <a class="btn" href="#/leer">Go to Stories</a></div>`;
}

// ---------------------------------------------------------------- AJUSTES
function renderSettings() {
  const u = store.currentUser();
  $app.innerHTML = `
    <h2>Settings</h2>
    <div class="card">
      <h3>Account</h3>
      ${mode === "cloud" ? `<p>Signed in as <b>${esc(u?.email)}</b>. Your data syncs across devices.</p>
        <form id="pw" class="row"><input type="password" name="pw" minlength="8" placeholder="New password" required autocomplete="new-password"><button class="btn">Change password</button></form>
        <button class="btn ghost" id="logout">Sign out</button>`
      : `<p>You are in <b>local mode</b>: data is stored only in this browser. To sync across devices and protect access with a login, follow the guide <a href="https://github.com/Soyluisto/aprender-ingles/blob/main/SETUP.md" target="_blank" rel="noopener">SETUP.md</a>.</p>`}
    </div>
    <div class="card" id="people" hidden></div>
    <div class="card">
      <h3>English level</h3>
      <div class="row">${levelPick("english", englishLevel(stats))}<button class="btn" id="english-btn">Save</button><a class="btn ghost" href="#/nivel">Take the test</a></div>
      <p class="muted">It decides which exercises, words and stories you get. Your hunter's level does not change.</p>
    </div>
    <div class="card">
      <h3>Daily goal</h3>
      <label class="row">Answers per day <input type="number" id="goal" min="5" max="200" value="${stats.goal || 20}" style="width:6em"><button class="btn" id="goal-btn">Save</button></label>
    </div>
    <div class="card">
      <h3>Backup</h3>
      <button class="btn" id="export">Export cards (CSV)</button>
      <label class="btn ghost">Import CSV <input type="file" id="import" accept=".csv,.txt" hidden></label>
      <p class="muted">Format: deck;English;meaning;example</p>
    </div>
    <div class="card">
      <h3>Music</h3>
      <p class="muted">Dungeon music by <a href="https://www.youtube.com/@DungeonsAndRiffs" target="_blank" rel="noopener">Dungeons and Riffs</a>, used with their permission.</p>
    </div>
    <div class="card">
      <h3>Start the adventure again</h3>
      <p class="muted">Your hunter goes back to level 1 with starting gear, and loses items, shards, rank, trophies and story progress. Your cards, English level, weak spots and streak stay.</p>
      <button class="btn bad" id="restart">Restart my adventure</button>
    </div>`;
  const restart = document.getElementById("restart");
  restart.onclick = () => { // dos toques, para no perder la partida sin querer
    if (!restart.dataset.sure) { restart.dataset.sure = 1; restart.textContent = "Sure? This cannot be undone"; return; }
    newGame(stats); store.saveStats(stats); toast("A new hunter awakens"); location.hash = "#/aventura";
  };
  document.getElementById("english-btn").onclick = () => { setLevel(stats, document.getElementById("english").value, today(), "hand"); store.saveStats(stats); toast(`English level: ${englishLevel(stats)}`); };
  document.getElementById("goal-btn").onclick = () => { stats.goal = +document.getElementById("goal").value || 20; store.saveStats(stats); toast("Goal saved"); };
  document.getElementById("export").onclick = () => {
    const q = (s) => `"${String(s ?? "").replace(/"/g, '""')}"`;
    const csv = "deck;front;back;example\n" + cards.map((c) => [c.deck, c.front, c.back, c.example].map(q).join(";")).join("\n");
    const a = document.createElement("a");
    a.href = URL.createObjectURL(new Blob([csv], { type: "text/csv" })); a.download = `cards-${today()}.csv`; a.click();
  };
  document.getElementById("import").onchange = async (e) => {
    const text = await e.target.files[0].text();
    const rows = text.split(/\r?\n/).slice(1).map((l) => (l.match(/("([^"]|"")*"|[^;]*)(;|$)/g) || []).map((x) => x.replace(/;$/, "").replace(/^"|"$/g, "").replace(/""/g, '"')));
    const list = rows.filter((r) => r[1] && r[2]).map(([deck, front, back, example]) => store.newCard({ deck: deck || "Imported", front, back, example }));
    await persist(list); toast(`${list.length} cards imported`);
  };
  if (admin) renderPeople();
  if (mode === "cloud") {
    document.getElementById("logout").onclick = async () => { await store.signOut(); cards = []; renderLogin(); };
    document.getElementById("pw").onsubmit = async (e) => {
      e.preventDefault();
      try { await store.changePassword(new FormData(e.target).get("pw")); toast("Password changed"); e.target.reset(); }
      catch (err) { toast("Error: " + err.message); }
    };
  }
}

document.querySelectorAll("[data-spr]").forEach((el) => (el.outerHTML = sprite(el.dataset.spr, 32)));
boot();
