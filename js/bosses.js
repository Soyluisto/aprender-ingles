// Los jefes de mazmorra, en grande y con vida: img/bosses/hd/<nombre>.png es una tira de cuadros de 192x192 con los pies en la fila 190.
// El número es su talla en la sala (casilla = 32). Los demás jefes siguen con su PNG de 96x96 en img/bosses.
const SIZES = {
  boss_asmodeus: 120, boss_dragon: 144, boss_khufu: 120, boss_hours: 144, boss_forge: 128, boss_iron: 140,
  boss_faceless: 120, boss_voice: 128, boss_sphinx: 140, boss_might: 132, boss_archivist: 120, boss_idiom: 144, boss_gazer: 140, boss_cutter: 128,
};
export const FRAME = 192, FOOT = 190;
export const bossSize = (name) => (SIZES[name.replace(/_2$/, "")] || 0) + (SIZES[name.replace(/_2$/, "")] && name.endsWith("_2") ? 8 : 0);
const images = {};
export const bossStrip = (name) => (images[name] ||= Object.assign(new Image(), { src: `img/bosses/hd/${name}.png` }));
/** Dibuja el cuadro que toca, centrado en x y con los pies en bottom. false si aún no ha llegado. */
export function drawBoss(g, name, x, bottom, size, now, { still = false, height = size } = {}) {
  const img = bossStrip(name);
  if (!img.complete || !img.naturalWidth) return false;
  const frame = still ? 0 : Math.floor(now / 150) % Math.round(img.naturalWidth / FRAME);
  g.drawImage(img, frame * FRAME, 0, FRAME, FRAME, Math.round(x - size / 2), Math.round(bottom - (height * FOOT) / FRAME), size, height);
  return true;
}
