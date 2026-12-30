// Zona 20: The Scar of Orrowmere (sin DOM). El formato está explicado en world-data.js.
// Un texto puede ser una frase o dos versiones: [fácil (A1-B1), completa (B2-C2)]. Las opciones escritas de las charlas también: { easy, full }.

const HARL = {
  name: "Harl Garrick, lens grinder", sprite: "npc_harl",
  persona: "The lens grinder. His kiln has burnt for eleven years on one piece of the fallen star, without any wood. He is friendly, greedy and a born haggler. He will sell the piece only if he is sure that his kiln won't stay cold: he wants to know what will happen next week, next month, and if the player is wrong. He starts at fifteen shards and will agree to a loan if the player promises a date. He has noticed that at night the piece rolls by itself to the wall nearest the centre of the crater. He answers what he is asked.",
};
const GOODWIN = {
  name: "Goodwin Marl, gardener", sprite: "npc_goodwin",
  persona: "A gardener on the Warm Terraces, who speaks for the people who won't leave. Everybody thinks that he's stubborn. He isn't: four years ago the observatory said that a star would DEFINITELY fall. They all left, no star fell, and while they were away their houses were emptied by looters. He doesn't want an order. He wants an honest number: how likely is it? He also says that nobody from here can sleep anywhere else, because they need the hum which comes from the ground. He's dry, patient, and always eating a radish. He answers what he is asked.",
};
const BASTIAN = {
  name: "Bastian Rook, assistant", sprite: "npc_bastian",
  persona: "The night assistant at Meridian House. He has debts, he has the keys, and he knows that everybody is going to suspect him. He's innocent. He takes the even nights, and old Professor Lucan Thrale takes the odd ones. Bastian has noticed that all the professor's numbers end in 0 or 5, and his own end in anything. He won't say it unless he's asked, because the professor taught him to read. He also remembers that on three of those nights he couldn't see his own feet for the fog. He answers what he is asked.",
};
const PHILIPPA = { name: "Philippa Crane, astronomer", sprite: "npc_philippa" };
const BRYONY = { name: "Bryony Sallow, cart captain", sprite: "npc_bryony" };
const TOLLEY = { name: "Hester Tolley, charcoal burner", sprite: "npc_hester" };
const DILYS = { name: "Dilys Quillon, fogkeeper", sprite: "npc_dilys" };
const THRALE = { name: "Professor Lucan Thrale", sprite: "npc_thrale" };

// ---------------------------------------------------------------- semijefes y boss
export const SMELTER = { name: "Old Smelter, the Iron Ox", sprite: "boss_smelter", trait: "tough" };
export const PROVOST = { name: "Provost Hale Umber", sprite: "boss_provost", trait: "fierce" };
const LONEMARK = {
  name: "Lonemark, the Beckoning Star", sprite: "boss_lonemark", hp: 675, atk: 40,
  phases: [{ at: 1, shell: 0.55 }, { at: 0.67, flood: 0.08, text: "She begins to hum. You know that tune. It's what your mother sang, or it would have been. “You WILL be warm,” she says. “You WILL be safe. You'll never have to get up again.” Your knees bend. It would be so easy to sit down.", dry: "She begins to hum. “You WILL be warm,” she says. “You'll never have to get up again.” “I might be,” you answer. “I may well be. But I'm not going to stay and find out.” The tune loses its place. She has never been answered with a “might”." }, { at: 0.34 }],
  floodText: "The humming pulls you down towards sleep", stunText: "You turn your lamp away from her, as the old notes say, and then straight at her: one, two, three. For a moment she thinks that somebody up there has answered. She stops, and listens.",
  rage: { at: 0.34, topics: [], text: "The stones which were turning slowly round her begin to turn fast. High up in the violet sky there's a new light, and it's got a tail. “IT WILL COME,” says Lonemark. “IT WILL HAVE COME BEFORE YOU REACH THE STAIRS.”" },
  finishers: ["may / might / could well + verb", "will have + participle", "is likely to / is bound to"],
  mood: { fragment: { take: { hp: 0.9 }, leave: { atk: 0.9 } } },
};

const FOES = {
  spawn: ["Chaos Spawn", "chaos_spawn", "tough"], orb: ["Watching Orb", "watching_orb", "leech"], zealot: ["Downfaller Zealot", "downfaller_zealot", "fierce"], horror: ["Astral Horror", "astral_horror", "fierce"], golem: ["Meteor Golem", "meteor_golem", "armoured"],
  orc: ["Void Orc Sorcerer", "void_orc_sorcerer", "fierce"], chupa: ["Chupacabras", "chupacabras", "leech"], looter: ["Crater Looter", "crater_looter"], star: ["Wretched Star", "wretched_star", "fierce"], mutant: ["Crater Mutant", "crater_mutant", "tough"],
};
const { spawn, orb, zealot, horror, golem, orc, chupa, looter, star, mutant } = FOES;

export const ORROW = {
  name: "The Scar of Orrowmere", dungeon: "forge", level: 45, map: "img/world-orrow.png", theme: "deep", start: "rimgate",
  intro: "Eleven years ago a star fell on Orrowmere. It left a hole as big as a county, and the ground in it has never gone cold. People came to live there, because it's warm. Now there's another star in the sky, and it's getting bigger. One observatory says that it will miss. The other says that it won't.",
  points: {
    rimgate: { name: "Rimgate", icon: "ui_home", x: 50, y: 88.3, text: "A stone gate on the edge of the crater, and an inn for carts. On the wall there's a board where people bet on the star. “MISS: 2 to 1. HIT: we won't be able to pay you.”",
      later: [["evac", "doubt", "A stone gate on the edge of the crater. All along the edge there are small lamps, one for every family, and somebody is awake beside each of them."]] },
    meridian_house: { name: "Meridian House", icon: "ui_read", x: 16.1, y: 74.6, daily: true, foes: [horror], text: "The old observatory, with its dome of brass. There are portraits of nine astronomers on the stairs. All of them look as if you were standing in front of something." },
    fogkeepers_hut: { name: "The Fogkeeper's Hut", icon: "lantern", x: 14.8, y: 55.7, daily: true, foes: [chupa], text: "A wooden hut where somebody writes down the weather, every single night. There's a goat outside, and it's wearing a scarf made of garlic." },
    cinderwick: { name: "Cinderwick", icon: "door", x: 49.5, y: 59.6, daily: true, foes: [looter, chupa], text: "A small, warm village. Nobody here has bought firewood for ten years. The floor's warm, the beds are warm, and the cats are too fat to move.",
      later: [["last", "dark", "A small village. The cats are looking at the floor, and then at you. Everybody's packing, without hurrying."], ["evac", "doubt", "A small, warm village. In the evening everybody walks up to the rim to sleep, with a pillow under one arm. In the morning they come down again to work."]] },
    leaning_wood: { name: "The Leaning Wood", icon: "ui_mistakes", x: 83.9, y: 75.2, daily: true, foes: [spawn, mutant], text: "When the star fell, all of these trees were pushed over. They didn't die. They went on growing, sideways and then up, like people who've got out of bed too fast." },
    iron_pools: { name: "The Iron Pools", icon: "well", x: 88, y: 56.3, daily: true, foes: [golem, zealot], text: "Round red pools, full of iron. They pull at your sword, and at the nails in your boots, and quite gently at your teeth." },
    warm_terraces: { name: "The Warm Terraces", icon: "potion", x: 50.8, y: 39, daily: true, foes: [spawn], text: "Steps of green, cut into the black ground, with steam coming out of them. They've got strawberries in December, and they're tired of strawberries." },
    glass_flats: { name: "The Glass Flats", icon: "ui_match", x: 16.1, y: 41.4, daily: true, foes: [orb, star], text: "Here the sand melted, and went hard again. You're walking on black glass. It creaks. There's a cold blue light in the cracks." },
    low_lens: { name: "The Low Lens", icon: "ui_talk", x: 10.9, y: 25.4, daily: true, foes: [horror], text: "The new observatory. It's got a dome made of saucepans, one very good telescope, and no money. There's a bucket on the stairs for when it rains." },
    lens_kiln: { name: "The Lensgrinder's Kiln", icon: "gate_forge", x: 24, y: 25, daily: true, foes: [orc], text: "This is where they make the lenses for both observatories. The kiln has been burning for eleven years. You can't see anything that it's burning." },
    downfallers_camp: { name: "The Downfallers' Camp", icon: "shrine", x: 84.6, y: 29.3, daily: true, foes: [zealot, orc], text: "Tents, and rows of benches. The benches are all turned to face the sky. The people here are looking forward to it. They've brought cushions." },
    starwell: { name: "The Starwell", icon: "trap", over: "shrine", x: 49.5, y: 18.6, lair: true, text: "The hole through which the star went down. It's round, and it's as wide as a square, and there's a blue light at the bottom. If you lie down at the edge, you can hear it humming.",
      later: [["last", "asleep", "A wide round hole, with a very faint blue light. There's a chair beside it, and a lamp, and a list of names. Tonight it's the baker's turn."], ["last", "dark", "A wide round hole. You drop a stone, and you listen for a long time. It's only a hole."]] },
  },
  // Caminos: [de, a, puntos pequeños entre medias, trazado en píxeles del mapa de 384x512].
  roads: [
    ["rimgate", "meridian_house", 1, [[125, 432]]], ["rimgate", "cinderwick", 1, [[192, 380]]], ["rimgate", "leaning_wood", 1, [[258, 434]]], ["meridian_house", "fogkeepers_hut", 0], ["fogkeepers_hut", "cinderwick", 1, [[122, 300]]], ["fogkeepers_hut", "glass_flats", 0],
    ["cinderwick", "leaning_wood", 1, [[258, 350]]], ["cinderwick", "iron_pools", 1, [[266, 292]]], ["leaning_wood", "iron_pools", 1, [[334, 336]]], ["cinderwick", "warm_terraces", 0], ["glass_flats", "warm_terraces", 1, [[128, 212]]], ["glass_flats", "low_lens", 0],
    ["glass_flats", "lens_kiln", 0], ["low_lens", "lens_kiln", 0], ["iron_pools", "downfallers_camp", 1, [[334, 216]]], ["warm_terraces", "downfallers_camp", 1, [[262, 186]]], ["downfallers_camp", "starwell", 1, [[256, 116]]], ["warm_terraces", "starwell", 1, [[166, 144]]],
  ],
  quests: ["m20_1", "m20_2", "m20_3", "m20_4", "m20_5"],
  elites: [
    { ...SMELTER, at: "iron_pools", text: "One of the pools stands up. It has horns. Old Smelter was a real ox once, and he drank from the red water every day, because nobody told him not to. Now he's iron right through, and there's a fire in him, and it comes out of his nose. He puts his head down. All the nails in your boots try to run to him. You can walk away, in your socks. Or you can let them." },
    { ...PROVOST, at: "downfallers_camp", text: "“You'll be staying for the impact, I hope?” says an old gentleman with a star-shaped helmet. He holds out a cushion. This is Provost Hale Umber, and he has never been rude to anybody in his life. “We'll be needing somebody to go first,” he says. “It's a great honour. It won't have hurt for more than a second.” You can say that you're expected somewhere else. Or you can tell him what you think of his cushion." },
  ],
  lair: { at: "starwell", after: "m20_4", foe: LONEMARK, power: 1.5, go: "Climb down into the Starwell",
    pending: "The second star is still coming, and the one who's calling it is",
    text: "There are steps, cut in the glass. You count them, and at four hundred you stop. It's warm down here, like a kitchen. Then you see that the blue light has a shape. She's sitting at the bottom with her knees up, because there isn't room to stand: a giant made of black glass, with cold light in every crack, and a crown of broken telescopes. All round her stones are floating, slowly, like fish. She's humming. When she sees you, she doesn't stop. “Good evening,” says the star. “You're early. The other one won't have arrived until midnight.”",
    warning: "This is the hardest fight in all twenty countries, and almost nobody wins the first time. If you fall, you wake up in Vell.",
    prep: {
      crack: { effect: "shell", at: "glass_flats", yes: "On the Glass Flats you learnt how star glass breaks: not where it shines, but where it's dark. You know where to hit her.", no: "Her black glass is harder than steel, and your blows slide off. On the Glass Flats, perhaps, somebody could learn how it breaks.", again: "Try the glass again", text: "You kneel on the black glass once more, with a small hammer, and you look for the place where there isn't any light.", won: "One small tap on the dark place, and a piece as big as a door comes away, as clean as a slice of cake.", lost: "You hit the bright part. The hammer comes back, and it brings your hand with it." },
      hum: { effect: "flood", at: "downfallers_camp", yes: "You know what the humming is, and how to answer it. When she promises you that you WILL be warm for ever, you'll say “perhaps”.", no: "Her humming puts whole villages to sleep, and you don't know how to answer. In the Downfallers' Camp somebody has been writing it all down.", again: "Read the camp's notebook again", text: "The notebook is still under the third bench. You read it with your fingers in your ears, which makes it hard to turn the pages.", won: "“You will.” “I might.” “You will.” “I doubt it.” You try it on the hum, and it goes out of tune.", lost: "You wake up an hour later with the notebook on your face." },
      signal: { when: ["thrale", "confess"], effect: "stun", yes: "Professor Thrale gave you his old notes, from the first star. They say that it stopped once, when somebody signalled to it with a lamp. When she gets angry, you'll be able to make her stop and listen.", no: "Professor Thrale's old notes have stayed locked in his desk. There was something in them about a lamp." },
      whole: { when: ["fragment", "take"], yes: "You collected every one of the five pieces. She isn't whole without them, and she is weaker.", no: "One of the pieces is still keeping an old man's bed warm. The Tolleys have given you a coat which is lined with the ash from it, and every blow hurts less." },
    },
    end: { save: "last", npc: { name: "Lonemark", sprite: "boss_lonemark" },
      text: [`The stones have stopped turning. One after another they sink to the floor.

“It's a long way down,” says the star. “You can't imagine. I fell for nine hundred years. And when I'd arrived, it was dark, and nobody spoke. Then people came and lived on top of me. I could feel their feet.

“I thought: they'll leave. They're bound to leave, sooner or later. So I hummed, so that they'd stay. And I called to another one, so that there would be two of us.” The light in her cracks is very low. “I do know what it would do to them,” says Lonemark. “I'd have been sorry.”

High up in the round sky there's a point of light with a tail. It hasn't decided yet.

You could put her out. One blow, on the dark place. It would be quick, and the crater would be cold by the spring.

Or you could promise her something. But she's been listening to people for eleven years. She'll know if you say “will” and you only mean “might”.`,
      `The stones stop moving. One by one they settle on the floor.

“It is a very long way down,” says the star. “I don't think that you can imagine it. I fell for nine hundred years. When I arrived it was dark, and nobody spoke to me. Then people came and lived on top of me. I could feel their feet.

“I thought that one day they would leave. They were sure to. So I hummed, to make them want to stay. And I called another star, so that there would be two of us.” She has almost no light left. “I know what it would have done to them,” says Lonemark. “I would have been sorry.”

High above, in the circle of sky, there is a point of light with a tail. It hasn't decided yet where to go.

You could put her light out for ever. One blow on a dark place would do it, and by spring the ground here would be cold.

Or you could promise her something. But she has been listening to people for eleven years. If you say “will” when you only mean “might”, she will know.`,
          `The stones have given up turning. They settle on the floor, one by one.

“It's a very long way down,” says the star. “I don't suppose that you could imagine it. I'd been falling for nine hundred years. And by the time I'd arrived it was dark, and there was nobody who'd speak to me. After that the people came, and lived on top. I used to feel their feet.

“I thought, they'll be gone one of these days. They're bound to be. And so I'd hum, so that they'd want to stay. And I sent for another one, in order that there should be two of us.” There's hardly any light left in her. “I'm well aware of what it'd have done to them,” says Lonemark. “I would have been sorry.”

High overhead, in the round of the sky, there's a point of light with a tail to it. It hasn't made up its mind.

You could put her out. It'd take one blow, on the dark place. It'd be over in no time, and by spring the crater would have gone cold.

Or else there's something that you could promise her. She's been listening to people for eleven years, though. If you say “will”, and it's only “might” that you mean, she's going to know.`],
      question: "What do you do?",
      choices: [
        { id: "asleep", text: "“There will be somebody up there with you, every night. Now let the other one go.”", result: "She looks at you for a long time, to see if it's true. You find that it is. It takes you a whole day to explain it in Cinderwick, and Goodwin Marl puts his name down first. The blue light sinks to almost nothing. She's asleep. That night the whole crater lies on its back and watches the second star go by. It's enormous. It's green. It says nothing, and it goes on to somewhere else. And beside the well there's a chair, and a lamp, and somebody with a radish, humming, not very well.", gift: { shards: 14, items: ["amulet"] } },
        { id: "dark", text: "Put her out. A promise might be broken.", result: "One blow. It makes a sound like a very small bell. The star with the tail misses by a finger's width, and everybody cheers until they're hoarse. In the morning somebody in Cinderwick gets out of bed, and puts a foot on the floor, and takes it off again. They don't blame you. By spring they'll have moved, all of them, with their cats. You did what was certain. On your way up the four hundred steps you'd caught yourself humming, and there was nobody to tell you how it went on.", gift: { shards: 25 } },
      ] },
  },
};

export const ORROW_QUESTS = {
  m20_1: {
    code: "M20-1", bestAt: 5, title: "Pieces of the Sky, Slightly Used", kind: "Collecting", minutes: 15,
    about: "Five pieces of a fallen star are missing. People are using them as stoves.",
    intro: [`Hunter,

Eleven years ago a star fell on Orrowmere, and broke. Now a second one is coming, and nobody knows if it's going to hit us.

An astronomer called Philippa Crane thinks that she could work it out. But she needs to know how heavy these stars are. For that she needs the pieces of the first one. There are five big pieces.

The problem is that people have found out that they never get cold. They cook on them. They sleep on them. One lady keeps hers in a cradle.

Go to Philippa, at the Low Lens, and get the list. Then go and ask, politely. Remember that you'll be asking people to give you their fire.

She's young, she's poor, and I think that she may be right.`,
      `Hunter,

Eleven years ago a star fell on Orrowmere and broke into pieces. Now a second star is coming, and nobody knows yet if it will hit us.

An astronomer, somebody who studies the stars, called Philippa Crane thinks that she could calculate it, if she knew how much these stars weigh. For that she needs the pieces of the first one. There are five big ones.

The problem is that people have discovered that the pieces never get cold. They cook on them and sleep on them. I hear that one woman keeps hers in her baby's bed.

Ask Philippa for the list at the Low Lens, her observatory. Then go and ask for the pieces. Be nice. You are asking people to give you their fire.

She is young and has no money, and I think that she is probably right.`,
          `Hunter,

Eleven years ago a star came down on Orrowmere, and broke. Now there's a second on its way, and there's no knowing yet whether it's going to hit us.

There's an astronomer there named Philippa Crane who's fairly sure that she could work it out, if only she knew how much these things are likely to weigh. For that she'd want the pieces of the first. There are five of any size.

The trouble is that people have discovered that they don't go cold. They cook on them, and they sleep on them. I'm told of a lady who keeps hers in a cradle.

Get the list from Philippa, up at the Low Lens. Then go round and ask. I'd do it nicely. It's somebody's fire that you'll be asking them for.

She's young, and she hasn't got a penny, and I've a feeling that she may very well be right.`],
    steps: [
      { type: "read", at: "low_lens", title: "Philippa's list", npc: PHILIPPA, go: "Get the list from Philippa at the Low Lens",
        text: [`Philippa Crane comes down the ladder backwards, with a charcoal stick in her teeth.

“I've already got two,” she says. “They're in the bath. I need three more. HARL has one: he's next door, at the kiln. There's one in the IRON POOLS, if nothing has eaten it. And the TOLLEYS have the last one. They're charcoal burners. They live in the wood.

“If I have four, I can say how heavy the new star IS LIKELY to be. If I've got all five, I can say how heavy it IS.” She looks up at the hole in her roof. “It may miss us,” she says. “It may not. I'd so like to be able to use a different verb.”`,
        `Philippa Crane comes down a ladder backwards, with a charcoal stick between her teeth.

“I already have two,” she says. “They are in the bath. So there are three more. Harl, next door, has one. There should be another in the Iron Pools, if nothing has eaten it. The Tolley family have the last one. They make charcoal in the wood.

“With four pieces I could tell you how much the new star is likely to weigh. With all five I could tell you how much it weighs.” She looks up through a hole in her roof. “It may miss us,” she says. “Or it may not. I would love to use a different verb.”`,
          `Philippa Crane comes down the ladder backwards, with a charcoal stick between her teeth.

“Two of them I've got,” she says. “They're in the bath. That leaves three. Harl's got one, and he's only next door, at the kiln. There should be one in the Iron Pools, assuming that nothing's eaten it. And it's the Tolleys who've got the last. They're charcoal burners. You'll find them in the wood.

“With four, I'd be able to tell you how much the new one's likely to weigh. With all five, I could tell you how much it weighs.” She glances up through the hole in her roof. “It may miss us,” she says. “Then again it may not. You've no idea how I'd love to use another verb.”`],
        question: "What's the difference between four pieces and five?",
        choices: [
          { text: "With four her answer will be probable. With five it will be exact.", ok: true, result: "“IS LIKELY to be” and “IS”. There's only one piece between them, and perhaps a whole village. “If people ask,” says Philippa, “tell them the truth. Tell them that we don't know. They hate it. But don't promise them anything, will you? It's been done before, here.” She's put a bucket under a drip without looking. “Start with Harl,” she says. “Count your fingers afterwards.”" },
          { text: "With five she can stop the star.", ok: false, result: "Nobody can stop it. She only wants to KNOW. With four: “it IS LIKELY to be”, probable. With five: “it IS”, exact. There's one piece between them. “If people ask,” says Philippa, “tell them that we don't know. But don't promise them anything, will you? It's been done before, here. Start with Harl. Count your fingers afterwards.”" },
          { text: "There isn't any difference.", ok: false, result: "Listen to the verbs! With four: “it IS LIKELY to be”, probable. With five: “it IS”, exact. There's one piece between them, and perhaps a whole village. “If people ask,” says Philippa, “tell them that we don't know. But don't promise them anything, will you? It's been done before, here. Start with Harl. Count your fingers afterwards.”" },
        ] },
      { type: "talk", at: "lens_kiln", npc: HARL, go: "Bargain with Harl Garrick at the kiln",
        scene: "In a lens grinder's workshop. His kiln has burnt for eleven years on a piece of a fallen star. The player needs that piece for the astronomer and haggles with Harl, who asks for fifteen shards and is worried about what will happen to his kiln.",
        open: ["“You'll be here for my star,” says Harl Garrick. He's polishing a lens, and one of his eyes looks enormous through it. “Fifteen shards. By next week it'll be twenty.”",
          "“You have come about my star,” says Harl Garrick, who makes lenses, the pieces of glass for telescopes. He is holding one up, and you see one enormous eye through it. “Fifteen shards. Next week it will be twenty.”",
          "“You'll have come about my star,” says Harl Garrick. He's holding up a lens, and there's an enormous eye in it. “Fifteen shards. This time next week it'll have gone up to twenty.”"],
        goals: [
          { id: "why", text: "Tell him what the piece is for", rule: "The player has explained that the astronomer needs it to calculate the weight of the new star." },
          { id: "cold", text: "Calm his fears about the kiln", rule: "The player has talked about what will happen to the kiln, or offered to bring the piece back." },
          { id: "deal", text: "Agree on a price or a loan", rule: "The player has made an offer, a lower price or proposed borrowing it." },
        ],
        script: [
          { say: ["“What does she want it for?” asks the big eye.", "“And why does she want it?” asks the enormous eye.",
          "“And what might she be wanting it for?” enquires the enormous eye."], options: {
            easy: [
              { text: "“She's going to weigh it. The next star might hit us.”", ok: true, why: "“She's going to”: a plan. “Might”: a possibility. Both right. He puts down the lens." },
              { text: "“She's going to weigh it. The next star might to hit us.”", ok: false, why: "After “might”, no “to”: “might HIT us”." },
              { text: "“She goes to weigh it. The next star might hit us.”", ok: false, why: "A plan: “she's GOING to weigh it”." }],
            mid: [
              { text: "“She's going to weigh it. The next star might hit us.”", ok: true, why: "“Going to” for a plan, “might” for a possibility." },
              { text: "“She's going to weighs it. The next star might hit us.”", ok: false, why: "After “going to” we use the basic verb." },
              { text: "“She's going to weigh it. The next star might to hit us.”", ok: false, why: "After “might” we don't use “to”." }],
            full: [
              { text: "“To weigh it. There's every chance that the next one will land on your roof.”", ok: true, why: "“There's every chance that…”: very probable. He looks at his roof, and puts down the lens." },
              { text: "“To weigh it. There's every chance of the next one will land on your roof.”", ok: false, why: "“Every chance THAT it will land”, or “every chance OF its landing”." },
              { text: "“To weigh it. It's every chance that the next one will land on your roof.”", ok: false, why: "“THERE'S every chance that…”" }] } },
          { say: ["“And my kiln?” says Harl. “I'll have thirty lenses in there on Friday. What if it goes cold?”", "“And what will happen to my oven?” says Harl. “On Friday I will have thirty lenses in there. What if it goes cold?”",
          "“And what's to become of my kiln?” says Harl. “Come Friday I'll be having thirty lenses in there. Supposing it goes cold on me?”"], options: {
            easy: [
              { text: "“You'll have it back by Friday.”", ok: true, why: "“BY Friday”: on Friday or before. Exactly what he needed to hear." },
              { text: "“You'll have it back until Friday.”", ok: false, why: "“Until Friday” = up to Friday, and then not. “BY Friday” = not later." },
              { text: "“You'll to have it back by Friday.”", ok: false, why: "“You'll HAVE it back.”" }],
            mid: [
              { text: "“You'll have it back by Friday.”", ok: true, why: "“By Friday” means on Friday or before." },
              { text: "“You'll have it back until Friday.”", ok: false, why: "“Until” is for something that continues. Here it is “by”." },
              { text: "“You'll to have it back by Friday.”", ok: false, why: "After “will” we use the verb without “to”." }],
            full: [
              { text: "“She'll have finished with it long before Friday.”", ok: true, why: "“Will have finished”: finished before a time in the future. Exactly what he needed to hear." },
              { text: "“She'll have finish with it long before Friday.”", ok: false, why: "“She'll have FINISHED.”" },
              { text: "“She'll be finished with it long since Friday.”", ok: false, why: "“Long BEFORE Friday.” “Since” looks backwards." }] } },
          { say: ["“Hm,” says Harl. “So it's a loan. Loans cost money too. Ten.” He's enjoying himself.", "“Hm,” says Harl. “So you want to borrow it? That has a price too, you know. Ten shards.” You can see that he is having a wonderful morning.",
          "“Hm,” says Harl. “A loan, is it? There's a price on those as well, you know. Say ten.” You can see that he hasn't had such a nice morning for weeks."], options: {
            easy: [
              { text: "“If the star falls here, ten shards won't help you. Five?”", ok: true, why: "“If the star FALLS… WON'T help”: first conditional. And five is what he'd wanted from the start." },
              { text: "“If the star will fall here, ten shards won't help you. Five?”", ok: false, why: "After “if”, the present: “if the star FALLS”." },
              { text: "“If the star falls here, ten shards don't will help you. Five?”", ok: false, why: "“WON'T help you.”" }],
            mid: [
              { text: "“If the star falls here, ten shards won't help you. Five?”", ok: true, why: "First conditional: “if” + present, “won't” + verb." },
              { text: "“If the star will fall here, ten shards won't help you. Five?”", ok: false, why: "We don't use “will” after “if”." },
              { text: "“If the star falls here, ten shards don't will help you. Five?”", ok: false, why: "The negative future is “won't”." }],
            full: [
              { text: "“Should it come down here, you're unlikely to be spending them. Five?”", ok: true, why: "“Should it come down” = if it comes down. “Unlikely to be”: beautifully cool. Five is what he'd wanted from the start." },
              { text: "“Should it comes down here, you're unlikely to be spending them. Five?”", ok: false, why: "“Should it COME down”: base form." },
              { text: "“Should it come down here, you're unlikely that you spend them. Five?”", ok: false, why: "“You're unlikely TO spend them.”" }] } },
        ],
        end: ["He takes the piece out of the kiln with long tongs. It's as big as a loaf, and black, with a little blue in the cracks. “One thing,” says Harl. He isn't smiling now. “I put it in the middle of the kiln every evening. And every morning it's over THERE.” He points at the wall. “Always the same side. The side where the well is. I turned the kiln round once. Next morning it was at the other end.” He gives you the tongs. “I expect it's nothing,” he says.",
          "He takes it out of the oven with long metal tongs. It is as big as a loaf of bread, black, with a little blue light in its cracks. “One thing,” says Harl, and he has stopped smiling. “Every evening I put it in the middle. And every morning it is over there.” He points at a wall. “Always on the side that is near the Starwell, the hole where the star fell. Once I turned the oven round. The next morning it had moved to the other end.” He gives you the tongs. “Probably it is nothing,” he says.",
          "He draws it out of the kiln with a pair of long tongs. It's about the size of a loaf, black, with a trace of blue down in the cracks. “There is one thing,” says Harl, and he's not smiling any more. “Every evening I set it dead in the middle. And come the morning, it'll be over there.” He nods at the wall. “It's always that side, the side towards the well. I had the kiln turned about once. Next morning it was up at the other end.” He hands you the tongs. “I dare say that it's nothing,” he says."],
        fail: "“Sixteen,” says Harl, happily. He picks up the lens again, and the eye comes back. You haven't persuaded it." },
      { type: "fight", at: "iron_pools", foes: [golem], go: "Get the piece out of the Iron Pools", text: "You can see it, down in the red water, shining a little. You take off your boots, as they're trying to get there first. But when you put in your arm, something takes your hand, as if it wanted to be introduced. It comes up slowly. It's made of the same black stone, still hot, and the water runs off it in steam. It's been lying here for eleven years with one piece of star in its chest. It isn't likely to give it to you.", won: "It falls to pieces, and most of them are only stone. One isn't. You put it down on the bank while you look for your boots. When you turn round, it has moved. It's only a hand's breadth. You put it back, and you watch it. It rolls. There isn't any slope." },
      { type: "read", at: "glass_flats", title: "Tracks in the glass", prop: "ui_match", go: "Follow the tracks across the Glass Flats",
        text: [`There are lines in the black glass, long and thin, like the tracks of a sledge. There are dozens. Some are old, and some are quite new.

You walk along one of them. It starts at a hole, where a piece of star came down eleven years ago. The hole is empty. The track goes on over the glass, uphill, round a rock, and then straight ahead.

All of the lines are straight in the end, and all of them go to the same place.

You put down Harl's piece, and you let go. It turns round once, like a dog lying down. Then it starts to roll.`,
        `There are long thin lines cut into the black glass of the ground, as if somebody had pulled a sledge over it. Some are old and some are only a few days old.

You follow one. It starts in a hole, where a piece of the star must have fallen eleven years ago, and now there is nothing there. From there it goes uphill, round a rock, and then in a perfectly straight line.

All the lines become straight in the end, and they all go in the same direction.

You put Harl's piece on the ground and take your hand away. It turns round once, like a dog before it lies down. Then it starts to roll.`,
          `There are lines scored in the black glass, long fine ones, as if somebody had been out with a sledge. There must be dozens of them. Some are old, and some can't be more than a few days.

You take one and follow it. It begins at a hollow, where a bit of the star must have come down eleven years ago, and where there's nothing now. From there it goes off across the glass, uphill, round a rock, and after that dead straight.

They all run straight in the end. They all run the same way, too.

You set down Harl's piece, and take your hand off it. It turns once on the spot, like a dog that's about to lie down. And then it begins to roll.`],
        question: "What must have made these tracks?",
        choices: [
          { text: "The pieces themselves. Something must be pulling them to the Starwell.", ok: true, result: "“Must have”: you're sure, though you didn't see it. They go UPHILL. They go round rocks. They aren't falling: they're being called! You catch Harl's piece just in time, and you put it in the bag, and tie the bag. It pulls a little on your shoulder, always to the same side. You'll have to tell Philippa. There's only one piece left now. It's in the wood." },
          { text: "They must have rolled down the slope.", ok: false, result: "Look again: the track goes UPHILL, and round a rock! Nothing falls like that. Something must be CALLING them, and it must be in the Starwell. You catch Harl's piece just in time, and you put it in the bag, and tie the bag. It pulls a little on your shoulder, always to the same side. There's only one piece left now. It's in the wood." },
          { text: "Somebody must have been skating.", ok: false, result: "On one skate, from a hole, up a hill? It's the PIECES which have made the tracks. Something must be CALLING them, and it must be in the Starwell. You catch Harl's piece just in time, and you put it in the bag, and tie the bag. It pulls a little on your shoulder, always to the same side. There's only one piece left now. It's in the wood." },
        ] },
      { type: "choose", at: "leaning_wood", save: "fragment", go: "Ask the Tolleys for the last piece", npc: TOLLEY,
        text: [`The Tolleys' hut leans the same way as the trees. Hester Tolley doesn't ask you to sit down.

“I know who you are,” she says. “You're collecting them.”

She opens a curtain. There's an old man in a bed. He's as thin as a coat on a hook. Under the bed, in an iron pan, there's a piece of star, and the blankets over it are moving a little in the warm air.

“That's my grandfather,” says Hester. “The doctor said that he wouldn't see last winter. That was before we'd put it under him. If it goes, he'll be cold by tonight. He might last a week. He might not.”

The old man opens one eye. “What does the young lady want it for?” he asks. “The one with the saucepans?”`,
        `The Tolleys' hut is leaning to one side, like the trees. Hester Tolley doesn't offer you a chair.

“I know who you are,” she says. “You are collecting them.”

She opens a curtain. A very thin old man is lying in a bed. Under the bed, in an iron pan, there is a piece of the star, and it keeps him warm.

“That is my grandfather,” says Hester. “The doctor said that he would not live through last winter. That was before we put the stone under him. If you take it, he will be cold by tonight. He might live for another week. Or he might not.”

The old man opens one eye. “Why does the young lady want it?” he asks. “The one with the home-made observatory?”`,
          `The Tolleys' hut has the same lean on it as the trees. Hester Tolley doesn't offer you a chair.

“I know who you'll be,” she says. “You're the one who's collecting them.”

She draws back a curtain. There's an old man lying there, as thin as a coat on a peg. In an iron pan beneath the bed there's a piece of star, and the edge of the blanket is stirring in the warm.

“That's my grandfather,” says Hester. “According to the doctor, he wasn't going to see last winter out. That was before we thought of putting it under him. If it goes, he'll be cold by nightfall. He might last the week. Then again, he mightn't.”

The old man opens one eye. “What would the young lady be wanting it for?” he asks. “Her with the saucepans?”`],
        question: "What do you do?",
        choices: [
          { id: "leave", text: "Leave it where it is. Philippa will have to write “is likely to be”.", result: "“Likely,” says Philippa that evening. She sighs, and she writes it, and she underlines it. “It's a good word, really. It's an honest one.” The next day somebody knocks at the door of the Low Lens. It's Hester Tolley, with a sack of charcoal for the stove, and a coat. “It's for whoever that was,” she says. “It's lined with ash from under his bed. He says that if you're going where he thinks you're going, you'll be wanting it.”", gift: { items: ["amulet"] } },
          { id: "take", text: "Take it. If the star falls, everybody will die, and he will too.", result: "He's the one who says yes. “Let them have it, Hester,” says the old man. “I'd like to know, myself.” She doesn't say anything. She holds the door open, and she looks at a tree. That night Philippa puts five pieces in the bath, and they fit together with a click. “It IS,” she says, and she's laughing. “It's not ‘likely’. It IS!” In the Leaning Wood they've put bricks in the bed, hot from the fire. You have to change them every hour.", gift: { shards: 13 } },
        ] },
    ],
    epilogueOn: "fragment",
    epilogue: { leave: "The report of the Low Lens says that the star “is likely to weigh rather more than the first”. Old Mr Tolley has read it in bed. He's asked for the next one.", take: "The report of the Low Lens gives the weight of the star to the last pound. In the wood the Tolleys take turns with the bricks. They haven't lost him yet." },
    reward: { xp: 265, shards: 10, items: ["potion", "scroll"], piece: "orrow_belt", best: ["aegis"] },
  },

  m20_2: {
    code: "M20-2", bestAt: 6, title: "Nobody Leaves Before Supper", kind: "Evacuation", minutes: 15,
    about: "A star may fall on a village. The carts are ready. Nobody wants to get in.",
    intro: [`Hunter,

There's a village called Cinderwick at the bottom of the crater. If the new star falls, it'll fall there.

Captain Bryony Sallow has got eleven carts ready at Rimgate. She could take everybody out in one night. She's been down to the village three times. The first time they gave her tea. The second time they gave her strawberries. The third time they'd locked the door.

She thinks that they're stubborn. I've lived a long time, and I've met very few people who are stubborn for no reason.

Go and find out what the reason is.

And please don't tell them anything that you don't know. I think that somebody may have done that before.`,
      `Hunter,

At the bottom of the crater, the big hole that the first star made, there is a village called Cinderwick. If the new star falls, it will fall there.

Captain Bryony Sallow has eleven carts waiting at Rimgate, the gate at the top, and she could take everybody away in one night. She has been to the village three times. The first time they gave her tea, and the second time strawberries. The third time they locked their doors.

She thinks that they are just stubborn. I have lived a long time, and I have met very few people who were stubborn for no reason.

Try to find their reason.

And please don't tell them anything that you don't really know. I think that somebody has done that before.`,
          `Hunter,

At the bottom of the crater there's a village called Cinderwick, and if the new star does come down, it's there that it'll be coming down.

Captain Bryony Sallow's got eleven carts standing by at Rimgate, and could have the whole place out in a night. She's been down there three times now. The first time they gave her tea, and the second time strawberries. By the third they'd taken to locking the door.

She puts it down to stubbornness. I've been about for a good while, and I can't have met more than two or three people who were stubborn for no reason at all.

See if you can find out what theirs is.

And I'd ask you not to tell them anything that you don't actually know. I've an idea that somebody may have tried that already.`],
    steps: [
      { type: "read", at: "rimgate", title: "Eleven empty carts", npc: BRYONY, go: "Speak to Bryony Sallow at Rimgate",
        text: [`Bryony Sallow is sitting on the first of eleven carts. The horses have fallen asleep.

“Sixty-three people,” she says. “Forty-one cats. It's four hours to the other side of the hill. If they leave by ten, they'll have got over the top before midnight. If they leave at eleven, they won't.

“I said to them: ‘You've got to go.’ They said: ‘That's what the last one said.’” She pushes back her hat. “I wasn't here for the last one. I only drive carts. The gardener speaks for them. He's up on the terraces. He's got a radish. You can't miss him.”`,
        `Bryony Sallow is sitting on the first of her eleven carts. The horses are asleep.

“Sixty-three people,” she says, “and forty-one cats. It takes four hours to get to the other side of the hill. If they leave at ten, they will be safe before midnight. If they leave at eleven, they won't.

“I told them that they had to go. ‘The last one said that too,’ they answered.” She pushes her hat back. “I wasn't here for the last one. I only drive the carts. A gardener speaks for them. You will find him up on the terraces, the garden steps. He is always eating a radish.”`,
          `Bryony Sallow's up on the first of eleven carts. The horses have nodded off.

“Sixty-three people,” she says, “and forty-one cats. It's a four-hour haul to the far side of the hill. Leaving by ten, they'll have been over the top before midnight. Leaving at eleven, they won't.

“I told them that they'd got to go. ‘That's what the last one said,’ they told me.” She tips back her hat. “I wasn't about for the last one. I'm just the carts. It's the gardener who does their talking. You'll find him up on the terraces. He'll be eating a radish.”`],
        question: "What do you want to find out?",
        choices: [
          { text: "What happened the last time that somebody told them to leave.", ok: true, result: "“‘That's what the last one said,’” you repeat. “What last one?” Bryony stops scratching the horse. “I never asked,” she says slowly. “I thought that they were just being difficult.” She looks down at the lights of the village. “Eleven years I've been driving people about,” she says, “and I never asked.” Then she gives you an apple for the road, and one for the gardener, in case he'd like a change." },
          { text: "Whether there's room for the cats.", ok: false, result: "Forty-one cats will find room for themselves. Listen to what they SAID: “That's what the last one said.” What last one? Bryony stops scratching the horse. “I never asked,” she says slowly. “I thought that they were just being difficult.” She gives you an apple for the road, and one for the gardener, in case he'd like a change." },
          { text: "How fast the horses are.", ok: false, result: "They're asleep. That fast. Listen to what the people SAID: “That's what the last one said.” What last one? Bryony stops scratching the horse. “I never asked,” she says slowly. “I thought that they were just being difficult.” She gives you an apple for the road, and one for the gardener, in case he'd like a change." },
        ] },
      { type: "talk", at: "warm_terraces", npc: GOODWIN, go: "Speak to Goodwin Marl on the Warm Terraces",
        scene: "On green, steaming garden steps in a crater. Goodwin Marl, a gardener, speaks for the villagers who won't leave although a star may fall. Four years ago they obeyed a false alarm and their houses were emptied. The player has to find out why they stay and tell him honestly how likely it is.",
        open: ["“You're going to tell me that it's going to fall,” says a man with a radish. “They always tell me what's GOING to happen. Mind the lettuce.”",
          "“I suppose that you are going to tell me what will happen,” says a man with a radish, a small red vegetable. “People always do. Be careful with the lettuces.”",
          "“You'll be about to tell me what's going to happen,” says a man with a radish. “They always do. Mind the lettuce.”"],
        goals: [
          { id: "last", text: "Ask what happened last time", rule: "The player has asked about the previous alarm or why they won't leave." },
          { id: "honest", text: "Tell him honestly how likely it is", rule: "The player has expressed the danger as a probability or admitted that they do not know for sure." },
          { id: "need", text: "Ask what would change his mind", rule: "The player has asked what they would need in order to leave, or offered a solution such as guards." },
        ],
        script: [
          { say: ["You've stepped on a lettuce. He looks at it, and then at you, and waits.", "You have stepped on a lettuce. He looks at it, then at you, and waits.",
          "You've trodden on a lettuce. He considers it, and he considers you, and he waits."], options: {
            easy: [
              { text: "“I won't tell you anything yet. What happened last time?”", ok: true, why: "“I won't” + a question in the past: “what HAPPENED?” He stops chewing." },
              { text: "“I won't tell you anything yet. What did happened last time?”", ok: false, why: "“What HAPPENED?” (“What” is the subject: no “did”.)" },
              { text: "“I don't will tell you anything yet. What happened last time?”", ok: false, why: "The negative of “will” is “WON'T”." }],
            mid: [
              { text: "“I won't tell you anything yet. What happened last time?”", ok: true, why: "“What happened?” has no “did”, because “what” is the subject." },
              { text: "“I won't tell you anything yet. What did happen the last time ago?”", ok: false, why: "We don't use “ago” with “the last time”." },
              { text: "“I won't to tell you anything yet. What happened last time?”", ok: false, why: "After “won't” we use the verb without “to”." }],
            full: [
              { text: "“I'd sooner hear what happened to you last time.”", ok: true, why: "“I'd sooner” + base form = I'd rather. He stops chewing." },
              { text: "“I'd sooner to hear what happened to you last time.”", ok: false, why: "“I'd sooner HEAR”, without “to”." },
              { text: "“I'd sooner hear what did happen you last time.”", ok: false, why: "“What happened TO you.”" }] } },
          { say: ["“Four years ago,” says Goodwin Marl. “‘It will DEFINITELY fall,’ they said. So we all went. It didn't. And when we came home, they'd taken everything. They'd taken my mother's clock. They took the DOORS.” He bites the radish. “So. Will it fall?”", "“It was four years ago,” says Goodwin Marl. “They told us: ‘It will definitely fall.’ So we all left. It never fell. And when we came back, thieves had taken everything. My mother's clock. Even the doors.” He bites the radish. “So tell me,” he says. “Is it going to fall?”",
          "“It'd be four years ago,” says Goodwin Marl. “‘It will definitely fall,’ we were told, so off we all went. Well, it never did. And by the time we'd got home, we'd been cleaned out. My mother's clock had gone. They'd even had the doors.” He bites into the radish. “So let's hear it,” he says. “Is it going to fall?”"], options: {
            easy: [
              { text: "“I don't know. It might fall, and it might not.”", ok: true, why: "“Might” and “might not”. It's the truth. He looks at you for the first time." },
              { text: "“I don't know. It might falls, and it might not.”", ok: false, why: "“It might FALL.” After “might”, never an -s." },
              { text: "“I don't know. It might fall, and it not might.”", ok: false, why: "“It might NOT.”" }],
            mid: [
              { text: "“I don't know. It might fall, and it might not.”", ok: true, why: "“Might” and “might not” for two possibilities." },
              { text: "“I don't know. It might to fall, and it might not.”", ok: false, why: "After “might” there is no “to”." },
              { text: "“I don't know. It can fall, and it can't.”", ok: false, why: "For a possibility in the future we use “might”." }],
            full: [
              { text: "“It may well. I wouldn't put it any higher than that.”", ok: true, why: "“May well”: rather probable, and no more than that. He looks at you for the first time." },
              { text: "“It well may to. I wouldn't put it any higher than that.”", ok: false, why: "“It MAY WELL.” No “to”." },
              { text: "“It may well. I wouldn't put it no higher than that.”", ok: false, why: "One negative: “wouldn't put it ANY higher”." }] } },
          { say: ["“Well,” says Goodwin. “That's the first time that anybody has said THAT.” He gives you a radish. It seems to be an honour.", "“Well,” says Goodwin. “I never thought that I would hear one of you say that.” He gives you a radish. You understand that this is an honour.",
          "“Well, now,” says Goodwin. “I never thought I'd live to hear one of you say that.” He hands you a radish. You gather that it's an honour."], options: {
            easy: [
              { text: "“Would you go if somebody watched your houses?”", ok: true, why: "“WOULD you… if somebody WATCHED…?”: second conditional. He chews, slowly." },
              { text: "“Would you go if somebody would watch your houses?”", ok: false, why: "After “if”, the past: “if somebody WATCHED”." },
              { text: "“Will you went if somebody watched your houses?”", ok: false, why: "“WOULD you GO if somebody watched…?”" }],
            mid: [
              { text: "“Would you go if somebody watched your houses?”", ok: true, why: "Second conditional: “would” + verb, “if” + past." },
              { text: "“Would you go if somebody would watch your houses?”", ok: false, why: "We don't use “would” after “if”." },
              { text: "“Will you go if somebody watched your houses?”", ok: false, why: "With “if” + past we use “would”." }],
            full: [
              { text: "“What would it take to get you as far as the rim?”", ok: true, why: "“What would it take to…?”: what's needed. And you only said “as far as the rim”. He chews, slowly." },
              { text: "“What would it take for get you as far as the rim?”", ok: false, why: "“What would it take TO get you…?”" },
              { text: "“What would take it to get you as far as the rim?”", ok: false, why: "“What would IT TAKE to…?”" }] } },
        ],
        end: ["“It's not only the doors,” says Goodwin. He puts his hand flat on the ground. “Feel that?” There's a hum, very low, more in your bones than in your ears. “None of us can sleep without it. My sister moved to the coast. She came back in a week. She said that it was like trying to sleep with the light on.” He takes his hand away. It seems to take him a moment. “There's a meeting tonight,” he says. “After supper. Come and say what you said to me. Nothing more than that. And nothing less.”",
          "“It isn't only the doors,” says Goodwin. He puts his hand flat on the ground. “Can you feel that?” There is a hum, a very low sound that you feel in your bones. “None of us can sleep without it. My sister went to live on the coast. She was back after a week. She said that it was like sleeping with a lamp in your face.” He takes his hand away slowly. “There is a meeting tonight, after supper,” he says. “Come and tell them what you told me. No more, and no less.”",
          "“It isn't just the doors, mind,” says Goodwin. He lays his palm on the ground. “Do you feel that?” There's a hum, so low that it's less in your ears than in your bones. “There isn't one of us can sleep without it. My sister went off to live on the coast. She was back inside the week. Like trying to sleep with the light on, she said.” He takes his hand away. He seems to have to think about it first. “There's to be a meeting tonight,” he says. “After supper. You come, and you say to them what you've said to me. Don't make it any more than it is. Nor any less.”"],
        fail: "“That's what the last one said,” says Goodwin Marl, and he goes back to his lettuces. He's left you a radish, however. You think that it means “try again”." },
      { type: "read", at: "fogkeepers_hut", title: "Which night?", npc: DILYS, go: "Ask Dilys Quillon about the weather",
        text: [`Dilys Quillon has written down the weather every night for eleven years. She hasn't had a holiday. She says that the weather hasn't either.

“You'll want a clear night for the carts,” she says. “Let me see.
TONIGHT it's bound to be clear. Smell that.
TOMORROW it could go either way.
THURSDAY there's hardly any chance of seeing your own horse.”

She licks her charcoal stick. “And whatever you do, lock up the goats,” she says. “Something's been coming at night. It doesn't eat them. It only drinks them.”`,
        `Dilys Quillon has written down the weather every night for eleven years. She has never had a holiday, and she says that the weather hasn't had one either.

“You want a clear night for the carts,” she says. “Well. Tonight is bound to be clear. You can smell it. Tomorrow could go either way. And on Thursday there is hardly any chance that you will see your own horse.”

She puts the charcoal stick in her mouth for a moment. “And take those goats inside,” she says. “Something has been coming at night. It doesn't eat them. It only drinks their blood.”`,
          `Dilys Quillon's been taking down the weather every night for eleven years. She's never had a holiday. Nor, she says, has the weather.

“You'll be wanting it clear for the carts,” she says. “Now then. Tonight it's bound to be. You've only to smell it. Tomorrow could go either way. And by Thursday I'd say that there's precious little chance of seeing your own horse.”

She licks the charcoal stick. “And whatever else you do, get those goats in,” she says. “There's something that's been coming round at night. It doesn't eat them. It just drinks them.”`],
        question: "When should the carts leave?",
        choices: [
          { text: "Tonight. It's bound to be clear.", ok: true, result: "“BOUND to be” = it's certain. “Could go either way” = fifty-fifty. “Hardly any chance” = no. So it's tonight, and the meeting's tonight too. “Then I'd hurry,” says Dilys. She's looking out of the window with her telescope, down at the village, not up. “There are lights in Cinderwick,” she says. “There are lights in the houses of people who are sitting here in front of me, in the inn.” She gives you the telescope. “Looters,” she says. “They've come early this year.”" },
          { text: "Tomorrow.", ok: false, result: "“It could go EITHER WAY”: fifty-fifty, and on a mountain road! TONIGHT is “BOUND to be clear”: certain. “Then I'd hurry,” says Dilys. She's looking out of the window with her telescope, down at the village, not up. “There are lights in Cinderwick,” she says, “in houses where nobody's at home.” She gives you the telescope. “Looters. They've come early this year.”" },
          { text: "On Thursday.", ok: false, result: "“HARDLY any chance of seeing your own horse”! It'll be fog. TONIGHT is “BOUND to be clear”: certain. “Then I'd hurry,” says Dilys. She's looking out of the window with her telescope, down at the village, not up. “There are lights in Cinderwick,” she says, “in houses where nobody's at home.” She gives you the telescope. “Looters. They've come early this year.”" },
        ] },
      { type: "fight", at: "cinderwick", foes: [looter], go: "Drive the looters out of Cinderwick", text: "Everybody has gone to the inn for the meeting, and the doors aren't locked, because they never are. In the third house somebody's filling a sack by the light of the floor. He's got a black scarf over his face, and an iron bar. He's already packed a clock. “You're too early,” he says, quite annoyed. “They haven't been told to leave yet. It's always AFTER they've been told.” Then he thinks about what he's just said, and he lifts the bar.", won: "You bring him into the inn by his scarf, with the sack. Nobody says anything. Goodwin Marl takes the clock out. He turns it over, and he winds it, and it begins to tick. It's been four years. “Well,” he says, after a bit. “You'd better tell us, then.” Sixty-three faces turn round to you, and forty-one cats." },
      { type: "choose", at: "cinderwick", save: "evac", go: "Speak at the meeting in Cinderwick", npc: GOODWIN,
        text: [`The inn is hot and full. They've made you stand on a table.

Bryony Sallow is at the door, with her watch in her hand. It's a quarter past nine. She's making signs at you: HURRY.

If you say, “It will definitely fall tonight”, they'll be in the carts in ten minutes. They believe you, now. They'd be safe. You only need one small word. But it isn't true. You don't know.

If you say what you know, they'll talk about it. They'll talk about it until there's hardly any time left. Some of them may stay. And every one of them will remember which it was that you said.

Goodwin Marl's sitting in the front row. He's looking at you as he'd look at a sky.`,
        `The inn is hot and full, and they have put you on a table.

Bryony Sallow is standing by the door and looking at the sky. It is a quarter past nine. She is making signs to you which mean “hurry”.

If you say that the star will definitely fall tonight, they will be in the carts in ten minutes. They believe you now. They would be safe. It is only one small word, but it is not true, because you don't know.

If you tell them only what you know, they will want to discuss it until there is almost no time. Some people may decide to stay. And everybody in this room will remember what you said.

Goodwin Marl is sitting at the front. He is watching you as carefully as he watches the sky.`,
          `The inn's hot, and it's packed, and they've got you up on a table.

Bryony Sallow's by the door, watch in hand. It's a quarter past nine. She's signalling to you, and what she's signalling is “hurry”.

Tell them that it will definitely fall tonight, and inside ten minutes they'll be sitting in those carts. They believe you now. They'd be out of it. All it needs is the one small word, and it isn't true. You don't know.

Tell them what you do know, and they'll want to discuss it. They'll go on discussing it until there's barely time. There may be some who won't come at all. And there's nobody in this room who won't remember which of the two you said.

Goodwin Marl's in the front row. He's watching you the way he'd watch the sky.`],
        question: "What do you tell them?",
        choices: [
          { id: "doubt", text: "“It may well fall. I don't know. By midnight the road will have closed.”", result: "It takes them forty minutes. There's shouting. Somebody cries. At five to ten Goodwin Marl stands up. “It might not,” he says. “I'll be cross if it doesn't. I'd be crosser if it did.” He puts on his hat. They walk up to the rim together, all sixty-three, and the star goes over, high and green, and it doesn't fall. Not that night. Nobody shouts at you. The next evening they walk up again, without being asked. They've brought lamps. “It might tomorrow,” Goodwin says.", gift: { items: ["aegis"] } },
          { id: "certain", text: "“It will definitely fall tonight. There's no doubt at all.”", result: "They run. In nine minutes there isn't a cat left in Cinderwick. They stand up on the rim in their nightshirts, holding each other's hands, and the star goes over, high and green, and it doesn't fall. It's very quiet. “‘Definitely,’” says Goodwin Marl. He doesn't say it loudly. They turn the carts round. In the morning there's a radish on your doorstep, with one bite out of it. The next time that somebody tells them to leave, they won't even get up.", gift: { shards: 12 } },
        ] },
    ],
    epilogueOn: "evac",
    epilogue: { doubt: "Every evening the people of Cinderwick walk up to the rim, with their pillows and their lamps. There's a new sign over the inn: “PERHAPS”.", certain: "The people of Cinderwick have gone home. They're polite to strangers. They nod, and they say “definitely”, and they go on with their supper." },
    reward: { xp: 285, shards: 11, items: ["potion", "aegis"], piece: "orrow_boots", best: ["scroll"] },
  },

  m20_3: {
    code: "M20-3", bestAt: 6, title: "A Margin of Error", kind: "Mystery", minutes: 15,
    about: "Two observatories, one star, two different answers. Somebody has changed the numbers.",
    intro: [`Hunter,

There are two observatories in Orrowmere, and they've both measured the same star on the same nights.

Meridian House is old and famous. It says that the star will miss us. The Low Lens is young and poor. It says that the star is going to hit us.

They can't both be right. Each of them says that the other one has been lying. Tomorrow the tables are going to be printed, and then sixty people will have to decide whether to leave their homes.

Somebody's numbers are wrong. Find out whose, and find out why.

Don't look only for a thief. In my experience there are three reasons for a false number. People want money. People make mistakes. And there's a third one, which is much sadder, and I'll let you find it yourself.`,
      `Hunter,

There are two observatories at Orrowmere, places where people study the stars, and both have been measuring the new star on the same nights.

Meridian House is old and famous, and they say that the star will miss us. The Low Lens is new and has no money, and they say that it will not.

They can't both be right, and each one says that the other has changed the numbers. Tomorrow the tables of numbers will be printed, and with them about sixty people will decide if they leave their homes.

Somebody's numbers are wrong. I want to know whose, and why.

Don't only look for a bad person. I know three reasons for a false number. One is money and another is carelessness. The third is much sadder, and you will have to discover it yourself.`,
          `Hunter,

There are two observatories at Orrowmere, and the pair of them have been measuring the same star on the same nights.

Meridian House is old and celebrated, and according to them it'll miss us. The Low Lens is young and hasn't got a bean, and according to them it won't.

They can't both be right. Each says that the other must have been cooking the figures. Tomorrow the tables go to be printed, and on the strength of them some sixty people will be deciding whether or not to leave home.

Somebody's got their numbers wrong. I'd like to know whose, and I'd like to know why.

I shouldn't go looking for a villain, or not only. I've known three reasons for a false figure. One's money, and one's carelessness. The third's a good deal sadder than either, and you may as well come to it on your own.`],
    steps: [
      { type: "read", at: "low_lens", title: "Two tables", npc: PHILIPPA, go: "Compare the two tables at the Low Lens",
        text: [`Philippa has pinned the two tables to the wall, one beside the other.

“Mine,” she says. “NIGHT 1: 41.3. NIGHT 2: 42.8. NIGHT 3: 44.1. NIGHT 4: 45.7. It's getting closer all the time.

“Theirs. NIGHT 1: 40.0. NIGHT 2: 42.8. NIGHT 3: 40.5. NIGHT 4: 45.7.” She puts her finger on them. “Look at it! On the even nights we agree. On the odd nights they've got something quite different. If you put it all together, it looks as if the star was turning away.

“Somebody over there must be changing them,” says Philippa. “There's an assistant called Rook. He has the keys, and he owes money to everybody in the crater.”`,
        `Philippa has put the two tables side by side on the wall.

“This is ours,” she says. “First night, 41.3. Second, 42.8. Third, 44.1. Fourth, 45.7. It is getting closer all the time.

“And this is theirs. First night, 40.0. Second, 42.8. Third, 40.5. Fourth, 45.7.” She moves her finger down it. “Do you see? On the second and fourth nights we have the same numbers. On the first and third nights they have something completely different. If you add it all up, the star seems to be turning away.

“Somebody over there must be changing them,” says Philippa. “There is an assistant called Rook. He has the keys, and he owes money to everybody.”`,
          `Philippa's got the two tables pinned up side by side.

“This is ours,” she says. “First night, 41.3. Second, 42.8. Third, 44.1, and the fourth, 45.7. It's getting nearer all the while.

“And that's theirs. First night, 40.0. Second, 42.8. Third, 40.5. Fourth, 45.7.” She runs a finger down it. “Do you see? On the even nights there's nothing between us. It's the odd ones where they've got something else altogether. Add it all up, and you'd think that the star was turning away.

“Somebody over there must be tampering with them,” says Philippa. “There's an assistant by the name of Rook. He's got the keys, and there can't be a soul in the crater that he doesn't owe money to.”`],
        question: "What's strange about Meridian House's table?",
        choices: [
          { text: "Only the odd nights are different: 1 and 3.", ok: true, result: "On nights 2 and 4 they agree to the last figure! So the telescope's fine. Something only goes wrong on the ODD nights. Who's at the telescope on the odd nights? “I hadn't looked at it like that,” says Philippa. “I'd only been angry.” You copy the numbers onto your sleeve. You notice another thing about them, but you can't say what it is. They're so… round." },
          { text: "All the numbers are different.", ok: false, result: "No: look at nights 2 and 4. 42.8 and 42.8. 45.7 and 45.7. The same! It's only on the ODD nights that something goes wrong. Who's at the telescope then? “I hadn't looked at it like that,” says Philippa. You copy the numbers onto your sleeve. You notice another thing about them, but you can't say what it is. They're so… round." },
          { text: "Nothing. The telescope must be broken.", ok: false, result: "A broken telescope would be wrong every night. Look at nights 2 and 4: they're the same! It's only on the ODD nights that something goes wrong. Who's at the telescope then? “I hadn't looked at it like that,” says Philippa. You copy the numbers onto your sleeve. You notice another thing about them, but you can't say what it is. They're so… round." },
        ] },
      { type: "talk", at: "meridian_house", npc: BASTIAN, go: "Question Bastian Rook at Meridian House",
        scene: "On the stairs of an old observatory. Bastian Rook, the night assistant, has debts and the keys and is the obvious suspect for changing the readings, but is innocent. He works the even nights; old Professor Thrale works the odd ones. The player questions him.",
        open: ["“You'll be here to arrest me,” says a thin young man with a bunch of keys. “It's all right. I've packed some bread and cheese.”",
          "“I suppose that you have come to arrest me,” says a thin young man with a ring of keys. “I was wondering when somebody would. I have packed some bread and cheese.”",
          "“You'll have come to arrest me, I expect,” says a thin young man with a bunch of keys. “I've been wondering when somebody would. I've packed some bread and cheese.”"],
        goals: [
          { id: "nights", text: "Find out who works on the odd nights", rule: "The player has asked about shifts, which nights he works, or who works the odd nights." },
          { id: "numbers", text: "Ask about the round numbers", rule: "The player has asked about the numbers, the readings or how they end." },
          { id: "worry", text: "Ask what he's worried about", rule: "The player has asked what he is hiding, whom he is protecting or what is worrying him." },
        ],
        script: [
          { say: ["He holds out his wrists to you. There's ink on them, and a bit of cheese.", "He holds out both hands, ready to be tied. There is ink on them, and a bit of cheese.",
          "He holds out both wrists. There's ink on them, and a certain amount of cheese."], options: {
            easy: [
              { text: "“Not yet. Which nights do you work?”", ok: true, why: "“Which nights DO you work?” He lowers his hands, surprised." },
              { text: "“Not yet. Which nights you work?”", ok: false, why: "“Which nights DO you work?”" },
              { text: "“Not yet. Which nights are you work?”", ok: false, why: "“DO you work” (habit), or “are you workING”." }],
            mid: [
              { text: "“Not yet. Which nights do you work?”", ok: true, why: "“Which” asks to choose among a group." },
              { text: "“Not yet. Which nights you work?”", ok: false, why: "A question needs “do”." },
              { text: "“Not already. Which nights do you work?”", ok: false, why: "The expression is “not yet”." }],
            full: [
              { text: "“You can't have done it. It isn't you who does the odd nights, is it?”", ok: true, why: "“Can't have done”: you're sure that he didn't. He lowers his hands, astonished." },
              { text: "“You mustn't have done it. It isn't you who does the odd nights, is it?”", ok: false, why: "When you're sure that something didn't happen: “CAN'T have done”." },
              { text: "“You can't have did it. It isn't you who does the odd nights, is it?”", ok: false, why: "“Can't have DONE.”" }] } },
          { say: ["“I do the EVEN nights,” says Bastian. “The professor does the odd ones. He's done them for fifty years. He's Lucan THRALE. He's on the stairs.” He means the portraits.", "“The even nights,” says Bastian: the second, the fourth and so on. “The professor works the odd ones, the first, the third. He has done it for fifty years. His name is Lucan Thrale, and his portrait is on the stairs.”",
          "“I'm evens,” says Bastian. “It's the professor who does the odds. He's been doing them for fifty years. That's Lucan Thrale. He's on the stairs.” It's the portraits that he means."], options: {
            easy: [
              { text: "“Why do all his numbers end in 0 or 5?”", ok: true, why: "That's what was strange! 40.0, 40.5. Bastian has gone very pale." },
              { text: "“Why all his numbers end in 0 or 5?”", ok: false, why: "“Why DO all his numbers end…?”" },
              { text: "“Why does all his numbers end in 0 or 5?”", ok: false, why: "Numbers = they: “why DO”." }],
            mid: [
              { text: "“Why do all his numbers end in 0 or 5?”", ok: true, why: "“Why do” + plural subject + verb." },
              { text: "“Why does all his numbers end in 0 or 5?”", ok: false, why: "“Numbers” is plural: “do”." },
              { text: "“Why all his numbers end in 0 or 5?”", ok: false, why: "A question needs “do”." }],
            full: [
              { text: "“Then it'll have been he who wrote down nothing but noughts and fives.”", ok: true, why: "“It'll have been he who…”: a guess about the past, with “will”. 40.0, 40.5. Bastian has gone very pale." },
              { text: "“Then it'll be been he who wrote down nothing but noughts and fives.”", ok: false, why: "“It'll HAVE been he who…”" },
              { text: "“Then it'll have been he who wrote down anything but noughts and fives.”", ok: false, why: "“NOTHING but” = only. “Anything but” = everything except!" }] } },
          { say: ["“You noticed,” says Bastian. He sits down on the stairs, under the ninth portrait. He's turning the keys round and round.", "“So you have noticed,” says Bastian. He sits down on the stairs under the last portrait and turns the keys in his hands.",
          "“You've noticed, then,” says Bastian. He sits down on the stairs, just below the ninth portrait, and turns the keys over and over."], options: {
            easy: [
              { text: "“You're worried about him, aren't you?”", ok: true, why: "“You're… AREN'T you?” Gentle. He nods." },
              { text: "“You're worried about him, isn't it?”", ok: false, why: "The tag repeats the verb: “you ARE…, AREN'T YOU?”" },
              { text: "“You're worried of him, aren't you?”", ok: false, why: "“Worried ABOUT him.”" }],
            mid: [
              { text: "“You're worried about him, aren't you?”", ok: true, why: "A positive sentence takes a negative tag." },
              { text: "“You're worried about him, don't you?”", ok: false, why: "The tag repeats the verb “be”: “aren't you?”" },
              { text: "“You're worried of him, aren't you?”", ok: false, why: "We are “worried about” somebody." }],
            full: [
              { text: "“You'd rather be arrested than have it come out, wouldn't you?”", ok: true, why: "“You'd rather… than…, WOULDN'T you?” Gentle, and quite right. He nods." },
              { text: "“You'd rather be arrested than have it come out, hadn't you?”", ok: false, why: "“You'd rather” = you WOULD rather: “wouldn't you?”" },
              { text: "“You'd rather being arrested than have it come out, wouldn't you?”", ok: false, why: "“You'd rather BE arrested.”" }] } },
        ],
        end: ["“He taught me to read,” says Bastian. “I was nine. I'd come to steal the lamp.” He wipes his nose. “I don't KNOW anything. I only know that on the ninth it was so foggy that I couldn't find the door. And there's a number for the ninth. He wrote one down.” He looks up at the portrait. “Ask Dilys about the fog,” he says. “She'll have written it down. She writes everything down. I hope that I'm wrong.”",
          "“He taught me to read,” says Bastian. “I was nine. I only came in because I saw the lamp.” He cleans his nose. “I don't know anything for sure. But on the ninth night the fog was so thick that I couldn't find the door. And there is a number for the ninth. He wrote one.” He looks up at the portrait. “Ask Dilys about the fog,” he says. “She writes everything down. I hope that I'm wrong.”",
          "“It was him that taught me to read,” says Bastian. “I was nine. It was the lamp that I'd come for.” He wipes his nose. “I don't know anything for certain. It's just that on the ninth it was so thick that I couldn't find the door. And there's a figure for the ninth. He's put one down.” He gazes up at the portrait. “I'd ask Dilys about the fog, if I were you,” he says. “She'll have it all written down. I'd give anything to be wrong.”"],
        fail: "“Shall I bring the bread and cheese, or will there be food?” asks Bastian. He isn't going to help you as long as he thinks that you've already decided." },
      { type: "fight", at: "fogkeepers_hut", foes: [chupa], go: "Ask about the fog at the Fogkeeper's Hut", text: "The goats are screaming. Dilys Quillon's standing in the door in her nightcap, with a poker. “It's on the roof!” she shouts. You look up. It's the size of a dog, but it isn't a dog. It has a row of spines down its back, and big red eyes, and no hair at all. In the south they've got a name for it: the goat-sucker. It leaves them lying in the grass without a mark, except for two small holes. It looks at the goats. Then it looks at your neck.", won: "It goes off over the glass in long jumps. “I'll put that down,” says Dilys. She opens her diary. “Goat-sucker, ten past one. And you wanted the fog.” She turns back the pages. “The FIRST, thick fog. The THIRD, thick fog. The NINTH, couldn't see the goat I was holding.” All three are odd nights, and on all three he'd written down a number. What did he SEE? “Nothing,” says Dilys. “There can't have been anything to see.”" },
      { type: "read", at: "lens_kiln", title: "The order book", prop: "ui_read", go: "Look at the order book in the kiln",
        text: [`Harl Garrick makes lenses for telescopes. He makes them for spectacles too. He turns the book round so that you can read it.

“MERIDIAN HOUSE, PROF. THRALE.
In the spring: one reading glass.
In the summer: one reading glass, stronger.
In the autumn: one reading glass, as strong as possible.
Last week: ‘Is there nothing stronger?’”

Under it there's a note, in very large, shaky letters: “I should be grateful if this could remain between us. L.T.”

“There ISN'T anything stronger,” says Harl. For once he isn't selling anything.`,
        `Harl Garrick makes lenses for telescopes, and also for glasses. He turns his order book so that you can read it.

“Meridian House, Professor Thrale,” it says. “Spring, one reading glass. Summer, one reading glass, stronger. Autumn, one reading glass, the strongest that you have. Last week: is there really nothing stronger?”

Under it there is a note in big shaking letters: “Please keep this between ourselves. L.T.”

“There isn't,” says Harl. “Anything stronger, I mean.” For once he isn't trying to sell you anything.`,
          `Harl Garrick does lenses for telescopes. He also does them for spectacles. He swivels the book about for you to read.

“Meridian House, Professor Thrale,” it says. “Spring, one reading glass. Summer, one reading glass, stronger. Autumn, one reading glass, the strongest obtainable. Last week: is there really nothing stronger?”

There's a note underneath, in large, unsteady letters. “I should be obliged if this might remain between ourselves. L.T.”

“There isn't,” says Harl. “Anything stronger, I mean.” For once in his life he's not trying to sell you something.`],
        question: "What must have happened?",
        choices: [
          { text: "Professor Thrale must be losing his sight. He's been guessing the numbers.", ok: true, result: "Nobody wanted money, and nobody was careless. He can't see the star any more. Not in the fog, and not without it. So he sat there in the dark on the odd nights, after fifty years, and wrote down what he thought it might be. A nought. A five. Something round. “He came in himself, last week,” says Harl. “He said good morning to my coat.” There's your third reason. It's pride, or it's fear. You aren't sure that there's a difference." },
          { text: "Somebody must have stolen his glasses.", ok: false, result: "Look at how they go: strong, stronger, as strong as possible, “is there nothing stronger?” He's LOSING HIS SIGHT. He can't see the star any more, in fog or without it. So he sat there on the odd nights, after fifty years, and guessed. A nought. A five. Something round. “He said good morning to my coat,” says Harl." },
          { text: "He must be reading too much.", ok: false, result: "It's worse than that. Look at how they go: stronger, as strong as possible, “is there nothing stronger?” He's LOSING HIS SIGHT. He can't see the star any more, in fog or without it. So he sat there on the odd nights, after fifty years, and guessed. A nought. A five. Something round. “He said good morning to my coat,” says Harl." },
        ] },
      { type: "choose", at: "rimgate", save: "thrale", go: "Take your answer to Rimgate", npc: THRALE,
        text: [`The printer's waiting at Rimgate, with the ink ready. A crowd has come to hear which table's right.

Professor Thrale is there already, very upright, in his best coat. It's buttoned wrong. He turns his head when he hears your boots.

“Ah,” he says quietly. “You'll be the one who's been asking about my spectacles.” He's looking a little to the left of you. “You know, I kept thinking that it would come back. I thought, by Tuesday I'll be able to see it.” His hands are folded on his stick. “I never meant… I thought that it would miss. I did so want it to miss.”

The printer looks at the clock. Every hour counts, if they've got to leave.

You could say it now, for everybody to hear. It would take one sentence.

Or you could give him a chance to say it himself. He'd need time. He might not manage it.`,
        `The printer is waiting at Rimgate with his ink ready, and a crowd wants to hear which table he will print.

Professor Thrale is there before you, standing very straight in his best coat, which is buttoned wrongly. He turns his head when he hears your boots.

“Ah,” he says quietly. “You are the person who has been asking about my glasses.” He is looking a little to the left of you. “I always thought that it would come back, you know. ‘On Tuesday I will be able to see it,’ I used to think.” He holds his stick with both hands. “I never wanted… I thought that it would miss us. I wanted it so much to miss.”

The printer is watching the time. If people must leave, there isn't an hour to lose.

You could say it now, in front of everybody, in one sentence.

Or you could let him say it. It would take time, and perhaps he can't do it.`,
          `The printer's waiting at Rimgate with the ink made up, and there's a crowd to hear which of the tables it's to be.

Professor Thrale's there before you, bolt upright in his good coat, which he's done up wrong. He turns his head at the sound of your boots.

“Ah,” he says, not very loud. “You'll be the person who's been enquiring after my spectacles.” It's at a point slightly to your left that he's looking. “I kept supposing that it'd come back, you know. By Tuesday, I used to think, I shall be able to see it.” His hands are folded over the top of his stick. “I never intended… I'd thought that it would miss. I did so want it to miss.”

The printer's got an eye on the clock. If they're to leave, there isn't an hour to lose.

You could say it here and now, with everybody listening. One sentence would do it.

Or you could leave it to him to say. It'd take time, and it might be more than he can manage.`],
        question: "What do you do?",
        choices: [
          { id: "confess", text: "“The professor has something to tell you,” you say, and you wait.", result: "It takes him most of an hour. He begins with his very first telescope. Somebody laughs, and somebody else says “ssh”. At last he says it: “I can't see it. I haven't seen it since the spring.” Nobody makes a sound. Then Philippa Crane walks up the steps, and does up his coat properly. “Would you check my sums?” she says. “I'll read them to you.” Before he goes he puts a bundle of papers into your hand. “From the night of the first one,” says Thrale. “I could see THEN. It stopped, you know. Somebody was waving a lamp, and it stopped, and it looked.”", gift: { shards: 7 } },
          { id: "expose", text: "“The professor can't see. He made up the numbers.”", result: "The printer has Philippa's table set in five minutes, and by noon it's on every door in the crater. You've saved them half a day. Nobody's unkind. They only stand back a little, as you do from something that has been broken. Professor Thrale says “Quite right,” to nobody in particular. Bastian leads him home. The next day there are eight portraits on the stairs. He took it down himself. When you ask about his notes from the first star, they tell you that he isn't seeing anybody.", gift: { shards: 13 } },
        ] },
    ],
    epilogueOn: "thrale",
    epilogue: { confess: "The two observatories print one table now. There's a line at the bottom: “Figures: P. Crane. Doubts: L. Thrale.” He's very good at them.", expose: "The right table has been printed. On the odd nights there's nobody at the telescope at Meridian House, and the dome is shut." },
    reward: { xp: 305, shards: 12, items: ["scroll", "amulet"], piece: "orrow_ring", best: ["potion"] },
  },

  m20_4: {
    code: "M20-4", bestAt: 6, title: "The Second Star", kind: "The last night", minutes: 16, after: ["m20_1", "m20_2", "m20_3"],
    about: "The star isn't falling by accident. Something is calling it.",
    intro: [`Hunter,

This is the one that I've been putting off.

Both observatories agree now. The star is going to come down on Orrowmere, in the same hole as the first. The SAME hole. The sky's a very big place. Philippa Crane says that it can't be chance. She says that it's like throwing a pea from here to the moon, and hitting the same spoon twice.

Something must be calling it.

There's a camp of people out there who say that they are. They call themselves the Downfallers. They've got a leader with lovely manners, and they've put out benches. I'm not sure that I believe them. People who can really call a star don't usually need benches.

Go across, find out who's calling, and make it stop. Take everything that you've got.

I'll be up, whatever the time is. I'll have the lamp in the window.`,
      `Hunter,

This is the letter that I did not want to write.

The two observatories agree at last. The star is going to fall on Orrowmere, in exactly the same hole as the first one. The sky is very big. Philippa says that this can't be an accident: it is like throwing a pea at the moon and hitting the same place twice.

Something must be calling it.

There is a camp of people out there who say that they are calling it. They call themselves the Downfallers, because they want it to fall. Their leader is very polite, and they have put out benches to watch. I am not convinced. I think that somebody who could really call a star would not need seats.

Go there, find out who is calling it, and stop them. Take everything that you have.

I will wait up, however late it is. There will be a lamp in my window.`,
          `Hunter,

This is the one that I've been putting off.

The two observatories are at one at last. It's going to come down on Orrowmere, and in the very hole that the first one made. It's a big place, the sky. Philippa Crane says that it can't be chance: you might as well flick a pea at the moon, and hit the same spoon twice.

Something's got to be calling it.

There's an encampment out there of people who'll tell you that it's them. The Downfallers, they call themselves. Their leader's got charming manners, and they've put out benches. I can't say that I'm convinced. I'd have thought that anybody who could really whistle up a star would manage without the seating.

Get across there, find out who's doing the calling, and put a stop to it. Take whatever you've got.

I'll be up, however late it is. The lamp will be in the window.`],
    steps: [
      { type: "read", at: "meridian_house", title: "How long is left", npc: PHILIPPA, go: "Ask how much time there is at Meridian House",
        text: [`The two observatories are working together tonight. There are papers all over the floor, and somebody has made soup.

“It'll have reached the top of the air by midnight,” says Philippa. “After that it'll take about a minute. But look at this. It isn't falling in a straight line. It turns a little, always at the same times.” She shows you a list: “TEN O'CLOCK. ELEVEN O'CLOCK. TWELVE.” “At those times something changes.”

“It's the hum,” says a voice from the stairs. It's Dilys, with her diary. “I've got it all written down. The hum gets louder every hour, on the hour. I'd always thought that it was the pipes.”`,
        `For tonight the two observatories are working together. There is paper all over the floor, and somebody has made soup.

“At midnight it will reach the top of the air,” says Philippa. “After that, about one minute. But look: it isn't coming in a straight line. It keeps changing direction a little, and always at the same times.” She shows you a list. “Ten o'clock. Eleven o'clock. Twelve. Something happens every hour.”

“That will be the hum,” says somebody on the stairs. It is Dilys, with her diary. “I have written it down. It gets louder every hour. I always thought that it was the water under the ground.”`,
          `They've joined forces for the night, the two observatories. There's paper from one end of the floor to the other, and somebody's made soup.

“By midnight it'll have got to the top of the air,” says Philippa. “It'd be about a minute from then on. But see here. It isn't coming in straight. It keeps correcting itself, and it's always at the same times.” She pushes a list across. “Ten o'clock. Eleven o'clock. Twelve.” “There's something that happens, on the hour.”

“That'd be the hum,” says somebody on the stairs. It's Dilys, with her diary. “I've got it all down here. It comes up louder every hour, on the hour. I'd always put it down to the pipes.”`],
        question: "What do you think is going on?",
        choices: [
          { text: "The hum must be the call. The star turns every time that it gets louder.", ok: true, result: "It isn't a lullaby, then. Or it isn't ONLY a lullaby. The hum that sends the whole village to sleep at night must be the thing that's guiding the star. And it comes up out of the ground. “I've been sleeping on that for eleven years,” says Dilys slowly. Philippa hands you a bowl of soup. “If I'm right, there'll have been nobody left to eat it by one o'clock,” she says. “So you might as well.”" },
          { text: "It must be the pipes.", ok: false, result: "Which pipes? There aren't any! Look at the hours: ten, eleven, twelve. The hum gets louder, and at the same moment the star TURNS. The hum must be the call! And it comes up out of the ground. “I've been sleeping on that for eleven years,” says Dilys slowly. Philippa hands you a bowl of soup. “You might as well,” she says." },
          { text: "It must be a coincidence.", ok: false, result: "Every hour, for a week? Look at it: the hum gets louder, and at the same moment the star TURNS. The hum must be the call! And it comes up out of the ground. “I've been sleeping on that for eleven years,” says Dilys slowly. Philippa hands you a bowl of soup. “You might as well,” she says." },
        ] },
      { type: "fight", at: "iron_pools", foes: [zealot], go: "Get past the guards at the Iron Pools", text: "There's somebody on the path between the pools, in a black and gold robe. She's got small stars cut into the skin of her arms, and she's smiling. “You'll have come for a good seat,” she says. “I'm afraid that they've all been taken.” You tell her that you're going to stop it. The smile doesn't move at all. “But it's going to be WONDERFUL,” she says. “We'll all have been light.” And out of her sleeve she takes a ball of iron with spikes on it.", won: "She's sitting on the edge of the pool, holding her head. The smile has come off, and there's a tired woman under it. “They never answered,” she says. “We signal every night. With mirrors. We've been doing it for three years.” She looks at the benches, far off, and the little lights. “Nobody ever signals back,” she says. “I don't think that we're supposed to say so.”" },
      { type: "read", at: "downfallers_camp", flag: "hum", title: "The camp's notebook", prop: "ui_talk", go: "Look for the notebook in the Downfallers' Camp",
        text: [`They're all on the benches, looking up. They've got blankets. Nobody notices you. Under the third bench there's a notebook.

“NIGHT 900. We signalled. No answer.
NIGHT 1,000. We signalled. No answer. But the HUM spoke to me. It said, ‘You WILL be warm. You WILL be safe. You WILL never be alone.’ I felt so sleepy.
NIGHT 1,001. I said to it, just to see: ‘PERHAPS.’ And it stopped! It didn't like that. It was quiet for a whole minute.
I haven't told the Provost. He says that we don't use that word here.”`,
        `They are all sitting on their benches, looking up, with blankets on their knees, and nobody notices you. There is a notebook under one of the benches.

“Night 900,” it says. “We sent signals. No answer. Night 1,000. Signals. No answer. Only the hum spoke to me. ‘You will be warm,’ it said. ‘You will be safe. You will never be alone.’ I could not keep my eyes open. Night 1,001. I said ‘perhaps’ to it, to see what would happen. It stopped! It didn't like it. There was silence for a whole minute. I have not told our leader. We don't use that word here.”`,
          `They're all out on the benches with their faces turned up and blankets round their knees, and nobody so much as notices you. There's a notebook under the third bench along.

“Night 900,” it says. “Signalled. No answer. Night 1,000. Signalled. No answer. Only the hum spoke to me. ‘You will be warm,’ it said. ‘You will be safe. You will never be alone.’ I could hardly keep my eyes open. Night 1,001. Just to see, I said ‘perhaps’ to it. And it stopped! It didn't care for that. There wasn't a sound out of it for a full minute. I've not mentioned this to the Provost. It's a word that we don't use here.”`],
        question: "How can you answer the hum?",
        choices: [
          { text: "With doubt. When it says “you will”, answer “perhaps”, or “I might”.", ok: true, result: "It only works if you're certain! It promises, and promises, and people stop asking, and lie down. But a “might” is like a stone in its shoe. You try it, very quietly, with your hand on the ground. “You WILL be warm,” says the hum, right inside your bones. “I MAY be,” you tell it. It misses a note. All along the benches people sit up, and look round, as if they'd forgotten where they were." },
          { text: "By saying “yes, I will”.", ok: false, result: "“You WILL be warm,” says the hum, right inside your bones. “Yes,” you say, “I will.” When you wake up you're on a bench, and there's a blanket round your knees, and somebody has given you a cushion. You get out of there on your hands and knees. The notebook's still under the third bench. You can come back for it." },
          { text: "By signalling with a mirror.", ok: false, result: "They've been doing that for three years! Nobody's up there. But it's late, and your eyes are closing, and the hum's so kind. When you wake up you're on a bench, and somebody has given you a cushion. You get out of there on your hands and knees. The notebook's still under the third bench. You can come back for it." },
        ] },
      { type: "read", at: "glass_flats", flag: "crack", title: "How star glass breaks", prop: "ui_match", go: "Cross the Glass Flats before midnight",
        text: [`The first stones are coming down. They're small ones, green, with a noise like tearing cloth. One hits the glass in front of you.

It falls on a BRIGHT crack, full of blue light. Nothing happens. The stone breaks into dust.

Another one falls, on a place where the glass is quite black, with no light in it at all. There's a sound like a bell. A piece as big as a door comes away, as clean as a slice of cake.

A third one: bright. Nothing. A fourth: dark. A piece breaks off.

You've always thought that a crack was the weak place.`,
        `The first small stones have started to fall from the sky. One hits the glass just in front of you.

It falls on a crack that is full of blue light. Nothing happens to the glass, but the stone turns to dust.

The next one falls where the glass is completely black, with no light at all. There is a sound like a bell, and a piece as big as a door breaks off, very cleanly.

A third one falls on the light, and nothing happens. A fourth falls on the dark, and the glass breaks.

You always thought that the cracks were the weak places.`,
          `The first of the stones have begun to come down, little green ones, with a noise like cloth being torn. One of them hits the glass just ahead of you.

It lands on a crack, a bright one, brimming with blue light. Nothing happens, except to the stone, which goes to powder.

The next comes down where the glass is quite black, with not a glimmer in it. There's a note like a bell, and away comes a piece the size of a door, as neat as a slice of cake.

A third: bright, and nothing. A fourth: dark, and off it comes.

You'd always taken it for granted that it was the cracks where a thing was weak.`],
        question: "Where would you hit something made of star glass?",
        choices: [
          { text: "Where it's dark. The light must be what's holding it together.", ok: true, result: "It isn't light coming OUT of the cracks. It's light that has gone IN to mend them, like glue. So where there's no light, there's nothing holding it. You try it with the handle of your sword, on a dark place, hardly touching. It rings, and it opens. And on the other side of the flats the cracks all run together, and there's a wide round hole, and steps." },
          { text: "In the bright cracks.", ok: false, result: "You try it. The sword comes back at you, and it brings your arm with it. Look at the stones: on the BRIGHT places nothing happens! But they're falling faster now, and one of them has set fire to your hat. You run, with your arms over your head. You can come back, and look again more slowly." },
          { text: "Anywhere, if you hit hard enough.", ok: false, result: "You hit as hard as you can, and you slide forty yards on your back. Look at the stones: on some places nothing happens, and on others there's a bell! But they're falling faster now, and one of them has set fire to your hat. You run, with your arms over your head. You can come back, and look again more slowly." },
        ] },
      { type: "choose", at: "starwell", go: "Look down into the Starwell", title: "At the edge of the well", prop: "shrine",
        text: [`You lie down on your stomach, and look over the edge.

It goes down a very long way. There's a blue light at the bottom. The hum is coming from there. It's so strong here that the small stones round your elbows are dancing.

Then the light moves. It turns over, like somebody in bed who can't sleep.

You can see a knee. You can see a hand made of black glass, as big as a cart, and it's holding something, very carefully, between two fingers. It's a child's shoe. It must have fallen in, years ago.

Overhead there's a new star, with a tail. Down there, she lifts her face to it. She isn't angry. You'd expected her to be angry. She looks like somebody who's waiting at a station.

It's ten minutes to twelve.`,
        `You lie on your front and look over the edge.

The hole goes down and down. At the bottom there is a blue light, and the hum is coming from there. It is so strong that the small stones next to your arms are dancing.

Then the light moves. It turns over, as you do in bed on a bad night.

You see a knee, and then a hand made of black glass, as big as a cart. She is holding something very carefully between two fingers. It is a child's shoe, which must have fallen in years ago.

The new star is above you, with its tail. Far below she lifts her face. You expected her to look angry, but she doesn't. She looks like somebody who is waiting at a window for a friend.

It is ten minutes to twelve.`,
          `You get down on your stomach, and put your head over the edge.

It goes down and down. Right at the bottom there's a blue light, and it's from there that the hum's coming. It's so strong up here that the gravel round your elbows has started to dance.

And then the light moves. It turns over, as you might in bed, on a bad night.

You can make out a knee. You can make out a hand, black glass, the size of a cart; and there's something in it that she's holding, with enormous care, between finger and thumb. It's a child's shoe. It'll have fallen in, years ago.

There's a new star overhead, with a tail to it. Far below she's lifted her face. You'd been expecting her to look angry, and it isn't that. She looks the way that people look at a window when they are waiting for somebody.

It's ten to twelve.`],
        question: "What now?",
        choices: [
          { text: "Shout down, as loudly as you can: “PERHAPS IT WON'T COME!”", result: "The hum stops. In the silence you can hear forty-one cats waking up. High overhead the star shivers, and slides a little to one side, like a cart that has lost the road. It'll have to go round once more. That's a night, or perhaps two. “Who's THERE?” says a voice from the bottom of the world. Get ready, and come back when you feel strong enough." },
          { text: "Hold your lamp over the edge, and wave it slowly.", result: "She sees it. She thinks that it's an answer. She looks at that one little yellow light, and forgets to hum, and twelve o'clock goes by without her. The star slides past, and it'll have to go round once more. You wave until your arm won't go up any longer. When you walk home, she's still looking. Get ready, and come back when you feel strong enough." },
        ] },
    ],
    reward: { xp: 385, shards: 18, items: ["potion", "aegis"], piece: "orrow_staff", best: ["amulet"] },
  },

  // Solo toca cuando la última misión ha dejado algo pendiente en el pozo.
  m20_5: {
    code: "M20-X", hunt: true, title: "The Beckoning Star", kind: "Boss hunt", minutes: 15, after: ["m20_4"], bestAt: 9,
    about: "Go down into the Starwell before the second star comes round again.",
    intro: [`Hunter,

The star has gone round, and it's coming back. Philippa won't say when. She says “soon”, and she says that it isn't a scientific word.

The hum has started again. In Cinderwick they're sleeping beautifully.

There is nothing to find out this time. Go in by Rimgate, cross the crater to the well, and go down when you are ready.

If something was missing the last time, you can still look for it on the way. When you arrive, you will see a list of what helps you and what you don't have.

Take potions. Good luck.`,
      `Hunter,

The star has gone round once more, and now it is coming back. Philippa won't say when. “Soon,” she says, and she wants me to write that this is not a scientific word.

The hum has started again. In Cinderwick they are sleeping very well.

There is nothing else to discover. Go in by Rimgate, walk to the Starwell, and go down when you feel ready.

If there was something that you didn't manage to do last time, you can still do it on the way. When you arrive, you will see a list of the things that will help you and the things that you don't have.

Take some potions with you. Good luck.`,
          `Hunter,

It's gone round, and it's on its way back. Philippa won't be drawn as to when. “Soon,” she says, and she'd like it noted that that's not a scientific term.

The hum's started up again. They're sleeping beautifully in Cinderwick.

There's nothing left to be found out. Go in by Rimgate, make your way over to the well, and go down when you feel ready.

If there was anything you had to do without last time, it's still out there and worth a detour. When you arrive you'll see a list of what you have on your side and what you're missing.

Take potions. Good luck.`],
    steps: [{ type: "lair", at: "starwell", go: "Go down the four hundred steps into the Starwell" }],
    reward: { xp: 350, shards: 18, items: ["potion", "amulet"] },
  },
};

// Sucesos de los puntos del cráter. Acertar da el premio; fallar cuesta algo de vida.
export const ORROW_EVENTS = [
  { title: "The betting board", prop: "gold", prize: { shards: 3 },
    text: ["A man's got a coin under one of three cups. “It's NOT LIKELY to be under the red one,” he says. “It CAN'T be under the blue one. It's BOUND to be under the green one.” He's smiling. “I never lie,” he says. “It's bad for business.”",
      "A man has three cups, and there is a coin under one of them. “It is hardly likely to be the red one,” he says. “It can't be the blue one. It is bound to be the green one.” He smiles. “I never lie,” he says. “It is bad for business.”",
          "There's a man with three cups, and a coin beneath one of them. “It's hardly likely to be the red,” he says. “It can't be the blue. It's bound to be the green.” He smiles at you. “I never tell a lie,” he says. “It's bad for trade.”"],
    question: "Which cup do you choose?",
    choices: [{ text: "The green one.", ok: true, result: "“BOUND to be” = certainly. He really never lies. He pays you three shards, and he looks delighted. “Nobody ever believes me!” he says. “They always say, ‘Aha!’, and they pick the blue.”" },
      { text: "The blue one. Aha!", ok: false, result: "“It CAN'T be under the blue one.” It isn't. There's a mousetrap under the blue one." },
      { text: "The red one.", ok: false, result: "“NOT LIKELY.” It wasn't very likely, and it isn't there. There's a wasp. It had been asleep." }] },
  { title: "Hot stones", prop: "well", prize: { items: ["potion"] },
    text: ["The path crosses some hot stones. Somebody has written on them in chalk: “WILL HAVE COOLED BY NOON.” “WILL STILL BE HOT AT NOON.” The sun's straight over your head. There's a potion on the other side.",
      "The path crosses some hot stones, and somebody has written on them. “Will have cooled by noon,” say the ones on the left. “Will still be hot at noon,” say the ones on the right. It is exactly noon. There is a potion on the other side.",
          "The path goes over some hot stones, and somebody's chalked on them. “Will have cooled by noon,” it says on the left-hand ones. “Will still be hot at noon,” it says on the right. The sun's directly overhead. There's a potion on the far side."],
    question: "Which stones do you step on?",
    choices: [{ text: "The ones that will have cooled.", ok: true, result: "“Will HAVE cooled by noon”: it's finished, and it's noon. They're as cool as a cellar. You stand on them longer than you have to. The potion has a note on it: “Well read.”" },
      { text: "The ones that will still be hot.", ok: false, result: "They still are. You cross in four very long steps, and you make four different noises." },
      { text: "It makes no difference.", ok: false, result: "Your left foot is of one opinion, and your right foot is of another." }] },
  { title: "The fortune teller", npc: "npc_hester", prize: { items: ["scroll"] },
    text: ["“I can see your future,” says a woman in a tent. “You WILL have been here before.” You've never been here before. She looks at her ball again. “No. Sorry. I had it upside down. You choose,” she says. “What are you going to do next?”",
      "“I can see your future,” says a woman in a tent. “You will have been here before.” You haven't. She looks into her glass ball again. “Sorry, I was holding it the wrong way up,” she says. “You do it. What are you about to do?”",
          "“I see your future,” says a woman in a tent. “You will have been here before.” You haven't. She takes another look into the ball. “No, I beg your pardon, I'd got it upside down,” she says. “Tell you what. You do it. What are you about to do?”"],
    question: "What do you say?",
    choices: [{ text: "“I'm about to leave, and you're going to give me a scroll.”", ok: true, result: "She looks into the ball, and her mouth falls open. “It's TRUE,” she whispers. She gives you the scroll with both hands. When you're outside, you hear her tell somebody: “That one's the real thing.”" },
      { text: "“I am about leaving.”", ok: false, result: "“About TO LEAVE,” says the ball. Nobody had expected that, and she drops it. It's on your toe." },
      { text: "“I will have gone yesterday.”", ok: false, result: "You feel most peculiar. For a moment you HAVE, and then you come back, and you bump your head on the tent pole." }] },
  { title: "The goat's scarf", prop: "ui_mistakes", prize: { shards: 3 },
    text: ["A goat with a garlic scarf is standing in the road. There's a card on it: “IF I'M STANDING STILL, I MAY BE THINKING. IF I'M LOOKING AT YOUR FEET, I MAY WELL BE HUNGRY. IF MY HEAD IS DOWN, I'M ABOUT TO RUN.” Its head is down.",
      "A goat with garlic round its neck is standing in the middle of the road. It has a card. “If I am standing still, I may be thinking. If I am looking at your feet, I may be hungry. If my head is down, I am about to run.” Its head is down.",
          "There's a goat in a garlic scarf, right in the middle of the road. There's a card round its neck. “If I'm standing still, I may be thinking. If I'm looking at your feet, I may well be hungry. If my head's down, I'm about to run.” Its head's down."],
    question: "What do you do?",
    choices: [{ text: "Step aside, quickly.", ok: true, result: "“ABOUT TO run”: in one second. It goes past like a wardrobe down a staircase, and it hits a rock, and the rock falls over. There are three shards underneath. The goat looks at them, and then at you. It was only ever about the rock." },
      { text: "Let it finish thinking.", ok: false, result: "That's when it's standing STILL. With its head down it's ABOUT TO RUN. It was. It did." },
      { text: "Offer it a boot.", ok: false, result: "It takes the boot, and you're still in it." }] },
];
