// Comprueba que una mazmorra está completa y que sus planos cumplen las reglas de docs/biblia/mazmorras.md.
// Uso: node tools/check_dungeon.mjs [id]   (sin id, todas). No sustituye a jugarla.
import fs from "fs";
const root = new URL("..", import.meta.url);
const load = (f) => import(new URL(f, root));
const { DUNGEONS } = await load("js/rpg.js");
const { DUNGEON_MAPS } = await load("js/dungeon-maps.js");
const { LOOKS } = await load("js/dungeon-look.js");
const { COMMON_DROPS, UNIQUES } = await load("js/catalog.js");
const { ATLAS, BIG } = await load("js/atlas.js");
const read = (f) => fs.readFileSync(new URL(f, root), "utf8");
const roam = read("js/roam.js"), sw = read("sw.js"), scene = read("js/scene.js");
const { EXERCISES } = await load("js/content.js");
const exists = (f) => fs.existsSync(new URL(f, root));

const ids = process.argv[2] ? [process.argv[2]] : Object.keys(DUNGEONS);
let failed = 0;

for (const id of ids) {
  const errors = [], bad = (t) => errors.push(t);
  const d = DUNGEONS[id], m = DUNGEON_MAPS[id], look = LOOKS[id];
  if (!d || !m || !look) {
    if (!d) bad("falta en DUNGEONS (js/rpg.js)");
    if (!m) bad("falta en DUNGEON_MAPS (js/dungeon-maps.js)");
    if (!look) bad("falta en LOOKS (js/dungeon-look.js)");
  } else {
    // ---- ficha de la mazmorra
    for (const [name, sprite] of d.foes) if (!ATLAS[sprite]) bad(`el enemigo ${name} usa el sprite "${sprite}", que no está en el atlas`);
    if (!ATLAS[d.gate]) bad(`falta el sprite de la puerta "${d.gate}" en el atlas`);
    if (!new RegExp(`\\b${d.theme}:`).test(scene)) bad(`el tema "${d.theme}" no está en LIGHT (js/scene.js)`);
    for (const t of d.topics || []) if (!EXERCISES.some((e) => e.topic === t)) bad(`no hay ningún ejercicio del tema "${t}"`);
    if (!COMMON_DROPS[id]) bad("no tiene botín común en COMMON_DROPS (js/catalog.js)");
    for (const b of d.bosses) {
      const s = b.sprite, story = m.bosses?.[s];
      if (!UNIQUES[s]) bad(`${s}: sin piezas propias en UNIQUES (js/catalog.js)`);
      else for (const [item] of UNIQUES[s]) if (!BIG[item]) bad(`${s}: la pieza "${item}" no tiene icono grande en el atlas`);
      for (const f of [`img/bosses/${s}.png`, `img/bosses/${s}_2.png`]) if (!exists(f)) bad(`falta ${f}`);
      if (!sw.includes(`"${s.replace(/^boss_/, "")}"`)) bad(`${s}: no está en la lista de jefes de sw.js`);
      if (!story) { bad(`${s}: sin historia en bosses (js/dungeon-maps.js)`); continue; }
      for (const k of ["name", "title", "short", "wakes", "dead", "exit"]) if (!story[k]) bad(`${s}: falta "${k}"`);
      for (const k of ["a", "b", "c"]) if (!story.intro?.[k]) bad(`${s}: falta intro.${k}`);
    }

    if (!new RegExp(`\\b${id}: list\\(`).test(read("js/music.js"))) bad("sin música en TRACKS (js/music.js)");

    // ---- dibujos
    const parts = ["a", "b", "n", "g", "p", "c", "bg", ...["light", "trap", "bars", "barrel"].filter((p) => look[p])];
    if (m.floors.some((f) => f.big.some(([k]) => k === "t"))) {
      parts.push("t");
      if (id !== "crypt") bad('el objeto grande "t" solo se carga en la cripta (artOf en js/roam.js): usa a, b, n o g');
    }
    parts.push(...(look.extra || []));
    for (const p of parts) {
      const f = `img/dungeon/${id}-${p}.png`;
      if (!exists(f)) bad(`falta ${f}`);
      else if (!sw.includes(`./${f}`)) bad(`${f} no está en SHELL (sw.js)`);
    }

    // ---- textos y piezas fijas
    for (const k of ["name", "talk", "wait", "done", "bye", "tell"]) if (!m.npc?.[k]) bad(`falta npc.${k}`);
    for (const k of ["room", "emblem", "tint", "carpet"]) if (!m[k]) bad(`falta "${k}"`);
    if (m.emblem !== "pale moon" && !roam.includes(`"${m.emblem}": [`)) bad(`el emblema "${m.emblem}" no tiene dibujo (MARKS en drawMoon, js/roam.js)`);
    if (!["chains", "weed", "glyphs", "banner"].includes(look.walls) && !new RegExp(`\\b${look.walls}\\(px`).test(roam)) bad(`el adorno de pared "${look.walls}" no existe en WALLS`);

    // ---- planos
    if (m.floors.length < 4) bad("tiene que haber al menos 4 plantas: las de exploración, antecámara y sala del jefe");
    const depth = m.floors.length - 2;
    m.floors.forEach((floor, n) => {
      const at = `planta ${n}`, g = floor.map, W = g[0].length, H = g.length;
      if (g.some((r) => r.length !== W)) bad(`${at}: filas de distinto ancho`);
      if (W > 21 || H > 18) bad(`${at}: mide ${W}x${H} y el máximo es 21x18`);
      const where = (chars) => g.flatMap((r, y) => [...r].flatMap((c, x) => (chars.includes(c) ? [[x, y, c]] : [])));
      const need = n === depth ? ["H", "F", "D"] : n === depth + 1 ? ["H", "E", "Y"]
        : floor.puzzle ? ["H", "N", "D"] : n === 0 ? ["H", "D", "C", "N", "L", "G", "P"] : ["H", "N", "X"];
      for (const c of need) if (!where(c).length) bad(`${at}: falta la casilla "${c}"`);
      if (where("H").length !== 1) bad(`${at}: tiene que haber una sola entrada H`);
      if (n >= depth && where("rswo").length) bad(`${at}: aquí no puede haber enemigos (r, s, w, o)`);
      if (n < depth && !where("rswo").length) bad(`${at}: sin puntos para enemigos (r, s, w, o)`);
      if (n === 0 && where("D").some(([, y]) => y !== 0)) bad(`${at}: la puerta D va en el muro norte (el texto de la meta lo dice)`);
      const signs = where("L").map(([x, y]) => floor.levers?.[x + "," + y]);
      if (n === 0 && !floor.puzzle) {
        if (signs.some((s) => !s)) bad(`${at}: hay palancas sin nombre en levers`);
        if (!floor.order?.length || !floor.order.every((s) => signs.includes(s))) bad(`${at}: cada palanca de order tiene que estar en levers`);
        for (const k of ["a", "b", "c"]) { if (!floor.plaque?.[k]) bad(`${at}: falta plaque.${k}`); }
      }
      for (const it of floor.puzzle?.items || []) {
        const [x, y] = it.at.split(",").map(Number);
        if (g[y]?.[x] !== ".") bad(`${at}: la pieza del puzle en ${it.at} no está sobre suelo`);
        if (!floor.puzzle.done || !floor.puzzle.locked) bad(`${at}: al puzle le faltan los textos done y locked`);
      }
      if (n < depth) for (const k of ["a", "b", "c"]) if (!floor.note?.[k]?.length) bad(`${at}: falta note.${k}`);

      // ¿se llega a todo? Los objetos grandes, barriles rotos aparte, no pueden cortar ningún paso.
      const solid = new Set(), bigCells = new Set();
      for (const [k, x, y] of floor.big) for (let i = 0; i < ("tng".includes(k) ? 2 : 1); i++) bigCells.add(x + i + "," + y);
      if (floor.prisoner) solid.add(floor.prisoner);
      for (const it of floor.puzzle?.items || []) solid.add(it.at);
      const [hx, hy] = where("H")[0] || [0, 0];
      const flood = (openGate, props) => {
        const seen = new Set([hx + "," + hy]), q = [[hx, hy]];
        while (q.length) {
          const [x, y] = q.shift();
          for (const [dx, dy] of [[0, 1], [1, 0], [0, -1], [-1, 0]]) {
            const nx = x + dx, ny = y + dy, k = nx + "," + ny, c = g[ny]?.[nx];
            if (!c || seen.has(k) || !(".rswoHFN".includes(c) || (c === "G" && openGate)) || solid.has(k) || (props && bigCells.has(k))) continue;
            seen.add(k); q.push([nx, ny]);
          }
        }
        return seen;
      };
      const all = flood(true, false), free = flood(true, true), closed = flood(false, true);
      for (const k of all) if (!free.has(k) && !bigCells.has(k)) bad(`${at}: un objeto grande tapa el paso a la casilla ${k}`);
      // una pieza se usa desde una casilla vecina
      const near = (set, x, y) => [[0, 1], [1, 0], [0, -1], [-1, 0]].some(([dx, dy]) => set.has(x + dx + "," + (y + dy)));
      for (const it of floor.puzzle?.items || []) { const [x, y] = it.at.split(",").map(Number); if (!near(free, x, y)) bad(`${at}: no se llega a la pieza del puzle en ${it.at}`); }
      for (const [x, y, c] of where("DCNXLPEF")) {
        if (!(c === "N" || c === "F" ? free.has(x + "," + y) : near(free, x, y))) bad(`${at}: no se llega a "${c}" en ${x},${y}`);
        if (n === 0 && "NLP".includes(c) && !(c === "N" ? closed.has(x + "," + y) : near(closed, x, y))) bad(`${at}: "${c}" en ${x},${y} queda detrás de la reja`);
        if (n === 0 && c === "C" && near(closed, x, y)) bad(`${at}: el cofre de la llave tiene que estar detrás de la reja`);
      }
      if (floor.prisoner) {
        const [x, y] = floor.prisoner.split(",").map(Number);
        const throughBars = [[0, 2], [2, 0], [0, -2], [-2, 0]].some(([dx, dy]) => free.has(x + dx + "," + (y + dy)) && g[y + dy / 2][x + dx / 2] === "B");
        if (!near(free, x, y) && !throughBars) bad(`${at}: no se puede hablar con el prisionero`);
      }
    });
  }
  if (errors.length) failed++;
  console.log(errors.length ? `✗ ${id}\n  - ${errors.join("\n  - ")}` : `✓ ${id}`);
}
process.exit(failed ? 1 : 0);
