// Zona 16: The Grudging Heights of Haldrun (sin DOM). El formato está explicado en world-data.js.
// Un texto puede ser una frase o dos versiones: [fácil (A1-B1), completa (B2-C2)]. Las opciones escritas de las charlas también: { easy, full }.

const GORM = {
  name: "Gorm, giant", sprite: "npc_gorm",
  persona: "A giant, thirty feet tall, who keeps goats. A huge rock has fallen on his stable and flattened it. He is furious with his neighbour, the giantess Ulla. In Haldrun nobody listens unless you first admit that they are partly right: if the player just contradicts him, he roars and stops listening. If the player says 'Although you're right that…', he calms down at once. He is hiding something: his goats eat rope all the time, and they ate the ropes that held up Ulla's wall. He admits it only if the player agrees with something first and then asks what the goats eat.",
};
const NOB = {
  name: "Nob and Hob, trolls", sprite: "npc_nob",
  persona: "Two bridge trolls who speak as one: Nob is the clever one and Hob repeats the last word. They charge a toll and a half to cross the stone bridge: one for crossing and a half for the trouble. They are proud of their bridge and secretly hurt that nobody says it is a good one. They love haggling, but only done properly: first you admit that they have a point, then you say 'however'. They accept one shard, or a cheese, if the player says the bridge is good and that the refugees have nothing. They hate Old Tollgut, who ate the last toll collector.",
};
const TOVE = {
  name: "Tove, bridgekeeper", sprite: "npc_tove",
  persona: "The human who looks after the rope bridges. Forty, small, strong, always joining ropes. She was found as a baby on a bridge by the old giant lord Oskmar, who brought her up as his daughter. His will left Haldrun to her, and she cut that line out of the stone herself with a chisel, because she doesn't want to rule: she wants to repair bridges. She doesn't lie, but she changes the subject to ropes. If the player is kind and agrees that she had good reasons, she admits it. All winter somebody very tidy has been borrowing her best tools and returning them clean.",
};
const RUNA = { name: "Runa, innkeeper", sprite: "npc_runa" };
const ULLA = { name: "Ulla, giantess", sprite: "npc_ulla" };
const EVEN = { name: "Hrodda Evenground", sprite: "boss_hrodda" };

// ---------------------------------------------------------------- semijefes y boss
export const TOLLGUT = { name: "Old Tollgut", sprite: "boss_tollgut", trait: "tough" };
export const RAGVOR = { name: "Ragvor Skullsplitter", sprite: "boss_ragvor", trait: "fierce" };
const HRODDA = {
  name: "Hrodda Evenground", sprite: "boss_hrodda", hp: 575, atk: 36,
  phases: [{ at: 1, shell: 0.55 }, { at: 0.67, flood: 0.08, text: "She drives in a wedge with a single blow, exactly where she has marked it. The edge of the mountain says “crack”, and the snow under your feet begins to move, with you on it.", dry: "She drives in a wedge with a single blow. The edge of the mountain says “crack”. But you know how to read her numbers, and you are standing on the one square yard that she isn't going to need. The snow goes past you on both sides." }, { at: 0.34 }],
  floodText: "The snow is carrying you to the edge", stunText: "“HRODDA!” It is Tove, on the ridge, very small and very loud. “In my father's house we FINISH our sentences!” The big mallet stops in the air. She was brought up in that house too.",
  rage: { at: 0.34, topics: [], text: "A lock of grey hair has come out of its braid. She looks at it. She has been neat for four hundred years. “Although I dislike raising my voice,” she says, and then she raises it, and the whole mountain hears." },
  finishers: ["Although + sentence", "Despite + -ing / noun", "However,"],
  mood: { door: { wicket: { hp: 0.9 }, wide: { atk: 0.9 } } },
};

const FOES = {
  rock: ["Rock-Hurling Giant", "rock_giant", "tough"], fire: ["Exiled Fire Giant", "exiled_fire_giant", "fierce"], griffin: ["Cliff Griffin", "cliff_griffin", "fierce"], cato: ["Catoblepas", "catoblepas", "tough"],
  bandit: ["Highland Bandit", "highland_bandit"], troll: ["Bridge Troll", "bridge_troll", "tough"], ettin: ["Ettin", "ettin", "tough"], sapper: ["Dwarf Sapper", "dwarf_sapper"],
  cyclops: ["Red-Bearded Cyclops", "red_cyclops", "fierce"], yeti: ["Yeti", "yeti", "fierce"],
};
const { rock, fire, griffin, cato, bandit, troll, ettin, sapper, cyclops, yeti } = FOES;

export const HALDRUN = {
  name: "The Grudging Heights of Haldrun", dungeon: "forge", level: 26, map: "img/world-haldrun.png", theme: "wild", start: "underledge",
  intro: "Mountains so high that the giants have to bend their heads. Their old lord is dead, the bridges are rotting, and no giant will listen to another giant. They have all agreed on one thing only: somebody small should decide. You're the smallest person that they could find.",
  points: {
    underledge: { name: "Underledge", icon: "ui_home", x: 48.7, y: 90, text: "A human village under a shelf of rock. When the giants argue, dust falls into the soup. The people have learned to put a plate on top." },
    goat_terraces: { name: "The Buttress Terraces", icon: "ui_match", x: 13.5, y: 82, daily: true, foes: [cato, rock], text: "Stone steps as big as fields. The goats here were bred for war, and nobody has told them that it's over." },
    toll_and_a_half: { name: "The Toll-and-a-Half", icon: "gold", x: 72.2, y: 86, daily: true, foes: [troll, ettin], text: "A good stone bridge. It costs one toll to cross it, and a half for the conversation." },
    nether_sill: { name: "Nether Sill", icon: "ui_mistakes", x: 91.8, y: 84, daily: true, foes: [yeti, cato], text: "There was a village here. You can see the chimneys. One of them is still smoking, and somebody is singing underneath." },
    long_apology: { name: "The Long Apology", icon: "ui_read", x: 23.5, y: 55.5, daily: true, foes: [sapper, ettin], text: "A very long rope bridge. It was built by two giants, one from each side, to say sorry. They met in the middle and argued about the colour of the ropes." },
    moot_ring: { name: "The Moot Ring", icon: "ui_match", x: 50.8, y: 55.3, daily: true, foes: [bandit, rock], text: "A ring of stone seats where the giants hold their trials. There is one human chair. It's on a table.",
      later: [["verdict", "share", "A ring of stone seats. Two giants are sitting next to each other. They aren't speaking, but they are sharing a cheese the size of a cart."]] },
    windlass_tower: { name: "The Windlass Tower", icon: "gate_forge", x: 87.2, y: 58.5, daily: true, foes: [griffin, cyclops], text: "A tower full of chains and wheels. They used to open and shut the great gate from here. Now they only make noises at night." },
    griffin_aerie: { name: "The Griffin Aerie", icon: "ui_mistakes", x: 89.3, y: 38, daily: true, foes: [griffin], text: "Nests as big as beds, on a shelf of rock. Griffins line them with anything soft or shiny: scarves, spoons, legal documents." },
    oskmar_hall: { name: "Oskmar's Hall", icon: "door", x: 50, y: 33.5, daily: true, foes: [fire], text: "The house of the dead lord. His cup is still on the table. You could swim in it.",
      later: [["heir", "public", "The house of the lord of Haldrun. There is a very small chair next to the very large one, and there's a coil of rope on it, and nobody has dared to move it."]] },
    bridge_lodge: { name: "The Bridgekeeper's Lodge", icon: "ui_talk", x: 13.5, y: 21, daily: true, foes: [cyclops, sapper], text: "A wooden house full of rope. Everything in it is tied to something else." },
    stormgate: { name: "The Stormgate", icon: "door", x: 50, y: 10.7, daily: true, foes: [fire, yeti], text: "The only way through the mountains. It's as high as a cathedral, and it is struck by lightning so often that it hums.",
      later: [["door", "wicket", "The great gate is shut. The little door at the bottom is open, and people are going through it in a line, one by one, with their hats on."], ["door", "wide", "The great gate stands open. Carts go through it four at a time. So does the wind."]] },
    snow_loft: { name: "The Snow Loft", icon: "trap", over: "shrine", x: 82.8, y: 15.6, lair: true, text: "The highest shelf of the whole range. The snow on it is as deep as a church, and it is perfectly, strangely flat.",
      later: [["last", "bridges", "The highest shelf of the whole range. Somebody has put up a sign: “UNSAFE. PLEASE GO ROUND. H.E.” The handwriting is extremely tidy."], ["last", "exile", "The highest shelf of the whole range. The snow lies as it fell, in lumps. It looks happier."]] },
    milestone: { name: "The Disputed Milestone", x: 47, y: 72.3, fork: true, text: "“UNDERLEDGE, 1 MILE,” says the stone. Below, in larger letters: “ALTHOUGH THAT DEPENDS ON YOUR LEGS.”" },
  },
  // Caminos: [de, a, puntos pequeños entre medias, trazado en píxeles del mapa de 384x512].
  roads: [
    ["underledge", "milestone", 0], ["underledge", "toll_and_a_half", 0], ["milestone", "goat_terraces", 1, [[116, 396]]], ["milestone", "long_apology", 1, [[138, 338]]], ["milestone", "moot_ring", 0], ["goat_terraces", "long_apology", 1, [[40, 344]]],
    ["toll_and_a_half", "windlass_tower", 1, [[310, 372]]], ["toll_and_a_half", "nether_sill", 0], ["windlass_tower", "griffin_aerie", 0], ["moot_ring", "windlass_tower", 1, [[264, 292]]], ["moot_ring", "oskmar_hall", 1], ["oskmar_hall", "bridge_lodge", 1, [[118, 146]]],
    ["long_apology", "bridge_lodge", 1, [[74, 190]]], ["oskmar_hall", "stormgate", 1], ["griffin_aerie", "oskmar_hall", 1, [[266, 190]]], ["stormgate", "snow_loft", 1, [[254, 82]]],
  ],
  quests: ["m16_1", "m16_2", "m16_3", "m16_4", "m16_5"],
  elites: [
    { ...TOLLGUT, at: "toll_and_a_half", text: "Something very fat is sitting in the river under the bridge. There is a wooden sign sticking out of its stomach, from the inside: “PLEASE PAY HERE.” Old Tollgut ate the toll collector. Then he ate the toll booth. He opens his mouth and waits politely for your coins. You can throw one in and walk on. Or you can ask for proof that you paid." },
    { ...RAGVOR, at: "goat_terraces", text: "The goats have gone quiet. On the highest terrace stands an orc in a wolf's skin. He is looking at the village below as a man looks at his dinner. “Ragvor Skullsplitter,” he says. “Although it's usually the whole head.” He has come over the mountains alone, to see if anybody here is worth a war. You can go round by the lower steps. Or you can show him that somebody is." },
  ],
  lair: { at: "snow_loft", after: "m16_4", foe: HRODDA, power: 1.42, go: "Climb up to the Snow Loft",
    pending: "The snow is still being sent down on the villages by",
    text: "The snow up here is as flat as a table. There isn't one footprint on it, except hers, and hers are all exactly the same distance apart. A giantess in a grey felt coat is kneeling on the edge, with a charcoal stick behind her ear. She looks up, not unkindly. “Although I'm rather busy,” she says, “I can give you five minutes.”",
    warning: "This fight is much harder than anything else in Haldrun, and almost nobody wins the first time. If you fall, you wake up in Vell.",
    prep: {
      plans: { effect: "shell", at: "oskmar_hall", yes: "You've read her plans, and you know where she is right. Say that first, and she'll lower her guard to listen to the rest.", no: "She doesn't listen to people who only contradict her, and blows bounce off her like bad arguments. In Oskmar's Hall there are plans that explain her reasons.", again: "Study the plans again", text: "The plans are still spread out on the enormous table. You climb up by the chair and walk along the valleys with a lamp.", won: "“Although the bridges ARE falling…” You practise the sentence until the echo agrees with you.", lost: "You lose your way somewhere on page three, in a valley that has been crossed out." },
      wedge: { effect: "flood", at: "nether_sill", yes: "You can read the numbers on her wedges. When the snow goes, you'll know which square yard stays.", no: "When she drives in a wedge, the snow will take you with it. In Nether Sill there are some wedges that came down with the last avalanche.", again: "Look at the wedges again", text: "The wedges are still in the snow, next to the smoking chimney. You lay them out again in order.", won: "They go down in pairs, left and right. Between each pair, one yard doesn't move. You mark it with your boot.", lost: "You hold one of them upside down. A 6 is not a 9. The snow explains this to you." },
      heir: { effect: "stun", when: ["heir", "public"], yes: "Tove, the lady of Haldrun, has come up behind you with a rope round her waist. Hrodda served that house for four hundred years. When she gets angry and hears that voice, she will lose a blow.", no: "Nobody in Haldrun has the right to give her an order. There is somebody who could have, but you promised not to tell." },
      door: { when: ["door", "wicket"], yes: "You opened only the little door at the Stormgate, and her sledges are too wide for it. Half of her wedges are still at the bottom. She is tired from carrying the rest, and weaker.", no: "The great gate is open, and her sledges went through it. So did the refugees, with everything they own. One of them has lent you a blacksmith's apron: every blow hurts less." },
    },
    end: { save: "last", npc: { name: "Hrodda Evenground", sprite: "boss_hrodda" },
      text: [`She sits down in the snow. For the first time there's a hole in it, and it isn't in the right place.

“The bridges ARE falling,” she says. “I told them. I told them for thirty years. Although they all agreed that something should be done, nobody could agree on WHAT. So I did the sum by myself. If you fill the valleys with snow, you have a road. Flat. No bridges. Nobody would ever fall again.”

You say: Nether Sill.

She is quiet. “They were marks on my map,” she says. “Small brown marks. I thought that they were stains. When I found out that they were villages, I had already finished the calculations.” She looks at her mallet. “I could have started again. It would have taken a month. I decided that… despite the marks, it was a very good road.”

Down below, somebody has begun to dig. You can hear the spades.`,
      `She sits down heavily. She leaves a hole in the ground, and the hole is not straight, but she doesn't repair it.

“The bridges are falling down,” she says. “You have seen the ropes. I told them for thirty years. They all agreed that somebody should do something, but they could never agree what. So in the end I decided by myself. If you make the snow fall into the valleys, one after another, you get a road. It would be completely flat from one end to the other, and nobody would ever fall again.”

You say: “Nether Sill.” That is the village under the snow.

She is silent for a long time. “There were some small brown marks on my map,” she says. “I thought that they were stains. When I learned that there were people living there, I had already done all my calculations.” She turns her big hammer in her hands. “I could have started again. It was only a month of work. But I told myself that, in spite of those marks, it was a very good road.”

Far below, somebody has started to dig. You can hear the spades.`,
          `She sits down rather heavily. It leaves a dent, and the dent isn't straight, and she doesn't put it right.

“The bridges are coming down,” she says. “You've seen the ropes. I'd been telling them so for thirty years. They were all agreed that something ought to be done; it's just that no two of them could agree what it was. So in the end I sat down and worked it out by myself. You bring the snow down, valley by valley, and you've got a road. It'd be level from end to end. Nobody need ever fall off anything again.”

You say, “Nether Sill.”

It's a while before she answers. “There were some little brown marks on my map,” she says. “I'd taken them for stains. By the time I learned that there were people in them, I'd done all the sums.” She turns the mallet over in her hands. “I might have begun again. It'd have been a month's work. And I told myself that in spite of the marks it was a very fine road.”

A long way down somebody's started to dig. You can hear the spades from here.`],
      question: "What is your verdict?",
      choices: [
        { id: "bridges", text: "“Although you did wrong, you were right about the bridges. Mend them.”", result: "She thinks about it. She takes the charcoal stick from behind her ear. By evening she is standing up to her waist in the snow at Nether Sill, lifting off the roofs one by one and looking inside, and saying good evening. By the spring there isn't a rotten rope in Haldrun. She works beside Tove, who is as high as her ankle, and who checks everything twice. They argue all day long. Everybody says that the bridges have never been so level.", gift: { shards: 12, items: ["amulet"] } },
        { id: "exile", text: "“Despite your reasons, you have to go.”", result: "“That is fair,” she says. She folds the map along the old folds. She takes only the level. At the gate she stops, and she straightens a stone, and then she's gone, and the wind fills in her footprints, which are all the same distance apart. The people of Nether Sill dig until May. In June another bridge falls. Everybody agrees that something should be done.", gift: { shards: 21 } },
      ] },
  },
};

export const HALDRUN_QUESTS = {
  m16_1: {
    code: "M16-1", bestAt: 5, title: "A Small Matter of Boulders", kind: "A trial", minutes: 15,
    about: "Two giants want to throw stones at each other, and a village is sitting in the middle. They've asked for a judge. A small one.",
    intro: [`Hunter,

In the mountains of Haldrun a boulder has fallen on a stable. The stable belonged to a giant called Gorm. The boulder belonged to his neighbour, a giantess called Ulla.

Gorm says that she threw it. Ulla says that it fell. Now each of them has a pile of rocks, and between the two piles there is a village called Underledge.

The giants have a law court, the Moot Ring. But no giant accepts another giant as judge. So they've asked for “somebody small, with no opinions”. I gave them your name. I hope you don't mind.

There is one thing that you should know about the giants. If you only tell them that they're wrong, they stop hearing you. First you have to say where they are RIGHT. After that you can say anything.`,
      `Hunter,

There is some trouble in Haldrun, the mountains where the giants live. A huge rock has fallen on a stable. The stable belonged to a giant called Gorm, and the rock belonged to his neighbour, a giantess called Ulla.

Gorm says that she threw it. Ulla says that it slipped. Now each of them has made a big pile of rocks, and between the two piles there is a village.

The giants have a court of law, called the Moot Ring, but they have no judge, because no giant will accept the decision of another giant. So they have asked for “somebody small, without opinions”. I gave them your name. I hope that you don't mind.

One thing is important up there. If you just tell a giant that he is wrong, he stops listening. First you must say where he is right. After that you can tell him whatever you like.`,
          `Hunter,

There's been a bit of bother up in Haldrun. A boulder has come down on a stable. The stable was the property of a giant by the name of Gorm, and the boulder was the property of the lady next door, whose name is Ulla.

According to him, it was thrown. According to her, it slipped. By now they've each got together a heap of rocks, and in between the two heaps there's a village.

They do have a court of law, known as the Moot Ring. What they haven't got is a judge, since there's not a giant alive who'd take a ruling from another giant. They've therefore requested “someone small, without opinions”. I put your name down. I do hope that was all right.

I'd better tell you the one thing that matters up there. A giant who's simply told he's wrong goes deaf. You've got to begin with whatever he's right about. Once you've done that, you can tell him what you like.`],
    steps: [
      { type: "read", at: "underledge", title: "How to talk to giants", npc: RUNA, go: "Speak to the innkeeper in Underledge",
        text: [`Runa, the innkeeper, has lived under giants for sixty years. She puts a plate on your soup.

“My father once told Gorm: ‘You are wrong.’ Just like that,” she says. “We found his hat.

“My mother was cleverer. She used to say: ‘ALTHOUGH you have a very fine voice, Gorm, it's three in the morning.’ And he went to bed.”

She writes three sentences on the table with a wet finger. “Which one would you say to him?” she asks. It is a test. There's a loud noise above, and some dust falls on the plate.`,
        `Runa owns the inn, and she has lived under the giants for sixty years. She puts your soup in front of you and covers it with a plate.

“My father told Gorm to his face that he was wrong,” she says. “He said nothing else. Later we only found his hat.

“My mother was cleverer. ‘Although you have a lovely voice, Gorm,’ she used to say, ‘it is three in the morning.’ And he went to bed like a good boy.”

With her finger she writes three sentences on the table with soup. “Which one would you say to him?” she asks. Something heavy hits the ground above, and dust falls on the plate.`,
          `Runa keeps the inn, and she's lived underneath giants for sixty years. She sets your soup in front of you and puts a plate on top of it.

“My father told Gorm to his face that he was wrong,” she says. “That was all he said. We found the hat.

“Now, my mother had more sense. ‘Although it's a lovely voice you've got, Gorm,’ she'd say, ‘it is three in the morning.’ And off to bed he'd go, as good as gold.”

She dips a finger in the soup and writes three sentences along the table top. “Go on,” she says. “Which of them would you try on him?” There's a thud from overhead, and a trickle of dust runs down on to the plate.`],
        question: "Which sentence is the best one?",
        choices: [
          { text: "“Although your stable was beautiful, we don't know yet what happened.”", ok: true, result: "“First the honey, then the medicine,” says Runa. “ALTHOUGH, and then the nice thing, and then what you really mean. The important part comes at the end.” She takes the plate off your soup. “You'll do,” she says. “Gorm is up on the terraces, with what's left of his stable. Listen to the goats. They aren't as stupid as he is.”" },
          { text: "“Although we don't know what happened, your stable was beautiful.”", ok: false, result: "Nearly! But listen to what comes at the END: that's what he'll remember, and now you're only talking about the stable. First the honey, and THEN the medicine. Runa takes the plate off your soup. “Gorm is up on the terraces,” she says. “Listen to the goats. They aren't as stupid as he is.”" },
          { text: "“You don't know what happened, Gorm.”", ok: false, result: "Runa takes away your hat. “I'll keep this,” she says. “It saves looking for it afterwards.” First the honey, and THEN the medicine: “ALTHOUGH your stable was beautiful…” She gives you back the hat. “Gorm is up on the terraces,” she says. “Listen to the goats. They aren't as stupid as he is.”" },
        ] },
      { type: "talk", at: "goat_terraces", npc: GORM, go: "Hear Gorm's side at the Buttress Terraces",
        scene: "On enormous stone terraces with goats. The giant Gorm is standing beside his flattened stable, holding a rock. The player is the judge and has to hear his side, conceding that he is partly right before asking anything awkward.",
        open: ["A stable lies on the ground. It's as flat as a letter. A giant is standing next to it with a rock in each hand. “SHE THREW IT,” he says. Your ears hurt.",
          "There was a stable here, but now it is as flat as a letter. The giant next to it is holding a rock in each hand. “She threw it,” he says, and the noise hurts your ears.",
          "There's a stable, or there was; it's about as thick as an envelope. The giant beside it has a rock in either hand. “She threw it,” he remarks, and you feel your ears pop."],
        goals: [
          { id: "concede", text: "Say where he is right", rule: "The player has conceded something: that he has a right to be angry, that it was a good stable, etc." },
          { id: "saw", text: "Ask if he actually saw it", rule: "The player has asked whether he saw her throw it." },
          { id: "goats", text: "Ask about the goats", rule: "The player has asked about the goats or what they eat." },
        ],
        script: [
          { say: ["He is waiting. A goat is eating your shoelace.", "He bends down to hear your answer. Meanwhile a goat is eating the lace of your boot.",
          "He leans down for your reply. In the meantime a goat has started on your bootlace."], options: {
            easy: [
              { text: "“You're right to be angry. It was a good stable.”", ok: true, why: "“Be right to be angry”: honey first. He puts down one rock." },
              { text: "“You have right to be angry. It was a good stable.”", ok: false, why: "In English you ARE right: “You're right to be angry.”" },
              { text: "“Calm down.”", ok: false, why: "Nobody in history has calmed down because of “calm down”. Honey first: “You're right to be angry.”" }],
            mid: [
              { text: "“You're right to be angry. It was a good stable.”", ok: true, why: "“Right to” + verb agrees with what he feels." },
              { text: "“You're right of be angry. It was a good stable.”", ok: false, why: "We say “right to be angry”." },
              { text: "“You have right to be angry. It was a good stable.”", ok: false, why: "In English you “are” right, you don't “have” right." }],
            full: [
              { text: "“You've every right to be furious. I'd be furious myself.”", ok: true, why: "“Have every right to”: a very strong concession. He puts down one rock." },
              { text: "“You've every right of being furious. I'd be furious myself.”", ok: false, why: "“Have every right TO BE furious.”" },
              { text: "“You've all the right to be furious. I'd be furious myself.”", ok: false, why: "The phrase is “every right”." }] } },
          { say: ["“FINALLY!” says Gorm. He wipes his nose with a tree. “Somebody who understands! She threw it. On purpose.”", "“At LAST,” says Gorm, and he cleans his nose with a small tree. “Somebody understands me. She did it on purpose. She aimed at it.”",
          "“At LAST,” says Gorm, and blows his nose on a small tree. “A bit of understanding. It was deliberate, that was. She took aim.”"], options: {
            easy: [
              { text: "“Although I believe you, I have to ask. Did you see it?”", ok: true, why: "“Although” + a sentence, and then the question. Beautifully done." },
              { text: "“Despite I believe you, I have to ask. Did you see it?”", ok: false, why: "“Despite” doesn't go with a sentence. “ALTHOUGH I believe you…”" },
              { text: "“Although I believe you, but I have to ask. Did you see it?”", ok: false, why: "“Although” or “but”, never both." }],
            mid: [
              { text: "“Although I believe you, I have to ask. Did you see it?”", ok: true, why: "“Although” accepts one idea before the difficult question." },
              { text: "“Although I believe you, but I have to ask. Did you see it?”", ok: false, why: "With “although” we don't add “but”." },
              { text: "“Despite I believe you, I have to ask. Did you see it?”", ok: false, why: "“Despite” goes before a noun or “-ing”, not before a sentence." }],
            full: [
              { text: "“Much as I'd like to take your word for it, did you see her do it?”", ok: true, why: "“Much as” + a sentence: although, very much. An elegant one." },
              { text: "“Much that I'd like to take your word for it, did you see her do it?”", ok: false, why: "“Much AS I'd like to…”" },
              { text: "“Despite I'd like to take your word for it, did you see her do it?”", ok: false, why: "“Despite” + noun or -ing. With a sentence: “although”, “much as”." }] } },
          { say: ["Gorm looks at his feet. It takes some time: they're a long way down. “I was asleep,” he says. The goat has finished your shoelace. It starts on the other one.", "Gorm looks at his feet, which are a long way down. “Maybe I was sleeping,” he says. The goat has finished your lace, and it starts to eat the other one.",
          "Gorm studies his feet, which are some way off. “I may have been having a nap,” he says. The goat has got through your lace, and moves on, with interest, to its neighbour."], options: {
            easy: [
              { text: "“What do your goats eat, apart from shoelaces?”", ok: true, why: "“Apart from”: except. And the best question of the day." },
              { text: "“What do your goats eat, apart of shoelaces?”", ok: false, why: "“Apart FROM”." },
              { text: "“What eat your goats, apart from shoelaces?”", ok: false, why: "That means “what animal eats your goats?”. “What DO your goats EAT?”" }],
            mid: [
              { text: "“What do your goats eat, apart from shoelaces?”", ok: true, why: "A present simple question about habits." },
              { text: "“What do your goats eats, apart from shoelaces?”", ok: false, why: "After “do” we use the verb without “s”." },
              { text: "“What your goats eat, apart from shoelaces?”", ok: false, why: "The question needs “do”." }],
            full: [
              { text: "“Fine animals. They do seem partial to a bit of string, though.”", ok: true, why: "“Partial to”: fond of. And “though” at the end: a very soft “but”." },
              { text: "“Fine animals. They do seem partial for a bit of string, although.”", ok: false, why: "“Partial TO”, and at the end of a sentence it's “though”, never “although”." },
              { text: "“Fine animals. However they do seem partial to string though, but.”", ok: false, why: "One “but” is enough: “…, though.”" }] } },
        ],
        end: ["Gorm goes a dark red, from the neck up, like a sunset. “Rope,” he says. It's almost a whisper; only two trees lose their leaves. “They like rope. All of them. They always have.” You both look up at Ulla's wall. It used to be held in place by twelve ropes, as thick as your body. Now there are twelve little ends, and they've all been chewed. “Although,” says Gorm quickly, “it IS her wall.”",
          "Gorm's face turns red, from his neck upwards. “Rope,” he says, very quietly for a giant. “They love it. They have always loved it.” You both look at Ulla's wall. It used to be held up by twelve ropes as thick as a man. Now there are twelve ends of rope, and the goats have chewed all of them. “Although it IS her wall,” says Gorm very quickly.",
          "A deep red spreads upwards from Gorm's collar, like a sunset going the wrong way. “Rope,” he says. For him it's a whisper; no more than a couple of trees are affected. “They've a taste for it. They've always had.” The two of you look up at Ulla's wall. It used to be held by a dozen ropes as thick as a man. There are a dozen frayed ends there now, and every one's been chewed. “Although it IS her wall,” says Gorm, rather fast."],
        fail: "“SO YOU'RE ON HER SIDE!” roars Gorm. You are blown over, and so are four goats. When it's quiet again, you get up. Start with something he's right about. There must be something." },
      { type: "read", at: "long_apology", title: "The Pact of Good Neighbours", prop: "mural", go: "Read the pact on the bridge of the Long Apology",
        text: [`On the posts of the bridge the old giants cut their laws. One word on every post. You have to walk the whole bridge to read a sentence.

“ALTHOUGH – A – WALL – BELONGS – TO – THE – ONE – WHO – BUILT – IT,” you read. By now you're in the middle, and the wind is pulling at your coat. That's quite clear. Ulla built it, so it's Ulla's fault.

You could go back. It's a long way to the other side.

But the sentence began with “although”.`,
        `On this long rope bridge the old giants wrote their laws, one word on each post. To read a sentence you have to walk across.

“Although – a – wall – belongs – to – the – one – who – built – it,” you have read so far. You are about in the middle, and the wind is pulling your coat. It seems clear: Ulla built the wall, so the wall is hers, and the problem is hers.

You could go back now. There is still a lot of bridge in front of you, and it is moving.

But the sentence did start with “although”.`,
          `It's here that the giants of old had their laws carved, one word to a post, all along the bridge. You can't read a sentence without crossing.

“Although – a – wall – belongs – to – the – one – who – built – it,” you've got so far. You're about halfway over, with the wind tugging at your coat. It seems clear enough. She built it, so it's hers, and so's the blame.

You might as well turn back. There's an awful lot of bridge still to go, and it's swaying.

On the other hand, the thing did begin with “although”.`],
        question: "What do you do?",
        choices: [
          { text: "Walk on. After “although”, the important half is still coming.", ok: true, result: "“…ITS – ROPES – ARE – THE – DUTY – OF – ANYBODY – WHO – KEEPS – GOATS – NEARBY.” There it is, on the last ten posts. So the wall is hers, and the ropes are his, and they're both right, and they're both to blame. You go back along the whole bridge. Nobody has read as far as the end for two hundred years." },
          { text: "Go back. It's clear: Ulla is to blame.", ok: false, result: "You've only got HALF the sentence! “Although…” means that the real point is still to come. The wind turns you round, and you read the other half: “…ITS ROPES ARE THE DUTY OF ANYBODY WHO KEEPS GOATS NEARBY.” The wall is hers, and the ropes are his. Nobody has read as far as the end for two hundred years." },
          { text: "Ask somebody how it ends.", ok: false, result: "Everybody knows the first half by heart, and they're all sure that that's all there is. It has started three wars. You walk to the other side: “…ITS ROPES ARE THE DUTY OF ANYBODY WHO KEEPS GOATS NEARBY.” The wall is hers, and the ropes are his. Nobody has read as far as the end for two hundred years." },
        ] },
      { type: "fight", at: "moot_ring", foes: [rock], go: "Open the trial at the Moot Ring", text: "The whole of Haldrun has come. Before you can sit down, somebody throws a rock over your head, only for fun. A giant made of grey stone laughs at the back. He doesn't care who wins; he comes to all the trials, because there are always rocks. “I OBJECT,” he says, and he picks up another one. In the Moot Ring a judge who can't dodge isn't respected.", won: "He's carried out, still laughing. “GOOD JUDGE,” he says. The giants sit down, one after another, and it's like mountains sitting down. Then they are quiet. On the left is Gorm, and on the right is Ulla. They are all looking at a chair on a table." },
      { type: "choose", at: "moot_ring", save: "verdict", go: "Give your verdict", npc: ULLA,
        text: [`“I built that wall with my own hands,” says Ulla. She is very straight and very pale. “Although it fell on his stable, I did NOT throw it. And I won't pay for something that I didn't do.”

“HER WALL!” says Gorm. “MY STABLE!”

You know what the goats ate, and you know how the law ends. So does Gorm, and he's looking at you like a very large dog that has eaten the dinner.

At the back an elderly giantess in a grey coat puts up her hand. She has measured everything. “Although nobody has asked me,” she says kindly, “the wall is two degrees out of true. This would all be so much simpler if the ground were flat.” She sits down again and writes something in a small book.`,
        `“I built that wall with these two hands,” says Ulla. Her face is white and she is sitting very straight. “It is true that it fell on his stable. But I didn't throw it, and I will not pay for something that I didn't do.”

“HER WALL!” shouts Gorm. “MY STABLE!”

You know what the goats ate, and you know how the law on the bridge ends. Gorm knows that you know. He looks at you like a huge dog that was alone with the meat.

An old giantess in a grey coat at the back raises her hand. She has measured everything. “May I speak, although nobody asked me?” she says politely. “The wall was not straight before it fell. All this would be much easier if the ground were flat.” She sits down and writes something.`,
          `“I put that wall up with these two hands,” says Ulla. She's very pale, and she's sitting very straight. “I don't deny that it came down on his stable. But I didn't throw it, and I'm not going to pay for something that I never did.”

“HER WALL!” says Gorm. “MY STABLE!”

You're aware of what the goats had for supper, and of how that sentence ends. Gorm's aware that you are. He's gazing at you like some enormous dog that's been alone with the roast.

An elderly giantess at the back, in a grey felt coat, has raised her hand. It appears that she's measured everything. “If I might, although I wasn't called,” she says pleasantly. “It was two degrees out of true to begin with. I can't help feeling that all this would be a great deal simpler if the ground were level.” She sits down and makes a note.`],
        question: "What is your verdict?",
        choices: [
          { id: "share", text: "“Although it's her wall, the ropes were his. You'll both rebuild both.”", result: "Nobody breathes. It is a dangerous moment: nobody is completely right. Then Gorm says, in a small voice, “They do like rope.” And Ulla looks at the stable, and she says, “It was rather a nice stable.” By the evening they're carrying stones together. By the next evening they're arguing about the colour of the door. Runa comes out and takes the plate off her soup.", gift: { shards: 6 } },
          { id: "ulla", text: "“It's Ulla's wall, so Ulla pays.”", result: "“THERE!” says Gorm. He picks you up and he kisses you, and it's like being kissed by a cow. He is so happy that he empties his pockets on the table. Ulla pays. She doesn't say one word. As she goes out she stops by your chair. “How far did you get along the bridge?” she asks. You don't answer. That winter nobody looks after the ropes.", gift: { shards: 10 } },
        ] },
    ],
    epilogueOn: "verdict",
    epilogue: { share: "In Haldrun there's a new stable, and there's a new wall, and a sign for goats: “ALTHOUGH THIS IS ROPE, IT IS NOT FOR YOU.” It doesn't work, but it's very well written.", ulla: "In Haldrun there's a new stable. The wall is still lying where it fell. The goats have found some more rope." },
    reward: { xp: 225, shards: 9, items: ["potion", "scroll"], piece: "haldrun_mantle", best: ["aegis"] },
  },

  m16_2: {
    code: "M16-2", bestAt: 6, title: "Despite the Gate", kind: "Repair", minutes: 15,
    about: "The only pass through the mountains is stuck, and a hundred people are waiting to get out before the storm.",
    intro: [`Hunter,

There is one way through the mountains of Haldrun: the Stormgate. It is as high as a cathedral, and it's opened by wheels in a tower. Three weeks ago the wheels stopped.

A hundred people are waiting in Underledge. Their villages have been buried by avalanches. They want to cross the mountains before the next storm, with their children and their beds and their grandmothers.

The storm will be here tomorrow.

Something is missing from the wheels. Find it, put it back, and open the gate.

And please read the instructions. All of them. I know that nobody does, but giants write the important thing at the end.`,
      `Hunter,

There is only one way through the mountains of Haldrun, the Stormgate. It is as tall as a cathedral, and big wheels and chains in a tower open it. Three weeks ago they stopped working.

About a hundred people are waiting in the village of Underledge. The snow has destroyed their homes, and they want to cross the mountains before the next storm, with their children, their beds and their grandmothers.

The next storm is expected tomorrow.

I hear that one piece is missing. Find it, put it back and open the gate.

One more thing: read the instructions to the very end of the page. I know that nobody ever does. But when a giant really wants you to know something, he usually writes it last.`,
          `Hunter,

There's only the one way through the mountains at Haldrun, and that's by the Stormgate. It's the height of a cathedral, and it's worked by wheels in a tower. The wheels stopped three weeks ago.

There are about a hundred people stuck in Underledge. They've lost their villages to the avalanches, and they'd like to be over the pass before the next storm, together with their children, their mattresses and their grandmothers.

The next storm is expected tomorrow.

I understand that there's a part missing. I'd like you to find it, put it back where it goes, and get that gate open.

One more thing. Do read the instructions, right to the bottom of the page. I realise that nobody ever has. But if there's something that a giant really wants you to know, he'll generally have put it last.`],
    steps: [
      { type: "read", at: "underledge", title: "What to bring to a troll", npc: RUNA, go: "Speak to the people waiting in Underledge",
        text: [`The inn is full of people sitting on bags. To reach the tower you have to cross the trolls' bridge, and the trolls want a toll and a half. Nobody has any money.

You ask what the trolls are like. Everybody answers together:

“They're greedy, but they're honest,” says a farmer.
“Although they shout, they've never hurt anybody,” says a mother.
“In spite of what people think, they don't care about money,” says an old man. “I said once that it was a lovely bridge. One of them cried.”

You can carry one thing. They offer you a bag with their last eleven coins, a sword and a cheese.`,
        `The inn is full of people who are sitting on their bags. To get to the tower you have to cross the bridge of the trolls. They ask for a toll, money that you pay to cross, and nobody has it.

You ask what the trolls are like, and everybody answers at the same time. “Greedy,” says a farmer, “but honest.” “They shout a lot,” says somebody's mother, “but they have never hurt anybody.” “In spite of what people think, they don't care about money,” says an old man. “Once I said that it was a lovely bridge, and one of them started to cry.”

You can only carry one thing. There is a bag with their last eleven coins, a sword and a cheese.`,
          `There isn't a space in the inn that hasn't got somebody sitting in it on a bag. You can only get to the tower by the trolls' bridge. The trolls are asking a toll and a half, and nobody's got it.

You ask what sort of people they are, and you're told by everyone at once. “Greedy,” says a farmer, “but straight.” “They do bellow,” says somebody's mother, “though I never heard that they laid a finger on anyone.” “It isn't the money, whatever people say,” an old man puts in. “I just happened to remark, once, that it was a lovely bit of bridge. Well, one of them burst into tears.”

You've a hand free for one thing. They've got a bag with the last eleven coins between them; they've got a sword; and there's a cheese.`],
        question: "What do you take?",
        choices: [
          { text: "The cheese, and something nice to say about the bridge.", ok: true, result: "“In spite of what people think, they don't care about money.” The old man nods at you: somebody was listening. He wraps up the cheese. “It's called Old Grudge,” he says. “Be careful. It was made before I was born.” Somewhere above, the wind is trying the shutters one after another." },
          { text: "The bag of coins.", ok: false, result: "“IN SPITE OF what people think, they DON'T care about money.” And it's all that these people have! The old man takes back the bag, and he gives you the cheese. “And say something about the bridge,” he says. Somewhere above, the wind is trying the shutters one after another." },
          { text: "The sword.", ok: false, result: "“ALTHOUGH they shout, they've never hurt anybody.” There's no need to be the first! The old man takes back the sword, and he gives you the cheese. “And say something about the bridge,” he says. Somewhere above, the wind is trying the shutters one after another." },
        ] },
      { type: "talk", at: "toll_and_a_half", npc: NOB, go: "Haggle with the trolls at the Toll-and-a-Half",
        scene: "At the stone bridge of two trolls, Nob and Hob, who charge a toll and a half. The player wants to cross without money, with a cheese, and has to haggle well: first admit that the trolls have a point, then argue.",
        open: ["Two trolls are sitting on the bridge. “A toll and a half,” says Nob. “Half,” says Hob. “One for the bridge,” says Nob, “and half because we're nice about it.”",
          "Two trolls are sitting on the wall of the bridge. “That will be a toll and a half,” says Nob. “Half,” says Hob. “One toll is for the bridge,” explains Nob, “and the half is because we are so pleasant about it.”",
          "There are two trolls sat on the parapet. “That'll be a toll and a half,” says Nob. “Half,” says Hob. “One's for the bridge,” explains Nob, “and the half's for being so pleasant about it.”"],
        goals: [
          { id: "bridge", text: "Admit that it's a good bridge", rule: "The player has praised the bridge or conceded that they deserve something." },
          { id: "poor", text: "Explain that the refugees have no money", rule: "The player has explained that people have no money or need to cross." },
          { id: "deal", text: "Offer them the cheese", rule: "The player has offered the cheese or another deal." },
        ],
        script: [
          { say: ["They hold out two hands. One is larger than the other, for the half.", "Two hands are waiting for your money. One is much bigger than the other, but the bigger one is not the hand for the half.",
          "Two palms are extended. One of them's a good deal bigger than the other; that's not, it turns out, the one for the half."], options: {
            easy: [
              { text: "“It's a very good bridge. You must be proud of it.”", ok: true, why: "“Proud OF.” Hob looks away quickly." },
              { text: "“It's a very good bridge. You must be proud with it.”", ok: false, why: "“Proud OF something.”" },
              { text: "“I won't pay.”", ok: false, why: "Honey first, medicine later. “It's a very good bridge…”" }],
            mid: [
              { text: "“It's a very good bridge. You must be proud of it.”", ok: true, why: "“Must be” says what you think is surely true." },
              { text: "“It's a very good bridge. You must to be proud of it.”", ok: false, why: "After “must” we use the verb without “to”." },
              { text: "“It's a very good bridge. You must be proud from it.”", ok: false, why: "We are “proud of” something." }],
            full: [
              { text: "“I'll grant you, it's the finest bridge I've ever set foot on.”", ok: true, why: "“I'll grant you”: I admit it. The best way to begin an argument." },
              { text: "“I'll grant to you, it's the finest bridge I've ever set foot on.”", ok: false, why: "“I'll grant you”, without “to”." },
              { text: "“I'll grant you, it's the finest bridge I ever set foot.”", ok: false, why: "“Set foot ON”: don't lose the preposition." }] } },
          { say: ["“Four hundred years old,” says Nob. His voice is a little rough. “Old,” says Hob. “And nobody ever SAYS. Still. A toll and a half.”", "“It has been here for four hundred years,” says Nob, and his voice shakes. “Years,” says Hob. “And nobody ever says anything nice about it. But it is still a toll and a half.”",
          "“Four hundred years, that's stood,” says Nob, a bit thickly. “Stood,” says Hob. “And not one of them ever thinks to mention it. All the same. It's a toll and a half.”"], options: {
            easy: [
              { text: "“It's worth it. However, these people have lost everything.”", ok: true, why: "“However” starts a new sentence, and it has a comma. Hob takes off his hat." },
              { text: "“It's worth it. However these people they have lost everything.”", ok: false, why: "“However, these people have lost everything.” One subject, and a comma." },
              { text: "“It's worth it. Despite these people have lost everything.”", ok: false, why: "“Despite” needs a noun or -ing. Here: “However, these people have…”" }],
            mid: [
              { text: "“It's worth it. However, these people have lost everything.”", ok: true, why: "Agree first, then “However” for your argument." },
              { text: "“It's worth. However, these people have lost everything.”", ok: false, why: "The expression is “it's worth it”." },
              { text: "“It's worth it. Although, these people have losed everything.”", ok: false, why: "The past participle of “lose” is “lost”." }],
            full: [
              { text: "“And worth every penny. The trouble is, they've been left without one.”", ok: true, why: "“The trouble is, …”: a spoken “however”. “Be left without”: a neat turn." },
              { text: "“And worth of every penny. The trouble is, they've been left without one.”", ok: false, why: "“Worth every penny”, without “of”." },
              { text: "“And worth every penny. The trouble is, they've left without one.”", ok: false, why: "“They've BEEN left without”: it was done to them. (Otherwise, they went away.)" }] } },
          { say: ["The trolls look at each other. “We can't do it for NOTHING,” says Nob. “It's the principle.” “Principle,” says Hob. His nose is moving. He has noticed the cheese.", "The trolls look at each other. “We can't let them cross for nothing,” says Nob. “It is a matter of principle.” Hob's nose is moving: he has just smelled the cheese.",
          "The trolls exchange a glance. “We couldn't let them over for nothing,” says Nob. “There's a principle at stake.” “Steak,” says Hob, whose nostrils have begun to work. He's just become aware of the cheese."], options: {
            easy: [
              { text: "“What about a cheese for everybody, instead of money?”", ok: true, why: "“What about…?” makes the offer. “Instead of” + noun." },
              { text: "“What about a cheese for everybody, instead money?”", ok: false, why: "“Instead OF money.”" },
              { text: "“What about to give you a cheese, instead of money?”", ok: false, why: "“What about + -ing / noun”: “What about a cheese…?”" }],
            mid: [
              { text: "“What about a cheese for everybody, instead of money?”", ok: true, why: "“What about…?” makes a suggestion." },
              { text: "“What about to give a cheese for everybody, instead of money?”", ok: false, why: "After “what about” we use a noun or “-ing”." },
              { text: "“How about if a cheese for everybody, instead money?”", ok: false, why: "We say “instead of money”." }],
            full: [
              { text: "“Quite right. Which is why I'd hate you to think this was a gift. It's a toll and a half of cheese.”", ok: true, why: "“I'd hate you to think…”: “would hate” + object + infinitive. And you've saved the principle." },
              { text: "“Quite right. Which is why I'd hate that you think this was a gift. It's a toll and a half of cheese.”", ok: false, why: "“I'd hate YOU TO THINK…”" },
              { text: "“Quite right. That's because I'd hate you to think this was a gift. It's a toll and a half of cheese.”", ok: false, why: "“Which is WHY”: the result. “Because” gives the cause, and it's the other way round." }] } },
        ],
        end: ["Hob has the cheese in his arms, like a baby. “They can all cross,” says Nob. “Both ways. Even the grandmothers.” Then he comes closer. “You going to the tower? There was somebody up there,” he says. “Three weeks ago. A big one. Very clean boots. Said good morning, and wiped the step afterwards.” “Afterwards,” says Hob, with his mouth full.",
          "Hob is holding the cheese like a sleeping baby. “They can cross,” says Nob, “all of them, and come back if they want. Grandmothers too.” He speaks more quietly. “Are you going up to the tower? Somebody was up there three weeks ago. One of the giants. Her boots were very clean. She said good morning to us, and then she cleaned the step behind her.” “Behind her,” says Hob, with his mouth full of cheese.",
          "Hob is cradling the cheese as though it might wake. “They can cross,” says Nob, “the lot of them, and back again if they fancy it. Grandmothers and all.” He drops his voice. “You'll be going up the tower? There was someone up there, three weeks since. One of the big ones. Ever such clean boots. She wished us good morning, and do you know, she wiped the step down after her?” “After her,” says Hob, through the cheese."],
        fail: "“TWO tolls and a half,” says Nob. “Half,” says Hob. It has gone up. They look rather disappointed: they'd hoped that you were going to do it properly." },
      { type: "read", at: "windlass_tower", title: "The instructions", prop: "ui_read", go: "Read the manual in the Windlass Tower",
        text: [`The works are as big as a church: wheels, chains, and in the middle a hole. Something should go in there. The manual hangs on the wall, and it's the size of a door.

“THE GATE IS HELD BY A BRONZE PIN, AS LONG AS A HUMAN. (If it is missing, ask the griffins. They like anything shiny, and it's the right shape for keeping eggs from rolling.)

EVEN THOUGH THE GATE CAN BE OPENED COMPLETELY,”

Here the page is dirty. You clean it with your sleeve.

“IT NEVER SHOULD BE. WHAT IS ABOVE WILL FOLLOW.”

Under it there is a new note, in very tidy writing: “Kindly leave FULLY open. H.”`,
        `The inside of the tower is as big as a church. There are wheels and chains, and in the middle there is a hole where something is missing. The instructions are on the wall, on a page as big as a door.

“All this is held together by a bronze pin as long as a human. If it is missing, ask the griffins, who love shiny things and use it to stop their eggs from rolling. Even though the gate can be opened completely,”

Then the page is very dirty. You clean it with your arm.

“it should never be. What is above will come down.”

Somebody has added a line recently, in very neat letters: “Please leave it COMPLETELY open. H.”`,
          `The works are about the size of a church. There are wheels, and there are chains, and right in the middle of it all there's a hole where something ought to be. The manual's hanging on the wall. You take it at first for a door.

“The whole is held by a pin of bronze, of the length of a human. Should it be missing, enquire of the griffins, who are drawn to what is bright, and who find it of use in keeping their eggs from rolling. Even though the gate can be opened to its full extent,”

And there it's filthy. You give it a rub with your sleeve.

“it never should be. What is above will follow.”

Somebody's added a line underneath, quite recently, in a beautifully regular hand. “Kindly leave FULLY open. H.”`],
        question: "What is the most important thing on the page?",
        choices: [
          { text: "That the gate should never be opened completely.", ok: true, result: "“Even though it CAN be… it never SHOULD be.” It was at the end, and under the dirt, as always. “What is above will follow.” You look up at the white mountain over the gate. It is very big and very quiet. And who is H.? You'll think about that later. First, the pin. You climb out on to the rocks." },
          { text: "That it can be opened completely.", ok: false, result: "That's only the first half! “Even though…” means that the real point is still coming: “…it never SHOULD be. What is above will follow.” You look up at the white mountain over the gate. It is very big and very quiet. And who is H.? First, the pin. You climb out on to the rocks." },
          { text: "The note from H.", ok: false, result: "It's tidy, and it's new, and it says exactly the opposite of the manual. That's a reason to be careful! “Even though it can be, it never should be. What is above will follow.” You look up at the white mountain over the gate. It is very big and very quiet. First, the pin. You climb out on to the rocks." },
        ] },
      { type: "fight", at: "griffin_aerie", foes: [griffin], go: "Get the bronze pin from the Griffin Aerie", text: "There it is, in the largest nest, shining. Two eggs are lying against it, as big as barrels. You've brought a stone of the same size. You take the pin out slowly, you push the stone in slowly, and the eggs don't move at all. Well done. Then a shadow falls on you. She was behind you the whole time. She saw that you were careful. However, you're standing in her nest.", won: "She sits down on her eggs, and on the stone, and she looks at it, and she looks at you. It's a good stone. She decides that she has won. You go down backwards with a bronze pin that is as tall as you are. There's a black line of cloud on the other side of the mountains." },
      { type: "choose", at: "stormgate", save: "door", go: "Mend the chain and open the Stormgate", npc: RUNA,
        text: [`The pin goes in. The wheels turn. The whole mountain hums.

There are a hundred people behind you in the wind. There's a big wheel, for the gate. And there's a small wheel, for the wicket: a little door at the bottom, as wide as one person.

“If it's only the little door,” says Runa, “they'll have to leave the carts. And the beds. It'll take all night, one by one, in this wind.”

“If it's the big one,” says a father with a child on each arm, “we'd be through in an hour. With everything.”

“Even though the gate can be opened completely…” you think. Above the gate the snow is as high as a tower. Somebody would like it fully open. Somebody with very tidy handwriting.`,
        `You put the pin back, the wheels start to turn, and you can feel the mountain shaking under your boots.

A hundred people are behind you, in the wind, and in front of you there are two wheels. The big one opens the gate. The small one opens a little door at the bottom, where only one person can pass at a time.

“If we use the little door,” says Runa, “they will have to leave their carts and their beds. And they will need all night, one by one, in this weather.”

“With the big gate we would all be through in an hour,” says a man with a child in each arm. “With everything that we still have.”

Even though the gate can be opened completely, you think. The snow above it is as high as a tower. And somebody with very neat handwriting wants it to stay wide open.`,
          `The pin goes home, the wheels begin to turn, and you can feel the mountain humming through the soles of your boots.

There are a hundred people at your back, in the wind. And there are two wheels in front of you. The great one works the gate. The little one's for the wicket, which is a door down at the bottom, wide enough for one person at a time.

“If it's the wicket,” says Runa, “they'll have to leave the carts behind, and the beds too. And you're looking at all night, in single file, in this.”

“With the big one we'd be through inside an hour,” says a man with a child on either arm. “With all we've got left.”

Even though the gate can be opened to its full extent, you're thinking. The snow over the lintel is as high as a tower. And there's somebody who'd like it left wide open, somebody with very neat handwriting.`],
        question: "Which wheel do you turn?",
        choices: [
          { id: "wicket", text: "The small one: only the little door.", result: "It takes all night. You stand there and hold a lamp, and you count them: a hundred and four, and a goat. They leave the beds. They leave a harp. In the morning the storm comes, and it hits a gate that's shut. The next day there are deep marks in the snow in front of it, like the marks of a very large sledge. They go up to the gate, and then they turn round.", gift: { shards: 6 } },
          { id: "wide", text: "The big one: they'll go through with everything.", result: "It opens like the end of the world. They go through with the carts and the beds, and with somebody playing the harp. In an hour the last of them is over. They give you everything that they can. When you try to shut it, the wheel is stuck. During the night something heavy goes through behind them, going up: sledges, one after another, loaded with wood. The marks they leave are perfectly straight.", gift: { shards: 9, items: ["potion"] } },
        ] },
    ],
    epilogueOn: "door",
    epilogue: { wicket: "A hundred and four people and a goat are on the other side of the mountains. On this side there are thirty beds and a harp, and the trolls are learning to play it.", wide: "A hundred and four people are on the other side of the mountains with everything they own. The Stormgate is open, and it won't shut. At night you can hear somebody hammering, a long way up." },
    reward: { xp: 245, shards: 10, items: ["potion", "aegis"], piece: "haldrun_grips", best: ["scroll"] },
  },

  m16_3: {
    code: "M16-3", bestAt: 6, title: "The Missing Clause", kind: "Mystery", minutes: 15,
    about: "A line has been cut out of a dead lord's will. It was carved in stone, so somebody must have wanted it very much.",
    intro: [`Hunter,

Lord Oskmar of Haldrun is dead. He was a giant, he was six hundred years old, and he was the only person that all the others listened to.

He left a will. It is carved in the wall of his hall, in letters as big as chairs. But one line has been cut away with a chisel. It is the line that says who will be lord after him.

He had two children, Torvald and Sunniva. Each of them says that it was the other one. A man of law called Wace wrote the will down, and he has disappeared.

If nobody rules, nobody mends the bridges. Find out what the line said, and who cut it away.

Don't only look at what people say. Look at how HIGH the marks are.`,
      `Hunter,

Oskmar, the old lord of Haldrun, is dead. He was a giant, he was almost six hundred years old, and he was the only one that all the others listened to.

He left a will, a document that says who gets his things after his death. It is cut into the stone wall of his hall, in huge letters. But somebody has destroyed one line with a chisel, a tool for cutting stone, and it is exactly the line that says who will rule after him.

He had two children, Torvald and Sunniva, and each one is sure that the other one did it. There was also a man of law called Wace, who wrote the will, and nobody has seen him since.

Nobody is in charge, so nobody is repairing the bridges. I want to know what that line said and who removed it.

Listen to what they tell you. But also look at how high the marks are.`,
          `Hunter,

Old Lord Oskmar of Haldrun is dead. He was a giant, he was getting on for six hundred, and he was the one person whom all the rest would listen to.

There's a will. It's been carved into the wall of his hall in letters the size of armchairs. Only, one line of it's been hacked out with a chisel, and it happens to be the line which says who's to come after him.

There are two children, Torvald and Sunniva, each of whom is certain that it was the other. There was a man of law too, a man called Wace, who'd drawn the thing up, and who hasn't been seen since.

With nobody in charge, there's nobody seeing to the bridges. I'd like to know what that line said, and I'd like to know who took it out.

By all means listen to what they tell you. But I'd also take a look at how high up those marks are.`],
    steps: [
      { type: "read", at: "moot_ring", title: "Brother and sister", npc: { name: "Torvald and Sunniva", sprite: "npc_ulla" }, go: "Listen to Torvald and Sunniva at the Moot Ring",
        text: [`They're both speaking at the same time, so it's like standing between two storms.

“Although she's my sister,” says Torvald, “she is a liar. I'm the eldest. It said TORVALD.”
“Despite being the eldest,” says Sunniva, “he can't count to twenty. It said SUNNIVA.”

“When did you last see the whole line?” you ask.

They stop. “I never READ it,” says Torvald. “I was told that it was long.”
“I assumed,” says Sunniva.

You ask if there was anybody else in the family. They look at each other. “Only little Tove,” says Torvald. “She does the bridges.”`,
        `Torvald and Sunniva are both speaking at once, and it is very loud.

“She may be my sister,” Torvald says, “but she is a liar. I am the oldest. The line said ‘Torvald’.” “He may be the oldest,” says Sunniva, “but he can't count to twenty without taking his boots off. It said ‘Sunniva’.”

You ask them when they last saw the whole line, and there is silence.

“I didn't actually read it,” says Torvald. “I heard that it was quite long.” “I just thought that it was me,” says Sunniva.

And is there nobody else in the family? They look a little surprised. “Well, there is little Tove,” says Torvald. “She repairs the bridges.”`,
          `They're both talking at once. It's rather like standing in between two weathers.

“She may be my sister,” Torvald is saying, “but she's a liar. I'm the eldest. It said ‘Torvald’.” “Eldest or not,” says Sunniva, “he's never yet got to twenty without taking his boots off. It said ‘Sunniva’.”

You ask them when either of them had last seen the line entire, and it goes quiet.

“I didn't actually read it,” says Torvald. “I gathered it was quite long.” “One assumed,” says Sunniva.

And was there nobody else in the family? They look at each other in mild surprise. “Well, there's little Tove,” says Torvald. “She does the bridges.”`],
        question: "What have you really learned?",
        choices: [
          { text: "Neither of them has read it, and there's somebody else.", ok: true, result: "They've been fighting for a month about a line that neither of them ever read. And “only little Tove”: they said it as if she were a cat. You thank them. Neither hears you, because they've started again. You go up to the hall, to look at the stone itself." },
          { text: "The line said “Torvald”.", ok: false, result: "He says so. But he never READ it! And she only “assumed”. They've been fighting for a month about a line that neither of them has seen. And who's “only little Tove”? You go up to the hall, to look at the stone itself." },
          { text: "Sunniva cut it out.", ok: false, result: "He thinks so, and she thinks that it was him. But neither of them had even READ it! Why would you cut out a line that you think is about you? And who's “only little Tove”? You go up to the hall, to look at the stone itself." },
        ] },
      { type: "read", at: "oskmar_hall", title: "The marks on the wall", prop: "mural", go: "Look at the will in Oskmar's Hall",
        text: [`The will covers a whole wall. You need a ladder to read it, and then a second ladder.

“MY CUP TO TORVALD, ALTHOUGH HE WILL DROP IT.
MY BOOKS TO SUNNIVA, IN SPITE OF HER LAUGHING AT THEM.
[here the stone has been cut away]
SIGNED: OSKMAR.”

The missing line is the lowest. It's only a metre from the floor. The marks of the chisel are very small, and they all go UPWARDS, as if somebody had been working above their head.

You put your hand on them. They're exactly at the height of your nose.`,
        `The will covers a whole wall. “My cup goes to Torvald, although he will drop it. My books go to Sunniva, in spite of her having laughed at them.” Then there is a part where the stone has been cut away, and at the end it says “Oskmar.”

The destroyed line was at the bottom, only about one metre from the ground. The chisel was not thicker than your finger, and all the cuts go upwards, as they do when you reach above your head.

You stand next to the wall and put your hand on the marks. They are as high as your nose.`,
          `The will takes up a wall. It's a ladder's worth of reading, and after that it's another ladder's.

“My cup to Torvald, although he will drop it. My library to Sunniva, in spite of her having laughed at it.” Then there's a stretch where the stone's been cut away. And then, “Oskmar.”

It was the bottom line that was removed. It's not much more than a metre off the ground. The chisel can't have been any bigger than your finger, and all of the cuts slant upwards, as they would if you were reaching over your head to make them.

You go and stand up against the wall, and lay your hand on the marks. They're on a level with the end of your nose.`],
        question: "Who made these marks?",
        choices: [
          { text: "Somebody of human size. A giant would have had to lie on the floor.", ok: true, result: "Torvald's thumb is bigger than the whole line. It was somebody small, who had a good chisel, who worked slowly and neatly, and who, you notice, swept up afterwards. There are two humans in this story: Wace, the man of law, and little Tove, who does the bridges. The way to her lodge is over the Long Apology." },
          { text: "Torvald, who was angry.", ok: false, result: "His THUMB is bigger than the line! He'd have had to lie on his stomach. Look at the height, a metre, and the cuts go up. It was somebody of YOUR size. There are two humans in this story: Wace, the man of law, and little Tove, who does the bridges. The way to her lodge is over the Long Apology." },
          { text: "Time. The wall is old.", ok: false, result: "Time doesn't use a chisel, and it doesn't sweep up afterwards! Look at the height, a metre, and the cuts go up. It was somebody of YOUR size. There are two humans in this story: Wace, the man of law, and little Tove, who does the bridges. The way to her lodge is over the Long Apology." },
        ] },
      { type: "fight", at: "long_apology", foes: [sapper], go: "Cross the Long Apology", text: "A dwarf is sitting in the middle of the bridge with a barrel between his knees and a match in his hand. He blows up bridges for money. “Nothing personal,” he says. “Somebody pays me for every one that comes down. Very correct lady. Always sends the exact money, in a clean envelope.” He looks at your end, and at his. “Although this one's rather long,” he adds. “You'd better run.” You run. Towards him.", won: "The barrel goes over the side, and a long time later there's a small, sad “poof” from the bottom. The dwarf gives you his matches. “She'll only find somebody else,” he says. “She wants them all down. Says that they're untidy.” On the far side there is a light in the bridgekeeper's window." },
      { type: "talk", at: "bridge_lodge", npc: TOVE, go: "Speak to Tove at the Bridgekeeper's Lodge",
        scene: "In a lodge full of ropes. The player suspects that the human bridgekeeper Tove cut the line out of Lord Oskmar's will. She is a decent person with something to hide, and she changes the subject to ropes. The player needs to concede that she may have good reasons and then ask her for the truth.",
        open: ["A small woman is mending a rope. She doesn't stop. On the wall there is a chisel, very clean, and next to it a drawing of an enormous old man with a baby in his hand. “If it's about the third bridge,” she says, “I know.”",
          "A small woman is joining two ends of rope, and she doesn't stop when you come in. A chisel is hanging on the wall, very clean. Next to it there is a child's drawing of an enormous old man with a baby on his hand. “If you have come about the third bridge,” she says, “I know.”",
          "There's a small woman splicing a rope, and she doesn't leave off when you come in. A chisel's hanging on the wall, very clean. Next to it is a child's drawing of a colossal old man, with a baby sitting in the palm of his hand. “If you've come about the third bridge,” she says, “I know.”"],
        goals: [
          { id: "picture", text: "Ask about the drawing on the wall", rule: "The player has asked about the drawing, Oskmar or her childhood." },
          { id: "admit", text: "Say that she may have had good reasons", rule: "The player has conceded that she might have good reasons or that they understand." },
          { id: "truth", text: "Ask if she cut the line", rule: "The player has asked whether she cut the line or what it said." },
        ],
        script: [
          { say: ["She pulls the knot tight. “Good rope,” she says. “It'll last ten years, though it's cheap.”", "She pulls the rope tight. “This is good rope,” she says. “It was cheap, but it will last ten years.”",
          "She hauls the splice tight. “That's decent rope, that is,” she says. “Cheap as it was, you'll get ten years out of it.”"], options: {
            easy: [
              { text: "“Who's the man in the drawing?”", ok: true, why: "A simple question. Her hands stop for the first time." },
              { text: "“Who's the man at the drawing?”", ok: false, why: "“IN the drawing.”" },
              { text: "“Who the man in the drawing is?”", ok: false, why: "In a direct question, “is” comes first: “Who's the man…?”" }],
            mid: [
              { text: "“Who's the man in the drawing?”", ok: true, why: "“Who's” is short for “who is”." },
              { text: "“Whose the man in the drawing?”", ok: false, why: "“Whose” asks who something belongs to." },
              { text: "“Who is it the man in the drawing?”", ok: false, why: "The question is “who is the man?”" }],
            full: [
              { text: "“You were the one in his hand, weren't you?”", ok: true, why: "A gentle question tag. She doesn't say yes. She stops working." },
              { text: "“You were the one in his hand, wasn't it?”", ok: false, why: "The tag repeats the subject and the verb: “weren't YOU?”" },
              { text: "“You were the one in his hand, isn't it?”", ok: false, why: "“You were…, WEREN'T YOU?”" }] } },
          { say: ["“He found me on a bridge,” she says. “I was a week old. He brought me up, although everybody told him to put me back.” She smiles. “He used to sing. You could hear it in the next country.”", "“He found me on one of the bridges when I was a week old,” she says. “Everybody told him to leave me there, and he still brought me up.” She smiles. “He used to sing to me, and people in the next country complained about the noise.”",
          "“He found me on one of the bridges,” she says, “at a week old. They all told him to put me back where he'd got me, and he brought me up regardless.” It makes her smile. “He used to sing to me. We'd get complaints from abroad.”"], options: {
            easy: [
              { text: "“Even if you did something, you had a good reason. I'm sure.”", ok: true, why: "“Even if”: it opens a door and doesn't push her through it." },
              { text: "“Even you did something, you had a good reason. I'm sure.”", ok: false, why: "“Even IF you did something…”" },
              { text: "“In spite of you did something, you had a good reason. I'm sure.”", ok: false, why: "“In spite of” + noun or -ing. With a sentence: “even if”, “although”." }],
            mid: [
              { text: "“Even if you did something, you had a good reason. I'm sure.”", ok: true, why: "“Even if” + past: perhaps you did it, perhaps not." },
              { text: "“Even you did something, you had a good reason. I'm sure.”", ok: false, why: "We need “even if”, not “even” alone." },
              { text: "“Even if you did something, you have had a good reason then. I'm sure.”", ok: false, why: "For a finished past reason we say “had”." }],
            full: [
              { text: "“Whatever was done to that wall, I doubt it was done out of spite.”", ok: true, why: "“Whatever was done”: no matter what. “Out of spite”: from bad feeling. Passive, and very kind." },
              { text: "“Whatever was done to that wall, I doubt it was done in spite.”", ok: false, why: "“OUT OF spite.” (“In spite of” is another thing.)" },
              { text: "“Whatever it was done to that wall, I doubt it was done out of spite.”", ok: false, why: "“Whatever was done”: “whatever” is already the subject." }] } },
          { say: ["She puts down the rope. It's very quiet without the sound of it. “He never asked me,” she says. “He just wrote it.”", "She puts the rope down, and the room is very quiet. “He could have asked me first,” she says. “But that was typical of him. He just cut it into the wall.”",
          "She lays the rope aside, and without it the room's very quiet. “He might have asked me first,” she says. “But that was him all over. He just went and carved it.”"], options: {
            easy: [
              { text: "“Did you cut it out? What did it say?”", ok: true, why: "Two short questions, and you've earned them." },
              { text: "“Did you cutted it out? What did it say?”", ok: false, why: "Cut, cut, cut. And after “did”, the base form." },
              { text: "“Did you cut out it? What did it say?”", ok: false, why: "With a pronoun: “cut IT out”." }],
            mid: [
              { text: "“Did you cut it out? What did it say?”", ok: true, why: "Two past questions with “did”." },
              { text: "“Did you cut it out? What did it said?”", ok: false, why: "After “did” we use the basic verb." },
              { text: "“Have you cut it out? What it said?”", ok: false, why: "The question needs “did”: “what did it say?”" }],
            full: [
              { text: "“It was your name, wasn't it? And you'd sooner have a bridge than a throne.”", ok: true, why: "“You'd sooner”: you'd rather. That's all of it, in one sentence." },
              { text: "“It was your name, wasn't it? And you'd sooner to have a bridge than a throne.”", ok: false, why: "“You'd sooner HAVE”, without “to”." },
              { text: "“It was your name, wasn't it? And you'd sooner have a bridge that a throne.”", ok: false, why: "“Sooner … THAN …”" }] } },
        ],
        end: ["“If they had read it, they'd have made me sit in that chair,” says Tove. “All day. Listening to them. And who would do the ropes?” She takes the chisel off the wall and turns it round in her hand. “I won't tell you what it said. There was a copy. The griffins stole it, and good luck to them.” At the door she says: “If you see who keeps borrowing my wedges, tell them that I've noticed. They bring them back so CLEAN.”",
          "“If they had read as far as the last line, they would have put me in that chair,” says Tove, “and I would have to listen to those two all day. Who would repair the ropes then?” She takes the chisel from the wall. “I won't tell you what the line said. Wace made a copy of it, but the griffins took it from him, and they can keep it.” As you are leaving she adds: “If you meet the person who keeps borrowing my tools, say that I have noticed. They always come back very clean.”",
          "“If they'd ever got as far as the bottom line, they'd have had me in that chair,” says Tove, “listening to the pair of them from morning till night. And who'd have done the ropes then?” She lifts down the chisel and turns it over. “I shan't tell you how it went. Wace took a rubbing of it, but the griffins had that off him, and they're welcome to it.” And as you're leaving, “If you should run into whoever keeps borrowing my wedges, you can say that I've noticed. They come back so clean.”"],
        fail: "“Pass me that end,” says Tove. She gives you a rope to hold, and she talks about knots for a quarter of an hour. She's very good at it. When she stops for breath, you can try again." },
      { type: "read", at: "griffin_aerie", title: "Papers in a nest", prop: "ui_read", go: "Look for the man of law's copy in the Griffin Aerie",
        text: [`The griffins are out hunting. The nest is lined with paper: love letters, bills, a cookery book. There is also a man of law, asleep. It's Wace. “They won't let me go,” he whispers. “They think I'm soft.”

Under him is the copy, made with charcoal. You read the line that was cut away:

“ALTHOUGH SHE IS THE SMALLEST OF MY HOUSE, AND DESPITE WHAT SHE WILL SAY ABOUT IT, I LEAVE HALDRUN TO THE ONE WHO KEPT ITS BRIDGES.”

A long way off you hear wings.`,
        `The griffins are out hunting. They have filled their nest with every paper that they could find: love letters, bills and pieces of a cook book. They have also put a man in it. “They won't let me go,” says Wace very quietly, opening one eye. “I think that they like me because I am soft.”

He is lying on a copy of the bottom of the wall.

“Although she is the smallest in my family,” it says, “and in spite of whatever she may say about it, I leave Haldrun to the one who looked after its bridges.”

Somewhere over the valley you hear the noise of wings.`,
          `The griffins are away hunting. They've lined the nest with whatever paper they could get: love letters, unpaid bills, most of a cookery book. They've also lined it with a man of law. “They won't let me leave,” whispers Wace, opening one eye. “I believe they find me soft.”

He's lying on it. It's a rubbing, in charcoal, of the whole of the bottom of that wall.

“Although she be the smallest of my house,” it says, “and despite whatever she may find to say about it, I leave Haldrun to the one who kept its bridges.”

From somewhere out over the valley comes the sound of wings.`],
        question: "What did Oskmar know when he wrote it?",
        choices: [
          { text: "That Tove was the right person, and that she'd refuse.", ok: true, result: "“DESPITE what she will say about it.” He knew her. He knew that she'd say no, and he wrote it all the same, because the ones who want the chair are usually the wrong ones to sit in it. You put the paper inside your coat. You help Wace out of the nest. He takes the cookery book." },
          { text: "That Sunniva would be a good leader.", ok: false, result: "“The SMALLEST of my house.” Sunniva is thirty feet tall! It's the one who keeps the bridges: Tove. And he knew that she'd refuse: “DESPITE what she will say about it.” You put the paper inside your coat, and you help Wace out of the nest. He takes the cookery book." },
          { text: "That his bridges would fall.", ok: false, result: "They haven't, thanks to somebody! “The one who KEPT its bridges”: Tove. And he knew that she'd refuse: “DESPITE what she will say about it.” You put the paper inside your coat, and you help Wace out of the nest. He takes the cookery book." },
        ] },
      { type: "choose", at: "bridge_lodge", save: "heir", go: "Take the paper back to Tove", npc: { name: "Tove, bridgekeeper", sprite: "npc_tove" },
        text: [`Tove reads the paper. She reads it twice. When she comes to “despite what she will say about it”, she makes a noise that is half a laugh.

“He always did that,” she says. “He'd answer before I had spoken.”

She holds the paper out to you. “Burn it,” she says. “Tell them that it was too old to read. Tell them to share it, the cup and the chair and everything. They'd manage. More or less. I'm GOOD at this,” and she shows you her hands, “and I'd be bad at that.”

Outside, in the wind, the third bridge makes a long, low sound. Although she mended it last week, it's going again. She can't mend all of them alone. Nobody sends her any rope.`,
        `Tove reads it, and then she reads it again. When she gets to “whatever she may say about it”, she almost laughs.

“He always did that,” she says. “He answered before you had opened your mouth.”

She gives it back to you. “Put it in the fire,” she says. “Say that it was impossible to read. Tell them to share the chair and the cup and everything. They will manage somehow. I am good at this,” and she shows you her hands. “I would be bad at that.”

There is a long, deep noise outside. It is the third bridge. She repaired it last week, and it is breaking again. There are nineteen bridges, only one Tove, and nobody has sent her any rope for a long time.`,
          `Tove reads it through, and then she reads it through again. She gets to “whatever she may find to say about it”, and she makes a sound that's about half of a laugh.

“He was always doing that,” she says. “He'd have answered before you'd opened your mouth.”

She holds it out to you. “Put it on the fire,” she says. “Say it was too far gone to make out. Tell them they're to share it, chair and cup and all. They'd muddle along. This I'm good at,” and she turns up her palms for you to see. “I'd be no good at that.”

There's a long, low groan from the dark outside. It's the third bridge. She'd spliced it only last week, and it's going again. There are nineteen of them, and there's one of her, and it's a good while since anybody sent her any rope.`],
        question: "What do you do?",
        choices: [
          { id: "public", text: "“Although you'd hate it, they need you.” Read it aloud at the Moot.", result: "You read it as far as the end. Nobody speaks. Then Torvald gets down on his knees, which takes some time, and he puts his father's cup in front of her. It's as big as a bath. “I'd only have dropped it,” he says. She rules for one hour a day, from the top of a bridge, with a rope in her hands. She says no to nearly everything. There has been nobody like her since Oskmar.", gift: { shards: 7 } },
          { id: "secret", text: "Burn it, and keep her secret.", result: "It burns with a small blue flame. She watches it until it has gone out. “Thank you,” she says. Then she looks for something in a box, and gives it to you: it was round her neck when he found her. Torvald and Sunniva are told to share. They agree about nothing at all, but they do it together. The third bridge holds until Thursday.", gift: { items: ["amulet", "aegis"] } },
        ] },
    ],
    epilogueOn: "heir",
    epilogue: { public: "Haldrun has a lord, and she's five feet tall. Every bridge has been sent new rope. Old Wace visits the griffins on Sundays.", secret: "Haldrun has two lords and no decisions. A small woman is mending the third bridge again by the light of a lamp. She's singing something, very low, that used to be heard in the next country." },
    reward: { xp: 265, shards: 11, items: ["scroll", "amulet"], piece: "haldrun_belt", best: ["potion"] },
  },

  m16_4: {
    code: "M16-4", bestAt: 6, title: "What the Mountain Drops", kind: "The avalanches", minutes: 16, after: ["m16_1", "m16_2", "m16_3"],
    about: "One village after another has been buried by snow. It isn't bad luck: somebody is doing it.",
    intro: [`Hunter,

This winter five villages in Haldrun have disappeared under the snow. The last was Nether Sill. The people there are alive: they live in their attics, and they pass soup from one chimney to another.

Avalanches happen in the mountains. However, these five all came down at night, at exactly the same hour, one valley after another, from left to right. Like somebody painting a fence.

The next valley is Underledge.

Go to Nether Sill and look at what came down with the snow. Then find out who's sending it, and from where.

I'd like to tell you that it's a monster. I'm afraid that it may be somebody with a very good reason. That's much worse. You can't argue with a monster, but with the other kind you have to.`,
      `Hunter,

This winter five villages in Haldrun have disappeared under the snow. The last one was Nether Sill. The people are alive. They have moved up to the top floors, and they pass soup to each other from one chimney to the next.

In the mountains you expect avalanches, when a lot of snow suddenly falls down. But these five came in the middle of the night, all at exactly the same time of night. And they happened one valley after another, from left to right, as if somebody was painting a fence.

The next village is Underledge.

Look at what came down with the snow at Nether Sill, and find out who is sending it, and from where.

I would like to tell you that it is a monster. I am afraid that it is somebody with a very good reason, and that is much worse. Nobody expects you to argue with a monster.`,
          `Hunter,

Five villages have vanished under the snow in Haldrun this winter, the most recent of them being Nether Sill. They're alive in there. They've all moved up into the attics, and they hand the soup across from chimney to chimney.

You expect avalanches in the mountains. All the same, these came down in the middle of the night, all five of them at precisely the same hour. And they've gone valley by valley, from left to right, much as you'd paint a fence.

The next one along is Underledge.

Go and have a look at whatever came down with the snow at Nether Sill, and then find out who's sending it, and where from.

It'd be nice to be able to tell you that it's some sort of monster. I rather fear that it's somebody with an excellent reason. That's a good deal worse. Nobody expects you to argue with a monster.`],
    steps: [
      { type: "read", at: "nether_sill", flag: "wedge", title: "Something in the snow", prop: "ui_match", go: "Look at the avalanche in Nether Sill",
        text: [`“GOOD MORNING,” says a chimney. “MIND THE ROOF.”

You dig where it came down. There's snow, there's a tree, and there is a piece of wood in the shape of a wedge, as long as your arm, very clean. There's a number on it: 6 LEFT. A little further on, another: 6 RIGHT.

You find twelve of them. 1 LEFT, 1 RIGHT, 2 LEFT, 2 RIGHT… They were driven into the edge in pairs, and between each pair there's a space of one yard.

A boy puts his head out of a window in the roof. “We found Grandpa's hut in the middle,” he says. “Right between a left and a right. It hadn't moved at all. He was still asleep.”`,
        `“Good morning,” says a voice from a chimney. “Don't step on the roof.”

You start to dig next to it. There is snow and a lot of broken wood. And there is a wedge, a piece of wood that is thin at one end and is used to break things apart. It is very clean, as long as your arm, and it has writing on it: “6, left.” Near it you find “6, right.”

There are twelve of them. One left, one right, two left, two right. Somebody hammered them in pairs into the top of the mountain, always with about a yard between the two.

A window opens in the snow, and a boy looks out. “Do you know Grandpa's hut?” he says. “It was right in the middle between a left and a right. It didn't move at all. He didn't even wake up.”`,
          `“Morning,” says a chimney. “Mind the roof.”

You start to dig along the edge of it. There's snow, and there's a good deal of tree. And there's a wedge. It's of clean, planed wood, about the length of your arm, and it's been numbered: “6, left.” A few feet along, you come upon “6, right.”

There turn out to be a dozen. One left, one right, two left, two right. They must have been driven in all along the lip in pairs, and as far as you can tell there was always a yard or so in between.

A skylight opens in the snow, and a boy looks out. “You know Grandpa's hut?” he says. “It was slap in the middle of a left and a right. It never shifted. He never even woke up.”`],
        question: "What do the wedges tell you?",
        choices: [
          { text: "The snow breaks at the wedges, and the yard between a pair doesn't move.", ok: true, result: "It isn't the weather. It's carpentry. Somebody has drawn a line along the top of a mountain and cut it, like a cake. And if you should ever be standing up there when it goes, you know where to put your feet: between a left and a right. You take one with you. It smells of soap. From here you can see the marks of a sledge. They go up past the goats, and they are perfectly straight." },
          { text: "Somebody was building a house.", ok: false, result: "At the top of an avalanche? No, somebody CUT the snow with these. But they've got mixed up now, and the 6 looks like a 9, and it's starting to snow again. You can come back and look at them once more. From here you can see the marks of a sledge. They go up past the goats, and they are perfectly straight." },
          { text: "Trolls did it.", ok: false, result: "Trolls don't write numbers, and they don't use soap. No, somebody CUT the snow with these. But they've got mixed up now, and the 6 looks like a 9, and it's starting to snow again. You can come back and look at them once more. From here you can see the marks of a sledge. They go up past the goats, and they are perfectly straight." },
        ] },
      { type: "fight", at: "goat_terraces", foes: [cato], go: "Follow the sledge tracks through the Buttress Terraces", text: "The marks go straight through the goats. The goats are all standing on one side, close together, and on the other side there's an animal eating grass. It's like a buffalo, but the head is so heavy that it can't lift it from the ground. “Poor thing,” you think. You remember the old books just in time. It isn't a poor thing. It's the best thing in the world that it can't lift its head, because of what its eyes do. And it has just heard you, and it's trying.", won: "The head goes down again, very slowly, and it goes back to its grass, which has died. The goats let you pass. The marks of the sledge go on up, past the Moot Ring, to the back door of a house. It is the house of the dead lord." },
      { type: "read", at: "oskmar_hall", flag: "plans", title: "The road", prop: "mural", go: "Look for plans in Oskmar's Hall",
        text: [`On the great table there are new plans. The charcoal stick lines are beautiful.

“REPORT BY HRODDA EVENGROUND, SURVEYOR.
There are nineteen bridges in Haldrun. Eleven will fall within two years. People will die. This is a fact, and I have reported it thirty times.
SOLUTION: Fill the valleys with snow. Press it flat. One road, no bridges.
ALTHOUGH SOME ROOFS WILL BE LOST, THE ROAD WILL BE PERFECTLY LEVEL.”

All the valleys have been crossed out, one by one, in red. There's one left. In the corner there's another note: “The brown marks are houses. (Checked.) Too late to change the figures.”

You think about the bridges that you've crossed. You remember the sound they make.`,
        `There are new plans on the big table, very carefully drawn.

“Report by H. Evenground, who measures land. There are nineteen bridges in Haldrun. Eleven of them will break in less than two years, and people will die. I have reported this thirty times. My idea: fill the valleys with snow and press it down. Then there will be one road and no bridges. Although some houses will be lost, the road will be completely flat.”

One valley after another has been crossed out in red. Only one is left. Next to it there is a small note: “The brown marks are houses. (I have checked.) It is too late to change my calculations.”

You think about the bridges that you crossed, and the noises that they made.`,
          `There are fresh plans laid out on the great table. You've never seen such careful drawing.

“Report of the Surveyor, H. Evenground. The bridges in Haldrun are nineteen in number. Eleven of these will have failed within two years, with loss of life. I have reported this on thirty occasions. Proposal: that the valleys be filled with snow and the surface pressed. There would then be a single road, and no bridges. Although some roofs will be lost, the road will be perfectly level.”

The valleys have been struck out in red, one after the other. There's only the one still to do. There's something else, very small, in the margin. “The brown marks prove to be houses. (Checked.) Figures too far advanced to alter.”

You find yourself thinking of the bridges that you came over, and of the noise they made.`],
        question: "You'll have to argue with her. How do you begin?",
        choices: [
          { text: "“Although you're right about the bridges, there are people under your road.”", ok: true, result: "She IS right about the bridges. Nobody ever told her so; they only told her to wait. If you say that first, she'll listen to what comes after it, and what comes after it is Nether Sill. You go over the sentence as you climb. It's the strongest thing that you've got with you, and that includes the sword." },
          { text: "“You are a monster, and your road is stupid.”", ok: false, result: "She's heard “stupid” thirty times, and she just sharpened her charcoal stick. She won't hear the rest! Start with what she's RIGHT about… but the wind has blown out your lamp, and the plans are as big as a field. You can come back and study them again. You go up in the dark." },
          { text: "“Although there are people under your road, you're right about the bridges.”", ok: false, result: "It's the wrong way round! What comes LAST is what she'll remember, and you've just told her that she is right. First the honey, and then the medicine. But the wind has blown out your lamp, and the plans are as big as a field. You can come back and study them again. You go up in the dark." },
        ] },
      { type: "fight", at: "stormgate", foes: [yeti], go: "Get past the Stormgate in the storm", text: "The gate is humming. Every few seconds there's lightning, and every time you see the path to the high snow, and the marks of the sledge, and something standing between you and them. It is white, and it is as wide as a cart, and it's a little nearer each time. It used to live up there. Somebody came and levelled its cave. It has been in a very bad mood ever since, and it isn't particular about whom it tells.", won: "It limps away along the wall, in the opposite direction from the mallet. You can hear it now, between two claps of thunder: tock, tock, tock, as regular as a clock. You go up towards it." },
      { type: "choose", at: "snow_loft", go: "Look over the edge of the Snow Loft", title: "The one with the charcoal stick", prop: "shrine", npc: EVEN,
        text: [`You put your head over the edge, very slowly.

She's old, even for a giant. She has a grey coat, and grey braids with small weights at the ends, so that they always hang straight. There's a spirit level on her back as long as a boat.

She drives in a wedge. Tock. She checks it. She takes it out, she moves it by the width of a hair, and she puts it in again. Tock.

Below her is the last valley. You can see the lights of Underledge. She has seen them too. She looks at them for a moment. She takes out a handkerchief, and you think that she's going to cry, but she wipes the snow from her charcoal stick, and picks up the next one.

Eighteen are in. There are twenty-four.`,
        `You look over the edge very slowly.

She is old, even for a giant. She is wearing a grey coat, and her grey hair has small weights at the ends, so that it hangs straight. On her back she is carrying a level as long as a boat, a tool that shows if something is flat.

Tock. She has hammered in a wedge. She looks at it, pulls it out, moves it a tiny bit and hammers it in again. Tock.

Below her is the last valley, with the lights of Underledge and the snow falling over them. She has seen them. She stands and looks at them for a long time. Then she takes out her handkerchief, and for a moment you think that she is going to dry her eyes. But she only cleans her charcoal stick, and takes another wedge.

That is eighteen. She needs twenty-four.`,
          `You raise your head over the edge an inch at a time.

She's old, even as giants go. She's in a grey felt coat, and her grey braids have got little lead weights at the ends, so that they'll hang plumb. There's a spirit level across her back, the length of a rowing boat.

Tock. That's a wedge gone in. She puts her eye to it. She draws it out, shifts it by about the thickness of a hair, and knocks it in again. Tock.

It's the last of the valleys that she's got below her, and there are the lamps of Underledge, with the snow coming down across them. She's noticed them. She stands there looking for quite a time. Then she feels for her handkerchief, and you think, for one moment, that she's going to use it on her eyes. She dries her charcoal stick with it. She takes up another wedge.

That makes eighteen. There are twenty-four.`],
        question: "Six wedges are left. What now?",
        choices: [
          { text: "Take three of them while she's measuring, and go.", result: "“That's odd,” you hear behind you. A pause. “I counted twenty-four.” Then the sound of somebody sitting down to make three new ones, properly. It'll take her days. She won't use one that isn't perfect. Get ready, and come back when you feel strong enough." },
          { text: "Move her level by the width of a hair, and go.", result: "It's the cruellest thing that you've ever done. She'll notice before morning, and she will take out all eighteen and begin again. It gives you a few days. Get ready, and come back when you feel strong enough." },
        ] },
    ],
    reward: { xp: 345, shards: 17, items: ["potion", "aegis"], piece: "haldrun_breaker", best: ["amulet"] },
  },

  // Solo toca cuando la última misión ha dejado algo pendiente en la cornisa.
  m16_5: {
    code: "M16-X", hunt: true, title: "Perfectly Level", kind: "Boss hunt", minutes: 15, after: ["m16_4"], bestAt: 9,
    about: "Go back up to the Snow Loft, before the last wedge goes in.",
    intro: [`Hunter,

In Underledge they can hear it at night now, very faint: tock, tock, tock. They count. Nobody sleeps before it stops.

You know who is up there, and you know why. There is nothing to find out this time. Go from the village to the Snow Loft, and go in when you are ready.

If something was missing the last time, you can still look for it on the way. When you arrive, you will see a list of what helps you and what you don't have.

Take potions. Good luck.`,
      `Hunter,

Now that the wind has stopped, people in Underledge can hear it at night. It is very quiet: tock, tock, tock. They lie in bed and count, and nobody can sleep until it stops.

You know who is up there and what she is doing, so there is nothing else to discover. Walk from the village to the Snow Loft, the highest place in the mountains, and go in when you feel ready.

If there was something that you didn't manage to do last time, you can still do it on the way. When you arrive, you will see a list of the things that will help you and the things that you don't have.

Take some potions with you. Good luck.`,
          `Hunter,

They can hear it from Underledge of a night, now that the wind's dropped. It's quite faint. Tock, tock, tock. They lie there and count, and nobody gets to sleep until it stops.

You know who's up there, and you know what she's about, so there's nothing left to be found out. Make your way from the village to the Snow Loft, and go in when you feel ready.

If there was anything you had to do without last time, it's still out there and worth a detour. When you arrive you'll see a list of what you have on your side and what you're missing.

Take potions. Good luck.`],
    steps: [{ type: "lair", at: "snow_loft", go: "Climb to the Snow Loft and stop the wedges" }],
    reward: { xp: 310, shards: 17, items: ["potion", "amulet"] },
  },
};

// Sucesos de los puntos de la montaña. Acertar da el premio; fallar cuesta algo de vida.
export const HALDRUN_EVENTS = [
  { title: "Two signs", prop: "ui_read", prize: { shards: 3 },
    text: ["The path divides. On the left: “ALTHOUGH IT LOOKS DANGEROUS, THIS WAY IS SAFE.” On the right: “ALTHOUGH IT LOOKS SAFE, THIS WAY IS DANGEROUS.” A giant wrote them both. The left one looks terrible.",
      "The path divides, and there is a sign on each side. “Although it looks dangerous,” says the left one, “this way is safe.” “Although it looks safe,” says the right one, “this way is dangerous.” The left path looks really terrible.",
          "The path divides, and there's a sign on either side. “Although it looks dangerous,” says the left-hand one, “this way is safe.” “Although it looks safe,” says the other, “this way is dangerous.” It's the same giant's writing. The left-hand path really does look appalling."],
    question: "Which way do you go?",
    choices: [{ text: "Left. The second half is what counts.", ok: true, result: "It looks dangerous all the way, and it's perfectly safe. In the middle you find three shards. They were dropped by somebody whose hands were shaking." },
      { text: "Right. It looks much nicer.", ok: false, result: "It IS much nicer. Up to the third step." },
      { text: "Straight on, between them.", ok: false, result: "“ALTHOUGH NOBODY WOULD BE SO SILLY,” says a third sign, at the bottom of the hole." }] },
  { title: "A goat in the way", prop: "ui_match", prize: { items: ["potion"] },
    text: ["A war goat is standing on the path. It has a bell, one horn and an expression. It isn't going to move. On its back there is a bag with a bottle in it.",
      "A big goat that was trained for war is standing on the path. It has a bell, only one horn and an angry face. It is not going to move. It is carrying a bag, and in the bag there is a bottle.",
          "There's a war goat standing across the path. It's got a bell and one horn, and it's got an expression. It has no plans to move. There's a bag strapped to its back, and there's a bottle in the bag."],
    question: "What do you do?",
    choices: [{ text: "Give it an old bit of rope.", ok: true, result: "It eats the rope with its eyes closed. While it's thinking about it, you take the bottle. You could swear that it nods." },
      { text: "Push it.", ok: false, result: "It was bred by giants to push castles. It pushes back, just once." },
      { text: "Say: “Shoo!”", ok: false, result: "It listens to you, and it takes a few steps back. That's what they do first." }] },
  { title: "The echo", prop: "mural", prize: { items: ["scroll"] },
    text: ["You shout “HELLO!” into the valley. The echo answers: “ALTHOUGH IT'S NICE TO HEAR YOU, I WAS ASLEEP.” It isn't an echo. Two large eyes open in the side of the mountain.",
      "You shout “Hello!” across the valley, as people do in the mountains. “It is nice to hear from you,” the echo answers, “but I was sleeping.” So it is not an echo. Two big eyes have opened in the side of the mountain.",
          "You call “Hello!” across the valley, as one does. “Nice as it is to hear from you,” the echo replies, “I was asleep.” It isn't, on reflection, an echo. A pair of large eyes has opened in the mountainside."],
    question: "What do you say?",
    choices: [{ text: "“I'm sorry. In spite of the noise, I mean well.”", ok: true, result: "“In spite of the noise,” says the mountain. “That's good. I'll use that.” The eyes shut. A scroll rolls down the slope and stops at your feet. It was being used as a bookmark." },
      { text: "“HELLO!” again.", ok: false, result: "Snow has very good ears. Some of it comes down to see who it was." },
      { text: "“Despite of the noise, I mean well.”", ok: false, result: "“DESPITE the noise,” says the mountain, and it closes its eyes in pain. “Or ‘in spite of’. NEVER both.” A small stone hits you, exactly between the two of them." }] },
  { title: "Half a bargain", npc: "npc_nob", prize: { shards: 3 },
    text: ["Hob is on the path, alone, with a hat on the ground in front of him. “…Half,” he says. He looks at you hopefully. Without Nob he only has the end of the conversation.",
      "Hob the troll is sitting alone next to the path, with his hat on the ground. “…Half,” he says, and looks at you hopefully. Without Nob he can only say the end of things.",
          "Hob's sitting by the path, all alone, with his hat on the ground in front of him. “…Half,” he says, and looks up at you hopefully. Without Nob he's only got the end of things."],
    question: "What do you do?",
    choices: [{ text: "Say the beginning for him: “A toll and a…”", ok: true, result: "“HALF!” he says, and his whole face lights up. You do it eleven times. When Nob comes back, Hob gives you three shards out of the hat, and he says a whole new word. “Friend,” he says." },
      { text: "Put half a shard in the hat.", ok: false, result: "You break one in two. They don't like to be broken. It goes off in your hand." },
      { text: "Say: “Half what?”", ok: false, result: "He doesn't know. It's the great sorrow of his life. He cries, and each tear is a bucket of cold water." }] },
];
