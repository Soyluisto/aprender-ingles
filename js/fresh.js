// Ejercicios nuevos a medida: la IA los escribe y los comprueba (Edge Function `exercises`) y aquí se guardan
// en stats.made y se suman al banco, así que salen en la práctica y en las mazmorras como los demás.
import { EXERCISES } from "./content.js";
import { englishLevel, near, topicsNear, weakTopics } from "./levels.js";
import { UOE as WORDS } from "./bank.js";

const KEEP = 90;        // cuántos se guardan; al pasar de ahí salen los más antiguos ya vistos
const BATCHES = 3;      // tandas como mucho al día
const LOW = 5, STOCK = 12;          // con menos de LOW sin estrenar se pide otra tanda el mismo día; con menos de STOCK, la primera del día
const UOE = ["Key word transformation", "Word formation", "Open cloze", "Collocations", "Phrasal verbs"];

const made = (stats) => (stats.made ||= { day: "", batches: 0, list: [] });
export const unseen = (stats) => near(made(stats).list, englishLevel(stats)).filter((e) => !e.seen);

/** Pone en el banco los ejercicios guardados de este usuario (y quita los de otro que hubiera entrado antes). */
export function mount(stats) {
  for (let i = EXERCISES.length - 1; i >= 0; i--) if (EXERCISES[i].made) EXERCISES.splice(i, 1);
  EXERCISES.push(...made(stats).list);
}

const plain = (s) => s.toLowerCase().replace(/[^a-z ]/g, "").replace(/\s+/g, " ").trim();
const usable = (e) => e && typeof e.q === "string" && Array.isArray(e.answer) && e.answer.length && (e.type !== "mc" || e.options?.includes(e.answer[0]));

let busy = false, failed = false; // si la IA falla no se insiste hasta volver a abrir la app
/** Pide una tanda si hoy toca. Devuelve los ejercicios añadidos, o [] si no hacía falta o no se pudo. */
export async function refill(stats, day, ask, rnd = Math.random) {
  const m = made(stats);
  if (busy || failed || (m.day === day && m.batches >= BATCHES) || (m.day === day ? unseen(stats).length >= LOW : unseen(stats).length >= STOCK)) return [];
  busy = true;
  try {
    // Los temas que peor llevas, siempre con uno de Use of English.
    const level = englishLevel(stats), allowed = topicsNear(EXERCISES.filter((e) => !e.made), level), uoes = UOE.filter((t) => allowed.includes(t));
    const topics = weakTopics(stats.topics, rnd, allowed).slice(0, 4);
    if (uoes.length && !topics.some((t) => uoes.includes(t))) topics[3] = uoes[Math.floor(rnd() * uoes.length)];
    const examples = topics.flatMap((t) => near(EXERCISES, level).filter((e) => e.topic === t && !e.made).sort(() => rnd() - 0.5).slice(0, 1));
    const got = await ask({ level, topics, examples: examples.map(({ topic, type, q, options, answer }) => ({ topic, type, q, options, answer })), avoid: m.list.filter((e) => topics.includes(e.topic)).slice(-15).map((e) => e.q) });
    const known = new Set(EXERCISES.map((e) => plain(e.q)));
    const fresh = got.filter((e) => usable(e) && topics.includes(e.topic) && !known.has(plain(e.q))).map((e, i) => ({
      id: `ai-${day}-${m.day === day ? m.batches : 0}-${i}`, cat: WORDS.includes(e.topic) ? "uoe" : "grammar", level: e.level, topic: e.topic, type: e.type, q: e.q,
      ...(e.type === "mc" ? { options: e.options } : {}), answer: e.answer, en: e.en, explain: e.es, made: 1,
    }));
    Object.assign(m, { batches: m.day === day ? m.batches + 1 : 1, day });
    m.list.push(...fresh);
    // Se van los más antiguos ya vistos, salvo los pendientes de arreglar o los de la expedición en curso.
    const busyIds = new Set([...stats.mistakes, ...(stats.rpg.run?.used || []), ...(stats.rpg.run?.failed || [])]);
    let extra = m.list.length - KEEP;
    m.list = m.list.filter((e) => !(extra > 0 && e.seen && !busyIds.has(e.id) && extra--));
    mount(stats);
    return fresh;
  } catch (e) {
    failed = true; console.warn("Fresh exercises:", e.message);
    return [];
  } finally { busy = false; }
}
