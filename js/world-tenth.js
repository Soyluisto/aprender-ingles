// Zona 2: The Fields of Tenthsheaf (sin DOM). El formato está explicado en world-data.js.
// Un texto puede ser una frase o dos versiones: [fácil (A1-B1), completa (B2-C2)]. Las opciones escritas de las charlas también: { easy, full }.

const TIBB = {
  name: "Tibb, warden of Nether Sowley", sprite: "npc_tibb",
  persona: "Warden of the tiny village of Nether Sowley. Tired, honest and a bad liar. For a week the scarecrows of the fields have come at midday in a group of twenty, led by one in a blue coat. They take only bread and warm clothes, and they never hurt anybody who stays indoors. They left their poles eight days ago. They always go back towards the tall corn. She is ashamed of something: the village promised the scarecrows something and never gave it. She only admits it if the player asks why they are angry, and even then she does not give details.",
};
const CHAFF_TALK = {
  name: "Sergeant Chaff", sprite: "boss_chaff",
  persona: "A scarecrow sergeant in an old blue coat. Proud, formal and very fair. He speaks for twenty scarecrows who guarded the fields for eight years without being paid. He wants bread and a coat for each of them, wants to know when they will get them, and will go back to the poles only if the offer is clear. He hates vague promises.",
};
const HAL = {
  name: "Hal, the apple grower", sprite: "npc_hal",
  persona: "Owner of the crabapple orchard. Slow, stubborn and friendly. He has the last six baskets of apples in the valley and wants 8 rune shards for them. He enjoys a good haggle and lowers the price only for a real argument, a clear offer or a customer who is ready to walk away. He never gives them away for free.",
};
const CROUCH = {
  name: "Barnaby Crouch, the miller", sprite: "npc_crouch",
  persona: "Owner of the mill and of the only big scale in the valley. Exact, dry and offended that people doubt his scale. The scale works perfectly: he checks it every morning. He has twelve weights, but only eleven are in the box: the ten-pound weight is missing. He lent it to the kitchen three days ago, because they said that they needed it for the flour. He has not thought about it since. He is telling the truth and answers exactly what he is asked.",
};
const HETTIE = {
  name: "Hettie, the oldest neighbour", sprite: "npc_hettie",
  persona: "The oldest person in the valley, almost a hundred. Clear, brave and tired of secrets. She knows three things. First: the empty chair and one sack in ten are for the guardian of the fields, who promised long ago to keep food for the village until there was enough; nobody told her how much, so she takes more each year. Second: the old contract at the mill says how she can be stopped. Third: the flying blades cannot touch a person who carries a corn dolly, made in the Whispering Corn. She does not describe the guardian. She gives advice only when asked.",
};
const DORRIT = { name: "Dorrit Quince, the cook", sprite: "npc_dorrit" };
const MAUD = { name: "Maud Tilling", sprite: "npc_maud" };

// ---------------------------------------------------------------- semijefes y boss
export const CHAFF = { name: "Sergeant Chaff", sprite: "boss_chaff", trait: "tough" };
export const GOREHIDE = { name: "Gorehide the Sty Butcher", sprite: "boss_gorehide", trait: "fierce" };
const GARNER = {
  name: "Old Mother Garner", sprite: "boss_garner", hp: 325, atk: 25,
  phases: [{ at: 1, shell: 0.55 }, { at: 0.67, flood: 0.08, text: "She lifts her arms, and all the straw and all the blades in the field begin to fly around you.", dry: "She lifts her arms, and all the straw and all the blades in the field begin to fly. They go round you and your corn dolly without touching either." }, { at: 0.34 }],
  floodText: "The flying blades cut you", stunText: "Twenty scarecrows march out of the corn.",
  rage: { at: 0.34, topics: [], text: "“Not enough,” she says. “Not enough. Not enough!” She starts to count again, much faster, and now she is counting you." },
  finishers: ["a question with “how much” or “how many”", "“enough”, “too much” or “too many”", "“until” or “as long as”"],
  mood: { supper: { chair: { hp: 1.1, atk: 0.85 }, village: { hp: 0.9, atk: 1.1 } } },
};

const FOES = {
  scarecrow: ["Hollow Scarecrow", "scarecrow", "tough"], boar: ["Blood Boar", "blood_boar", "fierce"], barghest: ["Barghest", "barghest", "fierce"], kobold: ["Kobold Grain Thief", "grain_thief"],
  redcap: ["Redcap", "redcap", "leech"], reaper: ["Pumpkin Reaper", "pumpkin_reaper", "tough"], rat: ["Bloated Plague Rat", "plague_rat", "leech"], noon: ["Lady of Noon", "lady_noon", "armoured"],
  lanterns: ["Lantern Procession", "lantern_procession", "leech"], crow: ["Carrion Crow", "carrion_crow", "fierce"],
};
const { scarecrow, boar, barghest, kobold, redcap, reaper, rat, noon, lanterns, crow } = FOES;

export const TENTH = {
  name: "The Fields of Tenthsheaf", dungeon: "crypt", level: 2, map: "img/world-tenth.png", theme: "wild", start: "barley_gate",
  intro: "A valley of barley, pumpkins and autumn suppers. At every table there is one empty chair, and out of every ten sacks one is put aside. If you ask who it is for, people start talking about the weather.",
  points: {
    barley_gate: { name: "Barley Gate", icon: "ui_home", x: 50, y: 87, text: "The gate of the valley. Every year somebody paints the size of the harvest on it, in neat white numbers." },
    umberwick_green: { name: "Umberwick Green", icon: "ui_talk", x: 14.6, y: 83, text: "The village square: one very long table, a big scale and a chair where nobody sits.",
      later: [["harvest", "enough", "The table is as long as ever, but all the chairs are taken now. Somebody very tall has bent one of them."], ["harvest", "slain", "The table is as long as ever. They have burnt the empty chair, and everybody avoids looking at the place where it was."]] },
    supper_kitchen: { name: "The Supper Kitchen", icon: "door", x: 14, y: 56.5, text: "The kitchen where the whole valley cooks together. The pots are as big as baths." },
    crabapple_orchard: { name: "Crabapple Orchard", icon: "ui_mistakes", x: 7.5, y: 15, daily: true, foes: [redcap, noon], text: "Crooked trees with small, sour apples. They are very good in a pie, and very bad for your face." },
    prize_sties: { name: "The Prize Sties", icon: "ui_mistakes", x: 21, y: 19.5, daily: true, foes: [boar, redcap], text: "Here live the prize pigs of the valley. They have more medals than the army." },
    grist_mill: { name: "Crouch's Mill", icon: "ui_match", x: 37.8, y: 37.5, daily: true, foes: [kobold, rat], text: "Sacks, weights and account books. The miller has written down every grain since he was a boy." },
    pumpkin_patch: { name: "The Champion Patch", icon: "ui_mistakes", x: 62.5, y: 49, daily: true, foes: [reaper, crow], text: "The pumpkins for the competition grow here, inside a fence. The fence is to protect them from the neighbours." },
    rusted_toolyard: { name: "The Rusted Toolyard", icon: "ui_mistakes", x: 87, y: 52, daily: true, foes: [barghest, kobold], text: "Old tools that nobody has come back for. Some of them have started to move about on their own." },
    nether_sowley: { name: "Nether Sowley", icon: "door", x: 79.7, y: 81.5, text: "Three small houses and an almost empty food store.",
      later: [["chaff", "hire", "Three small houses that smell of new bread. Every Friday, twenty loaves leave for the fields."]] },
    scarecrow_row: { name: "The Row of Empty Poles", icon: "ui_mistakes", x: 85.5, y: 32.5, daily: true, foes: [scarecrow, crow], text: "Twenty poles for twenty scarecrows, and not one scarecrow.",
      later: [["chaff", "hire", "Twenty poles, and a scarecrow in a new coat on each of them. The one in blue salutes you."], ["chaff", "fight", "Twenty empty poles. The crows have noticed."]] },
    whispering_corn: { name: "The Whispering Corn", icon: "ui_mistakes", x: 62, y: 13, daily: true, foes: [noon, lanterns, scarecrow], text: "The corn is taller than a house. The paths inside it are never where they were yesterday." },
    hill_fork: { name: "The Kitchen Turn", x: 15.6, y: 69.8, fork: true, text: "One road goes up to the kitchen, one goes down to the village green, and the third goes back to the gate." },
    mill_fork: { name: "The Flour Road", x: 38.5, y: 48.8, fork: true, text: "There is flour on the ground, from years of badly closed sacks. The roads go to the mill, the kitchen and the pumpkins." },
    north_fork: { name: "The Last Turn", x: 62.5, y: 30.5, fork: true, text: "The people of the valley don't come further than this. Somebody has left a loaf of bread on a stone, and gone." },
    tenth_acre: { name: "The Tenth Acre", icon: "grave_sign", over: "shrine", x: 86, y: 12, lair: true, text: "A round field of black earth. Nobody sows anything here, and nobody will tell you why.",
      later: [["harvest", "enough", "The black earth is green. In the middle there is a large, neat pile of sacks with a label: “ENOUGH”."], ["harvest", "slain", "A round field of black earth, and a great many sacks to carry home. No birds land here."]] },
  },
  // Caminos: [de, a, puntos pequeños entre medias, trazado en píxeles del mapa de 384x512]. tools/paint_roads.py pinta los que no venían en el dibujo.
  roads: [
    ["barley_gate", "hill_fork", 1, [[182, 412], [152, 386], [100, 364]]], ["hill_fork", "umberwick_green", 0], ["hill_fork", "supper_kitchen", 0, [[54, 330]]],
    ["supper_kitchen", "crabapple_orchard", 1, [[18, 290], [12, 236], [14, 160]]], ["crabapple_orchard", "prize_sties", 0], ["prize_sties", "grist_mill", 1, [[90, 150], [100, 200]]], ["prize_sties", "whispering_corn", 1, [[130, 72], [185, 62]]],
    ["supper_kitchen", "mill_fork", 0, [[96, 262], [126, 258]]], ["mill_fork", "grist_mill", 0], ["mill_fork", "pumpkin_patch", 0], ["pumpkin_patch", "north_fork", 0], ["north_fork", "grist_mill", 0, [[190, 158]]],
    ["north_fork", "whispering_corn", 0], ["north_fork", "tenth_acre", 1, [[308, 104]]], ["north_fork", "scarecrow_row", 0, [[262, 192], [292, 200]]], ["scarecrow_row", "rusted_toolyard", 0], ["rusted_toolyard", "pumpkin_patch", 0],
    ["pumpkin_patch", "nether_sowley", 1, [[238, 322], [252, 350], [282, 364]]], ["nether_sowley", "barley_gate", 1, [[290, 438], [250, 455]]],
  ],
  quests: ["m02_1", "m02_2", "m02_3", "m02_4", "m02_5"],
  elites: [
    { ...CHAFF, at: "scarecrow_row", unless: ["chaff", "hire"], text: "A scarecrow in an old blue coat is inspecting twenty empty poles. He has a pitchfork, and he would like to know what you are doing on his parade ground. You can salute and walk on, or you can fight him." },
    { ...GOREHIDE, at: "prize_sties", text: "An ogre with a cleaver is looking at the pigs, and then at you, and then at the pigs. He doesn't seem to see much difference. You can close the gate quietly, or you can go in." },
  ],
  lair: { at: "tenth_acre", after: "m02_4", foe: GARNER, power: 1.3, go: "Step into the field",
    pending: "The harvest is still being taken, at",
    text: "The field is completely silent. In the middle of it, somebody very tall is counting sacks in a low voice.",
    warning: "This fight is much harder than anything else in the valley, and almost nobody wins the first time. If you fall, you wake up in Vell.",
    prep: {
      clause: { effect: "shell", at: "grist_mill", yes: "You have read the contract: you know how to make her lose count, and then she can't protect herself.", no: "You don't know her weak point. The old contract at the mill explains it.", again: "Read the contract again", text: "The old contract is still on the miller's table. The important part is written in very small letters, and the miller asks you a few questions before he lets you touch it.", won: "There it is, in small letters: if she loses count, she has to start again.", lost: "You get lost in the small letters. The miller takes the contract away from you, gently." },
      dolly: { effect: "flood", at: "whispering_corn", yes: "You carry a corn dolly: the flying blades won't touch you.", no: "You don't have a corn dolly to protect you. You can make one in the Whispering Corn.", again: "Make a corn dolly", text: "Hettie told you how to do it: take good corn, make each knot carefully, and don't hurry. The corn whispers a question for every knot.", won: "It has a head, two arms and a skirt. It looks a little like you.", lost: "It falls apart in your hands. It didn't look like anybody." },
      company: { effect: "stun", when: ["chaff", "hire"], yes: "Sergeant Chaff and his company will come when she gets angry, and she will lose a blow each time.", no: "The scarecrows won't come to help you. There is nothing to be done about that now." },
      supper: { when: ["supper", "chair"], yes: "The empty chair got its plate. She has eaten: she can take more, but she hits less hard.", no: "The empty chair got nothing. She is hungry: she is weaker, but she hits harder." },
    },
    end: { save: "harvest", npc: { name: "Old Mother Garner", sprite: "boss_garner" },
      text: [`She falls on her knees, and the grain runs out of her like water. With the grain come seven people: the winners of the last seven competitions. They are fat, healthy and very tired of counting.

She doesn't try to get up. “Your grandparents were hungry,” she says. “They asked me to keep food for them until there was enough. Nobody ever told me how much was enough. So I went on.”

She is waiting for you to say something.`,
      `The huge woman falls to her knees, and the grain pours out of her like water. Seven people come out with it: the winners of the last seven pumpkin competitions. They are fat, unhurt and very tired of counting.

She doesn't try to get up. “Your grandparents had lived through a famine,” she says. “They made me promise to keep food for them until there was enough. But nobody ever told me how much was enough, so I never stopped. What else could I do?”

She puts down her two sickles, the curved knives that farmers use to cut corn, and waits for your answer.`,
          `She sinks to her knees, and the grain pours out of her like water. Along with it come seven people: the winners of the last seven competitions, plump, unharmed and thoroughly sick of counting.

She makes no attempt to get up. “Your grandparents had been through a famine,” she says. “They made me promise to put food aside for them until there was enough. Not one of them ever told me how much that was. So I carried on. What else could I have done?”

She lowers both sickles and waits for your answer.`],
      question: "What do you do with her?",
      choices: [
        { id: "enough", text: "Tell her: “There is enough. Ten sacks a year, and no more.”", result: "She repeats it: “Ten sacks. Enough.” It is the word that she has been waiting for since before you were born. The next morning the sacks are back in the village, and there is somebody very tall at the end of the long table, trying to sit on a small chair.", gift: { shards: 6, items: ["aegis"] } },
        { id: "slain", text: "Finish it. The village must never be afraid again.", result: "It is quick. The valley gets all its food back, and nobody will ever take a sack again. But on the way home you notice that the crows are already sitting on the fences, and that nothing makes them fly away.", gift: { shards: 9 } },
      ] },
  },
};

export const TENTH_QUESTS = {
  m02_1: {
    code: "M02-1", bestAt: 4, title: "The Straw Company", kind: "Protection", minutes: 13,
    about: "Stop the attacks on the food store of Nether Sowley.",
    intro: [`Hunter,

Today you are going to a valley of farms, the Fields of Tenthsheaf. There is a very small village there, called Nether Sowley. It has only three houses, and somebody is stealing its food.

The people of the village say that the thieves are scarecrows: the figures of straw that stand in the fields to frighten the birds. A week ago they came down from their poles. Now they come to the village every day, all together, and take what they want.

There is a notice on the gate of the valley. Read it first. Then speak to Tibb, who looks after the village. Find out where the scarecrows go, and make them stop. How you do it is your decision.`,
      `Hunter,

Today you are going to a farming valley called the Fields of Tenthsheaf. One of its villages, Nether Sowley, is very small, with only three houses, and somebody is stealing the food that it has saved.

The villagers say that the thieves are scarecrows, the figures made of straw that stand in the fields to frighten the birds away. A week ago they climbed down from their poles. Since then, they have come to the village every day, all together, and taken what they wanted.

There is a notice on the gate of the valley, so read that first. Then talk to Tibb, the warden, who is in charge of the village. Find out where the scarecrows go afterwards, and stop them. You can decide how.`,
          `Hunter,

You're going to farming country today: a valley called the Fields of Tenthsheaf. One of its villages, Nether Sowley, is so small that it has just three houses, and somebody is emptying its food store.

According to the villagers, the culprits are scarecrows, the straw figures that are put up in fields to keep the birds away. A week ago they climbed down from their poles. Ever since, they have been turning up in the village daily, in a group, and helping themselves.

You'll find a notice on the valley gate, so begin by reading it. Then have a word with Tibb, who is in charge of the village. Find out where the scarecrows go afterwards, and put an end to it. How you go about it is up to you.`],
    steps: [
      { type: "read", at: "barley_gate", title: "The notice on the gate", prop: "ui_read", go: "Read the notice at Barley Gate",
        text: [`HELP! NETHER SOWLEY

They come every day at twelve o'clock. There are twenty of them.
On Monday they took ten loaves of bread. On Tuesday they took twelve loaves and two coats. On Wednesday they took all the bread and all the blankets.
They didn't take the money. They didn't take the silver cups.
Please come before Friday. There isn't any bread left.
Tibb`,
        `HELP NEEDED IN NETHER SOWLEY

They come every day at noon, twenty of them, marching. On Monday they took ten loaves of bread. On Tuesday they took twelve loaves and two coats. On Wednesday they took all the bread in the village, and the blankets too.

Strangely, they have not taken any money, although the box was open, and they have not touched the silver cups, which were next to the bread.

Please hurry, whoever you are. We have nothing left to eat except turnips.

Tibb, Warden of Nether Sowley`,
          `ASSISTANCE WANTED, NETHER SOWLEY

They come at noon each day, twenty of them, in step. Ten loaves went on Monday; a dozen on Tuesday, along with two coats; and on Wednesday every last loaf in the place, and the blankets as well.
Oddly enough, they have yet to lay a finger on the money, though the box was open, nor on the silver cups, which were right beside the bread.
Whoever you are, please hurry. We are down to turnips.
Tibb, Warden`],
        question: "What do the thieves want?",
        choices: [
          { text: "Bread and warm things. They aren't interested in money.", ok: true, result: "Bread, coats and blankets, but no money and no silver. These are not normal thieves. Tibb is waiting for you in Nether Sowley." },
          { text: "The money and the silver cups.", ok: false, result: "They left the money and the cups. They only took bread, coats and blankets. These are not normal thieves. Tibb is waiting for you in Nether Sowley." },
          { text: "Everything they can carry.", ok: false, result: "No: they left the money and the silver. They only took bread, coats and blankets. These are not normal thieves. Tibb is waiting for you in Nether Sowley." },
        ] },
      { type: "talk", at: "nether_sowley", npc: TIBB, go: "Speak to Tibb in Nether Sowley",
        scene: "In the village of Nether Sowley, just before midday. The player has come to stop the scarecrows who take the village's bread and has to ask Tibb questions to understand what is happening. She answers with the facts she knows.",
        open: ["“You read my notice? Good. They will be here soon,” says Tibb. “Ask me your questions, quickly.”",
          "“Good, somebody reads our notices. They will be here in less than an hour,” says Tibb, and she closes the shutters. “If there is anything that you want to know, ask me now.”",
          "“So somebody does read notices. Good. They'll be here within the hour,” says Tibb, and closes the shutters. “If there's anything you need to know, now would be the time.”"],
        goals: [
          { id: "who", text: "Ask who they are or who leads them", rule: "The player has asked who the attackers are, how many there are, or who leads them." },
          { id: "where", text: "Ask where they go afterwards", rule: "The player has asked where the scarecrows go after the attack or where they come from." },
          { id: "why", text: "Ask why they are doing it", rule: "The player has asked why the scarecrows are angry, why they do this, or what happened before they left their poles." },
        ],
        script: [
          { say: ["“What do you want to know?”", "“Well? What would you like to know?”",
          "“Well? What would you like to know?”"], options: {
            easy: [
              { text: "“How many of them are there?”", ok: true, why: "“How many” + “are there”: the question form of “there are”." },
              { text: "“How many there are?”", ok: false, why: "In a question the verb goes first: “How many are there?”" },
              { text: "“How much are they?”", ok: false, why: "“How much are they?” asks the price. To count people, use “How many are there?”" }],
            mid: [
              { text: "“Is there anybody who tells them what to do?”", ok: true, why: "“Who tells them what to do” describes the person you are looking for." },
              { text: "“Is there anybody who tell them what to do?”", ok: false, why: "“Anybody” takes a singular verb: “who tells”." },
              { text: "“Is there anybody who tells them what do?”", ok: false, why: "The phrase is “what to do”, with “to”." }],
            full: [
              { text: "“Is there anybody in charge of them?”", ok: true, why: "“In charge of” means giving the orders. And “anybody” is right in a question." },
              { text: "“Is there anybody who commands in them?”", ok: false, why: "We say “Is anybody in charge of them?” or “Who leads them?”" },
              { text: "“Who does lead them?”", ok: false, why: "When “who” is the subject, there is no “does”: “Who leads them?”" }] } },
          { say: ["“Twenty. The one with the blue coat gives the orders.”", "“There are twenty of them, and the one in the blue coat gives the orders. He even says ‘please’.”",
          "“Twenty of them, and the one in the blue coat gives the orders. He says ‘please’, if you can believe it.”"], options: {
            easy: [
              { text: "“Where do they go after that?”", ok: true, why: "Do + subject + verb: “Where do they go?”" },
              { text: "“Where they go after?”", ok: false, why: "The question needs “do”: “Where do they go after that?”" },
              { text: "“Where are they go?”", ok: false, why: "Use “do”, not “are”, with “go”: “Where do they go?”" }],
            mid: [
              { text: "“Do you know where they go after that?”", ok: true, why: "Inside a question, the order is normal: “where they go”." },
              { text: "“Do you know where do they go after that?”", ok: false, why: "Don't use “do” twice: “where they go”." },
              { text: "“Do you know where they going after that?”", ok: false, why: "It needs a complete verb: “where they go” or “where they are going”." }],
            full: [
              { text: "“Have you any idea where they go afterwards?”", ok: true, why: "An indirect question, so the order is normal: “where they go”." },
              { text: "“Have you any idea where do they go afterwards?”", ok: false, why: "Inside another question there is no “do”: “any idea where they go”." },
              { text: "“Do you know to where they go after?”", ok: false, why: "“Where” already includes “to”: “Do you know where they go afterwards?”" }] } },
          { say: ["“To the tall corn, in the north. They always go there.”", "“They go north, into the tall corn. Nobody follows them in there, and I don't blame anybody for that.”",
          "“Up north, into the tall corn. Nobody follows them in there, and I can't say I blame anybody.”"], options: {
            easy: [
              { text: "“Why are they angry with you?”", ok: true, why: "Why + are + subject. And you are angry “with” a person." },
              { text: "“Why they are angry?”", ok: false, why: "In a question the verb goes before the subject: “Why are they angry?”" },
              { text: "“Why do they angry?”", ok: false, why: "“Angry” is an adjective, so use “be”: “Why are they angry?”" }],
            mid: [
              { text: "“Why did they leave their poles in the first place?”", ok: true, why: "“In the first place” asks about the original reason." },
              { text: "“Why they left their poles in the first place?”", ok: false, why: "A question needs “did”: “Why did they leave?”" },
              { text: "“Why did they left their poles in the first place?”", ok: false, why: "After “did” we use the basic verb: “leave”." }],
            full: [
              { text: "“What made them leave their poles in the first place?”", ok: true, why: "“Make somebody do”, without “to”. “In the first place” asks for the origin." },
              { text: "“What made them to leave their poles?”", ok: false, why: "“Make” takes the verb without “to”: “What made them leave?”" },
              { text: "“What is the motive that they left?”", ok: false, why: "Say “Why did they leave?” or “What was their reason for leaving?”" }] } },
        ],
        end: ["Tibb's face goes red. “We… we promised them something, a long time ago,” she says. “I don't want to talk about it.” Then she looks out of the window. “They are here!”",
          "Tibb's face turns red. “We made a promise to them, years ago,” she says. “Perhaps we haven't really…” She stops and looks out through the shutters, as if she were glad to change the subject. “Oh, good. They're here.”",
          "Tibb turns the colour of a beetroot. “There was a promise. Years ago. We may not have been entirely…” She stops, and looks through the shutters with something like relief. “Oh, good. They're here.”"],
        fail: "“I can't answer that,” says Tibb. “Think. What do you need to know, if you want to stop them?”" },
      { type: "fight", at: "nether_sowley", foes: [scarecrow], go: "Defend the food store of Nether Sowley", text: "Twenty scarecrows march into the village. Nineteen stop at the well. One comes to the door of the food store, lifts a sickle and says, in a voice like dry leaves: “Move, please.”", won: "The scarecrow falls down, gets up again, picks up its hat and goes back to the others. They leave in two perfect lines. They have dropped some straw, and it makes a trail." },
      { type: "fight", at: "rusted_toolyard", foes: [barghest], go: "Follow the trail of straw to the Rusted Toolyard", text: "The straw goes between the old tools. Behind the last cart, two red eyes open. It is a black dog as big as a calf. In these parts people say that if you see it at night, somebody will die. Nobody says who.", won: "The black dog goes away without a sound. Under the cart you can see more straw. It goes north, past the empty poles and into the tall corn." },
      { type: "read", at: "whispering_corn", title: "A paper in the corn", prop: "ui_read", go: "Follow the straw into the Whispering Corn",
        text: [`The scarecrows sleep here. There are twenty beds of straw, and next to them there is a paper:

THE STRAW COMPANY
Soldiers: 20
Years of work in the fields of Nether Sowley: 8
The village promised us: one loaf of bread and one coat every year for each soldier.
Loaves that we should have: 160. Loaves that we have received: 0.
Coats that we have received: 0.
We asked for our pay three times. Nobody answered.`,
        `You have found their camp: twenty beds of straw in two neat lines. There is a sheet of paper on a post.

THE STRAW COMPANY: ACCOUNTS
Soldiers: twenty.
Work: eight years of guarding the fields of Nether Sowley, in all weathers.
What the village promised: one loaf and one coat for each soldier, every year.
Loaves that they owe us: a hundred and sixty. Loaves received: none. Coats received: none.
Letters that we have sent about this: three. Answers: none.`,
          `You have found their camp: twenty straw beds, made with military neatness. Pinned to a post there is a sheet of paper.

THE STRAW COMPANY: ACCOUNTS
Strength: twenty.
Service: eight years, in all weathers, guarding the crops of Nether Sowley.
Terms agreed with the village: per soldier and per year, one loaf and one coat.
Loaves due to date: a hundred and sixty. Loaves received: none. Coats received: none.
Letters sent on the subject: three. Replies: see “Coats received”.`],
        question: "Why are the scarecrows taking bread and coats?",
        choices: [
          { text: "Because the village never paid them for their work.", ok: true, result: "They guarded the fields for eight years, and the village never gave them the bread and the coats that it had promised. That is what Tibb didn't want to tell you. Their sergeant is at the Row of Empty Poles." },
          { text: "Because they want to sell them.", ok: false, result: "They aren't selling anything. The village promised them a loaf and a coat every year for their work, and never paid. That is what Tibb didn't want to tell you. Their sergeant is at the Row of Empty Poles." },
          { text: "Because somebody else is paying them to do it.", ok: false, result: "Nobody has ever paid them: that is the problem. The village promised them a loaf and a coat every year for their work, and gave them nothing. That is what Tibb didn't want to tell you. Their sergeant is at the Row of Empty Poles." },
        ] },
      { type: "choose", at: "scarecrow_row", save: "chaff", go: "Find the sergeant at the Row of Empty Poles", npc: { name: "Sergeant Chaff", sprite: "boss_chaff" },
        text: [`A scarecrow in a blue coat is standing in front of twenty empty poles.

“Sergeant Chaff, of the Straw Company,” he says. “We worked for eight years. They paid us nothing. So now we take what is ours.”

He looks at you. “Did they send you to fight, or did they send you to pay?”`,
        `A scarecrow in an old blue coat is standing very straight in front of twenty empty poles.

“I am Sergeant Chaff, the leader of the Straw Company,” he says. “We guarded these fields for eight years, and we never got one loaf or one coat. We wrote letters, and they were very polite. In the end we decided to come and take what we were owed.”

He looks at you carefully. “So, have they sent somebody to pay us, or somebody to get rid of us?”`,
          `A scarecrow in a faded blue coat is standing at attention in front of twenty empty poles.

“Sergeant Chaff, commanding the Straw Company,” he says. “Eight years we stood out here. Not one loaf. Not one coat. We wrote. We were very polite about it. In the end we thought we had better come and collect.”

He looks you up and down. “So have they sent somebody to settle the bill, or somebody to settle us?”`],
        question: "How do you stop the attacks?",
        choices: [
          { id: "hire", text: "Offer them a fair deal for the village.", result: "Chaff puts his pitchfork in the ground. “A deal,” he says. “Very well. But I want numbers, not nice words.”" },
          { id: "fight", text: "Fight him, and send his company away.", result: "“I see,” says Chaff. He sounds more tired than angry. He takes off his hat, puts it on one of the poles and picks up his pitchfork." },
        ] },
      { at: "scarecrow_row", on: "chaff", by: {
        hire: { type: "talk", npc: CHAFF_TALK, go: "Agree on a fair deal with Sergeant Chaff",
          scene: "At the Row of Empty Poles. The player speaks for the village and is negotiating with Sergeant Chaff, whose scarecrows were not paid for eight years. The player must make a clear offer so that the scarecrows return to their poles and stop taking bread.",
          open: ["“We are twenty,” says Chaff. “What will the village give us?”",
            "“There are twenty soldiers, and they have worked for eight years,” says Chaff. “Tell me what the village is ready to give us.”",
          "“Twenty soldiers, eight years,” says Chaff. “Let's hear what the village is prepared to offer.”"],
          goals: [
            { id: "pay", text: "Say what the village will give them", rule: "The player has offered something concrete to the scarecrows, such as bread, coats or another payment, with an amount or for each of them." },
            { id: "when", text: "Say when they will get it", rule: "The player has said when or how often the scarecrows will be paid." },
            { id: "back", text: "Ask for something in return", rule: "The player has asked the scarecrows to go back to the poles, to stop taking food, or to do something in exchange." },
          ],
          script: [
            { say: ["“How much bread?”", "“How much bread are you offering?”",
          "“How much bread are we talking about?”"], options: {
              easy: [
                { text: "“One loaf for each of you, and a new coat.”", ok: true, why: "Clear numbers. “Bread” can't be counted, but “loaves” can: one loaf, two loaves." },
                { text: "“One bread for each of you.”", ok: false, why: "“Bread” is uncountable: “a loaf of bread”, “some bread”." },
                { text: "“Many bread for all.”", ok: false, why: "“Many” is for things you can count. Say “a lot of bread”." }],
              mid: [
              { text: "“You will each get one loaf and a new coat.”", ok: true, why: "“Each” goes after the subject: “you will each get”." },
              { text: "“Each of you will to get one loaf and a new coat.”", ok: false, why: "After “will” we use the verb without “to”." },
              { text: "“You will get each one a loaf and a new coats.”", ok: false, why: "“A” is singular: “a new coat”." }],
            full: [
                { text: "“A loaf apiece, and a coat each before the winter sets in.”", ok: true, why: "“Apiece” means for each one, and “set in” is what bad weather does when it comes to stay." },
                { text: "“A loaf by head, and a coat to each.”", ok: false, why: "“Por cabeza” is “per head” or “apiece”: “a loaf per head, and a coat each”." },
                { text: "“Enough breads for everyone.”", ok: false, why: "“Bread” has no plural here: “enough bread” or “enough loaves”." }] } },
            { say: ["“When?”", "“We've heard ‘soon’ before. When, exactly?”"], options: {
              easy: [
                { text: "“Every Friday, starting this week.”", ok: true, why: "“Every” + a day in the singular says how often. And there is a clear start." },
                { text: "“All the Fridays.”", ok: false, why: "For something that repeats, say “every Friday” or “on Fridays”." },
                { text: "“In Friday of every week.”", ok: false, why: "Days take “on”: “on Friday”. Here the best is “every Friday”." }],
              mid: [
              { text: "“You'll get the first loaves tonight, and then every Friday.”", ok: true, why: "“Every Friday” shows a promise that repeats." },
              { text: "“You'll get the first loaves tonight, and then all the Fridays.”", ok: false, why: "For something regular we say “every Friday”." },
              { text: "“You'll get the first loaves until tonight, and then every Friday.”", ok: false, why: "Use “tonight” or “by tonight”, not “until tonight”." }],
            full: [
                { text: "“Every Friday, and you'll have the first loaves by tonight.”", ok: true, why: "“By tonight” gives a limit: tonight or earlier. Exactly what he wanted." },
                { text: "“Every Friday, and the first loaves until tonight.”", ok: false, why: "“Until” is for something that continues. A limit is “by”: “by tonight”." },
                { text: "“Each Fridays, without fail.”", ok: false, why: "“Each” and “every” take the singular: “every Friday, without fail”." }] } },
            { say: ["“And what do you want from us?”", "“And what does the village want from us in return?”",
          "“And what does the village expect in return?”"], options: {
              easy: [
                { text: "“You have to go back to the fields and stop taking food.”", ok: true, why: "“Stop” + -ing: to end an activity." },
                { text: "“You have to come back and stop to take food.”", ok: false, why: "“Stop to take” means stopping in order to take it! Say “stop taking food”." },
                { text: "“You must to go back to the fields.”", ok: false, why: "“Must” goes without “to”: “You must go back”." }],
              mid: [
              { text: "“We want you to go back to your poles and stop taking food.”", ok: true, why: "“Want” + person + “to” + verb." },
              { text: "“We want that you go back to your poles and stop taking food.”", ok: false, why: "Don't use “that” after “want”: “we want you to go”." },
              { text: "“We want you go back to your poles and stop to take food.”", ok: false, why: "It needs “to go”, and “stop taking” means that you don't do it any more." }],
            full: [
                { text: "“That you go back to your poles, as long as you're paid on time.”", ok: true, why: "“As long as” is a condition, and it protects both sides." },
                { text: "“That you go back to your poles, as long as you will be paid.”", ok: false, why: "After “as long as” use the present: “as long as you are paid”." },
                { text: "“We expect that you return to the poles, no?”", ok: false, why: "“Expect somebody to do”: “We expect you to return.” And English has no “no?” at the end." }] } },
          ],
          end: ["Chaff thinks about it, and then he shakes your hand. It feels like shaking hands with a broom. “Company! To your poles!” Twenty scarecrows climb up, and the crows leave. “One more thing,” says Chaff. “We only came at midday. If food disappears at night, that isn't us. We have seen what does it. When you go to look for it, call us.”",
            `Chaff thinks about it, and then he shakes your hand. It feels like shaking hands with a brush. “Company! To your posts!” Twenty scarecrows climb back onto their poles, and all the crows in the valley fly away.

“One more thing,” he says. “We only came at midday. If food disappears at night, it isn't us who take it. We have been standing out here long enough to see who it is. When you go to find it, call us.”`,
          "Chaff considers this, then shakes your hand. It is like shaking hands with a broom. “Company! To your posts!” Twenty scarecrows climb back up, and every crow in the valley remembers that it has something to do somewhere else. “One more thing,” he says. “We only ever came at noon. Whatever goes missing at night is none of our doing. We've stood out here long enough to see what it is. When you go after it, send for us.”"],
          fail: "“Nice words,” says Chaff. “We have had eight years of nice words.” He pulls his pitchfork out of the ground.",
          lose: { type: "fight", elite: CHAFF, go: "Defeat Sergeant Chaff", text: "Chaff doesn't believe in your deal. He salutes you, as the rules demand, and lowers his pitchfork.", won: "Chaff sits down against a pole. “All right,” he says. “We'll go. But we only came at midday. If food disappears at night, that isn't us.” In the evening, twenty figures walk away over the hill in two perfect lines.",
            flee: { text: "Promise the bread and coats in writing", set: { chaff: "hire" }, result: "You write it down: twenty loaves every Friday and twenty coats. Chaff reads it four times. “This is all we ever wanted,” he says. “Company! To your poles!” And then, more quietly: “We only came at midday. What disappears at night isn't us. When you go to look for it, call us.”" } } },
        fight: { type: "fight", elite: CHAFF, go: "Defeat Sergeant Chaff", text: "Chaff salutes you, as the rules demand, and lowers his pitchfork.", won: "Chaff sits down against a pole. “All right,” he says. “We'll go. But we only came at midday. If food disappears at night, that isn't us.” In the evening, twenty figures walk away over the hill in two perfect lines.",
          flee: { text: "Lower your weapon and offer them their pay", set: { chaff: "hire" }, result: "“Twenty loaves every Friday,” you say, “and twenty coats.” Chaff stops. “This is all we ever wanted,” he says. “Company! To your poles!” And then, more quietly: “We only came at midday. What disappears at night isn't us. When you go to look for it, call us.”" } },
      } },
    ],
    reward: { xp: 90, shards: 3, items: ["potion", "aegis"], piece: "tenth_vest", best: ["scroll"] },
    epilogueOn: "chaff",
    epilogue: { hire: "Tibb takes the first twenty loaves to the fields herself. “We should have done this eight years ago,” she says. Nobody disagrees.", fight: "Nether Sowley has bread again. It also has twenty empty poles and a great many crows. “Thank you,” says Tibb, without looking at the fields." },
  },

  m02_2: {
    code: "M02-2", bestAt: 5, title: "Supper for Sixty", kind: "Against the clock", minutes: 13,
    about: "Find everything the cook needs and get supper on the table before the moon comes up.",
    intro: [`Hunter,

No monsters today, I hope. Today you are going to help a cook.

In the Fields of Tenthsheaf there is a big supper every autumn, on the village green. Sixty people are coming tonight. The cook is called Dorrit Quince, and she has a problem: a lot of the food has disappeared from her kitchen, and her biggest pot has disappeared too.

Supper has to be on the table before the moon comes up. In that valley they are very serious about this, and they don't like to explain why.

Go to the Supper Kitchen. Read Dorrit's list, get what is missing, and bring everything to Umberwick Green in time.`,
      `Hunter,

With a bit of luck, there will be no monsters today. You are going to help a cook.

Every autumn, the people of the Fields of Tenthsheaf have a big supper together in the village square. This evening they are expecting sixty guests. However, the cook, Dorrit Quince, has a problem: a lot of the food has disappeared from her kitchen, and so has her biggest pot.

Supper must be on the table before the moon comes up. The people there are very strict about this, although they don't like to explain why.

Go to the Supper Kitchen and look at Dorrit's list. Then find everything that is missing, and take it to Umberwick Green, the village square, in time.`,
          `Hunter,

With a bit of luck there'll be no monsters today. You're going to give a cook a hand.

Every autumn, the people of the Fields of Tenthsheaf sit down to a big supper together on the village green. Sixty guests are expected tonight. The cook, Dorrit Quince, is in trouble: a good part of the food has vanished from her kitchen, and so has her largest pot.

Supper must be on the table before the moon rises. They are remarkably strict about that down there, and remarkably bad at explaining why.

Go to the Supper Kitchen, look at what's on Dorrit's list, track down whatever's missing, and get it all to Umberwick Green in time.`],
    steps: [
      { type: "read", at: "supper_kitchen", npc: DORRIT, go: "Look at Dorrit's list in the Supper Kitchen",
        text: [`Dorrit gives you a wet piece of paper. “We have ten bells until the moon comes up. This is the list. Hurry!”

SUPPER FOR 60 PEOPLE
- Bread: 120 pieces. We have them.
- Soup: 120 bowls. We have the vegetables, but the big pot isn't here.
- Apple pie: 120 pieces. We have flour. We don't have any apples.
- Eggs: 120. We don't have any.

“What are you looking at?” says Dorrit. “It's a normal list.”`,
        `Dorrit gives you a wet sheet of paper. “We have ten bells until the moon comes up. Don't just stand there!” In the valley, a bell rings every few minutes to count the time.

SUPPER FOR 60 GUESTS
Bread: 120 pieces (ready).
Soup: 120 bowls. The vegetables are ready, but the big pot is missing.
Apple pie: 120 pieces. There is plenty of flour, but no apples.
Eggs: 120. There are none at all.

Dorrit sees your face. “It's a completely normal list,” she says, a bit too fast.`,
          `Dorrit pushes a damp sheet of paper into your hands. “Ten bells until moonrise. That's what we need. Don't just stand there!”

SUPPER, 60 GUESTS
Bread, 120 slices (done).
Soup, 120 bowls. Vegetables ready; big pot nowhere to be found.
Apple pie, 120 slices. Plenty of flour, not a single apple.
Eggs, 120. None whatsoever.

She notices your expression. “It's a perfectly ordinary list,” she says, rather too quickly.`],
        question: "What is strange about the list?",
        choices: [
          { text: "There is food for twice as many people.", ok: true, result: "Sixty guests, but a hundred and twenty of everything. “Half of it is for the empty chair,” says Dorrit in the end. “We always do it. Please don't ask me any more. Go and see Hal about the apples!”" },
          { text: "There isn't enough food for everybody.", ok: false, result: "It is the opposite: sixty guests, but a hundred and twenty of everything. “Half of it is for the empty chair,” says Dorrit in the end. “We always do it. Please don't ask me any more. Go and see Hal about the apples!”" },
          { text: "There is no meat.", ok: false, result: "Look at the numbers: sixty guests, but a hundred and twenty of everything. “Half of it is for the empty chair,” says Dorrit in the end. “We always do it. Please don't ask me any more. Go and see Hal about the apples!”" },
        ] },
      { type: "talk", at: "crabapple_orchard", npc: HAL, go: "Haggle with Hal for the apples at Crabapple Orchard", price: 8, lowest: 2,
        scene: "In the crabapple orchard, in the afternoon. The player needs the last six baskets of apples in the valley for tonight's supper. Hal asks for 8 rune shards. He never gives them away for free.",
        open: ["“Apples?” says Hal. “I have six baskets. They are the last apples in the valley. Eight shards, please.”",
          "“Apples?” says Hal, the apple grower, without moving from his tree. “You're lucky. I have six baskets, and they are the last ones in the valley, so I can't sell them for less than eight shards.”",
          "“Apples, is it?” says Hal, and goes on leaning on his tree. “You're in luck. Six baskets, and they're the last in the valley, so I couldn't let them go for less than eight shards.”"],
        goals: [
          { id: "flaw", text: "Give a reason why it costs too much", rule: "The player has given a reason why the price is too high: the apples are small, sour or old, it is for the village supper, Hal will eat there too, and so on." },
          { id: "offer", text: "Make a clear offer", rule: "The player has proposed a specific price or a specific exchange." },
          { id: "walk", text: "Be ready to leave, politely", rule: "The player has politely shown that they may leave or do without the apples if the price does not improve." },
        ],
        script: [
          { say: "“Eight shards. Look how round they are!”", options: [
            { text: "“They're a bit small, and they're for the supper. You're coming too, aren't you?”", ok: true, why: "Two good reasons, and a question tag that he can only answer with “yes”." },
            { text: "“They are too much small.”", ok: false, why: "“Too” goes alone before an adjective: “They are too small.”" },
            { text: "“Your apples are ugly, like your hat.”", ok: false, why: "Correct English, but insults rarely bring a price down." }] },
          { say: "“Well, yes, I'm coming. Six shards, then. How much can you pay?”", price: 6, no: "“{price} shards. How much can you pay, then?”", options: [
            { text: "“How about three shards for all six baskets?”", ok: true, why: "“How about…?” is a friendly way to make an offer, and the offer is clear." },
            { text: "“How about to pay three shards?”", ok: false, why: "“How about” takes a noun or -ing: “How about paying three shards?”" },
            { text: "“I can pay few.”", ok: false, why: "“Few” is for things you count, and it isn't a number. Say “I can't pay much”, or better, name a price." }] },
          { say: "“Three? For six baskets? Five, and that's my last word.”", price: 5, no: "“{price} shards. I have a family of trees to feed.”", options: [
            { text: "“Never mind, then. We'll make the pie without apples. See you tonight!”", ok: true, why: "“Never mind” is a polite way to give up. He is already imagining that pie." },
            { text: "“Then nothing. I go.”", ok: false, why: "“Entonces nada” is “Never mind, then”, and for a decision you take now, “I'll go”." },
            { text: "“OK, eight shards.”", ok: false, why: "Correct, but he was already asking for less! Try showing that you can leave." }] },
        ],
        close: { say: "“Apple pie without apples? Wait! Three shards, and take the baskets.”", price: 3, no: "“{price} shards, as I said. Take them, before I change my mind.”" },
        end: ["Hal puts the baskets on a small cart. “Three bells have gone already,” he says. “You need eggs? Try the farm behind the sties. But be careful with the big one.”",
          "Hal puts the baskets on a cart and says goodbye to each one of them. “Three bells have gone,” he says. “If you are looking for eggs, there are hens behind the pig houses. But be careful with the big animal there, because it isn't a hen.”",
          "Hal loads the baskets onto a cart and wishes each of them goodbye. “That's three bells gone,” he says. “If it's eggs you're after, there are hens behind the prize sties. Mind the big one. It isn't a hen.”"],
        fail: "“Eight shards,” says Hal, and bites into an apple. It takes him some time to be able to speak again. “I'm in no hurry.”" },
      { type: "fight", at: "prize_sties", foes: [boar], go: "Get the eggs from behind the Prize Sties", text: "The hens live behind the pigs, and between you and the hens there is a boar as big as a cart. Its tusks are red. It has a blue ribbon that says FIRST PRIZE, and it is not going to let anybody forget it.", won: "The boar goes back to its corner with its ribbon. You fill four baskets with eggs. Far away, a bell rings: five gone, five to go. Now, the pot. A trail of soup goes from the kitchen all the way to the Rusted Toolyard." },
      { type: "fight", at: "rusted_toolyard", foes: [kobold, kobold], go: "Get the big pot back from the Rusted Toolyard", text: "The big pot is upside down behind a cart, and it has legs. When you lift it, there are two kobolds under it, each with a knife and a sack of flour. “Our house!” shouts the first one.", won: "The kobolds run away and leave you the pot. They have cleaned it, which is more than Dorrit does. Eight bells have gone. You have everything: run to Umberwick Green!" },
      { type: "trial", at: "umberwick_green", of: 4, need: 3, soft: true, npc: { name: "Dorrit Quince, the cook", sprite: "npc_dorrit" }, go: "Help Dorrit cook on Umberwick Green",
        text: "Dorrit is cooking on the green, and she shouts four questions at the same time as she cuts, fries and stirs. “Quick, quick! Three good answers, and we'll be on time!”",
        won: "The last pie comes out as the ninth bell rings. Sixty people sit down. The sixty-first chair, at the end of the table, stays empty.",
        lost: "Something burns, something falls, and half the soup goes over Dorrit's shoes. Even so, when the tenth bell rings there is food on the table. The chair at the end of it stays empty." },
      { type: "choose", at: "umberwick_green", save: "supper", go: "Serve the supper on Umberwick Green", npc: DORRIT,
        text: [`Dorrit is standing next to you with the big spoon. She is worried.

“There isn't enough for both,” she says quietly. “We lost too much food this week. If I fill the plate of the empty chair, as we do every year, everybody else gets only half a supper. If I give everybody a full supper, that plate stays empty.”

“And what happens if it stays empty?” you ask. “I don't know,” says Dorrit. “Nobody has ever tried.”`,
        `Dorrit is standing next to you with a big spoon, counting with her fingers, and she doesn't like the result.

“There isn't enough food for both,” she says quietly. “Too much has been stolen this week. If I fill the plate of the empty chair, as we always do, everybody else will go home hungry. If I give the guests a good supper, that plate will stay empty.”

You ask what would happen then. “I don't know,” says Dorrit. “Nobody has ever dared to find out.”`,
          `Dorrit is standing beside you with the serving spoon, doing sums under her breath, and not enjoying the results.

“There isn't enough for both,” she says in a low voice. “Too much has gone missing this week. Either I fill the empty chair's plate, the way we always have, and everybody else goes home half hungry. Or they get a proper supper, and that plate stays bare.”

You ask what would happen in that case. “That's just it,” says Dorrit. “Nobody's ever been brave enough to find out.”`],
        question: "Who gets the food?",
        choices: [
          { id: "chair", text: "Fill the plate of the empty chair.", result: "The plate is as big as a wheel, and it takes four people to fill it. The guests get half a bowl of soup each. Nobody complains, and everybody looks at their spoon. One old man gives you a scroll. “For respecting the custom,” he says.", gift: { items: ["scroll"] } },
          { id: "village", text: "Give the people a full supper.", result: "For the first time in years, everybody eats until they are full. There is singing. A farmer who sells at the market in Vell shakes your hand for a long time: from now on, you pay what their own family pays. Nobody looks at the empty plate.", gift: { shards: 2 } },
        ] },
      { at: "umberwick_green", on: "supper", type: "read", title: "The next morning", prop: "ui_read", go: "Look at the empty chair", by: {
        chair: { text: [`In the morning you go to look at the empty chair. The plate is clean. There isn't even a crumb of bread on it.

The ground is soft. From the chair to the north there is a line of footprints. They are deep, and very far from each other. Each one has two parts, like the foot of a goat or a deer. But they are as big as a bucket.`,
          `Early in the morning you go to look at the empty chair. The plate has been licked completely clean.

The ground is still soft because it rained. A line of footprints goes from the chair to the north. They are deep and very far apart, and each one is split in two, like the footprint of a deer. However, each one is so big that you could wash your face in it.`,
          `First thing in the morning you go and look at the empty chair. The plate has been licked clean.

The ground is still soft from the rain. A line of prints leads away from the chair, heading north. They are deep and extraordinarily far apart, and each is split in two, like a deer's or a goat's, except that you could wash your face in one of them.`] },
        village: { text: [`In the morning you go to look at the empty chair. It is broken in two. On the clean plate, somebody has cut a line with something sharp.

The ground is soft. From the chair to the north there is a line of footprints. They are deep, and very far from each other. Each one has two parts, like the foot of a goat or a deer. But they are as big as a bucket.`,
          `Early in the morning you go to look at the empty chair. It has been broken in two, and something very sharp has cut a long line across the empty plate.

The ground is still soft because it rained. A line of footprints goes from the chair to the north. They are deep and very far apart, and each one is split in two, like the footprint of a deer. However, each one is so big that you could wash your face in it.`,
          `First thing in the morning you go and look at the empty chair. It has been snapped in two, and a single line has been scored right across the bare plate with something very sharp.

The ground is still soft from the rain. A line of prints leads away from the chair, heading north. They are deep and extraordinarily far apart, and each is split in two, like a deer's or a goat's, except that you could wash your face in one of them.`] } },
        question: "What came to the table last night?",
        choices: [
          { text: "Something very big, with hooves.", ok: true, result: "It is enormous, it has hooves, and it lives somewhere in the north. Dorrit covers the footprints with a tablecloth before the children wake up. “So now you know why we have supper before the moon comes up,” she says." },
          { text: "One of the guests, who was still hungry.", ok: false, result: "No guest has feet like that: two parts, like a deer, and as big as a bucket. Dorrit covers the footprints with a tablecloth before the children wake up. “So now you know why we have supper before the moon comes up,” she says." },
          { text: "A goat from the village.", ok: false, result: "The shape is right, but the size isn't: each one is as big as a bucket. Dorrit covers the footprints with a tablecloth before the children wake up. “So now you know why we have supper before the moon comes up,” she says." },
        ] },
    ],
    reward: { xp: 100, shards: 4, items: ["potion", "scroll"], piece: "tenth_ladle", best: ["amulet"] },
  },

  m02_3: {
    code: "M02-3", bestAt: 6, title: "The Heaviest Pumpkin", kind: "Mystery", minutes: 14,
    about: "Find out who cheated in the pumpkin competition, and why.",
    intro: [`Hunter,

This one sounds funny, but nobody there is laughing.

Every autumn, in the Fields of Tenthsheaf, there is a competition: the heaviest pumpkin wins. Yesterday the winner was Maud Tilling. Now half the village says that somebody cheated. Maud says that she didn't do anything. The miller, who owns the scale, says that the scale is perfect.

They have asked for a person from outside, because they don't believe each other any more.

The winning pumpkin is still on the scale, on Umberwick Green. Start there. Look at the numbers, talk to people and find out two things: who did it, and why. The second one is more important.`,
      `Hunter,

This may sound like a joke, but I am told that nobody in the valley is laughing.

Every autumn, the Fields of Tenthsheaf have a competition for the heaviest pumpkin. Yesterday a woman called Maud Tilling won it. This morning, half of the village is saying that somebody cheated. Maud says that she had nothing to do with it, and the miller, who owns the scale, says that his scale is perfect.

They don't believe each other any more, so they have asked for somebody from outside.

The winning pumpkin is still on the scale in Umberwick Green, so start there. Check the numbers, ask questions, and find out who cheated and why. I think that the second question is the most important one.`,
          `Hunter,

This may sound like a joke. I'm told that nobody down there is laughing.

Every autumn the Fields of Tenthsheaf hold a competition for the heaviest pumpkin. Yesterday it was won by Maud Tilling, and by this morning half the village was claiming that it had been rigged. Maud swears she had nothing to do with it. The miller, who owns the scale, swears by his scale.

They have asked for somebody from outside, since they have stopped believing one another.

The winning pumpkin is still sitting on the scale on Umberwick Green, so that's the place to start. Go over the numbers, question whoever needs questioning, and find out who did it and why. If you ask me, the second question matters more than the first.`],
    steps: [
      { type: "read", at: "umberwick_green", title: "The winning pumpkin", prop: "ui_match", go: "Look at the winning pumpkin on Umberwick Green",
        text: [`Next to the scale there is a board:

1. Maud Tilling: 90 pounds
2. Wat Quince, the cook's son: 86 pounds
3. Hal: 76 pounds

You walk round Maud's pumpkin. At the back, near the ground, somebody has cut a small hole and closed it again with jam. It is dark red and it smells of plums.`,
        `The results are still written on a board next to the scale:

First: Maud Tilling, 90 pounds.
Second: Wat Quince, the son of the cook, 86 pounds.
Third: Hal, the apple grower, 76 pounds.

You walk round the pumpkin that won. At the bottom of the back side, where nobody would usually look, somebody has cut out a small round piece and then stuck it back with jam. The jam is dark red, and it smells of plums.`,
          `The results are still up on the board beside the scale:

First: Maud Tilling, 90 pounds.
Second: Wat Quince, the cook's boy, 86 pounds.
Third: Hal, 76 pounds.

You take a walk round the winning pumpkin. Low down at the back, where nobody would normally look, a small round piece has been cut out and stuck back in with jam. It is dark red, and there is no mistaking the smell: plum.`],
        question: "What do you know now?",
        choices: [
          { text: "Somebody opened Maud's pumpkin and closed it again.", ok: true, result: "Somebody opened it and closed it with plum jam. Perhaps they put something heavy inside. But was it heavier than before? The growers keep a notebook in the Champion Patch." },
          { text: "Wat's pumpkin was the heaviest.", ok: false, result: "On the board, Wat's is second. What matters is the hole: somebody opened Maud's pumpkin and closed it with plum jam. But was it heavier than before? The growers keep a notebook in the Champion Patch." },
          { text: "The pumpkin is old and has gone bad.", ok: false, result: "It is fresh. Somebody cut that hole on purpose, and closed it with plum jam. But was it heavier than before? The growers keep a notebook in the Champion Patch." },
        ] },
      { type: "fight", at: "pumpkin_patch", foes: [reaper], go: "Look for the notebook in the Champion Patch", text: "One of the pumpkins has a light inside. Then it stands up. Under it there is a body with a black coat and a scythe, and it doesn't want visitors in its garden.", won: "The light goes out, and the body falls into the leaves. Under the pumpkin, dry and clean, is the growers' notebook." },
      { type: "read", at: "pumpkin_patch", title: "The growers' notebook", prop: "ui_read", go: "Read the growers' notebook",
        text: [`The last page says:

“The evening before the competition. We weighed all the pumpkins here, with our own small scale.
Maud: 80 pounds. Wat: 86 pounds. Hal: 76 pounds.
Wat is going to win! His mother didn't look happy. She asked twice if we were sure.
We closed the gate at nine. Only three people have a key: Maud, the miller and the cook.”`,
        `The last page of the notebook was written on the evening before the competition.

“We have weighed all the pumpkins on our own small scale, so that nobody gets a bad surprise tomorrow. Maud, 80 pounds. Wat, 86. Hal, 76. If nothing goes wrong, Wat will win this year!
You would think that his mother would be proud. However, her face turned white, and she asked us twice if we were sure.
We locked the garden at nine. There are only three keys: Maud has one, the miller has one, and the third one hangs in the kitchen.”`,
          `The last entry was made the evening before the competition.

“Weighed the lot on our own little scale, so that nobody gets a nasty surprise tomorrow. Maud, 80. Wat, 86. Hal, 76. Barring accidents, it's Wat's year!
You'd think his mother would be proud. She went quite pale, and asked us twice whether we were certain.
Locked up at nine. There are just three keys: Maud has one, the miller has one, and the third hangs in the kitchen.”`],
        question: "What changed during the night?",
        choices: [
          { text: "Maud's pumpkin became ten pounds heavier.", ok: true, result: "Eighty pounds in the evening, ninety in the morning. The other two didn't change. So there are ten pounds of something inside it. And who has things that weigh exactly ten pounds? The miller." },
          { text: "Wat's pumpkin became lighter.", ok: false, result: "Wat's was 86 in both places. It was Maud's that changed: 80 in the evening and 90 in the morning. So there are ten pounds of something inside it. And who has things that weigh exactly ten pounds? The miller." },
          { text: "All the pumpkins became heavier.", ok: false, result: "Only one of them did: Maud's was 80 in the evening and 90 in the morning. So there are ten pounds of something inside it. And who has things that weigh exactly ten pounds? The miller." },
        ] },
      { type: "talk", at: "grist_mill", npc: CROUCH, go: "Question the miller at Crouch's Mill",
        scene: "At the mill. The player is investigating the pumpkin competition: ten pounds were added to the winning pumpkin during the night. The player questions Barnaby Crouch, who owns the scale and the weights. He answers with the facts he knows.",
        open: ["“My scale is perfect,” says the miller, before you open your mouth. “What do you want?”",
          "“Before you say anything, there is nothing wrong with my scale,” says the miller, the man who grinds the corn into flour. “Now you can ask your questions.”",
          "“Before you say anything: there is nothing wrong with my scale,” says the miller. “There. Now you may ask your questions.”"],
        goals: [
          { id: "scale", text: "Ask if the scale works well", rule: "The player has asked whether the scale works, is exact, or has been checked." },
          { id: "missing", text: "Ask if anything is missing", rule: "The player has asked about the weights, how many there are, or whether something is missing or has been stolen." },
          { id: "who", text: "Ask who has it now", rule: "The player has asked who took, borrowed or has the missing weight, or who he lent it to." },
        ],
        script: [
          { say: ["“Ask.”", "“Go on. I have flour to weigh.”"], options: {
            easy: [
              { text: "“When did you check the scale?”", ok: true, why: "When + did + subject + base verb." },
              { text: "“When you checked the scale?”", ok: false, why: "The question needs “did”: “When did you check the scale?”" },
              { text: "“When did you checked it?”", ok: false, why: "After “did” comes the base form: “When did you check it?”" }],
            mid: [
              { text: "“When was the last time that you checked the scale?”", ok: true, why: "A finished moment in the past: “you checked”." },
              { text: "“When was the last time that you have checked the scale?”", ok: false, why: "With “the last time” we use the past simple: “you checked”." },
              { text: "“When was the last time that you check the scale?”", ok: false, why: "It happened in the past: “checked”." }],
            full: [
              { text: "“When was the scale last checked?”", ok: true, why: "The passive: what matters is the scale, not who checked it." },
              { text: "“When was the scale the last time checked?”", ok: false, why: "“Last” goes before the participle: “When was it last checked?”" },
              { text: "“When has the scale been checked?”", ok: false, why: "“When” asks for a finished moment, so use the past: “When was it checked?”" }] } },
          { say: ["“Yesterday morning. I check it every day. It is perfect.”", "“Yesterday morning. I check it every morning. If my scale says ninety pounds, then it is ninety pounds.”",
          "“Yesterday morning, as it is every morning. If the scale says ninety, then it's ninety.”"], options: {
            easy: [
              { text: "“Are there any weights missing?”", ok: true, why: "“Any” in questions, and “are there” with a plural." },
              { text: "“Is there any weights missing?”", ok: false, why: "“Weights” is plural: “Are there any weights missing?”" },
              { text: "“Do you miss a weight?”", ok: false, why: "“Miss” means to feel sad without it! Say “Is a weight missing?”" }],
            mid: [
              { text: "“Is there anything missing from your box of weights?”", ok: true, why: "“Missing from” + the place where it should be." },
              { text: "“Is there anything missing of your box of weights?”", ok: false, why: "We say “missing from”, not “missing of”." },
              { text: "“Is there something that miss from your box of weights?”", ok: false, why: "We say that something “is missing”." }],
            full: [
              { text: "“Are all your weights accounted for?”", ok: true, why: "“Accounted for” means that you know where every one of them is." },
              { text: "“Do you miss any of your weights?”", ok: false, why: "“Miss” here means to feel sad without them. Say “Are any of your weights missing?”" },
              { text: "“Does it lack some weight?”", ok: false, why: "“¿Falta alguna pesa?” is “Is any weight missing?”" }] } },
          { say: ["“There are twelve places in the box and… eleven weights. The ten-pound one isn't here!”", "“Of course not. There are twelve weights in the box. Ten, eleven…” He counts them again. “That's very strange. The ten-pound weight isn't here.”",
          "“Naturally. Twelve in the box. Ten, eleven…” He counts again. “How very odd. The ten-pound one isn't there.”"], options: {
            easy: [
              { text: "“Who did you give it to?”", ok: true, why: "In questions, the preposition can stay at the end: “Who did you give it to?”" },
              { text: "“To who you gave it?”", ok: false, why: "The question needs “did”: “Who did you give it to?”" },
              { text: "“Who did give it you?”", ok: false, why: "This asks who gave it to him. You want: “Who did you give it to?”" }],
            mid: [
              { text: "“Could you have lent it to somebody?”", ok: true, why: "“Could have” + past participle: a possibility in the past." },
              { text: "“Could you have borrowed it to somebody?”", ok: false, why: "You “lend” something to somebody; the other person “borrows” it." },
              { text: "“Could you had lent it to somebody?”", ok: false, why: "After “could” we use “have”, not “had”." }],
            full: [
              { text: "“Could you have lent it to somebody?”", ok: true, why: "“Could have” + participle: a possibility in the past. You “lend” to someone; they “borrow” from you." },
              { text: "“Could you have borrowed it to somebody?”", ok: false, why: "You “lend” something to somebody. “Borrow” is what the other person does." },
              { text: "“Can you had lent it?”", ok: false, why: "For a past possibility: “Could you have lent it to somebody?”" }] } },
        ],
        end: ["The miller thinks. “Oh! I lent it to the kitchen, three days ago. They needed it for the flour.” He looks at you. “It is only a weight. Why are you writing that down?” So: the weight went to the kitchen. But before you go there, hear what Maud has to say, in Nether Sowley.",
          `The miller thinks for a moment. “Now that you ask, I lent it to the kitchen three days ago. They said that they needed it to weigh flour.” He watches you write it down. “I don't see what flour has got to do with pumpkins.”

So the weight went to the kitchen. But before you go there, it is only fair to listen to Maud, in Nether Sowley.`,
          "The miller frowns. “Now that you mention it, I lent it to the kitchen three days ago. For weighing flour, they said.” He watches you write. “I fail to see what flour has to do with pumpkins.” So the weight went to the kitchen. Before you go there, though, it's only fair to hear Maud's side of it, in Nether Sowley."],
        fail: "“If you have come to insult my scale, the door is behind you,” says the miller. “If you have a real question, ask it.”" },
      { type: "read", at: "nether_sowley", npc: MAUD, go: "Hear what Maud has to say in Nether Sowley",
        text: [`Maud is sitting in front of her house. She doesn't look like a winner.

“I didn't want to win!” she says. “Do you know what the prize is? The winner takes one part in ten of the harvest to the Tenth Acre, alone, at night. Other years, they leave the sacks there and come home in the morning.

But this year there was a message cut into the door of the barn. It says: ‘This year, the winner stays.’

I slept at Tibb's house that night. Ask her. I was so happy when I had only eighty pounds!”`,
        `Maud Tilling is sitting outside her door. She looks as if she had lost the competition instead of winning it.

“I didn't want to win!” she says. “Hasn't anybody told you what the winner has to do? The winner takes one sack out of every ten up to the Tenth Acre, a field in the north, alone and at night. Usually you leave the sacks there and you are home for breakfast.

But this year somebody has cut a message into the door of the barn: ‘This year, the winner stays.’

On the night before the competition I slept at Tibb's house. My pumpkin weighed eighty pounds, and I had never been so happy to lose.”`,
          `Maud Tilling is sitting on her doorstep with the face of somebody who has lost, rather than won.

“Win? I'd have given anything not to!” she says. “Has nobody told you what the prize is? The winner carries one part in ten of the harvest up to the Tenth Acre. Alone. By night. As a rule you leave the sacks and you're home by breakfast.

Only this year there was a message carved into the barn door. ‘This year, the winner stays.’

I spent that night at Tibb's, she'll tell you the same. Eighty pounds, I had. I'd never been so relieved in my life.”`],
        question: "Why doesn't Maud want the prize?",
        choices: [
          { text: "Because this year the winner won't come back.", ok: true, result: "“This year, the winner stays.” So nobody wanted to win. Then the person who cheated didn't do it to help Maud. They did it so that somebody else would lose. Time to look in the kitchen." },
          { text: "Because the sacks are too heavy for her.", ok: false, result: "It isn't the weight. The message says: “This year, the winner stays.” So nobody wanted to win. The person who cheated did it so that somebody else would lose. Time to look in the kitchen." },
          { text: "Because she wanted Hal to win.", ok: false, result: "She says nothing about Hal. The message says: “This year, the winner stays.” So nobody wanted to win. The person who cheated did it so that somebody else would lose. Time to look in the kitchen." },
        ] },
      { type: "fight", at: "supper_kitchen", foes: [rat], go: "Search the Supper Kitchen", text: "The door of the food store is open, and there is a noise inside. It is a rat, but as big as a dog, and full of something green. It has eaten most of the cheese and it is looking at you like dessert.", won: "The rat bursts. You will not describe this to anybody. When you have cleaned your eyes, you see a list on the wall." },
      { type: "read", at: "supper_kitchen", title: "The list in the food store", prop: "ui_read", go: "Read the list on the wall of the food store",
        text: [`FOOD STORE, THIS WEEK
- Flour: 12 sacks. We didn't use any flour this week.
- Plum jam: 1 jar. It is the only one in the valley this year. (Open. Half empty.)
- Key of the Champion Patch: it wasn't on its hook on the morning of the competition.

Everything is written by the same hand: Dorrit Quince, the cook. Dorrit, the mother of Wat.`,
        `FOOD STORE: LIST FOR THE WEEK
Flour: twelve sacks, the same as last week. Nothing has been used.
Plum jam: one jar. It was a bad year for plums, so it is the only one in the valley. (Somebody has opened it and used half of it.)
Key to the pumpkin garden: it was not in its place on the morning of the competition. It was back at noon.

The whole list is in the handwriting of the cook, Dorrit Quince, who is Wat's mother.`,
          `FOOD STORE: WEEKLY RECORD
Flour: twelve sacks, as last week. None used.
Plum jam: one jar. A bad year for plums, so it's the only one in the valley. (Somebody has since opened it and got through half.)
Key to the Champion Patch: not on its hook on the morning of the competition. Back by noon.

The whole record is in one person's handwriting, that of the cook, Dorrit Quince. Wat Quince's mother.`],
        question: "Who put the weight in the pumpkin?",
        choices: [
          { text: "Dorrit, so that her son Wat didn't win.", ok: true, result: "She borrowed the weight “for the flour” and used no flour. She had the only plum jam, and the key. Wat was going to win, and this year the winner stays. So she made Maud's pumpkin heavier. Behind you, somebody closes the door." },
          { text: "Maud, because she wanted to win.", ok: false, result: "Maud was afraid of winning. It was Dorrit: she had the weight, the only plum jam and the key. Her son Wat was going to win, and this year the winner stays. So she made Maud's pumpkin heavier. Behind you, somebody closes the door." },
          { text: "The miller, with a false scale.", ok: false, result: "A false scale would change all the pumpkins, not just one. It was Dorrit: she had the weight, the only plum jam and the key. Her son Wat was going to win, and this year the winner stays. So she made Maud's pumpkin heavier. Behind you, somebody closes the door." },
        ] },
      { type: "choose", at: "supper_kitchen", save: "winner", go: "Decide what to tell the village", npc: DORRIT,
        text: [`Dorrit is standing with her back against the door.

“He is seventeen,” she says. “They were going to send him there alone, and he was not going to come back. So yes, I did it. And now they will send Maud, and I can't sleep.”

She doesn't ask you for anything. She only waits. Outside, the whole village wants to know what you have found.`,
        `Dorrit is standing with her back against the door, so that nobody else can come in.

“My son is only seventeen,” she says. “If he had won, they would have sent him up there alone, and he would not have come back. So yes, I did it. But now Maud will have to go instead, and I haven't slept since then.”

She doesn't beg you, and she doesn't make excuses. Outside, people are gathering to hear what you are going to say.`,
          `Dorrit is leaning against the door as if she were holding the whole village out.

“He's seventeen,” she says. “They'd have sent him up there on his own, and he wouldn't have come home. So yes, it was me. And now it'll be Maud instead, and I haven't slept since.”

She doesn't beg, and she doesn't make excuses. Outside, you can hear people gathering to find out what you have to say.`],
        question: "What do you tell the village?",
        choices: [
          { id: "tell", text: "The truth: Dorrit did it, and Wat is the winner.", result: "Nobody shouts. Wat nods, as if he had known. Maud takes his hand. “Nobody is going tonight,” says old Hettie. “Not until somebody finds out what is up there.” Everybody looks at you. The miller, who likes correct numbers, pays you for your work.", gift: { shards: 3 } },
          { id: "quiet", text: "Nothing. You couldn't find out who did it.", result: "Dorrit covers her face with her apron. Maud looks at you for a long time, and you think that she knows. “Nobody is going tonight,” says old Hettie. “Not until somebody finds out what is up there.” Everybody looks at you. Later, you find a potion and half a jar of plum jam in your bag.", gift: { items: ["potion"] } },
          { id: "offer", text: "That it doesn't matter, because you will go yourself.", result: "The green goes silent. Then Maud starts to cry, and Dorrit, and then, for some reason, the miller. “You will not go tonight,” says old Hettie. “You will go when you are ready, and you will know what is up there before you do.” She puts something round your neck.", gift: { items: ["amulet"] } },
        ] },
    ],
    reward: { xp: 125, shards: 5, items: ["scroll", "amulet"], piece: "tenth_ring", best: ["potion"] },
  },

  m02_4: {
    code: "M02-4", bestAt: 5, title: "One Part in Ten", kind: "The power in the field", minutes: 15, after: ["m02_1", "m02_2", "m02_3"],
    about: "Find out who takes the harvest every night, and prepare to face them in the Tenth Acre.",
    intro: [`Hunter,

The Fields of Tenthsheaf need you again, and this time it is serious.

Every night, somebody takes food from the valley. It has always been a small part, one sack in ten, and nobody said anything. But now it is more every night. If this goes on, there won't be any food left when winter comes.

We know where the food goes: to a field in the north called the Tenth Acre. We don't know who takes it. The people of the valley know more than they say, so ask them.

Don't go to that field first. Begin at the gate, where they write the numbers of every harvest. Then talk to Hettie, who is the oldest person in the valley. What you learn on the way will help you at the end.`,
      `Hunter,

The Fields of Tenthsheaf need you again, and this time it isn't about pumpkins.

Every night, somebody takes some of the valley's food. It used to be only one sack in every ten, and people did not like to talk about it. Lately, however, more has been taken every night. If this continues, there will be nothing left when winter comes.

Everybody knows where the food goes: to a field in the north that is called the Tenth Acre. Nobody says who takes it there, but I think that the people know more than they are telling us.

Don't go straight to that field. Start at the gate of the valley, where they write down every harvest, and then talk to Hettie, the oldest person there. The more you find out on the way, the better your chances will be at the end.`,
          `Hunter,

They need you in the Fields of Tenthsheaf again, and this time nobody is talking about pumpkins.

Every night, somebody helps themselves to the valley's food. It used to be a small share, one sack in ten, and people preferred not to discuss it. Lately it has been growing by the night. At this rate there will be nothing left by the time winter arrives.

Where it all goes is no secret: a field in the north known as the Tenth Acre. Who takes it there is another matter. I suspect that the locals know a good deal more than they are letting on, so press them.

Whatever you do, don't go straight to that field. Start at the gate, where they keep a record of every harvest, and then see Hettie, the oldest person in the valley. The more you find out along the way, the better your chances at the end.`],
    steps: [
      { type: "read", at: "barley_gate", title: "The numbers on the gate", prop: "ui_match", go: "Read the harvest numbers at Barley Gate",
        text: [`The numbers of every harvest are painted on the gate:

80 YEARS AGO: 100 sacks. For the chair: 10.
40 YEARS AGO: 100 sacks. For the chair: 15.
LAST YEAR: 100 sacks. For the chair: 30.
THIS YEAR: 100 sacks. For the chair: 60, and the month isn't over.

Under the numbers, somebody has written: “How many is enough?”`,
        `The harvests of the last eighty years have been painted in white on the gate. A harvest is all the food that the farmers collect from the fields, and part of it is always left for the empty chair.

Eighty years ago: a hundred sacks, and ten of them for the chair.
Forty years ago: a hundred sacks, and fifteen for the chair.
Last year: a hundred sacks, and thirty for the chair.
This year: a hundred sacks, and sixty for the chair so far, with one week still to go.

Under the last line, somebody has written quickly: “How many is enough?”`,
          `Every harvest for the past eighty years has been painted on the gate, in white, by a series of careful hands:

Eighty years ago: a hundred sacks, of which ten for the chair.
Forty years ago: a hundred sacks, of which fifteen for the chair.
Last year: a hundred, of which thirty.
This year: a hundred, of which sixty so far, and there's still a week of the month to go.

Below the last line, in a much less careful hand: “How many is enough?”`],
        question: "What has changed over the years?",
        choices: [
          { text: "The harvest is the same, but the part for the chair is bigger.", ok: true, result: "Always a hundred sacks. But first it was ten for the chair, and now it is sixty. The land is fine: somebody wants more and more. Hettie is waiting for you on Umberwick Green." },
          { text: "The harvest is smaller every year.", ok: false, result: "The harvest is always a hundred sacks. It is the part for the chair that grows: first ten, and now sixty. Somebody wants more and more. Hettie is waiting for you on Umberwick Green." },
          { text: "The people of the valley eat more than before.", ok: false, result: "They eat less, because there is less left. The harvest is always a hundred sacks, but the part for the chair has grown from ten to sixty. Hettie is waiting for you on Umberwick Green." },
        ] },
      { type: "talk", at: "umberwick_green", npc: HETTIE, go: "Talk to Hettie on Umberwick Green",
        scene: "On the village green. The player is going to the Tenth Acre to stop whoever takes the harvest, and wants to know the truth from Hettie, the oldest person in the valley. She gives information only when asked.",
        open: ["Hettie is sitting next to the empty chair. “I am the last person who knows the whole story,” she says. “I am tired of keeping it. Ask me.”",
          "Hettie is sitting next to the empty chair, where nobody ever sits. “I'm the last person alive who knows how it all started,” she says. “I have kept quiet for too long. Go on, ask me.”",
          "Hettie has taken the seat next to the empty chair, where nobody ever sits. “I'm the last one left who knows how it started,” she says. “I've kept quiet about it for long enough. Go on, ask me.”"],
        goals: [
          { id: "chair", text: "Ask who the empty chair is for", rule: "The player has asked who the empty chair or the food is for, or who takes the harvest and why." },
          { id: "stop", text: "Ask how to stop it", rule: "The player has asked how the guardian can be stopped, what the weak point is, or where to find out." },
          { id: "safe", text: "Ask how to protect yourself", rule: "The player has asked how to protect themselves, what the danger is, or what to take or prepare." },
        ],
        script: [
          { say: ["“What do you want to know?”", "“Well? Where shall we begin?”",
          "“Well? Where shall we begin?”"], options: {
            easy: [
              { text: "“Who is the chair for?”", ok: true, why: "The preposition stays at the end: “Who is the chair for?”" },
              { text: "“For who is it the chair?”", ok: false, why: "Say “Who is the chair for?”: “for” goes at the end." },
              { text: "“Of who is the chair?”", ok: false, why: "To ask about the owner: “Whose chair is it?” To ask who will use it: “Who is it for?”" }],
            mid: [
              { text: "“Who is all this food actually for?”", ok: true, why: "“Who… for?” asks who will receive it." },
              { text: "“For who is all this food actually?”", ok: false, why: "In everyday English the preposition goes at the end." },
              { text: "“Who is all this food actually to?”", ok: false, why: "The preposition here is “for”." }],
            full: [
              { text: "“Who is all this food actually meant for?”", ok: true, why: "“Be meant for” somebody: they are the person you had in mind. The preposition goes at the end." },
              { text: "“For who is it destined all this food?”", ok: false, why: "Say “Who is all this food meant for?”" },
              { text: "“Who is supposed that eats all this?”", ok: false, why: "“Be supposed to”: “Who is supposed to eat all this?”" }] } },
          { say: ["“For the guardian of the fields. There was a year without food. After it, we asked her to keep one part in ten for us, until there was enough. We never told her how much was enough.”", "“It is for the guardian of the fields, a being that looks after the land. After a great hunger, our people made her promise to keep one sack in ten for them, until there was enough. Nobody thought of telling her how much was enough, so she has never stopped.”",
          "“For the guardian of the fields. After the famine, our people made her promise to put aside one part in ten, until there was enough. It never occurred to anybody to tell her how much that was. So she has never stopped.”"], options: {
            easy: [
              { text: "“How can we stop her?”", ok: true, why: "How + can + subject + base verb." },
              { text: "“How we can stop her?”", ok: false, why: "In a question “can” goes before the subject: “How can we stop her?”" },
              { text: "“How can we to stop her?”", ok: false, why: "After “can” there is no “to”: “How can we stop her?”" }],
            mid: [
              { text: "“Is there any way of making her stop?”", ok: true, why: "“A way of” + verb with “-ing”, and “make her stop” without “to”." },
              { text: "“Is there any way of making her to stop?”", ok: false, why: "After “make somebody” we use the verb without “to”." },
              { text: "“Is there any way for stop her?”", ok: false, why: "We say “a way to stop” or “a way of stopping”." }],
            full: [
              { text: "“Isn't there any way of getting her to stop?”", ok: true, why: "“Way of” + -ing, and “get somebody to do something”." },
              { text: "“Isn't there any way of getting her stop?”", ok: false, why: "“Get somebody to do” needs “to”: “getting her to stop”." },
              { text: "“There isn't no way to stop her?”", ok: false, why: "Two negatives. Say “Isn't there any way to stop her?”" }] } },
          { say: ["“The old contract says how. The miller keeps it. Read the small letters.”", "“It's all written in the old contract, and the miller has it. Read the small letters at the bottom, because my grandmother wrote them, and she was very clever.”",
          "“It's all in the old contract. The miller has it. Whatever you do, read the small print: my grandmother wrote it, and she was no fool.”"], options: {
            easy: [
              { text: "“What should I take with me?”", ok: true, why: "“Should” asks for advice, and goes without “to”." },
              { text: "“What I should take with me?”", ok: false, why: "In a question “should” goes before the subject: “What should I take?”" },
              { text: "“What should I to take?”", ok: false, why: "“Should” goes without “to”: “What should I take?”" }],
            mid: [
              { text: "“Is there anything that I should take with me?”", ok: true, why: "“Should” + basic verb asks for advice." },
              { text: "“Is there anything that I should to take with me?”", ok: false, why: "After “should” we don't use “to”." },
              { text: "“Is there anything what I should take with me?”", ok: false, why: "After “anything” we use “that”, not “what”." }],
            full: [
              { text: "“Is there anything I'd be better off not going without?”", ok: true, why: "“Be better off” + -ing. “Go without” is to not have something you need." },
              { text: "“Is there something that I would better take?”", ok: false, why: "It is “had better”, not “would better”: “something I'd better take” (I had better)." },
              { text: "“What do you recommend me to carry?”", ok: false, why: "“Recommend” takes -ing or “that”: “What do you recommend taking?”" }] } },
        ],
        end: ["“A corn dolly,” says Hettie. “It is a small person made of corn. Make it in the Whispering Corn, and carry it with you. She throws blades and straw at people, but never at a corn dolly.” She stands up. “And be careful tonight. When she is near, the dead walk in the orchard, with candles. Follow them, and you will see where the food goes.”",
          "“Take a corn dolly, a small figure that is made of corn,” says Hettie. “You can make one in the Whispering Corn. When the guardian is angry, blades fly through the air, but they never touch a person who is carrying a dolly.” She stands up slowly. “Be careful tonight. When she is awake, dead people walk in the apple garden with candles. Follow them, and you will see where the food goes.”",
          "“A corn dolly,” says Hettie. “A little figure, plaited out of corn. You'll find what you need in the Whispering Corn. There are blades flying about when she's angry, but they'll go round anybody who's carrying one.” She gets up, with some effort. “Mind how you go tonight. When she's about, the dead go walking in the orchard with their candles. Follow them, and you'll see where it all goes.”"],
        fail: "“That isn't what you need to know,” says Hettie, kindly. “You are going to a field at night to meet somebody. Think. What would you like to know about them?”" },
      { type: "fight", at: "crabapple_orchard", foes: [lanterns], go: "Keep watch at night in Crabapple Orchard", text: "At midnight, lights come through the trees. They are people in white, with candles, walking in a line. Their feet don't touch the ground. The first one holds out a candle to you. Everybody in the valley knows what happens if you take it: you walk with them until somebody else does.", won: "The candles go out one after another. Behind the last one, something enormous picks up three baskets of apples with one hand and walks away to the north, counting quietly: “…fifty-eight, fifty-nine, sixty…”" },
      { type: "read", at: "grist_mill", flag: "clause", title: "The contract", prop: "ui_read", go: "Read the old contract at Crouch's Mill",
        text: [`The miller puts a very old paper on the table.

“We, the people of the valley, ask the guardian to keep one part in ten of every harvest for us, until there is enough.
She must count every sack herself.”

And at the bottom, in very small letters:

“If she loses count, she has to put everything down and start again from one. While she is starting again, she can't protect herself. So don't ask her questions about numbers!”`,
        `The miller opens a very old piece of parchment, which is the contract between the village and the guardian.

“We, the people of the valley, ask the guardian of the fields to keep for us one sack in every ten, until there is enough. The guardian must count every sack herself.”

At the bottom, in letters that are so small that you need the miller's glasses:

“If she loses count, she must put down everything that she is holding and start again from one. While she is doing this, nothing protects her. For this reason, it is forbidden to confuse her with questions, especially questions about numbers.”`,
          `The miller unrolls a sheet of parchment that has not been touched for a very long time.

“We, the people of the valley, hereby ask the guardian of the fields to set aside for us one part in ten of every harvest, until such time as there is enough. Each sack is to be counted by the guardian in person.”

At the foot of the page, in letters so small that you have to borrow his glasses:

“Should she lose count, she is bound to lay down everything she is holding and begin again from one, and for as long as this takes she is without protection. It is therefore strictly forbidden to distract her with questions, in particular about quantities.”`],
        question: "How can you make her weak?",
        choices: [
          { text: "Ask her questions, so that she loses count.", ok: true, result: "If she loses count, she has to put everything down and start again, and then she can't protect herself. “Forbidden,” says the miller, and gives you back the contract with half a smile. “Strictly forbidden.” You only need the corn dolly now." },
          { text: "Give her more sacks than she can count.", ok: false, result: "She has been counting sacks for eighty years: more sacks won't stop her. The miller takes back the contract before you can read it again. You can come back for it later. Now, the corn dolly." },
          { text: "Take the contract away from the miller.", ok: false, result: "The paper isn't her weak point. It says something about counting, but the miller takes it back before you can read it again. You can come back for it later. Now, the corn dolly." },
        ] },
      { at: "whispering_corn", on: "chaff", by: {
        hire: { skip: true },
        other: { type: "fight", foes: [noon], go: "Go into the Whispering Corn", text: "It is midday, and very hot. A woman in white is standing between the plants with a sickle. The old people say that she visits everybody who works at this hour. She asks you a question, and you had better have an answer.", won: "The wind blows, and there is only a white dress on the ground. Then there isn't even that. If somebody had been guarding this field, she would never have come in." },
      } },
      { type: "trial", at: "whispering_corn", flag: "dolly", of: 4, need: 3, soft: true, npc: { name: "The Whispering Corn", sprite: "tenth_staff" }, go: "Make a corn dolly in the Whispering Corn",
        text: "You cut the best corn that you can find and start to make a small figure, as Hettie told you. It needs four knots. For each knot, the corn whispers a question. Three good knots will hold it together.",
        won: "The corn dolly has a head, two arms and a skirt. When the wind blows, everything in the field moves except the dolly.",
        lost: "The dolly falls apart when you pick it up. You can go on without one, or come back later and make another, but it would help." },
      { type: "choose", at: "tenth_acre", go: "Go to the Tenth Acre", title: "The edge of the black field", prop: "grave_sign", on: "winner", by: {
        offer: { text: [`The black field is in front of you. There are hundreds of sacks in it, in perfect lines.

Somebody very tall is walking between them. At first you think that you are looking at a tree. Then the tree turns its head.

“You are the one who offered to come,” says a voice, slowly. “In eighty years, nobody has offered. The others were all sent.” There is a silence. “You may go home and rest first. I will wait. I am good at waiting.”`,
          `The black field is in front of you, and hundreds of sacks are standing on it in straight lines.

Somebody is walking between them. At first you thought that it was a tree, until the tree turned its head.

“So you are the one who offered to come,” says a slow voice. “In eighty years, nobody has ever offered. The others were sent.” There is a long silence. “You can go home and rest first, if you like. I can wait. I have had a lot of practice.”`,
          `The black field lies in front of you, with hundreds of sacks drawn up across it in perfect rows.

Somebody is walking up and down between them. You had taken them for a tree, until the tree turned its head.

“You're the one who offered to come,” says a voice, in no hurry at all. “Eighty years, and nobody has ever offered. The others were sent.” The silence that follows is a very long one. “Go home and rest first, if you like. I can wait. I have had a great deal of practice.”`] },
        other: { text: [`The black field is in front of you. There are hundreds of sacks in it, in perfect lines.

Somebody very tall is walking between them. At first you think that you are looking at a tree. Then the tree turns its head.

“Sixty-one,” it says, looking at you.`,
          `The black field is in front of you, and hundreds of sacks are standing on it in straight lines.

Somebody is walking between them. At first you thought that it was a tree, until the tree turned its head.

“Sixty-one,” it says slowly. It is looking at you, and you realise that it has started to count you too.`,
          `The black field lies in front of you, with hundreds of sacks drawn up across it in perfect rows.

Somebody is walking up and down between them. You had taken them for a tree, until the tree turned its head.

“Sixty-one,” it says, thoughtfully, and it is looking at you.`] } },
        question: "You have found who takes the harvest. What now?",
        choices: [
          { text: "Take one step into the field.", result: "The earth is soft and cold. You know now who takes the harvest, and why. Stopping her is another matter: get ready, and go in when you feel strong enough." },
          { text: "Step back and get ready first.", result: "Nobody would call it running away. You know now who takes the harvest, and why. Come back for her when you feel strong enough." },
        ] },
    ],
    reward: { xp: 185, shards: 9, items: ["potion", "aegis"], piece: "tenth_staff", best: ["amulet"] },
  },

  // Solo toca cuando la última misión ha dejado algo pendiente en la parcela.
  m02_5: {
    code: "M02-X", hunt: true, title: "How Many Is Enough?", kind: "Boss hunt", minutes: 15, after: ["m02_4"], bestAt: 9,
    about: "Go back to the Tenth Acre and get the harvest back.",
    intro: [`Hunter,

You have already been to the Tenth Acre, so you know who is there. She is still taking the harvest, and the valley is almost out of food.

You don't have to look for clues this time. The road goes north from the gate, past the pumpkins, to the black field.

But don't hurry. If something was missing the last time, you can still get it on the way. When you arrive, you will see a list of what helps you and what you don't have.

Take potions. Good luck.`,
      `Hunter,

You have been to the Tenth Acre before, so you know who is waiting there. She is still taking the harvest, and the valley has almost no food left.

This time there is nothing to investigate. Walk north from the gate, past the pumpkins, until you reach the black field, and go in when you feel ready.

If there was something that you didn't manage to do last time, you can still do it on the way. When you arrive, you will see a list of the things that will help you and the things that you don't have.

Take some potions with you, and good luck.`,
          `Hunter,

You've been to the Tenth Acre before, so I needn't tell you who is waiting there. She hasn't stopped taking the harvest, and the valley is nearly out of food.

There are no clues to follow this time. The road runs north from the gate, past the pumpkins, and ends at the black field.

There's no need to rush, though. If there was something you had to do without last time, you can still pick it up on the way. When you get there you'll see a list of what is on your side and what isn't.

Take potions. And good luck.`],
    steps: [{ type: "lair", at: "tenth_acre", go: "Go to the Tenth Acre and get the harvest back" }],
    reward: { xp: 160, shards: 8, items: ["potion", "amulet"] },
  },
};

// Sucesos de los puntos de los campos. Acertar da el premio; fallar cuesta algo de vida.
export const TENTH_EVENTS = [
  { title: "The honesty box", prop: "gold", prize: { items: ["potion"] },
    text: ["There is a small table with bottles on it, and a box. A sign says: “Red bottles: free. Please take only one. Green bottles: not for sale. They are my husband's.”",
      "Somebody has put a small table with bottles next to the road, and there is a sign: “Please take a red bottle. It's free, but only one for each person. The green bottles belong to my husband, and they are not for sale.”",
          "Somebody has left a small table of bottles by the road, with a box next to it. “Red bottles: help yourself, but no more than one each, please. The green ones are not for sale, being my husband's.”"],
    question: "What can you take?",
    choices: [{ text: "One red bottle.", ok: true, result: "One red bottle, free. Behind a tree, an old woman nods and writes something nice about you in a notebook." },
      { text: "Two red bottles.", ok: false, result: "“Only one,” says the sign. A walking stick comes out from behind a tree and hits you on the knee." },
      { text: "A green bottle.", ok: false, result: "Those are her husband's. So is the dog, which you hadn't seen." }] },
  { title: "A very polite scarecrow", npc: "scarecrow", prize: { shards: 3 },
    text: ["An old scarecrow lifts its hat. “Excuse me. There were a hundred crows here this morning. Now there are only a few. Did I do that?”",
      "An old scarecrow takes off its hat to you. “Excuse me,” it says. “This morning there were about a hundred crows here, and now there are almost none. Do you think that I might have done that?”",
          "An elderly scarecrow lifts its hat to you. “Excuse me. There were a good hundred crows here this morning, and now there are hardly any. I don't suppose that could have been me?”"],
    question: "What does it want to hear?",
    choices: [{ text: "“Yes. You've done a very good job.”", ok: true, result: "It stands up straighter than it has in years. It gives you three shards that the crows had left behind." },
      { text: "“There are still too many crows.”", ok: false, result: "There are hardly any left! The scarecrow starts to cry, and its sickle falls on your foot." },
      { text: "“I don't see any scarecrow here.”", ok: false, result: "That is a terrible thing to say to somebody. It hits you with its hat, which is full of stones." }] },
  { title: "Bread on a stone", npc: "npc_dorrit", prize: { items: ["scroll"] },
    text: ["A woman is leaving bread on a stone. “It isn't for you,” she says. “If you are hungry, there is some soup in my basket. But don't touch the bread.”",
      "A woman is putting bread on a flat stone. “You mustn't touch that,” she says, without looking at you. “If you're hungry, there is soup in the basket, and you can have it.”",
          "A woman is laying out bread on a flat stone. “You're not to touch that,” she says, without turning round. “If it's food you're after, there's soup in the basket, and you're welcome to it.”"],
    question: "You are hungry. What do you do?",
    choices: [{ text: "Have some soup from the basket.", ok: true, result: "It is good soup. At the bottom of the basket there is a scroll. “Take that too,” she says. “Nobody here can read it.”" },
      { text: "Eat a piece of the bread.", ok: false, result: "The bread is not for you. You don't see who it is for. You only see a very large shadow, and then the ground." },
      { text: "Put the bread in the basket.", ok: false, result: "She told you not to touch the bread. She is small, but she has a very good arm." }] },
  { title: "The goose at the gate", npc: "npc_hal", prize: { shards: 3 },
    text: ["Hal is sitting on top of a gate. Under him there is a goose. “Could you open the other gate?” he says. “Not this one! If you open this one, it will get out.”",
      "Hal is sitting on top of a gate, and a goose is walking up and down below him. “Could you open the other gate?” he shouts. “Not this one! If you open this one, the goose will get out onto the road.”",
          "Hal is perched on top of a gate, with a goose patrolling below. “You couldn't open the other gate, could you?” he calls. “Not this one, for heaven's sake. Open this one and it'll be out on the road.”"],
    question: "What do you do?",
    choices: [{ text: "Open the other gate.", ok: true, result: "The goose walks through the other gate and into its house. Hal climbs down, tries to look brave and gives you three shards for your silence." },
      { text: "Open the gate that Hal is sitting on.", ok: false, result: "He said not this one! The goose gets out. It has been waiting all day for somebody like you." },
      { text: "Tell the goose to go home.", ok: false, result: "The goose listens to all of it, very seriously. Then it bites you." }] },
];
