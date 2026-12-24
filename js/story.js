// Historias jugables (#/leer): lees una escena, decides, y entender bien el texto mantiene viva la luz.
// Las historias a mano, las misiones de la IA y los textos propios usan el mismo formato (ver stories.js).
import { CHAPTERS, NPCS, SEEDS, THEMES } from "./stories.js";
import { BOONS, gain } from "./rpg.js";
import { itemSlot } from "./adventure.js";
import { createScene, heroLayers, sprite } from "./scene.js";

const LIGHTS = 3, MAX_TEXT = 6000;
const pick = (a) => a[Math.floor(Math.random() * a.length)];
let ctx, $app, esc, busy = false;

export function renderStories(context) {
  ctx = context; $app = ctx.app; esc = ctx.esc;
  closeWord();
  const { stories } = ctx.getStats().rpg;
  if (stories.run && location.hash.includes("leyendo=1") && storyOf(stories.run)) return renderScene();
  renderShelf();
}
const storyOf = (run) => run.data || CHAPTERS.find((c) => c.id === run.id);

// ---------------------------------------------------------------- estantería
function renderShelf() {
  const { rpg } = ctx.getStats(), { stories } = rpg, { run } = stories, current = run && storyOf(run);
  $app.innerHTML = `<div class="rpg">
    <h2>Stories</h2>
    <p class="muted">You are the hunter. Read each scene and decide what to do. Every time you misread a clue your lantern loses a light, and the lights you keep become runes and items for your dungeons. Tap any word to see what it means and save it as a card.</p>
    ${current ? `<div class="panel gate-card active">${sprite("lantern", 64)}<div class="grow"><h3 class="pix">${esc(current.title)}</h3><p>Story in progress, ${run.lights} of ${LIGHTS} lights left.</p><a class="btn primary" href="#/leer?leyendo=1">Continue reading</a></div></div>` : ""}
    ${CHAPTERS.map((c, i) => { const d = stories.done[c.id]; return `<div class="panel gate-card">${sprite("ui_read", 64)}<div class="grow"><h3 class="pix">Chapter ${i + 1}: ${esc(c.title)}</h3>
      <p>${esc(c.intro)}</p><p><small>Level ${c.level}, about 10 minutes.${d ? ` Finished with ${d.lights} of ${LIGHTS} lights.` : ""}</small></p>
      <button class="btn ${d ? "" : "primary"}" data-chapter="${c.id}">${d ? "Read it again" : "Start reading"}</button></div></div>`; }).join("")}
    <div class="panel gate-card">${sprite("gate_red", 64)}<div class="grow"><h3 class="pix">Side quest</h3>
      <p>A new short story every time, with a place, a problem and characters nobody has met before. It uses some of the words you are learning.</p>
      <button class="btn primary" id="quest">Find a side quest</button><p class="error" id="quest-err" role="alert"></p></div></div>
    <div class="panel gate-card">${sprite("ui_match", 64)}<div class="grow"><h3 class="pix">Your own text</h3>
      <p>Paste something you want to read, such as a news story, a post or the lore of a game. The same text becomes a mission with questions.</p>
      <textarea id="own" rows="4" maxlength="${MAX_TEXT}" placeholder="Paste an English text here (at least 80 words)…"></textarea><small>The text is sent to Google Gemini. Do not paste anything confidential.</small><br>
      <button class="btn" id="mission">Turn it into a mission</button><p class="error" id="mission-err" role="alert"></p></div></div></div>`;
  $app.querySelectorAll("[data-chapter]").forEach((b) => (b.onclick = () => begin({ id: b.dataset.chapter }, CHAPTERS.find((c) => c.id === b.dataset.chapter))));
  const generate = async (btn, err, body) => {
    if (busy) return;
    busy = true; err.textContent = "";
    const label = btn.textContent; btn.disabled = true; btn.textContent = "Opening the gate… (up to a minute)";
    try {
      const data = toStory(await ctx.story(body), body.action === "mission");
      if (btn.isConnected) begin({ id: null, data }, data);
      else { // salió de la pantalla mientras se escribía: queda guardada para luego
        if (!stories.run) { stories.run = freshRun({ id: null, data }, data); ctx.save(); }
        ctx.toast("Your story is ready in Stories");
      }
    } catch (e) { err.textContent = e.message; }
    busy = false; btn.disabled = false; btn.textContent = label;
  };
  const byIdEl = (id) => document.getElementById(id);
  byIdEl("quest").onclick = (e) => generate(e.target, byIdEl("quest-err"), {
    action: "quest", place: pick(SEEDS.place), problem: pick(SEEDS.problem), tone: pick(SEEDS.tone), source: pick(SEEDS.source),
    words: ctx.words().sort((a, b) => b.due - a.due || Math.random() - 0.5).slice(0, 4).map((w) => w.front), avoid: stories.titles.slice(-12), npcs: NPCS, themes: THEMES,
  });
  byIdEl("mission").onclick = (e) => {
    const text = byIdEl("own").value.trim(), err = byIdEl("mission-err");
    if (text.split(/\s+/).length < 80) { err.textContent = "That's a bit short. Paste at least 80 words."; return; }
    generate(e.target, err, { action: "mission", text });
  };
}

/** Pasa lo que devuelve la IA (escenas en fila) al formato con nodos. Lanza un error si no sirve. */
export function toStory(raw, mission = false) {
  const scenes = (raw?.scenes || []).filter((s) => s.text && s.question && s.choices?.length >= 2 && s.choices.filter((c) => c.correct).length === 1);
  if (scenes.length < 2) throw new Error("The story came out broken. Try again.");
  const nodes = {}, theme = THEMES.includes(raw.theme) ? raw.theme : "wild";
  scenes.forEach((s, i) => {
    const to = i + 1 < scenes.length ? `s${i + 1}` : "end";
    nodes[`s${i}`] = {
      text: s.text, question: s.question, ...(NPCS.includes(s.npc) ? { npc: s.npc } : { prop: mission ? "ui_read" : "door" }),
      choices: s.choices.map((c) => [Math.random(), { text: c.text, ok: !!c.correct, result: c.result, to }]).sort((a, b) => a[0] - b[0]).map((x) => x[1]),
    };
  });
  nodes.end = { end: true, text: raw.ending || "The gate closes behind you.", prop: "gate" };
  return { title: raw.title || "Untitled quest", theme, start: "s0", nodes, boon: pick(Object.keys(BOONS)), glossary: Object.fromEntries((raw.glossary || []).filter((g) => g.en && g.es).map((g) => [g.en, g.es])) };
}
const freshRun = (ref, story) => ({ ...ref, node: story.start, lights: LIGHTS, chosen: null, right: 0, asked: 0 });
function begin(ref, story) {
  ctx.getStats().rpg.stories.run = freshRun(ref, story);
  ctx.save(); location.hash = "#/leer?leyendo=1";
}

// ---------------------------------------------------------------- escena
let scene;
function renderScene() {
  const { rpg } = ctx.getStats(), { run } = rpg.stories, story = storyOf(run);
  $app.innerHTML = `<div class="rpg run reading">
    <div class="session-head"><a href="#/leer">✕ Exit</a><span class="pix">${esc(story.title)}</span><span class="lights" id="lights"></span></div>
    <div class="stage"><canvas id="scene" role="img" aria-label="Story scene"></canvas></div>
    <div id="story"></div></div>`;
  scene = createScene(document.getElementById("scene"));
  drawNode();
}
function drawNode() {
  const { rpg } = ctx.getStats(), { run } = rpg.stories, story = storyOf(run), node = story.nodes[run.node];
  closeWord();
  scene.set({ hero: heroLayers({ ...rpg, hero: rpg.hero || "human_m" }), theme: node.theme || story.theme, foe: node.npc || null, prop: node.npc ? null : node.prop || null });
  const lights = document.getElementById("lights");
  lights.innerHTML = Array.from({ length: LIGHTS }, (_, i) => sprite(i < run.lights ? "lantern" : "lantern_out", 24)).join("");
  lights.setAttribute("aria-label", `${run.lights} of ${LIGHTS} lights`);
  const box = document.getElementById("story"), chosen = run.chosen === null ? null : node.choices[run.chosen];
  const verdict = chosen && chosen.ok !== undefined ? `<b>${chosen.ok ? "✅ You read it well." : "❌ You misread it, and a light goes out."}</b>` : "";
  box.innerHTML = `<div class="panel scroll-text" id="text">${readable(node.text, story.glossary)}</div>
    ${node.end ? ending(rpg, story, node) : chosen
      ? `<div class="panel">${node.question ? `<p class="muted">${esc(node.question)}</p>` : ""}<p>➤ ${esc(chosen.text)}</p>
          <div class="feedback ${chosen.ok === false ? "bad" : chosen.ok ? "good" : "soft"}">${verdict}<p>${esc(chosen.result)}</p></div>
          ${chosen.item ? `<div class="loot">${itemSlot(chosen.item)}</div>` : ""}<button class="btn primary" id="on">Read on ↵</button></div>`
      : `<div class="panel"><p class="ask"><b>${esc(node.question || "What do you do?")}</b></p><div class="options">${node.choices.map((c, i) => `<button class="opt" data-c="${i}">${esc(c.text)}</button>`).join("")}</div></div>`}`;
  box.querySelectorAll("[data-c]").forEach((b) => (b.onclick = () => choose(+b.dataset.c)));
  const on = document.getElementById("on");
  if (on) { on.onclick = () => moveTo(chosen.to); on.focus({ preventScroll: true }); }
  document.getElementById("text").onclick = (e) => { const w = e.target.closest("[data-w]"); if (w) openWord(w); };
  document.getElementById("text").onkeydown = (e) => { if (e.key === "Enter" && e.target.dataset.w) openWord(e.target); };
  const finish = document.getElementById("finish");
  if (finish) finish.onclick = () => { rpg.stories.run = null; ctx.save(); location.hash = "#/leer"; };
}
function moveTo(id) {
  const { run } = ctx.getStats().rpg.stories;
  run.node = id; run.chosen = null;
  ctx.save(); drawNode(); window.scrollTo(0, 0);
}
function choose(i) {
  const { rpg } = ctx.getStats(), { run } = rpg.stories, choice = storyOf(run).nodes[run.node].choices[i];
  if (run.chosen !== null) return;
  if (choice.ok !== undefined) {
    run.asked++; if (choice.ok) run.right++; else run.lights = Math.max(0, run.lights - 1);
    ctx.recordAnswer("reading", choice.ok, null, choice.ok ? 5 : 0);
  }
  if (choice.item && !rpg.stories.done[run.id]) gain(rpg, choice.item);
  if (!choice.result) return moveTo(choice.to);
  run.chosen = i; ctx.save(); drawNode();
}
/** Cierra la historia la primera vez que se llega al final y reparte el premio. */
function ending(rpg, story, node) {
  const { stories } = rpg, { run } = stories;
  if (!run.reward) {
    const again = run.id && stories.done[run.id], boon = !again && run.lights > 0 ? (run.lights === LIGHTS ? story.boon : "ward") : null;
    const items = again ? [] : [node.item, run.lights === LIGHTS && "amulet", run.lights && "potion"].filter(Boolean);
    run.reward = { xp: again ? 15 : 40 + run.lights * 15, boon: boon && !rpg.boons.includes(boon) ? boon : null, items };
    if (run.reward.boon) rpg.boons.push(run.reward.boon);
    items.forEach((it) => gain(rpg, it));
    if (run.id) stories.done[run.id] = { lights: Math.max(run.lights, again?.lights || 0), date: ctx.today() };
    else { stories.quests = (stories.quests || 0) + 1; stories.titles = [...stories.titles, story.title].slice(-20); }
    ctx.addXp(run.reward.xp);
    ctx.save();
  }
  const r = run.reward;
  return `<div class="panel center"><h2 class="pix gold">The end</h2><p>You understood ${run.right} of ${run.asked} clues and kept ${run.lights} ${run.lights === 1 ? "light" : "lights"}. +${r.xp} XP</p>
    ${r.boon ? `<p>You carry the <b>${BOONS[r.boon].name}</b> into your next expedition: ${BOONS[r.boon].desc}</p>` : ""}
    ${r.items.length ? `<div class="loot">${r.items.map(itemSlot).join("")}</div>` : ""}
    <button class="btn primary" id="finish">Close the book</button> <a class="btn" href="#/aventura">⚔️ To the dungeons</a></div>`;
}

// ---------------------------------------------------------------- texto con palabras que se pueden tocar
const escRe = (s) => s.replace(/[.*+?^${}()|[\]\\]/g, "\\$&");
export function readable(text, glossary = {}) {
  const phrases = Object.keys(glossary).sort((a, b) => b.length - a.length);
  const re = new RegExp(`${phrases.length ? `(?<![\\w'’])(${phrases.map(escRe).join("|")})(?![\\w])|` : "()"}([A-Za-zÀ-ÿ]+(?:['’-][A-Za-zÀ-ÿ]+)*)`, "g");
  return text.split(/\n\s*\n/).map((par) => {
    let html = "", at = 0;
    for (const m of par.matchAll(re)) {
      html += esc(par.slice(at, m.index));
      html += m[1] ? `<span class="w known" role="button" tabindex="0" data-w="${esc(m[1])}">${esc(m[1])}</span>` : `<span class="w" data-w="${esc(m[2])}">${esc(m[2])}</span>`;
      at = m.index + m[0].length;
    }
    html += esc(par.slice(at));
    return `<p>${html.replace(/\*(.+?)\*/g, "<i>$1</i>").replace(/\n/g, "<br>")}</p>`;
  }).join("");
}
/** Frase del texto en la que está la palabra tocada: sirve de contexto y de ejemplo de la tarjeta. */
function sentenceAround(el) {
  const par = el.closest("p"), range = document.createRange();
  range.setStart(par, 0); range.setEndBefore(el);
  const at = range.toString().length;
  let from = 0;
  for (const s of par.textContent.match(/[^.!?]+(?:[.!?]+[”’"]?\s*|$)/g) || [par.textContent]) { if (at < from + s.length) return s.trim(); from += s.length; }
  return par.textContent;
}
let sheet = null;
function closeWord() { sheet?.remove(); sheet = null; document.querySelectorAll(".w.on").forEach((w) => w.classList.remove("on")); }
async function openWord(el) {
  closeWord();
  const word = el.dataset.w, sentence = sentenceAround(el), { glossary } = storyOf(ctx.getStats().rpg.stories.run);
  el.classList.add("on");
  const box = (sheet = document.createElement("div"));
  box.className = "word-sheet window"; box.setAttribute("role", "dialog"); box.setAttribute("aria-label", word);
  document.body.appendChild(box);
  const fill = (front, back, note = "") => {
    if (sheet !== box) return;
    const saved = ctx.hasCard(front);
    box.innerHTML = `<button class="close" aria-label="Close">✕</button><b class="pix">${esc(front)}</b>${note ? `<p>${esc(note)}</p>` : ""}
      <form><input name="back" value="${esc(back)}" aria-label="Meaning" placeholder="Meaning in Spanish" required><button class="btn primary" ${saved ? "disabled" : ""}>${saved ? "✓ In your cards" : "➕ Save card"}</button></form>`;
    box.querySelector(".close").onclick = closeWord;
    box.querySelector("form").onsubmit = async (e) => {
      e.preventDefault();
      const btn = e.target.querySelector("button"); btn.disabled = true;
      try { await ctx.addCard({ front, back: e.target.back.value, example: sentence }); btn.textContent = "✓ In your cards"; } catch { btn.disabled = false; }
    };
  };
  if (glossary[word]) return fill(word, glossary[word]);
  box.innerHTML = `<b class="pix">${esc(word)}</b><p class="muted">Looking it up…</p>`;
  try {
    const d = await ctx.story({ action: "define", word, sentence });
    fill(d.base || word, d.es, d.en);
  } catch (e) { fill(word, "", `Couldn't look it up (${e.message}). You can write the meaning yourself.`); }
}
