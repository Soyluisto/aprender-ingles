// Música de fondo de las mazmorras andadas. Las pistas ya vienen grabadas bajitas (-26 LUFS):
// en iPhone la web no puede bajar el volumen, así que no depende solo de `volume`.
const list = (name, n) => Array.from({ length: n }, (_, i) => `music/${name}-${i + 1}.m4a`);
const TRACKS = {
  crypt: list("crypt", 3), deep: list("deep", 3), desert: list("desert", 3),
  forge: list("forge", 3), gaze: list("vault", 3), library: list("library", 3), vault: list("vault", 3),
  boss: list("boss", 5),
};
const VOLUME = 0.6, KEY = "dot-music-off";

const audio = new Audio();
audio.preload = "none";
let mood = null, at = 0, held = false, fade = 0;

export const isMuted = () => localStorage.getItem(KEY) === "1";

function ramp(to, then) {
  clearInterval(fade);
  const from = audio.volume;
  let i = 0;
  fade = setInterval(() => {
    audio.volume = from + (to - from) * (++i / 10);
    if (i < 10) return;
    clearInterval(fade);
    then?.();
  }, 60);
}

/** Si el navegador no deja sonar sin un toque, se vuelve a intentar en el siguiente. */
function resume() {
  if (!mood || held || isMuted() || document.hidden) return;
  audio.play().then(() => ramp(VOLUME), () => {});
}

function load() {
  audio.src = TRACKS[mood][at % TRACKS[mood].length];
  audio.volume = 0;
  resume();
}

/** Suena la música de `next`. Se puede llamar las veces que haga falta: si ya suena, no hace nada. */
export function play(next) {
  if (!TRACKS[next]) return stop();
  if (next === mood) { if (audio.paused) resume(); return; }
  const playing = mood && !audio.paused;
  mood = next;
  at = Math.floor(Math.random() * TRACKS[mood].length);
  if (playing) ramp(0, load); else load();
}

export function stop() {
  if (!mood) return;
  mood = null;
  ramp(0, () => audio.pause());
}

export function toggleMute() {
  localStorage.setItem(KEY, isMuted() ? "0" : "1");
  if (isMuted()) audio.pause(); else resume();
  return isMuted();
}

/** Calla la música mientras el micrófono graba. */
export function hold(on) {
  held = on;
  if (on) audio.pause(); else resume();
}

audio.addEventListener("ended", () => { if (mood) { at++; load(); } });
document.addEventListener("visibilitychange", () => (document.hidden ? audio.pause() : resume()));
for (const type of ["pointerdown", "keydown"]) document.addEventListener(type, () => { if (audio.paused) resume(); });
