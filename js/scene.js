// Dibujo en pixel art: iconos del atlas para el HTML y la escena animada del combate (canvas).
import { ATLAS, ATLAS_COLS, ATLAS_ROWS, BIG, BIG_COLS, BIG_ROWS, TILE } from "./atlas.js";
import { HEROES, heroSheet } from "./rpg.js";
import { bossSize, drawBoss } from "./bosses.js";
import { HERO, MONSTERS, monsterImage } from "./monsters.js";
import { wornItem } from "./items.js";

const sheet = new Image();
sheet.src = "img/atlas.png";

// Los jefes van aparte: un PNG de 96x96 por jefe (img/bosses/boss_….png), que se carga cuando hace falta.
const BOSS = 96, bosses = {};
const isBoss = (name) => name.startsWith("boss_");
function bossImage(name) {
  if (!bosses[name]) { bosses[name] = new Image(); bosses[name].src = `img/bosses/${name}.png`; }
  return bosses[name];
}

// Capas del muñeco, de atrás hacia delante: se ve todo lo que lleva puesto.
const NAKED = { legs: "pants", boots: "boots" }; // ropa de debajo, para los huecos vacíos
const CROWNS = ["hadnot_crown", "might_crown", "crypt_head3"].map((c) => `doll_${c}`); // con estas se sigue viendo el pelo
export function heroLayers(rpg, shield = false) {
  const doll = (slot) => {
    const it = wornItem(rpg, slot), id = it && `doll_${it.base}`;
    if (slot === "off" && ATLAS[`${id}_off`]) return `${id}_off`;
    if (slot === "ring2" && ATLAS[`${id}_2`]) return `${id}_2`;
    return it && ATLAS[id] ? id : NAKED[slot];
  };
  const hat = doll("head"), hair = HEROES[rpg.hero].hair.filter((h) => h === "beard" || !hat || CROWNS.includes(hat));
  return ["cloak", `base_${rpg.hero}`, doll("legs"), doll("boots"), doll("chest"), doll("belt"), doll("shoulders"), ...hair, doll("head"), doll("trinket"), doll("bracers"),
    doll("main"), doll("off") || (shield && "doll_shield"), doll("ring1"), doll("ring2")].filter(Boolean);
}
/** Icono de una pieza de equipo. Los de jefe son de 64x64 y van en su propia imagen. */
export function itemIcon(base, size = 48) {
  if (!BIG[base]) return sprite(base, size);
  const [c, r] = BIG[base];
  return `<i class="spr ${size < 64 ? "fine" : ""}" aria-hidden="true" style="width:${size}px;height:${size}px;background:url(img/uniques.png) -${c * size}px -${r * size}px / ${BIG_COLS * size}px ${BIG_ROWS * size}px"></i>`;
}

/** Uno o varios sprites superpuestos como HTML. size = píxeles por casilla. */
export function sprite(names, size = 32, cls = "") {
  const list = [].concat(names), h = ATLAS[list[0]][2] || 1;
  const bg = list.map((n) => `url(img/atlas.png) -${ATLAS[n][0] * size}px -${ATLAS[n][1] * size}px / ${ATLAS_COLS * size}px ${ATLAS_ROWS * size}px`).reverse().join(",");
  return `<i class="spr ${cls}" aria-hidden="true" style="width:${size}px;height:${size * h}px;background:${bg}"></i>`;
}

/** El héroe tal como se le ve andando: una de las cuatro vistas de su hoja. */
export const heroPic = (hero, look, size = 64) => `<i class="spr" aria-hidden="true" style="width:${size}px;height:${size}px;background:url(${heroSheet(hero, look)}) ${(size - size * HERO.cell / 64) / 2}px ${size - size * HERO.foot / 64 - size / 32}px / ${size * 5 * HERO.cell / 64}px ${size * 4 * HERO.cell / 64}px no-repeat"></i>`;

export const bossPic = (name, size = 96) => `<img class="spr" src="img/bosses/${name}.png" width="${size}" height="${size}" alt="">`;

// ---------------------------------------------------------------- escena
const W = 224, H = 128, SCALE = 3, FLOOR_Y = 112; // tamaño lógico; el canvas se dibuja al triple
const HERO_X = 58, FOE_X = 164;
const calm = matchMedia("(prefers-reduced-motion: reduce)");

export function createScene(canvas) {
  canvas.width = W * SCALE; canvas.height = H * SCALE;
  const g = canvas.getContext("2d");
  g.imageSmoothingEnabled = false;
  const tmp = document.createElement("canvas"); tmp.width = BOSS; tmp.height = 128;
  const tg = tmp.getContext("2d"); tg.imageSmoothingEnabled = false;
  const back = document.createElement("canvas"); back.width = W; back.height = H;

  let state = { hero: [], foe: null, prop: null, rage: false, theme: "crypt" };
  let fx = [];            // { kind, t0, ms, … }
  const add = (kind, ms, data = {}) => fx.push({ kind, t0: performance.now(), ms, ...data });

  const tile = (ctx, name, x, y, s = 1) => {
    const [c, r, h = 1] = ATLAS[name];
    ctx.drawImage(sheet, c * TILE, r * TILE, TILE, h * TILE, x, y, TILE * s, h * TILE * s);
  };
  // Las paredes y el suelo salen del tema: "crypt" usa wall0…, los demás desert_wall0…
  const LIGHT = { crypt: "#ff9a3c", desert: "#ffc65c", forge: "#ff5a24", vault: "#8fa8ff", deep: "#3fd9e8", library: "#c48bff", wild: "#8fe06a", town: "#ffb45c" };
  let painted = null;
  const pictures = {};
  const picture = (src) => (pictures[src] ||= Object.assign(new Image(), { src, onload: () => (painted = null) })); // al llegar, se vuelve a pintar el fondo
  function paintBack() {
    painted = `${state.theme} ${state.back || ""}`;
    const own = state.back && picture(state.back);
    if (own?.complete && own.naturalWidth) return void back.getContext("2d").drawImage(own, 0, 0, W, H);
    const b = back.getContext("2d"), pre = state.theme === "crypt" ? "" : `${state.theme}_`;
    for (let x = 0; x < 7; x++) {
      tile(b, x === 3 && !pre ? "wall_skull" : `${pre}wall${x % 4}`, x * 32, 0);
      tile(b, (x === 1 || x === 5) && !pre ? "wall_torch" : `${pre}wall${(x * 3 + 1) % 4}`, x * 32, 32);
      tile(b, `${pre}floor${x % 4}`, x * 32, 64); tile(b, `${pre}floor${(x + 2) % 4}`, x * 32, 96);
    }
    const shade = b.createLinearGradient(0, 56, 0, 72);
    shade.addColorStop(0, "rgba(0,0,0,0)"); shade.addColorStop(0.5, "rgba(0,0,0,.6)"); shade.addColorStop(1, "rgba(0,0,0,0)");
    b.fillStyle = shade; b.fillRect(0, 56, W, 16);
  }
  // Figura a doble tamaño, apoyada en el suelo. white = destello al recibir un golpe.
  function figure(layers, x, { dx = 0, dy = 0, white = 0, alpha = 1, squash = 0, flip = false } = {}) {
    if (layers[0].startsWith("mon:")) return monster(layers[0].slice(4), x, { dx, dy, white, alpha, squash });
    if (bossSize(layers[0])) return lord(layers[0], x, { dx, dy, white, alpha, squash });
    const boss = isBoss(layers[0]) && bossImage(layers[0]);
    if (boss && !boss.naturalWidth) return; // aún se está descargando
    const w = boss ? BOSS : 64, h = boss ? BOSS : (ATLAS[layers[0]][2] || 1) * 64;
    tg.clearRect(0, 0, BOSS, 128);
    if (boss) tg.drawImage(boss, 0, 0); else for (const l of layers) tile(tg, l, 0, 0, 2);
    if (white) {
      tg.globalCompositeOperation = "source-atop"; tg.fillStyle = `rgba(255,255,255,${white})`; tg.fillRect(0, 0, BOSS, 128);
      tg.globalCompositeOperation = "source-over";
    }
    g.globalAlpha = alpha * 0.45; g.fillStyle = "#000";
    g.beginPath(); g.ellipse(x + dx, FLOOR_Y - 2, boss ? 38 : 22, 5, 0, 0, 7); g.fill();
    g.globalAlpha = alpha;
    const left = Math.round(x - w / 2 + dx), top = Math.round(FLOOR_Y - h + squash + dy);
    if (flip) { g.save(); g.translate(left * 2 + w, 0); g.scale(-1, 1); }
    g.drawImage(tmp, 0, 0, w, h, left, top, w, h - squash);
    if (flip) g.restore();
    g.globalAlpha = 1;
  }
  // Un monstruo de mazmorra, mirando al héroe (fila 3 de su hoja), a su talla.
  function monster(id, x, { dx, dy, white, alpha, squash }) {
    const m = MONSTERS[id], img = monsterImage(id), size = Math.round(m.cell * 1.5);
    if (!img.complete || !img.naturalWidth) return;
    const left = Math.round(x - size / 2 + dx), top = Math.round(FLOOR_Y - 2 - m.foot * 1.5 + squash + dy - (m.floats ? 6 : 0));
    g.globalAlpha = alpha * 0.45; g.fillStyle = "#000"; g.beginPath(); g.ellipse(x + dx, FLOOR_Y - 2, m.tall * 0.42, 5, 0, 0, 7); g.fill();
    g.globalAlpha = alpha;
    if (white) g.filter = `brightness(${1 + white * 3})`;
    g.drawImage(img, 0, 3 * m.cell, m.cell, m.cell, left, top, size, size - squash);
    g.filter = "none"; g.globalAlpha = 1;
  }
  // Un jefe de mazmorra: su tira respirando, con la sombra debajo. La escena mide 128 de alto, así que el mayor se queda en 120.
  function lord(name, x, { dx, dy, white, alpha, squash }) {
    const size = Math.min(120, Math.round(bossSize(name) * 0.88));
    g.globalAlpha = alpha * 0.5; g.fillStyle = "#000"; g.beginPath(); g.ellipse(x + dx, FLOOR_Y - 1, size * 0.36, 6, 0, 0, 7); g.fill();
    g.globalAlpha = alpha;
    if (white) g.filter = `brightness(${1 + white * 3})`;
    drawBoss(g, name, x + dx, FLOOR_Y + 1 + squash + dy, size, performance.now(), { still: calm.matches, height: size - squash });
    g.filter = "none"; g.globalAlpha = 1;
  }
  function glow(x, y, r, color, a) {
    const l = g.createRadialGradient(x, y, 0, x, y, r);
    l.addColorStop(0, color); l.addColorStop(1, "rgba(0,0,0,0)");
    g.globalCompositeOperation = "lighter"; g.globalAlpha = a; g.fillStyle = l; g.fillRect(x - r, y - r, r * 2, r * 2);
    g.globalAlpha = 1; g.globalCompositeOperation = "source-over";
  }

  function draw(now) {
    fx = fx.filter((f) => now - f.t0 < f.ms);
    const p = (kind, who) => { const f = fx.find((e) => e.kind === kind && (!who || e.who === who)); return f ? Math.max(0, (now - f.t0) / f.ms) : null; };
    const still = calm.matches;
    const shake = !still && p("shake") !== null ? Math.round(Math.sin(now / 18) * 3 * (1 - p("shake"))) : 0;
    g.setTransform(SCALE, 0, 0, SCALE, shake * SCALE, 0);
    if (painted !== `${state.theme} ${state.back || ""}`) paintBack();
    g.drawImage(back, 0, 0);
    const flick = still ? 0.5 : 0.45 + Math.sin(now / 90) * 0.05 + Math.sin(now / 37) * 0.04;
    const light = LIGHT[state.theme], strength = state.back ? flick * 0.4 : flick; glow(48, 44, 58, light, strength); glow(176, 44, 58, light, strength);

    const bob = (off) => (still ? 0 : Math.sin(now / 320 + off) > 0 ? 1 : 0) * 2;
    const swing = (who) => { const t = p("lunge", who); return t === null || still ? 0 : Math.sin(t * Math.PI) * 26; };
    const dodge = (who) => { const t = p("dodge", who); return t === null || still ? 0 : Math.sin(t * Math.PI) * 22; };
    const flash = (who) => { const t = p("flash", who); return t === null ? 0 : 0.85 * (1 - t); };

    const prop = state.propImage && picture(state.propImage);
    if (prop) { if (prop.complete && prop.naturalWidth) g.drawImage(prop, FOE_X - 32, FLOOR_Y - 62, 64, 64); }
    else if (state.prop === "camp") {
      const f = still ? 0 : Math.floor(now / 130) % 4;
      glow(FOE_X - 20, 96, 64, "#ff8a2a", flick + 0.15);
      tile(g, `fire${f}`, FOE_X - 52, FLOOR_Y - 62, 2);
    } else if (state.prop) tile(g, state.prop, FOE_X - 32, FLOOR_Y - 60, 2);

    if (state.foe) {
      const d = p("die"), duel = Array.isArray(state.foe), layers = [].concat(state.foe); // en la Arena el rival es otro personaje por capas, mirando al héroe
      if (state.rage) glow(FOE_X, 68, 70, "#ff2a1a", 0.35 + (still ? 0 : Math.sin(now / 200) * 0.1));
      if (d !== null) figure(layers, FOE_X, { flip: duel, alpha: 1 - d, white: 1 - d, squash: d * 40 });
      else if (!state.dead) figure(layers, FOE_X, { flip: duel, dx: dodge("foe") - swing("foe"), squash: bob(1.5), white: flash("foe") });
    }
    if (state.hero.length) figure(state.hero, HERO_X, { dx: swing("hero") - dodge("hero"), squash: state.down ? 40 : bob(0), white: flash("hero"), alpha: state.down ? 0.5 : 1 });

    for (const f of fx) {
      const t = (now - f.t0) / f.ms;
      if (t < 0) continue;
      if (f.kind === "slash" && !still) {
        g.strokeStyle = f.crit ? "#ffd84a" : "#fff"; g.lineWidth = f.crit ? 4 : 2; g.globalAlpha = 1 - t;
        g.beginPath(); g.arc(f.x - 26, 62, 38, -0.9 + t * 0.6, -0.9 + t * 0.6 + 1.5); g.stroke(); g.globalAlpha = 1;
      }
      if (f.kind === "orb" && !still) { const way = f.back ? -1 : 1, from = (f.back ? FOE_X : HERO_X) + 20 * way, x = from + ((f.back ? HERO_X : FOE_X) - from) * t; glow(x, 66, 26, f.color, 0.9); g.fillStyle = "#fff"; g.fillRect(Math.round(x) - 3, 63, 6, 6); }
      if (f.kind === "burst") glow(f.back ? HERO_X : FOE_X, 66, 30 + t * 50, f.color, (1 - t) * 0.9);
      if (f.kind === "beam" && !still) { // columna de luz del golpe final
        g.globalAlpha = (1 - t) * 0.9; g.fillStyle = "#fff3c4"; const w = 46 * (1 - t); g.fillRect(FOE_X - w / 2, 0, w, H); g.globalAlpha = 1;
      }
      if (f.kind === "text") {
        g.globalAlpha = Math.min(1, (1 - t) * 2.5);
        g.font = `${f.size}px "Jersey 15", monospace`; g.textAlign = "center"; g.lineJoin = "round";
        const y = f.y - (still ? 0 : t * 16);
        g.lineWidth = 4; g.strokeStyle = "#120d0a"; g.strokeText(f.text, f.x, y); g.fillStyle = f.color; g.fillText(f.text, f.x, y);
        g.globalAlpha = 1;
      }
    }
    const v = g.createRadialGradient(W / 2, 72, 60, W / 2, 72, 135);
    v.addColorStop(0, "rgba(0,0,0,0)"); v.addColorStop(1, "rgba(0,0,0,.65)");
    g.fillStyle = v; g.fillRect(-8, 0, W + 16, H);
  }

  let lastFrame = 0;
  function loop(now) {
    if (!canvas.isConnected) return; // se salió de la mazmorra: la animación termina sola
    if (now - lastFrame > 30) { lastFrame = now; draw(now); }
    requestAnimationFrame(loop);
  }
  const start = () => { paintBack(); requestAnimationFrame(loop); };
  if (sheet.complete && sheet.naturalWidth) start(); else sheet.addEventListener("load", start, { once: true });

  const text = (x, y, str, color, size = 16, delay = 0, ms = 1300) => { fx.push({ kind: "text", t0: performance.now() + delay, ms, x, y, text: str, color, size }); };
  return {
    set(next) { state = { ...state, dead: false, down: false, ...next }; },
    clear() { fx = []; },
    heroHits(dmg, crit, kill) {
      add("lunge", 320, { who: "hero" }); add("slash", 320, { x: FOE_X, crit }); add("flash", 380, { who: "foe" });
      if (crit) { add("shake", 380); text(FOE_X, 34, "CRITICAL!", "#ffd84a", 13); }
      text(FOE_X, 56, `-${dmg}`, crit ? "#ffd84a" : "#fff", crit ? 24 : 18);
      if (kill) { state.dead = true; add("die", 700); }
    },
    foeHits(dmg, blocked, dodged) {
      add("lunge", 320, { who: "foe" });
      if (dodged) { add("dodge", 420, { who: "hero" }); return text(HERO_X, 48, "Dodged!", "#7be0c8", 14); }
      if (blocked) return text(HERO_X, 48, "Blocked!", "#8fd0ff", 14);
      add("slash", 320, { x: HERO_X + 24 }); add("flash", 380, { who: "hero" }); add("shake", 300);
      text(HERO_X, 48, `-${dmg}`, "#ff6b5e", 20);
    },
    spell({ name, color, dmg, heal }) { // la bola sale del héroe después del golpe
      fx.push({ kind: "orb", t0: performance.now() + 260, ms: 420, color }, { kind: "burst", t0: performance.now() + 660, ms: 520, color });
      text(W / 2, 96, name, color, 15, 260, 1700); text(FOE_X, 78, `-${dmg}`, color, 22, 680);
      if (heal) text(HERO_X, 48, `+${heal}`, "#7be08a", 18, 680);
    },
    /** Un suceso de un combate de la Arena (ver fight en arena.js). who = 1 es el rival; last = golpe que decide. */
    duel({ who, kind, dmg, crit, heal, name, color }, last) {
      const [me, it, mine, theirs] = who ? ["foe", "hero", FOE_X, HERO_X] : ["hero", "foe", HERO_X, FOE_X], hurt = who ? "#ff6b5e" : "#fff";
      if (kind === "spell") {
        const t0 = performance.now(), back = !!who;
        fx.push({ kind: "orb", t0, ms: 380, color, back }, { kind: "burst", t0: t0 + 360, ms: 480, color, back }, { kind: "flash", t0: t0 + 360, ms: 380, who: it });
        text(W / 2, 40, name, color, 16, 0, 1300); text(theirs, 56, `-${dmg}`, color, 24, 360, 1000);
      } else {
        add("lunge", 320, { who: me });
        if (kind === "dodge") { add("dodge", 420, { who: it }); text(theirs, 48, "Dodged!", "#7be0c8", 14, 0, 900); }
        if (kind === "block") text(theirs, 48, "Blocked!", "#8fd0ff", 14, 0, 900);
        if (kind === "hit") {
          add("slash", 320, { x: who ? theirs + 24 : theirs, crit }); add("flash", 380, { who: it });
          if (crit) { add("shake", 300); text(theirs, 34, "CRITICAL!", "#ffd84a", 13, 0, 900); }
          text(theirs, 56, `-${dmg}`, crit ? "#ffd84a" : hurt, crit ? 24 : 18, 0, 900);
        }
      }
      if (heal) text(mine, 74, `+${heal}`, "#7be08a", 15, 100, 900);
      if (last && who) state.down = true;
      if (last && !who) { state.dead = true; add("die", 700); }
    },
    fatality() {
      add("lunge", 420, { who: "hero" }); add("shake", 900); add("beam", 900); add("flash", 700, { who: "foe" });
      for (let i = 0; i < 3; i++) fx.push({ kind: "slash", t0: performance.now() + i * 160, ms: 380, x: FOE_X + (i - 1) * 8, crit: true });
      text(W / 2, 66, "FATALITY", "#ff4b3a", 40, 200, 2400);
      state.dead = true; fx.push({ kind: "die", t0: performance.now() + 350, ms: 1100 });
    },
    miss() { text(FOE_X, 50, "It holds on!", "#ffd84a", 16); },
    heal(amount) { text(HERO_X, 48, `+${amount}`, "#7be08a", 18); },
  };
}
