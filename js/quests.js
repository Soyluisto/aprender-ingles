// Objetivos a medio plazo (sin DOM): misiones del día, reto semanal y maestría por tema.
// Se guardan en stats.rpg. Para añadir una misión basta con otra entrada en MISSIONS y emitir su evento con track().
import { shuffled } from "./quiz.js";
import { weaknessTable } from "./levels.js";

export const MISSION_REWARD = { xp: 40, shards: 2 }, ALL_REWARD = { xp: 60, shards: 5 };
export const WEEK = { days: 5, xp: 250, shards: 10 };

// n = cuántas veces; when = si tiene sentido proponerla hoy; href = dónde se hace
export const MISSIONS = {
  typed: { n: 8, text: () => "Get 8 typed answers right", href: "#/practicar?cat=uoe" },
  cards: { n: 10, text: () => "Practise 10 flashcards", href: "#/practicar?cat=vocab" },
  fix: { n: 3, text: () => "Fix 3 of your old mistakes", href: "#/practicar?cat=mistakes", when: (s) => s.mistakes.length >= 3 },
  perfect: { n: 2, text: () => "Write 2 perfect sentences of your own", href: "#/mazmorras" },
  foes: { n: 5, text: () => "Defeat 5 enemies", href: "#/mazmorras" },
  boss: { n: 1, text: () => "Defeat a boss", href: "#/mazmorras" },
  topic: { n: 5, text: (m) => `Get 5 right in ${m.topic}`, href: (m) => `#/practicar?topic=${encodeURIComponent(m.topic)}`, when: (s) => !!weakest(s) },
};
const weakest = (stats) => weaknessTable(stats.topics).find((x) => x.n >= 4 && x.rate < 0.85)?.name;

/** Las tres misiones de hoy; se sortean la primera vez que se piden cada día. */
export function dailyMissions(stats, day, rnd = Math.random) {
  const r = stats.rpg;
  // Una misión guardada que ya no existe (se quitó de la app) obliga a sortear otra vez.
  if (r.daily?.day !== day || r.daily.list.some((m) => !MISSIONS[m.id])) {
    const ids = shuffled(Object.keys(MISSIONS).filter((id) => !MISSIONS[id].when || MISSIONS[id].when(stats)), rnd).slice(0, 3);
    r.daily = { day, list: ids.map((id) => ({ id, got: 0, ...(id === "topic" ? { topic: weakest(stats) } : {}) })) };
  }
  return r.daily.list;
}

/** Suma avances. events = { typed: 1, cards: 1… }. Devuelve los premios recién ganados: { title, text, xp, shards }. */
export function track(stats, events, day) {
  const list = dailyMissions(stats, day), wins = [];
  const open = list.filter((m) => m.got < MISSIONS[m.id].n);
  for (const m of open) {
    if (m.topic && events.topic !== m.topic) continue;
    m.got = Math.min(MISSIONS[m.id].n, m.got + (m.topic ? 1 : events[m.id] || 0));
    if (m.got >= MISSIONS[m.id].n) wins.push({ title: "Mission complete", text: MISSIONS[m.id].text(m), ...MISSION_REWARD });
  }
  if (wins.length && list.every((m) => m.got >= MISSIONS[m.id].n)) wins.push({ title: "All missions complete", text: "The System is pleased", ...ALL_REWARD });
  return wins;
}

const pad = (n) => String(n).padStart(2, "0");
/** Lunes de la semana de un día AAAA-MM-DD. */
export function mondayOf(day) {
  const d = new Date(`${day}T12:00:00`);
  d.setDate(d.getDate() - ((d.getDay() + 6) % 7));
  return `${d.getFullYear()}-${pad(d.getMonth() + 1)}-${pad(d.getDate())}`;
}
export const weekDays = (stats, day) => stats.days.filter((d) => d >= mondayOf(day) && d <= day).length;
export function weekWin(stats, day) {
  const monday = mondayOf(day);
  if (stats.rpg.week === monday || weekDays(stats, day) < WEEK.days) return [];
  stats.rpg.week = monday;
  return [{ title: "Weekly raid complete", text: `You practised on ${WEEK.days} days this week`, xp: WEEK.xp, shards: WEEK.shards }];
}

// Maestría: estrellas por tema según aciertos y porcentaje. Cada estrella se paga una sola vez.
export const STARS = [[10, 0.6], [30, 0.65], [75, 0.7], [150, 0.75], [300, 0.8]];
export const starsOf = (t) => (t ? STARS.filter(([ok, rate]) => t.ok >= ok && t.ok / t.total >= rate).length : 0);
export function starWin(stats, topic) {
  const stars = starsOf(stats.topics[topic]), had = stats.rpg.stars[topic] || 0;
  if (stars <= had) return [];
  stats.rpg.stars[topic] = stars;
  return [{ title: `${"★".repeat(stars)} ${topic}`, text: "Your mastery of this topic grows", xp: stars * 40, shards: stars }];
}
