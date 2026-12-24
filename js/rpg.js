// Reglas del modo aventura (sin DOM): niveles, objetos, mazmorras y combate.
// Todo el progreso vive en stats.rpg, así que se sincroniza como el resto de estadísticas.

// ---------------------------------------------------------------- niveles
const XP_OK = 10, XP_FAIL = 2, XP_C1 = 5, XP_TYPED = 5;
export const xpFor = (ex, ok) =>
  !ok ? XP_FAIL : XP_OK + (ex?.level === "C1" ? XP_C1 : 0) + (ex && ex.type !== "mc" ? XP_TYPED : 0);
const xpAt = (level) => 50 * level * (level - 1); // 0, 100, 300, 600, 1000…
export const levelOf = (xp) => Math.floor((1 + Math.sqrt(1 + xp / 12.5)) / 2);
export function levelInfo(xp) {
  const level = levelOf(xp), from = xpAt(level), to = xpAt(level + 1);
  return { level, into: xp - from, need: to - from };
}

// Rango de cazador según el nivel, de E a S.
const RANKS = [[30, "S"], [20, "A"], [13, "B"], [8, "C"], [4, "D"], [1, "E"]];
export const rankOf = (level) => RANKS.find(([min]) => level >= min)[1];
export const QUEST_XP = 50; // premio por cumplir el objetivo diario

// ---------------------------------------------------------------- objetos y equipo
export const ITEMS = {
  potion: { name: "Poción de vida", desc: "Recupera el 40 % de la vida." },
  scroll: { name: "Pergamino de pista", desc: "Quita dos opciones o te da el principio de la respuesta." },
  aegis: { name: "Escudo rúnico", desc: "Bloquea por completo el próximo golpe." },
  amulet: { name: "Amuleto de racha", desc: "Se gasta solo: salva tu racha si un día no practicas." },
};
export const RARITY = { common: "Común", rare: "Rara", epic: "Épica" };
export const GEAR = {
  rusty: { name: "Espada oxidada", slot: "weapon", rarity: "common", atk: 0 },
  hammer: { name: "Martillo del Past Simple", slot: "weapon", rarity: "common", atk: 2 },
  axe: { name: "Hacha del Perfect", slot: "weapon", rarity: "rare", atk: 4 },
  katana: { name: "Katana de la Inversión", slot: "weapon", rarity: "rare", atk: 5 },
  golden: { name: "Espada del Subjuntivo", slot: "weapon", rarity: "epic", atk: 8 },
  tunic: { name: "Túnica de viaje", slot: "armor", rarity: "common", hp: 0 },
  leather: { name: "Coraza de cuero", slot: "armor", rarity: "common", hp: 6 },
  mail: { name: "Cota de los Modales", slot: "armor", rarity: "rare", hp: 12 },
  dragon: { name: "Armadura del Third Conditional", slot: "armor", rarity: "epic", hp: 20 },
};
export const HEROES = { // capas propias de cada raza (ver heroLayers en scene.js)
  human_m: { name: "Humano", hair: ["hair_brown"] }, human_f: { name: "Humana", hair: ["hair_long"] },
  elf_m: { name: "Elfo", hair: ["hair_elf_m"] }, elf_f: { name: "Elfa", hair: ["hair_elf_f"] },
  dwarf_m: { name: "Enano", hair: ["beard", "hair_dwarf"] }, dwarf_f: { name: "Enana", hair: ["hair_dwarf_f"] },
  minotaur_m: { name: "Minotauro", hair: [] }, draconian_red_m: { name: "Draconiano", hair: [] },
};

// ---------------------------------------------------------------- mazmorras
export const DUNGEONS = {
  crypt: {
    name: "Criptas del Condicional",
    intro: "Bajo la vieja biblioteca, algo repite sin parar: «If I had known…». Nadie ha vuelto para terminar la frase.",
    topics: ["Conditionals", "Mixed conditionals", "Wishes"],
    steps: [
      { type: "foe", name: "Goblin del If", sprite: "goblin", hp: 18, atk: 9 },
      { type: "foe", name: "Esqueleto arrepentido", sprite: "skelet", hp: 22, atk: 11 },
      { type: "chest" },
      { type: "foe", name: "Orco impaciente", sprite: "orc_warrior", hp: 26, atk: 12 },
      { type: "foe", name: "Nigromante del Wish", sprite: "necromancer", hp: 32, atk: 13 },
      { type: "camp" },
      { type: "foe", boss: true, name: "Lord Hadnot", sprite: "boss_asmodeus", hp: 80, atk: 14,
        // Al bajar de media vida cambia de fase: otros temas y golpes más fuertes.
        rage: { topics: ["Inversion", "Mixed conditionals"], atk: 1.3, text: "«Had you studied harder…» ¡Lord Hadnot se enfurece y domina la inversión!" } },
    ],
  },
};

// ---------------------------------------------------------------- estado
export function ensureRpg(stats) {
  if (stats.rpg) return stats.rpg;
  // Lo que ya se había practicado antes de existir la aventura también cuenta.
  const xp = Object.values(stats.answered).reduce((s, a) => s + a.ok * XP_OK + (a.total - a.ok) * XP_FAIL, 0);
  return (stats.rpg = {
    xp, hero: null, items: { potion: 2, scroll: 2, aegis: 0, amulet: 0 },
    gear: ["rusty", "tunic"], weapon: "rusty", armor: "tunic", cleared: {}, frozen: [], run: null,
  });
}
export function heroStats(rpg) {
  const level = levelOf(rpg.xp);
  return { level, maxHp: 40 + (level - 1) * 3 + (GEAR[rpg.armor].hp || 0), atk: 10 + (level - 1) * 0.8 + (GEAR[rpg.weapon].atk || 0) };
}
// Los enemigos crecen al ritmo del héroe: la ventaja la da el equipo y acertar.
const scale = (rpg) => 1 + 0.08 * (levelOf(rpg.xp) - 1);

/** Si ayer no se practicó pero la racha seguía viva, gasta un amuleto. Devuelve true si lo usó. */
export function protectStreak(stats, dayKey) {
  const r = stats.rpg, active = new Set([...stats.days, ...r.frozen]);
  if (!r.items.amulet || active.has(dayKey(0)) || active.has(dayKey(1)) || !active.has(dayKey(2))) return false;
  r.items.amulet--; r.frozen.push(dayKey(1));
  return true;
}

// ---------------------------------------------------------------- expedición
const pick = (a, rnd) => a[Math.floor(rnd() * a.length)];
export const stepOf = (run) => DUNGEONS[run.dungeon].steps[run.step];
export const enraged = (run) => !!stepOf(run).rage && run.foe.hp <= run.foe.max / 2;

export function startRun(rpg, dungeon, env) {
  rpg.run = { dungeon, step: -1, hp: heroStats(rpg).maxHp, combo: 0, shield: false, used: [], failed: [], ok: 0, total: 0, loot: [] };
  advance(rpg, env);
  return rpg.run;
}

/** Pasa a la siguiente sala. env = { exercises, mistakes, rnd } */
export function advance(rpg, env) {
  const run = rpg.run;
  run.step++; run.last = null; run.foe = null; run.q = null;
  const st = stepOf(run);
  if (st.type === "foe") {
    const hp = Math.round(st.hp * scale(rpg));
    run.foe = { hp, max: hp };
    nextQuestion(rpg, env);
  } else if (st.type === "chest") {
    run.phase = "chest";
    run.choices = [newGear(rpg, env.rnd, ["common", "rare"]) || "potion", "aegis", "scroll"];
  } else run.phase = "camp";
}

export function nextQuestion(rpg, { exercises, mistakes, rnd }) {
  const run = rpg.run, topics = enraged(run) ? stepOf(run).rage.topics : DUNGEONS[run.dungeon].topics;
  const pool = exercises.filter((e) => topics.includes(e.topic));
  const last = run.q;
  // Sin repetir en la misma expedición; si se agotan, primero vuelven los fallados.
  let list = pool.filter((e) => !run.used.includes(e.id));
  if (!list.length) list = pool.filter((e) => run.failed.includes(e.id) && e.id !== last);
  if (!list.length) list = pool.filter((e) => e.id !== last);
  // Los fallos antiguos vuelven de la tumba: tienen prioridad la mitad de las veces.
  const undead = list.filter((e) => mistakes.includes(e.id));
  const ex = undead.length && rnd() < 0.5 ? pick(undead, rnd) : pick(list, rnd);
  run.q = ex.id; run.undead = mistakes.includes(ex.id); run.hint = null; run.last = null; run.phase = "ask";
  run.options = ex.type === "mc" ? ex.options.map((o) => [rnd(), o]).sort((a, b) => a[0] - b[0]).map((x) => x[1]) : null;
  if (!run.used.includes(ex.id)) run.used.push(ex.id);
}

/** Resuelve el turno tras responder. Actualiza vida, combo y fase; la XP extra (last.xp) la suma recordAnswer. */
export function resolveAnswer(rpg, ex, ok, input, rnd) {
  const run = rpg.run, st = stepOf(run), hero = heroStats(rpg), wasRage = enraged(run);
  const last = (run.last = { ok, input, dmg: 0 });
  run.total++;
  if (ok) {
    run.ok++; run.combo++;
    run.failed = run.failed.filter((id) => id !== ex.id);
    last.crit = run.combo % 3 === 0;
    last.dmg = Math.round(hero.atk * (ex.type === "mc" ? 1 : 1.5) * (last.crit ? 2 : 1) * (0.9 + rnd() * 0.2));
    run.foe.hp = Math.max(0, run.foe.hp - last.dmg);
    last.rage = !wasRage && run.foe.hp > 0 && enraged(run);
  } else {
    run.combo = 0;
    if (!run.failed.includes(ex.id)) run.failed.push(ex.id);
    if (run.shield) { run.shield = false; last.blocked = true; }
    else {
      last.dmg = Math.round(st.atk * scale(rpg) * (wasRage ? st.rage.atk : 1) * (0.9 + rnd() * 0.2));
      run.hp = Math.max(0, run.hp - last.dmg);
    }
  }
  run.phase = run.hp <= 0 ? "lost" : run.foe.hp > 0 ? "answered" : "slain";
  if (run.phase === "slain") {
    last.loot = st.boss ? bossLoot(rpg, rnd) : rnd() < 0.5 ? [pick(["potion", "potion", "scroll", "aegis"], rnd)] : [];
    last.loot.forEach((l) => gain(rpg, l));
    last.xp = st.boss ? 100 : 10;
    if (st.boss) rpg.cleared[run.dungeon] = (rpg.cleared[run.dungeon] || 0) + 1;
  }
  return last;
}

function newGear(rpg, rnd, rarities) {
  const free = Object.keys(GEAR).filter((g) => !rpg.gear.includes(g) && rarities.includes(GEAR[g].rarity));
  return free.length ? pick(free, rnd) : null;
}
function bossLoot(rpg, rnd) {
  const gear = newGear(rpg, rnd, rnd() < 0.5 ? ["epic"] : ["rare", "epic"]) || newGear(rpg, rnd, ["common", "rare", "epic"]);
  return [gear || "potion", "amulet"];
}
export function gain(rpg, id) {
  if (GEAR[id]) {
    rpg.gear.push(id);
    const { slot } = GEAR[id], power = (g) => (GEAR[g].atk || 0) + (GEAR[g].hp || 0);
    if (power(id) > power(rpg[slot])) equip(rpg, id);
  } else rpg.items[id]++;
  rpg.run?.loot.push(id);
}
export function equip(rpg, id) {
  const before = heroStats(rpg).maxHp;
  rpg[GEAR[id].slot] = id;
  const max = heroStats(rpg).maxHp;
  // Una armadura mejor también suma a la vida actual; una peor la recorta.
  if (rpg.run && rpg.run.phase !== "lost") rpg.run.hp = Math.min(max, rpg.run.hp + Math.max(0, max - before));
}

export function canUse(rpg, id, ex) {
  const run = rpg.run;
  if (!rpg.items[id] || run?.phase !== "ask") return false;
  if (id === "potion") return run.hp < heroStats(rpg).maxHp;
  if (id === "aegis") return !run.shield;
  if (id === "scroll") return !run.hint && (!run.options || run.options.length > 2) && !!ex;
  return false;
}
export function useItem(rpg, id, ex, rnd) {
  if (!canUse(rpg, id, ex)) return false;
  const run = rpg.run;
  rpg.items[id]--;
  if (id === "potion") { const max = heroStats(rpg).maxHp; run.hp = Math.min(max, run.hp + Math.round(max * 0.4)); }
  if (id === "aegis") run.shield = true;
  if (id === "scroll") {
    if (run.options) {
      const keep = pick(run.options.filter((o) => !ex.answer.includes(o)), rnd);
      run.options = run.options.filter((o) => ex.answer.includes(o) || o === keep);
    } else {
      const words = ex.answer[0].split(" ");
      run.hint = words.length > 1 ? words.slice(0, Math.ceil(words.length / 3)).join(" ") + " …" : words[0].slice(0, 2) + "…";
    }
  }
  return true;
}
export function rest(rpg) {
  const max = heroStats(rpg).maxHp;
  rpg.run.hp = Math.min(max, rpg.run.hp + Math.round(max * 0.5));
}
