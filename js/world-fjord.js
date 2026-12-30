// Zona 5: The Fjord of Tallowmourn (sin DOM). El formato está explicado en world-data.js.
// Un texto puede ser una frase o dos versiones: [fácil (A1-B1), completa (B2-C2)]. Las opciones escritas de las charlas también: { easy, full }.

const SANNA = {
  name: "Sanna Rask, harbour master", sprite: "npc_sanna",
  persona: "Harbour master of Lampwick. Practical, short sentences, very worried because her brother Torben leads the lost group. Five hunters left for the glacier twelve days ago to measure how fast the ice is moving: Torben, Inga, Old Bram and the twins Lise and Lars. They have taken food for ten days, one tent and one lamp. Torben always leaves notes on the way, so that others can follow him; the first one must be at Kettle Springs. Nobody has heard from them since. She has not told the families that the food must be finished. She answers exactly what she is asked.",
};
const OSK = {
  name: "Osk Holm, oil seller", sprite: "npc_osk",
  persona: "Sells lamp oil at the Rendering Sheds. Fat coat, thin smile, loves a good argument about prices. Tonight is the longest night of the year, so he asks 9 rune shards for a can of oil that normally costs 2. The can is not full: it is about one quarter empty, and he knows it. He lowers the price only for a real reason, a clear offer or a customer who is ready to leave. He never gives it away for free.",
};
const ORLA = {
  name: "Orla Strand, lighthouse keeper", sprite: "npc_orla",
  persona: "Keeper of the Cold Beacon lighthouse for nineteen years. Proud, tired and exact. Two nights ago a ship ran onto the ice near the Whalebone Arches, and the harbour says her light was off. It was not: she lit it at five and stayed awake until morning. From ten o'clock thick fog lay between the lighthouse and the harbour, so nobody there could see it. She also saw a second light, low and yellow, on the beach at the Whalebone Arches. She has seen it many nights since October and thought it was fishermen. She answers exactly what she is asked.",
};
const KETIL = {
  name: "Ketil, the oldest of the clans", sprite: "npc_ketil",
  persona: "The oldest man in Cutrope Camp. Slow, polite and offended for forty years. His clan was thrown out of the harbour because his father said that the Telling Stone had started to answer. Nobody believed him. Before they left, his father copied the whole pact from the stone, and Ketil still has the copy. He only shows it to a person who tells him something true about their own life, who asks him politely, and who explains why they need it. The copy says that the village must tell its stories every winter, and that the one who listens must keep the sea open. The village has never broken the pact.",
};
const EDVIN = { name: "Edvin Storr, retired whaler", sprite: "npc_edvin" };
const BRENNA = { name: "A young woman in the snow", sprite: "npc_brenna" };
const JOREN = { name: "The sixth hunter", sprite: "npc_joren" };

// ---------------------------------------------------------------- semijefes y boss
export const DAGNA = { name: "Dagna Ropecutter", sprite: "boss_dagna", trait: "fierce" };
export const WICKEATER = { name: "The Wick-Eater", sprite: "boss_wickeater", trait: "leech" };
const HEARKEN = {
  name: "Old Hearken", sprite: "boss_hearken", hp: 330, atk: 26,
  phases: [{ at: 1, shell: 0.55 }, { at: 0.67, flood: 0.08, text: "It opens its chest, and hundreds of voices come out at the same time. They have all lived, and they all want to tell you about it.", dry: "It opens its chest, and hundreds of voices come out at the same time. You think of your own story, the one that you told the stone, and you don't get lost among them." }, { at: 0.34 }],
  floodText: "The voices fill your head, and for a moment you forget which life is yours", stunText: "“I have met you,” says somebody behind it. It turns round to listen.",
  rage: { at: 0.34, topics: [], text: "The little lights in its chest go out, one after another. “I have heard everything,” it says, and now the voice is its own. “I have never done anything.”" },
  finishers: ["the present perfect (I have seen, she has gone)", "“since” or “for”", "“already”, “yet” or “never”"],
  mood: { brenna: { open: { hp: 0.9 }, closed: { atk: 0.9 } } },
};

const FOES = {
  axeman: ["Cutrope Axeman", "cutrope_axeman", "fierce"], poacher: ["Ivory Poacher", "ivory_poacher"], draugr: ["Draugr", "draugr", "armoured"], troll: ["Snow Troll", "snow_troll", "tough"],
  candle: ["Corpse Candle", "corpse_candle", "leech"], wolf: ["Winter Wolf", "winter_wolf", "fierce"], giant: ["Young Frost Giant", "frost_giant", "tough"], drake: ["Rime Drake", "rime_drake", "fierce"],
  bear: ["White Cave Bear", "cave_bear", "tough"], wendigo: ["Wendigo", "wendigo", "leech"],
};
const { axeman, poacher, draugr, troll, candle, wolf, giant, drake, bear, wendigo } = FOES;

export const FJORD = {
  name: "The Fjord of Tallowmourn", dungeon: "vault", level: 5, map: "img/world-fjord.png", theme: "vault", start: "lampwick_harbour",
  intro: "Black water under blue ice, and small yellow lamps. For three hundred winters the sea here has never closed. This year it has, two months early, and everybody thinks that it is somebody else's fault.",
  points: {
    lampwick_harbour: { name: "Lampwick Harbour", icon: "ui_home", x: 50, y: 87, text: "Two ships are stuck in the ice, and all the lamps are lit at midday. People talk quietly here, as if somebody were asleep.",
      later: [["pact", "renew", "The ships have gone out again. Every winter they go up to the stone, and now they take a chair, because the stories have become longer."], ["pact", "end", "The ships have gone out again. The people of Lampwick keep their stories for themselves now, and for the tavern."]] },
    rendering_sheds: { name: "The Rendering Sheds", icon: "shop", x: 88.5, y: 89, daily: true, foes: [poacher, troll], text: "Here they make oil for the lamps from whale fat. You smell the place long before you see it." },
    cold_beacon: { name: "Cold Beacon", icon: "lantern", x: 10, y: 80.5, daily: true, foes: [candle, wolf], text: "The lighthouse at the end of the land. The door is open, and the stairs are very clean." },
    whalebone_arches: { name: "Whalebone Arches", icon: "ui_mistakes", x: 88.5, y: 62, daily: true, foes: [draugr, axeman], text: "A grey beach with the ribs of a whale on it, as high as a church. The sea leaves wood here, and other things." },
    frozen_wreck: { name: "Wreck of the Patient Anna", icon: "ui_mistakes", x: 12.5, y: 46, daily: true, foes: [draugr, drake], text: "An old ship that the ice caught many years ago and never gave back." },
    kettle_springs: { name: "Kettle Springs", icon: "ui_mistakes", x: 49.5, y: 45, daily: true, foes: [troll, bear], text: "Four round pools of hot water in the middle of the ice. Travellers stop here to feel their feet again." },
    last_stove: { name: "Last Stove Refuge", icon: "door", x: 88.5, y: 44, daily: true, foes: [candle, giant], text: "A wooden cabin with a stove. After this one there are no more." },
    cutrope_camp: { name: "Cutrope Camp", icon: "ui_talk", x: 12.5, y: 18, daily: true, foes: [axeman, wendigo], text: "The tents of the clans that the harbour threw out. They cut their ropes that day, and they have kept the ends.",
      later: [["brenna", "open", "The tents of the clans. Somebody has put a lamp outside, and when you arrive they move to make room for you by the fire."]] },
    creaking_span: { name: "The Creaking Span", icon: "ui_mistakes", x: 81, y: 21, daily: true, foes: [wolf, axeman], text: "A bridge of natural ice over a very deep hole. It makes a noise at each step, like an old chair." },
    blue_gallery: { name: "The Blue Gallery", icon: "ui_mistakes", x: 90.5, y: 11, daily: true, foes: [poacher, bear], text: "A cave of blue ice. There are things inside the walls: a boot, a violin, a table with its dinner on it." },
    telling_stone: { name: "The Telling Stone", icon: "mural", x: 50, y: 16.5, daily: true, foes: [wendigo], text: "A tall stone on a hill. Every winter the village comes here and tells it what they have done that year." },
    glacier_mouth: { name: "Glacier Mouth", icon: "trap", over: "shrine", x: 30.5, y: 7, lair: true, text: "The front of the glacier. It has come a little nearer every night since October.",
      later: [["pact", "renew", "The front of the glacier. From inside, very slowly, a deep voice is telling the sea about a bird that it has seen."], ["pact", "end", "The front of the glacier. It has gone back a mile, and it is only ice now."]] },
    fjord_fork: { name: "The Post with Two Lamps", x: 76.5, y: 83, fork: true, text: "A post with a lamp on each side. One is for the people who go up, and the other is for the people who haven't come back." },
  },
  // Caminos: [de, a, puntos pequeños entre medias, trazado en píxeles del mapa de 384x512]. tools/paint_roads.py pinta los que no venían en el dibujo.
  roads: [
    ["lampwick_harbour", "fjord_fork", 0, [[206, 472], [246, 478], [278, 456]]], ["fjord_fork", "rendering_sheds", 0], ["fjord_fork", "whalebone_arches", 1, [[324, 388], [338, 354]]],
    ["whalebone_arches", "last_stove", 0, [[312, 284]]], ["last_stove", "creaking_span", 1, [[364, 188], [364, 142]]], ["creaking_span", "blue_gallery", 0], ["creaking_span", "telling_stone", 1, [[262, 92]]],
    ["telling_stone", "cutrope_camp", 1, [[130, 88], [90, 104]]], ["telling_stone", "glacier_mouth", 0], ["cutrope_camp", "frozen_wreck", 1, [[38, 142], [50, 184]]],
    ["frozen_wreck", "cold_beacon", 1, [[26, 300], [28, 352]]], ["lampwick_harbour", "cold_beacon", 1, [[112, 432]]], ["kettle_springs", "whalebone_arches", 1, [[236, 288], [290, 318]]], ["kettle_springs", "frozen_wreck", 1, [[118, 244]]],
  ],
  quests: ["m05_1", "m05_2", "m05_3", "m05_4", "m05_5"],
  elites: [
    { ...DAGNA, at: "creaking_span", text: "A woman with an axe in each hand is sitting in the middle of the bridge. She is Dagna Ropecutter, captain of the clans, and she has decided that the bridge is hers. You can go back and wait until she gets cold, or you can ask her to move." },
    { ...WICKEATER, at: "last_stove", text: "The lamp outside the refuge goes out. Then the one on your belt. Something with horns is breathing in the dark: the Wick-Eater, which eats light. You can stand still until it goes away, or you can strike a match." },
  ],
  lair: { at: "glacier_mouth", after: "m05_4", foe: HEARKEN, power: 1.3, go: "Go into the glacier",
    pending: "The sea is still closed, at",
    text: "Inside the glacier it is blue and completely quiet. Then somebody says your name, with the voice of a person whom you met in the harbour.",
    warning: "This fight is much harder than anything else in the fjord, and almost nobody wins the first time. If you fall, you wake up in Vell.",
    prep: {
      oil: { effect: "shell", at: "rendering_sheds", yes: "You have a can of whale oil that burns even on ice: its frozen skin won't protect it.", no: "Its skin is ice, a metre thick. At the Rendering Sheds they sell an oil that burns on ice.", again: "Ask for the oil again", text: "Osk Holm still has some of the good oil. He keeps it for people who know what they are talking about, so he has a few questions.", won: "“You have studied,” says Osk, a little sad. He gives you the can, and it is full.", lost: "“Come back when you know the difference between oil and soup,” says Osk." },
      story: { effect: "flood", at: "telling_stone", yes: "You have told the stone something that only you have lived. When it speaks with all its voices, you will remember which one is yours.", no: "You haven't told the stone a story of your own. Without one, its voices will confuse you.", again: "Tell the stone something about your life", text: "You put your hand on the cold stone. It wants something true, and it wants it said well.", won: "The stone is warm for a moment, like a cup. It has listened.", lost: "The stone stays cold. You have started three stories, and you haven't finished any." },
      joren: { effect: "stun", when: ["joren", "teach"], yes: "Joren is waiting outside. He has something to say to it, and when it gets angry he will say it, so it will lose a blow each time.", no: "Nobody else has anything to say to it. There is nothing to be done about that now." },
      friends: { when: ["brenna", "open"], yes: "Brenna and the clans have made fires all round the glacier for three nights: it is weaker.", no: "The clans haven't come. But the three travellers from the refuge have given you their thickest coats, so it hits you less hard." },
    },
    end: { save: "pact", npc: { name: "Old Hearken", sprite: "boss_hearken" },
      text: [`The giant sits down. In its chest there are hundreds of small lights: one for each story that it has heard.

“You people never broke the pact,” it says. “I did. You told me about weddings, and dogs, and fishing. For three hundred winters I have listened. I know what bread tastes like, but I have never eaten it. So I closed the sea. I wanted you to stay, and to go on talking.”

It looks at its big, empty hands. “I will open it. But what happens next winter?”`,
      `The giant slowly sits down. Inside its open chest there are hundreds of tiny lights, one for every story that it has ever heard.

“You didn't break the promise,” it says. “I did. Every winter you came and told me about your weddings, your dogs and the fish that you had caught, and I listened for three hundred years. I can tell you what bread tastes like, but I have never eaten any. So I closed the sea. I thought that if nobody could leave, nobody would ever stop talking to me.”

It looks at its enormous empty hands. “I will open the sea again. But what is going to happen next winter?”`,
          `The giant lowers itself to the ground. In its open chest there are hundreds of tiny lights, one for every story it has ever been told.

“It was never you that broke the pact,” it says. “It was me. You came up here with your weddings and your dogs and the size of your fish, and I listened. Three hundred winters I've listened. I could tell you what bread tastes like, and I've never had a bite of it. So I shut the sea. I thought that if nobody could leave, nobody would ever stop talking.”

It turns over its enormous, empty hands. “I'll open it again. But what's to happen next winter?”`],
      question: "What do you say to it?",
      choices: [
        { id: "renew", text: "“We'll come back. But you have to tell a story too.”", result: "“I haven't got one,” it says. “You have fought a stranger today,” you answer. It thinks about it for a long time, and then it starts to laugh, and the whole glacier moves. When you walk down to the harbour, the ice is already breaking behind you, with a noise like applause.", gift: { shards: 6, items: ["amulet"] } },
        { id: "end", text: "“No more pact. Open the sea, and give the stories back.”", result: "It opens its hands. The small lights fly out over the fjord, and each one finds its house. That night, old people in Lampwick remember things that they had lost years ago. In the morning the sea is open, and the stone on the hill is only a stone.", gift: { shards: 11 } },
      ] },
  },
};

export const FJORD_QUESTS = {
  m05_1: {
    code: "M05-1", bestAt: 6, title: "Five Went North", kind: "Lost expedition", minutes: 14,
    about: "Follow the notes of the hunters who went to the glacier, and bring them home.",
    intro: [`Hunter,

Today you are going north, to the Fjord of Tallowmourn. Take a warm coat.

The sea there has frozen two months too early. Twelve days ago five hunters left the harbour. They wanted to go up to the glacier and measure how fast the ice is moving. They had food for ten days. They haven't come back.

Their leader always leaves notes on the way, so that other people can follow him. That is good news for you: find the notes, read them well, and you will find the hunters.

Speak first to Sanna Rask, the harbour master, in Lampwick Harbour. Ask her who went, when they left and what they took with them.`,
      `Hunter,

Today you are going north, to the Fjord of Tallowmourn. A fjord is a long, narrow piece of sea between mountains, and this one is very cold, so wear warm clothes.

The sea there has frozen two months earlier than usual, and nobody knows why. Twelve days ago five hunters left the harbour to find out how fast the glacier, the great river of ice, is moving. They took enough food for ten days, and nobody has heard from them since.

Luckily, their leader is a careful man, and he leaves a note in every place where he stops, so that other people can follow. Find the notes and read them carefully.

Start with Sanna Rask, who is in charge of Lampwick Harbour. Ask her who went, when they left and what they took with them.`,
          `Hunter,

You're heading north today, to the Fjord of Tallowmourn, so wrap up warm.

The sea up there has frozen over two months ahead of time, and nobody can say why. Twelve days ago five hunters set out from the harbour to find out how fast the glacier is moving. They took enough food for ten days. There's been no sign of them since.

The one thing in your favour is that their leader is a careful man, and leaves a note wherever he stops so that others can follow. Find the notes, read them attentively, and they ought to take you straight to him.

Start with Sanna Rask, who runs Lampwick Harbour. You'll want to know who went, when they left, and what they had with them.`],
    steps: [
      { type: "talk", at: "lampwick_harbour", npc: SANNA, go: "Speak to Sanna Rask in Lampwick Harbour",
        scene: "On the pier of Lampwick Harbour, next to two ships that are stuck in the ice. The player has come to look for the lost hunters and has to ask about them.",
        open: ["“You're the hunter,” says Sanna. “Good. Ask what you need. I've got a lamp to light, and then another forty.”",
          "“So you are the hunter,” says Sanna, while she keeps walking. “Good. Ask me anything that you need to know, but walk with me, because I have forty lamps to light before it gets dark.”",
          "“So you're the hunter,” says Sanna, without stopping. “Good. Ask me whatever you need to, only walk with me. I've forty lamps to see to before it gets dark, and it's always dark.”"],
        goals: [
          { id: "who", text: "Ask who went to the glacier", rule: "The player has asked who went, how many they were or who their leader is." },
          { id: "when", text: "Ask how long they have been away", rule: "The player has asked when they left or how long they have been gone." },
          { id: "took", text: "Ask what they have taken with them", rule: "The player has asked what they took, how much food or which equipment they had, or whether they left any signs." },
        ],
        script: [
          { say: ["“What do you want to know first?”", "“Well? Where should I begin?”",
          "“Well? Where shall I start?”"], options: {
            easy: [
              { text: "“Who has gone to the glacier?”", ok: true, why: "“Who” is the subject, and the present perfect shows that they are still away." },
              { text: "“Who have gone to the glacier?”", ok: false, why: "“Who” as a subject takes a singular verb: “Who has gone…?”" },
              { text: "“Who has went to the glacier?”", ok: false, why: "The participle of “go” is “gone”: “Who has gone…?”" }],
            mid: [
              { text: "“Who has gone to the glacier with your brother?”", ok: true, why: "“Who has gone?” uses the present perfect because they have not come back." },
              { text: "“Who has been to the glacier with your brother?”", ok: false, why: "“Has been” means that they went and came back. They are still there." },
              { text: "“Who have went to the glacier with your brother?”", ok: false, why: "With “who” we usually say “has gone”." }],
            full: [
              { text: "“How many of them are there, and who's in charge?”", ok: true, why: "“How many of them”, and “be in charge”: to be the leader." },
              { text: "“How many are they, and who has the charge?”", ok: false, why: "“¿Cuántos son?” is “How many of them are there?” And the leader is “in charge”." },
              { text: "“How many people have went up there?”", ok: false, why: "The participle of “go” is “gone”: “How many people have gone up there?”" }] } },
          { say: ["“Five. My brother Torben, he's the leader. Inga, Old Bram, and the twins, Lise and Lars.”", "“Five people. My brother Torben is the leader. The others are Inga, Old Bram and the twins, Lise and Lars. There are five of them, and I count them every night.”",
          "“Five. My brother Torben's leading them. Then there's Inga, Old Bram, and the twins, Lise and Lars. Five, and I've counted them every night.”"], options: {
            easy: [
              { text: "“How long have they been away?”", ok: true, why: "“How long” + present perfect: it began in the past, and it hasn't finished." },
              { text: "“How long are they away?”", ok: false, why: "It began in the past and it continues: “How long have they been away?”" },
              { text: "“How long time have they been away?”", ok: false, why: "“How long” already means time: “How long have they been away?”" }],
            mid: [
              { text: "“How long has it been since you heard from them?”", ok: true, why: "“How long has it been since…?” asks about time until now." },
              { text: "“How long is it since you have heard from them?”", ok: false, why: "After “since” we use the past simple: “you heard”." },
              { text: "“How long has it been that you don't hear from them?”", ok: false, why: "Use “since” + past simple." }],
            full: [
              { text: "“And how long is it since you last heard from them?”", ok: true, why: "“How long is it since” + past simple. “Hear from” somebody: to get news." },
              { text: "“And how long is it that you don't hear of them?”", ok: false, why: "Say “How long is it since you last heard from them?”" },
              { text: "“And since when haven't you heard from them last time?”", ok: false, why: "Too many times at once: “When did you last hear from them?”" }] } },
          { say: ["“Twelve days. They left on the first of the month.”", "“Twelve days. They left on the first day of the month, early in the morning, when it was still dark.”",
          "“Twelve days. They set off on the first, before it was light, not that that means much here.”"], options: {
            easy: [
              { text: "“Have they taken enough food?”", ok: true, why: "“Enough” goes before the noun: “enough food”." },
              { text: "“Have they took enough food?”", ok: false, why: "The participle of “take” is “taken”." },
              { text: "“Have they taken food enough for long time?”", ok: false, why: "“Enough food”, and “for a long time”, with the article." }],
            mid: [
              { text: "“Did they leave anything behind that we can follow?”", ok: true, why: "“Anything that we can follow” describes something useful to find." },
              { text: "“Did they left anything behind that we can follow?”", ok: false, why: "After “did” we use the basic verb: “leave”." },
              { text: "“Did they leave anything behind what we can follow?”", ok: false, why: "After “anything” we use “that”." }],
            full: [
              { text: "“What would they have left behind for us to follow?”", ok: true, why: "“Would have left”: what they probably did. “For us to follow”: so that we can." },
              { text: "“What would they have leave behind for we follow?”", ok: false, why: "“Would have left”, and “for us to follow”." },
              { text: "“Did they let any sign behind?”", ok: false, why: "“Dejar atrás” is “leave behind”: “Did they leave any signs behind?”" }] } },
        ],
        end: ["“Food for ten days, one tent and one lamp,” says Sanna. “Yes, I can count. I haven't told the families yet. Torben always leaves notes. He has never forgotten. The first one must be at Kettle Springs.”",
          "“They have food for ten days, one tent and one lamp,” says Sanna. “Yes, I can count too, but I haven't told the families. Torben always leaves a note where he stops. The first one should be at Kettle Springs, the pools of hot water.”",
          "“Ten days' food, one tent, one lamp,” says Sanna. “And yes, I can do the sum as well as you can. I've not told the families. Torben leaves a note at every stop, he's never once forgotten. The first ought to be at Kettle Springs.”"],
        fail: "“I don't understand,” says Sanna. “My brother is out there. Ask me something that helps.”" },
      { type: "read", at: "kettle_springs", title: "The first note", prop: "ui_read", go: "Look for the first note at Kettle Springs",
        text: [`There is a piece of paper under a stone, next to the hot water:

“DAY 2. We have crossed the ice without problems. We have eaten twice today, because Inga has caught a fish. The five of us have slept in the tent. Lars hasn't lost his gloves yet. The twins are already bored. Tomorrow: the refuge. TORBEN.”`,
        `You find a folded piece of paper under a stone, next to the hot water:

“Day 2. We crossed the ice without any trouble. We have eaten twice today, because Inga caught a strange fish. All five of us are sleeping in one tent, and we are warm. Lars hasn't lost his gloves yet, which is surprising. The twins have already asked me when we are going home. Tomorrow we will go on to the refuge. Torben.”`,
          `Under a stone at the edge of the hot water there is a folded piece of paper:

“Day 2. Crossed the ice without any trouble. We've eaten twice today, Inga having caught a fish that none of us recognised. All five of us in the one tent, and warm enough. Lars has yet to lose his gloves, which must be some sort of record. The twins have already asked me when we're going home. On to the refuge tomorrow. Torben.”`],
        question: "What do you know about Lars?",
        choices: [
          { text: "He still has his gloves.", ok: true, result: "“Not yet”: it hasn't happened, but Torben is waiting for it. On day 2 everything was fine: five people, one tent, a strange fish. You put the note in your pocket and go on to the refuge." },
          { text: "He has lost his gloves.", ok: false, result: "“He hasn't lost his gloves yet”: he still has them. On day 2 everything was fine: five people, one tent, a strange fish. You put the note in your pocket and go on to the refuge." },
          { text: "He has caught a fish.", ok: false, result: "That was Inga. Lars still has his gloves, and Torben thinks that this is news. On day 2 everything was fine: five people, one tent. You put the note in your pocket and go on to the refuge." },
        ] },
      { type: "fight", at: "last_stove", foes: [candle], go: "Go on to Last Stove Refuge", text: "There is a small blue light in the window of the refuge. You think: somebody is at home. Then the light comes out through the wall. In the north they say that it burns where somebody is going to die, and it has stopped in front of you.", won: "The blue light goes out, with a sound like somebody who is disappointed. The refuge is empty, but the stove is still a little warm. On the wall somebody has cut an arrow: to the bridge." },
      { type: "read", at: "creaking_span", title: "The second note", prop: "ui_read", go: "Find the next note at the Creaking Span",
        text: [`The next note is in a crack in the ice, at the beginning of the bridge:

“DAY 6. We have had bad weather for three days. The six of us have slept very well. We have crossed the ice without problems. Nobody has been cold. We have never been cold. I have counted the group twice and everybody is here. TORBEN.”

You read it again. Then you read the first note again.`,
        `Somebody has pushed the next note into a hole in the ice, where the bridge begins:

“Day 6. It has been snowing for three days. However, the six of us have been sleeping very well. We crossed the ice without any trouble. Nobody has complained about the cold. I don't think that any of us has ever been cold. I have counted everybody twice, and nobody is missing. Torben.”

You read it again. Then you take out the first note and read that one again too.`,
          `The next one has been pushed into a crack in the ice where the bridge begins:

“Day 6. Snow for three days without a break. All the same, the six of us have been sleeping like children. Crossed the ice without any trouble. Nobody has complained of the cold. I don't believe any of us has ever been cold. I've counted heads twice, and nobody's missing. Torben.”

You read it a second time. Then you take out the first note and read that again too.`],
        question: "What is wrong with this note?",
        choices: [
          { text: "Five people left, and now there are six.", ok: true, result: "Nobody is missing. There is one too many. And one sentence is exactly the same as in the first note, as if somebody had learnt it by heart. You cross the bridge a little faster than you had planned." },
          { text: "They have lost somebody.", ok: false, result: "It is the opposite: five left, and now they are six! There is one too many. And one sentence is exactly the same as in the first note, as if somebody had learnt it by heart. You cross the bridge a little faster than you had planned." },
          { text: "They have finished their food.", ok: false, result: "Perhaps, but the note doesn't say so. Count the people: five left, and now they are six. And one sentence is exactly the same as in the first note. You cross the bridge a little faster than you had planned." },
        ] },
      { type: "fight", at: "blue_gallery", foes: [bear], go: "Look for the hunters in the Blue Gallery", text: "There is lamplight deep inside the cave. Between you and the light there is an old white bear, with pieces of broken harpoons in its back. It has been awake all winter, and it is in no mood for visitors.", won: "The bear goes past you and out into the snow, looking for a quieter cave. Around the lamp, six people are sitting in a circle. They are thin and cold, and very happy to see you. All six of them." },
      { type: "read", at: "blue_gallery", title: "Six hunters", prop: "lantern", go: "Find out who the sixth hunter is",
        text: [`They all say that they have known each other for years. You ask each of them: “What have you done on this trip?”

TORBEN: “I've written the notes. And I've been worried.”
INGA: “I've caught two fish. The first one was horrible.”
OLD BRAM: “My knees have hurt since the springs.”
LISE: “I've carried Lars's bag, because he has lost his gloves.”
LARS: “I have lost my gloves!”
JOREN: “We have crossed the ice without problems. We have eaten twice today.”`,
        `All of them say that they have known each other for years. So you go round the circle and ask each one the same question: what have you done on this trip?

“I have written the notes,” says Torben, “and I haven't slept.”
“I have caught two fish,” says Inga. “We don't talk about the first one.”
“My knees have been hurting since the hot springs,” says Old Bram.
“I have been carrying Lars's bag,” says Lise, “since he lost his gloves.”
“I haven't lost them. I just don't know where they are,” says Lars.
“We have crossed the ice without any trouble,” says a man called Joren, with a warm smile. “We have eaten twice today.”`,
          `Every one of them swears that they've all known each other for years. So you go round the circle and ask each of them the same thing: what have you actually done on this trip?

“Written the notes,” says Torben, “and lain awake.”
“Caught two fish,” says Inga. “We don't talk about the first.”
“My knees have been killing me ever since the springs,” says Old Bram.
“I've been carrying Lars's bag,” says Lise, “ever since he lost his gloves.”
“They've not been lost, they've been mislaid,” says Lars.
“We have crossed the ice without any trouble,” says Joren, smiling warmly. “We have eaten twice today.”`],
        question: "Which of them didn't leave the harbour with the others?",
        choices: [
          { text: "Joren.", ok: true, result: "Sanna never said his name. And he hasn't told you anything of his own: his words come from the notes, one by one. You take his hand. It is snow, inside a lost glove. He looks at it, and he is more surprised than you are." },
          { text: "Old Bram.", ok: false, result: "Sanna told you about Old Bram. She never said the name Joren. And Joren's words aren't his own: they come from the notes. You take his hand. It is snow, inside a lost glove. He looks at it, and he is more surprised than you are." },
          { text: "Lise.", ok: false, result: "Lise is one of the twins. But Sanna never said the name Joren, and his words aren't his own: they come from the notes. You take his hand. It is snow, inside a lost glove. He looks at it, and he is more surprised than you are." },
        ] },
      { type: "choose", at: "blue_gallery", save: "joren", go: "Decide what to do about Joren", npc: JOREN,
        text: [`Joren is made of snow and lost clothes. He didn't know it.

“I heard them talking in the tent,” he says. “It sounded so warm. I only wanted to be there too.” He looks at the others. “Haven't I been a good friend?”

The hunters say nothing. While he is near them, they forget the cold, and that is dangerous: they haven't noticed that their feet are freezing. But he hasn't hurt anybody.

“I don't have any stories,” says Joren. “I have only heard yours.”`,
        `Joren is only snow inside clothes that other people have lost, and until now nobody had told him.

“I heard them talking in the tent,” he says. “It sounded so warm in there. I only wanted to be one of them.” He looks at the others. “I have been good company, haven't I?”

Nobody looks at him. The problem is that while he is with them, the hunters forget that they are cold, and people who forget the cold here can die. However, he has never wanted to hurt them.

“I don't have any stories of my own,” he says quietly. “I have only had yours.”`,
          `Joren is nothing but snow in other people's lost clothing, and until this moment nobody had told him.

“I could hear them in the tent,” he says. “It sounded so warm in there. All I wanted was to be one of them.” He looks round the circle. “I've been good company, haven't I?”

Nobody meets his eye. The trouble is that as long as he's around, they forget that they're cold, and people who forget that up here lose their toes, and then the rest. Then again, he hasn't done them any harm. Not on purpose.

“I haven't got any stories,” he says quietly. “I've only ever had yours.”`],
        question: "What do you do?",
        choices: [
          { id: "cold", text: "Send him away. The hunters must go home now.", result: "He nods, gives Lars his gloves back, and walks out into the snow until you can't tell which part is him. Suddenly the hunters feel how cold they are, and they walk fast. They are home by night. Nobody talks on the way.", gift: { shards: 4 } },
          { id: "teach", text: "Teach him to tell a story of his own.", result: "“What have you done today?” you ask him. It takes him a long time. “I have… met you,” he says. It is true, and nobody has ever said it before. He stands up a little straighter. The hunters go home, and Joren stays at the refuge, to keep the stove warm for others and to practise.", gift: { items: ["scroll"] } },
        ] },
    ],
    epilogueOn: "joren",
    epilogue: { cold: "Five hunters are home, and Sanna has counted them three times. They still leave an empty place when they sit down, and they can't say why.", teach: "Five hunters are home, and Sanna has counted them three times. In the refuge, a man of snow tells every visitor the same story. It is a very short one, and it is his." },
    reward: { xp: 115, shards: 4, items: ["potion", "scroll"], piece: "fjord_compass", best: ["aegis"] },
  },

  m05_2: {
    code: "M05-2", bestAt: 5, title: "One Lamp Till Morning", kind: "Survival", minutes: 14,
    about: "Take oil to Last Stove Refuge and keep the three travellers there alive until the morning.",
    intro: [`Hunter,

Tonight is the longest night of the year. In the Fjord of Tallowmourn that is not a poem: it is a problem.

Three travellers are in Last Stove Refuge, high above the sea. They can't come down, because it is too cold and too dark. They have a stove, a lamp, and almost no oil. Without oil they won't see the morning.

You have to buy oil and take it to them. The man who sells it is called Osk Holm, and you will find him at the Rendering Sheds. He knows what night it is, so be ready to discuss the price.

Then go up to the refuge and stay with them. Two things are important: nobody must fall asleep, and the lamp must not go out. People there say that something comes when it is dark.`,
      `Hunter,

Tonight is the longest night of the year, and in the Fjord of Tallowmourn that is a real problem.

Three travellers are in a small cabin called Last Stove Refuge, high above the harbour, and it is too cold to bring them down. They have a stove and a lamp, but almost nothing to burn in them. If nobody helps them, they will die before the morning.

They need oil, and the man who sells it is Osk Holm, at the Rendering Sheds. He knows what night it is, so he will probably ask for much more money than usual.

When you have the oil, go up to the cabin and stay with them all night. Nobody must fall asleep, and the lamp must not go out. People say that something comes when it is very dark.`,
          `Hunter,

Tonight is the longest night of the year. Up in the Fjord of Tallowmourn that isn't poetry, it's a practical difficulty.

Three travellers have been caught out at Last Stove Refuge, well above the harbour, and there's no getting them down in this cold. They have a stove and a lamp, and next to nothing to burn in either. As things stand, they won't live to see it get light.

What they need is oil, and the man who sells it is Osk Holm, at the Rendering Sheds. He's perfectly aware of the date, so expect him to have adjusted his prices.

Once you have it, get up there and sit the night out with them. Whatever happens, nobody is to nod off and the lamp is not to go out. The locals say that something comes when it's properly dark. They may be exaggerating. I shouldn't count on it.`],
    steps: [
      { type: "talk", at: "rendering_sheds", npc: OSK, go: "Buy oil from Osk Holm at the Rendering Sheds", price: 9, lowest: 3,
        scene: "In a shed full of oil barrels, on the longest night of the year. The player needs a can of lamp oil for three people who are in danger. The asking price is 9 rune shards, and it normally costs 2. The can is one quarter empty.",
        open: ["“Oil? Tonight?” says Osk Holm, and he smiles. “Of course! I have one can left. Nine shards.” Behind him there are about two hundred cans.",
          "“You want oil tonight, of all nights?” says Osk Holm, the oil seller, and his smile gets bigger. “You are lucky. I only have one can left, and it costs nine shards.” Behind him there are about two hundred cans.",
          "“Oil, is it? Tonight of all nights?” says Osk Holm, and his smile gets a little wider. “You're in luck. I've just the one can left. Nine shards.” There are about two hundred behind him."],
        goals: [
          { id: "flaw", text: "Say what is wrong with the can or the price", rule: "The player has said that the can isn't full, that there are many more, that it normally costs less, or given another reason why the price is too high." },
          { id: "offer", text: "Make a clear offer", rule: "The player has proposed a specific price or a specific exchange." },
          { id: "walk", text: "Be ready to leave, politely", rule: "The player has politely shown that they may leave, buy it from somebody else, or tell others about his prices." },
        ],
        script: [
          { say: "“Nine shards! You won't find a better can in the whole fjord.”", options: [
            { text: "“It has always cost two. What has changed?”", ok: true, why: "The present perfect connects the past with now: always two, until today. A very good question." },
            { text: "“It always has costed two.”", ok: false, why: "“Cost” doesn't change: cost, cost, cost. And “always” goes after “has”: “It has always cost two.”" },
            { text: "“Nine is too much expensive.”", ok: false, why: "“Too expensive”, without “much”. “Too much” goes with nouns: “too much money”." }] },
          { say: "“The night has changed! Look how long it is. All right, six. How much have you got?”", price: 6, no: "“It is a very long night. {price} shards. How much have you got?”", options: [
            { text: "“I'll give you three. The can isn't even full.”", ok: true, why: "A clear offer, and a reason. “Not even” makes it stronger: that is the least it should be." },
            { text: "“I give you three. The can isn't full even.”", ok: false, why: "For an offer, “I'll give you”. And “even” goes before the adjective: “isn't even full”." },
            { text: "“I have got nothing decided yet.”", ok: false, why: "“I haven't decided anything yet.” And he is waiting for a number!" }] },
          { say: "“It has… evaporated. Five.”", price: 5, no: "“Oil gets smaller in the cold. {price} shards.”", options: [
            { text: "“Then I'll tell the harbour what you've asked for it tonight.”", ok: true, why: "“I'll” for a decision now, and “what you've asked for it”: in an indirect question, normal order. He has to live here." },
            { text: "“Then I'll tell to the harbour what have you asked.”", ok: false, why: "“Tell” takes no “to”: “tell the harbour”. And no question order: “what you've asked for it”." },
            { text: "“Then take the nine shards, please.”", ok: false, why: "He had already come down to five! Try telling him what the neighbours will think." }] },
        ],
        close: { say: "“The whole harbour? My mother lives there! Three shards. And you've never seen me.”", price: 3, no: "“{price} shards. And you've never seen me.”" },
        end: ["He fills the can to the top while you are looking at him. “I've always been a generous man,” says Osk. Now you need dry wood for the stove. The sea leaves it at the Whalebone Arches.",
          "While you watch him, he fills the can to the top. “I have always been too generous,” says Osk. Now you only need wood for the stove. The sea often leaves dry wood on the beach at the Whalebone Arches, which is on your way.",
          "Under your eye he fills the can right up to the brim. “I've always been generous to a fault,” says Osk. That leaves the stove. The sea throws up dry wood at the Whalebone Arches, and it's on your way."],
        fail: "“Nine shards,” says Osk, and he looks at the sky. “It's getting dark. It has been getting dark since lunch.”" },
      { type: "fight", at: "whalebone_arches", foes: [draugr], go: "Collect dry wood at the Whalebone Arches", text: "There is plenty of wood under the big ribs: old doors, old oars, half a boat. You pull at the boat. Somebody inside pulls back. He is blue, he is wearing a very old helmet, and this has been his grave for eight hundred years.", won: "The dead man lies down in half a boat and folds his arms. You leave him the oar and take the doors. The sun, which has been up for almost two hours, goes down." },
      { type: "read", at: "last_stove", title: "The rules of the refuge", prop: "ui_read", go: "Take the oil and the wood to Last Stove Refuge",
        text: [`The three travellers are alive: a teacher, a fisherman and a boy. There is an old paper on the door:

RULES FOR THE LONGEST NIGHT
1. Don't sleep. Nobody has ever slept here tonight and woken up.
2. The stove keeps you warm. The lamp keeps the other thing away.
3. It hasn't got eyes. It finds you because it smells the burning lamp.
4. Don't fight it if you can hide. It has already eaten two bears.

The fisherman has read it eleven times. “I haven't slept since yesterday,” he says. “I feel great. I can see music.”`,
        `All three travellers are alive: a teacher, a fisherman and a boy of about ten. There is a very old paper on the inside of the door.

FOR THE LONGEST NIGHT
1. Don't fall asleep. People have slept here on this night, and they never woke up.
2. The stove is for you. The lamp is for the other thing.
3. The thing has no eyes, so it cannot see you. It follows the smell of fire.
4. If it cannot find you, that is much better. It has already eaten two bears.

The fisherman has not slept since yesterday. “I have never felt so good,” he says. “I can see music.”`,
          `They're all alive: a schoolteacher, a fisherman and a boy of about ten. On the inside of the door somebody has nailed a very old piece of paper.

FOR THE LONGEST NIGHT
1. Stay awake. People have fallen asleep here on this night. None of them has ever complained of it afterwards.
2. The stove is for you. The lamp is for the other thing.
3. It has no eyes, and has never needed any. What it follows is the smell of a naked flame.
4. If you can avoid being found, do. It has had two bears already.

The fisherman has been through it eleven times. “I've not slept since yesterday,” he tells you brightly. “Never felt better. I can see music.”`],
        question: "How does the thing outside find people?",
        choices: [
          { text: "It smells the lamp.", ok: true, result: "No eyes: it follows the smell of the flame. So a lamp keeps it at a distance, but it also tells it where you are. You put that at the back of your mind. For now, nobody must sleep." },
          { text: "It sees the light of the lamp.", ok: false, result: "It hasn't got eyes! It follows the smell of the flame. So a lamp keeps it at a distance, but it also tells it where you are. You put that at the back of your mind. For now, nobody must sleep." },
          { text: "It hears people talking.", ok: false, result: "The paper says nothing about noise. It follows the smell of the flame. So a lamp keeps it at a distance, but it also tells it where you are. You put that at the back of your mind. For now, nobody must sleep." },
        ] },
      { type: "trial", at: "last_stove", of: 4, need: 3, npc: { name: "The teacher", sprite: "npc_teacher" }, go: "Keep the travellers awake until midnight",
        text: "Nine o'clock. Ten. The boy's head is falling on to his chest. “I've had an idea,” says the teacher. “We'll do an exam.” The other two open their eyes at once, in horror. There are four questions. You need three good answers to keep the game going.",
        won: "The boy has learnt four things, and he is furious. The fisherman has asked if this will be in the final exam. It is midnight, and nobody is asleep. Then somebody knocks at the door.",
        lost: "“No, no, no,” says the teacher. She has completely woken up, and she is the only one. “Let's start again, with something easier.”" },
      { type: "choose", at: "last_stove", save: "brenna", go: "Answer the door at midnight", npc: BRENNA,
        text: [`“Please,” says a voice. “I've been outside since six.”

Through the window you can see a young woman with snow up to her knees. On her belt there is a piece of cut rope: she is from the clans that the harbour threw out.

“Don't open,” whispers the fisherman. “If we open, we lose the heat. And they've stolen from us. Everybody says so.”

“I know what is out here,” says the voice. “I can help you. But I can't feel my hands.”`,
        `“Please,” says a voice outside. “I have been out here since six o'clock.”

Through the ice on the window you can see a young woman who is standing in the snow. A piece of cut rope is hanging from her belt, which means that she belongs to the clans, the families that the harbour threw out many years ago.

“Don't open the door,” says the fisherman quietly. “We will lose the heat. And those people are all thieves.”

“I know what is out here,” says the voice. “I can tell you how to escape from it. But I can't feel my hands any more.”`,
          `“Please,” says a voice. “I've been out here since six.”

Through a hole in the frost you make out a young woman, up to her knees in snow. There's an end of cut rope hanging from her belt, which means that she's one of the clans, and that nobody from the harbour has said good morning to her in her life.

“Leave it shut,” hisses the fisherman. “We'll lose an hour's heat. And they're thieves, the lot of them, ask anybody.”

“I know what's out here with me,” says the voice, a good deal more quietly. “I can tell you how to deal with it. Only I've stopped being able to feel my hands.”`],
        question: "Do you open the door?",
        choices: [
          { id: "open", text: "Open it.", result: "Her name is Brenna. She drinks something hot, and then she takes a blanket and puts it over your lamp. It is dark, but it doesn't smell. “It has never learnt about blankets,” she says. Something very big walks around the cabin, stops, walks around it again, and goes away." },
          { id: "closed", text: "Keep it closed.", result: "“I understand,” says the voice, after a while, and that is worse than if she had shouted. You hear her go to the wood shed and close the door. Then you hear something else. It has smelled the lamp, and it is breathing under the window." },
        ] },
      { at: "last_stove", on: "brenna", by: {
        open: { skip: true },
        closed: { type: "fight", foes: [giant], go: "Defend the door of the refuge", text: "The first thing that comes through the door is the door. Behind it there is a young giant of ice, only four metres tall. He has smelled the oil too, and he hasn't eaten since last winter.", won: "The giant sits down in the snow and becomes part of it. Behind him, in the dark, something with horns has been watching. It turns round and goes away: you have made too much noise for it. You put the door back. It almost fits." },
      } },
      { type: "read", at: "cutrope_camp", title: "Morning", prop: "ui_read", go: "Take the message to Cutrope Camp in the morning",
        text: [`At ten o'clock there is a grey line in the sky. It is morning, and nobody has died.

In the wood shed or by the stove, Brenna has slept for one hour. She is too weak to walk, so she gives you a letter for her people:

“I am alive. I have been in the refuge since last night. I haven't found the lost sheep, but I have found its hat. Don't come for me: I will come home when I have eaten everything here. B.”`,
        `At about ten o'clock a grey line appears in the sky. It is morning at last, and all of you are alive to see it.

Brenna, the young woman, can stand up, but she cannot walk far. She gives you a letter for her family at Cutrope Camp:

“I am still alive. I have been at the refuge since last night. I did not find the sheep, although I have found the hat that we made for it, which is not a good sign. Nobody needs to come for me. I will come back when I have eaten all their food. B.”`,
          `Towards ten a grey line appears along the bottom of the sky. It's morning, and all of you are there to see it.

Brenna is on her feet, more or less, but in no condition to walk. She gives you a note for her people at Cutrope Camp:

“Still alive. I've been up at the refuge since last night. No luck with the sheep, though I've come across the hat we made for it, which isn't a good sign. No need for anybody to come and fetch me. I'll be back as soon as I've finished all their food. B.”`],
        question: "What has Brenna found?",
        choices: [
          { text: "Only the sheep's hat.", ok: true, result: "An old man reads the letter aloud, and thirty people who have been awake all night sit down at the same time. A small, furious sheep without a hat is standing behind them. It came home at eight." },
          { text: "The lost sheep.", ok: false, result: "She hasn't found it: she has only found its hat. It doesn't matter. An old man reads the letter aloud, and thirty people sit down at the same time. The sheep is behind them. It came home at eight, without a hat." },
          { text: "Nothing at all.", ok: false, result: "She has found the hat of the sheep. It isn't much, but it is something. An old man reads the letter aloud, and thirty people sit down at the same time. The sheep is behind them. It came home at eight." },
        ] },
    ],
    epilogueOn: "brenna",
    epilogue: { open: "The clans don't say thank you. They show you a map of all their paths, and they make a small mark on your belt. In their language it means: “This one opens.”", closed: "The clans give you some soup, and they thank you for the letter. They have already heard about the door. They are polite, and that is all." },
    reward: { xp: 135, shards: 5, items: ["aegis", "potion"], piece: "fjord_mittens", best: ["scroll"] },
  },

  m05_3: {
    code: "M05-3", bestAt: 6, title: "The Night Nobody Saw the Light", kind: "Mystery", minutes: 14,
    about: "A ship has hit the ice, and everybody blames the lighthouse keeper. Find out what really happened.",
    intro: [`Hunter,

Two nights ago a ship called the Good Intention ran into the ice in the Fjord of Tallowmourn. Nobody died, but the ship is broken.

The people of the harbour say that the lighthouse was dark that night. They blame Orla Strand, who has looked after it for nineteen years. If nobody can explain what happened, she must leave the fjord tomorrow.

Orla says that her light was on. The captain says that he followed a light. The harbour says that there was no light. They can't all be right. Or can they?

Listen first to the witnesses in Lampwick Harbour. Then talk to Orla at Cold Beacon, and go and look at the ship.`,
      `Hunter,

Two nights ago a ship called the Good Intention crashed into the ice in the Fjord of Tallowmourn. Nobody died, but the ship is badly damaged.

The people of the harbour say that the lighthouse, the tower with a big lamp that shows ships the way, was dark that night. So they blame Orla Strand, who has looked after it for nineteen years. Tomorrow they will send her away from the fjord, unless somebody finds another explanation.

Orla says that the light was on all night. The captain of the ship says that he was following it. The harbour says that there was no light. It looks as if somebody is lying, but I don't think that anybody is.

First listen to the witnesses in Lampwick Harbour. Then visit Orla at Cold Beacon, the lighthouse, and after that look at the ship.`,
          `Hunter,

Two nights ago a ship by the name of the Good Intention ended up on the ice in the Fjord of Tallowmourn. There were no lives lost, unless you count the ship.

According to the harbour, the lighthouse was dark. That means Orla Strand, who has kept it for nineteen years, and who'll be put out of the fjord tomorrow unless somebody comes up with a better explanation.

She maintains that the light never went out. The captain maintains that he was following it. And the harbour maintains that there was nothing to follow. On the face of it, somebody has to be lying. I have a feeling, though, that nobody is.

Hear the witnesses first, down in Lampwick Harbour. Then call on Orla at Cold Beacon, and after that I'd go and have a look at the ship.`],
    steps: [
      { type: "read", at: "lampwick_harbour", title: "The witnesses", prop: "ui_talk", go: "Listen to the witnesses in Lampwick Harbour",
        text: [`Three people were in the harbour that night.

A BAKER: “I got up at three. I looked for the light, and I couldn't see it. I couldn't see my own feet!”
A SAILOR: “It was off. I've lived here for thirty years, and I have never seen the harbour so dark.”
A GIRL: “I went to bed at nine. I saw the light then. It was where it always is.”`,
        `Three people say that they saw what happened.

The baker was awake at three o'clock. “I always look at the light first, and it wasn't there. But I couldn't see my own hand either.”
A sailor is completely sure. “It was off. I have lived here for thirty years, and I have never seen such a dark night.”
A little girl, whom nobody has asked until now, says that she saw it from her window. “It was on when I went to bed at nine o'clock. It was in the same place as always.”`,
          `Three people have come forward.

The baker was up at three. “I always look over at the light, first thing, and it wasn't there. Mind you, nor was the end of my own arm.”
A sailor has no doubts whatsoever. “Off. I've lived here thirty years, and I've never known a night like it. Like the inside of a boot.”
And a small girl, whom nobody has thought of asking until now, says that she saw it from her window. “It was on when I went to bed. Nine o'clock. It was just where it always is.”`],
        question: "Why couldn't the baker see the light?",
        choices: [
          { text: "Perhaps he couldn't see anything at all.", ok: true, result: "He couldn't see his own feet! So something was between him and the light. That isn't the same as a lighthouse that is off. You should ask Orla what the weather was like." },
          { text: "Because the lighthouse was off.", ok: false, result: "That is what he thinks. But he couldn't see his own feet either. Something was between him and the light. You should ask Orla what the weather was like." },
          { text: "Because he was asleep.", ok: false, result: "He was awake at three. But he couldn't see his own feet either. Something was between him and the light. You should ask Orla what the weather was like." },
        ] },
      { type: "talk", at: "cold_beacon", npc: ORLA, go: "Speak to Orla Strand at Cold Beacon",
        scene: "At the top of the lighthouse, next to the great lamp. Orla has already packed her bag. The player is investigating the accident and has to ask her about that night. She answers only what she is asked.",
        open: ["There is a small bag next to the door. “They've told you that I was asleep,” says Orla. “Ask me. I've got nothing to hide, and only one bag to pack.”",
          "There is a small bag next to the door, because Orla is ready to leave. “Did they tell you that I was asleep?” she says. “Ask me what you want. I have nothing to hide.”",
          "A small bag is standing by the door, already packed. “They'll have told you I was asleep,” says Orla. “Well, ask away. I've nothing to hide, and I've finished packing.”"],
        goals: [
          { id: "on", text: "Ask if the light was on all night", rule: "The player has asked whether the light was on, when she lit it, or whether it went out." },
          { id: "weather", text: "Ask about the weather that night", rule: "The player has asked about the weather, the fog or how far one could see." },
          { id: "strange", text: "Ask if she has seen anything strange", rule: "The player has asked whether she saw or heard anything unusual, or another light." },
        ],
        script: [
          { say: ["“Nineteen years. Go on, ask.”", "“I have worked here for nineteen years, and now this happens. Go on.”",
          "“Nineteen years, and it comes to this. Go on.”"], options: {
            easy: [
              { text: "“Has the light ever gone out?”", ok: true, why: "“Ever” + present perfect: at any moment until now." },
              { text: "“Has the light never gone out?”", ok: false, why: "In a question about experience, “ever”: “Has the light ever gone out?”" },
              { text: "“Has ever the light gone out?”", ok: false, why: "The subject goes first, then “ever”: “Has the light ever gone out?”" }],
            mid: [
              { text: "“Has the light ever gone out while you were looking after it?”", ok: true, why: "“Has it ever…?” asks about any time until now." },
              { text: "“Did the light ever went out while you were looking after it?”", ok: false, why: "After “did” we use the basic verb: “go”." },
              { text: "“Has the light ever been gone out while you looked after it?”", ok: false, why: "“Go out” is not passive: “has gone out”." }],
            full: [
              { text: "“In nineteen years, has it ever once gone out on you?”", ok: true, why: "“Ever once”: even one time. “On you” shows who suffers it." },
              { text: "“In nineteen years, did it ever go out to you?”", ok: false, why: "The nineteen years aren't over: “has it ever gone out”. And it happens “on you”, not “to you”." },
              { text: "“Has it been extinguished sometime in nineteen years?”", ok: false, why: "In a question like this, “ever”: “Has it ever gone out?”" }] } },
          { say: ["“Never! I lit it at five, and I was awake until the morning. Look at the oil: a whole night of it has gone.”", "“Never. I lit it at five o'clock and sat next to it until the morning. If you don't believe me, look at the oil: a whole night of oil has been used.”",
          "“Not once. I lit it at five and sat with it till it got light. Look at the tank, if you don't believe me. There's a whole night's oil gone out of it.”"], options: {
            easy: [
              { text: "“What was the weather like?”", ok: true, why: "“What… like?” asks for a description." },
              { text: "“How was the weather like?”", ok: false, why: "“What was the weather like?” “How” doesn't go with “like”." },
              { text: "“What weather made?”", ok: false, why: "“¿Qué tiempo hacía?” is “What was the weather like?”" }],
            mid: [
              { text: "“Could they have seen it from the harbour that night?”", ok: true, why: "“Could have” + past participle asks about a possibility in the past." },
              { text: "“Could they had seen it from the harbour that night?”", ok: false, why: "After “could” we use “have”." },
              { text: "“Could they have saw it from the harbour that night?”", ok: false, why: "After “have” we use the past participle: “seen”." }],
            full: [
              { text: "“Could they have seen it from the harbour, though?”", ok: true, why: "“Could have seen”: was it possible? The best question so far." },
              { text: "“Could they had seen it from the harbour?”", ok: false, why: "After a modal, “have”: “Could they have seen it…?”" },
              { text: "“They could see it from the harbour, isn't it?”", ok: false, why: "The tag follows the verb: “They could see it, couldn't they?”" }] } },
          { say: ["“From ten o'clock there was fog. A thick wall of it, between me and the harbour. The other side was clear.”", "“No, now that you ask. From about ten o'clock there was thick fog between me and the harbour. On the other side, to the east, the sky was completely clear.”",
          "“Now you mention it, no. From ten or so there was a bank of fog sitting right between me and the harbour. Out to the east it was clear as glass.”"], options: {
            easy: [
              { text: "“Have you seen anything strange lately?”", ok: true, why: "“Lately” + present perfect: in the last days or weeks." },
              { text: "“Have you seen something of strange lately?”", ok: false, why: "“Algo de raro” is “anything strange”, without “of”." },
              { text: "“Did you see lately anything strange?”", ok: false, why: "“Lately” takes the present perfect and goes at the end: “Have you seen anything strange lately?”" }],
            mid: [
              { text: "“Was there any other light that you could see?”", ok: true, why: "In questions we usually use “any”." },
              { text: "“Was there any other light what you could see?”", ok: false, why: "For a thing we use “that”, not “what”." },
              { text: "“Was there other any light that you could see?”", ok: false, why: "The order is “any other light”." }],
            full: [
              { text: "“Was yours the only light out there?”", ok: true, why: "“Yours” = your light. A short question that nobody has asked her." },
              { text: "“Was your the only light out there?”", ok: false, why: "Without a noun after it: “yours”." },
              { text: "“Was it the yours, the only light?”", ok: false, why: "No article with “yours”: “Was yours the only light?”" }] } },
        ],
        end: ["Orla is quiet for a moment. “No,” she says. “There was another one. Small and yellow, on the beach at the Whalebone Arches. I've seen it many nights since October. I thought it was fishermen.” She looks at you. “Nobody has asked me that. Go and read the ship's book.”",
          "Orla is quiet for a moment. “Yes, there was,” she says slowly. “There was a second light, low and yellow, on the beach at the Whalebone Arches. I have seen it many times since October, and I always thought that it was fishermen.” She looks at you. “Nobody else has asked me that. Go and read the ship's book.”",
          "Orla is quiet for a moment. “No,” she says slowly. “No, it wasn't. There was a second one, low down and yellow, over at the Whalebone Arches. I've seen it on and off since October. I'd always taken it for fishermen.” She looks at you differently. “You're the first who's thought to ask. Go and see what the ship's log says.”"],
        fail: "“That's not a question,” says Orla. “That's fog. Try again.”" },
      { type: "fight", at: "frozen_wreck", foes: [drake], go: "Look for the ship's book on the ice", text: "They have pulled the Good Intention next to the old wreck of the Patient Anna, where the ice is strong. A small white dragon has moved into the captain's cabin. It is lying on the ship's book, and it thinks that it is an egg.", won: "The dragon flies away with a very hurt expression. The book is a bit cold, but you can read it." },
      { type: "read", at: "frozen_wreck", title: "The ship's book", prop: "ui_read", go: "Read the ship's book",
        text: [`The last page of the book of the Good Intention:

9:00. We have seen the light of Tallowmourn. Everything is fine.
11:00. We have followed the light for two hours. It is in the EAST. That is strange: on the map the lighthouse is in the WEST.
12:00. The light is yellow, and very low. The captain says: “A light is a light.”
12:40. We have found the ice.`,
        `The last page of the logbook, the diary of the Good Intention, says:

9.00. We can see the light of Tallowmourn. Everything is well.
11.00. We have been sailing towards it for two hours. One sailor says that the light is to the east of us, although on the chart the lighthouse is to the west. The captain has reminded him who the captain is.
12.00. The light is very low, and it is yellower than we expected. The captain says that a light is a light.
12.40. It seems that we have arrived.`,
          `The last page in the log of the Good Intention:

9.00. Sighted the light of Tallowmourn. All well.
11.00. We have been steering for it these two hours. The mate points out that it lies to the east of us, whereas the chart has the lighthouse to the west. The captain has pointed out who is the captain.
12.00. Light rather low, and yellower than expected. Captain remarks that a light is a light.
12.40. We appear to have arrived.`],
        question: "Which light did the ship follow?",
        choices: [
          { text: "Another light, on the east side.", ok: true, result: "The lighthouse is in the west. They followed a low, yellow light in the east: the beach of the Whalebone Arches. So everybody has told the truth. There were two lights that night. Whose was the second one?" },
          { text: "The lighthouse, but it was in the wrong place.", ok: false, result: "Lighthouses don't move. They followed another light, low and yellow, in the east: the beach of the Whalebone Arches. So everybody has told the truth: there were two lights. Whose was the second one?" },
          { text: "No light: it was a mistake.", ok: false, result: "They followed something for more than three hours. It was a low, yellow light in the east: the beach of the Whalebone Arches. So everybody has told the truth: there were two lights. Whose was the second one?" },
        ] },
      { type: "read", at: "whalebone_arches", title: "Under the biggest rib", prop: "gold", go: "Look for the second light at the Whalebone Arches",
        text: [`Under the biggest rib somebody has made a place to sit.

There are ashes from many fires, not only one.
There are two chairs, looking at the sea. One is old and used. Nobody has ever sat on the other.
There are two cups. One is dirty. The other is clean, and it has a name on it: MAREN.
There is a can of the cheapest oil, almost empty.`,
        `Somebody has made a place to sit behind the biggest rib of the whale.

There is a lot of ash from fires, much more than from only one night.
There are two chairs that look at the sea. One is very old and used, and the other one looks new.
There are two cups. One has not been washed for weeks. The other one is very clean, and it has a name painted on it: Maren.
There is also an empty can of very cheap oil.`,
          `In the shelter of the biggest rib somebody has made themselves at home.

There are ashes, layer upon layer of them, far more than one night's worth.
There are two chairs facing the sea. One of them has taken on the shape of whoever uses it. The other might have been bought yesterday.
There are two cups. One hasn't been washed in weeks. The other is spotless, and has a name painted on it: Maren.
And there's a can of oil, of the very cheapest kind, with a finger's depth left in it.`],
        question: "What has somebody been doing here?",
        choices: [
          { text: "Waiting for a person called Maren.", ok: true, result: "A clean cup, a new chair, and a fire every night: somebody is waiting for somebody, and wants her to find the way. That isn't a crime. It is almost the opposite. Osk Holm sells the cheap oil. He must know who buys it." },
          { text: "Trying to sink ships.", ok: false, result: "People who sink ships don't bring a cup for them. Somebody has been waiting here for a person called Maren, and has lit a fire every night so that she can find the way. Osk Holm sells the cheap oil. He must know who buys it." },
          { text: "Having dinner with friends.", ok: false, result: "Nobody has ever used the second cup. Somebody has been waiting here for a person called Maren, and has lit a fire every night so that she can find the way. Osk Holm sells the cheap oil. He must know who buys it." },
        ] },
      { type: "choose", at: "rendering_sheds", save: "edvin", go: "Ask Osk Holm who buys the cheap oil", npc: EDVIN,
        text: [`You don't need to ask Osk. An old man is at the counter, with an empty can in his hand. He is Edvin Storr. He was a whaler, and he has been retired for years.

“My daughter Maren went to sea in September,” he says, when you say her name. “She said: ‘I'll be back in a month.’ The sea has closed since then. I thought, if she comes at night, she won't see the beach. So I've made a fire, every night. Has something happened?”

He doesn't know about the ship. Nobody has told him. It is almost dark, and he is on his way to the beach.`,
        `You don't need to ask. An old man is standing at the counter with an empty can, and when you say the name Maren, he drops it. His name is Edvin Storr, and he used to hunt whales.

“Maren is my daughter,” he says. “She sailed away in September. ‘I will be back in a month,’ she said, and then the sea froze. I was afraid that if she came at night, she would not find the beach. So I have lit a fire there every night since October. Why? Has something happened?”

Nobody has told him about the ship. It is getting dark, and he was going down to the beach.`,
          `As it turns out, there's no need to ask. There's an old man at the counter with an empty can in his hand, and when you say the name Maren he drops it. This is Edvin Storr, who hunted whales in his day.

“She's my daughter,” he says. “She sailed in September. ‘A month at the most,’ she said, and then the sea closed. I got it into my head that if she came in by night she'd miss the beach. So I've kept a fire going. Every night since October. Why, has something happened?”

It's clear that nobody has told him about the ship. It's getting dark, and he was on his way down there.`],
        question: "What do you tell the harbour?",
        choices: [
          { id: "truth", text: "Everything. And you go with Edvin to say it.", result: "It is the longest silence in the history of the harbour. Then the captain of the Good Intention stands up. “A light is a light,” he says, very red. The next day Edvin is repairing the ship, and half of the harbour is helping him. Orla unpacks her bag. That evening there are two lights again, but the second one is on Orla's stairs, and there are two people sitting next to it.", gift: { items: ["amulet"] } },
          { id: "fog", text: "Only that there was fog, and Orla isn't guilty.", result: "It is true, and nobody asks more. Orla can stay in the fjord, but they give the lighthouse to a younger man, “just in case”. You walk down to the beach with Edvin and help him to put out the fire. He washes the clean cup again, and takes it home.", gift: { shards: 5 } },
        ] },
    ],
    reward: { xp: 155, shards: 6, items: ["scroll", "amulet"], piece: "fjord_hood", best: ["potion"] },
  },

  m05_4: {
    code: "M05-4", bestAt: 6, title: "Three Hundred Winters", kind: "Broken promise", minutes: 15, after: ["m05_1", "m05_2", "m05_3"],
    about: "Find out who has broken the old pact of the fjord, and follow the trail to the glacier.",
    intro: [`Hunter,

You know the fjord now, so you can hear the rest of the story.

Three hundred winters ago, the first people of Tallowmourn made a pact at the Telling Stone. Every winter the whole village goes up there and tells the stone what they have done that year. In exchange, the sea never closes. It has always worked. This winter everybody told their story, and the sea closed all the same.

So somebody has broken the pact. The harbour blames the clans, and the clans blame the harbour. Nobody has read the pact for a hundred years.

First climb up to Cold Beacon and ask Orla Strand how the ice is moving. Then find the text of the pact, and read what it really says.`,
      `Hunter,

You know the fjord well enough now, so I can tell you the rest.

Three hundred years ago the first families of Tallowmourn made a promise at the Telling Stone, a tall stone on a hill. Every winter the whole village goes up there and tells the stone everything that has happened to them that year. In return, the sea stays open. This has never failed. This winter they told their stories as usual, but the sea froze.

So somebody has not kept the promise. The harbour blames the clans, the clans blame the harbour, and nobody has read the exact words for a hundred years.

Start at Cold Beacon, where Orla Strand has been drawing the ice. Then find the words of the promise and see what they really say.`,
          `Hunter,

You've seen enough of the fjord by now to be told the rest of it.

Three hundred winters ago the first families of Tallowmourn struck a bargain at the Telling Stone. Once a year the entire village climbs up there and tells the stone what they've done with themselves since last time. In return, the sea stays open. It has never failed. This winter they all went up and told their stories as usual, and it froze regardless.

It follows that somebody hasn't kept their side of it. The harbour says it's the clans, the clans say it's the harbour, and it turns out that nobody has set eyes on the actual wording in a hundred years.

Begin at Cold Beacon. There's no better view of the ice, and Orla Strand has been keeping a record of it. Then get hold of the pact, and find out what it really says.`],
    steps: [
      { type: "read", at: "cold_beacon", title: "Orla's drawings", prop: "ui_read", go: "Look at the ice from Cold Beacon",
        text: [`Orla has made a drawing of the ice every night since October. She has put them on the wall:

OCTOBER: the ice is only at the top, at the glacier.
NOVEMBER: the ice has reached the Telling Stone.
DECEMBER: the ice has closed the sea. But it hasn't touched the houses.

“It always comes from the same place,” says Orla. “And look at this: on the nights when people sing in the tavern, it stops. It has never moved while somebody was talking near it.”`,
        `Orla has drawn the ice every night since October, and the drawings cover the whole wall.

In October the ice was only a white line in front of the glacier. In November it reached the Telling Stone. In December it closed the sea completely, but it stopped just before the first houses, all around them.

“It always comes from the same place,” says Orla. “And I have noticed something. On the nights when people sing in the tavern, it does not move. It has never moved while somebody was talking near it.”`,
          `Since October Orla has made a drawing of the ice every single night, and they cover the wall from floor to ceiling.

In October it's no more than a white line in front of the glacier. By November it has come as far as the Telling Stone. In December it has shut the sea completely, and yet it has stopped at the first houses, all the way round, as neatly as a tablecloth.

“It only ever comes from the one place,” says Orla. “And here's something for you. The nights they sing in the tavern, it stays where it is. I've checked. It's never once moved while there was anybody within earshot, talking.”`],
        question: "What does the ice seem to do when people talk?",
        choices: [
          { text: "It stops, as if it were listening.", ok: true, result: "It comes from the glacier, it doesn't hurt anybody, and it stops to listen. You don't say it aloud. “If you're going up there,” says Orla, “take some of the good oil from the sheds. It's the only thing that burns on ice.”" },
          { text: "It moves faster, because it is angry.", ok: false, result: "It is the opposite: it stops, as if it were listening. And it comes from the glacier. “If you're going up there,” says Orla, “take some of the good oil from the sheds. It's the only thing that burns on ice.”" },
          { text: "Nothing. It moves every night.", ok: false, result: "Not every night: when people sing or talk, it stops, as if it were listening. And it comes from the glacier. “If you're going up there,” says Orla, “take some of the good oil from the sheds. It's the only thing that burns on ice.”" },
        ] },
      { type: "read", at: "rendering_sheds", flag: "oil", title: "Three barrels", npc: { name: "Osk Holm, oil seller", sprite: "npc_osk" }, go: "Get oil that burns on ice at the Rendering Sheds",
        text: [`“Which one do you want?” asks Osk. He has three barrels, and he isn't going to help you.

BARREL 1: New. It has been here since Monday. It is for frying fish.
BARREL 2: It has been here for ten years. It has never frozen, not even last winter.
BARREL 3: It has been here for a year. It has already frozen twice.`,
        `“Choose one,” says Osk. There are three barrels of oil, and he is clearly not going to help you.

The first one arrived on Monday, and it is really for cooking.
The second one has been outside for almost ten years, and it has never frozen, not even last winter.
The third one is about a year old, and it has already frozen twice.`,
          `“Take your pick,” says Osk. There are three barrels, and from the look on his face you'll get no help with them.

The first only came in on Monday, and it's really meant for frying.
The second has been standing outside for the best part of ten years, and he's never had to break the ice on it, not even last winter.
The third is about a year old. He's had to thaw it out a couple of times already.`],
        question: "Which oil should you take to the glacier?",
        choices: [
          { text: "Barrel 2.", ok: true, result: "Ten winters, and it has never frozen: that is the one. “You read the labels,” says Osk, disappointed. “Nobody reads the labels.”" },
          { text: "Barrel 1.", ok: false, result: "It is oil for frying fish. You try it outside, and it becomes a yellow stone. Osk has already closed. You can come back later and ask him for the right one." },
          { text: "Barrel 3.", ok: false, result: "It has frozen twice already, and now it freezes for the third time, in your hand. Osk has already closed. You can come back later and ask him for the right one." },
        ] },
      { type: "talk", at: "cutrope_camp", npc: KETIL, go: "Ask old Ketil about the pact at Cutrope Camp",
        scene: "By the fire in Cutrope Camp. The clans have the only copy of the pact. The player has to convince old Ketil to show it. He wants to hear something true about the player's own life, a polite request and a good reason.",
        open: ["“You want to see the pact,” says old Ketil. “Many have wanted it. Sit down. Nobody has ever told me why.”",
          "“So you want to see the words of the promise,” says old Ketil. “Other people have asked. Sit down. But none of them has ever told me anything about themselves.”",
          "“So you're after the pact,” says old Ketil. “You wouldn't be the first. Sit down, sit down. Though not one of them has ever told me a thing about themselves.”"],
        goals: [
          { id: "life", text: "Tell him something that you have done in your life", rule: "The player has told something about their own life or experience, for example something they have done, seen or lost." },
          { id: "ask", text: "Ask to see the pact, politely", rule: "The player has politely asked to see, read or borrow the copy of the pact." },
          { id: "why", text: "Explain why you need it", rule: "The player has explained why they need the pact, for example to find out who broke it or to open the sea." },
        ],
        script: [
          { say: ["“First tell me about you. What have you done in your life?”", "“You begin. What have you done that is worth a warm fire and a chair?”",
          "“You first. What have you ever done that was worth a fire and a chair?”"], options: {
            easy: [
              { text: "“I've walked across this whole fjord in winter.”", ok: true, why: "Present perfect for an experience: it doesn't matter when." },
              { text: "“I've walk across this whole fjord in winter.”", ok: false, why: "“Have” + participle: “I've walked”." },
              { text: "“I have walked across this fjord yesterday.”", ok: false, why: "With “yesterday”, the past simple: “I walked across it yesterday.”" }],
            mid: [
              { text: "“I have walked across the whole fjord in winter.”", ok: true, why: "“Have walked” is for an experience in your life, without saying when." },
              { text: "“I have walked across the whole fjord last winter.”", ok: false, why: "With a finished time we use the past simple: “I walked”." },
              { text: "“I have walk across the whole fjord in the winter.”", ok: false, why: "After “have” we use the past participle: “walked”." }],
            full: [
              { text: "“I've been lost more often than I'd care to admit.”", ok: true, why: "“More often than I'd care to admit”: honest, natural, and he likes it." },
              { text: "“I've been lost more times that I want to admit.”", ok: false, why: "After a comparative, “than”: “more times than I want to admit”." },
              { text: "“I have got lost the last week in the ice.”", ok: false, why: "“Last week” is finished time: “I got lost last week”, without “the”." }] } },
          { say: ["The old man laughs. “Good. That was true. And what do you want?”", "The old man laughs until he coughs. “That is a good answer. All right. What did you want?”",
          "The old man laughs until he coughs. “That's an honest answer. Right. What was it you wanted?”"], options: {
            easy: [
              { text: "“Could I see the pact, please?”", ok: true, why: "“Could I…, please?” is polite and simple." },
              { text: "“Could I to see the pact, please?”", ok: false, why: "After “could”, no “to”: “Could I see…?”" },
              { text: "“Borrow me the pact, please.”", ok: false, why: "You “borrow” from him; he “lends” it to you: “Could you lend me…?”" }],
            mid: [
              { text: "“Would you mind if I had a look at it?”", ok: true, why: "“Would you mind if I” + past is a very polite request." },
              { text: "“Would you mind if I will have a look at it?”", ok: false, why: "After “would you mind if” we don't use “will”." },
              { text: "“Would you mind me to have a look at it?”", ok: false, why: "We say “mind if I had” or “mind me having”." }],
            full: [
              { text: "“I was wondering if you'd let me have a look at it.”", ok: true, why: "“I was wondering if…” is one of the softest ways to ask." },
              { text: "“I was wondering would you let me to see it.”", ok: false, why: "“If you'd let me see it”: “if”, normal order, and “let” without “to”." },
              { text: "“I would like that you show it to me.”", ok: false, why: "“Would like” + person + “to”: “I'd like you to show it to me.”" }] } },
          { say: ["“And why should I show it to a friend of the harbour?”", "“And why should I show it to a friend of the harbour? They have not said a kind word to us for forty years.”",
          "“And why would I go showing it to a friend of the harbour? They've not said a civil word to us in forty years.”"], options: {
            easy: [
              { text: "“Because nobody has read it, and everybody blames you.”", ok: true, why: "Two short facts, and both are true. “Nobody has”, singular." },
              { text: "“Because nobody hasn't read it.”", ok: false, why: "“Nobody” is already negative: “nobody has read it”." },
              { text: "“For to know who has broken it.”", ok: false, why: "Purpose is only “to”: “To find out who has broken it.”" }],
            mid: [
              { text: "“Because if your people have kept the promise, it should show that.”", ok: true, why: "“Should” says what we can expect to be true." },
              { text: "“Because if your people have keep the promise, it should show that.”", ok: false, why: "After “have” we use “kept”." },
              { text: "“Because if your people have kept the promise, it should to show that.”", ok: false, why: "After “should” we don't use “to”." }],
            full: [
              { text: "“Because if your side has kept its word, it ought to say so in there.”", ok: true, why: "“Keep your word”: to do what you promised. And it is a good reason for him, not only for you." },
              { text: "“Because if your side has held its word, it must to say it there.”", ok: false, why: "You “keep” your word. And after “must” there is no “to”." },
              { text: "“Because of the harbour says that it's your fault.”", ok: false, why: "“Because” + sentence, without “of”: “Because the harbour says…”" }] } },
        ],
        end: ["Ketil takes an old skin out of his coat. “My father copied it,” he says. “Then he said that the stone had started to answer us, and they threw us out. Nobody believed him. Read it next to the stone, and read all of it. People always stop in the middle.”",
          "Ketil takes an old folded piece of leather out of his coat. “My father copied the words from the stone,” he says, “in the same winter when he told the harbour that the stone had started to answer. They didn't believe him, and they threw us out. Take this to the stone and compare them. And read to the end, because people never do.”",
          "From somewhere inside his coat Ketil draws out an old, folded skin. “My father made this copy,” he says. “The same winter that he told them the stone had begun to answer back. That was the end of us in the harbour. Take it up to the stone and compare them. And read right to the bottom. People never do.”"],
        fail: "“That is a very nice sentence,” says Ketil. “It isn't about you, and I don't know what it wants. Again.”" },
      { type: "read", at: "telling_stone", flag: "story", title: "The pact", prop: "mural", go: "Read the pact at the Telling Stone",
        text: [`The skin and the stone say the same:

“Every winter the village will tell what it has lived.
The One Who Listens will keep the sea open.
If the village has not told its stories, the sea may close.
If the sea has closed and the village HAS told its stories, then the One Who Listens has broken the pact.
To speak to him, tell the stone one thing that only you have lived. Not a thing that you have heard.”`,
        `The words on the leather and on the stone are exactly the same:

“Every winter the village will tell everything that it has lived.
In return, the One Who Listens will keep the sea open.
If the village does not speak, the sea will close.
If the sea closes after the village has spoken, then it is the One Who Listens who has broken the promise.
If somebody wants to speak against him, they must first tell the stone something that only they have lived, and that nobody else has told them.”`,
          `Word for word, the skin and the stone agree:

“Each winter the village shall tell what it has lived, leaving nothing out.
In return, He Who Listens shall hold the sea open.
Should the village fail to speak, let the sea close.
Should the sea close when the village has spoken, then it is He Who Listens that has broken faith.
Let whoever would call him to account first give the stone one thing that they alone have lived, and that was never told to them by another.”`],
        question: "What do you tell the stone?",
        choices: [
          { text: "Something that has happened only to you.", ok: true, result: "You say it quietly. It doesn't matter if it is small. For a moment the stone is warm, like a cup. So it was never the harbour, and it was never the clans. Somebody has listened to them for three hundred years, and he has broken his word. The ice begins behind this hill." },
          { text: "A good story that you have heard in Vell.", ok: false, result: "“Not a thing that you have heard.” The stone stays cold. You can try again another time. But now you know: it was never the harbour, and it was never the clans. The One Who Listens has broken his word, and the ice begins behind this hill." },
          { text: "That the harbour has broken the pact.", ok: false, result: "But it hasn't! The village has told its stories. It is the One Who Listens who has broken his word. The stone stays cold, because it wanted something about you. You can try again another time. The ice begins behind this hill." },
        ] },
      { type: "fight", at: "telling_stone", foes: [wendigo], go: "Get past the thing behind the stone", text: "Somebody very thin has been standing behind the stone while you read. He was a man once. One winter he got hungry, and he has been hungry since then. He has heard your story, and he liked it. He would like the rest of you.", won: "He runs away over the snow and leaves no footprints. In front of you, the ice is blue, and it makes a low sound, like somebody who is trying to say a word." },
      { type: "choose", at: "glacier_mouth", go: "Go to Glacier Mouth", title: "The front of the ice", prop: "lantern",
        text: [`The wall of ice is as high as a cathedral. Deep inside there are hundreds of small lights.

“Good evening,” says the ice, with the voice of the baker.
“I have lived here for thirty years,” it says, with the voice of a sailor.
“I've got nothing to hide,” it says, with the voice of Orla Strand.

Then something behind the ice moves, and the wall leans forward a little, as a person does who doesn't want to miss a word.

“And you?” it says. “What have you done today?”`,
        `The wall of ice is as high as a church. Far inside it, you can see hundreds of little lights.

“I always look at the light first,” says the ice, with the voice of the baker.
“I have lived here for thirty years,” it says, with the voice of the sailor.
“I have nothing to hide,” it says, with the voice of Orla Strand.

Then something enormous moves behind the ice, and the whole wall leans towards you, like a person who does not want to miss a word.

“And what about you?” it says. “What have you done today?”`,
          `The wall of ice stands as high as a cathedral. A long way in, hundreds of little lights are burning.

“I always look over at the light, first thing,” says the ice, in the voice of the baker.
“Thirty years I've lived here,” it says, in the voice of a sailor.
“I've nothing to hide,” it says, in the voice of Orla Strand, “and I've finished packing.”

Then something enormous shifts behind it, and the whole wall leans a little towards you, the way people do when they're anxious not to miss a word.

“And what about you?” it says. “What have you been up to today?”`],
        question: "You have found who has broken the pact. What now?",
        choices: [
          { text: "Tell it that you will be back.", result: "“Oh, good,” it says. “What happens then?” The lights go down, slowly, like a theatre. You know who it is now. Making it keep its word is another matter: get ready, and go in when you feel strong enough." },
          { text: "Don't say anything, and leave quietly.", result: "It waits. It is very good at waiting. You can feel it listening to your steps all the way down the hill. You know who it is now. Come back for it when you feel strong enough." },
        ] },
    ],
    reward: { xp: 230, shards: 10, items: ["potion", "aegis"], piece: "fjord_harpoon", best: ["amulet"] },
  },

  // Solo toca cuando la última misión ha dejado algo pendiente en el glaciar.
  m05_5: {
    code: "M05-X", hunt: true, title: "A Good Listener", kind: "Boss hunt", minutes: 15, after: ["m05_4"], bestAt: 9,
    about: "Go back to Glacier Mouth and make sure that the sea opens again.",
    intro: [`Hunter,

You already know who has broken the pact. He is still inside the glacier, the ships are still in the ice, and there is less and less to eat in the harbour.

There is nothing to find out this time. Go from the harbour up to the glacier, and go in when you are ready.

If something was missing the last time, you can still look for it on the way. When you arrive, you will see a list of what helps you and what you don't have.

Take potions. Good luck.`,
      `Hunter,

You have already met the one who broke the promise, so I don't need to explain. He is still up there, the ships are still stuck in the ice, and the harbour has very little food left.

This time there is nothing to investigate. Walk up to the glacier, and go in when you feel ready.

If there was something that you didn't manage to do last time, you can still do it on the way. When you arrive, you will see a list of the things that will help you and the things that you don't have.

Take some potions with you, and good luck.`,
          `Hunter,

You've already met the one who broke the pact, so there's no more to explain. He's still up there, the ships are still where the ice left them, and the harbour is running short of everything but opinions.

There's nothing left to find out. Make your way up to the glacier, and go in when you feel ready.

If there was anything you had to do without last time, it's still out there and worth a detour. When you arrive you'll see a list of what you have on your side and what you're missing.

Take potions. And good luck.`],
    steps: [{ type: "lair", at: "glacier_mouth", go: "Go to Glacier Mouth and open the sea" }],
    reward: { xp: 195, shards: 9, items: ["potion", "amulet"] },
  },
};

// Sucesos de los puntos del fiordo. Acertar da el premio; fallar cuesta algo de vida.
export const FJORD_EVENTS = [
  { title: "The thin ice", prop: "ui_read", prize: { shards: 3 },
    text: ["There are two signs on the ice. The first: “I have crossed here every day since Sunday.” The second: “I have never crossed here. I have only written the sign.”",
      "There are two signs next to the ice. The first one says: “I have crossed here every day since Sunday.” The second one says: “I have never crossed here myself. I only make the signs.”",
          "Two signs stand on the ice. One reads: “Been crossing here every day since Sunday.” The other reads: “I've never actually crossed here myself. I just do the signs.”"],
    question: "Where do you cross?",
    choices: [{ text: "By the first sign.", ok: true, result: "Every day since Sunday, and the ice holds you too. In the middle somebody has dropped three shards, in a hurry." },
      { text: "By the second sign.", ok: false, result: "Nobody has ever crossed there, and now you know why. The water is exactly as cold as it looks." },
      { text: "Between the two signs.", ok: false, result: "Half of you crosses." }] },
  { title: "Have you ever…?", npc: "npc_edvin", prize: { items: ["potion"] },
    text: ["An old whaler stops you. “Have you ever seen a white whale?” he asks. “Say yes, and I'll tell you about mine. It takes four hours. Say no, and it takes six.”",
      "An old whale hunter holds your arm. “Have you ever seen a white whale?” he says. “If you have, I will tell you about mine, which takes four hours. If you haven't, I have to explain first, and that takes six.”",
          "An old whaler gets hold of your sleeve. “Ever seen a white whale?” he says. “If you have, I'll tell you about mine, and that's four hours. If you haven't, I'll have to explain it first. That's six.”"],
    question: "What do you answer?",
    choices: [{ text: "“You've already told me about it!”", ok: true, result: "“Have I?” he says. “Already?” He is so sorry to have bored you that he gives you a warm bottle, and he goes to look for somebody else." },
      { text: "“No, I haven't.”", ok: false, result: "Six hours. You can't feel your ears, and you know the first names of all the whale's cousins." },
      { text: "“Yes, I have.”", ok: false, result: "Four hours. There was a song in the middle. You can't feel your ears." }] },
  { title: "The snowman", npc: "npc_joren", prize: { items: ["scroll"] },
    text: ["There is a snowman on the path. There is a paper in its hand: “I haven't moved since you were last here.” You have never been here before.",
      "A snowman is standing on the path with a paper in its hand. The paper says: “I haven't moved since the last time you were here.” You are sure that you have never been here before.",
          "A snowman is standing in the path, with a piece of paper in its hand: “I haven't moved a muscle since you were last here.” You're quite certain that you've never been here before."],
    question: "What do you do?",
    choices: [{ text: "Take the paper and walk on without turning your back.", ok: true, result: "On the other side of the paper there is a spell. When you look up, the snowman is waving. You wave back. That was all that it wanted." },
      { text: "Turn round to see if you have been here.", ok: false, result: "Behind you there is nothing. You turn back, and the snowman is much closer. Its nose is very hard." },
      { text: "Give it your hat.", ok: false, result: "It is a kind thing to do. It has your hat now, and also your scarf, and it is walking away." }] },
  { title: "Just finished", npc: "npc_osk", prize: { shards: 3 },
    text: ["A cook with a big pot looks at you. “I've just made soup,” she says. A man next to her shakes his head. “She made it in November,” he says.",
      "A cook is stirring a big pot. “I have just made it,” she says. A man next to her looks at you and shakes his head. “She made it in November,” he says very quietly.",
          "A cook is stirring a big pot. “I've only just made it,” she says. The man beside her catches your eye and slowly shakes his head. “November,” he says, without moving his lips."],
    question: "Do you want some soup?",
    choices: [{ text: "“No, thanks. I've already eaten.”", ok: true, result: "“They've always already eaten,” sighs the cook. The man walks with you for a while, and he puts three shards in your hand. “For the one who told me,” he says, “when I was new here.”" },
      { text: "“Yes, please!”", ok: false, result: "It was made in November. It wasn't very good in November." },
      { text: "“Is it hot?”", ok: false, result: "It is hot. That is how you find out that it can also bite." }] },
];
