// Zona 4: The Ailing Mangroves of Kneedeep (sin DOM). El formato está explicado en world-data.js.
// Un texto puede ser una frase o dos versiones: [fácil (A1-B1), completa (B2-C2)]. Las opciones escritas de las charlas también: { easy, full }.

const CORVIN = {
  name: "Corvin Sedge, apprentice healer", sprite: "npc_corvin",
  persona: "Young apprentice of the Menders' House in Kneedeep. Nervous, honest and very tired. His teacher, the healer Oda Thrush, disappeared from her bed three weeks ago. The sick people have the advice fever: on the first day they have a hot forehead and can't stop giving advice, on the third day they fall asleep and nobody can wake them. The fever began about forty days ago, when the tide stopped going out. The medicine needs three things: bark from a black pear tree, one milk leech and white clay. He has never left the village and is afraid of the swamp. He answers what he is asked.",
};
const POSY = { name: "Posy, the island nurse", sprite: "npc_posy" };
const SPROTT = { name: "Gideon Sprott, retired pilot", sprite: "npc_sprott" };
const WENNA = {
  name: "Wenna, one of the mudwives", sprite: "npc_clay",
  persona: "One of the witches who live by the Cold Kiln. Calm, slow and a little proud. Three weeks ago, at night, she saw Wil Hask the ferryman taking Oda Thrush north in his boat. Oda had her medical bag and was wearing slippers. She was not tied up: she looked angry, not afraid. They went towards Hush Island and the Shut Mouth, the way to the sea. Hask came back alone. Since then, every night, a low voice says that its stomach hurts. Her advice: look first in the empty tent on Hush Island, where Oda slept. She answers exactly what she is asked.",
};
const BLANKETS = {
  name: "Mother Tansy, who sells blankets", sprite: "npc_witch",
  persona: "She sells blankets and dry clothes from a raft. Cheerful, sharp and fond of a good argument. She has one thick wool blanket left and asks 8 rune shards for it. It has a small hole in one corner, which she does not mention. She lowers the price for a real reason, a clear offer, or a customer who is ready to leave. She never gives it away for free.",
};
const MABRY = {
  name: "Mabry Stokes, cook", sprite: "npc_mabry",
  persona: "Cook and owner of the Eel Smokehouse. Loud, offended and honest. Last night Judge Halda ate the same eel soup as everybody else, and then one cup of tea that nobody else had. Mabry made the tea, but Wil Hask the ferryman offered to carry it to the table. The judge fined Mabry last month for selling old eels, so everybody blames her. The judge takes drops for her back every night; the apprentice Corvin makes them. The judge was going to visit the Shut Mouth today. She answers exactly what she is asked, with complaints.",
};
const HASK = { name: "Wil Hask, ferryman", sprite: "npc_hask" };
const HALDA = { name: "Judge Halda Pruett", sprite: "npc_halda" };

// ---------------------------------------------------------------- semijefes y boss
export const CRACKLE = { name: "Mother Crackle", sprite: "boss_crackle", trait: "armoured" };
export const STRANGLEROOT = { name: "Old Strangleroot", sprite: "boss_strangleroot", trait: "tough" };
const POORLY = {
  name: "Lord Poorly, the Everlasting Patient", sprite: "boss_poorly", hp: 330, atk: 26,
  phases: [{ at: 1, shell: 0.55 }, { at: 0.67, flood: 0.08, text: "All its heads start to cough at the same time. A wave of black water comes out of the roots.", dry: "All its heads start to cough at the same time. A wave of black water comes out of the roots, but you are standing exactly where the old pilot told you to stand." }, { at: 0.34 }],
  floodText: "The black water throws you against the roots", stunText: "You hit it in the stomach. DONG! Every head looks down, surprised.",
  rage: { at: 0.34, topics: [], text: "“Nobody understands how ill I am!” cry all the heads together. It stops complaining. That is much worse." },
  finishers: ["“should” or “shouldn't”", "“if I were you”", "“had better” or “ought to”"],
  mood: { hask: { repay: { hp: 0.9 }, report: { atk: 0.9 } } },
};

const FOES = {
  croc: ["Mangrove Crocodile", "mangrove_croc", "fierce"], leech: ["Giant Bloodleech", "bloodleech", "leech"], bog: ["Bog Body", "bog_body", "tough"], mudwife: ["Mudwife", "mudwife"],
  viper: ["Mangrove Viper", "mangrove_viper", "fierce"], hag: ["Greenteeth Hag", "greenteeth", "leech"], bunyip: ["Bunyip", "bunyip", "tough"], mosquito: ["Fever Mosquito", "fever_mosquito", "leech"],
  doctor: ["Renegade Plague Doctor", "plague_doctor"], troll: ["Swamp Troll", "swamp_troll", "tough"],
};
const { croc, leech, bog, mudwife, viper, hag, bunyip, mosquito, doctor, troll } = FOES;

export const KNEE = {
  name: "The Ailing Mangroves of Kneedeep", dungeon: "crypt", level: 4, map: "img/world-knee.png", theme: "wild", start: "lantern_landing",
  intro: "A village on long wooden legs, in a swamp where the tide stopped forty days ago. The water doesn't move, people are ill, and everybody has advice for you.",
  points: {
    lantern_landing: { name: "Lantern Landing", icon: "ui_home", x: 62.8, y: 87, text: "A wooden landing with two lanterns, where people wait for the ferry and talk about their health." },
    kneedeep: { name: "Kneedeep", icon: "door", x: 53.6, y: 58.5, text: "Three streets, all of them made of wood, all of them above the water. The houses lean on each other like tired friends.",
      later: [["poorly", "sea", "The village stands on its long legs again: the water goes out and comes back, twice a day, and the frogs have started to sing."], ["poorly", "stay", "The water goes out and comes back twice a day. Nobody in Kneedeep has given any advice for weeks, except when somebody asked."]] },
    menders_house: { name: "The Menders' House", icon: "potion", x: 15, y: 59, text: "The house of the healers: twelve beds, and hundreds of amber bottles in the windows." },
    floating_market: { name: "The Raft Stalls", icon: "shop", x: 82.5, y: 71, daily: true, foes: [viper, mosquito], text: "Boats tied together that sell herbs, cloth and medicines. Some of the medicines work." },
    eel_smokehouse: { name: "The Eel Smokehouse", icon: "ui_talk", x: 25.8, y: 78.5, daily: true, foes: [viper, doctor], text: "They smoke eels by day and serve dinner at night. Your clothes will remember this place for a week." },
    drowned_orchard: { name: "The Drowned Orchard", icon: "ui_mistakes", x: 17, y: 41, daily: true, foes: [bog, hag], text: "Black pear trees with water up to their branches. The pears still grow. Nobody eats them." },
    leechery: { name: "The Leechery", icon: "ui_mistakes", x: 21, y: 14.5, daily: true, foes: [leech, bog], text: "Round ponds where the healers used to keep their leeches. Nobody has fed them for three weeks." },
    sagging_bridge: { name: "The Sagging Bridge", icon: "ui_mistakes", x: 75.5, y: 45.5, daily: true, foes: [mudwife, hag], text: "The path ends at a rope bridge so low that it is wet in the middle." },
    cold_kiln: { name: "The Cold Kiln", icon: "ui_mistakes", x: 51.6, y: 32, daily: true, foes: [mudwife, troll], text: "An old oven for pots, on an island of mud. The witches of the swamp live around it.",
      later: [["clay", "girl", "An old oven for pots, on an island of mud. A little girl is sitting on top of it. She waves at you."]] },
    heronry: { name: "The Heronry", icon: "ui_mistakes", x: 87, y: 37.5, daily: true, foes: [mosquito, bunyip], text: "A tall watchtower. Nobody keeps watch any more, except the herons, and they are watching you.",
      later: [["sprott", "tower", "A tall watchtower. At the top an old man is telling the herons how to fly. They look tired."]] },
    hush_island: { name: "Hush Island", icon: "ui_mistakes", x: 88.8, y: 15.5, daily: true, foes: [doctor, troll], text: "A small island in the fog, where they take the people who don't get better. A sign says: PLEASE WHISPER." },
    tide_mouth: { name: "The Shut Mouth", icon: "trap", over: "shrine", x: 60, y: 14.5, lair: true, text: "The only way from the swamp to the sea, between two walls of roots. The water should run here. It doesn't.",
      later: [["poorly", "sea", "The way from the swamp to the sea. The water runs in and out, clean and cold, and somebody has hung a bell from a root."], ["poorly", "stay", "The way from the swamp to the sea. Something enormous moves aside twice a day to let the water through, and says “good morning”."]] },
    knee_fork: { name: "The Helpful Sign", x: 41.7, y: 74.5, fork: true, text: "A post with a sign on it: “If I were you, I would go left.” Somebody has turned the post round." },
  },
  // Caminos: [de, a, puntos pequeños entre medias, trazado en píxeles del mapa de 384x512]. tools/paint_roads.py pinta los que no venían en el dibujo.
  roads: [
    ["lantern_landing", "kneedeep", 1, [[241, 390], [238, 335]]], ["lantern_landing", "knee_fork", 0, [[200, 420]]], ["knee_fork", "eel_smokehouse", 0], ["knee_fork", "kneedeep", 0],
    ["eel_smokehouse", "menders_house", 1, [[76, 352]]], ["kneedeep", "menders_house", 1, [[122, 310]]], ["kneedeep", "floating_market", 0, [[258, 336]]],
    ["floating_market", "sagging_bridge", 1, [[272, 306], [274, 258]]], ["menders_house", "drowned_orchard", 0], ["drowned_orchard", "leechery", 1, [[124, 184], [130, 130]]],
    ["drowned_orchard", "cold_kiln", 1, [[132, 214], [168, 192]]], ["leechery", "cold_kiln", 1, [[136, 92], [168, 136]]], ["sagging_bridge", "cold_kiln", 1, [[246, 204]]],
    ["sagging_bridge", "heronry", 0], ["heronry", "hush_island", 1, [[306, 156], [308, 112]]], ["hush_island", "tide_mouth", 1, [[286, 88]]], ["cold_kiln", "tide_mouth", 0],
  ],
  quests: ["m04_1", "m04_2", "m04_3", "m04_4", "m04_5"],
  elites: [
    { ...CRACKLE, at: "cold_kiln", unless: ["clay", "girl"], text: "An old woman gets up from behind the kiln. Her skin is cracked, like a dry river. She is Mother Crackle, the chief of the mudwives, and she thinks that you are standing on her roof. You can step back and say sorry, or you can stay where you are." },
    { ...STRANGLEROOT, at: "hush_island", text: "One of the trees on the island is not a tree. It has old ropes in its branches, and things hanging from the ropes. It is called Old Strangleroot, and it is slowly turning round to look at you. You can walk away without a sound, or you can finish what the woodcutters started." },
  ],
  lair: { at: "tide_mouth", after: "m04_4", foe: POORLY, power: 1.3, go: "Go in between the roots",
    pending: "The tide is still stopped, at",
    text: "Between the roots it is dark, and it smells of medicine. Something very big is lying across the channel. It is awake. It is complaining.",
    warning: "This fight is much harder than anything else in the swamp, and almost nobody wins the first time. If you fall, you wake up in Vell.",
    prep: {
      oil: { effect: "shell", at: "menders_house", yes: "You have the oil that makes old bandages soft: they won't protect it.", no: "Its bandages are as hard as wood. In the Menders' House they have an oil for that.", again: "Ask Corvin for the oil", text: "Corvin can make more of the oil, but he is alone with twelve patients. If you answer their questions for him, he will have time.", won: "Twelve patients are quiet, and Corvin has finished. The bottle is warm in your hand.", lost: "The patients aren't happy with your answers, and they tell Corvin so, all of them at the same time. No oil today." },
      raft: { effect: "flood", when: ["sprott", "tower"], yes: "Gideon Sprott has shown you from his tower where the water is safe: the black wave can't reach you there.", no: "Nobody has told you where the water is safe. There is nothing to be done about that now." },
      bell: { effect: "stun", at: "hush_island", yes: "You know what is in its stomach. When it gets angry, you will hit it just there, and it will lose a blow each time.", no: "You don't know why its stomach hurts. Oda's notes are on Hush Island.", again: "Read Oda's notes again", text: "The notes are still in the tent, but the wind has mixed them up. You have to put them in order.", won: "This time you see it: the first letters say BELL.", lost: "The notes make no sense at all. The wind takes one and gives it to a heron." },
      boat: { when: ["hask", "repay"], yes: "Wil Hask has taken you round to its weak side: you start with an advantage, because he owes everybody a favour.", no: "Hask isn't here to take you closer. But Judge Halda has lent you her iron cloak, so it hits you less hard." },
    },
    end: { save: "poorly", npc: { name: "Oda Thrush, healer", sprite: "npc_oda" },
      text: [`The great beast lies on its side. Its stomach moves, once, twice. Then it opens one of its mouths, and out comes an old bronze bell, as big as a barrel.

“Oh,” says Lord Poorly, with all its heads. “It doesn't hurt.”

A small woman in slippers comes out from behind the roots. She is Oda Thrush. “I told it on the first day,” she says. “It swallowed the harbour bell. But it wanted a doctor all day and all night, so it didn't let me go. And somebody once told it to rest, so it lay down here and closed the way to the sea.”

She looks at you. “It will listen to you now. What should it do?”`,
      `The enormous beast rolls onto its side. Its stomach moves up and down once, then twice, and with a terrible noise an old bronze bell, as big as a barrel, comes out of the middle mouth.

“Oh,” say all the heads of Lord Poorly together. “It has stopped hurting.”

A small woman in slippers walks out from behind the roots. It is Oda Thrush, the healer. “I told him on the very first day that he had swallowed the harbour bell,” she says. “But he didn't want to be cured. He wanted to have a doctor for himself, day and night. And because somebody had told him to rest, he lay down here, across the only way to the sea.”

She looks at you. “I think that he will listen to your advice now. So, what should he do?”`,
          `The great beast rolls over on to its side. Its stomach heaves, once, twice, and out of the middle mouth, with a noise nobody present will ever describe at dinner, comes an old bronze bell the size of a barrel.

“Oh,” say all the heads of Lord Poorly at once. “It's stopped hurting.”

From behind the roots steps a small woman in slippers. “I told it as much on the very first day,” says Oda Thrush. “It had swallowed the harbour bell. But what it wanted wasn't a cure, it was a doctor of its own, day and night. And since somebody had once advised it to get plenty of rest, it had lain down here, right across the only way out to sea.”

She looks you up and down. “It'll take your advice now, I should think. So, what ought it to do?”`],
      question: "What do you tell Lord Poorly to do?",
      choices: [
        { id: "sea", text: "“You should swim. Go out to the open sea.”", result: "It thinks about it for a long time. Then it goes, very slowly, saying goodbye with each head in turn. Behind it the water starts to move. By the evening, the first patient in the Menders' House opens her eyes and asks for soup. In the roots you find all its medicines, a hundred years of them.", gift: { shards: 6, items: ["potion", "potion"] } },
        { id: "stay", text: "“You should stay, and move twice a day with the tide.”", result: "Nobody has ever given it a job before. It gets up, the sea comes in, and by the evening the first patient in the Menders' House opens her eyes and asks for soup. Kneedeep now has the largest watchman in the world. It asks everybody how they are, and it waits for the answer.", gift: { shards: 5, items: ["amulet"] } },
      ] },
  },
};

export const KNEE_QUESTS = {
  m04_1: {
    code: "M04-1", bestAt: 6, title: "A Spoonful of Swamp", kind: "Ingredients", minutes: 14,
    about: "Find the three ingredients of the medicine and take them to Kneedeep before more people fall asleep.",
    intro: [`Hunter,

Today you are going to Kneedeep, a village of wooden houses that stand in the water. People there are ill. They call it the advice fever. First, the sick person can't stop telling other people what they should do. Two days later the person falls asleep, and nobody can wake them up.

The best healer in the village, Oda Thrush, disappeared three weeks ago. Her apprentice, Corvin Sedge, is alone with all the patients. He is very young, but he has found an old recipe for a medicine.

He needs three ingredients from the swamp, and he can't leave his patients. Go to the Menders' House and ask him what is happening and what he needs. Then bring it to him.`,
      `Hunter,

Today you are going to Kneedeep, a village that stands on wooden legs in the middle of a swamp. Half of the people there are ill. They call the illness the advice fever. At first, a sick person can't stop telling other people what they should do. Two or three days later, they fall asleep and nobody can wake them up.

The healer of the village, Oda Thrush, disappeared from her bed three weeks ago. Her apprentice, Corvin Sedge, who is still learning the job, is young and frightened, but he is doing his best. He has found an old recipe for a medicine that might help.

The medicine needs three things that grow or live in the swamp, and Corvin can't leave his patients to look for them. Go to the Menders' House, where the sick people are, ask him what is happening and what he needs, and then go and get it.`,
          `Hunter,

You're off to Kneedeep today, a village that stands on wooden legs in the middle of a swamp. Half of it is ill. They call it the advice fever: to begin with, the patient can't stop telling everybody else what they ought to be doing, and a couple of days later they fall asleep and can't be woken.

The village healer, Oda Thrush, vanished from her bed three weeks ago. That leaves her apprentice, Corvin Sedge, who is young, frightened and doing his best. He has come across an old recipe that might help.

It calls for three ingredients, all of them out in the swamp, and he can't very well leave his patients to go and look. Call at the Menders' House, find out from him what is going on and what he needs, and then go and get it.`],
    steps: [
      { type: "talk", at: "menders_house", npc: CORVIN, go: "Speak to Corvin Sedge at the Menders' House",
        scene: "In the Menders' House, among twelve beds. The player has come to help and has to ask the apprentice about the illness and the medicine. He answers with the facts he knows.",
        open: ["“You came!” says Corvin. He has a spoon in each hand. “Please ask me anything. But quietly. Some of them are finally asleep. That is not good, actually.”",
          "“Oh, thank goodness you are here,” says Corvin, who is holding a spoon in each hand. “Ask me anything you like, but please speak quietly, because they are asleep. Actually, that is the problem.”",
          "“Oh, thank goodness,” says Corvin, who is holding a spoon in each hand and seems to have forgotten why. “Ask me whatever you like. Only keep your voice down, they're asleep. Which is the problem, now I come to think of it.”"],
        goals: [
          { id: "signs", text: "Ask what the symptoms are", rule: "The player has asked what the symptoms are, what is wrong with the sick people, or how the illness begins." },
          { id: "since", text: "Ask when it all started", rule: "The player has asked when the fever started or how long people have been ill." },
          { id: "need", text: "Ask what he needs for the medicine", rule: "The player has asked which ingredients are needed, what to bring or where to find them." },
        ],
        script: [
          { say: ["“Where do I start?”", "“I don't even know where I should begin.”",
          "“I don't even know where to begin.”"], options: {
            easy: [
              { text: "“What's wrong with them?”", ok: true, why: "“What's wrong with…?” is the natural way to ask about an illness." },
              { text: "“What does it happen to them?”", ok: false, why: "“What” is the subject here: “What's happening to them?”" },
              { text: "“What have they?”", ok: false, why: "Say “What have they got?” or “What's wrong with them?”" }],
            mid: [
              { text: "“What are the first signs that somebody is ill?”", ok: true, why: "“Signs” are things that show that something is happening." },
              { text: "“What are the first signs that somebody are ill?”", ok: false, why: "“Somebody” takes a singular verb: “is”." },
              { text: "“Which are the first signs for somebody is ill?”", ok: false, why: "We say “signs that somebody is ill”." }],
            full: [
              { text: "“What are the first signs that somebody's coming down with it?”", ok: true, why: "“Come down with” an illness: to start to have it." },
              { text: "“What are the first signs that somebody falls with it?”", ok: false, why: "The phrasal verb is “come down with”: “somebody's coming down with it”." },
              { text: "“Which symptoms do they suffer of?”", ok: false, why: "“Suffer from”, not “of”: “Which symptoms do they suffer from?”" }] } },
          { say: ["“They have a hot head, and they give advice all day. On the third day they fall asleep, and they don't wake up.”", "“First they feel hot and have an opinion about everything. By the third day they fall asleep, and nothing wakes them up.”",
          "“They start with a temperature and an opinion about everything. By the third day they've dropped off, and there's no waking them.”"], options: {
            easy: [
              { text: "“When did it start?”", ok: true, why: "When + did + subject + base verb." },
              { text: "“When started it?”", ok: false, why: "The question needs “did”: “When did it start?”" },
              { text: "“When did it started?”", ok: false, why: "After “did”, the base verb: “When did it start?”" }],
            mid: [
              { text: "“How long has this been happening?”", ok: true, why: "“How long” with “has been happening” asks about something that still continues." },
              { text: "“How long is this happening?”", ok: false, why: "For a period until now we use “has been happening”." },
              { text: "“Since how long has this been happening?”", ok: false, why: "We say “How long?”, not “Since how long?”." }],
            full: [
              { text: "“How long has this been going on?”", ok: true, why: "Present perfect continuous: it began in the past and hasn't stopped." },
              { text: "“How long is this going on?”", ok: false, why: "For something that began in the past and continues: “How long has this been going on?”" },
              { text: "“Since how long does this happen?”", ok: false, why: "“¿Desde hace cuánto?” is “How long has this been happening?”" }] } },
          { say: ["“About forty days ago. It was when the tide stopped.”", "“For about forty days. It started at the same time as the tide stopped going out, so the sea doesn't come and go any more. I had never thought about that.”",
          "“Forty days, give or take. It was around the time the tide stopped going out. Funny, I'd never put the two together.”"], options: {
            easy: [
              { text: "“What do you need for the medicine?”", ok: true, why: "Do + subject + verb, and “need… for”." },
              { text: "“What you need for the medicine?”", ok: false, why: "The question needs “do”: “What do you need…?”" },
              { text: "“What do you need for make the medicine?”", ok: false, why: "Purpose takes “to”: “What do you need to make the medicine?”" }],
            mid: [
              { text: "“Is there anything that I should be careful with?”", ok: true, why: "“Be careful with” + a thing that can cause problems." },
              { text: "“Is there anything that I should to be careful with?”", ok: false, why: "After “should” we use the verb without “to”." },
              { text: "“Is there anything what I should be careful?”", ok: false, why: "Use “that” after “anything”, and keep “with”." }],
            full: [
              { text: "“Is there anything I should be careful with out there?”", ok: true, why: "“Should” for advice, and “careful with” something. And he will tell you what he needs, too." },
              { text: "“Is there anything I should to be careful with?”", ok: false, why: "“Should” takes the verb without “to”: “I should be careful with”." },
              { text: "“Which are the things that you lack of?”", ok: false, why: "“Lack” takes no preposition: “What do you lack?” Or, better, “What are you short of?”" }] } },
        ],
        end: ["“Three things,” says Corvin, and counts them on a spoon. “Bark from a black pear tree. One milk leech. And white clay, from the witches at the Cold Kiln. You should start with the tree. You shouldn't touch the other trees!”",
          "“I need three things,” says Corvin, and he counts them with his spoon. “Bark from a black pear tree, one milk leech, which is a small worm that healers use, and some white clay, which the witches at the Cold Kiln have. Start with the tree, and make sure that you cut the right one.”",
          "“Three things,” says Corvin, counting them off on a spoon. “Bark from a black pear, one milk leech, and some white clay, which the witches at the Cold Kiln keep to themselves. I'd begin with the tree. And whatever you do, make sure it's the right tree.”"],
        fail: "“I'm sorry, I haven't slept,” says Corvin. “I didn't understand. What do you want to know about the fever?”" },
      { type: "read", at: "drowned_orchard", title: "Three black trees", prop: "ui_read", go: "Find the black pear tree in the Drowned Orchard",
        text: [`Corvin has given you a page from an old book:

“THE BLACK PEAR TREE. Its bark is black and smooth. Its leaves are round. If you cut the bark, a white liquid comes out.
You should cut only a small piece. You shouldn't cut a tree with red liquid: it is a hangman tree, and it doesn't like it.”

In front of you there are three black trees:
TREE 1: smooth bark, long thin leaves.
TREE 2: smooth bark, round leaves. There is a drop of white on it.
TREE 3: rough bark, round leaves. There is a drop of red on it.`,
        `Corvin has given you a page from an old book:

“You can recognise the black pear tree by its bark, which is as smooth as skin, and by its round leaves. When it is cut, a white liquid comes out. Never cut a tree if a red liquid comes out of it, because that is a hangman tree, and it will attack you.”

Three black trees are standing in the water in front of you.
The first one has smooth bark and long leaves that look like knives.
The second one has smooth bark, round leaves like coins, and a white drop is running down it.
The third one has rough bark, round leaves and a dark red mark near the bottom.`,
          `Corvin has torn a page out of an old book for you:

“The black pear is easily told by its bark, which is as smooth as skin, and its round leaves. Where it is cut, it weeps white. Take no more than you need. On no account should you cut a tree that weeps red: that is a hangman tree, and it bears a grudge.”

Three black trees stand in front of you, up to their waists in water.
The first has smooth bark and leaves like knives.
The second has smooth bark, leaves like coins, and a pale drop running down it.
The third has bark like an old boot, leaves like coins, and a dark red stain near the root.`],
        question: "Which tree should you cut?",
        choices: [
          { text: "The second one.", ok: true, result: "Smooth bark, round leaves and a white drop: it is the black pear. You cut a small piece and put it in your bag. Then the water behind you moves." },
          { text: "The first one.", ok: false, result: "Its leaves are long: it is the wrong tree. Luckily it only drops a wet branch on your head. The black pear was the second one. You cut a small piece. Then the water behind you moves." },
          { text: "The third one.", ok: false, result: "Red means a hangman tree, and it hits you with a branch. The black pear was the second one. You cut a small piece, quickly. Then the water behind you moves." },
        ] },
      { type: "fight", at: "drowned_orchard", foes: [bog], go: "Get out of the orchard", text: "A man stands up out of the water. He is brown, like old leather, and he still has the rope around his neck. He has been in this swamp for a thousand years, and you have just cut his tree.", won: "He sits down in the water, and then he lies down, like a person who is very tired. The bark is safe. Next: a milk leech, from the Leechery." },
      { type: "read", at: "leechery", title: "The rules of the Leechery", prop: "ui_read", go: "Catch a milk leech in the Leechery",
        text: [`There is an old sign next to the ponds:

RULES FOR VISITORS
1. You should take off your ring. Leeches love gold.
2. You shouldn't put salt in the water. It makes them angry.
3. You should put your arm in slowly, and wait.
4. You must not run.
5. The WHITE leech is medicine. The BLACK one is not. It is hungry.`,
        `An old sign is standing next to the ponds where the healers keep their leeches.

RULES FOR VISITORS
1. Take off your rings, because leeches love gold and can swallow them.
2. Never put salt in the water, because it makes the leeches angry.
3. Put your arm into the water slowly, and don't move until a leech comes to you.
4. Don't run. It is forbidden, and it doesn't help.
5. The white leeches are good for medicine. The black ones are only hungry.`,
          `An old sign leans over the ponds. The paint has gone, but you can still make it out.

NOTICE TO VISITORS
1. Rings ought to be removed. Leeches are very fond of gold, and won't tell you if they've swallowed any.
2. Salt should on no account be put in the water. They take it personally.
3. The arm should be lowered in gently and kept still until something takes an interest.
4. Running is forbidden, and in any case useless.
5. White ones are medicinal. Black ones are merely hungry.`],
        question: "How do you catch the leech?",
        choices: [
          { text: "Take off your ring, put your arm in slowly, and wait.", ok: true, result: "After a minute a small white leech holds your arm, almost politely. You put it in a jar. Then something black comes up from the bottom of the pond. It is as big as a dog." },
          { text: "Put some salt in the water and wait.", ok: false, result: "Rule 2! All the ponds start to boil with angry leeches. In the middle of it all, one white leech jumps straight into your jar, to get away from the others. Then something black comes up. It is as big as a dog." },
          { text: "Catch one quickly and run.", ok: false, result: "Rule 4! You fall, of course. When you stand up, a white leech is hanging from your ear, so at least you have it. Then something black comes up from the pond. It is as big as a dog." },
        ] },
      { type: "fight", at: "leechery", foes: [leech], go: "Get away from the ponds", text: "Nobody has fed it for three weeks. It has no eyes, but it knows exactly where you are.", won: "It goes back into the pond, much thinner than before. Now you only need the white clay. The witches of the Cold Kiln have it." },
      { type: "choose", at: "cold_kiln", save: "clay", go: "Ask the witches of the Cold Kiln for white clay", npc: WENNA,
        text: [`“You can have the clay,” says Wenna, one of the witches. “But not for money.”

She opens a blanket. There is a little girl inside it, and she is asleep. “She has the fever too,” says Wenna. “Nobody in your village asked about us. Give me one dose of your medicine for her.”

Corvin told you that there is enough for five doses, and that five people in the village are waiting. If you give one away, somebody will have to wait for the next leech.

Behind the kiln, somebody very old stands up to listen.`,
        `“You can have the clay,” says Wenna, one of the witches. “We don't want money for it.”

She lifts a blanket. A little girl is sleeping under it, and her face is very red. “She has the fever too,” says Wenna, “and nobody in your village thought of asking about her. The price of the clay is one dose of the medicine for her.”

Corvin told you that there would be enough medicine for five people, and there are five sick people on the list in the village. If the girl gets one, somebody will have to wait until another leech is caught.

A very old witch has stood up behind the oven to hear your answer.`,
          `“You're welcome to the clay,” says Wenna, one of the witches. “It's not money we're after, though.”

She folds back a blanket. In it lies a little girl, fast asleep, her face burning. “She's got it as well. It didn't occur to anybody in your village to ask. One dose, for her. That's my price.”

Corvin was quite clear about this: there will be enough for five, and there are five people in the village on the list. If the girl has one, one of them goes without until somebody catches another leech.

Behind the kiln somebody very old has got to her feet, the better to hear your answer.`],
        question: "What do you answer?",
        choices: [
          { id: "girl", text: "“She should have one. The village can wait a day.”", result: "Wenna doesn't say thank you. She fills your bag with white clay, twice as much as you need, and she ties it herself. The very old woman behind the kiln sits down again. “This one can come back,” she says.", gift: { items: ["aegis"] } },
          { id: "village", text: "“I'm sorry. I promised all five to the village.”", result: "“Then you shouldn't have come here with empty hands,” says Wenna. The very old woman behind the kiln takes her stick. The clay is just behind her." },
        ] },
      { at: "cold_kiln", on: "clay", by: {
        girl: { skip: true },
        village: { type: "fight", elite: CRACKLE, go: "Take the clay from Mother Crackle", text: "Mother Crackle is the oldest of the witches. Pieces of dry mud fall from her when she moves. “You should have said yes,” she says. It is the best advice that you have had all day.",
          won: "She sits down on the kiln and lets you take the clay. “Five for the village,” she says. “I will remember the number.”",
          flee: { text: "Promise a dose for the girl after all", set: { clay: "girl" }, result: "You put your weapon away and promise a dose for the girl. Mother Crackle fills your bag herself. “It wasn't difficult, was it?” she says." } },
      } },
      { type: "trial", at: "kneedeep", of: 4, need: 3, npc: CORVIN, go: "Give out the medicine in Kneedeep",
        text: "Corvin has cooked everything together, and it smells like a wet dog. Now each family wants to know how to take it: before or after dinner, with water, standing up, lying down. He gives you four of their questions. Three good answers will be enough.",
        won: "One after another, they drink it and make terrible faces. An hour later the first of them opens his eyes. “You shouldn't stand like that,” he tells you. “It's bad for your back.” Then he stops, surprised, and says nothing else. He is better.",
        lost: "“So… I give the spoon to my husband, and I drink the husband?” says a woman. You had better explain it again." },
    ],
    epilogueOn: "clay",
    epilogue: { girl: "Four people in the village wake up that evening. The fifth has to wait until the next day, and he will remind you of it all his life. At the Cold Kiln, a little girl wakes up and asks who you were.", village: "Five people in the village wake up that evening, and there is a small party on the landing. Nobody asks where the clay came from." },
    reward: { xp: 105, shards: 3, items: ["potion", "potion"], piece: "knee_belt", best: ["scroll"] },
  },

  m04_2: {
    code: "M04-2", bestAt: 5, title: "The Worst Patient in Kneedeep", kind: "Escort", minutes: 14,
    about: "Take Gideon Sprott, who has the advice fever, across the swamp to Hush Island.",
    intro: [`Hunter,

Today's job is a person. His name is Gideon Sprott, he is seventy-four years old, and he has the advice fever. He can't stop telling people what they should do. The whole village is very tired of him.

He must go to Hush Island, where the nurses look after the patients who don't get better. It is on the other side of the swamp, and he can't go alone.

He will be at Lantern Landing, with a card that explains how to look after him. Read the card well, because he will talk all the way. Most of his advice comes from the fever. But he is not a stupid man, so listen to him: some of it may save your life.`,
      `Hunter,

Today you have to take a person somewhere. Gideon Sprott, who is seventy-four years old, has caught the advice fever, so he can't see anybody do anything without telling them how to do it. The village likes him very much, and would like him to go away.

The nurses on Hush Island look after the people who aren't getting better, and they are waiting for him. The island is on the other side of the swamp, and he is too ill to go alone.

You will find him at Lantern Landing with a card of instructions round his neck. Read it carefully. He will talk all the way, and most of what he says will be because of the fever, but not all of it. You have to know which advice is good.`,
          `Hunter,

What you're carrying today is a person. Gideon Sprott, aged seventy-four, has come down with the advice fever, and can't see anybody do anything without telling them how they ought to be doing it. The village is very fond of him, and would like him to leave.

He's expected on Hush Island, where the nurses take in those who aren't getting any better. It's right across the swamp, and he's in no state to go by himself.

You'll find him at Lantern Landing with a card of instructions round his neck. Read it carefully. He'll be talking the whole way, and most of it will be the fever speaking. Not all of it, though. The trick is going to be telling which is which.`],
    steps: [
      { type: "read", at: "lantern_landing", title: "The card round his neck", npc: SPROTT, go: "Meet Gideon Sprott at Lantern Landing",
        text: [`An old man in a nightshirt is sitting on a box. “You shouldn't walk with your mouth open,” he tells you. There is a card round his neck:

MY NAME IS GIDEON.
I was a pilot for fifty years: I took ships through this swamp.
When I talk about WATER, BOATS or KNOTS, I am usually right.
When I talk about HEALTH, FOOD or LOVE, it is the fever.
I must not get cold. I need a blanket.
I shouldn't have sugar.`,
        `An old man in a nightshirt is sitting on a box and watching you. “You should breathe through your nose,” he says. There is a card round his neck:

This is GIDEON. Please take him to Hush Island.
He guided ships through this swamp for fifty years, so you can still trust him about water, boats and knots.
When he talks about health, food or love, it is the fever that is talking. Smile and do the opposite.
Don't let him get cold. He has given away his blanket because he says that wool is bad for people.
Don't give him any sugar.`,
          `An old man in a nightshirt is sitting on a crate, watching you come. “You should breathe through your nose,” he says. A card hangs round his neck:

This is GIDEON. Please see that he gets where he is going.
He took ships through this swamp for fifty years, so on the subject of water, boats and knots he can be trusted, even now.
On health, food and affairs of the heart, it's the fever talking. Smile and do the opposite.
He mustn't be allowed to get cold. He has given his blanket away, on the grounds that wool is bad for the character.
Under no circumstances should he be given sugar.`],
        question: "“You should eat a raw frog every morning,” says Gideon. What do you do?",
        choices: [
          { text: "Smile, and don't do it.", ok: true, result: "Food is on the wrong side of the card: it is the fever. “You'll be sorry,” says Gideon. The frog looks very relieved. First of all he needs a blanket, and they sell them at the Raft Stalls." },
          { text: "Eat the frog. He was a pilot for fifty years.", ok: false, result: "He knows about boats, not about breakfast! You will taste that frog until Thursday. First of all he needs a blanket, and they sell them at the Raft Stalls." },
          { text: "Give him some sugar, so that he stops talking.", ok: false, result: "The card says no sugar. Now he gives advice twice as fast. First of all he needs a blanket, and they sell them at the Raft Stalls." },
        ] },
      { type: "talk", at: "floating_market", npc: BLANKETS, go: "Buy a blanket at the Raft Stalls", price: 8, lowest: 2,
        scene: "At a raft that sells blankets. The player needs a warm blanket for old Gideon, who is sitting behind them and giving advice to the other customers. The asking price is 8 rune shards. The blanket has a small hole in one corner.",
        open: ["“A blanket for the old man?” says Mother Tansy. “This is the last one. Real wool. Eight shards.” Behind you, Gideon tells a customer to stop loving her husband.",
          "“Is it for the old man?” says Mother Tansy, who sells blankets on a small boat. “You're lucky, because this is my last one. It is pure wool, and it costs eight shards.” Behind you, Gideon is telling a stranger that she should leave her husband.",
          "“For the old gentleman, is it?” says Mother Tansy. “You're in luck, it's my last one. Pure wool. Eight shards.” Behind you, Gideon is advising a complete stranger to leave her husband."],
        goals: [
          { id: "flaw", text: "Say what is wrong with the blanket", rule: "The player has pointed out the hole, or given another reason why the blanket is worth less." },
          { id: "offer", text: "Make a clear offer", rule: "The player has proposed a specific price or a specific exchange." },
          { id: "walk", text: "Be ready to leave, politely", rule: "The player has politely shown that they may leave, look somewhere else, or that Gideon will stay there and scare the customers." },
        ],
        script: [
          { say: "“Eight shards. Feel it! It's like holding a sheep.”", options: [
            { text: "“It's lovely, but there's a hole in it.”", ok: true, why: "First something nice, then the problem. “There's” to say that something exists." },
            { text: "“It's lovely, but it has a hole in.”", ok: false, why: "The preposition needs its object: “it has a hole in it”." },
            { text: "“It's lovely, but there is broken.”", ok: false, why: "“There is” needs a noun: “there is a hole”. With an adjective: “it is broken”." }] },
          { say: "“That's for the air! All right, five. How much do you want to pay?”", price: 5, no: "“A little hole! {price} shards. How much do you want to pay?”", options: [
            { text: "“I could give you three.”", ok: true, why: "“Could” makes an offer softer, but it is still a clear number." },
            { text: "“I could to give you three.”", ok: false, why: "“Could” takes the verb without “to”: “I could give you three.”" },
            { text: "“You should put it more cheap.”", ok: false, why: "“More cheap” is “cheaper”: “You should make it cheaper.” And say a number!" }] },
          { say: "“Three! You should be ashamed. Four.”", price: 4, no: "“{price} shards, and that is my last word.”", options: [
            { text: "“Then we'd better sit here and think about it. All three of us.”", ok: true, why: "“We'd better” + verb: the best thing to do now. Gideon has already started with the next customer." },
            { text: "“Then we'd better to sit here and think.”", ok: false, why: "“Had better” takes the verb without “to”: “we'd better sit here”." },
            { text: "“Then I give you eight.”", ok: false, why: "She had already come down to four! And for an offer, “I'll give you”." }] },
        ],
        close: { say: "“No! Not here! He has already closed two marriages. Two shards, take it, and take him with you!”", price: 2, no: "“{price} shards. And take him with you!”" },
        end: ["You put the blanket round Gideon. “Wool,” he says sadly. “You should be careful with sheep. They plan things.” The way to Hush Island goes over the Sagging Bridge.",
          "You put the blanket around Gideon, although he doesn't look happy about it. “Wool,” he says. “You should be careful with sheep. They are planning something.” The way to Hush Island goes over the Sagging Bridge.",
          "You tuck the blanket round Gideon, who accepts it with the face of a man betrayed. “Wool,” he sighs. “You ought to watch out for sheep. They're up to something.” The way to Hush Island leads over the Sagging Bridge."],
        fail: "“Eight shards,” says Mother Tansy, and folds the blanket again. “It is going to be a cold night.”" },
      { type: "read", at: "sagging_bridge", title: "Three pieces of advice", npc: SPROTT, go: "Cross the Sagging Bridge with Gideon",
        text: [`The bridge is old, wet and very low. Gideon has three pieces of advice for you, all at once:

“You should take off your boots. Cold feet are good for the heart!”
“You should wait. Look at that water: it is too flat. Something is lying just under it.”
“You should sing to the bridge. Bridges are lonely, and love is everything!”

The water under the bridge is flat and black.`,
        `The bridge is old and wet, and it is so low that the middle part is under the water. Gideon gives you three pieces of advice without stopping.

“You should take your boots off, because cold feet are good for the heart. You should wait a moment, too. Do you see how flat the water is on that side? Water is never so flat, unless something is lying under it. And you could sing to the bridge, because bridges get lonely and everybody needs love.”

The water under the bridge is completely flat and black.`,
          `The bridge is old, wet, and so low that its middle is under water. Gideon has three pieces of advice, and he delivers them all in one breath.

“You ought to take your boots off, there's nothing like cold feet for the heart. You'd be wise to hold on a minute, too: see how flat it is on that side? Water's never that flat, not unless there's something lying just under it. And you might try singing to the bridge. They get lonely, you know. All any of us wants is a little love.”

The water under the bridge is perfectly flat, and perfectly black.`],
        question: "Which advice should you follow?",
        choices: [
          { text: "Wait: there is something under the water.", ok: true, result: "Water: he knows what he is talking about. You wait. After a minute, a woman's hand comes out of the flat water, feels the bridge, and finds nobody there. Now you know where she is. She doesn't like it." },
          { text: "Take off your boots.", ok: false, result: "Health: that is the fever. You are standing on one leg when a hand comes out of the water and takes your other boot. The good advice was the one about the water." },
          { text: "Sing to the bridge.", ok: false, result: "Love: that is the fever. Your song brings somebody, but it isn't the bridge. A hand comes out of the flat water. The good advice was the one about the water." },
        ] },
      { type: "fight", at: "sagging_bridge", foes: [hag], go: "Fight the thing under the bridge", text: "She has long green hair, long green teeth and very long arms. Mothers in Kneedeep tell their children about her, so that they don't play near the water. “You should aim for the arms,” says Gideon. “No, that's the fever. Or is it?”", won: "She goes down into the mud with a sound like soup. “She used to be nicer,” says Gideon. He is shaking, and his face is hot. He needs a dry place, and the nearest one is the old watchtower: the Heronry." },
      { type: "trial", at: "heronry", of: 4, need: 3, npc: SPROTT, go: "Take Gideon up to the Heronry to rest",
        text: "At the top of the tower Gideon lies down and closes his eyes. If he falls asleep now, he won't wake up. You have to keep him talking. “Ask me something difficult,” you say. “No,” he says. “I'll ask you.” There are four questions, and you need to answer three.",
        won: "He sits up to tell you that you are wrong about something, and then he stops. Up here there is wind, real wind, from the sea. His face isn't hot any more. “Strange,” he says. “I haven't given you any advice for ten minutes.” You go on to Hush Island, because that is the plan. But you remember the wind.",
        lost: "His eyes are closing. “That's… not… right,” he says, very slowly. You shake him, and he asks again." },
      { type: "choose", at: "hush_island", save: "sprott", go: "Take Gideon to the nurse on Hush Island", npc: POSY,
        text: [`Posy, the nurse, comes out of the white tent. She whispers, and Gideon is already hot again.

“I'm going to be honest,” she whispers. “The water is worse here than anywhere. Nobody gets better on this island. But they aren't alone. We play cards, we sing quietly, and somebody holds their hand.”

You think of the tower. In the wind up there he was well. But there is nobody in the tower, only birds.

Gideon looks at you. “I don't have any advice,” he says. “You decide.”`,
        `Posy, the nurse, comes out of a white tent to meet you. Gideon's face is hot again.

“I want to be honest with you,” she says quietly. “The water is worse here than in any other place, and none of my patients has got better. But they aren't alone. They play cards, they sing quietly, and there is always somebody who holds their hand.”

You remember the tower, where the wind came from the sea and Gideon was well. But nobody lives there.

Gideon has been listening. “For the first time in my life,” he says, “I have no advice. You decide.”`,
          `Posy, the nurse, comes out of the white tent to meet you. By now Gideon's forehead is burning again.

“I'd rather be honest with you,” she whispers. “The water's worse here than it is anywhere else. Not one of them has got better. What they do have is company. There's cards, and a bit of quiet singing, and always somebody to hold their hand.”

You think of the tower, and of the wind up there, and how clear his eyes were. You also think of how empty it was.

Gideon has been listening. “For once in my life,” he says, “I've no advice to give. It's up to you.”`],
        question: "Where should Gideon stay?",
        choices: [
          { id: "island", text: "On the island, ill, but with friends.", result: "In an hour he has told six patients how to play their cards. They haven't laughed so much for weeks. One of them puts an amulet in your hand. “For bringing him,” she whispers. “Don't tell him, but his advice is terrible.”", gift: { items: ["amulet"] } },
          { id: "tower", text: "Back in the tower, alone, but well.", result: "You take him back up. By sunset the fever has gone. He looks out over the whole swamp and starts to draw the water on the wall: where it is deep, where it is dangerous, where it isn't. “If you ever have to go north,” he says, “look up here first. I'll show you where to stand.” It is about water, so you can believe him.", gift: { items: ["scroll"] } },
        ] },
    ],
    reward: { xp: 125, shards: 4, items: ["aegis", "potion"], piece: "knee_boots", best: ["scroll"] },
  },

  m04_3: {
    code: "M04-3", bestAt: 6, title: "One Cup Too Many", kind: "Mystery", minutes: 14,
    about: "Find out who poisoned Judge Halda, and why, before the village chooses somebody.",
    intro: [`Hunter,

Last night there was a dinner at the Eel Smokehouse, in Kneedeep. Everybody ate the same soup. After dinner, one person fell to the floor: Judge Halda Pruett. Somebody had put something in her tea. She is alive, but she can't speak yet.

Nobody in the village likes to wait. They are already looking at Mabry Stokes, the cook, because the judge made her pay a lot of money last month. They want to throw her out this evening.

Maybe it was her. Maybe it wasn't. I want somebody to look before they decide.

Go first to Lantern Landing. Some people were waiting there for the ferry last night, and they saw who came in and who went out. Then talk to the cook.`,
      `Hunter,

Last night there was a dinner at the Eel Smokehouse, the inn of Kneedeep. Everybody ate the same soup and everybody went home happy, except Judge Halda Pruett, who fell to the floor. Somebody had put something in her tea. She will probably live, but she can't speak to us yet.

The village thinks that it already knows who did it. Last month the judge made the cook, Mabry Stokes, pay a lot of money for selling old fish. Most people believe that this proves that she did it, and they want to send her away tonight.

Perhaps they are right, but I want somebody to find out the truth first.

Start at Lantern Landing, where some people were waiting for the boat last night and had nothing to do except watch the door. Then listen to the cook.`,
          `Hunter,

There was a dinner last night at the Eel Smokehouse in Kneedeep. Everybody had the same soup, everybody went home happy, and Judge Halda Pruett ended up on the floor. Something had been put in her tea. She'll live, by the look of it, but she's in no condition to tell us anything.

The village, meanwhile, has made up its mind. The judge fined the cook, Mabry Stokes, a good deal of money last month, and for most people that's as good as a confession. They mean to have her out of the village by tonight.

They may even be right. I'd just like somebody to look into it first.

Begin at Lantern Landing. There were people there last night waiting for the ferry, with nothing to do but watch the door. After that, hear what the cook has to say.`],
    steps: [
      { type: "read", at: "lantern_landing", title: "What they saw from the landing", prop: "lantern", go: "Question the people at Lantern Landing",
        text: [`Three people waited for the ferry last night. You ask them what they saw.

A FISHERMAN: “The judge arrived at seven. She said to everybody: ‘Tomorrow morning I'm going to the Shut Mouth. I want to see why the tide has stopped.’”
A YOUNG MOTHER: “The ferry was late. Wil Hask, the ferryman, was in the smokehouse all evening. It's strange, because he never eats there. He says it's too expensive.”
AN OLD MAN: “The ferry used to cost one shard. Since the tide stopped, it costs three. You can't walk anywhere now, so everybody has to pay.”`,
        `Three people who were waiting for the boat last night are happy to tell you about it. The ferry is the boat that takes people across the water.

The fisherman says that the judge arrived at seven. “She told everybody that she was going to the Shut Mouth in the morning, to find out why the tide had stopped.”
The young mother is still angry about the ferry. “It was an hour late, because Wil Hask, the ferryman, was in the smokehouse all evening. And he always says that it is too expensive for him!”
The old man says: “A trip used to cost one shard. Now it costs three, because the water has stopped and you can't walk any more.”`,
          `Three people were kept waiting on the landing last night. They're only too glad to tell you about it.

The fisherman remembers the judge arriving at seven. “Announced to the whole room that she'd be off to the Shut Mouth first thing in the morning, to find out what had stopped the tide.”
The young mother is still cross about the ferry. “An hour late! Hask was sitting in the smokehouse the entire evening. Hask! He's always said he wouldn't pay those prices if he was starving.”
The old man has done his sums. “One shard, it used to be. It's been three ever since the water stopped going out. You could walk half of it in the old days. Now you've no choice.”`],
        question: "Who earns more money while the tide is stopped?",
        choices: [
          { text: "Wil Hask, the ferryman.", ok: true, result: "He asks three times the old price, and nobody can walk. And the judge was going to find out why the tide had stopped. It isn't proof. But you will remember his name when you talk to the cook." },
          { text: "Judge Halda.", ok: false, result: "The judge only wanted to find out why it has stopped. It is Hask, the ferryman, who asks three times the old price. It isn't proof, but you will remember his name when you talk to the cook." },
          { text: "Mabry, the cook.", ok: false, result: "Nobody says that. It is Hask, the ferryman, who asks three times the old price. It isn't proof, but you will remember his name when you talk to the cook." },
        ] },
      { type: "talk", at: "eel_smokehouse", npc: MABRY, go: "Speak to Mabry Stokes at the Eel Smokehouse",
        scene: "In the kitchen of the Eel Smokehouse, the morning after the poisoning. The player is investigating and has to ask the cook what happened. She answers only what she is asked, and she is offended because everybody blames her.",
        open: ["“If you think that I did it, say it!” shouts Mabry, with a knife in her hand. She looks at the knife and puts it down. “It's for the eels,” she says.",
          "“Come on, say it! Everybody thinks that I did it!” shouts Mabry, the cook, with a knife in her hand. Then she sees the knife and puts it down. “That is only for the fish,” she says.",
          "“Well, go on, say it! They all think it was me!” shouts Mabry, waving a knife. She notices the knife. “That's for the eels,” she adds, and puts it down."],
        goals: [
          { id: "ate", text: "Ask what the judge ate and drank", rule: "The player has asked what the judge ate or drank, or whether she had something different from the others." },
          { id: "tray", text: "Ask who took the tea to the table", rule: "The player has asked who served, carried or touched the tea, the cup or the tray." },
          { id: "pills", text: "Ask if the judge takes any medicine", rule: "The player has asked about the judge's health, medicines or drops, or whether she was ill." },
        ],
        script: [
          { say: ["“What do you want to know?”", "“So what do you want to know?”",
          "“Well? What is it you want to know?”"], options: {
            easy: [
              { text: "“What did the judge have for dinner?”", ok: true, why: "“Have” for meals: have dinner, have soup. And “did” + base verb." },
              { text: "“What did the judge had for dinner?”", ok: false, why: "After “did”, the base verb: “What did the judge have…?”" },
              { text: "“What took the judge for dinner?”", ok: false, why: "Say “What did the judge have for dinner?” Meals go with “have”." }],
            mid: [
              { text: "“Did she eat or drink anything that the others didn't?”", ok: true, why: "After “did” we use the basic verb, and “anything” goes in questions." },
              { text: "“Did she ate or drank anything that the others didn't?”", ok: false, why: "After “did” the verbs don't change: “eat”, “drink”." },
              { text: "“Did she eat or drink anything what the others didn't?”", ok: false, why: "After “anything” we use “that”, not “what”." }],
            full: [
              { text: "“Did she have anything that the others didn't?”", ok: true, why: "“Didn't” stands for the whole verb: that the others didn't have." },
              { text: "“Did she take something different of the others?”", ok: false, why: "“Different from”, and meals go with “have”: “Did she have anything different from the others?”" },
              { text: "“Did she have something what the others didn't?”", ok: false, why: "After “something”, use “that” or nothing, never “what”." }] } },
          { say: ["“The same soup as everybody! But she had a cup of tea after it. Only her.”", "“She had the same soup as everybody else, from the same pot. But she did have a cup of tea at the end, and nobody else wanted one.”",
          "“Same soup as the rest of them, out of the same pot! She did have a cup of tea to finish with, mind you. Nobody else fancied one.”"], options: {
            easy: [
              { text: "“Who took the tea to her table?”", ok: true, why: "“Who” is the subject, so there is no “did”: “Who took…?”" },
              { text: "“Who did take the tea to her table?”", ok: false, why: "When “who” is the subject, there is no “did”: “Who took the tea?”" },
              { text: "“Who brought the tea at her table?”", ok: false, why: "Movement takes “to”: “to her table”." }],
            mid: [
              { text: "“Was it you who took the tea to her table?”", ok: true, why: "“Was it you who…?” asks if this person is the one." },
              { text: "“Was it you which took the tea to her table?”", ok: false, why: "For people we use “who”, not “which”." },
              { text: "“Was you who took the tea to her table?”", ok: false, why: "The sentence needs “it”: “Was it you who…?”" }],
            full: [
              { text: "“And was it you who took it to her?”", ok: true, why: "“Was it you who…?” puts all the weight on the person. A good question for a cook with a knife." },
              { text: "“And were you who took it to her?”", ok: false, why: "The sentence needs “it”: “Was it you who took it to her?”" },
              { text: "“And it was served by who hand?”", ok: false, why: "The possessive of “who” is “whose”: “by whose hand”." }] } },
          { say: ["“No! I was in the kitchen, with sixty plates. Wil Hask said: ‘I'll take it.’ He never helps! I should have known.”", "“Me? I had sixty people to feed and only two hands! Wil Hask said that he would carry it. That man never helps anybody, so I should have known.”",
          "“Me? With sixty covers and one pair of hands? Wil Hask offered to carry it over. That man hasn't lifted a finger in his life. I ought to have known.”"], options: {
            easy: [
              { text: "“Does the judge take any medicine?”", ok: true, why: "Here “take” is right: you take medicine." },
              { text: "“Does the judge takes any medicine?”", ok: false, why: "“Does” already has the -s: “Does the judge take…?”" },
              { text: "“Does the judge drink any medicine?”", ok: false, why: "Medicine goes with “take”: “Does the judge take any medicine?”" }],
            mid: [
              { text: "“Do you know if the judge takes any medicine?”", ok: true, why: "After “if” the order is normal: “the judge takes”." },
              { text: "“Do you know if does the judge take any medicine?”", ok: false, why: "After “if” we don't use a question order." },
              { text: "“Do you know if the judge take any medicine?”", ok: false, why: "With “the judge” the verb needs “s”: “takes”." }],
            full: [
              { text: "“Is she on any medication, as far as you know?”", ok: true, why: "“Be on” a medicine: to take it regularly." },
              { text: "“Is she with some medication, that you know?”", ok: false, why: "You are “on” medication. And “que tú sepas” is “as far as you know”." },
              { text: "“Has she the custom to take medicines?”", ok: false, why: "A person has a “habit of taking”. Better: “Does she take anything regularly?”" }] } },
        ],
        end: ["“Some drops, for her back. Young Corvin makes them,” says Mabry. “You should look at the tray. I haven't touched it. There's a paper on it, and it isn't mine: I don't write ‘please’.”",
          "“Yes, she takes some drops for her bad back every night. Young Corvin makes them for her,” says Mabry. “And look at the tray while you are here. I haven't touched it. There was a piece of paper under the cup, and I didn't write it.”",
          "“Drops for her back, every night. Young Corvin makes them up for her,” says Mabry. “And have a look at that tray while you're here. I haven't laid a finger on it. There was a note under the cup, and it's none of mine.”"],
        fail: "“Is that a question or a sneeze?” says Mabry. “Ask me about last night, or let me work!”" },
      { type: "fight", at: "eel_smokehouse", foes: [viper], go: "Look at the judge's tray", text: "The tray is on a shelf at the back, in the dark, between the hanging eels. You put out your hand. One of the eels opens its eyes. It isn't an eel.", won: "The snake falls behind the shelf. Under the cup there is a small wet paper: “She should sleep late tomorrow. Just one cup.” It has a black mark on it. You smell it: it is the black tar that people put on boats. A cup that makes you sleep? They sell herbs for that at the Raft Stalls." },
      { type: "read", at: "floating_market", title: "The herb seller's book", prop: "ui_read", go: "Ask about sleeping herbs at the Raft Stalls",
        text: [`The herb seller opens her sales book. This is what she sold yesterday:

MORNING: mint tea, to Corvin Sedge. He paid with an egg.
MIDDAY: honey, to Mabry Stokes. She paid with smoked eel.
AFTERNOON: bitterlime, to a man in a big hat. He asked: “How much should I use, if I want somebody to sleep for one night?” I told him: “One spoon. It isn't dangerous.” He paid with a round piece of wood with a boat on it.`,
        `The woman who sells herbs writes everything down in a book. This is yesterday's page.

Morning. Mint. To C. Sedge, the apprentice. He paid with an egg.
Midday. One jar of honey. To M. Stokes, from the smokehouse. She paid with fish.
Afternoon. One spoon of bitterlime, a herb that helps people to sleep. To a man with a big hat, who did not want to give his name. He asked how much he needed to make a person sleep all night. I said that one spoon was enough, and that the herb was not dangerous. He paid with a round wooden token with a picture of a boat on it.`,
          `The herb seller keeps a very exact book. Yesterday's page reads:

Morning. Mint, one bunch. C. Sedge, apprentice. Paid with an egg.
Midday. Honey, one jar. M. Stokes, smokehouse. Paid in eel, again.
Afternoon. Bitterlime, one spoonful. Gentleman in a large hat, who preferred not to give his name. Wished to know how much it would take to give a person one good night's sleep. Told him a spoonful would do it, and that it was perfectly harmless by itself. Paid with a wooden token, round, with a boat stamped on it.`],
        question: "Who bought the herb that makes you sleep?",
        choices: [
          { text: "Somebody who pays with ferry tokens.", ok: true, result: "A round piece of wood with a boat on it: a token for the ferry. The ferryman has a whole box of them. But the herb isn't dangerous, so why did the judge almost die? They keep a book of medicines in the Menders' House." },
          { text: "Corvin Sedge, the apprentice.", ok: false, result: "He bought mint, and paid with an egg. The bitterlime was for a man who paid with a ferry token: the ferryman has a whole box of them. But the herb isn't dangerous, so why did the judge almost die? They keep a book of medicines in the Menders' House." },
          { text: "Mabry Stokes, the cook.", ok: false, result: "She bought honey, and paid with eel. The bitterlime was for a man who paid with a ferry token: the ferryman has a whole box of them. But the herb isn't dangerous, so why did the judge almost die? They keep a book of medicines in the Menders' House." },
        ] },
      { type: "read", at: "menders_house", title: "The book of medicines", npc: CORVIN, go: "Look at the medicine book in the Menders' House",
        text: [`Corvin finds the page. His hands are shaking.

BITTERLIME: makes you sleep. Not dangerous alone.
SLEEPMOSS DROPS: for a bad back. Not dangerous alone.
IMPORTANT: You should NEVER take these two together. They become a poison.

“I make sleepmoss drops for the judge,” says Corvin. “She has taken them every night for a year. She doesn't like people to know. I am the only person who knows it, and now you and Mabry.”`,
        `Corvin finds the page in the book of medicines. His hands are shaking.

Bitterlime: makes a person sleep deeply. It is not dangerous if it is taken alone.
Sleepmoss, in drops: helps a bad back. It is not dangerous if it is taken alone.
Under these lines, Oda has written: “Never give these two on the same day. Together they are a poison.”

“The judge has been taking sleepmoss for a year,” says Corvin. “She doesn't like to talk about it, so only two or three people know.”`,
          `Corvin finds the page for you. The book is shaking slightly, because he is.

Bitterlime. Brings on a sound sleep. Harmless when taken alone.
Sleepmoss, in drops. Eases the back. Harmless when taken alone.
And, underlined in Oda's own hand: “Under no circumstances should these two be taken on the same day. Together they are a poison.”

“The judge has been on sleepmoss for a year,” says Corvin. “She's rather private about it. There can't be more than two or three of us who know.”`],
        question: "What really happened?",
        choices: [
          { text: "Hask only wanted her to sleep. He didn't know about the drops.", ok: true, result: "“She should sleep late tomorrow. Just one cup.” He didn't want to kill anybody: he wanted her to miss her trip to the Shut Mouth. But together with her drops, the herb became a poison. Now you can tell the village." },
          { text: "Corvin put the wrong thing in her drops.", ok: false, result: "The drops were the same as every night. It was the herb in the tea: Hask only wanted her to sleep and miss her trip, and he didn't know about the drops. Together they became a poison. Now you can tell the village." },
          { text: "Hask wanted to kill her.", ok: false, result: "Then why did he ask for a dose for one night? The note says it too: “She should sleep late tomorrow.” He wanted her to miss her trip, and he didn't know about her drops. Together they became a poison. Now you can tell the village." },
        ] },
      { type: "choose", at: "kneedeep", save: "hask", go: "Tell Kneedeep what you have found out", npc: HASK,
        text: [`Before you reach the village, Wil Hask stops you. He is holding his big hat with both hands.

“I didn't want to hurt her,” he says. “I only wanted one more day. The ferry has made more money in forty days than in ten years. If she finds out why the tide has stopped, it's finished. Then she fell down, and I…” He doesn't finish.

“I'll give it all back,” he says. “Every shard. I'll take people for free. I'll take you, too, wherever you want. Please don't tell the judge.”

The people of Kneedeep are waiting for you in the square.`,
        `Wil Hask, the ferryman, is waiting for you outside the village. He is holding his big hat in his hands.

“I never wanted to hurt her,” he says. “I only wanted one more day. I have earned more money in these forty days than in the ten years before, and she was going to stop it. But then she fell down in front of me, and I couldn't…” He stops.

“I will give all the money back,” he says. “Nobody will pay me for a trip until it is paid, and I will take you anywhere you want. But please don't tell the judge.”

Everybody in Kneedeep is waiting in the square to hear what you have found out.`,
          `Wil Hask is waiting for you at the edge of the village, turning his big hat round and round in his hands.

“I never meant her any harm,” he says. “A day, that's all I was after. I've made more in these forty days than in the ten years before them, and she'd have put a stop to it. And then she went down, right there on the floor, and I couldn't…” He doesn't finish the sentence.

“They'll have it back,” he says. “Every last shard. Nobody'll pay for a crossing until I've made it good, and I'll take you anywhere you like, any time. Only don't let the judge hear about it.”

In the square, the whole of Kneedeep is waiting to hear what you've got to say.`],
        question: "What do you tell them?",
        choices: [
          { id: "report", text: "The truth, with his name.", result: "There is a silence, and then everybody looks at Mabry, and then at their shoes. Two days later Judge Halda can sit up. She sends Hask to clean boats for a year. To you she sends a scroll and her iron cloak. “It may rain on you some day,” she writes. “Something heavy.”", gift: { items: ["scroll"] } },
          { id: "repay", text: "That it was an accident, and Mabry is innocent.", result: "“Two medicines that shouldn't meet,” you say, and it is true. Mabry gets sixty apologies and a cake. That night, everybody in Kneedeep finds a bag of shards at the door, with the exact amount. Hask rows for nothing now. He looks ten years younger, and he looks at you as if you had a rope in your hand.", gift: { shards: 3 } },
        ] },
    ],
    reward: { xp: 145, shards: 5, items: ["scroll", "amulet"], piece: "knee_ring", best: ["potion"] },
  },

  m04_4: {
    code: "M04-4", bestAt: 6, title: "House Call", kind: "Rescue", minutes: 15, after: ["m04_1", "m04_2", "m04_3"],
    about: "Follow the trail of Oda Thrush, the healer who disappeared, and find out where she is.",
    intro: [`Hunter,

You know Kneedeep now. The medicine helps for a few days, and then the fever comes back. There is only one person who can really cure it: Oda Thrush, the old healer.

Three weeks ago she disappeared from her bed at night. Her bag wasn't there in the morning, and her slippers weren't either. A person who goes away on a trip takes shoes. So I don't think that she went on a trip.

I think that she is alive. Yesterday I heard something strange: somebody has been ordering a lot of food from the Eel Smokehouse, every day, for three weeks. Too much food for one person.

Start there. Find out where the food goes, find Oda, and bring her home.`,
      `Hunter,

You know Kneedeep by now, and you will have seen that nobody stays healthy there for long. A few days after they take the medicine, the fever comes back. There is one person who might find out why, and that is Oda Thrush, the healer.

She disappeared from her bed one night, three weeks ago. Her bag disappeared too, and so did her slippers. That worries me, because people who plan to go somewhere put their shoes on.

However, I think that she is alive. I have heard that somebody has been ordering a huge amount of food from the Eel Smokehouse every day since that night.

Start there. Find out who all that food is for, find Oda and bring her home.`,
          `Hunter,

You know your way around Kneedeep by now. You'll also have noticed that nobody there stays well for long: a few days after the medicine, back comes the fever. There's one person who might get to the bottom of it, and that is Oda Thrush.

She vanished from her bed one night three weeks ago. Her bag went with her. So did her slippers, and that's what bothers me. People who are planning to go somewhere put their shoes on.

All the same, I believe she's alive. It has come to my ears that somebody's been ordering food from the Eel Smokehouse every single day since then, and in quantities that would feed a regiment.

I'd begin there. Find out who all that food is for, find Oda, and see that she gets home.`],
    steps: [
      { type: "read", at: "eel_smokehouse", title: "Forty pots a day", prop: "ui_read", go: "Look at the orders at the Eel Smokehouse",
        text: [`Mabry shows you the orders. They are all in the same careful handwriting:

DAY 1: 40 pots of soup. No salt. Not too hot, please. AND ONE EGG, for the doctor.
DAY 8: 40 pots of soup. No salt! Yesterday there was salt. The patient cried all night. AND ONE EGG.
DAY 15: 40 pots of soup. The patient says that the soup is too yellow. AND ONE EGG.

“I leave the pots on the landing at night,” says Mabry. “In the morning they are empty. Somebody even washes them.”`,
        `Mabry, the cook, shows you the orders for the food. They are all written in the same small, careful writing.

Day 1. Forty pots of soup, without salt and not too hot, please. Also one boiled egg, for the doctor.
Day 8. Forty pots. Yesterday's soup had salt in it, and the patient cried all night. Also one egg.
Day 15. Forty pots. The patient does not like the colour of the soup. Please do what you can. Also one egg.

“I leave the pots outside in the evening,” says Mabry, “and in the morning they are empty and clean.”`,
          `Mabry lays the orders out on the table. They're all in the same small, careful hand.

Day 1. Forty pots of broth, without salt, and not too hot, if you'd be so kind. Also one boiled egg, for the doctor.
Day 8. Forty pots. There was salt in yesterday's, and the patient was up all night weeping. Also one egg.
Day 15. Forty pots. The patient finds the colour of the broth upsetting. Do what you can. Also one egg.

“I put them out on the landing of an evening,” says Mabry, “and by morning they're empty. Washed up and all. I've had worse customers.”`],
        question: "What do the orders tell you?",
        choices: [
          { text: "Oda is looking after one enormous patient.", ok: true, result: "Forty pots for one patient, and one egg for the doctor. So Oda is alive, she is working, and her patient is very, very big. If it is ill, it will have bandages. Corvin may know something about that." },
          { text: "Oda has opened a sickhouse for forty people.", ok: false, result: "They always say “the patient”: only one. Forty pots for one patient, and one egg for the doctor. Oda is alive, and her patient is very, very big. If it is ill, it will have bandages. Corvin may know something about that." },
          { text: "Somebody is selling Mabry's soup.", ok: false, result: "Nobody washes the pots of a soup that they steal. There is one patient, who eats forty pots, and a doctor, who eats one egg. Oda is alive, and her patient is very, very big. Corvin may know something about bandages." },
        ] },
      { type: "read", at: "menders_house", flag: "oil", title: "Three bottles", npc: CORVIN, go: "Get something for old bandages at the Menders' House",
        text: [`“Old bandages?” says Corvin. “They get as hard as wood. You need the right oil. There are three bottles, but Oda's labels are… like Oda.”

BLUE BOTTLE: For the skin. You shouldn't use it on cloth: it makes it harder.
GREEN BOTTLE: For cloth. It makes hard cloth soft. You should warm it first.
BROWN BOTTLE: You should put a little on your bread. It is only oil.

“I can only give you one,” says Corvin. “The others are for my patients.”`,
        `“Old bandages become as hard as wood,” says Corvin. Bandages are the long pieces of cloth that are put around a hurt body. “There is an oil that makes them soft again. It is one of these three bottles, but Oda writes very strange labels.”

The blue bottle says: “Very good for the skin. If it gets on your sheets, they will become so hard that you can stand them against the wall.”
The green bottle says: “For anything that has become hard when it should be soft, including clothes. It works best when it is warm.”
The brown bottle says: “There is nothing wrong with you. Put it on your bread.”

“You can only take one,” says Corvin, “because I need the others for my patients.”`,
          `“Old bandages? They set like wood,” says Corvin. “There's an oil for that. One of these three. Only I'm afraid Oda writes labels the way she talks.”

On the blue bottle: “Excellent for the skin. Should it get on the sheets, you'll be able to stand them against the wall.”
On the green one: “For whatever has gone stiff and shouldn't have, laundry included. Works best warm.”
On the brown one: “There's nothing wrong with you. Have it on some bread.”

“You can only have the one, I'm afraid,” says Corvin. “I need the others for the patients.”`],
        question: "Which bottle do you take?",
        choices: [
          { text: "The green one.", ok: true, result: "It makes hard cloth soft again. Corvin warms it for you over a candle. “Be careful,” he says. “I spilled some on my trousers once, and I had to stay behind the door until dark.”" },
          { text: "The blue one.", ok: false, result: "It makes cloth harder! You try it on your sleeve, and now you can't bend your arm. Corvin has already used the green one. You can come back later for more." },
          { text: "The brown one.", ok: false, result: "It is oil for bread. It is very good on bread. Corvin has already used the green one, which was for cloth. You can come back later for more." },
        ] },
      { type: "talk", at: "cold_kiln", npc: WENNA, go: "Ask the witches of the Cold Kiln what they saw",
        scene: "By the Cold Kiln, at dusk. The witches live in the middle of the swamp and see everything that goes past. The player wants to know what they saw the night when Oda Thrush disappeared. Wenna answers only what she is asked.",
        open: ["“We don't sleep much,” says Wenna. “And we see who goes past. What do you want to know?”",
          "“We don't sleep very much here,” says Wenna, the witch, while she moves the mud with a stick. “We see almost everything that goes past. What do you want to know?”",
          "“We're light sleepers, up here,” says Wenna, stirring the mud with a stick. “There's not much goes past that we don't see. What is it you're after?”"],
        goals: [
          { id: "who", text: "Ask who was with Oda that night", rule: "The player has asked who took Oda, who was with her, or whether anybody saw her that night." },
          { id: "where", text: "Ask which way they went", rule: "The player has asked where they went or in which direction." },
          { id: "advice", text: "Ask for advice", rule: "The player has asked what they should do, where they should look first, or what they should be careful with." },
        ],
        script: [
          { say: ["“Three weeks ago, at night. Yes. I remember.”", "“Three weeks ago, in the middle of the night? Oh yes. I remember that night.”",
          "“Three weeks back, in the middle of the night. Oh yes. That one I remember.”"], options: {
            easy: [
              { text: "“Who was with Oda?”", ok: true, why: "“Who” + “was”: no “did” with the verb “be”." },
              { text: "“With who was Oda did go?”", ok: false, why: "Only one question at a time: “Who did Oda go with?” or “Who was with Oda?”" },
              { text: "“Who were with Oda?”", ok: false, why: "“Who” as a subject normally takes a singular verb: “Who was with Oda?”" }],
            mid: [
              { text: "“Do you think that somebody was forcing her to go?”", ok: true, why: "“Force somebody to” + verb means that the person doesn't want to do it." },
              { text: "“Do you think that somebody was forcing her go?”", ok: false, why: "We say “force somebody to do something”." },
              { text: "“Do you think was somebody forcing her to go?”", ok: false, why: "After “do you think” the order is normal." }],
            full: [
              { text: "“Did she look as if she was being taken against her will?”", ok: true, why: "“As if” + past, and “against her will”: a fixed phrase." },
              { text: "“Did she look like if they were taking her by force?”", ok: false, why: "“Como si” is “as if”, never “like if”." },
              { text: "“Did she seem that she didn't want to go?”", ok: false, why: "“Seem” doesn't take “that” like this: “Did it seem that…?” or “Did she seem unwilling?”" }] } },
          { say: ["“Wil Hask, the ferryman. She had her bag and her slippers. She wasn't afraid. She was angry.”", "“Wil Hask, the ferryman, was taking her in his boat. She had her bag on her knees and her slippers on her feet. She didn't look afraid. She looked very angry.”",
          "“Wil Hask had her in his boat. Bag on her knees, slippers on her feet. She didn't strike me as frightened. Furious, more like.”"], options: {
            easy: [
              { text: "“Which way did they go?”", ok: true, why: "“Which way” + did + subject + verb: a question about direction." },
              { text: "“Which way they went?”", ok: false, why: "The question needs “did”: “Which way did they go?”" },
              { text: "“To where did they went?”", ok: false, why: "After “did”, the base verb: “Where did they go?”" }],
            mid: [
              { text: "“Do you have any idea where they were going?”", ok: true, why: "Inside a question, the order is normal: “where they were going”." },
              { text: "“Do you have any idea where were they going?”", ok: false, why: "Don't change the order after “where” here." },
              { text: "“Do you have any idea where they were go?”", ok: false, why: "It needs “were going”." }],
            full: [
              { text: "“Any idea where they were heading?”", ok: true, why: "Short and natural. “Head” somewhere: to go in that direction." },
              { text: "“Any idea where were they heading?”", ok: false, why: "In an indirect question the subject goes first: “where they were heading”." },
              { text: "“Have you idea of where they headed to?”", ok: false, why: "“Have you any idea where they were heading?”: “any idea”, and no “of”." }] } },
          { say: ["“North. To Hush Island, and then to the Shut Mouth. Hask came back alone, white like paper. Since then, something cries there every night.”", "“They went north, past Hush Island, towards the Shut Mouth, which is the way out to the sea. Hask came back alone, and his face was white. Since that night we have heard something over there that complains about its stomach.”",
          "“North, past Hush Island, towards the Shut Mouth. Hask came back by himself, white as a sheet. And every night since, we've heard something up there moaning about its stomach.”"], options: {
            easy: [
              { text: "“What should I do?”", ok: true, why: "The simplest question for advice, and the best: “should” + subject + verb." },
              { text: "“What I should do?”", ok: false, why: "In a question “should” goes first: “What should I do?”" },
              { text: "“What should I to do?”", ok: false, why: "After “should” there is no “to”: “What should I do?”" }],
            mid: [
              { text: "“What would you do if you were in my place?”", ok: true, why: "An imaginary situation: “would” + “if you were”." },
              { text: "“What will you do if you were in my place?”", ok: false, why: "With “if you were” we use “would”." },
              { text: "“What would you do if you would be me?”", ok: false, why: "Don't use “would” after “if”." }],
            full: [
              { text: "“What would you do if you were me?”", ok: true, why: "Second conditional: the natural way to ask for somebody's advice." },
              { text: "“What would you do if you would be me?”", ok: false, why: "No “would” after “if”: “if you were me”." },
              { text: "“Can you give me an advice?”", ok: false, why: "“Advice” is uncountable: “some advice” or “a piece of advice”." }] } },
        ],
        end: ["“You shouldn't go straight there,” says Wenna. “Go to Hush Island first. There's an empty tent. Oda slept in it on the first night, and she left some papers. We can't read them.” She looks at the dark. “And you had better eat something. You're thin.”",
          "“If I were you, I wouldn't go there directly,” says Wenna. “Go to Hush Island first. Oda slept in a tent there on the first night, and she left some papers. None of us can read them.” Then she looks at you. “And eat something before you go, because you are very thin.”",
          "“If I were you, I wouldn't go straight in,” says Wenna. “Try Hush Island first. There's a tent there that Oda slept in the first night, and she left some papers behind. Not that any of us can read them.” She peers at you. “And you'd better have something to eat before you go. There's nothing of you.”"],
        fail: "“The mud speaks more clearly,” says Wenna. “Ask me again. What do you want to know about that night?”" },
      { type: "fight", at: "hush_island", foes: [troll], go: "Go to the empty tent on Hush Island", text: "A big green troll is sitting in front of the tent with Oda's spare slippers on two of its fingers. You ask it, in a whisper, to move. It gets up. It doesn't whisper.", won: "The troll walks into the water and leaves an arm behind. It will grow another by Friday. The slippers are only a little wet. Inside the tent, under the pillow, there are some papers." },
      { type: "read", at: "hush_island", flag: "bell", title: "Oda's note", prop: "ui_read", go: "Read the papers in the tent",
        text: [`Oda has written four short lines:

Big stomach, very round. It makes a strange noise when he moves.
Every night the pain comes back.
Lie down? No! Somebody told him to rest. He should MOVE.
Look at the first letters. I can't write more: he reads everything.`,
        `There are only four lines, which were written very quickly:

Belly very big, and something inside it rings when he turns over.
Every medicine that I have tried has been useless.
Lying down is the worst thing that he could do. Somebody told him to rest.
Look at the first letter of each line, whoever you are. He reads everything that I write, so I can't say it more clearly.`,
          `There are only four lines, in a hurried hand:

Belly swollen, and there's something in it that rings when he turns over.
Every remedy so far has been a waste of good honey.
Lying down is the worst thing he could do. Some fool advised him to rest.
Look down the edge of the page, whoever you are. He reads everything I write, so I can't be plainer.`],
        question: "What is wrong with Oda's patient?",
        choices: [
          { text: "There is a bell in his stomach.", ok: true, result: "B, E, L, L. The patient has swallowed a bell! That is why his stomach hurts, and that is why it makes a noise. And he is lying down, because somebody told him to rest. You think you know now where he is lying, and why the tide has stopped." },
          { text: "He has eaten too much soup.", ok: false, result: "Oda says: look at the first letters. You look, but the wind takes the paper out of your hand before you have finished. It is something in his stomach that makes a noise. You can come back and read it again." },
          { text: "He needs more rest.", ok: false, result: "It is the opposite: he should move! There was something else, in the first letters, but the wind takes the paper out of your hand. You can come back and read it again." },
        ] },
      { type: "choose", at: "tide_mouth", go: "Go to the Shut Mouth", title: "Something is lying across the channel", prop: "potion",
        text: [`The roots here are as tall as churches. Between them there should be a river, running to the sea. There isn't. There is a hill, wrapped in bandages, and it is breathing.

“Doctor!” says the hill. “My third neck feels funny!”

“Your third neck is fine,” says a tired voice somewhere behind it. “You should get up.”

“I can't get up. I have to rest. I am dying.” One of its heads turns, very slowly, and sees you. “Doctor,” it says, “there is a draught.”`,
        `The roots here are as high as churches. A river should be running between them, out to the sea. Instead, there is something as big as a hill, covered in old grey bandages, and it is breathing.

“Doctor!” it cries. “My third neck feels strange!”

“There is nothing wrong with your third neck,” says a tired voice from behind it. “You should get up.”

“Get up? When I am so ill? I was told to rest.” One of its heads turns slowly and looks at you. “Doctor,” it says in a different voice, “somebody has come in.”`,
          `The roots here rise as high as churches. A river ought to be running between them, out to the sea. What there is instead is a hill, wrapped from end to end in grey bandages, and the hill is breathing.

“Doctor!” it wails. “I've a funny feeling in my third neck!”

“There's nothing the matter with your third neck,” says a weary voice somewhere behind it. “What you ought to do is get up.”

“Get up? In my condition? I was told to rest.” One of its heads swings round, very slowly, until it is looking straight at you. “Doctor,” it says, in quite a different tone, “somebody has let in a draught.”`],
        question: "You have found Oda, and what stops the tide. What now?",
        choices: [
          { text: "Shout to Oda that you will be back.", result: "“Take your time,” says the tired voice. “I've still got half an egg.” The beast closes its eyes again. You know what it is now. Moving it is another matter: get ready, and go in when you feel strong enough." },
          { text: "Walk backwards, very slowly.", result: "“It's gone,” says one of the heads. “I think it was the fever.” You know what it is now. Come back for it, and for Oda, when you feel strong enough." },
        ] },
    ],
    reward: { xp: 215, shards: 9, items: ["potion", "aegis"], piece: "knee_staff", best: ["amulet"] },
  },

  // Solo toca cuando la última misión ha dejado algo pendiente en la salida al mar.
  m04_5: {
    code: "M04-X", hunt: true, title: "Visiting Hours", kind: "Boss hunt", minutes: 15, after: ["m04_4"], bestAt: 9,
    about: "Go back to the Shut Mouth, bring Oda home and let the tide run again.",
    intro: [`Hunter,

You have already seen what is lying in the Shut Mouth. It is still there. Oda Thrush is still with it, the water still doesn't move, and the fever is coming back to Kneedeep.

There is nothing to find out this time. Go from the landing to the Shut Mouth, and go in when you are ready.

If something was missing the last time, you can still look for it on the way. When you arrive, you will see a list of what helps you and what you don't have.

Take potions. Good luck.`,
      `Hunter,

You have already met Oda's patient, so I don't need to describe him. He hasn't moved, the tide hasn't come back, and the people in Kneedeep are beginning to give each other advice again.

This time there is nothing to investigate. Go from the landing to the Shut Mouth, and go in when you feel ready.

If there was something that you didn't manage to do last time, you can still do it on the way. When you arrive, you will see a list of the things that will help you and the things that you don't have.

Take some potions with you, and good luck.`,
          `Hunter,

You've already met Oda's patient, so there's no need for me to describe him. He hasn't stirred, neither has the tide, and in Kneedeep people are starting to give each other advice again.

There's nothing left to find out. Make your way from the landing to the Shut Mouth, and go in when you feel ready.

If there was anything you had to do without last time, it's still out there and worth a detour. When you arrive you'll see a list of what you have on your side and what you're missing.

Take potions. And good luck.`],
    steps: [{ type: "lair", at: "tide_mouth", go: "Go to the Shut Mouth and set the tide free" }],
    reward: { xp: 180, shards: 8, items: ["potion", "amulet"] },
  },
};

// Sucesos de los puntos del manglar. Acertar da el premio; fallar cuesta algo de vida.
export const KNEE_EVENTS = [
  { title: "Two doctors", npc: "npc_corvin", prize: { items: ["potion"] },
    text: ["Two doctors look at your tongue. “You should drink this every morning,” says the first one. “You shouldn't drink anything that he gives you,” says the second one. “He isn't a doctor. He sells paint.”",
      "Two doctors look at your tongue. “Drink a glass of this every morning,” says the first one, and he gives you something blue. “I wouldn't drink it if I were you,” says the second one quietly. “I have known him for years. He sells paint.”",
          "Two doctors inspect your tongue. “A glass of this every morning,” says the first. “I wouldn't, if I were you,” says the second, quietly. “I've known him for years. He's in paint.”"],
    question: "What do you do with the glass?",
    choices: [{ text: "Leave it, politely.", ok: true, result: "The second doctor was right: the glass has started to eat the table. She gives you something better, in a bottle that isn't smoking." },
      { text: "Drink it.", ok: false, result: "It is paint. It is a very nice blue, and so are your teeth." },
      { text: "Drink half of it.", ok: false, result: "Half a glass of paint is still paint." }] },
  { title: "The frog's warning", prop: "ui_read", prize: { shards: 3 },
    text: ["A sign says: “You don't have to feed the frogs. But you mustn't stand on the green stones. They are not stones.”",
      "There is a sign next to a pond: “You don't have to feed the frogs. However, you really shouldn't step on the green stones, because they are not stones.”",
          "A sign reads: “Visitors are under no obligation to feed the frogs. They are, however, strongly advised to keep off the green stones, which aren't.”"],
    question: "How do you cross the pond?",
    choices: [{ text: "On the grey stones.", ok: true, result: "You cross with dry feet. Behind you, the green stones yawn. On the last grey stone somebody has forgotten three shards." },
      { text: "On the green stones.", ok: false, result: "They aren't stones. They are heads. Luckily, they had already had lunch." },
      { text: "You stop to feed the frogs first.", ok: false, result: "You don't have to, but you do it, and now there are two hundred of them. One bites your finger by mistake." }] },
  { title: "A letter for the healer", prop: "ui_read", prize: { items: ["scroll"] },
    text: ["You find a letter: “Dear doctor, I fell off the roof on Monday. On Tuesday I went up again to find my hat. I fell again. Should I go up for my hat today?”",
      "You find a letter: “Dear doctor, on Monday I fell off my roof. On Tuesday I climbed up again to get my hat, and I fell off again. The hat is still up there. What should I do on Wednesday?”",
          "You find a letter: “Dear doctor, on Monday I came off the roof. On Tuesday I went back up for my hat, and came off again. The hat is still there. I was wondering about Wednesday.”"],
    question: "What should you answer?",
    choices: [{ text: "“You should buy a new hat.”", ok: true, result: "You leave your answer under the stone. The next minute somebody has already changed it for a scroll, with a thank-you note and a drawing of a hat." },
      { text: "“You should go up more slowly.”", ok: false, result: "A moment later you hear a shout, and a hat lands on your head. Then its owner does." },
      { text: "“You shouldn't write to doctors.”", ok: false, result: "Somebody was watching you from the roof, and throws a tile. A good throw, for a person with two broken arms." }] },
  { title: "The very polite crocodile", npc: "mangrove_croc", prize: { items: ["aegis"] },
    text: ["A crocodile looks at you from the water. “You ought to come closer,” it says. “I can't hear you.” You haven't said anything.",
      "A crocodile is looking at you from the water. “Come a little closer,” it says. “I couldn't hear what you said.” But you haven't said anything.",
          "A crocodile regards you from the shallows. “You really ought to come a bit closer,” it says. “I'm afraid I didn't quite catch that.” You haven't opened your mouth."],
    question: "What do you do?",
    choices: [{ text: "Speak louder, from where you are.", ok: true, result: "“NO, THANK YOU,” you shout. The crocodile sighs. “Everybody says that,” it says, and swims away. Where it was lying there is a small shield, with tooth marks." },
      { text: "Go a little closer.", ok: false, result: "It can hear you perfectly well now. It heard you the first time." },
      { text: "Sit down next to it.", ok: false, result: "It is the nicest conversation of its week. It is a short one." }] },
];
