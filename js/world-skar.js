// Zona 10: The Unpaid Depths of Skarrow (sin DOM). El formato está explicado en world-data.js.
// Un texto puede ser una frase, dos versiones [fácil (A1-B1), completa (B2-C2)] o tres [A1-B1, B2, C1-C2]. Las opciones escritas de las charlas también: { easy, full } o { easy, mid, full }.

const ILA = {
  name: "Ila Trench, behind the crystal", sprite: "npc_ila",
  persona: "Leader of a team of miners. For two days they have been closed in Refuge Nine: green crystals, which grow because of noise, cover the door. She speaks through a brass tube. Calm, precise, very thirsty. Inside there are two pillars of crystal: the left one hums when somebody talks, the right one is silent. When they pushed the left one, the roof cracked, so the left one holds the roof. A twelfth person is with them, Digby Oddly, a runaway miner with a broken leg. She always describes what she sees or hears, not what it means.",
};
const BERSA = {
  name: "Bersa Quoyle, the smith", sprite: "npc_bersa",
  persona: "The smith who looks after the machines of the mine, with burnt eyebrows and one good glove. Somebody has started the Thumper, a giant hammer lifted by a water wheel. Its noise makes the crystals grow, and they close the tunnels. But the same wheel moves the pumps: without them the lower mine would flood. Her book explains how to stop only the hammer, but three pages are missing: the runaway miners in the Wildcat Den have them. Eleven miners were trapped by the crystals. She explains things as causes and effects.",
};
const RAFE = {
  name: "Rafe Sole, King of the Runaways", sprite: "boss_sole",
  persona: "Leader of the runaway miners. Iron crown, big voice, tired. They left the camp because the lord of the mine went away and nobody had paid them for eight months. They started the Thumper, a giant hammer, because its blows shake crystal loose and they don't have to dig. He doesn't know that its noise makes crystals grow and closes tunnels; when he hears that eleven miners were trapped, he goes quiet. He has three pages of the book about it. He would give them for a promise: that his people can come home without being punished.",
};
const NELL = {
  name: "Nell, lamp keeper", sprite: "npc_nell",
  persona: "She looks after the lamps. Every miner who goes down takes a numbered lamp; an empty hook means a person underground. Young, careful, proud of her board. On the night when the lift fell, all twelve lamps were on their hooks: nobody had gone down. That afternoon a written order had arrived with the wax seal of the lord's steward, Lionel Paskell, telling her to keep the lamps because the lift was going to be checked. She thought it was strange, because nobody ever checks it. She kept the order. She answers exactly what she is asked.",
};
const PASKELL = { name: "Lionel Paskell, the lord's steward", sprite: "npc_paskell" };

// ---------------------------------------------------------------- semijefes y boss
export const SOLE = { name: "Rafe Sole, King of the Runaways", sprite: "boss_sole", trait: "tough" };
export const OVERTIME = { name: "The Tireless Guard", sprite: "boss_overtime", trait: "armoured" };
const SHAREHOLDER = {
  name: "The Silent Lord", sprite: "boss_shareholder", hp: 425, atk: 30,
  phases: [{ at: 1, shell: 0.55 }, { at: 0.67, flood: 0.08, text: "She lifts all eight legs and brings them down together. Green crystal comes up through the floor, everywhere, as sharp as glass.", dry: "She lifts all eight legs and brings them down together. Green crystal comes up through the floor, but the miners before you left marks on the rock, and you are already standing on the only place where it never grows." }, { at: 0.34 }],
  floodText: "The crystals grow through the floor", stunText: "BOOM. Far away the Thumper beats once. She pulls in all her legs and listens, as still as a stone.",
  rage: { at: 0.34, topics: [], text: "She doesn't roar. She has never made a sound. All the crystals of the mine go dark at the same time, and in the dark she comes for you." },
  finishers: ["a cause (because of, due to)", "a result (so, therefore, as a result)", "so that, or otherwise"],
  mood: { shift: { walk: { hp: 0.9 }, carts: { atk: 0.9 } } },
};

const FOES = {
  miner: ["Renegade Miner", "renegade_miner"], kobold: ["Powder Kobold", "powder_kobold", "fierce"], widow: ["Crystal Widow", "crystal_widow", "leech"], earth: ["Earth Elemental", "earth_elemental", "armoured"],
  knocker: ["Knocker", "knocker"], wisp: ["Firedamp Wisp", "firedamp_wisp", "fierce"], troll: ["Quarry Troll", "quarry_troll", "tough"], gargoyle: ["Stone Gargoyle", "stone_gargoyle", "armoured"],
  slime: ["Ore Slime", "ore_slime", "leech"], cuelebre: ["Cavern Cuélebre", "cuelebre", "tough"],
};
const { miner, kobold, widow, earth, knocker, wisp, troll, gargoyle, slime, cuelebre } = FOES;

export const SKAR = {
  name: "The Unpaid Depths of Skarrow", dungeon: "forge", level: 12, map: "img/world-skar.png", theme: "forge", start: "picket_camp",
  intro: "Eight months ago the lord of this mine left without paying anybody. Its green crystals grow when there is noise, so when somebody digs in one tunnel, another one closes. Something has taken the richest part, and now nobody can work, and nobody can get paid.",
  points: {
    picket_camp: { name: "The Picket Camp", icon: "ui_home", x: 50.3, y: 88, text: "A tent, some flags and a pot of thin soup. The meeting has been going on since April." },
    headframe: { name: "The Crooked Headframe", icon: "ui_mistakes", x: 18.8, y: 81.5, daily: true, foes: [gargoyle, troll], text: "The tower of the lift. It has leaned to one side since the night of the accident." },
    lamp_house: { name: "The Lamp House", icon: "lantern", x: 83.2, y: 85.5, daily: true, foes: [wisp], text: "A small house with a lamp for every miner. If a hook is empty, somebody is still down there." },
    air_shaft: { name: "The Whistling Shaft", icon: "well_dry", x: 17.2, y: 50, daily: true, foes: [knocker, gargoyle], text: "A round hole with old ladders. The wind comes up through it and whistles, always the same three notes." },
    cart_junction: { name: "Seven-Way Junction", icon: "ui_mistakes", x: 49, y: 50.4, daily: true, foes: [miner, earth], text: "Rails cross here from all sides. There are seven ways out, and five of them are closed by crystal." },
    wildcat_den: { name: "The Wildcat Den", icon: "door", x: 83.3, y: 50, daily: true, foes: [miner, kobold], text: "A wooden house behind a wall of planks. The miners who ran away live here, and they work for themselves, which is even harder." },
    refuge_nine: { name: "Refuge Nine", icon: "ui_talk", x: 50.5, y: 33, daily: true, foes: [widow, knocker], text: "A safe room for accidents. You could say that it was too safe: the door is under a metre of crystal." ,
      later: [["shift", "walk", "A safe room for accidents. The door is open, and somebody has written on it: “12 went in. 12 came out.”"], ["shift", "carts", "A safe room for accidents. The crystals have closed it again, but there is nobody inside now."]] },
    crystal_choir: { name: "The Crystal Choir", icon: "ui_mistakes", x: 17.4, y: 27.5, daily: true, foes: [cuelebre, wisp], text: "A ring of tall green crystals. If you whisper, they answer, a little late and in harmony." },
    webbed_stope: { name: "The Webbed Stope", icon: "ui_mistakes", x: 17, y: 10, daily: true, foes: [widow], text: "An empty cave full of grey webs, each thread as thick as a rope. Things hang from them. You decide not to count." },
    flooded_pumps: { name: "The Flooded Pumps", icon: "well", x: 83.3, y: 25, daily: true, foes: [slime, cuelebre], text: "A pool of dark water, and the pumps that keep it from rising. On the wall there are three levers: one blue, one red and one yellow." },
    crusher_hall: { name: "Thumper Hall", icon: "gate_forge", x: 83.3, y: 10.5, daily: true, foes: [troll, kobold], text: "The hall of the Thumper, the giant hammer that breaks rock. Each time it falls, the whole mine shakes, and so do your teeth.",
      later: [["thump", "break", "The hall of the Thumper, the giant hammer. It is broken now, and it is so quiet that you can hear the water pumps."], ["thump", "slow", "The hall of the Thumper, the giant hammer. It falls once an hour now, and people use it as a clock."]] },
    main_lode: { name: "The Queen Vein", icon: "trap", over: "shrine", x: 50, y: 11.5, lair: true, text: "A cave of green light, the richest and deepest of all. Everybody whispers here, and nobody remembers deciding to.",
      later: [["last", "seal", "A cave of green light behind a new wall. Sometimes, on the other side, you can hear very small feet."], ["last", "mine", "A cave of green light, full of lamps, carts and people. It is the richest mine in the north, and the noisiest."]] },
    south_fork: { name: "The Pile of Stones", x: 50.5, y: 67.8, fork: true, text: "Each miner who comes back up puts a stone here. It isn't as high as it should be." },
  },
  // Caminos: [de, a, puntos pequeños entre medias, trazado en píxeles del mapa de 384x512]. tools/paint_roads.py pinta los que no venían en el dibujo.
  roads: [
    ["picket_camp", "south_fork", 0], ["picket_camp", "headframe", 1, [[132, 462]]], ["picket_camp", "lamp_house", 1, [[256, 466]]], ["south_fork", "cart_junction", 0], ["south_fork", "air_shaft", 1, [[142, 340], [92, 334]]],
    ["south_fork", "lamp_house", 1, [[270, 352], [316, 370]]], ["headframe", "air_shaft", 1, [[34, 340]]], ["lamp_house", "wildcat_den", 1, [[348, 348]]], ["wildcat_den", "cart_junction", 0], ["air_shaft", "cart_junction", 0],
    ["air_shaft", "crystal_choir", 0], ["cart_junction", "crystal_choir", 1, [[132, 202]]], ["cart_junction", "flooded_pumps", 1, [[250, 204]]], ["cart_junction", "refuge_nine", 0], ["wildcat_den", "flooded_pumps", 0],
    ["refuge_nine", "main_lode", 0], ["crystal_choir", "webbed_stope", 0], ["webbed_stope", "main_lode", 1, [[128, 88]]], ["flooded_pumps", "crusher_hall", 0], ["crusher_hall", "main_lode", 1, [[256, 88]]],
  ],
  quests: ["m10_1", "m10_2", "m10_3", "m10_4", "m10_5"],
  elites: [
    { ...SOLE, at: "wildcat_den", text: "A big man with an iron crown is sitting on a barrel of black powder. “I am the King of the Runaways,” he says. “If you want to go through my house, you pay. Or you fight. Since nobody down here has any money, it is usually the second one.” You can go back the way you came, or you can discuss the price." },
    { ...OVERTIME, at: "crusher_hall", unless: ["thump", "break"], text: "Next to the Thumper stands a huge guard made of iron plates, with a fire in his chest. The lord of the mine built him to protect the hammer, and then left without telling him. As a result, he has worked for eight months without a rest, and he is not in a good mood. You can close the door again, quietly." },
  ],
  lair: { at: "main_lode", after: "m10_4", foe: SHAREHOLDER, power: 1.3, go: "Go into the Queen Vein",
    pending: "Nobody can work in Skarrow, because of what lives at",
    text: "Green light, and no sound at all. She is as big as a house, she is white, and she has no eyes. Her body is a lump of crystal, with old helmets and pieces of rail inside it. She turns towards you when your heart beats.",
    warning: "This fight is much harder than anything else in Skarrow, and almost nobody wins the first time. If you fall, you wake up in Vell.",
    prep: {
      note: { effect: "shell", at: "crystal_choir", yes: "You know the note that makes the crystals soft. You hum it, and her armour turns to dust.", no: "Her crystal armour is as hard as a diamond. At the Crystal Choir you could learn what makes it soft.", again: "Listen to the crystals again", text: "The crystals wait for you in their circle. You hum, and they answer. One of the notes makes your lamp shake.", won: "The low one, long and quiet. A crystal falls into sand at your feet.", lost: "You sneeze. It takes you half an hour to get out from between the new crystals." },
      marks: { effect: "flood", at: "webbed_stope", yes: "You know the marks that the others left on the rock: you will always know where to stand.", no: "She can make crystal grow through the whole floor. In the Webbed Stope somebody has written down where it doesn't.", again: "Read the marks again", text: "The marks are still there on the wall, behind the webs. You lift your lamp, and you read them once more.", won: "Two lines and a circle: safe. You say it to yourself until you are sure.", lost: "You mix up the circle and the cross. It is better to find out here than down there." },
      thump: { effect: "stun", when: ["thump", "slow"], yes: "The Thumper still works. When she gets angry, Bersa Quoyle will let it beat once: she will stop to listen, and lose a blow each time.", no: "The Thumper is broken for ever, so there is no noise in the mine that she is afraid of." },
      shift: { when: ["shift", "walk"], yes: "Ila Trench's people walked out without a sound, so the crystals down here haven't grown: she is weaker.", no: "The noise of the carts has made the crystals grow. But Digby Oddly is alive because of it, and he has given you his iron coat: every blow hurts less." },
    },
    end: { save: "last", npc: { name: "Behind her", sprite: "crystal_widow" },
      text: [`She falls slowly, one leg after another, and even that makes no noise.

Behind her, in the warmest corner of the cave, there is something under a white blanket of silk. You lift it. There are eggs, about forty of them, small and green. One of them moves.

And now you understand the map in your head. The Thumper broke the cave where she used to live. Because of the noise, she looked for the quietest place in the mine. This was it.

She never wanted the crystal. She only wanted everybody to be quiet, because the children were sleeping.

“So what do we do?” whispers Ila Trench, behind you. All the miners are there, with their boots in their hands.`,
      `She falls slowly, one leg after another, and even that makes no sound.

Behind her, in the warmest corner of the cave, there is something under a white blanket of silk. You lift one side of it and find eggs: about forty of them, small, green and shining. One of them moves.

Now you understand everything. The noise of the Thumper had destroyed the cave where she used to live, so she looked for the quietest place in the whole mine. This was it.

She was never interested in the crystal. She only wanted people to be quiet, because her children were asleep.

“So what do we do now?” whispers Ila Trench, behind you. All the miners have followed you down, carrying their boots in their hands so as not to make any noise.`,
          `She goes down a leg at a time, and even that is done without a sound.

In the warmest corner of the cave, behind where she'd been standing, there's something under a white silk blanket. You lift the edge of it. Eggs: forty or so, small, green, faintly glowing. One of them stirs.

All at once the whole map falls into place. The Thumper had brought down the cave where she used to live, and so she'd gone looking for the one spot in the mine where you couldn't hear it. This was the one.

The crystal never interested her. She just wanted people to keep it down. The children were asleep.

“So what now?” whispers Ila Trench at your shoulder. The entire camp has come down after you, carrying its boots.`],
      question: "What do you say to them?",
      choices: [
        { id: "seal", text: "“Close this corner, and work in the rest. Quietly.”", result: "They vote. It takes nine hours, but in the end every hand goes up. They build a wall with a small door in it, and on the door there is a sign: “SILENCE. CHILDREN ASLEEP.” They earn a third less. In spring the spiders stop attacking people. In summer, somebody finds a cart that they had lost, back on its rails, and polished.", gift: { shards: 8, items: ["amulet"] } },
        { id: "mine", text: "“It's your mine. Take all of it.”", result: "Eight months of pay are earned in a single week. There is a party, and there is meat in the soup. The eggs go up in the lift, in a box with straw in it, and nobody is quite sure where to put them. The Picket Camp starts a new meeting about it. The noise begins again on Monday.", gift: { shards: 15 } },
      ] },
  },
};

export const SKAR_QUESTS = {
  m10_1: {
    code: "M10-1", bestAt: 5, title: "Knock Twice for Alive", kind: "Rescue", minutes: 14,
    about: "Eleven miners are closed in a safe room, behind a wall of crystal. Get them out without a noise.",
    intro: [`Hunter,

There is a mine called Skarrow. The lord of the mine left eight months ago, and he didn't pay his miners. They stayed. They had nowhere else to go.

The crystals in that mine are strange. They grow because of noise. If somebody shouts in one tunnel, another tunnel closes.

Two days ago Ila Trench went down with ten more people. There was a loud noise, nobody knows from where, and the crystals grew over the door of their safe room. They are alive: they knock on the pipe. Two knocks means “alive”.

You must get them out. But you can't use a hammer, and you can't shout. You will have to listen, and to think about what causes what. There is a report about the accident at the miners' camp. Start there.

Hurry, but hurry quietly.`,
      `Hunter,

Eight months ago the lord who owned the mine of Skarrow went away and never paid his miners. They stayed in their camp, because they had nowhere else to go.

It is a strange mine. The green crystals inside it feed on noise. If you drop a hammer in one tunnel, the crystals grow and another tunnel closes.

Two days ago Ila Trench went down with ten other miners. There was a terrible noise, which nobody has been able to explain, and the crystals began to grow. The miners ran into Refuge Nine, a safe room, but the crystals covered the door and now they can't get out. We know that they are alive because they knock on a pipe every hour. Two knocks mean “alive”. Lately, the knocks have been getting weaker.

You have to get them out, but you can't use a hammer or shout. Listen carefully, and think about what causes what. There is a report about the accident in the miners' camp. Start there.`,
          `Hunter,

The lord who owned the mine at Skarrow slipped away eight months ago, owing everybody eight months' pay. The miners stayed on, for want of anywhere better to go.

It's an odd sort of mine. The crystals in it feed on noise. Drop a hammer in one tunnel, and as a result another one closes up.

Two days ago Ila Trench took ten miners down with her. There was a tremendous bang, whose cause nobody has been able to explain, and by the time the dust had settled there was a yard of crystal across the door of their refuge. They're alive, because they knock on the pipe. Twice means alive. There have been two knocks every hour, and lately they've been getting fainter.

You'll need to get them out, and without a hammer. Listen, work out what leads to what, and for heaven's sake don't sneeze.`],
    steps: [
      { type: "read", at: "picket_camp", title: "The accident report", prop: "ui_read", go: "Read the accident report at the Picket Camp",
        text: [`REPORT. The lift has been broken since last month. Because of that, Trench's team went down by the ladders in the Whistling Shaft.
At ten there was a very loud noise. As a result, the crystals grew in all the tunnels near Refuge Nine.
The miners ran into the refuge, so nobody was crushed.
The rescue team used hammers. Therefore the crystals grew again, twice as thick.

At the bottom somebody has written: “PLEASE STOP HELPING.”`,
        `REPORT OF THE ACCIDENT

“The lift of the mine was broken, so Ila Trench and her miners climbed down the ladders in the Whistling Shaft. At about ten o'clock there was an extremely loud noise. We don't know what caused it. As a result, crystals grew in all the tunnels around Refuge Nine. The miners reached the refuge in time, so nobody was hurt.

A rescue team went down and tried to break the crystal with hammers. Since then, the crystal has become twice as thick.”

At the bottom somebody else has written: “Please stop helping them!”`,
          `“The lift being still out of order, Trench's team went down by the ladders in the Whistling Shaft. At about ten there was an extremely loud noise, cause unknown, owing to which the crystal closed off every tunnel around Refuge Nine. The team had got inside in time, so there were no injuries.

A rescue party was sent with sledgehammers. The crystal is consequently now twice as thick.”

Across the bottom, in pencil and in a different hand, somebody has added: “Would people please stop helping.”`],
        question: "Why is the crystal so thick now?",
        choices: [
          { text: "Because the rescue team made a lot of noise.", ok: true, result: "Noise makes it grow, so hammers are the worst idea in the world. You take off your boots, and you tie them round your neck. The ladders are in the Whistling Shaft." },
          { text: "Because the lift was broken.", ok: false, result: "Because of the lift, they went down by the ladders. The crystal grew because of the HAMMERS: noise makes it grow. You take off your boots, and you tie them round your neck. The ladders are in the Whistling Shaft." },
          { text: "Because the miners ran.", ok: false, result: "They ran because the crystal was already growing. It got twice as thick due to the HAMMERS: noise makes it grow. You take off your boots, and you tie them round your neck. The ladders are in the Whistling Shaft." },
        ] },
      { type: "fight", at: "air_shaft", foes: [knocker], go: "Climb down the Whistling Shaft", text: "Knock, knock. It comes from inside the wall. The old miners say that a little man lives in the rock, and that he knocks before a tunnel falls, to warn you. He comes out now, with a hammer that is bigger than he is. He is very angry: somebody has been knocking without permission.", won: "“Two knocks is MINE,” says the little man, and he goes back into the wall. You find a rope, a water bottle and a glove at the bottom. The glove has “TRENCH” on it. Refuge Nine is behind the junction." },
      { type: "talk", at: "refuge_nine", npc: ILA, go: "Speak to Ila Trench through the tube at Refuge Nine",
        scene: "In front of Refuge Nine, closed by green crystal. A brass tube goes through the wall. Ila Trench describes what she can see and hear inside, and the player has to work out which crystal pillar can be moved safely.",
        open: ["You knock twice on the pipe. A long silence. Then a quiet voice comes out of the tube: “If you've got a hammer, go home.”",
          "You knock twice on the pipe. There is a long silence, and then a tired but calm voice comes out of a tube in the wall. “If you have brought another hammer,” it says, “please take it home again.”",
          "You knock twice on the pipe. There's a long silence, and then a voice comes out of the tube, hoarse and extremely calm. “If that's another hammer,” it says, “you can turn round and take it home.”"],
        goals: [
          { id: "how", text: "Ask how they are", rule: "The player has asked how they are, how many they are, or if anybody is hurt." },
          { id: "see", text: "Ask what the crystals inside are like", rule: "The player has asked what she can see or hear, or about the crystals or pillars inside." },
          { id: "cause", text: "Work out which pillar is safe to touch", rule: "The player has said or asked which pillar holds the roof, or proposed touching the right one and not the left one." },
        ],
        script: [
          { say: ["“No hammer? Good. I'm Ila. Speak quietly.”", "“No hammer? That's a good start. I'm Ila Trench. Speak quietly, please, or the crystals will grow.”",
          "“No hammer. Well, that's progress. Ila Trench. Keep your voice down, would you?”"], options: {
            easy: [
              { text: "“Is anybody hurt?”", ok: true, why: "“Anybody” in a question, and “hurt” as an adjective." },
              { text: "“Is anybody hurted?”", ok: false, why: "“Hurt” never changes: “Is anybody hurt?”" },
              { text: "“Has anybody hurt?”", ok: false, why: "It is a state: “Is anybody hurt?”, with “be”." }],
            mid: [
              { text: "“Is everybody all right in there?”", ok: true, why: "“All right”: safe and well. “Everybody” takes a singular verb." },
              { text: "“Are everybody all right in there?”", ok: false, why: "“Everybody” takes a singular verb: “Is everybody…?”" },
              { text: "“Is everybody all right in here?”", ok: false, why: "They are on the other side of the wall: “in there”." }],
            full: [
              { text: "“How are you all holding up?”", ok: true, why: "“Hold up”: to stay strong in a bad moment." },
              { text: "“How are you all holding on up?”", ok: false, why: "“Hold up” or “hold on”, not both." },
              { text: "“How do you all resist?”", ok: false, why: "“Resistir” here is “hold up” or “cope”: “How are you holding up?”" }] } },
          { say: ["“We are twelve now, not eleven. We found Digby, with a broken leg. We have no water, so please be quick.”", "“There are twelve of us now, not eleven. We found a man called Digby in the tunnels, and his leg is broken. We ran out of water this morning, so we can't wait much longer.”",
          "“There's twelve of us, not eleven. We picked up a lad called Digby with a broken leg. We ran out of water this morning, so I'd be glad if you didn't hang about.”"], options: {
            easy: [
              { text: "“What can you see in there?”", ok: true, why: "“Can” + “see”: the normal way to ask with the senses." },
              { text: "“What are you seeing in there?”", ok: false, why: "“See” isn't normally used with -ing: “What can you see?”" },
              { text: "“What can you to see in there?”", ok: false, why: "After “can”, no “to”: “What can you see?”" }],
            mid: [
              { text: "“Could you describe what you can see?”", ok: true, why: "“Describe” something: no “me” after it. And normal word order after “what”." },
              { text: "“Could you describe me what you can see?”", ok: false, why: "“Describe” something “to” somebody: “describe what you can see”." },
              { text: "“Could you describe what can you see?”", ok: false, why: "In an indirect question, normal word order: “what you can see”." }],
            full: [
              { text: "“Talk me through what you've got in front of you.”", ok: true, why: "“Talk somebody through” something: explain it step by step." },
              { text: "“Speak me through what you've got in front of you.”", ok: false, why: "The phrase is “talk me through”." },
              { text: "“Explain me what you've got in front of you.”", ok: false, why: "“Explain” something “to” somebody: “Explain to me what…”" }] } },
          { say: ["“Two big crystals, from the floor to the roof. The left one makes a sound when we talk. The right one is silent. We touched the left one yesterday, and the roof broke a little.”", "“There are two crystal pillars, from the floor to the roof. The left one makes a sound whenever somebody speaks, as if it were under pressure. The right one is completely silent. Yesterday we pushed the left one a little, and the roof started to crack.”",
          "“Two pillars, floor to roof. The one on the left hums whenever anybody speaks. The one on the right doesn't do a thing. We gave the left one a bit of a push yesterday, and a crack ran right across the roof.”"], options: {
            easy: [
              { text: "“Then the left one holds the roof. So push the right one!”", ok: true, why: "“So” for the result. The one that works makes the noise." },
              { text: "“Then the left one holds the roof. Because push the right one!”", ok: false, why: "“Because” gives a cause. For a result: “So push the right one!”" },
              { text: "“Then the right one holds the roof. So push the left one!”", ok: false, why: "The grammar is perfect, but they would all be dead: the roof broke when they touched the LEFT one." }],
            mid: [
              { text: "“So the left one must be holding up the roof. Push the right one instead.”", ok: true, why: "“Must be” + -ing: you are sure, because of what she told you." },
              { text: "“So the left one must holding up the roof. Push the right one instead.”", ok: false, why: "“Be” is missing: “must be holding up”." },
              { text: "“So the right one must be holding up the roof. Push the left one instead.”", ok: false, why: "The grammar is fine, but the roof cracked when they pushed the LEFT one, so that is the dangerous one." }],
            full: [
              { text: "“Then it's the left one that's holding the roof up, so go for the right.”", ok: true, why: "“It's the left one that…”: the important part goes first. And “hold up”." },
              { text: "“Then it's the left one which holding the roof up, so go for the right.”", ok: false, why: "A verb is missing: “that's holding the roof up”." },
              { text: "“Then is the left one what holds the roof up, for that go for the right.”", ok: false, why: "“It's the left one that holds the roof up, so…”" }] } },
        ],
        end: ["There is a whisper, and somebody counts to three. You hear a long, soft crack, like ice in a glass. Then a hand comes through the crystal, and then a whole person, and then eleven more. “You listen well,” says Ila Trench. “That's rare, up there.”",
          "You hear whispers, and somebody counts to three. Then there is a long, soft crack, like ice breaking in a glass. A hand comes through the crystal, then a whole person, and then eleven more. “You know how to listen,” says Ila Trench. “Not many people do.”",
          "You hear whispering, and somebody counting to three. There's a long, soft crack, like ice in a warm drink. A hand comes through, then the rest of its owner, and then eleven others. “You listen,” says Ila Trench, blinking at your lamp. “You'd be surprised how few people do.”"],
        fail: "“I don't follow you,” whispers the tube. Somewhere above you there is a small, unpleasant crack. “Quietly. Once more.”" },
      { type: "choose", at: "refuge_nine", save: "shift", go: "Choose the way out", npc: ILA,
        text: [`They are all out, and nobody can walk very well. Digby Oddly's face is grey.

“There are carts at the junction,” says Ila. “It would take ten minutes. But carts are noisy. The crystals would grow, and we don't know what would hear us.

“Or we carry him, up the ladders, without a sound. It would take four hours. He'd have to hold on, and some of my people don't want to carry him. He is a runaway, you see. He left our camp when things got difficult.”

Digby Oddly looks at the floor. “I'd have done the same,” he says.`,
        `They are all out, but most of them can hardly walk, and Digby Oddly's face is grey with pain.

“There are some carts at the junction,” says Ila. “We could be out in ten minutes. The problem is that they are terribly noisy. The crystals would close the tunnel behind us, and something else might hear us, too.

“Or we could carry him up the ladders in silence. That would take about four hours, and I don't know if he can hold on for so long. Besides, some of my people don't want to help him. He is one of the runaways: he left our camp when things got difficult.”

Digby Oddly looks at the floor. “I'd feel the same,” he says.`,
          `That's all of them, though there's hardly one who can walk in a straight line, and Digby Oddly's face is the colour of putty.

“There are carts at the junction,” says Ila. “Ten minutes and we'd be out. They make a noise like the end of the world, mind. The crystal'd be up behind us, and I couldn't tell you what else might come and have a look.

“Or else we carry him. Up the ladders, and not a sound. Call it four hours. He'd need to hold on, and I've got people who'd rather not take a turn. He's one of the runaways, you see. Walked out on us when things got hard.”

Digby Oddly studies the floor. “I'd feel the same,” he says.`],
        question: "How do you take them out?",
        choices: [
          { id: "carts", text: "By cart. He won't last four hours.", result: "You put them all in three carts, and you let go of the brake. It is the loudest thing that you have ever heard. Behind you the tunnel shuts like a mouth." },
          { id: "walk", text: "On foot, in silence. And everybody takes a turn.", result: "“You heard,” says Ila Trench. Nobody moves. Then an old man, who hasn't spoken to a runaway for eight months, takes off his gloves and gets hold of one corner of the blanket." },
        ] },
      { at: "cart_junction", on: "shift", by: {
        carts: { type: "fight", foes: [earth], go: "Get the carts through Seven-Way Junction", text: "The carts come into the junction like thunder. Because of the noise, the floor wakes up. It stands up between the rails, with a rock for each hand, and it looks as if somebody had woken it from a very long sleep.", won: "It falls back into stones. Four minutes later you are in the open air. A healer looks at Digby Oddly's leg. “One more hour,” she says, “and I couldn't have done anything.”" },
        walk: { type: "read", title: "Four hours", prop: "lantern_out", go: "Walk out through Seven-Way Junction",
          text: [`You have been walking for three hours. Nobody has said one word. In the junction Digby's face is white, and he looks as if he wants to let go.

You can't speak aloud. But Ila has a piece of chalk, and she gives it to you. There is space for one line on the wall. He is looking at you.`,
          `You have been walking for three hours, and nobody has said a word. When you reach the junction, Digby Oddly's face has turned white. He looks as if he were about to give up.

You can't say anything aloud, because of the crystals. Ila puts a piece of chalk in your hand. There is only space for one line on the wall, and he is looking at you.`,
          `Three hours, and not a word from anybody. By the time you reach the junction Digby Oddly has stopped being grey and turned white. You've seen that look before, on people who are about to stop making an effort.

You can't say anything out loud. Ila puts a stub of chalk in your hand. There's room for a single line on the wall, and his eyes are on you.`],
          question: "What do you write?",
          choices: [
            { text: "“They are carrying you BECAUSE they want to. Hold on.”", ok: true, result: "He reads it. He looks at the old man at the corner of the blanket, who looks at the roof. Digby Oddly closes his eyes, but his hands are tight again. An hour later there is daylight, and somebody drops a boot, and twelve people start to laugh and can't stop." },
            { text: "“If you die, it was all for nothing.”", ok: false, result: "It is true, but it doesn't help. Ila takes the chalk and writes: “You owe me a drink.” He smiles, a little. An hour later there is daylight, and somebody drops a boot, and twelve people start to laugh and can't stop." },
            { text: "“Due to your leg, we are late.”", ok: false, result: "He starts to get off the blanket. Ila puts him back, takes the chalk and writes: “You owe me a drink.” He smiles, a little. An hour later there is daylight, and somebody drops a boot, and twelve people start to laugh and can't stop." },
          ] },
      } },
    ],
    epilogueOn: "shift",
    epilogue: { carts: "Twelve people are drinking soup at the Picket Camp. Digby Oddly has both his legs. Another tunnel has closed because of the noise of the carts, but nobody is angry with you.", walk: "Twelve people are drinking soup at the Picket Camp. An old man is telling Digby Oddly that he should never have run away. At the same time, he is giving him his own bread." },
    reward: { xp: 165, shards: 7, items: ["potion", "scroll"], piece: "skar_helm", best: ["aegis"] },
  },

  m10_2: {
    code: "M10-2", bestAt: 6, title: "Silence the Thumper", kind: "Sabotage", minutes: 15,
    about: "A giant hammer is making the crystals grow. Stop its noise without flooding the mine.",
    intro: [`Hunter,

In the mine of Skarrow there is a giant hammer. It is as big as a church, and it breaks rock. An underground river turns a big wheel, and the wheel lifts the hammer. Then the hammer falls: BOOM. The miners call it the Thumper.

Eight months ago the lord of the mine left, and the Thumper stopped. A few days ago somebody started it again. It is a problem, because green crystals grow in the mine, and noise makes them grow faster. Now they are closing the tunnels.

Can we just stop the wheel? No. The same wheel moves the pumps, and the pumps take the water out of the mine. Without them, the lower tunnels will fill with water.

Bersa Quoyle is the smith who looks after the machines. She has a book about the Thumper. Speak to her first.`,
      `Hunter,

Deep in the mine of Skarrow there is a giant hammer, as big as a church, which was built to break rock. An underground river turns a great wooden wheel, the wheel lifts the hammer, and then the hammer falls. The miners call it the Thumper because of the sound it makes: thump, thump, thump.

It stopped eight months ago, when the lord who owned the mine left without paying anybody. A few days ago, however, somebody started it again, and now it beats day and night. That is dangerous, because the green crystals in the mine feed on noise. The more noise there is, the faster they grow, and they are already blocking the tunnels.

You may wonder why nobody simply stops the wheel. The reason is that the same wheel also moves the pumps, which take the water out of the mine. If it stopped, the lower tunnels would be flooded.

Start with Bersa Quoyle, the smith who looks after the machines. She has a book that explains how the Thumper works, although part of it is missing.`,
      `Hunter,

At the bottom of the mine at Skarrow there's a hammer the size of a small cathedral, built for breaking rock. An underground river drives a wheel, the wheel hoists the hammer, and gravity sees to the rest. The miners call it the Thumper, and anyone who has stood near it knows why.

It had been silent for eight months, ever since the lord who owned the mine slipped away without paying a soul. Now somebody has set it going again, and it's been pounding away night and day. The green crystals down there feed on noise, so they're having the time of their lives, and the tunnels are closing up one after another.

You might suppose that the answer was to stop the wheel. Unfortunately the same wheel drives the pumps, and without the pumps the lower tunnels would be under water by the end of the week.

The smith in charge of the machines, Bersa Quoyle, has the builder's book, or at any rate a good part of it. Talk to her first.`],
    steps: [
      { type: "talk", at: "picket_camp", npc: BERSA, go: "Speak to Bersa Quoyle at the miners' camp",
        scene: "At a table covered in tools in the miners' camp. The smith Bersa Quoyle explains the problem with the Thumper, a giant hammer: its noise makes the crystals grow, but the wheel that lifts it also moves the water pumps. The player asks about causes and consequences.",
        open: ["BOOM. The table shakes, and the soup jumps in the plates. “That was the Thumper,” says Bersa Quoyle. “The hammer has just hit the rock again. That is my first problem.” She shows you an old book. Some pages are missing. “And this is my second problem.”",
          "BOOM. The whole table shakes, and soup spills out of the bowls. “That was the Thumper,” says Bersa Quoyle. “Every time the hammer hits the rock, you can feel it up here. That's my first problem.” She opens the builder's book, and you see that some pages have been torn out. “And this is my second.”",
          "BOOM. The soup leaps in its bowls. “That's the hammer coming down,” says Bersa Quoyle, “and there's your problem.” She holds up the builder's book, which has a conspicuous gap in the middle. “And there's your other problem.”"],
        goals: [
          { id: "why", text: "Ask why the noise is dangerous", rule: "The player has asked why the noise is a problem or what it causes." },
          { id: "off", text: "Ask what would happen if you stopped the wheel", rule: "The player has asked why they can't stop the wheel or the hammer, or what would happen if they did." },
          { id: "pages", text: "Ask about the missing pages", rule: "The player has asked where the missing pages are or who has them." },
        ],
        script: [
          { say: ["“Every time the hammer falls, we lose another tunnel.”", "“Every time that hammer falls, we lose a bit more of the mine. By tomorrow, another tunnel will be closed.”", "“That's another tunnel gone, I shouldn't wonder.”"], options: {
            easy: [
              { text: "“Why does the noise close the tunnels?”", ok: true, why: "“Why does” + subject + verb." },
              { text: "“Why the noise closes the tunnels?”", ok: false, why: "The question needs “does”: “Why does the noise close…?”" },
              { text: "“Why does the noise closes the tunnels?”", ok: false, why: "After “does”, no -s: “close”." }],
            mid: [
              { text: "“Could you explain why the noise closes the tunnels?”", ok: true, why: "In an indirect question the word order is normal: “why the noise closes”." },
              { text: "“Could you explain why does the noise close the tunnels?”", ok: false, why: "After “could you explain”, no “does”: “why the noise closes”." },
              { text: "“Could you explain me why the noise closes the tunnels?”", ok: false, why: "You explain something “to” somebody: “explain to me why…”" }],
            full: [
              { text: "“How come a bit of noise closes a tunnel?”", ok: true, why: "“How come” + normal word order: an informal “why”." },
              { text: "“How come does a bit of noise close a tunnel?”", ok: false, why: "After “how come”, normal word order: no “does”." },
              { text: "“How is it come that a bit of noise closes a tunnel?”", ok: false, why: "Just “How come a bit of noise closes a tunnel?”" }] } },
          { say: ["“The crystals eat noise. More noise, more crystal, and the crystal fills the tunnels. So the hammer must stop. But we can't stop the wheel.”", "“The crystals feed on noise. The louder it is, the faster they grow, until they fill the whole tunnel. So the hammer has to stop. The trouble is that we can't just stop the wheel.”", "“They live on it, the crystals. The more noise, the more crystal, till there's no tunnel left. So the hammer's got to stop. Only we can't just go and stop the wheel.”"], options: {
            easy: [
              { text: "“What would happen if we stopped it?”", ok: true, why: "“Would” + “if” + past: you are only imagining it." },
              { text: "“What would happen if we would stop it?”", ok: false, why: "After “if”, past: “if we stopped it”." },
              { text: "“What would happen if we stopped to it?”", ok: false, why: "“Stop” something, without “to”: “if we stopped it”." }],
            mid: [
              { text: "“What would happen to the mine if the wheel stopped?”", ok: true, why: "“Would” + “if” + past simple, for something you are only imagining." },
              { text: "“What would happen to the mine if the wheel would stop?”", ok: false, why: "After “if”, past simple, not “would”: “if the wheel stopped”." },
              { text: "“What would happen to the mine if the wheel had stop?”", ok: false, why: "For an imaginary present, past simple: “if the wheel stopped”." }],
            full: [
              { text: "“Because of the pumps, I take it?”", ok: true, why: "“Because of” + noun. And “I take it”: I suppose." },
              { text: "“Because the pumps, I take it?”", ok: false, why: "Before a noun, “because of”: “because of the pumps”." },
              { text: "“Due of the pumps, I take it?”", ok: false, why: "“Due to” or “because of”." }] } },
          { say: ["“The same wheel moves the water pumps. No wheel, no pumps, and then the water comes up. This book explains how to stop only the hammer. But three pages are missing!”", "“The same wheel moves the pumps, so the water would rise and flood the mine. There is a way to stop the hammer and keep the pumps working. The book explains it, but those are exactly the three pages that somebody has torn out.”", "“Same wheel. No wheel, no pumps, and we'd all be swimming. There's a way to stop the one and not the other, and it's in the book, on three pages which aren't in the book.”"], options: {
            easy: [
              { text: "“Who has got them?”", ok: true, why: "“Who” is the subject. And it goes with a singular verb." },
              { text: "“Who have got them?”", ok: false, why: "“Who” takes a singular verb: “Who has got them?”" },
              { text: "“Who has got it?”", ok: false, why: "Three pages: “them”, not “it”." }],
            mid: [
              { text: "“Do you know who might have taken them?”", ok: true, why: "“Might have” + participle: a possibility in the past." },
              { text: "“Do you know who might has taken them?”", ok: false, why: "After a modal, always “have”: “might have taken”." },
              { text: "“Do you know who might have took them?”", ok: false, why: "After “have”, the participle: “taken”." }],
            full: [
              { text: "“You wouldn't have any idea who might have walked off with them?”", ok: true, why: "“Walk off with” something: to take it without permission." },
              { text: "“You wouldn't have any idea who might walked off with them?”", ok: false, why: "For the past: “might have walked off with”." },
              { text: "“You wouldn't have any idea of who could has walked with them?”", ok: false, why: "“Who could have walked off with them”: “have” after a modal, and “off”." }] } },
        ],
        end: ["“The runaways,” says Bersa. “They are thirty miners. They left our camp because nobody paid them, and they took the pages with them. I think that they started the hammer, too.” BOOM. “They live in the Wildcat Den. Their leader is Rafe Sole. He says that he is a king, so be polite. And tell him this: eleven miners were trapped when the crystals closed a tunnel. I don't think he knows.”",
          "“The runaways,” says Bersa. “Thirty miners who left our camp because nobody was paying them. They took the pages, and I'm almost sure that they started the hammer as well.” BOOM. “You'll find them in the Wildcat Den. Their leader, Rafe Sole, calls himself a king, so be polite to him. And tell him that eleven miners were trapped when the crystals closed a tunnel. I don't think he has heard.”",
          "“The runaways,” says Bersa. BOOM. “Thirty of ours who got sick of not being paid and walked out. It was them that set the hammer going too, or I'll eat my good glove. They're over in the Wildcat Den. You want Rafe Sole. He's under the impression that he's a king, so be nice. And tell him eleven miners got shut in when a tunnel closed. I doubt anyone's had the nerve.”"],
        fail: "BOOM. “WHAT?” shouts Bersa Quoyle. She has wax in her ears because of the noise, and she takes some of it out. “Say it again!”" },
      { type: "talk", at: "wildcat_den", npc: RAFE, go: "Speak to Rafe Sole in the Wildcat Den",
        scene: "In the wooden house of the runaway miners. The player needs the three missing pages of the book about the Thumper, a giant hammer. Rafe Sole's people started it, because the shaking opens new rock. He doesn't know that its noise makes crystals grow, closes tunnels and trapped eleven miners.",
        open: ["Behind a wall of planks, thirty miners are sitting on boxes. They look hungry. A big man is wearing an iron crown. “I am Rafe Sole,” he says. “We have no lord now, so I am the king here. Speak.”",
          "Behind a wall of planks, about thirty miners are sitting on boxes. They look as if they haven't eaten properly for weeks. “I'm Rafe Sole,” says a big man with an iron crown. “Our lord left us, so these people chose a king instead. What do you want?”",
          "Behind the barricade some thirty miners are sitting about on crates. They have the look of having missed a few meals. “Rafe Sole,” says a big man in an iron crown. “We found ourselves short of a lord, so I was promoted. You have the honour of addressing a king. Make it good.”"],
        goals: [
          { id: "why", text: "Ask why they started the hammer", rule: "The player has asked why they started the Thumper or the hammer, or what they use it for." },
          { id: "effect", text: "Explain what the noise has caused", rule: "The player has explained that the noise makes crystals grow, closes tunnels, or trapped miners." },
          { id: "deal", text: "Offer him something for the pages", rule: "The player has offered something in exchange for the pages, for example to speak to the other miners so that they can come back." },
        ],
        script: [
          { say: ["“Well? A king has things to do.”", "“Well? Say what you came to say. A king is a busy man.”", "“Well? I haven't got all day. I have, but I'd rather you didn't know that.”"], options: {
            easy: [
              { text: "“Why did you start the hammer?”", ok: true, why: "“Why did” + subject + verb." },
              { text: "“Why did you started the hammer?”", ok: false, why: "After “did”, the verb without -ed: “start”." },
              { text: "“Why you started the hammer?”", ok: false, why: "The question needs “did”: “Why did you start…?”" }],
            mid: [
              { text: "“What made you start the hammer again?”", ok: true, why: "“Make” + person + verb without “to”: what was the reason?" },
              { text: "“What made you to start the hammer again?”", ok: false, why: "“Make” + person + verb without “to”: “made you start”." },
              { text: "“What made you starting the hammer again?”", ok: false, why: "“Make” + person + verb without -ing: “made you start”." }],
            full: [
              { text: "“What possessed you to start up the Thumper, Your Majesty?”", ok: true, why: "“What possessed you to…?”: why on earth did you do it? Here “to” is needed." },
              { text: "“What possessed you start up the Thumper, Your Majesty?”", ok: false, why: "“Possess” + person + “to”: “possessed you to start up”." },
              { text: "“What did you possess to start up the Thumper, Your Majesty?”", ok: false, why: "“What” is the subject: “What possessed you to…?”" }] } },
          { say: ["“When it hits the rock, everything shakes, and good stones fall from the walls. We sell them. So we don't have to dig. We are hungry, you know.”", "“When the hammer falls, the walls shake and pieces of crystal drop to the floor. We pick them up and sell them, so we don't have to dig. You can't dig all day when you're this hungry.”", "“It shakes the crystal loose, and we sell what drops. Saves us digging for it. You try digging on one potato a day.”"], options: {
            easy: [
              { text: "“But the tunnels close because of the noise. Eleven miners were trapped!”", ok: true, why: "“Because of” + noun. And now he knows." },
              { text: "“But the tunnels close because the noise. Eleven miners were trapped!”", ok: false, why: "Before a noun, “because of”: “because of the noise”." },
              { text: "“But the tunnels close for the noise. Eleven miners were trapped!”", ok: false, why: "For a cause, “because of the noise”." }],
            mid: [
              { text: "“The noise makes the crystals grow. As a result, eleven miners were trapped.”", ok: true, why: "“As a result” introduces the consequence." },
              { text: "“The noise makes the crystals grow. As result of, eleven miners were trapped.”", ok: false, why: "Before a whole sentence: “As a result, …”" },
              { text: "“The noise makes the crystals to grow. As a result, eleven miners were trapped.”", ok: false, why: "“Make” + object + verb without “to”: “makes the crystals grow”." }],
            full: [
              { text: "“It also shuts the tunnels, which is how eleven miners came to be trapped.”", ok: true, why: "“Which is how… came to be”: cause and effect, without blaming anybody directly." },
              { text: "“It also shuts the tunnels, what is how eleven miners came to be trapped.”", ok: false, why: "After a comma, for the whole idea, “which”, never “what”." },
              { text: "“It also shuts the tunnels, that's because eleven miners were trapped.”", ok: false, why: "That turns it round: “that's why eleven miners were trapped”." }] } },
          { say: ["He takes off his crown. “Trapped?” he says. “Who?” “Ila Trench and her people,” you say. He is quiet for a long time. “I didn't know,” he says.", "He takes off his crown. “Trapped?” he says. “Who was it?” You tell him: Ila Trench and her team. He says nothing for a while. “I taught her how to use a pick,” he says at last. “Nobody told us that the noise did that.”", "The crown comes off. “Trapped,” he says. “Whose lot was it?” Ila Trench's, you tell him. It's some time before he says anything. “I taught her to swing a pick,” he says."], options: {
            easy: [
              { text: "“Give me the pages, and I'll speak to the other miners so that you can go home.”", ok: true, why: "“So that” + “can”: a purpose. An offer that he can accept." },
              { text: "“Give me the pages, and I'll speak to the other miners for that you can go home.”", ok: false, why: "“Para que” is “so that”." },
              { text: "“Give me the pages, otherwise you can go home.”", ok: false, why: "“Otherwise” means “if not”. That isn't an offer." }],
            mid: [
              { text: "“If you give me the pages, I'll make sure that nobody punishes you for leaving.”", ok: true, why: "“If” + present, “will”: an offer. And “punish somebody for” + -ing." },
              { text: "“If you will give me the pages, I make sure that nobody punishes you for leaving.”", ok: false, why: "It is the other way round: “If you give…, I'll make sure…”" },
              { text: "“If you give me the pages, I'll make sure that nobody punishes you for leave.”", ok: false, why: "After “for”, the verb with -ing: “for leaving”." }],
            full: [
              { text: "“Let me have the pages, and I'll see to it that nobody's punished for coming back.”", ok: true, why: "“See to it that…”: make sure that something happens. “Punished for” + -ing." },
              { text: "“Let me to have the pages, and I'll see that nobody's punished to come back.”", ok: false, why: "“Let me have”, without “to”, and “punished for coming back”." },
              { text: "“Leave me the pages, and I'll look that nobody is punished by coming back.”", ok: false, why: "“Let me have”, “I'll see to it that”, and “punished for coming back”." }] } },
        ],
        end: ["Rafe Sole gives you three dirty pages. “We were using the book's paper to light the fire,” he says. “You came just in time.” He doesn't put his crown on again. “Tell the others that we would like to come home,” he says quietly. “And tell them that I said ‘please’.”",
          "Rafe Sole hands you three dirty pages. “We were going to light the fire with these tonight,” he admits. “You came just in time.” He is still holding the crown in his hand. “Tell the others that we'd like to come home,” he says quietly. “You can tell them that I said ‘please’. But don't tell them that I was wearing this.”",
          "Rafe Sole hands you three greasy sheets of paper. “These were tonight's firelighters,” he says. “You were just in time.” He hasn't put the crown back on. “You can tell them we'd like to come home,” he says, not very loudly. “You can tell them I said please. I'd leave out the bit about the crown.”"],
        fail: "“You may go now,” says Rafe Sole. Thirty miners stand up from thirty boxes and look at you. You decide to go, and to try again later." },
      { type: "read", at: "flooded_pumps", title: "The missing pages", prop: "ui_read", go: "Move the levers at the Flooded Pumps",
        text: [`You are in the room of the pumps. In front of you there are three levers: a blue one, a red one and a yellow one. You read the pages from Rafe Sole:

“The big wheel moves two things: the hammer and the pumps. To stop the hammer and keep the pumps working:
1. Pull the BLUE lever. Now a second, smaller wheel moves the pumps.
2. Then pull the RED lever. Less water goes to the big wheel, so the hammer slows down.
WARNING: if you pull the red lever first, the pumps will stop and the water will rise.
Never touch the yellow lever. We don't know what it does. The last man who touched it can't tell us.”`,
        `You are in the pump room, in front of three levers: a blue one, a red one and a yellow one. You take out the pages that Rafe Sole gave you, and read:

“The great wheel does two jobs: it lifts the hammer, and it moves the pumps. If you want to stop the hammer without stopping the pumps, you must first pull the blue lever, which connects the pumps to a second, smaller wheel. Once they are working on their own, pull the red lever. This cuts off most of the water that reaches the great wheel, and as a result the hammer will slow down.

Never pull the red lever first. The pumps would stop, and the room would be flooded within minutes.

Do not touch the yellow lever. Nobody knows what it does, since the last man who pulled it is no longer here to tell us.”`,
        `You're in the pump room, facing three levers: one blue, one red, one yellow. The pages Rafe Sole gave you are only slightly burnt:

“Hammer and pumps are driven by one and the same wheel. Should you wish to separate them, begin with the blue lever, which when pulled gives the pumps a lesser wheel of their own. Only then may the red be pulled, whereupon the great wheel will be starved of water and the hammer gradually lose its strength. Were the red to be pulled first, the pumps would fail and the water rise, and the reader is advised to have a boat.

The yellow lever is not to be touched, owing to an incident.”`],
        question: "What do you do?",
        choices: [
          { text: "Pull the blue lever, then the red one.", ok: true, result: "You pull the blue lever. A small wheel starts to turn, and now the pumps work without the big one. Then you pull the red lever. BOOM, goes the hammer. Then… boom. And then there is a very long silence. You haven't touched the yellow lever, and you are a little proud of that. Now you can go into the hall of the Thumper." },
          { text: "Pull the red lever, then the blue one.", ok: false, result: "The pumps stop, and the water is up to your knees before you reach the blue lever. When you pull it, the pumps start again, and the water slowly goes down. BOOM, goes the hammer. Then… boom. And then there is a very long silence. Now you can go into the hall of the Thumper, with wet socks." },
          { text: "Pull the yellow lever, only a little.", ok: false, result: "Something explodes. When you can see again, your eyebrows have gone. This time you do what the book says: first the blue lever, then the red one. BOOM, goes the hammer. Then… boom. And then there is a very long silence. Now you can go into the hall of the Thumper." },
        ] },
      { type: "choose", at: "crusher_hall", save: "thump", go: "Go into Thumper Hall", title: "The Thumper", prop: "gate_forge",
        text: [`Now you can see the Thumper: an iron hammer as big as a church. Only a little water reaches its wheel now, so the hammer moves very slowly. But it hasn't stopped. You have to decide what to do with it.

You can break it. A big iron pin holds the hammer up. If you pull out the pin, the hammer will fall and break for ever. There will be no more noise, and the crystals will stop growing. But the miners will have to break all the rock by hand, and they will earn less.

Or you can keep it, but slow: one blow every hour. The crystals will still grow a little. But the miners will have a machine, and they will earn more.

Behind the hammer there is a big man made of iron, with a fire in his chest. He is asleep.`,
        `At last you can see the Thumper: an iron hammer as big as a church, hanging above a floor of broken rock. Now that so little water reaches the wheel, it only moves from time to time. Even so, it hasn't stopped completely, and it is up to you to decide what happens to it.

You could destroy it. The hammer is held up by an iron pin as thick as your arm. If you pulled it out, the hammer would fall and break, and there would be no more noise to feed the crystals. On the other hand, the miners would have to break all the rock by hand, so they would earn much less.

Or you could keep it, and set the wheel so that the hammer falls only once an hour. The crystals would go on growing, although very slowly, and the miners would still have a machine to help them.

Behind the hammer stands a huge guard made of iron, with a fire burning in his chest. Luckily, he is asleep.`,
        `The Thumper fills the hall from floor to roof: an iron hammer the size of a cathedral, hanging over a floor of shattered rock. Starved of water, it only stirs every now and again. What becomes of it is up to you.

Right in front of you is the iron pin that holds it up, as thick as your arm. Pull that, and the hammer drops, cracks, and never beats again. No more noise, so no more crystal. No more machine either, mind you, so the miners would be back to picks and shovels, and a good deal poorer.

Alternatively you could leave the pin alone and set the wheel to one stroke an hour. The crystal would go on growing, though no faster than your fingernails, and there'd be a living to be made.

Behind the thing, on its feet and sound asleep, is a guard made of iron with a fire in his chest.`],
        question: "What do you do with the hammer?",
        choices: [
          { id: "slow", text: "Keep it, but only one blow every hour.", result: "You turn a small wheel on the wall until its arrow points to ONE. BOOM. Then you wait. A whole hour goes past, and you can hear water, and wind, and somebody laughing three tunnels away. BOOM. The iron guard opens one eye, sees that the hammer is safe, and goes back to sleep.", gift: { items: ["aegis"] } },
          { id: "break", text: "Pull out the pin and break it.", result: "You need both hands and one foot to pull out the pin. The hammer falls and breaks, with the loudest noise that it has ever made. It is also the last one. In the silence that follows, the iron guard opens his eyes. “WHO BROKE MY HAMMER?” he says." },
        ] },
      { at: "crusher_hall", on: "thump", by: {
        slow: { skip: true },
        break: { type: "fight", elite: OVERTIME, go: "Face the iron guard of the Thumper", text: "The lord of the mine built this iron guard to protect the hammer. Nobody ever told him that the lord had left, so he has been working for eight months without a rest. Now the hammer is broken, and he knows that it was you.",
          won: "The fire in his chest gets smaller. “Is my work… finished?” he asks. “Yes,” you say. “You can rest now.” He sits down next to the broken hammer, and you have never seen anybody look so happy to sit down. Far above, in the camp, the soup has stopped shaking.",
          flee: { text: "“We can build another hammer! Let's do it together!”", set: { thump: "slow" }, result: "His fist stops just above your head. “BUILD,” he says slowly, and the fire in his chest gets calmer. You work together all night. The new hammer is much smaller, and it falls only once an hour, but he looks at it as proudly as a father." } },
      } },
    ],
    epilogueOn: "thump",
    epilogue: { slow: "The hammer falls once an hour now, and the miners of Skarrow have work again. They even use it as a clock. This morning Rafe Sole and his thirty miners came home, with their hats in their hands. There was soup for everybody.", break: "The hammer is broken, and Skarrow is quiet for the first time in many years. The miners will have to dig by hand, but the tunnels are safe. This morning Rafe Sole and his thirty miners came home, and there were enough picks for everybody." },
    reward: { xp: 185, shards: 8, items: ["potion", "aegis"], piece: "skar_bracers", best: ["scroll"] },
  },
  m10_3: {
    code: "M10-3", bestAt: 6, title: "The Chain Did Not Break", kind: "Mystery", minutes: 15,
    about: "The mine's lift fell in the night, and two people are accused. Find out what really happened.",
    intro: [`Hunter,

A month ago, in the middle of the night, the lift of the Skarrow mine fell five hundred metres. By luck there was nobody in it.

The lift is a wooden cage on an iron chain. People say that there was a box in it, and in the box there was the miners' pay for eight months. Now it is under a mountain of broken wood and iron, and nobody can get it out.

Half of the miners think that it was Greta Fenwick, because she works with black powder and can blow things up. The other half think that it was Lionel Paskell, the steward, who looks after the lord's money.

They are going to vote on it tonight. It is a bad way to find out the truth.

Go to the camp first and listen. Then look at the chain, at the lamps and at the numbers. Things fall for a reason.`,
      `Hunter,

A month ago, in the middle of the night, the lift of the Skarrow mine fell five hundred metres. It is a big wooden cage that hangs from an iron chain. Luckily, there was nobody in it.

However, people say that there was a strong box in it. That same evening, the lord of the mine had finally sent the miners their pay for eight months, and the box was on its way down when the chain broke. Now it is lying under a mountain of broken wood and iron, and nobody can reach it.

The miners suspect two people. Some of them think that it was Greta Fenwick, because she works with black powder and knows how to blow things up. The others blame Lionel Paskell, the steward, who looks after the lord's money and has never been popular.

Tonight they are going to decide by raising their hands, without any proof. I would like you to find some first. Go to the camp and listen to both sides. Then look at the chain, at the miners' lamps and at the numbers.`,
          `Hunter,

Around a month ago, at some godless hour of the morning, the lift at Skarrow dropped five hundred metres down its own shaft. By great good luck there was nobody aboard.

What there was, so I'm told, was a strongbox containing eight months' pay, which had arrived that very evening. It's now lying under a hill of splintered wood and iron, where nobody can reach it.

The camp has split straight down the middle. One half is sure that it was Greta Fenwick, since she's the one with the black powder. The other half is equally sure that it was Lionel Paskell, the lord's steward, chiefly because he's the lord's steward.

They propose to settle the matter tonight, by a show of hands. I'd rather that somebody went and looked. Hear both sides at the camp, then try the chain, the lamps and the figures. When a thing falls down there's generally a reason.`],
    steps: [
      { type: "read", at: "picket_camp", title: "What people say", npc: { name: "Greta Fenwick, powder master", sprite: "npc_greta" }, go: "Hear both sides at the Picket Camp",
        text: [`“It was Fenwick! She has black powder!”
“It was Paskell! He wears silk gloves!”

Greta Fenwick is sitting alone, with her arms crossed. “Listen,” she says. “If I had used black powder, everybody would have HEARD it. Did you hear anything before the fall? No. And I was working that night. I should have been IN that lift.

“They told us at the last minute that we weren't going down. I still don't know why.”`,
        `Half of the camp is shouting that it was Fenwick, because she has black powder. The other half is shouting that it was Paskell, because he wears silk gloves in a mine.

Greta Fenwick is sitting alone with her arms crossed. “Listen,” she says. “If I had used black powder, everybody would have heard the explosion. Did anybody hear one before the lift fell? No. Besides, I was working that night. I should have been inside that lift!

“At the last minute, somebody told us not to go down. I still don't know why.”`,
          `The debate, such as it is, consists of one side shouting that Fenwick has black powder, and the other side shouting that Paskell wears silk gloves.

Greta Fenwick is sitting a little apart with her arms folded. “I'll say this once,” she says. “Had I blown that chain, you'd have heard it in the next valley. Did anybody hear a bang before it fell? They did not. What's more, I was on nights. By rights I'd have been in the wretched thing.

“They stood us down at the last minute. I never did find out what for.”`],
        question: "Which question is the most useful now?",
        choices: [
          { text: "“Who told the night miners not to go down?”", ok: true, result: "Because somebody knew. If the lift was going to fall, somebody wanted it to be empty. That isn't a person who hates miners. It is a person who wants a box to disappear. First, the chain." },
          { text: "“Who doesn't like Greta Fenwick?”", ok: false, result: "About half of the camp. That doesn't help. But somebody told the night miners not to go down, so somebody KNEW, and wanted the lift to be empty. That is what you should follow. First, the chain." },
          { text: "“Where do you buy gloves like that?”", ok: false, result: "Nobody knows. But somebody told the night miners not to go down, so somebody KNEW, and wanted the lift to be empty. That is what you should follow. First, the chain." },
        ] },
      { type: "read", at: "headframe", title: "The end of the chain", prop: "ui_match", go: "Look at the chain at the Crooked Headframe",
        text: [`The end of the chain is still hanging from the wheel. You compare it with an old book of rules:

IF A CHAIN BREAKS because of weight: the last link is long and bent.
IF IT IS BLOWN UP: the end is black.
IF IT IS CUT with a file: the end is flat and shiny.

This one is flat and shiny. On the shiny part there is fresh grease. The book says that the chain is greased every evening at eight.`,
        `The end of the chain is still hanging above the hole. On the wall there is an old book of rules, and you find the right page:

“If a chain breaks because it is carrying too much weight, the last link will be long and bent. If it has been blown up, the end will be black. If somebody has cut it with a file, the end will be flat and shiny.”

This one is flat and shiny. There is also some fresh grease on top of the shiny part. According to the book, the chain is greased every evening at eight o'clock.`,
          `The stump of the chain is still dangling from the wheel. There's a rule book fixed to the wall, and you find the page.

“A chain which has parted under load will show a last link drawn out long and bent. Damage due to powder leaves the end blackened. Where a file has been used, the end will be flat and bright.”

This one's flat and bright. But there's a smear of new grease across the bright part, and according to the logbook they grease it every evening, at eight o'clock sharp.`],
        question: "What does the cable tell you?",
        choices: [
          { text: "Somebody cut it with a file, before eight o'clock that evening.", ok: true, result: "The grease is ON the cut, so the cut was there first. It wasn't an accident, and it wasn't black powder. Somebody didn't cut the chain completely, so that it would break later, in the night. Next, the Lamp House." },
          { text: "It broke because the box was too heavy.", ok: false, result: "Then the last link would be long and bent. It is flat and shiny: somebody cut it with a file. And there is grease ON the cut, so it was done before eight o'clock. It was made to break later, in the night. Next, the Lamp House." },
          { text: "Greta Fenwick blew it up.", ok: false, result: "Then the end would be black. It is flat and shiny: somebody cut it with a file. And there is grease ON the cut, so it was done before eight o'clock. It was made to break later, in the night. Next, the Lamp House." },
        ] },
      { type: "talk", at: "lamp_house", npc: NELL, go: "Speak to Nell at the Lamp House",
        scene: "In the Lamp House, in front of a board with numbered lamps. The night miners didn't go down on the night when the lift fell. The player asks Nell, the lamp keeper, why.",
        open: ["There is a lamp on every hook, and all of them are clean. “Don't touch,” says a girl. “If one is missing, I can't sleep.”",
          "There is a lamp on every hook, and all of them have been polished. “Please don't touch them,” says a girl. “Each miner takes a lamp before going down. If a hook is empty, somebody is still in the mine, and then I can't sleep.”",
          "There's a lamp on every hook, and each one has been polished. “Don't touch, please,” says a girl without turning round. “If there's one missing I don't sleep.”"],
        goals: [
          { id: "night", text: "Ask about the lamps on the night of the accident", rule: "The player has asked about that night, or whether anybody took a lamp." },
          { id: "why", text: "Ask why the miners didn't go down", rule: "The player has asked why nobody took a lamp or why the miners didn't go down." },
          { id: "order", text: "Ask to see the order, or who sent it", rule: "The player has asked who sent the order, or if they can see it." },
        ],
        script: [
          { say: ["“What do you want to know?”", "“I'm Nell. I look after the lamps. What would you like to know?”",
          "“What was it you wanted to know?”"], options: {
            easy: [
              { text: "“Did anybody take a lamp on the night of the accident?”", ok: true, why: "“Did anybody take…?”: past simple for a finished night." },
              { text: "“Has anybody taken a lamp on the night of the accident?”", ok: false, why: "A finished time takes the past simple: “Did anybody take…?”" },
              { text: "“Did anybody took a lamp on the night of the accident?”", ok: false, why: "After “did”, the simple verb: “take”." }],
            mid: [
              { text: "“Had anybody taken a lamp before the lift fell?”", ok: true, why: "“Had” + participle: something that happened before another moment in the past." },
              { text: "“Had anybody took a lamp before the lift fell?”", ok: false, why: "After “had”, the participle: “taken”." },
              { text: "“Has anybody taken a lamp before the lift fell?”", ok: false, why: "The lift fell a month ago: “had taken”, before another past action." }],
            full: [
              { text: "“Were there any lamps out on the night it fell?”", ok: true, why: "A lamp that is “out” isn't on its hook. (Or it isn't burning. She understood.)" },
              { text: "“Were there any lamps outside on the night that it fell down it?”", ok: false, why: "“Out”, not “outside”, and only “it fell”." },
              { text: "“Was there any lamps out the night when fell?”", ok: false, why: "“Were there any lamps…”, and “the night it fell”." }] } },
          { say: ["“None. All twelve were here. I remember it, because it never happens.”", "“No, nobody. All twelve lamps were on their hooks that night. I remember it well, because it had never happened before.”",
          "“Not one. All twelve on their hooks. I remember thinking how nice it looked. It never happens.”"], options: {
            easy: [
              { text: "“Why didn't the miners go down?”", ok: true, why: "A negative question: “Why didn't” + subject + verb." },
              { text: "“Why the miners didn't go down?”", ok: false, why: "“Didn't” goes before the subject: “Why didn't the miners go down?”" },
              { text: "“Why didn't go down the miners?”", ok: false, why: "The subject goes after “didn't”: “Why didn't the miners go down?”" }],
            mid: [
              { text: "“Do you know why the miners didn't go down?”", ok: true, why: "After “do you know why”, normal word order: subject + “didn't” + verb." },
              { text: "“Do you know why didn't the miners go down?”", ok: false, why: "In an indirect question, normal word order: “why the miners didn't go down”." },
              { text: "“Do you know why the miners didn't went down?”", ok: false, why: "After “didn't”, the simple verb: “go”." }],
            full: [
              { text: "“What was the reason for that, do you know?”", ok: true, why: "“The reason for” something. And a soft ending." },
              { text: "“What was the reason of that, do you know?”", ok: false, why: "“The reason for” something." },
              { text: "“Which was the cause for that, do you know?”", ok: false, why: "“The cause of” or “the reason for”, and “what was”." }] } },
          { say: ["“I got an order: ‘Keep the lamps back, due to a safety check.’ I thought it was strange. They never do safety checks.”", "“That afternoon I received a written order. It said that all the lamps had to stay here because the lift was going to be checked. I thought it was strange, because nobody had ever checked it before.”",
          "“There was an order. ‘All the night miners' lamps to be kept back, owing to repairs on the lift.’ I did think it was odd. We'd never had one before.”"], options: {
            easy: [
              { text: "“Who sent it? Have you still got it?”", ok: true, why: "“Still”: it goes on. Two short questions, and both of them matter." },
              { text: "“Who did send it? Have you yet got it?”", ok: false, why: "“Who sent it?”, without “did”, and “still” for something that continues." },
              { text: "“Who sent it? Do you already have it?”", ok: false, why: "“¿Todavía lo tienes?” is “Have you still got it?”" }],
            mid: [
              { text: "“Who was it signed by? And have you kept it?”", ok: true, why: "A passive question: “Who was it signed by?”" },
              { text: "“Who was it signed? And have you kept it?”", ok: false, why: "“By” is missing: “Who was it signed by?”" },
              { text: "“Who did it signed by? And have you kept it?”", ok: false, why: "The passive needs “be”: “Who was it signed by?”" }],
            full: [
              { text: "“You didn't hang on to it, by any chance?”", ok: true, why: "“Hang on to” something: to keep it. And of course she did." },
              { text: "“You didn't hang it on, by any chance?”", ok: false, why: "“Hang on to it”: to keep it. If you “hang it”, it's on a hook." },
              { text: "“You didn't conserve it, by any chance?”", ok: false, why: "“Conservar” a paper is “keep” or “hang on to”." }] } },
        ],
        end: ["Nell opens a drawer where every paper is in order. “I keep everything,” she says. The order has a wax seal with a small crown. It is the seal of the steward. “Mr Paskell was very nice about it,” she says. “He brought it himself. His hands were dirty. I gave him a cloth.” You ask what kind of dirt. “Shiny,” she says. “Like metal.”",
          "Nell opens a drawer in which every paper is in perfect order. “I keep everything,” she says. At the bottom of the order there is a wax seal with a small crown: the seal of the steward. “Mr Paskell brought it himself,” she says. “He was very polite. His hands were dirty, so I gave him a cloth.” You ask her what kind of dirt it was. She thinks about it. “It was shiny,” she says. “Like metal dust.”",
          "Nell slides open a drawer in which every sheet lies perfectly straight. “I keep everything,” she says. It bears a wax seal with a little crown on it: the steward's. “He was ever so nice about it, Mr Paskell. Came down with it in person. His hands were filthy, so I lent him a cloth.” Filthy how, you ask. She thinks. “Sort of glittery,” she says."],
        fail: "“You've moved number seven,” says Nell. You haven't touched it. She puts it straight all the same, and she doesn't stop for some time." },
      { type: "fight", at: "crystal_choir", foes: [wisp], go: "Look for the Shaking Bell at the Crystal Choir", text: "The miners keep a bell here that rings by itself when the rock shakes, and an old man writes down how many times. In front of the bell there is a cloud, and the cloud has a face. It is firedamp, the gas that kills miners, and it has learnt to walk. It looks at your lamp the way that a cat looks at a bird.", won: "You close your lamp just in time, and the cloud goes out through a crack, hungry. In the light of the crystals you look for the right night in the old man's book." },
      { type: "read", at: "crystal_choir", title: "How hard did it fall?", prop: "ui_read", go: "Read the book of the Shaking Bell",
        text: [`THE RECORDS
The bell rings by itself when the rock shakes. A small shake: a few rings. A big shake: many rings. 12 May: the lift falls EMPTY, in a test. The bell rings 4 times.
3 June: the lift falls with a cart full of stones. The bell rings 9 times.
THE NIGHT OF THE ACCIDENT: the lift falls with the box. The bell rings 4 times.

A box with the pay for eight months, in coins, weighs as much as a cart full of stones.`,
        `In the middle of the crystals hangs the Shaking Bell. When the rock shakes, the bell rings by itself, and the harder the rock shakes, the more times it rings. An old miner always writes down the number:

“12 May. We let the lift fall as a test, with nothing inside. The bell rang four times.
3 June. Another test, with a cart full of stones inside the lift. It rang nine times.
The night of the accident. The lift fell with the box inside. It rang four times.”

You think about it. The pay of a hundred and sixty miners for eight months, all in coins, would be at least as heavy as a cart full of stones.`,
          `The Shaking Bell doesn't have opinions. When the rock shakes, it rings, and an old miner simply writes down how many times.

“12th May. Test drop, lift empty. Four.
3rd June. Test drop, with one cart of rock. Nine.
Night of the accident. Lift, with strongbox. Four.”

You do a sum on the back of your hand. Eight months' pay for a hundred and sixty people, in coin. That comes to a good deal more than a cart of rock.`],
        question: "What was in the box?",
        choices: [
          { text: "Nothing. The money was never in the lift.", ok: true, result: "Four is an empty lift. So he took the money, and he dropped an empty box, so that nobody would ever look for it. He even kept the miners at home, because he is a thief and not a murderer. He'll be in a hurry now. There is only one way out for a man with heavy luggage: the carts, at Seven-Way Junction." },
          { text: "The pay for eight months.", ok: false, result: "Then the bell would ring nine times, or more! Four is an EMPTY lift. So the money was never there: he dropped an empty box, so that nobody would ever look for it. He'll be in a hurry now. There is only one way out for a man with heavy luggage: the carts, at Seven-Way Junction." },
          { text: "Stones.", ok: false, result: "With stones the bell rings nine times. Four is an EMPTY lift. So the money was never there: he dropped an empty box, so that nobody would ever look for it. He'll be in a hurry now. There is only one way out for a man with heavy luggage: the carts, at Seven-Way Junction." },
        ] },
      { type: "choose", at: "cart_junction", save: "pay", go: "Find Lionel Paskell at Seven-Way Junction", npc: PASKELL,
        text: [`Lionel Paskell is sitting on two very heavy chests, waiting for a cart. When you say “four”, he goes white.

“The lord was never going to pay them,” he says. “The money came by mistake. I only corrected the mistake.” Nobody laughs. “Listen. I have something better than money: the maps of the whole mine. Every tunnel, every door. With them, you could go anywhere down here.

“Let me take that cart, with ONE chest, and they're yours. If you take me back up, they will kill me.”

They won't kill him. They will hold a meeting, which is slower.`,
        `Lionel Paskell is sitting on two very heavy chests, waiting for a cart. When you say the words “four times”, his face turns white.

“The lord was never going to pay them, you know,” he says. “He sent the money by mistake. I only corrected his mistake.” Even he doesn't seem to believe it. “Listen, I have something better than money: the maps of the whole mine, with every tunnel and every secret passage. You could go anywhere you liked.

“Let me leave on that cart with just one chest, and the maps are yours. If you take me back to the camp, they will kill me.”

They won't kill him, of course. They will hold a meeting, which takes longer.`,
          `Lionel Paskell is sitting on a pair of extremely heavy chests, waiting for a cart. You say the word “four”, and the colour goes out of his face.

“They were never going to be paid, you know,” he says. “It was sent in error. All I did was to correct the error.” It doesn't sound as good aloud as it must have done in his head. “Look here. I've something worth more than money. The lord's own maps. Every last tunnel, every door and passage. You could go wherever you liked.

“Let me get on that cart with one case, just the one, and they're yours. If you haul me back up there, they'll murder me.”

They won't, of course. They'll hold a meeting, which takes longer.`],
        question: "What do you do?",
        choices: [
          { id: "assembly", text: "Take him and both chests to the meeting.", result: "You put the chests on the table and explain it in five sentences: the file, the grease, the lamps, the seal, and the bell that rang four times. For once nobody shouts. Then a hundred and sixty people get in a line, and Nell reads out the names. Greta Fenwick is the first. “I'll have it in small coins,” she says. “I want to hear it.”", gift: { shards: 5 } },
          { id: "plans", text: "Take the maps, and let him go.", result: "The cart goes off with one man and one chest, and it gets smaller, and then there is only the sound. The maps are beautiful. When you open the second chest, it is full of silk gloves. At the meeting you explain what happened. They thank you for the truth, but the money has gone.", gift: { items: ["scroll", "potion"] } },
        ] },
    ],
    epilogueOn: "pay",
    epilogue: { assembly: "Everybody at Skarrow has been paid. For the first time in eight months, there is meat in the soup.", plans: "You know every tunnel in Skarrow by heart. But the miners still haven't been paid, and some of them don't look at you when you walk through the camp." },
    reward: { xp: 205, shards: 9, items: ["scroll", "amulet"], piece: "skar_ring", best: ["potion"] },
  },

  m10_4: {
    code: "M10-4", bestAt: 6, title: "The Silent Lord of Skarrow", kind: "The deepest tunnel", minutes: 15, after: ["m10_1", "m10_2", "m10_3"],
    about: "Something has taken the richest part of the mine. Find out what it is, and why.",
    intro: [`Hunter,

The people of Skarrow could start again tomorrow. They have picks and lamps. There is only one problem: they can't get to the crystal.

The best part of the mine is called the Queen Vein. Something lives there now. Six people have gone down to speak to it. Nobody has heard a fight. Nobody has heard anything at all, and none of them has come back.

The miners have a name for it: the Silent Lord. It has taken the best part of the mine, and it never says a word.

Go down in the lift, which has been repaired. Look for the marks of those who went before you. Learn all you can about sound. And don't ask only WHAT it is. Ask why it came.`,
      `Hunter,

The miners of Skarrow are ready to work again. They have their picks and their lamps. The only thing that they can't reach is the crystal.

The best crystal is in a cave called the Queen Vein, and something has moved in there. Six people have gone down to find out what it is. Nobody heard a fight. In fact, nobody heard anything at all, and none of the six has come back.

The miners call it the Silent Lord, because it has taken the best part of the mine and it never says a word.

Go down in the lift, which has been repaired. Look for anything that the six people left behind, and learn as much as you can about how the crystals react to sound. And when you find out what it is, don't stop there. Try to find out why it came.`,
          `Hunter,

By rights Skarrow ought to be back at work tomorrow. They've picks and they've lamps. The one thing they haven't got is the crystal, because they can't get at it.

The best of it lies in what they call the Queen Vein, and something has moved in. Six people have gone down to take the matter up with it. There were no sounds of a struggle. There were no sounds of any description, and not one of the six has come back.

They have a name for it, being miners: the Silent Lord. It helps itself to the lion's share, and it never says a word.

Take the lift, which I'm assured has been mended. Look for whatever the others left behind them, and find out everything you can about how sound behaves down there. And when you've worked out what it is, don't stop. Ask what brought it there.`],
    steps: [
      { type: "read", at: "headframe", title: "The new notice in the lift", prop: "ui_read", go: "Go down in the lift at the Crooked Headframe",
        text: [`There is a new notice in the lift:

“Hold on to the rail, so that you don't fall.
Don't jump. Otherwise the brake will close, and you'll be here all night.
If you hear a noise, it is normal. If you hear NOTHING, pull the red rope, because that isn't normal at all.”

You go down. The chain sings, the wheels scream, the floor shakes. Then, at four hundred metres, all of it stops. The lift is still moving. You can't hear it.`,
        `There is a new notice in the lift:

“Hold on to the rail, so that you don't fall. Don't jump, otherwise the brake will close and you will be stuck here for hours. It is normal to hear loud noises on the way down. However, if you hear nothing at all, pull the red rope immediately, because that isn't normal.”

The lift goes down. The chain sings, the wheels scream and the floor shakes. Then, after four hundred metres, all the noise suddenly stops. You can see that the walls are still moving, but you can't hear anything.`,
          `There's a new notice up in the lift:

“Hold the rail, so as not to fall. There is to be no jumping, otherwise the brake engages and somebody has to be sent for. Noises of any kind are perfectly normal. Should there be none, pull the red rope, since that is not.”

Down it goes, singing, screeching and rattling. At four hundred metres, from one moment to the next, all of that stops. The walls are still sliding past. You just can't hear them any more.`],
        question: "What do you do?",
        choices: [
          { text: "Pull the red rope.", ok: true, result: "If you hear nothing, it isn't normal. The lift stops one metre above a floor of new crystal, as sharp as a thousand knives, which hadn't been there yesterday. You climb out along the wall. The sound comes back slowly, like water into a glass. The marks begin in the Webbed Stope." },
          { text: "Jump, to make a noise.", ok: false, result: "“Don't jump, OTHERWISE…” The brake closes, and it takes you two hours to open it. It does save your life: under the lift there is a floor of new crystal, as sharp as a thousand knives. You climb out along the wall. The marks begin in the Webbed Stope." },
          { text: "Nothing: noises are normal.", ok: false, result: "Noises are normal. NO noise isn't! You pull the red rope at the last second, one metre above a floor of new crystal, as sharp as a thousand knives. You climb out along the wall. The marks begin in the Webbed Stope." },
        ] },
      { type: "read", at: "webbed_stope", flag: "marks", title: "The marks of the six", prop: "mural", go: "Look for marks in the Webbed Stope",
        text: [`Behind the webs somebody has written on the rock with a nail. There are six different hands:

“When it hits the floor, crystal comes up everywhere, except where the rock is RED. We don't know why.”
“Red rock has a mark: two lines and a circle. A cross means that somebody was wrong.”
“It has no eyes. It finds us because of the noise.”
“We're going to hold our breath.”

The last line is short: “She heard our hearts.”`,
        `Behind the webs, somebody has scratched some messages on the rock with a nail. You can see six different kinds of handwriting:

“When it hits the floor, crystal comes up everywhere, except where the rock is red. We don't know why.”
“We have marked the red rock with two lines and a circle. A cross means that one of us made a mistake.”
“It has no eyes. It knows where we are because it can hear us.”
“We're going to try holding our breath.”

The last message is shorter than the others: “She can hear our hearts.”`,
          `Pull the webs aside, and there's writing on the rock, scratched with a nail, in six different hands:

“It stamps, and the crystal comes up through the floor, all over, except where the rock's red. Don't ask us why.”
“We've been marking the red bits. Two lines and a circle. If you see a cross, that's where one of us guessed wrong.”
“No eyes. It goes by sound, which is how it always knows where we are.”
“Going to try holding our breath.”

The last is shorter than the others. “She can hear our hearts.”`],
        question: "Where should you stand when it hits the floor?",
        choices: [
          { text: "On the two lines and the circle.", ok: true, result: "Red rock: the crystal doesn't grow there. You find one near the wall and stand on it, and you practise finding it with your eyes closed. “She,” you think. The last one wrote “she”. How did he know? Next, the crystals themselves." },
          { text: "On a cross.", ok: false, result: "A cross means that somebody was WRONG. You draw it on your hand, so that you remember, and then you aren't sure if you have drawn the cross or the circle. You can come back and read it again. “She,” wrote the last one. How did he know? Next, the crystals themselves." },
          { text: "Anywhere, if you hold your breath.", ok: false, result: "They tried that. She heard their hearts. It is the red rock that is safe, with two lines and a circle, but your lamp has gone out, and you haven't seen them well. You can come back and read them again. Next, the crystals themselves." },
        ] },
      { type: "read", at: "crystal_choir", flag: "note", title: "What crystals like", npc: { name: "Bersa Quoyle, the smith", sprite: "npc_bersa" }, go: "Learn about the crystals at the Crystal Choir",
        text: [`Bersa Quoyle is sitting among the crystals with a flute and a notebook.

“I've tried everything,” she whispers. “Listen:
A HIGH note: they grow. Therefore, no whistling.
A LOUD note: they grow faster.
A LOW, QUIET note, held for a long time: they turn to sand!

“It's as if it calmed them down. My mother used to do that with me, when I couldn't sleep.” She stops. “That's funny,” she says. “Why would a crystal need that?”`,
        `Bersa Quoyle is sitting among the crystals with a small flute and a notebook.

“I've tried everything,” she whispers. “If I play a high note, the crystals grow. If I play a loud one, they grow even faster. But if I play a low note, very softly, and hold it for a long time… look.” She does it, and the crystal next to her turns into sand.

“It seems to calm them down,” she says. “My mother used to sing to me like that when I couldn't sleep.” Then she stops. “That's strange,” she says. “Why would that work on a crystal?”`,
          `Bersa Quoyle is sitting in the middle of the ring with a tin whistle and a notebook.

“I've been through the lot,” she whispers. “High notes set them off. Loud ones are worse. But you get right down low, and keep it soft, and just hold it, and look.” She does. The crystal beside her sighs, and falls into a heap of sand.

“It seems to soothe them,” she says. “My mum used to do me one just like it, when I couldn't get off to sleep.” She stops, with the whistle halfway to her mouth. “That's a funny thought,” she says. “What's it doing working on a crystal?”`],
        question: "How do you make the crystals soft?",
        choices: [
          { text: "You hum one low note, quietly, for a long time.", ok: true, result: "You try it. It is a bit embarrassing. The crystal in front of you turns to sand and runs over your boots. It is a lullaby, you think. It isn't a weapon at all. You keep it in your throat, and you go on, to the pumps." },
          { text: "You whistle.", ok: false, result: "High notes make them GROW. It takes Bersa a quarter of an hour to get you out. “Low!” she whispers. “And quiet!” You can come back and practise. Now, to the pumps." },
          { text: "You shout at them.", ok: false, result: "Loud notes make them grow FASTER. It takes Bersa a quarter of an hour to get you out. “Low!” she whispers. “And quiet!” You can come back and practise. Now, to the pumps." },
        ] },
      { type: "fight", at: "flooded_pumps", foes: [slime], go: "Clear the way at the Flooded Pumps", text: "The passage to the deepest part is full of something. It is brown and shiny, it is made of mud and metal, and it is slowly eating a wheelbarrow. You notice that it is trying to do it without making any noise. Everything down here is afraid of the same thing.", won: "It goes down the drain with a sigh, and the wheelbarrow falls over. You catch it before it touches the floor. Nobody breathes. In front of you there is a green light." },
      { type: "choose", at: "main_lode", go: "Look into the Queen Vein", title: "The quietest place in the mine", prop: "shrine",
        text: [`You hold your boots in your hand. The cave is green and very beautiful. You can't hear the Thumper here, or the water, or your own steps.

She is in the middle. She is white, and as big as a house. A spider, without eyes. Her body is green crystal, and there are helmets in it. You count them: six.

You don't move. But something on her front leg turns, very slowly, until it points at your chest.

Now you see the rest. She has closed every hole in the walls with silk, layer on layer, like somebody who puts cushions against a door. She isn't keeping people out. She is keeping something out that they bring with them.`,
        `You walk in without your boots, so as not to make any noise. The whole cave shines with green light, and it is more beautiful than you expected. You can't hear the Thumper from here, or the water, or even your own steps.

Then you see her in the middle of the cave: a white spider without eyes, as big as a house. Her body is covered in green crystal, and there are helmets stuck in it. You count six.

You don't move. Even so, one of her front legs turns slowly until it is pointing at your heart.

Then you notice the walls. She has filled every hole with silk, in the same way that you would put a blanket against a door to keep out the cold. She isn't trying to keep people out. She is trying to keep out something that they bring with them.`,
          `You go in barefoot, with your boots in your hand. The cave is green from floor to roof, and lovelier than you'd expected. You can't hear the Thumper from here, or the water, or yourself.

She's in the middle of it. White, eyeless, as big as a house: a spider. Her body is one great lump of green crystal, and there are helmets embedded in it. There are six.

You're not moving a muscle. Even so, something at the end of one long front leg comes slowly round, until it's pointing at your heart.

And then you notice the walls. Every crack has been stopped up with silk, layer upon layer of it, the way you'd push a blanket up against a door. It isn't meant to keep people out. It's to keep out something that they bring with them.`],
        question: "You have found the Silent Lord. What now?",
        choices: [
          { text: "Hum the low note, and walk out backwards.", result: "The leg stays in the air. It moves a little, to the left and to the right. You would swear that she is listening. You hum all the way to the pumps, and you don't stop until you are in the lift. Get ready, and come back when you feel strong enough." },
          { text: "Leave something soft on the floor, and go.", result: "You take off your scarf and put it down. When you look back, she has already picked it up, and she is pushing it carefully into a crack in the wall. Get ready, and come back when you feel strong enough." },
        ] },
    ],
    reward: { xp: 285, shards: 14, items: ["potion", "aegis"], piece: "skar_maul", best: ["amulet"] },
  },

  // Solo toca cuando la última misión ha dejado algo pendiente en la veta.
  m10_5: {
    code: "M10-X", hunt: true, title: "Back to the Queen Vein", kind: "Boss hunt", minutes: 15, after: ["m10_4"], bestAt: 9,
    about: "Go back to the Queen Vein and get the mine back.",
    intro: [`Hunter,

A hundred and sixty people are sitting at the Picket Camp with clean picks. They can't work because of what lives in the Queen Vein. You have seen it, and you came back, which makes you the only expert.

There is nothing to find out this time. Go from the camp to the Queen Vein, and go in when you are ready.

If something was missing the last time, you can still look for it on the way. When you arrive, you will see a list of what helps you and what you don't have.

Take potions. Good luck, and tread softly.`,
      `Hunter,

A hundred and sixty miners are waiting at their camp with clean picks. They can't work because of the creature that lives in the Queen Vein. You are the only person who has seen it and come back, so nobody knows more about it than you do.

This time there is nothing to investigate. Walk from the camp to the Queen Vein, and go in when you feel ready.

If there was something that you didn't manage to do last time, you can still do it on the way. When you arrive, you will see a list of the things that will help you and the things that you are missing.

Take some potions with you. Good luck, and walk quietly.`,
          `Hunter,

There are a hundred and sixty people at the Picket Camp with nothing to do but polish their picks, and all owing to what's living in the Queen Vein. You've seen it and come back, which I'm afraid makes you the leading authority.

There's nothing left to find out. Make your way from the camp to the Queen Vein, and go in when you feel ready.

If there was anything you had to do without last time, it's still out there and worth a detour. When you arrive you'll see a list of what you have on your side and what you're missing.

Take potions. Good luck, and tread softly.`],
    steps: [{ type: "lair", at: "main_lode", go: "Go to the Queen Vein and get the mine back" }],
    reward: { xp: 250, shards: 13, items: ["potion", "amulet"] },
  },
};

// Sucesos de los puntos de la mina. Acertar da el premio; fallar cuesta algo de vida.
export const SKAR_EVENTS = [
  { title: "The canary", npc: "npc_nell", prize: { shards: 3 },
    text: ["A miner is looking at a cage. “The bird has stopped singing,” he says. “Is it the gas? Or is it because he doesn't like my singing?” The bird is standing up, and it has its back to him.",
      "A miner is looking at a small bird in a cage. In a mine, a bird that stops singing is a bad sign: there may be poisonous gas. “He has stopped singing,” says the miner. “Either there is gas, or he doesn't like my singing.” The bird looks perfectly healthy, and it has turned its back on him.",
          "A miner is peering anxiously into a birdcage. “He's gone quiet on me,” he says. “It could be gas. Or it could be my singing.” The bird's on its feet, looks in excellent health, and has turned its back on him."],
    question: "What do you think?",
    choices: [{ text: "“It's because of your singing.”", ok: true, result: "He stops, and the bird turns round and sings like an angel. The miner isn't offended. “Better that than gas,” he says, and he gives you three shards." },
      { text: "“It's due to the gas! Run!”", ok: false, result: "Everybody runs. You run into a cart. The bird watches you, without much sympathy." },
      { text: "“He's asleep.”", ok: false, result: "“Standing up?” says the miner. He sings louder, to wake him. A stone falls from the roof, onto you." }] },
  { title: "The stone dwarf", prop: "gold", prize: { items: ["potion"] },
    text: ["There is an old stone dwarf that sells potions. You put a coin in its hand, and a potion comes out of its mouth. A note says: “It takes your coin, but nothing comes out, because it is stuck. Therefore hit it on the LEFT.”",
      "A stone dwarf is standing next to the rails with one hand open. It was made long ago to sell potions: you put a coin in its hand, and a potion comes out of its mouth. Somebody has left a note: “It takes your money but gives you nothing, because something is stuck. Hit it on the LEFT side. Not on the right! We are still sorry about Osbert.”",
          "It's an ancient stone dwarf, carved to swallow coins and spit out potions, with a note round its neck: “Takes your money and gives you nothing, owing to a blockage. A thump on the left generally does it. Not the right. We're still sorry about Osbert.”"],
    question: "What do you do?",
    choices: [{ text: "Hit it on the left.", ok: true, result: "Something rolls about inside it for a long time, and then a potion falls out of its mouth into your hand." },
      { text: "Hit it on the right.", ok: false, result: "Its stone fist comes down on your foot. Now you know what happened to Osbert." },
      { text: "Put in another coin.", ok: false, result: "It takes that one too. You wait. While you wait, a drop of something hot falls on your neck." }] },
  { title: "A question of tea", npc: "npc_greta", prize: { items: ["scroll"] },
    text: ["Two miners can't agree. “We're late because we stopped for tea!” says one. “We stopped for tea because we were late!” says the other. They want you to decide.",
      "Two miners have been arguing for an hour. “We were late because we had stopped for tea!” says one. “No, we stopped for tea because we were already late!” says the other. They want you to decide who is right.",
          "Two miners have reached deadlock. “We were late because we'd stopped for tea!” says one. “We only stopped for tea because we were late already!” says the other. They'd like a ruling."],
    question: "What do you decide?",
    choices: [{ text: "“You're both right. Is there any tea left?”", ok: true, result: "There is. You all sit down. As a result they are now very late, and one of them reads you a scroll that he had in his boot, and then gives it to you." },
      { text: "“You're both wrong.”", ok: false, result: "They have never agreed about anything before. They agree about you." },
      { text: "“Tea is forbidden in the mine.”", ok: false, result: "It gets very quiet. Somebody puts down a cup. You leave quickly, but not quickly enough." }] },
  { title: "The warning sign", prop: "grave_sign", prize: { shards: 3 },
    text: ["A sign says: “DANGER. The left path is closed due to falling rocks. The right path is closed due to falling miners.” There is also a small door in the middle, with a sign: “TOILET”.",
      "There are two tunnels, and a sign between them: “DANGER. The left tunnel is closed because rocks are falling. The right tunnel is closed because miners are falling.” In the middle there is also a small door with another sign: “TOILET”.",
          "“Left tunnel closed, owing to falling rock,” reads the sign. “Right tunnel closed, owing to falling miners.” Between the two there's a small door that says “Toilet”."],
    question: "Which way do you go?",
    choices: [{ text: "Through the toilet.", ok: true, result: "It has a back door. Somebody has left three shards next to the soap, for whoever cleans it. You clean it." },
      { text: "Left.", ok: false, result: "It is an honest sign." },
      { text: "Right.", ok: false, result: "“Look ouuuut!” says a voice from above. He is quite soft, for a miner. He isn't soft enough." }] },
];
