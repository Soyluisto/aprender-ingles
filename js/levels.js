// Nivel de inglés (A1-C2) y puntos débiles de cada persona (sin DOM).
// El nivel de inglés solo decide qué ejercicios salen; no tiene nada que ver con el LVL del héroe.
//   stats.english  { level, date, by: "test" | "hand" }
//   stats.topics   { tema:  { ok, total, r } }   r = últimos resultados, "1101…" (el más nuevo al final)
//   stats.skills   { forma: { ok, total, r } }   lo mismo por forma de responder (SKILLS)
//   stats.levels   { nivel: { ok, total, r } }   lo mismo por nivel del ejercicio
export const LEVELS = ["A1", "A2", "B1", "B2", "C1", "C2"];
export const LEVEL_INFO = {
  A1: { name: "Beginner", can: "You can introduce yourself and use simple everyday sentences." },
  A2: { name: "Elementary", can: "You can talk about your routine, your past and your plans in simple English." },
  B1: { name: "Intermediate", can: "You can manage when you travel, tell a story and explain what you think." },
  B2: { name: "Upper-intermediate", can: "You can work in English and follow most conversations without much effort." },
  C1: { name: "Advanced", can: "You can speak and write fluently about complex subjects." },
  C2: { name: "Mastery", can: "You understand practically everything and notice small differences in meaning." },
};
const DEFAULT = "B2"; // el contenido de siempre, para quien aún no ha hecho el test
const at = (level) => LEVELS.indexOf(level);
export const hasLevel = (stats) => !!stats.english?.level;
export const englishLevel = (stats) => stats.english?.level || DEFAULT;
export const setLevel = (stats, level, date, by) => { stats.english = { level, date, by }; };
export const nextLevel = (level, by = 1) => LEVELS[at(level) + by] || null;
/** Ejercicios a un nivel de distancia como mucho. */
export const near = (list, level, max = 1) => list.filter((e) => Math.abs(at(e.level) - at(level)) <= max);
export const topicsNear = (exercises, level) => [...new Set(near(exercises, level).map((e) => e.topic))];

/** Reparte las preguntas: casi todas de tu nivel, algunas del anterior y algunas del siguiente. hard (de 0 a 1) cambia las fáciles por difíciles. */
export function mixLevels(pool, level, rnd, hard = 0) {
  const roll = rnd(), own = 0.65 - 0.25 * hard, want = roll < own ? level : nextLevel(level, roll < own + 0.17 * (1 - hard) ? -1 : 1) || level;
  for (const l of [want, level]) { const some = pool.filter((e) => e.level === l); if (some.length >= 3) return some; }
  return pool;
}

// ---------------------------------------------------------------- aciertos
export const SKILLS = {
  choose: "Choosing the right option", type: "Typing the answer", fix: "Correcting mistakes", order: "Putting sentences in order",
  judge: "Spotting wrong sentences", recall: "Remembering words", write: "Writing your own sentences",
};
export const skillOf = (ex) => (ex.type === "mc" ? "choose" : ex.type === "error" ? "fix" : "type");
const RECENT = 20, RECENT_LEVEL = 40;
const push = (t, ok, max) => { t.r = ((t.r || "") + (ok ? 1 : 0)).slice(-max); };
function add(stats, table, key, ok, max = RECENT) {
  const t = ((stats[table] ||= {})[key] ||= { ok: 0, total: 0 });
  t.total++; if (ok) t.ok++;
  push(t, ok, max);
  const seen = t.total;
  return () => { // la respuesta puede haber quedado atrás, o fuera de las recientes
    const i = t.r.length - 1 - (t.total - seen);
    t.ok++;
    if (i >= 0) t.r = `${t.r.slice(0, i)}1${t.r.slice(i + 1)}`;
  };
}
/** Apunta una respuesta en las tablas de temas, formas de responder y niveles. Devuelve cómo convertir ese fallo en acierto. */
export function recordStats(stats, ok, { topic, skill, level }) {
  const undo = [topic && add(stats, "topics", topic, ok), skill && add(stats, "skills", skill, ok), level && add(stats, "levels", level, ok, RECENT_LEVEL)];
  return () => undo.forEach((fn) => fn && fn());
}
const right = (r) => [...r].filter((c) => c === "1").length;
/** { n, rate } de lo más reciente; si aún hay poco, de todo lo guardado. */
export function form(t) {
  const r = t?.r || "", total = t?.total || 0;
  if (r.length >= 8 || r.length >= total) return { n: r.length, rate: r.length ? right(r) / r.length : 0 };
  return { n: total, rate: t.ok / total };
}
// Con pocas respuestas el porcentaje engaña: se acerca a un 75 % hasta que haya más datos.
export const strength = (t) => { const { n, rate } = form(t); return (rate * n + 0.75 * 3) / (n + 3); };
const MIN = 3; // respuestas necesarias para opinar
export const STATUS = { weak: "Weak spot", mid: "Getting there", strong: "Strong" };
export function statusOf(t) {
  const { n, rate } = form(t);
  return n < MIN ? "none" : rate < 0.6 ? "weak" : rate < 0.85 ? "mid" : "strong";
}
/** Tabla ordenada de peor a mejor: [{ name, n, rate, status }]. */
export const weaknessTable = (table = {}) => Object.entries(table).map(([name, t]) => ({ name, ...form(t), status: statusOf(t), s: strength(t) }))
  .filter((x) => x.n).sort((a, b) => (a.status === "none") - (b.status === "none") || a.s - b.s);

/** Los temas que peor llevas de los permitidos, cuatro como mucho; vacío si aún no se sabe. */
export const weakSpots = (topicStats = {}, allowed) => weaknessTable(topicStats).filter((x) => (x.status === "weak" || x.status === "mid") && allowed.includes(x.name)).map((x) => x.name).slice(0, 4);
/** Hasta siete temas para practicar: primero los que peor llevas y, si faltan, otros de tu nivel al azar. */
export function weakTopics(topicStats = {}, rnd, allowed) {
  const known = weakSpots(topicStats, allowed);
  const rest = allowed.filter((t) => !known.includes(t)).map((t) => [rnd(), t]).sort((a, b) => a[0] - b[0]).map((x) => x[1]);
  return [...known, ...rest].slice(0, 7);
}
/** Cuánto más debe salir cada tipo de pregunta en las mazmorras según lo mal que se te da (1 = normal). */
export function skillWeights(skills = {}) {
  const boost = (k) => (form(skills[k]).n < 5 ? 1 : Math.min(2, Math.max(0.7, 1 + (0.85 - strength(skills[k])) * 2.5)));
  return { scramble: boost("order"), judge: boost("judge"), recall: boost("recall") };
}
/** "up" si tu nivel se te queda corto, "down" si va grande, null si está bien o faltan datos. */
export function levelHint(stats) {
  if (!hasLevel(stats)) return null;
  const level = englishLevel(stats), { n, rate } = form(stats.levels?.[level]);
  if (n < 30) return null;
  return rate >= 0.85 && nextLevel(level) ? "up" : rate < 0.5 && nextLevel(level, -1) ? "down" : null;
}

// ---------------------------------------------------------------- test de nivel
// Va por bloques: con 4 aciertos se sube de nivel y con 3 fallos se baja, hasta quedar entre uno superado y uno que no.
export const TEST = { pass: 4, fail: 3, start: "B1" };
/** passed = nivel que ya se da por superado (para subir desde el que tienes). */
export function createTest(exercises, rnd, { start = TEST.start, passed = null } = {}) {
  return { pool: exercises.filter((e) => e.type === "mc" && !e.made), rnd, level: start, ok: 0, bad: 0, passed, failed: null, log: [], block: [], ex: null, result: null };
}
export function testQuestion(t) {
  const used = t.log.map((l) => l.ex), all = t.pool.filter((e) => e.level === t.level && !used.includes(e));
  const fresh = all.filter((e) => !t.block.includes(e.topic)), list = fresh.length ? fresh : all;
  // Primero se sortea el tema, para que los que tienen más ejercicios no salgan más.
  const topics = [...new Set(list.map((e) => e.topic))], topic = topics[Math.floor(t.rnd() * topics.length)], some = list.filter((e) => e.topic === topic);
  t.ex = some[Math.floor(t.rnd() * some.length)];
  t.block.push(t.ex.topic);
  return t.ex;
}
export function testAnswer(t, ok) {
  t.log.push({ ex: t.ex, ok });
  if (ok) t.ok++; else t.bad++;
  const won = t.ok >= TEST.pass, lost = t.bad >= TEST.fail;
  if (!won && !lost) return;
  if (won) t.passed = t.level; else t.failed = t.level;
  const next = nextLevel(t.level, won ? 1 : -1);
  if (!next || next === t.failed || next === t.passed) t.result = t.passed || LEVELS[0];
  else Object.assign(t, { level: next, ok: 0, bad: 0, block: [] });
}
/** Guarda el nivel y apunta los temas en la tabla. No da XP ni deja ejercicios pendientes: el héroe empieza en LVL 1. */
export function finishTest(stats, t, date) {
  setLevel(stats, t.result, date, "test");
  // Fallar algo muy por encima de tu nivel no es un punto débil.
  for (const { ex, ok } of t.log) if (at(ex.level) <= at(t.result) + 1) push(((stats.topics ||= {})[ex.topic] ||= { ok: 0, total: 0 }), ok, RECENT);
}
