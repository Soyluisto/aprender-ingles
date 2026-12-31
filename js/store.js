// Capa de datos: Supabase (nube) o localStorage (modo local).
import { SUPABASE_URL, SUPABASE_ANON_KEY } from "./config.js";

const LS_CARDS = "ai_cards";
const LS_STATS = "ai_stats";

export const defaultStats = () => ({
  days: [],                    // fechas (YYYY-MM-DD) con práctica
  answered: {},                // { grammar: {ok, total}, uoe: {...}, vocab: {...} }
  mistakes: [],                // ids de ejercicios fallados
  readings: [],                // [{title, url, date}]
  goal: 20,                    // objetivo diario de respuestas
  today: { date: "", count: 0 },
});

let sb = null;
let user = null;
let google = false;   // ¿está Google activado en Supabase?
let authError = "";   // error devuelto al volver de Google
export const isCloud = () => !!(SUPABASE_URL && SUPABASE_ANON_KEY);

export async function init() {
  if (!isCloud()) return { mode: "local", user: null };
  const { createClient } = await import("https://cdn.jsdelivr.net/npm/@supabase/supabase-js@2/+esm");
  // Al volver de Google, un fallo llega en la dirección (?error_description=… o #error_description=…).
  const back = new URLSearchParams(location.search || location.hash.replace(/^#\/?/, ""));
  authError = back.get("error_description") || "";
  if (authError) history.replaceState(null, "", location.pathname);
  // PKCE: la vuelta trae ?code=…, que no choca con las rutas #/… de la app.
  sb = createClient(SUPABASE_URL, SUPABASE_ANON_KEY, { auth: { flowType: "pkce" } });
  const { data } = await sb.auth.getSession();
  user = data.session?.user ?? null;
  if (!user) await checkGoogle();
  return { mode: "cloud", user };
}

async function checkGoogle() {
  google = await fetch(`${SUPABASE_URL}/auth/v1/settings`, { headers: { apikey: SUPABASE_ANON_KEY }, signal: AbortSignal.timeout(5000) })
    .then((r) => r.json()).then((s) => !!s.external?.google).catch(() => false);
}

export async function signIn(email, password) {
  const { data, error } = await sb.auth.signInWithPassword({ email, password });
  if (error) throw error;
  user = data.user;
  return user;
}
export async function signOut() { if (sb) await sb.auth.signOut(); user = null; authError = ""; if (sb) await checkGoogle(); }
export const hasGoogle = () => google;
export const loginError = () => authError;
export async function signInWithGoogle() {
  const { error } = await sb.auth.signInWithOAuth({ provider: "google", options: { redirectTo: location.origin + location.pathname } });
  if (error) throw error;
}

// ---------- Permisos ----------
// false solo si el servidor dice que no: sin conexión se deja pasar (la base de datos manda igualmente).
export async function isApproved() {
  const { data, error } = await sb.rpc("is_allowed");
  return !!error || data === true;
}
export async function isAdmin() {
  if (!sb) return false;
  const { data, error } = await sb.rpc("is_admin");
  return !error && data === true;
}
export async function listPeople() {
  const { data, error } = await sb.rpc("admin_people");
  if (error) throw error;
  return data;
}
export async function setAccess(person, allow) {
  const { error } = await sb.rpc("admin_set_access", { person, allow });
  if (error) throw error;
}
export async function changePassword(password) {
  const { error } = await sb.auth.updateUser({ password });
  if (error) throw error;
}
export const currentUser = () => user;

// ---------- Tarjetas ----------
const lsGet = (k, d) => { try { return JSON.parse(localStorage.getItem(k)) ?? d; } catch { return d; } };
const lsSet = (k, v) => localStorage.setItem(k, JSON.stringify(v));
const uid = () => (crypto.randomUUID ? crypto.randomUUID() : String(Date.now()) + Math.random());

export function newCard({ deck, front, back, example = "" }) {
  return { id: uid(), deck: deck.trim() || "General", front: front.trim(), back: back.trim(),
    example: example.trim(), ease: 2.5, interval_days: 0, reps: 0, due: new Date().toISOString(),
    created_at: new Date().toISOString() };
}

export async function listCards() {
  if (!sb) return lsGet(LS_CARDS, []);
  const { data, error } = await sb.from("cards").select("*").order("created_at");
  if (error) throw error;
  return data;
}

export async function saveCards(cards) {
  if (!cards.length) return;
  if (!sb) {
    const all = lsGet(LS_CARDS, []);
    for (const c of cards) {
      const i = all.findIndex((x) => x.id === c.id);
      if (i >= 0) all[i] = c; else all.push(c);
    }
    lsSet(LS_CARDS, all);
    return;
  }
  const rows = cards.map(({ user_id, updated_at, ...c }) => ({ ...c, updated_at: new Date().toISOString() }));
  const { error } = await sb.from("cards").upsert(rows);
  if (error) throw error;
}

export async function deleteCards(ids) {
  if (!sb) { lsSet(LS_CARDS, lsGet(LS_CARDS, []).filter((c) => !ids.includes(c.id))); return; }
  const { error } = await sb.from("cards").delete().in("id", ids);
  if (error) throw error;
}

// ---------- Estadísticas ----------
export async function getStats() {
  if (!sb) return { ...defaultStats(), ...lsGet(LS_STATS, {}) };
  const { data, error } = await sb.from("stats").select("data").maybeSingle();
  if (error) throw error;
  return { ...defaultStats(), ...(data?.data ?? {}) };
}

let statsTimer = null;
export function saveStats(stats) {
  if (!sb) { lsSet(LS_STATS, stats); return; }
  clearTimeout(statsTimer);
  statsTimer = setTimeout(async () => {
    const { error } = await sb.from("stats").upsert({ user_id: user.id, data: stats, updated_at: new Date().toISOString() });
    if (error) console.error(error);
  }, 800);
}

// ---------- Traducción sin IA (MyMemory) ----------
const plain = (html) => new DOMParser().parseFromString(html || "", "text/html").body.textContent.trim().replace(/[.,;:!]+$/, "");
/**
 * Hasta tres traducciones distintas de la palabra. La primera respuesta de MyMemory a veces es rara (gate → limitación)
 * o de otra frase (hunter's → línea alba), así que solo valen las que traducen exactamente lo que se ha pedido.
 */
export function pickTranslations(word, data) {
  const q = word.toLowerCase(), matches = Array.isArray(data.matches) ? data.matches : [];
  const exact = matches.filter((m) => plain(m.segment).toLowerCase() === q).map((m) => plain(m.translation));
  const found = matches.length ? exact : [plain(data.responseData?.translatedText)];
  const unique = [...new Map(found.filter((t) => t && t.length <= 40).map((t) => [t.toLowerCase(), word === q ? t.toLowerCase() : t])).values()];
  const other = unique.filter((t) => t.toLowerCase() !== q); // «whisper → Whisper» solo si no hay nada mejor
  return (other.length ? other : unique).slice(0, 3).join(", ");
}
/** Traduce una palabra suelta al español. Gratis y sin clave, con un límite diario por conexión. Solo se envía la palabra. */
export async function translateWord(word) {
  let res, data;
  try {
    res = await fetch(`https://api.mymemory.translated.net/get?${new URLSearchParams({ q: word, langpair: "en|es" })}`, { signal: AbortSignal.timeout(8000) });
    data = await res.json();
  } catch { if (!res || res.ok) throw new Error("the translator is not answering"); }
  // El límite puede llegar como código 429 o como un aviso escrito en el sitio de la traducción.
  const raw = data?.responseData?.translatedText || "", status = Number(data?.responseStatus) || res.status;
  if (status === 429 || data?.quotaFinished || /^MYMEMORY WARNING/i.test(raw)) throw new Error("today's free translations are used up");
  if (status !== 200) throw new Error(`the translator returned an error, ${status}`);
  const es = pickTranslations(word, data);
  if (!es) throw new Error("no translation found");
  return es;
}

// ---------- IA (Supabase Edge Functions) ----------
async function callFn(name, body) {
  if (!sb) throw new Error("this needs the signed-in version (it does not work in local mode)");
  const { data, error } = await sb.functions.invoke(name, { body });
  if (error) {
    let msg = error.message;
    try { const j = await error.context?.json?.(); if (j?.error) msg = j.error; } catch { /* sin cuerpo */ }
    throw new Error(msg);
  }
  return data;
}
export const correctSentences = async (items, level) => (await callFn("correct-sentences", { items, level })).results;
// Juez del golpe final: { word, meaning, sentence, needs } → { verdict, structure_ok, corrected, explanation, … }
export const judgeSentence = (body) => callFn("game", { action: "judge", ...body });
/** Segunda revisión: { task, question, meaning, example, options, expected, answer } → { valid, en, es } */
export const reviewAnswer = (body) => callFn("game", { action: "review", ...body });
/** Busca palabras: [{ word, sentence? }] → [{ base, es, en, example }] en el mismo orden. */
export async function defineWords(items, level) {
  const { items: found } = await callFn("game", { action: "define", items, level });
  if (found?.length !== items.length) throw new Error("the AI sent an incomplete answer");
  return found;
}
/** Ejercicios nuevos ya comprobados: { level, topics, examples, avoid } → [{ topic, level, type, q, options, answer, en, es }] */
export const makeExercises = async (body) => (await callFn("exercises", body)).exercises || [];
// Historias: { action: "quest" | "mission", … }
export const storyAI = (body) => callFn("game", body);
/** Un turno con un personaje del mundo: { level, npc, scene, goals, met, history, words } → { reply, met, verdict, better, why, why_es } */
export const npcTalk = (body) => callFn("game", { action: "npc", ...body });
// body: { action: "reply" | "feedback", scenario, level, words, history: [{role, text}] }
export const tutor = (body) => callFn("tutor", body);
// ¿Puede este usuario hacer llamadas? El servidor lo vuelve a comprobar al pedir el token.
export async function canCall() {
  if (!sb) return false;
  const { data, error } = await sb.rpc("can_call");
  return !error && data === true;
}
// Transcribe una grabación (Blob) con Gemini en el servidor.
export async function transcribe(blob) {
  const audio = await new Promise((resolve, reject) => {
    const r = new FileReader();
    r.onload = () => resolve(String(r.result).split(",")[1] || "");
    r.onerror = () => reject(new Error("The recording could not be read"));
    r.readAsDataURL(blob);
  });
  return (await callFn("tutor", { action: "transcribe", audio, mime: blob.type })).text;
}
