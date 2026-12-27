// Supabase Edge Function: tutor de conversación en inglés con Gemini (capa gratuita).
// action "reply": devuelve la siguiente respuesta del tutor.
// action "feedback": al terminar, corrige la conversación y propone vocabulario.
// action "live_token": token temporal (1 uso) para el modo llamada con Gemini Live; fija modelo e instrucciones.
// action "transcribe": pasa a texto lo que el usuario ha dicho por el micrófono (audio en base64).
// La clave GEMINI_API_KEY es un "secret" de Supabase. Solo usuarios autenticados en allowed_users.
import { GoogleGenAI, Modality } from "npm:@google/genai@3.12.0";
import { createClient } from "npm:@supabase/supabase-js@2";

const cors = {
  "Access-Control-Allow-Origin": "*",
  "Access-Control-Allow-Headers": "authorization, x-client-info, apikey, content-type",
  "Access-Control-Allow-Methods": "POST, OPTIONS",
};
const json = (body: unknown, status = 200) =>
  new Response(JSON.stringify(body), { status, headers: { ...cors, "Content-Type": "application/json" } });

const MAX_TURNS = 60;
const REPLY_TURNS = 16; // para contestar basta lo último: reenviar toda la charla en cada turno es lo que más gasta
const MAX_LEN = 1200;

type Turn = { role: "tutor" | "user"; text: string };

const FEEDBACK_SCHEMA = {
  type: "object",
  additionalProperties: false,
  required: ["summary", "mistakes", "vocabulary"],
  properties: {
    summary: { type: "string" },
    mistakes: {
      type: "array",
      items: {
        type: "object",
        additionalProperties: false,
        required: ["original", "corrected", "explanation"],
        properties: { original: { type: "string" }, corrected: { type: "string" }, explanation: { type: "string" } },
      },
    },
    vocabulary: {
      type: "array",
      items: {
        type: "object",
        additionalProperties: false,
        required: ["english", "spanish", "example"],
        properties: { english: { type: "string" }, spanish: { type: "string" }, example: { type: "string" } },
      },
    },
  },
};

function tutorSystem(scenario: string, level: string, words: string[]) {
  return `You are a friendly English conversation partner for a Spanish-speaking adult learner (level ${level}) who wants to become fluent for work.
Scenario: ${scenario}
Rules:
- Stay in the scenario and play your role naturally. Speak only English.
- Keep each reply short (1-3 sentences, under 60 words) and end with a question or a prompt that invites the learner to keep talking.
- Use vocabulary and grammar suitable for ${level}; ${/^A/.test(level) ? "use short sentences and very common words, no idioms, and ask simple questions" : "occasionally use a useful idiom or phrasal verb"}.
- Do NOT correct mistakes during the conversation (feedback comes at the end). If something is truly unclear, ask the learner to rephrase, as a real person would.
- The learner's messages may come from speech recognition: ignore missing punctuation.
- Plain text only, no markdown, no emojis (your reply will be read aloud).${words.length ? `
- When it fits naturally, create chances for the learner to use these words they are studying: ${words.join(", ")}.` : ""}`;
}

const feedbackSystem = (level: string) => `You are an English teacher. Below is a conversation between a tutor and a Spanish-speaking learner (CEFR level ${level}).
Review ONLY the learner's messages and return:
- summary: in Spanish, 2-4 sentences: overall impression, strengths, and the 1-2 most important things to work on.
- mistakes: the learner's real errors (grammar, wrong word, collocation, unnatural phrasing, Spanglish). For each: the original fragment or sentence, the corrected natural version, and a short explanation in Spanish. Ignore punctuation/capitalisation (speech recognition). Max 10, most important first. Empty list if there are none.
- vocabulary: 3-6 useful English words or expressions related to the conversation that would have helped the learner sound more natural or advanced, each with a Spanish translation and a short example sentence.`;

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

const TRANSCRIBE_SYSTEM = `Transcribe the speaker's English exactly as said: verbatim, keeping their grammar mistakes and word choices (they are a Spanish-speaking learner and will be corrected later). Do not correct, translate, summarise or add anything. Add normal punctuation. If a word is in Spanish, write it as said. If there is no speech, return an empty string. Return only the transcription.`;
const MAX_AUDIO_B64 = 6_000_000; // ~4,5 MB de audio (varios minutos en opus)

const transcript = (history: Turn[]) =>
  history.map((t) => `${t.role === "tutor" ? "Tutor" : "Learner"}: ${t.text}`).join("\n");

Deno.serve(async (req) => {
  if (req.method === "OPTIONS") return new Response("ok", { headers: cors });
  if (req.method !== "POST") return json({ error: "Método no permitido" }, 405);

  const auth = req.headers.get("Authorization") ?? "";
  const sb = createClient(Deno.env.get("SUPABASE_URL")!, Deno.env.get("SUPABASE_ANON_KEY")!, {
    global: { headers: { Authorization: auth } },
  });
  const { data: userData } = await sb.auth.getUser(auth.replace(/^Bearer\s+/i, ""));
  if (!userData?.user) return json({ error: "No has iniciado sesión" }, 401);
  const { data: allowed, error: allowErr } = await sb.rpc("is_allowed");
  if (allowErr || !allowed) return json({ error: "Tu cuenta no está autorizada" }, 403);

  let body: any;
  try { body = await req.json(); } catch { return json({ error: "JSON no válido" }, 400); }
  const action = body?.action;
  const scenario = String(body?.scenario ?? "Free conversation about the learner's day and interests.").slice(0, 600);
  const level = ["A1", "A2", "B1", "B2", "C1", "C2"].includes(body?.level) ? body.level : "B2";
  const words = (Array.isArray(body?.words) ? body.words : []).slice(0, 15).map((w: unknown) => String(w).slice(0, 60));
  const history: Turn[] = (Array.isArray(body?.history) ? body.history : []).slice(-MAX_TURNS).map((t: any) => ({
    role: t?.role === "tutor" ? "tutor" : "user",
    text: String(t?.text ?? "").slice(0, MAX_LEN),
  }));

  const apiKey = Deno.env.get("GEMINI_API_KEY");
  if (!apiKey) return json({ error: "Falta configurar la clave de la IA (GEMINI_API_KEY) en Supabase" }, 500);
  const ai = new GoogleGenAI({ apiKey });
  // Chat: modelo rápido. Revisión final: modelo más potente, con el rápido de reserva.
  const chatModels = [Deno.env.get("GEMINI_CHAT_MODEL") || "gemini-3.5-flash-lite", "gemini-3.1-flash-lite"];
  const reviewModels = [Deno.env.get("GEMINI_MODEL") || "gemini-3.8-flash", "gemini-3.5-flash-lite"];

  try {
    if (action === "reply") {
      const input = history.length
        ? `${history.length > REPLY_TURNS ? "Latest part of the conversation" : "Conversation so far"}:\n${transcript(history.slice(-REPLY_TURNS))}\n\nWrite the Tutor's next message only.`
        : "Start the conversation: greet the learner in character and ask the first question. Write the Tutor's message only.";
      const r = await gemini(ai, chatModels, { system_instruction: tutorSystem(scenario, level, words), input }, 20000);
      logUsage("reply", r);
      const text = (r.output_text ?? "").replace(/^\s*Tutor:\s*/i, "").trim();
      if (!text) return json({ error: "Respuesta vacía de la IA" }, 502);
      return json({ reply: text });
    }
    if (action === "live_token") {
      // Las llamadas solo para los usuarios marcados con can_call en allowed_users.
      const { data: canCall, error: callErr } = await sb.rpc("can_call");
      if (callErr || !canCall) return json({ error: "Calls are not enabled for your account" }, 403);
      const liveModel = Deno.env.get("GEMINI_LIVE_MODEL") || "gemini-3.8-live";
      const now = Date.now();
      const token = await ai.authTokens.create({
        config: {
          uses: 1,
          expireTime: new Date(now + 16 * 60_000).toISOString(),      // las sesiones de audio duran 15 min como máximo
          newSessionExpireTime: new Date(now + 2 * 60_000).toISOString(),
          liveConnectConstraints: {
            model: liveModel,
            config: {
              responseModalities: [Modality.AUDIO],
              systemInstruction: tutorSystem(scenario, level, words) +
                "\n- This is a live spoken conversation (like a phone or video call). Speak naturally, at a moderate pace, with clear pronunciation.",
              inputAudioTranscription: {},
              outputAudioTranscription: {},
              speechConfig: { voiceConfig: { prebuiltVoiceConfig: { voiceName: Deno.env.get("GEMINI_LIVE_VOICE") || "Kore" } } },
              realtimeInputConfig: { automaticActivityDetection: { disabled: true } }, // turnos manuales: pulsar para hablar
            },
          },
          httpOptions: { apiVersion: "v1alpha" },
        },
      });
      return json({ token: token.name, model: liveModel });
    }
    if (action === "transcribe") {
      const audio = typeof body?.audio === "string" ? body.audio : "";
      const mime = String(body?.mime ?? "audio/webm").split(";")[0].replace("audio/mp4", "audio/m4a").replace("audio/x-m4a", "audio/m4a");
      if (!audio) return json({ error: "No se ha recibido audio" }, 400);
      if (audio.length > MAX_AUDIO_B64) return json({ error: "La grabación es demasiado larga" }, 413);
      const r = await gemini(ai, chatModels, {
        system_instruction: TRANSCRIBE_SYSTEM,
        input: [{ type: "audio", data: audio, mime_type: mime }],
      }, 30000);
      logUsage("transcribe", r);
      return json({ text: (r.output_text ?? "").trim() });
    }
    if (action === "feedback") {
      if (!history.some((t) => t.role === "user")) return json({ error: "No has dicho nada todavía" }, 400);
      const r = await gemini(ai, reviewModels, {
        system_instruction: feedbackSystem(level),
        input: `Scenario: ${scenario}\n\n${transcript(history)}`,
        response_format: { type: "text", mime_type: "application/json", schema: FEEDBACK_SCHEMA },
        generation_config: { thinking_level: "low" },
      }, 30000);
      logUsage("feedback", r);
      if (!r.output_text) return json({ error: "Respuesta vacía de la IA" }, 502);
      return json(JSON.parse(r.output_text));
    }
    return json({ error: "Acción no válida" }, 400);
  } catch (e) {
    const status = (e as { status?: number })?.status;
    if (status === 429) return json({ error: "Has llegado al límite gratuito de la IA por ahora; espera un minuto (o hasta mañana)" }, 429);
    if (status === 401 || status === 403) return json({ error: "La clave de la IA no es válida" }, 500);
    if (status === 504) return json({ error: "La IA está tardando demasiado; inténtalo otra vez" }, 504);
    console.error(e);
    if (status) return json({ error: `Error de la IA (${status})` }, 502);
    return json({ error: "Error inesperado del tutor" }, 500);
  }
});
