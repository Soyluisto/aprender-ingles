// Contenido del mundo (sin DOM): zonas, misiones con personajes y sucesos. Las reglas están en world.js.
// Un texto puede ser una frase o dos versiones: [fácil (A1-B1), completa (B2-C2)].
//   points   x, y = posición en el mapa en %; to = puntos vecinos; daily = lo que hay cambia cada día (ver DAILY en world.js)
//   steps    talk   conversación con un personaje: goals = lo que hay que conseguir, script = la misma escena sin IA
//            read   un texto con una pregunta        choose  decisión libre; se guarda en `save` y puede cambiar pasos posteriores
//            clue   un texto que dice a qué punto del mapa ir (target)
//            fight  pelea antes de seguir: foes (uno tras otro) o elite (un semijefe); flee = cómo evitarla
//            trial  prueba de `of` preguntas a la medida del jugador; hay que acertar `need` (soft: se sigue aunque falle)
//   bestAt   objetivos y aciertos que hacen falta para el premio extra (3 si no se dice)
//   by       { opción elegida antes: cambios en el paso }; on = en qué decisión se fija (por defecto "side"); skip = el paso no existe
//   flag     ayuda para el boss que se consigue si ese paso sale bien        lose = el paso que lo sustituye si sale mal
// Zonas con free: las misiones se eligen (after = cuáles hay que acabar antes) y enseñan su código, su ruta y su premio.
// Zonas con tailored: las preguntas salen del nivel de inglés y de los fallos de cada jugador, no de una lista de temas.
import { MOGUN, MOGUN_EVENTS, MOGUN_QUESTS } from "./world-mogun.js";

const BRANNOC = {
  name: "Captain Brannoc", sprite: "npc_noble",
  persona: "Captain of the East Gate of the town of Vell. Strict, tired and dry, but fair. After dark nobody leaves, because three travellers did not come back this month. Respects people who give reasons and have a plan; is not moved by shouting, flattery or bribes.",
};
const QUILL = {
  name: "Silas Quill", sprite: "npc_thief",
  persona: "A travelling merchant at the crossroads market. Charming, theatrical and greedy. Bought a postman's bag from a stranger and wants 12 rune shards for it. Enjoys a good haggle and lowers the price only for a real argument, a clear offer or a customer who is ready to walk away.",
};
const TOBIAS = {
  name: "Tobias Reed", sprite: "phantom",
  persona: "The postman of Vell, half faded like a ghost. Something in the ruined library took the last line of every letter he carried, and now he can hardly finish his own sentences: many of them trail off with “…”. Gentle and frightened. He thinks he must not go home without the missing lines. A tall judge in a coat of paper took them.",
};

export const ZONES = {
  marches: {
    name: "The Unfinished Marches", dungeon: "crypt", level: 1, map: "img/world-marches.png", theme: "wild", start: "town", wake: "You wake up in Vell with a headache. Nothing is lost. A night at the inn or at the camp will help.", people: "the Marches",
    intro: "The land around the old library. Here roads stop before they arrive, and letters lose their last line.",
    points: {
      town: { name: "Vell", icon: "ui_home", x: 24, y: 80, to: ["gate"], text: "The last town with street lights. The Guild has its office here, next to a forge and a tavern that never closes." },
      gate: { name: "East Gate", icon: "door", x: 43, y: 73, to: ["market"], needs: "gate", text: "The road into the Marches starts here. Captain Brannoc writes down everybody who goes out, and everybody who comes back." },
      market: { name: "Crossroads Market", icon: "lantern", x: 45, y: 62, to: ["camp", "cross"], shop: { seller: "Silas", closed: "bag" }, text: "One stall, one lamp and one very optimistic merchant." },
      camp: { name: "Travellers' Camp", icon: "fire0", x: 35, y: 54, to: ["wood"], camp: true, text: "A dry place, a fire, and strangers who share their soup." },
      cross: { name: "Broken Signpost", icon: "ui_mistakes", x: 58, y: 57, to: ["stones", "tower", "bridge"], daily: true, text: "The sign says “To the”. The rest is missing." },
      wood: { name: "Whispering Pines", icon: "ui_mistakes", x: 21, y: 48, to: ["stones", "stairs"], daily: true, text: "The trees repeat the beginning of whatever you say." },
      stones: { name: "Three Stones", icon: "ui_mistakes", x: 46, y: 45, to: [], daily: true, text: "Three old stones. The carving on the last one stops in the middle of a word." },
      tower: { name: "Watchtower", icon: "ui_mistakes", x: 81, y: 49, to: [], daily: true, text: "Nobody has kept watch here for years, but the stairs are clean." },
      bridge: { name: "Old Bridge", icon: "ui_mistakes", x: 81, y: 65, to: ["cottage"], daily: true, text: "The river is quiet here. Too quiet for a river." },
      cottage: { name: "Reed Cottage", icon: "door", x: 86, y: 79, to: [], text: "A small stone house with a red letter box. The door is not locked." },
      stairs: { name: "Long Stairs", icon: "ui_mistakes", x: 68, y: 33, to: ["library"], daily: true, text: "Ninety steps. You are sure you have climbed more than that." },
      library: { name: "Ruined Library", icon: "gate", x: 77, y: 15, to: [], dungeon: true, text: "Blue light comes out of the broken door. Below it is the Crypt of the Conditional." },
    },
    quests: ["gate", "bag", "letter"],
  },
  mogun: MOGUN,
};

export const QUESTS = {
  ...MOGUN_QUESTS,
  gate: {
    title: "Nobody Leaves After Dark", kind: "Main story, chapter 1", minutes: 5,
    steps: [
      { type: "read", at: "town", npc: { name: "Marlow, Guild clerk", sprite: "npc_clerk" }, go: "Read Marlow's notice at the Guild in Vell",
        text: [`Marlow gives you a sheet of paper. “Please read all of it,” she says.

“MISSING: Tobias Reed, the postman of Vell. He left on Monday with a full bag. He was going to come back on Tuesday. Today is Friday. Since Monday, every letter that arrives in Vell has no last line. The Guild pays the hunter who finds the postman. The Guild does not pay for the letters.”`,
        `Marlow slides a notice across the desk and keeps one finger on it. “All of it, please. People never read to the bottom.”

“MISSING: Tobias Reed, postman of Vell, last seen on Monday leaving by the East Gate with a full bag. He had been expected back the following day. Since then, not one letter has reached the town with its last line intact. A reward will be paid to whoever brings the postman home. Hunters are reminded that the letters themselves, however interesting, are not what the Guild is paying for.”`],
        question: "What will the Guild pay you for?",
        choices: [
          { text: "Finding the postman.", ok: true, result: "Exactly. Marlow takes her finger off the page. “You read to the bottom. Good. Talk to Captain Brannoc at the East Gate. It won't be easy.”" },
          { text: "Bringing back all the letters.", ok: false, result: "The last sentence says the opposite: the Guild is not paying for the letters. The reward is for the postman. “Talk to Captain Brannoc at the East Gate,” says Marlow." },
          { text: "Writing the missing last lines.", ok: false, result: "Nobody asks for that. The letters have lost their last lines, but the reward is for finding the postman. “Talk to Captain Brannoc at the East Gate,” says Marlow." },
        ] },
      { type: "talk", at: "gate", npc: BRANNOC, go: "Convince Captain Brannoc to open the East Gate",
        scene: "It is getting dark at the East Gate. The player is a hunter who wants to go out to look for Tobias Reed, the missing postman. The captain must decide whether to open the gate.",
        open: ["“Stop there. It is almost dark, and the gate is closed. Nobody goes out at night. What do you want?”",
          "“That's close enough. It'll be dark in ten minutes, and nobody leaves after dark, not since we lost the third one. So unless you've got a very good reason, turn round and go to bed.”"],
        goals: [
          { id: "why", text: "Explain why you need to go out", rule: "The player has said why they need to go out: to look for or help the missing postman, or another believable reason connected with it." },
          { id: "safe", text: "Show that you will be careful", rule: "The player has said something concrete about staying safe: experience, equipment, a plan, a companion or not taking risks." },
          { id: "deal", text: "Offer or promise something in return", rule: "The player has made a promise or an offer to the captain, for example to be back by a certain time, to report what they see, or to look for the lost travellers." },
        ],
        script: [
          { say: "“Why should I open this gate for you?”", options: [
            { text: "“Because I'm looking for the postman. He's been missing since Monday.”", ok: true, why: "A clear reason, with the present perfect for something that started on Monday and is still true." },
            { text: "“Because I look for the postman since Monday.”", ok: false, why: "For something that started in the past and continues, use “I've been looking for… since Monday”." },
            { text: "“Open it. I don't have to explain you anything.”", ok: false, why: "Rude, and it should be “explain anything to you”. The captain wants reasons." }] },
          { say: "“Three people went out this month. What makes you different?”", options: [
            { text: "“I have a lantern, I know the road, and I won't leave it.”", ok: true, why: "Concrete and calm: “won't” makes it a promise." },
            { text: "“I'm agree, it's dangerous, but I don't care.”", ok: false, why: "It is “I agree”, not “I'm agree”. And not caring about danger is what worries the captain." },
            { text: "“Nothing. I'm sure I will be lucky.”", ok: false, why: "Correct English, but a poor argument: the captain asked what makes you different." }] },
          { say: "“And what do I get, apart from more paperwork?”", options: [
            { text: "“If I see any of the others, I'll bring you news before breakfast.”", ok: true, why: "First conditional: “If I see…, I'll bring…”. A real offer." },
            { text: "“If I will see the others, I tell you.”", ok: false, why: "No “will” after “if”: “If I see the others, I'll tell you.”" },
            { text: "“You should to be happy to help.”", ok: false, why: "“Should” goes without “to”: “You should be happy”. And it offers nothing." }] },
        ],
        end: ["The captain looks at you for a long time. Then the gate opens, just a little. “Be back before breakfast,” says Brannoc, and writes your name in a big book.",
          "The captain studies you for a long moment, then nods to the guards. The gate opens just wide enough for one person. “Before breakfast,” says Brannoc, writing your name in a very thick book. There are three names above it, and none of them has been crossed out."],
        fail: "“No,” says Brannoc. “Come back when you have something better to say.”" },
    ],
    reward: { xp: 60, shards: 3, items: ["potion"], best: ["scroll"] },
  },

  bag: {
    title: "A Fair Price", kind: "Side quest", minutes: 5,
    steps: [
      { type: "talk", at: "market", npc: QUILL, go: "Haggle with Silas Quill for the postman's bag at the Crossroads Market", price: 12, lowest: 3,
        scene: "At a market stall at night. The player has recognised the missing postman's bag on the stall and wants to buy it. The asking price is 12 rune shards. The merchant never gives it away for free.",
        open: ["“Good evening, my friend! You like this bag? It is a beautiful bag. A real postman's bag! For you, only twelve shards.”",
          "“Ah, a customer with taste! You've spotted the bag. Genuine postman's leather, hardly used, with a few letters still inside, no extra charge. I couldn't possibly let it go for less than twelve shards.”"],
        goals: [
          { id: "flaw", text: "Give a reason why it costs too much", rule: "The player has given a reason why the price is too high or the bag is worth less: it is old, dirty, stolen, belongs to someone else, has a missing part, and so on." },
          { id: "offer", text: "Make a clear offer", rule: "The player has proposed a specific price or a specific exchange." },
          { id: "walk", text: "Be ready to walk away, politely", rule: "The player has politely shown that they may leave or buy elsewhere if the price does not improve." },
        ],
        script: [
          { say: "“Twelve shards. Look at that leather!”", options: [
            { text: "“It's a nice bag, but it's got a hole in it, and it has someone else's name on it.”", ok: true, why: "A polite start and two good reasons. That takes the shine off the price." },
            { text: "“It's too much expensive for me.”", ok: false, why: "Say “too expensive” or “much too expensive”, never “too much expensive”." },
            { text: "“Your bag is a rubbish and you are a thief.”", ok: false, why: "“Rubbish” has no “a”, and insults rarely bring a price down." }] },
          { say: "“A hole? That is ventilation! Ten shards, then. What would you pay?”", price: 10, no: "“{price} shards is a gift, my friend! What would you pay, then?”", options: [
            { text: "“Would you take six shards for it?”", ok: true, why: "“Would you take…?” is the natural, polite way to make an offer." },
            { text: "“I give you six shards and point.”", ok: false, why: "“Y punto” is not “and point”. Say “I'll give you six shards, and that's my final offer.”" },
            { text: "“How much you want?”", ok: false, why: "The question needs “do”: “How much do you want?” And you are asking when you should be offering." }] },
          { say: "“Six? My poor children! Nine shards, and I am robbing myself.”", price: 9, no: "“{price} shards. My poor children have to eat!”", options: [
            { text: "“That's a pity. I'd better be going, then. Good night!”", ok: true, why: "“I'd better be going” is a polite way to leave, and the merchant is already calling you back." },
            { text: "“Then I go. You will regret of this.”", ok: false, why: "“Regret” takes no preposition: “You'll regret this.” It also sounds like a threat." },
            { text: "“OK, OK, twelve shards.”", ok: false, why: "Correct, but you have just lost the haggle. Try showing that you can leave." }] },
        ],
        close: { say: "“Wait, wait! Come back. Six shards, and the bag is yours.”", price: 6, no: "“{price} shards, as I said. Take it, friend, it's yours.”" },
        end: ["“You are a hard person,” says Silas, but he is smiling. You have the bag. It is heavier than it looks.",
          "“You drive a hard bargain,” sighs Silas, who does not look sad at all. You take the bag. For something with only a few letters in it, it is oddly heavy."],
        fail: "“Twelve shards,” says Silas, polishing the buckle. “I can wait all night. Can you?”" },
      { type: "choose", at: "market", save: "side", go: "Decide who gets the letter in the bag", npc: { name: "Elsie Reed", sprite: "npc_scholar" },
        text: [`There is one letter in the bag without a stamp. The postman wrote it. A young woman runs to you.

“I'm Elsie Reed. Tobias is my father! Please give me that letter. It is for our family.”

But there is a note from Marlow in your pocket: “Bring me all papers. The Guild needs them to find him.”`,
        `At the bottom of the bag there is one letter without a stamp, in the postman's own handwriting. Before you can open it, a young woman pushes through the crowd.

“I'm Elsie Reed. Tobias is my father.” She is out of breath. “That's his writing. Whatever it says, he meant it for us, not for a drawer in the Guild.”

You remember what Marlow told you before you left: “Anything on paper comes to me first. If we'd had the last hunter's notes, we might have found the last hunter.”`],
        question: "Who gets the letter?",
        choices: [
          { id: "daughter", text: "Give it to Elsie.", result: "She holds it with both hands. “Thank you. I'll read it by the fire at the camp. Come and find me there.” Then she gives you her father's lucky amulet.", gift: { items: ["amulet"] } },
          { id: "guild", text: "Take it to Marlow.", result: "Elsie says nothing, which is worse than shouting. In Vell, the Guild pays you at once and gives you a shield for the road. “Come to my desk,” says Marlow. “I'm already reading it.”", gift: { shards: 8, items: ["aegis"] } },
        ] },
    ],
    reward: { xp: 60, shards: 2, items: ["scroll"], best: ["potion"] },
  },

  letter: {
    title: "The Letter Without an End", kind: "Main story, chapter 2", minutes: 5,
    steps: [
      { type: "clue", by: {
        daughter: { at: "camp", target: "cottage", go: "Meet Elsie at the Travellers' Camp", npc: { name: "Elsie Reed", sprite: "npc_scholar" },
          text: [`Elsie reads her father's letter to you:

“Dear Elsie, I am not lost. I am hiding. I can't come to Vell, because the thing that follows me would follow me to you. I cross the water every night, when it is quiet. Do you remember where I taught you to read? I sleep there now, behind the red letter box. Please don't”

“It stops there,” says Elsie. “We moved to Vell when I was seven. I don't know where he means!”`,
          `Elsie reads the letter aloud, twice:

“Dear Elsie, I'm not lost, whatever they tell you. I'm keeping away on purpose, since whatever is following me would only follow me home. I wait until the river goes quiet and then I cross. I've gone back to where you learnt your letters, long before we could afford to live inside the walls. Nobody would think of looking there; I hardly did myself. Whatever you do, don't”

“And that's all,” says Elsie. “We moved to Vell when I was seven. Before that… I was so small. Where can he be?”`],
          solved: "A light goes out behind the window. Somebody is in the house where Elsie learnt to read.", miss: "There is no sign of the postman here. Read the letter again: he crosses the water, and he has gone back to an old home." },
        guild: { at: "town", target: "tower", go: "Go through the postman's papers with Marlow in Vell", npc: { name: "Marlow, Guild clerk", sprite: "npc_clerk" },
          text: [`Marlow reads the postman's notes:

“Monday: I was at the bridge, but I heard steps behind me. I did not stay. Tuesday: the camp is full of people, and I don't want them to be in danger. Wednesday: I found a high place. From here I can see the road and the river, and nobody can come up without a noise. I will stay here until”

“Until what?” says Marlow. “He never says. But we know enough.”`,
          `Marlow has put the postman's notes in order:

“Monday. Meant to spend the night by the bridge, but there were footsteps behind me that stopped whenever I did. Tuesday. The camp would have been warmer; I couldn't bring this thing among people, though. Wednesday. Found somewhere at last. I can see both the road and the river, and I'd hear anyone long before they reached me, given the state of the stairs. I'm not moving from here until”

“Until,” repeats Marlow. “How very like him. Still, he's told us more than he meant to.”`],
          solved: "Above you, something moves. A thin voice says: “Who's there? Don't come any…”", miss: "There is no sign of the postman here. Read the notes again: he needs to see the road and the river, and to hear people on the stairs." },
      } },
      { type: "talk", npc: TOBIAS, go: "Talk to the postman",
        by: { daughter: { at: "cottage" }, guild: { at: "tower" } },
        scene: "The player has found Tobias Reed hiding. He is frightened and half transparent. The player wants to know what happened and to bring him home to Vell. His daughter Elsie is waiting for him.",
        open: ["“Who are you? Please, don't come near me. It took my words. Every time I try to say something, I…” He stops and looks at the floor.",
          "“You shouldn't have come. It'll have heard you. It takes the ends of things, you see. First the letters, and then I started to… I can't even…” The postman looks at his own hand. You can see the wall through it."],
        goals: [
          { id: "calm", text: "Make him feel safe", rule: "The player has reassured Tobias or shown kindness: they are a friend, they came to help, he is not in danger with them, his daughter is well." },
          { id: "ask", text: "Ask what happened to the last lines", rule: "The player has asked a clear question about what happened, who took the last lines or the words, or where they are." },
          { id: "home", text: "Give him a reason to come home", rule: "The player has given Tobias a reason to come back to Vell or offered to go with him: Elsie misses him, the hunter will protect him, the hunter will get the lines back." },
        ],
        script: [
          { say: "“Stay there! How do I know you're not one of them?”", options: [
            { text: "“Don't worry. I'm here to help you. Elsie is fine.”", ok: true, why: "Short, warm and clear. “Don't worry” and “I'm here to help” work in any situation." },
            { text: "“Be tranquil. I come for help you.”", ok: false, why: "Say “calm down” or “don't worry”, and “I'm here to help you”: “for” never goes before a verb to say why." },
            { text: "“You don't know it.”", ok: false, why: "True, but it frightens him more. He needs to hear that he is safe." }] },
          { say: "“I had forty letters. All of them had an ending when I…”", options: [
            { text: "“Who took the endings, Tobias?”", ok: true, why: "When “who” is the subject, there is no “did”: “Who took…?”" },
            { text: "“Who did take the endings?”", ok: false, why: "When “who” is the subject, use the past form directly: “Who took the endings?”" },
            { text: "“What happened you?”", ok: false, why: "“Happen” needs “to”: “What happened to you?”" }] },
          { say: "“A judge in a coat of paper. Down there, under the library. I can't go home with half a…”", options: [
            { text: "“Your daughter would rather have you than the letters. Come with me.”", ok: true, why: "“Would rather have… than…” gives him a good reason, and he almost smiles." },
            { text: "“Your daughter misses to you.”", ok: false, why: "“Miss” takes no preposition: “Your daughter misses you.”" },
            { text: "“You must to come. It's an order.”", ok: false, why: "“Must” goes without “to”: “You must come.” And orders will not help him now." }] },
        ],
        end: ["“Take me home,” says Tobias. It is a short sentence, but it has an end. He is not so transparent now. He gives you a key made of paper. “The judge is under the library. His name is Hadnot. He has all the last lines.”",
          "“Take me home,” says Tobias, and looks surprised: it is the first sentence he has finished since Monday. There is a little more colour in his hands. He presses a key made of folded paper into yours. “He's under the library, in the crypt. Lord Hadnot. He keeps every last line he has ever taken. If anybody could make him listen to one…”"],
        fail: "Tobias steps back until you can hardly see him. “I'm sorry. I can't… I don't know if I can trust…”" },
    ],
    reward: { xp: 100, shards: 5, items: ["potion"], gear: "rare", best: ["amulet"], boon: { daughter: "voice", guild: "insight" } },
    epilogue: { daughter: "Elsie is waiting at the gate. Nobody says anything for a while, and for once it is not because the words are missing.", guild: "Marlow writes “FOUND” in the big book. Then she closes the office early, for the first time in eleven years, and walks the postman home." },
  },
};

// Sucesos de los puntos que cambian cada día. Acertar da el premio; fallar cuesta algo de vida.
export const EVENTS = [
  { title: "A polite skeleton", npc: "skelet", prize: { items: ["scroll"] },
    text: ["A skeleton sits on a stone. “Excuse me,” it says. “Would you mind if I came with you for a minute?” You are happy to walk with it.",
      "A skeleton is sitting on a stone with its hat on its knees. “I don't suppose you'd mind if I walked with you as far as the bend?” it says. You have no objection at all."],
    question: "What do you answer?",
    choices: [{ text: "“Not at all!”", ok: true, result: "“Would you mind…?” asks if it is a problem. “Not at all” means it isn't. The skeleton walks with you and leaves you a scroll." },
      { text: "“Yes, of course!”", ok: false, result: "“Would you mind…?” means “Is it a problem for you?”, so “yes” sounds as if it were. The hurt skeleton throws its hat at you." },
      { text: "“I don't mind it to you.”", ok: false, result: "This is not English. To agree, say “Not at all” or “I don't mind”. The skeleton walks off, confused, and stands on your foot." }] },
  { title: "Two signs", prop: "door", prize: { items: ["potion"] },
    text: ["There are two doors in a wall. The first sign says: “Nobody has ever been hurt here.” The second sign says: “Hardly anybody comes back.”",
      "A wall crosses the path, with two doors in it. A sign on the first reads: “No one has yet had cause to complain.” On the second: “Hardly a visitor has failed to regret this door.”"],
    question: "Which door is safer?",
    choices: [{ text: "The first one.", ok: true, result: "“Hardly” means “almost not”, so the second door is bad for nearly everyone. Behind the first one you find a potion." },
      { text: "The second one.", ok: false, result: "“Hardly” means “almost not”: almost nobody has a good time behind that door. You come out quickly, with a scratch." },
      { text: "They are the same.", ok: false, result: "They are not: the second sign has “hardly”, which means “almost not”. While you think, a stone falls from the wall." }] },
  { title: "The cat's advice", npc: "npc_cat", prize: { shards: 3 },
    text: ["A black cat looks at you. “You can go left or right,” it says. “You don't have to go right. But you mustn't go left.”",
      "A black cat watches you from a branch. “I needn't tell you to take the right-hand path,” it says. “You might simply turn back. The left one, though, is not to be taken under any circumstances.”"],
    question: "What does the cat say about the left path?",
    choices: [{ text: "It is forbidden.", ok: true, result: "“Mustn't” and “not to be taken” forbid something. “Don't have to” and “needn't” only say it is not necessary. The cat drops three shards at your feet." },
      { text: "It is not necessary, but you can take it.", ok: false, result: "That is the right path. The left one is forbidden: “mustn't”, “not to be taken”. You find out why, and run." },
      { text: "It is the best one.", ok: false, result: "The cat forbids it: “mustn't”, “not to be taken”. You find out why, and run." }] },
  { title: "Lost property", npc: "npc_witch", prize: { items: ["aegis"] },
    text: ["A witch is looking for something in the grass. “My son lent me his ring,” she says, “and now I can't find it!”",
      "A witch is on her knees in the wet grass. “It isn't even mine,” she groans. “My son lent it to me for the evening, and I'd promised him I wouldn't take it off.” She means a ring."],
    question: "Whose ring is it?",
    choices: [{ text: "Her son's.", ok: true, result: "He lent it: he gave it for a time, so it is still his. You find it under a mushroom, and she draws a shield on your hand to thank you." },
      { text: "The witch's.", ok: false, result: "“Lend” means giving for a time. Her son lent it, so it is his. The witch loses her patience, and a small spark hits you." },
      { text: "Nobody's.", ok: false, result: "Her son lent it to her, so it is his. The witch loses her patience, and a small spark hits you." }] },
  { title: "A message on a tree", prop: "ui_read", prize: { shards: 3 },
    text: ["There is a paper on a tree: “I was here at six. I waited until eight. Then I put the shards under the big stone, not in the tree.”",
      "A note is pinned to a tree: “Waited from six till gone eight. I had meant to leave the shards in the hollow of this tree, but it was already occupied, and not by anything I'd care to describe. Try the big stone instead.”"],
    question: "Where are the shards?",
    choices: [{ text: "Under or by the big stone.", ok: true, result: "You read to the end. Three shards are waiting for you there." },
      { text: "Inside the tree.", ok: false, result: "The note says they are not in the tree. Something in there bites your finger." },
      { text: "Whoever wrote it kept them.", ok: false, result: "No, the shards were left by the big stone. By the time you read it again, somebody else has found them, and you trip on a root." }] },
  { title: "The toll collector", npc: "goblin", prize: { items: ["potion"] },
    text: ["A goblin stops you. “You can pass if you pay, or if you tell me a word that means the same as ‘to look for’!”",
      "A goblin with a home-made uniform blocks the way. “Two shards, unless you can give me a single verb for ‘to look for’. Nobody ever can,” it adds, rather sadly."],
    question: "Which word do you say?",
    choices: [{ text: "“To seek.”", ok: true, result: "“To seek” is to look for something, as in “hide and seek”. The goblin is so happy to meet someone who knows it that you get a potion." },
      { text: "“To watch.”", ok: false, result: "“To watch” is to look at something for some time. The word is “to seek”. The goblin takes its payment by kicking you." },
      { text: "“To expect.”", ok: false, result: "“To expect” is to think that something will happen. The word is “to seek”. The goblin takes its payment by kicking you." }] },
];
/** Sucesos de cada zona; las que no tienen propios usan los de siempre. */
export const eventsOf = (zone) => ({ mogun: MOGUN_EVENTS })[zone] || EVENTS;
