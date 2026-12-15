// Supabase Edge Function: corrige con IA (Claude) las frases que el usuario escribe
// en las flashcards. La clave ANTHROPIC_API_KEY vive como "secret" de Supabase,
// nunca en la web. Solo responde a usuarios autenticados que estén en allowed_users.
import Anthropic from "npm:@anthropic-ai/sdk@1.21.0";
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

const SYSTEM = `You are an English teacher helping a Spanish-speaking adult learner at B2 level who wants to reach fluency for work.
For each item the learner wrote a sentence in English using a target word or expression (with its Spanish meaning as context).
Evaluate each sentence:
- verdict: "correct" if it is grammatical, natural and uses the target with the right meaning; "minor" if the meaning is right but there are small mistakes (grammar, spelling, collocation, register, unnatural phrasing); "wrong" if the target word is used with the wrong meaning, is missing, or the sentence has serious errors.
- meaning_ok: true if the target word/expression is used with the intended meaning.
- corrected: the learner's sentence with the minimum changes needed to make it correct and natural. If it was already correct, repeat it unchanged.
- explanation: in Spanish, short and concrete (1-3 sentences): what was wrong and why, or why it is good. Mention the rule when useful.
- better (optional): a more natural or more advanced (C1) alternative, only when it adds value.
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
  let body: { items?: unknown };
  try { body = await req.json(); } catch { return json({ error: "JSON no válido" }, 400); }
  if (!Array.isArray(body.items) || !body.items.length) return json({ error: "No hay frases" }, 400);
  const items = body.items.slice(0, MAX_ITEMS).map((it: any, index: number) => ({
    index,
    word: String(it?.word ?? "").slice(0, 120),
    meaning: String(it?.meaning ?? "").slice(0, 200),
    sentence: String(it?.sentence ?? "").slice(0, MAX_LEN),
  }));

  const apiKey = Deno.env.get("ANTHROPIC_API_KEY");
  if (!apiKey) return json({ error: "Falta configurar la clave de la IA (ANTHROPIC_API_KEY) en Supabase" }, 500);

  // 3) Pedir la corrección a Claude
  const client = new Anthropic({ apiKey });
  try {
    const response = await client.beta.messages.create({
      model: "claude-opus-5-5",
      max_tokens: 16000,
      betas: ["server-side-fallback-2026-07-01"],
      fallbacks: "default",
      output_config: { effort: "medium", format: { type: "json_schema", schema: SCHEMA } },
      system: SYSTEM,
      messages: [{ role: "user", content: JSON.stringify(items) }],
    });
    if (response.stop_reason === "refusal") return json({ error: "La IA no ha podido corregir estas frases" }, 502);
    if (response.stop_reason === "max_tokens") return json({ error: "Respuesta demasiado larga; prueba con menos frases" }, 502);
    const text = response.content.find((b) => b.type === "text");
    if (!text || text.type !== "text") return json({ error: "Respuesta vacía de la IA" }, 502);
    const parsed = JSON.parse(text.text);
    return json({ results: parsed.results });
  } catch (e) {
    if (e instanceof Anthropic.RateLimitError) return json({ error: "Demasiadas peticiones a la IA; espera un momento" }, 429);
    if (e instanceof Anthropic.AuthenticationError) return json({ error: "La clave de la IA no es válida" }, 500);
    if (e instanceof Anthropic.APIError) return json({ error: `Error de la IA (${e.status ?? "?"})` }, 502);
    console.error(e);
    return json({ error: "Error inesperado al corregir" }, 500);
  }
});
