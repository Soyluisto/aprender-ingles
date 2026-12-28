// Lo que puede pasar en los puntos pequeños de los caminos (sin DOM). No tiene que ver con la misión y no se sabe hasta llegar.
// Los sucesos con pregunta son los de la zona (eventsOf en world-data.js).

/** Reparto en %. Lo que falta hasta 100 es un tramo tranquilo, con una frase. */
export const ROAD = { foe: 10, item: 10, dog: 5, shards: 8, event: 8, chest: 4, bump: 5 };
export const FINDS = ["potion", "potion", "scroll", "aegis"];

const ANY = {
  quiet: [
    "Nothing happens. You are almost disappointed.",
    "Someone has written “Turn back” on a stone. Someone else has corrected the spelling.",
    "You find a left boot. A little further on, you find another left boot.",
    "A crow follows you for a while, realises you have no food and leaves without a word.",
    "You practise what you will say when you get home. It sounds better every time.",
    "You have the feeling that you are being watched. It is a snail.",
    "There is a hat on the ground. You lift it carefully. There is nobody under it.",
    "You step aside to let an old woman pass. She was not there when you turned round.",
    "Two beetles are fighting over a crumb. You decide not to get involved.",
    "Someone has built a tiny house out of stones, and left the light on.",
  ],
  item: ["Someone left in a hurry and dropped this.", "It was under a loose stone, wrapped in a cloth.", "A dead traveller is still holding it. He won't mind.", "It is hanging from a branch, with a label: “Take one.”"],
  shards: ["Something shines between the stones.", "There is a hole in somebody's purse, and you have been following it for a while.", "A small box, a broken lock and nobody around."],
  bump: ["You put your foot in a trap that was meant for something bigger.", "The edge of the path gives way, and you go with it.", "A swarm of flies with teeth finds you interesting."],
};
const OWN = {
  marches: {
    quiet: ["A sign says “Danger of”. You will have to imagine the rest.", "An owl asks “Who?”. You tell it. It asks again.", "A lantern hangs from a tree, still warm.", "The fog opens for a moment, and closes when it sees you."],
    item: ["It is inside a letter box in the middle of nowhere."], bump: ["A root moves just as you step over it."],
  },
  mogun: {
    quiet: ["You see a lake. It sees you too, and disappears.", "The bones of something enormous make a comfortable seat.", "Your shadow is a little behind you. You wait for it.", "A lizard does three push-ups, looks at you and does another one."],
    item: ["It is half buried in the sand, next to a pair of very old sandals."], bump: ["The sand is deeper than it looks, and hotter."],
  },
};
export const roadLines = (zone, kind) => [...ANY[kind], ...(OWN[zone]?.[kind] || [])];

/** Encuentros caninos. join = el perro se queda contigo y avisa de la próxima emboscada. */
export const DOGS = [
  { title: "A dog with no owner", npc: "dog_hound", text: ["A big brown dog sits in the middle of the path. It has a rope around its neck, but nobody is holding the rope.", "A big brown dog is sitting in the middle of the path as if it had been told to wait there. There is a rope round its neck, and nobody on the other end of it."],
    question: "What do you do?",
    choices: [{ text: "Hold out your hand and let it come to you.", join: true, result: "It smells your hand, thinks about it and gets up. From now on it walks two steps ahead of you." },
      { text: "Say “Go home!” in a firm voice.", prize: { shards: 1 }, result: "The dog looks at you, digs a little hole, takes out a rune shard, leaves it at your feet and goes home." }] },
  { title: "A thin jackal", npc: "dog_jackal", text: ["A thin jackal has been behind you for a while. When you stop, it stops. When you sit down, it sits down.", "A thin jackal has been keeping its distance for some time. Whenever you stop, it stops, and it finds something fascinating to look at."],
    question: "What do you do?",
    choices: [{ text: "Share your lunch with it.", join: true, result: "It eats your half as well. After that it stays close to you, with its ears up." },
      { text: "Throw a stone far away, to one side.", prize: { items: ["scroll"] }, result: "It runs after the stone, very happy, and brings you something else instead: a scroll, a little wet." }] },
  { title: "A wolf in a trap", npc: "dog_wolf", text: ["A grey wolf has one leg in a trap. It shows you its teeth, but it doesn't move.", "A grey wolf has got its leg caught in a trap. It bares its teeth as you come closer, though its heart isn't really in it."],
    question: "What do you do?",
    choices: [{ text: "Open the trap, slowly.", join: true, result: "It could bite you now. It doesn't. It walks beside you as if that had been the plan all along." },
      { text: "Look for the person who set the trap.", prize: { items: ["potion"] }, result: "You find his camp, but not him. You take a potion, go back and open the trap with a long stick. The wolf leaves without saying goodbye." }] },
];
