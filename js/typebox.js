// Caja para responder escribiendo; la usan la práctica y las mazmorras.
// En los ejercicios de encontrar el error ya trae la frase incorrecta: basta con tocar lo que falla.
const attrs = `autocomplete="off" autocapitalize="off" autocorrect="off" spellcheck="false"`;
const clean = (s) => s.replace(/\s+/g, " ").trim();

/** opts = { label: texto del botón, start: frase de partida, focus } onAnswer(texto) */
export function typeBody(el, { label, start = "", focus = true }, onAnswer) {
  const f = document.createElement("form");
  f.className = start ? "type edit" : "type";
  f.innerHTML = `${start ? `<textarea ${attrs} rows="1" enterkeyhint="done" aria-label="Edit the sentence to correct it"></textarea>` : `<input ${attrs} aria-label="Your answer" placeholder="Type your answer">`}
    <button class="btn primary">${label}</button>${start ? `<small role="status"></small>` : ""}`;
  el.append(f);
  const inp = f.firstElementChild, note = f.querySelector("small");
  if (start) {
    const fit = () => { inp.style.height = "auto"; inp.style.height = `${inp.scrollHeight + inp.offsetHeight - inp.clientHeight}px`; };
    inp.value = start; fit();
    inp.oninput = () => { note.textContent = ""; fit(); };
    inp.onkeydown = (e) => { if (e.key === "Enter" && !e.isComposing) { e.preventDefault(); f.requestSubmit(); } };
    inp.setSelectionRange(start.length, start.length);
  }
  if (focus) inp.focus({ preventScroll: true });
  f.onsubmit = (e) => {
    e.preventDefault();
    const text = clean(inp.value);
    if (!text) return;
    // Enviarla tal cual es un despiste, no un fallo: la frase siempre tiene un error.
    if (start && text === clean(start)) { note.textContent = "You haven't changed anything yet. There is one mistake in the sentence."; return inp.focus(); }
    inp.disabled = true; f.querySelector("button").disabled = true;
    onAnswer(text, inp);
  };
}
/** Texto del que parte la respuesta de un ejercicio. */
export const startOf = (ex) => (ex?.type === "error" ? ex.q : "");
