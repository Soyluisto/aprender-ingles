// Buscar una palabra tocándola y guardarla como tarjeta. Funciona en las historias, los combates,
// los ejercicios y las conversaciones: basta con que el texto esté dentro de uno de estos elementos.
const ZONES = ".scroll-text, .lookup, .prompt, .feedback, .review, .msg.tutor";
const SKIP = "button, a, input, textarea, summary, label, .es, .gap, .muted";
const esc = (s = "") => String(s).replace(/[&<>"']/g, (c) => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" }[c]));

let ctx, sheet = null;
/** Memoria de búsquedas ya hechas en este dispositivo, para no volver a pedirlas aunque se cierre la app. */
function memory(name, max) {
  let map;
  try { map = new Map(JSON.parse(localStorage.getItem(name)) || []); } catch { map = new Map(); }
  return {
    get: (key) => map.get(key),
    set(key, value) {
      map.set(key, value);
      try { localStorage.setItem(name, JSON.stringify([...map].slice(-max))); } catch { /* sin sitio: queda solo en memoria */ }
    },
  };
}
const translated = memory("word_translations", 2000); // palabra → traducción, sin IA
const explained = memory("ai_lookups", 200);          // palabra|frase → explicación de la IA

/** context = { translate(word), define(items), findCard(front), addCard(fields) } */
export function installLookup(context) {
  ctx = context;
  document.addEventListener("click", (e) => {
    const marked = e.target.closest("[data-w]");
    if (marked) return openWord(marked.dataset.w, sentenceAt(marked.closest("p"), marked, 0), marked.dataset.es, marked);
    if (!e.target.closest(ZONES) || e.target.closest(SKIP)) return;
    const hit = wordAt(e.clientX, e.clientY);
    if (hit) openWord(hit.word, sentenceAt(hit.node.parentElement.closest("p, li, .prompt, .msg, div"), hit.node, hit.start));
  });
  document.addEventListener("keydown", (e) => {
    if (e.key === "Escape") closeWord();
    if (e.key === "Enter" && e.target.matches?.("[data-w]")) e.target.click();
  });
  window.addEventListener("hashchange", closeWord);
}

const WORD = /[A-Za-zÀ-ÿ]+(?:['’-][A-Za-zÀ-ÿ]+)*/g;
/** Palabra que hay justo debajo del dedo, o null si se ha tocado un hueco. */
function wordAt(x, y) {
  const pos = document.caretPositionFromPoint?.(x, y), range = pos ? null : document.caretRangeFromPoint?.(x, y);
  const node = pos?.offsetNode || range?.startContainer, offset = pos ? pos.offset : range?.startOffset;
  if (node?.nodeType !== Node.TEXT_NODE) return null;
  for (const m of node.data.matchAll(WORD)) {
    if (offset < m.index || offset > m.index + m[0].length) continue;
    const r = document.createRange(); r.setStart(node, m.index); r.setEnd(node, m.index + m[0].length);
    if ([...r.getClientRects()].some((b) => x >= b.left - 2 && x <= b.right + 2 && y >= b.top - 2 && y <= b.bottom + 2)) return { word: m[0], node, start: m.index };
  }
  return null;
}
/** Frase en la que está la palabra: sirve de contexto y de ejemplo de la tarjeta. */
function sentenceAt(block, node, offset) {
  const range = document.createRange();
  range.setStart(block, 0);
  if (node.nodeType === Node.TEXT_NODE) range.setEnd(node, offset); else range.setEndBefore(node);
  const at = range.toString().length;
  let from = 0;
  for (const s of block.textContent.match(/[^.!?]+(?:[.!?]+[”’"]?\s*|$)/g) || [block.textContent]) { if (at < from + s.length) return s.trim().slice(0, 300); from += s.length; }
  return block.textContent.trim().slice(0, 300);
}

export function closeWord() { sheet?.remove(); sheet = null; document.querySelectorAll(".w.on").forEach((w) => w.classList.remove("on")); }
function openWord(word, sentence, meaning = "", el = null) {
  closeWord();
  el?.classList.add("on");
  const box = (sheet = document.createElement("div"));
  box.className = "word-sheet window"; box.setAttribute("role", "dialog"); box.setAttribute("aria-label", "Look up a word");
  box.innerHTML = `<button class="close" aria-label="Close">✕</button>
    <form><div class="look-row"><input name="front" class="pix" value="${esc(word)}" aria-label="Word or phrase" autocapitalize="off" required><button class="btn" type="button" id="look">🔍 Look up</button></div>
      <p id="look-note" role="status"></p>
      <button class="btn" type="button" id="look-explain">✨ Explain in context</button>
      <div class="look-row"><input name="back" aria-label="Meaning" placeholder="Meaning in Spanish" required><button class="btn primary" id="look-save">➕ Save</button></div></form>`;
  document.body.appendChild(box);
  const form = box.querySelector("form"), { front, back } = form.elements, note = box.querySelector("#look-note"), save = box.querySelector("#look-save"), look = box.querySelector("#look"), ask = box.querySelector("#look-explain");
  let example = sentence.includes("__") ? "" : sentence; // una frase con hueco no sirve de ejemplo
  const mark = () => { const has = !!ctx.findCard(front.value.trim()); save.disabled = has; save.textContent = has ? "✓ Saved" : "➕ Save"; };
  const aiKey = (q) => `${q}|${sentence}`;
  const busy = (on) => { look.disabled = ask.disabled = on; };
  const showExplained = (q, r) => { front.value = r.base || q; back.value = r.es; note.textContent = r.en; example ||= r.example; };
  // Lo normal: traducción de la palabra suelta, sin gastar IA.
  const search = async () => {
    const q = front.value.trim(), key = q.toLowerCase();
    if (!q) return;
    busy(true); note.textContent = "Looking it up…";
    try {
      let es = translated.get(key);
      if (!es) translated.set(key, (es = await ctx.translate(q)));
      back.value = es;
      note.textContent = es.toLowerCase() === key ? "The translation is the same word. If that looks wrong, ask for an explanation." : "Quick translation. It may not fit this sentence.";
    } catch (e) { note.textContent = `Couldn't translate it (${e.message}). Ask for an explanation or write the meaning yourself.`; }
    busy(false); mark();
  };
  // Solo si se pide: la IA mira la frase y reconoce phrasal verbs y expresiones.
  const explain = async () => {
    const q = front.value.trim();
    if (!q) return;
    busy(true); note.textContent = "Reading the sentence…";
    try {
      const r = explained.get(aiKey(q)) || (await ctx.define([{ word: q, sentence }]))[0];
      if (!r.es) throw new Error("no meaning found");
      explained.set(aiKey(q), r);
      if (r.base) explained.set(aiKey(r.base), r); // el campo pasa a la forma base: pulsar otra vez no gasta
      showExplained(q, r);
    } catch (e) { note.textContent = `Couldn't explain it (${e.message}). You can write the meaning yourself.`; }
    busy(false); mark();
  };
  box.querySelector(".close").onclick = closeWord;
  look.onclick = search;
  ask.onclick = explain;
  front.oninput = mark;
  form.onsubmit = async (e) => {
    e.preventDefault(); save.disabled = true;
    try { await ctx.addCard({ front: front.value, back: back.value, example }); mark(); } catch { save.disabled = false; }
  };
  const own = ctx.findCard(word), before = explained.get(aiKey(word));
  if (meaning || own) { back.value = meaning || own.back; mark(); } else if (before) { showExplained(word, before); mark(); } else search();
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
      html += m[1] ? `<span class="w known" role="button" tabindex="0" data-w="${esc(m[1])}" data-es="${esc(glossary[m[1]])}">${esc(m[1])}</span>` : `<span class="w" data-w="${esc(m[2])}">${esc(m[2])}</span>`;
      at = m.index + m[0].length;
    }
    html += esc(par.slice(at));
    return `<p>${html.replace(/\*(.+?)\*/g, "<i>$1</i>").replace(/\n/g, "<br>")}</p>`;
  }).join("");
}
