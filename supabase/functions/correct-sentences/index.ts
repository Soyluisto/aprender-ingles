// Supabase Edge Function: corrige con IA las frases que el usuario escribe en las flashcards.
// Usa Gemini (capa gratuita de Google AI Studio) si existe el secret GEMINI_API_KEY;
// si no, Claude con ANTHROPIC_API_KEY. Las claves viven como "secrets" de Supabase,
// nunca en la web. Solo responde a usuarios autenticados que estén en allowed_users.
import Anthropic from "npm:@anthropic-ai/sdk@1.21.0";
import { GoogleGenAI } from "npm:@google/genai@3.12.0";
import { createClient } from "npm:@supabase/supabase-js@2";

const cors = {
  "Access-Control-Allow-Origin": "*",
  "Access-Control-Allow-Headers": "authorization, x-client-info, apikey, content-type",
  "Access-Control-Allow-Methods": "POST, OPTIONS",
};
const json = (body: unknown, status = 200) =>
  new Response(JSON.stringify(body), { status, headers: { ...cors, "Content-Type": "application/json" } });

const MAX_ITEMS = 30;
const MAX_LEN = 400;

const SCHEMA = {
  type: "object",
  additionalProperties: false,
  required: ["results"],
  properties: {
    results: {
      type: "array",
      items: {
        type: "object",
        additionalProperties: false,
        required: ["index", "verdict", "meaning_ok", "corrected", "explanation"],
        properties: {
          index: { type: "integer" },
          verdict: { type: "string", enum: ["correct", "minor", "wrong"] },
          meaning_ok: { type: "boolean" },
          corrected: { type: "string" },
          explanation: { type: "string" },
          better: { type: "string" },
        },
      },
    },
  },
};

const LEVELS = ["A1", "A2", "B1", "B2", "C1", "C2"];
const systemFor = (level: string) => `You are an English teacher helping a Spanish-speaking adult learner at CEFR level ${level}.
For each item the learner wrote a sentence in English using a target word or expression (with its Spanish meaning as context).
Evaluate each sentence:
- verdict: "correct" if it is grammatical, natural and uses the target with the right meaning; "minor" if the meaning is right but there are small mistakes (grammar, spelling, collocation, register, unnatural phrasing); "wrong" if the target word is used with the wrong meaning, is missing, or the sentence has serious errors.
- meaning_ok: true if the target word/expression is used with the intended meaning.
- corrected: the learner's sentence with the minimum changes needed to make it correct and natural. If it was already correct, an empty string.
- explanation: in Spanish, short and concrete (1-3 sentences): what was wrong and why, or why it is good. Mention the rule when useful.
- better (optional): a more natural alternative, or one a level above ${level}, only when it adds value.
Sentences may come from speech recognition: ignore missing punctuation and capitalisation, but do flag words that are clearly wrong.
Return one result per item, using the same index.`;

Deno.serve(async (req) => {
  if (req.method === "OPTIONS") return new Response("ok", { headers: cors });
  if (req.method !== "POST") return json({ error: "Método no permitido" }, 405);

  // 1) Usuario autenticado y autorizado
  const auth = req.headers.get("Authorization") ?? "";
  const sb = createClient(Deno.env.get("SUPABASE_URL")!, Deno.env.get("SUPABASE_ANON_KEY")!, {
    global: { headers: { Authorization: auth } },
  });
  const { data: userData } = await sb.auth.getUser(auth.replace(/^Bearer\s+/i, ""));
  if (!userData?.user) return json({ error: "No has iniciado sesión" }, 401);
  const { data: allowed, error: allowErr } = await sb.rpc("is_allowed");
  if (allowErr || !allowed) return json({ error: "Tu cuenta no está autorizada" }, 403);

  // 2) Validar entrada
  let body: { items?: unknown; level?: unknown };
  try { body = await req.json(); } catch { return json({ error: "JSON no válido" }, 400); }
  if (!Array.isArray(body.items) || !body.items.length) return json({ error: "No hay frases" }, 400);
  const items = body.items.slice(0, MAX_ITEMS).map((it: any, index: number) => ({
    index,
    word: String(it?.word ?? "").slice(0, 120),
    meaning: String(it?.meaning ?? "").slice(0, 200),
    sentence: String(it?.sentence ?? "").slice(0, MAX_LEN),
  }));

  const geminiKey = Deno.env.get("GEMINI_API_KEY");
  const anthropicKey = Deno.env.get("ANTHROPIC_API_KEY");
  if (!geminiKey && !anthropicKey) return json({ error: "Falta configurar la clave de la IA (GEMINI_API_KEY) en Supabase" }, 500);

  try {
    const system = systemFor(LEVELS.includes(body.level as string) ? body.level as string : "B2");
    const results = geminiKey ? await withGemini(geminiKey, system, items) : await withClaude(anthropicKey!, system, items);
    return json({ results });
  } catch (e) {
    if (e instanceof AiError) return json({ error: e.message }, e.status);
    const status = (e as { status?: number })?.status;
    if (status === 429) return json({ error: "Has llegado al límite gratuito de la IA por ahora; espera un minuto (o hasta mañana)" }, 429);
    if (status === 401 || status === 403) return json({ error: "La clave de la IA no es válida" }, 500);
    if (status === 504) return json({ error: "La IA está tardando demasiado; inténtalo otra vez" }, 504);
    if (status === 400 && geminiKey) return json({ error: "La IA rechazó la petición (¿clave o modelo no válidos?)" }, 502);
    if (status) return json({ error: `Error de la IA (${status})` }, 502);
    console.error(e);
    return json({ error: "Error inesperado al corregir" }, 500);
  }
});

/** Deja en los registros de Supabase lo que ha gastado cada petición, sin su contenido. */
const logUsage = (what: string, r: any) => console.log(JSON.stringify({ ai: what, model: r.model, in: r.usage?.total_input_tokens, out: r.usage?.total_output_tokens, thought: r.usage?.total_thought_tokens }));

// Llama a Gemini probando varios modelos: si uno tarda demasiado o está saturado, pasa al siguiente.
async function gemini(ai: GoogleGenAI, models: string[], params: Record<string, unknown>, timeoutMs: number) {
  let last: unknown;
  for (const model of models) {
    try {
      return await ai.interactions.create({ ...params, model } as any, { timeout_ms: timeoutMs, retries: { strategy: "none" } });
    } catch (e) {
      const s = (e as { status?: number })?.status;
      if (s === 400 || s === 401 || s === 403) throw e;
      last = s ? e : Object.assign(new Error("timeout"), { status: 504 });
    }
  }
  throw last;
}

class AiError extends Error {
  constructor(message: string, public status = 502) { super(message); }
}
type Item = { index: number; word: string; meaning: string; sentence: string };

// Gemini (Google AI Studio). Modelo configurable con el secret GEMINI_MODEL.
async function withGemini(apiKey: string, system: string, items: Item[]) {
  const ai = new GoogleGenAI({ apiKey });
  // El ligero primero: hace el mismo trabajo en el combate, cuesta menos y su cuota diaria es mucho mayor.
  const models = ["gemini-3.5-flash-lite", Deno.env.get("GEMINI_MODEL") || "gemini-3.8-flash"];
  const interaction = await gemini(ai, models, {
    system_instruction: system,
    input: JSON.stringify(items),
    response_format: { type: "text", mime_type: "application/json", schema: SCHEMA },
    generation_config: { thinking_level: "low" },
  }, 30000);
  logUsage("sentences", interaction);
  const text = interaction.output_text;
  if (!text) throw new AiError("Respuesta vacía de la IA");
  return JSON.parse(text).results;
}

// Claude (Anthropic), de pago.
async function withClaude(apiKey: string, system: string, items: Item[]) {
  const client = new Anthropic({ apiKey });
  const response = await client.beta.messages.create({
    model: "claude-opus-5-5",
    max_tokens: 16000,
    betas: ["server-side-fallback-2026-07-01"],
    fallbacks: "default",
    output_config: { effort: "medium", format: { type: "json_schema", schema: SCHEMA } },
    system,
    messages: [{ role: "user", content: JSON.stringify(items) }],
  });
  if (response.stop_reason === "refusal") throw new AiError("La IA no ha podido corregir estas frases");
  if (response.stop_reason === "max_tokens") throw new AiError("Respuesta demasiado larga; prueba con menos frases");
  const text = response.content.find((b) => b.type === "text");
  if (!text || text.type !== "text") throw new AiError("Respuesta vacía de la IA");
  return JSON.parse(text.text).results;
}
