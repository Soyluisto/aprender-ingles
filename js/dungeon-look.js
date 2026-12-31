// El aspecto de cada mazmorra: qué alumbra, qué trampa sale del suelo, qué corta el paso y qué se puede romper.
// Los dibujos están en img/dungeon/<mazmorra>-*.png; lo que no se cambia aquí usa la antorcha, los pinchos y los barrotes de siempre.
const BASE = {
  glow: "255,140,40", light: false, trap: false, bars: false, barrel: false, walls: "chains",
  trapName: "Spear trap", trapWait: "Decide before the spears come out.", trapDodge: "You dodge the spears.", trapHit: "The spears hit you",
  trapStep: "Spikes! Watch the floor and cross when they are down.", trapAhead: "Spikes ahead. Cross them yourself, with the arrows, when they are down.",
  smash: "Smash the barrel ›", cracked: "This barrel is cracked. You could break it.", broke: "The barrel breaks.",
  gate: "iron gate", gateOpen: "Chains rattle. The iron gate of the {room} room goes up!", punish: "An arrow flies out of the wall, and the levers go back up.",
  rest: "Sit by the fire ›", restText: "A small campfire. Someone left it burning.", restTitle: "A campfire before the end", restHalf: "A campfire halfway down", restButton: "🔥",
};
export const LOOKS = {
  crypt: {
    ...BASE, trap: true, barrel: true,
    trapName: "Grasping hands", trapWait: "Decide before the dead hands grab you.", trapDodge: "You slip past the hands.", trapHit: "The dead hands claw you",
    trapStep: "Dead hands grab your feet! Cross when they are under the floor.", trapAhead: "Something moves under the floor ahead. Cross it yourself, with the arrows, when it is quiet.",
    smash: "Break the urn ›", cracked: "This old urn is cracked. You could break it.", broke: "The urn breaks.",
  },
  desert: {
    ...BASE, light: true, trap: true, bars: true, barrel: true, walls: "glyphs",
    trapName: "Snake pit", trapWait: "Decide before the snakes strike.", trapDodge: "You jump away from the snakes.", trapHit: "The snakes bite you",
    trapStep: "A snake bites you! Cross when the snakes are hidden.", trapAhead: "There are snake holes ahead. Cross them yourself, with the arrows, when the snakes are hidden.",
    smash: "Break the jar ›", cracked: "This clay jar is cracked. You could break it.", broke: "The jar breaks.",
    gate: "golden gate", gateOpen: "Stone grinds. The golden gate of the {room} room goes up!",
  },
  forge: {
    ...BASE, light: true, trap: true,
    trapName: "Fire trap", trapWait: "Decide before the fire bursts out.", trapDodge: "You jump clear of the flames.", trapHit: "The fire burns you",
    trapStep: "The fire burns you! Cross when the flames are down.", trapAhead: "There are fire grates ahead. Cross them yourself, with the arrows, when the flames are down.",
  },
  vault: { ...BASE },
  deep: {
    ...BASE, glow: "60,215,235", light: true, trap: true, bars: true, barrel: true, walls: "weed",
    trapName: "Moray trap", trapWait: "Decide before the morays bite.", trapDodge: "You swim out of reach of the morays.", trapHit: "The morays bite you",
    trapStep: "A moray bites you! Cross when the morays are in their holes.", trapAhead: "There are moray holes ahead. Cross them yourself, with the arrows, when the morays are hiding.",
    smash: "Break the shell ›", cracked: "This big shell is cracked. You could break it.", broke: "The shell breaks.",
    gate: "coral wall", gateOpen: "The water trembles. The coral wall of the {room} room opens!", punish: "A moray darts out of the wall and bites you, and the levers go back up.",
    rest: "Rest by the crystals ›", restText: "Warm crystals shine in the sand. The water around them is calm.", restTitle: "Warm crystals before the end", restHalf: "Warm crystals halfway down", restButton: "💎",
  },
  library: {
    ...BASE, light: true, trap: true, bars: true, barrel: true, walls: "banner",
    trapName: "Rune trap", trapWait: "Decide before the rune bursts.", trapDodge: "You step off the rune in time.", trapHit: "The rune burns you",
    trapStep: "The rune burns you! Cross when its light is off.", trapAhead: "There are magic runes ahead. Cross them yourself, with the arrows, when they are dark.",
    smash: "Break the crate ›", cracked: "This crate of scrolls is cracked. You could break it.", broke: "The crate breaks.",
    gate: "oak screen", gateOpen: "Wheels creak. The oak screen of the {room} room slides up!", punish: "A violet spark jumps from the wall, and the levers go back up.",
  },
};
LOOKS.gaze = {
  ...BASE, glow: "120,170,255", light: true, trap: true, bars: true, barrel: true,
  extra: ["statue", "statue2", "statue3", "altar", "mush-blue", "mush-red", "mush-white", "mush-yellow"],
  trapName: "Crystal trap", trapWait: "Decide before the crystals flash.", trapDodge: "You look away just in time.", trapHit: "The flash cuts you",
  trapStep: "A crystal flashes under your feet! Cross when the crystals are dark.", trapAhead: "There are sharp crystals in the floor ahead. Cross them yourself, with the arrows, when they are dark.",
  smash: "Break the pot ›", cracked: "This gnome pot is cracked. You could break it.", broke: "The pot breaks.",
  gate: "iron gate", rest: "Sit by the fire ›", restText: "A small fire of dry mushroom wood.",
};
export const lookOf = (dungeon) => LOOKS[dungeon] || BASE;
export const lookImage = (dungeon, part) => `img/dungeon/${dungeon}-${part}.png`;
