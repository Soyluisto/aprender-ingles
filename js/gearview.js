// Ficha del personaje: huecos, stats, mochila de equipo y lo que suelta cada mazmorra. La usa el campamento (adventure.js).
import * as R from "./rpg.js";
import * as I from "./items.js";
import { heroLayers, itemIcon, sprite } from "./scene.js";

const num = (n) => (Math.round(n) === n ? n : n.toFixed(1));
const statList = (stats, sign = "+") => Object.entries(stats).map(([k, v]) => `<span title="${I.STATS[k].name}">${I.STATS[k].icon} ${sign}${v} ${I.STATS[k].name}</span>`).join("");
export const rarityTag = (it) => `<span class="rarity ${it.rarity}">${I.RARITY[it.rarity].name}</span>`;
/** Contenido de una casilla de botín: icono, nombre, rareza y stats. */
export function itemBody(it) {
  const b = I.BASES[it.base], perk = I.perkText(b.perk);
  return `${itemIcon(it.base, 48)}<b class="${it.rarity}">${I.itemName(it)}</b>${rarityTag(it)}<small>${I.KINDS[b.kind].name}, level ${it.level}</small>
    <small class="gives">${statList(I.itemStats(it))}</small>${perk ? `<small class="perk">✨ ${perk}</small>` : ""}`;
}
/** Diferencia con lo que llevas puesto, en verde y rojo. */
export function diffHtml(rpg, it, slot) {
  const d = Object.entries(R.compare(rpg, it, slot)), away = R.displaced(rpg, it, slot);
  return `<p class="diff"><small>${away.length ? `Instead of ${away.map(I.itemName).join(" and ")}:` : "In an empty slot:"}</small> ${d.length ? d.map(([k, v]) => `<b class="${v > 0 ? "up" : "down"}">${v > 0 ? "+" : "−"}${Math.abs(v)} ${I.STATS[k].name}</b>`).join(" ") : "no change"}</p>`;
}
export const bestSlot = (rpg, it) => R.bestSlot(rpg, it, I.itemScore);

const view = { filter: "all", open: null, msg: "" }; // lo que se está mirando; no se guarda
const GROUPS = { all: "All", weapons: "Weapons", armour: "Armour", jewels: "Jewels" };
const groupOf = (it) => { const k = I.BASES[it.base].kind; return ["onehand", "dagger", "shield", "great", "staff", "pair"].includes(k) ? "weapons" : ["ring", "trinket"].includes(k) ? "jewels" : "armour"; };
const LEFT = ["head", "shoulders", "chest", "bracers", "belt", "main"], RIGHT = ["trinket", "ring1", "ring2", "legs", "boots", "off"];
const EFFECT = {
  hp: () => "", str: () => "every right answer", int: () => "your spell", agi: (h) => `${h.dodge}% dodge`, def: (h) => `${h.block}% less damage`,
  focus: (h) => `critical hits ×${h.crit.toFixed(2)}`, luck: (h) => `rare gear ×${h.fortune.toFixed(2)}`,
};

/** Dos paneles: el personaje con sus huecos y stats, y la mochila de equipo. */
export function gearHtml(rpg) {
  const h = R.heroStats(rpg), points = I.freePoints(rpg, h.level), style = I.STYLES[I.styleOf(rpg)], spell = I.spellOf(rpg);
  const slot = (s) => {
    const it = I.wornItem(rpg, s), both = s === "off" && !it && I.KINDS[I.BASES[I.wornItem(rpg, "main")?.base]?.kind]?.both;
    return `<button class="gslot ${it ? it.rarity : "empty"}" ${it ? `data-open="${it.id}"` : `data-empty="${s}"`} aria-label="${I.SLOTS[s]}: ${it ? I.itemName(it) : "empty"}" title="${it ? I.itemName(it) : I.SLOTS[s]}">
      ${it ? itemIcon(it.base, 40) : `<span>${both ? "Both hands" : I.SLOTS[s]}</span>`}</button>`;
  };
  const bag = rpg.bag.filter((i) => !R.isWorn(rpg, i)).filter((i) => view.filter === "all" || groupOf(i) === view.filter)
    .sort((a, b) => (b.fresh ? 1 : 0) - (a.fresh ? 1 : 0) || I.rarityRank(b.rarity) - I.rarityRank(a.rarity) || I.byScore(a, b));
  const junk = rpg.bag.filter((i) => !R.isWorn(rpg, i) && i.rarity === "common");
  return `<div class="rpg panel" id="gear"><h3 class="pix">Equipment</h3>
      <div class="paper"><div class="gcol">${LEFT.map(slot).join("")}</div>
        <div class="figure">${sprite(heroLayers(rpg), 160)}<b class="pix">${style.name}</b><small>${style.desc}</small></div>
        <div class="gcol">${RIGHT.map(slot).join("")}</div></div>
      ${points > 0 ? `<p class="points"><b>${points}</b> level ${points === 1 ? "point" : "points"} to spend. Press + on the stat you want.</p>` : ""}
      <table class="sheet">${Object.entries(I.STATS).map(([k, s]) => `<tr title="${s.desc}"><td>${s.icon} ${s.name}</td><td><b>${num(h[k])}</b></td><td><small>${EFFECT[k](h)}</small></td>
        <td>${points > 0 ? `<button class="btn small" data-point="${k}" aria-label="Add to ${s.name}">+${I.pointValue(k)}</button>` : ""}</td></tr>`).join("")}</table>
      <p><small>🔮 <b style="color:${spell.color}">${spell.name}</b>: right answers fill your mana, and a full bar casts it. ${style.extra}</small></p>
      <div id="detail">${detail(rpg)}</div>
      <h3 class="pix">Bag ${rpg.bag.length - Object.keys(rpg.worn).length}</h3>
      <div class="gfilter">${Object.entries(GROUPS).map(([k, n]) => `<button class="btn small ${view.filter === k ? "primary" : ""}" data-filter="${k}" aria-pressed="${view.filter === k}">${n}</button>`).join("")}</div>
      <div class="gbag">${bag.map((i) => `<button class="gslot ${i.rarity} ${view.open === i.id ? "on" : ""}" data-open="${i.id}" aria-label="${I.itemName(i)}, ${I.RARITY[i.rarity].name}" title="${I.itemName(i)}">${itemIcon(i.base, 40)}${i.fresh ? "<em>new</em>" : ""}</button>`).join("") || `<p class="muted">Nothing here. Enemies, chests and bosses drop gear.</p>`}</div>
      <p><small>You have <b>${rpg.shards}</b> rune ${rpg.shards === 1 ? "shard" : "shards"}. Break gear you don't need to get more, and spend them on upgrades.${view.msg ? ` <b>${view.msg}</b>` : ""}</small></p>
      ${junk.length > 1 ? `<button class="btn small" id="junk">Break all ${junk.length} common pieces</button>` : ""}</div>`;
}
function detail(rpg) {
  const it = rpg.bag.find((i) => i.id === view.open);
  if (!it) return "";
  const worn = R.isWorn(rpg, it), slot = bestSlot(rpg, it), cost = R.forgeCost(it), others = worn ? [] : R.slotsFor(it).filter((s) => s !== slot && rpg.worn[s]);
  return `<div class="gdetail"><div class="slot">${itemBody(it)}</div>
    ${worn ? "" : diffHtml(rpg, it, slot)}
    <p>${worn ? `<button class="btn" data-off="${Object.keys(rpg.worn).find((s) => rpg.worn[s] === it.id)}">Take off</button>` : `<button class="btn primary" data-wear="${slot}">Equip</button>${others.map((s) => `<button class="btn" data-wear="${s}">Equip instead of ${I.itemName(I.wornItem(rpg, s))}</button>`).join("")}`}
      <button class="btn" id="up" ${rpg.shards < cost ? "disabled" : ""}>Upgrade: ${cost} shards</button>
      ${worn ? "" : `<button class="btn ghost" id="scrap">Break: +${R.scrapValue(it)} shards</button>`}</p></div>`;
}
/** Conecta los botones. redraw(guardar) repinta el campamento. */
export function wireGear(root, rpg, redraw) {
  const it = () => rpg.bag.find((i) => i.id === view.open), on = (sel, fn) => root.querySelectorAll(sel).forEach((b) => (b.onclick = () => { view.msg = ""; fn(b); }));
  const show = () => document.getElementById("detail").scrollIntoView({ block: "nearest" });
  on("[data-open]", (b) => { view.open = view.open === +b.dataset.open ? null : +b.dataset.open; const i = it(); if (i) delete i.fresh; redraw(); show(); });
  on("[data-empty]", (b) => { const fits = rpg.bag.filter((i) => !R.isWorn(rpg, i) && R.slotsFor(i).includes(b.dataset.empty)).sort(I.byScore)[0]; if (fits) { view.open = fits.id; redraw(); show(); } });
  on("[data-filter]", (b) => { view.filter = b.dataset.filter; redraw(); });
  on("[data-wear]", (b) => { R.equip(rpg, it(), b.dataset.wear); redraw(); });
  on("[data-off]", (b) => { R.unequip(rpg, b.dataset.off); redraw(); });
  on("[data-point]", (b) => { R.spendPoint(rpg, b.dataset.point); redraw(); });
  on("#up", () => { if (R.reforge(rpg, it())) redraw(); });
  const sure = (b, text, fn) => { if (!b.dataset.sure) { b.dataset.sure = 1; b.textContent = text; } else fn(); };
  on("#scrap", (b) => { const i = it(), go = () => { view.msg = `+${R.dismantle(rpg, [i])} shards.`; view.open = null; redraw(); }; if (I.rarityRank(i.rarity) < 2) go(); else sure(b, "Sure? You lose it", go); });
  on("#junk", (b) => sure(b, "Sure? Break them all", () => { view.msg = `+${R.dismantle(rpg, rpg.bag.filter((i) => i.rarity === "common"))} shards.`; view.open = null; redraw(); }));
}

/** Lo que puede caer en una mazmorra. Lo de los jefes no se ve hasta que lo encuentras. */
export function dropsHtml(rpg, id) {
  const list = I.DROPS[id], bosses = R.DUNGEONS[id].bosses, own = bosses.flatMap((b) => I.UNIQUES[b.sprite].map(([x]) => x)), has = (x) => rpg.found.includes(x);
  const cell = (x, name) => `<li class="${has(x) ? "" : "none"}">${itemIcon(x, 32)}<small>${name}</small></li>`;
  return `<details class="drops"><summary>Loot found: ${[...list.map(([x]) => x), ...own].filter(has).length}/${list.length + own.length}</summary>
    <ul>${list.map(([x, name]) => cell(x, name)).join("")}</ul>
    <p><small><b class="epic">Only from its bosses:</b> ${own.filter((x) => !has(x)).length} pieces still unknown.</small></p><ul>${own.filter(has).map((x) => cell(x, I.BASES[x].name)).join("")}</ul></details>`;
}
