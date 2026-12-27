// Ordenar los trozos de una frase; lo usan la práctica y las mazmorras.
/** q = { first, chunks, sentence } (ver buildScramble en quiz.js). onAnswer(ok, frase) */
export function scrambleBody(el, q, esc, onAnswer) {
  const chosen = [], built = document.createElement("div"), undo = document.createElement("button"), chunks = document.createElement("div");
  built.className = "prompt built"; built.setAttribute("aria-live", "polite");
  chunks.className = "chunks"; chunks.innerHTML = q.chunks.map((c, i) => `<button class="opt" data-i="${i}">${esc(c)}</button>`).join("");
  undo.className = "btn small"; undo.textContent = "↩ Undo";
  el.append(built, chunks, undo);
  const parts = () => [q.first, ...chosen.map((i) => q.chunks[i])];
  const paint = () => {
    built.innerHTML = parts().map((c) => `<span>${esc(c)}</span>`).join(" ");
    chunks.querySelectorAll("button").forEach((b) => (b.disabled = chosen.includes(+b.dataset.i)));
    undo.disabled = !chosen.length;
  };
  chunks.querySelectorAll("button").forEach((b) => (b.onclick = () => {
    chosen.push(+b.dataset.i); paint();
    if (chosen.length < q.chunks.length) return;
    undo.disabled = true;
    const s = parts().join(" ");
    onAnswer(s === q.sentence, s);
  }));
  undo.onclick = () => { chosen.pop(); paint(); };
  paint();
}
