// Contenido del mundo (sin DOM): zonas, misiones con personajes y sucesos. Las reglas están en world.js.
// Un texto puede ser una frase o dos versiones, [fácil (A1-B1), completa (B2-C2)], o tres: [A1-B1, B2, C1-C2].
//   points   x, y = posición en el mapa en %; daily = lo que hay cambia en cada salida (ver DAILY en world.js); fork = un cruce de caminos, donde suele haber una decisión. Dos puntos nunca van casi pegados (menos de 38 px)
//   roads    [de, a, puntos pequeños entre medias, trazado]: solo se puede ir por ellos. Lo que pasa en los puntos pequeños está en world-road.js
//   steps    talk   conversación con un personaje: goals = lo que hay que conseguir, script = la misma escena sin IA
//            read   un texto con una pregunta        choose  decisión libre; se guarda en `save` y puede cambiar pasos posteriores
//            clue   un texto que dice a qué punto del mapa ir (target)
//            fight  pelea antes de seguir: foes (uno tras otro) o elite (un semijefe); flee = cómo evitarla
//            trial  prueba de `of` preguntas a la medida del jugador; hay que acertar `need` (soft: se sigue aunque falle)
//   bestAt   objetivos y aciertos que hacen falta para el premio extra (3 si no se dice)
//   by       { opción elegida antes: cambios en el paso }; on = en qué decisión se fija (por defecto "side"); skip = el paso no existe
//   flag     ayuda para el boss que se consigue si ese paso sale bien        lose = el paso que lo sustituye si sale mal
//            lair   el boss de la zona (lair); hunt = la misión que solo toca si quedó pendiente
//   code, kind   solo para nosotros: no salen en pantalla        intro = la carta de Marlow que se lee al salir (quién lo pide, qué se sabe y por dónde empezar, sin adelantar nada); about = la tarea en una frase
//   lair     el boss: prep = lo que ayuda contra él (se consigue en `at` o con la decisión `when`), effect = qué le quita (shell, flood o stun; ver startLair)
//   elites   semijefes opcionales; unless = [decisión, valor] con la que ya no están
//   after    misiones que hay que haber acabado antes de que pueda tocar esta
// Cada día toca una sola misión de una sola zona, distinta para cada jugador, y se sale desde Vell (world-vell.js).
// Las preguntas salen del nivel de inglés y de los fallos de cada jugador, no de una lista de temas.
import { MOGUN, MOGUN_EVENTS, MOGUN_QUESTS } from "./world-mogun.js";
import { TENTH, TENTH_EVENTS, TENTH_QUESTS } from "./world-tenth.js";
import { ISLES, ISLES_EVENTS, ISLES_QUESTS } from "./world-isles.js";
import { KNEE, KNEE_EVENTS, KNEE_QUESTS } from "./world-knee.js";
import { FJORD, FJORD_EVENTS, FJORD_QUESTS } from "./world-fjord.js";
import { GILL, GILL_EVENTS, GILL_QUESTS } from "./world-gill.js";
import { STEPPE, STEPPE_EVENTS, STEPPE_QUESTS } from "./world-steppe.js";
import { FAIR, FAIR_EVENTS, FAIR_QUESTS } from "./world-fair.js";
import { OMEK, OMEK_EVENTS, OMEK_QUESTS } from "./world-omek.js";
import { SKAR, SKAR_EVENTS, SKAR_QUESTS } from "./world-skar.js";
import { UMBER, UMBER_EVENTS, UMBER_QUESTS } from "./world-umber.js";
import { RUSSET, RUSSET_EVENTS, RUSSET_QUESTS } from "./world-russet.js";
import { HARROW, HARROW_EVENTS, HARROW_QUESTS } from "./world-harrow.js";
import { KASUMINE, KASUMINE_EVENTS, KASUMINE_QUESTS } from "./world-kasumine.js";
import { OMMERY, OMMERY_EVENTS, OMMERY_QUESTS } from "./world-ommery.js";
import { HALDRUN, HALDRUN_EVENTS, HALDRUN_QUESTS } from "./world-haldrun.js";
import { OZMERELL, OZMERELL_EVENTS, OZMERELL_QUESTS } from "./world-ozmerell.js";
import { OMBREL, OMBREL_EVENTS, OMBREL_QUESTS } from "./world-ombrel.js";
import { TARROW, TARROW_EVENTS, TARROW_QUESTS } from "./world-tarrow.js";
import { ORROW, ORROW_EVENTS, ORROW_QUESTS } from "./world-orrow.js";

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

const MARLOW = { name: "Marlow, Guild clerk", sprite: "npc_clerk" };
const PELL = {
  name: "Pell, the doorkeeper", sprite: "npc_monk",
  persona: "Doorkeeper of the ruined library. Very old, very polite, a little deaf and extremely fond of complete sentences. Lord Hadnot, the judge, ordered him to let nobody in who cannot say what they want, why they want it and what they will do afterwards. Secretly he is tired of the job and hopes somebody will give him a good reason to open the door.",
};

export const ZONES = {
  marches: {
    name: "The Unfinished Marches", dungeon: "crypt", level: 1, map: "img/world-marches.png", theme: "wild", start: "town",
    intro: "The land around the old library. Here roads stop before they arrive, and letters lose their last line.",
    points: {
      town: { name: "The Outer Ward", icon: "ui_home", x: 24, y: 81, text: "The last houses with street lights, outside the walls of Vell. Marlow keeps a second desk here, for people who can't wait." },
      gate: { name: "East Gate", icon: "door", x: 41.5, y: 75, text: "The road into the Marches starts here. Captain Brannoc writes down everybody who goes out, and everybody who comes back." },
      market: { name: "Crossroads Market", icon: "lantern", x: 44, y: 62, text: "One lamp, one table and, when he is here, one very optimistic merchant." },
      camp: { name: "Travellers' Camp", icon: "fire0", x: 35, y: 54, text: "A dry place and strangers who share their soup. The fire went out hours ago." },
      cross: { name: "Broken Signpost", icon: "ui_mistakes", x: 58.5, y: 57, daily: true, text: "The sign says “To the”. The rest is missing." },
      wood: { name: "Whispering Pines", icon: "ui_mistakes", x: 20, y: 49, daily: true, text: "The trees repeat the beginning of whatever you say." },
      stones: { name: "Three Stones", icon: "ui_mistakes", x: 46, y: 45, daily: true, text: "Three old white stones. The carving on the last one stops in the middle of a word." },
      tower: { name: "Watchtower", icon: "ui_mistakes", x: 80, y: 52, daily: true, text: "Nobody has kept watch here for years, but the stairs are clean." },
      bridge: { name: "Old Bridge", icon: "ui_mistakes", x: 84, y: 64, daily: true, text: "The river is quiet here. Too quiet for a river." },
      cottage: { name: "Reed Cottage", icon: "door", x: 86, y: 80, text: "A small stone house with a red letter box. The door is not locked." },
      stairs: { name: "Long Stairs", icon: "ui_mistakes", x: 66, y: 32, daily: true, text: "A long stone stairway goes up the hill to the door of the ruined library." },
      gate_fork: { name: "Market Corner", x: 50.8, y: 68.4, fork: true, text: "One road goes to the market. The other goes on into the Marches." },
      river_fork: { name: "River Turn", x: 70.6, y: 57.8, fork: true, text: "You can go up to the watchtower from here, or down to the bridge." },
      camp_fork: { name: "Torchlight Corner", x: 49.5, y: 52.7, fork: true, text: "There is a torch, a smell of soup from the camp on one side, and three white stones on the other." },
      wood_fork: { name: "Edge of the Pines", x: 30.7, y: 43.8, fork: true, text: "The trees start here. So does the whispering." },
      library: { name: "Ruined Library", icon: "gate", x: 77, y: 15, text: "Blue light comes out of the broken door. Below it is the Crypt of the Conditional." },
    },
    roads: [
      ["town", "gate", 0, [[128, 422]]], ["gate", "gate_fork", 0, [[186, 368]]], ["gate_fork", "cross", 0, [[206, 338], [224, 312]]], ["gate_fork", "market", 0], ["market", "cross", 0, [[205, 318]]],
      ["cross", "camp_fork", 0], ["camp_fork", "camp", 0, [[166, 258]]], ["camp_fork", "stones", 0, [[172, 250]]], ["camp", "wood_fork", 0, [[142, 246]]], ["stones", "wood_fork", 0, [[150, 236]]], ["wood_fork", "wood", 0, [[84, 238]]],
      ["stones", "stairs", 1, [[156, 222], [172, 202], [212, 184]]], ["cross", "river_fork", 0], ["river_fork", "tower", 0, [[290, 288]]], ["river_fork", "bridge", 0, [[296, 306]]],
      ["bridge", "cottage", 1, [[352, 344], [350, 372]]], ["stairs", "library", 1, [[272, 140], [288, 112]]],
    ],
    quests: ["gate", "bag", "letter", "endings"],
  },
  mogun: MOGUN,
  tenth: TENTH,
  isles: ISLES,
  knee: KNEE,
  fjord: FJORD,
  gill: GILL,
  steppe: STEPPE,
  fair: FAIR,
  omek: OMEK,
  skar: SKAR,
  umber: UMBER,
  russet: RUSSET,
  harrow: HARROW,
  kasumine: KASUMINE,
  ommery: OMMERY,
  haldrun: HALDRUN,
  ozmerell: OZMERELL,
  ombrel: OMBREL,
  tarrow: TARROW,
  orrow: ORROW,
};

export const QUESTS = {
  ...MOGUN_QUESTS,
  ...TENTH_QUESTS,
  ...ISLES_QUESTS,
  ...KNEE_QUESTS,
  ...FJORD_QUESTS,
  ...GILL_QUESTS,
  ...STEPPE_QUESTS,
  ...FAIR_QUESTS,
  ...OMEK_QUESTS,
  ...SKAR_QUESTS,
  ...UMBER_QUESTS,
  ...RUSSET_QUESTS,
  ...HARROW_QUESTS,
  ...KASUMINE_QUESTS,
  ...OMMERY_QUESTS,
  ...HALDRUN_QUESTS,
  ...OZMERELL_QUESTS,
  ...OMBREL_QUESTS,
  ...TARROW_QUESTS,
  ...ORROW_QUESTS,
  gate: {
    code: "M00-1", bestAt: 5, title: "Nobody Leaves After Dark", kind: "Search", minutes: 10,
    about: "Tobias Reed, the postman of Vell, is missing. Find out where he went.",
    intro: [`Hunter,

Tobias Reed has been our postman for twenty years, and he has never been late. On Monday he went out of the East Gate with a bag full of letters. He was going to come back on Tuesday. It is Friday now, and nobody has seen him.

There is something else. Since that day, every letter that arrives in Vell has lost its last line. We don't know why.

I need somebody to go out, look for signs of him and tell me what happened. It won't be easy to leave: Captain Brannoc closes the East Gate when it gets dark.

Come and see me in the Outer Ward before you go. I have written down everything we know.`,
      `Hunter,

I am Marlow, the clerk of the Hunters' Guild here in the town of Vell. When somebody is in trouble, I write it down and I send a hunter.

Today it is Tobias Reed, our postman. For twenty years he has carried our letters, and he has never been late. On Monday he left through the East Gate, the road out of town, with a bag full of letters. He should have come back on Tuesday. It is Friday now, and nobody has seen him.

There is something strange too. Since that day, every letter that arrives in Vell is missing its last line, and we don't know why.

I need you to go out, look for any sign of him and find out what happened. Leaving won't be easy, because Captain Brannoc, who guards the East Gate, closes it when it gets dark.

Before you go, come and see me in the Outer Ward, just outside the town walls. I have written down everything we know.`,
          `Hunter,

Tobias Reed has been delivering our post for twenty years and has never once been late. On Monday he left by the East Gate with a full bag, expecting to be back the next day. It is now Friday, and nobody has seen or heard from him.

There is something else. Since the day he left, not one letter has reached Vell with its last line in place. Whether the two things are connected, I couldn't say.

I need somebody to go out there, look for any trace of him and find out what happened. Getting out may be the first problem, as Captain Brannoc has been shutting the East Gate at nightfall.

Come and see me in the Outer Ward before you set off. I've written up what little we know.`],
    steps: [
      { type: "read", at: "town", npc: MARLOW, go: "Read Marlow's notice in the Outer Ward",
        text: [`Marlow gives you a sheet of paper. “Please read all of it,” she says.

“MISSING: Tobias Reed, the postman of Vell. He left on Monday with a full bag. He was going to come back on Tuesday. Today is Friday. Since Monday, every letter that arrives in Vell has no last line. The Guild pays the hunter who finds the postman. The Guild does not pay for the letters.”`,
        `Marlow slides a notice across her table and keeps one finger on it. “Please read all of it,” she says. “People never read to the end.”

“MISSING: Tobias Reed, the postman of Vell. He was last seen on Monday, leaving through the East Gate with a full bag, and he was expected back the next day. Since then, every letter that has arrived in the town has been missing its last line. The Guild will pay the hunter who brings the postman home. The Guild will not pay for any letters that hunters find.”`,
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
          "“Stop right there. It's nearly dark, and after dark nobody leaves this town. Three people have gone out this month and haven't come back. So unless you have a very good reason, go home to bed.”",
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
          "The captain looks at you for a long time. Then he nods to his guards, and they open the gate just wide enough for one person. “Be back before breakfast,” says Brannoc. He writes your name in a thick book. There are three names above yours, and none of them has been crossed out.",
          "The captain studies you for a long moment, then nods to the guards. The gate opens just wide enough for one person. “Before breakfast,” says Brannoc, writing your name in a very thick book. There are three names above it, and none of them has been crossed out."],
        fail: "“No,” says Brannoc. “Come back when you have something better to say.”" },
      { type: "fight", at: "cross", foes: [["If-Goblin", "goblin", "fierce"]], go: "Follow the road to the Broken Signpost", text: "Somebody is pulling letters off the signpost and eating them. It has already finished the name of the next town. “If you had come earlier,” it says with its mouth full, “I would have shared.”", won: "The goblin drops three letters: a B, a D and an E. Behind the sign there are footprints, and they go to the Watchtower." },
      { type: "read", at: "tower", title: "The watchman's book", prop: "ui_read", go: "Follow the footprints to the Watchtower",
        text: [`There is an open book on the table at the top. The ink is still wet.

“Monday, seven o'clock. The postman passed. He was running. He had no bag.
Monday, eight o'clock. A man passed with the postman's bag. He was not running. He was singing.
Tuesday. A tall person in a white coat passed. The coat made a noise, like paper. After that I couldn't finish my`,
        `There is an open book on a table at the top of the tower. The watchman, who used to write down everyone that passed, has gone, but the ink of his last lines is still wet.

“Monday, seven o'clock. The postman went past. He was running as if something was chasing him, and he had no bag.
Monday, eight o'clock. A different man went past, carrying the postman's bag. He was in no hurry, and he was singing.
Tuesday. Someone very tall went past, in a white coat that made a noise like paper. I wanted to call out, but I found that I couldn't finish my`,
          `The book on the table is open at this week. The ink on the last line has not dried yet.

“Monday, seven. The postman went by as though the road were on fire. No bag.
Monday, eight. Somebody else went by with the bag, in no hurry at all, singing. If he'd come by it honestly, I'll eat my lantern.
Tuesday. Someone very tall, in a white coat that rustled like paper. I would have called out, but I found I couldn't get to the end of my`],
        question: "What happened to the bag?",
        choices: [
          { text: "Another man had it after the postman lost it.", ok: true, result: "The postman ran past without it, and an hour later a stranger walked past with it, singing. A man like that will try to sell it. You take the news back to Captain Brannoc, before breakfast, as you promised." },
          { text: "The postman still had it when he passed.", ok: false, result: "“No bag”, says the book. The stranger who came an hour later had it, and he was singing. A man like that will try to sell it. You take the news back to Captain Brannoc." },
          { text: "The person in the white coat took it.", ok: false, result: "That one came on Tuesday. The bag went by on Monday, with a man who was singing. A man like that will try to sell it. You take the news back to Captain Brannoc." },
        ] },
    ],
    reward: { xp: 60, shards: 3, items: ["potion"], best: ["scroll"] },
  },

  bag: {
    code: "M00-2", bestAt: 4, title: "A Fair Price", kind: "Trade", minutes: 12, after: ["gate"],
    about: "Get the postman's bag back, and find out where he lost it.",
    intro: [`Hunter,

We are still looking for Tobias, our postman. This is what we know: he was seen on the road on Monday night. He was running, and he didn't have his bag. An hour later, a stranger walked along the same road with it.

Now the bag has appeared. Silas Quill, a merchant, is selling it at the Crossroads Market. He says that he paid for it, and he wants a lot of money.

Talk to him and get the bag for a fair price. Then look inside, and find out who sold it to him. If we learn where Tobias lost it, we will know where to look next.

Silas loves to haggle. Don't accept his first price.`,
      `Hunter,

We are still looking for Tobias, our postman. This is what we know so far. He was seen on the road on Monday night. He was running, and he no longer had his bag. An hour later, a stranger walked down the same road carrying it.

Now the bag has turned up. A travelling merchant called Silas Quill has put it on his stall at the Crossroads Market. He says that he paid for it, and he is asking far too much money.

Talk to him and buy the bag for a fair price. Then look inside, and find out who sold it to him. If we learn where Tobias lost it, we will know where to look next.

Be careful, because Silas loves bargaining. Never accept his first price.`,
          `Hunter,

We're still looking for Tobias, our postman. What we know so far is this: he was seen on the road on Monday night, running, without his bag. An hour later a stranger strolled down the same road carrying it.

The bag has now turned up. A merchant called Silas Quill has it on his stall at the Crossroads Market. He swears he came by it honestly, and he is asking a ridiculous price.

Get it off him for something reasonable. Then see what's inside, and find out who sold it to him in the first place. Once we know where Tobias lost it, we'll know where to look next.

One word of advice: Silas lives for a good haggle. Never take his first price.`],
    steps: [
      { type: "talk", at: "market", npc: QUILL, go: "Haggle with Silas Quill for the postman's bag at the Crossroads Market", price: 12, lowest: 3,
        scene: "At a market stall at night. The player has recognised the missing postman's bag on the stall and wants to buy it. The asking price is 12 rune shards. The merchant never gives it away for free.",
        open: ["“Good evening, my friend! You like this bag? It is a beautiful bag. A real postman's bag! For you, only twelve shards.”",
          "“Ah, a customer with good taste! You've noticed the bag. It's a real postman's bag, made of leather, hardly used, and there are still a few letters inside, which you can have for free. I couldn't possibly sell it for less than twelve shards.”",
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
          "“You bargain very hard,” says Silas with a sigh, although he doesn't look sad at all. You take the bag. It is strange: there are only a few letters in it, but it feels very heavy.",
          "“You drive a hard bargain,” sighs Silas, who does not look sad at all. You take the bag. For something with only a few letters in it, it is oddly heavy."],
        fail: "“Twelve shards,” says Silas, polishing the buckle. “I can wait all night. Can you?”" },
      { type: "choose", at: "market", save: "side", go: "Decide who gets the letter in the bag", npc: { name: "Elsie Reed", sprite: "npc_scholar" },
        text: [`There is one letter in the bag without a stamp. The postman wrote it. A young woman runs to you.

“I'm Elsie Reed. Tobias is my father! Please give me that letter. It is for our family.”

But there is a note from Marlow in your pocket: “Bring me all papers. The Guild needs them to find him.”`,
        `At the bottom of the bag you find one letter without a stamp. It is written in the postman's own handwriting. Before you can open it, a young woman pushes through the crowd.

“I'm Elsie Reed, and Tobias is my father,” she says, out of breath. “That's his writing. Whatever it says, he wrote it for our family, not for a drawer at the Guild.”

Then you remember what Marlow told you before you left: “Bring every piece of paper to me first. If we had had the last hunter's notes, we might have found that hunter.”`,
          `At the bottom of the bag there is one letter without a stamp, in the postman's own handwriting. Before you can open it, a young woman pushes through the crowd.

“I'm Elsie Reed. Tobias is my father.” She is out of breath. “That's his writing. Whatever it says, he meant it for us, not for a drawer in the Guild.”

You remember what Marlow told you before you left: “Anything on paper comes to me first. If we'd had the last hunter's notes, we might have found the last hunter.”`],
        question: "Who gets the letter?",
        choices: [
          { id: "daughter", text: "Give it to Elsie.", result: "She holds it with both hands. “Thank you. I'll read it by the fire at the camp. Come and find me there.” Then she gives you her father's lucky amulet.", gift: { items: ["amulet"] } },
          { id: "guild", text: "Take it to Marlow.", result: "Elsie says nothing, which is worse than shouting. In Vell, the Guild pays you at once and gives you a shield for the road. “Come to my desk,” says Marlow. “I'm already reading it.”", gift: { shards: 8, items: ["aegis"] } },
        ] },
      { type: "fight", at: "bridge", foes: [["The Singing Thief", "tomb_robber", "fierce"]], go: "Find the man who sold the bag. Silas last saw him at the Old Bridge", text: "You hear him before you see him. He is sitting on the wall of the bridge, singing and counting shards. When he sees the bag on your shoulder, he stops doing both.", won: "He jumps into the river, which is quieter than he is. One of his papers stays behind, under a stone." },
      { type: "read", at: "bridge", title: "The thief's paper", prop: "ui_read", go: "Read the paper he left behind",
        text: [`“Things I found: one bag. It was on a branch in the pine wood. I did not steal it. Nobody was holding it!
I wanted to read the letters, but I stopped. Every letter ends in the middle. Then the trees started to read them to me, and they stopped in the middle too.
I sold the bag the next day. I don't want to go back there.”`,
        `The man who sold the bag has left one of his papers behind.

“List of things that I have found (FOUND, not stolen): one postman's bag, hanging from a branch in the pine wood. Nobody was holding it, so I took it.
I wanted to read the letters, but none of them has an ending. When I started to read them aloud, the trees joined in, and they stopped exactly where I did. I sold the bag the next morning. I will never go back to that wood.”`,
          `“List of things found (FOUND, not stolen): one postman's bag, hanging from a branch among the pines. If it had been anybody's, somebody would have been holding it.
I'd meant to go through the letters, only not one of them has an ending. And when I read them out loud, the trees joined in, and stopped exactly where I did. I got rid of the thing first thing in the morning. They couldn't pay me to spend another night there.”`],
        question: "Where was the bag before the thief found it?",
        choices: [
          { text: "In a tree in the pine wood.", ok: true, result: "On a branch, as if somebody had hung it there on purpose. The Whispering Pines are on the other side of the road." },
          { text: "On Silas's stall.", ok: false, result: "That came later. He found it on a branch in the pines and sold it the next day. The Whispering Pines are on the other side of the road." },
          { text: "In the river.", ok: false, result: "Only the thief is in the river. The bag was on a branch in the pine wood. The Whispering Pines are on the other side of the road." },
        ] },
      { type: "trial", at: "wood", of: 4, need: 3, npc: { name: "The Whispering Pines", sprite: "lantern" }, go: "Look for the branch in the Whispering Pines",
        text: "The trees say the beginning of a sentence, and wait. They have been waiting since Monday. If you give them the right ending, they move their branches and let you see a little more.",
        won: "The last tree sighs, and a branch comes down with something on it: a postman's cap, and under the cap, scratched into the wood, “I am not lost”. The rest is missing, of course. But it is something to take home.",
        lost: "The trees repeat your answer to each other, and laugh with their leaves. Then they start again from the beginning." },
    ],
    reward: { xp: 60, shards: 2, items: ["scroll"], best: ["potion"] },
  },

  letter: {
    code: "M00-3", title: "The Letter Without an End", kind: "Rescue", minutes: 12, after: ["bag"],
    about: "Work out where Tobias is hiding, find him and bring him home.",
    intro: [`Hunter,

Thanks to you, we have the postman's bag. And there was good news inside it: a letter that Tobias wrote himself. He is alive! But he is not coming home, because something is following him, and he is afraid.

He doesn't say where he is. He only describes the place, and the last line of the letter is missing, like all the others. So you will have to be clever: read his words carefully, look at the map and decide which place he is talking about.

When you find him, be kind. He has been alone for days. He won't come with you if he doesn't trust you.`,
      `Hunter,

Thanks to you, we have the postman's bag, and there was good news inside it: a letter that Tobias wrote himself. He is alive! However, he is not coming home, because something is following him, and he is afraid that it will follow him to Vell.

He doesn't say where he is. He only describes the place, without saying its name, and the last line of the letter is missing, like all the others. So you will have to read his words carefully, look at the map and work out which place he means.

When you find him, be gentle. He has been alone for days, and he won't go anywhere with someone he doesn't trust.`,
          `Hunter,

Thanks to you we have the postman's bag, and with it some good news: there was a letter inside in Tobias's own hand. He's alive. He is also staying away on purpose, since something is following him and he'd rather it didn't follow him here.

He doesn't say where he is. He describes the place without naming it, and the last line, needless to say, is missing. You'll have to read between the lines he did leave us, compare them with the map and work out which spot he means.

When you do find him, go gently. He has been on his own for days, and he won't take a step with anyone he doesn't trust.`],
    steps: [
      { type: "clue", by: {
        daughter: { at: "camp", target: "cottage", go: "Meet Elsie at the Travellers' Camp", npc: { name: "Elsie Reed", sprite: "npc_scholar" },
          text: [`Elsie reads her father's letter to you:

“Dear Elsie, I am not lost. I am hiding. I can't come to Vell, because the thing that follows me would follow me to you. I cross the water every night, when it is quiet. Do you remember where I taught you to read? I sleep there now, behind the red letter box. Please don't”

“It stops there,” says Elsie. “We moved to Vell when I was seven. I don't know where he means!”`,
          `Elsie reads her father's letter aloud:

“Dear Elsie, I am not lost. I am hiding, because the thing that is following me would follow me to you. I cross the water every night, when the river is quiet. I have gone back to the house where you learned to read, before we could afford to live inside the town walls. I sleep there now, behind the red letter box. Whatever you do, don't”

“It stops there,” says Elsie. “We moved into Vell when I was seven. Before that… I was so small. Where can he be?”`,
          `Elsie reads the letter aloud, twice:

“Dear Elsie, I'm not lost, whatever they tell you. I'm keeping away on purpose, since whatever is following me would only follow me home. I wait until the river goes quiet and then I cross. I've gone back to where you learnt your letters, long before we could afford to live inside the walls. Nobody would think of looking there; I hardly did myself. Whatever you do, don't”

“And that's all,” says Elsie. “We moved to Vell when I was seven. Before that… I was so small. Where can he be?”`],
          solved: "A light goes out behind the window. Somebody is in the house where Elsie learnt to read.", miss: "There is no sign of the postman here. Read the letter again: he crosses the water, and he has gone back to an old home." },
        guild: { at: "town", target: "tower", go: "Go through the postman's papers with Marlow in the Outer Ward", npc: MARLOW,
          text: [`Marlow reads the postman's notes:

“Monday: I was at the bridge, but I heard steps behind me. I did not stay. Tuesday: the camp is full of people, and I don't want them to be in danger. Wednesday: I found a high place. From here I can see the road and the river, and nobody can come up without a noise. I will stay here until”

“Until what?” says Marlow. “He never says. But we know enough.”`,
          `Marlow has put the postman's notes in the right order, and she reads them to you:

“Monday. I wanted to sleep near the bridge, but I heard footsteps behind me, and they stopped whenever I stopped. Tuesday. The camp would have been warmer, but I couldn't bring this thing near other people. Wednesday. At last I have found a good place. From up here I can see both the road and the river, and nobody can climb the stairs without making a noise. I am not moving from here until”

“Until what?” says Marlow. “He never says. Still, he has told us more than he meant to.”`,
          `Marlow has put the postman's notes in order:

“Monday. Meant to spend the night by the bridge, but there were footsteps behind me that stopped whenever I did. Tuesday. The camp would have been warmer; I couldn't bring this thing among people, though. Wednesday. Found somewhere at last. I can see both the road and the river, and I'd hear anyone long before they reached me, given the state of the stairs. I'm not moving from here until”

“Until,” repeats Marlow. “How very like him. Still, he's told us more than he meant to.”`],
          solved: "Above you, something moves. A thin voice says: “Who's there? Don't come any…”", miss: "There is no sign of the postman here. Read the notes again: he needs to see the road and the river, and to hear people on the stairs." },
      } },
      { type: "talk", npc: TOBIAS, go: "Talk to the postman",
        by: { daughter: { at: "cottage" }, guild: { at: "tower" } },
        scene: "The player has found Tobias Reed hiding. He is frightened and half transparent. The player wants to know what happened and to bring him home to Vell. His daughter Elsie is waiting for him.",
        open: ["“Who are you? Please, don't come near me. It took my words. Every time I try to say something, I…” He stops and looks at the floor.",
          "“You shouldn't have come. It will have heard you. It takes the ends of things, you see. First it took the ends of the letters, and then I began to… I can't even…” The postman looks at his own hand. You can see the wall through it.",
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
          "“Take me home,” says Tobias, and he looks surprised, because it is the first sentence that he has finished since Monday. Some colour comes back into his hands. He puts a key made of folded paper into yours. “The one who takes the endings is a judge called Lord Hadnot. He lives under the ruined library, and he keeps every last line that he has ever taken.”",
          "“Take me home,” says Tobias, and looks surprised: it is the first sentence he has finished since Monday. There is a little more colour in his hands. He presses a key made of folded paper into yours. “He's under the library, in the crypt. Lord Hadnot. He keeps every last line he has ever taken. If anybody could make him listen to one…”"],
        fail: "Tobias steps back until you can hardly see him. “I'm sorry. I can't… I don't know if I can trust…”" },
      { type: "fight", at: "gate", foes: [["The Follower", "silent_spectre", "armoured"]], go: "Take Tobias home through the East Gate", text: "Ten steps from the gate, Tobias stops. “It's behind us, isn't it?” It is. It has no mouth, and it is holding a pair of scissors.", won: "It falls into small white pieces, like a letter that somebody has torn up. Tobias picks one up and reads it. “It's mine,” he says. “It's the end of a sentence.”" },
    ],
    reward: { xp: 100, shards: 5, items: ["potion"], gear: "rare", best: ["amulet"], boon: { daughter: "voice", guild: "insight" } },
    epilogue: { daughter: "Elsie is waiting at the gate. Nobody says anything for a while, and for once it is not because the words are missing.", guild: "Marlow writes “FOUND” in the big book. Then she shuts the Guild Hall early, for the first time in eleven years, and walks the postman home." },
  },

  endings: {
    code: "M00-4", bestAt: 5, title: "Forty Last Lines", kind: "Delivery", minutes: 14, after: ["letter"],
    about: "Find the forty missing last lines and bring them back to Vell.",
    intro: [`Hunter,

Tobias is home, and now I have his letters: forty of them. I can't send them to anybody. Every one has lost its last line.

It sounds like a small problem, but it isn't. One letter says “The doctor thinks that you”, and then nothing. Another says “I will marry you if”. Forty people are waiting to know how their letters end.

Tobias says that the lines were not lost. Somebody took them, and still has them. So this is your job: find out where the lines are, and bring them back.

I have looked at the letters very carefully, and I have found something strange on the paper. Come and see me in the Outer Ward, and I will show you where to start.`,
      `Hunter,

Tobias is home, and now his forty letters are lying on my floor. I can't deliver a single one of them, because every one is missing its last line.

That may sound like a small problem, but it isn't. One letter stops at “The doctor thinks that you”. Another says “I will marry you if”, and then nothing. Forty people are waiting to know how their letters end.

According to Tobias, the lines were not lost. Somebody took them and has kept them. Your job is to find out where they are and bring them back.

I have examined the paper very carefully, and I have noticed something odd about it. Come and see me in the Outer Ward, and I will show you where to start.`,
          `Hunter,

Tobias is home, and his forty letters are on my floor. I can't deliver a single one of them, because every last line is missing.

That may sound like a small matter. It isn't. One letter breaks off at “The doctor is convinced that you”. Another says “I'll marry you, provided that”. There are forty people out there waiting to hear how their letters end.

According to Tobias, the lines weren't lost. They were taken, and whoever took them has kept them. Your job is to find out where they are and bring them back.

I've been over the letters with a magnifying glass, and there is something odd about the paper. Come and see me in the Outer Ward and I'll show you where I think you should start.`],
    steps: [
      { type: "read", at: "town", npc: MARLOW, go: "Ask Marlow where to look for the missing lines, in the Outer Ward",
        text: [`Marlow has put the forty letters on the floor. Every one of them has lost its last line.

“Tobias told us who has the lines,” she says. “It is Lord Hadnot, the judge, and he keeps them in the ruined library. But he never comes out, so somebody must cut the letters for him. Look: there is white dust on the paper. We have no white stone in Vell, but there are three white stones on the road to the library. I think his helper works there.

Go to the Three Stones first. Then go on to the library and find our forty lines.”`,
        `Marlow has laid the forty letters out on the floor. Not one of them has its last line.

“We know who has the lines,” she says. “It is Lord Hadnot, the judge, and he keeps them in the ruined library. But the judge hasn't left that building for years, so somebody else must be cutting the letters for him. Now look at the edge of the paper. There is white dust on it, and there is no white stone anywhere in Vell. However, there are three big white stones beside the road to the library. I think that his helper works there.

So go to the Three Stones first, and then to the library.”`,
          `Marlow has laid the forty letters out on the floor. Not one of them still has its last line.

“We know who's got them,” she says. “Lord Hadnot, the judge, if Tobias is right, and he keeps them up in the ruined library. What I'd like to know is who does the cutting, since the judge hasn't set foot outside in years. Now, look at the edge of the paper. That dust is white, and there's no white stone anywhere in Vell. There are three of them by the library road, though. I'd bet my pension that's where his helper works.

So: the Three Stones first, and after that the library. I want forty letters with forty last lines.”`],
        question: "Why does Marlow send you to the Three Stones first?",
        choices: [
          { text: "Because of the white dust on the letters.", ok: true, result: "There is no white stone in Vell, so the letters were cut somewhere else. Marlow gives you all forty of them. “Stones first, then the library,” she says." },
          { text: "Because the judge lives there.", ok: false, result: "The judge lives in the library. It is his helper who works at the stones: the dust on the letters is white, like them. Marlow gives you the forty letters. “Stones first, then the library,” she says." },
          { text: "Because the missing lines are kept there.", ok: false, result: "The lines are kept in the library. The clue is the white dust: the letters were cut at the stones. Marlow gives you the forty letters. “Stones first, then the library,” she says." },
        ] },
      { type: "fight", at: "stones", foes: [["Ghoul of Regret", "ghoul", "leech"]], go: "Look for the judge's helper at the Three Stones", text: "Marlow was right. A ghoul is sitting on the third stone with a letter. It folds the paper, licks the edge, and the last line falls into its hand. Then it sees the forty letters in your bag, and stands up.", won: "The ghoul is dead, but its box is empty: it has already taken your forty lines to the judge. Its white footprints go up the Long Stairs, to the library." },
      { type: "trial", at: "stairs", of: 5, need: 3, npc: { name: "The Long Stairs", sprite: "mural" }, go: "Climb the Long Stairs to the library",
        text: "There is a question carved on every step. If you answer it well, the step stays under your feet. If you don't, the step disappears.",
        won: "The last step holds, and you are at the top of the hill. In front of you is the door of the library. A very old man is sitting next to it, on a very small chair.",
        lost: "The step disappears under your feet, and you slide all the way down to the bottom. You can try again." },
      { type: "talk", at: "library", npc: PELL, go: "Get past the doorkeeper of the Ruined Library",
        scene: "At the door of the ruined library. The player carries forty letters whose last lines were stolen, and wants to go in and get the last lines back. Pell must decide whether to open the door.",
        open: ["“Good evening,” says the old man. “I am Pell. I look after the door. I can only open it for people who finish their sentences. So: what do you want?”",
          "“Good evening,” says the old man, without getting up. “I am Pell, and I look after this door. My orders are to let nobody in unless they can tell me three things: what they want, why they want it, and what they are going to do afterwards. You would be surprised how few people can manage all three.”",
          "“Good evening,” says the old man, without getting up. “Pell. I look after the door. My instructions are to admit nobody who can't tell me what they want, why they want it, and what they propose to do afterwards. You'd be surprised how few people manage all three.”"],
        goals: [
          { id: "want", text: "Say what you want", rule: "The player has clearly said what they want: to go in, to get the last lines, or to finish the letters." },
          { id: "reason", text: "Explain why it matters", rule: "The player has given a reason why the letters or the last lines are important to somebody." },
          { id: "after", text: "Say what you will do afterwards", rule: "The player has said what they will do after getting the last lines, for example deliver the letters, come back, or help Pell." },
        ],
        script: [
          { say: ["“So. What do you want?”", "“Let's begin with the easy one. What do you want?”",
          "“Let us begin with the easy one. What do you want?”"], options: {
            easy: [
              { text: "“I want to find the last lines of these letters.”", ok: true, why: "“Want to” + base verb. Short, clear and finished." },
              { text: "“I want find the last lines.”", ok: false, why: "“Want” needs “to”: “I want to find…”" },
              { text: "“I want that you open the door.”", ok: false, why: "“Want” + person + “to”: “I want you to open the door.”" }],
            mid: [
              { text: "“I'd like to get back the last lines of these letters.”", ok: true, why: "“I'd like to” is a polite way to say what you want." },
              { text: "“I'd like getting back the last lines of these letters.”", ok: false, why: "After “would like” we use “to” + verb: “I'd like to get back”." },
              { text: "“I want that you give me the last lines of these letters.”", ok: false, why: "“Want” is followed by a person and “to”: “I want you to give me”." }],
            full: [
              { text: "“I'd like you to let me in, so that I can finish these letters.”", ok: true, why: "“I'd like you to…” is polite, and “so that I can” gives the purpose." },
              { text: "“I'd like that you let me in for finishing these letters.”", ok: false, why: "“I'd like you to let me in”, and for a purpose use “to finish” or “so that I can finish”." },
              { text: "“I'm interested to enter in the library.”", ok: false, why: "“Interested in entering”, and “enter” takes no preposition: “enter the library”." }] } },
          { say: ["“Letters! And why are they important?”", "“Letters! I used to get letters. And why are these ones so important?”",
          "“Letters. I used to get letters. And what makes these so important?”"], options: {
            easy: [
              { text: "“Because forty people are waiting for them.”", ok: true, why: "“People” is plural, so “are”, and “wait” takes “for”." },
              { text: "“Because forty people is waiting them.”", ok: false, why: "“People are”, and “wait for”: “forty people are waiting for them”." },
              { text: "“Because are important.”", ok: false, why: "English needs a subject: “Because they are important.” And it is not much of a reason." }],
            mid: [
              { text: "“Because forty people have been waiting for them all week.”", ok: true, why: "“Have been waiting” is for something that started before and still continues." },
              { text: "“Because forty people are waiting them since Monday.”", ok: false, why: "It is “wait for”, and with “since” we say “have been waiting”." },
              { text: "“Because forty people wait for them since a week.”", ok: false, why: "For a period of time we use “for”: “have been waiting for a week”." }],
            full: [
              { text: "“One of them ends at ‘I have always loved’, and nobody knows whom.”", ok: true, why: "A concrete example is worth ten adjectives, and “whom” is the object of “loved”." },
              { text: "“Because without the last line they have no sense.”", ok: false, why: "“No tener sentido” is “make no sense”: “they make no sense”." },
              { text: "“Because it depends of them the happiness of many people.”", ok: false, why: "“Depend on”, and the subject goes first: “many people's happiness depends on them”." }] } },
          { say: ["“Oh dear. And what will you do after that?”", "“Oh dear, oh dear. And when you have the lines, what will you do then?”",
          "“Oh dear, oh dear. And once you have them, what then?”"], options: {
            easy: [
              { text: "“I'll take every letter to the right person.”", ok: true, why: "“Will” for a promise, and “take… to” for a delivery." },
              { text: "“I will to give the letters.”", ok: false, why: "“Will” goes without “to”: “I will give the letters to the people.”" },
              { text: "“I go home and I sleep.”", ok: false, why: "For a decision you are making now, use “will”: “I'll go home”. And Pell hoped for something better." }],
            mid: [
              { text: "“As soon as I have them, I'll take every letter to its owner.”", ok: true, why: "After “as soon as” we use the present, even for the future." },
              { text: "“As soon as I will have them, I'll take every letter to its owner.”", ok: false, why: "Don't use “will” after “as soon as”: “as soon as I have them”." },
              { text: "“As soon as I have them, I'm taking every letter to their owners yesterday.”", ok: false, why: "“Yesterday” is the past, but you are talking about the future: “I'll take”." }],
            full: [
              { text: "“By tomorrow evening, all forty will have been delivered.”", ok: true, why: "Future perfect passive with “by”: the job will be finished before that moment." },
              { text: "“Until tomorrow evening I will have delivered all of them.”", ok: false, why: "For a deadline use “by”, not “until”: “By tomorrow evening I will have delivered them all.”" },
              { text: "“As soon as I will have them, I'll deliver them.”", ok: false, why: "No “will” after “as soon as”: “As soon as I have them, I'll deliver them.”" }] } },
        ],
        end: ["Pell takes out a key as long as his arm. “Three questions, three whole sentences,” he says. “Do you know how long I have waited for that?” The door opens. Behind it, on the floor, in very neat lines, there are hundreds of small strips of paper: all the last lines that the judge has stolen.",
          "Pell takes out a key as long as his arm. “Three questions and three complete sentences,” he says, and he has to blow his nose. “You have no idea how long I have waited for that.” He opens the door. Behind it, on the floor, there are hundreds of thin strips of paper in neat rows: every last line that the judge has ever stolen.",
          "Pell produces a key as long as his forearm. “Three questions and three complete sentences,” he says, and has to blow his nose. “You have no idea.” Behind the door, laid out on the floor in perfect rows, are hundreds upon hundreds of narrow strips of paper: every last line the judge has ever stolen."],
        fail: "“I'm so sorry,” says Pell, and he does look sorry. “I'm afraid I didn't hear the end of that.”" },
      { type: "choose", at: "library", save: "strips", go: "Find the forty last lines in the library", title: "The last lines", prop: "ui_read",
        text: [`Every strip of paper is the last line of a letter. You look for yours all night, and you find thirty-nine.

The last letter is from Tobias, the postman, to his daughter Elsie. It ends with the words “Please don't”. Everybody was afraid of what came next. Now you find the missing line:

“tell your mother that I sold the piano.”

So that was his terrible secret. Elsie hasn't seen this line yet.`,
        `Each strip of paper is the last line of somebody's letter. It takes you most of the night to match thirty-nine of them with your letters.

The fortieth letter is the one that Tobias, the postman, wrote to his daughter Elsie. It stops at “Whatever you do, don't”, and everybody in Vell has been afraid of what comes next. At last you find the missing line:

“let your mother find out that I have sold the piano.”

So that was the terrible secret. Elsie hasn't seen this line yet.`,
          `Every strip of paper is the last line of somebody's letter. It takes you most of the night to match thirty-nine of them to yours.

The fortieth letter is the one Tobias, the postman, wrote to his daughter Elsie. It breaks off at “Whatever you do, don't”, and everybody in Vell has feared the worst. And here, at last, is how it goes on:

“let your mother find out that I've sold the piano.”

So much for the terrible secret. Elsie, of course, hasn't seen this line yet.`],
        question: "What do you do with the last line of Tobias's letter?",
        choices: [
          { id: "whole", text: "Put it back in the letter, so that Elsie can read it all.", result: "Elsie reads it and laughs until she cries. She has known about the piano for a year. Tobias goes very red, and gives you his second-best amulet.", gift: { items: ["amulet"] } },
          { id: "kept", text: "Give it to Tobias in private, and let him decide.", result: "He folds it twice and puts it in his pocket. “Thank you,” he says. “I'll tell them myself.” The next morning there is a small bag of shards under your door.", gift: { shards: 6 } },
        ] },
    ],
    epilogueOn: "strips",
    epilogue: { whole: "The next morning Tobias delivers forty letters, and every one of them has its last line. The judge is still under the library, but he has forty lines fewer.", kept: "The next morning Tobias delivers thirty-nine letters with their last lines, and reads the other one to his family himself. The judge is still under the library, but he has forty lines fewer." },
    reward: { xp: 150, shards: 8, items: ["potion", "scroll"], gear: "rare", best: ["amulet"] },
  },
};

// Sucesos de los puntos que cambian cada día. Acertar da el premio; fallar cuesta algo de vida.
export const EVENTS = [
  { title: "A polite skeleton", npc: "skelet", prize: { items: ["scroll"] },
    text: ["A skeleton sits on a stone. “Excuse me,” it says. “Would you mind if I came with you for a minute?” You are happy to walk with it.",
      "A skeleton is sitting on a stone, holding its hat on its knees. “Excuse me,” it says. “Would you mind if I walked with you as far as the next bend?” You are happy to have company.",
          "A skeleton is sitting on a stone with its hat on its knees. “I don't suppose you'd mind if I walked with you as far as the bend?” it says. You have no objection at all."],
    question: "What do you answer?",
    choices: [{ text: "“Not at all!”", ok: true, result: "“Would you mind…?” asks if it is a problem. “Not at all” means it isn't. The skeleton walks with you and leaves you a scroll." },
      { text: "“Yes, of course!”", ok: false, result: "“Would you mind…?” means “Is it a problem for you?”, so “yes” sounds as if it were. The hurt skeleton throws its hat at you." },
      { text: "“I don't mind it to you.”", ok: false, result: "This is not English. To agree, say “Not at all” or “I don't mind”. The skeleton walks off, confused, and stands on your foot." }] },
  { title: "Two signs", prop: "door", prize: { items: ["potion"] },
    text: ["There are two doors in a wall. The first sign says: “Nobody has ever been hurt here.” The second sign says: “Hardly anybody comes back.”",
      "There is a wall across the path, with two doors in it. The sign on the first door says: “Nobody has ever complained after going through here.” The sign on the second one says: “Hardly anybody has been glad that they opened this door.”",
          "A wall crosses the path, with two doors in it. A sign on the first reads: “No one has yet had cause to complain.” On the second: “Hardly a visitor has failed to regret this door.”"],
    question: "Which door is safer?",
    choices: [{ text: "The first one.", ok: true, result: "“Hardly” means “almost not”, so the second door is bad for nearly everyone. Behind the first one you find a potion." },
      { text: "The second one.", ok: false, result: "“Hardly” means “almost not”: almost nobody has a good time behind that door. You come out quickly, with a scratch." },
      { text: "They are the same.", ok: false, result: "They are not: the second sign has “hardly”, which means “almost not”. While you think, a stone falls from the wall." }] },
  { title: "The cat's advice", npc: "npc_cat", prize: { shards: 3 },
    text: ["A black cat looks at you. “You can go left or right,” it says. “You don't have to go right. But you mustn't go left.”",
      "A black cat is watching you from a branch. “You don't have to take the path on the right,” it says. “You can simply turn back. But you mustn't take the path on the left.”",
          "A black cat watches you from a branch. “I needn't tell you to take the right-hand path,” it says. “You might simply turn back. The left one, though, is not to be taken under any circumstances.”"],
    question: "What does the cat say about the left path?",
    choices: [{ text: "It is forbidden.", ok: true, result: "“Mustn't” and “not to be taken” forbid something. “Don't have to” and “needn't” only say it is not necessary. The cat drops three shards at your feet." },
      { text: "It is not necessary, but you can take it.", ok: false, result: "That is the right path. The left one is forbidden: “mustn't”, “not to be taken”. You find out why, and run." },
      { text: "It is the best one.", ok: false, result: "The cat forbids it: “mustn't”, “not to be taken”. You find out why, and run." }] },
  { title: "Lost property", npc: "npc_witch", prize: { items: ["aegis"] },
    text: ["A witch is looking for something in the grass. “My son lent me his ring,” she says, “and now I can't find it!”",
      "A witch is on her knees in the wet grass, looking for something. “It isn't even mine,” she says. “My son lent me his ring for the evening, and I promised that I wouldn't take it off.”",
          "A witch is on her knees in the wet grass. “It isn't even mine,” she groans. “My son lent it to me for the evening, and I'd promised him I wouldn't take it off.” She means a ring."],
    question: "Whose ring is it?",
    choices: [{ text: "Her son's.", ok: true, result: "He lent it: he gave it for a time, so it is still his. You find it under a mushroom, and she draws a shield on your hand to thank you." },
      { text: "The witch's.", ok: false, result: "“Lend” means giving for a time. Her son lent it, so it is his. The witch loses her patience, and a small spark hits you." },
      { text: "Nobody's.", ok: false, result: "Her son lent it to her, so it is his. The witch loses her patience, and a small spark hits you." }] },
  { title: "A message on a tree", prop: "ui_read", prize: { shards: 3 },
    text: ["There is a paper on a tree: “I was here at six. I waited until eight. Then I put the shards under the big stone, not in the tree.”",
      "There is a note pinned to a tree: “I waited here from six o'clock until after eight. I wanted to leave the shards inside this tree, but something was already living there. So I have put them under the big stone instead.”",
          "A note is pinned to a tree: “Waited from six till gone eight. I had meant to leave the shards in the hollow of this tree, but it was already occupied, and not by anything I'd care to describe. Try the big stone instead.”"],
    question: "Where are the shards?",
    choices: [{ text: "Under or by the big stone.", ok: true, result: "You read to the end. Three shards are waiting for you there." },
      { text: "Inside the tree.", ok: false, result: "The note says they are not in the tree. Something in there bites your finger." },
      { text: "Whoever wrote it kept them.", ok: false, result: "No, the shards were left by the big stone. By the time you read it again, somebody else has found them, and you trip on a root." }] },
  { title: "The toll collector", npc: "goblin", prize: { items: ["potion"] },
    text: ["A goblin stops you. “You can pass if you pay, or if you tell me a word that means the same as ‘to look for’!”",
      "A goblin in home-made armour is standing in the middle of the road. “Two shards,” it says, “unless you can tell me another verb that means ‘to look for’. Nobody ever can,” it adds, rather sadly.",
          "A goblin with a home-made armour blocks the way. “Two shards, unless you can give me a single verb for ‘to look for’. Nobody ever can,” it adds, rather sadly."],
    question: "Which word do you say?",
    choices: [{ text: "“To seek.”", ok: true, result: "“To seek” is to look for something, as in “hide and seek”. The goblin is so happy to meet someone who knows it that you get a potion." },
      { text: "“To watch.”", ok: false, result: "“To watch” is to look at something for some time. The word is “to seek”. The goblin takes its payment by kicking you." },
      { text: "“To expect.”", ok: false, result: "“To expect” is to think that something will happen. The word is “to seek”. The goblin takes its payment by kicking you." }] },
];
/** Sucesos de cada zona; las que no tienen propios usan los de siempre. */
export const eventsOf = (zone) => ({ mogun: MOGUN_EVENTS, tenth: TENTH_EVENTS, isles: ISLES_EVENTS, knee: KNEE_EVENTS, fjord: FJORD_EVENTS, gill: GILL_EVENTS, steppe: STEPPE_EVENTS, fair: FAIR_EVENTS, omek: OMEK_EVENTS, skar: SKAR_EVENTS, umber: UMBER_EVENTS, russet: RUSSET_EVENTS, harrow: HARROW_EVENTS, kasumine: KASUMINE_EVENTS, ommery: OMMERY_EVENTS, haldrun: HALDRUN_EVENTS, ozmerell: OZMERELL_EVENTS, ombrel: OMBREL_EVENTS, tarrow: TARROW_EVENTS, orrow: ORROW_EVENTS })[zone] || EVENTS;
