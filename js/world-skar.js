// Zona 10: The Unpaid Depths of Skarrow (sin DOM). El formato está explicado en world-data.js.
// Un texto puede ser una frase o dos versiones: [fácil (A1-B1), completa (B2-C2)]. Las opciones escritas de las charlas también: { easy, full }.

const ILA = {
  name: "Ila Trench, behind the crystal", sprite: "npc_ila",
  persona: "The leader of a shift of eleven miners. For two days they have been closed inside Refuge Nine, because green crystals have grown over the door. She speaks through a brass tube. Calm, precise, very thirsty. The crystals grow because of noise. Inside there are two pillars of crystal: the left one hums when somebody talks, the right one is silent. When they touched the left one, the roof cracked; so the left pillar holds the roof. There is a twelfth person with them, Digby Oddly, one of the runaway miners. His leg is broken, and some of the shift don't want to carry him because he left the union. She does. She answers exactly what she is asked, and she always describes what she sees or hears, not what it means.",
};
const BERSA = {
  name: "Bersa Quoyle, engineer", sprite: "npc_bersa",
  persona: "The union's engineer, with burnt eyebrows and one good glove. Somebody has turned on the old rock crusher, the Thumper. Each blow makes the crystals grow, and the tunnels close. But the same engine also moves the pumps, and without the pumps the lower part of the mine would fill with water. So nobody can simply turn it off. She has the manual, but three pages are missing: the runaway miners in the Wildcat Den have them. She explains things as causes and effects. She answers exactly what she is asked.",
};
const RAFE = {
  name: "Rafe Sole, King of Nobody's Shift", sprite: "boss_sole",
  persona: "The leader of the runaway miners. Iron crown, big voice, more tired than he shows. His people left the union because nobody had paid them for eight months. They turned on the Thumper because its blows open new rock, so they don't have to dig. He didn't know that it makes the crystals grow and closes the tunnels; when he hears that eleven miners were trapped as a result, he goes quiet. He has the three missing pages of the manual. He would exchange them for a promise: that his people can come back to the camp without being punished. He answers exactly what he is asked.",
};
const NELL = {
  name: "Nell, lamp keeper", sprite: "npc_nell",
  persona: "She looks after the lamps in the Lamp House. Every miner who goes down takes a numbered lamp; an empty hook means a person underground. Young, careful, proud of her board. On the night when the lift fell, all twelve lamps of the night shift were on their hooks: nobody was going down. A written order had arrived in the afternoon with the stamp of the inspector's office, telling her to keep the lamps back because of a safety check. She thought it was strange, because the inspector never does safety checks. She kept the order. She answers exactly what she is asked.",
};
const PASKELL = { name: "Lionel Paskell, inspector", sprite: "npc_paskell" };

// ---------------------------------------------------------------- semijefes y boss
export const SOLE = { name: "Rafe Sole, King of Nobody's Shift", sprite: "boss_sole", trait: "tough" };
export const OVERTIME = { name: "The Overtime Engine", sprite: "boss_overtime", trait: "armoured" };
const SHAREHOLDER = {
  name: "The Silent Shareholder", sprite: "boss_shareholder", hp: 425, atk: 30,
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
  intro: "A mine that the company left eight months ago without paying anybody. Its green crystals grow because of noise, so every blow in one tunnel closes another. Something has taken the richest part, and now nobody can work, and nobody can get paid.",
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
    flooded_pumps: { name: "The Flooded Pumps", icon: "well", x: 83.3, y: 25, daily: true, foes: [slime, cuelebre], text: "A pool, a lot of pipes and nineteen valves. A sign says which one you mustn't touch. The sign has fallen off." },
    crusher_hall: { name: "Thumper Hall", icon: "gate_forge", x: 83.3, y: 10.5, daily: true, foes: [troll, kobold], text: "The hall of the great rock crusher. The whole mine shakes each time it beats, and so do your teeth.",
      later: [["thump", "break", "The hall of the great rock crusher. It is broken, and it is so quiet that you can hear the water pumps, worked by hand, complaining."], ["thump", "slow", "The hall of the great rock crusher. It beats once an hour now. People use it as a clock."]] },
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
    { ...SOLE, at: "wildcat_den", text: "A big man with an iron crown is sitting on a box of dynamite. “I am the King of Nobody's Shift,” he says. “If you want to go through my house, you pay. Or you fight. Since nobody down here has any money, it is usually the second one.” You can go back the way you came, or you can discuss the price." },
    { ...OVERTIME, at: "crusher_hall", unless: ["thump", "break"], text: "Next to the Thumper there is a man made of iron plates, with a fire in his chest. The company built him to guard the machine, and then forgot to tell him that they were leaving. As a result, he has worked eight months without a break, and he is not in a good mood. You can close the door again, quietly." },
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

“So what do we do?” whispers Ila Trench, behind you. The whole union is there, holding its boots in its hands.`,
      `She goes down a leg at a time, and even that is done without a sound.

In the warmest corner of the cave, behind where she'd been standing, there's something under a white silk blanket. You lift the edge of it. Eggs: forty or so, small, green, faintly glowing. One of them stirs.

All at once the whole map falls into place. The Thumper had brought down the cave where she used to live, and so she'd gone looking for the one spot in the mine where you couldn't hear it. This was the one.

The crystal never interested her. She just wanted people to keep it down. The children were asleep.

“So what now?” whispers Ila Trench at your shoulder. The entire union has come down after you, carrying its boots.`],
      question: "What do you say to them?",
      choices: [
        { id: "seal", text: "“Close this corner, and work in the rest. Quietly.”", result: "They vote. It takes nine hours, but in the end every hand goes up. They build a wall with a small door in it, and on the door there is a sign: “SILENCE. NIGHT SHIFT ASLEEP.” They earn a third less. In spring the spiders stop attacking people. In summer, somebody finds a cart that they had lost, back on its rails, and polished.", gift: { shards: 8, items: ["amulet"] } },
        { id: "mine", text: "“It's your mine. Take all of it.”", result: "Eight months of wages are paid in a single week. There is a party, and there is meat in the soup. The eggs go up in the lift, in a box with straw in it, and nobody is quite sure where to put them. The Picket Camp starts a new meeting about it. The prices go up on Monday.", gift: { shards: 15 } },
      ] },
  },
};

export const SKAR_QUESTS = {
  m10_1: {
    code: "M10-1", bestAt: 5, title: "Knock Twice for Alive", kind: "Rescue", minutes: 14,
    about: "Eleven miners are closed in a safe room, behind a wall of crystal. Get them out without a noise.",
    intro: [`Hunter,

There is a mine called Skarrow. The company left it eight months ago, and it owed everybody money. The miners stayed. They had nowhere else to go.

The crystals in that mine are strange. They grow because of noise. If somebody shouts in one tunnel, another tunnel closes.

Two days ago Ila Trench went down with ten more people. There was a loud noise, nobody knows from where, and the crystals grew over the door of their safe room. They are alive: they knock on the pipe. Two knocks means “alive”.

You must get them out. But you can't use a hammer, and you can't shout. You will have to listen, and to think about what causes what.

Hurry, but hurry quietly.`,
      `Hunter,

The company that owned the mine at Skarrow walked out eight months ago, owing everybody eight months' wages. The miners stayed on, for want of anywhere better to go.

It's an odd sort of mine. The crystals in it feed on noise. Drop a hammer in one tunnel, and as a result another one closes up.

Two days ago Ila Trench took a shift of ten down with her. There was a tremendous bang, whose cause nobody has been able to explain, and by the time the dust had settled there was a yard of crystal across the door of their refuge. They're alive, because they knock on the pipe. Twice means alive. There have been two knocks every hour, and lately they've been getting fainter.

You'll need to get them out, and without a hammer. Listen, work out what leads to what, and for heaven's sake don't sneeze.`],
    steps: [
      { type: "read", at: "picket_camp", title: "The accident report", prop: "ui_read", go: "Read the accident report at the Picket Camp",
        text: [`REPORT. The lift has been broken since last month. Because of that, Trench's shift went down by the ladders in the Whistling Shaft.
At ten there was a very loud noise. As a result, the crystals grew in all the tunnels near Refuge Nine.
The shift ran into the refuge, so nobody was crushed.
The rescue team used hammers. Therefore the crystals grew again, twice as thick.

At the bottom somebody has written: “PLEASE STOP HELPING.”`,
        `“The lift being still out of order, Trench's shift went down by the ladders in the Whistling Shaft. At about ten there was an extremely loud noise, cause unknown, owing to which the crystal closed off every tunnel around Refuge Nine. The shift had got inside in time, so there were no injuries.

A rescue party was sent with sledgehammers. The crystal is consequently now twice as thick.”

Across the bottom, in pencil and in a different hand, somebody has added: “Would people please stop helping.”`],
        question: "Why is the crystal so thick now?",
        choices: [
          { text: "Because the rescue team made a lot of noise.", ok: true, result: "Noise makes it grow, so hammers are the worst idea in the world. You take off your boots, and you tie them round your neck. The ladders are in the Whistling Shaft." },
          { text: "Because the lift was broken.", ok: false, result: "Because of the lift, they went down by the ladders. The crystal grew because of the HAMMERS: noise makes it grow. You take off your boots, and you tie them round your neck. The ladders are in the Whistling Shaft." },
          { text: "Because the shift ran.", ok: false, result: "They ran because the crystal was already growing. It got twice as thick due to the HAMMERS: noise makes it grow. You take off your boots, and you tie them round your neck. The ladders are in the Whistling Shaft." },
        ] },
      { type: "fight", at: "air_shaft", foes: [knocker], go: "Climb down the Whistling Shaft", text: "Knock, knock. It comes from inside the wall. The old miners say that a little man lives in the rock, and that he knocks before a tunnel falls, to warn you. He comes out now, with a hammer that is bigger than he is. He is very angry: somebody has been knocking without permission.", won: "“Two knocks is MINE,” says the little man, and he goes back into the wall. You find a rope, a water bottle and a glove at the bottom. The glove has “TRENCH” on it. Refuge Nine is behind the junction." },
      { type: "talk", at: "refuge_nine", npc: ILA, go: "Speak to Ila Trench through the tube at Refuge Nine",
        scene: "In front of Refuge Nine, closed by green crystal. A brass tube goes through the wall. Ila Trench describes what she can see and hear inside, and the player has to work out which crystal pillar can be moved safely.",
        open: ["You knock twice on the pipe. A long silence. Then a quiet voice comes out of the tube: “If you've got a hammer, go home.”",
          "You knock twice on the pipe. There's a long silence, and then a voice comes out of the tube, hoarse and extremely calm. “If that's another hammer,” it says, “you can turn round and take it home.”"],
        goals: [
          { id: "how", text: "Ask how they are", rule: "The player has asked how they are, how many they are, or if anybody is hurt." },
          { id: "see", text: "Ask what the crystals inside are like", rule: "The player has asked what she can see or hear, or about the crystals or pillars inside." },
          { id: "cause", text: "Work out which pillar is safe to touch", rule: "The player has said or asked which pillar holds the roof, or proposed touching the right one and not the left one." },
        ],
        script: [
          { say: ["“No hammer? Good. I'm Ila. Speak quietly.”", "“No hammer. Well, that's progress. Ila Trench. Keep your voice down, would you?”"], options: {
            easy: [
              { text: "“Is anybody hurt?”", ok: true, why: "“Anybody” in a question, and “hurt” as an adjective." },
              { text: "“Is anybody hurted?”", ok: false, why: "“Hurt” never changes: “Is anybody hurt?”" },
              { text: "“Has anybody hurt?”", ok: false, why: "It is a state: “Is anybody hurt?”, with “be”." }],
            full: [
              { text: "“How are you all holding up?”", ok: true, why: "“Hold up”: to stay strong in a bad moment." },
              { text: "“How are you all holding on up?”", ok: false, why: "“Hold up” or “hold on”, not both." },
              { text: "“How do you all resist?”", ok: false, why: "“Resistir” here is “hold up” or “cope”: “How are you holding up?”" }] } },
          { say: ["“We are twelve now, not eleven. We found Digby, with a broken leg. We have no water, so please be quick.”", "“There's twelve of us, not eleven. We picked up a lad called Digby with a broken leg. We ran out of water this morning, so I'd be glad if you didn't hang about.”"], options: {
            easy: [
              { text: "“What can you see in there?”", ok: true, why: "“Can” + “see”: the normal way to ask with the senses." },
              { text: "“What are you seeing in there?”", ok: false, why: "“See” isn't normally used with -ing: “What can you see?”" },
              { text: "“What can you to see in there?”", ok: false, why: "After “can”, no “to”: “What can you see?”" }],
            full: [
              { text: "“Talk me through what you've got in front of you.”", ok: true, why: "“Talk somebody through” something: explain it step by step." },
              { text: "“Speak me through what you've got in front of you.”", ok: false, why: "The phrase is “talk me through”." },
              { text: "“Explain me what you've got in front of you.”", ok: false, why: "“Explain” something “to” somebody: “Explain to me what…”" }] } },
          { say: ["“Two big crystals, from the floor to the roof. The left one makes a sound when we talk. The right one is silent. We touched the left one yesterday, and the roof broke a little.”", "“Two pillars, floor to roof. The one on the left hums whenever anybody speaks. The one on the right doesn't do a thing. We gave the left one a bit of a push yesterday, and a crack ran right across the roof.”"], options: {
            easy: [
              { text: "“Then the left one holds the roof. So push the right one!”", ok: true, why: "“So” for the result. The one that works makes the noise." },
              { text: "“Then the left one holds the roof. Because push the right one!”", ok: false, why: "“Because” gives a cause. For a result: “So push the right one!”" },
              { text: "“Then the right one holds the roof. So push the left one!”", ok: false, why: "The grammar is perfect, but they would all be dead: the roof broke when they touched the LEFT one." }],
            full: [
              { text: "“Then it's the left one that's holding the roof up, so go for the right.”", ok: true, why: "“It's the left one that…”: the important part goes first. And “hold up”." },
              { text: "“Then it's the left one which holding the roof up, so go for the right.”", ok: false, why: "A verb is missing: “that's holding the roof up”." },
              { text: "“Then is the left one what holds the roof up, for that go for the right.”", ok: false, why: "“It's the left one that holds the roof up, so…”" }] } },
        ],
        end: ["There is a whisper, and somebody counts to three. You hear a long, soft crack, like ice in a glass. Then a hand comes through the crystal, and then a whole person, and then eleven more. “You listen well,” says Ila Trench. “That's rare, up there.”",
          "You hear whispering, and somebody counting to three. There's a long, soft crack, like ice in a warm drink. A hand comes through, then the rest of its owner, and then eleven others. “You listen,” says Ila Trench, blinking at your lamp. “You'd be surprised how few people do.”"],
        fail: "“I don't follow you,” whispers the tube. Somewhere above you there is a small, unpleasant crack. “Quietly. Once more.”" },
      { type: "choose", at: "refuge_nine", save: "shift", go: "Choose the way out", npc: ILA,
        text: [`They are all out, and nobody can walk very well. Digby Oddly's face is grey.

“There are carts at the junction,” says Ila. “It would take ten minutes. But carts are noisy. The crystals would grow, and we don't know what would hear us.

“Or we carry him, up the ladders, without a sound. It would take four hours. He'd have to hold on, and some of my people don't want to carry him. He left the union, you see.”

Digby Oddly looks at the floor. “I'd have done the same,” he says.`,
        `That's all of them, though there's hardly one who can walk in a straight line, and Digby Oddly's face is the colour of putty.

“There are carts at the junction,” says Ila. “Ten minutes and we'd be out. They make a noise like the end of the world, mind. The crystal'd be up behind us, and I couldn't tell you what else might come and have a look.

“Or else we carry him. Up the ladders, and not a sound. Call it four hours. He'd need to hold on, and I've got people who'd rather not take a turn. He walked out on the union, you see.”

Digby Oddly studies the floor. “I'd feel the same,” he says.`],
        question: "How do you take them out?",
        choices: [
          { id: "carts", text: "By cart. He won't last four hours.", result: "You put them all in three carts, and you let go of the brake. It is the loudest thing that you have ever heard. Behind you the tunnel shuts like a mouth." },
          { id: "walk", text: "On foot, in silence. And everybody takes a turn.", result: "“You heard,” says Ila Trench. Nobody moves. Then an old man, who hasn't spoken to a runaway for eight months, takes off his gloves and gets hold of one corner of the blanket." },
        ] },
      { at: "cart_junction", on: "shift", by: {
        carts: { type: "fight", foes: [earth], go: "Get the carts through Seven-Way Junction", text: "The carts come into the junction like thunder. Because of the noise, the floor wakes up. It stands up between the rails, with a rock for each hand, and it doesn't look like something that enjoys trains.", won: "It falls back into stones. Four minutes later you are in the open air. The doctor looks at Digby Oddly's leg, and then at the clock. “One more hour,” she says, “and I couldn't have done anything.”" },
        walk: { type: "read", title: "Four hours", prop: "lantern_out", go: "Walk out through Seven-Way Junction",
          text: [`You have been walking for three hours. Nobody has said one word. In the junction Digby's face is white, and he looks as if he wants to let go.

You can't speak aloud. But Ila has a piece of chalk, and she gives it to you. There is space for one line on the wall. He is looking at you.`,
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
    epilogue: { carts: "Twelve people are drinking soup at the Picket Camp. Digby Oddly has both his legs. A new tunnel has closed because of the noise, and nobody has said a word to you about it.", walk: "Twelve people are drinking soup at the Picket Camp. An old man is explaining to Digby Oddly why he is a traitor, and giving him his bread." },
    reward: { xp: 165, shards: 7, items: ["potion", "scroll"], piece: "skar_helm", best: ["aegis"] },
  },

  m10_2: {
    code: "M10-2", bestAt: 6, title: "A Spanner in the Thumper", kind: "Sabotage", minutes: 15,
    about: "An old machine is making the crystals grow. Stop it, but not too well.",
    intro: [`Hunter,

In the mine of Skarrow there is a machine as big as a church. It breaks rock. The miners call it the Thumper. It has been turned off for eight months.

A few days ago somebody turned it on. It beats, day and night. Because of the noise, the crystals grow, and one tunnel after another is closing.

So, turn it off? It isn't so easy. The same engine moves the water pumps. If the engine stops, the lower part of the mine will fill with water.

The engineer, Bersa Quoyle, has a manual. Well, she has most of a manual. Speak to her first. After that, do things in the right order, because in that machine everything causes something else.`,
      `Hunter,

At the bottom of the mine at Skarrow there's a rock crusher the size of a small cathedral. It's known as the Thumper, and for eight months it hadn't thumped.

It does now. Somebody has got it going, and it's been pounding away night and day ever since. The crystals down there feed on noise, so they're having the time of their lives, and the tunnels are closing up one after another.

You might suppose that the answer was to switch it off. Unfortunately the same engine drives the pumps, and without the pumps the lower levels would be under water by the weekend.

The union's engineer, Bersa Quoyle, has a manual, or at any rate a good part of one. Talk to her. And from then on take things in the proper order. Everything in that machine is there because of something else.`],
    steps: [
      { type: "talk", at: "picket_camp", npc: BERSA, go: "Speak to Bersa Quoyle at the Picket Camp",
        scene: "At a table covered in tools in the miners' camp. The engineer Bersa Quoyle explains the problem with the Thumper: its noise makes the crystals grow, but its engine also moves the pumps. The player asks about causes and consequences.",
        open: ["BOOM. The soup jumps in the plates. “That,” says Bersa Quoyle, “is the problem.” She has a book with a hole in the middle. “This is the other problem.”",
          "BOOM. The soup leaps in its bowls. “There's your problem,” says Bersa Quoyle. She holds up a manual with a conspicuous gap in the middle of it. “And there's your other problem.”"],
        goals: [
          { id: "why", text: "Ask why the noise is dangerous", rule: "The player has asked why the noise is a problem or what it causes." },
          { id: "off", text: "Ask what would happen if you turned it off", rule: "The player has asked why they can't turn it off or what would happen if they did." },
          { id: "pages", text: "Ask about the missing pages", rule: "The player has asked where the missing pages are or who has them." },
        ],
        script: [
          { say: ["“Every beat costs us a tunnel.”", "“That's another tunnel gone, I shouldn't wonder.”"], options: {
            easy: [
              { text: "“Why does the noise close the tunnels?”", ok: true, why: "“Why does” + subject + verb." },
              { text: "“Why the noise closes the tunnels?”", ok: false, why: "The question needs “does”: “Why does the noise close…?”" },
              { text: "“Why does the noise closes the tunnels?”", ok: false, why: "After “does”, no -s: “close”." }],
            full: [
              { text: "“How come a bit of noise closes a tunnel?”", ok: true, why: "“How come” + normal word order: “why”, but in slippers." },
              { text: "“How come does a bit of noise close a tunnel?”", ok: false, why: "After “how come”, normal word order: no “does”." },
              { text: "“How is it come that a bit of noise closes a tunnel?”", ok: false, why: "Just “How come a bit of noise closes a tunnel?”" }] } },
          { say: ["“The crystals eat it. More noise, more crystal. So we must stop it. But we can't turn it off.”", "“They live on it, the crystals. The more noise, the more crystal. So it's got to stop. Only we can't just go and turn it off.”"], options: {
            easy: [
              { text: "“What would happen if we turned it off?”", ok: true, why: "“Would” + “if” + past: you are only imagining it." },
              { text: "“What would happen if we would turn it off?”", ok: false, why: "After “if”, past: “if we turned it off”." },
              { text: "“What would happen if we turned off it?”", ok: false, why: "With “it”, the pronoun goes in the middle: “turned it off”." }],
            full: [
              { text: "“Because of the pumps, I take it?”", ok: true, why: "“Because of” + noun. And “I take it”: I suppose." },
              { text: "“Because the pumps, I take it?”", ok: false, why: "Before a noun, “because of”: “because of the pumps”." },
              { text: "“Due of the pumps, I take it?”", ok: false, why: "“Due to” or “because of”." }] } },
          { say: ["“Then the pumps would stop too, and the water would come up. The manual explains the right order. But three pages are missing!”", "“Same engine. No Thumper, no pumps, and we'd all be swimming. There's a way to separate them, and it's in the manual, on three pages which aren't in the manual.”"], options: {
            easy: [
              { text: "“Who has got them?”", ok: true, why: "“Who” is the subject. And it goes with a singular verb." },
              { text: "“Who have got them?”", ok: false, why: "“Who” takes a singular verb: “Who has got them?”" },
              { text: "“Who has got it?”", ok: false, why: "Three pages: “them”, not “it”." }],
            full: [
              { text: "“You wouldn't have any idea who might have walked off with them?”", ok: true, why: "“Walk off with” something: to take it, as if by accident." },
              { text: "“You wouldn't have any idea who might walked off with them?”", ok: false, why: "For the past: “might have walked off with”." },
              { text: "“You wouldn't have any idea of who could has walked with them?”", ok: false, why: "“Who could have walked off with them”: “have” after a modal, and “off”." }] } },
        ],
        end: ["“The runaways,” says Bersa. BOOM. “In the Wildcat Den. I'd bet my good glove that they turned it on, too. Speak to Rafe Sole. He thinks that he's a king, so be polite. But be quick, because of—” BOOM. “Because of that.”",
          "“The runaways,” says Bersa. BOOM. “Over in the Wildcat Den. It was them that set it going too, or I'll eat my good glove. You want Rafe Sole. He's under the impression that he's a king, so be nice. But don't be all day about it, on account of—” BOOM. “On account of that.”"],
        fail: "BOOM. “WHAT?” shouts Bersa Quoyle. She takes a piece of cheese out of one ear. “Say it again!”" },
      { type: "talk", at: "wildcat_den", npc: RAFE, go: "Speak to Rafe Sole in the Wildcat Den",
        scene: "In the wooden house of the runaway miners. The player needs the three missing pages of the Thumper's manual. Rafe Sole's people turned the machine on, because the shaking opens new rock. He doesn't know that it closes tunnels and traps people.",
        open: ["Behind a wall of planks thirty people are sitting on boxes. They look hungry. “You are speaking to a king,” says a man with an iron crown. “Speak.”",
          "Behind the barricade some thirty people are sitting about on crates. They have the look of having missed a few meals. “You have the honour of addressing a king,” says a man in an iron crown. “Make it good.”"],
        goals: [
          { id: "why", text: "Ask why they turned the machine on", rule: "The player has asked why they turned on the Thumper or what they use it for." },
          { id: "effect", text: "Explain what the noise has caused", rule: "The player has explained that the noise makes crystals grow, closes tunnels, or trapped miners." },
          { id: "deal", text: "Offer him something for the pages", rule: "The player has offered something in exchange for the pages, for example to speak to the union so that they can come back." },
        ],
        script: [
          { say: ["“Well? A king has things to do.”", "“Well? I haven't got all day. I have, but I'd rather you didn't know that.”"], options: {
            easy: [
              { text: "“Why did you turn on the Thumper?”", ok: true, why: "“Turn on” a machine. With a noun, it can go like this." },
              { text: "“Why did you open the Thumper?”", ok: false, why: "You “turn on” a machine. You “open” a door." },
              { text: "“Why you turned on the Thumper?”", ok: false, why: "The question needs “did”: “Why did you turn on…?”" }],
            full: [
              { text: "“What made you start up the Thumper, Your Majesty?”", ok: true, why: "“Make” somebody do something, without “to”. And he liked the last bit." },
              { text: "“What made you to start up the Thumper, Your Majesty?”", ok: false, why: "“Make” + person + verb without “to”." },
              { text: "“What did you make start up the Thumper, Your Majesty?”", ok: false, why: "“What” is the subject: “What made you start up…?”" }] } },
          { say: ["“It shakes the rock, and the crystals fall out by themselves. We don't have to dig. We're hungry, you know.”", "“It shakes the stuff loose. Saves us digging for it. You try digging on one potato a day.”"], options: {
            easy: [
              { text: "“But the tunnels close because of the noise. Eleven people were trapped!”", ok: true, why: "“Because of” + noun. And now he knows." },
              { text: "“But the tunnels close because the noise. Eleven people were trapped!”", ok: false, why: "Before a noun, “because of”: “because of the noise”." },
              { text: "“But the tunnels close for the noise. Eleven people were trapped!”", ok: false, why: "For a cause, “because of the noise”." }],
            full: [
              { text: "“It also shuts the tunnels, which is how eleven people came to be trapped.”", ok: true, why: "“Which is how… came to be”: cause and effect, without pointing a finger." },
              { text: "“It also shuts the tunnels, what is how eleven people came to be trapped.”", ok: false, why: "After a comma, for the whole idea, “which”, never “what”." },
              { text: "“It also shuts the tunnels, that's because eleven people were trapped.”", ok: false, why: "That turns it round: “that's why eleven people were trapped”." }] } },
          { say: ["He takes off his crown. “Trapped,” he says. “Whose shift?” You tell him. He doesn't say anything for a while.", "The crown comes off. “Trapped,” he says. “Whose shift was it?” You tell him. It's some time before he says anything. “I taught her to use a drill,” he says."], options: {
            easy: [
              { text: "“Give me the pages, and I'll speak to the union so that you can go back.”", ok: true, why: "“So that” + “can”: a purpose. An offer that he can accept." },
              { text: "“Give me the pages, and I'll speak to the union for that you can go back.”", ok: false, why: "“Para que” is “so that”." },
              { text: "“Give me the pages, otherwise you can go back.”", ok: false, why: "“Otherwise” means “if not”. That isn't an offer, it's a mystery." }],
            full: [
              { text: "“Let me have the pages, and I'll see to it that nobody's punished for coming back.”", ok: true, why: "“See to it that…”: make sure that something happens. “Punished for” + -ing." },
              { text: "“Let me to have the pages, and I'll see that nobody's punished to come back.”", ok: false, why: "“Let me have”, without “to”, and “punished for coming back”." },
              { text: "“Leave me the pages, and I'll look that nobody is punished by coming back.”", ok: false, why: "“Let me have”, “I'll see to it that”, and “punished for coming back”." }] } },
        ],
        end: ["Rafe Sole gives you three greasy pages. “We used them to light the stove,” he says. “We were on page two.” He keeps the crown in his hand. “Tell them that we'd like to come home,” he says, quite quietly. “Tell them that I said ‘please’. Don't tell them that I was sitting on dynamite.”",
          "Rafe Sole hands you three greasy sheets of paper. “We've been lighting the stove with that,” he says. “You were just in time.” He hasn't put the crown back on. “You can tell them we'd like to come home,” he says, not very loudly. “You can tell them I said please. I'd leave out the bit about the dynamite.”"],
        fail: "“The audience is over,” says Rafe Sole. Thirty people get up from thirty boxes. You decide that it is." },
      { type: "read", at: "flooded_pumps", title: "Page 41", prop: "ui_read", go: "Set the valves at the Flooded Pumps",
        text: [`Page 41 of the manual:

“The pumps and the hammer get their steam from the same pipe. To separate them:
1. Open the BLUE valve, so that the pumps have their own steam.
2. Then close the RED valve. The hammer will slow down as a result.
WARNING: if you close the red one first, the pumps will stop. Consequently the water will rise, and you will need a boat.
Never touch the yellow one. We don't know why. The person who knew touched it.”`,
        `Page forty-one, and only slightly fried:

“Pumps and hammer draw their steam from one and the same pipe. Should you wish to separate them, begin with the blue valve, which when opened gives the pumps a supply of their own. Only then may the red be closed, as a result of which the hammer will gradually lose power. Closing the red first will starve the pumps. The water will consequently rise, and the reader is advised to have a boat.

The yellow valve is not to be touched, owing to an incident.”`],
        question: "What do you do?",
        choices: [
          { text: "Open the blue one, then close the red one.", ok: true, result: "The blue wheel turns, and the pumps sing by themselves. Then the red one. BOOM, says the Thumper. Then… boom. And then a very long pause. You haven't touched the yellow one. You are a bit proud of that. Now you can go into the hall." },
          { text: "Close the red one, then open the blue one.", ok: false, result: "The pumps cough and stop, and the water is up to your knees before you find the blue wheel. It goes down again, very slowly. BOOM, says the Thumper. Then… boom. And then a very long pause. Now you can go into the hall, with wet socks." },
          { text: "Turn the yellow one, only a little.", ok: false, result: "There is an incident. When you can see again, you open the blue one and close the red one, as it says in the book. BOOM, says the Thumper. Then… boom. And then a very long pause. Now you can go into the hall. Your eyebrows will grow again." },
        ] },
      { type: "choose", at: "crusher_hall", save: "thump", go: "Go into Thumper Hall", title: "The Thumper", prop: "gate_forge",
        text: [`The Thumper stands in the middle of the hall, as big as a church, and it breathes. Without its steam it beats only from time to time.

In front of you there is a big iron pin. If you pull it out, the hammer will fall and break, and it will never beat again. The crystals will stop growing. But the union will have no machine, so they will have to do everything by hand, and earn less.

You could also leave it as it is, and set it to one beat an hour. The crystals would still grow, a little. But there would be work, and wages.

Behind the machine, something with a fire in its chest is asleep, standing up.`,
        `The Thumper fills the hall from floor to roof, and it's breathing. Starved of steam, it only stirs every now and again.

Right in front of you is an iron pin as thick as your arm. Pull that, and the hammer drops, cracks, and never beats again. No more noise, so no more crystal. No more machine either, mind you, so the union would be back to picks and shovels, and a good deal poorer.

Alternatively you could leave the pin alone and set it to one stroke an hour. The crystal would go on growing, though no faster than your fingernails, and there'd be wages.

Behind the thing, on its feet and sound asleep, is somebody made of iron with a fire in his chest.`],
        question: "What do you do?",
        choices: [
          { id: "slow", text: "Set it to one beat an hour.", result: "You turn the wheel, tooth by tooth, until the needle points to ONE. BOOM. You wait. A whole hour goes past, and you hear water, and wind, and somebody laughing three tunnels away. BOOM. The iron man opens one eye, looks at the needle, and goes back to sleep. He has waited eight months for a break.", gift: { items: ["aegis"] } },
          { id: "break", text: "Pull out the pin.", result: "It takes both your hands and one foot. The hammer falls, and it is the last noise that it will ever make, and the biggest. In the silence afterwards, somebody made of iron says: “WHO IS RESPONSIBLE FOR THIS?”" },
        ] },
      { at: "crusher_hall", on: "thump", by: {
        slow: { skip: true },
        break: { type: "fight", elite: OVERTIME, go: "Answer to the Overtime Engine", text: "The company built him to look after the machine. There isn't a machine any more, therefore he has only you to look after. His jaws are in his chest, and they are made for stones.",
          won: "The fire in his chest gets smaller. “Shift… over?” he asks. “Yes,” you say. “Your shift is over.” He sits down against the broken hammer, and you have never seen anybody look so relieved. In the camp the soup is quite still in the plates.",
          flee: { text: "“There's a second hammer! Let's mend it together!”", set: { thump: "slow" }, result: "He stops with his fist over your head. “MEND,” he says. The fire goes from white to orange. It takes you both all night. The new hammer is smaller, and it can only beat once an hour, but he listens to it with his head on one side, like a father." } },
      } },
    ],
    epilogueOn: "thump",
    epilogue: { slow: "Skarrow has work again, and a clock that nobody can ignore. Thirty people came home this morning, with their hats in their hands. There was soup.", break: "Skarrow is quiet for the first time in a hundred years. People keep waking up at night, because of nothing. Thirty people came home this morning, and there were enough picks for everybody." },
    reward: { xp: 185, shards: 8, items: ["potion", "aegis"], piece: "skar_bracers", best: ["scroll"] },
  },

  m10_3: {
    code: "M10-3", bestAt: 6, title: "The Cable Did Not Snap", kind: "Mystery", minutes: 15,
    about: "The mine's lift fell in the night, and two people are accused. Find out what really happened.",
    intro: [`Hunter,

A month ago, in the middle of the night, the lift of the Skarrow mine fell five hundred metres. By luck there was nobody in it.

But there was a box in it, people say, and in the box there was the pay for eight months. Now it is under a mountain of broken iron, and nobody can get it out.

Half of the union thinks that it was Greta Fenwick, who works with explosives. The other half thinks that it was Lionel Paskell, the company's inspector, because he is the company's inspector.

They are going to vote on it tonight. It is a bad way to find out the truth.

Look at the cable, at the lamps and at the numbers. Things fall for a reason.`,
      `Hunter,

Around a month ago, at some godless hour of the morning, the lift at Skarrow dropped five hundred metres down its own shaft. By great good luck there was nobody aboard.

What there was, so I'm told, was a strongbox containing eight months' wages, which had arrived that very evening. It's now lying under a hill of scrap iron, where nobody can reach it.

The union has split straight down the middle. One half is sure that it was Greta Fenwick, since she's the one with the dynamite. The other half is equally sure that it was Lionel Paskell, the company inspector, chiefly because he's the company inspector.

They propose to settle the matter tonight, by a show of hands. I'd rather that somebody went and looked. Start with the cable, then the lamps, then the figures. When a thing falls down there's generally a reason.`],
    steps: [
      { type: "read", at: "picket_camp", title: "What people say", npc: { name: "Greta Fenwick, blaster", sprite: "npc_greta" }, go: "Hear both sides at the Picket Camp",
        text: [`“It was Fenwick! She has dynamite!”
“It was Paskell! He has a tie!”

Greta Fenwick is sitting alone, with her arms crossed. “Listen,” she says. “If I had used dynamite, everybody would have HEARD it. Did you hear anything before the fall? No. And I was on the night shift. I should have been IN that lift.

“They told us at the last minute that we weren't going down. I still don't know why.”`,
        `The debate, such as it is, consists of one side shouting that Fenwick has dynamite, and the other side shouting that Paskell has a tie.

Greta Fenwick is sitting a little apart with her arms folded. “I'll say this once,” she says. “Had I blown that cable, you'd have heard it in the next valley. Did anybody hear a bang before it fell? They did not. What's more, I was on nights. By rights I'd have been in the wretched thing.

“They stood us down at the last minute. I never did find out what for.”`],
        question: "Which question is the most useful now?",
        choices: [
          { text: "“Who told the night shift not to go down?”", ok: true, result: "Because somebody knew. If the lift was going to fall, somebody wanted it to be empty. That isn't a person who hates miners. It is a person who wants a box to disappear. First, the cable." },
          { text: "“Who doesn't like Greta Fenwick?”", ok: false, result: "About half of the camp. That doesn't help. But somebody told the night shift not to go down, so somebody KNEW, and wanted the lift to be empty. That is what you should follow. First, the cable." },
          { text: "“Where do you buy a tie like that?”", ok: false, result: "Nobody knows. But somebody told the night shift not to go down, so somebody KNEW, and wanted the lift to be empty. That is what you should follow. First, the cable." },
        ] },
      { type: "read", at: "headframe", title: "The end of the cable", prop: "ui_match", go: "Look at the cable at the Crooked Headframe",
        text: [`The end of the cable is still hanging from the wheel. You compare it with a drawing in the safety book:

IF A CABLE BREAKS because of weight: the ends are long, thin and all different.
IF IT IS BLOWN UP: the ends are black.
IF IT IS CUT with a file: the ends are flat and shiny.

This one is flat and shiny. On the shiny part there is fresh grease. The grease book says that the cable is greased every evening at eight.`,
        `The stump of the cable is still dangling from the wheel. There's a safety handbook chained to the wall, and you find the page.

“A cable which has parted under load will show long, ragged strands of unequal length. Damage due to explosives leaves the ends blackened. Where a file has been used, the ends will be flat and bright.”

This one's flat and bright. But there's a smear of new grease across the bright part, and according to the logbook they grease it every evening, at eight o'clock sharp.`],
        question: "What does the cable tell you?",
        choices: [
          { text: "Somebody cut it with a file, before eight o'clock that evening.", ok: true, result: "The grease is ON the cut, so the cut was there first. It wasn't an accident, and it wasn't dynamite. Somebody left only a few threads, so that it would break later, in the night. You take a photograph with your memory. Next, the Lamp House." },
          { text: "It broke because the box was too heavy.", ok: false, result: "Then the ends would be long and thin. They are flat and shiny: somebody cut it with a file. And there is grease ON the cut, so it was done before eight o'clock. It was made to break later, in the night. Next, the Lamp House." },
          { text: "Greta Fenwick blew it up.", ok: false, result: "Then the ends would be black. They are flat and shiny: somebody cut it with a file. And there is grease ON the cut, so it was done before eight o'clock. It was made to break later, in the night. Next, the Lamp House." },
        ] },
      { type: "talk", at: "lamp_house", npc: NELL, go: "Speak to Nell at the Lamp House",
        scene: "In the Lamp House, in front of a board with numbered lamps. The night shift didn't go down on the night when the lift fell. The player asks Nell, the lamp keeper, why.",
        open: ["There is a lamp on every hook, and all of them are clean. “Don't touch,” says a girl. “If one is missing, I can't sleep.”",
          "There's a lamp on every hook, and each one has been polished. “Don't touch, please,” says a girl without turning round. “If there's one missing I don't sleep.”"],
        goals: [
          { id: "night", text: "Ask about the lamps on the night of the accident", rule: "The player has asked about that night, or whether anybody took a lamp." },
          { id: "why", text: "Ask why the shift didn't go down", rule: "The player has asked why nobody took a lamp or why the shift was cancelled." },
          { id: "order", text: "Ask to see the order, or who sent it", rule: "The player has asked who sent the order, or if they can see it." },
        ],
        script: [
          { say: ["“What do you want to know?”", "“What was it you wanted to know?”"], options: {
            easy: [
              { text: "“Did anybody take a lamp on the night of the accident?”", ok: true, why: "“Did anybody take…?”: past simple for a finished night." },
              { text: "“Has anybody taken a lamp on the night of the accident?”", ok: false, why: "A finished time takes the past simple: “Did anybody take…?”" },
              { text: "“Did anybody took a lamp on the night of the accident?”", ok: false, why: "After “did”, the simple verb: “take”." }],
            full: [
              { text: "“Were there any lamps out on the night it fell?”", ok: true, why: "A lamp that is “out” isn't on its hook. (Or it isn't burning. She understood.)" },
              { text: "“Were there any lamps outside on the night that it fell down it?”", ok: false, why: "“Out”, not “outside”, and only “it fell”." },
              { text: "“Was there any lamps out the night when fell?”", ok: false, why: "“Were there any lamps…”, and “the night it fell”." }] } },
          { say: ["“None. All twelve were here. I remember it, because it never happens.”", "“Not one. All twelve on their hooks. I remember thinking how nice it looked. It never happens.”"], options: {
            easy: [
              { text: "“Why didn't the shift go down?”", ok: true, why: "A negative question: “Why didn't” + subject + verb." },
              { text: "“Why the shift didn't go down?”", ok: false, why: "“Didn't” goes before the subject: “Why didn't the shift go down?”" },
              { text: "“Why didn't go down the shift?”", ok: false, why: "The subject goes after “didn't”: “Why didn't the shift go down?”" }],
            full: [
              { text: "“What was the reason for that, do you know?”", ok: true, why: "“The reason for” something. And a soft ending." },
              { text: "“What was the reason of that, do you know?”", ok: false, why: "“The reason for” something." },
              { text: "“Which was the cause for that, do you know?”", ok: false, why: "“The cause of” or “the reason for”, and “what was”." }] } },
          { say: ["“I got an order: ‘Keep the lamps back, due to a safety check.’ I thought it was strange. They never do safety checks.”", "“There was an order. ‘All night-shift lamps to be kept back, owing to a safety inspection.’ I did think it was odd. We'd never had one before.”"], options: {
            easy: [
              { text: "“Who sent it? Have you still got it?”", ok: true, why: "“Still”: it goes on. Two short questions, and both of them matter." },
              { text: "“Who did send it? Have you yet got it?”", ok: false, why: "“Who sent it?”, without “did”, and “still” for something that continues." },
              { text: "“Who sent it? Do you already have it?”", ok: false, why: "“¿Todavía lo tienes?” is “Have you still got it?”" }],
            full: [
              { text: "“You didn't hang on to it, by any chance?”", ok: true, why: "“Hang on to” something: to keep it. And of course she did." },
              { text: "“You didn't hang it on, by any chance?”", ok: false, why: "“Hang on to it”: to keep it. If you “hang it”, it's on a hook." },
              { text: "“You didn't conserve it, by any chance?”", ok: false, why: "“Conservar” a paper is “keep” or “hang on to”." }] } },
        ],
        end: ["Nell opens a drawer where every paper is in order. “I keep everything,” she says. The order has a stamp: a small crown, and under it, “OFFICE OF THE INSPECTOR”. “Mr Paskell was very nice about it,” she says. “He brought it himself. His hands were dirty. I gave him a cloth.” You ask what kind of dirt. “Shiny,” she says. “Like metal.”",
          "Nell slides open a drawer in which every sheet lies perfectly straight. “I keep everything,” she says. It bears a stamp: a little crown, and beneath it, “Office of the Inspector”. “He was ever so nice about it, Mr Paskell. Came down with it in person. His hands were filthy, so I lent him a cloth.” Filthy how, you ask. She thinks. “Sort of glittery,” she says."],
        fail: "“You've moved number seven,” says Nell. You haven't touched it. She puts it straight all the same, and she doesn't stop for some time." },
      { type: "fight", at: "crystal_choir", foes: [wisp], go: "Look for the earthquake records at the Crystal Choir", text: "The miners keep a machine here that writes down every shake. In front of it there is a cloud, and the cloud has a face. It is firedamp, the gas that kills miners, and it has learnt to walk. It looks at your lamp the way that a cat looks at a bird.", won: "You close your lamp just in time, and the cloud goes out through a crack, hungry. In the light of the crystals you look for the right night in the records." },
      { type: "read", at: "crystal_choir", title: "How hard did it fall?", prop: "ui_read", go: "Read the records",
        text: [`THE RECORDS
12 May: the lift falls EMPTY, in a test. Shake: 4.
3 June: the lift falls with a cart full of stones. Shake: 9.
THE NIGHT OF THE ACCIDENT: the lift falls with the box. Shake: 4.

A box with the pay for eight months, in coins, weighs as much as a cart full of stones.`,
        `The needle doesn't have opinions. It simply writes everything down.

“12th May. Test drop, lift empty. Four.
3rd June. Test drop, with one cart of rock. Nine.
Night of the accident. Lift, with strongbox. Four.”

You do a sum on the back of your hand. Eight months' pay for a hundred and sixty people, in coin. That comes to a good deal more than a cart of rock.`],
        question: "What was in the box?",
        choices: [
          { text: "Nothing. The money was never in the lift.", ok: true, result: "Four is an empty lift. So he took the money, and he dropped an empty box, so that nobody would ever look for it. He even kept the shift upstairs, because he is a thief and not a murderer. He'll be in a hurry now. There is only one way out for a man with heavy luggage: the carts, at Seven-Way Junction." },
          { text: "The pay for eight months.", ok: false, result: "Then the needle would say nine, or more! Four is an EMPTY lift. So the money was never there: he dropped an empty box, so that nobody would ever look for it. He'll be in a hurry now. There is only one way out for a man with heavy luggage: the carts, at Seven-Way Junction." },
          { text: "Stones.", ok: false, result: "With stones the needle says nine. Four is an EMPTY lift. So the money was never there: he dropped an empty box, so that nobody would ever look for it. He'll be in a hurry now. There is only one way out for a man with heavy luggage: the carts, at Seven-Way Junction." },
        ] },
      { type: "choose", at: "cart_junction", save: "pay", go: "Find Lionel Paskell at Seven-Way Junction", npc: PASKELL,
        text: [`Lionel Paskell is sitting on two very heavy suitcases, waiting for a cart. When you say “four”, he goes white.

“The company was never going to pay them,” he says. “The money came by mistake. I only corrected the mistake.” Nobody laughs. “Listen. I have something better than money: the plans of the whole mine. Every tunnel, every pump. With them, you could go anywhere down here.

“Let me take that cart, with ONE suitcase, and they're yours. If you take me back up, they will kill me.”

They won't kill him. They will hold a meeting, which is slower.`,
        `Lionel Paskell is sitting on a pair of extremely heavy suitcases, waiting for a cart. You say the word “four”, and the colour goes out of his face.

“They were never going to be paid, you know,” he says. “It was sent in error. All I did was to correct the error.” It doesn't sound as good aloud as it must have done in his head. “Look here. I've something worth more than money. The company's plans. Every last tunnel, every pump and passage. You could go wherever you liked.

“Let me get on that cart with one case, just the one, and they're yours. If you haul me back up there, they'll murder me.”

They won't, of course. They'll hold a meeting, which takes longer.`],
        question: "What do you do?",
        choices: [
          { id: "assembly", text: "Take him and both suitcases to the meeting.", result: "You put the suitcases on the table and explain it in five sentences: the file, the grease, the lamps, the stamp, and the number four. For once nobody shouts. Then a hundred and sixty people get in a line, and Nell reads out the names. Greta Fenwick is the first. “I'll have it in small coins,” she says. “I want to hear it.”", gift: { shards: 5 } },
          { id: "plans", text: "Take the plans, and let him go.", result: "The cart goes off with one man and one suitcase, and it gets smaller, and then there is only the sound. The plans are beautiful. The second suitcase, when you open it, is full of ties. At the meeting you explain what happened. They thank you for the truth. Then they go back to the soup.", gift: { items: ["scroll", "potion"] } },
        ] },
    ],
    epilogueOn: "pay",
    epilogue: { assembly: "Everybody at Skarrow has been paid. The meeting has voted, by a hundred and sixty to none, to end the meeting. Nobody knows what to do with their evenings.", plans: "You know every tunnel in Skarrow by heart. When you walk through the camp, people nod at you, and count something on their fingers." },
    reward: { xp: 205, shards: 9, items: ["scroll", "amulet"], piece: "skar_ring", best: ["potion"] },
  },

  m10_4: {
    code: "M10-4", bestAt: 6, title: "Hostile Takeover", kind: "The deepest tunnel", minutes: 15, after: ["m10_1", "m10_2", "m10_3"],
    about: "Something has taken the richest part of the mine. Find out what it is, and why.",
    intro: [`Hunter,

The people of Skarrow could start again tomorrow. They have picks, lamps and a clock. There is only one problem: they can't get to the crystal.

The best part of the mine is called the Queen Vein. Something lives there now. Six people have gone down to speak to it. Nobody has heard a fight. Nobody has heard anything at all, and none of them has come back.

The miners have a name for it: the Silent Shareholder. It takes most of the profit, and it never says a word.

Go down in the lift, which has been repaired. Look for the marks of those who went before you. Learn all you can about sound. And don't ask only WHAT it is. Ask why it came.`,
      `Hunter,

By rights Skarrow ought to be back at work tomorrow. They've picks, they've lamps, and they've got a clock. The one thing they haven't got is the crystal, because they can't get at it.

The best of it lies in what they call the Queen Vein, and something has moved in. Six people have gone down to take the matter up with it. There were no sounds of a struggle. There were no sounds of any description, and not one of the six has come back.

They have a name for it, being miners: the Silent Shareholder. It helps itself to the lion's share, and it never says a word.

Take the lift, which I'm assured has been mended. Look for whatever the others left behind them, and find out everything you can about how sound behaves down there. And when you've worked out what it is, don't stop. Ask what brought it there.`],
    steps: [
      { type: "read", at: "headframe", title: "The new notice in the lift", prop: "ui_read", go: "Go down in the lift at the Crooked Headframe",
        text: [`There is a new notice in the lift:

“Hold on to the rail, so that you don't fall.
Don't jump. Otherwise the brake will close, and you'll be here all night.
If you hear a noise, it is normal. If you hear NOTHING, press the red button, because that isn't normal at all.”

You go down. The cable sings, the wheels scream, the floor shakes. Then, at four hundred metres, all of it stops. The lift is still moving. You can't hear it.`,
        `There's a new notice up in the lift:

“Passengers will hold the rail, so as not to fall. There is to be no jumping, otherwise the brake engages and somebody has to be sent for. Noises of any kind are perfectly normal. Should there be none, press the red button, since that is not.”

Down it goes, singing, screeching and rattling. At four hundred metres, from one moment to the next, all of that stops. The walls are still sliding past. You just can't hear them any more.`],
        question: "What do you do?",
        choices: [
          { text: "Press the red button.", ok: true, result: "If you hear nothing, it isn't normal. The lift stops one metre above a floor of new crystal, as sharp as a thousand knives, which hadn't been there yesterday. You climb out along the wall. The sound comes back slowly, like water into a glass. The marks begin in the Webbed Stope." },
          { text: "Jump, to make a noise.", ok: false, result: "“Don't jump, OTHERWISE…” The brake closes, and it takes you two hours to open it. It does save your life: under the lift there is a floor of new crystal, as sharp as a thousand knives. You climb out along the wall. The marks begin in the Webbed Stope." },
          { text: "Nothing: noises are normal.", ok: false, result: "Noises are normal. NO noise isn't! You press the red button at the last second, one metre above a floor of new crystal, as sharp as a thousand knives. You climb out along the wall. The marks begin in the Webbed Stope." },
        ] },
      { type: "read", at: "webbed_stope", flag: "marks", title: "The marks of the six", prop: "mural", go: "Look for marks in the Webbed Stope",
        text: [`Behind the webs somebody has written on the rock with a nail. There are six different hands:

“When it hits the floor, crystal comes up everywhere, except where the rock is RED. We don't know why.”
“Red rock has a mark: two lines and a circle. A cross means that somebody was wrong.”
“It has no eyes. It finds us because of the noise.”
“We're going to hold our breath.”

The last line is short: “She heard our hearts.”`,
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
      { type: "read", at: "crystal_choir", flag: "note", title: "What crystals like", npc: { name: "Bersa Quoyle, engineer", sprite: "npc_bersa" }, go: "Learn about the crystals at the Crystal Choir",
        text: [`Bersa Quoyle is sitting among the crystals with a flute and a notebook.

“I've tried everything,” she whispers. “Listen:
A HIGH note: they grow. Therefore, no whistling.
A LOUD note: they grow faster.
A LOW, QUIET note, held for a long time: they turn to sand!

“It's as if it calmed them down. My mother used to do that with me, when I couldn't sleep.” She stops. “That's funny,” she says. “Why would a crystal need that?”`,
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
        `You go in barefoot, with your boots in your hand. The cave is green from floor to roof, and lovelier than you'd expected. You can't hear the Thumper from here, or the water, or yourself.

She's in the middle of it. White, eyeless, as big as a house: a spider. Her body is one great lump of green crystal, and there are helmets embedded in it. There are six.

You're not moving a muscle. Even so, something at the end of one long front leg comes slowly round, until it's pointing at your heart.

And then you notice the walls. Every crack has been stopped up with silk, layer upon layer of it, the way you'd push a blanket up against a door. It isn't meant to keep people out. It's to keep out something that they bring with them.`],
        question: "You have found the Silent Shareholder. What now?",
        choices: [
          { text: "Hum the low note, and walk out backwards.", result: "The leg stays in the air. It moves a little, to the left and to the right. You would swear that she is listening. You hum all the way to the pumps, and you don't stop until you are in the lift. Get ready, and come back when you feel strong enough." },
          { text: "Leave something soft on the floor, and go.", result: "You take off your scarf and put it down. When you look back, she has already picked it up, and she is pushing it carefully into a crack in the wall. Get ready, and come back when you feel strong enough." },
        ] },
    ],
    reward: { xp: 285, shards: 14, items: ["potion", "aegis"], piece: "skar_maul", best: ["amulet"] },
  },

  // Solo toca cuando la última misión ha dejado algo pendiente en la veta.
  m10_5: {
    code: "M10-X", hunt: true, title: "Any Other Business", kind: "Boss hunt", minutes: 15, after: ["m10_4"], bestAt: 9,
    about: "Go back to the Queen Vein and get the mine back.",
    intro: [`Hunter,

A hundred and sixty people are sitting at the Picket Camp with clean picks. They can't work because of what lives in the Queen Vein. You have seen it, and you came back, which makes you the only expert.

There is nothing to find out this time. Go from the camp to the Queen Vein, and go in when you are ready.

If something was missing the last time, you can still look for it on the way. When you arrive, you will see a list of what helps you and what you don't have.

Take potions. Good luck, and tread softly.`,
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
      "A miner is peering anxiously into a birdcage. “He's gone quiet on me,” he says. “It could be gas. Or it could be my singing.” The bird's on its feet, looks in excellent health, and has turned its back on him."],
    question: "What do you think?",
    choices: [{ text: "“It's because of your singing.”", ok: true, result: "He stops, and the bird turns round and sings like an angel. The miner isn't offended. “Better that than gas,” he says, and he gives you three shards." },
      { text: "“It's due to the gas! Run!”", ok: false, result: "Everybody runs. You run into a cart. The bird watches you, without much sympathy." },
      { text: "“He's asleep.”", ok: false, result: "“Standing up?” says the miner. He sings louder, to wake him. A stone falls from the roof, onto you." }] },
  { title: "The vending cart", prop: "gold", prize: { items: ["potion"] },
    text: ["There is an old machine that sells potions. A note says: “It takes your coin, but nothing comes out, because it is stuck. Therefore hit it on the LEFT.”",
      "It's an ancient potion dispenser, with a note taped to it: “Takes your money and gives you nothing, owing to a fault. A thump on the left generally does it. Not the right. We're still sorry about Kevin.”"],
    question: "What do you do?",
    choices: [{ text: "Hit it on the left.", ok: true, result: "It thinks. Something rolls about inside it for a long time, and then a potion falls into your hand. It is even cold." },
      { text: "Hit it on the right.", ok: false, result: "Now you know what happened to the last person." },
      { text: "Put in another coin.", ok: false, result: "It takes it, and it hums happily. You wait. While you wait, a drop of something hot falls on your neck." }] },
  { title: "A union matter", npc: "npc_greta", prize: { items: ["scroll"] },
    text: ["Two miners can't agree. “We're late because we stopped for tea!” says one. “We stopped for tea because we were late!” says the other. They want you to decide.",
      "Two miners have reached deadlock. “We were late because we'd stopped for tea!” says one. “We only stopped for tea because we were late already!” says the other. They'd like a ruling."],
    question: "What do you decide?",
    choices: [{ text: "“You're both right. Is there any tea left?”", ok: true, result: "There is. You all sit down. As a result they are now very late, and one of them reads you a scroll that he had in his boot, and then gives it to you." },
      { text: "“You're both wrong.”", ok: false, result: "They have never agreed about anything before. They agree about you." },
      { text: "“Tea is forbidden in the mine.”", ok: false, result: "It gets very quiet. Somebody puts down a cup. You leave quickly, but not quickly enough." }] },
  { title: "The warning sign", prop: "grave_sign", prize: { shards: 3 },
    text: ["A sign says: “DANGER. The left path is closed due to falling rocks. The right path is closed due to falling miners.” There is also a small door in the middle, with a sign: “TOILET”.",
      "“Left tunnel closed, owing to falling rock,” reads the sign. “Right tunnel closed, owing to falling miners.” Between the two there's a small door that says “Toilet”."],
    question: "Which way do you go?",
    choices: [{ text: "Through the toilet.", ok: true, result: "It has a back door. Somebody has left three shards next to the soap, for whoever cleans it. You clean it." },
      { text: "Left.", ok: false, result: "It is an honest sign." },
      { text: "Right.", ok: false, result: "“Look ouuuut!” says a voice from above. He is quite soft, for a miner. He isn't soft enough." }] },
];
