// Modo "Llamada" del tutor: conversación por voz en tiempo real con Gemini Live.
// El servidor (función tutor, acción live_token) crea un token temporal de un solo uso
// con el modelo y las instrucciones ya fijados; aquí solo se usa ese token.
// Turnos manuales: pulsas para hablar y otra vez para terminar (así no te corta).
import { GoogleGenAI, Modality } from "./vendor/genai-live.min.mjs";

const IN_RATE = 16000;   // audio que se envía: PCM 16 bits, 16 kHz, mono
const OUT_RATE = 24000;  // audio que llega: PCM 16 bits, 24 kHz, mono

const WORKLET = `class MicCapture extends AudioWorkletProcessor {
  process(inputs) { const ch = inputs[0] && inputs[0][0]; if (ch) this.port.postMessage(ch.slice(0)); return true; }
}
registerProcessor("mic-capture", MicCapture);`;

function toBase64(bytes) {
  let s = "";
  for (let i = 0; i < bytes.length; i += 0x8000) s += String.fromCharCode.apply(null, bytes.subarray(i, i + 0x8000));
  return btoa(s);
}

// Convierte muestras float a PCM16 a 16 kHz (promediando bloques).
function downsample(f32, rate) {
  const ratio = rate / IN_RATE;
  const n = Math.floor(f32.length / ratio);
  const out = new Int16Array(n);
  for (let i = 0; i < n; i++) {
    const a = Math.floor(i * ratio), b = Math.min(f32.length, Math.floor((i + 1) * ratio));
    let sum = 0; for (let j = a; j < b; j++) sum += f32[j];
    const v = Math.max(-1, Math.min(1, sum / Math.max(1, b - a)));
    out[i] = v < 0 ? v * 0x8000 : v * 0x7fff;
  }
  return out;
}

/**
 * Abre la llamada. Callbacks:
 *  onState("connecting" | "ready" | "listening" | "thinking" | "speaking")
 *  onText(role "user" | "tutor", textoParcial)   — transcripción en directo
 *  onTurnEnd()                                    — el tutor terminó de hablar
 *  onClose(motivo|null)                           — la llamada se cerró
 */
export async function startLive({ token, model, onState, onText, onTurnEnd, onClose }) {
  onState("connecting");
  const stream = await navigator.mediaDevices.getUserMedia({
    audio: { echoCancellation: true, noiseSuppression: true, autoGainControl: true, channelCount: 1 },
  });

  // Reproducción del audio del tutor
  const outCtx = new AudioContext();
  let playHead = 0; const sources = new Set();
  const play = (b64) => {
    const bin = atob(b64); const bytes = new Uint8Array(bin.length);
    for (let i = 0; i < bin.length; i++) bytes[i] = bin.charCodeAt(i);
    const pcm = new Int16Array(bytes.buffer, 0, bytes.length >> 1);
    if (!pcm.length) return;
    const buf = outCtx.createBuffer(1, pcm.length, OUT_RATE);
    const ch = buf.getChannelData(0);
    for (let i = 0; i < pcm.length; i++) ch[i] = pcm[i] / 32768;
    const src = outCtx.createBufferSource(); src.buffer = buf; src.connect(outCtx.destination);
    const t = Math.max(outCtx.currentTime + 0.05, playHead);
    src.start(t); playHead = t + buf.duration; sources.add(src);
    src.onended = () => { sources.delete(src); if (!sources.size && !talking) onState(modelDone ? "ready" : "thinking"); };
    onState("speaking");
  };
  const stopPlayback = () => { sources.forEach((s) => { try { s.stop(); } catch { /* ya parado */ } }); sources.clear(); playHead = 0; };

  // Captura del micrófono
  const inCtx = new AudioContext();
  const url = URL.createObjectURL(new Blob([WORKLET], { type: "application/javascript" }));
  await inCtx.audioWorklet.addModule(url); URL.revokeObjectURL(url);
  const micNode = new AudioWorkletNode(inCtx, "mic-capture");
  inCtx.createMediaStreamSource(stream).connect(micNode);
  let talking = false, modelDone = true, pending = [], pendingLen = 0, session = null, closed = false;
  const flush = () => {
    if (!pendingLen || !session) return;
    const all = new Float32Array(pendingLen); let o = 0;
    for (const p of pending) { all.set(p, o); o += p.length; }
    pending = []; pendingLen = 0;
    const pcm = downsample(all, inCtx.sampleRate);
    session.sendRealtimeInput({ audio: { data: toBase64(new Uint8Array(pcm.buffer)), mimeType: `audio/pcm;rate=${IN_RATE}` } });
  };
  micNode.port.onmessage = (e) => {
    if (!talking) return;
    pending.push(e.data); pendingLen += e.data.length;
    if (pendingLen >= inCtx.sampleRate / 10) flush(); // ~100 ms
  };

  const cleanup = () => {
    if (closed) return; closed = true;
    talking = false; stopPlayback();
    stream.getTracks().forEach((t) => t.stop());
    inCtx.close().catch(() => {}); outCtx.close().catch(() => {});
    try { session?.close(); } catch { /* ya cerrada */ }
  };

  const ai = new GoogleGenAI({ apiKey: token, httpOptions: { apiVersion: "v1alpha" } });
  session = await ai.live.connect({
    model,
    config: { responseModalities: [Modality.AUDIO] }, // el resto lo fija el token del servidor
    callbacks: {
      onmessage: (m) => {
        const sc = m.serverContent;
        if (m.setupComplete) onState("ready");
        if (!sc) return;
        if (sc.interrupted) stopPlayback();
        if (sc.inputTranscription?.text) onText("user", sc.inputTranscription.text);
        if (sc.outputTranscription?.text) onText("tutor", sc.outputTranscription.text);
        if (sc.modelTurn?.parts) { modelDone = false; for (const p of sc.modelTurn.parts) if (p.inlineData?.data) play(p.inlineData.data); }
        if (sc.turnComplete) { modelDone = true; onTurnEnd(); if (!sources.size && !talking) onState("ready"); }
      },
      onerror: (e) => { if (!closed) { cleanup(); onClose(e?.message || "Error de conexión"); } },
      onclose: (e) => { if (!closed) { cleanup(); onClose(e?.code === 1000 ? null : (e?.reason || "Se cortó la llamada")); } },
    },
  });
  if (outCtx.state === "suspended") outCtx.resume().catch(() => {});

  return {
    // El tutor saluda primero
    greet: () => session.sendClientContent({ turns: [{ role: "user", parts: [{ text: "Start the conversation now: greet me in character and ask the first question." }] }], turnComplete: true }),
    startTalking: () => {
      if (closed || talking) return;
      stopPlayback(); talking = true; pending = []; pendingLen = 0;
      if (inCtx.state === "suspended") inCtx.resume().catch(() => {});
      session.sendRealtimeInput({ activityStart: {} });
      onState("listening");
    },
    stopTalking: () => {
      if (closed || !talking) return;
      flush(); talking = false;
      session.sendRealtimeInput({ activityEnd: {} });
      modelDone = false; onState("thinking");
    },
    isTalking: () => talking,
    hangup: () => cleanup(),
  };
}
