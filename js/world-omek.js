// Zona 9: The Nine Thousand Stairs of Omekutal (sin DOM). El formato está explicado en world-data.js.
// Un texto puede ser una frase o dos versiones: [fácil (A1-B1), completa (B2-C2)]. Las opciones escritas de las charlas también: { easy, full }.

const DUNNA = {
  name: "Dunna Reck, dock boss", sprite: "npc_dunna",
  persona: "She runs the river dock at Porters' Landing. Loud, practical, in a hurry, counts everything twice. For two weeks somebody has been stealing relics from the relic hunters, and they blame her porters. The thief leaves wet footprints, although it has not rained for four months. The last relic was stolen this morning at the Crate Yard, before breakfast: a small stone that says 'Hold the water'. She gives directions as short orders: go up the path, turn left at the tent, don't touch anything. She answers exactly what she is asked.",
};
const ILSE = {
  name: "Ilse Runnel, plumber", sprite: "npc_ilse",
  persona: "A plumber from Low Omek, a village at the end of the dry aqueduct, with no river since her grandmother's time: people walk nine miles for a bucket. She is the relic thief and only takes stones with orders about water. She travels inside the old pipes, so her feet are wet. Without the orders the water returns, but each time the ground shakes more, and that frightens her. Stubborn and honest. If the player suggests doing it step by step (open the small channel, wait, put the stone back), she listens. She answers exactly what she is asked.",
};
const TAMAQ = {
  name: "Tamaq Oru, stairkeeper", sprite: "npc_tamaq",
  persona: "An old woman of the Omeku people, who sweep and mend the nine thousand stairs. Small, slow, with a dangerous sense of humour. She is looking for a new Stairwarden, the only person who may read the old orders aloud. The last one died without teaching anybody. The test is in the House of Nine Orders. Rules: do each thing in its order; don't run; don't answer the doors when they ask how you are. The last candidate did everything right, and failed. She won't explain why, she only says it twice. She answers exactly what she is asked, and she likes people who ask why.",
};
const NEMMI = {
  name: "Nemmi Sool, camp cook", sprite: "npc_nemmi",
  persona: "The cook of Tarpaulin Camp. Warm, quick, suspicious when somebody asks about the kitchen board. Every morning a recipe appears there that nobody can cook. She says she only writes what her grandmother taught her. She is Omeku, but nobody in the camp has ever asked her. Asked whom the recipe is for, she gets nervous and says: 'For people who can read.' One customer copies it every morning into a little book: Crispin Sault, who sells relics at the Crate Yard. He never copies the last line, because he is in a hurry. She answers exactly what she is asked.",
};
const SELWYN = { name: "Selwyn Adair, scholar", sprite: "npc_selwyn" };
const SAULT = { name: "Crispin Sault, dealer", sprite: "npc_sault" };

// ---------------------------------------------------------------- semijefes y boss
export const GRICE = { name: "Honor Grice, the Wall-Filler", sprite: "boss_grice", trait: "fierce" };
export const EXAMINER = { name: "The Nine-Handed Examiner", sprite: "boss_examiner", trait: "armoured" };
const OTTOMAQ = {
  name: "Ottomaq, the Obedient", sprite: "boss_ottomaq", hp: 400, atk: 29,
  phases: [{ at: 1, shell: 0.55 }, { at: 0.67, flood: 0.08, text: "“DIG,” she says, and she digs. The floor opens, and green water comes up through nine thousand holes at the same time.", dry: "“DIG,” she says, and the water comes up. But you know what to do, and in what order: first hold on, then breathe, then climb. It passes under your boots." }, { at: 0.34 }],
  floodText: "The green water pulls you down", stunText: "“STAND STILL,” you say, in the voice of a Stairwarden. She does. She can't help it.",
  rage: { at: 0.34, topics: [], text: "She lifts both hands over her head. “I HAVE NO MORE ORDERS,” says the stone, and it sounds afraid. “SO I WILL DO THE LAST ONE. AGAIN.”" },
  finishers: ["an order with until (wait until…)", "a sequence (first…, then…, finally…)", "a negative order (don't…, never…)"],
  mood: { ilse: { help: { hp: 0.9 }, hand: { atk: 0.9 } } },
};

const FOES = {
  snake: ["Giant Anaconda", "anaconda", "tough"], hunter: ["Renegade Relic Hunter", "relic_hunter"], naga: ["Serpent-Folk Guard", "serpent_guard", "armoured"], hornet: ["Giant Hornet", "giant_hornet", "fierce"],
  golem: ["Jade Golem", "jade_golem", "armoured"], vbat: ["Cave Vampire Bat", "vampire_bat", "leech"], troll: ["Jungle Troll Headhunter", "jungle_troll", "tough"], cultist: ["Blood Stair Cultist", "stair_cultist", "leech"],
  bow: ["Trophy Crossbowman", "trophy_bow", "fierce"], tarantula: ["Jungle Tarantula", "tarantula", "fierce"],
};
const { snake, hunter, naga, hornet, golem, vbat, troll, cultist, bow, tarantula } = FOES;

export const OMEK = {
  name: "The Nine Thousand Stairs of Omekutal", dungeon: "forge", level: 11, map: "img/world-omek.png", theme: "wild", start: "porters_landing",
  intro: "A green jungle full of old stairs, and most of them go nowhere. On every relic there is an order: “Stay.” “Hold the water.” “Do not count.” Nobody knows who the orders are for. People are taking them away by the box.",
  points: {
    porters_landing: { name: "Porters' Landing", icon: "ui_home", x: 49, y: 90, text: "A wooden dock on a river that used to be bigger. Boxes come down the path all day. Complaints come up the river." },
    tarpaulin_camp: { name: "Tarpaulin Camp", icon: "door", x: 20.8, y: 69.5, text: "Hunters, scholars and one kitchen. The kitchen is the only thing that they all respect." },
    stairkeepers_village: { name: "Stairkeepers' Village", icon: "door", x: 78, y: 69, text: "Round straw houses. The people here sweep the old stairs every morning, all nine thousand of them. They take turns.",
      later: [["nine", "refuse", "Round straw houses. When you walk past, people stop sweeping and stand up straight. You wish that they wouldn't."]] },
    crate_yard: { name: "The Crate Yard", icon: "gold", x: 21.3, y: 45, daily: true, foes: [hunter, bow], text: "A wooden fence with a hundred boxes behind it. In each box there is something that somebody else should have.",
      later: [["recipe", "expose", "A wooden fence with nothing behind it. The boxes have gone back up the hill, one by one, on people's backs."]] },
    orchid_causeway: { name: "Orchid Causeway", icon: "ui_mistakes", x: 49, y: 45.3, daily: true, foes: [snake, naga], text: "A road of old stones with flowers in all the cracks. Each stone has something written on it, and people have walked on the words for so long that you must read with your fingers." },
    sinking_cenote: { name: "The Sinking Cenote", icon: "well", x: 67.7, y: 45.7, daily: true, foes: [vbat, cultist], text: "A round lake as green as a cat's eye, with a cave under it. Every day the water is a little lower.",
      later: [["last", "sleep", "A round lake as green as a cat's eye. The water is up to the edge again, and frogs have come from somewhere to discuss it."]] },
    garden_of_orders: { name: "The Garden of Orders", icon: "ui_read", x: 86, y: 45.3, daily: true, foes: [naga, troll], text: "Standing stones in the grass, each one with an order on it. There are some holes in the ground where stones used to be." },
    dry_aqueduct: { name: "The Dry Aqueduct", icon: "ui_mistakes", x: 19.5, y: 18, daily: true, foes: [hornet, tarantula], text: "High arches with a stone channel on top. It carried a river once. Now it carries spiders.",
      later: [["ilse", "help", "High arches with a stone channel on top. There is a thin line of water in it, going downhill in a hurry."]] },
    house_of_nine: { name: "The House of Nine Orders", icon: "ui_match", x: 79.4, y: 18.5, daily: true, foes: [golem, cultist], text: "A square temple with nine doors and very little patience." },
    great_stair: { name: "The Great Stair", icon: "gate_forge", x: 49, y: 13.7, lair: true, text: "The highest pyramid of all. Nobody has ever found the door. The top looks a little like a back.",
      later: [["last", "sleep", "The highest pyramid of all. If you put your ear against it, you can hear it breathing, slowly."], ["last", "free", "The pyramid has no top any more. There is a flat place with a nice view, and very big footprints going east."]] },
    south_fork: { name: "The First Step", x: 49, y: 68.5, fork: true, text: "One stone step in the middle of the path, going up to nothing. Everybody steps on it anyway." },
    north_fork: { name: "The Swept Square", x: 49, y: 29.3, fork: true, text: "Four paths and not one leaf on the ground. Somebody was here five minutes ago with a broom." },
  },
  // Caminos: [de, a, puntos pequeños entre medias, trazado en píxeles del mapa de 384x512]. tools/paint_roads.py pinta los que no venían en el dibujo.
  roads: [
    ["porters_landing", "south_fork", 0], ["porters_landing", "tarpaulin_camp", 1, [[132, 420]]], ["porters_landing", "stairkeepers_village", 1, [[246, 418]]], ["south_fork", "tarpaulin_camp", 1], ["south_fork", "stairkeepers_village", 0],
    ["south_fork", "orchid_causeway", 1], ["tarpaulin_camp", "crate_yard", 1], ["stairkeepers_village", "garden_of_orders", 1, [[336, 296]]], ["stairkeepers_village", "sinking_cenote", 1, [[262, 300]]], ["crate_yard", "orchid_causeway", 0],
    ["orchid_causeway", "sinking_cenote", 0], ["sinking_cenote", "garden_of_orders", 0], ["orchid_causeway", "north_fork", 0], ["crate_yard", "dry_aqueduct", 1], ["north_fork", "dry_aqueduct", 0, [[120, 154], [82, 134]]],
    ["north_fork", "house_of_nine", 1, [[256, 154], [296, 136]]], ["north_fork", "great_stair", 0], ["garden_of_orders", "house_of_nine", 1],
  ],
  quests: ["m09_1", "m09_2", "m09_3", "m09_4", "m09_5"],
  elites: [
    { ...GRICE, at: "crate_yard", text: "A woman in a long coat is measuring your head from a distance, with two fingers. She is Honor Grice, the famous hunter, and at home she has a wall with one empty place on it. “Don't move,” she says. “It ruins the skin.” You can go behind the boxes, or you can tell her what you think of her wall." },
    { ...EXAMINER, at: "house_of_nine", unless: ["nine", "refuse"], text: "Nine jade hands are holding nine swords in the hall of the temple. The Examiner has asked questions here for a thousand years, and it has never been asked one. You can walk out backwards, which is allowed, or you can put up your hand." },
  ],
  lair: { at: "great_stair", after: "m09_4", foe: OTTOMAQ, power: 1.3, go: "Climb the Great Stair",
    pending: "Something is still digging at",
    text: "You climb nine hundred steps. The last one moves. Then all of them do. What you thought was the top of the pyramid was a back, and it is getting up. She is made of stone and green jade, and she has the hands of somebody who has worked all her life.",
    warning: "This fight is much harder than anything else in Omekutal, and almost nobody wins the first time. If you fall, you wake up in Vell.",
    prep: {
      stelae: { effect: "shell", at: "garden_of_orders", yes: "You have copied the orders that are missing from her stone. When you say them, she stops protecting herself.", no: "Her stone is as thick as a wall. In the Garden of Orders you can still read what should be written on it.", again: "Copy the orders again", text: "The holes are still there in the grass, and so are the marks at the bottom of each one. You take out your paper again.", won: "“Stay.” “Sleep.” “Do not count.” You have them all, in the right order.", lost: "You have written “Do not sleep”. That would be a serious mistake. Try again." },
      water: { effect: "flood", at: "sinking_cenote", yes: "You know how to get out when the green water comes: what to do first, and what to do next.", no: "She can bring all the water of the valley up through the floor. At the Sinking Cenote they teach you what to do then.", again: "Practise the way out again", text: "The rope is still in the cave under the lake. Tamaq Oru sits down on a stone and holds up one finger. “First?” she says.", won: "Hold on, breathe, and then climb. You come out with your hat on.", lost: "You climbed first. Tamaq pulls you out by one ear. “Again,” she says. “Another day.”" },
      nine: { effect: "stun", when: ["nine", "refuse"], yes: "You are a Stairwarden: you know which orders must not be followed. When she gets angry, one word from you will stop her, and she will lose a blow each time.", no: "You did everything that the doors told you to do. She did too, all her life. She won't listen to you." },
      ilse: { when: ["ilse", "help"], yes: "Ilse Runnel has opened the old channel, and the water under the pyramid is running away. She is weaker without it.", no: "The water is still there. But Dunna Reck's porters have made you armour from box lids, and it is better than it looks: every blow hurts less." },
    },
    end: { save: "last", npc: { name: "Ottomaq", sprite: "boss_ottomaq" },
      text: [`She sits down slowly, and half of the valley shakes. She looks at her hands.

“They said: ‘Dig,’” she says. “I dug the lakes. They said: ‘Good. Now sleep, and stay, and don't count the years.’ They wrote it on me, so that I wouldn't forget.

“Then somebody took the words away. I woke up, and I didn't know what to do. ‘Dig’ was the only one I had left.”

She bends down. Her face is as big as a house, and she is waiting, very politely.

“What is the next order?” she asks you.`,
      `The giant woman sits down very carefully, but half of the valley still shakes. She looks at her hands for a while.

“‘Dig,’ they told me, and I dug. Those holes that I made are the lakes,” she says. “Then they said, ‘Good. Now sleep, stay where you are and don't count the years.’ They cut the words into my stones, so that I would not forget.

“Then people started to take the words away. I woke up and did not know what I was for. ‘Dig’ was the only order that I still had.”

She bends down until her face, which is as big as a house, is next to yours. She is waiting very politely.

“What is the next order, please?”`,
          `She sits, with great care, and half the valley shakes regardless. For a while she looks at her hands.

“‘Dig,’ they said to me, and I dug. Those are my lakes. ‘Good,’ they said. ‘Now sleep, and stay where you are, and don't count the years.’ They carved it on me so that I shouldn't forget.

“Then somebody started taking the words away. I woke up and had no idea what I was for. ‘Dig’ was the only one I'd still got.”

She leans down until a face the size of a house is level with yours. She's waiting, and she couldn't be more polite about it.

“And what's the next order, please?”`],
      question: "What do you tell her?",
      choices: [
        { id: "sleep", text: "“Sleep, until somebody needs a lake.”", result: "“Thank you,” she says. She turns round three times, like a dog, and pulls the hill over her. The stairs are straight again. The Omeku put the stones back that same week, and this time they write one more at the bottom, facing outwards, for everybody else: “DO NOT TOUCH.” It has a drawing, just in case.", gift: { shards: 7, items: ["amulet"] } },
        { id: "free", text: "“There isn't one. Stop. You are free.”", result: "She thinks about it until it gets dark. “I don't know how to do that one,” she says. “Try,” you say. She gets up. She takes one step, looks at you, and takes another one, a little to the left, for no reason at all. From the coast they write that somebody has been digging in the sand there. It seems to be a castle.", gift: { shards: 14 } },
      ] },
  },
};

export const OMEK_QUESTS = {
  m09_1: {
    code: "M09-1", bestAt: 6, title: "Follow the Wet Footprints", kind: "Tracking", minutes: 14,
    about: "Somebody steals relics and leaves wet footprints in a dry season. Follow them.",
    intro: [`Hunter,

Today you are going to the jungle of Omekutal. It is full of old stairs and old stones, and on each stone there is an order. Hunters take the stones and sell them.

Now somebody is stealing them from the hunters. It is hard to feel sorry for them. But they are angry, and they blame the porters, who are poor and haven't done anything.

There is one strange thing. The thief leaves wet footprints. It hasn't rained there for four months.

Dunna Reck, who runs the dock, will pay you to find the thief before the hunters do. Listen well to her directions: she gives them only once.`,
      `Hunter,

Today you are going to the jungle of Omekutal, a place that is full of old stairs, and most of them don't go anywhere. It is also full of relics, old stones with orders written on them. Some people, the relic hunters, dig them up and sell them.

Now somebody is stealing the stones from the hunters. I laughed when I heard it. However, the hunters want to blame somebody, and they have chosen the porters, the people who carry the boxes. The porters are very poor, and they have done nothing wrong.

The strange thing is that the thief leaves wet footprints, although it hasn't rained there for four months.

Dunna Reck, who is in charge of the river dock, wants you to find the thief before the hunters do. Listen carefully when she gives you directions, because she only says things once.`,
          `Hunter,

It's the jungle for you today. Omekutal is mostly stairs, and hardly any of them go anywhere. It's also full of old stones with orders carved on them, which a certain sort of person digs up, puts in a box, and sells.

Somebody has now begun stealing them from that sort of person. I confess that I laughed. But the hunters are looking for somebody to blame, and they've settled on the porters, who carry the boxes, earn next to nothing, and had no part in it.

The odd thing is the footprints. They're wet. There hasn't been a drop of rain there for four months.

Dunna Reck, who runs the dock, wants the thief found before the hunters manage it. Pay attention when she gives you directions. She isn't known for repeating herself.`],
    steps: [
      { type: "talk", at: "porters_landing", npc: DUNNA, go: "Speak to Dunna Reck at Porters' Landing",
        scene: "On the river dock, among boxes and porters. Dunna Reck has hired the player to find the person who steals relics from the relic hunters. The player asks what has happened and where to start.",
        open: ["“Mind your feet! Put that down! Not there!” shouts Dunna Reck. Only the last part was for you. “You're the hunter. Talk while I count.”",
          "“Careful! Put that down! Not THERE!” shouts Dunna Reck, the woman in charge of the dock. Then you understand that the last part was for you. “So you are the hunter. Talk. I can count the boxes while I listen.”",
          "“Mind your backs! Put that down! Not THERE!” bellows Dunna Reck, and it takes you a moment to realise that the last bit was meant for you. “You'll be the hunter. Talk away, I can count at the same time.”"],
        goals: [
          { id: "when", text: "Ask when or where the last theft was", rule: "The player has asked when or where the last relic was stolen." },
          { id: "what", text: "Ask what was taken", rule: "The player has asked what was stolen or what kind of relics the thief takes." },
          { id: "way", text: "Ask how to get there", rule: "The player has asked for directions or how to get to the Crate Yard." },
        ],
        script: [
          { say: ["“Forty-one, forty-two… Well?”", "“Forty-one, forty-two… I'm listening.”",
          "“Forty-one, forty-two… I'm listening, I'm listening.”"], options: {
            easy: [
              { text: "“When did the last robbery happen?”", ok: true, why: "“When” + “did” + verb." },
              { text: "“When happened the last robbery?”", ok: false, why: "The question needs “did”: “When did the last robbery happen?”" },
              { text: "“When did the last robbery happened?”", ok: false, why: "After “did”, the simple verb: “happen”." }],
            mid: [
              { text: "“When was the last stone stolen?”", ok: true, why: "A passive question in the past: “was… stolen”." },
              { text: "“When was the last stone stole?”", ok: false, why: "The passive needs the past participle: “stolen”." },
              { text: "“When did the last stone stolen?”", ok: false, why: "For the passive we use “was”, not “did”." }],
            full: [
              { text: "“When was the last one taken, and where from?”", ok: true, why: "Passive, because nobody knows who. And the little “from” at the end." },
              { text: "“When was the last one took, and from where?”", ok: false, why: "The participle of “take” is “taken”." },
              { text: "“When has been taken the last one?”", ok: false, why: "“When was the last one taken?”: “when” + past, and the subject in the middle." }] } },
          { say: ["“This morning, at the Crate Yard, before breakfast. Forty-three.”", "“This morning, at the Crate Yard, where the boxes are kept, before breakfast. Forty-three.”",
          "“This morning, up at the Crate Yard, before anybody'd had breakfast. Forty-three.”"], options: {
            easy: [
              { text: "“What did the thief take?”", ok: true, why: "“Take”, “took”, “taken”: with “did”, “take”." },
              { text: "“What did the thief steal it?”", ok: false, why: "“What” is already the object: “What did the thief steal?”" },
              { text: "“What the thief took?”", ok: false, why: "The question needs “did”: “What did the thief take?”" }],
            mid: [
              { text: "“What kind of thing does the thief usually take?”", ok: true, why: "“Usually” goes before the main verb." },
              { text: "“What kind of thing does usually the thief take?”", ok: false, why: "The subject goes before “usually”." },
              { text: "“What kind of thing the thief usually takes?”", ok: false, why: "A question needs “does”." }],
            full: [
              { text: "“Does the thief go for anything in particular?”", ok: true, why: "“Go for” something: to choose it. “In particular”: especially." },
              { text: "“Does the thief go for anything in special?”", ok: false, why: "“En especial” is “in particular”." },
              { text: "“Does the thief look anything in particular?”", ok: false, why: "“Look for” or “go for”: the preposition is missing." }] } },
          { say: ["“Little stones. The last one said ‘Hold the water’. The gold ones were next to it, and they are still there!”", "“Little cheap stones. This one said ‘Hold the water’. There was gold right next to it, and the thief didn't touch it!”",
          "“Tuppenny little stones. This one said ‘Hold the water’. There was solid gold sitting right beside it, and it hasn't been touched!”"], options: {
            easy: [
              { text: "“How do I get to the Crate Yard?”", ok: true, why: "“How do I get to…?”: the normal way to ask for directions." },
              { text: "“How do I arrive to the Crate Yard?”", ok: false, why: "“Get to” a place. (And you arrive “at” or “in”, never “to”.)" },
              { text: "“How I can go to the Crate Yard?”", ok: false, why: "In a question, “can” goes first: “How can I go…?”" }],
            mid: [
              { text: "“Could you tell me how to get to the Crate Yard?”", ok: true, why: "“How to get to” + place asks for directions." },
              { text: "“Could you tell me how get to the Crate Yard?”", ok: false, why: "It needs “to”: “how to get”." },
              { text: "“Could you tell me how can I get at the Crate Yard?”", ok: false, why: "The order is “how I can get”, and we say “get to”." }],
            full: [
              { text: "“Which way is it, and is there anything I should steer clear of?”", ok: true, why: "“Steer clear of” something: to keep away from it." },
              { text: "“Which way is it, and is there anything I should steer clear?”", ok: false, why: "“Steer clear of” something: the “of” is missing." },
              { text: "“Which way is, and is there something of what I should avoid?”", ok: false, why: "“Which way is it, and is there anything I should avoid?”" }] } },
        ],
        end: ["“Go up the path. Turn left at the first step. Go past the tent, and don't stop to eat. When you see a fence, look down,” says Dunna. “And don't step on the prints! Fifty.” She stops. “No. Forty-four.”",
          "“Go up the path, turn left at the first step, walk past the tent and don't let anybody give you food. When you see a fence, start looking at the ground,” says Dunna. “And don't step on the footprints! Fifty.” She stops. “No, forty-four.”",
          "“Up the path, left at the first step, past the tent, and don't let anybody feed you. Once you get to a fence, start looking at the ground,” says Dunna. “And keep your boots off those prints! Fifty.” She pauses. “No, forty-four. Curse it.”"],
        fail: "“ONE,” says Dunna Reck, and she looks at you as if it were your fault. “Two. Three…”" },
      { type: "fight", at: "crate_yard", foes: [bow], go: "Look at the empty box in the Crate Yard", text: "The box is open and empty. Around it there are small wet footprints, almost dry already. Then an arrow hits the box, next to your ear. “I've caught the thief!” shouts a man with a crossbow. He gets paid for each thief, and he isn't very interested in which one it is.", won: "“You could have said that it wasn't you,” says the man on the ground. You did say it, twice. The prints go towards the Orchid Causeway." },
      { type: "read", at: "orchid_causeway", title: "What happened first?", prop: "ui_match", go: "Read the footprints on the Orchid Causeway",
        text: [`On the old stones you can read the thief's morning like a book:

A. Two deep, wet prints with the feet together, under a hole in the wall.
B. Long steps: somebody was running. They are half dry.
C. Next to a flower, the marks of two knees. A small dry square, where somebody put down a stone.
D. One last print, on top of the wall, by the pipe that goes north. It is wetter than the others.

The prints get drier, and drier… and then the last one is wet again.`,
        `A footprint is the mark that a foot leaves. On the old road you can see several kinds of them.

Two deep, very wet footprints, side by side, are under a hole in the wall. There are some long ones, which are half dry. Next to some flowers there are the marks of two knees, and next to them a small dry square, the size of a stone. Finally there is one footprint on top of the wall, next to the opening of a pipe that goes north.

The footprints get drier and drier, except the last one, which is as wet as the first.`,
          `The old road has kept the whole thing for you, provided that you take it in the right order.

There's a pair of deep prints, side by side and sopping wet, right below a hole in the wall. There are some long, stretched ones, half dry already. By a clump of orchids you find the marks of two knees, and beside them a small dry square, just the size of a stone. And then there's a single print on top of the wall, next to the mouth of a pipe that runs north.

They get drier as they go along. All but the last, which is as wet as the first.`],
        question: "What did the thief do?",
        choices: [
          { text: "First she jumped down from the pipe, then she ran, then she rested, and finally she climbed into another pipe.", ok: true, result: "Wet, half dry, dry, and wet again. So there is water inside the pipes, in the middle of the dry season! The pipe goes north, to the old aqueduct. You follow it from outside, because you ate too much at breakfast." },
          { text: "First she rested, then she jumped down, and finally she ran away.", ok: false, result: "The wettest ones come first: she came out of the pipe. Then she ran, then she rested, and finally she climbed into another pipe. So there is water inside them, in the dry season! The pipe goes north, to the old aqueduct." },
          { text: "She climbed the wall before she stole the stone.", ok: false, result: "She put the stone on the ground by the flowers, so she already had it. First she came out of the pipe, then she ran, then she rested, and finally she climbed into another one. So there is water inside them! The pipe goes north, to the old aqueduct." },
        ] },
      { type: "read", at: "dry_aqueduct", title: "A note in a hurry", prop: "trap", go: "Climb the Dry Aqueduct",
        text: [`Somebody has put a trap on the stairs: a rope, a bell and a bucket. Next to it there is a note, for a friend perhaps:

“DON'T cut the rope until you have taken the bucket down. Before you take the bucket down, hold the bell. If you forget the bell, run.”`,
        `There is a trap on the stairs, made of a rope, a bell and a very full bucket. The person who made it has left a note, clearly for somebody else:

“Don't cut the rope until you have taken the bucket down. Don't touch the bucket unless you are holding the bell first. If you have already forgotten about the bell, don't worry about the rest, just run.”`,
          `There's a contraption across the stairs, involving a rope, a bell and a very full bucket. Whoever set it up has left instructions, evidently for somebody who was expected:

“Don't cut the rope till you've got the bucket down. And don't go touching the bucket unless you've got hold of the bell first. If you've already forgotten the bell, never mind the rest, just run.”`],
        question: "What do you do first?",
        choices: [
          { text: "Hold the bell.", ok: true, result: "The bell, then the bucket, and finally the rope. Not one sound. At the top you see a woman with a bag of tools, sitting on the wall with her feet in a line of water as thin as a finger. She hasn't heard you." },
          { text: "Take the bucket down.", ok: false, result: "Before the bucket, the bell! It rings, and you get the bucket on your head. It is full. A woman with a bag of tools looks down at you from the top of the wall. “Sorry!” she says. “That was for the hunters.”" },
          { text: "Cut the rope.", ok: false, result: "“Don't cut the rope UNTIL…” It is too late. You are hanging by one foot. A woman with a bag of tools looks down at you from the top of the wall. “Sorry!” she says. “That was for the hunters.”" },
        ] },
      { type: "talk", at: "dry_aqueduct", npc: ILSE, go: "Speak to the woman on the aqueduct",
        scene: "On top of the dry aqueduct. The player has caught up with the relic thief, Ilse Runnel, a plumber. She only takes stones with orders about water. The player wants to know why, and what she is going to do next.",
        open: ["“All right, you've got me,” says the woman. “I'm Ilse Runnel. I'm a plumber.” She lifts the small stone. “Look at the water. It started when I took this one.”",
          "“All right, you have caught me,” says the woman, who is out of breath. “My name is Ilse Runnel, and I'm a plumber. I repair water pipes.” She shows you the little stone. “Look at that water. It started when I took this stone away.”",
          "“All right, it's a fair cop,” says the woman, a bit out of breath. “Ilse Runnel. I'm a plumber.” She holds up the little stone. “Only look at that water, will you? It started the minute I took this away.”"],
        goals: [
          { id: "why", text: "Ask why she takes the stones", rule: "The player has asked why she steals the stones or what she needs them for." },
          { id: "effect", text: "Ask what happens when she takes one", rule: "The player has asked what happens when she takes a stone, or mentioned the shaking of the ground." },
          { id: "plan", text: "Suggest doing it step by step", rule: "The player has proposed a slower, ordered or safer way: first one thing, then another, waiting, or putting the stones back." },
        ],
        script: [
          { say: ["“You aren't a hunter, are you? You haven't hit me.”", "“You aren't one of those hunters, are you? If you were, you would have hit me already.”",
          "“You're not with that lot, are you? You'd have hit me by now.”"], options: {
            easy: [
              { text: "“No. Why do you take the stones?”", ok: true, why: "“Why do you…?”: a clear question for a clear answer." },
              { text: "“No. Why you take the stones?”", ok: false, why: "The question needs “do”: “Why do you take the stones?”" },
              { text: "“No. For what do you take the stones?”", ok: false, why: "“¿Para qué?” is “What do you take them for?” or “Why…?”" }],
            mid: [
              { text: "“No, I'm not. Why have you been taking the stones?”", ok: true, why: "“Have been taking” is for something that has happened several times until now." },
              { text: "“No, I'm not. Why have you been take the stones?”", ok: false, why: "After “have been” we use “-ing”." },
              { text: "“No, I'm not. Why you have been taking the stones?”", ok: false, why: "In a question “have” goes before “you”." }],
            full: [
              { text: "“No. What are you after them for?”", ok: true, why: "“Be after” something: to want to get it. And “what… for” means why." },
              { text: "“No. For what are you after of them?”", ok: false, why: "“What are you after them for?”: “be after” takes no “of”." },
              { text: "“No. What do you pretend with them?”", ok: false, why: "“Pretender” is “be after” or “intend”. “Pretend” is “fingir”!" }] } },
          { say: ["“My village is down there. It's called Low Omek. We used to have a river. Now we walk nine miles for a bucket.”", "“That is my village down there, Low Omek. We had a river when my grandmother was young. Now we have to walk nine miles to get a bucket of water.”",
          "“That's my village, down there. Low Omek. We had a river, in my gran's day. These days it's a nine-mile walk for a bucket.”"], options: {
            easy: [
              { text: "“And what happens when you take one?”", ok: true, why: "“When” + present, for something that happens every time." },
              { text: "“And what does it happen when you take one?”", ok: false, why: "“What” is the subject here, so no “does”: “What happens…?”" },
              { text: "“And what happens when you will take one?”", ok: false, why: "After “when”, present: “when you take one”." }],
            mid: [
              { text: "“What happens every time you take one of them?”", ok: true, why: "“Every time” + subject + present talks about something that repeats." },
              { text: "“What does happen every time you take one of them?”", ok: false, why: "When “what” is the subject we don't use “does”." },
              { text: "“What happens every time you will take one of them?”", ok: false, why: "After “every time” we use the present." }],
            full: [
              { text: "“And have you noticed anything else, whenever you take one?”", ok: true, why: "“Whenever”: every time that. You felt it too, on the stairs." },
              { text: "“And have you noticed anything else, ever you take one?”", ok: false, why: "The word is “whenever”." },
              { text: "“And have you noticed of anything else, each time when you take one?”", ok: false, why: "“Notice” takes no “of”, and “each time you take one”, without “when”." }] } },
          { say: ["“The water comes. And the ground shakes, a bit more each time.” She looks at her feet. “I don't like that part.”", "“The water comes, and then the ground shakes.” She looks at her boots. “It's getting worse, isn't it? I hoped that only I had noticed.”",
          "“The water comes, that's what. And then the ground shakes.” She looks at her boots. “It's getting worse, isn't it? I'd been hoping that it was just me.”"], options: {
            easy: [
              { text: "“Then do it slowly. First open the channel, then put the stone back.”", ok: true, why: "“First… then…”: two orders in a clear sequence." },
              { text: "“Then do it slowly. First to open the channel, after to put the stone back.”", ok: false, why: "For orders, the simple verb: “First open… then put…”" },
              { text: "“Then do it slow. At first open the channel, last put the stone back.”", ok: false, why: "In a list of steps it is “first” and “then”. And “slowly”." }],
            mid: [
              { text: "“Why don't you open the channel first and then put the stone back?”", ok: true, why: "“Why don't you…?” is a friendly way to suggest something." },
              { text: "“Why you don't open the channel first and then put the stone back?”", ok: false, why: "In a question “don't” goes before “you”." },
              { text: "“Why don't you to open the channel first and then to put the stone back?”", ok: false, why: "After “Why don't you” we use the verb without “to”." }],
            full: [
              { text: "“Then don't open it all at once. Let a little through, and wait until it settles.”", ok: true, why: "“All at once”, and “until” + present for the future." },
              { text: "“Then don't open it all at once. Let a little through, and wait until it will settle.”", ok: false, why: "After “until”, present: “until it settles”." },
              { text: "“Then don't open it of one time. Let to pass a little, and wait that it settles.”", ok: false, why: "“All at once”, “let a little through”, and “wait until it settles”." }] } },
        ],
        end: ["Ilse Runnel looks at the stone for a long time. “Step by step,” she says. “That's how I'd do it in a kitchen.” Then you both hear voices. The hunters have found the stairs. They have also found the bucket.",
          "Ilse turns the stone in her hand. “Little by little,” she says. “That is how I would do it in somebody's kitchen.” Then you hear voices below. The hunters have found the stairs, and a moment later they find the bucket.",
          "Ilse Runnel turns the stone over in her hand. “Bit by bit,” she says. “Well, that's how I'd do it if it was somebody's kitchen.” Then there are voices below. The hunters have found the stairs. A moment later they find the bucket."],
        fail: "“I haven't got time for this,” says Ilse, and the wall begins to shake. “And neither have you.”" },
      { type: "choose", at: "dry_aqueduct", save: "ilse", go: "Decide what to do with Ilse Runnel", npc: ILSE,
        text: [`The hunters are coming up. They want a thief, and they will pay well for one.

If you give her to them, the stones will go back in their boxes, the porters will be left in peace, and Low Omek will stay dry.

If you help her, you can open the small channel together tonight, and put the stone back afterwards. The village will have a little water. Dunna Reck will have to find another story for the hunters, and you won't see their money.`,
        `The hunters are climbing up. They are wet and angry, they want a thief, and they will pay well for one.

If you give her to them, the stones will go back into the boxes, nobody will blame the porters, and the people of Low Omek will still walk nine miles for water.

Or you can help her. You can open the small channel tonight, let a little water through and put the stone back before morning. It would not be a river, but it would be water. You would not get any reward.`,
          `They're on their way up, wet, and not in the best of tempers. What they want is a thief, and they'd pay handsomely for one.

Give her up, and the stones go back in their boxes, the porters are off the hook, and Low Omek goes on walking nine miles for a bucket.

Or you could lend her a hand. Open the small channel tonight, let a little through, and have the stone back in its place by morning. It wouldn't be a river, but it'd be water. It would also mean no reward, and Dunna Reck would have to come up with something to tell them.`],
        question: "What do you do?",
        choices: [
          { id: "help", text: "Hide her, and open the channel step by step.", result: "First the small door. Then you wait. Then a second one, no wider than your hand. The ground doesn't move at all. Before the sun comes up, a thin line of water arrives in a village where children come out to look at it, and nobody dares to touch it. You put the stone back. “It was the river,” Dunna Reck tells the hunters. “It has gone home.”", gift: { items: ["potion"] } },
          { id: "hand", text: "Hand her over to the hunters.", result: "They pay you at once, in gold. Ilse Runnel gives you her bag of tools. “Somebody should have them who knows what they're for,” she says. You don't, really. The thin line of water at your feet gets thinner, and then it is only a dark mark on the stone.", gift: { shards: 9 } },
        ] },
    ],
    epilogueOn: "ilse",
    epilogue: { help: "In Low Omek they have put the first bucket of water in the middle of the square, and they are all sitting around it. Nobody wants to be the first to drink.", hand: "The thefts have stopped. The porters send you a basket of fruit, and in it there is a note from Low Omek. It is empty on both sides." },
    reward: { xp: 155, shards: 6, items: ["potion", "scroll"], piece: "omek_boots", best: ["aegis"] },
  },

  m09_2: {
    code: "M09-2", bestAt: 6, title: "The House That Gives Orders", kind: "Trials", minutes: 15,
    about: "Pass the tests of a temple that takes its instructions very seriously.",
    intro: [`Hunter,

In Omekutal there are hundreds of old stones with orders on them. Only one person is allowed to read them aloud: the Stairwarden. The last one died in spring, and she hadn't taught anybody.

The Omeku, the people who look after the stairs, need a new one. They have asked for somebody from outside. I think that they have already tried everybody inside.

The test is in a temple with nine doors. Each door gives you an order. It is better to follow them exactly.

I have only one piece of advice. The last candidate did everything right, and failed. Ask yourself why, and ask it before the ninth door.`,
      `Hunter,

There is a job that needs a person in Omekutal. The old stones there have orders on them, and only one person is allowed to read them aloud: the Stairwarden. The last Stairwarden died this spring before they had taught anybody.

The Omeku, the people who look after the stairs, want a new one, and they have asked for somebody from outside.

There is a test in a temple that has nine doors, and each door tells you to do something. Usually it is a good idea to do what they say.

One thing worries me. I have heard that the last person did everything correctly and still failed. Try to find out why before you get to the ninth door.`,
          `Hunter,

There's a vacancy in Omekutal. The old stones there are covered in orders, and by tradition only one person may read them out: the Stairwarden. The last holder of the post died in the spring, without having got round to training anybody.

The Omeku, who look after the stairs, would like it filled, and have asked for somebody from outside. I gather that they've run out of people inside.

There's a test, held in a temple with nine doors, each of which will tell you to do something. As a rule it's wise to do precisely that.

One thing bothers me, and I pass it on for what it's worth. The last candidate, I'm told, got everything right, and failed. I'd want to know how that's possible before I got to the ninth door.`],
    steps: [
      { type: "talk", at: "stairkeepers_village", npc: TAMAQ, go: "Speak to Tamaq Oru in Stairkeepers' Village",
        scene: "In front of a round straw house. The old stairkeeper Tamaq Oru interviews the player, who wants to become the next Stairwarden, and explains the rules of the test.",
        open: ["A very small old woman gives you a broom. “Sweep,” she says. You sweep. “Good,” says Tamaq Oru. “Why did you do that?”",
          "A very small old woman gives you a broom. “Sweep,” she says, and you do it. She watches you for a while. “Very nice,” says Tamaq Oru. “Now, why did you do that?”",
          "A very small old woman hands you a broom. “Sweep,” she says, and you do. She watches you for a while. “Very nice,” says Tamaq Oru. “Now, why did you do that?”"],
        goals: [
          { id: "rules", text: "Ask about the rules of the test", rule: "The player has asked about the rules, or what they have to do or must not do." },
          { id: "last", text: "Ask about the last candidate", rule: "The player has asked what happened to the last candidate or why they failed." },
          { id: "why", text: "Ask who the orders are for, or why they matter", rule: "The player has asked who wrote the orders, who they are for, or why they matter." },
        ],
        script: [
          { say: ["“Because I told you to! That is what I was afraid of.” She takes the broom back. “Ask me something.”", "“Because I told you to. Yes, that is what I was afraid of.” She takes the broom back. “Go on, ask me something.”",
          "“Because I told you to. Yes. That's just what I was afraid of.” She takes the broom away again. “Well, go on. Ask me something.”"], options: {
            easy: [
              { text: "“What do I have to do in the temple?”", ok: true, why: "“Have to” for an obligation, with “do” in the question." },
              { text: "“What must I to do in the temple?”", ok: false, why: "After “must”, no “to”: “What must I do?”" },
              { text: "“What I have to do in the temple?”", ok: false, why: "The question needs “do”: “What do I have to do?”" }],
            mid: [
              { text: "“Is there anything that I mustn't do in the temple?”", ok: true, why: "“Mustn't” means that something is forbidden." },
              { text: "“Is there anything that I mustn't to do in the temple?”", ok: false, why: "After “mustn't” we use the verb without “to”." },
              { text: "“Is there anything what I don't must do in the temple?”", ok: false, why: "We don't say “don't must”: “mustn't”." }],
            full: [
              { text: "“Is there anything I'm not supposed to do in there?”", ok: true, why: "“Be supposed to”: what the rules expect of you." },
              { text: "“Is there anything I'm not suppose to do in there?”", ok: false, why: "“Supposed to”, with -d: you can't hear it, but you must write it." },
              { text: "“Is there anything I don't have to do in there?”", ok: false, why: "“Don't have to” means that it isn't necessary. For a prohibition: “mustn't” or “not supposed to”." }] } },
          { say: ["“Do each thing in its order. Don't run. And don't answer if a door asks how you are. It never stops.”", "“Do everything in the correct order. Don't run. And if a door asks you how you are, don't answer, or you will be there all night.”",
          "“Everything in its proper order. No running. And if one of the doors should ask you how you are, don't tell it. You'd be there all night.”"], options: {
            easy: [
              { text: "“Why did the last candidate fail?”", ok: true, why: "“Why did” + subject + verb." },
              { text: "“Why failed the last candidate?”", ok: false, why: "The question needs “did”: “Why did the last candidate fail?”" },
              { text: "“Why did the last candidate lose the exam?”", ok: false, why: "You “fail” an exam. If you “lose” it, you can't find it." }],
            mid: [
              { text: "“How could the last one fail if he did everything right?”", ok: true, why: "“Could” + verb asks how something was possible." },
              { text: "“How could the last one failed if he did everything right?”", ok: false, why: "After “could” we use the basic verb." },
              { text: "“How the last one could fail if he did everything right?”", ok: false, why: "In a question “could” goes before the subject." }],
            full: [
              { text: "“I heard the last candidate got everything right. So what went wrong?”", ok: true, why: "“Get something right”, “go wrong”: two sides of the same exam." },
              { text: "“I heard the last candidate made everything right. So what was wrong?”", ok: false, why: "“Get everything right” or “do everything right”, not “make”." },
              { text: "“I listened that the last candidate got everything right. So what went bad?”", ok: false, why: "“I heard that…”, and things “go wrong”." }] } },
          { say: ["“He did everything that he was told. Everything!” She shakes her head. “Such a nice boy. Did everything that he was told.”", "“He did everything that the doors told him to do,” she says. “Every single thing.” She looks at you to see if you have understood.",
          "“He did everything he was told to,” she says. “Every single thing.” She looks at you to see if you're listening. “Everything he was told to, that boy.”"], options: {
            easy: [
              { text: "“Who are the orders for?”", ok: true, why: "“Who… for?”: the preposition goes at the end. And what a question." },
              { text: "“For who are the orders?”", ok: false, why: "More natural: “Who are the orders for?”" },
              { text: "“Who the orders are for?”", ok: false, why: "In a question, the verb goes before the subject: “Who are the orders for?”" }],
            mid: [
              { text: "“Who were the orders written for?”", ok: true, why: "A passive with the preposition at the end." },
              { text: "“Who were the orders wrote for?”", ok: false, why: "The passive needs “written”." },
              { text: "“Who the orders were written for?”", ok: false, why: "In a question “were” goes before “the orders”." }],
            full: [
              { text: "“Who were they meant for in the first place, these orders?”", ok: true, why: "“Be meant for” somebody, and “in the first place”: at the beginning." },
              { text: "“Who were they meaning for in the first place, these orders?”", ok: false, why: "Passive: “be meant for” somebody." },
              { text: "“To who did they mean in the first moment, these orders?”", ok: false, why: "“Who were they meant for in the first place?”" }] } },
        ],
        end: ["Tamaq Oru smiles for the first time. She has three teeth, and all of them are pleased. “Nobody has ever asked me that,” she says. “Not for us, I think. For somebody much bigger.” She gets up. “Come. First you read, then you swim, then you knock.”",
          "Tamaq Oru smiles at last. She only has three teeth. “Nobody has ever asked me that,” she says. “They are not for us, I think. They are for somebody much bigger.” She stands up. “Come on. First you will read, then you will swim, and after that you will knock on the doors.”",
          "Tamaq Oru smiles at last. She has three teeth left, and every one of them is delighted. “D'you know, nobody's ever asked me that?” she says. “Not for us, I shouldn't think. For somebody a good deal bigger.” She gets to her feet. “Come along. First you read, then you swim, and after that you knock.”"],
        fail: "“Hm,” says Tamaq Oru, and she gives you the broom again. This time you hold it and wait. “Better,” she says." },
      { type: "read", at: "garden_of_orders", title: "Three stones", prop: "ui_read", go: "Read the stones in the Garden of Orders",
        text: [`Tamaq shows you three stones.

STONE 1: “DON'T WAKE HER.”
STONE 2: “DON'T RUN, OR YOU WILL FALL.”
STONE 3: “OBEY THE STAIRS, NOT THE FOOL WHO BUILT THEM.”

“One is an order for everybody. One is a warning, for your own good. And one is a piece of advice, and it cost somebody a leg,” she says. “Which is the most important for a Stairwarden?”`,
        `Tamaq stops in front of three stones.

The first one says: “Do not wake her.” The second one says: “No running, or you will fall.” On the third one somebody has written in a different way: “Obey the stairs, not the fool who built them.” Obey means to do what somebody says.

“The first is an order,” says Tamaq. “The second is a warning. The third is advice from one of our people, who lost a leg. So, which one does a Stairwarden need most?”`,
          `Tamaq stops in front of three of the stones.

The first says: “Do not wake her.” The second: “No running, or you will fall.” The third is in a different hand, scratched rather than carved: “Obey the stairs, not the fool who built them.”

“That one's an order,” says Tamaq, pointing with the broom. “That one's a warning. And that one's advice, from one of us, and I happen to know that it cost her a leg. So. Which of them does a Stairwarden need the most?”`],
        question: "Which one do you choose?",
        choices: [
          { text: "The third: think before you obey.", ok: true, result: "“Ah,” says Tamaq Oru. She sweeps the stone, although it is clean. “The boy chose the first one.” You notice that she has now told you about the boy three times. The next test is in the Sinking Cenote." },
          { text: "The first: never wake her.", ok: false, result: "“That is what the boy said,” says Tamaq Oru. She sweeps the third stone, very slowly, until you have read it again: obey the stairs, not the fool who built them. The next test is in the Sinking Cenote." },
          { text: "The second: don't run.", ok: false, result: "“That is good for your legs,” says Tamaq Oru. She sweeps the third stone, very slowly, until you have read it again: obey the stairs, not the fool who built them. The next test is in the Sinking Cenote." },
        ] },
      { type: "read", at: "sinking_cenote", title: "The rope and the lamp", prop: "well", go: "Take the second test at the Sinking Cenote",
        text: [`You must cross the cave under the lake. The orders are on the wall:

“Take a deep breath BEFORE you go under.
Hold the rope UNTIL you see the light.
DON'T let go of it UNLESS it moves by itself.”

You go under. It is dark and green and cold. You are holding the rope. There is no light yet. Then the rope begins to move, by itself, like something that has woken up.`,
        `To take the second test, you have to swim through a cave under the lake. These words are cut into the wall:

“Take a breath before you go under the water, not after. Hold the rope until you see light. Do not let go of it unless it starts to move by itself.”

You go down. It is black, green and very cold. You are holding the rope, and you can't see any light. Then the rope moves gently.`,
          `The way to the next test is through the cave below the lake. There are instructions cut into the wall, at about the height of your chin:

“Breathe in before you go under, not after. Keep hold of the rope until you see light. On no account let go of it, unless it should start to move by itself.”

Down you go. It's black, green and bitterly cold. The rope is in your hand, and there's no sign of any light. Then, quite gently, the rope gives a wriggle.`],
        question: "What do you do?",
        choices: [
          { text: "Let go of the rope at once.", ok: true, result: "Unless it moves by itself! It wasn't a rope. It goes past you for a long time, because it is a very long snake, and then there is light. On the last wall somebody has crossed out an order: “Leave the slow ones behind.” Under it, in ten different hands, it says: “No.” “No.” “No.”" },
          { text: "Hold it until you see the light.", ok: false, result: "“Unless it moves by itself”! It is a snake, and it takes you round the lake twice before it gets bored. Tamaq pulls you out. On the last wall somebody has crossed out an order: “Leave the slow ones behind.” Under it, in ten different hands, it says: “No.” “No.” “No.”" },
          { text: "Take a deep breath.", ok: false, result: "BEFORE you go under! You drink half of the lake, and Tamaq pulls you out. It was a snake, by the way. On the last wall somebody has crossed out an order: “Leave the slow ones behind.” Under it, in ten different hands, it says: “No.” “No.” “No.”" },
        ] },
      { type: "fight", at: "house_of_nine", foes: [golem], go: "Knock at the House of Nine Orders", text: "The first door says “Knock.” You knock. The second says “Wait.” You wait. The third says “Don't look behind you.” Something very heavy is walking behind you. The fourth door says “Now.” It is a jade statue, it has had the same orders for a thousand years, and one of them is about you.", won: "The statue stops with its hand in the air. “Correct,” it says, and falls down. The fifth door says “Say please.” The sixth says “Thank you.” The seventh and the eighth only want to be closed properly. And then there is one more." },
      { type: "choose", at: "house_of_nine", save: "nine", go: "Open the ninth door", title: "The ninth door", prop: "gate_forge",
        text: [`The ninth door is open. Behind it there is a room without windows. Tamaq Oru has come with you all the way, holding the wall, because her knees hurt.

The order is written above the door in big letters:

“LEAVE YOUR GUIDE INSIDE, AND LOCK THE DOOR.”

There is a key in the lock. Tamaq Oru looks at the key, and then she looks at you. She doesn't say anything. She sits down on the floor of the little room.

You have done every single thing that you were told, until now.`,
        `The ninth door is open, and behind it there is a small room without windows. Tamaq Oru has walked with you all the way, although her knees hurt.

Above the door somebody has written in very big letters:

“Leave your guide inside, and lock the door.” Your guide is Tamaq.

The key is in the lock. Tamaq Oru looks at it, then she looks at you, and she doesn't say anything. She goes in and sits down on the floor.

Today you have done everything that you were told to do.`,
          `The ninth door is standing open on a small room with no windows. Tamaq Oru has come the whole way with you, one hand on the wall, on account of her knees.

Above the door, in letters a foot high, it says:

“Leave your guide inside, and lock the door.”

The key's in the lock. Tamaq Oru looks at it, and then she looks at you, and says nothing whatever. She goes in, and lowers herself to the floor with a little grunt.

It strikes you that so far today you've done every single thing you've been told to.`],
        question: "What do you do?",
        choices: [
          { id: "refuse", text: "“No. I'm not doing that.” And you help her up.", result: "It is very quiet. Then, somewhere in the wall, nine jade hands begin to clap. “CORRECT,” says a voice that hasn't said it for forty years. “ANYBODY CAN FOLLOW AN ORDER,” it says. “A WARDEN KNOWS WHICH ONES NOT TO.” Tamaq Oru holds your arm all the way down. “The boy locked it,” she says. “It took me two days to get out.”", gift: { items: ["amulet"] } },
          { id: "obey", text: "Lock the door. Those are the rules.", result: "The key turns. Behind the door Tamaq Oru says “Oh dear,” quite softly. Then the wall opens, and somebody comes out of it with nine arms. “WRONG,” it says." },
        ] },
      { at: "house_of_nine", on: "nine", by: {
        refuse: { skip: true },
        obey: { type: "fight", elite: EXAMINER, go: "Face the Nine-Handed Examiner", text: "Nine arms, nine swords, and one face, which looks disappointed. The Examiner has waited forty years for somebody to say no.",
          won: "“YOU FIGHT WELL,” says the Examiner, putting its hands back on. “YOU LISTEN TOO WELL.” There was a small door at the back of the room, and Tamaq Oru has been outside for a while, eating an orange. They need a Stairwarden, and there is nobody else. She gives you the headband without a word.",
          flee: { text: "Unlock the door and take Tamaq out", set: { nine: "refuse" }, result: "You turn your back on nine swords, and you unlock the door. “I've changed my mind,” you say. “That was a stupid order.” The swords go down, one after another. “LATE,” says the Examiner. “BUT CORRECT.” Tamaq Oru holds your arm all the way down." } },
      } },
    ],
    epilogueOn: "nine",
    epilogue: { refuse: "Omekutal has a new Stairwarden. On the first day you crossed out the ninth order yourself. Tamaq Oru held the lamp.", obey: "Omekutal has a new Stairwarden, more or less. Tamaq Oru says that you will learn. She says it from outside the room." },
    reward: { xp: 175, shards: 7, items: ["potion", "aegis"], piece: "omek_band", best: ["scroll"] },
  },

  m09_3: {
    code: "M09-3", bestAt: 5, title: "A Recipe for Nobody", kind: "Mystery", minutes: 14,
    about: "Every morning there is a recipe that nobody can cook, and then a relic disappears. Find out what it means.",
    intro: [`Hunter,

There is a camp in the jungle of Omekutal, and in the camp there is a kitchen with a blackboard. Every morning somebody writes a recipe on it. Nobody can cook it. “Boil the green soup without fire.” “Peel the big stone from left to right.”

At first people laughed. Then a scholar called Selwyn Adair noticed something. Each time, a few hours later, a relic disappears.

She thinks that the recipe is a message in code. She wants to know who writes it, and who it is for.

Copy the recipe. Speak to the cook. And be careful: the person who writes a message and the person who uses it badly aren't always the same person.`,
      `Hunter,

In Omekutal there is a camp, in the camp there is a kitchen, and in the kitchen there is a blackboard. Every morning there is a new recipe on it, but nobody can cook it. “Boil the green soup, but without a fire.” “Peel the big stone from left to right.”

People thought that it was a joke, until a woman called Selwyn Adair, who studies old things, started to take notes. A few hours after every recipe, a relic disappears.

She thinks that the recipes are secret messages, and she wants to know who writes them and for whom.

Copy the recipe and talk to the cook. And remember that the person who writes a message and the person who makes money from it may not be the same.`,
          `Hunter,

There's a camp in Omekutal, and in the camp there's a kitchen, and in the kitchen there's a blackboard. Each morning it has a new recipe on it, and not one of them could be cooked by anybody. “Boil the green soup, but without a fire.” “Peel the big stone, from left to right.”

People thought it was a joke, until a scholar by the name of Selwyn Adair started keeping notes. A few hours after every recipe, a relic goes missing.

She's convinced that it's a code, and would like to know who's writing it and for whose benefit.

Take a copy, and have a chat with the cook. And keep an open mind. The one who writes a message and the one who makes a dishonest living out of it needn't be the same person.`],
    steps: [
      { type: "talk", at: "tarpaulin_camp", npc: NEMMI, go: "Speak to the cook, Nemmi Sool, at Tarpaulin Camp",
        scene: "In the kitchen tent of the camp, next to the blackboard with today's impossible recipe. The player asks the cook, Nemmi Sool, about it.",
        open: ["On the board it says: “Boil the green soup without fire. Peel the big stone. Chill for the length of a song. Add a handful of steps.” “Lunch is at twelve,” says the cook quickly. “It isn't that.”",
          "The blackboard says: “Boil the green soup without a fire. Peel the big stone from left to right. Chill it while you sing one song. Add a handful of steps.” To chill means to make something cold. “Lunch is at twelve,” says the cook quickly. “And that isn't it.”",
          "The board reads: “Boil the green soup, without a fire. Peel the big stone, left to right. Chill for as long as it takes to sing a song. Add a handful of steps.” “Lunch is at twelve,” says the cook, a little too quickly. “And it isn't that.”"],
        goals: [
          { id: "who", text: "Ask who writes it, or where it comes from", rule: "The player has asked who writes the recipe or where it comes from." },
          { id: "for", text: "Ask who it is for", rule: "The player has asked who the recipe is for or who can understand it." },
          { id: "copy", text: "Ask if anybody else is interested in it", rule: "The player has asked if somebody copies it, reads it, or is interested in it." },
        ],
        script: [
          { say: ["“You have a charcoal stick,” says Nemmi. “People with charcoal sticks make me nervous.”", "“You have a charcoal stick to take notes,” says Nemmi. “I never feel comfortable with people who take notes.”",
          "“You've got a charcoal stick,” observes Nemmi. “I never know where I am with people who've got charcoal sticks.”"], options: {
            easy: [
              { text: "“Who writes the recipe?”", ok: true, why: "“Who” is the subject, so no “does”." },
              { text: "“Who does write the recipe?”", ok: false, why: "When “who” is the subject, no “does”: “Who writes it?”" },
              { text: "“Who writes the receipt?”", ok: false, why: "A “receipt” is a “recibo”. This is a “recipe”." }],
            mid: [
              { text: "“Who is it that writes the recipes on the board?”", ok: true, why: "“Who is it that…?” asks about the person." },
              { text: "“Who is it that write the recipes on the board?”", ok: false, why: "With “who” we use a singular verb: “writes”." },
              { text: "“Who is it what writes the recipes on the board?”", ok: false, why: "For a person we use “who” or “that”." }],
            full: [
              { text: "“Where do you get your recipes from, if I may ask?”", ok: true, why: "“If I may ask”: the charcoal stick sounds much smaller now." },
              { text: "“Where do you get your recipes, if I might to ask?”", ok: false, why: "After “might” or “may”, no “to”. And “get… from”." },
              { text: "“From where you take your recipes, if I may ask?”", ok: false, why: "“Where do you get them from?”: “do”, and the preposition at the end." }] } },
          { say: ["“I do. My grandmother taught me. She had hundreds.”", "“They come from my grandmother, if you want to know. She had hundreds of them, and she used to sing them.”",
          "“From my grandmother, if you must know. She'd got hundreds of them. She used to sing them.”"], options: {
            easy: [
              { text: "“Who is it for? Nobody can cook it.”", ok: true, why: "“Who… for?”, with the preposition at the end." },
              { text: "“For who is? Nobody can cook it.”", ok: false, why: "“Who is it for?”: the “it” is missing, and “for” goes at the end." },
              { text: "“Who is it for? Nobody can't cook it.”", ok: false, why: "Only one negative: “Nobody can cook it.”" }],
            mid: [
              { text: "“Nobody can cook it, so it can't be meant for eating, can it?”", ok: true, why: "“Can't be” means that something is impossible, and the tag is positive." },
              { text: "“Nobody can cook it, so it can't be meant for eating, can't it?”", ok: false, why: "After a negative sentence the tag is positive: “can it?”" },
              { text: "“Nobody can cook it, so it mustn't be meant for eating, is it?”", ok: false, why: "For a logical conclusion we use “can't be”, not “mustn't be”." }],
            full: [
              { text: "“It isn't meant to be eaten, is it?”", ok: true, why: "“Be meant to” + passive. And the tag leaves the door open for her." },
              { text: "“It isn't meant to eat, is it?”", ok: false, why: "The soup doesn't eat: “It isn't meant to be eaten.”" },
              { text: "“It isn't meant to be eaten, isn't it?”", ok: false, why: "After a negative, a positive tag: “is it?”" }] } },
          { say: ["“For people who can read,” she says, and she cleans a plate that is clean.", "“It is for people who can read,” she says, and she starts to dry a plate that is already dry.",
          "“It's for people who can read,” she says, and starts drying a plate that's already dry."], options: {
            easy: [
              { text: "“Does anybody copy it?”", ok: true, why: "“Anybody” in a question. And you have a feeling about this." },
              { text: "“Does anybody copies it?”", ok: false, why: "After “does”, the simple verb: “copy”." },
              { text: "“Somebody copies it, no?”", ok: false, why: "“Does anybody copy it?”, or with a tag: “Somebody copies it, don't they?”" }],
            mid: [
              { text: "“Is there anybody who copies it down every morning?”", ok: true, why: "“Anybody who” + verb with “s”." },
              { text: "“Is there anybody who copy it down every morning?”", ok: false, why: "“Anybody” is singular: “copies”." },
              { text: "“Is there anybody which copies it down every morning?”", ok: false, why: "For people we use “who”." }],
            full: [
              { text: "“And does anybody take more of an interest than they should?”", ok: true, why: "“Take an interest in” something, and “than they should”: too much." },
              { text: "“And does anybody have more interests that they should?”", ok: false, why: "“Take an interest” (singular), and “more… than”." },
              { text: "“And is there anybody interesting on it too much?”", ok: false, why: "The person is “interested in” it. “Interesting” is the soup." }] } },
        ],
        end: ["“Mr Sault does,” says Nemmi slowly. “Every morning, in a little book. He buys and sells stones, at the Crate Yard. He never copies the last line. He's always in a hurry.” She looks at the board. The last line says: “Cover it again, and leave it as you found it.”",
          "“That man, Mr Sault,” says Nemmi slowly. “He comes every morning with a little book. He sells old stones at the Crate Yard. But he never copies the last line, because he is always in a hurry.” You both look at the board. The last line is: “Cover it again, and leave it as you found it.”",
          "“That Mr Sault,” says Nemmi slowly. “He's here every morning with a little book. He's in the stone business, up at the Crate Yard. Never stops for the last line, though. He's always in such a rush.” You both look at the board. The last line is: “Cover it up again, and leave it as you found it.”"],
        fail: "“There are onions,” says Nemmi Sool, “if you want to be useful.” There are a lot of onions." },
      { type: "read", at: "crate_yard", title: "Sault's little book", npc: SAULT, go: "Look at Crispin Sault's book at the Crate Yard",
        text: [`Crispin Sault is very busy and very charming, and he leaves his little book on a box. You read a page:

MONDAY. Recipe: “Boil, peel, chill, add a handful of steps.”
Sold to Mr Bream: 40 shards. Mr Bream found the stone at three o'clock.
TUESDAY. Recipe: “Peel twice, chill, add two handfuls.”
Sold to Miss Hart: 50 shards. She found the stone at noon.

All the recipes in the book have four lines. On the kitchen board they always have five.`,
        `Crispin Sault is friendly, very busy and careless with his things. His little book is lying on a box.

“Monday. Boil, peel, chill, handful of steps. Sold to Bream for forty shards. He had his stone at three o'clock.
Tuesday. Peel twice, chill, two handfuls. Sold to Miss Hart for fifty shards. She had hers at midday.”

There are many pages like this. All of his recipes have four lines. The ones on Nemmi's board always have five.`,
          `Crispin Sault is charming, rushed off his feet, and careless with his belongings. The little book is lying on a crate, and it falls open by itself.

“Monday. Boil, peel, chill, handful of steps. To Bream, forty. Had his stone by three o'clock.
Tuesday. Peel twice, chill, two handfuls. To Miss Hart, fifty. Hers by noon. Very pleased.”

There are pages of it. You notice that every one of his recipes runs to four lines. The ones on Nemmi's board have always had five.`],
        question: "What is Sault doing?",
        choices: [
          { text: "He sells the recipes as directions to the stones, without the last line.", ok: true, result: "And the last line is “Cover it again, and leave it as you found it.” So the recipes show the way to the stones, but the person who writes them doesn't want anybody to take them. Then what are they for? On the Orchid Causeway there are older words." },
          { text: "He writes the recipes on the board.", ok: false, result: "He copies them, and he does it badly: one line is always missing. It is “Cover it again, and leave it as you found it.” So he sells the way to the stones, but the person who writes the recipes doesn't want anybody to take them. Then what are they for? On the Orchid Causeway there are older words." },
          { text: "He is opening an inn.", ok: false, result: "With “forty shards” for four lines? He sells them as directions! And one line is always missing: “Cover it again, and leave it as you found it.” So the person who writes them doesn't want anybody to take the stones. Then what are they for? On the Orchid Causeway there are older words." },
        ] },
      { type: "fight", at: "orchid_causeway", foes: [snake], go: "Look for older recipes on the Orchid Causeway", text: "You are reading the old stones on your knees when one of them looks at you. It isn't a stone. It is a snake as thick as a tree, and it goes round you once, almost with love, and then it starts to squeeze.", won: "The snake lets go and slides off, one yard after another. Where it was sleeping, there is a stone that nobody has read for a hundred years. “Boil. Peel. Chill. A handful of steps. Cover it again, and leave it as you found it.” It is the same recipe! It is older than the camp, the kitchen and everybody in it. And under it: “For the one who cleans.”" },
      { type: "read", at: "sinking_cenote", title: "Following the recipe", prop: "ui_match", go: "Follow the recipe at the Sinking Cenote",
        text: [`You try it, step by step, and you begin to understand:

“BOIL the green soup without fire”: go down to the green water, where the bubbles come up.
“PEEL the big stone”: walk round the rock, like a knife round an apple.
“CHILL for the length of a song”: wait in the shade for three minutes.
“ADD a handful of steps”: a hand has five fingers.

You go five steps forward. There is a small relic in a hole in the wall. It is very clean. Somebody has washed it this morning, and there is a wet cloth beside it.`,
        `You follow the recipe yourself, and step by step it makes sense.

The green soup that boils without a fire is the place in the lake where bubbles come up. To peel the big stone, you walk round it, as a knife goes round an apple. You chill in the shade for as long as one song. And a handful of steps is five, like the fingers of a hand.

Five steps later there is a hole in the rock with a small relic inside. It is still there, and it is shining. Somebody has washed it this morning and left the cloth to dry.`,
          `You try it out for yourself, and one step at a time it stops being nonsense.

The green soup that boils without a fire is the spot where bubbles come up through the lake. You peel the big stone by walking round it, the way a knife goes round an apple. You chill in the shade, for about as long as it takes to sing something. And a handful, naturally, is five.

Five steps on there's a hollow in the rock, with a small relic in it. It's still there. In fact it's gleaming. Somebody has washed it this very morning, and left the cloth to dry.`],
        question: "What are the recipes for?",
        choices: [
          { text: "They tell somebody which stone to clean each day.", ok: true, result: "“For the one who cleans.” It is a work rota! The Omeku have passed it on for a thousand years as a cooking song. Nemmi's grandmother taught it to her, and now she writes it for the young ones, who are ashamed to ask. And Sault sells it to thieves." },
          { text: "They help thieves to find the stones.", ok: false, result: "Then why is this one clean, and why is it still here? “For the one who cleans”: it is a work rota! The Omeku have passed it on for a thousand years as a cooking song, and Nemmi writes it for the young ones. Sault sells it to thieves." },
          { text: "They are magic words.", ok: false, result: "The only magic here is a wet cloth. “For the one who cleans”: it is a work rota! The Omeku have passed it on for a thousand years as a cooking song, and Nemmi writes it for the young ones. Sault sells it to thieves." },
        ] },
      { type: "choose", at: "stairkeepers_village", save: "recipe", go: "Explain it all in Stairkeepers' Village", npc: SELWYN,
        text: [`Selwyn Adair has listened to everything with her mouth open. “So it was never a crime,” she says. “It was a cleaning list!”

Nemmi Sool is there too, with flour on her hands. “You could tell everybody,” she says. “Sault would have to leave. But then everybody would know what the recipes mean, and I'd have to stop writing them.”

She thinks for a moment. “Or I could write one more. A special one. There is a cave with four thousand hornets in it.”`,
        `Selwyn Adair has listened to everything with her mouth open. “So there was never any magic,” she says. “It is a list of who cleans what.”

Nemmi Sool has come too. Her arms are covered in flour. “You could tell everybody,” she says. “That would be the end of Sault. But then everybody would be able to read the recipes, and that would be the end of them too.”

She cleans her hands. “Or I could write a special one. It is an old one of my grandmother's, and it takes you straight to a nest of hornets.”`,
          `Selwyn Adair has listened to the whole of it with her mouth slightly open. “So there never was a crime,” she says faintly. “It's a cleaning rota.”

Nemmi Sool has come up as well, with flour to the elbows. “You could tell the lot of them,” she says. “That'd be the end of Sault. Only then they'd all know how to read it, wouldn't they? And that'd be the end of the recipes, and all.”

She wipes her hands, thoughtfully. “Or there's one I've never put up. It's an old one of Gran's. It takes you right to the hornets.”`],
        question: "What do you decide?",
        choices: [
          { id: "hornets", text: "Help her to write one more recipe.", result: "“Peel the fat tree. Don't chill. Add your whole arm.” Sault sells it eleven times before lunch. By three o'clock eleven hunters are in the river, up to their necks. By four they are looking for Sault. The next morning there is a new recipe on the board, a normal one, and some of the young Omeku are humming it.", gift: { items: ["scroll"] } },
          { id: "expose", text: "Tell the whole camp what Sault has been doing.", result: "You read the little book aloud at dinner. When you have finished, nobody says anything, and Crispin Sault puts on his hat. The boxes go back up the hill. Nemmi cleans the board, and she doesn't write on it again. “I'll have to teach them properly,” she says. “With words.” It doesn't seem to be such a bad idea.", gift: { shards: 6 } },
        ] },
    ],
    epilogueOn: "recipe",
    epilogue: { hornets: "Fewer hunters go into the jungle these days, and those who do won't touch anything that rhymes.", expose: "At Tarpaulin Camp the board says “Soup”. It is soup. People look at it for a long time, just in case." },
    reward: { xp: 195, shards: 8, items: ["scroll", "amulet"], piece: "omek_ladle", best: ["potion"] },
  },

  m09_4: {
    code: "M09-4", bestAt: 6, title: "Put It Back", kind: "The ground is shaking", minutes: 15, after: ["m09_1", "m09_2", "m09_3"],
    about: "One relic too many is missing, and the valley is shaking. Find out what the orders were for.",
    intro: [`Hunter,

Somebody has taken one stone too many.

Last night the ground of Omekutal shook for an hour. The green lake has lost half of its water. There are new holes in the jungle, very big and perfectly round. And at the top of the valley, on the Great Stair, something has moved.

The Omeku say that the stones aren't decoration. Each one is an order, and all of them were for the same person. We have taken her orders away, one after another, and now she only has the wrong ones.

The camp must leave first. Help them, because nobody there listens. Then find out which orders are missing. After that, go up and look, but only look.`,
      `Hunter,

It seems that somebody has taken one stone too many.

Last night the ground shook in Omekutal for almost an hour. Half of the lake has disappeared, and there are enormous round holes in the jungle. Something has also moved at the top of the Great Stair, the highest pyramid.

The Omeku say that the stones were never decoration. Each one is an order, and all the orders were for the same person. For years people have been taking her instructions away in boxes.

First, help the people of the camp to leave. Then find out which orders are missing. After that, go up and look, but only look.`,
          `Hunter,

It would appear that somebody has taken one too many.

The ground shook in Omekutal last night for the better part of an hour. Half the lake has gone. There are holes in the jungle that weren't there yesterday, enormous ones, and as round as if they'd been drawn. And right at the top of the valley, on the Great Stair, something has shifted.

According to the Omeku the stones were never ornaments. Every one of them is an order, and they were all addressed to the same person. We've spent years carrying off her instructions a box at a time, and I think we're about to find out which ones we've left her with.

See the camp safely away to begin with, which won't be easy, as nobody there listens. Next, work out what's missing. Then go up and have a look. Only a look.`],
    steps: [
      { type: "read", at: "tarpaulin_camp", title: "Everybody out", npc: { name: "Nemmi Sool, camp cook", sprite: "npc_nemmi" }, go: "Help the camp to leave",
        text: [`Everybody at Tarpaulin Camp is running, and everybody is running in a different direction. One man is packing a bath. Nemmi Sool gives you a pot and a spoon.

“They will only hear one thing,” she says. “After that they stop listening. So say it well!”

The boats are at the dock. There is room for people, but not for boxes. The path on the left has fallen into a hole.`,
        `Everybody in Tarpaulin Camp is running in a different direction, and one man is trying to pack a bath. Nemmi Sool gives you a pot and a big spoon to make a noise.

“You can only say one sentence,” she says. “After that they won't listen. Make it a good one!”

There are boats at the dock with room for people, but not for baths. This morning there was a path on the left, but now there is only a hole.`,
          `Tarpaulin Camp is in full flight, though not in any agreed direction. One gentleman is trying to pack a bath. Nemmi Sool thrusts a saucepan and a ladle at you.

“You'll get one sentence out of them,” she says. “After that they stop listening. Make it a good one!”

There are boats at the dock, with room for people, but certainly not for baths. The left-hand path was there this morning. Now there's a hole.`],
        question: "What do you shout?",
        choices: [
          { text: "“Leave the boxes, take the RIGHT path, and go straight to the boats!”", ok: true, result: "Three orders, in the right sequence, and nothing else. For a second nobody moves. Then two hundred people turn right. Even the man with the bath puts it down, although he looks back twice. When it is quiet, you go up to the Garden of Orders." },
          { text: "“Don't panic!”", ok: false, result: "Everybody panics. It is the only word that they heard. You have to walk in front of them with the pot, all the way to the boats. When it is quiet, you go up to the Garden of Orders." },
          { text: "“If it isn't too much trouble, you might want to think about leaving soon.”", ok: false, result: "“What?” says somebody. Then a hole opens in the middle of the kitchen, and they understand the general idea. When it is quiet, you go up to the Garden of Orders." },
        ] },
      { type: "read", at: "garden_of_orders", flag: "stelae", title: "The missing stones", npc: { name: "Tamaq Oru, stairkeeper", sprite: "npc_tamaq" }, go: "Find out which orders are missing in the Garden of Orders",
        text: [`Half of the stones are gone. In each hole the earth still has the shape of the letters, the wrong way round. Tamaq holds the lamp, and you copy them:

GONE: “STAY.” “SLEEP.” “HOLD THE WATER.” “DO NOT COUNT.” “STOP WHEN IT IS DEEP ENOUGH.”
STILL HERE: “DIG.” “DON'T WAKE HER.”

“So now she has only two,” says Tamaq. “And one of them isn't for her.”`,
        `About half of the stones have been taken away. However, the letters have left their shape in the earth under each one, and Tamaq holds the lamp while you copy them.

The stones that are missing said: “Stay.” “Sleep.” “Hold the water.” “Do not count.” “Stop when it is deep enough.”
The stones that are still there say: “Dig.” And, a little further, “Do not wake her.”

“So she only has two,” says Tamaq Oru, “and one of those is not even for her.”`,
          `About half the stones have been taken. But the earth at the bottom of each hole has kept the print of the letters, back to front, and with Tamaq holding the lamp you manage to copy them out.

Gone: “Stay.” “Sleep.” “Hold the water.” “Do not count.” “Stop when it is deep enough.”
Still standing: “Dig.” And, a little way off, “Do not wake her.”

“That leaves her two,” says Tamaq Oru, “and one of those isn't even hers.”`],
        question: "What will she do now?",
        choices: [
          { text: "Dig, and never stop, because nobody tells her when it is deep enough.", ok: true, result: "“And she was always very good at it,” says Tamaq. She takes you to the lake: it is one of hers. You have the missing orders on a piece of paper, inside your shirt. If you have to speak to her, those are the words that she knows." },
          { text: "Sleep, because nobody has woken her.", ok: false, result: "“SLEEP” is one of the stones that are gone! She only has “DIG”, and nobody tells her when to stop. The lamp goes out before you have finished copying. “You can come back for the rest,” says Tamaq. “If there is a garden.”" },
          { text: "Count the stairs.", ok: false, result: "Perhaps, but first she will dig. It is the only order that she still has, and nobody tells her when to stop. The lamp goes out before you have finished copying. “You can come back for the rest,” says Tamaq. “If there is a garden.”" },
        ] },
      { type: "read", at: "sinking_cenote", flag: "water", title: "When the water comes", npc: { name: "Tamaq Oru, stairkeeper", sprite: "npc_tamaq" }, go: "Learn the way out at the Sinking Cenote",
        text: [`“When she digs, the water comes up,” says Tamaq. “All of it, at once. My mother taught me what to do. Learn it, and don't change the order!”

“FIRST, hold on to something. It pulls before it pushes.
THEN breathe, while you still can.
DON'T climb until it stops pulling.
AFTER that, climb, and don't look down.”

She pushes you in. She doesn't tell you beforehand.`,
        `“When she digs, the water comes up,” says Tamaq, “all of it at once. My mother taught me this, so listen carefully.

“First, hold on to something, because the water pulls before it pushes. Next, take a big breath while you can. Don't climb until it has stopped pulling. When it stops, climb, and don't look at what is under you.”

Before you can ask her to say it again, she pushes you into the water.`,
          `“She digs, and up comes the water,” says Tamaq. “The whole lot at once. My mother taught me this one, so you listen, and don't you go mixing it up.

“First thing, get hold of something, because it pulls before it pushes. Next, a good big breath, while there's still some to be had. You don't climb till it's stopped pulling. Once it has, you climb, and you never mind what's underneath you.”

You're about to ask her to go through it again. She pushes you in.`],
        question: "The water is pulling you. You are holding on. What do you do next?",
        choices: [
          { text: "Breathe, and wait until it stops pulling.", ok: true, result: "It pulls and pulls, and then it lets go, and you climb out with your hat on. “My brother climbed first,” says Tamaq. “Lovely boy.” She makes you do it four more times. Now your hands know it better than you do. The way up goes past the Swept Square." },
          { text: "Climb as fast as you can.", ok: false, result: "It pulls you straight back in. Tamaq fishes you out with the broom. “UNTIL it stops pulling,” she says. There is no time to practise now, but you can come back. The way up goes past the Swept Square." },
          { text: "Let go.", ok: false, result: "That wasn't on the list at all. Tamaq fishes you out with the broom, a long way from where you went in. There is no time to practise now, but you can come back. The way up goes past the Swept Square." },
        ] },
      { type: "fight", at: "dry_aqueduct", foes: [hunter], go: "Stop the last hunter at the Dry Aqueduct", text: "One hunter hasn't left with the others. He is on the aqueduct with a sack, and in the sack there are more stones. “One more trip, and I'll never work again!” he shouts. The arch under him has a crack in it that is getting longer while you watch. He has a whip, and he isn't in the mood for advice.", won: "He sits in the grass and watches his arch fall down. “I would have been on that,” he says after a while. He gives you the sack. The stones in it are only broken pieces now, and you can't put them back." },
      { type: "choose", at: "great_stair", go: "Go up the Great Stair and look", title: "The top of the stairs", prop: "gate_forge",
        text: [`There is no wind up here, and there are no birds. The top of the pyramid is a pile of big square stones with grass on them. There are letters carved in the stones, and empty places between the letters.

You put your hand on one. It is warm.

Then it goes up, about a metre, and slowly down again. A little earth falls. It goes up, and it goes down.

You aren't standing on the top of a pyramid. You are standing on somebody's back.

Very far below you, inside the hill, something says: “DIG?”`,
        `There is no wind at the top, and you realise that you haven't heard a bird for some time. The top of the pyramid is made of big square stones with grass between them. Some of them have words on them.

You put your hand on one, and it is warm.

Then it goes up, about one metre, and after a while it goes down again.

You are not standing on a pyramid. You are standing on somebody's back.

From very far below you, inside the hill, you hear one word, and it is a question. “DIG?”`,
          `There's no wind up here, and it dawns on you that you haven't heard a bird for some time. The summit is a heap of great square blocks with grass growing in the cracks. There's writing on them, with gaps in it.

You lay your hand on one. It's warm.

Then it rises, by about a yard, and after a while it sinks back. A bit of soil trickles down. Up it goes again, and down.

What you're standing on isn't the top of a pyramid. It's somebody's back.

And from a very long way beneath you, somewhere inside the hill, you hear a single word. It has a question mark on the end of it. “DIG?”`],
        question: "You know now who the orders were for. What do you do?",
        choices: [
          { text: "“Wait,” you say, as calmly as you can.", result: "The back stops moving. Everything is quiet. “HOW LONG?” asks the hill. You are already nine hundred steps further down when you hear it. Get ready, and come back when you feel strong enough." },
          { text: "Go down without a sound.", result: "One step, and then the next. You count them, although you aren't supposed to. Behind you the stones go up and down. At step nine hundred you begin to run. Get ready, and come back when you feel strong enough." },
        ] },
    ],
    reward: { xp: 275, shards: 13, items: ["potion", "aegis"], piece: "omek_staff", best: ["amulet"] },
  },

  // Solo toca cuando la última misión ha dejado algo pendiente en la pirámide.
  m09_5: {
    code: "M09-X", hunt: true, title: "The Next Order", kind: "Boss hunt", minutes: 15, after: ["m09_4"], bestAt: 9,
    about: "Go back to the Great Stair and stop the digging.",
    intro: [`Hunter,

There were two new holes in Omekutal this morning. One of them used to be a hill.

You know who is digging, and you know why. There is nothing to find out this time. Go from the dock to the Great Stair, and go up when you are ready.

If something was missing the last time, you can still look for it on the way. When you arrive, you will see a list of what helps you and what you don't have.

First, take potions. Then, take one more. Good luck.`,
      `Hunter,

There are two new holes in Omekutal this morning. Yesterday one of them was a hill.

You know who is digging and why she cannot stop, so this time there is nothing to investigate. Walk from the dock to the Great Stair, and go up when you feel ready.

If there was something that you didn't manage to do last time, you can still do it on the way. When you arrive, you will see a list of the things that will help you and the things that you don't have.

Take some potions with you, and good luck.`,
          `Hunter,

Two new holes in Omekutal this morning. One of them, until yesterday, was a hill.

You know who's digging, and you know why she can't stop, so there's nothing left to find out. Make your way from the dock to the Great Stair, and go up when you feel ready.

If there was anything you had to do without last time, it's still out there and worth a detour. When you arrive you'll see a list of what you have on your side and what you're missing.

First, pack your potions. Then pack one more. And good luck.`],
    steps: [{ type: "lair", at: "great_stair", go: "Go to the Great Stair and stop the digging" }],
    reward: { xp: 240, shards: 12, items: ["potion", "amulet"] },
  },
};

// Sucesos de los puntos de la selva. Acertar da el premio; fallar cuesta algo de vida.
export const OMEK_EVENTS = [
  { title: "A door in the grass", prop: "door", prize: { shards: 3 },
    text: ["There is a door in the grass, without a house. It says: “Knock twice. Wait. Then PULL.” You knock twice.",
      "A door is standing alone in the grass, with no building around it. There is a sign on it: “Knock twice, then wait. Do not push until you have pulled.” You knock twice.",
          "A door stands in the grass, with no building attached to it. There's a notice: “Knock twice, then wait. Do not push until you have pulled.” You knock twice."],
    question: "And now?",
    choices: [{ text: "You wait, and then you pull.", ok: true, result: "It opens. There is nothing behind it except three shards on the grass, and the feeling that you have been well brought up." },
      { text: "You push.", ok: false, result: "The door pushes back. It is much better at it than you are." },
      { text: "You knock again.", ok: false, result: "“TWICE!” shouts the door, and it opens very fast, in your direction." }] },
  { title: "Instructions for a banana", npc: "npc_nemmi", prize: { items: ["potion"] },
    text: ["A monkey has your lunch. A sign says: “If a monkey takes something, don't shout. Give it something less good. It can't count, but it can compare.”",
      "A monkey has stolen your lunch. There is a sign: “If a monkey takes something, do not shout. Offer it something worse. Monkeys cannot count, but they love to exchange things.”",
          "A monkey has made off with your lunch. Helpfully, there's a sign: “Should a monkey take anything, on no account shout. Offer it something worse. They can't count, but they do like to swap.”"],
    question: "What do you do?",
    choices: [{ text: "You offer it an old sock.", ok: true, result: "It looks at the lunch. It looks at the sock. It has never had a sock. It gives you your lunch, and somebody else's lunch, with a potion in it." },
      { text: "You shout.", ok: false, result: "The monkey shouts too. So do its friends, all sixty of them. Then the fruit begins to fall." },
      { text: "You offer it gold.", ok: false, result: "It bites the gold. It doesn't like it. It bites you, to compare." }] },
  { title: "The counting stair", npc: "npc_tamaq", prize: { items: ["scroll"] },
    text: ["A sign on some stairs says: “DO NOT COUNT.” You go up. At the top an old man asks: “How many were there?”",
      "There is a sign at the bottom of some stairs: “Do not count.” You climb them. At the top, an old man is sitting on a small chair. “Well?” he asks. “How many steps were there?”",
          "“Do not count,” says a sign at the foot of a flight of steps. You climb them. At the top there's an old man on a stool. “Well?” he asks. “How many was that?”"],
    question: "What do you say?",
    choices: [{ text: "“I don't know. The sign said not to count.”", ok: true, result: "He laughs until he has to hold his stool. “Thirty years I've been asking!” he says, and he gives you a scroll." },
      { text: "“Forty-two.”", ok: false, result: "The stairs hear you. They turn flat, all at once, and you go down much faster than you came up." },
      { text: "“Why? How many did you count?”", ok: false, result: "“I'm not allowed to count!” he says, very hurt. He throws the stool." }] },
  { title: "The lost tourist", npc: "npc_selwyn", prize: { shards: 3 },
    text: ["A man with a big hat is lost. “How do I get to the river?” he asks. You know the way: down the stairs, left at the big tree, then straight on.",
      "A man in an enormous hat is standing in a bush. “Excuse me, do you know the way to the river?” You do: down the steps, left at the big tree, and then straight on.",
          "A man in an enormous hat is standing in a bush. “I say, you don't happen to know the way to the river?” As it happens you do: down the steps, left at the big tree, and then straight on."],
    question: "What do you tell him?",
    choices: [{ text: "“Go down, turn left at the big tree, and go straight on.”", ok: true, result: "He repeats it twice, and then he goes the right way. You find three shards in the bush, still warm." },
      { text: "“Go down, turn left before you see the tree, and stop.”", ok: false, result: "He does exactly that. You hear him fall into something. You have to go and get him, and there are thorns." },
      { text: "“Follow me!”", ok: false, result: "He follows you. He follows you all afternoon, and he sings." }] },
];
