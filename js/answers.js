// Corrección de respuestas (sin DOM). De más barato a más caro:
//   1. las respuestas del ejercicio, 2. otra tarjeta con el mismo significado,
//   3. lo que la IA ya revisó antes, 4. la segunda revisión con IA, solo si el usuario la pide.
// Las revisiones se guardan en stats.reviews, así que cada respuesta se paga una sola vez.
export function normalize(s) {
  return String(s).toLowerCase()
    .replace(/[’‘`´]/g, "'")
    .replace(/\bcan't\b/g, "cannot").replace(/\bcan not\b/g, "cannot")
    .replace(/\bwon't\b/g, "will not").replace(/\bshan't\b/g, "shall not")
    .replace(/n't\b/g, " not").replace(/'ll\b/g, " will").replace(/'m\b/g, " am")
    .replace(/'re\b/g, " are").replace(/'ve\b/g, " have")
    .replace(/(\w{3})iz(e[ds]?|ing|ations?)\b/g, "$1is$2") // realize = realise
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

// ---------------------------------------------------------------- tarjetas con el mismo significado
const senses = (back) => String(back).toLowerCase().normalize("NFD").replace(/[\u0300-\u036f]/g, "")
  .replace(/\([^)]*\)/g, " ").split(/[,;/]/).map((s) => s.replace(/[^a-z0-9 ]/g, " ").replace(/\s+/g, " ").trim()).filter(Boolean);
/** Si dos significados comparten alguna acepción: no pueden ser opciones de la misma pregunta. */
export const overlaps = (a, b) => { const x = senses(a); return senses(b).some((s) => x.includes(s)); };
/** Otras palabras que cumplen todo el significado que se pregunta: también son respuestas correctas. */
export function sameMeaning(word, pool) {
  const asked = senses(word.back);
  if (!asked.length) return [];
  return [...new Set(pool.filter((w) => normalize(w.front) !== normalize(word.front) && asked.every((s) => senses(w.back).includes(s))).map((w) => w.front))];
}

// ---------------------------------------------------------------- memoria de revisiones
const KEEP = 300;
export const cardKey = (w) => `w:${normalize(w.front)}|${senses(w.back).join(",")}`;
const reviews = (stats) => (stats.reviews ||= []); // [clave, respuesta, 1 o 0, explicación en inglés, en español]
/** Lo que la IA dijo de esta respuesta: { valid, en, es }, o null si aún no la ha visto. */
export function reviewed(stats, key, input) {
  const x = normalize(input), r = reviews(stats).find((v) => v[0] === key && v[1] === x);
  return r ? { valid: !!r[2], en: r[3], es: r[4] } : null;
}
export const accepted = (stats, key) => reviews(stats).filter((v) => v[0] === key && v[2]).map((v) => v[1]);
export function remember(stats, key, input, { valid, en = "", es = "" }) {
  const x = normalize(input), list = reviews(stats);
  stats.reviews = [...list.filter((v) => v[0] !== key || v[1] !== x), [key, x, valid ? 1 : 0, en, es]];
  // Al llenarse salen antes los rechazos: olvidar uno solo cuesta otra petición.
  while (stats.reviews.length > KEEP) { const i = stats.reviews.findIndex((v) => !v[2]); stats.reviews.splice(Math.max(0, i), 1); }
}
