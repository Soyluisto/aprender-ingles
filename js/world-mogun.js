// Zona 1: The Desert of Mogun Okro (sin DOM). El formato está explicado en world-data.js.
// Un texto puede ser una frase o dos versiones: [fácil (A1-B1), completa (B2-C2)]. Las opciones escritas de las charlas también: { easy, full }.

const NAHLI = {
  name: "Nahli of the Khule", sprite: "npc_nahli",
  persona: "A water carrier of the Khule, a desert tribe. Quick, practical and worried. Her stubborn brother Besko left before sunrise yesterday to fetch water, with a rope, two jars and his goat Duchess, and did not come back. He walked towards the Broken Aqueduct. She answers exactly what she is asked and gets impatient with vague questions. She does not know where he is now.",
};
const BESKO = { name: "Besko the goatherd", sprite: "npc_besko" };
const MARN = { name: "Marn, the diggers' cook", sprite: "npc_marn" };
const ILVANE = { name: "Ilvane, mapmaker", sprite: "npc_ilvane" };
const DRUSK_TALK = {
  name: "Forewoman Drusk", sprite: "boss_drusk",
  persona: "Ogre forewoman of the diggers who loot the buried city of Okro. Slow, suspicious and proud of never being fooled. The player shows her something wrapped in cloth and says it is the treasure (it is only an old jar). She asks what it is, where they found it and what happened, and believes a story only if the past details are clear and do not contradict each other. She never opens the cloth herself during the talk.",
};
const AMRI = {
  name: "Amri the sentry", sprite: "npc_amri",
  persona: "Night sentry of the Khule. Proud, exact, a little offended when people doubt her. On the night Idrel's caravan disappeared she saw it stop at sunset next to the well, close to Khule Camp. There were six camels. Later she heard a deep sound, like a heavy stone being dragged, and in the morning there was nothing there. She never lies and she did not leave her post.",
};
const YUSK = {
  name: "Yusk the merchant", sprite: "npc_yusk",
  persona: "A smooth merchant at Trader's Rest. He owed Idrel thirty shards and everybody knows it, so he is nervous. He saw her caravan at midnight, camped next to the well, not far from Trader's Rest. He did not go near it, because of the debt. He is telling the truth. He is offended by accusations but answers clear, polite questions.",
};
const IDREL = {
  name: "Idrel, caravan leader", sprite: "npc_idrel",
  persona: "A calm, white-haired caravan leader who followed the moving well for ten nights and came back alive. She knows three things: the creature hates coarse salt, the salt that crunches under your boots; it fights by flooding the hollow, so the old sluice in the aqueduct should be opened first; and the last register of the water keepers is in the Hall of Jars. She does not describe the creature: she says people never believe her. She gives advice only when asked.",
};

// ---------------------------------------------------------------- semijefes y boss
export const DRUSK = { name: "Forewoman Drusk", sprite: "boss_drusk", trait: "tough" };
export const KHARZIM = { name: "Kharzim the Carrion King", sprite: "boss_kharzim", trait: "fierce" };
const UMMORA = {
  name: "Ummora, the Walking Well", sprite: "boss_ummora", hp: 320, atk: 25,
  phases: [{ at: 1, shell: 0.55 }, { at: 0.67, flood: 0.08, text: "She opens her mouth and the stolen water comes out. The hollow is filling up!", dry: "She opens her mouth and the stolen water comes out, but it runs away through the open sluice. She did not expect that." }, { at: 0.34 }],
  floodText: "The water rises", stunText: "Someone behind you beats the bronze drum.",
  rage: { at: 0.34, topics: [], text: "She sinks into the sand. Then, all around you, the voices of everyone who ever came down here begin to ask you questions." },
  finishers: ["a question in the past (Did…? What had…?)", "reported speech (they asked me whether…)", "a past perfect (had done)"],
};

const FOES = {
  gnoll: ["Dune Gnoll", "gnoll", "fierce"], scorpion: ["Black Sand Scorpion", "scorpion", "armoured"], robber: ["Okro Tomb Robber", "tomb_robber"],
  guard: ["Renegade Caravan Guard", "caravan_guard", "tough"], devil: ["Dust Devil", "dust_devil", "fierce"], worm: ["Sandworm", "sandworm", "tough"],
  wight: ["Thirst Wight", "wight", "leech"], basilisk: ["Salt Basilisk", "salt_basilisk", "armoured"], orc: ["Blood Orc Raider", "blood_orc", "fierce"], lamia: ["Dune Lamia", "lamia", "leech"],
};
const { gnoll, scorpion, robber, guard, devil, worm, wight, basilisk, orc, lamia } = FOES;

export const MOGUN = {
  name: "The Desert of Mogun Okro", dungeon: "desert", level: 1, map: "img/world-mogun.png", theme: "desert", start: "last_signpost",
  intro: "A sea of dunes on top of a city that lent water to everybody and kept count. Now there is one well left, and for ten nights nobody has come back from it.",
  points: {
    last_signpost: { name: "The Last Signpost", icon: "ui_home", x: 49.5, y: 93, text: "Twelve arrows. Eleven of them point to places that are no longer there." },
    traders_rest: { name: "Trader's Rest", icon: "shop", x: 17, y: 89, text: "Awnings, gossip and unfair prices. The camels look down on everybody equally.",
      later: [["verdict", "blame", "Awnings and gossip. The best stall is closed, and there is a paler square on the ground where Yusk's carpet used to be."]] },
    khule_camp: { name: "Khule Camp", icon: "fire0", x: 17, y: 67, text: "Woven tents, a good fire and a long row of empty jars. The Khule will always share the fire. The water is another matter.",
      later: [["fate", "seal", "Woven tents and full jars. Every evening someone picks up a drum or clears their throat, and nobody jokes about it."], ["fate", "free", "Woven tents and full jars. The children have learnt to swim, which nobody here had ever needed to do."]] },
    petrified_grove: { name: "The Petrified Grove", icon: "ui_mistakes", x: 83, y: 86, daily: true, foes: [scorpion, gnoll, orc], text: "Red trees made of stone. When the wind blows, they click." },
    diggers_camp: { name: "Diggers' Camp", icon: "ui_mistakes", x: 82, y: 66, daily: true, foes: [robber, guard], text: "Shovels, pulleys and holes. The diggers sell Okro by the kilo." },
    vultures_table: { name: "Vulture's Table", icon: "ui_mistakes", x: 85, y: 12, daily: true, foes: [scorpion, orc], text: "A flat rock from which you can see the whole desert. So can the vultures." },
    broken_aqueduct: { name: "The Broken Aqueduct", icon: "ui_mistakes", x: 81, y: 32, daily: true, foes: [basilisk, lamia], text: "It used to carry water to Okro. Now it carries lizards.",
      later: [["fate", "free", "There is water in it. A thin line, but it runs, and it sounds like people talking in another room."]] },
    sunken_streets: { name: "The Sunken Streets", icon: "ui_mistakes", x: 50, y: 54, daily: true, foes: [robber, wight], text: "What is left of Okro. You go in through the roofs." },
    hall_of_jars: { name: "The Hall of Jars", icon: "ui_mistakes", x: 50, y: 38, daily: true, foes: [wight, robber], text: "Thousands of jars, each with a name, a date and a debt." },
    singing_dunes: { name: "The Singing Dunes", icon: "ui_mistakes", x: 25, y: 41, daily: true, foes: [devil, worm, gnoll], text: "The sand hums when the wind blows, nearly always out of tune." },
    salt_flats: { name: "The Salt Flats", icon: "ui_mistakes", x: 14, y: 11, daily: true, foes: [worm, basilisk], text: "White as far as you can see. A footprint here lasts for years." },
    crossroads: { name: "The Crossroads", x: 50.3, y: 66.2, fork: true, text: "Three roads and no signpost. Whoever planned this had a sense of humour." },
    aqueduct_fork: { name: "The Eastern Fork", x: 77, y: 45.5, fork: true, text: "One road goes down to the diggers, one goes up to the arches, and one goes into the ruins. All three look like a mistake." },
    the_well: { name: "The Well of Okro", icon: "well_dry", over: "well", x: 50, y: 14, lair: true, text: "The only well in the desert, at the bottom of a deep hollow. The sand around it is wet, and it should not be.",
      later: [["fate", "seal", "The stones are back in their place. If you put your ear to the ground you can hear something breathing, very slowly."], ["fate", "free", "An empty hollow and a wide, shining track that goes north. The water comes up on its own now."]] },
  },
  // Caminos: [de, a, puntos pequeños entre medias, trazado en píxeles del mapa de 384x512]. tools/paint_roads.py pinta los que no venían en el dibujo.
  roads: [
    ["last_signpost", "crossroads", 1, [[222, 472], [236, 425], [226, 372]]], ["last_signpost", "petrified_grove", 1, [[238, 487], [262, 466]]],
    ["crossroads", "traders_rest", 1, [[178, 362], [150, 385], [110, 405]]], ["traders_rest", "khule_camp", 1, [[64, 400]]], ["crossroads", "sunken_streets", 0, [[190, 310]]],
    ["crossroads", "diggers_camp", 1, [[215, 340], [262, 342]]], ["petrified_grove", "diggers_camp", 1, [[340, 412], [338, 380]]], ["diggers_camp", "aqueduct_fork", 1, [[322, 292], [316, 256]]],
    ["aqueduct_fork", "broken_aqueduct", 0, [[300, 208]]], ["aqueduct_fork", "hall_of_jars", 1, [[262, 236], [228, 226]]], ["broken_aqueduct", "vultures_table", 1, [[298, 138], [306, 112]]],
    ["sunken_streets", "hall_of_jars", 0], ["hall_of_jars", "the_well", 1, [[188, 160], [192, 118]]], ["khule_camp", "singing_dunes", 1, [[64, 296], [78, 252]]],
    ["singing_dunes", "salt_flats", 1, [[72, 172], [60, 126]]], ["salt_flats", "the_well", 1, [[96, 72], [128, 58], [150, 62]]], ["singing_dunes", "sunken_streets", 1, [[108, 262], [148, 297]]],
  ],
  quests: ["m01_1", "m01_2", "m01_3", "m01_4", "m01_5"],
  elites: [
    { ...DRUSK, at: "diggers_camp", text: "Forewoman Drusk is counting shovels. One is missing, and she is looking at you. You can walk past her or give her a reason to stop counting." },
    { ...KHARZIM, at: "singing_dunes", text: "On top of the highest dune sits a gnoll with a crown made of ribs. He has not finished with the previous owner. You can go round the dune, or you can go up." },
  ],
  // El boss: aparece al terminar la última misión y es un reto aparte (se puede bajar en ese momento o cuando toque m01_5). prep = lo que se consigue en las misiones y ayuda; se puede volver a intentar en su punto.
  lair: { at: "the_well", after: "m01_4", foe: UMMORA, power: 1.3, go: "Go down and fight", pending: "Something still has the water, at",
    text: "The hollow is quiet, in the way a room is quiet when somebody has just stopped talking. Whatever has the water is down there.",
    warning: "This fight is much harder than anything else in the desert, and almost nobody wins the first time. If you fall, you wake up in Vell.",
    prep: {
      salt: { effect: "shell", at: "salt_flats", yes: "Coarse salt: it softens whatever armour it has.", no: "You don't have the right salt. Look for it in the Salt Flats.", again: "Look for the right salt", text: "Somewhere in all this white is the coarse salt Idrel told you about. The people who worked here left their questions scratched on the ground.", won: "You fill a bag with salt that crunches. This is the right one.", lost: "It turns to powder in your hand. Not this one." },
      sluice: { effect: "flood", at: "broken_aqueduct", yes: "The sluice is open: the hollow can't fill with water.", no: "The sluice is stuck. It can be opened at the Broken Aqueduct.", again: "Try the sluice again", text: "The sluice has three bolts, and each one has a question on it. The engineers of Okro did not trust people who could not read.", won: "The last bolt slides back, and far below a door opens with a long groan.", lost: "The bolts slide back into place, one after another. You could swear they are laughing." },
      drum: { effect: "stun", when: ["drum", "trick", "keep"], yes: "You have the bronze drum. When it hears it, it forgets to hit back for a moment.", no: "You don't have the drum. There is nothing to be done about that now." },
    },
    end: { save: "fate", npc: { name: "Ummora, asleep", sprite: "boss_ummora" },
      text: [`Ummora does not die. She coughs, and out come eleven wet, surprised people, two camels and a bucket. Then she puts her head down on the sand.

“She was asleep before there was a city,” says an old Khule woman. “They put a well around her neck and sang to her every night so that she stayed. Then the singing stopped.”

Everybody looks at you.`,
      `Ummora doesn't die. She coughs, and out come eleven soaked and astonished people, two camels and a bucket. Then, with enormous care, she lays her head on the sand.

“She was sleeping here long before there was a city,” says an old Khule woman. “They built a well around her neck and sang to her every night so that she would never leave. Nobody asked whether she minded. And then one night the singing stopped.”

It takes you a moment to realise that they are all waiting for you to decide.`],
      question: "What will you do with her?",
      choices: [
        { id: "seal", text: "Keep her here, and make sure someone sings.", result: "You put the stones back together. That night the Khule sing, badly, and she sleeps. There will be water tomorrow and every day after, as long as somebody remembers the song.", gift: { shards: 6, items: ["aegis"] } },
        { id: "free", text: "Take the stones off her neck and let her go.", result: "It takes forty people and a camel. When the last stone falls she looks at you for a long time, and then she goes north, leaving a line of wet sand. By morning there is water in the aqueduct for the first time in three hundred years.", gift: { shards: 6, items: ["amulet"] } },
      ] },
  },
};

export const MOGUN_QUESTS = {
  m01_1: {
    code: "M01-1", bestAt: 4, title: "Where Did Besko Go?", kind: "Rescue", minutes: 12,
    about: "Find Besko and bring him back to his sister.",
    intro: [`Hunter,

This time you are going to the desert. A people called the Khule live there, in tents, with their goats. They need our help.

One of them, Besko, went out to look for water with his favourite goat, Duchess. He didn't come back. He knows the desert very well, so his family don't think that he is lost. They think that something happened to him.

His sister Nahli is waiting for you at Khule Camp. She was the last person who spoke to him. Ask her good questions: when he left, where he was going, what he had with him. Then follow his steps.

Take water. There isn't much of it there.`,
      `Hunter,

You're off to the desert this time. The Khule, who live out there in tents with their goats, have asked us for help, and they are not people who ask lightly.

One of them, a goatherd called Besko, set out to fetch water with his favourite goat, Duchess, and never came back. He knows that desert better than anybody, so his family don't believe he has simply lost his way. Something must have happened to him.

His sister Nahli is expecting you at Khule Camp. She was the last person to speak to him, so ask her whatever you need: when he left, where he was heading, what he had with him. After that, it's a matter of following in his footsteps.

Take water with you. There is very little of it to be had out there.`],
    steps: [
      { type: "talk", at: "khule_camp", npc: NAHLI, go: "Ask Nahli about her brother at Khule Camp",
        scene: "At the camp of the Khule. The player has offered to look for Nahli's brother Besko, who has not come back. The player has to ask her questions to find out what happened; she answers with the facts she knows.",
        open: ["“You are the hunter? Good. My brother Besko didn't come back. Ask me what you need. But ask well: the sun won't wait.”",
          "“So you're the hunter. Good. My brother went out for water and he hasn't come back, which isn't like him: he's never late for food. Ask me whatever you need to know. Just ask properly. I haven't got all day, and nor has he.”"],
        goals: [
          { id: "when", text: "Find out when he left", rule: "The player has asked a clear question about when Besko left or how long he has been away." },
          { id: "where", text: "Find out where he was going", rule: "The player has asked a clear question about where Besko went, which way he walked, or where he was seen last." },
          { id: "what", text: "Find out what he had with him", rule: "The player has asked a clear question about what Besko took, carried or wore, or who or what was with him." },
        ],
        script: [
          { say: ["“Start at the beginning. What do you want to know?”", "“Well? Start at the beginning.”"], options: {
            easy: [
              { text: "“When did he leave?”", ok: true, why: "Did + subject + base verb: “When did he leave?”" },
              { text: "“When he left?”", ok: false, why: "Questions in the past need “did”: “When did he leave?”" },
              { text: "“When did he left?”", ok: false, why: "After “did” the verb goes back to its base form: “When did he leave?”" }],
            full: [
              { text: "“How long had he been gone before you started to worry?”", ok: true, why: "The past perfect puts his absence before her worry: “How long had he been gone…?”" },
              { text: "“Since when he is missing?”", ok: false, why: "Use “How long has he been missing?”: present perfect, with the auxiliary before the subject." },
              { text: "“How long time ago he went?”", ok: false, why: "It is “How long ago did he go?”, with no “time” and with “did”." }] } },
          { say: ["“Yesterday, before the sun. What else?”", "“He left yesterday, well before sunrise. He'd been awake all night, talking to the goat. What else?”"], options: {
            easy: [
              { text: "“Where was he going?”", ok: true, why: "Was + subject + -ing: a plan in the past that was in progress." },
              { text: "“Where he was going?”", ok: false, why: "In a question the verb goes before the subject: “Where was he going?”" },
              { text: "“Where did he going?”", ok: false, why: "Mix of two forms. Say “Where was he going?” or “Where did he go?”" }],
            full: [
              { text: "“Did he say which way he was heading?”", ok: true, why: "Inside another question the order is normal: “which way he was heading”." },
              { text: "“Did he say which way was he heading?”", ok: false, why: "In an indirect question there is no inversion: “which way he was heading”." },
              { text: "“Did he told you his way?”", ok: false, why: "After “did” comes the base form: “Did he tell you which way he was going?”" }] } },
          { say: ["“To the aqueduct. He always goes there. Anything else?”", "“Towards the Broken Aqueduct, the way he always does. Anything else?”"], options: {
            easy: [
              { text: "“What did he have with him?”", ok: true, why: "With “have” in the past, the question also needs “did”: “What did he have?”" },
              { text: "“What had he with him yesterday, no?”", ok: false, why: "Say “What did he have with him?” And English has no “no?” at the end." },
              { text: "“What does he took?”", ok: false, why: "For yesterday, use “did” and the base form: “What did he take?”" }],
            full: [
              { text: "“Is there anything he'd never have left behind?”", ok: true, why: "“Would never have left” imagines a past that did not happen. And her answer is a clue." },
              { text: "“Is there anything he would never left behind?”", ok: false, why: "After “would” you need “have” for the past: “he would never have left behind”." },
              { text: "“What things he carried, more or less?”", ok: false, why: "The question needs “did”: “What was he carrying?” or “What did he take with him?”" }] } },
        ],
        end: ["“Two jars, a rope and Duchess,” says Nahli. “Duchess is the goat. He never goes anywhere without her. He makes marks on the stones when he walks, so he can find the way back. Look for them on the aqueduct.”",
          "“Two jars, a rope and Duchess. That's the goat. He'd forget his own head before he left her behind.” Nahli lowers her voice. “He scratches marks on the stones as he goes, so that he can find his way home. If he got as far as the aqueduct, that's where they'll be.”"],
        fail: "“Those are not questions,” says Nahli. “Those are noises. Think about what you need to know, and then ask me.”" },
      { type: "read", at: "broken_aqueduct", title: "Marks on the stone", prop: "mural", go: "Look for Besko's marks at the Broken Aqueduct",
        text: [`There are small marks on the third arch. Besko wrote them with a knife:

“There is no water here. I heard voices, so I hid behind the wall. Four people with shovels walked past. They were looking for the well. Duchess ate one of their hats. They saw us. I am going to run to the high rock, not to the camp. I don't want to show them my family.”`,
        `Somebody has scratched a message into the third arch, more and more quickly towards the end:

“Dry, as usual. Hid behind the wall when I heard voices: four of them, with shovels, arguing about how to find the well. They would have gone past if Duchess hadn't eaten a hat. If I made for the camp I would lead them straight to my family, so it will have to be the high rock. Nahli, if you are reading this, it was not my fault. It was the goat's.”`],
        question: "Why didn't Besko run back to the camp?",
        choices: [
          { text: "He didn't want the diggers to find his people.", ok: true, result: "He chose the harder road to protect them. The marks point to the flat rock in the north: Vulture's Table." },
          { text: "The camp was too far away.", ok: false, result: "He says nothing about distance. He was afraid of leading the diggers to his family. The marks point to the flat rock in the north: Vulture's Table." },
          { text: "He wanted to look for his goat.", ok: false, result: "The goat was with him all the time, eating a hat. He stayed away from the camp to protect his family. The marks point to Vulture's Table." },
        ] },
      { type: "fight", at: "vultures_table", foes: [scorpion], go: "Climb Vulture's Table and look for Besko", text: "Something shiny is half buried at the top. It is one of Besko's jars. Around it, the sand moves, and a black sting comes up very slowly, like a hand in a classroom.", won: "The scorpion stops moving. From up here you can see the whole desert." },
      { type: "read", at: "vultures_table", title: "The view from the rock", prop: "ui_read", go: "Work out where they are keeping Besko",
        text: [`You look down and see three groups of people.

To the west there is a camp with camels. People are buying and selling, and children are running about.
To the south there is a camp with big holes and ropes. A man is sitting on the ground next to a tent. Two guards are standing behind him, and a cook is feeding a goat.
In the middle, among the blue roofs, somebody is digging alone.`,
        `Three groups of people are visible from the edge.

To the west, a camp with camels, where the only thing anybody is losing is money.
To the south, a camp full of trenches and pulleys. A man is sitting beside a tent with the air of someone who has been asked the same thing many times. Neither of the two guards behind him looks as if he were enjoying it. A cook is feeding carrots to a goat.
Between the blue roofs, someone who would clearly rather not be seen is digging alone.`],
        question: "Where is Besko?",
        choices: [
          { text: "In the camp with the holes, to the south.", ok: true, result: "Two guards, one goat and a man who doesn't answer questions. That is the Diggers' Camp." },
          { text: "In the camp with the camels, to the west.", ok: false, result: "That is Trader's Rest: people are only buying and selling there. The man with guards, and the goat, are in the camp to the south." },
          { text: "Among the blue roofs, alone.", ok: false, result: "That person is free and has no goat. The man with two guards is in the camp to the south." },
        ] },
      { type: "choose", at: "diggers_camp", save: "goat", go: "Get Besko out of the Diggers' Camp", npc: MARN,
        text: [`The guards are bored. “Take him, please,” says one. “We ask him where the well is. Every day he sends us to a different place, and there is never a well.”

But Besko doesn't stand up. “I'm not going without Duchess,” he says. “I lost her to the cook. We were playing dice.”

Marn, the cook, puts his hand on the goat's head. “She is mine now. But I like games. Answer my questions about yesterday, and you can have her. Or you can pay.”`,
        `The guards make no attempt to stop you. “Take him, for pity's sake,” says one. “We've asked him where the well is every day, and every day he's sent us somewhere new. We've dug nine holes.”

Besko, however, stays exactly where he is. “Not without Duchess,” he says, and looks at his feet. “There was a game of dice. I may have been a little too confident.”

The goat is standing next to Marn, the cook, who is scratching her between the ears. “Fairly won,” says Marn. “Mind you, I never say no to a game. A few questions, answered properly, and she's yours. Or two shards. I'm not a monster.”`],
        question: "How do you get the goat back?",
        choices: [
          { id: "win", text: "Accept Marn's game of questions.", result: "Marn pulls up two boxes. The guards sit down to watch, and one of them starts taking bets." },
          { id: "pay", text: "Pay two shards for the goat.", cost: 2, result: "Marn takes the shards and says goodbye to Duchess for much longer than is comfortable. Besko is already walking towards the stone trees." },
          { id: "night", text: "Come back at night and untie her.", result: "The knot is easy. The bell round her neck is not. Behind you somebody shouts, and Duchess runs off with a digger's bag in her mouth. In the bag there is a rune shield.", gift: { items: ["aegis"] } },
        ] },
      { at: "diggers_camp", on: "goat", by: {
        win: { type: "trial", of: 4, need: 3, npc: MARN, go: "Win Duchess back from Marn", text: "Marn counts on his fingers. “Four questions. Three good answers, and she goes with you.”",
          won: "Marn holds out his hand. “That was a pleasure. Nobody here ever answers me.” The diggers clap. From now on they will let you pass, and Marn sends word to his cousins in the market of Vell: you are to be charged like family.", lost: "“Close,” says Marn, and gives Duchess another carrot. “I have all day. Have you?”" },
        pay: { skip: true }, night: { skip: true },
      } },
      { at: "petrified_grove", on: "goat", type: "fight", go: "Take Besko and Duchess through the Petrified Grove", by: {
        win: { foes: [orc], text: "The diggers let you go, but the raiders of the grove have made no such agreement. An orc painted in dry blood steps out from behind a tree and looks at the goat with interest." },
        pay: { foes: [orc], text: "Halfway through the grove, an orc painted in dry blood steps out from behind a tree and looks at the goat with interest." },
        night: { foes: [guard, gnoll], text: "Two sets of footsteps are following the sound of the bell: a guard who wants his bag back, and a gnoll who would be happy with the goat." },
      }, won: "Nahli meets you at the edge of the camp. She shouts at Besko for a long time and then hugs him. “I heard something out there, at night,” he tells you, when he can breathe. “Stone. Like someone dragging a very heavy stone across the sand. It went right past our tents.”" },
    ],
    reward: { xp: 80, shards: 3, items: ["potion", "scroll"], piece: "mogun_boots", best: ["scroll"] },
  },

  m01_2: {
    code: "M01-2", title: "The Debt Under the Sand", kind: "Treasure", minutes: 12,
    about: "Help Ilvane find what the city of Okro hid, and get it out of the desert.",
    intro: [`Hunter,

Under the sand of the desert there is an old city called Okro. Nobody has lived there for hundreds of years.

Ilvane, who makes maps, has found a stone tablet from that city. It says that the people of Okro hid the most valuable thing they had under their own streets. It doesn't say what it was. It gives a list of clues, one after another, and each clue takes you to the next place.

She can read the tablet, but she can't go alone. There are also some people, the diggers, who dig up the old city and sell the pieces. They must not find it first.

Meet Ilvane at the Last Signpost. Listen to each clue, and think before you walk.`,
      `Hunter,

There is an ancient city called Okro buried under the desert. Nobody has set foot in its streets for centuries, except to steal from them.

A mapmaker, Ilvane, has got hold of a tablet from the place. According to her, the people of Okro hid the most valuable thing they owned beneath their own streets. The tablet doesn't say what it was. What it does give is a trail of clues, each of which leads to the next.

She can read it, but she'd be mad to go in alone. The diggers, who make a living out of selling Okro by the kilo, would dearly like to get there first.

Meet Ilvane at the Last Signpost. Take the clues one at a time, and do your thinking before you do your walking.`],
    steps: [
      { type: "read", at: "last_signpost", npc: ILVANE, go: "Meet Ilvane at the Last Signpost",
        text: [`Ilvane, the mapmaker, is standing under the sign with a very old tablet.

“Look,” she says. “It says: ‘The arrow that tells the truth is older than the others, but it is not the oldest. It is shorter than the arrow above it. It doesn't point to water.’”

You look at three arrows. The top one is long and very old. The middle one is short and old. The bottom one is new, long, and has a picture of a well.`,
        `Ilvane, the mapmaker, is standing on a box with a clay tablet held up to the light.

“Twelve arrows, and only one of them is honest,” she says. “‘Trust neither the eldest nor the longest,’ it says here, ‘and beware of any that promises you water.’ They could have just written ‘the third one’. Nobody in Okro ever just wrote anything.”

Three arrows are still readable. The top one is so old that the wood has turned grey. The middle one is a good deal shorter, and nearly as old. The bottom one looks recent, runs half the length of the post and has a well painted on it.`],
        question: "Which arrow tells the truth?",
        choices: [
          { text: "The middle one.", ok: true, result: "Not the oldest, not the longest, and no water. It points south-east, to the red stone trees. Ilvane is already putting her box on her back." },
          { text: "The top one.", ok: false, result: "That is the oldest one, and the tablet says not to trust it. The middle arrow is the only one that fits. It points south-east, to the red stone trees." },
          { text: "The bottom one.", ok: false, result: "It has a well on it, and the tablet warns you about arrows that promise water. The middle one is the only one that fits. It points south-east, to the red stone trees." },
        ] },
      { type: "fight", at: "petrified_grove", foes: [gnoll], go: "Find the marked tree in the Petrified Grove", text: "There is a mark on one of the stone trees. There is also a gnoll scratching its back on it, and it does not like to be interrupted.", won: "Under the gnoll's hair, the mark is quite clear: an arrow, a blue roof and the number seven. “Seventh roof,” says Ilvane. “They really could have just written that.”" },
      { at: "sunken_streets", on: "goat", by: {
        win: { skip: true },
        other: { type: "fight", foes: [robber], go: "Climb down into the Sunken Streets", text: "Somebody has got to the seventh roof first. He has a sack over his shoulder and a curved sword in his hand, and he is not going to share.", won: "The robber leaves by the window. He leaves his sack too, but it is full of doorknobs." },
      } },
      { type: "read", at: "sunken_streets", title: "Street signs of Okro", prop: "mural", go: "Read the signs in the Sunken Streets",
        text: [`Under the roof there is a street, with sand up to the windows. There are three signs:

STREET OF THE BAKERS: “Closed. We have not had water since Tuesday.”
STREET OF THE KEEPERS: “Quiet, please! People are playing music. Do not stop them.”
STREET OF THE JUDGES: “If you owe water, wait here.”

Ilvane shows you the tablet again: “We put it where nobody was allowed to make any other noise.”`,
        `Beneath the roof lies a whole street, buried up to the windows. Three signs can still be made out:

STREET OF THE BAKERS: “Closed until further notice, there having been no water since Tuesday.”
STREET OF THE KEEPERS: “Silence is requested at all hours. On no account may the musicians be interrupted.”
STREET OF THE JUDGES: “Those in debt to the city are kindly asked to form a line. The line may be long.”

Ilvane turns the tablet over. “‘It lies where no sound but one was ever permitted.’ Well, that narrows it down.”`],
        question: "Which street do you follow?",
        choices: [
          { text: "The Street of the Keepers.", ok: true, result: "Only the music was allowed there. The street goes down, and down again, to a door with a jar carved on it: the Hall of Jars." },
          { text: "The Street of the Bakers.", ok: false, result: "The bakers only had no water. The place where only one sound was allowed is the Street of the Keepers. It goes down to a door with a jar carved on it: the Hall of Jars." },
          { text: "The Street of the Judges.", ok: false, result: "The judges wanted a line, not silence. The place where only one sound was allowed is the Street of the Keepers. It goes down to a door with a jar carved on it: the Hall of Jars." },
        ] },
      { type: "trial", at: "hall_of_jars", of: 5, need: 3, npc: { name: "The door of the Hall", sprite: "door" }, go: "Answer the questions carved on the door in the Hall of Jars",
        text: "The last door has no lock. It has five questions carved into it, and a line underneath: “Okro lends to those who answer. Three will do.”",
        won: "The door opens with a sigh. There is no gold. There is a stand, and on it a dented bronze drum with some words round the edge: “We played it every night. The city slept. So did she.” Ilvane reads it twice. “A lullaby?” she says. “All this, for a lullaby?”",
        lost: "The questions fade, and new ones take their place. The door is patient. It has been waiting for three hundred years." },
      { type: "choose", at: "diggers_camp", save: "drum", go: "Get the drum past the Diggers' Camp", npc: { name: "Forewoman Drusk", sprite: "boss_drusk" },
        text: [`The only way out goes through the Diggers' Camp. An ogre with a big hammer is waiting for you.

“I am Drusk,” she says. “This is my hole, so what comes out of it is mine. Bronze is bronze. I give you four shards, and you go home happy.”

Ilvane looks at you. She doesn't say anything, but she is holding the drum very tightly.`,
        `The only way out of the ruins comes up in the middle of the Diggers' Camp, and an ogre is leaning on her hammer beside it.

“Drusk,” she says. “I run this hole, and whatever comes out of it comes out of it for me. That's bronze, that is. I'll melt it down by tonight. Four shards, and nobody has to have an accident.”

Ilvane says nothing at all, very loudly.`],
        question: "What do you do with the drum?",
        choices: [
          { id: "sell", text: "Sell it to Drusk for four shards.", result: "Drusk throws the drum onto a cart, and it makes a low, round sound. For a moment, everybody in the camp yawns. Ilvane walks away without saying goodbye.", gift: { shards: 4 } },
          { id: "trick", text: "Hide it and show her an old jar in a cloth instead.", result: "Ilvane puts the drum under her coat and coughs to cover the noise. You hold out the jar as if it were a baby. Drusk narrows her eyes." },
          { id: "keep", text: "Refuse. The drum is not for melting.", result: "“Shame,” says Drusk, and picks up her hammer. “I had only just cleaned this.”" },
        ] },
      { at: "diggers_camp", on: "drum", by: {
        sell: { skip: true },
        trick: { type: "talk", npc: DRUSK_TALK, go: "Convince Drusk that the jar is the treasure",
          scene: "At the Diggers' Camp. The player is showing Drusk an old jar wrapped in cloth and pretending it is the treasure of Okro. The player must tell a believable story about the past.",
          open: ["“Hm. It is small,” says Drusk. “What is it? Where did you find it? Tell me the story. And tell it well.”",
            "“That's it? I was expecting something bigger,” says Drusk. “All right. Tell me what it is and how you came by it. Slowly. I've been lied to by experts.”"],
          goals: [
            { id: "what", text: "Say what it is and why it is valuable", rule: "The player has said what the object is supposed to be and given a reason why it matters or is valuable." },
            { id: "where", text: "Say where you found it", rule: "The player has said where they found the object, in the past." },
            { id: "how", text: "Tell her what happened there", rule: "The player has told at least one believable event from the search, in the past, that does not contradict what they said before." },
          ],
          script: [
            { say: ["“What is it?”", "“What am I looking at?”"], options: {
              easy: [
                { text: "“It's a jar. The king of Okro drank from it.”", ok: true, why: "Clear and simple. “Drank” is the past of “drink”." },
                { text: "“It's a jar. The king of Okro drinked from it.”", ok: false, why: "“Drink” is irregular: drink, drank, drunk." },
                { text: "“Is a jar very important.”", ok: false, why: "English needs a subject: “It's a very important jar.”" }],
              full: [
                { text: "“It's said to have been used at every royal wedding.”", ok: true, why: "“It's said to have been used” reports a rumour without saying who started it. Perfect for a lie." },
                { text: "“It's said that it was been used in royal weddings.”", ok: false, why: "The passive is “it was used” or “it had been used”, never “it was been”." },
                { text: "“They say me it's from a king.”", ok: false, why: "“Say” takes “to” before a person: “They told me” or “They say that…”" }] } },
            { say: ["“Where did you find it?”", "“And where exactly did it turn up?”"], options: {
              easy: [
                { text: "“We found it in a small room, behind the kitchen.”", ok: true, why: "“Found” is the past of “find”. And the detail about the kitchen helps." },
                { text: "“We finded it in a small room.”", ok: false, why: "“Find” is irregular: find, found, found." },
                { text: "“We did found it in a room.”", ok: false, why: "In a normal sentence there is no “did”: “We found it.”" }],
              full: [
                { text: "“Behind a wall that must have been put up in a hurry.”", ok: true, why: "“Must have been” is a guess about the past that sounds like evidence." },
                { text: "“Behind a wall which it was put up in a hurry.”", ok: false, why: "“Which” is already the subject: “a wall which was put up in a hurry”." },
                { text: "“Behind of a wall, in the kitchen.”", ok: false, why: "“Behind” takes no “of”: “behind a wall”." }] } },
            { say: ["“And nobody saw you?”", "“Odd. My people went through those kitchens last week.”"], options: {
              easy: [
                { text: "“A robber was there, but he didn't see the jar.”", ok: true, why: "“Didn't” + base verb: “didn't see”. And it explains everything." },
                { text: "“A robber was there, but he didn't saw it.”", ok: false, why: "After “didn't” comes the base form: “didn't see”." },
                { text: "“Nobody didn't see us.”", ok: false, why: "Two negatives. Say “Nobody saw us.”" }],
              full: [
                { text: "“They'd have walked straight past it. It looked like any other wall.”", ok: true, why: "“They'd have walked” imagines what happened without accusing anybody." },
                { text: "“If they would have looked better, they had found it.”", ok: false, why: "Third conditional: “If they had looked harder, they would have found it.”" },
                { text: "“Your people are blind, or what?”", ok: false, why: "You are holding a jar and she is holding a hammer. This is not the moment." }] } },
          ],
          end: ["Drusk nods slowly. “A good story,” she says. She takes the jar and puts it in a box marked FRAGILE. You walk away. You don't run until you are behind the first dune.",
            "Drusk turns the bundle over once, and nods. “Kitchen,” she tells the nearest digger. “Next week you start with the kitchens.” You walk away at a normal speed. It is the longest walk of your life."],
          fail: "“First it was in a kitchen, and now it wasn't,” says Drusk. “I'm slow. I'm not stupid.” She reaches for her hammer.",
          lose: { type: "fight", elite: DRUSK, go: "Get past Forewoman Drusk", text: "Drusk does not believe a word of it. She has stopped listening, and she has picked up her hammer.", won: "Drusk sits down on a barrel with a thump. “Take it,” she says. “I never liked music.”",
            flee: { text: "Give her the drum and go", set: { drum: "sell" }, result: "You hold out the drum. Drusk throws it onto a cart, and for a moment everybody in the camp yawns. Nobody has to have an accident." } } },
        keep: { type: "fight", elite: DRUSK, go: "Get past Forewoman Drusk", text: "Drusk swings the hammer once, to warm up. The diggers take a few steps back. They have seen this before.", won: "Drusk sits down on a barrel with a thump. “Take it,” she says. “I never liked music.”",
          flee: { text: "Give her the drum and go", set: { drum: "sell" }, result: "You hold out the drum. Drusk throws it onto a cart, and for a moment everybody in the camp yawns. Nobody has to have an accident." } },
      } },
    ],
    reward: { xp: 100, shards: 5, items: ["scroll", "amulet"], piece: "mogun_ring", best: ["potion"] },
    epilogueOn: "drum",
    epilogue: { sell: "Ilvane leaves your share under the signpost, with a drawing of a drum on the paper and no message.", trick: "Ilvane hands you the drum. “You keep it,” she says. “A lullaby that a whole city played every night. I'd like to know who it was for.”", keep: "Ilvane hands you the drum. “You keep it,” she says. “A lullaby that a whole city played every night. I'd like to know who it was for.”" },
  },

  m01_3: {
    code: "M01-3", bestAt: 7, title: "Three Stories, One Night", kind: "Mystery", minutes: 14,
    about: "Question the three witnesses and find out what happened to Idrel's caravan.",
    intro: [`Hunter,

A caravan has disappeared in the desert: twelve camels, and their leader, a woman called Idrel. It happened in one night.

Three people say that they saw the caravan that night: Amri, who was guarding the camp of the Khule; Yusk, a merchant who owed Idrel money; and Marn, a cook. The problem is that each of them saw it in a different place. The Khule think that one of the three is lying, and they want to throw that person out into the desert.

Before they do that, find out the truth. Talk to the witnesses, remember what each one says about the time and the place, and look for tracks. Then decide who you believe.

Begin with Amri, at Khule Camp.`,
      `Hunter,

A whole caravan has vanished in the desert overnight: twelve camels and the woman who led them, Idrel.

Three people claim to have seen it that night. There's Amri, who was on guard at the Khule camp; Yusk, a merchant who happened to owe Idrel money; and Marn, a cook. The trouble is that each of them puts it in a different place. The Khule have concluded that one of the three must be lying, and they mean to drive that person out into the desert.

Get to the truth before they do. Question the witnesses, keep track of what each of them says about times and places, and see whether the ground tells the same story. Only then make up your mind about whom to believe.

Start with Amri, at Khule Camp.`],
    steps: [
      { type: "talk", at: "khule_camp", npc: AMRI, go: "Question Amri, the sentry, at Khule Camp",
        scene: "At Khule Camp. The player is investigating how Idrel's caravan disappeared and is questioning Amri, who was on guard that night. She answers with the facts she knows.",
        open: ["“You want to know about that night? I was here. I saw the caravan. The others are lying. Ask me anything.”",
          "“I've told this story four times, and I'll tell it a fifth. I was at my post all night. I know what I saw, whatever those two say. What do you want to know?”"],
        goals: [
          { id: "place", text: "Ask where the caravan stopped", rule: "The player has asked where the caravan was or stopped, or where Amri saw it." },
          { id: "time", text: "Ask at what time she saw it", rule: "The player has asked when or at what time Amri saw the caravan." },
          { id: "noise", text: "Ask if she noticed anything strange", rule: "The player has asked whether she saw or heard anything strange, or what happened later that night." },
        ],
        script: [
          { say: ["“Ask me.”", "“Go on, then.”"], options: {
            easy: [
              { text: "“Where did the caravan stop?”", ok: true, why: "Did + subject + base verb: “Where did the caravan stop?”" },
              { text: "“Where stopped the caravan?”", ok: false, why: "The question needs “did”: “Where did the caravan stop?”" },
              { text: "“Where the caravan did stop?”", ok: false, why: "“Did” goes before the subject: “Where did the caravan stop?”" }],
            full: [
              { text: "“Could you tell me where the caravan had set up camp?”", ok: true, why: "A polite indirect question, so the order is normal: “where the caravan had…”" },
              { text: "“Could you tell me where did the caravan camp?”", ok: false, why: "After “Could you tell me” there is no “did”: “where the caravan camped”." },
              { text: "“Could you explain me where it camped?”", ok: false, why: "“Explain” needs “to”: “explain to me”. Here “tell me” is more natural." }] } },
          { say: ["“Next to the well. It was very near. I could see the fire.”", "“Next to the well, a stone's throw from here. I could count the camels: six.”"], options: {
            easy: [
              { text: "“What time was it?”", ok: true, why: "For time, “it” is the subject: “What time was it?”" },
              { text: "“What time it was?”", ok: false, why: "In a question, the verb goes first: “What time was it?”" },
              { text: "“What hour was?”", ok: false, why: "We ask “What time was it?”, with “time” and with “it”." }],
            full: [
              { text: "“How late was it by the time you noticed them?”", ok: true, why: "“By the time” + past simple fixes the moment exactly." },
              { text: "“At what hour you noticed them?”", ok: false, why: "The question needs “did”, and we say “time”: “What time did you notice them?”" },
              { text: "“Was it being late when you have noticed them?”", ok: false, why: "“Be” is not continuous here, and a finished moment takes the past simple: “Was it late when you noticed them?”" }] } },
          { say: ["“The sun was going down. Sunset.”", "“The sun was just going down. I'd only that minute started my watch.”"], options: {
            easy: [
              { text: "“Did you hear anything strange?”", ok: true, why: "In questions, “anything”, and the adjective goes after it: “anything strange”." },
              { text: "“Did you hear strange anything?”", ok: false, why: "The adjective goes after “anything”: “anything strange”." },
              { text: "“Did you heard something?”", ok: false, why: "After “did” comes the base form: “Did you hear…?”" }],
            full: [
              { text: "“Did anything strike you as odd after that?”", ok: true, why: "“Strike someone as odd” means to seem strange to them." },
              { text: "“Did anything result you strange after that?”", ok: false, why: "“Result” is a false friend. Say “Did anything seem strange to you?”" },
              { text: "“Didn't you hear nothing more?”", ok: false, why: "Two negatives. Say “Didn't you hear anything else?”" }] } },
        ],
        end: ["“Yes. Later there was a noise. Like a big stone on the sand. In the morning there was no caravan. And no well! But everybody knows the well is far from here. Maybe I was tired.” She doesn't look tired.",
          "“There was a noise, later on. As if somebody were dragging a millstone across the sand. When the sun came up there was no caravan, and…” She hesitates. “And I couldn't see the well either. I suppose I must have misjudged the distance.” She does not look like a person who misjudges distances."],
        fail: "“If you can't ask a question, I can't answer it,” says Amri, and goes back to watching the dunes." },
      { type: "talk", at: "traders_rest", npc: YUSK, go: "Question Yusk, the merchant, at Trader's Rest",
        scene: "At Trader's Rest. The player is investigating how Idrel's caravan disappeared and is questioning Yusk, who owed her money. The player should be tactful. He answers with the facts he knows.",
        open: ["“Ah, the hunter! Tea? No? You are here because of Idrel. I know what people say. ‘Yusk had a debt!’ It is true. But I did nothing.”",
          "“The hunter! Sit, sit. Tea? You'll have heard about the debt, of course. Everybody has been kind enough to mention it. I owed Idrel thirty shards, and that is precisely why I'd never have wished her any harm: she was the only one who still lent to me.”"],
        goals: [
          { id: "saw", text: "Ask when and where he saw the caravan", rule: "The player has asked when or where Yusk saw Idrel's caravan." },
          { id: "debt", text: "Ask about the debt without accusing him", rule: "The player has asked about the debt or his relationship with Idrel in a polite way that does not directly accuse him." },
          { id: "why", text: "Ask why he didn't go and talk to her", rule: "The player has asked why he did not go near, did not say hello, did not tell anybody, or what he did next." },
        ],
        script: [
          { say: ["“What do you want to know, my friend?”", "“So. How may I clear my name?”"], options: {
            easy: [
              { text: "“When did you see Idrel's caravan?”", ok: true, why: "“Did you see”: the auxiliary carries the past and the verb stays in its base form." },
              { text: "“When you saw Idrel's caravan?”", ok: false, why: "Without “did” it is not a question: “When did you see…?”" },
              { text: "“When have you seen the caravan yesterday?”", ok: false, why: "With “when” and a finished time, use the past simple: “When did you see…?”" }],
            full: [
              { text: "“When was the last time you saw her caravan?”", ok: true, why: "“The last time” + past simple. Neutral, and very hard to dodge." },
              { text: "“When was the last time you have seen her caravan?”", ok: false, why: "After “When was the last time” use the past simple: “you saw”." },
              { text: "“Admit that you were with the caravan!”", ok: false, why: "Good grammar, bad idea: accuse him now and he will say nothing more." }] } },
          { say: ["“At midnight! They were next to the well, near here.”", "“At midnight, on my honour. They'd stopped beside the well, no distance at all from this very carpet.”"], options: {
            easy: [
              { text: "“You owed her money, didn't you?”", ok: true, why: "Past simple sentence, so the tag is “didn't you?”. Soft, but direct." },
              { text: "“You owed her money, isn't it?”", ok: false, why: "The tag follows the verb: “You owed…, didn't you?”" },
              { text: "“You must money to her?”", ok: false, why: "“Deber dinero” is “owe”: “You owed her money.”" }],
            full: [
              { text: "“I gather there was the small matter of a debt.”", ok: true, why: "“I gather” means “I have heard”. Elegant, and it accuses nobody." },
              { text: "“I've been said that you had a debt.”", ok: false, why: "“Say” does not work like this. Use “I've been told that…”" },
              { text: "“You had debts to her, no?”", ok: false, why: "“You were in debt to her, weren't you?” English doesn't use “no?” as a tag." }] } },
          { say: ["“Yes. Thirty shards.”", "“Thirty shards. I had every intention of paying, eventually.”"], options: {
            easy: [
              { text: "“Why didn't you talk to her that night?”", ok: true, why: "Negative question: why + didn't + subject + base verb." },
              { text: "“Why you didn't talk to her?”", ok: false, why: "“Didn't” goes before the subject: “Why didn't you talk to her?”" },
              { text: "“Why not you talked with her?”", ok: false, why: "Say “Why didn't you talk to her?”" }],
            full: [
              { text: "“So you decided you'd rather not be seen?”", ok: true, why: "“Would rather not” + base form. You offer him the answer, and he takes it." },
              { text: "“So you preferred to not been seen?”", ok: false, why: "The passive infinitive is “to be seen”: “you preferred not to be seen”." },
              { text: "“So you avoided to go near?”", ok: false, why: "“Avoid” takes -ing: “you avoided going near”." }] } },
        ],
        end: ["“I was afraid,” says Yusk. “She was there with six camels and I had no money. I went to bed. In the morning they were gone.” Then he says, slowly: “And the well was gone too. But that's crazy. A well can't walk.”",
          "“Would you have gone?” says Yusk. “I put out my lamp and pretended to be asleep. When I looked again there was nothing there. No camels, no fire.” He turns his cup round. “No well. I didn't like to mention that part. People already think I drink.”"],
        fail: "“I am an honest man, and my tea is getting cold,” says Yusk, and turns his back on you." },
      { type: "fight", at: "salt_flats", foes: [worm], go: "Look for tracks on the Salt Flats", text: "The salt keeps everything that walks on it. Before you can bend down to look, the ground shakes. Something has heard your footsteps.", won: "The worm goes back under the salt. Next to where it came up, there are tracks: old ones, and very clear." },
      { type: "read", at: "salt_flats", title: "Tracks in the salt", prop: "ui_read", go: "Study the tracks on the Salt Flats",
        text: [`There are two tracks.

The first is very wide and it shines. It is one long line, without feet or wheels. It comes from Khule Camp, passes near Trader's Rest and goes east, to the ruins.

The second track is on top of the first one. It has the feet of six camels and one person. The feet are close together, so they were walking slowly. They were not running.`,
        `Two tracks cross the salt.

The first is as wide as a street, smooth and faintly shiny, with no trace of feet or wheels. It curves in from the direction of Khule Camp, runs past Trader's Rest and heads off east, towards the ruins.

The second was made by six camels and one person on foot. It lies on top of the first the whole way, never beside it. The steps are short and regular. Whoever they were, they were in no hurry, and they weren't being taken anywhere against their will.`],
        question: "What do the tracks tell you about the caravan?",
        choices: [
          { text: "It was following something very big.", ok: true, result: "The camels' feet are on top of the wide track, so they came after it. And they were walking calmly. You write down the word “following” and look at it for a while." },
          { text: "Something very big was chasing it.", ok: false, result: "Then the wide track would cover the camels' feet. It is the other way round: the caravan came later, and slowly. It was following." },
          { text: "Robbers attacked it.", ok: false, result: "There is only one person, and nobody was running. The camels' feet are on top of the wide track: the caravan was following it." },
        ] },
      { type: "read", at: "sunken_streets", npc: MARN, go: "Find Marn, the third witness, in the Sunken Streets",
        text: [`Marn, the diggers' cook, is looking for old spoons.

“Idrel? Yes, I saw her. It was very late. The sky was already a little grey. Her camels were next to the well, just here, near the ruins. She said good morning to me.”

Behind him there is an old picture on the wall. It shows a city, a well and many people with drums. Under it you can read: “We asked the well to stay. It stayed.”`,
        `Marn, the diggers' cook, is picking spoons out of the sand and holding them up to the light.

“Idrel? I certainly did see her. It can't have been long before dawn: it was getting light. She'd stopped beside the well, right by the ruins. She even wished me good morning, which is more than I ever get from Drusk.”

Behind him, half covered by sand, there is a painting: a city, a well and a great many people playing drums. The line underneath has been scratched deeper than the rest. “We asked the well to stay. It stayed.”`],
        question: "What do the three stories have in common?",
        choices: [
          { text: "In all of them, the caravan was next to the well.", ok: true, result: "Amri at sunset, Yusk at midnight, Marn before dawn. Three places, three times, and always next to the well. The wide track goes on to the west, into the Singing Dunes." },
          { text: "All three saw it at the same time.", ok: false, result: "Amri saw it at sunset, Yusk at midnight and Marn before dawn. What never changes is the well: it was always next to the caravan. The wide track goes on to the west, into the Singing Dunes." },
          { text: "All three saw it in the same place.", ok: false, result: "One saw it near the camp, one near Trader's Rest and one near the ruins. What never changes is the well: it was always there. The wide track goes on to the west, into the Singing Dunes." },
        ] },
      { type: "trial", at: "singing_dunes", of: 5, need: 3, npc: { name: "The Singing Dunes", sprite: "dust_devil" }, go: "Follow the wide track into the Singing Dunes",
        text: "The track disappears under moving sand. The dunes hum, and the hum has words in it: broken sentences, questions with no answer. Where you answer well, the sand stops moving, and you can take another step.",
        won: "Behind the last dune there are six camels and a tent. A woman with white hair is boiling the last of her tea. “At last,” says Idrel. “I followed the well for ten nights, until the camels couldn't go any further. Yes, I said followed. Sit down. You're not going to believe this either.”",
        lost: "You put your foot in the wrong place and slide all the way down. The dunes start their song again, with different words." },
      { type: "choose", at: "singing_dunes", save: "verdict", go: "Decide what to tell the Khule", npc: { name: "Idrel, caravan leader", sprite: "npc_idrel" },
        text: [`“Three stories, three places,” says Idrel. “Nobody was lying. The well moves. It has moved every night since the diggers came.”

She looks at the dunes. “The Khule are waiting for an answer. If you tell them the truth, they will be very afraid. If you tell them it was Yusk, they will throw him out, and they will sleep well tonight.”`,
        `“Three witnesses, three places, and not a liar among them,” says Idrel. “It's the well that moves. It has done so every night since the diggers started blowing holes in the city.”

She pours you what is left of the tea. “They're waiting for an answer down there. The truth will frighten them out of their wits. Or you could give them Yusk. They half believe it already. He'd be gone by morning, and everybody would sleep wonderfully, for a while.”`],
        question: "What do you tell the Khule?",
        choices: [
          { id: "truth", text: "The truth: the well moves.", result: "Nobody speaks. Then Amri, very quietly, says: “I knew I wasn't tired.” The oldest woman of the tribe gives you a potion. “If it moves,” she says, “somebody will have to go and stop it.”", gift: { items: ["potion"] } },
          { id: "blame", text: "That Yusk did it, because of his debt.", result: "They believe you at once. By sunset his stall is empty. Idrel pays you the thirty shards' worth of trouble you saved everybody, minus twenty-seven. “They'll sleep tonight,” she says. She doesn't say it as if it were a good thing.", gift: { shards: 3 } },
        ] },
    ],
    reward: { xp: 120, shards: 6, items: ["potion", "amulet"], piece: "mogun_bead", best: ["scroll"] },
  },

  m01_4: {
    code: "M01-4", bestAt: 5, title: "Whoever Holds the Water", kind: "The power in the well", minutes: 14, after: ["m01_1", "m01_2", "m01_3"],
    about: "Prepare yourself, go down to the Well of Okro and give the Khule their water back.",
    intro: [`Hunter,

The Khule have water for two more days. After that they will have to leave the desert, or die in it.

There is only one well, the Well of Okro, and something is living in it now. It is taking all the water. We don't know what it is. People who go near the well at night don't come back.

You have helped the Khule before, so they have asked for you. But please don't go straight to the well. First, talk to Idrel at Trader's Rest: she was near that thing for ten nights, and she is still alive. She will tell you how to prepare. Each thing that you prepare will help you at the end.

When you are ready, go down. You don't have to win tonight. You have to come back.`,
      `Hunter,

The Khule have enough water for two more days. After that they must either leave the desert or be buried in it.

There is only one well out there, the Well of Okro, and something has moved in. Whatever it is, it's draining the place dry, and nobody who goes near it after dark has come back to describe it.

You've helped the Khule before, so it's you they have asked for. What I must ask is that you don't head straight for the well. See Idrel at Trader's Rest first: she spent ten nights within earshot of that thing and lived. She'll tell you how to prepare, and everything you manage to prepare will count in your favour at the end.

Go down when you are ready, and not before. Winning tonight would be nice. Coming back is what I'm asking for.`],
    steps: [
      { type: "talk", at: "traders_rest", npc: IDREL, go: "Ask Idrel for advice at Trader's Rest",
        scene: "At Trader's Rest. The player is about to go to the Well of Okro to face the creature that has taken the water, and wants advice from Idrel, the only person who followed it and came back.",
        open: ["“So you are going to the well,” says Idrel. “Good. I am too old, and my camels said no. What do you want to know?”",
          "“So you're really going,” says Idrel. “I'd come with you, but I've promised the camels. I followed that thing for ten nights, and I learnt a few things about it, mostly by accident. Ask away.”"],
        goals: [
          { id: "weak", text: "Ask what it is afraid of", rule: "The player has asked what the creature fears or hates, what hurts it, or what its weak point is." },
          { id: "danger", text: "Ask how it attacks", rule: "The player has asked how it attacks or fights, what is dangerous about it, or what to be careful of." },
          { id: "prepare", text: "Ask what you should do first", rule: "The player has asked for advice about what to do, take, read or prepare before going down." },
        ],
        script: [
          { say: ["“What do you want to know?”", "“Well, what would you like to know?”"], options: {
            easy: [
              { text: "“What is it afraid of?”", ok: true, why: "“Be afraid of”: in the question, “of” stays at the end." },
              { text: "“Of what is it have fear?”", ok: false, why: "In English you are afraid: “What is it afraid of?”" },
              { text: "“What it doesn't like?”", ok: false, why: "The question needs “does” first: “What doesn't it like?”" }],
            full: [
              { text: "“Is there anything it can't stand?”", ok: true, why: "“Can't stand” means to hate something so much that you can't bear it." },
              { text: "“Is there anything it can't support?”", ok: false, why: "“Support” is a false friend. “No soportar” is “can't stand” or “can't bear”." },
              { text: "“What does it make afraid?”", ok: false, why: "Say “What makes it afraid?” When “what” is the subject, there is no “does”." }] } },
          { say: ["“Salt. The big, hard kind that makes a noise when you walk on it.”", "“Salt. Not the fine stuff: the coarse kind, that crunches under your boots.”"], options: {
            easy: [
              { text: "“How does it fight?”", ok: true, why: "How + does + subject + base verb." },
              { text: "“How it fights?”", ok: false, why: "The question needs “does”: “How does it fight?”" },
              { text: "“How does it fights?”", ok: false, why: "“Does” already has the -s: “How does it fight?”" }],
            full: [
              { text: "“What should I be watching out for down there?”", ok: true, why: "“Watch out for” is to be careful about something. The preposition stays at the end." },
              { text: "“What should I have care of?”", ok: false, why: "“Tener cuidado con” is “be careful with” or “watch out for”: “What should I watch out for?”" },
              { text: "“What must I to avoid?”", ok: false, why: "“Must” goes without “to”: “What must I avoid?”" }] } },
          { say: ["“It fills the place with water. Many people didn't know that.”", "“It floods the hollow. People come looking for water and find rather more than they'd hoped.”"], options: {
            easy: [
              { text: "“What should I do before I go?”", ok: true, why: "“Should” asks for advice, and goes without “to”." },
              { text: "“What should I to do before go?”", ok: false, why: "“Should” goes without “to”, and after “before” use -ing or a subject: “before going”, “before I go”." },
              { text: "“What do I should do?”", ok: false, why: "“Should” makes its own question: “What should I do?”" }],
            full: [
              { text: "“If you were me, what would you do first?”", ok: true, why: "Second conditional: “If you were me, what would you do?” The classic way to ask for advice." },
              { text: "“If you would be me, what would you do?”", ok: false, why: "No “would” after “if”: “If you were me…”" },
              { text: "“What do you advise me doing?”", ok: false, why: "With a person, “advise” takes “to”: “What do you advise me to do?”" }] } },
        ],
        end: ["“Get the salt first,” says Idrel. “Then go to the aqueduct and open the old water door. And read the last book in the Hall of Jars. The keepers knew what it was.” “And what is it?” you ask. “I told people once,” she says. “They laughed.”",
          "“Salt first,” says Idrel. “Then open the old sluice in the aqueduct, so the water has somewhere to go. And before you do anything heroic, read the keepers' last register, in the Hall of Jars. They knew perfectly well what they had down there.” You ask her what it is. “I've tried telling people,” she says. “You'll see for yourself.”"],
        fail: "“You haven't asked me anything useful yet,” says Idrel. “Think. You're about to go down there. What do you need to know?”" },
      { type: "read", at: "salt_flats", flag: "salt", title: "Three kinds of salt", prop: "ui_match", go: "Get the right salt from the Salt Flats",
        text: [`There are three places where people took salt in the past. Each has a small sign:

BLUE STONE: “Very fine. As soft as flour. For bread.”
OLD CART: “Wet. Leave it in the sun for two days before you use it.”
BROKEN TOWER: “Large pieces. Be careful: it is noisy, and it cuts your shoes.”`,
        `Three old salt pits, each with a sign that somebody once took trouble over:

BLUE STONE: “Finest quality. Will pass through a cloth. Bakers only.”
OLD CART: “Still damp. Not to be used until it has had two full days of sun.”
BROKEN TOWER: “Unrefined. We accept no responsibility for the state of your boots, nor for what you may wake up by walking on it.”`],
        question: "Where do you fill your bag?",
        choices: [
          { text: "At the Broken Tower.", ok: true, result: "Big, hard pieces that crunch when you step on them, just as Idrel said. You fill a bag." },
          { text: "At the Blue Stone.", ok: false, result: "That salt is as fine as flour. Idrel talked about coarse salt, the kind that crunches under your boots. By the time you realise, the wind has covered the other pits. You can come back and look for it later." },
          { text: "By the Old Cart.", ok: false, result: "Wet salt doesn't crunch, and Idrel said you needed the kind that does. By the time you realise, the wind has covered the other pits. You can come back and look for it later." },
        ] },
      { type: "fight", at: "broken_aqueduct", foes: [basilisk, lamia], go: "Reach the old sluice at the Broken Aqueduct", text: "The sluice is at the end of the canal. A salt basilisk is asleep on the wheel, and from the shadows under the arch somebody is singing to you, very sweetly, to come closer.", won: "The singing stops. The wheel is free, and so is the way to it." },
      { type: "trial", at: "broken_aqueduct", flag: "sluice", of: 4, need: 3, soft: true, npc: { name: "The old sluice", sprite: "well_dry" }, go: "Open the sluice",
        text: "Four bolts, and a question on each one. The engineers of Okro did not trust people who could not read. Three will open it.",
        won: "The last bolt slides back, and far below a door opens with a long groan. Whatever fills up down there will now have somewhere to go.",
        lost: "The wheel turns a little and stops. The sluice stays shut. You can go on without it, or come back to it later, but it would help." },
      { type: "read", at: "hall_of_jars", title: "The last register", prop: "ui_read", go: "Read the last register in the Hall of Jars",
        text: [`The book is on a table, open at the last page:

“She was here before the city. We built the well around her while she was asleep. Every night we played the drum and asked her easy questions in a quiet voice, and she slept. If she wakes up, she gets angry, and then she repeats every question she has ever heard.

Tonight there is nobody to play. Everybody has gone. I am going to ask her one last question. I think I will ask her to forgive us.”`,
        `The register lies open at its last entry, in a hand that gets smaller towards the bottom of the page:

“She was here long before we were. The well was built around her as she slept, and we have taken care ever since that she should go on sleeping: the drum at nightfall, and simple questions, softly asked. Were she ever to wake, it is said, she would give back every question that was put to her.

There is no one left to play tonight. I have been meaning to ask her something for forty years, and I suppose it had better be now. I am going to ask whether she would have stayed had we given her the choice.”`],
        question: "How did the keepers make her sleep?",
        choices: [
          { text: "With a drum and simple questions.", ok: true, result: "A lullaby, and a quiet voice. You close the book. There is only one place left to go." },
          { text: "They locked her in and left.", ok: false, result: "They built the well around her, but it was the drum and the quiet questions that kept her asleep. You close the book. There is only one place left to go." },
          { text: "They gave her salt and water.", ok: false, result: "The register doesn't mention salt. They played the drum and asked her simple questions. You close the book. There is only one place left to go." },
        ] },
      { type: "choose", at: "the_well", go: "Go down to the Well of Okro", title: "The edge of the hollow", prop: "well_dry",
        text: [`You stand on the edge of the hollow. The Khule have followed you, but they stay behind the last dune.

It is getting dark. At the bottom there is a round stone wall, like the wall of any old well.

Then it turns, slowly, and looks at you.`,
        `You reach the edge of the hollow as the light goes. The Khule have followed at a distance, and at the last dune the distance grows.

Down there you can make out a ring of old stones, the kind you would find round any well.

You are still looking at it when it turns round and looks at you.`],
        question: "You have come this far. What now?",
        choices: [
          { text: "Take a deep breath and start going down.", result: "Behind you, somebody lights a lamp, and then another. You have found what has the water. Beating it is another matter: get ready, and go down when you feel strong enough." },
          { text: "Step back and get ready first.", result: "Nobody thinks less of you. Behind you, somebody lights a lamp, and then another. You have found what has the water. Come back for it when you feel strong enough." },
        ] },
    ],
    reward: { xp: 180, shards: 9, items: ["potion", "aegis"], piece: "mogun_shield", best: ["amulet"] },
  },

  // Solo toca cuando la última misión ha dejado algo pendiente en el pozo.
  m01_5: {
    code: "M01-X", hunt: true, title: "Unfinished Business", kind: "Boss hunt", minutes: 15, after: ["m01_4"], bestAt: 9,
    about: "Go back to the Well of Okro and give the Khule their water back.",
    intro: [`Hunter,

You know why I am writing. You have already been to the Well of Okro, and the thing that took the water is still down there. The Khule can't wait much longer.

There is no mystery this time, and nobody to question. The road takes you to the well, and then you go down.

But think before you do it. If you didn't get everything you needed the last time, you can still look for it on the way. When you arrive at the well, you will see a list of what you have and what is missing.

Take potions. Good luck.`,
      `Hunter,

You know perfectly well why I'm writing. You have been to the Well of Okro, and what took the water is still sitting at the bottom of it. The Khule can't hold out much longer.

There's no mystery to solve this time, and nobody to question. You follow the road to the well, and you go down.

Do think it through first, though. If there was anything you failed to get hold of last time, it's still out there, and worth a detour. At the edge of the well you'll see a list of what you have and what you're missing.

Take potions. And good luck.`],
    steps: [{ type: "lair", at: "the_well", go: "Go down to the Well of Okro and take the water back" }],
    reward: { xp: 150, shards: 8, items: ["potion", "amulet"] },
  },
};

// Sucesos de los puntos del desierto. Acertar da el premio; fallar cuesta algo de vida.
export const MOGUN_EVENTS = [
  { title: "The honest mirage", npc: "npc_witch", prize: { items: ["scroll"] },
    text: ["A woman is standing in a lake that is not there. “I used to be real,” she says. “I'm not used to being a dream.”",
      "A woman stands ankle-deep in a lake that isn't there. “I used to be a real person, you know,” she says. “I still haven't got used to people walking through me.”"],
    question: "What does she find difficult?",
    choices: [{ text: "Being a mirage: it is still new to her.", ok: true, result: "“Used to be” is about the past; “be used to being” means that something is normal for you. She thanks you for listening and leaves you a scroll." },
      { text: "She doesn't remember being real.", ok: false, result: "She does: “I used to be real.” What she isn't used to is being a dream. She disappears, and you fall into a very real hole." },
      { text: "She doesn't like the lake.", ok: false, result: "She says nothing about it. She isn't used to being a mirage. She disappears, and you fall into a very real hole." }] },
  { title: "The guard at the empty gate", npc: "caravan_guard", prize: { shards: 3 },
    text: ["A guard is standing in front of a gate. There are no walls. “You can't go through without a ticket,” he says. “But you may walk around it, if you like.”",
      "A guard is on duty at a gate that has long since lost its walls. “Nobody gets through here unless they have a ticket,” he says. “What people do two metres to the left is no concern of mine.”"],
    question: "How can you pass without a ticket?",
    choices: [{ text: "By walking round the gate.", ok: true, result: "He salutes you as you go past. “Thank you,” he whispers. “The others all fight me.” He gives you three shards for your intelligence." },
      { text: "By fighting the guard.", ok: false, result: "He told you how to pass: go round. He looks disappointed, and then he hits you with the ticket book." },
      { text: "There is no way to pass.", ok: false, result: "Only the gate needs a ticket. You wait for an hour in the sun before you see that there are no walls." }] },
  { title: "A letter under a stone", prop: "ui_read", prize: { items: ["potion"] },
    text: ["Under a stone there is a letter: “I left the potion in the red bag. Don't drink from the blue bottle! It was for the rats.”",
      "Under a stone there is a note: “Potion's in the red bag. I'd have labelled the blue bottle too, but I ran out of ink, so please take my word for it: it was never meant for people.”"],
    question: "What should you do?",
    choices: [{ text: "Look in the red bag.", ok: true, result: "There it is, with a dry biscuit next to it. You leave the biscuit." },
      { text: "Drink from the blue bottle.", ok: false, result: "It was for the rats. You feel terrible, and for some reason you want cheese." },
      { text: "Mix the two.", ok: false, result: "The blue bottle was not for people. The mixture explodes, politely, on your trousers." }] },
  { title: "The gambler's skull", npc: "skelet", prize: { shards: 3 },
    text: ["A skeleton is playing dice alone. “If I lose, I pay you,” it says. “If you lose, you stay here. You don't have to play.”",
      "A skeleton is playing dice against itself, and losing. “Should I lose, I'll pay you,” it says. “Should you lose, you'll take my place. There is, of course, no obligation.”"],
    question: "What is the safest answer?",
    choices: [{ text: "“No, thank you. I'd rather not.”", ok: true, result: "You didn't have to play, and you didn't. The skeleton sighs. “Nobody ever says no,” it says, and pays you three shards for the conversation." },
      { text: "“All right. I play first.”", ok: false, result: "It told you that you didn't have to. The dice have only sixes on its side. You get away, but not all of your blood does." },
      { text: "“I mustn't play.”", ok: false, result: "“Mustn't” is a prohibition, and nobody forbade it: you “don't have to”. The skeleton is so annoyed by the mistake that it throws the dice at your head." }] },
];
