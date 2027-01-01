// La mazmorra de movimiento libre: se anda por el plano, los enemigos persiguen por turnos y al tocarlos empieza el combate de siempre.
// El estado vive en run.map (se guarda con la partida); el combate, las preguntas y el botín siguen en rpg.js y adventure.js.
import { ATLAS } from "./atlas.js";
import { HERO, MONSTERS, monsterImage } from "./monsters.js";
import { bossSize, bossStrip, drawBoss } from "./bosses.js";
import { DUNGEON_MAPS } from "./dungeon-maps.js";
import { lookImage, lookOf } from "./dungeon-look.js";

const T = 32, VIEW = 11, STEP = 190, IDLE = 1400, INTRO = 1250, WAKE = 4200, THRONE_B = [7 * T, 4.6 * T];
const DIRS = [[0, -1], [0, 1], [-1, 0], [1, 0]];
const calm = matchMedia("(prefers-reduced-motion: reduce)").matches;
const image = (src) => { const i = new Image(); i.src = src; return i; };
const atlas = image("img/atlas.png");
/** Plantas de exploración de una mazmorra; detrás van la antecámara y la sala del jefe. */
export const depthOf = (id) => DUNGEON_MAPS[id].floors.length - 2;
const barrelImg = image("img/dungeon/barrel.png"), bonesImg = image("img/dungeon/bones.png"), EPIC = image("img/dungeon/epic.png");
const artCache = {};
const artOf = (id) => (artCache[id] ||= Object.fromEntries([..."abngpct"].filter((p) => p !== "t" || id === "crypt").map((p) => [p, image(`img/dungeon/${id}-${p}.png`)])
  .concat(["light", "trap", "bars", "barrel"].filter((p) => lookOf(id)[p]).map((p) => [p, image(lookImage(id, p))]))
  .concat((lookOf(id).extra || []).map((p) => [p, image(lookImage(id, p))]))));
export const campPicture = (id) => `img/dungeon/${id}-c.png`;
export const isMapped = (id) => !!DUNGEON_MAPS[id];
export const bossStory = (dungeon, sprite) => DUNGEON_MAPS[dungeon]?.bosses[sprite.replace(/_2$/, "")];
const tile = (c, name, x, y, s = 1) => { const [col, row, h = 1] = ATLAS[name]; c.drawImage(atlas, col * T, row * T, T, h * T, x, y, T * s, h * T * s); };

// lo que se está pintando ahora mismo (solo hay una vista a la vez)
let g, S, L, MAP, FLOOR_NO, cam = null;
const at = (x, y) => (MAP[y] && MAP[y][x]) || "#";
const opaque = (x, y) => "#TDXLPE".includes(at(x, y)); // los barrotes paran, pero se ve a través
const isWall = opaque;

// ---------------------------------------------------------------- repartir lo de cada planta
/** Coloca lo de una planta la primera vez que se pisa. */
function fillFloor(run, n, rnd) {
  const map = run.map, data = DUNGEON_MAPS[run.dungeon].floors[n], grid = data.map, foes = [], things = [];
  const cells = [], marks = [];
  let start = [0, 0];
  grid.forEach((row, y) => [...row].forEach((c, x) => { if (c === "H") start = [x, y]; if ("rswo".includes(c)) marks.push([x, y]); }));
  // suelo al que se llega sin abrir nada
  const seen = new Set([start + ""]), queue = [start], blocked = blockedCells(data);
  while (queue.length) {
    const [x, y] = queue.shift();
    for (const [dx, dy] of DIRS) {
      const c = grid[y + dy]?.[x + dx], k = [x + dx, y + dy] + "";
      if (!c || seen.has(k) || !".rswo".includes(c) || blocked.has((x + dx) + "," + (y + dy))) continue;
      seen.add(k); queue.push([x + dx, y + dy]);
      if (Math.abs(x + dx - start[0]) + Math.abs(y + dy - start[1]) > 5 && !data.spikes?.includes((x + dx) + "," + (y + dy))) cells.push([x + dx, y + dy]);
    }
  }
  const taken = new Set();
  const spot = (list) => { const free = list.filter((p) => !taken.has(p + "")); if (!free.length) return null; const p = free[Math.floor(rnd() * free.length)]; taken.add(p + ""); return p; };
  for (const i of map.place[n]) {
    const { type } = run.steps[i];
    if (type === "chest") continue; // se abre en el cofre de la planta
    const wide = type === "foe" && MONSTERS[run.steps[i].sprite]?.big && spot([...marks, ...cells].filter(([x, y]) => [-1, 0, 1].every((dy) => [-1, 0, 1].every((dx) => ".rswo".includes(grid[y + dy]?.[x + dx] || "#")))));
    const p = wide || (type === "foe" && spot(marks)) || spot(cells) || spot(marks);
    if (type === "foe") foes.push({ i, x: p[0], y: p[1] });
    else things.push({ i, type, x: p[0], y: p[1] });
  }
  map.floors[n] = { foes, things, x: start[0], y: start[1] };
}
function blockedCells(data) {
  const out = new Set();
  for (const [kind, x, y] of data.big) for (let i = 0; i < ("tng".includes(kind) ? 2 : 1); i++) out.add((x + i) + "," + y);
  for (const k of data.barrels || []) out.add(k);
  if (data.prisoner) out.add(data.prisoner);
  for (const it of data.puzzle?.items || []) out.add(it.at);
  return out;
}
const an = (w) => (/^[aeiou]/i.test(w) ? "an " : "a ") + w;
const esc = (s) => String(s).replace(/[&<>"]/g, (c) => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;" })[c]);

// ---------------------------------------------------------------- dibujo de piezas
function drawDoor(px, py) {
  const r = (c, a, b, w, h) => { g.fillStyle = c; g.fillRect(px + a, py + b, w, h); };
  r("#b8b5cc", 3, 3, 26, 29); r("#b8b5cc", 7, 1, 18, 2);
  r("#1b0f08", 6, 6, 20, 26); r("#1b0f08", 9, 4, 14, 2);
  r("#7a4722", 7, 7, 18, 25); r("#7a4722", 10, 5, 12, 2);
  for (const a of [12, 18]) r("#4f2c14", a, 6, 1, 26);
  r("#2d2a33", 7, 11, 18, 2); r("#2d2a33", 7, 25, 18, 2); r("#c9a227", 20, 18, 3, 4); r("#1b0f08", 21, 19, 1, 2);
}
function drawMoon(px, py) { // the hidden door: a pale moon that breathes, and a thin seam around the stones
  const r = (c, a, b, w, h) => { g.fillStyle = c; g.fillRect(px + a, py + b, w, h); };
  const k = calm ? .5 : (Math.sin(performance.now() / 600) + 1) / 2;
  const MARKS = { "golden sun": ["255,212,90", [[13, 12, 6, 8], [12, 13, 8, 6], [15, 8, 2, 3], [15, 21, 2, 3], [8, 15, 3, 2], [21, 15, 3, 2]]],
    "red ember": ["255,122,58", [[15, 8, 3, 4], [13, 12, 6, 4], [12, 16, 8, 5], [14, 21, 4, 2]]],
    "white mask": ["235,235,245", [[12, 9, 8, 10], [13, 19, 6, 3]]],
    "blue drop": ["127,200,255", [[15, 8, 2, 4], [14, 12, 4, 3], [12, 15, 8, 6], [14, 21, 4, 2]]],
    "open eye": ["205,150,255", [[11, 13, 10, 6], [13, 11, 6, 10], [8, 15, 3, 2], [21, 15, 3, 2]]],
    "green star": ["159,224,138", [[15, 8, 2, 5], [9, 13, 14, 3], [12, 16, 8, 3], [11, 19, 4, 4], [17, 19, 4, 4]]] };
  const mark = MARKS[L.emblem], tone = mark ? mark[0] : "200,215,255";
  const glow = g.createRadialGradient(px + 16, py + 16, 2, px + 16, py + 16, 15);
  glow.addColorStop(0, `rgba(${tone},${.38 + .24 * k})`); glow.addColorStop(1, `rgba(${tone},0)`);
  g.fillStyle = glow; g.fillRect(px, py, T, T);
  for (const [a, b, w, h] of [[5, 5, 1, 25], [26, 5, 1, 25], [5, 5, 8, 1], [19, 5, 8, 1]]) r("rgba(10,8,16,.6)", a, b, w, h);
  if (mark) for (const [a, b, w, h] of mark[1]) r(`rgb(${tone})`, a, b, w, h);
  else { r("#f4f2d4", 15, 9, 5, 3); r("#f4f2d4", 12, 11, 4, 10); r("#f4f2d4", 15, 20, 5, 3); }
  if (L.emblem === "open eye") r("#1a0a2a", 15, 13, 2, 6);
  if (L.emblem === "white mask") { r("#15100c", 13, 13, 2, 2); r("#15100c", 17, 13, 2, 2); }
}
function drawLever(px, py, name, down) {
  const r = (c, a, b, w, h) => { g.fillStyle = c; g.fillRect(px + a, py + b, w, h); };
  r("#15100c", 7, 3, 18, 26); r("#8a6a34", 8, 4, 16, 24); r("#3a2a18", 9, 5, 14, 22);
  const gold = "#ffd45a";
  const SYM = {"lamp": [["#8fd8ff", 13, 8, 6, 7], ["#e9f8ff", 15, 10, 2, 3], ["#8a6a34", 12, 6, 8, 2], ["#8a6a34", 14, 15, 4, 2]], "pick": [["#b9b6c6", 10, 7, 12, 2], ["#b9b6c6", 10, 9, 2, 2], ["#b9b6c6", 20, 9, 2, 2], ["#8a5a2a", 15, 9, 2, 8]], "dawn": [["#ff9a4a", 12, 11, 8, 4], ["#ff9a4a", 14, 9, 4, 2], ["#e9e4d2", 10, 15, 12, 1]], "noon": [["#ffd45a", 12, 8, 8, 8], ["#fff2b0", 14, 10, 4, 4]], "dusk": [["#b03a2e", 12, 11, 8, 4], ["#b03a2e", 14, 9, 4, 2], ["#5a4a8a", 10, 15, 12, 2]], "fire": [["#ff8a2a", 13, 9, 6, 7], ["#ff8a2a", 15, 5, 3, 4], ["#ffd45a", 15, 11, 2, 4]], "hammer": [["#b9b6c6", 11, 6, 10, 5], ["#8a5a2a", 15, 11, 2, 6]], "water": [["#5ab0ff", 15, 6, 2, 3], ["#5ab0ff", 13, 9, 6, 6], ["#bfe0ff", 14, 10, 2, 2]], "hand": [["#e8b48a", 12, 10, 8, 6], ["#e8b48a", 12, 6, 2, 4], ["#e8b48a", 15, 5, 2, 5], ["#e8b48a", 18, 6, 2, 4]], "eye": [["#e9e4d2", 11, 9, 10, 5], ["#e9e4d2", 13, 8, 6, 7], ["#2a1a6a", 14, 9, 4, 5]], "mouth": [["#c0392b", 11, 9, 10, 2], ["#c0392b", 12, 13, 8, 3], ["#e9e4d2", 13, 11, 6, 2]], "shell": [["#f0c8b0", 12, 8, 8, 6], ["#f0c8b0", 14, 14, 4, 2], ["#b07a6a", 15, 8, 1, 6], ["#b07a6a", 12, 10, 1, 4], ["#b07a6a", 18, 10, 1, 4]], "fish": [["#8ad0d0", 11, 9, 8, 5], ["#8ad0d0", 19, 7, 3, 9], ["#15100c", 13, 10, 2, 2]], "wave": [["#5ab0ff", 10, 10, 4, 3], ["#5ab0ff", 14, 8, 4, 3], ["#5ab0ff", 18, 10, 4, 3], ["#bfe0ff", 10, 14, 12, 2]], "quill": [["#e9e4d2", 17, 5, 3, 4], ["#e9e4d2", 15, 8, 3, 4], ["#e9e4d2", 13, 11, 3, 3], ["#8a5a2a", 11, 14, 3, 2]], "book": [["#7a2a2a", 11, 7, 10, 9], ["#e9e4d2", 13, 8, 7, 7], ["#7a2a2a", 16, 8, 1, 7]], "key": [["#ffd45a", 12, 6, 8, 2], ["#ffd45a", 12, 8, 2, 3], ["#ffd45a", 18, 8, 2, 3], ["#ffd45a", 12, 11, 8, 2], ["#ffd45a", 15, 13, 2, 4], ["#ffd45a", 17, 15, 2, 2]]};
  if (SYM[name]) { for (const [c, a, b, w, h] of SYM[name]) r(c, a, b, w, h); }
  else if (name === "sun") { r(gold, 13, 8, 6, 6); r(gold, 15, 5, 2, 2); r(gold, 15, 15, 2, 2); r(gold, 10, 10, 2, 2); r(gold, 20, 10, 2, 2); }
  else if (name === "moon") { r("#dfe6ff", 13, 6, 6, 10); r("#3a2a18", 16, 8, 5, 6); }
  else if (name === "skull") { r("#e9e4d2", 12, 6, 8, 7); r("#e9e4d2", 14, 13, 4, 3); r("#15100c", 13, 9, 2, 2); r("#15100c", 17, 9, 2, 2); }
  else if (name === "cross") { r(gold, 15, 5, 2, 11); r(gold, 12, 8, 8, 2); }
  else if (name === "candle") { r("#e9e4d2", 14, 9, 4, 7); r("#ff8a2a", 15, 5, 2, 4); r(gold, 15, 7, 2, 2); }
  else { r(gold, 11, 11, 10, 4); r(gold, 11, 7, 2, 4); r(gold, 15, 6, 2, 5); r(gold, 19, 7, 2, 4); }
  r("#0c0806", 14, 17, 4, 9);
  if (down) { r("#b9b6c6", 15, 21, 2, 6); r("#c0392b", 13, 26, 6, 4); } else { r("#b9b6c6", 15, 15, 2, 6); r("#c0392b", 13, 13, 6, 4); }
}
function drawTorch(px, py, t) {
  const r = (c, a, b, w, h) => { g.fillStyle = c; g.fillRect(px + a, py + b, w, h); };
  const f = calm ? 0 : Math.floor(t / 110 + px) % 3;
  r("#3a2413", 14, 17, 4, 9); r("#c9a227", 12, 16, 8, 2);
  r("#e2541b", 12, 9 - f, 8, 7 + f); r("#ff9a2e", 13, 8 - (f === 1 ? 3 : 0), 6, 7); r("#ffe27a", 15, 11 - f, 2, 4);
}
function drawFire(px, py, t) {
  const r = (c, a, b, w, h) => { g.fillStyle = c; g.fillRect(px + a, py + b, w, h); };
  for (const [a, b] of [[5, 22], [9, 26], [19, 26], [23, 22], [14, 28]]) r("#6b6878", a, b, 5, 4); // stones
  r("#3a2010", 7, 21, 18, 4); r("#5a3418", 10, 24, 13, 3);
  const k = calm ? 0 : Math.floor(t / 110) % 3;
  for (const [c, w, h] of [["#c4361c", 14, 16], ["#ff8a2a", 10, 12], ["#ffd45a", 5, 7]])
    for (let i = 0; i < h + (k === 1 ? 2 : k === 2 ? -1 : 0); i++) { const ww = Math.max(1, Math.round(w * (1 - i / (h + 2)))); r(c, 16 - Math.floor(ww / 2) + ((i + k) % 4 === 0 ? 1 : 0), 22 - i, ww, 1); }
}
function drawSpikes(px, py, state) {
  g.fillStyle = "rgba(40,28,20,.55)"; g.fillRect(px + 2, py + 2, 28, 28);
  for (const [a, b] of [[8, 9], [20, 9], [14, 16], [8, 23], [20, 23]]) {
    g.fillStyle = "#0c0806"; g.fillRect(px + a - 1, py + b, 7, 4);
    const h = state === 2 ? 11 : state === 1 ? 4 : 0;
    for (let i = 0; i < h; i++) { const w = Math.max(1, Math.round(5 * (1 - i / h))); g.fillStyle = i > h - 4 ? "#f2f2fa" : "#8f8da0"; g.fillRect(px + a + Math.floor((5 - w) / 2), py + b + 1 - i, w, 1); }
  }
}
function spikeState(off, now) {
  const p = (now + off) % CYCLE;
  return p < 1600 ? 0 : p < 2050 ? 1 : 2;
}
const CYCLE = 2800; // spikes: down, a warning, then up
function drawPlaque(px, py) {
  g.fillStyle = "#15100c"; g.fillRect(px + 4, py + 6, 24, 20); g.fillStyle = "#b7ad97"; g.fillRect(px + 5, py + 7, 22, 18);
  g.fillStyle = "#5b5244"; for (const [b, w] of [[10, 16], [14, 13], [18, 17], [22, 10]]) g.fillRect(px + 8, py + b, w, 2);
}
function drawBars(c, px, py) {
  const r = (color, a, b, w, h) => { c.fillStyle = color; c.fillRect(px + a, py + b, w, h); };
  for (let a = 3; a < 32; a += 7) { r("#15131a", a, 0, 4, 32); r("#7d7a8c", a + 1, 0, 1, 32); r("#4a4757", a + 2, 0, 1, 32); }
  for (const b of [5, 24]) { r("#15131a", 0, b, 32, 4); r("#6b6878", 0, b + 1, 32, 1); }
}
function drawChains(px, py, seed) {
  const r = (c, a, b, w, h) => { g.fillStyle = c; g.fillRect(px + a, py + b, w, h); };
  for (const [a, len] of [[6, 14 + (seed % 9)], [21, 10 + ((seed >> 3) % 12)]]) {
    r("#1b1820", a, 2, 6, 4); r("#8d8a9a", a + 1, 3, 4, 2); // ring in the wall
    for (let b = 5; b < len; b += 4) { const w = (b >> 2) % 2; r("#1b1820", a + 1 + w, b, 4 - w, 5); r("#c4c1d2", a + 2, b + 1, w ? 1 : 2, 3); }
    r("#1b1820", a - 1, len + 1, 8, 7); r("#9a97a8", a, len + 2, 6, 5); r("#1b1820", a + 2, len + 3, 2, 3); // shackle
  }
}
function drawWeb(px, py, side) {
  g.strokeStyle = "rgba(230,230,240,.45)"; g.lineWidth = 1;
  const x = side < 0 ? px : px + T;
  g.beginPath();
  for (const [a, b] of [[16, 0], [13, 9], [0, 15]]) { g.moveTo(x, py); g.lineTo(x - side * a, py + b); }
  for (const k of [.45, .8]) { g.moveTo(x - side * 16 * k, py); g.quadraticCurveTo(x - side * 7 * k, py + 5 * k, x, py + 15 * k); }
  g.stroke();
}
function drawPuddle(px, py, t) {
  g.fillStyle = "rgba(60,110,140,.55)"; g.beginPath(); g.ellipse(px + 16, py + 19, 12, 6, 0, 0, 7); g.fill();
  const k = (t / 1400 + (px % 7) / 7) % 1;
  if (!calm) { g.strokeStyle = `rgba(200,235,255,${.6 * (1 - k)})`; g.beginPath(); g.ellipse(px + 16, py + 19, 3 + 8 * k, 1.5 + 4 * k, 0, 0, 7); g.stroke(); }
}
function drawCracks(px, py) {
  for (const [color, o] of [["#140b05", 0], ["#ffd9a0", 1]]) {
    g.strokeStyle = color; g.lineWidth = 1; g.beginPath();
    g.moveTo(px + 17 + o, py + 6); g.lineTo(px + 13 + o, py + 12); g.lineTo(px + 18 + o, py + 17); g.lineTo(px + 14 + o, py + 26);
    g.moveTo(px + 18 + o, py + 17); g.lineTo(px + 23 + o, py + 20); g.stroke();
  }
}
function drawChest(x, y) {
  const r = (c, a, b, w, h) => { g.fillStyle = c; g.fillRect(x + a, y + b, w, h); };
  r("rgba(0,0,0,.35)", 4, 26, 26, 4);
  if (S.chest) { r("#1b0f08", 4, 5, 24, 10); r("#8a4f24", 6, 7, 20, 6); r("#1b0f08", 4, 15, 24, 13); r("#000", 7, 16, 18, 4); r("#6d3a18", 6, 20, 20, 6); return; }
  r("#1b0f08", 4, 8, 24, 20); r("#9c5a29", 6, 10, 20, 7); r("#6d3a18", 6, 19, 20, 7); r("#c9a227", 6, 17, 20, 2); r("#c9a227", 6, 10, 2, 16); r("#c9a227", 24, 10, 2, 16); r("#ffe27a", 14, 16, 4, 6);
}
const hash = (x, y) => (Math.imul(x, 73856093) ^ Math.imul(y, 19349663)) >>> 3;
const rock = new WeakMap();
function paintCave(map) {
  const w = map[0].length * T, h = map.length * T, out = document.createElement("canvas"); out.width = w; out.height = h;
  const x = out.getContext("2d"), img2 = x.createImageData(w, h), d = img2.data;
  const solidAt = (cx, cy) => cy < 0 || cy >= map.length || cx < 0 || cx >= map[0].length || "#TDXLPE".includes(map[cy][cx]);
  const rand = (a, b) => { let n = Math.imul(a, 374761393) ^ Math.imul(b, 668265263); n = Math.imul(n ^ (n >>> 13), 1274126177); return ((n ^ (n >>> 16)) >>> 0) / 4294967296; };
  const noise = (a, b, s) => { const i = Math.floor(a / s), j = Math.floor(b / s), u = a / s - i, v = b / s - j, q = u * u * (3 - 2 * u), r = v * v * (3 - 2 * v);
    return (rand(i, j) * (1 - q) + rand(i + 1, j) * q) * (1 - r) + (rand(i, j + 1) * (1 - q) + rand(i + 1, j + 1) * q) * r; };
  // how much "rock" there is at a pixel: blended from the four nearest squares, then roughened
  const stone = (a, b) => { const gx = a / T - .5, gy = b / T - .5, i = Math.floor(gx), j = Math.floor(gy), u = gx - i, v = gy - j;
    const val = (solidAt(i, j) * (1 - u) + solidAt(i + 1, j) * u) * (1 - v) + (solidAt(i, j + 1) * (1 - u) + solidAt(i + 1, j + 1) * u) * v;
    return val + (noise(a, b, 13) - .5) * .42 + (noise(a + 99, b + 57, 5) - .5) * .16; };
  const W2 = w / 2, H2 = h / 2, solidPx = new Uint8Array(W2 * H2);
  for (let j = 0; j < H2; j++) for (let i = 0; i < W2; i++) solidPx[j * W2 + i] = stone(i * 2 + 1, j * 2 + 1) > .48;
  const isRock = (i, j) => i < 0 || j < 0 || i >= W2 || j >= H2 || solidPx[j * W2 + i] === 1;
  // flagstones of the floor: uneven pebbles instead of a grid
  const pebble = (a, b) => { const S2 = 15, i = Math.floor(a / S2), j = Math.floor(b / S2); let d1 = 1e9, d2 = 1e9, id = 0;
    for (let di = -1; di <= 1; di++) for (let dj = -1; dj <= 1; dj++) { const cx = (i + di + rand(i + di, j + dj)) * S2, cy = (j + dj + rand(j + dj + 31, i + di)) * S2, q = Math.hypot(a - cx, b - cy);
      if (q < d1) { d2 = d1; d1 = q; id = rand(i + di + 7, j + dj + 3); } else if (q < d2) d2 = q; }
    return [d2 - d1, id]; };
  const FACE_H = 9; // how tall the rock face is, in half pixels
  for (let j = 0; j < H2; j++) for (let i = 0; i < W2; i++) {
    let c;
    const a = i * 2, b = j * 2, grain = rand(i, j) * 12 - 6;
    if (!isRock(i, j)) {
      const [gap, id] = pebble(a, b), tone = 112 + id * 34;
      c = gap < 1.6 ? [66, 58, 52] : [tone + grain + 8, tone + grain - 4, tone + grain - 22];
      let near = 0; for (let k = 1; k <= 5; k++) if (isRock(i, j - k) || isRock(i - k, j) || isRock(i + k, j) || isRock(i, j + k)) { near = 6 - k; break; }
      c = c.map((v) => v * (1 - near * .085));
    } else {
      let below = 0; for (let k = 1; k <= FACE_H; k++) if (!isRock(i, j + k)) { below = k; break; }
      if (below) { // the face of the rock, seen from the front
        const vein = noise(a * 2.4, b * .7, 9), tone = 62 + vein * 52 - (below < 3 ? 26 : 0) + (below > FACE_H - 2 ? 34 : 0);
        c = [tone + grain, tone + grain - 6, tone + grain + 6];
      } else {
        const lump = noise(a, b, 9), tone = 24 + lump * 30;
        c = [tone + grain * .5, tone - 4 + grain * .5, tone + 6 + grain * .5];
        if (!isRock(i - 2, j) || !isRock(i + 2, j) || !isRock(i, j - 2)) c = [128, 116, 120];
        else if (!isRock(i - 3, j) || !isRock(i + 3, j) || !isRock(i, j - 3)) c = [16, 13, 20];
      }
    }
    if (L.tint) { const l = c[0] * .3 + c[1] * .55 + c[2] * .15, k = isRock(i, j) ? L.tint.wall : L.tint.floor; c = k.map((v) => Math.min(255, l * v)); }
    for (const [ox, oy] of [[0, 0], [1, 0], [0, 1], [1, 1]]) { const o = ((b + oy) * w + a + ox) * 4; d[o] = c[0]; d[o + 1] = c[1]; d[o + 2] = c[2]; d[o + 3] = 255; }
  }
  x.putImageData(img2, 0, 0); return out;
}
const rnd = (seed) => () => ((seed = (seed * 16807) % 2147483647) / 2147483647);
function make(paint, seed) {
  const c = document.createElement("canvas"); c.width = c.height = T;
  const x = c.getContext("2d"), r = rnd(seed + 11);
  paint((color, a, b, w, h) => { x.fillStyle = color; x.fillRect(a, b, w, h); }, r);
  return c;
}
const pick = (r, list) => list[Math.floor(r() * list.length)];
let FLOOR = [0, 1, 2, 3].map((v) => make((p, r) => {
  p("#6e5538", 0, 0, 32, 32);
  const slabs = v % 2 ? [[0, 0, 32, 15], [0, 16, 15, 15], [16, 16, 15, 15]] : [[0, 0, 15, 15], [16, 0, 15, 15], [0, 16, 31, 15]];
  for (const [x, y, w, h] of slabs) {
    p(pick(r, ["#b39366", "#a98a5f", "#bb9c6e"]), x, y, w, h);
    p("#d0b283", x, y, w, 1); p("#d0b283", x, y, 1, h); p("#8b6e49", x, y + h - 1, w, 1); p("#8b6e49", x + w - 1, y, 1, h);
    for (let i = 0; i < w / 3; i++) p(pick(r, ["#9b7e55", "#c4a678"]), x + 2 + Math.floor(r() * (w - 5)), y + 2 + Math.floor(r() * (h - 5)), 2, 1);
  }
}, v * 97));
let FACE = [0, 1, 2, 3].map((v) => make((p, r) => {
  p("#14121c", 0, 0, 32, 32);
  for (let row = 0; row < 4; row++) for (let x = row % 2 ? -8 : 0; x < 32; x += 16) {
    const y = 4 + row * 7;
    p(pick(r, ["#6b6880", "#615e77", "#726f88"]), x + 1, y, 14, 6);
    p("#918ea8", x + 1, y, 14, 1); p("#454259", x + 1, y + 5, 14, 1);
  }
  p("#b8b5cc", 0, 0, 32, 3); p("#14121c", 0, 3, 32, 1); p("#14121c", 0, 30, 32, 2);
  if (v === 3) { p("#4f7a43", 3, 25, 5, 5); p("#6b9a55", 4, 24, 2, 2); p("#4f7a43", 8, 28, 3, 2); }
}, v * 53));
let TOP = make((p, r) => { p("#332e44", 0, 0, 32, 32); for (let i = 0; i < 14; i++) p("#3f3953", Math.floor(r() * 30), Math.floor(r() * 30), 3, 2); }, 7);
function tint(src, [a, b, c]) {
  const out = document.createElement("canvas"); out.width = out.height = T;
  const x = out.getContext("2d"); x.drawImage(src, 0, 0);
  const d = x.getImageData(0, 0, T, T), p = d.data;
  for (let i = 0; i < p.length; i += 4) { const l = p[i] * .3 + p[i + 1] * .55 + p[i + 2] * .15; p[i] = l * a; p[i + 1] = l * b; p[i + 2] = l * c; }
  x.putImageData(d, 0, 0); return out;
}
function figure(c, src, sx, px, py, { walk = -1, face = 1, t = 0, s = 1, white = false, alpha = 1, size, sy = 0 } = {}) {
  const w = T * s, frameNo = walk < 0 ? -1 : walk < .5 ? 0 : 1;
  c.save();
  c.globalAlpha = alpha * .4; c.fillStyle = "#000"; c.beginPath(); c.ellipse(px + w / 2, py + w - 2 * s, 11 * s, 3.5 * s, 0, 0, 7); c.fill();
  c.globalAlpha = alpha;
  if (face < 0) { c.translate(px * 2 + w, 0); c.scale(-1, 1); }
  if (white) c.filter = "brightness(3)";
  const bob = calm ? 0 : frameNo < 0 ? (Math.floor(t / 450 + px / 7) % 2) : -1;
  const n = size ? size / T : 1;
  const part = (x, y, pw, ph, ox, oy) => c.drawImage(src, sx + x * n, sy + y * n, pw * n, ph * n, px + (x + ox) * s, py + (y + oy) * s, pw * s, ph * s);
  if (calm) part(0, 0, T, T, 0, 0);
  else if (frameNo < 0) { part(0, 0, T, 25, 0, bob); part(0, 25, T, 7, 0, 0); }
  else { part(0, 25, 16, 7, frameNo ? 1 : -1, frameNo ? -2 : 0); part(16, 25, 16, 7, frameNo ? 1 : -1, frameNo ? 0 : -2); part(0, 0, T, 26, 0, bob); }
  c.restore();
}
// filas de las hojas: 0 de frente, 1 a la derecha, 2 de espaldas, 3 a la izquierda
const heading = (dx, dy) => (Math.abs(dx) >= Math.abs(dy) ? (dx > 0 ? 1 : 3) : dy < 0 ? 2 : 0);
const stride = (walked) => ((Math.floor(walked * 2) % 4) + 4) % 4; // dos cuadros por casilla
function glide(o, t) {
  const k = calm ? 1 : Math.min(1, (t - o.t) / STEP);
  o.dx = o.fx + (o.x - o.fx) * k; o.dy = o.fy + (o.y - o.fy) * k;
  return k < 1 ? k : -1;
}
let spiralCache = null;
function spiral(n) {
  if (spiralCache) return spiralCache;
  const out = []; let x0 = 0, y0 = 0, x1 = n - 1, y1 = n - 1;
  while (x0 <= x1 && y0 <= y1) {
    for (let x = x0; x <= x1; x++) out.push([x, y0]);
    for (let y = y0 + 1; y <= y1; y++) out.push([x1, y]);
    if (y1 > y0) for (let x = x1 - 1; x >= x0; x--) out.push([x, y1]);
    if (x1 > x0) for (let y = y1 - 1; y > y0; y--) out.push([x0, y]);
    x0++; y0++; x1--; y1--;
  }
  return (spiralCache = out);
}
const SIGHT = 4.7 * T;
function sightShape(ox, oy) {
  const pts = [];
  for (let i = 0; i < 540; i++) {
    const a = (i / 540) * Math.PI * 2, dx = Math.cos(a) || 1e-9, dy = Math.sin(a) || 1e-9;
    let tx = Math.floor(ox / T), ty = Math.floor(oy / T), d = 0, inside = null;
    const sx = Math.sign(dx), sy = Math.sign(dy), stepX = T / Math.abs(dx), stepY = T / Math.abs(dy);
    let nx = ((sx > 0 ? (tx + 1) * T - ox : ox - tx * T)) / Math.abs(dx), ny = ((sy > 0 ? (ty + 1) * T - oy : oy - ty * T)) / Math.abs(dy);
    while (d < SIGHT) {
      if (nx < ny) { d = nx; nx += stepX; tx += sx; } else { d = ny; ny += stepY; ty += sy; }
      if (inside !== null) { d = Math.min(d, inside + T); break; } // light the face of the wall it hit
      if (opaque(tx, ty)) inside = d;
    }
    d = Math.min(d, SIGHT);
    pts.push([ox + dx * d, oy + dy * d]);
  }
  return pts;
}
const MS = .5; // the shadows are painted small and stretched, so their edges come out soft
const mem = document.createElement("canvas"), dk = document.createElement("canvas");
mem.width = 21 * T * MS; mem.height = 18 * T * MS; dk.width = dk.height = 352 * MS;
let memAt = "";
function trace(c, pts, ox, oy) {
  c.beginPath(); pts.forEach(([x, y], i) => c[i ? "lineTo" : "moveTo"]((x - ox) * MS, (y - oy) * MS)); c.closePath();
}
function glowHole(c, wx, wy, r) { // braziers light the boss hall on their own
  const x = (wx - cam.x) * MS, y = (wy - cam.y) * MS, light = c.createRadialGradient(x, y, 4, x, y, r * MS);
  light.addColorStop(0, "rgba(0,0,0,.95)"); light.addColorStop(1, "rgba(0,0,0,0)");
  c.fillStyle = light; c.fillRect(x - r * MS, y - r * MS, 2 * r * MS, 2 * r * MS);
}
function drawShadows(ox, oy, flick) {
  const pts = sightShape(ox, oy), key = Math.round(ox / 3) + "," + Math.round(oy / 3);
  if (key !== memAt) { memAt = key; const m = mem.getContext("2d"); m.fillStyle = "#fff"; trace(m, pts, 0, 0); m.fill(); }
  const c = dk.getContext("2d");
  c.globalCompositeOperation = "source-over"; c.globalAlpha = 1; c.filter = "none";
  c.fillStyle = "#050308"; c.fillRect(0, 0, dk.width, dk.height);
  c.globalCompositeOperation = "destination-out"; c.filter = "blur(1.5px)";
  c.globalAlpha = .34; c.drawImage(mem, -cam.x * MS, -cam.y * MS); // places you remember
  c.globalAlpha = 1;
  const x = (ox - cam.x) * MS, y = (oy - cam.y) * MS, light = c.createRadialGradient(x, y, 40 * MS, x, y, SIGHT * MS + flick);
  light.addColorStop(0, "rgba(0,0,0,1)"); light.addColorStop(.6, "rgba(0,0,0,.85)"); light.addColorStop(1, "rgba(0,0,0,.05)");
  c.fillStyle = light; trace(c, pts, cam.x, cam.y); c.fill();
  if (S.hall) {
    MAP.forEach((row, ty) => [...row].forEach((ch, tx) => { if (ch === "Y") glowHole(c, tx * T + 16, ty * T + 10, 70 + flick); }));
    glowHole(c, THRONE_B[0], THRONE_B[1], 110);
  }
  g.imageSmoothingEnabled = true; g.drawImage(dk, 0, 0, 352, 352); g.imageSmoothingEnabled = false;
}
function drawBlood(c, x, y, k) { // a pool that spreads, with splashes around it
  c.fillStyle = "#4a0505"; c.beginPath(); c.ellipse(x, y, 34 * k, 11 * k, 0, 0, 7); c.fill();
  c.fillStyle = "#7d0b0b"; c.beginPath(); c.ellipse(x - 5, y - 1, 24 * k, 7 * k, 0, 0, 7); c.fill();
  c.fillStyle = "#8c1111";
  for (const [a, b, r] of [[-40, -6, 3], [-33, 8, 2], [30, -9, 4], [42, 4, 2], [12, 13, 3], [-12, -13, 2], [50, -3, 2]]) { c.beginPath(); c.ellipse(x + a * k, y + b * k, r * k, r * .6 * k, 0, 0, 7); c.fill(); }
}
const facing = (dx, dy) => (dx > 0 ? 1 : dx < 0 ? 3 : dy < 0 ? 2 : 0);

// ---------------------------------------------------------------- la vista
/**
 * el = dónde pintar. o = { run, rpg, hero (capas del muñeco), rnd, maxHp, save,
 *   room(i) combate o sala i · respawn() índice de un enemigo nuevo · hurt(parte) · give(cosas) texto de lo recibido
 *   ask(el, done) una pregunta del banco · leave() · potion() · spriteOf(i) }
 */
export function createRoam(el, o) {
  const { run, rnd } = o, map = run.map, dun = DUNGEON_MAPS[run.dungeon], art = artOf(run.dungeon);
  const CAMP = depthOf(run.dungeon), HALL = CAMP + 1;
  const bossAt = run.steps.findIndex((s) => s.boss), boss = run.steps[bossAt], story = bossStory(run.dungeon, boss.sprite);
  const bossName = o.bossSprite, bigness = bossSize(bossName), bossImg = bigness ? bossStrip(bossName) : image(`img/bosses/${bossName}.png`);
  const text = (t) => (t?.a ? t[o.level] : t); // lo que hay que entender viene en tres versiones
  L = dun;
  const look_ = lookOf(run.dungeon);
  el.innerHTML = `
    <div class="roam-view"><canvas class="roam-canvas" width="704" height="704" aria-label="Dungeon"></canvas><canvas class="roam-mini" aria-label="Map of what you have explored"></canvas></div>
    <div class="roam-scroll"><div class="roam-msg" aria-live="polite"></div><button class="roam-act" hidden></button></div>
    <div class="roam-ask" hidden></div>
    <div class="roam-pad">${[["0,-1", "▲", "Up"], ["-1,0", "◀", "Left"], ["0,1", "▼", "Down"], ["1,0", "▶", "Right"]].map(([d, s, n]) => `<button data-d="${d}" aria-label="${n}">${s}</button>`).join("")}</div>`;
  const canvas = el.querySelector(".roam-canvas"), mini = el.querySelector(".roam-mini"), msg = el.querySelector(".roam-msg"), act = el.querySelector(".roam-act"), sheet = el.querySelector(".roam-ask"), view = el.querySelector(".roam-view");
  g = canvas.getContext("2d");
  const mg = mini.getContext("2d"), say = (t) => (msg.textContent = t);
  let path = [], held = null, nextStep = 0, last = 0, flash = 0, encounter = null, data, floor, hero, foes = [], fx = [], blocked, vis = new Set(), seen, alive = true, shown = null, stung = 0, lastTurn = performance.now(), dir = 0, onAct = null;

  // ---- el héroe: una hoja con una columna quieta y cuatro andando, y una fila por vista
  const skin = image(o.skin);

  function drawHero(x, y, walk) {
    const size = HERO.cell * HERO.scale, bottom = y + T - 3, col = walk < 0 || calm ? 0 : 1 + stride(hero.dx + hero.dy);
    g.fillStyle = "rgba(0,0,0,.4)"; g.beginPath(); g.ellipse(x + T / 2, bottom - 1, 10, 3.5, 0, 0, 7); g.fill();
    if (skin.complete && skin.naturalWidth) g.drawImage(skin, col * HERO.cell, dir * HERO.cell, HERO.cell, HERO.cell, x + T / 2 - size / 2, bottom - HERO.foot * HERO.scale, size, size);
  }

  function load(n) {
    if (n < CAMP && !map.floors[n]) fillFloor(run, n, rnd);
    if (map.floor !== n) map.secretSeen = false;
    map.floor = FLOOR_NO = n;
    data = dun.floors[n]; MAP = [...data.map]; blocked = blockedCells(data);
    floor = map.floors[n] ||= { foes: [], things: [] };
    if (floor.x === undefined) MAP.forEach((row, y) => { const x = row.indexOf("H"); if (x >= 0) Object.assign(floor, { x, y }); });
    if (n === HALL && map.slain) MAP = MAP.map((row, y) => (y === 7 ? row.slice(0, 7) + "C" + row.slice(8) : row));
    for (const k of map.barrels) if (data.barrels?.includes(k)) blocked.delete(k);
    hero = { x: floor.x, y: floor.y, dx: floor.x, dy: floor.y, fx: floor.x, fy: floor.y, t: 0 };
    foes = floor.foes.map((f) => Object.assign(f, { dx: f.x, dy: f.y, fx: f.x, fy: f.y, t: 0, face: -1 }));
    seen = new Set((floor.seen || "").split(";").filter(Boolean));
    mem.getContext("2d").clearRect(0, 0, mem.width, mem.height); memAt = "";
    for (const k of seen) { const [x, y] = k.split(",").map(Number), m = mem.getContext("2d"); m.fillStyle = "#fff"; m.fillRect(x * T * MS, y * T * MS, T * MS, T * MS); }
    S = { hall: n === HALL, floor: n, hero, seen, vis, chest: chestEmpty(), pulled: map.pulled, slain: map.slain, looted: map.looted };
    path = []; held = null; cam = null; shown = null;
    look(); hud();
  }
  const chestEmpty = () => (FLOOR_NO === 0 ? !!map.key : FLOOR_NO === HALL ? !!map.looted : FLOOR_NO === 1 ? !!map.chest : !!map.chests?.[FLOOR_NO]);
  const persist = () => { floor.x = hero.x; floor.y = hero.y; floor.seen = [...seen].join(";"); o.save(); };
  const solved = () => !data.puzzle || !!map.solved?.[map.floor];
  const hasRead = () => !!(map.floor === 0 ? map.read : map.floor === 1 ? map.read2 : map.notes?.[map.floor]);
  const goal = () => (data.goals ? data.goals[solved() && data.puzzle ? 2 : hasRead() ? 1 : 0]
    : map.floor === 0
    ? (map.key ? "Goal: you have the key. Open the door in the north wall." : map.read && gateShut() ? `Goal: the ${look_.gate} closes the ${dun.room} room. Find the levers.` : map.read ? `Goal: find the chest in the ${dun.room} room.` : "Goal: find a way down. Look around first.")
    : map.floor < CAMP ? (hasRead() ? `Goal: find the stone with ${an(dun.emblem)}.` : "Goal: find the way down.")
    : map.floor === CAMP ? "Get ready, then open the great door."
    : map.slain ? (map.looted ? "Goal: leave through the door." : "Goal: take your reward.") : `Goal: face ${story.short.replace(/^The /, "the ")}.`);
  function hud() { o.hud(data.name, goal()); }

  const gateShut = () => !(map.pulled.length === dun.floors[0].order.length);
  const solid = (x, y) => "#TDXBLPFEY".includes(at(x, y)) || (at(x, y) === "G" && gateShut()) || blocked.has(x + "," + y);
  const foeAt = (x, y) => foes.find((f) => f.x === x && f.y === y);
  const thingAt = (x, y) => floor.things.find((t) => t.x === x && t.y === y && !map.done.includes(t.i));
  const facingTo = (dx, dy) => { dir = dx > 0 ? 1 : dx < 0 ? 3 : dy < 0 ? 2 : 0; };

  /** Lo que ve el héroe: a menos de 4,5 casillas y sin muro por medio. */
  function look() {
    vis = new Set();
    const { x: hx, y: hy } = hero;
    for (let y = hy - 5; y <= hy + 5; y++) for (let x = hx - 5; x <= hx + 5; x++) {
      if (Math.hypot(x - hx, y - hy) > 4.5) continue;
      const n = Math.max(Math.abs(x - hx), Math.abs(y - hy)) * 2;
      let clear = true;
      for (let i = 1; i < n; i++) {
        const px = Math.round(hx + ((x - hx) * i) / n), py = Math.round(hy + ((y - hy) * i) / n);
        if ((px !== x || py !== y) && opaque(px, py)) { clear = false; break; }
      }
      if (clear) { vis.add(x + "," + y); seen.add(x + "," + y); }
    }
    S.vis = vis;
  }
  const walkable = (x, y) => !solid(x, y) && !"CN".includes(at(x, y));
  function findPath(tx, ty) {
    if (!seen.has(tx + "," + ty) || "#T".includes(at(tx, ty))) return [];
    const from = new Map([[hero.x + "," + hero.y, null]]), q = [[hero.x, hero.y]];
    while (q.length) {
      const [x, y] = q.shift();
      if (x === tx && y === ty) break;
      for (const [dx, dy] of DIRS) {
        const nx = x + dx, ny = y + dy, k = nx + "," + ny;
        if (from.has(k) || !seen.has(k) || (!(nx === tx && ny === ty) && !walkable(nx, ny))) continue;
        from.set(k, [x, y]); q.push([nx, ny]);
      }
    }
    const out = [];
    for (let p = [tx, ty]; from.get(p[0] + "," + p[1]); p = from.get(p[0] + "," + p[1])) out.unshift(p);
    return out;
  }
  const busy = () => !alive || !sheet.hidden || encounter;
  function move(a, x, y) { a.fx = a.dx; a.fy = a.dy; a.x = x; a.y = y; a.t = performance.now(); }
  function particle(x, y, vx, vy, color, ms, size = 2) { fx.push({ x, y, vx, vy, color, ms, size, t0: performance.now() }); }
  function burst(x, y, color, n = 22) { for (let i = 0; i < n; i++) { const a = Math.random() * 7, v = .02 + Math.random() * .07; particle(x, y, Math.cos(a) * v, Math.sin(a) * v, color, 450 + Math.random() * 300, 2 + (i % 2)); } }

  function step(dx, dy) {
    if (busy()) return;
    const x = hero.x + dx, y = hero.y + dy, c = at(x, y), foe = foeAt(x, y);
    facingTo(dx, dy);
    if (foe) return attack(foe);
    if (itemAt(x + "," + y)) { path = []; return use(itemAt(x + "," + y)); }
    if (data.barrels?.includes(x + "," + y) && !map.barrels.includes(x + "," + y)) { path = []; return smash(x + "," + y); }
    if (data.prisoner === x + "," + y || (c === "B" && data.prisoner === (x + dx) + "," + (y + dy))) { path = []; return talk(); }
    if (c === "F") { path = []; return fire(); }
    if (c === "E") { path = []; return exit(); }
    if (c === "L") { path = []; return pull(x, y); }
    if (c === "P") { path = []; return say(text(data.plaque)); }
    if (c === "G" && gateShut()) { path = []; return say(`The ${look_.gate} will not move. There must be a way to open it.`); }
    if (c === "N") { path = []; return note(); }
    if (c === "C") { path = []; return chest(); }
    if (c === "D") { path = []; return door(); }
    if (c === "X") { path = []; return secret(); }
    if (solid(x, y)) { path = []; return; }
    const before = foes.filter((f) => vis.has(f.x + "," + f.y)).length;
    move(hero, x, y);
    if (!calm) for (let i = 0; i < 4; i++) particle((x - dx) * T + 16 + (Math.random() - .5) * 12, (y - dy) * T + 29, (Math.random() - .5) * .03, -Math.random() * .02, "rgba(190,165,130,.7)", 320);
    look();
    const t = thingAt(x, y);
    if (t) { path = []; held = null; persist(); return o.room(t.i); }
    if (foes.filter((f) => vis.has(f.x + "," + f.y)).length > before) { path = []; say("Something has seen you!"); }
    if (map.floor === HALL && !map.slain && hero.y <= 9) return bossWakes();
    respawn();
    monsterTurn();
    if (canvas.isConnected) persist();
  }
  const beside = (f) => Math.abs(f.x - hero.x) + Math.abs(f.y - hero.y) === 1;
  /** Un turno de cada monstruo que te ve: ataca si ya está al lado y, si no, da un paso. */
  function monsterTurn() {
    lastTurn = performance.now();
    const hunting = foes.filter((f) => vis.has(f.x + "," + f.y));
    const striker = hunting.find(beside);
    if (striker) return attack(striker);
    const dist = new Map([[hero.x + "," + hero.y, 0]]), q = [[hero.x, hero.y]];
    while (q.length) {
      const [x, y] = q.shift();
      for (const [dx, dy] of DIRS) {
        const k = (x + dx) + "," + (y + dy);
        if (dist.has(k) || !walkable(x + dx, y + dy)) continue;
        dist.set(k, dist.get(x + "," + y) + 1); q.push([x + dx, y + dy]);
      }
    }
    const d = (x, y) => dist.get(x + "," + y) ?? 999;
    for (const f of hunting) {
      const next = DIRS.map(([dx, dy]) => [f.x + dx, f.y + dy]).filter(([x, y]) => !foeAt(x, y) && !thingAt(x, y) && d(x, y) < d(f.x, f.y) && d(x, y) > 0).sort((a, b) => d(...a) - d(...b))[0];
      if (!next) continue;
      const [x, y] = next;
      if (x !== f.x) f.face = x - f.x;
      move(f, x, y);
    }
  }
  /** Con la planta limpia, a los diez pasos aparece otro donde no se vea. */
  function respawn() {
    if (map.floor >= CAMP) return;
    if (foes.length) { map.since = 0; return; }
    if (++map.since < 10) return;
    const free = [], reached = new Set([hero.x + "," + hero.y]), q = [[hero.x, hero.y]];
    while (q.length) {
      const [x, y] = q.shift();
      for (const [dx, dy] of DIRS) {
        const nx = x + dx, ny = y + dy, k = nx + "," + ny;
        if (reached.has(k) || !walkable(nx, ny)) continue;
        reached.add(k); q.push([nx, ny]);
        if (!vis.has(k) && !thingAt(nx, ny) && Math.abs(nx - hero.x) + Math.abs(ny - hero.y) > 6) free.push([nx, ny]);
      }
    }
    if (!free.length) return;
    const [x, y] = free[Math.floor(rnd() * free.length)], i = o.respawn();
    if (i === null) return;
    foes.push({ i, x, y, dx: x, dy: y, fx: x, fy: y, t: 0, face: -1 });
    floor.foes = foes; map.since = 0; say("You hear something moving in the dark.");
  }
  function attack(f) {
    path = []; held = null;
    const name = run.steps[f.i].name;
    if (calm) return fight(f);
    facingTo(f.x - hero.x, f.y - hero.y);
    encounter = { f, name, t0: performance.now(), lunged: false, home: [f.x, f.y] };
    say(`${/^[AEIOU]/.test(name) ? "An" : "A"} ${name} attacks!`);
  }
  function fight(f) {
    floor.foes = foes.filter((x) => x !== f); // vivo o muerto, del plano sale: si pierdes, se acaba la expedición
    persist(); o.room(f.i);
  }
  function bossWakes() {
    path = []; held = null;
    if (calm) return o.room(bossAt);
    encounter = { boss: true, t0: performance.now() };
    say(story.wakes);
  }

  // ---- lo que se puede hacer
  const offer = (label, fn) => { onAct = fn; act.textContent = label; act.hidden = !label; };
  function target() {
    for (const [dx, dy] of DIRS) {
      const x = hero.x + dx, y = hero.y + dy, c = at(x, y), k = x + "," + y;
      const it = itemAt(k), piece = it && puzzleLabel(it);
      if (piece) return { ...piece, run: () => use(it) };
      if (data.barrels?.includes(k) && !map.barrels.includes(k)) return { label: look_.smash, text: look_.cracked, run: () => smash(k) };
      if (data.prisoner === k || (c === "B" && data.prisoner === (x + dx) + "," + (y + dy))) return { label: `${dun.npc.talk} ›`, text: map.told ? dun.npc.done : dun.npc.wait, run: talk };
      if (c === "N") return { label: "Read the note ›", text: "Someone has left a note here.", run: note };
      if (c === "P") return { label: "Read the stone ›", text: "Words are cut into a stone in the wall.", run: () => say(text(data.plaque)) };
      if (c === "L" && gateShut() && !map.pulled.includes(dun.floors[0].levers[k])) return { label: `Pull the ${dun.floors[0].levers[k]} lever ›`, text: "A lever with a sign on it.", run: () => pull(x, y) };
      if (c === "C" && !chestEmpty()) return { label: map.floor === HALL ? "Open the epic chest ›" : "Open the chest ›", text: map.floor === HALL ? "A golden chest, shining with a purple light." : "A chest.", run: chest };
      if (c === "D") return map.floor === CAMP ? { label: "Open the great door ›", text: "Something heavy moves behind the door.", run: door } : { label: "Open the door ›", text: "A heavy door set in the wall.", run: door };
      if (c === "X" && map.secretSeen) return { label: "Touch the stone ›", text: `A stone with ${an(dun.emblem)}.`, run: secret };
      if (c === "F" && !map.rested) return { label: look_.rest, text: look_.restText, run: fire };
      if (c === "E") return { label: "Leave the dungeon ›", text: map.slain ? "The door is open. You can see light outside." : "The door is sealed.", run: exit };
    }
    return null;
  }
  function showAction() {
    const t = sheet.hidden && !encounter ? target() : null, key = t ? t.label : "";
    if (key === shown) return;
    shown = key;
    if (t) { say(t.text); offer(t.label, t.run); } else offer("", null);
  }
  function note() { map.floor === 0 ? (map.read = true) : map.floor === 1 ? (map.read2 = true) : ((map.notes ||= {})[map.floor] = true); hud(); persist(); say(text(data.note).join(" ")); }
  function smash(k) {
    map.barrels.push(k); blocked.delete(k);
    const [x, y] = k.split(",").map(Number);
    burst(x * T + 16, y * T + 16, "#8a5a2a", 18);
    say(`${look_.broke} ` + o.give([data.barrels.indexOf(k) ? "scroll" : "potion"])); persist(); shown = null;
  }
  function pull(x, y) {
    const first = dun.floors[0], name = first.levers[x + "," + y];
    if (!gateShut()) return say("The gate is already open.");
    if (map.pulled.includes(name)) return say("That lever is already down.");
    map.pulled.push(name); shown = null;
    if (map.pulled.length < first.order.length) return say(`Clunk. The ${name} lever is down.`);
    if (map.pulled.every((v, i) => v === first.order[i])) { say(look_.gateOpen.replace("{room}", dun.room)); hud(); persist(); return; }
    map.pulled.length = 0; flash = performance.now();
    o.hurt(0.15); say(look_.punish); persist();
  }
  function chest() {
    if (map.floor === HALL) return map.looted ? say("The chest is empty.") : spoils();
    if (chestEmpty()) return say("The chest is empty.");
    const n = map.floor, i = map.place[n].find((j) => run.steps[j].type === "chest" && !map.done.includes(j));
    let found = "";
    if (n === 0) { map.key = true; found = "You found a key. "; } else if (n === 1) map.chest = true; else (map.chests ||= {})[n] = true;
    S.chest = true; hud();
    if (i !== undefined) { persist(); return o.room(i); }
    say(found + o.give(n === 0 ? ["potion", "aegis"] : ["scroll", "potion"])); persist(); shown = null;
  }
  function spoils() {
    map.looted = S.looted = true; hud(); shown = null; persist();
    burst(hero.x * T + 16, hero.y * T - 20, "#c58bff", 40); burst(hero.x * T + 16, hero.y * T - 20, "#ffd45a", 30);
    ask(`<h3 class="pix gold">The treasure of ${esc(story.short.replace(/^The /, "the "))}</h3>${o.spoils()}<button class="btn primary">Done</button>`);
    o.wire();
    sheet.lastElementChild.onclick = () => { shut(); say("Now leave through the door at the end of the hall."); };
  }
  function door() {
    if (map.floor === CAMP) {
      ask(`<h3 class="pix">The great door</h3><p>Behind it waits ${esc(story.short.replace(/^The /, "the "))}. Once you go in, the door closes behind you.</p><p>Behind the door you hear: “${esc(boss.door.replace(/[“”]/g, ""))}”</p><button class="btn primary">Open the door</button> <button class="btn">Not yet</button>`);
      const [go, no] = sheet.querySelectorAll("button");
      go.onclick = () => { shut(); load(HALL); say("The great door slams shut behind you. Someone is waiting at the far end."); persist(); };
      return (no.onclick = shut);
    }
    if (data.puzzle && !solved()) return say(data.puzzle.locked);
    if (!data.puzzle && !map.key) return say("A heavy door set in the wall. It is locked: you need a key.");
    load(map.floor + 1); say(data.arrive || "The stairs go down into the dark."); persist();
  }
  function secret() {
    map.secretSeen = true; shown = null;
    ask(`<h3 class="pix">A stone with ${esc(an(dun.emblem))}</h3><p>It moves a little. Words are carved under the mark. Choose the right ones.</p><div></div><button class="btn later">Not now</button>`);
    sheet.querySelector(".later").onclick = shut;
    o.ask(sheet.querySelector("div"), (ok) => {
      shut();
      if (!ok) return say("The stone does not move. Try again.");
      load(map.floor + 1); say(map.floor === CAMP ? "A hidden door! Behind it, a staircase leads down to a resting place and a huge door." : "A hidden door! Behind it, a staircase leads further down."); persist();
    });
  }
  // ---- puzles de la planta: devolver objetos a las estatuas, regar los hongos que toca o elegir la gema de un encargo
  const key = () => "p" + map.floor;
  const progress = () => ((map.puzzle ||= {})[key()] ||= []);
  const itemAt = (k) => data.puzzle?.items.find((it) => it.at === k);
  function win() { (map.solved ||= {})[map.floor] = true; shown = null; hud(); persist(); burst(hero.x * T + 16, hero.y * T + 16, "#8fd8ff", 40); }
  function puzzleLabel(it) {
    const p = data.puzzle, done = progress();
    if (p.type === "tend") return done.includes(it.name) ? null : { label: `Water the ${it.name} mushroom ›`, text: `A ${it.name} mushroom. It is dry and dark.` };
    if (p.type === "give") return done.includes(it.name) ? null : { label: "Read the diary ›", text: `${it.name} A page of a diary lies at its feet.` };
    return solved() ? null : { label: `${p.verb} ›`, text: p.look };
  }
  function use(it) {
    const p = data.puzzle, done = progress();
    if (solved()) return say(p.done);
    if (p.type === "tend") {
      if (done.includes(it.name)) return say(`The ${it.name} mushroom is already shining.`);
      if (!p.right.includes(it.name)) { done.length = 0; flash = performance.now(); o.hurt(0.08); say(p.punish); return persist(); }
      done.push(it.name); burst(...it.at.split(",").map((v) => v * T + 16), "#bff0ff", 24);
      if (done.length < p.right.length) { say(`The ${it.name} mushroom begins to shine.`); return persist(); }
      say(p.done); return win();
    }
    const round = p.type === "give" ? it : p.rounds[done.length];
    if (p.type === "give" && done.includes(it.name)) return say("This traveller already has it back.");
    const taken = p.type === "give" ? done.map((n) => p.items.find((x) => x.name === n).answer) : [];
    const choices = (p.type === "give" ? p.objects : round.choices).filter((c) => !taken.includes(c));
    ask(`<h3 class="pix">${esc(p.type === "give" ? it.name : p.title)}</h3><p>“${esc(text(round.text))}”</p><p>${esc(p.question)}</p>${choices.map((c) => `<button class="btn" data-c="${esc(c)}">${esc(c)}</button>`).join(" ")} <button class="btn later">Not now</button>`);
    sheet.querySelector(".later").onclick = shut;
    sheet.querySelectorAll("[data-c]").forEach((b) => (b.onclick = () => {
      shut();
      if (b.dataset.c !== round.answer) return say(p.punish);
      done.push(p.type === "give" ? it.name : b.dataset.c);
      if (done.length < (p.type === "give" ? p.items.length : p.rounds.length)) { say(p.right1); return persist(); }
      say(p.done); win();
    }));
  }
  /** Lo que pinta cada pieza del puzle. */
  function drawItem(it, px, py, now) {
    const lit = solved() || progress().includes(it.name), img = art[it.art];
    if (!img) return;
    g.save();
    if (data.puzzle.type === "tend" && !lit) g.filter = "brightness(.45) saturate(.5)";
    const s = T * (it.small ? 1.05 : 1.45);
    g.drawImage(img, px + (T - s) / 2, py + T - s + 2, s, s);
    g.restore();
    if (lit) { g.fillStyle = `rgba(190,240,255,${.5 + (calm ? 0 : Math.sin(now / 300) * .3)})`; g.fillRect(px + 4, py + 6, 2, 2); g.fillRect(px + 26, py + 12, 2, 2); }
  }
  // bejines que revientan: hinchados avisan, abiertos queman
  function drawPuff(px, py, state) {
    const r = state === 1 ? 11 : 7;
    g.fillStyle = "#2a1838"; g.beginPath(); g.ellipse(px + 16, py + 22, r + 1, r * .8 + 1, 0, 0, 7); g.fill();
    g.fillStyle = state === 1 ? "#d7a8ff" : "#8c5fb8"; g.beginPath(); g.ellipse(px + 16, py + 22, r, r * .8, 0, 0, 7); g.fill();
    g.fillStyle = "#e9d6ff"; g.fillRect(px + 13, py + 18, 3, 2); g.fillRect(px + 19, py + 23, 2, 2);
    if (state === 2) { g.fillStyle = "rgba(190,240,140,.55)"; for (const [a, b, q] of [[16, 12, 9], [7, 20, 7], [25, 19, 7], [16, 24, 10]]) { g.beginPath(); g.arc(px + a, py + b, q, 0, 7); g.fill(); } }
  }
  // la mirada: cada pocos segundos una luz recorre la sala; junto a una estatua no te ve
  const GAZE = 5200, gazeState = (now) => { const p = now % GAZE; return p < 3000 ? 0 : p < 4100 ? 1 : 2; };
  const covered = (x, y) => DIRS.some(([dx, dy]) => data.gaze.cover.includes((x + dx) + "," + (y + dy)));
  const watched = (x, y) => !!data.gaze && y >= data.gaze.from && y <= data.gaze.to && !solid(x, y) && !covered(x, y);
  function talk() {
    const npc = dun.npc;
    if (map.told) return say(npc.bye);
    ask(`<h3 class="pix">${esc(npc.name)}</h3><p>“Answer me first, so I know you are not one of them.”</p><div></div><button class="btn later">Not now</button>`);
    sheet.querySelector(".later").onclick = shut;
    let n = 0;
    const question = () => o.ask(sheet.querySelector("div"), (ok) => {
      if (ok) n++;
      if (n < 2) return question();
      map.told = map.read = true; const got = o.give(["scroll"]); hud(); persist(); shown = null;
      ask(`<h3 class="pix">${esc(npc.name)}</h3><p>${esc(npc.tell)}</p><p>${esc(got)}</p><button class="btn primary">Say thank you</button>`);
      sheet.querySelector("button").onclick = shut;
    });
    question();
  }
  function fire() {
    if (map.rested) return say("You have already rested here.");
    map.rested = true; shown = null; persist(); o.room(bossAt - 1);
  }
  function exit() {
    if (!map.slain) return say("The door is sealed.");
    if (!map.looted) return say("Wait. Take your reward first: the chest is still closed.");
    alive = false;
    ask(`<h3 class="pix gold">The way out</h3><p>${esc(story.exit)}</p><button class="btn primary">Leave the dungeon</button>`);
    sheet.querySelector("button").onclick = o.leave;
  }
  function ask(html) { path = []; held = null; sheet.innerHTML = html; sheet.hidden = false; offer("", null); sheet.scrollIntoView({ block: "nearest", behavior: "smooth" }); }
  function shut() { sheet.hidden = true; sheet.innerHTML = ""; shown = null; lastTurn = performance.now(); }

  // ---- pintar
  function drawCell(x, y, px, py) {
    const c = at(x, y), v = (x * 7 + y * 3) % 4, k = x + "," + y, first = dun.floors[0];
    if (data.cave) {
      if (!rock.has(data)) rock.set(data, paintCave(data.map));
      g.drawImage(rock.get(data), x * T, y * T, T, T, px, py, T, T);
    } else if (isWall(x, y)) {
      if (!isWall(x, y + 1) && y + 1 < MAP.length) g.drawImage(tiles[1][(x * 5 + y) % 4], px, py);
      else {
        g.drawImage(tiles[2], px, py);
        g.fillStyle = "#8d8aa6";
        if (!isWall(x - 1, y) && x > 0) g.fillRect(px, py, 3, T);
        if (!isWall(x + 1, y) && x < MAP[0].length - 1) g.fillRect(px + T - 3, py, 3, T);
        if (!isWall(x, y - 1) && y > 0) g.fillRect(px, py, T, 3);
        return;
      }
    } else {
      g.drawImage(tiles[0][v], px, py);
      g.fillStyle = "rgba(20,12,8,.45)"; if (isWall(x, y - 1)) g.fillRect(px, py, T, 7);
      g.fillStyle = "rgba(20,12,8,.3)"; if (isWall(x - 1, y)) g.fillRect(px, py, 5, T);
    }
    if (isWall(x, y)) {
      if (c === "D") drawDoor(px, py);
      if (c === "X") drawMoon(px, py);
      if (c === "L") drawLever(px, py, first.levers[k], map.pulled.includes(first.levers[k]) || !gateShut());
      if (c === "P") drawPlaque(px, py);
      if (c === "#" && !data.cave && !isWall(x, y + 1) && hash(x, y) % 3 === 0) WALLS[look_.walls](px, py, hash(y, x));
      return;
    }
    const h = hash(x, y);
    if (c === "." && data.wet && h % 14 === 0) drawPuddle(px, py, performance.now());
    if (data.remains?.includes(k)) g.drawImage(bonesImg, px, py, T, T);
    if (data.barrels?.includes(k) && !map.barrels.includes(k)) { g.drawImage(art.barrel || barrelImg, px, py, T, T); if (!art.barrel) drawCracks(px, py); }
    if (data.prisoner === k) g.drawImage(art.p, px, py, T, T);
    if (data.puffs?.includes(k)) drawPuff(px, py, spikeState((x + y) * 370, performance.now()));
    if (!data.cave && run.dungeon !== "deep" && h % 4 === 0 && isWall(x, y - 1) && (isWall(x - 1, y) || isWall(x + 1, y))) drawWeb(px, py, isWall(x - 1, y) ? -1 : 1);
    if (data.spikes?.includes(k)) { if (art.trap) drawTrap(px, py, spikeState(0, performance.now())); else drawSpikes(px, py, spikeState(0, performance.now())); }
    if (c === "B" || (c === "G" && gateShut())) { if (art.bars) { const tall = (art.bars.height / art.bars.width) * T || T; g.drawImage(art.bars, px, py + T - tall, T, tall); } else drawBars(g, px, py); }
    if (c === "F") restSpot(px, py, performance.now());
    if (c === "N") drawNote(px, py);
    if (map.floor === HALL && (x === 6 || x === 7) && y >= 4 && y <= 15) {
      g.fillStyle = dun.carpet[0]; g.fillRect(px, py, T, T); g.fillStyle = "#c99a45"; g.fillRect(px + (x === 6 ? 2 : 27), py, 3, T);
      g.fillStyle = dun.carpet[1]; g.fillRect(px + (x === 6 ? 12 : 8), py + 6, 12, 4); g.fillRect(px + (x === 6 ? 12 : 8), py + 22, 12, 4);
    }
    if (c === "Y") { g.fillStyle = "#15100c"; g.fillRect(px + 7, py + 20, 18, 10); g.fillStyle = "#6b6878"; g.fillRect(px + 8, py + 19, 16, 3); g.fillRect(px + 10, py + 28, 3, 4); g.fillRect(px + 19, py + 28, 3, 4); g.save(); g.translate(0, -5); if (run.dungeon === "deep") g.drawImage(art.light, px, py, T, T); else drawFire(px, py, performance.now()); g.restore(); }
    if (c === "C") {
      if (map.floor === HALL) g.drawImage(EPIC, px - 4, py - 8, 40, 40); else { S.chest = chestEmpty(); drawChest(px, py); }
    }
  }
  /** Lo que cuelga o crece en los muros. */
  const block = (c, x, y, w, h) => { g.fillStyle = c; g.fillRect(x, y, w, h); };
  const WALLS = {
    chains: drawChains,
    weed(px, py, seed) { // algas que se mecen
      for (const [a, len] of [[5, 14 + (seed % 10)], [13, 9 + ((seed >> 3) % 9)], [23, 12 + ((seed >> 5) % 12)]])
        for (let b = 0; b < len; b += 2) block(b % 6 < 3 ? "#2f8f5b" : "#56b877", px + a + (calm ? 0 : Math.round(Math.sin(performance.now() / 700 + b / 5 + a) * 2)), py + T - b - 2, 3, 2);
    },
    glyphs(px, py, seed) { // jeroglíficos tallados
      block("rgba(60,35,10,.35)", px + 6, py + 4, 20, 22);
      for (let i = 0; i < 6; i++) { const a = px + 8 + (i % 3) * 6, b = py + 7 + Math.floor(i / 3) * 9, k = (seed >> i) % 3; block("#e0b85a", a, b, k === 0 ? 4 : 2, k === 1 ? 6 : 3); block("#e0b85a", a + (k === 2 ? 2 : 0), b + 4, 2, 2); }
    },
    banner(px, py, seed) { // estandarte de la abadía
      const color = seed % 2 ? "#6d2f86" : "#7a2430";
      block("#c99a45", px + 7, py + 2, 18, 3); block(color, px + 9, py + 5, 14, 19); block(color, px + 9, py + 24, 5, 4); block(color, px + 18, py + 24, 5, 4);
      block("#e9d9a8", px + 14, py + 10, 4, 8); block("#e9d9a8", px + 12, py + 12, 8, 3);
    },
  };
  function restSpot(px, py, now) {
    if (run.dungeon === "deep") g.drawImage(art.light, px, py, T, T); else drawFire(px, py, now);
  }
  function drawNote(px, py) {
    if (run.dungeon === "deep") { // una botella con un papel dentro
      block("#1b3a30", px + 9, py + 14, 16, 12); block("#4fae86", px + 10, py + 15, 14, 10); block("#1b3a30", px + 4, py + 17, 6, 6); block("#8a5a2a", px + 5, py + 18, 4, 4);
      block("#f3e6c4", px + 13, py + 17, 8, 6); block("#bff0dc", px + 11, py + 16, 10, 1);
      return;
    }
    block("#3a2a18", px + 7, py + 8, 19, 21); block("#f3e6c4", px + 8, py + 9, 17, 19); block("#cdb98a", px + 8, py + 9, 17, 3);
    for (const [y, w] of [[15, 13], [18, 11], [21, 13], [24, 8]]) block("#5b4a34", px + 10, py + y, w, 1);
  }
  /** La trampa de cada mazmorra: un agujero (0), lo que asoma (1) y lo que sale entero (2). */
  function drawTrap(px, py, state) {
    g.fillStyle = "rgba(10,6,4,.6)"; g.beginPath(); g.ellipse(px + 16, py + 24, 12, 6, 0, 0, 7); g.fill();
    if (!state) return;
    const part = state === 1 ? 0.4 : 1, w = art.trap.width, h = art.trap.height;
    g.drawImage(art.trap, 0, 0, w, h * part, px, py + T * (1 - part) - 3, T, T * part);
  }
  function drawBig(kind, x, y) {
    const w = "tng".includes(kind) ? 2 : 1, tall = kind === "t" ? 1 : 2;
    g.drawImage(art[kind], x * T - cam.x, (y - tall + 1) * T - cam.y - 2, w * T, tall * T);
  }
  // Monstruos con su talla y su paso: celda de su hoja a tamaño real, con los pies abajo de la casilla. px,py = esquina de la casilla.
  function foeFig(f, px, py, { s = 1, white = false, alpha = 1, t = 0 } = {}) {
    const id = run.steps[f.i].sprite, m = MONSTERS[id];
    if (!m) { const c = ATLAS[id]; return figure(g, atlas, c[0] * T, px, py, { s, white, alpha, t, sy: c[1] * T, face: -(f.face || 1) }); }
    const img = monsterImage(id), cx = px + (T * s) / 2, bottom = py + T * s - 3 * s;
    if (f.x !== f.fx || f.y !== f.fy) f.dir = heading(f.x - f.fx, f.y - f.fy);
    if (hero && beside(f)) f.dir = heading(hero.x - f.x, hero.y - f.y);
    const moving = Math.abs(f.x - f.dx) + Math.abs(f.y - f.dy) > .01;
    const col = m.walks && moving && !calm ? 1 + stride(f.dx + f.dy) : 0;
    const float = m.floats && !calm ? Math.round(Math.sin(t / 260 + f.i) * 2) + 4 : 0;
    g.save();
    g.globalAlpha = alpha * .4; g.fillStyle = "#000"; g.beginPath(); g.ellipse(cx, bottom - 1, m.tall * .26 * s, 3.5 * s, 0, 0, 7); g.fill();
    g.globalAlpha = alpha;
    if (white) g.filter = "brightness(3)";
    if (img.complete && img.naturalWidth) g.drawImage(img, col * m.cell, (f.dir || 0) * m.cell, m.cell, m.cell, cx - (m.cell * s) / 2, bottom - (m.foot + float) * s, m.cell * s, m.cell * s);
    g.restore();
  }

  function drawEncounter(now) {
    const e = encounter, a = now - e.t0, f = e.f;
    if (e.boss) return drawWake(a);
    if (a < 420) {
      const x = Math.round(f.dx * T - cam.x) + 16, y = Math.round(f.dy * T - cam.y) - 12 - Math.round(Math.sin(Math.min(1, a / 200) * Math.PI) * 8);
      g.fillStyle = "#1b0f08"; g.fillRect(x - 6, y - 10, 12, 20); g.fillStyle = "#ffd45a"; g.fillRect(x - 3, y - 7, 6, 9); g.fillRect(x - 3, y + 4, 6, 4);
    }
    if (a > 320 && !e.lunged) {
      e.lunged = true;
      f.face = hero.x > f.x ? 1 : -1;
      move(f, f.x + (hero.x - f.x) * .6, f.y + (hero.y - f.y) * .6);
      burst(hero.x * T + 16, hero.y * T + 16, "#ff5040", 30);
    }
    if ((a > 480 && a < 560) || (a > 640 && a < 720)) { g.fillStyle = "rgba(255,240,220,.85)"; g.fillRect(0, 0, 352, 352); }
    if (a > 760) {
      const n = 8, cell = 352 / n, order = spiral(n), count = Math.ceil(order.length * Math.min(1, (a - 760) / 380));
      for (let i = 0; i < count; i++) { const [x, y] = order[i]; g.fillStyle = i > count - 6 && count < order.length ? "#8c1c13" : "#0b0608"; g.fillRect(x * cell, y * cell, cell + 1, cell + 1); }
    }
    if (a > 900) {
      g.textAlign = "center"; g.fillStyle = "#f3e6c4"; g.font = "44px 'Jersey 15', serif"; g.fillText("FIGHT!", 176, 172); g.font = "22px 'Jersey 15', serif"; g.fillText(e.name, 176, 204, 332);
    }
    if (a >= INTRO) { encounter = null; [f.x, f.y] = e.home; f.dx = f.fx = f.x; f.dy = f.fy = f.y; fight(f); }
  }
  function drawWake(a) {
    g.fillStyle = "#050308"; g.fillRect(0, 0, 352, 30); g.fillRect(0, 322, 352, 30);
    g.textAlign = "center"; g.fillStyle = "#f3e6c4";
    if (a > 900 && a < 2500) { g.fillStyle = "rgba(8,4,8,.82)"; g.fillRect(0, 280, 352, 30); g.fillStyle = "#f3e6c4"; g.font = "italic 19px 'Jersey 15', serif"; g.fillText(boss.door, 176, 300, 332); }
    if (a > 2300) {
      g.fillStyle = "rgba(8,4,8,.82)"; g.fillRect(0, 232, 352, 66); g.fillStyle = "#c99a45"; g.fillRect(0, 232, 352, 2); g.fillRect(0, 296, 352, 2);
      g.fillStyle = "#f3e6c4"; g.font = "36px 'Jersey 15', serif"; g.fillText(story.name, 176, 268, 332);
      g.font = "18px 'Jersey 15', serif"; g.fillText(story.title, 176, 289, 332);
    }
    if ((a > 3500 && a < 3580) || (a > 3660 && a < 3740)) { g.fillStyle = "rgba(255,240,220,.85)"; g.fillRect(0, 0, 352, 352); }
    if (a > 3760) { g.fillStyle = `rgba(11,6,8,${Math.min(1, (a - 3760) / 350)})`; g.fillRect(0, 0, 352, 352); }
    if (a >= WAKE) { encounter = null; o.room(bossAt); }
  }
  function drawCorpse(x, y) { // el boss caído, con su charco
    drawBlood(g, x + 4, y + 8, 1);
    if (!bossImg.naturalWidth) return;
    g.save(); g.filter = "brightness(.6) saturate(.7)";
    if (bigness) drawBoss(g, bossName, x, y + 14, bigness, 0, { still: true, height: bigness * .46 });
    else g.drawImage(bossImg, x - 48, y - 30, 96, 44);
    g.restore();
  }

  function frame(t) {
    if (!canvas.isConnected) return; // se salió de la mazmorra
    requestAnimationFrame(frame);
    const now = performance.now();
    if (t >= nextStep && !busy()) {
      if (held) { nextStep = t + STEP; step(...held); }
      else if (path.length) {
        const [x, y] = path.shift();
        nextStep = t + STEP;
        if (data.spikes?.includes(x + "," + y)) { path = []; say(look_.trapAhead); }
        else if (data.puffs?.includes(x + "," + y)) { path = []; say("Puffballs ahead. Cross them yourself, with the arrows, right after they burst."); }
        else if (watched(x, y) && !watched(hero.x, hero.y)) { path = []; say("Something is watching the next part of the hall. Cross it yourself, with the arrows."); }
        else if (Math.abs(x - hero.x) + Math.abs(y - hero.y) === 1) step(x - hero.x, y - hero.y); else path = [];
      }
    }
    if (!canvas.isConnected) return;
    g.setTransform(2, 0, 0, 2, 0, 0); g.imageSmoothingEnabled = false;
    if (!sheet.hidden) lastTurn = now;
    else if (!encounter && alive && now - lastTurn >= IDLE && foes.some((f) => vis.has(f.x + "," + f.y))) monsterTurn();
    if (!canvas.isConnected) return;
    if (data.spikes?.includes(hero.x + "," + hero.y) && !encounter && sheet.hidden && spikeState(0, now) === 2 && now - stung > 1200) {
      stung = flash = now; o.hurt(0.1); say(look_.trapStep);
    }
    if (data.puffs?.includes(hero.x + "," + hero.y) && !encounter && sheet.hidden && spikeState((hero.x + hero.y) * 370, now) === 2 && now - stung > 1200) {
      stung = flash = now; o.hurt(0.08); say("The puffball bursts in your face!");
    }
    if (data.gaze && !encounter && sheet.hidden && gazeState(now) === 2 && now - stung > 2000 && watched(hero.x, hero.y)) {
      stung = flash = now; o.hurt(0.1); path = []; held = null; say(data.gaze.caught);
      const [bx, by] = data.gaze.back; move(hero, bx, by); hero.dx = hero.fx = bx; hero.dy = hero.fy = by; look(); persist();
    }
    const walking = glide(hero, now), half = (VIEW - 1) / 2;
    const ea = encounter ? now - encounter.t0 : 0, shake = ea > 450 && ea < 760 ? (Math.floor(now / 35) % 2 ? 4 : -4) : 0;
    cam = { x: Math.round((hero.dx - half) * T) + shake, y: Math.round((hero.dy - half) * T) };
    if (encounter?.boss) {
      const k = Math.min(1, ea / 900), e = k * k * (3 - 2 * k);
      cam.x = Math.round(cam.x + (THRONE_B[0] - 176 - cam.x) * e); cam.y = Math.round(cam.y + (THRONE_B[1] - 176 - cam.y) * e);
    }
    g.fillStyle = "#000"; g.fillRect(0, 0, 352, 352);
    const x0 = Math.floor(cam.x / T), y0 = Math.floor(cam.y / T), lights = [];
    for (let y = y0; y <= y0 + VIEW; y++) for (let x = x0; x <= x0 + VIEW; x++) {
      if (y < 0 || x < 0 || y >= MAP.length || x >= MAP[0].length) continue;
      const px = x * T - cam.x, py = y * T - cam.y, c = at(x, y);
      drawCell(x, y, px, py);
      if (c === "T") { if (art.light) g.drawImage(art.light, px, py - 2, T, T); else drawTorch(px, py, now); if (vis.has(x + "," + y)) lights.push([px + 16, py + 14]); }
      if (c === "F" && vis.has(x + "," + y)) lights.push([px + 16, py + 16]);
      if (c === "Y") lights.push([px + 16, py + 14]);
    }
    const hx = Math.round(hero.dx * T - cam.x), hy = Math.round(hero.dy * T - cam.y);
    const things = [[hero.dy + .01, () => drawHero(hx, hy, walking)]];
    for (const [kind, x, y] of data.big) things.push([y, () => drawBig(kind, x, y)]);
    for (const it of data.puzzle?.items || []) { const [x, y] = it.at.split(",").map(Number); things.push([y, () => drawItem(it, x * T - cam.x, y * T - cam.y, now)]); }
    for (const it of floor.things) if (!map.done.includes(it.i) && vis.has(it.x + "," + it.y)) things.push([it.y - .5, () => {
      const px = it.x * T - cam.x, py = it.y * T - cam.y;
      if (it.type === "camp") restSpot(px, py, now); else if (it.type === "trap" && art.trap) drawTrap(px, py, 2); else tile(g, it.type === "shrine" ? "shrine" : "trap", px, py);
    }]);
    for (const f of foes) {
      glide(f, now);
      if (vis.has(f.x + "," + f.y)) things.push([f.dy, () => foeFig(f, Math.round(f.dx * T - cam.x), Math.round(f.dy * T - cam.y), { t: now })]);
    }
    if (map.floor === HALL) {
      const bx = THRONE_B[0] - cam.x, by = THRONE_B[1] - cam.y, woke = encounter ? Math.min(1, ea / 900) : 0;
      if (map.slain) things.push([-1, () => drawCorpse(bx, by + 30)]);
      else if (bossImg.naturalWidth) things.push([4, () => {
        const jitter = woke && woke < 1 ? (Math.floor(now / 50) % 2 ? 2 : -2) : 0;
        if (!bigness) return g.drawImage(bossImg, bx - 48 + jitter, by - 56, 96, 96);
        g.fillStyle = "rgba(0,0,0,.45)"; g.beginPath(); g.ellipse(bx, by + 40, bigness * .34, 9, 0, 0, 7); g.fill();
        drawBoss(g, bossName, bx + jitter, by + 42, bigness, now, { still: calm });
      }]);
    }
    things.sort((a, b) => a[0] - b[0]).forEach(([, draw]) => draw());
    if (data.gaze && gazeState(now)) {
      g.fillStyle = gazeState(now) === 2 ? "rgba(235,120,255,.5)" : `rgba(160,90,220,${calm ? .2 : .14 + .1 * Math.sin(now / 80)})`;
      MAP.forEach((row, y) => [...row].forEach((_, x) => { if (watched(x, y)) g.fillRect(x * T - cam.x, y * T - cam.y, T, T); }));
    }
    if (!encounter && sheet.hidden) for (const f of foes) {
      if (!vis.has(f.x + "," + f.y) || !beside(f)) continue;
      const left = Math.max(0, 1 - (now - lastTurn) / IDLE), x = f.x * T - cam.x + 4, y = f.y * T - cam.y - 8;
      g.fillStyle = "#1b0f08"; g.fillRect(x - 1, y - 1, 26, 6); g.fillStyle = "#ff5040"; g.fillRect(x, y, Math.round(24 * left), 4);
    }
    showAction();
    if (data.prisoner && !map.told && vis.has(data.prisoner)) {
      const [x, y] = data.prisoner.split(",").map(Number), bx = x * T - cam.x + 16, by = y * T - cam.y - 14 + (calm ? 0 : Math.round(Math.sin(now / 300) * 2));
      g.fillStyle = "#1b0f08"; g.fillRect(bx - 13, by - 9, 26, 17); g.fillStyle = "#f3e6c4"; g.fillRect(bx - 11, by - 7, 22, 13); g.fillRect(bx - 3, by + 6, 6, 4);
      g.fillStyle = "#1b0f08"; for (const d of [-7, -1, 5]) g.fillRect(bx + d, by - 1, 3, 3);
    }
    if (run.dungeon === "deep") { // bajo el agua: burbujas que suben y todo un poco azul
      if (!calm && Math.random() < .12) particle(cam.x + Math.random() * 352, cam.y + 60 + Math.random() * 300, 0, -.035, "rgba(190,235,255,.75)", 1600, 2 + (Math.random() < .3 ? 1 : 0));
      g.fillStyle = "rgba(20,100,170,.16)"; g.fillRect(0, 0, 352, 352);
    } else if (!calm && data.wet && Math.random() < .03) particle(cam.x + Math.random() * 352, cam.y + Math.random() * 300, 0, .09, "rgba(170,215,255,.8)", 380);
    fx = fx.filter((q) => now - q.t0 < q.ms);
    for (const q of fx) { const a = now - q.t0; g.globalAlpha = 1 - a / q.ms; g.fillStyle = q.color; g.fillRect(Math.round(q.x + q.vx * a - cam.x), Math.round(q.y + q.vy * a - cam.y), q.size, q.size); }
    g.globalAlpha = 1;
    const flick = calm ? 0 : Math.sin(now / 90) * 4 + Math.sin(now / 37) * 2;
    drawShadows(hero.dx * T + 16, hero.dy * T + 16, flick * MS);
    if (map.floor === HALL && map.slain && seen.has("6,1")) {
      const x = 7 * T - cam.x, y = 2 * T - cam.y, sun = g.createRadialGradient(x, y - 20, 4, x, y - 20, 60);
      g.fillStyle = "#fff0b8"; g.fillRect(x - 17, y - 44, 34, 44); g.fillRect(x - 12, y - 49, 24, 5);
      sun.addColorStop(0, "rgba(255,240,180,.6)"); sun.addColorStop(1, "rgba(255,240,180,0)"); g.fillStyle = sun; g.fillRect(x - 60, y - 70, 120, 110);
    }
    if (map.floor === CAMP && seen.has("6,1")) { g.globalAlpha = vis.has("6,1") || vis.has("7,1") ? 1 : .35; drawBig("g", 6, 1); g.globalAlpha = 1; }
    if (now - flash < 260) { g.fillStyle = `rgba(200,30,20,${.45 * (1 - (now - flash) / 260)})`; g.fillRect(0, 0, 352, 352); }
    g.globalCompositeOperation = "lighter";
    for (const [x, y] of lights) {
      const glow = g.createRadialGradient(x, y, 2, x, y, 62 + flick);
      glow.addColorStop(0, `rgba(${look_.glow},.35)`); glow.addColorStop(1, `rgba(${look_.glow},0)`);
      g.fillStyle = glow; g.fillRect(x - 70, y - 70, 140, 140);
    }
    g.globalCompositeOperation = "source-over";
    if (encounter) drawEncounter(now);
    if (canvas.isConnected) drawMini(now);
  }
  function drawMini(t) {
    const CELL = 8;
    if (mini.width !== MAP[0].length * CELL) { mini.width = MAP[0].length * CELL; mini.height = MAP.length * CELL; }
    mg.clearRect(0, 0, mini.width, mini.height);
    const dot = (x, y, color, pad = 1) => { mg.fillStyle = color; mg.fillRect(x * CELL + pad, y * CELL + pad, CELL - 2 * pad, CELL - 2 * pad); };
    for (const k of seen) {
      const [x, y] = k.split(",").map(Number), c = at(x, y);
      dot(x, y, c === "E" ? "#ffd45a" : isWall(x, y) ? "#6b6880" : c === "B" || (c === "G" && gateShut()) ? "#3a3742" : "#c8a874", 0);
      if (c === "C") dot(x, y, chestEmpty() ? "#6d3a18" : "#ff8a00");
      if (c === "D" || (c === "X" && map.secretSeen)) dot(x, y, "#d22", 0);
      if (itemAt(k)) dot(x, y, "#4fd8ff");
      if (c === "N") dot(x, y, "#fff");
    }
    for (const f of foes) if (vis.has(f.x + "," + f.y)) dot(f.x, f.y, "#a01010");
    for (const it of floor.things) if (!map.done.includes(it.i) && seen.has(it.x + "," + it.y)) dot(it.x, it.y, "#ff8a00");
    dot(hero.x, hero.y, calm || Math.floor(t / 400) % 2 ? "#1e5bff" : "#9cc0ff", 0);
  }

  // ---- mandos
  mini.onclick = () => view.classList.toggle("big");
  canvas.onpointerdown = (e) => {
    if (view.classList.contains("big")) return view.classList.remove("big");
    if (busy()) return;
    const b = canvas.getBoundingClientRect(), px = ((e.clientX - b.left) / b.width) * 352, py = ((e.clientY - b.top) / b.height) * 352;
    const tx = Math.floor((px + cam.x) / T), ty = Math.floor((py + cam.y) / T);
    if (data.prisoner === tx + "," + ty && target()?.run === talk) return talk();
    path = findPath(tx, ty);
  };
  el.querySelectorAll(".roam-pad button").forEach((b) => {
    const d = b.dataset.d.split(",").map(Number);
    b.onpointerdown = (e) => { e.preventDefault(); path = []; held = d; step(...d); nextStep = performance.now() + STEP; };
    b.onpointerup = b.onpointerleave = b.onpointercancel = () => (held = null);
    b.onclick = (e) => { if (!e.detail) step(...d); };
  });
  act.onclick = () => { if (sheet.hidden) { path = []; onAct?.(); } };
  const KEYS = { ArrowUp: [0, -1], ArrowDown: [0, 1], ArrowLeft: [-1, 0], ArrowRight: [1, 0], w: [0, -1], s: [0, 1], a: [-1, 0], d: [1, 0] };
  const onKey = (e) => {
    if (!canvas.isConnected) return removeEventListener("keydown", onKey);
    if (e.target.matches?.("input, textarea") || e.ctrlKey || e.metaKey) return;
    if ((e.key === " " || e.key.toLowerCase() === "e") && sheet.hidden) { e.preventDefault(); path = []; target()?.run(); return; }
    const d = KEYS[e.key.length === 1 ? e.key.toLowerCase() : e.key];
    if (!d || !sheet.hidden) return;
    e.preventDefault();
    if (performance.now() >= nextStep) { path = []; step(...d); nextStep = performance.now() + STEP; }
  };
  addEventListener("keydown", onKey);

  const tiles = dun.tint ? [FLOOR.map((c) => tint(c, dun.tint.floor)), FACE.map((c) => tint(c, dun.tint.wall)), tint(TOP, dun.tint.wall)] : [FLOOR, FACE, TOP];
  load(map.floor);
  say(map.started ? goal() : text(story.intro));
  if (!map.started) { map.started = true; persist(); }
  requestAnimationFrame(frame);
  // para las pruebas automáticas
  return el.roam = { step, state: () => ({ hero, foes, map, MAP, floor, data, things: floor.things, asking: !sheet.hidden }), goto: (x, y) => { move(hero, x, y); hero.dx = hero.fx = x; hero.dy = hero.fy = y; look(); }, act: () => target()?.run() };
}
