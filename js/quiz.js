// Tipos de ejercicio del juego (sin DOM). Se generan a partir del banco de ejercicios y de las
// tarjetas del usuario, así que crecen solos cuando se añade contenido.
//   bank      el ejercicio tal cual
//   scramble  ordenar los trozos de una frase
//   judge     decidir si una frase está bien
//   recall    escribir la palabra de una tarjeta

const pick = (a, rnd) => a[Math.floor(rnd() * a.length)];
export const shuffled = (a, rnd) => a.map((x) => [rnd(), x]).sort((x, y) => x[0] - y[0]).map((x) => x[1]);

const tidy = (s) => s.replace(/\s*\([^)]*\)/g, "").replace(/ '/g, "'").replace(/\s+/g, " ").trim();
const fill = (q, word) => tidy(q.replace("___", word));

/** Frase completa y correcta de un ejercicio, o null si no se puede montar. */
export function sentenceOf(ex) {
  if (ex.type === "error") return ex.answer[0];
  if (!["mc", "gap"].includes(ex.type) || ex.q.split("___").length !== 2 || /[→\n]/.test(ex.q) || ex.answer[0] === "—") return null;
  return fill(ex.q, ex.answer[0]);
}

// Opción que deja una frase claramente incorrecta. Va a mano porque muchas opciones falsas
// de los tests dan frases posibles en otro contexto, y ahí la pregunta sería injusta.
const FALSE_OPTION = {
  g5: "am working", g7: "will have lain", g10: "having left", g12: "did I work", g16: "to giving", g18: "get up", g19: "who", g21: "they missed", g23: "I had",
  g25: "will make", g31: "will submit", gb8: "have gone", gb10: "Are you waiting", gb12: "went", gb19: "will get", gb25: "will have made", gb31: "will be", gb33: "am",
  gb35: "don't make", gb37: "won't mention", gb41: "was repairing", gb42: "complete", gb44: "offering", gb48: "make", gb49: "to rewrite", gb50: "book", gb54: "can I",
  gb55: "don't touch", gb56: "told", gb58: "said", gb61: "shouldn't to", gb64: "could", gb74: "to locking", gb75: "switch off", gb79: "to answer", gb83: "working",
  gb84: "drive", gb85: "which", gb86: "that", gb87: "that", gb89: "whose", gb92: "I have met", gb93: "we had", gb95: "I realised", gb97: "If", gb99: "Although",
  gb100: "Despite", gb101: "Despite", gb102: "so that", gb103: "in order to", gb104: "because", gb105: "despite", gb108: "very", gb109: "as bigger as", gb112: "few",
  gb113: "a little", gb114: "No", gb115: "many", gb124: "were used to", gb125: "was used to", gb127: "up you", gb128: "drives usually", gb130: "where is the meeting room",
  u23: "do", u24: "puts", u25: "made", u26: "heavily",
};
const falseOption = (ex) => ex.bad || FALSE_OPTION[ex.id];
export const canJudge = (ex) => !ex.choice && (ex.type === "error" || (!!falseOption(ex) && !!sentenceOf(ex)));
export const canScramble = (ex) => { if (ex.choice) return false; const n = sentenceOf(ex)?.split(" ").length; return n >= (EASY.includes(ex.level) ? 5 : 7) && n <= 20; };
const EASY = ["A1", "A2"];

const chunksOf = (sentence) => {
  const words = sentence.split(" "), n = Math.max(4, Math.min(6, Math.round(words.length / 2.5))), out = [];
  for (let i = 0; i < n; i++) out.push(words.slice(Math.round((i * words.length) / n), Math.round(((i + 1) * words.length) / n)).join(" "));
  return out;
};

export function buildBank(ex, rnd) {
  return { kind: "bank", id: ex.id, options: ex.type === "mc" ? shuffled(ex.options, rnd) : null, hint: null };
}
export function buildScramble(ex, rnd) {
  const sentence = sentenceOf(ex), [first, ...rest] = chunksOf(sentence);
  let order = shuffled(rest, rnd);
  if (order.join(" ") === rest.join(" ")) order.reverse();
  return { kind: "scramble", id: ex.id, sentence, first, chunks: order };
}
export function buildJudge(ex, rnd) {
  const right = rnd() < 0.5, answer = ex.answer[0];
  const wrong = ex.type === "error" ? ex.q : fill(ex.q, falseOption(ex));
  return { kind: "judge", id: ex.id, right, shown: right ? (ex.type === "error" ? answer : fill(ex.q, answer)) : wrong, fixed: ex.type === "error" ? answer : fill(ex.q, answer) };
}
export const buildRecall = (word) => ({ kind: "recall", word, hint: null });

/**
 * Elige la siguiente pregunta.
 * opts = { exercises, mistakes, words, used: [ids], usedWords: [fronts], failed: [ids], last, weights, boost, strengthOf, rnd }
 *   boost multiplica el peso de cada tipo; strengthOf(ejercicio) de 0 a 1 hace salir más los temas flojos
 */
export function pickQuestion({ exercises, mistakes, words, used, usedWords, failed, last, weights, boost = {}, strengthOf = () => 1, rnd }) {
  const w = { bank: 52, scramble: 16, judge: 16, recall: 16, ...weights };
  for (const k in boost) w[k] *= boost[k];
  if (last?.kind && last.kind !== "bank") w[last.kind] = 0; // que no salga dos veces seguidas lo mismo
  const fresh = exercises.filter((e) => !used.includes(e.id));
  // Sin repetir en la misma expedición; si se agotan, primero vuelven los fallados.
  let pool = fresh.length ? fresh : exercises.filter((e) => failed.includes(e.id) && e.id !== last?.id);
  if (!pool.length) pool = exercises.filter((e) => e.id !== last?.id);
  const cards = words.filter((x) => !usedWords.includes(x.front));
  const by = { bank: pool, scramble: pool.filter(canScramble), judge: pool.filter(canJudge), recall: cards };
  const kinds = Object.keys(by).filter((k) => by[k].length && w[k]);
  let roll = rnd() * kinds.reduce((s, k) => s + w[k], 0);
  const kind = kinds.find((k) => (roll -= w[k]) < 0) || "bank";
  if (kind === "recall") {
    const due = cards.filter((x) => x.due);
    return buildRecall(pick(due.length ? due : cards, rnd));
  }
  // Los fallos antiguos vuelven de la tumba: tienen prioridad la mitad de las veces.
  const undead = by[kind].filter((e) => mistakes.includes(e.id));
  // Y los recién hechos por la IA salen pronto: tres de cada cinco veces, si queda alguno.
  const novel = by[kind].filter((e) => e.made && !e.seen);
  const from = undead.length && rnd() < 0.5 ? undead : novel.length && rnd() < 0.6 ? novel : by[kind];
  // De dos candidatos sale el del tema que peor llevas.
  const one = pick(from, rnd), two = pick(from, rnd), ex = strengthOf(two) < strengthOf(one) ? two : one;
  if (ex.made) ex.seen = 1;
  return { ...{ bank: buildBank, scramble: buildScramble, judge: buildJudge }[kind](ex, rnd), undead: mistakes.includes(ex.id) };
}
