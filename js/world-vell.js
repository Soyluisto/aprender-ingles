// Vell, la ciudad: el centro del mundo (sin DOM). Desde aquí se va a todo, y solo por su puerta se sale de expedición.
//   points   x, y = posición en el mapa en %; go = a qué pantalla lleva: [ruta, texto del botón]
export const VELL = {
  name: "Vell", map: "img/world-vell.png",
  hub: [50, 48], // la fuente: para ir de un sitio a otro se pasa por ella
  points: {
    guild: { name: "Guild Hall", icon: "ui_type", x: 27, y: 27, npc: ["npc_clerk", "Marlow"], text: "Marlow writes down everything the hunters do, and a few things they would rather forget." },
    arena: { name: "The Arena", icon: "ui_sword", x: 73, y: 21, npc: ["npc_noble", "The referee"], text: "Two hunters go in and one crowd goes home happy. No English needed: here your gear does the talking.", go: [["#/arena", "⚔️ Go into the Arena"]] },
    tavern: { name: "The Last Word", icon: "ui_talk", x: 22, y: 50, npc: ["npc_monk", "Orla, the landlady"], text: "The tavern that never closes. There is always somebody who wants to talk, and somebody else who knows a story.", go: [["#/hablar", "🗣️ Talk to somebody"], ["#/leer", "📖 Listen to a story"]] },
    forge: { name: "The Forge", icon: "aegis", x: 77, y: 50, npc: ["base_dwarf_m", "Brunda and son"], text: "They will fix it, sharpen it or melt it down. The advice is free, and you will get it anyway.", go: [["#/aventura?equipo=1", "🎒 Equip and improve your gear"]] },
    market: { name: "The Market", icon: "shop", x: 25, y: 73, npc: ["npc_thief", "Silas Quill"], text: "Buy what you need before you leave. On the road nobody sells anything, and there is nowhere to rest." },
    crypt: { name: "The Old Crypt", icon: "gate", x: 75, y: 71, npc: ["npc_guide", "The gravedigger"], text: "The dungeons begin under these stairs. The Endless Tower does too, which nobody has been able to explain.", go: [["#/mazmorras", "🚪 Go down to the dungeons"]] },
    gate: { name: "The Great Gate", icon: "door", x: 50, y: 89, npc: ["caravan_guard", "Odo, the gatekeeper"], text: "The only way out of Vell. Odo gives every hunter one sealed envelope a day, and no two hunters get the same one." },
  },
  // Lo que se oye hoy en la taberna. Pistas de cómo funciona el mundo, sin destripar nada.
  rumours: [
    "“A potion in your bag is worth ten in the market,” says a woman with one ear. “You can't shop out there.”",
    "“If a dog wants to come with you, let it,” says an old man. “Mine heard them before I did. Every time.”",
    "“I turned back once,” says a boy at the bar. “They took everything I had found that day. I should have gone on.”",
    "“Never ask Odo what is in the envelope,” says Orla. “He doesn't know, and it hurts him.”",
    "“There is something under that well,” says a man covered in sand. Then he looks at his water, and orders wine.",
    "“They fell three times in one day and the gate stayed shut,” says a hunter. She doesn't say who “they” are.",
  ],
};
