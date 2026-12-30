// Zona 3: The Shortchange Isles (sin DOM). El formato está explicado en world-data.js.
// Un texto puede ser una frase o dos versiones: [fácil (A1-B1), completa (B2-C2)]. Las opciones escritas de las charlas también: { easy, full }.

const MARTA = {
  name: "Marta Oakum, ropemaker", sprite: "npc_marta",
  persona: "Head of the ropemakers of Hempen Row. Loud, warm and worried. The village bell rings when the tide is coming in; without it, somebody will drown on the flats. The bell is bronze, as big as a bucket, with a small fish engraved on it. It disappeared two nights ago, during the storm. That night the only person who was awake was Jory, her young apprentice, who was on guard; Jory says that they saw nothing, and has not eaten since. In the morning there were cart tracks going to Crabpot Flats. She trusts Jory and does not suspect them.",
};
const PERCY = {
  name: "Percy Pennywhistle, auctioneer", sprite: "npc_percy",
  persona: "Auctioneer at the Capsized Galleon. Elegant, quick and greedy. He is selling a bronze bell tonight and wants 10 rune shards for it. He says that he has no idea that it was stolen. The bell does not ring because its clapper (the piece inside that hits the bell) is missing, and he hopes that nobody will notice. He enjoys a good haggle and lowers the price only for a real argument, a clear offer or a customer who is ready to walk away. He never gives it away for free.",
};
const TULL = {
  name: "Mr Tull, the recruiter", sprite: "npc_tull",
  persona: "He hires people for the smugglers of Fort Nevermind and is interviewing a new appraiser, a person who says how much things are worth. Polite, bored and suspicious. On the table there are three objects: a big gold cup that is too light, a small old silver spoon with a king's mark, and a new sword with glass stones. He wants to hear which one is worth the most, a reason that compares it with the others, and something about the player's experience. He never says which is the right answer, but he is only convinced by reasons. The spoon is worth the most.",
};
const LATCH = {
  name: "Dorro Latch, map seller", sprite: "npc_latch",
  persona: "Sells maps at the Floating Bazaar. Nervous, talkative and not very brave. He has sold about thirty copies of the second chart. He did not draw it: somebody brought the copies to him one night, three weeks ago, with a hood over their face. That person did not want money; they paid him to sell the charts cheaply, and they paid with six cans of lamp oil, the expensive kind. They signed the delivery note with their left hand. He did not see the face. He answers exactly what he is asked.",
};
const GARROW = {
  name: "Ines Garrow, harbour captain", sprite: "npc_garrow",
  persona: "Captain of Halfprice Harbour. Direct, dry and very tired. There is food for one more week. Eleven ships have tried to go through Needle's Throat in two months: all of them followed a light at night, and none of them came back. She can give the player a small boat and four sailors who are brave or in debt. Her advice: buy a very strong rope in Hempen Row, because the water in the strait pulls everything down, and tow an empty ship behind the boat, because whatever lives there likes ships and always goes for the biggest one. She gives advice only when asked.",
};
const POOK = { name: "Ansel Pook, lighthouse keeper", sprite: "npc_pook" };
const FENN = { name: "Odile Fenn, chartmaker", sprite: "npc_fenn" };

// ---------------------------------------------------------------- semijefes y boss
export const NAN = { name: "Captain Nan Thrice-Paid", sprite: "boss_nan", trait: "fierce" };
export const SQUALL = { name: "Mother Squall", sprite: "boss_squall", trait: "leech" };
const CANDLEMAW = {
  name: "Old Candlemaw", sprite: "boss_candlemaw", hp: 330, atk: 26,
  phases: [{ at: 1, shell: 0.55 }, { at: 0.67, flood: 0.08, text: "It opens its mouth and starts to swallow the sea. The water pulls you towards the teeth.", dry: "It opens its mouth and starts to swallow the sea. The water pulls at you, but the rope holds. Somebody in Hempen Row knows how to make a rope." }, { at: 0.34 }],
  floodText: "The water throws you against the rocks", stunText: "A beam of light comes from Lantern Rock and hits it in the eyes.",
  rage: { at: 0.34, topics: [], text: "The light on its head goes out. In the dark you can hear it coming, and it sounds much bigger than it looked." },
  finishers: ["a comparative (bigger than, not as… as)", "a superlative (the biggest, the most…)", "“too” or “enough”"],
  mood: { deal: { garrow: { hp: 0.9 }, nan: { atk: 0.9 } } },
};

const FOES = {
  pirate: ["Cutlass Buccaneer", "buccaneer", "fierce"], smuggler: ["Fort Smuggler", "smuggler"], ogre: ["Ogre Press-Ganger", "press_ganger", "tough"], crab: ["Giant Reef Crab", "reef_crab", "armoured"],
  siren: ["Cliff Siren", "cliff_siren", "leech"], deckhand: ["Cursed Deckhand", "deckhand"], goblin: ["Goblin Powder Thief", "powder_goblin", "fierce"], harpooner: ["Fish-Folk Harpooner", "harpooner", "fierce"],
  kraken: ["Young Kraken", "young_kraken", "tough"], serpent: ["Sea Serpent", "sea_serpent", "armoured"],
};
const { pirate, smuggler, ogre, crab, siren, deckhand, goblin, harpooner, kraken, serpent } = FOES;

export const ISLES = {
  name: "The Shortchange Isles", dungeon: "deep", level: 3, map: "img/world-isles.png", theme: "deep", start: "halfprice_harbour",
  intro: "White rocks, dark green water and people who will sell you your own hat. For two months no ship has got out to the open sea, and everything costs more every day.",
  points: {
    halfprice_harbour: { name: "Halfprice Harbour", icon: "ui_home", x: 49.5, y: 95, text: "The main harbour. The sign says “Half price”. Nobody has ever found out half of what." },
    floating_bazaar: { name: "The Floating Bazaar", icon: "shop", x: 17.5, y: 79, daily: true, foes: [pirate, goblin], text: "A market on the water, where every price is only the beginning of a conversation." },
    chart_loft: { name: "Fenn's Chart Loft", icon: "ui_read", x: 7.8, y: 52.5, text: "Sea charts hang on ropes to dry, like clean shirts." },
    lantern_rock: { name: "Lantern Rock", icon: "lantern_out", x: 14.5, y: 28.5, text: "A lighthouse on a rock. There is a sign on the door: CLOSED FOR REPAIRS.",
      later: [["lantern", "return", "A lighthouse on a rock, with its light on. The sign on the door now says: OPEN. BRING CAKE."], ["lantern", "sell", "A lighthouse on a rock, without a light. The sign on the door is gone, and so is the keeper."]] },
    capsized_galleon: { name: "The Capsized Galleon", icon: "ui_talk", x: 47, y: 47, text: "An old warship that ran onto the rocks and never left. Below there is a tavern, and above it an auction house." },
    hempen_row: { name: "Hempen Row", icon: "door", x: 84, y: 79, text: "The village of the ropemakers. They say that their ropes have never broken, and that the people who disagree can't complain any more.",
      later: [["jory", "confess", "The village of the ropemakers. The bell is back, and Jory cleans it every morning without being asked."]] },
    crabpot_flats: { name: "Crabpot Flats", icon: "ui_mistakes", x: 93, y: 54.5, daily: true, foes: [crab, harpooner], text: "Wet sand, crab pots and very little time: the sea comes back faster than you can walk." },
    smugglers_stair: { name: "The Smugglers' Stair", icon: "ui_mistakes", x: 80, y: 45.5, daily: true, foes: [smuggler, crab], text: "Steps cut into the rock. You can only see them when the sea is low, and nobody will admit to having seen them." },
    fort_nevermind: { name: "Fort Nevermind", icon: "ui_mistakes", x: 95, y: 36.5, daily: true, foes: [smuggler, ogre], text: "A big stone fort that is not on any map. If you ask about it, people say: “What fort?”" },
    screamer_cliffs: { name: "Screamer Cliffs", icon: "ui_mistakes", x: 88, y: 16, daily: true, foes: [siren, deckhand], text: "White cliffs with enormous nests. From up here you can see the whole strait. You can also be seen." },
    broken_keel_shoal: { name: "Broken Keel Shoal", icon: "ui_mistakes", x: 71.5, y: 26, daily: true, foes: [kraken, serpent], text: "Shallow water full of old ships. Some of them are for sale, if you don't mind a hole or two." },
    needles_throat: { name: "Needle's Throat", icon: "trap", over: "shrine", x: 47.7, y: 14, lair: true, text: "Two black rocks, and between them the only way to the open sea. The water goes round and round, very slowly.",
      later: [["lantern", "return", "Two black rocks with calm water between them. The light of Lantern Rock passes over them every ten seconds."], ["lantern", "sell", "Two black rocks with calm water between them. Ships go through again, but only by day."]] },
    boat_fork: { name: "The Old Buoy", x: 50, y: 74, fork: true, text: "An old buoy with three arrows painted on it. Somebody has sold the fourth." },
  },
  // Caminos: [de, a, puntos pequeños entre medias, trazado en píxeles del mapa de 384x512]. tools/paint_roads.py pinta los que no venían en el dibujo.
  roads: [
    ["halfprice_harbour", "boat_fork", 0], ["boat_fork", "floating_bazaar", 0], ["boat_fork", "hempen_row", 0], ["boat_fork", "capsized_galleon", 0, [[184, 320]]],
    ["floating_bazaar", "capsized_galleon", 1, [[104, 348], [152, 306], [166, 268]]], ["capsized_galleon", "hempen_row", 1, [[208, 272], [232, 306], [284, 352]]], ["floating_bazaar", "chart_loft", 1, [[40, 330]]],
    ["chart_loft", "lantern_rock", 1, [[18, 200], [34, 172]]], ["lantern_rock", "capsized_galleon", 1, [[92, 168], [140, 204]]], ["capsized_galleon", "broken_keel_shoal", 1, [[214, 190], [250, 160]]],
    ["hempen_row", "crabpot_flats", 1, [[352, 330]]], ["crabpot_flats", "smugglers_stair", 0], ["smugglers_stair", "fort_nevermind", 0], ["fort_nevermind", "screamer_cliffs", 1, [[352, 146]]],
    ["screamer_cliffs", "broken_keel_shoal", 0], ["broken_keel_shoal", "needles_throat", 1, [[240, 92]]],
  ],
  quests: ["m03_1", "m03_2", "m03_3", "m03_4", "m03_5"],
  elites: [
    { ...NAN, at: "fort_nevermind", unless: ["deal", "nan"], text: "A woman in a green coat is counting the same coins for the third time. She is Captain Nan Thrice-Paid, and nobody told her that you were coming. You can say you are lost, or you can show her what you came for." },
    { ...SQUALL, at: "screamer_cliffs", text: "In the highest nest sits an old harpy with wings the colour of a storm. She wears spoons, keys and finger bones as jewels, and she is looking at your belt. You can hide it and climb down, or you can go up." },
  ],
  lair: { at: "needles_throat", after: "m03_4", foe: CANDLEMAW, power: 1.3, go: "Row into the strait",
    pending: "The way to the open sea is still closed, at",
    text: "It is night. Between the black rocks there is a light, warm and friendly, like a window in a house. It is under the water.",
    warning: "This fight is much harder than anything else in the islands, and almost nobody wins the first time. If you fall, you wake up in Vell.",
    prep: {
      hull: { effect: "shell", at: "broken_keel_shoal", yes: "You are towing the biggest wreck: it will bite it, and its teeth will get stuck.", no: "You have no ship to use as bait. You can get one at Broken Keel Shoal.", again: "Look for a bigger wreck", text: "The scrap dealers of the shoal sell wrecks by the metre. They will only show you the big ones if you answer their questions, because, they say, big ships are for serious people.", won: "It has no floor and no name, but it is enormous. Exactly what you need.", lost: "They try to sell you a rowing boat with a hole in it. You are not that serious yet." },
      rope: { effect: "flood", at: "hempen_row", yes: "You have the strongest rope in the islands: the water can't pull you in.", no: "Your rope isn't strong enough. The good one is in Hempen Row.", again: "Ask for the strong rope", text: "Marta keeps the best rope behind the others. She wants to be sure that the person who takes it will bring it back.", won: "It is as thick as your arm. “Bring it back,” says Marta. She means you.", lost: "Marta gives you a rope for hanging clothes. “Try again when you are awake,” she says." },
      light: { effect: "stun", when: ["pook", "quiet"], yes: "Ansel Pook has built a new light with mirrors. When the beast gets angry, he will blind it, and it will lose a blow each time.", no: "Nobody will help you from the lighthouse. There is nothing to be done about that now." },
      crew: { when: ["deal", "garrow"], yes: "The harbour knows what is in the strait, and has been shooting at it for days: it is weaker.", no: "The harbour doesn't know what is in the strait. But Nan told you how it attacks, so it hits you less hard." },
    },
    end: { save: "lantern", npc: { name: "The lantern", sprite: "lantern" },
      text: [`The beast sinks, slowly, and the sea closes over it. For the first time in two months, the water between the rocks is quiet.

Something is floating next to your boat. It is the light that it had on its head: the great lantern of the lighthouse. The beast had pulled it off the tower and used it to call ships into its mouth. Every captain thought that it was the lighthouse.

It is still burning. A boat from the fort comes up to you. “Twelve shards for the lamp,” says a voice.`,
      `The beast slowly sinks, and the sea closes over it. For the first time in two months, there is no sound between the rocks.

Something is floating next to your boat. It is the big lantern from the top of the lighthouse. The beast had pulled it off the tower and used it to catch ships, so one captain after another had sailed straight towards it, because they thought that it would keep them safe.

The lantern is still burning. A boat without a flag comes up beside you. “I'll give you twelve shards for that lamp,” says a voice, “and nobody has to know that you found it.”`,
          `The beast goes down slowly, and the sea closes over it. For the first time in two months there is no sound at all between the rocks.

Bobbing beside your boat is the light it used to carry on its forehead: the great lantern from the lighthouse. It had torn it off the tower and used it as a lure, and one captain after another had steered straight for it, believing themselves safe.

It is still burning. A boat draws up alongside, with no flag on it. “Twelve shards for the lamp,” says a voice, “and nobody needs to know it was ever found.”`],
      question: "What do you do with the lantern?",
      choices: [
        { id: "return", text: "Take it back to the lighthouse.", result: "Ansel Pook doesn't say anything. He puts the lantern in its place, lights it, and then he sits down on the stairs and cries like a tap. That night eleven ships leave the harbour, one behind the other, and nobody gets lost.", gift: { shards: 5, items: ["amulet"] } },
        { id: "sell", text: "Sell it to the people of the fort.", result: "Twelve shards, counted three times. The ships can leave now, but only by day, because at night there is no light on the rock. The smugglers have never been so happy: they work at night.", gift: { shards: 12 } },
      ] },
  },
};

export const ISLES_QUESTS = {
  m03_1: {
    code: "M03-1", bestAt: 6, title: "Going, Going, Stolen", kind: "Stolen property", minutes: 14,
    about: "Find the bell of Hempen Row and bring it back before the next high tide.",
    intro: [`Hunter,

Today you are going to the islands: the Shortchange Isles. Be careful with your money. Everybody there sells something, and everybody asks for too much.

In a village called Hempen Row they make ropes. The village has a bronze bell. When the sea is coming in, somebody rings it, and the people who are working on the sand run home. Two nights ago somebody stole the bell.

It isn't worth a lot of money, but without it somebody will drown.

Speak to Marta Oakum, the head of the ropemakers. Ask her what the bell looks like and what happened that night. Then find out who has it now, and get it back.`,
      `Hunter,

Today you are going to the Shortchange Isles, a group of small islands. Be careful with your money, because everybody there has something to sell, and the first price is never a fair one.

On one of the islands there is a village of ropemakers called Hempen Row. The village has a bronze bell. They ring it when the tide, the rising sea, is coming in, so that the people who are working on the wet sand have time to run. Two nights ago somebody stole the bell.

The bell is not worth much money. However, without it, somebody is going to drown sooner or later.

Talk to Marta Oakum, who leads the village. Find out what the bell looks like and what happened that night. Then find out who has had it since then, and get it back.`,
          `Hunter,

You're bound for the Shortchange Isles today. Keep a hand on your purse: everybody out there has something to sell, and nobody has ever named a fair price first.

There is a village of ropemakers called Hempen Row, which owns a bronze bell. It is rung whenever the tide is coming in, so that people working out on the sand have time to run. Two nights ago it was stolen.

As bells go, it isn't particularly valuable. Without it, though, it's only a matter of time before somebody drowns.

Have a talk with Marta Oakum, who runs the place. Find out what the bell looks like and what exactly happened that night. Then work out whose hands it has passed through, and get it back.`],
    steps: [
      { type: "talk", at: "hempen_row", npc: MARTA, go: "Speak to Marta Oakum in Hempen Row",
        scene: "In the ropemakers' village. The player has come to find the stolen tide bell and has to ask Marta questions about it. She answers with the facts she knows.",
        open: ["“You have come for our bell? Thank the sea!” says Marta. “Ask me anything. But quickly. The tide doesn't wait.”",
          "“Have you come about the bell? Thank goodness,” says Marta, the leader of the village, without putting down her rope. “Ask me whatever you want, but be quick, because the tide won't wait for us.”",
          "“You're here about the bell? Thank the sea for that,” says Marta, without letting go of her rope. “Ask away, only be quick about it. The tide won't wait for either of us.”"],
        goals: [
          { id: "look", text: "Ask what the bell looks like", rule: "The player has asked what the bell looks like, how big it is, what it is made of or how to recognise it." },
          { id: "when", text: "Ask when it disappeared", rule: "The player has asked when the bell was stolen or disappeared." },
          { id: "who", text: "Ask who was there that night", rule: "The player has asked who was there, who was on guard, or whether anybody saw or heard something." },
        ],
        script: [
          { say: ["“What do you want to know?”", "“Right. What do you want to know first?”",
          "“Right. Where do you want to start?”"], options: {
            easy: [
              { text: "“What does it look like?”", ok: true, why: "“What does it look like?” asks for a description." },
              { text: "“How is it like?”", ok: false, why: "Say “What does it look like?” “How” doesn't go with “like”." },
              { text: "“What looks like the bell?”", ok: false, why: "The question needs “does”: “What does the bell look like?”" }],
            mid: [
              { text: "“Is there anything that makes it different from other bells?”", ok: true, why: "“Different from” is how we compare two things." },
              { text: "“Is there anything that makes it different of other bells?”", ok: false, why: "We say “different from”, not “different of”." },
              { text: "“Is there anything what makes it different from other bells?”", ok: false, why: "After “anything” we use “that”, not “what”." }],
            full: [
              { text: "“Is there anything that would set it apart from other bells?”", ok: true, why: "“Set apart from” means to make different from the others." },
              { text: "“Is there anything that differences it of other bells?”", ok: false, why: "“Difference” isn't a verb. Say “that makes it different from other bells”." },
              { text: "“How is the bell like, more or less?”", ok: false, why: "“What is it like?” or “What does it look like?”, never “How is it like?”" }] } },
          { say: ["“It is bronze, as big as a bucket, and it has a small fish on one side.”", "“It's made of bronze, it's about as big as a bucket, and it has a little fish on one side. My grandfather made the fish, although it looks more like a shoe.”",
          "“Bronze, about the size of a bucket, with a little fish engraved on one side. My grandfather did the fish. It looks more like a shoe.”"], options: {
            easy: [
              { text: "“When did it disappear?”", ok: true, why: "When + did + subject + base verb." },
              { text: "“When it disappeared?”", ok: false, why: "The question needs “did”: “When did it disappear?”" },
              { text: "“When was it disappear?”", ok: false, why: "“Disappear” needs “did”, not “was”: “When did it disappear?”" }],
            mid: [
              { text: "“When did you first see that it had gone?”", ok: true, why: "“Had gone” happened before the moment when you saw it." },
              { text: "“When did you first saw that it had gone?”", ok: false, why: "After “did” we use the basic verb: “see”." },
              { text: "“When did you first see that it has gone?”", ok: false, why: "In a story about the past we use “had gone”." }],
            full: [
              { text: "“When did you first notice it was missing?”", ok: true, why: "“First notice” fixes the moment, and “missing” means not in its place." },
              { text: "“When did you notice that it lacked?”", ok: false, why: "“Faltaba” is “it was missing”. “Lack” needs an object." },
              { text: "“Since when is it missing?”", ok: false, why: "Say “How long has it been missing?”, with the present perfect." }] } },
          { say: ["“Two nights ago, in the storm. In the morning there were cart tracks. They went to Crabpot Flats.”", "“It was the night of the storm, two days ago. In the morning there was nothing left except the tracks of a cart, going towards Crabpot Flats.”",
          "“The night of the storm, two days back. By morning there was nothing left but cart tracks, heading for Crabpot Flats.”"], options: {
            easy: [
              { text: "“Who was on guard that night?”", ok: true, why: "“Who” is the subject, so there is no “did”. And “on guard” is a fixed phrase." },
              { text: "“Who did be on guard?”", ok: false, why: "With “be” there is no “did”: “Who was on guard?”" },
              { text: "“Who was of guard?”", ok: false, why: "The preposition is “on”: “on guard”." }],
            mid: [
              { text: "“Was anybody supposed to be keeping watch?”", ok: true, why: "“Be supposed to” says what somebody should be doing." },
              { text: "“Was anybody suppose to be keeping watch?”", ok: false, why: "It is always “supposed”, with a “d”." },
              { text: "“Did anybody supposed to be keeping watch?”", ok: false, why: "“Supposed” goes with the verb “be”: “Was anybody supposed to…?”" }],
            full: [
              { text: "“Was anybody supposed to be keeping watch?”", ok: true, why: "“Supposed to be” + -ing: what somebody had to be doing at that moment." },
              { text: "“Was anybody supposed of keeping watch?”", ok: false, why: "“Supposed” takes “to”: “supposed to be keeping watch”." },
              { text: "“Did it have anybody watching?”", ok: false, why: "“¿Había alguien?” is “Was there anybody watching?”" }] } },
        ],
        end: ["“Jory, my apprentice,” says Marta. “Poor thing! Jory saw nothing, and hasn't eaten for two days.” Then she looks at the sand. “If you want to follow those tracks, go now. The sea will wash them away.”",
          "“Yes, Jory, my apprentice, who is learning the job with me. Jory says that they didn't see anything, and they have felt so bad that they haven't eaten for two days.” Marta looks at the sea. “If you want to follow those tracks, go now, because in an hour the water will have covered them.”",
          "“Jory, my apprentice. Didn't see a thing, and has been sick about it ever since. Hasn't touched food in two days, poor lamb.” Marta glances at the water. “If you're going to follow those tracks, I'd go now. In an hour there won't be any.”"],
        fail: "“I don't understand you,” says Marta. “What do you need to know, if you want to find a bell?”" },
      { type: "fight", at: "crabpot_flats", foes: [crab], go: "Follow the cart tracks across Crabpot Flats", text: "The tracks go straight across the wet sand. Halfway, one of the rocks gets up. It has eight legs and two claws as big as doors, and it is standing on your evidence.", won: "The crab goes sideways into the sea. The tracks end at the water: somebody put the bell on a boat. The boats from here go to the Floating Bazaar." },
      { type: "read", at: "floating_bazaar", title: "Three sellers", prop: "gold", go: "Ask about the bell at the Floating Bazaar",
        text: [`Three people at the market have had the bell. Each of them tells you a price.

BEA, WHO SELLS FISH: “I bought it for four shards and I sold it for six.”
OLD TOBIN, WHO SELLS SHOES: “I bought it for two shards and I sold it for four. A young person with rope on their clothes sold it to me.”
MR SPRAT, WHO SELLS EVERYTHING: “I paid six. Then I sold it to Pennywhistle, the auctioneer, for eight. It doesn't ring! The clapper, the piece inside, isn't there. A harpy flew down and took it, because it was shiny.”`,
        `Three people at the market say that the bell was theirs for a short time. They all remember the prices perfectly.

BEA, WHO SELLS FISH: “I bought it for four shards and sold it for six. I had no use for it, and it smelled of rope.”
OLD TOBIN, WHO SELLS SHOES: “I paid two shards for it, and an hour later I sold it for twice as much. I bought it from a young person who had bits of rope all over their jacket. They kept saying sorry to the bell.”
MR SPRAT, WHO SELLS ALL KINDS OF THINGS: “I paid six, and Pennywhistle, the auctioneer, only gave me eight. The problem was that it didn't ring. A harpy, a bird with the face of a woman, had flown down and stolen the clapper, the piece that hangs inside. Harpies love shiny things.”`,
          `Three of the stallholders admit to having owned the bell, briefly. Each remembers the figures perfectly.

BEA, FISH: “Got it for four, let it go for six. I had no use for it, and it smelt of rope.”
OLD TOBIN, SHOES: “Two shards I gave for it, and I doubled my money within the hour. Some youngster sold it to me, with bits of rope all over their jacket. Kept saying sorry. To the bell.”
MR SPRAT, GENERAL GOODS: “Six, I paid, and I only got eight from Pennywhistle, the auctioneer. It wouldn't ring, you see. A harpy had come down and made off with the clapper, the bit that hangs inside. They can't resist anything shiny.”`],
        question: "Who was the first to buy the bell?",
        choices: [
          { text: "Old Tobin, who paid the lowest price.", ok: true, result: "Two, four, six, eight: the price goes up each time, so Tobin was the first. And he bought it from a young person with rope on their clothes. You know only one: Jory. Now the bell is with the auctioneer, but its clapper is in a nest on Screamer Cliffs." },
          { text: "Bea, because she bought it for four.", ok: false, result: "Somebody had it before her: Tobin bought it for two and sold it for four. He got it from a young person with rope on their clothes. You know only one: Jory. Now the bell is with the auctioneer, but its clapper is in a nest on Screamer Cliffs." },
          { text: "Mr Sprat, because he had it longer than the others.", ok: false, result: "He was the last one: he paid six. Tobin was the first, for two shards. He got it from a young person with rope on their clothes. You know only one: Jory. Now the bell is with the auctioneer, but its clapper is in a nest on Screamer Cliffs." },
        ] },
      { type: "fight", at: "screamer_cliffs", foes: [siren], go: "Look for the clapper in the nests of Screamer Cliffs", text: "Between two nests, somebody is singing on a pile of bones. The song is about you. It says that you are tired, that the sea is soft, and that you should come a little closer to the edge.", won: "The song stops in the middle of a word. In the nest behind her, between forty spoons and a gold tooth, you find a heavy piece of bronze with a fish on it: the clapper. Now you know something about that bell that the auctioneer doesn't want to mention." },
      { type: "talk", at: "capsized_galleon", npc: PERCY, go: "Buy the bell from the auctioneer at the Capsized Galleon", price: 10, lowest: 3,
        scene: "In the auction house of the Capsized Galleon, an hour before the auction. The player wants to buy the bronze bell. The asking price is 10 rune shards. The player knows that the bell doesn't ring because its clapper is missing, and that it was stolen.",
        open: ["“Ah, you like the bell?” says Percy Pennywhistle. “Beautiful, very old. It is yours for ten shards.”",
          "“I see that you know quality,” says Percy Pennywhistle, the man who runs the auction, a sale where things go to the person who pays the most. He touches the bell gently. “The auction starts in an hour, but for ten shards you could take it now.”",
          "“I see you've an eye for quality,” says Percy Pennywhistle, stroking the bell. “A remarkable piece. The auction starts in an hour, but for ten shards I could be persuaded to cancel it.”"],
        goals: [
          { id: "flaw", text: "Say what is wrong with the bell", rule: "The player has said that the bell doesn't ring, that a piece is missing, that it is stolen, or given another reason why it is worth less." },
          { id: "offer", text: "Make a clear offer", rule: "The player has proposed a specific price or a specific exchange." },
          { id: "walk", text: "Be ready to leave, politely", rule: "The player has politely shown that they may leave or that nobody else will buy it if the price does not improve." },
        ],
        script: [
          { say: "“Ten shards. There isn't a better bell in the islands!”", options: [
            { text: "“That's strange. Why doesn't it ring?”", ok: true, why: "A short, polite question that he doesn't want to answer. The price is already shaking." },
            { text: "“Why it doesn't ring?”", ok: false, why: "In a question the auxiliary goes before the subject: “Why doesn't it ring?”" },
            { text: "“This bell is more bad than the others.”", ok: false, why: "The comparative of “bad” is “worse”: “worse than the others”." }] },
          { say: "“A small detail! Seven shards, then. How much would you give me?”", price: 7, no: "“It is… resting. {price} shards. How much would you give me?”", options: [
            { text: "“I'll give you four. A bell that doesn't ring is just a bucket.”", ok: true, why: "“I'll give you” for an offer made now, and a reason that people will repeat for years." },
            { text: "“I give you four, and is a lot.”", ok: false, why: "For an offer, “I'll give you four”. And “is” needs a subject: “it's a lot”." },
            { text: "“It is the most cheap that I can.”", ok: false, why: "“Cheap” is short: “the cheapest”. And he still doesn't know your price." }] },
          { say: "“Four? You are a cruel person. Five.”", price: 5, no: "“{price} shards. I have a reputation.”", options: [
            { text: "“Then I'll wait for the auction, and ask you to ring it for everybody.”", ok: true, why: "Polite, correct and terrifying. “I'll” for a decision taken now." },
            { text: "“Then I wait the auction.”", ok: false, why: "“Wait” needs “for”, and a decision now takes “I'll”: “I'll wait for the auction.”" },
            { text: "“All right, ten shards.”", ok: false, why: "Correct, but he had already come down! Try showing that you can wait." }] },
        ],
        close: { say: "“For everybody? No, no, no! Three shards, and take it out by the back door.”", price: 3, no: "“{price} shards, and we never met.”" },
        end: ["You put the clapper back in its place and ring the bell once, just to be sure. Everybody in the tavern stands up and looks for their boots.",
          "You go outside, put the clapper back in its place and hit the bell very gently. Behind you, everybody in the tavern stands up and starts looking for their boots, because they think that the sea is coming.",
          "Outside, you hang the clapper back in its place and give the bell a single gentle knock. Behind you the entire tavern gets to its feet and starts looking for its boots."],
        fail: "“Ten shards,” says Percy, looking at his nails. “There are other people who are interested.” There is nobody else in the room." },
      { type: "choose", at: "hempen_row", save: "jory", go: "Take the bell back to Hempen Row", npc: { name: "Jory, the apprentice", sprite: "npc_jory" },
        text: [`Jory is waiting for you outside the village. When they see the bell, they go white.

“It was me,” says Jory. “I sold it for two shards. I wanted to pay for a ship and leave. I have never been anywhere! But the ships don't leave, and the captain kept my money. Then I heard that my little brother works on the flats, and I couldn't sleep.”

Behind you, Marta and the others are already running to the bell.`,
        `Jory is waiting for you at the first house, and their face turns white when they see the bell.

“It was me,” they say, before you can speak. “I sold it for two shards. I wanted to pay for a place on a ship, because I have never been anywhere. But no ships are leaving, and the captain kept my money. After that I remembered that my little brother works out on the sand.”

Marta and the others have seen the bell too, and they will be here in less than a minute.`,
          `Jory is waiting for you at the first house, and turns white at the sight of the bell.

“It was me,” they say, before you can open your mouth. “I sold it. Two shards, towards a passage out of here. I've never been anywhere, you see. Only there aren't any ships, and the captain kept the money. And then it came to me that my little brother works on those flats.”

Marta and the others have seen the bell too. They will be here in less than a minute.`],
        question: "What do you do?",
        choices: [
          { id: "confess", text: "Tell Jory to explain it to Marta in person.", result: "It takes Jory a long time to say it, and Marta a long time to answer. Then she gives Jory a cloth. “That bell is dirty,” she says. “You will clean it every morning until you are as old as I am.” She gives you a scroll. “You could have told me yourself,” she says. “Thank you for not doing it.”", gift: { items: ["scroll"] } },
          { id: "tell", text: "Tell everybody what Jory did.", result: "There is a long silence. Jory doesn't say a word, goes to get a bag and leaves the village with their eyes on the ground. Marta pays you what she had promised, to the last shard. She doesn't ring the bell.", gift: { shards: 3 } },
        ] },
    ],
    reward: { xp: 95, shards: 3, items: ["potion", "scroll"], piece: "isles_charm", best: ["aegis"] },
  },

  m03_2: {
    code: "M03-2", bestAt: 5, title: "The New Appraiser", kind: "Infiltration", minutes: 14,
    about: "Get into Fort Nevermind under a false name and find out how the smugglers get through the strait.",
    intro: [`Hunter,

Today you are going to be somebody else.

In the Shortchange Isles there is only one way to the open sea: a strait called Needle's Throat. For two months, no ship has been able to go through it. The food is running out. But the smugglers of Fort Nevermind still go in and out with their boats. How do they do it?

Ines Garrow, the captain of the harbour, wants to know. The fort is looking for an appraiser: a person who looks at things and says how much they are worth. You are going to ask for the job.

Ines will meet you at Halfprice Harbour and give you a false name and a false life. Learn them well. People in that fort ask a lot of questions.`,
      `Hunter,

Today you are going to pretend to be somebody else.

The only way out of the Shortchange Isles is Needle's Throat, a narrow piece of sea between two rocks. For two months no ship has been able to get through, so the islands are running out of food. However, the smugglers of Fort Nevermind, who bring things in secretly, still come and go as they like. How do they do it?

Ines Garrow, the captain of the harbour, would love to know. Luckily, the smugglers are looking for an appraiser, a person who can say how much things are worth, and you are going to ask for the job.

Ines is waiting for you at Halfprice Harbour with a false name and a false life story for you. Learn them well, because the smugglers don't trust anybody and they ask a lot of questions.`,
          `Hunter,

You'll be somebody else today, so leave your own name at home.

The only way out of the Shortchange Isles is a strait called Needle's Throat, and for two months nothing has got through. The islands are running out of food. The smugglers of Fort Nevermind, on the other hand, come and go as they please. How do they manage it?

That is what Ines Garrow, the harbour captain, would very much like to know. As it happens, the fort is looking for an appraiser, somebody who can tell what a thing is worth, and you are about to apply.

Ines will be waiting at Halfprice Harbour with a false name and a past to go with it. Learn both by heart. They are a suspicious lot in that fort, and they do ask questions.`],
    steps: [
      { type: "read", at: "halfprice_harbour", npc: { name: "Ines Garrow, harbour captain", sprite: "npc_garrow" }, go: "Get your false papers from Ines Garrow at Halfprice Harbour",
        text: [`Ines gives you a card. “This is you now,” she says. “Read it, and then burn it.”

NAME: Robin Marsh
FROM: Port Sallow, a small town in the north
JOB: appraiser for six years
LAST BOSS: Lady Vane. You left because she didn't pay you.
IMPORTANT: Robin can't swim, and never drinks.

“If they offer you a drink,” says Ines, “it's a test.”`,
        `Ines puts a card on the table. “From now on, this is you. Read it, learn it and then burn it.”

NAME: Robin Marsh.
BORN IN: Port Sallow, a town in the north that nobody has heard of.
JOB: appraiser, with six years of experience.
LAST BOSS: Lady Vane. You left her because she didn't pay you.
IMPORTANT: Robin never learned to swim, and hasn't drunk any alcohol for years.

“Sooner or later the smugglers will offer you a drink,” says Ines. “They won't be doing it to be nice.”`,
          `Ines slides a card across the table. “From now on, this is you. Read it, learn it, burn it.”

NAME: Robin Marsh.
BORN IN: Port Sallow, up north. Nobody has heard of it, which is the point.
PROFESSION: appraiser, six years' experience.
LAST EMPLOYER: Lady Vane, whom you left over a matter of unpaid wages.
NOTE: Robin never learnt to swim, and hasn't touched a drop in years.

“Sooner or later they'll put a glass in front of you,” says Ines. “They won't be being friendly.”`],
        question: "The smugglers offer you some rum. What does Robin say?",
        choices: [
          { text: "“No, thank you. I don't drink.”", ok: true, result: "Robin never drinks. Ines nods and burns the card with a candle. “Good. Mr Tull is doing the interviews at the Capsized Galleon. Don't smile too much. Appraisers don't.”" },
          { text: "“Thank you! Lady Vane never gave us any.”", ok: false, result: "Robin never drinks: it is a test. “Read it again,” says Ines. You read it again, and she burns it with a candle. “Mr Tull is doing the interviews at the Capsized Galleon. Don't smile too much.”" },
          { text: "“Only a little. I have to swim home.”", ok: false, result: "Robin never drinks, and can't swim. “Two mistakes in seven words,” says Ines. You read the card again, and she burns it with a candle. “Mr Tull is doing the interviews at the Capsized Galleon.”" },
        ] },
      { type: "talk", at: "capsized_galleon", npc: TULL, go: "Go to the interview with Mr Tull at the Capsized Galleon",
        scene: "A job interview at a quiet table in the Capsized Galleon. The player is pretending to be Robin Marsh, an appraiser with six years' experience who worked for Lady Vane. On the table there are a big gold cup that is too light, a small old silver spoon with a king's mark, and a new sword with glass stones. The player must say which is worth the most and why.",
        open: ["Mr Tull puts three things on the table: a big gold cup, a small old silver spoon and a new sword with red stones. “So, you are an appraiser,” he says. “Tell me about these.”",
          "Mr Tull, who chooses the new workers for the smugglers, puts three things on the table: a big gold cup, a very old little silver spoon and a shiny sword with red stones. “So you say that you are an appraiser,” he says, and yawns. “Show me. Which of these is worth the most, and why?”",
          "Mr Tull lines up three objects on the table: a large gold cup, a small, very old silver spoon and a gleaming sword set with red stones. “You say you're an appraiser,” he says, stifling a yawn. “Well, go on. Appraise.”"],
        goals: [
          { id: "pick", text: "Say which one is worth the most", rule: "The player has said which of the three objects is the most valuable." },
          { id: "why", text: "Compare it with the others", rule: "The player has compared the objects with a reason, for example that one is older, heavier, rarer or more real than another." },
          { id: "past", text: "Say something about your experience", rule: "The player has said something about their experience or past work that fits the false identity (appraiser for six years, worked for Lady Vane)." },
        ],
        script: [
          { say: ["“Which one is worth the most?”", "“So, in your opinion, which one is worth the most?”",
          "“So which of them would you say is worth the most?”"], options: {
            easy: [
              { text: "“The spoon. It's the oldest.”", ok: true, why: "“Old” is short, so the superlative is “the oldest”." },
              { text: "“The spoon. It's the most old.”", ok: false, why: "Short adjectives take -est: “the oldest”." },
              { text: "“The spoon. It's oldest of all three.”", ok: false, why: "A superlative needs “the”: “the oldest of the three”." }],
            mid: [
              { text: "“The spoon, because it has a mark that shows it belonged to a king.”", ok: true, why: "“Belonged to” shows who the owner was." },
              { text: "“The spoon, because it has a mark that shows it was belonged to a king.”", ok: false, why: "“Belong” is never passive: “it belonged to”." },
              { text: "“The spoon, because it has a mark that shows it belonged of a king.”", ok: false, why: "The preposition is “belonged to”." }],
            full: [
              { text: "“The spoon, by far. It's got a royal mark on it.”", ok: true, why: "“By far” makes a superlative stronger: more than any other, with no doubt." },
              { text: "“The spoon, with difference.”", ok: false, why: "“Con diferencia” is “by far”: “The spoon, by far.”" },
              { text: "“The spoon, it's worth of more.”", ok: false, why: "“Worth” takes no “of”: “It's worth more.”" }] } },
          { say: ["“The spoon? But the cup is gold!”", "“The spoon? Even though there is a gold cup right next to it?”",
          "“The spoon. When there's a gold cup sitting right beside it?”"], options: {
            easy: [
              { text: "“The cup is lighter than real gold.”", ok: true, why: "“Light” becomes “lighter than”. And real gold is very heavy." },
              { text: "“The cup is more light than real gold.”", ok: false, why: "Short adjectives take -er: “lighter than”." },
              { text: "“The cup is lighter that real gold.”", ok: false, why: "After a comparative, “than”: “lighter than real gold”." }],
            mid: [
              { text: "“The cup isn't nearly as heavy as real gold should be.”", ok: true, why: "“Not nearly as … as” means that there is a big difference." },
              { text: "“The cup isn't nearly so heavy than real gold should be.”", ok: false, why: "With “as” or “so” we finish the comparison with “as”." },
              { text: "“The cup is much less heavier than real gold should be.”", ok: false, why: "Use “much less heavy” or “much lighter”, not both." }],
            full: [
              { text: "“It's nowhere near as heavy as it ought to be.”", ok: true, why: "“Nowhere near as… as” is a strong way to say “much less than”." },
              { text: "“It isn't so heavy than it should be.”", ok: false, why: "“As… as” or “so… as”, never “so… than”: “not as heavy as it should be”." },
              { text: "“It has less weight that it should.”", ok: false, why: "After “less”, use “than”: “less weight than it should have”." }] } },
          { say: ["“Hm. And how long have you done this job?”", "“Hm. And how long have you been doing this job?”",
          "“Hm. And you've been in the trade how long, exactly?”"], options: {
            easy: [
              { text: "“I've been an appraiser for six years.”", ok: true, why: "Something that started in the past and continues: “I've been” + “for”." },
              { text: "“I am an appraiser since six years.”", ok: false, why: "Use the present perfect, and “for” with a period: “I've been… for six years”." },
              { text: "“I'm an appraiser from six years.”", ok: false, why: "“For six years”, with the present perfect: “I've been an appraiser for six years.”" }],
            mid: [
              { text: "“I've been an appraiser for six years.”", ok: true, why: "“Have been” + “for” describes a period that continues now." },
              { text: "“I'm an appraiser since six years.”", ok: false, why: "With a period of time we use “for”, and “have been”." },
              { text: "“I have been an appraiser during six years ago.”", ok: false, why: "We say “for six years”." }],
            full: [
              { text: "“Six years, most of them for Lady Vane, who still owes me money.”", ok: true, why: "It fits the card, and nobody invents a boss who doesn't pay. “Owe somebody money”: no preposition." },
              { text: "“Six years. Lady Vane still owes to me money.”", ok: false, why: "“She still owes me money”: the person goes first, without “to”." },
              { text: "“Since six years, for Lady Vane.”", ok: false, why: "A period takes “for”: “for six years”. “Since” needs a starting point." }] } },
        ],
        end: ["Mr Tull puts the spoon in his pocket. “You start today,” he says. “Cross Crabpot Flats when the sea is low, and look for some steps in the rock. The guard will ask you some questions. Don't be late, and don't be interesting.”",
          "Mr Tull puts the spoon in his pocket without a word. “You start today,” he says at last. “When the sea is low, walk across Crabpot Flats and look for some steps that are cut into the rock. There is a guard there who will ask you some questions. Don't be late.”",
          "Mr Tull slips the spoon into his pocket without a word. “You start today,” he says at last. “Cross Crabpot Flats at low tide and look for steps cut into the rock. There's a sentry, who'll have some questions. Don't be late. And do try not to be interesting.”"],
        fail: "“My cat knows more about spoons,” says Mr Tull. “Shall we start again? Slowly?”" },
      { type: "fight", at: "crabpot_flats", foes: [harpooner], go: "Cross Crabpot Flats while the sea is low", text: "The sand is empty, and that is a bad sign. Something with wet feet has been walking behind you. When you turn round, there are scales, a harpoon and two eyes that never close.", won: "It jumps into a pool that isn't deep enough and has to walk the rest of the way. The first step of the stair is just coming out of the water." },
      { type: "trial", at: "smugglers_stair", of: 4, need: 3, npc: { name: "The sentry", sprite: "smuggler" }, go: "Get past the sentry at the Smugglers' Stair",
        text: "“Stop there,” says a voice. “Robin Marsh, is it? We'll see. People from Port Sallow are supposed to speak very correctly.” The sentry has four questions and a crossbow. Three good answers will do.",
        won: "The crossbow goes down. “Up the stairs, second door,” says the sentry. “And if somebody offers you rum, say no. Captain Nan hates people who drink at work.”",
        lost: "“That's not how they talk in Port Sallow,” says the sentry. “I'm going to ask you again, and I'm going to ask you more slowly.”" },
      { type: "read", at: "fort_nevermind", title: "The account book", prop: "ui_read", go: "Look at the account book in Fort Nevermind",
        text: [`They give you a room full of stolen things and a lamp. The account book is on the shelf. When you are alone, you open it:

WEEK 1. We bought: one old fishing boat, 8 metres. We took it to Needle's Throat at night. We left it there. Our boats got through.
WEEK 2. We bought: one old ship, 14 metres. We left it there. Our boats got through.
WEEK 3. We tried again with an 8-metre boat. It wasn't enough. We lost two of our own boats.
WEEK 4. We bought: one old ship, 20 metres. Our boats got through.

Next to week 4 somebody has written: “Next time it will want a bigger one.”`,
        `The smugglers leave you alone in a room full of stolen things, with a lamp. Their book of accounts is on the top shelf.

Week 1. We bought an old fishing boat, 8 metres long. We pulled it to the Throat at night and left it there. Our boats sailed past while it was busy with the old one.
Week 2. We bought a bigger boat, 14 metres long. We did the same, and we got through.
Week 3. We tried to save money with another boat of 8 metres. It did not accept it. We lost two of our own boats, with their sailors.
Week 4. We bought a ship of 20 metres. We got through.

Somebody has written next to the last line: “Every time it wants a bigger one. We are going to run out of ships.”`,
          `They leave you alone with a lamp and a roomful of other people's belongings. The account book is on the top shelf. It makes odd reading.

Week 1. Bought: fishing boat, 8 m, rotten. Towed to the Throat by night and cut loose. Our boats passed while it was busy.
Week 2. Bought: cutter, 14 m. Same procedure. Passed.
Week 3. Tried to economise with another 8 m. Not accepted. Two of our own boats lost, with crews.
Week 4. Bought: merchantman, 20 m. Passed.

In the margin beside the last entry, underlined twice: “It won't settle for less than last time. We are going to run out of ships.”`],
        question: "What do the smugglers use the old ships for?",
        choices: [
          { text: "They give them to something that lives in the strait.", ok: true, result: "Something in the strait eats ships. While it is eating an old one, the smugglers' boats go past. And each time it wants a bigger one. You close the book. Somebody behind you is counting coins." },
          { text: "They repair them and sell them.", ok: false, result: "They never sell one. They leave them in the strait, for something that lives there. While it is eating an old ship, the smugglers' boats go past, and each time it wants a bigger one. You close the book. Somebody behind you is counting coins." },
          { text: "They use them to close the strait.", ok: false, result: "The ships don't close anything: they disappear. Something in the strait eats them, and in the meantime the smugglers' boats go past. Each time it wants a bigger one. You close the book. Somebody behind you is counting coins." },
        ] },
      { type: "choose", at: "fort_nevermind", save: "deal", go: "Get out of Fort Nevermind", npc: { name: "Captain Nan Thrice-Paid", sprite: "boss_nan" },
        text: [`“Robin Marsh,” says a woman in a green coat. “I knew the real one. Robin was much taller.”

It is Captain Nan. She doesn't call the guards.

“You have read my book, so let's talk,” she says. “If you tell the harbour, they will all go to the strait with their little cannons, and my business is finished. If you say nothing, I will give you a part of the money, and I will tell you how that thing attacks. You choose.”`,
        `“Robin Marsh,” says a woman in a long green coat. She is Captain Nan, the leader of the smugglers. “How nice to see you. I went to Robin's funeral.”

Instead of calling the guards, she sits down, which is somehow worse.

“You have read my book, so I will be quick,” she says. “If you tell the harbour, they will attack the thing in the strait in the morning, and my business will be finished. If you keep quiet, I will give you a share of the money. I will also tell you how that creature fights, because I have watched it more often than anybody.”`,
          `“Robin Marsh,” says a woman in a long green coat. “How nice. I went to Robin's funeral.”

Captain Nan pulls up a chair instead of calling the guards, which is somehow worse.

“You've read my book, so I'll be brief,” she says. “Tell the harbour, and they'll be out there with their little cannons by morning, and I'll be out of business. Keep it to yourself, and there's a share in it for you, along with everything I know about how that creature fights. I've watched it more often than anybody alive.”`],
        question: "What do you do?",
        choices: [
          { id: "garrow", text: "Refuse. The harbour has to know.", result: "“Honest,” says Nan, as if it were an illness. She stands up, takes off her hat and puts it carefully on the shelf. “I don't want to get blood on it,” she explains." },
          { id: "nan", text: "Accept her deal and say nothing to the harbour.", result: "She counts five shards, three times. Then she draws the beast's mouth on the table with a wet finger, and shows you where not to be. Back in the harbour, you tell Ines that you found nothing. She looks at your new coat and doesn't believe you.", gift: { shards: 5 } },
        ] },
      { at: "fort_nevermind", on: "deal", by: {
        nan: { skip: true },
        garrow: { type: "fight", elite: NAN, go: "Get past Captain Nan", text: "Nan has a sword in one hand and a dagger in the other. “I'm paid three times,” she says. “Once to start, once to finish, and once to forget your name.”",
          won: "Nan lies on the floor and laughs. “Go on, then,” she says. “Tell them. But don't let them use a small boat.” That night the whole harbour hears the truth. The next morning the prices go down for the first time in two months, and the first cannons are already on their way to the rocks.",
          flee: { text: "Accept her deal after all", set: { deal: "nan" }, result: "You lower your weapon. “Clever,” says Nan, and puts her hat back on. She shows you on the table how the beast attacks, and where not to be. Back in the harbour, you tell Ines that you found nothing. She doesn't believe you." } },
      } },
    ],
    reward: { xp: 115, shards: 4, items: ["aegis", "potion"], piece: "isles_coat", best: ["scroll"] },
  },

  m03_3: {
    code: "M03-3", bestAt: 6, title: "Two Charts, One Reef", kind: "Mystery", minutes: 14,
    about: "There are two versions of the same sea chart. Find out which one is false, who drew it, and why.",
    intro: [`Hunter,

A chart is a map of the sea. A good one takes you home. A bad one takes you to the bottom.

In the Shortchange Isles, people are selling two different charts of the same strait. They have the same name on them and the same date. But they don't show the same route. One of them must be false.

Odile Fenn, the best chartmaker of the islands, says that somebody has copied her work. She wants to know who did it. I want to know why.

Begin at Halfprice Harbour. Two captains are fighting there, and each of them has one of the charts. Compare the two charts, talk to the people who sell them, and don't believe the first answer you hear.`,
      `Hunter,

A chart is a map of the sea that sailors use. If you follow a good chart, you get home. If you follow a bad one, your ship can end up at the bottom of the sea.

In the Shortchange Isles, people are selling two different charts of the same waters. Both have the same name and the same date on them, but they show completely different ways to go. This means that one of them must be false.

Odile Fenn, the best maker of charts in the islands, says that somebody has copied her name. She wants to know who did it. I would also like to know why.

Start at Halfprice Harbour, where two captains are arguing because each of them bought a different chart. Compare the charts, question the people who sell them, and don't believe the first explanation that you hear.`,
          `Hunter,

A chart, in case you've never been to sea, is a map for sailors. Follow a good one and you'll get home. Follow a bad one and you'll be part of the scenery.

Two different charts of the same strait are being sold in the Shortchange Isles. Both carry the same signature and the same date, and yet the routes they show have nothing to do with each other, so one of them has to be a forgery.

Odile Fenn, who is the finest chartmaker in the islands and will tell you so, claims that somebody has forged her work. She wants to know who. What I'd like to know is why anybody would bother.

Start at Halfprice Harbour, where two captains are quarrelling over one chart each. Compare them, question the people who sell them, and beware of the first explanation you're offered.`],
    steps: [
      { type: "read", at: "halfprice_harbour", title: "Two captains, two charts", prop: "ui_match", go: "Listen to the two captains at Halfprice Harbour",
        text: [`Two captains are shouting at each other. Each of them puts a chart on the table.

CAPTAIN BRILL: “My chart cost twelve shards. It shows a short route: straight through Needle's Throat, next to the light.”

CAPTAIN MOY: “Mine only cost two. It shows a longer route. I followed it for a whole night. And do you know where I was in the morning? Here! In this same harbour! It's a joke!”

The two charts have the same name on them, “O. Fenn”, and the same date: five years ago.`,
        `Two captains are shouting at each other at a table, and there are two sea charts between them.

“My chart cost twelve shards, and it was worth every one,” says Captain Brill. “It goes straight through Needle's Throat, very close to the light. It is the shortest way.”

“Mine only cost two, and it's a disgrace!” says Captain Moy. “I followed it exactly, all night, and when the sun came up I was back in this harbour, looking at your ugly face!”

Both charts are signed “O. Fenn”, and both have a date from five years ago.`,
          `Two captains are quarrelling so loudly that the seagulls have moved away. Between them on the table are two charts.

“Twelve shards, mine cost me,” says Captain Brill. “And worth every one of them. Straight through Needle's Throat, keeping close to the light. Shortest route there is.”

“And mine cost two, and it's a disgrace!” says Captain Moy. “I kept to it to the letter, all night long, and when the sun came up I was back in this very harbour, looking at your ugly face!”

Both are signed “O. Fenn”, and both bear the same date, five years back.`],
        question: "What happens if you follow the cheap chart?",
        choices: [
          { text: "You go round in a circle and come back to the harbour.", ok: true, result: "It is longer, and it brings you back safe and dry to the place where you started. A strange mistake for a chart. The captains let you take both. Odile Fenn's house is full of charts: she will know which one is hers." },
          { text: "You get through the strait more quickly.", ok: false, result: "That is the other one. With the cheap chart, Moy sailed all night and came back to the same harbour, safe and dry. A strange mistake for a chart. The captains let you take both. Odile Fenn will know which one is hers." },
          { text: "Your ship hits the rocks.", ok: false, result: "No: Moy came back without a scratch. The cheap chart goes round in a circle and ends in the same harbour. A strange mistake for a chart. The captains let you take both. Odile Fenn will know which one is hers." },
        ] },
      { type: "read", at: "chart_loft", npc: FENN, go: "Show both charts to Odile Fenn in her Chart Loft",
        text: [`Odile Fenn looks at the charts through a glass.

“Both have the date of five years ago,” she says. “Now look here. The cheap one shows a bank of sand to the west of the harbour. But that sand wasn't there five years ago. It appeared this spring, after the big storm! The expensive one doesn't show it.”

She takes off her glasses. “And the numbers on the cheap one are not clean. The hand of the person who wrote them passed over the ink before it was dry. That happens to people who write with their left hand. I write with my right.”`,
        `Odile Fenn, the chart maker, studies the two charts with a magnifying glass.

“Both of them are dated five years ago,” she says. “Then how can the cheap one show a bank of sand to the west of the harbour? That sand wasn't there until the storm this spring. You won't see it on the other chart.”

Then she points at the numbers. “And look, the ink has been dragged across the paper. That happens when somebody writes with their left hand, because the hand passes over the wet ink. I write with my right hand, and so does everybody who has ever worked in this house.”`,
          `Odile Fenn bends over the charts with a magnifying glass, breathing through her nose.

“Dated five years ago, the pair of them,” she says. “Very well. Then perhaps somebody can explain to me how the cheap one comes to show a sandbank west of the harbour. That bank wasn't there until the storm this spring. You won't find it on the other.”

She taps the figures. “And look how smudged these are. Whoever wrote them dragged their hand across the wet ink, which is what happens when you write from left to right with your left hand. I'm right-handed, as was my mother, and as is everybody who has ever worked in this house.”`],
        question: "Which chart is false, and how do you know?",
        choices: [
          { text: "The cheap one: it shows something that didn't exist yet.", ok: true, result: "Nobody could draw that sand five years ago. The cheap chart is new, and a left-handed person made it. “Dorro Latch sells them at the Floating Bazaar,” says Fenn. “If you see him, tell him that I know where he lives.”" },
          { text: "The expensive one: it doesn't show the sand.", ok: false, result: "Five years ago there was no sand there, so the expensive one is right. The cheap one shows something that didn't exist yet: it is false, and a left-handed person made it. “Dorro Latch sells them at the Floating Bazaar,” says Fenn." },
          { text: "Both: Fenn didn't draw either of them.", ok: false, result: "The expensive one is hers. The cheap one shows sand that wasn't there five years ago: it is false, and a left-handed person made it. “Dorro Latch sells them at the Floating Bazaar,” says Fenn." },
        ] },
      { type: "talk", at: "floating_bazaar", npc: LATCH, go: "Question Dorro Latch at the Floating Bazaar",
        scene: "At a map stall on the Floating Bazaar. The player is investigating the false sea chart that Dorro Latch sells for two shards, and has to find out who gave it to him. He answers with the facts he knows.",
        open: ["“Maps! Cheap maps!” says Dorro Latch. Then he sees what you are holding, and he stops smiling. “I didn't draw it,” he says.",
          "“Maps! Cheap maps!” shouts Dorro Latch, until he sees what you have in your hand. “Before you say anything,” he says quickly, “I only sell them. I didn't draw them.”",
          "“Maps! Going cheap!” cries Dorro Latch, until he sees what you've got in your hand. “Before you say anything,” he says, “I only sell them.”"],
        goals: [
          { id: "source", text: "Ask who gave him the charts", rule: "The player has asked who gave, brought or sold the charts to him, or where he got them." },
          { id: "pay", text: "Ask about the money", rule: "The player has asked how much he paid, how he was paid, or what he got in return." },
          { id: "look", text: "Ask what that person was like", rule: "The player has asked what the person looked like, or whether he noticed anything special about them." },
        ],
        script: [
          { say: ["“Ask me something else. Anything else!”", "“I would be very happy to help you. Although I would be happier if it were with something else.”",
          "“I'd be delighted to help. With something else, ideally.”"], options: {
            easy: [
              { text: "“Who gave you these charts?”", ok: true, why: "“Who” is the subject, so there is no “did”: “Who gave you…?”" },
              { text: "“Who did give you these charts?”", ok: false, why: "When “who” is the subject, there is no “did”: “Who gave you…?”" },
              { text: "“Who gave to you these charts?”", ok: false, why: "The person goes right after the verb, without “to”: “gave you these charts”." }],
            mid: [
              { text: "“Can you tell me who gave you these charts?”", ok: true, why: "Inside a question, the order is “who gave you”." },
              { text: "“Can you tell me who did give you these charts?”", ok: false, why: "When “who” is the subject, we don't add “did”." },
              { text: "“Can you tell me who gave these charts for you?”", ok: false, why: "We say “gave you” or “gave them to you”." }],
            full: [
              { text: "“How did you come by them?”", ok: true, why: "“Come by” something means to get it, often in a way that needs explaining." },
              { text: "“How did you come to them?”", ok: false, why: "To get something is “come by” it: “How did you come by them?”" },
              { text: "“From where you got them?”", ok: false, why: "The question needs “did”, and “from” goes at the end: “Where did you get them from?”" }] } },
          { say: ["“Somebody brought them at night, three weeks ago. They wanted me to sell them very cheap.”", "“Somebody came one night, about three weeks ago, with thirty copies. They only asked me for one thing: I had to sell them very cheaply.”",
          "“Somebody turned up one night, about three weeks ago, with thirty of them. The only condition was that I sold them for next to nothing.”"], options: {
            easy: [
              { text: "“How much did they pay you?”", ok: true, why: "“How much” for money, and “did” + base form." },
              { text: "“How many did they pay you?”", ok: false, why: "Money can't be counted in English: “how much”." },
              { text: "“How much they paid you?”", ok: false, why: "The question needs “did”: “How much did they pay you?”" }],
            mid: [
              { text: "“So what did you get for doing it?”", ok: true, why: "“For doing” — after a preposition we use “-ing”." },
              { text: "“So what did you get for to do it?”", ok: false, why: "We never say “for to do”." },
              { text: "“So what have you got for do it that night?”", ok: false, why: "Say “for doing it”, and use the past simple for that night." }],
            full: [
              { text: "“And what was in it for you?”", ok: true, why: "“What's in it for me?” is the classic question about what you get out of a deal." },
              { text: "“And what did you win with it?”", ok: false, why: "“Ganar” money is “make” or “earn”; you “win” games. Say “What did you get out of it?”" },
              { text: "“And which was your benefit of it?”", ok: false, why: "Say “What did you get out of it?” or “What was in it for you?”" }] } },
          { say: ["“No money. Lamp oil! Six cans of the good one. It's more expensive than wine.”", "“No money at all. They gave me six cans of oil for lamps, and it was very good oil too. Normal houses don't have oil like that.”",
          "“Not a coin. Lamp oil, six cans of it, and not the cheap sort either. You don't see oil like that in ordinary houses.”"], options: {
            easy: [
              { text: "“Did you notice anything special?”", ok: true, why: "“Did” + base form, “anything” in a question, and the adjective after it." },
              { text: "“Did you notice something of special?”", ok: false, why: "There is no “of”: “anything special”." },
              { text: "“Noticed you anything special?”", ok: false, why: "The question needs “did”: “Did you notice anything special?”" }],
            mid: [
              { text: "“Is there anything that would help you to recognise them?”", ok: true, why: "“Would help you to” + verb talks about something useful." },
              { text: "“Is there anything that would help you for recognise them?”", ok: false, why: "We say “help you to recognise”." },
              { text: "“Is there anything that would help that you recognise them?”", ok: false, why: "“Help” is followed by a person and a verb." }],
            full: [
              { text: "“Was there anything that would help you recognise them again?”", ok: true, why: "“Help somebody do something”: with or without “to”, both are right." },
              { text: "“Was there anything that would help you to recognising them?”", ok: false, why: "“Help” takes the base form, with or without “to”: “help you (to) recognise them”." },
              { text: "“There was anything strange in them?”", ok: false, why: "In a question the verb goes first: “Was there anything strange about them?”" }] } },
        ],
        end: ["“They had a hood, so I didn't see the face,” says Latch. “But they wrote their name for me on a paper. I couldn't read it. They wrote with their left hand.” He gives you the paper and closes his stall. “If you want to know which chart is dangerous,” he adds, “go and ask the ships at Broken Keel Shoal.”",
          "“I never saw their face, because they were wearing a hood,” says Latch. “But they did write their name on the delivery note, although nobody could read it. Now that I think about it, they wrote it with their left hand.” He gives you the paper. “If you want to know which of the two charts is the dangerous one, don't ask me. Look at the broken ships at Broken Keel Shoal.”",
          "“I never saw a face. There was a hood,” says Latch. “They did sign for the delivery, though, not that anyone could read it. Left-handed, now that I think about it.” He hands you the delivery note and starts to pack up. “If you want to know which of the two charts is the dangerous one,” he adds, “don't ask me. Ask the ships at Broken Keel Shoal.”"],
        fail: "“I sell maps, not secrets,” says Latch. “Well, I do sell secrets. But you have to ask the right question.”" },
      { type: "fight", at: "broken_keel_shoal", foes: [kraken], go: "Search the wrecks at Broken Keel Shoal", text: "Eleven ships have been thrown up here by the sea, in pieces. You climb into the first one. The captain's cabin is already taken: something young, with too many arms, has made its home there, and it is not going to share.", won: "The young kraken slides out through a window that was much too small for it. The captain's papers are floating in the cabin, and they are still readable." },
      { type: "read", at: "broken_keel_shoal", title: "The captains' papers", prop: "ui_read", go: "Read the papers of the lost ships",
        text: [`You look for the chart in each ship:

THE GOOD HOPE: Fenn's real chart. Last words in the book: “We can see the light. We are safe.”
THE SILVER EEL: Fenn's real chart. Last words: “The light is very near now. Lower than I remember.”
THE PATIENCE: Fenn's real chart. Last words: “Why is the light moving?”

You look in all eleven. There isn't one false chart in any of them.`,
        `You go from one broken ship to another and look for the chart that each captain was using. A logbook is the diary of a ship.

The Good Hope had Fenn's real chart. The last words in its logbook are: “We can see the light at last. We are almost home.”
The Silver Eel had the real chart too. Last words: “We are very close to the light now. I thought that it used to be higher up.”
The Patience had the real chart too. Last words: “The light is moving. Why is it moving?”

There are eleven broken ships here, and not one of them had the cheap chart.`,
          `You go from wreck to wreck, looking for the chart that each of them was using.

The Good Hope: Fenn's own. Last entry in the logbook: “Light in sight at last. We're as good as home.”
The Silver Eel: Fenn's own. Last entry: “Very close to the light now. I'd have sworn it used to be higher up.”
The Patience: Fenn's own. Last entry, barely legible: “The light is moving. Why would it be moving?”

There are eleven wrecks here, and not a single forged chart on board any of them.`],
        question: "What do the lost ships have in common?",
        choices: [
          { text: "All of them had the real chart and followed the light.", ok: true, result: "The real chart leads you to the light, and the light leads you to your death. The false one takes you home. So the person who drew it wasn't trying to hurt anybody. Who uses expensive lamp oil, and knows about lights? The lighthouse is on Lantern Rock." },
          { text: "All of them had the false chart.", ok: false, result: "It is the opposite: not one of them had it. They all had the real chart, which leads to the light, and the light leads to death. The false one takes you home. Who uses expensive lamp oil, and knows about lights? The lighthouse is on Lantern Rock." },
          { text: "All of them were attacked by pirates.", ok: false, result: "Nobody writes about pirates. They all had the real chart, and they all followed the light. The false chart takes you home instead. Who uses expensive lamp oil, and knows about lights? The lighthouse is on Lantern Rock." },
        ] },
      { type: "read", at: "lantern_rock", npc: POOK, go: "Visit the keeper of the lighthouse on Lantern Rock",
        text: [`Ansel Pook opens the door a little. He has ink on his left hand. Behind him there is a table with pens and paper, and there are many empty oil cans.

“We are closed,” he says. “For repairs.”

You look up. At the top of the tower there is no lantern. There is only a hole, and the marks of very big teeth.

“Something came out of the water and pulled it off,” he whispers. “I was asleep. I should have told everybody. I was ashamed. So I thought: if I can't tell them, at least I can send them home.”`,
        `Ansel Pook, the keeper of the lighthouse, only opens the door a little. His left hand is black with ink. Behind him you can see a table, many pens and a lot of empty oil cans.

“We are closed for repairs,” he says, and he tries to stand in front of all those things.

You step back and look up. There is a hole where the big lantern of the lighthouse used to be, and around the hole there are the marks of enormous teeth.

“It came out of the sea and pulled the lantern off the tower,” he says at last. “I had fallen asleep. I have done this job for thirty years, and I fell asleep. I was too ashamed to tell anybody. All I could do was try to send the ships home before they got there.”`,
          `Ansel Pook opens the door as far as the chain will go. His left hand is black with ink. Behind him you can make out a desk, a great many pens and a pile of empty oil cans.

“Closed for repairs,” he says, and tries to stand in front of all of it at once.

You step back and look up. Where the great lantern used to be, there is a hole, and round the edges of it the marks of teeth, each of them as long as your arm.

“It came up out of the sea and tore it off the tower,” he says at last. “I'd fallen asleep. Thirty years in the job, and I'd fallen asleep. I couldn't bring myself to tell anybody. All I could think of was to send them home before they got there.”`],
        question: "Why did he draw the false charts?",
        choices: [
          { text: "To keep ships away from the light in the strait.", ok: true, result: "The light in the strait is his own lantern, and something is using it to call the ships. He couldn't say it, so he drew a chart that sends everybody home. It is the kindest lie in the islands." },
          { text: "To earn money with them.", ok: false, result: "He paid to have them sold! The light in the strait is his own lantern, and something is using it to call the ships. He couldn't say it, so he drew a chart that sends everybody home." },
          { text: "To hurt Odile Fenn's business.", ok: false, result: "He wasn't thinking about Fenn at all. The light in the strait is his own lantern, and something is using it to call the ships. He couldn't say it, so he drew a chart that sends everybody home." },
        ] },
      { type: "choose", at: "lantern_rock", save: "pook", go: "Decide what to do about Ansel Pook", npc: POOK,
        text: [`“What are you going to tell them?” asks Pook.

If you tell the truth, everybody will know that the light is dangerous. But they will also know that he was asleep, and he will lose his job and his house.

If you say nothing, he can stay. “I have mirrors,” he says. “And oil. Give me time, and I will build another light. If somebody goes to that strait one day, I can help.”`,
        `“What are you going to tell them?” asks Pook, looking at his shoes.

If you tell the truth, every sailor will know that the light is dangerous. However, Pook will lose his job and the tower where he has lived for thirty years.

“I still have mirrors and oil,” he says. “If nobody asks questions and you give me some time, I can build another light. If somebody is ever brave enough to go into the strait, I will be able to help them with more than a drawing.”`,
          `“What are you going to tell them?” asks Pook, looking at his shoes.

The truth would warn every sailor in the islands about that light. It would also cost him his post, and the tower he has lived in for thirty years.

“I've still got mirrors,” he says, more to himself than to you. “And oil. Give me a little time and nobody asking questions, and I could put another light together. If somebody were ever mad enough to go into that strait, I'd be able to do more than draw.”`],
        question: "What do you tell the islands?",
        choices: [
          { id: "tell", text: "The whole truth, with his name in it.", result: "Everybody listens. Nobody follows the light any more, and that saves lives. Pook leaves the tower with a small bag. Odile Fenn pays you, and then she hangs one of the false charts on her wall. “It is actually very good,” she says, angrily.", gift: { shards: 4 } },
          { id: "quiet", text: "That the real chart is dangerous. Nothing about him.", result: "You tell Fenn that her chart is right, but that the sea has changed. She stops selling it. She doesn't ask who drew the other one, but she sends a box of good pens to Lantern Rock. From the top of the tower, somebody shines a small mirror at you, twice.", gift: { items: ["aegis"] } },
        ] },
    ],
    reward: { xp: 135, shards: 5, items: ["scroll", "amulet"], piece: "isles_ring", best: ["potion"] },
  },

  m03_4: {
    code: "M03-4", bestAt: 5, title: "The Toll at Needle's Throat", kind: "The power in the strait", minutes: 15, after: ["m03_1", "m03_2", "m03_3"],
    about: "Get everything ready and find out what is closing the only way to the open sea.",
    intro: [`Hunter,

The Shortchange Isles have food for one more week. After that, it won't matter how good they are at selling.

There is only one way to the open sea, Needle's Throat, and something has closed it. Eleven ships have tried. None of them came back.

The people of the harbour have voted, and they have chosen you to go. I know. You weren't there. That is probably why they chose you.

Speak to Ines Garrow first, at Halfprice Harbour. She has thought about this more than anybody. Ask her what happened to the other ships and what you need. Then get it. Everything that you prepare will help you at the end, so don't go into that strait with empty hands.`,
      `Hunter,

The Shortchange Isles have food for one more week. After that, being good at bargaining will not help anybody.

Needle's Throat is the only way out to the open sea, and something is blocking it. Eleven ships have tried to get through, and none of them has come back.

The people of the harbour have voted, and they have chosen you to go next. I know that you were not there, which probably helped.

Before you do anything else, talk to Ines Garrow, the harbour captain, at Halfprice Harbour. She can tell you what happened to the other ships and what you will need. Everything that you prepare will help you at the end, so please don't go into the strait with nothing.`,
          `Hunter,

There is food in the Shortchange Isles for one more week, after which being good at haggling will no longer be of much use to anybody.

Needle's Throat is the only way out to the open sea, and something has closed it. Eleven ships have tried their luck. Not one of them has returned.

The harbour has held a vote, and it seems you have been elected to go next. You weren't there, I know. I imagine that helped.

See Ines Garrow at Halfprice Harbour before you do anything else. Nobody has given this more thought. Find out from her what became of the others and what you'll be needing, and then get hold of it. Whatever you manage to prepare will count in your favour at the end, so please don't go into that strait empty-handed.`],
    steps: [
      { type: "talk", at: "halfprice_harbour", npc: GARROW, go: "Speak to Ines Garrow at Halfprice Harbour",
        scene: "In the harbour captain's room. The player has been chosen to open Needle's Throat and needs information and advice from Ines Garrow. She gives it only when asked.",
        open: ["“So you are the one,” says Ines Garrow. “I voted for somebody else. Sit down. What do you want to know?”",
          "“So it's you,” says Ines Garrow. “To be honest, I voted for the other person, but he is hiding. Sit down. What do you need to know?”",
          "“So it's you,” says Ines Garrow. “I'll be honest, I voted for the other candidate. He's hidden in the cellar. Sit down. What do you need to know?”"],
        goals: [
          { id: "ships", text: "Ask what happened to the other ships", rule: "The player has asked what happened to the ships that tried, how many there were, or what they saw." },
          { id: "crew", text: "Ask who is coming with you", rule: "The player has asked for a crew, a boat, or who will go with them." },
          { id: "need", text: "Ask what you should take", rule: "The player has asked for advice about what to take, buy, prepare or do." },
        ],
        script: [
          { say: ["“Ask me.”", "“Go on.”"], options: {
            easy: [
              { text: "“What happened to the other ships?”", ok: true, why: "“What” is the subject, so there is no “did”: “What happened?”" },
              { text: "“What did happen to the other ships?”", ok: false, why: "When “what” is the subject, there is no “did”: “What happened?”" },
              { text: "“What passed with the other ships?”", ok: false, why: "“Pasar” here is “happen”: “What happened to the other ships?”" }],
            mid: [
              { text: "“What happened to the ships that went before us?”", ok: true, why: "When “what” is the subject, we don't use “did”." },
              { text: "“What did happen to the ships that went before us?”", ok: false, why: "No “did” here: “What happened?”" },
              { text: "“What happened with the ships who went before us?”", ok: false, why: "For things we use “that” or “which”, and “happened to”." }],
            full: [
              { text: "“What became of the ships that went before us?”", ok: true, why: "“What became of…?” asks how the story of somebody or something ended." },
              { text: "“What was of the ships that went before?”", ok: false, why: "“¿Qué fue de…?” is “What became of…?”" },
              { text: "“What did it happen to the ships?”", ok: false, why: "“What” is the subject: “What happened to the ships?”, without “did” or “it”." }] } },
          { say: ["“There were eleven. They saw a light at night, and they went to it. They didn't come back.”", "“There were eleven of them, and they all sailed at night. They saw a light, thought that it was the lighthouse and sailed straight towards it. That is all that we know.”",
          "“Eleven of them, all by night. They saw a light, took it for the lighthouse and made straight for it. That's the last anyone knows.”"], options: {
            easy: [
              { text: "“Who is coming with me?”", ok: true, why: "The present continuous for a plan that is already arranged." },
              { text: "“Who is coming with I?”", ok: false, why: "After a preposition: “with me”." },
              { text: "“Who does come with me?”", ok: false, why: "When “who” is the subject there is no “does”. For a plan: “Who is coming with me?”" }],
            mid: [
              { text: "“How many people can you send with me?”", ok: true, why: "“Send somebody with” a person is correct." },
              { text: "“How many people can you to send with me?”", ok: false, why: "After “can” we use the verb without “to”." },
              { text: "“How much people can you send with me?”", ok: false, why: "“People” is countable: “how many”." }],
            full: [
              { text: "“How many people can you spare?”", ok: true, why: "“Spare” somebody: to be able to do without them. A good verb for an empty harbour." },
              { text: "“How many people can you leave me?”", ok: false, why: "“Dejar” here is “lend” or “spare”: “How many people can you spare?”" },
              { text: "“With how much people can I count?”", ok: false, why: "“People” is plural: “How many people can I count on?”" }] } },
          { say: ["“A small boat and four sailors. Two are brave. Two owe me money.”", "“One small boat and four sailors. Two of them are brave, and the other two owe me money. I don't always remember which are which.”",
          "“One small boat and four sailors. Two of them are brave, and the other two owe me money. I can't always remember which are which.”"], options: {
            easy: [
              { text: "“What do we need to take?”", ok: true, why: "Do + subject + “need to” + verb." },
              { text: "“What we need to take?”", ok: false, why: "The question needs “do”: “What do we need to take?”" },
              { text: "“What do we need take?”", ok: false, why: "“Need” takes “to”: “What do we need to take?”" }],
            mid: [
              { text: "“What would you take if you were in my place?”", ok: true, why: "An imaginary situation: “would” + “if you were”." },
              { text: "“What will you take if you were in my place?”", ok: false, why: "With “if you were” we use “would”." },
              { text: "“What would you take if you would be in my place?”", ok: false, why: "Don't use “would” after “if”: “if you were”." }],
            full: [
              { text: "“What would you take, if you were in my shoes?”", ok: true, why: "“In my shoes” means in my situation. Second conditional: “if you were”." },
              { text: "“What would you take, if you would be in my place?”", ok: false, why: "No “would” after “if”: “if you were in my place”." },
              { text: "“What do you advise me to bring there?”", ok: false, why: "Going away from here you “take” things; you “bring” them to where the speaker is." }] } },
        ],
        end: ["“Two things,” says Ines. “First, a very strong rope, from Hempen Row. The water in there pulls everything down. Second, an old ship, a big one, and pull it behind you. That thing likes ships, and it always goes for the biggest one. I prefer that it isn't yours.”",
          "“Two things,” says Ines. “First, a rope from Hempen Row, the strongest one that they have, because the water there pulls everything down. Second, an old broken ship that you can pull behind your boat, and the bigger the better. The thing in the strait likes ships, and it always attacks the biggest one. It is better if you aren't sitting in that one.”",
          "“Two things,” says Ines. “A rope from Hempen Row, the strongest they've got, because the water in there drags everything under. And an old wreck to tow behind you, the bigger the better. Whatever it is, it's fond of ships, and it always goes for the largest. I'd rather that wasn't the one you were sitting in.”"],
        fail: "“That doesn't help either of us,” says Ines. “You are going to a place where eleven ships were lost. What would you like to know?”" },
      { type: "read", at: "hempen_row", flag: "rope", title: "Three ropes", prop: "ui_match", go: "Choose a rope in Hempen Row",
        text: [`Marta shows you three ropes. “You can take one,” she says. “I need the others.”

RED ROPE: longer than the blue one, but not as strong.
BLUE ROPE: stronger than the red one. It is quite old.
GREY ROPE: the shortest of the three. The blue one isn't as strong as this one. It is ugly.`,
        `Marta puts three ropes on the table. “You can only have one,” she says. “I have a whole village to tie down.”

The red rope is the longest of the three and it is very pretty, but the blue one is stronger.
The blue rope is old. It is stronger than it looks, but it is not as strong as the grey one.
The grey rope is the shortest one, and nobody would say that it is pretty.`,
          `Marta lays three ropes on the table. “Just the one, mind,” she says. “I've got a village to tie down.”

The red one is the longest of the three, and very handsome, though the blue would outlast it any day.
The blue one has been around for years. It's a good deal tougher than it looks, but it's no match for the grey.
The grey one is the shortest by some way, and nobody could call it pretty.`],
        question: "Which rope do you take?",
        choices: [
          { text: "The grey one.", ok: true, result: "The blue one is stronger than the red one, and the grey one is stronger than the blue one. “Most people take the red one,” says Marta. “It looks very nice at the bottom of the sea.”" },
          { text: "The red one.", ok: false, result: "It is the longest, but the weakest of the three. Marta says nothing. You only understand her face when you pull the rope and it breaks. By then, the others are gone. You can come back for a better one." },
          { text: "The blue one.", ok: false, result: "It is stronger than the red one, but the grey one is stronger still. By the time you understand it, Marta has used the grey one. You can come back for a better one." },
        ] },
      { type: "fight", at: "broken_keel_shoal", foes: [serpent], go: "Get to the wrecks at Broken Keel Shoal", text: "The scrap dealers are all standing on the same table. “We sell ships!” shouts one of them. “But first, could you do something about that?” A long, green body is going round and round the biggest wreck, as if it were a present that it was tying up.", won: "The serpent lets go and disappears under the water. The dealers climb down from the table and immediately put their prices up." },
      { type: "read", at: "broken_keel_shoal", flag: "hull", title: "Three wrecks for sale", prop: "ui_read", go: "Choose a wreck to tow",
        text: [`The dealers show you three old ships:

THE DUCHESS: 18 metres. The most beautiful of the three. It costs more than the others.
THE FAT GEORGE: 26 metres. No floor, no name on the back, and it smells terrible. The cheapest.
THE ARROW: 12 metres. Faster and lighter than the others.

You remember what Ines told you.`,
        `The sellers of old ships show you three of them.

The Duchess, eighteen metres long. It is the most beautiful ship here, and also the most expensive.
The Fat George, twenty-six metres long. It has almost no floor and it smells terrible. They would nearly pay you to take it away.
The Arrow, twelve metres long. It is lighter and faster than the other two.

Try to remember exactly what Ines said.`,
          `The dealers have three wrecks to show you, and a speech for each of them.

The Duchess, eighteen metres. By far the most elegant thing on the shoal, and priced accordingly.
The Fat George, twenty-six metres. No floor to speak of, and a smell that arrives before you do. They'd practically pay you to take it.
The Arrow, twelve metres. Lighter and quicker than either of the others, and she'd be a pleasure to tow.

You try to remember exactly what Ines said.`],
        question: "Which wreck do you take?",
        choices: [
          { text: "The Fat George.", ok: true, result: "It always goes for the biggest one, and nothing here is bigger than the Fat George. The dealers can't believe their luck. They give you a bottle of perfume with it." },
          { text: "The Duchess.", ok: false, result: "It doesn't want the most beautiful ship: it wants the biggest one. The dealers take your money and tie her to your boat, and she sinks before you have left the shoal. You can come back for another." },
          { text: "The Arrow.", ok: false, result: "She is fast, but the thing in the strait always goes for the biggest ship, and she is smaller than your own hopes. The dealers have already sold the others. You can come back later." },
        ] },
      { type: "read", at: "screamer_cliffs", title: "The strait from above", prop: "lantern", go: "Watch the strait at night from Screamer Cliffs",
        text: [`You sit on the highest rock and watch the strait all night.

At ten o'clock there is a yellow light between the black rocks. It looks like a lamp in a window.
At eleven the light is nearer to the harbour. At twelve it is on the other side.
At one o'clock a small boat with nobody in it floats into the strait. The light goes to it, very quickly. Then you see the boat no more.
The light is not above the water. It is under it.`,
        `You sit on a high rock and watch the strait all night.

At about ten o'clock, a yellow light appears between the black rocks, like a lamp in the window of a house.
At eleven it has moved closer to the harbour, and at midnight it is on the other side.
After one o'clock, an empty little boat floats into the strait by accident. The light moves towards it much faster than any lamp can move, and then the boat has disappeared.
When the moon comes out, you can see that the light has always been under the water.`,
          `You find yourself a rock near the top and keep an eye on the strait until morning.

Towards ten, a yellow light appears between the black rocks, as homely as a lamp in a kitchen window.
By eleven it has moved closer to the harbour. By midnight it is over on the far side.
Shortly after one, an empty rowing boat that has come adrift floats into the strait. The light makes for it, a great deal faster than any lamp ought to move, and then there is no boat.
Only when the moon comes out do you realise that the light has never once been above the surface.`],
        question: "What is the light?",
        choices: [
          { text: "Something alive carries it, under the water.", ok: true, result: "It moves, it waits, and it hunts. It uses the light to bring ships to its mouth, like a fisherman with a lamp. Now you know what the light is for. You only have to go there." },
          { text: "It is the lighthouse of Lantern Rock.", ok: false, result: "A lighthouse doesn't move, and it isn't under the water. Something alive carries that light, and it uses it to bring ships to its mouth, like a fisherman with a lamp. You only have to go there." },
          { text: "It is a ship of the smugglers.", ok: false, result: "No ship sails under the water. Something alive carries that light, and it uses it to bring ships to its mouth, like a fisherman with a lamp. You only have to go there." },
        ] },
      { type: "choose", at: "needles_throat", go: "Go to Needle's Throat", title: "Between the black rocks", prop: "lantern",
        text: [`Your boat stops in front of the two black rocks. The four sailors have become very interested in their own feet.

There is no wind. The water turns slowly, like soup in a pot.

Then, deep down, somebody seems to light a lamp. It is a warm, yellow light. It comes up towards you, and behind it there is something as big as the harbour.`,
        `Your boat stops in front of the two black rocks. All four sailors are looking very carefully at their own boots.

There is no wind at all. The water is turning round very slowly.

Then, far below you, a warm yellow light appears. It comes up towards you, and little by little you begin to see how big the thing behind it is.`,
          `Your boat comes to rest in front of the two black rocks. All four sailors have discovered something fascinating about their own boots.

There isn't a breath of wind. The water is turning, very slowly, like soup that somebody has just stopped stirring.

And then, a long way down, a lamp seems to be lit. It is a warm, yellow, welcoming sort of light. It rises towards you, and gradually you begin to make out how much there is behind it.`],
        question: "You have found what closes the strait. What now?",
        choices: [
          { text: "Hold on to the boat and don't look away.", result: "It looks at you, and you look at it. Then the light goes down again, as if it had all the time in the world. You know what it is now. Beating it is another matter: get ready, and row in when you feel strong enough." },
          { text: "Row back, quietly, and get ready first.", result: "Four sailors have never agreed with anybody so quickly. You know what it is now. Come back for it when you feel strong enough." },
        ] },
    ],
    reward: { xp: 200, shards: 9, items: ["potion", "aegis"], piece: "isles_blade", best: ["amulet"] },
  },

  // Solo toca cuando la última misión ha dejado algo pendiente en el estrecho.
  m03_5: {
    code: "M03-X", hunt: true, title: "A Light in the Water", kind: "Boss hunt", minutes: 15, after: ["m03_4"], bestAt: 9,
    about: "Go back to Needle's Throat and open the way to the sea.",
    intro: [`Hunter,

You have already seen what lives in Needle's Throat. It is still there, the ships are still in the harbour, and there is very little food left in the islands.

There is nothing to find out this time. Go from the harbour to the strait, and row in when you are ready.

If something was missing the last time, you can still look for it on the way. When you arrive, you will see a list of what helps you and what you don't have.

Take potions. Good luck.`,
      `Hunter,

You have already seen what lives in Needle's Throat, so I don't need to describe it. It is still there, no ship can get past it, and the islands have almost no flour left.

This time there is nothing to investigate. Go from the harbour to the strait, and row in when you feel ready.

If there was something that you didn't manage to do last time, you can still do it on the way. When you arrive, you will see a list of the things that will help you and the things that you don't have.

Take some potions with you, and good luck.`,
          `Hunter,

You've already met what lives in Needle's Throat, so I'll spare you the description. It hasn't moved, neither have the ships, and the islands are down to their last few sacks of flour.

There's nothing left to find out. Make your way from the harbour to the strait, and row in when you're ready.

If there was anything you had to do without last time, it's still out there and worth a detour. When you arrive you'll see a list of what you have on your side and what you're missing.

Take potions. And good luck.`],
    steps: [{ type: "lair", at: "needles_throat", go: "Go to Needle's Throat and open the way to the sea" }],
    reward: { xp: 170, shards: 8, items: ["potion", "amulet"] },
  },
};

// Sucesos de los puntos de las islas. Acertar da el premio; fallar cuesta algo de vida.
export const ISLES_EVENTS = [
  { title: "Two boats for hire", npc: "npc_latch", prize: { shards: 3 },
    text: ["A man has two boats. “The green one is cheaper than the red one,” he says. “But the red one doesn't have a hole in it.”",
      "A man rents out two boats. “The green one is much cheaper,” he says. “However, the red one floats.”",
          "A man is hiring out two boats. “The green one's a good deal cheaper,” he says. “The red one, on the other hand, floats.”"],
    question: "Which boat do you take?",
    choices: [{ text: "The red one.", ok: true, result: "It costs more, but it stays on top of the water. On the seat you find three shards that the last customer forgot." },
      { text: "The green one.", ok: false, result: "It was cheaper for a reason. You learn the reason in the middle of the crossing." },
      { text: "Neither. You swim.", ok: false, result: "The water is full of things that were waiting for somebody to have that idea." }] },
  { title: "The parrot's advice", npc: "npc_witch", prize: { items: ["scroll"] },
    text: ["An old woman has a parrot. “He always says the opposite of the truth,” she explains. The parrot looks at you. “The left bag is empty!” it says.",
      "An old woman has a parrot on her shoulder. “Don't listen to him,” she says. “He has never told the truth in his life.” The parrot looks at you. “There is nothing in the left bag,” it says.",
          "An old woman has a parrot on her shoulder. “Take no notice of him,” she says. “He's never told the truth in his life.” The parrot looks you in the eye. “There's nothing in the left bag,” it says."],
    question: "Which bag do you open?",
    choices: [{ text: "The left one.", ok: true, result: "The parrot always lies, so there is something in the left bag: a scroll. “Traitor,” says the parrot, which means that it likes you." },
      { text: "The right one.", ok: false, result: "The parrot always says the opposite: the full bag was the left one. In the right one there is another parrot, and it was asleep." },
      { text: "You ask the parrot again.", ok: false, result: "“I would never bite you,” says the parrot." }] },
  { title: "A message in a bottle", prop: "ui_read", prize: { items: ["potion"] },
    text: ["There is a paper in a bottle: “I am on a small island. I have enough water, but I don't have enough food. Please send food! PS: I am leaving my last potion in this bottle, because I don't like the taste.”",
      "You find a note in a bottle: “I am alone on an island. I have plenty of water, but almost nothing to eat, so please send any food that you can. PS: the potion is for the person who finds this. I would rather be hungry than drink it again.”",
          "There is a note in a bottle: “Stranded. Plenty of water, but hardly a thing to eat, so any food would be gratefully received. PS: the potion is for whoever finds this. I'd sooner starve than drink it again.”"],
    question: "What does this person need?",
    choices: [{ text: "Something to eat.", ok: true, result: "You put your bread in the bottle and throw it back into the sea. The potion is yours. It does taste terrible." },
      { text: "Something to drink.", ok: false, result: "There is plenty of water there: it is food that is missing. While you are thinking about it, a wave takes the bottle and hits you with it." },
      { text: "The potion back.", ok: false, result: "They hate it! They need food. You throw the potion, the bottle comes back, and it finds your forehead." }] },
  { title: "The queue", npc: "buccaneer", prize: { shards: 3 },
    text: ["Five pirates are waiting in a line. “This is the line for the toilet,” says the last one. “The line for the free shards is over there. It's shorter, but nobody believes me.”",
      "Five pirates are waiting in a line. “This line is for the toilet,” says the last one. “The free shards are over there, and there is almost nobody waiting. I keep telling people, but they just laugh at me.”",
          "Five pirates are standing in line. “This one's for the toilet,” says the one at the back. “The free shards are over there. Hardly any queue at all. I keep telling people, and they just laugh.”"],
    question: "What do you do?",
    choices: [{ text: "Go to the other line.", ok: true, result: "There really are free shards. It is a mistake in somebody's accounts, and you are gone before they find it." },
      { text: "Stay in this line.", ok: false, result: "You wait for an hour, and it is for the toilet. It is not a good toilet." },
      { text: "Go to the front of the line.", ok: false, result: "There are five pirates in this line, and all five have been waiting for a very long time." }] },
];
