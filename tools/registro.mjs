// Genera docs/biblia/registro-SPOILERS.md a partir del código. Uso: node tools/registro.mjs
// Hay que volver a ejecutarlo cuando cambien nombres, enemigos o misiones.
import fs from "fs";
const root = new URL("..", import.meta.url);
const { ZONES, QUESTS } = await import(new URL("js/world-data.js", root));
const { DUNGEONS } = await import(new URL("js/rpg.js", root));

const uniq = (a) => [...new Set(a.filter(Boolean))];
const npcs = (v, out = []) => {
  if (v && typeof v === "object") { if (v.npc?.name) out.push(v.npc.name); for (const k in v) npcs(v[k], out); }
  return out;
};
const names = {};
for (const file of fs.readdirSync(new URL("js", root)).filter((f) => f.startsWith("world-"))) {
  const src = fs.readFileSync(new URL(`js/${file}`, root), "utf8");
  for (const [, name] of src.matchAll(/name: "([^"]+)", sprite: "npc_/g)) (names[file] ||= []).push(name);
}
const foeName = {};
const src = fs.readdirSync(new URL("js", root)).filter((f) => f.startsWith("world-")).map((f) => fs.readFileSync(new URL(`js/${f}`, root), "utf8")).join("\n");
for (const [, name, sprite] of src.matchAll(/\["([^"]+)", "([a-z0-9_]+)"/g)) foeName[sprite] = name;
for (const d of Object.values(DUNGEONS)) for (const [name, sprite] of d.foes) foeName[sprite] ||= name;

let md = `# ⚠️ CON SPOILERS: registro de contenido usado

**No enseñar ni citar al dueño del juego.** Desvela jefes y finales.

Generado por \`node tools/registro.mjs\`. No editar a mano. Sirve para no repetir nombres, enemigos ni temas.
El diseño detallado de tramas nuevas se compara además con las introducciones y misiones de \`js/world-*.js\`.

## Mazmorras
`;
for (const d of Object.values(DUNGEONS)) md += `
### ${d.name}
- Entrena: ${d.trains || "todo tipo de inglés"}
- Enemigos: ${d.foes.map((f) => f[0]).join(", ")}
- Jefes: ${d.bosses.map((b) => b.name).join(", ")}
`;
md += "\n## Mapas\n";
for (const [id, z] of Object.entries(ZONES)) {
  const people = uniq([...z.quests.flatMap((q) => npcs(QUESTS[q])), ...(names[id === "marches" ? "world-data.js" : `world-${id}.js`] || [])]);
  const foes = uniq(Object.values(z.points).flatMap((p) => (p.foes || []).map((f) => foeName[f[1]] || f[0])));
  md += `
### ${z.name} (nivel ${z.level}, \`${id}\`)
- Tema: ${z.intro || ""}
- Lugares: ${Object.values(z.points).filter((p) => !p.fork).map((p) => p.name).join(", ")}
- Personajes: ${people.join(", ")}
- Misiones: ${z.quests.map((q) => `${QUESTS[q].title} (${QUESTS[q].kind})`).join("; ")}
- Enemigos: ${foes.join(", ") || "los de la primera mazmorra (Crypt of the Conditional)"}
- Semijefes: ${(z.elites || []).map((e) => e.name).join(", ") || "ninguno"}
- Boss: ${z.lair?.foe?.name || "ninguno"}
`;
}
fs.writeFileSync(new URL("docs/biblia/registro-SPOILERS.md", root), md);
console.log(Object.keys(ZONES).length, "mapas");
