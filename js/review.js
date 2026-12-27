// Segunda revisión: un botón junto a una respuesta fallada para que la IA mire si también vale.
import { cardKey, remember, reviewed } from "./answers.js";

const esc = (s = "") => String(s).replace(/[&<>"']/g, (c) => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" }[c]));
const reason = (r) => `<p class="explain">${esc(r.en)}</p>${r.es ? `<details class="es"><summary>🇪🇸 En español</summary><p>${esc(r.es)}</p></details>` : ""}`;

const TASKS = {
  mc: "Choose the option that fills the gap", gap: "Fill in the gap", transform: "Fill the gap so that the second sentence means the same as the first, in 2 to 5 words, using the word in capitals unchanged",
  wordform: "Fill the gap with a word formed from the base word in capitals", error: "Rewrite the whole sentence correcting its mistake",
};
/** Lo justo que la IA necesita para juzgar: ni explicaciones ni datos del usuario. */
function request({ ex, word, sentence, input }) {
  if (word) return { task: "Write the English word or phrase with this meaning", meaning: word.back, example: word.example || "", expected: [word.front], answer: input };
  if (sentence) return { task: "Put the pieces of the sentence in a correct order", expected: [sentence], answer: input };
  return { task: TASKS[ex.type], question: ex.q, options: ex.type === "mc" ? ex.options : [], expected: ex.answer, answer: input };
}

/**
 * Pinta el botón en `box`. opts = { stats, save, ask, ex | word, sentence?, input, onValid(live) }
 * sentence: la frase correcta, en los ejercicios de ordenar. live: false si ya se ha pasado a otra pantalla.
 */
export function reviewBox(box, { stats, save, ask, onValid, ...about }) {
  const key = about.word ? cardKey(about.word) : about.sentence ? `s:${about.ex.id}` : about.ex.id;
  const old = reviewed(stats, key, about.input);
  if (old) { if (!old.valid) box.innerHTML = `<p class="muted">🤖 Already checked: it does not work here.</p>${reason(old)}`; return; }
  if (!ask) return; // en modo local no hay IA
  box.innerHTML = `<button class="btn small" type="button">🤖 I think mine is right too</button> <span class="error" role="status"></span>`;
  const btn = box.querySelector("button"), note = box.querySelector("span");
  btn.onclick = async () => {
    btn.disabled = true; btn.textContent = "Checking your answer…"; note.textContent = "";
    let r;
    try {
      r = await ask(request(about));
      if (typeof r?.valid !== "boolean") throw new Error("the AI sent an incomplete answer");
    } catch (e) {
      btn.disabled = false; btn.textContent = "🤖 Try again"; note.textContent = `Couldn't check it: ${e.message}`;
      return;
    }
    remember(stats, key, about.input, r); save();
    const live = box.isConnected;
    box.innerHTML = `<p><b>${r.valid ? "🤖 You're right, it works too. It will count from now on." : "🤖 Not this time."}</b></p>${reason(r)}`;
    if (r.valid) onValid(live, r);
  };
}
